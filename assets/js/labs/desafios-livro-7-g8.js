/* =========================================================================
   CMAT — Desafios Universais do Livro 7 • Grupo 8 (5 Laboratórios × 27q = 135q)
   Módulos 121–123, 124–126, 127–128, 129–130, 131–132
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function v(s) { return '<span class="m-var">' + s + '</span>'; }

  var CONFIGS = {
    'l7-painel-in1': {
      idAtividade: 'lab-mod-121-123-inequacao-1grau',
      titulo: 'Desafio: Inequações do 1º Grau e Estudo do Sinal',
      tituloTop5: 'Desafio de Inequações do 1º Grau (Mód. 121–123)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é o conjunto solução em ℝ da inequação <strong>2' + v('x') + ' − 6 &gt; 0</strong>?', opcoes: ['x &gt; 3', 'x &lt; 3', 'x ≥ 3', 'x &gt; −3'], correta: 0, explicacao: '2x > 6 ⇒ x > 3.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + ' + 5 ≤ 12</strong>:', opcoes: ['x ≤ 7', 'x ≥ 7', 'x &lt; 7', 'x ≤ 17'], correta: 0, explicacao: 'x ≤ 12 − 5 ⇒ x ≤ 7.' },
          { enunciado: 'Ao multiplicar ou dividir ambos os membros de uma inequação por um número <strong>negativo</strong>, devemos:', opcoes: ['Inverter o sentido da desigualdade', 'Manter o mesmo sentido', 'Trocar &gt; por =', 'Eliminar o sinal negativo do resultado'], correta: 0, explicacao: 'Multiplicar ou dividir por número negativo inverte < em > e vice-versa.' },
          { enunciado: 'Resolva em ℝ: <strong>−3' + v('x') + ' &gt; 15</strong>:', opcoes: ['x &lt; −5', 'x &gt; −5', 'x &lt; 5', 'x &gt; 5'], correta: 0, explicacao: 'Dividindo por −3 e invertendo o sinal: x < −5.' },
          { enunciado: 'Na reta real, a desigualdade <strong>x ≥ 4</strong> é representada com bolinha:', opcoes: ['Fechada em 4 e seta para a direita', 'Aberta em 4 e seta para a direita', 'Fechada em 4 e seta para a esquerda', 'Aberta em 4 e seta para a esquerda'], correta: 0, explicacao: '≥ inclui o extremo 4 (bolinha fechada) e segue para valores maiores (direita).' },
          { enunciado: 'Resolva em ℝ: <strong>4' + v('x') + ' − 1 &lt; 11</strong>:', opcoes: ['x &lt; 3', 'x &gt; 3', 'x ≤ 3', 'x &lt; 2,5'], correta: 0, explicacao: '4x < 12 ⇒ x < 3.' },
          { enunciado: 'Na função crescente <strong>f(' + v('x') + ') = 3' + v('x') + ' − 9</strong>, para quais valores de <span class="m-var">x</span> temos <strong>f(' + v('x') + ') &lt; 0</strong>?', opcoes: ['x &lt; 3', 'x &gt; 3', 'x &lt; −3', 'x &gt; 9'], correta: 0, explicacao: 'Zero em x = 3; como a > 0, f(x) < 0 à esquerda da raiz (x < 3).' },
          { enunciado: 'Qual é o <strong>menor número inteiro</strong> que satisfaz <strong>' + v('x') + ' &gt; 4,2</strong>?', opcoes: ['5', '4', '6', '3'], correta: 0, explicacao: 'O primeiro inteiro estritamente maior que 4,2 é 5.' },
          { enunciado: 'Resolva em ℝ: <strong>−' + v('x') + ' + 8 ≥ 0</strong>:', opcoes: ['x ≤ 8', 'x ≥ 8', 'x ≤ −8', 'x ≥ −8'], correta: 0, explicacao: '−x ≥ −8 ⇒ x ≤ 8.' }
        ],
        nivel2: [
          { enunciado: 'Resolva em ℝ: <strong>5' + v('x') + ' − 7 &gt; 2' + v('x') + ' + 8</strong>:', opcoes: ['x &gt; 5', 'x &lt; 5', 'x &gt; 1', 'x &gt; 3'], correta: 0, explicacao: '3x > 15 ⇒ x > 5.' },
          { enunciado: 'Resolva em ℝ: <strong>2(' + v('x') + ' − 3) ≤ 4' + v('x') + ' + 2</strong>:', opcoes: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], correta: 0, explicacao: '2x − 6 ≤ 4x + 2 ⇒ −2x ≤ 8 ⇒ x ≥ −4.' },
          { enunciado: 'Resolva a inequação simultânea <strong>3 &lt; 2' + v('x') + ' − 1 ≤ 9</strong>:', opcoes: ['2 &lt; x ≤ 5', '1 &lt; x ≤ 4', '2 ≤ x &lt; 5', '4 &lt; x ≤ 10'], correta: 0, explicacao: 'Somando 1: 4 < 2x ≤ 10; dividindo por 2: 2 < x ≤ 5.' },
          { enunciado: 'Qual é o <strong>maior número inteiro</strong> que satisfaz <strong>3' + v('x') + ' + 2 &lt; 17</strong>?', opcoes: ['4', '5', '6', '3'], correta: 0, explicacao: '3x < 15 ⇒ x < 5; o maior inteiro menor que 5 é 4.' },
          { enunciado: 'Resolva o sistema de inequações: <strong>x + 1 &gt; 4</strong> e <strong>2x ≤ 14</strong>:', opcoes: ['3 &lt; x ≤ 7', '3 ≤ x &lt; 7', 'x &gt; 3 apenas', 'x ≤ 7 apenas'], correta: 0, explicacao: 'x > 3 e x ≤ 7 ⇒ intersecção: 3 < x ≤ 7.' },
          { enunciado: 'Resolva em ℝ: <strong>' + fr('x', '2') + ' + ' + fr('x', '3') + ' ≥ 5</strong>:', opcoes: ['x ≥ 6', 'x ≤ 6', 'x ≥ 5', 'x ≥ 10'], correta: 0, explicacao: '(5x)/6 ≥ 5 ⇒ 5x ≥ 30 ⇒ x ≥ 6.' },
          { enunciado: 'Para quais valores de <span class="m-var">x</span> a função <strong>f(' + v('x') + ') = −2' + v('x') + ' + 10</strong> é <strong>positiva</strong>?', opcoes: ['x &lt; 5', 'x &gt; 5', 'x &lt; −5', 'x ≤ 5'], correta: 0, explicacao: '−2x + 10 > 0 ⇒ −2x > −10 ⇒ x < 5.' },
          { enunciado: 'Um plano de celular cobra <strong>R$ 30</strong> fixos + <strong>R$ 2</strong> por GB extra. Outro cobra <strong>R$ 50</strong> fixos ilimitados. A partir de quantos GB extras o plano ilimitado passa a ser mais vantajoso?', opcoes: ['Mais de 10 GB', 'Menos de 10 GB', 'Mais de 15 GB', 'Mais de 25 GB'], correta: 0, explicacao: '30 + 2x > 50 ⇒ 2x > 20 ⇒ x > 10 GB.' },
          { enunciado: 'Quantos números <strong>inteiros</strong> pertencem ao intervalo solução de <strong>−2 ≤ x &lt; 3</strong>?', opcoes: ['5', '4', '6', '3'], correta: 0, explicacao: 'Os inteiros são −2, −1, 0, 1 e 2 (total de 5 números).' }
        ],
        nivel3: [
          { enunciado: 'Resolva a inequação produto <strong>(' + v('x') + ' − 2)(' + v('x') + ' − 6) &lt; 0</strong> pelo quadro de sinais:', opcoes: ['2 &lt; x &lt; 6', 'x &lt; 2 ou x &gt; 6', '−6 &lt; x &lt; −2', '2 ≤ x ≤ 6'], correta: 0, explicacao: 'Os fatores têm sinais opostos exatamente entre 2 e 6.' },
          { enunciado: 'Resolva a inequação produto <strong>(' + v('x') + ' + 3)(5 − ' + v('x') + ') ≥ 0</strong>:', opcoes: ['−3 ≤ x ≤ 5', 'x ≤ −3 ou x ≥ 5', '−5 ≤ x ≤ 3', '3 ≤ x ≤ 5'], correta: 0, explicacao: 'Raízes −3 e 5; para x = 0 o produto é (+3)(+5) > 0 ⇒ −3 ≤ x ≤ 5.' },
          { enunciado: 'Resolva a inequação quociente <strong>' + fr('x − 1', 'x − 4') + ' &gt; 0</strong>:', opcoes: ['x &lt; 1 ou x &gt; 4', '1 &lt; x &lt; 4', 'x ≤ 1 ou x ≥ 4', 'x &gt; 4 apenas'], correta: 0, explicacao: 'Numerador e denominador têm mesmo sinal fora do intervalo (1, 4).' },
          { enunciado: 'Resolva a inequação quociente <strong>' + fr('x + 2', 'x − 3') + ' ≤ 0</strong> (atenção ao denominador!):', opcoes: ['−2 ≤ x &lt; 3', '−2 ≤ x ≤ 3', '−2 &lt; x &lt; 3', 'x ≤ −2 ou x &gt; 3'], correta: 0, explicacao: 'O denominador nunca pode ser zero (x ≠ 3), logo −2 ≤ x < 3.' },
          { enunciado: 'Determine o domínio real da função <strong>f(' + v('x') + ') = ' + r('4 − 2x') + '</strong>:', opcoes: ['x ≤ 2', 'x ≥ 2', 'x &lt; 2', 'x ≤ −2'], correta: 0, explicacao: 'Radicando ≥ 0 ⇒ 4 − 2x ≥ 0 ⇒ x ≤ 2.' },
          { enunciado: 'Resolva <strong>−1 ≤ 3 − 2' + v('x') + ' &lt; 7</strong>:', opcoes: ['−2 &lt; x ≤ 2', '−2 ≤ x &lt; 2', '1 ≤ x &lt; 5', '−5 &lt; x ≤ 1'], correta: 0, explicacao: 'Subtraindo 3: −4 ≤ −2x < 4; dividindo por −2 (inverte): −2 < x ≤ 2.' },
          { enunciado: 'Para quais valores de <span class="m-var">x</span> vale <strong>' + fr('2x − 1', '3') + ' − ' + fr('x + 2', '2') + ' &gt; 1</strong>?', opcoes: ['x &gt; 14', 'x &lt; 14', 'x &gt; 8', 'x &gt; 10'], correta: 0, explicacao: 'Multiplicando por 6: 2(2x − 1) − 3(x + 2) > 6 ⇒ x − 8 > 6 ⇒ x > 14.' },
          { enunciado: 'Um vendedor ganha <strong>R$ 1.200</strong> fixos mais <strong>5%</strong> sobre suas vendas. Quanto precisa vender para receber <strong>pelo menos R$ 2.000</strong>?', opcoes: ['Pelo menos R$ 16.000', 'Pelo menos R$ 12.000', 'Pelo menos R$ 20.000', 'Pelo menos R$ 8.000'], correta: 0, explicacao: '1200 + 0,05V ≥ 2000 ⇒ 0,05V ≥ 800 ⇒ V ≥ 16.000.' },
          { enunciado: 'Resolva <strong>(' + v('x') + ' − 1)(2' + v('x') + ' − 8) &gt; 0</strong>:', opcoes: ['x &lt; 1 ou x &gt; 4', '1 &lt; x &lt; 4', 'x &lt; 1 ou x &gt; 8', '1 &lt; x &lt; 8'], correta: 0, explicacao: 'Raízes 1 e 4; produto positivo quando ambos têm mesmo sinal: x < 1 ou x > 4.' }
        ]
      }
    },

    'l7-painel-in2': {
      idAtividade: 'lab-mod-124-126-inequacao-2grau',
      titulo: 'Desafio: Inequações do 2º Grau e Estudo do Sinal',
      tituloTop5: 'Desafio de Inequações do 2º Grau (Mód. 124–126)',
      banco: {
        nivel1: [
          { enunciado: 'Para <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 4</strong> (concavidade para cima, raízes −2 e 2), onde ocorre <strong>f(' + v('x') + ') &lt; 0</strong>?', opcoes: ['−2 &lt; x &lt; 2', 'x &lt; −2 ou x &gt; 2', 'x &gt; 2 apenas', 'x &lt; −2 apenas'], correta: 0, explicacao: 'Com a > 0, a parábola fica abaixo do eixo x entre as raízes: −2 < x < 2.' },
          { enunciado: 'Para <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 9</strong>, onde ocorre <strong>f(' + v('x') + ') &gt; 0</strong>?', opcoes: ['x &lt; −3 ou x &gt; 3', '−3 &lt; x &lt; 3', 'x &gt; 3 apenas', 'x ≥ 3'], correta: 0, explicacao: 'Com a > 0, f(x) > 0 ocorre fora do intervalo das raízes: x < −3 ou x > 3.' },
          { enunciado: 'No estudo do sinal da função quadrática com <strong>a &gt; 0</strong> e <strong>Δ &lt; 0</strong>, a parábola fica:', opcoes: ['Inteiramente acima do eixo x (f(x) &gt; 0 para todo x ∈ ℝ)', 'Inteiramente abaixo do eixo x', 'Tocando o eixo x em 1 ponto', 'Cortando o eixo x em 2 pontos'], correta: 0, explicacao: 'Sem raízes reais e com concavidade para cima, f(x) > 0 para todo x real.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 6 &lt; 0</strong>:', opcoes: ['2 &lt; x &lt; 3', 'x &lt; 2 ou x &gt; 3', '2 ≤ x ≤ 3', '−3 &lt; x &lt; −2'], correta: 0, explicacao: 'Raízes 2 e 3; a > 0 ⇒ negativa entre as raízes: 2 < x < 3.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 6 ≥ 0</strong>:', opcoes: ['x ≤ 2 ou x ≥ 3', '2 ≤ x ≤ 3', 'x &lt; 2 ou x &gt; 3', 'x ≥ 3 apenas'], correta: 0, explicacao: 'Raízes 2 e 3; a > 0 ⇒ positiva ou nula fora do intervalo: x ≤ 2 ou x ≥ 3.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> + 5 &gt; 0</strong>:', opcoes: ['S = ℝ (todo x real)', 'S = ∅ (vazio)', 'x &gt; 5', 'x &gt; 0'], correta: 0, explicacao: 'x<sup>2</sup> ≥ 0 ⇒ x<sup>2</sup> + 5 ≥ 5 > 0 para qualquer real x.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> + 1 &lt; 0</strong>:', opcoes: ['S = ∅ (sem solução real)', 'S = ℝ', '−1 &lt; x &lt; 1', 'x &lt; −1'], correta: 0, explicacao: 'x<sup>2</sup> + 1 é sempre positivo, nunca negativo em ℝ.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 6' + v('x') + ' ≤ 0</strong>:', opcoes: ['0 ≤ x ≤ 6', 'x ≤ 0 ou x ≥ 6', '0 &lt; x &lt; 6', '−6 ≤ x ≤ 0'], correta: 0, explicacao: 'Raízes 0 e 6; a > 0 ⇒ ≤ 0 entre as raízes inclusive: 0 ≤ x ≤ 6.' },
          { enunciado: 'Para <strong>f(' + v('x') + ') = −' + v('x') + '<sup>2</sup> + 4</strong> (concavidade para baixo), onde temos <strong>f(' + v('x') + ') &gt; 0</strong>?', opcoes: ['−2 &lt; x &lt; 2', 'x &lt; −2 ou x &gt; 2', 'x &gt; 2', 'S = ∅'], correta: 0, explicacao: 'Com a < 0, a parábola fica acima do eixo x entre as raízes: −2 < x < 2.' }
        ],
        nivel2: [
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 4 &gt; 0</strong>:', opcoes: ['x ≠ 2 (ℝ − {2})', 'S = ℝ', 'S = ∅', 'x &gt; 2'], correta: 0, explicacao: '(x − 2)<sup>2</sup> > 0 vale para todo x real exceto x = 2 (onde vale 0).' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 4 ≤ 0</strong>:', opcoes: ['S = {2}', 'S = ∅', 'S = ℝ', 'x ≤ 2'], correta: 0, explicacao: '(x − 2)<sup>2</sup> nunca é negativo, mas iguala zero apenas em x = 2.' },
          { enunciado: 'Resolva em ℝ: <strong>−' + v('x') + '<sup>2</sup> + 5' + v('x') + ' − 4 ≥ 0</strong>:', opcoes: ['1 ≤ x ≤ 4', 'x ≤ 1 ou x ≥ 4', '−4 ≤ x ≤ −1', '1 &lt; x &lt; 4'], correta: 0, explicacao: 'Raízes 1 e 4; com a = −1 < 0, ≥ 0 entre as raízes: 1 ≤ x ≤ 4.' },
          { enunciado: 'Quantos números <strong>inteiros</strong> satisfazem <strong>' + v('x') + '<sup>2</sup> − 4' + v('x') + ' − 5 &lt; 0</strong>?', opcoes: ['5', '6', '7', '4'], correta: 0, explicacao: 'Raízes −1 e 5 ⇒ −1 < x < 5 ⇒ inteiros: 0, 1, 2, 3, 4 (5 inteiros).' },
          { enunciado: 'Resolva em ℝ: <strong>2' + v('x') + '<sup>2</sup> − 8' + v('x') + ' &gt; 0</strong>:', opcoes: ['x &lt; 0 ou x &gt; 4', '0 &lt; x &lt; 4', 'x &gt; 4 apenas', 'x &lt; −4 ou x &gt; 0'], correta: 0, explicacao: '2x(x − 4) > 0 ⇒ raízes 0 e 4 ⇒ x < 0 ou x > 4.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> + 2' + v('x') + ' − 8 ≤ 0</strong>:', opcoes: ['−4 ≤ x ≤ 2', '−2 ≤ x ≤ 4', 'x ≤ −4 ou x ≥ 2', '−4 &lt; x &lt; 2'], correta: 0, explicacao: 'Raízes −4 e 2; a > 0 ⇒ ≤ 0 entre as raízes: −4 ≤ x ≤ 2.' },
          { enunciado: 'Resolva em ℝ: <strong>−' + v('x') + '<sup>2</sup> + 2' + v('x') + ' − 5 &lt; 0</strong>:', opcoes: ['S = ℝ (todo x real)', 'S = ∅', 'x &lt; 1', 'x &gt; 5'], correta: 0, explicacao: 'Δ = 4 − 20 = −16 < 0 e a < 0 ⇒ negativa para todo x real.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> &lt; 16</strong>:', opcoes: ['−4 &lt; x &lt; 4', 'x &lt; 4 apenas', 'x &lt; −4 ou x &gt; 4', '0 &lt; x &lt; 4'], correta: 0, explicacao: 'x<sup>2</sup> − 16 < 0 ⇒ −4 < x < 4.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 7' + v('x') + ' + 10 &gt; 0</strong>:', opcoes: ['x &lt; 2 ou x &gt; 5', '2 &lt; x &lt; 5', 'x ≤ 2 ou x ≥ 5', '−5 &lt; x &lt; −2'], correta: 0, explicacao: 'Raízes 2 e 5; a > 0 ⇒ positiva fora das raízes: x < 2 ou x > 5.' }
        ],
        nivel3: [
          { enunciado: 'Determine o domínio real de <strong>f(' + v('x') + ') = ' + r('9 − x<sup>2</sup>') + '</strong>:', opcoes: ['−3 ≤ x ≤ 3', 'x ≤ −3 ou x ≥ 3', '−3 &lt; x &lt; 3', 'x ≤ 3'], correta: 0, explicacao: '9 − x<sup>2</sup> ≥ 0 ⇒ −3 ≤ x ≤ 3.' },
          { enunciado: 'Para quais valores de <span class="m-var">x</span> temos <strong>' + v('x') + '<sup>2</sup> − 3' + v('x') + ' ≤ 10</strong> e <strong>' + v('x') + ' &gt; 0</strong> simultaneamente?', opcoes: ['0 &lt; x ≤ 5', '−2 ≤ x ≤ 5', '0 ≤ x ≤ 5', '2 &lt; x ≤ 5'], correta: 0, explicacao: 'x<sup>2</sup> − 3x − 10 ≤ 0 ⇒ −2 ≤ x ≤ 5; com x > 0 resulta 0 < x ≤ 5.' },
          { enunciado: 'Resolva a inequação produto <strong>(' + v('x') + '<sup>2</sup> − 4)(' + v('x') + ' − 3) ≤ 0</strong> para <strong>x ≥ 0</strong>:', opcoes: ['2 ≤ x ≤ 3', '0 ≤ x ≤ 2', '0 ≤ x ≤ 3', 'x ≥ 3'], correta: 0, explicacao: 'Para x ≥ 0, (x + 2) &gt; 0 sempre; logo (x − 2)(x − 3) ≤ 0 ⇒ 2 ≤ x ≤ 3.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>2</sup> − 2' + v('x') + ' − 3 &gt; 0</strong> e <strong>' + v('x') + ' &lt; 6</strong>:', opcoes: ['x &lt; −1 ou 3 &lt; x &lt; 6', '−1 &lt; x &lt; 3', '3 &lt; x &lt; 6 apenas', 'x &lt; 6'], correta: 0, explicacao: 'Raízes −1 e 3 ⇒ (x < −1 ou x > 3) ∩ (x < 6) = x < −1 ou 3 < x < 6.' },
          { enunciado: 'Um foguete tem altura <strong>h(t) = −t<sup>2</sup> + 6t − 5</strong> (m). Durante quantos segundos ele permanece <strong>acima do solo</strong> (h(t) &gt; 0)?', opcoes: ['4 s', '5 s', '6 s', '3 s'], correta: 0, explicacao: 'Raízes 1 e 5 ⇒ acima do solo entre 1 s e 5 s (duração de 5 − 1 = 4 s).' },
          { enunciado: 'Para quais valores de <span class="m-var">k</span> a expressão <strong>' + v('x') + '<sup>2</sup> − 2' + v('x') + ' + ' + v('k') + '</strong> é <strong>positiva para todo x ∈ ℝ</strong>?', opcoes: ['k &gt; 1', 'k ≥ 1', 'k &lt; 1', 'k &gt; 4'], correta: 0, explicacao: 'Exigimos a > 0 (já vale) e Δ < 0 ⇒ 4 − 4k < 0 ⇒ k > 1.' },
          { enunciado: 'Resolva em ℝ: <strong>2' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 2 ≤ 0</strong>:', opcoes: [fr('1', '2') + ' ≤ x ≤ 2', 'x ≤ ' + fr('1', '2') + ' ou x ≥ 2', '−2 ≤ x ≤ ' + fr('1', '2'), '1 ≤ x ≤ 2'], correta: 0, explicacao: 'Raízes 1/2 e 2; a > 0 ⇒ ≤ 0 entre as raízes: 1/2 ≤ x ≤ 2.' },
          { enunciado: 'Resolva em ℝ: <strong>' + fr('x<sup>2</sup> − 9', 'x − 1') + ' ≥ 0</strong> para <strong>x &gt; 1</strong>:', opcoes: ['x ≥ 3', '1 &lt; x ≤ 3', 'x &gt; 1', 'x ≥ 9'], correta: 0, explicacao: 'Para x > 1 o denominador é positivo, logo exigimos x<sup>2</sup> − 9 ≥ 0 ⇒ x ≥ 3.' },
          { enunciado: 'Qual é a soma de todos os números <strong>inteiros</strong> que satisfazem <strong>' + v('x') + '<sup>2</sup> − 2' + v('x') + ' − 8 &lt; 0</strong>?', opcoes: ['5', '7', '−5', '3'], correta: 0, explicacao: 'Raízes −2 e 4 ⇒ −2 < x < 4 ⇒ inteiros: −1, 0, 1, 2, 3 ⇒ soma = 5.' }
        ]
      }
    },

    'l7-painel-cos': {
      idAtividade: 'lab-mod-127-128-lei-cossenos',
      titulo: 'Desafio: Lei dos Cossenos',
      tituloTop5: 'Desafio da Lei dos Cossenos (Mód. 127–128)',
      banco: {
        nivel1: [
          { enunciado: 'Em um triângulo de lados <span class="m-var">a</span>, <span class="m-var">b</span>, <span class="m-var">c</span>, a <strong>Lei dos Cossenos</strong> para o lado <span class="m-var">a</span> oposto ao ângulo Â é:', opcoes: ['a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc · cos Â', 'a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> + 2bc · cos Â', 'a<sup>2</sup> = b<sup>2</sup> − c<sup>2</sup> − 2bc · cos Â', 'a = b + c − 2bc · cos Â'], correta: 0, explicacao: 'A Lei dos Cossenos é a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup> − 2bc·cos Â.' },
          { enunciado: 'Quando o ângulo Â vale <strong>90°</strong> (cos 90° = 0), a Lei dos Cossenos reduz-se exatamente ao:', opcoes: ['Teorema de Pitágoras', 'Teorema de Tales', 'Fórmula de Bhaskara', 'Lei dos Senos'], correta: 0, explicacao: 'Com cos 90° = 0, o termo −2bc·cos Â desaparece, sobrando a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup>.' },
          { enunciado: 'Quanto vale <strong>cos 60°</strong>?', opcoes: [fr('1', '2'), fr(r('3'), '2'), fr(r('2'), '2'), '−' + fr('1', '2')], correta: 0, explicacao: 'cos 60° = 1/2 = 0,5.' },
          { enunciado: 'Quanto vale <strong>cos 120°</strong> (ângulo obtuso suplementar de 60°)?', opcoes: ['−' + fr('1', '2'), fr('1', '2'), '−' + fr(r('3'), '2'), '−' + fr(r('2'), '2')], correta: 0, explicacao: 'No 2º quadrante o cosseno é negativo: cos 120° = −cos 60° = −1/2.' },
          { enunciado: 'Em um triângulo com lados <strong>b = 5</strong>, <strong>c = 8</strong> e ângulo <strong>Â = 60°</strong> entre eles, calcule <strong>a<sup>2</sup></strong>:', opcoes: ['49', '89', '129', '25'], correta: 0, explicacao: 'a<sup>2</sup> = 25 + 64 − 2·5·8·(1/2) = 89 − 40 = 49.' },
          { enunciado: 'Na questão anterior (<strong>a<sup>2</sup> = 49</strong>), quanto mede o lado <span class="m-var">a</span>?', opcoes: ['7', '49', '8', '6'], correta: 0, explicacao: 'a = ' + r('49') + ' = 7.' },
          { enunciado: 'Se <strong>a<sup>2</sup> &gt; b<sup>2</sup> + c<sup>2</sup></strong> (com <span class="m-var">a</span> sendo o maior lado), o triângulo é:', opcoes: ['Obtusângulo', 'Acutângulo', 'Retângulo', 'Equilátero'], correta: 0, explicacao: 'a<sup>2</sup> > b<sup>2</sup> + c<sup>2</sup> implica cos Â < 0, logo Â > 90° (obtusângulo).' },
          { enunciado: 'Se <strong>a<sup>2</sup> &lt; b<sup>2</sup> + c<sup>2</sup></strong> (com <span class="m-var">a</span> sendo o maior lado), o triângulo é:', opcoes: ['Acutângulo', 'Obtusângulo', 'Retângulo', 'Degenerado'], correta: 0, explicacao: 'a<sup>2</sup> < b<sup>2</sup> + c<sup>2</sup> implica cos Â > 0, logo todos os ângulos são agudos.' },
          { enunciado: 'A Lei dos Cossenos é mais diretamente aplicada quando conhecemos:', opcoes: ['Dois lados e o ângulo formado entre eles (LAL) ou os três lados (LLL)', 'Apenas os três ângulos', 'Apenas um lado e um ângulo', 'Somente o perímetro'], correta: 0, explicacao: 'LAL (calcular o 3º lado) e LLL (calcular um ângulo) são os casos diretos da Lei dos Cossenos.' }
        ],
        nivel2: [
          { enunciado: 'Um triângulo tem lados <strong>3</strong> e <strong>5</strong> formando ângulo de <strong>120°</strong>. Quanto mede o <strong>3º lado</strong>?', opcoes: ['7', '8', r('19'), '6'], correta: 0, explicacao: 'a<sup>2</sup> = 9 + 25 − 2·3·5·(−1/2) = 34 + 15 = 49 ⇒ a = 7.' },
          { enunciado: 'Um triângulo tem lados <strong>4</strong> e <strong>4</strong> formando ângulo de <strong>60°</strong>. Quanto mede o <strong>3º lado</strong>?', opcoes: ['4', '4' + r('2'), '4' + r('3'), '8'], correta: 0, explicacao: 'a<sup>2</sup> = 16 + 16 − 2·4·4·(1/2) = 16 ⇒ a = 4 (triângulo equilátero).' },
          { enunciado: 'Um triângulo tem lados <strong>5</strong>, <strong>7</strong> e <strong>8</strong>. Quanto vale o <strong>cosseno</strong> do ângulo oposto ao lado <strong>7</strong>?', opcoes: [fr('1', '2'), '−' + fr('1', '2'), fr('1', '4'), fr('3', '4')], correta: 0, explicacao: '49 = 25 + 64 − 80·cos α ⇒ 80·cos α = 40 ⇒ cos α = 1/2 (α = 60°).' },
          { enunciado: 'Um triângulo tem lados <strong>6</strong>, <strong>6</strong> e ângulo de <strong>120°</strong> entre eles. Quanto mede o <strong>3º lado</strong>?', opcoes: ['6' + r('3'), '6' + r('2'), '12', '6'], correta: 0, explicacao: 'a<sup>2</sup> = 36 + 36 − 2·36·(−1/2) = 108 ⇒ a = 6' + r('3') + '.' },
          { enunciado: 'Classifique quanto aos ângulos o triângulo de lados <strong>4</strong>, <strong>5</strong> e <strong>7</strong>:', opcoes: ['Obtusângulo', 'Acutângulo', 'Retângulo', 'Isósceles'], correta: 0, explicacao: '7<sup>2</sup> = 49 > 4<sup>2</sup> + 5<sup>2</sup> = 41 ⇒ obtusângulo.' },
          { enunciado: 'Classifique quanto aos ângulos o triângulo de lados <strong>5</strong>, <strong>6</strong> e <strong>7</strong>:', opcoes: ['Acutângulo', 'Obtusângulo', 'Retângulo', 'Equilátero'], correta: 0, explicacao: '7<sup>2</sup> = 49 < 5<sup>2</sup> + 6<sup>2</sup> = 61 ⇒ acutângulo.' },
          { enunciado: 'Dois navios partem do mesmo porto com ângulo de <strong>60°</strong> entre suas rotas. Após 1 hora, um percorreu <strong>10 km</strong> e o outro <strong>16 km</strong>. Qual a distância entre eles?', opcoes: ['14 km', '26 km', '12 km', '18 km'], correta: 0, explicacao: 'd<sup>2</sup> = 100 + 256 − 2·10·16·(1/2) = 356 − 160 = 196 ⇒ d = 14 km.' },
          { enunciado: 'Quanto vale <strong>cos 135°</strong>?', opcoes: ['−' + fr(r('2'), '2'), fr(r('2'), '2'), '−' + fr('1', '2'), '−' + fr(r('3'), '2')], correta: 0, explicacao: '135° é suplementar de 45° ⇒ cos 135° = −cos 45° = −' + r('2') + '/2.' },
          { enunciado: 'Um triângulo tem lados <strong>2</strong> e <strong>' + r('2') + '</strong> com ângulo de <strong>45°</strong> entre eles. Quanto mede o 3º lado?', opcoes: [r('2'), '2', r('6'), '1'], correta: 0, explicacao: 'a<sup>2</sup> = 4 + 2 − 2·2·' + r('2') + '·(' + r('2') + '/2) = 6 − 4 = 2 ⇒ a = ' + r('2') + '.' }
        ],
        nivel3: [
          { enunciado: 'No triângulo de lados <strong>3</strong>, <strong>5</strong> e <strong>7</strong>, qual é a medida do <strong>maior ângulo</strong>?', opcoes: ['120°', '135°', '150°', '90°'], correta: 0, explicacao: '49 = 9 + 25 − 30·cos α ⇒ 30·cos α = −15 ⇒ cos α = −1/2 ⇒ α = 120°.' },
          { enunciado: 'Um paralelogramo tem lados <strong>6 cm</strong> e <strong>10 cm</strong> formando ângulo agudo de <strong>60°</strong>. Quanto mede sua <strong>diagonal menor</strong>?', opcoes: ['2' + r('19') + ' cm', '14 cm', '8 cm', '4' + r('7') + ' cm'], correta: 0, explicacao: 'd<sup>2</sup> = 36 + 100 − 2·6·10·(1/2) = 76 ⇒ d = 2' + r('19') + ' cm.' },
          { enunciado: 'No mesmo paralelogramo (lados <strong>6 cm</strong> e <strong>10 cm</strong>, ângulo agudo <strong>60°</strong>), quanto mede a <strong>diagonal maior</strong> (oposta a 120°)?', opcoes: ['14 cm', '2' + r('19') + ' cm', '16 cm', '12 cm'], correta: 0, explicacao: 'D<sup>2</sup> = 36 + 100 − 2·6·10·(−1/2) = 196 ⇒ D = 14 cm.' },
          { enunciado: 'Em um triângulo de lados <strong>' + r('3') + '</strong> e <strong>1</strong> com ângulo de <strong>30°</strong> entre eles, quanto mede o 3º lado?', opcoes: ['1', r('3'), '2', r('2')], correta: 0, explicacao: 'a<sup>2</sup> = 3 + 1 − 2·' + r('3') + '·1·(' + r('3') + '/2) = 4 − 3 = 1 ⇒ a = 1.' },
          { enunciado: 'Um triângulo tem lados <strong>7</strong>, <strong>8</strong> e <strong>13</strong>. Qual é o ângulo oposto ao lado <strong>13</strong>?', opcoes: ['120°', '60°', '150°', '135°'], correta: 0, explicacao: '169 = 49 + 64 − 112·cos α ⇒ 112·cos α = −56 ⇒ cos α = −1/2 ⇒ 120°.' },
          { enunciado: 'Dois lados de um triângulo medem <strong>8</strong> e <strong>15</strong>. Qual valor de <strong>cos α</strong> entre eles faz o 3º lado medir <strong>17</strong>?', opcoes: ['0 (α = 90°)', fr('1', '2'), '−' + fr('1', '2'), '1'], correta: 0, explicacao: '8<sup>2</sup> + 15<sup>2</sup> = 289 = 17<sup>2</sup> ⇒ cos α = 0 ⇒ α = 90°.' },
          { enunciado: 'Um triângulo tem lados <strong>x</strong>, <strong>x + 1</strong> e <strong>x + 2</strong>, sendo o ângulo oposto a <strong>x + 2</strong> igual a <strong>120°</strong>. Qual é o valor de <span class="m-var">x</span>?', opcoes: ['1,5', '3', '2', '4'], correta: 0, explicacao: '(x+2)<sup>2</sup> = x<sup>2</sup> + (x+1)<sup>2</sup> + x(x+1) ⇒ 2x<sup>2</sup> − x − 3 = 0 ⇒ x = 1,5.' },
          { enunciado: 'Quanto vale <strong>cos 150°</strong>?', opcoes: ['−' + fr(r('3'), '2'), fr(r('3'), '2'), '−' + fr('1', '2'), '−' + fr(r('2'), '2')], correta: 0, explicacao: '150° é suplementar de 30° ⇒ cos 150° = −cos 30° = −' + r('3') + '/2.' },
          { enunciado: 'Se num triângulo temos <strong>b = 2' + r('3') + '</strong>, <strong>c = 2</strong> e <strong>Â = 150°</strong>, calcule <strong>a<sup>2</sup></strong>:', opcoes: ['28', '16', '12', '4'], correta: 0, explicacao: 'a<sup>2</sup> = 12 + 4 − 2·2' + r('3') + '·2·(−' + r('3') + '/2) = 16 + 12 = 28.' }
        ]
      }
    },

    'l7-painel-sen': {
      idAtividade: 'lab-mod-129-130-lei-senos',
      titulo: 'Desafio: Lei dos Senos e Circunferência Circunscrita',
      tituloTop5: 'Desafio da Lei dos Senos (Mód. 129–130)',
      banco: {
        nivel1: [
          { enunciado: 'Qual expressão representa corretamente a <strong>Lei dos Senos</strong> em um triângulo de lados <span class="m-var">a</span>, <span class="m-var">b</span>, <span class="m-var">c</span> inscrito em circunferência de raio <span class="m-var">R</span>?', opcoes: [fr('a', 'sen Â') + ' = ' + fr('b', 'sen B̂') + ' = ' + fr('c', 'sen Ĉ') + ' = 2R', 'a·sen Â = b·sen B̂ = 2R', fr('a', 'cos Â') + ' = ' + fr('b', 'cos B̂') + ' = 2R', fr('a', 'sen Â') + ' = R'], correta: 0, explicacao: 'A razão entre cada lado e o seno do ângulo oposto é constante e igual ao diâmetro 2R.' },
          { enunciado: 'Quanto vale <strong>sen 150°</strong> (suplementar de 30°)?', opcoes: [fr('1', '2'), '−' + fr('1', '2'), fr(r('3'), '2'), fr(r('2'), '2')], correta: 0, explicacao: 'Ângulos suplementares têm o mesmo seno positivo: sen 150° = sen 30° = 1/2.' },
          { enunciado: 'Quanto vale <strong>sen 120°</strong>?', opcoes: [fr(r('3'), '2'), '−' + fr(r('3'), '2'), fr('1', '2'), fr(r('2'), '2')], correta: 0, explicacao: 'sen 120° = sen 60° = ' + r('3') + '/2.' },
          { enunciado: 'Quanto vale <strong>sen 135°</strong>?', opcoes: [fr(r('2'), '2'), '−' + fr(r('2'), '2'), fr('1', '2'), fr(r('3'), '2')], correta: 0, explicacao: 'sen 135° = sen 45° = ' + r('2') + '/2.' },
          { enunciado: 'Em um triângulo, um lado mede <strong>10 cm</strong> e o ângulo oposto a ele vale <strong>30°</strong>. Qual é o <strong>raio R</strong> da circunferência circunscrita?', opcoes: ['10 cm', '20 cm', '5 cm', '10' + r('3') + ' cm'], correta: 0, explicacao: '10 / (1/2) = 2R ⇒ 20 = 2R ⇒ R = 10 cm.' },
          { enunciado: 'Se <strong>Â = 30°</strong>, <strong>B̂ = 45°</strong> e o lado oposto a <strong>30°</strong> mede <strong>6</strong>, quanto mede o lado oposto a <strong>45°</strong>?', opcoes: ['6' + r('2'), '6' + r('3'), '12', '3' + r('2')], correta: 0, explicacao: '6/(1/2) = b/(' + r('2') + '/2) ⇒ 12 = 2b/' + r('2') + ' ⇒ b = 6' + r('2') + '.' },
          { enunciado: 'Em todo triângulo, o <strong>maior lado</strong> é sempre oposto ao:', opcoes: ['Maior ângulo', 'Menor ângulo', 'Ângulo de 60°', 'Ângulo médio'], correta: 0, explicacao: 'A ordem dos lados acompanha a ordem dos ângulos opostos.' },
          { enunciado: 'Qual é o valor de <strong>2R</strong> (diâmetro da circunferência circunscrita) se um lado de <strong>8 cm</strong> está oposto a um ângulo de <strong>90°</strong>?', opcoes: ['8 cm', '16 cm', '4 cm', '8' + r('2') + ' cm'], correta: 0, explicacao: '8 / sen 90° = 8 / 1 = 8 cm (a hipotenusa é o próprio diâmetro).' },
          { enunciado: 'Para aplicar a Lei dos Senos diretamente, precisamos conhecer pelo menos:', opcoes: ['Um lado e o ângulo oposto a ele', 'Apenas os três lados', 'Apenas a área', 'Dois lados e o ângulo entre eles'], correta: 0, explicacao: 'Um par lado–ângulo oposto determina a razão constante 2R.' }
        ],
        nivel2: [
          { enunciado: 'Num triângulo, <strong>Â = 30°</strong>, <strong>B̂ = 60°</strong> e o lado oposto a <strong>30°</strong> mede <strong>8 cm</strong>. Quanto mede o lado oposto a <strong>60°</strong>?', opcoes: ['8' + r('3') + ' cm', '16 cm', '8' + r('2') + ' cm', '4' + r('3') + ' cm'], correta: 0, explicacao: '8/(1/2) = b/(' + r('3') + '/2) ⇒ b = 8' + r('3') + ' cm.' },
          { enunciado: 'Num triângulo, <strong>Â = 45°</strong>, <strong>B̂ = 60°</strong> e o lado oposto a <strong>45°</strong> mede <strong>4' + r('2') + '</strong>. Quanto mede o lado oposto a <strong>60°</strong>?', opcoes: ['4' + r('3'), '8', '4' + r('2'), '2' + r('3')], correta: 0, explicacao: '4' + r('2') + '/(' + r('2') + '/2) = 8 = b/(' + r('3') + '/2) ⇒ b = 4' + r('3') + '.' },
          { enunciado: 'Num triângulo com <strong>Â = 120°</strong> e lado oposto <strong>a = 6' + r('3') + '</strong>, qual é o raio <strong>R</strong> da circunferência circunscrita?', opcoes: ['6', '12', '6' + r('3'), '3'], correta: 0, explicacao: '6' + r('3') + '/(' + r('3') + '/2) = 12 = 2R ⇒ R = 6.' },
          { enunciado: 'Num triângulo, <strong>Â = 30°</strong>, <strong>B̂ = 105°</strong> e o lado oposto a <strong>Ĉ</strong> mede <strong>10' + r('2') + '</strong>. Sabendo que Â + B̂ + Ĉ = 180°, quanto mede o lado oposto a <strong>Â = 30°</strong>?', opcoes: ['10', '20', '10' + r('2'), '5'], correta: 0, explicacao: 'Ĉ = 180° − 135° = 45°; 10' + r('2') + '/(' + r('2') + '/2) = 20 ⇒ a = 20·(1/2) = 10.' },
          { enunciado: 'Uma corda de uma circunferência de raio <strong>R = 12 cm</strong> subtende um ângulo inscrito de <strong>30°</strong>. Qual é o comprimento dessa corda?', opcoes: ['12 cm', '24 cm', '6 cm', '12' + r('3') + ' cm'], correta: 0, explicacao: 'c = 2R·sen 30° = 24·(1/2) = 12 cm.' },
          { enunciado: 'Num triângulo, <strong>a = 12</strong>, <strong>b = 12' + r('2') + '</strong> e <strong>Â = 30°</strong>. Quanto vale <strong>sen B̂</strong>?', opcoes: [fr(r('2'), '2'), fr('1', '2'), fr(r('3'), '2'), '1'], correta: 0, explicacao: '12/(1/2) = 24 = 12' + r('2') + '/sen B̂ ⇒ sen B̂ = ' + r('2') + '/2.' },
          { enunciado: 'Se <strong>R = 5 cm</strong> e um ângulo do triângulo inscrito vale <strong>45°</strong>, quanto mede o lado oposto a esse ângulo?', opcoes: ['5' + r('2') + ' cm', '10 cm', '5' + r('3') + ' cm', '5 cm'], correta: 0, explicacao: 'a = 2R·sen 45° = 10·(' + r('2') + '/2) = 5' + r('2') + ' cm.' },
          { enunciado: 'Num triângulo com <strong>Â = 135°</strong> e lado oposto <strong>a = 10' + r('2') + '</strong>, qual é o diâmetro <strong>2R</strong> da circunferência circunscrita?', opcoes: ['20', '10', '10' + r('2'), '40'], correta: 0, explicacao: '2R = 10' + r('2') + '/(' + r('2') + '/2) = 20.' },
          { enunciado: 'Um triângulo isósceles tem ângulo do vértice igual a <strong>120°</strong> e lados congruentes medindo <strong>8 cm</strong>. Quanto mede a base?', opcoes: ['8' + r('3') + ' cm', '16 cm', '8' + r('2') + ' cm', '8 cm'], correta: 0, explicacao: 'Ângulos da base valem 30°; 8/(1/2) = base/(' + r('3') + '/2) ⇒ base = 8' + r('3') + ' cm.' }
        ],
        nivel3: [
          { enunciado: 'Num triângulo, <strong>Â = 45°</strong>, <strong>B̂ = 15°</strong> e o lado <strong>c = 12' + r('3') + '</strong> (oposto a Ĉ). Quanto mede o lado <strong>a</strong>?', opcoes: ['12' + r('2'), '12', '24', '6' + r('2')], correta: 0, explicacao: 'Ĉ = 180° − 60° = 120°; 12' + r('3') + '/(' + r('3') + '/2) = 24 ⇒ a = 24·(' + r('2') + '/2) = 12' + r('2') + '.' },
          { enunciado: 'Um observador vê uma ilha de dois pontos A e B distantes <strong>100 m</strong>, formando ângulos de <strong>30°</strong> em A e <strong>105°</strong> em B. Qual é a distância de B até a ilha?', opcoes: ['50' + r('2') + ' m', '100' + r('2') + ' m', '50' + r('3') + ' m', '100 m'], correta: 0, explicacao: 'Ângulo na ilha = 180° − 135° = 45°; 100/(' + r('2') + '/2) = d/(1/2) ⇒ d = 50' + r('2') + ' m.' },
          { enunciado: 'Em um triângulo inscrito num círculo de raio <strong>R = 8 cm</strong>, um dos ângulos mede <strong>150°</strong>. Quanto mede o lado oposto a esse ângulo?', opcoes: ['8 cm', '16 cm', '8' + r('3') + ' cm', '4 cm'], correta: 0, explicacao: 'a = 2R·sen 150° = 16·(1/2) = 8 cm.' },
          { enunciado: 'Num triângulo de lados <strong>a = 6</strong>, <strong>b = 6' + r('3') + '</strong> e <strong>Â = 30°</strong>, quais são os <strong>dois possíveis valores</strong> de <strong>B̂</strong> (caso ambíguo)?', opcoes: ['60° ou 120°', '30° ou 150°', '45° ou 135°', 'Apenas 60°'], correta: 0, explicacao: 'sen B̂ = ' + r('3') + '/2 ⇒ B̂ = 60° ou B̂ = 120° (ambos somam < 180° com 30°).' },
          { enunciado: 'Se a razão <strong>a / sen Â = 18 cm</strong>, qual é a <strong>área do círculo circunscrito</strong> a esse triângulo?', opcoes: ['81π cm<sup>2</sup>', '324π cm<sup>2</sup>', '18π cm<sup>2</sup>', '9π cm<sup>2</sup>'], correta: 0, explicacao: '2R = 18 ⇒ R = 9 cm ⇒ Área = πR<sup>2</sup> = 81π cm<sup>2</sup>.' },
          { enunciado: 'Num triângulo equilátero de lado <strong>6' + r('3') + ' cm</strong>, use a Lei dos Senos para achar o raio <strong>R</strong> do círculo circunscrito:', opcoes: ['6 cm', '3' + r('3') + ' cm', '12 cm', '9 cm'], correta: 0, explicacao: '6' + r('3') + '/(' + r('3') + '/2) = 12 = 2R ⇒ R = 6 cm.' },
          { enunciado: 'Num triângulo, <strong>sen Â = 0,6</strong>, <strong>sen B̂ = 0,8</strong> e <strong>a = 15 cm</strong>. Quanto mede o lado <strong>b</strong>?', opcoes: ['20 cm', '18 cm', '25 cm', '12 cm'], correta: 0, explicacao: '15/0,6 = 25 ⇒ b = 25 · 0,8 = 20 cm.' },
          { enunciado: 'Em um triângulo, <strong>a + b = 30</strong>, <strong>sen Â = 0,4</strong> e <strong>sen B̂ = 0,6</strong>. Quanto mede o lado <strong>a</strong>?', opcoes: ['12', '18', '15', '10'], correta: 0, explicacao: 'a/0,4 = b/0,6 = (a+b)/1,0 = 30 ⇒ a = 30 · 0,4 = 12.' },
          { enunciado: 'Uma circunferência tem comprimento <strong>20π cm</strong>. Qual é o comprimento do lado de um triângulo inscrito oposto a um ângulo de <strong>60°</strong>?', opcoes: ['10' + r('3') + ' cm', '20' + r('3') + ' cm', '10 cm', '5' + r('3') + ' cm'], correta: 0, explicacao: '2πR = 20π ⇒ 2R = 20 ⇒ a = 20·(' + r('3') + '/2) = 10' + r('3') + ' cm.' }
        ]
      }
    },

    'l7-painel-rev': {
      idAtividade: 'lab-mod-131-132-revisao-leis',
      titulo: 'Desafio: Lei dos Senos, Cossenos e Área Trigonométrica',
      tituloTop5: 'Desafio Revisão de Leis (Mód. 131–132)',
      banco: {
        nivel1: [
          { enunciado: 'Em um triângulo onde são dados <strong>dois lados e o ângulo entre eles (LAL)</strong>, qual ferramenta resolve o terceiro lado?', opcoes: ['Lei dos Cossenos', 'Lei dos Senos', 'Apenas Pitágoras', 'Teorema de Tales'], correta: 0, explicacao: 'No caso LAL, a² = b² + c² − 2bc·cos Â determina o lado oposto.' },
          { enunciado: 'Conhecendo <strong>dois ângulos e um lado (ALA)</strong>, qual lei é mais direta para achar outro lado?', opcoes: ['Lei dos Senos', 'Lei dos Cossenos', 'Fórmula de Heron', 'Pitágoras'], correta: 0, explicacao: 'Conhecendo dois ângulos achamos o terceiro e aplicamos a/sen Â = b/sen B̂.' },
          { enunciado: 'Conhecendo apenas os <strong>três lados (LLL)</strong> de um triângulo qualquer, para encontrar um ângulo usamos:', opcoes: ['Lei dos Cossenos', 'Lei dos Senos', 'Seno = CO/Hip', 'Semelhança AA'], correta: 0, explicacao: 'Isolamos cos Â = (b² + c² − a²)/(2bc).' },
          { enunciado: 'Qual é a fórmula da <strong>área trigonométrica</strong> dados os lados b, c e o ângulo Â entre eles?', opcoes: ['A = ' + fr('b·c·sen Â', '2'), 'A = b·c·sen Â', 'A = ' + fr('b·c·cos Â', '2'), 'A = b·c·tg Â'], correta: 0, explicacao: 'A altura vale c·sen Â, logo A = (b·c·sen Â)/2.' },
          { enunciado: 'Na Lei dos Senos, a razão constante <strong>a / sen Â</strong> equivale a:', opcoes: ['2R (diâmetro da circunferência circunscrita)', 'R (raio)', 'πR', 'Perímetro do triângulo'], correta: 0, explicacao: 'a/sen Â = b/sen B̂ = c/sen Ĉ = 2R.' },
          { enunciado: 'Calcule a área de um triângulo com lados <strong>6 cm e 10 cm</strong> e ângulo de <strong>30°</strong> entre eles:', opcoes: ['15 cm²', '30 cm²', '60 cm²', '15' + r('3') + ' cm²'], correta: 0, explicacao: 'A = (6 · 10 · 1/2)/2 = 15 cm².' },
          { enunciado: 'Quando o ângulo Â vale exatamente <strong>90°</strong>, a Lei dos Cossenos se reduz a:', opcoes: ['Teorema de Pitágoras (a² = b² + c²)', 'a = b + c', 'a² = b² − c²', 'a = 2bc'], correta: 0, explicacao: 'Como cos 90° = 0, o termo −2bc·cos Â desaparece.' },
          { enunciado: 'Qual é o valor de <strong>cos 120°</strong>, muito usado em triângulos obtusângulos?', opcoes: ['−' + fr('1', '2'), fr('1', '2'), '−' + fr(r('3'), '2'), '0'], correta: 0, explicacao: 'cos 120° = −cos 60° = −1/2.' },
          { enunciado: 'Qual é o valor de <strong>sen 150°</strong>?', opcoes: [fr('1', '2'), '−' + fr('1', '2'), fr(r('3'), '2'), '1'], correta: 0, explicacao: 'No 2º quadrante, o seno é positivo: sen 150° = sen 30° = 1/2.' }
        ],
        nivel2: [
          { enunciado: 'Dois lados de um triângulo medem <strong>5 e 8</strong> formando <strong>60°</strong>. Quanto mede o terceiro lado?', opcoes: ['7', '9', r('89'), '6'], correta: 0, explicacao: 'a² = 25 + 64 − 2·5·8·(1/2) = 89 − 40 = 49 ⇒ a = 7.' },
          { enunciado: 'Em um triângulo de lados <strong>3 e 5</strong> com ângulo obtuso de <strong>120°</strong> entre eles, o terceiro lado mede:', opcoes: ['7', '4', r('19'), '6'], correta: 0, explicacao: 'a² = 9 + 25 − 2·3·5·(−1/2) = 34 + 15 = 49 ⇒ a = 7.' },
          { enunciado: 'Num triângulo, <strong>a = 6</strong>, <strong>Â = 30°</strong> e <strong>B̂ = 45°</strong>. Quanto mede o lado <strong>b</strong>?', opcoes: ['6' + r('2'), '3' + r('2'), '12', '6' + r('3')], correta: 0, explicacao: '6/(1/2) = b/(√2/2) ⇒ 12 = 2b/√2 ⇒ b = 6√2.' },
          { enunciado: 'Um triângulo tem lados <strong>8 cm e 12 cm</strong> formando ângulo de <strong>60°</strong>. Qual é a sua área?', opcoes: ['24' + r('3') + ' cm²', '48' + r('3') + ' cm²', '48 cm²', '24 cm²'], correta: 0, explicacao: '(8 · 12 · √3/2)/2 = 24√3 cm².' },
          { enunciado: 'Um triângulo de lado <strong>a = 8 cm</strong> está inscrito em uma circunferência e o ângulo oposto mede <strong>30°</strong>. Qual é o raio <strong>R</strong>?', opcoes: ['8 cm', '16 cm', '4 cm', '4' + r('3') + ' cm'], correta: 0, explicacao: '2R = 8/sen 30° = 8/(1/2) = 16 ⇒ R = 8 cm.' },
          { enunciado: 'Um triângulo tem lados <strong>5, 7 e 8</strong>. Quanto vale o <strong>cosseno</strong> do ângulo oposto ao lado 7?', opcoes: [fr('1', '2'), '−' + fr('1', '2'), fr('1', '4'), fr('3', '4')], correta: 0, explicacao: '49 = 25 + 64 − 80·cos α ⇒ 80·cos α = 40 ⇒ cos α = 1/2 (60°).' },
          { enunciado: 'Se os lados de um triângulo medem <strong>10 cm e 14 cm</strong> com ângulo de <strong>150°</strong> entre eles, qual é a área?', opcoes: ['35 cm²', '70 cm²', '35' + r('3') + ' cm²', '140 cm²'], correta: 0, explicacao: '(10 · 14 · 1/2)/2 = 35 cm².' },
          { enunciado: 'Em um triângulo, <strong>a = 10</strong>, <strong>Â = 30°</strong> e <strong>B̂ = 90°</strong>. Qual é o valor de <strong>b</strong>?', opcoes: ['20', '10' + r('3'), '5', '15'], correta: 0, explicacao: '10/sen 30° = b/sen 90° ⇒ 20 = b/1 ⇒ b = 20.' },
          { enunciado: 'Em um triângulo, o ângulo entre os lados <strong>6 e 10</strong> é obtuso e seu cosseno vale <strong>−0,2</strong>. O terceiro lado mede:', opcoes: [r('160') + ' = 4' + r('10'), '8', '12', r('112')], correta: 0, explicacao: 'a² = 36 + 100 − 2·6·10·(−0,2) = 136 + 24 = 160 ⇒ a = 4√10.' }
        ],
        nivel3: [
          { enunciado: 'Dois lados consecutivos de um paralelogramo medem <strong>6 cm e 10 cm</strong> e formam ângulo de <strong>60°</strong>. Quanto mede a <strong>diagonal menor</strong>?', opcoes: ['2' + r('19') + ' cm', '14 cm', '8 cm', '4' + r('19') + ' cm'], correta: 0, explicacao: 'd² = 36 + 100 − 2·6·10·(1/2) = 76 ⇒ d = 2√19 cm.' },
          { enunciado: 'No mesmo paralelogramo (lados <strong>6 e 10</strong>, ângulo agudo <strong>60°</strong>), o ângulo obtuso vale <strong>120°</strong>. Quanto mede a <strong>diagonal maior</strong>?', opcoes: ['14 cm', '12 cm', '2' + r('19') + ' cm', '16 cm'], correta: 0, explicacao: 'D² = 36 + 100 − 2·6·10·(−1/2) = 196 ⇒ D = 14 cm.' },
          { enunciado: 'Um triângulo tem lados <strong>4, 5 e 6</strong>. Qual é o cosseno do <strong>maior ângulo</strong>?', opcoes: [fr('1', '8'), fr('1', '4'), '−' + fr('1', '8'), fr('3', '8')], correta: 0, explicacao: '36 = 16 + 25 − 40·cos γ ⇒ 40·cos γ = 5 ⇒ cos γ = 1/8.' },
          { enunciado: 'Um barco navega <strong>10 km</strong> ao leste, gira <strong>60°</strong> para o nordeste (ângulo interno <strong>120°</strong>) e anda mais <strong>6 km</strong>. A distância direta ao ponto de partida é:', opcoes: ['14 km', '16 km', '8 km', '12 km'], correta: 0, explicacao: 'd² = 100 + 36 − 2·10·6·(−1/2) = 196 ⇒ d = 14 km.' },
          { enunciado: 'Em um triângulo isósceles de lados iguais <strong>10 cm</strong> e ângulo do vértice <strong>120°</strong>, qual é a medida da base?', opcoes: ['10' + r('3') + ' cm', '10' + r('2') + ' cm', '20 cm', '15 cm'], correta: 0, explicacao: 'b² = 100 + 100 − 200·(−1/2) = 300 ⇒ b = 10√3 cm.' },
          { enunciado: 'A área de um triângulo é <strong>20' + r('3') + ' cm²</strong>, dois lados medem <strong>8 cm e 10 cm</strong> e o ângulo entre eles é agudo. Esse ângulo mede:', opcoes: ['60°', '30°', '45°', '75°'], correta: 0, explicacao: '(8·10·sen α)/2 = 20√3 ⇒ sen α = √3/2 ⇒ α = 60°.' },
          { enunciado: 'Em um triângulo equilátero inscrito em circunferência de raio <strong>R = 6 cm</strong>, qual é a medida do lado?', opcoes: ['6' + r('3') + ' cm', '12 cm', '6' + r('2') + ' cm', '9 cm'], correta: 0, explicacao: 'ℓ/sen 60° = 2R = 12 ⇒ ℓ = 12·(√3/2) = 6√3 cm.' },
          { enunciado: 'Um triângulo tem lados <strong>a = 7, b = 8 e c = 9</strong>. Usando cos Â = (64+81−49)/144 = 2/3, o seno de Â vale:', opcoes: [fr(r('5'), '3'), fr('1', '3'), fr(r('3'), '2'), fr('2', '3')], correta: 0, explicacao: 'sen²Â = 1 − 4/9 = 5/9 ⇒ sen Â = √5/3.' },
          { enunciado: 'Dois observadores A e B distam <strong>100 m</strong> e enxergam um balão C sob ângulos <strong>Â = 30°</strong> e <strong>B̂ = 105°</strong>. Qual é a distância <strong>BC</strong>?', opcoes: ['50' + r('2') + ' m', '100' + r('2') + ' m', '50 m', '50' + r('3') + ' m'], correta: 0, explicacao: 'Ĉ = 45°; 100/sen 45° = BC/sen 30° ⇒ BC = 50√2 m.' }
        ]
      }
    }
  };

  function montarDesafiosL7G8() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l7g8-desafio-box"></div><div id="l7g8-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l7g8-desafio-box',
        top5ContainerId: 'l7g8-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL7G8);
  window.CMAT_DESAFIOS_L7_G8 = CONFIGS;
})();
