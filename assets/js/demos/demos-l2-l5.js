/* =========================================================================
   CMAT 9º Ano — Livros 2 e 5: 4 Demonstrações Visuais Animadas de Alta Qualidade
   (espiral-teodoro, simplificacao-radicais, racionalizacao-simples, delta-parabola)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  /* 1. ESPIRAL DE TEODORO — √2, √3, √4, ..., √n (mod-19) */
  D.register('espiral-teodoro', {
    kicker: 'Demonstração Animada • Números Irracionais',
    titulo: 'Espiral de Teodoro: Construindo √2, √3, √4, ..., √n com Pitágoras!',
    subtitulo: 'A cada passo, traçamos um cateto perpendicular de medida 1 e a nova hipotenusa mede √(k + 1)!',
    duracaoMs: 6400,
    controles: [
      { id: 'nMax', label: 'Número de triângulos', min: 5, max: 10, step: 1, value: 8, unit: ' tri.', cor: 'blue' }
    ],
    etapas: function (s) {
      return [
        { t: 0, titulo: '1. Primeiro triângulo retângulo (1 e 1)', texto: 'Começamos com dois catetos perpendiculares de medida 1. Por Pitágoras, a hipotenusa mede √(1² + 1²) = √2!', formula: 'h₁ = √2 ≈ 1,414... (irracional!)' },
        { t: 0.30, titulo: '2. Novo cateto perpendicular = 1 sobre √2', texto: 'Traçando 1 perpendicular à hipotenusa √2, obtemos √((√2)² + 1²) = √3!', formula: 'h₂ = √3 ≈ 1,732...' },
        { t: 0.64, titulo: '3. Próximos raios: √4 = 2, √5, √6...', texto: 'Cada novo triângulo acrescenta +1 dentro da raiz quadrada — alternando irracionais e racionais exatos (√4=2, √9=3)!', formula: 'h_k = √(k + 1)' },
        { t: 0.90, titulo: '4. Espiral até √' + (s.nMax + 1) + ' construída!', texto: 'Todo número √n existe geometricamente como um comprimento exato construível com régua e compasso!', formula: 'Última hipotenusa = √' + (s.nMax + 1) + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Raio irracional √n</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Raio exato (√4=2, √9=3)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Cateto unitário (= 1)</span>';
    },
    render: function (t, s, g, h) {
      var nMax = s.nMax;
      var cx = 230, cy = 148, sc = 36;
      var prog = 1 + h.easeInOut(t) * (nMax - 1);
      var ang = 0;
      var pal = ['#eff6ff', '#f5f3ff', '#f0fdf4', '#fef3c7'];

      var activeLeg = null;
      for (var k = 1; k <= nMax; k++) {
        var fk = h.clamp(prog - (k - 1), 0, 1);
        if (fk <= 0.01) break;
        var r0 = Math.sqrt(k) * sc;
        var dAng = Math.atan(1 / Math.sqrt(k));
        var x1 = cx + r0 * Math.cos(ang), y1 = cy - r0 * Math.sin(ang);
        var angNext = ang + dAng * fk;
        var r1 = Math.sqrt(k + fk * fk) * sc;
        var x2 = cx + r1 * Math.cos(angNext), y2 = cy - r1 * Math.sin(angNext);
        var isExact = (k + 1 === 4 || k + 1 === 9);

        g.appendChild(h.el('polygon', {
          points: h.polyPts([[cx, cy], [x1, y1], [x2, y2]]),
          fill: pal[(k - 1) % pal.length], stroke: '#94a3b8', 'stroke-width': 1.2
        }));
        g.appendChild(h.el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#dc2626', 'stroke-width': 2.2 }));
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: x2, y2: y2, stroke: isExact ? '#16a34a' : '#2563eb', 'stroke-width': 2.2 }));

        if (fk > 0.01 && fk < 0.99) {
          activeLeg = { x1: x1, y1: y1, x2: x2, y2: y2, angDeg: (ang * 180 / Math.PI) + 180, isExact: isExact };
        }

        if (fk > 0.85) {
          // Coloca rótulo fora do vértice (r1 + 16px) para evitar qualquer colisão interna
          var lx = cx + (r1 + 16) * Math.cos(angNext);
          var ly = cy - (r1 + 16) * Math.sin(angNext) + 4;
          if (lx > 22 && lx < 438 && ly > 20 && ly < 246) {
            h.txt(g, lx, ly, isExact ? ('√' + (k + 1) + '=' + Math.sqrt(k + 1)) : ('√' + (k + 1)), {
              fill: isExact ? '#15803d' : '#1d4ed8', size: 10, weight: 800
            });
          }
        }
        ang += dAng;
      }
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 4, fill: '#0f172a' }));
      if (h.tools && activeLeg && t > 0.01 && t < 0.99) {
        h.tools.esquadro(g, activeLeg.x1, activeLeg.y1, activeLeg.angDeg, { leg1: 42, leg2: 40, flip: -1, opacity: 0.72 });
        h.tools.lapis(g, activeLeg.x2, activeLeg.y2, { cor: '#dc2626', angleDeg: -42, opacity: 0.92 });
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Pitágoras encadeado: (√n)² + 1² = n + 1  ⇒  próxima hipotenusa = √(n + 1)', { fill: '#0f172a', size: 11.2, weight: 800 });
    }
  });

  /* 2. SIMPLIFICAÇÃO DE RADICAIS POR FATORAÇÃO EM PARES (mod-27) */
  D.register('simplificacao-radicais', {
    kicker: 'Demonstração Animada • Simplificação de Radicais',
    titulo: 'Fuga da Raiz: Fatoração Prima e Pares que Saem do Radical',
    subtitulo: 'Veja o radicando se fatorar em primos, formar pares (p²) e cada par sair da raiz quadrada como um único fator p!',
    duracaoMs: 6200,
    controles: [
      {
        tipo: 'opcoes', id: 'rad', label: 'Escolha o radical', value: '72',
        opcoes: [
          { valor: '72', rotulo: '√72 = 6√2' },
          { valor: '50', rotulo: '√50 = 5√2' },
          { valor: '48', rotulo: '√48 = 4√3' }
        ]
      }
    ],
    etapas: function (s) {
      var cfg = {
        '72': { n: 72, fat: '2 · 2 · 2 · 3 · 3', pares: '2² · 3² · 2', fora: '2 · 3 = 6', res: '6√2' },
        '50': { n: 50, fat: '2 · 5 · 5', pares: '5² · 2', fora: '5', res: '5√2' },
        '48': { n: 48, fat: '2 · 2 · 2 · 2 · 3', pares: '2² · 2² · 3', fora: '2 · 2 = 4', res: '4√3' }
      }[s.rad] || { n: 72, fat: '2 · 2 · 2 · 3 · 3', pares: '2² · 3² · 2', fora: '2 · 3 = 6', res: '6√2' };
      return [
        { t: 0, titulo: '1. Radical inicial: √' + cfg.n, texto: 'Queremos extrair os fatores quadrados perfeitos de dentro de √' + cfg.n + '.', formula: '√' + cfg.n },
        { t: 0.28, titulo: '2. Fatoração em números primos', texto: 'Decompomos ' + cfg.n + ' em fatores primos: ' + cfg.fat + '.', formula: '√(' + cfg.fat + ')' },
        { t: 0.60, titulo: '3. Formamos pares (p²) — cada par sai da raiz!', texto: 'Como √(p²) = p, cada par de fatores iguais sai multiplicando do lado de fora (' + cfg.fora + ')!', formula: '√(' + cfg.pares + ') → ' + cfg.fora + ' fora' },
        { t: 0.88, titulo: '4. Forma simplificada: ' + cfg.res + '!', texto: 'O fator sem par permanece dentro do radical.', formula: '√' + cfg.n + ' = ' + cfg.res + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Pares que saem da raiz</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Fator solitário (fica dentro)</span>';
    },
    render: function (t, s, g, h) {
      var cfg = {
        '72': { n: 72, pairs: [2, 3], stay: 2, out: 6, res: '6√2' },
        '50': { n: 50, pairs: [5], stay: 2, out: 5, res: '5√2' },
        '48': { n: 48, pairs: [2, 2], stay: 3, out: 4, res: '4√3' }
      }[s.rad] || { n: 72, pairs: [2, 3], stay: 2, out: 6, res: '6√2' };

      var p1 = h.easeInOut(h.subT(t, 0.08, 0.34));
      var p2 = h.easeInOut(h.subT(t, 0.36, 0.72));
      var p3 = h.easeInOut(h.subT(t, 0.74, 1.0));

      g.appendChild(h.el('rect', { x: 24, y: 26, width: 412, height: 214, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));

      // Símbolo de raiz grande
      g.appendChild(h.el('path', { d: 'M 156 146 L 170 146 L 184 188 L 204 72 L 404 72', fill: 'none', stroke: '#0f172a', 'stroke-width': 3.2 }));

      // Antes de fatorar: mostra n grande
      if (p1 < 0.7) {
        h.txt(g, 300, 146, String(cfg.n), { fill: '#1d4ed8', size: 32, weight: 800, opacity: 1 - p1 });
      }

      // Pares que surgem dentro e voam para fora (esquerda da raiz)
      if (p1 > 0.1) {
        cfg.pairs.forEach(function (pr, idx) {
          var xIn = 236 + idx * 66, yIn = 136;
          var xOut = 64 + idx * 44, yOut = 136;
          var cx = h.lerp(xIn, xOut, p2), cy = h.lerp(yIn, yOut, p2) - Math.sin(p2 * Math.PI) * 32;
          g.appendChild(h.el('rect', { x: cx - 22, y: cy - 20, width: 44, height: 40, rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2, opacity: p1 }));
          h.txt(g, cx, cy + 5, p2 > 0.55 ? String(pr) : (pr + '²'), { fill: '#15803d', size: 16, weight: 800, opacity: p1 });
        });
        // Fator solitário fica dentro da raiz
        var xStay = h.lerp(236 + cfg.pairs.length * 66, 296, p2);
        g.appendChild(h.el('rect', { x: xStay - 22, y: 116, width: 44, height: 40, rx: 8, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2.2, opacity: p1 }));
        h.txt(g, xStay, 141, String(cfg.stay), { fill: '#5b21b6', size: 17, weight: 800, opacity: p1 });
      }

      // Badge final consolidado
      if (p3 > 0.05) {
        g.appendChild(h.el('rect', { x: 112, y: 192, width: 236, height: 36, rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, opacity: p3 }));
        h.txt(g, 230, 215, '√' + cfg.n + '  =  ' + cfg.res + '  ✓', { fill: '#15803d', size: 15, weight: 800, opacity: p3 });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Cada par p² sai como p  ⇒  √' + cfg.n + ' = ' + cfg.res, { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 3. RACIONALIZAÇÃO SIMPLES — MULTIPLICANDO POR √n / √n = 1 (mod-36) */
  D.register('racionalizacao-simples', {
    kicker: 'Demonstração Animada • Racionalização de Denominadores',
    titulo: 'Multiplicar por √n / √n (= 1) Elimina a Raiz do Denominador!',
    subtitulo: 'Veja a fração equivalente ganhar um denominador racional sem alterar em nada seu valor numérico.',
    duracaoMs: 6000,
    controles: [
      { id: 'n', label: 'Raiz no denominador (<strong>√n</strong>)', min: 2, max: 5, step: 1, value: 3, unit: '', cor: 'purple' }
    ],
    onControlChange: function (id, val, s) {
      if (s.n === 4) s.n = 5;
    },
    etapas: function (s) {
      var n = s.n === 4 ? 5 : s.n;
      return [
        { t: 0, titulo: '1. Fração com denominador irracional: 6 / √' + n, texto: 'Queremos remover √' + n + ' do denominador sem mudar o valor da fração.', formula: '6 / √' + n },
        { t: 0.30, titulo: '2. Multiplicamos pela fração unitária √' + n + ' / √' + n + ' (= 1)', texto: 'Multiplicar por 1 não altera o valor! Escolhemos √' + n + '/√' + n + ' para formar (√' + n + ')² embaixo.', formula: '(6 / √' + n + ') · (√' + n + ' / √' + n + ')' },
        { t: 0.64, titulo: '3. No denominador: √' + n + ' · √' + n + ' = √(' + n + '²) = ' + n + '!', texto: 'A raiz quadrada e o quadrado se cancelam perfeitamente!', formula: '6√' + n + ' / ' + n },
        { t: 0.90, titulo: '4. Denominador racionalizado!', texto: n === 2 ? 'Simplificando 6/2 = 3, obtemos 3√2.' : (n === 3 ? 'Simplificando 6/3 = 2, obtemos 2√3.' : 'A fração final é 6√5 / 5 (denominador racional 5).'), formula: (n === 2 ? '3√2' : (n === 3 ? '2√3' : '6√5 / 5')) + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Fração original</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Fator unitário (√n / √n = 1)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Forma racionalizada</span>';
    },
    render: function (t, s, g, h) {
      var n = s.n === 4 ? 5 : s.n;
      var simp = n === 2 ? '3√2' : (n === 3 ? '2√3' : '6√5 / 5');
      var p1 = h.easeInOut(h.subT(t, 0.12, 0.44));
      var p2 = h.easeInOut(h.subT(t, 0.46, 0.78));
      var p3 = h.easeInOut(h.subT(t, 0.78, 1.0));

      g.appendChild(h.el('rect', { x: 24, y: 26, width: 412, height: 214, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));

      // Bloco 1: 6 / √n
      g.appendChild(h.el('rect', { x: 40, y: 78, width: 74, height: 84, rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.8 }));
      h.txt(g, 77, 108, '6', { fill: '#1e40af', size: 18, weight: 800 });
      g.appendChild(h.el('line', { x1: 52, y1: 118, x2: 102, y2: 118, stroke: '#1e40af', 'stroke-width': 2 }));
      h.txt(g, 77, 145, '√' + n, { fill: '#dc2626', size: 18, weight: 800 });

      // Bloco 2: × (√n / √n)
      if (p1 > 0.02) {
        var x2 = h.lerp(180, 146, p1);
        h.txt(g, 130, 126, '×', { fill: '#6d28d9', size: 18, weight: 800, opacity: p1 });
        g.appendChild(h.el('rect', { x: x2, y: 78, width: 74, height: 84, rx: 8, fill: '#f5f3ff', stroke: '#7c3aed', 'stroke-width': 2, opacity: p1 }));
        h.txt(g, x2 + 37, 108, '√' + n, { fill: '#5b21b6', size: 18, weight: 800, opacity: p1 });
        g.appendChild(h.el('line', { x1: x2 + 12, y1: 118, x2: x2 + 62, y2: 118, stroke: '#5b21b6', 'stroke-width': 2, opacity: p1 }));
        h.txt(g, x2 + 37, 145, '√' + n, { fill: '#5b21b6', size: 18, weight: 800, opacity: p1 });
        h.txt(g, x2 + 37, 68, '(= 1)', { fill: '#7c3aed', size: 11, weight: 800, opacity: p1 });
      }

      // Bloco 3: = 6√n / n
      if (p2 > 0.02) {
        h.txt(g, 238, 126, '=', { fill: '#0f172a', size: 18, weight: 800, opacity: p2 });
        g.appendChild(h.el('rect', { x: 254, y: 78, width: 76, height: 84, rx: 8, fill: '#f0fdf4', stroke: '#16a34a', 'stroke-width': 2, opacity: p2 }));
        h.txt(g, 292, 108, '6√' + n, { fill: '#15803d', size: 17, weight: 800, opacity: p2 });
        g.appendChild(h.el('line', { x1: 266, y1: 118, x2: 318, y2: 118, stroke: '#15803d', 'stroke-width': 2, opacity: p2 }));
        h.txt(g, 292, 145, String(n), { fill: '#15803d', size: 18, weight: 800, opacity: p2 });
      }

      // Bloco 4: simplificado
      if (p3 > 0.02) {
        h.txt(g, 346, 126, '=', { fill: '#0f172a', size: 18, weight: 800, opacity: p3 });
        g.appendChild(h.el('rect', { x: 358, y: 94, width: 66, height: 52, rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.4, opacity: p3 }));
        h.txt(g, 391, 125, simp, { fill: '#14532d', size: 13.5, weight: 800, opacity: p3 });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, '6 / √' + n + ' = 6√' + n + ' / ' + n + ' = ' + simp + '  (mesmo valor ≈ ' + h.fmt(6 / Math.sqrt(n), 3) + ')', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 4. DISCRIMINANTE Δ E RAÍZES DA PARÁBOLA (mod-78 e mod-115) */
  D.register('delta-parabola', {
    kicker: 'Demonstração Animada • Discriminante Δ = b² − 4ac',
    titulo: 'Elevador da Parábola: Como o Sinal de Δ Controla as Raízes Reais',
    subtitulo: 'Veja a parábola y = x² − 4x + c subir continuamente passando por Δ > 0 (2 raízes), Δ = 0 (1 raiz) e Δ < 0 (0 raízes)!',
    duracaoMs: 6600,
    controles: [
      {
        tipo: 'opcoes', id: 'casoD', label: 'Modo de visualização', value: 'anim',
        opcoes: [
          { valor: 'anim', rotulo: 'Varredura contínua' },
          { valor: 'pos', rotulo: 'Δ > 0 (2 raízes)' },
          { valor: 'zero', rotulo: 'Δ = 0 (1 raiz)' },
          { valor: 'neg', rotulo: 'Δ < 0 (0 raízes)' }
        ]
      }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Δ > 0: Parábola corta o eixo x em 2 pontos', texto: 'Com c < 4, o vértice fica abaixo do eixo x e surgem duas raízes reais distintas x₁ ≠ x₂.', formula: 'Δ = 16 − 4c > 0 ⇒ 2 raízes reais' },
        { t: 0.45, titulo: '2. Δ = 0: Vértice tangencia exatamente o eixo x!', texto: 'Quando c = 4, as duas raízes se fundem em uma única raiz dupla x₁ = x₂ = 2!', formula: 'Δ = 16 − 16 = 0 ⇒ 1 raiz real dupla' },
        { t: 0.80, titulo: '3. Δ < 0: Parábola flutua acima do eixo x!', texto: 'Com c > 4, a parábola não encosta no eixo x: não há raízes reais (S = ∅ em ℝ)!', formula: 'Δ = 16 − 4c < 0 ⇒ 0 raízes reais' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> y = x² − 4x + c</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Raízes reais (y = 0)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Vértice V</span>';
    },
    render: function (t, s, g, h) {
      var c = s.casoD === 'pos' ? 1 : (s.casoD === 'zero' ? 4 : (s.casoD === 'neg' ? 6.5 : h.lerp(0, 7, h.easeInOut(t))));
      var delta = 16 - 4 * c;
      var ox = 156, oy = 168, sx = 38, sy = 22;
      function px(x) { return ox + x * sx; }
      function py(y) { return oy - y * sy; }

      // Grade e eixos
      for (var gx = -2; gx <= 6; gx++) g.appendChild(h.el('line', { x1: px(gx), y1: 28, x2: px(gx), y2: 240, stroke: '#e2e8f0', 'stroke-width': 1 }));
      for (var gy = -3; gy <= 6; gy++) g.appendChild(h.el('line', { x1: 42, y1: py(gy), x2: 418, y2: py(gy), stroke: '#e2e8f0', 'stroke-width': 1 }));
      g.appendChild(h.el('line', { x1: 42, y1: oy, x2: 418, y2: oy, stroke: '#334155', 'stroke-width': 2 }));
      g.appendChild(h.el('line', { x1: ox, y1: 28, x2: ox, y2: 240, stroke: '#64748b', 'stroke-width': 1.5 }));
      h.txt(g, 412, oy - 6, 'x', { fill: '#334155', size: 11, weight: 800, anchor: 'end' });

      // Parábola y = (x-2)^2 + (c-4)
      var pts = [];
      for (var x = -1.4; x <= 5.45; x += 0.12) {
        var y = (x - 2) * (x - 2) + (c - 4);
        var pyVal = py(y);
        if (pyVal >= 24 && pyVal <= 242) pts.push([px(x), pyVal]);
      }
      var cor = delta > 0.3 ? '#16a34a' : (delta < -0.3 ? '#dc2626' : '#7c3aed');
      g.appendChild(h.el('polyline', { points: h.polyPts(pts), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.8 }));

      // Vértice
      g.appendChild(h.el('circle', { cx: px(2), cy: py(c - 4), r: 5, fill: '#dc2626' }));

      // Raízes no eixo x
      if (delta > 0.3) {
        var r1 = 2 - Math.sqrt(delta) / 2, r2 = 2 + Math.sqrt(delta) / 2;
        g.appendChild(h.el('circle', { cx: px(r1), cy: oy, r: 6, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 2 }));
        g.appendChild(h.el('circle', { cx: px(r2), cy: oy, r: 6, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 2 }));
      } else if (Math.abs(delta) <= 0.3) {
        g.appendChild(h.el('circle', { cx: px(2), cy: oy, r: 7, fill: '#7c3aed', stroke: '#ffffff', 'stroke-width': 2 }));
      }

      var status = delta > 0.3 ? 'Δ = ' + h.fmt(delta, 1) + ' > 0  ⇒  2 raízes reais distintas' :
                   (delta < -0.3 ? 'Δ = ' + h.fmt(delta, 1) + ' < 0  ⇒  0 raízes reais (não toca o eixo x)' :
                   'Δ = 0  ⇒  1 raiz real dupla (tangencia em x = 2)');
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: cor, 'stroke-width': 1.5 }));
      h.txt(g, 230, 276, status, { fill: cor, size: 11.5, weight: 800 });
    }
  });
})();
