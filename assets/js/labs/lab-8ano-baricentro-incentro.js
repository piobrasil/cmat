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
      { enunciado: 'Se a mediana AM mede 18 cm e G é o baricentro, quanto mede AG?', opcoes: ['12 cm', '6 cm', '9 cm', '15 cm'], correta: 0, explicacao: 'AG = 2/3 de 18 = 12 cm.' }
    ],
    nivel2: [
      { enunciado: 'O <strong>incentro</strong> está à mesma distância dos 3:', opcoes: ['Lados do triângulo', 'Vértices', 'Pontos médios', 'Ângulos externos'], correta: 0, explicacao: 'É o centro da circunferência inscrita (tangente aos 3 lados).' }
    ],
    nivel3: [
      { enunciado: 'Se GM = 5 cm (do baricentro ao ponto médio), quanto mede a mediana inteira AM?', opcoes: ['15 cm', '10 cm', '20 cm', '7,5 cm'], correta: 0, explicacao: 'AG = 10 cm ⇒ AM = 10 + 5 = 15 cm.' }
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
