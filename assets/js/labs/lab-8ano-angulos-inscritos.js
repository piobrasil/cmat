/* =========================================================================
   CMAT 8º Ano — Laboratório: Ângulos Inscritos (Mód. 165–166)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Se o ângulo central mede <strong>100°</strong>, o ângulo inscrito no mesmo arco mede:', opcoes: ['50°', '100°', '200°', '80°'], correta: 0, explicacao: 'Inscrito = metade do central (100° ÷ 2 = 50°).' },
      { enunciado: 'Se um ângulo inscrito mede <strong>38°</strong>, quanto mede o arco correspondente?', opcoes: ['76°', '19°', '38°', '142°'], correta: 0, explicacao: 'Arco = dobro do inscrito (2 · 38° = 76°).' }
    ],
    nivel2: [
      { enunciado: 'Um ângulo de segmento (corda + tangente) que enxerga um arco de 130° mede:', opcoes: ['65°', '130°', '260°', '50°'], correta: 0, explicacao: 'Mesma regra da metade: 130° ÷ 2 = 65°.' }
    ],
    nivel3: [
      { enunciado: 'Se o ângulo central mede <strong>2x + 10°</strong> e o inscrito no mesmo arco mede <strong>45°</strong>, x vale:', opcoes: ['40°', '35°', '45°', '20°'], correta: 0, explicacao: '2x + 10° = 90° ⇒ x = 40°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ai');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-ai-a'), val = document.getElementById('val-ai-a');
    var elRes = document.getElementById('ai-res'), camada = document.getElementById('camada-ai-dinamica');
    function desenhar() {
      var a = parseInt(rng.value, 10), ins = a / 2;
      val.textContent = a + '°';
      elRes.innerHTML = 'Central = <strong>' + a + '°</strong> &nbsp;•&nbsp; Inscrito = <strong>' + ins + '°</strong> (sempre metade!)';
      var cx = 220, cy = 144, R = 90, half = (a / 2) * Math.PI / 180;
      var ax = cx - R * Math.sin(half), ay = cy + R * Math.cos(half);
      var bx = cx + R * Math.sin(half), by = cy + R * Math.cos(half);
      var vx = cx, vy = cy - R;
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="#94a3b8" stroke-width="2"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#2563eb" stroke-width="2.2"/>';
      h += '<line x1="' + vx + '" y1="' + vy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"/>';
      h += '<line x1="' + vx + '" y1="' + vy + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.4"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#2563eb"/><circle cx="' + vx + '" cy="' + vy + '" r="5" fill="#7c3aed"/>';
      h += '<text x="' + cx + '" y="' + (cy + 26) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e40af">' + a + '°</text>';
      h += '<text x="' + vx + '" y="' + (vy - 10) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Inscrito = ' + ins + '°</text>';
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
            idAtividade: 'lab-8ef-l08-mod-165-166', titulo: 'Desafio: Ângulos Inscritos', banco: BANCO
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
