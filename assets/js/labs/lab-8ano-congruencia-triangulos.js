/* =========================================================================
   CMAT 8º Ano — Laboratório: Casos de Congruência (Mód. 123–124)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual critério <strong>NÃO</strong> garante congruência de triângulos?', opcoes: ['AAA', 'LLL', 'LAL', 'ALA'], correta: 0, explicacao: 'AAA garante apenas semelhança (tamanhos podem diferir).' },
      { enunciado: 'Dois triângulos com dois lados iguais e o ângulo entre eles igual são congruentes por:', opcoes: ['LAL', 'LLL', 'ALA', 'LAAₒ'], correta: 0, explicacao: 'Lado – Ângulo compreendido – Lado (LAL).' }
    ],
    nivel2: [
      { enunciado: 'Se ΔABC ≡ ΔDEF com AB = 2x + 3 e DE = 11, quanto vale x?', opcoes: ['4', '7', '5', '8'], correta: 0, explicacao: '2x + 3 = 11 ⇒ x = 4.' }
    ],
    nivel3: [
      { enunciado: 'Em ΔABC ≡ ΔPQR, se Â = 45° e B̂ = 75°, quanto mede R̂?', opcoes: ['60°', '45°', '75°', '120°'], correta: 0, explicacao: 'R̂ = Ĉ = 180° − 45° − 75° = 60°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cg');
    if (!svg) return;
    iniciado = true;
    var cg = 'LLL', elRes = document.getElementById('cg-res'), camada = document.getElementById('camada-cg-dinamica');
    function desenhar() {
      var h = '';
      var ok = (cg !== 'AAA');
      var t1 = '45,205 185,205 125,85', t2 = ok ? '255,205 395,205 335,85' : '270,205 354,205 318,133';
      h += '<polygon points="' + t1 + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<polygon points="' + t2 + '" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ok ? '#16a34a' : '#dc2626') + '" stroke-width="2.6"/>';
      h += '<text x="220" y="48" text-anchor="middle" font-size="16" font-weight="800" fill="' + (ok ? '#15803d' : '#b91c1c') + '">' + (ok ? '✓ Caso ' + cg + ': Triângulos Congruentes!' : '✕ AAA: Mesmos ângulos, mas tamanhos diferentes!') + '</text>';
      elRes.innerHTML = ok
        ? '<span style="color:#16a34a;">✓ ' + cg + ' garante ΔABC ≡ ΔDEF!</span>'
        : '<span style="color:#dc2626;">✕ AAA não garante congruência (falta pelo menos 1 lado igual).</span>';
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-cg').forEach(function (b) {
      b.addEventListener('click', function () {
        cg = b.getAttribute('data-cg');
        document.querySelectorAll('.btn-cg').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-123-124', titulo: 'Desafio: Congruência de Triângulos', banco: BANCO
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
