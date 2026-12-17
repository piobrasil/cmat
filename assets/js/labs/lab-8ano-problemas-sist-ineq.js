/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas com Sistemas de Inequações (Mód. 154–156)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Um quadrado tem perímetro entre 24 cm e 40 cm (inclusive). O lado L satisfaz:', opcoes: ['6 ≤ L ≤ 10', '12 ≤ L ≤ 20', '4 ≤ L ≤ 10', '6 < L < 10'], correta: 0, explicacao: '24 ≤ 4L ≤ 40 ⇒ 6 ≤ L ≤ 10.' },
      { enunciado: 'Um retângulo de largura 5 cm tem perímetro 2x + 10 entre 26 e 34 cm. Logo:', opcoes: ['8 ≤ x ≤ 12', '16 ≤ x ≤ 24', '6 ≤ x ≤ 10', '10 ≤ x ≤ 14'], correta: 0, explicacao: '16 ≤ 2x ≤ 24 ⇒ 8 ≤ x ≤ 12.' }
    ],
    nivel2: [
      { enunciado: 'Quantos comprimentos inteiros x cabem em <strong>8 ≤ x ≤ 12</strong>?', opcoes: ['5 valores (8, 9, 10, 11, 12)', '4 valores', '3 valores', '6 valores'], correta: 0, explicacao: '12 − 8 + 1 = 5 valores inteiros.' }
    ],
    nivel3: [
      { enunciado: 'Se o mínimo exigido for maior que o máximo permitido, o sistema tem solução:', opcoes: ['Vazia (S = ∅)', 'Infinita', 'Única', 'Negativa'], correta: 0, explicacao: 'Não existe faixa possível quando Mín > Máx.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-psi');
    if (!svg) return;
    iniciado = true;
    var rMin = document.getElementById('rng-psi-min'), rMax = document.getElementById('rng-psi-max');
    var vMin = document.getElementById('val-psi-min'), vMax = document.getElementById('val-psi-max');
    var elRes = document.getElementById('psi-res'), camada = document.getElementById('camada-psi-dinamica');
    function desenhar() {
      var pmin = parseInt(rMin.value, 10), pmax = parseInt(rMax.value, 10);
      vMin.textContent = pmin + ' cm'; vMax.textContent = pmax + ' cm';
      var xmin = (pmin - 10) / 2, xmax = (pmax - 10) / 2, ok = xmin <= xmax;
      elRes.innerHTML = ok
        ? '<span style="color:#16a34a;">✓ ' + pmin + ' ≤ 2x + 10 ≤ ' + pmax + ' ⇒ <strong>' + xmin + ' cm ≤ x ≤ ' + xmax + ' cm</strong></span>'
        : '<span style="color:#dc2626;">✕ Faixa vazia (mínimo > máximo)!</span>';
      var h = '<rect x="24" y="28" width="392" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="220" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Retângulo: largura = 5 cm • comprimento = x</text>';
      h += '<rect x="120" y="84" width="200" height="84" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<text x="220" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">' + (ok ? xmin + ' cm ≤ x ≤ ' + xmax + ' cm' : 'S = ∅') + '</text>';
      h += '<text x="108" y="130" text-anchor="end" font-size="13" font-weight="800" fill="#475569">5 cm</text>';
      h += '<text x="220" y="206" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">Perímetro P = 2x + 10 ∈ [' + pmin + ', ' + pmax + ']</text>';
      camada.innerHTML = h;
    }
    [rMin, rMax].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-154-156', titulo: 'Desafio: Faixas de Inequações', banco: BANCO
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
