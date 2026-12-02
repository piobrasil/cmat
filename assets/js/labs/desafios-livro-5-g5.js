/* =========================================================================
   CMAT — Desafios Universais do Livro 5 • Grupo 5 (5 Laboratórios × 27q = 135q)
   Módulos 75–76, 81, 83–84, 85–86, 87–88
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function r(v) { return '<span class="rad"><span class="rad-val">' + v + '</span></span>'; }
  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function v(s) { return '<span class="m-var">' + s + '</span>'; }

  var CONFIGS = {
    'bh-painel-m3': {
      idAtividade: 'lab-mod-75-76-bhaskara',
      titulo: 'Desafio: Discriminante Δ e Fórmula de Bhaskara',
      tituloTop5: 'Desafio de Bhaskara (Mód. 75–76)',
      banco: {
        nivel1: [
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 6 = 0</strong>, quais são os coeficientes <span class="m-var">a</span>, <span class="m-var">b</span> e <span class="m-var">c</span>?', opcoes: ['a = 1, b = −5, c = 6', 'a = 1, b = 5, c = 6', 'a = 0, b = −5, c = 6', 'a = 2, b = −5, c = 6'], correta: 0, explicacao: 'Comparando com ax<sup>2</sup> + bx + c = 0, temos a = 1, b = −5 e c = 6.' },
          { enunciado: 'Calcule o discriminante <strong>Δ = b<sup>2</sup> − 4ac</strong> para <strong>' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 5 = 0</strong>:', opcoes: ['16', '56', '1', '36'], correta: 0, explicacao: 'Δ = (−6)<sup>2</sup> − 4·1·5 = 36 − 20 = 16.' },
          { enunciado: 'Quando <strong>Δ &gt; 0</strong>, a equação do 2º grau possui:', opcoes: ['Duas raízes reais distintas', 'Apenas uma raiz real (dupla)', 'Nenhuma raiz real', 'Infinitas raízes'], correta: 0, explicacao: 'Com Δ > 0, ±' + r('Δ') + ' gera duas soluções reais diferentes.' },
          { enunciado: 'Quando <strong>Δ = 0</strong>, a equação do 2º grau possui:', opcoes: ['Duas raízes reais iguais (raiz dupla)', 'Duas raízes reais distintas', 'Nenhuma raiz real', 'Raízes sempre nulas'], correta: 0, explicacao: 'Com Δ = 0, x = −b/(2a) é raiz real dupla.' },
          { enunciado: 'Quando <strong>Δ &lt; 0</strong>, no conjunto dos números reais ℝ, a equação possui:', opcoes: ['Nenhuma raiz real (S = ∅)', 'Duas raízes negativas', 'Uma raiz real', 'Duas raízes positivas'], correta: 0, explicacao: 'Não existe raiz quadrada real de número negativo.' },
          { enunciado: 'Quais são as raízes de <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 6 = 0</strong>?', opcoes: ['2 e 3', '−2 e −3', '1 e 6', '−1 e 6'], correta: 0, explicacao: 'Δ = 25 − 24 = 1; x = (5 ± 1)/2 ⇒ 3 e 2.' },
          { enunciado: 'Calcule Δ para <strong>' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 4 = 0</strong>:', opcoes: ['0', '32', '16', '−16'], correta: 0, explicacao: 'Δ = (−4)<sup>2</sup> − 4·1·4 = 16 − 16 = 0.' },
          { enunciado: 'Quais são as raízes da equação incompleta <strong>' + v('x') + '<sup>2</sup> − 49 = 0</strong>?', opcoes: ['−7 e +7', 'Apenas +7', '0 e 49', '−49 e +49'], correta: 0, explicacao: 'x<sup>2</sup> = 49 ⇒ x = ±7.' },
          { enunciado: 'Quais são as raízes de <strong>' + v('x') + '<sup>2</sup> − 8' + v('x') + ' = 0</strong>?', opcoes: ['0 e 8', '−8 e 8', '1 e 8', '0 e −8'], correta: 0, explicacao: 'x(x − 8) = 0 ⇒ x = 0 ou x = 8.' }
        ],
        nivel2: [
          { enunciado: 'Resolva <strong>2' + v('x') + '<sup>2</sup> − 7' + v('x') + ' + 3 = 0</strong>:', opcoes: ['3 e ' + fr('1', '2'), '3 e 2', '−3 e ' + fr('1', '2'), '6 e 1'], correta: 0, explicacao: 'Δ = 49 − 24 = 25; x = (7 ± 5)/4 ⇒ 3 e 1/2.' },
          { enunciado: 'Calcule Δ de <strong>' + v('x') + '<sup>2</sup> + 2' + v('x') + ' + 5 = 0</strong> e classifique as raízes:', opcoes: ['Δ = −16 (sem raízes reais)', 'Δ = 24 (duas raízes reais)', 'Δ = 0 (raiz dupla)', 'Δ = −4 (uma raiz real)'], correta: 0, explicacao: 'Δ = 4 − 20 = −16 < 0 ⇒ sem raízes reais.' },
          { enunciado: 'Resolva <strong>' + v('x') + '<sup>2</sup> + ' + v('x') + ' − 12 = 0</strong>:', opcoes: ['−4 e 3', '4 e −3', '6 e −2', '−6 e 2'], correta: 0, explicacao: 'Δ = 1 + 48 = 49; x = (−1 ± 7)/2 ⇒ 3 e −4.' },
          { enunciado: 'Resolva <strong>3' + v('x') + '<sup>2</sup> − 12' + v('x') + ' + 12 = 0</strong>:', opcoes: ['2 (raiz dupla)', '2 e −2', '4 e 0', 'Sem raízes reais'], correta: 0, explicacao: 'Dividindo por 3: x<sup>2</sup> − 4x + 4 = 0 ⇒ (x − 2)<sup>2</sup> = 0 ⇒ x = 2.' },
          { enunciado: 'Qual é a maior raiz de <strong>' + v('x') + '<sup>2</sup> − 3' + v('x') + ' − 10 = 0</strong>?', opcoes: ['5', '2', '10', '3'], correta: 0, explicacao: 'Δ = 9 + 40 = 49; x = (3 ± 7)/2 ⇒ 5 e −2.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + ' + v('k') + ' = 0</strong>, qual valor de <span class="m-var">k</span> torna <strong>Δ = 0</strong>?', opcoes: ['9', '6', '12', '36'], correta: 0, explicacao: '36 − 4k = 0 ⇒ k = 9.' },
          { enunciado: 'Resolva <strong>2' + v('x') + '<sup>2</sup> − 5' + v('x') + ' − 3 = 0</strong>:', opcoes: ['3 e −' + fr('1', '2'), '−3 e ' + fr('1', '2'), '3 e ' + fr('1', '2'), '6 e −1'], correta: 0, explicacao: 'Δ = 25 + 24 = 49; x = (5 ± 7)/4 ⇒ 3 e −1/2.' },
          { enunciado: 'A área de um retângulo de lados <strong>' + v('x') + '</strong> e <strong>' + v('x') + ' + 3</strong> é <strong>40 cm<sup>2</sup></strong>. Quanto mede <span class="m-var">x</span>?', opcoes: ['5 cm', '8 cm', '4 cm', '6 cm'], correta: 0, explicacao: 'x<sup>2</sup> + 3x − 40 = 0 ⇒ x = 5 cm (positivo).' },
          { enunciado: 'Resolva <strong>4' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 1 = 0</strong>:', opcoes: [fr('1', '2') + ' (raiz dupla)', '1 e −1', '2 e ' + fr('1', '2'), 'Sem raízes reais'], correta: 0, explicacao: '(2x − 1)<sup>2</sup> = 0 ⇒ x = 1/2.' }
        ],
        nivel3: [
          { enunciado: 'Para quais valores de <span class="m-var">m</span> a equação <strong>' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + ' + v('m') + ' = 0</strong> tem <strong>duas raízes reais distintas</strong>?', opcoes: ['m &lt; 4', 'm &gt; 4', 'm = 4', 'm &lt; 16'], correta: 0, explicacao: 'Δ = 16 − 4m > 0 ⇒ 4m < 16 ⇒ m < 4.' },
          { enunciado: 'Resolva <strong>' + v('x') + '<sup>2</sup> − 4' + v('x') + ' + 1 = 0</strong>:', opcoes: ['2 ± ' + r('3'), '2 ± ' + r('5'), '4 ± ' + r('3'), '1 ± ' + r('3')], correta: 0, explicacao: 'Δ = 16 − 4 = 12; x = (4 ± 2' + r('3') + ')/2 = 2 ± ' + r('3') + '.' },
          { enunciado: 'O quadrado de um número positivo menos o seu triplo é igual a <strong>28</strong>. Que número é esse?', opcoes: ['7', '4', '8', '6'], correta: 0, explicacao: 'x<sup>2</sup> − 3x − 28 = 0 ⇒ (x − 7)(x + 4) = 0 ⇒ x = 7.' },
          { enunciado: 'Para qual valor de <span class="m-var">k</span> a equação <strong>' + v('k') + v('x') + '<sup>2</sup> + 6' + v('x') + ' + 3 = 0</strong> (<span class="m-var">k</span> ≠ 0) tem raiz dupla?', opcoes: ['k = 3', 'k = 6', 'k = 9', 'k = 12'], correta: 0, explicacao: 'Δ = 36 − 12k = 0 ⇒ k = 3.' },
          { enunciado: 'Qual é a soma dos quadrados das raízes de <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 4 = 0</strong>?', opcoes: ['17', '25', '9', '16'], correta: 0, explicacao: 'As raízes são 1 e 4; 1<sup>2</sup> + 4<sup>2</sup> = 1 + 16 = 17.' },
          { enunciado: 'Um terreno quadrado teve um lado aumentado em 2 m e outro diminuído em 2 m, resultando em área de <strong>60 m<sup>2</sup></strong>. Qual era o lado original?', opcoes: ['8 m', '10 m', '6 m', '9 m'], correta: 0, explicacao: '(L + 2)(L − 2) = 60 ⇒ L<sup>2</sup> − 4 = 60 ⇒ L<sup>2</sup> = 64 ⇒ L = 8 m.' },
          { enunciado: 'Resolva <strong>' + fr('1', v('x')) + ' + ' + fr('1', v('x') + ' + 3') + ' = ' + fr('1', '2') + '</strong> (para <span class="m-var">x</span> &gt; 0):', opcoes: ['3', '2', '4', '6'], correta: 0, explicacao: '2(2x + 3) = x(x + 3) ⇒ x<sup>2</sup> − x − 6 = 0 ⇒ x = 3.' },
          { enunciado: 'Se <strong>−2</strong> é raiz de <strong>' + v('x') + '<sup>2</sup> + ' + v('m') + v('x') + ' − 10 = 0</strong>, qual é a outra raiz?', opcoes: ['5', '−5', '3', '8'], correta: 0, explicacao: '4 − 2m − 10 = 0 ⇒ m = −3. Equação: x<sup>2</sup> − 3x − 10 = 0 ⇒ outra raiz = 5.' },
          { enunciado: 'Qual equação tem raízes <strong>1 + ' + r('2') + '</strong> e <strong>1 − ' + r('2') + '</strong>?', opcoes: [v('x') + '<sup>2</sup> − 2' + v('x') + ' − 1 = 0', v('x') + '<sup>2</sup> + 2' + v('x') + ' − 1 = 0', v('x') + '<sup>2</sup> − 2' + v('x') + ' + 1 = 0', v('x') + '<sup>2</sup> − 2 = 0'], correta: 0, explicacao: 'S = 2 e P = 1 − 2 = −1 ⇒ x<sup>2</sup> − 2x − 1 = 0.' }
        ]
      }
    },
    'sp-painel-m3': {
      idAtividade: 'lab-mod-81-soma-produto',
      titulo: 'Desafio: Relações de Girard (Soma e Produto)',
      tituloTop5: 'Desafio Soma e Produto (Mód. 81)',
      banco: {
        nivel1: [
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 9' + v('x') + ' + 20 = 0</strong>, quais são a Soma (S) e o Produto (P) das raízes?', opcoes: ['S = 9 e P = 20', 'S = −9 e P = 20', 'S = 20 e P = 9', 'S = 9 e P = −20'], correta: 0, explicacao: 'S = −b/a = 9 e P = c/a = 20.' },
          { enunciado: 'Encontre as raízes por Soma e Produto: <strong>' + v('x') + '<sup>2</sup> − 7' + v('x') + ' + 10 = 0</strong>:', opcoes: ['2 e 5', '−2 e −5', '1 e 10', '3 e 4'], correta: 0, explicacao: '2 + 5 = 7 e 2 · 5 = 10.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> + 5' + v('x') + ' + 6 = 0</strong>, quanto vale a <strong>soma</strong> das raízes?', opcoes: ['−5', '5', '6', '−6'], correta: 0, explicacao: 'S = −b/a = −5/1 = −5.' },
          { enunciado: 'Qual equação do 2º grau tem raízes <strong>3 e 4</strong>?', opcoes: [v('x') + '<sup>2</sup> − 7' + v('x') + ' + 12 = 0', v('x') + '<sup>2</sup> + 7' + v('x') + ' + 12 = 0', v('x') + '<sup>2</sup> − 12' + v('x') + ' + 7 = 0', v('x') + '<sup>2</sup> − 7' + v('x') + ' − 12 = 0'], correta: 0, explicacao: 'S = 7 e P = 12 ⇒ x<sup>2</sup> − Sx + P = x<sup>2</sup> − 7x + 12 = 0.' },
          { enunciado: 'Qual equação tem raízes <strong>−2 e 5</strong>?', opcoes: [v('x') + '<sup>2</sup> − 3' + v('x') + ' − 10 = 0', v('x') + '<sup>2</sup> + 3' + v('x') + ' − 10 = 0', v('x') + '<sup>2</sup> − 3' + v('x') + ' + 10 = 0', v('x') + '<sup>2</sup> − 7' + v('x') + ' − 10 = 0'], correta: 0, explicacao: 'S = −2 + 5 = 3 e P = −10 ⇒ x<sup>2</sup> − 3x − 10 = 0.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 8' + v('x') + ' + 15 = 0</strong>, as raízes são:', opcoes: ['3 e 5', '−3 e −5', '1 e 15', '2 e 6'], correta: 0, explicacao: '3 + 5 = 8 e 3 · 5 = 15.' },
          { enunciado: 'Se o produto das raízes de uma equação é <strong>negativo (P &lt; 0)</strong>, então as raízes têm:', opcoes: ['Sinais opostos (uma positiva e uma negativa)', 'Ambas positivas', 'Ambas negativas', 'Ambas iguais a zero'], correta: 0, explicacao: 'Produto negativo só ocorre quando um fator é positivo e o outro negativo.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 11' + v('x') + ' + 24 = 0</strong>, as raízes são:', opcoes: ['3 e 8', '4 e 6', '2 e 12', '−3 e −8'], correta: 0, explicacao: '3 + 8 = 11 e 3 · 8 = 24.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> + 6' + v('x') + ' + 8 = 0</strong>, as raízes são:', opcoes: ['−2 e −4', '2 e 4', '−1 e −8', '2 e −4'], correta: 0, explicacao: '(−2) + (−4) = −6 e (−2)·(−4) = +8.' }
        ],
        nivel2: [
          { enunciado: 'Em <strong>2' + v('x') + '<sup>2</sup> − 10' + v('x') + ' + 12 = 0</strong>, quanto valem <strong>S</strong> e <strong>P</strong>?', opcoes: ['S = 5 e P = 6', 'S = 10 e P = 12', 'S = −5 e P = 6', 'S = 5 e P = 12'], correta: 0, explicacao: 'S = −(−10)/2 = 5 e P = 12/2 = 6.' },
          { enunciado: 'Em <strong>3' + v('x') + '<sup>2</sup> + 9' + v('x') + ' − 15 = 0</strong>, quanto vale o produto das raízes?', opcoes: ['−5', '−15', '5', '−3'], correta: 0, explicacao: 'P = c/a = −15/3 = −5.' },
          { enunciado: 'Se uma raiz de <strong>' + v('x') + '<sup>2</sup> − 10' + v('x') + ' + ' + v('c') + ' = 0</strong> é <strong>3</strong>, quanto vale a outra raiz e quanto vale <span class="m-var">c</span>?', opcoes: ['Outra raiz = 7 e c = 21', 'Outra raiz = 7 e c = 10', 'Outra raiz = 13 e c = 39', 'Outra raiz = −7 e c = −21'], correta: 0, explicacao: '3 + x₂ = 10 ⇒ x₂ = 7; c = 3 · 7 = 21.' },
          { enunciado: 'Se as raízes de <strong>' + v('x') + '<sup>2</sup> − (' + v('m') + ' + 1)' + v('x') + ' + 12 = 0</strong> somam <strong>7</strong>, qual é o valor de <span class="m-var">m</span>?', opcoes: ['6', '7', '8', '5'], correta: 0, explicacao: 'S = m + 1 = 7 ⇒ m = 6.' },
          { enunciado: 'Para que <strong>' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + (' + v('k') + ' − 2) = 0</strong> tenha produto das raízes igual a <strong>8</strong>, <span class="m-var">k</span> vale:', opcoes: ['10', '6', '8', '12'], correta: 0, explicacao: 'k − 2 = 8 ⇒ k = 10.' },
          { enunciado: 'Qual equação tem raízes <strong>simétricas</strong> (opostas)?', opcoes: [v('x') + '<sup>2</sup> − 16 = 0', v('x') + '<sup>2</sup> − 4' + v('x') + ' = 0', v('x') + '<sup>2</sup> − 4' + v('x') + ' + 4 = 0', v('x') + '<sup>2</sup> + 4' + v('x') + ' + 3 = 0'], correta: 0, explicacao: 'Raízes simétricas têm soma S = 0, ou seja, b = 0.' },
          { enunciado: 'Se as raízes de <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + ' + v('p') + ' = 0</strong> são <strong>inversas</strong> uma da outra (x₁ · x₂ = 1), então <span class="m-var">p</span> vale:', opcoes: ['1', '5', '−1', '0'], correta: 0, explicacao: 'Produto P = p/1 = 1 ⇒ p = 1.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 2' + v('x') + ' − 35 = 0</strong>, as raízes são:', opcoes: ['7 e −5', '−7 e 5', '7 e 5', '−7 e −5'], correta: 0, explicacao: '7 + (−5) = 2 e 7 · (−5) = −35.' },
          { enunciado: 'Qual é a equação de raízes <strong>−3 e −6</strong>?', opcoes: [v('x') + '<sup>2</sup> + 9' + v('x') + ' + 18 = 0', v('x') + '<sup>2</sup> − 9' + v('x') + ' + 18 = 0', v('x') + '<sup>2</sup> + 9' + v('x') + ' − 18 = 0', v('x') + '<sup>2</sup> − 9' + v('x') + ' − 18 = 0'], correta: 0, explicacao: 'S = −9 e P = +18 ⇒ x<sup>2</sup> + 9x + 18 = 0.' }
        ],
        nivel3: [
          { enunciado: 'Sendo x₁ e x₂ as raízes de <strong>' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 5 = 0</strong>, quanto vale <strong>' + fr('1', 'x₁') + ' + ' + fr('1', 'x₂') + '</strong>?', opcoes: [fr('6', '5'), fr('5', '6'), '6', '5'], correta: 0, explicacao: '1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁·x₂) = S/P = 6/5.' },
          { enunciado: 'Sendo x₁ e x₂ as raízes de <strong>' + v('x') + '<sup>2</sup> − 7' + v('x') + ' + 10 = 0</strong>, quanto vale <strong>x₁<sup>2</sup> + x₂<sup>2</sup></strong>?', opcoes: ['29', '49', '39', '19'], correta: 0, explicacao: 'x₁<sup>2</sup> + x₂<sup>2</sup> = S<sup>2</sup> − 2P = 49 − 20 = 29.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 12' + v('x') + ' + ' + v('k') + ' = 0</strong>, uma raiz é o <strong>dobro</strong> da outra. Qual é o valor de <span class="m-var">k</span>?', opcoes: ['32', '24', '36', '16'], correta: 0, explicacao: 'r + 2r = 12 ⇒ r = 4; raízes 4 e 8 ⇒ k = 4 · 8 = 32.' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>2</sup> − 10' + v('x') + ' + ' + v('c') + ' = 0</strong>, a diferença entre as raízes é <strong>4</strong>. Qual é o valor de <span class="m-var">c</span>?', opcoes: ['21', '24', '16', '25'], correta: 0, explicacao: 'x₁ + x₂ = 10 e x₁ − x₂ = 4 ⇒ x₁ = 7, x₂ = 3 ⇒ c = 21.' },
          { enunciado: 'Para que <strong>2' + v('x') + '<sup>2</sup> − 8' + v('x') + ' + ' + v('m') + ' = 0</strong> tenha raízes <strong>inversas</strong>, <span class="m-var">m</span> deve valer:', opcoes: ['2', '1', '8', '4'], correta: 0, explicacao: 'P = m/2 = 1 ⇒ m = 2.' },
          { enunciado: 'Qual equação com coeficientes inteiros tem raízes <strong>' + fr('1', '2') + '</strong> e <strong>' + fr('1', '3') + '</strong>?', opcoes: ['6' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 1 = 0', '6' + v('x') + '<sup>2</sup> + 5' + v('x') + ' + 1 = 0', '5' + v('x') + '<sup>2</sup> − 6' + v('x') + ' + 1 = 0', v('x') + '<sup>2</sup> − 5' + v('x') + ' + 6 = 0'], correta: 0, explicacao: 'S = 5/6 e P = 1/6 ⇒ multiplicando por 6: 6x<sup>2</sup> − 5x + 1 = 0.' },
          { enunciado: 'Sendo x₁ e x₂ as raízes de <strong>' + v('x') + '<sup>2</sup> − 5' + v('x') + ' + 3 = 0</strong>, quanto vale <strong>(x₁ + 1)(x₂ + 1)</strong>?', opcoes: ['9', '8', '15', '6'], correta: 0, explicacao: 'x₁x₂ + (x₁ + x₂) + 1 = 3 + 5 + 1 = 9.' },
          { enunciado: 'Se <strong>3</strong> é raiz de <strong>2' + v('x') + '<sup>2</sup> − 11' + v('x') + ' + ' + v('c') + ' = 0</strong>, qual é a outra raiz?', opcoes: [fr('5', '2'), '2', '4', fr('3', '2')], correta: 0, explicacao: 'S = 11/2 = 5,5; outra raiz = 5,5 − 3 = 2,5 = 5/2.' },
          { enunciado: 'Um retângulo tem perímetro <strong>22 cm</strong> e área <strong>28 cm<sup>2</sup></strong>. Quais são suas dimensões?', opcoes: ['4 cm e 7 cm', '2 cm e 14 cm', '5 cm e 6 cm', '3 cm e 8 cm'], correta: 0, explicacao: 'Semiperímetro S = 11 e Área P = 28 ⇒ 4 e 7.' }
        ]
      }
    },
    'bq-painel-m3': {
      idAtividade: 'lab-mod-83-84-biquadrada',
      titulo: 'Desafio: Equações Biquadradas',
      tituloTop5: 'Desafio Biquadradas (Mód. 83–84)',
      banco: {
        nivel1: [
          { enunciado: 'Para resolver a equação biquadrada <strong>' + v('x') + '<sup>4</sup> − 5' + v('x') + '<sup>2</sup> + 4 = 0</strong>, qual substituição fazemos?', opcoes: [v('y') + ' = ' + v('x') + '<sup>2</sup>', v('y') + ' = ' + v('x') + '<sup>4</sup>', v('y') + ' = 2' + v('x'), v('y') + ' = ' + r(v('x'))], correta: 0, explicacao: 'Trocando x<sup>2</sup> = y, obtemos y<sup>2</sup> − 5y + 4 = 0.' },
          { enunciado: 'Qual é o número <strong>máximo</strong> de raízes reais de uma equação biquadrada?', opcoes: ['4 raízes reais', '2 raízes reais', '3 raízes reais', '8 raízes reais'], correta: 0, explicacao: 'Como o grau é 4, pode ter até 4 raízes reais (±' + r('y₁') + ' e ±' + r('y₂') + ').' },
          { enunciado: 'Quantas raízes reais possui <strong>' + v('x') + '<sup>4</sup> − 16 = 0</strong>?', opcoes: ['2 raízes (−2 e +2)', '4 raízes', '1 raiz (+2)', 'Nenhuma'], correta: 0, explicacao: 'x<sup>2</sup> = 4 ⇒ x = ±2 (x<sup>2</sup> = −4 não gera raiz real).' },
          { enunciado: 'Quais são todas as raízes reais de <strong>' + v('x') + '<sup>4</sup> − 5' + v('x') + '<sup>2</sup> + 4 = 0</strong>?', opcoes: ['−2, −1, 1 e 2', '1 e 4', '−4, −1, 1 e 4', '1 e 2'], correta: 0, explicacao: 'y = 1 ou y = 4 ⇒ x = ±1 ou x = ±2.' },
          { enunciado: 'Na substituição <strong>' + v('y') + ' = ' + v('x') + '<sup>2</sup></strong>, se encontrarmos <strong>' + v('y') + ' = −9</strong>, o que concluímos em ℝ?', opcoes: ['Esse valor não gera raiz real', 'Gera x = −3', 'Gera x = ±3', 'Gera x = 9'], correta: 0, explicacao: 'x<sup>2</sup> = −9 não tem solução nos números reais.' },
          { enunciado: 'Quais são as raízes reais de <strong>' + v('x') + '<sup>4</sup> − 10' + v('x') + '<sup>2</sup> + 9 = 0</strong>?', opcoes: ['−3, −1, 1 e 3', '1 e 9', '−9 e 9', '1 e 3'], correta: 0, explicacao: 'y = 1 ou y = 9 ⇒ x = ±1 ou x = ±3.' },
          { enunciado: 'Qual das equações abaixo é <strong>biquadrada</strong>?', opcoes: ['2' + v('x') + '<sup>4</sup> − 7' + v('x') + '<sup>2</sup> + 3 = 0', v('x') + '<sup>4</sup> + ' + v('x') + '<sup>3</sup> − 2 = 0', v('x') + '<sup>2</sup> − 4' + v('x') + ' + 4 = 0', v('x') + '<sup>3</sup> − 8 = 0'], correta: 0, explicacao: 'A equação biquadrada tem a forma ax<sup>4</sup> + bx<sup>2</sup> + c = 0 (somente potências pares 4 e 2).' },
          { enunciado: 'Quantas raízes reais possui <strong>' + v('x') + '<sup>4</sup> + 5' + v('x') + '<sup>2</sup> + 4 = 0</strong>?', opcoes: ['Nenhuma (S = ∅)', '2 raízes', '4 raízes', '1 raiz'], correta: 0, explicacao: 'y = −1 ou y = −4 (ambos negativos) ⇒ nenhuma raiz real.' },
          { enunciado: 'Resolva <strong>' + v('x') + '<sup>4</sup> − 81 = 0</strong> em ℝ:', opcoes: ['−3 e 3', '−9 e 9', '3 apenas', '−3, −1, 1 e 3'], correta: 0, explicacao: 'x<sup>2</sup> = 9 ⇒ x = ±3.' }
        ],
        nivel2: [
          { enunciado: 'Quais são as raízes reais de <strong>' + v('x') + '<sup>4</sup> − 13' + v('x') + '<sup>2</sup> + 36 = 0</strong>?', opcoes: ['−3, −2, 2 e 3', '4 e 9', '−6, −2, 2 e 6', '2 e 3'], correta: 0, explicacao: 'y = 4 ou y = 9 ⇒ x = ±2 ou x = ±3.' },
          { enunciado: 'Quantas raízes reais possui <strong>' + v('x') + '<sup>4</sup> − 3' + v('x') + '<sup>2</sup> − 4 = 0</strong>?', opcoes: ['2 raízes (−2 e 2)', '4 raízes', 'Nenhuma', '1 raiz'], correta: 0, explicacao: 'y = 4 ou y = −1. Apenas y = 4 gera raízes reais: x = ±2.' },
          { enunciado: 'Quantas raízes reais possui <strong>' + v('x') + '<sup>4</sup> − 9' + v('x') + '<sup>2</sup> = 0</strong>?', opcoes: ['3 raízes (−3, 0 e 3)', '2 raízes (−3 e 3)', '4 raízes', '1 raiz (0)'], correta: 0, explicacao: 'x<sup>2</sup>(x<sup>2</sup> − 9) = 0 ⇒ x = 0, x = 3 ou x = −3.' },
          { enunciado: 'Quais são as raízes reais de <strong>' + v('x') + '<sup>4</sup> − 25' + v('x') + '<sup>2</sup> + 144 = 0</strong>?', opcoes: ['−4, −3, 3 e 4', '9 e 16', '−12 e 12', '3 e 4'], correta: 0, explicacao: 'y = 9 ou y = 16 ⇒ x = ±3 ou x = ±4.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>4</sup> − 8' + v('x') + '<sup>2</sup> + 16 = 0</strong>:', opcoes: ['−2 e 2', '−4 e 4', 'Apenas 2', '−2, −1, 1 e 2'], correta: 0, explicacao: '(x<sup>2</sup> − 4)<sup>2</sup> = 0 ⇒ x<sup>2</sup> = 4 ⇒ x = ±2.' },
          { enunciado: 'Qual é a <strong>soma de todas as raízes reais</strong> de qualquer equação biquadrada que tenha raízes reais?', opcoes: ['0', '−b/a', 'c/a', '4'], correta: 0, explicacao: 'As raízes sempre aparecem em pares simétricos (+r e −r), cuja soma é sempre 0.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>4</sup> + 3' + v('x') + '<sup>2</sup> − 4 = 0</strong>:', opcoes: ['−1 e 1', '−2 e 2', '−1, 1, −2 e 2', 'S = ∅'], correta: 0, explicacao: 'y = 1 ou y = −4 ⇒ apenas y = 1 serve ⇒ x = ±1.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>4</sup> − 7' + v('x') + '<sup>2</sup> + 12 = 0</strong>:', opcoes: ['±2 e ±' + r('3'), '±4 e ±3', '±2 apenas', '±' + r('12')], correta: 0, explicacao: 'y = 4 ou y = 3 ⇒ x = ±2 ou x = ±' + r('3') + '.' },
          { enunciado: 'Resolva em ℝ: <strong>4' + v('x') + '<sup>4</sup> − 5' + v('x') + '<sup>2</sup> + 1 = 0</strong>:', opcoes: ['±1 e ±' + fr('1', '2'), '±1 e ±' + fr('1', '4'), '±2 e ±1', '±1 apenas'], correta: 0, explicacao: 'y = 1 ou y = 1/4 ⇒ x = ±1 ou x = ±1/2.' }
        ],
        nivel3: [
          { enunciado: 'Resolva <strong>(' + v('x') + '<sup>2</sup> − 1)<sup>2</sup> − 5(' + v('x') + '<sup>2</sup> − 1) + 6 = 0</strong>. Quantas raízes reais distintas existem?', opcoes: ['4 raízes (±' + r('3') + ' e ±2)', '2 raízes', '3 raízes', 'Nenhuma'], correta: 0, explicacao: 'u = x<sup>2</sup> − 1 ⇒ u = 2 ou u = 3 ⇒ x<sup>2</sup> = 3 ou x<sup>2</sup> = 4 ⇒ ±' + r('3') + ' e ±2.' },
          { enunciado: 'Qual é o <strong>produto</strong> das 4 raízes reais de <strong>' + v('x') + '<sup>4</sup> − 13' + v('x') + '<sup>2</sup> + 36 = 0</strong>?', opcoes: ['36', '−36', '13', '0'], correta: 0, explicacao: '(−3)(−2)(2)(3) = +36 (sempre igual a c/a quando há 4 raízes reais).' },
          { enunciado: 'Em <strong>' + v('x') + '<sup>4</sup> − 6' + v('x') + '<sup>2</sup> + ' + v('k') + ' = 0</strong>, para qual valor de <span class="m-var">k</span> a equação possui <strong>exatamente 3 raízes reais</strong>?', opcoes: ['k = 0', 'k = 9', 'k = 6', 'k = −6'], correta: 0, explicacao: 'Com k = 0: x<sup>2</sup>(x<sup>2</sup> − 6) = 0 ⇒ 0, +' + r('6') + ' e −' + r('6') + ' (3 raízes).' },
          { enunciado: 'A maior raiz real de <strong>' + v('x') + '<sup>4</sup> − 29' + v('x') + '<sup>2</sup> + 100 = 0</strong> é:', opcoes: ['5', '2', '25', '10'], correta: 0, explicacao: 'y = 4 ou y = 25 ⇒ raízes ±2 e ±5. Maior raiz = 5.' },
          { enunciado: 'Qual equação biquadrada tem raízes <strong>−3, −1, 1 e 3</strong>?', opcoes: [v('x') + '<sup>4</sup> − 10' + v('x') + '<sup>2</sup> + 9 = 0', v('x') + '<sup>4</sup> + 10' + v('x') + '<sup>2</sup> + 9 = 0', v('x') + '<sup>4</sup> − 4' + v('x') + '<sup>2</sup> + 3 = 0', v('x') + '<sup>4</sup> − 9' + v('x') + '<sup>2</sup> + 10 = 0'], correta: 0, explicacao: '(x<sup>2</sup> − 1)(x<sup>2</sup> − 9) = x<sup>4</sup> − 10x<sup>2</sup> + 9 = 0.' },
          { enunciado: 'Resolva em ℝ: <strong>' + v('x') + '<sup>4</sup> − 20' + v('x') + '<sup>2</sup> + 64 = 0</strong>:', opcoes: ['−4, −2, 2 e 4', '4 e 16', '−8 e 8', '2 e 4'], correta: 0, explicacao: 'y = 4 ou y = 16 ⇒ x = ±2 ou x = ±4.' },
          { enunciado: 'Qual é a soma dos quadrados das duas raízes <strong>positivas</strong> de <strong>' + v('x') + '<sup>4</sup> − 17' + v('x') + '<sup>2</sup> + 16 = 0</strong>?', opcoes: ['17', '5', '16', '25'], correta: 0, explicacao: 'x₁<sup>2</sup> + x₂<sup>2</sup> = y₁ + y₂ = 1 + 16 = 17.' },
          { enunciado: 'Resolva <strong>9' + v('x') + '<sup>4</sup> − 10' + v('x') + '<sup>2</sup> + 1 = 0</strong>:', opcoes: ['±1 e ±' + fr('1', '3'), '±1 e ±' + fr('1', '9'), '±3 e ±1', '±1 apenas'], correta: 0, explicacao: 'y = 1 ou y = 1/9 ⇒ x = ±1 ou x = ±1/3.' },
          { enunciado: 'Se <strong>2</strong> é raiz de <strong>' + v('x') + '<sup>4</sup> − 5' + v('x') + '<sup>2</sup> + ' + v('c') + ' = 0</strong>, quanto vale <span class="m-var">c</span>?', opcoes: ['4', '−4', '16', '1'], correta: 0, explicacao: '16 − 20 + c = 0 ⇒ c = 4.' }
        ]
      }
    },
    'ir-painel-m3': {
      idAtividade: 'lab-mod-85-86-irracional',
      titulo: 'Desafio: Equações Irracionais & Verificação',
      tituloTop5: 'Desafio Eq. Irracionais (Mód. 85–86)',
      banco: {
        nivel1: [
          { enunciado: 'Resolva a equação irracional <strong>' + r(v('x')) + ' = 5</strong>:', opcoes: ['x = 25', 'x = ±25', 'x = 5', 'x = 10'], correta: 0, explicacao: 'Elevando ao quadrado: x = 5<sup>2</sup> = 25 (confere: ' + r('25') + ' = 5).' },
          { enunciado: 'Qual é o conjunto solução de <strong>' + r(v('x')) + ' = −3</strong> em ℝ?', opcoes: ['S = ∅ (não existe solução real)', 'S = {9}', 'S = {−9}', 'S = {3}'], correta: 0, explicacao: 'A raiz quadrada real é sempre não negativa (' + r('x') + ' ≥ 0).' },
          { enunciado: 'Resolva <strong>' + r(v('x') + ' + 4') + ' = 3</strong>:', opcoes: ['x = 5', 'x = 13', 'x = −1', 'x = 9'], correta: 0, explicacao: 'x + 4 = 9 ⇒ x = 5.' },
          { enunciado: 'Por que é <strong>obrigatório verificar</strong> as raízes obtidas ao resolver uma equação irracional?', opcoes: ['Porque elevar ao quadrado pode introduzir raízes estranhas', 'Porque a raiz quadrada sempre tem 2 sinais', 'Apenas para conferir aritmética', 'Não é necessário verificar'], correta: 0, explicacao: 'Elevar ambos os membros ao quadrado pode gerar soluções que não satisfazem a equação original.' },
          { enunciado: 'Resolva <strong>' + r('2' + v('x') + ' − 1') + ' = 3</strong>:', opcoes: ['x = 5', 'x = 4', 'x = 2', 'x = 8'], correta: 0, explicacao: '2x − 1 = 9 ⇒ 2x = 10 ⇒ x = 5.' },
          { enunciado: 'Resolva <strong>' + r(v('x') + ' − 2') + ' = 0</strong>:', opcoes: ['x = 2', 'x = 0', 'x = 4', 'S = ∅'], correta: 0, explicacao: 'x − 2 = 0 ⇒ x = 2.' },
          { enunciado: 'Resolva <strong>' + r(v('x')) + ' + 2 = 6</strong>:', opcoes: ['x = 16', 'x = 4', 'x = 36', 'x = 64'], correta: 0, explicacao: r('x') + ' = 4 ⇒ x = 16.' },
          { enunciado: 'Resolva <strong>' + r('3' + v('x')) + ' = 6</strong>:', opcoes: ['x = 12', 'x = 2', 'x = 18', 'x = 36'], correta: 0, explicacao: '3x = 36 ⇒ x = 12.' },
          { enunciado: 'Resolva <strong>' + r(v('x') + ' + 1') + ' = 1</strong>:', opcoes: ['x = 0', 'x = 1', 'x = 2', 'S = ∅'], correta: 0, explicacao: 'x + 1 = 1 ⇒ x = 0 (confere: ' + r('1') + ' = 1).' }
        ],
        nivel2: [
          { enunciado: 'Resolva e verifique: <strong>' + r(v('x') + ' + 6') + ' = ' + v('x') + '</strong>:', opcoes: ['x = 3 (apenas; −2 é raiz estranha)', 'x = 3 e x = −2', 'x = −2 apenas', 'S = ∅'], correta: 0, explicacao: 'x<sup>2</sup> − x − 6 = 0 ⇒ x = 3 ou x = −2. Para x = −2, ' + r('4') + ' = 2 ≠ −2 (estranha!). Só x = 3 serve.' },
          { enunciado: 'Resolva e verifique: <strong>' + r('2' + v('x') + ' + 3') + ' = ' + v('x') + '</strong>:', opcoes: ['x = 3 (apenas)', 'x = 3 e x = −1', 'x = −1 apenas', 'x = 6'], correta: 0, explicacao: 'x<sup>2</sup> − 2x − 3 = 0 ⇒ 3 ou −1. Como x ≥ 0, apenas x = 3 satisfaz.' },
          { enunciado: 'Resolva e verifique: <strong>' + r(v('x') + ' + 2') + ' = ' + v('x') + ' − 4</strong>:', opcoes: ['x = 7 (apenas; 2 é estranha)', 'x = 7 e x = 2', 'x = 2 apenas', 'S = ∅'], correta: 0, explicacao: 'x + 2 = x<sup>2</sup> − 8x + 16 ⇒ x<sup>2</sup> − 9x + 14 = 0 ⇒ 7 ou 2. Para x = 2: 2 − 4 = −2 < 0 (estranha). Só x = 7.' },
          { enunciado: 'Resolva: <strong>' + r(v('x') + '<sup>2</sup> + 7') + ' = 4</strong>:', opcoes: ['x = −3 ou x = 3', 'Apenas x = 3', 'x = 9', 'S = ∅'], correta: 0, explicacao: 'x<sup>2</sup> + 7 = 16 ⇒ x<sup>2</sup> = 9 ⇒ x = ±3 (ambos conferem!).' },
          { enunciado: 'Resolva: <strong>' + r('4' + v('x') + ' − 3') + ' = ' + r(v('x') + ' + 9') + '</strong>:', opcoes: ['x = 4', 'x = 3', 'x = 6', 'x = 2'], correta: 0, explicacao: '4x − 3 = x + 9 ⇒ 3x = 12 ⇒ x = 4 (confere: ' + r('13') + ' = ' + r('13') + ').' },
          { enunciado: 'Resolva e verifique: <strong>' + v('x') + ' − ' + r(v('x')) + ' = 6</strong>:', opcoes: ['x = 9', 'x = 4 e x = 9', 'x = 4', 'x = 36'], correta: 0, explicacao: r('x') + ' = x − 6 ⇒ x<sup>2</sup> − 13x + 36 = 0 ⇒ 9 ou 4. Para x = 4: 4 − 2 = 2 ≠ 6. Só x = 9.' },
          { enunciado: 'Resolva: <strong>' + r('5' + v('x') + ' + 4') + ' = 7</strong>:', opcoes: ['x = 9', 'x = 10', 'x = 7', 'x = 5'], correta: 0, explicacao: '5x + 4 = 49 ⇒ 5x = 45 ⇒ x = 9.' },
          { enunciado: 'Resolva: <strong>' + r('10 − ' + v('x')) + ' = ' + v('x') + ' − 4</strong>:', opcoes: ['x = 6 (apenas)', 'x = 6 e x = 1', 'x = 1 apenas', 'S = ∅'], correta: 0, explicacao: '10 − x = x<sup>2</sup> − 8x + 16 ⇒ x<sup>2</sup> − 7x + 6 = 0 ⇒ 6 ou 1. Para x = 1: 1 − 4 = −3 (estranha). Só x = 6.' },
          { enunciado: 'Resolva: <strong>2' + r(v('x') + ' + 1') + ' = 10</strong>:', opcoes: ['x = 24', 'x = 4', 'x = 99', 'x = 26'], correta: 0, explicacao: r('x + 1') + ' = 5 ⇒ x + 1 = 25 ⇒ x = 24.' }
        ],
        nivel3: [
          { enunciado: 'Resolva: <strong>' + r(v('x') + ' + 7') + ' − ' + r(v('x')) + ' = 1</strong>:', opcoes: ['x = 9', 'x = 16', 'x = 4', 'x = 2'], correta: 0, explicacao: r('x + 7') + ' = 1 + ' + r('x') + ' ⇒ x + 7 = 1 + 2' + r('x') + ' + x ⇒ 2' + r('x') + ' = 6 ⇒ x = 9.' },
          { enunciado: 'Resolva: <strong>' + r(v('x') + ' + 5') + ' + ' + r(v('x')) + ' = 5</strong>:', opcoes: ['x = 4', 'x = 9', 'x = 1', 'x = 16'], correta: 0, explicacao: r('x + 5') + ' = 5 − ' + r('x') + ' ⇒ x + 5 = 25 − 10' + r('x') + ' + x ⇒ 10' + r('x') + ' = 20 ⇒ x = 4.' },
          { enunciado: 'Quantas soluções reais possui <strong>' + r(v('x') + ' + 1') + ' + 3 = 1</strong>?', opcoes: ['Nenhuma (S = ∅)', '1 solução (x = 3)', '2 soluções', '1 solução (x = 0)'], correta: 0, explicacao: r('x + 1') + ' = −2 é impossível em ℝ.' },
          { enunciado: 'Resolva: <strong>' + r('3' + v('x') + ' + 1') + ' = ' + v('x') + ' − 1</strong>:', opcoes: ['x = 5 (apenas; 0 é estranha)', 'x = 5 e x = 0', 'x = 0 apenas', 'x = 8'], correta: 0, explicacao: '3x + 1 = x<sup>2</sup> − 2x + 1 ⇒ x<sup>2</sup> − 5x = 0 ⇒ 0 ou 5. Para x = 0: 0 − 1 = −1 (estranha). Só x = 5.' },
          { enunciado: 'Resolva: <strong>' + r(v('x') + '<sup>2</sup> − 5' + v('x') + ' + 13') + ' = 3</strong>:', opcoes: ['x = 1 ou x = 4', 'x = 2 ou x = 3', 'Apenas x = 4', 'S = ∅'], correta: 0, explicacao: 'x<sup>2</sup> − 5x + 13 = 9 ⇒ x<sup>2</sup> − 5x + 4 = 0 ⇒ x = 1 ou x = 4 (ambos conferem).' },
          { enunciado: 'Resolva: <strong>' + r('2' + v('x') + ' − 3') + ' = ' + v('x') + ' − 3</strong>:', opcoes: ['x = 6 (apenas)', 'x = 6 e x = 2', 'x = 2 apenas', 'S = ∅'], correta: 0, explicacao: '2x − 3 = x<sup>2</sup> − 6x + 9 ⇒ x<sup>2</sup> − 8x + 12 = 0 ⇒ 6 ou 2. Para x = 2: 2 − 3 = −1 (estranha). Só x = 6.' },
          { enunciado: 'Resolva: <strong>' + r('6 + ' + r(v('x'))) + ' = 3</strong>:', opcoes: ['x = 9', 'x = 3', 'x = 81', 'x = 27'], correta: 0, explicacao: '6 + ' + r('x') + ' = 9 ⇒ ' + r('x') + ' = 3 ⇒ x = 9.' },
          { enunciado: 'A soma de um número positivo com o dobro de sua raiz quadrada é <strong>15</strong>. Qual é esse número?', opcoes: ['9', '4', '16', '25'], correta: 0, explicacao: 'x + 2' + r('x') + ' = 15 ⇒ t<sup>2</sup> + 2t − 15 = 0 ⇒ t = 3 ⇒ x = 9.' },
          { enunciado: 'Resolva: <strong>' + r(v('x') + ' + 12') + ' = ' + v('x') + '</strong>:', opcoes: ['x = 4', 'x = 4 e x = −3', 'x = −3', 'x = 6'], correta: 0, explicacao: 'x<sup>2</sup> − x − 12 = 0 ⇒ 4 ou −3. Como x ≥ 0, apenas x = 4.' }
        ]
      }
    },
    's2-painel-m3': {
      idAtividade: 'lab-mod-87-88-sistema-2grau',
      titulo: 'Desafio: Sistemas do 2º Grau (Pares Ordenados)',
      tituloTop5: 'Desafio Sistemas 2º Grau (Mód. 87–88)',
      banco: {
        nivel1: [
          { enunciado: 'Quais dois números têm <strong>soma 7</strong> e <strong>produto 12</strong>?', opcoes: ['3 e 4', '2 e 6', '1 e 12', '2 e 5'], correta: 0, explicacao: '3 + 4 = 7 e 3 · 4 = 12.' },
          { enunciado: 'Resolva o sistema <strong>x + y = 8</strong> e <strong>x · y = 15</strong>:', opcoes: ['(3, 5) e (5, 3)', '(2, 6) e (6, 2)', '(1, 7) e (7, 1)', 'Apenas (3, 5)'], correta: 0, explicacao: 'Como o sistema é simétrico em x e y, as soluções são (3, 5) e (5, 3).' },
          { enunciado: 'Qual método é o mais direto para resolver um sistema com uma equação do 1º grau e uma do 2º grau?', opcoes: ['Substituição (isolar uma variável na equação do 1º grau)', 'Apenas somar as equações', 'Dividir uma pela outra', 'Não existe método algébrico'], correta: 0, explicacao: 'Isolamos y (ou x) na equação linear e substituímos na equação do 2º grau.' },
          { enunciado: 'No sistema <strong>y = x<sup>2</sup></strong> e <strong>y = 9</strong>, quantas soluções reais existem?', opcoes: ['2 soluções: (−3, 9) e (3, 9)', '1 solução: (3, 9)', 'Nenhuma', '4 soluções'], correta: 0, explicacao: 'x<sup>2</sup> = 9 ⇒ x = ±3, gerando (−3, 9) e (3, 9).' },
          { enunciado: 'Resolva <strong>x + y = 6</strong> e <strong>x · y = 9</strong>:', opcoes: ['(3, 3)', '(2, 4) e (4, 2)', '(1, 5) e (5, 1)', 'S = ∅'], correta: 0, explicacao: 't<sup>2</sup> − 6t + 9 = 0 ⇒ (t − 3)<sup>2</sup> = 0 ⇒ (3, 3).' },
          { enunciado: 'Qual par ordenado satisfaz <strong>x − y = 2</strong> e <strong>x · y = 8</strong> (com x, y &gt; 0)?', opcoes: ['(4, 2)', '(2, 4)', '(8, 1)', '(5, 3)'], correta: 0, explicacao: '4 − 2 = 2 e 4 · 2 = 8.' },
          { enunciado: 'Graficamente, as soluções de um sistema com <strong>y = x<sup>2</sup></strong> (parábola) e <strong>y = x + 2</strong> (reta) correspondem a:', opcoes: ['Os pontos de interseção entre a parábola e a reta', 'Apenas o vértice da parábola', 'A soma dos coeficientes', 'As assíntotas'], correta: 0, explicacao: 'Cada par (x, y) que satisfaz ambas as equações é um ponto comum aos dois gráficos.' },
          { enunciado: 'Resolva <strong>y = x<sup>2</sup></strong> e <strong>y = 4x</strong>:', opcoes: ['(0, 0) e (4, 16)', '(0, 0) e (2, 8)', 'Apenas (4, 16)', '(−4, 16) e (4, 16)'], correta: 0, explicacao: 'x<sup>2</sup> = 4x ⇒ x(x − 4) = 0 ⇒ (0, 0) e (4, 16).' },
          { enunciado: 'Quais dois números positivos têm <strong>soma 10</strong> e <strong>produto 21</strong>?', opcoes: ['3 e 7', '4 e 6', '2 e 8', '5 e 5'], correta: 0, explicacao: '3 + 7 = 10 e 3 · 7 = 21.' }
        ],
        nivel2: [
          { enunciado: 'Resolva o sistema <strong>y = x<sup>2</sup></strong> e <strong>y = x + 2</strong>:', opcoes: ['(−1, 1) e (2, 4)', '(1, 1) e (2, 4)', '(−2, 4) e (1, 1)', '(0, 2) e (2, 4)'], correta: 0, explicacao: 'x<sup>2</sup> − x − 2 = 0 ⇒ x = −1 (y = 1) ou x = 2 (y = 4).' },
          { enunciado: 'Resolva <strong>x + y = 5</strong> e <strong>x<sup>2</sup> + y<sup>2</sup> = 13</strong>:', opcoes: ['(2, 3) e (3, 2)', '(1, 4) e (4, 1)', '(2, 3) apenas', '(−2, 7) e (7, −2)'], correta: 0, explicacao: '2<sup>2</sup> + 3<sup>2</sup> = 4 + 9 = 13 e 2 + 3 = 5.' },
          { enunciado: 'Resolva <strong>x − y = 3</strong> e <strong>x · y = 10</strong>:', opcoes: ['(5, 2) e (−2, −5)', 'Apenas (5, 2)', '(5, −2) e (2, −5)', '(2, 5) e (−5, −2)'], correta: 0, explicacao: '(y + 3)y = 10 ⇒ y<sup>2</sup> + 3y − 10 = 0 ⇒ y = 2 (x = 5) ou y = −5 (x = −2).' },
          { enunciado: 'Um retângulo tem perímetro <strong>20 m</strong> e área <strong>24 m<sup>2</sup></strong>. Quais são suas medidas?', opcoes: ['4 m e 6 m', '3 m e 8 m', '2 m e 12 m', '5 m e 5 m'], correta: 0, explicacao: 'x + y = 10 e xy = 24 ⇒ 4 m e 6 m.' },
          { enunciado: 'Resolva <strong>x + y = 4</strong> e <strong>x<sup>2</sup> − y<sup>2</sup> = 8</strong>:', opcoes: ['(3, 1)', '(1, 3)', '(4, 0)', '(2, 2)'], correta: 0, explicacao: '(x + y)(x − y) = 8 ⇒ 4(x − y) = 8 ⇒ x − y = 2. Com x + y = 4, temos x = 3 e y = 1.' },
          { enunciado: 'Resolva <strong>y = x<sup>2</sup> − 4</strong> e <strong>y = 0</strong>:', opcoes: ['(−2, 0) e (2, 0)', '(0, −4)', '(−4, 0) e (4, 0)', '(2, 0) apenas'], correta: 0, explicacao: 'x<sup>2</sup> − 4 = 0 ⇒ x = ±2 ⇒ (−2, 0) e (2, 0).' },
          { enunciado: 'Quantas soluções reais tem o sistema <strong>x + y = 4</strong> e <strong>x · y = 5</strong>?', opcoes: ['Nenhuma (Δ &lt; 0)', '2 soluções', '1 solução', '4 soluções'], correta: 0, explicacao: 't<sup>2</sup> − 4t + 5 = 0 ⇒ Δ = 16 − 20 = −4 < 0.' },
          { enunciado: 'Resolva <strong>y = x<sup>2</sup></strong> e <strong>y = 2x + 3</strong>:', opcoes: ['(−1, 1) e (3, 9)', '(1, 1) e (3, 9)', '(−3, 9) e (1, 1)', '(0, 3) e (2, 4)'], correta: 0, explicacao: 'x<sup>2</sup> − 2x − 3 = 0 ⇒ x = −1 (y = 1) ou x = 3 (y = 9).' },
          { enunciado: 'Dois números positivos diferem em <strong>4</strong> e a soma de seus quadrados é <strong>40</strong>. Quais são eles?', opcoes: ['2 e 6', '3 e 7', '1 e 5', '4 e 8'], correta: 0, explicacao: '6 − 2 = 4 e 2<sup>2</sup> + 6<sup>2</sup> = 4 + 36 = 40.' }
        ],
        nivel3: [
          { enunciado: 'Resolva <strong>x + y = 7</strong> e <strong>x<sup>2</sup> + y<sup>2</sup> = 25</strong>:', opcoes: ['(3, 4) e (4, 3)', '(2, 5) e (5, 2)', '(1, 6) e (6, 1)', '(3, 4) apenas'], correta: 0, explicacao: '2xy = 49 − 25 = 24 ⇒ xy = 12; com x + y = 7 ⇒ (3, 4) e (4, 3).' },
          { enunciado: 'Qual valor de <span class="m-var">k</span> faz a reta <strong>y = 2x + k</strong> ser <strong>tangente</strong> (1 único ponto comum) à parábola <strong>y = x<sup>2</sup></strong>?', opcoes: ['k = −1', 'k = 1', 'k = 0', 'k = −4'], correta: 0, explicacao: 'x<sup>2</sup> − 2x − k = 0 tem Δ = 4 + 4k = 0 ⇒ k = −1.' },
          { enunciado: 'Um triângulo retângulo tem hipotenusa <strong>10 cm</strong> e soma dos catetos <strong>14 cm</strong>. Quanto medem os catetos?', opcoes: ['6 cm e 8 cm', '5 cm e 9 cm', '4 cm e 10 cm', '7 cm e 7 cm'], correta: 0, explicacao: 'a + b = 14 e a<sup>2</sup> + b<sup>2</sup> = 100 ⇒ 6 e 8.' },
          { enunciado: 'Resolva <strong>2x + y = 7</strong> e <strong>x · y = 6</strong>:', opcoes: ['(2, 3) e (1,5 ; 4)', '(2, 3) e (3, 2)', 'Apenas (2, 3)', '(1, 6) e (3, 2)'], correta: 0, explicacao: 'x(7 − 2x) = 6 ⇒ 2x<sup>2</sup> − 7x + 6 = 0 ⇒ x = 2 (y = 3) ou x = 1,5 (y = 4).' },
          { enunciado: 'Resolva <strong>x<sup>2</sup> + y<sup>2</sup> = 20</strong> e <strong>y = 2x</strong>:', opcoes: ['(2, 4) e (−2, −4)', '(4, 2) e (−4, −2)', 'Apenas (2, 4)', '(2, −4) e (−2, 4)'], correta: 0, explicacao: 'x<sup>2</sup> + 4x<sup>2</sup> = 20 ⇒ 5x<sup>2</sup> = 20 ⇒ x = ±2 ⇒ (2, 4) e (−2, −4).' },
          { enunciado: 'A diagonal de um retângulo mede <strong>5 cm</strong> e sua área mede <strong>12 cm<sup>2</sup></strong>. Quais são seus lados?', opcoes: ['3 cm e 4 cm', '2 cm e 6 cm', '1 cm e 12 cm', '2,5 cm e 4,8 cm'], correta: 0, explicacao: 'x<sup>2</sup> + y<sup>2</sup> = 25 e xy = 12 ⇒ 3 e 4.' },
          { enunciado: 'Resolva <strong>x − y = 1</strong> e <strong>x<sup>2</sup> − y<sup>2</sup> = 9</strong>:', opcoes: ['(5, 4)', '(4, 3)', '(6, 5)', '(5, −4)'], correta: 0, explicacao: '(x − y)(x + y) = 9 ⇒ x + y = 9. Com x − y = 1 ⇒ x = 5 e y = 4.' },
          { enunciado: 'Quantos pontos de interseção existem entre <strong>x<sup>2</sup> + y<sup>2</sup> = 25</strong> e <strong>x · y = 12</strong>?', opcoes: ['4 pontos: (±3, ±4) e (±4, ±3) com sinais iguais', '2 pontos', '1 ponto', 'Nenhum'], correta: 0, explicacao: '(3,4), (4,3), (−3,−4) e (−4,−3) satisfazem ambas as equações.' },
          { enunciado: 'Resolva <strong>y = x<sup>2</sup> − 2x</strong> e <strong>y = x</strong>:', opcoes: ['(0, 0) e (3, 3)', '(0, 0) e (2, 2)', '(1, 1) e (3, 3)', '(0, 0) e (−3, −3)'], correta: 0, explicacao: 'x<sup>2</sup> − 3x = 0 ⇒ x = 0 (y = 0) ou x = 3 (y = 3).' }
        ]
      }
    }
  };

  function montarDesafiosG5() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      // Oculta filhos legados para preservar compatibilidade com scripts de simulação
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

  document.addEventListener('DOMContentLoaded', montarDesafiosG5);
  window.CMAT_DESAFIOS_L5_G5 = CONFIGS;
})();
