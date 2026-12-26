/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Quadriláteros especiais
   Módulo dedicado (livro-6/geo-mod-27.html) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a soma dos ângulos internos de um <strong>quadrilátero</strong> convexo?', opcoes: ['360°', '180°', '540°', '720°'], correta: 0, explicacao: 'S = (4 − 2)·180° = 360°.' },
      { enunciado: 'Qual é a soma dos ângulos internos de um <strong>pentágono</strong> (5 lados)?', opcoes: ['540°', '360°', '720°', '450°'], correta: 0, explicacao: 'S = (5 − 2)·180° = 3 · 180° = 540°.' },
      { enunciado: 'Uma circunferência de raio <strong>r = 5 cm</strong> tem diâmetro igual a:', opcoes: ['10 cm', '2,5 cm', '15 cm', '25 cm'], correta: 0, explicacao: 'd = 2r = 10 cm.' },
      { enunciado: 'Qual quadrilátero possui <strong>4 lados congruentes e 4 ângulos retos</strong>?', opcoes: ['Quadrado', 'Losango qualquer', 'Trapézio', 'Paralelogramo qualquer'], correta: 0, explicacao: 'O quadrado reúne as propriedades do retângulo e do losango.' },
      { enunciado: 'Qual quadrilátero possui <strong>apenas um par</strong> de lados paralelos?', opcoes: ['Trapézio', 'Retângulo', 'Losango', 'Paralelogramo'], correta: 0, explicacao: 'O trapézio é definido por ter um único par de lados paralelos, chamados bases.' }
    ],
    nivel2: [
      { enunciado: 'Quanto mede cada ângulo interno de um <strong>hexágono regular</strong>?', opcoes: ['120°', '108°', '135°', '90°'], correta: 0, explicacao: 'S = (6−2)·180° = 720° ⇒ 720° ÷ 6 = 120°.' },
      { enunciado: 'Usando <strong>π ≈ 3,14</strong>, qual é o comprimento de uma circunferência de raio <strong>10 cm</strong>?', opcoes: ['62,8 cm', '31,4 cm', '314 cm', '20 cm'], correta: 0, explicacao: 'C = 2 · 3,14 · 10 = 62,8 cm.' },
      { enunciado: 'Em qualquer paralelogramo, dois ângulos <strong>consecutivos</strong> somam:', opcoes: ['180° (suplementares)', '90°', '360°', 'São sempre iguais'], correta: 0, explicacao: 'Ângulos opostos são congruentes e consecutivos são suplementares.' },
      { enunciado: 'A soma dos ângulos <strong>externos</strong> de qualquer polígono convexo vale sempre:', opcoes: ['360°', '180°', '540°', 'Depende de n'], correta: 0, explicacao: 'S_e = 360° para todo polígono convexo!' },
      { enunciado: 'Em qual quadrilátero as diagonais são <strong>sempre perpendiculares</strong> entre si?', opcoes: ['Losango', 'Retângulo qualquer', 'Trapézio isósceles', 'Paralelogramo qualquer'], correta: 0, explicacao: 'No losango (e no quadrado, que é um losango especial), as diagonais se cruzam formando ângulos de 90°.' }
    ],
    nivel3: [
      { enunciado: 'Um polígono regular tem ângulo interno de <strong>135°</strong>. Quantos lados ele possui?', opcoes: ['8 lados (octógono)', '6 lados', '10 lados', '9 lados'], correta: 0, explicacao: 'Ângulo externo = 180° − 135° = 45° ⇒ n = 360° ÷ 45° = 8.' },
      { enunciado: 'Uma roda de bicicleta tem diâmetro <strong>0,70 m</strong> (π ≈ 3,14). Em 1 volta completa ela percorre cerca de:', opcoes: ['2,20 m', '1,10 m', '4,40 m', '0,70 m'], correta: 0, explicacao: 'C = π · d ≈ 3,14 · 0,70 = 2,198 ≈ 2,20 m.' },
      { enunciado: 'Em um paralelogramo, dois ângulos consecutivos medem <strong>2x + 10°</strong> e <strong>x + 20°</strong>. Qual é o valor de <strong>x</strong>?', opcoes: ['50°', '40°', '60°', '30°'], correta: 0, explicacao: 'Ângulos consecutivos são suplementares: (2x + 10°) + (x + 20°) = 180° ⇒ 3x + 30° = 180° ⇒ 3x = 150° ⇒ x = 50°.' },
      { enunciado: 'Em um trapézio isósceles, um dos ângulos da base maior mede <strong>65°</strong>. Quanto mede cada ângulo da base menor?', opcoes: ['115°', '65°', '125°', '105°'], correta: 0, explicacao: 'Os ângulos adjacentes aos lados não paralelos são suplementares: 180° − 65° = 115°.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modo = svg.getAttribute('data-op-inicial') || 'poligono';
    var rngN = document.getElementById('rng-g7-n');
    var valN = document.getElementById('val-g7-n');
    var elTel1 = document.getElementById('tel-1'), elTel2 = document.getElementById('tel-2'), elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function desenhar() {
      var n = parseInt(rngN.value, 10);
      valN.textContent = String(n);
      var h = '';

      if (modo === 'circ') {
        var r = n;
        var C = (2 * Math.PI * r).toFixed(2).replace('.', ',');
        elTel1.innerHTML = '<strong>Raio r =</strong> ' + r + ' cm • <strong>Diâmetro d =</strong> ' + (2 * r) + ' cm';
        elTel2.innerHTML = '<strong>Comprimento C = 2πr ≈</strong> <strong style="color:#16a34a;">' + C + ' cm</strong>';
        elTel3.innerHTML = '<strong>Razão universal:</strong> C ÷ d = π ≈ 3,1416';

        var Rpx = 28 + r * 9;
        h += '<circle cx="220" cy="148" r="' + Rpx + '" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>';
        h += '<line x1="220" y1="148" x2="' + (220 + Rpx) + '" y2="148" stroke="#dc2626" stroke-width="2.6"/>';
        h += '<circle cx="220" cy="148" r="4.5" fill="#0f172a"/>';
        h += '<text x="' + (220 + Rpx / 2) + '" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">r = ' + r + '</text>';
        h += '<text x="220" y="274" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">C = 2 · π · ' + r + ' ≈ ' + C + ' cm</text>';
      } else {
        var sides = Math.max(3, Math.min(10, n));
        var Si = (sides - 2) * 180;
        var ai = Si / sides;
        elTel1.innerHTML = '<strong>Polígono Regular:</strong> n = ' + sides + ' lados';
        elTel2.innerHTML = '<strong>Soma dos ângulos internos:</strong> (' + sides + ' − 2)·180° = <strong style="color:#2563eb;">' + Si + '°</strong>';
        elTel3.innerHTML = '<strong>Cada ângulo interno:</strong> <strong style="color:#16a34a;">' + ai.toFixed(1).replace('.0', '').replace('.', ',') + '°</strong> • Externo: ' + (360 / sides).toFixed(1).replace('.0', '').replace('.', ',') + '°';

        var cx = 220, cy = 148, R = 95, pts = [];
        for (var i = 0; i < sides; i++) {
          var ang = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
          pts.push((cx + R * Math.cos(ang)).toFixed(1) + ',' + (cy + R * Math.sin(ang)).toFixed(1));
        }
        h += '<polygon points="' + pts.join(' ') + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.6"/>';
        // Diagonais a partir do 1º vértice mostrando (n - 2) triângulos
        var p0 = pts[0].split(',');
        for (var k = 2; k < sides - 1; k++) {
          var pk = pts[k].split(',');
          h += '<line x1="' + p0[0] + '" y1="' + p0[1] + '" x2="' + pk[0] + '" y2="' + pk[1] + '" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4 3"/>';
        }
        h += '<text x="220" y="270" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">' + (sides - 2) + ' triângulos × 180° = ' + Si + '°</text>';
      }
      camada.innerHTML = h;
    }

    rngN.addEventListener('input', desenhar);
    desenhar();
    document.querySelectorAll('.btn-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.getElementById('painel-lab-explorar').style.display = m === 'explorar' ? '' : 'none';
        document.getElementById('painel-lab-desafio').style.display = m === 'desafio' ? '' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-l6-geo-mod-27' + modo, titulo: 'Desafio: Quadriláteros especiais', banco: BANCO });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
