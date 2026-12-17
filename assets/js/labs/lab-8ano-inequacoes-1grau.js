/* =========================================================================
   CMAT 8º Ano — Laboratório: Inequações do 1º Grau (Mód. 145–147)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Resolva <strong>−2x ≥ 6</strong>:', opcoes: ['x ≤ −3', 'x ≥ −3', 'x ≤ 3', 'x ≥ 3'], correta: 0, explicacao: 'Dividindo por −2, o sinal inverte: x ≤ −3.' },
      { enunciado: 'Na reta numérica, o sinal <strong>≤</strong> usa:', opcoes: ['Bolinha fechada (●)', 'Bolinha aberta (○)', 'Apenas seta', 'Ponto vazio'], correta: 0, explicacao: '≤ inclui o extremo (bolinha fechada).' }
    ],
    nivel2: [
      { enunciado: 'Resolva <strong>5 − 3x ≤ 17</strong>:', opcoes: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], correta: 0, explicacao: '−3x ≤ 12 ⇒ x ≥ −4.' }
    ],
    nivel3: [
      { enunciado: 'Qual é o maior inteiro que satisfaz <strong>3x − 1 < 14</strong>?', opcoes: ['4', '5', '6', '3'], correta: 0, explicacao: '3x < 15 ⇒ x < 5 ⇒ maior inteiro = 4.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-iq');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-iq-a'), rC = document.getElementById('rng-iq-c');
    var vA = document.getElementById('val-iq-a'), vC = document.getElementById('val-iq-c');
    var elRes = document.getElementById('iq-res'), camada = document.getElementById('camada-iq-dinamica');
    function desenhar() {
      var a = parseInt(rA.value, 10); if (a === 0) a = 1;
      var c = parseInt(rC.value, 10), lim = c / a, inv = a < 0;
      var fmt = function (v) { return Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', ','); };
      vA.textContent = a; vC.textContent = c;
      elRes.innerHTML = a + 'x ≥ ' + c + (inv ? ' (÷ negativo → inverte!)' : '') + ' ⇒ <strong>x ' + (inv ? '≤' : '≥') + ' ' + fmt(lim) + '</strong>';
      var ox = 220, y = 148, sc = 24;
      var h = '<line x1="36" y1="' + y + '" x2="404" y2="' + y + '" stroke="#475569" stroke-width="2.2"/>';
      for (var t = -7; t <= 7; t++) {
        var px = ox + t * sc;
        h += '<line x1="' + px + '" y1="' + (y - 6) + '" x2="' + px + '" y2="' + (y + 6) + '" stroke="#475569" stroke-width="1.5"/>';
        if (t % 2 === 0) h += '<text x="' + px + '" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5" fill="#475569">' + t + '</text>';
      }
      var pl = Math.max(40, Math.min(400, ox + lim * sc));
      h += '<line x1="' + pl + '" y1="' + y + '" x2="' + (inv ? 40 : 400) + '" y2="' + y + '" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>';
      h += '<circle cx="' + pl + '" cy="' + y + '" r="7" fill="#2563eb" stroke="#fff" stroke-width="2"/>';
      h += '<text x="' + pl + '" y="' + (y - 18) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">' + fmt(lim) + '</text>';
      camada.innerHTML = h;
    }
    [rA, rC].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-145-147', titulo: 'Desafio: Inequações do 1º Grau', banco: BANCO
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
