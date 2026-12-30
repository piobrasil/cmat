/* =========================================================================
   CMAT — Mesa de Desenho Geométrico (Aplicação Principal)
   100% offline • HTML5 Canvas + SVG • Zero dependências externas
   Etapas 1, 2 e 3: motor geométrico, régua/compasso/transferidor,
   estilos de papel, camada auxiliar, desfazer/refazer, salvar/reabrir .json e PNG
   ========================================================================= */
(function (global) {
  'use strict';

  var G = global.CMAT_MESA_GEOM;
  var INST = global.CMAT_MESA_INST;

  var STORAGE_KEY = 'cmat_mesa_rascunho_v1';
  var MAX_HIST = 80;

  var DICAS_FERRAMENTA = {
    select: 'Arraste um objeto para mover • Segure Espaço (ou botão do meio) para arrastar a folha',
    pencil: 'Arraste livremente para anotar ou rascunhar sobre a folha',
    segment: 'Clique/arraste entre dois pontos (com imã em pontos, interseções e malha)',
    line: 'Clique/arraste para traçar uma reta infinita passando por dois pontos',
    ray: 'Clique no início e arraste na direção da semirreta',
    point: 'Toque ou clique para marcar um ponto nomeado (com imã em interseções)',
    text: 'Clique na folha para escrever uma legenda ou medida',
    eraser: 'Toque ou arraste sobre qualquer traço, ponto ou arco para apagar'
  };

  /* ---------------- Estado ---------------- */
  var canvas = document.getElementById('mesa-canvas');
  var ctx = canvas.getContext('2d');
  var svgInst = document.getElementById('mesa-instrumentos');
  var palco = document.getElementById('mesa-palco');

  var state = {
    objects: [],
    guideObjects: [],     // guias pontilhados temporários (modo Passo a passo)
    paper: 'quadriculado', // 'branco' | 'quadriculado' | 'pontilhado' | 'isometrico' | 'cartesiano'
    snapGrid: true,
    hideAux: false,       // true = oculta totalmente; false + fadeAux = esmaece
    fadeAux: false,
    tool: 'segment',      // select | pencil | segment | line | ray | point | text | eraser
    color: '#0f172a',
    strokePreset: 'medio', // fino | medio | forte | tracejado
    layer: 'final',       // 'final' | 'aux'
    view: { cx: 0, cy: 0, zoom: 1 }
  };

  var hist = [];
  var histIdx = -1;
  var snapCache = [];
  var hoverSnap = null;
  var activeStroke = null; // desenho em andamento
  var panState = null;
  var spaceDown = false;
  var dpr = Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));
  var cssW = 800;
  var cssH = 560;
  var saveTimer = null;
  var toastTimer = null;
  var instCtrl = null;
  var modalCallback = null;

  /* ---------------- Utilidades ---------------- */
  function isProj() {
    return document.body.classList.contains('modo-projetor');
  }

  function getStrokeConfig() {
    var bonus = isProj() ? 0.8 : 0;
    if (state.strokePreset === 'fino') return { width: 1.4 + bonus * 0.5, dash: false, layerAuto: 'aux' };
    if (state.strokePreset === 'forte') return { width: 3.4 + bonus, dash: false, layerAuto: 'final' };
    if (state.strokePreset === 'tracejado') return { width: 2.0 + bonus * 0.7, dash: true, layerAuto: null };
    return { width: 2.2 + bonus * 0.7, dash: false, layerAuto: null };
  }

  function w2s(wx, wy) {
    return { x: wx * state.view.zoom + state.view.cx, y: wy * state.view.zoom + state.view.cy };
  }

  function s2w(sx, sy) {
    return { x: (sx - state.view.cx) / state.view.zoom, y: (sy - state.view.cy) / state.view.zoom };
  }

  function cloneScene() {
    return JSON.parse(JSON.stringify(state.objects));
  }

  function toast(msg) {
    var el = document.getElementById('mesa-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visivel');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('visivel');
    }, 2200);
  }

  function emit(nome, detail) {
    try {
      document.dispatchEvent(new CustomEvent(nome, { detail: detail || {} }));
    } catch (_) {}
  }

  /* ---------------- Histórico & Persistência ---------------- */
  function pushHistory(skipEmit) {
    var snap = cloneScene();
    if (histIdx < hist.length - 1) hist = hist.slice(0, histIdx + 1);
    hist.push(snap);
    if (hist.length > MAX_HIST) hist.shift();
    histIdx = hist.length - 1;
    atualizarBotoesHist();
    agendarAutoSave();
    if (!skipEmit) emit('cmat-mesa:change', { count: state.objects.length });
  }

  function undo() {
    if (histIdx <= 0) return;
    histIdx--;
    state.objects = JSON.parse(JSON.stringify(hist[histIdx]));
    recomputarSnaps();
    atualizarBotoesHist();
    renderAll();
    agendarAutoSave();
    toast('Desfeito');
  }

  function redo() {
    if (histIdx >= hist.length - 1) return;
    histIdx++;
    state.objects = JSON.parse(JSON.stringify(hist[histIdx]));
    recomputarSnaps();
    atualizarBotoesHist();
    renderAll();
    agendarAutoSave();
    toast('Refeito');
  }

  function atualizarBotoesHist() {
    var bu = document.getElementById('mesa-undo');
    var br = document.getElementById('mesa-redo');
    if (bu) bu.disabled = histIdx <= 0;
    if (br) br.disabled = histIdx >= hist.length - 1;
  }

  function serializarProjeto() {
    return {
      app: 'CMAT-Mesa-Geometrica',
      version: 1,
      savedAt: new Date().toISOString(),
      paper: state.paper,
      snapGrid: state.snapGrid,
      hideAux: state.hideAux,
      fadeAux: state.fadeAux,
      view: { cx: state.view.cx, cy: state.view.cy, zoom: state.view.zoom },
      objects: state.objects,
      instruments: instCtrl ? instCtrl.getState() : null
    };
  }

  function carregarProjeto(data, resetHistory) {
    if (!data || !Array.isArray(data.objects)) {
      toast('Arquivo inválido.');
      return false;
    }
    state.objects = data.objects.filter(function (o) { return o && typeof o.type === 'string'; });
    G.sincronizarSeqId(state.objects);
    if (['branco', 'quadriculado', 'pontilhado', 'isometrico', 'cartesiano'].indexOf(data.paper) !== -1) {
      state.paper = data.paper;
    }
    if (typeof data.snapGrid === 'boolean') state.snapGrid = data.snapGrid;
    if (typeof data.hideAux === 'boolean') state.hideAux = data.hideAux;
    if (typeof data.fadeAux === 'boolean') state.fadeAux = data.fadeAux;
    if (data.view && isFinite(data.view.zoom)) {
      state.view.zoom = G.clamp(data.view.zoom, 0.35, 3.5);
      if (isFinite(data.view.cx)) state.view.cx = data.view.cx;
      if (isFinite(data.view.cy)) state.view.cy = data.view.cy;
    }
    if (data.instruments && instCtrl) {
      instCtrl.setState(data.instruments);
    }
    recomputarSnaps();
    atualizarUI();
    if (resetHistory) {
      hist = [cloneScene()];
      histIdx = 0;
      atualizarBotoesHist();
    } else {
      pushHistory();
    }
    renderAll();
    agendarAutoSave();
    return true;
  }

  function agendarAutoSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(serializarProjeto()));
      } catch (_) {}
    }, 350);
  }

  function restaurarAutoSave() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.app === 'CMAT-Mesa-Geometrica' && Array.isArray(parsed.objects)) {
        return carregarProjeto(parsed, true);
      }
    } catch (_) {}
    return false;
  }

  /* ---------------- Adição de objetos ---------------- */
  function commitObject(raw) {
    var cfg = getStrokeConfig();
    var obj = Object.assign({
      id: G.gerarId(raw.type),
      layer: state.layer,
      color: state.color,
      width: cfg.width,
      dash: cfg.dash
    }, raw);

    if (obj.type === 'point' && !obj.label) {
      obj.label = G.proximoRotuloPonto(state.objects);
    }

    state.objects.push(obj);
    recomputarSnaps();
    pushHistory();
    renderAll();
    emit('cmat-mesa:object-added', { object: obj });
    return obj;
  }

  function recomputarSnaps() {
    snapCache = G.coletarPontosSnap(state.objects, state.hideAux);
    var cnt = document.getElementById('mesa-status-count');
    if (cnt) {
      var n = state.objects.length;
      cnt.textContent = n === 0 ? 'Folha vazia' : (n === 1 ? '1 elemento' : n + ' elementos');
    }
  }

  /* ---------------- Dimensionamento & Câmera ---------------- */
  function resizeCanvas(centralizarSeInicial) {
    var rect = palco.getBoundingClientRect();
    cssW = Math.max(200, Math.round(rect.width));
    cssH = Math.max(200, Math.round(rect.height));
    dpr = Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    svgInst.setAttribute('viewBox', '0 0 ' + cssW + ' ' + cssH);
    svgInst.setAttribute('width', cssW);
    svgInst.setAttribute('height', cssH);
    if (centralizarSeInicial) {
      state.view.cx = cssW * 0.5;
      state.view.cy = cssH * 0.5;
    }
    renderAll();
  }

  function setZoom(novoZoom, pivotSx, pivotSy) {
    var zOld = state.view.zoom;
    var zNew = G.clamp(novoZoom, 0.35, 3.5);
    var px = typeof pivotSx === 'number' ? pivotSx : cssW * 0.5;
    var py = typeof pivotSy === 'number' ? pivotSy : cssH * 0.5;
    var w = s2w(px, py);
    state.view.zoom = zNew;
    state.view.cx = px - w.x * zNew;
    state.view.cy = py - w.y * zNew;
    if (Math.abs(zNew - zOld) > 1e-4) {
      atualizarZoomLabel();
      renderAll();
      agendarAutoSave();
    }
  }

  function resetView() {
    state.view.zoom = 1;
    state.view.cx = cssW * 0.5;
    state.view.cy = cssH * 0.5;
    atualizarZoomLabel();
    renderAll();
    agendarAutoSave();
    toast('Folha centralizada');
  }

  function atualizarZoomLabel() {
    var lbl = document.getElementById('mesa-zoom-lbl');
    if (lbl) lbl.textContent = Math.round(state.view.zoom * 100) + '%';
  }

  /* ---------------- Renderização do Papel ---------------- */
  function renderPaper(c, w, h, view, paper) {
    c.save();
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, h);

    var z = view.zoom;
    var minX = -view.cx / z;
    var maxX = (w - view.cx) / z;
    var minY = -view.cy / z;
    var maxY = (h - view.cy) / z;

    if (paper === 'quadriculado' || paper === 'cartesiano') {
      var stepMinor = G.PX_PER_CM * 0.5; // 0,5 cm
      var stepMajor = G.PX_PER_CM;       // 1 cm
      var desenharMinor = stepMinor * z >= 10;

      if (desenharMinor) {
        c.beginPath();
        c.strokeStyle = paper === 'cartesiano' ? '#edf2f7' : '#e2e8f0';
        c.lineWidth = 1;
        var sx0 = Math.floor(minX / stepMinor) * stepMinor;
        for (var gx = sx0; gx <= maxX; gx += stepMinor) {
          var sx = Math.round(gx * z + view.cx) + 0.5;
          c.moveTo(sx, 0); c.lineTo(sx, h);
        }
        var sy0 = Math.floor(minY / stepMinor) * stepMinor;
        for (var gy = sy0; gy <= maxY; gy += stepMinor) {
          var sy = Math.round(gy * z + view.cy) + 0.5;
          c.moveTo(0, sy); c.lineTo(w, sy);
        }
        c.stroke();
      }

      // Linhas principais (1 cm)
      c.beginPath();
      c.strokeStyle = paper === 'cartesiano' ? '#cbd5e1' : '#cbd5e1';
      c.lineWidth = 1.05;
      var mx0 = Math.floor(minX / stepMajor) * stepMajor;
      for (var mx = mx0; mx <= maxX; mx += stepMajor) {
        var msx = Math.round(mx * z + view.cx) + 0.5;
        c.moveTo(msx, 0); c.lineTo(msx, h);
      }
      var my0 = Math.floor(minY / stepMajor) * stepMajor;
      for (var my = my0; my <= maxY; my += stepMajor) {
        var msy = Math.round(my * z + view.cy) + 0.5;
        c.moveTo(0, msy); c.lineTo(w, msy);
      }
      c.stroke();

      // Eixos numerados permanentes no Plano Cartesiano (Regra 6 CMAT)
      if (paper === 'cartesiano') {
        var ox = view.cx;
        var oy = view.cy;
        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.9;
        c.beginPath();
        c.moveTo(0, oy); c.lineTo(w, oy);
        c.moveTo(ox, 0); c.lineTo(ox, h);
        c.stroke();

        // Setas dos eixos
        c.fillStyle = '#0f172a';
        c.beginPath();
        c.moveTo(w - 3, oy); c.lineTo(w - 13, oy - 5); c.lineTo(w - 13, oy + 5); c.closePath();
        c.moveTo(ox, 3); c.lineTo(ox - 5, 13); c.lineTo(ox + 5, 13); c.closePath();
        c.fill();

        // Marcações e rótulos numéricos
        var stepTick = stepMajor * z < 26 ? 2 : 1;
        c.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        c.fillStyle = '#334155';
        c.textAlign = 'center';
        c.textBaseline = 'top';
        var ixStart = Math.floor(minX / stepMajor);
        var ixEnd = Math.ceil(maxX / stepMajor);
        c.strokeStyle = '#0f172a';
        c.lineWidth = 1.3;
        c.beginPath();
        for (var ix = ixStart; ix <= ixEnd; ix++) {
          if (ix === 0 || ix % stepTick !== 0) continue;
          var tx = ix * stepMajor * z + view.cx;
          if (tx < 18 || tx > w - 22) continue;
          c.moveTo(tx, oy - 4); c.lineTo(tx, oy + 4);
          if (oy > 6 && oy < h - 22) {
            c.fillText(String(ix), tx, oy + 7);
          }
        }
        c.textAlign = 'right';
        c.textBaseline = 'middle';
        var iyStart = Math.floor(minY / stepMajor);
        var iyEnd = Math.ceil(maxY / stepMajor);
        for (var iy = iyStart; iy <= iyEnd; iy++) {
          if (iy === 0 || iy % stepTick !== 0) continue;
          var ty = iy * stepMajor * z + view.cy;
          if (ty < 22 || ty > h - 18) continue;
          c.moveTo(ox - 4, ty); c.lineTo(ox + 4, ty);
          if (ox > 24 && ox < w - 10) {
            c.fillText(String(-iy), ox - 7, ty);
          }
        }
        c.stroke();

        // Origem e nomes x / y
        if (ox > 14 && ox < w - 10 && oy > 10 && oy < h - 18) {
          c.textAlign = 'right'; c.textBaseline = 'top';
          c.fillText('0', ox - 6, oy + 6);
        }
        c.font = 'italic 700 14px Georgia, serif';
        c.fillStyle = '#0f172a';
        c.textAlign = 'right'; c.textBaseline = 'bottom';
        c.fillText('x', w - 10, Math.min(h - 6, Math.max(20, oy - 7)));
        c.textAlign = 'left'; c.textBaseline = 'top';
        c.fillText('y', Math.min(w - 18, Math.max(8, ox + 8)), 8);
      }
    } else if (paper === 'pontilhado') {
      var stepP = G.PX_PER_CM * 0.5;
      if (stepP * z < 10) stepP = G.PX_PER_CM;
      c.fillStyle = '#94a3b8';
      var px0 = Math.floor(minX / stepP) * stepP;
      var py0 = Math.floor(minY / stepP) * stepP;
      for (var dx = px0; dx <= maxX; dx += stepP) {
        var psx = dx * z + view.cx;
        for (var dy = py0; dy <= maxY; dy += stepP) {
          var psy = dy * z + view.cy;
          var ehCm = Math.abs(Math.round(dx / G.PX_PER_CM) * G.PX_PER_CM - dx) < 0.1 &&
                     Math.abs(Math.round(dy / G.PX_PER_CM) * G.PX_PER_CM - dy) < 0.1;
          c.beginPath();
          c.arc(psx, psy, ehCm ? 1.55 : 0.95, 0, Math.PI * 2);
          c.fill();
        }
      }
    } else if (paper === 'isometrico') {
      var s = G.PX_PER_CM * 0.75;
      var hh = s * Math.sqrt(3) / 2;
      c.strokeStyle = '#cbd5e1';
      c.lineWidth = 1;
      // Linhas horizontais
      c.beginPath();
      var r0 = Math.floor(minY / hh) - 1;
      var r1 = Math.ceil(maxY / hh) + 1;
      for (var ri = r0; ri <= r1; ri++) {
        var iyW = ri * hh;
        var isy = iyW * z + view.cy;
        c.moveTo(0, isy); c.lineTo(w, isy);
      }
      c.stroke();

      // Diagonais ±60°
      c.beginPath();
      var span = Math.max(maxX - minX, maxY - minY) + s * 4;
      var k0 = Math.floor((minX - maxY * 0.6) / s) - 2;
      var k1 = Math.ceil((maxX - minY * 0.6) / s) + 2;
      var c60 = Math.cos(Math.PI / 3);
      var s60 = Math.sin(Math.PI / 3);
      for (var k = k0; k <= k1; k++) {
        var bx = k * s;
        var pA = { x: bx - span * c60, y: -span * s60 };
        var pB = { x: bx + span * c60, y: span * s60 };
        c.moveTo(pA.x * z + view.cx, pA.y * z + view.cy);
        c.lineTo(pB.x * z + view.cx, pB.y * z + view.cy);
      }
      var m0 = Math.floor((minX + minY * 0.6) / s) - 2;
      var m1 = Math.ceil((maxX + maxY * 0.6) / s) + 2;
      for (var m = m0; m <= m1; m++) {
        var bx2 = m * s;
        var pC = { x: bx2 + span * c60, y: -span * s60 };
        var pD = { x: bx2 - span * c60, y: span * s60 };
        c.moveTo(pC.x * z + view.cx, pC.y * z + view.cy);
        c.lineTo(pD.x * z + view.cx, pD.y * z + view.cy);
      }
      c.stroke();
    }

    c.restore();
  }

  /* ---------------- Renderização dos Objetos ---------------- */
  function renderObject(c, o, view, opts) {
    if (opts.hideAux && o.layer === 'aux') return;
    c.save();

    var alpha = 1;
    if (o.layer === 'aux') {
      alpha = opts.fadeAux ? 0.25 : 0.72;
    }
    c.globalAlpha = alpha;

    var color = o.color || '#0f172a';
    var lw = (o.width || 2.2) * (opts.projBoost || 1);
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = lw;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    if (o.dash) c.setLineDash([7, 6]);

    var z = view.zoom;
    var rectW = {
      minX: -view.cx / z - 40,
      minY: -view.cy / z - 40,
      maxX: (opts.w - view.cx) / z + 40,
      maxY: (opts.h - view.cy) / z + 40
    };

    if (o.type === 'segment') {
      var s1 = { x: o.x1 * z + view.cx, y: o.y1 * z + view.cy };
      var s2 = { x: o.x2 * z + view.cx, y: o.y2 * z + view.cy };
      c.beginPath();
      c.moveTo(s1.x, s1.y);
      c.lineTo(s2.x, s2.y);
      c.stroke();
    } else if (o.type === 'line' || o.type === 'ray') {
      var clipped = G.clipLinearToRect(o, rectW);
      if (clipped) {
        c.beginPath();
        c.moveTo(clipped.x1 * z + view.cx, clipped.y1 * z + view.cy);
        c.lineTo(clipped.x2 * z + view.cx, clipped.y2 * z + view.cy);
        c.stroke();
      }
      if (o.type === 'ray') {
        var r0 = { x: o.x1 * z + view.cx, y: o.y1 * z + view.cy };
        c.setLineDash([]);
        c.beginPath();
        c.arc(r0.x, r0.y, 3.2, 0, Math.PI * 2);
        c.fill();
      }
    } else if (o.type === 'arc') {
      var sc = { x: o.cx * z + view.cx, y: o.cy * z + view.cy };
      var sr = o.r * z;
      c.beginPath();
      if (o.full || Math.abs(o.sweepAngle) >= Math.PI * 2 - 1e-2) {
        c.arc(sc.x, sc.y, sr, 0, Math.PI * 2);
      } else {
        var anticlock = o.sweepAngle < 0;
        c.arc(sc.x, sc.y, sr, o.startAngle, o.startAngle + o.sweepAngle, anticlock);
      }
      c.stroke();
      // Pequena marca central sutil em círculos completos (camada final)
      if (o.full && o.layer !== 'aux') {
        c.setLineDash([]);
        c.beginPath();
        c.arc(sc.x, sc.y, 2.3, 0, Math.PI * 2);
        c.fill();
      }
    } else if (o.type === 'freehand' && o.points && o.points.length > 0) {
      c.beginPath();
      c.moveTo(o.points[0].x * z + view.cx, o.points[0].y * z + view.cy);
      if (o.points.length === 1) {
        c.lineTo(o.points[0].x * z + view.cx + 0.5, o.points[0].y * z + view.cy);
      } else {
        for (var i = 1; i < o.points.length; i++) {
          c.lineTo(o.points[i].x * z + view.cx, o.points[i].y * z + view.cy);
        }
      }
      c.stroke();
    } else if (o.type === 'point') {
      var sp = { x: o.x * z + view.cx, y: o.y * z + view.cy };
      c.setLineDash([]);
      c.beginPath();
      c.arc(sp.x, sp.y, (o.size || 4.4) * (opts.projBoost || 1), 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 1.6;
      c.stroke();
      if (o.label) {
        c.font = 'italic 700 ' + Math.round(14 * (opts.projBoost || 1)) + 'px Georgia, serif';
        c.fillStyle = color;
        c.textAlign = 'left';
        c.textBaseline = 'bottom';
        c.fillText(o.label, sp.x + 7, sp.y - 5);
      }
    } else if (o.type === 'angleMark') {
      var sv = { x: o.vx * z + view.cx, y: o.vy * z + view.cy };
      var mr = (o.r || 32) * z;
      c.setLineDash([]);
      if (o.isRight) {
        var ux1 = Math.cos(o.a1), uy1 = Math.sin(o.a1);
        var ux2 = Math.cos(o.a1 + o.sweep), uy2 = Math.sin(o.a1 + o.sweep);
        var p1x = sv.x + ux1 * mr, p1y = sv.y + uy1 * mr;
        var p2x = sv.x + (ux1 + ux2) * mr, p2y = sv.y + (uy1 + uy2) * mr;
        var p3x = sv.x + ux2 * mr, p3y = sv.y + uy2 * mr;
        c.fillStyle = 'rgba(37, 99, 235, 0.14)';
        c.beginPath();
        c.moveTo(sv.x, sv.y);
        c.lineTo(p1x, p1y);
        c.lineTo(p2x, p2y);
        c.lineTo(p3x, p3y);
        c.closePath();
        c.fill();
        c.stroke();
        // Pontinho central do ângulo reto
        c.fillStyle = color;
        c.beginPath();
        c.arc(sv.x + (ux1 + ux2) * mr * 0.45, sv.y + (uy1 + uy2) * mr * 0.45, 2.2, 0, Math.PI * 2);
        c.fill();
      } else {
        c.fillStyle = 'rgba(5, 150, 105, 0.12)';
        c.beginPath();
        c.moveTo(sv.x, sv.y);
        c.arc(sv.x, sv.y, mr, o.a1, o.a1 + o.sweep, o.sweep < 0);
        c.closePath();
        c.fill();
        c.beginPath();
        c.arc(sv.x, sv.y, mr, o.a1, o.a1 + o.sweep, o.sweep < 0);
        c.stroke();
      }
      if (o.showLabel && isFinite(o.labelDeg)) {
        var midA = o.a1 + o.sweep * 0.5;
        var lr = mr + (o.isRight ? 18 : 16);
        c.font = '700 ' + Math.round(12.5 * (opts.projBoost || 1)) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        c.fillStyle = color;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(G.formatDeg(o.labelDeg, o.labelDeg % 1 === 0 ? 0 : 1), sv.x + Math.cos(midA) * lr, sv.y + Math.sin(midA) * lr);
      }
    } else if (o.type === 'text' && o.text) {
      var st = { x: o.x * z + view.cx, y: o.y * z + view.cy };
      c.setLineDash([]);
      c.font = '700 ' + Math.round((o.size || 15) * (opts.projBoost || 1)) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      c.textAlign = 'left';
      c.textBaseline = 'alphabetic';
      c.fillText(o.text, st.x, st.y);
    }

    c.restore();
  }

  /* Marca d'água obrigatória CMAT (Regra 4) */
  function renderWatermark(c, w, h) {
    c.save();
    c.font = '600 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    c.fillStyle = 'rgba(15, 23, 42, 0.38)';
    c.textAlign = 'right';
    c.textBaseline = 'bottom';
    c.fillText('Prof. Pedro Ivo Brasil', w - 14, h - 10);
    c.restore();
  }

  function renderAll() {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    renderPaper(ctx, cssW, cssH, state.view, state.paper);

    var opts = {
      w: cssW,
      h: cssH,
      hideAux: state.hideAux,
      fadeAux: state.fadeAux,
      projBoost: isProj() ? 1.18 : 1
    };

    // Guias pontilhados (modo Passo a passo) — nunca interferem nos cálculos
    if (state.guideObjects && state.guideObjects.length > 0) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      for (var gi = 0; gi < state.guideObjects.length; gi++) {
        renderObject(ctx, state.guideObjects[gi], state.view, opts);
      }
      ctx.restore();
    }

    // Desenha camada auxiliar primeiro, depois final (pontos sempre por cima)
    for (var pass = 0; pass < 3; pass++) {
      for (var i = 0; i < state.objects.length; i++) {
        var o = state.objects[i];
        if (pass === 0 && o.layer === 'aux' && o.type !== 'point') renderObject(ctx, o, state.view, opts);
        if (pass === 1 && o.layer !== 'aux' && o.type !== 'point') renderObject(ctx, o, state.view, opts);
        if (pass === 2 && o.type === 'point') renderObject(ctx, o, state.view, opts);
      }
    }

    // Prévia de desenho ativo
    if (activeStroke && activeStroke.preview) {
      renderObject(ctx, activeStroke.preview, state.view, opts);
      if (activeStroke.badge) {
        var b = activeStroke.badge;
        ctx.save();
        ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        var tw = ctx.measureText(b.text).width + 16;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(b.sx + 12, b.sy - 28, tw, 24, 12);
        else ctx.rect(b.sx + 12, b.sy - 28, tw, 24);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.text, b.sx + 20, b.sy - 16);
        ctx.restore();
      }
    }

    // Indicador sutil de imã (hover)
    if (hoverSnap && !panState) {
      var hs = w2s(hoverSnap.x, hoverSnap.y);
      ctx.save();
      ctx.strokeStyle = hoverSnap.kind === 'intersection' ? '#0284c7'
        : hoverSnap.kind === 'midpoint' ? '#7c3aed'
        : hoverSnap.kind === 'grid' ? '#94a3b8'
        : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hs.x, hs.y, hoverSnap.kind === 'grid' ? 5 : 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    renderWatermark(ctx, cssW, cssH);
    ctx.restore();

    if (instCtrl) instCtrl.render();
  }

  /* ---------------- Exportar PNG (alta resolução) ---------------- */
  function exportarPNG() {
    var scale = 2;
    var off = document.createElement('canvas');
    off.width = cssW * scale;
    off.height = cssH * scale;
    var oc = off.getContext('2d');
    oc.setTransform(scale, 0, 0, scale, 0, 0);

    renderPaper(oc, cssW, cssH, state.view, state.paper);
    var opts = {
      w: cssW,
      h: cssH,
      hideAux: state.hideAux,
      fadeAux: state.fadeAux,
      projBoost: 1
    };
    for (var pass = 0; pass < 3; pass++) {
      for (var i = 0; i < state.objects.length; i++) {
        var o = state.objects[i];
        if (pass === 0 && o.layer === 'aux' && o.type !== 'point') renderObject(oc, o, state.view, opts);
        if (pass === 1 && o.layer !== 'aux' && o.type !== 'point') renderObject(oc, o, state.view, opts);
        if (pass === 2 && o.type === 'point') renderObject(oc, o, state.view, opts);
      }
    }
    renderWatermark(oc, cssW, cssH);

    var url = off.toDataURL('image/png');
    var a = document.createElement('a');
    a.href = url;
    a.download = 'cmat-mesa-geometrica.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast('Imagem PNG baixada!');
  }

  function baixarJSON() {
    var txt = JSON.stringify(serializarProjeto(), null, 2);
    var blob = new Blob([txt], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'cmat-construcao.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('Projeto (.json) salvo!');
  }

  /* ---------------- Diálogo modal leve ---------------- */
  function abrirModal(titulo, desc, opts, onConfirm) {
    var fundo = document.getElementById('mesa-modal-fundo');
    var h = document.getElementById('mesa-modal-titulo');
    var p = document.getElementById('mesa-modal-desc');
    var inp = document.getElementById('mesa-modal-input');
    var ok = document.getElementById('mesa-modal-ok');
    h.textContent = titulo;
    p.textContent = desc || '';
    if (opts && opts.input) {
      inp.style.display = 'block';
      inp.type = opts.type || 'text';
      inp.value = opts.value !== undefined ? String(opts.value) : '';
      inp.placeholder = opts.placeholder || '';
    } else {
      inp.style.display = 'none';
    }
    ok.textContent = (opts && opts.okLabel) || 'Confirmar';
    ok.className = 'btn ' + ((opts && opts.danger) ? 'btn-red' : 'btn-blue');
    if (opts && opts.danger) {
      ok.style.background = '#dc2626';
      ok.style.color = '#ffffff';
      ok.style.borderColor = '#dc2626';
    } else {
      ok.style.background = '';
      ok.style.color = '';
      ok.style.borderColor = '';
    }
    modalCallback = onConfirm;
    fundo.classList.add('aberto');
    if (opts && opts.input) {
      setTimeout(function () { inp.focus(); inp.select(); }, 40);
    }
  }

  function fecharModal() {
    document.getElementById('mesa-modal-fundo').classList.remove('aberto');
    modalCallback = null;
  }

  /* ---------------- Interações no Canvas ---------------- */
  function clientToCanvas(e) {
    var r = canvas.getBoundingClientRect();
    return { sx: e.clientX - r.left, sy: e.clientY - r.top };
  }

  function resolverSnap(sx, sy, permitirCurva) {
    var w = s2w(sx, sy);
    var sn = G.findSnapPoint(w.x, w.y, snapCache, state.objects, {
      radius: 14 / state.view.zoom,
      snapGrid: state.snapGrid,
      paper: state.paper,
      hideAux: state.hideAux,
      allowCurve: !!permitirCurva
    });
    return sn ? { x: sn.x, y: sn.y, snap: sn } : { x: w.x, y: w.y, snap: null };
  }

  function atualizarCursor() {
    if (panState || spaceDown) {
      canvas.style.cursor = panState ? 'grabbing' : 'grab';
    } else if (state.tool === 'select') {
      canvas.style.cursor = 'move';
    } else if (state.tool === 'eraser') {
      canvas.style.cursor = 'cell';
    } else if (state.tool === 'text') {
      canvas.style.cursor = 'text';
    } else {
      canvas.style.cursor = 'crosshair';
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    var pt = clientToCanvas(e);

    // Pan com botão do meio, botão direito ou tecla Espaço
    if (e.button === 1 || e.button === 2 || spaceDown) {
      e.preventDefault();
      panState = {
        pointerId: e.pointerId,
        startSx: pt.sx,
        startSy: pt.sy,
        origCx: state.view.cx,
        origCy: state.view.cy
      };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      atualizarCursor();
      return;
    }

    if (e.button !== 0) return;
    e.preventDefault();

    var tool = state.tool;
    var cfg = getStrokeConfig();

    if (tool === 'point') {
      var rp = resolverSnap(pt.sx, pt.sy, true);
      commitObject({ type: 'point', x: rp.x, y: rp.y });
      return;
    }

    if (tool === 'text') {
      var rt = resolverSnap(pt.sx, pt.sy, false);
      abrirModal('Inserir legenda', 'Digite o texto, medida ou nome do ângulo:', {
        input: true, placeholder: 'Ex.: 6 cm, α = 60°, mediatriz', okLabel: 'Inserir'
      }, function (val) {
        var limpo = String(val || '').trim();
        if (limpo) {
          commitObject({ type: 'text', x: rt.x, y: rt.y, text: limpo, size: 15 });
        }
      });
      return;
    }

    if (tool === 'eraser') {
      var wt = s2w(pt.sx, pt.sy);
      activeStroke = { type: 'eraser', pointerId: e.pointerId, removedAny: false };
      apagarEm(wt.x, wt.y);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }

    if (tool === 'select') {
      var ws = s2w(pt.sx, pt.sy);
      var hit = G.hitTestObject(ws.x, ws.y, state.objects, 12 / state.view.zoom, state.hideAux);
      if (hit) {
        activeStroke = {
          type: 'move',
          pointerId: e.pointerId,
          target: hit,
          lastW: ws,
          moved: false
        };
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      } else {
        // Arrastar o fundo vazio com Selecionar move a folha!
        panState = {
          pointerId: e.pointerId,
          startSx: pt.sx,
          startSy: pt.sy,
          origCx: state.view.cx,
          origCy: state.view.cy
        };
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        atualizarCursor();
      }
      return;
    }

    if (tool === 'pencil') {
      var wp = s2w(pt.sx, pt.sy);
      var preview = {
        type: 'freehand',
        points: [{ x: wp.x, y: wp.y }],
        layer: state.layer,
        color: state.color,
        width: cfg.width,
        dash: cfg.dash
      };
      activeStroke = { type: 'pencil', pointerId: e.pointerId, preview: preview };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      renderAll();
      return;
    }

    if (tool === 'segment' || tool === 'line' || tool === 'ray') {
      var r0 = resolverSnap(pt.sx, pt.sy, true);
      activeStroke = {
        type: tool,
        pointerId: e.pointerId,
        preview: {
          type: tool,
          x1: r0.x, y1: r0.y, x2: r0.x, y2: r0.y,
          layer: state.layer,
          color: state.color,
          width: cfg.width,
          dash: cfg.dash
        }
      };
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      renderAll();
    }
  });

  canvas.addEventListener('pointermove', function (e) {
    var pt = clientToCanvas(e);

    if (panState && e.pointerId === panState.pointerId) {
      state.view.cx = panState.origCx + (pt.sx - panState.startSx);
      state.view.cy = panState.origCy + (pt.sy - panState.startSy);
      renderAll();
      return;
    }

    if (activeStroke && e.pointerId === activeStroke.pointerId) {
      if (activeStroke.type === 'eraser') {
        var we = s2w(pt.sx, pt.sy);
        apagarEm(we.x, we.y);
        return;
      }
      if (activeStroke.type === 'move') {
        var wm = s2w(pt.sx, pt.sy);
        var dx = wm.x - activeStroke.lastW.x;
        var dy = wm.y - activeStroke.lastW.y;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
          G.translateObject(activeStroke.target, dx, dy);
          activeStroke.lastW = wm;
          activeStroke.moved = true;
          recomputarSnaps();
          renderAll();
        }
        return;
      }
      if (activeStroke.type === 'pencil') {
        var wpr = s2w(pt.sx, pt.sy);
        var pts = activeStroke.preview.points;
        var ult = pts[pts.length - 1];
        if (G.dist(ult.x, ult.y, wpr.x, wpr.y) >= 2 / state.view.zoom) {
          pts.push({ x: wpr.x, y: wpr.y });
          renderAll();
        }
        return;
      }
      if (activeStroke.type === 'segment' || activeStroke.type === 'line' || activeStroke.type === 'ray') {
        var r1 = resolverSnap(pt.sx, pt.sy, true);
        activeStroke.preview.x2 = r1.x;
        activeStroke.preview.y2 = r1.y;
        hoverSnap = r1.snap;
        if (activeStroke.type === 'segment') {
          var len = G.dist(activeStroke.preview.x1, activeStroke.preview.y1, r1.x, r1.y);
          activeStroke.badge = { sx: pt.sx, sy: pt.sy, text: G.formatCm(len, 1) };
        } else {
          activeStroke.badge = null;
        }
        renderAll();
        return;
      }
    }

    // Hover snap preview (quando usando ferramentas de construção)
    if (state.tool === 'segment' || state.tool === 'line' || state.tool === 'ray' || state.tool === 'point') {
      var rh = resolverSnap(pt.sx, pt.sy, true);
      var mudou = (!!hoverSnap !== !!rh.snap) || (hoverSnap && rh.snap && G.dist(hoverSnap.x, hoverSnap.y, rh.snap.x, rh.snap.y) > 0.5);
      hoverSnap = rh.snap;
      if (mudou) renderAll();
    } else if (hoverSnap) {
      hoverSnap = null;
      renderAll();
    }
  });

  function finalizarCanvasPointer(e) {
    if (panState && e.pointerId === panState.pointerId) {
      panState = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      atualizarCursor();
      agendarAutoSave();
      return;
    }

    if (!activeStroke || e.pointerId !== activeStroke.pointerId) return;
    var a = activeStroke;
    activeStroke = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}

    if (a.type === 'eraser') {
      if (a.removedAny) pushHistory();
    } else if (a.type === 'move') {
      if (a.moved) pushHistory();
    } else if (a.type === 'pencil') {
      if (a.preview.points.length >= 2) {
        commitObject({ type: 'freehand', points: a.preview.points });
      }
    } else if (a.type === 'segment' || a.type === 'line' || a.type === 'ray') {
      var p = a.preview;
      if (G.dist(p.x1, p.y1, p.x2, p.y2) >= 4) {
        commitObject({ type: a.type, x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2 });
      }
    }
    renderAll();
  }

  canvas.addEventListener('pointerup', finalizarCanvasPointer);
  canvas.addEventListener('pointercancel', finalizarCanvasPointer);
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  // Zoom suave com rodinha do mouse / pinça trackpad
  palco.addEventListener('wheel', function (e) {
    e.preventDefault();
    var r = palco.getBoundingClientRect();
    var sx = e.clientX - r.left;
    var sy = e.clientY - r.top;
    var fator = e.deltaY < 0 ? 1.1 : 1 / 1.1;
    setZoom(state.view.zoom * fator, sx, sy);
  }, { passive: false });

  function apagarEm(wx, wy) {
    var hit = G.hitTestObject(wx, wy, state.objects, 13 / state.view.zoom, state.hideAux);
    if (hit) {
      var idx = state.objects.indexOf(hit);
      if (idx !== -1) {
        state.objects.splice(idx, 1);
        recomputarSnaps();
        if (activeStroke) activeStroke.removedAny = true;
        renderAll();
      }
    }
  }

  /* ---------------- Barra contextual do instrumento ativo ---------------- */
  function atualizarBarraInstrumento() {
    var bar = document.getElementById('mesa-ctx-bar');
    if (!bar || !instCtrl) return;

    var act = instCtrl.active;
    var btnR = document.getElementById('mesa-inst-ruler');
    var btnC = document.getElementById('mesa-inst-compass');
    var btnP = document.getElementById('mesa-inst-protractor');
    if (btnR) btnR.classList.toggle('ativo', instCtrl.ruler.visible);
    if (btnC) btnC.classList.toggle('ativo', instCtrl.compass.visible);
    if (btnP) btnP.classList.toggle('ativo', instCtrl.protractor.visible);

    if (!act) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }

    bar.hidden = false;
    var html = '';
    if (act === 'ruler') {
      var degR = Math.round(G.radToDeg(G.normAngle(instCtrl.ruler.angle)));
      if (degR > 180) degR -= 360;
      html =
        '<span class="mesa-ctx-tag">Régua</span>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="ruler-minus" title="Diminuir comprimento">−</button>' +
        '<span style="font-size:0.78rem;font-weight:700;padding:0 0.25rem;white-space:nowrap;">' + String(instCtrl.ruler.lengthCm).replace('.', ',') + ' cm</span>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="ruler-plus" title="Aumentar comprimento">+</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="ruler-zero" title="Deixar horizontal (0°)">' + degR + '° → 0°</button>' +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="hide" title="Ocultar régua">✕</button>';
    } else if (act === 'compass') {
      var cmTxt = G.formatCm(instCtrl.compass.radiusPx, 1);
      html =
        '<span class="mesa-ctx-tag">Compasso</span>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="compass-radius" title="Digitar raio exato em cm">r = ' + cmTxt + '</button>' +
        '<button type="button" class="mesa-ctx-btn' + (instCtrl.compass.lockedRadius ? ' ativo' : '') + '" data-ctx="compass-lock" title="Travar abertura para transportar medida">' + (instCtrl.compass.lockedRadius ? '🔒 Travado' : '🔓 Livre') + '</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="compass-flip" title="Inverter lado da haste">⇄ Inverter</button>' +
        '<button type="button" class="mesa-ctx-btn destaque" data-ctx="compass-circle" title="Traçar circunferência completa de 360°">◯ 360°</button>' +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="hide" title="Ocultar compasso">✕</button>';
    } else if (act === 'protractor') {
      var degP = instCtrl.protractor.armDeg;
      var degStr = degP % 1 === 0 ? String(Math.round(degP)) : degP.toFixed(1).replace('.', ',');
      html =
        '<span class="mesa-ctx-tag">Transferidor</span>' +
        '<span style="font-size:0.8rem;font-weight:800;color:#6ee7b7;padding:0 0.25rem;white-space:nowrap;">' + degStr + '° <span style="color:#94a3b8;font-weight:600;">(' + (180 - degP) + '°)</span></span>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="prot-flip" title="Alternar lado do 0°">0° ' + (instCtrl.protractor.zeroSide === 'right' ? 'dir.' : 'esq.') + '</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="prot-point" title="Marcar ponto na direção do braço">• Ponto</button>' +
        '<button type="button" class="mesa-ctx-btn destaque" data-ctx="prot-stamp" title="Carimbar arco de ângulo no desenho">∠ Marcar</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="prot-zero" title="Alinhar base em 0°">0°</button>' +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="hide" title="Ocultar transferidor">✕</button>';
    }
    bar.innerHTML = html;
  }

  /* ---------------- Sincronização da Interface ---------------- */
  function atualizarUI() {
    var toolBtns = document.querySelectorAll('[data-tool]');
    for (var i = 0; i < toolBtns.length; i++) {
      toolBtns[i].classList.toggle('ativo', toolBtns[i].getAttribute('data-tool') === state.tool);
    }

    var corBtns = document.querySelectorAll('[data-color]');
    for (var c = 0; c < corBtns.length; c++) {
      corBtns[c].classList.toggle('ativo', corBtns[c].getAttribute('data-color') === state.color);
    }

    var selTraco = document.getElementById('mesa-traco-select');
    if (selTraco) selTraco.value = state.strokePreset;

    var selPapel = document.getElementById('mesa-papel-select');
    if (selPapel) selPapel.value = state.paper;

    var btnSnapGrid = document.getElementById('mesa-snap-grid');
    if (btnSnapGrid) {
      btnSnapGrid.classList.toggle('ativo', state.snapGrid);
      btnSnapGrid.disabled = state.paper === 'branco';
    }

    var btnCamada = document.getElementById('mesa-btn-camada');
    if (btnCamada) {
      btnCamada.textContent = state.layer === 'aux' ? 'Camada: Auxiliar' : 'Camada: Final';
      btnCamada.classList.toggle('aux', state.layer === 'aux');
    }

    var btnVisAux = document.getElementById('mesa-btn-vis-aux');
    if (btnVisAux) {
      if (state.hideAux) {
        btnVisAux.textContent = 'Aux.: Ocultas';
        btnVisAux.classList.add('oculto');
      } else if (state.fadeAux) {
        btnVisAux.textContent = 'Aux.: Suaves';
        btnVisAux.classList.remove('oculto');
      } else {
        btnVisAux.textContent = 'Aux.: Visíveis';
        btnVisAux.classList.remove('oculto');
      }
    }

    var dica = document.getElementById('mesa-status-dica');
    if (dica) dica.textContent = DICAS_FERRAMENTA[state.tool] || '';

    atualizarZoomLabel();
    atualizarCursor();
    atualizarBarraInstrumento();
  }

  /* ---------------- Inicialização & Eventos de UI ---------------- */
  function bindUI() {
    var toolBtns = document.querySelectorAll('[data-tool]');
    for (var i = 0; i < toolBtns.length; i++) {
      toolBtns[i].addEventListener('click', function () {
        state.tool = this.getAttribute('data-tool');
        atualizarUI();
      });
    }

    var corBtns = document.querySelectorAll('[data-color]');
    for (var c = 0; c < corBtns.length; c++) {
      corBtns[c].addEventListener('click', function () {
        state.color = this.getAttribute('data-color');
        atualizarUI();
        if (instCtrl) instCtrl.render();
      });
    }

    document.getElementById('mesa-traco-select').addEventListener('change', function () {
      state.strokePreset = this.value;
      var cfg = getStrokeConfig();
      if (cfg.layerAuto) state.layer = cfg.layerAuto;
      atualizarUI();
    });

    document.getElementById('mesa-btn-camada').addEventListener('click', function () {
      state.layer = state.layer === 'final' ? 'aux' : 'final';
      atualizarUI();
      toast(state.layer === 'aux' ? 'Traços agora vão para a camada Auxiliar' : 'Traços agora vão para a camada Final');
    });

    document.getElementById('mesa-btn-vis-aux').addEventListener('click', function () {
      // Alterna: Visíveis -> Suaves -> Ocultas -> Visíveis
      if (!state.fadeAux && !state.hideAux) {
        state.fadeAux = true;
      } else if (state.fadeAux && !state.hideAux) {
        state.fadeAux = false;
        state.hideAux = true;
      } else {
        state.fadeAux = false;
        state.hideAux = false;
      }
      recomputarSnaps();
      atualizarUI();
      renderAll();
      agendarAutoSave();
    });

    // Instrumentos
    document.getElementById('mesa-inst-ruler').addEventListener('click', function () {
      instCtrl.toggle('ruler');
    });
    document.getElementById('mesa-inst-compass').addEventListener('click', function () {
      instCtrl.toggle('compass');
    });
    document.getElementById('mesa-inst-protractor').addEventListener('click', function () {
      instCtrl.toggle('protractor');
    });

    // Ações da barra contextual
    document.getElementById('mesa-ctx-bar').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ctx]');
      if (!btn) return;
      var act = btn.getAttribute('data-ctx');
      if (act === 'hide') instCtrl.setVisible(instCtrl.active, false);
      else if (act === 'ruler-minus') instCtrl.rulerChangeLength(-1);
      else if (act === 'ruler-plus') instCtrl.rulerChangeLength(1);
      else if (act === 'ruler-zero') instCtrl.rulerResetAngle();
      else if (act === 'compass-lock') instCtrl.compassToggleLock();
      else if (act === 'compass-flip') instCtrl.compassFlip();
      else if (act === 'compass-circle') instCtrl.compassDrawFullCircle();
      else if (act === 'compass-radius') {
        var atual = (instCtrl.compass.radiusPx / G.PX_PER_CM).toFixed(1);
        abrirModal('Abertura do compasso', 'Informe o raio desejado em centímetros (0,5 a 20 cm):', {
          input: true, type: 'text', value: atual.replace('.', ','), okLabel: 'Aplicar'
        }, function (val) {
          var num = parseFloat(String(val || '').replace(',', '.'));
          if (isFinite(num) && instCtrl.compassSetRadiusCm(num)) {
            toast('Raio ajustado para ' + G.formatCm(instCtrl.compass.radiusPx, 1));
          } else {
            toast('Valor inválido.');
          }
        });
      } else if (act === 'prot-flip') instCtrl.protractorFlipZero();
      else if (act === 'prot-zero') instCtrl.protractorResetBase();
      else if (act === 'prot-stamp') {
        instCtrl.protractorStampAngle();
        toast('Ângulo marcado na folha!');
      } else if (act === 'prot-point') {
        instCtrl.protractorMarkPoint();
        toast('Ponto marcado na direção do braço!');
      }
    });

    // Dock inferior esquerda
    document.getElementById('mesa-undo').addEventListener('click', undo);
    document.getElementById('mesa-redo').addEventListener('click', redo);
    document.getElementById('mesa-zoom-out').addEventListener('click', function () { setZoom(state.view.zoom / 1.15); });
    document.getElementById('mesa-zoom-in').addEventListener('click', function () { setZoom(state.view.zoom * 1.15); });
    document.getElementById('mesa-zoom-reset').addEventListener('click', resetView);
    document.getElementById('mesa-papel-select').addEventListener('change', function () {
      state.paper = this.value;
      atualizarUI();
      renderAll();
      agendarAutoSave();
    });
    document.getElementById('mesa-snap-grid').addEventListener('click', function () {
      state.snapGrid = !state.snapGrid;
      atualizarUI();
      agendarAutoSave();
      toast(state.snapGrid ? 'Imã na malha ativado' : 'Imã na malha desativado');
    });

    // Ações superior direita
    document.getElementById('mesa-btn-salvar').addEventListener('click', baixarJSON);
    document.getElementById('mesa-btn-abrir').addEventListener('click', function () {
      document.getElementById('mesa-file-input').click();
    });
    document.getElementById('mesa-file-input').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var parsed = JSON.parse(String(ev.target.result || ''));
          if (carregarProjeto(parsed, false)) {
            toast('Construção aberta!');
          }
        } catch (_) {
          toast('Não foi possível ler o arquivo.');
        }
      };
      reader.readAsText(f);
      this.value = '';
    });
    document.getElementById('mesa-btn-png').addEventListener('click', exportarPNG);
    document.getElementById('mesa-btn-limpar').addEventListener('click', function () {
      if (state.objects.length === 0) return;
      abrirModal('Limpar folha?', 'Todos os elementos desenhados serão removidos. Você ainda pode desfazer logo em seguida.', {
        input: false, okLabel: 'Limpar tudo', danger: true
      }, function () {
        state.objects = [];
        recomputarSnaps();
        pushHistory();
        renderAll();
        toast('Folha limpa');
      });
    });

    // Tutorial / Ajuda (2 abas: Resumo rápido + Instrumentos & dicas)
    var ajudaFundo = document.getElementById('mesa-ajuda-fundo');
    function abrirAjuda() {
      if (ajudaFundo) ajudaFundo.classList.add('aberto');
    }
    function fecharAjuda() {
      if (ajudaFundo) ajudaFundo.classList.remove('aberto');
    }
    var btnAjuda = document.getElementById('mesa-btn-ajuda');
    if (btnAjuda) btnAjuda.addEventListener('click', abrirAjuda);
    var btnAjudaX = document.getElementById('mesa-ajuda-fechar-x');
    if (btnAjudaX) btnAjudaX.addEventListener('click', fecharAjuda);
    var btnAjudaOk = document.getElementById('mesa-ajuda-ok');
    if (btnAjudaOk) btnAjudaOk.addEventListener('click', fecharAjuda);
    if (ajudaFundo) {
      ajudaFundo.addEventListener('click', function (e) {
        if (e.target === ajudaFundo) fecharAjuda();
      });
      var ajudaTabs = ajudaFundo.querySelectorAll('[data-ajuda-tab]');
      for (var t = 0; t < ajudaTabs.length; t++) {
        ajudaTabs[t].addEventListener('click', function () {
          var alvo = this.getAttribute('data-ajuda-tab');
          for (var j = 0; j < ajudaTabs.length; j++) {
            var ativo = ajudaTabs[j].getAttribute('data-ajuda-tab') === alvo;
            ajudaTabs[j].classList.toggle('ativo', ativo);
            ajudaTabs[j].setAttribute('aria-selected', ativo ? 'true' : 'false');
          }
          var panes = ajudaFundo.querySelectorAll('[data-ajuda-pane]');
          for (var p = 0; p < panes.length; p++) {
            panes[p].classList.toggle('ativo', panes[p].getAttribute('data-ajuda-pane') === alvo);
          }
        });
      }
      ajudaFundo.addEventListener('click', function (e) {
        var btnEx = e.target.closest('[data-ajuda-exemplo]');
        if (!btnEx) return;
        var ex = btnEx.getAttribute('data-ajuda-exemplo');
        fecharAjuda();
        if (ex === 'mediatriz' && global.CMAT_MESA_DESAFIOS) {
          global.CMAT_MESA_DESAFIOS.open();
          global.CMAT_MESA_DESAFIOS.openChallenge('g8-mediatriz', 'guiado');
        } else if (ex === 'instrumentos') {
          state.paper = 'cartesiano';
          atualizarUI();
          renderAll();
          instCtrl.setVisible('protractor', true);
          instCtrl.setVisible('ruler', true);
        } else if (ex === 'desafios' && global.CMAT_MESA_DESAFIOS) {
          global.CMAT_MESA_DESAFIOS.open();
        }
      });
    }

    // Modal
    document.getElementById('mesa-modal-cancel').addEventListener('click', fecharModal);
    document.getElementById('mesa-modal-fundo').addEventListener('click', function (e) {
      if (e.target === this) fecharModal();
    });
    document.getElementById('mesa-modal-ok').addEventListener('click', function () {
      var cb = modalCallback;
      var val = document.getElementById('mesa-modal-input').value;
      fecharModal();
      if (cb) cb(val);
    });
    document.getElementById('mesa-modal-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('mesa-modal-ok').click();
      } else if (e.key === 'Escape') {
        fecharModal();
      }
    });

    // Atalhos de teclado
    window.addEventListener('keydown', function (e) {
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
        return;
      }
      if (e.code === 'Space' && !spaceDown) {
        spaceDown = true;
        atualizarCursor();
        return;
      }
      var k = e.key.toLowerCase();
      if (k === 'v') { state.tool = 'select'; atualizarUI(); }
      else if (k === 'p') { state.tool = 'pencil'; atualizarUI(); }
      else if (k === 's') { state.tool = 'segment'; atualizarUI(); }
      else if (k === 'l') { state.tool = 'line'; atualizarUI(); }
      else if (k === 'd') { state.tool = 'point'; atualizarUI(); }
      else if (k === 'e') { state.tool = 'eraser'; atualizarUI(); }
      else if (k === 'r') { instCtrl.toggle('ruler'); }
      else if (k === 'c') { instCtrl.toggle('compass'); }
      else if (k === 't') { instCtrl.toggle('protractor'); }
      else if (k === 'escape') { fecharModal(); fecharAjuda(); }
    });

    window.addEventListener('keyup', function (e) {
      if (e.code === 'Space') {
        spaceDown = false;
        atualizarCursor();
      }
    });

    window.addEventListener('resize', function () {
      resizeCanvas(false);
    });

    // Observa alternância do Modo Projetor feita pelo cmat-core.js
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(function () {
        renderAll();
      }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function init() {
    instCtrl = new INST.InstrumentosController(svgInst, {
      getView: function () { return state.view; },
      isProjector: isProj,
      getColor: function () { return state.color; },
      getSnapPoints: function () { return snapCache; },
      getSnapOptions: function () { return { snapGrid: state.snapGrid, paper: state.paper }; },
      onCommitObject: function (obj) {
        commitObject(obj);
      },
      onCommitPoint: function (wx, wy) {
        commitObject({ type: 'point', x: wx, y: wy });
      },
      onLiveChange: function () {
        atualizarBarraInstrumento();
      },
      onStateChange: function () {
        atualizarBarraInstrumento();
        agendarAutoSave();
      }
    });

    resizeCanvas(true);
    bindUI();

    if (!restaurarAutoSave()) {
      hist = [cloneScene()];
      histIdx = 0;
      atualizarBotoesHist();
      atualizarUI();
      renderAll();
    } else {
      atualizarUI();
    }
  }

  /* API pública (pronta para futura camada de construções guiadas e desafios) */
  global.CMAT_MESA_APP = {
    getObjects: function () { return cloneScene(); },
    getIntersections: function () { return G.coletarPontosSnap(state.objects, false); },
    getState: serializarProjeto,
    loadScene: function (data) { return carregarProjeto(data, true); },
    setGuideObjects: function (arr) {
      state.guideObjects = Array.isArray(arr) ? arr : [];
      renderAll();
    },
    centerView: resetView,
    clearScene: function () {
      state.objects = [];
      recomputarSnaps();
      pushHistory();
      renderAll();
    },
    addObject: commitObject,
    setPaper: function (p) { state.paper = p; atualizarUI(); renderAll(); },
    showInstrument: function (name, vis) { instCtrl.setVisible(name, vis !== false); },
    exportPNG: exportarPNG,
    exportJSON: baixarJSON
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
