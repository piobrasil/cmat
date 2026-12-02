/* =========================================================================
   CMAT — Laboratório Interativo: Comprimento, Área, Setor & Coroa Circular
   Livro 7 • Grupo 9 • Módulos 138 a 140
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 185;
  var modoAtual = 'setor'; // 'setor' ou 'coroa'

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

  function mdc(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function fmtPiFrac(num, den) {
    if (num === 0) return '0';
    var g = mdc(num, den);
    var n = num / g;
    var d = den / g;
    if (d === 1) return (n === 1 ? 'π' : n + 'π');
    return n === 1 ? ('π/' + d) : ('(' + n + 'π)/' + d);
  }

  function atualizar() {
    var rngR = byId('rng-cs-r');
    var rngAng = byId('rng-cs-ang');
    var rngRi = byId('rng-cs-ri');
    if (!rngR || !rngAng || !rngRi) return;

    var R = parseInt(rngR.value, 10);
    var theta = parseInt(rngAng.value, 10);
    var rInt = parseInt(rngRi.value, 10);

    if (rInt >= R) {
      rInt = Math.max(1, R - 1);
      rngRi.value = String(rInt);
    }
    rngRi.max = String(Math.max(1, R - 1));

    byId('val-cs-r').textContent = R + ' cm';
    byId('val-cs-ang').textContent = theta + '°';
    byId('val-cs-ri').textContent = rInt + ' cm';

    var grpAng = byId('grp-cs-ang');
    var grpRi = byId('grp-cs-ri');
    if (grpAng) grpAng.style.display = modoAtual === 'setor' ? '' : 'none';
    if (grpRi) grpRi.style.display = modoAtual === 'coroa' ? '' : 'none';

    var rPx = 56 + R * 6.5; // R in [2..12] -> [69..134]
    var rIntPx = rPx * (rInt / R);

    var g = byId('cs-desenho');
    if (g) {
      var html = '';
      if (modoAtual === 'setor') {
        html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + rPx.toFixed(1) + '" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"></circle>';
        if (theta === 360) {
          html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + rPx.toFixed(1) + '" fill="rgba(37,99,235,0.18)" stroke="#16a34a" stroke-width="4"></circle>';
        } else {
          var rad = (theta * Math.PI) / 180;
          var x1 = CX + rPx;
          var y1 = CY;
          var x2 = CX + rPx * Math.cos(-rad);
          var y2 = CY + rPx * Math.sin(-rad);
          var largeArc = theta > 180 ? 1 : 0;
          html += '<path d="M ' + CX + ' ' + CY + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + rPx.toFixed(1) + ' ' + rPx.toFixed(1) + ' 0 ' + largeArc + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="rgba(37,99,235,0.20)" stroke="#2563eb" stroke-width="2"></path>';
          // Arco destacado em verde
          html += '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + rPx.toFixed(1) + ' ' + rPx.toFixed(1) + ' 0 ' + largeArc + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="#16a34a" stroke-width="4.2" stroke-linecap="round"></path>';
          // Arco pequeno de ângulo central
          var rAng = 24;
          var ax2 = CX + rAng * Math.cos(-rad);
          var ay2 = CY + rAng * Math.sin(-rad);
          html += '<path d="M ' + (CX + rAng) + ' ' + CY + ' A ' + rAng + ' ' + rAng + ' 0 ' + largeArc + ' 0 ' + ax2.toFixed(1) + ' ' + ay2.toFixed(1) + '" fill="none" stroke="#7c3aed" stroke-width="2"></path>';
          var midRad = -rad / 2;
          html += '<text x="' + (CX + 38 * Math.cos(midRad)).toFixed(1) + '" y="' + (CY + 38 * Math.sin(midRad) + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">' + theta + '°</text>';
        }
        html += '<circle cx="' + CX + '" cy="' + CY + '" r="4" fill="#0f172a"></circle>';
        html += '<text x="' + (CX + rPx / 2).toFixed(1) + '" y="' + (CY + 15) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">R = ' + R + ' cm</text>';

        // Barra comparativa do arco esticado abaixo
        var compTotal = 310;
        var compArco = compTotal * (theta / 360);
        html += '<line x1="75" y1="342" x2="385" y2="342" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"></line>';
        html += '<line x1="75" y1="342" x2="' + (75 + compArco).toFixed(1) + '" y2="342" stroke="#16a34a" stroke-width="6" stroke-linecap="round"></line>';
        html += '<text x="75" y="331" font-family="-apple-system, sans-serif" font-size="9" font-weight="800" fill="#475569">COMPRIMENTO DO ARCO ESTICADO (' + theta + '° / 360°)</text>';
      } else {
        // Coroa circular
        html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + rPx.toFixed(1) + '" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="2.4"></circle>';
        html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + rIntPx.toFixed(1) + '" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"></circle>';
        html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + (CX + rPx).toFixed(1) + '" y2="' + CY + '" stroke="#2563eb" stroke-width="2.2"></line>';
        html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + CX + '" y2="' + (CY - rIntPx).toFixed(1) + '" stroke="#dc2626" stroke-width="2.2"></line>';
        html += '<circle cx="' + CX + '" cy="' + CY + '" r="4" fill="#0f172a"></circle>';
        html += '<text x="' + (CX + (rPx + rIntPx) / 2).toFixed(1) + '" y="' + (CY + 14) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#1d4ed8">R=' + R + '</text>';
        html += '<text x="' + (CX - 14) + '" y="' + (CY - rIntPx / 2).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#dc2626">r=' + rInt + '</text>';
        html += '<text x="230" y="344" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#1d4ed8">Coroa Circular: A = π·(R² − r²) = π·(' + (R * R) + ' − ' + (rInt * rInt) + ')</text>';
      }
      g.innerHTML = html;
    }

    // Telemetria (exata com π e aproximada com 3,14)
    var C_num = 2 * R;
    var A_num = R * R;
    var C_aprox = C_num * 3.14;
    var A_aprox = A_num * 3.14;

    if (modoAtual === 'setor') {
      var arcoExato = fmtPiFrac(2 * R * theta, 360);
      var arcoAprox = (2 * 3.14 * R * theta) / 360;
      var setorExato = fmtPiFrac(R * R * theta, 360);
      var setorAprox = (3.14 * R * R * theta) / 360;
      var frG = mdc(theta, 360);

      byId('cs-principal').innerHTML = 'Setor (' + theta + '° = ' + (theta / frG) + '/' + (360 / frG) + ' do círculo)';
      byId('cs-medidas-1').innerHTML =
        '<strong>Circunferência total (C = 2πR):</strong> ' + C_num + 'π cm <span style="color:var(--text-sec);">(≈ ' + fmtNum(C_aprox, 2) + ' cm)</span><br/>' +
        '<strong>Círculo total (A = πR²):</strong> ' + A_num + 'π cm² <span style="color:var(--text-sec);">(≈ ' + fmtNum(A_aprox, 2) + ' cm²)</span>';
      byId('cs-medidas-2').innerHTML =
        '<strong>Comprimento do arco (ℓ):</strong> <span style="color:var(--green); font-weight:800;">' + arcoExato + ' cm</span> (≈ ' + fmtNum(arcoAprox, 2) + ' cm)<br/>' +
        '<strong>Área do setor circular:</strong> <span style="color:var(--blue); font-weight:800;">' + setorExato + ' cm²</span> (≈ ' + fmtNum(setorAprox, 2) + ' cm²)';
    } else {
      var diff = R * R - rInt * rInt;
      var coroaAprox = diff * 3.14;
      byId('cs-principal').innerHTML = 'Coroa Circular (R = ' + R + ' cm, r = ' + rInt + ' cm)';
      byId('cs-medidas-1').innerHTML =
        '<strong>Círculo externo (πR²):</strong> ' + (R * R) + 'π cm² &nbsp;•&nbsp; <strong>Interno (πr²):</strong> ' + (rInt * rInt) + 'π cm²';
      byId('cs-medidas-2').innerHTML =
        '<strong>Área da coroa:</strong> <span style="color:var(--blue); font-weight:800;">' + diff + 'π cm²</span> <span style="color:var(--text-sec);">(≈ ' + fmtNum(coroaAprox, 2) + ' cm², usando π ≈ 3,14)</span>';
    }
  }

  function iniciar() {
    var rngR = byId('rng-cs-r');
    var rngAng = byId('rng-cs-ang');
    var rngRi = byId('rng-cs-ri');
    if (!rngR || !rngAng || !rngRi) return;

    rngR.addEventListener('input', atualizar);
    rngAng.addEventListener('input', atualizar);
    rngRi.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-cs-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-cs-modo').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-cs-ang').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngAng.value = btn.getAttribute('data-ang');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
