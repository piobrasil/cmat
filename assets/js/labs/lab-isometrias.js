/* =========================================================================
   CMAT — Laboratório Interativo: Isometrias no Plano Cartesiano
   Livro 3 • Grupo 3 • Módulos 40 e 41 (Reflexão, translação e rotação)
   Interação completa em todos os modos + arraste direto no plano cartesiano
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modoAtual = 'translacao';
  var figAtual = 'triangulo';
  var sentidoRot = 1; // +1 anti-horário, -1 horário
  var offsetX = 0;
  var offsetY = 0;
  var desafioMontado = false;

  var BANCO_ISOMETRIAS = {
    nivel1: [
      {
        enunciado: 'Uma <strong>isometria</strong> é uma transformação geométrica que preserva sempre:',
        opcoes: ['As medidas dos lados e dos ângulos (congruência)', 'Apenas a área, mas altera os ângulos', 'Apenas o perímetro, mas dobra os lados', 'A posição exata dos pontos sem movê-los'],
        correta: 0,
        explicacao: 'Toda isometria (translação, reflexão, rotação) gera figuras congruentes: preserva distâncias e ângulos.'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>P(3, 5)</strong> após uma <strong>reflexão no eixo y</strong>?',
        opcoes: ['P\'(−3, 5)', 'P\'(3, −5)', 'P\'(−3, −5)', 'P\'(5, 3)'],
        correta: 0,
        explicacao: 'Na reflexão pelo eixo y, troca-se o sinal da abscissa: (x, y) → (−x, y).'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>A(4, −2)</strong> após uma <strong>reflexão no eixo x</strong>?',
        opcoes: ['A\'(4, 2)', 'A\'(−4, −2)', 'A\'(−4, 2)', 'A\'(−2, 4)'],
        correta: 0,
        explicacao: 'Na reflexão pelo eixo x, troca-se o sinal da ordenada: (x, y) → (x, −y).'
      },
      {
        enunciado: 'O ponto <strong>B(2, 1)</strong> sofre uma <strong>translação</strong> de (+3, −4). Quais são as coordenadas de B\'?',
        opcoes: ['B\'(5, −3)', 'B\'(−1, 5)', 'B\'(5, 5)', 'B\'(6, −4)'],
        correta: 0,
        explicacao: 'Somamos o vetor de translação: (2 + 3, 1 − 4) = (5, −3).'
      },
      {
        enunciado: 'Qual transformação move todos os pontos de uma figura na <strong>mesma direção, sentido e distância</strong>, sem girar nem espelhar?',
        opcoes: ['Translação', 'Reflexão', 'Rotação', 'Homotetia'],
        correta: 0,
        explicacao: 'A translação desloca todos os pontos pelo mesmo vetor (dx, dy).'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>C(3, 2)</strong> após uma <strong>rotação de 180°</strong> em torno da origem O(0, 0)?',
        opcoes: ['C\'(−3, −2)', 'C\'(−3, 2)', 'C\'(3, −2)', 'C\'(2, 3)'],
        correta: 0,
        explicacao: 'A rotação de 180° em torno da origem inverte os dois sinais: (x, y) → (−x, −y).'
      },
      {
        enunciado: 'Um triângulo tem área de <strong>12 cm<sup>2</sup></strong>. Após sofrer uma reflexão no eixo x, qual será sua nova área?',
        opcoes: ['12 cm<sup>2</sup>', '24 cm<sup>2</sup>', '6 cm<sup>2</sup>', '−12 cm<sup>2</sup>'],
        correta: 0,
        explicacao: 'Isometrias preservam todas as medidas e, portanto, a área permanece 12 cm<sup>2</sup>.'
      },
      {
        enunciado: 'O ponto <strong>M(−5, 4)</strong> sofre uma translação de (+5, −4). Onde ele vai parar?',
        opcoes: ['Na origem (0, 0)', 'Em (−10, 8)', 'Em (5, −4)', 'Em (0, 8)'],
        correta: 0,
        explicacao: '(−5 + 5, 4 − 4) = (0, 0).'
      },
      {
        enunciado: 'Se girarmos um polígono em <strong>360°</strong> em torno da origem, a imagem obtida:',
        opcoes: ['Coincide exatamente com a figura original', 'Fica refletida no eixo x', 'Fica no quadrante oposto', 'Dobra de tamanho'],
        correta: 0,
        explicacao: 'Um giro completo de 360° traz cada ponto de volta à posição inicial.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é a imagem do ponto <strong>P(4, 1)</strong> após uma <strong>rotação de 90° no sentido anti-horário</strong> em torno de O(0, 0)?',
        opcoes: ['P\'(−1, 4)', 'P\'(1, −4)', 'P\'(−4, −1)', 'P\'(4, −1)'],
        correta: 0,
        explicacao: 'A rotação de +90° (anti-horário) em torno da origem segue a regra (x, y) → (−y, x). Logo, (4, 1) → (−1, 4).'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>Q(3, 2)</strong> após uma <strong>rotação de 90° no sentido horário</strong> em torno de O(0, 0)?',
        opcoes: ['Q\'(2, −3)', 'Q\'(−2, 3)', 'Q\'(−3, −2)', 'Q\'(3, −2)'],
        correta: 0,
        explicacao: 'A rotação de 90° no sentido horário segue (x, y) → (y, −x). Logo, (3, 2) → (2, −3).'
      },
      {
        enunciado: 'O ponto <strong>A(2, 5)</strong> é refletido em relação à reta vertical <strong>x = 4</strong>. Quais são as coordenadas de A\'?',
        opcoes: ['A\'(6, 5)', 'A\'(−2, 5)', 'A\'(4, 5)', 'A\'(8, 5)'],
        correta: 0,
        explicacao: 'A distância de x = 2 até x = 4 é 2 unidades; refletindo 2 unidades à direita de 4: x\' = 4 + 2 = 6 ⇒ (6, 5).'
      },
      {
        enunciado: 'Qual vetor de translação leva o ponto <strong>A(−2, 3)</strong> até <strong>A\'(4, −1)</strong>?',
        opcoes: ['(dx = +6, dy = −4)', '(dx = +2, dy = +2)', '(dx = −6, dy = +4)', '(dx = +6, dy = +4)'],
        correta: 0,
        explicacao: 'dx = 4 − (−2) = +6 e dy = −1 − 3 = −4.'
      },
      {
        enunciado: 'O ponto <strong>B(3, 1)</strong> é refletido na reta horizontal <strong>y = 3</strong>. Quais são as coordenadas de B\'?',
        opcoes: ['B\'(3, 5)', 'B\'(3, −1)', 'B\'(3, 4)', 'B\'(5, 3)'],
        correta: 0,
        explicacao: 'B está 2 unidades abaixo de y = 3; sua imagem fica 2 unidades acima: y\' = 3 + 2 = 5 ⇒ (3, 5).'
      },
      {
        enunciado: 'Uma <strong>reflexão com deslizamento</strong> combina:',
        opcoes: ['Uma translação paralela a um eixo seguida de reflexão nesse eixo', 'Duas rotações de 90°', 'Uma ampliação seguida de rotação', 'Duas translações perpendiculares'],
        correta: 0,
        explicacao: 'Na reflexão com deslizamento, a figura desliza paralelamente ao eixo e é espelhada em relação a ele.'
      },
      {
        enunciado: 'Aplicando primeiro uma reflexão no eixo x e depois uma reflexão no eixo y ao ponto <strong>(2, 5)</strong>, obtemos:',
        opcoes: ['(−2, −5), equivalente a uma rotação de 180°', '(2, 5), voltando ao ponto inicial', '(−5, 2), equivalente a +90°', '(5, −2), equivalente a −90°'],
        correta: 0,
        explicacao: '(2, 5) → (2, −5) → (−2, −5), que coincide com a rotação de 180° em torno de O(0, 0).'
      },
      {
        enunciado: 'Qual das transformações abaixo <strong>inverte a orientação</strong> (sentido horário/anti-horário dos vértices) de uma figura?',
        opcoes: ['Reflexão', 'Translação', 'Rotação de 90°', 'Rotação de 180°'],
        correta: 0,
        explicacao: 'A reflexão produz uma imagem espelhada (isometria inversa), trocando o sentido de leitura dos vértices.'
      },
      {
        enunciado: 'Um ponto <strong>P(−3, 4)</strong> sofre rotação de <strong>270° no sentido anti-horário</strong> em torno de O(0, 0). Isso equivale a:',
        opcoes: ['Rotação de 90° no sentido horário ⇒ P\'(4, 3)', 'Rotação de 90° no sentido anti-horário ⇒ P\'(−4, −3)', 'Reflexão no eixo x ⇒ P\'(−3, −4)', 'Rotação de 180° ⇒ P\'(3, −4)'],
        correta: 0,
        explicacao: '+270° equivale a −90°: (x, y) → (y, −x) ⇒ (−3, 4) → (4, 3).'
      }
    ],
    nivel3: [
      {
        enunciado: 'Um ponto <strong>P(4, 2)</strong> gira <strong>180°</strong> em torno do centro <strong>C(1, 1)</strong>. Quais são as coordenadas da imagem P\'?',
        opcoes: ['P\'(−2, 0)', 'P\'(−4, −2)', 'P\'(−3, −1)', 'P\'(2, 0)'],
        correta: 0,
        explicacao: 'Em relação a C(1, 1), o deslocamento é (+3, +1). Invertendo o sinal: C − (3, 1) = (1 − 3, 1 − 1) = (−2, 0).'
      },
      {
        enunciado: 'Duas reflexões sucessivas em relação a duas retas paralelas <strong>x = 0</strong> e <strong>x = 3</strong> equivalem a qual única isometria?',
        opcoes: ['Translação horizontal de +6 unidades', 'Translação horizontal de +3 unidades', 'Rotação de 180°', 'Reflexão na reta x = 1,5'],
        correta: 0,
        explicacao: 'Duas reflexões em retas paralelas separadas por distância d = 3 equivalem a uma translação de 2d = 6 unidades.'
      },
      {
        enunciado: 'O ponto <strong>A(1, 3)</strong> sofre uma reflexão com deslizamento: desliza <strong>dx = −4</strong> e reflete no <strong>eixo x</strong>. Qual é A\'?',
        opcoes: ['A\'(−3, −3)', 'A\'(−3, 3)', 'A\'(3, −3)', 'A\'(5, −3)'],
        correta: 0,
        explicacao: 'Deslizando dx = −4: (1 − 4, 3) = (−3, 3). Refletindo no eixo x: (−3, −3).'
      },
      {
        enunciado: 'Quantos <strong>eixos de simetria</strong> possui um quadrado?',
        opcoes: ['4 eixos', '2 eixos', '1 eixo', '8 eixos'],
        correta: 0,
        explicacao: 'O quadrado tem 4 eixos de simetria: 2 mediatrizes dos lados opostos e 2 diagonais.'
      },
      {
        enunciado: 'Qual é o <strong>menor ângulo de rotação</strong> (diferente de 0°) que leva um hexágono regular sobre si mesmo?',
        opcoes: ['60°', '90°', '45°', '120°'],
        correta: 0,
        explicacao: '360° ÷ 6 = 60°.'
      },
      {
        enunciado: 'O ponto <strong>P(5, 2)</strong> é rotacionado em <strong>+90° (anti-horário)</strong> em torno do centro <strong>C(2, 2)</strong>. Quais são as coordenadas de P\'?',
        opcoes: ['P\'(2, 5)', 'P\'(−2, 5)', 'P\'(2, −1)', 'P\'(5, 5)'],
        correta: 0,
        explicacao: 'Vetor CP = (3, 0). Girando +90°: (0, 3). Somando ao centro C(2, 2): (2, 5).'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>M(2, −3)</strong> refletido em relação à bissetriz <strong>y = x</strong>?',
        opcoes: ['M\'(−3, 2)', 'M\'(−2, 3)', 'M\'(3, −2)', 'M\'(2, 3)'],
        correta: 0,
        explicacao: 'A reflexão na reta y = x troca as coordenadas entre si: (x, y) → (y, x).'
      },
      {
        enunciado: 'Um triângulo tem vértices A(1, 1), B(4, 1) e C(1, 3). Após uma translação de (−2, +4), qual é o <strong>perímetro</strong> do triângulo imagem?',
        opcoes: ['5 + <span class="rad"><span class="rad-val">13</span></span>', '10 + 2<span class="rad"><span class="rad-val">13</span></span>', '6', '13'],
        correta: 0,
        explicacao: 'A translação preserva os lados (3, 2 e <span class="rad"><span class="rad-val">13</span></span>), logo o perímetro é 3 + 2 + <span class="rad"><span class="rad-val">13</span></span> = 5 + <span class="rad"><span class="rad-val">13</span></span>.'
      },
      {
        enunciado: 'Se duas translações consecutivas têm vetores <strong>(3, −2)</strong> e <strong>(−5, 6)</strong>, qual única translação produz o mesmo resultado?',
        opcoes: ['(−2, 4)', '(8, −8)', '(−15, −12)', '(2, −4)'],
        correta: 0,
        explicacao: 'A composição de translações soma os vetores: (3 − 5, −2 + 6) = (−2, 4).'
      }
    ]
  };

  var FIGURAS = {
    triangulo: [
      { nome: 'A', x: 1, y: 1 },
      { nome: 'B', x: 4, y: 1 },
      { nome: 'C', x: 1, y: 3 }
    ],
    bandeira: [
      { nome: 'A', x: 1, y: 1 },
      { nome: 'B', x: 1, y: 4 },
      { nome: 'C', x: 3.5, y: 3 },
      { nome: 'D', x: 2, y: 2.2 }
    ]
  };

  // Plano cartesiano isotrópico adaptativo (padrão [-6, 6] x [-6, 6])
  var CX = 210;
  var CY = 194;
  var HALF_SPAN = 168;
  var RANGE = 6;
  var STEP = HALF_SPAN / RANGE;

  function byId(id) {
    return document.getElementById(id);
  }

  function toSvgX(x) {
    return CX + x * STEP;
  }

  function toSvgY(y) {
    return CY - y * STEP;
  }

  function fromSvgX(sx) {
    return (sx - CX) / STEP;
  }

  function fromSvgY(sy) {
    return (CY - sy) / STEP;
  }

  function fmtCoord(v) {
    var r = Math.round(v * 100) / 100;
    if (Math.abs(r) < 0.005) r = 0;
    var s = Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ',');
    return s.replace('-', '−');
  }

  function obterOrig() {
    return FIGURAS[figAtual].map(function (p) {
      return {
        nome: p.nome,
        x: Math.round((p.x + offsetX) * 2) / 2,
        y: Math.round((p.y + offsetY) * 2) / 2
      };
    });
  }

  function desenharPlano() {
    var gMalha = byId('iso-malha');
    var gEixos = byId('iso-eixos');
    if (!gMalha || !gEixos) return;

    var xMin = toSvgX(-RANGE);
    var xMax = toSvgX(RANGE);
    var yTop = toSvgY(RANGE);
    var yBot = toSvgY(-RANGE);
    var gridStep = (RANGE <= 8) ? 1 : 2;
    var labelStep = (RANGE <= 6) ? 2 : (RANGE <= 10 ? 2 : 4);

    var mHtml = '';
    for (var i = -RANGE; i <= RANGE; i += gridStep) {
      var x = toSvgX(i);
      var y = toSvgY(i);
      mHtml += '<line x1="' + x.toFixed(1) + '" y1="' + yTop + '" x2="' + x.toFixed(1) + '" y2="' + yBot + '" stroke="' + (i === 0 ? '#cbd5e1' : '#f1f5f9') + '" stroke-width="1"></line>';
      mHtml += '<line x1="' + xMin + '" y1="' + y.toFixed(1) + '" x2="' + xMax + '" y2="' + y.toFixed(1) + '" stroke="' + (i === 0 ? '#cbd5e1' : '#f1f5f9') + '" stroke-width="1"></line>';
    }
    gMalha.innerHTML = mHtml;

    var eHtml = '';
    eHtml += '<line x1="' + (xMin - 6) + '" y1="' + CY + '" x2="' + (xMax + 10) + '" y2="' + CY + '" stroke="#0f172a" stroke-width="1.8"></line>';
    eHtml += '<polygon points="' + (xMax + 12) + ',' + CY + ' ' + (xMax + 4) + ',' + (CY - 4) + ' ' + (xMax + 4) + ',' + (CY + 4) + '" fill="#0f172a"></polygon>';
    eHtml += '<text x="' + (xMax + 14) + '" y="' + (CY + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">x</text>';

    eHtml += '<line x1="' + CX + '" y1="' + (yBot + 6) + '" x2="' + CX + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    eHtml += '<polygon points="' + CX + ',' + (yTop - 12) + ' ' + (CX - 4) + ',' + (yTop - 4) + ' ' + (CX + 4) + ',' + (yTop - 4) + '" fill="#0f172a"></polygon>';
    eHtml += '<text x="' + (CX + 8) + '" y="' + (yTop - 6) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">y</text>';

    for (var t = -RANGE; t <= RANGE; t += gridStep) {
      if (t === 0) continue;
      var tx = toSvgX(t);
      var ty = toSvgY(t);
      eHtml += '<line x1="' + tx.toFixed(1) + '" y1="' + (CY - 3) + '" x2="' + tx.toFixed(1) + '" y2="' + (CY + 3) + '" stroke="#334155" stroke-width="1.2"></line>';
      eHtml += '<line x1="' + (CX - 3) + '" y1="' + ty.toFixed(1) + '" x2="' + (CX + 3) + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      if (t % labelStep === 0) {
        var lbl = t < 0 ? ('−' + Math.abs(t)) : String(t);
        eHtml += '<text x="' + tx.toFixed(1) + '" y="' + (CY + 14) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + lbl + '</text>';
        eHtml += '<text x="' + (CX - 8) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + lbl + '</text>';
      }
    }
    eHtml += '<text x="' + (CX - 6) + '" y="' + (CY + 13) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">0</text>';

    gEixos.innerHTML = eHtml;
  }

  function atualizarLabIsometrias() {
    var paineis = {
      'translacao': 'ctrl-iso-translacao',
      'reflexao-y': 'ctrl-iso-refy',
      'reflexao-x': 'ctrl-iso-refx',
      'rotacao': 'ctrl-iso-rotacao',
      'deslizamento': 'ctrl-iso-deslizamento'
    };
    Object.keys(paineis).forEach(function (k) {
      var el = byId(paineis[k]);
      if (el) el.style.display = (modoAtual === k) ? 'block' : 'none';
    });

    var orig = obterOrig();
    var mostrarGuias = byId('chk-iso-guias') ? byId('chk-iso-guias').checked : true;

    var dx = parseFloat(byId('rng-iso-dx').value);
    var dy = parseFloat(byId('rng-iso-dy').value);
    var rx = parseFloat(byId('rng-iso-rx').value);
    var ry = parseFloat(byId('rng-iso-ry').value);
    var ang = parseInt(byId('rng-iso-ang').value, 10);
    var ox = parseFloat(byId('rng-iso-ox').value);
    var oy = parseFloat(byId('rng-iso-oy').value);

    byId('val-iso-dx').textContent = (dx > 0 ? '+' : '') + fmtCoord(dx);
    byId('val-iso-dy').textContent = (dy > 0 ? '+' : '') + fmtCoord(dy);
    byId('val-iso-rx').textContent = (rx === 0) ? 'x = 0 (Eixo y)' : ('x = ' + fmtCoord(rx));
    byId('val-iso-ry').textContent = (ry === 0) ? 'y = 0 (Eixo x)' : ('y = ' + fmtCoord(ry));
    byId('val-iso-ang').textContent = ang + '° ' + (sentidoRot > 0 ? '(anti-horário)' : '(horário)');
    byId('val-iso-ox').textContent = fmtCoord(ox);
    byId('val-iso-oy').textContent = fmtCoord(oy);

    var img = [];
    var interm = [];
    var regra = '';
    var auxHtml = '';

    if (modoAtual === 'translacao') {
      regra = 'Translação: (x, y) → (x ' + (dx >= 0 ? '+ ' + fmtCoord(dx) : '− ' + fmtCoord(Math.abs(dx))) + ', y ' + (dy >= 0 ? '+ ' + fmtCoord(dy) : '− ' + fmtCoord(Math.abs(dy))) + ')';
      img = orig.map(function (p) {
        return { nome: p.nome + "'", x: p.x + dx, y: p.y + dy };
      });
    } else if (modoAtual === 'reflexao-y') {
      regra = (rx === 0)
        ? 'Reflexão no eixo y (x = 0): (x, y) → (−x, y)'
        : ('Reflexão na reta vertical x = ' + fmtCoord(rx) + ': (x, y) → (' + fmtCoord(2 * rx) + ' − x, y)');
      img = orig.map(function (p) {
        return { nome: p.nome + "'", x: 2 * rx - p.x, y: p.y };
      });
    } else if (modoAtual === 'reflexao-x') {
      regra = (ry === 0)
        ? 'Reflexão no eixo x (y = 0): (x, y) → (x, −y)'
        : ('Reflexão na reta horizontal y = ' + fmtCoord(ry) + ': (x, y) → (x, ' + fmtCoord(2 * ry) + ' − y)');
      img = orig.map(function (p) {
        return { nome: p.nome + "'", x: p.x, y: 2 * ry - p.y };
      });
    } else if (modoAtual === 'deslizamento') {
      var dDesl = parseFloat(byId('rng-iso-desl').value);
      byId('val-iso-desl').textContent = (dDesl > 0 ? '+' : '') + fmtCoord(dDesl);
      regra = 'Reflexão c/ deslizamento (eixo x): (x, y) → (x ' + (dDesl >= 0 ? '+ ' + fmtCoord(dDesl) : '− ' + fmtCoord(Math.abs(dDesl))) + ', −y)';
      interm = orig.map(function (p) { return { x: p.x + dDesl, y: p.y }; });
      img = interm.map(function (p, idx) { return { nome: orig[idx].nome + "'", x: p.x, y: -p.y }; });
    } else {
      var angAssinado = sentidoRot * ang;
      var nomeSent = sentidoRot > 0 ? 'anti-horária' : 'horária';
      regra = 'Rotação de ' + ang + '° (' + nomeSent + ') em torno de O(' + fmtCoord(ox) + '; ' + fmtCoord(oy) + ')';
      var rad = (angAssinado * Math.PI) / 180;
      var c = Math.cos(rad);
      var s = Math.sin(rad);
      img = orig.map(function (p) {
        var vx = p.x - ox;
        var vy = p.y - oy;
        return {
          nome: p.nome + "'",
          x: ox + vx * c - vy * s,
          y: oy + vx * s + vy * c
        };
      });
    }

    // Escala isotrópica adaptativa para nunca cortar a imagem fora do viewBox
    var maxAbs = 6;
    orig.concat(img, interm).forEach(function (p) {
      maxAbs = Math.max(maxAbs, Math.abs(p.x), Math.abs(p.y));
    });
    if (modoAtual === 'rotacao') maxAbs = Math.max(maxAbs, Math.abs(ox), Math.abs(oy));
    if (modoAtual === 'reflexao-y') maxAbs = Math.max(maxAbs, Math.abs(rx));
    if (modoAtual === 'reflexao-x') maxAbs = Math.max(maxAbs, Math.abs(ry));
    var novoRange = (maxAbs <= 6) ? 6 : Math.ceil((maxAbs + 0.5) / 2) * 2;
    if (novoRange !== RANGE) {
      RANGE = novoRange;
      STEP = HALF_SPAN / RANGE;
      desenharPlano();
    }

    if (modoAtual === 'translacao') {
      if (mostrarGuias) {
        for (var i = 0; i < orig.length; i++) {
          auxHtml += '<line x1="' + toSvgX(orig[i].x).toFixed(1) + '" y1="' + toSvgY(orig[i].y).toFixed(1) + '" x2="' + toSvgX(img[i].x).toFixed(1) + '" y2="' + toSvgY(img[i].y).toFixed(1) + '" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.85"></line>';
        }
      }
    } else if (modoAtual === 'reflexao-y') {
      var sxR = toSvgX(rx);
      auxHtml += '<line x1="' + sxR.toFixed(1) + '" y1="' + toSvgY(RANGE) + '" x2="' + sxR.toFixed(1) + '" y2="' + toSvgY(-RANGE) + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"></line>';
      auxHtml += '<text x="' + (sxR + 6).toFixed(1) + '" y="' + (toSvgY(RANGE) + 16).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">r (x=' + fmtCoord(rx) + ')</text>';
      if (mostrarGuias) {
        for (var j = 0; j < orig.length; j++) {
          auxHtml += '<line x1="' + toSvgX(orig[j].x).toFixed(1) + '" y1="' + toSvgY(orig[j].y).toFixed(1) + '" x2="' + toSvgX(img[j].x).toFixed(1) + '" y2="' + toSvgY(img[j].y).toFixed(1) + '" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"></line>';
          auxHtml += '<circle cx="' + sxR.toFixed(1) + '" cy="' + toSvgY(orig[j].y).toFixed(1) + '" r="2.6" fill="#dc2626"></circle>';
        }
      }
    } else if (modoAtual === 'reflexao-x') {
      var syR = toSvgY(ry);
      auxHtml += '<line x1="' + toSvgX(-RANGE) + '" y1="' + syR.toFixed(1) + '" x2="' + toSvgX(RANGE) + '" y2="' + syR.toFixed(1) + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"></line>';
      auxHtml += '<text x="' + (toSvgX(-RANGE) + 8).toFixed(1) + '" y="' + (syR - 6).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">r (y=' + fmtCoord(ry) + ')</text>';
      if (mostrarGuias) {
        for (var m = 0; m < orig.length; m++) {
          auxHtml += '<line x1="' + toSvgX(orig[m].x).toFixed(1) + '" y1="' + toSvgY(orig[m].y).toFixed(1) + '" x2="' + toSvgX(img[m].x).toFixed(1) + '" y2="' + toSvgY(img[m].y).toFixed(1) + '" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"></line>';
          auxHtml += '<circle cx="' + toSvgX(orig[m].x).toFixed(1) + '" cy="' + syR.toFixed(1) + '" r="2.6" fill="#dc2626"></circle>';
        }
      }
    } else if (modoAtual === 'deslizamento') {
      auxHtml += '<line x1="' + toSvgX(-RANGE) + '" y1="' + CY + '" x2="' + toSvgX(RANGE) + '" y2="' + CY + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"></line>';
      if (mostrarGuias) {
        var ptsInt = interm.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' ');
        auxHtml += '<polygon points="' + ptsInt + '" fill="rgba(22, 163, 74, 0.08)" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4 3"></polygon>';
        auxHtml += '<line x1="' + toSvgX(orig[0].x).toFixed(1) + '" y1="' + toSvgY(orig[0].y).toFixed(1) + '" x2="' + toSvgX(interm[0].x).toFixed(1) + '" y2="' + toSvgY(interm[0].y).toFixed(1) + '" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4 3"></line>';
        auxHtml += '<line x1="' + toSvgX(interm[0].x).toFixed(1) + '" y1="' + toSvgY(interm[0].y).toFixed(1) + '" x2="' + toSvgX(img[0].x).toFixed(1) + '" y2="' + toSvgY(img[0].y).toFixed(1) + '" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"></line>';
      }
    } else {
      var sxO = toSvgX(ox);
      var syO = toSvgY(oy);
      if (mostrarGuias) {
        var sxA = toSvgX(orig[0].x);
        var syA = toSvgY(orig[0].y);
        var sxAp = toSvgX(img[0].x);
        var syAp = toSvgY(img[0].y);
        var raioPx = Math.hypot(sxA - sxO, syA - syO);
        auxHtml += '<line x1="' + sxO.toFixed(1) + '" y1="' + syO.toFixed(1) + '" x2="' + sxA.toFixed(1) + '" y2="' + syA.toFixed(1) + '" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"></line>';
        auxHtml += '<line x1="' + sxO.toFixed(1) + '" y1="' + syO.toFixed(1) + '" x2="' + sxAp.toFixed(1) + '" y2="' + syAp.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"></line>';
        if (raioPx > 4 && ang > 0 && ang < 360) {
          var largeArc = ang > 180 ? 1 : 0;
          var sweep = sentidoRot > 0 ? 0 : 1;
          auxHtml += '<path d="M ' + sxA.toFixed(1) + ' ' + syA.toFixed(1) + ' A ' + raioPx.toFixed(1) + ' ' + raioPx.toFixed(1) + ' 0 ' + largeArc + ' ' + sweep + ' ' + sxAp.toFixed(1) + ' ' + syAp.toFixed(1) + '" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="3 3"></path>';
        }
      }
      auxHtml += '<circle cx="' + sxO.toFixed(1) + '" cy="' + syO.toFixed(1) + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6"></circle>';
      auxHtml += '<text x="' + (sxO + 7).toFixed(1) + '" y="' + (syO + 13).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">O</text>';
    }

    byId('iso-aux').innerHTML = auxHtml;

    byId('iso-poly-orig').setAttribute('points', orig.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' '));
    byId('iso-poly-img').setAttribute('points', img.map(function (p) { return toSvgX(p.x).toFixed(1) + ',' + toSvgY(p.y).toFixed(1); }).join(' '));

    var lblHtml = '';
    orig.forEach(function (p) {
      var sx = toSvgX(p.x);
      var sy = toSvgY(p.y);
      lblHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="3.6" fill="#2563eb"></circle>';
      lblHtml += '<text x="' + (sx + 6).toFixed(1) + '" y="' + (sy - 6).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.8" font-weight="800" fill="#1d4ed8">' + p.nome + '</text>';
    });
    img.forEach(function (p) {
      var sx = toSvgX(p.x);
      var sy = toSvgY(p.y);
      lblHtml += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="3.6" fill="#7c3aed"></circle>';
      lblHtml += '<text x="' + (sx + 6).toFixed(1) + '" y="' + (sy - 6).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.8" font-weight="800" fill="#6d28d9">' + p.nome + '</text>';
    });
    byId('iso-labels').innerHTML = lblHtml;

    byId('iso-regra').textContent = regra;
    var coordsHtml = '';
    for (var k = 0; k < orig.length; k++) {
      coordsHtml += '<strong>' + orig[k].nome + '</strong>(' + fmtCoord(orig[k].x) + '; ' + fmtCoord(orig[k].y) + ') → <strong style="color:var(--purple);">' + img[k].nome + '</strong>(' + fmtCoord(img[k].x) + '; ' + fmtCoord(img[k].y) + ')' + (k < orig.length - 1 ? '<br/>' : '');
    }
    byId('iso-coords').innerHTML = coordsHtml;

    var dAB = Math.hypot(img[1].x - img[0].x, img[1].y - img[0].y);
    var dBC = Math.hypot(img[2].x - img[1].x, img[2].y - img[1].y);
    if (img.length >= 4) {
      var dCD = Math.hypot(img[3].x - img[2].x, img[3].y - img[2].y);
      var dDA = Math.hypot(img[0].x - img[3].x, img[0].y - img[3].y);
      byId('iso-congruencia').textContent = 'Congruência preservada: A\'B\' = ' + fmtCoord(dAB) + ' • B\'C\' = ' + fmtCoord(dBC) + ' • C\'D\' = ' + fmtCoord(dCD) + ' • D\'A\' = ' + fmtCoord(dDA) + ' u (razão = 1).';
    } else {
      byId('iso-congruencia').textContent = 'Congruência preservada: A\'B\' = AB = ' + fmtCoord(dAB) + ' u • B\'C\' = BC = ' + fmtCoord(dBC) + ' u (razão = 1).';
    }
  }

  function configurarArraste() {
    var svg = byId('svg-isometrias');
    var poly = byId('iso-poly-orig');
    if (!svg || !poly) return;

    var arrastando = false;
    var startMathX = 0;
    var startMathY = 0;
    var baseOffX = 0;
    var baseOffY = 0;

    function clientParaSvg(ev) {
      var rect = svg.getBoundingClientRect();
      var cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      var cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
      return {
        x: ((cx - rect.left) / rect.width) * 440,
        y: ((cy - rect.top) / rect.height) * 400
      };
    }

    function iniciar(ev) {
      ev.preventDefault();
      var pt = clientParaSvg(ev);
      arrastando = true;
      startMathX = fromSvgX(pt.x);
      startMathY = fromSvgY(pt.y);
      baseOffX = offsetX;
      baseOffY = offsetY;
      poly.style.cursor = 'grabbing';
    }

    function mover(ev) {
      if (!arrastando) return;
      ev.preventDefault();
      var pt = clientParaSvg(ev);
      var dx = fromSvgX(pt.x) - startMathX;
      var dy = fromSvgY(pt.y) - startMathY;
      offsetX = Math.max(-5, Math.min(2, Math.round((baseOffX + dx) * 2) / 2));
      offsetY = Math.max(-5, Math.min(2, Math.round((baseOffY + dy) * 2) / 2));
      atualizarLabIsometrias();
    }

    function finalizar() {
      if (!arrastando) return;
      arrastando = false;
      poly.style.cursor = 'grab';
    }

    poly.addEventListener('mousedown', iniciar);
    window.addEventListener('mousemove', mover);
    window.addEventListener('mouseup', finalizar);

    poly.addEventListener('touchstart', iniciar, { passive: false });
    window.addEventListener('touchmove', mover, { passive: false });
    window.addEventListener('touchend', finalizar);
  }

  function iniciarLabIsometrias() {
    if (!byId('svg-isometrias')) return;
    desenharPlano();
    configurarArraste();

    document.querySelectorAll('.btn-iso-lab-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-labmodo');
        document.querySelectorAll('.btn-iso-lab-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-iso-explorar');
        var pDes = byId('painel-iso-desafio');
        if (pExp) pExp.style.display = (m === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? 'block' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'iso-desafio-box',
            top5ContainerId: 'iso-top5-box',
            idAtividade: 'lab-mod-40-41-isometrias',
            titulo: 'Desafio: Isometrias no Plano Cartesiano',
            tituloTop5: 'Desafio de Isometrias (Mód. 40–41)',
            banco: BANCO_ISOMETRIAS,
            tema: 'claro'
          });
        }
      });
    });

    document.querySelectorAll('.btn-iso-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-iso-modo').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizarLabIsometrias();
      });
    });

    document.querySelectorAll('.btn-iso-fig').forEach(function (btn) {
      btn.addEventListener('click', function () {
        figAtual = btn.getAttribute('data-fig');
        offsetX = 0;
        offsetY = 0;
        document.querySelectorAll('.btn-iso-fig').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizarLabIsometrias();
      });
    });

    byId('btn-iso-reset').addEventListener('click', function () {
      offsetX = 0;
      offsetY = 0;
      atualizarLabIsometrias();
    });

    function sincronizarPresetsIso() {
      var rxVal = byId('rng-iso-rx').value;
      var ryVal = byId('rng-iso-ry').value;
      var angVal = byId('rng-iso-ang').value;
      document.querySelectorAll('.btn-iso-rx').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-v') === rxVal); });
      document.querySelectorAll('.btn-iso-ry').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-v') === ryVal); });
      document.querySelectorAll('.btn-iso-ang').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-ang') === angVal); });
    }

    ['rng-iso-dx', 'rng-iso-dy', 'rng-iso-rx', 'rng-iso-ry', 'rng-iso-ang', 'rng-iso-ox', 'rng-iso-oy', 'rng-iso-desl'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', function () {
        sincronizarPresetsIso();
        atualizarLabIsometrias();
      });
    });

    document.querySelectorAll('.btn-iso-rx').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-iso-rx').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('rng-iso-rx').value = btn.getAttribute('data-v');
        atualizarLabIsometrias();
      });
    });

    document.querySelectorAll('.btn-iso-ry').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-iso-ry').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('rng-iso-ry').value = btn.getAttribute('data-v');
        atualizarLabIsometrias();
      });
    });

    document.querySelectorAll('.btn-iso-ang').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-iso-ang').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('rng-iso-ang').value = btn.getAttribute('data-ang');
        atualizarLabIsometrias();
      });
    });

    document.querySelectorAll('.btn-iso-sent').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sentidoRot = parseInt(btn.getAttribute('data-sent'), 10);
        document.querySelectorAll('.btn-iso-sent').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizarLabIsometrias();
      });
    });

    byId('btn-iso-origem').addEventListener('click', function () {
      byId('rng-iso-ox').value = '0';
      byId('rng-iso-oy').value = '0';
      atualizarLabIsometrias();
    });

    byId('chk-iso-guias').addEventListener('change', atualizarLabIsometrias);

    atualizarLabIsometrias();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabIsometrias);

  window.CMAT_LAB_ISOMETRIAS = {
    BANCO_ISOMETRIAS: BANCO_ISOMETRIAS
  };
})();
