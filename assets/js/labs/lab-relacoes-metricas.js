/* =========================================================================
   CMAT — Laboratório Interativo: Relações Métricas no Triângulo Retângulo (Mód. 93–94)
   3 Estações: 1) Mapa Completo (a,b,c,h,m,n)  2) Explodir 3 Triângulos Semelhantes  3) Desafio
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
    var svg = byId('svg-rel-metricas');
    if (!svg) return;

    var gCena = byId('rm-cena');
    var btnsEst = document.querySelectorAll('.btn-rm-estacao');
    var pM1 = byId('rm-painel-m1');
    var pM2 = byId('rm-painel-m2');
    var pM3 = byId('rm-painel-m3');
    var legBox = byId('rm-legenda');

    var m1 = { m: 9, n: 16, sep: 100, formula: 'h2' };
    var rngM = byId('rng-rm-m');
    var rngN = byId('rng-rm-n');
    var valM = byId('val-rm-m');
    var valN = byId('val-rm-n');
    var outMedidas = byId('rm-m1-medidas');
    var outRelacoes = byId('rm-m1-relacoes');
    var btnsAtalho = document.querySelectorAll('.btn-rm-atalho');

    function calcTri() {
      var m = m1.m, n = m1.n;
      var a = m + n;
      var h = Math.sqrt(m * n);
      var c = Math.sqrt(a * m);
      var b = Math.sqrt(a * n);
      return { m: m, n: n, a: a, h: h, c: c, b: b };
    }

    function renderM1() {
      var t = calcTri();
      if (valM) valM.textContent = fmt(t.m, 1);
      if (valN) valN.textContent = fmt(t.n, 1);
      if (rngM) rngM.value = String(t.m);
      if (rngN) rngN.value = String(t.n);

      if (outMedidas) {
        outMedidas.innerHTML =
          '<strong>Hipotenusa a = m + n:</strong> ' + fmt(t.a, 2) +
          ' &nbsp;|&nbsp; <strong style="color:var(--red);">Altura h:</strong> ' + fmt(t.h, 2) +
          '<br/><strong>Cateto c (sobre m):</strong> ' + fmt(t.c, 2) +
          ' &nbsp;|&nbsp; <strong>Cateto b (sobre n):</strong> ' + fmt(t.b, 2);
      }
      if (outRelacoes) {
        outRelacoes.innerHTML =
          '• <strong>h² = m · n</strong> → ' + fmt(t.h * t.h, 1) + ' = ' + fmt(t.m, 1) + ' · ' + fmt(t.n, 1) + ' ✓' +
          '<br/>• <strong>c² = a · m</strong> → ' + fmt(t.c * t.c, 1) + ' = ' + fmt(t.a, 1) + ' · ' + fmt(t.m, 1) + ' ✓' +
          '<br/>• <strong>b² = a · n</strong> → ' + fmt(t.b * t.b, 1) + ' = ' + fmt(t.a, 1) + ' · ' + fmt(t.n, 1) + ' ✓' +
          '<br/>• <strong>a · h = b · c</strong> → ' + fmt(t.a * t.h, 1) + ' = ' + fmt(t.b * t.c, 1) + ' ✓';
      }

      limpar(gCena);
      // Desenho do triângulo retângulo deitado na hipotenusa BC (B à esquerda, C à direita, A no topo)
      var bx = 54, by = 248, largura = 312;
      var esc = largura / t.a;
      var cx = bx + largura, cy = by;
      var hx = bx + t.m * esc, hy = by;
      var ax = hx, ay = by - t.h * esc;

      // Sombreado dos 2 subtriângulos
      gCena.appendChild(elSvg('polygon', { points: bx + ',' + by + ' ' + hx + ',' + hy + ' ' + ax + ',' + ay, fill: 'rgba(37,99,235,0.12)', stroke: 'none' }));
      gCena.appendChild(elSvg('polygon', { points: hx + ',' + hy + ' ' + cx + ',' + cy + ' ' + ax + ',' + ay, fill: 'rgba(124,58,237,0.12)', stroke: 'none' }));

      // Contorno ABC
      gCena.appendChild(elSvg('polygon', { points: bx + ',' + by + ' ' + cx + ',' + cy + ' ' + ax + ',' + ay, fill: 'none', stroke: '#0f172a', 'stroke-width': 2.4 }));

      // Altura h tracejada destacada
      gCena.appendChild(elSvg('line', { x1: ax, y1: ay, x2: hx, y2: hy, stroke: '#dc2626', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }));
      // Ângulo reto em H (posicionado no lado de maior projeção para nunca vazar fora do triângulo)
      var sqH = Math.min(12, Math.max(6, Math.min(t.m, t.n) * esc * 0.45));
      var sqHx = (t.m > t.n) ? (hx - sqH) : hx;
      gCena.appendChild(elSvg('rect', { x: sqHx, y: hy - sqH, width: sqH, height: sqH, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.4 }));

      // Projeções m e n na base
      gCena.appendChild(elSvg('line', { x1: bx, y1: by + 18, x2: hx - 2, y2: by + 18, stroke: '#2563eb', 'stroke-width': 2.5 }));
      gCena.appendChild(elSvg('line', { x1: hx + 2, y1: by + 18, x2: cx, y2: by + 18, stroke: '#7c3aed', 'stroke-width': 2.5 }));
      gCena.appendChild(elSvg('line', { x1: bx, y1: by + 38, x2: cx, y2: by + 38, stroke: '#16a34a', 'stroke-width': 2.2 }));

      // Rótulos
      textoSvg(gCena, bx - 10, by + 5, 'B', '#0f172a', 12, 800);
      textoSvg(gCena, cx + 10, cy + 5, 'C', '#0f172a', 12, 800);
      textoSvg(gCena, ax, ay - 10, 'A (90°)', '#0f172a', 12, 800);
      textoSvg(gCena, hx, hy + 13, 'H', '#dc2626', 11, 800);

      textoSvg(gCena, (bx + ax) / 2 - 16, (by + ay) / 2 - 6, 'c = ' + fmt(t.c, 2), '#1d4ed8', 11.5, 800);
      textoSvg(gCena, (cx + ax) / 2 + 16, (cy + ay) / 2 - 6, 'b = ' + fmt(t.b, 2), '#6d28d9', 11.5, 800);
      textoSvg(gCena, hx + 8, (ay + hy) / 2 + 4, 'h = ' + fmt(t.h, 2), '#dc2626', 11.5, 800, 'start');

      textoSvg(gCena, (bx + hx) / 2, by + 31, 'm = ' + fmt(t.m, 1), '#1d4ed8', 11, 800);
      textoSvg(gCena, (hx + cx) / 2, by + 31, 'n = ' + fmt(t.n, 1), '#6d28d9', 11, 800);
      textoSvg(gCena, (bx + cx) / 2, by + 53, 'Hipotenusa a = ' + fmt(t.a, 1), '#15803d', 11.5, 800);
    }

    /* ===================================================================
       ESTAÇÃO 2: EXPLODIR E ALINHAR OS 3 TRIÂNGULOS SEMELHANTES
       =================================================================== */
    var rngSep = byId('rng-rm-sep');
    var valSep = byId('val-rm-sep');
    var btnsForm = document.querySelectorAll('.btn-rm-form');
    var outM2Exp = byId('rm-m2-exp');

    function renderM2() {
      var p = m1.sep;
      if (valSep) valSep.textContent = p + '%';
      btnsForm.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-form') === m1.formula); });

      var exps = {
        h2: '<strong>Comparando os dois triângulos menores (△HBA ~ △HAC):</strong><br/>Cateto oposto a α / Cateto oposto a β ⇒ <strong>h / m = n / h</strong> ⇒ <strong style="color:var(--red);">h² = m · n</strong>',
        c2: '<strong>Comparando o Grande com o Menor Esq. (△ABC ~ △HBA):</strong><br/>Hipotenusa / Cateto menor ⇒ <strong>a / c = c / m</strong> ⇒ <strong style="color:var(--blue);">c² = a · m</strong>',
        b2: '<strong>Comparando o Grande com o Menor Dir. (△ABC ~ △HAC):</strong><br/>Hipotenusa / Cateto maior ⇒ <strong>a / b = b / n</strong> ⇒ <strong style="color:var(--purple);">b² = a · n</strong>',
        ah: '<strong>Comparando o Grande com o Menor Dir. (ou Área):</strong><br/>Hipotenusa / Cateto menor ⇒ <strong>a / b = c / h</strong> ⇒ <strong style="color:var(--green);">a · h = b · c</strong>'
      };
      if (outM2Exp) outM2Exp.innerHTML = exps[m1.formula];

      limpar(gCena);
      textoSvg(gCena, 210, 36, 'Decomposição por Semelhança (' + p + '% separado)', '#1e293b', 12.5, 800);

      var t = p / 100;
      // Desenhar 3 triângulos na mesma orientação (ângulo reto em baixo à esquerda, α no topo, β à direita)
      // Grande ABC
      var gx = 36, gy = 186 - t * 22;
      gCena.appendChild(elSvg('polygon', {
        points: gx + ',' + gy + ' ' + (gx + 108) + ',' + gy + ' ' + gx + ',' + (gy - 82),
        fill: '#f1f5f9', stroke: '#0f172a', 'stroke-width': 2
      }));
      textoSvg(gCena, gx + 44, gy - 18, '△ABC', '#0f172a', 11, 800);
      textoSvg(gCena, gx - 10, gy - 41, 'c', m1.formula === 'c2' || m1.formula === 'ah' ? '#2563eb' : '#475569', 11.5, 800);
      textoSvg(gCena, gx + 54, gy + 14, 'b', m1.formula === 'b2' || m1.formula === 'ah' ? '#7c3aed' : '#475569', 11.5, 800);
      textoSvg(gCena, gx + 62, gy - 48, 'a', m1.formula !== 'h2' ? '#16a34a' : '#475569', 11.5, 800);

      // Médio HAC (desliza para centro)
      var mx = 36 + t * 134, my = 186 + t * 44;
      gCena.appendChild(elSvg('polygon', {
        points: mx + ',' + my + ' ' + (mx + 86) + ',' + my + ' ' + mx + ',' + (my - 65),
        fill: 'rgba(124,58,237,0.14)', stroke: '#7c3aed', 'stroke-width': 2
      }));
      if (p >= 20) {
        textoSvg(gCena, mx + 34, my - 14, '△HAC', '#6d28d9', 10.5, 800);
        textoSvg(gCena, mx - 10, my - 32, 'h', m1.formula === 'h2' || m1.formula === 'ah' ? '#dc2626' : '#475569', 11, 800);
        textoSvg(gCena, mx + 43, my + 14, 'n', m1.formula === 'h2' || m1.formula === 'b2' ? '#7c3aed' : '#475569', 11, 800);
        textoSvg(gCena, mx + 52, my - 38, 'b', m1.formula === 'b2' ? '#7c3aed' : '#475569', 11, 800);
      }

      // Pequeno HBA (desliza para direita)
      var px2 = 36 + t * 252, py2 = 186 + t * 76;
      gCena.appendChild(elSvg('polygon', {
        points: px2 + ',' + py2 + ' ' + (px2 + 68) + ',' + py2 + ' ' + px2 + ',' + (py2 - 52),
        fill: 'rgba(37,99,235,0.14)', stroke: '#2563eb', 'stroke-width': 2
      }));
      if (p >= 20) {
        textoSvg(gCena, px2 + 26, py2 - 12, '△HBA', '#1d4ed8', 10.5, 800);
        textoSvg(gCena, px2 - 10, py2 - 26, 'm', m1.formula === 'h2' || m1.formula === 'c2' ? '#2563eb' : '#475569', 11, 800);
        textoSvg(gCena, px2 + 34, py2 + 14, 'h', m1.formula === 'h2' ? '#dc2626' : '#475569', 11, 800);
        textoSvg(gCena, px2 + 42, py2 - 31, 'c', m1.formula === 'c2' ? '#2563eb' : '#475569', 11, 800);
      }

      textoSvg(gCena, 210, 314, 'Todos possuem os mesmos ângulos: 90°, α e β!', '#15803d', 11.5, 700);
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO "QUAL RELAÇÃO USAR?"
       =================================================================== */
    var desafios = [
      { info: 'Projeções m = 4 cm e n = 9 cm', perg: 'Qual relação calcula a altura h diretamente e qual é o resultado?', opcoes: ['h² = m·n ⇒ h = 6 cm', 'a·h = b·c ⇒ h = 13 cm', 'b² = a·n ⇒ h = 36 cm', 'h² = m + n ⇒ h = √13 cm'], certa: 0, dica: 'Temos as duas projeções m e n e queremos a altura h!', exp: 'h² = 4 · 9 = 36 ⇒ h = 6 cm.' },
      { info: 'Catetos b = 8 cm e c = 6 cm (hipotenusa a = 10 cm)', perg: 'Quanto mede a altura h relativa à hipotenusa?', opcoes: ['h = 4,8 cm (via a·h = b·c)', 'h = 7 cm', 'h = 5 cm', 'h = 6 cm'], certa: 0, dica: 'Você tem a, b e c! Qual relação liga os 3 lados à altura h?', exp: '10 · h = 8 · 6 ⇒ 10h = 48 ⇒ h = 4,8 cm.' },
      { info: 'Hipotenusa a = 25 cm e projeção m = 9 cm', perg: 'Quanto mede o cateto c (sobre a projeção m)?', opcoes: ['c = 15 cm (via c² = a·m)', 'c = 16 cm', 'c = 12 cm', 'c = 20 cm'], certa: 0, dica: 'Ligando hipotenusa (a), projeção (m) e cateto (c): c² = a·m.', exp: 'c² = 25 · 9 = 225 ⇒ c = 15 cm.' },
      { info: 'Altura h = 12 m e projeção m = 9 m', perg: 'Quanto mede a outra projeção n e a hipotenusa a?', opcoes: ['n = 16 m e a = 25 m', 'n = 15 m e a = 24 m', 'n = 3 m e a = 12 m', 'n = 20 m e a = 29 m'], certa: 0, dica: 'Use h² = m·n para descobrir n primeiro!', exp: '12² = 9 · n ⇒ 144 = 9n ⇒ n = 16 m. Logo a = 9 + 16 = 25 m.' },
      { info: 'Cateto b = 12 cm e projeção n = 6 cm', perg: 'Quanto mede a hipotenusa a?', opcoes: ['a = 24 cm (via b² = a·n)', 'a = 18 cm', 'a = 72 cm', 'a = 12√2 cm'], certa: 0, dica: 'Use b² = a·n isolando a.', exp: '12² = a · 6 ⇒ 144 = 6a ⇒ a = 24 cm.' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('rm-d-eq'), elDPerg = byId('rm-d-perg'), elDOps = byId('rm-d-opcoes'), elDFeed = byId('rm-d-feed'), elDPlacar = byId('rm-d-placar');
    var btnDDica = byId('btn-rm-dica'), btnDProx = byId('btn-rm-prox');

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
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Perfeito!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Veja a escolha certa:</strong> ' + d.exp; }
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
      gCena.appendChild(elSvg('rect', { x: 26, y: 26, width: 368, height: 296, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 58, 'ESCOLHA A RELAÇÃO MÉTRICA CERTA', '#6d28d9', 12, 800);
      gCena.appendChild(elSvg('polygon', { points: '85,165 335,165 180,88', fill: '#f1f5f9', stroke: '#0f172a', 'stroke-width': 2 }));
      gCena.appendChild(elSvg('line', { x1: 180, y1: 88, x2: 180, y2: 165, stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
      textoSvg(gCena, 210, 206, d.info, '#0f172a', 13.5, 800);
      gCena.appendChild(elSvg('rect', { x: 65, y: 236, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 236, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 274, 'Acertos: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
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
    if (rngM) rngM.addEventListener('input', function () { m1.m = parseFloat(rngM.value); renderM1(); });
    if (rngN) rngN.addEventListener('input', function () { m1.n = parseFloat(rngN.value); renderM1(); });
    btnsAtalho.forEach(function (b) {
      b.addEventListener('click', function () {
        m1.m = parseFloat(b.getAttribute('data-m'));
        m1.n = parseFloat(b.getAttribute('data-n'));
        renderM1();
      });
    });

    if (rngSep) rngSep.addEventListener('input', function () { m1.sep = parseInt(rngSep.value, 10); renderM2(); });
    btnsForm.forEach(function (b) { b.addEventListener('click', function () { m1.formula = b.getAttribute('data-form'); renderM2(); }); });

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
