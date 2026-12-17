/* =========================================================================
   CMAT 8º Ano — Laboratório: Reta e Circunferência (Mód. 160)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Quando <strong>d = r</strong>, a reta é:', opcoes: ['Tangente (1 ponto em comum)', 'Secante (2 pontos)', 'Externa (0 pontos)', 'Diâmetro'], correta: 0, explicacao: 'd = r caracteriza a reta tangente.' },
      { enunciado: 'No ponto de tangência, o ângulo entre o raio e a tangente é sempre:', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: 'Raio ⊥ tangente (90°).' }
    ],
    nivel2: [
      { enunciado: 'Uma circunferência tem diâmetro 14 cm. Uma reta a 9 cm do centro é:', opcoes: ['Externa (d > r)', 'Tangente', 'Secante', 'Interna'], correta: 0, explicacao: 'r = 7 cm e d = 9 cm > 7 cm ⇒ externa.' }
    ],
    nivel3: [
      { enunciado: 'Uma reta secante intercepta a circunferência em exatamente:', opcoes: ['2 pontos', '1 ponto', '0 pontos', '3 pontos'], correta: 0, explicacao: 'd < r ⇒ a reta atravessa a circunferência em 2 pontos.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-rc');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-rc-d'), val = document.getElementById('val-rc-d');
    var elRes = document.getElementById('rc-res'), camada = document.getElementById('camada-rc-dinamica');
    function desenhar() {
      var d = parseInt(rng.value, 10), r = 5, sc = 18, cx = 175, cy = 140, rx = cx + d * sc;
      val.textContent = d + ' cm';
      var cor = d < r ? '#2563eb' : (d === r ? '#16a34a' : '#dc2626');
      var txt = d < r ? 'SECANTE (d < r • 2 pontos)' : (d === r ? 'TANGENTE (d = r • 1 ponto, 90°!)' : 'EXTERNA (d > r • 0 pontos)');
      elRes.innerHTML = '<span style="color:' + cor + ';">' + txt + '</span>';
      var h = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * sc) + '" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>';
      h += '<line x1="' + rx + '" y1="24" x2="' + rx + '" y2="256" stroke="' + cor + '" stroke-width="3"/>';
      h += '<line x1="' + cx + '" y1="' + cy + '" x2="' + rx + '" y2="' + cy + '" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>';
      h += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/>';
      if (d === r) h += '<circle cx="' + rx + '" cy="' + cy + '" r="6" fill="#16a34a"/>';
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
            idAtividade: 'lab-8ef-l08-mod-160', titulo: 'Desafio: Reta e Circunferência', banco: BANCO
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
