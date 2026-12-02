/* =========================================================================
   CMAT — Laboratório Interativo: Estúdio da Reta y = ax + b
   Livro 6 • Grupo 7 • Módulos 108 e 109 (Gráfico da função polinomial do 1º grau)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 205;
  var STEP = 24; // [-7, 7] => 7 * 24 = 168px
  var LIM = 7;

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

  function formatarLei(a, b) {
    var temA = Math.abs(a) >= 0.005;
    var temB = Math.abs(b) >= 0.005;
    if (!temA && !temB) return 'y = 0';
    var partes = [];
    if (temA) {
      if (Math.abs(a - 1) < 0.005) partes.push('x');
      else if (Math.abs(a + 1) < 0.005) partes.push('−x');
      else partes.push(fmtNum(a, 1) + 'x');
    }
    if (temB) {
      if (!temA) {
        partes.push(fmtNum(b, 1));
      } else if (b > 0) {
        partes.push('+ ' + fmtNum(b, 1));
      } else {
        partes.push('− ' + fmtNum(Math.abs(b), 1));
      }
    }
    return 'y = ' + partes.join(' ');
  }

  function toSvgX(x) { return CX + x * STEP; }
  function toSvgY(y) { return CY - y * STEP; }

  function desenharPlano() {
    var gMalha = byId('f1-malha');
    var gEixos = byId('f1-eixos');
    if (!gMalha || !gEixos) return;

    var xMin = toSvgX(-LIM), xMax = toSvgX(LIM);
    var yTop = toSvgY(LIM), yBot = toSvgY(-LIM);

    var m = '';
    for (var i = -LIM; i <= LIM; i++) {
      var sx = toSvgX(i);
      var sy = toSvgY(i);
      var prin = (i % 2 === 0);
      var cor = prin ? '#e2e8f0' : '#f1f5f9';
      var esp = prin ? '1' : '0.75';
      m += '<line x1="' + sx + '" y1="' + yTop + '" x2="' + sx + '" y2="' + yBot + '" stroke="' + cor + '" stroke-width="' + esp + '"></line>';
      m += '<line x1="' + xMin + '" y1="' + sy + '" x2="' + xMax + '" y2="' + sy + '" stroke="' + cor + '" stroke-width="' + esp + '"></line>';
    }
    gMalha.innerHTML = m;

    var e = '';
    e += '<line x1="' + (xMin - 8) + '" y1="' + CY + '" x2="' + (xMax + 12) + '" y2="' + CY + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + (xMax + 16) + ',' + CY + ' ' + (xMax + 7) + ',' + (CY - 4.5) + ' ' + (xMax + 7) + ',' + (CY + 4.5) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (xMax + 19) + '" y="' + (CY + 4) + '" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">x</text>';

    e += '<line x1="' + CX + '" y1="' + (yBot + 8) + '" x2="' + CX + '" y2="' + (yTop - 12) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + CX + ',' + (yTop - 16) + ' ' + (CX - 4.5) + ',' + (yTop - 7) + ' ' + (CX + 4.5) + ',' + (yTop - 7) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (CX + 9) + '" y="' + (yTop - 9) + '" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">y</text>';

    for (var t = -6; t <= 6; t += 2) {
      if (t === 0) continue;
      var tx = toSvgX(t), ty = toSvgY(t);
      var lbl = t < 0 ? ('−' + Math.abs(t)) : String(t);
      e += '<line x1="' + tx + '" y1="' + (CY - 3.5) + '" x2="' + tx + '" y2="' + (CY + 3.5) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<line x1="' + (CX - 3.5) + '" y1="' + ty + '" x2="' + (CX + 3.5) + '" y2="' + ty + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + tx + '" y="' + (CY + 14.5) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + lbl + '</text>';
      e += '<text x="' + (CX - 7) + '" y="' + (ty + 3.3) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    e += '<text x="' + (CX - 6) + '" y="' + (CY + 13.5) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">0</text>';
    gEixos.innerHTML = e;
  }

  function atualizar() {
    var rngA = byId('rng-f1-a');
    var rngB = byId('rng-f1-b');
    if (!rngA || !rngB) return;

    var a = parseFloat(rngA.value);
    var b = parseFloat(rngB.value);
    var mostrarDegrau = byId('chk-f1-degrau') ? byId('chk-f1-degrau').checked : true;

    byId('val-f1-a').textContent = fmtNum(a, 1);
    byId('val-f1-b').textContent = fmtNum(b, 0);

    var lei = formatarLei(a, b);
    byId('f1-lei').textContent = lei;

    // Reta dentro do clipPath [-8, 8]
    var x1 = -8, y1 = a * x1 + b;
    var x2 = 8, y2 = a * x2 + b;
    var gReta = byId('f1-reta');
    if (gReta) {
      var rHtml = '<line x1="' + toSvgX(x1).toFixed(1) + '" y1="' + toSvgY(y1).toFixed(1) + '" x2="' + toSvgX(x2).toFixed(1) + '" y2="' + toSvgY(y2).toFixed(1) + '" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round"></line>';

      // Triângulo de inclinação (Δx = 1, Δy = a) a partir de (0, b)
      if (mostrarDegrau && Math.abs(a) >= 0.01 && Math.abs(b + a) <= 6.8 && Math.abs(b) <= 6.8) {
        var sx0 = toSvgX(0), sy0 = toSvgY(b);
        var sx1 = toSvgX(1), sy1 = toSvgY(b + a);
        rHtml += '<line x1="' + sx0.toFixed(1) + '" y1="' + sy0.toFixed(1) + '" x2="' + sx1.toFixed(1) + '" y2="' + sy0.toFixed(1) + '" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"></line>';
        rHtml += '<line x1="' + sx1.toFixed(1) + '" y1="' + sy0.toFixed(1) + '" x2="' + sx1.toFixed(1) + '" y2="' + sy1.toFixed(1) + '" stroke="#dc2626" stroke-width="1.7" stroke-dasharray="3 2"></line>';
        rHtml += '<text x="' + ((sx0 + sx1) / 2).toFixed(1) + '" y="' + (a > 0 ? (sy0 + 11) : (sy0 - 5)).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">+1</text>';
        rHtml += '<text x="' + (sx1 + 5).toFixed(1) + '" y="' + ((sy0 + sy1) / 2 + 3).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">' + (a > 0 ? '+' : '') + fmtNum(a, 1) + '</text>';
      }
      gReta.innerHTML = rHtml;
    }

    // Marcadores fora do clipPath (cortes nos eixos)
    var gPontos = byId('f1-pontos');
    if (gPontos) {
      var pHtml = '';
      // Corte eixo y: B(0; b)
      var sby = toSvgY(b);
      var byLblY = sby < 44 ? (sby + 15) : (sby - 7);
      pHtml += '<circle cx="' + CX + '" cy="' + sby.toFixed(1) + '" r="5.5" fill="#7c3aed" stroke="#ffffff" stroke-width="2"></circle>';
      pHtml += '<text x="' + (CX + 8) + '" y="' + byLblY.toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#6d28d9">B(0; ' + fmtNum(b, 0) + ')</text>';

      // Zero da função: x0 = -b / a
      if (Math.abs(a) >= 0.01) {
        var raiz = -b / a;
        if (Math.abs(raiz) <= LIM) {
          var srx = toSvgX(raiz);
          if (Math.abs(raiz) > 0.05) {
            var lblRx = Math.max(66, Math.min(394, srx));
            pHtml += '<circle cx="' + srx.toFixed(1) + '" cy="' + CY + '" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';
            pHtml += '<text x="' + lblRx.toFixed(1) + '" y="' + (CY - 9) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#15803d">R(' + fmtNum(raiz, 2) + '; 0)</text>';
          } else {
            // Passa exatamente pela origem (0; 0)
            pHtml += '<circle cx="' + CX + '" cy="' + CY + '" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';
          }
        }
      }
      gPontos.innerHTML = pHtml;
    }

    // Telemetria textual
    var comp = '';
    if (a > 0) {
      comp = '<strong style="color:var(--green);">Função crescente (a &gt; 0):</strong> quanto maior o valor de x, maior o valor de y.';
    } else if (a < 0) {
      comp = '<strong style="color:var(--red);">Função decrescente (a &lt; 0):</strong> quanto maior o valor de x, menor o valor de y.';
    } else {
      comp = '<strong style="color:var(--purple);">Função constante (a = 0):</strong> reta horizontal paralela ao eixo x; y vale sempre ' + fmtNum(b, 0) + '.';
    }
    if (Math.abs(a) >= 0.01 && Math.abs(b) < 0.01) {
      comp += ' Como b = 0, é uma <strong>função linear</strong> (passa pela origem (0; 0)).';
    }
    byId('f1-comportamento').innerHTML = comp;

    var zeroHtml = '';
    if (Math.abs(a) < 0.01) {
      zeroHtml = Math.abs(b) < 0.01
        ? '<strong>Zero da função:</strong> todo x ∈ ℝ satisfaz y = 0 (a reta coincide com o eixo x).'
        : '<strong>Zero da função:</strong> não existe (reta paralela ao eixo x, nunca o intercepta).';
    } else {
      var x0 = -b / a;
      var termA = Math.abs(a - 1) < 0.01 ? 'x' : (Math.abs(a + 1) < 0.01 ? '−x' : fmtNum(a, 1) + 'x');
      var termB = Math.abs(b) < 0.01 ? '' : (b > 0 ? ' + ' + fmtNum(b, 0) : ' − ' + fmtNum(Math.abs(b), 0));
      zeroHtml = '<strong>Zero da função (y = 0):</strong> ' + termA + termB + ' = 0 ⇒ <strong>x = ' + fmtNum(x0, 2) + '</strong> • Corte no eixo y: <strong>(0; ' + fmtNum(b, 0) + ')</strong>.';
    }
    byId('f1-zero').innerHTML = zeroHtml;

    var xs = [-2, -1, 0, 1, 2];
    var tHtml = '<table style="width:100%; border-collapse:collapse; font-size:0.8rem; text-align:center;"><thead><tr style="background:var(--bg-subtle);"><th style="padding:0.28rem; border:1px solid var(--border);">x</th>';
    xs.forEach(function (x) {
      tHtml += '<th style="padding:0.28rem; border:1px solid var(--border);">' + fmtNum(x, 0) + '</th>';
    });
    tHtml += '</tr></thead><tbody><tr><td style="padding:0.28rem; border:1px solid var(--border); font-weight:700; color:var(--blue);">y</td>';
    xs.forEach(function (x) {
      tHtml += '<td style="padding:0.28rem; border:1px solid var(--border);">' + fmtNum(a * x + b, 1) + '</td>';
    });
    tHtml += '</tr></tbody></table>';
    byId('f1-tabela').innerHTML = tHtml;
  }

  function iniciar() {
    var rngA = byId('rng-f1-a');
    var rngB = byId('rng-f1-b');
    if (!rngA || !rngB) return;

    desenharPlano();
    rngA.addEventListener('input', atualizar);
    rngB.addEventListener('input', atualizar);

    var chk = byId('chk-f1-degrau');
    if (chk) chk.addEventListener('change', atualizar);

    document.querySelectorAll('.btn-f1-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngA.value = btn.getAttribute('data-a');
        rngB.value = btn.getAttribute('data-b');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
