/* =========================================================================
   CMAT — Laboratório Interativo: Equação Biquadrada (Mód. 83–84)
   3 Estações: 1) Curva 4º Grau & Fluxo y=x²  2) Missões 0–4 Raízes  3) Desafio
   Livro 5 • Grupo 5 • Prof. Pedro Ivo Brasil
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
  function fmtS(n, c) {
    var v = Math.abs(n) < 1e-9 ? 0 : n;
    return (v < 0 ? '−' : '') + fmt(Math.abs(v), c);
  }
  function textoSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11.5, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function eqBiqHtml(y1, y2) {
    var b = -(y1 + y2);
    var c = y1 * y2;
    var s = ['<span class="m-var">x</span><sup>4</sup>'];
    if (b !== 0) s.push((b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + '<span class="m-var">x</span><sup>2</sup>');
    if (c !== 0) s.push((c < 0 ? ' − ' : ' + ') + Math.abs(c));
    return s.join('') + ' = 0';
  }

  function extrairRaizesBiq(y1, y2) {
    var vals = [];
    [y1, y2].forEach(function (y) {
      if (y > 0) {
        var r = Math.sqrt(y);
        vals.push(-r); vals.push(r);
      } else if (y === 0) {
        vals.push(0);
      }
    });
    vals.sort(function (a, b) { return a - b; });
    var unicas = [];
    vals.forEach(function (v) {
      if (!unicas.some(function (u) { return Math.abs(u - v) < 1e-6; })) unicas.push(v);
    });
    return unicas;
  }

  function raizTxt(y) {
    var q = Math.round(Math.sqrt(y));
    if (q * q === y) return String(q);
    return '√' + y;
  }

  function iniciar() {
    var svg = byId('svg-biquadrada');
    if (!svg) return;

    var gCena = byId('bq-cena');
    var btnsEst = document.querySelectorAll('.btn-bq-estacao');
    var pM1 = byId('bq-painel-m1');
    var pM2 = byId('bq-painel-m2');
    var pM3 = byId('bq-painel-m3');
    var legBox = byId('bq-legenda');

    var m1 = { y1: 4, y2: 1 };
    var rngY1 = byId('rng-bq-y1');
    var rngY2 = byId('rng-bq-y2');
    var valY1 = byId('val-bq-y1');
    var valY2 = byId('val-bq-y2');
    var outEq = byId('bq-m1-eq');
    var outFluxo = byId('bq-m1-fluxo');
    var outSol = byId('bq-m1-sol');
    var btnsAtalho = document.querySelectorAll('.btn-bq-atalho');

    function desenharGrafico(y1, y2) {
      limpar(gCena);
      var cfg = { x0: 42, y0: 28, w: 356, h: 292, xMin: -4, xMax: 4, yMin: -12, yMax: 24 };
      function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
      function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }

      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = -4; gx <= 4; gx++) {
        gCena.appendChild(elSvg('line', { x1: px(gx), y1: cfg.y0, x2: px(gx), y2: cfg.y0 + cfg.h, stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.5 : 0.9 }));
      }
      for (var gy = -12; gy <= 24; gy += 4) {
        gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: py(gy), x2: cfg.x0 + cfg.w, y2: py(gy), stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.5 : 0.9 }));
      }
      var ay = py(0), ax = px(0);
      gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: ay, x2: cfg.x0 + cfg.w, y2: ay, stroke: '#334155', 'stroke-width': 1.7 }));
      gCena.appendChild(elSvg('line', { x1: ax, y1: cfg.y0 + cfg.h, x2: ax, y2: cfg.y0, stroke: '#334155', 'stroke-width': 1.7 }));
      textoSvg(gCena, cfg.x0 + cfg.w - 8, ay - 8, 'x', '#334155', 12, 800, 'end');
      textoSvg(gCena, ax + 10, cfg.y0 + 12, 'y', '#334155', 12, 800, 'start');

      for (var tx = -3; tx <= 3; tx++) {
        if (tx === 0) continue;
        gCena.appendChild(elSvg('line', { x1: px(tx), y1: ay - 3, x2: px(tx), y2: ay + 3, stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, px(tx), ay + 14, String(tx).replace('-', '−'), '#475569', 9.5, 600);
      }
      for (var ty = -8; ty <= 20; ty += 4) {
        if (ty === 0) continue;
        gCena.appendChild(elSvg('line', { x1: ax - 3, y1: py(ty), x2: ax + 3, y2: py(ty), stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, ax - 6, py(ty) + 3.5, String(ty).replace('-', '−'), '#475569', 9.5, 600, 'end');
      }

      var defs = elSvg('defs');
      var clip = elSvg('clipPath', { id: 'bq-clip' });
      clip.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h }));
      defs.appendChild(clip);
      gCena.appendChild(defs);

      var gClip = elSvg('g', { 'clip-path': 'url(#bq-clip)' });
      var pts = [];
      for (var i = 0; i <= 180; i++) {
        var xv = cfg.xMin + (i / 180) * (cfg.xMax - cfg.xMin);
        var fv = (xv * xv - y1) * (xv * xv - y2);
        pts.push(px(xv).toFixed(1) + ',' + py(fv).toFixed(1));
      }
      gClip.appendChild(elSvg('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
      gCena.appendChild(gClip);

      var raizes = extrairRaizesBiq(y1, y2);
      raizes.forEach(function (rv) {
        if (rv >= cfg.xMin && rv <= cfg.xMax) {
          gCena.appendChild(elSvg('circle', { cx: px(rv), cy: ay, r: 5.5, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 1.8 }));
        }
      });

      var corB = raizes.length > 0 ? '#dcfce7' : '#fee2e2';
      var txtB = raizes.length > 0 ? '#166534' : '#991b1b';
      gCena.appendChild(elSvg('rect', { x: 238, y: 34, width: 152, height: 24, rx: 6, fill: corB, stroke: txtB, 'stroke-width': 0.9 }));
      textoSvg(gCena, 314, 50, raizes.length + (raizes.length === 1 ? ' raiz real' : ' raízes reais'), txtB, 11, 800);
    }

    function renderM1() {
      var y1 = m1.y1, y2 = m1.y2;
      if (valY1) valY1.textContent = fmtS(y1, 0);
      if (valY2) valY2.textContent = fmtS(y2, 0);
      if (rngY1) rngY1.value = String(y1);
      if (rngY2) rngY2.value = String(y2);

      if (outEq) outEq.innerHTML = eqBiqHtml(y1, y2);
      if (outFluxo) {
        function linhaY(nome, y) {
          if (y > 0) return '• <strong>' + nome + ' = ' + y + ' &gt; 0</strong> ⇒ x² = ' + y + ' ⇒ <span style="color:var(--green); font-weight:700;">x = ±' + raizTxt(y) + '</span>';
          if (y === 0) return '• <strong>' + nome + ' = 0</strong> ⇒ x² = 0 ⇒ <span style="color:var(--purple); font-weight:700;">x = 0</span>';
          return '• <strong>' + nome + ' = ' + fmtS(y, 0) + ' &lt; 0</strong> ⇒ <span style="color:var(--red); font-weight:700;">Sem raiz real em ℝ</span>';
        }
        function fatY(y) {
          if (y === 0) return 'y';
          return y > 0 ? '(y − ' + y + ')' : '(y + ' + Math.abs(y) + ')';
        }
        var exprY = (y1 === 0 && y2 === 0) ? 'y² = 0' : (fatY(y1) + (y1 === 0 || y2 === 0 ? ' · ' : '') + fatY(y2) + ' = 0');
        outFluxo.innerHTML = '<div><strong>Substituição y = x²:</strong> ' + exprY + '</div>' + linhaY('y₁', y1) + '<br/>' + linhaY('y₂', y2);
      }

      var raizes = extrairRaizesBiq(y1, y2);
      if (outSol) {
        if (raizes.length === 0) outSol.innerHTML = '<strong>Conjunto Solução:</strong> <span style="color:var(--red);">S = ∅</span> (0 raízes reais)';
        else {
          var strs = raizes.map(function (v) { return fmtS(v, 2); });
          var plur = raizes.length === 1 ? '1 raiz' : (raizes.length + ' raízes');
          outSol.innerHTML = '<strong>Conjunto Solução (' + plur + '):</strong> S = { ' + strs.join('; ') + ' }';
        }
      }
      desenharGrafico(y1, y2);
    }

    /* ===================================================================
       ESTAÇÃO 2: MISSÕES DE CENÁRIOS (0, 1, 2, 3 OU 4 RAÍZES REAIS)
       =================================================================== */
    var missoes = [
      { alvo: 4, titulo: 'Missão: 4 raízes reais distintas', desc: 'Escolha y₁ > 0 e y₂ > 0 com y₁ ≠ y₂ (ex.: y₁ = 9 e y₂ = 1). Cada y positivo gera ±√y, totalizando 4 raízes simétricas.' },
      { alvo: 3, titulo: 'Missão: exatamente 3 raízes reais', desc: 'Escolha um valor positivo e o outro igual a ZERO (ex.: y₁ = 4 e y₂ = 0). O zero contribui com apenas 1 raiz (x = 0)!' },
      { alvo: 2, titulo: 'Missão: exatamente 2 raízes reais', desc: 'Há duas formas: y₁ > 0 e y₂ < 0 (um positivo e um negativo), OU y₁ = y₂ > 0 (raiz dupla em y).' },
      { alvo: 1, titulo: 'Missão: exatamente 1 raiz real', desc: 'Escolha y₁ = 0 e y₂ ≤ 0 (ex.: y₁ = 0 e y₂ = −4). Apenas x = 0 sobrevive em ℝ!' },
      { alvo: 0, titulo: 'Missão: nenhuma raiz real (S = ∅)', desc: 'Escolha y₁ < 0 e y₂ < 0 (ex.: y₁ = −4 e y₂ = −1). A curva de 4º grau fica inteira acima do eixo x!' }
    ];
    var m2Alvo = 4;
    var btnsM2Missao = document.querySelectorAll('.btn-bq-missao');
    var rngM2Y1 = byId('rng-bq-m2-y1');
    var rngM2Y2 = byId('rng-bq-m2-y2');
    var valM2Y1 = byId('val-bq-m2-y1');
    var valM2Y2 = byId('val-bq-m2-y2');
    var outM2Status = byId('bq-m2-status');
    var outM2Dica = byId('bq-m2-dica');

    function renderM2() {
      var y1 = m1.y1, y2 = m1.y2;
      if (valM2Y1) valM2Y1.textContent = fmtS(y1, 0);
      if (valM2Y2) valM2Y2.textContent = fmtS(y2, 0);
      if (rngM2Y1) rngM2Y1.value = String(y1);
      if (rngM2Y2) rngM2Y2.value = String(y2);

      var raizes = extrairRaizesBiq(y1, y2);
      var missaoObj = missoes.filter(function (m) { return m.alvo === m2Alvo; })[0] || missoes[0];
      btnsM2Missao.forEach(function (b) { b.classList.toggle('ativo', parseInt(b.getAttribute('data-alvo'), 10) === m2Alvo); });

      var cumpriu = raizes.length === m2Alvo;
      if (outM2Status) {
        outM2Status.className = cumpriu ? 'passo conclusao visivel' : 'exemplo-box';
        outM2Status.style.display = 'block';
        outM2Status.innerHTML = cumpriu
          ? '<strong>Missão cumprida!</strong> Você montou ' + eqBiqHtml(y1, y2) + ' com exatamente <strong>' + raizes.length + '</strong> raiz(es) real(is).'
          : '<strong>Atual:</strong> ' + raizes.length + ' raiz(es) real(is) (alvo: <strong>' + m2Alvo + '</strong>). Ajuste y₁ e y₂!';
      }
      if (outM2Dica) outM2Dica.innerHTML = '<strong>' + missaoObj.titulo + ':</strong> ' + missaoObj.desc;
      desenharGrafico(y1, y2);
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO BIQUADRADO
       =================================================================== */
    var desafios = [
      { eq: 'x⁴ − 13x² + 36 = 0', perg: 'Quantas raízes reais possui essa equação e qual o conjunto S?', opcoes: ['4 raízes: {−3, −2, 2, 3}', '2 raízes: {4, 9}', '2 raízes: {2, 3}', '4 raízes: {−9, −4, 4, 9}'], certa: 0, dica: 'y² − 13y + 36 = 0 dá y₁ = 4 e y₂ = 9. Como ambos são positivos, extraia ±√y.', exp: 'x² = 4 ⇒ x = ±2; x² = 9 ⇒ x = ±3. Logo S = {−3, −2, 2, 3}.' },
      { eq: 'x⁴ − 5x² − 36 = 0', perg: 'Qual é o conjunto solução S em ℝ?', opcoes: ['{−3, 3}', '{−3, −2, 2, 3}', '{−9, 9}', 'S = ∅'], certa: 0, dica: 'Em y² − 5y − 36 = 0, as raízes auxiliares são y₁ = 9 e y₂ = −4. Qual delas sobrevive?', exp: 'x² = −4 não tem solução em ℝ; apenas x² = 9 gera x = ±3. S = {−3, 3}.' },
      { eq: 'x⁴ − 9x² = 0', perg: 'Quantas raízes reais distintas existem?', opcoes: ['3 raízes: {−3, 0, 3}', '2 raízes: {0, 9}', '4 raízes', '2 raízes: {−3, 3}'], certa: 0, dica: 'Coloque x² em evidência: x²(x² − 9) = 0.', exp: 'x² = 0 ⇒ x = 0 (1 raiz) e x² = 9 ⇒ x = ±3 (2 raízes). Total: 3 raízes!' },
      { eq: 'x⁴ + 5x² + 4 = 0', perg: 'Qual é o conjunto solução em ℝ?', opcoes: ['S = ∅', '{−2, −1, 1, 2}', '{−4, −1}', '{−2, 2}'], certa: 0, dica: 'y² + 5y + 4 = 0 dá y = −1 e y = −4. Observe os sinais!', exp: 'Como x² ≥ 0 para todo x real, x⁴ + 5x² + 4 ≥ 4 > 0 sempre. S = ∅.' },
      { eq: 'x⁴ − 8x² + 16 = 0', perg: 'Quais são as raízes reais?', opcoes: ['{−2, 2}', '{−4, 4}', '{−2, 0, 2}', '{2}'], certa: 0, dica: 'Reconheça o TQP: (x² − 4)² = 0!', exp: 'y = 4 (raiz dupla em y) ⇒ x² = 4 ⇒ x = ±2. Apenas 2 raízes reais.' },
      { eq: 'x⁴ − 10x² + 9 = 0', perg: 'Qual é a soma de todas as raízes reais dessa equação?', opcoes: ['0', '10', '8', '4'], certa: 0, dica: 'Pense na simetria! Se r é raiz de uma biquadrada, −r também é.', exp: 'As raízes são −3, −1, +1, +3, cuja soma é sempre 0!' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('bq-d-eq');
    var elDPerg = byId('bq-d-perg');
    var elDOps = byId('bq-d-opcoes');
    var elDFeed = byId('bq-d-feed');
    var elDPlacar = byId('bq-d-placar');
    var btnDDica = byId('btn-bq-dica');
    var btnDProx = byId('btn-bq-prox');

    function carregarDesafio() {
      var d = desafios[dIdx];
      dDone = false;
      if (elDEq) elDEq.textContent = d.eq;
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
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Atenção:</strong> ' + d.exp; }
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
      gCena.appendChild(elSvg('rect', { x: 26, y: 28, width: 368, height: 292, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 62, 'ARENA BIQUADRADA • TROCA y = x²', '#1d4ed8', 12, 800);
      gCena.appendChild(elSvg('rect', { x: 48, y: 84, width: 324, height: 74, rx: 10, fill: '#ffffff', stroke: '#93c5fd', 'stroke-width': 1.6 }));
      textoSvg(gCena, 210, 129, d.eq, '#0f172a', 20, 800);
      textoSvg(gCena, 210, 192, 'Lembre: y < 0 não gera raiz real!', '#b91c1c', 12, 700);
      gCena.appendChild(elSvg('rect', { x: 65, y: 226, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 226, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 264, 'Acertos: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
    }

    function trocarEstacao(est) {
      btnsEst.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-estacao') === est); });
      if (pM1) pM1.style.display = est === 'm1' ? 'block' : 'none';
      if (pM2) pM2.style.display = est === 'm2' ? 'block' : 'none';
      if (pM3) pM3.style.display = est === 'm3' ? 'block' : 'none';
      if (legBox) legBox.style.display = est !== 'm3' ? 'flex' : 'none';
      if (est === 'm1') renderM1();
      else if (est === 'm2') renderM2();
      else carregarDesafio();
    }

    btnsEst.forEach(function (b) { b.addEventListener('click', function () { trocarEstacao(b.getAttribute('data-estacao')); }); });
    if (rngY1) rngY1.addEventListener('input', function () { m1.y1 = parseInt(rngY1.value, 10); renderM1(); });
    if (rngY2) rngY2.addEventListener('input', function () { m1.y2 = parseInt(rngY2.value, 10); renderM1(); });
    btnsAtalho.forEach(function (b) {
      b.addEventListener('click', function () {
        m1.y1 = parseInt(b.getAttribute('data-y1'), 10);
        m1.y2 = parseInt(b.getAttribute('data-y2'), 10);
        renderM1();
      });
    });

    btnsM2Missao.forEach(function (b) {
      b.addEventListener('click', function () { m2Alvo = parseInt(b.getAttribute('data-alvo'), 10); renderM2(); });
    });
    if (rngM2Y1) rngM2Y1.addEventListener('input', function () { m1.y1 = parseInt(rngM2Y1.value, 10); renderM2(); });
    if (rngM2Y2) rngM2Y2.addEventListener('input', function () { m1.y2 = parseInt(rngM2Y2.value, 10); renderM2(); });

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
