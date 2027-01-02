/* =========================================================================
   CMAT — Mesa de Desenho Geométrico (Instrumentos Virtuais)
   100% offline • SVG vetorial em coordenadas de tela (sempre nítido!)
   Instrumentos v1: Régua, Compasso e Transferidor
   - Pointer Events unificados (mouse, toque e lousa digital)
   - Régua com imã em 2 pontos, pivô inteligente e traçado na borda com medida
   - Compasso com raio editável, trava de raio, inversão de lado e arco contínuo
   - Transferidor com escalas dupla/inversível, braço medidor e carimbo didático
   ========================================================================= */
(function (global) {
  'use strict';

  var G = global.CMAT_MESA_GEOM;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs, parent) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function formatNumBR(n, dec) {
    return n.toFixed(dec).replace('.', ',');
  }

  /* Normaliza diferença angular para (-π, π] */
  function angleDiff(a, b) {
    var d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d <= -Math.PI) d += Math.PI * 2;
    return d;
  }

  /* Ajusta ângulo com snap suave aos múltiplos (ex.: 15° ou 45°) */
  function snapAngle(angleRad, stepDeg, tolDeg) {
    var deg = G.radToDeg(angleRad);
    var snapped = Math.round(deg / stepDeg) * stepDeg;
    if (Math.abs(deg - snapped) <= tolDeg) {
      return G.degToRad(snapped);
    }
    return angleRad;
  }

  /* ---------------- Classe controladora dos instrumentos ---------------- */

  function InstrumentosController(svgLayer, callbacks) {
    this.svg = svgLayer;
    this.cb = callbacks || {};
    this.active = null; // 'ruler' | 'compass' | 'protractor' | null
    this.drag = null;
    this.snapRings = []; // [{ x, y, color }] em mundo
    this.liveBadge = null; // { sx, sy, text }

    this.ruler = {
      visible: false,
      x: -240,
      y: 40,
      angle: 0,
      lengthCm: 15,
      pivot: null, // { x, y } ponto travado para pivô
      locked: []   // até 2 pontos { x, y }
    };

    this.compass = {
      visible: false,
      cx: 0,
      cy: 0,
      radiusPx: G.cmToPx(4),
      armAngle: -Math.PI / 5,
      flipped: false,
      lockedRadius: false
    };

    this.protractor = {
      visible: false,
      cx: 0,
      cy: 120,
      baseAngle: 0,
      radiusPx: G.cmToPx(4.8),
      armDeg: 60, // [0, 180] medido a partir do lado zero ativo
      zeroSide: 'right' // 'right' (0° à direita) | 'left' (0° à esquerda)
    };

    this.setSquare = {
      visible: false,
      x: -100,
      y: 120,
      angle: 0,
      sizeCm: 6,
      mode: '45', // '45' (45°–45°–90°) | '3060' (30°–60°–90°)
      flipped: false
    };

    // Grupos SVG persistentes
    this.gRings = el('g', { id: 'inst-snap-rings', 'pointer-events': 'none' }, this.svg);
    this.gRuler = el('g', { id: 'inst-ruler' }, this.svg);
    this.gSetSquare = el('g', { id: 'inst-setsquare' }, this.svg);
    this.gProtractor = el('g', { id: 'inst-protractor' }, this.svg);
    this.gCompass = el('g', { id: 'inst-compass' }, this.svg);
    this.gBadge = el('g', { id: 'inst-live-badge', 'pointer-events': 'none' }, this.svg);

    this._bindEvents();
  }

  InstrumentosController.prototype._getView = function () {
    return this.cb.getView ? this.cb.getView() : { cx: 400, cy: 300, zoom: 1 };
  };

  InstrumentosController.prototype._w2s = function (wx, wy) {
    var v = this._getView();
    return { x: wx * v.zoom + v.cx, y: wy * v.zoom + v.cy };
  };

  InstrumentosController.prototype._s2w = function (sx, sy) {
    var v = this._getView();
    return { x: (sx - v.cx) / v.zoom, y: (sy - v.cy) / v.zoom };
  };

  InstrumentosController.prototype._isProj = function () {
    return !!(this.cb.isProjector && this.cb.isProjector());
  };

  InstrumentosController.prototype._getColor = function () {
    return this.cb.getColor ? this.cb.getColor() : '#1d4ed8';
  };

  InstrumentosController.prototype._getSnapPts = function () {
    return this.cb.getSnapPoints ? this.cb.getSnapPoints() : [];
  };

  InstrumentosController.prototype._getSnapOpts = function () {
    return this.cb.getSnapOptions ? this.cb.getSnapOptions() : { snapGrid: false, paper: 'branco' };
  };

  InstrumentosController.prototype._clientToSvg = function (e) {
    var r = this.svg.getBoundingClientRect();
    return { sx: e.clientX - r.left, sy: e.clientY - r.top };
  };

  InstrumentosController.prototype.setVisible = function (name, vis) {
    var inst = this[name];
    if (!inst) return;
    inst.visible = !!vis;
    if (vis) {
      // Posiciona suavemente perto do centro visível caso esteja fora da tela
      var rect = this.svg.getBoundingClientRect();
      var centroW = this._s2w(rect.width * 0.5, rect.height * 0.5);
      if (name === 'ruler') {
        var lenW = G.cmToPx(inst.lengthCm);
        var p0 = this._w2s(inst.x, inst.y);
        var p1 = this._w2s(inst.x + Math.cos(inst.angle) * lenW, inst.y + Math.sin(inst.angle) * lenW);
        var off = (p0.x < -120 && p1.x < -120) || (p0.x > rect.width + 120 && p1.x > rect.width + 120) ||
                  (p0.y < -120 && p1.y < -120) || (p0.y > rect.height + 120 && p1.y > rect.height + 120);
        if (off) {
          inst.x = centroW.x - lenW * 0.5;
          inst.y = centroW.y + 30;
          inst.angle = 0;
          inst.pivot = null;
          inst.locked = [];
        }
      } else if (name === 'setSquare') {
        var sqs = this._w2s(inst.x, inst.y);
        if (sqs.x < -80 || sqs.x > rect.width + 80 || sqs.y < -80 || sqs.y > rect.height + 80) {
          inst.x = centroW.x - G.cmToPx(inst.sizeCm) * 0.4;
          inst.y = centroW.y + G.cmToPx(inst.sizeCm) * 0.4;
          inst.angle = 0;
        }
      } else {
        var ps = this._w2s(inst.cx, inst.cy);
        if (ps.x < -80 || ps.x > rect.width + 80 || ps.y < -80 || ps.y > rect.height + 80) {
          inst.cx = centroW.x;
          inst.cy = centroW.y + (name === 'protractor' ? 40 : 0);
        }
      }
      this.active = name;
    } else if (this.active === name) {
      this.active = this.ruler.visible ? 'ruler'
        : this.setSquare.visible ? 'setSquare'
        : this.compass.visible ? 'compass'
        : this.protractor.visible ? 'protractor'
        : null;
    }
    this.snapRings = [];
    this.liveBadge = null;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.toggle = function (name) {
    if (!this[name]) return;
    if (this[name].visible && this.active === name) {
      this.setVisible(name, false);
    } else {
      this.setVisible(name, true);
    }
  };

  InstrumentosController.prototype.setActive = function (name) {
    if (name && (!this[name] || !this[name].visible)) return;
    this.active = name || null;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.getState = function () {
    return {
      active: this.active,
      ruler: {
        visible: this.ruler.visible,
        x: this.ruler.x, y: this.ruler.y,
        angle: this.ruler.angle,
        lengthCm: this.ruler.lengthCm
      },
      compass: {
        visible: this.compass.visible,
        cx: this.compass.cx, cy: this.compass.cy,
        radiusPx: this.compass.radiusPx,
        armAngle: this.compass.armAngle,
        flipped: this.compass.flipped,
        lockedRadius: this.compass.lockedRadius
      },
      protractor: {
        visible: this.protractor.visible,
        cx: this.protractor.cx, cy: this.protractor.cy,
        baseAngle: this.protractor.baseAngle,
        radiusPx: this.protractor.radiusPx,
        armDeg: this.protractor.armDeg,
        zeroSide: this.protractor.zeroSide
      },
      setSquare: {
        visible: this.setSquare.visible,
        x: this.setSquare.x, y: this.setSquare.y,
        angle: this.setSquare.angle,
        sizeCm: this.setSquare.sizeCm,
        mode: this.setSquare.mode,
        flipped: this.setSquare.flipped
      }
    };
  };

  InstrumentosController.prototype.setState = function (st) {
    if (!st) return;
    if (st.ruler) {
      this.ruler.visible = !!st.ruler.visible;
      if (isFinite(st.ruler.x)) this.ruler.x = st.ruler.x;
      if (isFinite(st.ruler.y)) this.ruler.y = st.ruler.y;
      if (isFinite(st.ruler.angle)) this.ruler.angle = st.ruler.angle;
      if (isFinite(st.ruler.lengthCm)) this.ruler.lengthCm = G.clamp(st.ruler.lengthCm, 5, 30);
      this.ruler.pivot = null;
      this.ruler.locked = [];
    }
    if (st.setSquare) {
      this.setSquare.visible = !!st.setSquare.visible;
      if (isFinite(st.setSquare.x)) this.setSquare.x = st.setSquare.x;
      if (isFinite(st.setSquare.y)) this.setSquare.y = st.setSquare.y;
      if (isFinite(st.setSquare.angle)) this.setSquare.angle = st.setSquare.angle;
      if (isFinite(st.setSquare.sizeCm)) this.setSquare.sizeCm = G.clamp(st.setSquare.sizeCm, 4, 12);
      if (st.setSquare.mode === '45' || st.setSquare.mode === '3060') this.setSquare.mode = st.setSquare.mode;
      this.setSquare.flipped = !!st.setSquare.flipped;
    }
    if (st.compass) {
      this.compass.visible = !!st.compass.visible;
      if (isFinite(st.compass.cx)) this.compass.cx = st.compass.cx;
      if (isFinite(st.compass.cy)) this.compass.cy = st.compass.cy;
      if (isFinite(st.compass.radiusPx)) this.compass.radiusPx = G.clamp(st.compass.radiusPx, 10, G.cmToPx(20));
      if (isFinite(st.compass.armAngle)) this.compass.armAngle = st.compass.armAngle;
      this.compass.flipped = !!st.compass.flipped;
      this.compass.lockedRadius = !!st.compass.lockedRadius;
    }
    if (st.protractor) {
      this.protractor.visible = !!st.protractor.visible;
      if (isFinite(st.protractor.cx)) this.protractor.cx = st.protractor.cx;
      if (isFinite(st.protractor.cy)) this.protractor.cy = st.protractor.cy;
      if (isFinite(st.protractor.baseAngle)) this.protractor.baseAngle = st.protractor.baseAngle;
      if (isFinite(st.protractor.radiusPx)) this.protractor.radiusPx = G.clamp(st.protractor.radiusPx, 80, 420);
      if (isFinite(st.protractor.armDeg)) this.protractor.armDeg = G.clamp(st.protractor.armDeg, 0, 180);
      if (st.protractor.zeroSide === 'left' || st.protractor.zeroSide === 'right') {
        this.protractor.zeroSide = st.protractor.zeroSide;
      }
    }
    this.active = st.active && this[st.active] && this[st.active].visible ? st.active : null;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  /* ---------------- Ações rápidas (chamadas pela barra contextual) ---------------- */

  InstrumentosController.prototype.rulerResetAngle = function () {
    this.ruler.angle = 0;
    this.ruler.pivot = null;
    this.ruler.locked = [];
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.rulerChangeLength = function (deltaCm) {
    this.ruler.lengthCm = G.clamp(Math.round((this.ruler.lengthCm + deltaCm) * 2) / 2, 5, 30);
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.compassSetRadiusCm = function (cm) {
    var val = Number(cm);
    if (!isFinite(val)) return false;
    val = G.clamp(val, 0.5, 20);
    this.compass.radiusPx = G.cmToPx(val);
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
    return true;
  };

  InstrumentosController.prototype.compassFlip = function () {
    this.compass.flipped = !this.compass.flipped;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.compassToggleLock = function () {
    this.compass.lockedRadius = !this.compass.lockedRadius;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.compassDrawFullCircle = function () {
    if (!this.compass.visible || !this.cb.onCommitObject) return;
    this.cb.onCommitObject({
      type: 'arc',
      cx: this.compass.cx,
      cy: this.compass.cy,
      r: this.compass.radiusPx,
      startAngle: 0,
      sweepAngle: Math.PI * 2,
      full: true
    });
    this.render();
  };

  InstrumentosController.prototype.protractorResetBase = function () {
    this.protractor.baseAngle = 0;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.protractorFlipZero = function () {
    this.protractor.zeroSide = this.protractor.zeroSide === 'right' ? 'left' : 'right';
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.protractorStampAngle = function () {
    if (!this.protractor.visible || !this.cb.onCommitObject) return;
    var p = this.protractor;
    var deg = Math.round(p.armDeg * 10) / 10;
    if (deg <= 0.2) return;
    var isRight = Math.abs(deg - 90) <= 0.6;
    var baseAng = p.baseAngle;
    var a1, sweep;
    if (p.zeroSide === 'right') {
      // Ângulo anti-horário (visualmente para cima) saindo da direita
      a1 = baseAng - G.degToRad(isRight ? 90 : deg);
      sweep = G.degToRad(isRight ? 90 : deg);
    } else {
      // Ângulo horário (visualmente para cima) saindo da esquerda
      a1 = baseAng - Math.PI;
      sweep = G.degToRad(isRight ? 90 : deg);
    }
    this.cb.onCommitObject({
      type: 'angleMark',
      vx: p.cx,
      vy: p.cy,
      a1: a1,
      sweep: sweep,
      r: isRight ? 26 : 38,
      isRight: isRight,
      labelDeg: isRight ? 90 : deg,
      showLabel: true
    });
  };

  InstrumentosController.prototype.protractorMarkPoint = function () {
    if (!this.protractor.visible || !this.cb.onCommitPoint) return;
    var p = this.protractor;
    var theta = this._protractorArmWorldAngle();
    var rWorld = p.radiusPx * 1.04;
    this.cb.onCommitPoint(
      p.cx + Math.cos(theta) * rWorld,
      p.cy + Math.sin(theta) * rWorld
    );
  };

  InstrumentosController.prototype._protractorArmWorldAngle = function () {
    var p = this.protractor;
    if (p.zeroSide === 'right') {
      return p.baseAngle - G.degToRad(p.armDeg);
    }
    return p.baseAngle - Math.PI + G.degToRad(p.armDeg);
  };

  InstrumentosController.prototype.setSquareSetMode = function (mode) {
    if (mode !== '45' && mode !== '3060') return;
    this.setSquare.mode = mode;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.setSquareFlip = function () {
    this.setSquare.flipped = !this.setSquare.flipped;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.setSquareResetAngle = function () {
    this.setSquare.angle = 0;
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  InstrumentosController.prototype.setSquareChangeSize = function (deltaCm) {
    this.setSquare.sizeCm = G.clamp(Math.round((this.setSquare.sizeCm + deltaCm) * 2) / 2, 4, 12);
    this.render();
    if (this.cb.onStateChange) this.cb.onStateChange();
  };

  /* Retorna os 3 vértices do esquadro em coordenadas do mundo: O(90°), A(base), B(topo) */
  InstrumentosController.prototype._setSquareVerticesWorld = function () {
    var sq = this.setSquare;
    var basePx = G.cmToPx(sq.sizeCm);
    var heightPx = sq.mode === '3060' ? basePx * Math.sqrt(3) : basePx;
    var sx = sq.flipped ? -1 : 1;
    var ca = Math.cos(sq.angle), sa = Math.sin(sq.angle);
    function loc(lx, ly) {
      return {
        x: sq.x + (lx * sx) * ca - ly * sa,
        y: sq.y + (lx * sx) * sa + ly * ca
      };
    }
    return {
      O: { x: sq.x, y: sq.y },
      A: loc(basePx, 0),
      B: loc(0, -heightPx),
      basePx: basePx,
      heightPx: heightPx
    };
  };

  /* ---------------- Snap inteligente da régua ---------------- */

  InstrumentosController.prototype._applyRulerMoveSnap = function (x0, y0, angle) {
    var r = this.ruler;
    var v = this._getView();
    var lenW = G.cmToPx(r.lengthCm);
    var tolW = 13 / v.zoom;
    var pts = this._getSnapPts();
    var perto = [];

    for (var i = 0; i < pts.length; i++) {
      var pt = pts[i];
      var s = G.projParamAlongDir(pt.x, pt.y, x0, y0, angle);
      if (s < -tolW || s > lenW + tolW) continue;
      var d = G.distPointToRayDir(pt.x, pt.y, x0, y0, angle);
      if (d <= tolW) {
        perto.push({ pt: pt, s: s, d: d });
      }
    }
    perto.sort(function (a, b) { return a.d - b.d; });

    this.snapRings = [];
    r.pivot = null;
    r.locked = [];

    if (perto.length >= 2) {
      // Seleciona dois pontos suficientemente separados para alinhar exatamente
      var p1 = perto[0].pt;
      var p2 = null;
      for (var k = 1; k < perto.length; k++) {
        if (G.dist(p1.x, p1.y, perto[k].pt.x, perto[k].pt.y) >= 24) {
          p2 = perto[k].pt;
          break;
        }
      }
      if (p2) {
        var angLine = Math.atan2(p2.y - p1.y, p2.x - p1.x);
        // Mantém orientação mais próxima da atual
        if (Math.abs(angleDiff(angLine, angle)) > Math.PI / 2) {
          angLine += Math.PI;
        }
        var proj1 = G.projParamAlongDir(x0, y0, p1.x, p1.y, angLine);
        var nx = p1.x + Math.cos(angLine) * proj1;
        var ny = p1.y + Math.sin(angLine) * proj1;
        this.snapRings = [
          { x: p1.x, y: p1.y, color: '#0284c7' },
          { x: p2.x, y: p2.y, color: '#0284c7' }
        ];
        r.locked = [p1, p2];
        r.pivot = p1;
        return { x: nx, y: ny, angle: angLine };
      }
    }

    if (perto.length >= 1) {
      var pSingle = perto[0].pt;
      var sCur = G.projParamAlongDir(pSingle.x, pSingle.y, x0, y0, angle);
      var snx = pSingle.x - Math.cos(angle) * sCur;
      var sny = pSingle.y - Math.sin(angle) * sCur;
      this.snapRings = [{ x: pSingle.x, y: pSingle.y, color: '#2563eb' }];
      r.pivot = pSingle;
      r.locked = [pSingle];
      return { x: snx, y: sny, angle: angle };
    }

    return { x: x0, y: y0, angle: angle };
  };

  /* ---------------- Eventos de manipulação (Pointer Events) ---------------- */

  InstrumentosController.prototype._bindEvents = function () {
    var self = this;

    this.svg.addEventListener('pointerdown', function (e) {
      var target = e.target;
      var handle = target && target.getAttribute ? target.getAttribute('data-inst-handle') : null;
      if (!handle) return;

      e.stopPropagation();
      e.preventDefault();

      var parts = handle.split(':');
      var instName = parts[0];
      var action = parts[1];
      if (!self[instName] || !self[instName].visible) return;

      self.active = instName;
      var p = self._clientToSvg(e);
      var w = self._s2w(p.sx, p.sy);

      var dragData = {
        pointerId: e.pointerId,
        inst: instName,
        action: action,
        startW: w,
        startS: p,
        moved: false
      };

      if (instName === 'ruler') {
        dragData.origX = self.ruler.x;
        dragData.origY = self.ruler.y;
        dragData.origAngle = self.ruler.angle;
        dragData.origLen = self.ruler.lengthCm;
        dragData.pivot = self.ruler.pivot ? { x: self.ruler.pivot.x, y: self.ruler.pivot.y } : null;
        if (action === 'draw') {
          var sRaw = G.projParamAlongDir(w.x, w.y, self.ruler.x, self.ruler.y, self.ruler.angle);
          var sSnap = self._snapRulerEdgeParam(sRaw);
          dragData.s0 = sSnap.s;
          dragData.s1 = sSnap.s;
          if (sSnap.ring) self.snapRings = [sSnap.ring];
        } else if (action === 'rotate') {
          var piv = dragData.pivot;
          var rx = piv ? piv.x : self.ruler.x;
          var ry = piv ? piv.y : self.ruler.y;
          dragData.rotCenter = { x: rx, y: ry };
          dragData.startPointerAngle = Math.atan2(w.y - ry, w.x - rx);
          dragData.pivotOffset = piv ? G.projParamAlongDir(piv.x, piv.y, self.ruler.x, self.ruler.y, self.ruler.angle) : 0;
        }
      } else if (instName === 'compass') {
        dragData.origCx = self.compass.cx;
        dragData.origCy = self.compass.cy;
        dragData.origR = self.compass.radiusPx;
        dragData.origArmAngle = self.compass.armAngle;
        if (action === 'draw') {
          var startAng = Math.atan2(w.y - self.compass.cy, w.x - self.compass.cx);
          dragData.startAngle = self.compass.armAngle;
          dragData.lastPointerAngle = startAng;
          dragData.accumSweep = 0;
          dragData.activeDraw = true;
        }
      } else if (instName === 'protractor') {
        dragData.origCx = self.protractor.cx;
        dragData.origCy = self.protractor.cy;
        dragData.origBase = self.protractor.baseAngle;
        dragData.startPointerAngle = Math.atan2(w.y - self.protractor.cy, w.x - self.protractor.cx);
      } else if (instName === 'setSquare') {
        dragData.origX = self.setSquare.x;
        dragData.origY = self.setSquare.y;
        dragData.origAngle = self.setSquare.angle;
        dragData.startPointerAngle = Math.atan2(w.y - self.setSquare.y, w.x - self.setSquare.x);
        if (action === 'draw-base' || action === 'draw-leg' || action === 'draw-hyp') {
          var vw = self._setSquareVerticesWorld();
          var ep = action === 'draw-base' ? [vw.O, vw.A]
            : (action === 'draw-leg' ? [vw.O, vw.B] : [vw.A, vw.B]);
          var edgeAng = Math.atan2(ep[1].y - ep[0].y, ep[1].x - ep[0].x);
          var edgeLen = G.dist(ep[0].x, ep[0].y, ep[1].x, ep[1].y);
          var sE = G.clamp(G.projParamAlongDir(w.x, w.y, ep[0].x, ep[0].y, edgeAng), 0, edgeLen);
          var mmPx = G.PX_PER_CM / 10;
          sE = Math.round(sE / mmPx) * mmPx;
          dragData.edgeOrigin = ep[0];
          dragData.edgeAngle = edgeAng;
          dragData.edgeLen = edgeLen;
          dragData.s0 = sE;
          dragData.s1 = sE;
        }
      }

      self.drag = dragData;
      // Não usar setPointerCapture no SVG pois `innerHTML = ''` recria os filhos durante o arraste
      // e em alguns navegadores dispara `lostpointercapture` / bloqueia o `pointerup`.
      // Os listeners globais em `window` garantem arraste contínuo e soltura limpa.
      self.render();
      if (self.cb.onStateChange) self.cb.onStateChange();
    });

    function onPointerMove(e) {
      if (!self.drag || e.pointerId !== self.drag.pointerId) return;
      // Blindagem: se o botão do mouse já foi solto (ex.: fora da janela ou durante re-render),
      // encerra o arraste imediatamente em vez de continuar girando/riscando no hover!
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        finalizarDrag(e);
        return;
      }
      e.stopPropagation();
      e.preventDefault();

      var p = self._clientToSvg(e);
      var w = self._s2w(p.sx, p.sy);
      var d = self.drag;
      d.moved = true;
      var v = self._getView();

      if (d.inst === 'ruler') {
        var r = self.ruler;
        if (d.action === 'move') {
          var nx = d.origX + (w.x - d.startW.x);
          var ny = d.origY + (w.y - d.startW.y);
          var snapped = self._applyRulerMoveSnap(nx, ny, r.angle);
          r.x = snapped.x;
          r.y = snapped.y;
          r.angle = snapped.angle;
        } else if (d.action === 'rotate') {
          var curAng = Math.atan2(w.y - d.rotCenter.y, w.x - d.rotCenter.x);
          var targetAng = d.origAngle + angleDiff(curAng, d.startPointerAngle);

          // Snap suave a ângulos notáveis (0, 15, 30, 45, 60, 90...)
          if (!e.shiftKey) {
            targetAng = snapAngle(targetAng, 15, 2.2);
          }

          // Se há um ponto pivô, mantém a borda girando sobre ele e tenta alinhar com um 2º ponto
          self.snapRings = [];
          if (d.pivot) {
            var tolW = 14 / v.zoom;
            var pts = self._getSnapPts();
            var lenW = G.cmToPx(r.lengthCm);
            var hit2 = null;
            var bestD = tolW;
            for (var i = 0; i < pts.length; i++) {
              var pt = pts[i];
              var distPiv = G.dist(pt.x, pt.y, d.pivot.x, d.pivot.y);
              if (distPiv < 26) continue;
              var param = G.projParamAlongDir(pt.x, pt.y, d.pivot.x - Math.cos(targetAng) * d.pivotOffset, d.pivot.y - Math.sin(targetAng) * d.pivotOffset, targetAng);
              if (param < -tolW || param > lenW + tolW) continue;
              var dLine = G.distPointToRayDir(pt.x, pt.y, d.pivot.x, d.pivot.y, targetAng);
              if (dLine < bestD) {
                bestD = dLine;
                hit2 = pt;
              }
            }
            if (hit2) {
              var ang2 = Math.atan2(hit2.y - d.pivot.y, hit2.x - d.pivot.x);
              if (Math.abs(angleDiff(ang2, targetAng)) > Math.PI / 2) ang2 += Math.PI;
              targetAng = ang2;
              self.snapRings = [
                { x: d.pivot.x, y: d.pivot.y, color: '#0284c7' },
                { x: hit2.x, y: hit2.y, color: '#0284c7' }
              ];
            } else {
              self.snapRings = [{ x: d.pivot.x, y: d.pivot.y, color: '#2563eb' }];
            }
            r.angle = targetAng;
            r.x = d.pivot.x - Math.cos(targetAng) * d.pivotOffset;
            r.y = d.pivot.y - Math.sin(targetAng) * d.pivotOffset;
          } else {
            r.angle = targetAng;
          }

          var degDisp = G.radToDeg(G.normAngle(r.angle));
          if (degDisp > 180) degDisp -= 360;
          self.liveBadge = { sx: p.sx + 16, sy: p.sy - 20, text: formatNumBR(degDisp, 1).replace(',0', '') + '°' };
        } else if (d.action === 'resize') {
          var sEnd = G.projParamAlongDir(w.x, w.y, r.x, r.y, r.angle);
          var cm = G.clamp(Math.round(G.pxToCm(sEnd) * 2) / 2, 5, 30);
          r.lengthCm = cm;
          self.liveBadge = { sx: p.sx + 12, sy: p.sy - 24, text: formatNumBR(cm, 1).replace(',0', '') + ' cm' };
        } else if (d.action === 'draw') {
          var sRaw2 = G.projParamAlongDir(w.x, w.y, r.x, r.y, r.angle);
          var sSnap2 = self._snapRulerEdgeParam(sRaw2);
          d.s1 = sSnap2.s;
          self.snapRings = sSnap2.ring ? [sSnap2.ring] : [];
          var lenPx = Math.abs(d.s1 - d.s0);
          var sMid = (d.s0 + d.s1) * 0.5;
          var mw = { x: r.x + Math.cos(r.angle) * sMid, y: r.y + Math.sin(r.angle) * sMid };
          var ms = self._w2s(mw.x, mw.y);
          var perpX = Math.sin(r.angle) * 24;
          var perpY = -Math.cos(r.angle) * 24;
          self.liveBadge = { sx: ms.x + perpX - 28, sy: ms.y + perpY, text: G.formatCm(lenPx, 1) };
        }
      } else if (d.inst === 'compass') {
        var c = self.compass;
        if (d.action === 'move') {
          var ncx = d.origCx + (w.x - d.startW.x);
          var ncy = d.origCy + (w.y - d.startW.y);
          var sOpts = self._getSnapOpts();
          var sn = G.findSnapPoint(ncx, ncy, self._getSnapPts(), null, {
            radius: 15 / v.zoom,
            snapGrid: sOpts.snapGrid,
            paper: sOpts.paper
          });
          self.snapRings = [];
          if (sn) {
            c.cx = sn.x; c.cy = sn.y;
            self.snapRings = [{ x: sn.x, y: sn.y, color: '#2563eb' }];
          } else {
            c.cx = ncx; c.cy = ncy;
          }
        } else if (d.action === 'radius') {
          if (c.lockedRadius) {
            // Quando travado, apenas gira o braço
            c.armAngle = Math.atan2(w.y - c.cy, w.x - c.cx);
          } else {
            var sOptsR = self._getSnapOpts();
            var snR = G.findSnapPoint(w.x, w.y, self._getSnapPts(), null, {
              radius: 14 / v.zoom,
              snapGrid: sOptsR.snapGrid,
              paper: sOptsR.paper
            });
            var tx = snR ? snR.x : w.x;
            var ty = snR ? snR.y : w.y;
            self.snapRings = snR ? [{ x: snR.x, y: snR.y, color: '#d97706' }] : [];
            var distR = G.dist(c.cx, c.cy, tx, ty);
            // Snap suave em 0,1 cm se não houver ponto travado
            if (!snR && !e.shiftKey) {
              var cmR = Math.round(G.pxToCm(distR) * 10) / 10;
              distR = G.cmToPx(cmR);
            }
            c.radiusPx = G.clamp(distR, G.cmToPx(0.4), G.cmToPx(20));
            c.armAngle = Math.atan2(ty - c.cy, tx - c.cx);
          }
          self.liveBadge = { sx: p.sx + 16, sy: p.sy - 24, text: 'r = ' + G.formatCm(c.radiusPx, 1) };
        } else if (d.action === 'draw') {
          var angNow = Math.atan2(w.y - c.cy, w.x - c.cx);
          var delta = angleDiff(angNow, d.lastPointerAngle);
          d.lastPointerAngle = angNow;
          d.accumSweep += delta;
          // Limita a volta completa ±360°
          if (d.accumSweep > Math.PI * 2) d.accumSweep = Math.PI * 2;
          if (d.accumSweep < -Math.PI * 2) d.accumSweep = -Math.PI * 2;
          c.armAngle = d.startAngle + d.accumSweep;
          var degAbs = Math.abs(G.radToDeg(d.accumSweep));
          self.liveBadge = {
            sx: p.sx + 18,
            sy: p.sy - 24,
            text: degAbs >= 355 ? '360° • r = ' + G.formatCm(c.radiusPx, 1) : Math.round(degAbs) + '°'
          };
        }
      } else if (d.inst === 'protractor') {
        var pr = self.protractor;
        if (d.action === 'move') {
          var px = d.origCx + (w.x - d.startW.x);
          var py = d.origCy + (w.y - d.startW.y);
          var sOptsP = self._getSnapOpts();
          var snP = G.findSnapPoint(px, py, self._getSnapPts(), null, {
            radius: 15 / v.zoom,
            snapGrid: sOptsP.snapGrid,
            paper: sOptsP.paper
          });
          self.snapRings = [];
          if (snP) {
            pr.cx = snP.x; pr.cy = snP.y;
            self.snapRings = [{ x: snP.x, y: snP.y, color: '#2563eb' }];
          } else {
            pr.cx = px; pr.cy = py;
          }
        } else if (d.action === 'rotate') {
          var angP = Math.atan2(w.y - pr.cy, w.x - pr.cx);
          var nBase = d.origBase + angleDiff(angP, d.startPointerAngle);
          if (!e.shiftKey) nBase = snapAngle(nBase, 15, 2.2);
          pr.baseAngle = nBase;
          var degB = G.radToDeg(G.normAngle(nBase));
          if (degB > 180) degB -= 360;
          self.liveBadge = { sx: p.sx + 14, sy: p.sy - 22, text: formatNumBR(degB, 0) + '°' };
        } else if (d.action === 'arm') {
          var rawA = Math.atan2(w.y - pr.cy, w.x - pr.cx);
          var rel = -angleDiff(rawA, pr.baseAngle); // [0..π] no semicírculo superior
          var degArm = G.radToDeg(rel);
          if (degArm < 0) degArm = degArm < -90 ? 180 : 0;
          if (pr.zeroSide === 'left') degArm = 180 - degArm;
          degArm = G.clamp(degArm, 0, 180);
          if (!e.shiftKey) {
            degArm = Math.round(degArm);
            // Snap extra em ângulos notáveis
            var notaveis = [0, 30, 45, 60, 90, 120, 135, 150, 180];
            for (var n = 0; n < notaveis.length; n++) {
              if (Math.abs(degArm - notaveis[n]) <= 1) {
                degArm = notaveis[n];
                break;
              }
            }
          } else {
            degArm = Math.round(degArm * 2) / 2;
          }
          pr.armDeg = degArm;
          self.liveBadge = {
            sx: p.sx + 14,
            sy: p.sy - 24,
            text: formatNumBR(degArm, degArm % 1 === 0 ? 0 : 1) + '°'
          };
        }
      } else if (d.inst === 'setSquare') {
        var sq = self.setSquare;
        if (d.action === 'move') {
          var sqx = d.origX + (w.x - d.startW.x);
          var sqy = d.origY + (w.y - d.startW.y);
          var sOptsSq = self._getSnapOpts();
          var snSq = G.findSnapPoint(sqx, sqy, self._getSnapPts(), null, {
            radius: 15 / v.zoom,
            snapGrid: sOptsSq.snapGrid,
            paper: sOptsSq.paper
          });
          self.snapRings = [];
          if (snSq) {
            sq.x = snSq.x; sq.y = snSq.y;
            self.snapRings = [{ x: snSq.x, y: snSq.y, color: '#0d9488' }];
          } else {
            sq.x = sqx; sq.y = sqy;
          }
        } else if (d.action === 'rotate') {
          var angSq = Math.atan2(w.y - sq.y, w.x - sq.x);
          var nAngSq = d.origAngle + angleDiff(angSq, d.startPointerAngle);
          if (!e.shiftKey) nAngSq = snapAngle(nAngSq, 15, 2.4);
          sq.angle = nAngSq;
          var degSq = G.radToDeg(G.normAngle(nAngSq));
          if (degSq > 180) degSq -= 360;
          self.liveBadge = { sx: p.sx + 14, sy: p.sy - 22, text: formatNumBR(degSq, 0) + '°' };
        } else if (d.action === 'draw-base' || d.action === 'draw-leg' || d.action === 'draw-hyp') {
          var sNow = G.clamp(G.projParamAlongDir(w.x, w.y, d.edgeOrigin.x, d.edgeOrigin.y, d.edgeAngle), 0, d.edgeLen);
          var mmSq = G.PX_PER_CM / 10;
          d.s1 = Math.round(sNow / mmSq) * mmSq;
          var lSq = Math.abs(d.s1 - d.s0);
          var smSq = (d.s0 + d.s1) * 0.5;
          var mpSq = self._w2s(
            d.edgeOrigin.x + Math.cos(d.edgeAngle) * smSq,
            d.edgeOrigin.y + Math.sin(d.edgeAngle) * smSq
          );
          self.liveBadge = {
            sx: mpSq.x + Math.sin(d.edgeAngle) * 22 - 28,
            sy: mpSq.y - Math.cos(d.edgeAngle) * 22,
            text: G.formatCm(lSq, 1)
          };
        }
      }

      self.render();
      if (self.cb.onLiveChange) self.cb.onLiveChange();
    }

    function finalizarDrag(e) {
      if (!self.drag) return;
      if (e && typeof e.pointerId === 'number' && e.pointerId !== self.drag.pointerId) return;
      var d = self.drag;
      self.drag = null;
      self.liveBadge = null;

      try {
        if (d.inst === 'ruler' && d.action === 'draw') {
          var lenPx = Math.abs(d.s1 - d.s0);
          if (lenPx >= 4 && self.cb.onCommitObject) {
            var r = self.ruler;
            var x1 = r.x + Math.cos(r.angle) * d.s0;
            var y1 = r.y + Math.sin(r.angle) * d.s0;
            var x2 = r.x + Math.cos(r.angle) * d.s1;
            var y2 = r.y + Math.sin(r.angle) * d.s1;
            self.cb.onCommitObject({
              type: 'segment',
              x1: x1, y1: y1, x2: x2, y2: y2
            });
          }
          self.snapRings = [];
        } else if (d.inst === 'setSquare' && (d.action === 'draw-base' || d.action === 'draw-leg' || d.action === 'draw-hyp')) {
          var lenSq = Math.abs(d.s1 - d.s0);
          if (lenSq >= 4 && self.cb.onCommitObject) {
            self.cb.onCommitObject({
              type: 'segment',
              x1: d.edgeOrigin.x + Math.cos(d.edgeAngle) * d.s0,
              y1: d.edgeOrigin.y + Math.sin(d.edgeAngle) * d.s0,
              x2: d.edgeOrigin.x + Math.cos(d.edgeAngle) * d.s1,
              y2: d.edgeOrigin.y + Math.sin(d.edgeAngle) * d.s1
            });
          }
        } else if (d.inst === 'compass' && d.action === 'draw') {
          if (Math.abs(d.accumSweep) >= 0.03 && self.cb.onCommitObject) {
            var full = Math.abs(d.accumSweep) >= Math.PI * 2 - 0.09;
            self.cb.onCommitObject({
              type: 'arc',
              cx: self.compass.cx,
              cy: self.compass.cy,
              r: self.compass.radiusPx,
              startAngle: full ? 0 : d.startAngle,
              sweepAngle: full ? Math.PI * 2 : d.accumSweep,
              full: full
            });
          }
        }
      } finally {
        try {
          if (e && typeof e.pointerId === 'number') {
            self.svg.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
        self.render();
        if (self.cb.onStateChange) self.cb.onStateChange();
      }
    }

    // Listeners em `window`: garante que `pointermove`/`pointerup`/`pointercancel` nunca se percam
    // mesmo quando o SVG é redesenhado ou o ponteiro sai da haste do instrumento.
    global.addEventListener('pointermove', onPointerMove, { passive: false });
    global.addEventListener('pointerup', finalizarDrag);
    global.addEventListener('pointercancel', finalizarDrag);
    this.svg.addEventListener('lostpointercapture', finalizarDrag);
    global.addEventListener('blur', function () {
      if (self.drag) {
        self.drag = null;
        self.liveBadge = null;
        self.snapRings = [];
        self.render();
      }
    });
  };

  /* Projeta parâmetro s ao longo da borda da régua, com snap a pontos e 1 mm */
  InstrumentosController.prototype._snapRulerEdgeParam = function (sRaw) {
    var r = this.ruler;
    var lenW = G.cmToPx(r.lengthCm);
    var s = G.clamp(sRaw, 0, lenW);
    var v = this._getView();
    var tolW = 11 / v.zoom;
    var pts = this._getSnapPts();
    var best = null;
    var bestD = tolW;
    for (var i = 0; i < pts.length; i++) {
      var pt = pts[i];
      var dPerp = G.distPointToRayDir(pt.x, pt.y, r.x, r.y, r.angle);
      if (dPerp > tolW * 1.4) continue;
      var sPt = G.projParamAlongDir(pt.x, pt.y, r.x, r.y, r.angle);
      if (sPt < -tolW || sPt > lenW + tolW) continue;
      var ds = Math.abs(sPt - s);
      if (ds < bestD) {
        bestD = ds;
        best = { s: G.clamp(sPt, 0, lenW), ring: { x: pt.x, y: pt.y, color: '#0284c7' } };
      }
    }
    if (best) return best;
    // Snap discreto a 1 mm (4 u)
    var mmPx = G.PX_PER_CM / 10;
    return { s: Math.round(s / mmPx) * mmPx, ring: null };
  };

  /* ---------------- Renderização SVG dos 3 instrumentos ---------------- */

  InstrumentosController.prototype.render = function () {
    this._renderSnapRings();
    this._renderRuler();
    this._renderSetSquare();
    this._renderProtractor();
    this._renderCompass();
    this._renderLiveBadge();
  };

  InstrumentosController.prototype._renderSetSquare = function () {
    this.gSetSquare.innerHTML = '';
    var sq = this.setSquare;
    if (!sq.visible) return;

    var v = this._getView();
    var proj = this._isProj();
    var isAct = this.active === 'setSquare';
    var vw = this._setSquareVerticesWorld();
    var pO = this._w2s(vw.O.x, vw.O.y);
    var pA = this._w2s(vw.A.x, vw.A.y);
    var pB = this._w2s(vw.B.x, vw.B.y);
    var g = el('g', {}, this.gSetSquare);

    // Triângulo acrílico translúcido (cor verde-azulada sutil)
    var ptsStr = pO.x.toFixed(2) + ',' + pO.y.toFixed(2) + ' ' +
                 pA.x.toFixed(2) + ',' + pA.y.toFixed(2) + ' ' +
                 pB.x.toFixed(2) + ',' + pB.y.toFixed(2);
    el('polygon', {
      points: ptsStr,
      fill: isAct ? 'rgba(204, 251, 241, 0.72)' : 'rgba(241, 245, 249, 0.62)',
      stroke: isAct ? '#0f766e' : '#64748b',
      'stroke-width': isAct ? 1.8 : 1.2,
      'stroke-linejoin': 'round',
      style: 'cursor: grab; filter: drop-shadow(0 6px 14px rgba(15,23,42,0.14));',
      'data-inst-handle': 'setSquare:move'
    }, g);

    // Recorte interno transparente estilo esquadro escolar
    var cx = (pO.x + pA.x + pB.x) / 3;
    var cy = (pO.y + pA.y + pB.y) / 3;
    function inset(p, f) { return { x: p.x + (cx - p.x) * f, y: p.y + (cy - p.y) * f }; }
    var iO = inset(pO, 0.44), iA = inset(pA, 0.44), iB = inset(pB, 0.44);
    el('polygon', {
      points: iO.x.toFixed(1) + ',' + iO.y.toFixed(1) + ' ' + iA.x.toFixed(1) + ',' + iA.y.toFixed(1) + ' ' + iB.x.toFixed(1) + ',' + iB.y.toFixed(1),
      fill: 'rgba(255,255,255,0.28)',
      stroke: isAct ? 'rgba(15, 118, 110, 0.36)' : 'rgba(100,116,139,0.28)',
      'stroke-width': 1,
      style: 'cursor: grab;',
      'data-inst-handle': 'setSquare:move'
    }, g);

    // Marcação discreta dos ângulos nos 3 vértices
    var angO = inset(pO, 0.16), angA = inset(pA, 0.22), angB = inset(pB, 0.22);
    var lbls = sq.mode === '3060' ? ['90°', '60°', '30°'] : ['90°', '45°', '45°'];
    var posL = [angO, angA, angB];
    for (var li = 0; li < 3; li++) {
      var tl = el('text', {
        x: posL[li].x, y: posL[li].y + 3.5,
        'text-anchor': 'middle',
        fill: '#0f766e', 'font-size': proj ? 11.5 : 9.8, 'font-weight': 800,
        'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        'pointer-events': 'none'
      }, g);
      tl.textContent = lbls[li];
    }

    // Marcações de cm na base horizontal
    var baseLenS = G.dist(pO.x, pO.y, pA.x, pA.y);
    var uBx = (pA.x - pO.x) / (baseLenS || 1), uBy = (pA.y - pO.y) / (baseLenS || 1);
    var nBx = (pB.x - pO.x) / (G.dist(pO.x, pO.y, pB.x, pB.y) || 1);
    var nBy = (pB.y - pO.y) / (G.dist(pO.x, pO.y, pB.x, pB.y) || 1);
    var maxCm = Math.floor(sq.sizeCm + 1e-6);
    var tPath = [];
    for (var cm = 0; cm <= maxCm; cm++) {
      var dPx = cm * G.PX_PER_CM * v.zoom;
      var tx = pO.x + uBx * dPx, ty = pO.y + uBy * dPx;
      tPath.push('M' + tx.toFixed(1) + ',' + ty.toFixed(1) + ' L' + (tx + nBx * 9).toFixed(1) + ',' + (ty + nBy * 9).toFixed(1));
    }
    el('path', { d: tPath.join(' '), stroke: '#0f766e', 'stroke-width': 1.1, opacity: 0.78, 'pointer-events': 'none' }, g);

    // Prévia ao vivo ao traçar em uma das 3 bordas
    if (this.drag && this.drag.inst === 'setSquare' && this.drag.edgeOrigin) {
      var eo = this.drag.edgeOrigin, ea = this.drag.edgeAngle;
      var ps0 = this._w2s(eo.x + Math.cos(ea) * this.drag.s0, eo.y + Math.sin(ea) * this.drag.s0);
      var ps1 = this._w2s(eo.x + Math.cos(ea) * this.drag.s1, eo.y + Math.sin(ea) * this.drag.s1);
      el('line', {
        x1: ps0.x, y1: ps0.y, x2: ps1.x, y2: ps1.y,
        stroke: this._getColor(), 'stroke-width': proj ? 4 : 3, 'stroke-linecap': 'round', 'pointer-events': 'none'
      }, g);
    }

    // Zonas sensíveis para traçar ao longo das 3 bordas
    function edgeZone(p1, p2, handle) {
      el('line', {
        x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
        stroke: isAct ? 'rgba(13, 148, 136, 0.22)' : 'transparent',
        'stroke-width': 14, 'stroke-linecap': 'round',
        style: 'cursor: crosshair;',
        'data-inst-handle': handle
      }, g);
    }
    edgeZone(pO, pA, 'setSquare:draw-base');
    edgeZone(pO, pB, 'setSquare:draw-leg');
    edgeZone(pA, pB, 'setSquare:draw-hyp');

    // Alça de rotação quando ativo + ponto indicador no vértice de 90°
    if (isAct) {
      el('circle', {
        cx: pO.x, cy: pO.y, r: 5.5,
        fill: '#0f766e', stroke: '#ffffff', 'stroke-width': 1.8, 'pointer-events': 'none'
      }, g);
      var hr = proj ? 15 : 12;
      var rx = pA.x + uBx * 18, ry = pA.y + uBy * 18;
      el('circle', {
        cx: rx, cy: ry, r: hr,
        fill: '#0d9488', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor: grab;',
        'data-inst-handle': 'setSquare:rotate'
      }, g);
      el('path', {
        d: 'M' + (rx - 4) + ',' + (ry - 2) + ' A4.5,4.5 0 1,1 ' + (rx + 1) + ',' + (ry + 4.5),
        fill: 'none', stroke: '#ffffff', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'pointer-events': 'none'
      }, g);
    }
  };

  InstrumentosController.prototype._renderSnapRings = function () {
    this.gRings.innerHTML = '';
    for (var i = 0; i < this.snapRings.length; i++) {
      var sr = this.snapRings[i];
      var p = this._w2s(sr.x, sr.y);
      el('circle', {
        cx: p.x, cy: p.y, r: 12,
        fill: 'none', stroke: sr.color || '#2563eb', 'stroke-width': 2.4, opacity: 0.9
      }, this.gRings);
      el('circle', {
        cx: p.x, cy: p.y, r: 4,
        fill: sr.color || '#2563eb', opacity: 0.85
      }, this.gRings);
    }
  };

  InstrumentosController.prototype._renderLiveBadge = function () {
    this.gBadge.innerHTML = '';
    if (!this.liveBadge) return;
    var b = this.liveBadge;
    var txt = b.text;
    var w = Math.max(46, txt.length * 8.2 + 16);
    var h = 24;
    el('rect', {
      x: b.sx, y: b.sy - h * 0.5, width: w, height: h, rx: 12,
      fill: '#0f172a', opacity: 0.92
    }, this.gBadge);
    var t = el('text', {
      x: b.sx + w * 0.5, y: b.sy + 4.5,
      'text-anchor': 'middle',
      fill: '#ffffff',
      'font-size': 12.5,
      'font-weight': 700,
      'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }, this.gBadge);
    t.textContent = txt;
  };

  InstrumentosController.prototype._renderRuler = function () {
    var r = this.ruler;
    if (!r.visible) {
      this.gRuler.innerHTML = '';
      this._rulerKey = null;
      this._rulerG = null;
      return;
    }

    var v = this._getView();
    var proj = this._isProj();
    var isAct = this.active === 'ruler';
    var p0 = this._w2s(r.x, r.y);
    var deg = G.radToDeg(r.angle);
    var isDrawingR = !!(this.drag && this.drag.kind === 'ruler:draw');
    var key = isDrawingR ? null : (r.lengthCm + '|' + v.zoom.toFixed(4) + '|' + (proj ? 1 : 0) + '|' + (isAct ? 1 : 0));

    // Caminho rápido: apenas atualiza transform sem recriar o DOM SVG durante arraste/rotação
    if (key && this._rulerKey === key && this._rulerG) {
      this._rulerG.setAttribute('transform', 'translate(' + p0.x.toFixed(2) + ',' + p0.y.toFixed(2) + ') rotate(' + deg.toFixed(3) + ')');
      return;
    }

    this.gRuler.innerHTML = '';
    this._rulerKey = key;
    var lenPx = G.cmToPx(r.lengthCm) * v.zoom;
    var padX = 16;
    var height = proj ? 68 : 58;

    var g = el('g', {
      transform: 'translate(' + p0.x.toFixed(2) + ',' + p0.y.toFixed(2) + ') rotate(' + deg.toFixed(3) + ')'
    }, this.gRuler);
    this._rulerG = g;

    // Corpo acrílico translúcido
    el('rect', {
      x: -padX, y: 0, width: lenPx + padX * 2, height: height, rx: 6,
      fill: isAct ? 'rgba(254, 249, 195, 0.78)' : 'rgba(248, 250, 252, 0.70)',
      stroke: isAct ? '#b45309' : '#64748b',
      'stroke-width': isAct ? 1.8 : 1.2,
      style: 'cursor: grab; filter: drop-shadow(0 6px 14px rgba(15,23,42,0.16));',
      'data-inst-handle': 'ruler:move'
    }, g);

    // Friso sutil central para facilitar arraste
    el('rect', {
      x: -padX + 6, y: height - 11, width: lenPx + padX * 2 - 12, height: 5, rx: 2.5,
      fill: isAct ? 'rgba(180, 83, 9, 0.14)' : 'rgba(100, 116, 139, 0.12)',
      'pointer-events': 'none'
    }, g);

    // Marcações cm e mm
    var totalMm = Math.round(r.lengthCm * 10);
    var pxPerMm = (G.PX_PER_CM * v.zoom) / 10;
    var tickPath = [];
    for (var m = 0; m <= totalMm; m++) {
      var tx = m * pxPerMm;
      var th = (m % 10 === 0) ? 18 : (m % 5 === 0 ? 12 : 7);
      // Esconde subdivisão de mm se zoom estiver muito pequeno
      if (pxPerMm < 2.2 && m % 5 !== 0) continue;
      tickPath.push('M' + tx.toFixed(1) + ',0 L' + tx.toFixed(1) + ',' + th);
    }
    el('path', {
      d: tickPath.join(' '),
      stroke: '#0f172a',
      'stroke-width': proj ? 1.25 : 1,
      opacity: 0.85,
      'pointer-events': 'none'
    }, g);

    // Números em cm
    var stepLabel = pxPerMm * 10 < 22 ? 2 : 1;
    var maxCm = Math.floor(r.lengthCm + 1e-6);
    for (var cm = 0; cm <= maxCm; cm += stepLabel) {
      var cx = cm * G.PX_PER_CM * v.zoom;
      var lbl = el('text', {
        x: cx, y: 31,
        'text-anchor': 'middle',
        fill: '#0f172a',
        'font-size': proj ? 13 : 11,
        'font-weight': 700,
        'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        'pointer-events': 'none'
      }, g);
      lbl.textContent = String(cm);
    }

    // Rótulo "cm"
    var unitTxt = el('text', {
      x: 16, y: 45,
      fill: '#475569', 'font-size': 9.5, 'font-weight': 700,
      'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      'pointer-events': 'none'
    }, g);
    unitTxt.textContent = 'cm';

    // Linha-guia de traçado ao vivo (quando arrastando na borda)
    if (this.drag && this.drag.inst === 'ruler' && this.drag.action === 'draw') {
      var sx0 = this.drag.s0 * v.zoom;
      var sx1 = this.drag.s1 * v.zoom;
      el('line', {
        x1: sx0, y1: 0, x2: sx1, y2: 0,
        stroke: this._getColor(),
        'stroke-width': proj ? 4 : 3,
        'stroke-linecap': 'round',
        'pointer-events': 'none'
      }, g);
    }

    // Zona sensível na borda superior para traçar com o lápis
    el('rect', {
      x: -4, y: -13, width: lenPx + 8, height: 18, rx: 4,
      fill: isAct ? 'rgba(37, 99, 235, 0.14)' : 'transparent',
      stroke: isAct ? 'rgba(37, 99, 235, 0.35)' : 'none',
      'stroke-dasharray': isAct ? '5 4' : 'none',
      style: 'cursor: crosshair;',
      'data-inst-handle': 'ruler:draw'
    }, g);

    // Alças de girar e redimensionar (apenas quando ativa)
    if (isAct) {
      var hr = proj ? 16 : 13;
      // Alça de rotação (inferior direita dentro do corpo)
      var rotX = lenPx - 28;
      var rotY = height * 0.68;
      el('circle', {
        cx: rotX, cy: rotY, r: hr,
        fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor: grab;',
        'data-inst-handle': 'ruler:rotate'
      }, g);
      el('path', {
        d: 'M' + (rotX - 4.5) + ',' + (rotY - 2) + ' A5,5 0 1,1 ' + (rotX + 1) + ',' + (rotY + 4.8),
        fill: 'none', stroke: '#ffffff', 'stroke-width': 1.8, 'stroke-linecap': 'round',
        'pointer-events': 'none'
      }, g);

      // Alça de comprimento (extremidade direita)
      el('rect', {
        x: lenPx + padX - 8, y: height * 0.5 - 16, width: 16, height: 32, rx: 8,
        fill: '#d97706', stroke: '#ffffff', 'stroke-width': 2,
        style: 'cursor: ew-resize;',
        'data-inst-handle': 'ruler:resize'
      }, g);
      el('path', {
        d: 'M' + (lenPx + padX - 2) + ',' + (height * 0.5 - 6) + ' L' + (lenPx + padX - 2) + ',' + (height * 0.5 + 6) +
           ' M' + (lenPx + padX + 2) + ',' + (height * 0.5 - 6) + ' L' + (lenPx + padX + 2) + ',' + (height * 0.5 + 6),
        stroke: '#ffffff', 'stroke-width': 1.5, 'pointer-events': 'none'
      }, g);
    }
  };

  InstrumentosController.prototype._renderProtractor = function () {
    var p = this.protractor;
    if (!p.visible) {
      this.gProtractor.innerHTML = '';
      this._protKey = null;
      this._protG = null;
      return;
    }

    var v = this._getView();
    var proj = this._isProj();
    var isAct = this.active === 'protractor';
    var pc = this._w2s(p.cx, p.cy);
    var R = p.radiusPx * v.zoom;
    var Rinner = R * 0.62;
    var degRot = G.radToDeg(p.baseAngle);
    var key = p.radiusPx + '|' + v.zoom.toFixed(4) + '|' + (proj ? 1 : 0) + '|' + (isAct ? 1 : 0) + '|' + p.zeroSide + '|' + p.armDeg.toFixed(2);

    // Caminho rápido: apenas atualiza transform sem recriar o DOM SVG durante arraste/rotação
    if (this._protKey === key && this._protG) {
      this._protG.setAttribute('transform', 'translate(' + pc.x.toFixed(2) + ',' + pc.y.toFixed(2) + ') rotate(' + degRot.toFixed(3) + ')');
      return;
    }

    this.gProtractor.innerHTML = '';
    this._protKey = key;

    var g = el('g', {
      transform: 'translate(' + pc.x.toFixed(2) + ',' + pc.y.toFixed(2) + ') rotate(' + degRot.toFixed(3) + ')'
    }, this.gProtractor);
    this._protG = g;

    // Semicírculo acrílico translúcido
    var basePad = 14;
    var pathBody = 'M' + (-R - 4) + ',0 A' + (R + 4) + ',' + (R + 4) + ' 0 0,1 ' + (R + 4) + ',0 L' + (R + 4) + ',' + basePad + ' L' + (-R - 4) + ',' + basePad + ' Z';
    el('path', {
      d: pathBody,
      fill: isAct ? 'rgba(239, 246, 255, 0.72)' : 'rgba(248, 250, 252, 0.60)',
      stroke: isAct ? '#1d4ed8' : '#64748b',
      'stroke-width': isAct ? 1.8 : 1.2,
      style: 'cursor: grab; filter: drop-shadow(0 6px 14px rgba(15,23,42,0.14));',
      'data-inst-handle': 'protractor:move'
    }, g);

    // Janela interna transparente para enxergar o desenho por trás
    var pathCut = 'M' + (-Rinner) + ',0 A' + Rinner + ',' + Rinner + ' 0 0,1 ' + Rinner + ',0 Z';
    el('path', {
      d: pathCut,
      fill: 'rgba(255,255,255,0.22)',
      stroke: isAct ? 'rgba(29, 78, 216, 0.4)' : 'rgba(100,116,139,0.35)',
      'stroke-width': 1,
      style: 'cursor: grab;',
      'data-inst-handle': 'protractor:move'
    }, g);

    // Linha de base 0°–180° e cruz central
    el('line', { x1: -R, y1: 0, x2: R, y2: 0, stroke: '#0f172a', 'stroke-width': 1.2, opacity: 0.7, 'pointer-events': 'none' }, g);
    el('line', { x1: 0, y1: -14, x2: 0, y2: basePad - 2, stroke: '#dc2626', 'stroke-width': 1.6, 'pointer-events': 'none' }, g);
    el('circle', { cx: 0, cy: 0, r: 4.5, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.8, 'pointer-events': 'none' }, g);

    // Ticks de 1° / 5° / 10°
    var tOuter = [];
    for (var d = 0; d <= 180; d++) {
      var rad = -G.degToRad(d);
      var lenT = (d % 10 === 0) ? 14 : (d % 5 === 0 ? 9 : 5);
      if (R < 130 && d % 5 !== 0) continue;
      tOuter.push(
        'M' + (Math.cos(rad) * R).toFixed(1) + ',' + (Math.sin(rad) * R).toFixed(1) +
        ' L' + (Math.cos(rad) * (R - lenT)).toFixed(1) + ',' + (Math.sin(rad) * (R - lenT)).toFixed(1)
      );
    }
    el('path', {
      d: tOuter.join(' '),
      stroke: '#0f172a', 'stroke-width': 0.9, opacity: 0.85, 'pointer-events': 'none'
    }, g);

    // Rótulos numéricos (escala principal destacada, secundária discreta)
    var stepLbl = R < 140 ? 20 : 10;
    for (var dg = 0; dg <= 180; dg += stepLbl) {
      var radL = -G.degToRad(dg);
      var valRight = dg;       // 0° à direita
      var valLeft = 180 - dg;  // 0° à esquerda
      var rExt = R - 23;
      var rInt = R - 38;
      var txtA = el('text', {
        x: Math.cos(radL) * rExt, y: Math.sin(radL) * rExt + 3.5,
        'text-anchor': 'middle',
        fill: p.zeroSide === 'right' ? '#0f172a' : '#64748b',
        'font-size': proj ? 11 : 9.5,
        'font-weight': p.zeroSide === 'right' ? 800 : 500,
        'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        'pointer-events': 'none'
      }, g);
      txtA.textContent = String(valRight);

      if (R >= 145 && dg > 0 && dg < 180) {
        var txtB = el('text', {
          x: Math.cos(radL) * rInt, y: Math.sin(radL) * rInt + 3,
          'text-anchor': 'middle',
          fill: p.zeroSide === 'left' ? '#1d4ed8' : '#94a3b8',
          'font-size': proj ? 10 : 8.5,
          'font-weight': p.zeroSide === 'left' ? 800 : 500,
          'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          'pointer-events': 'none'
        }, g);
        txtB.textContent = String(valLeft);
      }
    }

    // Braço medidor dinâmico
    var armLocalDeg = p.zeroSide === 'right' ? p.armDeg : 180 - p.armDeg;
    var armRad = -G.degToRad(armLocalDeg);
    var ax = Math.cos(armRad) * (R + 18);
    var ay = Math.sin(armRad) * (R + 18);
    el('line', {
      x1: 0, y1: 0, x2: ax, y2: ay,
      stroke: '#059669', 'stroke-width': proj ? 2.6 : 2.1,
      'stroke-dasharray': '6 4', 'pointer-events': 'none'
    }, g);

    // Arco de abertura sutil
    if (p.armDeg > 0.5) {
      var rArc = Math.min(46, R * 0.3);
      var xStart = p.zeroSide === 'right' ? rArc : -rArc;
      var xEnd = Math.cos(armRad) * rArc;
      var yEnd = Math.sin(armRad) * rArc;
      var sweepFlag = p.zeroSide === 'right' ? 0 : 1;
      el('path', {
        d: 'M' + xStart.toFixed(1) + ',0 A' + rArc + ',' + rArc + ' 0 0,' + sweepFlag + ' ' + xEnd.toFixed(1) + ',' + yEnd.toFixed(1),
        fill: 'rgba(5, 150, 105, 0.14)', stroke: '#059669', 'stroke-width': 1.8, 'pointer-events': 'none'
      }, g);
    }

    if (isAct) {
      var hr = proj ? 15 : 12;
      // Alça do braço medidor (verde)
      el('circle', {
        cx: ax, cy: ay, r: hr,
        fill: '#059669', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor: grab;',
        'data-inst-handle': 'protractor:arm'
      }, g);

      // Leitura do ângulo perto do braço (sempre legível)
      var bx = Math.cos(armRad) * (R * 0.48);
      var by = Math.sin(armRad) * (R * 0.48);
      var degLbl = formatNumBR(p.armDeg, p.armDeg % 1 === 0 ? 0 : 1) + '°';
      el('rect', {
        x: bx - 22, y: by - 11, width: 44, height: 22, rx: 11,
        fill: '#065f46', opacity: 0.92, 'pointer-events': 'none'
      }, g);
      var tDeg = el('text', {
        x: bx, y: by + 4.5, 'text-anchor': 'middle',
        fill: '#ffffff', 'font-size': 11.5, 'font-weight': 700,
        'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        'pointer-events': 'none'
      }, g);
      tDeg.textContent = degLbl;

      // Alça de rotação da base (azul, na direita)
      el('circle', {
        cx: R + 16, cy: 0, r: hr,
        fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor: grab;',
        'data-inst-handle': 'protractor:rotate'
      }, g);
      el('path', {
        d: 'M' + (R + 12) + ',-2 A4.5,4.5 0 1,1 ' + (R + 17) + ',4.5',
        fill: 'none', stroke: '#ffffff', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'pointer-events': 'none'
      }, g);
    }
  };

  InstrumentosController.prototype._renderCompass = function () {
    this.gCompass.innerHTML = '';
    var c = this.compass;
    if (!c.visible) return;

    var v = this._getView();
    var proj = this._isProj();
    var isAct = this.active === 'compass';
    var inkColor = this._getColor();

    var pNeedle = this._w2s(c.cx, c.cy);
    var tipW = {
      x: c.cx + Math.cos(c.armAngle) * c.radiusPx,
      y: c.cy + Math.sin(c.armAngle) * c.radiusPx
    };
    var pPencil = this._w2s(tipW.x, tipW.y);

    // Calcula posição da dobradiça (coroa) formando um triângulo isósceles realista
    var dx = pPencil.x - pNeedle.x;
    var dy = pPencil.y - pNeedle.y;
    var span = Math.hypot(dx, dy);
    var legLen = Math.max(span * 0.62, 130, Math.min(220, span * 0.7 + 75));
    var hHinge = Math.sqrt(Math.max(900, legLen * legLen - (span * 0.5) * (span * 0.5)));
    var ux = span > 1e-3 ? dx / span : 1;
    var uy = span > 1e-3 ? dy / span : 0;
    // Perpendicular "para cima" da linha ponta-lápis
    var sign = c.flipped ? 1 : -1;
    var nx = -uy * sign;
    var ny = ux * sign;
    var mx = (pNeedle.x + pPencil.x) * 0.5;
    var my = (pNeedle.y + pPencil.y) * 0.5;
    var pHinge = { x: mx + nx * hHinge, y: my + ny * hHinge };

    var g = el('g', {}, this.gCompass);

    // Prévia do arco sendo traçado (em tempo real!)
    if (this.drag && this.drag.inst === 'compass' && this.drag.action === 'draw') {
      var sw = this.drag.accumSweep;
      var rs = c.radiusPx * v.zoom;
      if (Math.abs(sw) >= Math.PI * 2 - 0.09) {
        el('circle', {
          cx: pNeedle.x, cy: pNeedle.y, r: rs,
          fill: 'none', stroke: inkColor, 'stroke-width': proj ? 3.5 : 2.5, 'pointer-events': 'none'
        }, g);
      } else if (Math.abs(sw) > 0.01) {
        var a0 = this.drag.startAngle;
        var a1 = a0 + sw;
        var sx0 = pNeedle.x + Math.cos(a0) * rs;
        var sy0 = pNeedle.y + Math.sin(a0) * rs;
        var sx1 = pNeedle.x + Math.cos(a1) * rs;
        var sy1 = pNeedle.y + Math.sin(a1) * rs;
        var largeArc = Math.abs(sw) > Math.PI ? 1 : 0;
        var sweepFlag = sw >= 0 ? 1 : 0;
        el('path', {
          d: 'M' + sx0.toFixed(2) + ',' + sy0.toFixed(2) + ' A' + rs.toFixed(2) + ',' + rs.toFixed(2) + ' 0 ' + largeArc + ',' + sweepFlag + ' ' + sx1.toFixed(2) + ',' + sy1.toFixed(2),
          fill: 'none', stroke: inkColor, 'stroke-width': proj ? 3.5 : 2.5, 'stroke-linecap': 'round', 'pointer-events': 'none'
        }, g);
      }
    }

    // Linha tracejada sutil do raio
    if (isAct) {
      el('line', {
        x1: pNeedle.x, y1: pNeedle.y, x2: pPencil.x, y2: pPencil.y,
        stroke: 'rgba(37, 99, 235, 0.35)', 'stroke-width': 1.4, 'stroke-dasharray': '5 4', 'pointer-events': 'none'
      }, g);
    }

    // Barra/arco metálico do parafuso de ajuste
    var pLeftMid = { x: pNeedle.x + (pHinge.x - pNeedle.x) * 0.48, y: pNeedle.y + (pHinge.y - pNeedle.y) * 0.48 };
    var pRightMid = { x: pPencil.x + (pHinge.x - pPencil.x) * 0.48, y: pPencil.y + (pHinge.y - pPencil.y) * 0.48 };
    el('line', {
      x1: pLeftMid.x, y1: pLeftMid.y, x2: pRightMid.x, y2: pRightMid.y,
      stroke: '#94a3b8', 'stroke-width': 5, 'stroke-linecap': 'round',
      style: 'cursor: grab;', 'data-inst-handle': 'compass:move'
    }, g);

    // Perna da ponta seca (aço escovado)
    el('line', {
      x1: pHinge.x, y1: pHinge.y, x2: pNeedle.x, y2: pNeedle.y,
      stroke: '#334155', 'stroke-width': 8, 'stroke-linecap': 'round',
      style: 'cursor: grab; filter: drop-shadow(0 4px 6px rgba(15,23,42,0.18));',
      'data-inst-handle': 'compass:move'
    }, g);
    el('line', {
      x1: pHinge.x, y1: pHinge.y, x2: pNeedle.x, y2: pNeedle.y,
      stroke: '#cbd5e1', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'pointer-events': 'none'
    }, g);

    // Perna do lápis
    el('line', {
      x1: pHinge.x, y1: pHinge.y, x2: pPencil.x, y2: pPencil.y,
      stroke: '#334155', 'stroke-width': 8, 'stroke-linecap': 'round',
      style: 'cursor: grab; filter: drop-shadow(0 4px 6px rgba(15,23,42,0.18));',
      'data-inst-handle': 'compass:move'
    }, g);
    el('line', {
      x1: pHinge.x, y1: pHinge.y, x2: pPencil.x, y2: pPencil.y,
      stroke: inkColor, 'stroke-width': 3.8, 'stroke-linecap': 'round', 'pointer-events': 'none'
    }, g);

    // Coroa superior / dobradiça (pega para mover o compasso com conforto)
    var pCrownTip = { x: pHinge.x + nx * 24, y: pHinge.y + ny * 24 };
    el('line', {
      x1: pHinge.x, y1: pHinge.y, x2: pCrownTip.x, y2: pCrownTip.y,
      stroke: '#1e293b', 'stroke-width': 9, 'stroke-linecap': 'round',
      style: 'cursor: grab;', 'data-inst-handle': 'compass:move'
    }, g);
    el('circle', {
      cx: pHinge.x, cy: pHinge.y, r: 10,
      fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 2,
      style: 'cursor: grab;', 'data-inst-handle': 'compass:move'
    }, g);

    // Ponta seca (alvo preciso)
    el('circle', {
      cx: pNeedle.x, cy: pNeedle.y, r: isAct ? 14 : 6,
      fill: isAct ? 'rgba(37, 99, 235, 0.14)' : 'transparent',
      stroke: isAct ? '#2563eb' : 'none', 'stroke-width': 1.5,
      style: 'cursor: move;', 'data-inst-handle': 'compass:move'
    }, g);
    el('circle', { cx: pNeedle.x, cy: pNeedle.y, r: 3.2, fill: '#0f172a', stroke: '#ffffff', 'stroke-width': 1.2, 'pointer-events': 'none' }, g);

    // Roda de latão no meio (controle de raio)
    var pScrew = { x: (pLeftMid.x + pRightMid.x) * 0.5, y: (pLeftMid.y + pRightMid.y) * 0.5 };
    el('circle', {
      cx: pScrew.x, cy: pScrew.y, r: 8.5,
      fill: c.lockedRadius ? '#64748b' : '#f59e0b', stroke: '#ffffff', 'stroke-width': 1.8,
      style: c.lockedRadius ? 'cursor: grab;' : 'cursor: ew-resize;',
      'data-inst-handle': 'compass:radius'
    }, g);

    // Ponta do lápis + alças ativas
    el('circle', { cx: pPencil.x, cy: pPencil.y, r: 3.8, fill: inkColor, stroke: '#ffffff', 'stroke-width': 1.2, 'pointer-events': 'none' }, g);

    if (isAct) {
      var hr = proj ? 16 : 13;
      // Alça de traçar arco (azul, logo após a ponta do lápis)
      var drawOffX = Math.cos(c.armAngle) * 24;
      var drawOffY = Math.sin(c.armAngle) * 24;
      el('circle', {
        cx: pPencil.x + drawOffX, cy: pPencil.y + drawOffY, r: hr,
        fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor: grab;', 'data-inst-handle': 'compass:draw'
      }, g);
      el('path', {
        d: 'M' + (pPencil.x + drawOffX - 4.5) + ',' + (pPencil.y + drawOffY - 2) +
           ' A5,5 0 1,1 ' + (pPencil.x + drawOffX + 1.5) + ',' + (pPencil.y + drawOffY + 4.5),
        fill: 'none', stroke: '#ffffff', 'stroke-width': 1.9, 'stroke-linecap': 'round', 'pointer-events': 'none'
      }, g);

      // Alça transparente na ponta do lápis para ajustar abertura diretamente
      el('circle', {
        cx: pPencil.x, cy: pPencil.y, r: 15,
        fill: c.lockedRadius ? 'rgba(100,116,139,0.12)' : 'rgba(245, 158, 11, 0.22)',
        stroke: c.lockedRadius ? '#64748b' : '#d97706', 'stroke-width': 1.8,
        style: c.lockedRadius ? 'cursor: grab;' : 'cursor: ew-resize;',
        'data-inst-handle': 'compass:radius'
      }, g);

      // Rótulo do raio no meio da distância
      var txtR = 'r = ' + G.formatCm(c.radiusPx, 1);
      var bx = mx;
      var by = my + (c.flipped ? -16 : 16);
      el('rect', {
        x: bx - 34, y: by - 11, width: 68, height: 22, rx: 11,
        fill: '#0f172a', opacity: 0.88, 'pointer-events': 'none'
      }, g);
      var tR = el('text', {
        x: bx, y: by + 4.2, 'text-anchor': 'middle',
        fill: '#ffffff', 'font-size': 11, 'font-weight': 700,
        'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        'pointer-events': 'none'
      }, g);
      tR.textContent = txtR;
    }
  };

  global.CMAT_MESA_INST = {
    InstrumentosController: InstrumentosController
  };
})(window);
