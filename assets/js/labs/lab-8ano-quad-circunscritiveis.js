/* =========================================================================
   CMAT 8º Ano — Laboratório: Quadriláteros Circunscritíveis — Pitot (Mód. 163)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Pelo <strong>Teorema de Pitot</strong>, em um quadrilátero circunscrito ABCD:', opcoes: ['AB + CD = BC + AD', 'Â + Ĉ = 180°', 'AB = BC = CD = AD', 'AC = BD'], correta: 0, explicacao: 'Soma dos lados opostos é igual!' },
      { enunciado: 'Se AB = 9, CD = 15 e BC = 12, quanto mede AD?', opcoes: ['12', '15', '9', '18'], correta: 0, explicacao: '9 + 15 = 12 + AD ⇒ AD = 12.' }
    ],
    nivel2: [
      { enunciado: 'Se AB + CD = 22 cm num quadrilátero circunscrito, qual é o seu perímetro?', opcoes: ['44 cm', '22 cm', '33 cm', '11 cm'], correta: 0, explicacao: 'Perímetro = 2 · 22 = 44 cm.' }
    ],
    nivel3: [
      { enunciado: 'Qual quadrilátero é <strong>SEMPRE</strong> circunscritível a uma circunferência?', opcoes: ['Losango', 'Retângulo não quadrado', 'Trapézio escaleno', 'Paralelogramo qualquer'], correta: 0, explicacao: 'No losango todos os 4 lados são iguais: L + L = L + L ✓!' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pt');
    if (!svg) return;
    iniciado = true;
    var rAB = document.getElementById('rng-pt-ab'), rCD = document.getElementById('rng-pt-cd'), rBC = document.getElementById('rng-pt-bc');
    var vAB = document.getElementById('val-pt-ab'), vCD = document.getElementById('val-pt-cd'), vBC = document.getElementById('val-pt-bc');
    var elRes = document.getElementById('pt-res'), camada = document.getElementById('camada-pt-dinamica');
    function desenhar() {
      var ab = parseInt(rAB.value, 10), cd = parseInt(rCD.value, 10), bc = parseInt(rBC.value, 10);
      var ad = ab + cd - bc;
      vAB.textContent = ab + ' cm'; vCD.textContent = cd + ' cm'; vBC.textContent = bc + ' cm';
      elRes.innerHTML = 'AB + CD = ' + (ab + cd) + ' = BC + AD ⇒ <strong>AD = ' + ad + ' cm</strong> (Perímetro = ' + (2 * (ab + cd)) + ' cm)';
      var h = '<polygon points="145,54 295,54 335,214 105,214" fill="#eff6ff" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<circle cx="220" cy="134" r="78" fill="#dcfce7" fill-opacity="0.55" stroke="#16a34a" stroke-width="2.4"/>';
      h += '<text x="220" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">AB = ' + ab + '</text>';
      h += '<text x="220" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">CD = ' + cd + '</text>';
      h += '<text x="342" y="138" font-size="13" font-weight="800" fill="#7c3aed">BC = ' + bc + '</text>';
      h += '<text x="98" y="138" text-anchor="end" font-size="13" font-weight="800" fill="#15803d">AD = ' + ad + '</text>';
      camada.innerHTML = h;
    }
    [rAB, rCD, rBC].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-163', titulo: 'Desafio: Teorema de Pitot', banco: BANCO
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
