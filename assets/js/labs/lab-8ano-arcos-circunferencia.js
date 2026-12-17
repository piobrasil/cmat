/* =========================================================================
   CMAT 8º Ano — Laboratório: Arcos e Circunferências (Mód. 164)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Se o ângulo central AÔB mede <strong>80°</strong>, quanto mede o arco menor AB?', opcoes: ['80°', '40°', '160°', '280°'], correta: 0, explicacao: 'A medida do arco é igual à do ângulo central!' },
      { enunciado: 'No mesmo exemplo (arco menor 80°), quanto mede o <strong>arco maior</strong> AB?', opcoes: ['280°', '100°', '180°', '160°'], correta: 0, explicacao: '360° − 80° = 280°.' }
    ],
    nivel2: [
      { enunciado: 'Em uma circunferência de raio 10 cm, qual é o comprimento de um arco de 72°?', opcoes: ['4π cm', '2π cm', '10π cm', '5π cm'], correta: 0, explicacao: '(72/360) · 20π = (1/5)·20π = 4π cm.' }
    ],
    nivel3: [
      { enunciado: 'Uma semicircunferência corresponde sempre a um arco de:', opcoes: ['180°', '90°', '360°', '270°'], correta: 0, explicacao: 'Metade de 360° = 180°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ac');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-ac-a'), val = document.getElementById('val-ac-a');
    var elRes = document.getElementById('ac-res'), camada = document.getElementById('camada-ac-dinamica');
    function desenhar() {
      var a = parseInt(rng.value, 10), comp = 360 - a;
      val.textContent = a + '°';
      elRes.innerHTML = 'Arco destacado: <strong>' + a + '°</strong> • Restante: <strong>' + comp + '°</strong> (fração: ' + (a / 360 * 100).toFixed(1).replace('.', ',') + '%)';
      var cx = 220, cy = 140, R = 90, rad = (a * Math.PI) / 180;
      var x1 = cx + R, y1 = cy, x2 = cx + R * Math.cos(-rad), y2 = cy + R * Math.sin(-rad), lg = a > 180 ? 1 : 0;
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>';
      h += '<path d="M ' + x1 + ' ' + y1 + ' A ' + R + ' ' + R + ' 0 ' + lg + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="#2563eb" stroke-width="5"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#475569" stroke-width="1.8"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#475569" stroke-width="1.8"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/>';
      h += '<text x="' + cx + '" y="26" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e40af">Ângulo central = Arco = ' + a + '°</text>';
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
            idAtividade: 'lab-8ef-l08-mod-164', titulo: 'Desafio: Arcos e Circunferências', banco: BANCO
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
