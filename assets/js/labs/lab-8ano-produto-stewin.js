/* =========================================================================
   CMAT 8º Ano — Laboratório: Produto (x + a)(x + b) (Mód. 72)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Desenvolva <strong>(x + 3)(x + 5)</strong>:', opcoes: ['x² + 8x + 15', 'x² + 15x + 8', 'x² + 8x + 8', 'x² + 15'], correta: 0, explicacao: 'Soma = 3 + 5 = 8; Produto = 3 · 5 = 15.' },
      { enunciado: 'Desenvolva <strong>(x + 6)(x − 2)</strong>:', opcoes: ['x² + 4x − 12', 'x² − 4x − 12', 'x² + 8x − 12', 'x² + 4x + 12'], correta: 0, explicacao: 'S = 6 − 2 = +4; P = 6 · (−2) = −12.' },
      { enunciado: 'Desenvolva <strong>(x − 4)(x − 3)</strong>:', opcoes: ['x² − 7x + 12', 'x² − 7x − 12', 'x² + 7x + 12', 'x² − x + 12'], correta: 0, explicacao: 'S = −4 − 3 = −7; P = (−4)·(−3) = +12.' },
      { enunciado: 'Desenvolva <strong>(x + 2)(x + 7)</strong>:', opcoes: ['x² + 9x + 14', 'x² + 14x + 9', 'x² + 9x + 9', 'x² + 7x + 14'], correta: 0, explicacao: 'S = 2 + 7 = 9; P = 2 · 7 = 14 ⇒ x² + 9x + 14.' },
      { enunciado: 'Desenvolva <strong>(x + 5)(x − 1)</strong>:', opcoes: ['x² − 4x − 5', 'x² + 4x − 5', 'x² + 6x − 5', 'x² + 4x + 5'], correta: 1, explicacao: 'S = 5 − 1 = +4; P = 5 · (−1) = −5 ⇒ x² + 4x − 5.' }
    ],
    nivel2: [
      { enunciado: 'Desenvolva <strong>(x − 9)(x + 4)</strong>:', opcoes: ['x² − 5x − 36', 'x² + 5x − 36', 'x² − 13x − 36', 'x² − 5x + 36'], correta: 0, explicacao: 'S = −9 + 4 = −5; P = −36.' },
      { enunciado: 'Em <strong>(x + a)(x + b) = x² + 9x + 20</strong>, os números a e b são:', opcoes: ['4 e 5', '2 e 10', '3 e 6', '1 e 20'], correta: 0, explicacao: '4 + 5 = 9 e 4 · 5 = 20.' },
      { enunciado: 'Em <strong>(x + a)(x + b) = x² − 2x − 15</strong>, os números a e b são:', opcoes: ['−5 e +3', '+5 e −3', '−5 e −3', '−15 e +1'], correta: 0, explicacao: '−5 + 3 = −2 e (−5)·3 = −15.' },
      { enunciado: 'Desenvolva <strong>(x − 8)(x + 3)</strong>:', opcoes: ['x² + 5x − 24', 'x² − 11x − 24', 'x² − 5x − 24', 'x² − 5x + 24'], correta: 2, explicacao: 'S = −8 + 3 = −5; P = (−8) · 3 = −24 ⇒ x² − 5x − 24.' },
      { enunciado: 'Qual deve ser o valor de <strong>k</strong> para que <strong>(x + 6)(x − 4) = x² + kx − 24</strong>?', opcoes: ['−2', '2', '10', '−10'], correta: 1, explicacao: 'O coeficiente de x é a soma S = 6 + (−4) = 2 ⇒ k = 2.' }
    ],
    nivel3: [
      { enunciado: 'Qual produto equivale a <strong>x² − 10x + 24</strong>?', opcoes: ['(x − 4)(x − 6)', '(x − 3)(x − 8)', '(x − 2)(x − 12)', '(x + 4)(x − 6)'], correta: 0, explicacao: '−4 + (−6) = −10 e (−4)·(−6) = +24.' },
      { enunciado: 'Simplifique <strong>(x + 5)(x − 2) − (x + 1)(x + 2)</strong>:', opcoes: ['−12', '6x − 12', '−8', '2x − 12'], correta: 0, explicacao: '(x² + 3x − 10) − (x² + 3x + 2) = −12.' },
      { enunciado: 'Qual produto equivale a <strong>x² + x − 20</strong>?', opcoes: ['(x + 5)(x − 4)', '(x − 5)(x + 4)', '(x + 10)(x − 2)', '(x + 5)(x + 4)'], correta: 0, explicacao: '5 + (−4) = +1 e 5 · (−4) = −20 ⇒ (x + 5)(x − 4).' },
      { enunciado: 'Sabendo que <strong>(x + 3)(x + 8) = x² + mx + n</strong>, qual é o valor de <strong>m + n</strong>?', opcoes: ['27', '31', '35', '38'], correta: 2, explicacao: 'm = 3 + 8 = 11 e n = 3 · 8 = 24 ⇒ m + n = 11 + 24 = 35.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-st');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-st-a');
    var rngB = document.getElementById('rng-st-b');
    var valA = document.getElementById('val-st-a');
    var valB = document.getElementById('val-st-b');
    var elRes = document.getElementById('st-res');
    var elSp = document.getElementById('st-sp');
    var camada = document.getElementById('camada-st-dinamica');
    function fmtS(v) { return v >= 0 ? '+ ' + v : '− ' + Math.abs(v); }
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = (a >= 0 ? '+' : '') + a;
      valB.textContent = (b >= 0 ? '+' : '') + b;
      var S = a + b, P = a * b;
      var mid = S === 0 ? '' : (S > 0 ? ' + ' + (S === 1 ? '' : S) + 'x' : ' − ' + (S === -1 ? '' : Math.abs(S)) + 'x');
      var end = P === 0 ? '' : (P > 0 ? ' + ' + P : ' − ' + Math.abs(P));
      elRes.innerHTML = '(x ' + fmtS(a) + ')(x ' + fmtS(b) + ') = x<sup>2</sup>' + mid + end;
      elSp.innerHTML = 'Soma S = ' + a + ' + (' + b + ') = <strong>' + S + '</strong> &nbsp;•&nbsp; Produto P = ' + a + ' · (' + b + ') = <strong>' + P + '</strong>';

      var h = '<rect x="18" y="18" width="404" height="232" rx="10" fill="#ffffff" stroke="#e2e8f0"/>';
      var cards = [
        [36, 46, 112, 168, '#dbeafe', '#2563eb', 'x²', '1º termo'],
        [164, 46, 112, 168, '#ede9fe', '#7c3aed', (S >= 0 ? '+' : '') + S + 'x', 'Soma (a+b)'],
        [292, 46, 112, 168, '#dcfce7', '#16a34a', (P >= 0 ? '+' : '') + P, 'Produto (a·b)']
      ];
      cards.forEach(function (c) {
        h += '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '" rx="10" fill="' + c[4] + '" stroke="' + c[5] + '" stroke-width="2"/>';
        h += '<text x="' + (c[0] + c[2] / 2) + '" y="' + (c[1] + 82) + '" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">' + c[6] + '</text>';
        h += '<text x="' + (c[0] + c[2] / 2) + '" y="' + (c[1] + 126) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">' + c[7] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngA, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l04-mod-72',
            titulo: 'Desafio: Produto (x + a)(x + b)',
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
