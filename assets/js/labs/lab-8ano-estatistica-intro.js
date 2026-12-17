/* =========================================================================
   CMAT 8º Ano — Laboratório: Iniciação à Estatística (Mód. 133)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Quando entrevistamos <strong>todos</strong> os elementos da população, fazemos um:', opcoes: ['Censo', 'Sorteio', 'Rol', 'Histograma'], correta: 0, explicacao: 'Censo abrange 100% da população.' },
      { enunciado: 'A variável <strong>"esporte favorito"</strong> é:', opcoes: ['Qualitativa', 'Quantitativa discreta', 'Quantitativa contínua', 'Numérica'], correta: 0, explicacao: 'Respostas são categorias/palavras.' }
    ],
    nivel2: [
      { enunciado: 'A variável <strong>"número de livros lidos no mês"</strong> é:', opcoes: ['Quantitativa discreta', 'Quantitativa contínua', 'Qualitativa nominal', 'Qualitativa ordinal'], correta: 0, explicacao: 'É uma contagem inteira (0, 1, 2, 3...).' }
    ],
    nivel3: [
      { enunciado: 'Numa escola de 600 alunos, uma amostra de 60 alunos representa:', opcoes: ['10% da população', '6% da população', '60% da população', '1% da população'], correta: 0, explicacao: '60 / 600 = 0,10 = 10%.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-es');
    if (!svg) return;
    iniciado = true;
    var rngN = document.getElementById('rng-es-N'), rngn = document.getElementById('rng-es-n');
    var valN = document.getElementById('val-es-N'), valn = document.getElementById('val-es-n');
    var elRes = document.getElementById('es-res'), camada = document.getElementById('camada-es-dinamica');
    function desenhar() {
      var N = parseInt(rngN.value, 10), n = Math.min(N, parseInt(rngn.value, 10));
      valN.textContent = N; valn.textContent = n;
      var pct = ((n / N) * 100).toFixed(1).replace('.', ',');
      elRes.innerHTML = 'Amostra de <strong>' + n + '</strong> em <strong>' + N + '</strong> = <strong>' + pct + '%</strong> da população';
      var rPop = 96, rAm = Math.max(24, rPop * Math.sqrt(n / N));
      var h = '<circle cx="220" cy="136" r="' + rPop + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<circle cx="220" cy="136" r="' + rAm.toFixed(1) + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>';
      h += '<text x="220" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">População (N = ' + N + ')</text>';
      h += '<text x="220" y="140" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">Amostra (' + n + ')</text>';
      camada.innerHTML = h;
    }
    [rngN, rngn].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-133', titulo: 'Desafio: Iniciação à Estatística', banco: BANCO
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
