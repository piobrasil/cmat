/* =========================================================================
   CMAT — Laboratório Interativo: Explorador de Homotetia
   Centro O arrastável no plano cartesiano + marcações de compasso
   Livro 3 • Grupo 3 • Módulos 44 a 46 (Ampliar e reduzir: homotetia)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ORIG = [
    { nome: 'A', x: 1, y: 1 },
    { nome: 'B', x: 3, y: 1 },
    { nome: 'C', x: 1, y: 2.5 }
  ];

  var ox = 0;
  var oy = 0;

  var CX = 210;
  var CY = 194;
  var STEP = 21;

  function byId(id) {
    return document.getElementById(id);
  }

  function toSvgX(x) { return CX + x * STEP; }
  function toSvgY(y) { return CY - y * STEP; }
  function fromSvgX(sx) { return (sx - CX) / STEP; }
  function fromSvgY(sy) { return (CY - sy) / STEP; }

  function fmtNum(v, casas) {
    var r = Math.round(v * 100) / 100;
    if (Math.abs(r) < 0.005) r = 0;
    var c = typeof casas === 'number' ? casas : 2;
    var s = Number(r).toFixed(c).replace(/\.?0+$/, '').replace('.', ',');
    return s.replace('-', '−');
  }

  function desenharPlano() {
    var gMalha = byId('hom-malha');
    var gEixos = byId('hom-eixos');
    if (!gMalha || !gEixos) return;

    var xMin = toSvgX(-8), xMax = toSvgX(8), yTop = toSvgY(8), yBot = toSvgY(-8);
    var mHtml = '';
    for (var i = -8; i <= 8; i++) {
      var x = toSvgX(i), y = toSvgY(i), prin = (i % 2 === 0);
      mHtml += '<line x1="' + x + '" y1="' + yTop + '" x2="' + x + '" y2="' + yBot + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.75') + '"></line>';
      mHtml += '<line x1="' + xMin + '" y1="' + y + '" x2="' + xMax + '" y2="' + y + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.75') + '"></line>';
    }
    gMalha.innerHTML = mHtml;

    var eHtml = '';
    eHtml += '<line x1="' + (xMin - 6) + '" y1="' + CY + '" x2="' + (xMax + 10) + '" y2="' + CY + '" stroke="#0f172a" stroke-width="1.8"></line>';
    eHtml += '<polygon points="' + (xMax + 12) + ',' + CY + ' ' + (xMax + 4) + ',' + (CY - 4) + ' ' + (xMax + 4) + ',' + (CY + 4) + '" fill="#0f172a"></polygon>';
    eHtml += '<text x="' + (xMax + 14) + '" y="' + (CY + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">x</text>';

    eHtml += '<line x1="' + CX + '" y1="' + (yBot + 6) + '" x2="' + CX + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    eHtml += '<polygon points="' + CX + ',' + (yTop - 12) + ' ' + (CX - 4) + ',' + (yTop - 4) + ' ' + (CX + 4) + ',' + (yTop - 4) + '" fill="#0f172a"></polygon>';
    eHtml += '<text x="' + (CX + 8) + '" y="' + (yTop - 6) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">y</text>';

    for (var t = -8; t <= 8; t += 2) {
      if (t === 0) continue;
      var tx = toSvgX(t), ty = toSvgY(t), lbl = t < 0 ? ('−' + Math.abs(t)) : String(t);
      eHtml += '<line x1="' + tx + '" y1="' + (CY - 3) + '" x2="' + tx + '" y2="' + (CY + 3) + '" stroke="#334155" stroke-width="1.2"></line>';
      eHtml += '<line x1="' + (CX - 3) + '" y1="' + ty + '" x2="' + (CX + 3) + '" y2="' + ty + '" stroke="#334155" stroke-width="1.2"></line>';
      eHtml += '<text x="' + tx + '" y="' + (CY + 14) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + lbl + '</text>';
      eHtml += '<text x="' + (CX - 7) + '" y="' + (ty + 3.2) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    eHtml += '<text x="' + (CX - 7) + '" y="' + (CY + 13) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">0</text>';
    gEixos.innerHTML = eHtml;
  }

  function atualizarLabHomotetia() {
    var rng = byId('rng-hom-k');
    if (!rng) return;

    var k = parseFloat(rng.value);
    if (Math.abs(k) < 0.01) {
      k = 0.25;
      rng.value = '0.25';
    }
    byId('val-hom-k').textContent = fmtNum(k, 2);

    var img = ORIG.map(function (p) {
      return {
        nome: p.nome + "'",
        x: ox + k * (p.x - ox),
        y: oy + k * (p.y - oy)
      };
    });

    var sxO = toSvgX(ox);
    var syO = toSvgY(oy);
    var mostrarCompasso = byId('chk-hom-compasso') ? byId('chk-hom-compasso').checked : true;

    var raiosHtml = '';
    for (var i = 0; i < 3; i++) {
      var p = ORIG[i], q = img[i];
      raiosHtml += '<line x1="' + sxO.toFixed(1) + '" y1="' + syO.toFixed(1) + '" x2="' + toSvgX(p.x).toFixed(1) + '" y2="' + toSvgY(p.y).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"></line>';
      raiosHtml += '<line x1="' + sxO.toFixed(1) + '" y1="' + syO.toFixed(1) + '" x2="' + toSvgX(q.x).toFixed(1) + '" y2="' + toSvgY(q.y).toFixed(1) + '" stroke="#a855f7" stroke-width="1.3" stroke-dasharray="4 3"></line>';
    }

    // Marcações de compasso ao longo do raio OB (sempre distinto de O na maioria dos casos)
    if (mostrarCompasso) {
      var ref = (Math.hypot(ORIG[1].x - ox, ORIG[1].y - oy) > 0.2) ? ORIG[1] : ORIG[2];
      var vx = toSvgX(ref.x) - sxO;
      var vy = toSvgY(ref.y) - syO;
      var distPx = Math.hypot(vx, vy);
      if (distPx > 6) {
        var ux = -vy / distPx, uy = vx / distPx; // perpendicular
        var passos = Math.floor(Math.abs(k));
        var sinalK = k >= 0 ? 1 : -1;
        for (var s = 1; s <= passos; s++) {
          var mx = sxO + sinalK * s * vx;
          var my = syO + sinalK * s * vy;
          raiosHtml += '<line x1="' + (mx - ux * 5).toFixed(1) + '" y1="' + (my - uy * 5).toFixed(1) + '" x2="' + (mx + ux * 5).toFixed(1) + '" y2="' + (my + uy * 5).toFixed(1) + '" stroke="#16a34a" stroke-width="2"></line>';
        }
        // Arco discreto de raio OB em torno de O
        raiosHtml += '<circle cx="' + sxO.toFixed(1) + '" cy="' + syO.toFixed(1) + '" r="' + distPx.toFixed(1) + '" fill="none" stroke="#16a34a" stroke-width="1" stroke-dasharray="2 4" opacity="0.45"></circle>';
      }
    }
    byId('hom-raios').innerHTML = raiosHtml;

    byId('hom-poly-orig').setAttribute('points', ORIG.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' '));
    byId('hom-poly-img').setAttribute('points', img.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' '));

    var lblHtml = '';
    ORIG.forEach(function (p) {
      var sx = toSvgX(p.x), sy = toSvgY(p.y);
      lblHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="3.5" fill="#2563eb"></circle>';
      lblHtml += '<text x="' + (sx + 5).toFixed(1) + '" y="' + (sy - 5).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">' + p.nome + '</text>';
    });
    img.forEach(function (p) {
      var sx = toSvgX(p.x), sy = toSvgY(p.y);
      lblHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="3.5" fill="#7c3aed"></circle>';
      lblHtml += '<text x="' + (sx + 5).toFixed(1) + '" y="' + (sy - 5).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">' + p.nome + '</text>';
    });
    lblHtml += '<circle id="hom-ponto-o" cx="' + sxO.toFixed(1) + '" cy="' + syO.toFixed(1) + '" r="6.5" fill="#dc2626" stroke="#ffffff" stroke-width="2" style="cursor:grab;"></circle>';
    lblHtml += '<text x="' + (sxO - 9).toFixed(1) + '" y="' + (syO + 15).toFixed(1) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">O(' + fmtNum(ox, 1) + ';' + fmtNum(oy, 1) + ')</text>';
    byId('hom-labels').innerHTML = lblHtml;

    var absK = Math.abs(k);
    var tipo = '';
    if (Math.abs(k - 1) < 0.01) tipo = 'Identidade (k = 1): A\'B\'C\' coincide com ABC.';
    else if (Math.abs(k + 1) < 0.01) tipo = 'Simetria central em relação a O (k = −1): mesma medida, invertida.';
    else if (k > 1) tipo = 'Homotetia direta com ampliação (k > 1).';
    else if (k > 0 && k < 1) tipo = 'Homotetia direta com redução (0 < k < 1).';
    else if (k < -1) tipo = 'Homotetia inversa com ampliação (k < −1, figura invertida).';
    else tipo = 'Homotetia inversa com redução (−1 < k < 0, figura invertida).';

    byId('hom-classificacao').textContent = tipo;
    byId('hom-razao-lados').innerHTML = '<strong>Centro O(' + fmtNum(ox, 1) + '; ' + fmtNum(oy, 1) + ') • Razão linear (|k|):</strong> ' + fmtNum(absK, 2) + ' • Lados correspondentes permanecem paralelos.';
    byId('hom-razao-area').textContent = 'Razão entre as áreas (k²): ' + fmtNum(k * k, 2) + '× a área do triângulo original.';

    var cHtml = '';
    for (var j = 0; j < 3; j++) {
      cHtml += '<strong>' + ORIG[j].nome + '</strong>(' + fmtNum(ORIG[j].x, 2) + '; ' + fmtNum(ORIG[j].y, 2) + ') → <strong style="color:var(--purple);">' + img[j].nome + '</strong>(' + fmtNum(img[j].x, 2) + '; ' + fmtNum(img[j].y, 2) + ')' + (j < 2 ? '<br/>' : '');
    }
    byId('hom-coords').innerHTML = cHtml;
  }

  function configurarArrasteO() {
    var svg = byId('svg-homotetia');
    if (!svg) return;
    var arrastando = false;

    function clientParaSvg(ev) {
      var rect = svg.getBoundingClientRect();
      var cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      var cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
      return { x: ((cx - rect.left) / rect.width) * 440, y: ((cy - rect.top) / rect.height) * 400 };
    }

    function iniciar(ev) {
      if (ev.target && ev.target.id === 'hom-ponto-o') {
        ev.preventDefault();
        arrastando = true;
      }
    }

    function mover(ev) {
      if (!arrastando) return;
      ev.preventDefault();
      var pt = clientParaSvg(ev);
      ox = Math.max(-4, Math.min(4, Math.round(fromSvgX(pt.x) * 2) / 2));
      oy = Math.max(-4, Math.min(4, Math.round(fromSvgY(pt.y) * 2) / 2));
      atualizarLabHomotetia();
    }

    function finalizar() { arrastando = false; }

    svg.addEventListener('mousedown', iniciar);
    window.addEventListener('mousemove', mover);
    window.addEventListener('mouseup', finalizar);
    svg.addEventListener('touchstart', iniciar, { passive: false });
    window.addEventListener('touchmove', mover, { passive: false });
    window.addEventListener('touchend', finalizar);
  }

  function iniciarLabHomotetia() {
    var rng = byId('rng-hom-k');
    if (!rng) return;

    desenharPlano();
    configurarArrasteO();
    rng.addEventListener('input', atualizarLabHomotetia);

    document.querySelectorAll('.btn-hom-k').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-k');
        if (val !== null) { rng.value = val; atualizarLabHomotetia(); }
      });
    });

    document.querySelectorAll('.btn-hom-centro').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ox = parseFloat(btn.getAttribute('data-ox'));
        oy = parseFloat(btn.getAttribute('data-oy'));
        document.querySelectorAll('.btn-hom-centro').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarLabHomotetia();
      });
    });

    var chk = byId('chk-hom-compasso');
    if (chk) chk.addEventListener('change', atualizarLabHomotetia);

    atualizarLabHomotetia();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabHomotetia);
})();
