/* =========================================================================
   CMAT — Laboratório Interativo: Vértice, Eixo de Simetria e 5 Pontos
   Livro 6 • Grupo 7 • Módulo 116 (Vértice da parábola)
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
    var gMalha = byId('vp-malha');
    var gEixos = byId('vp-eixos');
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
    var rngA = byId('rng-vp-a');
    var rngB = byId('rng-vp-b');
    var rngC = byId('rng-vp-c');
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
    var mostrarSimetria = byId('chk-vp-simetria') ? byId('chk-vp-simetria').checked : true;

    byId('val-vp-a').textContent = fmtNum(a, 1);
    byId('val-vp-b').textContent = fmtNum(b, 0);
    byId('val-vp-c').textContent = fmtNum(c, 0);
    byId('vp-lei').textContent = formatarQuadratica(a, b, c);

    var xv = -b / (2 * a);
    var yv = a * xv * xv + b * xv + c;
    var delta = b * b - 4 * a * c;

    // 5 pontos simétricos: xv-2, xv-1, xv, xv+1, xv+2
    var offsets = [-2, -1, 0, 1, 2];
    var pontos5 = offsets.map(function (d) {
      var x = xv + d;
      var y = a * x * x + b * x + c;
      return { d: d, x: x, y: y };
    });

    // Curva da parábola (no clipPath)
    var pts = [];
    var passos = 160;
    for (var i = 0; i <= passos; i++) {
      var x = (X_MIN - 0.5) + (i / passos) * ((X_MAX - X_MIN) + 1);
      var y = a * x * x + b * x + c;
      pts.push(toSvgX(x).toFixed(1) + ',' + toSvgY(y).toFixed(1));
    }

    var gCurva = byId('vp-curva');
    if (gCurva) {
      var cHtml = '';
      if (mostrarSimetria) {
        var sxv = toSvgX(xv);
        cHtml += '<line x1="' + sxv.toFixed(1) + '" y1="' + toSvgY(Y_MAX) + '" x2="' + sxv.toFixed(1) + '" y2="' + toSvgY(Y_MIN) + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"></line>';
        // Ligações horizontais de simetria
        [1, 2].forEach(function (dist) {
          var pEsq = pontos5[2 - dist];
          var pDir = pontos5[2 + dist];
          var syPar = toSvgY(pEsq.y);
          var corPar = dist === 1 ? '#16a34a' : '#7c3aed';
          cHtml += '<line x1="' + toSvgX(pEsq.x).toFixed(1) + '" y1="' + syPar.toFixed(1) + '" x2="' + toSvgX(pDir.x).toFixed(1) + '" y2="' + syPar.toFixed(1) + '" stroke="' + corPar + '" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.85"></line>';
        });
      }
      cHtml += '<polyline fill="none" stroke="#2563eb" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" points="' + pts.join(' ') + '"></polyline>';
      gCurva.innerHTML = cHtml;
    }

    var gPontos = byId('vp-pontos');
    if (gPontos) {
      var pHtml = '';
      if (mostrarSimetria) {
        pontos5.forEach(function (pt) {
          if (pt.d === 0) return;
          if (pt.x >= X_MIN && pt.x <= X_MAX && pt.y >= Y_MIN && pt.y <= Y_MAX) {
            var cor = Math.abs(pt.d) === 1 ? '#16a34a' : '#7c3aed';
            pHtml += '<circle cx="' + toSvgX(pt.x).toFixed(1) + '" cy="' + toSvgY(pt.y).toFixed(1) + '" r="4.6" fill="' + cor + '" stroke="#ffffff" stroke-width="1.6"></circle>';
          }
        });
      }

      if (xv >= X_MIN && xv <= X_MAX && yv >= Y_MIN && yv <= Y_MAX) {
        var sxV = toSvgX(xv);
        var syV = toSvgY(yv);
        var lblVX = Math.max(76, Math.min(384, sxV));
        var dyV = a > 0 ? 18 : -11;
        if (syV + dyV > 406) dyV = -12;
        if (syV + dyV < 24) dyV = 18;
        pHtml += '<circle cx="' + sxV.toFixed(1) + '" cy="' + syV.toFixed(1) + '" r="11" fill="rgba(220, 38, 38, 0.16)"></circle>';
        pHtml += '<circle cx="' + sxV.toFixed(1) + '" cy="' + syV.toFixed(1) + '" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2"></circle>';
        pHtml += '<text x="' + lblVX.toFixed(1) + '" y="' + (syV + dyV).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">V(' + fmtNum(xv, 2) + '; ' + fmtNum(yv, 2) + ')</text>';
      }
      gPontos.innerHTML = pHtml;
    }

    // Telemetria
    var elCoord = byId('vp-coordenadas');
    var elMedia = byId('vp-media-raizes');
    var elTabela = byId('vp-tabela');

    if (elCoord) {
      elCoord.innerHTML =
        '<strong>x<sub>v</sub> = −b / (2a):</strong> −(' + fmtNum(b, 0) + ') / (2 · ' + fmtNum(a, 1) + ') = <strong style="color:var(--red);">' + fmtNum(xv, 2) + '</strong><br/>' +
        '<strong>y<sub>v</sub> = f(x<sub>v</sub>) = −Δ / (4a):</strong> <strong style="color:var(--red);">' + fmtNum(yv, 2) + '</strong> &nbsp;•&nbsp; Eixo de simetria: <strong>x = ' + fmtNum(xv, 2) + '</strong>';
    }

    if (elMedia) {
      if (delta >= -0.0001) {
        var sd = Math.sqrt(Math.max(0, delta));
        var r1 = (-b - sd) / (2 * a);
        var r2 = (-b + sd) / (2 * a);
        elMedia.innerHTML = '<strong>Média dos zeros:</strong> (x₁ + x₂) / 2 = (' + fmtNum(r1, 2) + ' + ' + fmtNum(r2, 2) + ') / 2 = <strong>' + fmtNum(xv, 2) + '</strong> ✓';
      } else {
        elMedia.innerHTML = 'Como Δ = ' + fmtNum(delta, 2) + ' &lt; 0, não há raízes reais; a fórmula <strong>x<sub>v</sub> = −b / (2a)</strong> continua encontrando o eixo de simetria perfeitamente!';
      }
    }

    if (elTabela) {
      var tHtml = '<table style="width:100%; border-collapse:collapse; font-size:0.79rem; text-align:center;"><thead><tr style="background:var(--bg-subtle);"><th style="padding:0.28rem; border:1px solid var(--border);">Posição</th><th style="padding:0.28rem; border:1px solid var(--border);">x</th><th style="padding:0.28rem; border:1px solid var(--border);">y = f(x)</th></tr></thead><tbody>';
      pontos5.forEach(function (pt) {
        var rot = pt.d === 0 ? '<strong style="color:var(--red);">Vértice</strong>' : (pt.d < 0 ? ('x<sub>v</sub> − ' + Math.abs(pt.d)) : ('x<sub>v</sub> + ' + pt.d));
        var bg = pt.d === 0 ? 'background:var(--red-soft); font-weight:700;' : '';
        tHtml += '<tr style="' + bg + '"><td style="padding:0.25rem; border:1px solid var(--border);">' + rot + '</td><td style="padding:0.25rem; border:1px solid var(--border);">' + fmtNum(pt.x, 2) + '</td><td style="padding:0.25rem; border:1px solid var(--border);">' + fmtNum(pt.y, 2) + '</td></tr>';
      });
      tHtml += '</tbody></table>';
      elTabela.innerHTML = tHtml;
    }
  }

  function iniciar() {
    var rngA = byId('rng-vp-a');
    var rngB = byId('rng-vp-b');
    var rngC = byId('rng-vp-c');
    if (!rngA || !rngB || !rngC) return;

    desenharPlano();
    rngA.addEventListener('input', atualizar);
    rngB.addEventListener('input', atualizar);
    rngC.addEventListener('input', atualizar);

    var chk = byId('chk-vp-simetria');
    if (chk) chk.addEventListener('change', atualizar);

    document.querySelectorAll('.btn-vp-preset').forEach(function (btn) {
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
