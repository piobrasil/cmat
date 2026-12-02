/* =========================================================================
   CMAT — Laboratório Interativo: Ângulos Notáveis 30°, 45° e 60° (Mód. 100–101)
   3 Estações: 1) Recorte Geométrico  2) Simulador Dupla Visada  3) Desafio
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
    var svg = byId('svg-notaveis');
    if (!svg) return;

    var gCena = byId('nt-cena');
    var btnsEst = document.querySelectorAll('.btn-nt-estacao');
    var pM1 = byId('nt-painel-m1');
    var pM2 = byId('nt-painel-m2');
    var pM3 = byId('nt-painel-m3');

    var m1 = { fig: 'quad', lado: 4, recorte: 50 };
    var btnsFig = document.querySelectorAll('.btn-nt-fig');
    var rngLado = byId('rng-nt-lado');
    var rngRec = byId('rng-nt-rec');
    var valLado = byId('val-nt-lado');
    var valRec = byId('val-nt-rec');
    var outDedu = byId('nt-m1-dedu');
    var outTabela = byId('nt-m1-tab');

    function renderM1() {
      var L = m1.lado, rec = m1.recorte;
      if (valLado) valLado.textContent = String(L);
      if (valRec) valRec.textContent = rec + '%';
      btnsFig.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-fig') === m1.fig); });

      if (outDedu) {
        if (m1.fig === 'quad') {
          outDedu.innerHTML =
            '<strong>Quadrado de lado ℓ = ' + L + ':</strong> a diagonal mede <strong>d = ' + L + '√2</strong>.<br/>' +
            'O recorte forma um triângulo retângulo isósceles (<strong>45° e 45°</strong>):<br/>' +
            '• sen 45° = ' + L + '/(' + L + '√2) = 1/√2 = <strong>√2 / 2</strong><br/>' +
            '• cos 45° = <strong>√2 / 2</strong> &nbsp;|&nbsp; tg 45° = ' + L + '/' + L + ' = <strong>1</strong>';
        } else {
          outDedu.innerHTML =
            '<strong>Triângulo Equilátero de lado ℓ = ' + L + ':</strong> metade da base = <strong>' + fmt(L / 2, 1) + '</strong> e altura <strong>h = ' + fmt(L / 2, 1) + '√3</strong>.<br/>' +
            'O recorte forma um triângulo retângulo de <strong>30° e 60°</strong>:<br/>' +
            '• sen 30° = cos 60° = <strong>1/2</strong> &nbsp;|&nbsp; sen 60° = cos 30° = <strong>√3 / 2</strong><br/>' +
            '• tg 30° = <strong>√3 / 3</strong> &nbsp;|&nbsp; tg 60° = <strong>√3</strong>';
        }
      }
      if (outTabela) {
        outTabela.innerHTML =
          'Note que o lado <strong>ℓ = ' + L + '</strong> sempre se cancela na divisão! Por isso os valores de 30°, 45° e 60° são universais.';
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 24, width: 372, height: 296, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));

      var t = rec / 100;
      if (m1.fig === 'quad') {
        textoSvg(gCena, 210, 48, 'RECORTE DO QUADRADO → ÂNGULO DE 45°', '#1d4ed8', 12, 800);
        var qx = 105, qy = 74, qL = 185;
        // Metade superior esquerda (some suavemente com recorte)
        gCena.appendChild(elSvg('polygon', {
          points: qx + ',' + qy + ' ' + (qx + qL) + ',' + qy + ' ' + qx + ',' + (qy + qL),
          fill: 'rgba(148,163,184,' + (0.25 * (1 - 0.7 * t)) + ')', stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '5 4'
        }));
        // Metade inferior direita recortada (desliza)
        var dx = t * 18, dy = t * 14;
        gCena.appendChild(elSvg('polygon', {
          points: (qx + dx) + ',' + (qy + qL + dy) + ' ' + (qx + qL + dx) + ',' + (qy + qL + dy) + ' ' + (qx + qL + dx) + ',' + (qy + dy),
          fill: 'rgba(37,99,235,0.18)', stroke: '#2563eb', 'stroke-width': 2.5
        }));
        gCena.appendChild(elSvg('rect', { x: qx + qL + dx - 12, y: qy + qL + dy - 12, width: 12, height: 12, fill: 'none', stroke: '#16a34a', 'stroke-width': 1.5 }));
        textoSvg(gCena, qx + dx + 36, qy + qL + dy - 8, '45°', '#6d28d9', 12, 800);
        textoSvg(gCena, qx + qL + dx - 18, qy + dy + 38, '45°', '#6d28d9', 12, 800);
        textoSvg(gCena, qx + qL / 2 + dx, qy + qL + dy + 18, 'ℓ = ' + L, '#15803d', 11.5, 800);
        textoSvg(gCena, qx + qL + dx + 10, qy + qL / 2 + dy, 'ℓ = ' + L, '#dc2626', 11.5, 800, 'start');
        textoSvg(gCena, qx + qL / 2 + dx - 16, qy + qL / 2 + dy - 8, 'd = ' + L + '√2', '#1d4ed8', 12, 800);
      } else {
        textoSvg(gCena, 210, 48, 'RECORTE DO EQUILÁTERO → 30° E 60°', '#6d28d9', 12, 800);
        var bx = 92, by = 262, baseL = 210, alt = 182;
        var midX = bx + baseL / 2, topY = by - alt;
        // Metade esquerda
        gCena.appendChild(elSvg('polygon', {
          points: bx + ',' + by + ' ' + midX + ',' + by + ' ' + midX + ',' + topY,
          fill: 'rgba(148,163,184,' + (0.25 * (1 - 0.7 * t)) + ')', stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '5 4'
        }));
        // Metade direita destacada
        var dx2 = t * 18;
        gCena.appendChild(elSvg('polygon', {
          points: (midX + dx2) + ',' + by + ' ' + (bx + baseL + dx2) + ',' + by + ' ' + (midX + dx2) + ',' + topY,
          fill: 'rgba(124,58,237,0.18)', stroke: '#7c3aed', 'stroke-width': 2.5
        }));
        gCena.appendChild(elSvg('rect', { x: midX + dx2, y: by - 12, width: 12, height: 12, fill: 'none', stroke: '#16a34a', 'stroke-width': 1.5 }));
        textoSvg(gCena, bx + baseL + dx2 - 30, by - 8, '60°', '#6d28d9', 11.5, 800);
        textoSvg(gCena, midX + dx2 + 16, topY + 38, '30°', '#dc2626', 11.5, 800);
        textoSvg(gCena, midX + dx2 + baseL / 4, by + 18, 'ℓ/2 = ' + fmt(L / 2, 1), '#15803d', 11, 800);
        textoSvg(gCena, midX + dx2 - 8, by - alt / 2, 'h=' + fmt(L / 2, 1) + '√3', '#dc2626', 10.5, 800, 'end');
        textoSvg(gCena, midX + dx2 + baseL / 4 + 24, by - alt / 2 - 8, 'ℓ = ' + L, '#1d4ed8', 11.5, 800);
      }
    }

    /* ===================================================================
       ESTAÇÃO 2: SIMULADOR DUPLA VISADA (30° → 60°)
       =================================================================== */
    var m2Dist = 40;
    var rngM2D = byId('rng-nt-dist');
    var valM2D = byId('val-nt-dist');
    var outM2Res = byId('nt-m2-res');

    function renderM2() {
      var d = m2Dist;
      if (valM2D) valM2D.textContent = d + ' m';
      var hExata = d / 2;
      var hNum = hExata * Math.sqrt(3);
      var xPerto = d / 2;

      if (outM2Res) {
        outM2Res.innerHTML =
          '<strong>Propriedade geométrica (30° → 60°):</strong> o triângulo formado pelas duas visadas é isósceles (ângulos 30° e 30°)!<br/>' +
          '• Distância da posição final até a torre: <strong>x = d/2 = ' + fmt(xPerto, 1) + ' m</strong><br/>' +
          '• Altura da torre: <strong>h = ' + fmt(hExata, 1) + '√3 m ≈ <span style="color:var(--green);">' + fmt(hNum, 2) + ' m</span></strong>';
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 24, width: 372, height: 296, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 48, 'PROBLEMA CLÁSSICO DE DUPLA VISADA (30° → 60°)', '#1e293b', 11, 800);

      // Geometria exata (30° e 60°, com d = 2x e h = x√3)
      var soloY = 266, tx = 304, hPx = 148;
      var xPx = hPx / Math.sqrt(3); // ~85.45 px -> atan(h/x) = 60.0°
      var dPx = 2 * xPx;            // ~170.9 px -> atan(h/(x+d)) = 30.0°
      var topY = soloY - hPx;
      var p2x = tx - xPx;
      var p1x = p2x - dPx;
      gCena.appendChild(elSvg('line', { x1: 36, y1: soloY, x2: 382, y2: soloY, stroke: '#475569', 'stroke-width': 2 }));
      gCena.appendChild(elSvg('rect', { x: tx, y: topY, width: 20, height: soloY - topY, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
      gCena.appendChild(elSvg('line', { x1: p1x, y1: soloY, x2: tx, y2: topY, stroke: '#7c3aed', 'stroke-width': 2.2 }));
      gCena.appendChild(elSvg('line', { x1: p2x, y1: soloY, x2: tx, y2: topY, stroke: '#dc2626', 'stroke-width': 2.2 }));

      textoSvg(gCena, p1x + 34, soloY - 7, '30°', '#6d28d9', 11.5, 800);
      textoSvg(gCena, p2x + 22, soloY - 7, '60°', '#dc2626', 11.5, 800);
      textoSvg(gCena, (p1x + p2x) / 2, soloY + 18, 'd = ' + d + ' m', '#1d4ed8', 11.5, 800);
      textoSvg(gCena, (p2x + tx) / 2, soloY + 18, 'x = ' + fmt(xPerto, 1) + ' m', '#15803d', 11, 800);
      textoSvg(gCena, tx + 26, (topY + soloY) / 2, 'h=' + fmt(hExata, 1) + '√3', '#dc2626', 10.2, 800, 'start');
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO MESTRE DOS NOTÁVEIS
       =================================================================== */
    var desafios = [
      { eq: 'sen 30° + cos 60° + tg 45°', perg: 'Quanto vale essa soma exata?', opcoes: ['2', '1 + √3', '3/2', '√2'], certa: 0, dica: 'sen 30° = 1/2, cos 60° = 1/2 e tg 45° = 1.', exp: '1/2 + 1/2 + 1 = 2.' },
      { eq: 'Escada de 8 m formando 60° com o chão', perg: 'Qual a altura alcançada na parede?', opcoes: ['4√3 m', '4 m', '4√2 m', '8√3 m'], certa: 0, dica: 'Altura é Cateto Oposto a 60° ⇒ h = 8 · sen(60°).', exp: 'h = 8 · (√3 / 2) = 4√3 m.' },
      { eq: 'Rampa sob 45° com altura vertical de 5 m', perg: 'Quanto mede o comprimento inclinado da rampa?', opcoes: ['5√2 m', '5 m', '10 m', '5√3 m'], certa: 0, dica: 'Em um triângulo retângulo de 45°, os catetos são iguais (5 m e 5 m) e a hipotenusa é ℓ√2.', exp: 'sen 45° = 5/x ⇒ √2/2 = 5/x ⇒ x = 10/√2 = 5√2 m.' },
      { eq: 'Observador a 30 m da base de um prédio vê o topo sob 30°', perg: 'Qual é a altura aproximada acima dos olhos do observador?', opcoes: ['10√3 m', '30√3 m', '15 m', '15√3 m'], certa: 0, dica: 'tg(30°) = h / 30, lembrando que tg(30°) = √3 / 3.', exp: 'h = 30 · (√3 / 3) = 10√3 m.' },
      { eq: 'Quadrado de diagonal 6√2 cm', perg: 'Quanto mede o lado desse quadrado?', opcoes: ['6 cm', '12 cm', '3√2 cm', '6√3 cm'], certa: 0, dica: 'A diagonal de um quadrado de lado ℓ vale ℓ√2.', exp: 'ℓ√2 = 6√2 ⇒ ℓ = 6 cm.' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('nt-d-eq'), elDPerg = byId('nt-d-perg'), elDOps = byId('nt-d-opcoes'), elDFeed = byId('nt-d-feed'), elDPlacar = byId('nt-d-placar');
    var btnDDica = byId('btn-nt-dica'), btnDProx = byId('btn-nt-prox');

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
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Excelente!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Revise a tabela:</strong> ' + d.exp; }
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
      gCena.appendChild(elSvg('rect', { x: 26, y: 26, width: 368, height: 294, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 58, 'MESTRE DOS ÂNGULOS NOTÁVEIS (30°, 45°, 60°)', '#6d28d9', 11.5, 800);
      gCena.appendChild(elSvg('rect', { x: 42, y: 84, width: 336, height: 74, rx: 10, fill: '#ffffff', stroke: '#c4b5fd', 'stroke-width': 1.6 }));
      textoSvg(gCena, 210, 128, d.eq, '#0f172a', 14.5, 800);
      textoSvg(gCena, 210, 192, 'sen: 1/2, √2/2, √3/2  |  cos: √3/2, √2/2, 1/2', '#475569', 11.5, 700);
      gCena.appendChild(elSvg('rect', { x: 65, y: 236, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 236, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 274, 'Acertos: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
    }

    function trocarEstacao(est) {
      btnsEst.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-estacao') === est); });
      if (pM1) pM1.style.display = est === 'm1' ? 'block' : 'none';
      if (pM2) pM2.style.display = est === 'm2' ? 'block' : 'none';
      if (pM3) pM3.style.display = est === 'm3' ? 'block' : 'none';
      if (est === 'm1') renderM1();
      else if (est === 'm2') renderM2();
      else carregarDesafio();
    }

    btnsEst.forEach(function (b) { b.addEventListener('click', function () { trocarEstacao(b.getAttribute('data-estacao')); }); });
    btnsFig.forEach(function (b) { b.addEventListener('click', function () { m1.fig = b.getAttribute('data-fig'); renderM1(); }); });
    if (rngLado) rngLado.addEventListener('input', function () { m1.lado = parseInt(rngLado.value, 10); renderM1(); });
    if (rngRec) rngRec.addEventListener('input', function () { m1.recorte = parseInt(rngRec.value, 10); renderM1(); });
    if (rngM2D) rngM2D.addEventListener('input', function () { m2Dist = parseInt(rngM2D.value, 10); renderM2(); });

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
