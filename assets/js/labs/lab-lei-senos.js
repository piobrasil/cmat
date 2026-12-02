/* =========================================================================
   CMAT — Laboratório Interativo: Estação Lei dos Senos & Circunferência Circunscrita
   Livro 7 • Grupo 8 • Módulos 129 e 130 (Lei dos senos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 192;

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    var r = Math.round(v * 100) / 100;
    if (Math.abs(r) < 0.005) return '0';
    var c = typeof casas === 'number' ? casas : 2;
    var s = Number(r).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
    return s.replace('-', '−');
  }

  function atualizar(origem) {
    var rngR = byId('rng-ls-r');
    var rngA = byId('rng-ls-a');
    var rngB = byId('rng-ls-b');
    if (!rngR || !rngA || !rngB) return;

    var R = parseFloat(rngR.value);
    var angA = parseInt(rngA.value, 10);
    var angB = parseInt(rngB.value, 10);

    // Garante Â + B̂ <= 165° (logo Ĉ >= 15°)
    if (angA + angB > 165) {
      if (origem === 'B') {
        angA = 165 - angB;
        rngA.value = String(angA);
      } else {
        angB = 165 - angA;
        rngB.value = String(angB);
      }
    }
    var angC = 180 - angA - angB;

    byId('val-ls-r').textContent = fmtNum(R, 1) + ' u';
    byId('val-ls-a').textContent = angA + '°';
    byId('val-ls-b').textContent = angB + '°';
    byId('ls-angc').textContent = angC + '°';

    var radA = angA * Math.PI / 180;
    var radB = angB * Math.PI / 180;
    var radC = angC * Math.PI / 180;

    var senA = Math.sin(radA);
    var senB = Math.sin(radB);
    var senC = Math.sin(radC);

    var a = 2 * R * senA;
    var b = 2 * R * senB;
    var c = 2 * R * senC;

    // Desenho na circunferência circunscrita
    var rPx = 76 + R * 5.6; // para R em [3..10] -> rPx em [92.8..132]
    var phiA = -Math.PI / 2;
    var phiB = phiA + 2 * radC;
    var phiC = phiB + 2 * radA;

    var pA = { x: CX + rPx * Math.cos(phiA), y: CY + rPx * Math.sin(phiA) };
    var pB = { x: CX + rPx * Math.cos(phiB), y: CY + rPx * Math.sin(phiB) };
    var pC = { x: CX + rPx * Math.cos(phiC), y: CY + rPx * Math.sin(phiC) };

    function posForaCirc(phi, extra) {
      return { x: CX + (rPx + extra) * Math.cos(phi), y: CY + (rPx + extra) * Math.sin(phi) };
    }

    function posMeio(p1, p2, offset) {
      var mx = (p1.x + p2.x) / 2;
      var my = (p1.y + p2.y) / 2;
      var gx = (pA.x + pB.x + pC.x) / 3;
      var gy = (pA.y + pB.y + pC.y) / 3;
      var dx = mx - gx, dy = my - gy;
      var len = Math.hypot(dx, dy) || 1;
      return { x: mx + (dx / len) * offset, y: my + (dy / len) * offset };
    }

    var g = byId('ls-desenho');
    if (g) {
      var html = '';
      // Circunferência circunscrita
      html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + rPx.toFixed(1) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"></circle>';
      // Triângulo inscrito
      html += '<polygon points="' + pA.x.toFixed(1) + ',' + pA.y.toFixed(1) + ' ' + pB.x.toFixed(1) + ',' + pB.y.toFixed(1) + ' ' + pC.x.toFixed(1) + ',' + pC.y.toFixed(1) + '" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2.7" stroke-linejoin="round"></polygon>';

      // Raio O -> B destacado
      html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + pB.x.toFixed(1) + '" y2="' + pB.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"></line>';
      html += '<circle cx="' + CX + '" cy="' + CY + '" r="4" fill="#7c3aed"></circle>';
      html += '<text x="' + ((CX + pB.x) / 2 + 8).toFixed(1) + '" y="' + ((CY + pB.y) / 2 - 4).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">R = ' + fmtNum(R, 1) + '</text>';
      html += '<text x="' + (CX - 11) + '" y="' + (CY + 4) + '" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#6d28d9">O</text>';

      // Vértices e ângulos
      [
        { pt: pA, phi: phiA, lbl: 'A (' + angA + '°)', cor: '#2563eb' },
        { pt: pB, phi: phiB, lbl: 'B (' + angB + '°)', cor: '#0f766e' },
        { pt: pC, phi: phiC, lbl: 'C (' + angC + '°)', cor: '#b45309' }
      ].forEach(function (v) {
        var lp = posForaCirc(v.phi, 17);
        html += '<circle cx="' + v.pt.x.toFixed(1) + '" cy="' + v.pt.y.toFixed(1) + '" r="4.8" fill="' + v.cor + '" stroke="#ffffff" stroke-width="1.8"></circle>';
        html += '<text x="' + lp.x.toFixed(1) + '" y="' + (lp.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="' + v.cor + '">' + v.lbl + '</text>';
      });

      // Lados opostos
      var ma = posMeio(pB, pC, 14);
      var mb = posMeio(pA, pC, 15);
      var mc = posMeio(pA, pB, 15);
      html += '<text x="' + ma.x.toFixed(1) + '" y="' + (ma.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#2563eb">a = ' + fmtNum(a, 2) + '</text>';
      html += '<text x="' + mb.x.toFixed(1) + '" y="' + (mb.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#0f766e">b = ' + fmtNum(b, 2) + '</text>';
      html += '<text x="' + mc.x.toFixed(1) + '" y="' + (mc.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#b45309">c = ' + fmtNum(c, 2) + '</text>';

      g.innerHTML = html;
    }

    // Tabela comparativa das razões = 2R
    var diam = 2 * R;
    byId('ls-diam').innerHTML = 'Diâmetro 2R = <strong>' + fmtNum(diam, 1) + ' u</strong>';
    byId('ls-tabela').innerHTML =
      '<table style="width:100%; border-collapse:collapse; font-size:0.79rem; text-align:center;">' +
        '<thead><tr style="background:var(--bg-subtle);">' +
          '<th style="padding:0.32rem; border:1px solid var(--border);">Relação</th>' +
          '<th style="padding:0.32rem; border:1px solid var(--border);">Lado</th>' +
          '<th style="padding:0.32rem; border:1px solid var(--border);">sen</th>' +
          '<th style="padding:0.32rem; border:1px solid var(--border);">Razão = 2R</th>' +
        '</tr></thead>' +
        '<tbody>' +
          '<tr><td style="padding:0.32rem; border:1px solid var(--border); font-weight:700; color:#2563eb;">a / sen ' + angA + '°</td><td style="padding:0.32rem; border:1px solid var(--border);">' + fmtNum(a, 2) + '</td><td style="padding:0.32rem; border:1px solid var(--border);">' + fmtNum(senA, 3) + '</td><td style="padding:0.32rem; border:1px solid var(--border); font-weight:800;">' + fmtNum(a / senA, 1) + '</td></tr>' +
          '<tr><td style="padding:0.32rem; border:1px solid var(--border); font-weight:700; color:#0f766e;">b / sen ' + angB + '°</td><td style="padding:0.32rem; border:1px solid var(--border);">' + fmtNum(b, 2) + '</td><td style="padding:0.32rem; border:1px solid var(--border);">' + fmtNum(senB, 3) + '</td><td style="padding:0.32rem; border:1px solid var(--border); font-weight:800;">' + fmtNum(b / senB, 1) + '</td></tr>' +
          '<tr><td style="padding:0.32rem; border:1px solid var(--border); font-weight:700; color:#b45309;">c / sen ' + angC + '°</td><td style="padding:0.32rem; border:1px solid var(--border);">' + fmtNum(c, 2) + '</td><td style="padding:0.32rem; border:1px solid var(--border);">' + fmtNum(senC, 3) + '</td><td style="padding:0.32rem; border:1px solid var(--border); font-weight:800;">' + fmtNum(c / senC, 1) + '</td></tr>' +
        '</tbody>' +
      '</table>';
  }

  function iniciar() {
    var rngR = byId('rng-ls-r');
    var rngA = byId('rng-ls-a');
    var rngB = byId('rng-ls-b');
    if (!rngR || !rngA || !rngB) return;

    rngR.addEventListener('input', function () { atualizar('R'); });
    rngA.addEventListener('input', function () { atualizar('A'); });
    rngB.addEventListener('input', function () { atualizar('B'); });

    document.querySelectorAll('.btn-ls-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngR.value = btn.getAttribute('data-r');
        rngA.value = btn.getAttribute('data-a');
        rngB.value = btn.getAttribute('data-b');
        atualizar('preset');
      });
    });

    atualizar('init');
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
