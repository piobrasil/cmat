/* =========================================================================
   CMAT 8º Ano — Laboratório: Cevianas e Triângulo Isósceles (Mód. 125–126)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual ceviana liga um vértice ao ponto médio do lado oposto?', opcoes: ['Mediana', 'Altura', 'Bissetriz', 'Diagonal'], correta: 0, explicacao: 'Mediana liga o vértice ao ponto médio.' },
      { enunciado: 'Em relação à base de um triângulo isósceles, mediana, bissetriz e altura:', opcoes: ['Coincidem num único segmento', 'São paralelas', 'Nunca se tocam', 'Formam 60°'], correta: 0, explicacao: 'Pela simetria do isósceles, as três cevianas relativas à base coincidem!' }
    ],
    nivel2: [
      { enunciado: 'Num triângulo isósceles de base 16 cm e ângulo do vértice 40°, a altura divide a base em:', opcoes: ['8 cm e 8 cm', '10 cm e 6 cm', '12 cm e 4 cm', '16 cm e 0 cm'], correta: 0, explicacao: 'A altura também é mediana: divide 16 cm ao meio (8 e 8).' }
    ],
    nivel3: [
      { enunciado: 'No mesmo triângulo (vértice 40°), cada metade do ângulo do vértice dividida pela altura mede:', opcoes: ['20°', '40°', '70°', '35°'], correta: 0, explicacao: 'A altura também é bissetriz: 40° ÷ 2 = 20°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cv');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-cv-x'), val = document.getElementById('val-cv-x');
    var elRes = document.getElementById('cv-res'), camada = document.getElementById('camada-cv-dinamica');
    function desenhar() {
      var dx = parseInt(rng.value, 10), ax = 220 + dx, ay = 52, bx = 80, by = 220, cx = 360, cy = 220;
      var iso = (dx === 0);
      val.textContent = iso ? '0 (Isósceles!)' : (dx > 0 ? '+' + dx : String(dx)) + ' (Escaleno)';
      elRes.innerHTML = iso
        ? '<span style="color:#16a34a;">✓ Triângulo Isósceles: Altura, Mediana e Bissetriz COINCIDEM!</span>'
        : 'Escaleno: <span style="color:#dc2626;">Altura (90°)</span>, <span style="color:#2563eb;">Mediana (meio)</span> e <span style="color:#7c3aed;">Bissetriz</span> se separam!';
      var mx = (bx + cx) / 2;
      var l1 = Math.hypot(ax - bx, ay - by), l2 = Math.hypot(ax - cx, ay - cy);
      var bxBis = (l2 * bx + l1 * cx) / (l1 + l2);
      var h = '<polygon points="' + ax + ',' + ay + ' ' + bx + ',' + by + ' ' + cx + ',' + cy + '" fill="#eff6ff" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + ax + '" y2="' + by + '" stroke="#dc2626" stroke-width="2.4"/>';
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + mx + '" y2="' + by + '" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>';
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bxBis.toFixed(1) + '" y2="' + by + '" stroke="#7c3aed" stroke-width="2.2"/>';
      h += '<circle cx="' + ax + '" cy="' + ay + '" r="5" fill="#0f172a"/>';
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-125-126', titulo: 'Desafio: Cevianas e Isósceles', banco: BANCO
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
