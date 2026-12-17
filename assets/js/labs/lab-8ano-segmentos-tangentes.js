/* =========================================================================
   CMAT 8º Ano — Laboratório: Segmentos Tangentes (Mód. 162)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Se PA e PB são segmentos tangentes saindo do mesmo ponto P, então:', opcoes: ['PA = PB', 'PA = 2·PB', 'PA + PB = r', 'PA ⊥ PB sempre'], correta: 0, explicacao: 'Segmentos tangentes de um mesmo ponto externo são sempre congruentes!' },
      { enunciado: 'Se PO = 13 cm e o raio é r = 5 cm, quanto mede o segmento tangente PA?', opcoes: ['12 cm', '8 cm', '10 cm', '18 cm'], correta: 0, explicacao: 'PA = √(13² − 5²) = √144 = 12 cm.' }
    ],
    nivel2: [
      { enunciado: 'Se PA = 3x + 2 e PB = x + 12, quanto vale x?', opcoes: ['5', '4', '6', '7'], correta: 0, explicacao: '3x + 2 = x + 12 ⇒ 2x = 10 ⇒ x = 5.' }
    ],
    nivel3: [
      { enunciado: 'Se PA = 8 cm e o raio r = 6 cm, qual é a distância PO?', opcoes: ['10 cm', '14 cm', '12 cm', '7 cm'], correta: 0, explicacao: 'PO = √(8² + 6²) = √100 = 10 cm.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-st2');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-st2-d'), val = document.getElementById('val-st2-d');
    var elRes = document.getElementById('st2-res'), camada = document.getElementById('camada-st2-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), r = 5, t = Math.sqrt(d * d - r * r);
      val.textContent = d + ' cm';
      var fmt = Number.isInteger(t) ? String(t) : t.toFixed(2).replace('.', ',');
      elRes.innerHTML = 'PA = PB = √(' + d + '² − 5²) = <strong>' + fmt + ' cm</strong>';
      var ox = 135, oy = 140, R = 64, px = ox + (d / 15) * 230, py = oy;
      var ang = Math.acos(R / (px - ox));
      var ax = ox + R * Math.cos(ang), ay = oy - R * Math.sin(ang);
      var bx = ox + R * Math.cos(ang), by = oy + R * Math.sin(ang);
      var h = '<circle cx="' + ox + '" cy="' + oy + '" r="' + R + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#16a34a" stroke-width="3"/>';
      h += '<line x1="' + px.toFixed(1) + '" y1="' + py + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#16a34a" stroke-width="3"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + px.toFixed(1) + '" y2="' + py + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>';
      h += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ax.toFixed(1) + '" y2="' + ay.toFixed(1) + '" stroke="#7c3aed" stroke-width="2"/>';
      h += '<circle cx="' + px.toFixed(1) + '" cy="' + py + '" r="5.5" fill="#dc2626"/><text x="' + (px + 10).toFixed(1) + '" y="' + (py + 4) + '" font-size="13" font-weight="800" fill="#dc2626">P</text>';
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
            idAtividade: 'lab-8ef-l08-mod-162', titulo: 'Desafio: Segmentos Tangentes', banco: BANCO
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
