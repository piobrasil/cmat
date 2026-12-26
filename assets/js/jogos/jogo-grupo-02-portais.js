/* =========================================================================
   CMAT — Jogo do Grupo 2: Corrida de Portais (Reais, Potências & Radicais)
   Livro 2 • Grupo 2 • Capítulos 2 e 3 (Módulos 19 a 36)
   Canvas 2D Offline com Tipografia Matemática Rigorosa e Bônus de Velocidade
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

  function rad(v, idx) {
    var idxHtml = idx ? '<sup class="m-rad-idx">' + idx + '</sup>' : '';
    return '<span class="m-rad">' + idxHtml + '<span class="m-rad-s">√</span><span class="m-rad-bar">' + v + '</span></span>';
  }

  function fracHtml(num, den) {
    return '<span class="frac"><span class="num">' + num + '</span><span class="den">' + den + '</span></span>';
  }

  function op(cv, html) {
    return { cv: cv, html: html };
  }

  /* 36 Desafios do Grupo 2 (Cap. 2 Reais/Potenciação/Notação + Cap. 3 Radiciação):
     12 Nível 1 + 12 Nível 2 + 12 Nível 3 */
  var BANCO_PORTAIS = {
    nivel1: [
      /* --- Cap. 2: Números Reais e Potenciação básica --- */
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
        missao: 'Qual portal traz uma dízima periódica (portanto <strong>RACIONAL</strong>)?',
        correta: op({ t: 'txt', v: '0,333...' }, '0,333...'),
        erradas: [op({ t: 'txt', v: 'π ≈ 3,1415...' }, 'π ≈ 3,1415...'), op({ t: 'txt', v: '0,101001...' }, '0,101001...')],
        explicacao: '0,333... possui período fixo (3) e equivale a ' + fracHtml('1', '3') + ', sendo racional.'
      },
      {
        missao: 'Quanto vale <strong>2027<sup>0</sup></strong>?',
        correta: op({ t: 'txt', v: '1' }, '1'),
        erradas: [op({ t: 'txt', v: '0' }, '0'), op({ t: 'txt', v: '2027' }, '2027')],
        explicacao: 'Todo número real diferente de zero elevado a 0 é igual a 1.'
      },
      {
        missao: 'Qual é o valor de <strong>(−3)<sup>2</sup></strong>?',
        correta: op({ t: 'txt', v: '+9' }, '+9'),
        erradas: [op({ t: 'txt', v: '−9' }, '−9'), op({ t: 'txt', v: '−6' }, '−6')],
        explicacao: '(−3)<sup>2</sup> = (−3) · (−3) = +9 (os parênteses incluem o sinal negativo na base).'
      },
      /* --- Cap. 3: Radiciação básica, existência em ℝ e estimativa --- */
      {
        missao: 'Qual é o valor de <strong>' + rad('144') + '</strong>?',
        correta: op({ t: 'txt', v: '12' }, '12'),
        erradas: [op({ t: 'txt', v: '14' }, '14'), op({ t: 'txt', v: '72' }, '72')],
        explicacao: 'Como 12<sup>2</sup> = 144 e a raiz quadrada real é não negativa, ' + rad('144') + ' = 12.'
      },
      {
        missao: 'Quanto vale a raiz cúbica <strong>' + rad('−27', '3') + '</strong>?',
        correta: op({ t: 'txt', v: '−3' }, '−3'),
        erradas: [op({ t: 'txt', v: '+3' }, '+3'), op({ t: 'txt', v: 'Não existe em ℝ' }, 'Não existe em ℝ')],
        explicacao: 'Índice ímpar (3) admite radicando negativo: (−3)<sup>3</sup> = −27, logo ' + rad('−27', '3') + ' = −3.'
      },
      {
        missao: 'Qual destas raízes <strong>NÃO existe</strong> no conjunto dos números reais (ℝ)?',
        correta: op({ t: 'rad', v: '−16' }, rad('−16')),
        erradas: [op({ t: 'rad', idx: '3', v: '−8' }, rad('−8', '3')), op({ t: 'txt', v: '−4' }, '−4')],
        explicacao: 'Raiz de índice par (2) com radicando negativo não tem solução em ℝ, pois nenhum real ao quadrado é negativo.'
      },
      {
        missao: 'Entre quais inteiros consecutivos está localizada <strong>' + rad('20') + '</strong>?',
        correta: op({ t: 'txt', v: '4 e 5' }, '4 e 5'),
        erradas: [op({ t: 'txt', v: '3 e 4' }, '3 e 4'), op({ t: 'txt', v: '5 e 6' }, '5 e 6')],
        explicacao: 'Como 4<sup>2</sup> = 16 &lt; 20 &lt; 25 = 5<sup>2</sup>, temos 4 &lt; ' + rad('20') + ' &lt; 5.'
      },
      {
        missao: 'Entre quais inteiros consecutivos está localizada <strong>' + rad('50') + '</strong>?',
        correta: op({ t: 'txt', v: '7 e 8' }, '7 e 8'),
        erradas: [op({ t: 'txt', v: '6 e 7' }, '6 e 7'), op({ t: 'txt', v: '8 e 9' }, '8 e 9')],
        explicacao: 'Como 7<sup>2</sup> = 49 &lt; 50 &lt; 64 = 8<sup>2</sup>, a raiz ' + rad('50') + ' está logo acima de 7 (entre 7 e 8).'
      },
      {
        missao: 'Quanto vale <strong>' + rad('16', '4') + '</strong>?',
        correta: op({ t: 'txt', v: '2' }, '2'),
        erradas: [op({ t: 'txt', v: '4' }, '4'), op({ t: 'txt', v: '8' }, '8')],
        explicacao: 'Pois 2<sup>4</sup> = 2 · 2 · 2 · 2 = 16, portanto ' + rad('16', '4') + ' = 2.'
      }
    ],

    nivel2: [
      /* --- Cap. 2: Propriedades de potenciação e expoente negativo --- */
      {
        missao: 'Reduza a uma só potência: <strong>2<sup>5</sup> · 2<sup>3</sup></strong>',
        correta: op({ t: 'pow', base: '2', exp: '8' }, '2<sup>8</sup>'),
        erradas: [op({ t: 'pow', base: '2', exp: '15' }, '2<sup>15</sup>'), op({ t: 'pow', base: '4', exp: '8' }, '4<sup>8</sup>')],
        explicacao: 'Na multiplicação de potências de mesma base, conserva-se a base e somam-se os expoentes: 2<sup>5 + 3</sup> = 2<sup>8</sup>.'
      },
      {
        missao: 'Reduza a uma só potência: <strong>5<sup>9</sup> ÷ 5<sup>4</sup></strong>',
        correta: op({ t: 'pow', base: '5', exp: '5' }, '5<sup>5</sup>'),
        erradas: [op({ t: 'pow', base: '5', exp: '13' }, '5<sup>13</sup>'), op({ t: 'pow', base: '1', exp: '5' }, '1<sup>5</sup>')],
        explicacao: 'Na divisão de potências de mesma base, conserva-se a base e subtraem-se os expoentes: 5<sup>9 − 4</sup> = 5<sup>5</sup>.'
      },
      {
        missao: 'Reduza a uma só potência: <strong>(3<sup>2</sup>)<sup>4</sup></strong>',
        correta: op({ t: 'pow', base: '3', exp: '8' }, '3<sup>8</sup>'),
        erradas: [op({ t: 'pow', base: '3', exp: '6' }, '3<sup>6</sup>'), op({ t: 'pow', base: '3', exp: '16' }, '3<sup>16</sup>')],
        explicacao: 'Na potência de potência, multiplicam-se os expoentes: (3<sup>2</sup>)<sup>4</sup> = 3<sup>2 · 4</sup> = 3<sup>8</sup>.'
      },
      {
        missao: 'Quanto vale a potência com expoente negativo <strong>2<sup>−3</sup></strong>?',
        correta: op({ t: 'frac', num: '1', den: '8' }, fracHtml('1', '8')),
        erradas: [op({ t: 'txt', v: '−8' }, '−8'), op({ t: 'txt', v: '−6' }, '−6')],
        explicacao: '2<sup>−3</sup> = ' + fracHtml('1', '2<sup>3</sup>') + ' = ' + fracHtml('1', '8') + '. Expoente negativo inverte a base, não troca o sinal.'
      },
      {
        missao: 'Quanto vale <strong>−4<sup>2</sup></strong> (atenção: sem parênteses)?',
        correta: op({ t: 'txt', v: '−16' }, '−16'),
        erradas: [op({ t: 'txt', v: '+16' }, '+16'), op({ t: 'txt', v: '−8' }, '−8')],
        explicacao: 'Sem parênteses, o expoente 2 atua apenas sobre o 4: −(4<sup>2</sup>) = −16.'
      },
      {
        missao: 'Qual potência equivale a <strong>(10<sup>−2</sup>)<sup>3</sup></strong>?',
        correta: op({ t: 'pow', base: '10', exp: '−6' }, '10<sup>−6</sup>'),
        erradas: [op({ t: 'pow', base: '10', exp: '1' }, '10<sup>1</sup>'), op({ t: 'pow', base: '10', exp: '−8' }, '10<sup>−8</sup>')],
        explicacao: 'Multiplicando os expoentes: (−2) · 3 = −6, resultando em 10<sup>−6</sup>.'
      },
      /* --- Cap. 3: Simplificação e propriedades de radicais --- */
      {
        missao: 'Simplifique o radical <strong>' + rad('12') + '</strong>:',
        correta: op({ t: 'rad', coef: '2', v: '3' }, '2' + rad('3')),
        erradas: [op({ t: 'rad', coef: '3', v: '2' }, '3' + rad('2')), op({ t: 'rad', coef: '4', v: '3' }, '4' + rad('3'))],
        explicacao: 'Fatorando: 12 = 4 · 3 = 2<sup>2</sup> · 3, logo ' + rad('12') + ' = ' + rad('4') + ' · ' + rad('3') + ' = 2' + rad('3') + '.'
      },
      {
        missao: 'Simplifique o radical <strong>' + rad('50') + '</strong>:',
        correta: op({ t: 'rad', coef: '5', v: '2' }, '5' + rad('2')),
        erradas: [op({ t: 'rad', coef: '2', v: '5' }, '2' + rad('5')), op({ t: 'rad', coef: '25', v: '2' }, '25' + rad('2'))],
        explicacao: 'Como 50 = 25 · 2, temos ' + rad('50') + ' = ' + rad('25') + ' · ' + rad('2') + ' = 5' + rad('2') + '.'
      },
      {
        missao: 'Calcule a soma de radicais semelhantes: <strong>3' + rad('5') + ' + 4' + rad('5') + '</strong>',
        correta: op({ t: 'rad', coef: '7', v: '5' }, '7' + rad('5')),
        erradas: [op({ t: 'rad', coef: '7', v: '10' }, '7' + rad('10')), op({ t: 'rad', coef: '12', v: '5' }, '12' + rad('5'))],
        explicacao: 'Em radicais semelhantes, somam-se os coeficientes e conserva-se o radical: (3 + 4)' + rad('5') + ' = 7' + rad('5') + '.'
      },
      {
        missao: 'Calcule o produto: <strong>' + rad('2') + ' · ' + rad('8') + '</strong>',
        correta: op({ t: 'txt', v: '4' }, '4'),
        erradas: [op({ t: 'rad', v: '10' }, rad('10')), op({ t: 'txt', v: '8' }, '8')],
        explicacao: 'Pela propriedade do produto: ' + rad('2') + ' · ' + rad('8') + ' = ' + rad('16') + ' = 4.'
      },
      {
        missao: 'Calcule o quociente: <strong>' + fracHtml(rad('45'), rad('5')) + '</strong>',
        correta: op({ t: 'txt', v: '3' }, '3'),
        erradas: [op({ t: 'txt', v: '9' }, '9'), op({ t: 'rad', v: '40' }, rad('40'))],
        explicacao: 'Dividindo os radicandos sob o mesmo índice: ' + rad('45 ÷ 5') + ' = ' + rad('9') + ' = 3.'
      },
      {
        missao: 'Quanto vale <strong>(' + rad('7') + ')<sup>2</sup></strong>?',
        correta: op({ t: 'txt', v: '7' }, '7'),
        erradas: [op({ t: 'txt', v: '49' }, '49'), op({ t: 'rad', v: '14' }, rad('14'))],
        explicacao: 'Elevar a raiz quadrada de um número não negativo ao quadrado recupera o próprio radicando: (' + rad('7') + ')<sup>2</sup> = 7.'
      }
    ],

    nivel3: [
      /* --- Cap. 2: Notação científica e operações --- */
      {
        missao: 'Escreva <strong>450 000</strong> em notação científica:',
        correta: op({ t: 'sci', mant: '4,5', exp: '5' }, '4,5 · 10<sup>5</sup>'),
        erradas: [op({ t: 'sci', mant: '45', exp: '4' }, '45 · 10<sup>4</sup>'), op({ t: 'sci', mant: '4,5', exp: '4' }, '4,5 · 10<sup>4</sup>')],
        explicacao: 'A vírgula desloca 5 casas para a esquerda: 450 000 = 4,5 · 10<sup>5</sup> (mantissa entre 1 e 10).'
      },
      {
        missao: 'Escreva <strong>0,00072</strong> em notação científica:',
        correta: op({ t: 'sci', mant: '7,2', exp: '−4' }, '7,2 · 10<sup>−4</sup>'),
        erradas: [op({ t: 'sci', mant: '7,2', exp: '−3' }, '7,2 · 10<sup>−3</sup>'), op({ t: 'sci', mant: '72', exp: '−5' }, '72 · 10<sup>−5</sup>')],
        explicacao: 'A vírgula desloca 4 casas para a direita até 7,2; portanto 0,00072 = 7,2 · 10<sup>−4</sup>.'
      },
      {
        missao: 'Calcule <strong>(2 · 10<sup>4</sup>) · (3 · 10<sup>5</sup>)</strong>:',
        correta: op({ t: 'sci', mant: '6', exp: '9' }, '6 · 10<sup>9</sup>'),
        erradas: [op({ t: 'sci', mant: '6', exp: '20' }, '6 · 10<sup>20</sup>'), op({ t: 'sci', mant: '5', exp: '9' }, '5 · 10<sup>9</sup>')],
        explicacao: 'Multiplicam-se as mantissas (2 · 3 = 6) e somam-se os expoentes (4 + 5 = 9): 6 · 10<sup>9</sup>.'
      },
      {
        missao: 'Calcule <strong>(8 · 10<sup>7</sup>) ÷ (2 · 10<sup>3</sup>)</strong>:',
        correta: op({ t: 'sci', mant: '4', exp: '4' }, '4 · 10<sup>4</sup>'),
        erradas: [op({ t: 'sci', mant: '4', exp: '10' }, '4 · 10<sup>10</sup>'), op({ t: 'sci', mant: '6', exp: '4' }, '6 · 10<sup>4</sup>')],
        explicacao: 'Dividem-se as mantissas (8 ÷ 2 = 4) e subtraem-se os expoentes (7 − 3 = 4): 4 · 10<sup>4</sup>.'
      },
      {
        missao: 'Qual é o valor de <strong>(3 · 10<sup>4</sup>) + (5 · 10<sup>4</sup>)</strong>?',
        correta: op({ t: 'sci', mant: '8', exp: '4' }, '8 · 10<sup>4</sup>'),
        erradas: [op({ t: 'sci', mant: '8', exp: '8' }, '8 · 10<sup>8</sup>'), op({ t: 'sci', mant: '15', exp: '4' }, '15 · 10<sup>4</sup>')],
        explicacao: 'Com a mesma potência de 10, somam-se as mantissas e mantém-se 10<sup>4</sup>: 8 · 10<sup>4</sup>.'
      },
      {
        missao: 'Calcule <strong>(5 · 10<sup>3</sup>) · (4 · 10<sup>2</sup>)</strong> já ajustando a mantissa:',
        correta: op({ t: 'sci', mant: '2', exp: '6' }, '2 · 10<sup>6</sup>'),
        erradas: [op({ t: 'sci', mant: '20', exp: '5' }, '20 · 10<sup>5</sup>'), op({ t: 'sci', mant: '2', exp: '5' }, '2 · 10<sup>5</sup>')],
        explicacao: '5 · 4 = 20 e 10<sup>3 + 2</sup> = 10<sup>5</sup>; ajustando 20 · 10<sup>5</sup> = 2 · 10<sup>6</sup>.'
      },
      /* --- Cap. 3: Operações após simplificação, raiz de raiz e racionalização --- */
      {
        missao: 'Simplifique e some: <strong>' + rad('8') + ' + ' + rad('18') + '</strong>',
        correta: op({ t: 'rad', coef: '5', v: '2' }, '5' + rad('2')),
        erradas: [op({ t: 'rad', v: '26' }, rad('26')), op({ t: 'rad', coef: '6', v: '2' }, '6' + rad('2'))],
        explicacao: rad('8') + ' = 2' + rad('2') + ' e ' + rad('18') + ' = 3' + rad('2') + '; somando: 2' + rad('2') + ' + 3' + rad('2') + ' = 5' + rad('2') + '.'
      },
      {
        missao: 'Calcule: <strong>' + rad('27') + ' − ' + rad('12') + '</strong>',
        correta: op({ t: 'rad', v: '3' }, rad('3')),
        erradas: [op({ t: 'rad', v: '15' }, rad('15')), op({ t: 'rad', coef: '5', v: '3' }, '5' + rad('3'))],
        explicacao: rad('27') + ' = 3' + rad('3') + ' e ' + rad('12') + ' = 2' + rad('3') + '; logo 3' + rad('3') + ' − 2' + rad('3') + ' = ' + rad('3') + '.'
      },
      {
        missao: 'Reduza a um único radical: <strong>' + rad(rad('5')) + '</strong>',
        correta: op({ t: 'rad', idx: '4', v: '5' }, rad('5', '4')),
        erradas: [op({ t: 'rad', idx: '2', v: '10' }, rad('10')), op({ t: 'txt', v: '5' }, '5')],
        explicacao: 'Na raiz de raiz, multiplicam-se os índices: 2 · 2 = 4, obtendo ' + rad('5', '4') + '.'
      },
      {
        missao: 'Racionalize o denominador de <strong>' + fracHtml('1', rad('2')) + '</strong>:',
        correta: op({ t: 'frac', num: { t: 'rad', v: '2' }, den: '2' }, fracHtml(rad('2'), '2')),
        erradas: [op({ t: 'rad', v: '2' }, rad('2')), op({ t: 'frac', num: '1', den: '2' }, fracHtml('1', '2'))],
        explicacao: 'Multiplicando numerador e denominador por ' + rad('2') + ': ' + fracHtml('1 · ' + rad('2'), rad('2') + ' · ' + rad('2')) + ' = ' + fracHtml(rad('2'), '2') + '.'
      },
      {
        missao: 'Racionalize e simplifique <strong>' + fracHtml('6', rad('3')) + '</strong>:',
        correta: op({ t: 'rad', coef: '2', v: '3' }, '2' + rad('3')),
        erradas: [op({ t: 'rad', coef: '6', v: '3' }, '6' + rad('3')), op({ t: 'rad', coef: '3', v: '2' }, '3' + rad('2'))],
        explicacao: fracHtml('6' + rad('3'), '3') + ' = 2' + rad('3') + ' após simplificar 6 ÷ 3 = 2.'
      },
      {
        missao: 'Racionalize o denominador de <strong>' + fracHtml('2', rad('5') + ' − 1') + '</strong>:',
        correta: op({ t: 'frac', num: { t: 'rad', v: '5', suf: ' + 1' }, den: '2' }, fracHtml(rad('5') + ' + 1', '2')),
        erradas: [op({ t: 'frac', num: { t: 'rad', v: '5', suf: ' − 1' }, den: '2' }, fracHtml(rad('5') + ' − 1', '2')), op({ t: 'frac', num: { t: 'rad', v: '5', suf: ' + 1' }, den: '4' }, fracHtml(rad('5') + ' + 1', '4'))],
        explicacao: 'Multiplicando pelo conjugado (' + rad('5') + ' + 1): denominador vira 5 − 1 = 4, e ' + fracHtml('2(' + rad('5') + ' + 1)', '4') + ' = ' + fracHtml(rad('5') + ' + 1', '2') + '.'
      }
    ]
  };

  var historico = { nivel1: [], nivel2: [], nivel3: [] };

  function embaralhar(arr) {
    var c = arr.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = c[i]; c[i] = c[j]; c[j] = tmp;
    }
    return c;
  }

  function sortearSemRepetir(chave, total, qtd) {
    var usados = historico[chave] || [];
    var disp = [];
    for (var i = 0; i < total; i++) {
      if (usados.indexOf(i) === -1) disp.push(i);
    }
    var esc = [];
    if (disp.length >= qtd) {
      esc = embaralhar(disp).slice(0, qtd);
      historico[chave] = usados.concat(esc);
    } else {
      esc = embaralhar(disp);
      var faltam = qtd - esc.length;
      var novo = [];
      for (var k = 0; k < total; k++) {
        if (esc.indexOf(k) === -1) novo.push(k);
      }
      var extras = embaralhar(novo).slice(0, faltam);
      esc = esc.concat(extras);
      historico[chave] = extras.slice();
    }
    return esc;
  }

  function montarPartida() {
    var n1 = sortearSemRepetir('nivel1', BANCO_PORTAIS.nivel1.length, 3);
    var n2 = sortearSemRepetir('nivel2', BANCO_PORTAIS.nivel2.length, 3);
    var n3 = sortearSemRepetir('nivel3', BANCO_PORTAIS.nivel3.length, 2);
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
  function medirRadCanvas(ctx, expr, fontSize) {
    var fs = fontSize || 16;
    ctx.font = '800 ' + fs + 'px -apple-system, BlinkMacSystemFont, sans-serif';
    var wCoef = expr.coef ? ctx.measureText(expr.coef).width + 2 : 0;
    var wIdx = expr.idx ? 5 : 0;
    var wRad = ctx.measureText(expr.v).width;
    var wSuf = expr.suf ? ctx.measureText(expr.suf).width : 0;
    return {
      wCoef: wCoef,
      wIdx: wIdx,
      wRad: wRad,
      wSuf: wSuf,
      hookW: fs * 0.82,
      padR: 5,
      totalW: wCoef + wIdx + fs * 0.82 + wRad + 5 + wSuf
    };
  }

  function desenharRadCanvas(ctx, expr, cx, cy, fontSize) {
    var fs = fontSize || 16;
    var m = medirRadCanvas(ctx, expr, fs);
    var xCur = cx - m.totalW / 2;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    if (expr.coef) {
      ctx.font = '800 ' + fs + 'px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(expr.coef, xCur, cy + 1);
      xCur += m.wCoef;
    }

    if (expr.idx) {
      ctx.font = '800 ' + Math.round(fs * 0.62) + 'px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(expr.idx, xCur, cy - fs * 0.42);
      xCur += m.wIdx;
    }

    var topY = cy - fs * 0.66;
    var botY = cy + fs * 0.52;
    ctx.lineWidth = fs >= 15 ? 2 : 1.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(xCur, cy + 1);
    ctx.lineTo(xCur + m.hookW * 0.28, cy + 1);
    ctx.lineTo(xCur + m.hookW * 0.58, botY);
    ctx.lineTo(xCur + m.hookW, topY);
    ctx.lineTo(xCur + m.hookW + m.wRad + m.padR, topY);
    ctx.stroke();

    ctx.font = '800 ' + fs + 'px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(expr.v, xCur + m.hookW + 2, cy + 1);

    if (expr.suf) {
      ctx.fillText(expr.suf, xCur + m.hookW + m.wRad + m.padR, cy + 1);
    }
    return m.totalW;
  }

  function desenharExprCanvas(ctx, expr, cx, cy) {
    ctx.save();
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#f8fafc';

    if (!expr || expr.t === 'txt') {
      var txt = expr ? expr.v : '';
      var fsTxt = txt.length > 12 ? 12.5 : 15;
      ctx.font = '800 ' + fsTxt + 'px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, cx, cy);
      ctx.restore();
      return;
    }

    if (expr.t === 'rad') {
      desenharRadCanvas(ctx, expr, cx, cy, 16);
      ctx.restore();
      return;
    }

    if (expr.t === 'frac') {
      var fsF = 13.5;
      var wNum = typeof expr.num === 'object'
        ? medirRadCanvas(ctx, expr.num, fsF).totalW
        : (ctx.font = '800 ' + fsF + 'px -apple-system, BlinkMacSystemFont, sans-serif', ctx.measureText(expr.num).width);
      var wDen = typeof expr.den === 'object'
        ? medirRadCanvas(ctx, expr.den, fsF).totalW
        : (ctx.font = '800 ' + fsF + 'px -apple-system, BlinkMacSystemFont, sans-serif', ctx.measureText(expr.den).width);
      var barW = Math.max(wNum, wDen) + 12;

      if (typeof expr.num === 'object') {
        desenharRadCanvas(ctx, expr.num, cx, cy - 11, fsF);
      } else {
        ctx.font = '800 ' + fsF + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(expr.num, cx, cy - 10);
      }

      if (typeof expr.den === 'object') {
        desenharRadCanvas(ctx, expr.den, cx, cy + 12, fsF);
      } else {
        ctx.font = '800 ' + fsF + 'px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(expr.den, cx, cy + 11);
      }

      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - barW / 2, cy + 1);
      ctx.lineTo(cx + barW / 2, cy + 1);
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

  function iniciarJogo() {
    var canvas = document.getElementById('canvas-corrida-portais');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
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
      velPortal: 1,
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
        if (elMissao) elMissao.innerHTML = 'Clique em <strong>Iniciar Corrida</strong> para começar o desafio do Grupo 2.';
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
          '<h3 class="fase-titulo" style="font-size:1.25rem; margin:0;">Corrida de Portais • Grupo 2</h3>' +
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
          (function () {
            var stC = (window.CMAT_PERFIL && window.CMAT_PERFIL.obterStatusConsecutivas)
              ? window.CMAT_PERFIL.obterStatusConsecutivas('jogo-grupo-02')
              : { jogadas: 1, limite: 3, bloqueado: false, minutosRestantes: 0 };
            var minRest = stC.minutosRestantes || 30;
            var msgC = state.modoTreino
              ? '<div style="font-size:0.84rem; color:#fde047; font-weight:700;">Modo Treino Livre! Esta rodada não alterou estrelas nem ranking — volta a valer em ~' + minRest + ' min.</div>'
              : (stC.bloqueado
                  ? '<div style="font-size:0.84rem; color:#fde047; font-weight:700;">Você completou 3 rodadas valendo! As próximas entram em Modo Treino Livre (volta a valer em ~' + minRest + ' min).</div>'
                  : '');
            var btnN = '<button id="btn-jogo-novamente" type="button" class="btn-arena ciano" style="width:auto; padding:0.68rem 1.25rem;">' + (stC.bloqueado ? 'Treinar em Modo Livre!' : 'Nova Rodada!') + '</button>';
            return msgC +
              '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem; margin-top:0.25rem;">' +
                btnN +
                '<a href="revisao-cap-03.html" class="btn-arena esmeralda" style="width:auto; padding:0.68rem 1.1rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
              '</div>';
          })();
        var btnNov = byId('btn-jogo-novamente');
        if (btnNov) btnNov.addEventListener('click', comecarPartida);
      }
    }

    function comecarPartida() {
      state.modoTreino = !!(window.CMAT_PERFIL && window.CMAT_PERFIL.obterStatusConsecutivas && window.CMAT_PERFIL.obterStatusConsecutivas('jogo-grupo-02').bloqueado);
      state.partida = montarPartida();
      state.portalIdx = 0;
      state.faixaAlvo = 1;
      state.avatarY = FAIXA_YS[1];
      state.portalX = W + 70;
      state.velPortal = indiceVel();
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
      state.portalX = X_SURGIMENTO;
      state.velPortal = indiceVel();
      state.fase = 'jogando';
      atualizarHud();
      atualizarOverlay();
    }

    function finalizarPartida() {
      state.fase = 'fim';
      var res = { estrelas: 0, desbloqueios: [] };
      if (state.modoTreino) {
        var totT = state.partida.length;
        if (totT > 0) {
          if (state.acertos >= totT) res.estrelas = 3;
          else if (state.acertos >= Math.ceil(totT * 0.75)) res.estrelas = 2;
          else if (state.acertos >= Math.ceil(totT * 0.5)) res.estrelas = 1;
        }
      } else {
        res = window.CMAT_PERFIL
          ? window.CMAT_PERFIL.registrarPontuacao('jogo-grupo-02', {
              acertos: state.acertos,
              total: state.partida.length,
              pontos: state.pontos
            })
          : { estrelas: 0, desbloqueios: [] };
        if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.registrarPartidaConsecutiva === 'function') {
          window.CMAT_PERFIL.registrarPartidaConsecutiva('jogo-grupo-02');
        }
      }
      state.feedbackInfo = res;
      if (window.CMAT_PERFIL) {
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', 'jogo-grupo-02', {
          titulo: 'Corrida de Portais (Grupo 2)',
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
        var iv = typeof state.velPortal === 'number' ? state.velPortal : indiceVel();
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
          var pw = 148;
          var ph = 58;
          var px = state.portalX - pw / 2;
          var selecionada = idx === state.faixaAlvo;

          ctx.fillStyle = selecionada ? 'rgba(34, 211, 238, 0.22)' : 'rgba(15, 23, 42, 0.92)';
          ctx.strokeStyle = selecionada ? '#22d3ee' : '#475569';
          ctx.lineWidth = selecionada ? 3 : 1.8;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(px, py - ph / 2, pw, ph, 12);
          else ctx.rect(px, py - ph / 2, pw, ph);
          ctx.fill();
          ctx.stroke();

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
      if (state.fase !== 'jogando') return;
      var rect = canvas.getBoundingClientRect();
      var yRel = ((ev.clientY - rect.top) / (rect.height || H)) * H;
      if (yRel < 146) escolherFaixa(0);
      else if (yRel < 254) escolherFaixa(1);
      else escolherFaixa(2);
    });

    function sincronizarBtnPausa() {
      var bp = byId('btn-jogo-pausa');
      if (bp) bp.textContent = state.fase === 'pausado' ? 'Retomar' : 'Pausar';
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === ' ' && (state.fase === 'jogando' || state.fase === 'pausado')) {
        ev.preventDefault();
        state.fase = state.fase === 'jogando' ? 'pausado' : 'jogando';
        sincronizarBtnPausa();
        atualizarOverlay();
        return;
      }
      if (state.fase !== 'jogando') return;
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
        sincronizarBtnPausa();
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
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', 'jogo-grupo-02', {
          titulo: 'Corrida de Portais (Grupo 2)',
          tema: 'escuro'
        });
      }
    });

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', 'jogo-grupo-02', {
        titulo: 'Corrida de Portais (Grupo 2)',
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

  window.CMAT_JOGO_GRUPO02 = {
    BANCO_PORTAIS: BANCO_PORTAIS,
    VELOCIDADES: VELOCIDADES,
    ROTULOS_VEL: ROTULOS_VEL,
    MULT_VEL: MULT_VEL,
    montarPartida: montarPartida,
    desenharExprCanvas: desenharExprCanvas
  };
})();
