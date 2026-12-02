/* =========================================================================
   CMAT — Jogo do Capítulo 2: Corrida de Portais (Números Reais & Potências)
   Livro 2 • Grupo 2 • Cap. 2 (Módulos 19 a 23)
   Canvas 2D Offline com Tipografia Matemática Rigorosa
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var W = 760;
  var H = 400;
  var FAIXA_YS = [92, 200, 308];
  var COR_FAIXAS = ['#22d3ee', '#a78bfa', '#34d399'];
  var AVATAR_X = 112;
  var VELOCIDADES = [34, 52, 74, 102, 138];
  var ROTULOS_VEL = ['1 — Muito Calma', '2 — Calma', '3 — Normal', '4 — Rápida', '5 — Turbo'];
  /* Bônus de velocidade: multiplicador aplicado a cada acerto conforme a velocidade escolhida */
  var MULT_VEL = [1, 1.25, 1.5, 2, 2.5];
  var ROTULOS_MULT = ['×1', '×1,25', '×1,5', '×2', '×2,5'];
  /* Bônus de reflexo: confirmar a faixa cedo rende até +120 pts (proporcional à distância restante) */
  var BONUS_REFLEXO_MAX = 120;
  var X_SURGIMENTO = W + 65;

  function rad(v) {
    return '<span class="m-rad"><span class="m-rad-s">√</span><span class="m-rad-bar">' + v + '</span></span>';
  }

  function fracHtml(num, den) {
    return '<span class="frac"><span class="num">' + num + '</span><span class="den">' + den + '</span></span>';
  }

  function op(cv, html) {
    return { cv: cv, html: html };
  }

  /* 27 Desafios do Capítulo 2: 9 Nível 1 (Reais) + 10 Nível 2 (Potenciação) + 8 Nível 3 (Notação Científica) */
  var BANCO_PORTAIS = {
    nivel1: [
      {
        missao: 'Entre pelo portal que contém um número <strong>IRRACIONAL (𝕀)</strong>:',
        correta: op({ t: 'rad', v: '2' }, rad('2')),
        erradas: [op({ t: 'txt', v: '0,777...' }, '0,777...'), op({ t: 'txt', v: '−5' }, '−5')],
        explicacao: rad('2') + ' ≈ 1,414213... tem expansão decimal infinita e não periódica; já 0,777... = ' + fracHtml('7', '9') + ' e −5 são racionais.'
      },
      {
        missao: 'Qual portal exibe um número <strong>RACIONAL (ℚ)</strong> escrito como raiz?',
        correta: op({ t: 'rad', v: '9' }, rad('9')),
        erradas: [op({ t: 'rad', v: '3' }, rad('3')), op({ t: 'rad', v: '5' }, rad('5'))],
        explicacao: rad('9') + ' = 3, que é inteiro e racional. Já ' + rad('3') + ' e ' + rad('5') + ' são raízes não exatas, portanto irracionais.'
      },
      {
        missao: 'Qual conjunto reúne <strong>TODOS</strong> os números representados na reta real?',
        correta: op({ t: 'txt', v: 'ℝ = ℚ ∪ 𝕀' }, 'ℝ = ℚ ∪ 𝕀'),
        erradas: [op({ t: 'txt', v: 'ℕ ∪ ℤ' }, 'ℕ ∪ ℤ'), op({ t: 'txt', v: 'ℚ ∩ 𝕀' }, 'ℚ ∩ 𝕀')],
        explicacao: 'Os números reais (ℝ) são a união dos racionais (ℚ) com os irracionais (𝕀).'
      },
      {
        missao: 'Qual destes números é <strong>INTEIRO (ℤ)</strong>, mas NÃO é natural (ℕ)?',
        correta: op({ t: 'txt', v: '−12' }, '−12'),
        erradas: [op({ t: 'txt', v: '+12' }, '+12'), op({ t: 'txt', v: '−0,5' }, '−0,5')],
        explicacao: '−12 pertence a ℤ e não a ℕ (naturais são ≥ 0). Já −0,5 é racional, não inteiro.'
      },
      {
        missao: 'Qual portal traz uma dízima periódica (portanto <strong>RACIONAL</strong>)?',
        correta: op({ t: 'txt', v: '0,333...' }, '0,333...'),
        erradas: [op({ t: 'txt', v: 'π ≈ 3,1415...' }, 'π ≈ 3,1415...'), op({ t: 'txt', v: '0,101001...' }, '0,101001...')],
        explicacao: 'Toda dízima periódica pode virar fração (0,333... = ' + fracHtml('1', '3') + ' ∈ ℚ). π e 0,101001... não têm período repetido.'
      },
      {
        missao: 'Qual afirmação sobre inclusão de conjuntos numéricos está <strong>CORRETA</strong>?',
        correta: op({ t: 'txt', v: 'ℕ ⊂ ℤ ⊂ ℚ' }, 'ℕ ⊂ ℤ ⊂ ℚ'),
        erradas: [op({ t: 'txt', v: 'ℚ ⊂ 𝕀 ⊂ ℝ' }, 'ℚ ⊂ 𝕀 ⊂ ℝ'), op({ t: 'txt', v: '𝕀 ⊂ ℚ' }, '𝕀 ⊂ ℚ')],
        explicacao: 'Todo natural é inteiro e todo inteiro é racional (ℕ ⊂ ℤ ⊂ ℚ). Racionais e irracionais são disjuntos.'
      },
      {
        missao: 'Entre quais dois inteiros consecutivos está ' + rad('7') + ' na reta real?',
        correta: op({ t: 'txt', v: 'Entre 2 e 3' }, 'Entre 2 e 3'),
        erradas: [op({ t: 'txt', v: 'Entre 1 e 2' }, 'Entre 1 e 2'), op({ t: 'txt', v: 'Entre 3 e 4' }, 'Entre 3 e 4')],
        explicacao: 'Como 4 &lt; 7 &lt; 9, tirando a raiz obtemos 2 &lt; ' + rad('7') + ' &lt; 3.'
      },
      {
        missao: 'Qual portal representa a interseção <strong>ℚ ∩ 𝕀</strong>?',
        correta: op({ t: 'txt', v: '∅ (vazio)' }, '∅ (vazio)'),
        erradas: [op({ t: 'txt', v: '{ 0 }' }, '{ 0 }'), op({ t: 'txt', v: 'ℝ' }, 'ℝ')],
        explicacao: 'Nenhum número é racional e irracional ao mesmo tempo: ℚ ∩ 𝕀 = ∅.'
      },
      {
        missao: 'Qual fração geratriz equivale à dízima periódica <strong>0,777...</strong>?',
        correta: op({ t: 'frac', num: '7', den: '9' }, fracHtml('7', '9')),
        erradas: [op({ t: 'frac', num: '7', den: '10' }, fracHtml('7', '10')), op({ t: 'frac', num: '7', den: '99' }, fracHtml('7', '99'))],
        explicacao: 'Dízima simples com 1 algarismo no período tem denominador 9: 0,777... = ' + fracHtml('7', '9') + '.'
      }
    ],
    nivel2: [
      {
        missao: 'Simplifique o produto de mesma base: <strong>2<sup>5</sup> · 2<sup>3</sup></strong>',
        correta: op({ t: 'pow', base: '2', exp: '8' }, '2<sup>8</sup>'),
        erradas: [op({ t: 'pow', base: '2', exp: '15' }, '2<sup>15</sup>'), op({ t: 'pow', base: '4', exp: '8' }, '4<sup>8</sup>')],
        explicacao: 'Na multiplicação de mesma base, conservamos a base e somamos os expoentes: 2<sup>5 + 3</sup> = 2<sup>8</sup>.'
      },
      {
        missao: 'Simplifique a divisão de mesma base: <strong>7<sup>8</sup> ÷ 7<sup>6</sup></strong>',
        correta: op({ t: 'pow', base: '7', exp: '2' }, '7<sup>2</sup>'),
        erradas: [op({ t: 'pow', base: '7', exp: '14' }, '7<sup>14</sup>'), op({ t: 'pow', base: '1', exp: '2' }, '1<sup>2</sup>')],
        explicacao: 'Na divisão de mesma base, conservamos a base e subtraímos os expoentes: 7<sup>8 − 6</sup> = 7<sup>2</sup>.'
      },
      {
        missao: 'Quanto vale a potência com expoente negativo <strong>2<sup>−3</sup></strong>?',
        correta: op({ t: 'frac', num: '1', den: '8' }, fracHtml('1', '8')),
        erradas: [op({ t: 'txt', v: '−8' }, '−8'), op({ t: 'txt', v: '−6' }, '−6')],
        explicacao: 'Expoente negativo inverte a base: 2<sup>−3</sup> = (' + fracHtml('1', '2') + ')<sup>3</sup> = ' + fracHtml('1', '8') + '.'
      },
      {
        missao: 'Qual é o valor correto de <strong>(5<sup>2</sup>)<sup>3</sup></strong>?',
        correta: op({ t: 'pow', base: '5', exp: '6' }, '5<sup>6</sup>'),
        erradas: [op({ t: 'pow', base: '5', exp: '8' }, '5<sup>8</sup>'), op({ t: 'pow', base: '5', exp: '5' }, '5<sup>5</sup>')],
        explicacao: 'Com parênteses, aplicamos potência de potência multiplicando os expoentes: 5<sup>2 · 3</sup> = 5<sup>6</sup>.'
      },
      {
        missao: 'Atenção à ausência de parênteses! Quanto vale <strong>−3<sup>2</sup></strong>?',
        correta: op({ t: 'txt', v: '−9' }, '−9'),
        erradas: [op({ t: 'txt', v: '+9' }, '+9'), op({ t: 'txt', v: '−6' }, '−6')],
        explicacao: 'Sem parênteses, apenas o 3 está ao quadrado e o sinal negativo permanece na frente: −(3<sup>2</sup>) = −9.'
      },
      {
        missao: 'Quanto vale <strong>(−3)<sup>2</sup></strong> (agora COM parênteses)?',
        correta: op({ t: 'txt', v: '+9' }, '+9'),
        erradas: [op({ t: 'txt', v: '−9' }, '−9'), op({ t: 'txt', v: '+6' }, '+6')],
        explicacao: 'Com parênteses e expoente par: (−3) · (−3) = +9.'
      },
      {
        missao: 'Calcule o valor de <strong>(' + fracHtml('2', '3') + ')<sup>−1</sup></strong>:',
        correta: op({ t: 'frac', num: '3', den: '2' }, fracHtml('3', '2')),
        erradas: [op({ t: 'frac', num: '−2', den: '3' }, fracHtml('−2', '3')), op({ t: 'frac', num: '2', den: '3' }, fracHtml('2', '3'))],
        explicacao: 'Expoente −1 inverte a fração mantendo o sinal: (' + fracHtml('2', '3') + ')<sup>−1</sup> = ' + fracHtml('3', '2') + '.'
      },
      {
        missao: 'Qual é o valor de <strong>(2027)<sup>0</sup></strong>?',
        correta: op({ t: 'txt', v: '1' }, '1'),
        erradas: [op({ t: 'txt', v: '0' }, '0'), op({ t: 'txt', v: '2027' }, '2027')],
        explicacao: 'Todo número real não nulo elevado a zero é igual a 1.'
      },
      {
        missao: 'Simplifique: <strong>10<sup>−3</sup> · 10<sup>7</sup></strong>',
        correta: op({ t: 'pow', base: '10', exp: '4' }, '10<sup>4</sup>'),
        erradas: [op({ t: 'pow', base: '10', exp: '−10' }, '10<sup>−10</sup>'), op({ t: 'pow', base: '10', exp: '−21' }, '10<sup>−21</sup>')],
        explicacao: 'Somamos os expoentes com os sinais: −3 + 7 = +4 ⇒ 10<sup>4</sup>.'
      },
      {
        missao: 'Sem parênteses no expoente: quanto vale <strong>2<sup>3<sup>2</sup></sup></strong>?',
        correta: op({ t: 'pow', base: '2', exp: '9' }, '2<sup>9</sup>'),
        erradas: [op({ t: 'pow', base: '2', exp: '6' }, '2<sup>6</sup>'), op({ t: 'pow', base: '2', exp: '5' }, '2<sup>5</sup>')],
        explicacao: 'Calculamos primeiro a potência do expoente (3<sup>2</sup> = 9), resultando em 2<sup>9</sup>.'
      }
    ],
    nivel3: [
      {
        missao: 'Qual portal mostra <strong>430 000</strong> em notação científica padrão?',
        correta: op({ t: 'sci', mant: '4,3', exp: '5' }, '4,3 · 10<sup>5</sup>'),
        erradas: [op({ t: 'sci', mant: '43', exp: '4' }, '43 · 10<sup>4</sup>'), op({ t: 'sci', mant: '4,3', exp: '4' }, '4,3 · 10<sup>4</sup>')],
        explicacao: 'A mantissa deve estar em 1 ≤ <span class="m-var">a</span> &lt; 10 e a vírgula andou 5 casas para a esquerda: 4,3 · 10<sup>5</sup>.'
      },
      {
        missao: 'Converta <strong>0,000 045</strong> para notação científica:',
        correta: op({ t: 'sci', mant: '4,5', exp: '−5' }, '4,5 · 10<sup>−5</sup>'),
        erradas: [op({ t: 'sci', mant: '4,5', exp: '−4' }, '4,5 · 10<sup>−4</sup>'), op({ t: 'sci', mant: '45', exp: '−6' }, '45 · 10<sup>−6</sup>')],
        explicacao: 'A vírgula desloca 5 casas para a direita até ficar após o 4: 4,5 · 10<sup>−5</sup>.'
      },
      {
        missao: 'Qual é o produto padronizado de <strong>(3 · 10<sup>4</sup>) · (5 · 10<sup>−2</sup>)</strong>?',
        correta: op({ t: 'sci', mant: '1,5', exp: '3' }, '1,5 · 10<sup>3</sup>'),
        erradas: [op({ t: 'sci', mant: '15', exp: '2' }, '15 · 10<sup>2</sup>'), op({ t: 'sci', mant: '1,5', exp: '2' }, '1,5 · 10<sup>2</sup>')],
        explicacao: '3 · 5 = 15 e 10<sup>4 − 2</sup> = 10<sup>2</sup> ⇒ 15 · 10<sup>2</sup> = 1,5 · 10<sup>3</sup> na forma padrão.'
      },
      {
        missao: 'Calcule a divisão <strong>(8 · 10<sup>7</sup>) ÷ (2 · 10<sup>−3</sup>)</strong>:',
        correta: op({ t: 'sci', mant: '4', exp: '10' }, '4 · 10<sup>10</sup>'),
        erradas: [op({ t: 'sci', mant: '4', exp: '4' }, '4 · 10<sup>4</sup>'), op({ t: 'sci', mant: '6', exp: '10' }, '6 · 10<sup>10</sup>')],
        explicacao: '8 ÷ 2 = 4 e 10<sup>7 − (−3)</sup> = 10<sup>10</sup> ⇒ 4 · 10<sup>10</sup>.'
      },
      {
        missao: 'Ajuste <strong>12 · 10<sup>4</sup></strong> para a notação científica padrão:',
        correta: op({ t: 'sci', mant: '1,2', exp: '5' }, '1,2 · 10<sup>5</sup>'),
        erradas: [op({ t: 'sci', mant: '1,2', exp: '3' }, '1,2 · 10<sup>3</sup>'), op({ t: 'sci', mant: '0,12', exp: '6' }, '0,12 · 10<sup>6</sup>')],
        explicacao: 'Dividimos a mantissa por 10 (12 → 1,2) e somamos 1 ao expoente (4 → 5).'
      },
      {
        missao: 'Qual destes valores é o <strong>MAIOR</strong> na escala científica?',
        correta: op({ t: 'sci', mant: '3', exp: '−4' }, '3 · 10<sup>−4</sup>'),
        erradas: [op({ t: 'sci', mant: '9', exp: '−6' }, '9 · 10<sup>−6</sup>'), op({ t: 'sci', mant: '8', exp: '−5' }, '8 · 10<sup>−5</sup>')],
        explicacao: 'Comparando expoentes: −4 &gt; −5 &gt; −6, logo 3 · 10<sup>−4</sup> é o maior.'
      },
      {
        missao: 'Calcule <strong>6 · 10<sup>5</sup> + 7 · 10<sup>5</sup></strong> na forma padrão:',
        correta: op({ t: 'sci', mant: '1,3', exp: '6' }, '1,3 · 10<sup>6</sup>'),
        erradas: [op({ t: 'sci', mant: '13', exp: '10' }, '13 · 10<sup>10</sup>'), op({ t: 'sci', mant: '1,3', exp: '5' }, '1,3 · 10<sup>5</sup>')],
        explicacao: '(6 + 7) · 10<sup>5</sup> = 13 · 10<sup>5</sup> = 1,3 · 10<sup>6</sup>.'
      },
      {
        missao: 'Ajuste <strong>0,5 · 10<sup>−2</sup></strong> para a forma padrão (1 ≤ <span class="m-var">a</span> &lt; 10):',
        correta: op({ t: 'sci', mant: '5', exp: '−3' }, '5 · 10<sup>−3</sup>'),
        erradas: [op({ t: 'sci', mant: '5', exp: '−1' }, '5 · 10<sup>−1</sup>'), op({ t: 'sci', mant: '5', exp: '−4' }, '5 · 10<sup>−4</sup>')],
        explicacao: 'Multiplicando 0,5 por 10 (0,5 → 5), compensamos diminuindo 1 no expoente (−2 → −3).'
      }
    ]
  };

  var historicoPortais = { nivel1: [], nivel2: [], nivel3: [] };

  function embaralhar(arr) {
    var c = arr.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = c[i]; c[i] = c[j]; c[j] = t;
    }
    return c;
  }

  function sortearPorNivel(chave, qtd) {
    var total = BANCO_PORTAIS[chave].length;
    var usados = historicoPortais[chave];
    var disp = [];
    for (var i = 0; i < total; i++) {
      if (usados.indexOf(i) === -1) disp.push(i);
    }
    var esc = [];
    if (disp.length >= qtd) {
      esc = embaralhar(disp).slice(0, qtd);
      historicoPortais[chave] = usados.concat(esc);
    } else {
      esc = embaralhar(disp);
      var faltam = qtd - esc.length;
      var novoPool = [];
      for (var k = 0; k < total; k++) {
        if (esc.indexOf(k) === -1) novoPool.push(k);
      }
      var extras = embaralhar(novoPool).slice(0, faltam);
      esc = esc.concat(extras);
      historicoPortais[chave] = extras.slice();
    }
    return esc;
  }

  function montarPartida() {
    var n1 = sortearPorNivel('nivel1', 3);
    var n2 = sortearPorNivel('nivel2', 3);
    var n3 = sortearPorNivel('nivel3', 2);
    var lista = [];
    n1.forEach(function (i) { lista.push({ nivel: 1, item: BANCO_PORTAIS.nivel1[i] }); });
    n2.forEach(function (i) { lista.push({ nivel: 2, item: BANCO_PORTAIS.nivel2[i] }); });
    n3.forEach(function (i) { lista.push({ nivel: 3, item: BANCO_PORTAIS.nivel3[i] }); });

    return lista.map(function (entry) {
      var q = entry.item;
      var portais = embaralhar([
        { cv: q.correta.cv, html: q.correta.html, correta: true },
        { cv: q.erradas[0].cv, html: q.erradas[0].html, correta: false },
        { cv: q.erradas[1].cv, html: q.erradas[1].html, correta: false }
      ]);
      return {
        nivel: entry.nivel,
        missao: q.missao,
        portais: portais,
        explicacao: q.explicacao
      };
    });
  }

  /* ---------- Desenho Vetorial Matemático no Canvas 2D ---------- */
  function desenharExprCanvas(ctx, expr, cx, cy) {
    ctx.save();
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#f8fafc';

    if (!expr || expr.t === 'txt') {
      ctx.font = '800 15px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(expr ? expr.v : '', cx, cy);
      ctx.restore();
      return;
    }

    if (expr.t === 'rad') {
      ctx.font = '800 16px -apple-system, BlinkMacSystemFont, sans-serif';
      var wRad = ctx.measureText(expr.v).width;
      var totalW = 14 + wRad + 6;
      var x0 = cx - totalW / 2;
      var topY = cy - 11;
      var botY = cy + 9;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, cy + 1);
      ctx.lineTo(x0 + 4, cy + 1);
      ctx.lineTo(x0 + 8, botY);
      ctx.lineTo(x0 + 13, topY);
      ctx.lineTo(x0 + 13 + wRad + 6, topY);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(expr.v, x0 + 15, cy + 1);
      ctx.restore();
      return;
    }

    if (expr.t === 'frac') {
      ctx.font = '800 14px -apple-system, BlinkMacSystemFont, sans-serif';
      var wNum = ctx.measureText(expr.num).width;
      var wDen = ctx.measureText(expr.den).width;
      var barW = Math.max(wNum, wDen) + 12;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(expr.num, cx, cy - 10);
      ctx.fillText(expr.den, cx, cy + 11);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - barW / 2, cy);
      ctx.lineTo(cx + barW / 2, cy);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (expr.t === 'pow') {
      ctx.font = '800 17px -apple-system, BlinkMacSystemFont, sans-serif';
      var wB = ctx.measureText(expr.base).width;
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
      var wE = ctx.measureText(expr.exp).width;
      var xBase = cx - (wB + wE) / 2;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '800 17px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(expr.base, xBase, cy + 2);
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(expr.exp, xBase + wB + 1, cy - 7);
      ctx.restore();
      return;
    }

    if (expr.t === 'sci') {
      var prefixo = expr.mant + ' · 10';
      ctx.font = '800 15.5px -apple-system, BlinkMacSystemFont, sans-serif';
      var wP = ctx.measureText(prefixo).width;
      ctx.font = '800 11px -apple-system, BlinkMacSystemFont, sans-serif';
      var wExp = ctx.measureText(expr.exp).width;
      var xStart = cx - (wP + wExp) / 2;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = '800 15.5px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(prefixo, xStart, cy + 2);
      ctx.font = '800 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(expr.exp, xStart + wP + 1, cy - 7);
      ctx.restore();
    }
  }

  /* ---------- Web Audio Opcional ---------- */
  var audioCtx = null;
  var somAtivo = true;

  function tocarSom(tipo) {
    if (!somAtivo) return;
    if (typeof document !== 'undefined' && document.body && document.body.classList.contains('modo-projetor')) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      var now = audioCtx.currentTime;
      if (tipo === 'acerto') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(784, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (tipo === 'erro') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {}
  }

  /* ---------- Motor da Corrida de Portais ---------- */
  function iniciarJogo() {
    var canvas = document.getElementById('canvas-corrida-portais');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var estrelasFundo = [];
    for (var s = 0; s < 48; s++) {
      estrelasFundo.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 1.6,
        v: 18 + Math.random() * 40
      });
    }

    var state = {
      fase: 'inicio',
      partida: [],
      portalIdx: 0,
      faixaAlvo: 1,
      avatarY: FAIXA_YS[1],
      portalX: W + 90,
      nivelVel: 2,
      acelerar: false,
      fracReflexo: 0,
      textos: [],
      escudos: 3,
      pontos: 0,
      acertos: 0,
      combo: 0,
      particulas: [],
      ultimoTempo: 0,
      feedbackInfo: null
    };

    if (document.body && document.body.classList.contains('modo-projetor')) {
      somAtivo = false;
    }

    function byId(id) { return document.getElementById(id); }

    function indiceVel() {
      return Math.max(0, Math.min(4, (state.nivelVel || 2) - 1));
    }

    function confirmarFaixa() {
      if (state.fase !== 'jogando' || state.acelerar) return;
      var trilha = X_SURGIMENTO - (AVATAR_X + 24);
      var restante = state.portalX - (AVATAR_X + 24);
      state.fracReflexo = Math.max(0, Math.min(1, restante / trilha));
      state.acelerar = true;
    }

    function atualizarHud() {
      var elPortal = byId('jogo-hud-portal');
      var elPts = byId('jogo-hud-pontos');
      var elEsc = byId('jogo-hud-escudos');
      var elMissao = byId('jogo-missao-texto');

      if (elPts) elPts.textContent = state.pontos + ' pts' + (state.combo >= 2 ? ' (🔥 ' + state.combo + 'x)' : '');
      if (elEsc) elEsc.textContent = '🛡️ ' + state.escudos + '/3';

      var atual = state.partida[state.portalIdx];
      if (atual) {
        if (elPortal) elPortal.textContent = (state.portalIdx + 1) + ' / ' + state.partida.length;
        if (elMissao) elMissao.innerHTML = atual.missao;
      } else {
        if (elPortal) elPortal.textContent = '0 / 8';
        if (elMissao) elMissao.innerHTML = 'Clique em <strong>Iniciar Corrida</strong> para começar o desafio do Capítulo 2.';
      }

      document.querySelectorAll('.btn-faixa').forEach(function (btn) {
        var f = parseInt(btn.getAttribute('data-faixa'), 10);
        btn.classList.toggle('ativa', f === state.faixaAlvo);
      });
    }

    function atualizarOverlay() {
      var ov = byId('jogo-overlay');
      var card = byId('jogo-overlay-card');
      if (!ov || !card) return;

      if (state.fase === 'jogando') {
        ov.style.display = 'none';
        return;
      }
      ov.style.display = 'flex';

      var perfil = window.CMAT_PERFIL ? window.CMAT_PERFIL.carregarPerfil() : { skin: 'astro', cor: '#22d3ee' };
      var codinome = window.CMAT_PERFIL ? window.CMAT_PERFIL.getCodinome(perfil) : 'Piloto';
      var avSvg = window.CMAT_PERFIL ? window.CMAT_PERFIL.svgAvatar(perfil.skin, perfil.cor, 44) : '';

      if (state.fase === 'inicio') {
        card.innerHTML =
          '<div style="display:flex; align-items:center; justify-content:center; gap:0.65rem;">' +
            '<span class="btn-perfil-avatar" style="width:48px; height:48px;">' + avSvg + '</span>' +
            '<div style="text-align:left;"><div style="font-size:0.74rem; color:#22d3ee; font-weight:800;">PILOTO ATUAL</div><div style="font-weight:800;">' + codinome + '</div></div>' +
          '</div>' +
          '<h3 class="fase-titulo" style="font-size:1.25rem; margin:0;">Corrida de Portais • Capítulo 2</h3>' +
          '<p class="fase-desc" style="margin:0;">Atravesse o portal correto em cada desafio. Troque de faixa usando <strong>↑ / ↓</strong>, as teclas <strong>1 / 2 / 3</strong> ou clicando na pista!</p>' +
          '<p class="fase-desc" style="margin:0; color:#fde047;"><strong>Bônus de velocidade:</strong> quanto mais rápida a corrida, maior o multiplicador (até ×2,5). Confirme a faixa cedo (→ ou Enter) para ganhar o bônus de reflexo ⚡!</p>' +
          '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">' +
            '<button id="btn-jogo-iniciar" type="button" class="btn-arena ciano" style="width:auto; padding:0.72rem 1.35rem;">Iniciar Corrida ▶</button>' +
            '<button id="btn-jogo-perfil-ov" type="button" class="btn btn-outline" style="background:#1e293b; color:#f8fafc; border-color:#334155;">Trocar Personagem</button>' +
          '</div>';
        byId('btn-jogo-iniciar').addEventListener('click', comecarPartida);
        if (byId('btn-jogo-perfil-ov') && window.CMAT_PERFIL) {
          byId('btn-jogo-perfil-ov').addEventListener('click', window.CMAT_PERFIL.abrirModalPerfil);
        }
      } else if (state.fase === 'pausado') {
        card.innerHTML =
          '<h3 class="fase-titulo" style="font-size:1.2rem;">Corrida Pausada</h3>' +
          '<p class="fase-desc">Pressione Espaço ou clique abaixo para retomar.</p>' +
          '<div style="display:flex; justify-content:center; gap:0.55rem;">' +
            '<button id="btn-jogo-retomar" type="button" class="btn-arena ciano" style="width:auto; padding:0.68rem 1.25rem;">Retomar ▶</button>' +
          '</div>';
        byId('btn-jogo-retomar').addEventListener('click', function () {
          state.fase = 'jogando';
          atualizarOverlay();
        });
      } else if (state.fase === 'feedback' && state.feedbackInfo) {
        var fb = state.feedbackInfo;
        card.innerHTML =
          '<span class="fase-tag" style="color:' + (fb.ok ? '#34d399' : '#fb7185') + ';">' + (fb.ok ? 'Portal Correto!' : 'Escudo Atingido! (−1 🛡️)') + '</span>' +
          '<h3 class="fase-titulo" style="font-size:1.1rem; margin:0;">Resposta certa: ' + fb.corretaHtml + '</h3>' +
          '<p class="fase-desc" style="margin:0;">' + fb.explicacao + '</p>' +
          '<div style="display:flex; justify-content:center;">' +
            '<button id="btn-jogo-continuar" type="button" class="btn-arena ciano" style="width:auto; padding:0.65rem 1.25rem;">Próximo Portal →</button>' +
          '</div>';
        byId('btn-jogo-continuar').addEventListener('click', avancarPortal);
      } else if (state.fase === 'fim') {
        var f = state.feedbackInfo || { estrelas: 0, desbloqueios: [] };
        var estTxt = '';
        for (var e = 0; e < 3; e++) estTxt += (e < f.estrelas ? '⭐' : '☆');
        var vitoria = state.escudos > 0;
        card.innerHTML =
          '<span class="fase-tag ' + (vitoria ? 'esmeralda' : 'ouro') + '">' + (vitoria ? 'Missão Cumprida!' : 'Escudos Esgotados') + '</span>' +
          '<div style="font-size:1.65rem; letter-spacing:0.2rem;">' + estTxt + '</div>' +
          '<h3 class="fase-titulo" style="font-size:1.2rem; margin:0;">' + state.acertos + ' / ' + state.partida.length + ' portais • ' + state.pontos + ' pts</h3>' +
          (f.desbloqueios && f.desbloqueios.length ? '<div style="font-size:0.84rem; color:#fbbf24; font-weight:800;">🔓 Nova skin desbloqueada: ' + f.desbloqueios.join(', ') + '!</div>' : '') +
          '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem; margin-top:0.25rem;">' +
            '<button id="btn-jogo-novamente" type="button" class="btn-arena ciano" style="width:auto; padding:0.68rem 1.25rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-02.html" class="btn btn-outline" style="background:#1e293b; color:#f8fafc; border-color:#334155;">Voltar à Revisão</a>' +
          '</div>';
        byId('btn-jogo-novamente').addEventListener('click', comecarPartida);
      }
    }

    function comecarPartida() {
      state.partida = montarPartida();
      state.portalIdx = 0;
      state.faixaAlvo = 1;
      state.avatarY = FAIXA_YS[1];
      state.portalX = W + 70;
      state.acelerar = false;
      state.fracReflexo = 0;
      state.textos = [];
      state.escudos = 3;
      state.pontos = 0;
      state.acertos = 0;
      state.combo = 0;
      state.particulas = [];
      state.feedbackInfo = null;
      state.fase = 'jogando';
      atualizarHud();
      atualizarOverlay();
    }

    function spawnParticulas(x, y, cor) {
      for (var i = 0; i < 16; i++) {
        var ang = Math.random() * Math.PI * 2;
        var vel = 50 + Math.random() * 140;
        state.particulas.push({
          x: x, y: y,
          vx: Math.cos(ang) * vel,
          vy: Math.sin(ang) * vel,
          vida: 0.45 + Math.random() * 0.25,
          cor: cor
        });
      }
    }

    function avancarPortal() {
      state.acelerar = false;
      state.fracReflexo = 0;
      state.portalIdx += 1;
      if (state.escudos <= 0 || state.portalIdx >= state.partida.length) {
        finalizarPartida();
        return;
      }
      state.portalX = W + 65;
      state.fase = 'jogando';
      atualizarHud();
      atualizarOverlay();
    }

    function finalizarPartida() {
      state.fase = 'fim';
      var res = window.CMAT_PERFIL
        ? window.CMAT_PERFIL.registrarPontuacao('jogo-cap-02', {
            acertos: state.acertos,
            total: state.partida.length,
            pontos: state.pontos
          })
        : { estrelas: 0, desbloqueios: [] };
      state.feedbackInfo = res;
      if (window.CMAT_PERFIL) {
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', 'jogo-cap-02', {
          titulo: 'Corrida de Portais (Cap. 2)',
          tema: 'escuro'
        });
      }
      atualizarHud();
      atualizarOverlay();
    }

    function resolverColisao() {
      var atual = state.partida[state.portalIdx];
      if (!atual) return;
      var escolhido = atual.portais[state.faixaAlvo];
      var corretaObj = atual.portais.filter(function (p) { return p.correta; })[0];

      if (escolhido && escolhido.correta) {
        state.acertos += 1;
        state.combo += 1;
        var basePts = atual.nivel === 1 ? 150 : (atual.nivel === 2 ? 200 : 250);
        var iv = indiceVel();
        var bonusReflexo = Math.round(BONUS_REFLEXO_MAX * state.fracReflexo);
        var ganho = Math.round((basePts + 50 * (state.combo - 1)) * MULT_VEL[iv]) + bonusReflexo;
        state.pontos += ganho;
        state.textos.push({
          x: AVATAR_X + 60,
          y: state.avatarY - 18,
          vida: 1.1,
          txt: '+' + ganho + (iv > 0 ? '  ' + ROTULOS_MULT[iv] : '') + (bonusReflexo > 0 ? '  ⚡+' + bonusReflexo : '')
        });
        tocarSom('acerto');
        spawnParticulas(AVATAR_X + 20, state.avatarY, '#34d399');
        avancarPortal();
      } else {
        state.combo = 0;
        state.escudos -= 1;
        tocarSom('erro');
        spawnParticulas(AVATAR_X + 20, state.avatarY, '#fb7185');
        if (state.escudos <= 0) {
          finalizarPartida();
          return;
        }
        state.fase = 'feedback';
        state.feedbackInfo = {
          ok: false,
          corretaHtml: corretaObj ? corretaObj.html : '',
          explicacao: atual.explicacao
        };
        atualizarHud();
        atualizarOverlay();
      }
    }

    function atualizarFisica(dt) {
      var fatorEst = state.fase === 'jogando' ? (state.acelerar ? 3.2 : 1) : 0.25;
      estrelasFundo.forEach(function (st) {
        st.x -= st.v * fatorEst * dt;
        if (st.x < 0) {
          st.x = W;
          st.y = Math.random() * H;
        }
      });

      for (var i = state.particulas.length - 1; i >= 0; i--) {
        var pt = state.particulas[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vida -= dt;
        if (pt.vida <= 0) state.particulas.splice(i, 1);
      }

      for (var t = state.textos.length - 1; t >= 0; t--) {
        var tx = state.textos[t];
        tx.y -= 38 * dt;
        tx.vida -= dt;
        if (tx.vida <= 0) state.textos.splice(t, 1);
      }

      if (state.fase !== 'jogando') return;

      var alvoY = FAIXA_YS[state.faixaAlvo];
      state.avatarY += (alvoY - state.avatarY) * Math.min(1, dt * 15);

      var vel = VELOCIDADES[indiceVel()] + state.portalIdx * 3;
      if (state.acelerar) vel = 440;
      state.portalX -= vel * dt;

      if (state.portalX <= AVATAR_X + 24) {
        resolverColisao();
      }
    }

    function desenhar() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#060a14';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#94a3b8';
      estrelasFundo.forEach(function (st) {
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      FAIXA_YS.forEach(function (fy, idx) {
        var ativa = idx === state.faixaAlvo;
        ctx.strokeStyle = COR_FAIXAS[idx];
        ctx.globalAlpha = ativa ? 0.55 : 0.2;
        ctx.lineWidth = ativa ? 2.5 : 1.2;
        ctx.beginPath();
        ctx.moveTo(28, fy);
        ctx.lineTo(W - 28, fy);
        ctx.stroke();

        ctx.globalAlpha = ativa ? 0.95 : 0.45;
        ctx.fillStyle = COR_FAIXAS[idx];
        ctx.font = '800 11px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(String(idx + 1), 16, fy + 4);
      });
      ctx.globalAlpha = 1;

      var atual = state.partida[state.portalIdx];
      if (atual && (state.fase === 'jogando' || state.fase === 'pausado' || state.fase === 'feedback')) {
        atual.portais.forEach(function (p, idx) {
          var py = FAIXA_YS[idx];
          var pw = 138;
          var ph = 56;
          var px = state.portalX - pw / 2;
          var selecionada = idx === state.faixaAlvo;

          ctx.save();
          ctx.fillStyle = selecionada ? 'rgba(34, 211, 238, 0.16)' : 'rgba(15, 23, 42, 0.92)';
          ctx.strokeStyle = COR_FAIXAS[idx];
          ctx.lineWidth = selecionada ? 3 : 2;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(px, py - ph / 2, pw, ph, 12);
          else ctx.rect(px, py - ph / 2, pw, ph);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          desenharExprCanvas(ctx, p.cv, state.portalX, py);
        });
      }

      var perfil = window.CMAT_PERFIL ? window.CMAT_PERFIL.carregarPerfil() : { skin: 'astro', cor: '#22d3ee' };
      if (window.CMAT_PERFIL && window.CMAT_PERFIL.desenharAvatarCanvas) {
        window.CMAT_PERFIL.desenharAvatarCanvas(ctx, AVATAR_X, state.avatarY, 22, perfil.skin, perfil.cor);
      }

      state.particulas.forEach(function (pt) {
        ctx.globalAlpha = Math.max(0, pt.vida * 2);
        ctx.fillStyle = pt.cor;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      state.textos.forEach(function (tx) {
        ctx.globalAlpha = Math.max(0, Math.min(1, tx.vida * 1.6));
        ctx.fillStyle = '#fde047';
        ctx.font = '900 17px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(tx.txt, tx.x, tx.y);
      });
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'rgba(148, 163, 184, 0.68)';
      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('Prof. Pedro Ivo Brasil', W - 14, H - 10);
    }

    function loop(ts) {
      if (!state.ultimoTempo) state.ultimoTempo = ts;
      var dt = Math.min(0.05, (ts - state.ultimoTempo) / 1000);
      state.ultimoTempo = ts;
      atualizarFisica(dt);
      desenhar();
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(loop);
      }
    }

    function escolherFaixa(idx) {
      state.faixaAlvo = Math.max(0, Math.min(2, idx));
      atualizarHud();
    }

    document.querySelectorAll('.btn-faixa').forEach(function (btn) {
      btn.addEventListener('click', function () {
        escolherFaixa(parseInt(btn.getAttribute('data-faixa'), 10));
      });
    });

    canvas.addEventListener('click', function (ev) {
      var rect = canvas.getBoundingClientRect();
      var yRel = ((ev.clientY - rect.top) / rect.height) * H;
      if (yRel < 146) escolherFaixa(0);
      else if (yRel < 254) escolherFaixa(1);
      else escolherFaixa(2);
    });

    document.addEventListener('keydown', function (ev) {
      if (state.fase !== 'jogando' && state.fase !== 'pausado') return;
      if (ev.key === 'ArrowUp' || ev.key === 'w' || ev.key === 'W') {
        ev.preventDefault();
        escolherFaixa(state.faixaAlvo - 1);
      } else if (ev.key === 'ArrowDown' || ev.key === 's' || ev.key === 'S') {
        ev.preventDefault();
        escolherFaixa(state.faixaAlvo + 1);
      } else if (ev.key === '1' || ev.key === '2' || ev.key === '3') {
        escolherFaixa(parseInt(ev.key, 10) - 1);
      } else if (ev.key === 'ArrowRight' || ev.key === 'Enter') {
        confirmarFaixa();
      } else if (ev.key === ' ') {
        ev.preventDefault();
        state.fase = state.fase === 'jogando' ? 'pausado' : 'jogando';
        atualizarOverlay();
      }
    });

    var btnConfirmar = byId('btn-jogo-confirmar');
    if (btnConfirmar) {
      btnConfirmar.addEventListener('click', confirmarFaixa);
    }

    var btnPausa = byId('btn-jogo-pausa');
    if (btnPausa) {
      btnPausa.addEventListener('click', function () {
        if (state.fase === 'jogando') state.fase = 'pausado';
        else if (state.fase === 'pausado') state.fase = 'jogando';
        atualizarOverlay();
      });
    }

    var rngVel = byId('rng-jogo-vel');
    var valVel = byId('val-jogo-vel');
    function atualizarVel() {
      if (!rngVel) return;
      state.nivelVel = parseInt(rngVel.value, 10) || 2;
      if (valVel) valVel.textContent = ROTULOS_VEL[indiceVel()] + ' • Bônus ' + ROTULOS_MULT[indiceVel()];
    }
    if (rngVel) {
      rngVel.addEventListener('input', atualizarVel);
      atualizarVel();
    }

    var btnSom = byId('btn-jogo-som');
    if (btnSom) {
      btnSom.textContent = somAtivo ? 'Som: ON' : 'Som: OFF';
      btnSom.addEventListener('click', function () {
        somAtivo = !somAtivo;
        btnSom.textContent = somAtivo ? 'Som: ON' : 'Som: OFF';
      });
    }

    document.addEventListener('cmat:perfil-atualizado', function () {
      if (state.fase !== 'jogando') atualizarOverlay();
      if (window.CMAT_PERFIL) {
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', 'jogo-cap-02', {
          titulo: 'Corrida de Portais (Cap. 2)',
          tema: 'escuro'
        });
      }
    });

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', 'jogo-cap-02', {
        titulo: 'Corrida de Portais (Cap. 2)',
        tema: 'escuro'
      });
    }
    atualizarHud();
    atualizarOverlay();
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(loop);
    } else {
      desenhar();
    }
  }

  document.addEventListener('DOMContentLoaded', iniciarJogo);

  window.CMAT_JOGO_CAP02 = {
    BANCO_PORTAIS: BANCO_PORTAIS,
    VELOCIDADES: VELOCIDADES,
    ROTULOS_VEL: ROTULOS_VEL,
    MULT_VEL: MULT_VEL,
    montarPartida: montarPartida,
    desenharExprCanvas: desenharExprCanvas
  };
})();
