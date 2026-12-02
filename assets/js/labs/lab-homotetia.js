/* =========================================================================
   CMAT — Laboratório Interativo: Explorador de Homotetia
   Centro O arrastável no plano cartesiano + marcações de compasso
   Livro 3 • Grupo 3 • Módulos 44 a 46 (Ampliar e reduzir: homotetia)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ORIG = [
    { nome: 'A', x: 1, y: 1 },
    { nome: 'B', x: 3, y: 1 },
    { nome: 'C', x: 1, y: 2.5 }
  ];

  var ox = 0;
  var oy = 0;
  var desafioMontado = false;

  var BANCO_HOMOTETIA = {
    nivel1: [
      {
        enunciado: 'Uma homotetia com razão <strong><span class="m-var">k</span> = 2</strong> produz uma figura:',
        opcoes: ['Ampliada (dobro dos lados) e no mesmo sentido', 'Reduzida à metade e invertida', 'Congruente e invertida', 'Com o dobro dos ângulos internos'],
        correta: 0,
        explicacao: 'Para k > 1, temos homotetia direta com ampliação: os lados multiplicam por k = 2 e os ângulos permanecem iguais.'
      },
      {
        enunciado: 'Uma homotetia com razão <strong><span class="m-var">k</span> = 0,5</strong> produz uma:',
        opcoes: ['Homotetia direta com redução à metade', 'Homotetia inversa com ampliação', 'Congruência exata', 'Reflexão no eixo x'],
        correta: 0,
        explicacao: 'Quando 0 < k < 1, a figura é reduzida mantendo o mesmo lado em relação ao centro O.'
      },
      {
        enunciado: 'Com centro na origem <strong>O(0, 0)</strong> e razão <strong><span class="m-var">k</span> = 3</strong>, qual é a imagem do ponto <strong>A(2, 1)</strong>?',
        opcoes: ['A\'(6, 3)', 'A\'(5, 4)', 'A\'(6, 1)', 'A\'(2, 3)'],
        correta: 0,
        explicacao: 'Com centro em O(0, 0), multiplicamos cada coordenada por k: (3·2, 3·1) = (6, 3).'
      },
      {
        enunciado: 'Em uma homotetia, o que acontece com as medidas dos <strong>ângulos internos</strong> de um polígono?',
        opcoes: ['Permanecem exatamente iguais', 'Multiplicam por k', 'Multiplicam por k<sup>2</sup>', 'Ficam invertidos'],
        correta: 0,
        explicacao: 'Figuras homotéticas são semelhantes: os ângulos correspondentes são sempre congruentes.'
      },
      {
        enunciado: 'Quando <strong><span class="m-var">k</span> &lt; 0</strong>, dizemos que a homotetia é:',
        opcoes: ['Inversa (a imagem fica do lado oposto ao centro O)', 'Direta (no mesmo lado do centro O)', 'Nula', 'Apenas uma translação'],
        correta: 0,
        explicacao: 'Razão negativa (k < 0) inverte a figura para o lado oposto em relação ao centro de homotetia O.'
      },
      {
        enunciado: 'Com centro em <strong>O(0, 0)</strong> e razão <strong><span class="m-var">k</span> = −1</strong>, qual é a imagem de <strong>P(4, −2)</strong>?',
        opcoes: ['P\'(−4, 2)', 'P\'(4, 2)', 'P\'(−4, −2)', 'P\'(2, −4)'],
        correta: 0,
        explicacao: 'Multiplicando por k = −1: (−4, +2). Equivalente a uma rotação de 180° em torno de O.'
      },
      {
        enunciado: 'Um segmento AB mede <strong>6 cm</strong>. Após uma homotetia de razão <strong><span class="m-var">k</span> = 2,5</strong>, quanto mede A\'B\'?',
        opcoes: ['15 cm', '8,5 cm', '12 cm', '2,4 cm'],
        correta: 0,
        explicacao: 'A\'B\' = |k| · AB = 2,5 × 6 = 15 cm.'
      },
      {
        enunciado: 'Se <strong><span class="m-var">k</span> = 1</strong>, a figura homotética:',
        opcoes: ['Coincide exatamente com a figura original', 'Fica invertida do outro lado de O', 'Tem área dobrada', 'Reduz à metade'],
        correta: 0,
        explicacao: 'Para k = 1, cada ponto permanece na mesma posição (transformação identidade).'
      },
      {
        enunciado: 'Na homotetia, os lados correspondentes da figura original e da figura imagem são sempre:',
        opcoes: ['Paralelos (ou colineares) e proporcionais', 'Perpendiculares entre si', 'De mesmo comprimento sempre', 'Sem relação geométrica'],
        correta: 0,
        explicacao: 'A homotetia preserva o paralelismo entre lados correspondentes e mantém razão constante |k|.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Um triângulo tem <strong>área de 10 cm<sup>2</sup></strong>. Sob uma homotetia de razão <strong><span class="m-var">k</span> = 3</strong>, qual será a área da imagem?',
        opcoes: ['90 cm<sup>2</sup>', '30 cm<sup>2</sup>', '60 cm<sup>2</sup>', '100 cm<sup>2</sup>'],
        correta: 0,
        explicacao: 'A razão entre as áreas é k<sup>2</sup> = 3<sup>2</sup> = 9. Logo, Área\' = 10 × 9 = 90 cm<sup>2</sup>.'
      },
      {
        enunciado: 'Um polígono tem <strong>perímetro de 24 cm</strong>. Sob uma homotetia de razão <strong><span class="m-var">k</span> = −0,5</strong>, qual será o perímetro da imagem?',
        opcoes: ['12 cm', '6 cm', '48 cm', '18 cm'],
        correta: 0,
        explicacao: 'O perímetro é uma medida linear, logo multiplica por |k| = 0,5: 24 × 0,5 = 12 cm.'
      },
      {
        enunciado: 'Com centro em <strong>O(0, 0)</strong>, o ponto <strong>A(2, 6)</strong> foi levado em <strong>A\'(−1, −3)</strong>. Qual foi a razão de homotetia <span class="m-var">k</span>?',
        opcoes: ['<span class="m-var">k</span> = −0,5', '<span class="m-var">k</span> = 0,5', '<span class="m-var">k</span> = −2', '<span class="m-var">k</span> = 2'],
        correta: 0,
        explicacao: 'k = −1 ÷ 2 = −0,5 (confere em y: −3 ÷ 6 = −0,5).'
      },
      {
        enunciado: 'Um retângulo de área <strong>48 cm<sup>2</sup></strong> sofre homotetia de razão <strong><span class="m-var">k</span> = −0,5</strong>. Qual é a área da imagem?',
        opcoes: ['12 cm<sup>2</sup>', '24 cm<sup>2</sup>', '16 cm<sup>2</sup>', '96 cm<sup>2</sup>'],
        correta: 0,
        explicacao: 'A razão das áreas é k<sup>2</sup> = (−0,5)<sup>2</sup> = 0,25. Logo, 48 × 0,25 = 12 cm<sup>2</sup>.'
      },
      {
        enunciado: 'Se a distância do centro O ao vértice A é <strong>OP = 4 cm</strong> e a razão de homotetia é <strong><span class="m-var">k</span> = −2</strong>, qual é a distância <strong>OP\'</strong>?',
        opcoes: ['8 cm, no sentido oposto a P', '8 cm, no mesmo sentido de P', '2 cm, no sentido oposto a P', '6 cm, no mesmo sentido de P'],
        correta: 0,
        explicacao: 'OP\' = |k| · OP = 2 × 4 = 8 cm, e o sinal negativo indica sentido oposto em relação a O.'
      },
      {
        enunciado: 'Qual razão de homotetia produz uma figura <strong>congruente e invertida</strong> em relação ao centro O?',
        opcoes: ['<span class="m-var">k</span> = −1', '<span class="m-var">k</span> = 1', '<span class="m-var">k</span> = −2', '<span class="m-var">k</span> = 0,5'],
        correta: 0,
        explicacao: 'Para k = −1, |k| = 1 (mesmo tamanho, congruente) e k < 0 (invertida).'
      },
      {
        enunciado: 'A área de um triângulo passou de <strong>8 cm<sup>2</sup></strong> para <strong>32 cm<sup>2</sup></strong> após uma homotetia direta. Qual foi a razão <span class="m-var">k</span>?',
        opcoes: ['<span class="m-var">k</span> = 2', '<span class="m-var">k</span> = 4', '<span class="m-var">k</span> = 16', '<span class="m-var">k</span> = 3'],
        correta: 0,
        explicacao: 'k<sup>2</sup> = 32 ÷ 8 = 4 ⇒ como é direta (k > 0), k = 2.'
      },
      {
        enunciado: 'Se o centro de homotetia <strong>O coincide com o vértice A</strong> do triângulo ABC, o que ocorre com a imagem A\'?',
        opcoes: ['A\' coincide com o próprio vértice A (ponto fixo)', 'A\' vai para a origem (0, 0)', 'A\' desaparece', 'A\' se afasta k unidades'],
        correta: 0,
        explicacao: 'O centro de homotetia é sempre um ponto fixo: OA = 0 ⇒ OA\' = k · 0 = 0.'
      },
      {
        enunciado: 'Classifique a homotetia de razão <strong><span class="m-var">k</span> = −2,5</strong>:',
        opcoes: ['Homotetia inversa com ampliação', 'Homotetia direta com ampliação', 'Homotetia inversa com redução', 'Homotetia direta com redução'],
        correta: 0,
        explicacao: 'Como k < −1, é inversa (k < 0) e de ampliação (|k| = 2,5 > 1).'
      }
    ],
    nivel3: [
      {
        enunciado: 'Com centro em <strong>O(1, 1)</strong> e razão <strong><span class="m-var">k</span> = 2</strong>, qual é a imagem do ponto <strong>B(4, 3)</strong>?',
        opcoes: ['B\'(7, 5)', 'B\'(8, 6)', 'B\'(6, 4)', 'B\'(5, 4)'],
        correta: 0,
        explicacao: 'OB = (4 − 1, 3 − 1) = (3, 2). Multiplicando por 2: (6, 4). Somando a O(1, 1): B\'(7, 5).'
      },
      {
        enunciado: 'Com centro em <strong>O(2, 1)</strong> e razão <strong><span class="m-var">k</span> = −1</strong>, qual é a imagem do ponto <strong>P(5, 3)</strong>?',
        opcoes: ['P\'(−1, −1)', 'P\'(−5, −3)', 'P\'(−3, −2)', 'P\'(1, 1)'],
        correta: 0,
        explicacao: 'OP = (3, 2). Com k = −1: (−3, −2). Somando a O(2, 1): (2 − 3, 1 − 2) = (−1, −1).'
      },
      {
        enunciado: 'Um quadrado de lado <strong>4 cm</strong> sofre homotetia e passa a ter <strong>área de 36 cm<sup>2</sup></strong>. Qual é o valor de <strong>|<span class="m-var">k</span>|</strong>?',
        opcoes: ['1,5', '2,25', '2', '3'],
        correta: 0,
        explicacao: 'Área original = 16 cm<sup>2</sup>. k<sup>2</sup> = 36/16 = 9/4 ⇒ |k| = 3/2 = 1,5.'
      },
      {
        enunciado: 'Duas homotetias sucessivas com mesmo centro O e razões <strong><span class="m-var">k</span><sub>1</sub> = 2</strong> e <strong><span class="m-var">k</span><sub>2</sub> = −1,5</strong> equivalem a uma única homotetia de razão:',
        opcoes: ['<span class="m-var">k</span> = −3', '<span class="m-var">k</span> = 0,5', '<span class="m-var">k</span> = 3', '<span class="m-var">k</span> = −0,5'],
        correta: 0,
        explicacao: 'Na composição com o mesmo centro, multiplicam-se as razões: 2 · (−1,5) = −3.'
      },
      {
        enunciado: 'O segmento AB tem vértices A(2, 0) e B(2, 4). Após homotetia de centro O(0, 0) e razão <strong><span class="m-var">k</span> = 1,5</strong>, qual é o comprimento de A\'B\'?',
        opcoes: ['6 unidades', '4 unidades', '9 unidades', '5,5 unidades'],
        correta: 0,
        explicacao: 'AB = 4 unidades ⇒ A\'B\' = 1,5 × 4 = 6 unidades.'
      },
      {
        enunciado: 'Um prisma tem volume de <strong>20 cm<sup>3</sup></strong>. Se todas as suas dimensões forem ampliadas por um fator <strong><span class="m-var">k</span> = 2</strong>, qual será o novo volume?',
        opcoes: ['160 cm<sup>3</sup>', '80 cm<sup>3</sup>', '40 cm<sup>3</sup>', '120 cm<sup>3</sup>'],
        correta: 0,
        explicacao: 'O volume escala pelo cubo da razão: k<sup>3</sup> = 2<sup>3</sup> = 8 ⇒ 20 × 8 = 160 cm<sup>3</sup>.'
      },
      {
        enunciado: 'Com centro em <strong>O(0, 0)</strong>, a imagem do triângulo de vértices (0,0), (4,0), (0,3) por uma homotetia tem <strong>hipotenusa igual a 15</strong>. Qual é |<span class="m-var">k</span>|?',
        opcoes: ['3', '5', '2,5', '4'],
        correta: 0,
        explicacao: 'A hipotenusa original é 5 (triângulo 3-4-5). Logo, |k| = 15 ÷ 5 = 3.'
      },
      {
        enunciado: 'Se uma homotetia leva o segmento de área <strong>S</strong> em uma imagem de área <strong>25S</strong>, por quanto foi multiplicado o <strong>perímetro</strong>?',
        opcoes: ['Por 5', 'Por 25', 'Por 12,5', 'Por 10'],
        correta: 0,
        explicacao: 'Se k<sup>2</sup> = 25, então |k| = 5, que é o fator multiplicativo do perímetro.'
      },
      {
        enunciado: 'Em uma projeção de cinema (homotetia 3D), a tela fica <strong>4 vezes mais distante</strong> da lente do que o filme. A imagem projetada tem área quantas vezes maior?',
        opcoes: ['16 vezes maior', '4 vezes maior', '8 vezes maior', '64 vezes maior'],
        correta: 0,
        explicacao: 'Razão linear k = 4 ⇒ razão das áreas k<sup>2</sup> = 4<sup>2</sup> = 16 vezes maior.'
      }
    ]
  };

  var CX = 210;
  var CY = 194;
  var HALF_SPAN = 168;
  var RANGE = 8;
  var STEP = HALF_SPAN / RANGE;
  var ultimoK = 2;

  function byId(id) {
    return document.getElementById(id);
  }

  function toSvgX(x) { return CX + x * STEP; }
  function toSvgY(y) { return CY - y * STEP; }
  function fromSvgX(sx) { return (sx - CX) / STEP; }
  function fromSvgY(sy) { return (CY - sy) / STEP; }

  function fmtNum(v, casas) {
    var r = Math.round(v * 100) / 100;
    if (Math.abs(r) < 0.005) r = 0;
    var c = typeof casas === 'number' ? casas : 2;
    var s = Number(r).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
    return s.replace('-', '−');
  }

  function desenharPlano() {
    var gMalha = byId('hom-malha');
    var gEixos = byId('hom-eixos');
    if (!gMalha || !gEixos) return;

    var xMin = toSvgX(-RANGE), xMax = toSvgX(RANGE), yTop = toSvgY(RANGE), yBot = toSvgY(-RANGE);
    var gridStep = (RANGE <= 10) ? 1 : 2;
    var labelStep = (RANGE <= 10) ? 2 : 4;
    var mHtml = '';
    for (var i = -RANGE; i <= RANGE; i += gridStep) {
      var x = toSvgX(i), y = toSvgY(i), prin = (i % labelStep === 0);
      mHtml += '<line x1="' + x.toFixed(1) + '" y1="' + yTop + '" x2="' + x.toFixed(1) + '" y2="' + yBot + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.75') + '"></line>';
      mHtml += '<line x1="' + xMin + '" y1="' + y.toFixed(1) + '" x2="' + xMax + '" y2="' + y.toFixed(1) + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.75') + '"></line>';
    }
    gMalha.innerHTML = mHtml;

    var eHtml = '';
    eHtml += '<line x1="' + (xMin - 6) + '" y1="' + CY + '" x2="' + (xMax + 10) + '" y2="' + CY + '" stroke="#0f172a" stroke-width="1.8"></line>';
    eHtml += '<polygon points="' + (xMax + 12) + ',' + CY + ' ' + (xMax + 4) + ',' + (CY - 4) + ' ' + (xMax + 4) + ',' + (CY + 4) + '" fill="#0f172a"></polygon>';
    eHtml += '<text x="' + (xMax + 14) + '" y="' + (CY + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">x</text>';

    eHtml += '<line x1="' + CX + '" y1="' + (yBot + 6) + '" x2="' + CX + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    eHtml += '<polygon points="' + CX + ',' + (yTop - 12) + ' ' + (CX - 4) + ',' + (yTop - 4) + ' ' + (CX + 4) + ',' + (yTop - 4) + '" fill="#0f172a"></polygon>';
    eHtml += '<text x="' + (CX + 8) + '" y="' + (yTop - 6) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">y</text>';

    for (var t = -RANGE; t <= RANGE; t += labelStep) {
      if (t === 0) continue;
      var tx = toSvgX(t), ty = toSvgY(t), lbl = t < 0 ? ('−' + Math.abs(t)) : String(t);
      eHtml += '<line x1="' + tx.toFixed(1) + '" y1="' + (CY - 3) + '" x2="' + tx.toFixed(1) + '" y2="' + (CY + 3) + '" stroke="#334155" stroke-width="1.2"></line>';
      eHtml += '<line x1="' + (CX - 3) + '" y1="' + ty.toFixed(1) + '" x2="' + (CX + 3) + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      eHtml += '<text x="' + tx.toFixed(1) + '" y="' + (CY + 14) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + lbl + '</text>';
      eHtml += '<text x="' + (CX - 7) + '" y="' + (ty + 3.2).toFixed(1) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    eHtml += '<text x="' + (CX - 7) + '" y="' + (CY + 13) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">0</text>';
    gEixos.innerHTML = eHtml;
  }

  function atualizarLabHomotetia() {
    var rng = byId('rng-hom-k');
    if (!rng) return;

    var k = parseFloat(rng.value);
    if (Math.abs(k) < 0.01) {
      k = (ultimoK > 0) ? -0.25 : 0.25;
      rng.value = String(k);
    }
    ultimoK = k;
    byId('val-hom-k').textContent = fmtNum(k, 2);

    var img = ORIG.map(function (p) {
      return {
        nome: p.nome + "'",
        x: ox + k * (p.x - ox),
        y: oy + k * (p.y - oy)
      };
    });

    // Escala isotrópica adaptativa para manter A'B'C' e O sempre dentro do viewBox
    var maxAbs = Math.max(8, Math.abs(ox), Math.abs(oy));
    ORIG.concat(img).forEach(function (p) {
      maxAbs = Math.max(maxAbs, Math.abs(p.x), Math.abs(p.y));
    });
    var novoRange = (maxAbs <= 8) ? 8 : Math.ceil((maxAbs + 0.5) / 2) * 2;
    if (novoRange !== RANGE) {
      RANGE = novoRange;
      STEP = HALF_SPAN / RANGE;
      desenharPlano();
    }

    var sxO = toSvgX(ox);
    var syO = toSvgY(oy);
    var mostrarCompasso = byId('chk-hom-compasso') ? byId('chk-hom-compasso').checked : true;

    var xMinP = toSvgX(-RANGE), yTopP = toSvgY(RANGE), ladoP = HALF_SPAN * 2;
    var raiosHtml = '<defs><clipPath id="clip-hom-plano"><rect x="' + (xMinP - 6) + '" y="' + (yTopP - 6) + '" width="' + (ladoP + 12) + '" height="' + (ladoP + 12) + '"></rect></clipPath></defs><g clip-path="url(#clip-hom-plano)">';
    for (var i = 0; i < 3; i++) {
      var p = ORIG[i], q = img[i];
      raiosHtml += '<line x1="' + sxO.toFixed(1) + '" y1="' + syO.toFixed(1) + '" x2="' + toSvgX(p.x).toFixed(1) + '" y2="' + toSvgY(p.y).toFixed(1) + '" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"></line>';
      raiosHtml += '<line x1="' + sxO.toFixed(1) + '" y1="' + syO.toFixed(1) + '" x2="' + toSvgX(q.x).toFixed(1) + '" y2="' + toSvgY(q.y).toFixed(1) + '" stroke="#a855f7" stroke-width="1.3" stroke-dasharray="4 3"></line>';
    }

    // Marcações de compasso ao longo do raio OB (sempre distinto de O na maioria dos casos)
    if (mostrarCompasso) {
      var ref = (Math.hypot(ORIG[1].x - ox, ORIG[1].y - oy) > 0.2) ? ORIG[1] : ORIG[2];
      var vx = toSvgX(ref.x) - sxO;
      var vy = toSvgY(ref.y) - syO;
      var distPx = Math.hypot(vx, vy);
      if (distPx > 6) {
        var ux = -vy / distPx, uy = vx / distPx; // perpendicular
        var passos = Math.floor(Math.abs(k));
        var sinalK = k >= 0 ? 1 : -1;
        for (var s = 1; s <= passos; s++) {
          var mx = sxO + sinalK * s * vx;
          var my = syO + sinalK * s * vy;
          raiosHtml += '<line x1="' + (mx - ux * 5).toFixed(1) + '" y1="' + (my - uy * 5).toFixed(1) + '" x2="' + (mx + ux * 5).toFixed(1) + '" y2="' + (my + uy * 5).toFixed(1) + '" stroke="#16a34a" stroke-width="2"></line>';
        }
        // Arco discreto de raio OB em torno de O (recortado na área do plano)
        raiosHtml += '<circle cx="' + sxO.toFixed(1) + '" cy="' + syO.toFixed(1) + '" r="' + distPx.toFixed(1) + '" fill="none" stroke="#16a34a" stroke-width="1" stroke-dasharray="2 4" opacity="0.45"></circle>';
      }
    }
    raiosHtml += '</g>';
    byId('hom-raios').innerHTML = raiosHtml;

    byId('hom-poly-orig').setAttribute('points', ORIG.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' '));
    byId('hom-poly-img').setAttribute('points', img.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' '));

    var lblHtml = '';
    ORIG.forEach(function (p) {
      var sx = toSvgX(p.x), sy = toSvgY(p.y);
      lblHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="3.5" fill="#2563eb"></circle>';
      lblHtml += '<text x="' + (sx + 5).toFixed(1) + '" y="' + (sy - 5).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">' + p.nome + '</text>';
    });
    img.forEach(function (p) {
      var sx = toSvgX(p.x), sy = toSvgY(p.y);
      lblHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="3.5" fill="#7c3aed"></circle>';
      lblHtml += '<text x="' + (sx + 5).toFixed(1) + '" y="' + (sy - 5).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">' + p.nome + '</text>';
    });
    lblHtml += '<circle id="hom-ponto-o" cx="' + sxO.toFixed(1) + '" cy="' + syO.toFixed(1) + '" r="6.5" fill="#dc2626" stroke="#ffffff" stroke-width="2" style="cursor:grab;"></circle>';
    lblHtml += '<text x="' + (sxO - 9).toFixed(1) + '" y="' + (syO + 15).toFixed(1) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">O(' + fmtNum(ox, 1) + ';' + fmtNum(oy, 1) + ')</text>';
    byId('hom-labels').innerHTML = lblHtml;

    var absK = Math.abs(k);
    var tipo = '';
    if (Math.abs(k - 1) < 0.01) tipo = 'Identidade (k = 1): A\'B\'C\' coincide com ABC.';
    else if (Math.abs(k + 1) < 0.01) tipo = 'Simetria central em relação a O (k = −1): mesma medida, invertida.';
    else if (k > 1) tipo = 'Homotetia direta com ampliação (k > 1).';
    else if (k > 0 && k < 1) tipo = 'Homotetia direta com redução (0 < k < 1).';
    else if (k < -1) tipo = 'Homotetia inversa com ampliação (k < −1, figura invertida).';
    else tipo = 'Homotetia inversa com redução (−1 < k < 0, figura invertida).';

    byId('hom-classificacao').textContent = tipo;
    byId('hom-razao-lados').innerHTML = '<strong>Centro O(' + fmtNum(ox, 1) + '; ' + fmtNum(oy, 1) + ') • Razão linear (|k|):</strong> ' + fmtNum(absK, 2) + ' • Lados correspondentes permanecem paralelos.';
    byId('hom-razao-area').textContent = 'Razão entre as áreas (k²): ' + fmtNum(k * k, 2) + '× a área do triângulo original.';

    var cHtml = '';
    for (var j = 0; j < 3; j++) {
      cHtml += '<strong>' + ORIG[j].nome + '</strong>(' + fmtNum(ORIG[j].x, 2) + '; ' + fmtNum(ORIG[j].y, 2) + ') → <strong style="color:var(--purple);">' + img[j].nome + '</strong>(' + fmtNum(img[j].x, 2) + '; ' + fmtNum(img[j].y, 2) + ')' + (j < 2 ? '<br/>' : '');
    }
    byId('hom-coords').innerHTML = cHtml;
  }

  function configurarArrasteO() {
    var svg = byId('svg-homotetia');
    if (!svg) return;
    var arrastando = false;

    function clientParaSvg(ev) {
      var rect = svg.getBoundingClientRect();
      var cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      var cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
      return { x: ((cx - rect.left) / rect.width) * 440, y: ((cy - rect.top) / rect.height) * 400 };
    }

    function iniciar(ev) {
      if (ev.target && ev.target.id === 'hom-ponto-o') {
        ev.preventDefault();
        arrastando = true;
      }
    }

    function mover(ev) {
      if (!arrastando) return;
      ev.preventDefault();
      var pt = clientParaSvg(ev);
      ox = Math.max(-4, Math.min(4, Math.round(fromSvgX(pt.x) * 2) / 2));
      oy = Math.max(-4, Math.min(4, Math.round(fromSvgY(pt.y) * 2) / 2));
      document.querySelectorAll('.btn-hom-centro').forEach(function (b) {
        var bx = parseFloat(b.getAttribute('data-ox'));
        var by = parseFloat(b.getAttribute('data-oy'));
        b.classList.toggle('ativo', Math.abs(bx - ox) < 0.01 && Math.abs(by - oy) < 0.01);
      });
      atualizarLabHomotetia();
    }

    function finalizar() { arrastando = false; }

    svg.addEventListener('mousedown', iniciar);
    window.addEventListener('mousemove', mover);
    window.addEventListener('mouseup', finalizar);
    svg.addEventListener('touchstart', iniciar, { passive: false });
    window.addEventListener('touchmove', mover, { passive: false });
    window.addEventListener('touchend', finalizar);
  }

  function iniciarLabHomotetia() {
    var rng = byId('rng-hom-k');
    if (!rng) return;

    desenharPlano();
    configurarArrasteO();

    document.querySelectorAll('.btn-hom-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-hom-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-hom-explorar');
        var pDes = byId('painel-hom-desafio');
        if (pExp) pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'hom-desafio-box',
            top5ContainerId: 'hom-top5-box',
            idAtividade: 'lab-mod-44-46-homotetia',
            titulo: 'Desafio: Homotetia e Razão de Semelhança',
            tituloTop5: 'Desafio de Homotetia (Mód. 44–46)',
            banco: BANCO_HOMOTETIA,
            tema: 'claro'
          });
        }
      });
    });

    function sincronizarBotoesK() {
      var val = parseFloat(rng.value);
      document.querySelectorAll('.btn-hom-k').forEach(function (b) {
        b.classList.toggle('ativo', Math.abs(parseFloat(b.getAttribute('data-k')) - val) < 0.001);
      });
    }

    rng.addEventListener('input', function () { atualizarLabHomotetia(); sincronizarBotoesK(); });

    document.querySelectorAll('.btn-hom-k').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-k');
        if (val !== null) { rng.value = val; atualizarLabHomotetia(); sincronizarBotoesK(); }
      });
    });

    document.querySelectorAll('.btn-hom-centro').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ox = parseFloat(btn.getAttribute('data-ox'));
        oy = parseFloat(btn.getAttribute('data-oy'));
        document.querySelectorAll('.btn-hom-centro').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarLabHomotetia();
      });
    });

    var chk = byId('chk-hom-compasso');
    if (chk) chk.addEventListener('change', atualizarLabHomotetia);

    atualizarLabHomotetia();
    sincronizarBotoesK();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabHomotetia);

  window.CMAT_LAB_HOMOTETIA = {
    BANCO_HOMOTETIA: BANCO_HOMOTETIA
  };
})();
