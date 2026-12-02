/* =========================================================================
   CMAT — Desafios Universais do Livro 5 • Grupo 6 (5 Laboratórios × 27q = 135q)
   Módulos 91–92, 93–94, 97, 98–99, 100–101
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(v) { return '<span class="rad"><span class="rad-val">' + v + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function v(s) { return '<span class="m-var">' + s + '</span>'; }

  var CONFIGS = {
    'pit-painel-m3': {
      idAtividade: 'lab-mod-91-92-pitagoras',
      titulo: 'Desafio: Teorema de Pitágoras',
      tituloTop5: 'Desafio de Pitágoras (Mód. 91–92)',
      banco: {
        nivel1: [
          { enunciado: 'Um triângulo retângulo tem catetos <strong>3 cm</strong> e <strong>4 cm</strong>. Quanto mede a hipotenusa?', opcoes: ['5 cm', '7 cm', '6 cm', '25 cm'], correta: 0, explicacao: 'a<sup>2</sup> = 3<sup>2</sup> + 4<sup>2</sup> = 9 + 16 = 25 ⇒ a = 5 cm.' },
          { enunciado: 'Um triângulo retângulo tem catetos <strong>6 cm</strong> e <strong>8 cm</strong>. Quanto mede a hipotenusa?', opcoes: ['10 cm', '14 cm', '12 cm', '100 cm'], correta: 0, explicacao: 'a<sup>2</sup> = 36 + 64 = 100 ⇒ a = 10 cm.' },
          { enunciado: 'A hipotenusa mede <strong>13 cm</strong> e um cateto mede <strong>5 cm</strong>. Quanto mede o outro cateto?', opcoes: ['12 cm', '8 cm', '10 cm', '14 cm'], correta: 0, explicacao: 'c<sup>2</sup> = 13<sup>2</sup> − 5<sup>2</sup> = 169 − 25 = 144 ⇒ c = 12 cm.' },
          { enunciado: 'Qual destes trios forma um <strong>triângulo retângulo</strong> (terno pitagórico)?', opcoes: ['9, 12 e 15', '4, 5 e 6', '5, 7 e 9', '6, 8 e 12'], correta: 0, explicacao: '9<sup>2</sup> + 12<sup>2</sup> = 81 + 144 = 225 = 15<sup>2</sup>.' },
          { enunciado: 'No Teorema de Pitágoras <strong>a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup></strong>, o lado <strong>a</strong> é sempre:', opcoes: ['A hipotenusa (lado oposto ao ângulo reto)', 'O menor lado do triângulo', 'Qualquer cateto', 'A altura relativa à base'], correta: 0, explicacao: 'A hipotenusa é sempre o maior lado e fica oposta ao ângulo de 90°.' },
          { enunciado: 'Os catetos medem <strong>8 m</strong> e <strong>15 m</strong>. Quanto mede a hipotenusa?', opcoes: ['17 m', '23 m', '19 m', '16 m'], correta: 0, explicacao: '8<sup>2</sup> + 15<sup>2</sup> = 64 + 225 = 289 ⇒ a = 17 m.' },
          { enunciado: 'Um retângulo mede <strong>6 cm × 8 cm</strong>. Quanto mede sua diagonal?', opcoes: ['10 cm', '14 cm', '12 cm', '9 cm'], correta: 0, explicacao: 'd<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> = 100 ⇒ d = 10 cm.' },
          { enunciado: 'A hipotenusa mede <strong>10 cm</strong> e um cateto mede <strong>6 cm</strong>. Quanto mede o outro cateto?', opcoes: ['8 cm', '4 cm', '7 cm', '9 cm'], correta: 0, explicacao: 'c<sup>2</sup> = 100 − 36 = 64 ⇒ c = 8 cm.' },
          { enunciado: 'Um quadrado tem lado <strong>1 cm</strong>. Quanto mede sua diagonal?', opcoes: [r('2') + ' cm', '2 cm', '1,5 cm', r('3') + ' cm'], correta: 0, explicacao: 'd<sup>2</sup> = 1<sup>2</sup> + 1<sup>2</sup> = 2 ⇒ d = ' + r('2') + ' cm.' }
        ],
        nivel2: [
          { enunciado: 'Qual é a diagonal de um quadrado de lado <strong>6 cm</strong>?', opcoes: ['6' + r('2') + ' cm', '12 cm', '6' + r('3') + ' cm', '3' + r('2') + ' cm'], correta: 0, explicacao: 'A diagonal do quadrado é d = L' + r('2') + ' = 6' + r('2') + ' cm.' },
          { enunciado: 'Qual é a <strong>altura</strong> de um triângulo equilátero de lado <strong>8 cm</strong>?', opcoes: ['4' + r('3') + ' cm', '4' + r('2') + ' cm', '8' + r('3') + ' cm', '6 cm'], correta: 0, explicacao: 'h = (L' + r('3') + ')/2 = (8' + r('3') + ')/2 = 4' + r('3') + ' cm.' },
          { enunciado: 'Uma escada de <strong>5 m</strong> está apoiada num muro com a base a <strong>3 m</strong> do muro. Qual altura ela atinge no muro?', opcoes: ['4 m', '2 m', '4,5 m', '3,5 m'], correta: 0, explicacao: 'h<sup>2</sup> = 5<sup>2</sup> − 3<sup>2</sup> = 16 ⇒ h = 4 m.' },
          { enunciado: 'Um triângulo retângulo tem catetos <strong>7 cm</strong> e <strong>24 cm</strong>. Quanto mede a hipotenusa?', opcoes: ['25 cm', '31 cm', '26 cm', '28 cm'], correta: 0, explicacao: '7<sup>2</sup> + 24<sup>2</sup> = 49 + 576 = 625 ⇒ a = 25 cm.' },
          { enunciado: 'Um triângulo isósceles tem base <strong>12 cm</strong> e lados congruentes de <strong>10 cm</strong>. Qual é sua altura relativa à base?', opcoes: ['8 cm', '6 cm', '9 cm', '7 cm'], correta: 0, explicacao: 'A altura divide a base em 6 e 6: h<sup>2</sup> = 10<sup>2</sup> − 6<sup>2</sup> = 64 ⇒ h = 8 cm.' },
          { enunciado: 'Qual é a distância entre os pontos <strong>A(1, 2)</strong> e <strong>B(4, 6)</strong> no plano cartesiano?', opcoes: ['5', '7', '6', r('7')], correta: 0, explicacao: 'Δx = 3, Δy = 4 ⇒ d = ' + r('9 + 16') + ' = 5.' },
          { enunciado: 'Um losango tem diagonais <strong>12 cm</strong> e <strong>16 cm</strong>. Quanto mede cada lado?', opcoes: ['10 cm', '14 cm', '20 cm', '8 cm'], correta: 0, explicacao: 'As meias-diagonais são 6 e 8 ⇒ L<sup>2</sup> = 36 + 64 = 100 ⇒ L = 10 cm.' },
          { enunciado: 'Os catetos medem <strong>2 cm</strong> e <strong>3 cm</strong>. Quanto mede a hipotenusa?', opcoes: [r('13') + ' cm', '5 cm', r('5') + ' cm', r('12') + ' cm'], correta: 0, explicacao: 'a<sup>2</sup> = 4 + 9 = 13 ⇒ a = ' + r('13') + ' cm.' },
          { enunciado: 'Uma torre de <strong>12 m</strong> é presa ao chão por um cabo fixado a <strong>9 m</strong> da base. Qual é o comprimento do cabo?', opcoes: ['15 m', '21 m', '14 m', '18 m'], correta: 0, explicacao: 'c<sup>2</sup> = 12<sup>2</sup> + 9<sup>2</sup> = 225 ⇒ c = 15 m.' }
        ],
        nivel3: [
          { enunciado: 'A diagonal de um quadrado mede <strong>10' + r('2') + ' cm</strong>. Qual é a <strong>área</strong> desse quadrado?', opcoes: ['100 cm<sup>2</sup>', '200 cm<sup>2</sup>', '50 cm<sup>2</sup>', '40 cm<sup>2</sup>'], correta: 0, explicacao: 'L' + r('2') + ' = 10' + r('2') + ' ⇒ L = 10 cm ⇒ Área = 100 cm<sup>2</sup>.' },
          { enunciado: 'Um triângulo retângulo tem lados consecutivos <strong>' + v('x') + '</strong>, <strong>' + v('x') + ' + 1</strong> e <strong>' + v('x') + ' + 2</strong>. Qual é seu perímetro?', opcoes: ['12', '15', '9', '18'], correta: 0, explicacao: 'x<sup>2</sup> + (x + 1)<sup>2</sup> = (x + 2)<sup>2</sup> ⇒ x = 3 ⇒ lados 3, 4 e 5 ⇒ perímetro 12.' },
          { enunciado: 'Qual é a área de um triângulo equilátero de lado <strong>6 cm</strong>?', opcoes: ['9' + r('3') + ' cm<sup>2</sup>', '18' + r('3') + ' cm<sup>2</sup>', '36' + r('3') + ' cm<sup>2</sup>', '6' + r('3') + ' cm<sup>2</sup>'], correta: 0, explicacao: 'A = (L<sup>2</sup>' + r('3') + ')/4 = (36' + r('3') + ')/4 = 9' + r('3') + ' cm<sup>2</sup>.' },
          { enunciado: 'Um cubo tem aresta <strong>4 cm</strong>. Quanto mede sua <strong>diagonal espacial</strong>?', opcoes: ['4' + r('3') + ' cm', '4' + r('2') + ' cm', '8 cm', '12 cm'], correta: 0, explicacao: 'D = a' + r('3') + ' = 4' + r('3') + ' cm.' },
          { enunciado: 'Um trapézio retângulo tem bases <strong>10 cm</strong> e <strong>16 cm</strong> e altura <strong>8 cm</strong>. Quanto mede o lado oblíquo?', opcoes: ['10 cm', '12 cm', '14 cm', '9 cm'], correta: 0, explicacao: 'Diferença das bases = 6 cm; lado<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> = 100 ⇒ 10 cm.' },
          { enunciado: 'Um barco navega <strong>15 km</strong> para o norte e depois <strong>20 km</strong> para o leste. A que distância está do ponto de partida?', opcoes: ['25 km', '35 km', '30 km', '22 km'], correta: 0, explicacao: '15<sup>2</sup> + 20<sup>2</sup> = 625 ⇒ 25 km.' },
          { enunciado: 'A diagonal de um retângulo mede <strong>15 cm</strong> e um lado mede <strong>9 cm</strong>. Qual é a área do retângulo?', opcoes: ['108 cm<sup>2</sup>', '135 cm<sup>2</sup>', '96 cm<sup>2</sup>', '120 cm<sup>2</sup>'], correta: 0, explicacao: 'Outro lado = ' + r('225 − 81') + ' = 12 cm; Área = 9 × 12 = 108 cm<sup>2</sup>.' },
          { enunciado: 'Na prova geométrica de Pitágoras por translação de 4 triângulos congruentes num quadrado de lado (b + c), a área livre restante vale:', opcoes: ['a<sup>2</sup> = b<sup>2</sup> + c<sup>2</sup>', '(b + c)<sup>2</sup>', '2bc', 'a<sup>2</sup> − 2bc'], correta: 0, explicacao: 'A mesma área livre forma o quadrado a<sup>2</sup> numa disposição e b<sup>2</sup> + c<sup>2</sup> na outra.' },
          { enunciado: 'Uma circunferência de raio <strong>10 cm</strong> tem uma corda de comprimento <strong>16 cm</strong>. Qual é a distância da corda ao centro?', opcoes: ['6 cm', '8 cm', '4 cm', '5 cm'], correta: 0, explicacao: 'Meia-corda = 8 cm; d<sup>2</sup> = 10<sup>2</sup> − 8<sup>2</sup> = 36 ⇒ d = 6 cm.' }
        ]
      }
    },
    'rm-painel-m3': {
      idAtividade: 'lab-mod-93-94-relacoes-metricas',
      titulo: 'Desafio: Relações Métricas no Triângulo Retângulo',
      tituloTop5: 'Desafio Relações Métricas (Mód. 93–94)',
      banco: {
        nivel1: [
          { enunciado: 'Num triângulo retângulo, as projeções dos catetos sobre a hipotenusa medem <strong>m = 4</strong> e <strong>n = 9</strong>. Quanto mede a altura <strong>h</strong>?', opcoes: ['6', '6,5', '13', '36'], correta: 0, explicacao: 'h<sup>2</sup> = m · n = 4 · 9 = 36 ⇒ h = 6.' },
          { enunciado: 'As projeções sobre a hipotenusa medem <strong>m = 3</strong> e <strong>n = 12</strong>. Quanto mede a hipotenusa <strong>a</strong>?', opcoes: ['15', '36', '6', '9'], correta: 0, explicacao: 'a = m + n = 3 + 12 = 15.' },
          { enunciado: 'Num triângulo retângulo, <strong>a = 10</strong>, <strong>b = 6</strong> e <strong>c = 8</strong>. Quanto mede a altura relativa à hipotenusa <strong>h</strong>?', opcoes: ['4,8', '5,0', '4,0', '6,4'], correta: 0, explicacao: 'a · h = b · c ⇒ 10h = 48 ⇒ h = 4,8.' },
          { enunciado: 'Se a hipotenusa mede <strong>a = 9</strong> e a projeção do cateto b mede <strong>m = 4</strong>, quanto mede o cateto <strong>b</strong>?', opcoes: ['6', '5', '13', '36'], correta: 0, explicacao: 'b<sup>2</sup> = a · m = 9 · 4 = 36 ⇒ b = 6.' },
          { enunciado: 'Qual relação métrica conecta a altura <strong>h</strong> e as projeções <strong>m</strong> e <strong>n</strong>?', opcoes: ['h<sup>2</sup> = m · n', 'h = m + n', 'h<sup>2</sup> = m<sup>2</sup> + n<sup>2</sup>', 'h = m · n'], correta: 0, explicacao: 'A altura relativa à hipotenusa é a média geométrica das projeções: h<sup>2</sup> = m · n.' },
          { enunciado: 'Qual relação métrica expressa o cálculo da área pelas duas bases (a · h e b · c)?', opcoes: ['a · h = b · c', 'a · b = c · h', 'a + h = b + c', 'h<sup>2</sup> = b · c'], correta: 0, explicacao: 'A área é (a·h)/2 = (b·c)/2 ⇒ a · h = b · c.' },
          { enunciado: 'As projeções medem <strong>m = 2</strong> e <strong>n = 8</strong>. Quanto mede a altura <strong>h</strong>?', opcoes: ['4', '5', '10', '16'], correta: 0, explicacao: 'h<sup>2</sup> = 2 · 8 = 16 ⇒ h = 4.' },
          { enunciado: 'Se <strong>a = 16</strong> e <strong>n = 9</strong>, quanto mede o cateto <strong>c</strong> (cuja projeção é n)?', opcoes: ['12', '15', '10', '14'], correta: 0, explicacao: 'c<sup>2</sup> = a · n = 16 · 9 = 144 ⇒ c = 12.' },
          { enunciado: 'A altura relativa à hipotenusa divide o triângulo retângulo em dois triângulos menores que são:', opcoes: ['Semelhantes entre si e semelhantes ao triângulo original', 'Sempre congruentes entre si', 'Equiláteros', 'Obtusângulos'], correta: 0, explicacao: 'Pelo critério AA, os três triângulos retângulos são semelhantes.' }
        ],
        nivel2: [
          { enunciado: 'Num triângulo retângulo, <strong>b = 6</strong> e sua projeção é <strong>m = 3,6</strong>. Quanto mede a hipotenusa <strong>a</strong>?', opcoes: ['10', '8', '9,6', '12'], correta: 0, explicacao: 'b<sup>2</sup> = a · m ⇒ 36 = 3,6a ⇒ a = 10.' },
          { enunciado: 'Num triângulo retângulo, <strong>h = 12</strong> e <strong>m = 9</strong>. Quanto mede a outra projeção <strong>n</strong>?', opcoes: ['16', '15', '25', '12'], correta: 0, explicacao: 'h<sup>2</sup> = m · n ⇒ 144 = 9n ⇒ n = 16.' },
          { enunciado: 'Num triângulo retângulo de catetos <strong>15</strong> e <strong>20</strong>, quanto mede a altura relativa à hipotenusa?', opcoes: ['12', '10', '14', '16'], correta: 0, explicacao: 'Hipotenusa a = 25; 25h = 15 · 20 = 300 ⇒ h = 12.' },
          { enunciado: 'As projeções medem <strong>m = 9</strong> e <strong>n = 16</strong>. Quanto mede o cateto <strong>b</strong> (associado a m)?', opcoes: ['15', '20', '12', '25'], correta: 0, explicacao: 'a = 25; b<sup>2</sup> = 25 · 9 = 225 ⇒ b = 15.' },
          { enunciado: 'Num triângulo retângulo, <strong>a = 20</strong> e <strong>b = 12</strong>. Quanto mede a projeção <strong>m</strong> de b sobre a hipotenusa?', opcoes: ['7,2', '12,8', '8,0', '6,4'], correta: 0, explicacao: '144 = 20m ⇒ m = 7,2.' },
          { enunciado: 'Se <strong>m = 4</strong> e <strong>n = 12</strong>, quanto mede a altura <strong>h</strong>?', opcoes: ['4' + r('3'), '8', '6', '2' + r('3')], correta: 0, explicacao: 'h<sup>2</sup> = 48 ⇒ h = ' + r('48') + ' = 4' + r('3') + '.' },
          { enunciado: 'Um triângulo retângulo tem catetos <strong>5 cm</strong> e <strong>12 cm</strong>. Qual é a altura relativa à hipotenusa?', opcoes: [fr('60', '13') + ' cm', fr('13', '60') + ' cm', '6 cm', '5 cm'], correta: 0, explicacao: 'a = 13; 13h = 5 · 12 = 60 ⇒ h = 60/13 cm.' },
          { enunciado: 'As projeções medem <strong>m = 1</strong> e <strong>n = 4</strong>. Qual é a <strong>área</strong> do triângulo retângulo?', opcoes: ['5', '10', '4', '2,5'], correta: 0, explicacao: 'a = 5, h = ' + r('4') + ' = 2 ⇒ Área = (5 × 2)/2 = 5.' },
          { enunciado: 'Se <strong>b = 15</strong> e <strong>c = 20</strong>, quanto mede a projeção <strong>n</strong> do cateto c?', opcoes: ['16', '9', '12', '15'], correta: 0, explicacao: 'a = 25; 20<sup>2</sup> = 25n ⇒ 400 = 25n ⇒ n = 16.' }
        ],
        nivel3: [
          { enunciado: 'Num triângulo retângulo, a hipotenusa mede <strong>13</strong> e a altura mede <strong>6</strong>. Qual é o produto das projeções <strong>m · n</strong>?', opcoes: ['36', '78', '13', '169'], correta: 0, explicacao: 'm · n = h<sup>2</sup> = 6<sup>2</sup> = 36.' },
          { enunciado: 'Num triângulo retângulo, <strong>h = 6</strong> e <strong>a = 15</strong>. Quais são as projeções <strong>m</strong> e <strong>n</strong>?', opcoes: ['3 e 12', '4 e 11', '6 e 9', '5 e 10'], correta: 0, explicacao: 'm + n = 15 e m · n = 36 ⇒ 3 e 12.' },
          { enunciado: 'Num triângulo retângulo, a razão entre as projeções é <strong>m / n = 1 / 4</strong> e a altura é <strong>h = 6</strong>. Quanto mede a hipotenusa?', opcoes: ['15', '12', '18', '10'], correta: 0, explicacao: 'n = 4m; m · 4m = 36 ⇒ m<sup>2</sup> = 9 ⇒ m = 3, n = 12 ⇒ a = 15.' },
          { enunciado: 'Qual é o valor de <strong>' + fr('1', 'b<sup>2</sup>') + ' + ' + fr('1', 'c<sup>2</sup>') + '</strong> num triângulo retângulo de altura <strong>h = 4</strong>?', opcoes: [fr('1', '16'), fr('1', '4'), '16', fr('1', '8')], correta: 0, explicacao: '1/b<sup>2</sup> + 1/c<sup>2</sup> = (b<sup>2</sup> + c<sup>2</sup>)/(b<sup>2</sup>c<sup>2</sup>) = a<sup>2</sup>/(a<sup>2</sup>h<sup>2</sup>) = 1/h<sup>2</sup> = 1/16.' },
          { enunciado: 'Num triângulo retângulo, <strong>b = 2' + r('5') + '</strong> e <strong>m = 2</strong>. Quanto mede o outro cateto <strong>c</strong>?', opcoes: ['4' + r('5'), '8', '4', '10'], correta: 0, explicacao: '20 = 2a ⇒ a = 10; n = 8; c<sup>2</sup> = 10 · 8 = 80 ⇒ c = 4' + r('5') + '.' },
          { enunciado: 'As projeções de um triângulo retângulo medem <strong>x</strong> e <strong>x + 5</strong>, e a altura mede <strong>6</strong>. Quanto vale <span class="m-var">x</span>?', opcoes: ['4', '3', '6', '5'], correta: 0, explicacao: 'x(x + 5) = 36 ⇒ x<sup>2</sup> + 5x − 36 = 0 ⇒ x = 4.' },
          { enunciado: 'Num triângulo retângulo, a altura relativa à hipotenusa mede <strong>4,8 cm</strong> e a hipotenusa mede <strong>10 cm</strong>. Qual é o <strong>perímetro</strong>?', opcoes: ['24 cm', '20 cm', '28 cm', '22 cm'], correta: 0, explicacao: 'b·c = 48 e b<sup>2</sup> + c<sup>2</sup> = 100 ⇒ b = 6, c = 8 ⇒ 6 + 8 + 10 = 24 cm.' },
          { enunciado: 'Se um cateto é o <strong>dobro</strong> do outro, qual é a razão entre suas projeções sobre a hipotenusa?', opcoes: ['4 : 1', '2 : 1', '1 : 1', '8 : 1'], correta: 0, explicacao: 'm/n = b<sup>2</sup>/c<sup>2</sup> = (2c)<sup>2</sup>/c<sup>2</sup> = 4 : 1.' },
          { enunciado: 'Num triângulo retângulo de catetos <strong>9</strong> e <strong>12</strong>, qual é a diferença entre as duas projeções (n − m)?', opcoes: ['4,2', '3,0', '5,4', '6,0'], correta: 0, explicacao: 'a = 15; m = 81/15 = 5,4; n = 144/15 = 9,6; n − m = 4,2.' }
        ]
      }
    },
    'tr-painel-m3': {
      idAtividade: 'lab-mod-97-trigonometria',
      titulo: 'Desafio: Razões Trigonométricas (SOH-CAH-TOA)',
      tituloTop5: 'Desafio Trigonometria (Mód. 97)',
      banco: {
        nivel1: [
          { enunciado: 'No triângulo retângulo, o <strong>seno</strong> de um ângulo agudo α é a razão:', opcoes: [fr('Cateto Oposto', 'Hipotenusa'), fr('Cateto Adjacente', 'Hipotenusa'), fr('Cateto Oposto', 'Cateto Adjacente'), fr('Hipotenusa', 'Cateto Oposto')], correta: 0, explicacao: 'SOH: sen α = Cateto Oposto / Hipotenusa.' },
          { enunciado: 'No triângulo retângulo, o <strong>cosseno</strong> de um ângulo agudo α é a razão:', opcoes: [fr('Cateto Adjacente', 'Hipotenusa'), fr('Cateto Oposto', 'Hipotenusa'), fr('Cateto Oposto', 'Cateto Adjacente'), fr('Hipotenusa', 'Cateto Adjacente')], correta: 0, explicacao: 'CAH: cos α = Cateto Adjacente / Hipotenusa.' },
          { enunciado: 'No triângulo retângulo, a <strong>tangente</strong> de um ângulo agudo α é a razão:', opcoes: [fr('Cateto Oposto', 'Cateto Adjacente'), fr('Cateto Adjacente', 'Cateto Oposto'), fr('Cateto Oposto', 'Hipotenusa'), fr('Cateto Adjacente', 'Hipotenusa')], correta: 0, explicacao: 'TOA: tg α = Cateto Oposto / Cateto Adjacente.' },
          { enunciado: 'Num triângulo retângulo <strong>3–4–5</strong>, qual é o <strong>seno</strong> do ângulo oposto ao cateto 3?', opcoes: ['0,6', '0,8', '0,75', '1,25'], correta: 0, explicacao: 'sen α = 3/5 = 0,6.' },
          { enunciado: 'Num triângulo retângulo <strong>3–4–5</strong>, qual é o <strong>cosseno</strong> do ângulo oposto ao cateto 3?', opcoes: ['0,8', '0,6', '0,75', '1,33'], correta: 0, explicacao: 'Cateto adjacente = 4 ⇒ cos α = 4/5 = 0,8.' },
          { enunciado: 'Num triângulo retângulo <strong>3–4–5</strong>, qual é a <strong>tangente</strong> do ângulo oposto ao cateto 3?', opcoes: ['0,75', '0,6', '0,8', '1,33'], correta: 0, explicacao: 'tg α = 3/4 = 0,75.' },
          { enunciado: 'Para qualquer ângulo agudo α, o valor de <strong>sen α</strong> está sempre entre:', opcoes: ['0 e 1', '1 e 2', '−1 e 0', '0 e 90'], correta: 0, explicacao: 'O cateto oposto é sempre menor que a hipotenusa ⇒ 0 < sen α < 1.' },
          { enunciado: 'Se dois triângulos retângulos têm o mesmo ângulo agudo α, o seno de α no triângulo maior é:', opcoes: ['Exatamente igual ao do triângulo menor', 'Maior que o do menor', 'Menor que o do menor', 'O dobro'], correta: 0, explicacao: 'Por semelhança (AA), as razões trigonométricas dependem apenas do ângulo, não do tamanho.' },
          { enunciado: 'Num triângulo retângulo <strong>5–12–13</strong>, qual é o seno do ângulo oposto ao cateto 5?', opcoes: [fr('5', '13'), fr('12', '13'), fr('5', '12'), fr('12', '5')], correta: 0, explicacao: 'sen α = 5/13.' }
        ],
        nivel2: [
          { enunciado: 'Sabendo que <strong>sen α = 0,6</strong> e a hipotenusa mede <strong>20 cm</strong>, quanto mede o cateto oposto a α?', opcoes: ['12 cm', '16 cm', '10 cm', '15 cm'], correta: 0, explicacao: 'CO = 20 × 0,6 = 12 cm.' },
          { enunciado: 'Sabendo que <strong>cos α = 0,8</strong> e o cateto adjacente mede <strong>24 m</strong>, quanto mede a hipotenusa?', opcoes: ['30 m', '19,2 m', '32 m', '28 m'], correta: 0, explicacao: '0,8 = 24/hip ⇒ hip = 24 ÷ 0,8 = 30 m.' },
          { enunciado: 'Sabendo que <strong>tg α = 0,75</strong> e o cateto adjacente mede <strong>12 m</strong>, quanto mede o cateto oposto?', opcoes: ['9 m', '16 m', '8 m', '10 m'], correta: 0, explicacao: 'CO = 12 × 0,75 = 9 m.' },
          { enunciado: 'Se α e β são os dois ângulos agudos de um triângulo retângulo (α + β = 90°), então <strong>sen α</strong> é igual a:', opcoes: ['cos β', 'sen β', 'tg β', '1 − cos β'], correta: 0, explicacao: 'O cateto oposto a α é o cateto adjacente a β ⇒ sen α = cos β.' },
          { enunciado: 'Se <strong>sen α = ' + fr('3', '5') + '</strong> e <strong>cos α = ' + fr('4', '5') + '</strong>, quanto vale <strong>tg α = ' + fr('sen α', 'cos α') + '</strong>?', opcoes: [fr('3', '4'), fr('4', '3'), fr('12', '25'), fr('7', '5')], correta: 0, explicacao: '(3/5) ÷ (4/5) = 3/4.' },
          { enunciado: 'Num triângulo retângulo <strong>8–15–17</strong>, qual é a tangente do ângulo oposto ao cateto 15?', opcoes: [fr('15', '8'), fr('8', '15'), fr('15', '17'), fr('8', '17')], correta: 0, explicacao: 'tg = CO/CA = 15/8.' },
          { enunciado: 'Uma rampa tem inclinação α com <strong>sen α = 0,2</strong> e comprimento <strong>15 m</strong>. Qual altura ela vence?', opcoes: ['3 m', '7,5 m', '4 m', '2,5 m'], correta: 0, explicacao: 'h = 15 × 0,2 = 3 m.' },
          { enunciado: 'Se <strong>sen α = 0,6</strong> (α agudo), quanto vale <strong>cos α</strong> pela relação fundamental <strong>sen<sup>2</sup>α + cos<sup>2</sup>α = 1</strong>?', opcoes: ['0,8', '0,4', '0,6', '0,64'], correta: 0, explicacao: '0,36 + cos<sup>2</sup>α = 1 ⇒ cos<sup>2</sup>α = 0,64 ⇒ cos α = 0,8.' },
          { enunciado: 'Num triângulo retângulo isósceles (catetos iguais), quanto vale a <strong>tangente</strong> de cada ângulo agudo?', opcoes: ['1', '0,5', r('2'), '2'], correta: 0, explicacao: 'tg 45° = L / L = 1.' }
        ],
        nivel3: [
          { enunciado: 'Se <strong>cos α = ' + fr('5', '13') + '</strong> (α agudo), quanto vale <strong>tg α</strong>?', opcoes: [fr('12', '5'), fr('5', '12'), fr('12', '13'), fr('8', '5')], correta: 0, explicacao: 'No triângulo 5–12–13, CO = 12 e CA = 5 ⇒ tg α = 12/5.' },
          { enunciado: 'Se <strong>tg α = 2</strong> (α agudo), quanto vale <strong>sen α</strong>?', opcoes: [fr('2' + r('5'), '5'), fr(r('5'), '5'), fr('2', '3'), fr('1', '2')], correta: 0, explicacao: 'Catetos 2 e 1 ⇒ hipotenusa ' + r('5') + ' ⇒ sen α = 2/' + r('5') + ' = 2' + r('5') + '/5.' },
          { enunciado: 'O produto <strong>tg α · tg(90° − α)</strong> para qualquer ângulo agudo α vale sempre:', opcoes: ['1', '0', '2', 'sen α'], correta: 0, explicacao: '(CO/CA) · (CA/CO) = 1.' },
          { enunciado: 'A soma <strong>sen<sup>2</sup> 20° + sen<sup>2</sup> 70°</strong> vale:', opcoes: ['1', '0,5', '2', '0'], correta: 0, explicacao: 'Como sen 70° = cos 20°, temos sen<sup>2</sup> 20° + cos<sup>2</sup> 20° = 1.' },
          { enunciado: 'Uma pipa tem <strong>50 m</strong> de linha esticada formando ângulo α com o chão (<strong>sen α = 0,84</strong>). Se o menino segura a linha a <strong>1,2 m</strong> do chão, qual é a altura da pipa?', opcoes: ['43,2 m', '42,0 m', '40,8 m', '45,0 m'], correta: 0, explicacao: '50 × 0,84 = 42 m; somando 1,2 m da mão: 43,2 m.' },
          { enunciado: 'Num triângulo retângulo, <strong>sen α = ' + fr('1', '3') + '</strong>. Quanto vale <strong>cos α</strong>?', opcoes: [fr('2' + r('2'), '3'), fr('2', '3'), fr(r('2'), '3'), fr('8', '9')], correta: 0, explicacao: 'cos<sup>2</sup>α = 1 − 1/9 = 8/9 ⇒ cos α = 2' + r('2') + '/3.' },
          { enunciado: 'Uma estrada tem declive de <strong>10%</strong> (tg α = 0,10). Ao avançar <strong>200 m</strong> na horizontal, quanto ela sobe na vertical?', opcoes: ['20 m', '10 m', '2 m', '200 m'], correta: 0, explicacao: 'h = 200 × 0,10 = 20 m.' },
          { enunciado: 'Se <strong>sen α = cos α</strong> (com 0° &lt; α &lt; 90°), qual é a medida de α?', opcoes: ['45°', '30°', '60°', '90°'], correta: 0, explicacao: 'sen α / cos α = 1 ⇒ tg α = 1 ⇒ α = 45°.' },
          { enunciado: 'Num retângulo de diagonal <strong>20 cm</strong>, a diagonal forma ângulo α com a base (<strong>cos α = 0,8</strong>). Qual é o perímetro do retângulo?', opcoes: ['56 cm', '48 cm', '60 cm', '28 cm'], correta: 0, explicacao: 'Base = 16 cm, altura = 12 cm ⇒ Perímetro = 2(16 + 12) = 56 cm.' }
        ]
      }
    },
    'tt-painel-m3': {
      idAtividade: 'lab-mod-98-99-tabela-trig',
      titulo: 'Desafio: Tabela Trigonométrica & Aplicações',
      tituloTop5: 'Desafio Tabela Trigonométrica (Mód. 98–99)',
      banco: {
        nivel1: [
          { enunciado: 'Conforme o ângulo agudo α aumenta de <strong>1° até 89°</strong>, o valor de <strong>sen α</strong>:', opcoes: ['Aumenta (cresce de próximo de 0 até próximo de 1)', 'Diminui', 'Permanece constante', 'Fica negativo'], correta: 0, explicacao: 'O seno é crescente no 1º quadrante (de 0 até 1).' },
          { enunciado: 'Conforme o ângulo agudo α aumenta de <strong>1° até 89°</strong>, o valor de <strong>cos α</strong>:', opcoes: ['Diminui (decresce de próximo de 1 até próximo de 0)', 'Aumenta', 'Permanece constante', 'Passa de 1'], correta: 0, explicacao: 'O cosseno é decrescente no 1º quadrante.' },
          { enunciado: 'Use <strong>sen 37° ≈ 0,60</strong>. Um avião decola sob 37° e percorre <strong>500 m</strong> na trajetória inclinada. Qual é sua altitude?', opcoes: ['300 m', '400 m', '250 m', '350 m'], correta: 0, explicacao: 'h = 500 × 0,60 = 300 m.' },
          { enunciado: 'Use <strong>tg 20° ≈ 0,36</strong>. A <strong>50 m</strong> de um prédio, o topo é visto sob 20°. Qual é a altura acima dos olhos?', opcoes: ['18 m', '20 m', '36 m', '14 m'], correta: 0, explicacao: 'h = 50 × 0,36 = 18 m.' },
          { enunciado: 'Use <strong>cos 53° ≈ 0,60</strong>. Uma escada de <strong>10 m</strong> forma 53° com o chão. A que distância da parede está sua base?', opcoes: ['6 m', '8 m', '5,3 m', '7,5 m'], correta: 0, explicacao: 'd = 10 × 0,60 = 6 m.' },
          { enunciado: 'Na tabela trigonométrica, <strong>sen 25°</strong> tem exatamente o mesmo valor que:', opcoes: ['cos 65°', 'cos 25°', 'tg 65°', 'sen 65°'], correta: 0, explicacao: '25° + 65° = 90° (ângulos complementares) ⇒ sen 25° = cos 65°.' },
          { enunciado: 'Use <strong>tg 40° ≈ 0,84</strong>. Se o cateto adjacente mede <strong>10 m</strong>, quanto mede o cateto oposto?', opcoes: ['8,4 m', '11,9 m', '4,0 m', '84 m'], correta: 0, explicacao: 'CO = 10 × 0,84 = 8,4 m.' },
          { enunciado: 'Se na tabela <strong>cos 72° ≈ 0,31</strong>, então <strong>sen 18°</strong> vale aproximadamente:', opcoes: ['0,31', '0,69', '0,95', '0,18'], correta: 0, explicacao: '18° + 72° = 90° ⇒ sen 18° = cos 72° ≈ 0,31.' },
          { enunciado: 'Para ângulos maiores que <strong>45°</strong> (até 89°), o valor de <strong>tg α</strong> é sempre:', opcoes: ['Maior que 1', 'Menor que 1', 'Igual a 0', 'Negativo'], correta: 0, explicacao: 'Para α > 45°, o cateto oposto supera o adjacente ⇒ tg α > 1.' }
        ],
        nivel2: [
          { enunciado: 'Use <strong>sen 25° ≈ 0,42</strong>. Uma rampa precisa vencer <strong>4,2 m</strong> de altura sob ângulo de 25°. Qual deve ser seu comprimento?', opcoes: ['10 m', '1,76 m', '8,4 m', '12 m'], correta: 0, explicacao: '0,42 = 4,2/L ⇒ L = 4,2 ÷ 0,42 = 10 m.' },
          { enunciado: 'Use <strong>tg 32° ≈ 0,62</strong>. Um observador de <strong>1,6 m</strong> de altura vê o topo de uma torre a <strong>50 m</strong> de distância sob 32°. Qual é a altura total da torre?', opcoes: ['32,6 m', '31,0 m', '29,4 m', '35,2 m'], correta: 0, explicacao: '50 × 0,62 = 31 m; somando 1,6 m do observador = 32,6 m.' },
          { enunciado: 'Use <strong>cos 37° ≈ 0,80</strong>. Uma ponte estaiada tem um cabo de <strong>40 m</strong> formando 37° com o tabuleiro. Qual é a projeção horizontal do cabo?', opcoes: ['32 m', '24 m', '50 m', '30 m'], correta: 0, explicacao: 'x = 40 × 0,80 = 32 m.' },
          { enunciado: 'Use <strong>tg 50° ≈ 1,19</strong>. Uma torre de <strong>23,8 m</strong> projeta sombra sob raios solares a 50° com o chão. Qual é o comprimento da sombra?', opcoes: ['20 m', '28,3 m', '15 m', '25 m'], correta: 0, explicacao: '1,19 = 23,8/s ⇒ s = 23,8 ÷ 1,19 = 20 m.' },
          { enunciado: 'Qual razão devemos consultar na tabela para achar a <strong>hipotenusa</strong> conhecendo o ângulo α e o <strong>cateto adjacente</strong>?', opcoes: ['cos α', 'sen α', 'tg α', '1 / tg α'], correta: 0, explicacao: 'cos α = CA / hipotenusa.' },
          { enunciado: 'Use <strong>sen 15° ≈ 0,26</strong>. Um teleférico percorre <strong>300 m</strong> de cabo inclinado a 15°. Quanto ele subiu na vertical?', opcoes: ['78 m', '45 m', '115 m', '65 m'], correta: 0, explicacao: 'h = 300 × 0,26 = 78 m.' },
          { enunciado: 'Use <strong>tg 27° ≈ 0,51</strong>. Para cruzar um rio, mede-se <strong>100 m</strong> na margem e visa-se um ponto na outra margem a 27°. Qual é a largura do rio?', opcoes: ['51 m', '27 m', '196 m', '62 m'], correta: 0, explicacao: 'L = 100 × 0,51 = 51 m.' },
          { enunciado: 'Se <strong>sen α ≈ 0,50</strong> na tabela, qual é o ângulo α?', opcoes: ['30°', '45°', '60°', '25°'], correta: 0, explicacao: 'sen 30° = 0,5.' },
          { enunciado: 'Use <strong>cos 20° ≈ 0,94</strong>. Um telhado de <strong>5 m</strong> de caimento inclinado a 20° cobre qual largura horizontal?', opcoes: ['4,7 m', '5,3 m', '4,0 m', '3,8 m'], correta: 0, explicacao: 'x = 5 × 0,94 = 4,7 m.' }
        ],
        nivel3: [
          { enunciado: 'Use <strong>tg 35° ≈ 0,70</strong> e <strong>tg 55° ≈ 1,43</strong>. Um barco a <strong>100 m</strong> de um farol vê a base a 0° e o topo a 35°. Quanto mais próximo o barco precisa ficar para ver o topo a 55°? (Aprox.)', opcoes: ['Cerca de 51 m mais próximo', 'Cerca de 20 m mais próximo', 'Cerca de 70 m mais próximo', 'Cerca de 10 m mais próximo'], correta: 0, explicacao: 'h = 70 m. Nova distância d = 70 ÷ 1,43 ≈ 49 m ⇒ aproximou 100 − 49 = 51 m.' },
          { enunciado: 'Use <strong>sen 37° ≈ 0,60</strong> e <strong>cos 37° ≈ 0,80</strong>. Qual é a <strong>área</strong> de um retângulo cuja diagonal mede <strong>25 cm</strong> e forma 37° com a base?', opcoes: ['300 cm<sup>2</sup>', '250 cm<sup>2</sup>', '350 cm<sup>2</sup>', '200 cm<sup>2</sup>'], correta: 0, explicacao: 'Base = 20 cm, altura = 15 cm ⇒ Área = 20 × 15 = 300 cm<sup>2</sup>.' },
          { enunciado: 'Use <strong>tg 22° ≈ 0,40</strong>. Do alto de um farol de <strong>40 m</strong>, um navio é avistado sob ângulo de depressão de 22°. A que distância horizontal está o navio?', opcoes: ['100 m', '16 m', '80 m', '120 m'], correta: 0, explicacao: 'tg 22° = 40/d ⇒ d = 40 ÷ 0,40 = 100 m.' },
          { enunciado: 'Um triângulo isósceles tem base <strong>20 cm</strong> e ângulos da base de <strong>35°</strong> (use <strong>tg 35° ≈ 0,70</strong>). Qual é sua altura?', opcoes: ['7 cm', '14 cm', '10 cm', '8,5 cm'], correta: 0, explicacao: 'Meia-base = 10 cm ⇒ h = 10 × 0,70 = 7 cm.' },
          { enunciado: 'Use <strong>sen 20° ≈ 0,34</strong> e <strong>cos 20° ≈ 0,94</strong>. Qual é o valor aproximado de <strong>tg 20°</strong>?', opcoes: ['0,36', '0,60', '2,76', '0,32'], correta: 0, explicacao: 'tg 20° = 0,34 ÷ 0,94 ≈ 0,36.' },
          { enunciado: 'Uma escada rolante sobe <strong>6 m</strong> com ângulo de <strong>30°</strong> (sen 30° = 0,5). Se a velocidade é <strong>0,5 m/s</strong>, quanto tempo leva a subida?', opcoes: ['24 s', '12 s', '18 s', '30 s'], correta: 0, explicacao: 'Comprimento = 6 ÷ 0,5 = 12 m; tempo = 12 ÷ 0,5 = 24 s.' },
          { enunciado: 'Use <strong>cos 60° = 0,50</strong>. Um pêndulo de <strong>2 m</strong> é afastado 60° da vertical. Quanto a ponta subiu em relação ao ponto mais baixo?', opcoes: ['1 m', '1,5 m', '0,5 m', '1,73 m'], correta: 0, explicacao: 'Altura vertical da haste = 2 · cos 60° = 1 m ⇒ subiu 2 − 1 = 1 m.' },
          { enunciado: 'Use <strong>tg 10° ≈ 0,18</strong>. Um balão a <strong>90 m</strong> de altura é visto sob 10°. Qual é a distância horizontal até o ponto sob o balão?', opcoes: ['500 m', '162 m', '450 m', '360 m'], correta: 0, explicacao: 'd = 90 ÷ 0,18 = 500 m.' },
          { enunciado: 'Qual relação é <strong>sempre verdadeira</strong> para qualquer ângulo agudo α na tabela?', opcoes: ['tg α = sen α / cos α', 'sen α + cos α = 1', 'tg α = cos α / sen α', 'sen α · cos α = 1'], correta: 0, explicacao: 'tg α = (CO/H) ÷ (CA/H) = sen α / cos α.' }
        ]
      }
    },
    'nt-painel-m3': {
      idAtividade: 'lab-mod-100-101-angulos-notaveis',
      titulo: 'Desafio: Ângulos Notáveis (30°, 45° e 60°)',
      tituloTop5: 'Desafio Ângulos Notáveis (Mód. 100–101)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é o valor exato de <strong>sen 30°</strong>?', opcoes: [fr('1', '2'), fr(r('2'), '2'), fr(r('3'), '2'), '1'], correta: 0, explicacao: 'sen 30° = 1/2.' },
          { enunciado: 'Qual é o valor exato de <strong>cos 60°</strong>?', opcoes: [fr('1', '2'), fr(r('3'), '2'), fr(r('2'), '2'), r('3')], correta: 0, explicacao: 'cos 60° = sen 30° = 1/2.' },
          { enunciado: 'Qual é o valor exato de <strong>tg 45°</strong>?', opcoes: ['1', fr(r('3'), '3'), r('3'), fr(r('2'), '2')], correta: 0, explicacao: 'tg 45° = 1.' },
          { enunciado: 'Qual é o valor exato de <strong>sen 45°</strong>?', opcoes: [fr(r('2'), '2'), fr('1', '2'), fr(r('3'), '2'), '1'], correta: 0, explicacao: 'sen 45° = ' + r('2') + '/2.' },
          { enunciado: 'Qual é o valor exato de <strong>sen 60°</strong>?', opcoes: [fr(r('3'), '2'), fr('1', '2'), fr(r('2'), '2'), r('3')], correta: 0, explicacao: 'sen 60° = ' + r('3') + '/2.' },
          { enunciado: 'Qual é o valor exato de <strong>cos 30°</strong>?', opcoes: [fr(r('3'), '2'), fr('1', '2'), fr(r('2'), '2'), fr(r('3'), '3')], correta: 0, explicacao: 'cos 30° = sen 60° = ' + r('3') + '/2.' },
          { enunciado: 'Qual é o valor exato de <strong>tg 60°</strong>?', opcoes: [r('3'), fr(r('3'), '3'), '1', fr(r('3'), '2')], correta: 0, explicacao: 'tg 60° = ' + r('3') + '.' },
          { enunciado: 'Qual é o valor exato de <strong>tg 30°</strong>?', opcoes: [fr(r('3'), '3'), r('3'), '1', fr('1', '2')], correta: 0, explicacao: 'tg 30° = ' + r('3') + '/3.' },
          { enunciado: 'Num triângulo retângulo de hipotenusa <strong>12 cm</strong> e ângulo de <strong>30°</strong>, quanto mede o cateto oposto a 30°?', opcoes: ['6 cm', '6' + r('3') + ' cm', '6' + r('2') + ' cm', '12' + r('3') + ' cm'], correta: 0, explicacao: 'Cateto oposto a 30° é metade da hipotenusa: 12 × 1/2 = 6 cm.' }
        ],
        nivel2: [
          { enunciado: 'Num triângulo retângulo de hipotenusa <strong>10 cm</strong> e ângulo de <strong>60°</strong>, quanto mede o cateto oposto a 60°?', opcoes: ['5' + r('3') + ' cm', '5 cm', '5' + r('2') + ' cm', '10' + r('3') + ' cm'], correta: 0, explicacao: '10 · sen 60° = 10 · (' + r('3') + '/2) = 5' + r('3') + ' cm.' },
          { enunciado: 'Num triângulo retângulo de hipotenusa <strong>8 cm</strong> e ângulo de <strong>45°</strong>, quanto mede cada cateto?', opcoes: ['4' + r('2') + ' cm', '4 cm', '8' + r('2') + ' cm', '4' + r('3') + ' cm'], correta: 0, explicacao: '8 · (' + r('2') + '/2) = 4' + r('2') + ' cm.' },
          { enunciado: 'Uma árvore projeta sombra de <strong>10 m</strong> quando os raios solares formam <strong>60°</strong> com o chão. Qual é a altura da árvore?', opcoes: ['10' + r('3') + ' m', '5' + r('3') + ' m', '10 m', '20 m'], correta: 0, explicacao: 'h = 10 · tg 60° = 10' + r('3') + ' m.' },
          { enunciado: 'Uma torre projeta sombra de <strong>15 m</strong> quando o sol está a <strong>45°</strong>. Qual é a altura da torre?', opcoes: ['15 m', '15' + r('2') + ' m', '15' + r('3') + ' m', '7,5 m'], correta: 0, explicacao: 'tg 45° = 1 ⇒ h = 15 m.' },
          { enunciado: 'Calcule o valor da expressão <strong>2 · sen 30° + tg 45°</strong>:', opcoes: ['2', '1', '3', r('2')], correta: 0, explicacao: '2 · (1/2) + 1 = 1 + 1 = 2.' },
          { enunciado: 'Calcule <strong>sen<sup>2</sup> 60° + cos<sup>2</sup> 60°</strong>:', opcoes: ['1', fr('3', '4'), fr('1', '2'), '2'], correta: 0, explicacao: '3/4 + 1/4 = 1.' },
          { enunciado: 'Um prédio de <strong>12 m</strong> projeta sombra quando o sol forma <strong>30°</strong> com o chão. Qual é o comprimento da sombra?', opcoes: ['12' + r('3') + ' m', '4' + r('3') + ' m', '24 m', '6' + r('3') + ' m'], correta: 0, explicacao: 'tg 30° = 12/s ⇒ s = 12 / (' + r('3') + '/3) = 12' + r('3') + ' m.' },
          { enunciado: 'Uma rampa de <strong>14 m</strong> forma ângulo de <strong>30°</strong> com o piso. Qual é o desnível vertical vencido?', opcoes: ['7 m', '7' + r('3') + ' m', '7' + r('2') + ' m', '28 m'], correta: 0, explicacao: 'h = 14 · sen 30° = 7 m.' },
          { enunciado: 'Calcule <strong>tg 30° · tg 60°</strong>:', opcoes: ['1', '3', r('3'), fr('1', '3')], correta: 0, explicacao: '(' + r('3') + '/3) · ' + r('3') + ' = 3/3 = 1.' }
        ],
        nivel3: [
          { enunciado: 'Calcule <strong>' + fr('sen 60° + cos 30°', 'tg 60°') + '</strong>:', opcoes: ['1', r('3'), fr('1', '2'), '2'], correta: 0, explicacao: '(' + r('3') + '/2 + ' + r('3') + '/2) / ' + r('3') + ' = ' + r('3') + '/' + r('3') + ' = 1.' },
          { enunciado: 'Um observador vê o topo de uma torre sob <strong>30°</strong>. Ao caminhar <strong>20 m</strong> em direção à torre, passa a vê-lo sob <strong>60°</strong>. Qual é a altura da torre?', opcoes: ['10' + r('3') + ' m', '20' + r('3') + ' m', '10 m', '15' + r('3') + ' m'], correta: 0, explicacao: 'O triângulo externo é isósceles de lado 20 m ⇒ h = 20 · sen 60° = 10' + r('3') + ' m.' },
          { enunciado: 'Qual é a <strong>área</strong> de um triângulo com lados <strong>8 cm</strong> e <strong>10 cm</strong> formando ângulo de <strong>30°</strong> entre si?', opcoes: ['20 cm<sup>2</sup>', '40 cm<sup>2</sup>', '20' + r('3') + ' cm<sup>2</sup>', '80 cm<sup>2</sup>'], correta: 0, explicacao: 'A = (1/2) · 8 · 10 · sen 30° = 40 · (1/2) = 20 cm<sup>2</sup>.' },
          { enunciado: 'Calcule <strong>(sen 45° + cos 45°)<sup>2</sup></strong>:', opcoes: ['2', '1', r('2'), '4'], correta: 0, explicacao: '(' + r('2') + ')<sup>2</sup> = 2.' },
          { enunciado: 'Num triângulo retângulo, o cateto oposto a <strong>60°</strong> mede <strong>9 cm</strong>. Quanto mede a hipotenusa?', opcoes: ['6' + r('3') + ' cm', '9' + r('3') + ' cm', '18 cm', '4,5' + r('3') + ' cm'], correta: 0, explicacao: 'h = 9 / (' + r('3') + '/2) = 18/' + r('3') + ' = 6' + r('3') + ' cm.' },
          { enunciado: 'Uma escada apoiada na parede forma <strong>60°</strong> com o chão e tem base a <strong>3 m</strong> da parede. Qual é o comprimento da escada?', opcoes: ['6 m', '3' + r('3') + ' m', '6' + r('3') + ' m', '3' + r('2') + ' m'], correta: 0, explicacao: 'cos 60° = 3/L ⇒ 1/2 = 3/L ⇒ L = 6 m.' },
          { enunciado: 'Calcule <strong>4 · cos<sup>2</sup> 30° − 2 · sen<sup>2</sup> 45°</strong>:', opcoes: ['2', '3', '1', '4'], correta: 0, explicacao: '4·(3/4) − 2·(1/2) = 3 − 1 = 2.' },
          { enunciado: 'Um losango tem lado <strong>6 cm</strong> e ângulo agudo de <strong>60°</strong>. Qual é sua altura?', opcoes: ['3' + r('3') + ' cm', '3 cm', '6' + r('3') + ' cm', '3' + r('2') + ' cm'], correta: 0, explicacao: 'h = 6 · sen 60° = 3' + r('3') + ' cm.' },
          { enunciado: 'De onde vêm os valores exatos de <strong>30° e 60°</strong>?', opcoes: ['Da altura de um triângulo equilátero dividido ao meio', 'Da diagonal de um quadrado', 'De um hexágono irregular', 'De uma aproximação decimal'], correta: 0, explicacao: 'Dividindo um triângulo equilátero de lado L ao meio, obtemos os ângulos 30°, 60° e 90° com lados L, L/2 e L' + r('3') + '/2.' }
        ]
      }
    }
  };

  function montarDesafiosG6() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      for (var i = 0; i < painel.children.length; i++) {
        painel.children[i].style.display = 'none';
      }
      var wrap = document.createElement('div');
      wrap.innerHTML = '<div id="l5-desafio-box"></div><div id="l5-top5-box" style="margin-top:0.85rem;"></div>';
      painel.appendChild(wrap);
      window.CMAT_DESAFIO.montar({
        containerId: 'l5-desafio-box',
        top5ContainerId: 'l5-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosG6);
  window.CMAT_DESAFIOS_L5_G6 = CONFIGS;
})();
