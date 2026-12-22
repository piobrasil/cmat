/* =========================================================================
   CMAT — Motor Reutilizável de Demonstrações Visuais & Animações Passo a Passo
   Suporta 2 modos automáticos:
     1) Embutido em Laboratório 7º/8º (#painel-lab-demo[data-cmat-demo="..."])
     2) Card Independente ([data-cmat-demo="..."]) para 9º ano e Teoria
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var REGISTRO = {};
  var INSTANCIAS = [];
  var CONTADOR_UID = 0;

  function el(tag, attrs, texto) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (typeof texto === 'string' || typeof texto === 'number') {
      node.textContent = String(texto);
    }
    return node;
  }

  function limpar(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function txt(parent, x, y, text, opts) {
    opts = opts || {};
    var node = el('text', {
      x: x,
      y: y,
      'text-anchor': opts.anchor || opts.anc || 'middle',
      'font-family': opts.font || "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': opts.size || opts.tam || 11,
      'font-weight': opts.weight || opts.peso || 700,
      fill: opts.fill || opts.cor || '#0f172a',
      opacity: opts.opacity
    }, text);
    if (opts.rotate) node.setAttribute('transform', opts.rotate);
    parent.appendChild(node);
    return node;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function easeInOut(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function subT(t, t0, t1) {
    if (t1 <= t0) return t >= t1 ? 1 : 0;
    return clamp((t - t0) / (t1 - t0), 0, 1);
  }

  function fmt(n, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') {
      return window.CMAT.fmtBr(n, c);
    }
    var num = Number(n);
    if (!isFinite(num)) return String(n);
    return num.toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function polyPts(arr) {
    return arr.map(function (p) {
      return Number(p[0]).toFixed(1) + ',' + Number(p[1]).toFixed(1);
    }).join(' ');
  }

  function arcPath(cx, cy, r, a0Deg, a1Deg, ccw) {
    var rad0 = a0Deg * Math.PI / 180;
    var rad1 = a1Deg * Math.PI / 180;
    var x0 = cx + r * Math.cos(rad0);
    var y0 = cy - r * Math.sin(rad0);
    var x1 = cx + r * Math.cos(rad1);
    var y1 = cy - r * Math.sin(rad1);
    var diff = Math.abs(a1Deg - a0Deg);
    var largeArc = diff > 180 ? 1 : 0;
    var sweep = ccw === false ? 1 : 0;
    return 'M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
           ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 ' + largeArc + ' ' + sweep +
           ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1);
  }

  function wedgePath(cx, cy, r, a0Deg, a1Deg) {
    var rad0 = a0Deg * Math.PI / 180;
    var rad1 = a1Deg * Math.PI / 180;
    var x0 = cx + r * Math.cos(rad0);
    var y0 = cy - r * Math.sin(rad0);
    var x1 = cx + r * Math.cos(rad1);
    var y1 = cy - r * Math.sin(rad1);
    var diff = a1Deg - a0Deg;
    while (diff < 0) diff += 360;
    while (diff >= 360) diff -= 360;
    var largeArc = diff > 180 ? 1 : 0;
    return 'M ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
           ' L ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
           ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 ' + largeArc + ' 0 ' +
           x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z';
  }

  var HELPERS = {
    NS: NS,
    el: el,
    limpar: limpar,
    txt: txt,
    lerp: lerp,
    clamp: clamp,
    easeInOut: easeInOut,
    subT: subT,
    fmt: fmt,
    polyPts: polyPts,
    arcPath: arcPath,
    wedgePath: wedgePath
  };

  function register(chave, definicao) {
    if (!chave || !definicao) return;
    REGISTRO[chave] = definicao;
  }

  function criarSvgPadrao(width, height) {
    var w = width || 460;
    var h = height || 320;
    var svg = el('svg', {
      'class': 'cmat-demo-svg',
      width: w,
      height: h,
      viewBox: '0 0 ' + w + ' ' + h,
      role: 'img',
      'aria-label': 'Demonstração visual animada'
    });
    svg.style.maxWidth = '100%';
    svg.style.height = 'auto';
    svg.appendChild(el('rect', {
      x: 8, y: 8, width: w - 16, height: h - 16, rx: 10,
      fill: '#ffffff', stroke: '#e2e8f0', 'stroke-width': 1.2
    }));
    var gCena = el('g', { 'class': 'cmat-demo-cena' });
    svg.appendChild(gCena);
    svg.appendChild(el('text', {
      x: w - 16,
      y: h - 12,
      'text-anchor': 'end',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': 10,
      'font-weight': 600,
      fill: '#64748b',
      opacity: 0.72
    }, 'Prof. Pedro Ivo Brasil'));
    return { svg: svg, gCena: gCena };
  }

  function montarInstancia(host) {
    if (!host || host.getAttribute('data-demo-montado') === '1') return;
    var chave = host.getAttribute('data-cmat-demo');
    var op = host.getAttribute('data-demo-op') || '';
    var rawDef = REGISTRO[chave];
    if (!rawDef) return;

    host.setAttribute('data-demo-montado', '1');
    var uid = 'demo-' + (CONTADOR_UID++);
    var embutido = host.id === 'painel-lab-demo';

    var state = {};
    var ctx = {
      uid: uid,
      op: op,
      chave: chave,
      host: host,
      state: state,
      helpers: HELPERS,
      embutido: embutido
    };

    var def = typeof rawDef === 'function' ? rawDef(ctx) : rawDef;
    if (!def) return;

    var controlsDef = typeof def.controles === 'function' ? def.controles(state, ctx) : (def.controles || []);
    if (typeof def.init === 'function') def.init(ctx);

    // Garante valores iniciais no state para todos os controles
    controlsDef.forEach(function (c) {
      if (state[c.id] === undefined && c.value !== undefined) {
        state[c.id] = c.value;
      }
    });

    // Cria/posiciona SVG e legenda
    var svgPack = criarSvgPadrao(def.width || 460, def.height || 320);
    var legEl = document.createElement('div');
    legEl.className = 'cmat-demo-legenda legenda-jarra';

    var controlesCol = document.createElement('div');
    controlesCol.className = 'cmat-demo-controles';

    var origSvgNodes = [];
    var labCard = null;

    if (embutido) {
      var split = host.closest('.lab-split');
      labCard = host.closest('.card') || host.closest('.tab-panel') || document;
      var vis = split ? split.querySelector('.lab-visual') : null;
      if (vis) {
        Array.prototype.slice.call(vis.children).forEach(function (ch) {
          if (ch.tagName && (ch.tagName.toLowerCase() === 'svg' || ch.classList.contains('legenda-jarra'))) {
            ch.setAttribute('data-demo-orig-el', '1');
            origSvgNodes.push({ node: ch, displayOrig: ch.style.display || '' });
          }
        });
        svgPack.svg.style.display = 'none';
        legEl.style.display = 'none';
        vis.appendChild(svgPack.svg);
        vis.appendChild(legEl);
      }
      host.innerHTML = '';
      if (def.titulo) {
        var hdr = document.createElement('div');
        hdr.className = 'cmat-demo-emb-hdr';
        hdr.innerHTML =
          '<span class="kicker" style="color:var(--purple); margin-bottom:0.15rem;">' + (def.kicker || 'Demonstração / Animação') + '</span>' +
          '<div style="font-size:0.96rem; font-weight:800; color:var(--text-main); margin-bottom:0.2rem;">' + def.titulo + '</div>' +
          (def.subtitulo ? '<p class="text-sec" style="font-size:0.82rem; margin:0 0 0.65rem;">' + def.subtitulo + '</p>' : '');
        host.appendChild(hdr);
      }
      host.appendChild(controlesCol);
    } else {
      host.classList.add('cmat-demo-card');
      host.innerHTML = '';
      var cab = document.createElement('div');
      cab.style.marginBottom = '0.85rem';
      cab.innerHTML =
        '<span class="kicker" style="color:var(--purple);">' + (def.kicker || 'Demonstração Visual Passo a Passo') + '</span>' +
        '<h2 class="card-title" style="margin-bottom:0.25rem;">' + (def.titulo || 'Demonstração Interativa') + '</h2>' +
        (def.subtitulo ? '<p class="text-sec" style="font-size:0.88rem; margin:0;">' + def.subtitulo + '</p>' : '');
      host.appendChild(cab);

      var splitDiv = document.createElement('div');
      splitDiv.className = 'lab-split';
      splitDiv.appendChild(controlesCol);

      var visDiv = document.createElement('div');
      visDiv.className = 'lab-visual';
      visDiv.style.display = 'flex';
      visDiv.style.flexDirection = 'column';
      visDiv.style.alignItems = 'center';
      visDiv.style.justifyContent = 'center';
      visDiv.style.padding = '0.9rem';
      visDiv.style.background = 'var(--bg-page)';
      visDiv.style.border = '1px solid var(--border)';
      visDiv.style.borderRadius = 'var(--radius-md)';
      visDiv.appendChild(svgPack.svg);
      visDiv.appendChild(legEl);
      splitDiv.appendChild(visDiv);
      host.appendChild(splitDiv);
    }

    // Constrói controles específicos da demonstração (opções + sliders)
    var rangeInputs = {};
    var rangeLabels = {};
    var optionGroups = {};

    function obterEtapas() {
      var arr = typeof def.etapas === 'function' ? def.etapas(state, ctx) : (def.etapas || []);
      if (!arr.length) {
        return [{ t: 0, titulo: 'Início', texto: '', formula: '' }, { t: 1, titulo: 'Conclusão', texto: '', formula: '' }];
      }
      return arr;
    }

    function criarControlesEspecificos() {
      controlsDef.forEach(function (c) {
        if (c.tipo === 'opcoes') {
          var wrap = document.createElement('div');
          wrap.className = 'cmat-demo-opt-group';
          if (c.label) {
            var lbl = document.createElement('div');
            lbl.className = 'cmat-demo-opt-label';
            lbl.textContent = c.label;
            wrap.appendChild(lbl);
          }
          var row = document.createElement('div');
          row.className = 'cmat-demo-pills';
          var botoes = [];
          (c.opcoes || []).forEach(function (o) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn btn-outline btn-sm' + (String(state[c.id]) === String(o.valor) ? ' ativo' : '');
            b.setAttribute('data-val', String(o.valor));
            b.textContent = o.rotulo;
            b.addEventListener('click', function () {
              pausar();
              state[c.id] = o.valor;
              botoes.forEach(function (x) { x.classList.toggle('ativo', x === b); });
              if (typeof c.onChange === 'function') c.onChange(o.valor, state, ctx);
              if (typeof def.onControlChange === 'function') def.onControlChange(c.id, o.valor, state, ctx);
              definirT(0);
            });
            botoes.push(b);
            row.appendChild(b);
          });
          optionGroups[c.id] = botoes;
          wrap.appendChild(row);
          controlesCol.appendChild(wrap);
        } else {
          var cg = document.createElement('div');
          cg.className = 'ctrl-group';
          var ch = document.createElement('div');
          ch.className = 'ctrl-header';
          var spLbl = document.createElement('span');
          if (c.cor) spLbl.style.color = 'var(--' + c.cor + ')';
          spLbl.innerHTML = c.label;
          var spVal = document.createElement('span');
          spVal.className = 'ctrl-val' + (c.cor && c.cor !== 'blue' ? ' ' + c.cor : '');
          spVal.id = uid + '-val-' + c.id;
          var inp = document.createElement('input');
          inp.type = 'range';
          inp.id = uid + '-rng-' + c.id;
          if (c.cor && c.cor !== 'blue') inp.className = 'range-' + c.cor;
          inp.min = String(c.min);
          inp.max = String(c.max);
          inp.step = String(c.step || 1);
          inp.value = String(state[c.id]);

          function atualizarLabel() {
            var v = Number(state[c.id]);
            spVal.textContent = (c.formatar ? c.formatar(v, state) : (fmt(v, c.casas || 0) + (c.unit || '')));
          }
          atualizarLabel();

          inp.addEventListener('input', function () {
            var v = Number(inp.value);
            state[c.id] = v;
            if (typeof def.onControlChange === 'function') def.onControlChange(c.id, v, state, ctx);
            // Sincroniza outros sliders caso onControlChange tenha limitado valores
            Object.keys(rangeInputs).forEach(function (k) {
              if (state[k] !== undefined && Number(rangeInputs[k].value) !== Number(state[k])) {
                rangeInputs[k].value = String(state[k]);
              }
              if (rangeLabels[k]) rangeLabels[k]();
            });
            renderAtual();
          });

          rangeInputs[c.id] = inp;
          rangeLabels[c.id] = atualizarLabel;
          ch.appendChild(spLbl);
          ch.appendChild(spVal);
          cg.appendChild(ch);
          cg.appendChild(inp);
          controlesCol.appendChild(cg);
        }
      });
    }

    criarControlesEspecificos();

    // Barra de Timeline
    var bar = document.createElement('div');
    bar.className = 'cmat-demo-timeline';
    var btnPlay = document.createElement('button');
    btnPlay.type = 'button';
    btnPlay.className = 'btn btn-blue btn-sm';
    btnPlay.id = uid + '-play';
    btnPlay.textContent = '▶ Animar';

    var btnPrev = document.createElement('button');
    btnPrev.type = 'button';
    btnPrev.className = 'btn btn-outline btn-sm';
    btnPrev.id = uid + '-prev';
    btnPrev.textContent = '← Passo';

    var btnNext = document.createElement('button');
    btnNext.type = 'button';
    btnNext.className = 'btn btn-outline btn-sm';
    btnNext.id = uid + '-next';
    btnNext.textContent = 'Passo →';

    var btnReset = document.createElement('button');
    btnReset.type = 'button';
    btnReset.className = 'btn btn-outline btn-sm';
    btnReset.id = uid + '-reset';
    btnReset.textContent = '↺';
    btnReset.title = 'Reiniciar demonstração';

    bar.appendChild(btnPlay);
    bar.appendChild(btnPrev);
    bar.appendChild(btnNext);
    bar.appendChild(btnReset);
    controlesCol.appendChild(bar);

    // Slider de progresso
    var progGroup = document.createElement('div');
    progGroup.className = 'ctrl-group';
    var progHdr = document.createElement('div');
    progHdr.className = 'ctrl-header';
    var progLbl = document.createElement('span');
    progLbl.textContent = 'Progresso da animação';
    var progVal = document.createElement('span');
    progVal.className = 'ctrl-val purple';
    progVal.id = uid + '-prog-val';
    progVal.textContent = '0%';
    var rngProg = document.createElement('input');
    rngProg.type = 'range';
    rngProg.className = 'range-purple';
    rngProg.id = uid + '-prog';
    rngProg.min = '0';
    rngProg.max = '100';
    rngProg.step = '0.5';
    rngProg.value = '0';
    progHdr.appendChild(progLbl);
    progHdr.appendChild(progVal);
    progGroup.appendChild(progHdr);
    progGroup.appendChild(rngProg);
    controlesCol.appendChild(progGroup);

    // Caixa de etapa atual + legenda
    var stepBox = document.createElement('div');
    stepBox.className = 'cmat-demo-step-box';
    var stepBadge = document.createElement('div');
    stepBadge.className = 'cmat-demo-step-badge';
    var stepTitle = document.createElement('div');
    stepTitle.className = 'cmat-demo-step-title';
    var stepText = document.createElement('div');
    stepText.className = 'cmat-demo-step-text';
    var stepFormula = document.createElement('div');
    stepFormula.className = 'cmat-demo-formula';
    stepBox.appendChild(stepBadge);
    stepBox.appendChild(stepTitle);
    stepBox.appendChild(stepText);
    stepBox.appendChild(stepFormula);
    controlesCol.appendChild(stepBox);

    var tAtual = 0;
    var rafId = null;
    var ultimoTs = null;
    var duracaoMs = def.duracaoMs || 5500;
    var alvoT = null;
    var duracaoAlvoMs = 450;

    function etapaAtiva(t) {
      var etapas = obterEtapas();
      var idx = 0;
      for (var i = 0; i < etapas.length; i++) {
        if (t >= etapas[i].t - 0.015) idx = i;
      }
      return { idx: idx, total: etapas.length, etapa: etapas[idx] };
    }

    function renderAtual() {
      rngProg.value = String(Math.round(tAtual * 1000) / 10);
      progVal.textContent = Math.round(tAtual * 100) + '%';

      limpar(svgPack.gCena);
      if (typeof def.render === 'function') {
        def.render(tAtual, state, svgPack.gCena, HELPERS, ctx);
      }

      var legHtml = typeof def.legenda === 'function' ? def.legenda(state, tAtual, ctx) : (def.legenda || '');
      legEl.innerHTML = legHtml;

      var info = etapaAtiva(tAtual);
      stepBadge.textContent = 'Etapa ' + (info.idx + 1) + ' de ' + info.total;
      stepTitle.innerHTML = info.etapa.titulo || '';
      stepText.innerHTML = info.etapa.texto || '';
      if (info.etapa.formula) {
        stepFormula.innerHTML = info.etapa.formula;
        stepFormula.style.display = '';
      } else {
        stepFormula.style.display = 'none';
      }

      btnPrev.disabled = info.idx <= 0 && tAtual <= 0.01;
      btnNext.disabled = info.idx >= info.total - 1 && tAtual >= 0.99;
    }

    function pausar() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ultimoTs = null;
      alvoT = null;
      btnPlay.textContent = '▶ Animar';
    }

    function definirT(novoT) {
      tAtual = clamp(novoT, 0, 1);
      renderAtual();
    }

    function tick(ts) {
      if (ultimoTs === null) ultimoTs = ts;
      var dt = Math.min(80, ts - ultimoTs);
      ultimoTs = ts;

      if (alvoT !== null) {
        var passo = dt / duracaoAlvoMs;
        if (Math.abs(alvoT - tAtual) <= passo) {
          tAtual = alvoT;
          alvoT = null;
          renderAtual();
          pausar();
          return;
        }
        tAtual += (alvoT > tAtual ? passo : -passo);
        renderAtual();
        rafId = requestAnimationFrame(tick);
        return;
      }

      tAtual = clamp(tAtual + dt / duracaoMs, 0, 1);
      renderAtual();
      if (tAtual >= 1) {
        pausar();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    function iniciarAnimacao() {
      if (rafId !== null && alvoT === null) {
        pausar();
        return;
      }
      if (tAtual >= 0.99) tAtual = 0;
      alvoT = null;
      ultimoTs = null;
      btnPlay.textContent = '⏸ Pausar';
      rafId = requestAnimationFrame(tick);
    }

    function animarAte(destinoT) {
      pausar();
      destinoT = clamp(destinoT, 0, 1);
      if (Math.abs(destinoT - tAtual) < 0.005) {
        definirT(destinoT);
        return;
      }
      alvoT = destinoT;
      duracaoAlvoMs = Math.max(260, Math.abs(destinoT - tAtual) * 900);
      ultimoTs = null;
      btnPlay.textContent = '⏸ Pausar';
      rafId = requestAnimationFrame(tick);
    }

    btnPlay.addEventListener('click', iniciarAnimacao);
    btnReset.addEventListener('click', function () {
      pausar();
      definirT(0);
    });
    btnPrev.addEventListener('click', function () {
      var etapas = obterEtapas();
      var info = etapaAtiva(tAtual);
      var targetIdx = Math.max(0, tAtual > etapas[info.idx].t + 0.06 ? info.idx : info.idx - 1);
      animarAte(etapas[targetIdx].t);
    });
    btnNext.addEventListener('click', function () {
      var etapas = obterEtapas();
      var info = etapaAtiva(tAtual);
      var targetIdx = Math.min(etapas.length - 1, info.idx + 1);
      animarAte(etapas[targetIdx].t);
    });
    rngProg.addEventListener('input', function () {
      pausar();
      definirT(Number(rngProg.value) / 100);
    });

    // Renderização inicial
    renderAtual();

    // Conecta alternância de modo para painéis embutidos no 7º/8º ano
    if (embutido && labCard) {
      var btnsModo = labCard.querySelectorAll('.btn-lab-modo');
      btnsModo.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var m = btn.getAttribute('data-modo');
          if (m === 'demo') {
            host.style.display = '';
            svgPack.svg.style.display = '';
            legEl.style.display = legEl.innerHTML ? '' : 'none';
            origSvgNodes.forEach(function (item) { item.node.style.display = 'none'; });
            renderAtual();
          } else {
            pausar();
            host.style.display = 'none';
            svgPack.svg.style.display = 'none';
            legEl.style.display = 'none';
            origSvgNodes.forEach(function (item) { item.node.style.display = item.displayOrig; });
          }
        });
      });
    }

    INSTANCIAS.push({ host: host, pausar: pausar, render: renderAtual });
  }

  function montarTodos() {
    var nodes = document.querySelectorAll('[data-cmat-demo]');
    Array.prototype.forEach.call(nodes, montarInstancia);
  }

  function pausarTodas() {
    INSTANCIAS.forEach(function (inst) { inst.pausar(); });
  }

  document.addEventListener('DOMContentLoaded', montarTodos);
  window.addEventListener('cmat:aba-alterada', function () { pausarTodas(); });

  window.CMAT_DEMO = {
    register: register,
    montarTodos: montarTodos,
    pausarTodas: pausarTodas,
    helpers: HELPERS
  };
})();
