/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Lupa de Aproximação Decimal de Raízes
   Livro 1 • Grupo 1 • Capítulo 3 • Módulos 11 e 12 (Extraindo raízes)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Entre quais dois números inteiros consecutivos está localizado <strong>√20</strong>?',
        opcoes: ['Entre 4 e 5', 'Entre 3 e 4', 'Entre 5 e 6', 'Entre 19 e 21'],
        correta: 0,
        explicacao: '4² = 16 e 5² = 25; como 16 < 20 < 25, temos 4 < √20 < 5.'
      },
      {
        enunciado: 'Entre quais dois inteiros consecutivos encontra-se <strong>√50</strong>?',
        opcoes: ['Entre 7 e 8', 'Entre 6 e 7', 'Entre 8 e 9', 'Entre 5 e 6'],
        correta: 0,
        explicacao: '7² = 49 e 8² = 64 ⇒ 7 < √50 < 8 (bem próximo de 7).'
      },
      {
        enunciado: 'Sabendo que <strong>1,4² = 1,96</strong> e <strong>1,5² = 2,25</strong>, qual é a melhor aproximação de <strong>√2</strong> com 1 casa decimal?',
        opcoes: ['1,4', '1,5', '1,3', '1,6'],
        correta: 0,
        explicacao: '1,96 está muito mais próximo de 2 do que 2,25; logo √2 ≈ 1,4.'
      },
      {
        enunciado: 'Qual número abaixo é <strong>irracional</strong>?',
        opcoes: ['√10', '√9', '√16', '√0,25'],
        correta: 0,
        explicacao: '10 não é quadrado perfeito, logo √10 ≈ 3,1622... é irracional.'
      },
      {
        enunciado: 'Entre quais dois inteiros consecutivos está localizado <strong>√32</strong>?',
        opcoes: ['Entre 4 e 5', 'Entre 5 e 6', 'Entre 6 e 7', 'Entre 7 e 8'],
        correta: 1,
        explicacao: '5² = 25 e 6² = 36; como 25 < 32 < 36, temos 5 < √32 < 6.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é a melhor aproximação de <strong>√30</strong> com uma casa decimal?',
        opcoes: ['5,5', '5,2', '5,8', '6,1'],
        correta: 0,
        explicacao: '5,4² = 29,16 e 5,5² = 30,25. Como 30,25 é mais próximo de 30, √30 ≈ 5,5.'
      },
      {
        enunciado: 'Qual é a melhor aproximação de <strong>√12</strong> com uma casa decimal?',
        opcoes: ['3,5', '3,2', '3,8', '3,1'],
        correta: 0,
        explicacao: '3,4² = 11,56 e 3,5² = 12,25; 12,25 está mais próximo de 12 (√12 ≈ 3,46 ≈ 3,5).'
      },
      {
        enunciado: 'Quantos números inteiros existem entre <strong>√5</strong> e <strong>√30</strong>?',
        opcoes: ['3 inteiros (3, 4 e 5)', '2 inteiros (3 e 4)', '4 inteiros (2, 3, 4 e 5)', '5 inteiros'],
        correta: 0,
        explicacao: '√5 ≈ 2,24 e √30 ≈ 5,48. Os inteiros nesse intervalo são 3, 4 e 5.'
      },
      {
        enunciado: 'Um quadrado tem área de <strong>40 cm²</strong>. Seu lado mede aproximadamente:',
        opcoes: ['6,3 cm', '6,8 cm', '5,9 cm', '7,1 cm'],
        correta: 0,
        explicacao: '6,3² = 39,69 e 6,4² = 40,96 ⇒ √40 ≈ 6,3 cm.'
      },
      {
        enunciado: 'Qual é a melhor aproximação de <strong>√18</strong> com uma casa decimal?',
        opcoes: ['4,5', '4,3', '4,2', '4,1'],
        correta: 2,
        explicacao: '4,2² = 17,64 (diferença 0,36) e 4,3² = 18,49 (diferença 0,49); logo √18 ≈ 4,2.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Usando <strong>√2 ≈ 1,41</strong> e <strong>√3 ≈ 1,73</strong>, qual é o valor aproximado de <strong>√2 + √3</strong>?',
        opcoes: ['3,14', '2,24', '3,46', '2,82'],
        correta: 0,
        explicacao: '1,41 + 1,73 = 3,14 (uma coincidência curiosa próxima de π!).'
      },
      {
        enunciado: 'Qual é o valor de <strong>√75</strong> aproximado na primeira casa decimal?',
        opcoes: ['8,7', '8,3', '8,9', '7,9'],
        correta: 0,
        explicacao: '8,6² = 73,96 e 8,7² = 75,69 ⇒ √75 ≈ 8,66 ≈ 8,7.'
      },
      {
        enunciado: 'Quantos números inteiros existem entre <strong>√10</strong> e <strong>√80</strong>?',
        opcoes: ['4 inteiros (4, 5, 6 e 7)', '5 inteiros (4, 5, 6, 7 e 8)', '6 inteiros (3, 4, 5, 6, 7 e 8)', '7 inteiros'],
        correta: 1,
        explicacao: 'Como 3 < √10 < 4 e 8 < √80 < 9, os inteiros nesse intervalo são 4, 5, 6, 7 e 8 (5 inteiros).'
      },
      {
        enunciado: 'Sabendo que <strong>√2 ≈ 1,414</strong>, qual é a melhor aproximação de <strong>√8</strong> com duas casas decimais?',
        opcoes: ['2,41', '2,72', '2,83', '2,94'],
        correta: 2,
        explicacao: 'Como √8 = √(4 · 2) = 2√2, temos 2 · 1,414 = 2,828 ≈ 2,83.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-aprox');
    if (!svg) return;
    iniciado = true;

    var rngN = document.getElementById('rng-apx-n');
    var rngTent = document.getElementById('rng-apx-tent');
    var valN = document.getElementById('val-apx-n');
    var valTent = document.getElementById('val-apx-tent');
    var elEnq = document.getElementById('apx-enquadra');
    var elComp = document.getElementById('apx-comp');
    var elReal = document.getElementById('apx-real');
    var camada = document.getElementById('camada-apx-dinamica');

    function ajustarRangeTent(n) {
      var k = Math.floor(Math.sqrt(n));
      rngTent.min = String(k);
      rngTent.max = String(k + 1);
      rngTent.step = '0.05';
      var meio = k + 0.5;
      rngTent.value = String(meio);
    }

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      var k = Math.floor(Math.sqrt(n));
      var tent = parseFloat(rngTent.value);
      if (tent < k || tent > k + 1) {
        ajustarRangeTent(n);
        tent = parseFloat(rngTent.value);
      }
      var tent2 = tent * tent;
      var real = Math.sqrt(n);
      var erro = Math.abs(tent2 - n);

      valN.textContent = '√' + n;
      valTent.textContent = tent.toFixed(2).replace('.', ',');
      elEnq.innerHTML = '<strong>Enquadramento inteiro:</strong> ' + k + ' &lt; √' + n + ' &lt; ' + (k + 1) + ' (pois ' + (k * k) + ' &lt; ' + n + ' &lt; ' + ((k + 1) * (k + 1)) + ')';
      elComp.innerHTML = '<strong>Seu teste:</strong> (' + tent.toFixed(2).replace('.', ',') + ')<sup>2</sup> = <strong>' + tent2.toFixed(4).replace('.', ',') + '</strong> ' +
        (erro < 0.25 ? '<span style="color:#16a34a;">(Muito perto!)</span>' : (tent2 < n ? '(Ainda menor que ' + n + ')' : '(Passou de ' + n + ')'));
      elReal.innerHTML = '<strong>Valor com 4 casas:</strong> √' + n + ' ≈ ' + real.toFixed(4).replace('.', ',');

      var yEixo = 165;
      var xL = 50, xR = 390;
      var toX = function (v) { return xL + (v - k) * (xR - xL); };

      var h = '';
      // Malha
      for (var gx = 50; gx <= 390; gx += 34) {
        h += '<line x1="' + gx + '" y1="30" x2="' + gx + '" y2="255" stroke="#e2e8f0" stroke-width="0.9"/>';
      }
      for (var gy = 40; gy <= 250; gy += 35) {
        h += '<line x1="35" y1="' + gy + '" x2="405" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.9"/>';
      }

      // Eixo ampliado de k até k+1
      h += '<line x1="36" y1="' + yEixo + '" x2="404" y2="' + yEixo + '" stroke="#0f172a" stroke-width="2.5"/>';
      for (var d = 0; d <= 10; d++) {
        var valTick = k + d / 10;
        var px = toX(valTick);
        var grande = (d === 0 || d === 5 || d === 10);
        h += '<line x1="' + px.toFixed(1) + '" y1="' + (yEixo - (grande ? 9 : 5)) + '" x2="' + px.toFixed(1) + '" y2="' + (yEixo + (grande ? 9 : 5)) + '" stroke="#0f172a" stroke-width="' + (grande ? '2' : '1.2') + '"/>';
        if (d % 2 === 0 || d === 5) {
          h += '<text x="' + px.toFixed(1) + '" y="' + (yEixo + 25) + '" text-anchor="middle" font-size="11" font-weight="' + (grande ? '800' : '600') + '" fill="#334155">' + valTick.toFixed(1).replace('.', ',') + '</text>';
        }
      }

      // Marcador real de √N
      var pxReal = toX(real);
      h += '<circle cx="' + pxReal.toFixed(1) + '" cy="' + yEixo + '" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"/>';
      h += '<text x="' + pxReal.toFixed(1) + '" y="' + (yEixo + 46) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">√' + n + ' ≈ ' + real.toFixed(2).replace('.', ',') + '</text>';

      // Marcador da tentativa do aluno
      var pxT = toX(tent);
      h += '<circle cx="' + pxT.toFixed(1) + '" cy="' + yEixo + '" r="7" fill="#7c3aed" stroke="#ffffff" stroke-width="2"/>';
      h += '<rect x="' + (pxT - 54).toFixed(1) + '" y="48" width="108" height="40" rx="8" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>';
      h += '<text x="' + pxT.toFixed(1) + '" y="65" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6d28d9">x = ' + tent.toFixed(2).replace('.', ',') + '</text>';
      h += '<text x="' + pxT.toFixed(1) + '" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">x² = ' + tent2.toFixed(2).replace('.', ',') + '</text>';
      h += '<line x1="' + pxT.toFixed(1) + '" y1="88" x2="' + pxT.toFixed(1) + '" y2="' + (yEixo - 8) + '" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3 3"/>';

      camada.innerHTML = h;
    }

    rngN.addEventListener('input', function () {
      ajustarRangeTent(parseInt(rngN.value, 10));
      desenhar();
    });
    rngTent.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l01-mod-11-12',
            titulo: 'Desafio: Extraindo Raízes',
            banco: BANCO
          });
        }
      });
    });

    ajustarRangeTent(parseInt(rngN.value, 10));
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
