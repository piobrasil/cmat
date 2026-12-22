/* =========================================================================
   CMAT — Desafios Universais do Livro 6 • Grupo 7 (11 Laboratórios × 27q = 297q)
   Módulos 103–104, 105, 106–107, 108–109, 110–111, 112–113, 114, 115, 116, 117–118, 119–120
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
    },

    'l6-painel-fn': {
      idAtividade: 'lab-mod-103-104-funcao-nocoes',
      titulo: 'Desafio: Função — Noções Elementares',
      tituloTop5: 'Desafio Noções de Função (Mód. 103–104)',
      banco: {
        nivel1: [
          { enunciado: 'Para que uma relação de A em B seja uma <strong>função</strong>, todo elemento de A deve ter:', opcoes: ['Exatamente uma única imagem em B', 'Pelo menos duas imagens em B', 'A mesma imagem que outro elemento', 'Nenhuma imagem'], correta: 0, explicacao: 'Definição de função: cada entrada x ∈ A possui uma única saída y ∈ B.' },
          { enunciado: 'Na função <strong>f(x) = 3x + 2</strong>, quanto vale <strong>f(4)</strong>?', opcoes: ['14', '12', '9', '10'], correta: 0, explicacao: 'f(4) = 3·4 + 2 = 14.' },
          { enunciado: 'No diagrama de flechas f: A → B, o conjunto de partida <strong>A</strong> chama-se:', opcoes: ['Domínio', 'Contradomínio', 'Imagem', 'Raiz'], correta: 0, explicacao: 'A é o domínio, B é o contradomínio e os atingidos formam a imagem.' },
          { enunciado: 'O conjunto formado apenas pelos elementos de B que recebem flechas chama-se:', opcoes: ['Conjunto Imagem', 'Domínio', 'Par ordenado', 'Coeficiente'], correta: 0, explicacao: 'Im(f) ⊆ B contém apenas as saídas efetivamente obtidas.' },
          { enunciado: 'Pelo <strong>teste da reta vertical</strong>, um gráfico representa uma função quando toda reta vertical o corta em:', opcoes: ['No máximo 1 ponto', 'Exatamente 2 pontos', 'Pelo menos 2 pontos', '3 pontos'], correta: 0, explicacao: 'Dois cortes para o mesmo x violam a unicidade da imagem.' },
          { enunciado: 'Dada <strong>f(x) = x² − 1</strong>, quanto vale <strong>f(−3)</strong>?', opcoes: ['8', '−10', '−7', '10'], correta: 0, explicacao: '(−3)² − 1 = 9 − 1 = 8.' },
          { enunciado: 'Se <strong>f(x) = 2x − 5</strong> e <strong>f(k) = 7</strong>, qual é o valor de <strong>k</strong>?', opcoes: ['6', '1', '9', '4'], correta: 0, explicacao: '2k − 5 = 7 ⇒ 2k = 12 ⇒ k = 6.' },
          { enunciado: 'Qual relação abaixo <strong>NÃO</strong> pode ser representada como função de x?', opcoes: ['Uma circunferência x² + y² = 9', 'Uma reta inclinada y = 2x + 1', 'Uma parábola y = x²', 'Uma reta horizontal y = 4'], correta: 0, explicacao: 'A circunferência falha no teste da reta vertical (2 cortes).' },
          { enunciado: 'Em uma corrida de táxi cujo valor depende da distância percorrida, a <strong>variável independente (x)</strong> é:', opcoes: ['A distância percorrida', 'O valor pago', 'A cor do carro', 'O troco'], correta: 0, explicacao: 'O preço varia em função da distância.' }
        ],
        nivel2: [
          { enunciado: 'Se <strong>f(x) = x² − 2x</strong> e domínio D = {−1, 0, 1, 2}, qual é o <strong>conjunto imagem Im(f)</strong>?', opcoes: ['{−1, 0, 3}', '{−1, 0, 1, 2}', '{0, 3}', '{−3, −1, 0}'], correta: 0, explicacao: 'f(−1)=3, f(0)=0, f(1)=−1, f(2)=0 ⇒ Im = {−1, 0, 3}.' },
          { enunciado: 'Dada <strong>f(x) = 2x + 3</strong>, quanto vale <strong>f(5) − f(2)</strong>?', opcoes: ['6', '3', '9', '13'], correta: 0, explicacao: 'f(5) = 13 e f(2) = 7 ⇒ 13 − 7 = 6.' },
          { enunciado: 'Qual é o domínio natural (em ℝ) da função <strong>f(x) = ' + fr('1', 'x − 4') + '</strong>?', opcoes: ['ℝ − {4}', 'ℝ − {−4}', 'ℝ', 'x > 4'], correta: 0, explicacao: 'O denominador não pode ser zero: x − 4 ≠ 0 ⇒ x ≠ 4.' },
          { enunciado: 'Para <strong>f(x) = ' + r('x − 3') + '</strong> em ℝ, o domínio é:', opcoes: ['x ≥ 3', 'x > 3', 'x ≤ 3', 'x ≠ 3'], correta: 0, explicacao: 'O radicando deve ser não negativo: x − 3 ≥ 0.' },
          { enunciado: 'Se <strong>f(2x) = 4x + 6</strong>, quanto vale <strong>f(10)</strong>?', opcoes: ['26', '46', '20', '16'], correta: 0, explicacao: 'Fazendo 2x = 10 ⇒ x = 5 ⇒ f(10) = 4·5 + 6 = 26.' },
          { enunciado: 'Qual conjunto de pares ordenados <strong>NÃO</strong> define uma função?', opcoes: ['{(1, 2), (1, 3), (2, 4)}', '{(1, 2), (2, 2), (3, 2)}', '{(0, 1), (1, 0), (2, 3)}', '{(−1, 5), (0, 5), (1, 4)}'], correta: 0, explicacao: 'O elemento 1 tem duas saídas distintas (2 e 3).' },
          { enunciado: 'Na função <strong>f(x) = ax + 3</strong>, sabendo que <strong>f(2) = 11</strong>, o valor de <strong>a</strong> é:', opcoes: ['4', '7', '2', '5'], correta: 0, explicacao: '2a + 3 = 11 ⇒ a = 4.' },
          { enunciado: 'Se <strong>f(x) = x² + 1</strong>, qual é o valor de <strong>f(f(1))</strong>?', opcoes: ['5', '2', '4', '3'], correta: 0, explicacao: 'f(1) = 2 ⇒ f(2) = 2² + 1 = 5.' },
          { enunciado: 'A lei de uma função satisfaz <strong>f(x + 1) = f(x) + 3</strong> e <strong>f(0) = 2</strong>. Quanto vale <strong>f(3)</strong>?', opcoes: ['11', '8', '9', '12'], correta: 0, explicacao: 'f(1)=5, f(2)=8, f(3)=11.' }
        ],
        nivel3: [
          { enunciado: 'Qual é o domínio real da função <strong>f(x) = ' + fr(r('x − 2'), 'x − 5') + '</strong>?', opcoes: ['x ≥ 2 e x ≠ 5', 'x ≥ 2', 'x > 5', 'x ≠ 2 e x ≠ 5'], correta: 0, explicacao: 'Precisa x − 2 ≥ 0 (raiz real) e x − 5 ≠ 0 (denominador).' },
          { enunciado: 'Uma função <strong>par</strong> satisfaz f(−x) = f(x). Qual das funções abaixo é par?', opcoes: ['f(x) = x² + 3', 'f(x) = 2x + 1', 'f(x) = x³', 'f(x) = x − 2'], correta: 0, explicacao: '(−x)² + 3 = x² + 3 = f(x).' },
          { enunciado: 'Se <strong>f(x) = 2x − 1</strong> e <strong>g(x) = x²</strong>, quanto vale <strong>f(g(3))</strong>?', opcoes: ['17', '25', '18', '15'], correta: 0, explicacao: 'g(3) = 9 ⇒ f(9) = 2·9 − 1 = 17.' },
          { enunciado: 'Para que valores de x temos <strong>f(x) = 2x − 4</strong> e <strong>g(x) = x + 1</strong> com <strong>f(x) = g(x)</strong>?', opcoes: ['x = 5', 'x = 3', 'x = 4', 'x = 6'], correta: 0, explicacao: '2x − 4 = x + 1 ⇒ x = 5.' },
          { enunciado: 'Quantas funções diferentes existem de um conjunto A com <strong>2 elementos</strong> em B com <strong>3 elementos</strong>?', opcoes: ['9', '6', '8', '5'], correta: 0, explicacao: 'Cada elemento de A tem 3 opções em B: 3 × 3 = 9.' },
          { enunciado: 'Se <strong>f(x) = (x + 1)/(x − 1)</strong>, quanto vale <strong>f(3) · f(2)</strong>?', opcoes: ['6', '4', '3', '5'], correta: 0, explicacao: 'f(3) = 4/2 = 2; f(2) = 3/1 = 3 ⇒ 2 · 3 = 6.' },
          { enunciado: 'Se <strong>f(x) = x² − 4x + 5</strong>, qual é o menor valor possível do conjunto imagem Im(f)?', opcoes: ['1', '5', '0', '−4'], correta: 0, explicacao: 'f(x) = (x − 2)² + 1 ≥ 1.' },
          { enunciado: 'Dada <strong>f(x + 2) = 3x − 1</strong>, qual é a expressão simplificada de <strong>f(x)</strong>?', opcoes: ['3x − 7', '3x + 5', '3x − 3', '3x − 5'], correta: 0, explicacao: 'Substituindo x por x − 2: 3(x − 2) − 1 = 3x − 7.' },
          { enunciado: 'Se f(x) = ax + b cumpre <strong>f(0) = 5</strong> e <strong>f(3) = −4</strong>, quanto vale <strong>f(1)</strong>?', opcoes: ['2', '−1', '3', '1'], correta: 0, explicacao: 'b = 5; 3a + 5 = −4 ⇒ a = −3 ⇒ f(1) = −3 + 5 = 2.' }
        ]
      }
    },

    'l6-painel-afim': {
      idAtividade: 'lab-mod-106-107-funcao-1grau',
      titulo: 'Desafio: Função Polinomial do 1º Grau',
      tituloTop5: 'Desafio Função Afim (Mód. 106–107)',
      banco: {
        nivel1: [
          { enunciado: 'Na função afim <strong>f(x) = 5x − 3</strong>, os coeficientes angular (a) e linear (b) são:', opcoes: ['a = 5 e b = −3', 'a = −3 e b = 5', 'a = 5 e b = 3', 'a = 3 e b = −5'], correta: 0, explicacao: 'Comparando com f(x) = ax + b: a = 5 e b = −3.' },
          { enunciado: 'Uma função f(x) = ax + b é chamada de <strong>crescente</strong> quando:', opcoes: ['a > 0', 'a < 0', 'b > 0', 'a = 0'], correta: 0, explicacao: 'O sinal do coeficiente angular a determina crescimento ou decrescimento.' },
          { enunciado: 'Qual é a <strong>raiz (zero)</strong> da função <strong>f(x) = 2x − 8</strong>?', opcoes: ['x = 4', 'x = −4', 'x = 8', 'x = 2'], correta: 0, explicacao: '2x − 8 = 0 ⇒ x = 4.' },
          { enunciado: 'Em que ponto o gráfico de <strong>f(x) = −3x + 7</strong> corta o eixo vertical <strong>Oy</strong>?', opcoes: ['(0, 7)', '(7, 0)', '(0, −3)', '(−3, 0)'], correta: 0, explicacao: 'Quando x = 0, f(0) = b = 7 ⇒ ponto (0, 7).' },
          { enunciado: 'Quando <strong>b = 0</strong> e <strong>a ≠ 0</strong> (f(x) = ax), a função é chamada de:', opcoes: ['Função linear', 'Função constante', 'Função quadrática', 'Função nula'], correta: 0, explicacao: 'Toda função linear passa pela origem (0, 0).' },
          { enunciado: 'Um táxi cobra <strong>R$ 6,00 fixos</strong> mais <strong>R$ 3,00 por km</strong>. Qual é a lei do preço P(x)?', opcoes: ['P(x) = 3x + 6', 'P(x) = 6x + 3', 'P(x) = 9x', 'P(x) = 3x − 6'], correta: 0, explicacao: 'Parcela fixa = b = 6; taxa por km = a = 3.' },
          { enunciado: 'A função <strong>f(x) = −4x + 1</strong> é:', opcoes: ['Decrescente', 'Crescente', 'Constante', 'Linear'], correta: 0, explicacao: 'Como a = −4 < 0, a função é decrescente.' },
          { enunciado: 'Se <strong>f(x) = 4</strong> para todo x real, ela é uma função:', opcoes: ['Constante', 'Linear', 'Identidade', 'Quadrática'], correta: 0, explicacao: 'Quando a = 0, a reta é horizontal y = 4.' },
          { enunciado: 'Na função identidade <strong>f(x) = x</strong>, quanto vale f(−7)?', opcoes: ['−7', '7', '0', '1'], correta: 0, explicacao: 'f(x) = x sempre devolve a própria entrada.' }
        ],
        nivel2: [
          { enunciado: 'Qual é a raiz da função <strong>f(x) = −3x + 12</strong>?', opcoes: ['x = 4', 'x = −4', 'x = 12', 'x = 3'], correta: 0, explicacao: '−3x + 12 = 0 ⇒ x = 4.' },
          { enunciado: 'Qual é a lei da função afim cujo gráfico passa por <strong>(0, 2)</strong> e <strong>(3, 11)</strong>?', opcoes: ['f(x) = 3x + 2', 'f(x) = 2x + 3', 'f(x) = 9x + 2', 'f(x) = 4x + 2'], correta: 0, explicacao: 'b = 2; a = (11 − 2)/(3 − 0) = 3 ⇒ f(x) = 3x + 2.' },
          { enunciado: 'Para que valor de <strong>m</strong> a função <strong>f(x) = (m − 3)x + 5</strong> é crescente?', opcoes: ['m > 3', 'm < 3', 'm = 3', 'm > −5'], correta: 0, explicacao: 'Precisamos de a > 0 ⇒ m − 3 > 0 ⇒ m > 3.' },
          { enunciado: 'Num plano de celular de R$ 40 fixos + R$ 2 por GB extra, uma conta de <strong>R$ 56</strong> usou quantos GB extras?', opcoes: ['8 GB', '16 GB', '6 GB', '10 GB'], correta: 0, explicacao: '40 + 2x = 56 ⇒ 2x = 16 ⇒ x = 8 GB.' },
          { enunciado: 'A função afim satisfaz <strong>f(1) = 4</strong> e <strong>f(4) = 13</strong>. Quanto vale <strong>f(6)</strong>?', opcoes: ['19', '17', '21', '18'], correta: 0, explicacao: 'a = (13−4)/(4−1) = 3; b = 1 ⇒ f(6) = 18 + 1 = 19.' },
          { enunciado: 'O ponto de interseção das retas <strong>y = 2x + 1</strong> e <strong>y = −x + 7</strong> é:', opcoes: ['(2, 5)', '(3, 4)', '(1, 3)', '(2, 6)'], correta: 0, explicacao: '2x + 1 = −x + 7 ⇒ 3x = 6 ⇒ x = 2, y = 5.' },
          { enunciado: 'Se <strong>f(x) = ax + b</strong> é decrescente e corta Oy acima da origem, então:', opcoes: ['a < 0 e b > 0', 'a > 0 e b > 0', 'a < 0 e b < 0', 'a > 0 e b < 0'], correta: 0, explicacao: 'Decrescente ⇒ a < 0; acima de (0,0) ⇒ b > 0.' },
          { enunciado: 'Em uma função afim, quando x aumenta <strong>2 unidades</strong>, y aumenta <strong>10 unidades</strong>. Qual é o coeficiente <strong>a</strong>?', opcoes: ['5', '20', '2', '8'], correta: 0, explicacao: 'a = Δy / Δx = 10 / 2 = 5.' },
          { enunciado: 'Para qual valor de x a função <strong>f(x) = 3x − 9</strong> assume valor <strong>positivo</strong>?', opcoes: ['x > 3', 'x < 3', 'x ≥ 3', 'x > 9'], correta: 0, explicacao: '3x − 9 > 0 ⇒ x > 3.' }
        ],
        nivel3: [
          { enunciado: 'Dois planos de internet: A = <strong>60 + 2x</strong> e B = <strong>30 + 5x</strong>. A partir de quantos GB extras o plano A fica mais barato?', opcoes: ['Acima de 10 GB', 'Abaixo de 10 GB', 'Acima de 15 GB', 'Acima de 6 GB'], correta: 0, explicacao: '60 + 2x < 30 + 5x ⇒ 30 < 3x ⇒ x > 10.' },
          { enunciado: 'Uma caixa d’água de 1000 L esvazia a <strong>40 L/min</strong>. Em quanto tempo restam exatamente <strong>280 L</strong>?', opcoes: ['18 min', '25 min', '15 min', '20 min'], correta: 0, explicacao: '1000 − 40t = 280 ⇒ 40t = 720 ⇒ t = 18 min.' },
          { enunciado: 'A temperatura em °F relaciona-se com °C por <strong>F = 1,8C + 32</strong>. Qual temperatura tem o mesmo número em °C e °F?', opcoes: ['−40', '0', '−32', '32'], correta: 0, explicacao: 'x = 1,8x + 32 ⇒ −0,8x = 32 ⇒ x = −40.' },
          { enunciado: 'Uma reta passa por <strong>(−2, 7)</strong> e <strong>(4, −5)</strong>. Em que ponto ela corta o eixo <strong>Ox</strong>?', opcoes: ['(1,5; 0)', '(3; 0)', '(2; 0)', '(0,5; 0)'], correta: 0, explicacao: 'a = −12/6 = −2; b = 3 ⇒ −2x + 3 = 0 ⇒ x = 1,5.' },
          { enunciado: 'Se <strong>f(x) = 3x + b</strong> e <strong>f(f(1)) = 19</strong>, qual é o valor de <strong>b</strong>?', opcoes: ['2,5', '4', '3', '5'], correta: 0, explicacao: 'f(1)=3+b ⇒ 3(3+b)+b=19 ⇒ 4b=10 ⇒ b=2,5.' },
          { enunciado: 'Um carro deprecia linearmente de R$ 80.000 (ano 0) para R$ 50.000 (ano 5). Qual será seu valor no <strong>ano 8</strong>?', opcoes: ['R$ 32.000', 'R$ 38.000', 'R$ 30.000', 'R$ 35.000'], correta: 0, explicacao: 'Queda de R$ 6.000/ano ⇒ 80.000 − 8·6.000 = R$ 32.000.' },
          { enunciado: 'Qual é a área do triângulo formado pela reta <strong>y = −2x + 6</strong> com os eixos Ox e Oy?', opcoes: ['9 u.a.', '18 u.a.', '6 u.a.', '12 u.a.'], correta: 0, explicacao: 'Cortes em (3,0) e (0,6) ⇒ A = (3 · 6)/2 = 9 u.a.' },
          { enunciado: 'Se f(x) = ax + b satisfaz <strong>f(x + 2) − f(x) = 14</strong> e <strong>f(0) = −5</strong>, então <strong>f(3)</strong> vale:', opcoes: ['16', '21', '12', '19'], correta: 0, explicacao: '2a = 14 ⇒ a = 7; f(3) = 7·3 − 5 = 16.' },
          { enunciado: 'Para que a reta <strong>y = (k² − 4)x + 3</strong> seja <strong>constante</strong>, k deve ser:', opcoes: ['2 ou −2', 'Apenas 2', '4', '0'], correta: 0, explicacao: 'k² − 4 = 0 ⇒ k = ±2.' }
        ]
      }
    },

    'l6-painel-fq': {
      idAtividade: 'lab-mod-110-111-funcao-quadratica',
      titulo: 'Desafio: Função Quadrática (2º Grau)',
      tituloTop5: 'Desafio Função Quadrática (Mód. 110–111)',
      banco: {
        nivel1: [
          { enunciado: 'Na função quadrática <strong>f(x) = ax² + bx + c</strong>, qual coeficiente NÃO pode ser zero?', opcoes: ['a (a ≠ 0)', 'b', 'c', 'Nenhum pode'], correta: 0, explicacao: 'Se a = 0, a função reduz-se ao 1º grau (ou constante).' },
          { enunciado: 'Em <strong>f(x) = −2x² + 5x − 7</strong>, os coeficientes a, b e c são:', opcoes: ['a = −2, b = 5, c = −7', 'a = 2, b = 5, c = 7', 'a = −2, b = −7, c = 5', 'a = 5, b = −2, c = −7'], correta: 0, explicacao: 'Basta ler os coeficientes com seus sinais.' },
          { enunciado: 'Calcule <strong>f(2)</strong> para <strong>f(x) = x² + 3x − 1</strong>:', opcoes: ['9', '7', '11', '5'], correta: 0, explicacao: '4 + 6 − 1 = 9.' },
          { enunciado: 'Qual é o valor de <strong>f(0)</strong> em qualquer função f(x) = ax² + bx + c?', opcoes: ['c', 'a', 'b', '0'], correta: 0, explicacao: 'Ao substituir x = 0, sobra apenas o termo independente c.' },
          { enunciado: 'Qual das funções abaixo é uma função quadrática?', opcoes: ['y = 3x² − 1', 'y = 3x − 1', 'y = 2/x', 'y = √x'], correta: 0, explicacao: 'Possui grau 2 na variável x e a = 3 ≠ 0.' },
          { enunciado: 'A área de um quadrado de lado x é <strong>A(x) = x²</strong>. Se x = 7 m, quanto vale A(7)?', opcoes: ['49 m²', '14 m²', '28 m²', '36 m²'], correta: 0, explicacao: 'A(7) = 7² = 49 m².' },
          { enunciado: 'Em <strong>f(x) = −x² + 4x</strong>, o coeficiente <strong>c</strong> vale:', opcoes: ['0', '−1', '4', '1'], correta: 0, explicacao: 'Não há termo independente explícito, logo c = 0.' },
          { enunciado: 'Se <strong>f(x) = x² − 5</strong>, quanto vale <strong>f(−3)</strong>?', opcoes: ['4', '−14', '1', '−4'], correta: 0, explicacao: '(−3)² − 5 = 9 − 5 = 4.' },
          { enunciado: 'O gráfico de toda função quadrática é uma curva chamada:', opcoes: ['Parábola', 'Reta', 'Circunferência', 'Hipérbole'], correta: 0, explicacao: 'Toda função polinomial do 2º grau tem gráfico parabólico.' }
        ],
        nivel2: [
          { enunciado: 'Para que <strong>f(x) = (m − 5)x² + 2x + 1</strong> seja função quadrática, devemos ter:', opcoes: ['m ≠ 5', 'm = 5', 'm > 0', 'm ≠ 0'], correta: 0, explicacao: 'Condição a ≠ 0 ⇒ m − 5 ≠ 0 ⇒ m ≠ 5.' },
          { enunciado: 'Um cercado retangular tem perímetro 20 m e um lado x. A área A(x) é:', opcoes: ['A(x) = −x² + 10x', 'A(x) = −x² + 20x', 'A(x) = x² + 10x', 'A(x) = 20x − 2x²'], correta: 0, explicacao: 'Outro lado = 10 − x ⇒ A(x) = x(10 − x) = −x² + 10x.' },
          { enunciado: 'Uma bola sobe segundo <strong>h(t) = −5t² + 20t</strong>. Qual é a altura em <strong>t = 3 s</strong>?', opcoes: ['15 m', '20 m', '25 m', '10 m'], correta: 0, explicacao: '−5·9 + 60 = −45 + 60 = 15 m.' },
          { enunciado: 'Se <strong>f(x) = 2x² − 3x + c</strong> e <strong>f(2) = 10</strong>, o valor de <strong>c</strong> é:', opcoes: ['8', '2', '4', '6'], correta: 0, explicacao: '8 − 6 + c = 10 ⇒ c = 8.' },
          { enunciado: 'Dada <strong>f(x) = x² − 6x + 8</strong>, quanto vale <strong>f(3)</strong>?', opcoes: ['−1', '1', '0', '−2'], correta: 0, explicacao: '9 − 18 + 8 = −1.' },
          { enunciado: 'Um retângulo tem lados <strong>(x + 2)</strong> e <strong>(x + 5)</strong>. A lei de sua área A(x) é:', opcoes: ['x² + 7x + 10', 'x² + 10x + 7', '2x + 7', 'x² + 3x + 10'], correta: 0, explicacao: '(x+2)(x+5) = x² + 7x + 10.' },
          { enunciado: 'Para <strong>f(x) = x² + bx + 1</strong> com <strong>f(1) = 6</strong>, quanto vale <strong>b</strong>?', opcoes: ['4', '5', '3', '2'], correta: 0, explicacao: '1 + b + 1 = 6 ⇒ b = 4.' },
          { enunciado: 'Em um campeonato com n times jogando todos contra todos em turno único, o número de jogos é <strong>J(n) = (n² − n)/2</strong>. Para n = 6, quantos jogos?', opcoes: ['15', '30', '18', '12'], correta: 0, explicacao: '(36 − 6)/2 = 15 jogos.' },
          { enunciado: 'Qual valor de x faz <strong>f(x) = x² − 4</strong> valer <strong>21</strong>?', opcoes: ['5 ou −5', 'Apenas 5', '4', '25'], correta: 0, explicacao: 'x² − 4 = 21 ⇒ x² = 25 ⇒ x = ±5.' }
        ],
        nivel3: [
          { enunciado: 'Se <strong>f(x) = ax² + bx + c</strong> cumpre <strong>f(0) = 1</strong>, <strong>f(1) = 4</strong> e <strong>f(−1) = 2</strong>, então <strong>a</strong> vale:', opcoes: ['2', '1', '3', '−1'], correta: 0, explicacao: 'c=1; a+b=3 e a−b=1 ⇒ 2a=4 ⇒ a=2.' },
          { enunciado: 'A altura de um foguete é <strong>h(t) = −2t² + 12t + 14</strong>. Em que instante positivo ele atinge o solo (h = 0)?', opcoes: ['7 s', '6 s', '5 s', '8 s'], correta: 0, explicacao: 't² − 6t − 7 = 0 ⇒ (t−7)(t+1)=0 ⇒ t = 7 s.' },
          { enunciado: 'O lucro diário de uma fábrica é <strong>L(x) = −x² + 12x − 20</strong>. Quantas unidades zeram o lucro (ponto de equilíbrio)?', opcoes: ['2 ou 10', '4 ou 8', '5 ou 7', '1 ou 11'], correta: 0, explicacao: 'x² − 12x + 20 = 0 ⇒ (x−2)(x−10)=0.' },
          { enunciado: 'Uma foto de 10 × 15 cm recebe moldura de largura uniforme x. A área total é:', opcoes: ['4x² + 50x + 150', 'x² + 25x + 150', '4x² + 25x + 150', '2x² + 50x + 150'], correta: 0, explicacao: '(10+2x)(15+2x) = 4x² + 50x + 150.' },
          { enunciado: 'Para <strong>f(x) = x² − 3x + 2</strong>, quanto vale <strong>f(x + 1) − f(x)</strong>?', opcoes: ['2x − 2', '2x + 1', 'x − 2', '2x'], correta: 0, explicacao: '[(x+1)²−3(x+1)+2]−[x²−3x+2] = 2x − 2.' },
          { enunciado: 'Se <strong>f(x) = 2x² − 8</strong> e <strong>g(x) = x² + 1</strong>, para que valores temos f(x) = g(x)?', opcoes: ['±3', '±2', '±1', '3'], correta: 0, explicacao: 'x² = 9 ⇒ x = ±3.' },
          { enunciado: 'Em um polígono convexo de n lados, <strong>D(n) = n(n − 3)/2</strong>. Qual polígono tem exatamente <strong>20 diagonais</strong>?', opcoes: ['Octógono (n = 8)', 'Heptágono (n = 7)', 'Eneágono (n = 9)', 'Decágono (n = 10)'], correta: 0, explicacao: '8 · 5 / 2 = 20.' },
          { enunciado: 'A função <strong>f(x) = (x − 2)² + 3</strong> nunca assume valores:', opcoes: ['Menores que 3', 'Maiores que 3', 'Iguais a 3', 'Positivos'], correta: 0, explicacao: 'Como (x−2)² ≥ 0, f(x) ≥ 3 sempre.' },
          { enunciado: 'Um terreno retangular usa um muro como um dos lados e 40 m de cerca nos outros três lados. A área máxima possível é:', opcoes: ['200 m²', '100 m²', '400 m²', '160 m²'], correta: 0, explicacao: 'A(x)=x(40−2x)=−2x²+40x ⇒ x_V=10 ⇒ A_max=200 m².' }
        ]
      }
    },

    'l6-painel-gq': {
      idAtividade: 'lab-mod-112-113-grafico-quadratica',
      titulo: 'Desafio: Gráfico da Função do 2º Grau',
      tituloTop5: 'Desafio Gráfico da Parábola (Mód. 112–113)',
      banco: {
        nivel1: [
          { enunciado: 'Para traçar uma parábola pela tabela de valores, recomenda-se escolher valores de x:', opcoes: ['Simétricos em torno do vértice', 'Apenas negativos', 'Apenas maiores que 10', 'Todos iguais'], correta: 0, explicacao: 'Escolher x simétricos revela a curva completa em U com facilidade.' },
          { enunciado: 'O gráfico de <strong>y = x²</strong> passa por qual dos pontos abaixo?', opcoes: ['(−3, 9)', '(−3, −9)', '(2, 6)', '(3, 6)'], correta: 0, explicacao: 'y = (−3)² = 9.' },
          { enunciado: 'A parábola <strong>y = x² − 4</strong> corta o eixo vertical <strong>Oy</strong> em:', opcoes: ['(0, −4)', '(−4, 0)', '(0, 4)', '(2, 0)'], correta: 0, explicacao: 'Em x = 0, y = c = −4.' },
          { enunciado: 'Uma parábola é sempre simétrica em relação a qual reta?', opcoes: ['Reta vertical x = x_V (eixo de simetria)', 'Reta horizontal y = 0', 'Diagonal y = x', 'Eixo Ox sempre'], correta: 0, explicacao: 'O eixo de simetria passa verticalmente pelo vértice.' },
          { enunciado: 'No gráfico de <strong>y = x² + 1</strong>, qual é o ponto mais baixo (vértice)?', opcoes: ['(0, 1)', '(1, 0)', '(0, 0)', '(0, −1)'], correta: 0, explicacao: 'Como x² ≥ 0, o menor y é 1 em x = 0.' },
          { enunciado: 'Qual ponto pertence à parábola <strong>y = −x² + 5</strong>?', opcoes: ['(2, 1)', '(2, 9)', '(1, 6)', '(−2, 9)'], correta: 0, explicacao: '−(2²) + 5 = −4 + 5 = 1.' },
          { enunciado: 'Ao unir os pontos de uma função quadrática no plano, devemos traçar:', opcoes: ['Uma curva suave sem bicos', 'Segmentos retos em zigue-zague', 'Apenas um retângulo', 'Uma linha horizontal'], correta: 0, explicacao: 'A parábola é uma curva contínua e suave.' },
          { enunciado: 'O ponto (0, 0) pertence à parábola <strong>y = ax² + bx + c</strong> sempre que:', opcoes: ['c = 0', 'a = 0', 'b = 0', 'a = 1'], correta: 0, explicacao: 'f(0) = c = 0 garante passagem pela origem.' },
          { enunciado: 'Qual par ordenado NÃO pertence a <strong>y = x² − 2x</strong>?', opcoes: ['(2, 4)', '(0, 0)', '(2, 0)', '(3, 3)'], correta: 0, explicacao: 'Para x = 2, y = 4 − 4 = 0 ≠ 4.' }
        ],
        nivel2: [
          { enunciado: 'Se a parábola passa pelos pontos <strong>(1, 5)</strong> e <strong>(5, 5)</strong>, qual é a equação do seu <strong>eixo de simetria</strong>?', opcoes: ['x = 3', 'x = 5', 'x = 2', 'x = 6'], correta: 0, explicacao: 'x_V = (1 + 5)/2 = 3.' },
          { enunciado: 'Na função <strong>y = x² − 2x − 3</strong>, a tabela para x = −1, 0, 1, 2, 3 resulta em y igual a:', opcoes: ['0, −3, −4, −3, 0', '0, 3, 4, 3, 0', '−2, −3, −2, 1, 6', '1, 0, 1, 4, 9'], correta: 0, explicacao: 'Vértice em (1, −4) com simetria perfeita em y.' },
          { enunciado: 'Se <strong>f(2) = 7</strong> e o eixo de simetria é <strong>x = 4</strong>, qual outro ponto obrigatoriamente pertence à parábola?', opcoes: ['(6, 7)', '(8, 7)', '(−2, 7)', '(4, 7)'], correta: 0, explicacao: 'Distância 2 à esquerda de 4 ⇒ 2 à direita de 4 é x = 6.' },
          { enunciado: 'Qual é o efeito de somar <strong>+3</strong> em y = x², obtendo <strong>y = x² + 3</strong>?', opcoes: ['Sobe a parábola 3 unidades', 'Desce 3 unidades', 'Move 3 para a direita', 'Inverte a concavidade'], correta: 0, explicacao: 'Alterar c translada a parábola verticalmente.' },
          { enunciado: 'Comparando <strong>y = x²</strong> e <strong>y = (x − 2)²</strong>, o vértice desloca-se para:', opcoes: ['(2, 0)', '(−2, 0)', '(0, 2)', '(0, −2)'], correta: 0, explicacao: 'zera em x = 2 ⇒ vértice em (2, 0).' },
          { enunciado: 'Uma parábola corta Ox em <strong>−2 e 6</strong>. Qual é a abscissa do seu vértice?', opcoes: ['x = 2', 'x = 4', 'x = 0', 'x = 3'], correta: 0, explicacao: 'Média das raízes: (−2 + 6)/2 = 2.' },
          { enunciado: 'Em <strong>y = −x² + 4x</strong>, quais pontos representam os cortes com o eixo <strong>Ox</strong>?', opcoes: ['(0, 0) e (4, 0)', '(0, 0) e (−4, 0)', '(−2, 0) e (2, 0)', '(1, 0) e (3, 0)'], correta: 0, explicacao: 'x(−x + 4) = 0 ⇒ x = 0 ou x = 4.' },
          { enunciado: 'Se uma parábola passa por <strong>(0, 3)</strong>, então o coeficiente <strong>c</strong> vale:', opcoes: ['3', '0', '−3', '1'], correta: 0, explicacao: 'f(0) = c = 3.' },
          { enunciado: 'Para <strong>y = 2x² − 4x + 1</strong>, qual é o valor de y no eixo de simetria (x = 1)?', opcoes: ['−1', '1', '3', '−2'], correta: 0, explicacao: '2(1) − 4(1) + 1 = −1.' }
        ],
        nivel3: [
          { enunciado: 'Uma parábola tem vértice <strong>V(1, −4)</strong> e corta Oy em <strong>(0, −3)</strong>. Qual é a sua equação?', opcoes: ['y = x² − 2x − 3', 'y = −x² + 2x − 3', 'y = x² + 2x − 3', 'y = 2x² − 4x − 3'], correta: 0, explicacao: 'y = a(x−1)² − 4; (0,−3) ⇒ a − 4 = −3 ⇒ a = 1.' },
          { enunciado: 'Se <strong>y = ax² + bx + c</strong> é simétrica em relação ao eixo <strong>Oy</strong>, então necessariamente:', opcoes: ['b = 0', 'c = 0', 'a = 1', 'b = c'], correta: 0, explicacao: 'x_V = −b/(2a) = 0 ⇒ b = 0.' },
          { enunciado: 'Quantos pontos de interseção existem entre <strong>y = x²</strong> e a reta <strong>y = 2x + 3</strong>?', opcoes: ['2 pontos', '1 ponto', '0 pontos', '3 pontos'], correta: 0, explicacao: 'x² − 2x − 3 = 0 ⇒ x = −1 e x = 3 (2 pontos).' },
          { enunciado: 'A reta <strong>y = k</strong> tangencia a parábola <strong>y = x² − 6x + 10</strong> quando <strong>k</strong> vale:', opcoes: ['1', '10', '0', '−1'], correta: 0, explicacao: 'x_V = 3 ⇒ y_V = 9 − 18 + 10 = 1.' },
          { enunciado: 'Uma parábola corta Ox em <strong>(−1, 0)</strong> e <strong>(3, 0)</strong> e Oy em <strong>(0, 6)</strong>. O coeficiente <strong>a</strong> vale:', opcoes: ['−2', '2', '−1', '1'], correta: 0, explicacao: '6 = a(0+1)(0−3) = −3a ⇒ a = −2.' },
          { enunciado: 'Qual parábola tem gráfico totalmente acima do eixo Ox?', opcoes: ['y = x² + 2', 'y = x² − 2', 'y = −x² + 2', 'y = x²'], correta: 0, explicacao: 'Para y = x² + 2, y ≥ 2 > 0 para todo x.' },
          { enunciado: 'A parábola <strong>y = (x − 3)² − 1</strong> corta o eixo Oy no ponto:', opcoes: ['(0, 8)', '(0, −1)', '(0, 9)', '(0, 10)'], correta: 0, explicacao: 'x = 0 ⇒ (−3)² − 1 = 8.' },
          { enunciado: 'Se refletirmos a parábola <strong>y = x² − 2x + 3</strong> em torno do eixo <strong>Ox</strong>, obtemos:', opcoes: ['y = −x² + 2x − 3', 'y = x² + 2x + 3', 'y = −x² − 2x + 3', 'y = x² − 2x − 3'], correta: 0, explicacao: 'Reflexão em Ox troca y por −y.' },
          { enunciado: 'Os pontos A(0, 0), B(4, 0) e o vértice V de <strong>y = x² − 4x</strong> formam um triângulo de área:', opcoes: ['8 u.a.', '16 u.a.', '4 u.a.', '12 u.a.'], correta: 0, explicacao: 'Base AB = 4; V(2, −4) ⇒ altura = 4 ⇒ A = (4·4)/2 = 8.' }
        ]
      }
    },

    'l6-painel-conc': {
      idAtividade: 'lab-mod-114-concavidade-parabola',
      titulo: 'Desafio: Concavidade e Abertura da Parábola',
      tituloTop5: 'Desafio Concavidade (Mód. 114)',
      banco: {
        nivel1: [
          { enunciado: 'Quando <strong>a > 0</strong> em y = ax² + bx + c, a parábola tem concavidade:', opcoes: ['Voltada para cima', 'Voltada para baixo', 'Para a direita', 'Não é parábola'], correta: 0, explicacao: 'a positivo → formato de "sorriso" (ponto de mínimo).' },
          { enunciado: 'Quando <strong>a < 0</strong>, o vértice da parábola representa um ponto de:', opcoes: ['Máximo', 'Mínimo', 'Raiz', 'Origem'], correta: 0, explicacao: 'Concavidade para baixo → o vértice é o ponto mais alto.' },
          { enunciado: 'A parábola <strong>y = −3x² + x − 2</strong> abre para:', opcoes: ['Baixo', 'Cima', 'Esquerda', 'Direita'], correta: 0, explicacao: 'Como a = −3 < 0, abre para baixo.' },
          { enunciado: 'Se <strong>a = 0</strong> na expressão y = ax² + bx + c, o gráfico transforma-se em:', opcoes: ['Uma reta', 'Uma parábola mais aberta', 'Uma circunferência', 'Um ponto'], correta: 0, explicacao: 'Sem o termo x², resta y = bx + c (reta).' },
          { enunciado: 'Qual parábola é mais <strong>fechada (estreita)</strong>?', opcoes: ['y = 5x²', 'y = x²', 'y = 0,5x²', 'y = 0,1x²'], correta: 0, explicacao: 'Quanto maior |a|, mais estreita é a parábola.' },
          { enunciado: 'Qual parábola é mais <strong>aberta (larga)</strong>?', opcoes: ['y = 0,2x²', 'y = 2x²', 'y = 4x²', 'y = −3x²'], correta: 0, explicacao: 'Menor |a| (0,2) produz a maior abertura.' },
          { enunciado: 'Em <strong>y = 2x² − 6x + 1</strong>, o vértice é ponto de:', opcoes: ['Mínimo', 'Máximo', 'Corte em Oy', 'Inflexão'], correta: 0, explicacao: 'Como a = 2 > 0, existe valor mínimo.' },
          { enunciado: 'As parábolas <strong>y = 3x²</strong> e <strong>y = −3x²</strong> possuem:', opcoes: ['A mesma abertura, mas concavidades opostas', 'Mesma concavidade', 'Aberturas diferentes', 'Os mesmos zeros diferentes'], correta: 0, explicacao: '|3| = |−3| = 3.' },
          { enunciado: 'Na função <strong>y = −x² + 9</strong>, qual é o sinal do coeficiente <strong>a</strong>?', opcoes: ['Negativo (−1)', 'Positivo (+1)', 'Zero', 'Positivo (+9)'], correta: 0, explicacao: 'O coeficiente de x² é −1.' }
        ],
        nivel2: [
          { enunciado: 'Para que <strong>f(x) = (k − 2)x² + 3x + 1</strong> tenha concavidade para <strong>baixo</strong>, devemos ter:', opcoes: ['k < 2', 'k > 2', 'k = 2', 'k < 0'], correta: 0, explicacao: 'a < 0 ⇒ k − 2 < 0 ⇒ k < 2.' },
          { enunciado: 'Para que <strong>f(x) = (2m + 6)x² − 5</strong> tenha ponto de <strong>mínimo</strong>, devemos ter:', opcoes: ['m > −3', 'm < −3', 'm = −3', 'm > 3'], correta: 0, explicacao: '2m + 6 > 0 ⇒ m > −3.' },
          { enunciado: 'Qual das funções abaixo é mais <strong>estreita</strong> que y = −x²?', opcoes: ['y = −4x²', 'y = −0,5x²', 'y = 0,2x²', 'y = 0,8x²'], correta: 0, explicacao: '|−4| = 4 > 1.' },
          { enunciado: 'Comparando <strong>y = x²</strong> e <strong>y = x²/4</strong> para x = 4, os valores de y são:', opcoes: ['16 e 4', '4 e 16', '16 e 1', '8 e 2'], correta: 0, explicacao: '4² = 16 e 16/4 = 4 (cresce bem mais devagar).' },
          { enunciado: 'Se uma parábola tem concavidade para cima e <strong>y_V = 3</strong>, qual afirmação é verdadeira?', opcoes: ['Nunca assume valores menores que 3', 'Nunca assume valores maiores que 3', 'Tem duas raízes reais', 'Corta Ox em (3, 0)'], correta: 0, explicacao: 'Mínimo em y = 3 ⇒ Im = [3, +∞).' },
          { enunciado: 'Uma parábola com <strong>a < 0</strong> e <strong>y_V = −2</strong> tem quantas raízes reais?', opcoes: ['Nenhuma raiz real', '2 raízes reais', '1 raiz real', 'Depende de b'], correta: 0, explicacao: 'O ponto mais alto já está abaixo de Ox (y ≤ −2 < 0).' },
          { enunciado: 'Qual condição garante <strong>duas raízes reais</strong> para a parábola com <strong>c < 0</strong> e <strong>a > 0</strong>?', opcoes: ['Sempre terá 2 raízes reais!', 'Só se b > 0', 'Só se b = 0', 'Nunca tem'], correta: 0, explicacao: 'Δ = b² − 4ac; com a > 0 e c < 0, −4ac > 0 ⇒ Δ > 0 sempre.' },
          { enunciado: 'Ordene da mais <strong>fechada</strong> para a mais <strong>aberta</strong>: I) y=4x², II) y=−0,5x², III) y=2x²:', opcoes: ['I, III, II', 'II, III, I', 'I, II, III', 'III, I, II'], correta: 0, explicacao: '|a|: 4 > 2 > 0,5.' },
          { enunciado: 'Para qual valor de k a função <strong>y = (k² − 9)x² + x</strong> deixa de ser quadrática?', opcoes: ['k = 3 ou k = −3', 'k = 0', 'k = 9', 'Apenas k = 3'], correta: 0, explicacao: 'k² − 9 = 0 ⇒ k = ±3.' }
        ],
        nivel3: [
          { enunciado: 'Se dobrarmos o valor de <strong>a</strong> em y = ax² mantendo x fixo, o valor de y:', opcoes: ['Dobra', 'Quadruplica', 'Aumenta 2', 'Cai pela metade'], correta: 0, explicacao: 'y é diretamente proporcional a a para x fixo.' },
          { enunciado: 'Uma parábola passa por <strong>(0, 5)</strong> e tem <strong>y_V = 2</strong>. Sua concavidade é obrigatoriamente:', opcoes: ['Para cima (a > 0)', 'Para baixo (a < 0)', 'Pode ser ambas', 'Nula'], correta: 0, explicacao: 'Como existe ponto (5) acima do vértice (2), o vértice é mínimo.' },
          { enunciado: 'Para que <strong>y = (m − 1)x² + 4x + 1</strong> seja quadrática com <strong>ponto de máximo</strong>, deve-se ter:', opcoes: ['m < 1', 'm > 1', 'm = 1', 'm ≤ 1'], correta: 0, explicacao: 'Máximo requer a < 0 ⇒ m − 1 < 0 ⇒ m < 1.' },
          { enunciado: 'A função <strong>y = ax² + bx + c</strong> satisfaz y ≤ 4 para todo x, com y = 4 em x = 1 e y = 0 em x = 3. Quanto vale <strong>a</strong>?', opcoes: ['−1', '1', '−2', '2'], correta: 0, explicacao: '0 = a(3−1)² + 4 ⇒ 4a = −4 ⇒ a = −1.' },
          { enunciado: 'Se a parábola <strong>y = ax² + 3</strong> intercepta o eixo Ox, então obrigatoriamente:', opcoes: ['a < 0', 'a > 0', 'a = 3', 'a = 0'], correta: 0, explicacao: 'Se a > 0, y ≥ 3 nunca zera.' },
          { enunciado: 'O gráfico de <strong>y = ax² + bx + c</strong> tem vértice no 3º quadrante e concavidade para baixo. Quantas raízes reais ele tem?', opcoes: ['Nenhuma', 'Duas', 'Uma', 'Infinitas'], correta: 0, explicacao: 'Vértice abaixo de Ox e abrindo para baixo não cruza Ox.' },
          { enunciado: 'Se a distância focal reduz, a parábola fica:', opcoes: ['Mais fechada (|a| maior)', 'Mais aberta (|a| menor)', 'Horizontal', 'Reta'], correta: 0, explicacao: 'p = 1/(4|a|): menor distância focal ⇒ maior |a|.' },
          { enunciado: 'Entre y = −2x² + 1 e y = −0,5x² + 1, para x = 2 qual está mais abaixo?', opcoes: ['y = −2x² + 1 (y = −7)', 'y = −0,5x² + 1 (y = −1)', 'São iguais', 'Depende do sinal'], correta: 0, explicacao: '−2(4)+1 = −7 < −1.' },
          { enunciado: 'Quantas raízes reais tem <strong>y = (1 − √2)x² + 5</strong>?', opcoes: ['2 raízes reais', 'Nenhuma', '1 raiz real', '3 raízes'], correta: 0, explicacao: 'a = 1−√2 < 0 e c = 5 > 0 ⇒ Δ > 0.' }
        ]
      }
    },

    'l6-painel-revq': {
      idAtividade: 'lab-mod-119-120-revisao-quadratica',
      titulo: 'Desafio: Os 5 Pilares da Função do 2º Grau',
      tituloTop5: 'Desafio Revisão 2º Grau (Mód. 119–120)',
      banco: {
        nivel1: [
          { enunciado: 'Para <strong>f(x) = x² − 4x + 3</strong>, o discriminante <strong>Δ</strong> vale:', opcoes: ['4', '16', '28', '0'], correta: 0, explicacao: '(−4)² − 4·1·3 = 16 − 12 = 4.' },
          { enunciado: 'As raízes de <strong>f(x) = x² − 4x + 3</strong> são:', opcoes: ['1 e 3', '−1 e −3', '2 e 4', '1 e 4'], correta: 0, explicacao: '(x − 1)(x − 3) = 0 ⇒ x = 1 e x = 3.' },
          { enunciado: 'O vértice de <strong>f(x) = x² − 4x + 3</strong> é:', opcoes: ['(2, −1)', '(2, 1)', '(−2, −1)', '(1, −2)'], correta: 0, explicacao: 'x_V = 4/2 = 2; y_V = 4 − 8 + 3 = −1.' },
          { enunciado: 'O corte no eixo <strong>Oy</strong> de <strong>f(x) = 2x² − 5x + 6</strong> ocorre em:', opcoes: ['(0, 6)', '(0, −5)', '(0, 2)', '(6, 0)'], correta: 0, explicacao: 'f(0) = c = 6.' },
          { enunciado: 'Quando <strong>Δ = 0</strong>, a parábola:', opcoes: ['Tangencia o eixo Ox em 1 ponto', 'Corta Ox em 2 pontos', 'Não toca Ox', 'Vira uma reta'], correta: 0, explicacao: 'Δ = 0 significa raiz dupla (vértice sobre Ox).' },
          { enunciado: 'Em <strong>f(x) = −x² + 6x − 5</strong>, a imagem Im(f) é do tipo:', opcoes: ['y ≤ y_V', 'y ≥ y_V', 'Todos os reais', 'x ≥ 0'], correta: 0, explicacao: 'Como a < 0, o vértice é ponto de máximo.' },
          { enunciado: 'Qual fórmula fornece a abscissa do vértice <strong>x_V</strong>?', opcoes: ['−b / (2a)', '−Δ / (4a)', 'b / (2a)', '−b / a'], correta: 0, explicacao: 'x_V = −b/(2a) e y_V = −Δ/(4a).' },
          { enunciado: 'Se <strong>f(x) = x² + 9</strong>, quantas raízes reais ela possui?', opcoes: ['Nenhuma', '2', '1', '3'], correta: 0, explicacao: 'Δ = −36 < 0.' },
          { enunciado: 'A concavidade de <strong>f(x) = 7 − 2x² + x</strong> é voltada para:', opcoes: ['Baixo (a = −2)', 'Cima (a = 7)', 'Cima (a = 1)', 'Direita'], correta: 0, explicacao: 'O coeficiente de x² é −2 < 0.' }
        ],
        nivel2: [
          { enunciado: 'Qual é o valor <strong>máximo</strong> de <strong>f(x) = −x² + 8x − 12</strong>?', opcoes: ['4', '12', '8', '2'], correta: 0, explicacao: 'x_V = 4 ⇒ y_V = −16 + 32 − 12 = 4.' },
          { enunciado: 'O conjunto imagem de <strong>f(x) = x² − 6x + 11</strong> é:', opcoes: ['{y ∈ ℝ | y ≥ 2}', '{y ∈ ℝ | y ≤ 2}', '{y ∈ ℝ | y ≥ 11}', '{y ∈ ℝ | y ≥ 3}'], correta: 0, explicacao: 'x_V = 3 ⇒ y_V = 9 − 18 + 11 = 2 (mínimo).' },
          { enunciado: 'Uma parábola tem <strong>Δ = 0</strong> e <strong>f(x) = x² − 10x + c</strong>. Quanto vale <strong>c</strong>?', opcoes: ['25', '10', '5', '100'], correta: 0, explicacao: '100 − 4c = 0 ⇒ c = 25.' },
          { enunciado: 'Em <strong>f(x) = 2x² − 8x + 6</strong>, a soma e o produto das raízes valem:', opcoes: ['S = 4 e P = 3', 'S = −4 e P = 3', 'S = 8 e P = 6', 'S = 4 e P = 6'], correta: 0, explicacao: 'S = −b/a = 8/2 = 4; P = c/a = 6/2 = 3.' },
          { enunciado: 'Se <strong>f(x) = x² + bx + c</strong> tem vértice em <strong>(3, −4)</strong>, quanto valem b e c?', opcoes: ['b = −6 e c = 5', 'b = 6 e c = 5', 'b = −6 e c = −4', 'b = −3 e c = 5'], correta: 0, explicacao: '(x−3)²−4 = x² − 6x + 5.' },
          { enunciado: 'Para que <strong>f(x) = x² + 4x + m</strong> não tenha raízes reais, devemos ter:', opcoes: ['m > 4', 'm < 4', 'm = 4', 'm < 0'], correta: 0, explicacao: '16 − 4m < 0 ⇒ m > 4.' },
          { enunciado: 'As raízes de uma função quadrática são <strong>−2 e 6</strong>. Qual é o eixo de simetria?', opcoes: ['x = 2', 'x = 4', 'x = −2', 'x = 3'], correta: 0, explicacao: '(−2 + 6)/2 = 2.' },
          { enunciado: 'Se uma loja vende a preço x com receita <strong>R(x) = −5x² + 100x</strong>, qual preço x maximiza a receita?', opcoes: ['10', '20', '50', '5'], correta: 0, explicacao: 'x_V = −100/(−10) = 10.' },
          { enunciado: 'O ponto de mínimo de <strong>f(x) = 2x² + 4x − 1</strong> é:', opcoes: ['(−1, −3)', '(1, −3)', '(−1, −1)', '(−2, −1)'], correta: 0, explicacao: 'x_V = −4/4 = −1; y_V = 2 − 4 − 1 = −3.' }
        ],
        nivel3: [
          { enunciado: 'A função <strong>f(x) = −x² + bx + c</strong> tem valor máximo <strong>9</strong> em <strong>x = 2</strong>. Então <strong>f(0)</strong> vale:', opcoes: ['5', '9', '−4', '3'], correta: 0, explicacao: 'f(x)=−(x−2)²+9 ⇒ f(0)=−4+9=5.' },
          { enunciado: 'Sabendo que <strong>f(x) = ax² + bx + c</strong> passa por <strong>(0, 0)</strong>, <strong>(4, 0)</strong> e tem <strong>y_V = 8</strong>, quanto vale <strong>a</strong>?', opcoes: ['−2', '2', '−1', '−4'], correta: 0, explicacao: 'x_V=2; 8 = a·2·(2−4) = −4a ⇒ a = −2.' },
          { enunciado: 'A diferença entre as raízes de <strong>f(x) = x² − 6x + 5</strong> é:', opcoes: ['4', '6', '5', '3'], correta: 0, explicacao: 'Raízes 1 e 5 ⇒ 5 − 1 = 4.' },
          { enunciado: 'Se <strong>x₁ + x₂ = 6</strong> e <strong>y_V = −4</strong> com <strong>a = 1</strong>, qual é a lei da função?', opcoes: ['x² − 6x + 5', 'x² + 6x + 5', 'x² − 6x − 4', 'x² − 6x + 9'], correta: 0, explicacao: 'x_V = 3 ⇒ (x−3)² − 4 = x² − 6x + 5.' },
          { enunciado: 'Em <strong>f(x) = x² − 2x − 8</strong>, para quais valores de x temos <strong>f(x) < 0</strong>?', opcoes: ['−2 < x < 4', 'x < −2 ou x > 4', '−4 < x < 2', 'x > 0'], correta: 0, explicacao: 'Raízes −2 e 4; com a > 0, é negativa entre as raízes.' },
          { enunciado: 'Um foguete segue <strong>h(t) = −5t² + 30t + 35</strong>. Qual é a altura máxima atingida?', opcoes: ['80 m', '45 m', '65 m', '35 m'], correta: 0, explicacao: 't_V = 3 s ⇒ h(3) = −45 + 90 + 35 = 80 m.' },
          { enunciado: 'Se o gráfico de <strong>f(x) = ax² + bx + c</strong> tem a > 0, b < 0 e c > 0, o vértice fica no:', opcoes: ['1º ou 4º quadrante (x_V > 0)', '2º ou 3º quadrante (x_V < 0)', 'Sobre o eixo Oy', 'Apenas no 3º'], correta: 0, explicacao: 'x_V = −b/(2a) > 0 pois a e b têm sinais opostos.' },
          { enunciado: 'A soma das coordenadas do vértice de <strong>f(x) = x² − 8x + 15</strong> vale:', opcoes: ['3', '5', '−1', '4'], correta: 0, explicacao: 'V(4, −1) ⇒ 4 + (−1) = 3.' },
          { enunciado: 'O retângulo de maior área inscrito sob o triângulo retângulo de catetos <strong>6 e 10</strong> (lados sobre os catetos) tem área:', opcoes: ['15 u.a.', '30 u.a.', '12 u.a.', '20 u.a.'], correta: 0, explicacao: 'Metade da área do triângulo: (6·10/2)/2 = 15 u.a.' }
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
