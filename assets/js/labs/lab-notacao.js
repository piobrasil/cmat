/* =========================================================================
   CMAT — Laboratório Interativo: Conversor e Explorador de Notação Científica
   Livro 2 • Grupo 2 • Módulos 22 e 23
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modoNot = 'explorar';
  var opNot = 'mul';
  var mantissaAtual = 4.3;
  var expoenteAtual = 5;
  var contextoAtual = 'Exemplo do livro: 430 000';

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/\.?0+$/, '');
    return fix.replace('.', ',');
  }

  function paraSobrescrito(num) {
    var mapa = {
      '-': '⁻',
      '0': '⁰',
      '1': '¹',
      '2': '²',
      '3': '³',
      '4': '⁴',
      '5': '⁵',
      '6': '⁶',
      '7': '⁷',
      '8': '⁸',
      '9': '⁹'
    };
    return String(num).split('').map(function (ch) {
      return mapa[ch] || ch;
    }).join('');
  }

  function agruparMilhares(digitos) {
    return digitos.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /* Converte a * 10^n para forma decimal exata em PT-BR usando aritmética de dígitos */
  function expandirDecimal(a, n) {
    var fix = Number(a).toFixed(4).replace(/\.?0+$/, '');
    var partes = fix.split('.');
    var inteiro = partes[0];
    var frac = partes[1] || '';
    var digitos = inteiro + frac;
    var posPonto = inteiro.length + n;

    if (posPonto >= digitos.length) {
      var zerosDir = posPonto - digitos.length;
      var fullInt = digitos + (zerosDir > 0 ? new Array(zerosDir + 1).join('0') : '');
      fullInt = fullInt.replace(/^0+(?=\d)/, '');
      return agruparMilhares(fullInt);
    }

    if (posPonto <= 0) {
      var zerosEsq = -posPonto;
      var fracTotal = (zerosEsq > 0 ? new Array(zerosEsq + 1).join('0') : '') + digitos;
      fracTotal = fracTotal.replace(/0+$/, '');
      if (!fracTotal) return '0';
      return '0,' + fracTotal;
    }

    var pInt = digitos.slice(0, posPonto).replace(/^0+(?=\d)/, '') || '0';
    var pFrac = digitos.slice(posPonto).replace(/0+$/, '');
    if (!pFrac) return agruparMilhares(pInt);
    return agruparMilhares(pInt) + ',' + pFrac;
  }

  function desenharMalhaEscala() {
    var gMalha = byId('svg-not-malha');
    var gTicks = byId('svg-not-ticks');
    if (!gMalha || !gTicks) return;

    var xMin = 36;
    var xMax = 424;
    var yTop = 64;
    var yBot = 192;
    var span = xMax - xMin;

    function expParaX(e) {
      return xMin + ((e + 12) / 24) * span;
    }

    var htmlMalha = '';
    // Linhas horizontais da malha fina
    for (var y = yTop; y <= yBot; y += 22) {
      htmlMalha += '<line x1="' + xMin + '" y1="' + y + '" x2="' + xMax + '" y2="' + y + '" stroke="#f1f5f9" stroke-width="1"></line>';
    }
    // Linhas verticais (a cada unidade de expoente de -12 a +12)
    for (var e = -12; e <= 12; e += 1) {
      var x = expParaX(e);
      var principal = (e % 3 === 0);
      htmlMalha += '<line x1="' + x.toFixed(1) + '" y1="' + yTop + '" x2="' + x.toFixed(1) + '" y2="' + yBot + '" stroke="' + (principal ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (principal ? '1.1' : '0.8') + '"></line>';
    }
    gMalha.innerHTML = htmlMalha;

    var htmlTicks = '';
    for (var t = -12; t <= 12; t += 1) {
      var xt = expParaX(t);
      var isPrin = (t % 3 === 0);
      var hTick = isPrin ? 7 : 3.5;
      htmlTicks += '<line x1="' + xt.toFixed(1) + '" y1="' + (150 - hTick) + '" x2="' + xt.toFixed(1) + '" y2="' + (150 + hTick) + '" stroke="' + (t === 0 ? '#0f172a' : (isPrin ? '#334155' : '#94a3b8')) + '" stroke-width="' + (t === 0 ? '2.4' : (isPrin ? '1.6' : '1')) + '"></line>';
      if (isPrin) {
        htmlTicks += '<text x="' + xt.toFixed(1) + '" y="173" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.2" font-weight="' + (t === 0 ? '800' : '700') + '" fill="' + (t === 0 ? '#0f172a' : '#475569') + '">10' + paraSobrescrito(t) + '</text>';
      }
    }
    gTicks.innerHTML = htmlTicks;
  }

  function atualizarLabNotacao() {
    var a = mantissaAtual;
    var n = expoenteAtual;

    var elValA = byId('val-not-a');
    var elValN = byId('val-not-n');
    if (elValA) elValA.textContent = fmtBr(a, 2);
    if (elValN) elValN.textContent = (n < 0 ? '−' + Math.abs(n) : String(n));

    var aStr = fmtBr(a, 3);
    var nStr = (n < 0 ? '−' + Math.abs(n) : String(n));
    var decimalExp = expandirDecimal(a, n);

    var elCient = byId('not-forma-cientifica');
    if (elCient) {
      elCient.innerHTML = '<span>' + aStr + ' · 10<sup>' + nStr + '</sup></span>';
    }

    var elCtx = byId('not-contexto');
    if (elCtx) {
      elCtx.textContent = contextoAtual ? ('Referência: ' + contextoAtual) : 'Exploração livre';
    }

    var elDec = byId('not-forma-decimal');
    if (elDec) {
      elDec.innerHTML = '<strong>Forma decimal:</strong> ' + decimalExp;
    }

    var elDesl = byId('not-deslocamento');
    var textoDesl1 = '';
    var textoDesl2 = '';
    var textoDesl3 = '';
    if (n > 0) {
      textoDesl1 = 'Número grande (≥ 10): expoente positivo (+' + n + ').';
      textoDesl2 = 'Da forma decimal para científica: vírgula anda ' + n + (n === 1 ? ' casa' : ' casas') + ' para a esquerda.';
      textoDesl3 = 'Da científica para decimal: multiplique por 10' + paraSobrescrito(n) + ' (vírgula ' + n + (n === 1 ? ' casa' : ' casas') + ' à direita).';
    } else if (n < 0) {
      var absN = Math.abs(n);
      textoDesl1 = 'Número pequeno (entre 0 e 1): expoente negativo (−' + absN + ').';
      textoDesl2 = 'Da forma decimal para científica: vírgula anda ' + absN + (absN === 1 ? ' casa' : ' casas') + ' para a direita.';
      textoDesl3 = 'Da científica para decimal: divida por 10' + paraSobrescrito(absN) + ' (vírgula ' + absN + (absN === 1 ? ' casa' : ' casas') + ' à esquerda).';
    } else {
      textoDesl1 = 'Expoente nulo (n = 0): 10⁰ = 1.';
      textoDesl2 = 'A vírgula não se desloca: o número já está no intervalo 1 ≤ a < 10.';
      textoDesl3 = 'Forma científica e forma decimal têm exatamente o mesmo valor (' + aStr + ').';
    }

    if (elDesl) {
      elDesl.innerHTML = '<strong>Deslocamento da vírgula:</strong> ' + textoDesl2;
    }

    var elCond = byId('not-condicao');
    if (elCond) {
      elCond.textContent = 'Condição satisfeita: 1 ≤ ' + aStr + ' < 10 e n = ' + nStr + ' ∈ ℤ.';
    }

    // Atualizar painel SVG da regra
    var r1 = byId('svg-not-regra-1');
    var r2 = byId('svg-not-regra-2');
    var r3 = byId('svg-not-regra-3');
    if (r1) r1.textContent = textoDesl1;
    if (r2) r2.textContent = textoDesl2;
    if (r3) r3.textContent = textoDesl3;

    // Atualizar marcador na escala log10 (janela -12 a +12)
    var logVal = Math.log10(a) + n;
    var foraEsq = logVal < -12;
    var foraDir = logVal > 12;
    var logClamp = Math.max(-12, Math.min(12, logVal));
    var xMin = 36;
    var xMax = 424;
    var px = xMin + ((logClamp + 12) / 24) * (xMax - xMin);

    var haste = byId('svg-not-haste');
    var ponto = byId('svg-not-ponto');
    var pill = byId('svg-not-pill');
    var pillTxt = byId('svg-not-pill-txt');

    var cor = n > 0 ? '#2563eb' : (n < 0 ? '#7c3aed' : '#16a34a');
    var pillFill = n > 0 ? '#eff6ff' : (n < 0 ? '#f5f3ff' : '#ecfdf5');
    var pillStroke = n > 0 ? '#93c5fd' : (n < 0 ? '#c4b5fd' : '#86efac');

    if (haste) {
      haste.setAttribute('x1', px.toFixed(1));
      haste.setAttribute('x2', px.toFixed(1));
      haste.setAttribute('stroke', cor);
    }
    if (ponto) {
      ponto.setAttribute('cx', px.toFixed(1));
      ponto.setAttribute('fill', cor);
    }

    var pillW = (foraEsq || foraDir) ? 182 : 146;
    var pillX = Math.max(24, Math.min(436 - pillW, px - pillW / 2));
    if (pill) {
      pill.setAttribute('x', pillX.toFixed(1));
      pill.setAttribute('width', pillW);
      pill.setAttribute('fill', pillFill);
      pill.setAttribute('stroke', pillStroke);
    }
    if (pillTxt) {
      pillTxt.setAttribute('x', (pillX + pillW / 2).toFixed(1));
      pillTxt.setAttribute('fill', cor);
      var rotulo = aStr + ' · 10' + paraSobrescrito(n);
      if (foraEsq) rotulo = '← ' + rotulo + ' (< 10⁻¹²)';
      if (foraDir) rotulo = rotulo + ' (> 10¹²) →';
      pillTxt.textContent = rotulo;
    }
  }

  function converterEntradaDecimal() {
    var inp = byId('inp-not-decimal');
    var elErro = byId('msg-not-erro');
    if (!inp) return;

    var bruto = inp.value.trim().replace(/\s+/g, '').replace(',', '.');
    if (!bruto) {
      if (elErro) {
        elErro.textContent = 'Digite um número decimal positivo (ex.: 430000 ou 0,000045).';
        elErro.style.display = 'block';
      }
      return;
    }

    var num = Number(bruto);
    if (!isFinite(num) || num <= 0) {
      if (elErro) {
        elErro.textContent = 'Informe um número real estritamente positivo.';
        elErro.style.display = 'block';
      }
      return;
    }

    if (elErro) elErro.style.display = 'none';

    var exp = Math.floor(Math.log10(num));
    var mant = num / Math.pow(10, exp);
    // Correção de borda por arredondamento binário (ex.: 9.999999999999998 ou 10)
    if (mant >= 10) {
      mant = mant / 10;
      exp += 1;
    } else if (mant < 1) {
      mant = mant * 10;
      exp -= 1;
    }

    mantissaAtual = Math.round(mant * 1000) / 1000;
    expoenteAtual = exp;
    contextoAtual = 'Conversão digitada pelo aluno';

    var rngA = byId('rng-not-a');
    var rngN = byId('rng-not-n');
    if (rngA) rngA.value = Math.min(9.99, Math.max(1, mantissaAtual)).toFixed(2);
    if (rngN) rngN.value = Math.max(-12, Math.min(12, expoenteAtual));

    atualizarLabNotacao();
  }

  function calcularOperacao() {
    var a1 = parseFloat(byId('rng-op-a1').value);
    var n1 = parseInt(byId('rng-op-n1').value, 10);
    var a2 = parseFloat(byId('rng-op-a2').value);
    var n2 = parseInt(byId('rng-op-n2').value, 10);

    byId('val-op-a1').textContent = fmtBr(a1, 1);
    byId('val-op-n1').textContent = (n1 < 0 ? '−' + Math.abs(n1) : String(n1));
    byId('val-op-a2').textContent = fmtBr(a2, 1);
    byId('val-op-n2').textContent = (n2 < 0 ? '−' + Math.abs(n2) : String(n2));

    var s1 = fmtBr(a1, 1) + ' · 10<sup>' + (n1 < 0 ? '−' + Math.abs(n1) : n1) + '</sup>';
    var s2 = fmtBr(a2, 1) + ' · 10<sup>' + (n2 < 0 ? '−' + Math.abs(n2) : n2) + '</sup>';
    var brutoA = 0, brutoN = 0, passos = '';

    if (opNot === 'mul') {
      brutoA = a1 * a2;
      brutoN = n1 + n2;
      passos = '<strong>1) Expressão:</strong> (' + s1 + ') × (' + s2 + ')<br/>' +
        '<strong>2) Multiplica mantissas e soma expoentes:</strong> (' + fmtBr(a1, 1) + ' · ' + fmtBr(a2, 1) + ') · 10<sup>' + n1 + ' + (' + n2 + ')</sup> = <strong>' + fmtBr(brutoA, 2) + ' · 10<sup>' + brutoN + '</sup></strong>';
    } else if (opNot === 'div') {
      brutoA = a1 / a2;
      brutoN = n1 - n2;
      passos = '<strong>1) Expressão:</strong> (' + s1 + ') ÷ (' + s2 + ')<br/>' +
        '<strong>2) Divide mantissas e subtrai expoentes:</strong> (' + fmtBr(a1, 1) + ' ÷ ' + fmtBr(a2, 1) + ') · 10<sup>' + n1 + ' − (' + n2 + ')</sup> = <strong>' + fmtBr(brutoA, 3) + ' · 10<sup>' + brutoN + '</sup></strong>';
    } else {
      var nMax = Math.max(n1, n2);
      var m1 = a1 * Math.pow(10, n1 - nMax);
      var m2 = a2 * Math.pow(10, n2 - nMax);
      brutoA = (opNot === 'add') ? (m1 + m2) : (m1 - m2);
      brutoN = nMax;
      var simb = (opNot === 'add') ? '+' : '−';
      passos = '<strong>1) Igualar ao maior expoente (10<sup>' + nMax + '</sup>):</strong> (' + fmtBr(m1, 3) + ' ' + simb + ' ' + fmtBr(m2, 3) + ') · 10<sup>' + nMax + '</sup><br/>' +
        '<strong>2) Resultado bruto:</strong> <strong>' + fmtBr(brutoA, 3) + ' · 10<sup>' + brutoN + '</sup></strong>';
    }

    // Normalizar para 1 <= a < 10
    if (Math.abs(brutoA) < 1e-12) {
      byId('not-op-passos').innerHTML = passos + '<br/><strong style="color:var(--green);">Resultado exato: 0</strong>';
      mantissaAtual = 1;
      expoenteAtual = 0;
      contextoAtual = 'Resultado igual a zero';
      atualizarLabNotacao();
      return;
    }

    var sinal = brutoA < 0 ? '−' : '';
    var absA = Math.abs(brutoA);
    var shift = Math.floor(Math.log10(absA));
    var normA = absA / Math.pow(10, shift);
    var normN = brutoN + shift;
    if (normA >= 10) { normA /= 10; normN += 1; }
    if (normA < 1) { normA *= 10; normN -= 1; }

    var ajusteTxt = (shift !== 0)
      ? ('<br/><strong style="color:var(--green);">3) Ajuste da mantissa (1 ≤ a &lt; 10):</strong> ' + sinal + fmtBr(normA, 3) + ' · 10<sup>' + (normN < 0 ? '−' + Math.abs(normN) : normN) + '</sup>')
      : ('<br/><strong style="color:var(--green);">3) Já está na forma padrão:</strong> ' + sinal + fmtBr(normA, 3) + ' · 10<sup>' + (normN < 0 ? '−' + Math.abs(normN) : normN) + '</sup>');

    byId('not-op-passos').innerHTML = passos + ajusteTxt;

    mantissaAtual = Math.round(normA * 1000) / 1000;
    expoenteAtual = normN;
    contextoAtual = 'Resultado da operação (' + (sinal ? 'valor negativo em módulo na escala' : 'forma padrão') + ')';
    atualizarLabNotacao();
  }

  function iniciarLabNotacao() {
    var rngA = byId('rng-not-a');
    var rngN = byId('rng-not-n');
    if (!rngA || !rngN) return;

    desenharMalhaEscala();

    document.querySelectorAll('.btn-not-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoNot = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-not-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('painel-not-explorar').style.display = (modoNot === 'explorar') ? 'block' : 'none';
        byId('painel-not-operacoes').style.display = (modoNot === 'operacoes') ? 'block' : 'none';
        if (modoNot === 'operacoes') calcularOperacao();
        else {
          mantissaAtual = parseFloat(rngA.value);
          expoenteAtual = parseInt(rngN.value, 10);
          contextoAtual = '';
          atualizarLabNotacao();
        }
      });
    });

    document.querySelectorAll('.btn-not-op').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opNot = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-not-op').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        calcularOperacao();
      });
    });

    ['rng-op-a1', 'rng-op-n1', 'rng-op-a2', 'rng-op-n2'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', calcularOperacao);
    });

    rngA.addEventListener('input', function () {
      mantissaAtual = parseFloat(rngA.value);
      contextoAtual = '';
      atualizarLabNotacao();
    });

    rngN.addEventListener('input', function () {
      expoenteAtual = parseInt(rngN.value, 10);
      contextoAtual = '';
      atualizarLabNotacao();
    });

    document.querySelectorAll('.btn-atalho-notacao').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var a = parseFloat(btn.getAttribute('data-a'));
        var n = parseInt(btn.getAttribute('data-n'), 10);
        var nome = btn.getAttribute('data-nome') || '';
        if (isFinite(a) && isFinite(n)) {
          mantissaAtual = a;
          expoenteAtual = n;
          contextoAtual = nome;
          rngA.value = Math.min(9.99, Math.max(1, a)).toFixed(2);
          rngN.value = Math.max(-12, Math.min(12, n));
          var elErro = byId('msg-not-erro');
          if (elErro) elErro.style.display = 'none';
          atualizarLabNotacao();
        }
      });
    });

    var btnConv = byId('btn-converter-decimal');
    var inpDec = byId('inp-not-decimal');
    if (btnConv) btnConv.addEventListener('click', converterEntradaDecimal);
    if (inpDec) {
      inpDec.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          converterEntradaDecimal();
        }
      });
    }

    atualizarLabNotacao();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabNotacao);
})();
