/* =========================================================================
   CMAT — Laboratório Interativo: Tabela Trigonométrica & Teodolito (Mód. 98–99)
   3 Estações: 1) Tabela 1°–89° & Busca Inversa  2) Simulador de Teodolito  3) Desafio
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

  function trig(deg) {
    var r = (deg * Math.PI) / 180;
    return {
      sen: Math.sin(r),
      cos: Math.cos(r),
      tg: Math.tan(r)
    };
  }

  function iniciar() {
    var svg = byId('svg-tabela-trig');
    if (!svg) return;

    var gCena = byId('tt-cena');
    var btnsEst = document.querySelectorAll('.btn-tt-estacao');
    var pM1 = byId('tt-painel-m1');
    var pM2 = byId('tt-painel-m2');
    var pM3 = byId('tt-painel-m3');

    var st = { ang: 35, dist: 30, hObs: 1.7, alpha: 38 };
    var rngAng = byId('rng-tt-ang');
    var valAng = byId('val-tt-ang');
    var inpBusca = byId('inp-tt-busca');
    var selTipoBusca = byId('sel-tt-tipo');
    var btnBuscar = byId('btn-tt-buscar');
    var outM1Val = byId('tt-m1-val');
    var outM1Tab = byId('tt-m1-tab');

    function renderM1() {
      var a = st.ang;
      var v = trig(a);
      if (valAng) valAng.textContent = a + '°';
      if (rngAng) rngAng.value = String(a);

      if (outM1Val) {
        outM1Val.innerHTML =
          '<strong>sen(' + a + '°) = ' + v.sen.toFixed(4).replace('.', ',') + '</strong> &nbsp;|&nbsp; ' +
          '<strong>cos(' + a + '°) = ' + v.cos.toFixed(4).replace('.', ',') + '</strong> &nbsp;|&nbsp; ' +
          '<strong>tg(' + a + '°) = ' + v.tg.toFixed(4).replace('.', ',') + '</strong>';
      }

      if (outM1Tab) {
        var inicio = Math.max(1, a - 3), fim = Math.min(89, a + 3);
        var linhas = '<table class="cmat-table center" style="font-size:0.8rem;"><thead><tr><th>Ângulo</th><th>sen</th><th>cos</th><th>tg</th></tr></thead><tbody>';
        for (var d = inicio; d <= fim; d++) {
          var td = trig(d);
          var ativo = d === a ? ' style="background:#dbeafe; font-weight:800; color:#1d4ed8;"' : '';
          linhas += '<tr' + ativo + '><td>' + d + '°</td><td>' + td.sen.toFixed(4).replace('.', ',') + '</td><td>' + td.cos.toFixed(4).replace('.', ',') + '</td><td>' + td.tg.toFixed(4).replace('.', ',') + '</td></tr>';
        }
        linhas += '</tbody></table>';
        outM1Tab.innerHTML = linhas;
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 24, width: 372, height: 296, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 50, 'TRIÂNGULO RETÂNGULO EM ESCALA (' + a + '°)', '#1d4ed8', 12, 800);

      // Hipotenusa normalizada visualmente para caber no quadro sem cortar rótulos
      var ox = 66, oy = 264, maxW = 215, maxH = 175;
      var scale = Math.min(maxW / Math.max(0.08, v.cos), maxH / Math.max(0.08, v.sen));
      var wT = v.cos * scale, hT = v.sen * scale;

      gCena.appendChild(elSvg('polygon', {
        points: ox + ',' + oy + ' ' + (ox + wT) + ',' + oy + ' ' + (ox + wT) + ',' + (oy - hT),
        fill: 'rgba(37,99,235,0.14)', stroke: '#2563eb', 'stroke-width': 2.5
      }));
      var sqR = Math.min(11, wT * 0.35, hT * 0.35);
      if (sqR >= 4) {
        gCena.appendChild(elSvg('rect', { x: ox + wT - sqR, y: oy - sqR, width: sqR, height: sqR, fill: 'none', stroke: '#334155', 'stroke-width': 1.4 }));
      }
      textoSvg(gCena, ox + 36, oy - 8, a + '°', '#6d28d9', 12, 800);
      textoSvg(gCena, ox + wT / 2, oy + 18, 'CA ≈ ' + v.cos.toFixed(4).replace('.', ','), '#15803d', 11, 800);
      textoSvg(gCena, ox + wT + 6, oy - hT / 2, 'CO ≈ ' + v.sen.toFixed(4).replace('.', ','), '#dc2626', 10.5, 800, 'start');
      textoSvg(gCena, ox + wT / 2 - 16, oy - hT / 2 - 10, 'Hip = 1', '#1d4ed8', 11, 800);
      textoSvg(gCena, 210, 304, 'Complementar no topo: ' + (90 - a) + '°', '#475569', 11, 700);
    }

    function buscarInverso() {
      if (!inpBusca || !selTipoBusca) return;
      var raw = parseFloat(inpBusca.value.replace(',', '.'));
      if (isNaN(raw)) return;
      var tipo = selTipoBusca.value;
      if (tipo === 'ang') {
        st.ang = Math.max(1, Math.min(89, Math.round(raw)));
      } else {
        var melhor = 1, menorDiff = 9999;
        for (var d = 1; d <= 89; d++) {
          var val = trig(d)[tipo];
          var diff = Math.abs(val - raw);
          if (diff < menorDiff) { menorDiff = diff; melhor = d; }
        }
        st.ang = melhor;
      }
      renderM1();
    }

    /* ===================================================================
       ESTAÇÃO 2: SIMULADOR DE TEODOLITO (MEDIÇÃO INDIRETA)
       =================================================================== */
    var rngDist = byId('rng-tt-dist'), rngObs = byId('rng-tt-obs'), rngAlpha = byId('rng-tt-alpha');
    var valDist = byId('val-tt-dist'), valObs = byId('val-tt-obs'), valAlpha = byId('val-tt-alpha');
    var outM2Conta = byId('tt-m2-conta');

    function renderM2() {
      var d = st.dist, ho = st.hObs, al = st.alpha;
      var tgA = trig(al).tg;
      var deltaH = d * tgA;
      var hTotal = deltaH + ho;

      if (valDist) valDist.textContent = d + ' m';
      if (valObs) valObs.textContent = fmt(ho, 1) + ' m';
      if (valAlpha) valAlpha.textContent = al + '°';

      if (outM2Conta) {
        outM2Conta.innerHTML =
          '<strong>1. Desnível acima dos olhos (Δh):</strong> tg(' + al + '°) = Δh / ' + d + ' ⇒ Δh = ' + d + ' · ' + tgA.toFixed(4).replace('.', ',') + ' = <strong>' + fmt(deltaH, 2) + ' m</strong>' +
          '<br/><strong>2. Somar altura do observador:</strong> H = ' + fmt(deltaH, 2) + ' + ' + fmt(ho, 1) + ' = <strong style="color:var(--green);">' + fmt(hTotal, 2) + ' m</strong>';
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 24, width: 372, height: 296, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 48, 'MEDIÇÃO INDIRETA COM TEODOLITO', '#1e293b', 12, 800);

      var soloY = 278, predX = 304, predW = 46;
      var hObsPx = Math.round(18 + (ho - 1.2) * 14);
      var olhoY = soloY - hObsPx;
      // Escala isotrópica: observador se aproxima/afasta conforme d (10..60 m) preservando o ângulo real α
      var baseAlvo = 68 + ((d - 10) / 50) * 156;
      var maxAltPx = olhoY - 76;
      var basePx = Math.min(baseAlvo, maxAltPx / Math.max(0.05, tgA));
      var altPx = basePx * tgA;
      var obsX = predX - basePx;
      var topoY = olhoY - altPx;

      // Solo
      gCena.appendChild(elSvg('line', { x1: 40, y1: soloY, x2: 380, y2: soloY, stroke: '#475569', 'stroke-width': 2 }));
      // Prédio
      gCena.appendChild(elSvg('rect', { x: predX, y: topoY, width: predW, height: soloY - topoY, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
      // Observador
      gCena.appendChild(elSvg('line', { x1: obsX, y1: soloY, x2: obsX, y2: soloY - hObsPx, stroke: '#7c3aed', 'stroke-width': 3 }));
      gCena.appendChild(elSvg('circle', { cx: obsX, cy: soloY - hObsPx - 5, r: 5, fill: '#7c3aed' }));

      // Linha horizontal dos olhos e visada
      gCena.appendChild(elSvg('line', { x1: obsX, y1: olhoY, x2: predX, y2: olhoY, stroke: '#16a34a', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }));
      gCena.appendChild(elSvg('line', { x1: obsX, y1: olhoY, x2: predX, y2: topoY, stroke: '#dc2626', 'stroke-width': 2.2 }));

      textoSvg(gCena, (obsX + predX) / 2, soloY + 16, 'd = ' + d + ' m', '#15803d', 11, 800);
      textoSvg(gCena, obsX + 38, olhoY - 8, 'α = ' + al + '°', '#dc2626', 11, 800);
      textoSvg(gCena, predX + predW / 2, topoY - 8, 'H ≈ ' + fmt(hTotal, 2) + ' m', '#1d4ed8', 11.5, 800);
      textoSvg(gCena, obsX - 6, soloY - 12, fmt(ho, 1) + 'm', '#6d28d9', 9.5, 800, 'end');
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO DA TABELA TRIGONOMÉTRICA
       =================================================================== */
    var desafios = [
      { info: 'Dados da tabela: sen(25°)=0,4226 | cos(25°)=0,9063 | tg(25°)=0,4663', perg: 'Um avião decola sob ângulo de 25° e percorre 2.000 m no ar (hipotenusa). Qual a altura atingida?', opcoes: ['845,2 m', '1.812,6 m', '932,6 m', '473,3 m'], certa: 0, dica: 'A distância percorrida no ar é a hipotenusa; a altura é o Cateto Oposto ⇒ use sen(25°).', exp: 'h = 2000 · sen(25°) = 2000 · 0,4226 = 845,2 m.' },
      { info: 'Dados da tabela: sen(40°)=0,6428 | cos(40°)=0,7660 | tg(40°)=0,8391', perg: 'Um poste projeta sombra horizontal de 10 m quando o Sol está a 40° de elevação. Qual a altura do poste?', opcoes: ['8,391 m', '6,428 m', '7,660 m', '11,917 m'], certa: 0, dica: 'Sombra (10 m) é Cateto Adjacente; altura do poste é Cateto Oposto ⇒ use tg(40°).', exp: 'h = 10 · tg(40°) = 10 · 0,8391 = 8,391 m.' },
      { info: 'Em um triângulo retângulo, CO = 7 cm e Hipotenusa = 10 cm', perg: 'Sabendo que sen(44°) ≈ 0,6947 e sen(45°) ≈ 0,7071, de qual ângulo o vértice mais se aproxima?', opcoes: ['44°', '45°', '25°', '60°'], certa: 0, dica: 'Calcule sen(θ) = 7 / 10 = 0,7000 e compare na tabela!', exp: '|0,7000 − 0,6947| = 0,0053, que é menor que |0,7071 − 0,7000| = 0,0071 ⇒ mais próximo de 44°.' },
      { info: 'Dados: sen(38°)=0,6157 | cos(38°)=0,7880 | tg(38°)=0,7813', perg: 'Uma escada de 5 m forma 38° com o solo. A que distância da parede está a base da escada?', opcoes: ['3,94 m', '3,08 m', '3,91 m', '6,34 m'], certa: 0, dica: 'Base no solo = Cateto Adjacente; escada = Hipotenusa (5 m) ⇒ use cos(38°).', exp: 'd = 5 · cos(38°) = 5 · 0,7880 = 3,94 m.' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('tt-d-eq'), elDPerg = byId('tt-d-perg'), elDOps = byId('tt-d-opcoes'), elDFeed = byId('tt-d-feed'), elDPlacar = byId('tt-d-placar');
    var btnDDica = byId('btn-tt-dica'), btnDProx = byId('btn-tt-prox');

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
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Confira o cálculo:</strong> ' + d.exp; }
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
      textoSvg(gCena, 210, 58, 'DESAFIO DA TABELA TRIGONOMÉTRICA', '#1d4ed8', 12, 800);
      gCena.appendChild(elSvg('rect', { x: 42, y: 84, width: 336, height: 74, rx: 10, fill: '#ffffff', stroke: '#93c5fd', 'stroke-width': 1.5 }));
      textoSvg(gCena, 210, 126, 'Consulte os valores e escolha a razão correta!', '#0f172a', 12.5, 800);
      textoSvg(gCena, 210, 192, d.perg.slice(0, 46) + '...', '#475569', 11, 700);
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
    if (rngAng) rngAng.addEventListener('input', function () { st.ang = parseInt(rngAng.value, 10); renderM1(); });
    if (btnBuscar) btnBuscar.addEventListener('click', buscarInverso);

    if (rngDist) rngDist.addEventListener('input', function () { st.dist = parseInt(rngDist.value, 10); renderM2(); });
    if (rngObs) rngObs.addEventListener('input', function () { st.hObs = parseFloat(rngObs.value); renderM2(); });
    if (rngAlpha) rngAlpha.addEventListener('input', function () { st.alpha = parseInt(rngAlpha.value, 10); renderM2(); });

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
