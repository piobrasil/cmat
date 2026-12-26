/* =========================================================================
   CMAT 8º Ano — Laboratório: Sistema de Inequações (Mód. 151–153)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'A interseção de <strong>x ≥ 1</strong> com <strong>x ≤ 4</strong> é:', opcoes: ['1 ≤ x ≤ 4', 'x ≥ 1', 'x ≤ 4', 'S = ∅'], correta: 0, explicacao: 'Valores simultaneamente ≥ 1 e ≤ 4 formam [1, 4].' },
      { enunciado: 'A interseção de <strong>x ≥ 5</strong> com <strong>x ≤ 2</strong> é:', opcoes: ['S = ∅ (vazio)', '2 ≤ x ≤ 5', 'x ≥ 5', 'x ≤ 2'], correta: 0, explicacao: 'Nenhum número é ao mesmo tempo ≥ 5 e ≤ 2!' },
      { enunciado: 'A interseção de <strong>x > −2</strong> com <strong>x ≤ 3</strong> é:', opcoes: ['−2 < x ≤ 3', '−2 ≤ x < 3', 'x > −2', 'S = ∅'], correta: 0, explicacao: 'O número −2 não entra (bola aberta) e o 3 entra (bola fechada): −2 < x ≤ 3.' },
      { enunciado: 'Qual número <strong>pertence</strong> ao conjunto solução de <strong>{ x ≥ 0 ; x < 4 }</strong>?', opcoes: ['3', '4', '−1', '5'], correta: 0, explicacao: '3 satisfaz 3 ≥ 0 e 3 < 4. Já 4 não entra porque a desigualdade é estrita (<).' },
      { enunciado: 'Ao multiplicar ou dividir os dois lados de uma inequação por um número <strong>negativo</strong>, devemos:', opcoes: ['Inverter o sinal da desigualdade', 'Manter o sinal igual', 'Apagar a variável', 'Somar 1 ao resultado'], correta: 0, explicacao: 'Ex.: −x < 3 ⇒ multiplicando por −1, x > −3.' }
    ],
    nivel2: [
      { enunciado: 'Quantos inteiros pertencem ao intervalo <strong>2 < x ≤ 6</strong>?', opcoes: ['4 inteiros (3, 4, 5, 6)', '5 inteiros', '3 inteiros', '6 inteiros'], correta: 0, explicacao: '2 não entra (aberto); 6 entra (fechado).' },
      { enunciado: 'Resolva o sistema <strong>{ 2x − 1 ≥ 3 ; x + 2 ≤ 7 }</strong>:', opcoes: ['2 ≤ x ≤ 5', '1 ≤ x ≤ 5', '2 ≤ x ≤ 9', 'S = ∅'], correta: 0, explicacao: 'Da 1ª: 2x ≥ 4 ⇒ x ≥ 2. Da 2ª: x ≤ 5. Interseção: 2 ≤ x ≤ 5.' },
      { enunciado: 'Quantos números <strong>inteiros</strong> satisfazem <strong>{ x + 3 > 1 ; 2x < 10 }</strong>?', opcoes: ['6 inteiros (−1, 0, 1, 2, 3, 4)', '5 inteiros', '7 inteiros', '4 inteiros'], correta: 0, explicacao: 'Da 1ª: x > −2. Da 2ª: x < 5. Inteiros entre −2 e 5: −1, 0, 1, 2, 3 e 4 (6 valores).' },
      { enunciado: 'Qual é a solução de <strong>{ −x + 4 ≥ 1 ; x − 1 > 0 }</strong>?', opcoes: ['1 < x ≤ 3', '1 ≤ x < 3', 'x > 3', 'S = ∅'], correta: 0, explicacao: 'Da 1ª: −x ≥ −3 ⇒ x ≤ 3. Da 2ª: x > 1. Interseção: 1 < x ≤ 3.' },
      { enunciado: 'Qual é a solução do sistema <strong>{ 3x < 6 ; x + 1 ≥ 5 }</strong>?', opcoes: ['S = ∅ (vazio)', '2 < x ≤ 4', 'x ≥ 4', 'x < 2'], correta: 0, explicacao: 'Da 1ª: x < 2. Da 2ª: x ≥ 4. Não existe número simultaneamente menor que 2 e maior ou igual a 4.' }
    ],
    nivel3: [
      { enunciado: 'Resolva <strong>3 < 2x − 1 ≤ 9</strong>:', opcoes: ['2 < x ≤ 5', '1 < x ≤ 4', '2 ≤ x < 5', '4 < x ≤ 10'], correta: 0, explicacao: 'Somando 1: 4 < 2x ≤ 10 ⇒ dividindo por 2: 2 < x ≤ 5.' },
      { enunciado: 'Qual é a soma de todos os números <strong>inteiros</strong> que satisfazem <strong>−5 ≤ 3x + 1 < 13</strong>?', opcoes: ['3', '6', '5', '1'], correta: 0, explicacao: 'Subtraindo 1: −6 ≤ 3x < 12. Dividindo por 3: −2 ≤ x < 4. Inteiros: −2, −1, 0, 1, 2, 3. Soma = (−2) + (−1) + 0 + 1 + 2 + 3 = 3.' },
      { enunciado: 'Qual é o <strong>maior número inteiro</strong> que pertence ao conjunto solução de <strong>{ (x + 1)/2 ≤ 3 ; 2x − 1 > 5 }</strong>?', opcoes: ['3', '4', '5', '6'], correta: 2, explicacao: 'Da 1ª: x + 1 ≤ 6 ⇒ x ≤ 5. Da 2ª: 2x > 6 ⇒ x > 3. Interseção: 3 < x ≤ 5. Inteiros: 4 e 5. O maior é 5.' },
      { enunciado: 'Resolva o sistema de inequações <strong>{ 5 − 2x ≥ −1 ; 3x + 4 > 1 }</strong>:', opcoes: ['−1 < x ≤ 3', '−1 ≤ x < 3', '1 < x ≤ 3', '−3 < x ≤ 1'], correta: 0, explicacao: 'Da 1ª: −2x ≥ −6 ⇒ (dividindo por −2, inverte o sinal) x ≤ 3. Da 2ª: 3x > −3 ⇒ x > −1. Interseção: −1 < x ≤ 3.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-si');
    if (!svg) return;
    iniciado = true;
    var rA = document.getElementById('rng-si-a'), rB = document.getElementById('rng-si-b');
    var vA = document.getElementById('val-si-a'), vB = document.getElementById('val-si-b');
    var elRes = document.getElementById('si-res'), camada = document.getElementById('camada-si-dinamica');
    function desenhar() {
      var a = parseInt(rA.value, 10), b = parseInt(rB.value, 10);
      vA.textContent = a; vB.textContent = b;
      var ok = a <= b;
      elRes.innerHTML = ok
        ? '<span style="color:#16a34a;">✓ S = { x ∈ ℝ | ' + a + ' ≤ x ≤ ' + b + ' }</span>'
        : '<span style="color:#dc2626;">✕ S = ∅ (os intervalos não se sobrepõem!)</span>';
      var ox = 220, sc = 30, pa = ox + a * sc, pb = ox + b * sc;
      var h = '';
      [[64,'S₁ (x ≥ ' + a + ')',pa,400,'#2563eb'],[134,'S₂ (x ≤ ' + b + ')',40,pb,'#7c3aed']].forEach(function (r) {
        h += '<text x="36" y="' + (r[0] - 12) + '" font-size="11.5" font-weight="800" fill="' + r[4] + '">' + r[1] + '</text>';
        h += '<line x1="40" y1="' + r[0] + '" x2="400" y2="' + r[0] + '" stroke="#cbd5e1" stroke-width="2"/>';
        h += '<line x1="' + r[2] + '" y1="' + r[0] + '" x2="' + r[3] + '" y2="' + r[0] + '" stroke="' + r[4] + '" stroke-width="6"/>';
      });
      h += '<text x="36" y="196" font-size="12" font-weight="800" fill="' + (ok ? '#15803d' : '#dc2626') + '">Interseção S₁ ∩ S₂</text>';
      h += '<line x1="40" y1="210" x2="400" y2="210" stroke="#475569" stroke-width="2"/>';
      for (var t = -5; t <= 5; t++) {
        var px = ox + t * sc;
        h += '<line x1="' + px + '" y1="205" x2="' + px + '" y2="215" stroke="#475569"/>';
        h += '<text x="' + px + '" y="232" text-anchor="middle" font-size="10" fill="#475569">' + t + '</text>';
      }
      if (ok) {
        h += '<line x1="' + pa + '" y1="210" x2="' + pb + '" y2="210" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/>';
        h += '<circle cx="' + pa + '" cy="210" r="6" fill="#16a34a"/><circle cx="' + pb + '" cy="210" r="6" fill="#16a34a"/>';
      }
      camada.innerHTML = h;
    }
    [rA, rB].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l08-mod-151-153', titulo: 'Desafio: Sistema de Inequações', banco: BANCO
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
