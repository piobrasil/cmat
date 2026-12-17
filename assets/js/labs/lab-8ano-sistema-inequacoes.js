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
      { enunciado: 'A interseção de <strong>x ≥ 5</strong> com <strong>x ≤ 2</strong> é:', opcoes: ['S = ∅ (vazio)', '2 ≤ x ≤ 5', 'x ≥ 5', 'x ≤ 2'], correta: 0, explicacao: 'Nenhum número é ao mesmo tempo ≥ 5 e ≤ 2!' }
    ],
    nivel2: [
      { enunciado: 'Quantos inteiros pertencem ao intervalo <strong>2 < x ≤ 6</strong>?', opcoes: ['4 inteiros (3, 4, 5, 6)', '5 inteiros', '3 inteiros', '6 inteiros'], correta: 0, explicacao: '2 não entra (aberto); 6 entra (fechado).' }
    ],
    nivel3: [
      { enunciado: 'Resolva <strong>3 < 2x − 1 ≤ 9</strong>:', opcoes: ['2 < x ≤ 5', '1 < x ≤ 4', '2 ≤ x < 5', '4 < x ≤ 10'], correta: 0, explicacao: 'Somando 1: 4 < 2x ≤ 10 ⇒ dividindo por 2: 2 < x ≤ 5.' }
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
