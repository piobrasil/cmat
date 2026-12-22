/* =========================================================================
   CMAT — Desafios Universais do Livro 4 • Grupo 4 (6 Novos Laboratórios × 27q = 162q)
   Módulos 59, 60–61, 62, 65–66, 67–68, 71–72
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var CONFIGS = {
    'l4-painel-rac': {
      idAtividade: 'lab-mod-59-racionalizacao-conjugado',
      titulo: 'Desafio: Racionalização com Produto Notável',
      tituloTop5: 'Desafio Racionalização Conjugado (Mód. 59)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é o <strong>fator conjugado</strong> de <strong>' + r('5') + ' − ' + r('2') + '</strong>?', opcoes: [r('5') + ' + ' + r('2'), r('5') + ' − ' + r('2'), r('2') + ' − ' + r('5'), '5 + 2'], correta: 0, explicacao: 'Troca-se o sinal entre os dois termos para gerar (a−b)(a+b) = a² − b².' },
          { enunciado: 'Quanto vale o produto <strong>(' + r('7') + ' − ' + r('3') + ')(' + r('7') + ' + ' + r('3') + ')</strong>?', opcoes: ['4', '10', '2' + r('21'), '40'], correta: 0, explicacao: '(√7)² − (√3)² = 7 − 3 = 4.' },
          { enunciado: 'Racionalize <strong>' + fr('1', r('3') + ' − 1') + '</strong>:', opcoes: [fr(r('3') + ' + 1', '2'), r('3') + ' + 1', fr(r('3') + ' − 1', '2'), fr(r('3') + ' + 1', '4')], correta: 0, explicacao: 'Denominador: 3 − 1 = 2.' },
          { enunciado: 'Qual produto notável fundamenta a racionalização com dois termos no denominador?', opcoes: ['Produto da soma pela diferença', 'Cubo da soma', 'Quadrado de três termos', 'Agrupamento'], correta: 0, explicacao: '(a + b)(a − b) = a² − b² elimina ambas as raízes quadradas.' },
          { enunciado: 'Quanto vale <strong>(' + r('5') + ' + 2)(' + r('5') + ' − 2)</strong>?', opcoes: ['1', '9', '3', '21'], correta: 0, explicacao: '5 − 4 = 1.' },
          { enunciado: 'Ao racionalizar <strong>' + fr('6', r('5') + ' − ' + r('2')) + '</strong>, obtemos:', opcoes: ['2(' + r('5') + ' + ' + r('2') + ')', '3(' + r('5') + ' + ' + r('2') + ')', r('5') + ' + ' + r('2'), '6(' + r('5') + ' − ' + r('2') + ')'], correta: 0, explicacao: 'Denominador = 5 − 2 = 3 ⇒ 6/3 = 2.' },
          { enunciado: 'Qual é o fator conjugado de <strong>3 + ' + r('2') + '</strong>?', opcoes: ['3 − ' + r('2'), '3 + ' + r('2'), '−3 − ' + r('2'), r('3') + ' − 2'], correta: 0, explicacao: 'O conjugado de a + b é a − b.' },
          { enunciado: 'Quanto vale <strong>(2' + r('3') + ' + 1)(2' + r('3') + ' − 1)</strong>?', opcoes: ['11', '13', '5', '7'], correta: 0, explicacao: '4·3 − 1 = 12 − 1 = 11.' },
          { enunciado: 'Racionalize <strong>' + fr('4', r('6') + ' + ' + r('2')) + '</strong>:', opcoes: [r('6') + ' − ' + r('2'), '4(' + r('6') + ' − ' + r('2') + ')', r('6') + ' + ' + r('2'), fr(r('6') + ' − ' + r('2'), '2')], correta: 0, explicacao: 'Denominador = 6 − 2 = 4, cancelando com o 4 do numerador.' }
        ],
        nivel2: [
          { enunciado: 'Racionalizando <strong>' + fr('2', r('7') + ' − ' + r('5')) + '</strong> obtemos:', opcoes: [r('7') + ' + ' + r('5'), r('7') + ' − ' + r('5'), '2(' + r('7') + ' + ' + r('5') + ')', fr(r('7') + ' + ' + r('5'), '2')], correta: 0, explicacao: 'Denominador = 7 − 5 = 2 ⇒ cancela com o numerador.' },
          { enunciado: 'Racionalize <strong>' + fr('14', '3 + ' + r('2')) + '</strong>:', opcoes: ['2(3 − ' + r('2') + ')', '2(3 + ' + r('2') + ')', '3 − ' + r('2'), '7(3 − ' + r('2') + ')'], correta: 0, explicacao: 'Denominador = 9 − 2 = 7 ⇒ 14/7 = 2.' },
          { enunciado: 'Qual é o valor simplificado de <strong>' + fr('1', r('2') + ' + 1') + ' + ' + fr('1', r('3') + ' + ' + r('2')) + '</strong>?', opcoes: [r('3') + ' − 1', r('3') + ' + 1', '2' + r('2'), '1'], correta: 0, explicacao: '(√2 − 1) + (√3 − √2) = √3 − 1 (soma telescópica!).' },
          { enunciado: 'Racionalizando <strong>' + fr('1', r('5') + ' − 2') + '</strong> obtemos:', opcoes: [r('5') + ' + 2', r('5') + ' − 2', fr(r('5') + ' + 2', '3'), '2 − ' + r('5')], correta: 0, explicacao: 'Denominador = 5 − 4 = 1.' },
          { enunciado: 'Simplifique <strong>' + fr('10', '2' + r('3') + ' − ' + r('2')) + '</strong>:', opcoes: ['2' + r('3') + ' + ' + r('2'), '2' + r('3') + ' − ' + r('2'), '5(2' + r('3') + ' + ' + r('2') + ')', r('3') + ' + ' + r('2')], correta: 0, explicacao: 'Denominador = 12 − 2 = 10 ⇒ cancela com 10.' },
          { enunciado: 'Qual é o inverso de <strong>' + r('10') + ' − 3</strong>?', opcoes: [r('10') + ' + 3', r('10') + ' − 3', '3 − ' + r('10'), '1'], correta: 0, explicacao: '(√10 − 3)(√10 + 3) = 10 − 9 = 1.' },
          { enunciado: 'Racionalize <strong>' + fr('3', r('10') + ' − ' + r('7')) + '</strong>:', opcoes: [r('10') + ' + ' + r('7'), r('10') + ' − ' + r('7'), '3(' + r('10') + ' + ' + r('7') + ')', r('17')], correta: 0, explicacao: '10 − 7 = 3, cancelando com 3.' },
          { enunciado: 'Racionalize <strong>' + fr(r('3'), r('3') + ' − 1') + '</strong>:', opcoes: [fr('3 + ' + r('3'), '2'), '3 + ' + r('3'), fr('3 − ' + r('3'), '2'), r('3') + ' + 1'], correta: 0, explicacao: '√3(√3 + 1)/(3 − 1) = (3 + √3)/2.' },
          { enunciado: 'Quanto vale <strong>' + fr(r('2'), r('2') + ' + 1') + '</strong>?', opcoes: ['2 − ' + r('2'), '2 + ' + r('2'), r('2') + ' − 1', '1'], correta: 0, explicacao: '√2(√2 − 1)/(2 − 1) = 2 − √2.' }
        ],
        nivel3: [
          { enunciado: 'Calcule a soma telescópica <strong>1/(√1+√2) + 1/(√2+√3) + … + 1/(√99+√100)</strong>:', opcoes: ['9', '10', '99', '11'], correta: 0, explicacao: '(√2−√1)+(√3−√2)+…+(√100−√99) = 10 − 1 = 9.' },
          { enunciado: 'Se <strong>x = ' + r('3') + ' + ' + r('2') + '</strong>, quanto vale <strong>x + 1/x</strong>?', opcoes: ['2' + r('3'), '2' + r('2'), '2', '5'], correta: 0, explicacao: '1/x = √3 − √2 ⇒ x + 1/x = 2√3.' },
          { enunciado: 'Racionalizando <strong>' + fr(r('5') + ' + ' + r('3'), r('5') + ' − ' + r('3')) + '</strong> obtemos:', opcoes: ['4 + ' + r('15'), '8 + ' + r('15'), '4 − ' + r('15'), '2 + ' + r('15')], correta: 0, explicacao: '(5 + 2√15 + 3)/(5 − 3) = (8 + 2√15)/2 = 4 + √15.' },
          { enunciado: 'Quanto vale <strong>' + fr(r('2') + ' − 1', r('2') + ' + 1') + '</strong>?', opcoes: ['3 − 2' + r('2'), '3 + 2' + r('2'), '1 − ' + r('2'), '2 − ' + r('2')], correta: 0, explicacao: '(√2 − 1)² / 1 = 3 − 2√2.' },
          { enunciado: 'Se <strong>a = 1/(2 − √3)</strong> e <strong>b = 1/(2 + √3)</strong>, quanto vale <strong>a + b</strong>?', opcoes: ['4', '2' + r('3'), '2', '1'], correta: 0, explicacao: 'a = 2+√3 e b = 2−√3 ⇒ a + b = 4.' },
          { enunciado: 'No item anterior, quanto vale <strong>a² + b²</strong>?', opcoes: ['14', '16', '12', '8'], correta: 0, explicacao: '(a+b)² − 2ab = 16 − 2(1) = 14.' },
          { enunciado: 'Simplificando <strong>1/(3−√8) − 1/(√8−√7) + 1/(√7−√6)</strong> obtemos:', opcoes: ['3 + ' + r('6'), '3 − ' + r('6'), '2' + r('8'), '1'], correta: 0, explicacao: '(3+√8) − (√8+√7) + (√7+√6) = 3 + √6.' },
          { enunciado: 'Para racionalizar <strong>' + fr('1', 'a√b + c√d') + '</strong> multiplicamos numerador e denominador por:', opcoes: ['a√b − c√d', 'a√b + c√d', '√b − √d', 'a − c'], correta: 0, explicacao: 'Conjugado completo preserva a diferença de quadrados.' },
          { enunciado: 'Qual é o valor de <strong>' + fr('2', r('3') + ' − 1') + ' − ' + fr('2', r('3') + ' + 1') + '</strong>?', opcoes: ['2', '2' + r('3'), '0', '4'], correta: 0, explicacao: '(√3 + 1) − (√3 − 1) = 2.' }
        ]
      }
    },

    'l4-painel-cub': {
      idAtividade: 'lab-mod-60-61-cubo-soma-diferenca',
      titulo: 'Desafio: Cubo da Soma e da Diferença',
      tituloTop5: 'Desafio Cubo da Soma/Diferença (Mód. 60–61)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a expansão correta de <strong>(a + b)³</strong>?', opcoes: ['a³ + 3a²b + 3ab² + b³', 'a³ + b³', 'a³ + 2a²b + b³', 'a³ + 3ab + b³'], correta: 0, explicacao: 'Coeficientes do Triângulo de Pascal: 1, 3, 3, 1.' },
          { enunciado: 'Qual é a expansão correta de <strong>(a − b)³</strong>?', opcoes: ['a³ − 3a²b + 3ab² − b³', 'a³ − b³', 'a³ − 3a²b − 3ab² − b³', 'a³ + 3a²b − 3ab² − b³'], correta: 0, explicacao: 'Os sinais alternam: +, −, +, −.' },
          { enunciado: 'Na decomposição 3D de (a + b)³, quantas peças ao todo são formadas?', opcoes: ['8 peças', '4 peças', '6 peças', '9 peças'], correta: 0, explicacao: '2 × 2 × 2 = 8 blocos (1a³ + 3a²b + 3ab² + 1b³).' },
          { enunciado: 'Expanda <strong>(x + 1)³</strong>:', opcoes: ['x³ + 3x² + 3x + 1', 'x³ + 1', 'x³ + 3x + 1', 'x³ + x² + x + 1'], correta: 0, explicacao: 'a = x, b = 1 ⇒ x³ + 3x² + 3x + 1.' },
          { enunciado: 'Expanda <strong>(x − 1)³</strong>:', opcoes: ['x³ − 3x² + 3x − 1', 'x³ − 1', 'x³ − 3x² − 3x − 1', 'x³ + 3x² + 3x − 1'], correta: 0, explicacao: 'a = x, b = 1 ⇒ x³ − 3x² + 3x − 1.' },
          { enunciado: 'O termo independente de <strong>(x + 2)³</strong> é:', opcoes: ['8', '6', '4', '2'], correta: 0, explicacao: 'b³ = 2³ = 8.' },
          { enunciado: 'O coeficiente de <strong>x²</strong> em <strong>(x + 2)³</strong> é:', opcoes: ['6', '3', '12', '4'], correta: 0, explicacao: '3 · x² · 2 = 6x².' },
          { enunciado: 'O coeficiente de <strong>x</strong> em <strong>(x + 2)³</strong> é:', opcoes: ['12', '6', '8', '4'], correta: 0, explicacao: '3 · x · 2² = 12x.' },
          { enunciado: 'Quanto vale <strong>(a + b)³ − (a³ + b³)</strong>?', opcoes: ['3a²b + 3ab² = 3ab(a + b)', '0', '6ab', 'a² + b²'], correta: 0, explicacao: 'Sobram apenas os 6 paralelepípedos mistos.' }
        ],
        nivel2: [
          { enunciado: 'Desenvolva <strong>(2x + 1)³</strong>:', opcoes: ['8x³ + 12x² + 6x + 1', '2x³ + 6x² + 6x + 1', '8x³ + 6x² + 3x + 1', '8x³ + 1'], correta: 0, explicacao: '(2x)³ + 3(4x²)(1) + 3(2x)(1) + 1 = 8x³ + 12x² + 6x + 1.' },
          { enunciado: 'Desenvolva <strong>(x − 3)³</strong>:', opcoes: ['x³ − 9x² + 27x − 27', 'x³ − 3x² + 9x − 27', 'x³ − 27', 'x³ − 9x² − 27x − 27'], correta: 0, explicacao: '3·3 = 9; 3·9 = 27; 3³ = 27.' },
          { enunciado: 'Qual expressão fatorada equivale a <strong>x³ + 6x² + 12x + 8</strong>?', opcoes: ['(x + 2)³', '(x − 2)³', '(x + 4)³', '(2x + 1)³'], correta: 0, explicacao: 'Raízes cúbicas x e 2 com sinais positivos.' },
          { enunciado: 'Qual expressão fatorada equivale a <strong>8x³ − 12x² + 6x − 1</strong>?', opcoes: ['(2x − 1)³', '(2x + 1)³', '(x − 1)³', '(4x − 1)³'], correta: 0, explicacao: 'Cubo perfeito com a = 2x e b = 1.' },
          { enunciado: 'Calcule <strong>11³</strong> mentalmente usando (10 + 1)³:', opcoes: ['1.331', '1.211', '1.321', '1.111'], correta: 0, explicacao: '1000 + 300 + 30 + 1 = 1.331.' },
          { enunciado: 'Calcule <strong>9³</strong> usando (10 − 1)³:', opcoes: ['729', '719', '819', '749'], correta: 0, explicacao: '1000 − 300 + 30 − 1 = 729.' },
          { enunciado: 'Simplifique <strong>(x + 1)³ − (x − 1)³</strong>:', opcoes: ['6x² + 2', '2x³ + 6x', '6x²', '2'], correta: 0, explicacao: 'Os termos x³ e 3x cancelam; sobram 2(3x² + 1) = 6x² + 2.' },
          { enunciado: 'Se <strong>a + b = 5</strong> e <strong>ab = 6</strong>, quanto vale <strong>a³ + b³</strong>?', opcoes: ['35', '125', '65', '45'], correta: 0, explicacao: 'a³+b³ = (a+b)³ − 3ab(a+b) = 125 − 3·6·5 = 35.' },
          { enunciado: 'Se <strong>a − b = 4</strong> e <strong>ab = 3</strong>, quanto vale <strong>a³ − b³</strong>?', opcoes: ['100', '64', '28', '84'], correta: 0, explicacao: '(a−b)³ + 3ab(a−b) = 64 + 3·3·4 = 100.' }
        ],
        nivel3: [
          { enunciado: 'Se <strong>x + 1/x = 3</strong>, quanto vale <strong>x³ + 1/x³</strong>?', opcoes: ['18', '27', '24', '21'], correta: 0, explicacao: '3³ − 3·3 = 27 − 9 = 18.' },
          { enunciado: 'Se <strong>x − 1/x = 2</strong>, quanto vale <strong>x³ − 1/x³</strong>?', opcoes: ['14', '8', '10', '12'], correta: 0, explicacao: '2³ + 3·2 = 8 + 6 = 14.' },
          { enunciado: 'Um cubo de aresta <strong>a</strong> tem sua aresta aumentada em <strong>b</strong>. O aumento exato de volume é:', opcoes: ['3a²b + 3ab² + b³', 'b³', '3a²b', '3ab² + b³'], correta: 0, explicacao: '(a+b)³ − a³ = 3a²b + 3ab² + b³.' },
          { enunciado: 'Calcule <strong>101³</strong> usando (100 + 1)³:', opcoes: ['1.030.301', '1.003.001', '1.030.001', '1.300.301'], correta: 0, explicacao: '10⁶ + 3·10⁴ + 3·10² + 1.' },
          { enunciado: 'Calcule <strong>99³</strong> usando (100 − 1)³:', opcoes: ['970.299', '970.301', '980.299', '997.001'], correta: 0, explicacao: '10⁶ − 3·10⁴ + 3·10² − 1 = 970.299.' },
          { enunciado: 'Se <strong>x³ + 3x² + 3x + 1 = 64</strong>, qual é o valor real de <strong>x</strong>?', opcoes: ['3', '4', '2', '5'], correta: 0, explicacao: '(x + 1)³ = 64 ⇒ x + 1 = 4 ⇒ x = 3.' },
          { enunciado: 'A expressão <strong>(a + b)³ + (a − b)³</strong> equivale a:', opcoes: ['2a³ + 6ab²', '2b³ + 6a²b', '2a³', '6ab²'], correta: 0, explicacao: 'Os termos ímpares em b se anulam.' },
          { enunciado: 'Qual é o coeficiente de <strong>x²y</strong> em <strong>(2x + 3y)³</strong>?', opcoes: ['36', '18', '12', '54'], correta: 0, explicacao: '3·(2x)²·(3y) = 3·4·3·x²y = 36x²y.' },
          { enunciado: 'Se a + b + c = 0, sabe-se que a³ + b³ + c³ = 3abc. Para (2)³ + (3)³ + (−5)³, o resultado é:', opcoes: ['−90', '+90', '0', '−30'], correta: 0, explicacao: '3 · 2 · 3 · (−5) = −90.' }
        ]
      }
    },

    'l4-painel-q3': {
      idAtividade: 'lab-mod-62-quadrado-tres-termos',
      titulo: 'Desafio: Quadrado da Soma de Três Termos',
      tituloTop5: 'Desafio Quadrado de 3 Termos (Mód. 62)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a expansão de <strong>(a + b + c)²</strong>?', opcoes: ['a² + b² + c² + 2ab + 2ac + 2bc', 'a² + b² + c²', 'a² + b² + c² + ab + ac + bc', 'a² + b² + c² + 3abc'], correta: 0, explicacao: '3 quadrados da diagonal + 3 pares duplos.' },
          { enunciado: 'Na grade geométrica de (a + b + c)², quantas regiões retangulares existem ao todo?', opcoes: ['9 regiões', '6 regiões', '4 regiões', '8 regiões'], correta: 0, explicacao: '3 × 3 = 9 blocos.' },
          { enunciado: 'Quantos termos aparecem na expansão de (x + y + z)²?', opcoes: ['6 termos', '3 termos', '9 termos', '5 termos'], correta: 0, explicacao: 'Os 3 pares semelhantes agrupam-se em 2xy, 2xz e 2yz.' },
          { enunciado: 'Se <strong>a² + b² + c² = 14</strong> e <strong>ab + ac + bc = 11</strong>, quanto vale <strong>(a + b + c)²</strong>?', opcoes: ['36', '25', '49', '16'], correta: 0, explicacao: '14 + 2·11 = 14 + 22 = 36.' },
          { enunciado: 'O termo independente de <strong>(x + y + 3)²</strong> é:', opcoes: ['9', '6', '3', '18'], correta: 0, explicacao: '3² = 9.' },
          { enunciado: 'Em <strong>(x + y − z)²</strong>, qual é o sinal do termo <strong>z²</strong>?', opcoes: ['Positivo (+z²)', 'Negativo (−z²)', 'Zero', 'Depende de x'], correta: 0, explicacao: '(−z)² = +z² sempre.' },
          { enunciado: 'Em <strong>(x + y − z)²</strong>, qual é o termo duplo envolvendo x e z?', opcoes: ['−2xz', '+2xz', '−xz', '+xz'], correta: 0, explicacao: '2 · x · (−z) = −2xz.' },
          { enunciado: 'Se <strong>a + b + c = 10</strong> e <strong>a² + b² + c² = 40</strong>, quanto vale <strong>2(ab + ac + bc)</strong>?', opcoes: ['60', '30', '140', '80'], correta: 0, explicacao: '100 − 40 = 60.' },
          { enunciado: 'No exemplo anterior, quanto vale <strong>ab + ac + bc</strong>?', opcoes: ['30', '60', '20', '15'], correta: 0, explicacao: '60 / 2 = 30.' }
        ],
        nivel2: [
          { enunciado: 'Desenvolva <strong>(x + y + 1)²</strong>:', opcoes: ['x² + y² + 1 + 2xy + 2x + 2y', 'x² + y² + 1', 'x² + y² + 1 + xy + x + y', 'x² + y² + 2xy + 1'], correta: 0, explicacao: 'Basta aplicar a fórmula com c = 1.' },
          { enunciado: 'Se <strong>a + b + c = 0</strong> e <strong>ab + ac + bc = −7</strong>, quanto vale <strong>a² + b² + c²</strong>?', opcoes: ['14', '7', '−14', '0'], correta: 0, explicacao: '0 = a²+b²+c² + 2(−7) ⇒ a²+b²+c² = 14.' },
          { enunciado: 'Em <strong>(2x − y + 3)²</strong>, qual é o coeficiente de <strong>xy</strong>?', opcoes: ['−4', '+4', '−2', '−12'], correta: 0, explicacao: '2·(2x)·(−y) = −4xy.' },
          { enunciado: 'Em <strong>(x − 2y − 3z)²</strong>, o termo <strong>yz</strong> vale:', opcoes: ['+12yz', '−12yz', '+6yz', '−6yz'], correta: 0, explicacao: '2·(−2y)·(−3z) = +12yz.' },
          { enunciado: 'Se <strong>a + b + c = 7</strong> e <strong>ab + ac + bc = 12</strong>, quanto vale <strong>a² + b² + c²</strong>?', opcoes: ['25', '37', '49', '19'], correta: 0, explicacao: '49 − 24 = 25.' },
          { enunciado: 'Se a² + b² + c² = 20 e ab + ac + bc = 8, os valores possíveis de <strong>a + b + c</strong> são:', opcoes: ['+6 ou −6', 'Apenas +6', '36', '±4'], correta: 0, explicacao: '(a+b+c)² = 20 + 16 = 36 ⇒ ±6.' },
          { enunciado: 'Fatore <strong>x² + y² + z² + 2xy − 2xz − 2yz</strong>:', opcoes: ['(x + y − z)²', '(x − y − z)²', '(x + y + z)²', '(−x + y + z)²'], correta: 0, explicacao: 'Os termos negativos contêm z ⇒ sinal negativo em z.' },
          { enunciado: 'Em um paralelepípedo de dimensões a, b, c, a soma das arestas é 4(a+b+c)=36 e a diagonal é √29. A área total 2(ab+ac+bc) é:', opcoes: ['52', '81', '29', '26'], correta: 0, explicacao: 'a+b+c=9; a²+b²+c²=29 ⇒ A_t = 81 − 29 = 52.' },
          { enunciado: 'Se <strong>(x + 2y + 3)²</strong> for avaliado em x = 1, y = 1, o resultado é:', opcoes: ['36', '18', '14', '25'], correta: 0, explicacao: '(1 + 2 + 3)² = 6² = 36.' }
        ],
        nivel3: [
          { enunciado: 'Em um bloco retangular, a soma das dimensões é <strong>12 cm</strong> e a área total é <strong>94 cm²</strong>. Quanto mede sua <strong>diagonal espacial</strong>?', opcoes: ['5' + r('2') + ' cm', '5 cm', '10 cm', '7 cm'], correta: 0, explicacao: 'd² = 12² − 94 = 144 − 94 = 50 ⇒ d = 5√2 cm.' },
          { enunciado: 'Se <strong>a + b + c = 0</strong>, então <strong>(a²+b²+c²) / (ab+ac+bc)</strong> vale:', opcoes: ['−2', '2', '−1', '1'], correta: 0, explicacao: 'a²+b²+c² = −2(ab+ac+bc).' },
          { enunciado: 'Expandindo <strong>(x² + x + 1)²</strong>, qual é o coeficiente de <strong>x²</strong>?', opcoes: ['3', '2', '1', '4'], correta: 0, explicacao: 'x² (do meio) + 2·x²·1 = 3x².' },
          { enunciado: 'Quanto vale <strong>(a+b+c)² + (a+b−c)² + (a−b+c)² + (−a+b+c)²</strong>?', opcoes: ['4(a² + b² + c²)', '2(a² + b² + c²)', 'a² + b² + c²', '0'], correta: 0, explicacao: 'Todos os termos mistos se cancelam exatamente!' },
          { enunciado: 'Se x + y + z = 6 e x² + y² + z² = 12, então x, y e z são:', opcoes: ['Todos iguais a 2', '1, 2 e 3', '0, 3 e 3', 'Impossível'], correta: 0, explicacao: '(x−y)²+(x−z)²+(y−z)² = 0 ⇒ x = y = z = 2.' },
          { enunciado: 'Calcule <strong>(10 + 2 + 1)²</strong> separando diagonal e pares:', opcoes: ['169', '149', '159', '179'], correta: 0, explicacao: '105 + 64 = 169 (= 13²).' },
          { enunciado: 'Se <strong>ab + ac + bc = 0</strong> e <strong>a + b + c = 8</strong>, quanto vale <strong>a² + b² + c²</strong>?', opcoes: ['64', '32', '16', '0'], correta: 0, explicacao: '8² − 0 = 64.' },
          { enunciado: 'Fatore <strong>4a² + b² + 9c² + 4ab + 12ac + 6bc</strong>:', opcoes: ['(2a + b + 3c)²', '(2a + b + c)²', '(a + 2b + 3c)²', '(4a + b + 9c)²'], correta: 0, explicacao: 'Raízes: 2a, b, 3c com todos os pares positivos.' },
          { enunciado: 'Em (a + b + c + d)², quantas regiões retangulares existem na grade quadrada?', opcoes: ['16 regiões', '12 regiões', '9 regiões', '10 regiões'], correta: 0, explicacao: '4 × 4 = 16 regiões.' }
        ]
      }
    },

    'l4-painel-dq': {
      idAtividade: 'lab-mod-65-66-diferenca-quadrados',
      titulo: 'Desafio: Fatoração por Diferença de Quadrados',
      tituloTop5: 'Desafio Diferença de Quadrados (Mód. 65–66)',
      banco: {
        nivel1: [
          { enunciado: 'Fatore <strong>x² − 9</strong>:', opcoes: ['(x + 3)(x − 3)', '(x − 3)²', '(x + 9)(x − 1)', '(x + 3)²'], correta: 0, explicacao: 'x² − 3² = (x + 3)(x − 3).' },
          { enunciado: 'Fatore <strong>x² − 25</strong>:', opcoes: ['(x + 5)(x − 5)', '(x − 5)²', '(x + 25)(x − 1)', '(x − 25)²'], correta: 0, explicacao: 'x² − 5² = (x + 5)(x − 5).' },
          { enunciado: 'Fatore <strong>4x² − 1</strong>:', opcoes: ['(2x + 1)(2x − 1)', '(4x + 1)(x − 1)', '(2x − 1)²', '(2x + 1)²'], correta: 0, explicacao: '(2x)² − 1² = (2x + 1)(2x − 1).' },
          { enunciado: 'A soma de dois quadrados <strong>x² + 9</strong> pode ser fatorada em ℝ?', opcoes: ['Não (é irredutível em ℝ)', 'Sim: (x + 3)(x + 3)', 'Sim: (x − 3)²', 'Sim: (x + 3)(x − 3)'], correta: 0, explicacao: 'x² + 9 ≥ 9 nunca se anula nos reais.' },
          { enunciado: 'Calcule <strong>52² − 48²</strong> mentalmente:', opcoes: ['400', '16', '200', '40'], correta: 0, explicacao: '(52+48)(52−48) = 100 · 4 = 400.' },
          { enunciado: 'Fatore <strong>a² − b²</strong>:', opcoes: ['(a + b)(a − b)', '(a − b)²', 'a(a − b)', '(a + b)²'], correta: 0, explicacao: 'Identidade fundamental da diferença de quadrados.' },
          { enunciado: 'Fatore <strong>9x² − 16y²</strong>:', opcoes: ['(3x + 4y)(3x − 4y)', '(9x + 16y)(x − y)', '(3x − 4y)²', '(3x + 4y)²'], correta: 0, explicacao: '(3x)² − (4y)².' },
          { enunciado: 'Calcule <strong>101² − 100²</strong>:', opcoes: ['201', '1', '101', '200'], correta: 0, explicacao: '(101+100)(101−100) = 201.' },
          { enunciado: 'Qual equação representa <strong>x² − 49 = 0</strong> fatorada?', opcoes: ['(x + 7)(x − 7) = 0', '(x − 7)² = 0', 'x(x − 49) = 0', '(x + 49)(x − 1) = 0'], correta: 0, explicacao: 'Raízes: x = 7 e x = −7.' }
        ],
        nivel2: [
          { enunciado: 'Fatore completamente <strong>x⁴ − 16</strong> em ℝ:', opcoes: ['(x² + 4)(x + 2)(x − 2)', '(x² − 4)²', '(x + 2)⁴', '(x² + 4)(x² − 4)'], correta: 0, explicacao: 'Fatora-se duas vezes seguidas!' },
          { enunciado: 'Simplifique a fração <strong>(x² − 9) / (x − 3)</strong> (para x ≠ 3):', opcoes: ['x + 3', 'x − 3', 'x + 9', '3'], correta: 0, explicacao: '(x+3)(x−3)/(x−3) = x + 3.' },
          { enunciado: 'Fatore completamente <strong>2x² − 50</strong>:', opcoes: ['2(x + 5)(x − 5)', '2(x − 5)²', '(2x + 10)(x − 5)', '2(x² − 25)'], correta: 0, explicacao: 'Primeiro fator comum 2, depois diferença de quadrados.' },
          { enunciado: 'Calcule <strong>(2,5)² − (1,5)²</strong>:', opcoes: ['4', '1', '2', '3'], correta: 0, explicacao: '(2,5+1,5)(2,5−1,5) = 4 · 1 = 4.' },
          { enunciado: 'Fatore <strong>1/4 − x²</strong>:', opcoes: ['(1/2 + x)(1/2 − x)', '(1/4 + x)(1/4 − x)', '(1/2 − x)²', '(1 − 2x)²'], correta: 0, explicacao: '(1/2)² − x².' },
          { enunciado: 'Fatore completamente <strong>3a³ − 12a</strong>:', opcoes: ['3a(a + 2)(a − 2)', '3a(a² − 4)', 'a(3a + 6)(a − 2)', '3(a − 2)²'], correta: 0, explicacao: '3a em evidência e depois (a² − 4).' },
          { enunciado: 'Se <strong>x² − y² = 45</strong> e <strong>x − y = 5</strong>, quanto vale <strong>x + y</strong>?', opcoes: ['9', '40', '50', '15'], correta: 0, explicacao: '45 / 5 = 9.' },
          { enunciado: 'No item anterior, quanto vale <strong>x</strong>?', opcoes: ['7', '2', '6', '5'], correta: 0, explicacao: 'x+y=9 e x−y=5 ⇒ 2x=14 ⇒ x=7.' },
          { enunciado: 'Fatore <strong>(x + 2)² − 9</strong>:', opcoes: ['(x + 5)(x − 1)', '(x + 2)(x − 7)', '(x − 1)²', '(x + 11)(x − 7)'], correta: 0, explicacao: '(x+2+3)(x+2−3) = (x+5)(x−1).' }
        ],
        nivel3: [
          { enunciado: 'Fatore completamente <strong>x⁸ − 1</strong> em ℝ:', opcoes: ['(x⁴+1)(x²+1)(x+1)(x−1)', '(x⁴−1)²', '(x²+1)⁴', '(x−1)⁸'], correta: 0, explicacao: 'Três aplicações sucessivas da diferença de quadrados.' },
          { enunciado: 'Calcule o valor de <strong>1000² − 999²</strong>:', opcoes: ['1.999', '1', '1.000', '999'], correta: 0, explicacao: '(1000+999)(1) = 1.999.' },
          { enunciado: 'Qual é o valor de <strong>(a + b)² − (a − b)²</strong>?', opcoes: ['4ab', '2ab', '2a² + 2b²', '0'], correta: 0, explicacao: '[(a+b)+(a−b)][(a+b)−(a−b)] = (2a)(2b) = 4ab.' },
          { enunciado: 'Fatore <strong>a² − b² + 2bc − c²</strong>:', opcoes: ['(a + b − c)(a − b + c)', '(a + b + c)(a − b − c)', '(a − b − c)²', '(a + b − c)²'], correta: 0, explicacao: 'a² − (b − c)² = (a+b−c)(a−b+c).' },
          { enunciado: 'Calcule o produto <strong>(1 − 1/4)(1 − 1/9)(1 − 1/16)</strong>:', opcoes: [fr('5', '8'), fr('1', '2'), fr('3', '4'), fr('7', '8')], correta: 0, explicacao: '(1/2·3/2)(2/3·4/3)(3/4·5/4) = (1/2)(5/4) = 5/8.' },
          { enunciado: 'O número <strong>2¹⁶ − 1</strong> é divisível por qual dos números abaixo?', opcoes: ['Todos: 3, 5, 17 e 257', 'Apenas 3 e 5', 'Apenas 17', 'Nenhum deles'], correta: 0, explicacao: '(2⁸+1)(2⁴+1)(2²+1)(2+1)(2−1) = 257·17·5·3·1.' },
          { enunciado: 'Se <strong>x = 19</strong> e <strong>y = 11</strong>, calcule <strong>(x² − y²) / (x − y)</strong>:', opcoes: ['30', '8', '209', '15'], correta: 0, explicacao: 'Simplifica direto para x + y = 30.' },
          { enunciado: 'Fatore <strong>x² − 4y² + 3x − 6y</strong>:', opcoes: ['(x − 2y)(x + 2y + 3)', '(x + 2y)(x − 2y + 3)', '(x − 2y)(x + 3)', '(x − 2y)²'], correta: 0, explicacao: '(x−2y)(x+2y) + 3(x−2y) = (x−2y)(x+2y+3).' },
          { enunciado: 'O valor de <strong>1² − 2² + 3² − 4² + 5² − 6²</strong> é:', opcoes: ['−21', '+21', '−15', '−36'], correta: 0, explicacao: '−3 − 7 − 11 = −21.' }
        ]
      }
    },

    'l4-painel-tqp': {
      idAtividade: 'lab-mod-67-68-trinomio-quadrado-perfeito',
      titulo: 'Desafio: Trinômio Quadrado Perfeito (TQP)',
      tituloTop5: 'Desafio TQP (Mód. 67–68)',
      banco: {
        nivel1: [
          { enunciado: 'Um trinômio <strong>a² + 2ab + b²</strong> é fatorado como:', opcoes: ['(a + b)²', '(a − b)²', '(a + b)(a − b)', 'a² + b²'], correta: 0, explicacao: 'Trinômio quadrado perfeito da soma.' },
          { enunciado: 'Qual dos trinômios abaixo é um <strong>Quadrado Perfeito (TQP)</strong>?', opcoes: ['x² + 6x + 9', 'x² + 5x + 9', 'x² + 6x − 9', 'x² + 3x + 9'], correta: 0, explicacao: '2 · x · 3 = 6x.' },
          { enunciado: 'Fatore <strong>x² − 10x + 25</strong>:', opcoes: ['(x − 5)²', '(x + 5)²', '(x − 5)(x + 5)', '(x − 25)²'], correta: 0, explicacao: '2 · x · 5 = 10x com sinal negativo.' },
          { enunciado: 'Qual deve ser o termo do meio para <strong>x² + ___ + 16</strong> ser um TQP?', opcoes: ['±8x', '±4x', '±16x', '±32x'], correta: 0, explicacao: '±2 · x · 4 = ±8x.' },
          { enunciado: 'Qual número completa <strong>x² + 12x + ___</strong> como TQP?', opcoes: ['36', '12', '24', '144'], correta: 0, explicacao: '(12/2)² = 6² = 36.' },
          { enunciado: 'Por que <strong>x² + 4x − 4</strong> NÃO é um TQP?', opcoes: ['Porque o termo −4 é negativo (não tem raiz real)', 'Porque 4 é par', 'Porque falta x³', 'Ele é um TQP'], correta: 0, explicacao: 'Os dois termos quadrados devem ser positivos.' },
          { enunciado: 'Fatore <strong>4x² + 4x + 1</strong>:', opcoes: ['(2x + 1)²', '(2x − 1)²', '(4x + 1)²', '(x + 1)²'], correta: 0, explicacao: '2 · 2x · 1 = 4x.' },
          { enunciado: 'Fatore <strong>a² − 2a + 1</strong>:', opcoes: ['(a − 1)²', '(a + 1)²', '(a − 1)(a + 1)', 'a(a − 2)'], correta: 0, explicacao: 'Quadrado perfeito com a e 1.' },
          { enunciado: 'Qual é a raiz de <strong>x² − 8x + 16 = 0</strong>?', opcoes: ['x = 4 (raiz dupla)', 'x = ±4', 'x = −4', 'x = 8'], correta: 0, explicacao: '(x − 4)² = 0 ⇒ x = 4.' }
        ],
        nivel2: [
          { enunciado: 'Fatore <strong>9x² − 24x + 16</strong>:', opcoes: ['(3x − 4)²', '(3x + 4)²', '(9x − 4)²', '(3x − 8)²'], correta: 0, explicacao: '2 · 3x · 4 = 24x.' },
          { enunciado: 'Qual valor positivo de <strong>k</strong> torna <strong>x² + kx + 49</strong> um TQP?', opcoes: ['14', '7', '24,5', '49'], correta: 0, explicacao: '2 · 1 · 7 = 14.' },
          { enunciado: 'Simplifique <strong>(x² + 6x + 9) / (x + 3)</strong> (x ≠ −3):', opcoes: ['x + 3', 'x − 3', 'x + 9', '6'], correta: 0, explicacao: '(x+3)² / (x+3) = x + 3.' },
          { enunciado: 'Fatore <strong>25a² + 30ab + 9b²</strong>:', opcoes: ['(5a + 3b)²', '(5a − 3b)²', '(25a + 9b)²', '(5a + 9b)²'], correta: 0, explicacao: '2 · 5a · 3b = 30ab.' },
          { enunciado: 'Qual termo deve ser somado a <strong>x² + 10x</strong> para completar o quadrado?', opcoes: ['25', '10', '5', '100'], correta: 0, explicacao: '(10/2)² = 25.' },
          { enunciado: 'Fatore completamente <strong>2x² − 8x + 8</strong>:', opcoes: ['2(x − 2)²', '(2x − 4)²', '2(x + 2)²', '2(x − 4)²'], correta: 0, explicacao: '2(x² − 4x + 4) = 2(x − 2)².' },
          { enunciado: 'Para <strong>4x² + 20x + c</strong> ser TQP, o valor de <strong>c</strong> é:', opcoes: ['25', '10', '5', '100'], correta: 0, explicacao: '2·(2x)·√c = 20x ⇒ √c = 5 ⇒ c = 25.' },
          { enunciado: 'Fatore <strong>x⁴ − 6x² + 9</strong>:', opcoes: ['(x² − 3)²', '(x − 3)²', '(x² + 3)²', '(x² − 9)²'], correta: 0, explicacao: 'a = x² e b = 3.' },
          { enunciado: 'Qual é o valor de <strong>57² + 2·57·43 + 43²</strong>?', opcoes: ['10.000', '1.000', '100', '5.700'], correta: 0, explicacao: '(57 + 43)² = 100² = 10.000.' }
        ],
        nivel3: [
          { enunciado: 'Complete o quadrado em <strong>x² − 6x + 11</strong> e determine seu valor mínimo:', opcoes: ['2 (em x = 3)', '11', '3', '−2'], correta: 0, explicacao: '(x − 3)² + 2 ≥ 2.' },
          { enunciado: 'Fatore completamente <strong>(x² − 2x + 1) − y²</strong>:', opcoes: ['(x − 1 + y)(x − 1 − y)', '(x − 1 − y)²', '(x + 1 + y)(x − y)', '(x − y)²'], correta: 0, explicacao: 'TQP seguido de diferença de quadrados!' },
          { enunciado: 'Se <strong>a² + 4b² = 4ab</strong> (a, b > 0), qual é a razão <strong>a / b</strong>?', opcoes: ['2', '4', '1', '0,5'], correta: 0, explicacao: '(a − 2b)² = 0 ⇒ a = 2b ⇒ a/b = 2.' },
          { enunciado: 'Quantos valores reais de x satisfazem <strong>x² + 4x + 5 = 0</strong>?', opcoes: ['Nenhum (0)', '1', '2', '4'], correta: 0, explicacao: '(x + 2)² + 1 ≥ 1 > 0.' },
          { enunciado: 'Se <strong>4x² + kx + 9</strong> é TQP, a soma dos dois valores possíveis de k é:', opcoes: ['0', '24', '−24', '12'], correta: 0, explicacao: 'k = +12 ou k = −12 ⇒ soma = 0.' },
          { enunciado: 'Fatore <strong>x²/4 + x + 1</strong>:', opcoes: ['(x/2 + 1)²', '(x/4 + 1)²', '(x + 1)²', '(x/2 − 1)²'], correta: 0, explicacao: '2·(x/2)·1 = x.' },
          { enunciado: 'Simplificando <strong>(a² − 4a + 4) / (a² − 4)</strong> (a ≠ ±2) obtemos:', opcoes: [fr('a − 2', 'a + 2'), fr('a + 2', 'a − 2'), '1', '−1'], correta: 0, explicacao: '(a−2)² / [(a−2)(a+2)] = (a−2)/(a+2).' },
          { enunciado: 'Se <strong>a² + b² + 2a − 6b + 10 = 0</strong> (reais), quanto vale <strong>a + b</strong>?', opcoes: ['2', '−2', '4', '0'], correta: 0, explicacao: '(a+1)² + (b−3)² = 0 ⇒ a = −1, b = 3 ⇒ soma = 2.' },
          { enunciado: 'Fatore <strong>x⁴ + 4</strong> usando a ideia de completar o quadrado (Identidade de Sophie Germain):', opcoes: ['(x² + 2x + 2)(x² − 2x + 2)', '(x² + 2)²', '(x² − 2)²', 'Irredutível em ℝ'], correta: 0, explicacao: '(x²+2)² − (2x)² = (x²+2x+2)(x²−2x+2).' }
        ]
      }
    },

    'l4-painel-sdc': {
      idAtividade: 'lab-mod-71-72-soma-diferenca-cubos',
      titulo: 'Desafio: Soma e Diferença de Dois Cubos',
      tituloTop5: 'Desafio Soma/Dif. de Cubos (Mód. 71–72)',
      banco: {
        nivel1: [
          { enunciado: 'Fatore <strong>a³ + b³</strong>:', opcoes: ['(a + b)(a² − ab + b²)', '(a + b)(a² + ab + b²)', '(a + b)³', '(a − b)(a² + ab + b²)'], correta: 0, explicacao: 'Regra M.O.P.: Mesmo (+), Oposto (−), Sempre Positivo (+).' },
          { enunciado: 'Fatore <strong>a³ − b³</strong>:', opcoes: ['(a − b)(a² + ab + b²)', '(a − b)(a² − ab + b²)', '(a − b)³', '(a + b)(a² − ab + b²)'], correta: 0, explicacao: 'Regra M.O.P.: Mesmo (−), Oposto (+), Sempre Positivo (+).' },
          { enunciado: 'Fatore <strong>x³ + 8</strong>:', opcoes: ['(x + 2)(x² − 2x + 4)', '(x + 2)(x² + 2x + 4)', '(x + 2)³', '(x − 2)(x² + 2x + 4)'], correta: 0, explicacao: 'x³ + 2³.' },
          { enunciado: 'Fatore <strong>x³ − 1</strong>:', opcoes: ['(x − 1)(x² + x + 1)', '(x − 1)(x² − x + 1)', '(x − 1)³', '(x + 1)(x² − x + 1)'], correta: 0, explicacao: 'x³ − 1³.' },
          { enunciado: 'Na sigla mnemônica <strong>M.O.P.</strong>, os três sinais correspondem respectivamente a:', opcoes: ['Mesmo, Oposto, Positivo', 'Menos, Oposto, Par', 'Maior, Ordem, Produto', 'Mesmo, Ordem, Produto'], correta: 0, explicacao: 'Guarda os 3 sinais de a³ ± b³ sem decorar duas fórmulas separadas.' },
          { enunciado: 'Fatore <strong>x³ − 27</strong>:', opcoes: ['(x − 3)(x² + 3x + 9)', '(x − 3)(x² − 3x + 9)', '(x + 3)(x² − 3x + 9)', '(x − 3)³'], correta: 0, explicacao: 'x³ − 3³.' },
          { enunciado: 'Fatore <strong>x³ + 1</strong>:', opcoes: ['(x + 1)(x² − x + 1)', '(x + 1)(x² + x + 1)', '(x − 1)(x² + x + 1)', '(x + 1)²'], correta: 0, explicacao: 'x³ + 1³.' },
          { enunciado: 'Na decomposição 3D de a³ − b³, qual é a espessura comum aos 3 prismas restantes?', opcoes: ['(a − b)', '(a + b)', 'b', 'a'], correta: 0, explicacao: 'Os 3 prismas têm bases a², ab e b², todos com espessura (a − b).' },
          { enunciado: 'Quanto vale <strong>(a² + ab + b²)</strong> no fator quadrático de a³ − b³?', opcoes: ['É o trinômio com +ab (sem o fator 2!)', 'É (a + b)²', 'É (a − b)²', 'É a² + 2ab + b²'], correta: 0, explicacao: 'Atenção: o termo do meio é ab, NÃO 2ab!' }
        ],
        nivel2: [
          { enunciado: 'Fatore <strong>8x³ + 27</strong>:', opcoes: ['(2x + 3)(4x² − 6x + 9)', '(2x + 3)(4x² + 6x + 9)', '(2x − 3)(4x² + 6x + 9)', '(8x + 3)(x² − 6x + 9)'], correta: 0, explicacao: '(2x)³ + 3³.' },
          { enunciado: 'Fatore <strong>64x³ − 1</strong>:', opcoes: ['(4x − 1)(16x² + 4x + 1)', '(4x − 1)(16x² − 4x + 1)', '(4x + 1)(16x² − 4x + 1)', '(8x − 1)(8x² + 4x + 1)'], correta: 0, explicacao: '(4x)³ − 1³.' },
          { enunciado: 'Simplifique <strong>(x³ − 8) / (x − 2)</strong> (x ≠ 2):', opcoes: ['x² + 2x + 4', 'x² − 2x + 4', 'x² + 4', 'x² + 4x + 4'], correta: 0, explicacao: 'Cancela o fator (x − 2).' },
          { enunciado: 'Fatore completamente <strong>2x³ + 16</strong>:', opcoes: ['2(x + 2)(x² − 2x + 4)', '2(x³ + 8)', '(2x + 4)(x² − 2x + 4)', '2(x − 2)(x² + 2x + 4)'], correta: 0, explicacao: 'Evidencia o 2 e fatora x³ + 8.' },
          { enunciado: 'Simplifique <strong>(x³ + 27) / (x² − 3x + 9)</strong>:', opcoes: ['x + 3', 'x − 3', 'x² + 9', '3'], correta: 0, explicacao: 'O fator quadrático cancela inteiramente.' },
          { enunciado: 'Fatore <strong>125 − y³</strong>:', opcoes: ['(5 − y)(25 + 5y + y²)', '(5 + y)(25 − 5y + y²)', '(5 − y)(25 − 5y + y²)', '(y − 5)(25 + 5y + y²)'], correta: 0, explicacao: '5³ − y³.' },
          { enunciado: 'Qual expressão equivale a <strong>(x + 4)(x² − 4x + 16)</strong>?', opcoes: ['x³ + 64', 'x³ − 64', 'x³ + 16', '(x + 4)³'], correta: 0, explicacao: 'Produto notável inverso da soma de cubos.' },
          { enunciado: 'Fatore <strong>a³b³ − 1</strong>:', opcoes: ['(ab − 1)(a²b² + ab + 1)', '(ab + 1)(a²b² − ab + 1)', '(ab − 1)³', '(a − 1)(b − 1)'], correta: 0, explicacao: '(ab)³ − 1³.' },
          { enunciado: 'Calcule <strong>(10³ − 9³)</strong> usando fatoração:', opcoes: ['271', '1', '261', '291'], correta: 0, explicacao: '(1)(100 + 90 + 81) = 271.' }
        ],
        nivel3: [
          { enunciado: 'Fatore completamente <strong>x⁶ − 64</strong> em ℝ:', opcoes: ['(x+2)(x−2)(x²−2x+4)(x²+2x+4)', '(x³−8)²', '(x²−4)(x⁴+16)', '(x−2)⁶'], correta: 0, explicacao: 'Primeiro (x³−8)(x³+8), depois cada cúbica.' },
          { enunciado: 'O trinômio <strong>x² + x + 1</strong> possui raízes reais?', opcoes: ['Não (Δ = −3 < 0)', 'Sim, duas', 'Sim, uma', 'Sim, x = −1'], correta: 0, explicacao: 'O fator quadrático a²±ab+b² (b ≠ 0) nunca tem raízes reais.' },
          { enunciado: 'Se <strong>a − b = 2</strong> e <strong>a² + ab + b² = 19</strong>, quanto vale <strong>a³ − b³</strong>?', opcoes: ['38', '17', '21', '76'], correta: 0, explicacao: '2 · 19 = 38.' },
          { enunciado: 'Calcule <strong>(20³ + 10³) / (20² − 200 + 10²)</strong>:', opcoes: ['30', '10', '200', '100'], correta: 0, explicacao: 'Simplifica direto para 20 + 10 = 30.' },
          { enunciado: 'Fatore completamente <strong>x⁴ − x</strong>:', opcoes: ['x(x − 1)(x² + x + 1)', 'x(x³ − 1)', 'x(x − 1)³', 'x(x + 1)(x² − x + 1)'], correta: 0, explicacao: 'x em evidência e diferença de cubos.' },
          { enunciado: 'Se <strong>x³ = 1</strong> com <strong>x ≠ 1</strong>, quanto vale <strong>x² + x + 1</strong>?', opcoes: ['0', '1', '−1', '3'], correta: 0, explicacao: '(x−1)(x²+x+1)=0 com x≠1 ⇒ x²+x+1=0.' },
          { enunciado: 'Qual fator racionalizante transforma <strong>∛5 − ∛2</strong> em número racional?', opcoes: ['∛25 + ∛10 + ∛4', '∛5 + ∛2', '∛25 − ∛4', '5 + 2'], correta: 0, explicacao: 'Gera (∛5)³ − (∛2)³ = 5 − 2 = 3.' },
          { enunciado: 'Fatore <strong>8a³ − b³ + 2a − b</strong>:', opcoes: ['(2a − b)(4a² + 2ab + b² + 1)', '(2a − b)(4a² + b²)', '(2a + b)(4a² − 2ab + b² + 1)', '(2a − b)²'], correta: 0, explicacao: 'Agrupa (2a−b) em evidência.' },
          { enunciado: 'Simplificando <strong>(a³ − b³)/(a − b) − (a³ + b³)/(a + b)</strong> obtemos:', opcoes: ['2ab', '2b²', '2a²', '0'], correta: 0, explicacao: '(a²+ab+b²) − (a²−ab+b²) = 2ab.' }
        ]
      }
    }
  };

  function montarDesafiosL4G4() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l4g4-desafio-box"></div><div id="l4g4-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l4g4-desafio-box',
        top5ContainerId: 'l4g4-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL4G4);
  window.CMAT_DESAFIOS_L4_G4 = CONFIGS;
})();
