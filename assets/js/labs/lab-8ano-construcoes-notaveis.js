/* =========================================================================
   CMAT 8º Ano — Laboratório: Construções Geométricas (Mód. 131)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Para traçar a mediatriz de AB com compasso, a abertura deve ser:', opcoes: ['Maior que a metade de AB', 'Menor que a metade de AB', 'Qualquer valor', 'Igual a zero'], correta: 0, explicacao: 'Sem abertura > AB/2, os dois arcos não se cruzam!' },
      { enunciado: 'A mediatriz de um segmento AB passa pelo ponto médio formando:', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, explicacao: 'Mediatriz é sempre perpendicular ao segmento no ponto médio.' }
    ],
    nivel2: [
      { enunciado: 'Quantas mediatrizes precisamos traçar no mínimo para achar o circuncentro?', opcoes: ['2 mediatrizes', '1 mediatriz', '4 mediatrizes', '5 mediatrizes'], correta: 0, explicacao: 'A interseção de 2 já determina o circuncentro O.' }
    ],
    nivel3: [
      { enunciado: 'Todo ponto pertencente à mediatriz de AB tem a mesma distância de:', opcoes: ['A e B', 'Apenas A', 'Apenas B', 'Da origem'], correta: 0, explicacao: 'PA = PB para qualquer ponto P na mediatriz.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-cg2');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-cg2-e'), val = document.getElementById('val-cg2-e');
    var elRes = document.getElementById('cg2-res'), camada = document.getElementById('camada-cg2-dinamica');
    function desenhar() {
      var e = parseInt(rng.value, 10);
      val.textContent = 'Etapa ' + e + ' / 3';
      var h = '<line x1="120" y1="142" x2="320" y2="142" stroke="#0f172a" stroke-width="3"/>';
      h += '<circle cx="120" cy="142" r="5" fill="#1e40af"/><text x="106" y="146" font-size="13" font-weight="800" fill="#1e40af">A</text>';
      h += '<circle cx="320" cy="142" r="5" fill="#1e40af"/><text x="330" y="146" font-size="13" font-weight="800" fill="#1e40af">B</text>';
      if (e >= 1) {
        h += '<circle cx="120" cy="142" r="130" fill="none" stroke="#3b82f6" stroke-width="1.8" stroke-dasharray="5 4"/>';
        elRes.textContent = 'Etapa 1: Ponta seca em A com abertura > AB/2; trace o arco.';
      }
      if (e >= 2) {
        h += '<circle cx="320" cy="142" r="130" fill="none" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 4"/>';
        h += '<circle cx="220" cy="59" r="5" fill="#dc2626"/><circle cx="220" cy="225" r="5" fill="#dc2626"/>';
        elRes.textContent = 'Etapa 2: Mesma abertura em B; marque os cruzamentos P e Q.';
      }
      if (e >= 3) {
        h += '<line x1="220" y1="26" x2="220" y2="254" stroke="#16a34a" stroke-width="3"/>';
        h += '<rect x="220" y="128" width="14" height="14" fill="none" stroke="#16a34a" stroke-width="2"/>';
        elRes.textContent = 'Etapa 3: Ligue P e Q — mediatriz pronta (90° no ponto médio M)!';
      }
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
            idAtividade: 'lab-8ef-l07-mod-131', titulo: 'Desafio: Construções Geométricas', banco: BANCO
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
