/* =========================================================================
   CMAT 8º Ano — Laboratório: Sistema — Método da Substituição (Mód. 110–111)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Resolva por substituição: <strong>{ y = 2x ; x + y = 18 }</strong>:', opcoes: ['(6, 12)', '(12, 6)', '(9, 9)', '(4, 14)'], correta: 0, explicacao: 'x + 2x = 18 ⇒ 3x = 18 ⇒ x = 6, y = 12.' },
      { enunciado: 'Resolva: <strong>{ x = y + 4 ; x + y = 12 }</strong>:', opcoes: ['(8, 4)', '(4, 8)', '(7, 5)', '(9, 3)'], correta: 0, explicacao: '(y + 4) + y = 12 ⇒ 2y = 8 ⇒ y = 4, x = 8.' }
    ],
    nivel2: [
      { enunciado: 'Resolva: <strong>{ y = 3x − 2 ; 2x + y = 13 }</strong>:', opcoes: ['(3, 7)', '(7, 3)', '(4, 5)', '(2, 9)'], correta: 0, explicacao: '2x + 3x − 2 = 13 ⇒ 5x = 15 ⇒ x = 3, y = 7.' },
      { enunciado: 'Resolva: <strong>{ y = 2x − 1 ; 3x + y = 14 }</strong>:', opcoes: ['(3, 5)', '(5, 3)', '(4, 7)', '(2, 3)'], correta: 0, explicacao: '5x − 1 = 14 ⇒ x = 3, y = 5.' }
    ],
    nivel3: [
      { enunciado: 'Em <strong>{ x − 2y = 1 ; 3x + y = 17 }</strong>, isolando x = 2y + 1, encontramos:', opcoes: ['(5, 2)', '(2, 5)', '(7, 3)', '(3, 8)'], correta: 0, explicacao: '3(2y + 1) + y = 17 ⇒ 7y = 14 ⇒ y = 2, x = 5.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ss');
    if (!svg) return;
    iniciado = true;

    var rngK = document.getElementById('rng-ss-k'), rngM = document.getElementById('rng-ss-m');
    var valK = document.getElementById('val-ss-k'), valM = document.getElementById('val-ss-m');
    var elRes = document.getElementById('ss-res'), camada = document.getElementById('camada-ss-dinamica');
    function desenhar() {
      var k = parseInt(rngK.value, 10), m = parseInt(rngM.value, 10);
      valK.textContent = k; valM.textContent = m;
      var T = m * (k + 1), x = m, y = k * m;
      elRes.innerHTML = '{ y = ' + k + 'x ; x + y = ' + T + ' } ⇒ <strong>S = {(' + x + ', ' + y + ')}</strong>';
      var h = '';
      [[22,'#f8fafc','#64748b','1) Isolada: y = ' + k + 'x   •   2ª eq.: x + y = ' + T],
       [92,'#ede9fe','#7c3aed','2) Substituir y: x + (' + k + 'x) = ' + T + '  ⇒  ' + (k + 1) + 'x = ' + T + '  ⇒  x = ' + x],
       [162,'#dcfce7','#16a34a','3) Voltar: y = ' + k + ' · ' + x + ' = ' + y + '  ⇒  S = {(' + x + ', ' + y + ')}']].forEach(function (b) {
        h += '<rect x="18" y="' + b[0] + '" width="404" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngK, rngM].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l06-mod-110-111',
            titulo: 'Desafio: Método da Substituição',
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
