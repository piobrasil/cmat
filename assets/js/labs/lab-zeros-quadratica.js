/* =========================================================================
   CMAT — Laboratório Interativo: Discriminante Δ e Zeros da Função Quadrática
   Livro 6 • Grupo 7 • Módulo 115 (Zeros da função quadrática)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 216;
  var CY = 214;
  var STEP = 24;
  var X_MIN = -7, X_MAX = 8;
  var Y_MIN = -7, Y_MAX = 8;
  var ultimoSinalA = 1;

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

  function formatarQuadratica(a, b, c) {
    var partes = [];
    if (Math.abs(a - 1) < 0.005) partes.push('x²');
    else if (Math.abs(a + 1) < 0.005) partes.push('−x²');
    else partes.push(fmtNum(a, 1) + 'x²');

    if (Math.abs(b) >= 0.005) {
      var absB = Math.abs(b);
      var txtB = (Math.abs(absB - 1) < 0.005) ? 'x' : (fmtNum(absB, 1) + 'x');
      partes.push((b > 0 ? '+ ' : '− ') + txtB);
    }
    if (Math.abs(c) >= 0.005) {
      partes.push((c > 0 ? '+ ' : '− ') + fmtNum(Math.abs(c), 1));
    }
    return 'y = ' + partes.join(' ');
  }

  function toSvgX(x) { return CX + x * STEP; }
  function toSvgY(y) { return CY - y * STEP; }

  function desenharPlano() {
    var gMalha = byId('zq-malha');
    var gEixos = byId('zq-eixos');
    if (!gMalha || !gEixos) return;

    var xLeft = toSvgX(X_MIN), xRight = toSvgX(X_MAX);
    var yTop = toSvgY(Y_MAX), yBot = toSvgY(Y_MIN);

    var m = '';
    for (var ix = X_MIN; ix <= X_MAX; ix++) {
      var sx = toSvgX(ix);
      var px = (ix % 2 === 0);
      m += '<line x1="' + sx + '" y1="' + yTop + '" x2="' + sx + '" y2="' + yBot + '" stroke="' + (px ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (px ? '1' : '0.75') + '"></line>';
    }
    for (var iy = Y_MIN; iy <= Y_MAX; iy++) {
      var sy = toSvgY(iy);
      var py = (iy % 2 === 0);
      m += '<line x1="' + xLeft + '" y1="' + sy + '" x2="' + xRight + '" y2="' + sy + '" stroke="' + (py ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (py ? '1' : '0.75') + '"></line>';
    }
    gMalha.innerHTML = m;

    var e = '';
    e += '<line x1="' + (xLeft - 6) + '" y1="' + CY + '" x2="' + (xRight + 10) + '" y2="' + CY + '" stroke="#0f172a" stroke-width="1.85"></line>';
    e += '<polygon points="' + (xRight + 14) + ',' + CY + ' ' + (xRight + 5) + ',' + (CY - 4.5) + ' ' + (xRight + 5) + ',' + (CY + 4.5) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (xRight + 17) + '" y="' + (CY + 4) + '" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">x</text>';

    e += '<line x1="' + CX + '" y1="' + (yBot + 6) + '" x2="' + CX + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.85"></line>';
    e += '<polygon points="' + CX + ',' + (yTop - 14) + ' ' + (CX - 4.5) + ',' + (yTop - 5) + ' ' + (CX + 4.5) + ',' + (yTop - 5) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (CX + 9) + '" y="' + (yTop - 7) + '" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">y</text>';

    for (var txv = -6; txv <= 8; txv += 2) {
      if (txv === 0) continue;
      var tx = toSvgX(txv);
      var lblx = txv < 0 ? ('−' + Math.abs(txv)) : String(txv);
      e += '<line x1="' + tx + '" y1="' + (CY - 3.5) + '" x2="' + tx + '" y2="' + (CY + 3.5) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + tx + '" y="' + (CY + 14.5) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.4" font-weight="700" fill="#475569">' + lblx + '</text>';
    }
    for (var tyv = -6; tyv <= 8; tyv += 2) {
      if (tyv === 0) continue;
      var ty = toSvgY(tyv);
      var lbly = tyv < 0 ? ('−' + Math.abs(tyv)) : String(tyv);
      e += '<line x1="' + (CX - 3.5) + '" y1="' + ty + '" x2="' + (CX + 3.5) + '" y2="' + ty + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (CX - 7) + '" y="' + (ty + 3.3) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.4" font-weight="700" fill="#475569">' + lbly + '</text>';
    }
    e += '<text x="' + (CX - 6) + '" y="' + (CY + 13.5) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">0</text>';
    gEixos.innerHTML = e;
  }

  function atualizar() {
    var rngA = byId('rng-zq-a');
    var rngB = byId('rng-zq-b');
    var rngC = byId('rng-zq-c');
    if (!rngA || !rngB || !rngC) return;

    var a = parseFloat(rngA.value);
    if (Math.abs(a) < 0.05) {
      a = ultimoSinalA > 0 ? -0.5 : 0.5;
      ultimoSinalA = a > 0 ? 1 : -1;
      rngA.value = String(a);
    } else {
      ultimoSinalA = a > 0 ? 1 : -1;
    }

    var b = parseFloat(rngB.value);
    var c = parseFloat(rngC.value);

    byId('val-zq-a').textContent = fmtNum(a, 1);
    byId('val-zq-b').textContent = fmtNum(b, 0);
    byId('val-zq-c').textContent = fmtNum(c, 0);
    byId('zq-lei').textContent = formatarQuadratica(a, b, c);

    // Amostragem da parábola no clipPath
    var pts = [];
    var passos = 160;
    for (var i = 0; i <= passos; i++) {
      var x = (X_MIN - 0.5) + (i / passos) * ((X_MAX - X_MIN) + 1);
      var y = a * x * x + b * x + c;
      pts.push(toSvgX(x).toFixed(1) + ',' + toSvgY(y).toFixed(1));
    }
    var gCurva = byId('zq-curva');
    if (gCurva) {
      gCurva.innerHTML = '<polyline fill="none" stroke="#2563eb" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" points="' + pts.join(' ') + '"></polyline>';
    }

    var delta = b * b - 4 * a * c;
    var gPontos = byId('zq-pontos');
    if (gPontos) {
      var pHtml = '';
      if (c >= Y_MIN && c <= Y_MAX) {
        var scy = toSvgY(c);
        pHtml += '<circle cx="' + CX + '" cy="' + scy.toFixed(1) + '" r="4.8" fill="#7c3aed" stroke="#ffffff" stroke-width="1.8"></circle>';
      }

      if (delta > 0.0001) {
        var r1 = (-b - Math.sqrt(delta)) / (2 * a);
        var r2 = (-b + Math.sqrt(delta)) / (2 * a);
        var raizes = [r1, r2].sort(function (u, v) { return u - v; });
        raizes.forEach(function (rx, idx) {
          if (rx >= X_MIN && rx <= X_MAX) {
            var srx = toSvgX(rx);
            var lblX = Math.max(58, Math.min(402, srx));
            var dyLbl = idx === 0 ? -10 : 17;
            pHtml += '<circle cx="' + srx.toFixed(1) + '" cy="' + CY + '" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';
            pHtml += '<text x="' + lblX.toFixed(1) + '" y="' + (CY + dyLbl) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#15803d">x' + (idx + 1) + ' = ' + fmtNum(rx, 2) + '</text>';
          }
        });
      } else if (Math.abs(delta) <= 0.0001) {
        var rx0 = -b / (2 * a);
        if (rx0 >= X_MIN && rx0 <= X_MAX) {
          var srx0 = toSvgX(rx0);
          var lblX0 = Math.max(76, Math.min(384, srx0));
          pHtml += '<circle cx="' + srx0.toFixed(1) + '" cy="' + CY + '" r="6.5" fill="#d97706" stroke="#ffffff" stroke-width="2"></circle>';
          pHtml += '<text x="' + lblX0.toFixed(1) + '" y="' + (a > 0 ? (CY + 18) : (CY - 11)) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.4" font-weight="800" fill="#b45309">x₁ = x₂ = ' + fmtNum(rx0, 2) + '</text>';
        }
      }
      gPontos.innerHTML = pHtml;
    }

    var elDelta = byId('zq-delta');
    var elCaso = byId('zq-caso');
    var elRaizes = byId('zq-raizes');

    var bStr = b < 0 ? ('(' + fmtNum(b, 0) + ')') : fmtNum(b, 0);
    var aStr = a < 0 ? ('(' + fmtNum(a, 1) + ')') : fmtNum(a, 1);
    var cStr = c < 0 ? ('(' + fmtNum(c, 0) + ')') : fmtNum(c, 0);
    if (elDelta) {
      elDelta.innerHTML = 'Δ = ' + bStr + '² − 4 · ' + aStr + ' · ' + cStr + ' = <strong>' + fmtNum(delta, 2) + '</strong>';
    }

    if (delta > 0.0001) {
      var x1 = (-b - Math.sqrt(delta)) / (2 * a);
      var x2 = (-b + Math.sqrt(delta)) / (2 * a);
      if (x1 > x2) { var tmp = x1; x1 = x2; x2 = tmp; }
      if (elCaso) {
        elCaso.innerHTML = '<span style="color:var(--green); font-weight:800;">Δ &gt; 0 → A parábola corta o eixo x em 2 pontos distintos.</span>';
      }
      if (elRaizes) {
        elRaizes.innerHTML = '<strong>Zeros da função:</strong> x₁ = <strong>' + fmtNum(x1, 2) + '</strong> &nbsp;e&nbsp; x₂ = <strong>' + fmtNum(x2, 2) + '</strong><br/><strong>Pontos no eixo x:</strong> (' + fmtNum(x1, 2) + '; 0) e (' + fmtNum(x2, 2) + '; 0).';
      }
    } else if (Math.abs(delta) <= 0.0001) {
      var x0 = -b / (2 * a);
      if (elCaso) {
        elCaso.innerHTML = '<span style="color:#b45309; font-weight:800;">Δ = 0 → A parábola tangencia o eixo x em exatamente 1 ponto.</span>';
      }
      if (elRaizes) {
        elRaizes.innerHTML = '<strong>Zero único (raiz dupla):</strong> x₁ = x₂ = <strong>' + fmtNum(x0, 2) + '</strong><br/><strong>Ponto de tangência:</strong> (' + fmtNum(x0, 2) + '; 0) — coincide com o vértice.';
      }
    } else {
      if (elCaso) {
        elCaso.innerHTML = '<span style="color:var(--red); font-weight:800;">Δ &lt; 0 → A parábola NÃO corta o eixo x.</span>';
      }
      if (elRaizes) {
        elRaizes.innerHTML = '<strong>Zeros reais:</strong> não existem (conjunto solução ∅ em ℝ). A parábola fica inteiramente ' + (a > 0 ? 'acima' : 'abaixo') + ' do eixo x.';
      }
    }
  }

  function iniciar() {
    var rngA = byId('rng-zq-a');
    var rngB = byId('rng-zq-b');
    var rngC = byId('rng-zq-c');
    if (!rngA || !rngB || !rngC) return;

    desenharPlano();
    rngA.addEventListener('input', atualizar);
    rngB.addEventListener('input', atualizar);
    rngC.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-zq-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngA.value = btn.getAttribute('data-a');
        rngB.value = btn.getAttribute('data-b');
        rngC.value = btn.getAttribute('data-c');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
