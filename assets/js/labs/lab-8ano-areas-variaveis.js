/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Construtor de Plantas Algébricas
   Livro 2 • Grupo 2 • Capítulo 5 • Módulos 19 e 20 (Área de figuras planas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Um retângulo tem base medindo <strong>3x</strong> e altura medindo <strong>2x</strong>. Qual expressão representa sua área?',
        opcoes: ['6x²', '5x', '10x', '6x'],
        correta: 0,
        explicacao: 'Área do retângulo = base · altura = (3x) · (2x) = 6x².'
      },
      {
        enunciado: 'Qual é a expressão da área de um quadrado cujo lado mede <strong>4a</strong>?',
        opcoes: ['16a²', '8a²', '16a', '4a²'],
        correta: 0,
        explicacao: 'Área do quadrado = lado² = (4a)² = 16a².'
      },
      {
        enunciado: 'Um triângulo tem base <strong>6x</strong> e altura <strong>4y</strong>. Qual expressão representa sua área?',
        opcoes: ['12xy', '24xy', '10xy', '6xy'],
        correta: 0,
        explicacao: 'Área do triângulo = (base · altura) / 2 = (6x · 4y) / 2 = 12xy.'
      },
      {
        enunciado: 'Qual é a área de um paralelogramo de base <strong>5b</strong> e altura <strong>3h</strong>?',
        opcoes: ['15bh', '8bh', '7,5bh', '30bh'],
        correta: 0,
        explicacao: 'Área do paralelogramo = base · altura = 5b · 3h = 15bh.'
      },
      {
        enunciado: 'Um quadrado tem lado medindo <strong>5x</strong>. Quais expressões representam seu <strong>perímetro</strong> e sua <strong>área</strong>, respectivamente?',
        opcoes: ['25x e 20x²', '20x e 25x²', '10x e 25x²', '20x e 10x²'],
        correta: 1,
        explicacao: 'P = 4 · 5x = 20x e A = (5x)² = 25x².'
      }
    ],
    nivel2: [
      {
        enunciado: 'Um losango possui diagonais medindo <strong>8x</strong> e <strong>6x</strong>. Qual é sua área algébrica?',
        opcoes: ['24x²', '48x²', '14x²', '28x'],
        correta: 0,
        explicacao: 'Área do losango = (D · d) / 2 = (8x · 6x) / 2 = 24x².'
      },
      {
        enunciado: 'Um trapézio tem bases <strong>5x</strong> e <strong>3x</strong>, e altura <strong>4</strong>. Qual expressão dá sua área?',
        opcoes: ['16x', '32x', '12x', '8x²'],
        correta: 0,
        explicacao: 'A = ((5x + 3x) · 4) / 2 = (8x · 4) / 2 = 16x.'
      },
      {
        enunciado: 'Se um terreno retangular tem lados <strong>x + 3</strong> e <strong>4</strong>, sua área é dada por:',
        opcoes: ['4x + 12', '4x + 3', 'x + 12', '4x + 7'],
        correta: 0,
        explicacao: 'A = 4 · (x + 3) = 4x + 12.'
      },
      {
        enunciado: 'Para <strong>x = 3 m</strong>, qual é o valor numérico da área de um retângulo cuja expressão é <strong>5x² + 2x</strong>?',
        opcoes: ['51 m²', '21 m²', '45 m²', '36 m²'],
        correta: 0,
        explicacao: '5(3²) + 2(3) = 5(9) + 6 = 45 + 6 = 51 m².'
      },
      {
        enunciado: 'Um retângulo tem base <strong>2x + 3</strong> e altura <strong>3x</strong>. Qual expressão representa a sua área?',
        opcoes: ['6x² + 3', '5x² + 9x', '6x² + 9x', '6x + 9'],
        correta: 2,
        explicacao: 'A = 3x · (2x + 3) = 6x² + 9x.'
      }
    ],
    nivel3: [
      {
        enunciado: 'De um quadrado de lado <strong>5x</strong> recorta-se um quadrado menor de lado <strong>2x</strong>. A área restante é:',
        opcoes: ['21x²', '9x²', '3x²', '23x²'],
        correta: 0,
        explicacao: '(5x)² − (2x)² = 25x² − 4x² = 21x².'
      },
      {
        enunciado: 'Uma figura em L é formada por dois retângulos: um de <strong>4x por 2y</strong> e outro de <strong>3x por y</strong>. Sua área total é:',
        opcoes: ['11xy', '7xy', '14xy', '12x²y²'],
        correta: 0,
        explicacao: '4x·2y + 3x·y = 8xy + 3xy = 11xy.'
      },
      {
        enunciado: 'De um retângulo de dimensões <strong>6x</strong> por <strong>4y</strong> recorta-se um triângulo de base <strong>4x</strong> e altura <strong>3y</strong>. Qual é a área restante?',
        opcoes: ['12xy', '18xy', '20xy', '18x²y²'],
        correta: 1,
        explicacao: 'Retângulo: 6x · 4y = 24xy. Triângulo: (4x · 3y) ÷ 2 = 6xy. Área restante: 24xy − 6xy = 18xy.'
      },
      {
        enunciado: 'Um trapézio tem base maior <strong>4x + 2</strong>, base menor <strong>2x − 2</strong> e altura <strong>3x</strong>. Para <strong>x = 2</strong>, qual é o valor numérico da área?',
        opcoes: ['24', '48', '36', '18'],
        correta: 2,
        explicacao: 'A = ((4x + 2 + 2x − 2) · 3x) ÷ 2 = (6x · 3x) ÷ 2 = 9x². Para x = 2: 9 · 2² = 36.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-areas');
    if (!svg) return;
    iniciado = true;

    var fig = 'retangulo';
    var rngX = document.getElementById('rng-ar-x');
    var rngY = document.getElementById('rng-ar-y');
    var valX = document.getElementById('val-ar-x');
    var valY = document.getElementById('val-ar-y');
    var elAlg = document.getElementById('ar-alg');
    var elNum = document.getElementById('ar-num');
    var elPer = document.getElementById('ar-per');
    var camada = document.getElementById('camada-ar-dinamica');

    function desenhar() {
      var x = parseInt(rngX.value, 10);
      var y = parseInt(rngY.value, 10);
      valX.textContent = 'x = ' + x + ' m';
      valY.textContent = 'y = ' + y + ' m';

      var h = '';
      for (var gx = 20; gx <= 420; gx += 20) {
        h += '<line x1="' + gx + '" y1="20" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      }
      for (var gy = 20; gy <= 275; gy += 20) {
        h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';
      }

      var esc = 24;
      if (fig === 'retangulo') {
        // Base = 2x, Altura = y
        var w = Math.min(320, 2 * x * esc);
        var ht = Math.min(180, y * esc);
        var ox = 220 - w / 2, oy = 148 - ht / 2;
        h += '<rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + ht + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.6"/>';
        h += '<line x1="' + (ox + w / 2) + '" y1="' + oy + '" x2="' + (ox + w / 2) + '" y2="' + (oy + ht) + '" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="5 3"/>';
        h += '<text x="220" y="' + (oy + ht + 20) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">Base = 2x (' + (2 * x) + ' m)</text>';
        h += '<text x="' + (ox - 10) + '" y="' + (oy + ht / 2 + 4) + '" text-anchor="end" font-size="13" font-weight="800" fill="#7c3aed">y (' + y + ' m)</text>';
        h += '<text x="220" y="' + (oy + ht / 2 + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">A = 2xy</text>';

        elAlg.innerHTML = '<strong>Área algébrica:</strong> A = (2x) · y = <strong>2xy</strong>';
        elNum.innerHTML = '<strong>Valor numérico:</strong> A = 2 · ' + x + ' · ' + y + ' = <strong style="color:#16a34a;">' + (2 * x * y) + ' m<sup>2</sup></strong>';
        elPer.innerHTML = '<strong>Perímetro algébrico:</strong> P = 4x + 2y = ' + (4 * x + 2 * y) + ' m';
      } else if (fig === 'triangulo') {
        var wt = Math.min(300, 2 * x * esc);
        var htt = Math.min(170, y * esc);
        var bx1 = 220 - wt / 2, bx2 = 220 + wt / 2, by = 220, ty = by - htt;
        h += '<polygon points="' + bx1 + ',' + by + ' ' + bx2 + ',' + by + ' 220,' + ty + '" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2.6"/>';
        h += '<line x1="220" y1="' + ty + '" x2="220" y2="' + by + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<text x="220" y="' + (by + 20) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Base = 2x (' + (2 * x) + ' m)</text>';
        h += '<text x="228" y="' + ((ty + by) / 2) + '" font-size="12.5" font-weight="800" fill="#dc2626">h = y (' + y + ' m)</text>';

        elAlg.innerHTML = '<strong>Área algébrica:</strong> A = (2x · y) / 2 = <strong>xy</strong>';
        elNum.innerHTML = '<strong>Valor numérico:</strong> A = ' + x + ' · ' + y + ' = <strong style="color:#16a34a;">' + (x * y) + ' m<sup>2</sup></strong>';
        elPer.innerHTML = '<strong>Fórmula:</strong> Metade da área do retângulo 2x por y.';
      } else {
        // Trapézio: bases 3x e x, altura y
        var bMaior = Math.min(320, 3 * x * 18);
        var bMenor = Math.min(120, x * 18);
        var htr = Math.min(160, y * 24);
        var yBot = 220, yTop = yBot - htr;
        var p1 = (220 - bMaior / 2) + ',' + yBot;
        var p2 = (220 + bMaior / 2) + ',' + yBot;
        var p3 = (220 + bMenor / 2) + ',' + yTop;
        var p4 = (220 - bMenor / 2) + ',' + yTop;
        h += '<polygon points="' + p1 + ' ' + p2 + ' ' + p3 + ' ' + p4 + '" fill="#dcfce7" stroke="#16a34a" stroke-width="2.6"/>';
        h += '<line x1="220" y1="' + yTop + '" x2="220" y2="' + yBot + '" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<text x="220" y="' + (yTop - 8) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">b = x (' + x + ' m)</text>';
        h += '<text x="220" y="' + (yBot + 20) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">B = 3x (' + (3 * x) + ' m)</text>';
        h += '<text x="228" y="' + ((yTop + yBot) / 2) + '" font-size="12.5" font-weight="800" fill="#0284c7">h = y (' + y + ' m)</text>';

        elAlg.innerHTML = '<strong>Área algébrica:</strong> A = ((3x + x) · y) / 2 = <strong>2xy</strong>';
        elNum.innerHTML = '<strong>Valor numérico:</strong> A = 2 · ' + x + ' · ' + y + ' = <strong style="color:#16a34a;">' + (2 * x * y) + ' m<sup>2</sup></strong>';
        elPer.innerHTML = '<strong>Dica:</strong> A média das bases (3x + x)/2 = 2x multiplicada pela altura y.';
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-ar-fig').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-ar-fig').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        fig = btn.getAttribute('data-fig');
        desenhar();
      });
    });

    rngX.addEventListener('input', desenhar);
    rngY.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l02-mod-19-20',
            titulo: 'Desafio: Áreas com Variáveis',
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
