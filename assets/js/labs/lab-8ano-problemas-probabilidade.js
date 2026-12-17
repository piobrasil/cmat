/* =========================================================================
   CMAT 8º Ano — Laboratório: Matriz de Dois Dados (Mód. 178–180)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Ao lançar dois dados comuns, quantos pares ordenados existem no espaço amostral?', opcoes: ['36', '12', '18', '6'], correta: 0, explicacao: '6 · 6 = 36 pares.' },
      { enunciado: 'Qual soma tem a <strong>maior probabilidade</strong> ao lançar dois dados?', opcoes: ['Soma 7 (6/36)', 'Soma 12 (1/36)', 'Soma 2 (1/36)', 'Soma 6 (5/36)'], correta: 0, explicacao: 'Soma 7 tem 6 combinações: (1,6) até (6,1).' }
    ],
    nivel2: [
      { enunciado: 'Qual é a probabilidade de obter <strong>soma 8</strong> em dois dados?', opcoes: ['5/36', '6/36', '4/36', '1/12'], correta: 0, explicacao: '(2,6), (3,5), (4,4), (5,3), (6,2) → 5/36.' }
    ],
    nivel3: [
      { enunciado: 'Lançando duas moedas honestas, qual é a probabilidade de sair <strong>Cara nas duas</strong>?', opcoes: ['1/4 (25%)', '1/2 (50%)', '1/3', '3/4'], correta: 0, explicacao: '(1/2) · (1/2) = 1/4.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dd');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-dd-s'), val = document.getElementById('val-dd-s');
    var elRes = document.getElementById('dd-res'), camada = document.getElementById('camada-dd-dinamica');
    function desenhar() {
      var alvo = parseInt(rng.value, 10), fav = 0;
      val.textContent = alvo;
      var h = '', ox = 114, oy = 32, cell = 34;
      for (var r = 1; r <= 6; r++) {
        h += '<text x="' + (ox - 12) + '" y="' + (oy + (r - 1) * cell + 22) + '" text-anchor="end" font-size="11" font-weight="800" fill="#475569">' + r + '</text>';
        h += '<text x="' + (ox + (r - 1) * cell + 17) + '" y="' + (oy - 8) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">' + r + '</text>';
        for (var c = 1; c <= 6; c++) {
          var s = r + c, ok = (s === alvo);
          if (ok) fav++;
          var x = ox + (c - 1) * cell, y = oy + (r - 1) * cell;
          h += '<rect x="' + x + '" y="' + y + '" width="' + (cell - 3) + '" height="' + (cell - 3) + '" rx="5" fill="' + (ok ? '#2563eb' : '#f1f5f9') + '" stroke="' + (ok ? '#1d4ed8' : '#cbd5e1') + '"/>';
          h += '<text x="' + (x + 15.5) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + (ok ? '#ffffff' : '#334155') + '">' + s + '</text>';
        }
      }
      elRes.innerHTML = 'P(soma = ' + alvo + ') = <strong>' + fav + '/36</strong> (' + (fav / 36 * 100).toFixed(1).replace('.', ',') + '%)';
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
            idAtividade: 'lab-8ef-l09-mod-178-180', titulo: 'Desafio: Dois Dados e Probabilidade', banco: BANCO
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
