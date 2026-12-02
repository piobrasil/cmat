/* =========================================================================
   CMAT — Laboratório Interativo: Estúdio do Sinal da Reta & Inequação do 1º Grau
   Livro 7 • Grupo 8 • Módulos 121 a 123 (Inequações do 1º grau)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 192;
  var STEP = 22; // [-7, 7] => 7 * 22 = 154px
  var LIM = 7;
  var opAtual = '>';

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

  function formatarExpressao(a, b) {
    var temA = Math.abs(a) >= 0.005;
    var temB = Math.abs(b) >= 0.005;
    if (!temA && !temB) return '0';
    var partes = [];
    if (temA) {
      if (Math.abs(a - 1) < 0.005) partes.push('x');
      else if (Math.abs(a + 1) < 0.005) partes.push('−x');
      else partes.push(fmtNum(a, 1) + 'x');
    }
    if (temB) {
      if (!temA) {
        partes.push(fmtNum(b, 0));
      } else if (b > 0) {
        partes.push('+ ' + fmtNum(b, 0));
      } else {
        partes.push('− ' + fmtNum(Math.abs(b), 0));
      }
    }
    return partes.join(' ');
  }

  function opSimbolo(op) {
    if (op === '>=') return '≥';
    if (op === '<=') return '≤';
    return op;
  }

  function toSvgX(x) { return CX + x * STEP; }
  function toSvgY(y) { return CY - y * STEP; }

  function desenharPlano() {
    var gMalha = byId('i1-malha');
    var gEixos = byId('i1-eixos');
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
      e += '<text x="' + tx + '" y="' + (CY + 14.5) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.3" font-weight="700" fill="#475569">' + lbl + '</text>';
      e += '<text x="' + (CX - 7) + '" y="' + (ty + 3.3) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.3" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    e += '<text x="' + (CX - 6) + '" y="' + (CY + 13.5) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.3" font-weight="800" fill="#0f172a">0</text>';
    gEixos.innerHTML = e;
  }

  function satisfaz(y, op) {
    if (op === '>') return y > 1e-9;
    if (op === '>=') return y >= -1e-9;
    if (op === '<') return y < -1e-9;
    return y <= 1e-9;
  }

  function atualizar() {
    var rngA = byId('rng-i1-a');
    var rngB = byId('rng-i1-b');
    if (!rngA || !rngB) return;

    var a = parseFloat(rngA.value);
    var b = parseFloat(rngB.value);

    byId('val-i1-a').textContent = fmtNum(a, 1);
    byId('val-i1-b').textContent = fmtNum(b, 0);

    var expr = formatarExpressao(a, b);
    var simb = opSimbolo(opAtual);
    byId('i1-ineq').textContent = expr + ' ' + simb + ' 0';

    var gRegiao = byId('i1-regiao');
    var gReta = byId('i1-reta');
    var gPontos = byId('i1-pontos');
    var gRetaReal = byId('i1-reta-real');

    var yTop = toSvgY(LIM), yBot = toSvgY(-LIM);
    var xLeft = toSvgX(-LIM), xRight = toSvgX(LIM);

    var inclusa = (opAtual === '>=' || opAtual === '<=');
    var querPos = (opAtual === '>' || opAtual === '>=');

    if (Math.abs(a) < 0.005) {
      // Caso constante y = b
      var ok = satisfaz(b, opAtual);
      if (gRegiao) {
        gRegiao.innerHTML = ok
          ? '<rect x="' + xLeft + '" y="' + yTop + '" width="' + (xRight - xLeft) + '" height="' + (yBot - yTop) + '" fill="#2563eb" opacity="0.10"></rect>'
          : '';
      }
      if (gReta) {
        var corConst = b > 0 ? '#16a34a' : (b < 0 ? '#dc2626' : '#2563eb');
        var syb = toSvgY(b);
        gReta.innerHTML = '<line x1="' + toSvgX(-8) + '" y1="' + syb.toFixed(1) + '" x2="' + toSvgX(8) + '" y2="' + syb.toFixed(1) + '" stroke="' + corConst + '" stroke-width="3"></line>';
      }
      if (gPontos) {
        gPontos.innerHTML = '<circle cx="' + CX + '" cy="' + toSvgY(b).toFixed(1) + '" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="2"></circle>';
      }
      if (gRetaReal) {
        var rr = '<line x1="66" y1="406" x2="394" y2="406" stroke="#334155" stroke-width="2"></line>';
        rr += '<polygon points="399,406 391,402 391,410" fill="#334155"></polygon>';
        rr += '<text x="405" y="410" font-family="Georgia, serif" font-style="italic" font-size="12" font-weight="700" fill="#0f172a">x</text>';
        if (ok) {
          rr += '<line x1="72" y1="406" x2="390" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
          rr += '<text x="230" y="392" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">Toda a reta real (S = ℝ)</text>';
        } else {
          rr += '<text x="230" y="392" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">Nenhum ponto satisfaz (S = ∅)</text>';
        }
        gRetaReal.innerHTML = rr;
      }

      byId('i1-raiz').innerHTML = '<strong>Caso constante (a = 0):</strong> a reta é horizontal em y = ' + fmtNum(b, 0) + '.';
      byId('i1-solucao').innerHTML = ok
        ? '<strong>Conjunto solução:</strong> <span style="color:var(--green); font-weight:800;">S = ℝ</span> (verdadeira para todo x real).'
        : '<strong>Conjunto solução:</strong> <span style="color:var(--red); font-weight:800;">S = ∅</span> (nenhum x real satisfaz ' + fmtNum(b, 0) + ' ' + simb + ' 0).';
      byId('i1-intervalo').innerHTML = ok ? '<strong>Intervalo:</strong> (−∞; +∞)' : '<strong>Intervalo:</strong> Conjunto vazio';
      return;
    }

    // Caso a != 0
    var x0 = -b / a;
    var solEsquerda = (a > 0 && !querPos) || (a < 0 && querPos); // x < x0 ou x <= x0

    // Região sombreada no plano cartesiano
    if (gRegiao) {
      var sx0Clamped = Math.max(xLeft, Math.min(xRight, toSvgX(x0)));
      var rxReg = solEsquerda ? xLeft : sx0Clamped;
      var rwReg = solEsquerda ? (sx0Clamped - xLeft) : (xRight - sx0Clamped);
      var regHtml = '';
      if (rwReg > 0.5) {
        regHtml += '<rect x="' + rxReg.toFixed(1) + '" y="' + yTop + '" width="' + rwReg.toFixed(1) + '" height="' + (yBot - yTop) + '" fill="#2563eb" opacity="0.11"></rect>';
      }
      // Sinais (+) e (-) ao longo do eixo x
      var sxEsq = (xLeft + sx0Clamped) / 2;
      var sxDir = (sx0Clamped + xRight) / 2;
      if (sx0Clamped - xLeft > 26) {
        var esqPos = a < 0;
        regHtml += '<text x="' + sxEsq.toFixed(1) + '" y="' + (CY - 12) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="900" fill="' + (esqPos ? '#16a34a' : '#dc2626') + '">' + (esqPos ? '+' : '−') + '</text>';
      }
      if (xRight - sx0Clamped > 26) {
        var dirPos = a > 0;
        regHtml += '<text x="' + sxDir.toFixed(1) + '" y="' + (CY - 12) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="13" font-weight="900" fill="' + (dirPos ? '#16a34a' : '#dc2626') + '">' + (dirPos ? '+' : '−') + '</text>';
      }
      gRegiao.innerHTML = regHtml;
    }

    // Reta dividida em dois trechos: verde (y > 0) e vermelho (y < 0)
    if (gReta) {
      var xa = -8, ya = a * xa + b;
      var xb = 8, yb = a * xb + b;
      var rHtml = '';
      if (x0 > xa && x0 < xb) {
        var corEsq = (a < 0) ? '#16a34a' : '#dc2626';
        var corDir = (a > 0) ? '#16a34a' : '#dc2626';
        rHtml += '<line x1="' + toSvgX(xa).toFixed(1) + '" y1="' + toSvgY(ya).toFixed(1) + '" x2="' + toSvgX(x0).toFixed(1) + '" y2="' + CY + '" stroke="' + corEsq + '" stroke-width="3" stroke-linecap="round"></line>';
        rHtml += '<line x1="' + toSvgX(x0).toFixed(1) + '" y1="' + CY + '" x2="' + toSvgX(xb).toFixed(1) + '" y2="' + toSvgY(yb).toFixed(1) + '" stroke="' + corDir + '" stroke-width="3" stroke-linecap="round"></line>';
      } else {
        var corUnica = (b + a * 0 > 0) ? '#16a34a' : '#dc2626';
        rHtml += '<line x1="' + toSvgX(xa).toFixed(1) + '" y1="' + toSvgY(ya).toFixed(1) + '" x2="' + toSvgX(xb).toFixed(1) + '" y2="' + toSvgY(yb).toFixed(1) + '" stroke="' + corUnica + '" stroke-width="3" stroke-linecap="round"></line>';
      }
      gReta.innerHTML = rHtml;
    }

    // Pontos no plano
    if (gPontos) {
      var pHtml = '';
      if (Math.abs(b) <= LIM) {
        pHtml += '<circle cx="' + CX + '" cy="' + toSvgY(b).toFixed(1) + '" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.8"></circle>';
      }
      if (Math.abs(x0) <= LIM) {
        var srx = toSvgX(x0);
        var lblX0 = Math.max(66, Math.min(394, srx));
        pHtml += '<circle cx="' + srx.toFixed(1) + '" cy="' + CY + '" r="6" fill="' + (inclusa ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.5"></circle>';
        pHtml += '<text x="' + lblX0.toFixed(1) + '" y="' + (CY + 24) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#1d4ed8">x₀ = ' + fmtNum(x0, 2) + '</text>';
      }
      gPontos.innerHTML = pHtml;
    }

    // Reta real sincronizada abaixo
    if (gRetaReal) {
      var rrHtml = '';
      rrHtml += '<line x1="66" y1="406" x2="394" y2="406" stroke="#334155" stroke-width="1.8"></line>';
      rrHtml += '<polygon points="399,406 391,402 391,410" fill="#334155"></polygon>';
      rrHtml += '<text x="405" y="410" font-family="Georgia, serif" font-style="italic" font-size="12" font-weight="700" fill="#0f172a">x</text>';

      var rxPos = Math.max(92, Math.min(368, toSvgX(x0)));
      if (solEsquerda) {
        rrHtml += '<line x1="72" y1="406" x2="' + rxPos.toFixed(1) + '" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
      } else {
        rrHtml += '<line x1="' + rxPos.toFixed(1) + '" y1="406" x2="388" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
      }
      rrHtml += '<circle cx="' + rxPos.toFixed(1) + '" cy="406" r="5.8" fill="' + (inclusa ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.5"></circle>';
      rrHtml += '<text x="' + rxPos.toFixed(1) + '" y="393" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#1d4ed8">' + fmtNum(x0, 2) + (inclusa ? ' (fechada)' : ' (aberta)') + '</text>';

      // Rótulos + e - na reta real
      if (rxPos > 110) {
        var sE = a < 0 ? '+' : '−';
        rrHtml += '<text x="' + ((72 + rxPos) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + (sE === '+' ? '#16a34a' : '#dc2626') + '">' + sE + '</text>';
      }
      if (rxPos < 350) {
        var sD = a > 0 ? '+' : '−';
        rrHtml += '<text x="' + ((rxPos + 388) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + (sD === '+' ? '#16a34a' : '#dc2626') + '">' + sD + '</text>';
      }
      gRetaReal.innerHTML = rrHtml;
    }

    var compTxt = a > 0
      ? 'Crescente (a &gt; 0): negativa antes de ' + fmtNum(x0, 2) + ' e positiva depois.'
      : 'Decrescente (a &lt; 0): positiva antes de ' + fmtNum(x0, 2) + ' e negativa depois.';
    byId('i1-raiz').innerHTML = '<strong>Raiz (zero da função):</strong> x₀ = ' + fmtNum(x0, 2) + ' &nbsp;•&nbsp; ' + compTxt;

    var sinalSol = solEsquerda ? (inclusa ? '≤' : '<') : (inclusa ? '≥' : '>');
    byId('i1-solucao').innerHTML = '<strong>Conjunto solução:</strong> <span style="color:var(--blue); font-weight:800;">S = {x ∈ ℝ | x ' + sinalSol + ' ' + fmtNum(x0, 2) + '}</span>' +
      (a < 0 ? ' <span style="font-size:0.78rem; color:var(--red); font-weight:700;">(atenção: a &lt; 0 inverteu a desigualdade!)</span>' : '');

    var intervTxt = solEsquerda
      ? '(−∞; ' + fmtNum(x0, 2) + (inclusa ? ']' : '[')
      : (inclusa ? '[' : ']') + fmtNum(x0, 2) + '; +∞)';
    byId('i1-intervalo').innerHTML = '<strong>Notação de intervalo:</strong> ' + intervTxt;
  }

  function iniciar() {
    var rngA = byId('rng-i1-a');
    var rngB = byId('rng-i1-b');
    if (!rngA || !rngB) return;

    desenharPlano();
    rngA.addEventListener('input', atualizar);
    rngB.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-i1-op').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opAtual = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-i1-op').forEach(function (b) {
          var ativo = (b === btn);
          b.classList.toggle('btn-blue', ativo);
          b.classList.toggle('btn-outline', !ativo);
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-i1-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngA.value = btn.getAttribute('data-a');
        rngB.value = btn.getAttribute('data-b');
        opAtual = btn.getAttribute('data-op') || '>';
        document.querySelectorAll('.btn-i1-op').forEach(function (b) {
          var ativo = (b.getAttribute('data-op') === opAtual);
          b.classList.toggle('btn-blue', ativo);
          b.classList.toggle('btn-outline', !ativo);
        });
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
