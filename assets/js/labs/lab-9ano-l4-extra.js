/* =========================================================================
   CMAT — Laboratórios Interativos do 9º Ano • Livro 4 (Lote 2C)
   Detecta automaticamente qual módulo está aberto pelo ID do <svg>:
     - svg-l4-rac-conj       (mod-59: Racionalização com conjugado)
     - svg-l4-cubo-soma      (mod-60-61: Cubo da soma e da diferença)
     - svg-l4-quad-3         (mod-62: Quadrado da soma de 3 termos)
     - svg-l4-dif-quad       (mod-65-66: Diferença de dois quadrados)
     - svg-l4-tqp            (mod-67-68: Trinômio quadrado perfeito)
     - svg-l4-soma-dif-cubos (mod-71-72: Soma e diferença de dois cubos)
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

  /* 1. mod-59: Racionalização com Conjugado */
  function initRacConj() {
    var svg = byId('svg-l4-rac-conj');
    if (!svg) return;
    var g = byId('l4rc-cena');
    var sinal = '-';
    var rK = byId('rng-l4rc-k'), rA = byId('rng-l4rc-a'), rB = byId('rng-l4rc-b');
    var outEq = byId('l4rc-eq'), outDet = byId('l4rc-det');

    function render() {
      var k = Number(rK.value), a = Number(rA.value), b = Number(rB.value);
      if (b >= a) { b = Math.max(1, a - 1); rB.value = String(b); }
      byId('val-l4rc-k').textContent = k;
      byId('val-l4rc-a').textContent = a;
      byId('val-l4rc-b').textContent = b;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var conj = sinal === '-' ? '+' : '−';
      var sOrig = sinal === '-' ? '−' : '+';
      var den = a - b;
      var valOrig = sinal === '-' ? k / (Math.sqrt(a) - Math.sqrt(b)) : k / (Math.sqrt(a) + Math.sqrt(b));
      var valFin = sinal === '-' ? k * (Math.sqrt(a) + Math.sqrt(b)) / den : k * (Math.sqrt(a) - Math.sqrt(b)) / den;

      var caixas = [
        { y: 40, lbl: 'FRAÇÃO ORIGINAL', t: k + ' / (√' + a + ' ' + sOrig + ' √' + b + ')', cor: '#2563eb', bg: '#eff6ff' },
        { y: 120, lbl: 'MULTIPLICA PELO CONJUGADO (= 1)', t: k + '(√' + a + ' ' + conj + ' √' + b + ') / (' + a + ' − ' + b + ')', cor: '#7c3aed', bg: '#f5f3ff' },
        { y: 200, lbl: 'RESULTADO RACIONALIZADO', t: (k % den === 0 ? (k / den === 1 ? '' : k / den) : (k + '/' + den + ' · ')) + '(√' + a + ' ' + conj + ' √' + b + ')', cor: '#16a34a', bg: '#f0fdf4' }
      ];
      caixas.forEach(function (c) {
        g.appendChild(el('rect', { x: 50, y: c.y, width: 360, height: 58, rx: 10, fill: c.bg, stroke: c.cor, 'stroke-width': 2 }));
        txt(g, 66, c.y + 20, c.lbl, c.cor, 9.5, 800, 'start');
        txt(g, 230, c.y + 42, c.t, '#0f172a', 13, 800);
      });
      outEq.innerHTML = 'Denominador final: <strong>' + a + ' − ' + b + ' = ' + den + '</strong>';
      outDet.innerHTML = '• Antes: ≈ ' + fmt(valOrig, 4) + ' &nbsp;|&nbsp; Depois: ≈ <strong>' + fmt(valFin, 4) + '</strong> (idênticos!).';
    }
    document.querySelectorAll('.btn-l4rc-sin').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sinal = btn.getAttribute('data-sin');
        document.querySelectorAll('.btn-l4rc-sin').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
        render();
      });
    });
    [rK, rA, rB].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 2. mod-60-61: Cubo da Soma e da Diferença */
  function initCuboSoma() {
    var svg = byId('svg-l4-cubo-soma');
    if (!svg) return;
    var g = byId('l4cs-cena');
    var sinal = '+';
    var rA = byId('rng-l4cs-a'), rB = byId('rng-l4cs-b');
    var outEq = byId('l4cs-eq'), outDet = byId('l4cs-det');

    function render() {
      var a = Number(rA.value), b = Number(rB.value);
      if (b >= a) { b = a - 1; rB.value = String(b); }
      byId('val-l4cs-a').textContent = a;
      byId('val-l4cs-b').textContent = b;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var t1 = a * a * a, t2 = 3 * a * a * b, t3 = 3 * a * b * b, t4 = b * b * b;
      var total = sinal === '+' ? Math.pow(a + b, 3) : Math.pow(a - b, 3);
      var itens = [
        { nome: 'a³', v: t1, cor: '#2563eb' },
        { nome: (sinal === '+' ? '+' : '−') + '3a²b', v: t2, cor: '#7c3aed' },
        { nome: '+3ab²', v: t3, cor: '#16a34a' },
        { nome: (sinal === '+' ? '+' : '−') + 'b³', v: t4, cor: '#d97706' }
      ];
      var maxV = Math.max(t1, t2, t3, t4, 1);
      itens.forEach(function (it, i) {
        var bx = 66 + i * 86;
        var bh = (it.v / maxV) * 165;
        g.appendChild(el('rect', { x: bx, y: 228 - bh, width: 62, height: bh, rx: 6, fill: it.cor, opacity: 0.85 }));
        txt(g, bx + 31, 228 - bh - 7, String(it.v), '#0f172a', 11, 800);
        txt(g, bx + 31, 248, it.nome, it.cor, 11.5, 800);
      });
      txt(g, 230, 42, '(' + a + ' ' + (sinal === '+' ? '+' : '−') + ' ' + b + ')³ = ' + total, '#0f172a', 14, 800);
      outEq.innerHTML = '(' + a + ' ' + (sinal === '+' ? '+' : '−') + ' ' + b + ')³ = <strong>' + total + '</strong>';
      outDet.innerHTML = '• Termos: ' + t1 + ' ' + (sinal === '+' ? '+ ' : '− ') + t2 + ' + ' + t3 + ' ' + (sinal === '+' ? '+ ' : '− ') + t4 + ' = <strong>' + total + '</strong>.';
    }
    document.querySelectorAll('.btn-l4cs-sin').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sinal = btn.getAttribute('data-sin');
        document.querySelectorAll('.btn-l4cs-sin').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
        render();
      });
    });
    [rA, rB].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 3. mod-62: Quadrado da Soma de Três Termos */
  function initQuad3() {
    var svg = byId('svg-l4-quad-3');
    if (!svg) return;
    var g = byId('l4q3-cena');
    var rA = byId('rng-l4q3-a'), rB = byId('rng-l4q3-b'), rC = byId('rng-l4q3-c');
    var outEq = byId('l4q3-eq'), outDet = byId('l4q3-det');

    function render() {
      var a = Number(rA.value), b = Number(rB.value), c = Number(rC.value);
      byId('val-l4q3-a').textContent = a; byId('val-l4q3-b').textContent = b; byId('val-l4q3-c').textContent = c;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      var S = a + b + c, esc = 216 / S;
      var x0 = (460 - 216) / 2, y0 = 42;
      var dims = [a, b, c], nomes = ['a', 'b', 'c'], off = [0, a * esc, (a + b) * esc];
      for (var r = 0; r < 3; r++) {
        for (var col = 0; col < 3; col++) {
          var diag = r === col;
          var w = dims[col] * esc, hh = dims[r] * esc;
          var cor = diag ? ['#dbeafe', '#2563eb'] : (r + col === 1 ? ['#ede9fe', '#7c3aed'] : (r + col === 2 ? ['#dcfce7', '#16a34a'] : ['#fef3c7', '#d97706']));
          g.appendChild(el('rect', { x: x0 + off[col], y: y0 + off[r], width: w, height: hh, fill: cor[0], stroke: cor[1], 'stroke-width': 1.8 }));
          var val = dims[r] * dims[col];
          txt(g, x0 + off[col] + w / 2, y0 + off[r] + hh / 2 + 4, String(val), cor[1], Math.min(w, hh) < 28 ? 8.5 : 11, 800);
        }
      }
      var tot = S * S;
      outEq.innerHTML = '(' + a + ' + ' + b + ' + ' + c + ')² = <strong>' + tot + '</strong>';
      outDet.innerHTML = '• Diagonal: ' + (a*a) + ' + ' + (b*b) + ' + ' + (c*c) + ' = <strong>' + (a*a + b*b + c*c) + '</strong><br>• Pares: 2(' + (a*b) + ') + 2(' + (a*c) + ') + 2(' + (b*c) + ') = <strong>' + (2*(a*b + a*c + b*c)) + '</strong>.';
    }
    [rA, rB, rC].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 4. mod-65-66: Diferença de Dois Quadrados */
  function initDifQuad() {
    var svg = byId('svg-l4-dif-quad');
    if (!svg) return;
    var g = byId('l4dq-cena');
    var rP = byId('rng-l4dq-p'), rQ = byId('rng-l4dq-q'), rX = byId('rng-l4dq-x');
    var outEq = byId('l4dq-eq'), outDet = byId('l4dq-det');

    function render() {
      var p = Number(rP.value), q = Number(rQ.value), x = Number(rX.value);
      byId('val-l4dq-p').textContent = p; byId('val-l4dq-q').textContent = q; byId('val-l4dq-x').textContent = x;
      var A = p * x, B = q;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      var pStr = p === 1 ? 'x' : (p + 'x');
      txt(g, 230, 56, (p * p === 1 ? '' : p * p) + 'x² − ' + (q * q) + ' = (' + pStr + ' + ' + q + ')(' + pStr + ' − ' + q + ')', '#1d4ed8', 13, 800);

      var esc = Math.min(130 / Math.max(A, B), 260 / (A + B));
      var w1 = A * esc, w2 = B * esc;
      g.appendChild(el('rect', { x: 70, y: 92, width: w1, height: w1, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 70 + w1 / 2, 92 + w1 / 2 + 4, A + '²=' + (A * A), '#1d4ed8', 10.5, 800);
      txt(g, 70 + w1 + 20, 92 + w1 / 2 + 5, '−', '#dc2626', 20, 800);
      g.appendChild(el('rect', { x: 110 + w1, y: 92 + Math.max(0, (w1 - w2) / 2), width: w2, height: w2, fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2 }));
      txt(g, 110 + w1 + w2 / 2, 92 + w1 / 2 + 4, B + '²=' + (B * B), '#b91c1c', 10, 800);

      var val = A * A - B * B;
      outEq.innerHTML = '(' + pStr + ' + ' + q + ')(' + pStr + ' − ' + q + ')';
      outDet.innerHTML = '• Para x = ' + x + ': ' + (A * A) + ' − ' + (B * B) + ' = (' + (A + B) + ') · (' + (A - B) + ') = <strong>' + val + '</strong>.';
    }
    [rP, rQ, rX].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 5. mod-67-68: Trinômio Quadrado Perfeito (TQP) */
  function initTQP() {
    var svg = byId('svg-l4-tqp');
    if (!svg) return;
    var g = byId('l4tqp-cena');
    var rA = byId('rng-l4tqp-a'), rB = byId('rng-l4tqp-b'), rC = byId('rng-l4tqp-c');
    var outEq = byId('l4tqp-eq'), outDet = byId('l4tqp-det');

    function render() {
      var a = Number(rA.value), b = Number(rB.value), c = Number(rC.value);
      byId('val-l4tqp-a').textContent = a; byId('val-l4tqp-b').textContent = b; byId('val-l4tqp-c').textContent = c;
      var ideal = 2 * a * c;
      var ok = Math.abs(b) === ideal;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var cor = ok ? '#16a34a' : '#dc2626';
      var bg = ok ? '#f0fdf4' : '#fef2f2';
      g.appendChild(el('rect', { x: 48, y: 66, width: 364, height: 158, rx: 12, fill: bg, stroke: cor, 'stroke-width': 2.5 }));
      var aStr = a === 1 ? 'x' : (a + 'x');
      var trStr = (a * a === 1 ? '' : a * a) + 'x² ' + (b >= 0 ? '+ ' : '− ') + Math.abs(b) + 'x + ' + (c * c);
      txt(g, 230, 108, trStr, '#0f172a', 15, 800);
      txt(g, 230, 144, 'Termo do meio esperado: ±2 · ' + a + ' · ' + c + ' = ±' + ideal, '#475569', 11.5, 700);
      txt(g, 230, 184, ok ? ('✓ É TQP!  (' + aStr + (b >= 0 ? ' + ' : ' − ') + c + ')²') : ('✗ NÃO é TQP! (diferença: ' + Math.abs(Math.abs(b) - ideal) + ')'), cor, 13.5, 800);

      outEq.innerHTML = ok ? ('<strong style="color:var(--green);">(' + aStr + (b >= 0 ? ' + ' : ' − ') + c + ')²</strong>') : '<strong style="color:var(--red);">Não fecha quadrado perfeito!</strong>';
      outDet.innerHTML = '• Raiz do 1º: ' + aStr + ' • Raiz do 3º: ' + c + '<br>• Teste: 2 · (' + aStr + ') · (' + c + ') = <strong>' + ideal + 'x</strong> (atual: ' + Math.abs(b) + 'x).';
    }
    [rA, rB, rC].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 6. mod-71-72: Soma e Diferença de Dois Cubos */
  function initSomaDifCubos() {
    var svg = byId('svg-l4-soma-dif-cubos');
    if (!svg) return;
    var g = byId('l4sd-cena');
    var sinal = '+';
    var rA = byId('rng-l4sd-a'), rB = byId('rng-l4sd-b');
    var outEq = byId('l4sd-eq'), outDet = byId('l4sd-det');

    function render() {
      var a = Number(rA.value), b = Number(rB.value);
      byId('val-l4sd-a').textContent = a; byId('val-l4sd-b').textContent = b;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var f1 = sinal === '+' ? (a + b) : (a - b);
      var f2 = sinal === '+' ? (a * a - a * b + b * b) : (a * a + a * b + b * b);
      var lhs = sinal === '+' ? (a * a * a + b * b * b) : (a * a * a - b * b * b);
      var sM = sinal === '+' ? '+' : '−';
      var sO = sinal === '+' ? '−' : '+';

      txt(g, 230, 56, 'Regra M.O.P. de Sinais', '#7c3aed', 12, 800);
      g.appendChild(el('rect', { x: 46, y: 78, width: 368, height: 64, rx: 10, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 117, 'a³ ' + sM + ' b³  =  (a ' + sM + ' b) · (a² ' + sO + ' ab + b²)', '#1e3a8a', 13.5, 800);
      txt(g, 165, 162, 'Mesmo', '#2563eb', 10, 800);
      txt(g, 265, 162, 'Oposto', '#dc2626', 10, 800);
      txt(g, 338, 162, 'Positivo', '#16a34a', 10, 800);

      g.appendChild(el('rect', { x: 46, y: 186, width: 368, height: 68, rx: 10, fill: '#f0fdf4', stroke: '#16a34a', 'stroke-width': 2 }));
      txt(g, 230, 214, a + '³ ' + sM + ' ' + b + '³ = (' + f1 + ') · (' + (a * a) + ' ' + sO + ' ' + (a * b) + ' + ' + (b * b) + ')', '#14532d', 12.2, 800);
      txt(g, 230, 238, lhs + ' = ' + f1 + ' · ' + f2 + ' = ' + (f1 * f2) + ' ✓', '#15803d', 13, 800);

      outEq.innerHTML = a + '³ ' + sM + ' ' + b + '³ = <strong>' + lhs + '</strong>';
      outDet.innerHTML = '• Fatoração numérica: (' + f1 + ') × (' + f2 + ') = <strong>' + (f1 * f2) + '</strong>.';
    }
    document.querySelectorAll('.btn-l4sd-sin').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sinal = btn.getAttribute('data-sin');
        document.querySelectorAll('.btn-l4sd-sin').forEach(function (x) { x.classList.toggle('ativo', x === btn); });
        render();
      });
    });
    [rA, rB].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initRacConj();
    initCuboSoma();
    initQuad3();
    initDifQuad();
    initTQP();
    initSomaDifCubos();
  });
})();
