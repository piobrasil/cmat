/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Propriedades dos Triângulos
   Livro 3 • Grupo 3 • Capítulo 8 • Módulos 46 a 49
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'A soma das medidas dos <strong>ângulos internos</strong> de qualquer triângulo é sempre:',
        opcoes: ['180°', '360°', '90°', '270°'],
        correta: 0,
        explicacao: 'Em todo triângulo euclidiano, Â + B̂ + Ĉ = 180°.'
      },
      {
        enunciado: 'Um triângulo tem dois ângulos internos medindo <strong>45°</strong> e <strong>65°</strong>. Quanto mede o terceiro ângulo?',
        opcoes: ['70°', '80°', '60°', '90°'],
        correta: 0,
        explicacao: '180° − (45° + 65°) = 180° − 110° = 70°.'
      },
      {
        enunciado: 'A soma dos <strong>ângulos externos</strong> (um por vértice) de qualquer triângulo é sempre:',
        opcoes: ['360°', '180°', '540°', '90°'],
        correta: 0,
        explicacao: 'A soma dos ângulos externos de qualquer polígono convexo é 360°.'
      },
      {
        enunciado: 'Um triângulo com todos os três ângulos internos menores que 90° é classificado como:',
        opcoes: ['Acutângulo', 'Retângulo', 'Obtusângulo', 'Equilátero apenas'],
        correta: 0,
        explicacao: 'Três ângulos agudos (< 90°) caracterizam um triângulo acutângulo.'
      },
      {
        enunciado: 'Um triângulo que possui um ângulo interno maior que 90° é classificado como:',
        opcoes: ['Acutângulo', 'Retângulo', 'Obtusângulo', 'Isósceles'],
        correta: 2,
        explicacao: 'Um triângulo com um ângulo obtuso (> 90°) é chamado de obtusângulo.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Pelo <strong>Teorema do Ângulo Externo</strong>, um ângulo externo de um triângulo equivale à:',
        opcoes: ['Soma dos dois ângulos internos não adjacentes', 'Diferença dos ângulos internos', 'Metade da soma dos internos', 'Soma de todos os três internos'],
        correta: 0,
        explicacao: 'e = Â + B̂ (soma dos dois ângulos internos não adjacentes a ele).'
      },
      {
        enunciado: 'Em um triângulo isósceles, o ângulo do vértice mede <strong>40°</strong>. Quanto mede cada ângulo da base?',
        opcoes: ['70°', '40°', '80°', '65°'],
        correta: 0,
        explicacao: '(180° − 40°) ÷ 2 = 140° ÷ 2 = 70°.'
      },
      {
        enunciado: 'Os ângulos internos de um triângulo medem <strong>x</strong>, <strong>2x</strong> e <strong>3x</strong>. Qual é a classificação quanto aos ângulos?',
        opcoes: ['Retângulo (30°, 60°, 90°)', 'Acutângulo', 'Obtusângulo', 'Equilátero'],
        correta: 0,
        explicacao: '6x = 180° ⇒ x = 30°; logo os ângulos são 30°, 60° e 90° (retângulo).'
      },
      {
        enunciado: 'Em um triângulo, dois ângulos internos medem <strong>52°</strong> e <strong>48°</strong>. Quanto mede o ângulo externo ao terceiro vértice?',
        opcoes: ['100°', '80°', '110°', '90°'],
        correta: 0,
        explicacao: 'Pelo teorema do ângulo externo: 52° + 48° = 100°.'
      },
      {
        enunciado: 'Em um triângulo retângulo, um dos ângulos agudos mede <strong>37°</strong>. Quanto mede o outro ângulo agudo?',
        opcoes: ['43°', '53°', '63°', '143°'],
        correta: 1,
        explicacao: 'Os dois ângulos agudos são complementares (somam 90°): 90° − 37° = 53°.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Em um triângulo ABC, m(Â) = 80°, m(B̂) = 60° e m(Ĉ) = 40°. Qual é o <strong>maior lado</strong> do triângulo?',
        opcoes: ['BC (oposto ao ângulo Â)', 'AC (oposto ao ângulo B̂)', 'AB (oposto ao ângulo Ĉ)', 'Todos têm a mesma medida'],
        correta: 0,
        explicacao: 'Ao maior ângulo interno (Â = 80°) opõe-se sempre o maior lado (BC).'
      },
      {
        enunciado: 'Um ângulo externo de um triângulo mede <strong>130°</strong> e um dos internos não adjacentes mede <strong>55°</strong>. Quanto mede o outro interno não adjacente?',
        opcoes: ['75°', '50°', '85°', '65°'],
        correta: 0,
        explicacao: '55° + x = 130° ⇒ x = 75°.'
      },
      {
        enunciado: 'Os ângulos internos de um triângulo medem <strong>(2x + 10)°</strong>, <strong>(3x − 20)°</strong> e <strong>(x + 40)°</strong>. Quanto mede o <strong>maior</strong> ângulo interno?',
        opcoes: ['55°', '60°', '65°', '70°'],
        correta: 2,
        explicacao: 'Somando: 6x + 30° = 180° ⇒ 6x = 150° ⇒ x = 25°. Os ângulos são 60°, 55° e 65°; o maior mede 65°.'
      },
      {
        enunciado: 'Em um triângulo isósceles ABC com <strong>AB = AC</strong>, o ângulo externo em C mede <strong>125°</strong>. Quais são as medidas dos três ângulos internos de ABC?',
        opcoes: ['55°, 55° e 55°', '70°, 55° e 55°', '50°, 50° e 80°', '65°, 60° e 55°'],
        correta: 1,
        explicacao: 'Ĉ = 180° − 125° = 55°. Como AB = AC, B̂ = Ĉ = 55°. Logo Â = 180° − (55° + 55°) = 70°.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-triprop');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-tp-a');
    var rngB = document.getElementById('rng-tp-b');
    var valA = document.getElementById('val-tp-a');
    var valB = document.getElementById('val-tp-b');
    var elC = document.getElementById('tp-ang-c');
    var elExt = document.getElementById('tp-ext');
    var elTipo = document.getElementById('tp-tipo');
    var camada = document.getElementById('camada-tp-dinamica');

    function desenhar() {
      var A = parseInt(rngA.value, 10);
      var B = parseInt(rngB.value, 10);
      if (A + B >= 170) {
        B = 170 - A;
        rngB.value = String(B);
      }
      var C = 180 - A - B;
      var extC = A + B;

      valA.textContent = A + '°';
      valB.textContent = B + '°';
      elC.innerHTML = '<strong>3º ângulo (Ĉ = 180° − Â − B̂):</strong> <strong style="color:#16a34a;">' + C + '°</strong>';
      elExt.innerHTML = '<strong>Ângulo externo em C (e = Â + B̂):</strong> <strong style="color:#dc2626;">' + extC + '°</strong>';

      var maior = Math.max(A, B, C);
      var tipo = maior === 90 ? 'Retângulo (possui ângulo de 90°)' : (maior > 90 ? 'Obtusângulo (possui ângulo > 90°)' : 'Acutângulo (todos < 90°)');
      elTipo.innerHTML = '<strong>Classificação:</strong> ' + tipo;

      // Construção geométrica com base AB fixa
      var xA = 76, yA = 220, xB = 300, yB = 220;
      var base = xB - xA;
      var radA = A * Math.PI / 180, radB = B * Math.PI / 180, radC = C * Math.PI / 180;
      // Lei dos senos: b/sinB = base/sinC
      var ladoAC = base * Math.sin(radB) / Math.sin(radC);
      var xC = xA + ladoAC * Math.cos(radA);
      var yC = yA - ladoAC * Math.sin(radA);
      // Limitar altura no SVG
      if (yC < 38) {
        var esc = (yA - 42) / (yA - yC);
        xC = xA + (xC - xA) * esc;
        yC = 42;
      }

      var h = '';
      // Prolongamento do lado BC ou AC para mostrar ângulo externo em C (vamos prolongar AB além de B para mostrar externo em B, ou mostrar em B: extB = A + C)
      // Melhor: prolongar AB além de B? Não, mostramos externo em C prolongando AC além de C? Mais limpo: mostrar externo em B? Vamos mostrar externo em C prolongando a base se C estiver na base!
      // Colocando A e C na base (xA=76, xC=280) e B no topo, o prolongamento horizontal em C mostra e = A + B com clareza total!
      var x1 = 76, y1 = 224, x2 = 276, y2 = 224; // A=(x1,y1), C=(x2,y2), B no topo
      var bLen = x2 - x1;
      var ladoAB = bLen * Math.sin(radC) / Math.sin(radB);
      var bx = x1 + ladoAB * Math.cos(radA);
      var by = y1 - ladoAB * Math.sin(radA);
      if (by < 40) {
        var sc = (y1 - 44) / (y1 - by);
        bx = x1 + (bx - x1) * sc;
        by = 44;
      }

      h += '<line x1="' + x2 + '" y1="' + y2 + '" x2="405" y2="' + y2 + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 4"/>';
      h += '<polygon points="' + x1 + ',' + y1 + ' ' + x2 + ',' + y2 + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="#eff6ff" stroke="#2563eb" stroke-width="2.6"/>';

      h += '<text x="' + (x1 + 14) + '" y="' + (y1 - 10) + '" font-size="12.5" font-weight="800" fill="#1d4ed8">Â=' + A + '°</text>';
      h += '<text x="' + bx.toFixed(1) + '" y="' + (by - 10).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c3aed">B̂=' + B + '°</text>';
      h += '<text x="' + (x2 - 42) + '" y="' + (y2 - 10) + '" font-size="12.5" font-weight="800" fill="#15803d">Ĉ=' + C + '°</text>';
      h += '<rect x="' + (x2 + 16) + '" y="' + (y2 - 34) + '" width="96" height="24" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>';
      h += '<text x="' + (x2 + 64) + '" y="' + (y2 - 18) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">ext = ' + extC + '°</text>';

      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l03-mod-46-49',
            titulo: 'Desafio: Propriedades dos Triângulos',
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
