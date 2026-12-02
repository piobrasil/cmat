/* =========================================================================
   CMAT — Laboratório Interativo: Sistema de Equações do 2º Grau (Mód. 87–88)
   3 Estações: 1) Interseções Reta × Curva  2) Oficina de Substituição  3) Desafio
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

  function calcularIntersecoes(st) {
    var pares = [];
    if (st.modo === 'parabola') {
      // y = x^2 + c  e  y = m*x + n  => x^2 - m*x + (c - n) = 0
      var b = -st.m, cc = st.c - st.n;
      var delta = b * b - 4 * cc;
      if (delta > 1e-9) {
        var sq = Math.sqrt(delta);
        var x1 = (-b - sq) / 2, x2 = (-b + sq) / 2;
        pares.push({ x: x1, y: st.m * x1 + st.n });
        pares.push({ x: x2, y: st.m * x2 + st.n });
      } else if (Math.abs(delta) <= 1e-9) {
        var x0 = -b / 2;
        pares.push({ x: x0, y: st.m * x0 + st.n });
      }
      return { delta: delta, pares: pares, b: b, c: cc };
    } else {
      // x + y = S  e  x * y = P  => x^2 - S*x + P = 0
      var deltaSP = st.S * st.S - 4 * st.P;
      if (deltaSP > 1e-9) {
        var sqSP = Math.sqrt(deltaSP);
        var xs1 = (st.S - sqSP) / 2, xs2 = (st.S + sqSP) / 2;
        pares.push({ x: xs1, y: st.S - xs1 });
        pares.push({ x: xs2, y: st.S - xs2 });
      } else if (Math.abs(deltaSP) <= 1e-9) {
        var xs0 = st.S / 2;
        pares.push({ x: xs0, y: st.S - xs0 });
      }
      return { delta: deltaSP, pares: pares, b: -st.S, c: st.P };
    }
  }

  function iniciar() {
    var svg = byId('svg-sistema-2grau');
    if (!svg) return;

    var gCena = byId('s2-cena');
    var btnsEst = document.querySelectorAll('.btn-s2-estacao');
    var pM1 = byId('s2-painel-m1');
    var pM2 = byId('s2-painel-m2');
    var pM3 = byId('s2-painel-m3');
    var legBox = byId('s2-legenda');

    var st = { modo: 'parabola', m: 1, n: 2, c: 0, S: 5, P: 6, etapa: 0 };
    var btnsModo = document.querySelectorAll('.btn-s2-modo');
    var wrapPar = byId('s2-wrap-parabola');
    var wrapHip = byId('s2-wrap-hiperbole');
    var rngM = byId('rng-s2-m'), rngN = byId('rng-s2-n'), rngC = byId('rng-s2-c');
    var valM = byId('val-s2-m'), valN = byId('val-s2-n'), valC = byId('val-s2-c');
    var rngS = byId('rng-s2-S'), rngP = byId('rng-s2-P');
    var valS = byId('val-s2-S'), valP = byId('val-s2-P');
    var outSist = byId('s2-m1-sist');
    var outSol = byId('s2-m1-sol');

    function desenharGrafico() {
      limpar(gCena);
      var cfg = { x0: 42, y0: 28, w: 356, h: 292, xMin: -7, xMax: 7, yMin: -7, yMax: 9 };
      function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
      function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }

      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = -7; gx <= 7; gx++) {
        gCena.appendChild(elSvg('line', { x1: px(gx), y1: cfg.y0, x2: px(gx), y2: cfg.y0 + cfg.h, stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.5 : 0.9 }));
      }
      for (var gy = -7; gy <= 9; gy++) {
        gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: py(gy), x2: cfg.x0 + cfg.w, y2: py(gy), stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.5 : 0.9 }));
      }
      var ay = py(0), ax = px(0);
      gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: ay, x2: cfg.x0 + cfg.w, y2: ay, stroke: '#334155', 'stroke-width': 1.7 }));
      gCena.appendChild(elSvg('line', { x1: ax, y1: cfg.y0 + cfg.h, x2: ax, y2: cfg.y0, stroke: '#334155', 'stroke-width': 1.7 }));
      textoSvg(gCena, cfg.x0 + cfg.w - 8, ay - 8, 'x', '#334155', 12, 800, 'end');
      textoSvg(gCena, ax + 10, cfg.y0 + 12, 'y', '#334155', 12, 800, 'start');

      for (var tx = -6; tx <= 6; tx += 2) {
        if (tx === 0) continue;
        gCena.appendChild(elSvg('line', { x1: px(tx), y1: ay - 3, x2: px(tx), y2: ay + 3, stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, px(tx), ay + 14, String(tx).replace('-', '−'), '#475569', 9.5, 600);
      }
      for (var ty = -6; ty <= 8; ty += 2) {
        if (ty === 0) continue;
        gCena.appendChild(elSvg('line', { x1: ax - 3, y1: py(ty), x2: ax + 3, y2: py(ty), stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, ax - 6, py(ty) + 3.5, String(ty).replace('-', '−'), '#475569', 9.5, 600, 'end');
      }

      var defs = elSvg('defs');
      var clip = elSvg('clipPath', { id: 's2-clip' });
      clip.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h }));
      defs.appendChild(clip);
      gCena.appendChild(defs);
      var gClip = elSvg('g', { 'clip-path': 'url(#s2-clip)' });

      if (st.modo === 'parabola') {
        var pts = [];
        for (var i = 0; i <= 160; i++) {
          var xv = cfg.xMin + (i / 160) * (cfg.xMax - cfg.xMin);
          pts.push(px(xv).toFixed(1) + ',' + py(xv * xv + st.c).toFixed(1));
        }
        gClip.appendChild(elSvg('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
        gClip.appendChild(elSvg('line', {
          x1: px(cfg.xMin), y1: py(st.m * cfg.xMin + st.n), x2: px(cfg.xMax), y2: py(st.m * cfg.xMax + st.n),
          stroke: '#7c3aed', 'stroke-width': 2.3
        }));
      } else {
        // Reta x + y = S
        gClip.appendChild(elSvg('line', {
          x1: px(cfg.xMin), y1: py(st.S - cfg.xMin), x2: px(cfg.xMax), y2: py(st.S - cfg.xMax),
          stroke: '#7c3aed', 'stroke-width': 2.3
        }));
        // Hipérbole xy = P (dois ramos) ou par de eixos quando P = 0
        if (st.P !== 0) {
          var eps = Math.max(0.05, Math.min(0.18, Math.abs(st.P) / 10));
          var ptsNeg = [], ptsPos = [];
          for (var j = 0; j <= 160; j++) {
            var u = j / 160;
            // Amostragem mais densa perto de 0 para alcançar as bordas verticais
            var xn = -eps - (1 - u) * (1 - u) * (Math.abs(cfg.xMin) - eps);
            ptsNeg.push(px(xn).toFixed(1) + ',' + py(st.P / xn).toFixed(1));
            var xp = eps + u * u * (cfg.xMax - eps);
            ptsPos.push(px(xp).toFixed(1) + ',' + py(st.P / xp).toFixed(1));
          }
          gClip.appendChild(elSvg('polyline', { points: ptsNeg.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
          gClip.appendChild(elSvg('polyline', { points: ptsPos.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
        } else {
          // xy = 0 equivale à união dos dois eixos: y = 0 e x = 0
          gClip.appendChild(elSvg('line', { x1: px(cfg.xMin), y1: py(0), x2: px(cfg.xMax), y2: py(0), stroke: '#2563eb', 'stroke-width': 2.6 }));
          gClip.appendChild(elSvg('line', { x1: px(0), y1: py(cfg.yMin), x2: px(0), y2: py(cfg.yMax), stroke: '#2563eb', 'stroke-width': 2.6 }));
        }
      }

      var res = calcularIntersecoes(st);
      res.pares.forEach(function (p, idx) {
        if (p.x >= cfg.xMin && p.x <= cfg.xMax && p.y >= cfg.yMin && p.y <= cfg.yMax) {
          var cxP = px(p.x), cyP = py(p.y);
          gClip.appendChild(elSvg('circle', { cx: cxP, cy: cyP, r: 6, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 1.8 }));
          var lblX = Math.max(cfg.x0 + 48, Math.min(cfg.x0 + cfg.w - 48, cxP));
          var lblY = cyP - 10 < cfg.y0 + 14 ? cyP + 18 : cyP - 10;
          textoSvg(gClip, lblX, lblY, 'P' + (idx + 1) + '(' + fmtS(p.x, 2) + '; ' + fmtS(p.y, 2) + ')', '#15803d', 9.8, 800);
        }
      });
      gCena.appendChild(gClip);
    }

    function renderM1() {
      if (valM) valM.textContent = fmtS(st.m, 0);
      if (valN) valN.textContent = fmtS(st.n, 0);
      if (valC) valC.textContent = fmtS(st.c, 0);
      if (valS) valS.textContent = fmtS(st.S, 0);
      if (valP) valP.textContent = fmtS(st.P, 0);

      btnsModo.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-modo') === st.modo); });
      if (wrapPar) wrapPar.style.display = st.modo === 'parabola' ? 'block' : 'none';
      if (wrapHip) wrapHip.style.display = st.modo === 'hiperbole' ? 'block' : 'none';

      if (outSist) {
        if (st.modo === 'parabola') {
          var l1 = 'y = x²' + (st.c === 0 ? '' : (st.c > 0 ? ' + ' + st.c : ' − ' + Math.abs(st.c)));
          var l2 = 'y = ' + (st.m === 0 ? '' : (st.m === 1 ? 'x' : (st.m === -1 ? '−x' : fmtS(st.m, 0) + 'x'))) + (st.n === 0 ? (st.m === 0 ? '0' : '') : (st.n > 0 ? (st.m === 0 ? st.n : ' + ' + st.n) : ' − ' + Math.abs(st.n)));
          outSist.innerHTML = '{ ' + l1 + ' &nbsp;|&nbsp; ' + l2 + ' }';
        } else {
          outSist.innerHTML = '{ x + y = ' + fmtS(st.S, 0) + ' &nbsp;|&nbsp; x · y = ' + fmtS(st.P, 0) + ' }';
        }
      }

      var res = calcularIntersecoes(st);
      if (outSol) {
        if (res.pares.length === 0) {
          outSol.innerHTML = '<strong style="color:var(--red);">Sem interseção real (Δ = ' + fmtS(res.delta, 0) + ' &lt; 0)</strong> ⇒ S = ∅';
        } else {
          var tipo = res.pares.length === 1 ? 'Reta tangente (1 par)' : 'Reta secante (2 pares)';
          var lista = res.pares.map(function (p) { return '(' + fmtS(p.x, 2) + '; ' + fmtS(p.y, 2) + ')'; }).join(' e ');
          outSol.innerHTML = '<strong>' + tipo + ':</strong> S = { ' + lista + ' }';
        }
      }
      desenharGrafico();
    }

    /* ===================================================================
       ESTAÇÃO 2: OFICINA DE SUBSTITUIÇÃO
       =================================================================== */
    var rngEt = byId('rng-s2-etapa');
    var valEt = byId('val-s2-etapa');
    var outM2Texto = byId('s2-m2-texto');
    var nomesEt = ['1. Sistema inicial', '2. Isolar uma variável (1º grau)', '3. Substituir na equação do 2º grau', '4. Encontrar os pares (x, y)'];

    function renderM2() {
      if (valEt) valEt.textContent = nomesEt[st.etapa];
      var res = calcularIntersecoes(st);
      var eq2 = 'x² ' + (res.b === 0 ? '' : (res.b > 0 ? '+ ' + res.b : '− ' + Math.abs(res.b)) + 'x ') + (res.c === 0 ? '' : (res.c > 0 ? '+ ' + res.c : '− ' + Math.abs(res.c))) + ' = 0';
      if (outM2Texto) {
        var lPar = 'y = x²' + (st.c === 0 ? '' : (st.c > 0 ? ' + ' + st.c : ' − ' + Math.abs(st.c)));
        var lRet = 'y = ' + (st.m === 0 ? '' : (st.m === 1 ? 'x' : (st.m === -1 ? '−x' : fmtS(st.m, 0) + 'x'))) + (st.n === 0 ? (st.m === 0 ? '0' : '') : (st.n > 0 ? (st.m === 0 ? st.n : ' + ' + st.n) : ' − ' + Math.abs(st.n)));
        var passos = [
          st.modo === 'parabola'
            ? '<strong>Sistema ativo:</strong> ' + lPar + ' e ' + lRet + '.'
            : '<strong>Sistema ativo:</strong> x + y = ' + fmtS(st.S, 0) + ' e x · y = ' + fmtS(st.P, 0) + '.',
          st.modo === 'parabola'
            ? '<strong>Isolamento já pronto:</strong> ' + lRet + '.'
            : '<strong>Isolando y na 1ª equação:</strong> y = ' + fmtS(st.S, 0) + ' − x.',
          '<strong>Substituindo na 2ª equação:</strong><br/>' + eq2 + ' &nbsp;(Δ = ' + fmtS(res.delta, 0) + ')',
          '<strong>Pares ordenados encontrados:</strong><br/>' + (res.pares.length ? res.pares.map(function (p) { return '(' + fmtS(p.x, 2) + '; ' + fmtS(p.y, 2) + ')'; }).join(' e ') : 'S = ∅ (nenhum par real)')
        ];
        outM2Texto.innerHTML = passos[st.etapa];
      }
      desenharGrafico();
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO PARES ORDENADOS
       =================================================================== */
    var desafios = [
      { eq: 'x + y = 7  e  x · y = 12', perg: 'Qual é o conjunto solução em pares ordenados (x, y)?', opcoes: ['{(3, 4), (4, 3)}', '{(3, 4)}', '{(2, 6), (6, 2)}', '{(−3, −4), (−4, −3)}'], certa: 0, dica: 'Atenção à simetria: se x=3 e y=4 satisfazem, x=4 e y=3 também satisfazem!', exp: 'Substituindo y = 7 − x temos x(7 − x) = 12 ⇒ x² − 7x + 12 = 0 ⇒ x = 3 ou x = 4. Como os papéis são simétricos, S = {(3, 4), (4, 3)}.' },
      { eq: 'x² − y² = 16  e  x − y = 2', perg: 'Use fatoração da diferença de quadrados! Quanto valem x e y?', opcoes: ['(5, 3)', '(6, 4)', '(4, 2)', '(3, 5)'], certa: 0, dica: 'Fatore x² − y² = (x + y)(x − y) = 16 e substitua x − y = 2!', exp: '(x + y)·2 = 16 ⇒ x + y = 8. Somando com x − y = 2 obtemos 2x = 10 ⇒ x = 5 e y = 3.' },
      { eq: 'Retângulo: perímetro 20 cm e área 24 cm²', perg: 'Quais são as dimensões (base e altura) desse retângulo?', opcoes: ['6 cm e 4 cm', '8 cm e 3 cm', '12 cm e 2 cm', '5 cm e 5 cm'], certa: 0, dica: 'Semiperímetro: x + y = 10 e área: x · y = 24.', exp: 't² − 10t + 24 = 0 ⇒ (t − 4)(t − 6) = 0 ⇒ dimensões 4 cm e 6 cm.' },
      { eq: 'y = x²  e  y = 2x + 3', perg: 'Em quais pontos a reta corta a parábola?', opcoes: ['(−1, 1) e (3, 9)', '(1, 1) e (−3, 9)', '(0, 0) e (3, 9)', '(−1, −1) e (3, 9)'], certa: 0, dica: 'Iguale x² = 2x + 3 ⇒ x² − 2x − 3 = 0 e calcule y = x² para cada raiz.', exp: 'x = −1 ⇒ y = 1; x = 3 ⇒ y = 9. Pares: (−1, 1) e (3, 9).' },
      { eq: 'x − y = 3  e  x² + y² = 29', perg: 'Quais pares de números positivos/negativos resolvem o sistema?', opcoes: ['(5, 2) e (−2, −5)', 'Apenas (5, 2)', '(5, −2) e (2, −5)', '(6, 3) e (−3, −6)'], certa: 0, dica: 'Isole x = y + 3 e substitua em (y + 3)² + y² = 29.', exp: '2y² + 6y − 20 = 0 ⇒ y² + 3y − 10 = 0 ⇒ y = 2 (x = 5) ou y = −5 (x = −2).' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('s2-d-eq'), elDPerg = byId('s2-d-perg'), elDOps = byId('s2-d-opcoes'), elDFeed = byId('s2-d-feed'), elDPlacar = byId('s2-d-placar');
    var btnDDica = byId('btn-s2-dica'), btnDProx = byId('btn-s2-prox');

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
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Perfeito!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Veja o caminho:</strong> ' + d.exp; }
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
      textoSvg(gCena, 210, 62, 'SISTEMAS DO 2º GRAU • PARES (x, y)', '#6d28d9', 12, 800);
      gCena.appendChild(elSvg('rect', { x: 38, y: 84, width: 344, height: 74, rx: 10, fill: '#ffffff', stroke: '#c4b5fd', 'stroke-width': 1.6 }));
      textoSvg(gCena, 210, 127, d.eq, '#0f172a', 15, 800);
      textoSvg(gCena, 210, 192, 'Atenção à ordem (x, y) nos pares simétricos!', '#475569', 11.5, 700);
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
    btnsModo.forEach(function (b) { b.addEventListener('click', function () { st.modo = b.getAttribute('data-modo'); renderM1(); }); });
    if (rngM) rngM.addEventListener('input', function () { st.m = parseInt(rngM.value, 10); renderM1(); });
    if (rngN) rngN.addEventListener('input', function () { st.n = parseInt(rngN.value, 10); renderM1(); });
    if (rngC) rngC.addEventListener('input', function () { st.c = parseInt(rngC.value, 10); renderM1(); });
    if (rngS) rngS.addEventListener('input', function () { st.S = parseInt(rngS.value, 10); renderM1(); });
    if (rngP) rngP.addEventListener('input', function () { st.P = parseInt(rngP.value, 10); renderM1(); });
    if (rngEt) rngEt.addEventListener('input', function () { st.etapa = parseInt(rngEt.value, 10); renderM2(); });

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
