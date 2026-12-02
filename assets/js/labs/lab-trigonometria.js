/* =========================================================================
   CMAT — Laboratório Interativo: Seno, Cosseno e Tangente (Mód. 97)
   3 Estações: 1) Invariância por Escala & Complementares  2) Rampa & Identidade  3) Desafio
   Livro 5 • Grupo 6 • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  function byId(id) { return document.getElementById(id); }
  function elSvg(tag, attrs, texto) {
    var el = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    if (typeof texto === 'string') el.textContent = texto;
    return el;
  }
  function limpar(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function fmt(n, c) {
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') return window.CMAT.fmtBr(n, c);
    return Number(n).toFixed(c || 2).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }
  function textoSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11.5, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function iniciar() {
    var svg = byId('svg-trigonometria');
    if (!svg) return;

    var gCena = byId('tr-cena');
    var btnsEst = document.querySelectorAll('.btn-tr-estacao');
    var pM1 = byId('tr-painel-m1');
    var pM2 = byId('tr-painel-m2');
    var pM3 = byId('tr-painel-m3');
    var legBox = byId('tr-legenda');

    var m1 = { theta: 37, escala: 1.4, refComp: false };
    var rngTheta = byId('rng-tr-theta');
    var rngEsc = byId('rng-tr-esc');
    var valTheta = byId('val-tr-theta');
    var valEsc = byId('val-tr-esc');
    var btnComp = byId('btn-tr-comp');
    var outRazoes = byId('tr-m1-razoes');
    var outLados = byId('tr-m1-lados');

    function desenharMalhaTri(cfg) {
      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = cfg.xMin; gx <= cfg.xMax; gx++) {
        gCena.appendChild(elSvg('line', {
          x1: cfg.px(gx), y1: cfg.y0, x2: cfg.px(gx), y2: cfg.y0 + cfg.h,
          stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.4 : 0.85
        }));
      }
      for (var gy = cfg.yMin; gy <= cfg.yMax; gy++) {
        gCena.appendChild(elSvg('line', {
          x1: cfg.x0, y1: cfg.py(gy), x2: cfg.x0 + cfg.w, y2: cfg.py(gy),
          stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.4 : 0.85
        }));
      }
      var ay = cfg.py(0), ax = cfg.px(0);
      gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: ay, x2: cfg.x0 + cfg.w, y2: ay, stroke: '#334155', 'stroke-width': 1.5 }));
      gCena.appendChild(elSvg('line', { x1: ax, y1: cfg.y0 + cfg.h, x2: ax, y2: cfg.y0, stroke: '#334155', 'stroke-width': 1.5 }));
      for (var tx = 2; tx <= cfg.xMax; tx += 2) {
        gCena.appendChild(elSvg('line', { x1: cfg.px(tx), y1: ay - 3, x2: cfg.px(tx), y2: ay + 3, stroke: '#475569', 'stroke-width': 1.1 }));
        textoSvg(gCena, cfg.px(tx), ay + 13, String(tx), '#475569', 9, 600);
      }
      for (var ty = 2; ty <= cfg.yMax; ty += 2) {
        gCena.appendChild(elSvg('line', { x1: ax - 3, y1: cfg.py(ty), x2: ax + 3, y2: cfg.py(ty), stroke: '#475569', 'stroke-width': 1.1 }));
        textoSvg(gCena, ax - 6, cfg.py(ty) + 3, String(ty), '#475569', 9, 600, 'end');
      }
      textoSvg(gCena, ax - 5, ay + 12, '0', '#475569', 9, 700, 'end');
    }

    function renderM1() {
      var ang = m1.refComp ? (90 - m1.theta) : m1.theta;
      var k = m1.escala;
      var rad = (m1.theta * Math.PI) / 180;
      var hip = 5 * k;
      var caBase = hip * Math.cos(rad);
      var coVert = hip * Math.sin(rad);

      // De acordo com o ângulo de referência (θ na base ou 90°-θ no topo)
      var co = m1.refComp ? caBase : coVert;
      var ca = m1.refComp ? coVert : caBase;
      var sVal = co / hip;
      var cVal = ca / hip;
      var tVal = co / ca;

      if (valTheta) valTheta.textContent = m1.theta + '° (ref: ' + ang + '°)';
      if (valEsc) valEsc.textContent = fmt(k, 1) + '×';
      if (btnComp) {
        btnComp.textContent = m1.refComp
          ? 'Referência ativa: Complementar (' + ang + '°) — Voltar para θ'
          : 'Trocar Referência para Complementar (' + (90 - m1.theta) + '°)';
      }

      if (outRazoes) {
        outRazoes.innerHTML =
          '• <strong style="color:var(--red);">sen(' + ang + '°)</strong> = <span class="frac"><span class="num">' + fmt(co, 2) + '</span><span class="den">' + fmt(hip, 2) + '</span></span> = <strong>' + fmt(sVal, 4) + '</strong>' +
          '<br/>• <strong style="color:var(--green);">cos(' + ang + '°)</strong> = <span class="frac"><span class="num">' + fmt(ca, 2) + '</span><span class="den">' + fmt(hip, 2) + '</span></span> = <strong>' + fmt(cVal, 4) + '</strong>' +
          '<br/>• <strong style="color:var(--purple);">tg(' + ang + '°)</strong> = <span class="frac"><span class="num">' + fmt(co, 2) + '</span><span class="den">' + fmt(ca, 2) + '</span></span> = <strong>' + fmt(tVal, 4) + '</strong>';
      }
      if (outLados) {
        outLados.innerHTML =
          '<strong>Escala k = ' + fmt(k, 1) + '×:</strong> Hipotenusa = ' + fmt(hip, 2) + ', Cateto Oposto = ' + fmt(co, 2) + ', Cateto Adjacente = ' + fmt(ca, 2) +
          '.<br/>Observe: multiplicar os 3 lados por <strong>k</strong> mantém <strong>sen, cos e tg intactos</strong>! ' +
          (m1.refComp ? 'E note o efeito espelho: <strong>sen(' + ang + '°) = cos(' + m1.theta + '°)</strong>!' : '');
      }

      limpar(gCena);
      // Malha 100% isotrópica (1:1 em X e Y) para preservar o ângulo θ real sem distorção
      var xMaxIso = Math.max(13, Math.ceil(caBase + 3.2));
      var yMaxIso = Math.max(11, Math.ceil(coVert + 1.5));
      var wPlot = 356, hPlot = 292;
      var escIso = Math.min(wPlot / (xMaxIso + 1), hPlot / (yMaxIso + 1));
      var xSpan = wPlot / escIso;
      var ySpan = hPlot / escIso;
      var cfg = {
        x0: 42, y0: 26, w: wPlot, h: hPlot,
        xMin: -1, xMax: Math.floor(xSpan - 1),
        yMin: -1, yMax: Math.floor(ySpan - 1),
        px: function (x) { return 42 + (x + 1) * escIso; },
        py: function (y) { return 26 + hPlot - (y + 1) * escIso; }
      };
      desenharMalhaTri(cfg);

      var pA = [0, 0], pB = [caBase, 0], pC = [caBase, coVert];
      gCena.appendChild(elSvg('polygon', {
        points: cfg.px(pA[0]) + ',' + cfg.py(pA[1]) + ' ' + cfg.px(pB[0]) + ',' + cfg.py(pB[1]) + ' ' + cfg.px(pC[0]) + ',' + cfg.py(pC[1]),
        fill: 'rgba(37,99,235,0.1)', stroke: 'none'
      }));

      // Lados coloridos conforme papel (CO = vermelho, CA = verde, Hip = azul)
      var corBase = m1.refComp ? '#dc2626' : '#16a34a';
      var corVert = m1.refComp ? '#16a34a' : '#dc2626';
      gCena.appendChild(elSvg('line', { x1: cfg.px(0), y1: cfg.py(0), x2: cfg.px(caBase), y2: cfg.py(0), stroke: corBase, 'stroke-width': 3.2 }));
      gCena.appendChild(elSvg('line', { x1: cfg.px(caBase), y1: cfg.py(0), x2: cfg.px(caBase), y2: cfg.py(coVert), stroke: corVert, 'stroke-width': 3.2 }));
      gCena.appendChild(elSvg('line', { x1: cfg.px(0), y1: cfg.py(0), x2: cfg.px(caBase), y2: cfg.py(coVert), stroke: '#2563eb', 'stroke-width': 3.2 }));

      // Ângulo reto em B
      gCena.appendChild(elSvg('rect', { x: cfg.px(caBase) - 11, y: cfg.py(0) - 11, width: 11, height: 11, fill: 'none', stroke: '#334155', 'stroke-width': 1.4 }));

      // Destaque do ângulo de referência ativo
      if (!m1.refComp) {
        gCena.appendChild(elSvg('circle', { cx: cfg.px(0), cy: cfg.py(0), r: 16, fill: 'rgba(124,58,237,0.18)', stroke: '#7c3aed', 'stroke-width': 1.8 }));
        textoSvg(gCena, cfg.px(0) + 28, cfg.py(0) - 7, m1.theta + '°', '#6d28d9', 11.5, 800);
      } else {
        gCena.appendChild(elSvg('circle', { cx: cfg.px(caBase), cy: cfg.py(coVert), r: 16, fill: 'rgba(124,58,237,0.18)', stroke: '#7c3aed', 'stroke-width': 1.8 }));
        textoSvg(gCena, cfg.px(caBase) - 24, cfg.py(coVert) + 18, ang + '°', '#6d28d9', 11.5, 800);
      }

      textoSvg(gCena, cfg.px(caBase / 2), cfg.py(0) + 16, (m1.refComp ? 'CO = ' : 'CA = ') + fmt(caBase, 2), corBase, 10.5, 800);
      textoSvg(gCena, cfg.px(caBase) + 8, cfg.py(coVert / 2), (m1.refComp ? 'CA=' : 'CO=') + fmt(coVert, 2), corVert, 10.2, 800, 'start');
      textoSvg(gCena, cfg.px(caBase / 2) - 14, cfg.py(coVert / 2) - 8, 'Hip = ' + fmt(hip, 2), '#1d4ed8', 10.8, 800);
    }

    /* ===================================================================
       ESTAÇÃO 2: SIMULADOR DE RAMPA & IDENTIDADE FUNDAMENTAL
       =================================================================== */
    var m2 = { alt: 1.5, base: 18 };
    var rngAlt = byId('rng-tr-alt');
    var rngBase = byId('rng-tr-base');
    var valAlt = byId('val-tr-alt');
    var valBase = byId('val-tr-base');
    var outRampa = byId('tr-m2-rampa');
    var outIdent = byId('tr-m2-ident');

    function renderM2() {
      var h = m2.alt, b = m2.base;
      var hip = Math.sqrt(h * h + b * b);
      var incl = (h / b) * 100;
      var ang = (Math.atan2(h, b) * 180) / Math.PI;
      var s = h / hip, c = b / hip, t = h / b;

      if (valAlt) valAlt.textContent = fmt(h, 2) + ' m';
      if (valBase) valBase.textContent = fmt(b, 1) + ' m';

      if (outRampa) {
        var okNorma = incl <= 8.335;
        outRampa.className = okNorma ? 'passo conclusao visivel' : 'alerta-conceitual';
        outRampa.style.display = 'block';
        outRampa.innerHTML =
          '<strong>Inclinação = tg(α) = ' + fmt(incl, 2) + '%</strong> (α ≈ ' + fmt(ang, 1) + '°)<br/>' +
          (okNorma ? '✓ Dentro do limite de acessibilidade NBR 9050 (≤ 8,33%).' : '✕ Acima de 8,33%! Aumente a base horizontal ou reduza o desnível.');
      }
      if (outIdent) {
        outIdent.innerHTML =
          '• <strong>sen²(α) + cos²(α)</strong> = ' + fmt(s * s, 4) + ' + ' + fmt(c * c, 4) + ' = <strong style="color:var(--green);">1,0000</strong> ✓' +
          '<br/>• <strong>sen(α) / cos(α)</strong> = ' + fmt(s / c, 4) + ' = <strong>tg(α)</strong> ✓';
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 26, width: 372, height: 292, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 52, 'RAMPA DE ACESSIBILIDADE • INCLINAÇÃO = tg(α)', '#1e293b', 11.5, 800);

      var x0 = 52, y0 = 252, wMax = 248, hEsc = Math.min(140, Math.max(18, (h / b) * wMax * 1.3));
      gCena.appendChild(elSvg('polygon', {
        points: x0 + ',' + y0 + ' ' + (x0 + wMax) + ',' + y0 + ' ' + (x0 + wMax) + ',' + (y0 - hEsc),
        fill: incl <= 8.335 ? 'rgba(22,163,74,0.18)' : 'rgba(220,38,38,0.18)',
        stroke: incl <= 8.335 ? '#16a34a' : '#dc2626', 'stroke-width': 2.5
      }));
      textoSvg(gCena, x0 + wMax / 2, y0 + 20, 'Base = ' + fmt(b, 1) + ' m', '#334155', 11.5, 800);
      textoSvg(gCena, x0 + wMax + 8, y0 - hEsc / 2 + 4, 'h = ' + fmt(h, 2) + ' m', '#dc2626', 10.8, 800, 'start');
      textoSvg(gCena, x0 + wMax / 2 - 14, y0 - hEsc / 2 - 10, 'Rampa = ' + fmt(hip, 2) + ' m', '#1d4ed8', 11, 800);
      textoSvg(gCena, x0 + 48, y0 - 8, 'α ≈ ' + fmt(ang, 1) + '°', '#6d28d9', 11, 800);
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO SOH-CAH-TOA EM TRIÂNGULOS ROTACIONADOS
       =================================================================== */
    var desafios = [
      { info: 'Ângulo α = 30°, Hipotenusa = 14 cm, Incógnita x = Cateto Oposto a α', perg: 'Qual razão trigonométrica calcula x diretamente?', opcoes: ['Seno (sen 30° = x / 14)', 'Cosseno (cos 30° = x / 14)', 'Tangente (tg 30° = x / 14)', 'Pitágoras direto'], certa: 0, dica: 'Temos a Hipotenusa e queremos o Cateto Oposto → SOH!', exp: 'sen 30° = x/14 ⇒ 0,5 = x/14 ⇒ x = 7 cm.' },
      { info: 'Ângulo β, Cateto Adjacente = 12 m, Cateto Oposto = 5 m', perg: 'Quanto vale tg(β)?', opcoes: ['5 / 12', '12 / 5', '5 / 13', '12 / 13'], certa: 0, dica: 'TOA: Tangente = Cateto Oposto / Cateto Adjacente (não envolve a hipotenusa!).', exp: 'tg(β) = CO / CA = 5 / 12.' },
      { info: 'Sabendo que sen(θ) = 0,6 em um triângulo retângulo', perg: 'Quanto vale cos(90° − θ)?', opcoes: ['0,6', '0,4', '0,8', '1,0'], certa: 0, dica: 'Ângulos complementares trocam seno por cosseno!', exp: 'Para todo ângulo agudo θ, cos(90° − θ) = sen(θ) = 0,6.' },
      { info: 'Ângulo θ com cos(θ) = 0,8 e Hipotenusa = 20 cm', perg: 'Quanto mede o Cateto Adjacente a θ?', opcoes: ['16 cm', '25 cm', '12 cm', '4 cm'], certa: 0, dica: 'CAH: cos(θ) = CA / Hipotenusa.', exp: '0,8 = CA / 20 ⇒ CA = 16 cm.' },
      { info: 'Triângulo com sen(α) = 3/5 e cos(α) = 4/5', perg: 'Quanto vale tg(α)?', opcoes: ['3 / 4', '4 / 3', '7 / 5', '12 / 25'], certa: 0, dica: 'Use a relação tg(α) = sen(α) / cos(α).', exp: '(3/5) ÷ (4/5) = 3/4.' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('tr-d-eq'), elDPerg = byId('tr-d-perg'), elDOps = byId('tr-d-opcoes'), elDFeed = byId('tr-d-feed'), elDPlacar = byId('tr-d-placar');
    var btnDDica = byId('btn-tr-dica'), btnDProx = byId('btn-tr-prox');

    function carregarDesafio() {
      var d = desafios[dIdx]; dDone = false;
      if (elDEq) elDEq.textContent = d.info;
      if (elDPerg) elDPerg.textContent = 'Desafio ' + (dIdx + 1) + '/' + desafios.length + ': ' + d.perg;
      if (elDFeed) { elDFeed.style.display = 'none'; elDFeed.innerHTML = ''; }
      if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAc + ' / ' + desafios.length;

      var itens = d.opcoes.map(function (t, i) { return { t: t, ok: i === d.certa }; });
      for (var i = itens.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = itens[i]; itens[i] = itens[j]; itens[j] = tmp;
      }
      if (elDOps) {
        elDOps.innerHTML = '';
        itens.forEach(function (it) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'btn btn-outline btn-sm'; b.style.textAlign = 'left'; b.textContent = it.t;
          b.addEventListener('click', function () {
            if (dDone) return; dDone = true;
            if (it.ok) {
              dAc++; b.style.background = '#dcfce7'; b.style.borderColor = '#16a34a'; b.style.color = '#14532d';
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Correto!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Reveja a razão:</strong> ' + d.exp; }
            }
            if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAc + ' / ' + desafios.length;
            desenharCenaD(d);
          });
          elDOps.appendChild(b);
        });
      }
      desenharCenaD(d);
    }

    function desenharCenaD(d) {
      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 26, y: 26, width: 368, height: 292, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 58, 'SOH-CAH-TOA • ESCOLHA A RAZÃO CERTA', '#1d4ed8', 11.5, 800);
      gCena.appendChild(elSvg('polygon', { points: '110,166 295,120 265,180', fill: '#ede9fe', stroke: '#6d28d9', 'stroke-width': 2 }));
      textoSvg(gCena, 210, 212, d.info, '#0f172a', d.info.length > 52 ? 9.8 : 11.2, 800);
      gCena.appendChild(elSvg('rect', { x: 65, y: 238, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 238, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 276, 'Acertos: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
    }

    function trocarEstacao(est) {
      btnsEst.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-estacao') === est); });
      if (pM1) pM1.style.display = est === 'm1' ? 'block' : 'none';
      if (pM2) pM2.style.display = est === 'm2' ? 'block' : 'none';
      if (pM3) pM3.style.display = est === 'm3' ? 'block' : 'none';
      if (legBox) legBox.style.display = est === 'm1' ? 'flex' : 'none';
      if (est === 'm1') renderM1();
      else if (est === 'm2') renderM2();
      else carregarDesafio();
    }

    btnsEst.forEach(function (b) { b.addEventListener('click', function () { trocarEstacao(b.getAttribute('data-estacao')); }); });
    if (rngTheta) rngTheta.addEventListener('input', function () { m1.theta = parseInt(rngTheta.value, 10); renderM1(); });
    if (rngEsc) rngEsc.addEventListener('input', function () { m1.escala = parseFloat(rngEsc.value); renderM1(); });
    if (btnComp) btnComp.addEventListener('click', function () { m1.refComp = !m1.refComp; renderM1(); });
    if (rngAlt) rngAlt.addEventListener('input', function () { m2.alt = parseFloat(rngAlt.value); renderM2(); });
    if (rngBase) rngBase.addEventListener('input', function () { m2.base = parseFloat(rngBase.value); renderM2(); });

    if (btnDDica) btnDDica.addEventListener('click', function () {
      if (elDFeed) { elDFeed.className = 'exemplo-box'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Dica:</strong> ' + desafios[dIdx].dica; }
    });
    if (btnDProx) btnDProx.addEventListener('click', function () {
      dIdx = (dIdx + 1) % desafios.length; if (dIdx === 0) dAc = 0; carregarDesafio();
    });

    trocarEstacao('m1');
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
