/* =========================================================================
   CMAT 8º Ano — Laboratório: Circunferência, Corda e Diâmetro (Mód. 158)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A maior corda de qualquer circunferência é o:', opcoes: ['Diâmetro (2r)', 'Raio', 'Arco', 'Setor'], correta: 0, explicacao: 'O diâmetro passa pelo centro e mede 2r.' },
      { enunciado: 'Uma circunferência tem raio 5 cm e uma corda está a 3 cm do centro. A corda mede:', opcoes: ['8 cm', '4 cm', '6 cm', '10 cm'], correta: 0, explicacao: 'Metade = √(25−9) = 4 ⇒ corda = 8 cm.' }
    ],
    nivel2: [
      { enunciado: 'Se uma corda está à distância d = 0 do centro (r = 5 cm), seu comprimento é:', opcoes: ['10 cm (diâmetro)', '5 cm', '0 cm', '8 cm'], correta: 0, explicacao: 'Passa pelo centro ⇒ é um diâmetro (2·5 = 10 cm).' }
    ],
    nivel3: [
      { enunciado: 'Uma corda de 12 cm está a 8 cm do centro. Qual é o raio da circunferência?', opcoes: ['10 cm', '14 cm', '20 cm', '6 cm'], correta: 0, explicacao: 'r = √(6² + 8²) = √100 = 10 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cc');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-cc-d'), val = document.getElementById('val-cc-d');
    var elRes = document.getElementById('cc-res'), camada = document.getElementById('camada-cc-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), r = 5, meia = Math.sqrt(r * r - d * d), corda = 2 * meia;
      val.textContent = d + ' cm';
      elRes.innerHTML = (d === 0 ? '<strong>DIÂMETRO!</strong> ' : '') + 'Corda = 2·√(25 − ' + (d * d) + ') = <strong>' + (Number.isInteger(corda) ? corda : corda.toFixed(2).replace('.', ',')) + ' cm</strong>';
      var cx = 220, cy = 140, R = 95, dy = (d / r) * R, dx = (meia / r) * R;
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.6"/>';
      h += '<line x1="' + (cx - dx).toFixed(1) + '" y1="' + (cy + dy).toFixed(1) + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy + dy).toFixed(1) + '" stroke="#dc2626" stroke-width="3.6"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy + dy).toFixed(1) + '" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy + dy).toFixed(1) + '" stroke="#16a34a" stroke-width="2.2"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/><text x="' + (cx - 14) + '" y="' + (cy - 6) + '" font-size="12" font-weight="800" fill="#0f172a">O</text>';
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
            idAtividade: 'lab-8ef-l08-mod-158', titulo: 'Desafio: Corda e Diâmetro', banco: BANCO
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
