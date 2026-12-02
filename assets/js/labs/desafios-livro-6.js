/* =========================================================================
   CMAT — Desafios Universais do Livro 6 • Grupo 7 (5 Laboratórios × 27q = 135q)
   Módulos 105, 108–109, 115, 116, 117–118
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function v(s) { return '<span class="m-var">' + s + '</span>'; }

  var CONFIGS = {
    'l6-painel-pc': {
      idAtividade: 'lab-mod-105-plano-cartesiano',
      titulo: 'Desafio: Sistema de Coordenadas Cartesianas',
      tituloTop5: 'Desafio do Plano Cartesiano (Mód. 105)',
      banco: {
        nivel1: [
          { enunciado: 'Em qual quadrante está localizado o ponto <strong>A(4; 3)</strong>?', opcoes: ['1º quadrante', '2º quadrante', '3º quadrante', '4º quadrante'], correta: 0, explicacao: 'No 1º quadrante, tanto a abscissa quanto a ordenada são positivas (x > 0 e y > 0).' },
          { enunciado: 'Em qual quadrante está localizado o ponto <strong>B(−5; 2)</strong>?', opcoes: ['2º quadrante', '1º quadrante', '3º quadrante', '4º quadrante'], correta: 0, explicacao: 'Com x < 0 e y > 0, o ponto pertence ao 2º quadrante.' },
          { enunciado: 'Em qual quadrante está localizado o ponto <strong>C(−3; −6)</strong>?', opcoes: ['3º quadrante', '2º quadrante', '4º quadrante', '1º quadrante'], correta: 0, explicacao: 'No 3º quadrante, ambas as coordenadas são negativas (x < 0 e y < 0).' },
          { enunciado: 'Em qual quadrante está localizado o ponto <strong>D(5; −1)</strong>?', opcoes: ['4º quadrante', '1º quadrante', '2º quadrante', '3º quadrante'], correta: 0, explicacao: 'Com x > 0 e y < 0, o ponto pertence ao 4º quadrante.' },
          { enunciado: 'Onde está localizado o ponto <strong>P(0; 7)</strong>?', opcoes: ['Sobre o eixo das ordenadas (eixo y)', 'Sobre o eixo das abscissas (eixo x)', 'No 1º quadrante', 'Na origem'], correta: 0, explicacao: 'Todo ponto com x = 0 e y ≠ 0 pertence ao eixo y.' },
          { enunciado: 'Onde está localizado o ponto <strong>Q(−4; 0)</strong>?', opcoes: ['Sobre o eixo das abscissas (eixo x)', 'Sobre o eixo das ordenadas (eixo y)', 'No 2º quadrante', 'No 3º quadrante'], correta: 0, explicacao: 'Todo ponto com y = 0 e x ≠ 0 pertence ao eixo x.' },
          { enunciado: 'No par ordenado <strong>(−2; 9)</strong>, qual é a <strong>abscissa</strong> e qual é a <strong>ordenada</strong>?', opcoes: ['Abscissa −2 e ordenada 9', 'Abscissa 9 e ordenada −2', 'Ambas valem −2', 'Abscissa 2 e ordenada −9'], correta: 0, explicacao: 'Em (x; y), o primeiro número é a abscissa (x) e o segundo é a ordenada (y).' },
          { enunciado: 'Quais são as coordenadas da <strong>origem</strong> do plano cartesiano?', opcoes: ['(0; 0)', '(1; 1)', '(0; 1)', '(1; 0)'], correta: 0, explicacao: 'A origem é a intersecção dos eixos x e y, dada por O(0; 0).' },
          { enunciado: 'Os pares ordenados <strong>(3; 5)</strong> e <strong>(5; 3)</strong> representam:', opcoes: ['Dois pontos distintos no plano', 'O mesmo ponto no plano', 'Pontos sobre o eixo x', 'Pontos em quadrantes diferentes'], correta: 0, explicacao: 'A ordem importa em pares ordenados: (3; 5) ≠ (5; 3).' }
        ],
        nivel2: [
          { enunciado: 'Qual é o ponto <strong>simétrico</strong> de <strong>P(4; −3)</strong> em relação ao <strong>eixo ' + v('x') + '</strong>?', opcoes: ['(4; 3)', '(−4; −3)', '(−4; 3)', '(−3; 4)'], correta: 0, explicacao: 'A simetria em relação ao eixo x mantém x e inverte o sinal de y: (4; 3).' },
          { enunciado: 'Qual é o ponto <strong>simétrico</strong> de <strong>P(4; −3)</strong> em relação ao <strong>eixo ' + v('y') + '</strong>?', opcoes: ['(−4; −3)', '(4; 3)', '(−4; 3)', '(3; −4)'], correta: 0, explicacao: 'A simetria em relação ao eixo y inverte o sinal de x e mantém y: (−4; −3).' },
          { enunciado: 'Qual é o ponto <strong>simétrico</strong> de <strong>M(−2; 5)</strong> em relação à <strong>origem</strong>?', opcoes: ['(2; −5)', '(2; 5)', '(−2; −5)', '(5; −2)'], correta: 0, explicacao: 'A simetria em relação à origem inverte ambos os sinais: (−x; −y) = (2; −5).' },
          { enunciado: 'Para que o ponto <strong>A(' + v('k') + ' − 3; 5)</strong> pertença ao <strong>eixo ' + v('y') + '</strong>, qual deve ser o valor de <span class="m-var">k</span>?', opcoes: ['3', '−3', '5', '0'], correta: 0, explicacao: 'No eixo y, a abscissa é zero: k − 3 = 0 ⇒ k = 3.' },
          { enunciado: 'Para que o ponto <strong>B(7; 2' + v('m') + ' + 8)</strong> pertença ao <strong>eixo ' + v('x') + '</strong>, qual deve ser o valor de <span class="m-var">m</span>?', opcoes: ['−4', '4', '−8', '7'], correta: 0, explicacao: 'No eixo x, a ordenada é zero: 2m + 8 = 0 ⇒ m = −4.' },
          { enunciado: 'Qual é a <strong>distância</strong> entre os pontos <strong>A(2; 5)</strong> e <strong>B(9; 5)</strong>?', opcoes: ['7', '11', '5', '3'], correta: 0, explicacao: 'Como possuem mesma ordenada, a distância é |9 − 2| = 7.' },
          { enunciado: 'Qual é o <strong>ponto médio</strong> do segmento de extremos <strong>A(2; 4)</strong> e <strong>B(8; 10)</strong>?', opcoes: ['(5; 7)', '(6; 6)', '(10; 14)', '(3; 7)'], correta: 0, explicacao: 'M = ((2 + 8)/2; (4 + 10)/2) = (5; 7).' },
          { enunciado: 'Se <strong>(2' + v('a') + '; ' + v('b') + ' − 1) = (10; 4)</strong>, então <span class="m-var">a</span> + <span class="m-var">b</span> vale:', opcoes: ['10', '9', '8', '14'], correta: 0, explicacao: '2a = 10 ⇒ a = 5; b − 1 = 4 ⇒ b = 5; logo a + b = 10.' },
          { enunciado: 'Um ponto sobre a <strong>bissetriz dos quadrantes ímpares</strong> (1º e 3º) sempre satisfaz:', opcoes: ['x = y', 'x = −y', 'x = 0', 'y = 0'], correta: 0, explicacao: 'Na bissetriz dos quadrantes ímpares, abscissa e ordenada são iguais (y = x).' }
        ],
        nivel3: [
          { enunciado: 'Qual é a distância entre <strong>A(1; 2)</strong> e <strong>B(4; 6)</strong> no plano cartesiano?', opcoes: ['5', '7', r('13'), '25'], correta: 0, explicacao: 'd = ' + r('(4−1)<sup>2</sup> + (6−2)<sup>2</sup>') + ' = ' + r('9 + 16') + ' = 5.' },
          { enunciado: 'Os vértices <strong>A(1; 1)</strong>, <strong>B(5; 1)</strong> e <strong>C(1; 4)</strong> formam um triângulo retângulo. Qual é sua <strong>área</strong>?', opcoes: ['6 u.a.', '12 u.a.', '10 u.a.', '8 u.a.'], correta: 0, explicacao: 'Base AB = 4 e altura AC = 3 ⇒ Área = (4 · 3)/2 = 6 u.a.' },
          { enunciado: 'Um retângulo tem vértices consecutivos em <strong>(−2; 1)</strong>, <strong>(3; 1)</strong> e <strong>(3; 5)</strong>. Quais são as coordenadas do <strong>4º vértice</strong>?', opcoes: ['(−2; 5)', '(5; −2)', '(−2; 4)', '(2; 5)'], correta: 0, explicacao: 'Mantém x = −2 do primeiro vértice e y = 5 do terceiro: (−2; 5).' },
          { enunciado: 'Para quais valores de <span class="m-var">k</span> o ponto <strong>P(' + v('k') + ' − 2; 6 − ' + v('k') + ')</strong> está no <strong>1º quadrante</strong>?', opcoes: ['2 &lt; k &lt; 6', 'k &gt; 6', 'k &lt; 2', '−2 &lt; k &lt; 6'], correta: 0, explicacao: 'Exigimos k − 2 > 0 (k > 2) e 6 − k > 0 (k < 6) ⇒ 2 < k < 6.' },
          { enunciado: 'Se <strong>M(3; 4)</strong> é o ponto médio de <strong>A(1; 2)</strong> e <strong>B(' + v('x') + '; ' + v('y') + ')</strong>, quais são as coordenadas de <strong>B</strong>?', opcoes: ['(5; 6)', '(2; 3)', '(4; 6)', '(6; 8)'], correta: 0, explicacao: '(1 + x)/2 = 3 ⇒ x = 5; (2 + y)/2 = 4 ⇒ y = 6.' },
          { enunciado: 'Qual é a distância do ponto <strong>P(−6; 8)</strong> até a <strong>origem O(0; 0)</strong>?', opcoes: ['10', '14', '2', '100'], correta: 0, explicacao: 'd = ' + r('(−6)<sup>2</sup> + 8<sup>2</sup>') + ' = ' + r('36 + 64') + ' = 10.' },
          { enunciado: 'Um ponto pertence à <strong>bissetriz dos quadrantes pares</strong> (2º e 4º) e tem abscissa <strong>−7</strong>. Qual é sua ordenada?', opcoes: ['7', '−7', '0', '14'], correta: 0, explicacao: 'Na bissetriz dos quadrantes pares, y = −x ⇒ y = −(−7) = 7.' },
          { enunciado: 'Qual é o <strong>perímetro</strong> do quadrado com vértices opostos em <strong>(0; 0)</strong> e <strong>(4; 4)</strong>?', opcoes: ['16', '8', '4' + r('2'), '32'], correta: 0, explicacao: 'Lado paralelo aos eixos mede 4 ⇒ Perímetro = 4 · 4 = 16.' },
          { enunciado: 'Se o produto das coordenadas de um ponto é <strong>negativo</strong> (<span class="m-var">x</span> · <span class="m-var">y</span> &lt; 0), ele pode estar apenas nos quadrantes:', opcoes: ['2º ou 4º', '1º ou 3º', '1º ou 2º', '3º ou 4º'], correta: 0, explicacao: 'x e y têm sinais opostos somente no 2º (−, +) e no 4º (+, −) quadrantes.' }
        ]
      }
    },

    'l6-painel-f1': {
      idAtividade: 'lab-mod-108-109-funcao-1grau',
      titulo: 'Desafio: Função Polinomial do 1º Grau',
      tituloTop5: 'Desafio da Função do 1º Grau (Mód. 108–109)',
      banco: {
        nivel1: [
          { enunciado: 'Na função <strong>f(' + v('x') + ') = 3' + v('x') + ' − 5</strong>, quais são o coeficiente angular (<span class="m-var">a</span>) e o coeficiente linear (<span class="m-var">b</span>)?', opcoes: ['a = 3 e b = −5', 'a = −5 e b = 3', 'a = 3 e b = 5', 'a = 1 e b = −5'], correta: 0, explicacao: 'Em f(x) = ax + b, o termo que multiplica x é a = 3 e o termo independente é b = −5.' },
          { enunciado: 'Qual é o valor de <strong>f(4)</strong> para a função <strong>f(' + v('x') + ') = 2' + v('x') + ' + 1</strong>?', opcoes: ['9', '7', '8', '10'], correta: 0, explicacao: 'f(4) = 2·4 + 1 = 8 + 1 = 9.' },
          { enunciado: 'A função <strong>f(' + v('x') + ') = −4' + v('x') + ' + 7</strong> é classificada como:', opcoes: ['Decrescente', 'Crescente', 'Constante', 'Quadrática'], correta: 0, explicacao: 'Como o coeficiente angular é negativo (a = −4 < 0), a função é decrescente.' },
          { enunciado: 'Em qual ponto o gráfico de <strong>y = 5' + v('x') + ' − 8</strong> corta o <strong>eixo ' + v('y') + '</strong>?', opcoes: ['(0; −8)', '(−8; 0)', '(0; 5)', '(5; −8)'], correta: 0, explicacao: 'O corte no eixo y ocorre sempre em (0; b) = (0; −8).' },
          { enunciado: 'Qual é o <strong>zero (raiz)</strong> da função <strong>f(' + v('x') + ') = 2' + v('x') + ' − 10</strong>?', opcoes: ['5', '−5', '10', '2'], correta: 0, explicacao: '2x − 10 = 0 ⇒ 2x = 10 ⇒ x = 5.' },
          { enunciado: 'O gráfico de toda função polinomial do 1º grau <strong>y = ' + v('ax') + ' + ' + v('b') + '</strong> (<span class="m-var">a</span> ≠ 0) é:', opcoes: ['Uma reta oblíqua', 'Uma parábola', 'Uma reta horizontal', 'Uma circunferência'], correta: 0, explicacao: 'Com a ≠ 0, o gráfico é sempre uma reta inclinada (oblíqua).' },
          { enunciado: 'Uma função do 1º grau com <strong>' + v('b') + ' = 0</strong> (do tipo <strong>y = ' + v('ax') + '</strong>) passa obrigatoriamente pela:', opcoes: ['Origem (0; 0)', 'Reta y = 1', 'Ordenada (0; a)', 'Abscissa (a; 0)'], correta: 0, explicacao: 'Se b = 0, então f(0) = a·0 = 0, passando sempre por (0; 0).' },
          { enunciado: 'Qual é o <strong>zero</strong> da função <strong>f(' + v('x') + ') = −3' + v('x') + ' + 12</strong>?', opcoes: ['4', '−4', '12', '3'], correta: 0, explicacao: '−3x + 12 = 0 ⇒ 3x = 12 ⇒ x = 4.' },
          { enunciado: 'Se <strong>f(' + v('x') + ') = 6</strong> para todo <span class="m-var">x</span> real, dizemos que a função é:', opcoes: ['Constante (reta horizontal)', 'Crescente', 'Decrescente', 'Linear passando na origem'], correta: 0, explicacao: 'Com a = 0, y permanece sempre igual a 6 (reta paralela ao eixo x).' }
        ],
        nivel2: [
          { enunciado: 'Em <strong>f(' + v('x') + ') = 3' + v('x') + ' − 4</strong>, qual é o valor de <span class="m-var">x</span> tal que <strong>f(' + v('x') + ') = 11</strong>?', opcoes: ['5', '3', '7', '29'], correta: 0, explicacao: '3x − 4 = 11 ⇒ 3x = 15 ⇒ x = 5.' },
          { enunciado: 'Uma reta passa pelos pontos <strong>(0; 4)</strong> e <strong>(2; 10)</strong>. Qual é sua lei de formação?', opcoes: ['y = 3x + 4', 'y = 6x + 4', 'y = 3x + 2', 'y = 2x + 4'], correta: 0, explicacao: 'b = 4 e a = (10 − 4)/(2 − 0) = 3 ⇒ y = 3x + 4.' },
          { enunciado: 'Uma corrida de táxi cobra <strong>R$ 6,00</strong> de bandeirada mais <strong>R$ 2,50</strong> por km. Quanto custa uma corrida de <strong>8 km</strong>?', opcoes: ['R$ 26,00', 'R$ 20,00', 'R$ 22,50', 'R$ 30,00'], correta: 0, explicacao: 'C(8) = 2,5 · 8 + 6 = 20 + 6 = R$ 26,00.' },
          { enunciado: 'Para quais valores de <span class="m-var">x</span> a função <strong>f(' + v('x') + ') = 2' + v('x') + ' − 6</strong> assume valores <strong>positivos</strong> (f(x) &gt; 0)?', opcoes: ['x &gt; 3', 'x &lt; 3', 'x &gt; −3', 'x &gt; 6'], correta: 0, explicacao: '2x − 6 > 0 ⇒ 2x > 6 ⇒ x > 3.' },
          { enunciado: 'Qual é o coeficiente angular da reta que passa por <strong>A(1; 3)</strong> e <strong>B(5; 11)</strong>?', opcoes: ['2', '4', '8', fr('1', '2')], correta: 0, explicacao: 'a = (11 − 3)/(5 − 1) = 8/4 = 2.' },
          { enunciado: 'Para qual valor de <span class="m-var">k</span> a função <strong>f(' + v('x') + ') = (' + v('k') + ' − 5)' + v('x') + ' + 2</strong> é <strong>crescente</strong>?', opcoes: ['k &gt; 5', 'k &lt; 5', 'k = 5', 'k &gt; −5'], correta: 0, explicacao: 'Para ser crescente, exigimos a > 0 ⇒ k − 5 > 0 ⇒ k > 5.' },
          { enunciado: 'A reta <strong>y = −' + v('x') + ' + 5</strong> corta o eixo <span class="m-var">x</span> e o eixo <span class="m-var">y</span> nos pontos:', opcoes: ['(5; 0) e (0; 5)', '(−5; 0) e (0; 5)', '(5; 0) e (0; −5)', '(1; 0) e (0; 5)'], correta: 0, explicacao: 'Zero: −x + 5 = 0 ⇒ (5; 0); corte em y: (0; 5).' },
          { enunciado: 'Qual é o ponto de intersecção das retas <strong>y = 2' + v('x') + ' + 1</strong> e <strong>y = ' + v('x') + ' + 4</strong>?', opcoes: ['(3; 7)', '(2; 5)', '(4; 9)', '(1; 3)'], correta: 0, explicacao: '2x + 1 = x + 4 ⇒ x = 3; y = 3 + 4 = 7.' },
          { enunciado: 'Duas retas <strong>y = 4' + v('x') + ' − 1</strong> e <strong>y = 4' + v('x') + ' + 7</strong> possuem o mesmo coeficiente angular. Graficamente, elas são:', opcoes: ['Paralelas distintas', 'Perpendiculares', 'Concorrentes na origem', 'Coincidentes'], correta: 0, explicacao: 'Mesmo a = 4 e diferentes b (−1 ≠ 7) caracterizam retas paralelas distintas.' }
        ],
        nivel3: [
          { enunciado: 'Determine a lei da função do 1º grau sabendo que <strong>f(2) = 7</strong> e <strong>f(5) = 16</strong>:', opcoes: ['f(x) = 3x + 1', 'f(x) = 3x + 2', 'f(x) = 2x + 3', 'f(x) = 4x − 1'], correta: 0, explicacao: 'a = (16 − 7)/(5 − 2) = 3; 3·2 + b = 7 ⇒ b = 1 ⇒ f(x) = 3x + 1.' },
          { enunciado: 'Um reservatório com <strong>500 L</strong> esvazia à taxa constante de <strong>25 L/min</strong>. Após quantos minutos ele ficará vazio?', opcoes: ['20 min', '25 min', '15 min', '10 min'], correta: 0, explicacao: 'V(t) = 500 − 25t = 0 ⇒ 25t = 500 ⇒ t = 20 min.' },
          { enunciado: 'Qual é a <strong>área do triângulo</strong> formado pela reta <strong>y = −2' + v('x') + ' + 8</strong> com os eixos coordenados?', opcoes: ['16 u.a.', '32 u.a.', '8 u.a.', '12 u.a.'], correta: 0, explicacao: 'Cortes em (4; 0) e (0; 8) ⇒ Área = (4 · 8)/2 = 16 u.a.' },
          { enunciado: 'Para quais valores de <span class="m-var">x</span> a função <strong>f(' + v('x') + ') = −3' + v('x') + ' + 15</strong> é <strong>negativa</strong> (f(x) &lt; 0)?', opcoes: ['x &gt; 5', 'x &lt; 5', 'x &gt; −5', 'x &lt; −5'], correta: 0, explicacao: '−3x + 15 < 0 ⇒ −3x < −15 ⇒ x > 5 (inverte a desigualdade ao dividir por −3).' },
          { enunciado: 'Uma empresa tem custo fixo de <strong>R$ 400</strong> e custo de <strong>R$ 12</strong> por unidade. Se vende cada unidade por <strong>R$ 20</strong>, quantas unidades precisa vender para igualar receita e custo?', opcoes: ['50 unidades', '40 unidades', '25 unidades', '80 unidades'], correta: 0, explicacao: '20x = 400 + 12x ⇒ 8x = 400 ⇒ x = 50 unidades.' },
          { enunciado: 'A reta que passa por <strong>(−1; 5)</strong> e <strong>(3; −3)</strong> tem qual coeficiente linear <span class="m-var">b</span>?', opcoes: ['3', '−2', '5', '1'], correta: 0, explicacao: 'a = (−3 − 5)/(3 − (−1)) = −8/4 = −2; −2(−1) + b = 5 ⇒ b = 3.' },
          { enunciado: 'Se <strong>f(' + v('x') + ') = ' + v('ax') + ' + ' + v('b') + '</strong> satisfaz <strong>f(0) = −2</strong> e tem zero em <strong>' + v('x') + ' = 4</strong>, qual é o valor de <strong>f(6)</strong>?', opcoes: ['1', '2', '4', '0'], correta: 0, explicacao: 'b = −2; 4a − 2 = 0 ⇒ a = 1/2; f(6) = (1/2)·6 − 2 = 1.' },
          { enunciado: 'Em uma função afim, quando <span class="m-var">x</span> aumenta <strong>3 unidades</strong>, <span class="m-var">y</span> diminui <strong>12 unidades</strong>. Qual é o coeficiente angular <span class="m-var">a</span>?', opcoes: ['−4', '4', '−3', '−9'], correta: 0, explicacao: 'a = Δy / Δx = −12 / 3 = −4.' },
          { enunciado: 'O ponto <strong>(2; 9)</strong> pertence à reta <strong>y = ' + v('kx') + ' + 1</strong>. Qual é o zero dessa função?', opcoes: ['−' + fr('1', '4'), fr('1', '4'), '−4', '4'], correta: 0, explicacao: '2k + 1 = 9 ⇒ k = 4 ⇒ 4x + 1 = 0 ⇒ x = −1/4.' }
        ]
      }
    },

    'l6-painel-zq': {
      idAtividade: 'lab-mod-115-zeros-quadratica',
      titulo: 'Desafio: Zeros da Função Quadrática',
      tituloTop5: 'Desafio de Zeros da Quadrática (Mód. 115)',
      banco: {
        nivel1: [
          { enunciado: 'Os <strong>zeros (raízes)</strong> de uma função quadrática correspondem graficamente aos pontos em que a parábola corta o:', opcoes: ['Eixo das abscissas (eixo x)', 'Eixo das ordenadas (eixo y)', 'Eixo de simetria apenas', '1º quadrante sempre'], correta: 0, explicacao: 'Zeros ocorrem quando f(x) = 0, ou seja, sobre o eixo x.' },
          { enunciado: 'Quando <strong>Δ &gt; 0</strong>, a parábola corta o eixo <span class="m-var">x</span> em:', opcoes: ['2 pontos distintos', 'Apenas 1 ponto (tangência)', 'Nenhum ponto', '3 pontos'], correta: 0, explicacao: 'Δ > 0 produz duas raízes reais distintas, gerando dois cortes no eixo x.' },
          { enunciado: 'Quando <strong>Δ = 0</strong>, a parábola:', opcoes: ['Tangencia o eixo x em 1 único ponto', 'Corta o eixo x em 2 pontos', 'Não toca o eixo x', 'Vira uma reta'], correta: 0, explicacao: 'Com Δ = 0, há raiz real dupla e o vértice fica exatamente sobre o eixo x.' },
          { enunciado: 'Quando <strong>Δ &lt; 0</strong>, quantos pontos a parábola tem em comum com o eixo <span class="m-var">x</span>?', opcoes: ['Nenhum (0 pontos)', '1 ponto', '2 pontos', 'Infinitos'], correta: 0, explicacao: 'Com Δ < 0 não há raízes reais, logo a parábola não intercepta o eixo x.' },
          { enunciado: 'Quais são os zeros de <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 9</strong>?', opcoes: ['−3 e 3', '0 e 9', 'Apenas 3', '−9 e 9'], correta: 0, explicacao: 'x<sup>2</sup> − 9 = 0 ⇒ x = ±3.' },
          { enunciado: 'Quais são os zeros de <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 5' + v('x') + '</strong>?', opcoes: ['0 e 5', '−5 e 5', '1 e 5', '0 e −5'], correta: 0, explicacao: 'x(x − 5) = 0 ⇒ x = 0 ou x = 5.' },
          { enunciado: 'Quais são os zeros de <strong>f(' + v('x') + ') = (' + v('x') + ' − 2)(' + v('x') + ' − 6)</strong>?', opcoes: ['2 e 6', '−2 e −6', '2 e −6', '8 e 12'], correta: 0, explicacao: 'Na forma fatorada, os zeros anulam cada fator: x = 2 e x = 6.' },
          { enunciado: 'Em qual ponto a parábola <strong>y = ' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 7</strong> corta o <strong>eixo ' + v('y') + '</strong>?', opcoes: ['(0; 7)', '(7; 0)', '(0; −4)', '(0; 1)'], correta: 0, explicacao: 'O termo independente c = 7 dá o ponto de corte no eixo y: (0; 7).' },
          { enunciado: 'A função <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> + 4</strong> possui quantos zeros reais?', opcoes: ['Nenhum', 'Dois (−2 e 2)', 'Um (apenas 2)', 'Um (apenas 0)'], correta: 0, explicacao: 'x<sup>2</sup> + 4 = 0 ⇒ x<sup>2</sup> = −4, sem solução real (Δ = −16 < 0).' }
        ],
        nivel2: [
          { enunciado: 'Quais são os zeros da função <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 7' + v('x') + ' + 10</strong>?', opcoes: ['2 e 5', '−2 e −5', '1 e 10', '−2 e 5'], correta: 0, explicacao: 'S = 7 e P = 10 ⇒ zeros 2 e 5.' },
          { enunciado: 'Quais são os zeros de <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> + 2' + v('x') + ' − 15</strong>?', opcoes: ['−5 e 3', '5 e −3', '−5 e −3', '15 e −1'], correta: 0, explicacao: 'S = −2 e P = −15 ⇒ −5 e 3.' },
          { enunciado: 'Em qual ponto a parábola <strong>y = ' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 9</strong> tangencia o eixo <span class="m-var">x</span>?', opcoes: ['(3; 0)', '(−3; 0)', '(9; 0)', '(6; 0)'], correta: 0, explicacao: '(x − 3)<sup>2</sup> = 0 ⇒ raiz dupla x = 3 ⇒ ponto (3; 0).' },
          { enunciado: 'Qual é a <strong>soma</strong> dos zeros da função <strong>f(' + v('x') + ') = 2' + v('x') + '<sup>2</sup> − 10' + v('x') + ' + 8</strong>?', opcoes: ['5', '−5', '10', '4'], correta: 0, explicacao: 'x₁ + x₂ = −b/a = 10/2 = 5.' },
          { enunciado: 'Qual é o <strong>produto</strong> dos zeros de <strong>f(' + v('x') + ') = 3' + v('x') + '<sup>2</sup> − 6' + v('x') + ' − 18</strong>?', opcoes: ['−6', '6', '−18', '2'], correta: 0, explicacao: 'x₁ · x₂ = c/a = −18/3 = −6.' },
          { enunciado: 'Quais são os zeros de <strong>f(' + v('x') + ') = −' + v('x') + '<sup>2</sup> + 4' + v('x') + ' + 5</strong>?', opcoes: ['−1 e 5', '1 e −5', '1 e 5', '−1 e −5'], correta: 0, explicacao: 'x<sup>2</sup> − 4x − 5 = 0 ⇒ (x − 5)(x + 1) = 0 ⇒ −1 e 5.' },
          { enunciado: 'Uma parábola tem concavidade para cima (<strong>a = 1</strong>) e zeros em <strong>−2</strong> e <strong>4</strong>. Qual é sua lei?', opcoes: ['y = x<sup>2</sup> − 2x − 8', 'y = x<sup>2</sup> + 2x − 8', 'y = x<sup>2</sup> − 2x + 8', 'y = x<sup>2</sup> − 6x + 8'], correta: 0, explicacao: 'S = 2, P = −8 ⇒ y = x<sup>2</sup> − 2x − 8.' },
          { enunciado: 'Para qual valor de <span class="m-var">c</span> a parábola <strong>y = ' + v('x') + '<sup>2</sup> − 8' + v('x') + ' + ' + v('c') + '</strong> tangencia o eixo <span class="m-var">x</span>?', opcoes: ['16', '8', '64', '4'], correta: 0, explicacao: 'Δ = 64 − 4c = 0 ⇒ c = 16.' },
          { enunciado: 'Qual é a distância entre os dois zeros de <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 4' + v('x') + ' − 12</strong>?', opcoes: ['8', '4', '6', '12'], correta: 0, explicacao: 'Zeros são −2 e 6; distância = |6 − (−2)| = 8.' }
        ],
        nivel3: [
          { enunciado: 'Para quais valores de <span class="m-var">k</span> a função <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + ' + v('k') + '</strong> <strong>não corta</strong> o eixo <span class="m-var">x</span>?', opcoes: ['k &gt; 9', 'k &lt; 9', 'k = 9', 'k &gt; 36'], correta: 0, explicacao: 'Δ = 36 − 4k < 0 ⇒ 4k > 36 ⇒ k > 9.' },
          { enunciado: 'Uma parábola corta o eixo <span class="m-var">x</span> em <strong>(1; 0)</strong> e <strong>(5; 0)</strong> e corta o eixo <span class="m-var">y</span> em <strong>(0; 10)</strong>. Qual é o valor do coeficiente <span class="m-var">a</span>?', opcoes: ['2', '1', '−2', '5'], correta: 0, explicacao: 'y = a(x − 1)(x − 5); em x = 0: 5a = 10 ⇒ a = 2.' },
          { enunciado: 'Quais são os zeros da função <strong>f(' + v('x') + ') = 2' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 2</strong>?', opcoes: ['2 e ' + fr('1', '2'), '2 e −' + fr('1', '2'), '4 e 1', '−2 e ' + fr('1', '2')], correta: 0, explicacao: 'Δ = 25 − 16 = 9; x = (5 ± 3)/4 ⇒ 2 e 1/2.' },
          { enunciado: 'A função <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 6</strong> assume valores <strong>negativos</strong> (abaixo do eixo x) para:', opcoes: ['2 &lt; x &lt; 3', 'x &lt; 2 ou x &gt; 3', 'x &gt; 3 apenas', 'x &lt; 2 apenas'], correta: 0, explicacao: 'Com a > 0, f(x) < 0 ocorre entre as raízes: 2 < x < 3.' },
          { enunciado: 'Se <strong>f(' + v('x') + ') = −' + v('x') + '<sup>2</sup> + 6' + v('x') + ' − 5</strong>, para quais valores de <span class="m-var">x</span> temos <strong>f(' + v('x') + ') &gt; 0</strong>?', opcoes: ['1 &lt; x &lt; 5', 'x &lt; 1 ou x &gt; 5', '−5 &lt; x &lt; −1', 'x &gt; 5 apenas'], correta: 0, explicacao: 'Zeros 1 e 5; com a < 0, a parábola fica acima do eixo x entre as raízes: 1 < x < 5.' },
          { enunciado: 'Um projétil segue a altura <strong>h(t) = −5t<sup>2</sup> + 20t</strong> (em metros). Em qual instante <strong>t &gt; 0</strong> ele retorna ao solo?', opcoes: ['4 s', '2 s', '5 s', '20 s'], correta: 0, explicacao: '−5t(t − 4) = 0 ⇒ t = 0 (saída) ou t = 4 s (retorno).' },
          { enunciado: 'Uma parábola tem zeros <strong>−3</strong> e <strong>5</strong> e passa por <strong>(1; −16)</strong>. Qual é o valor de <span class="m-var">a</span>?', opcoes: ['1', '2', '−1', '4'], correta: 0, explicacao: 'y = a(x + 3)(x − 5); em (1; −16): a(4)(−4) = −16 ⇒ −16a = −16 ⇒ a = 1.' },
          { enunciado: 'Para quais valores de <span class="m-var">m</span> a função <strong>f(' + v('x') + ') = ' + v('m') + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 2</strong> (<span class="m-var">m</span> ≠ 0) tem <strong>dois zeros reais distintos</strong>?', opcoes: ['m &lt; 2 (e m ≠ 0)', 'm &gt; 2', 'm = 2', 'm &lt; 8'], correta: 0, explicacao: 'Δ = 16 − 8m > 0 ⇒ 8m < 16 ⇒ m < 2 (com m ≠ 0).' },
          { enunciado: 'Se os zeros de <strong>y = ' + v('x') + '<sup>2</sup> + ' + v('bx') + ' + ' + v('c') + '</strong> são <strong>−1</strong> e <strong>7</strong>, qual é a abscissa do ponto médio entre eles?', opcoes: ['3', '4', '6', '−3'], correta: 0, explicacao: '(−1 + 7)/2 = 3 (que coincide exatamente com o xᵥ do vértice).' }
        ]
      }
    },

    'l6-painel-vp': {
      idAtividade: 'lab-mod-116-vertice-parabola',
      titulo: 'Desafio: Vértice e Eixo de Simetria da Parábola',
      tituloTop5: 'Desafio do Vértice da Parábola (Mód. 116)',
      banco: {
        nivel1: [
          { enunciado: 'Na função quadrática <strong>f(' + v('x') + ') = ' + v('ax') + '<sup>2</sup> + ' + v('bx') + ' + ' + v('c') + '</strong>, quando <strong>a &gt; 0</strong>, a concavidade é voltada para:', opcoes: ['Cima (o vértice é ponto de mínimo)', 'Baixo (o vértice é ponto de máximo)', 'A direita', 'A esquerda'], correta: 0, explicacao: 'Com a > 0, a parábola abre para cima e o vértice é o ponto mais baixo (mínimo).' },
          { enunciado: 'Quando <strong>a &lt; 0</strong>, o vértice da parábola é sempre um ponto de:', opcoes: ['Máximo', 'Mínimo', 'Inflexão', 'Intersecção com y'], correta: 0, explicacao: 'Com a < 0, a concavidade é para baixo e o vértice é o ponto mais alto (máximo).' },
          { enunciado: 'Qual é a fórmula da abscissa do vértice <strong>x<sub>v</sub></strong>?', opcoes: ['x<sub>v</sub> = −' + fr('b', '2a'), 'x<sub>v</sub> = ' + fr('b', '2a'), 'x<sub>v</sub> = −' + fr('Δ', '4a'), 'x<sub>v</sub> = −' + fr('b', 'a')], correta: 0, explicacao: 'A abscissa do vértice é xᵥ = −b/(2a).' },
          { enunciado: 'Qual é a fórmula da ordenada do vértice <strong>y<sub>v</sub></strong>?', opcoes: ['y<sub>v</sub> = −' + fr('Δ', '4a'), 'y<sub>v</sub> = ' + fr('Δ', '4a'), 'y<sub>v</sub> = −' + fr('b', '2a'), 'y<sub>v</sub> = −' + fr('Δ', '2a')], correta: 0, explicacao: 'A ordenada do vértice é yᵥ = −Δ/(4a) = f(xᵥ).' },
          { enunciado: 'Qual é o vértice da parábola <strong>y = ' + v('x') + '<sup>2</sup></strong>?', opcoes: ['(0; 0)', '(1; 1)', '(0; 1)', '(1; 0)'], correta: 0, explicacao: 'Em y = x<sup>2</sup>, b = 0 e c = 0 ⇒ V(0; 0).' },
          { enunciado: 'Qual é a abscissa do vértice <strong>x<sub>v</sub></strong> de <strong>y = ' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 5</strong>?', opcoes: ['3', '−3', '6', '5'], correta: 0, explicacao: 'xᵥ = −(−6)/(2·1) = 6/2 = 3.' },
          { enunciado: 'Qual é o vértice da parábola <strong>y = ' + v('x') + '<sup>2</sup> + 4</strong>?', opcoes: ['(0; 4)', '(4; 0)', '(2; 0)', '(0; −4)'], correta: 0, explicacao: 'xᵥ = 0 e yᵥ = 0<sup>2</sup> + 4 = 4 ⇒ V(0; 4).' },
          { enunciado: 'A reta vertical que passa pelo vértice dividindo a parábola em duas metades espelhadas chama-se:', opcoes: ['Eixo de simetria (x = x<sub>v</sub>)', 'Eixo das abscissas', 'Bissetriz', 'Tangente horizontal'], correta: 0, explicacao: 'A reta x = xᵥ é o eixo de simetria da parábola.' },
          { enunciado: 'Qual é a abscissa do vértice <strong>x<sub>v</sub></strong> de <strong>y = −' + v('x') + '<sup>2</sup> + 8' + v('x') + ' − 7</strong>?', opcoes: ['4', '−4', '8', '−8'], correta: 0, explicacao: 'xᵥ = −8/(2·(−1)) = −8/(−2) = 4.' }
        ],
        nivel2: [
          { enunciado: 'Quais são as coordenadas do vértice de <strong>y = ' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 3</strong>?', opcoes: ['(2; −1)', '(2; 1)', '(−2; −1)', '(4; 3)'], correta: 0, explicacao: 'xᵥ = 4/2 = 2; yᵥ = 2<sup>2</sup> − 4·2 + 3 = −1 ⇒ V(2; −1).' },
          { enunciado: 'Quais são as coordenadas do vértice de <strong>y = −' + v('x') + '<sup>2</sup> + 6' + v('x') + ' − 5</strong>?', opcoes: ['(3; 4)', '(3; −4)', '(−3; 4)', '(6; −5)'], correta: 0, explicacao: 'xᵥ = −6/(−2) = 3; yᵥ = −9 + 18 − 5 = 4 ⇒ V(3; 4).' },
          { enunciado: 'Quais são as coordenadas do vértice de <strong>y = 2' + v('x') + '<sup>2</sup> − 8' + v('x') + ' + 10</strong>?', opcoes: ['(2; 2)', '(2; 10)', '(4; 2)', '(−2; 2)'], correta: 0, explicacao: 'xᵥ = 8/4 = 2; yᵥ = 2·4 − 8·2 + 10 = 2 ⇒ V(2; 2).' },
          { enunciado: 'Qual é o <strong>conjunto imagem</strong> da função <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 7</strong>?', opcoes: ['{y ∈ ℝ | y ≥ 3}', '{y ∈ ℝ | y ≤ 3}', '{y ∈ ℝ | y ≥ 2}', '{y ∈ ℝ | y ≥ 7}'], correta: 0, explicacao: 'xᵥ = 2, yᵥ = 4 − 8 + 7 = 3; como a > 0, Im(f) = [3, +∞).' },
          { enunciado: 'Qual é o <strong>conjunto imagem</strong> de <strong>f(' + v('x') + ') = −' + v('x') + '<sup>2</sup> + 2' + v('x') + ' + 8</strong>?', opcoes: ['{y ∈ ℝ | y ≤ 9}', '{y ∈ ℝ | y ≥ 9}', '{y ∈ ℝ | y ≤ 8}', '{y ∈ ℝ | y ≤ 1}'], correta: 0, explicacao: 'xᵥ = 1, yᵥ = −1 + 2 + 8 = 9; como a < 0, Im(f) = (−∞, 9].' },
          { enunciado: 'Uma parábola tem zeros em <strong>x = 1</strong> e <strong>x = 9</strong>. Qual é a equação do seu <strong>eixo de simetria</strong>?', opcoes: ['x = 5', 'x = 4', 'x = 10', 'x = 8'], correta: 0, explicacao: 'O eixo de simetria passa pelo ponto médio dos zeros: x = (1 + 9)/2 = 5.' },
          { enunciado: 'Se o vértice da parábola é <strong>V(3; −2)</strong> e o ponto <strong>(1; 2)</strong> pertence ao gráfico, qual é o seu ponto <strong>simétrico</strong>?', opcoes: ['(5; 2)', '(−1; 2)', '(4; 2)', '(5; −2)'], correta: 0, explicacao: '1 está 2 unidades à esquerda de xᵥ = 3; o simétrico está 2 unidades à direita: (3 + 2; 2) = (5; 2).' },
          { enunciado: 'Para a função <strong>y = ' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 8</strong>, em qual intervalo ela é <strong>crescente</strong>?', opcoes: ['x &gt; 3', 'x &lt; 3', 'x &gt; 6', 'x &gt; −1'], correta: 0, explicacao: 'Com a > 0, a função cresce à direita do vértice (xᵥ = 3), ou seja, para x > 3.' },
          { enunciado: 'Qual é o vértice da função escrita na forma canônica <strong>y = (' + v('x') + ' − 5)<sup>2</sup> + 2</strong>?', opcoes: ['(5; 2)', '(−5; 2)', '(5; −2)', '(2; 5)'], correta: 0, explicacao: 'Em y = a(x − xᵥ)<sup>2</sup> + yᵥ, lemos diretamente V(5; 2).' }
        ],
        nivel3: [
          { enunciado: 'O vértice de <strong>y = ' + v('x') + '<sup>2</sup> + ' + v('bx') + ' + ' + v('c') + '</strong> é <strong>V(2; −5)</strong>. Quais são os valores de <span class="m-var">b</span> e <span class="m-var">c</span>?', opcoes: ['b = −4 e c = −1', 'b = 4 e c = −1', 'b = −4 e c = 5', 'b = −2 e c = −5'], correta: 0, explicacao: '−b/2 = 2 ⇒ b = −4; y(2) = 4 − 8 + c = −5 ⇒ c = −1.' },
          { enunciado: 'Se o valor <strong>mínimo</strong> de <strong>f(' + v('x') + ') = ' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + ' + v('k') + '</strong> é igual a <strong>4</strong>, quanto vale <span class="m-var">k</span>?', opcoes: ['13', '9', '5', '10'], correta: 0, explicacao: 'xᵥ = 3; f(3) = 9 − 18 + k = 4 ⇒ k − 9 = 4 ⇒ k = 13.' },
          { enunciado: 'Se o valor <strong>máximo</strong> de <strong>f(' + v('x') + ') = −' + v('x') + '<sup>2</sup> + 4' + v('x') + ' + ' + v('m') + '</strong> é <strong>10</strong>, quanto vale <span class="m-var">m</span>?', opcoes: ['6', '14', '4', '10'], correta: 0, explicacao: 'xᵥ = 2; f(2) = −4 + 8 + m = 10 ⇒ m + 4 = 10 ⇒ m = 6.' },
          { enunciado: 'Qual é o vértice de <strong>y = 3' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 1</strong>?', opcoes: ['(1; −2)', '(1; 2)', '(−1; −2)', '(2; 1)'], correta: 0, explicacao: 'xᵥ = 6/6 = 1; yᵥ = 3 − 6 + 1 = −2 ⇒ V(1; −2).' },
          { enunciado: 'Uma parábola tem vértice <strong>V(1; 8)</strong> e passa por <strong>(3; 0)</strong>. Qual é o valor de <span class="m-var">a</span>?', opcoes: ['−2', '2', '−4', '−1'], correta: 0, explicacao: 'y = a(x − 1)<sup>2</sup> + 8; em (3; 0): 4a + 8 = 0 ⇒ a = −2.' },
          { enunciado: 'A função <strong>f(' + v('x') + ') = −2' + v('x') + '<sup>2</sup> + 12' + v('x') + ' − 10</strong> é <strong>decrescente</strong> para:', opcoes: ['x &gt; 3', 'x &lt; 3', 'x &gt; 6', 'x &lt; −3'], correta: 0, explicacao: 'Com a < 0, a função decresce à direita do vértice: xᵥ = −12/(−4) = 3 ⇒ x > 3.' },
          { enunciado: 'Qual é a distância do vértice de <strong>y = ' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 5</strong> até a origem O(0; 0)?', opcoes: ['5', '7', '4', '3'], correta: 0, explicacao: 'V(3; −4) ⇒ d = ' + r('3<sup>2</sup> + (−4)<sup>2</sup>') + ' = ' + r('9 + 16') + ' = 5.' },
          { enunciado: 'Qual é o valor de <span class="m-var">k</span> para que o vértice de <strong>y = ' + v('x') + '<sup>2</sup> − 2' + v('kx') + ' + 16</strong> esteja sobre o <strong>eixo ' + v('x') + '</strong> (com <span class="m-var">k</span> &gt; 0)?', opcoes: ['4', '8', '16', '2'], correta: 0, explicacao: 'Vértice no eixo x ⇒ Δ = 0 ⇒ 4k<sup>2</sup> − 64 = 0 ⇒ k = 4.' },
          { enunciado: 'Os pontos <strong>(−2; 7)</strong> e <strong>(6; 7)</strong> pertencem a uma parábola. Qual é o valor de <strong>x<sub>v</sub></strong>?', opcoes: ['2', '4', '3', '7'], correta: 0, explicacao: 'Pontos de mesma ordenada são simétricos em relação ao eixo: xᵥ = (−2 + 6)/2 = 2.' }
        ]
      }
    },

    'l6-painel-ot': {
      idAtividade: 'lab-mod-117-118-otimizacao',
      titulo: 'Desafio: Problemas de Máximo e Mínimo',
      tituloTop5: 'Desafio de Otimização Quadrática (Mód. 117–118)',
      banco: {
        nivel1: [
          { enunciado: 'Num problema de altura máxima <strong>h(t) = −t<sup>2</sup> + 6t</strong>, o que representa <strong>x<sub>v</sub></strong> e o que representa <strong>y<sub>v</sub></strong>?', opcoes: ['x<sub>v</sub> é o tempo até o ápice; y<sub>v</sub> é a altura máxima', 'x<sub>v</sub> é a altura máxima; y<sub>v</sub> é o tempo', 'Ambos medem a altura máxima', 'y<sub>v</sub> é o alcance horizontal'], correta: 0, explicacao: 'A variável independente (t) dá o instante do extremo; a dependente (h) dá o valor máximo.' },
          { enunciado: 'Uma bola é lançada com altura <strong>h(t) = −t<sup>2</sup> + 6t</strong> (em metros). Em quantos segundos ela atinge a <strong>altura máxima</strong>?', opcoes: ['3 s', '6 s', '9 s', '2 s'], correta: 0, explicacao: 'tᵥ = −6/(2·(−1)) = 3 s.' },
          { enunciado: 'Na mesma função <strong>h(t) = −t<sup>2</sup> + 6t</strong>, qual é a <strong>altura máxima</strong> atingida pela bola?', opcoes: ['9 m', '3 m', '6 m', '12 m'], correta: 0, explicacao: 'h(3) = −3<sup>2</sup> + 6·3 = −9 + 18 = 9 m.' },
          { enunciado: 'O custo de produção é <strong>C(x) = x<sup>2</sup> − 8x + 20</strong>. Para quantas unidades o custo é <strong>mínimo</strong>?', opcoes: ['4 unidades', '8 unidades', '20 unidades', '2 unidades'], correta: 0, explicacao: 'xᵥ = −(−8)/2 = 4 unidades.' },
          { enunciado: 'Qual é o <strong>custo mínimo</strong> em <strong>C(x) = x<sup>2</sup> − 8x + 20</strong>?', opcoes: ['4', '20', '8', '16'], correta: 0, explicacao: 'C(4) = 16 − 32 + 20 = 4.' },
          { enunciado: 'Um retângulo tem perímetro <strong>20 m</strong>. Se um lado mede <span class="m-var">x</span>, quanto mede o outro lado?', opcoes: ['10 − x', '20 − x', '10 + x', '20 − 2x'], correta: 0, explicacao: 'Semiperímetro = 20/2 = 10 ⇒ outro lado = 10 − x.' },
          { enunciado: 'Qual função representa a <strong>área</strong> de um retângulo de lados <span class="m-var">x</span> e <strong>10 − ' + v('x') + '</strong>?', opcoes: ['A(x) = −x<sup>2</sup> + 10x', 'A(x) = x<sup>2</sup> + 10x', 'A(x) = 10x − 2x<sup>2</sup>', 'A(x) = 20 − 2x'], correta: 0, explicacao: 'A(x) = x(10 − x) = −x<sup>2</sup> + 10x.' },
          { enunciado: 'Para qual valor de <span class="m-var">x</span> a área <strong>A(x) = −x<sup>2</sup> + 10x</strong> é <strong>máxima</strong>?', opcoes: ['x = 5 m', 'x = 10 m', 'x = 25 m', 'x = 2 m'], correta: 0, explicacao: 'xᵥ = −10/(−2) = 5 m (o retângulo vira um quadrado 5 × 5).' },
          { enunciado: 'Entre todos os retângulos de perímetro fixo, qual formato possui sempre a <strong>maior área possível</strong>?', opcoes: ['O quadrado', 'O retângulo mais fino possível', 'O retângulo de base tripla da altura', 'Todos têm a mesma área'], correta: 0, explicacao: 'A área x(p/2 − x) atinge o máximo quando os dois lados são iguais (quadrado).' }
        ],
        nivel2: [
          { enunciado: 'Com <strong>24 m</strong> de cerca, deseja-se cercar um canteiro retangular (4 lados). Qual é a <strong>área máxima</strong> possível?', opcoes: ['36 m<sup>2</sup>', '24 m<sup>2</sup>', '48 m<sup>2</sup>', '144 m<sup>2</sup>'], correta: 0, explicacao: 'Semiperímetro 12 m ⇒ quadrado 6 × 6 ⇒ Área máxima = 36 m<sup>2</sup>.' },
          { enunciado: 'Um foguete sobe segundo <strong>h(t) = −5t<sup>2</sup> + 30t</strong> (em metros). Qual é a <strong>altura máxima</strong> atingida?', opcoes: ['45 m', '30 m', '90 m', '15 m'], correta: 0, explicacao: 'tᵥ = 30/10 = 3 s; h(3) = −5·9 + 30·3 = −45 + 90 = 45 m.' },
          { enunciado: 'O lucro diário de uma loja é <strong>L(x) = −2x<sup>2</sup> + 40x − 120</strong>. Quantas peças geram o <strong>lucro máximo</strong>?', opcoes: ['10 peças', '20 peças', '40 peças', '80 peças'], correta: 0, explicacao: 'xᵥ = −40/(2·(−2)) = 10 peças.' },
          { enunciado: 'Qual é o <strong>lucro máximo</strong> obtido com <strong>L(x) = −2x<sup>2</sup> + 40x − 120</strong>?', opcoes: ['R$ 80', 'R$ 200', 'R$ 120', 'R$ 40'], correta: 0, explicacao: 'L(10) = −2(100) + 400 − 120 = 80.' },
          { enunciado: 'A temperatura em um forno varia conforme <strong>T(t) = t<sup>2</sup> − 10t + 45</strong> (em °C). Qual é a <strong>temperatura mínima</strong> atingida?', opcoes: ['20 °C', '5 °C', '45 °C', '25 °C'], correta: 0, explicacao: 'tᵥ = 5; T(5) = 25 − 50 + 45 = 20 °C.' },
          { enunciado: 'Dois números têm <strong>soma 14</strong>. Qual é o <strong>maior produto</strong> possível entre eles?', opcoes: ['49', '48', '56', '28'], correta: 0, explicacao: 'P(x) = x(14 − x) tem máximo em x = 7 ⇒ P = 7 · 7 = 49.' },
          { enunciado: 'Dois números têm <strong>diferença 8</strong>. Qual é o <strong>menor produto</strong> possível entre eles?', opcoes: ['−16', '−8', '0', '−64'], correta: 0, explicacao: 'y = x − 8 ⇒ P(x) = x<sup>2</sup> − 8x; mínimo em x = 4 ⇒ P(4) = 16 − 32 = −16.' },
          { enunciado: 'Uma bola é chutada do solo e segue <strong>h(t) = −0,5t<sup>2</sup> + 4t</strong>. Em qual instante ela atinge o ponto mais alto e qual é essa altura?', opcoes: ['t = 4 s e h = 8 m', 't = 8 s e h = 4 m', 't = 2 s e h = 6 m', 't = 4 s e h = 16 m'], correta: 0, explicacao: 'tᵥ = −4/(−1) = 4 s; h(4) = −0,5(16) + 16 = 8 m.' },
          { enunciado: 'Um objeto cai em trajetória <strong>h(t) = −t<sup>2</sup> + 4t + 12</strong> (partindo de 12 m). Qual é a <strong>altura máxima</strong> atingida?', opcoes: ['16 m', '12 m', '20 m', '14 m'], correta: 0, explicacao: 'tᵥ = 2 s; h(2) = −4 + 8 + 12 = 16 m.' }
        ],
        nivel3: [
          { enunciado: 'Um fazendeiro tem <strong>40 m</strong> de tela para cercar um terreno retangular <strong>aproveitando um muro pronto</strong> em um dos lados (cerca apenas 3 lados). Qual é a <strong>área máxima</strong>?', opcoes: ['200 m<sup>2</sup>', '100 m<sup>2</sup>', '400 m<sup>2</sup>', '160 m<sup>2</sup>'], correta: 0, explicacao: 'Lados x, x e 40 − 2x ⇒ A(x) = 40x − 2x<sup>2</sup>; xᵥ = 10 m ⇒ A(10) = 200 m<sup>2</sup>.' },
          { enunciado: 'Um cinema vende <strong>100 ingressos</strong> a <strong>R$ 20</strong>. A cada <strong>R$ 1</strong> de desconto, vende <strong>10 ingressos a mais</strong>. Qual preço maximiza a receita?', opcoes: ['R$ 15', 'R$ 10', 'R$ 18', 'R$ 12'], correta: 0, explicacao: 'R(x) = (20 − x)(100 + 10x) = −10x<sup>2</sup> + 100x + 2000; xᵥ = 5 ⇒ preço = 20 − 5 = R$ 15.' },
          { enunciado: 'Na situação do cinema acima, qual é a <strong>receita máxima</strong> obtida com o preço ótimo?', opcoes: ['R$ 2.250', 'R$ 2.000', 'R$ 2.500', 'R$ 2.100'], correta: 0, explicacao: 'Com x = 5: preço R$ 15 e 150 ingressos ⇒ 15 × 150 = R$ 2.250.' },
          { enunciado: 'A trajetória de um jato d’água é <strong>y = −0,2x<sup>2</sup> + 2x</strong> (x e y em metros). Qual é a <strong>altura máxima</strong> e o <strong>alcance horizontal</strong>?', opcoes: ['Altura 5 m e alcance 10 m', 'Altura 10 m e alcance 5 m', 'Altura 2,5 m e alcance 10 m', 'Altura 5 m e alcance 5 m'], correta: 0, explicacao: 'xᵥ = 2/0,4 = 5 m ⇒ yᵥ = 5 m; zeros em 0 e 10 m ⇒ alcance 10 m.' },
          { enunciado: 'Um arco parabólico tem vão (largura na base) de <strong>12 m</strong> e altura máxima de <strong>9 m</strong> no centro. Com origem no centro da base, qual é a lei do arco?', opcoes: ['y = −' + fr('1', '4') + 'x<sup>2</sup> + 9', 'y = −x<sup>2</sup> + 9', 'y = −' + fr('1', '2') + 'x<sup>2</sup> + 9', 'y = −' + fr('1', '4') + 'x<sup>2</sup> + 12'], correta: 0, explicacao: 'y = ax<sup>2</sup> + 9 passando por (6; 0): 36a + 9 = 0 ⇒ a = −1/4.' },
          { enunciado: 'No arco parabólico acima (<strong>y = −' + fr('1', '4') + 'x<sup>2</sup> + 9</strong>), qual é a altura do arco a <strong>2 m</strong> do centro?', opcoes: ['8 m', '7 m', '6 m', '5 m'], correta: 0, explicacao: 'y(2) = −(1/4)·4 + 9 = −1 + 9 = 8 m.' },
          { enunciado: 'Qual é o valor mínimo da soma dos quadrados de dois números cuja soma é <strong>10</strong> (ou seja, minimizar <strong>x<sup>2</sup> + (10 − x)<sup>2</sup></strong>)?', opcoes: ['50', '25', '100', '40'], correta: 0, explicacao: 'S(x) = 2x<sup>2</sup> − 20x + 100; xᵥ = 5 ⇒ S(5) = 25 + 25 = 50.' },
          { enunciado: 'Uma ponte tem cabo parabólico <strong>y = 0,05x<sup>2</sup> − x + 8</strong> (em metros). Qual é a <strong>menor distância</strong> do cabo até a pista (eixo x)?', opcoes: ['3 m', '8 m', '5 m', '10 m'], correta: 0, explicacao: 'xᵥ = 1/(0,1) = 10 m; y(10) = 0,05(100) − 10 + 8 = 3 m.' },
          { enunciado: 'Com <strong>60 m</strong> de tela, divide-se um curral retangular em <strong>2 baias iguais</strong> por uma divisória interna paralela aos lados de medida <span class="m-var">x</span> (3 segmentos de x e 2 de y). Qual é a <strong>área máxima total</strong>?', opcoes: ['150 m<sup>2</sup>', '225 m<sup>2</sup>', '300 m<sup>2</sup>', '180 m<sup>2</sup>'], correta: 0, explicacao: '3x + 2y = 60 ⇒ y = 30 − 1,5x ⇒ A(x) = 30x − 1,5x<sup>2</sup>; xᵥ = 10 m ⇒ A(10) = 150 m<sup>2</sup>.' }
        ]
      }
    }
  };

  function montarDesafiosL6() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l6-desafio-box"></div><div id="l6-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l6-desafio-box',
        top5ContainerId: 'l6-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL6);
  window.CMAT_DESAFIOS_L6 = CONFIGS;
})();
