/* =========================================================================
   CMAT 8º Ano — Laboratório: Equações Fracionárias (Mód. 103–104)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a condição de existência de <strong>8/(x − 4) = 2</strong>?', opcoes: ['x ≠ 4', 'x ≠ −4', 'x ≠ 8', 'x ≠ 0'], correta: 0, explicacao: 'Denominador x − 4 ≠ 0 ⇒ x ≠ 4.' },
      { enunciado: 'Resolva <strong>12/(x − 2) = 4</strong> (x ≠ 2):', opcoes: ['x = 5', 'x = 3', 'x = 6', 'x = 1'], correta: 0, explicacao: 'x − 2 = 12/4 = 3 ⇒ x = 5.' }
    ],
    nivel2: [
      { enunciado: 'Resolva <strong>3/(x − 1) = 6/(x + 2)</strong> (x ≠ 1, −2):', opcoes: ['x = 4', 'x = 2', 'x = 5', 'x = 3'], correta: 0, explicacao: '3x + 6 = 6x − 6 ⇒ 12 = 3x ⇒ x = 4.' },
      { enunciado: 'Na equação <strong>x/(x − 5) = 5/(x − 5)</strong>, qual é o conjunto solução?', opcoes: ['S = ∅', 'S = {5}', 'S = {0}', 'S = {−5}'], correta: 0, explicacao: 'x = 5 zera o denominador, violando a C.E. (x ≠ 5)!' }
    ],
    nivel3: [
      { enunciado: 'Resolva <strong>2/x + 1/3 = 5/6</strong> (x ≠ 0):', opcoes: ['x = 4', 'x = 2', 'x = 6', 'x = 3'], correta: 0, explicacao: '2/x = 5/6 − 2/6 = 3/6 = 1/2 ⇒ x = 4.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ef');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-ef-a'), rngC = document.getElementById('rng-ef-c'), rngB = document.getElementById('rng-ef-b');
    var valA = document.getElementById('val-ef-a'), valC = document.getElementById('val-ef-c'), valB = document.getElementById('val-ef-b');
    var elRes = document.getElementById('ef-res'), camada = document.getElementById('camada-ef-dinamica');
    function desenhar() {
      var a = parseInt(rngA.value, 10), c = parseInt(rngC.value, 10), b = parseInt(rngB.value, 10);
      valA.textContent = a; valC.textContent = c; valB.textContent = b;
      var xSol = c + a / b;
      var fmt = function (v) { return Number.isInteger(v) ? String(v) : v.toFixed(2).replace('.', ','); };
      var den = c === 0 ? 'x' : (c > 0 ? 'x − ' + c : 'x + ' + Math.abs(c));
      elRes.innerHTML = a + '/(' + den + ') = ' + b + ' (C.E.: x ≠ ' + c + ') ⇒ <strong>x = ' + fmt(xSol) + '</strong>';
      var h = '';
      [[26,'#fef2f2','#ef4444','Passo 1 — C.E.: ' + den + ' ≠ 0  ⇒  x ≠ ' + c],
       [96,'#dbeafe','#2563eb','Passo 2 — Multiplicar: ' + a + ' = ' + b + '(' + den + ')  ⇒  ' + den + ' = ' + fmt(a / b)],
       [166,'#dcfce7','#16a34a','Passo 3 — Solução válida: x = ' + fmt(xSol) + '  (≠ ' + c + ' ✓)']].forEach(function (box) {
        h += '<rect x="18" y="' + box[0] + '" width="404" height="54" rx="10" fill="' + box[1] + '" stroke="' + box[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (box[0] + 32) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + box[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngA, rngC, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l06-mod-103-104',
            titulo: 'Desafio: Equações Fracionárias',
            banco: BANCO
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
