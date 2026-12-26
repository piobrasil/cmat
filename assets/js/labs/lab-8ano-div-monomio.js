/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Fatiador de Polinômio por Monômio
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 33 e 34
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var CASOS = [
    {
      num: '6x³ − 9x² + 12x',
      den: '3x',
      fatias: ['6x³ ÷ 3x = 2x²', '−9x² ÷ 3x = −3x', '+12x ÷ 3x = +4'],
      res: '2x² − 3x + 4'
    },
    {
      num: '8a⁴ − 4a³ + 16a²',
      den: '4a²',
      fatias: ['8a⁴ ÷ 4a² = 2a²', '−4a³ ÷ 4a² = −a', '+16a² ÷ 4a² = +4'],
      res: '2a² − a + 4'
    },
    {
      num: '10x²y − 15xy² + 5xy',
      den: '−5xy',
      fatias: ['10x²y ÷ (−5xy) = −2x', '−15xy² ÷ (−5xy) = +3y', '+5xy ÷ (−5xy) = −1'],
      res: '−2x + 3y − 1'
    }
  ];

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Calcule a divisão de monômios <strong>(12x⁵) ÷ (3x²)</strong>:',
        opcoes: ['4x³', '4x⁷', '9x³', '4x¹⁰'],
        correta: 0,
        explicacao: 'Dividimos os coeficientes (12÷3 = 4) e subtraímos os expoentes (5−2 = 3): 4x³.'
      },
      {
        enunciado: 'Qual é o quociente de <strong>(8x² + 4x) ÷ (2x)</strong>?',
        opcoes: ['4x + 2', '4x + 4', '6x + 2', '4x² + 2'],
        correta: 0,
        explicacao: '8x²÷2x = 4x e 4x÷2x = 2 ⇒ 4x + 2.'
      },
      {
        enunciado: 'Quanto vale <strong>(−15a⁴) ÷ (5a⁴)</strong> para a ≠ 0?',
        opcoes: ['−3', '−3a', '3', '−10'],
        correta: 0,
        explicacao: 'a⁴ ÷ a⁴ = a⁰ = 1; logo −15 ÷ 5 = −3.'
      },
      {
        enunciado: 'Na divisão de polinômio por monômio não nulo, dividimos:',
        opcoes: ['Cada termo do polinômio pelo monômio', 'Apenas o primeiro termo', 'Apenas os coeficientes sem mexer nas letras', 'Somando os expoentes'],
        correta: 0,
        explicacao: 'Aplicamos a distributiva da divisão sobre cada parcela do numerador.'
      },
      {
        enunciado: 'Calcule a divisão de monômios <strong>(−24x⁶) ÷ (−6x²)</strong> (x ≠ 0):',
        opcoes: ['−4x⁴', '4x⁴', '4x³', '4x⁸'],
        correta: 1,
        explicacao: '(−24) ÷ (−6) = +4 e x⁶ ÷ x² = x⁶⁻² = x⁴ ⇒ 4x⁴.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Calcule <strong>(9x³ − 6x² + 3x) ÷ (3x)</strong>:',
        opcoes: ['3x² − 2x + 1', '3x² − 2x', '3x² − 6x + 1', '6x² − 3x + 1'],
        correta: 0,
        explicacao: 'Atenção ao último termo: 3x ÷ 3x = +1 (não desaparece!).'
      },
      {
        enunciado: 'Um retângulo tem área <strong>10x² + 15xy</strong> e altura <strong>5x</strong>. Quanto mede sua base?',
        opcoes: ['2x + 3y', '5x + 10y', '2x² + 3y', '2x + 15y'],
        correta: 0,
        explicacao: 'Base = Área ÷ altura = (10x² + 15xy) ÷ 5x = 2x + 3y.'
      },
      {
        enunciado: 'Qual é o resultado de <strong>(−12m³ + 8m²) ÷ (−4m²)</strong>?',
        opcoes: ['3m − 2', '−3m + 2', '3m + 2', '−3m − 2'],
        correta: 0,
        explicacao: '(−12m³)÷(−4m²) = +3m e (+8m²)÷(−4m²) = −2.'
      },
      {
        enunciado: 'Calcule <strong>(14x³y² − 7x²y³) ÷ (7x²y²)</strong>:',
        opcoes: ['2x − y', '2xy − 1', '7x − y', '2x − 7y'],
        correta: 0,
        explicacao: '14x³y²÷7x²y² = 2x e −7x²y³÷7x²y² = −y.'
      },
      {
        enunciado: 'Qual é o quociente de <strong>(16a³b² − 8a²b³ + 4a²b²) ÷ (4a²b²)</strong> (a, b ≠ 0)?',
        opcoes: ['4a − 2b', '4a + 2b + 1', '4a − 2b + 1', '4a² − 2b² + 1'],
        correta: 2,
        explicacao: '16a³b² ÷ 4a²b² = 4a, −8a²b³ ÷ 4a²b² = −2b e 4a²b² ÷ 4a²b² = +1 ⇒ 4a − 2b + 1.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Um bloco retangular tem volume <strong>6x³ + 12x²</strong> e área da base <strong>3x²</strong>. Qual é sua altura?',
        opcoes: ['2x + 4', '2x + 12', '3x + 4', '2x² + 4'],
        correta: 0,
        explicacao: 'Altura = Volume ÷ Área da base = (6x³ + 12x²) ÷ 3x² = 2x + 4.'
      },
      {
        enunciado: 'Se <strong>P(x) ÷ (2x) = 3x² − x + 5</strong>, então o polinômio <strong>P(x)</strong> é:',
        opcoes: ['6x³ − 2x² + 10x', '6x³ − x + 5', '3x³ − 2x² + 10x', '6x² − 2x + 10'],
        correta: 0,
        explicacao: 'P(x) = 2x · (3x² − x + 5) = 6x³ − 2x² + 10x.'
      },
      {
        enunciado: 'Determine o valor numérico de <strong>(15x⁴ − 10x³ + 5x²) ÷ (5x²)</strong> para <strong>x = 3</strong>:',
        opcoes: ['21', '28', '16', '22'],
        correta: 3,
        explicacao: 'Dividindo termo a termo: 3x² − 2x + 1. Para x = 3: 3 · 3² − 2 · 3 + 1 = 27 − 6 + 1 = 22.'
      },
      {
        enunciado: 'Se a divisão <strong>(18x⁵y³ − 12x⁴y²) ÷ M</strong> resulta em <strong>3x³y − 2x²</strong>, qual é o monômio <strong>M</strong>?',
        opcoes: ['6x²y', '6x²y²', '3x²y²', '6xy²'],
        correta: 1,
        explicacao: 'M = (18x⁵y³) ÷ (3x³y) = 6x²y². Conferindo: (−12x⁴y²) ÷ (6x²y²) = −2x².'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dmon');
    if (!svg) return;
    iniciado = true;

    var idx = 0;
    var elRes = document.getElementById('dm-res');
    var camada = document.getElementById('camada-dm-dinamica');

    function desenhar() {
      var c = CASOS[idx];
      elRes.innerHTML = '<strong>Quociente final:</strong> <span style="color:#16a34a;">' + c.res + '</span>';

      var h = '';
      h += '<rect x="18" y="16" width="404" height="266" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">FATIANDO TERMO A TERMO</text>';
      h += '<text x="220" y="68" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">(' + c.num + ')  ÷  (' + c.den + ')</text>';

      c.fatias.forEach(function (f, i) {
        var y = 104 + i * 40;
        h += '<rect x="44" y="' + (y - 17) + '" width="352" height="30" rx="7" fill="#ffffff" stroke="#3b82f6" stroke-width="1.6"/>';
        h += '<text x="220" y="' + (y + 3) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">' + f + '</text>';
      });

      h += '<rect x="64" y="224" width="312" height="40" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="249" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d">Quociente = ' + c.res + '</text>';

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-dm-caso').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-dm-caso').forEach(function (b) { b.classList.remove('ativo'); });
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
            idAtividade: 'lab-8ef-l02-mod-33-34',
            titulo: 'Desafio: Polinômio ÷ Monômio',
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
