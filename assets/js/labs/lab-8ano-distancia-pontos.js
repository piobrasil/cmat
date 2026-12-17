/* =========================================================================
   CMAT 8º Ano — Laboratório: Distância entre Dois Pontos (Mód. 157)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a distância entre <strong>A(0, 0)</strong> e <strong>B(3, 4)</strong>?', opcoes: ['5', '7', '12', '25'], correta: 0, explicacao: '√(3² + 4²) = √25 = 5.' },
      { enunciado: 'Se d(P, O) < r, o ponto P está:', opcoes: ['No interior da circunferência', 'Sobre a circunferência', 'No exterior', 'No centro apenas'], correta: 0, explicacao: 'Menor que o raio ⇒ ponto interno!' }
    ],
    nivel2: [
      { enunciado: 'Calcule a distância entre <strong>A(1, 2)</strong> e <strong>B(7, 10)</strong>:', opcoes: ['10', '14', '8', '6'], correta: 0, explicacao: 'Δx = 6, Δy = 8 ⇒ √(36 + 64) = 10.' }
    ],
    nivel3: [
      { enunciado: 'A distância entre <strong>(−2, 1)</strong> e <strong>(1, 5)</strong> é:', opcoes: ['5', '4', '7', '6'], correta: 0, explicacao: 'Δx = 3, Δy = 4 ⇒ d = 5.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-d2');
    if (!svg) return;
    iniciado = true;
    var rX = document.getElementById('rng-d2-x'), rY = document.getElementById('rng-d2-y');
    var vX = document.getElementById('val-d2-x'), vY = document.getElementById('val-d2-y');
    var elRes = document.getElementById('d2-res'), camada = document.getElementById('camada-d2-dinamica');
    function desenhar() {
      var x = parseInt(rX.value, 10), y = parseInt(rY.value, 10), d = Math.hypot(x, y);
      vX.textContent = x; vY.textContent = y;
      var fmt = Number.isInteger(d) ? String(d) : d.toFixed(2).replace('.', ',');
      elRes.innerHTML = 'd = √(' + x + '² + ' + y + '²) = √' + (x * x + y * y) + ' = <strong>' + fmt + '</strong>';
      var ox = 72, oy = 224, sc = 36;
      var h = '<rect x="52" y="20" width="332" height="224" fill="#fff" stroke="#cbd5e1"/>';
      for (var gx = 0; gx <= 7; gx++) {
        var px = ox + gx * sc;
        h += '<line x1="' + px + '" y1="20" x2="' + px + '" y2="' + oy + '" stroke="#e2e8f0"/>';
        h += '<text x="' + px + '" y="' + (oy + 14) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + gx + '</text>';
      }
      for (var gy = 0; gy <= 5; gy++) {
        var py = oy - gy * sc;
        h += '<line x1="' + ox + '" y1="' + py + '" x2="' + (ox + 7 * sc) + '" y2="' + py + '" stroke="#e2e8f0"/>';
        h += '<text x="' + (ox - 8) + '" y="' + (py + 3) + '" text-anchor="end" font-size="9.5" fill="#475569">' + gy + '</text>';
      }
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 7 * sc) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"/>';
      h += '<line x1="' + ox + '" y1="20" x2="' + ox + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"/>';
      var bx = ox + x * sc, by = oy - y * sc;
      h += '<polygon points="' + ox + ',' + oy + ' ' + bx + ',' + oy + ' ' + bx + ',' + by + '" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + bx + '" y2="' + by + '" stroke="#dc2626" stroke-width="3"/>';
      h += '<circle cx="' + ox + '" cy="' + oy + '" r="5" fill="#0f172a"/><circle cx="' + bx + '" cy="' + by + '" r="6" fill="#7c3aed"/>';
      h += '<text x="' + (bx + 10) + '" y="' + (by - 6) + '" font-size="11.5" font-weight="800" fill="#6d28d9">B(' + x + ', ' + y + ')</text>';
      camada.innerHTML = h;
    }
    [rX, rY].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-157', titulo: 'Desafio: Distância entre Pontos', banco: BANCO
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
