/* =========================================================================
   CMAT — Fase 2 (Lote 2C): Demonstrações Animadas dos Livros 3 e 4
   Chaves registradas em window.CMAT_DEMO:
     1. tfs-paralela-deslizante       (mod-49-50)
     2. paralelas-transversal-angulos (mod-54)
     3. racionalizacao-conjugado      (mod-59)
     4. cubo-soma-3d                  (mod-60-61)
     5. quadrado-tres-termos          (mod-62)
     6. diferenca-cubos-3d            (mod-71-72)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  // Helper isométrico 3D (x: direita-baixo, y: esquerda-baixo, z: cima)
  function criarIso(ox, oy, esc) {
    var c30 = Math.cos(Math.PI / 6), s30 = 0.5;
    function p(x, y, z) {
      return [ox + (x - y) * c30 * esc, oy + (x + y) * s30 * esc - z * esc];
    }
    function desenharBox(g, h, bx, label) {
      var x0 = bx.x0, y0 = bx.y0, z0 = bx.z0;
      var x1 = bx.x1, y1 = bx.y1, z1 = bx.z1;
      // Face esquerda-frontal (y = y1)
      g.appendChild(h.el('polygon', {
        points: h.polyPts([p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)]),
        fill: bx.dark, stroke: bx.stroke, 'stroke-width': 1.2, opacity: bx.alpha === undefined ? 1 : bx.alpha
      }));
      // Face direita-frontal (x = x1)
      g.appendChild(h.el('polygon', {
        points: h.polyPts([p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), p(x1, y0, z1)]),
        fill: bx.mid, stroke: bx.stroke, 'stroke-width': 1.2, opacity: bx.alpha === undefined ? 1 : bx.alpha
      }));
      // Face superior (z = z1)
      g.appendChild(h.el('polygon', {
        points: h.polyPts([p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1)]),
        fill: bx.top, stroke: bx.stroke, 'stroke-width': 1.2, opacity: bx.alpha === undefined ? 1 : bx.alpha
      }));
      if (label) {
        var cp = p((x0 + x1) / 2, (y0 + y1) / 2, z1);
        h.txt(g, cp[0], cp[1] + 3, label, { fill: bx.txtColor || '#0f172a', size: bx.txtSize || 9.5, weight: 800, opacity: bx.alpha === undefined ? 1 : bx.alpha });
      }
    }
    function pintarCaixas(g, h, lista) {
      lista.sort(function (a, b) {
        var da = (a.x0 + a.x1) / 2 + (a.y0 + a.y1) / 2 + (a.z0 + a.z1) / 2;
        var db = (b.x0 + b.x1) / 2 + (b.y0 + b.y1) / 2 + (b.z0 + b.z1) / 2;
        return da - db;
      });
      lista.forEach(function (bx) { desenharBox(g, h, bx, bx.label); });
    }
    return { p: p, pintarCaixas: pintarCaixas };
  }

  /* 1. TFS — Reta paralela deslizando dentro do triângulo */
  D.register('tfs-paralela-deslizante', {
    kicker: 'Demonstração Animada • Teorema Fundamental da Semelhança',
    titulo: 'Reta Paralela Deslizando em △ABC',
    subtitulo: 'Qualquer reta DE ∥ BC mantém os ângulos correspondentes iguais e gera um triângulo △ADE semelhante ao original.',
    duracaoMs: 5000,
    etapas: function () {
      return [
        { t: 0, titulo: 'Reta próxima ao vértice A (k = 0,25)', texto: 'O triângulo menor △ADE é uma redução exata de △ABC com fator k = 0,25.', formula: 'AD/AB = AE/AC = DE/BC = 0,25' },
        { t: 0.5, titulo: 'Ângulos correspondentes invariantes', texto: 'Como DE ∥ BC, os ângulos D̂ = B̂ e Ê = Ĉ nunca mudam enquanto a reta desliza.', formula: 'Critério AA ⇒ △ADE ~ △ABC' },
        { t: 1, titulo: 'Aproximando-se da base (k = 0,85)', texto: 'Todas as 3 razões entre lados homólogos permanecem rigorosamente iguais a k!', formula: 'AD/AB = AE/AC = DE/BC = 0,85' }
      ];
    },
    render: function (t, s, g, h) {
      var k = h.lerp(0.25, 0.85, h.easeInOut(t));
      var A = [200, 42], B = [72, 248], C = [384, 248];
      var Dpt = [h.lerp(A[0], B[0], k), h.lerp(A[1], B[1], k)];
      var Ept = [h.lerp(A[0], C[0], k), h.lerp(A[1], C[1], k)];

      g.appendChild(h.el('polygon', { points: h.polyPts([A, B, C]), fill: 'rgba(37,99,235,0.10)', stroke: '#2563eb', 'stroke-width': 2.2 }));
      g.appendChild(h.el('polygon', { points: h.polyPts([A, Dpt, Ept]), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 2.2 }));
      g.appendChild(h.el('line', { x1: Dpt[0] - 28, y1: Dpt[1], x2: Ept[0] + 28, y2: Ept[1], stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));

      // Arcos de ângulos correspondentes
      g.appendChild(h.el('circle', { cx: Dpt[0], cy: Dpt[1], r: 4.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.5 }));
      g.appendChild(h.el('circle', { cx: Ept[0], cy: Ept[1], r: 4.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.5 }));
      h.txt(g, A[0], A[1] - 11, 'A', { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, B[0] - 12, B[1] + 10, 'B', { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, C[0] + 12, C[1] + 10, 'C', { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, Dpt[0] - 16, Dpt[1] - 8, 'D', { fill: '#6d28d9', size: 11, weight: 800 });
      h.txt(g, Ept[0] + 16, Ept[1] - 8, 'E', { fill: '#6d28d9', size: 11, weight: 800 });

      h.txt(g, 230, 286, 'AD/AB = AE/AC = DE/BC = ' + h.fmt(k, 2) + '   (DE ∥ BC)', { fill: '#15803d', size: 12, weight: 800 });
    }
  });

  /* 2. PARALELAS CORTADAS POR TRANSVERSAL + REGRA DOS BICOS */
  D.register('paralelas-transversal-angulos', {
    kicker: 'Demonstração Animada • Paralelas & Ângulos',
    titulo: 'Translação de Cruzamentos & Regra dos Bicos',
    subtitulo: 'Prove visualmente por que correspondentes são iguais e por que a soma dos ângulos à esquerda iguala a da direita.',
    duracaoMs: 4800,
    controles: [
      {
        tipo: 'opcoes', id: 'sub', label: 'Escolha a demonstração', value: 'transl',
        opcoes: [
          { valor: 'transl', rotulo: '1. Translação (r ∥ s)' },
          { valor: 'bicos', rotulo: '2. Regra dos Bicos' }
        ]
      }
    ],
    etapas: function (s) {
      if (s.sub === 'bicos') {
        return [
          { t: 0, titulo: 'Zigue-zague entre r ∥ s', texto: 'Temos dois ângulos agudos abrindo para a direita (35° e 40°) e um vértice interno abrindo para a esquerda (θ).', formula: 'Queremos determinar θ' },
          { t: 0.5, titulo: 'Traçamos uma paralela auxiliar por P', texto: 'A paralela t divide θ em duas partes: uma alterna interna com 35° e outra com 40°!', formula: 'θ = 35° + 40°' },
          { t: 1, titulo: 'Regra dos Bicos comprovada!', texto: 'A soma dos ângulos abertos para a esquerda é igual à soma dos abertos para a direita.', formula: '∑ esquerda = ∑ direita ⇒ θ = 75°' }
        ];
      }
      return [
        { t: 0, titulo: 'Retas paralelas r ∥ s cortadas por t', texto: 'O cruzamento superior forma 4 ângulos: α = 60° (agudo) e β = 120° (obtuso).', formula: 'α + β = 180° (suplementares)' },
        { t: 0.5, titulo: 'Deslizando o cruzamento ao longo de t', texto: 'A translação mantém a inclinação das retas — todos os ângulos preservam a mesma abertura.', formula: 'Ângulos correspondentes coincidem!' },
        { t: 1, titulo: 'Sobreposição perfeita!', texto: 'Os 4 ângulos de cima são exatamente congruentes aos 4 de baixo.', formula: 'Agudos = 60° • Obtusos = 120°' }
      ];
    },
    render: function (t, s, g, h) {
      if (s.sub === 'bicos') {
        var yR = 66, yS = 242, yP = 152;
        var pAux = h.subT(t, 0.25, 0.65);
        g.appendChild(h.el('line', { x1: 42, y1: yR, x2: 418, y2: yR, stroke: '#2563eb', 'stroke-width': 2.5 }));
        g.appendChild(h.el('line', { x1: 42, y1: yS, x2: 418, y2: yS, stroke: '#2563eb', 'stroke-width': 2.5 }));
        h.txt(g, 52, yR - 8, 'r', { fill: '#1d4ed8', size: 11, weight: 800, anchor: 'start' });
        h.txt(g, 52, yS + 16, 's', { fill: '#1d4ed8', size: 11, weight: 800, anchor: 'start' });

        if (pAux > 0.02) {
          g.appendChild(h.el('line', {
            x1: 42, y1: yP, x2: h.lerp(42, 418, h.easeInOut(pAux)), y2: yP,
            stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '5 4'
          }));
          h.txt(g, 52, yP - 8, 't (paralela auxiliar)', { fill: '#dc2626', size: 9.8, weight: 800, anchor: 'start', opacity: pAux });
        }
        var A = [150, yR], P = [278, yP], B = [165, yS];
        g.appendChild(h.el('polyline', { points: h.polyPts([A, P, B]), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.8 }));
        g.appendChild(h.el('circle', { cx: P[0], cy: P[1], r: 4.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.5 }));
        h.txt(g, 195, yR + 18, '35°', { fill: '#1d4ed8', size: 11, weight: 800 });
        h.txt(g, 205, yS - 10, '40°', { fill: '#16a34a', size: 11, weight: 800 });
        if (pAux > 0.6) {
          h.txt(g, 240, yP - 10, '35°', { fill: '#1d4ed8', size: 10.5, weight: 800 });
          h.txt(g, 240, yP + 18, '40°', { fill: '#16a34a', size: 10.5, weight: 800 });
        }
        h.txt(g, 230, 290, t > 0.8 ? 'θ = 35° + 40° = 75° (alternos internos!)' : 'θ = parte superior + parte inferior', { fill: '#6d28d9', size: 12, weight: 800 });
        return;
      }

      // Translação de cruzamentos
      var y1 = 96, y2 = 208;
      var dy = h.easeInOut(t) * (y2 - y1);
      var dx = dy * 0.577; // inclinação de 60° (dx/dy = cot 60°)
      g.appendChild(h.el('line', { x1: 48, y1: y1, x2: 412, y2: y1, stroke: '#2563eb', 'stroke-width': 2.5 }));
      g.appendChild(h.el('line', { x1: 48, y1: y2, x2: 412, y2: y2, stroke: '#2563eb', 'stroke-width': 2.5 }));
      g.appendChild(h.el('line', { x1: 145, y1: 36, x2: 315, y2: 274, stroke: '#334155', 'stroke-width': 2.2 }));

      // Cruzamento inferior fixo
      var bx = 268, by = y2;
      g.appendChild(h.el('path', { d: h.wedgePath(bx, by, 28, 0, 120), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 1.5 }));
      h.txt(g, bx + 38, by - 14, '60°', { fill: '#15803d', size: 10.5, weight: 800 });

      // Cruzamento superior móvel
      var ax = 188 + dx * 0.99, ay = y1 + dy;
      g.appendChild(h.el('line', { x1: ax - 60, y1: ay, x2: ax + 60, y2: ay, stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '4 3', opacity: t > 0.02 ? 1 : 0 }));
      g.appendChild(h.el('path', { d: h.wedgePath(ax, ay, 26, 0, 120), fill: 'rgba(22,163,74,0.28)', stroke: '#16a34a', 'stroke-width': 1.8 }));
      g.appendChild(h.el('circle', { cx: ax, cy: ay, r: 4, fill: '#dc2626' }));
      h.txt(g, 230, 290, t > 0.92 ? 'Sobreposição exata! Correspondentes são congruentes.' : 'Arrastando o vértice de r até coincidir com s...', { fill: '#15803d', size: 11.8, weight: 800 });
    }
  });

  /* 3. RACIONALIZAÇÃO COM CONJUGADO */
  D.register('racionalizacao-conjugado', {
    kicker: 'Demonstração Animada • Fator Conjugado',
    titulo: 'Cancelando Radicais no Denominador',
    subtitulo: 'Veja como multiplicar por (√5 + √2)/(√5 + √2) faz os termos cruzados se anularem por diferença de quadrados.',
    duracaoMs: 5200,
    etapas: function () {
      return [
        { t: 0, titulo: 'Fração com diferença de raízes', texto: 'Queremos eliminar as raízes irracionais do denominador sem alterar o valor da fração.', formula: '6 / (√5 − √2)' },
        { t: 0.34, titulo: 'Multiplicamos pelo conjugado (fração = 1)', texto: 'O conjugado de (√5 − √2) é (√5 + √2). Como numerador = denominador, a fração vale 1!', formula: '6/(√5 − √2) · (√5 + √2)/(√5 + √2)' },
        { t: 0.68, titulo: 'Cancelamento dos termos cruzados!', texto: 'Ao expandir o denominador: (√5)² + √10 − √10 − (√2)² = 5 − 2 = 3.', formula: '+√10 − √10 = 0  ⇒  5 − 2 = 3' },
        { t: 1, titulo: 'Simplificação final', texto: 'Dividimos 6 por 3 e obtemos o denominador racionalizado igual a 1!', formula: '6(√5 + √2) / 3 = 2(√5 + √2) ≈ 7,30' }
      ];
    },
    render: function (t, s, g, h) {
      var step = t < 0.28 ? 0 : (t < 0.60 ? 1 : (t < 0.88 ? 2 : 3));
      function cardEq(y, title, eq, border, bg, op) {
        g.appendChild(h.el('rect', { x: 42, y: y, width: 376, height: 52, rx: 10, fill: bg, stroke: border, 'stroke-width': 1.8, opacity: op }));
        h.txt(g, 58, y + 19, title, { fill: border, size: 9.5, weight: 800, anchor: 'start', opacity: op });
        h.txt(g, 230, y + 38, eq, { fill: '#0f172a', size: 13, weight: 800, opacity: op });
      }
      cardEq(26, 'PASSO 1 — ORIGINAL', '6  /  (√5 − √2)', '#2563eb', '#eff6ff', 1);
      if (step >= 1) cardEq(92, 'PASSO 2 — × CONJUGADO (= 1)', '6 · (√5 + √2)  /  (√5 − √2)(√5 + √2)', '#7c3aed', '#f5f3ff', h.subT(t, 0.26, 0.42));
      if (step >= 2) cardEq(158, 'PASSO 3 — EXPANSÃO E CANCELAMENTO', '6(√5 + √2)  /  (5 + √10 − √10 − 2)  =  6(√5 + √2) / 3', '#dc2626', '#fef2f2', h.subT(t, 0.58, 0.72));
      if (step >= 3) cardEq(224, 'PASSO 4 — RESULTADO RACIONALIZADO', '2 · (√5 + √2)  ≈  7,3006', '#16a34a', '#f0fdf4', h.subT(t, 0.86, 1.0));
      if (step < 3) h.txt(g, 230, 292, 'Valor decimal invariante em todas as etapas ≈ 7,3006', { fill: '#64748b', size: 10.5, weight: 700 });
    }
  });

  /* 4. CUBO DA SOMA 3D EXPLODIDO — (a + b)³ */
  D.register('cubo-soma-3d', {
    kicker: 'Demonstração Animada 3D • Cubo da Soma',
    titulo: 'Visão Explodida 3D de (a + b)³',
    subtitulo: 'O cubo de aresta (a + b) se separa nas exatas 8 peças: 1a³ + 3a²b + 3ab² + 1b³.',
    duracaoMs: 5600,
    controles: [
      { id: 'a', label: 'Aresta <strong>a</strong>', min: 3, max: 5, step: 1, value: 3, unit: ' u', cor: 'blue' },
      { id: 'b', label: 'Aresta <strong>b</strong>', min: 1, max: 2, step: 1, value: 1, unit: ' u', cor: 'purple' }
    ],
    etapas: function (s) {
      var a = s.a, b = s.b, S = a + b;
      return [
        { t: 0, titulo: 'Cubo compacto de aresta (a + b)', texto: 'O volume total é (' + a + ' + ' + b + ')³ = ' + (S * S * S) + ' u³.', formula: '(a + b)³ = ' + (S * S * S) },
        { t: 0.45, titulo: 'Separando as 8 peças em 3D', texto: 'Cada corte perpendicular às 3 dimensões divide o cubo em 2 × 2 × 2 = 8 blocos.', formula: '1a³ + 3a²b + 3ab² + 1b³' },
        { t: 1, titulo: 'Soma exata das 8 peças!', texto: '1·' + (a * a * a) + ' + 3·' + (a * a * b) + ' + 3·' + (a * b * b) + ' + 1·' + (b * b * b) + ' = ' + (S * S * S) + ' u³.', formula: '(a + b)³ = a³ + 3a²b + 3ab² + b³' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1 × a³</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 3 × a²b</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> 3 × ab²</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#d97706;"></span> 1 × b³</span>';
    },
    render: function (t, s, g, h) {
      var a = s.a, b = s.b, S = a + b;
      var ex = h.easeInOut(h.subT(t, 0.12, 0.92)) * 1.15;
      var esc = 122 / (S + 1.15);
      var iso = criarIso(230, 178 + (S * esc * 0.18), esc);

      var xs = [[0, a, 0], [a, S, ex]];
      var ys = [[0, a, 0], [a, S, ex]];
      var zs = [[0, a, 0], [a, S, ex]];
      var cores = {
        3: { top: '#93c5fd', mid: '#60a5fa', dark: '#3b82f6', stroke: '#1d4ed8', lbl: 'a³' },
        2: { top: '#ddd6fe', mid: '#c4b5fd', dark: '#a78bfa', stroke: '#6d28d9', lbl: 'a²b' },
        1: { top: '#bbf7d0', mid: '#86efac', dark: '#4ade80', stroke: '#15803d', lbl: 'ab²' },
        0: { top: '#fde68a', mid: '#fcd34d', dark: '#f59e0b', stroke: '#b45309', lbl: 'b³' }
      };

      var boxes = [];
      for (var ix = 0; ix < 2; ix++) {
        for (var iy = 0; iy < 2; iy++) {
          for (var iz = 0; iz < 2; iz++) {
            var countA = (ix === 0 ? 1 : 0) + (iy === 0 ? 1 : 0) + (iz === 0 ? 1 : 0);
            var c = cores[countA];
            boxes.push({
              x0: xs[ix][0] + xs[ix][2], x1: xs[ix][1] + xs[ix][2],
              y0: ys[iy][0] + ys[iy][2], y1: ys[iy][1] + ys[iy][2],
              z0: zs[iz][0] + zs[iz][2], z1: zs[iz][1] + zs[iz][2],
              top: c.top, mid: c.mid, dark: c.dark, stroke: c.stroke,
              label: ex > 0.35 ? c.lbl : '', txtSize: 9.2
            });
          }
        }
      }
      iso.pintarCaixas(g, h, boxes);
      h.txt(g, 230, 290, '(' + a + ' + ' + b + ')³ = ' + (a * a * a) + ' + 3(' + (a * a * b) + ') + 3(' + (a * b * b) + ') + ' + (b * b * b) + ' = ' + (S * S * S), { fill: '#0f172a', size: 11.4, weight: 800 });
    }
  });

  /* 5. QUADRADO DA SOMA DE TRÊS TERMOS — (a + b + c)² */
  D.register('quadrado-tres-termos', {
    kicker: 'Demonstração Animada • 9 Regiões',
    titulo: 'Decomposição de (a + b + c)²',
    subtitulo: 'A diagonal forma os 3 quadrados (a², b², c²) e as peças fora da diagonal formam os 3 pares (2ab, 2ac, 2bc).',
    duracaoMs: 4800,
    etapas: function () {
      return [
        { t: 0, titulo: 'Quadrado único de lado (a + b + c)', texto: 'Cada lado é dividido em três partes: a = 4, b = 2 e c = 1 (lado total = 7).', formula: '(4 + 2 + 1)² = 49' },
        { t: 0.45, titulo: '3 quadrados na diagonal principal', texto: 'As regiões azuis na diagonal valem a², b² e c².', formula: 'a² + b² + c² = 16 + 4 + 1 = 21' },
        { t: 1, titulo: '3 pares simétricos fora da diagonal', texto: 'Os blocos se espelham na diagonal formando 2ab + 2ac + 2bc.', formula: '(a + b + c)² = a² + b² + c² + 2ab + 2ac + 2bc' }
      ];
    },
    render: function (t, s, g, h) {
      var dims = [4, 2, 1], nomes = ['a', 'b', 'c'];
      var S = 7, esc = 28;
      var gap = h.easeInOut(h.subT(t, 0.15, 0.75)) * 7;
      var tot = S * esc + gap * 2;
      var x0 = (460 - tot) / 2, y0 = (274 - tot) / 2 + 6;
      var pos = [0, dims[0] * esc + gap, (dims[0] + dims[1]) * esc + gap * 2];

      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var diag = r === c;
          var pair = (r + c === 1) ? ['#ede9fe', '#7c3aed'] : ((r + c === 2) ? ['#dcfce7', '#16a34a'] : ['#fef3c7', '#d97706']);
          var fill = diag ? '#dbeafe' : pair[0];
          var stroke = diag ? '#2563eb' : pair[1];
          var w = dims[c] * esc, hh = dims[r] * esc;
          g.appendChild(h.el('rect', { x: x0 + pos[c], y: y0 + pos[r], width: w, height: hh, rx: 3, fill: fill, stroke: stroke, 'stroke-width': 1.8 }));
          var lbl = diag ? (nomes[r] + '²') : (nomes[Math.min(r, c)] + nomes[Math.max(r, c)]);
          h.txt(g, x0 + pos[c] + w / 2, y0 + pos[r] + hh / 2 + 3.5, lbl, { fill: stroke, size: w < 36 ? 8.5 : 11, weight: 800 });
        }
      }
      h.txt(g, 230, 291, '21 (diagonal) + 16 (2ab) + 8 (2ac) + 4 (2bc) = 49', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 6. DIFERENÇA DE DOIS CUBOS 3D — a³ − b³ */
  D.register('diferenca-cubos-3d', {
    kicker: 'Demonstração Animada 3D • Diferença de Cubos',
    titulo: 'Por que a³ − b³ = (a − b)(a² + ab + b²)?',
    subtitulo: 'Removendo o cubinho b³ de um cubo a³, restam exatamente 3 prismas de espessura (a − b) e bases a², ab e b².',
    duracaoMs: 5600,
    controles: [
      { id: 'a', label: 'Cubo maior (<strong>a</strong>)', min: 4, max: 6, step: 1, value: 4, unit: ' u', cor: 'blue' },
      { id: 'b', label: 'Cubo retirado (<strong>b</strong>)', min: 1, max: 3, step: 1, value: 2, unit: ' u', cor: 'red' }
    ],
    onControlChange: function (id, v, s) { if (s.b >= s.a) s.b = s.a - 1; },
    etapas: function (s) {
      var a = s.a, b = s.b, d = a - b, res = a * a * a - b * b * b;
      return [
        { t: 0, titulo: 'Cubo maior a³', texto: 'Partimos do volume total a³ = ' + a + '³ = ' + (a * a * a) + ' u³ com o canto b³ = ' + (b * b * b) + ' u³ destacado.', formula: 'Volume alvo: ' + a + '³ − ' + b + '³ = ' + res },
        { t: 0.35, titulo: 'Removemos o cubo b³', texto: 'O cubinho vermelho sai para cima e para a frente. Resta um bloco em "L" tridimensional.', formula: 'Restam 3 prismas de espessura (a − b) = ' + d },
        { t: 1, titulo: 'Os 3 prismas separados!', texto: 'As 3 peças têm a MESMA espessura (a − b) = ' + d + ' e bases a² (' + (a * a) + '), ab (' + (a * b) + ') e b² (' + (b * b) + ').', formula: 'a³ − b³ = (' + d + ')(' + (a * a) + ' + ' + (a * b) + ' + ' + (b * b) + ') = ' + res }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> (a−b)·a²</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> (a−b)·ab</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> (a−b)·b²</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> b³ removido</span>';
    },
    render: function (t, s, g, h) {
      var a = s.a, b = s.b, d = a - b;
      var rem = h.easeInOut(h.subT(t, 0.14, 0.45));
      var sep = h.easeInOut(h.subT(t, 0.46, 0.94));
      var esc = 122 / (a + 1.4);
      var iso = criarIso(230, 178 + (a * esc * 0.18), esc);

      var boxes = [
        // Prisma 1: base inferior inteira a x a x (a-b)
        { x0: 0, x1: a, y0: 0, y1: a, z0: 0, z1: d, top: '#93c5fd', mid: '#60a5fa', dark: '#3b82f6', stroke: '#1d4ed8', label: sep > 0.35 ? '(a−b)a²' : '' },
        // Prisma 2: parede traseira (y in [0, a-b]) x (x in [0, a]) x (z in [a-b, a])
        { x0: 0, x1: a, y0: 0, y1: d, z0: d + sep * 0.85, z1: a + sep * 0.85, top: '#ddd6fe', mid: '#c4b5fd', dark: '#a78bfa', stroke: '#6d28d9', label: sep > 0.35 ? '(a−b)ab' : '' },
        // Prisma 3: bloco lateral (x in [0, a-b]) x (y in [a-b, a]) x (z in [a-b, a])
        { x0: 0, x1: d, y0: d + sep * 0.65, y1: a + sep * 0.65, z0: d + sep * 0.85, z1: a + sep * 0.85, top: '#bbf7d0', mid: '#86efac', dark: '#4ade80', stroke: '#15803d', label: sep > 0.35 ? '(a−b)b²' : '' }
      ];
      if (rem < 0.96) {
        boxes.push({
          x0: d + rem * 1.1, x1: a + rem * 1.1,
          y0: d + rem * 1.1, y1: a + rem * 1.1,
          z0: d + rem * 1.6, z1: a + rem * 1.6,
          top: '#fecaca', mid: '#f87171', dark: '#ef4444', stroke: '#b91c1c',
          alpha: 1 - rem, label: '−b³'
        });
      }
      iso.pintarCaixas(g, h, boxes);
      h.txt(g, 230, 290, a + '³ − ' + b + '³ = (' + d + ')·(' + (a * a) + ' + ' + (a * b) + ' + ' + (b * b) + ') = ' + (a * a * a - b * b * b), { fill: '#0f172a', size: 11.4, weight: 800 });
    }
  });
})();
