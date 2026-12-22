/* =========================================================================
   CMAT — Desafios Universais do Livro 7 • Grupo 9 (7 Laboratórios × 27q = 189q)
   Módulos 133, 134–135, 136–137, 138–140, 141, 142–143, 144
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var CONFIGS = {
    'l7-painel-pol': {
      idAtividade: 'lab-mod-136-137-poligonos-inscritos',
      titulo: 'Desafio: Polígonos Regulares Inscritos na Circunferência',
      tituloTop5: 'Desafio de Polígonos Inscritos (Mód. 136–137)',
      banco: {
        nivel1: [
          { enunciado: 'Em um <strong>hexágono regular inscrito</strong> em uma circunferência de raio <strong>R</strong>, o lado <strong>ℓ<sub>6</sub></strong> mede:', opcoes: ['R', 'R' + r('2'), 'R' + r('3'), '2R'], correta: 0, explicacao: 'O hexágono regular divide-se em 6 triângulos equiláteros de lado R ⇒ ℓ₆ = R.' },
          { enunciado: 'Em um <strong>quadrado inscrito</strong> em uma circunferência de raio <strong>R</strong>, o lado <strong>ℓ<sub>4</sub></strong> mede:', opcoes: ['R' + r('2'), 'R' + r('3'), 'R', '2R'], correta: 0, explicacao: 'A diagonal do quadrado é o diâmetro 2R ⇒ ℓ₄' + r('2') + ' = 2R ⇒ ℓ₄ = R' + r('2') + '.' },
          { enunciado: 'Em um <strong>triângulo equilátero inscrito</strong> em uma circunferência de raio <strong>R</strong>, o lado <strong>ℓ<sub>3</sub></strong> mede:', opcoes: ['R' + r('3'), 'R' + r('2'), 'R', '2R'], correta: 0, explicacao: 'Pela Lei dos Senos ou geometria do baricentro: ℓ₃ = R' + r('3') + '.' },
          { enunciado: 'Qual é o valor do <strong>apótema a<sub>3</sub></strong> do triângulo equilátero inscrito em uma circunferência de raio <strong>R</strong>?', opcoes: [fr('R', '2'), fr('R' + r('2'), '2'), fr('R' + r('3'), '2'), 'R'], correta: 0, explicacao: 'O apótema do triângulo equilátero inscrito é exatamente metade do raio: a₃ = R/2.' },
          { enunciado: 'Qual é o valor do <strong>apótema a<sub>4</sub></strong> do quadrado inscrito em uma circunferência de raio <strong>R</strong>?', opcoes: [fr('R' + r('2'), '2'), fr('R', '2'), fr('R' + r('3'), '2'), 'R' + r('2')], correta: 0, explicacao: 'a₄ = ℓ₄/2 = R' + r('2') + '/2.' },
          { enunciado: 'Qual é o valor do <strong>apótema a<sub>6</sub></strong> do hexágono regular inscrito em uma circunferência de raio <strong>R</strong>?', opcoes: [fr('R' + r('3'), '2'), fr('R', '2'), fr('R' + r('2'), '2'), 'R'], correta: 0, explicacao: 'O apótema é a altura do triângulo equilátero de lado R: a₆ = R' + r('3') + '/2.' },
          { enunciado: 'O segmento que vai do <strong>centro</strong> da circunferência perpendicularmente até o <strong>ponto médio de um lado</strong> do polígono chama-se:', opcoes: ['Apótema', 'Diâmetro', 'Corda máxima', 'Diagonal'], correta: 0, explicacao: 'O apótema é a distância do centro ao ponto médio de qualquer lado.' },
          { enunciado: 'Se o raio da circunferência mede <strong>10 cm</strong>, quanto mede o lado do <strong>hexágono regular inscrito</strong>?', opcoes: ['10 cm', '20 cm', '10' + r('2') + ' cm', '10' + r('3') + ' cm'], correta: 0, explicacao: 'ℓ₆ = R = 10 cm.' },
          { enunciado: 'Qual é o <strong>ângulo central</strong> de um <strong>quadrado</strong> inscrito na circunferência?', opcoes: ['90°', '60°', '120°', '45°'], correta: 0, explicacao: '360° / 4 = 90°.' }
        ],
        nivel2: [
          { enunciado: 'Uma circunferência tem raio <strong>R = 8 cm</strong>. Quanto mede o <strong>lado</strong> e o <strong>apótema</strong> do <strong>quadrado inscrito</strong>?', opcoes: ['ℓ = 8' + r('2') + ' cm e a = 4' + r('2') + ' cm', 'ℓ = 8 cm e a = 4 cm', 'ℓ = 16 cm e a = 8 cm', 'ℓ = 8' + r('3') + ' cm e a = 4' + r('3') + ' cm'], correta: 0, explicacao: 'ℓ₄ = 8' + r('2') + ' cm e a₄ = ℓ₄/2 = 4' + r('2') + ' cm.' },
          { enunciado: 'Se o raio da circunferência é <strong>R = 12 cm</strong>, quanto mede o <strong>apótema</strong> do <strong>triângulo equilátero inscrito</strong>?', opcoes: ['6 cm', '6' + r('3') + ' cm', '12' + r('3') + ' cm', '4 cm'], correta: 0, explicacao: 'a₃ = R/2 = 12/2 = 6 cm.' },
          { enunciado: 'Se o raio da circunferência é <strong>R = 10 cm</strong>, quanto mede o <strong>apótema</strong> do <strong>hexágono regular inscrito</strong>?', opcoes: ['5' + r('3') + ' cm', '5 cm', '5' + r('2') + ' cm', '10' + r('3') + ' cm'], correta: 0, explicacao: 'a₆ = R' + r('3') + '/2 = 5' + r('3') + ' cm.' },
          { enunciado: 'Qual é o <strong>perímetro</strong> de um <strong>hexágono regular</strong> inscrito em uma circunferência de diâmetro <strong>14 cm</strong>?', opcoes: ['42 cm', '84 cm', '21 cm', '28 cm'], correta: 0, explicacao: 'R = 7 cm ⇒ ℓ₆ = 7 cm ⇒ Perímetro = 6 · 7 = 42 cm.' },
          { enunciado: 'Um <strong>quadrado inscrito</strong> tem área igual a <strong>72 cm<sup>2</sup></strong>. Quanto mede o <strong>raio R</strong> da circunferência?', opcoes: ['6 cm', '6' + r('2') + ' cm', '12 cm', '36 cm'], correta: 0, explicacao: 'ℓ₄<sup>2</sup> = 2R<sup>2</sup> = 72 ⇒ R<sup>2</sup> = 36 ⇒ R = 6 cm.' },
          { enunciado: 'Se o <strong>apótema</strong> de um triângulo equilátero inscrito mede <strong>5 cm</strong>, quanto mede o seu <strong>lado</strong>?', opcoes: ['10' + r('3') + ' cm', '5' + r('3') + ' cm', '10 cm', '15 cm'], correta: 0, explicacao: 'R/2 = 5 ⇒ R = 10 cm ⇒ ℓ₃ = 10' + r('3') + ' cm.' },
          { enunciado: 'Qual é o <strong>ângulo central</strong> de um <strong>octógono regular</strong> inscrito?', opcoes: ['45°', '60°', '36°', '40°'], correta: 0, explicacao: '360° / 8 = 45°.' },
          { enunciado: 'Em um triângulo retângulo formado pelo <strong>raio R</strong>, o <strong>apótema a</strong> e a <strong>metade do lado (ℓ/2)</strong>, qual relação sempre vale?', opcoes: ['R<sup>2</sup> = a<sup>2</sup> + (ℓ/2)<sup>2</sup>', 'a<sup>2</sup> = R<sup>2</sup> + (ℓ/2)<sup>2</sup>', 'R = a + ℓ/2', 'R<sup>2</sup> = a<sup>2</sup> + ℓ<sup>2</sup>'], correta: 0, explicacao: 'Pelo Teorema de Pitágoras no triângulo central: R<sup>2</sup> = a<sup>2</sup> + (ℓ/2)<sup>2</sup>.' },
          { enunciado: 'Um <strong>quadrado circunscrito</strong> a uma circunferência de raio <strong>R = 5 cm</strong> tem lado igual a:', opcoes: ['10 cm', '5' + r('2') + ' cm', '5 cm', '20 cm'], correta: 0, explicacao: 'No quadrado circunscrito, o lado coincide com o diâmetro: L = 2R = 10 cm.' }
        ],
        nivel3: [
          { enunciado: 'Na mesma circunferência de raio <strong>R</strong>, qual é a razão entre o lado do <strong>quadrado circunscrito</strong> e o lado do <strong>quadrado inscrito</strong>?', opcoes: [r('2'), '2', fr(r('2'), '2'), r('3')], correta: 0, explicacao: '(2R) / (R' + r('2') + ') = 2/' + r('2') + ' = ' + r('2') + '.' },
          { enunciado: 'Qual é a <strong>área</strong> de um <strong>hexágono regular</strong> inscrito em uma circunferência de raio <strong>R = 4 cm</strong>?', opcoes: ['24' + r('3') + ' cm<sup>2</sup>', '16' + r('3') + ' cm<sup>2</sup>', '48' + r('3') + ' cm<sup>2</sup>', '12' + r('3') + ' cm<sup>2</sup>'], correta: 0, explicacao: 'A = 6 · (4<sup>2</sup>' + r('3') + '/4) = 24' + r('3') + ' cm<sup>2</sup>.' },
          { enunciado: 'Um <strong>triângulo equilátero inscrito</strong> tem altura <strong>9 cm</strong>. Quanto mede o <strong>raio R</strong> da circunferência circunscrita?', opcoes: ['6 cm', '3 cm', '4,5 cm', '9 cm'], correta: 0, explicacao: 'h = R + R/2 = 3R/2 = 9 ⇒ R = 6 cm.' },
          { enunciado: 'Se o <strong>apótema</strong> de um hexágono regular inscrito mede <strong>6' + r('3') + ' cm</strong>, qual é o seu <strong>perímetro</strong>?', opcoes: ['72 cm', '36 cm', '36' + r('3') + ' cm', '48 cm'], correta: 0, explicacao: 'R' + r('3') + '/2 = 6' + r('3') + ' ⇒ R = 12 cm ⇒ Perímetro = 6 · 12 = 72 cm.' },
          { enunciado: 'Qual é a <strong>área</strong> de um <strong>triângulo equilátero</strong> inscrito em uma circunferência de raio <strong>R = 6 cm</strong>?', opcoes: ['27' + r('3') + ' cm<sup>2</sup>', '36' + r('3') + ' cm<sup>2</sup>', '18' + r('3') + ' cm<sup>2</sup>', '54' + r('3') + ' cm<sup>2</sup>'], correta: 0, explicacao: 'ℓ₃ = 6' + r('3') + ' ⇒ A = (108' + r('3') + ')/4 = 27' + r('3') + ' cm<sup>2</sup>.' },
          { enunciado: 'Na mesma circunferência, qual é a razão entre a <strong>área do quadrado circunscrito</strong> e a <strong>área do quadrado inscrito</strong>?', opcoes: ['2', r('2'), '4', '1,5'], correta: 0, explicacao: '(2R)<sup>2</sup> / (R' + r('2') + ')<sup>2</sup> = 4R<sup>2</sup> / (2R<sup>2</sup>) = 2.' },
          { enunciado: 'Um quadrado inscrito tem apótema <strong>3' + r('2') + ' cm</strong>. Quanto mede o lado do <strong>triângulo equilátero</strong> inscrito na <strong>mesma</strong> circunferência?', opcoes: ['6' + r('3') + ' cm', '6' + r('2') + ' cm', '3' + r('3') + ' cm', '12 cm'], correta: 0, explicacao: 'R' + r('2') + '/2 = 3' + r('2') + ' ⇒ R = 6 cm ⇒ ℓ₃ = 6' + r('3') + ' cm.' },
          { enunciado: 'Qual é o <strong>raio da circunferência inscrita</strong> (inraio) em um triângulo equilátero de lado <strong>12 cm</strong>?', opcoes: ['2' + r('3') + ' cm', '4' + r('3') + ' cm', '6 cm', '6' + r('3') + ' cm'], correta: 0, explicacao: 'O inraio é o apótema = h/3 = (6' + r('3') + ')/3 = 2' + r('3') + ' cm.' },
          { enunciado: 'Um polígono regular tem <strong>perímetro 60 cm</strong> e <strong>apótema 8 cm</strong>. Qual é a sua <strong>área</strong>?', opcoes: ['240 cm<sup>2</sup>', '480 cm<sup>2</sup>', '120 cm<sup>2</sup>', '300 cm<sup>2</sup>'], correta: 0, explicacao: 'Área = semiperímetro × apótema = 30 · 8 = 240 cm<sup>2</sup>.' }
        ]
      }
    },

    'l7-painel-cir': {
      idAtividade: 'lab-mod-138-140-circulo-setor',
      titulo: 'Desafio: Circunferência, Círculo, Coroa e Setor',
      tituloTop5: 'Desafio de Círculo e Setor (Mód. 138–140)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a fórmula do <strong>comprimento C</strong> de uma circunferência de raio <strong>r</strong>?', opcoes: ['C = 2πr', 'C = πr<sup>2</sup>', 'C = πr', 'C = 4πr'], correta: 0, explicacao: 'O comprimento (perímetro) da circunferência é C = 2πr = πd.' },
          { enunciado: 'Qual é a fórmula da <strong>área A</strong> de um círculo de raio <strong>r</strong>?', opcoes: ['A = πr<sup>2</sup>', 'A = 2πr', 'A = πr', 'A = 2πr<sup>2</sup>'], correta: 0, explicacao: 'A área do círculo é A = πr<sup>2</sup>.' },
          { enunciado: 'Calcule o <strong>comprimento</strong> de uma circunferência de raio <strong>r = 5 cm</strong> (em termos de π):', opcoes: ['10π cm', '25π cm', '5π cm', '20π cm'], correta: 0, explicacao: 'C = 2 · π · 5 = 10π cm.' },
          { enunciado: 'Calcule a <strong>área</strong> de um círculo de raio <strong>r = 6 cm</strong> (em termos de π):', opcoes: ['36π cm<sup>2</sup>', '12π cm<sup>2</sup>', '18π cm<sup>2</sup>', '72π cm<sup>2</sup>'], correta: 0, explicacao: 'A = π · 6<sup>2</sup> = 36π cm<sup>2</sup>.' },
          { enunciado: 'Se o <strong>diâmetro</strong> de um círculo mede <strong>10 m</strong>, qual é sua <strong>área</strong>?', opcoes: ['25π m<sup>2</sup>', '100π m<sup>2</sup>', '10π m<sup>2</sup>', '50π m<sup>2</sup>'], correta: 0, explicacao: 'r = 10/2 = 5 m ⇒ A = π · 5<sup>2</sup> = 25π m<sup>2</sup>.' },
          { enunciado: 'Qual é a <strong>área de um semicírculo</strong> (180°) de raio <strong>r = 4 cm</strong>?', opcoes: ['8π cm<sup>2</sup>', '16π cm<sup>2</sup>', '4π cm<sup>2</sup>', '12π cm<sup>2</sup>'], correta: 0, explicacao: 'Metade de π·4<sup>2</sup> = 16π/2 = 8π cm<sup>2</sup>.' },
          { enunciado: 'Um setor circular de <strong>90°</strong> representa que fração do círculo inteiro?', opcoes: [fr('1', '4'), fr('1', '2'), fr('1', '3'), fr('1', '6')], correta: 0, explicacao: '90° / 360° = 1/4.' },
          { enunciado: 'Usando <strong>π ≈ 3,14</strong>, qual é o comprimento aproximado de uma circunferência de raio <strong>10 cm</strong>?', opcoes: ['62,8 cm', '31,4 cm', '314 cm', '15,7 cm'], correta: 0, explicacao: 'C = 2 · 3,14 · 10 = 62,8 cm.' },
          { enunciado: 'Se dobrarmos o <strong>raio</strong> de um círculo, sua <strong>área</strong> fica multiplicada por:', opcoes: ['4', '2', '8', 'π'], correta: 0, explicacao: 'π(2r)<sup>2</sup> = 4πr<sup>2</sup> (quadruplica).' }
        ],
        nivel2: [
          { enunciado: 'Qual é a <strong>área de um setor circular</strong> de raio <strong>6 cm</strong> e ângulo central <strong>60°</strong>?', opcoes: ['6π cm<sup>2</sup>', '36π cm<sup>2</sup>', '12π cm<sup>2</sup>', '3π cm<sup>2</sup>'], correta: 0, explicacao: '60°/360° = 1/6; (1/6)·36π = 6π cm<sup>2</sup>.' },
          { enunciado: 'Qual é o <strong>comprimento de um arco</strong> de <strong>90°</strong> em uma circunferência de raio <strong>8 cm</strong>?', opcoes: ['4π cm', '8π cm', '16π cm', '2π cm'], correta: 0, explicacao: '(90°/360°) · 2π(8) = (1/4) · 16π = 4π cm.' },
          { enunciado: 'Qual é a <strong>área da coroa circular</strong> limitada por circunferências concêntricas de raios <strong>R = 5 cm</strong> e <strong>r = 3 cm</strong>?', opcoes: ['16π cm<sup>2</sup>', '4π cm<sup>2</sup>', '8π cm<sup>2</sup>', '34π cm<sup>2</sup>'], correta: 0, explicacao: 'A = π(R<sup>2</sup> − r<sup>2</sup>) = π(25 − 9) = 16π cm<sup>2</sup>.' },
          { enunciado: 'Uma circunferência tem comprimento <strong>16π cm</strong>. Qual é a <strong>área</strong> do círculo correspondente?', opcoes: ['64π cm<sup>2</sup>', '16π cm<sup>2</sup>', '32π cm<sup>2</sup>', '256π cm<sup>2</sup>'], correta: 0, explicacao: '2πr = 16π ⇒ r = 8 cm ⇒ A = 64π cm<sup>2</sup>.' },
          { enunciado: 'Um círculo tem área <strong>49π cm<sup>2</sup></strong>. Qual é o seu <strong>comprimento</strong>?', opcoes: ['14π cm', '7π cm', '49π cm', '28π cm'], correta: 0, explicacao: 'r<sup>2</sup> = 49 ⇒ r = 7 cm ⇒ C = 2π(7) = 14π cm.' },
          { enunciado: 'Qual é a <strong>área</strong> de um setor circular de raio <strong>12 cm</strong> e ângulo central <strong>120°</strong>?', opcoes: ['48π cm<sup>2</sup>', '144π cm<sup>2</sup>', '24π cm<sup>2</sup>', '36π cm<sup>2</sup>'], correta: 0, explicacao: '120°/360° = 1/3; (1/3) · 144π = 48π cm<sup>2</sup>.' },
          { enunciado: 'Uma roda de bicicleta tem raio <strong>30 cm</strong> (use π = 3). Quantos metros ela percorre em <strong>10 voltas completas</strong>?', opcoes: ['18 m', '9 m', '180 m', '6 m'], correta: 0, explicacao: '1 volta = 2·3·0,30 = 1,8 m ⇒ 10 voltas = 18 m.' },
          { enunciado: 'Qual é o <strong>comprimento de um arco</strong> de <strong>120°</strong> em uma circunferência de raio <strong>9 cm</strong>?', opcoes: ['6π cm', '18π cm', '3π cm', '12π cm'], correta: 0, explicacao: '(1/3) · 18π = 6π cm.' },
          { enunciado: 'Um relógio tem ponteiro dos minutos medindo <strong>6 cm</strong>. Qual é a área varrida por ele em <strong>15 minutos</strong>?', opcoes: ['9π cm<sup>2</sup>', '36π cm<sup>2</sup>', '18π cm<sup>2</sup>', '6π cm<sup>2</sup>'], correta: 0, explicacao: '15 min = 1/4 de volta (90°) ⇒ (1/4) · 36π = 9π cm<sup>2</sup>.' }
        ],
        nivel3: [
          { enunciado: 'Um setor circular tem arco de comprimento <strong>ℓ = 4π cm</strong> e raio <strong>r = 6 cm</strong>. Qual é a sua <strong>área</strong> (usando A = ℓ·r/2)?', opcoes: ['12π cm<sup>2</sup>', '24π cm<sup>2</sup>', '6π cm<sup>2</sup>', '36π cm<sup>2</sup>'], correta: 0, explicacao: 'A = (4π · 6)/2 = 12π cm<sup>2</sup>.' },
          { enunciado: 'Um quadrado de lado <strong>8 cm</strong> tem um círculo inscrito. Qual é a área da região <strong>externa ao círculo e interna ao quadrado</strong>?', opcoes: ['64 − 16π cm<sup>2</sup>', '64 − 64π cm<sup>2</sup>', '32 − 16π cm<sup>2</sup>', '64 − 8π cm<sup>2</sup>'], correta: 0, explicacao: 'A_quad = 64; raio do círculo inscrito = 4 ⇒ A_circ = 16π ⇒ 64 − 16π.' },
          { enunciado: 'Um setor circular de raio <strong>10 cm</strong> tem área <strong>25π cm<sup>2</sup></strong>. Qual é o seu <strong>ângulo central</strong>?', opcoes: ['90°', '60°', '120°', '45°'], correta: 0, explicacao: 'Círculo todo = 100π; 25π / 100π = 1/4 ⇒ 90°.' },
          { enunciado: 'Qual é o <strong>perímetro total</strong> de um setor circular de <strong>90°</strong> e raio <strong>r = 4 cm</strong> (arco + dois raios)?', opcoes: ['2π + 8 cm', '2π cm', '4π + 8 cm', '4π + 4 cm'], correta: 0, explicacao: 'Arco = (1/4)·8π = 2π; somando os dois raios (4 + 4): 2π + 8 cm.' },
          { enunciado: 'Uma pista circular tem raio interno <strong>8 m</strong> e largura constante de <strong>2 m</strong>. Qual é a área da pista (coroa circular)?', opcoes: ['36π m<sup>2</sup>', '4π m<sup>2</sup>', '20π m<sup>2</sup>', '100π m<sup>2</sup>'], correta: 0, explicacao: 'R = 10 m, r = 8 m ⇒ π(100 − 64) = 36π m<sup>2</sup>.' },
          { enunciado: 'Qual é a área de um <strong>segmento circular</strong> de <strong>90°</strong> em um círculo de raio <strong>4 cm</strong> (setor menos triângulo retângulo)?', opcoes: ['4π − 8 cm<sup>2</sup>', '4π − 16 cm<sup>2</sup>', '16π − 8 cm<sup>2</sup>', '8π − 8 cm<sup>2</sup>'], correta: 0, explicacao: 'Setor = (1/4)·16π = 4π; triângulo = (4·4)/2 = 8 ⇒ 4π − 8 cm<sup>2</sup>.' },
          { enunciado: 'Uma pizza de <strong>diâmetro 40 cm</strong> tem quantas vezes a área de uma pizza de <strong>diâmetro 20 cm</strong>?', opcoes: ['4 vezes', '2 vezes', '3 vezes', '8 vezes'], correta: 0, explicacao: 'Razão dos raios = 2 ⇒ razão das áreas = 2<sup>2</sup> = 4.' },
          { enunciado: 'Um setor circular de <strong>72°</strong> tem área <strong>20π cm<sup>2</sup></strong>. Quanto mede o <strong>raio</strong> desse setor?', opcoes: ['10 cm', '5 cm', '20 cm', '100 cm'], correta: 0, explicacao: '72°/360° = 1/5 ⇒ círculo todo = 100π ⇒ r = 10 cm.' },
          { enunciado: 'Um arco mede <strong>5π cm</strong> em uma circunferência de raio <strong>15 cm</strong>. Qual é o <strong>ângulo central</strong> desse arco?', opcoes: ['60°', '90°', '30°', '120°'], correta: 0, explicacao: 'Circunferência = 30π; 5π/30π = 1/6 ⇒ 360°/6 = 60°.' }
        ]
      }
    },

    'l7-painel-ang': {
      idAtividade: 'lab-mod-141-angulos-circunferencia',
      titulo: 'Desafio: Ângulos na Circunferência',
      tituloTop5: 'Desafio de Ângulos na Circunferência (Mód. 141)',
      banco: {
        nivel1: [
          { enunciado: 'A medida de um <strong>ângulo central</strong> é sempre igual à medida do:', opcoes: ['Arco correspondente', 'Dobro do arco', 'Metade do arco', 'Suplemento do arco'], correta: 0, explicacao: 'Por definição, o ângulo central tem a mesma medida angular do arco que subtende.' },
          { enunciado: 'A medida de um <strong>ângulo inscrito</strong> na circunferência é sempre igual à:', opcoes: ['Metade do arco correspondente', 'Mesma medida do arco', 'Dobro do arco', 'Quarta parte do arco'], correta: 0, explicacao: 'Ângulo inscrito = (arco correspondente) / 2.' },
          { enunciado: 'Se um arco mede <strong>100°</strong>, quanto mede o <strong>ângulo inscrito</strong> que enxerga esse arco?', opcoes: ['50°', '100°', '200°', '25°'], correta: 0, explicacao: '100° / 2 = 50°.' },
          { enunciado: 'Se um <strong>ângulo inscrito</strong> mede <strong>35°</strong>, quanto mede o <strong>ângulo central</strong> correspondente ao mesmo arco?', opcoes: ['70°', '35°', '17,5°', '140°'], correta: 0, explicacao: 'O ângulo central é o dobro do inscrito: 2 · 35° = 70°.' },
          { enunciado: 'Todo ângulo inscrito em uma <strong>semicircunferência</strong> (subtendendo um diâmetro) mede exatamente:', opcoes: ['90°', '180°', '60°', '45°'], correta: 0, explicacao: 'Metade do arco de 180° é sempre 90° (Teorema de Tales na circunferência).' },
          { enunciado: 'Um <strong>ângulo de segmento</strong> (formado por uma corda e uma tangente no ponto de tangência) mede:', opcoes: ['Metade do arco subtendido pela corda', 'O dobro do arco', 'Igual ao arco', 'Sempre 90°'], correta: 0, explicacao: 'Assim como o ângulo inscrito, o ângulo de segmento vale metade do arco.' },
          { enunciado: 'Se dois ângulos inscritos enxergam o <strong>mesmo arco</strong>, eles são:', opcoes: ['Congruentes (têm a mesma medida)', 'Suplementares', 'Complementares', 'Um é o dobro do outro'], correta: 0, explicacao: 'Ambos valem metade do mesmo arco, portanto são iguais.' },
          { enunciado: 'Um arco mede <strong>84°</strong>. Quanto mede o <strong>ângulo de segmento</strong> correspondente?', opcoes: ['42°', '84°', '168°', '96°'], correta: 0, explicacao: '84° / 2 = 42°.' },
          { enunciado: 'Em um <strong>quadrilátero inscrito</strong> em uma circunferência, a soma de dois <strong>ângulos opostos</strong> é sempre:', opcoes: ['180°', '90°', '360°', '120°'], correta: 0, explicacao: 'Ângulos opostos de quadrilátero inscritível são suplementares (somam 180°).' }
        ],
        nivel2: [
          { enunciado: 'Duas cordas se cruzam no <strong>interior</strong> da circunferência determinando arcos opostos de <strong>70°</strong> e <strong>110°</strong>. Quanto mede o <strong>ângulo excêntrico interior</strong>?', opcoes: ['90°', '20°', '180°', '40°'], correta: 0, explicacao: 'Semissoma dos arcos: (70° + 110°)/2 = 90°.' },
          { enunciado: 'Duas secantes partem de um ponto <strong>exterior P</strong> e determinam arcos de <strong>120°</strong> e <strong>40°</strong>. Quanto mede o <strong>ângulo excêntrico exterior</strong> em P?', opcoes: ['40°', '80°', '160°', '60°'], correta: 0, explicacao: 'Semidiferença dos arcos: (120° − 40°)/2 = 40°.' },
          { enunciado: 'Em um quadrilátero inscrito ABCD, o ângulo <strong>Â = 75°</strong>. Quanto mede o ângulo oposto <strong>Ĉ</strong>?', opcoes: ['105°', '75°', '150°', '15°'], correta: 0, explicacao: 'Â + Ĉ = 180° ⇒ Ĉ = 180° − 75° = 105°.' },
          { enunciado: 'Um triângulo ABC está inscrito numa circunferência de modo que <strong>AB é diâmetro</strong>. Se <strong>Â = 32°</strong>, quanto mede <strong>B̂</strong>?', opcoes: ['58°', '32°', '90°', '64°'], correta: 0, explicacao: 'Ĉ = 90° ⇒ B̂ = 90° − 32° = 58°.' },
          { enunciado: 'Um ângulo inscrito mede <strong>2x + 10°</strong> e o ângulo central do mesmo arco mede <strong>100°</strong>. Quanto vale <strong>x</strong>?', opcoes: ['20°', '45°', '25°', '15°'], correta: 0, explicacao: '2x + 10° = 100°/2 = 50° ⇒ 2x = 40° ⇒ x = 20°.' },
          { enunciado: 'Duas cordas se cruzam no interior formando ângulo de <strong>65°</strong>. Se um dos arcos mede <strong>80°</strong>, quanto mede o outro arco?', opcoes: ['50°', '65°', '130°', '45°'], correta: 0, explicacao: '(80° + y)/2 = 65° ⇒ 80° + y = 130° ⇒ y = 50°.' },
          { enunciado: 'De um ponto exterior P traçam-se duas tangentes à circunferência. Se o arco menor entre os pontos de tangência mede <strong>110°</strong>, quanto mede o ângulo em P?', opcoes: ['70°', '55°', '110°', '140°'], correta: 0, explicacao: 'Arco maior = 250° ⇒ P = (250° − 110°)/2 = 70° (ou 180° − 110° = 70°).' },
          { enunciado: 'Um raio forma sempre que ângulo com a <strong>reta tangente</strong> no ponto de tangência?', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: 'A reta tangente é sempre perpendicular ao raio no ponto de tangência.' },
          { enunciado: 'Um ângulo excêntrico exterior mede <strong>30°</strong> e o arco menor mede <strong>50°</strong>. Quanto mede o arco maior?', opcoes: ['110°', '80°', '100°', '90°'], correta: 0, explicacao: '(M − 50°)/2 = 30° ⇒ M − 50° = 60° ⇒ M = 110°.' }
        ],
        nivel3: [
          { enunciado: 'Em um quadrilátero inscrito ABCD, temos <strong>Â = 3x + 20°</strong> e <strong>Ĉ = 2x + 10°</strong>. Quanto mede o ângulo <strong>Â</strong>?', opcoes: ['110°', '70°', '30°', '100°'], correta: 0, explicacao: '5x + 30° = 180° ⇒ x = 30° ⇒ Â = 3(30°) + 20° = 110°.' },
          { enunciado: 'Os vértices A, B e C dividem a circunferência em arcos proporcionais a <strong>2, 3 e 4</strong>. Quanto mede o <strong>maior ângulo</strong> do triângulo ABC?', opcoes: ['80°', '160°', '60°', '100°'], correta: 0, explicacao: '2k + 3k + 4k = 360° ⇒ k = 40°; maior arco = 160° ⇒ ângulo inscrito = 80°.' },
          { enunciado: 'Um ângulo inscrito e o ângulo central do mesmo arco somam <strong>135°</strong>. Quanto mede o <strong>ângulo central</strong>?', opcoes: ['90°', '45°', '100°', '80°'], correta: 0, explicacao: 'α + 2α = 135° ⇒ α = 45° ⇒ central = 90°.' },
          { enunciado: 'Uma corda tem o mesmo comprimento do <strong>raio R</strong>. Quanto mede um <strong>ângulo inscrito</strong> que enxerga o arco <strong>menor</strong> dessa corda?', opcoes: ['30°', '60°', '45°', '150°'], correta: 0, explicacao: 'Triângulo central equilátero ⇒ arco = 60° ⇒ inscrito = 30°.' },
          { enunciado: 'Na questão anterior (corda igual ao raio R), quanto mede um ângulo inscrito que enxerga o arco <strong>maior</strong>?', opcoes: ['150°', '120°', '300°', '135°'], correta: 0, explicacao: 'Arco maior = 360° − 60° = 300° ⇒ inscrito = 150°.' },
          { enunciado: 'Duas secantes partem de P formando <strong>25°</strong>. Os dois arcos interceptados somam <strong>150°</strong>. Quanto mede o <strong>arco maior</strong>?', opcoes: ['100°', '50°', '125°', '90°'], correta: 0, explicacao: 'M + m = 150° e M − m = 50° ⇒ 2M = 200° ⇒ M = 100°.' },
          { enunciado: 'Se o ângulo central AOB mede <strong>140°</strong>, quanto mede o ângulo <strong>OAB</strong> no triângulo isósceles AOB?', opcoes: ['20°', '40°', '70°', '35°'], correta: 0, explicacao: 'OA = OB = R ⇒ OAB = (180° − 140°)/2 = 20°.' },
          { enunciado: 'De um ponto exterior P traça-se uma tangente PT e uma secante PAB passando pelo centro O. Se o arco menor TB mede <strong>50°</strong>, quanto mede o ângulo em P?', opcoes: ['40°', '25°', '50°', '65°'], correta: 0, explicacao: 'No triângulo retângulo OTP (T̂ = 90°), Ô = 50° ⇒ P̂ = 90° − 50° = 40°.' },
          { enunciado: 'Num pentágono regular inscrito ABCDE, quanto mede o ângulo inscrito <strong>ÂCD</strong> (que enxerga o arco AD formado por 2 lados)?', opcoes: ['72°', '36°', '108°', '144°'], correta: 0, explicacao: 'Cada lado = 72°; arco AD = 144° ⇒ inscrito = 144°/2 = 72°.' }
        ]
      }
    },

    'l7-painel-rmc': {
      idAtividade: 'lab-mod-142-143-relacoes-metricas-circ',
      titulo: 'Desafio: Relações Métricas na Circunferência',
      tituloTop5: 'Desafio de Relações Métricas na Circunferência (Mód. 142–143)',
      banco: {
        nivel1: [
          { enunciado: 'Quando duas <strong>cordas</strong> AB e CD se cruzam no ponto P interior à circunferência, qual relação métrica sempre vale?', opcoes: ['PA · PB = PC · PD', 'PA + PB = PC + PD', 'PA / PB = PC / PD', 'PA<sup>2</sup> = PC · PD'], correta: 0, explicacao: 'Pela relação das cordas (semelhança de triângulos): PA · PB = PC · PD.' },
          { enunciado: 'Duas cordas se cruzam em P com <strong>PA = 4</strong>, <strong>PB = 6</strong> e <strong>PC = 3</strong>. Quanto mede <strong>PD</strong>?', opcoes: ['8', '9', '12', '7'], correta: 0, explicacao: '4 · 6 = 3 · PD ⇒ 3·PD = 24 ⇒ PD = 8.' },
          { enunciado: 'Quando duas <strong>secantes</strong> partem de um ponto exterior P cortando a circunferência em A, B e C, D, vale a relação:', opcoes: ['PA · PB = PC · PD (externo × total)', 'PA · AB = PC · CD', 'PA + PB = PC + PD', 'AB · CD = PA · PC'], correta: 0, explicacao: 'Na relação das secantes, multiplica-se a parte externa pelo segmento total até o segundo ponto.' },
          { enunciado: 'Quando uma <strong>tangente PT</strong> e uma <strong>secante PAB</strong> partem de um ponto exterior P, vale a relação:', opcoes: ['PT<sup>2</sup> = PA · PB', 'PT = PA · PB', 'PT<sup>2</sup> = PA · AB', '2·PT = PA + PB'], correta: 0, explicacao: 'O quadrado do segmento tangente é igual ao produto da parte externa pelo segmento total.' },
          { enunciado: 'Uma tangente mede <strong>PT = 6</strong> e a parte externa da secante mede <strong>PA = 4</strong>. Quanto mede o segmento total <strong>PB</strong>?', opcoes: ['9', '12', '8', '5'], correta: 0, explicacao: '6<sup>2</sup> = 4 · PB ⇒ 36 = 4·PB ⇒ PB = 9.' },
          { enunciado: 'Duas cordas se cruzam em P com <strong>PA = 5</strong>, <strong>PB = 8</strong> e <strong>PC = 10</strong>. Quanto mede <strong>PD</strong>?', opcoes: ['4', '6', '5', '8'], correta: 0, explicacao: '5 · 8 = 10 · PD ⇒ PD = 4.' },
          { enunciado: 'Em duas secantes partindo de P, temos <strong>PA = 3</strong> (externo), <strong>PB = 12</strong> (total) e <strong>PC = 4</strong> (externo). Quanto mede o total <strong>PD</strong>?', opcoes: ['9', '16', '8', '11'], correta: 0, explicacao: '3 · 12 = 4 · PD ⇒ 4·PD = 36 ⇒ PD = 9.' },
          { enunciado: 'Uma secante tem parte externa <strong>PA = 4</strong> e segmento total <strong>PB = 16</strong>. Quanto mede a <strong>tangente PT</strong> traçada do mesmo ponto P?', opcoes: ['8', '10', '12', '64'], correta: 0, explicacao: 'PT<sup>2</sup> = 4 · 16 = 64 ⇒ PT = 8.' },
          { enunciado: 'Duas cordas se cruzam em P formando segmentos <strong>x</strong> e <strong>9</strong> em uma corda, e <strong>6</strong> e <strong>6</strong> na outra. Quanto vale <strong>x</strong>?', opcoes: ['4', '6', '3', '9'], correta: 0, explicacao: '9x = 36 ⇒ x = 4.' }
        ],
        nivel2: [
          { enunciado: 'Uma secante parte de P com parte externa <strong>PA = 4</strong> e corda interna <strong>AB = 5</strong>. Quanto mede a <strong>tangente PT</strong>?', opcoes: ['6', '2' + r('5'), '9', '3'], correta: 0, explicacao: 'Total PB = 4 + 5 = 9 ⇒ PT<sup>2</sup> = 4 · 9 = 36 ⇒ PT = 6.' },
          { enunciado: 'Duas secantes partem de P: na primeira, <strong>PA = 4</strong> e <strong>AB = 8</strong>; na segunda, <strong>PC = 6</strong> e <strong>CD = x</strong>. Quanto vale <strong>x</strong>?', opcoes: ['2', '8', '4', '6'], correta: 0, explicacao: 'Total PB = 12; 4 · 12 = 6 · (6 + x) ⇒ 48 = 36 + 6x ⇒ x = 2.' },
          { enunciado: 'Uma tangente mede <strong>PT = 8</strong> e a parte externa de uma secante mede <strong>PA = 4</strong>. Quanto mede a <strong>corda interna AB</strong>?', opcoes: ['12', '16', '8', '10'], correta: 0, explicacao: 'PB = 64/4 = 16 ⇒ corda interna AB = 16 − 4 = 12.' },
          { enunciado: 'Duas cordas se cruzam em P com segmentos <strong>x</strong> e <strong>x + 5</strong> em uma, e <strong>4</strong> e <strong>9</strong> na outra. Quanto vale <strong>x</strong> (positivo)?', opcoes: ['4', '9', '3', '6'], correta: 0, explicacao: 'x(x + 5) = 36 ⇒ x<sup>2</sup> + 5x − 36 = 0 ⇒ x = 4.' },
          { enunciado: 'Um ponto P está a distância <strong>d = 10 cm</strong> do centro de uma circunferência de raio <strong>R = 6 cm</strong>. Qual é a <strong>potência de P</strong> (d<sup>2</sup> − R<sup>2</sup>)?', opcoes: ['64', '16', '36', '100'], correta: 0, explicacao: 'Pot(P) = d<sup>2</sup> − R<sup>2</sup> = 100 − 36 = 64.' },
          { enunciado: 'Na questão anterior (<strong>d = 10 cm</strong>, <strong>R = 6 cm</strong>), quanto mede o segmento <strong>tangente PT</strong> de P até a circunferência?', opcoes: ['8 cm', '4 cm', '64 cm', '12 cm'], correta: 0, explicacao: 'PT = ' + r('d<sup>2</sup> − R<sup>2</sup>') + ' = ' + r('64') + ' = 8 cm.' },
          { enunciado: 'Uma corda AB de comprimento <strong>14</strong> é dividida por outra corda em partes <strong>x</strong> e <strong>14 − x</strong>, enquanto a outra tem partes <strong>4</strong> e <strong>12</strong>. Qual é o menor valor de <strong>x</strong>?', opcoes: ['6', '8', '4', '2'], correta: 0, explicacao: 'x(14 − x) = 48 ⇒ x<sup>2</sup> − 14x + 48 = 0 ⇒ x = 6 ou x = 8.' },
          { enunciado: 'Uma secante passa pelo centro O de uma circunferência de raio <strong>R = 5 cm</strong>. Se a parte externa mede <strong>PA = 3 cm</strong>, quanto mede o total <strong>PB</strong>?', opcoes: ['13 cm', '8 cm', '10 cm', '15 cm'], correta: 0, explicacao: 'PB = PA + diâmetro = 3 + 10 = 13 cm.' },
          { enunciado: 'Se duas tangentes <strong>PT</strong> e <strong>PS</strong> partem do mesmo ponto exterior P até uma circunferência, então:', opcoes: ['PT = PS (têm o mesmo comprimento)', 'PT = 2·PS', 'PT + PS = 2R', 'PT · PS = R<sup>2</sup>'], correta: 0, explicacao: 'Segmentos tangentes traçados de um mesmo ponto exterior são sempre congruentes.' }
        ],
        nivel3: [
          { enunciado: 'Uma secante parte de P com parte externa <strong>x</strong> e corda interna <strong>5</strong>. Do mesmo ponto P, a tangente mede <strong>6</strong>. Quanto vale <strong>x</strong>?', opcoes: ['4', '6', '3', '9'], correta: 0, explicacao: 'x(x + 5) = 36 ⇒ x<sup>2</sup> + 5x − 36 = 0 ⇒ x = 4.' },
          { enunciado: 'Um ponto P está no <strong>interior</strong> de uma circunferência de raio <strong>R = 10 cm</strong>, a <strong>6 cm</strong> do centro. Uma corda passando por P tem uma parte medindo <strong>8 cm</strong>. Quanto mede a outra parte?', opcoes: ['8 cm', '6 cm', '12 cm', '10 cm'], correta: 0, explicacao: 'Pelo diâmetro passando por P, os trechos são 10−6 = 4 e 10+6 = 16 ⇒ 8·x = 4·16 = 64 ⇒ x = 8 cm.' },
          { enunciado: 'Um ponto exterior P dista <strong>13 cm</strong> do centro O. A tangente PT mede <strong>12 cm</strong>. Qual é o <strong>raio R</strong> da circunferência?', opcoes: ['5 cm', '7 cm', '10 cm', '6 cm'], correta: 0, explicacao: '12<sup>2</sup> = 13<sup>2</sup> − R<sup>2</sup> ⇒ R<sup>2</sup> = 169 − 144 = 25 ⇒ R = 5 cm.' },
          { enunciado: 'Uma corda AB de <strong>16 cm</strong> é perpendicular a um diâmetro CD, dividindo o diâmetro em um trecho de <strong>4 cm</strong> e outro de <strong>x cm</strong>. Quanto mede o <strong>diâmetro CD</strong>?', opcoes: ['20 cm', '16 cm', '12 cm', '24 cm'], correta: 0, explicacao: 'A corda fica dividida ao meio (8 e 8): 8·8 = 4·x ⇒ x = 16 ⇒ diâmetro = 4 + 16 = 20 cm.' },
          { enunciado: 'Duas secantes partem de P: a primeira tem <strong>PA = x</strong> e <strong>AB = 6</strong>; a segunda tem <strong>PC = 4</strong> e <strong>CD = 6</strong>. Quanto vale <strong>x</strong> (positivo)?', opcoes: ['4', '6', '5', '8'], correta: 0, explicacao: 'x(x + 6) = 4 · (4 + 6) = 40 ⇒ x<sup>2</sup> + 6x − 40 = 0 ⇒ (x + 10)(x − 4) = 0 ⇒ x = 4.' },
          { enunciado: 'Uma tangente mede <strong>PT = 10 cm</strong> e a parte externa de uma secante passando pelo centro mede <strong>PA = 5 cm</strong>. Qual é o <strong>raio R</strong> da circunferência?', opcoes: ['7,5 cm', '15 cm', '10 cm', '5 cm'], correta: 0, explicacao: '10<sup>2</sup> = 5(5 + 2R) ⇒ 100 = 25 + 10R ⇒ 10R = 75 ⇒ R = 7,5 cm.' },
          { enunciado: 'Duas cordas se cruzam em P: a primeira tem trechos <strong>2x</strong> e <strong>3x</strong>; a segunda tem trechos <strong>6</strong> e <strong>16</strong>. Quanto vale <strong>x</strong>?', opcoes: ['4', '6', '8', '2'], correta: 0, explicacao: '6x<sup>2</sup> = 96 ⇒ x<sup>2</sup> = 16 ⇒ x = 4.' },
          { enunciado: 'Uma ponte tem arco circular de vão (corda) <strong>12 m</strong> e flecha (altura do arco) <strong>2 m</strong>. Qual é o <strong>raio R</strong> desse arco?', opcoes: ['10 m', '8 m', '12 m', '6 m'], correta: 0, explicacao: '6·6 = 2·(2R − 2) ⇒ 36 = 4R − 4 ⇒ 4R = 40 ⇒ R = 10 m.' },
          { enunciado: 'Se a potência de um ponto exterior P em relação a uma circunferência de raio <strong>R = 9 cm</strong> é <strong>144</strong>, qual é a distância <strong>d</strong> de P ao centro?', opcoes: ['15 cm', '12 cm', '18 cm', '21 cm'], correta: 0, explicacao: 'd<sup>2</sup> − 81 = 144 ⇒ d<sup>2</sup> = 225 ⇒ d = 15 cm.' }
        ]
      }
    },

    'l7-painel-elem': {
      idAtividade: 'lab-mod-133-circunferencia-circulo',
      titulo: 'Desafio: Circunferência, Círculo e Posições Relativas',
      tituloTop5: 'Desafio Circunferência e Círculo (Mód. 133)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a diferença fundamental entre <strong>circunferência</strong> e <strong>círculo</strong>?', opcoes: ['A circunferência é apenas a borda; o círculo inclui o interior', 'São exatamente a mesma coisa', 'O círculo é só a borda', 'A circunferência tem área maior'], correta: 0, explicacao: 'Circunferência é a linha de contorno; círculo é a região plana limitada por ela.' },
          { enunciado: 'Qual é a maior corda possível em uma circunferência de raio <strong>R = 7 cm</strong>?', opcoes: ['14 cm (diâmetro)', '7 cm', '21 cm', '3,5 cm'], correta: 0, explicacao: 'O diâmetro (d = 2R) é sempre a maior corda da circunferência.' },
          { enunciado: 'Se a distância de um ponto P ao centro O é <strong>d = 5 cm</strong> e o raio é <strong>R = 8 cm</strong>, o ponto P é:', opcoes: ['Interno', 'Externo', 'Pertencente à circunferência', 'Tangente'], correta: 0, explicacao: 'Como d < R (5 < 8), P está no interior.' },
          { enunciado: 'Uma reta <strong>tangente</strong> tem quantos pontos em comum com a circunferência?', opcoes: ['Exatamente 1 ponto', '2 pontos', 'Nenhum ponto', 'Infinitos pontos'], correta: 0, explicacao: 'A tangente toca a circunferência em um único ponto e é perpendicular ao raio.' },
          { enunciado: 'Uma reta <strong>secante</strong> corta a circunferência em:', opcoes: ['2 pontos distintos', '1 ponto', '0 pontos', '3 pontos'], correta: 0, explicacao: 'Toda reta secante tem distância d < R e corta a borda em 2 pontos.' },
          { enunciado: 'Qual é o ângulo formado entre uma reta <strong>tangente</strong> e o <strong>raio</strong> traçado até o ponto de tangência?', opcoes: ['90° (reto)', '45°', '60°', '180°'], correta: 0, explicacao: 'Propriedade fundamental: tangente ⊥ raio no ponto de contato.' },
          { enunciado: 'Uma circunferência tem diâmetro <strong>18 cm</strong>. Quanto mede o seu <strong>raio</strong>?', opcoes: ['9 cm', '36 cm', '18 cm', '4,5 cm'], correta: 0, explicacao: 'R = d/2 = 18/2 = 9 cm.' },
          { enunciado: 'Se a distância de uma reta ao centro é <strong>d = 10 cm</strong> e o raio é <strong>R = 6 cm</strong>, a reta é:', opcoes: ['Externa', 'Tangente', 'Secante', 'Diâmetro'], correta: 0, explicacao: 'Como d > R (10 > 6), não há interseção.' },
          { enunciado: 'Um segmento que liga dois pontos quaisquer da circunferência chama-se:', opcoes: ['Corda', 'Raio', 'Flecha', 'Setor'], correta: 0, explicacao: 'Corda une dois pontos da circunferência; quando passa pelo centro, é diâmetro.' }
        ],
        nivel2: [
          { enunciado: 'Uma corda dista <strong>6 cm</strong> do centro de uma circunferência de raio <strong>10 cm</strong>. Qual é o comprimento da corda?', opcoes: ['16 cm', '8 cm', '12 cm', '20 cm'], correta: 0, explicacao: 'Metade da corda = √(10² − 6²) = 8 ⇒ corda = 16 cm.' },
          { enunciado: 'Um ponto P está a <strong>13 cm</strong> do centro de uma circunferência de raio <strong>5 cm</strong>. Quanto mede o segmento tangente PT?', opcoes: ['12 cm', '8 cm', '18 cm', '10 cm'], correta: 0, explicacao: 'PT² + 5² = 13² ⇒ PT = 12 cm.' },
          { enunciado: 'Uma corda de <strong>24 cm</strong> está em uma circunferência de raio <strong>13 cm</strong>. Qual é a distância da corda ao centro?', opcoes: ['5 cm', '12 cm', '7 cm', '11 cm'], correta: 0, explicacao: 'd = √(13² − 12²) = 5 cm.' },
          { enunciado: 'Uma reta tangencia uma circunferência de diâmetro <strong>14 cm</strong>. Qual é a distância dessa reta ao centro?', opcoes: ['7 cm', '14 cm', '3,5 cm', '28 cm'], correta: 0, explicacao: 'Na tangência, d = R = 14/2 = 7 cm.' },
          { enunciado: 'Duas circunferências de raios <strong>8 cm e 5 cm</strong> são tangentes <strong>externamente</strong>. Qual é a distância entre os centros?', opcoes: ['13 cm', '3 cm', '40 cm', '10 cm'], correta: 0, explicacao: 'Tangentes externas: d = R + r = 8 + 5 = 13 cm.' },
          { enunciado: 'Duas circunferências de raios <strong>9 cm e 4 cm</strong> são tangentes <strong>internamente</strong>. Qual é a distância entre os centros?', opcoes: ['5 cm', '13 cm', '6 cm', '3 cm'], correta: 0, explicacao: 'Tangentes internas: d = R − r = 9 − 4 = 5 cm.' },
          { enunciado: 'Qual é a medida da <strong>flecha</strong> de uma corda de <strong>16 cm</strong> numa circunferência de raio <strong>10 cm</strong>?', opcoes: ['4 cm', '6 cm', '2 cm', '8 cm'], correta: 0, explicacao: 'd = 6 cm ⇒ flecha = R − d = 10 − 6 = 4 cm.' },
          { enunciado: 'Um ponto P pertence à circunferência de centro O(0,0) e raio 5. Qual par ordenado pode ser P?', opcoes: ['(3, 4)', '(2, 4)', '(4, 4)', '(1, 5)'], correta: 0, explicacao: '3² + 4² = 25 = 5².' },
          { enunciado: 'De um ponto externo P traçam-se as duas tangentes PA e PB. Se <strong>PA = 3x − 2</strong> e <strong>PB = x + 8</strong>, quanto vale <strong>x</strong>?', opcoes: ['5', '3', '4', '6'], correta: 0, explicacao: 'PA = PB ⇒ 3x − 2 = x + 8 ⇒ 2x = 10 ⇒ x = 5.' }
        ],
        nivel3: [
          { enunciado: 'Uma circunferência de raio <strong>R = 10 cm</strong> está inscrita em um quadrado. Qual é a distância do centro até cada vértice do quadrado?', opcoes: ['10' + r('2') + ' cm', '20 cm', '10 cm', '5' + r('2') + ' cm'], correta: 0, explicacao: 'Lado = 20; metade da diagonal = (20√2)/2 = 10√2 cm.' },
          { enunciado: 'Três circunferências idênticas de raio <strong>3 cm</strong> são tangentes externamente duas a duas. Qual é o perímetro do triângulo formado pelos centros?', opcoes: ['18 cm', '9 cm', '12 cm', '27 cm'], correta: 0, explicacao: 'Cada lado = 3 + 3 = 6 cm ⇒ P = 3 × 6 = 18 cm.' },
          { enunciado: 'Uma reta dista <strong>x + 1</strong> do centro de uma circunferência de raio <strong>7 cm</strong>. Para que ela seja <strong>secante</strong>, devemos ter:', opcoes: ['−1 ≤ x < 6', 'x > 6', 'x = 6', 'x > 7'], correta: 0, explicacao: 'Distância não negativa e menor que R: 0 ≤ x + 1 < 7 ⇒ −1 ≤ x < 6.' },
          { enunciado: 'De um ponto P externo traçam-se duas tangentes PA e PB formando ângulo de <strong>60°</strong>. Se R = 5 cm, quanto mede <strong>OP</strong>?', opcoes: ['10 cm', '5' + r('3') + ' cm', '5' + r('2') + ' cm', '15 cm'], correta: 0, explicacao: 'No triângulo retângulo OAP, sen 30° = 5/OP ⇒ OP = 10 cm.' },
          { enunciado: 'Uma corda AB de <strong>12 cm</strong> está paralela a outra corda CD de <strong>16 cm</strong> em lados opostos do centro, com raio <strong>10 cm</strong>. Qual é a distância entre AB e CD?', opcoes: ['14 cm', '2 cm', '12 cm', '10 cm'], correta: 0, explicacao: 'd₁ = √(100−36) = 8; d₂ = √(100−64) = 6 ⇒ 8 + 6 = 14 cm.' },
          { enunciado: 'Se as mesmas cordas (<strong>12 cm</strong> e <strong>16 cm</strong>, R = 10 cm) estiverem do <strong>mesmo lado</strong> do centro, a distância entre elas será:', opcoes: ['2 cm', '14 cm', '4 cm', '6 cm'], correta: 0, explicacao: 'Mesmo lado: |8 − 6| = 2 cm.' },
          { enunciado: 'Um quadrilátero ABCD está circunscrito a uma circunferência. Se AB = 7, BC = 9 e CD = 11, quanto mede <strong>AD</strong> (Teorema de Pitot)?', opcoes: ['9', '7', '13', '10'], correta: 0, explicacao: 'AB + CD = BC + AD ⇒ 7 + 11 = 9 + AD ⇒ AD = 9.' },
          { enunciado: 'A distância entre os centros de duas circunferências de raios <strong>R = 10 e r = 4</strong> é <strong>d = 6</strong>. Elas são:', opcoes: ['Tangentes internas', 'Tangentes externas', 'Secantes', 'Externas'], correta: 0, explicacao: 'd = R − r (6 = 10 − 4) ⇒ tangentes internamente.' },
          { enunciado: 'Em uma circunferência, uma corda de comprimento <strong>R√2</strong> subentende um ângulo central de:', opcoes: ['90°', '60°', '120°', '45°'], correta: 0, explicacao: 'Triângulo retângulo isósceles de catetos R e hipotenusa R√2.' }
        ]
      }
    },

    'l7-painel-ic': {
      idAtividade: 'lab-mod-134-135-poligonos-insc-circ',
      titulo: 'Desafio: Polígonos Inscritos e Circunscritos',
      tituloTop5: 'Desafio Inscritos & Circunscritos (Mód. 134–135)',
      banco: {
        nivel1: [
          { enunciado: 'Um polígono está <strong>inscrito</strong> em uma circunferência quando:', opcoes: ['Todos os seus vértices pertencem à circunferência', 'Todos os seus lados tangenciam a circunferência', 'Seu centro fica fora da circunferência', 'Seus lados são curvos'], correta: 0, explicacao: 'Inscrito = vértices sobre a borda; circunscrito = lados tangentes à borda.' },
          { enunciado: 'Qual é o <strong>ângulo central</strong> de um hexágono regular inscrito?', opcoes: ['60°', '120°', '90°', '72°'], correta: 0, explicacao: 'α_c = 360° / 6 = 60°.' },
          { enunciado: 'Qual é o <strong>ângulo central</strong> de um quadrado inscrito em uma circunferência?', opcoes: ['90°', '45°', '60°', '120°'], correta: 0, explicacao: 'α_c = 360° / 4 = 90°.' },
          { enunciado: 'No <strong>hexágono regular inscrito</strong> de raio R, o comprimento do lado <strong>ℓ₆</strong> é:', opcoes: ['R', 'R' + r('2'), 'R' + r('3'), '2R'], correta: 0, explicacao: 'O hexágono divide-se em 6 triângulos equiláteros de lado R.' },
          { enunciado: 'Em um polígono regular <strong>circunscrito</strong>, o apótema do polígono é igual ao:', opcoes: ['Raio R da circunferência', 'Diâmetro 2R', 'Lado ℓ', 'Metade do raio'], correta: 0, explicacao: 'Como os lados tangenciam a circunferência, a distância do centro ao lado é R.' },
          { enunciado: 'Qual é a medida do <strong>ângulo central</strong> de um triângulo equilátero inscrito?', opcoes: ['120°', '60°', '90°', '180°'], correta: 0, explicacao: 'α_c = 360° / 3 = 120°.' },
          { enunciado: 'Em um <strong>quadrado circunscrito</strong> a uma circunferência de raio <strong>R = 5 cm</strong>, o lado do quadrado mede:', opcoes: ['10 cm', '5 cm', '5' + r('2') + ' cm', '20 cm'], correta: 0, explicacao: 'O lado coincide com o diâmetro: ℓ = 2R = 10 cm.' },
          { enunciado: 'No método de Arquimedes, conforme o número de lados n aumenta, os polígonos inscritos e circunscritos aproximam-se de:', opcoes: ['Da própria circunferência / círculo', 'De um quadrado', 'De um retângulo', 'De uma reta'], correta: 0, explicacao: 'Ambos convergem para o comprimento 2πR e área πR².' },
          { enunciado: 'Qual é o ângulo central de um <strong>pentágono regular</strong>?', opcoes: ['72°', '60°', '108°', '54°'], correta: 0, explicacao: '360° / 5 = 72°.' }
        ],
        nivel2: [
          { enunciado: 'Um <strong>quadrado inscrito</strong> em uma circunferência de raio <strong>R = 6 cm</strong> tem lado igual a:', opcoes: ['6' + r('2') + ' cm', '12 cm', '6' + r('3') + ' cm', '3' + r('2') + ' cm'], correta: 0, explicacao: 'ℓ₄ = R√2 = 6√2 cm.' },
          { enunciado: 'Qual é o <strong>apótema</strong> de um quadrado inscrito numa circunferência de raio <strong>R = 8 cm</strong>?', opcoes: ['4' + r('2') + ' cm', '4 cm', '8' + r('2') + ' cm', '4' + r('3') + ' cm'], correta: 0, explicacao: 'a₄ = R√2/2 = 4√2 cm.' },
          { enunciado: 'Um <strong>triângulo equilátero inscrito</strong> em circunferência de raio <strong>R = 10 cm</strong> tem apótema igual a:', opcoes: ['5 cm', '10 cm', '5' + r('3') + ' cm', '10' + r('3') + ' cm'], correta: 0, explicacao: 'a₃ = R/2 = 10/2 = 5 cm.' },
          { enunciado: 'Qual é a <strong>área</strong> de um quadrado <strong>inscrito</strong> em um círculo de raio <strong>R = 5 cm</strong>?', opcoes: ['50 cm²', '100 cm²', '25 cm²', '75 cm²'], correta: 0, explicacao: 'ℓ = 5√2 ⇒ A = ℓ² = 50 cm² (ou 2R²).' },
          { enunciado: 'Qual é a <strong>área</strong> de um quadrado <strong>circunscrito</strong> ao mesmo círculo de raio <strong>R = 5 cm</strong>?', opcoes: ['100 cm²', '50 cm²', '25 cm²', '200 cm²'], correta: 0, explicacao: 'ℓ = 2R = 10 ⇒ A = 100 cm².' },
          { enunciado: 'Um <strong>hexágono regular</strong> está inscrito numa circunferência de raio <strong>R = 4 cm</strong>. Seu apótema mede:', opcoes: ['2' + r('3') + ' cm', '4' + r('3') + ' cm', '2 cm', '4 cm'], correta: 0, explicacao: 'a₆ = R√3/2 = 2√3 cm.' },
          { enunciado: 'Qual é o perímetro de um <strong>hexágono regular inscrito</strong> em circunferência de diâmetro <strong>12 cm</strong>?', opcoes: ['36 cm', '72 cm', '24 cm', '18 cm'], correta: 0, explicacao: 'R = 6 ⇒ ℓ = 6 ⇒ P = 6 × 6 = 36 cm.' },
          { enunciado: 'Um <strong>triângulo equilátero</strong> tem apótema <strong>a₃ = 4 cm</strong> quando inscrito em uma circunferência. Qual é o raio R?', opcoes: ['8 cm', '4 cm', '12 cm', '4' + r('3') + ' cm'], correta: 0, explicacao: 'R = 2·a₃ = 8 cm.' },
          { enunciado: 'A razão entre a área do quadrado <strong>circunscrito</strong> e a do quadrado <strong>inscrito</strong> na mesma circunferência é:', opcoes: ['2', '4', r('2'), '1,5'], correta: 0, explicacao: '4R² / 2R² = 2.' }
        ],
        nivel3: [
          { enunciado: 'Qual é a área de um <strong>hexágono regular circunscrito</strong> a uma circunferência de raio <strong>R = 3 cm</strong>?', opcoes: ['18' + r('3') + ' cm²', '9' + r('3') + ' cm²', '27' + r('3') + ' cm²', '12' + r('3') + ' cm²'], correta: 0, explicacao: 'a = R = 3 = ℓ√3/2 ⇒ ℓ = 2√3 ⇒ A = 6·(12√3/4) = 18√3 cm².' },
          { enunciado: 'A razão entre o perímetro do hexágono regular <strong>inscrito</strong> e o diâmetro <strong>2R</strong> é:', opcoes: ['3', '3,14', '2' + r('3'), '6'], correta: 0, explicacao: '6R / 2R = 3 (limite inferior clássico de π).' },
          { enunciado: 'A razão entre o perímetro do hexágono regular <strong>circunscrito</strong> e o diâmetro <strong>2R</strong> é:', opcoes: ['2' + r('3') + ' ≈ 3,464', '3', '4', r('3')], correta: 0, explicacao: 'ℓ = 2R/√3 ⇒ P/(2R) = 6/√3 = 2√3 ≈ 3,464.' },
          { enunciado: 'Um <strong>triângulo equilátero circunscrito</strong> a um círculo de raio <strong>R = 2 cm</strong> tem lado igual a:', opcoes: ['4' + r('3') + ' cm', '2' + r('3') + ' cm', '6 cm', '4 cm'], correta: 0, explicacao: 'h = 3R = 6 = ℓ√3/2 ⇒ ℓ = 4√3 cm.' },
          { enunciado: 'Um mesmo círculo tem um triângulo equilátero inscrito (área Aᵢ) e outro circunscrito (área A_c). A razão <strong>A_c / Aᵢ</strong> vale:', opcoes: ['4', '2', '3', r('3')], correta: 0, explicacao: 'Os lados têm razão 2:1, logo as áreas têm razão 2² = 4.' },
          { enunciado: 'Qual é a medida do lado de um <strong>octógono regular inscrito</strong> em função de R?', opcoes: ['2R·sen 22,5°', '2R·sen 45°', 'R·cos 22,5°', '2R·tg 22,5°'], correta: 0, explicacao: 'ℓ_n = 2R·sen(180°/n) ⇒ 180°/8 = 22,5°.' },
          { enunciado: 'Se um quadrado tem lado <strong>8 cm</strong>, qual é a razão entre o raio da circunferência circunscrita e o da inscrita?', opcoes: [r('2'), '2', r('3'), '1,5'], correta: 0, explicacao: 'R = 4√2 e r = 4 ⇒ R/r = √2.' },
          { enunciado: 'O apótema de um hexágono regular inscrito mede <strong>6 cm</strong>. Quanto mede o seu <strong>lado</strong>?', opcoes: ['4' + r('3') + ' cm', '6' + r('3') + ' cm', '12 cm', '3' + r('3') + ' cm'], correta: 0, explicacao: 'ℓ√3/2 = 6 ⇒ ℓ = 12/√3 = 4√3 cm.' },
          { enunciado: 'Para qualquer polígono regular de <strong>n lados</strong> circunscrito a um círculo de raio R, o semiperímetro p e a área A obedecem:', opcoes: ['A = p · R', 'A = 2p · R', 'A = p · R / 2', 'A = n · R²'], correta: 0, explicacao: 'Como o apótema é o próprio raio R, A = p · a = p · R.' }
        ]
      }
    },

    'l7-painel-pot': {
      idAtividade: 'lab-mod-144-potencia-ponto',
      titulo: 'Desafio: Potência de um Ponto na Circunferência',
      tituloTop5: 'Desafio Potência de um Ponto (Mód. 144)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a definição da <strong>potência de um ponto P</strong> em relação a uma circunferência de centro O e raio R (com d = OP)?', opcoes: ['Pot(P) = d² − R²', 'Pot(P) = d − R', 'Pot(P) = d² + R²', 'Pot(P) = R² − d'], correta: 0, explicacao: 'Pot(P) = d² − R², positiva fora, nula sobre e negativa dentro.' },
          { enunciado: 'Quando o ponto P está <strong>sobre a circunferência</strong> (d = R), sua potência vale:', opcoes: ['0', 'R', 'R²', '2R'], correta: 0, explicacao: 'd² − R² = R² − R² = 0.' },
          { enunciado: 'Um ponto P está a <strong>d = 5 cm</strong> do centro de uma circunferência de raio <strong>R = 3 cm</strong>. Quanto vale <strong>Pot(P)</strong>?', opcoes: ['+16', '−16', '+4', '+34'], correta: 0, explicacao: '5² − 3² = 25 − 9 = +16.' },
          { enunciado: 'Se P é <strong>interno</strong> à circunferência, o sinal de <strong>Pot(P)</strong> é sempre:', opcoes: ['Negativo (< 0)', 'Positivo (> 0)', 'Zero (= 0)', 'Indeterminado'], correta: 0, explicacao: 'Como d < R, temos d² − R² < 0.' },
          { enunciado: 'Para um ponto externo P com <strong>Pot(P) = 25</strong>, quanto mede o segmento tangente <strong>PT</strong>?', opcoes: ['5', '25', '12,5', r('5')], correta: 0, explicacao: 'PT² = Pot(P) = 25 ⇒ PT = 5.' },
          { enunciado: 'Para P no <strong>centro O</strong> da circunferência de raio R = 4, quanto vale Pot(O)?', opcoes: ['−16', '+16', '0', '−4'], correta: 0, explicacao: 'd = 0 ⇒ 0² − 4² = −16.' },
          { enunciado: 'Se duas cordas AB e CD se cruzam no ponto interno P, vale:', opcoes: ['PA · PB = PC · PD', 'PA + PB = PC + PD', 'PA / PB = PC · PD', 'PA² = PC · PD'], correta: 0, explicacao: 'O produto dos segmentos de qualquer corda por P é igual a |Pot(P)|.' },
          { enunciado: 'Qual relação unifica uma secante (A, B) e uma tangente (T) traçadas do mesmo ponto externo P?', opcoes: ['PT² = PA · PB', 'PT = PA + PB', 'PT = PA · PB', 'PT² = PB − PA'], correta: 0, explicacao: 'Ambas valem exatamente Pot(P) = d² − R².' },
          { enunciado: 'Um ponto tem <strong>Pot(P) = −9</strong>. Ele está:', opcoes: ['Dentro da circunferência', 'Fora da circunferência', 'Sobre a circunferência', 'No infinito'], correta: 0, explicacao: 'Potência negativa indica ponto interno (d < R).' }
        ],
        nivel2: [
          { enunciado: 'Um ponto interno P tem <strong>d = 3 cm</strong> e <strong>R = 5 cm</strong>. Quanto vale o produto <strong>PA · PB</strong> de qualquer corda que passe por P?', opcoes: ['16', '−16', '4', '34'], correta: 0, explicacao: '|Pot(P)| = R² − d² = 25 − 9 = 16.' },
          { enunciado: 'Uma secante passa por P com <strong>PA = 4 cm</strong> e <strong>PB = 9 cm</strong>. Quanto mede o segmento tangente <strong>PT</strong>?', opcoes: ['6 cm', '13 cm', '5 cm', '36 cm'], correta: 0, explicacao: 'PT² = 4 · 9 = 36 ⇒ PT = 6 cm.' },
          { enunciado: 'Um ponto P está a <strong>d = 10 cm</strong> do centro e sua potência vale <strong>+36</strong>. Qual é o raio R?', opcoes: ['8 cm', '6 cm', '14 cm', '12 cm'], correta: 0, explicacao: '100 − R² = 36 ⇒ R² = 64 ⇒ R = 8 cm.' },
          { enunciado: 'Em uma circunferência de raio <strong>R = 6</strong>, um ponto externo tem <strong>PT = 8</strong>. Qual é a distância <strong>d = OP</strong>?', opcoes: ['10', '14', '2' + r('7'), '12'], correta: 0, explicacao: 'd² − 36 = 64 ⇒ d² = 100 ⇒ d = 10.' },
          { enunciado: 'Duas cordas se cruzam em P: PA = 3, PB = 8 e PC = 4. Quanto mede <strong>PD</strong>?', opcoes: ['6', '12', '5', '9'], correta: 0, explicacao: '3 · 8 = 4 · PD ⇒ PD = 6.' },
          { enunciado: 'Duas secantes partem de P: PA = 4, AB = 5 (logo PB = 9) e PC = 3. Quanto mede <strong>CD</strong>?', opcoes: ['9', '12', '6', '15'], correta: 0, explicacao: '4 · 9 = 3 · PD ⇒ PD = 12 ⇒ CD = PD − PC = 12 − 3 = 9.' },
          { enunciado: 'Se <strong>Pot(P) = −20</strong> e o raio é <strong>R = 6</strong>, qual é a distância <strong>d = OP</strong>?', opcoes: ['4', '2', '8', '5'], correta: 0, explicacao: 'd² − 36 = −20 ⇒ d² = 16 ⇒ d = 4.' },
          { enunciado: 'O ponto P tem <strong>d = 13</strong> e <strong>PT = 12</strong>. Qual é o raio da circunferência?', opcoes: ['5', '1', '7', '6'], correta: 0, explicacao: '169 − R² = 144 ⇒ R² = 25 ⇒ R = 5.' },
          { enunciado: 'Qual é o valor de <strong>Pot(P)</strong> para P(7, 0) na circunferência x² + y² = 25?', opcoes: ['+24', '−24', '+2', '+49'], correta: 0, explicacao: 'd² = 49, R² = 25 ⇒ 49 − 25 = +24.' }
        ],
        nivel3: [
          { enunciado: 'A <strong>menor corda</strong> que passa por um ponto interno P de uma circunferência de raio <strong>R = 10 cm</strong> e <strong>d = 6 cm</strong> mede:', opcoes: ['16 cm', '8 cm', '12 cm', '20 cm'], correta: 0, explicacao: 'É a corda perpendicular a OP: PA = PB = √(100 − 36) = 8 ⇒ AB = 16 cm.' },
          { enunciado: 'Para uma tangente <strong>PT = 12</strong> e uma secante com <strong>PA = 8</strong>, quanto mede a <strong>corda interna AB</strong>?', opcoes: ['10', '18', '16', '14'], correta: 0, explicacao: '8 · PB = 144 ⇒ PB = 18 ⇒ AB = 18 − 8 = 10.' },
          { enunciado: 'Se um ponto P dista <strong>2R</strong> do centro O, qual é o comprimento do segmento tangente <strong>PT</strong> em função de R?', opcoes: ['R' + r('3'), 'R' + r('2'), '2R', 'R' + r('5')], correta: 0, explicacao: 'PT² = (2R)² − R² = 3R² ⇒ PT = R√3.' },
          { enunciado: 'Duas circunferências têm raios 5 e 3 e centros a distância 10. O ponto P sobre a reta dos centros com <strong>Pot₁(P) = Pot₂(P)</strong> (eixo radical) está a que distância do centro maior?', opcoes: ['5,8', '5,0', '6,2', '4,2'], correta: 0, explicacao: 'x² − 25 = (10−x)² − 9 ⇒ 20x = 116 ⇒ x = 5,8.' },
          { enunciado: 'Um ponto externo P tem potência <strong>11</strong> e uma secante por P tem parte externa <strong>PA = x</strong> e corda interna <strong>AB = 10</strong>. Quanto vale <strong>x</strong>?', opcoes: ['1', '2', '3', '11'], correta: 0, explicacao: 'x(x + 10) = 11 ⇒ x² + 10x − 11 = 0 ⇒ x = 1.' },
          { enunciado: 'Se uma corda é dividida por P em <strong>PA = 2</strong> e <strong>PB = 8</strong> em uma circunferência de raio <strong>R = 6</strong>, qual é a distância <strong>OP</strong>?', opcoes: [r('20') + ' = 2' + r('5'), '4', '2' + r('3'), '5'], correta: 0, explicacao: 'R² − d² = PA·PB = 16 ⇒ 36 − d² = 16 ⇒ d² = 20 ⇒ d = 2√5.' },
          { enunciado: 'Um ponto P está fora de uma circunferência de raio <strong>R = 5</strong>. A menor distância de P até a borda é <strong>3</strong> e a maior é <strong>13</strong>. Qual é a potência de P?', opcoes: ['39', '16', '64', '24'], correta: 0, explicacao: 'A reta pelo centro é secante: PA = 3, PB = 13 ⇒ Pot = 3 · 13 = 39.' },
          { enunciado: 'Qual é o lugar geométrico dos pontos P que possuem a mesma potência positiva <strong>k²</strong> em relação a uma circunferência de centro O e raio R?', opcoes: ['Uma circunferência concêntrica de raio √(R² + k²)', 'Uma reta', 'Um ponto', 'Duas retas paralelas'], correta: 0, explicacao: 'd² − R² = k² ⇒ d = √(R² + k²) (constante).' },
          { enunciado: 'Em um triângulo inscrito, o produto das distâncias de um ponto interno P aos extremos de um diâmetro é <strong>15</strong>. Se o raio é <strong>R = 4</strong>, quanto vale <strong>OP</strong>?', opcoes: ['1', '2', r('7'), '3'], correta: 0, explicacao: 'R² − d² = 15 ⇒ 16 − d² = 15 ⇒ d = 1.' }
        ]
      }
    }
  };

  function montarDesafiosL7G9() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l7g9-desafio-box"></div><div id="l7g9-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l7g9-desafio-box',
        top5ContainerId: 'l7g9-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL7G9);
  window.CMAT_DESAFIOS_L7_G9 = CONFIGS;
})();
