/* =========================================================================
   CMAT 8º Ano — Laboratório: Máquina de Padrões e Variável n (Mód. 55–56)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Na expressão <strong>a<sub>n</sub> = 3n + 1</strong>, qual é o valor do 5º termo (n = 5)?', opcoes: ['16', '15', '18', '13'], correta: 0, explicacao: '3 · 5 + 1 = 15 + 1 = 16.' },
      { enunciado: 'Qual expressão representa o <strong>dobro de um número n</strong>?', opcoes: ['2n', 'n + 2', 'n²', 'n/2'], correta: 0, explicacao: 'Dobro significa multiplicar por 2: 2n.' },
      { enunciado: 'Qual é o próximo termo da sequência <strong>4, 7, 10, 13, ...</strong>?', opcoes: ['16', '15', '17', '18'], correta: 0, explicacao: 'A sequência cresce de 3 em 3: 13 + 3 = 16.' },
      { enunciado: 'Qual expressão gera sempre números <strong>ímpares</strong> (n ≥ 1)?', opcoes: ['2n − 1', '2n', '2n + 2', '4n'], correta: 0, explicacao: 'Para n = 1, 2, 3...: 1, 3, 5, 7...' }
    ],
    nivel2: [
      { enunciado: 'Qual é a lei de formação da sequência <strong>5, 9, 13, 17, ...</strong>?', opcoes: ['4n + 1', '4n + 5', '5n + 4', '3n + 2'], correta: 0, explicacao: 'Cresce de 4 em 4 e para n = 1 temos 4·1 + 1 = 5.' },
      { enunciado: 'Em uma fileira de quadrados de palitos (P = 3n + 1), quantos palitos são necessários para <strong>12 quadrados</strong>?', opcoes: ['37', '36', '48', '34'], correta: 0, explicacao: 'P(12) = 3 · 12 + 1 = 37 palitos.' },
      { enunciado: 'Se a<sub>n</sub> = 5n − 2, qual é a posição <strong>n</strong> do termo igual a <strong>38</strong>?', opcoes: ['n = 8', 'n = 7', 'n = 9', 'n = 10'], correta: 0, explicacao: '5n − 2 = 38 ⇒ 5n = 40 ⇒ n = 8.' }
    ],
    nivel3: [
      { enunciado: 'Na sequência <strong>20, 17, 14, 11, ...</strong>, qual é o termo geral a<sub>n</sub>?', opcoes: ['23 − 3n', '20 − 3n', '3n − 20', '17 − 3n'], correta: 0, explicacao: 'Para n = 1: 23 − 3(1) = 20; decresce 3 a cada passo.' },
      { enunciado: 'Uma sequência de triângulos ligados usa 3, 5, 7, 9, ... palitos. Quantos palitos formam <strong>30 triângulos</strong>?', opcoes: ['61', '60', '63', '90'], correta: 0, explicacao: 'P(n) = 2n + 1 ⇒ P(30) = 61 palitos.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-vp');
    if (!svg) return;
    iniciado = true;

    var rngN = document.getElementById('rng-vp-n');
    var rngR = document.getElementById('rng-vp-r');
    var rngB = document.getElementById('rng-vp-b');
    var valN = document.getElementById('val-vp-n');
    var valR = document.getElementById('val-vp-r');
    var valB = document.getElementById('val-vp-b');
    var elF = document.getElementById('vp-formula');
    var elSeq = document.getElementById('vp-seq');
    var camada = document.getElementById('camada-vp-dinamica');

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      var r = parseInt(rngR.value, 10);
      var b = parseInt(rngB.value, 10);
      valN.textContent = n;
      valR.textContent = r;
      valB.textContent = b;
      var val = r * n + b;
      var expr = (r === 1 ? 'n' : r + 'n') + (b > 0 ? ' + ' + b : '');
      elF.innerHTML = 'a<sub>n</sub> = ' + expr + ' &nbsp;⇒&nbsp; a<sub>' + n + '</sub> = ' + val;
      var seq = [];
      for (var k = 1; k <= 5; k++) seq.push(r * k + b);
      elSeq.textContent = 'Primeiros termos: ' + seq.join(', ') + ', ...';

      var h = '<rect x="16" y="14" width="408" height="236" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>';
      var maxBars = Math.min(n, 7);
      var maxVal = Math.max(1, r * maxBars + b);
      var bw = Math.floor(330 / maxBars) - 10;
      for (var i = 1; i <= maxBars; i++) {
        var v = r * i + b;
        var bh = Math.round((v / maxVal) * 150);
        var x = 44 + (i - 1) * (bw + 10);
        var y = 212 - bh;
        var dest = (i === maxBars);
        h += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="6" fill="' + (dest ? '#2563eb' : '#93c5fd') + '" stroke="' + (dest ? '#1d4ed8' : '#3b82f6') + '" stroke-width="1.5"/>';
        h += '<text x="' + (x + bw / 2) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">' + v + '</text>';
        h += '<text x="' + (x + bw / 2) + '" y="230" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">n=' + i + '</text>';
      }
      if (n > 7) {
        h += '<text x="220" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Para n = ' + n + ': a(' + n + ') = ' + r + '·' + n + (b ? ' + ' + b : '') + ' = ' + val + '</text>';
      } else {
        h += '<text x="220" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Crescimento constante: +' + r + ' a cada posição</text>';
      }
      camada.innerHTML = h;
    }
    [rngN, rngR, rngB].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l04-mod-55-56',
            titulo: 'Desafio: A Variável e Padrões',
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
