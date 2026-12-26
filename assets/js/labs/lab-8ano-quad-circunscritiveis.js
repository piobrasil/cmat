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
      { enunciado: 'Se AB = 9, CD = 15 e BC = 12, quanto mede AD?', opcoes: ['12', '15', '9', '18'], correta: 0, explicacao: '9 + 15 = 12 + AD ⇒ AD = 12.' },
      { enunciado: 'Em um quadrilátero circunscrito ABCD, se <strong>AB = 7</strong>, <strong>CD = 11</strong> e <strong>BC = 8</strong>, quanto mede AD?', opcoes: ['9', '10', '12', '8'], correta: 1, explicacao: '7 + 11 = 8 + AD ⇒ 18 = 8 + AD ⇒ AD = 10.' },
      { enunciado: 'Se um quadrilátero é circunscrito e a soma de dois lados opostos é <strong>18 cm</strong>, qual é a soma dos outros dois lados opostos?', opcoes: ['9 cm', '36 cm', '18 cm', '12 cm'], correta: 2, explicacao: 'Pelo Teorema de Pitot, a soma dos dois pares de lados opostos é igual: 18 cm.' },
      { enunciado: 'Um quadrado de lado <strong>6 cm</strong> é circunscritível? Qual é o raio da circunferência inscrita?', opcoes: ['Sim; raio 6 cm', 'Não é circunscritível', 'Sim; raio 12 cm', 'Sim; raio 3 cm'], correta: 3, explicacao: 'O quadrado satisfaz Pitot (6 + 6 = 6 + 6) e o raio inscrito vale metade do lado: 6 ÷ 2 = 3 cm.' }
    ],
    nivel2: [
      { enunciado: 'Se AB + CD = 22 cm num quadrilátero circunscrito, qual é o seu perímetro?', opcoes: ['44 cm', '22 cm', '33 cm', '11 cm'], correta: 0, explicacao: 'Perímetro = 2 · 22 = 44 cm.' },
      { enunciado: 'Um quadrilátero circunscritível tem lados opostos medindo <strong>x + 2</strong> e <strong>10</strong>, e os outros dois lados opostos medem <strong>8</strong> e <strong>9</strong>. Quanto vale x?', opcoes: ['5', '7', '6', '4'], correta: 0, explicacao: '(x + 2) + 10 = 8 + 9 ⇒ x + 12 = 17 ⇒ x = 5.' },
      { enunciado: 'Um trapézio isósceles circunscrito tem bases <strong>6 cm</strong> e <strong>14 cm</strong>. Quanto mede cada lado oblíquo?', opcoes: ['8 cm', '10 cm', '12 cm', '7 cm'], correta: 1, explicacao: 'Por Pitot: L + L = 6 + 14 ⇒ 2L = 20 ⇒ L = 10 cm.' },
      { enunciado: 'Qual destes quadriláteros <strong>NÃO</strong> pode ser circunscrito a uma circunferência?', opcoes: ['Quadrado de lado 5', 'Losango de lado 8', 'Retângulo de lados 4 e 7', 'Trapézio isósceles de bases 4 e 10 e lados 7'], correta: 2, explicacao: 'No retângulo 4×7: 4 + 4 = 8 ≠ 7 + 7 = 14, violando o Teorema de Pitot.' },
      { enunciado: 'O perímetro de um quadrilátero circunscrito é <strong>56 cm</strong>. Se AB = 12 cm, quanto mede o lado oposto CD?', opcoes: ['14 cm', '28 cm', '18 cm', '16 cm'], correta: 3, explicacao: 'AB + CD = 56 ÷ 2 = 28 cm ⇒ CD = 28 − 12 = 16 cm.' }
    ],
    nivel3: [
      { enunciado: 'Qual quadrilátero é <strong>SEMPRE</strong> circunscritível a uma circunferência?', opcoes: ['Losango', 'Retângulo não quadrado', 'Trapézio escaleno', 'Paralelogramo qualquer'], correta: 0, explicacao: 'No losango todos os 4 lados são iguais: L + L = L + L ✓!' },
      { enunciado: 'Um trapézio retângulo circunscrito tem bases <strong>6 cm</strong> e <strong>12 cm</strong> e altura <strong>8 cm</strong>. Quanto mede o lado oblíquo?', opcoes: ['10 cm', '9 cm', '8 cm', '11 cm'], correta: 0, explicacao: 'Por Pitot: 6 + 12 = 8 + L ⇒ 18 = 8 + L ⇒ L = 10 cm (e 8² + 6² = 10² confirma).' },
      { enunciado: 'Um quadrilátero circunscritível ABCD tem lados consecutivos AB = <strong>x + 3</strong>, BC = <strong>2x</strong>, CD = <strong>3x − 1</strong> e DA = <strong>10</strong>. Qual é o valor de x?', opcoes: ['3', '4', '5', '6'], correta: 1, explicacao: 'Por Pitot: (x + 3) + (3x − 1) = 2x + 10 ⇒ 4x + 2 = 2x + 10 ⇒ 2x = 8 ⇒ x = 4.' },
      { enunciado: 'Em um trapézio isósceles circunscrito a uma circunferência, o perímetro é <strong>40 cm</strong> e a base maior mede <strong>14 cm</strong>. Qual é a medida da base menor?', opcoes: ['4 cm', '8 cm', '6 cm', '10 cm'], correta: 2, explicacao: 'Pelo Teorema de Pitot, a soma das bases é metade do perímetro: 40 ÷ 2 = 20 cm ⇒ base menor = 20 − 14 = 6 cm.' }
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
