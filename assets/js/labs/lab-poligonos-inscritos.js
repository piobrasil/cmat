/* =========================================================================
   CMAT — Laboratório Interativo: Estação Polígonos Regulares Inscritos
   Livro 7 • Grupo 9 • Módulos 136 e 137 (Triângulo, Quadrado e Hexágono)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 190;
  var nAtual = 3;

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

  function atualizar() {
    var rngR = byId('rng-pi-r');
    if (!rngR) return;

    var R = parseInt(rngR.value, 10);
    var mostrarTri = byId('chk-pi-tri') ? byId('chk-pi-tri').checked : true;
    byId('val-pi-r').textContent = R + ' cm';

    var rPx = 74 + R * 5.2; // R in [2..12] => rPx in [84.4..136.4]
    var rotBase = nAtual === 4 ? -Math.PI / 4 : -Math.PI / 2;

    var vertices = [];
    for (var i = 0; i < nAtual; i++) {
      var ang = rotBase + (i * 2 * Math.PI) / nAtual;
      vertices.push({
        x: CX + rPx * Math.cos(ang),
        y: CY + rPx * Math.sin(ang)
      });
    }

    // Lado entre vértice 0 e vértice 1 (ou entre vértice inferior no triângulo/quadrado/hexágono)
    var idxA = nAtual === 3 ? 1 : (nAtual === 4 ? 1 : 2);
    var idxB = (idxA + 1) % nAtual;
    var pA = vertices[idxA];
    var pB = vertices[idxB];
    var pM = { x: (pA.x + pB.x) / 2, y: (pA.y + pB.y) / 2 };

    var g = byId('pi-desenho');
    if (g) {
      var html = '';
      // Circunferência circunscrita
      html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + rPx.toFixed(1) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"></circle>';

      // Polígono inscrito
      var ptsStr = vertices.map(function (v) { return v.x.toFixed(1) + ',' + v.y.toFixed(1); }).join(' ');
      html += '<polygon points="' + ptsStr + '" fill="rgba(37,99,235,0.09)" stroke="#2563eb" stroke-width="2.7" stroke-linejoin="round"></polygon>';

      // Triângulo retângulo de dedução (O, M, B)
      if (mostrarTri) {
        html += '<polygon points="' + CX + ',' + CY + ' ' + pM.x.toFixed(1) + ',' + pM.y.toFixed(1) + ' ' + pB.x.toFixed(1) + ',' + pB.y.toFixed(1) + '" fill="rgba(22,163,74,0.16)" stroke="none"></polygon>';
      }

      // Raio R (O -> pB) e segundo raio (O -> pA) se destacando ângulo central
      html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + pB.x.toFixed(1) + '" y2="' + pB.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"></line>';
      if (mostrarTri) {
        html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + pA.x.toFixed(1) + '" y2="' + pA.y.toFixed(1) + '" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"></line>';
      }

      // Apótema (O -> pM)
      html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + pM.x.toFixed(1) + '" y2="' + pM.y.toFixed(1) + '" stroke="#16a34a" stroke-width="2.6"></line>';

      // Ângulo reto em M entre apótema e lado
      var ux = (pB.x - pM.x), uy = (pB.y - pM.y);
      var lu = Math.hypot(ux, uy) || 1;
      ux /= lu; uy /= lu;
      var vx = (CX - pM.x), vy = (CY - pM.y);
      var lv = Math.hypot(vx, vy) || 1;
      vx /= lv; vy /= lv;
      var sq = 9;
      html += '<polyline points="' +
        (pM.x + ux * sq).toFixed(1) + ',' + (pM.y + uy * sq).toFixed(1) + ' ' +
        (pM.x + ux * sq + vx * sq).toFixed(1) + ',' + (pM.y + uy * sq + vy * sq).toFixed(1) + ' ' +
        (pM.x + vx * sq).toFixed(1) + ',' + (pM.y + vy * sq).toFixed(1) +
        '" fill="none" stroke="#16a34a" stroke-width="1.6"></polyline>';

      // Centro O e vértices
      html += '<circle cx="' + CX + '" cy="' + CY + '" r="4.2" fill="#0f172a"></circle>';
      html += '<text x="' + (CX - 12) + '" y="' + (CY - 6) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">O</text>';
      vertices.forEach(function (v) {
        html += '<circle cx="' + v.x.toFixed(1) + '" cy="' + v.y.toFixed(1) + '" r="4.2" fill="#2563eb" stroke="#ffffff" stroke-width="1.6"></circle>';
      });

      // Rótulos
      html += '<text x="' + ((CX + pB.x) / 2 + 12).toFixed(1) + '" y="' + ((CY + pB.y) / 2 - 4).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#6d28d9">R</text>';
      html += '<text x="' + ((CX + pM.x) / 2 - 12).toFixed(1) + '" y="' + ((CY + pM.y) / 2 + 4).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#15803d">a' + (nAtual === 3 ? '₃' : (nAtual === 4 ? '₄' : '₆')) + '</text>';
      html += '<text x="' + ((pM.x + pB.x) / 2).toFixed(1) + '" y="' + (pM.y + 18).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">l/2</text>';

      g.innerHTML = html;
    }

    // Cálculos exatos e aproximados
    var lado, apot, ladoExato, apotExato, nome, angCentral;
    if (nAtual === 3) {
      nome = 'Triângulo Equilátero (n = 3)';
      angCentral = 120;
      lado = R * Math.sqrt(3);
      apot = R / 2;
      ladoExato = R + '√3 cm';
      apotExato = (R % 2 === 0) ? (R / 2 + ' cm') : (R + '/2 cm');
    } else if (nAtual === 4) {
      nome = 'Quadrado (n = 4)';
      angCentral = 90;
      lado = R * Math.sqrt(2);
      apot = (R * Math.sqrt(2)) / 2;
      ladoExato = R + '√2 cm';
      apotExato = (R % 2 === 0) ? ((R / 2) + '√2 cm') : ('(' + R + '√2)/2 cm');
    } else {
      nome = 'Hexágono Regular (n = 6)';
      angCentral = 60;
      lado = R;
      apot = (R * Math.sqrt(3)) / 2;
      ladoExato = R + ' cm';
      apotExato = (R % 2 === 0) ? ((R / 2) + '√3 cm') : ('(' + R + '√3)/2 cm');
    }

    var perim = nAtual * lado;
    var areaPol = (perim * apot) / 2;
    var areaCirc = Math.PI * R * R;
    var pct = (areaPol / areaCirc) * 100;

    byId('pi-nome').textContent = nome + ' • Ângulo central: ' + angCentral + '°';
    byId('pi-lado').innerHTML = '<strong>Lado (l):</strong> ' + ladoExato + ' <span style="color:var(--text-sec);">(≈ ' + fmtNum(lado, 2) + ' cm)</span>';
    byId('pi-apot').innerHTML = '<strong>Apótema (a):</strong> ' + apotExato + ' <span style="color:var(--text-sec);">(≈ ' + fmtNum(apot, 2) + ' cm)</span>';
    byId('pi-area').innerHTML = '<strong>Perímetro:</strong> ≈ ' + fmtNum(perim, 2) + ' cm &nbsp;•&nbsp; <strong>Área:</strong> ≈ ' + fmtNum(areaPol, 2) + ' cm² (' + fmtNum(pct, 1) + '% do círculo)';
  }

  function iniciar() {
    var rngR = byId('rng-pi-r');
    if (!rngR) return;

    rngR.addEventListener('input', atualizar);
    var chk = byId('chk-pi-tri');
    if (chk) chk.addEventListener('change', atualizar);

    document.querySelectorAll('.btn-pi-n').forEach(function (btn) {
      btn.addEventListener('click', function () {
        nAtual = parseInt(btn.getAttribute('data-n'), 10);
        document.querySelectorAll('.btn-pi-n').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
