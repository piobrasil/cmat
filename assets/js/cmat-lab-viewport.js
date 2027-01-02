/* =========================================================================
   CMAT — Lab Gráfico CMAT (Viewport Híbrido Canvas HiDPI + SVG Sincronizado)
   100% offline • Padrão IIFE • Pointer Events (mouse, toque e lousa digital)
   - Camada Canvas: malha adaptativa (1-2-5 ou múltiplos de π), eixos, curvas
     explícitas com detecção de assíntotas, implícitas (marching squares),
     inequações hachuradas, pontos algébricos e marcadores notáveis.
   - Camada SVG transparente sincronizada: polígonos, círculos, retas,
     semirretas, segmentos, paralelas, perpendiculares, mediatriz, bissetriz,
     arcos de ângulo e pontos arrastáveis (livres x dependentes).
   - Exportação PNG composta (Canvas + geometria + rótulos + marca d'água).
   ========================================================================= */
(function (global) {
  'use strict';

  var P = global.CMAT_LAB_PARSER;
  var G = global.CMAT_LAB_GEOM;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function createSvgEl(tag, attrs, parent) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] !== undefined && attrs[k] !== null) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function hexToRgba(hex, alpha) {
    var h = String(hex || '#2563eb').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return 'rgba(37,99,235,' + alpha + ')';
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  /* ---------------- Passo adaptativo 1-2-5 ---------------- */
  function niceStep(scalePx, targetPx) {
    var raw = (targetPx || 72) / Math.max(1e-6, scalePx);
    var pow = Math.pow(10, Math.floor(Math.log10(raw)));
    var norm = raw / pow;
    var nice;
    if (norm <= 1.4) nice = 1;
    else if (norm <= 3.2) nice = 2;
    else if (norm <= 7.0) nice = 5;
    else nice = 10;
    return nice * pow;
  }

  function nicePiStep(scalePx, targetPx) {
    var target = (targetPx || 82) / Math.max(1e-6, scalePx);
    var candidates = [
      { v: Math.PI / 6, num: 1, den: 6 },
      { v: Math.PI / 4, num: 1, den: 4 },
      { v: Math.PI / 2, num: 1, den: 2 },
      { v: Math.PI, num: 1, den: 1 },
      { v: 2 * Math.PI, num: 2, den: 1 },
      { v: 4 * Math.PI, num: 4, den: 1 }
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i].v >= target * 0.72) return candidates[i];
    }
    var mult = Math.ceil(target / (2 * Math.PI)) * 2;
    return { v: mult * Math.PI, num: mult, den: 1 };
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  function formatPiLabel(k, stepObj) {
    if (k === 0) return '0';
    var num = k * stepObj.num;
    var den = stepObj.den;
    var g = gcd(num, den);
    num /= g;
    den /= g;
    var sign = num < 0 ? '−' : '';
    var absN = Math.abs(num);
    var nTxt = absN === 1 ? 'π' : absN + 'π';
    if (den === 1) return sign + nTxt;
    return sign + nTxt + '/' + den;
  }

  function formatAxisNum(v, step) {
    if (Math.abs(v) < step * 1e-6) return '0';
    var dec = step < 0.01 ? 3 : (step < 0.1 ? 2 : (step < 1 ? 1 : 0));
    var s = v.toFixed(dec);
    if (dec > 0) s = s.replace(/\.?0+$/, '');
    return s.replace('-', '−').replace('.', ',');
  }

  function lineDashArray(style, isStrictIneq) {
    if (style === 'dash') return [9, 6];
    if (style === 'dot') return [2.5, 5.5];
    if (style === 'dashdot') return [10, 5, 2.5, 5];
    if (style === 'solid') return [];
    return isStrictIneq ? [8, 6] : [];
  }

  function svgDashArray(style, fallback) {
    if (style === 'dash') return '8 5';
    if (style === 'dot') return '2.5 5';
    if (style === 'dashdot') return '10 5 2.5 5';
    if (style === 'solid') return null;
    return fallback || null;
  }

  /* ---------------- Controlador do Viewport ---------------- */
  function LabViewport(stageEl, canvasEl, svgEl, tooltipLayerEl, callbacks) {
    this.stage = stageEl;
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.svg = svgEl;
    this.tooltipLayer = tooltipLayerEl;
    this.cb = callbacks || {};

    this.width = 800;
    this.height = 600;
    this.dpr = Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));

    // Câmera cartesiana (centro em pixels relativo ao canto superior esquerdo)
    this.cx = 400;
    this.cy = 300;
    this.scaleX = 52; // px por unidade no eixo X
    this.scaleY = 52; // px por unidade no eixo Y
    this.lockAspect = true;
    this.piAxis = false;

    this.projectorMode = false;
    this.snapGrid = true;

    this.gridSettings = {
      showGrid: true,
      showMinorGrid: true,
      showAxes: true,
      showNumbers: true,
      labelX: 'x',
      labelY: 'y'
    };

    this.data = {
      expressions: [],
      params: {},
      userFuncs: {},
      angleMode: 'rad',
      geometry: [],
      selectedCurveId: null,
      notablePoints: [],
      hoveredNotable: null,
      selectedNotable: null,
      tool: 'move',
      pendingIds: [],
      previewWorld: null,
      hoverPointId: null,
      hoverGeomId: null
    };

    this.renderPending = false;
    this.hitCurves = []; // metadados para clique em curvas

    this._initGroups();
    this.resize();
  }

  LabViewport.prototype._initGroups = function () {
    this.svg.innerHTML = '';
    this.gPoly = createSvgEl('g', { id: 'lg-layer-poly' }, this.svg);
    this.gLines = createSvgEl('g', { id: 'lg-layer-lines' }, this.svg);
    this.gAngles = createSvgEl('g', { id: 'lg-layer-angles' }, this.svg);
    this.gPreview = createSvgEl('g', { id: 'lg-layer-preview' }, this.svg);
    this.gPoints = createSvgEl('g', { id: 'lg-layer-points' }, this.svg);
    this.gLabels = createSvgEl('g', { id: 'lg-layer-labels' }, this.svg);
  };

  LabViewport.prototype.resize = function () {
    var rect = this.stage.getBoundingClientRect();
    var oldW = this.width, oldH = this.height;
    this.width = Math.max(200, Math.round(rect.width));
    this.height = Math.max(200, Math.round(rect.height));
    this.dpr = Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = this.width + 'px';
    this.canvas.style.height = this.height + 'px';

    this.svg.setAttribute('viewBox', '0 0 ' + this.width + ' ' + this.height);
    this.svg.setAttribute('width', String(this.width));
    this.svg.setAttribute('height', String(this.height));

    if (oldW > 0 && oldH > 0) {
      this.cx += (this.width - oldW) * 0.5;
      this.cy += (this.height - oldH) * 0.5;
    } else {
      this.cx = this.width * 0.5;
      this.cy = this.height * 0.5;
    }
    this.requestRender();
  };

  LabViewport.prototype.resetView = function (opts) {
    opts = opts || {};
    this.cx = this.width * 0.5;
    this.cy = this.height * 0.5;
    if (opts.scaleX) this.scaleX = opts.scaleX;
    else this.scaleX = this.piAxis ? 62 : 52;
    if (opts.scaleY) this.scaleY = opts.scaleY;
    else this.scaleY = this.piAxis ? 62 : this.scaleX;
    if (opts.centerX !== undefined) this.cx = this.width * 0.5 - opts.centerX * this.scaleX;
    if (opts.centerY !== undefined) this.cy = this.height * 0.5 + opts.centerY * this.scaleY;
    this.requestRender();
  };

  LabViewport.prototype.getBounds = function () {
    return {
      xMin: (0 - this.cx) / this.scaleX,
      xMax: (this.width - this.cx) / this.scaleX,
      yMin: (this.cy - this.height) / this.scaleY,
      yMax: (this.cy - 0) / this.scaleY
    };
  };

  LabViewport.prototype.w2s = function (wx, wy) {
    return {
      x: this.cx + wx * this.scaleX,
      y: this.cy - wy * this.scaleY
    };
  };

  LabViewport.prototype.s2w = function (sx, sy) {
    return {
      x: (sx - this.cx) / this.scaleX,
      y: (this.cy - sy) / this.scaleY
    };
  };

  LabViewport.prototype.snapCoord = function (wx, wy, force) {
    if (!this.snapGrid && !force) return { x: wx, y: wy };
    var stepX = this.piAxis ? Math.PI / 4 : Math.max(0.5, niceStep(this.scaleX, 72) * 0.5);
    var stepY = Math.max(0.5, niceStep(this.scaleY, 72) * 0.5);
    if (!this.piAxis && stepX >= 1) stepX = 1;
    if (stepY >= 1) stepY = 1;
    var rx = Math.round(wx / stepX) * stepX;
    var ry = Math.round(wy / stepY) * stepY;
    var distPx = Math.hypot((rx - wx) * this.scaleX, (ry - wy) * this.scaleY);
    if (force || distPx <= 16) return { x: rx, y: ry };
    return { x: wx, y: wy };
  };

  LabViewport.prototype.zoomAt = function (sx, sy, factor, mode) {
    // mode: 'both' | 'x' | 'y'
    var before = this.s2w(sx, sy);
    var minS = 0.25, maxS = 5000;
    var doX = mode !== 'y';
    var doY = mode !== 'x';
    if (mode === 'both' || this.lockAspect) {
      if (this.lockAspect) { doX = true; doY = true; }
    }
    if (doX) this.scaleX = Math.max(minS, Math.min(maxS, this.scaleX * factor));
    if (doY) this.scaleY = Math.max(minS, Math.min(maxS, this.scaleY * factor));
    if (this.lockAspect) {
      var avg = doX ? this.scaleX : this.scaleY;
      this.scaleX = avg;
      this.scaleY = avg;
    }
    this.cx = sx - before.x * this.scaleX;
    this.cy = sy + before.y * this.scaleY;
    this.requestRender();
    if (this.cb.onViewChange) this.cb.onViewChange();
  };

  LabViewport.prototype.panBy = function (dx, dy) {
    this.cx += dx;
    this.cy += dy;
    this.requestRender();
  };

  LabViewport.prototype.requestRender = function () {
    if (this.renderPending) return;
    this.renderPending = true;
    var self = this;
    requestAnimationFrame(function () {
      self.renderPending = false;
      self.render();
    });
  };

  LabViewport.prototype.render = function () {
    var ctx = this.ctx;
    var w = this.width, h = this.height;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Fundo papel técnico
    ctx.fillStyle = '#FAFAFA';
    ctx.fillRect(0, 0, w, h);

    this._renderGridAndAxes(ctx, w, h);
    this._renderFunctions(ctx, w, h);
    this._renderNotablePoints(ctx);
    this._renderGeometrySvg();
    this._renderTooltips();
  };

  /* ---------------- Grade e Eixos ---------------- */
  LabViewport.prototype._renderGridAndAxes = function (ctx, w, h) {
    var b = this.getBounds();
    var proj = this.projectorMode;
    var stepX = niceStep(this.scaleX, proj ? 92 : 76);
    var stepY = niceStep(this.scaleY, proj ? 92 : 76);
    var piStep = this.piAxis ? nicePiStep(this.scaleX, proj ? 98 : 82) : null;

    var minorX = this.piAxis ? piStep.v / 2 : stepX / 5;
    var minorY = stepY / 5;

    var gs = this.gridSettings || {};
    // Subgrade intermediária (opcional — efeito papel milimetrado com bom contraste)
    if (gs.showMinorGrid !== false) {
      ctx.beginPath();
      ctx.strokeStyle = proj ? '#94A3B8' : '#CBD5E1';
      ctx.lineWidth = proj ? 0.95 : 0.8;
      var startMX = Math.floor(b.xMin / minorX) * minorX;
      for (var mx = startMX; mx <= b.xMax + minorX; mx += minorX) {
        var sx = this.cx + mx * this.scaleX;
        if (sx < -1 || sx > w + 1) continue;
        sx = Math.round(sx) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, h);
      }
      var startMY = Math.floor(b.yMin / minorY) * minorY;
      for (var my = startMY; my <= b.yMax + minorY; my += minorY) {
        var sy = this.cy - my * this.scaleY;
        if (sy < -1 || sy > h + 1) continue;
        sy = Math.round(sy) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(w, sy);
      }
      ctx.stroke();
    }

    // Grade principal (mais contrastante que a subgrade)
    if (gs.showGrid !== false) {
      ctx.beginPath();
      ctx.strokeStyle = proj ? '#64748B' : '#9EB0C6';
      ctx.lineWidth = proj ? 1.5 : 1.15;
      if (this.piAxis) {
        var kx0 = Math.floor(b.xMin / piStep.v);
        var kx1 = Math.ceil(b.xMax / piStep.v);
        for (var kx = kx0; kx <= kx1; kx++) {
          var gx = Math.round(this.cx + kx * piStep.v * this.scaleX) + 0.5;
          if (gx >= -1 && gx <= w + 1) { ctx.moveTo(gx, 0); ctx.lineTo(gx, h); }
        }
      } else {
        var startX = Math.floor(b.xMin / stepX) * stepX;
        for (var x = startX; x <= b.xMax + stepX; x += stepX) {
          var gx2 = Math.round(this.cx + x * this.scaleX) + 0.5;
          if (gx2 >= -1 && gx2 <= w + 1) { ctx.moveTo(gx2, 0); ctx.lineTo(gx2, h); }
        }
      }
      var startY = Math.floor(b.yMin / stepY) * stepY;
      for (var y = startY; y <= b.yMax + stepY; y += stepY) {
        var gy = Math.round(this.cy - y * this.scaleY) + 0.5;
        if (gy >= -1 && gy <= h + 1) { ctx.moveTo(0, gy); ctx.lineTo(w, gy); }
      }
      ctx.stroke();
    }

    // Eixos principais
    var ox = Math.max(0, Math.min(w, this.cx));
    var oy = Math.max(0, Math.min(h, this.cy));
    var showXAxis = gs.showAxes !== false && this.cy >= -2 && this.cy <= h + 2;
    var showYAxis = gs.showAxes !== false && this.cx >= -2 && this.cx <= w + 2;

    if (gs.showAxes !== false) {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = proj ? 2.4 : 1.7;
      ctx.beginPath();
      if (showXAxis) { ctx.moveTo(0, this.cy); ctx.lineTo(w, this.cy); }
      if (showYAxis) { ctx.moveTo(this.cx, 0); ctx.lineTo(this.cx, h); }
      ctx.stroke();

      // Setas e nomes x / y personalizados
      ctx.fillStyle = '#334155';
      var lblX = gs.labelX !== undefined && gs.labelX !== '' ? gs.labelX : 'x';
      var lblY = gs.labelY !== undefined && gs.labelY !== '' ? gs.labelY : 'y';
      if (showXAxis) {
        ctx.beginPath();
        ctx.moveTo(w - 2, this.cy); ctx.lineTo(w - 11, this.cy - 4.5); ctx.lineTo(w - 11, this.cy + 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.font = (lblX.length > 2 ? '600 ' : 'italic 700 ') + (proj ? 16 : 13.5) + 'px ' + (lblX.length > 2 ? '-apple-system, sans-serif' : 'Georgia, serif');
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText(lblX, w - 8, this.cy - 8);
      }
      if (showYAxis) {
        ctx.beginPath();
        ctx.moveTo(this.cx, 2); ctx.lineTo(this.cx - 4.5, 11); ctx.lineTo(this.cx + 4.5, 11);
        ctx.closePath();
        ctx.fill();
        ctx.font = (lblY.length > 2 ? '600 ' : 'italic 700 ') + (proj ? 16 : 13.5) + 'px ' + (lblY.length > 2 ? '-apple-system, sans-serif' : 'Georgia, serif');
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(lblY, this.cx + 9, 6);
      }
    }

    if (gs.showNumbers === false) { void ox; void oy; return; }

    // Rótulos numéricos tabulares
    var fontSize = proj ? 14 : 11.5;
    ctx.font = '600 ' + fontSize + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    var labelY = showXAxis ? Math.min(h - fontSize - 6, Math.max(4, this.cy + 6)) : h - fontSize - 6;
    var labelX = showYAxis ? Math.min(w - 10, Math.max(36, this.cx - 7)) : 36;

    // Eixo X labels
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    var paintLabel = function (txt, px, py, align, base) {
      ctx.textAlign = align;
      ctx.textBaseline = base;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(250,250,250,0.9)';
      ctx.strokeText(txt, px, py);
      ctx.fillStyle = '#334155';
      ctx.fillText(txt, px, py);
    };

    if (this.piAxis) {
      var lx0 = Math.floor(b.xMin / piStep.v);
      var lx1 = Math.ceil(b.xMax / piStep.v);
      for (var k = lx0; k <= lx1; k++) {
        if (k === 0) continue;
        var lx = this.cx + k * piStep.v * this.scaleX;
        if (lx < 22 || lx > w - 22) continue;
        if (showXAxis) {
          ctx.beginPath();
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.4;
          ctx.moveTo(lx, this.cy - 3.5); ctx.lineTo(lx, this.cy + 3.5);
          ctx.stroke();
        }
        paintLabel(formatPiLabel(k, piStep), lx, labelY, 'center', 'top');
      }
    } else {
      var xs = Math.floor(b.xMin / stepX) * stepX;
      for (var xv = xs; xv <= b.xMax + stepX; xv += stepX) {
        if (Math.abs(xv) < stepX * 1e-4) continue;
        var tx = this.cx + xv * this.scaleX;
        if (tx < 22 || tx > w - 22) continue;
        if (showXAxis) {
          ctx.beginPath();
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 1.4;
          ctx.moveTo(tx, this.cy - 3.5); ctx.lineTo(tx, this.cy + 3.5);
          ctx.stroke();
        }
        paintLabel(formatAxisNum(xv, stepX), tx, labelY, 'center', 'top');
      }
    }

    // Eixo Y labels
    var ys = Math.floor(b.yMin / stepY) * stepY;
    for (var yv = ys; yv <= b.yMax + stepY; yv += stepY) {
      if (Math.abs(yv) < stepY * 1e-4) continue;
      var ty = this.cy - yv * this.scaleY;
      if (ty < 16 || ty > h - 18) continue;
      if (showYAxis) {
        ctx.beginPath();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.4;
        ctx.moveTo(this.cx - 3.5, ty); ctx.lineTo(this.cx + 3.5, ty);
        ctx.stroke();
      }
      paintLabel(formatAxisNum(yv, stepY), labelX, ty, 'right', 'middle');
    }

    if (showXAxis && showYAxis && this.cx > 12 && this.cx < w - 12 && this.cy > 12 && this.cy < h - 12) {
      paintLabel('0', this.cx - 6, this.cy + 5, 'right', 'top');
    }
    void ox; void oy;
  };

  /* ---------------- Plotagem de Expressões ---------------- */
  LabViewport.prototype._evalFnX = function (parsed, x) {
    return P.evalParsedAt(parsed, x, this.data.params, {
      angleMode: this.data.angleMode,
      userFuncs: this.data.userFuncs
    });
  };

  LabViewport.prototype._evalFnY = function (parsed, y) {
    var scope = Object.assign({}, this.data.params);
    scope.y = y;
    var ctx = { angleMode: this.data.angleMode, userFuncs: this.data.userFuncs };
    if (parsed.domain && !P.evalCondList(parsed.domain, scope, ctx)) return NaN;
    return P.evalAst(parsed.ast, scope, ctx);
  };

  LabViewport.prototype._evalXY = function (parsed, x, y) {
    var scope = Object.assign({}, this.data.params);
    scope.x = x;
    scope.y = y;
    var ctx = { angleMode: this.data.angleMode, userFuncs: this.data.userFuncs };
    if (parsed.domain && !P.evalCondList(parsed.domain, scope, ctx)) return NaN;
    return P.evalAst(parsed.ast, scope, ctx);
  };

  LabViewport.prototype._renderFunctions = function (ctx, w, h) {
    var self = this;
    var exprs = this.data.expressions || [];
    var b = this.getBounds();
    var projAdd = this.projectorMode ? 1.2 : 0;
    this.hitCurves = [];

    // 1) Regiões de inequações + integrais definidas (atrás das curvas)
    for (var i = 0; i < exprs.length; i++) {
      var ex = exprs[i];
      if (!ex.visible) continue;
      if (ex.type === 'expr' && ex.parsed) {
        if (ex.parsed.kind === 'inequality_y') this._drawIneqY(ctx, ex, w, h, b);
        else if (ex.parsed.kind === 'inequality_x') this._drawIneqX(ctx, ex, w, h, b);
        else if (ex.parsed.kind === 'inequality_implicit') this._drawIneqImplicit(ctx, ex, w, h, b);
        if (ex.integral && ex.integral.enabled && ex.parsed.kind === 'explicit') {
          this._drawIntegral(ctx, ex);
        }
      }
    }

    // 2) Curvas explícitas, implícitas, paramétricas, polares e fronteiras
    for (var j = 0; j < exprs.length; j++) {
      var item = exprs[j];
      if (!item.visible) continue;
      if (item.type === 'table') {
        this._drawScatterTable(ctx, item, b);
        continue;
      }
      if (!item.parsed) continue;
      var k = item.parsed.kind;
      var isSel = item.id === this.data.selectedCurveId;
      var itemLW = (item.lineWidth || 2.5) + projAdd;
      var lw = isSel ? itemLW + 1.5 : itemLW;
      var isStrict = (k === 'inequality_y' || k === 'inequality_x' || k === 'inequality_implicit') &&
        (item.parsed.op === '<' || item.parsed.op === '>');
      var dashArr = lineDashArray(item.lineStyle, isStrict);
      var alpha = typeof item.opacity === 'number' ? item.opacity : 1;

      if (k === 'explicit' || k === 'inequality_y') {
        this._drawExplicitY(ctx, item, w, h, b, lw, dashArr, alpha);
        if (item.tangent && item.tangent.enabled && k === 'explicit') {
          this._drawTangent(ctx, item, b);
        }
      } else if (k === 'explicit_x' || k === 'inequality_x') {
        this._drawExplicitX(ctx, item, w, h, b, lw, dashArr, alpha);
      } else if (k === 'implicit' || k === 'inequality_implicit') {
        this._drawImplicit(ctx, item, w, h, b, lw, dashArr, alpha);
      } else if (k === 'polar') {
        this._drawPolar(ctx, item, lw, dashArr, alpha);
      } else if (k === 'parametric') {
        this._drawParametric(ctx, item, lw, dashArr, alpha);
      }
    }

    // 3) Pontos algébricos digitados no painel
    for (var p = 0; p < exprs.length; p++) {
      var pe = exprs[p];
      if (!pe.visible || !pe.parsed || pe.parsed.kind !== 'point') continue;
      var scope = Object.assign({}, this.data.params);
      var evOpts = { angleMode: this.data.angleMode, userFuncs: this.data.userFuncs };
      var px = P.evalAst(pe.parsed.xAst, scope, evOpts);
      var py = P.evalAst(pe.parsed.yAst, scope, evOpts);
      if (!isFinite(px) || !isFinite(py)) continue;
      var sp = self.w2s(px, py);
      var r = (this.projectorMode ? 7.5 : 5.5) + ((pe.lineWidth || 2.5) - 2.5) * 0.6;
      ctx.save();
      ctx.globalAlpha = typeof pe.opacity === 'number' ? pe.opacity : 1;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, Math.max(3, r), 0, Math.PI * 2);
      ctx.fillStyle = pe.color || '#2563eb';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      var lbl = (pe.parsed.label ? pe.parsed.label + ' ' : '') + '(' + P.fmtNum(px, 2) + '; ' + P.fmtNum(py, 2) + ')';
      ctx.font = '700 ' + (this.projectorMode ? 14 : 12) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(250,250,250,0.92)';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.strokeText(lbl, sp.x + r + 4, sp.y - r + 2);
      ctx.fillStyle = pe.color || '#2563eb';
      ctx.fillText(lbl, sp.x + r + 4, sp.y - r + 2);
      ctx.restore();
    }
  };

  LabViewport.prototype._drawPolar = function (ctx, item, lw, dashArr, alpha) {
    var tMin = item.tMin !== undefined ? item.tMin : 0;
    var tMax = item.tMax !== undefined ? item.tMax : Math.PI * 2;
    var steps = 900;
    var dt = (tMax - tMin) / steps;
    var angleScale = this.data.angleMode === 'deg' ? Math.PI / 180 : 1;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = item.color || '#2563eb';
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    if (dashArr && dashArr.length) ctx.setLineDash(dashArr);
    ctx.beginPath();
    var hasPrev = false;
    for (var i = 0; i <= steps; i++) {
      var th = tMin + i * dt;
      var rad = P.evalParsedAt(item.parsed, th, this.data.params, {
        angleMode: this.data.angleMode,
        userFuncs: this.data.userFuncs
      });
      if (!isFinite(rad)) { hasPrev = false; continue; }
      var x = rad * Math.cos(th * angleScale);
      var y = rad * Math.sin(th * angleScale);
      var sp = this.w2s(x, y);
      if (!hasPrev) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
      hasPrev = true;
    }
    ctx.stroke();
    ctx.restore();
  };

  LabViewport.prototype._drawParametric = function (ctx, item, lw, dashArr, alpha) {
    var tMin = item.tMin !== undefined ? item.tMin : 0;
    var tMax = item.tMax !== undefined ? item.tMax : Math.PI * 2;
    var steps = 700;
    var dt = (tMax - tMin) / steps;
    var evOpts = { angleMode: this.data.angleMode, userFuncs: this.data.userFuncs };

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = item.color || '#2563eb';
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    if (dashArr && dashArr.length) ctx.setLineDash(dashArr);
    ctx.beginPath();
    var hasPrev = false;
    for (var i = 0; i <= steps; i++) {
      var t = tMin + i * dt;
      var sc = Object.assign({}, this.data.params);
      sc.t = t;
      if (item.parsed.domain && !P.evalCondList(item.parsed.domain, sc, evOpts)) {
        hasPrev = false;
        continue;
      }
      var x = P.evalAst(item.parsed.xAst, sc, evOpts);
      var y = P.evalAst(item.parsed.yAst, sc, evOpts);
      if (!isFinite(x) || !isFinite(y)) { hasPrev = false; continue; }
      var sp = this.w2s(x, y);
      if (!hasPrev) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
      hasPrev = true;
    }
    ctx.stroke();
    ctx.restore();
  };

  LabViewport.prototype._drawTangent = function (ctx, item, b) {
    var self = this;
    var x0 = item.tangent.x0 !== undefined ? item.tangent.x0 : 0;
    var fn = function (x) { return self._evalFnX(item.parsed, x); };
    var y0 = fn(x0);
    var m = P.numericalDerivative(fn, x0);
    if (!isFinite(y0) || !isFinite(m)) return;

    var xA = b.xMin - 2, xB = b.xMax + 2;
    var sA = this.w2s(xA, y0 + m * (xA - x0));
    var sB = this.w2s(xB, y0 + m * (xB - x0));
    var s0 = this.w2s(x0, y0);

    ctx.save();
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = this.projectorMode ? 2.6 : 1.9;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(sA.x, sA.y);
    ctx.lineTo(sB.x, sB.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(s0.x, s0.y, this.projectorMode ? 7 : 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ea580c';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff';
    ctx.stroke();

    ctx.font = '700 ' + (this.projectorMode ? 13.5 : 11.5) + 'px -apple-system, sans-serif';
    var lbl = "m = f'(" + P.fmtNum(x0, 2) + ") = " + P.fmtNum(m, 2);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(250,250,250,0.92)';
    ctx.strokeText(lbl, s0.x + 10, s0.y - 10);
    ctx.fillStyle = '#c2410c';
    ctx.fillText(lbl, s0.x + 10, s0.y - 10);
    ctx.restore();
  };

  LabViewport.prototype._drawIntegral = function (ctx, item) {
    var self = this;
    var a = item.integral.a !== undefined ? item.integral.a : 0;
    var bb = item.integral.b !== undefined ? item.integral.b : 2;
    var lo = Math.min(a, bb), hi = Math.max(a, bb);
    if (Math.abs(hi - lo) < 1e-6) return;
    var fn = function (x) { return self._evalFnX(item.parsed, x); };
    var steps = 160;
    var dx = (hi - lo) / steps;
    var yZero = this.cy;

    ctx.save();
    for (var i = 0; i < steps; i++) {
      var x1 = lo + i * dx, x2 = x1 + dx;
      var y1 = fn(x1), y2 = fn(x2);
      if (!isFinite(y1) || !isFinite(y2)) continue;
      var s1 = this.w2s(x1, y1), s2 = this.w2s(x2, y2);
      var midPos = (y1 + y2) * 0.5 >= 0;
      ctx.fillStyle = midPos ? 'rgba(37, 99, 235, 0.24)' : 'rgba(220, 38, 38, 0.24)';
      ctx.beginPath();
      ctx.moveTo(s1.x, yZero);
      ctx.lineTo(s1.x, s1.y);
      ctx.lineTo(s2.x, s2.y);
      ctx.lineTo(s2.x, yZero);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };

  LabViewport.prototype._drawScatterTable = function (ctx, item, b) {
    var rows = item.rows || [];
    var color = item.color || '#7c3aed';
    var stt = P.tableStats ? P.tableStats(rows) : null;

    // 1) Histograma de frequências (valores de Y)
    if (item.showHistogram && stt && stt.bins && stt.bins.length) {
      ctx.save();
      ctx.font = (this.projectorMode ? '700 12px' : '700 10.5px') + ' -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      for (var bi = 0; bi < stt.bins.length; bi++) {
        var bn = stt.bins[bi];
        var pBL = this.w2s(bn.x0, 0);
        var pTR = this.w2s(bn.x1, bn.count);
        var rx = Math.min(pBL.x, pTR.x), ry = Math.min(pBL.y, pTR.y);
        var rw = Math.max(1, Math.abs(pTR.x - pBL.x)), rh = Math.abs(pTR.y - pBL.y);
        ctx.globalAlpha = 0.32;
        ctx.fillStyle = color;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.globalAlpha = 0.92;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(rx, ry, rw, rh);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(rx, ry, rw, rh);
        if (bn.count > 0 && rw >= 16) {
          ctx.fillStyle = '#0f172a';
          ctx.fillText(String(bn.count), rx + rw * 0.5, ry - 3);
        }
      }
      ctx.restore();
    }

    // 1b) Polígono de frequências (liga os pontos médios das classes)
    if (item.showFreqPolygon && stt && stt.bins && stt.bins.length) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = this.projectorMode ? 3.2 : 2.4;
      ctx.beginPath();
      for (var fi = 0; fi < stt.bins.length; fi++) {
        var fbn = stt.bins[fi];
        var fsp = this.w2s(fbn.mid !== undefined ? fbn.mid : 0.5 * (fbn.x0 + fbn.x1), fbn.count);
        if (fi === 0) ctx.moveTo(fsp.x, fsp.y);
        else ctx.lineTo(fsp.x, fsp.y);
      }
      ctx.stroke();
      for (var fi2 = 0; fi2 < stt.bins.length; fi2++) {
        var fbn2 = stt.bins[fi2];
        var fsp2 = this.w2s(fbn2.mid !== undefined ? fbn2.mid : 0.5 * (fbn2.x0 + fbn2.x1), fbn2.count);
        ctx.beginPath();
        ctx.arc(fsp2.x, fsp2.y, this.projectorMode ? 4.8 : 3.8, 0, Math.PI * 2);
        ctx.fillStyle = color; ctx.fill();
        ctx.lineWidth = 1.6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      }
      ctx.restore();
    }

    // 2) Boxplot (Diagrama de Caixa dos valores de Y, empilhado quando há 2+ tabelas!)
    if (item.showBoxplot && stt) {
      ctx.save();
      var boxIdx = 0;
      var exprsAll = (this.data && this.data.expressions) || [];
      for (var bxi = 0; bxi < exprsAll.length; bxi++) {
        var exi = exprsAll[bxi];
        if (exi.id === item.id) break;
        if (exi.type === 'table' && exi.visible && exi.showBoxplot) boxIdx++;
      }
      var boxCy = Math.max(46, Math.min(this.height - 52, this.w2s(0, 0).y - 26 - boxIdx * 54));
      var bh = this.projectorMode ? 30 : 24;
      var xMinW = this.w2s(stt.whiskerLowY, 0).x;
      var xQ1 = this.w2s(stt.q1Y, 0).x;
      var xQ2 = this.w2s(stt.q2Y, 0).x;
      var xQ3 = this.w2s(stt.q3Y, 0).x;
      var xMaxW = this.w2s(stt.whiskerHighY, 0).x;

      ctx.strokeStyle = color;
      ctx.lineWidth = this.projectorMode ? 2.6 : 2;
      // Bigodes
      ctx.beginPath();
      ctx.moveTo(xMinW, boxCy); ctx.lineTo(xQ1, boxCy);
      ctx.moveTo(xQ3, boxCy); ctx.lineTo(xMaxW, boxCy);
      ctx.moveTo(xMinW, boxCy - bh * 0.35); ctx.lineTo(xMinW, boxCy + bh * 0.35);
      ctx.moveTo(xMaxW, boxCy - bh * 0.35); ctx.lineTo(xMaxW, boxCy + bh * 0.35);
      ctx.stroke();
      // Caixa Q1–Q3
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = color;
      ctx.fillRect(xQ1, boxCy - bh * 0.5, Math.max(1, xQ3 - xQ1), bh);
      ctx.globalAlpha = 1;
      ctx.strokeRect(xQ1, boxCy - bh * 0.5, Math.max(1, xQ3 - xQ1), bh);
      // Mediana Q2
      ctx.beginPath();
      ctx.lineWidth = this.projectorMode ? 3.2 : 2.6;
      ctx.moveTo(xQ2, boxCy - bh * 0.5); ctx.lineTo(xQ2, boxCy + bh * 0.5);
      ctx.stroke();
      // Outliers
      if (stt.outliersY && stt.outliersY.length) {
        for (var oi = 0; oi < stt.outliersY.length; oi++) {
          var ox = this.w2s(stt.outliersY[oi], 0).x;
          ctx.beginPath();
          ctx.arc(ox, boxCy, this.projectorMode ? 5 : 4, 0, Math.PI * 2);
          ctx.fillStyle = '#dc2626';
          ctx.fill();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = '#ffffff';
          ctx.stroke();
        }
      }
      // Rótulos compactos (sem sobreposição quando Q1 e Q3 estão próximos)
      ctx.fillStyle = '#1e293b';
      ctx.font = (this.projectorMode ? '700 11.5px' : '700 10px') + ' -apple-system, sans-serif';
      var tightBox = Math.abs(xQ3 - xQ1) < 58;
      ctx.textBaseline = 'bottom';
      ctx.textAlign = tightBox ? 'right' : 'center';
      ctx.fillText('Q1=' + P.fmtNum(stt.q1Y, 1), tightBox ? xQ1 - 4 : xQ1, boxCy - bh * 0.5 - 3);
      ctx.textAlign = tightBox ? 'left' : 'center';
      ctx.fillText('Q3=' + P.fmtNum(stt.q3Y, 1), tightBox ? xQ3 + 4 : xQ3, boxCy - bh * 0.5 - 3);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Med=' + P.fmtNum(stt.q2Y, 1), xQ2, boxCy + bh * 0.5 + 4);
      ctx.restore();
    }

    var reg = null;
    if (item.regression === 'linear') reg = P.linearRegression(rows);
    else if (item.regression === 'quadratic') reg = P.quadraticRegression(rows);
    else if (item.regression === 'exponential') reg = P.exponentialRegression(rows);
    else if (item.regression === 'cubic') reg = P.cubicRegression(rows);

    if (reg) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = (item.lineWidth || 2.4) + (this.projectorMode ? 1 : 0);
      var dash = lineDashArray(item.lineStyle, false);
      if (dash.length) ctx.setLineDash(dash);
      ctx.beginPath();
      var steps = 320, dx = (b.xMax - b.xMin) / steps;
      for (var i = 0; i <= steps; i++) {
        var x = b.xMin + i * dx;
        var sp = this.w2s(x, reg.fn(x));
        if (i === 0) ctx.moveTo(sp.x, sp.y);
        else ctx.lineTo(sp.x, sp.y);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (item.showPoints !== false) {
      ctx.save();
      var r = this.projectorMode ? 6.5 : 5;
      for (var j = 0; j < rows.length; j++) {
        var pt = rows[j];
        if (!isFinite(pt.x) || !isFinite(pt.y)) continue;
        var s = this.w2s(pt.x, pt.y);
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  LabViewport.prototype._drawExplicitY = function (ctx, item, w, h, b, lw, dashArr, alpha) {
    var self = this;
    var samples = Math.min(1800, Math.max(500, w * 2));
    var dx = (b.xMax - b.xMin) / samples;
    var ySpan = Math.max(1e-6, b.yMax - b.yMin);
    var jumpLimit = ySpan * 1.15;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = item.color || '#2563eb';
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (dashArr && dashArr.length) ctx.setLineDash(dashArr);

    ctx.beginPath();
    var hasPrev = false;
    var prevSy = 0;
    var prevY = 0;
    var prevDy = 0;
    var fn = function (x) { return self._evalFnX(item.parsed, x); };

    for (var i = 0; i <= samples; i++) {
      var x = b.xMin + i * dx;
      var y = fn(x);
      if (!isFinite(y)) {
        hasPrev = false;
        continue;
      }
      var sx = this.cx + x * this.scaleX;
      var sy = this.cy - y * this.scaleY;

      if (hasPrev) {
        var dy = y - prevY;
        var signFlip = (prevY > 0 && y < 0) || (prevY < 0 && y > 0);
        // Quebra traço em assíntotas verticais e saltos de funções por partes
        var hugeJump = Math.abs(dy) > jumpLimit ||
          (item.parsed.isPiecewise && Math.abs(dy) > ySpan * 0.12) ||
          (signFlip && Math.abs(sy - prevSy) > h * 0.45 && Math.abs(dy) > Math.abs(prevDy) * 8 && Math.abs(dy) > ySpan * 0.35);

        if (hugeJump || Math.abs(sy - prevSy) > h * 2.5) {
          ctx.moveTo(sx, sy);
        } else {
          ctx.lineTo(sx, sy);
        }
        prevDy = dy;
      } else {
        ctx.moveTo(sx, sy);
        prevDy = 0;
      }
      prevSy = sy;
      prevY = y;
      hasPrev = true;
    }
    ctx.stroke();
    ctx.restore();

    this.hitCurves.push({ id: item.id, kind: 'explicit', fn: fn, color: item.color });
  };

  LabViewport.prototype._drawExplicitX = function (ctx, item, w, h, b, lw, dashArr, alpha) {
    var self = this;
    var samples = Math.min(1200, Math.max(360, h * 1.5));
    var dy = (b.yMax - b.yMin) / samples;
    var xSpan = Math.max(1e-6, b.xMax - b.xMin);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = item.color || '#2563eb';
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (dashArr && dashArr.length) ctx.setLineDash(dashArr);

    ctx.beginPath();
    var hasPrev = false, prevX = 0;
    var fnY = function (y) { return self._evalFnY(item.parsed, y); };
    for (var i = 0; i <= samples; i++) {
      var y = b.yMin + i * dy;
      var x = fnY(y);
      if (!isFinite(x)) { hasPrev = false; continue; }
      var sx = this.cx + x * this.scaleX;
      var sy = this.cy - y * this.scaleY;
      if (hasPrev && Math.abs(x - prevX) <= xSpan * 1.2) ctx.lineTo(sx, sy);
      else ctx.moveTo(sx, sy);
      prevX = x;
      hasPrev = true;
    }
    ctx.stroke();
    ctx.restore();

    this.hitCurves.push({ id: item.id, kind: 'explicit_x', fnY: fnY, color: item.color });
  };

  LabViewport.prototype._drawIneqY = function (ctx, item, w, h, b) {
    var self = this;
    var op = item.parsed.op;
    var isGreater = op === '>' || op === '>=';
    var samples = Math.min(500, Math.max(200, Math.round(w / 2)));
    var dx = (b.xMax - b.xMin) / samples;
    var edgeY = isGreater ? -20 : h + 20;

    ctx.save();
    ctx.fillStyle = hexToRgba(item.color || '#2563eb', 0.16);
    ctx.beginPath();
    var inSeg = false;
    var startSx = 0;
    var flush = function (lastSx) {
      if (!inSeg) return;
      ctx.lineTo(lastSx, edgeY);
      ctx.lineTo(startSx, edgeY);
      ctx.closePath();
      inSeg = false;
    };
    var prevSx = 0;
    for (var i = 0; i <= samples; i++) {
      var x = b.xMin + i * dx;
      var y = self._evalFnX(item.parsed, x);
      if (!isFinite(y)) { flush(prevSx); continue; }
      var sx = this.cx + x * this.scaleX;
      var sy = Math.max(-h * 2, Math.min(h * 3, this.cy - y * this.scaleY));
      if (!inSeg) {
        ctx.moveTo(sx, sy);
        startSx = sx;
        inSeg = true;
      } else {
        ctx.lineTo(sx, sy);
      }
      prevSx = sx;
    }
    flush(prevSx);
    ctx.fill();
    ctx.restore();
  };

  LabViewport.prototype._drawIneqX = function (ctx, item, w, h, b) {
    var self = this;
    var op = item.parsed.op;
    var isGreater = op === '>' || op === '>=';
    var samples = Math.min(400, Math.max(160, Math.round(h / 2)));
    var dy = (b.yMax - b.yMin) / samples;
    var edgeX = isGreater ? w + 20 : -20;

    ctx.save();
    ctx.fillStyle = hexToRgba(item.color || '#2563eb', 0.16);
    ctx.beginPath();
    var inSeg = false, startSy = 0, prevSy = 0;
    var flush = function (lastSy) {
      if (!inSeg) return;
      ctx.lineTo(edgeX, lastSy);
      ctx.lineTo(edgeX, startSy);
      ctx.closePath();
      inSeg = false;
    };
    for (var i = 0; i <= samples; i++) {
      var y = b.yMin + i * dy;
      var x = self._evalFnY(item.parsed, y);
      if (!isFinite(x)) { flush(prevSy); continue; }
      var sx = Math.max(-w * 2, Math.min(w * 3, this.cx + x * this.scaleX));
      var sy = this.cy - y * this.scaleY;
      if (!inSeg) { ctx.moveTo(sx, sy); startSy = sy; inSeg = true; }
      else ctx.lineTo(sx, sy);
      prevSy = sy;
    }
    flush(prevSy);
    ctx.fill();
    ctx.restore();
  };

  LabViewport.prototype._drawIneqImplicit = function (ctx, item, w, h, b) {
    var self = this;
    var cell = 6;
    var cols = Math.ceil(w / cell);
    var rows = Math.ceil(h / cell);
    var op = item.parsed.op;
    ctx.save();
    ctx.fillStyle = hexToRgba(item.color || '#2563eb', 0.17);
    ctx.beginPath();
    for (var ry = 0; ry < rows; ry++) {
      var sy = ry * cell + cell * 0.5;
      var wy = (this.cy - sy) / this.scaleY;
      for (var rx = 0; rx < cols; rx++) {
        var sx = rx * cell + cell * 0.5;
        var wx = (sx - this.cx) / this.scaleX;
        var v = self._evalXY(item.parsed, wx, wy);
        if (!isFinite(v)) continue;
        var ok = (op === '<' || op === '<=') ? v <= 0 : v >= 0;
        if (ok) ctx.rect(rx * cell, ry * cell, cell, cell);
      }
    }
    ctx.fill();
    ctx.restore();
    void b;
  };

  // Marching squares para curvas implícitas e cônicas
  LabViewport.prototype._drawImplicit = function (ctx, item, w, h, b, lw, dashArr, alpha) {
    var self = this;
    var cell = 6;
    var cols = Math.ceil(w / cell) + 1;
    var rows = Math.ceil(h / cell) + 1;
    var grid = new Float64Array(cols * rows);

    for (var ry = 0; ry < rows; ry++) {
      var wy = (this.cy - ry * cell) / this.scaleY;
      var rowOff = ry * cols;
      for (var rx = 0; rx < cols; rx++) {
        var wx = (rx * cell - this.cx) / this.scaleX;
        grid[rowOff + rx] = self._evalXY(item.parsed, wx, wy);
      }
    }

    var interp = function (v1, v2) {
      var d = v2 - v1;
      if (Math.abs(d) < 1e-12) return 0.5;
      return Math.max(0, Math.min(1, -v1 / d));
    };

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = item.color || '#2563eb';
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    if (dashArr && dashArr.length) ctx.setLineDash(dashArr);
    ctx.beginPath();

    for (var j = 0; j < rows - 1; j++) {
      var sy0 = j * cell;
      var ro = j * cols;
      var rn = (j + 1) * cols;
      for (var i = 0; i < cols - 1; i++) {
        var vTL = grid[ro + i];
        var vTR = grid[ro + i + 1];
        var vBR = grid[rn + i + 1];
        var vBL = grid[rn + i];
        if (!isFinite(vTL) || !isFinite(vTR) || !isFinite(vBR) || !isFinite(vBL)) continue;

        var mask = (vTL > 0 ? 8 : 0) | (vTR > 0 ? 4 : 0) | (vBR > 0 ? 2 : 0) | (vBL > 0 ? 1 : 0);
        if (mask === 0 || mask === 15) continue;

        // Filtra polos (assíntotas como 1/x - y = 0)
        var maxAbs = Math.max(Math.abs(vTL), Math.abs(vTR), Math.abs(vBR), Math.abs(vBL));
        var minAbs = Math.min(Math.abs(vTL), Math.abs(vTR), Math.abs(vBR), Math.abs(vBL));
        if (maxAbs > 1e4 && minAbs > 10) continue;

        var sx0 = i * cell;
        var topX = sx0 + interp(vTL, vTR) * cell, topY = sy0;
        var rightX = sx0 + cell, rightY = sy0 + interp(vTR, vBR) * cell;
        var botX = sx0 + interp(vBL, vBR) * cell, botY = sy0 + cell;
        var leftX = sx0, leftY = sy0 + interp(vTL, vBL) * cell;

        var seg = function (x1, y1, x2, y2) {
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        };

        switch (mask) {
          case 1: case 14: seg(leftX, leftY, botX, botY); break;
          case 2: case 13: seg(botX, botY, rightX, rightY); break;
          case 3: case 12: seg(leftX, leftY, rightX, rightY); break;
          case 4: case 11: seg(topX, topY, rightX, rightY); break;
          case 5: seg(leftX, leftY, topX, topY); seg(botX, botY, rightX, rightY); break;
          case 6: case 9: seg(topX, topY, botX, botY); break;
          case 7: case 8: seg(leftX, leftY, topX, topY); break;
          case 10: seg(leftX, leftY, botX, botY); seg(topX, topY, rightX, rightY); break;
        }
      }
    }
    ctx.stroke();
    ctx.restore();
    void b;

    this.hitCurves.push({
      id: item.id,
      kind: 'implicit',
      evalXY: function (x, y) { return self._evalXY(item.parsed, x, y); },
      color: item.color
    });
  };

  /* ---------------- Pontos Notáveis ---------------- */
  function sameNotable(a, b) {
    return !!(a && b && a.type === b.type && Math.abs(a.x - b.x) < 1e-3 && Math.abs(a.y - b.y) < 1e-3);
  }

  function notableColor(type) {
    if (type === 'root') return '#dc2626';
    if (type === 'intersection') return '#0f172a';
    if (type === 'max') return '#7c3aed';
    if (type === 'min') return '#2563eb';
    return '#059669'; // y-intercept / outros
  }

  function notableTitle(p) {
    if (p.type === 'root') return 'Raiz (zero da função)';
    if (p.type === 'y-intercept') return 'Intercepto em Y';
    if (p.type === 'x-intercept') return 'Intercepto em X';
    if (p.type === 'min') return 'Mínimo local (vértice)';
    if (p.type === 'max') return 'Máximo local (vértice)';
    if (p.type === 'intersection') return p.label || 'Interseção entre curvas';
    return p.label || 'Ponto notável';
  }

  LabViewport.prototype._renderNotablePoints = function (ctx) {
    var pts = this.data.notablePoints || [];
    if (!pts.length) return;
    var proj = this.projectorMode;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var sp = this.w2s(p.x, p.y);
      if (sp.x < -14 || sp.x > this.width + 14 || sp.y < -14 || sp.y > this.height + 14) continue;
      var active = sameNotable(this.data.selectedNotable, p) || sameNotable(this.data.hoveredNotable, p);
      var col = notableColor(p.type);
      var r = (active ? 8.2 : 6.0) + (proj ? 1.8 : 0);
      if (active) {
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(col, 0.22);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.lineWidth = active ? 2.6 : 2.1;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }
  };

  /* ---------------- Camada SVG de Geometria Dinâmica ---------------- */
  LabViewport.prototype._clipInfiniteLine = function (x1, y1, x2, y2, isRay) {
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.hypot(dx, dy);
    if (len < 1e-8) return null;
    var ux = dx / len, uy = dy / len;
    var span = Math.max(this.width / this.scaleX, this.height / this.scaleY) * 2.5 + 10;
    var a = isRay ? { x: x1, y: y1 } : { x: x1 - ux * span, y: y1 - uy * span };
    var b = { x: x1 + ux * span, y: y1 + uy * span };
    return { a: this.w2s(a.x, a.y), b: this.w2s(b.x, b.y) };
  };

  LabViewport.prototype._renderGeometrySvg = function () {
    this.gPoly.innerHTML = '';
    this.gLines.innerHTML = '';
    this.gAngles.innerHTML = '';
    this.gPreview.innerHTML = '';
    this.gPoints.innerHTML = '';
    this.gLabels.innerHTML = '';

    var objs = this.data.geometry || [];
    var byId = {};
    for (var i = 0; i < objs.length; i++) byId[objs[i].id] = objs[i];

    var proj = this.projectorMode;
    var pending = this.data.pendingIds || [];
    var baseSW = proj ? 3.4 : 2.2;
    var ptR = proj ? 8.2 : 6;
    var fontSz = proj ? 16 : 13;

    for (var j = 0; j < objs.length; j++) {
      var o = objs[j];
      if (!o.visible || !o.defined || !o.computed) continue;
      var color = o.color || '#1d4ed8';
      var isHover = this.data.hoverGeomId === o.id;
      var sw = isHover ? baseSW + 1.4 : baseSW;

      var renderType = ((o.type === 'transform' || o.type === 'regular_polygon' || o.type === 'circle3') && o.computed.renderAs) ? o.computed.renderAs : o.type;
      var gDash = svgDashArray(o.lineStyle, null);
      var gOp = typeof o.opacity === 'number' ? o.opacity : 1;
      var gSW = (o.lineWidth ? o.lineWidth : baseSW) + (isHover ? 1.4 : 0);

      if (renderType === 'polygon') {
        var ptsStr = o.computed.vertices.map(function (v) {
          var s = this.w2s(v.x, v.y);
          return s.x.toFixed(1) + ',' + s.y.toFixed(1);
        }, this).join(' ');
        createSvgEl('polygon', {
          points: ptsStr,
          fill: hexToRgba(color, 0.14 * gOp),
          stroke: color,
          'stroke-width': gSW,
          'stroke-dasharray': gDash,
          'stroke-opacity': gOp,
          'stroke-linejoin': 'round'
        }, this.gPoly);

        // Área no baricentro
        var cx = 0, cy = 0;
        for (var v = 0; v < o.computed.vertices.length; v++) {
          cx += o.computed.vertices[v].x;
          cy += o.computed.vertices[v].y;
        }
        cx /= o.computed.vertices.length;
        cy /= o.computed.vertices.length;
        var cs = this.w2s(cx, cy);
        // Evita sobreposição com pontos próximos ao baricentro (ex.: circuncentro O)
        var labelY = cs.y;
        for (var pi = 0; pi < objs.length; pi++) {
          var po = objs[pi];
          if (!po.visible || !po.defined || !G.isPointLike(po)) continue;
          var ps = this.w2s(po.computed.x, po.computed.y);
          if (Math.hypot(ps.x - cs.x, ps.y - labelY) < 34) {
            labelY = ps.y + 28;
          }
        }
        var aTxt = createSvgEl('text', {
          x: cs.x, y: labelY,
          fill: color,
          'font-size': fontSz - 1,
          'font-weight': '700',
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
          'paint-order': 'stroke',
          stroke: 'rgba(250,250,250,0.92)',
          'stroke-width': '4'
        }, this.gLabels);
        aTxt.textContent = 'Área ' + P.fmtNum(o.computed.area, 2);
      } else if (renderType === 'circle') {
        var cc = this.w2s(o.computed.cx, o.computed.cy);
        var rx = o.computed.r * this.scaleX;
        var ry = o.computed.r * this.scaleY;
        createSvgEl('ellipse', {
          cx: cc.x, cy: cc.y,
          rx: Math.max(1, rx), ry: Math.max(1, ry),
          fill: hexToRgba(color, 0.05 * gOp),
          stroke: color,
          'stroke-width': gSW,
          'stroke-dasharray': gDash,
          'stroke-opacity': gOp
        }, this.gLines);
      } else if (renderType === 'vector') {
        var vs1 = this.w2s(o.computed.x1, o.computed.y1);
        var vs2 = this.w2s(o.computed.x2, o.computed.y2);
        createSvgEl('line', {
          x1: vs1.x, y1: vs1.y, x2: vs2.x, y2: vs2.y,
          stroke: color, 'stroke-width': gSW + 0.4, 'stroke-linecap': 'round',
          'stroke-dasharray': gDash, 'stroke-opacity': gOp
        }, this.gLines);
        var vang = Math.atan2(vs2.y - vs1.y, vs2.x - vs1.x);
        var al = proj ? 14 : 11;
        createSvgEl('polygon', {
          points: [
            vs2.x + ',' + vs2.y,
            (vs2.x - al * Math.cos(vang - 0.35)) + ',' + (vs2.y - al * Math.sin(vang - 0.35)),
            (vs2.x - al * Math.cos(vang + 0.35)) + ',' + (vs2.y - al * Math.sin(vang + 0.35))
          ].join(' '),
          fill: color, 'fill-opacity': gOp
        }, this.gLines);
      } else if (renderType === 'segment') {
        var s1 = this.w2s(o.computed.x1, o.computed.y1);
        var s2 = this.w2s(o.computed.x2, o.computed.y2);
        createSvgEl('line', {
          x1: s1.x, y1: s1.y, x2: s2.x, y2: s2.y,
          stroke: color, 'stroke-width': gSW, 'stroke-linecap': 'round',
          'stroke-dasharray': gDash, 'stroke-opacity': gOp
        }, this.gLines);
      } else if (G.isLinearLike(o)) {
        var seg = this._clipInfiniteLine(o.computed.x1, o.computed.y1, o.computed.x2, o.computed.y2, o.type === 'ray' || o.type === 'angle_bisector');
        if (seg) {
          var isAux = o.type === 'parallel' || o.type === 'perpendicular' || o.type === 'perp_bisector' || o.type === 'angle_bisector';
          var defDash = (o.type === 'perp_bisector' || o.type === 'angle_bisector') ? '7 5' : null;
          createSvgEl('line', {
            x1: seg.a.x, y1: seg.a.y, x2: seg.b.x, y2: seg.b.y,
            stroke: color,
            'stroke-width': isAux ? Math.max(1.6, gSW - 0.3) : gSW,
            'stroke-dasharray': svgDashArray(o.lineStyle, defDash),
            'stroke-opacity': gOp
          }, this.gLines);
        }
      } else if (o.type === 'angle') {
        this._renderAngleSvg(o, color, proj, fontSz);
      } else if (o.type === 'measure') {
        this._renderMeasureBadge(o, byId[o.target], color, fontSz, objs, byId);
      }
    }

    // Preview da construção em andamento
    this._renderPreviewSvg(byId, pending, baseSW);

    // Pontos por cima de tudo
    for (var k = 0; k < objs.length; k++) {
      var p = objs[k];
      if (!p.visible || !p.defined || !G.isPointLike(p)) continue;
      if (p.trace) {
        p._tracePts = p._tracePts || [];
        var lastT = p._tracePts[p._tracePts.length - 1];
        if (!lastT || Math.hypot(p.computed.x - lastT.x, p.computed.y - lastT.y) > 0.04) {
          p._tracePts.push({ x: p.computed.x, y: p.computed.y });
          if (p._tracePts.length > 260) p._tracePts.shift();
        }
        if (p._tracePts.length >= 2) {
          var tCol = p.color || '#2563eb';
          var dTrace = '';
          for (var ti = 0; ti < p._tracePts.length; ti++) {
            var tsp = this.w2s(p._tracePts[ti].x, p._tracePts[ti].y);
            dTrace += (ti === 0 ? 'M' : 'L') + tsp.x.toFixed(1) + ',' + tsp.y.toFixed(1);
          }
          createSvgEl('path', {
            d: dTrace,
            fill: 'none',
            stroke: tCol,
            'stroke-width': proj ? 2.6 : 1.9,
            'stroke-opacity': 0.55,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round'
          }, this.gLines);
        }
      }
      var sp = this.w2s(p.computed.x, p.computed.y);
      var isDep = p.type !== 'point';
      var isSel = pending.indexOf(p.id) !== -1 || this.data.hoverPointId === p.id;
      var pColor = p.color || (isDep ? '#475569' : '#1d4ed8');
      var r = isSel ? ptR + 2 : ptR;

      if (isSel) {
        createSvgEl('circle', {
          cx: sp.x, cy: sp.y, r: r + 5,
          fill: hexToRgba(pColor, 0.16), stroke: 'none'
        }, this.gPoints);
      }

      if (isDep) {
        // Losango elegante para pontos dependentes (ponto médio / interseção)
        var dPts = [
          sp.x + ',' + (sp.y - r),
          (sp.x + r) + ',' + sp.y,
          sp.x + ',' + (sp.y + r),
          (sp.x - r) + ',' + sp.y
        ].join(' ');
        createSvgEl('polygon', {
          points: dPts,
          fill: p.type === 'intersection' ? '#0f172a' : '#f59e0b',
          stroke: '#ffffff',
          'stroke-width': 2
        }, this.gPoints);
      } else {
        createSvgEl('circle', {
          cx: sp.x, cy: sp.y, r: r,
          fill: pColor,
          stroke: '#ffffff',
          'stroke-width': 2.2
        }, this.gPoints);
      }

      var labelTxt = p.label || '';
      if (labelTxt) {
        var t = createSvgEl('text', {
          x: sp.x + r + 5,
          y: sp.y - r - 2,
          fill: isDep ? '#334155' : pColor,
          'font-size': fontSz,
          'font-weight': '700',
          'font-family': 'Georgia, serif',
          'font-style': 'italic',
          'paint-order': 'stroke',
          stroke: 'rgba(250,250,250,0.95)',
          'stroke-width': '4'
        }, this.gLabels);
        t.textContent = labelTxt;
      }
    }
    // Anticolisão geral de rótulos SVG (evita pontos/ângulos/áreas sobrepostos)
    var lblNodes = this.gLabels.querySelectorAll('text');
    var placed = [];
    for (var li = 0; li < lblNodes.length; li++) {
      var node = lblNodes[li];
      var lx = parseFloat(node.getAttribute('x')) || 0;
      var ly = parseFloat(node.getAttribute('y')) || 0;
      var estW = Math.max(18, (node.textContent || '').length * 7.5);
      var estH = fontSz + 4;
      for (var tries = 0; tries < 6; tries++) {
        var hit = false;
        for (var pi2 = 0; pi2 < placed.length; pi2++) {
          var q = placed[pi2];
          if (Math.abs(lx - q.x) < (estW + q.w) * 0.46 && Math.abs(ly - q.y) < (estH + q.h) * 0.62) {
            hit = true;
            ly += estH + 3;
            break;
          }
        }
        if (!hit) break;
      }
      node.setAttribute('x', String(lx));
      node.setAttribute('y', String(ly));
      placed.push({ x: lx, y: ly, w: estW, h: estH });
    }
  };

  LabViewport.prototype._renderAngleSvg = function (o, color, proj, fontSz) {
    var c = o.computed;
    var sv = this.w2s(c.vx, c.vy);
    var arcR = proj ? 34 : 26;

    // Direções em coordenadas de tela (Y invertido!)
    var a1 = Math.atan2(-(Math.sin(c.ang1) * this.scaleY), Math.cos(c.ang1) * this.scaleX);
    var a2 = Math.atan2(-(Math.sin(c.ang2) * this.scaleY), Math.cos(c.ang2) * this.scaleX);
    var diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;

    if (c.isRight && Math.abs(this.scaleX - this.scaleY) < 1e-2) {
      var sq = proj ? 18 : 14;
      var p1x = sv.x + Math.cos(a1) * sq, p1y = sv.y + Math.sin(a1) * sq;
      var p2x = sv.x + Math.cos(a2) * sq, p2y = sv.y + Math.sin(a2) * sq;
      var pCx = p1x + (p2x - sv.x), pCy = p1y + (p2y - sv.y);
      createSvgEl('path', {
        d: 'M ' + p1x + ' ' + p1y + ' L ' + pCx + ' ' + pCy + ' L ' + p2x + ' ' + p2y,
        fill: 'none',
        stroke: color,
        'stroke-width': proj ? 2.4 : 1.9
      }, this.gAngles);
      createSvgEl('circle', { cx: (sv.x + pCx) * 0.5, cy: (sv.y + pCy) * 0.5, r: 2, fill: color }, this.gAngles);
    } else {
      var sx1 = sv.x + Math.cos(a1) * arcR;
      var sy1 = sv.y + Math.sin(a1) * arcR;
      var sx2 = sv.x + Math.cos(a2) * arcR;
      var sy2 = sv.y + Math.sin(a2) * arcR;
      var sweepFlag = diff >= 0 ? 1 : 0;
      createSvgEl('path', {
        d: 'M ' + sv.x + ' ' + sv.y + ' L ' + sx1 + ' ' + sy1 + ' A ' + arcR + ' ' + arcR + ' 0 0 ' + sweepFlag + ' ' + sx2 + ' ' + sy2 + ' Z',
        fill: hexToRgba(color, 0.16),
        stroke: 'none'
      }, this.gAngles);
      createSvgEl('path', {
        d: 'M ' + sx1 + ' ' + sy1 + ' A ' + arcR + ' ' + arcR + ' 0 0 ' + sweepFlag + ' ' + sx2 + ' ' + sy2,
        fill: 'none',
        stroke: color,
        'stroke-width': proj ? 2.4 : 1.8
      }, this.gAngles);
    }

    var midA = a1 + diff * 0.5;
    var tx = sv.x + Math.cos(midA) * (arcR + (proj ? 19 : 15));
    var ty = sv.y + Math.sin(midA) * (arcR + (proj ? 19 : 15));
    var txt = createSvgEl('text', {
      x: tx, y: ty,
      fill: color,
      'font-size': fontSz - 1,
      'font-weight': '700',
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
      'paint-order': 'stroke',
      stroke: 'rgba(250,250,250,0.95)',
      'stroke-width': '4'
    }, this.gLabels);
    txt.textContent = P.fmtNum(c.deg, 1) + '°';
  };

  LabViewport.prototype._renderMeasureBadge = function (o, tgt, color, fontSz, allObjs, byId) {
    if (!tgt || !tgt.defined || !tgt.computed) return;
    if (tgt.type === 'segment') {
      var s1 = this.w2s(tgt.computed.x1, tgt.computed.y1);
      var s2 = this.w2s(tgt.computed.x2, tgt.computed.y2);
      var mx = (s1.x + s2.x) * 0.5;
      var my = (s1.y + s2.y) * 0.5;
      var dx = s2.x - s1.x;
      var dy = s2.y - s1.y;
      var segLen = Math.hypot(dx, dy) || 1;
      // Vetor normal unitário em coordenadas de tela
      var nx = -dy / segLen;
      var ny = dx / segLen;

      // Se o segmento for lado de algum polígono, empurra SEMPRE para fora do centroide!
      var polyFound = null;
      if (allObjs && byId && tgt.p1 && tgt.p2) {
        for (var i = 0; i < allObjs.length; i++) {
          var cand = allObjs[i];
          if (cand.type === 'polygon' && cand.defined && cand.points && cand.points.length >= 3) {
            if (cand.points.indexOf(tgt.p1) !== -1 && cand.points.indexOf(tgt.p2) !== -1) {
              polyFound = cand;
              break;
            }
          }
        }
      }
      if (polyFound && polyFound.computed && polyFound.computed.vertices) {
        var cxW = 0, cyW = 0, verts = polyFound.computed.vertices;
        for (var j = 0; j < verts.length; j++) { cxW += verts[j].x; cyW += verts[j].y; }
        cxW /= verts.length; cyW /= verts.length;
        var cs = this.w2s(cxW, cyW);
        var dotOut = (mx - cs.x) * nx + (my - cs.y) * ny;
        if (dotOut < 0) { nx = -nx; ny = -ny; }
      } else {
        // Segmento avulso: prefere acima (ny < 0); se vertical, prefere direita (nx > 0)
        if (ny > 0.25 || (Math.abs(ny) <= 0.25 && nx < 0)) { nx = -nx; ny = -ny; }
      }

      // Lados verticais ganham folga extra horizontal porque o texto é mais largo que alto
      var baseOff = Math.max(14, fontSz * 1.15);
      var off = baseOff + Math.abs(nx) * (fontSz * 0.9);
      var tx = mx + nx * off;
      var ty = my + ny * off;
      var tSeg = createSvgEl('text', {
        x: tx, y: ty,
        fill: color,
        'font-size': fontSz - 1,
        'font-weight': '700',
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        'paint-order': 'stroke',
        stroke: 'rgba(250,250,250,0.95)',
        'stroke-width': '4'
      }, this.gLabels);
      tSeg.textContent = 'd = ' + P.fmtNum(tgt.computed.length, 2);
      return;
    }
    if (tgt.type === 'circle') {
      var sp = this.w2s(tgt.computed.cx, tgt.computed.cy + tgt.computed.r);
      var t = createSvgEl('text', {
        x: sp.x, y: sp.y - 10,
        fill: color,
        'font-size': fontSz - 1,
        'font-weight': '700',
        'text-anchor': 'middle',
        'paint-order': 'stroke',
        stroke: 'rgba(250,250,250,0.95)',
        'stroke-width': '4'
      }, this.gLabels);
      t.textContent = 'r = ' + P.fmtNum(tgt.computed.r, 2) + ' • C = ' + P.fmtNum(tgt.computed.circumference, 2);
    }
  };

  LabViewport.prototype._renderPreviewSvg = function (byId, pending, sw) {
    var pw = this.data.previewWorld;
    if (!pw || !pending.length) return;
    var tool = this.data.tool;
    var ps = this.w2s(pw.x, pw.y);
    var p0 = byId[pending[0]];
    if (!p0 || !p0.computed) return;

    if (tool === 'segment' || tool === 'line' || tool === 'ray' || tool === 'perp_bisector') {
      var s0 = this.w2s(p0.computed.x, p0.computed.y);
      createSvgEl('line', {
        x1: s0.x, y1: s0.y, x2: ps.x, y2: ps.y,
        stroke: '#64748b', 'stroke-width': 2, 'stroke-dasharray': '6 5'
      }, this.gPreview);
    } else if (tool === 'circle') {
      var cs = this.w2s(p0.computed.x, p0.computed.y);
      var rad = Math.hypot(pw.x - p0.computed.x, pw.y - p0.computed.y);
      createSvgEl('ellipse', {
        cx: cs.x, cy: cs.y, rx: Math.max(1, rad * this.scaleX), ry: Math.max(1, rad * this.scaleY),
        fill: 'none', stroke: '#64748b', 'stroke-width': 2, 'stroke-dasharray': '6 5'
      }, this.gPreview);
    } else if (tool === 'polygon') {
      var pts = pending.map(function (id) {
        var o = byId[id];
        return o && o.computed ? this.w2s(o.computed.x, o.computed.y) : null;
      }, this).filter(Boolean);
      pts.push(ps);
      if (pts.length >= 2) {
        createSvgEl('polyline', {
          points: pts.map(function (q) { return q.x.toFixed(1) + ',' + q.y.toFixed(1); }).join(' '),
          fill: 'none', stroke: '#64748b', 'stroke-width': sw, 'stroke-dasharray': '6 5'
        }, this.gPreview);
      }
    }
  };

  /* ---------------- Tooltips Flutuantes em KaTeX ---------------- */
  LabViewport.prototype._renderTooltips = function () {
    if (!this.tooltipLayer) return;
    this.tooltipLayer.innerHTML = '';
    var p = this.data.selectedNotable || this.data.hoveredNotable;
    if (!p) return;
    var sp = this.w2s(p.x, p.y);
    if (sp.x < -12 || sp.x > this.width + 12 || sp.y < -12 || sp.y > this.height + 12) return;

    var card = document.createElement('div');
    card.className = 'lg-notable-tooltip';
    card.style.left = '0px';
    card.style.top = '0px';
    card.style.visibility = 'hidden';

    var CAS = global.CMAT_LAB_CAS;
    var exX = CAS ? CAS.toExactLatex(p.x) : P.fmtNumLatex(p.x, 3);
    var exY = CAS ? CAS.toExactLatex(p.y) : P.fmtNumLatex(p.y, 3);
    var decX = P.fmtNumLatex(p.x, 3), decY = P.fmtNumLatex(p.y, 3);
    var tex = '\\left(' + exX + ',\\; ' + exY + '\\right)';
    if ((exX !== decX || exY !== decY) && (exX.indexOf('\\') !== -1 || exY.indexOf('\\') !== -1)) {
      tex += ' \\approx \\left(' + decX + ',\\; ' + decY + '\\right)';
    }

    var head = document.createElement('div');
    head.className = 'lg-nt-head';
    var dot = document.createElement('span');
    dot.className = 'lg-nt-dot';
    dot.style.background = notableColor(p.type);
    var tag = document.createElement('span');
    tag.className = 'lg-nt-tag';
    tag.textContent = notableTitle(p);
    head.appendChild(dot);
    head.appendChild(tag);

    var math = document.createElement('div');
    math.className = 'lg-nt-math';
    if (global.katex) {
      try { global.katex.render(tex, math, { throwOnError: false }); }
      catch (_) { math.textContent = '(' + P.fmtNum(p.x, 3) + '; ' + P.fmtNum(p.y, 3) + ')'; }
    } else {
      math.textContent = '(' + P.fmtNum(p.x, 3) + '; ' + P.fmtNum(p.y, 3) + ')';
    }
    card.appendChild(head);
    card.appendChild(math);
    this.tooltipLayer.appendChild(card);

    // Mede largura/altura reais para NUNCA cortar na borda (celular ou desktop!)
    var cw = card.offsetWidth || 160;
    var ch = card.offsetHeight || 48;
    var left = sp.x - cw * 0.5;
    left = Math.max(10, Math.min(Math.max(10, this.width - cw - 10), left));
    var top = sp.y - ch - 16;
    if (top < 10) top = Math.min(Math.max(10, this.height - ch - 10), sp.y + 18);
    card.style.left = Math.round(left) + 'px';
    card.style.top = Math.round(top) + 'px';
    card.style.visibility = 'visible';
  };

  /* ---------------- Hit-testing ---------------- */
  LabViewport.prototype.hitTestPoint = function (sx, sy, tol) {
    tol = tol || (this.projectorMode ? 20 : 14);
    var objs = this.data.geometry || [];
    var best = null, bestD = tol;
    for (var i = objs.length - 1; i >= 0; i--) {
      var o = objs[i];
      if (!o.visible || !o.defined || !G.isPointLike(o)) continue;
      var sp = this.w2s(o.computed.x, o.computed.y);
      var d = Math.hypot(sp.x - sx, sp.y - sy);
      if (d <= bestD) { bestD = d; best = o; }
    }
    return best;
  };

  LabViewport.prototype.hitTestGeom = function (sx, sy, tol) {
    tol = tol || 10;
    var objs = this.data.geometry || [];
    var w = this.s2w(sx, sy);
    var best = null, bestD = tol;
    for (var i = objs.length - 1; i >= 0; i--) {
      var o = objs[i];
      if (!o.visible || !o.defined || !o.computed) continue;
      var d = Infinity;
      if (G.isLinearLike(o)) {
        var s1 = this.w2s(o.computed.x1, o.computed.y1);
        var s2 = this.w2s(o.computed.x2, o.computed.y2);
        var dx = s2.x - s1.x, dy = s2.y - s1.y;
        var l2 = dx * dx + dy * dy;
        if (l2 > 1e-6) {
          var t = ((sx - s1.x) * dx + (sy - s1.y) * dy) / l2;
          if (o.type === 'segment') t = Math.max(0, Math.min(1, t));
          else if (o.type === 'ray' || o.type === 'angle_bisector') t = Math.max(0, t);
          d = Math.hypot(sx - (s1.x + t * dx), sy - (s1.y + t * dy));
        }
      } else if (o.type === 'circle' || o.type === 'circle3') {
        var cc = this.w2s(o.computed.cx, o.computed.cy);
        var rx = o.computed.r * this.scaleX;
        var ry = o.computed.r * this.scaleY;
        var nx = (sx - cc.x) / Math.max(1, rx);
        var ny = (sy - cc.y) / Math.max(1, ry);
        d = Math.abs(Math.hypot(nx, ny) - 1) * Math.min(rx, ry);
      } else if (o.type === 'vector') {
        var v1 = this.w2s(o.computed.x1, o.computed.y1);
        var v2 = this.w2s(o.computed.x2, o.computed.y2);
        var vdx = v2.x - v1.x, vdy = v2.y - v1.y;
        var vl2 = vdx * vdx + vdy * vdy;
        if (vl2 > 1e-6) {
          var vt = Math.max(0, Math.min(1, ((sx - v1.x) * vdx + (sy - v1.y) * vdy) / vl2));
          d = Math.hypot(sx - (v1.x + vt * vdx), sy - (v1.y + vt * vdy));
        }
      } else if (o.type === 'polygon' || o.type === 'regular_polygon') {
        // Verifica distância ao centro aproximado ou bordas
        var verts = o.computed.vertices;
        for (var v = 0; v < verts.length; v++) {
          var a = this.w2s(verts[v].x, verts[v].y);
          var b2 = this.w2s(verts[(v + 1) % verts.length].x, verts[(v + 1) % verts.length].y);
          var pdx = b2.x - a.x, pdy = b2.y - a.y;
          var pl2 = pdx * pdx + pdy * pdy;
          if (pl2 > 1e-6) {
            var pt = Math.max(0, Math.min(1, ((sx - a.x) * pdx + (sy - a.y) * pdy) / pl2));
            d = Math.min(d, Math.hypot(sx - (a.x + pt * pdx), sy - (a.y + pt * pdy)));
          }
        }
      }
      if (d < bestD) { bestD = d; best = o; }
    }
    void w;
    return best;
  };

  LabViewport.prototype.hitTestNotable = function (sx, sy, tol) {
    tol = tol || 12;
    var pts = this.data.notablePoints || [];
    var best = null, bestD = tol;
    for (var i = 0; i < pts.length; i++) {
      var sp = this.w2s(pts[i].x, pts[i].y);
      var d = Math.hypot(sp.x - sx, sp.y - sy);
      if (d <= bestD) { bestD = d; best = pts[i]; }
    }
    return best;
  };

  LabViewport.prototype.hitTestCurve = function (sx, sy, tol) {
    tol = tol || 14;
    var w = this.s2w(sx, sy);
    var best = null, bestD = tol;
    var stepPx = Math.max(2, tol * 0.35);
    for (var i = this.hitCurves.length - 1; i >= 0; i--) {
      var hc = this.hitCurves[i];
      var d = Infinity;
      if (hc.kind === 'explicit') {
        // Distância perpendicular real (funciona em rampas íngremes!) + vizinhança horizontal
        var offsets = [-tol, -stepPx, 0, stepPx, tol];
        for (var oi = 0; oi < offsets.length; oi++) {
          var sxTry = sx + offsets[oi];
          var wxTry = (sxTry - this.cx) / this.scaleX;
          var yTry = hc.fn(wxTry);
          if (!isFinite(yTry)) continue;
          var syTry = this.cy - yTry * this.scaleY;
          var dEucl = Math.hypot(sxTry - sx, syTry - sy);
          if (dEucl < d) d = dEucl;
          // Também estima distância normal local pela derivada em pixels
          if (offsets[oi] === 0) {
            var epsPx = 1.5;
            var yR = hc.fn((sx + epsPx - this.cx) / this.scaleX);
            if (isFinite(yR)) {
              var slopePx = ((this.cy - yR * this.scaleY) - syTry) / epsPx;
              var dPerp = Math.abs(syTry - sy) / Math.hypot(1, slopePx);
              if (dPerp < d) d = dPerp;
            }
          }
        }
      } else if (hc.kind === 'explicit_x') {
        var offsetsY = [-tol, -stepPx, 0, stepPx, tol];
        for (var oy = 0; oy < offsetsY.length; oy++) {
          var syTryX = sy + offsetsY[oy];
          var wyTry = (this.cy - syTryX) / this.scaleY;
          var xTry = hc.fnY(wyTry);
          if (!isFinite(xTry)) continue;
          var sxTryX = this.cx + xTry * this.scaleX;
          var dEuclX = Math.hypot(sxTryX - sx, syTryX - sy);
          if (dEuclX < d) d = dEuclX;
          if (offsetsY[oy] === 0) {
            var xR = hc.fnY((this.cy - (sy + 1.5)) / this.scaleY);
            if (isFinite(xR)) {
              var slopePy = ((this.cx + xR * this.scaleX) - sxTryX) / 1.5;
              var dPerpX = Math.abs(sxTryX - sx) / Math.hypot(1, slopePy);
              if (dPerpX < d) d = dPerpX;
            }
          }
        }
      } else if (hc.kind === 'implicit') {
        var v = hc.evalXY(w.x, w.y);
        if (isFinite(v) && Math.abs(v) < 2.5) {
          var eps = 2 / Math.max(10, this.scaleX);
          var gx = (hc.evalXY(w.x + eps, w.y) - v) / eps;
          var gy = (hc.evalXY(w.x, w.y + eps) - v) / eps;
          var gNorm = Math.hypot(gx, gy);
          if (gNorm > 1e-6) d = Math.abs(v / gNorm) * Math.min(this.scaleX, this.scaleY);
        }
      }
      if (d < bestD) { bestD = d; best = hc; }
    }
    return best;
  };

  /* ---------------- Exportação PNG Composta (Canvas + SVG) ---------------- */
  LabViewport.prototype.exportPNG = function (filename, scaleOverride) {
    var self = this;
    var out = document.createElement('canvas');
    var scale = Math.max(1, Math.min(4, Number(scaleOverride) || Math.max(2, this.dpr || 2)));
    out.width = Math.round(this.width * scale);
    out.height = Math.round(this.height * scale);
    var octx = out.getContext('2d');
    octx.scale(scale, scale);

    // 1) Copia camada Canvas (grade, eixos, curvas, inequações, pontos algébricos)
    octx.drawImage(this.canvas, 0, 0, this.width, this.height);

    // 2) Serializa camada SVG e desenha por cima
    var xml = new XMLSerializer().serializeToString(this.svg);
    if (!xml.includes('xmlns=')) {
      xml = xml.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    var svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(svgBlob);
    var img = new Image();
    img.onload = function () {
      octx.drawImage(img, 0, 0, self.width, self.height);
      URL.revokeObjectURL(url);

      // 3) Marca d'água discreta CMAT
      octx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      octx.fillStyle = 'rgba(71, 85, 105, 0.72)';
      octx.textAlign = 'right';
      octx.textBaseline = 'bottom';
      octx.fillText('CMAT - Prof. Pedro Ivo Brasil', self.width - 12, self.height - 10);

      var a = document.createElement('a');
      a.download = filename || 'lab-grafico-cmat.png';
      a.href = out.toDataURL('image/png');
      a.click();
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      octx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      octx.fillStyle = 'rgba(71, 85, 105, 0.72)';
      octx.textAlign = 'right';
      octx.textBaseline = 'bottom';
      octx.fillText('CMAT - Prof. Pedro Ivo Brasil', self.width - 12, self.height - 10);
      var a = document.createElement('a');
      a.download = filename || 'lab-grafico-cmat.png';
      a.href = out.toDataURL('image/png');
      a.click();
    };
    img.src = url;
  };

  global.CMAT_LAB_VIEWPORT = LabViewport;
})(window);
