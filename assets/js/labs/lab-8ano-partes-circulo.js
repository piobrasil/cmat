/* =========================================================================
   CMAT 8º Ano — Laboratório: Partes do Círculo (Mód. 159)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A região limitada por dois raios e um arco (fatia de pizza) chama-se:', opcoes: ['Setor circular', 'Segmento circular', 'Coroa circular', 'Corda'], correta: 0, explicacao: 'Setor circular = 2 raios + arco.' },
      { enunciado: 'A região em anel entre dois círculos concêntricos chama-se:', opcoes: ['Coroa circular', 'Setor circular', 'Segmento circular', 'Diâmetro'], correta: 0, explicacao: 'Coroa circular tem área π(R² − r²).' }
    ],
    nivel2: [
      { enunciado: 'Qual é a área de um setor de 90° e raio 6 cm (em função de π)?', opcoes: ['9π cm²', '36π cm²', '18π cm²', '6π cm²'], correta: 0, explicacao: '(90/360) · π · 36 = 9π cm².' }
    ],
    nivel3: [
      { enunciado: 'Uma coroa circular tem R = 5 cm e r = 3 cm. Sua área é:', opcoes: ['16π cm²', '4π cm²', '8π cm²', '25π cm²'], correta: 0, explicacao: 'π(25 − 9) = 16π cm².' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pc');
    if (!svg) return;
    iniciado = true;
    var pc = 'setor', elRes = document.getElementById('pc-res'), camada = document.getElementById('camada-pc-dinamica');
    function desenhar() {
      var cx = 220, cy = 140, R = 95, h = '';
      if (pc === 'setor') {
        h += '<circle cx="220" cy="140" r="95" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
        h += '<path d="M 220 140 L 315 140 A 95 95 0 0 0 220 45 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.6"/>';
        elRes.textContent = 'Setor Circular: limitado por dois raios e um arco (ex.: 90° = 1/4 do círculo).';
      } else if (pc === 'segmento') {
        h += '<circle cx="220" cy="140" r="95" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
        h += '<path d="M 153 73 A 95 95 0 0 1 287 73 Z" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.6"/>';
        elRes.textContent = 'Segmento Circular: limitado por uma corda e o arco correspondente.';
      } else {
        h += '<circle cx="220" cy="140" r="95" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.6"/>';
        h += '<circle cx="220" cy="140" r="50" fill="#ffffff" stroke="#16a34a" stroke-width="2.4"/>';
        elRes.textContent = 'Coroa Circular: região entre dois círculos concêntricos — Área = π(R² − r²).';
      }
      camada.innerHTML = h;
    }
    document.querySelectorAll('.btn-pc').forEach(function (b) {
      b.addEventListener('click', function () {
        pc = b.getAttribute('data-pc');
        document.querySelectorAll('.btn-pc').forEach(function (x) { x.classList.toggle('ativo', x === b); });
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
            idAtividade: 'lab-8ef-l08-mod-159', titulo: 'Desafio: Partes do Círculo', banco: BANCO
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
