/* =========================================================================
   CMAT — Desafios Universais do Livro 3 • Grupo 3 (5 Novos Laboratórios × 27q = 135q)
   Módulos 37–39, 42–43, 47–48, 49–50, 54
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var CONFIGS = {
    'l3-painel-sp': {
      idAtividade: 'lab-mod-37-39-segmentos-proporcionais',
      titulo: 'Desafio: Segmentos Proporcionais',
      tituloTop5: 'Desafio Segmentos Proporcionais (Mód. 37–39)',
      banco: {
        nivel1: [
          { enunciado: 'Para calcular a razão entre dois segmentos AB e CD, suas medidas devem estar:', opcoes: ['Na mesma unidade de comprimento', 'Em unidades diferentes', 'Sempre em metros', 'Sempre em polegadas'], correta: 0, explicacao: 'Razão entre grandezas da mesma espécie exige unidade igual.' },
          { enunciado: 'Qual é a razão entre AB = 6 cm e CD = 12 cm?', opcoes: [fr('1', '2'), '2', '6', fr('2', '3')], correta: 0, explicacao: '6/12 = 1/2.' },
          { enunciado: 'Os segmentos 4, 6, 8 e x são proporcionais nessa ordem. Qual é o valor de <strong>x</strong>?', opcoes: ['12', '10', '16', '3'], correta: 0, explicacao: '4/6 = 8/x ⇒ 4x = 48 ⇒ x = 12.' },
          { enunciado: 'Converta <strong>2 m</strong> para centímetros antes de comparar com 50 cm. A razão 2 m / 50 cm é:', opcoes: ['4', fr('1', '4'), '25', '0,04'], correta: 0, explicacao: '200 cm / 50 cm = 4.' },
          { enunciado: 'Se AB/CD = 3 e CD = 5 cm, quanto mede AB?', opcoes: ['15 cm', '8 cm', '1,6 cm', '20 cm'], correta: 0, explicacao: 'AB = 3 · 5 = 15 cm.' },
          { enunciado: 'Na proporção 2/5 = x/15, o valor de x é:', opcoes: ['6', '3', '10', '7,5'], correta: 0, explicacao: '5x = 30 ⇒ x = 6.' },
          { enunciado: 'Em uma escala 1 : 100, um segmento de 4 cm no papel representa na realidade:', opcoes: ['4 m', '40 cm', '40 m', '400 m'], correta: 0, explicacao: '4 × 100 cm = 400 cm = 4 m.' },
          { enunciado: 'Os números 2, 3, 6 e 9 formam uma proporção porque:', opcoes: ['2 · 9 = 3 · 6 (= 18)', '2 + 9 = 3 + 6', '9 − 6 = 3 − 2', 'Todos são inteiros'], correta: 0, explicacao: 'Produto dos extremos = produto dos meios.' },
          { enunciado: 'Qual é a razão entre 15 cm e 3 cm?', opcoes: ['5', '12', '18', fr('1', '5')], correta: 0, explicacao: '15 / 3 = 5.' }
        ],
        nivel2: [
          { enunciado: 'Qual é a quarta proporcional entre <strong>3, 5 e 12</strong> nessa ordem?', opcoes: ['20', '15', '18', '7,2'], correta: 0, explicacao: '3/5 = 12/x ⇒ x = 60/3 = 20.' },
          { enunciado: 'Um segmento AB de <strong>35 cm</strong> é dividido por P na razão <strong>AP/PB = 2/5</strong>. Quanto mede AP?', opcoes: ['10 cm', '25 cm', '14 cm', '7 cm'], correta: 0, explicacao: '2k + 5k = 35 ⇒ k = 5 ⇒ AP = 10 cm.' },
          { enunciado: 'A razão entre as idades de dois segmentos é 3 : 4 e a diferença entre eles é 8 cm. O maior mede:', opcoes: ['32 cm', '24 cm', '16 cm', '28 cm'], correta: 0, explicacao: '4k − 3k = 8 ⇒ k = 8 ⇒ maior = 32 cm.' },
          { enunciado: 'Numa planta de escala <strong>1 : 500</strong>, uma rua de 60 m é desenhada com comprimento:', opcoes: ['12 cm', '6 cm', '30 cm', '1,2 cm'], correta: 0, explicacao: '6000 cm / 500 = 12 cm.' },
          { enunciado: 'Se <strong>x/4 = (x + 6)/10</strong>, quanto vale <strong>x</strong>?', opcoes: ['4', '6', '2', '8'], correta: 0, explicacao: '10x = 4x + 24 ⇒ 6x = 24 ⇒ x = 4.' },
          { enunciado: 'O ponto M divide um segmento de 24 cm na razão 1 : 3. As duas partes medem:', opcoes: ['6 cm e 18 cm', '8 cm e 16 cm', '4 cm e 20 cm', '10 cm e 14 cm'], correta: 0, explicacao: 'k + 3k = 24 ⇒ k = 6.' },
          { enunciado: 'Se AB = 1,2 m e CD = 40 cm, a razão AB/CD vale:', opcoes: ['3', '0,03', '30', fr('1', '3')], correta: 0, explicacao: '120 cm / 40 cm = 3.' },
          { enunciado: 'Dois segmentos somam 45 cm e estão na razão 4 : 5. O menor mede:', opcoes: ['20 cm', '25 cm', '18 cm', '15 cm'], correta: 0, explicacao: '9k = 45 ⇒ k = 5 ⇒ 4k = 20 cm.' },
          { enunciado: 'Se (a, 6, 8, 12) são proporcionais nessa ordem, quanto vale <strong>a</strong>?', opcoes: ['4', '3', '6', '9'], correta: 0, explicacao: '12a = 48 ⇒ a = 4.' }
        ],
        nivel3: [
          { enunciado: 'Um segmento AB = 20 cm tem um ponto Q externo à esquerda com QA/QB = 1/3. Quanto mede QA?', opcoes: ['10 cm', '5 cm', '15 cm', '20 cm'], correta: 0, explicacao: 'QB = QA + 20 ⇒ 3·QA = QA + 20 ⇒ QA = 10 cm.' },
          { enunciado: 'A razão áurea φ ≈ 1,618 satisfaz a/b = (a+b)/a. Se b = 10 cm, a vale aproximadamente:', opcoes: ['16,2 cm', '15 cm', '18 cm', '12 cm'], correta: 0, explicacao: 'a ≈ 1,618 · 10 ≈ 16,2 cm.' },
          { enunciado: 'Se <strong>x/y = 2/3</strong> e <strong>x² + y² = 52</strong> (positivos), quanto vale <strong>x + y</strong>?', opcoes: ['10', '5', '12', '14'], correta: 0, explicacao: '4k²+9k²=52 ⇒ k²=4 ⇒ k=2 ⇒ x=4, y=6 ⇒ 10.' },
          { enunciado: 'Três segmentos proporcionais a 2, 3 e 5 têm soma igual a 80 cm. A diferença entre o maior e o menor é:', opcoes: ['24 cm', '16 cm', '32 cm', '40 cm'], correta: 0, explicacao: '10k=80 ⇒ k=8 ⇒ (5−2)·8 = 24 cm.' },
          { enunciado: 'A razão entre dois segmentos é 5/7. Se ambos aumentarem 4 cm, a nova razão será 3/4. O menor original mede:', opcoes: ['20 cm', '28 cm', '15 cm', '10 cm'], correta: 0, explicacao: '(5k+4)/(7k+4)=3/4 ⇒ 20k+16=21k+12 ⇒ k=4 ⇒ 20 cm.' },
          { enunciado: 'Um mapa tem escala 1 : 250.000. Uma distância de 8 cm no mapa equivale a:', opcoes: ['20 km', '2 km', '200 km', '25 km'], correta: 0, explicacao: '8×250.000 cm = 2.000.000 cm = 20 km.' },
          { enunciado: 'Qual é a <strong>média geométrica</strong> (3ª proporcional do meio) entre 4 cm e 9 cm?', opcoes: ['6 cm', '6,5 cm', '5 cm', '13 cm'], correta: 0, explicacao: 'x² = 4·9 = 36 ⇒ x = 6 cm.' },
          { enunciado: 'Se a/b = c/d = 3/2, então (a + c)/(b + d) vale:', opcoes: [fr('3', '2'), fr('9', '4'), '3', '1'], correta: 0, explicacao: 'Propriedade da soma dos antecedentes e consequentes.' },
          { enunciado: 'Na proporção x/6 = 24/x (x > 0), o valor de x é:', opcoes: ['12', '18', '15', '9'], correta: 0, explicacao: 'x² = 144 ⇒ x = 12.' }
        ]
      }
    },

    'l3-painel-sem': {
      idAtividade: 'lab-mod-42-43-semelhanca',
      titulo: 'Desafio: Semelhança de Polígonos',
      tituloTop5: 'Desafio Semelhança (Mód. 42–43)',
      banco: {
        nivel1: [
          { enunciado: 'Para que dois polígonos sejam <strong>semelhantes</strong>, é necessário que tenham:', opcoes: ['Ângulos correspondentes iguais E lados proporcionais', 'Apenas ângulos iguais', 'Apenas lados proporcionais', 'Mesma área'], correta: 0, explicacao: 'As duas condições precisam valer simultaneamente.' },
          { enunciado: 'Qual par de figuras é SEMPRE semelhante entre si?', opcoes: ['Dois quadrados quaisquer', 'Dois retângulos quaisquer', 'Dois losangos quaisquer', 'Dois triângulos quaisquer'], correta: 0, explicacao: 'Todos os polígonos regulares com mesmo número de lados são sempre semelhantes.' },
          { enunciado: 'Um quadrado e um losango com ângulo de 60° são semelhantes?', opcoes: ['Não, pois os ângulos correspondentes são diferentes', 'Sim, pois os lados são proporcionais', 'Sim, sempre', 'Só se tiverem mesma área'], correta: 0, explicacao: 'É o contraexemplo clássico da falta de congruência angular.' },
          { enunciado: 'Um quadrado 4×4 e um retângulo 4×8 são semelhantes?', opcoes: ['Não, pois os lados não são proporcionais', 'Sim, pois todos os ângulos são 90°', 'Sim, sempre', 'Só se dobrar o lado'], correta: 0, explicacao: '4/4 ≠ 4/8.' },
          { enunciado: 'Se dois polígonos são semelhantes com razão <strong>k = 3</strong>, o perímetro do maior é quantas vezes o do menor?', opcoes: ['3 vezes', '9 vezes', '6 vezes', 'Igual'], correta: 0, explicacao: 'A razão dos perímetros é igual à razão linear k.' },
          { enunciado: 'Se a razão de semelhança entre duas figuras é <strong>k = 2</strong>, a razão entre suas <strong>áreas</strong> é:', opcoes: ['4', '2', '8', '6'], correta: 0, explicacao: 'Razão entre áreas = k² = 4.' },
          { enunciado: 'Um retângulo de 3 × 5 é ampliado por k = 4. Suas novas dimensões são:', opcoes: ['12 × 20', '7 × 9', '6 × 10', '12 × 5'], correta: 0, explicacao: 'Multiplica-se cada dimensão por 4.' },
          { enunciado: 'Quando a razão de semelhança vale <strong>k = 1</strong>, as figuras são:', opcoes: ['Congruentes', 'Apenas equivalentes', 'Diferentes', 'Inválidas'], correta: 0, explicacao: 'k = 1 preserva lados e ângulos exatamente.' },
          { enunciado: 'Dois círculos quaisquer são sempre:', opcoes: ['Semelhantes', 'Congruentes', 'De mesma área', 'Perpendiculares'], correta: 0, explicacao: 'Basta uma homotetia de razão R/r.' }
        ],
        nivel2: [
          { enunciado: 'Dois polígonos semelhantes têm perímetros <strong>20 cm</strong> e <strong>30 cm</strong>. Qual é a razão de semelhança (maior / menor)?', opcoes: ['1,5', '2', '10', '2,25'], correta: 0, explicacao: '30/20 = 3/2 = 1,5.' },
          { enunciado: 'Dois pentágonos semelhantes têm razão <strong>k = 2/3</strong>. Se o menor tem área <strong>24 cm²</strong>, a área do maior é:', opcoes: ['54 cm²', '36 cm²', '48 cm²', '72 cm²'], correta: 0, explicacao: '24 · (3/2)² = 24 · 9/4 = 54 cm².' },
          { enunciado: 'Um retângulo tem lados 6 cm e 10 cm. Outro semelhante tem o lado menor igual a 9 cm. O lado maior mede:', opcoes: ['15 cm', '13 cm', '18 cm', '12 cm'], correta: 0, explicacao: 'k = 9/6 = 1,5 ⇒ 10 · 1,5 = 15 cm.' },
          { enunciado: 'A área de um polígono multiplicou-se por <strong>9</strong> após ampliação. Por quanto multiplicou seu lado?', opcoes: ['3', '9', '4,5', '81'], correta: 0, explicacao: 'k² = 9 ⇒ k = 3.' },
          { enunciado: 'Uma foto 10 × 15 cm é ampliada para largura 30 cm. A nova altura será:', opcoes: ['45 cm', '35 cm', '60 cm', '40 cm'], correta: 0, explicacao: 'k = 3 ⇒ 15 × 3 = 45 cm.' },
          { enunciado: 'Um quadrilátero tem ângulos 70°, 110°, 80° e 100°. Qual deve ser o maior ângulo de um quadrilátero semelhante?', opcoes: ['110°', '220°', '100°', '90°'], correta: 0, explicacao: 'Ângulos não são multiplicados por k!' },
          { enunciado: 'Dois triângulos equiláteros têm áreas na razão <strong>4 : 25</strong>. Qual é a razão entre seus lados?', opcoes: ['2 : 5', '4 : 25', '1 : 5', '2 : 25'], correta: 0, explicacao: '√(4/25) = 2/5.' },
          { enunciado: 'Um terreno de 200 m² é representado numa maquete de escala <strong>1 : 100</strong>. Qual é a área na maquete?', opcoes: ['200 cm²', '2 m²', '20 cm²', '2.000 cm²'], correta: 0, explicacao: '200 m² = 2.000.000 cm²; ÷ 100² (10.000) = 200 cm².' },
          { enunciado: 'Se dois retângulos são semelhantes com k = 4 e o menor tem diagonal 5 cm, a diagonal do maior mede:', opcoes: ['20 cm', '80 cm', '9 cm', '15 cm'], correta: 0, explicacao: 'Diagonais também escalam por k.' }
        ],
        nivel3: [
          { enunciado: 'Uma folha A4 mantém a proporção ao dobrar ao meio (razão comprimento/largura). Essa razão vale:', opcoes: [r('2'), '2', '1,5', r('3')], correta: 0, explicacao: 'a/b = b/(a/2) ⇒ a² = 2b² ⇒ a/b = √2.' },
          { enunciado: 'Dois cubos semelhantes têm arestas na razão <strong>2 : 3</strong>. A razão entre seus <strong>volumes</strong> é:', opcoes: ['8 : 27', '4 : 9', '2 : 3', '6 : 9'], correta: 0, explicacao: 'Razão de volumes = k³ = (2/3)³ = 8/27.' },
          { enunciado: 'Se uma piscina real comporta 125.000 L, uma maquete na escala <strong>1 : 50</strong> comporta:', opcoes: ['1 litro', '10 litros', '2,5 litros', '50 litros'], correta: 0, explicacao: '125.000 / 50³ = 125.000 / 125.000 = 1 L.' },
          { enunciado: 'A razão entre as áreas de dois hexágonos regulares é <strong>3 : 1</strong>. A razão entre seus apótemas é:', opcoes: [r('3'), '3', '9', fr(r('3'), '2')], correta: 0, explicacao: 'k = √3.' },
          { enunciado: 'Uma tela 16:9 tem diagonal de 50 polegadas; outra semelhante tem diagonal de 75 polegadas. A razão de área maior/menor é:', opcoes: ['2,25', '1,5', '3', '2'], correta: 0, explicacao: 'k = 75/50 = 1,5 ⇒ k² = 2,25.' },
          { enunciado: 'Se aumentarmos em <strong>20%</strong> todas as medidas lineares de um polígono, sua área aumenta em:', opcoes: ['44%', '20%', '40%', '120%'], correta: 0, explicacao: '1,2² = 1,44 ⇒ +44%.' },
          { enunciado: 'Reduzindo os lados de uma figura em <strong>10%</strong>, a área sofre redução de:', opcoes: ['19%', '10%', '20%', '81%'], correta: 0, explicacao: '0,9² = 0,81 ⇒ queda de 19%.' },
          { enunciado: 'Dois retângulos têm mesma razão entre largura e comprimento. Se o primeiro é (x, x+4) e o segundo é (6, 12), então x vale:', opcoes: ['4', '6', '2', '8'], correta: 0, explicacao: 'x/(x+4) = 6/12 = 1/2 ⇒ 2x = x + 4 ⇒ x = 4.' },
          { enunciado: 'Em polígonos semelhantes, a soma dos ângulos internos do maior em relação ao menor é:', opcoes: ['Exatamente igual', 'k vezes maior', 'k² vezes maior', 'Dobro'], correta: 0, explicacao: 'Ângulos permanecem congruentes.' }
        ]
      }
    },

    'l3-painel-tri': {
      idAtividade: 'lab-mod-47-48-triangulos-semelhantes',
      titulo: 'Desafio: Triângulos Semelhantes',
      tituloTop5: 'Desafio Triângulos Semelhantes (Mód. 47–48)',
      banco: {
        nivel1: [
          { enunciado: 'O critério <strong>AA</strong> garante semelhança de dois triângulos quando eles possuem:', opcoes: ['Dois ângulos respectivamente congruentes', 'Dois lados iguais', 'Mesmo perímetro', 'Mesma área'], correta: 0, explicacao: 'Com dois ângulos iguais, o terceiro também é igual automaticamente.' },
          { enunciado: 'Dois triângulos retângulos que têm um ângulo agudo de <strong>35°</strong> são:', opcoes: ['Sempre semelhantes', 'Sempre congruentes', 'Nunca semelhantes', 'Isósceles'], correta: 0, explicacao: 'Ambos têm 90° e 35° (caso AA).' },
          { enunciado: 'Nos triângulos semelhantes △ABC ~ △DEF, se AB = 4, DE = 8 e BC = 6, quanto mede EF?', opcoes: ['12', '10', '3', '16'], correta: 0, explicacao: 'k = 2 ⇒ EF = 6 · 2 = 12.' },
          { enunciado: 'Se △ABC ~ △PQR e Â = 50°, B̂ = 70°, quanto mede <strong>R̂</strong>?', opcoes: ['60°', '50°', '70°', '120°'], correta: 0, explicacao: 'R̂ = Ĉ = 180° − 50° − 70° = 60°.' },
          { enunciado: 'Um poste de 6 m projeta sombra de 4 m. No mesmo instante, uma pessoa de 1,5 m projeta sombra de:', opcoes: ['1 m', '2 m', '0,5 m', '1,5 m'], correta: 0, explicacao: '6/4 = 1,5/s ⇒ s = 1 m.' },
          { enunciado: 'Dois triângulos equiláteros quaisquer são:', opcoes: ['Sempre semelhantes', 'Sempre congruentes', 'Semelhantes só se tiverem mesmo lado', 'Retângulos'], correta: 0, explicacao: 'Todos têm ângulos de 60°.' },
          { enunciado: 'Lados homólogos em triângulos semelhantes são aqueles que estão:', opcoes: ['Opostos a ângulos congruentes', 'Sempre na horizontal', 'Com mesmo comprimento', 'Sempre adjacentes'], correta: 0, explicacao: 'O ângulo oposto identifica qual lado corresponde a qual.' },
          { enunciado: 'Se a razão de semelhança de dois triângulos é 1/2 e o maior tem área 40 cm², o menor tem área:', opcoes: ['10 cm²', '20 cm²', '5 cm²', '15 cm²'], correta: 0, explicacao: '40 · (1/2)² = 10 cm².' },
          { enunciado: 'Se △ABC ~ △DEF com k = 3, a razão entre as <strong>alturas</strong> homólogas é:', opcoes: ['3', '9', '1,5', '6'], correta: 0, explicacao: 'Alturas, medianas e bissetrizes escalam na razão k.' }
        ],
        nivel2: [
          { enunciado: 'Um prédio projeta sombra de <strong>24 m</strong> quando um bastão vertical de <strong>2 m</strong> projeta sombra de <strong>1,5 m</strong>. Qual é a altura do prédio?', opcoes: ['32 m', '18 m', '36 m', '28 m'], correta: 0, explicacao: 'h/24 = 2/1,5 ⇒ h = 48/1,5 = 32 m.' },
          { enunciado: 'Dois triângulos semelhantes têm lados (3, 4, 5) e o maior lado do segundo mede 20. O perímetro do segundo é:', opcoes: ['48', '12', '24', '60'], correta: 0, explicacao: 'k = 20/5 = 4 ⇒ P = 12 · 4 = 48.' },
          { enunciado: 'Se △ABC ~ △MNP com AB = 6, BC = 9, MN = 10, quanto mede NP?', opcoes: ['15', '13', '12', '18'], correta: 0, explicacao: '6/10 = 9/NP ⇒ NP = 15.' },
          { enunciado: 'Num triângulo de base 12 cm e altura 8 cm, traça-se uma paralela à base a 2 cm do vértice superior. O comprimento do segmento paralelo é:', opcoes: ['3 cm', '6 cm', '4 cm', '9 cm'], correta: 0, explicacao: 'k = 2/8 = 1/4 ⇒ 12 · 1/4 = 3 cm.' },
          { enunciado: 'As áreas de dois triângulos semelhantes são <strong>18 cm²</strong> e <strong>50 cm²</strong>. A razão entre seus perímetros (menor/maior) é:', opcoes: [fr('3', '5'), fr('9', '25'), fr('1', '2'), fr('2', '3')], correta: 0, explicacao: 'k = √(18/50) = √(9/25) = 3/5.' },
          { enunciado: 'Em um triângulo isósceles de lados 10, 10, 12, outro semelhante tem base 18. Quanto mede cada lado igual?', opcoes: ['15', '12', '16', '20'], correta: 0, explicacao: 'k = 18/12 = 1,5 ⇒ 10 · 1,5 = 15.' },
          { enunciado: 'Um observador olha para um espelho no chão a 2 m dele e a 10 m de uma árvore. Se seus olhos estão a 1,6 m do chão, a altura da árvore é:', opcoes: ['8 m', '5 m', '6 m', '12 m'], correta: 0, explicacao: 'h/10 = 1,6/2 ⇒ h = 8 m.' },
          { enunciado: 'Os lados de um triângulo medem 4, 6 e 8. Um triângulo semelhante tem perímetro 27. Seu maior lado mede:', opcoes: ['12', '9', '10', '16'], correta: 0, explicacao: 'P₁ = 18; k = 27/18 = 1,5 ⇒ 8 · 1,5 = 12.' },
          { enunciado: 'Se dois triângulos retângulos têm catetos (6, 8) e (9, x) semelhantes (mesma ordem), x vale:', opcoes: ['12', '11', '10', '15'], correta: 0, explicacao: 'k = 9/6 = 1,5 ⇒ 8 · 1,5 = 12.' }
        ],
        nivel3: [
          { enunciado: 'Dois postes verticais de <strong>6 m e 12 m</strong> têm cabos ligando o topo de cada um à base do outro. A altura do cruzamento dos cabos é:', opcoes: ['4 m', '9 m', '3 m', '5 m'], correta: 0, explicacao: 'h = (a·b)/(a+b) = (6·12)/18 = 4 m.' },
          { enunciado: 'Um quadrado está inscrito em um triângulo retângulo de catetos <strong>6 cm e 12 cm</strong> (um vértice no ângulo reto). O lado do quadrado mede:', opcoes: ['4 cm', '6 cm', '3 cm', '5 cm'], correta: 0, explicacao: 'x/6 = (12−x)/12 ⇒ 2x = 12−x ⇒ x = 4 cm.' },
          { enunciado: 'Em um trapézio de bases 4 cm e 12 cm, as diagonais cruzam-se em O. A razão entre as áreas do triângulo superior e do inferior é:', opcoes: [fr('1', '9'), fr('1', '3'), fr('2', '3'), fr('1', '4')], correta: 0, explicacao: 'k = 4/12 = 1/3 ⇒ k² = 1/9.' },
          { enunciado: 'Em um triângulo △ABC, AB = 8, AC = 12. P está em AB com AP = 3 e Q em AC com AQ = 2. Os triângulos △APQ e △ACB são semelhantes?', opcoes: ['Sim, pelo critério LAL (k = 1/4)', 'Não', 'Sim, por LLL', 'Faltam dados'], correta: 0, explicacao: 'AP/AC = 3/12 = 1/4 e AQ/AB = 2/8 = 1/4 com ângulo Â comum.' },
          { enunciado: 'Um triângulo de área 64 cm² é dividido em duas regiões de mesma área por uma paralela à base. A razão k entre o triângulo menor e o maior é:', opcoes: [fr(r('2'), '2'), fr('1', '2'), fr('1', '4'), fr(r('3'), '2')], correta: 0, explicacao: 'k² = 32/64 = 1/2 ⇒ k = √2/2.' },
          { enunciado: 'Num triângulo de base 10 e altura 6, a paralela que divide o lado em 1 : 2 a partir do topo forma um trapézio de área:', opcoes: [fr('80', '3') + ' cm²', '20 cm²', '15 cm²', '25 cm²'], correta: 0, explicacao: 'Área total = 30; menor = (1/9)·30 = 10/3 ⇒ trapézio = 80/3.' },
          { enunciado: 'Qual critério NÃO garante semelhança de triângulos?', opcoes: ['LLA (dois lados proporcionais e ângulo não incluso)', 'AA', 'LAL', 'LLL'], correta: 0, explicacao: 'O ângulo deve estar entre os dois lados proporcionais.' },
          { enunciado: 'No triângulo retângulo ABC (Â = 90°), a altura AH divide-o em dois triângulos que são:', opcoes: ['Semelhantes entre si e ao △ABC', 'Congruentes sempre', 'Equiláteros', 'Não semelhantes'], correta: 0, explicacao: 'Base de todas as relações métricas no triângulo retângulo.' },
          { enunciado: 'Uma pessoa de 1,8 m afasta-se de um poste de 5,4 m. Quando está a 4 m da base do poste, o comprimento de sua sombra é:', opcoes: ['2 m', '4 m', '3 m', '1,5 m'], correta: 0, explicacao: '5,4/(4+s) = 1,8/s ⇒ 3s = 4+s ⇒ s = 2 m.' }
        ]
      }
    },

    'l3-painel-tfs': {
      idAtividade: 'lab-mod-49-50-teorema-fundamental',
      titulo: 'Desafio: Teorema Fundamental da Semelhança',
      tituloTop5: 'Desafio TFS (Mód. 49–50)',
      banco: {
        nivel1: [
          { enunciado: 'Ao traçar uma reta paralela a um dos lados de △ABC cortando os outros dois em D e E, obtemos:', opcoes: ['△ADE ~ △ABC', 'Dois triângulos congruentes', 'Dois triângulos retângulos', 'Um quadrado'], correta: 0, explicacao: 'É o enunciado do Teorema Fundamental da Semelhança.' },
          { enunciado: 'Por que △ADE ~ △ABC quando DE ∥ BC?', opcoes: ['Ângulos correspondentes D̂ = B̂ e Ê = Ĉ (critério AA)', 'Os lados são iguais', 'Os perímetros são iguais', 'As áreas são iguais'], correta: 0, explicacao: 'Paralelas com transversais garantem congruência dos ângulos.' },
          { enunciado: 'Se DE ∥ BC, AD = 4, AB = 8 e BC = 10, quanto mede DE?', opcoes: ['5', '20', '6', '4'], correta: 0, explicacao: '4/8 = DE/10 ⇒ DE = 5.' },
          { enunciado: 'Se DE ∥ BC, AD = 3, AB = 9 e AE = 4, quanto mede AC?', opcoes: ['12', '10', '6', '8'], correta: 0, explicacao: '3/9 = 4/AC ⇒ AC = 12.' },
          { enunciado: 'Qual erro comum deve ser evitado ao aplicar o TFS para achar a base paralela DE?', opcoes: ['Usar AD/DB em vez de AD/AB', 'Usar AD/AB', 'Verificar o paralelismo', 'Conferir a unidade'], correta: 0, explicacao: 'Para relacionar bases paralelas, sempre use parte / TODO.' },
          { enunciado: 'Se D é ponto médio de AB e DE ∥ BC (BC = 14 cm), quanto mede a base média DE?', opcoes: ['7 cm', '14 cm', '28 cm', '10 cm'], correta: 0, explicacao: 'k = 1/2 ⇒ DE = BC/2 = 7 cm.' },
          { enunciado: 'Se AD/AB = 2/5, quanto vale <strong>AE/AC</strong>?', opcoes: [fr('2', '5'), fr('5', '2'), fr('3', '5'), fr('2', '3')], correta: 0, explicacao: 'Todas as 3 razões homólogas valem k.' },
          { enunciado: 'Na configuração em "ampulheta" (DE ∥ BC acima de A), △ADE e △ABC são:', opcoes: ['Semelhantes (alternos internos)', 'Congruentes sempre', 'Sem relação', 'Isósceles'], correta: 0, explicacao: 'Alternos internos e OPV provam AA.' },
          { enunciado: 'Se DE ∥ BC e AD/AB = 0,6 com BC = 20, então DE vale:', opcoes: ['12', '8', '14', '16'], correta: 0, explicacao: 'DE = 0,6 · 20 = 12.' }
        ],
        nivel2: [
          { enunciado: 'Com DE ∥ BC: AD = 6, DB = 3 e BC = 15. Quanto mede <strong>DE</strong>?', opcoes: ['10', '7,5', '5', '12'], correta: 0, explicacao: 'AB = 6 + 3 = 9 ⇒ 6/9 = DE/15 ⇒ DE = 10.' },
          { enunciado: 'Com DE ∥ BC: AD = 4, DB = 6 e DE = 8. Quanto mede <strong>BC</strong>?', opcoes: ['20', '12', '16', '18'], correta: 0, explicacao: 'AB = 10 ⇒ 4/10 = 8/BC ⇒ BC = 20.' },
          { enunciado: 'Com DE ∥ BC: AD = x, DB = 4, AE = 6 e EC = 8. O valor de <strong>x</strong> é:', opcoes: ['3', '2', '4', '6'], correta: 0, explicacao: 'x/4 = 6/8 ⇒ x = 3.' },
          { enunciado: 'Em △ABC com DE ∥ BC, AD = 5, AB = 15 e área de △ADE = 4 cm². Qual é a área de △ABC?', opcoes: ['36 cm²', '12 cm²', '24 cm²', '16 cm²'], correta: 0, explicacao: 'k = 1/3 ⇒ A_maior = 4 · 9 = 36 cm².' },
          { enunciado: 'Numa rampa triangular de base 12 m e altura 4 m, um pilar vertical fica a 9 m do início (pé da rampa). Qual é a altura do pilar?', opcoes: ['3 m', '2 m', '3,5 m', '1 m'], correta: 0, explicacao: 'h/4 = 9/12 ⇒ h = 3 m.' },
          { enunciado: 'Se AD = 2x, DB = 6, DE = x e BC = 10 (DE ∥ BC, x &gt; 0), quanto vale <strong>x</strong>?', opcoes: ['7', '5', '4', '3'], correta: 0, explicacao: '2x/(2x+6) = x/10 ⇒ 20x = 2x² + 6x ⇒ 2x = 14 ⇒ x = 7.' },
          { enunciado: 'Na ampulheta DE ∥ BC passando por A: AD = 4, AC = 9, AE = 3. Quanto mede AB?', opcoes: ['12', '6', '8', '10'], correta: 0, explicacao: '4/AB = 3/9 ⇒ AB = 12.' },
          { enunciado: 'Um triângulo tem base BC = 18. A paralela DE tem comprimento 6. A razão AD/AB é:', opcoes: [fr('1', '3'), fr('2', '3'), fr('1', '2'), fr('1', '6')], correta: 0, explicacao: 'AD/AB = DE/BC = 6/18 = 1/3.' },
          { enunciado: 'Se DE ∥ BC e o perímetro de △ABC é 40 cm com k = 3/4, o perímetro de △ADE é:', opcoes: ['30 cm', '22,5 cm', '32 cm', '28 cm'], correta: 0, explicacao: '40 · 3/4 = 30 cm.' }
        ],
        nivel3: [
          { enunciado: 'Num triângulo, duas paralelas à base dividem o lado lateral em 3 partes iguais. A razão entre as áreas das 3 faixas (topo : meio : base) é:', opcoes: ['1 : 3 : 5', '1 : 2 : 3', '1 : 4 : 9', '1 : 3 : 4'], correta: 0, explicacao: 'Áreas acumuladas 1, 4, 9 ⇒ faixas = 1, 4−1=3, 9−4=5.' },
          { enunciado: 'Em △ABC, DE ∥ BC com AD = 3 e DB = 2. Se a área do trapézio DBCE é <strong>32 cm²</strong>, qual é a área de △ADE?', opcoes: ['18 cm²', '12 cm²', '20 cm²', '16 cm²'], correta: 0, explicacao: 'k=3/5 ⇒ A_ADE/A_ABC = 9/25 ⇒ trapézio = 16/25 = 32 ⇒ A_ABC = 50 ⇒ A_ADE = 18.' },
          { enunciado: 'Num trapézio de bases 6 cm e 18 cm, uma paralela às bases passa pelo cruzamento das diagonais. Qual é seu comprimento (média harmônica)?', opcoes: ['9 cm', '12 cm', '10 cm', '8 cm'], correta: 0, explicacao: '2·B·b/(B+b) = 2·108/24 = 9 cm.' },
          { enunciado: 'Em um triângulo △ABC, uma paralela DE tem área igual a <strong>25%</strong> da área total. A razão <strong>AD / DB</strong> é:', opcoes: ['1', fr('1', '3'), fr('1', '4'), '2'], correta: 0, explicacao: 'k² = 0,25 ⇒ k = 0,5 ⇒ AD = DB ⇒ AD/DB = 1.' },
          { enunciado: 'Se AD = 2, DE = 4 e BC = 10 (DE ∥ BC), quanto mede o segmento <strong>DB</strong>?', opcoes: ['3', '5', '6', '4'], correta: 0, explicacao: '2/AB = 4/10 ⇒ AB = 5 ⇒ DB = 5 − 2 = 3.' },
          { enunciado: 'Um segmento DE ∥ BC satisfaz AD/AB = 2/3. Se AC = 27 cm, quanto mede <strong>EC</strong>?', opcoes: ['9 cm', '18 cm', '12 cm', '6 cm'], correta: 0, explicacao: 'AE = 18 ⇒ EC = 27 − 18 = 9 cm.' },
          { enunciado: 'Na base de um trapézio (10 e 20 cm) e lados laterais 6 cm prolongados até se encontrarem, a distância do ponto de encontro até a base menor é:', opcoes: ['6 cm', '12 cm', '3 cm', '9 cm'], correta: 0, explicacao: 'x/(x+6) = 10/20 = 1/2 ⇒ x = 6 cm.' },
          { enunciado: 'Se um lado é dividido em razão m : n por DE ∥ BC, então DE/BC vale:', opcoes: [fr('m', 'm + n'), fr('m', 'n'), fr('n', 'm'), fr('n', 'm + n')], correta: 0, explicacao: 'Sempre parte sobre o todo: m/(m+n).' },
          { enunciado: 'Qual é o valor de x para DE ∥ BC com AD = 4, DB = x, AE = x e EC = 9?', opcoes: ['6', '5', '4', '9'], correta: 0, explicacao: '4/x = x/9 ⇒ x² = 36 ⇒ x = 6.' }
        ]
      }
    },

    'l3-painel-ang': {
      idAtividade: 'lab-mod-54-feixe-angulos',
      titulo: 'Desafio: Feixe de Paralelas e Ângulos',
      tituloTop5: 'Desafio Paralelas & Ângulos (Mód. 54)',
      banco: {
        nivel1: [
          { enunciado: 'Duas retas paralelas cortadas por uma transversal formam ângulos <strong>correspondentes</strong> que são sempre:', opcoes: ['Congruentes (iguais)', 'Suplementares (somam 180°)', 'Complementares', 'Retos'], correta: 0, explicacao: 'Correspondentes sobrepõem-se por translação.' },
          { enunciado: 'Ângulos <strong>alternos internos</strong> entre paralelas são:', opcoes: ['Congruentes', 'Somam 90°', 'Somam 180°', 'Somam 360°'], correta: 0, explicacao: 'Alternos internos (e externos) têm a mesma medida.' },
          { enunciado: 'Ângulos <strong>colaterais internos</strong> entre paralelas somam sempre:', opcoes: ['180°', '90°', '360°', '120°'], correta: 0, explicacao: 'Colaterais são suplementares (um agudo + um obtuso).' },
          { enunciado: 'Se um dos 8 ângulos formados por paralelas e transversal mede <strong>65°</strong>, seu suplementar mede:', opcoes: ['115°', '25°', '65°', '125°'], correta: 0, explicacao: '180° − 65° = 115°.' },
          { enunciado: 'Pela <strong>Regra dos Bicos</strong> (zigue-zague entre paralelas), a soma dos ângulos voltados para a esquerda é igual à:', opcoes: ['Soma dos ângulos voltados para a direita', 'Metade da soma da direita', '360°', '90°'], correta: 0, explicacao: 'Cada bico recebe uma paralela auxiliar decompondo em alternos internos.' },
          { enunciado: 'Um bico entre paralelas recebe ângulos de <strong>30° e 45°</strong> abrindo para a direita. O ângulo θ voltado para a esquerda vale:', opcoes: ['75°', '15°', '105°', '180°'], correta: 0, explicacao: 'θ = 30° + 45° = 75°.' },
          { enunciado: 'Ângulos <strong>opostos pelo vértice (OPV)</strong> são sempre:', opcoes: ['Congruentes', 'Suplementares', 'Complementares', 'Nulos'], correta: 0, explicacao: 'Todo par de OPV tem a mesma abertura.' },
          { enunciado: 'Se duas retas paralelas são cortadas por uma transversal <strong>perpendicular</strong>, todos os 8 ângulos medem:', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: '4 agudos e 4 obtusos coincidem em 90°.' },
          { enunciado: 'Se um ângulo alterno externo mede <strong>130°</strong>, seu par alterno externo mede:', opcoes: ['130°', '50°', '65°', '230°'], correta: 0, explicacao: 'Alternos externos são congruentes.' }
        ],
        nivel2: [
          { enunciado: 'Dois ângulos correspondentes medem <strong>3x − 10°</strong> e <strong>x + 40°</strong>. O valor de <strong>x</strong> é:', opcoes: ['25°', '15°', '30°', '35°'], correta: 0, explicacao: '3x − 10 = x + 40 ⇒ 2x = 50 ⇒ x = 25°.' },
          { enunciado: 'Dois ângulos colaterais internos medem <strong>2x + 15°</strong> e <strong>x + 45°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['40°', '30°', '50°', '60°'], correta: 0, explicacao: '3x + 60 = 180 ⇒ 3x = 120 ⇒ x = 40°.' },
          { enunciado: 'Em um zigue-zague entre r ∥ s: à esquerda temos <strong>θ</strong>; à direita temos <strong>42° e 58°</strong>. O valor de θ é:', opcoes: ['100°', '80°', '16°', '90°'], correta: 0, explicacao: 'θ = 42° + 58° = 100°.' },
          { enunciado: 'Dois ângulos alternos internos medem <strong>5x − 20°</strong> e <strong>3x + 30°</strong>. Cada ângulo mede:', opcoes: ['105°', '25°', '75°', '115°'], correta: 0, explicacao: '2x = 50 ⇒ x = 25° ⇒ 5·25 − 20 = 105°.' },
          { enunciado: 'Se r ∥ s e dois colaterais externos estão na razão <strong>2 : 3</strong>, o maior mede:', opcoes: ['108°', '72°', '120°', '90°'], correta: 0, explicacao: '5k = 180° ⇒ k = 36° ⇒ 3k = 108°.' },
          { enunciado: 'No zigue-zague duplo entre r ∥ s: direita = 30°, 50° e 25°; esquerda = 45° e x. Quanto vale <strong>x</strong>?', opcoes: ['60°', '55°', '50°', '45°'], correta: 0, explicacao: '45 + x = 30 + 50 + 25 = 105 ⇒ x = 60°.' },
          { enunciado: 'Uma paralela à base de um triângulo mostra por alternos internos que a soma dos ângulos internos vale sempre:', opcoes: ['180°', '360°', '90°', '270°'], correta: 0, explicacao: 'Os três ângulos reúnem-se em um ângulo raso no vértice.' },
          { enunciado: 'Dois ângulos adjacentes suplementares têm bissetrizes que formam entre si um ângulo de:', opcoes: ['90°', '45°', '180°', '60°'], correta: 0, explicacao: 'α/2 + β/2 = (α+β)/2 = 180°/2 = 90°.' },
          { enunciado: 'As bissetrizes de dois ângulos <strong>colaterais internos</strong> entre paralelas são sempre:', opcoes: ['Perpendiculares (90°)', 'Paralelas', 'Coincidentes', 'Formam 60°'], correta: 0, explicacao: 'A soma das metades é 180°/2 = 90°.' }
        ],
        nivel3: [
          { enunciado: 'Em um triângulo isósceles de ângulo no vértice 40°, uma reta paralela à base forma um trapézio cuja base menor tem ângulos internos obtusos de:', opcoes: ['110°', '70°', '140°', '100°'], correta: 0, explicacao: 'Ângulos da base = 70°; colateral interno = 180° − 70° = 110°.' },
          { enunciado: 'Numa figura com r ∥ s e dois ângulos colaterais que diferem em 44°, o menor mede:', opcoes: ['68°', '112°', '72°', '64°'], correta: 0, explicacao: 'x + (x+44) = 180 ⇒ 2x = 136 ⇒ x = 68°.' },
          { enunciado: 'Se a transversal faz 37° com r, qual é a diferença entre o maior e o menor dos 8 ângulos formados com s?', opcoes: ['106°', '74°', '143°', '53°'], correta: 0, explicacao: 'Maior = 143°, menor = 37° ⇒ 143 − 37 = 106°.' },
          { enunciado: 'Três retas paralelas r, s, t são cortadas por uma transversal que faz ângulo θ com r. Se um ângulo em t é 3x e seu correspondente em r é x + 80°, x vale:', opcoes: ['40°', '20°', '30°', '50°'], correta: 0, explicacao: '3x = x + 80 ⇒ 2x = 80 ⇒ x = 40°.' },
          { enunciado: 'Um ângulo de 3x − 15° e o suplemento de um alterno interno (x + 35°) são ambos iguais. Quanto vale x?', opcoes: ['40°', '35°', '45°', '50°'], correta: 0, explicacao: '3x−15 = 180−(x+35) = 145−x ⇒ 4x = 160 ⇒ x = 40°.' },
          { enunciado: 'Num zigue-zague entre paralelas com 4 segmentos, os ângulos da esquerda são x, 2x e da direita são 55° e 65°. O ângulo x mede:', opcoes: ['40°', '30°', '60°', '45°'], correta: 0, explicacao: '3x = 120 ⇒ x = 40°.' },
          { enunciado: 'Se r ∥ s e um segmento AB perpendicular a r encontra s em B, o ângulo entre AB e s mede:', opcoes: ['90°', '45°', '180°', '0°'], correta: 0, explicacao: 'Reta perpendicular a uma paralela é perpendicular a todas.' },
          { enunciado: 'Dois ângulos externos de um mesmo lado somam sempre:', opcoes: ['180°', '360°', '90°', '270°'], correta: 0, explicacao: 'São colaterais externos (suplementares).' },
          { enunciado: 'As retas r e s NÃO são paralelas se um par de ângulos correspondentes medir <strong>72° e 75°</strong>. Nesse caso, o ângulo agudo onde r e s se encontram vale:', opcoes: ['3°', '147°', '33°', '105°'], correta: 0, explicacao: 'Ângulo externo = 75°, interno = 72° ⇒ terceiro ângulo = 75° − 72° = 3°.' }
        ]
      }
    }
  };

  function montarDesafiosL3G3() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l3g3-desafio-box"></div><div id="l3g3-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l3g3-desafio-box',
        top5ContainerId: 'l3g3-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL3G3);
  window.CMAT_DESAFIOS_L3_G3 = CONFIGS;
})();
