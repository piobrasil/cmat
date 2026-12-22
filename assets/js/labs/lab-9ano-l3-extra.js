/* =========================================================================
   CMAT — Laboratórios Interativos do 9º Ano • Livro 3 (Lote 2C)
   Detecta automaticamente qual módulo está aberto pelo ID do <svg>:
     - svg-l3-seg-prop   (mod-37-39: Segmentos proporcionais)
     - svg-l3-semelhanca (mod-42-43: Semelhança de polígonos)
     - svg-l3-tri-sem    (mod-47-48: Triângulos semelhantes - AA)
     - svg-l3-tfs        (mod-49-50: Teorema fundamental da semelhança)
     - svg-l3-feixe-ang  (mod-54: Feixe de paralelas e ângulos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  function byId(id) { return document.getElementById(id); }
  function el(tag, attrs, texto) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
    if (typeof texto === 'string' || typeof texto === 'number') n.textContent = String(texto);
    return n;
  }
  function limpar(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function fmt(n, c) {
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') return window.CMAT.fmtBr(n, c);
    return Number(n).toFixed(c === undefined ? 2 : c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }
  function txt(g, x, y, t, cor, tam, peso, anc) {
    g.appendChild(el('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, t));
  }
  function pts(arr) { return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }

  /* 1. mod-37-39: Segmentos Proporcionais */
  function initSegProp() {
    var svg = byId('svg-l3-seg-prop');
    if (!svg) return;
    var g = byId('l3sp-cena');
    var r1 = byId('rng-l3sp-ab'), r2 = byId('rng-l3sp-cd'), r3 = byId('rng-l3sp-ef'), r4 = byId('rng-l3sp-gh');
    var outEq = byId('l3sp-eq'), outDet = byId('l3sp-det');

    function render() {
      var ab = Number(r1.value), cd = Number(r2.value), ef = Number(r3.value), gh = Number(r4.value);
      byId('val-l3sp-ab').textContent = ab + ' cm';
      byId('val-l3sp-cd').textContent = cd + ' cm';
      byId('val-l3sp-ef').textContent = ef + ' cm';
      byId('val-l3sp-gh').textContent = gh + ' cm';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var esc = 24;
      var barras = [
        { nome: 'AB', v: ab, cor: '#2563eb', y: 68 },
        { nome: 'CD', v: cd, cor: '#1d4ed8', y: 112 },
        { nome: 'EF', v: ef, cor: '#7c3aed', y: 176 },
        { nome: 'GH', v: gh, cor: '#6d28d9', y: 220 }
      ];
      barras.forEach(function (b) {
        g.appendChild(el('line', { x1: 86, y1: b.y, x2: 86 + b.v * esc, y2: b.y, stroke: b.cor, 'stroke-width': 12, 'stroke-linecap': 'round' }));
        txt(g, 74, b.y + 4, b.nome, b.cor, 11.5, 800, 'end');
        txt(g, 94 + b.v * esc, b.y + 4, b.v + ' cm', '#334155', 10.5, 700, 'start');
      });
      var raz1 = ab / cd, raz2 = ef / gh;
      var prop = Math.abs(raz1 - raz2) < 1e-6;
      var ghIdeal = (cd * ef) / ab;
      outEq.innerHTML = 'AB/CD = ' + fmt(raz1, 2) + ' &nbsp;|&nbsp; EF/GH = ' + fmt(raz2, 2);
      outDet.innerHTML =
        '• Situação: ' + (prop ? '<strong style="color:var(--green);">PROPORCIONAIS! (AB·GH = CD·EF = ' + (ab * gh) + ')</strong>' : '<strong style="color:var(--red);">Não proporcionais</strong> (AB·GH = ' + (ab * gh) + ' ≠ CD·EF = ' + (cd * ef) + ')') +
        '<br>• 4ª proporcional exata para formar proporção: <strong>GH = ' + fmt(ghIdeal, 2) + ' cm</strong>.';
    }
    [r1, r2, r3, r4].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 2. mod-42-43: Semelhança de Polígonos */
  function initSemelhanca() {
    var svg = byId('svg-l3-semelhanca');
    if (!svg) return;
    var g = byId('l3sm-cena');
    var modo = 'ok';
    var rngK = byId('rng-l3sm-k');
    var outEq = byId('l3sm-eq'), outDet = byId('l3sm-det');

    function render() {
      var k = Number(rngK.value);
      byId('val-l3sm-k').textContent = fmt(k, 1) + '×';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      if (modo === 'ok') {
        var w1 = 64, h1 = 44;
        g.appendChild(el('rect', { x: 56, y: 155 - h1 / 2, width: w1, height: h1, fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb', 'stroke-width': 2.2 }));
        var w2 = w1 * k, h2 = h1 * k;
        g.appendChild(el('rect', { x: 185, y: 155 - h2 / 2, width: w2, height: h2, fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a', 'stroke-width': 2.2 }));
        txt(g, 56 + w1 / 2, 155 + h1 / 2 + 16, '4 × 3', '#1d4ed8', 10.5, 800);
        txt(g, 185 + w2 / 2, 155 + h2 / 2 + 16, fmt(4 * k, 1) + ' × ' + fmt(3 * k, 1), '#15803d', 10.5, 800);
        outEq.innerHTML = '<strong style="color:var(--green);">SEMELHANTES!</strong> (k = ' + fmt(k, 1) + ')';
        outDet.innerHTML = '• Ângulos iguais (todos 90°) <strong>E</strong> lados proporcionais (razão ' + fmt(k, 1) + ').<br>• Razão dos perímetros = ' + fmt(k, 1) + ' • Razão das áreas = k² = ' + fmt(k * k, 2);
      } else if (modo === 'ang') {
        // Quadrado vs Losango: lados proporcionais mas ângulos diferentes!
        g.appendChild(el('rect', { x: 64, y: 108, width: 76, height: 76, fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb', 'stroke-width': 2.2 }));
        g.appendChild(el('polygon', { points: pts([[275, 80], [340, 146], [275, 212], [210, 146]]), fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626', 'stroke-width': 2.2 }));
        txt(g, 102, 204, '90° todos', '#1d4ed8', 10.5, 800);
        txt(g, 275, 232, 'ângulos ≠ 90°', '#dc2626', 10.5, 800);
        outEq.innerHTML = '<strong style="color:var(--red);">NÃO semelhantes!</strong> (Quadrado × Losango)';
        outDet.innerHTML = '• Todos os lados são proporcionais, mas os <strong>ângulos são diferentes</strong>!';
      } else {
        // Quadrado vs Retângulo: ângulos iguais mas lados não proporcionais!
        g.appendChild(el('rect', { x: 64, y: 112, width: 72, height: 72, fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb', 'stroke-width': 2.2 }));
        g.appendChild(el('rect', { x: 205, y: 112, width: 156, height: 72, fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626', 'stroke-width': 2.2 }));
        txt(g, 100, 202, '4 × 4', '#1d4ed8', 10.5, 800);
        txt(g, 283, 202, '8,5 × 4', '#dc2626', 10.5, 800);
        outEq.innerHTML = '<strong style="color:var(--red);">NÃO semelhantes!</strong> (Quadrado × Retângulo)';
        outDet.innerHTML = '• Todos os ângulos são 90°, mas os <strong>lados não são proporcionais</strong>!';
      }
    }
    document.querySelectorAll('.btn-l3sm-modo').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-modo');
        document.querySelectorAll('.btn-l3sm-modo').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        render();
      });
    });
    rngK.addEventListener('input', render);
    render();
  }

  /* 3. mod-47-48: Triângulos Semelhantes (AA) */
  function initTriSem() {
    var svg = byId('svg-l3-tri-sem');
    if (!svg) return;
    var g = byId('l3ts-cena');
    var rA = byId('rng-l3ts-A'), rB = byId('rng-l3ts-B'), rK = byId('rng-l3ts-k');
    var outEq = byId('l3ts-eq'), outDet = byId('l3ts-det');

    function render() {
      var A = Number(rA.value), B = Number(rB.value), k = Number(rK.value);
      if (A + B >= 165) { B = 165 - A; rB.value = String(B); }
      var C = 180 - A - B;
      byId('val-l3ts-A').textContent = A + '°';
      byId('val-l3ts-B').textContent = B + '°';
      byId('val-l3ts-k').textContent = fmt(k, 1) + '×';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      function desenhar(ox, oy, base, fill, stroke, rot) {
        var cLen = base * Math.sin(C * Math.PI / 180) / Math.sin(A * Math.PI / 180);
        // base c = AB -> usamos b=base entre A e B, com ângulos A e B
        var hX = base * Math.tan(B * Math.PI / 180) / (Math.tan(A * Math.PI / 180) + Math.tan(B * Math.PI / 180));
        var hY = hX * Math.tan(A * Math.PI / 180);
        var esc = Math.min(1, 165 / Math.max(1, hY));
        var pA = [ox, oy], pB = [ox + base * esc, oy], pC = [ox + hX * esc, oy - hY * esc];
        g.appendChild(el('polygon', { points: pts([pA, pB, pC]), fill: fill, stroke: stroke, 'stroke-width': 2.2 }));
        txt(g, (pA[0] + pB[0]) / 2, oy + 16, rot, stroke, 10.5, 800);
      }
      desenhar(46, 224, 96, 'rgba(37,99,235,0.18)', '#2563eb', '△ABC (b = 4)');
      desenhar(205, 224, 96 * k, 'rgba(124,58,237,0.18)', '#7c3aed', '△A′B′C′ (b′ = ' + fmt(4 * k, 1) + ')');

      outEq.innerHTML = 'Â = ' + A + '° • B̂ = ' + B + '° • Ĉ = <strong>' + C + '°</strong> (AA ✓)';
      outDet.innerHTML = '• Razão linear: <strong>k = ' + fmt(k, 1) + '</strong><br>• Razão dos perímetros: <strong>' + fmt(k, 1) + '</strong> • Razão das áreas: <strong>k² = ' + fmt(k * k, 2) + '</strong>.';
    }
    [rA, rB, rK].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 4. mod-49-50: Teorema Fundamental da Semelhança */
  function initTFS() {
    var svg = byId('svg-l3-tfs');
    if (!svg) return;
    var g = byId('l3tf-cena');
    var rK = byId('rng-l3tf-k');
    var chkSep = byId('chk-l3tf-sep');
    var outEq = byId('l3tf-eq'), outDet = byId('l3tf-det');

    function render() {
      var k = Number(rK.value);
      byId('val-l3tf-k').textContent = fmt(k, 2);
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      var A = [148, 46], B = [54, 244], C = [258, 244];
      var D = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
      var E = [A[0] + (C[0] - A[0]) * k, A[1] + (C[1] - A[1]) * k];
      g.appendChild(el('polygon', { points: pts([A, B, C]), fill: 'rgba(37,99,235,0.12)', stroke: '#2563eb', 'stroke-width': 2.2 }));
      g.appendChild(el('polygon', { points: pts([A, D, E]), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 2.2 }));
      txt(g, A[0], A[1] - 10, 'A', '#1d4ed8', 11, 800);
      txt(g, B[0] - 10, B[1] + 10, 'B', '#1d4ed8', 11, 800);
      txt(g, C[0] + 10, C[1] + 10, 'C', '#1d4ed8', 11, 800);
      txt(g, D[0] - 12, D[1], 'D', '#6d28d9', 10.5, 800);
      txt(g, E[0] + 12, E[1], 'E', '#6d28d9', 10.5, 800);

      if (chkSep.checked) {
        var dx = 200, dy = 40;
        g.appendChild(el('polygon', { points: pts([[A[0] + dx, A[1] + dy], [D[0] + dx, D[1] + dy], [E[0] + dx, E[1] + dy]]), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 2 }));
        txt(g, A[0] + dx, D[1] + dy + 16, '△ADE separado', '#6d28d9', 10, 800);
      }

      outEq.innerHTML = 'AD/AB = AE/AC = DE/BC = <strong>' + fmt(k, 2) + '</strong>';
      outDet.innerHTML = '• AB = 12 → <strong>AD = ' + fmt(12 * k, 1) + '</strong> • AC = 15 → <strong>AE = ' + fmt(15 * k, 1) + '</strong><br>• BC = 10 → <strong>DE = ' + fmt(10 * k, 1) + '</strong> (DE ∥ BC).';
    }
    rK.addEventListener('input', render);
    chkSep.addEventListener('change', render);
    render();
  }

  /* 5. mod-54: Feixe de Paralelas & Regra dos Bicos */
  function initFeixeAng() {
    var svg = byId('svg-l3-feixe-ang');
    if (!svg) return;
    var g = byId('l3fa-cena');
    var r1 = byId('rng-l3fa-a1'), r2 = byId('rng-l3fa-a2');
    var outEq = byId('l3fa-eq'), outDet = byId('l3fa-det');

    function render() {
      var a1 = Number(r1.value), a2 = Number(r2.value);
      byId('val-l3fa-a1').textContent = a1 + '°';
      byId('val-l3fa-a2').textContent = a2 + '°';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var yR = 64, yS = 240, yP = 152;
      g.appendChild(el('line', { x1: 42, y1: yR, x2: 418, y2: yR, stroke: '#2563eb', 'stroke-width': 2.5 }));
      g.appendChild(el('line', { x1: 42, y1: yS, x2: 418, y2: yS, stroke: '#2563eb', 'stroke-width': 2.5 }));
      g.appendChild(el('line', { x1: 42, y1: yP, x2: 418, y2: yP, stroke: '#dc2626', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }));

      var Px = 290;
      var Ax = Px - 88 / Math.tan(a1 * Math.PI / 180);
      var Bx = Px - 88 / Math.tan(a2 * Math.PI / 180);
      g.appendChild(el('polyline', { points: pts([[Ax, yR], [Px, yP], [Bx, yS]]), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.8 }));
      g.appendChild(el('circle', { cx: Px, cy: yP, r: 4.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.5 }));
      txt(g, Ax + 28, yR + 18, a1 + '°', '#1d4ed8', 11, 800);
      txt(g, Bx + 28, yS - 10, a2 + '°', '#16a34a', 11, 800);
      txt(g, Px - 36, yP - 8, a1 + '°', '#1d4ed8', 10, 800);
      txt(g, Px - 36, yP + 16, a2 + '°', '#16a34a', 10, 800);

      outEq.innerHTML = 'θ = α + β = ' + a1 + '° + ' + a2 + '° = <strong>' + (a1 + a2) + '°</strong>';
      outDet.innerHTML = '• A paralela auxiliar divide θ nos dois alternos internos: ' + a1 + '° e ' + a2 + '°.<br>• Ângulo suplementar ao lado direito: ' + (360 - (a1 + a2)) + '°.';
    }
    [r1, r2].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSegProp();
    initSemelhanca();
    initTriSem();
    initTFS();
    initFeixeAng();
  });
})();
