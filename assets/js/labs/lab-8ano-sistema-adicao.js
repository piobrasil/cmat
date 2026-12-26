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
      { enunciado: 'Resolva por adição: <strong>{ 2x + y = 11 ; x − y = 4 }</strong>:', opcoes: ['(5, 1)', '(4, 3)', '(6, 2)', '(3, 5)'], correta: 0, explicacao: '3x = 15 ⇒ x = 5; 5 − y = 4 ⇒ y = 1.' },
      { enunciado: 'Resolva por adição: <strong>{ x + y = 14 ; x − y = 6 }</strong>:', opcoes: ['(10, 4)', '(4, 10)', '(9, 5)', '(8, 6)'], correta: 0, explicacao: 'Somando as equações: 2x = 20 ⇒ x = 10; 10 + y = 14 ⇒ y = 4.' },
      { enunciado: 'Resolva por adição: <strong>{ x + 2y = 13 ; −x + y = 2 }</strong>:', opcoes: ['(3, 5)', '(5, 3)', '(1, 6)', '(7, 3)'], correta: 0, explicacao: 'Somando as equações (+x e −x cancelam): 3y = 15 ⇒ y = 5; x + 10 = 13 ⇒ x = 3.' },
      { enunciado: 'No método da adição, qual é o objetivo principal de somar (ou subtrair) as duas equações do sistema?', opcoes: ['Eliminar uma das incógnitas', 'Aumentar o grau da equação', 'Transformar em fração', 'Trocar x por y'], correta: 0, explicacao: 'Quando os coeficientes de uma incógnita são opostos (ex.: +y e −y), a soma a cancela e deixa apenas uma variável.' }
    ],
    nivel2: [
      { enunciado: 'Resolva: <strong>{ x + y = 9 ; 2x − y = 6 }</strong>:', opcoes: ['(5, 4)', '(4, 5)', '(6, 3)', '(3, 6)'], correta: 0, explicacao: '3x = 15 ⇒ x = 5; y = 4.' },
      { enunciado: 'Resolva: <strong>{ 2x + 3y = 12 ; 2x + y = 8 }</strong>:', opcoes: ['(3, 2)', '(2, 3)', '(4, 0)', '(1, 6)'], correta: 0, explicacao: 'Subtraindo as equações: 2y = 4 ⇒ y = 2; x = 3.' },
      { enunciado: 'Resolva multiplicando uma equação: <strong>{ x + y = 8 ; 3x + 2y = 19 }</strong>:', opcoes: ['(3, 5)', '(5, 3)', '(4, 4)', '(2, 6)'], correta: 0, explicacao: 'Multiplicando a 1ª por −2: −2x − 2y = −16. Somando com a 2ª: x = 3; logo y = 8 − 3 = 5.' },
      { enunciado: 'Resolva: <strong>{ 3x + y = 11 ; x − 2y = −1 }</strong>:', opcoes: ['(3, 2)', '(2, 3)', '(4, −1)', '(1, 8)'], correta: 0, explicacao: 'Multiplicando a 1ª por 2: 6x + 2y = 22. Somando com a 2ª: 7x = 21 ⇒ x = 3; 9 + y = 11 ⇒ y = 2.' },
      { enunciado: 'Resolva: <strong>{ 4x + 3y = 22 ; 2x − 3y = 2 }</strong>:', opcoes: ['(4, 2)', '(2, 4)', '(3, 3)', '(5, 1)'], correta: 0, explicacao: 'Somando as equações (+3y e −3y cancelam): 6x = 24 ⇒ x = 4; 16 + 3y = 22 ⇒ 3y = 6 ⇒ y = 2.' }
    ],
    nivel3: [
      { enunciado: 'Qual é o valor de <strong>x + y</strong> no sistema <strong>{ 3x + 2y = 19 ; 2x + 3y = 16 }</strong>?', opcoes: ['7', '35', '5', '10'], correta: 0, explicacao: 'Somando as duas: 5x + 5y = 35 ⇒ x + y = 7!' },
      { enunciado: 'Em um estacionamento há carros (4 rodas) e motos (2 rodas), totalizando <strong>15 veículos</strong> e <strong>46 rodas</strong>. Quantos carros e quantas motos há?', opcoes: ['8 carros e 7 motos', '7 carros e 8 motos', '9 carros e 6 motos', '10 carros e 5 motos'], correta: 0, explicacao: '{ c + m = 15 ; 4c + 2m = 46 }. Multiplicando a 1ª por −2: −2c − 2m = −30. Somando: 2c = 16 ⇒ c = 8; logo m = 15 − 8 = 7.' },
      { enunciado: 'Resolva pelo método da adição o sistema <strong>{ 3x + 4y = 26 ; 2x − 3y = 6 }</strong>:', opcoes: ['(4, 2)', '(6, 2)', '(2, 5)', '(5, 3)'], correta: 1, explicacao: 'Multiplicando a 1ª por 3 e a 2ª por 4: 9x + 12y = 78 e 8x − 12y = 24. Somando: 17x = 102 ⇒ x = 6. Substituindo na 2ª: 12 − 3y = 6 ⇒ 3y = 6 ⇒ y = 2.' },
      { enunciado: 'Qual é o valor de <strong>x − y</strong> no sistema <strong>{ 5x + 2y = 27 ; 2x + 5y = 15 }</strong>?', opcoes: ['2', '3', '4', '6'], correta: 2, explicacao: 'Subtraindo a 2ª equação da 1ª: (5x − 2x) + (2y − 5y) = 27 − 15 ⇒ 3x − 3y = 12 ⇒ dividindo por 3: x − y = 4.' }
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
