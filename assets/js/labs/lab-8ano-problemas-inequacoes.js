/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas com Inequações (Mód. 148–150)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A expressão <strong>"no máximo R$ 100"</strong> traduz-se por:', opcoes: ['≤ 100', '≥ 100', '< 100', '> 100'], correta: 0, explicacao: 'No máximo significa menor ou igual (≤).' },
      { enunciado: 'Com R$ 100 e taxa fixa R$ 20, quantos itens de R$ 12 cabem no máximo?', opcoes: ['6 itens', '7 itens', '8 itens', '5 itens'], correta: 0, explicacao: '20 + 12x ≤ 100 ⇒ 12x ≤ 80 ⇒ x ≤ 6,66 ⇒ máx. 6 itens.' }
    ],
    nivel2: [
      { enunciado: 'Para ter lucro, um artesão precisa vender <strong>x > 7,2 peças</strong>. O mínimo inteiro de peças é:', opcoes: ['8 peças', '7 peças', '6 peças', '9 peças'], correta: 0, explicacao: '7 não basta; o primeiro inteiro maior que 7,2 é 8!' }
    ],
    nivel3: [
      { enunciado: 'Plano A: 40 + 2x • Plano B: 20 + 4x. A partir de quantas entregas A fica mais barato que B?', opcoes: ['11 entregas', '10 entregas', '9 entregas', '12 entregas'], correta: 0, explicacao: '40 + 2x < 20 + 4x ⇒ x > 10 ⇒ a partir de 11!' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pi');
    if (!svg) return;
    iniciado = true;
    var rO = document.getElementById('rng-pi-o'), rF = document.getElementById('rng-pi-f'), rP = document.getElementById('rng-pi-p');
    var vO = document.getElementById('val-pi-o'), vF = document.getElementById('val-pi-f'), vP = document.getElementById('val-pi-p');
    var elRes = document.getElementById('pi-res'), camada = document.getElementById('camada-pi-dinamica');
    function desenhar() {
      var O = parseInt(rO.value, 10), F = parseInt(rF.value, 10), P = parseInt(rP.value, 10);
      vO.textContent = 'R$ ' + O; vF.textContent = 'R$ ' + F; vP.textContent = 'R$ ' + P;
      var maxEx = (O - F) / P, maxInt = Math.max(0, Math.floor(maxEx)), gasto = F + maxInt * P;
      elRes.innerHTML = F + ' + ' + P + 'x ≤ ' + O + ' ⇒ x ≤ ' + maxEx.toFixed(2).replace('.', ',') + ' ⇒ <strong>Máximo: ' + maxInt + ' itens</strong> (gasta R$ ' + gasto + ')';
      var h = '<rect x="24" y="28" width="392" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      var pct = Math.min(1, gasto / O), bw = Math.round(330 * pct);
      h += '<text x="220" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Orçamento: R$ ' + O + ' (Taxa fixa: R$ ' + F + ')</text>';
      h += '<rect x="55" y="92" width="330" height="38" rx="8" fill="#e2e8f0"/>';
      h += '<rect x="55" y="92" width="' + bw + '" height="38" rx="8" fill="#16a34a"/>';
      h += '<text x="220" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">Usado: R$ ' + gasto + ' (' + maxInt + ' itens)</text>';
      h += '<text x="220" y="178" text-anchor="middle" font-size="15" font-weight="800" fill="#1e40af">Troco restante: R$ ' + (O - gasto) + ' (&lt; R$ ' + P + ')</text>';
      camada.innerHTML = h;
    }
    [rO, rF, rP].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-148-150', titulo: 'Desafio: Problemas de Inequações', banco: BANCO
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
