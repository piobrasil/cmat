/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Retângulo Distributivo (Monômio × Polinômio)
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 29 e 30
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Qual é o produto <strong>3x · (2x + 5)</strong>?',
        opcoes: ['6x² + 15x', '6x + 15', '5x² + 8x', '6x² + 5'],
        correta: 0,
        explicacao: '3x · 2x = 6x² e 3x · 5 = 15x ⇒ 6x² + 15x.'
      },
      {
        enunciado: 'Ao multiplicar potências de mesma base <strong>x² · x³</strong>, obtemos:',
        opcoes: ['x⁵', 'x⁶', '2x⁵', 'x'],
        correta: 0,
        explicacao: 'Conserva-se a base e somam-se os expoentes: 2 + 3 = 5.'
      },
      {
        enunciado: 'Calcule <strong>−2a · (a − 4)</strong>:',
        opcoes: ['−2a² + 8a', '−2a² − 8a', '2a² + 8a', '−2a² − 4'],
        correta: 0,
        explicacao: '(−2a)(a) = −2a² e (−2a)(−4) = +8a.'
      },
      {
        enunciado: 'Qual propriedade algébrica fundamenta a multiplicação de monômio por polinômio?',
        opcoes: ['Distributiva', 'Elemento neutro', 'Cancelamento', 'Associativa da adição'],
        correta: 0,
        explicacao: 'Multiplicamos o monômio por cada termo do polinômio (propriedade distributiva).'
      },
      {
        enunciado: 'Calcule o produto <strong>5x · (x − 3)</strong>:',
        opcoes: ['5x² − 3', '5x² − 15x', '5x − 15', '5x² + 15x'],
        correta: 1,
        explicacao: '5x · x = 5x² e 5x · (−3) = −15x ⇒ 5x² − 15x.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Calcule <strong>4x² · (x² − 3x + 2)</strong>:',
        opcoes: ['4x⁴ − 12x³ + 8x²', '4x⁴ − 12x² + 8x', '4x² − 12x + 8', '4x⁴ + 12x³ + 8x²'],
        correta: 0,
        explicacao: '4x²·x² = 4x⁴, 4x²·(−3x) = −12x³, 4x²·2 = +8x².'
      },
      {
        enunciado: 'Um retângulo tem altura <strong>2x</strong> e base <strong>3x + 4y</strong>. Sua área é:',
        opcoes: ['6x² + 8xy', '5x + 6xy', '6x² + 4y', '6x + 8y'],
        correta: 0,
        explicacao: 'A = 2x(3x + 4y) = 6x² + 8xy.'
      },
      {
        enunciado: 'Reduza a expressão <strong>x(x + 3) + 2x(x − 1)</strong>:',
        opcoes: ['3x² + x', '3x² + 2x', '2x² + x', '3x² + 5x'],
        correta: 0,
        explicacao: '(x² + 3x) + (2x² − 2x) = 3x² + x.'
      },
      {
        enunciado: 'Qual é o produto <strong>−3xy · (2x − y)</strong>?',
        opcoes: ['−6x²y + 3xy²', '−6xy + 3xy', '−6x²y − 3xy²', '6x²y − 3xy²'],
        correta: 0,
        explicacao: '(−3xy)(2x) = −6x²y e (−3xy)(−y) = +3xy².'
      },
      {
        enunciado: 'Calcule <strong>−2a²b · (3a − 4b + 1)</strong>:',
        opcoes: ['−6a³b − 8a²b² − 2a²b', '−6a³b + 8a²b² + 2a²b', '−6a³b + 8a²b² − 2a²b', '6a³b − 8a²b² − 2a²b'],
        correta: 2,
        explicacao: '(−2a²b)(3a) = −6a³b, (−2a²b)(−4b) = +8a²b² e (−2a²b)(1) = −2a²b.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Simplifique <strong>3x(x − 2) − x(3x − 5)</strong>:',
        opcoes: ['−x', '−11x', '6x² − x', '+x'],
        correta: 0,
        explicacao: '(3x² − 6x) − (3x² − 5x) = 3x² − 6x − 3x² + 5x = −x.'
      },
      {
        enunciado: 'Se o monômio <strong>M</strong> satisfaz <strong>M · (x + 2) = 5x³ + 10x²</strong>, qual é <strong>M</strong>?',
        opcoes: ['5x²', '5x', '5x³', '10x²'],
        correta: 0,
        explicacao: '5x² · x = 5x³ e 5x² · 2 = 10x².'
      },
      {
        enunciado: 'Reduza e calcule o valor numérico de <strong>2x(x + 4) − x(2x − 3)</strong> para <strong>x = −2</strong>:',
        opcoes: ['−10', '22', '−22', '10'],
        correta: 2,
        explicacao: '(2x² + 8x) − (2x² − 3x) = 11x. Substituindo x = −2: 11 · (−2) = −22.'
      },
      {
        enunciado: 'O volume de um bloco retangular com largura <strong>2x</strong>, comprimento <strong>3x</strong> e altura <strong>(x + 5)</strong> é:',
        opcoes: ['6x³ + 5', '5x³ + 30x²', '6x² + 30x', '6x³ + 30x²'],
        correta: 3,
        explicacao: 'V = 2x · 3x · (x + 5) = 6x²(x + 5) = 6x³ + 30x².'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-mmon');
    if (!svg) return;
    iniciado = true;

    var rngK = document.getElementById('rng-mm-k');
    var rngA = document.getElementById('rng-mm-a');
    var rngB = document.getElementById('rng-mm-b');
    var valK = document.getElementById('val-mm-k');
    var valA = document.getElementById('val-mm-a');
    var valB = document.getElementById('val-mm-b');
    var elRes = document.getElementById('mm-res');
    var camada = document.getElementById('camada-mm-dinamica');

    function desenhar() {
      var k = parseInt(rngK.value, 10);
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      valK.textContent = k + 'x';
      valA.textContent = a + 'x';
      valB.textContent = (b >= 0 ? '+' : '−') + Math.abs(b);

      var t1 = k * a;
      var t2 = k * b;
      var resStr = t1 + 'x² ' + (t2 >= 0 ? '+ ' : '− ') + Math.abs(t2) + 'x';
      elRes.innerHTML = '<strong>' + k + 'x · (' + a + 'x ' + (b >= 0 ? '+ ' : '− ') + Math.abs(b) + ') =</strong> <span style="color:#16a34a;">' + resStr + '</span>';

      var h = '';
      h += '<rect x="18" y="18" width="404" height="256" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">INTERPRETAÇÃO POR ÁREAS (DISTRIBUTIVA)</text>';

      // Retângulo dividido em 2 blocos
      h += '<rect x="90" y="84" width="160" height="106" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<rect x="250" y="84" width="136" height="106" fill="' + (t2 >= 0 ? '#ede9fe' : '#fee2e2') + '" stroke="' + (t2 >= 0 ? '#7c3aed' : '#dc2626') + '" stroke-width="2.4"/>';

      h += '<text x="76" y="142" text-anchor="end" font-size="16" font-weight="800" fill="#0f172a">' + k + 'x</text>';
      h += '<text x="170" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">' + a + 'x</text>';
      h += '<text x="318" y="74" text-anchor="middle" font-size="14" font-weight="800" fill="' + (t2 >= 0 ? '#6d28d9' : '#b91c1c') + '">' + (b >= 0 ? '+' : '−') + Math.abs(b) + '</text>';

      h += '<text x="170" y="142" text-anchor="middle" font-size="19" font-weight="800" fill="#1e3a8a">' + t1 + 'x²</text>';
      h += '<text x="318" y="142" text-anchor="middle" font-size="19" font-weight="800" fill="' + (t2 >= 0 ? '#5b21b6' : '#991b1b') + '">' + (t2 >= 0 ? '+' : '−') + Math.abs(t2) + 'x</text>';

      h += '<rect x="64" y="212" width="312" height="42" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="238" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d">Produto = ' + resStr + '</text>';

      camada.innerHTML = h;
    }

    rngK.addEventListener('input', desenhar);
    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l02-mod-29-30',
            titulo: 'Desafio: Monômio × Polinômio',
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
