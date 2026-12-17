/* =========================================================================
   CMAT 8º Ano — Laboratório: Amostras (Mód. 176–177)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Na amostragem <strong>estratificada</strong>, cada grupo participa na amostra de forma:', opcoes: ['Proporcional ao seu tamanho na população', 'Igualitária sempre', 'Excluindo os menores', 'Apenas voluntária'], correta: 0, explicacao: 'Estratificada preserva a proporção de cada estrato!' },
      { enunciado: 'De 300 alunos do 8º e 200 do 9º, numa amostra estratificada de 50 alunos, quantos são do 8º?', opcoes: ['30 alunos', '25 alunos', '20 alunos', '40 alunos'], correta: 0, explicacao: '300/500 = 60% ⇒ 60% de 50 = 30 alunos.' }
    ],
    nivel2: [
      { enunciado: 'Escolher cada 10º nome de uma lista ordenada é uma amostragem:', opcoes: ['Sistemática', 'Por conveniência', 'Estratificada', 'Censitária'], correta: 0, explicacao: 'Intervalos fixos de k em k = amostragem sistemática.' }
    ],
    nivel3: [
      { enunciado: 'Aumentando muito o número de lançamentos de uma moeda justa, a frequência de caras tende a:', opcoes: ['50% (probabilidade teórica)', '100%', '0%', '75%'], correta: 0, explicacao: 'Lei dos Grandes Números!' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-am');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-am-a'), rB = document.getElementById('rng-am-b'), rN = document.getElementById('rng-am-n');
    var vA = document.getElementById('val-am-a'), vB = document.getElementById('val-am-b'), vN = document.getElementById('val-am-n');
    var elRes = document.getElementById('am-res'), camada = document.getElementById('camada-am-dinamica');
    function desenhar() {
      var A = parseInt(rA.value, 10), B = parseInt(rB.value, 10), n = parseInt(rN.value, 10), T = A + B;
      vA.textContent = A; vB.textContent = B; vN.textContent = n;
      var nA = Math.round((A / T) * n), nB = n - nA;
      elRes.innerHTML = 'Pop. Total = ' + T + ' • Amostra (' + n + '): <strong>' + nA + ' do Grupo A</strong> + <strong>' + nB + ' do Grupo B</strong>';
      var wA = Math.round((A / T) * 340), wB = 340 - wA;
      var h = '<rect x="24" y="24" width="392" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="220" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">População Total (' + T + ')</text>';
      h += '<rect x="50" y="68" width="' + wA + '" height="42" rx="6" fill="#2563eb"/>';
      h += '<rect x="' + (50 + wA) + '" y="68" width="' + wB + '" height="42" rx="6" fill="#7c3aed"/>';
      h += '<text x="220" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Amostra Estratificada Proporcional (n = ' + n + ')</text>';
      h += '<rect x="50" y="162" width="' + wA + '" height="42" rx="6" fill="#60a5fa"/>';
      h += '<rect x="' + (50 + wA) + '" y="162" width="' + wB + '" height="42" rx="6" fill="#a78bfa"/>';
      h += '<text x="' + (50 + wA / 2) + '" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">A: ' + nA + '</text>';
      h += '<text x="' + (50 + wA + wB / 2) + '" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">B: ' + nB + '</text>';
      camada.innerHTML = h;
    }
    [rA, rB, rN].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l09-mod-176-177', titulo: 'Desafio: Amostras', banco: BANCO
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
