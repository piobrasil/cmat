/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Polígonos, Quadriláteros e Circunferência
   Modos: poligono • quadrilatero • circ (Livro 6 • Geometria Cap. 7)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false, desafioMontado = false;
  var BANCOS_POR_MODO = {
    poligono: {
      nivel1: [
        { enunciado: 'Qual é a soma dos ângulos internos de um <strong>quadrilátero</strong> convexo?', opcoes: ['360°', '180°', '540°', '720°'], correta: 0, explicacao: 'S = (4 − 2) · 180° = 2 · 180° = 360°.' },
        { enunciado: 'Qual é a soma dos ângulos internos de um <strong>pentágono</strong> (5 lados)?', opcoes: ['540°', '360°', '720°', '450°'], correta: 0, explicacao: 'S = (5 − 2) · 180° = 3 · 180° = 540°.' },
        { enunciado: 'Qual quadrilátero possui <strong>4 lados congruentes e 4 ângulos retos</strong>?', opcoes: ['Quadrado', 'Losango qualquer', 'Trapézio', 'Paralelogramo qualquer'], correta: 0, explicacao: 'O quadrado reúne as propriedades do retângulo (4 ângulos retos) e do losango (4 lados iguais).' },
        { enunciado: 'Qual é a soma dos ângulos internos de um <strong>hexágono</strong> convexo (6 lados)?', opcoes: ['720°', '540°', '900°', '360°'], correta: 0, explicacao: 'S = (6 − 2) · 180° = 4 · 180° = 720°.' },
        { enunciado: 'Qual é o <strong>perímetro</strong> de um pentágono regular cujos lados medem <strong>7 cm</strong> cada?', opcoes: ['35 cm', '28 cm', '42 cm', '12 cm'], correta: 0, explicacao: 'O pentágono regular tem 5 lados iguais: P = 5 · 7 cm = 35 cm.' }
      ],
      nivel2: [
        { enunciado: 'Quanto mede cada ângulo interno de um <strong>hexágono regular</strong>?', opcoes: ['120°', '108°', '135°', '90°'], correta: 0, explicacao: 'S = (6 − 2) · 180° = 720°. Dividindo pelos 6 ângulos iguais: 720° ÷ 6 = 120°.' },
        { enunciado: 'Em qualquer paralelogramo, dois ângulos <strong>consecutivos</strong> somam:', opcoes: ['180° (suplementares)', '90°', '360°', 'São sempre iguais'], correta: 0, explicacao: 'Num paralelogramo, ângulos opostos são congruentes e ângulos consecutivos são suplementares (180°).' },
        { enunciado: 'A soma dos ângulos <strong>externos</strong> de qualquer polígono convexo vale sempre:', opcoes: ['360°', '180°', '540°', 'Depende de n'], correta: 0, explicacao: 'Para todo polígono convexo, independentemente do número de lados, a soma dos ângulos externos é 360°.' },
        { enunciado: 'Quantas <strong>diagonais</strong> possui um pentágono convexo (5 lados)?', opcoes: ['5', '6', '10', '4'], correta: 0, explicacao: 'Pela fórmula d = n·(n − 3) ÷ 2: d = 5 · (5 − 3) ÷ 2 = 10 ÷ 2 = 5 diagonais.' },
        { enunciado: 'Qual é a soma dos ângulos internos de um <strong>heptágono</strong> convexo (7 lados)?', opcoes: ['900°', '720°', '1 080°', '810°'], correta: 0, explicacao: 'S = (7 − 2) · 180° = 5 · 180° = 900°.' }
      ],
      nivel3: [
        { enunciado: 'Um polígono regular tem ângulo interno de <strong>135°</strong>. Quantos lados ele possui?', opcoes: ['8 lados (octógono)', '6 lados', '10 lados', '9 lados'], correta: 0, explicacao: 'Ângulo externo = 180° − 135° = 45°. Como S_e = 360°, temos n = 360° ÷ 45° = 8 lados.' },
        { enunciado: 'Qual é a soma dos ângulos internos de um polígono convexo que possui <strong>10 lados</strong> (decágono)?', opcoes: ['1 440°', '1 260°', '1 800°', '1 080°'], correta: 0, explicacao: 'S = (10 − 2) · 180° = 8 · 180° = 1 440°.' },
        { enunciado: 'Um polígono regular tem cada ângulo externo medindo <strong>30°</strong>. Qual é a medida de cada <strong>ângulo interno</strong> e quantos lados ele tem?', opcoes: ['150° e 12 lados', '150° e 10 lados', '120° e 12 lados', '144° e 10 lados'], correta: 0, explicacao: 'n = 360° ÷ 30° = 12 lados (dodecágono) e cada ângulo interno mede 180° − 30° = 150°.' },
        { enunciado: 'Quantas <strong>diagonais</strong> possui um <strong>octógono</strong> convexo (8 lados)?', opcoes: ['20', '16', '24', '14'], correta: 0, explicacao: 'Pela fórmula d = n·(n − 3) ÷ 2: d = 8 · (8 − 3) ÷ 2 = 40 ÷ 2 = 20 diagonais.' }
      ]
    },
    circ: {
      nivel1: [
        { enunciado: 'Uma circunferência de raio <strong>r = 5 cm</strong> tem diâmetro igual a:', opcoes: ['10 cm', '2,5 cm', '15 cm', '25 cm'], correta: 0, explicacao: 'O diâmetro é o dobro do raio: d = 2r = 2 · 5 = 10 cm.' },
        { enunciado: 'Se o <strong>diâmetro</strong> de uma circunferência mede <strong>14 cm</strong>, quanto mede seu <strong>raio</strong>?', opcoes: ['7 cm', '28 cm', '14 cm', '3,5 cm'], correta: 0, explicacao: 'O raio é metade do diâmetro: r = d ÷ 2 = 14 ÷ 2 = 7 cm.' },
        { enunciado: 'Na fórmula do comprimento da circunferência <strong>C = π · d</strong>, o valor aproximado de <strong>π</strong> mais utilizado é:', opcoes: ['3,14', '2,14', '6,28', '1,57'], correta: 0, explicacao: 'O número irracional π vale aproximadamente 3,14159..., frequentemente arredondado para 3,14.' },
        { enunciado: 'Qual é a relação correta entre o <strong>comprimento (C)</strong> e o <strong>diâmetro (d)</strong> de qualquer circunferência?', opcoes: ['C ÷ d = π', 'd ÷ C = π', 'C · d = π', 'C − d = π'], correta: 0, explicacao: 'A razão entre o comprimento e o diâmetro de qualquer circunferência é sempre a constante π.' },
        { enunciado: 'A maior corda de uma circunferência, que passa exatamente pelo centro, chama-se:', opcoes: ['Diâmetro', 'Raio', 'Arco', 'Setor'], correta: 0, explicacao: 'O diâmetro une dois pontos da circunferência passando pelo centro e mede 2r.' }
      ],
      nivel2: [
        { enunciado: 'Usando <strong>π ≈ 3,14</strong>, qual é o comprimento de uma circunferência de raio <strong>10 cm</strong>?', opcoes: ['62,8 cm', '31,4 cm', '314 cm', '20 cm'], correta: 0, explicacao: 'C = 2 · π · r ≈ 2 · 3,14 · 10 = 62,8 cm.' },
        { enunciado: 'Usando <strong>π ≈ 3,14</strong>, qual é o comprimento de uma circunferência de diâmetro <strong>8 cm</strong>?', opcoes: ['25,12 cm', '50,24 cm', '12,56 cm', '16 cm'], correta: 0, explicacao: 'C = π · d ≈ 3,14 · 8 = 25,12 cm.' },
        { enunciado: 'Usando <strong>π ≈ 3,14</strong>, qual é a <strong>área</strong> de um círculo de raio <strong>5 cm</strong>?', opcoes: ['78,5 cm²', '31,4 cm²', '15,7 cm²', '157 cm²'], correta: 0, explicacao: 'A = π · r² ≈ 3,14 · 5² = 3,14 · 25 = 78,5 cm².' },
        { enunciado: 'Uma circunferência tem comprimento aproximado de <strong>31,4 cm</strong> (π ≈ 3,14). Qual é o seu <strong>raio</strong>?', opcoes: ['5 cm', '10 cm', '2,5 cm', '15 cm'], correta: 0, explicacao: 'C = 2 · π · r ⇒ 31,4 = 6,28 · r ⇒ r = 31,4 ÷ 6,28 = 5 cm.' },
        { enunciado: 'Ao dividir uma circunferência em <strong>6 arcos iguais</strong> com abertura de compasso igual ao raio <strong>r</strong>, obtemos os vértices de qual polígono regular inscrito?', opcoes: ['Hexágono regular', 'Pentágono regular', 'Octógono regular', 'Quadrado'], correta: 0, explicacao: 'O lado do hexágono regular inscrito tem exatamente a mesma medida do raio da circunferência.' }
      ],
      nivel3: [
        { enunciado: 'Uma roda de bicicleta tem diâmetro <strong>0,70 m</strong> (π ≈ 3,14). Em 1 volta completa ela percorre cerca de:', opcoes: ['2,20 m', '1,10 m', '4,40 m', '0,70 m'], correta: 0, explicacao: 'C = π · d ≈ 3,14 · 0,70 = 2,198 m ≈ 2,20 m.' },
        { enunciado: 'Uma pista circular tem raio de <strong>50 m</strong> (π ≈ 3,14). Quantos metros um atleta percorre ao dar <strong>2 voltas completas</strong>?', opcoes: ['628 m', '314 m', '157 m', '1 256 m'], correta: 0, explicacao: '1 volta: C = 2 · 3,14 · 50 = 314 m. Em 2 voltas: 2 · 314 = 628 m.' },
        { enunciado: 'Usando <strong>π ≈ 3,14</strong>, qual é a <strong>área</strong> de um círculo de <strong>diâmetro 12 cm</strong>?', opcoes: ['113,04 cm²', '452,16 cm²', '37,68 cm²', '75,36 cm²'], correta: 0, explicacao: 'O raio é metade do diâmetro: r = 6 cm. Logo A = π · r² ≈ 3,14 · 6² = 3,14 · 36 = 113,04 cm².' },
        { enunciado: 'A <strong>área</strong> de um canteiro circular é aproximadamente <strong>314 m²</strong> (π ≈ 3,14). Qual é o seu <strong>comprimento (contorno)</strong>?', opcoes: ['62,8 m', '31,4 m', '100 m', '125,6 m'], correta: 0, explicacao: 'A = π · r² ⇒ 314 = 3,14 · r² ⇒ r² = 100 ⇒ r = 10 m. Contorno: C = 2 · 3,14 · 10 = 62,8 m.' }
      ]
    }
  };

  var TITULOS_POR_MODO = {
    poligono: 'Desafio: Polígonos, Diagonais e Ângulos',
    circ: 'Desafio: Circunferência e Círculo'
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
          var bancoAtivo = BANCOS_POR_MODO[modo] || BANCOS_POR_MODO['poligono'];
          var tituloAtivo = TITULOS_POR_MODO[modo] || TITULOS_POR_MODO['poligono'];
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-geo-polig-' + modo, titulo: tituloAtivo, banco: bancoAtivo });
        }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
