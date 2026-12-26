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
      { enunciado: 'Resolva: <strong>{ x = y + 4 ; x + y = 12 }</strong>:', opcoes: ['(8, 4)', '(4, 8)', '(7, 5)', '(9, 3)'], correta: 0, explicacao: '(y + 4) + y = 12 ⇒ 2y = 8 ⇒ y = 4, x = 8.' },
      { enunciado: 'Resolva por substituição: <strong>{ y = 3x ; x + y = 20 }</strong>:', opcoes: ['(5, 15)', '(15, 5)', '(4, 16)', '(6, 14)'], correta: 0, explicacao: 'Substituindo y = 3x na 2ª: x + 3x = 20 ⇒ 4x = 20 ⇒ x = 5 e y = 15.' },
      { enunciado: 'Resolva: <strong>{ x = 2y − 1 ; x + y = 14 }</strong>:', opcoes: ['(9, 5)', '(5, 9)', '(10, 4)', '(8, 6)'], correta: 0, explicacao: '(2y − 1) + y = 14 ⇒ 3y = 15 ⇒ y = 5; x = 2 · 5 − 1 = 9.' },
      { enunciado: 'Resolva: <strong>{ y = x + 3 ; 2x + y = 15 }</strong>:', opcoes: ['(4, 7)', '(7, 4)', '(3, 6)', '(5, 8)'], correta: 0, explicacao: '2x + (x + 3) = 15 ⇒ 3x = 12 ⇒ x = 4; y = 4 + 3 = 7.' }
    ],
    nivel2: [
      { enunciado: 'Resolva: <strong>{ y = 3x − 2 ; 2x + y = 13 }</strong>:', opcoes: ['(3, 7)', '(7, 3)', '(4, 5)', '(2, 9)'], correta: 0, explicacao: '2x + 3x − 2 = 13 ⇒ 5x = 15 ⇒ x = 3, y = 7.' },
      { enunciado: 'Resolva: <strong>{ y = 2x − 1 ; 3x + y = 14 }</strong>:', opcoes: ['(3, 5)', '(5, 3)', '(4, 7)', '(2, 3)'], correta: 0, explicacao: '5x − 1 = 14 ⇒ x = 3, y = 5.' },
      { enunciado: 'Resolva: <strong>{ x = 3y + 2 ; 2x − y = 14 }</strong>:', opcoes: ['(8, 2)', '(2, 8)', '(11, 3)', '(5, 1)'], correta: 0, explicacao: '2(3y + 2) − y = 14 ⇒ 6y + 4 − y = 14 ⇒ 5y = 10 ⇒ y = 2; x = 3 · 2 + 2 = 8.' },
      { enunciado: 'Resolva: <strong>{ 2x − y = 5 ; x + 3y = 13 }</strong>:', opcoes: ['(4, 3)', '(3, 4)', '(5, 5)', '(2, −1)'], correta: 0, explicacao: 'Isolando y na 1ª: y = 2x − 5. Na 2ª: x + 3(2x − 5) = 13 ⇒ 7x − 15 = 13 ⇒ 7x = 28 ⇒ x = 4; y = 3.' },
      { enunciado: 'Resolva: <strong>{ x − y = 2 ; 2x + 3y = 19 }</strong>:', opcoes: ['(5, 3)', '(3, 5)', '(6, 4)', '(4, 2)'], correta: 0, explicacao: 'Isolando x = y + 2 na 1ª: 2(y + 2) + 3y = 19 ⇒ 5y + 4 = 19 ⇒ 5y = 15 ⇒ y = 3; x = 5.' }
    ],
    nivel3: [
      { enunciado: 'Em <strong>{ x − 2y = 1 ; 3x + y = 17 }</strong>, isolando x = 2y + 1, encontramos:', opcoes: ['(5, 2)', '(2, 5)', '(7, 3)', '(3, 8)'], correta: 0, explicacao: '3(2y + 1) + y = 17 ⇒ 7y = 14 ⇒ y = 2, x = 5.' },
      { enunciado: 'A soma de dois números é <strong>28</strong>, e o maior excede o dobro do menor em <strong>4 unidades</strong>. Qual é o <strong>produto</strong> desses dois números?', opcoes: ['160', '144', '180', '192'], correta: 0, explicacao: '{ x + y = 28 ; x = 2y + 4 }. Substituindo: (2y + 4) + y = 28 ⇒ 3y = 24 ⇒ y = 8 e x = 20. Produto = 20 · 8 = 160.' },
      { enunciado: 'Um retângulo tem perímetro de <strong>46 cm</strong>, e o comprimento tem <strong>5 cm a mais</strong> que a largura. Qual é a <strong>área</strong> desse retângulo?', opcoes: ['120 cm²', '126 cm²', '132 cm²', '110 cm²'], correta: 1, explicacao: '{ c + l = 23 ; c = l + 5 }. Substituindo: (l + 5) + l = 23 ⇒ 2l = 18 ⇒ l = 9 cm e c = 14 cm. Área = 14 · 9 = 126 cm².' },
      { enunciado: 'No sistema <strong>{ x − 3y = −2 ; 2x + 5y = 18 }</strong>, qual é o valor de <strong>x · y</strong>?', opcoes: ['6', '8', '10', '12'], correta: 1, explicacao: 'Isolando x na 1ª: x = 3y − 2. Na 2ª: 2(3y − 2) + 5y = 18 ⇒ 6y − 4 + 5y = 18 ⇒ 11y = 22 ⇒ y = 2. Logo x = 3(2) − 2 = 4. Produto x · y = 4 · 2 = 8.' }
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
