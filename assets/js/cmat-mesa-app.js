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
  var LAYOUT_KEY = 'cmat_mesa_layout_v1';
  var MAX_HIST = 80;

  var DICAS_FERRAMENTA = {
    select: 'Arraste um objeto para mover • Segure Espaço (ou botão do meio) para arrastar a folha',
    pencil: 'Arraste livremente para anotar ou rascunhar sobre a folha',
    segment: 'Clique/arraste entre dois pontos (com imã em pontos, interseções e malha)',
    line: 'Clique/arraste para traçar uma reta infinita passando por dois pontos',
    ray: 'Clique no início e arraste na direção da semirreta',
    point: 'Toque ou clique para marcar um ponto nomeado (com imã em interseções)',
    text: 'Clique na folha para escrever uma legenda ou medida',
    eraser: 'Toque ou arraste para apagar • Use "Apagar trecho" na barra escura para apagar só entre interseções',
    style: 'Clique ou arraste nos traços para aplicar cor/espessura/camada • Alterne Medida ou Marcas na barra escura',
    polygon: 'Clique nos vértices • Clique no 1º ponto ou em "Fechar" na barra escura para preencher o polígono',
    macro: 'Siga a instrução na barra escura para a construção rápida'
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
    eraserMode: 'inteiro', // 'inteiro' | 'trecho'
    styleMode: 'paint',    // 'paint' | 'measure' | 'ticks'
    polygonHatch: false,
    toolMuted: false,     // true quando instrumento foi ativado (evita traços acidentais)
    layout: 'topo',       // 'topo' | 'lateral'
    color: '#0f172a',
    strokePreset: 'medio', // fino | medio | forte | tracejado
    layer: 'final',       // 'final' | 'aux'
    view: { cx: 0, cy: 0, zoom: 1 }
  };

  var hist = [];
  var histIdx = -1;
  var snapCache = [];
  var hoverSnap = null;
  var mqMobile = global.matchMedia ? global.matchMedia('(max-width: 720px)') : null;
  var activeStroke = null; // desenho em andamento
  var panState = null;
  var touchPinch = null;
  var suppressTouchDraw = false;
  var touchSnapActive = false;
  var lastSnapKey = null;
  var longPressTimer = null;
  var longPressOrigin = null;
  var polygonDraft = null;
  var macroState = null;
  var replayState = null;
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
    var canUndo = histIdx <= 0;
    var canRedo = histIdx >= hist.length - 1;
    ['mesa-undo', 'mesa-undo-top'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.disabled = canUndo;
    });
    ['mesa-redo', 'mesa-redo-top'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.disabled = canRedo;
    });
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
      state.view.zoom = G.clamp(data.view.zoom, 0.35, 5);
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
    var zNew = G.clamp(novoZoom, 0.35, 5);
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

  function fitView() {
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    function expand(x, y) {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    for (var i = 0; i < state.objects.length; i++) {
      var o = state.objects[i];
      if (state.hideAux && o.layer === 'aux') continue;
      if (o.type === 'point' || o.type === 'text') expand(o.x, o.y);
      else if (G.isLinear(o)) { expand(o.x1, o.y1); expand(o.x2, o.y2); }
      else if (o.type === 'arc') {
        expand(o.cx - o.r, o.cy - o.r);
        expand(o.cx + o.r, o.cy + o.r);
      } else if ((o.type === 'polygon' || o.type === 'freehand') && Array.isArray(o.points)) {
        for (var j = 0; j < o.points.length; j++) expand(o.points[j].x, o.points[j].y);
      } else if (o.type === 'angleMark') {
        expand(o.vx - (o.r || 32), o.vy - (o.r || 32));
        expand(o.vx + (o.r || 32), o.vy + (o.r || 32));
      }
    }
    if (!isFinite(minX)) {
      resetView();
      return;
    }
    var pad = 56;
    var bw = Math.max(40, maxX - minX);
    var bh = Math.max(40, maxY - minY);
    var z = G.clamp(Math.min((cssW - pad * 2) / bw, (cssH - pad * 2) / bh), 0.35, 5);
    state.view.zoom = z;
    state.view.cx = cssW * 0.5 - ((minX + maxX) * 0.5) * z;
    state.view.cy = cssH * 0.5 - ((minY + maxY) * 0.5) * z;
    atualizarZoomLabel();
    renderAll();
    agendarAutoSave();
    toast('Desenho enquadrado');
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

      // Marcas de congruência (|, ||, |||) no ponto médio
      if (o.ticks > 0) {
        var sd = Math.hypot(s2.x - s1.x, s2.y - s1.y);
        if (sd > 14) {
          var ux = (s2.x - s1.x) / sd, uy = (s2.y - s1.y) / sd;
          var nx = -uy, ny = ux;
          var mx = (s1.x + s2.x) * 0.5, my = (s1.y + s2.y) * 0.5;
          var tLen = 6 * (opts.projBoost || 1);
          var tGap = 4.5 * (opts.projBoost || 1);
          c.setLineDash([]);
          c.lineWidth = Math.max(1.6, lw * 0.85);
          for (var tk = 0; tk < o.ticks; tk++) {
            var off = (tk - (o.ticks - 1) * 0.5) * tGap;
            c.beginPath();
            c.moveTo(mx + ux * off - nx * tLen, my + uy * off - ny * tLen);
            c.lineTo(mx + ux * off + nx * tLen, my + uy * off + ny * tLen);
            c.stroke();
          }
        }
      }

      // Rótulo permanente de medida
      if (o.showMeasure) {
        var segLen = G.dist(o.x1, o.y1, o.x2, o.y2);
        var smx = (s1.x + s2.x) * 0.5, smy = (s1.y + s2.y) * 0.5;
        var sang = Math.atan2(s2.y - s1.y, s2.x - s1.x);
        var ox = Math.sin(sang) * 16, oy = -Math.cos(sang) * 16;
        if (oy > 0) { ox = -ox; oy = -oy; }
        var mTxt = G.formatCm(segLen, 1);
        c.setLineDash([]);
        c.font = '700 ' + Math.round(11.5 * (opts.projBoost || 1)) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        var mtw = c.measureText(mTxt).width + 8;
        c.fillStyle = 'rgba(255,255,255,0.88)';
        c.fillRect(smx + ox - mtw * 0.5, smy + oy - 9, mtw, 18);
        c.fillStyle = color;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(mTxt, smx + ox, smy + oy);
      }
    } else if (o.type === 'polygon' && Array.isArray(o.points) && o.points.length >= 3) {
      c.beginPath();
      c.moveTo(o.points[0].x * z + view.cx, o.points[0].y * z + view.cy);
      for (var pi = 1; pi < o.points.length; pi++) {
        c.lineTo(o.points[pi].x * z + view.cx, o.points[pi].y * z + view.cy);
      }
      c.closePath();
      c.save();
      c.globalAlpha = (c.globalAlpha || 1) * (o.fillAlpha || 0.16);
      c.fill();
      c.restore();
      if (o.hatch) {
        c.save();
        c.clip();
        c.setLineDash([]);
        c.lineWidth = 1.1;
        c.globalAlpha = (c.globalAlpha || 1) * 0.36;
        var minPx = Infinity, minPy = Infinity, maxPx = -Infinity, maxPy = -Infinity;
        for (var hi = 0; hi < o.points.length; hi++) {
          var hx = o.points[hi].x * z + view.cx, hy = o.points[hi].y * z + view.cy;
          if (hx < minPx) minPx = hx;
          if (hy < minPy) minPy = hy;
          if (hx > maxPx) maxPx = hx;
          if (hy > maxPy) maxPy = hy;
        }
        var hSpan = (maxPx - minPx) + (maxPy - minPy);
        for (var dH = -hSpan; dH < hSpan; dH += 10) {
          c.beginPath();
          c.moveTo(minPx + dH, minPy);
          c.lineTo(minPx + dH - (maxPy - minPy), maxPy);
          c.stroke();
        }
        c.restore();
        // Restaura o caminho do polígono (save/restore não preserva o path no Canvas)
        c.beginPath();
        c.moveTo(o.points[0].x * z + view.cx, o.points[0].y * z + view.cy);
        for (var po = 1; po < o.points.length; po++) {
          c.lineTo(o.points[po].x * z + view.cx, o.points[po].y * z + view.cy);
        }
        c.closePath();
      }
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
      // Marcas de congruência em arcos
      if (o.ticks > 0 && sr > 10) {
        var midAng = o.full ? -Math.PI * 0.5 : (o.startAngle + o.sweepAngle * 0.5);
        c.setLineDash([]);
        c.lineWidth = Math.max(1.5, lw * 0.85);
        for (var at = 0; at < o.ticks; at++) {
          var aOff = ((at - (o.ticks - 1) * 0.5) * 4.5) / Math.max(12, sr);
          var aa = midAng + aOff;
          c.beginPath();
          c.moveTo(sc.x + Math.cos(aa) * (sr - 5), sc.y + Math.sin(aa) * (sr - 5));
          c.lineTo(sc.x + Math.cos(aa) * (sr + 5), sc.y + Math.sin(aa) * (sr + 5));
          c.stroke();
        }
      }
      // Rótulo permanente de medida em arcos/circunferências
      if (o.showMeasure) {
        var aLblAng = o.full ? -Math.PI * 0.25 : (o.startAngle + o.sweepAngle * 0.5);
        var aTxt = o.full ? ('r = ' + G.formatCm(o.r, 1)) : ('r = ' + G.formatCm(o.r, 1));
        var alx = sc.x + Math.cos(aLblAng) * (sr + 18);
        var aly = sc.y + Math.sin(aLblAng) * (sr + 18);
        c.setLineDash([]);
        c.font = '700 ' + Math.round(11.5 * (opts.projBoost || 1)) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        var atw = c.measureText(aTxt).width + 8;
        c.fillStyle = 'rgba(255,255,255,0.88)';
        c.fillRect(alx - atw * 0.5, aly - 9, atw, 18);
        c.fillStyle = color;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(aTxt, alx, aly);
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
        var bx = b.centered ? (b.sx - tw * 0.5) : (b.sx + 12);
        var by = b.centered ? (b.sy - 12) : (b.sy - 28);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bx, by, tw, 24, 12);
        else ctx.rect(bx, by, tw, 24);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.text, bx + tw * 0.5, by + 12);
        ctx.restore();
      }
    }

    // Prévia de polígono em construção
    if (polygonDraft && polygonDraft.length > 0) {
      ctx.save();
      ctx.strokeStyle = state.color;
      ctx.fillStyle = state.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      var fp0 = w2s(polygonDraft[0].x, polygonDraft[0].y);
      ctx.moveTo(fp0.x, fp0.y);
      for (var pdi = 1; pdi < polygonDraft.length; pdi++) {
        var fpi = w2s(polygonDraft[pdi].x, polygonDraft[pdi].y);
        ctx.lineTo(fpi.x, fpi.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      for (var pdj = 0; pdj < polygonDraft.length; pdj++) {
        var fpj = w2s(polygonDraft[pdj].x, polygonDraft[pdj].y);
        ctx.beginPath();
        ctx.arc(fpj.x, fpj.y, pdj === 0 && polygonDraft.length >= 3 ? 7 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = pdj === 0 && polygonDraft.length >= 3 ? '#2563eb' : state.color;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Indicador de imã (hover ou ampliado acima do dedo no toque!)
    if (hoverSnap && !panState) {
      var hs = w2s(hoverSnap.x, hoverSnap.y);
      var sCor = hoverSnap.kind === 'intersection' ? '#0284c7'
        : hoverSnap.kind === 'midpoint' ? '#7c3aed'
        : hoverSnap.kind === 'grid' ? '#94a3b8'
        : '#2563eb';
      ctx.save();
      ctx.strokeStyle = sCor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hs.x, hs.y, hoverSnap.kind === 'grid' ? 5 : 8, 0, Math.PI * 2);
      ctx.stroke();
      if (touchSnapActive) {
        // Indicador deslocado 36px acima do dedo para visibilidade total no celular
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(hs.x, hs.y - 8);
        ctx.lineTo(hs.x, hs.y - 34);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = sCor;
        ctx.beginPath();
        ctx.arc(hs.x, hs.y - 40, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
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

  /* ---------------- Exportar SVG Vetorial & Impressão A4 ---------------- */
  function escXml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function exportarSVG() {
    var z = state.view.zoom, cx = state.view.cx, cy = state.view.cy;
    var rectW = { minX: -cx / z - 40, minY: -cy / z - 40, maxX: (cssW - cx) / z + 40, maxY: (cssH - cy) / z + 40 };
    var defs = [];
    var body = [];
    var patId = 0;

    function addObj(o) {
      if (state.hideAux && o.layer === 'aux') return;
      var op = (state.fadeAux && o.layer === 'aux') ? ' opacity="0.25"' : '';
      var col = escXml(o.color || '#0f172a');
      var lw = (o.width || 2.2).toFixed(2);
      var dash = o.dash ? ' stroke-dasharray="7 6"' : '';
      if (o.type === 'segment') {
        var x1 = (o.x1 * z + cx).toFixed(2), y1 = (o.y1 * z + cy).toFixed(2);
        var x2 = (o.x2 * z + cx).toFixed(2), y2 = (o.y2 * z + cy).toFixed(2);
        body.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + lw + '" stroke-linecap="round"' + dash + op + '/>');
        if (o.ticks > 0) {
          var s1x = +x1, s1y = +y1, s2x = +x2, s2y = +y2;
          var sd = Math.hypot(s2x - s1x, s2y - s1y);
          if (sd > 14) {
            var ux = (s2x - s1x) / sd, uy = (s2y - s1y) / sd, nx = -uy, ny = ux;
            var mx = (s1x + s2x) * 0.5, my = (s1y + s2y) * 0.5;
            for (var tk = 0; tk < o.ticks; tk++) {
              var off = (tk - (o.ticks - 1) * 0.5) * 4.5;
              body.push('<line x1="' + (mx + ux * off - nx * 6).toFixed(2) + '" y1="' + (my + uy * off - ny * 6).toFixed(2) + '" x2="' + (mx + ux * off + nx * 6).toFixed(2) + '" y2="' + (my + uy * off + ny * 6).toFixed(2) + '" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round"' + op + '/>');
            }
          }
        }
        if (o.showMeasure) {
          var smx = (+x1 + +x2) * 0.5, smy = (+y1 + +y2) * 0.5;
          var sa = Math.atan2(+y2 - +y1, +x2 - +x1);
          var ox = Math.sin(sa) * 16, oy = -Math.cos(sa) * 16;
          if (oy > 0) { ox = -ox; oy = -oy; }
          body.push('<text x="' + (smx + ox).toFixed(2) + '" y="' + (smy + oy + 4).toFixed(2) + '" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700" fill="' + col + '"' + op + '>' + escXml(G.formatCm(G.dist(o.x1, o.y1, o.x2, o.y2), 1)) + '</text>');
        }
      } else if (o.type === 'polygon' && Array.isArray(o.points) && o.points.length >= 3) {
        var pts = o.points.map(function (pt) { return (pt.x * z + cx).toFixed(2) + ',' + (pt.y * z + cy).toFixed(2); }).join(' ');
        var fillAttr = col + '" fill-opacity="' + (o.fillAlpha || 0.16);
        if (o.hatch) {
          patId++;
          defs.push('<pattern id="hp' + patId + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="' + col + '" fill-opacity="0.12"/><line x1="0" y1="0" x2="0" y2="8" stroke="' + col + '" stroke-opacity="0.45" stroke-width="1.4"/></pattern>');
          fillAttr = 'url(#hp' + patId + ')';
        }
        body.push('<polygon points="' + pts + '" fill="' + fillAttr + '" stroke="' + col + '" stroke-width="' + lw + '" stroke-linejoin="round"' + dash + op + '/>');
      } else if (o.type === 'line' || o.type === 'ray') {
        var cl = G.clipLinearToRect(o, rectW);
        if (cl) body.push('<line x1="' + (cl.x1 * z + cx).toFixed(2) + '" y1="' + (cl.y1 * z + cy).toFixed(2) + '" x2="' + (cl.x2 * z + cx).toFixed(2) + '" y2="' + (cl.y2 * z + cy).toFixed(2) + '" stroke="' + col + '" stroke-width="' + lw + '" stroke-linecap="round"' + dash + op + '/>');
      } else if (o.type === 'arc') {
        var scx = o.cx * z + cx, scy = o.cy * z + cy, sr = o.r * z;
        if (o.full || Math.abs(o.sweepAngle) >= Math.PI * 2 - 1e-2) {
          body.push('<circle cx="' + scx.toFixed(2) + '" cy="' + scy.toFixed(2) + '" r="' + sr.toFixed(2) + '" fill="none" stroke="' + col + '" stroke-width="' + lw + '"' + dash + op + '/>');
        } else {
          var a1 = o.startAngle, a2 = o.startAngle + o.sweepAngle;
          var ax1 = scx + Math.cos(a1) * sr, ay1 = scy + Math.sin(a1) * sr;
          var ax2 = scx + Math.cos(a2) * sr, ay2 = scy + Math.sin(a2) * sr;
          var large = Math.abs(o.sweepAngle) > Math.PI ? 1 : 0;
          var sweep = o.sweepAngle >= 0 ? 1 : 0;
          body.push('<path d="M' + ax1.toFixed(2) + ',' + ay1.toFixed(2) + ' A' + sr.toFixed(2) + ',' + sr.toFixed(2) + ' 0 ' + large + ',' + sweep + ' ' + ax2.toFixed(2) + ',' + ay2.toFixed(2) + '" fill="none" stroke="' + col + '" stroke-width="' + lw + '" stroke-linecap="round"' + dash + op + '/>');
        }
        if (o.showMeasure) {
          var ma = o.full ? -Math.PI * 0.25 : (o.startAngle + o.sweepAngle * 0.5);
          body.push('<text x="' + (scx + Math.cos(ma) * (sr + 18)).toFixed(2) + '" y="' + (scy + Math.sin(ma) * (sr + 18) + 4).toFixed(2) + '" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="700" fill="' + col + '"' + op + '>' + escXml('r = ' + G.formatCm(o.r, 1)) + '</text>');
        }
      } else if (o.type === 'freehand' && Array.isArray(o.points) && o.points.length >= 2) {
        var fp = o.points.map(function (pt) { return (pt.x * z + cx).toFixed(1) + ',' + (pt.y * z + cy).toFixed(1); }).join(' ');
        body.push('<polyline points="' + fp + '" fill="none" stroke="' + col + '" stroke-width="' + lw + '" stroke-linecap="round" stroke-linejoin="round"' + dash + op + '/>');
      } else if (o.type === 'point') {
        var px = o.x * z + cx, py = o.y * z + cy;
        body.push('<circle cx="' + px.toFixed(2) + '" cy="' + py.toFixed(2) + '" r="' + (o.size || 4.4) + '" fill="' + col + '" stroke="#ffffff" stroke-width="1.6"' + op + '/>');
        if (o.label) body.push('<text x="' + (px + 7).toFixed(2) + '" y="' + (py - 5).toFixed(2) + '" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="14" fill="' + col + '"' + op + '>' + escXml(o.label) + '</text>');
      } else if (o.type === 'text' && o.text) {
        body.push('<text x="' + (o.x * z + cx).toFixed(2) + '" y="' + (o.y * z + cy).toFixed(2) + '" font-family="sans-serif" font-weight="700" font-size="' + (o.size || 15) + '" fill="' + col + '"' + op + '>' + escXml(o.text) + '</text>');
      } else if (o.type === 'angleMark') {
        var svx = o.vx * z + cx, svy = o.vy * z + cy, mr = (o.r || 32) * z;
        var a1m = o.a1, a2m = o.a1 + o.sweep;
        body.push('<path d="M' + (svx + Math.cos(a1m) * mr).toFixed(2) + ',' + (svy + Math.sin(a1m) * mr).toFixed(2) + ' A' + mr.toFixed(2) + ',' + mr.toFixed(2) + ' 0 0,' + (o.sweep >= 0 ? 1 : 0) + ' ' + (svx + Math.cos(a2m) * mr).toFixed(2) + ',' + (svy + Math.sin(a2m) * mr).toFixed(2) + '" fill="none" stroke="' + col + '" stroke-width="1.8"' + op + '/>');
        if (o.showLabel && isFinite(o.labelDeg)) {
          var mid = o.a1 + o.sweep * 0.5;
          body.push('<text x="' + (svx + Math.cos(mid) * (mr + 16)).toFixed(2) + '" y="' + (svy + Math.sin(mid) * (mr + 16) + 4).toFixed(2) + '" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="' + col + '"' + op + '>' + escXml(G.formatDeg(o.labelDeg, o.labelDeg % 1 === 0 ? 0 : 1)) + '</text>');
        }
      }
    }

    for (var pass = 0; pass < 3; pass++) {
      for (var i = 0; i < state.objects.length; i++) {
        var o = state.objects[i];
        if (pass === 0 && o.layer === 'aux' && o.type !== 'point') addObj(o);
        if (pass === 1 && o.layer !== 'aux' && o.type !== 'point') addObj(o);
        if (pass === 2 && o.type === 'point') addObj(o);
      }
    }
    body.push('<text x="' + (cssW - 14) + '" y="' + (cssH - 10) + '" text-anchor="end" font-family="sans-serif" font-size="11.5" font-weight="600" fill="#0f172a" fill-opacity="0.45">Prof. Pedro Ivo Brasil</text>');

    var svgStr = '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="' + cssW + '" height="' + cssH + '" viewBox="0 0 ' + cssW + ' ' + cssH + '"><defs>' + defs.join('') + '</defs><rect width="100%" height="100%" fill="#ffffff"/>' + body.join('') + '</svg>';
    var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'cmat-mesa-geometrica.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('Vetor SVG baixado!');
  }

  function imprimirFolha() {
    global.print();
  }

  /* ---------------- Replay passo a passo (Modo Aula / Lousa) ---------------- */
  function atualizarReplayUI() {
    var bar = document.getElementById('mesa-replay-bar');
    if (!bar) return;
    if (!replayState) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    var lbl = document.getElementById('mesa-replay-lbl');
    if (lbl) lbl.textContent = (replayState.idx + 1) + ' / ' + hist.length;
    var btnPlay = document.getElementById('mesa-replay-play');
    if (btnPlay) btnPlay.textContent = replayState.timer ? '⏸' : '▶';
  }

  function aplicarPassoReplay(novoIdx) {
    if (!replayState) return;
    replayState.idx = G.clamp(novoIdx, 0, hist.length - 1);
    state.objects = JSON.parse(JSON.stringify(hist[replayState.idx]));
    recomputarSnaps();
    atualizarReplayUI();
    renderAll();
  }

  function iniciarReplay() {
    if (hist.length <= 1) {
      toast('Desenhe pelo menos 1 passo para reproduzir.');
      return;
    }
    if (replayState) fecharReplay();
    replayState = {
      idx: 0,
      timer: null,
      savedObjects: cloneScene()
    };
    aplicarPassoReplay(0);
    toast('Replay iniciado — use ◀ ▶ ou ▶ para avançar');
  }

  function fecharReplay() {
    if (!replayState) return;
    if (replayState.timer) clearInterval(replayState.timer);
    state.objects = replayState.savedObjects;
    replayState = null;
    recomputarSnaps();
    atualizarReplayUI();
    renderAll();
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

  function resolverSnap(sx, sy, permitirCurva, isTouch) {
    var w = s2w(sx, sy);
    var sn = G.findSnapPoint(w.x, w.y, snapCache, state.objects, {
      radius: (isTouch ? 20 : 14) / state.view.zoom,
      snapGrid: state.snapGrid,
      paper: state.paper,
      hideAux: state.hideAux,
      allowCurve: !!permitirCurva
    });
    if (isTouch) {
      touchSnapActive = !!sn;
      var sKey = sn ? (sn.kind + ':' + Math.round(sn.x) + ',' + Math.round(sn.y)) : null;
      if (sKey && sKey !== lastSnapKey && sn.kind !== 'grid') {
        try { if (navigator.vibrate) navigator.vibrate(8); } catch (_) {}
      }
      lastSnapKey = sKey;
    } else {
      touchSnapActive = false;
    }
    return sn ? { x: sn.x, y: sn.y, snap: sn } : { x: w.x, y: w.y, snap: null };
  }

  function atualizarCursor() {
    if (panState || spaceDown) {
      canvas.style.cursor = panState ? 'grabbing' : 'grab';
    } else if (state.toolMuted) {
      canvas.style.cursor = 'default';
    } else if (!state.tool) {
      canvas.style.cursor = 'grab';
    } else if (state.tool === 'select') {
      canvas.style.cursor = 'move';
    } else if (state.tool === 'eraser') {
      var corBorracha = state.eraserMode === 'trecho' ? '%232563eb' : '%23dc2626';
      var fundoBorracha = state.eraserMode === 'trecho' ? '%23dbeafe' : '%23fee2e2';
      var svgCursor = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='" + fundoBorracha + "' stroke='" + corBorracha + "' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 20H7L3 16a2 2 0 0 1 0-2.8L13.2 3a2 2 0 0 1 2.8 0l5 5a2 2 0 0 1 0 2.8L12 20'/%3E%3Cpath d='M8.5 8.5l7 7'/%3E%3C/svg%3E";
      canvas.style.cursor = 'url("' + svgCursor + '") 4 20, cell';
    } else if (state.tool === 'style') {
      var corPincel = encodeURIComponent(state.color || '#0f172a');
      var svgPincel = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='" + corPincel + "' fill-opacity='0.22' stroke='" + corPincel + "' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08'/%3E%3Cpath d='M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z'/%3E%3C/svg%3E";
      canvas.style.cursor = 'url("' + svgPincel + '") 4 20, pointer';
    } else if (state.tool === 'text') {
      canvas.style.cursor = 'text';
    } else {
      canvas.style.cursor = 'crosshair';
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (touchPinch || suppressTouchDraw) return;
    if (e.pointerType === 'touch' && !e.isPrimary) return;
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
    if (state.toolMuted) {
      // Evita traçados acidentais quando um instrumento está aberto
      return;
    }
    e.preventDefault();

    var tool = state.tool;
    var cfg = getStrokeConfig();

    // Sem ferramenta ativa: arrastar a folha move (pan) livremente
    if (!tool) {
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

    if (tool === 'point') {
      var rp = resolverSnap(pt.sx, pt.sy, true);
      commitObject({ type: 'point', x: rp.x, y: rp.y });
      return;
    }

    if (tool === 'polygon') {
      var rpPoly = resolverSnap(pt.sx, pt.sy, true, e.pointerType === 'touch');
      if (!polygonDraft) polygonDraft = [];
      if (polygonDraft.length >= 3) {
        var dClose = G.dist(rpPoly.x, rpPoly.y, polygonDraft[0].x, polygonDraft[0].y);
        if (dClose <= 18 / state.view.zoom) {
          fecharPoligono();
          return;
        }
      }
      polygonDraft.push({ x: rpPoly.x, y: rpPoly.y });
      atualizarBarraInstrumento();
      renderAll();
      return;
    }

    if (tool === 'macro' && macroState) {
      processarCliqueMacro(pt.sx, pt.sy, e.pointerType === 'touch');
      return;
    }

    if (tool === 'text') {
      var rt = resolverSnap(pt.sx, pt.sy, false, e.pointerType === 'touch');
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

    // Toque longo no celular (~420ms parado) sobre ponto ou legenda entra em modo mover!
    if (e.pointerType === 'touch' && (tool === 'segment' || tool === 'point' || tool === 'text' || tool === 'style')) {
      var wlp = s2w(pt.sx, pt.sy);
      var hitLp = G.hitTestObject(wlp.x, wlp.y, state.objects, 16 / state.view.zoom, state.hideAux);
      if (hitLp && (hitLp.type === 'point' || hitLp.type === 'text') && !hitLp.fixed) {
        clearTimeout(longPressTimer);
        longPressOrigin = { sx: pt.sx, sy: pt.sy, pointerId: e.pointerId };
        longPressTimer = setTimeout(function () {
          longPressTimer = null;
          if (!longPressOrigin) return;
          activeStroke = {
            type: 'move',
            pointerId: e.pointerId,
            target: hitLp,
            lastW: wlp,
            moved: false
          };
          try { if (navigator.vibrate) navigator.vibrate(15); } catch (_) {}
          toast('Movendo ' + (hitLp.type === 'text' ? 'legenda' : 'ponto') + '…');
          renderAll();
        }, 420);
      }
    }

    if (tool === 'eraser') {
      var wt = s2w(pt.sx, pt.sy);
      activeStroke = {
        type: 'eraser',
        pointerId: e.pointerId,
        removedAny: false,
        skipIds: {}
      };
      apagarEm(wt.x, wt.y);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }

    if (tool === 'style') {
      var wst = s2w(pt.sx, pt.sy);
      activeStroke = {
        type: 'style',
        pointerId: e.pointerId,
        changedAny: false,
        paintedIds: {}
      };
      aplicarEstiloEm(wst.x, wst.y);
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

    if (longPressTimer && longPressOrigin && e.pointerId === longPressOrigin.pointerId) {
      if (Math.hypot(pt.sx - longPressOrigin.sx, pt.sy - longPressOrigin.sy) > 8) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
        longPressOrigin = null;
      }
    }

    if (panState && e.pointerId === panState.pointerId) {
      state.view.cx = panState.origCx + (pt.sx - panState.startSx);
      state.view.cy = panState.origCy + (pt.sy - panState.startSy);
      renderAll();
      return;
    }

    if (activeStroke && e.pointerId === activeStroke.pointerId) {
      if (e.pointerType === 'mouse' && e.buttons === 0) {
        finalizarCanvasPointer(e);
        return;
      }
      if (activeStroke.type === 'eraser') {
        var we = s2w(pt.sx, pt.sy);
        apagarEm(we.x, we.y);
        return;
      }
      if (activeStroke.type === 'style') {
        var wps = s2w(pt.sx, pt.sy);
        aplicarEstiloEm(wps.x, wps.y);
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
        var r1 = resolverSnap(pt.sx, pt.sy, true, e.pointerType === 'touch');
        activeStroke.preview.x2 = r1.x;
        activeStroke.preview.y2 = r1.y;
        hoverSnap = r1.snap;
        if (activeStroke.type === 'segment') {
          var len = G.dist(activeStroke.preview.x1, activeStroke.preview.y1, r1.x, r1.y);
          var s1 = w2s(activeStroke.preview.x1, activeStroke.preview.y1);
          var s2 = w2s(r1.x, r1.y);
          var midX = (s1.x + s2.x) * 0.5;
          var midY = (s1.y + s2.y) * 0.5;
          var angS = Math.atan2(s2.y - s1.y, s2.x - s1.x);
          var offX = Math.sin(angS) * 20;
          var offY = -Math.cos(angS) * 20;
          if (offY > 0) { offX = -offX; offY = -offY; }
          activeStroke.badge = { sx: midX + offX, sy: midY + offY, text: G.formatCm(len, 1), centered: true };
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
    if (longPressTimer && (!longPressOrigin || e.pointerId === longPressOrigin.pointerId)) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
      longPressOrigin = null;
    }
    touchSnapActive = false;
    lastSnapKey = null;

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
    } else if (a.type === 'style') {
      if (a.changedAny) pushHistory();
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

  // Pan (2 dedos no trackpad) e Zoom suave (pinça no trackpad ou Ctrl/Cmd + rolagem)
  palco.addEventListener('wheel', function (e) {
    e.preventDefault();
    var r = palco.getBoundingClientRect();
    var sx = e.clientX - r.left;
    var sy = e.clientY - r.top;

    // Normaliza deltaMode (0 = px, 1 = linhas, 2 = páginas)
    var scale = e.deltaMode === 1 ? 16 : (e.deltaMode === 2 ? cssH : 1);
    var dx = e.deltaX * scale;
    var dy = e.deltaY * scale;

    if (e.ctrlKey || e.metaKey) {
      // Pinça no trackpad ou Ctrl/Cmd + rodinha: zoom suave centrado no cursor
      var fator = G.clamp(Math.exp(-dy * 0.008), 0.82, 1.22);
      setZoom(state.view.zoom * fator, sx, sy);
    } else {
      // Arraste com 2 dedos no trackpad: PAN da folha
      state.view.cx -= dx;
      state.view.cy -= dy;
      renderAll();
      agendarAutoSave();
    }
  }, { passive: false });

  // Suporte multi-toque no celular/tablet: gesto de pinça (zoom até 500%) + pan com 2 dedos
  function ehToqueDeUI(target) {
    return target && target.closest && target.closest('.mesa-dock, .mesa-acoes-topo, .mesa-ctx-bar, .mesa-desafios-painel, .mesa-modal-fundo, .mesa-ajuda-fundo');
  }

  function iniciarPinchToque(t0, t1) {
    var r = palco.getBoundingClientRect();
    var mSx = (t0.clientX + t1.clientX) * 0.5 - r.left;
    var mSy = (t0.clientY + t1.clientY) * 0.5 - r.top;
    var distIni = Math.max(10, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
    touchPinch = {
      startDist: distIni,
      startZoom: state.view.zoom,
      anchorWx: (mSx - state.view.cx) / state.view.zoom,
      anchorWy: (mSy - state.view.cy) / state.view.zoom
    };
    suppressTouchDraw = true;
    // Cancela eventual traço de 1 dedo que começou milissegundos antes do 2º dedo
    if (activeStroke && activeStroke.type !== 'eraser') {
      activeStroke = null;
    } else if (activeStroke && activeStroke.type === 'eraser') {
      if (activeStroke.removedAny) pushHistory();
      activeStroke = null;
    }
    clearTimeout(longPressTimer);
    longPressTimer = null;
    longPressOrigin = null;
    touchSnapActive = false;
    panState = null;
    hoverSnap = null;
    renderAll();
  }

  palco.addEventListener('touchstart', function (e) {
    if (ehToqueDeUI(e.target)) return;
    if (e.touches && e.touches.length === 2) {
      e.preventDefault();
      iniciarPinchToque(e.touches[0], e.touches[1]);
    }
  }, { passive: false });

  palco.addEventListener('touchmove', function (e) {
    if (!e.touches || e.touches.length !== 2) return;
    if (ehToqueDeUI(e.target)) return;
    e.preventDefault();
    if (!touchPinch) {
      iniciarPinchToque(e.touches[0], e.touches[1]);
      return;
    }
    var t0 = e.touches[0];
    var t1 = e.touches[1];
    var r = palco.getBoundingClientRect();
    var mSx = (t0.clientX + t1.clientX) * 0.5 - r.left;
    var mSy = (t0.clientY + t1.clientY) * 0.5 - r.top;
    var distAtual = Math.max(10, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
    var novoZoom = G.clamp(touchPinch.startZoom * (distAtual / touchPinch.startDist), 0.35, 5);
    state.view.zoom = novoZoom;
    state.view.cx = mSx - touchPinch.anchorWx * novoZoom;
    state.view.cy = mSy - touchPinch.anchorWy * novoZoom;
    atualizarZoomLabel();
    renderAll();
  }, { passive: false });

  function finalizarPinchToque(e) {
    if (touchPinch && (!e.touches || e.touches.length < 2)) {
      touchPinch = null;
      agendarAutoSave();
    }
    if (!e.touches || e.touches.length === 0) {
      suppressTouchDraw = false;
    }
  }

  palco.addEventListener('touchend', finalizarPinchToque, { passive: true });
  palco.addEventListener('touchcancel', finalizarPinchToque, { passive: true });

  // Suporte nativo a pinça no Safari (macOS trackpad; no toque iOS o touchPinch assume)
  var safariGestureZoom = null;
  palco.addEventListener('gesturestart', function (e) {
    if (touchPinch) return;
    e.preventDefault();
    safariGestureZoom = state.view.zoom;
  }, { passive: false });
  palco.addEventListener('gesturechange', function (e) {
    if (touchPinch || safariGestureZoom === null) return;
    e.preventDefault();
    var r = palco.getBoundingClientRect();
    var sx = (typeof e.clientX === 'number' && e.clientX > 0) ? e.clientX - r.left : cssW * 0.5;
    var sy = (typeof e.clientY === 'number' && e.clientY > 0) ? e.clientY - r.top : cssH * 0.5;
    setZoom(safariGestureZoom * e.scale, sx, sy);
  }, { passive: false });
  palco.addEventListener('gestureend', function () {
    safariGestureZoom = null;
  });

  function apagarEm(wx, wy) {
    var tol = 13 / state.view.zoom;
    var candidatos = state.objects;

    if (state.eraserMode === 'trecho' && activeStroke && activeStroke.skipIds) {
      var temSkip = false;
      for (var sid in activeStroke.skipIds) {
        if (Object.prototype.hasOwnProperty.call(activeStroke.skipIds, sid)) {
          var aindaExiste = false;
          var aindaPerto = false;
          for (var si = 0; si < state.objects.length; si++) {
            var so = state.objects[si];
            if (so.id === sid) {
              aindaExiste = true;
              if (G.hitTestObject(wx, wy, [so], tol, state.hideAux)) aindaPerto = true;
              break;
            }
          }
          if (!aindaExiste || !aindaPerto) {
            delete activeStroke.skipIds[sid];
          } else {
            temSkip = true;
          }
        }
      }
      if (temSkip) {
        candidatos = state.objects.filter(function (o) {
          return !activeStroke.skipIds[o.id];
        });
      }
    }

    var hit = G.hitTestObject(wx, wy, candidatos, tol, state.hideAux);
    if (!hit) return;
    var idx = state.objects.indexOf(hit);
    if (idx === -1) return;

    if (state.eraserMode === 'trecho' && G.trimObjectAt) {
      var res = G.trimObjectAt(hit, wx, wy, state.objects, 6 / state.view.zoom, state.hideAux);
      if (res && Array.isArray(res.replace)) {
        state.objects.splice.apply(state.objects, [idx, 1].concat(res.replace));
        if (activeStroke && activeStroke.skipIds) {
          for (var ri = 0; ri < res.replace.length; ri++) {
            var novoObj = res.replace[ri];
            if (novoObj && novoObj.id && G.hitTestObject(wx, wy, [novoObj], tol, state.hideAux)) {
              activeStroke.skipIds[novoObj.id] = true;
            }
          }
        }
        recomputarSnaps();
        if (activeStroke) activeStroke.removedAny = true;
        renderAll();
      }
      return;
    }

    state.objects.splice(idx, 1);
    recomputarSnaps();
    if (activeStroke) activeStroke.removedAny = true;
    renderAll();
  }

  function ehObjetoDeTraco(o) {
    return o && (o.type === 'segment' || o.type === 'line' || o.type === 'ray' || o.type === 'arc' || o.type === 'freehand' || o.type === 'polygon');
  }

  function aplicarEstiloNoObjeto(o, cfg, incluirNaoTraco) {
    if (!o) return { changed: false, layerChanged: false };
    var changed = false;
    var layerChanged = false;
    var ehTraco = ehObjetoDeTraco(o);
    if (!ehTraco && !incluirNaoTraco) return { changed: false, layerChanged: false };

    if (o.color !== state.color) { o.color = state.color; changed = true; }
    if (o.layer !== state.layer) { o.layer = state.layer; changed = true; layerChanged = true; }
    if (ehTraco) {
      if (o.width !== cfg.width) { o.width = cfg.width; changed = true; }
      if (!!o.dash !== !!cfg.dash) { o.dash = !!cfg.dash; changed = true; }
    }
    return { changed: changed, layerChanged: layerChanged };
  }

  function fecharPoligono() {
    if (!polygonDraft || polygonDraft.length < 3) {
      polygonDraft = null;
      atualizarBarraInstrumento();
      renderAll();
      return;
    }
    var pts = polygonDraft.slice();
    polygonDraft = null;
    commitObject({
      type: 'polygon',
      points: pts,
      fillAlpha: 0.16,
      hatch: !!state.polygonHatch
    });
    atualizarBarraInstrumento();
    renderAll();
    toast('Polígono criado!');
  }

  function iniciarMacro(kind) {
    if (global.CMAT_MESA_DESAFIOS && global.CMAT_MESA_DESAFIOS.isChallengeActive && global.CMAT_MESA_DESAFIOS.isChallengeActive()) {
      toast('Construções rápidas desativadas no Modo Desafio.');
      return;
    }
    macroState = { kind: kind, pts: [], line: null };
    state.tool = 'macro';
    state.toolMuted = false;
    atualizarUI();
    renderAll();
  }

  function processarCliqueMacro(sx, sy, isTouch) {
    if (!macroState) return;
    var k = macroState.kind;
    if (k === 'perpendicular' || k === 'paralela') {
      if (!macroState.line) {
        var wl = s2w(sx, sy);
        var hitL = G.hitTestObject(wl.x, wl.y, state.objects, 15 / state.view.zoom, state.hideAux);
        if (hitL && G.isLinear(hitL)) {
          macroState.line = hitL;
          atualizarBarraInstrumento();
        } else {
          toast('Clique em um segmento, semirreta ou reta.');
        }
        return;
      }
      var rpM = resolverSnap(sx, sy, true, isTouch);
      var l = macroState.line;
      var dx = l.x2 - l.x1, dy = l.y2 - l.y1;
      var len = Math.hypot(dx, dy);
      if (len < G.EPS) return;
      var ux = k === 'paralela' ? dx / len : -dy / len;
      var uy = k === 'paralela' ? dy / len : dx / len;
      commitObject({ type: 'line', x1: rpM.x, y1: rpM.y, x2: rpM.x + ux * 120, y2: rpM.y + uy * 120 });
      toast(k === 'paralela' ? 'Reta paralela traçada!' : 'Reta perpendicular traçada!');
      macroState = null;
      state.tool = 'segment';
      atualizarUI();
      return;
    }

    var rp = resolverSnap(sx, sy, true, isTouch);
    macroState.pts.push({ x: rp.x, y: rp.y });
    if (k === 'midpoint' && macroState.pts.length >= 2) {
      var a = macroState.pts[0], b = macroState.pts[1];
      commitObject({ type: 'point', x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5 });
      toast('Ponto médio marcado!');
      macroState = null;
      state.tool = 'segment';
      atualizarUI();
      return;
    }
    if (k === 'mediatriz' && macroState.pts.length >= 2) {
      var p1 = macroState.pts[0], p2 = macroState.pts[1];
      var mx = (p1.x + p2.x) * 0.5, my = (p1.y + p2.y) * 0.5;
      var mdx = p2.x - p1.x, mdy = p2.y - p1.y;
      var ml = Math.hypot(mdx, mdy);
      if (ml > 2) {
        commitObject({ type: 'line', x1: mx, y1: my, x2: mx - (mdy / ml) * 120, y2: my + (mdx / ml) * 120 });
        toast('Mediatriz traçada!');
      }
      macroState = null;
      state.tool = 'segment';
      atualizarUI();
      return;
    }
    if (k === 'bissetriz' && macroState.pts.length >= 3) {
      var pA = macroState.pts[0], pV = macroState.pts[1], pB = macroState.pts[2];
      var d1 = Math.hypot(pA.x - pV.x, pA.y - pV.y);
      var d2 = Math.hypot(pB.x - pV.x, pB.y - pV.y);
      if (d1 > 2 && d2 > 2) {
        var bx = (pA.x - pV.x) / d1 + (pB.x - pV.x) / d2;
        var by = (pA.y - pV.y) / d1 + (pB.y - pV.y) / d2;
        var bl = Math.hypot(bx, by);
        if (bl > 1e-4) {
          commitObject({ type: 'ray', x1: pV.x, y1: pV.y, x2: pV.x + (bx / bl) * 140, y2: pV.y + (by / bl) * 140 });
          toast('Bissetriz traçada!');
        }
      }
      macroState = null;
      state.tool = 'segment';
      atualizarUI();
      return;
    }
    atualizarBarraInstrumento();
  }

  function aplicarEstiloEm(wx, wy) {
    var tol = 13 / state.view.zoom;
    var hit = G.hitTestObject(wx, wy, state.objects, tol, state.hideAux);
    if (!hit) return;
    if (activeStroke && activeStroke.paintedIds && activeStroke.paintedIds[hit.id]) return;

    if (activeStroke && activeStroke.paintedIds && hit.id) {
      activeStroke.paintedIds[hit.id] = true;
    }

    if (state.styleMode === 'measure') {
      if (hit.type === 'segment' || hit.type === 'arc') {
        hit.showMeasure = !hit.showMeasure;
        if (activeStroke) activeStroke.changedAny = true;
        renderAll();
      }
      return;
    }

    if (state.styleMode === 'ticks') {
      if (hit.type === 'segment' || hit.type === 'arc') {
        hit.ticks = ((hit.ticks || 0) + 1) % 4;
        if (activeStroke) activeStroke.changedAny = true;
        renderAll();
      }
      return;
    }

    var cfg = getStrokeConfig();
    var r = aplicarEstiloNoObjeto(hit, cfg, true);
    if (r.changed) {
      if (r.layerChanged) recomputarSnaps();
      if (activeStroke) activeStroke.changedAny = true;
      renderAll();
    }
  }

  function aplicarEstiloATodos() {
    var cfg = getStrokeConfig();
    var alterados = 0;
    var mudouCamada = false;
    for (var i = 0; i < state.objects.length; i++) {
      var o = state.objects[i];
      if (state.hideAux && o.layer === 'aux') continue;
      if (!ehObjetoDeTraco(o)) continue;
      var r = aplicarEstiloNoObjeto(o, cfg, false);
      if (r.changed) {
        alterados++;
        if (r.layerChanged) mudouCamada = true;
      }
    }
    if (alterados > 0) {
      if (mudouCamada) recomputarSnaps();
      pushHistory();
      renderAll();
      toast(alterados === 1 ? '1 traço atualizado • Ctrl+Z desfaz' : alterados + ' traços atualizados • Ctrl+Z desfaz');
    } else {
      toast('Nenhum traço visível precisou ser alterado.');
    }
  }

  /* ---------------- Barra contextual do instrumento ativo ---------------- */
  function atualizarBarraInstrumento() {
    var bar = document.getElementById('mesa-ctx-bar');
    if (!bar || !instCtrl) return;

    var act = instCtrl.active;
    var btnR = document.getElementById('mesa-inst-ruler');
    var btnSq = document.getElementById('mesa-inst-setsquare');
    var btnC = document.getElementById('mesa-inst-compass');
    var btnP = document.getElementById('mesa-inst-protractor');
    if (btnR) { btnR.classList.toggle('ativo', instCtrl.ruler.visible); btnR.setAttribute('aria-pressed', instCtrl.ruler.visible ? 'true' : 'false'); }
    if (btnSq) { btnSq.classList.toggle('ativo', instCtrl.setSquare.visible); btnSq.setAttribute('aria-pressed', instCtrl.setSquare.visible ? 'true' : 'false'); }
    if (btnC) { btnC.classList.toggle('ativo', instCtrl.compass.visible); btnC.setAttribute('aria-pressed', instCtrl.compass.visible ? 'true' : 'false'); }
    if (btnP) { btnP.classList.toggle('ativo', instCtrl.protractor.visible); btnP.setAttribute('aria-pressed', instCtrl.protractor.visible ? 'true' : 'false'); }

    // Se a Borracha foi selecionada intencionalmente, prioriza a escolha "Item inteiro" / "Apagar trecho"
    if (state.tool === 'eraser' && !state.toolMuted) {
      bar.hidden = false;
      bar.innerHTML =
        '<span class="mesa-ctx-tag">Borracha</span>' +
        '<button type="button" class="mesa-ctx-btn' + (state.eraserMode === 'inteiro' ? ' ativo' : '') + '" data-ctx="eraser-inteiro" title="Apagar o objeto inteiro">Item inteiro</button>' +
        '<button type="button" class="mesa-ctx-btn' + (state.eraserMode === 'trecho' ? ' ativo' : '') + '" data-ctx="eraser-trecho" title="Apagar apenas o trecho entre duas interseções ou pontos">Apagar trecho</button>';
      return;
    }

    // No celular, Texto (T) abre barra contextual com Texto (digitado) e Lápis (mão livre)
    var ehMobile = !!(mqMobile && mqMobile.matches);
    if (ehMobile && (state.tool === 'text' || state.tool === 'pencil') && !state.toolMuted) {
      bar.hidden = false;
      bar.innerHTML =
        '<span class="mesa-ctx-tag">Anotação</span>' +
        '<button type="button" class="mesa-ctx-btn' + (state.tool === 'text' ? ' ativo' : '') + '" data-ctx="note-text" title="Inserir legenda digitada">T Texto</button>' +
        '<button type="button" class="mesa-ctx-btn' + (state.tool === 'pencil' ? ' ativo' : '') + '" data-ctx="note-pencil" title="Escrever ou rabiscar à mão livre">✎ Lápis</button>';
      return;
    }

    // Atualiza indicador no botão unificado mobile (Compasso + outros)
    var comboBtn = document.getElementById('mesa-inst-combo');
    var comboDot = document.getElementById('mesa-inst-combo-dot');
    if (comboBtn) {
      var anyVis = instCtrl.ruler.visible || instCtrl.compass.visible || instCtrl.protractor.visible || instCtrl.setSquare.visible;
      var otherVis = instCtrl.ruler.visible || instCtrl.protractor.visible || instCtrl.setSquare.visible;
      comboBtn.classList.toggle('ativo', anyVis);
      comboBtn.setAttribute('aria-pressed', anyVis ? 'true' : 'false');
      if (comboDot) comboDot.hidden = !otherVis;
    }
    var pickBtns = document.querySelectorAll('[data-inst-pick]');
    for (var pk = 0; pk < pickBtns.length; pk++) {
      var pkNome = pickBtns[pk].getAttribute('data-inst-pick');
      pickBtns[pk].classList.toggle('ativo', !!(instCtrl[pkNome] && instCtrl[pkNome].visible));
    }

    // Se Polígono está ativo, exibe barra contextual com Hachura + Fechar
    if (state.tool === 'polygon' && !state.toolMuted) {
      var nPts = polygonDraft ? polygonDraft.length : 0;
      bar.hidden = false;
      bar.innerHTML =
        '<span class="mesa-ctx-tag">Polígono</span>' +
        '<span style="font-size:0.76rem;font-weight:700;padding:0 0.25rem;white-space:nowrap;">' + nPts + ' vértice(s)</span>' +
        '<button type="button" class="mesa-ctx-btn' + (state.polygonHatch ? ' ativo' : '') + '" data-ctx="poly-hatch" title="Preencher com linhas diagonais (hachura)">Hachura</button>' +
        (nPts >= 3 ? '<button type="button" class="mesa-ctx-btn destaque" data-ctx="poly-close">Fechar</button>' : '') +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="poly-cancel">Cancelar</button>';
      return;
    }

    // Se Construção rápida (Professor) está ativa
    if (state.tool === 'macro' && macroState) {
      var mTxt = '';
      if (macroState.kind === 'midpoint') mTxt = (macroState.pts.length + 1) + '/2: Clique no ' + (macroState.pts.length + 1) + 'º ponto';
      else if (macroState.kind === 'mediatriz') mTxt = (macroState.pts.length + 1) + '/2: Clique no ' + (macroState.pts.length + 1) + 'º ponto';
      else if (macroState.kind === 'bissetriz') mTxt = macroState.pts.length === 0 ? '1/3: Ponto do lado A' : (macroState.pts.length === 1 ? '2/3: Vértice V' : '3/3: Ponto do lado B');
      else mTxt = macroState.line ? '2/2: Clique no ponto' : '1/2: Clique em uma reta/segmento';
      bar.hidden = false;
      bar.innerHTML =
        '<span class="mesa-ctx-tag">Aula</span>' +
        '<span style="font-size:0.76rem;font-weight:700;padding:0 0.25rem;white-space:nowrap;">' + mTxt + '</span>' +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="macro-cancel">Cancelar</button>';
      return;
    }

    // Se o Pincel de estilo está ativo, exibe resumo + modos (Pintar / Medida / Marcas) + ação em lote
    if (state.tool === 'style' && !state.toolMuted) {
      var tracoNome = { fino: 'Fino', medio: 'Médio', forte: 'Forte', tracejado: 'Tracejado' }[state.strokePreset] || 'Médio';
      var camadaNome = state.layer === 'aux' ? 'Auxiliar' : 'Final';
      bar.hidden = false;
      bar.innerHTML =
        '<span class="mesa-ctx-tag">Estilo</span>' +
        '<button type="button" class="mesa-ctx-btn' + (state.styleMode === 'paint' ? ' ativo' : '') + '" data-ctx="style-mode-paint" title="Aplicar cor, traço e camada">' +
          '<span style="width:9px;height:9px;border-radius:999px;background:' + state.color + ';border:1px solid rgba(255,255,255,0.6);display:inline-block;margin-right:3px;"></span>' +
          tracoNome + ' • ' + camadaNome +
        '</button>' +
        '<button type="button" class="mesa-ctx-btn' + (state.styleMode === 'measure' ? ' ativo' : '') + '" data-ctx="style-mode-measure" title="Clique em segmentos/arcos para fixar ou ocultar a medida">Medida</button>' +
        '<button type="button" class="mesa-ctx-btn' + (state.styleMode === 'ticks' ? ' ativo' : '') + '" data-ctx="style-mode-ticks" title="Clique em segmentos/arcos para alternar marcas de congruência (| / || / |||)">| ||</button>' +
        '<button type="button" class="mesa-ctx-btn destaque" data-ctx="style-all" title="Aplicar estilo atual a todos os traços visíveis">Todos</button>' +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="style-done" title="Sair do pincel de estilo">Concluir</button>';
      return;
    }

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
    } else if (act === 'setSquare') {
      var degSq = Math.round(G.radToDeg(G.normAngle(instCtrl.setSquare.angle)));
      if (degSq > 180) degSq -= 360;
      html =
        '<span class="mesa-ctx-tag">Esquadro</span>' +
        '<button type="button" class="mesa-ctx-btn' + (instCtrl.setSquare.mode === '45' ? ' ativo' : '') + '" data-ctx="sq-45" title="Esquadro 45°–45°–90°">45°</button>' +
        '<button type="button" class="mesa-ctx-btn' + (instCtrl.setSquare.mode === '3060' ? ' ativo' : '') + '" data-ctx="sq-3060" title="Esquadro 30°–60°–90°">30°–60°</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="sq-minus" title="Diminuir">−</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="sq-plus" title="Aumentar">+</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="sq-flip" title="Espelhar lado">⇄</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="sq-zero" title="Alinhar em 0°">' + degSq + '° → 0°</button>' +
        '<button type="button" class="mesa-ctx-btn fechar" data-ctx="hide" title="Ocultar esquadro">✕</button>';
    } else if (act === 'compass') {
      var cmTxt = G.formatCm(instCtrl.compass.radiusPx, 1);
      html =
        '<span class="mesa-ctx-tag">Compasso</span>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="compass-radius" title="Digitar raio exato em cm">r = ' + cmTxt + '</button>' +
        '<button type="button" class="mesa-ctx-btn' + (instCtrl.compass.lockedRadius ? ' ativo' : '') + '" data-ctx="compass-lock" title="' + (instCtrl.compass.lockedRadius ? 'Abertura travada (clique para liberar)' : 'Travar abertura para transportar medida') + '" aria-label="' + (instCtrl.compass.lockedRadius ? 'Abertura travada' : 'Abertura livre') + '">' + (instCtrl.compass.lockedRadius ? '🔒' : '🔓') + '</button>' +
        '<button type="button" class="mesa-ctx-btn" data-ctx="compass-flip" title="Inverter lado da haste" aria-label="Inverter lado da haste">⇄</button>' +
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
    var ehMob = !!(mqMobile && mqMobile.matches);
    for (var i = 0; i < toolBtns.length; i++) {
      var tName = toolBtns[i].getAttribute('data-tool');
      var ehAtiva = !state.toolMuted && (tName === state.tool || (ehMob && tName === 'text' && state.tool === 'pencil'));
      toolBtns[i].classList.toggle('ativo', ehAtiva);
      toolBtns[i].classList.toggle('mutada', state.toolMuted);
      toolBtns[i].setAttribute('aria-pressed', ehAtiva ? 'true' : 'false');
    }

    // Esconde construções rápidas do Professor enquanto um Desafio avaliado está ativo
    var macrosWrap = document.getElementById('mesa-menu-macros');
    if (macrosWrap) {
      var emDesafio = global.CMAT_MESA_DESAFIOS && global.CMAT_MESA_DESAFIOS.isChallengeActive && global.CMAT_MESA_DESAFIOS.isChallengeActive();
      macrosWrap.style.display = emDesafio ? 'none' : '';
    }

    var shell = document.getElementById('mesa-shell');
    var topbarRow = document.getElementById('mesa-topbar-row');
    var acoesTopo = document.getElementById('mesa-acoes-topo');
    var menuWrap = document.getElementById('mesa-menu-wrap');
    var btnAjuda = document.getElementById('mesa-btn-ajuda');
    var palcoEl = document.getElementById('mesa-palco');
    var acoesFlutuante = state.layout === 'lateral' || ehMob;
    if (shell) shell.classList.toggle('layout-lateral', state.layout === 'lateral');
    if (acoesTopo && topbarRow && palcoEl) {
      if (acoesFlutuante) {
        if (acoesTopo.parentNode !== palcoEl) palcoEl.appendChild(acoesTopo);
        acoesTopo.classList.add('flutuante');
      } else {
        if (acoesTopo.parentNode !== topbarRow) topbarRow.appendChild(acoesTopo);
        acoesTopo.classList.remove('flutuante');
      }
    }
    // No celular em modo barra horizontal, encaixa os 3 pontinhos (⋮) no fim da barra principal
    if (menuWrap && topbarRow && acoesTopo) {
      if (ehMob && state.layout !== 'lateral') {
        if (menuWrap.parentNode !== topbarRow) topbarRow.appendChild(menuWrap);
      } else {
        if (menuWrap.parentNode !== acoesTopo) {
          acoesTopo.insertBefore(menuWrap, btnAjuda || null);
        }
      }
    }
    var btnLayout = document.getElementById('mesa-btn-layout');
    if (btnLayout) {
      btnLayout.classList.toggle('ativo', state.layout === 'lateral');
      btnLayout.title = state.layout === 'lateral' ? 'Mover barra para o topo' : 'Mover barra para a lateral esquerda';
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
      btnSnapGrid.setAttribute('aria-pressed', state.snapGrid ? 'true' : 'false');
      btnSnapGrid.disabled = state.paper === 'branco';
    }

    var btnCamada = document.getElementById('mesa-btn-camada');
    if (btnCamada) {
      btnCamada.textContent = state.layer === 'aux' ? 'Auxiliar' : 'Final';
      btnCamada.classList.toggle('aux', state.layer === 'aux');
      btnCamada.title = state.layer === 'aux'
        ? 'Novos traços vão para a camada Auxiliar (clique para Final)'
        : 'Novos traços vão para a camada Final (clique para Auxiliar)';
    }

    var btnVisAux = document.getElementById('mesa-btn-vis-aux');
    var icoOlho = state.hideAux
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
    if (btnVisAux) {
      if (state.hideAux) {
        btnVisAux.innerHTML = icoOlho;
        btnVisAux.title = 'Traços auxiliares: Ocultos (clique para mostrar)';
        btnVisAux.setAttribute('aria-label', 'Traços auxiliares ocultos');
        btnVisAux.classList.add('oculto');
        btnVisAux.classList.remove('suave');
      } else if (state.fadeAux) {
        btnVisAux.innerHTML = icoOlho;
        btnVisAux.title = 'Traços auxiliares: Suaves (clique para ocultar)';
        btnVisAux.setAttribute('aria-label', 'Traços auxiliares suaves');
        btnVisAux.classList.remove('oculto');
        btnVisAux.classList.add('suave');
      } else {
        btnVisAux.innerHTML = icoOlho;
        btnVisAux.title = 'Traços auxiliares: Visíveis (clique para suavizar)';
        btnVisAux.setAttribute('aria-label', 'Traços auxiliares visíveis');
        btnVisAux.classList.remove('oculto');
        btnVisAux.classList.remove('suave');
      }
    }

    // Sincroniza a cor ativa nos ícones das ferramentas de traço (feedback sutil da tinta)
    var inkTools = ['point', 'segment', 'ray', 'line', 'pencil', 'text', 'style'];
    for (var ti = 0; ti < inkTools.length; ti++) {
      var btnInk = document.querySelector('[data-tool="' + inkTools[ti] + '"] svg');
      if (btnInk) btnInk.style.color = state.color;
    }

    // Sincroniza o botão compacto e o popover de estilo/lápis (celular e tablet retrato)
    var estiloDot = document.getElementById('mesa-estilo-dot');
    if (estiloDot) estiloDot.style.background = state.color;
    var btnEstilo = document.getElementById('mesa-btn-estilo');
    if (btnEstilo) {
      btnEstilo.classList.toggle('ativo', state.tool === 'style' && !state.toolMuted);
    }
    var popStyle = document.getElementById('mesa-pop-style');
    if (popStyle) {
      popStyle.classList.toggle('ativo', state.tool === 'style' && !state.toolMuted);
      var popStyleSvg = popStyle.querySelector('svg');
      if (popStyleSvg) popStyleSvg.style.color = state.color;
    }
    var popTraco = document.getElementById('mesa-pop-traco');
    if (popTraco) popTraco.value = state.strokePreset;
    var popCamada = document.getElementById('mesa-pop-camada');
    if (popCamada) {
      popCamada.textContent = state.layer === 'aux' ? 'Auxiliar' : 'Final';
      popCamada.classList.toggle('aux', state.layer === 'aux');
    }
    var popOlho = document.getElementById('mesa-pop-olho');
    if (popOlho) {
      var lblOlho = state.hideAux ? 'Ocultos' : (state.fadeAux ? 'Suaves' : 'Visíveis');
      popOlho.innerHTML = icoOlho + '<span>' + lblOlho + '</span>';
      popOlho.classList.toggle('oculto', !!state.hideAux);
      popOlho.classList.toggle('suave', !!state.fadeAux && !state.hideAux);
    }

    var dica = document.getElementById('mesa-status-dica');
    if (dica) {
      dica.textContent = state.toolMuted
        ? 'Modo instrumento ativo — clique em uma ferramenta para traçar livremente'
        : (!state.tool
          ? 'Nenhuma ferramenta selecionada — arraste a folha para mover ou escolha uma ferramenta acima'
          : (DICAS_FERRAMENTA[state.tool] || ''));
    }

    atualizarZoomLabel();
    atualizarCursor();
    atualizarBarraInstrumento();
  }

  /* ---------------- Inicialização & Eventos de UI ---------------- */
  function aplicarLayout(novoLayout) {
    state.layout = novoLayout === 'lateral' ? 'lateral' : 'topo';
    try { global.localStorage.setItem(LAYOUT_KEY, state.layout); } catch (_) {}
    atualizarUI();
    // Redimensiona a folha após o reflow CSS da barra
    setTimeout(function () { resizeCanvas(false); }, 30);
  }

  function bindUI() {
    var btnLayout = document.getElementById('mesa-btn-layout');
    if (btnLayout) {
      btnLayout.addEventListener('click', function () {
        aplicarLayout(state.layout === 'lateral' ? 'topo' : 'lateral');
      });
    }

    if (mqMobile) {
      var onMqChange = function () { atualizarUI(); };
      if (mqMobile.addEventListener) mqMobile.addEventListener('change', onMqChange);
      else if (mqMobile.addListener) mqMobile.addListener(onMqChange);
    }

    var toolBtns = document.querySelectorAll('[data-tool]');
    for (var i = 0; i < toolBtns.length; i++) {
      toolBtns[i].addEventListener('click', function () {
        var clicked = this.getAttribute('data-tool');
        var ehMobC = !!(mqMobile && mqMobile.matches);
        var jaAtiva = !state.toolMuted && (state.tool === clicked || (ehMobC && clicked === 'text' && state.tool === 'pencil'));
        if (jaAtiva) {
          state.tool = null;
          state.toolMuted = false;
          polygonDraft = null;
          macroState = null;
          hoverSnap = null;
          renderAll();
        } else {
          state.tool = clicked;
          state.toolMuted = false;
        }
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

    // Instrumentos (ao ativar, esmaece ferramentas de traço para evitar rabiscos acidentais)
    function alternarInstrumento(nome) {
      var antesVis = instCtrl[nome].visible;
      instCtrl.toggle(nome);
      var depoisVis = instCtrl[nome].visible;
      if (depoisVis && (!antesVis || instCtrl.active === nome)) {
        state.toolMuted = true;
      } else if (!instCtrl.active) {
        state.toolMuted = false;
      }
      atualizarUI();
    }
    document.getElementById('mesa-inst-ruler').addEventListener('click', function () {
      alternarInstrumento('ruler');
    });
    var btnSqEl = document.getElementById('mesa-inst-setsquare');
    if (btnSqEl) {
      btnSqEl.addEventListener('click', function () {
        alternarInstrumento('setSquare');
      });
    }
    document.getElementById('mesa-inst-compass').addEventListener('click', function () {
      alternarInstrumento('compass');
    });
    document.getElementById('mesa-inst-protractor').addEventListener('click', function () {
      alternarInstrumento('protractor');
    });

    // Ações da barra contextual
    document.getElementById('mesa-ctx-bar').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ctx]');
      if (!btn) return;
      var act = btn.getAttribute('data-ctx');
      if (act === 'hide') {
        instCtrl.setVisible(instCtrl.active, false);
        if (!instCtrl.active) { state.toolMuted = false; atualizarUI(); }
      }
      else if (act === 'eraser-inteiro') {
        state.eraserMode = 'inteiro';
        atualizarUI();
        toast('Borracha: apaga o item inteiro');
      } else if (act === 'eraser-trecho') {
        state.eraserMode = 'trecho';
        atualizarUI();
        toast('Borracha: apara o trecho entre interseções');
      } else if (act === 'style-all') {
        aplicarEstiloATodos();
      } else if (act === 'style-done') {
        state.tool = 'segment';
        atualizarUI();
      } else if (act === 'style-mode-paint') {
        state.styleMode = 'paint';
        atualizarUI();
      } else if (act === 'style-mode-measure') {
        state.styleMode = 'measure';
        atualizarUI();
        toast('Clique em segmentos ou arcos para fixar/ocultar a medida');
      } else if (act === 'style-mode-ticks') {
        state.styleMode = 'ticks';
        atualizarUI();
        toast('Clique em segmentos ou arcos para alternar marcas | / || / |||');
      } else if (act === 'poly-hatch') {
        state.polygonHatch = !state.polygonHatch;
        atualizarBarraInstrumento();
      } else if (act === 'poly-close') {
        fecharPoligono();
      } else if (act === 'poly-cancel') {
        polygonDraft = null;
        state.tool = 'segment';
        atualizarUI();
        renderAll();
      } else if (act === 'macro-cancel') {
        macroState = null;
        state.tool = 'segment';
        atualizarUI();
        renderAll();
      } else if (act === 'note-text') {
        state.tool = 'text';
        state.toolMuted = false;
        atualizarUI();
      } else if (act === 'note-pencil') {
        state.tool = 'pencil';
        state.toolMuted = false;
        atualizarUI();
      }
      else if (act === 'ruler-minus') instCtrl.rulerChangeLength(-1);
      else if (act === 'ruler-plus') instCtrl.rulerChangeLength(1);
      else if (act === 'ruler-zero') instCtrl.rulerResetAngle();
      else if (act === 'sq-45') instCtrl.setSquareSetMode('45');
      else if (act === 'sq-3060') instCtrl.setSquareSetMode('3060');
      else if (act === 'sq-minus') instCtrl.setSquareChangeSize(-1);
      else if (act === 'sq-plus') instCtrl.setSquareChangeSize(1);
      else if (act === 'sq-flip') instCtrl.setSquareFlip();
      else if (act === 'sq-zero') instCtrl.setSquareResetAngle();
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

    // Dock inferior esquerda + Desfazer/Refazer na toolbar
    document.getElementById('mesa-undo').addEventListener('click', undo);
    document.getElementById('mesa-redo').addEventListener('click', redo);
    var buTop = document.getElementById('mesa-undo-top');
    if (buTop) buTop.addEventListener('click', undo);
    var brTop = document.getElementById('mesa-redo-top');
    if (brTop) brTop.addEventListener('click', redo);
    document.getElementById('mesa-zoom-out').addEventListener('click', function () { setZoom(state.view.zoom / 1.15); });
    document.getElementById('mesa-zoom-in').addEventListener('click', function () { setZoom(state.view.zoom * 1.15); });
    document.getElementById('mesa-zoom-reset').addEventListener('click', resetView);
    var btnFit = document.getElementById('mesa-zoom-fit');
    if (btnFit) btnFit.addEventListener('click', fitView);

    // Botão unificado de instrumentos no celular (1 toque abre/fecha a barra horizontal com os 4)
    var instCombo = document.getElementById('mesa-inst-combo');
    var instPop = document.getElementById('mesa-inst-pop');
    function fecharInstPop() {
      if (instPop) instPop.hidden = true;
      if (instCombo) instCombo.setAttribute('aria-expanded', 'false');
    }
    if (instCombo && instPop) {
      instCombo.addEventListener('click', function (e) {
        e.stopPropagation();
        var abrir = instPop.hidden;
        if (abrir) fecharEstiloPop();
        instPop.hidden = !abrir;
        instCombo.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      });
      instPop.addEventListener('click', function (e) {
        var btnP = e.target.closest('[data-inst-pick]');
        if (!btnP) return;
        alternarInstrumento(btnP.getAttribute('data-inst-pick'));
        fecharInstPop();
      });
      document.addEventListener('click', function (e) {
        if (!instPop.hidden && !instPop.contains(e.target) && !instCombo.contains(e.target)) {
          fecharInstPop();
        }
      });
    }

    // Duplo clique: edita legenda de Texto OU fixa/oculta medida de segmento/arco
    canvas.addEventListener('dblclick', function (e) {
      var pt = clientToCanvas(e);
      var w = s2w(pt.sx, pt.sy);
      var hit = G.hitTestObject(w.x, w.y, state.objects, 14 / state.view.zoom, state.hideAux);
      if (!hit) return;
      if (hit.type === 'text') {
        abrirModal('Editar legenda', 'Altere o texto da legenda:', {
          input: true, value: hit.text || '', okLabel: 'Salvar'
        }, function (val) {
          var limpo = String(val || '').trim();
          if (limpo && limpo !== hit.text) {
            hit.text = limpo;
            pushHistory();
            renderAll();
          }
        });
      } else if (hit.type === 'segment' || hit.type === 'arc') {
        hit.showMeasure = !hit.showMeasure;
        pushHistory();
        renderAll();
        toast(hit.showMeasure ? 'Medida fixada' : 'Medida oculta');
      }
    });

    // Botões de SVG, Impressão A4, Replay, Polígono e Macros do menu ⋮
    var btnSvg = document.getElementById('mesa-btn-svg');
    if (btnSvg) btnSvg.addEventListener('click', function () { fecharMenuArq(); exportarSVG(); });
    var btnPrint = document.getElementById('mesa-btn-print');
    if (btnPrint) btnPrint.addEventListener('click', function () { fecharMenuArq(); imprimirFolha(); });
    var btnReplay = document.getElementById('mesa-btn-replay');
    if (btnReplay) btnReplay.addEventListener('click', function () { fecharMenuArq(); iniciarReplay(); });
    var btnMenuPoly = document.getElementById('mesa-btn-menu-poly');
    if (btnMenuPoly) {
      btnMenuPoly.addEventListener('click', function () {
        fecharMenuArq();
        polygonDraft = [];
        state.tool = 'polygon';
        state.toolMuted = false;
        atualizarUI();
      });
    }
    var macroBtns = document.querySelectorAll('[data-macro]');
    for (var mi = 0; mi < macroBtns.length; mi++) {
      macroBtns[mi].addEventListener('click', function () {
        fecharMenuArq();
        iniciarMacro(this.getAttribute('data-macro'));
      });
    }

    // Controles do player de Replay
    var replayBar = document.getElementById('mesa-replay-bar');
    if (replayBar) {
      replayBar.addEventListener('click', function (e) {
        var b = e.target.closest('[data-replay]');
        if (!b || !replayState) return;
        var ra = b.getAttribute('data-replay');
        if (ra === 'first') aplicarPassoReplay(0);
        else if (ra === 'prev') aplicarPassoReplay(replayState.idx - 1);
        else if (ra === 'next') aplicarPassoReplay(replayState.idx + 1);
        else if (ra === 'close') fecharReplay();
        else if (ra === 'play') {
          if (replayState.timer) {
            clearInterval(replayState.timer);
            replayState.timer = null;
          } else {
            if (replayState.idx >= hist.length - 1) aplicarPassoReplay(0);
            replayState.timer = setInterval(function () {
              if (!replayState) return;
              if (replayState.idx >= hist.length - 1) {
                clearInterval(replayState.timer);
                replayState.timer = null;
                atualizarReplayUI();
                return;
              }
              aplicarPassoReplay(replayState.idx + 1);
            }, 900);
          }
          atualizarReplayUI();
        }
      });
    }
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

    // Menu suspenso de arquivo (⋮) no canto superior direito
    var btnArq = document.getElementById('mesa-btn-arquivo');
    var menuArq = document.getElementById('mesa-menu-arquivo');
    var btnEstiloPop = document.getElementById('mesa-btn-estilo');
    var estiloPop = document.getElementById('mesa-estilo-pop');

    function fecharEstiloPop() {
      if (estiloPop) estiloPop.hidden = true;
      if (btnEstiloPop) btnEstiloPop.setAttribute('aria-expanded', 'false');
    }

    function fecharMenuArq() {
      if (menuArq) menuArq.hidden = true;
      if (btnArq) {
        btnArq.setAttribute('aria-expanded', 'false');
        btnArq.classList.remove('ativo');
      }
      fecharEstiloPop();
    }
    if (btnArq && menuArq) {
      btnArq.addEventListener('click', function (e) {
        e.stopPropagation();
        fecharEstiloPop();
        var abrir = menuArq.hidden;
        menuArq.hidden = !abrir;
        btnArq.setAttribute('aria-expanded', abrir ? 'true' : 'false');
        btnArq.classList.toggle('ativo', abrir);
      });
      document.addEventListener('click', function (e) {
        if (!menuArq.hidden && !menuArq.contains(e.target) && e.target !== btnArq) {
          fecharMenuArq();
        }
      });
    }

    // Popover compacto de estilo e lápis (celular)
    if (btnEstiloPop && estiloPop) {
      btnEstiloPop.addEventListener('click', function (e) {
        e.stopPropagation();
        if (menuArq) menuArq.hidden = true;
        if (btnArq) {
          btnArq.setAttribute('aria-expanded', 'false');
          btnArq.classList.remove('ativo');
        }
        var abrir = estiloPop.hidden;
        estiloPop.hidden = !abrir;
        btnEstiloPop.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) {
        if (!estiloPop.hidden && !estiloPop.contains(e.target) && !btnEstiloPop.contains(e.target)) {
          fecharEstiloPop();
        }
      });
      var elPopTraco = document.getElementById('mesa-pop-traco');
      if (elPopTraco) {
        elPopTraco.addEventListener('change', function () {
          state.strokePreset = this.value;
          var cfg = getStrokeConfig();
          if (cfg.layerAuto) state.layer = cfg.layerAuto;
          atualizarUI();
        });
      }
      var elPopCamada = document.getElementById('mesa-pop-camada');
      if (elPopCamada) {
        elPopCamada.addEventListener('click', function () {
          document.getElementById('mesa-btn-camada').click();
        });
      }
      var elPopOlho = document.getElementById('mesa-pop-olho');
      if (elPopOlho) {
        elPopOlho.addEventListener('click', function () {
          document.getElementById('mesa-btn-vis-aux').click();
        });
      }
      var elPopStyle = document.getElementById('mesa-pop-style');
      if (elPopStyle) {
        elPopStyle.addEventListener('click', function () {
          state.tool = 'style';
          state.toolMuted = false;
          fecharEstiloPop();
          atualizarUI();
        });
      }
      var elPopStyleAll = document.getElementById('mesa-pop-style-all');
      if (elPopStyleAll) {
        elPopStyleAll.addEventListener('click', function () {
          aplicarEstiloATodos();
          fecharEstiloPop();
        });
      }
    }

    // Ações de arquivo
    document.getElementById('mesa-btn-salvar').addEventListener('click', function () {
      fecharMenuArq();
      baixarJSON();
    });
    document.getElementById('mesa-btn-abrir').addEventListener('click', function () {
      fecharMenuArq();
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
    document.getElementById('mesa-btn-png').addEventListener('click', function () {
      fecharMenuArq();
      exportarPNG();
    });
    document.getElementById('mesa-btn-limpar').addEventListener('click', function () {
      fecharMenuArq();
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
      if (k === 'v') { state.tool = 'select'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'p') { state.tool = 'pencil'; state.toolMuted = false; atualizarUI(); }
      else if (k === 's') { state.tool = 'segment'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'l') { state.tool = 'line'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'd') { state.tool = 'point'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'e') { state.tool = 'eraser'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'b') { state.tool = 'style'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'g') { polygonDraft = []; state.tool = 'polygon'; state.toolMuted = false; atualizarUI(); }
      else if (k === 'r') { instCtrl.toggle('ruler'); state.toolMuted = !!instCtrl.active; atualizarUI(); }
      else if (k === 'q') { instCtrl.toggle('setSquare'); state.toolMuted = !!instCtrl.active; atualizarUI(); }
      else if (k === 'c') { instCtrl.toggle('compass'); state.toolMuted = !!instCtrl.active; atualizarUI(); }
      else if (k === 't') { instCtrl.toggle('protractor'); state.toolMuted = !!instCtrl.active; atualizarUI(); }
      else if (k === 'escape') {
        fecharMenuArq();
        fecharModal();
        fecharAjuda();
        if (replayState) fecharReplay();
        if (polygonDraft || macroState || state.tool === 'eraser' || state.tool === 'style' || state.tool === 'polygon' || state.tool === 'macro') {
          polygonDraft = null;
          macroState = null;
          state.tool = 'segment';
          atualizarUI();
          renderAll();
        }
      }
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

    try {
      var lay = global.localStorage.getItem(LAYOUT_KEY);
      if (lay === 'lateral' || lay === 'topo') state.layout = lay;
    } catch (_) {}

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
