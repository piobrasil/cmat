/* =========================================================================
   CMAT 8º Ano — Laboratório: Duas Circunferências (Mód. 161)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Com R = 6, r = 3 e distância d = 9 (d = R + r), as circunferências são:', opcoes: ['Tangentes externas', 'Secantes', 'Externas', 'Tangentes internas'], correta: 0, explicacao: 'd = R + r ⇒ tangentes externas (1 ponto).' },
      { enunciado: 'Quando <strong>d = 0</strong> (mesmo centro), elas são:', opcoes: ['Concêntricas', 'Secantes', 'Externas', 'Tangentes'], correta: 0, explicacao: 'Mesmo centro = concêntricas!' }
    ],
    nivel2: [
      { enunciado: 'Com R = 8, r = 5 e d = 10, a posição relativa é:', opcoes: ['Secantes (2 pontos)', 'Externas', 'Internas', 'Tangentes'], correta: 0, explicacao: 'R − r = 3 < 10 < 13 = R + r ⇒ secantes.' }
    ],
    nivel3: [
      { enunciado: 'Com R = 6, r = 3 e d = 3 (d = R − r), as circunferências são:', opcoes: ['Tangentes internas', 'Tangentes externas', 'Secantes', 'Concêntricas'], correta: 0, explicacao: 'd = R − r ⇒ tangentes internas.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dc');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-dc-d'), val = document.getElementById('val-dc-d');
    var elRes = document.getElementById('dc-res'), camada = document.getElementById('camada-dc-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), R = 6, r = 3, sc = 13, c1x = 160, cy = 140, c2x = c1x + d * sc;
      val.textContent = d + ' cm';
      var cls = d === 0 ? 'CONCÊNTRICAS (d = 0)' : (d < 3 ? 'INTERNAS (0 < d < R − r)' : (d === 3 ? 'TANGENTES INTERNAS (d = R − r)' : (d < 9 ? 'SECANTES (R − r < d < R + r)' : (d === 9 ? 'TANGENTES EXTERNAS (d = R + r)' : 'EXTERNAS (d > R + r)'))));
      elRes.textContent = cls;
      var h = '<circle cx="' + c1x + '" cy="' + cy + '" r="' + (R * sc) + '" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<circle cx="' + c2x + '" cy="' + cy + '" r="' + (r * sc) + '" fill="#ede9fe" fill-opacity="0.55" stroke="#7c3aed" stroke-width="2.5"/>';
      h += '<line x1="' + c1x + '" y1="' + cy + '" x2="' + c2x + '" y2="' + cy + '" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3"/>';
      h += '<circle cx="' + c1x + '" cy="' + cy + '" r="4" fill="#2563eb"/><circle cx="' + c2x + '" cy="' + cy + '" r="4" fill="#7c3aed"/>';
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
            idAtividade: 'lab-8ef-l08-mod-161', titulo: 'Desafio: Duas Circunferências', banco: BANCO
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
