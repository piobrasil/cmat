/* =========================================================================
   CMAT 8º Ano — Laboratório: Quadriláteros Inscritíveis (Mód. 168)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Em um quadrilátero inscrito em uma circunferência, os ângulos opostos somam:', opcoes: ['180°', '360°', '90°', '270°'], correta: 0, explicacao: 'Â + Ĉ = 180° e B̂ + D̂ = 180°.' },
      { enunciado: 'Se Â = 75° num quadrilátero inscrito, quanto mede o ângulo oposto Ĉ?', opcoes: ['105°', '75°', '115°', '90°'], correta: 0, explicacao: '180° − 75° = 105°.' }
    ],
    nivel2: [
      { enunciado: 'Qual destes quadriláteros é <strong>SEMPRE</strong> inscritível?', opcoes: ['Retângulo', 'Losango não quadrado', 'Paralelogramo qualquer', 'Trapézio escaleno'], correta: 0, explicacao: 'No retângulo, 90° + 90° = 180°!' }
    ],
    nivel3: [
      { enunciado: 'Num quadrilátero inscrito, Â = 2x + 10° e Ĉ = x + 20°. Quanto vale x?', opcoes: ['50°', '60°', '40°', '70°'], correta: 0, explicacao: '3x + 30° = 180° ⇒ x = 50°.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-qi');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-qi-a'), rB = document.getElementById('rng-qi-b');
    var vA = document.getElementById('val-qi-a'), vB = document.getElementById('val-qi-b');
    var elRes = document.getElementById('qi-res'), camada = document.getElementById('camada-qi-dinamica');
    function desenhar() {
      var a = parseInt(rA.value, 10), b = parseInt(rB.value, 10), c = 180 - a, d = 180 - b;
      vA.textContent = a + '°'; vB.textContent = b + '°';
      elRes.innerHTML = 'Â(' + a + '°) + Ĉ(' + c + '°) = <strong>180°</strong> &nbsp;•&nbsp; B̂(' + b + '°) + D̂(' + d + '°) = <strong>180°</strong>';
      var h = '<circle cx="220" cy="140" r="96" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>';
      h += '<polygon points="152,72 288,72 308,180 140,192" fill="#dbeafe" fill-opacity="0.65" stroke="#1e40af" stroke-width="2.5"/>';
      h += '<text x="132" y="68" font-size="12.5" font-weight="800" fill="#1e40af">A: ' + a + '°</text>';
      h += '<text x="294" y="68" font-size="12.5" font-weight="800" fill="#6d28d9">B: ' + b + '°</text>';
      h += '<text x="314" y="190" font-size="12.5" font-weight="800" fill="#1e40af">C: ' + c + '°</text>';
      h += '<text x="128" y="206" text-anchor="end" font-size="12.5" font-weight="800" fill="#6d28d9">D: ' + d + '°</text>';
      camada.innerHTML = h;
    }
    [rA, rB].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-168', titulo: 'Desafio: Quadriláteros Inscritíveis', banco: BANCO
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
