/* =========================================================================
   CMAT 8º Ano — Laboratório: Possibilidades e Probabilidades (Mód. 172–175)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Numa urna com 5 azuis, 3 vermelhas e 2 verdes, P(vermelha) é:', opcoes: ['30% (3/10)', '3%', '50%', '20%'], correta: 0, explicacao: '3 / 10 = 0,30 = 30%.' },
      { enunciado: 'Se a chance de chover é 35%, a chance de <strong>NÃO chover</strong> é:', opcoes: ['65%', '35%', '75%', '55%'], correta: 0, explicacao: '100% − 35% = 65%.' }
    ],
    nivel2: [
      { enunciado: 'Ao lançar um dado comum de 6 faces, a probabilidade de sair número primo {2, 3, 5} é:', opcoes: ['1/2 (50%)', '1/3', '2/3', '1/6'], correta: 0, explicacao: '3 / 6 = 1/2 = 50%.' }
    ],
    nivel3: [
      { enunciado: 'Qual valor <strong>NUNCA</strong> pode ser uma probabilidade?', opcoes: ['1,2 (120%)', '0', '1', '0,05'], correta: 0, explicacao: 'Toda probabilidade está entre 0 e 1 (0% a 100%).' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-prb');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-prb-a'), rV = document.getElementById('rng-prb-v'), rG = document.getElementById('rng-prb-g');
    var vA = document.getElementById('val-prb-a'), vV = document.getElementById('val-prb-v'), vG = document.getElementById('val-prb-g');
    var elRes = document.getElementById('prb-res'), camada = document.getElementById('camada-prb-dinamica');
    function desenhar() {
      var a = parseInt(rA.value, 10), v = parseInt(rV.value, 10), g = parseInt(rG.value, 10), tot = a + v + g;
      vA.textContent = a; vV.textContent = v; vG.textContent = g;
      elRes.innerHTML = 'Total=' + tot + ' • Azul: ' + (a / tot * 100).toFixed(1).replace('.', ',') + '% • Verm.: ' + (v / tot * 100).toFixed(1).replace('.', ',') + '% • Verde: ' + (g / tot * 100).toFixed(1).replace('.', ',') + '%';
      var h = '<rect x="30" y="24" width="380" height="222" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>';
      var balls = [];
      for (var i = 0; i < a; i++) balls.push('#2563eb');
      for (var j = 0; j < v; j++) balls.push('#dc2626');
      for (var k = 0; k < g; k++) balls.push('#16a34a');
      balls.forEach(function (cor, idx) {
        var col = idx % 10, row = Math.floor(idx / 10);
        h += '<circle cx="' + (66 + col * 34) + '" cy="' + (74 + row * 42) + '" r="13" fill="' + cor + '" stroke="#fff" stroke-width="1.8"/>';
      });
      h += '<text x="220" y="232" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">Espaço amostral n(Ω) = ' + tot + ' bolinhas</text>';
      camada.innerHTML = h;
    }
    [rA, rV, rG].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l09-mod-172-175', titulo: 'Desafio: Probabilidades', banco: BANCO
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
