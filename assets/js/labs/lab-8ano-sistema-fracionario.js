/* =========================================================================
   CMAT 8º Ano — Laboratório: Sistema de Equações Fracionárias (Mód. 118–120)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Na mudança de variável <strong>u = 1/x</strong>, se encontramos u = 1/4, então x vale:', opcoes: ['x = 4', 'x = 1/4', 'x = −4', 'x = 2'], correta: 0, explicacao: '1/x = 1/4 ⇒ x = 4.' },
      { enunciado: 'Qual é a condição de existência de um sistema com <strong>1/x</strong> e <strong>1/y</strong>?', opcoes: ['x ≠ 0 e y ≠ 0', 'x > 0 apenas', 'x ≠ 1 e y ≠ 1', 'Sem restrição'], correta: 0, explicacao: 'Nenhum denominador pode ser zero: x ≠ 0 e y ≠ 0.' }
    ],
    nivel2: [
      { enunciado: 'Resolva <strong>{ 1/x + 1/y = 5/6 ; 1/x − 1/y = 1/6 }</strong>:', opcoes: ['(2, 3)', '(3, 2)', '(1/2, 1/3)', '(6, 1)'], correta: 0, explicacao: '2u = 1 ⇒ u = 1/2 ⇒ x = 2; v = 1/3 ⇒ y = 3.' },
      { enunciado: 'Resolva <strong>{ x/y = 2/3 ; x + y = 25 }</strong>:', opcoes: ['(10, 15)', '(15, 10)', '(12, 13)', '(8, 17)'], correta: 0, explicacao: '3x = 2y ⇒ x = 10 e y = 15.' }
    ],
    nivel3: [
      { enunciado: 'Resolva <strong>{ 2/x + 1/y = 1 ; 2/x − 1/y = 0 }</strong>:', opcoes: ['(4, 2)', '(2, 4)', '(1/4, 1/2)', '(2, 2)'], correta: 0, explicacao: '4/x = 1 ⇒ x = 4; 1/y = 1/2 ⇒ y = 2.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sf');
    if (!svg) return;
    iniciado = true;

    var rngX = document.getElementById('rng-sf-x'), rngY = document.getElementById('rng-sf-y');
    var valX = document.getElementById('val-sf-x'), valY = document.getElementById('val-sf-y');
    var elRes = document.getElementById('sf-res'), camada = document.getElementById('camada-sf-dinamica');
    function mdc(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
    function frac(n, d) { if (n === 0) return '0'; var g = mdc(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; }
    function desenhar() {
      var x = parseInt(rngX.value, 10), y = parseInt(rngY.value, 10);
      valX.textContent = x; valY.textContent = y;
      var sTxt = frac(x + y, x * y), dTxt = frac(y - x, x * y);
      elRes.innerHTML = 'u = 1/' + x + ', v = 1/' + y + ' ⇒ <strong>S = {(' + x + ', ' + y + ')}</strong>';
      var h = '';
      [[22,'#f8fafc','#64748b','Sistema:  1/x + 1/y = ' + sTxt + '   e   1/x − 1/y = ' + dTxt],
       [92,'#dbeafe','#2563eb','Mudança (u=1/x, v=1/y):  u + v = ' + sTxt + '   e   u − v = ' + dTxt],
       [162,'#dcfce7','#16a34a','Inverter (u=1/' + x + ', v=1/' + y + ')  ⇒  x = ' + x + '  e  y = ' + y]].forEach(function (b) {
        h += '<rect x="18" y="' + b[0] + '" width="404" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rngX, rngY].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l06-mod-118-120',
            titulo: 'Desafio: Sistemas Fracionários',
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
