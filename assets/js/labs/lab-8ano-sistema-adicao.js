/* =========================================================================
   CMAT 8º Ano — Laboratório: Sistema — Método da Adição (Mód. 108–109)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Resolva por adição: <strong>{ x + y = 10 ; x − y = 4 }</strong>:', opcoes: ['(7, 3)', '(3, 7)', '(6, 4)', '(8, 2)'], correta: 0, explicacao: '2x = 14 ⇒ x = 7; 7 + y = 10 ⇒ y = 3.' },
      { enunciado: 'Resolva por adição: <strong>{ 2x + y = 11 ; x − y = 4 }</strong>:', opcoes: ['(5, 1)', '(4, 3)', '(6, 2)', '(3, 5)'], correta: 0, explicacao: '3x = 15 ⇒ x = 5; 5 − y = 4 ⇒ y = 1.' }
    ],
    nivel2: [
      { enunciado: 'Resolva: <strong>{ x + y = 9 ; 2x − y = 6 }</strong>:', opcoes: ['(5, 4)', '(4, 5)', '(6, 3)', '(3, 6)'], correta: 0, explicacao: '3x = 15 ⇒ x = 5; y = 4.' },
      { enunciado: 'Resolva: <strong>{ 2x + 3y = 12 ; 2x + y = 8 }</strong>:', opcoes: ['(3, 2)', '(2, 3)', '(4, 0)', '(1, 6)'], correta: 0, explicacao: 'Subtraindo as equações: 2y = 4 ⇒ y = 2; x = 3.' }
    ],
    nivel3: [
      { enunciado: 'Qual é o valor de <strong>x + y</strong> no sistema <strong>{ 3x + 2y = 19 ; 2x + 3y = 16 }</strong>?', opcoes: ['7', '35', '5', '10'], correta: 0, explicacao: 'Somando as duas: 5x + 5y = 35 ⇒ x + y = 7!' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sa2');
    if (!svg) return;
    iniciado = true;

    var rngS = document.getElementById('rng-sa2-s'), rngD = document.getElementById('rng-sa2-d');
    var valS = document.getElementById('val-sa2-s'), valD = document.getElementById('val-sa2-d');
    var elRes = document.getElementById('sa2-res'), camada = document.getElementById('camada-sa2-dinamica');
    function desenhar() {
      var S = parseInt(rngS.value, 10), D = parseInt(rngD.value, 10);
      valS.textContent = S; valD.textContent = D;
      var x = (S + D) / 2, y = (S - D) / 2;
      elRes.innerHTML = '2x = ' + (S + D) + ' ⇒ x = <strong>' + x + '</strong> • y = <strong>' + y + '</strong> ⇒ S = {(' + x + ', ' + y + ')}';
      var h = '';
      [[22,'#f8fafc','#64748b','1ª eq.: x + y = ' + S + '   |   2ª eq.: x − y = ' + D],
       [92,'#dbeafe','#2563eb','Somando (+y e −y cancelam!): 2x = ' + (S + D) + '  ⇒  x = ' + x],
       [162,'#dcfce7','#16a34a','Substituindo x = ' + x + ': y = ' + S + ' − ' + x + ' = ' + y + '  ⇒  S = {(' + x + ', ' + y + ')}']].forEach(function (b) {
        h += '<rect x="18" y="' + b[0] + '" width="404" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngS, rngD].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l06-mod-108-109',
            titulo: 'Desafio: Método da Adição',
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
