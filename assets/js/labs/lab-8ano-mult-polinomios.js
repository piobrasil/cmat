/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Grade de Áreas (Polinômio × Polinômio)
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 31 e 32
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Desenvolva o produto <strong>(x + 2)(x + 3)</strong>:',
        opcoes: ['x² + 5x + 6', 'x² + 6x + 5', 'x² + 6', '2x + 5'],
        correta: 0,
        explicacao: 'x² + 3x + 2x + 6 = x² + 5x + 6.'
      },
      {
        enunciado: 'Qual é o resultado de <strong>(x + 4)(x − 2)</strong>?',
        opcoes: ['x² + 2x − 8', 'x² − 2x − 8', 'x² + 6x − 8', 'x² − 8'],
        correta: 0,
        explicacao: 'x² − 2x + 4x − 8 = x² + 2x − 8.'
      },
      {
        enunciado: 'Ao multiplicar um binômio por outro binômio, quantos produtos parciais aparecem antes da redução?',
        opcoes: ['4 produtos', '2 produtos', '3 produtos', '6 produtos'],
        correta: 0,
        explicacao: '2 termos × 2 termos = 4 multiplicações na distributiva completa.'
      },
      {
        enunciado: 'Calcule <strong>(x − 5)(x − 1)</strong>:',
        opcoes: ['x² − 6x + 5', 'x² − 6x − 5', 'x² + 6x + 5', 'x² − 4x + 5'],
        correta: 0,
        explicacao: 'x² − x − 5x + 5 = x² − 6x + 5.'
      },
      {
        enunciado: 'Desenvolva o produto <strong>(x − 3)(x + 6)</strong>:',
        opcoes: ['x² − 3x − 18', 'x² + 3x − 18', 'x² + 9x − 18', 'x² − 18'],
        correta: 1,
        explicacao: 'x² + 6x − 3x − 18 = x² + 3x − 18.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é o produto <strong>(2x + 1)(x + 3)</strong>?',
        opcoes: ['2x² + 7x + 3', '2x² + 4x + 3', '2x² + 6x + 3', '3x² + 7x + 3'],
        correta: 0,
        explicacao: '2x² + 6x + x + 3 = 2x² + 7x + 3.'
      },
      {
        enunciado: 'Desenvolva <strong>(x + 5)(x − 5)</strong>:',
        opcoes: ['x² − 25', 'x² + 25', 'x² − 10x − 25', 'x² + 10x − 25'],
        correta: 0,
        explicacao: 'x² − 5x + 5x − 25 = x² − 25 (os termos em x se cancelam!).'
      },
      {
        enunciado: 'Um terreno retangular tem dimensões <strong>(3x + 2)</strong> e <strong>(2x − 1)</strong>. Sua área é:',
        opcoes: ['6x² + x − 2', '6x² − x − 2', '5x² + x − 2', '6x² + 7x − 2'],
        correta: 0,
        explicacao: '6x² − 3x + 4x − 2 = 6x² + x − 2.'
      },
      {
        enunciado: 'Qual é o grau do produto de um polinômio de <strong>2º grau</strong> por um de <strong>3º grau</strong>?',
        opcoes: ['5º grau', '6º grau', '3º grau', '1º grau'],
        correta: 0,
        explicacao: 'x² · x³ = x⁵ ⇒ o grau do produto é a soma dos graus (2 + 3 = 5).'
      },
      {
        enunciado: 'Calcule o produto <strong>(3x − 2)(2x − 5)</strong>:',
        opcoes: ['6x² − 11x + 10', '6x² − 19x − 10', '6x² − 19x + 10', '5x² − 19x + 10'],
        correta: 2,
        explicacao: '6x² − 15x − 4x + 10 = 6x² − 19x + 10.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Desenvolva <strong>(x + 2)(x² − 2x + 4)</strong>:',
        opcoes: ['x³ + 8', 'x³ − 8', 'x³ + 4x² + 8', 'x³ − 4x + 8'],
        correta: 0,
        explicacao: 'x³ − 2x² + 4x + 2x² − 4x + 8 = x³ + 8.'
      },
      {
        enunciado: 'No produto <strong>(2x − 3)(3x + 4)</strong>, qual é o coeficiente do termo em <strong>x</strong>?',
        opcoes: ['−1', '+1', '+17', '−17'],
        correta: 0,
        explicacao: 'Termos em x: (2x)(4) + (−3)(3x) = 8x − 9x = −1x.'
      },
      {
        enunciado: 'Simplifique a expressão <strong>(x + 3)(x − 2) − (x + 1)(x − 4)</strong>:',
        opcoes: ['−2x − 10', '4x − 10', '2x − 2', '4x − 2'],
        correta: 3,
        explicacao: '(x² + x − 6) − (x² − 3x − 4) = x² + x − 6 − x² + 3x + 4 = 4x − 2.'
      },
      {
        enunciado: 'No desenvolvimento de <strong>(x − 3)(x² + 3x + 9)</strong>, o resultado reduzido é:',
        opcoes: ['x³ + 27', 'x³ − 27', 'x³ − 6x² − 27', 'x³ − 18x − 27'],
        correta: 1,
        explicacao: 'x³ + 3x² + 9x − 3x² − 9x − 27 = x³ − 27 (os termos intermediários se cancelam!).'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-mpol');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-mp-a');
    var rngB = document.getElementById('rng-mp-b');
    var rngC = document.getElementById('rng-mp-c');
    var rngD = document.getElementById('rng-mp-d');
    var elExpr = document.getElementById('mp-expr');
    var elDiag = document.getElementById('mp-diag');
    var camada = document.getElementById('camada-mp-dinamica');

    function fmtS(n, lit) {
      return (n >= 0 ? '+' : '−') + Math.abs(n) + (lit || '');
    }

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var c = parseInt(rngC.value, 10);
      var d = parseInt(rngD.value, 10);

      var p11 = a * c, p12 = a * d, p21 = b * c, p22 = b * d;
      var meio = p12 + p21;

      var bin1 = (a === 1 ? 'x' : a + 'x') + ' ' + (b >= 0 ? '+ ' : '− ') + Math.abs(b);
      var bin2 = (c === 1 ? 'x' : c + 'x') + ' ' + (d >= 0 ? '+ ' : '− ') + Math.abs(d);
      var res = (p11 === 1 ? 'x²' : p11 + 'x²') +
        (meio !== 0 ? (' ' + (meio > 0 ? '+ ' : '− ') + (Math.abs(meio) === 1 ? 'x' : Math.abs(meio) + 'x')) : '') +
        (p22 !== 0 ? (' ' + (p22 > 0 ? '+ ' : '− ') + Math.abs(p22)) : '');

      elExpr.innerHTML = '<strong>(' + bin1 + ')(' + bin2 + ') =</strong> <span style="color:#16a34a;">' + res + '</span>';
      elDiag.innerHTML = '<strong>Diagonal de termos semelhantes:</strong> (' + fmtS(p12, 'x') + ') + (' + fmtS(p21, 'x') + ') = <strong>' + fmtS(meio, 'x') + '</strong>';

      var h = '';
      h += '<rect x="18" y="14" width="404" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">GRADE DE ÁREAS 2 × 2</text>';

      // Cabeçalhos
      h += '<text x="172" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">' + (c === 1 ? 'x' : c + 'x') + '</text>';
      h += '<text x="312" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#6d28d9">' + fmtS(d, '') + '</text>';
      h += '<text x="84" y="106" text-anchor="end" font-size="14" font-weight="800" fill="#1d4ed8">' + (a === 1 ? 'x' : a + 'x') + '</text>';
      h += '<text x="84" y="176" text-anchor="end" font-size="14" font-weight="800" fill="#6d28d9">' + fmtS(b, '') + '</text>';

      // 4 células
      h += '<rect x="102" y="72" width="140" height="64" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      h += '<text x="172" y="110" text-anchor="middle" font-size="18" font-weight="800" fill="#1e3a8a">' + p11 + 'x²</text>';

      h += '<rect x="242" y="72" width="140" height="64" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      h += '<text x="312" y="110" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">' + fmtS(p12, 'x') + '</text>';

      h += '<rect x="102" y="136" width="140" height="64" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      h += '<text x="172" y="174" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">' + fmtS(p21, 'x') + '</text>';

      h += '<rect x="242" y="136" width="140" height="64" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>';
      h += '<text x="312" y="174" text-anchor="middle" font-size="18" font-weight="800" fill="#5b21b6">' + fmtS(p22, '') + '</text>';

      // Resultado
      h += '<rect x="52" y="218" width="336" height="44" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="246" text-anchor="middle" font-size="16" font-weight="800" fill="#14532d">Resultado: ' + res + '</text>';

      camada.innerHTML = h;
    }

    [rngA, rngB, rngC, rngD].forEach(function (el) { el.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l02-mod-31-32',
            titulo: 'Desafio: Polinômio × Polinômio',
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
