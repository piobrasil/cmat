/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Construção de Triângulos (LLL/LAL/ALA)
   Livro 3 • Grupo 3 • Capítulo 8 • Módulos 50 a 52
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Para construir um triângulo conhecendo as medidas dos seus <strong>três lados</strong>, utilizamos qual caso?',
        opcoes: ['LLL (Lado–Lado–Lado)', 'ALA (Ângulo–Lado–Ângulo)', 'AAA (três ângulos)', 'LAL apenas'],
        correta: 0,
        explicacao: 'Com régua e compasso, traçamos a base e cruzamos dois arcos com os raios dos outros dois lados (caso LLL).'
      },
      {
        enunciado: 'Conhecendo apenas os <strong>três ângulos</strong> de um triângulo (ex.: 60°, 60°, 60°), conseguimos determinar um triângulo único?',
        opcoes: ['Não (existem infinitos triângulos semelhantes de tamanhos diferentes)', 'Sim, existe apenas um', 'Não existe nenhum triângulo', 'Sim, sempre com lado 1 cm'],
        correta: 0,
        explicacao: 'Conhecer apenas os ângulos define a forma, mas não o tamanho (precisamos de pelo menos um lado).'
      },
      {
        enunciado: 'No caso <strong>LAL</strong> de construção, o ângulo conhecido deve estar:',
        opcoes: ['Compreendido entre os dois lados dados', 'Oposto ao maior lado sempre', 'Fora do triângulo', 'Sempre igual a 90°'],
        correta: 0,
        explicacao: 'LAL significa Lado–Ângulo–Lado: o ângulo fica exatamente entre os dois lados conhecidos.'
      },
      {
        enunciado: 'Na construção de um triângulo equilátero de lado 5 cm com compasso, a abertura do compasso usada nos arcos é:',
        opcoes: ['5 cm', '2,5 cm', '10 cm', '15 cm'],
        correta: 0,
        explicacao: 'Como os três lados são congruentes (5 cm), os dois arcos centrados em A e B têm raio igual a 5 cm.'
      },
      {
        enunciado: 'Qual conjunto de medidas abaixo <strong>permite</strong> construir um triângulo?',
        opcoes: ['2 cm, 3 cm e 5 cm', '3 cm, 4 cm e 6 cm', '2 cm, 4 cm e 7 cm', '1 cm, 5 cm e 8 cm'],
        correta: 1,
        explicacao: 'Pela condição de existência, a soma dos dois lados menores deve superar o maior: 3 + 4 = 7 > 6.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Ao construir um triângulo de lados <strong>6 cm, 5 cm e 4 cm</strong> com compasso, o terceiro vértice C é obtido pelo:',
        opcoes: ['Cruzamento do arco de raio 5 cm (centro A) com o arco de raio 4 cm (centro B)', 'Ponto médio de AB', 'Traçado da bissetriz', 'Ângulo reto em A'],
        correta: 0,
        explicacao: 'A interseção dos dois arcos garante AC = 5 cm e BC = 4 cm simultaneamente.'
      },
      {
        enunciado: 'No caso <strong>ALA</strong>, conhecemos um lado e os:',
        opcoes: ['Dois ângulos adjacentes a esse lado', 'Dois lados opostos', 'Três vértices sem lados', 'Ângulos externos apenas'],
        correta: 0,
        explicacao: 'Traçamos o lado base e construímos os dois ângulos nas extremidades; o cruzamento das semirretas define o 3º vértice.'
      },
      {
        enunciado: 'Quantos triângulos (a menos de posição/rotação) podem ser construídos com lados <strong>7 cm, 8 cm e 9 cm</strong>?',
        opcoes: ['Exatamente um (único)', 'Infinitos de tamanhos diferentes', 'Nenhum', 'Exatamente dois diferentes'],
        correta: 0,
        explicacao: 'Como 7 + 8 > 9, os três lados definem um único triângulo rígido (caso LLL).'
      },
      {
        enunciado: 'Por que o triângulo é a figura mais usada em pontes, torres e telhados?',
        opcoes: ['Pela sua rigidez geométrica (lados fixos impedem deformação)', 'Por ser o polígono com mais lados', 'Por ter sempre ângulos de 90°', 'Por ter área sempre inteira'],
        correta: 0,
        explicacao: 'A unicidade do caso LLL garante que um triângulo com lados fixos não pode ser deformado sem quebrar.'
      },
      {
        enunciado: 'Na construção de um triângulo pelo caso <strong>LAL</strong> com AB = 6 cm, AC = 5 cm e Â = 60°, após traçar AB = 6 cm devemos:',
        opcoes: ['Traçar a mediatriz de AB e marcar 5 cm', 'Construir 60° em B e marcar 6 cm', 'Construir 60° em A e marcar C a 5 cm sobre essa semirreta', 'Cruzar dois arcos de 6 cm'],
        correta: 2,
        explicacao: 'Marcando o ângulo Â = 60° na extremidade A e medindo AC = 5 cm sobre seu lado, obtemos o vértice C.'
      }
    ],
    nivel3: [
      {
        enunciado: 'No caso ALA, se a soma dos dois ângulos dados na base for <strong>180°</strong> (ex.: 100° e 80°), o que ocorre com as semirretas?',
        opcoes: ['Ficam paralelas e não formam triângulo', 'Formam um triângulo retângulo', 'Cruzam-se no ponto médio', 'Formam um triângulo equilátero'],
        correta: 0,
        explicacao: 'Como a soma dos internos deve ser 180°, dois ângulos somando 180° deixam 0° para o 3º vértice (retas paralelas).'
      },
      {
        enunciado: 'Se construirmos um triângulo com base AB = 6 cm e arcos de raios <strong>2 cm</strong> (em A) e <strong>3 cm</strong> (em B), os arcos:',
        opcoes: ['Não se cruzam (2 + 3 < 6)', 'Cruzam-se em dois pontos', 'Formam um triângulo retângulo', 'São tangentes no ponto médio'],
        correta: 0,
        explicacao: 'Como 2 + 3 = 5 < 6, os arcos não alcançam um ao outro.'
      },
      {
        enunciado: 'Para construir um triângulo isósceles de base <strong>BC = 8 cm</strong> e altura <strong>3 cm</strong>, traçamos a mediatriz de BC (ponto médio M) e marcamos A a 3 cm de M. Quanto medem <strong>AB</strong> e <strong>AC</strong>?',
        opcoes: ['4 cm', '5 cm', '6 cm', '7 cm'],
        correta: 1,
        explicacao: 'Como BM = 4 cm e AM = 3 cm formam um ângulo reto em M, temos AB = AC = √(4² + 3²) = √25 = 5 cm.'
      },
      {
        enunciado: 'Dois lados de um triângulo medem <strong>7 cm</strong> e <strong>11 cm</strong>. Sendo o terceiro lado um número <strong>inteiro</strong>, quais são o menor e o maior valor possíveis para ele?',
        opcoes: ['4 cm e 18 cm', '5 cm e 18 cm', '5 cm e 17 cm', '6 cm e 16 cm'],
        correta: 2,
        explicacao: 'Pela desigualdade triangular: 11 − 7 < x < 11 + 7 ⇒ 4 < x < 18. Para x inteiro: mínimo 5 cm e máximo 17 cm.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-triconst');
    if (!svg) return;
    iniciado = true;

    var passo = 3;
    var rngPasso = document.getElementById('rng-tc-passo');
    var valPasso = document.getElementById('val-tc-passo');
    var elDesc = document.getElementById('tc-desc');
    var camada = document.getElementById('camada-tc-dinamica');
    var tools = window.CMAT_DEMO && window.CMAT_DEMO.tools;
    var gTools = tools ? tools.camada(svg, 'cmat-tools-triconst') : null;
    var toggleTools = tools ? tools.criarToggle(document.getElementById('painel-lab-explorar'), desenhar, {
      titulo: 'Régua e compasso',
      dicaInativo: 'Dica: ative para ver a régua graduada e o compasso posicionados em cada etapa!'
    }) : null;

    function desenhar() {
      valPasso.textContent = 'Etapa ' + passo + ' / 3';
      // Triângulo LLL: base AB = 6 cm (180 px), AC = 5 cm (150 px), BC = 4 cm (120 px)
      var ax = 120, ay = 225, bx = 300, by = 225;
      var rA = 150, rB = 120, d = 180;
      // Interseção dos círculos
      var xOff = (d * d + rA * rA - rB * rB) / (2 * d);
      var yOff = Math.sqrt(rA * rA - xOff * xOff);
      var cx = ax + xOff, cy = ay - yOff;

      var textos = [
        'Etapa 0: Traçamos a base AB = 6 cm com a régua.',
        'Etapa 1: Compasso centrado em A com abertura de 5 cm (lado AC).',
        'Etapa 2: Compasso centrado em B com abertura de 4 cm (lado BC) — os arcos se cruzam em C!',
        'Etapa 3: Ligamos A até C e B até C, fechando o único triângulo de lados 6 cm, 5 cm e 4 cm!'
      ];
      elDesc.textContent = textos[passo];

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      for (var gy = 20; gy <= 275; gy += 20) h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';

      // Base AB
      h += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '" stroke="#0f172a" stroke-width="3"/>';
      h += '<circle cx="' + ax + '" cy="' + ay + '" r="4.5" fill="#2563eb"/><text x="' + (ax - 14) + '" y="' + (ay + 5) + '" font-size="13" font-weight="800" fill="#1e3a8a">A</text>';
      h += '<circle cx="' + bx + '" cy="' + by + '" r="4.5" fill="#2563eb"/><text x="' + (bx + 8) + '" y="' + (by + 5) + '" font-size="13" font-weight="800" fill="#1e3a8a">B</text>';
      h += '<text x="210" y="' + (ay + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">Base AB = 6 cm</text>';

      if (passo >= 1) {
        h += '<circle cx="' + ax + '" cy="' + ay + '" r="' + rA + '" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.85"/>';
      }
      if (passo >= 2) {
        h += '<circle cx="' + bx + '" cy="' + by + '" r="' + rB + '" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.85"/>';
        h += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5" fill="#dc2626"/>';
        h += '<text x="' + (cx + 8).toFixed(1) + '" y="' + (cy - 6).toFixed(1) + '" font-size="13" font-weight="800" fill="#dc2626">C</text>';
      }
      if (passo >= 3) {
        h += '<polygon points="' + ax + ',' + ay + ' ' + bx + ',' + by + ' ' + cx.toFixed(1) + ',' + cy.toFixed(1) + '" fill="#dbeafe" fill-opacity="0.45" stroke="#16a34a" stroke-width="3"/>';
        h += '<text x="' + ((ax + cx) / 2 - 18).toFixed(1) + '" y="' + ((ay + cy) / 2).toFixed(1) + '" font-size="12" font-weight="800" fill="#6d28d9">5 cm</text>';
        h += '<text x="' + ((bx + cx) / 2 + 8).toFixed(1) + '" y="' + ((by + cy) / 2).toFixed(1) + '" font-size="12" font-weight="800" fill="#0284c7">4 cm</text>';
      }

      camada.innerHTML = h;

      if (gTools) {
        while (gTools.firstChild) gTools.removeChild(gTools.firstChild);
        if (toggleTools && toggleTools.isAtivo()) {
          if (passo === 0) {
            tools.regua(gTools, ax, ay, bx, by, { side: 1, margin: 16, graduada: true, tickStep: 15, width: 20, label: '6 cm', opacity: 0.88 });
            tools.lapis(gTools, bx, by, { cor: '#0f172a', angleDeg: -42, opacity: 0.92 });
          } else if (passo === 1) {
            var tpA = tools.arcTip(ax, ay, rA, 50);
            tools.compasso(gTools, ax, ay, tpA[0], tpA[1], { cor: '#7c3aed', legLen: 94, opacity: 0.94 });
          } else if (passo === 2) {
            tools.compasso(gTools, bx, by, cx, cy, { cor: '#0284c7', legLen: 90, opacity: 0.94 });
          } else {
            tools.regua(gTools, ax, ay, cx, cy, { side: 1, margin: 14, graduada: true, tickStep: 15, width: 19, label: '5 cm', opacity: 0.84 });
            tools.lapis(gTools, cx, cy, { cor: '#16a34a', angleDeg: -40, opacity: 0.92 });
          }
        }
      }
    }

    rngPasso.addEventListener('input', function () {
      passo = parseInt(rngPasso.value, 10);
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
            idAtividade: 'lab-8ef-l03-mod-50-52',
            titulo: 'Desafio: Construção de Triângulos',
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
