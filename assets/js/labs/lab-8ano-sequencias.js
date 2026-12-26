/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Construtor de Padrões e Sequências
   Livro 1 • Grupo 1 • Capítulo 2 • Módulo 7 (Sequências numéricas ou de figuras)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var PADROES = {
    palitos: {
      nome: 'Quadrados de Palitos',
      formula: 'aₙ = 3n + 1',
      recursiva: 'a₁ = 4  e  aₙ = aₙ₋₁ + 3',
      calc: function (n) { return 3 * n + 1; },
      unidade: 'palitos'
    },
    quadrados: {
      nome: 'Números Quadrados',
      formula: 'aₙ = n²',
      recursiva: 'a₁ = 1  e  aₙ = aₙ₋₁ + (2n − 1)',
      calc: function (n) { return n * n; },
      unidade: 'quadradinhos'
    },
    triangulares: {
      nome: 'Números Triangulares',
      formula: 'aₙ = n(n + 1) / 2',
      recursiva: 'a₁ = 1  e  aₙ = aₙ₋₁ + n',
      calc: function (n) { return (n * (n + 1)) / 2; },
      unidade: 'bolinhas'
    },
    impares: {
      nome: 'Sequência dos Ímpares',
      formula: 'aₙ = 2n − 1',
      recursiva: 'a₁ = 1  e  aₙ = aₙ₋₁ + 2',
      calc: function (n) { return 2 * n - 1; },
      unidade: 'unidades'
    }
  };

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Qual é o próximo termo da sequência <strong>4, 7, 10, 13, ...</strong>?',
        opcoes: ['16', '15', '17', '19'],
        correta: 0,
        explicacao: 'A cada termo soma-se 3: 13 + 3 = 16.'
      },
      {
        enunciado: 'Na sequência dos números quadrados (<strong>1, 4, 9, 16, ...</strong>), qual é o 6º termo?',
        opcoes: ['36', '25', '32', '49'],
        correta: 0,
        explicacao: 'O termo geral é aₙ = n²; para n = 6, temos 6² = 36.'
      },
      {
        enunciado: 'Uma sequência tem lei de formação <strong>aₙ = 2n + 5</strong>. Qual é o valor de <strong>a₄</strong>?',
        opcoes: ['13', '11', '9', '15'],
        correta: 0,
        explicacao: 'Substituindo n = 4: 2 · 4 + 5 = 8 + 5 = 13.'
      },
      {
        enunciado: 'A sequência <strong>2, 4, 8, 16, 32, ...</strong> é obtida multiplicando cada termo por 2. Qual é o 7º termo?',
        opcoes: ['128', '64', '96', '256'],
        correta: 0,
        explicacao: 'a₆ = 64 e a₇ = 64 · 2 = 128.'
      },
      {
        enunciado: 'Na sequência dos números ímpares (<strong>1, 3, 5, 7, ...</strong>), qual é o <strong>10º termo</strong>?',
        opcoes: ['17', '19', '21', '20'],
        correta: 1,
        explicacao: 'O termo geral é aₙ = 2n − 1; para n = 10, temos 2 · 10 − 1 = 19.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Para montar quadrados lado a lado com palitos, a figura 1 usa 4 palitos, a figura 2 usa 7 e a figura 3 usa 10. Quantos palitos terá a <strong>figura 10</strong>?',
        opcoes: ['31 palitos', '30 palitos', '34 palitos', '40 palitos'],
        correta: 0,
        explicacao: 'Lei de formação: aₙ = 3n + 1. Para n = 10: 3(10) + 1 = 31 palitos.'
      },
      {
        enunciado: 'Na sequência de Fibonacci (<strong>1, 1, 2, 3, 5, 8, 13, ...</strong>), qual é o próximo termo após 13?',
        opcoes: ['21', '18', '20', '26'],
        correta: 0,
        explicacao: 'Cada termo a partir do 3º é a soma dos dois anteriores: 8 + 13 = 21.'
      },
      {
        enunciado: 'Uma sequência é definida recursivamente por <strong>a₁ = 3</strong> e <strong>aₙ = 2·aₙ₋₁ − 1</strong>. Qual é o valor de <strong>a₃</strong>?',
        opcoes: ['9', '5', '11', '7'],
        correta: 0,
        explicacao: 'a₂ = 2(3) − 1 = 5; a₃ = 2(5) − 1 = 9.'
      },
      {
        enunciado: 'Qual expressão representa o termo geral da sequência <strong>5, 9, 13, 17, ...</strong>?',
        opcoes: ['4n + 1', '4n + 5', '5n − 1', '3n + 2'],
        correta: 0,
        explicacao: 'A razão é +4 e para n = 1 temos 4(1) + 1 = 5.'
      },
      {
        enunciado: 'Na sequência dos números quadrados (<strong>aₙ = n²</strong>), qual é a diferença entre o <strong>8º termo</strong> e o <strong>7º termo</strong>?',
        opcoes: ['13', '14', '15', '17'],
        correta: 2,
        explicacao: 'a₈ = 64 e a₇ = 49 ⇒ 64 − 49 = 15 (que também é 2 · 8 − 1).'
      }
    ],
    nivel3: [
      {
        enunciado: 'Na sequência dos números triangulares (<strong>1, 3, 6, 10, 15, ...</strong>), quantas bolinhas há na <strong>8ª figura</strong>?',
        opcoes: ['36', '28', '32', '45'],
        correta: 0,
        explicacao: 'a₈ = 8 · 9 ÷ 2 = 36.'
      },
      {
        enunciado: 'Na sequência <strong>aₙ = 3n + 1</strong>, qual posição <strong>n</strong> corresponde ao termo igual a <strong>64</strong>?',
        opcoes: ['n = 21', 'n = 20', 'n = 22', 'n = 19'],
        correta: 0,
        explicacao: '3n + 1 = 64 ⇒ 3n = 63 ⇒ n = 21.'
      },
      {
        enunciado: 'Qual é a <strong>soma dos 6 primeiros números ímpares</strong> (1 + 3 + 5 + 7 + 9 + 11)?',
        opcoes: ['30', '35', '36', '42'],
        correta: 2,
        explicacao: 'A soma dos n primeiros números ímpares é sempre n²: 6² = 36.'
      },
      {
        enunciado: 'Em uma sequência de números triangulares, <strong>aₙ = n(n + 1) ÷ 2</strong>. Qual figura possui exatamente <strong>55 bolinhas</strong>?',
        opcoes: ['9ª figura', '10ª figura', '11ª figura', '12ª figura'],
        correta: 1,
        explicacao: 'Testando n = 10: 10 · 11 ÷ 2 = 110 ÷ 2 = 55 bolinhas.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-sequencias');
    if (!svg) return;
    iniciado = true;

    var tipo = 'palitos';
    var nAtual = 4;

    var rngN = document.getElementById('rng-seq-n');
    var valN = document.getElementById('val-seq-n');
    var elForm = document.getElementById('seq-formula');
    var elRec = document.getElementById('seq-recursiva');
    var elLista = document.getElementById('seq-lista');
    var camada = document.getElementById('camada-seq-dinamica');

    function desenhar() {
      var p = PADROES[tipo];
      var val = p.calc(nAtual);
      valN.textContent = 'n = ' + nAtual + ' (' + val + ' ' + p.unidade + ')';
      elForm.innerHTML = '<strong>Termo geral (não recursiva):</strong> ' + p.formula + ' ⇒ a<sub>' + nAtual + '</sub> = ' + val;
      elRec.innerHTML = '<strong>Lei recursiva:</strong> ' + p.recursiva;

      var termos = [];
      for (var i = 1; i <= 7; i++) {
        var v = p.calc(i);
        termos.push(i === nAtual ? ('<strong style="color:#2563eb; text-decoration:underline;">' + v + '</strong>') : String(v));
      }
      elLista.innerHTML = '<strong>Sequência:</strong> (' + termos.join(', ') + ', ...)';

      var h = '';
      h += '<rect x="18" y="18" width="404" height="264" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
      h += '<text x="220" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">' + p.nome + ' — Figura n = ' + nAtual + ' (' + val + ' ' + p.unidade + ')</text>';

      if (tipo === 'palitos') {
        var lado = Math.min(54, Math.floor(340 / nAtual));
        var startX = 220 - (nAtual * lado) / 2;
        var y0 = 135;
        for (var k = 0; k < nAtual; k++) {
          var xk = startX + k * lado;
          h += '<rect x="' + xk + '" y="' + y0 + '" width="' + lado + '" height="' + lado + '" fill="#eff6ff" stroke="#2563eb" stroke-width="4" rx="2"/>';
        }
        h += '<text x="220" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">1 palito inicial + ' + nAtual + ' × 3 palitos = ' + val + ' palitos</text>';
      } else if (tipo === 'quadrados') {
        var cell = Math.min(34, Math.floor(190 / nAtual));
        var totW = nAtual * cell;
        var sx = 220 - totW / 2;
        var sy = 160 - totW / 2;
        for (var r = 0; r < nAtual; r++) {
          for (var c = 0; c < nAtual; c++) {
            var cor = (r === nAtual - 1 || c === nAtual - 1) ? '#7c3aed' : '#3b82f6';
            h += '<rect x="' + (sx + c * cell + 2) + '" y="' + (sy + r * cell + 2) + '" width="' + (cell - 4) + '" height="' + (cell - 4) + '" rx="4" fill="' + cor + '" opacity="0.88"/>';
          }
        }
      } else if (tipo === 'triangulares') {
        var esp = Math.min(28, Math.floor(190 / nAtual));
        var baseY = 72;
        for (var row = 1; row <= nAtual; row++) {
          var rowW = (row - 1) * esp;
          for (var col = 0; col < row; col++) {
            var cx = 220 - rowW / 2 + col * esp;
            var cy = baseY + (row - 1) * esp;
            var fillC = (row === nAtual) ? '#16a34a' : '#2563eb';
            h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(5, esp * 0.34) + '" fill="' + fillC + '"/>';
          }
        }
      } else {
        // Barras verticais dos ímpares (escada)
        var bw = 38;
        var gap = 10;
        var totalW = nAtual * bw + (nAtual - 1) * gap;
        var xInit = 220 - totalW / 2;
        for (var b = 1; b <= nAtual; b++) {
          var vb = 2 * b - 1;
          var bh = vb * 14;
          var bx = xInit + (b - 1) * (bw + gap);
          h += '<rect x="' + bx + '" y="' + (252 - bh) + '" width="' + bw + '" height="' + bh + '" rx="5" fill="' + (b === nAtual ? '#7c3aed' : '#38bdf8') + '"/>';
          h += '<text x="' + (bx + bw / 2) + '" y="' + (246 - bh) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">' + vb + '</text>';
        }
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-seq-tipo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-seq-tipo').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        tipo = btn.getAttribute('data-tipo');
        desenhar();
      });
    });

    rngN.addEventListener('input', function () {
      nAtual = parseInt(rngN.value, 10);
      desenhar();
    });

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
            idAtividade: 'lab-8ef-l01-mod-07',
            titulo: 'Desafio: Sequências e Padrões',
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
