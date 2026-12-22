/* =========================================================================
   CMAT — Laboratórios Interativos do 9º Ano • Livro 5 (Lote 2D)
   9 simuladores: mod-73-74, 77, 78, 79-80, 82, 89-90, 95, 96, 102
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
  function pts(arr) { return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function eixos(g, xmin, xmax, ymin, ymax) {
    var x0 = 40, y0 = 24, w = 380, h = 256;
    function px(x) { return x0 + ((x - xmin) / (xmax - xmin)) * w; }
    function py(y) { return y0 + h - ((y - ymin) / (ymax - ymin)) * h; }
    g.appendChild(el('rect', { x: x0, y: y0, width: w, height: h, rx: 6, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
    g.appendChild(el('line', { x1: x0, y1: py(0), x2: x0 + w, y2: py(0), stroke: '#334155', 'stroke-width': 1.6 }));
    g.appendChild(el('line', { x1: px(0), y1: y0, x2: px(0), y2: y0 + h, stroke: '#334155', 'stroke-width': 1.6 }));
    return { px: px, py: py };
  }
  function bg(g) { g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 })); }

  // 1. mod-73-74: Equação do 2º grau (incompletas e completa)
  function initEq2() {
    if (!byId('svg-l5-eq2')) return;
    var g = byId('l5e2-cena'), rB = byId('rng-l5e2-b'), rC = byId('rng-l5e2-c');
    function render() {
      var b = Number(rB.value), c = Number(rC.value);
      byId('val-l5e2-b').textContent = b; byId('val-l5e2-c').textContent = c;
      var tipo = (b === 0 && c === 0) ? 'Incompleta (b=c=0)' : (b === 0 ? 'Incompleta (b=0)' : (c === 0 ? 'Incompleta (c=0)' : 'Completa'));
      limpar(g); var ax = eixos(g, -5, 5, -6, 6);
      var p = [];
      for (var x = -5; x <= 5; x += 0.1) { var y = x * x + b * x + c; if (y >= -6.3 && y <= 6.3) p.push([ax.px(x), ax.py(y)]); }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
      var d = b * b - 4 * c;
      var sTxt = 'S = ∅';
      if (d >= 0) {
        var r1 = (-b - Math.sqrt(d)) / 2, r2 = (-b + Math.sqrt(d)) / 2;
        sTxt = d === 0 ? ('S = {' + fmt(r1, 2) + '}') : ('S = {' + fmt(r1, 2) + '; ' + fmt(r2, 2) + '}');
        if (Math.abs(r1) <= 5) g.appendChild(el('circle', { cx: ax.px(r1), cy: ax.py(0), r: 5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }));
        if (Math.abs(r2) <= 5) g.appendChild(el('circle', { cx: ax.px(r2), cy: ax.py(0), r: 5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }));
      }
      byId('l5e2-eq').innerHTML = 'x² ' + (b >= 0 ? '+ ' : '− ') + Math.abs(b) + 'x ' + (c >= 0 ? '+ ' : '− ') + Math.abs(c) + ' = 0';
      byId('l5e2-det').innerHTML = '• Tipo: <strong>' + tipo + '</strong> • Δ = ' + d + '<br>• Conjunto-solução: <strong>' + sTxt + '</strong>.';
    }
    [rB, rC].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  // 2. mod-77: Das raízes ao trinômio
  function initRaizesTri() {
    if (!byId('svg-l5-raizes-tri')) return;
    var g = byId('l5rt-cena'), r1E = byId('rng-l5rt-1'), r2E = byId('rng-l5rt-2');
    function render() {
      var r1 = Number(r1E.value), r2 = Number(r2E.value);
      byId('val-l5rt-1').textContent = r1; byId('val-l5rt-2').textContent = r2;
      var S = r1 + r2, P = r1 * r2;
      limpar(g); var ax = eixos(g, -5, 5, -6, 6);
      var p = [];
      for (var x = -5; x <= 5; x += 0.1) { var y = (x - r1) * (x - r2); if (y >= -6.3 && y <= 6.3) p.push([ax.px(x), ax.py(y)]); }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.5 }));
      g.appendChild(el('circle', { cx: ax.px(r1), cy: ax.py(0), r: 5.5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }));
      g.appendChild(el('circle', { cx: ax.px(r2), cy: ax.py(0), r: 5.5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }));
      byId('l5rt-eq').innerHTML = 'x² ' + (-S >= 0 ? '+ ' : '− ') + Math.abs(S) + 'x ' + (P >= 0 ? '+ ' : '− ') + Math.abs(P) + ' = 0';
      byId('l5rt-det').innerHTML = '• Fatorada: (x − (' + r1 + '))(x − (' + r2 + '))<br>• S = ' + S + ' (b = ' + (-S) + ') • P = ' + P + ' (c = ' + P + ').';
    }
    [r1E, r2E].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  // 3. mod-78: Quantidade de raízes reais (Δ)
  function initQtdRaizes() {
    if (!byId('svg-l5-qtd-raizes')) return;
    var g = byId('l5qr-cena'), rB = byId('rng-l5qr-b'), rC = byId('rng-l5qr-c');
    function render() {
      var b = Number(rB.value), c = Number(rC.value), d = b * b - 4 * c;
      byId('val-l5qr-b').textContent = b; byId('val-l5qr-c').textContent = c;
      limpar(g); var ax = eixos(g, -5, 5, -6, 6);
      var cor = d > 0 ? '#16a34a' : (d === 0 ? '#7c3aed' : '#dc2626');
      var p = [];
      for (var x = -5; x <= 5; x += 0.1) { var y = x * x + b * x + c; if (y >= -6.3 && y <= 6.3) p.push([ax.px(x), ax.py(y)]); }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: cor, 'stroke-width': 2.6 }));
      var msg = d > 0 ? '2 raízes reais distintas' : (d === 0 ? '1 raiz real dupla (tangente)' : '0 raízes reais (S = ∅)');
      byId('l5qr-eq').innerHTML = 'Δ = <strong style="color:' + cor + ';">' + d + '</strong>';
      byId('l5qr-det').innerHTML = '• ' + msg;
    }
    [rB, rC].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  // 4. mod-79-80: Equações literais
  function initLit() {
    if (!byId('svg-l5-lit')) return;
    var g = byId('l5lt-cena'), rM = byId('rng-l5lt-m');
    function render() {
      var m = Number(rM.value); byId('val-l5lt-m').textContent = m;
      limpar(g); bg(g);
      g.appendChild(el('rect', { x: 46, y: 54, width: 368, height: 186, rx: 12, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 96, 'x² − (m + 2)x + 2m = 0', '#1d4ed8', 15, 800);
      txt(g, 230, 140, 'Fatorando: (x − m)(x − 2) = 0', '#6d28d9', 13.5, 800);
      txt(g, 230, 194, 'Para m = ' + m + '  ⇒  S = {' + Math.min(2, m) + '; ' + Math.max(2, m) + '}', '#15803d', 15.5, 800);
      byId('l5lt-eq').innerHTML = 'Raízes: <strong>x₁ = 2</strong> e <strong>x₂ = m (' + m + ')</strong>';
      byId('l5lt-det').innerHTML = m === 2 ? '• Caso especial m = 2: <strong>raiz dupla</strong> (Δ = 0)!' : '• Equação literal resolve-se normalmente tratando m como número fixo.';
    }
    rM.addEventListener('input', render); render();
  }

  // 5. mod-82: Equação fracionária redutível ao 2º grau
  function initFrac2() {
    if (!byId('svg-l5-frac2')) return;
    var g = byId('l5f2-cena'), sel = byId('sel-l5f2-ex');
    var dados = {
      'ex1': { eq: 'x + 6/x = 5', ce: 'x ≠ 0', poly: 'x² − 5x + 6 = 0', raizes: '2 e 3', descart: 'Nenhuma', ok: 'S = {2; 3}' },
      'ex2': { eq: 'x²/(x − 2) = 4/(x − 2)', ce: 'x ≠ 2', poly: 'x² = 4 ⇒ x = ±2', raizes: '−2 e +2', descart: 'x = +2 (anula x − 2!)', ok: 'S = {−2}' },
      'ex3': { eq: '1/(x − 1) + x = 2', ce: 'x ≠ 1', poly: 'x² − 3x + 3 = 0', raizes: 'Δ = −3 < 0', descart: '—', ok: 'S = ∅' }
    };
    function render() {
      var d = dados[sel.value] || dados.ex1;
      limpar(g); bg(g);
      g.appendChild(el('rect', { x: 46, y: 46, width: 368, height: 204, rx: 12, fill: '#f8fafc', stroke: '#7c3aed', 'stroke-width': 2 }));
      txt(g, 230, 86, d.eq, '#1d4ed8', 16, 800);
      txt(g, 230, 122, 'Restrição (C.E.): ' + d.ce, '#dc2626', 12.5, 800);
      txt(g, 230, 158, 'Reduzida: ' + d.poly + '  ⇒  ' + d.raizes, '#334155', 12, 700);
      txt(g, 230, 194, 'Descartada: ' + d.descart, '#b91c1c', 11.5, 700);
      txt(g, 230, 228, d.ok, '#15803d', 16, 800);
      byId('l5f2-eq').innerHTML = '<strong>' + d.ok + '</strong>';
      byId('l5f2-det').innerHTML = '• Sempre teste as raízes na condição de existência <strong>' + d.ce + '</strong>!';
    }
    sel.addEventListener('change', render); render();
  }

  // 6. mod-89-90: Problemas do 2º grau (moldura)
  function initProb2() {
    if (!byId('svg-l5-prob2')) return;
    var g = byId('l5p2-cena'), rX = byId('rng-l5p2-x');
    function render() {
      var x = Number(rX.value); byId('val-l5p2-x').textContent = x + ' cm';
      limpar(g); bg(g);
      var W = 10 + 2 * x, H = 8 + 2 * x, esc = 12;
      var rw = W * esc, rh = H * esc, x0 = 230 - rw / 2, y0 = 152 - rh / 2;
      g.appendChild(el('rect', { x: x0, y: y0, width: rw, height: rh, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2 }));
      g.appendChild(el('rect', { x: x0 + x * esc, y: y0 + x * esc, width: 10 * esc, height: 8 * esc, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
      txt(g, 230, 156, 'Foto 10×8', '#1d4ed8', 11, 800);
      txt(g, 230, y0 + rh + 18, W + ' × ' + H + ' = ' + (W * H) + ' cm²', '#b45309', 11.5, 800);
      byId('l5p2-eq').innerHTML = 'Área da moldura = <strong>' + (W * H - 80) + ' cm²</strong>';
      byId('l5p2-det').innerHTML = '• Equação: (10 + 2x)(8 + 2x) − 80 = 4x² + 36x.';
    }
    rX.addEventListener('input', render); render();
  }

  // 7. mod-95: Aplicações de Pitágoras
  function initAplicPit() {
    if (!byId('svg-l5-aplic-pit')) return;
    var g = byId('l5ap-cena'), modo = 'quad', rL = byId('rng-l5ap-l');
    function render() {
      var L = Number(rL.value); byId('val-l5ap-l').textContent = L + ' cm';
      limpar(g); bg(g);
      if (modo === 'quad') {
        var s = 150, x0 = 230 - s / 2, y0 = 75;
        g.appendChild(el('rect', { x: x0, y: y0, width: s, height: s, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
        g.appendChild(el('line', { x1: x0, y1: y0 + s, x2: x0 + s, y2: y0, stroke: '#dc2626', 'stroke-width': 2.6 }));
        txt(g, 230, y0 + s + 18, 'ℓ = ' + L + ' cm', '#1d4ed8', 11.5, 800);
        byId('l5ap-eq').innerHTML = 'd = ' + L + '√2 ≈ <strong>' + fmt(L * Math.SQRT2, 2) + ' cm</strong>';
        byId('l5ap-det').innerHTML = '• Diagonal do quadrado: d² = ℓ² + ℓ² = 2ℓ² ⇒ d = ℓ√2.';
      } else {
        var b = 170, hh = b * Math.sqrt(3) / 2, cx = 230, yb = 228;
        g.appendChild(el('polygon', { points: pts([[cx - b / 2, yb], [cx + b / 2, yb], [cx, yb - hh]]), fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
        g.appendChild(el('line', { x1: cx, y1: yb - hh, x2: cx, y2: yb, stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }));
        txt(g, cx, yb + 18, 'ℓ = ' + L + ' cm', '#15803d', 11.5, 800);
        byId('l5ap-eq').innerHTML = 'h = (' + L + '√3)/2 ≈ <strong>' + fmt(L * Math.sqrt(3) / 2, 2) + ' cm</strong>';
        byId('l5ap-det').innerHTML = '• Altura do equilátero: h² + (ℓ/2)² = ℓ² ⇒ h = ℓ√3/2.';
      }
    }
    document.querySelectorAll('.btn-l5ap-modo').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-modo');
        document.querySelectorAll('.btn-l5ap-modo').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        render();
      });
    });
    rL.addEventListener('input', render); render();
  }

  // 8. mod-96: Razão trigonométrica tangente
  function initTangente() {
    if (!byId('svg-l5-tangente')) return;
    var g = byId('l5tg-cena'), rAng = byId('rng-l5tg-ang'), rCa = byId('rng-l5tg-ca');
    function render() {
      var ang = Number(rAng.value), ca = Number(rCa.value);
      var co = ca * Math.tan(ang * Math.PI / 180);
      byId('val-l5tg-ang').textContent = ang + '°'; byId('val-l5tg-ca').textContent = ca + ' m';
      limpar(g); bg(g);
      var w = Math.min(280, ca * 14), hh = Math.min(185, co * 14);
      var esc = Math.min(1, 185 / Math.max(1, co * 14));
      var x0 = 90, y0 = 236;
      g.appendChild(el('polygon', { points: pts([[x0, y0], [x0 + w * esc, y0], [x0 + w * esc, y0 - hh]]), fill: 'rgba(124,58,237,0.16)', stroke: '#7c3aed', 'stroke-width': 2.2 }));
      txt(g, x0 + (w * esc) / 2, y0 + 18, 'CA = ' + ca + ' m', '#1d4ed8', 11, 800);
      txt(g, x0 + w * esc + 10, y0 - hh / 2, 'CO ≈ ' + fmt(co, 1) + ' m', '#dc2626', 11, 800, 'start');
      byId('l5tg-eq').innerHTML = 'tg ' + ang + '° = CO/CA ≈ <strong>' + fmt(Math.tan(ang * Math.PI / 180), 3) + '</strong>';
      byId('l5tg-det').innerHTML = '• Altura / cateto oposto: <strong>CO ≈ ' + fmt(co, 2) + ' m</strong>.';
    }
    [rAng, rCa].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  // 9. mod-102: Teodolito / situações-problema trigonométricas
  function initProbTrig() {
    if (!byId('svg-l5-prob-trig')) return;
    var g = byId('l5pt-cena'), rD = byId('rng-l5pt-d'), rA = byId('rng-l5pt-ang');
    function render() {
      var d = Number(rD.value), ang = Number(rA.value), hObs = 1.6;
      var hTot = hObs + d * Math.tan(ang * Math.PI / 180);
      byId('val-l5pt-d').textContent = d + ' m'; byId('val-l5pt-ang').textContent = ang + '°';
      limpar(g); bg(g);
      g.appendChild(el('line', { x1: 52, y1: 244, x2: 400, y2: 244, stroke: '#334155', 'stroke-width': 2 }));
      g.appendChild(el('rect', { x: 318, y: 66, width: 42, height: 178, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }));
      g.appendChild(el('line', { x1: 100, y1: 222, x2: 318, y2: 222, stroke: '#2563eb', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }));
      g.appendChild(el('line', { x1: 100, y1: 222, x2: 318, y2: 66, stroke: '#dc2626', 'stroke-width': 2.4 }));
      txt(g, 208, 238, 'd = ' + d + ' m', '#1d4ed8', 11, 800);
      txt(g, 339, 58, 'H ≈ ' + fmt(hTot, 1) + ' m', '#15803d', 11.5, 800);
      byId('l5pt-eq').innerHTML = 'Altura total ≈ <strong>' + fmt(hTot, 2) + ' m</strong>';
      byId('l5pt-det').innerHTML = '• H = 1,6 + ' + d + ' · tg ' + ang + '° = 1,6 + ' + fmt(d * Math.tan(ang * Math.PI / 180), 2) + ' m.';
    }
    [rD, rA].forEach(function (x) { x.addEventListener('input', render); }); render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initEq2(); initRaizesTri(); initQtdRaizes(); initLit(); initFrac2();
    initProb2(); initAplicPit(); initTangente(); initProbTrig();
  });
})();
