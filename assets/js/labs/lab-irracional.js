/* =========================================================================
   CMAT — Laboratório Interativo: Equação Irracional e Raízes Estranhas (Mód. 85–86)
   3 Estações: 1) Ramo Real × Ramo Fantasma  2) Scanner de Verificação  3) Desafio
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

  function resolverCasos(m, n, q) {
    // Equação: sqrt(m*x + n) = x + q
    // Elevando ao quadrado: x^2 + (2q - m)x + (q^2 - n) = 0
    var b = 2 * q - m;
    var c = q * q - n;
    var delta = b * b - 4 * c;
    var cands = [];
    if (delta > 1e-9) {
      var sq = Math.sqrt(delta);
      cands.push((-b - sq) / 2);
      cands.push((-b + sq) / 2);
    } else if (Math.abs(delta) <= 1e-9) {
      cands.push(-b / 2);
    }
    return cands.map(function (x) {
      var rad = m * x + n;
      var lhs = rad >= -1e-9 ? Math.sqrt(Math.max(0, rad)) : NaN;
      var rhs = x + q;
      var valida = !isNaN(lhs) && rhs >= -1e-7 && Math.abs(lhs - rhs) < 1e-5;
      return { x: x, lhs: lhs, rhs: rhs, valida: valida };
    });
  }

  function iniciar() {
    var svg = byId('svg-irracional');
    if (!svg) return;

    var gCena = byId('ir-cena');
    var btnsEst = document.querySelectorAll('.btn-ir-estacao');
    var pM1 = byId('ir-painel-m1');
    var pM2 = byId('ir-painel-m2');
    var pM3 = byId('ir-painel-m3');
    var legBox = byId('ir-legenda');

    var m1 = { m: 1, n: 5, q: -1, mostrarFantasma: true };
    var rngM = byId('rng-ir-m');
    var rngN = byId('rng-ir-n');
    var rngQ = byId('rng-ir-q');
    var valM = byId('val-ir-m');
    var valN = byId('val-ir-n');
    var valQ = byId('val-ir-q');
    var chkFant = byId('chk-ir-fantasma');
    var outEq = byId('ir-m1-eq');
    var outCand = byId('ir-m1-cand');
    var outAviso = byId('ir-m1-aviso');
    var btnsAtalho = document.querySelectorAll('.btn-ir-atalho');

    function eqTxtHtml(m, n, q) {
      var inside = (m === 1 ? '' : m) + '<span class="m-var">x</span>' + (n === 0 ? '' : (n > 0 ? ' + ' + n : ' − ' + Math.abs(n)));
      var right = '<span class="m-var">x</span>' + (q === 0 ? '' : (q > 0 ? ' + ' + q : ' − ' + Math.abs(q)));
      return '<span class="rad"><span class="rad-val">' + inside + '</span></span> = ' + right;
    }

    function desenharGrafico(m, n, q, mostrarFantasma) {
      limpar(gCena);
      var cfg = { x0: 42, y0: 28, w: 356, h: 292, xMin: -6, xMax: 10, yMin: -6, yMax: 8 };
      function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
      function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }

      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = -6; gx <= 10; gx += 2) {
        gCena.appendChild(elSvg('line', { x1: px(gx), y1: cfg.y0, x2: px(gx), y2: cfg.y0 + cfg.h, stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.5 : 0.9 }));
      }
      for (var gy = -6; gy <= 8; gy += 2) {
        gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: py(gy), x2: cfg.x0 + cfg.w, y2: py(gy), stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.5 : 0.9 }));
      }
      var ay = py(0), ax = px(0);
      gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: ay, x2: cfg.x0 + cfg.w, y2: ay, stroke: '#334155', 'stroke-width': 1.7 }));
      gCena.appendChild(elSvg('line', { x1: ax, y1: cfg.y0 + cfg.h, x2: ax, y2: cfg.y0, stroke: '#334155', 'stroke-width': 1.7 }));
      textoSvg(gCena, cfg.x0 + cfg.w - 8, ay - 8, 'x', '#334155', 12, 800, 'end');
      textoSvg(gCena, ax + 10, cfg.y0 + 12, 'y', '#334155', 12, 800, 'start');

      for (var tx = -4; tx <= 8; tx += 2) {
        if (tx === 0) continue;
        gCena.appendChild(elSvg('line', { x1: px(tx), y1: ay - 3, x2: px(tx), y2: ay + 3, stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, px(tx), ay + 14, String(tx).replace('-', '−'), '#475569', 9.5, 600);
      }
      for (var ty = -4; ty <= 6; ty += 2) {
        if (ty === 0) continue;
        gCena.appendChild(elSvg('line', { x1: ax - 3, y1: py(ty), x2: ax + 3, y2: py(ty), stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, ax - 6, py(ty) + 3.5, String(ty).replace('-', '−'), '#475569', 9.5, 600, 'end');
      }

      var defs = elSvg('defs');
      var clip = elSvg('clipPath', { id: 'ir-clip' });
      clip.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h }));
      defs.appendChild(clip);
      gCena.appendChild(defs);

      var gClip = elSvg('g', { 'clip-path': 'url(#ir-clip)' });

      // Ramo real +sqrt(mx+n) e ramo fantasma -sqrt(mx+n)
      var xStart = Math.max(cfg.xMin, -n / m);
      var ptsPos = [], ptsNeg = [];
      if (xStart < cfg.xMax) {
        for (var i = 0; i <= 140; i++) {
          var xv = xStart + (i / 140) * (cfg.xMax - xStart);
          var val = Math.sqrt(Math.max(0, m * xv + n));
          ptsPos.push(px(xv).toFixed(1) + ',' + py(val).toFixed(1));
          ptsNeg.push(px(xv).toFixed(1) + ',' + py(-val).toFixed(1));
        }
      }
      if (mostrarFantasma && ptsNeg.length > 1) {
        gClip.appendChild(elSvg('polyline', { points: ptsNeg.join(' '), fill: 'none', stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      }
      if (ptsPos.length > 1) {
        gClip.appendChild(elSvg('polyline', { points: ptsPos.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.7 }));
      }

      // Reta y = x + q
      gClip.appendChild(elSvg('line', {
        x1: px(cfg.xMin), y1: py(cfg.xMin + q), x2: px(cfg.xMax), y2: py(cfg.xMax + q),
        stroke: '#7c3aed', 'stroke-width': 2.3
      }));

      var cands = resolverCasos(m, n, q);
      cands.forEach(function (c) {
        var yPlot = c.rhs;
        if (c.x >= cfg.xMin && c.x <= cfg.xMax && yPlot >= cfg.yMin && yPlot <= cfg.yMax) {
          var cor = c.valida ? '#16a34a' : '#dc2626';
          var cxP = px(c.x), cyP = py(yPlot);
          gClip.appendChild(elSvg('circle', { cx: cxP, cy: cyP, r: 6.5, fill: cor, stroke: '#ffffff', 'stroke-width': 1.8 }));
          var lblX = Math.max(cfg.x0 + 46, Math.min(cfg.x0 + cfg.w - 46, cxP));
          var lblY = cyP - 11 < cfg.y0 + 14 ? cyP + 18 : cyP - 11;
          textoSvg(gClip, lblX, lblY, (c.valida ? 'Real: ' : 'Estranha: ') + fmtS(c.x, 2), cor, 10, 800);
        }
      });

      gCena.appendChild(gClip);
    }

    function renderM1() {
      var m = m1.m, n = m1.n, q = m1.q;
      if (valM) valM.textContent = String(m);
      if (valN) valN.textContent = fmtS(n, 0);
      if (valQ) valQ.textContent = fmtS(q, 0);
      if (rngM) rngM.value = String(m);
      if (rngN) rngN.value = String(n);
      if (rngQ) rngQ.value = String(q);

      if (outEq) outEq.innerHTML = eqTxtHtml(m, n, q);

      var cands = resolverCasos(m, n, q);
      var validas = cands.filter(function (c) { return c.valida; });
      var estranhas = cands.filter(function (c) { return !c.valida; });

      if (outCand) {
        if (cands.length === 0) {
          outCand.innerHTML = 'A quadrática associada tem Δ &lt; 0 ⇒ <strong>nenhuma candidata real</strong> (S = ∅).';
        } else {
          var linhas = cands.map(function (c, i) {
            var st = c.valida
              ? '<span style="color:var(--green); font-weight:800;">✓ Válida</span>'
              : '<span style="color:var(--red); font-weight:800;">✕ Raiz Estranha</span>';
            return '• x<sub>' + (i + 1) + '</sub> = <strong>' + fmtS(c.x, 2) + '</strong> → √(' + fmtS(m * c.x + n, 2) + ') = ' + fmtS(c.lhs, 2) + ' e 2º membro = ' + fmtS(c.rhs, 2) + ' ⇒ ' + st;
          });
          outCand.innerHTML = linhas.join('<br/>');
        }
      }

      if (outAviso) {
        if (estranhas.length > 0) {
          outAviso.className = 'alerta-conceitual';
          outAviso.innerHTML = '<strong>Por que surgiu raiz estranha?</strong> A reta roxa cruzou o <strong>ramo fantasma negativo</strong> (−√) onde o 2º membro era negativo!';
        } else if (validas.length > 0) {
          outAviso.className = 'passo conclusao visivel';
          outAviso.style.display = 'block';
          outAviso.innerHTML = '<strong>Todas as candidatas passaram!</strong> S = { ' + validas.map(function (v) { return fmtS(v.x, 2); }).join('; ') + ' }.';
        } else {
          outAviso.className = 'alerta-conceitual';
          outAviso.innerHTML = '<strong>Conjunto Solução Vazio:</strong> S = ∅.';
        }
      }

      desenharGrafico(m, n, q, m1.mostrarFantasma);
    }

    /* ===================================================================
       ESTAÇÃO 2: SCANNER DE VERIFICAÇÃO PASSO A PASSO
       =================================================================== */
    var m2Etapa = 0;
    var rngM2Et = byId('rng-ir-etapa');
    var valM2Et = byId('val-ir-etapa');
    var outM2Card = byId('ir-m2-card');
    var nomesEt = [
      '1. Isolar o radical em um membro',
      '2. Elevar os dois membros ao quadrado',
      '3. Resolver a equação do 2º grau gerada',
      '4. Passar pelo Scanner de Verificação (obrigatório!)'
    ];

    function renderM2() {
      var m = m1.m, n = m1.n, q = m1.q;
      if (valM2Et) valM2Et.textContent = nomesEt[m2Etapa];
      var b = 2 * q - m, c = q * q - n;
      var cands = resolverCasos(m, n, q);

      if (outM2Card) {
        var lhsSq = (m === 1 ? '' : m) + '<span class="m-var">x</span>' + (n === 0 ? '' : (n > 0 ? ' + ' + n : ' − ' + Math.abs(n)));
        var rhsSq = q === 0 ? '<span class="m-var">x</span><sup>2</sup>' : '(<span class="m-var">x</span> ' + (q > 0 ? '+ ' + q : '− ' + Math.abs(q)) + ')<sup>2</sup>';
        var textos = [
          '<strong>Etapa 1 — Radical isolado:</strong><br/>' + eqTxtHtml(m, n, q) + ' &nbsp;(Condição: 2º membro ≥ 0)',
          '<strong>Etapa 2 — Elevar ao quadrado:</strong><br/>' + lhsSq + ' = ' + rhsSq,
          '<strong>Etapa 3 — Equação do 2º grau obtida:</strong><br/><span class="m-var">x</span><sup>2</sup> ' + (b === 0 ? '' : (b > 0 ? '+ ' + b : '− ' + Math.abs(b)) + '<span class="m-var">x</span> ') + (c === 0 ? '' : (c > 0 ? '+ ' + c : '− ' + Math.abs(c))) + ' = 0 ⇒ candidatas: ' + (cands.length ? cands.map(function (k) { return fmtS(k.x, 2); }).join(' e ') : 'nenhuma'),
          '<strong>Etapa 4 — Resultado do Scanner:</strong><br/>' + (cands.length ? cands.map(function (k) { return 'x = ' + fmtS(k.x, 2) + ': ' + (k.valida ? '<strong style="color:var(--green);">ACEITA ✓</strong>' : '<strong style="color:var(--red);">DESCARTADA ✕</strong>'); }).join(' &nbsp;|&nbsp; ') : 'S = ∅')
        ];
        outM2Card.innerHTML = textos[m2Etapa];
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 24, width: 372, height: 298, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 52, 'SCANNER DE VALIDADE • ETAPA ' + (m2Etapa + 1) + '/4', '#1d4ed8', 12, 800);

      var etapasY = [80, 140, 200, 260];
      var rotulos = ['1. Isolar √(...)', '2. Elevar ao ²', '3. Achar candidatas', '4. Testar na original!'];
      for (var i = 0; i < 4; i++) {
        var ativo = i === m2Etapa;
        var feito = i < m2Etapa;
        gCena.appendChild(elSvg('rect', {
          x: 52, y: etapasY[i], width: 316, height: 42, rx: 8,
          fill: ativo ? '#dbeafe' : (feito ? '#dcfce7' : '#ffffff'),
          stroke: ativo ? '#2563eb' : (feito ? '#16a34a' : '#cbd5e1'),
          'stroke-width': ativo ? 2.2 : 1.2
        }));
        textoSvg(gCena, 210, etapasY[i] + 25, rotulos[i], ativo ? '#1e40af' : (feito ? '#166534' : '#64748b'), 12.5, 800);
      }
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO CAÇADOR DE RAÍZES ESTRANHAS
       =================================================================== */
    var desafios = [
      { eq: '√(x + 5) = x − 1', perg: 'Elevando ao quadrado achamos x = −1 e x = 4. Qual é o conjunto solução?', opcoes: ['S = {4} (−1 é estranha)', 'S = {−1, 4}', 'S = {−1}', 'S = ∅'], certa: 0, dica: 'Substitua x = −1 no 2º membro: −1 − 1 = −2. Uma raiz quadrada real pode dar −2?', exp: 'Para x = −1: √4 = 2 ≠ −2 (estranha!). Para x = 4: √9 = 3 = 4 − 1 (válida!).' },
      { eq: '√(2x + 3) = −5', perg: 'Sem fazer nenhuma conta ao quadrado, qual é a solução em ℝ?', opcoes: ['S = ∅ (imediato)', 'S = {11}', 'S = {−11}', 'S = {1}'], certa: 0, dica: 'Por definição, √(...) ≥ 0 sempre!', exp: 'O símbolo √ indica a raiz quadrada aritmética (não negativa), nunca podendo igualar −5. S = ∅.' },
      { eq: '√(x + 2) + 4 = x', perg: 'Após isolar √(x + 2) = x − 4, achamos candidatas x = 2 e x = 7. Qual é válida?', opcoes: ['Apenas x = 7', 'Apenas x = 2', 'Ambas: 2 e 7', 'Nenhuma (S = ∅)'], certa: 0, dica: 'Teste x = 2 na equação original: √(2 + 2) + 4 = 2 + 4 = 6 ≠ 2!', exp: 'Para x = 2 dá 6 ≠ 2 (estranha). Para x = 7: √9 + 4 = 3 + 4 = 7 ✓.' },
      { eq: '√(3x + 1) = x − 3', perg: 'Quais candidatas satisfazem 3x + 1 = (x − 3)² e permanecem válidas?', opcoes: ['Apenas x = 8', 'x = 1 e x = 8', 'Apenas x = 1', 'S = ∅'], certa: 0, dica: 'x² − 9x + 8 = 0 gera 1 e 8. Veja o sinal de (x − 3) para x = 1!', exp: 'Para x = 1, x − 3 = −2 < 0 (falsa). Para x = 8, √25 = 5 = 8 − 3 ✓.' },
      { eq: '√(x² − 5) = 2', perg: 'Qual é o conjunto solução em ℝ?', opcoes: ['{−3, 3}', '{3}', '{−√9}', 'S = ∅'], certa: 0, dica: 'Aqui o 2º membro é +2 (positivo!). Tanto −3 quanto +3 zeram x² − 9.', exp: 'x² − 5 = 4 ⇒ x² = 9 ⇒ x = ±3. Ambas dão √(9 − 5) = √4 = 2 ✓.' },
      { eq: '√(x − 1) = x − 1', perg: 'Quais são as soluções reais?', opcoes: ['{1, 2}', 'Apenas {2}', 'Apenas {1}', '{0, 1}'], certa: 0, dica: 'Teste x = 1 e x = 2 diretamente! √0 = 0 e √1 = 1.', exp: 'Para x = 1: √0 = 0 ✓. Para x = 2: √1 = 1 ✓. Ambas são válidas!' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('ir-d-eq');
    var elDPerg = byId('ir-d-perg');
    var elDOps = byId('ir-d-opcoes');
    var elDFeed = byId('ir-d-feed');
    var elDPlacar = byId('ir-d-placar');
    var btnDDica = byId('btn-ir-dica');
    var btnDProx = byId('btn-ir-prox');

    function carregarDesafio() {
      var d = desafios[dIdx]; dDone = false;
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
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Na mosca!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Cuidado com a raiz estranha!</strong> ' + d.exp; }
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
      textoSvg(gCena, 210, 62, 'CAÇA ÀS RAÍZES ESTRANHAS', '#b91c1c', 12, 800);
      gCena.appendChild(elSvg('rect', { x: 48, y: 84, width: 324, height: 74, rx: 10, fill: '#ffffff', stroke: '#fca5a5', 'stroke-width': 1.6 }));
      textoSvg(gCena, 210, 129, d.eq, '#0f172a', 20, 800);
      textoSvg(gCena, 210, 192, 'Regra de ouro: sempre testar na equação original!', '#475569', 11.5, 700);
      gCena.appendChild(elSvg('rect', { x: 65, y: 226, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 226, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 264, 'Acertos: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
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
    if (rngM) rngM.addEventListener('input', function () { m1.m = parseInt(rngM.value, 10); renderM1(); });
    if (rngN) rngN.addEventListener('input', function () { m1.n = parseInt(rngN.value, 10); renderM1(); });
    if (rngQ) rngQ.addEventListener('input', function () { m1.q = parseInt(rngQ.value, 10); renderM1(); });
    if (chkFant) chkFant.addEventListener('change', function () { m1.mostrarFantasma = chkFant.checked; renderM1(); });
    btnsAtalho.forEach(function (b) {
      b.addEventListener('click', function () {
        m1.m = parseInt(b.getAttribute('data-m'), 10);
        m1.n = parseInt(b.getAttribute('data-n'), 10);
        m1.q = parseInt(b.getAttribute('data-q'), 10);
        renderM1();
      });
    });
    if (rngM2Et) rngM2Et.addEventListener('input', function () { m2Etapa = parseInt(rngM2Et.value, 10); renderM2(); });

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
