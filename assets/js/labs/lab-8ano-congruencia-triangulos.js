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
      { enunciado: 'Dois triângulos com dois lados iguais e o ângulo entre eles igual são congruentes por:', opcoes: ['LAL', 'LLL', 'ALA', 'LAAₒ'], correta: 0, explicacao: 'Lado – Ângulo compreendido – Lado (LAL).' },
      { enunciado: 'Dois triângulos com os três lados respectivamente congruentes são congruentes pelo caso:', opcoes: ['LAL', 'LLL', 'ALA', 'AAA'], correta: 1, explicacao: 'Lado – Lado – Lado (LLL) garante congruência total.' },
      { enunciado: 'Dois triângulos com dois ângulos congruentes e o lado <strong>entre eles</strong> congruente são congruentes pelo caso:', opcoes: ['LLL', 'LAL', 'ALA', 'LAAₒ'], correta: 2, explicacao: 'Ângulo – Lado compreendido – Ângulo (ALA).' },
      { enunciado: 'Quando dois triângulos são congruentes (ΔABC ≡ ΔDEF), seus perímetros são:', opcoes: ['Diferentes', 'Um o dobro do outro', 'Impossível comparar', 'Iguais'], correta: 3, explicacao: 'Triângulos congruentes têm lados correspondentes de mesma medida, logo mesmo perímetro.' }
    ],
    nivel2: [
      { enunciado: 'Se ΔABC ≡ ΔDEF com AB = 2x + 3 e DE = 11, quanto vale x?', opcoes: ['4', '7', '5', '8'], correta: 0, explicacao: '2x + 3 = 11 ⇒ x = 4.' },
      { enunciado: 'Se ΔABC ≡ ΔMNP, com <strong>AC = 14 cm</strong>, <strong>BC = 10 cm</strong> e <strong>MP = 3x + 2</strong>, quanto vale <strong>x</strong>?', opcoes: ['4', '3', '5', '6'], correta: 0, explicacao: 'Pela correspondência dos vértices, AC = MP ⇒ 3x + 2 = 14 ⇒ x = 4.' },
      { enunciado: 'Dois triângulos retângulos são congruentes pelo caso especial quando têm congruentes:', opcoes: ['Apenas os dois ângulos agudos', 'A hipotenusa e um cateto', 'Apenas a soma dos lados', 'Um ângulo agudo apenas'], correta: 1, explicacao: 'No triângulo retângulo, hipotenusa e um cateto determinam o outro cateto por Pitágoras.' },
      { enunciado: 'Se ΔABC ≡ ΔXYZ, com <strong>AB = 7 cm</strong>, <strong>BC = 9 cm</strong> e perímetro de ΔXYZ igual a <strong>24 cm</strong>, quanto mede <strong>XZ</strong>?', opcoes: ['7 cm', '9 cm', '8 cm', '16 cm'], correta: 2, explicacao: 'Os perímetros são iguais: AC = XZ = 24 − 7 − 9 = 8 cm.' },
      { enunciado: 'No caso <strong>LAAₒ</strong> (lado, ângulo adjacente, ângulo oposto), quais elementos são comparados entre os dois triângulos?', opcoes: ['2 lados e 1 ângulo', '3 ângulos', '3 lados', '1 lado e 2 ângulos'], correta: 3, explicacao: 'São usados 1 lado, 1 ângulo adjacente a ele e o ângulo oposto ao lado.' }
    ],
    nivel3: [
      { enunciado: 'Em ΔABC ≡ ΔPQR, se Â = 45° e B̂ = 75°, quanto mede R̂?', opcoes: ['60°', '45°', '75°', '120°'], correta: 0, explicacao: 'R̂ = Ĉ = 180° − 45° − 75° = 60°.' },
      { enunciado: 'Se ΔABC ≡ ΔDEF, com <strong>Â = 2x + 10°</strong>, <strong>B̂ = 3x − 20°</strong> e <strong>F̂ = 70°</strong>, quanto mede o ângulo <strong>Ê</strong>?', opcoes: ['52°', '24°', '58°', '70°'], correta: 0, explicacao: 'Ĉ = F̂ = 70° ⇒ Â + B̂ = 110° ⇒ 5x − 10° = 110° ⇒ x = 24° ⇒ Ê = B̂ = 3(24°) − 20° = 52°.' },
      { enunciado: 'Num paralelogramo ABCD, a diagonal AC o divide em ΔABC e ΔCDA. Como AB // CD e BC // AD, os dois pares de ângulos alternos internos junto a AC são congruentes. Qual caso prova que ΔABC ≡ ΔCDA?', opcoes: ['AAA', 'ALA', 'LAAₒ apenas', 'Nenhum caso'], correta: 1, explicacao: 'O lado AC é comum e está entre os dois pares de ângulos alternos internos congruentes (caso ALA).' },
      { enunciado: 'Sabe-se que ΔABC ≡ ΔDEF. Se <strong>AB = 3x + 2</strong>, <strong>DE = 14</strong>, <strong>BC = 2y − 1</strong> e <strong>EF = 9</strong>, quanto vale <strong>x + y</strong>?', opcoes: ['7', '8', '9', '10'], correta: 2, explicacao: 'AB = DE ⇒ 3x + 2 = 14 ⇒ x = 4. BC = EF ⇒ 2y − 1 = 9 ⇒ y = 5. Assim, x + y = 9.' }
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
