/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Separador de Termos Semelhantes
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 23 e 24 (Polinômios)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var CASOS = [
    {
      expr: '3x² + 5x − 2 + x² − 2x + 7',
      grupos: [
        { cor: '#2563eb', lit: 'x²', termos: ['+3x²', '+1x²'], res: '4x²' },
        { cor: '#7c3aed', lit: 'x', termos: ['+5x', '−2x'], res: '+3x' },
        { cor: '#16a34a', lit: 'const.', termos: ['−2', '+7'], res: '+5' }
      ],
      final: '4x² + 3x + 5',
      grau: '2º grau (trinômio)'
    },
    {
      expr: '4a²b − 3ab + 2a²b + 5ab − a²b',
      grupos: [
        { cor: '#2563eb', lit: 'a²b', termos: ['+4a²b', '+2a²b', '−1a²b'], res: '5a²b' },
        { cor: '#7c3aed', lit: 'ab', termos: ['−3ab', '+5ab'], res: '+2ab' }
      ],
      final: '5a²b + 2ab',
      grau: '3º grau (binômio — pois 2+1 = 3)'
    },
    {
      expr: '2x³ − 4x² + 6x − 2x³ + 9x² − 6x',
      grupos: [
        { cor: '#2563eb', lit: 'x³', termos: ['+2x³', '−2x³'], res: '0 (cancela!)' },
        { cor: '#7c3aed', lit: 'x²', termos: ['−4x²', '+9x²'], res: '5x²' },
        { cor: '#16a34a', lit: 'x', termos: ['+6x', '−6x'], res: '0 (cancela!)' }
      ],
      final: '5x²',
      grau: '2º grau (monômio após simplificação)'
    }
  ];

  var BANCO = {
    nivel1: [
      {
        enunciado: 'No monômio <strong>−7x²y³</strong>, qual é o coeficiente numérico e qual é o grau?',
        opcoes: ['Coeficiente −7 e grau 5', 'Coeficiente 7 e grau 3', 'Coeficiente −7 e grau 6', 'Coeficiente −7 e grau 2'],
        correta: 0,
        explicacao: 'O coeficiente é −7 e o grau é a soma dos expoentes da parte literal: 2 + 3 = 5.'
      },
      {
        enunciado: 'Qual monômio é <strong>semelhante</strong> a <strong>4x²y</strong>?',
        opcoes: ['−9x²y', '4xy²', '4x²', '9xy'],
        correta: 0,
        explicacao: 'Monômios semelhantes possuem exatamente a mesma parte literal (x²y).'
      },
      {
        enunciado: 'Reduzindo os termos semelhantes de <strong>5x + 3y − 2x + y</strong>, obtemos:',
        opcoes: ['3x + 4y', '7x + 4y', '3x + 3y', '7xy'],
        correta: 0,
        explicacao: '(5x − 2x) + (3y + y) = 3x + 4y.'
      },
      {
        enunciado: 'Um polinômio reduzido com exatamente <strong>três termos</strong> é chamado de:',
        opcoes: ['Trinômio', 'Binômio', 'Monômio', 'Polígono'],
        correta: 0,
        explicacao: '1 termo = monômio, 2 termos = binômio, 3 termos = trinômio.'
      },
      {
        enunciado: 'Qual é o coeficiente numérico do monômio <strong>−x³y</strong>?',
        opcoes: ['0', '1', '−1', '3'],
        correta: 2,
        explicacao: 'O sinal negativo sem algarismo explícito indica coeficiente numérico igual a −1.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é o grau do polinômio <strong>2x³y − 5x²y⁴ + 7xy</strong>?',
        opcoes: ['6º grau', '4º grau', '3º grau', '12º grau'],
        correta: 0,
        explicacao: 'Os graus dos termos são 4, 6 e 2; o grau do polinômio é o maior deles: 6º grau.'
      },
      {
        enunciado: 'Simplificando <strong>3a² − 5a + 2 + 4a² + 5a − 9</strong>, encontramos:',
        opcoes: ['7a² − 7', '7a² + 10a − 7', '7a⁴ − 7', 'a² − 7'],
        correta: 0,
        explicacao: '(3+4)a² + (−5+5)a + (2−9) = 7a² − 7.'
      },
      {
        enunciado: 'Qual é o grau do polinômio <strong>4x³ − 2x² − 4x³ + 5x</strong> após simplificar?',
        opcoes: ['2º grau', '3º grau', '1º grau', '5º grau'],
        correta: 0,
        explicacao: '4x³ e −4x³ se cancelam, restando −2x² + 5x (2º grau).'
      },
      {
        enunciado: 'O valor numérico do polinômio <strong>x² − 3x + 4</strong> para <strong>x = −2</strong> é:',
        opcoes: ['14', '2', '−6', '6'],
        correta: 0,
        explicacao: '(−2)² − 3(−2) + 4 = 4 + 6 + 4 = 14.'
      },
      {
        enunciado: 'Reduzindo os termos semelhantes de <strong>6x² − 4x + 3 − 2x² + 7x − 8</strong>, obtemos:',
        opcoes: ['4x² + 3x − 5', '4x² − 11x − 5', '8x² + 3x − 5', '4x² + 3x + 5'],
        correta: 0,
        explicacao: '(6 − 2)x² + (−4 + 7)x + (3 − 8) = 4x² + 3x − 5.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Para que os monômios <strong>5xᵃy³</strong> e <strong>−2x⁴yᵇ</strong> sejam semelhantes, devemos ter <strong>a + b</strong> igual a:',
        opcoes: ['7', '12', '1', '5'],
        correta: 0,
        explicacao: 'Precisam ter expoentes iguais: a = 4 e b = 3 ⇒ a + b = 7.'
      },
      {
        enunciado: 'Qual é o grau do monômio <strong>−8</strong> (constante não nula)?',
        opcoes: ['Grau 0', 'Grau 1', 'Grau −8', 'Grau 8'],
        correta: 0,
        explicacao: 'Constantes não nulas podem ser escritas como −8·x⁰, portanto têm grau 0.'
      },
      {
        enunciado: 'Um retângulo tem comprimento <strong>3x + 5</strong> e largura <strong>2x − 1</strong>. Qual polinômio representa o seu <strong>perímetro</strong>?',
        opcoes: ['5x + 4', '10x + 8', '10x + 4', '6x² + 7x − 5'],
        correta: 1,
        explicacao: 'P = 2 · [(3x + 5) + (2x − 1)] = 2 · (5x + 4) = 10x + 8.'
      },
      {
        enunciado: 'Dado o polinômio <strong>P(x) = 2x² − x + k</strong>, sabe-se que <strong>P(3) = 20</strong>. Qual é o valor de <strong>k</strong>?',
        opcoes: ['3', '4', '5', '7'],
        correta: 2,
        explicacao: '2 · 3² − 3 + k = 20 ⇒ 18 − 3 + k = 20 ⇒ 15 + k = 20 ⇒ k = 5.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-poli');
    if (!svg) return;
    iniciado = true;

    var idx = 0;
    var elFinal = document.getElementById('poli-final');
    var elGrau = document.getElementById('poli-grau');
    var camada = document.getElementById('camada-poli-dinamica');

    function desenhar() {
      var c = CASOS[idx];
      elFinal.innerHTML = '<strong>Forma reduzida:</strong> <span style="color:#16a34a;">' + c.final + '</span>';
      elGrau.innerHTML = '<strong>Classificação e grau:</strong> ' + c.grau;

      var h = '';
      h += '<rect x="18" y="16" width="404" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">EXPRESSÃO ORIGINAL</text>';
      h += '<text x="220" y="66" text-anchor="middle" font-size="15.5" font-weight="800" fill="#0f172a">' + c.expr + '</text>';

      var y0 = 96;
      c.grupos.forEach(function (g, i) {
        var y = y0 + i * 44;
        h += '<rect x="34" y="' + (y - 16) + '" width="372" height="34" rx="8" fill="#ffffff" stroke="' + g.cor + '" stroke-width="1.8"/>';
        h += '<text x="48" y="' + (y + 5) + '" font-size="12" font-weight="800" fill="' + g.cor + '">Família ' + g.lit + ':</text>';
        h += '<text x="148" y="' + (y + 5) + '" font-size="12.5" font-weight="700" fill="#334155">' + g.termos.join('  ') + '</text>';
        h += '<text x="392" y="' + (y + 5) + '" text-anchor="end" font-size="13" font-weight="800" fill="' + g.cor + '">= ' + g.res + '</text>';
      });

      h += '<rect x="74" y="232" width="292" height="38" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="256" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d">Reduzido: ' + c.final + '</text>';

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-poli-caso').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-poli-caso').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        idx = parseInt(btn.getAttribute('data-idx'), 10);
        desenhar();
      });
    });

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
            idAtividade: 'lab-8ef-l02-mod-23-24',
            titulo: 'Desafio: Polinômios e Grau',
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
