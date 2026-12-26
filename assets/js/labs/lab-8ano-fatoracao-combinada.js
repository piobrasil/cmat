/* =========================================================================
   CMAT 8º Ano — Laboratório: Fatoração Combinada (Mód. 82–83)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Fatore completamente <strong>2x² − 18</strong>:', opcoes: ['2(x + 3)(x − 3)', '2(x² − 9)', '(2x + 6)(x − 3)', '2(x − 3)²'], correta: 0, explicacao: '2(x² − 9) = 2(x + 3)(x − 3).' },
      { enunciado: 'Fatore completamente <strong>3x² + 12x + 12</strong>:', opcoes: ['3(x + 2)²', '3(x² + 4x + 4)', '(3x + 6)²', '3(x + 2)(x − 2)'], correta: 0, explicacao: '3(x² + 4x + 4) = 3(x + 2)².' },
      { enunciado: 'Fatore completamente <strong>5x² − 20</strong>:', opcoes: ['5(x² − 4)', '5(x + 2)(x − 2)', '5(x − 2)²', '(5x + 10)(x − 2)'], correta: 1, explicacao: 'Fator comum: 5(x² − 4); diferença de quadrados: 5(x + 2)(x − 2).' },
      { enunciado: 'Fatore completamente <strong>2x² − 8x + 8</strong>:', opcoes: ['2(x² − 4x + 4)', '2(x + 2)²', '2(x − 2)²', '2(x + 2)(x − 2)'], correta: 2, explicacao: 'Fator comum: 2(x² − 4x + 4); trinômio quadrado perfeito: 2(x − 2)².' },
      { enunciado: 'Fatore completamente <strong>4a² − 4b²</strong>:', opcoes: ['4(a² − b²)', '4(a − b)²', '(2a + 2b)(2a − 2b)', '4(a + b)(a − b)'], correta: 3, explicacao: 'Fator comum: 4(a² − b²); diferença de quadrados: 4(a + b)(a − b).' }
    ],
    nivel2: [
      { enunciado: 'Fatore completamente <strong>x³ − x</strong>:', opcoes: ['x(x + 1)(x − 1)', 'x(x² − 1)', 'x(x − 1)²', '(x² + 1)(x − 1)'], correta: 0, explicacao: 'x(x² − 1) = x(x + 1)(x − 1).' },
      { enunciado: 'Fatore completamente <strong>x⁴ − 16</strong>:', opcoes: ['(x² + 4)(x + 2)(x − 2)', '(x² − 4)²', '(x + 2)²(x − 2)²', '(x² + 4)(x² − 4)'], correta: 0, explicacao: '(x²+4)(x²−4) = (x²+4)(x+2)(x−2).' },
      { enunciado: 'Fatore completamente <strong>x³ − 9x</strong>:', opcoes: ['x(x² − 9)', 'x(x + 3)(x − 3)', 'x(x − 3)²', '(x² + 3)(x − 3)'], correta: 1, explicacao: 'Fator comum: x(x² − 9); diferença de quadrados: x(x + 3)(x − 3).' },
      { enunciado: 'Fatore completamente <strong>2x² + 10x + 12</strong>:', opcoes: ['2(x² + 5x + 6)', '2(x + 1)(x + 6)', '2(x + 2)(x + 3)', '(2x + 4)(x + 3)'], correta: 2, explicacao: 'Fator comum: 2(x² + 5x + 6); trinômio do 2º grau: 2(x + 2)(x + 3).' },
      { enunciado: 'Fatore completamente <strong>3y³ + 6y² + 3y</strong>:', opcoes: ['3y(y² + 2y + 1)', '3(y³ + 2y² + y)', '3y(y − 1)²', '3y(y + 1)²'], correta: 3, explicacao: 'Fator comum: 3y(y² + 2y + 1); trinômio quadrado perfeito: 3y(y + 1)².' }
    ],
    nivel3: [
      { enunciado: 'Fatore completamente <strong>5a³ − 20a</strong>:', opcoes: ['5a(a + 2)(a − 2)', '5a(a² − 4)', '5(a³ − 4a)', '5a(a − 2)²'], correta: 0, explicacao: '5a(a² − 4) = 5a(a + 2)(a − 2).' },
      { enunciado: 'Fatore completamente <strong>x³ − 2x² − 4x + 8</strong>:', opcoes: ['(x − 2)(x² − 4)', '(x − 2)²(x + 2)', '(x + 2)²(x − 2)', '(x² + 4)(x − 2)'], correta: 1, explicacao: 'Agrupando: x²(x − 2) − 4(x − 2) = (x − 2)(x² − 4) = (x − 2)(x − 2)(x + 2) = (x − 2)²(x + 2).' },
      { enunciado: 'Fatore completamente <strong>3x⁴ − 3</strong> no conjunto dos números reais:', opcoes: ['3(x² + 1)(x² − 1)', '3(x − 1)⁴', '3(x² + 1)(x + 1)(x − 1)', '3(x + 1)²(x − 1)²'], correta: 2, explicacao: 'Fator comum: 3(x⁴ − 1) = 3(x² + 1)(x² − 1); fatorando x² − 1: 3(x² + 1)(x + 1)(x − 1).' },
      { enunciado: 'Fatore completamente <strong>2x³ − 12x² + 18x</strong>:', opcoes: ['2x(x² − 6x + 9)', '2x(x + 3)²', '2x(x + 3)(x − 3)', '2x(x − 3)²'], correta: 3, explicacao: 'Fator comum 2x: 2x(x² − 6x + 9). Como x² − 6x + 9 é trinômio quadrado perfeito, obtemos 2x(x − 3)².' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fcb');
    if (!svg) return;
    iniciado = true;

    var CASOS = [
      { o: '2x² − 18', e1: 'Fator comum: 2(x² − 9)', e2: 'Dif. quadrados: 2(x + 3)(x − 3)' },
      { o: '3x² − 12x + 12', e1: 'Fator comum: 3(x² − 4x + 4)', e2: 'TQP: 3(x − 2)²' },
      { o: 'x⁴ − 16', e1: 'Dif. quadrados: (x² + 4)(x² − 4)', e2: 'Nova dif.: (x² + 4)(x + 2)(x − 2)' },
      { o: 'x³ − 9x', e1: 'Fator comum: x(x² − 9)', e2: 'Dif. quadrados: x(x + 3)(x − 3)' },
      { o: '2x² + 10x + 12', e1: 'Fator comum: 2(x² + 5x + 6)', e2: 'Trinômio 2º grau: 2(x + 2)(x + 3)' }
    ];
    var rng = document.getElementById('rng-fcb-idx'), val = document.getElementById('val-fcb-idx');
    var elRes = document.getElementById('fcb-res'), camada = document.getElementById('camada-fcb-dinamica');
    function desenhar() {
      var i = parseInt(rng.value, 10), c = CASOS[i];
      val.textContent = 'Caso ' + (i + 1);
      elRes.textContent = c.o + ' → ' + c.e2.split(': ')[1];
      var h = '';
      [[34,'#f1f5f9','#64748b','Expressão: ' + c.o],[108,'#dbeafe','#2563eb','Etapa 1 — ' + c.e1],[182,'#dcfce7','#16a34a','Etapa 2 — ' + c.e2]].forEach(function (b) {
        h += '<rect x="22" y="' + b[0] + '" width="396" height="52" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="14.5" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    rng.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l05-mod-82-83',
            titulo: 'Desafio: Fatoração Combinada',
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
