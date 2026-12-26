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
      { enunciado: 'Qual é a condição de existência de um sistema com <strong>1/x</strong> e <strong>1/y</strong>?', opcoes: ['x ≠ 0 e y ≠ 0', 'x > 0 apenas', 'x ≠ 1 e y ≠ 1', 'Sem restrição'], correta: 0, explicacao: 'Nenhum denominador pode ser zero: x ≠ 0 e y ≠ 0.' },
      { enunciado: 'Com a mudança <strong>v = 1/y</strong>, se o sistema resulta em <strong>v = 1/5</strong>, quanto vale y?', opcoes: ['y = 5', 'y = 1/5', 'y = −5', 'y = 25'], correta: 0, explicacao: 'Se 1/y = 1/5, invertendo ambos os lados obtemos y = 5.' },
      { enunciado: 'Se <strong>x ≠ 2</strong> é condição de existência de uma equação do sistema, qual denominador pode aparecer nela?', opcoes: ['x − 2', 'x + 2', '2x', 'x² + 2'], correta: 0, explicacao: 'O denominador x − 2 se anula quando x = 2, por isso devemos exigir x ≠ 2.' },
      { enunciado: 'Na troca <strong>u = 1/x</strong> e <strong>v = 1/y</strong>, como reescrevemos a expressão <strong>3/x − 2/y = 1</strong>?', opcoes: ['3u − 2v = 1', 'u/3 − v/2 = 1', '3u + 2v = 1', '2u − 3v = 1'], correta: 0, explicacao: 'Como 3/x = 3 · (1/x) = 3u e 2/y = 2 · (1/y) = 2v, a equação vira 3u − 2v = 1.' }
    ],
    nivel2: [
      { enunciado: 'Resolva <strong>{ 1/x + 1/y = 5/6 ; 1/x − 1/y = 1/6 }</strong>:', opcoes: ['(2, 3)', '(3, 2)', '(1/2, 1/3)', '(6, 1)'], correta: 0, explicacao: '2u = 1 ⇒ u = 1/2 ⇒ x = 2; v = 1/3 ⇒ y = 3.' },
      { enunciado: 'Resolva <strong>{ x/y = 2/3 ; x + y = 25 }</strong>:', opcoes: ['(10, 15)', '(15, 10)', '(12, 13)', '(8, 17)'], correta: 0, explicacao: '3x = 2y ⇒ x = 10 e y = 15.' },
      { enunciado: 'Resolva <strong>{ 1/x + 1/y = 7/12 ; 1/x − 1/y = 1/12 }</strong>:', opcoes: ['(3, 4)', '(4, 3)', '(6, 2)', '(1/3, 1/4)'], correta: 0, explicacao: 'Somando: 2u = 8/12 = 2/3 ⇒ u = 1/3 ⇒ x = 3. Subtraindo: 2v = 6/12 = 1/2 ⇒ v = 1/4 ⇒ y = 4.' },
      { enunciado: 'Resolva <strong>{ x/y = 3/4 ; x + y = 21 }</strong>:', opcoes: ['(9, 12)', '(12, 9)', '(6, 15)', '(8, 13)'], correta: 0, explicacao: 'Da 1ª equação, x = 3y/4. Na 2ª: 3y/4 + y = 21 ⇒ 7y/4 = 21 ⇒ y = 12; logo x = 9.' },
      { enunciado: 'Resolva <strong>{ x/2 + y/3 = 5 ; x − y = 0 }</strong>:', opcoes: ['(6, 6)', '(4, 4)', '(3, 3)', '(10, 10)'], correta: 0, explicacao: 'Como x = y, substituímos na 1ª: x/2 + x/3 = 5 ⇒ 5x/6 = 5 ⇒ x = 6 e y = 6.' }
    ],
    nivel3: [
      { enunciado: 'Resolva <strong>{ 2/x + 1/y = 1 ; 2/x − 1/y = 0 }</strong>:', opcoes: ['(4, 2)', '(2, 4)', '(1/4, 1/2)', '(2, 2)'], correta: 0, explicacao: '4/x = 1 ⇒ x = 4; 1/y = 1/2 ⇒ y = 2.' },
      { enunciado: 'Resolva <strong>{ 1/(x − 1) + 1/y = 3/4 ; 1/(x − 1) − 1/y = 1/4 }</strong> (x ≠ 1, y ≠ 0):', opcoes: ['(3, 4)', '(2, 4)', '(4, 3)', '(3, 2)'], correta: 0, explicacao: 'Faça u = 1/(x − 1) e v = 1/y. Somando: 2u = 1 ⇒ u = 1/2 ⇒ x − 1 = 2 ⇒ x = 3. Logo v = 3/4 − 1/2 = 1/4 ⇒ y = 4.' },
      { enunciado: 'Resolva <strong>{ 3/x + 2/y = 2 ; 1/x − 2/y = −2/3 }</strong> (x ≠ 0, y ≠ 0):', opcoes: ['(3, 2)', '(2, 3)', '(3, 1)', '(6, 2)'], correta: 0, explicacao: 'Com u = 1/x e v = 1/y, somando as equações (+2v e −2v cancelam): 4u = 4/3 ⇒ u = 1/3 ⇒ x = 3. Substituindo na 1ª: 1 + 2v = 2 ⇒ v = 1/2 ⇒ y = 2.' },
      { enunciado: 'Duas torneiras juntas enchem um tanque em <strong>6 horas</strong>. Sabe-se que a primeira sozinha enche o tanque na metade do tempo da segunda. Em quantas horas a <strong>primeira torneira</strong> sozinha enche o tanque?', opcoes: ['6 h', '9 h', '12 h', '18 h'], correta: 1, explicacao: 'Sejam x e y os tempos (em h). Sistema: { 1/x + 1/y = 1/6 ; y = 2x }. Substituindo: 1/x + 1/(2x) = 1/6 ⇒ 3/(2x) = 1/6 ⇒ 2x = 18 ⇒ x = 9 h (e y = 18 h).' }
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
