/* =========================================================================
   CMAT 8º Ano — Laboratório: Multiplicação e Divisão de Frações (Mód. 89–90)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Calcule <strong>(3x/5) · (10/x)</strong> (x ≠ 0):', opcoes: ['6', '6x', '30/x²', '3/2'], correta: 0, explicacao: '30x / (5x) = 6.' },
      { enunciado: 'Para calcular <strong>A/B ÷ C/D</strong>, fazemos:', opcoes: ['(A/B) · (D/C)', '(A/B) · (C/D)', '(B/A) · (C/D)', '(A·C)/(B·D)'], correta: 0, explicacao: 'Conserva a 1ª fração e multiplica pelo inverso da 2ª.' },
      { enunciado: 'Calcule <strong>(2a/3) · (9/a)</strong> (a ≠ 0):', opcoes: ['6a', '6', '18/a²', '2/3'], correta: 1, explicacao: '(2a · 9) ÷ (3a) = 18a ÷ (3a) = 6.' },
      { enunciado: 'Calcule <strong>(x/4) ÷ (x/8)</strong> (x ≠ 0):', opcoes: ['1/2', 'x/2', '2', '2x'], correta: 2, explicacao: '(x/4) · (8/x) = 8x ÷ (4x) = 2.' },
      { enunciado: 'Calcule <strong>(5/x) · (x²/10)</strong> (x ≠ 0):', opcoes: ['2x', 'x²/2', '1/(2x)', 'x/2'], correta: 3, explicacao: '(5x²) ÷ (10x) = x/2.' }
    ],
    nivel2: [
      { enunciado: 'Simplifique <strong>[(x + 3)/2] · [4/(x² − 9)]</strong> (x ≠ ±3):', opcoes: ['2/(x − 3)', '2(x − 3)', '2/(x + 3)', '1/(x − 3)'], correta: 0, explicacao: 'Cancela (x + 3) e simplifica 4/2 = 2 ⇒ 2/(x − 3).' },
      { enunciado: 'Calcule <strong>(x² − 4)/x ÷ (x + 2)/x</strong> (x ≠ 0, −2):', opcoes: ['x − 2', 'x + 2', '1', '(x − 2)/x'], correta: 0, explicacao: '[(x+2)(x−2)/x] · [x/(x+2)] = x − 2.' },
      { enunciado: 'Calcule <strong>[(x² − 1)/4] · [8/(x − 1)]</strong> (x ≠ 1):', opcoes: ['2(x − 1)', '2(x + 1)', '(x + 1)/2', '2/(x + 1)'], correta: 1, explicacao: '[(x + 1)(x − 1)/4] · [8/(x − 1)] = 2(x + 1).' },
      { enunciado: 'Calcule <strong>(4x/y²) ÷ (2x²/y)</strong> (x, y ≠ 0):', opcoes: ['2xy', '2x/y', '2/(xy)', '2y/x'], correta: 2, explicacao: '(4x/y²) · (y/(2x²)) = 4xy ÷ (2x²y²) = 2/(xy).' },
      { enunciado: 'Simplifique <strong>[(x² − 9)/5] ÷ [(x − 3)/15]</strong> (x ≠ 3):', opcoes: ['3(x − 3)', '(x + 3)/3', '3/(x + 3)', '3(x + 3)'], correta: 3, explicacao: '[(x + 3)(x − 3)/5] · [15/(x − 3)] = 3(x + 3).' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>(6a²/b) ÷ (3a/b²)</strong> (a, b ≠ 0):', opcoes: ['2ab', '2a/b', '18a³/b³', '2b/a'], correta: 0, explicacao: '(6a²/b)·(b²/3a) = 2ab.' },
      { enunciado: 'Simplifique <strong>[(x² − 4)/(x + 3)] · [(x² − 9)/(x + 2)]</strong> (x ≠ −3, −2):', opcoes: ['(x + 2)(x + 3)', '(x − 2)(x − 3)', '(x − 2)/(x − 3)', '(x + 2)(x − 3)'], correta: 1, explicacao: 'Fatorando: [(x + 2)(x − 2)/(x + 3)] · [(x + 3)(x − 3)/(x + 2)] = (x − 2)(x − 3).' },
      { enunciado: 'Simplifique <strong>[(x² − 16)/(x² + 6x + 9)] ÷ [(x − 4)/(x + 3)]</strong> (x ≠ −3, 4):', opcoes: ['(x − 4)/(x + 3)', '(x + 4)/(x − 3)', '(x + 4)/(x + 3)', '(x + 4)(x + 3)'], correta: 2, explicacao: '[(x + 4)(x − 4)/(x + 3)²] · [(x + 3)/(x − 4)] = (x + 4)/(x + 3).' },
      { enunciado: 'Calcule <strong>[(2x²)/(3y)] · [(9y²)/(4x)] ÷ [3y/2]</strong> (x, y ≠ 0):', opcoes: ['x', 'y', 'xy', '3x/2'], correta: 0, explicacao: 'Primeiro produto: (18x²y²) ÷ (12xy) = (3xy)/2. Dividindo por 3y/2: [(3xy)/2] · [2/(3y)] = x.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fmd');
    if (!svg) return;
    iniciado = true;

    var CASOS = [
      { op: '(3x / 4) · (8 / x²)', p1: 'Cancelar x e simplificar 8/4 = 2', fim: '6 / x  (x ≠ 0)' },
      { op: '[(x + 2)/3] · [6/(x² − 4)]', p1: 'Fatorar x² − 4 = (x+2)(x−2) e cancelar', fim: '2 / (x − 2)  (x ≠ ±2)' },
      { op: '(x² − 9)/x ÷ (x + 3)/(2x)', p1: 'Inverter 2ª: [(x+3)(x−3)/x] · [2x/(x+3)]', fim: '2(x − 3) = 2x − 6' },
      { op: '(4a / b) ÷ (2a / b²)', p1: 'Inverter 2ª: (4a / b) · (b² / 2a)', fim: '2b  (a ≠ 0, b ≠ 0)' }
    ];
    var rng = document.getElementById('rng-fmd-idx'), val = document.getElementById('val-fmd-idx');
    var elRes = document.getElementById('fmd-res'), camada = document.getElementById('camada-fmd-dinamica');
    function desenhar() {
      var i = parseInt(rng.value, 10), c = CASOS[i];
      val.textContent = 'Caso ' + (i + 1);
      elRes.textContent = c.op + ' = ' + c.fim;
      var h = '';
      [[28,'#f8fafc','#64748b','Operação: ' + c.op],[100,'#ede9fe','#7c3aed','Estratégia: ' + c.p1],[172,'#dcfce7','#16a34a','Resultado: ' + c.fim]].forEach(function (b) {
        h += '<rect x="18" y="' + b[0] + '" width="404" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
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
            idAtividade: 'lab-8ef-l05-mod-89-90',
            titulo: 'Desafio: Mult. e Divisão de Frações',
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
