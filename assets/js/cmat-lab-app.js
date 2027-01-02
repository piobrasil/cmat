/* =========================================================================
   CMAT — Lab Gráfico CMAT (Controlador Principal da Aplicação)
   100% offline • Padrão IIFE (funciona em file://, HTTP e PWA)
   ========================================================================= */
(function (global) {
  'use strict';

  var P = global.CMAT_LAB_PARSER;
  var G = global.CMAT_LAB_GEOM;
  var CAS = global.CMAT_LAB_CAS;
  var L3D = global.CMAT_LAB_3D;
  var Viewport = global.CMAT_LAB_VIEWPORT;
  var PRESETS = global.CMAT_LAB_PRESETS || [];
  var CALC = global.CMAT_LAB_CALC;
  var CAS_UI = global.CMAT_LAB_CAS_UI;
  var POLY_BUILDER = global.CMAT_LAB_POLYBUILDER;
  var IO = global.CMAT_LAB_IO;
  var TOUCH = global.CMAT_LAB_TOUCH;

  var STORAGE_KEY = 'cmat_lab_grafico_v1';
  var PALETTE = ['#2563eb', '#dc2626', '#059669', '#7c3aed', '#ea580c', '#0891b2', '#be185d', '#334155'];
  var MAX_HIST = 60;

  var TOOL_HINTS = {
    move: 'Arraste o fundo para mover • Arraste pontos para editar • Clique numa curva para raízes, extremos e interseções',
    point: 'Clique no plano para criar um ponto livre (com imã opcional na grade)',
    intersection: 'Clique em dois objetos (retas, segmentos ou círculos) para marcar as interseções reais',
    segment: 'Clique em dois pontos (ou no vazio) para criar um segmento',
    line: 'Clique em dois pontos para criar uma reta infinita com equação reduzida',
    ray: 'Clique na origem e depois num segundo ponto para criar uma semirreta',
    polygon: 'Clique nos vértices e depois clique novamente no 1º vértice para fechar o polígono',
    circle: 'Clique no centro e depois em um ponto da borda para criar a circunferência',
    midpoint: 'Clique em dois pontos para criar o ponto médio dependente',
    parallel: 'Clique primeiro em uma reta/segmento de referência, depois em um ponto',
    perpendicular: 'Clique primeiro em uma reta/segmento de referência, depois em um ponto',
    perp_bisector: 'Clique em dois pontos para traçar a mediatriz',
    angle_bisector: 'Clique em 3 pontos: lado 1, vértice e lado 2',
    angle: 'Clique em 3 pontos: lado 1, vértice e lado 2 para medir o ângulo interno',
    measure: 'Clique em um segmento, polígono ou círculo para fixar a medida no plano',
    reflect_line: 'Reflexão em reta: clique no objeto (ponto/segmento/polígono/círculo), depois numa reta',
    reflect_point: 'Simetria em ponto: clique no objeto, depois no ponto central',
    rotate: 'Rotação: clique no objeto, depois no centro de rotação (ajuste o ângulo no painel)',
    homothety: 'Homotetia: clique no objeto, depois no centro (ajuste a razão k no painel)',
    vector: 'Vetor 2D: clique na origem e depois na extremidade',
    regular_polygon: 'Polígono regular: clique no centro e depois em um vértice (ajuste os lados no painel)',
    circle3: 'Círculo por 3 pontos: clique em 3 pontos não colineares',
    point_on_object: 'Clique sobre uma reta, segmento ou círculo para prender um ponto deslizante'
  };

  var LINE_STYLES = [
    { id: 'solid', title: 'Contínua', dash: '' },
    { id: 'dash', title: 'Tracejada', dash: '5 3' },
    { id: 'dot', title: 'Pontilhada', dash: '1.5 3' },
    { id: 'dashdot', title: 'Traço-ponto', dash: '6 2.5 1.5 2.5' }
  ];

  /* ---------------- Estado ---------------- */
  var state = {
    mode: '2d',        // '2d' | '3d'
    expressions: [],   // { id, type:'expr'|'note'|'table', ... }
    sliderMeta: {},    // { a: { value, min, max, step, playing, dir } }
    geometry: [],
    objects3d: [],
    settings: {
      snapGrid: true,
      piAxis: false,
      lockAspect: true,
      angleMode: 'rad',
      showGrid: true,
      showMinorGrid: true,
      showAxes: true,
      showNumbers: true,
      labelX: 'x',
      labelY: 'y'
    }
  };

  var ui = {
    tool: 'move',
    pendingIds: [],
    selectedCurveId: null,
    notablePoints: [],
    hoveredNotable: null,
    selectedNotable: null,
    activeInputId: null,
    openColorId: null,
    openGeomStyleId: null,
    presetTab: 'ef',
    presetCat: 'all',
    calcExact: true,
    calcHist: [],
    dragExprIdx: null,
    animId: null,
    lastFrame: 0,
    hist: [],
    histIdx: -1,
    saveTimer: null,
    toastTimer: null,
    confirmCb: null
  };

  var stage = document.getElementById('lg-stage');
  var canvas = document.getElementById('lg-canvas');
  var svg = document.getElementById('lg-svg');
  var canvas3d = document.getElementById('lg-canvas-3d');
  var tooltipLayer = document.getElementById('lg-tooltip-layer');
  var vp, vp3d;

  var exprListEl = document.getElementById('lg-expr-list');
  var sliderListEl = document.getElementById('lg-slider-list');
  var geomListEl = document.getElementById('lg-geom-list');
  var geomHeaderEl = document.getElementById('lg-geom-header');
  var geomCountEl = document.getElementById('lg-geom-count');

  /* ---------------- Utilidades ---------------- */
  function uid(prefix) {
    return (prefix || 'e') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  }

  function toast(msg) {
    var el = document.getElementById('lg-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visivel');
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(function () { el.classList.remove('visivel'); }, 2200);
  }

  function renderTex(el, tex, display) {
    if (!el) return;
    if (global.katex) {
      try {
        global.katex.render(tex || '', el, { throwOnError: false, displayMode: !!display });
        return;
      } catch (_) {}
    }
    el.textContent = tex || '';
  }

  function renderNoteHtml(text) {
    return P.autoFormatNoteHtml(text);
  }

  function buildStylePopover(item, onUpdate, allowRename) {
    var pop = document.createElement('div');
    pop.className = 'lg-style-pop';
    pop.addEventListener('click', function (ev) { ev.stopPropagation(); });

    if (allowRename) {
      var rnSec = document.createElement('div');
      rnSec.className = 'lg-style-section';
      rnSec.textContent = 'Nome do ponto';
      var rnInp = document.createElement('input');
      rnInp.type = 'text';
      rnInp.className = 'lg-rename-inp';
      rnInp.value = item.label || '';
      rnInp.maxLength = 6;
      rnInp.addEventListener('input', function () {
        item.label = rnInp.value.trim() || item.label;
        onUpdate(false);
      });
      rnInp.addEventListener('change', function () { onUpdate(true); });
      rnSec.appendChild(rnInp);
      pop.appendChild(rnSec);
    }

    // Cores
    var swRow = document.createElement('div');
    swRow.className = 'lg-swatches-row';
    PALETTE.forEach(function (c) {
      var sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'lg-swatch';
      sw.style.background = c;
      sw.addEventListener('click', function () {
        item.color = c;
        onUpdate(true);
      });
      swRow.appendChild(sw);
    });
    pop.appendChild(swRow);

    // Tipo de traço
    var lsSec = document.createElement('div');
    lsSec.className = 'lg-style-section';
    lsSec.appendChild(document.createTextNode('Tipo de traço'));
    var lsRow = document.createElement('div');
    lsRow.className = 'lg-lstyle-row';
    LINE_STYLES.forEach(function (ls) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lg-lstyle-btn' + ((item.lineStyle || 'solid') === ls.id ? ' ativo' : '');
      b.title = ls.title;
      b.innerHTML = '<svg width="32" height="10" viewBox="0 0 32 10"><line x1="2" y1="5" x2="30" y2="5" stroke="currentColor" stroke-width="2.4" ' + (ls.dash ? 'stroke-dasharray="' + ls.dash + '"' : '') + ' stroke-linecap="round"/></svg>';
      b.addEventListener('click', function () {
        item.lineStyle = ls.id;
        lsRow.querySelectorAll('.lg-lstyle-btn').forEach(function (x) { x.classList.remove('ativo'); });
        b.classList.add('ativo');
        onUpdate(true);
      });
      lsRow.appendChild(b);
    });
    lsSec.appendChild(lsRow);
    pop.appendChild(lsSec);

    // Espessura
    var lwSec = document.createElement('div');
    lwSec.className = 'lg-style-section';
    var lwLbl = document.createElement('span');
    lwLbl.textContent = 'Espessura: ' + (item.lineWidth || 2.5) + ' px';
    var lwRng = document.createElement('input');
    lwRng.type = 'range';
    lwRng.min = '1'; lwRng.max = '7'; lwRng.step = '0.5';
    lwRng.value = String(item.lineWidth || 2.5);
    lwRng.addEventListener('input', function () {
      item.lineWidth = parseFloat(lwRng.value);
      lwLbl.textContent = 'Espessura: ' + item.lineWidth + ' px';
      onUpdate(false);
    });
    lwRng.addEventListener('change', function () { onUpdate(true); });
    lwSec.appendChild(lwLbl);
    lwSec.appendChild(lwRng);
    pop.appendChild(lwSec);

    // Opacidade
    var opSec = document.createElement('div');
    opSec.className = 'lg-style-section';
    var curOp = typeof item.opacity === 'number' ? item.opacity : 1;
    var opLbl = document.createElement('span');
    opLbl.textContent = 'Opacidade: ' + Math.round(curOp * 100) + '%';
    var opRng = document.createElement('input');
    opRng.type = 'range';
    opRng.min = '0.2'; opRng.max = '1'; opRng.step = '0.05';
    opRng.value = String(curOp);
    opRng.addEventListener('input', function () {
      item.opacity = parseFloat(opRng.value);
      opLbl.textContent = 'Opacidade: ' + Math.round(item.opacity * 100) + '%';
      onUpdate(false);
    });
    opRng.addEventListener('change', function () { onUpdate(true); });
    opSec.appendChild(opLbl);
    opSec.appendChild(opRng);
    pop.appendChild(opSec);

    return pop;
  }

  function nextColor() {
    var count = state.expressions.filter(function (e) { return e.type === 'expr'; }).length;
    return PALETTE[count % PALETTE.length];
  }

  function getParamsMap() {
    var out = {};
    for (var k in state.sliderMeta) {
      if (Object.prototype.hasOwnProperty.call(state.sliderMeta, k)) {
        out[k] = state.sliderMeta[k].value;
      }
    }
    return out;
  }

  /* ---------------- Compilação de Expressões & Sliders ---------------- */
  function recompileExpressions() {
    // Passagem 1: registra nomes de funções definidas pelo usuário (ex.: f(x), g(x))
    var userFuncs = {};
    for (var i = 0; i < state.expressions.length; i++) {
      var ex = state.expressions[i];
      if (ex.type !== 'expr') continue;
      var m = String(ex.raw || '').trim().match(/^([a-zA-Z])\s*\(\s*([a-zA-Z])\s*\)\s*=/);
      if (m) userFuncs[m[1]] = { argName: m[2], ast: null };
    }

    // Passagem 2: parse completo
    var neededParams = {};
    var assigned = {};
    for (var j = 0; j < state.expressions.length; j++) {
      var item = state.expressions[j];
      if (item.type !== 'expr') continue;
      var parsed = P.parseLine(item.raw, {
        userFuncs: userFuncs,
        params: getParamsMap(),
        angleMode: state.settings.angleMode
      });
      item.parsed = parsed;
      if (parsed.kind === 'explicit' && parsed.funcName && parsed.funcName !== 'y') {
        userFuncs[parsed.funcName] = { argName: parsed.argName || 'x', ast: parsed.ast };
      }
      if (parsed.kind === 'assignment') {
        assigned[parsed.name] = parsed.value;
        neededParams[parsed.name] = true;
      }
      if (parsed.params) {
        for (var p = 0; p < parsed.params.length; p++) {
          neededParams[parsed.params[p]] = true;
        }
      }
    }

    // Sincroniza sliderMeta preservando limites e valores atuais
    var newMeta = {};
    var keys = Object.keys(neededParams).sort();
    for (var k = 0; k < keys.length; k++) {
      var name = keys[k];
      if (state.sliderMeta[name]) {
        newMeta[name] = state.sliderMeta[name];
      } else {
        var initVal = assigned[name] !== undefined && isFinite(assigned[name]) ? assigned[name] : 1;
        newMeta[name] = {
          value: initVal,
          min: Math.min(-10, Math.floor(initVal - 5)),
          max: Math.max(10, Math.ceil(initVal + 5)),
          step: 0.1,
          playing: false,
          dir: 1
        };
      }
      if (assigned[name] !== undefined && isFinite(assigned[name])) {
        newMeta[name].value = assigned[name];
        newMeta[name].fromAssignment = true;
      } else {
        newMeta[name].fromAssignment = false;
      }
    }
    state.sliderMeta = newMeta;

    // Passagem 3: atualiza viewport
    vp.data.expressions = state.expressions;
    vp.data.params = getParamsMap();
    vp.data.userFuncs = userFuncs;
    vp.data.angleMode = state.settings.angleMode;
    vp.data.geometry = G.recompute(state.geometry);
    vp.data.selectedCurveId = ui.selectedCurveId;
    vp.data.pendingIds = ui.pendingIds;
    vp.data.tool = ui.tool;

    recomputeNotablePoints();
    syncAnimationLoop();
  }

  function recomputeNotablePoints() {
    ui.notablePoints = [];
    if (!ui.selectedCurveId) {
      vp.data.notablePoints = [];
      vp.data.selectedNotable = null;
      vp.data.hoveredNotable = null;
      return;
    }
    var sel = state.expressions.find(function (e) { return e.id === ui.selectedCurveId && e.visible && e.parsed; });
    if (!sel) {
      vp.data.notablePoints = [];
      return;
    }

    var b = vp.getBounds();
    var params = getParamsMap();
    var evOpts = { angleMode: state.settings.angleMode, userFuncs: vp.data.userFuncs };
    var makeFn = function (expr) {
      return function (x) {
        return P.evalParsedAt(expr.parsed, x, params, evOpts);
      };
    };

    var pts = [];
    if (sel.parsed.kind === 'explicit_x' || sel.parsed.kind === 'inequality_x') {
      var fnX = function (y) {
        var sc = Object.assign({}, params);
        sc.y = y;
        return P.evalAst(sel.parsed.ast, sc, evOpts);
      };
      pts = P.findExplicitXNotable ? P.findExplicitXNotable(fnX, b.xMin, b.xMax, b.yMin, b.yMax) : [];
      ui.notablePoints = pts;
      vp.data.notablePoints = pts;
      return;
    }

    if (sel.parsed.kind !== 'explicit' && sel.parsed.kind !== 'inequality_y') {
      vp.data.notablePoints = [];
      return;
    }

    var fnSel = makeFn(sel);
    pts = P.findNotablePoints(fnSel, b.xMin, b.xMax, b.yMin, b.yMax);

    // Interseções com outras curvas explícitas, verticais e implícitas visíveis!
    for (var i = 0; i < state.expressions.length; i++) {
      var other = state.expressions[i];
      if (other.id === sel.id || !other.visible || !other.parsed) continue;
      if (other.parsed.kind === 'explicit' || other.parsed.kind === 'inequality_y') {
        pts = pts.concat(P.findCurveIntersections(fnSel, makeFn(other), b.xMin, b.xMax, b.yMin, b.yMax));
      } else if (other.parsed.kind === 'explicit_x' || other.parsed.kind === 'inequality_x') {
        var xVal = P.evalAst(other.parsed.ast, Object.assign({ y: 0 }, params), evOpts);
        if (isFinite(xVal)) pts = pts.concat(P.findVerticalIntersection(fnSel, xVal, b.yMin, b.yMax));
      } else if ((other.parsed.kind === 'implicit' || other.parsed.kind === 'inequality_implicit') && P.findExplicitImplicitIntersections) {
        var evalImp = (function (oth) {
          return function (x, y) {
            var sc = Object.assign({}, params);
            sc.x = x; sc.y = y;
            return P.evalAst(oth.parsed.ast, sc, evOpts);
          };
        })(other);
        pts = pts.concat(P.findExplicitImplicitIntersections(fnSel, evalImp, b.xMin, b.xMax, b.yMin, b.yMax));
      }
    }

    ui.notablePoints = pts;
    vp.data.notablePoints = pts;
  }

  /* ---------------- Histórico & Autosave ---------------- */
  function snapshot() {
    return JSON.stringify({
      mode: state.mode || '2d',
      expressions: state.expressions.map(function (e) {
        return {
          id: e.id, type: e.type, raw: e.raw || '', text: e.text || '',
          color: e.color, visible: e.visible !== false, showTable: !!e.showTable,
          lineStyle: e.lineStyle || null, lineWidth: e.lineWidth || null, opacity: typeof e.opacity === 'number' ? e.opacity : 1,
          tMin: e.tMin, tMax: e.tMax,
          tangent: e.tangent || null, integral: e.integral || null,
          rows: e.rows || null, regression: e.regression || 'none',
          showHistogram: !!e.showHistogram, showBoxplot: !!e.showBoxplot,
          showFreqPolygon: !!e.showFreqPolygon, showFreqTable: !!e.showFreqTable
        };
      }),
      sliderMeta: state.sliderMeta,
      geometry: G.serialize(state.geometry),
      objects3d: (state.objects3d || []).map(function (o) {
        var c = Object.assign({}, o);
        delete c.metricsLatex;
        return c;
      }),
      settings: state.settings
    });
  }

  function applySnapshot(jsonStr) {
    var d = JSON.parse(jsonStr);
    state.expressions = (d.expressions || []).map(function (e) {
      return Object.assign({ visible: true, showTable: false, editing: false }, e);
    });
    state.sliderMeta = d.sliderMeta || {};
    state.geometry = G.deserialize(d.geometry || []);
    state.objects3d = Array.isArray(d.objects3d) ? d.objects3d : [];
    if (d.settings) {
      state.settings = Object.assign(state.settings, d.settings);
      vp.snapGrid = !!state.settings.snapGrid;
      vp.piAxis = !!state.settings.piAxis;
      vp.lockAspect = !!state.settings.lockAspect;
      vp.angleMode = state.settings.angleMode || 'rad';
      vp.gridSettings = {
        showGrid: state.settings.showGrid !== false,
        showMinorGrid: state.settings.showMinorGrid !== false,
        showAxes: state.settings.showAxes !== false,
        showNumbers: state.settings.showNumbers !== false,
        labelX: state.settings.labelX !== undefined ? state.settings.labelX : 'x',
        labelY: state.settings.labelY !== undefined ? state.settings.labelY : 'y'
      };
    }
    ui.pendingIds = [];
    setMode(d.mode === '3d' ? '3d' : '2d', true);
    recompileExpressions();
    renderAllUI();
    vp.requestRender();
    if (vp3d) { vp3d.objects = state.objects3d; vp3d.render(); }
    syncSettingButtons();
  }

  function pushHistory() {
    var s = snapshot();
    if (ui.histIdx >= 0 && ui.hist[ui.histIdx] === s) return;
    if (ui.histIdx < ui.hist.length - 1) ui.hist = ui.hist.slice(0, ui.histIdx + 1);
    ui.hist.push(s);
    if (ui.hist.length > MAX_HIST) ui.hist.shift();
    ui.histIdx = ui.hist.length - 1;
    updateUndoRedo();
    scheduleSave();
  }

  function undo() {
    if (ui.histIdx <= 0) return;
    ui.histIdx--;
    applySnapshot(ui.hist[ui.histIdx]);
    updateUndoRedo();
    scheduleSave();
    toast('Desfeito');
  }

  function redo() {
    if (ui.histIdx >= ui.hist.length - 1) return;
    ui.histIdx++;
    applySnapshot(ui.hist[ui.histIdx]);
    updateUndoRedo();
    scheduleSave();
    toast('Refeito');
  }

  function updateUndoRedo() {
    document.getElementById('lg-btn-undo').disabled = ui.histIdx <= 0;
    document.getElementById('lg-btn-redo').disabled = ui.histIdx >= ui.hist.length - 1;
  }

  function scheduleSave() {
    clearTimeout(ui.saveTimer);
    ui.saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(STORAGE_KEY, snapshot());
      } catch (_) {}
    }, 350);
  }

  /* ---------------- Animação dos Sliders ---------------- */
  function syncAnimationLoop() {
    var anyPlaying = false;
    for (var k in state.sliderMeta) {
      if (state.sliderMeta[k] && state.sliderMeta[k].playing) { anyPlaying = true; break; }
    }
    if (anyPlaying && !ui.animId) {
      ui.lastFrame = performance.now();
      ui.animId = requestAnimationFrame(stepAnimation);
    } else if (!anyPlaying && ui.animId) {
      cancelAnimationFrame(ui.animId);
      ui.animId = null;
    }
  }

  function stepAnimation(now) {
    var dt = Math.min(0.05, (now - ui.lastFrame) / 1000);
    ui.lastFrame = now;
    var any = false;
    for (var k in state.sliderMeta) {
      var sm = state.sliderMeta[k];
      if (!sm || !sm.playing) continue;
      any = true;
      var span = Math.max(1e-3, sm.max - sm.min);
      var speed = span / 6.5; // ciclo completo ~6.5s
      sm.value += sm.dir * speed * dt;
      if (sm.value >= sm.max) { sm.value = sm.max; sm.dir = -1; }
      else if (sm.value <= sm.min) { sm.value = sm.min; sm.dir = 1; }
      // Atualiza UI do slider sem recriar DOM inteiro
      var rng = sliderListEl.querySelector('input[data-slider="' + k + '"]');
      if (rng) rng.value = String(sm.value);
      var valEl = sliderListEl.querySelector('[data-slider-val="' + k + '"]');
      if (valEl) renderTex(valEl, k + ' = ' + P.fmtNumLatex(sm.value, 2));
    }
    if (any) {
      vp.data.params = getParamsMap();
      recomputeNotablePoints();
      vp.requestRender();
      ui.animId = requestAnimationFrame(stepAnimation);
    } else {
      ui.animId = null;
    }
  }

  /* ---------------- Renderização do Painel Esquerdo ---------------- */
  function renderAllUI() {
    renderExpressions();
    renderSliders();
    renderGeometryList();
  }

  function renderExpressions() {
    exprListEl.innerHTML = '';
    if (!state.expressions.length) {
      var empty = document.createElement('div');
      empty.className = 'lg-empty-hint';
      empty.innerHTML = 'Clique em <strong>+ Expressão</strong> para plotar funções, cônicas, inequações ou pontos.';
      exprListEl.appendChild(empty);
      return;
    }

    state.expressions.forEach(function (item, idx) {
      var card = document.createElement('div');
      card.className = 'lg-item';
      card.dataset.cardId = item.id;
      if (item.type === 'note') card.classList.add('lg-note-card');
      if (item.id === ui.selectedCurveId) card.classList.add('selected');
      if (item.id === ui.activeInputId) card.classList.add('focused');
      if (item.type === 'expr' && item.parsed && item.parsed.kind === 'error') card.classList.add('has-error');

      var row = document.createElement('div');
      row.className = 'lg-item-row';

      // Rail de cor / índice / arrastar para reordenar
      var rail = document.createElement('div');
      rail.className = 'lg-color-rail';
      var dragH = document.createElement('span');
      dragH.className = 'lg-drag-handle';
      dragH.textContent = '⋮⋮';
      dragH.title = 'Arraste para reordenar';
      rail.appendChild(dragH);
      card.draggable = true;
      card.addEventListener('dragstart', function (ev) {
        if (ev.target && ev.target.tagName === 'INPUT') { ev.preventDefault(); return; }
        ui.dragExprIdx = idx;
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', function () { card.classList.remove('dragging'); ui.dragExprIdx = null; });
      card.addEventListener('dragover', function (ev) { ev.preventDefault(); });
      card.addEventListener('drop', function (ev) {
        ev.preventDefault();
        if (ui.dragExprIdx === null || ui.dragExprIdx === idx) return;
        var moved = state.expressions.splice(ui.dragExprIdx, 1)[0];
        state.expressions.splice(idx, 0, moved);
        ui.dragExprIdx = null;
        renderExpressions();
        vp.requestRender();
        pushHistory();
      });

      if (item.type === 'expr' || item.type === 'table') {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'lg-color-dot' + (item.visible ? '' : ' hidden-curve');
        dot.style.background = item.color || '#2563eb';
        dot.title = 'Estilo: cor, traço, espessura e opacidade';
        dot.addEventListener('click', function (ev) {
          ev.stopPropagation();
          ui.openGeomStyleId = null;
          ui.openColorId = ui.openColorId === item.id ? null : item.id;
          renderExpressions();
        });
        rail.appendChild(dot);

        if (ui.openColorId === item.id) {
          rail.appendChild(buildStylePopover(item, function (commit) {
            dot.style.background = item.color || '#2563eb';
            vp.requestRender();
            if (commit) pushHistory();
          }, false));
        }
      }
      row.appendChild(rail);

      // Corpo
      var main = document.createElement('div');
      main.className = 'lg-item-main';

      if (item.type === 'table') {
        var tTitle = document.createElement('div');
        tTitle.style.cssText = 'font-size:0.78rem;font-weight:700;color:#334155;';
        tTitle.textContent = 'Tabela de dados & regressão';
        main.appendChild(tTitle);
      } else if (item.type === 'note') {
        if (item.editing) {
          var ta = document.createElement('textarea');
          ta.className = 'lg-note-edit';
          ta.value = item.text || '';
          ta.placeholder = 'Escreva normalmente! Ex.: A raiz de 9 é sqrt(9) e y = x^2 + 2x';
          ta.addEventListener('input', function () { item.text = ta.value; });
          ta.addEventListener('blur', function () {
            item.editing = false;
            renderExpressions();
            pushHistory();
          });
          main.appendChild(ta);
          setTimeout(function () { ta.focus(); }, 0);
        } else {
          var nr = document.createElement('div');
          nr.className = 'lg-note-render';
          nr.innerHTML = item.text ? renderNoteHtml(item.text) : '<em style="color:#94a3b8;">Clique para escrever...</em>';
          nr.addEventListener('click', function () {
            item.editing = true;
            renderExpressions();
          });
          main.appendChild(nr);
        }
      } else {
        var hasErr = item.parsed && item.parsed.kind === 'error';
        var isEditing = !!item.editing || hasErr || !String(item.raw || '').trim();

        if (isEditing) {
          var inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'lg-expr-input';
          inp.dataset.exprId = item.id;
          inp.value = item.raw || '';
          inp.placeholder = 'Ex.: y = a*x^2 + b*x + c, x^2+y^2<=9, P=(2,3)';
          inp.setAttribute('autocomplete', 'off');
          inp.setAttribute('spellcheck', 'false');
          if (document.body.classList.contains('lg-kbd-open')) {
            inp.setAttribute('inputmode', 'none');
          }

          var prev = document.createElement('div');
          prev.className = 'lg-katex-preview';
          if (item.parsed && item.parsed.latex) {
            renderTex(prev, item.parsed.latex);
          }

          var errDiv = document.createElement('div');
          errDiv.className = 'lg-error-msg';
          if (hasErr) errDiv.textContent = item.parsed.error;

          inp.addEventListener('focus', function () {
            ui.activeInputId = item.id;
            card.classList.add('focused');
            if (window.innerWidth <= 780) scrollExprCardToTop(item.id);
          });
          inp.addEventListener('blur', function () {
            card.classList.remove('focused');
            var curErr = item.parsed && item.parsed.kind === 'error';
            if (String(item.raw || '').trim() && !curErr) {
              item.editing = false;
              renderExpressions();
            }
            pushHistory();
          });
          inp.addEventListener('input', function () {
            item.raw = inp.value;
            recompileExpressions();
            if (item.parsed && item.parsed.latex) renderTex(prev, item.parsed.latex);
            else prev.innerHTML = '';
            if (item.parsed && item.parsed.kind === 'error') {
              errDiv.textContent = item.parsed.error;
              if (!errDiv.parentNode) main.appendChild(errDiv);
              card.classList.add('has-error');
            } else {
              errDiv.textContent = '';
              card.classList.remove('has-error');
            }
            renderSliders();
            vp.requestRender();
          });
          inp.addEventListener('keydown', function (ev) {
            if (ev.key === 'Enter') {
              ev.preventDefault();
              var curErr = item.parsed && item.parsed.kind === 'error';
              if (!curErr) {
                item.editing = false;
                renderExpressions();
                pushHistory();
              }
            } else if (ev.key === 'Escape') {
              if (String(item.raw || '').trim() && !(item.parsed && item.parsed.kind === 'error')) {
                item.editing = false;
                renderExpressions();
              }
            }
          });

          main.appendChild(inp);
          main.appendChild(prev);
          if (errDiv.textContent) main.appendChild(errDiv);
        } else {
          // Modo visualização limpa: APENAS a versão KaTeX renderizada!
          var kDisp = document.createElement('div');
          kDisp.className = 'lg-katex-display-only';
          kDisp.title = 'Clique para editar';
          if (item.parsed && item.parsed.latex) {
            renderTex(kDisp, item.parsed.latex);
          } else {
            kDisp.innerHTML = '<span class="lg-katex-placeholder">Clique para digitar...</span>';
          }
          kDisp.addEventListener('click', function () {
            item.editing = true;
            ui.activeInputId = item.id;
            renderExpressions();
            setTimeout(function () {
              var ed = exprListEl.querySelector('input[data-expr-id="' + item.id + '"]');
              if (ed) {
                var kbdOpen = document.body.classList.contains('lg-kbd-open');
                if (kbdOpen && window.innerWidth <= 780) {
                  ed.setAttribute('inputmode', 'none');
                  ui._kbdCaret = { id: item.id, pos: ed.value.length };
                } else {
                  ed.focus();
                  try { ed.setSelectionRange(ed.value.length, ed.value.length); } catch (_) {}
                }
              }
              if (window.innerWidth <= 780) scrollExprCardToTop(item.id);
            }, 0);
          });
          main.appendChild(kDisp);
        }
      }
      row.appendChild(main);

      // Ações
      var acts = document.createElement('div');
      acts.className = 'lg-item-actions';
      if (item.type === 'expr' || item.type === 'table') {
        var isExplicit = item.type === 'expr' && item.parsed && item.parsed.kind === 'explicit';
        if (isExplicit) {
          var tb = document.createElement('button');
          tb.type = 'button';
          tb.className = 'lg-mini-btn' + (item.showTable ? ' active' : '');
          tb.title = 'Tabela, tangente (derivada) e integral definida';
          tb.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="12" y1="3" x2="12" y2="21"></line></svg>';
          tb.addEventListener('click', function () {
            item.showTable = !item.showTable;
            renderExpressions();
          });
          acts.appendChild(tb);
        }

        var vis = document.createElement('button');
        vis.type = 'button';
        vis.className = 'lg-mini-btn';
        vis.title = item.visible ? 'Ocultar' : 'Mostrar';
        vis.innerHTML = item.visible
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>'
          : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-5.94"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
        vis.addEventListener('click', function () {
          item.visible = !item.visible;
          recompileExpressions();
          renderExpressions();
          vp.requestRender();
          pushHistory();
        });
        acts.appendChild(vis);
      }

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'lg-mini-btn del';
      del.title = 'Excluir';
      del.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
      del.addEventListener('click', function () {
        state.expressions = state.expressions.filter(function (e) { return e.id !== item.id; });
        if (ui.selectedCurveId === item.id) ui.selectedCurveId = null;
        recompileExpressions();
        renderAllUI();
        vp.requestRender();
        pushHistory();
      });
      acts.appendChild(del);
      row.appendChild(acts);
      card.appendChild(row);

      // Controles de intervalo para paramétricas e polares
      if (item.type === 'expr' && item.parsed && (item.parsed.kind === 'polar' || item.parsed.kind === 'parametric')) {
        var pBox = document.createElement('div');
        pBox.className = 'lg-extra-box';
        var pRow = document.createElement('div');
        pRow.className = 'lg-extra-row';
        var paramLbl = document.createElement('span');
        renderTex(paramLbl, item.parsed.kind === 'polar' ? '\\theta \\in' : 't \\in');
        var tMinInp = document.createElement('input');
        tMinInp.type = 'number'; tMinInp.step = '0.5'; tMinInp.className = 'lg-bound-inp';
        tMinInp.value = String(item.tMin !== undefined ? Number(item.tMin.toFixed(2)) : 0);
        var tMaxInp = document.createElement('input');
        tMaxInp.type = 'number'; tMaxInp.step = '0.5'; tMaxInp.className = 'lg-bound-inp';
        tMaxInp.value = String(item.tMax !== undefined ? Number(item.tMax.toFixed(2)) : Number((Math.PI * 2).toFixed(2)));
        tMinInp.addEventListener('change', function () { item.tMin = parseFloat(tMinInp.value) || 0; vp.requestRender(); pushHistory(); });
        tMaxInp.addEventListener('change', function () { item.tMax = parseFloat(tMaxInp.value) || 6.28; vp.requestRender(); pushHistory(); });
        pRow.appendChild(paramLbl); pRow.appendChild(document.createTextNode('[')); pRow.appendChild(tMinInp); pRow.appendChild(document.createTextNode(',')); pRow.appendChild(tMaxInp); pRow.appendChild(document.createTextNode(']'));
        pBox.appendChild(pRow);
        card.appendChild(pBox);
      }

      // Tabela editável + regressão (Linear / Quadrática)
      if (item.type === 'table') {
        var edBox = document.createElement('div');
        edBox.className = 'lg-extra-box';
        var tblE = document.createElement('table');
        tblE.className = 'lg-val-table';
        tblE.innerHTML = '<thead><tr><th>x</th><th>y</th><th></th></tr></thead>';
        var tbE = document.createElement('tbody');
        (item.rows || []).forEach(function (rw, rIdx) {
          var tr = document.createElement('tr');
          var mkTd = function (axis) {
            var td = document.createElement('td');
            var inp = document.createElement('input');
            inp.type = 'number'; inp.step = 'any'; inp.className = 'lg-edit-table-inp';
            inp.value = isFinite(rw[axis]) ? String(rw[axis]) : '';
            inp.addEventListener('input', function () {
              rw[axis] = parseFloat(inp.value);
              vp.requestRender();
              updateRegBadge();
            });
            inp.addEventListener('change', function () { pushHistory(); });
            td.appendChild(inp);
            return td;
          };
          tr.appendChild(mkTd('x'));
          tr.appendChild(mkTd('y'));
          var tdDel = document.createElement('td');
          var bDel = document.createElement('button');
          bDel.type = 'button'; bDel.className = 'lg-mini-btn del'; bDel.textContent = '×';
          bDel.addEventListener('click', function () {
            item.rows.splice(rIdx, 1);
            renderExpressions(); vp.requestRender(); pushHistory();
          });
          tdDel.appendChild(bDel); tr.appendChild(tdDel);
          tbE.appendChild(tr);
        });
        tblE.appendChild(tbE);
        edBox.appendChild(tblE);

        var rCtrl = document.createElement('div');
        rCtrl.className = 'lg-extra-row';
        var addRowBtn = document.createElement('button');
        addRowBtn.type = 'button'; addRowBtn.className = 'lg-extra-chip';
        addRowBtn.textContent = '+ Ponto';
        addRowBtn.addEventListener('click', function () {
          var lastX = item.rows.length ? (item.rows[item.rows.length - 1].x || 0) : 0;
          item.rows.push({ x: lastX + 1, y: 0 });
          renderExpressions(); vp.requestRender(); pushHistory();
        });
        rCtrl.appendChild(addRowBtn);
        [
          { k: 'none', lbl: 'Sem ajuste' },
          { k: 'linear', lbl: 'Linear' },
          { k: 'quadratic', lbl: 'Quadrática' },
          { k: 'exponential', lbl: 'Exponencial' },
          { k: 'cubic', lbl: 'Cúbica' }
        ].forEach(function (rm) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'lg-extra-chip' + ((item.regression || 'none') === rm.k ? ' ativo' : '');
          b.textContent = rm.lbl;
          b.addEventListener('click', function () {
            item.regression = rm.k;
            renderExpressions(); vp.requestRender(); pushHistory();
          });
          rCtrl.appendChild(b);
        });
        edBox.appendChild(rCtrl);

        var regBadge = document.createElement('div');
        regBadge.className = 'lg-reg-summary';
        var statsBadge = document.createElement('div');
        statsBadge.className = 'lg-stats-summary';
        var updateRegBadge = function () {
          var rk = item.regression || 'none';
          var reg = rk === 'linear' ? P.linearRegression(item.rows)
            : (rk === 'quadratic' ? P.quadraticRegression(item.rows)
              : (rk === 'exponential' ? P.exponentialRegression(item.rows)
                : (rk === 'cubic' ? P.cubicRegression(item.rows) : null)));
          if (reg) {
            regBadge.style.display = 'block';
            renderTex(regBadge, reg.latex + ' \\quad (R^{2} = ' + P.fmtNumLatex(reg.r2, 4) + ')');
          } else {
            regBadge.style.display = 'none';
          }
          var stt = P.tableStats ? P.tableStats(item.rows) : null;
          if (stt) {
            var modeTxt = (stt.modeY && stt.modeY.length) ? stt.modeY.map(function (v) { return P.fmtNum(v, 2); }).join(', ') : 'amodal';
            var outTxt = (stt.outliersY && stt.outliersY.length) ? stt.outliersY.map(function (v) { return P.fmtNum(v, 2); }).join(', ') : 'nenhum';
            statsBadge.style.display = 'block';
            statsBadge.innerHTML =
              '<strong>Estatística Y (n=' + stt.n + '):</strong> ' +
              'x̄ = ' + P.fmtNum(stt.meanX, 2) + ' • ȳ = ' + P.fmtNum(stt.meanY, 2) + ' • Moda = ' + modeTxt + '<br />' +
              'Q1 = ' + P.fmtNum(stt.q1Y, 2) + ' • Med = ' + P.fmtNum(stt.medY, 2) + ' • Q3 = ' + P.fmtNum(stt.q3Y, 2) + ' • IQR = ' + P.fmtNum(stt.iqrY, 2) + '<br />' +
              'Var(a) = ' + P.fmtNum(stt.varSamY, 2) + ' • s = ' + P.fmtNum(stt.sdSamY, 2) + ' • σ = ' + P.fmtNum(stt.sdPopY, 2) + ' • Amp = ' + P.fmtNum(stt.rangeY, 2) + '<br />' +
              'Outliers: ' + outTxt;
          } else {
            statsBadge.style.display = 'none';
          }
        };
        updateRegBadge();

        var vizRow = document.createElement('div');
        vizRow.className = 'lg-extra-row';
        var histChip = document.createElement('button');
        histChip.type = 'button';
        histChip.className = 'lg-extra-chip' + (item.showHistogram ? ' ativo' : '');
        histChip.textContent = 'Histograma';
        histChip.addEventListener('click', function () {
          item.showHistogram = !item.showHistogram;
          renderExpressions(); vp.requestRender(); pushHistory();
        });
        var polyChip = document.createElement('button');
        polyChip.type = 'button';
        polyChip.className = 'lg-extra-chip' + (item.showFreqPolygon ? ' ativo' : '');
        polyChip.textContent = 'Polígono';
        polyChip.title = 'Polígono de frequências ligando os pontos médios das classes';
        polyChip.addEventListener('click', function () {
          item.showFreqPolygon = !item.showFreqPolygon;
          renderExpressions(); vp.requestRender(); pushHistory();
        });
        var boxChip = document.createElement('button');
        boxChip.type = 'button';
        boxChip.className = 'lg-extra-chip' + (item.showBoxplot ? ' ativo' : '');
        boxChip.textContent = 'Boxplot';
        boxChip.addEventListener('click', function () {
          item.showBoxplot = !item.showBoxplot;
          renderExpressions(); vp.requestRender(); pushHistory();
        });
        var freqChip = document.createElement('button');
        freqChip.type = 'button';
        freqChip.className = 'lg-extra-chip' + (item.showFreqTable ? ' ativo' : '');
        freqChip.textContent = 'Freq. fi/Fr%';
        freqChip.addEventListener('click', function () {
          item.showFreqTable = !item.showFreqTable;
          renderExpressions(); pushHistory();
        });
        var csvChip = document.createElement('button');
        csvChip.type = 'button';
        csvChip.className = 'lg-extra-chip';
        csvChip.textContent = 'Colar CSV';
        csvChip.title = 'Cole pares x;y (Excel, CSV ou uma coluna de valores y)';
        csvChip.addEventListener('click', function () {
          var rawCsv = window.prompt('Cole dados (ex.: "1,2; 2,5; 3,4" ou "10 12 15 18 20" para valores de Y):', '');
          if (!rawCsv) return;
          var parsedRows = [];
          var chunks = rawCsv.trim().split(/[\r\n;]+/).map(function (s) { return s.trim(); }).filter(Boolean);
          if (chunks.length === 1 && chunks[0].split(/[\s,\t]+/).length > 2) {
            chunks[0].split(/[\s,\t]+/).forEach(function (tok, idx) {
              var yv = parseFloat(tok.replace(',', '.'));
              if (isFinite(yv)) parsedRows.push({ x: idx + 1, y: yv });
            });
          } else {
            chunks.forEach(function (ln, idx) {
              var cols = ln.split(/[\t,;\s]+/).filter(Boolean);
              if (cols.length >= 2) {
                var xv = parseFloat(cols[0].replace(',', '.'));
                var yv = parseFloat(cols[1].replace(',', '.'));
                if (isFinite(xv) && isFinite(yv)) parsedRows.push({ x: xv, y: yv });
              } else if (cols.length === 1) {
                var y1 = parseFloat(cols[0].replace(',', '.'));
                if (isFinite(y1)) parsedRows.push({ x: idx + 1, y: y1 });
              }
            });
          }
          if (parsedRows.length) {
            item.rows = parsedRows;
            renderExpressions(); vp.requestRender(); pushHistory();
            toast(parsedRows.length + ' dados importados!');
          } else {
            toast('Nenhum número válido encontrado.');
          }
        });
        var fitChip = document.createElement('button');
        fitChip.type = 'button';
        fitChip.className = 'lg-extra-chip';
        fitChip.textContent = 'Ajustar vista';
        fitChip.addEventListener('click', function () {
          var stFit = P.tableStats ? P.tableStats(item.rows) : null;
          if (!stFit) return;
          var midX, midY;
          if (item.showHistogram || item.showBoxplot) {
            var loX = stFit.minY - Math.max(1, stFit.rangeY * 0.22);
            var hiX = stFit.maxY + Math.max(1, stFit.rangeY * 0.22);
            var maxCnt = stFit.bins.reduce(function (m, b) { return Math.max(m, b.count); }, 2);
            midX = 0.5 * (loX + hiX);
            midY = item.showHistogram ? maxCnt * 0.45 : 0;
            vp.scaleX = Math.max(4, Math.min(200, (vp.width * 0.78) / Math.max(1, hiX - loX)));
            vp.scaleY = item.showHistogram ? Math.max(16, Math.min(180, (vp.height * 0.58) / maxCnt)) : vp.scaleX;
            if (vp.lockAspect) vp.lockAspect = false;
          } else {
            var lx = stFit.minX - Math.max(1, stFit.rangeX * 0.2);
            var hx = stFit.maxX + Math.max(1, stFit.rangeX * 0.2);
            var ly = stFit.minY - Math.max(1, stFit.rangeY * 0.2);
            var hy = stFit.maxY + Math.max(1, stFit.rangeY * 0.2);
            midX = 0.5 * (lx + hx);
            midY = 0.5 * (ly + hy);
            vp.scaleX = Math.max(4, Math.min(200, (vp.width * 0.75) / Math.max(1, hx - lx)));
            vp.scaleY = Math.max(4, Math.min(200, (vp.height * 0.75) / Math.max(1, hy - ly)));
            if (vp.lockAspect) vp.lockAspect = false;
          }
          vp.cx = vp.width * 0.5 - midX * vp.scaleX;
          vp.cy = vp.height * 0.5 + midY * vp.scaleY;
          state.settings.lockAspect = !!vp.lockAspect;
          syncSettingButtons();
          vp.requestRender();
        });
        vizRow.appendChild(histChip);
        vizRow.appendChild(polyChip);
        vizRow.appendChild(boxChip);
        vizRow.appendChild(freqChip);
        vizRow.appendChild(csvChip);
        vizRow.appendChild(fitChip);
        edBox.appendChild(vizRow);
        edBox.appendChild(regBadge);
        edBox.appendChild(statsBadge);
        var stFreq = item.showFreqTable && P.tableStats ? P.tableStats(item.rows) : null;
        if (stFreq && stFreq.freqTable && stFreq.freqTable.length) {
          var ft = document.createElement('table');
          ft.className = 'lg-freq-table';
          ft.innerHTML = '<thead><tr><th>Classe</th><th>fi</th><th>Fi</th><th>fr%</th><th>Fr%</th></tr></thead><tbody>' +
            stFreq.freqTable.map(function (r) {
              return '<tr><td>[' + P.fmtNum(r.x0, 1) + '; ' + P.fmtNum(r.x1, 1) + ']</td><td>' + r.fi + '</td><td>' + r.Fi + '</td><td>' + P.fmtNum(r.frPct, 1) + '%</td><td>' + P.fmtNum(r.FrPct, 1) + '%</td></tr>';
            }).join('') + '</tbody>';
          edBox.appendChild(ft);
        }
        card.appendChild(edBox);
      }

      // Tabela de valores + Cálculo Visual (Tangente / Integral)
      if (item.type === 'expr' && item.showTable && item.parsed && item.parsed.kind === 'explicit') {
        var tbox = document.createElement('div');
        tbox.className = 'lg-extra-box';
        var params = getParamsMap();
        var evOpts = { angleMode: state.settings.angleMode, userFuncs: vp.data.userFuncs };
        var fnItem = function (x) { return P.evalParsedAt(item.parsed, x, params, evOpts); };

        // Chips de Cálculo Visual
        var calcRow = document.createElement('div');
        calcRow.className = 'lg-extra-row';
        var tangChip = document.createElement('button');
        tangChip.type = 'button';
        tangChip.className = 'lg-extra-chip' + (item.tangent && item.tangent.enabled ? ' ativo' : '');
        tangChip.textContent = "Tangente f'(x₀)";
        tangChip.addEventListener('click', function () {
          item.tangent = item.tangent || { enabled: false, x0: 1 };
          item.tangent.enabled = !item.tangent.enabled;
          renderExpressions(); vp.requestRender(); pushHistory();
        });
        var intChip = document.createElement('button');
        intChip.type = 'button';
        intChip.className = 'lg-extra-chip' + (item.integral && item.integral.enabled ? ' ativo' : '');
        intChip.textContent = '∫ Integral [a,b]';
        intChip.addEventListener('click', function () {
          item.integral = item.integral || { enabled: false, a: 0, b: 2 };
          item.integral.enabled = !item.integral.enabled;
          renderExpressions(); vp.requestRender(); pushHistory();
        });
        calcRow.appendChild(tangChip);
        calcRow.appendChild(intChip);
        tbox.appendChild(calcRow);

        if (item.tangent && item.tangent.enabled) {
          var tRow = document.createElement('div');
          tRow.className = 'lg-extra-row';
          var tLbl = document.createElement('span');
          var updateTLbl = function () {
            var m = P.numericalDerivative(fnItem, item.tangent.x0);
            renderTex(tLbl, 'x_0=' + P.fmtNumLatex(item.tangent.x0, 2) + ',\\; f\'(x_0)=' + (isFinite(m) ? P.fmtNumLatex(m, 2) : '\\nexists'));
          };
          var tRng = document.createElement('input');
          tRng.type = 'range'; tRng.className = 'lg-range';
          tRng.min = '-6'; tRng.max = '6'; tRng.step = '0.1';
          tRng.value = String(item.tangent.x0);
          tRng.addEventListener('input', function () {
            item.tangent.x0 = parseFloat(tRng.value);
            updateTLbl(); vp.requestRender();
          });
          tRng.addEventListener('change', function () { pushHistory(); });
          updateTLbl();
          tRow.appendChild(tLbl); tRow.appendChild(tRng);
          tbox.appendChild(tRow);
        }

        if (item.integral && item.integral.enabled) {
          var iRow = document.createElement('div');
          iRow.className = 'lg-extra-row';
          var aInp = document.createElement('input'); aInp.type = 'number'; aInp.step = '0.5'; aInp.className = 'lg-bound-inp'; aInp.value = String(item.integral.a);
          var bInp = document.createElement('input'); bInp.type = 'number'; bInp.step = '0.5'; bInp.className = 'lg-bound-inp'; bInp.value = String(item.integral.b);
          var iOut = document.createElement('span');
          var updateI = function () {
            var val = P.definiteIntegral(fnItem, item.integral.a, item.integral.b, 200);
            renderTex(iOut, '\\int_{' + P.fmtNumLatex(item.integral.a, 2) + '}^{' + P.fmtNumLatex(item.integral.b, 2) + '} = ' + P.fmtNumLatex(val, 3));
          };
          aInp.addEventListener('input', function () { item.integral.a = parseFloat(aInp.value) || 0; updateI(); vp.requestRender(); });
          bInp.addEventListener('input', function () { item.integral.b = parseFloat(bInp.value) || 0; updateI(); vp.requestRender(); });
          updateI();
          iRow.appendChild(document.createTextNode('a:')); iRow.appendChild(aInp);
          iRow.appendChild(document.createTextNode('b:')); iRow.appendChild(bInp);
          iRow.appendChild(iOut);
          tbox.appendChild(iRow);
        }

        var tbl = document.createElement('table');
        tbl.className = 'lg-val-table';
        var thead = document.createElement('thead');
        var trh = document.createElement('tr');
        var thx = document.createElement('th'); renderTex(thx, 'x');
        var thy = document.createElement('th'); renderTex(thy, (item.parsed.funcName && item.parsed.funcName !== 'y' ? item.parsed.funcName + '(x)' : 'y'));
        trh.appendChild(thx); trh.appendChild(thy); thead.appendChild(trh); tbl.appendChild(thead);
        var tbody = document.createElement('tbody');
        var xs = state.settings.piAxis ? [-Math.PI, -Math.PI / 2, 0, Math.PI / 2, Math.PI, 3 * Math.PI / 2, 2 * Math.PI] : [-3, -2, -1, 0, 1, 2, 3];
        xs.forEach(function (xv) {
          var tr = document.createElement('tr');
          var tdx = document.createElement('td');
          var tdy = document.createElement('td');
          var yv = fnItem(xv);
          renderTex(tdx, state.settings.piAxis
            ? (xv === 0 ? '0' : (Math.abs(xv - Math.PI) < 1e-6 ? '\\pi' : (Math.abs(xv + Math.PI) < 1e-6 ? '-\\pi' : (Math.abs(xv - Math.PI / 2) < 1e-6 ? '\\frac{\\pi}{2}' : (Math.abs(xv + Math.PI / 2) < 1e-6 ? '-\\frac{\\pi}{2}' : (Math.abs(xv - 1.5 * Math.PI) < 1e-6 ? '\\frac{3\\pi}{2}' : '2\\pi'))))))
            : P.fmtNumLatex(xv, 2));
          renderTex(tdy, isFinite(yv) ? P.fmtNumLatex(yv, 3) : '\\nexists');
          tr.appendChild(tdx); tr.appendChild(tdy);
          tbody.appendChild(tr);
        });
        tbl.appendChild(tbody);
        tbox.appendChild(tbl);
        card.appendChild(tbox);
      }

      exprListEl.appendChild(card);
    });
  }

  function renderSliders() {
    sliderListEl.innerHTML = '';
    var keys = Object.keys(state.sliderMeta).sort();
    if (!keys.length) return;

    var hdr = document.createElement('div');
    hdr.className = 'lg-section-title';
    hdr.innerHTML = '<span>Controles deslizantes</span><span>' + keys.length + '</span>';
    sliderListEl.appendChild(hdr);

    keys.forEach(function (k) {
      var sm = state.sliderMeta[k];
      if (sm.fromAssignment) return;
      var card = document.createElement('div');
      card.className = 'lg-item';
      var box = document.createElement('div');
      box.className = 'lg-slider-box';

      var head = document.createElement('div');
      head.className = 'lg-slider-head';
      var valSpan = document.createElement('span');
      valSpan.className = 'lg-slider-val';
      valSpan.dataset.sliderVal = k;
      renderTex(valSpan, k + ' = ' + P.fmtNumLatex(sm.value, 2));
      head.appendChild(valSpan);

      var bounds = document.createElement('div');
      bounds.className = 'lg-slider-bounds';
      var mkBound = function (val, title, onChange) {
        var inp = document.createElement('input');
        inp.type = 'number';
        inp.className = 'lg-bound-inp';
        inp.value = String(val);
        inp.step = 'any';
        inp.title = title;
        inp.addEventListener('change', function () {
          var v = parseFloat(inp.value);
          if (isFinite(v)) { onChange(v); renderSliders(); vp.requestRender(); pushHistory(); }
        });
        return inp;
      };
      bounds.appendChild(mkBound(sm.min, 'Limite mínimo', function (v) { sm.min = v; if (sm.value < v) sm.value = v; }));
      bounds.appendChild(document.createTextNode('a'));
      bounds.appendChild(mkBound(sm.max, 'Limite máximo', function (v) { sm.max = v; if (sm.value > v) sm.value = v; }));
      bounds.appendChild(mkBound(sm.step, 'Passo', function (v) { sm.step = Math.max(0.001, Math.abs(v)); }));
      head.appendChild(bounds);
      box.appendChild(head);

      var ctrl = document.createElement('div');
      ctrl.className = 'lg-slider-ctrl';
      var play = document.createElement('button');
      play.type = 'button';
      play.className = 'lg-play-btn' + (sm.playing ? ' playing' : '');
      play.title = sm.playing ? 'Pausar animação' : 'Animar parâmetro';
      play.textContent = sm.playing ? '❚❚' : '▶';
      play.addEventListener('click', function () {
        sm.playing = !sm.playing;
        play.classList.toggle('playing', sm.playing);
        play.textContent = sm.playing ? '❚❚' : '▶';
        syncAnimationLoop();
      });

      var rng = document.createElement('input');
      rng.type = 'range';
      rng.className = 'lg-range';
      rng.dataset.slider = k;
      rng.min = String(sm.min);
      rng.max = String(sm.max);
      rng.step = String(sm.step);
      rng.value = String(sm.value);
      rng.addEventListener('input', function () {
        sm.value = parseFloat(rng.value);
        renderTex(valSpan, k + ' = ' + P.fmtNumLatex(sm.value, 2));
        vp.data.params = getParamsMap();
        recomputeNotablePoints();
        vp.requestRender();
      });
      rng.addEventListener('change', function () { pushHistory(); });

      ctrl.appendChild(play);
      ctrl.appendChild(rng);
      box.appendChild(ctrl);
      card.appendChild(box);
      sliderListEl.appendChild(card);
    });
  }

  function renderGeometryList() {
    geomListEl.innerHTML = '';
    var objs = state.geometry;
    geomHeaderEl.style.display = objs.length ? 'flex' : 'none';
    geomCountEl.textContent = String(objs.length);

    objs.forEach(function (o) {
      var row = document.createElement('div');
      row.className = 'lg-geom-item';
      row.dataset.geomId = o.id;

      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'lg-geom-dot-btn' + (o.type === 'midpoint' || o.type === 'intersection' || o.type === 'transform' ? ' dep' : '');
      dot.style.background = o.color || (o.type === 'intersection' ? '#0f172a' : (o.type === 'midpoint' ? '#f59e0b' : '#1d4ed8'));
      dot.title = 'Estilo' + (o.type === 'point' ? ' e renomear ponto' : '');
      dot.addEventListener('click', function (ev) {
        ev.stopPropagation();
        ui.openColorId = null;
        ui.openGeomStyleId = ui.openGeomStyleId === o.id ? null : o.id;
        renderGeometryList();
      });
      row.appendChild(dot);

      if (ui.openGeomStyleId === o.id) {
        row.appendChild(buildStylePopover(o, function (commit) {
          dot.style.background = o.color || '#1d4ed8';
          G.recompute(state.geometry);
          refreshGeomLatexFast();
          vp.requestRender();
          if (commit) pushHistory();
        }, o.type === 'point' || o.type === 'midpoint' || o.type === 'intersection'));
      }

      var body = document.createElement('div');
      body.className = 'lg-geom-body';
      var mathDiv = document.createElement('div');
      mathDiv.dataset.geomLatex = o.id;
      renderTex(mathDiv, o.latex || o.type);
      body.appendChild(mathDiv);

      if (o.type === 'regular_polygon') {
        var rpEds = document.createElement('div');
        rpEds.className = 'lg-coord-editors';
        var rpInp = document.createElement('input');
        rpInp.type = 'number'; rpInp.min = '3'; rpInp.max = '20'; rpInp.step = '1';
        rpInp.className = 'lg-coord-inp';
        rpInp.value = String(o.sides || 6);
        rpInp.addEventListener('input', function () {
          o.sides = Math.max(3, Math.min(20, parseInt(rpInp.value, 10) || 6));
          G.recompute(state.geometry);
          refreshGeomLatexFast();
          vp.requestRender();
        });
        rpInp.addEventListener('change', function () { pushHistory(); });
        rpEds.appendChild(document.createTextNode('Lados (n):'));
        rpEds.appendChild(rpInp);
        body.appendChild(rpEds);
      }
      if (o.type === 'transform' && (o.kind === 'rotate' || o.kind === 'homothety')) {
        var trEds = document.createElement('div');
        trEds.className = 'lg-coord-editors';
        var trLbl = o.kind === 'rotate' ? 'Ângulo (°):' : 'Razão k:';
        var trInp = document.createElement('input');
        trInp.type = 'number'; trInp.step = o.kind === 'rotate' ? '5' : '0.25';
        trInp.className = 'lg-coord-inp';
        trInp.value = String(o.kind === 'rotate' ? (o.angleDeg !== undefined ? o.angleDeg : 90) : (o.factor !== undefined ? o.factor : 2));
        trInp.addEventListener('input', function () {
          var v = parseFloat(trInp.value);
          if (!isFinite(v)) return;
          if (o.kind === 'rotate') o.angleDeg = v; else o.factor = v;
          G.recompute(state.geometry);
          refreshGeomLatexFast();
          vp.requestRender();
        });
        trInp.addEventListener('change', function () { pushHistory(); });
        trEds.appendChild(document.createTextNode(trLbl));
        trEds.appendChild(trInp);
        body.appendChild(trEds);
      }
      if (o.type === 'polygon' && o.computed && o.computed.rightTrig) {
        var rtBox = document.createElement('div');
        rtBox.className = 'lg-rt-badge';
        renderTex(rtBox, o.computed.rightTrig.latex);
        body.appendChild(rtBox);
      }
      if (G.isPointLike(o)) {
        var trRow = document.createElement('div');
        trRow.className = 'lg-extra-row';
        trRow.style.marginTop = '0.2rem';
        var trBtn = document.createElement('button');
        trBtn.type = 'button';
        trBtn.className = 'lg-extra-chip' + (o.trace ? ' ativo' : '');
        trBtn.textContent = o.trace ? 'Rastro: ON' : 'Rastro';
        trBtn.title = 'Deixa um rastro contínuo ao mover/animar o ponto';
        trBtn.addEventListener('click', function () {
          o.trace = !o.trace;
          if (!o.trace) o._tracePts = [];
          renderGeometryList();
          vp.requestRender();
        });
        trRow.appendChild(trBtn);
        if (o.trace && o._tracePts && o._tracePts.length) {
          var clrT = document.createElement('button');
          clrT.type = 'button'; clrT.className = 'lg-extra-chip';
          clrT.textContent = 'Limpar rastro';
          clrT.addEventListener('click', function () { o._tracePts = []; vp.requestRender(); });
          trRow.appendChild(clrT);
        }
        if (o.type === 'point_on_object') {
          var animP = document.createElement('button');
          animP.type = 'button';
          animP.className = 'lg-extra-chip' + (o._animating ? ' ativo' : '');
          animP.textContent = o._animating ? '❚❚ Pausar' : '▶ Animar';
          animP.title = 'Desliza o ponto automaticamente sobre o objeto (ciclo trigonométrico / lugar geométrico)';
          animP.addEventListener('click', function () {
            o._animating = !o._animating;
            if (o._animating && !o._animDir) o._animDir = 1;
            renderGeometryList();
            if (o._animating) ensurePointAnimLoop();
          });
          trRow.appendChild(animP);
        }
        body.appendChild(trRow);
      }
      if (o.type === 'point') {
        var eds = document.createElement('div');
        eds.className = 'lg-coord-editors';
        var mkC = function (axis) {
          var inp = document.createElement('input');
          inp.type = 'number';
          inp.step = '0.5';
          inp.className = 'lg-coord-inp';
          inp.value = String(Number((axis === 'x' ? o.x : o.y).toFixed(2)));
          inp.addEventListener('change', function () {
            var v = parseFloat(inp.value);
            if (!isFinite(v)) return;
            o[axis] = v;
            G.recompute(state.geometry);
            refreshGeomLatexFast();
            vp.requestRender();
            pushHistory();
          });
          return inp;
        };
        eds.appendChild(document.createTextNode('x:'));
        eds.appendChild(mkC('x'));
        eds.appendChild(document.createTextNode('y:'));
        eds.appendChild(mkC('y'));
        body.appendChild(eds);
      }
      row.appendChild(body);

      if (o.type === 'polygon') {
        var edBtn = document.createElement('button');
        edBtn.type = 'button';
        edBtn.className = 'lg-geom-edit-btn';
        edBtn.title = 'Editar dimensões, lados ou ângulos deste polígono';
        edBtn.textContent = 'Editar';
        edBtn.addEventListener('click', function () {
          if (typeof ui.editPolygon === 'function') ui.editPolygon(o.id);
        });
        row.appendChild(edBtn);
      }

      var vis = document.createElement('button');
      vis.type = 'button';
      vis.className = 'lg-mini-btn';
      vis.title = o.visible ? 'Ocultar' : 'Mostrar';
      vis.innerHTML = o.visible ? '👁' : '🚫';
      vis.style.fontSize = '0.78rem';
      vis.addEventListener('click', function () {
        o.visible = !o.visible;
        renderGeometryList();
        vp.requestRender();
        pushHistory();
      });
      row.appendChild(vis);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'lg-mini-btn del';
      del.title = 'Excluir (e dependentes)';
      del.innerHTML = '✕';
      del.addEventListener('click', function () {
        state.geometry = G.deleteCascade(state.geometry, o.id);
        G.recompute(state.geometry);
        vp.data.geometry = state.geometry;
        renderGeometryList();
        vp.requestRender();
        pushHistory();
      });
      row.appendChild(del);

      geomListEl.appendChild(row);
    });
  }

  function refreshGeomLatexFast() {
    for (var i = 0; i < state.geometry.length; i++) {
      var o = state.geometry[i];
      var el = geomListEl.querySelector('[data-geom-latex="' + o.id + '"]');
      if (el) renderTex(el, o.latex || '');
    }
  }

  /* ---------------- Rolagem da expressão ativa no celular ---------------- */
  function scrollExprCardToTop(exprId) {
    if (window.innerWidth > 780) return;
    var scrollEl = document.getElementById('lg-sidebar-scroll');
    if (!scrollEl) return;
    var targetId = exprId || ui.activeInputId;
    if (!targetId) {
      for (var i = state.expressions.length - 1; i >= 0; i--) {
        var it = state.expressions[i];
        if (it.type === 'expr' && (it.editing || !String(it.raw || '').trim())) {
          targetId = it.id;
          break;
        }
      }
    }
    if (!targetId) return;
    var card = exprListEl.querySelector('.lg-item[data-card-id="' + targetId + '"]');
    if (!card) return;
    var deltaTop = card.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top;
    var top = Math.max(0, scrollEl.scrollTop + deltaTop - 8);
    try {
      scrollEl.scrollTo({ top: top, behavior: 'smooth' });
    } catch (_) {
      scrollEl.scrollTop = top;
    }
  }

  /* ---------------- Ações de Expressões e Notas ---------------- */
  function addExpression(raw, color) {
    var item = {
      id: uid('expr'),
      type: 'expr',
      raw: raw || '',
      color: color || nextColor(),
      visible: true,
      showTable: false,
      editing: true
    };
    state.expressions.push(item);
    ui.activeInputId = item.id;
    recompileExpressions();
    renderAllUI();
    vp.requestRender();
    setTimeout(function () {
      var inp = exprListEl.querySelector('input[data-expr-id="' + item.id + '"]');
      var kbdOpen = document.body.classList.contains('lg-kbd-open');
      if (inp) {
        if (kbdOpen) {
          inp.setAttribute('inputmode', 'none');
          ui._kbdCaret = { id: item.id, pos: inp.value.length };
          // Em telas pequenas, evita disparar o teclado nativo do sistema quando o teclado matemático está aberto!
          if (window.innerWidth > 780) inp.focus();
        } else {
          inp.focus();
        }
      }
      if (window.innerWidth <= 780 && (kbdOpen || state.expressions.length >= 2)) {
        scrollExprCardToTop(item.id);
      }
    }, 10);
  }

  function addNote(text) {
    var item = {
      id: uid('note'),
      type: 'note',
      text: text || '',
      visible: true,
      editing: !text
    };
    state.expressions.push(item);
    renderExpressions();
    pushHistory();
  }

  function addEditableTable() {
    var item = {
      id: uid('tbl'),
      type: 'table',
      color: nextColor(),
      visible: true,
      rows: [{ x: 0, y: 1 }, { x: 1, y: 2.8 }, { x: 2, y: 5.1 }, { x: 3, y: 6.9 }],
      regression: 'linear'
    };
    state.expressions.push(item);
    recompileExpressions();
    renderAllUI();
    vp.requestRender();
    pushHistory();
  }

  /* ---------------- Ferramentas de Geometria ---------------- */
  var TOOL_LABELS = {
    move: 'Mover', point: 'Ponto', intersection: 'Interseção', point_on_object: 'P. s/ Obj.',
    segment: 'Segmento', line: 'Reta', ray: 'Semirreta', vector: 'Vetor',
    polygon: 'Polígono', regular_polygon: 'Pol. Reg.', circle: 'Círculo', circle3: 'Círc. 3 Pts',
    midpoint: 'P. Médio', parallel: 'Paralela', perpendicular: 'Perpend.',
    perp_bisector: 'Mediatriz', angle_bisector: 'Bissetriz', angle: 'Ângulo',
    measure: 'Medir', reflect_line: 'Reflexão', reflect_point: 'Simetria',
    rotate: 'Rotação', homothety: 'Homotetia'
  };

  function setTool(tool) {
    ui.tool = tool;
    ui.pendingIds = [];
    vp.data.tool = tool;
    vp.data.pendingIds = [];
    vp.data.previewWorld = null;
    document.querySelectorAll('[data-tool]').forEach(function (b) {
      b.classList.toggle('ativo', b.dataset.tool === tool);
    });
    var pill = document.getElementById('lg-active-tool-pill');
    var pillTxt = document.getElementById('lg-active-tool-txt');
    if (pill && pillTxt) {
      if (tool === 'move') {
        pill.hidden = true;
      } else {
        pill.hidden = false;
        pillTxt.textContent = 'Ferramenta: ' + (TOOL_LABELS[tool] || tool);
      }
    }
    var cat2d = document.getElementById('lg-cat-2d');
    var s2d = document.getElementById('lg-strip-2d');
    if (cat2d && s2d) {
      cat2d.classList.toggle('ativo', !s2d.hidden || (tool !== 'move' && state.mode === '2d'));
    }
    document.getElementById('lg-status-hint').textContent = TOOL_HINTS[tool] || '';
    stage.style.cursor = tool === 'move' ? 'grab' : 'crosshair';
    vp.requestRender();
  }

  function createOrReusePoint(sx, sy, wx, wy) {
    var hit = vp.hitTestPoint(sx, sy);
    if (hit) return hit;
    var sn = vp.snapCoord(wx, wy, false);
    var pt = {
      id: G.makeId('pt'),
      type: 'point',
      x: sn.x,
      y: sn.y,
      label: G.nextPointLabel(state.geometry),
      color: '#1d4ed8',
      visible: true
    };
    state.geometry.push(pt);
    G.recompute(state.geometry);
    return pt;
  }

  function handleToolClick(sx, sy, wx, wy) {
    var tool = ui.tool;

    if (tool === 'point') {
      createOrReusePoint(sx, sy, wx, wy);
      vp.data.geometry = G.recompute(state.geometry);
      renderGeometryList();
      vp.requestRender();
      pushHistory();
      return;
    }

    if (tool === 'intersection') {
      var hg = vp.hitTestGeom(sx, sy, 14);
      if (!hg || (!G.isLinearLike(hg) && hg.type !== 'circle')) {
        toast('Clique em uma reta, segmento ou círculo');
        return;
      }
      if (ui.pendingIds.length === 0) {
        ui.pendingIds = [hg.id];
        vp.data.pendingIds = ui.pendingIds;
        toast('Agora clique no segundo objeto');
        vp.requestRender();
      } else {
        var o1 = state.geometry.find(function (x) { return x.id === ui.pendingIds[0]; });
        if (!o1 || o1.id === hg.id) { ui.pendingIds = []; return; }
        var pts = G.intersectTwoObjects(o1, hg);
        if (!pts.length) {
          toast('Os objetos selecionados não se interceptam');
        } else {
          pts.forEach(function (_, idx) {
            state.geometry.push({
              id: G.makeId('int'),
              type: 'intersection',
              o1: o1.id,
              o2: hg.id,
              index: idx,
              label: G.nextPointLabel(state.geometry),
              color: '#0f172a',
              visible: true
            });
          });
          toast(pts.length + ' interseção(ões) marcada(s)');
        }
        ui.pendingIds = [];
        vp.data.pendingIds = [];
        vp.data.geometry = G.recompute(state.geometry);
        renderGeometryList();
        vp.requestRender();
        pushHistory();
      }
      return;
    }

    if (tool === 'reflect_line' || tool === 'reflect_point' || tool === 'rotate' || tool === 'homothety') {
      if (ui.pendingIds.length === 0) {
        var srcObj = vp.hitTestPoint(sx, sy, 16) || vp.hitTestGeom(sx, sy, 16);
        if (!srcObj || (srcObj.type !== 'point' && srcObj.type !== 'segment' && srcObj.type !== 'polygon' && srcObj.type !== 'circle')) {
          toast('Clique primeiro num ponto, segmento, polígono ou círculo');
          return;
        }
        ui.pendingIds = [srcObj.id];
        vp.data.pendingIds = ui.pendingIds;
        toast(tool === 'reflect_line' ? 'Agora clique na reta de reflexão' : 'Agora clique no ponto de referência/centro');
        vp.requestRender();
      } else {
        var refObjT;
        if (tool === 'reflect_line') {
          refObjT = vp.hitTestGeom(sx, sy, 16);
          if (!refObjT || !G.isLinearLike(refObjT)) { toast('Clique numa reta ou segmento'); return; }
        } else {
          refObjT = createOrReusePoint(sx, sy, wx, wy);
        }
        var tObj = {
          id: G.makeId('tr'),
          type: 'transform',
          kind: tool,
          source: ui.pendingIds[0],
          ref: refObjT.id,
          color: '#7c3aed',
          visible: true,
          lineStyle: 'dash'
        };
        if (tool === 'rotate') tObj.angleDeg = 90;
        if (tool === 'homothety') tObj.factor = 2;
        state.geometry.push(tObj);
        ui.pendingIds = [];
        vp.data.pendingIds = [];
        vp.data.geometry = G.recompute(state.geometry);
        renderGeometryList();
        vp.requestRender();
        pushHistory();
      }
      return;
    }

    if (tool === 'point_on_object') {
      var host = vp.hitTestGeom(sx, sy, 16);
      if (!host || (!G.isLinearLike(host) && host.type !== 'circle' && host.type !== 'circle3')) {
        toast('Clique sobre uma reta, segmento ou círculo');
        return;
      }
      var tInit = 0.5;
      if (host.type === 'circle' || host.type === 'circle3') {
        tInit = Math.atan2(wy - host.computed.cy, wx - host.computed.cx);
      } else {
        var dx = host.computed.x2 - host.computed.x1, dy = host.computed.y2 - host.computed.y1;
        var l2 = dx * dx + dy * dy;
        tInit = l2 > 1e-6 ? ((wx - host.computed.x1) * dx + (wy - host.computed.y1) * dy) / l2 : 0.5;
        if (host.type === 'segment') tInit = Math.max(0, Math.min(1, tInit));
      }
      state.geometry.push({
        id: G.makeId('pon'),
        type: 'point_on_object',
        target: host.id,
        t: tInit,
        label: G.nextPointLabel(state.geometry),
        color: '#0891b2',
        visible: true
      });
      vp.data.geometry = G.recompute(state.geometry);
      renderGeometryList();
      vp.requestRender();
      pushHistory();
      return;
    }

    if (tool === 'measure') {
      var target = vp.hitTestGeom(sx, sy, 14);
      if (!target || (target.type !== 'segment' && target.type !== 'polygon' && target.type !== 'circle')) {
        toast('Clique em um segmento, polígono ou círculo');
        return;
      }
      state.geometry.push({
        id: G.makeId('ms'),
        type: 'measure',
        target: target.id,
        color: '#0f172a',
        visible: true
      });
      vp.data.geometry = G.recompute(state.geometry);
      renderGeometryList();
      vp.requestRender();
      pushHistory();
      return;
    }

    if (tool === 'parallel' || tool === 'perpendicular') {
      if (ui.pendingIds.length === 0) {
        var refObj = vp.hitTestGeom(sx, sy, 14);
        if (!refObj || !G.isLinearLike(refObj)) {
          toast('Clique primeiro em uma reta ou segmento de referência');
          return;
        }
        ui.pendingIds = [refObj.id];
        vp.data.pendingIds = ui.pendingIds;
        toast('Agora clique no ponto por onde a reta deve passar');
        vp.requestRender();
      } else {
        var thrPt = createOrReusePoint(sx, sy, wx, wy);
        state.geometry.push({
          id: G.makeId(tool === 'parallel' ? 'par' : 'perp'),
          type: tool,
          ref: ui.pendingIds[0],
          through: thrPt.id,
          color: tool === 'parallel' ? '#0891b2' : '#7c3aed',
          visible: true
        });
        ui.pendingIds = [];
        vp.data.pendingIds = [];
        vp.data.geometry = G.recompute(state.geometry);
        renderGeometryList();
        vp.requestRender();
        pushHistory();
      }
      return;
    }

    // Ferramentas baseadas em pontos
    if (tool === 'polygon') {
      var hitPt = vp.hitTestPoint(sx, sy);
      if (hitPt && ui.pendingIds.length >= 3 && hitPt.id === ui.pendingIds[0]) {
        state.geometry.push({
          id: G.makeId('poly'),
          type: 'polygon',
          points: ui.pendingIds.slice(),
          color: G.pickColor(state.geometry.length),
          visible: true
        });
        ui.pendingIds = [];
        vp.data.pendingIds = [];
        vp.data.previewWorld = null;
        vp.data.geometry = G.recompute(state.geometry);
        renderGeometryList();
        vp.requestRender();
        pushHistory();
        return;
      }
      var pPoly = createOrReusePoint(sx, sy, wx, wy);
      ui.pendingIds.push(pPoly.id);
      vp.data.pendingIds = ui.pendingIds;
      renderGeometryList();
      vp.requestRender();
      return;
    }

    var need = (tool === 'angle' || tool === 'angle_bisector' || tool === 'circle3') ? 3 : 2;
    var pCur = createOrReusePoint(sx, sy, wx, wy);
    if (ui.pendingIds.length && ui.pendingIds[ui.pendingIds.length - 1] === pCur.id) return;
    ui.pendingIds.push(pCur.id);
    vp.data.pendingIds = ui.pendingIds;

    if (ui.pendingIds.length >= need) {
      var ids = ui.pendingIds.slice();
      var color = G.pickColor(state.geometry.length);
      if (tool === 'segment' || tool === 'line' || tool === 'ray' || tool === 'perp_bisector' || tool === 'vector') {
        state.geometry.push({ id: G.makeId(tool), type: tool, p1: ids[0], p2: ids[1], label: tool === 'vector' ? 'v' : undefined, color: tool === 'perp_bisector' ? '#64748b' : color, visible: true });
      } else if (tool === 'regular_polygon') {
        state.geometry.push({ id: G.makeId('rpoly'), type: 'regular_polygon', p1: ids[0], p2: ids[1], sides: 6, color: color, visible: true });
      } else if (tool === 'circle3') {
        state.geometry.push({ id: G.makeId('c3'), type: 'circle3', p1: ids[0], p2: ids[1], p3: ids[2], color: color, visible: true });
      } else if (tool === 'circle') {
        state.geometry.push({ id: G.makeId('circ'), type: 'circle', center: ids[0], rim: ids[1], color: color, visible: true });
      } else if (tool === 'midpoint') {
        state.geometry.push({ id: G.makeId('mid'), type: 'midpoint', p1: ids[0], p2: ids[1], label: G.nextPointLabel(state.geometry), color: '#f59e0b', visible: true });
      } else if (tool === 'angle') {
        state.geometry.push({ id: G.makeId('ang'), type: 'angle', p1: ids[0], vertex: ids[1], p3: ids[2], color: '#dc2626', visible: true });
      } else if (tool === 'angle_bisector') {
        state.geometry.push({ id: G.makeId('bis'), type: 'angle_bisector', p1: ids[0], vertex: ids[1], p3: ids[2], color: '#059669', visible: true });
      }
      ui.pendingIds = [];
      vp.data.pendingIds = [];
      vp.data.previewWorld = null;
      vp.data.geometry = G.recompute(state.geometry);
      renderGeometryList();
      vp.requestRender();
      pushHistory();
    } else {
      renderGeometryList();
      vp.requestRender();
    }
  }

  /* ---------------- Interações de Ponteiro (módulo cmat-lab-touch.js) ---------------- */
  var spaceDown = false;

  function setupPointerEvents() {
    if (TOUCH && typeof TOUCH.mount === 'function') {
      TOUCH.mount({
        stage: stage,
        P: P,
        G: G,
        getVp: function () { return vp; },
        getUi: function () { return ui; },
        getState: function () { return state; },
        isSpaceDown: function () { return spaceDown; },
        handleToolClick: handleToolClick,
        refreshGeomLatexFast: refreshGeomLatexFast,
        renderGeometryList: renderGeometryList,
        renderExpressions: renderExpressions,
        recomputeNotablePoints: recomputeNotablePoints,
        pushHistory: pushHistory,
        syncSettingButtons: syncSettingButtons
      });
    }
  }

  /* ---------------- Teclado Matemático, Calculadora & CAS (módulos externos) ---------------- */
  function setKeypadVisible(show) {
    if (CALC && typeof CALC.setKeypadVisible === 'function') {
      CALC.setKeypadVisible(show);
    }
  }

  function buildMathKeyboard() {
    if (CALC && typeof CALC.mount === 'function') {
      CALC.mount({
        P: P,
        CAS: CAS,
        exprListEl: exprListEl,
        getState: function () { return state; },
        getUi: function () { return ui; },
        getParamsMap: getParamsMap,
        addExpression: addExpression,
        renderExpressions: renderExpressions,
        pushHistory: pushHistory,
        setMode: setMode,
        renderTex: renderTex,
        toast: toast,
        onKeypadToggle: function (show) {
          if (show && window.innerWidth <= 780) {
            setTimeout(function () { scrollExprCardToTop(); }, 30);
          }
        }
      });
    }
    if (CAS_UI && typeof CAS_UI.mount === 'function') {
      var casApi = CAS_UI.mount({
        CAS: CAS,
        getState: function () { return state; },
        setMode: setMode,
        addExpression: addExpression,
        renderTex: renderTex,
        toast: toast,
        uid: uid,
        openAlgebraPresets: function () {
          ui.presetsOnlyAlg = true;
          ui.presetCat = 'alg';
          renderPresetsGrid();
          document.getElementById('lg-presets-modal').classList.add('open');
        }
      });
      ui.runCasExternal = casApi.runCas;
    }
  }

  function setupKeyboardShortcuts() {
    window.addEventListener('keydown', function (ev) {
      var tag = ev.target && ev.target.tagName;
      var inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z' && !inField) {
        ev.preventDefault();
        if (ev.shiftKey) redo(); else undo();
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'y' && !inField) {
        ev.preventDefault();
        redo();
        return;
      }
      if (inField) return;
      // Nunca intercepta atalhos do sistema (Cmd+C, Cmd+V, Ctrl+C, Ctrl+A, etc.) nem fora do modo 2D!
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (state.mode !== '2d') return;

      if (ev.code === 'Space') { spaceDown = true; stage.style.cursor = 'grab'; return; }
      if (ev.key === 'Escape') {
        ui.pendingIds = [];
        vp.data.pendingIds = [];
        vp.data.previewWorld = null;
        setTool('move');
        return;
      }
      var map = {
        v: 'move', p: 'point', i: 'intersection', s: 'segment',
        l: 'line', g: 'polygon', c: 'circle', m: 'midpoint', a: 'angle'
      };
      var t = map[ev.key.toLowerCase()];
      if (t) setTool(t);
    });

    window.addEventListener('keyup', function (ev) {
      if (ev.code === 'Space') {
        spaceDown = false;
        stage.style.cursor = ui.tool === 'move' ? 'grab' : 'crosshair';
      }
    });
  }

  /* ---------------- Presets, Salvar/Abrir, PNG ---------------- */
  /* ---------------- Modo 2D / 3D & Painel 3D ---------------- */
  var LABELS_3D = {
    cube: 'Cubo', box: 'Paralelepípedo', prism: 'Prisma', pyramid: 'Pirâmide',
    cylinder: 'Cilindro', cone: 'Cone', sphere: 'Esfera', surface: 'Superfície z = f(x,y)',
    curve3d: 'Curva 3D', plane3d: 'Plano 3D', vector3d: 'Vetor 3D', point3d: 'Ponto 3D'
  };

  /* ---------------- Animação de ponto sobre objeto (Trilha A) ---------------- */
  var pointAnimId = null;
  var lastPointAnimTime = 0;
  function ensurePointAnimLoop() {
    if (pointAnimId) return;
    lastPointAnimTime = performance.now();
    var step = function (now) {
      var dt = Math.min(0.05, (now - lastPointAnimTime) / 1000);
      lastPointAnimTime = now;
      var any = false;
      for (var i = 0; i < state.geometry.length; i++) {
        var o = state.geometry[i];
        if (o.type === 'point_on_object' && o._animating) {
          var host = state.geometry.find(function (x) { return x.id === o.target; });
          if (host && host.computed) {
            any = true;
            if (host.type === 'circle' || host.type === 'circle3') {
              o.t = (o.t || 0) + dt * 1.15;
            } else {
              var dir = o._animDir || 1;
              o.t = (o.t || 0) + dir * dt * 0.45;
              if (o.t >= 1) { o.t = 1; o._animDir = -1; }
              else if (o.t <= 0) { o.t = 0; o._animDir = 1; }
            }
          }
        }
      }
      if (any) {
        G.recompute(state.geometry);
        refreshGeomLatexFast();
        vp.requestRender();
        pointAnimId = requestAnimationFrame(step);
      } else {
        pointAnimId = null;
      }
    };
    pointAnimId = requestAnimationFrame(step);
  }

  /* ---------------- Slides de Aula (◀ 1/N ▶ dentro do mesmo .json) ---------------- */
  var slides = [];
  var slideIdx = 0;
  function updateSlidesUI() {
    var lbl = document.getElementById('lg-slide-lbl');
    if (lbl) lbl.textContent = (slideIdx + 1) + '/' + Math.max(1, slides.length);
  }
  function saveCurrentIntoSlide() {
    if (!slides.length) slides = [snapshot()];
    slides[slideIdx] = snapshot();
  }
  function switchToSlide(idx) {
    if (!slides.length) return;
    saveCurrentIntoSlide();
    slideIdx = (idx + slides.length) % slides.length;
    applySnapshot(slides[slideIdx]);
    updateSlidesUI();
    pushHistory();
  }
  function addNewSlide() {
    saveCurrentIntoSlide();
    slides.splice(slideIdx + 1, 0, snapshot());
    slideIdx += 1;
    updateSlidesUI();
    toast('Slide ' + (slideIdx + 1) + ' adicionado à aula!');
  }

  function setMode(mode, skipHideStrips) {
    state.mode = (mode === '3d' || mode === 'alg') ? mode : '2d';
    var is3d = state.mode === '3d';
    var isAlg = state.mode === 'alg';
    var is2d = state.mode === '2d';

    // Esconde explicitamente para NUNCA vazar camada de fundo!
    canvas.hidden = !is2d;
    canvas.style.display = is2d ? 'block' : 'none';
    svg.style.display = is2d ? 'block' : 'none';
    canvas3d.hidden = !is3d;
    canvas3d.style.display = is3d ? 'block' : 'none';
    var algViewEl = document.getElementById('lg-alg-view');
    if (algViewEl) {
      algViewEl.hidden = !isAlg;
      algViewEl.style.display = isAlg ? 'block' : 'none';
    }
    if (!is2d) {
      var pbEl = document.getElementById('lg-poly-builder');
      if (pbEl) pbEl.hidden = true;
    }

    document.getElementById('lg-panel-2d').style.display = is3d ? 'none' : 'flex';
    var p3d = document.getElementById('lg-panel-3d');
    p3d.hidden = !is3d;
    p3d.style.display = is3d ? 'flex' : 'none';

    document.getElementById('lg-axis-pills').style.display = is2d ? 'flex' : 'none';
    document.getElementById('lg-zoom-dock').style.display = isAlg ? 'none' : 'flex';
    var kbdFab = document.getElementById('lg-kbd-fab');
    if (kbdFab) kbdFab.style.display = isAlg ? 'none' : '';

    document.getElementById('lg-cat-3d').classList.toggle('ativo', is3d);
    document.getElementById('lg-cat-alg').classList.toggle('ativo', isAlg);
    var catGraphEl = document.getElementById('lg-cat-graph');
    if (catGraphEl) catGraphEl.classList.toggle('ativo', is2d);

    if (!skipHideStrips) {
      document.getElementById('lg-strip-alg').hidden = !isAlg;
      document.getElementById('lg-strip-3d').hidden = !is3d;
      if (!is2d) {
        document.getElementById('lg-strip-2d').hidden = true;
        document.getElementById('lg-strip-ga').hidden = true;
        document.getElementById('lg-cat-2d').classList.remove('ativo');
        document.getElementById('lg-cat-ga').classList.remove('ativo');
      }
    } else if (is3d) {
      document.getElementById('lg-strip-3d').hidden = false;
      document.getElementById('lg-strip-alg').hidden = true;
      document.getElementById('lg-strip-2d').hidden = true;
      document.getElementById('lg-strip-ga').hidden = true;
    } else if (isAlg) {
      document.getElementById('lg-strip-alg').hidden = false;
      document.getElementById('lg-strip-3d').hidden = true;
      document.getElementById('lg-strip-2d').hidden = true;
      document.getElementById('lg-strip-ga').hidden = true;
    }

    if (!isAlg && ui.sidebarWasOpenBeforeAlg && window.innerWidth > 780) {
      var wsBack = document.getElementById('lg-workspace');
      if (wsBack) wsBack.classList.remove('sidebar-closed');
      ui.sidebarWasOpenBeforeAlg = false;
    }

    if (is3d && vp3d) {
      vp3d.objects = state.objects3d;
      document.querySelectorAll('[data-view3d]').forEach(function (b) {
        b.classList.toggle('ativo', b.dataset.view3d === (vp3d.viewName || 'iso'));
      });
      setTimeout(function () { vp3d.resize(); }, 20);
      render3DList();
      document.getElementById('lg-status-hint').textContent = 'Modo 3D: arraste = girar • Shift+arraste = mover • Roda/pinça = zoom';
    } else if (isAlg) {
      if (vp3d) vp3d.setAutoRotate(false);
      // Sempre recolhe o painel lateral ao ativar Resolução Algébrica
      var wsEl = document.getElementById('lg-workspace');
      if (wsEl) {
        if (!wsEl.classList.contains('sidebar-closed')) ui.sidebarWasOpenBeforeAlg = true;
        wsEl.classList.add('sidebar-closed');
      }
      document.getElementById('lg-status-hint').textContent = 'Resolução Algébrica: equações, fatoração (incl. Briôt-Ruffini), expansão, sistemas 2×2 e 3×3+';
      setTimeout(function () {
        var ci = document.getElementById('lg-cas-inp');
        if (ci) ci.focus();
      }, 20);
    } else {
      if (vp3d) vp3d.setAutoRotate(false);
      var ar = document.getElementById('lg-3d-autorot');
      if (ar) ar.classList.remove('ativo');
      setTimeout(function () { vp.resize(); }, 20);
      document.getElementById('lg-status-hint').textContent = TOOL_HINTS[ui.tool] || '';
    }
  }

  function add3DObject(type) {
    var count = state.objects3d.length;
    var color = PALETTE[count % PALETTE.length];
    var obj = { id: uid('o3d'), type: type, color: color, visible: true, unfold: 0, opacity: 0.36, px: 0, py: 0, pz: 0 };
    // Deslocamento automático suave para não empilhar novos sólidos na mesma origem!
    if (count > 0 && type !== 'plane3d' && type !== 'vector3d' && type !== 'point3d' && type !== 'surface') {
      obj.px = ((count % 2 === 1) ? 1 : -1) * Math.ceil(count / 2) * 3.8;
    }
    if (type === 'cube') obj.a = 2.8;
    else if (type === 'box') { obj.a = 3.8; obj.b = 2.4; obj.c = 2; }
    else if (type === 'prism') { obj.sides = 6; obj.r = 1.9; obj.h = 3.0; }
    else if (type === 'pyramid') { obj.sides = 4; obj.r = 2.3; obj.h = 3.2; }
    else if (type === 'cylinder') { obj.r = 1.5; obj.h = 3.0; }
    else if (type === 'cone') { obj.r = 1.9; obj.h = 3.4; }
    else if (type === 'sphere') { obj.r = 2.0; obj.pz = 2.0; }
    else if (type === 'surface') { obj.expr = 'cos(sqrt(x^2 + y^2))'; obj.xMin = -3.8; obj.xMax = 3.8; obj.yMin = -3.8; obj.yMax = 3.8; obj.seg = 20; obj.opacity = 0.45; }
    else if (type === 'plane3d') { obj.a = 1; obj.b = 1; obj.c = 1.5; obj.d = 3; }
    else if (type === 'vector3d') { obj.x1 = 0; obj.y1 = 0; obj.z1 = 0; obj.x2 = 2; obj.y2 = 2; obj.z2 = 3; obj.label = 'v⃗'; }
    else if (type === 'point3d') { obj.x = 2; obj.y = 1; obj.z = 3; obj.label = 'P'; }
    state.objects3d.push(obj);
    if (state.mode !== '3d') setMode('3d');
    else { vp3d.objects = state.objects3d; vp3d.render(); render3DList(); }
    scheduleSave();
    toast((LABELS_3D[type] || type) + ' adicionado!');
  }

  var unfoldAnims = {};
  function render3DList() {
    var list = document.getElementById('lg-3d-list');
    var cnt = document.getElementById('lg-3d-count');
    var totEl = document.getElementById('lg-3d-total');
    cnt.textContent = String(state.objects3d.length);
    list.innerHTML = '';
    if (!state.objects3d.length) {
      if (totEl) totEl.hidden = true;
      list.innerHTML = '<div class="lg-empty-hint">Use o montador acima ou escolha um sólido na barra superior!</div>';
      return;
    }
    var sumVol = 0, sumArea = 0;
    state.objects3d.forEach(function (o) {
      L3D.buildObjectGeometry(o);
      if (o.visible !== false) { sumVol += (o._volume || 0); sumArea += (o._totalArea || 0); }
      var card = document.createElement('div');
      card.className = 'lg-3d-card';
      var head = document.createElement('div');
      head.className = 'lg-3d-card-head';

      var titleWrap = document.createElement('div');
      titleWrap.style.cssText = 'display:flex;align-items:center;gap:6px;';
      var colInp = document.createElement('input');
      colInp.type = 'color';
      colInp.value = o.color || '#2563eb';
      colInp.title = 'Mudar cor do sólido';
      colInp.style.cssText = 'width:20px;height:20px;border:none;padding:0;background:none;cursor:pointer;';
      colInp.addEventListener('input', function () {
        o.color = colInp.value;
        title.style.color = o.color;
        vp3d.render(); scheduleSave();
      });
      var title = document.createElement('span');
      title.style.color = o.color || '#2563eb';
      title.textContent = LABELS_3D[o.type] || o.type;
      titleWrap.appendChild(colInp);
      titleWrap.appendChild(title);

      var actions = document.createElement('div');
      actions.style.cssText = 'display:flex;gap:2px;';
      var vis = document.createElement('button');
      vis.type = 'button'; vis.className = 'lg-mini-btn'; vis.title = o.visible === false ? 'Mostrar' : 'Ocultar';
      vis.textContent = o.visible === false ? '🚫' : '👁';
      vis.style.fontSize = '0.78rem';
      vis.addEventListener('click', function () {
        o.visible = o.visible === false ? true : false;
        vp3d.render(); render3DList(); scheduleSave();
      });
      var del = document.createElement('button');
      del.type = 'button'; del.className = 'lg-mini-btn del'; del.textContent = '✕';
      del.addEventListener('click', function () {
        if (unfoldAnims[o.id]) { cancelAnimationFrame(unfoldAnims[o.id]); delete unfoldAnims[o.id]; }
        state.objects3d = state.objects3d.filter(function (x) { return x.id !== o.id; });
        vp3d.objects = state.objects3d; vp3d.render(); render3DList(); scheduleSave();
      });
      actions.appendChild(vis); actions.appendChild(del);
      head.appendChild(titleWrap); head.appendChild(actions); card.appendChild(head);

      var mDiv = document.createElement('div');
      mDiv.className = 'lg-3d-metrics';
      renderTex(mDiv, o.metricsLatex || '');
      card.appendChild(mDiv);

      if (o.eulerInfo) {
        var eu = document.createElement('div');
        eu.className = 'lg-3d-euler';
        eu.textContent = o.eulerInfo;
        card.appendChild(eu);
      }

      var ctrls = document.createElement('div');
      ctrls.className = 'lg-3d-controls';
      var addNum = function (lbl, key, min, step) {
        var wrap = document.createElement('label');
        wrap.className = 'lg-3d-ctrl-item';
        wrap.appendChild(document.createTextNode(lbl));
        var inp = document.createElement('input');
        inp.type = 'number'; inp.min = String(min); inp.step = String(step);
        inp.value = String(o[key] !== undefined ? o[key] : 0);
        inp.addEventListener('input', function () {
          var v = parseFloat(inp.value);
          if (!isFinite(v)) return;
          o[key] = v;
          L3D.buildObjectGeometry(o);
          renderTex(mDiv, o.metricsLatex || '');
          vp3d.render(); scheduleSave();
        });
        wrap.appendChild(inp); ctrls.appendChild(wrap);
      };
      if (o.type === 'cube') addNum('Aresta', 'a', 0.5, 0.5);
      else if (o.type === 'box') { addNum('a', 'a', 0.5, 0.5); addNum('b', 'b', 0.5, 0.5); addNum('c', 'c', 0.5, 0.5); }
      else if (o.type === 'prism' || o.type === 'pyramid') { addNum('Lados', 'sides', 3, 1); addNum('Raio', 'r', 0.5, 0.25); addNum('Altura', 'h', 0.5, 0.25); }
      else if (o.type === 'cylinder' || o.type === 'cone') { addNum('Raio', 'r', 0.5, 0.2); addNum('Altura', 'h', 0.5, 0.2); }
      else if (o.type === 'sphere') addNum('Raio', 'r', 0.5, 0.2);
      else if (o.type === 'surface') {
        var sw = document.createElement('label');
        sw.className = 'lg-3d-ctrl-item';
        sw.style.gridColumn = '1 / -1';
        sw.appendChild(document.createTextNode('z ='));
        var sinp = document.createElement('input');
        sinp.type = 'text';
        sinp.style.cssText = 'flex:1;border:1px solid #cbd5e1;border-radius:5px;padding:0.16rem 0.35rem;font-size:0.74rem;font-family:ui-monospace,monospace;';
        sinp.value = o.expr || 'cos(sqrt(x^2 + y^2))';
        sinp.addEventListener('change', function () {
          o.expr = sinp.value.trim() || o.expr;
          L3D.buildObjectGeometry(o);
          renderTex(mDiv, o.metricsLatex || '');
          vp3d.render();
          if (typeof ui.update3DSliceInfo === 'function') ui.update3DSliceInfo();
          scheduleSave();
        });
        sw.appendChild(sinp); ctrls.appendChild(sw);
        addNum('Malha', 'seg', 10, 2);
      }
      else if (o.type === 'curve3d') {
        ['fx', 'fy', 'fz'].forEach(function (ck, ci) {
          var cw = document.createElement('label');
          cw.className = 'lg-3d-ctrl-item';
          cw.style.gridColumn = '1 / -1';
          cw.appendChild(document.createTextNode(['x(t)=', 'y(t)=', 'z(t)='][ci]));
          var cinp = document.createElement('input');
          cinp.type = 'text';
          cinp.style.cssText = 'flex:1;border:1px solid #cbd5e1;border-radius:5px;padding:0.14rem 0.32rem;font-size:0.72rem;font-family:ui-monospace,monospace;';
          cinp.value = o[ck] || ['2*cos(t)', '2*sen(t)', 't/3'][ci];
          cinp.addEventListener('change', function () {
            o[ck] = cinp.value.trim();
            L3D.buildObjectGeometry(o);
            renderTex(mDiv, o.metricsLatex || '');
            vp3d.render(); scheduleSave();
          });
          cw.appendChild(cinp); ctrls.appendChild(cw);
        });
        addNum('t mín', 'tMin', -20, 0.5);
        addNum('t máx', 'tMax', -20, 0.5);
      }
      else if (o.type === 'plane3d') { addNum('a', 'a', -10, 0.5); addNum('b', 'b', -10, 0.5); addNum('c', 'c', -10, 0.5); addNum('d', 'd', -10, 0.5); }
      else if (o.type === 'vector3d') { addNum('vx', 'x2', -10, 0.5); addNum('vy', 'y2', -10, 0.5); addNum('vz', 'z2', -10, 0.5); }
      else if (o.type === 'point3d') { addNum('x', 'x', -10, 0.5); addNum('y', 'y', -10, 0.5); addNum('z', 'z', -10, 0.5); }
      if (o.type !== 'point3d' && o.type !== 'vector3d' && o.type !== 'plane3d' && o.type !== 'surface') {
        addNum('Pos X', 'px', -10, 0.5);
        addNum('Pos Y', 'py', -10, 0.5);
        addNum('Pos Z', 'pz', -10, 0.5);
      }
      card.appendChild(ctrls);

      // Planificação animada (com botão Play/Pause!)
      if (['cube', 'box', 'prism', 'pyramid', 'cylinder', 'cone'].indexOf(o.type) !== -1) {
        var uWrap = document.createElement('div');
        uWrap.className = 'lg-extra-row';
        uWrap.style.fontSize = '0.72rem';
        var uPlay = document.createElement('button');
        uPlay.type = 'button'; uPlay.className = 'lg-play-btn'; uPlay.title = 'Animar planificação';
        uPlay.textContent = unfoldAnims[o.id] ? '❚❚' : '▶';
        var uLbl = document.createElement('span');
        uLbl.textContent = 'Abrir: ' + Math.round((o.unfold || 0) * 100) + '%';
        var uRng = document.createElement('input');
        uRng.type = 'range'; uRng.className = 'lg-range';
        uRng.min = '0'; uRng.max = '1'; uRng.step = '0.01';
        uRng.value = String(o.unfold || 0);
        uRng.addEventListener('input', function () {
          o.unfold = parseFloat(uRng.value);
          uLbl.textContent = 'Abrir: ' + Math.round(o.unfold * 100) + '%';
          vp3d.render();
        });
        uRng.addEventListener('change', function () { scheduleSave(); });
        uPlay.addEventListener('click', function () {
          if (unfoldAnims[o.id]) {
            cancelAnimationFrame(unfoldAnims[o.id]);
            delete unfoldAnims[o.id];
            uPlay.textContent = '▶';
            return;
          }
          var dir = (o.unfold || 0) >= 0.98 ? -1 : 1;
          uPlay.textContent = '❚❚';
          var lastT = performance.now();
          var anim = function (now) {
            var dt = Math.min(0.05, (now - lastT) / 1000);
            lastT = now;
            o.unfold = Math.max(0, Math.min(1, (o.unfold || 0) + dir * dt * 0.55));
            uRng.value = String(o.unfold);
            uLbl.textContent = 'Abrir: ' + Math.round(o.unfold * 100) + '%';
            vp3d.render();
            if ((dir > 0 && o.unfold >= 1) || (dir < 0 && o.unfold <= 0)) {
              delete unfoldAnims[o.id];
              uPlay.textContent = '▶';
              scheduleSave();
              return;
            }
            unfoldAnims[o.id] = requestAnimationFrame(anim);
          };
          unfoldAnims[o.id] = requestAnimationFrame(anim);
        });
        uWrap.appendChild(uPlay); uWrap.appendChild(uLbl); uWrap.appendChild(uRng);
        card.appendChild(uWrap);
      }

      list.appendChild(card);
    });
    if (totEl) {
      if (sumVol > 0) {
        totEl.hidden = false;
        renderTex(totEl, '\\text{Total composto:}\\; V = ' + P.fmtNumLatex(sumVol, 2) + ' \\;\\cdot\\; A = ' + P.fmtNumLatex(sumArea, 2));
      } else {
        totEl.hidden = true;
      }
    }
    if (typeof ui.update3DSliceInfo === 'function') ui.update3DSliceInfo();
  }

  /* ---------------- Compartilhar via Link Comprimido / QR Code ---------------- */
  function openShareModal() {
    var payload = JSON.stringify(JSON.parse(snapshot()));
    if (IO && typeof IO.openShareModal === 'function') {
      IO.openShareModal(payload);
    }
  }

  function loadPreset(preset) {
    if (!preset) return;
    if (preset.mode === '3d') {
      state.objects3d = (preset.objects3d || []).map(function (o) { return Object.assign({}, o); });
      setMode('3d');
      scheduleSave();
      toast('Cena 3D carregada: ' + preset.titulo);
      return;
    }
    setMode('2d');
    state.expressions = (preset.expressions || []).map(function (e) {
      return {
        id: uid(e.type === 'note' ? 'note' : (e.type === 'table' ? 'tbl' : 'expr')),
        type: e.type || 'expr',
        raw: e.raw || '',
        text: e.text || '',
        color: e.color || nextColor(),
        visible: true,
        showTable: !!e.showTable,
        editing: false,
        lineStyle: e.lineStyle || null,
        lineWidth: e.lineWidth || null,
        opacity: typeof e.opacity === 'number' ? e.opacity : 1,
        tMin: e.tMin,
        tMax: e.tMax,
        tangent: e.tangent ? Object.assign({}, e.tangent) : null,
        integral: e.integral ? Object.assign({}, e.integral) : null,
        rows: e.rows ? e.rows.map(function (rw) { return { x: rw.x, y: rw.y }; }) : null,
        regression: e.regression || 'none'
      };
    });
    state.sliderMeta = {};
    if (preset.params) {
      for (var k in preset.params) {
        state.sliderMeta[k] = { value: preset.params[k], min: -10, max: 10, step: 0.1, playing: false, dir: 1 };
      }
    }
    state.geometry = G.deserialize(preset.geometry || []);
    if (preset.settings) {
      state.settings = Object.assign(state.settings, preset.settings);
      vp.piAxis = !!state.settings.piAxis;
      vp.lockAspect = !!state.settings.lockAspect;
      vp.resetView({ scaleX: preset.settings.scaleX || 52, scaleY: preset.settings.scaleY || 52 });
    }
    ui.selectedCurveId = null;
    ui.pendingIds = [];
    recompileExpressions();
    renderAllUI();
    syncSettingButtons();
    vp.requestRender();
    pushHistory();
    if (preset.casOp && preset.casInput && ui.runCasExternal) {
      setMode('alg');
      ui.runCasExternal(preset.casOp, preset.casInput);
    }
    toast('Cena carregada: ' + preset.titulo);
  }

  function buildPresetThumbSvg(pr) {
    var cat = pr.categoria || '2d';
    if (cat === '3d') {
      return '<svg class="lg-preset-thumb" viewBox="0 0 60 36" width="60" height="36" fill="none"><rect width="60" height="36" rx="6" fill="#f0f9ff"/><polygon points="30,6 45,14 45,25 30,32 15,25 15,14" stroke="#0284c7" stroke-width="1.8" fill="#bae6fd" fill-opacity="0.45"/><polyline points="15,14 30,21 45,14" stroke="#0284c7" stroke-width="1.4"/><line x1="30" y1="21" x2="30" y2="32" stroke="#0284c7" stroke-width="1.4"/></svg>';
    }
    if (cat === 'alg') {
      return '<svg class="lg-preset-thumb" viewBox="0 0 60 36" width="60" height="36" fill="none"><rect width="60" height="36" rx="6" fill="#fefce8"/><text x="30" y="23" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="14" font-weight="700" fill="#a16207">f(x)=0</text></svg>';
    }
    if (cat === 'geom' || (pr.geometry && pr.geometry.length)) {
      return '<svg class="lg-preset-thumb" viewBox="0 0 60 36" width="60" height="36" fill="none"><rect width="60" height="36" rx="6" fill="#f0fdf4"/><polygon points="14,29 31,7 47,29" stroke="#15803d" stroke-width="1.9" fill="#bbf7d0" fill-opacity="0.5"/><circle cx="14" cy="29" r="2.2" fill="#15803d"/><circle cx="31" cy="7" r="2.2" fill="#15803d"/><circle cx="47" cy="29" r="2.2" fill="#15803d"/></svg>';
    }
    // 2D function plot miniature
    var expr0 = pr.expressions && pr.expressions[0] && pr.expressions[0].raw;
    var pathD = 'M8,28 Q30,4 52,28';
    if (expr0 && /sin|sen|cos/i.test(expr0)) pathD = 'M6,18 Q18,4 30,18 T54,18';
    else if (expr0 && /\^3/.test(expr0)) pathD = 'M8,30 C20,4 40,32 52,6';
    else if (expr0 && !/\^/.test(expr0)) pathD = 'M8,30 L52,8';
    return '<svg class="lg-preset-thumb" viewBox="0 0 60 36" width="60" height="36" fill="none"><rect width="60" height="36" rx="6" fill="#eff6ff"/><line x1="4" y1="22" x2="56" y2="22" stroke="#cbd5e1" stroke-width="1"/><line x1="30" y1="4" x2="30" y2="32" stroke="#cbd5e1" stroke-width="1"/><path d="' + pathD + '" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function renderPresetsGrid() {
    var grid = document.getElementById('lg-presets-grid');
    grid.innerHTML = '';
    var titleEl = document.getElementById('lg-presets-title');
    var tabsEl = document.querySelector('.lg-preset-tabs');
    var catsEl = document.getElementById('lg-preset-cats');
    var onlyAlg = !!ui.presetsOnlyAlg;

    if (tabsEl) tabsEl.style.display = onlyAlg ? 'none' : '';
    if (catsEl) catsEl.style.display = onlyAlg ? 'none' : '';
    if (titleEl) titleEl.textContent = onlyAlg ? 'Exemplos de Resolução Algébrica' : 'Cenas didáticas prontas';

    var efCount = PRESETS.filter(function (p) { return (p.etapa || 'ef') === 'ef'; }).length;
    var emCount = PRESETS.filter(function (p) { return p.etapa === 'em'; }).length;
    document.getElementById('lg-count-ef').textContent = String(efCount);
    document.getElementById('lg-count-em').textContent = String(emCount);

    if (!onlyAlg) {
      document.querySelectorAll('.lg-preset-tab').forEach(function (tab) {
        var active = tab.dataset.presetTab === ui.presetTab;
        tab.classList.toggle('ativo', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('[data-preset-cat]').forEach(function (c) {
        c.classList.toggle('ativo', c.dataset.presetCat === ui.presetCat);
      });
    }

    PRESETS.filter(function (p) {
      var cat = p.categoria || '2d';
      if (onlyAlg) return cat === 'alg';
      if ((p.etapa || 'ef') !== ui.presetTab) return false;
      return ui.presetCat === 'all' || cat === ui.presetCat;
    }).forEach(function (pr) {
      var cat = pr.categoria || '2d';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lg-preset-card cat-' + cat;
      btn.innerHTML = buildPresetThumbSvg(pr) + '<span class="lg-preset-tag">' + pr.grupo + '</span><strong>' + pr.titulo + '</strong><span>' + pr.desc + '</span>';
      btn.addEventListener('click', function () {
        document.getElementById('lg-presets-modal').classList.remove('open');
        loadPreset(pr);
      });
      grid.appendChild(btn);
    });
  }

  function buildPresetsModal() {
    ui.presetTab = 'ef';
    ui.presetCat = 'all';
    document.querySelectorAll('.lg-preset-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        ui.presetTab = tab.dataset.presetTab;
        ui.presetCat = 'all';
        renderPresetsGrid();
      });
    });
    document.querySelectorAll('[data-preset-cat]').forEach(function (c) {
      c.addEventListener('click', function () {
        ui.presetCat = c.dataset.presetCat;
        renderPresetsGrid();
      });
    });
    renderPresetsGrid();
  }

  function syncSettingButtons() {
    document.getElementById('lg-btn-snap').classList.toggle('pill-on', !!state.settings.snapGrid);
    document.getElementById('lg-btn-pi').classList.toggle('pill-on', !!state.settings.piAxis);
    document.getElementById('lg-btn-aspect').classList.toggle('pill-on', !!state.settings.lockAspect);
    document.getElementById('lg-btn-angle').textContent = state.settings.angleMode === 'deg' ? 'GRAUS' : 'RAD';
    document.getElementById('lg-btn-angle').classList.toggle('pill-on', state.settings.angleMode === 'deg');
  }

  function saveJSON() {
    saveCurrentIntoSlide();
    var payload = JSON.parse(snapshot());
    payload.app = 'CMAT-Lab-Grafico';
    payload.version = 3;
    payload.savedAt = new Date().toISOString();
    payload.view = { cx: vp.cx, cy: vp.cy, scaleX: vp.scaleX, scaleY: vp.scaleY };
    payload.slides = slides.slice();
    payload.slideIdx = slideIdx;
    if (IO && typeof IO.saveJSON === 'function') IO.saveJSON(payload, 'aula-lab-grafico-cmat.json');
    toast('Aula salva (.json — ' + Math.max(1, slides.length) + ' slide(s))');
  }

  function loadJSONFile(file) {
    if (!IO || typeof IO.loadJSONFile !== 'function') return;
    IO.loadJSONFile(file, function (d) {
      if (Array.isArray(d.slides) && d.slides.length) {
        slides = d.slides.slice();
        slideIdx = Math.max(0, Math.min(slides.length - 1, d.slideIdx || 0));
        applySnapshot(slides[slideIdx]);
        updateSlidesUI();
      } else {
        slides = [JSON.stringify(d)];
        slideIdx = 0;
        applySnapshot(JSON.stringify(d));
        updateSlidesUI();
      }
      if (d.view) {
        vp.cx = d.view.cx;
        vp.cy = d.view.cy;
        vp.scaleX = d.view.scaleX;
        vp.scaleY = d.view.scaleY;
        vp.requestRender();
      }
      pushHistory();
      toast('Aula carregada com sucesso');
    }, function () {
      toast('Arquivo .json inválido');
    });
  }

  function askConfirm(title, desc, cb) {
    document.getElementById('lg-confirm-title').textContent = title;
    document.getElementById('lg-confirm-desc').textContent = desc;
    ui.confirmCb = cb;
    document.getElementById('lg-confirm-modal').classList.add('open');
  }

  /* ---------------- Inicialização ---------------- */
  function init() {
    // Em telas pequenas (celular), começa com o painel lateral recolhido!
    if (window.innerWidth <= 780) {
      var wsInit = document.getElementById('lg-workspace');
      if (wsInit) wsInit.classList.add('sidebar-closed');
    }
    vp = new Viewport(stage, canvas, svg, tooltipLayer, {
      onViewChange: function () {
        recomputeNotablePoints();
      }
    });
    vp.angleMode = state.settings.angleMode || 'rad';
    if (L3D) vp3d = new L3D.Viewport(canvas3d);

    // Sincroniza Modo Projetor do CMAT
    var syncProj = function () {
      var p = document.body.classList.contains('modo-projetor');
      vp.projectorMode = p;
      vp.requestRender();
      if (vp3d) { vp3d.projectorMode = p; vp3d.render(); }
    };
    syncProj();
    new MutationObserver(syncProj).observe(document.body, { attributes: true, attributeFilter: ['class'] });

    // Botões de ferramenta (toggle-off ao clicar na ferramenta já ativa!)
    document.querySelectorAll('[data-tool]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.mode !== '2d') setMode('2d');
        var t = btn.dataset.tool;
        if (t === 'polygon' || t === 'regular_polygon') {
          if (typeof ui.openPolygonBuilder === 'function') {
            ui.openPolygonBuilder(t === 'regular_polygon');
          } else {
            setTool(t);
          }
          return;
        }
        if (t !== 'move' && ui.tool === t) setTool('move');
        else setTool(t);
      });
    });

    document.getElementById('lg-active-tool-cancel').addEventListener('click', function () { setTool('move'); });

    // Botão principal Gráfico (sempre leva à tela inicial 2D; aberto no desktop, recolhido no celular)
    var catGraph = document.getElementById('lg-cat-graph');
    var salg = document.getElementById('lg-strip-alg');
    var s2d = document.getElementById('lg-strip-2d');
    var s3d = document.getElementById('lg-strip-3d');
    var sga = document.getElementById('lg-strip-ga');
    var catAlg = document.getElementById('lg-cat-alg');
    var cat2d = document.getElementById('lg-cat-2d');
    var catGa = document.getElementById('lg-cat-ga');

    if (catGraph) {
      catGraph.addEventListener('click', function () {
        setMode('2d');
        s2d.hidden = true; salg.hidden = true; s3d.hidden = true; sga.hidden = true;
        cat2d.classList.toggle('ativo', ui.tool !== 'move');
        catGa.classList.remove('ativo');
        var wsG = document.getElementById('lg-workspace');
        if (wsG) {
          if (window.innerWidth > 780) wsG.classList.remove('sidebar-closed');
          else wsG.classList.add('sidebar-closed');
        }
        setTimeout(function () { vp.resize(); }, 220);
      });
    }

    catAlg.addEventListener('click', function () {
      if (state.mode === 'alg') setMode('2d');
      else setMode('alg');
    });
    cat2d.addEventListener('click', function () {
      if (state.mode === '3d') setMode('2d');
      var open = s2d.hidden;
      s2d.hidden = !open; salg.hidden = true; sga.hidden = true; s3d.hidden = true;
      cat2d.classList.toggle('ativo', open || ui.tool !== 'move');
      catAlg.classList.remove('ativo');
      catGa.classList.remove('ativo');
      setTimeout(function () { vp.resize(); }, 20);
    });
    document.getElementById('lg-cat-3d').addEventListener('click', function () {
      setMode('3d');
    });
    document.getElementById('lg-back-2d').addEventListener('click', function () {
      setMode('2d');
    });
    catGa.addEventListener('click', function () {
      if (state.mode === '3d') setMode('2d');
      var open = sga.hidden;
      sga.hidden = !open; salg.hidden = true; s2d.hidden = true; s3d.hidden = true;
      catGa.classList.toggle('ativo', open);
      catAlg.classList.remove('ativo');
      cat2d.classList.toggle('ativo', ui.tool !== 'move');
      setTimeout(function () { vp.resize(); }, 20);
    });

    // Botões da barra 3D
    document.querySelectorAll('[data-add3d]').forEach(function (b) {
      b.addEventListener('click', function () { add3DObject(b.dataset.add3d); });
    });
    document.querySelectorAll('[data-view3d]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!vp3d) return;
        vp3d.setView(b.dataset.view3d);
        document.querySelectorAll('[data-view3d]').forEach(function (v) { v.classList.toggle('ativo', v === b); });
      });
    });
    document.getElementById('lg-3d-autorot').addEventListener('click', function (ev) {
      if (!vp3d) return;
      var on = !vp3d.autoRotate;
      vp3d.setAutoRotate(on);
      ev.currentTarget.classList.toggle('ativo', on);
    });
    document.getElementById('lg-3d-dims').addEventListener('click', function (ev) {
      if (!vp3d) return;
      vp3d.showDims = !vp3d.showDims;
      ev.currentTarget.classList.toggle('pill-on', vp3d.showDims);
      vp3d.render();
    });
    document.getElementById('lg-3d-grid').addEventListener('click', function (ev) {
      if (!vp3d) return;
      vp3d.showGrid = !vp3d.showGrid;
      ev.currentTarget.classList.toggle('pill-on', vp3d.showGrid);
      vp3d.render();
    });
    document.getElementById('lg-3d-axes').addEventListener('click', function (ev) {
      if (!vp3d) return;
      vp3d.showAxes = !vp3d.showAxes;
      ev.currentTarget.classList.toggle('pill-on', vp3d.showAxes);
      vp3d.render();
    });
    document.getElementById('lg-3d-clear').addEventListener('click', function () {
      state.objects3d = [];
      if (vp3d) { vp3d.objects = []; vp3d.render(); }
      render3DList();
      scheduleSave();
      toast('Cena 3D limpa');
    });

    // Controle da Seção Plana Horizontal z = k no 3D
    var sliceBtn = document.getElementById('lg-3d-slice-toggle');
    var sliceCtrl = document.getElementById('lg-3d-slice-ctrl');
    var sliceSlider = document.getElementById('lg-3d-slice-z');
    var sliceLbl = document.getElementById('lg-3d-slice-lbl');
    var sliceInfo = document.getElementById('lg-3d-slice-info');
    ui.update3DSliceInfo = function () {
      if (!sliceInfo || !vp3d || !vp3d.sliceEnabled) return;
      var zFmt = vp3d.sliceZ.toFixed(2).replace('.', ',');
      sliceLbl.textContent = 'z = ' + zFmt;
      var hits = [];
      if (L3D && typeof L3D.computeCrossSection === 'function') {
        state.objects3d.forEach(function (o) {
          var cs = L3D.computeCrossSection(o, vp3d.sliceZ);
          if (cs) hits.push(cs);
        });
      }
      sliceInfo.innerHTML = '';
      if (!hits.length) {
        sliceInfo.textContent = 'O plano z = ' + zFmt + ' não intercepta nenhum sólido visível.';
        return;
      }
      hits.forEach(function (cs) {
        var row = document.createElement('div');
        renderTex(row, cs.descLatex);
        sliceInfo.appendChild(row);
      });
    };
    if (sliceBtn && sliceCtrl && sliceSlider) {
      sliceBtn.addEventListener('click', function () {
        if (!vp3d) return;
        vp3d.sliceEnabled = !vp3d.sliceEnabled;
        sliceBtn.classList.toggle('ativo', vp3d.sliceEnabled);
        sliceBtn.textContent = vp3d.sliceEnabled ? 'Ativo' : 'Ativar';
        sliceCtrl.hidden = !vp3d.sliceEnabled;
        ui.update3DSliceInfo();
        vp3d.render();
      });
      sliceSlider.addEventListener('input', function () {
        if (!vp3d) return;
        vp3d.sliceZ = parseFloat(sliceSlider.value) || 0;
        ui.update3DSliceInfo();
        vp3d.render();
      });
    }

    // Atalhos completos e didáticos de Geometria Analítica
    document.querySelectorAll('[data-ga]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.ga;
        if (k === 'reta') {
          state.sliderMeta.m = { value: 1.5, min: -10, max: 10, step: 0.1, playing: false, dir: 1 };
          state.sliderMeta.n = { value: 1, min: -10, max: 10, step: 0.1, playing: false, dir: 1 };
          addExpression('y = m*x + n');
          addExpression('(0, n)', '#dc2626');
          toast('Reta y = mx + n com intercepto (0, n)');
        } else if (k === 'reta2pts') {
          var idA = G.makeId('pt'), idB = G.makeId('pt');
          state.geometry.push(
            { id: idA, type: 'point', x: -2, y: -1, label: 'A', color: '#1d4ed8', visible: true },
            { id: idB, type: 'point', x: 3, y: 2, label: 'B', color: '#1d4ed8', visible: true },
            { id: G.makeId('ln'), type: 'line', p1: idA, p2: idB, color: '#2563eb', visible: true },
            { id: G.makeId('md'), type: 'midpoint', p1: idA, p2: idB, label: 'M', color: '#f59e0b', visible: true }
          );
          vp.data.geometry = G.recompute(state.geometry);
          renderGeometryList(); vp.requestRender(); pushHistory();
          toast('Reta AB com ponto médio M');
        } else if (k === 'circ') {
          state.sliderMeta.h = { value: 1, min: -10, max: 10, step: 0.5, playing: false, dir: 1 };
          state.sliderMeta.k = { value: -1, min: -10, max: 10, step: 0.5, playing: false, dir: 1 };
          state.sliderMeta.r = { value: 3, min: 0.5, max: 10, step: 0.25, playing: false, dir: 1 };
          addExpression('(x - h)^2 + (y - k)^2 = r^2');
          addExpression('C = (h, k)', '#dc2626');
        } else if (k === 'elipse') {
          state.sliderMeta.a = { value: 5, min: 1, max: 10, step: 0.5, playing: false, dir: 1 };
          state.sliderMeta.b = { value: 3, min: 1, max: 10, step: 0.5, playing: false, dir: 1 };
          addExpression('x^2/a^2 + y^2/b^2 = 1');
          addExpression('F1 = (-sqrt(a^2 - b^2), 0)', '#dc2626');
          addExpression('F2 = (sqrt(a^2 - b^2), 0)', '#dc2626');
        } else if (k === 'hiperbole') {
          state.sliderMeta.a = { value: 2, min: 0.5, max: 8, step: 0.5, playing: false, dir: 1 };
          state.sliderMeta.b = { value: 2, min: 0.5, max: 8, step: 0.5, playing: false, dir: 1 };
          addExpression('x^2/a^2 - y^2/b^2 = 1');
          addExpression('y = (b/a)*x', '#64748b');
          addExpression('y = -(b/a)*x', '#64748b');
        } else if (k === 'parabola') {
          state.sliderMeta.a = { value: 0.5, min: -5, max: 5, step: 0.1, playing: false, dir: 1 };
          state.sliderMeta.b = { value: -1, min: -10, max: 10, step: 0.5, playing: false, dir: 1 };
          state.sliderMeta.c = { value: -2, min: -10, max: 10, step: 0.5, playing: false, dir: 1 };
          addExpression('y = a*x^2 + b*x + c');
          addExpression('V = (-b/(2a), a*(-b/(2a))^2 + b*(-b/(2a)) + c)', '#059669');
        } else if (k === 'vetor') {
          setTool('vector');
          toast('Clique na origem e extremidade do vetor');
        } else if (k === 'dist-pr') {
          var pr = PRESETS.find(function (x) { return x.id === 'em-ga-dist-pr'; });
          if (pr) loadPreset(pr);
        }
      });
    });

    document.getElementById('lg-add-expr').addEventListener('click', function () { addExpression(''); });
    document.getElementById('lg-add-note').addEventListener('click', function () { addNote(''); });
    document.getElementById('lg-add-table').addEventListener('click', addEditableTable);

    // Popover Configurações do Plano
    var btnGridCfg = document.getElementById('lg-btn-grid-cfg');
    var popGrid = document.getElementById('lg-grid-popover');
    var syncGridInputs = function () {
      document.getElementById('lg-cfg-grid').checked = state.settings.showGrid !== false;
      document.getElementById('lg-cfg-minor').checked = state.settings.showMinorGrid !== false;
      document.getElementById('lg-cfg-axes').checked = state.settings.showAxes !== false;
      document.getElementById('lg-cfg-nums').checked = state.settings.showNumbers !== false;
      document.getElementById('lg-cfg-lx').value = state.settings.labelX !== undefined ? state.settings.labelX : 'x';
      document.getElementById('lg-cfg-ly').value = state.settings.labelY !== undefined ? state.settings.labelY : 'y';
    };
    var applyGridCfg = function () {
      state.settings.showGrid = document.getElementById('lg-cfg-grid').checked;
      state.settings.showMinorGrid = document.getElementById('lg-cfg-minor').checked;
      state.settings.showAxes = document.getElementById('lg-cfg-axes').checked;
      state.settings.showNumbers = document.getElementById('lg-cfg-nums').checked;
      state.settings.labelX = document.getElementById('lg-cfg-lx').value;
      state.settings.labelY = document.getElementById('lg-cfg-ly').value;
      vp.gridSettings = {
        showGrid: state.settings.showGrid,
        showMinorGrid: state.settings.showMinorGrid,
        showAxes: state.settings.showAxes,
        showNumbers: state.settings.showNumbers,
        labelX: state.settings.labelX,
        labelY: state.settings.labelY
      };
      vp.requestRender();
      scheduleSave();
    };
    btnGridCfg.addEventListener('click', function (ev) {
      ev.stopPropagation();
      syncGridInputs();
      popGrid.hidden = !popGrid.hidden;
    });
    popGrid.addEventListener('click', function (ev) { ev.stopPropagation(); });
    ['lg-cfg-grid', 'lg-cfg-minor', 'lg-cfg-axes', 'lg-cfg-nums', 'lg-cfg-lx', 'lg-cfg-ly'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', applyGridCfg);
      document.getElementById(id).addEventListener('change', applyGridCfg);
    });
    document.getElementById('lg-toggle-kbd').addEventListener('click', function () {
      var kbd = document.getElementById('lg-desmos-kbd');
      setKeypadVisible(kbd.hidden);
    });
    // Montador Interativo de Sólidos 3D (com dimensões exatas e Empilhar ↑!)
    var bTypeSel = document.getElementById('lg-3d-b-type');
    var bFields = document.getElementById('lg-3d-b-fields');
    var bDraft = { a: 3, b: 2.5, c: 2, sides: 4, r: 1.8, h: 3.2, px: 0, py: 0, pz: 0, x1: 0, y1: 0, z1: 0, x2: 2, y2: 2, z2: 3, d: 3, expr: 'cos(sqrt(x^2 + y^2))', fx: '2*cos(t)', fy: '2*sen(t)', fz: 't/3', tMin: 0, tMax: 12.56, xMin: -3.5, xMax: 3.5, yMin: -3.5, yMax: 3.5, seg: 20 };
    var render3DBuilder = function () {
      var t = bTypeSel.value;
      bFields.innerHTML = '';
      var mk = function (lbl, key, step) {
        var wrap = document.createElement('label');
        wrap.className = 'lg-3d-ctrl-item';
        wrap.appendChild(document.createTextNode(lbl));
        var inp = document.createElement('input');
        inp.type = 'number'; inp.step = String(step || 0.5);
        inp.value = String(bDraft[key] !== undefined ? bDraft[key] : 0);
        inp.addEventListener('input', function () { var v = parseFloat(inp.value); if (isFinite(v)) bDraft[key] = v; });
        wrap.appendChild(inp); bFields.appendChild(wrap);
      };
      if (t === 'cube') { mk('Aresta', 'a', 0.5); mk('Pos Z', 'pz', 0.5); }
      else if (t === 'box') { mk('Comp a', 'a', 0.5); mk('Larg b', 'b', 0.5); mk('Alt c', 'c', 0.5); mk('Pos Z', 'pz', 0.5); }
      else if (t === 'prism' || t === 'pyramid') { mk('Lados', 'sides', 1); mk('Raio', 'r', 0.25); mk('Altura', 'h', 0.25); mk('Pos Z', 'pz', 0.5); }
      else if (t === 'cylinder' || t === 'cone') { mk('Raio r', 'r', 0.2); mk('Alt h', 'h', 0.2); mk('Pos Z', 'pz', 0.5); }
      else if (t === 'sphere') { mk('Raio r', 'r', 0.2); mk('Pos Z', 'pz', 0.5); }
      else if (t === 'surface') {
        var swB = document.createElement('label');
        swB.className = 'lg-3d-ctrl-item';
        swB.style.gridColumn = '1 / -1';
        swB.appendChild(document.createTextNode('z ='));
        var sInpB = document.createElement('input');
        sInpB.type = 'text';
        sInpB.style.cssText = 'flex:1;border:1px solid #c4b5fd;border-radius:5px;padding:0.18rem 0.35rem;font-size:0.74rem;font-family:ui-monospace,monospace;';
        sInpB.value = bDraft.expr;
        sInpB.addEventListener('input', function () { bDraft.expr = sInpB.value; });
        swB.appendChild(sInpB); bFields.appendChild(swB);
        var qRow = document.createElement('div');
        qRow.className = 'lg-poly-subchips';
        qRow.style.gridColumn = '1 / -1';
        [
          { lbl: 'Paraboloide', ex: '0.18*(x^2 + y^2)' },
          { lbl: 'Sela', ex: '0.16*(x^2 - y^2)' },
          { lbl: 'Onda', ex: 'cos(sqrt(x^2 + y^2))' },
          { lbl: 'Seno×Cos', ex: 'sin(x)*cos(y)' }
        ].forEach(function (sf) {
          var sb = document.createElement('button');
          sb.type = 'button'; sb.className = 'lg-extra-chip'; sb.textContent = sf.lbl;
          sb.addEventListener('click', function () { bDraft.expr = sf.ex; sInpB.value = sf.ex; });
          qRow.appendChild(sb);
        });
        bFields.appendChild(qRow);
        mk('Malha', 'seg', 2);
      }
      else if (t === 'curve3d') {
        ['fx', 'fy', 'fz'].forEach(function (ck, ci) {
          var cw = document.createElement('label');
          cw.className = 'lg-3d-ctrl-item';
          cw.style.gridColumn = '1 / -1';
          cw.appendChild(document.createTextNode(['x(t) =', 'y(t) =', 'z(t) ='][ci]));
          var cinp = document.createElement('input');
          cinp.type = 'text';
          cinp.style.cssText = 'flex:1;border:1px solid #93c5fd;border-radius:5px;padding:0.16rem 0.35rem;font-size:0.74rem;font-family:ui-monospace,monospace;';
          cinp.value = bDraft[ck];
          cinp.addEventListener('input', function () { bDraft[ck] = cinp.value; });
          cw.appendChild(cinp); bFields.appendChild(cw);
        });
        mk('t mín', 'tMin', 0.5); mk('t máx', 'tMax', 0.5);
      }
      else if (t === 'segment3d' || t === 'vector3d') { mk('x2', 'x2', 0.5); mk('y2', 'y2', 0.5); mk('z2', 'z2', 0.5); }
      else if (t === 'point3d') { mk('x', 'x2', 0.5); mk('y', 'y2', 0.5); mk('z', 'z2', 0.5); }
      else if (t === 'plane3d') { mk('a', 'a', 0.5); mk('b', 'b', 0.5); mk('c', 'c', 0.5); mk('d', 'd', 0.5); }
      if (['cube', 'box', 'prism', 'pyramid', 'cylinder', 'cone', 'sphere'].indexOf(t) !== -1) {
        mk('Pos X', 'px', 0.5); mk('Pos Y', 'py', 0.5);
      }
    };
    bTypeSel.addEventListener('change', render3DBuilder);
    render3DBuilder();

    document.getElementById('lg-3d-b-stack').addEventListener('click', function () {
      var topZ = 0;
      state.objects3d.forEach(function (o) {
        var h = o.type === 'cube' ? (o.a || 3) : (o.type === 'box' ? (o.c || 2) : (o.type === 'sphere' ? 2 * (o.r || 2) : (o.h || 0)));
        var t = (o.pz || 0) + h;
        if (t > topZ) topZ = t;
      });
      bDraft.px = 0; bDraft.py = 0; bDraft.pz = Number(topZ.toFixed(2));
      render3DBuilder();
      toast('Altura Z ajustada para empilhar em z = ' + P.fmtNum(bDraft.pz, 2));
    });

    document.getElementById('lg-3d-b-add').addEventListener('click', function () {
      var t = bTypeSel.value;
      var color = PALETTE[state.objects3d.length % PALETTE.length];
      var obj = Object.assign({ id: uid('o3d'), type: t, color: color, visible: true, unfold: 0, opacity: 0.42 }, bDraft);
      if (t === 'point3d') { obj.x = bDraft.x2; obj.y = bDraft.y2; obj.z = bDraft.z2; obj.label = 'P'; }
      if (t === 'sphere' && !obj.pz) obj.pz = obj.r; // repousa sobre o plano XY!
      state.objects3d.push(obj);
      if (vp3d) { vp3d.objects = state.objects3d; vp3d.render(); }
      render3DList();
      scheduleSave();
      toast((LABELS_3D[t] || t) + ' construído!');
    });

    // ---------------- Construtor Lateral de Polígonos & Triângulos (módulo externo) ----------------
    if (POLY_BUILDER && typeof POLY_BUILDER.mount === 'function') {
      var pbApi = POLY_BUILDER.mount({
        P: P,
        G: G,
        getState: function () { return state; },
        getVp: function () { return vp; },
        setMode: setMode,
        setTool: setTool,
        renderGeometryList: renderGeometryList,
        pushHistory: pushHistory,
        toast: toast
      });
      ui.openPolygonBuilder = pbApi.openPolygonBuilder;
      ui.editPolygon = pbApi.editPolygon;
    }

    var toggleSidebar = function (forceClosed) {
      var ws = document.getElementById('lg-workspace');
      if (!ws) return;
      if (typeof forceClosed === 'boolean') ws.classList.toggle('sidebar-closed', forceClosed);
      else ws.classList.toggle('sidebar-closed');
      setTimeout(function () {
        vp.resize();
        if (vp3d) vp3d.resize();
      }, 220);
    };
    document.getElementById('lg-sidebar-toggle').addEventListener('click', function () { toggleSidebar(); });
    var sbCloseBtn = document.getElementById('lg-sidebar-close');
    if (sbCloseBtn) sbCloseBtn.addEventListener('click', function () { toggleSidebar(true); });

    // ResizeObserver garante que tanto 2D quanto 3D acompanhem a largura ao recolher barra ou redimensionar!
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(function () {
        if (state.mode === '3d' && vp3d) vp3d.resize();
        else if (state.mode === '2d' && vp) vp.resize();
      }).observe(stage);
    }

    document.getElementById('lg-btn-snap').addEventListener('click', function () {
      state.settings.snapGrid = !state.settings.snapGrid;
      vp.snapGrid = state.settings.snapGrid;
      syncSettingButtons();
      toast(state.settings.snapGrid ? 'Snap na grade ativado' : 'Snap na grade desativado');
    });

    document.getElementById('lg-btn-pi').addEventListener('click', function () {
      state.settings.piAxis = !state.settings.piAxis;
      vp.piAxis = state.settings.piAxis;
      syncSettingButtons();
      vp.requestRender();
    });

    document.getElementById('lg-btn-aspect').addEventListener('click', function () {
      state.settings.lockAspect = !state.settings.lockAspect;
      vp.lockAspect = state.settings.lockAspect;
      if (vp.lockAspect) {
        vp.scaleY = vp.scaleX;
      }
      syncSettingButtons();
      vp.requestRender();
      toast(vp.lockAspect ? 'Escala travada em 1:1' : 'Escala livre (Shift+roda = X, Alt+roda = Y)');
    });

    document.getElementById('lg-btn-angle').addEventListener('click', function () {
      state.settings.angleMode = state.settings.angleMode === 'rad' ? 'deg' : 'rad';
      vp.angleMode = state.settings.angleMode;
      syncSettingButtons();
      recompileExpressions();
      vp.requestRender();
      toast(state.settings.angleMode === 'deg' ? 'Trigonometria em GRAUS' : 'Trigonometria em RADIANOS');
    });

    document.getElementById('lg-zoom-in').addEventListener('click', function () {
      if (state.mode === '3d' && vp3d) vp3d.zoomBy(1.22);
      else vp.zoomAt(vp.width * 0.5, vp.height * 0.5, 1.25, 'both');
    });
    document.getElementById('lg-zoom-out').addEventListener('click', function () {
      if (state.mode === '3d' && vp3d) vp3d.zoomBy(0.82);
      else vp.zoomAt(vp.width * 0.5, vp.height * 0.5, 0.8, 'both');
    });
    document.getElementById('lg-zoom-reset').addEventListener('click', function () {
      if (state.mode === '3d' && vp3d) vp3d.resetView();
      else vp.resetView();
    });

    var fsBtn = document.getElementById('lg-btn-fullscreen');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        if (!document.fullscreenElement) {
          var root = document.documentElement;
          if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
        } else if (document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      });
    }
    var cbChk = document.getElementById('lg-cfg-cb');
    if (cbChk) {
      var OKABE_ITO = ['#0072B2', '#D55E00', '#009E73', '#CC79A7', '#E69F00', '#56B4E9', '#000000', '#F0E442'];
      var STD_PAL = ['#2563eb', '#dc2626', '#059669', '#7c3aed', '#ea580c', '#0891b2', '#be185d', '#334155'];
      cbChk.addEventListener('change', function () {
        PALETTE = cbChk.checked ? OKABE_ITO.slice() : STD_PAL.slice();
        state.expressions.forEach(function (e, i) { if (e.type === 'expr' || e.type === 'table') e.color = PALETTE[i % PALETTE.length]; });
        state.geometry.forEach(function (g, i) { if (g.color) g.color = PALETTE[i % PALETTE.length]; });
        renderAllUI(); vp.requestRender();
        toast(cbChk.checked ? 'Paleta acessível (Okabe-Ito) ativada!' : 'Paleta padrão restaurada');
      });
    }
    document.getElementById('lg-btn-undo').addEventListener('click', undo);
    document.getElementById('lg-btn-redo').addEventListener('click', redo);
    var slPrev = document.getElementById('lg-slide-prev');
    var slNext = document.getElementById('lg-slide-next');
    var slAdd = document.getElementById('lg-slide-add');
    if (slPrev) slPrev.addEventListener('click', function () { switchToSlide(slideIdx - 1); });
    if (slNext) slNext.addEventListener('click', function () { switchToSlide(slideIdx + 1); });
    if (slAdd) slAdd.addEventListener('click', addNewSlide);
    document.getElementById('lg-btn-save').addEventListener('click', saveJSON);
    document.getElementById('lg-btn-load').addEventListener('click', function () {
      document.getElementById('lg-file-input').click();
    });
    document.getElementById('lg-file-input').addEventListener('change', function (ev) {
      if (ev.target.files && ev.target.files[0]) loadJSONFile(ev.target.files[0]);
      ev.target.value = '';
    });
    var doExportPng = function (scale) {
      var sc = scale || 2;
      if (IO && typeof IO.exportPNGHiRes === 'function') {
        IO.exportPNGHiRes(vp, vp3d, state.mode, sc, state.mode === '3d' ? 'lab-grafico-3d-cmat.png' : 'lab-grafico-cmat.png');
      } else if (state.mode === '3d' && vp3d) {
        vp3d.exportPNG('lab-grafico-3d-cmat.png', sc);
      } else {
        vp.exportPNG('lab-grafico-cmat.png', sc);
      }
      toast(sc >= 3 ? 'PNG alta resolução (3×) exportado!' : 'PNG exportado!');
    };
    var exportMenu = document.getElementById('lg-export-menu');
    document.getElementById('lg-btn-png').addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (!exportMenu) { doExportPng(2); return; }
      exportMenu.hidden = !exportMenu.hidden;
    });
    if (exportMenu) {
      exportMenu.addEventListener('click', function (ev) {
        var btn = ev.target.closest('button[data-export]');
        if (!btn) return;
        ev.stopPropagation();
        exportMenu.hidden = true;
        var modeEx = btn.dataset.export;
        if (modeEx === 'svg') {
          if (state.mode === '3d') {
            doExportPng(3);
            toast('No 3D, exportado em PNG alta resolução (3×)!');
          } else if (IO && typeof IO.exportSVG === 'function') {
            vp.angleMode = state.settings.angleMode;
            IO.exportSVG(vp, P, 'lab-grafico-cmat.svg');
            toast('SVG vetorial exportado!');
          }
        } else if (modeEx === 'png3') {
          doExportPng(3);
        } else {
          doExportPng(2);
        }
      });
    }
    var quickPngBtn = document.getElementById('lg-quick-png');
    if (quickPngBtn) quickPngBtn.addEventListener('click', function () { doExportPng(2); });
    document.getElementById('lg-btn-share').addEventListener('click', openShareModal);
    document.getElementById('lg-share-close').addEventListener('click', function () {
      document.getElementById('lg-share-modal').classList.remove('open');
    });
    document.getElementById('lg-share-copy').addEventListener('click', function () {
      var u = document.getElementById('lg-share-url').value;
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { toast('Link copiado!'); });
      else { document.getElementById('lg-share-url').select(); document.execCommand('copy'); toast('Link copiado!'); }
    });
    document.getElementById('lg-btn-clear').addEventListener('click', function () {
      askConfirm('Limpar palco?', 'Todas as expressões, notas e construções geométricas serão apagadas (você pode desfazer com Ctrl+Z).', function () {
        state.expressions = [];
        state.sliderMeta = {};
        state.geometry = [];
        ui.selectedCurveId = null;
        ui.pendingIds = [];
        recompileExpressions();
        renderAllUI();
        vp.requestRender();
        pushHistory();
      });
    });

    document.getElementById('lg-btn-presets').addEventListener('click', function () {
      ui.presetsOnlyAlg = false;
      renderPresetsGrid();
      document.getElementById('lg-presets-modal').classList.add('open');
    });
    document.getElementById('lg-presets-close').addEventListener('click', function () {
      document.getElementById('lg-presets-modal').classList.remove('open');
    });
    document.getElementById('lg-confirm-cancel').addEventListener('click', function () {
      document.getElementById('lg-confirm-modal').classList.remove('open');
      ui.confirmCb = null;
    });
    document.getElementById('lg-confirm-ok').addEventListener('click', function () {
      document.getElementById('lg-confirm-modal').classList.remove('open');
      if (ui.confirmCb) ui.confirmCb();
      ui.confirmCb = null;
    });

    document.addEventListener('click', function () {
      var changed = false;
      if (ui.openColorId) { ui.openColorId = null; renderExpressions(); changed = true; }
      if (ui.openGeomStyleId) { ui.openGeomStyleId = null; renderGeometryList(); changed = true; }
      var pg = document.getElementById('lg-grid-popover');
      if (pg && !pg.hidden) pg.hidden = true;
      var exm = document.getElementById('lg-export-menu');
      if (exm && !exm.hidden) exm.hidden = true;
      void changed;
    });

    buildMathKeyboard();
    buildPresetsModal();
    setupPointerEvents();
    setupKeyboardShortcuts();

    window.addEventListener('resize', function () {
      vp.resize();
      if (vp3d) vp3d.resize();
    });

    // Restaura cena via #aula=... (comprimido ou legado), ou ?preset=..., ou rascunho salvo
    var hashAula = (window.location.hash || '').match(/#(?:aula|state)=([A-Za-z0-9\-_.]+)/);
    var urlPreset = new URLSearchParams(window.location.search || '').get('preset');
    var foundPreset = urlPreset ? PRESETS.find(function (p) { return p.id === urlPreset; }) : null;

    var restoredHash = false;
    if (hashAula && IO && typeof IO.decodeSharePayloadSync === 'function') {
      var syncDecoded = IO.decodeSharePayloadSync(hashAula[1]);
      if (syncDecoded) {
        try {
          applySnapshot(syncDecoded);
          pushHistory();
          restoredHash = true;
        } catch (_) {}
      } else if (hashAula[1].indexOf('z.') === 0 && typeof IO.decodeSharePayload === 'function') {
        restoredHash = true;
        IO.decodeSharePayload(hashAula[1]).then(function (dec) {
          if (dec) {
            try { applySnapshot(dec); pushHistory(); toast('Cena carregada pelo link comprimido!'); } catch (_) {}
          }
        });
      }
    }

    if (restoredHash) {
      toast('Cena carregada pelo link!');
    } else if (foundPreset) {
      loadPreset(foundPreset);
    } else {
      var restored = false;
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          applySnapshot(raw);
          pushHistory();
          restored = true;
        }
      } catch (_) {}
      var quadPreset = PRESETS.find(function (p) { return p.id === 'quadratica'; }) || PRESETS[0];
      if (!restored && quadPreset) {
        loadPreset(quadPreset); // Quadrática e Δ como boas-vindas!
      } else if (!restored) {
        addExpression('y = x^2 - 2x - 3');
        pushHistory();
      }
    }

    syncSettingButtons();
  }

  // API pública para depuração/integração futura
  global.CMAT_LAB_APP = {
    getState: function () { return state; },
    getViewport: function () { return vp; },
    loadPresetById: function (id) {
      var p = PRESETS.find(function (x) { return x.id === id; });
      if (p) loadPreset(p);
    },
    addExpression: addExpression,
    setTool: setTool
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
