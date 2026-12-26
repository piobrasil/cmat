/* =========================================================================
   CMAT 8º Ano — Laboratório: Diagonais dos Polígonos (Mód. 61–62)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Quantas diagonais saem de <strong>um único vértice</strong> de um heptágono (n = 7)?', opcoes: ['4', '7', '14', '5'], correta: 0, explicacao: 'd₁ = n − 3 = 7 − 3 = 4 diagonais.' },
      { enunciado: 'Qual polígono convexo possui <strong>zero diagonais</strong>?', opcoes: ['Triângulo', 'Quadrilátero', 'Pentágono', 'Hexágono'], correta: 0, explicacao: 'Para n = 3, d = 3(3−3)/2 = 0.' },
      { enunciado: 'Quantas diagonais possui, ao todo, um <strong>pentágono convexo</strong>?', opcoes: ['5', '10', '2', '6'], correta: 0, explicacao: 'd = 5 · 2 / 2 = 5 diagonais.' },
      { enunciado: 'Quantas diagonais possui um <strong>quadrilátero convexo</strong> (n = 4)?', opcoes: ['1', '2', '4', '6'], correta: 1, explicacao: 'd = 4 · (4 − 3) ÷ 2 = 2 diagonais.' },
      { enunciado: 'Quantas diagonais saem de <strong>um único vértice</strong> de um decágono convexo (n = 10)?', opcoes: ['10', '8', '7', '35'], correta: 2, explicacao: 'd₁ = n − 3 = 10 − 3 = 7 diagonais.' }
    ],
    nivel2: [
      { enunciado: 'Qual é o número total de diagonais de um <strong>hexágono</strong> (n = 6)?', opcoes: ['9', '18', '6', '12'], correta: 0, explicacao: 'd = 6 · 3 / 2 = 9.' },
      { enunciado: 'Quantas diagonais possui um <strong>octógono convexo</strong> (n = 8)?', opcoes: ['20', '40', '16', '24'], correta: 0, explicacao: 'd = 8 · 5 / 2 = 20.' },
      { enunciado: 'Quantas diagonais possui um <strong>decágono convexo</strong> (n = 10)?', opcoes: ['35', '70', '45', '30'], correta: 0, explicacao: 'd = 10 · 7 / 2 = 35.' },
      { enunciado: 'Quantas diagonais possui um <strong>eneágono convexo</strong> (n = 9)?', opcoes: ['18', '27', '36', '54'], correta: 1, explicacao: 'd = 9 · (9 − 3) ÷ 2 = 9 · 6 ÷ 2 = 27 diagonais.' },
      { enunciado: 'Quantas diagonais possui um <strong>dodecágono convexo</strong> (n = 12)?', opcoes: ['36', '45', '108', '54'], correta: 3, explicacao: 'd = 12 · (12 − 3) ÷ 2 = 12 · 9 ÷ 2 = 54 diagonais.' }
    ],
    nivel3: [
      { enunciado: 'Se de cada vértice de um polígono partem <strong>8 diagonais</strong>, quantos lados ele tem?', opcoes: ['11 lados (Undecágono)', '10 lados', '8 lados', '12 lados'], correta: 0, explicacao: 'n − 3 = 8 ⇒ n = 11 lados.' },
      { enunciado: 'Qual polígono tem o número de diagonais <strong>igual ao dobro</strong> do número de lados?', opcoes: ['Heptágono (n = 7)', 'Hexágono (n = 6)', 'Octógono (n = 8)', 'Pentágono (n = 5)'], correta: 0, explicacao: 'n(n−3)/2 = 2n ⇒ n − 3 = 4 ⇒ n = 7 (14 diagonais).' },
      { enunciado: 'Um polígono convexo possui exatamente <strong>14 diagonais</strong> no total. Quantos lados ele tem?', opcoes: ['6 lados (Hexágono)', '7 lados (Heptágono)', '8 lados (Octógono)', '9 lados (Eneágono)'], correta: 1, explicacao: 'n(n − 3) ÷ 2 = 14 ⇒ n(n − 3) = 28 = 7 · 4 ⇒ n = 7 lados (heptágono).' },
      { enunciado: 'Qual polígono convexo tem o número total de diagonais igual ao <strong>triplo</strong> do número de lados?', opcoes: ['6 lados (Hexágono)', '8 lados (Octógono)', '9 lados (Eneágono)', '12 lados (Dodecágono)'], correta: 2, explicacao: 'n(n − 3) ÷ 2 = 3n ⇒ n − 3 = 6 ⇒ n = 9 lados (eneágono, com 27 diagonais).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dp');
    if (!svg) return;
    iniciado = true;

    var NOMES = { 3:'Triângulo', 4:'Quadrilátero', 5:'Pentágono', 6:'Hexágono', 7:'Heptágono', 8:'Octógono', 9:'Eneágono', 10:'Decágono', 11:'Undecágono', 12:'Dodecágono' };
    var rngN = document.getElementById('rng-dp-n');
    var valN = document.getElementById('val-dp-n');
    var elInfo = document.getElementById('dp-info');
    var elCalc = document.getElementById('dp-calc');
    var camada = document.getElementById('camada-dp-dinamica');
    var view = 'todas';

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      valN.textContent = n + ' (' + NOMES[n] + ')';
      var d1 = n - 3;
      var d = (n * (n - 3)) / 2;
      elInfo.innerHTML = 'De 1 vértice: <strong>' + d1 + '</strong> • Total: <strong>' + d + ' diagonais</strong>';
      elCalc.textContent = 'd = ' + n + ' · (' + n + ' − 3) ÷ 2 = ' + d;

      var cx = 220, cy = 138, R = 104, pts = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
        pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
      }
      var h = '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="#eff6ff" stroke="#1e40af" stroke-width="2.6"/>';
      for (var a = 0; a < n; a++) {
        if (view === 'vertice' && a > 0) break;
        for (var b = a + 2; b < n; b++) {
          if (a === 0 && b === n - 1) continue;
          h += '<line x1="' + pts[a][0].toFixed(1) + '" y1="' + pts[a][1].toFixed(1) + '" x2="' + pts[b][0].toFixed(1) + '" y2="' + pts[b][1].toFixed(1) + '" stroke="' + (a === 0 ? '#7c3aed' : '#60a5fa') + '" stroke-width="' + (a === 0 ? '2.2' : '1.3') + '" opacity="' + (a === 0 ? '0.95' : '0.65') + '"/>';
        }
      }
      pts.forEach(function (p, idx) {
        h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (idx === 0 ? '5.5' : '4') + '" fill="' + (idx === 0 ? '#7c3aed' : '#1e40af') + '"/>';
      });
      camada.innerHTML = h;
    }
    rngN.addEventListener('input', desenhar);
    document.querySelectorAll('.btn-dp-view').forEach(function (b) {
      b.addEventListener('click', function () {
        view = b.getAttribute('data-view');
        document.querySelectorAll('.btn-dp-view').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        desenhar();
      });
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
            idAtividade: 'lab-8ef-l04-mod-61-62',
            titulo: 'Desafio: Diagonais dos Polígonos',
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
