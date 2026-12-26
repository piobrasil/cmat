/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Somador Algébrico em Colunas
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 25 e 26 (Adição de polinômios)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function fmtTermo(coef, lit, primeiro) {
    if (coef === 0) return '';
    var sinal = coef > 0 ? (primeiro ? '' : ' + ') : (primeiro ? '−' : ' − ');
    var abs = Math.abs(coef);
    var num = (abs === 1 && lit) ? '' : String(abs);
    return sinal + num + lit;
  }

  function fmtPoli(a, b, c) {
    var partes = [];
    var t1 = fmtTermo(a, 'x²', true);
    if (t1) partes.push(t1);
    var t2 = fmtTermo(b, 'x', partes.length === 0);
    if (t2) partes.push(t2);
    var t3 = fmtTermo(c, '', partes.length === 0);
    if (t3) partes.push(t3);
    return partes.length ? partes.join('') : '0';
  }

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Calcule a soma <strong>(3x + 5) + (2x − 1)</strong>:',
        opcoes: ['5x + 4', '5x + 6', '6x + 4', '5x² + 4'],
        correta: 0,
        explicacao: '(3+2)x + (5−1) = 5x + 4.'
      },
      {
        enunciado: 'Qual é o resultado de <strong>(x² + 4x) + (2x² − x)</strong>?',
        opcoes: ['3x² + 3x', '3x⁴ + 3x', '2x² + 5x', '3x² + 5x'],
        correta: 0,
        explicacao: '(1+2)x² + (4−1)x = 3x² + 3x.'
      },
      {
        enunciado: 'Na adição de polinômios, somamos apenas os coeficientes de termos que possuem:',
        opcoes: ['A mesma parte literal', 'O mesmo sinal', 'O mesmo coeficiente', 'Expoentes diferentes'],
        correta: 0,
        explicacao: 'Só podemos somar ou subtrair termos semelhantes (mesma parte literal).'
      },
      {
        enunciado: 'Um triângulo tem lados <strong>2x</strong>, <strong>3x + 1</strong> e <strong>x + 5</strong>. Qual é o seu perímetro?',
        opcoes: ['6x + 6', '5x + 6', '6x³ + 6', '6x + 5'],
        correta: 0,
        explicacao: '2x + (3x + 1) + (x + 5) = 6x + 6.'
      },
      {
        enunciado: 'Calcule a soma <strong>(4a + 2b) + (a − 5b)</strong>:',
        opcoes: ['5a + 7b', '5a − 3b', '4a − 3b', '3a − 3b'],
        correta: 1,
        explicacao: '(4 + 1)a + (2 − 5)b = 5a − 3b.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Se <strong>P(x) = 4x² − 3x + 2</strong> e <strong>Q(x) = −x² + 5x − 7</strong>, quanto vale <strong>P(x) + Q(x)</strong>?',
        opcoes: ['3x² + 2x − 5', '5x² + 2x − 5', '3x² − 8x − 5', '3x² + 2x + 9'],
        correta: 0,
        explicacao: '(4−1)x² + (−3+5)x + (2−7) = 3x² + 2x − 5.'
      },
      {
        enunciado: 'Calcule <strong>(2a + 3b − c) + (a − 3b + 4c)</strong>:',
        opcoes: ['3a + 3c', '3a + 6b + 3c', '3a − 3c', '2a + 3c'],
        correta: 0,
        explicacao: '3b e −3b se cancelam, sobrando 3a + 3c.'
      },
      {
        enunciado: 'Um retângulo tem lados <strong>3x + 2</strong> e <strong>x + 4</strong>. Qual é o seu perímetro?',
        opcoes: ['8x + 12', '4x + 6', '3x² + 8', '6x + 12'],
        correta: 0,
        explicacao: 'P = 2(3x + 2) + 2(x + 4) = 6x + 4 + 2x + 8 = 8x + 12.'
      },
      {
        enunciado: 'Somando <strong>(5x² − 4)</strong> com <strong>(−5x² + 2x + 4)</strong>, obtemos:',
        opcoes: ['2x', '10x² + 2x', '2x + 8', '0'],
        correta: 0,
        explicacao: '5x²−5x² = 0 e −4+4 = 0, restando apenas 2x.'
      },
      {
        enunciado: 'Qual é o resultado de <strong>(2x² − x + 6) + (x² + 4x − 2) + (−3x² − 3x + 1)</strong>?',
        opcoes: ['x² + 5', '3x + 5', '5', '−5'],
        correta: 2,
        explicacao: 'Em x²: 2 + 1 − 3 = 0. Em x: −1 + 4 − 3 = 0. Independente: 6 − 2 + 1 = 5.'
      }
    ],
    nivel3: [
      {
        enunciado: 'A soma de dois polinômios de <strong>2º grau</strong> pode resultar em um polinômio de <strong>1º grau</strong>?',
        opcoes: ['Sim, se os termos em x² forem opostos', 'Não, o grau sempre dobra', 'Não, sempre permanece 2º grau', 'Apenas se ambos forem negativos'],
        correta: 0,
        explicacao: 'Ex.: (3x² + 2x) + (−3x² + 5) = 2x + 5 (1º grau).'
      },
      {
        enunciado: 'Se <strong>A + (2x² − 3x + 1) = 5x² + x − 4</strong>, qual é o polinômio <strong>A</strong>?',
        opcoes: ['3x² + 4x − 5', '7x² − 2x − 3', '3x² − 2x − 5', '3x² + 4x + 5'],
        correta: 0,
        explicacao: 'A = (5−2)x² + (1−(−3))x + (−4−1) = 3x² + 4x − 5.'
      },
      {
        enunciado: 'Se <strong>P(x) = 3x² − 2x + 4</strong>, <strong>Q(x) = −x² + 5x − 6</strong> e <strong>R(x) = 2x² − 3x + 2</strong>, quanto vale <strong>P(x) + Q(x) + R(x)</strong>?',
        opcoes: ['4x² + 2x', '4x²', '4x² − 4', '6x²'],
        correta: 1,
        explicacao: 'Em x²: 3 − 1 + 2 = 4. Em x: −2 + 5 − 3 = 0. Termo independente: 4 − 6 + 2 = 0. Total: 4x².'
      },
      {
        enunciado: 'Sabe-se que <strong>A + B = 7x² − 4x + 9</strong> e <strong>A = 2x² + x − 3</strong>. Qual é o polinômio <strong>B</strong>?',
        opcoes: ['5x² − 3x + 6', '9x² − 3x + 6', '5x² − 5x + 12', '5x² − 5x + 6'],
        correta: 2,
        explicacao: 'B = (7 − 2)x² + (−4 − 1)x + (9 − (−3)) = 5x² − 5x + 12.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-add');
    if (!svg) return;
    iniciado = true;

    var ids = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'];
    var els = {};
    ids.forEach(function (k) { els[k] = document.getElementById('rng-add-' + k); });
    var elSoma = document.getElementById('add-resultado');
    var camada = document.getElementById('camada-add-dinamica');

    function desenhar() {
      var v = {};
      ids.forEach(function (k) { v[k] = parseInt(els[k].value, 10); });
      var sa = v.a1 + v.a2, sb = v.b1 + v.b2, sc = v.c1 + v.c2;

      var pStr = fmtPoli(v.a1, v.b1, v.c1);
      var qStr = fmtPoli(v.a2, v.b2, v.c2);
      var rStr = fmtPoli(sa, sb, sc);

      elSoma.innerHTML = '<strong>P(x) + Q(x) =</strong> <span style="color:#16a34a;">' + rStr + '</span>';

      var h = '';
      h += '<rect x="18" y="16" width="404" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="135" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">COLUNA x²</text>';
      h += '<text x="235" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">COLUNA x</text>';
      h += '<text x="335" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#16a34a">INDEP.</text>';

      // Linha P(x)
      h += '<text x="50" y="92" font-size="13" font-weight="800" fill="#334155">P(x)</text>';
      h += '<text x="135" y="92" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">' + (v.a1 >= 0 ? '+' : '−') + Math.abs(v.a1) + 'x²</text>';
      h += '<text x="235" y="92" text-anchor="middle" font-size="18" font-weight="800" fill="#6d28d9">' + (v.b1 >= 0 ? '+' : '−') + Math.abs(v.b1) + 'x</text>';
      h += '<text x="335" y="92" text-anchor="middle" font-size="18" font-weight="800" fill="#15803d">' + (v.c1 >= 0 ? '+' : '−') + Math.abs(v.c1) + '</text>';

      // Linha Q(x)
      h += '<text x="36" y="140" font-size="16" font-weight="800" fill="#16a34a">+</text>';
      h += '<text x="52" y="140" font-size="13" font-weight="800" fill="#334155">Q(x)</text>';
      h += '<text x="135" y="140" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">' + (v.a2 >= 0 ? '+' : '−') + Math.abs(v.a2) + 'x²</text>';
      h += '<text x="235" y="140" text-anchor="middle" font-size="18" font-weight="800" fill="#6d28d9">' + (v.b2 >= 0 ? '+' : '−') + Math.abs(v.b2) + 'x</text>';
      h += '<text x="335" y="140" text-anchor="middle" font-size="18" font-weight="800" fill="#15803d">' + (v.c2 >= 0 ? '+' : '−') + Math.abs(v.c2) + '</text>';

      h += '<line x1="42" y1="162" x2="394" y2="162" stroke="#0f172a" stroke-width="2.4"/>';

      // Resultado
      h += '<text x="135" y="196" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">' + (sa >= 0 ? '+' : '−') + Math.abs(sa) + 'x²</text>';
      h += '<text x="235" y="196" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">' + (sb >= 0 ? '+' : '−') + Math.abs(sb) + 'x</text>';
      h += '<text x="335" y="196" text-anchor="middle" font-size="20" font-weight="800" fill="#0f172a">' + (sc >= 0 ? '+' : '−') + Math.abs(sc) + '</text>';

      h += '<rect x="52" y="222" width="336" height="42" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="248" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d">P + Q = ' + rStr + '</text>';

      camada.innerHTML = h;
    }

    ids.forEach(function (k) { els[k].addEventListener('input', desenhar); });

    var btnsModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l02-mod-25-26',
            titulo: 'Desafio: Adição de Polinômios',
            banco: BANCO
          });
        }
      });
    });

    desenhar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
