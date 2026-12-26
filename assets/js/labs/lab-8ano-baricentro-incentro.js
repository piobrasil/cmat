/* =========================================================================
   CMAT 8º Ano — Laboratório: Baricentro e Incentro (Mód. 127–128)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'O ponto de encontro das 3 medianas chama-se:', opcoes: ['Baricentro (G)', 'Incentro (I)', 'Circuncentro (O)', 'Ortocentro (H)'], correta: 0, explicacao: 'Medianas se cruzam no Baricentro.' },
      { enunciado: 'Se a mediana AM mede 18 cm e G é o baricentro, quanto mede AG?', opcoes: ['12 cm', '6 cm', '9 cm', '15 cm'], correta: 0, explicacao: 'AG = 2/3 de 18 = 12 cm.' },
      { enunciado: 'O <strong>incentro (I)</strong> é o ponto de encontro das 3:', opcoes: ['Alturas', 'Bissetrizes internas', 'Mediatrizes', 'Medianas'], correta: 1, explicacao: 'As três bissetrizes internas concorrem no incentro.' },
      { enunciado: 'O baricentro divide cada mediana na razão (do vértice ao ponto médio):', opcoes: ['1 : 1', '3 : 1', '2 : 1', '3 : 2'], correta: 2, explicacao: 'A distância do vértice ao baricentro é o dobro da distância do baricentro ao ponto médio.' },
      { enunciado: 'Em qualquer triângulo, onde se localizam o baricentro (G) e o incentro (I)?', opcoes: ['Sempre no exterior', 'Um dentro e um fora', 'Sempre sobre um lado', 'Sempre no interior do triângulo'], correta: 3, explicacao: 'Em todo triângulo (acutângulo, retângulo ou obtusângulo), G e I são internos.' }
    ],
    nivel2: [
      { enunciado: 'O <strong>incentro</strong> está à mesma distância dos 3:', opcoes: ['Lados do triângulo', 'Vértices', 'Pontos médios', 'Ângulos externos'], correta: 0, explicacao: 'É o centro da circunferência inscrita (tangente aos 3 lados).' },
      { enunciado: 'Em um triângulo ABC, a mediana BN mede <strong>24 cm</strong> e G é o baricentro. Quanto mede GN (do baricentro ao lado)?', opcoes: ['8 cm', '16 cm', '12 cm', '6 cm'], correta: 0, explicacao: 'GN = 1/3 da mediana: 24 ÷ 3 = 8 cm.' },
      { enunciado: 'Se a distância do incentro (I) ao lado AB é <strong>4,5 cm</strong>, qual é a distância de I ao lado BC?', opcoes: ['9 cm', '4,5 cm', '2,25 cm', 'Depende dos lados'], correta: 1, explicacao: 'O incentro é equidistante dos 3 lados (é o centro do círculo inscrito).' },
      { enunciado: 'Se o baricentro G está a <strong>14 cm</strong> do vértice C (CG = 14 cm), quanto mede a parte GP da mediana até o lado oposto?', opcoes: ['28 cm', '14 cm', '7 cm', '21 cm'], correta: 2, explicacao: 'Como CG : GP = 2 : 1, temos GP = 14 ÷ 2 = 7 cm.' },
      { enunciado: 'A circunferência que tem centro no <strong>incentro</strong> e é tangente aos 3 lados do triângulo chama-se:', opcoes: ['Circunscrita', 'Ex-inscrita', 'Ortogonal', 'Inscrita'], correta: 3, explicacao: 'A circunferência tangente internamente aos 3 lados é a circunferência inscrita.' }
    ],
    nivel3: [
      { enunciado: 'Se GM = 5 cm (do baricentro ao ponto médio), quanto mede a mediana inteira AM?', opcoes: ['15 cm', '10 cm', '20 cm', '7,5 cm'], correta: 0, explicacao: 'AG = 10 cm ⇒ AM = 10 + 5 = 15 cm.' },
      { enunciado: 'Em um triângulo ABC, as partes de uma mediana divididas pelo baricentro G medem <strong>AG = 3x + 2</strong> e <strong>GM = x + 3</strong>. Quanto mede a mediana inteira <strong>AM</strong>?', opcoes: ['21', '14', '7', '18'], correta: 0, explicacao: 'AG = 2 · GM ⇒ 3x + 2 = 2(x + 3) ⇒ x = 4. Assim, AG = 14, GM = 7 e AM = 14 + 7 = 21.' },
      { enunciado: 'Em um triângulo retângulo de catetos <strong>6 cm</strong> e <strong>8 cm</strong> (hipotenusa 10 cm), qual é o raio da circunferência inscrita (distância do incentro a cada lado)?', opcoes: ['3 cm', '2 cm', '4 cm', '5 cm'], correta: 1, explicacao: 'Área = (6 · 8) ÷ 2 = 24 cm² e semiperímetro p = (6 + 8 + 10) ÷ 2 = 12 cm. Logo, r = Área ÷ p = 24 ÷ 12 = 2 cm.' },
      { enunciado: 'Num triângulo ABC, as medianas AM e BN cruzam-se no baricentro G. Se <strong>AG = 12 cm</strong> e <strong>GN = 5 cm</strong>, qual é a soma <strong>AM + BN</strong>?', opcoes: ['17 cm', '27 cm', '33 cm', '34 cm'], correta: 2, explicacao: 'GM = 12 ÷ 2 = 6 cm ⇒ AM = 18 cm. BG = 2 · 5 = 10 cm ⇒ BN = 15 cm. Portanto, AM + BN = 18 + 15 = 33 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-bi');
    if (!svg) return;
    iniciado = true;
    var pt = 'baricentro', elRes = document.getElementById('bi-res'), camada = document.getElementById('camada-bi-dinamica');
    function desenhar() {
      var A = [210, 42], B = [90, 224], C = [350, 224];
      var h = '<polygon points="210,42 90,224 350,224" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>';
      if (pt === 'baricentro') {
        var gx = (A[0] + B[0] + C[0]) / 3, gy = (A[1] + B[1] + C[1]) / 3;
        var mBC = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], mAC = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], mAB = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        h += '<line x1="210" y1="42" x2="' + mBC[0] + '" y2="' + mBC[1] + '" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>';
        h += '<line x1="90" y1="224" x2="' + mAC[0] + '" y2="' + mAC[1] + '" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>';
        h += '<line x1="350" y1="224" x2="' + mAB[0] + '" y2="' + mAB[1] + '" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>';
        h += '<circle cx="' + gx.toFixed(1) + '" cy="' + gy.toFixed(1) + '" r="6.5" fill="#dc2626"/>';
        h += '<text x="' + (gx + 10).toFixed(1) + '" y="' + (gy - 6).toFixed(1) + '" font-size="13" font-weight="800" fill="#dc2626">G (2:1)</text>';
        elRes.textContent = 'Baricentro (G): encontro das medianas • Razão AG : GM = 2 : 1.';
      } else {
        var a = Math.hypot(B[0] - C[0], B[1] - C[1]), b = Math.hypot(A[0] - C[0], A[1] - C[1]), c = Math.hypot(A[0] - B[0], A[1] - B[1]);
        var per = a + b + c, ix = (a * A[0] + b * B[0] + c * C[0]) / per, iy = (a * A[1] + b * B[1] + c * C[1]) / per;
        var area = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2, r = (2 * area) / per;
        h += '<circle cx="' + ix.toFixed(1) + '" cy="' + iy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#dcfce7" fill-opacity="0.6" stroke="#16a34a" stroke-width="2.2"/>';
        h += '<circle cx="' + ix.toFixed(1) + '" cy="' + iy.toFixed(1) + '" r="6" fill="#15803d"/>';
        h += '<text x="' + (ix + 10).toFixed(1) + '" y="' + (iy - 4).toFixed(1) + '" font-size="13" font-weight="800" fill="#15803d">I (Incentro)</text>';
        elRes.textContent = 'Incentro (I): encontro das bissetrizes • Centro do círculo inscrito!';
      }
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-bi').forEach(function (b) {
      b.addEventListener('click', function () {
        pt = b.getAttribute('data-pt');
        document.querySelectorAll('.btn-bi').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l07-mod-127-128', titulo: 'Desafio: Baricentro e Incentro', banco: BANCO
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
