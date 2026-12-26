/* =========================================================================
   CMAT 8º Ano — Laboratório: Fatoração por Agrupamento (Mód. 75)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Fatore <strong>ax + ay + bx + by</strong>:', opcoes: ['(x + y)(a + b)', '(a + x)(b + y)', 'ab(x + y)', '(x + a)(y + b)'], correta: 0, explicacao: 'a(x + y) + b(x + y) = (x + y)(a + b).' },
      { enunciado: 'Fatore <strong>2x + 2y + mx + my</strong>:', opcoes: ['(x + y)(2 + m)', '2m(x + y)', '(2 + x)(m + y)', '(x + 2)(y + m)'], correta: 0, explicacao: '2(x + y) + m(x + y) = (x + y)(2 + m).' },
      { enunciado: 'Fatore <strong>3a + 3b + ca + cb</strong>:', opcoes: ['(3 + c)(a − b)', '(a + b)(3 + c)', '3c(a + b)', '(a + 3)(b + c)'], correta: 1, explicacao: '3(a + b) + c(a + b) = (a + b)(3 + c).' },
      { enunciado: 'Fatore <strong>mp + mq + np + nq</strong>:', opcoes: ['(m + p)(n + q)', 'mn(p + q)', '(p + q)(m + n)', '(p + q)(m − n)'], correta: 2, explicacao: 'm(p + q) + n(p + q) = (p + q)(m + n).' },
      { enunciado: 'Fatore <strong>x³ + x² + x + 1</strong>:', opcoes: ['(x² + 1)(x − 1)', '(x + 1)(x² − 1)', 'x³(x + 1)', '(x + 1)(x² + 1)'], correta: 3, explicacao: 'x²(x + 1) + 1(x + 1) = (x + 1)(x² + 1).' }
    ],
    nivel2: [
      { enunciado: 'Fatore <strong>x² + 4x + 3x + 12</strong>:', opcoes: ['(x + 4)(x + 3)', '(x + 12)(x + 1)', '(x + 6)(x + 2)', '(x − 4)(x − 3)'], correta: 0, explicacao: 'x(x + 4) + 3(x + 4) = (x + 4)(x + 3).' },
      { enunciado: 'Fatore <strong>ax − ay − bx + by</strong>:', opcoes: ['(x − y)(a − b)', '(x + y)(a − b)', '(x − y)(a + b)', '(a − x)(b − y)'], correta: 0, explicacao: 'a(x − y) − b(x − y) = (x − y)(a − b).' },
      { enunciado: 'Fatore <strong>x² + 5x − 2x − 10</strong>:', opcoes: ['(x + 5)(x − 2)', '(x − 5)(x + 2)', '(x + 5)(x + 2)', '(x − 5)(x − 2)'], correta: 0, explicacao: 'x(x + 5) − 2(x + 5) = (x + 5)(x − 2).' },
      { enunciado: 'Fatore <strong>6ax + 3ay + 2bx + by</strong>:', opcoes: ['(2x − y)(3a + b)', '(2x + y)(3a + b)', '(3x + y)(2a + b)', '(2x + y)(3a − b)'], correta: 1, explicacao: '3a(2x + y) + b(2x + y) = (2x + y)(3a + b).' },
      { enunciado: 'Fatore <strong>2y² − 6y + 5y − 15</strong>:', opcoes: ['(y + 3)(2y − 5)', '(y − 3)(2y − 5)', '(y − 3)(2y + 5)', '(2y + 3)(y − 5)'], correta: 2, explicacao: '2y(y − 3) + 5(y − 3) = (y − 3)(2y + 5).' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>a + b = 6</strong> e <strong>x + y = 5</strong>, quanto vale <strong>ax + ay + bx + by</strong>?', opcoes: ['30', '11', '25', '36'], correta: 0, explicacao: '(x + y)(a + b) = 5 · 6 = 30.' },
      { enunciado: 'Se <strong>x − y = 4</strong> e <strong>2a − 3b = 7</strong>, quanto vale <strong>2ax − 2ay − 3bx + 3by</strong>?', opcoes: ['11', '21', '14', '28'], correta: 3, explicacao: 'Agrupando: 2a(x − y) − 3b(x − y) = (x − y)(2a − 3b) = 4 · 7 = 28.' },
      { enunciado: 'Fatore a expressão <strong>3a(x − y) − 2b(y − x)</strong>:', opcoes: ['(x − y)(3a − 2b)', '(x − y)(3a + 2b)', '(x + y)(3a + 2b)', '(y − x)(3a + 2b)'], correta: 1, explicacao: 'Como y − x = −(x − y), temos 3a(x − y) + 2b(x − y) = (x − y)(3a + 2b).' },
      { enunciado: 'Fatorando <strong>x³ − 2x² + 3x − 6</strong> por agrupamento, qual é o valor numérico dessa expressão para <strong>x = 4</strong>?', opcoes: ['26', '32', '38', '42'], correta: 2, explicacao: 'x²(x − 2) + 3(x − 2) = (x − 2)(x² + 3). Para x = 4: (4 − 2) · (16 + 3) = 2 · 19 = 38.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ag');
    if (!svg) return;
    iniciado = true;

    var CASOS = [
      { orig: 'ax + ay + bx + by', p1: '(ax + ay) + (bx + by)', p2: 'a(x + y) + b(x + y)', fim: '(x + y)(a + b)' },
      { orig: '2ax + 2ay + 3bx + 3by', p1: '(2ax + 2ay) + (3bx + 3by)', p2: '2a(x + y) + 3b(x + y)', fim: '(x + y)(2a + 3b)' },
      { orig: 'x² + 3x − 2x − 6', p1: '(x² + 3x) − (2x + 6)', p2: 'x(x + 3) − 2(x + 3)', fim: '(x + 3)(x − 2)' },
      { orig: 'mx − my − nx + ny', p1: '(mx − my) − (nx − ny)', p2: 'm(x − y) − n(x − y)', fim: '(x − y)(m − n)' }
    ];
    var rng = document.getElementById('rng-ag-idx'), val = document.getElementById('val-ag-idx');
    var elRes = document.getElementById('ag-res'), camada = document.getElementById('camada-ag-dinamica');
    function desenhar() {
      var i = parseInt(rng.value, 10), c = CASOS[i];
      val.textContent = 'Exemplo ' + (i + 1);
      elRes.textContent = c.orig + ' = ' + c.fim;
      var steps = [
        [24, '#f1f5f9', '#64748b', 'Original: ' + c.orig],
        [82, '#dbeafe', '#2563eb', '1) Agrupar: ' + c.p1],
        [140, '#ede9fe', '#7c3aed', '2) 1ª Evidência: ' + c.p2],
        [198, '#dcfce7', '#16a34a', '3) 2ª Evidência: ' + c.fim]
      ];
      var h = '';
      steps.forEach(function (s) {
        h += '<rect x="24" y="' + s[0] + '" width="392" height="44" rx="8" fill="' + s[1] + '" stroke="' + s[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (s[0] + 27) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">' + s[3] + '</text>';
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
            idAtividade: 'lab-8ef-l05-mod-75',
            titulo: 'Desafio: Agrupamento',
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
