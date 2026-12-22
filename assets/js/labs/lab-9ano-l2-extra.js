/* =========================================================================
   CMAT — Laboratórios Interativos do 9º Ano • Livro 2 (Lote 2D)
   9 simuladores: mod-19, 20-21, 25-26, 27, 28-29, 30-31, 32-33, 34-35, 36
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function byId(id) { return document.getElementById(id); }
  function el(t, a, tx) {
    var n = document.createElementNS(NS, t);
    if (a) Object.keys(a).forEach(function (k) { n.setAttribute(k, String(a[k])); });
    if (tx !== undefined) n.textContent = String(tx);
    return n;
  }
  function limpar(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function fmt(n, c) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, c);
    return Number(n).toFixed(c === undefined ? 2 : c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }
  function txt(g, x, y, t, cor, tam, peso, anc) {
    g.appendChild(el('text', { x: x, y: y, 'text-anchor': anc || 'middle', 'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", 'font-size': tam || 11, 'font-weight': peso || 700, fill: cor || '#0f172a' }, t));
  }
  function bg(g) { g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 })); }

  // 1. mod-19: Números reais (diagrama + reta)
  function initReais() {
    if (!byId('svg-l2-reais')) return;
    var g = byId('l2re-cena'), sel = byId('sel-l2re-num');
    var info = {
      '5': { conj: 'ℕ', v: 5, txt: 'Natural, inteiro, racional e real.' },
      '-3': { conj: 'ℤ', v: -3, txt: 'Inteiro negativo, racional e real.' },
      '0.75': { conj: 'ℚ', v: 0.75, txt: 'Decimal exato (3/4): racional e real.' },
      'diz': { conj: 'ℚ', v: 1 / 3, txt: '0,333… = 1/3: dízima periódica é racional!' },
      'sqrt2': { conj: '𝕀', v: Math.SQRT2, txt: '√2 ≈ 1,4142…: infinita e não periódica (irracional).' },
      'pi': { conj: '𝕀', v: Math.PI, txt: 'π ≈ 3,14159…: irracional e real.' }
    };
    function render() {
      var it = info[sel.value] || info['sqrt2'];
      limpar(g); bg(g);
      var sets = [
        { k: 'ℝ', cx: 230, cy: 138, rx: 186, ry: 98, f: '#f1f5f9', s: '#334155', lx: 382, ly: 70 },
        { k: 'ℚ', cx: 170, cy: 146, rx: 112, ry: 74, f: '#dbeafe', s: '#2563eb', lx: 248, ly: 96 },
        { k: 'ℤ', cx: 156, cy: 154, rx: 74, ry: 50, f: '#ede9fe', s: '#7c3aed', lx: 204, ly: 122 },
        { k: 'ℕ', cx: 146, cy: 162, rx: 40, ry: 28, f: '#dcfce7', s: '#16a34a', lx: 146, ly: 158 },
        { k: '𝕀', cx: 344, cy: 148, rx: 56, ry: 62, f: '#fef3c7', s: '#d97706', lx: 344, ly: 112 }
      ];
      sets.forEach(function (c) {
        var ativo = c.k === it.conj;
        g.appendChild(el('ellipse', { cx: c.cx, cy: c.cy, rx: c.rx, ry: c.ry, fill: c.f, stroke: c.s, 'stroke-width': ativo ? 3.2 : 1.6 }));
        txt(g, c.lx, c.ly, c.k, c.s, 12, 800);
      });
      var px = Math.max(52, Math.min(408, 200 + it.v * 44));
      g.appendChild(el('line', { x1: 48, y1: 262, x2: 412, y2: 262, stroke: '#334155', 'stroke-width': 2 }));
      g.appendChild(el('circle', { cx: px, cy: 262, r: 6, fill: '#dc2626', stroke: '#fff', 'stroke-width': 2 }));
      byId('l2re-eq').innerHTML = 'Pertence a <strong>' + it.conj + '</strong> ⊂ ℝ  (≈ ' + fmt(it.v, 3) + ')';
      byId('l2re-det').innerHTML = '• ' + it.txt;
    }
    sel.addEventListener('change', render); render();
  }

  // 2. mod-20-21: Potenciação
  function initPot() {
    if (!byId('svg-l2-pot')) return;
    var g = byId('l2pt-cena'), modo = 'mul';
    var rA = byId('rng-l2pt-a'), rM = byId('rng-l2pt-m'), rN = byId('rng-l2pt-n');
    function render() {
      var a = Number(rA.value), m = Number(rM.value), n = Number(rN.value);
      byId('val-l2pt-a').textContent = a; byId('val-l2pt-m').textContent = m; byId('val-l2pt-n').textContent = n;
      limpar(g); bg(g);
      var exp = modo === 'mul' ? (m + n) : (modo === 'div' ? (m - n) : (m * n));
      var opStr = modo === 'mul' ? (a + '^' + m + ' · ' + a + '^' + n) : (modo === 'div' ? (a + '^' + m + ' ÷ ' + a + '^' + n) : ('(' + a + '^' + m + ')^' + n));
      var res = Math.pow(a, exp);
      g.appendChild(el('rect', { x: 46, y: 74, width: 368, height: 148, rx: 12, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 122, opStr + '  =  ' + a + '^' + exp, '#1d4ed8', 18, 800);
      txt(g, 230, 168, isFinite(res) && Math.abs(res) < 1e7 ? ('= ' + (exp < 0 ? ('1/' + Math.pow(a, -exp) + ' ≈ ' + fmt(res, 4)) : fmt(res, 0))) : ('≈ ' + res.toExponential(2).replace('.', ',')), '#15803d', 15, 800);
      byId('l2pt-eq').innerHTML = 'Expoente resultante: <strong>' + exp + '</strong>';
      byId('l2pt-det').innerHTML = modo === 'mul' ? '• Mesma base multiplicando → <strong>soma os expoentes</strong>.' : (modo === 'div' ? '• Mesma base dividindo → <strong>subtrai os expoentes</strong>.' : '• Potência de potência → <strong>multiplica os expoentes</strong>.');
    }
    document.querySelectorAll('.btn-l2pt-modo').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-modo');
        document.querySelectorAll('.btn-l2pt-modo').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        render();
      });
    });
    [rA, rM, rN].forEach(function (r) { r.addEventListener('input', render); }); render();
  }

  // 3. mod-25-26: Propriedades da radiciação
  function initPropRad() {
    if (!byId('svg-l2-prop-rad')) return;
    var g = byId('l2pr-cena'), rA = byId('rng-l2pr-a'), rB = byId('rng-l2pr-b');
    function render() {
      var a = Number(rA.value), b = Number(rB.value);
      byId('val-l2pr-a').textContent = a; byId('val-l2pr-b').textContent = b;
      limpar(g); bg(g);
      var prod = Math.sqrt(a * b), sep = Math.sqrt(a) * Math.sqrt(b);
      var somaErr = Math.sqrt(a + b), somaSep = Math.sqrt(a) + Math.sqrt(b);
      g.appendChild(el('rect', { x: 42, y: 52, width: 376, height: 84, rx: 10, fill: '#f0fdf4', stroke: '#16a34a', 'stroke-width': 2 }));
      txt(g, 230, 82, '✓ PRODUTO: √(' + a + '·' + b + ') = √' + a + ' · √' + b, '#15803d', 13, 800);
      txt(g, 230, 114, fmt(prod, 3) + '  =  ' + fmt(sep, 3), '#14532d', 14, 800);
      g.appendChild(el('rect', { x: 42, y: 162, width: 376, height: 84, rx: 10, fill: '#fef2f2', stroke: '#dc2626', 'stroke-width': 2 }));
      txt(g, 230, 192, '✗ SOMA (ARMADILHA!): √(' + a + '+' + b + ') ≠ √' + a + ' + √' + b, '#b91c1c', 12.2, 800);
      txt(g, 230, 224, fmt(somaErr, 3) + '  ≠  ' + fmt(somaSep, 3), '#991b1b', 14, 800);
      byId('l2pr-eq').innerHTML = '√(' + (a * b) + ') = ' + fmt(prod, 3) + ' ✓';
      byId('l2pr-det').innerHTML = '• A raiz distribui sobre <strong>× e ÷</strong>, mas <strong>NUNCA</strong> sobre + ou −!';
    }
    [rA, rB].forEach(function (r) { r.addEventListener('input', render); }); render();
  }

  // 4. mod-27: Simplificação de radicais
  function initSimpRad() {
    if (!byId('svg-l2-simp-rad')) return;
    var g = byId('l2sr-cena'), sel = byId('sel-l2sr-n');
    function fatorar(n) {
      var fs = [], d = 2, x = n;
      while (x > 1) { while (x % d === 0) { fs.push(d); x /= d; } d++; }
      return fs;
    }
    function render() {
      var n = Number(sel.value), fs = fatorar(n);
      var cnt = {}, out = 1, inn = 1;
      fs.forEach(function (p) { cnt[p] = (cnt[p] || 0) + 1; });
      Object.keys(cnt).forEach(function (p) {
        out *= Math.pow(Number(p), Math.floor(cnt[p] / 2));
        if (cnt[p] % 2 === 1) inn *= Number(p);
      });
      limpar(g); bg(g);
      var res = inn === 1 ? String(out) : (out === 1 ? ('√' + inn) : (out + '√' + inn));
      g.appendChild(el('rect', { x: 46, y: 54, width: 368, height: 186, rx: 12, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 96, '√' + n + ' = √(' + fs.join(' · ') + ')', '#1d4ed8', 13, 800);
      txt(g, 230, 146, 'Fora da raiz: ' + out + '   •   Dentro da raiz: ' + inn, '#6d28d9', 12, 800);
      txt(g, 230, 202, '√' + n + '  =  ' + res + '  ≈  ' + fmt(Math.sqrt(n), 3), '#15803d', 18, 800);
      byId('l2sr-eq').innerHTML = '√' + n + ' = <strong>' + res + '</strong>';
      byId('l2sr-det').innerHTML = '• Cada par de fatores iguais sai do radical como um único fator.';
    }
    sel.addEventListener('change', render); render();
  }

  // 5. mod-28-29: Aplicando conhecimentos (diagonal e escala)
  function initAplic() {
    if (!byId('svg-l2-aplic')) return;
    var g = byId('l2ap-cena'), rL = byId('rng-l2ap-l');
    function render() {
      var L = Number(rL.value);
      byId('val-l2ap-l').textContent = L + ' cm';
      limpar(g); bg(g);
      var px = Math.min(180, L * 18), x0 = 135, y0 = 152 - px / 2;
      g.appendChild(el('rect', { x: x0, y: y0, width: px, height: px, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2 }));
      g.appendChild(el('line', { x1: x0, y1: y0 + px, x2: x0 + px, y2: y0, stroke: '#dc2626', 'stroke-width': 2.6 }));
      txt(g, x0 + px / 2, y0 + px + 18, 'ℓ = ' + L + ' cm', '#1d4ed8', 11.5, 800);
      txt(g, x0 + px / 2 - 12, y0 + px / 2 - 8, L + '√2', '#dc2626', 13, 800);
      byId('l2ap-eq').innerHTML = 'd = ' + L + '√2 ≈ <strong>' + fmt(L * Math.SQRT2, 2) + ' cm</strong>';
      byId('l2ap-det').innerHTML = '• Área = ' + (L * L) + ' cm² • Perímetro = ' + (4 * L) + ' cm • A diagonal sempre vale ℓ√2!';
    }
    rL.addEventListener('input', render); render();
  }

  // 6. mod-30-31: Adição e subtração de radicais
  function initAddRad() {
    if (!byId('svg-l2-add-rad')) return;
    var g = byId('l2ar-cena'), rP = byId('rng-l2ar-p'), rQ = byId('rng-l2ar-q'), sel = byId('sel-l2ar-r');
    function render() {
      var p = Number(rP.value), q = Number(rQ.value), r = Number(sel.value);
      byId('val-l2ar-p').textContent = p; byId('val-l2ar-q').textContent = q;
      limpar(g); bg(g);
      g.appendChild(el('rect', { x: 46, y: 74, width: 368, height: 152, rx: 12, fill: '#f5f3ff', stroke: '#7c3aed', 'stroke-width': 2 }));
      txt(g, 230, 118, p + '√' + r + ' + ' + q + '√' + r + ' = (' + p + ' + ' + q + ')√' + r, '#6d28d9', 15, 800);
      txt(g, 230, 174, '= ' + (p + q) + '√' + r + '  ≈  ' + fmt((p + q) * Math.sqrt(r), 3), '#15803d', 18, 800);
      byId('l2ar-eq').innerHTML = '<strong>' + (p + q) + '√' + r + '</strong>';
      byId('l2ar-det').innerHTML = '• Somam-se apenas os coeficientes externos; o radical semelhante √' + r + ' é mantido.';
    }
    [rP, rQ].forEach(function (x) { x.addEventListener('input', render); }); sel.addEventListener('change', render); render();
  }

  // 7. mod-32-33: Multiplicação, divisão e potenciação
  function initMulRad() {
    if (!byId('svg-l2-mul-rad')) return;
    var g = byId('l2mr-cena'), rA = byId('rng-l2mr-a'), rB = byId('rng-l2mr-b');
    function render() {
      var a = Number(rA.value), b = Number(rB.value);
      byId('val-l2mr-a').textContent = a; byId('val-l2mr-b').textContent = b;
      limpar(g); bg(g);
      g.appendChild(el('rect', { x: 46, y: 54, width: 368, height: 84, rx: 10, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 102, '√' + a + ' · √' + b + ' = √(' + (a * b) + ') ≈ ' + fmt(Math.sqrt(a * b), 3), '#1d4ed8', 15, 800);
      g.appendChild(el('rect', { x: 46, y: 162, width: 368, height: 84, rx: 10, fill: '#f0fdf4', stroke: '#16a34a', 'stroke-width': 2 }));
      txt(g, 230, 210, '√' + a + ' ÷ √' + b + ' = √(' + a + '/' + b + ') ≈ ' + fmt(Math.sqrt(a / b), 3), '#15803d', 15, 800);
      byId('l2mr-eq').innerHTML = 'Produto: √' + (a * b) + ' | Quociente: √(' + a + '/' + b + ')';
      byId('l2mr-det').innerHTML = '• Com índices iguais, multiplicam-se ou dividem-se os radicandos dentro da mesma raiz.';
    }
    [rA, rB].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  // 8. mod-34-35: Expressões com radicais
  function initExpRad() {
    if (!byId('svg-l2-exp-rad')) return;
    var g = byId('l2er-cena'), rA = byId('rng-l2er-a'), rB = byId('rng-l2er-b');
    function render() {
      var a = Number(rA.value), b = Number(rB.value);
      byId('val-l2er-a').textContent = a; byId('val-l2er-b').textContent = b;
      var val = Math.pow(Math.sqrt(a) + Math.sqrt(b), 2);
      limpar(g); bg(g);
      g.appendChild(el('rect', { x: 42, y: 66, width: 376, height: 166, rx: 12, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 108, '(√' + a + ' + √' + b + ')²', '#1d4ed8', 16, 800);
      txt(g, 230, 148, '= ' + a + ' + 2√(' + (a * b) + ') + ' + b, '#6d28d9', 14.5, 800);
      txt(g, 230, 196, '= ' + (a + b) + ' + 2√' + (a * b) + '  ≈  ' + fmt(val, 3), '#15803d', 16, 800);
      byId('l2er-eq').innerHTML = '<strong>' + (a + b) + ' + 2√' + (a * b) + '</strong>';
      byId('l2er-det').innerHTML = '• Cuidado: (√a + √b)² NÃO é a + b! Nunca esqueça o termo central 2√(ab).';
    }
    [rA, rB].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  // 9. mod-36: Racionalização simples
  function initRacSimples() {
    if (!byId('svg-l2-rac')) return;
    var g = byId('l2ra-cena'), rK = byId('rng-l2ra-k'), rA = byId('rng-l2ra-a');
    function render() {
      var k = Number(rK.value), a = Number(rA.value);
      byId('val-l2ra-k').textContent = k; byId('val-l2ra-a').textContent = a;
      limpar(g); bg(g);
      var exato = k % a === 0 ? ((k / a === 1 ? '' : k / a) + '√' + a) : (k + '√' + a + ' / ' + a);
      g.appendChild(el('rect', { x: 46, y: 66, width: 368, height: 168, rx: 12, fill: '#f0fdf4', stroke: '#16a34a', 'stroke-width': 2 }));
      txt(g, 230, 110, k + ' / √' + a + '  ·  (√' + a + ' / √' + a + ')', '#1d4ed8', 15, 800);
      txt(g, 230, 158, '=  ' + k + '√' + a + ' / ' + a + '  =  ' + exato, '#15803d', 17, 800);
      txt(g, 230, 202, 'Valor decimal invariante ≈ ' + fmt(k / Math.sqrt(a), 4), '#475569', 11.5, 700);
      byId('l2ra-eq').innerHTML = '<strong>' + exato + '</strong>';
      byId('l2ra-det').innerHTML = '• Multiplicar por √' + a + '/√' + a + ' (= 1) transforma o denominador em ' + a + '.';
    }
    [rK, rA].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initReais(); initPot(); initPropRad(); initSimpRad(); initAplic();
    initAddRad(); initMulRad(); initExpRad(); initRacSimples();
  });
})();
