/* =========================================================================
   CMAT 8º Ano — Laboratório: Trinômio do 2º Grau (Mód. 79)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Fatore <strong>x² + 7x + 10</strong>:', opcoes: ['(x + 2)(x + 5)', '(x + 1)(x + 10)', '(x + 3)(x + 4)', '(x − 2)(x − 5)'], correta: 0, explicacao: '2 + 5 = 7 e 2 · 5 = 10.' },
      { enunciado: 'Fatore <strong>x² − 6x + 8</strong>:', opcoes: ['(x − 2)(x − 4)', '(x + 2)(x + 4)', '(x − 1)(x − 8)', '(x − 2)(x + 4)'], correta: 0, explicacao: '−2 + (−4) = −6 e (−2)·(−4) = +8.' },
      { enunciado: 'Fatore <strong>x² + 5x + 6</strong>:', opcoes: ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x − 2)(x − 3)', '(x + 2)(x − 3)'], correta: 0, explicacao: '2 + 3 = 5 e 2 · 3 = 6.' },
      { enunciado: 'Fatore <strong>x² + 9x + 14</strong>:', opcoes: ['(x + 2)(x + 7)', '(x + 1)(x + 14)', '(x + 3)(x + 6)', '(x − 2)(x − 7)'], correta: 0, explicacao: '2 + 7 = 9 e 2 · 7 = 14.' },
      { enunciado: 'Fatore <strong>x² − 7x + 12</strong>:', opcoes: ['(x − 3)(x − 4)', '(x + 3)(x + 4)', '(x − 2)(x − 6)', '(x − 1)(x − 12)'], correta: 0, explicacao: '−3 + (−4) = −7 e (−3) · (−4) = +12.' }
    ],
    nivel2: [
      { enunciado: 'Fatore <strong>x² + 2x − 15</strong>:', opcoes: ['(x + 5)(x − 3)', '(x − 5)(x + 3)', '(x + 15)(x − 1)', '(x + 5)(x + 3)'], correta: 0, explicacao: '5 − 3 = +2 e 5 · (−3) = −15.' },
      { enunciado: 'Fatore <strong>x² − 4x − 12</strong>:', opcoes: ['(x − 6)(x + 2)', '(x + 6)(x − 2)', '(x − 4)(x − 3)', '(x − 12)(x + 1)'], correta: 0, explicacao: '−6 + 2 = −4 e (−6) · 2 = −12.' },
      { enunciado: 'Fatore <strong>x² − x − 20</strong>:', opcoes: ['(x − 5)(x + 4)', '(x + 5)(x − 4)', '(x − 10)(x + 2)', '(x − 5)(x − 4)'], correta: 0, explicacao: '−5 + 4 = −1 e (−5) · 4 = −20.' },
      { enunciado: 'Fatore <strong>x² + 3x − 18</strong>:', opcoes: ['(x + 6)(x − 3)', '(x − 6)(x + 3)', '(x + 9)(x − 2)', '(x + 6)(x + 3)'], correta: 0, explicacao: '6 − 3 = +3 e 6 · (−3) = −18.' },
      { enunciado: 'Na fatoração <strong>x² + Sx + P = (x + a)(x + b)</strong>, se <strong>P < 0</strong>, os números <strong>a</strong> e <strong>b</strong> têm:', opcoes: ['Sinais contrários', 'Ambos positivos', 'Ambos negativos', 'Pelo menos um igual a zero'], correta: 0, explicacao: 'O produto de dois números é negativo somente quando um é positivo e o outro é negativo.' }
    ],
    nivel3: [
      { enunciado: 'Para fatorar <strong>x² − 11x + 24</strong>, os dois números procurados são:', opcoes: ['−3 e −8', '−4 e −6', '−2 e −12', '+3 e +8'], correta: 0, explicacao: '−3 + (−8) = −11 e (−3)·(−8) = +24.' },
      { enunciado: 'Um retângulo tem área expressa por <strong>x² + 2x − 24</strong>. Se um lado mede <strong>(x + 6)</strong>, qual é o <strong>perímetro</strong> desse retângulo?', opcoes: ['4x + 4', '2x + 2', '4x − 4', '4x + 10'], correta: 0, explicacao: 'Fatorando: x² + 2x − 24 = (x + 6)(x − 4), pois 6 − 4 = 2 e 6 · (−4) = −24. O outro lado é (x − 4). Perímetro = 2 · [(x + 6) + (x − 4)] = 2 · (2x + 2) = 4x + 4.' },
      { enunciado: 'Fatore completamente <strong>2x² + 10x + 12</strong> colocando antes o fator comum em evidência:', opcoes: ['(2x + 2)(x + 3)', '2(x + 2)(x + 3)', '2(x + 1)(x + 6)', '2(x − 2)(x − 3)'], correta: 1, explicacao: 'Colocando 2 em evidência: 2(x² + 5x + 6). Como 2 + 3 = 5 e 2 · 3 = 6, obtemos 2(x + 2)(x + 3).' },
      { enunciado: 'Sabendo que <strong>x² − 9x + 18 = (x − a)(x − b)</strong> com a e b positivos, qual é o valor de <strong>a² + b²</strong>?', opcoes: ['27', '36', '45', '81'], correta: 2, explicacao: 'Precisamos de a + b = 9 e a · b = 18 ⇒ a = 3 e b = 6. Logo a² + b² = 3² + 6² = 9 + 36 = 45.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-t2');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-t2-a'), rngB = document.getElementById('rng-t2-b');
    var valA = document.getElementById('val-t2-a'), valB = document.getElementById('val-t2-b');
    var elRes = document.getElementById('t2-res'), camada = document.getElementById('camada-t2-dinamica');
    function fmt(v) { return v >= 0 ? '+ ' + v : '− ' + Math.abs(v); }
    function desenhar() {
      var a = parseInt(rngA.value, 10), b = parseInt(rngB.value, 10), S = a + b, P = a * b;
      valA.textContent = (a >= 0 ? '+' : '') + a; valB.textContent = (b >= 0 ? '+' : '') + b;
      var tri = 'x²' + (S === 0 ? '' : (S > 0 ? ' + ' + S + 'x' : ' − ' + Math.abs(S) + 'x')) + (P === 0 ? '' : (P > 0 ? ' + ' + P : ' − ' + Math.abs(P)));
      var fat = '(x ' + fmt(a) + ')(x ' + fmt(b) + ')';
      elRes.innerHTML = tri + ' = <strong>' + fat + '</strong>';
      var h = '<rect x="24" y="28" width="392" height="58" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
      h += '<text x="220" y="64" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a">' + tri + '</text>';
      h += '<rect x="34" y="106" width="176" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>';
      h += '<text x="122" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6d28d9">Soma S = a + b</text>';
      h += '<text x="122" y="153" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">' + a + ' + (' + b + ') = ' + S + '</text>';
      h += '<rect x="230" y="106" width="176" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>';
      h += '<text x="318" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">Produto P = a · b</text>';
      h += '<text x="318" y="153" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">' + a + ' · (' + b + ') = ' + P + '</text>';
      h += '<rect x="24" y="184" width="392" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      h += '<text x="220" y="216" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">Fatorado: ' + fat + '</text>';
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
            idAtividade: 'lab-8ef-l05-mod-79',
            titulo: 'Desafio: Trinômio do 2º Grau',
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
