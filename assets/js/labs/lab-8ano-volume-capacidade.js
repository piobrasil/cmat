/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Tanque 3D & Conversor de Capacidade
   Livro 2 • Grupo 2 • Capítulo 5 • Módulos 21 e 22 (Volume e capacidade)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Um bloco retangular mede <strong>4 dm</strong>, <strong>3 dm</strong> e <strong>2 dm</strong>. Qual é sua capacidade em litros?',
        opcoes: ['24 L', '9 L', '240 L', '12 L'],
        correta: 0,
        explicacao: 'V = 4 · 3 · 2 = 24 dm³ = 24 litros (pois 1 dm³ = 1 L).'
      },
      {
        enunciado: 'A equivalência fundamental entre volume e capacidade afirma que <strong>1 m³</strong> corresponde a:',
        opcoes: ['1 000 litros', '100 litros', '10 litros', '1 litro'],
        correta: 0,
        explicacao: '1 m³ = 1 000 dm³ = 1 000 litros.'
      },
      {
        enunciado: 'Qual expressão representa o volume de um bloco retangular de arestas <strong>2x</strong>, <strong>3x</strong> e <strong>y</strong>?',
        opcoes: ['6x²y', '5x²y', '6xy', '5xy'],
        correta: 0,
        explicacao: 'V = (2x) · (3x) · y = 6x²y.'
      },
      {
        enunciado: 'Quantos mililitros (mL) cabem em uma caixinha de volume igual a <strong>250 cm³</strong>?',
        opcoes: ['250 mL', '25 mL', '2 500 mL', '2,5 mL'],
        correta: 0,
        explicacao: '1 cm³ equivale exatamente a 1 mL.'
      },
      {
        enunciado: 'Quantos litros correspondem a <strong>3,5 m³</strong>?',
        opcoes: ['350 L', '3 500 L', '35 L', '35 000 L'],
        correta: 1,
        explicacao: 'Como 1 m³ = 1 000 L, temos 3,5 · 1 000 = 3 500 L.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Uma piscina retangular mede <strong>5 m × 4 m × 1,5 m</strong>. Quantos litros de água ela comporta totalmente cheia?',
        opcoes: ['30 000 L', '3 000 L', '300 L', '10 500 L'],
        correta: 0,
        explicacao: 'V = 5 · 4 · 1,5 = 30 m³ = 30 · 1 000 = 30 000 L.'
      },
      {
        enunciado: 'Um cubo tem aresta medindo <strong>3a</strong>. Qual expressão representa o seu volume?',
        opcoes: ['27a³', '9a³', '9a²', '27a'],
        correta: 0,
        explicacao: 'V = (3a)³ = 3³ · a³ = 27a³.'
      },
      {
        enunciado: 'Um aquário de <strong>50 cm × 30 cm × 40 cm</strong> está cheio até a metade. Quantos litros de água há nele?',
        opcoes: ['30 L', '60 L', '300 L', '6 L'],
        correta: 0,
        explicacao: 'V total = 60 000 cm³ = 60 L. Metade = 30 L.'
      },
      {
        enunciado: 'Se dobrarmos todas as três dimensões de um bloco retangular, seu volume fica multiplicado por:',
        opcoes: ['8', '2', '4', '6'],
        correta: 0,
        explicacao: '(2a)(2b)(2c) = 8abc.'
      },
      {
        enunciado: 'Uma jarra cheia com <strong>2 litros</strong> de suco permite encher completamente quantos copos de <strong>250 cm³</strong>?',
        opcoes: ['4 copos', '6 copos', '8 copos', '10 copos'],
        correta: 2,
        explicacao: '2 L = 2 000 mL = 2 000 cm³. Dividindo pela capacidade de cada copo: 2 000 ÷ 250 = 8 copos.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Uma caixa-d’água de base <strong>2 m × 1,5 m</strong> contém <strong>4 500 L</strong> de água. Qual é a altura do nível da água?',
        opcoes: ['1,5 m', '3 m', '1 m', '2,25 m'],
        correta: 0,
        explicacao: '4 500 L = 4,5 m³. Área da base = 3 m² ⇒ h = 4,5 ÷ 3 = 1,5 m.'
      },
      {
        enunciado: 'Um reservatório cúbico tem capacidade de <strong>8 000 L</strong>. Quanto mede sua aresta?',
        opcoes: ['2 m', '4 m', '8 m', '20 m'],
        correta: 0,
        explicacao: '8 000 L = 8 m³ ⇒ a³ = 8 ⇒ a = 2 m.'
      },
      {
        enunciado: 'Um tanque retangular mede <strong>2 m × 1,5 m × 1,2 m</strong> e está com <strong>2/3</strong> de sua capacidade ocupada. Quantos litros faltam para enchê-lo?',
        opcoes: ['2 400 L', '1 200 L', '1 800 L', '900 L'],
        correta: 1,
        explicacao: 'V = 2 · 1,5 · 1,2 = 3,6 m³ = 3 600 L. Falta 1/3 da capacidade: 3 600 ÷ 3 = 1 200 L.'
      },
      {
        enunciado: 'Uma torneira despeja <strong>25 litros por minuto</strong> em uma piscina vazia de <strong>4 m × 3 m × 1 m</strong>. Em quantas <strong>horas</strong> a piscina ficará totalmente cheia?',
        opcoes: ['4 horas', '6 horas', '8 horas', '10 horas'],
        correta: 2,
        explicacao: 'V = 4 · 3 · 1 = 12 m³ = 12 000 L. Tempo = 12 000 ÷ 25 = 480 min = 480 ÷ 60 = 8 horas.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-volume');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-vol-a');
    var rngB = document.getElementById('rng-vol-b');
    var rngC = document.getElementById('rng-vol-c');
    var valA = document.getElementById('val-vol-a');
    var valB = document.getElementById('val-vol-b');
    var valC = document.getElementById('val-vol-c');
    var elDm = document.getElementById('vol-dm3');
    var elLit = document.getElementById('vol-litros');
    var elCm = document.getElementById('vol-cm3');
    var camada = document.getElementById('camada-vol-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var c = parseInt(rngC.value, 10);
      var vol = a * b * c;

      valA.textContent = a + ' dm';
      valB.textContent = b + ' dm';
      valC.textContent = c + ' dm';

      elDm.innerHTML = '<strong>Volume (dm<sup>3</sup>):</strong> ' + a + ' · ' + b + ' · ' + c + ' = <strong>' + vol + ' dm<sup>3</sup></strong>';
      elLit.innerHTML = '<strong>Capacidade em litros:</strong> <strong style="color:#16a34a;">' + vol + ' L</strong> (' + (vol / 1000).toFixed(3).replace('.', ',') + ' m<sup>3</sup>)';
      elCm.innerHTML = '<strong>Em cm<sup>3</sup> / mL:</strong> ' + (vol * 1000).toLocaleString('pt-BR') + ' mL';

      // Projeção isométrica simples
      var esc = 17;
      var w = a * esc, dX = b * esc * 0.58, dY = b * esc * 0.36, ht = c * esc;
      var ox = 115, oy = 245;

      // Vértices da face frontal
      var A = [ox, oy];
      var B = [ox + w, oy];
      var C = [ox + w, oy - ht];
      var D = [ox, oy - ht];
      // Face traseira
      var B2 = [B[0] + dX, B[1] - dY];
      var C2 = [C[0] + dX, C[1] - dY];
      var D2 = [D[0] + dX, D[1] - dY];

      var pt = function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); };
      var h = '';
      // Topo
      h += '<polygon points="' + pt(D) + ' ' + pt(C) + ' ' + pt(C2) + ' ' + pt(D2) + '" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>';
      // Lateral direita
      h += '<polygon points="' + pt(B) + ' ' + pt(B2) + ' ' + pt(C2) + ' ' + pt(C) + '" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>';
      // Face frontal
      h += '<polygon points="' + pt(A) + ' ' + pt(B) + ' ' + pt(C) + ' ' + pt(D) + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.4"/>';

      // Rótulos das dimensões
      h += '<text x="' + ((A[0] + B[0]) / 2).toFixed(1) + '" y="' + (oy + 20) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">a = ' + a + ' dm</text>';
      h += '<text x="' + (ox - 10) + '" y="' + ((A[1] + D[1]) / 2 + 4).toFixed(1) + '" text-anchor="end" font-size="12.5" font-weight="800" fill="#7c3aed">c = ' + c + ' dm</text>';
      h += '<text x="' + ((B[0] + B2[0]) / 2 + 16).toFixed(1) + '" y="' + ((B[1] + B2[1]) / 2 + 12).toFixed(1) + '" font-size="12.5" font-weight="800" fill="#0284c7">b = ' + b + ' dm</text>';

      // Selo de capacidade
      h += '<rect x="18" y="18" width="170" height="44" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>';
      h += '<text x="103" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">CAPACIDADE TOTAL</text>';
      h += '<text x="103" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">' + vol + ' L (' + vol + ' dm³)</text>';

      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);
    rngC.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l02-mod-21-22',
            titulo: 'Desafio: Volume e Capacidade',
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
