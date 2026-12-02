/* =========================================================================
   CMAT — Laboratório Interativo: Estúdio do Sinal da Parábola & Inequação do 2º Grau
   Livro 7 • Grupo 8 • Módulos 124 a 126 (Inequações do 2º grau)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 192;
  var STEP = 22; // [-7, 7] => 154px
  var LIM = 7;
  var opAtual = '<=';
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
      partes.push((c > 0 ? '+ ' : '− ') + fmtNum(Math.abs(c), 0));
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
    var gMalha = byId('i2-malha');
    var gEixos = byId('i2-eixos');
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

  function atualizar() {
    var rngA = byId('rng-i2-a');
    var rngB = byId('rng-i2-b');
    var rngC = byId('rng-i2-c');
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

    byId('val-i2-a').textContent = fmtNum(a, 1);
    byId('val-i2-b').textContent = fmtNum(b, 0);
    byId('val-i2-c').textContent = fmtNum(c, 0);

    var expr = formatarQuadratica(a, b, c);
    var simb = opSimbolo(opAtual);
    byId('i2-ineq').textContent = expr + ' ' + simb + ' 0';

    var delta = b * b - 4 * a * c;
    var inclusa = (opAtual === '>=' || opAtual === '<=');
    var querPos = (opAtual === '>' || opAtual === '>=');

    var gRegiao = byId('i2-regiao');
    var gCurva = byId('i2-curva');
    var gPontos = byId('i2-pontos');
    var gRetaReal = byId('i2-reta-real');

    var xLeft = toSvgX(-LIM), xRight = toSvgX(LIM);
    var yTop = toSvgY(LIM), yBot = toSvgY(-LIM);

    // Desenhar parábola colorida em trechos (verde onde y >= 0, vermelho onde y < 0)
    if (gCurva) {
      var passos = 180;
      var segs = [];
      var segAtual = null;
      for (var i = 0; i <= passos; i++) {
        var x = -LIM - 0.3 + (i / passos) * (2 * LIM + 0.6);
        var y = a * x * x + b * x + c;
        var sinal = y >= 0 ? 'pos' : 'neg';
        var pt = toSvgX(x).toFixed(1) + ',' + toSvgY(y).toFixed(1);
        if (!segAtual || segAtual.sinal !== sinal) {
          if (segAtual) {
            segAtual.pts.push(pt);
            segs.push(segAtual);
          }
          segAtual = { sinal: sinal, pts: [pt] };
        } else {
          segAtual.pts.push(pt);
        }
      }
      if (segAtual) segs.push(segAtual);

      var cHtml = '';
      segs.forEach(function (s) {
        var cor = s.sinal === 'pos' ? '#16a34a' : '#dc2626';
        cHtml += '<polyline fill="none" stroke="' + cor + '" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round" points="' + s.pts.join(' ') + '"></polyline>';
      });
      gCurva.innerHTML = cHtml;
    }

    var x1 = null, x2 = null;
    if (delta > 0.0001) {
      var r1 = (-b - Math.sqrt(delta)) / (2 * a);
      var r2 = (-b + Math.sqrt(delta)) / (2 * a);
      x1 = Math.min(r1, r2);
      x2 = Math.max(r1, r2);
    } else if (Math.abs(delta) <= 0.0001) {
      x1 = -b / (2 * a);
      x2 = x1;
    }

    // Faixas de solução no plano e reta real
    var entreRaizes = false;
    var foraRaizes = false;
    var todaReta = false;
    var vazia = false;
    var pontoUnico = false;
    var excetoPonto = false;

    if (delta > 0.0001) {
      // Sinais: fora = sinal de a; entre = contrario de a
      var mesmoDeA = (a > 0 && querPos) || (a < 0 && !querPos);
      if (mesmoDeA) foraRaizes = true;
      else entreRaizes = true;
    } else if (Math.abs(delta) <= 0.0001) {
      var sinalFora = (a > 0 && querPos) || (a < 0 && !querPos);
      if (sinalFora && inclusa) todaReta = true;
      else if (sinalFora && !inclusa) excetoPonto = true;
      else if (!sinalFora && inclusa) pontoUnico = true;
      else vazia = true;
    } else {
      var sempreSatisfaz = (a > 0 && querPos) || (a < 0 && !querPos);
      if (sempreSatisfaz) todaReta = true;
      else vazia = true;
    }

    if (gRegiao) {
      var reg = '';
      if (todaReta || excetoPonto) {
        reg += '<rect x="' + xLeft + '" y="' + yTop + '" width="' + (xRight - xLeft) + '" height="' + (yBot - yTop) + '" fill="#2563eb" opacity="0.10"></rect>';
      } else if (entreRaizes) {
        var sx1 = Math.max(xLeft, Math.min(xRight, toSvgX(x1)));
        var sx2 = Math.max(xLeft, Math.min(xRight, toSvgX(x2)));
        if (sx2 > sx1) {
          reg += '<rect x="' + sx1.toFixed(1) + '" y="' + yTop + '" width="' + (sx2 - sx1).toFixed(1) + '" height="' + (yBot - yTop) + '" fill="#2563eb" opacity="0.12"></rect>';
        }
      } else if (foraRaizes) {
        var sx1f = Math.max(xLeft, Math.min(xRight, toSvgX(x1)));
        var sx2f = Math.max(xLeft, Math.min(xRight, toSvgX(x2)));
        if (sx1f > xLeft) {
          reg += '<rect x="' + xLeft + '" y="' + yTop + '" width="' + (sx1f - xLeft).toFixed(1) + '" height="' + (yBot - yTop) + '" fill="#2563eb" opacity="0.12"></rect>';
        }
        if (xRight > sx2f) {
          reg += '<rect x="' + sx2f.toFixed(1) + '" y="' + yTop + '" width="' + (xRight - sx2f).toFixed(1) + '" height="' + (yBot - yTop) + '" fill="#2563eb" opacity="0.12"></rect>';
        }
      }
      gRegiao.innerHTML = reg;
    }

    if (gPontos) {
      var pHtml = '';
      if (Math.abs(c) <= LIM) {
        pHtml += '<circle cx="' + CX + '" cy="' + toSvgY(c).toFixed(1) + '" r="4.3" fill="#7c3aed" stroke="#ffffff" stroke-width="1.6"></circle>';
      }
      if (delta > 0.0001) {
        [x1, x2].forEach(function (rx, idx) {
          if (Math.abs(rx) <= LIM) {
            var sx = toSvgX(rx);
            var lblX = Math.max(58, Math.min(402, sx));
            var dy = idx === 0 ? -11 : 19;
            pHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + CY + '" r="5.8" fill="' + (inclusa ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.4"></circle>';
            pHtml += '<text x="' + lblX.toFixed(1) + '" y="' + (CY + dy) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#1d4ed8">' + fmtNum(rx, 2) + '</text>';
          }
        });
      } else if (Math.abs(delta) <= 0.0001 && Math.abs(x1) <= LIM) {
        var sx0 = toSvgX(x1);
        var lblX0 = Math.max(66, Math.min(394, sx0));
        var preenchido = inclusa;
        pHtml += '<circle cx="' + sx0.toFixed(1) + '" cy="' + CY + '" r="6" fill="' + (preenchido ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.5"></circle>';
        pHtml += '<text x="' + lblX0.toFixed(1) + '" y="' + (a > 0 ? (CY + 20) : (CY - 12)) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#1d4ed8">x₀ = ' + fmtNum(x1, 2) + '</text>';
      }
      gPontos.innerHTML = pHtml;
    }

    // Reta real de sinais abaixo
    if (gRetaReal) {
      var rr = '';
      rr += '<line x1="66" y1="406" x2="394" y2="406" stroke="#334155" stroke-width="1.8"></line>';
      rr += '<polygon points="399,406 391,402 391,410" fill="#334155"></polygon>';
      rr += '<text x="405" y="410" font-family="Georgia, serif" font-style="italic" font-size="12" font-weight="700" fill="#0f172a">x</text>';

      var corFora = a > 0 ? '+' : '−';
      var corEntre = a > 0 ? '−' : '+';
      var colFora = corFora === '+' ? '#16a34a' : '#dc2626';
      var colEntre = corEntre === '+' ? '#16a34a' : '#dc2626';

      if (delta > 0.0001) {
        var rx1 = Math.max(96, Math.min(332, toSvgX(x1)));
        var rx2 = Math.max(rx1 + 36, Math.min(368, toSvgX(x2)));
        if (entreRaizes) {
          rr += '<line x1="' + rx1.toFixed(1) + '" y1="406" x2="' + rx2.toFixed(1) + '" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
        } else {
          rr += '<line x1="72" y1="406" x2="' + rx1.toFixed(1) + '" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
          rr += '<line x1="' + rx2.toFixed(1) + '" y1="406" x2="388" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
        }
        rr += '<circle cx="' + rx1.toFixed(1) + '" cy="406" r="5.5" fill="' + (inclusa ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.4"></circle>';
        rr += '<circle cx="' + rx2.toFixed(1) + '" cy="406" r="5.5" fill="' + (inclusa ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.4"></circle>';
        rr += '<text x="' + rx1.toFixed(1) + '" y="393" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#1d4ed8">' + fmtNum(x1, 2) + '</text>';
        rr += '<text x="' + rx2.toFixed(1) + '" y="393" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#1d4ed8">' + fmtNum(x2, 2) + '</text>';

        rr += '<text x="' + ((72 + rx1) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + colFora + '">' + corFora + '</text>';
        rr += '<text x="' + ((rx1 + rx2) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + colEntre + '">' + corEntre + '</text>';
        rr += '<text x="' + ((rx2 + 388) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + colFora + '">' + corFora + '</text>';
      } else if (Math.abs(delta) <= 0.0001) {
        var rx0 = Math.max(110, Math.min(350, toSvgX(x1)));
        if (todaReta || excetoPonto) {
          rr += '<line x1="72" y1="406" x2="388" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
        }
        if (!vazia) {
          rr += '<circle cx="' + rx0.toFixed(1) + '" cy="406" r="5.5" fill="' + ((todaReta || pontoUnico) ? '#2563eb' : '#ffffff') + '" stroke="#2563eb" stroke-width="2.4"></circle>';
        } else {
          rr += '<circle cx="' + rx0.toFixed(1) + '" cy="406" r="5" fill="#ffffff" stroke="#94a3b8" stroke-width="2"></circle>';
        }
        rr += '<text x="' + rx0.toFixed(1) + '" y="393" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#1d4ed8">' + fmtNum(x1, 2) + '</text>';
        rr += '<text x="' + ((72 + rx0) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + colFora + '">' + corFora + '</text>';
        rr += '<text x="' + ((rx0 + 388) / 2).toFixed(1) + '" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + colFora + '">' + corFora + '</text>';
      } else {
        if (todaReta) {
          rr += '<line x1="72" y1="406" x2="388" y2="406" stroke="#2563eb" stroke-width="6" stroke-linecap="round"></line>';
        }
        rr += '<text x="230" y="423" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="' + colFora + '">' + (corFora === '+' ? '+  (sempre positiva)  +' : '−  (sempre negativa)  −') + '</text>';
      }
      gRetaReal.innerHTML = rr;
    }

    // Telemetria textual
    var concTxt = a > 0 ? 'para cima (a &gt; 0)' : 'para baixo (a &lt; 0)';
    var deltaHtml = '<strong>Δ = ' + fmtNum(delta, 2) + '</strong> &nbsp;•&nbsp; Concavidade ' + concTxt + '.';
    var raizesHtml = '';
    var solHtml = '';

    if (delta > 0.0001) {
      raizesHtml = '<strong>Raízes reais:</strong> x₁ = ' + fmtNum(x1, 2) + ' &nbsp;e&nbsp; x₂ = ' + fmtNum(x2, 2) + ' (corta o eixo x em 2 pontos).';
      if (entreRaizes) {
        var op1 = inclusa ? '≤' : '<';
        var col1 = inclusa ? '[' : ']';
        var col2 = inclusa ? ']' : '[';
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--blue); font-weight:800;">S = {x ∈ ℝ | ' + fmtNum(x1, 2) + ' ' + op1 + ' x ' + op1 + ' ' + fmtNum(x2, 2) + '}</span>' +
          '<br/><span style="font-size:0.8rem; color:var(--text-sec);">Intervalo: ' + col1 + fmtNum(x1, 2) + '; ' + fmtNum(x2, 2) + col2 + '</span>';
      } else {
        var opE = inclusa ? '≤' : '<';
        var opD = inclusa ? '≥' : '>';
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--blue); font-weight:800;">S = {x ∈ ℝ | x ' + opE + ' ' + fmtNum(x1, 2) + ' ou x ' + opD + ' ' + fmtNum(x2, 2) + '}</span>';
      }
    } else if (Math.abs(delta) <= 0.0001) {
      raizesHtml = '<strong>Raiz dupla (tangência):</strong> x₁ = x₂ = ' + fmtNum(x1, 2) + '.';
      if (todaReta) {
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--green); font-weight:800;">S = ℝ</span> (inclusive na raiz, onde y = 0).';
      } else if (excetoPonto) {
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--blue); font-weight:800;">S = ℝ − {' + fmtNum(x1, 2) + '}</span> (a raiz zera a expressão, por isso fica fora!).';
      } else if (pontoUnico) {
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--blue); font-weight:800;">S = {' + fmtNum(x1, 2) + '}</span> (apenas o ponto de tangência zera).';
      } else {
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--red); font-weight:800;">S = ∅</span> (a parábola nunca assume esse sinal).';
      }
    } else {
      raizesHtml = '<strong>Raízes reais:</strong> não existem (Δ &lt; 0, não corta o eixo x).';
      if (todaReta) {
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--green); font-weight:800;">S = ℝ</span> (verdadeira para qualquer x real).';
      } else {
        solHtml = '<strong>Conjunto solução:</strong> <span style="color:var(--red); font-weight:800;">S = ∅</span> (impossível em ℝ).';
      }
    }

    byId('i2-delta').innerHTML = deltaHtml;
    byId('i2-raizes').innerHTML = raizesHtml;
    byId('i2-solucao').innerHTML = solHtml;
  }

  function iniciar() {
    var rngA = byId('rng-i2-a');
    var rngB = byId('rng-i2-b');
    var rngC = byId('rng-i2-c');
    if (!rngA || !rngB || !rngC) return;

    desenharPlano();
    rngA.addEventListener('input', atualizar);
    rngB.addEventListener('input', atualizar);
    rngC.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-i2-op').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opAtual = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-i2-op').forEach(function (b) {
          var ativo = (b === btn);
          b.classList.toggle('btn-blue', ativo);
          b.classList.toggle('btn-outline', !ativo);
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-i2-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngA.value = btn.getAttribute('data-a');
        rngB.value = btn.getAttribute('data-b');
        rngC.value = btn.getAttribute('data-c');
        opAtual = btn.getAttribute('data-op') || '<=';
        document.querySelectorAll('.btn-i2-op').forEach(function (b) {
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
