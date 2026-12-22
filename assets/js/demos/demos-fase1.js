/* =========================================================================
   CMAT — Fase 1: 7 Motores Multi-Série de Demonstrações Visuais Animadas
   Chaves registradas em window.CMAT_DEMO:
     1. pitagoras
     2. produtos-notaveis       (op: quadrado-soma | quadrado-diferenca | soma-diferenca | soma-e-diferenca)
     3. areas-equivalencia      (op: paralelogramo | trapezio | triangulo | losango | paral-trap | tri-los)
     4. pi-roda
     5. isometrias              (op: translacao | rotacao | reflexao | combinada | todas)
     6. poligonos-angulos
     7. angulos-circunferencia  (op: prova | semicirculo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  // Helpers internos para malha cartesiana leve
  function desenharMalha(g, h, x0, y0, w, hh, step) {
    g.appendChild(h.el('rect', {
      x: x0, y: y0, width: w, height: hh, rx: 6,
      fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1
    }));
    for (var gx = x0 + step; gx < x0 + w; gx += step) {
      g.appendChild(h.el('line', { x1: gx, y1: y0, x2: gx, y2: y0 + hh, stroke: '#e2e8f0', 'stroke-width': 0.8 }));
    }
    for (var gy = y0 + step; gy < y0 + hh; gy += step) {
      g.appendChild(h.el('line', { x1: x0, y1: gy, x2: x0 + w, y2: gy, stroke: '#e2e8f0', 'stroke-width': 0.8 }));
    }
  }

  function rotPonto(px, py, cx, cy, angRad) {
    var dx = px - cx;
    var dy = py - cy;
    var cs = Math.cos(angRad);
    var sn = Math.sin(angRad);
    return [cx + dx * cs - dy * sn, cy + dx * sn + dy * cs];
  }

  /* =========================================================================
     1. TEOREMA DE PITÁGORAS — Rearranjo no quadrado (b + c)² sem rotações!
     ========================================================================= */
  D.register('pitagoras', {
    kicker: 'Demonstração Animada • Quadrado (b + c)²',
    titulo: 'Prova Visual de Pitágoras',
    subtitulo: 'Dois triângulos deslizam dentro do mesmo quadrado (b + c)², transformando o espaço a² nos dois quadrados b² + c².',
    duracaoMs: 5600,
    controles: [
      { id: 'b', label: 'Cateto <strong>b</strong>', min: 2, max: 5, step: 1, value: 3, unit: ' u', cor: 'blue' },
      { id: 'c', label: 'Cateto <strong>c</strong>', min: 2, max: 5, step: 1, value: 4, unit: ' u', cor: 'purple' }
    ],
    etapas: function (s) {
      var b = s.b, c = s.c, a2 = b * b + c * c;
      var aStr = Math.abs(Math.sqrt(a2) - Math.round(Math.sqrt(a2))) < 1e-9 ? String(Math.round(Math.sqrt(a2))) : ('√' + a2);
      return [
        {
          t: 0,
          titulo: 'Quatro triângulos dentro de (b + c)²',
          texto: 'Os 4 triângulos retângulos congruentes (catetos ' + b + ' e ' + c + ') deixam livre no centro um quadrado inclinado de lado a.',
          formula: 'Área livre inicial = a² = ' + a2 + ' u²'
        },
        {
          t: 0.42,
          titulo: 'Deslizando T1 para formar o 1º retângulo',
          texto: 'Sem girar nem mudar de tamanho, o triângulo T1 desliza na diagonal até encostar em T3, formando um retângulo b × c.',
          formula: 'Área dos 4 triângulos permanece constante!'
        },
        {
          t: 0.80,
          titulo: 'Deslizando T2 para formar o 2º retângulo',
          texto: 'Agora T2 desliza até encostar em T4. Os dois retângulos b × c ficam nos cantos opostos do quadrado maior.',
          formula: 'Área livre final = b² + c² = ' + (b * b) + ' + ' + (c * c) + ' = ' + a2 + ' u²'
        },
        {
          t: 1,
          titulo: 'Equivalência comprovada!',
          texto: 'Como a área total (b + c)² e a área dos 4 triângulos não mudaram, a área livre inicial (a²) é exatamente igual à final (b² + c²).',
          formula: 'a² = b² + c²  ⇒  ' + aStr + '² = ' + b + '² + ' + c + '² = ' + a2
        }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> b²</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> c²</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> a²</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#f59e0b;"></span> 4 triângulos iguais</span>';
    },
    render: function (t, s, g, h) {
      var b = s.b, c = s.c, S = b + c;
      var a2 = b * b + c * c;
      var size = 232;
      var esc = size / S;
      var ox = (460 - size) / 2;
      var oy = 32;

      function px(x) { return ox + x * esc; }
      function py(y) { return oy + (S - y) * esc; } // y matemático para cima
      function triPts(pts) {
        return h.polyPts(pts.map(function (p) { return [px(p[0]), py(p[1])]; }));
      }

      var p1 = h.easeInOut(h.subT(t, 0.08, 0.45)); // T1: + (c, b)
      var p2 = h.easeInOut(h.subT(t, 0.45, 0.82)); // T2: + (-b, c)
      var showFinal = h.subT(t, 0.78, 1.0);
      var fadeInit = 1 - h.subT(t, 0.12, 0.45);

      // Fundo do quadrado maior (b + c)²
      g.appendChild(h.el('rect', {
        x: ox, y: oy, width: size, height: size,
        fill: '#f1f5f9', stroke: '#334155', 'stroke-width': 2
      }));

      // Destaque a² inicial
      if (fadeInit > 0.02) {
        g.appendChild(h.el('polygon', {
          points: triPts([[b, 0], [S, b], [c, S], [0, c]]),
          fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2,
          opacity: fadeInit
        }));
      }

      // Destaque b² e c² finais
      if (showFinal > 0.02) {
        // c² em [0,c] x [0,c]
        g.appendChild(h.el('rect', {
          x: px(0), y: py(c), width: c * esc, height: c * esc,
          fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2.2, opacity: showFinal
        }));
        // b² em [c,S] x [0,b]
        g.appendChild(h.el('rect', {
          x: px(c), y: py(b), width: b * esc, height: b * esc,
          fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2, opacity: showFinal
        }));
        h.txt(g, px(c / 2), py(c / 2) + 4, 'c² = ' + (c * c), { fill: '#6d28d9', size: 12, weight: 800, opacity: showFinal });
        h.txt(g, px(c + b / 2), py(b / 2) + 4, 'b² = ' + (b * b), { fill: '#1d4ed8', size: 12, weight: 800, opacity: showFinal });
      }

      // Os 4 triângulos congruentes
      // T3 (fixo, canto superior direito)
      g.appendChild(h.el('polygon', {
        points: triPts([[S, b], [S, S], [c, S]]),
        fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8
      }));
      // T4 (fixo, canto superior esquerdo)
      g.appendChild(h.el('polygon', {
        points: triPts([[c, S], [0, S], [0, c]]),
        fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8
      }));
      // T1 (translada (+c, +b) até encostar em T3)
      var d1x = p1 * c, d1y = p1 * b;
      g.appendChild(h.el('polygon', {
        points: triPts([[0 + d1x, 0 + d1y], [b + d1x, 0 + d1y], [0 + d1x, c + d1y]]),
        fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.9
      }));
      h.txt(g, px(d1x + b * 0.28), py(d1y + c * 0.28) + 4, 'T1', { fill: '#92400e', size: 10.5, weight: 800 });

      // T2 (translada (-b, +c) até encostar em T4)
      var d2x = -p2 * b, d2y = p2 * c;
      g.appendChild(h.el('polygon', {
        points: triPts([[b + d2x, 0 + d2y], [S + d2x, 0 + d2y], [S + d2x, b + d2y]]),
        fill: '#fed7aa', stroke: '#c2410c', 'stroke-width': 1.9
      }));
      h.txt(g, px(d2x + S - c * 0.28), py(d2y + b * 0.28) + 4, 'T2', { fill: '#9a3412', size: 10.5, weight: 800 });

      // Rótulos T3 e T4
      h.txt(g, px(S - b * 0.28), py(S - c * 0.28) + 4, 'T3', { fill: '#92400e', size: 10.5, weight: 800 });
      h.txt(g, px(c * 0.28), py(S - b * 0.28) + 4, 'T4', { fill: '#92400e', size: 10.5, weight: 800 });

      // Rótulo a² inicial (por cima dos contornos)
      if (fadeInit > 0.25) {
        h.txt(g, px(S / 2), py(S / 2) + 5, 'a² = ' + a2, { fill: '#15803d', size: 15, weight: 800, opacity: fadeInit });
      }

      // Cotas externas b e c
      h.txt(g, ox + size / 2, oy - 10, 'lado = b + c = ' + S, { fill: '#334155', size: 11, weight: 800 });
      h.txt(g, ox + size / 2, oy + size + 19,
        t < 0.5 ? 'Área livre = a² = ' + a2 : 'Área livre = b² + c² = ' + (b * b) + ' + ' + (c * c) + ' = ' + a2,
        { fill: t < 0.5 ? '#15803d' : '#1d4ed8', size: 12, weight: 800 });
    }
  });

  /* =========================================================================
     2. PRODUTOS NOTÁVEIS — (a+b)², (a−b)² e a²−b² = (a+b)(a−b)
        Animações geométricas e algébricas completas e totalmente distintas
     ========================================================================= */
  D.register('produtos-notaveis', function (ctx) {
    var op = ctx.op || 'quadrado-soma';
    ctx.state.modoPN = (op === 'soma-e-diferenca') ? 'soma' : (op === 'quadrado-diferenca' ? 'dif' : (op === 'soma-diferenca' ? 'sd' : 'soma'));

    var controles = [];
    if (op === 'soma-e-diferenca') {
      controles.push({
        tipo: 'opcoes',
        id: 'modoPN',
        label: 'Escolha a identidade',
        value: 'soma',
        opcoes: [
          { valor: 'soma', rotulo: '(a + b)²' },
          { valor: 'dif', rotulo: '(a − b)²' }
        ]
      });
    }
    controles.push(
      { id: 'a', label: 'Medida <strong>a</strong>', min: 5, max: 9, step: 1, value: 7, unit: ' u', cor: 'blue' },
      { id: 'b', label: 'Medida <strong>b</strong>', min: 1, max: 3, step: 1, value: 2, unit: ' u', cor: 'purple' }
    );

    var titulos = {
      'quadrado-soma': 'Construção e Pareamento de (a + b)²',
      'quadrado-diferenca': 'Dupla Subtração e Compensação em (a − b)²',
      'soma-diferenca': 'Recorte do "L" e Rotação: a² − b² = (a + b)(a − b)',
      'soma-e-diferenca': 'Demonstração Geométrica: (a + b)² e (a − b)²'
    };

    var subtitulos = {
      'quadrado-soma': 'Veja o quadrado inteiro (a + b)² ser fatiado em 4 peças e os dois retângulos ab se parearem para formar 2ab.',
      'quadrado-diferenca': 'Acompanhe as duas faixas ab saindo do quadrado a², expondo o canto b² retirado em dobro e sua devolução (+b²).',
      'soma-diferenca': 'Remova b² do quadrado a², gire 90° a faixa inferior do "L" e encaixe-a na lateral para formar o retângulo (a + b) × (a − b).',
      'soma-e-diferenca': 'Alterne entre (a + b)² e (a − b)² e acompanhe passo a passo a prova geométrica completa de cada termo.'
    };

    return {
      kicker: 'Demonstração Animada • Produtos Notáveis',
      titulo: titulos[op] || titulos['quadrado-soma'],
      subtitulo: subtitulos[op] || subtitulos['quadrado-soma'],
      duracaoMs: 6800,
      controles: controles,
      onControlChange: function (id, val, s) {
        if (s.b >= s.a) s.b = Math.max(1, s.a - 1);
      },
      etapas: function (s) {
        var a = s.a, b = s.b, m = s.modoPN;
        if (m === 'dif') {
          var r = a - b;
          return [
            { t: 0, titulo: '1. Partimos do quadrado inteiro a²', texto: 'Temos um quadrado completo de lado a = ' + a + ' (área ' + (a * a) + '). Queremos isolar apenas o quadrado azul de lado (a − b) = ' + r + '.', formula: 'Área inicial = a² = ' + (a * a) },
            { t: 0.25, titulo: '2. Subtraímos a faixa vertical (a × b)', texto: 'Retiramos a primeira faixa roxa à direita, de área a·b = ' + (a * b) + '. Ainda resta retirar a faixa inferior.', formula: 'a² − ab = ' + (a * a) + ' − ' + (a * b) + ' = ' + (a * a - a * b) },
            { t: 0.55, titulo: '3. Subtraímos a faixa horizontal — canto retirado 2×!', texto: 'Ao retirar a segunda faixa de área a·b = ' + (a * b) + ', o cantinho b² = ' + (b * b) + ' foi descontado DUAS vezes! Ficamos com um déficit de −b².', formula: 'a² − 2ab = ' + (a * a - 2 * a * b) + '  (falta somar +' + (b * b) + '!)' },
            { t: 0.84, titulo: '4. Devolvemos +b² para cancelar o excesso', texto: 'Somando +b² = +' + (b * b) + ', anulamos a retirada dupla (−b² + b² = 0) e obtemos exatamente a área de (a − b)² = ' + (r * r) + '.', formula: '(a − b)² = a² − 2ab + b² = ' + (a * a) + ' − ' + (2 * a * b) + ' + ' + (b * b) + ' = ' + (r * r) }
          ];
        }
        if (m === 'sd') {
          return [
            { t: 0, titulo: '1. Quadrado completo a² com recorte b² marcado', texto: 'Começamos com um quadrado inteiro de lado a = ' + a + ' (área ' + (a * a) + ') e marcamos o quadrado menor b² = ' + (b * b) + ' no canto inferior direito.', formula: 'Alvo: a² − b² = ' + (a * a) + ' − ' + (b * b) + ' = ' + (a * a - b * b) },
            { t: 0.25, titulo: '2. Removemos b² e dividimos o "L"', texto: 'Retirado o quadrado vermelho b², sobra uma peça em "L" que cortamos horizontalmente em duas partes: a×(a−b) em cima e (a−b)×b embaixo.', formula: 'Área do "L" = a² − b² = ' + (a * a - b * b) },
            { t: 0.52, titulo: '3. Giramos 90° e encaixamos a faixa inferior', texto: 'A faixa roxa (a−b)×b gira 90° no sentido anti-horário e se acopla exatamente à lateral direita, pois ambas têm altura (a − b) = ' + (a - b) + '!', formula: 'Mesma área, nova forma retangular!' },
            { t: 0.84, titulo: '4. Retângulo único (a + b) × (a − b)', texto: 'As duas peças formam um retângulo perfeito de base (a + b) = ' + (a + b) + ' e altura (a − b) = ' + (a - b) + '.', formula: 'a² − b² = (a + b)(a − b) = ' + (a + b) + ' · ' + (a - b) + ' = ' + (a * a - b * b) }
          ];
        }
        // soma: (a + b)²
        var S = a + b;
        return [
          { t: 0, titulo: '1. Quadrado inteiro de lado (a + b)', texto: 'Partimos de um único quadrado de lado a + b = ' + S + ' (área ' + (S * S) + '). Ainda não o dividimos: observe a marcação de a e b nos lados.', formula: '(a + b)² = (' + a + ' + ' + b + ')² = ' + (S * S) },
          { t: 0.26, titulo: '2. Linhas de corte dividem em 4 blocos', texto: 'Cortando na fronteira entre a e b na vertical e na horizontal, surgem 4 áreas: a², dois retângulos ab e o quadradinho b².', formula: '(a + b)(a + b) = a² + ab + ab + b²' },
          { t: 0.56, titulo: '3. Pareando os dois retângulos ab', texto: 'Note que os dois retângulos roxos têm exatamente a mesma área (' + a + ' × ' + b + ' = ' + (a * b) + '). Juntos, formam o termo central 2ab = ' + (2 * a * b) + '!', formula: 'ab + ab = 2ab = ' + (2 * a * b) + '  (não esqueça o 2ab!)' },
          { t: 0.84, titulo: '4. Soma final das 4 regiões', texto: 'Reunindo a² (' + (a * a) + ') + 2ab (' + (2 * a * b) + ') + b² (' + (b * b) + '), comprovamos a identidade completa.', formula: '(a + b)² = a² + 2ab + b² = ' + (a * a) + ' + ' + (2 * a * b) + ' + ' + (b * b) + ' = ' + (S * S) }
        ];
      },
      legenda: function (s) {
        if (s.modoPN === 'sd') {
          return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Retângulo a×(a−b)</span>' +
                 '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Faixa girada 90°</span>' +
                 '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> b² recortado</span>';
        }
        if (s.modoPN === 'dif') {
          return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Alvo (a−b)²</span>' +
                 '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Faixas −ab</span>' +
                 '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Retirado 2×</span>' +
                 '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> +b² devolvido</span>';
        }
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> a²</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 2 retângulos ab</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> b²</span>';
      },
      render: function (t, s, g, h) {
        var a = s.a, b = s.b, m = s.modoPN;

        /* -------------------------------------------------------------------
           MODO 1: (a + b)² = a² + 2ab + b²  (Módulo 69)
           ------------------------------------------------------------------- */
        if (m === 'soma') {
          var S = a + b;
          var esc = 176 / S;
          var aw = a * esc, bw = b * esc;
          var pCut = h.easeInOut(h.subT(t, 0.16, 0.42));
          var pSep = h.easeInOut(h.subT(t, 0.44, 0.72));
          var pSum = h.easeInOut(h.subT(t, 0.72, 0.98));

          var gap = pSep * 14;
          var shiftLeft = pSum * 66;
          var x0 = (460 - (S * esc + gap)) / 2 - shiftLeft;
          var y0 = 40;

          if (pCut < 0.98) {
            g.appendChild(h.el('rect', {
              x: x0, y: y0, width: S * esc, height: S * esc, rx: 5,
              fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2.2, opacity: 1 - pCut * 0.85
            }));
          }

          var alphaPecas = h.subT(t, 0.22, 0.42);
          var pulseAB = pSep > 0.2 && pSum < 0.9 ? (1 + 0.12 * Math.sin(t * 26)) : 1;

          // a²
          g.appendChild(h.el('rect', {
            x: x0, y: y0, width: aw, height: aw, rx: 4,
            fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2, opacity: alphaPecas
          }));
          if (alphaPecas > 0.35) {
            h.txt(g, x0 + aw / 2, y0 + aw / 2 + 5, 'a² = ' + (a * a), { fill: '#1d4ed8', size: 13, weight: 800, opacity: alphaPecas });
          } else {
            h.txt(g, x0 + (S * esc) / 2, y0 + (S * esc) / 2 + 5, '(a + b)² = ' + (S * S), { fill: '#0369a1', size: 14, weight: 800 });
          }

          // ab direita
          g.appendChild(h.el('rect', {
            x: x0 + aw + gap, y: y0, width: bw, height: aw, rx: 4,
            fill: pSep > 0.2 ? '#ddd6fe' : '#ede9fe',
            stroke: '#7c3aed', 'stroke-width': 2 * pulseAB, opacity: alphaPecas
          }));
          if (alphaPecas > 0.4) {
            h.txt(g, x0 + aw + gap + bw / 2, y0 + aw / 2 + 4, 'ab', { fill: '#6d28d9', size: 11, weight: 800, opacity: alphaPecas });
          }

          // ab baixo
          g.appendChild(h.el('rect', {
            x: x0, y: y0 + aw + gap, width: aw, height: bw, rx: 4,
            fill: pSep > 0.2 ? '#ddd6fe' : '#ede9fe',
            stroke: '#7c3aed', 'stroke-width': 2 * pulseAB, opacity: alphaPecas
          }));
          if (alphaPecas > 0.4) {
            h.txt(g, x0 + aw / 2, y0 + aw + gap + bw / 2 + 4, 'ab = ' + (a * b), { fill: '#6d28d9', size: 11, weight: 800, opacity: alphaPecas });
          }

          // b²
          g.appendChild(h.el('rect', {
            x: x0 + aw + gap, y: y0 + aw + gap, width: bw, height: bw, rx: 4,
            fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2, opacity: alphaPecas
          }));
          if (alphaPecas > 0.45) {
            h.txt(g, x0 + aw + gap + bw / 2, y0 + aw + gap + bw / 2 + 4, 'b²', { fill: '#15803d', size: 10, weight: 800, opacity: alphaPecas });
          }

          if (pCut > 0.02 && pSep < 0.25) {
            var cutLen = S * esc * Math.min(1, pCut * 1.15);
            g.appendChild(h.el('line', {
              x1: x0 + aw, y1: y0, x2: x0 + aw, y2: y0 + cutLen,
              stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '5 3', opacity: 1 - pSep * 4
            }));
            g.appendChild(h.el('line', {
              x1: x0, y1: y0 + aw, x2: x0 + cutLen, y2: y0 + aw,
              stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '5 3', opacity: 1 - pSep * 4
            }));
          }

          h.txt(g, x0 + aw / 2, y0 - 10, 'a = ' + a, { fill: '#1d4ed8', size: 11, weight: 800 });
          h.txt(g, x0 + aw + gap + bw / 2, y0 - 10, 'b = ' + b, { fill: '#15803d', size: 11, weight: 800 });
          h.txt(g, x0 - 10, y0 + aw / 2 + 4, 'a', { fill: '#1d4ed8', size: 11, weight: 800, anchor: 'end' });
          h.txt(g, x0 - 10, y0 + aw + gap + bw / 2 + 4, 'b', { fill: '#15803d', size: 11, weight: 800, anchor: 'end' });

          if (pSum > 0.05) {
            var px = 280, py = 46;
            g.appendChild(h.el('rect', {
              x: px, y: py, width: 162, height: 176, rx: 10,
              fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4, opacity: pSum
            }));
            h.txt(g, px + 81, py + 20, 'Soma das 4 áreas:', { fill: '#334155', size: 11, weight: 800, opacity: pSum });

            var pRow1 = h.subT(pSum, 0.05, 0.38);
            var pRow2 = h.subT(pSum, 0.30, 0.68);
            var pRow3 = h.subT(pSum, 0.58, 0.95);

            g.appendChild(h.el('rect', { x: px + 12, y: py + 30, width: 138, height: 32, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.5, opacity: pRow1 }));
            h.txt(g, px + 81, py + 50, 'a² = ' + a + '² = ' + (a * a), { fill: '#1e40af', size: 11.5, weight: 800, opacity: pRow1 });

            g.appendChild(h.el('rect', { x: px + 12, y: py + 72, width: 138, height: 42, rx: 6, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 1.8, opacity: pRow2 }));
            h.txt(g, px + 81, py + 89, 'ab + ab = 2ab', { fill: '#5b21b6', size: 11, weight: 800, opacity: pRow2 });
            h.txt(g, px + 81, py + 105, '2 · ' + a + ' · ' + b + ' = ' + (2 * a * b), { fill: '#6d28d9', size: 10.5, weight: 700, opacity: pRow2 });

            g.appendChild(h.el('rect', { x: px + 12, y: py + 124, width: 138, height: 32, rx: 6, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.5, opacity: pRow3 }));
            h.txt(g, px + 81, py + 144, 'b² = ' + b + '² = ' + (b * b), { fill: '#15803d', size: 11.5, weight: 800, opacity: pRow3 });
          }

          g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
          h.txt(g, 230, 276, '(a + b)² = a² + 2ab + b²  ⇒  ' + (a * a) + ' + ' + (2 * a * b) + ' + ' + (b * b) + ' = ' + (S * S), {
            fill: '#0f172a', size: 11.8, weight: 800
          });
          return;
        }

        /* -------------------------------------------------------------------
           MODO 2: (a − b)² = a² − 2ab + b²  (Módulo 70)
           ------------------------------------------------------------------- */
        if (m === 'dif') {
          var escD = 166 / a;
          var xD = 54, yD = 42;
          var r = a - b;
          var rw = r * escD, bwD = b * escD, awD = a * escD;

          var s1 = h.easeInOut(h.subT(t, 0.16, 0.42));
          var s2 = h.easeInOut(h.subT(t, 0.46, 0.72));
          var s3 = h.easeInOut(h.subT(t, 0.76, 0.98));

          g.appendChild(h.el('rect', {
            x: xD, y: yD, width: awD, height: awD, rx: 4,
            fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 1.6, 'stroke-dasharray': '5 4'
          }));

          g.appendChild(h.el('rect', {
            x: xD, y: yD, width: rw, height: rw, rx: 4,
            fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.3
          }));
          h.txt(g, xD + rw / 2, yD + rw / 2 + 4, '(a − b)² = ' + (r * r), { fill: '#1e40af', size: 12, weight: 800 });

          var dx1 = s1 * 34;
          g.appendChild(h.el('rect', {
            x: xD + rw + dx1, y: yD, width: bwD, height: awD, rx: 3,
            fill: 'rgba(124,58,237,0.24)', stroke: '#7c3aed', 'stroke-width': 1.8, opacity: 1 - s3 * 0.45
          }));
          h.txt(g, xD + rw + dx1 + bwD / 2, yD + rw / 2 + 4, '−ab', { fill: '#5b21b6', size: 10.5, weight: 800, opacity: 1 - s3 * 0.45 });

          var dy2 = s2 * 30;
          g.appendChild(h.el('rect', {
            x: xD, y: yD + rw + dy2, width: awD, height: bwD, rx: 3,
            fill: 'rgba(124,58,237,0.24)', stroke: '#7c3aed', 'stroke-width': 1.8, opacity: 1 - s3 * 0.45
          }));
          h.txt(g, xD + rw / 2, yD + rw + dy2 + bwD / 2 + 4, '−ab', { fill: '#5b21b6', size: 10.5, weight: 800, opacity: 1 - s3 * 0.45 });

          if (s2 > 0.08) {
            var opWarn = h.subT(s2, 0.08, 0.5);
            g.appendChild(h.el('rect', {
              x: xD + rw, y: yD + rw + dy2, width: bwD, height: bwD, rx: 3,
              fill: s3 > 0.5 ? '#dcfce7' : '#fee2e2',
              stroke: s3 > 0.5 ? '#16a34a' : '#dc2626',
              'stroke-width': 2.2, opacity: opWarn
            }));
            h.txt(g, xD + rw + bwD / 2, yD + rw + dy2 + bwD / 2 + 4, s3 > 0.5 ? '0' : '2×!', {
              fill: s3 > 0.5 ? '#15803d' : '#b91c1c', size: 10, weight: 800, opacity: opWarn
            });
          }

          h.txt(g, xD + rw / 2, yD - 10, 'a − b = ' + r, { fill: '#1d4ed8', size: 10.5, weight: 800 });
          h.txt(g, xD + rw + bwD / 2, yD - 10, 'b = ' + b, { fill: '#6d28d9', size: 10.5, weight: 800 });
          h.txt(g, xD - 8, yD + awD / 2 + 4, 'a=' + a, { fill: '#334155', size: 10, weight: 800, anchor: 'end' });

          var bx = 276, by = 36;
          g.appendChild(h.el('rect', { x: bx, y: by, width: 168, height: 196, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
          h.txt(g, bx + 84, by + 20, 'Balanço das Áreas', { fill: '#0f172a', size: 11.5, weight: 800 });

          g.appendChild(h.el('rect', { x: bx + 10, y: by + 30, width: 148, height: 26, rx: 5, fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': 1.2 }));
          h.txt(g, bx + 84, by + 47, 'Início: a² = ' + (a * a), { fill: '#1e40af', size: 10.8, weight: 800 });

          var opL2 = h.subT(t, 0.18, 0.36);
          g.appendChild(h.el('rect', { x: bx + 10, y: by + 62, width: 148, height: 26, rx: 5, fill: '#f5f3ff', stroke: '#c4b5fd', 'stroke-width': 1.2, opacity: opL2 }));
          h.txt(g, bx + 84, by + 79, '− ab = −' + (a * b) + '  (→ ' + (a * a - a * b) + ')', { fill: '#5b21b6', size: 10.5, weight: 800, opacity: opL2 });

          var opL3 = h.subT(t, 0.48, 0.66);
          g.appendChild(h.el('rect', { x: bx + 10, y: by + 94, width: 148, height: 34, rx: 5, fill: '#fef2f2', stroke: '#fca5a5', 'stroke-width': 1.4, opacity: opL3 }));
          h.txt(g, bx + 84, by + 108, '− ab = −' + (a * b) + '  (→ ' + (a * a - 2 * a * b) + ')', { fill: '#991b1b', size: 10.3, weight: 800, opacity: opL3 });
          h.txt(g, bx + 84, by + 122, '⚠ b²=' + (b * b) + ' saiu 2 vezes!', { fill: '#dc2626', size: 9.5, weight: 800, opacity: opL3 });

          if (s3 > 0.02) {
            var yB = h.lerp(by + 160, by + 134, s3);
            g.appendChild(h.el('rect', { x: bx + 10, y: yB, width: 148, height: 26, rx: 5, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8, opacity: s3 }));
            h.txt(g, bx + 84, yB + 17, '+ b² = +' + (b * b) + '  ✓ Corrigido!', { fill: '#15803d', size: 10.5, weight: 800, opacity: s3 });
          }

          var curVal = s3 > 0.6 ? (r * r) : (s2 > 0.5 ? (a * a - 2 * a * b) : (s1 > 0.5 ? (a * a - a * b) : (a * a)));
          h.txt(g, bx + 84, by + 184, 'Total = ' + curVal + (s3 > 0.6 ? ' = (' + r + ')²' : ''), {
            fill: s3 > 0.6 ? '#15803d' : '#0f172a', size: 11.5, weight: 800
          });

          g.appendChild(h.el('rect', { x: 24, y: 258, width: 412, height: 30, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
          h.txt(g, 230, 277, '(a − b)² = ' + (a * a) + ' − 2·(' + (a * b) + ') + ' + (b * b) + ' = ' + (r * r), {
            fill: '#0f172a', size: 11.8, weight: 800
          });
          return;
        }

        /* -------------------------------------------------------------------
           MODO 3: a² − b² = (a + b)(a − b)  (Módulo 71)
           ------------------------------------------------------------------- */
        var escS = Math.min(280 / (a + b), 174 / a);
        var dAB = a - b;
        var pRem = h.easeInOut(h.subT(t, 0.16, 0.42));
        var pMov = h.easeInOut(h.subT(t, 0.46, 0.86));
        var pFin = h.easeInOut(h.subT(t, 0.84, 1.00));

        var xS = h.lerp((460 - a * escS) / 2, (460 - (a + b) * escS) / 2, pMov);
        var yS = 58;

        if (pMov > 0.1) {
          g.appendChild(h.el('rect', {
            x: xS, y: yS, width: (a + b) * escS, height: dAB * escS, rx: 4,
            fill: pFin > 0.2 ? 'rgba(22,163,74,0.08)' : 'none',
            stroke: '#16a34a', 'stroke-width': 1.6 + pFin * 1.2,
            'stroke-dasharray': pFin > 0.7 ? 'none' : '5 4', opacity: pMov
          }));
        }

        g.appendChild(h.el('rect', {
          x: xS, y: yS, width: a * escS, height: dAB * escS, rx: 3,
          fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2
        }));
        h.txt(g, xS + (a * escS) / 2, yS + (dAB * escS) / 2 + 4,
          pRem < 0.15 ? 'Quadrado a² = ' + (a * a) : 'a × (a − b) = ' + (a * dAB),
          { fill: '#1e40af', size: 11.5, weight: 800 });

        if (pRem > 0.35 && pMov < 0.2) {
          g.appendChild(h.el('line', {
            x1: xS, y1: yS + dAB * escS, x2: xS + dAB * escS, y2: yS + dAB * escS,
            stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '5 3', opacity: 1 - pMov * 5
          }));
        }

        if (pRem < 0.98) {
          var rxB = xS + dAB * escS + pRem * 55;
          var ryB = yS + dAB * escS + pRem * 28;
          g.appendChild(h.el('rect', {
            x: rxB, y: ryB, width: b * escS, height: b * escS, rx: 3,
            fill: '#fee2e2', stroke: '#dc2626', 'stroke-width': 2,
            'stroke-dasharray': pRem < 0.2 ? '4 3' : 'none', opacity: 1 - pRem
          }));
          h.txt(g, rxB + (b * escS) / 2, ryB + (b * escS) / 2 + 4, '−b²', {
            fill: '#b91c1c', size: 10.5, weight: 800, opacity: 1 - pRem
          });
        }

        var wT = dAB * escS, hT = b * escS;
        var cx0 = xS + wT / 2, cy0 = yS + dAB * escS + hT / 2;
        var cx1 = xS + a * escS + hT / 2, cy1 = yS + wT / 2;
        var cx = h.lerp(cx0, cx1, pMov);
        var cy = h.lerp(cy0, cy1, pMov) - Math.sin(pMov * Math.PI) * 18;
        var ang = h.lerp(0, -Math.PI / 2, pMov);
        var local = [[-wT / 2, -hT / 2], [wT / 2, -hT / 2], [wT / 2, hT / 2], [-wT / 2, hT / 2]];
        var pts = local.map(function (p) {
          return [cx + p[0] * Math.cos(ang) - p[1] * Math.sin(ang), cy + p[0] * Math.sin(ang) + p[1] * Math.cos(ang)];
        });
        g.appendChild(h.el('polygon', {
          points: h.polyPts(pts),
          fill: pRem < 0.2 ? '#dbeafe' : '#ede9fe',
          stroke: pRem < 0.2 ? '#2563eb' : '#7c3aed',
          'stroke-width': 2.2
        }));
        if (pRem >= 0.2) {
          h.txt(g, cx, cy + 4, 'b·(a−b)', { fill: '#5b21b6', size: 9.5, weight: 800 });
        }

        if (pMov > 0.05 && pMov < 0.92) {
          g.appendChild(h.el('path', {
            d: 'M ' + (cx0 + 10).toFixed(1) + ' ' + (cy0 + 18).toFixed(1) + ' Q ' + ((cx0 + cx1) / 2 + 24).toFixed(1) + ' ' + (cy0 + 28).toFixed(1) + ' ' + (cx1).toFixed(1) + ' ' + (cy1 + wT / 2 + 10).toFixed(1),
            fill: 'none', stroke: '#7c3aed', 'stroke-width': 1.8, 'stroke-dasharray': '4 3', opacity: Math.sin(pMov * Math.PI)
          }));
          h.txt(g, (cx0 + cx1) / 2 + 22, cy0 + 26, 'gira 90°', { fill: '#6d28d9', size: 10, weight: 800, opacity: Math.sin(pMov * Math.PI) });
        }

        h.txt(g, xS + (a * escS) / 2, yS - 12, 'a = ' + a, { fill: '#1d4ed8', size: 11, weight: 800 });
        if (pMov > 0.65) {
          var opB = h.subT(pMov, 0.65, 1);
          h.txt(g, xS + (a + b / 2) * escS, yS - 12, 'b = ' + b, { fill: '#6d28d9', size: 11, weight: 800, opacity: opB });
          g.appendChild(h.el('line', { x1: xS, y1: yS - 28, x2: xS + (a + b) * escS, y2: yS - 28, stroke: '#15803d', 'stroke-width': 2, opacity: pFin }));
          h.txt(g, xS + ((a + b) * escS) / 2, yS - 34, 'Base = a + b = ' + (a + b), { fill: '#15803d', size: 11, weight: 800, opacity: pFin });
        }
        h.txt(g, xS - 10, yS + (dAB * escS) / 2 + 4, 'a−b=' + dAB, { fill: '#15803d', size: 10, weight: 800, anchor: 'end' });

        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: pFin > 0.4 ? '#16a34a' : '#cbd5e1', 'stroke-width': 1.4 }));
        h.txt(g, 230, 276, 'a² − b² = (' + a + ' + ' + b + ')(' + a + ' − ' + b + ') = ' + (a + b) + ' · ' + dAB + ' = ' + (a * a - b * b), {
          fill: '#0f172a', size: 11.8, weight: 800
        });
      }
    };
  });

  /* =========================================================================
     3. EQUIVALÊNCIA DE ÁREAS — Paralelogramo, Trapézio, Triângulo e Losango
     ========================================================================= */
  D.register('areas-equivalencia', function (ctx) {
    var op = ctx.op || 'paralelogramo';
    var modoIni = (op === 'paral-trap') ? 'paralelogramo' :
                  (op === 'tri-los') ? 'triangulo' : op;
    ctx.state.figura = modoIni;

    var controles = [];
    if (op === 'paral-trap') {
      controles.push({
        tipo: 'opcoes', id: 'figura', label: 'Escolha a demonstração', value: 'paralelogramo',
        opcoes: [{ valor: 'paralelogramo', rotulo: 'Paralelogramo' }, { valor: 'trapezio', rotulo: 'Trapézio' }]
      });
    } else if (op === 'tri-los') {
      controles.push({
        tipo: 'opcoes', id: 'figura', label: 'Escolha a demonstração', value: 'triangulo',
        opcoes: [{ valor: 'triangulo', rotulo: 'Triângulo' }, { valor: 'losango', rotulo: 'Losango' }]
      });
    }
    controles.push(
      { id: 'B', label: 'Base / Diagonal maior', min: 6, max: 10, step: 1, value: 8, unit: ' u', cor: 'blue' },
      { id: 'b', label: 'Base menor / Diag. menor', min: 2, max: 6, step: 1, value: 4, unit: ' u', cor: 'purple' },
      { id: 'h', label: 'Altura (<strong>h</strong>)', min: 3, max: 6, step: 1, value: 4, unit: ' u', cor: 'red' }
    );

    var titAreas = {
      'paral-trap': 'Equivalência de Áreas: Paralelogramo e Trapézio',
      'tri-los': 'Equivalência de Áreas: Triângulo e Losango',
      'trapezio': 'Por que a Área do Trapézio é (B + b)·h / 2?',
      'triangulo': 'Por que a Área do Triângulo é (b · h) / 2?'
    };

    return {
      kicker: 'Demonstração Animada • Equivalência de Áreas',
      titulo: titAreas[op] || 'De onde vêm as Fórmulas de Área?',
      subtitulo: 'Recorte, rotação de 180° e reencaixe provam visualmente cada fórmula usando o retângulo e o paralelogramo.',
      duracaoMs: 5200,
      controles: controles,
      onControlChange: function (id, val, s) {
        if (s.b >= s.B) s.b = Math.max(2, s.B - 2);
      },
      etapas: function (s) {
        var f = s.figura;
        if (f === 'paralelogramo') {
          return [
            { t: 0, titulo: 'Paralelogramo de base B e altura h', texto: 'Traçamos a altura perpendicular h separando um triângulo retângulo na ponta esquerda.', formula: 'B = ' + s.B + ' u • h = ' + s.h + ' u' },
            { t: 0.45, titulo: 'Recortamos e deslizamos o triângulo', texto: 'O triângulo roxo desliza exatamente +B unidades para a direita, mantendo a área total intacta.', formula: 'Área preservada!' },
            { t: 1, titulo: 'Retângulo equivalente B × h', texto: 'O encaixe é perfeito: um retângulo de base ' + s.B + ' e altura ' + s.h + '.', formula: 'A = B · h = ' + s.B + ' · ' + s.h + ' = ' + (s.B * s.h) + ' u²' }
          ];
        }
        if (f === 'trapezio') {
          var areaT = ((s.B + s.b) * s.h) / 2;
          return [
            { t: 0, titulo: 'Trapézio original (B, b, h)', texto: 'Temos um trapézio de base maior B = ' + s.B + ', base menor b = ' + s.b + ' e altura h = ' + s.h + '.', formula: 'Queremos calcular A_trapézio' },
            { t: 0.35, titulo: 'Duplicamos e giramos 180°', texto: 'Uma cópia idêntica do trapézio gira em torno do ponto médio do lado oblíquo direito.', formula: 'Área conjunta = 2 · A_trapézio' },
            { t: 0.85, titulo: 'Forma-se um paralelogramo (B + b) × h', texto: 'Juntos, os dois trapézios formam um paralelogramo de base (B + b) = ' + (s.B + s.b) + ' e altura ' + s.h + '.', formula: '2 · A = (B + b) · h = ' + ((s.B + s.b) * s.h) },
            { t: 1, titulo: 'Dividimos por 2', texto: 'Como usamos dois trapézios iguais, a área de apenas um deles é a metade.', formula: 'A = (B + b) · h / 2 = ' + hFmt(areaT) + ' u²' }
          ];
        }
        if (f === 'losango') {
          var areaL = (s.B * s.b) / 2;
          return [
            { t: 0, titulo: 'Losango inscrito no retângulo D × d', texto: 'As diagonais D = ' + s.B + ' e d = ' + s.b + ' coincidem com os lados do retângulo envolvente.', formula: 'A_retângulo = D · d = ' + (s.B * s.b) + ' u²' },
            { t: 0.40, titulo: 'Oito triângulos congruentes', texto: 'Os 4 triângulos externos giram 180° ao redor dos lados do losango.', formula: '4 internos = 4 externos' },
            { t: 1, titulo: 'Metade exata do retângulo', texto: 'Os 4 triângulos externos cobrem exatamente os 4 internos: o losango é metade do retângulo D × d!', formula: 'A = D · d / 2 = ' + hFmt(areaL) + ' u²' }
          ];
        }
        // triangulo
        var areaTri = (s.B * s.h) / 2;
        return [
          { t: 0, titulo: 'Triângulo de base B e altura h', texto: 'Qualquer triângulo possui uma base B = ' + s.B + ' e altura perpendicular h = ' + s.h + '.', formula: 'Queremos A_triângulo' },
          { t: 0.40, titulo: 'Duplicamos e giramos 180°', texto: 'Uma cópia congruente gira em torno do ponto médio de um lado formando um paralelogramo.', formula: '2 · A_triângulo = A_paralelogramo = B · h' },
          { t: 0.78, titulo: 'Dividimos por 2', texto: 'A área de um único triângulo é sempre metade de B · h.', formula: 'A = B · h / 2 = ' + hFmt(areaTri) + ' u²' },
          { t: 1, titulo: 'Bônus: vértice paralelo mantém a área', texto: 'Mesmo deslocando o vértice paralelamente à base, h não muda — logo a área continua ' + hFmt(areaTri) + ' u²!', formula: 'A = ' + s.B + ' · ' + s.h + ' / 2 = ' + hFmt(areaTri) + ' u²' }
        ];
      },
      legenda: function (s) {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Figura original</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Peça móvel / cópia</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Altura perpendicular (h)</span>';
      },
      render: function (t, s, g, h) {
        var f = s.figura;
        var B = s.B, b = s.b, hv = s.h;
        desenharMalha(g, h, 24, 24, 412, 248, 22);

        if (f === 'paralelogramo') {
          var shift = 2;
          var esc = Math.min(28, 340 / (B + shift));
          var x0 = (460 - (B + shift) * esc) / 2;
          var y0 = 232;
          var p = h.easeInOut(h.subT(t, 0.15, 0.90));
          function px(x) { return x0 + x * esc; }
          function py(y) { return y0 - y * esc; }

          // Retângulo alvo tracejado
          g.appendChild(h.el('rect', {
            x: px(shift), y: py(hv), width: B * esc, height: hv * esc,
            fill: 'none', stroke: '#16a34a', 'stroke-width': 1.8, 'stroke-dasharray': '5 4', opacity: p
          }));
          // Corpo fixo
          g.appendChild(h.el('polygon', {
            points: h.polyPts([[px(shift), py(0)], [px(B), py(0)], [px(B + shift), py(hv)], [px(shift), py(hv)]]),
            fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2
          }));
          // Triângulo móvel
          var dx = p * B;
          g.appendChild(h.el('polygon', {
            points: h.polyPts([[px(dx), py(0)], [px(shift + dx), py(0)], [px(shift + dx), py(hv)]]),
            fill: 'rgba(124,58,237,0.28)', stroke: '#7c3aed', 'stroke-width': 2
          }));
          // Altura
          g.appendChild(h.el('line', { x1: px(shift), y1: py(0), x2: px(shift), y2: py(hv), stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
          h.txt(g, px(shift) - 8, py(hv / 2) + 4, 'h=' + hv, { fill: '#dc2626', size: 10.5, weight: 800, anchor: 'end' });
          h.txt(g, px(shift + B / 2), py(0) + 18, 'B = ' + B + ' u', { fill: '#1d4ed8', size: 11.5, weight: 800 });
          h.txt(g, 230, 293, 'Área = ' + B + ' · ' + hv + ' = ' + (B * hv) + ' u²', { fill: '#15803d', size: 12.5, weight: 800 });
          return;
        }

        if (f === 'trapezio') {
          var sOff = Math.max(1, Math.round((B - b) / 2));
          var escT = Math.min(25, 360 / (B + b));
          var xT = (460 - (B + b) * escT) / 2;
          var yT = 228;
          function ptx(x) { return xT + x * escT; }
          function pty(y) { return yT - y * escT; }

          var orig = [[0, 0], [B, 0], [sOff + b, hv], [sOff, hv]];
          g.appendChild(h.el('polygon', {
            points: h.polyPts(orig.map(function (pt) { return [ptx(pt[0]), pty(pt[1])]; })),
            fill: 'rgba(37,99,235,0.24)', stroke: '#2563eb', 'stroke-width': 2.2
          }));

          // Cópia gira 180° ao redor do ponto médio do lado direito
          var angT = h.easeInOut(h.subT(t, 0.2, 0.85)) * Math.PI;
          var mx = (B + sOff + b) / 2, my = hv / 2;
          var alphaCopy = h.subT(t, 0.08, 0.28);
          if (alphaCopy > 0.02) {
            var copyPts = orig.map(function (pt) {
              var rp = rotPonto(pt[0], pt[1], mx, my, angT);
              return [ptx(rp[0]), pty(rp[1])];
            });
            g.appendChild(h.el('polygon', {
              points: h.polyPts(copyPts),
              fill: 'rgba(124,58,237,0.26)', stroke: '#7c3aed', 'stroke-width': 2,
              opacity: alphaCopy
            }));
            g.appendChild(h.el('circle', { cx: ptx(mx), cy: pty(my), r: 4, fill: '#dc2626', stroke: '#fff', 'stroke-width': 1.5, opacity: alphaCopy }));
          }

          // Altura
          g.appendChild(h.el('line', { x1: ptx(sOff), y1: pty(0), x2: ptx(sOff), y2: pty(hv), stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
          h.txt(g, ptx(sOff) + 6, pty(hv / 2) + 4, 'h=' + hv, { fill: '#dc2626', size: 10.5, weight: 800, anchor: 'start' });
          h.txt(g, ptx(B / 2), pty(0) + 17, 'B = ' + B, { fill: '#1d4ed8', size: 11, weight: 800 });
          h.txt(g, ptx(sOff + b / 2), pty(hv) - 7, 'b = ' + b, { fill: '#1d4ed8', size: 11, weight: 800 });
          if (angT > 2.6) {
            h.txt(g, ptx(B + b / 2), pty(0) + 17, 'b = ' + b, { fill: '#6d28d9', size: 11, weight: 800 });
          }
          h.txt(g, 230, 293, 'A = (' + B + ' + ' + b + ') · ' + hv + ' / 2 = ' + h.fmt(((B + b) * hv) / 2, 1) + ' u²', { fill: '#15803d', size: 12.2, weight: 800 });
          return;
        }

        if (f === 'losango') {
          var escL = Math.min(28, 320 / B, 195 / b);
          var cxL = 230, cyL = 148;
          var hw = (B / 2) * escL, hh = (b / 2) * escL;
          // Retângulo envolvente
          g.appendChild(h.el('rect', {
            x: cxL - hw, y: cyL - hh, width: hw * 2, height: hh * 2,
            fill: '#f8fafc', stroke: '#334155', 'stroke-width': 1.8, 'stroke-dasharray': '5 4'
          }));
          // Losango interno (4 quadrantes azuis)
          var dPts = [[cxL, cyL - hh], [cxL + hw, cyL], [cxL, cyL + hh], [cxL - hw, cyL]];
          g.appendChild(h.el('polygon', {
            points: h.polyPts(dPts),
            fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb', 'stroke-width': 2.2
          }));
          // Diagonais
          g.appendChild(h.el('line', { x1: cxL - hw, y1: cyL, x2: cxL + hw, y2: cyL, stroke: '#1d4ed8', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }));
          g.appendChild(h.el('line', { x1: cxL, y1: cyL - hh, x2: cxL, y2: cyL + hh, stroke: '#dc2626', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }));

          // 4 triângulos externos giram 180° ao redor dos pontos médios dos 4 lados do losango
          var angL = h.easeInOut(h.subT(t, 0.2, 0.9)) * Math.PI;
          var quads = [
            { p: [[cxL, cyL - hh], [cxL + hw, cyL], [cxL + hw, cyL - hh]], m: [cxL + hw / 2, cyL - hh / 2] },
            { p: [[cxL + hw, cyL], [cxL, cyL + hh], [cxL + hw, cyL + hh]], m: [cxL + hw / 2, cyL + hh / 2] },
            { p: [[cxL, cyL + hh], [cxL - hw, cyL], [cxL - hw, cyL + hh]], m: [cxL - hw / 2, cyL + hh / 2] },
            { p: [[cxL - hw, cyL], [cxL, cyL - hh], [cxL - hw, cyL - hh]], m: [cxL - hw / 2, cyL - hh / 2] }
          ];
          quads.forEach(function (q) {
            var rPts = q.p.map(function (pt) { return rotPonto(pt[0], pt[1], q.m[0], q.m[1], angL); });
            g.appendChild(h.el('polygon', {
              points: h.polyPts(rPts),
              fill: 'rgba(124,58,237,0.28)', stroke: '#7c3aed', 'stroke-width': 1.8
            }));
          });
          h.txt(g, cxL, cyL + hh + 19, 'D = ' + B + ' u', { fill: '#1d4ed8', size: 11.5, weight: 800 });
          h.txt(g, cxL - hw - 10, cyL + 4, 'd = ' + b, { fill: '#dc2626', size: 11.5, weight: 800, anchor: 'end' });
          h.txt(g, 230, 293, 'A = ' + B + ' · ' + b + ' / 2 = ' + h.fmt((B * b) / 2, 1) + ' u²', { fill: '#15803d', size: 12.2, weight: 800 });
          return;
        }

        // triangulo
        var escTr = Math.min(28, 300 / B, 170 / hv);
        var xTr = 120, yTr = 226;
        var shear = Math.sin(h.subT(t, 0.72, 1.0) * Math.PI) * 1.4;
        var apexX = Math.round(B * 0.38) + shear;
        function pxr(x) { return xTr + x * escTr; }
        function pyr(y) { return yTr - y * escTr; }

        var tri = [[0, 0], [B, 0], [apexX, hv]];
        g.appendChild(h.el('polygon', {
          points: h.polyPts(tri.map(function (pt) { return [pxr(pt[0]), pyr(pt[1])]; })),
          fill: 'rgba(37,99,235,0.24)', stroke: '#2563eb', 'stroke-width': 2.2
        }));

        // Cópia girando 180° em torno do ponto médio do lado direito
        var alphaTr = h.subT(t, 0.12, 0.30);
        var angTr = h.easeInOut(h.subT(t, 0.25, 0.68)) * Math.PI;
        if (alphaTr > 0.02) {
          var mxT = (B + apexX) / 2, myT = hv / 2;
          var copyTr = tri.map(function (pt) {
            var rp = rotPonto(pt[0], pt[1], mxT, myT, angTr);
            return [pxr(rp[0]), pyr(rp[1])];
          });
          g.appendChild(h.el('polygon', {
            points: h.polyPts(copyTr),
            fill: 'rgba(124,58,237,0.26)', stroke: '#7c3aed', 'stroke-width': 2,
            opacity: alphaTr
          }));
        }
        // Reta paralela guia quando o vértice desliza
        if (t > 0.70) {
          g.appendChild(h.el('line', { x1: 40, y1: pyr(hv), x2: 420, y2: pyr(hv), stroke: '#16a34a', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }));
        }
        g.appendChild(h.el('line', { x1: pxr(apexX), y1: pyr(0), x2: pxr(apexX), y2: pyr(hv), stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
        h.txt(g, pxr(apexX) - 6, pyr(hv / 2) + 4, 'h=' + hv, { fill: '#dc2626', size: 10.5, weight: 800, anchor: 'end' });
        h.txt(g, pxr(B / 2), pyr(0) + 18, 'B = ' + B + ' u', { fill: '#1d4ed8', size: 11.5, weight: 800 });
        h.txt(g, 230, 293, 'A = ' + B + ' · ' + hv + ' / 2 = ' + h.fmt((B * hv) / 2, 1) + ' u²', { fill: '#15803d', size: 12.2, weight: 800 });
      }
    };

    function hFmt(n) { return D.helpers.fmt(n, 1); }
  });

  /* =========================================================================
     4. π E A RODA DESENROLANDO NA RETA NUMÉRICA
     ========================================================================= */
  D.register('pi-roda', {
    kicker: 'Demonstração Animada • Número Irracional π',
    titulo: 'Roda Desenrolando π Diâmetros',
    subtitulo: 'Uma volta completa de qualquer circunferência sempre cobre 3 diâmetros inteiros mais uma fração fixa (0,14159…).',
    duracaoMs: 5600,
    controles: [
      { id: 'd', label: 'Diâmetro (<strong>d</strong>)', min: 1, max: 4, step: 0.5, value: 2, unit: ' u', casas: 1, cor: 'blue' }
    ],
    etapas: function (s) {
      var C = Math.PI * s.d;
      return [
        { t: 0, titulo: 'Ponto P tocando a origem 0', texto: 'Marcamos um ponto vermelho P na base da roda de diâmetro d = ' + D.helpers.fmt(s.d, 1) + ' u.', formula: 'r = ' + D.helpers.fmt(s.d / 2, 2) + ' u • d = ' + D.helpers.fmt(s.d, 1) + ' u' },
        { t: 0.34, titulo: '1º diâmetro completo (≈ 114,6°)', texto: 'A fita esticada no chão já ultrapassa 1d = ' + D.helpers.fmt(s.d, 1) + ' u.', formula: 'Comprimento desenrolado ≈ 1 · d' },
        { t: 0.66, titulo: '2º diâmetro completo', texto: 'A roda segue girando sem escorregar. Já desenrolou mais de 2d.', formula: 'Comprimento desenrolado ≈ 2 · d' },
        { t: 1, titulo: 'Volta completa: C = π · d!', texto: 'Exatamente após 1 volta (360°), a fita mede 3 diâmetros inteiros + um pequeno trecho de 0,14159… d.', formula: 'C / d = π ≈ 3,1416  ⇒  C ≈ ' + D.helpers.fmt(C, 2) + ' u' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Ponto P e arco percorrido</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1º, 2º e 3º diâmetros</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Extra (0,1416·d)</span>';
    },
    render: function (t, s, g, h) {
      var d = s.d;
      var trackX0 = 56, trackY = 218;
      var pxPerD = 96; // escala visual calibrada em múltiplos de d!
      var R = pxPerD / 2;
      var dist = t * Math.PI * pxPerD;
      var cx = trackX0 + dist;
      var cy = trackY - R;
      var theta = t * 2 * Math.PI; // sentido horário

      // Reta numérica calibrada em múltiplos de d
      g.appendChild(h.el('line', { x1: trackX0 - 16, y1: trackY, x2: 432, y2: trackY, stroke: '#334155', 'stroke-width': 2 }));
      for (var k = 0; k <= 3; k++) {
        var tkX = trackX0 + k * pxPerD;
        g.appendChild(h.el('line', { x1: tkX, y1: trackY - 7, x2: tkX, y2: trackY + 7, stroke: '#334155', 'stroke-width': 1.8 }));
        h.txt(g, tkX, trackY + 23, k === 0 ? '0' : (k + 'd'), { fill: '#1e293b', size: 11.5, weight: 800 });
        if (k > 0) {
          h.txt(g, tkX, trackY + 37, h.fmt(k * d, 1), { fill: '#64748b', size: 9.5, weight: 600 });
        }
      }
      var piX = trackX0 + Math.PI * pxPerD;
      g.appendChild(h.el('line', { x1: piX, y1: trackY - 12, x2: piX, y2: trackY + 12, stroke: '#16a34a', 'stroke-width': 2.2 }));
      h.txt(g, piX, trackY - 17, 'πd ≈ 3,14d', { fill: '#15803d', size: 10.5, weight: 800 });

      // Fita desenrolada no chão (colorida por segmento)
      var cores = ['#2563eb', '#7c3aed', '#0891b2', '#16a34a'];
      var segStart = 0;
      for (var sIdx = 0; sIdx < 4; sIdx++) {
        var segEnd = sIdx < 3 ? (sIdx + 1) * pxPerD : Math.PI * pxPerD;
        if (dist > segStart) {
          var drawEnd = Math.min(dist, segEnd);
          g.appendChild(h.el('line', {
            x1: trackX0 + segStart, y1: trackY, x2: trackX0 + drawEnd, y2: trackY,
            stroke: cores[sIdx], 'stroke-width': 6, 'stroke-linecap': 'butt'
          }));
        }
        segStart = segEnd;
      }

      // Cicloide leve deixada pelo ponto P
      if (t > 0.01) {
        var pathC = '';
        var passos = Math.max(8, Math.round(t * 48));
        for (var i = 0; i <= passos; i++) {
          var u = (i / passos) * t;
          var angU = u * 2 * Math.PI;
          var pxU = trackX0 + u * Math.PI * pxPerD - R * Math.sin(angU);
          var pyU = (trackY - R) + R * Math.cos(angU);
          pathC += (i === 0 ? 'M ' : ' L ') + pxU.toFixed(1) + ' ' + pyU.toFixed(1);
        }
        g.appendChild(h.el('path', { d: pathC, fill: 'none', stroke: '#fca5a5', 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }));
      }

      // Roda
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: 'rgba(219,234,254,0.45)', stroke: '#1d4ed8', 'stroke-width': 2.5 }));
      // Raios cruzados girando
      for (var rIdx = 0; rIdx < 4; rIdx++) {
        var ra = theta + rIdx * (Math.PI / 2);
        g.appendChild(h.el('line', {
          x1: cx, y1: cy,
          x2: cx - R * Math.sin(ra),
          y2: cy + R * Math.cos(ra),
          stroke: rIdx === 0 ? '#dc2626' : '#93c5fd',
          'stroke-width': rIdx === 0 ? 2.4 : 1.2
        }));
      }
      // Diâmetro vertical informativo
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#1e3a8a' }));

      // Ponto P na borda
      var ptX = cx - R * Math.sin(theta);
      var ptY = cy + R * Math.cos(theta);
      g.appendChild(h.el('circle', { cx: ptX, cy: ptY, r: 6, fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 2 }));

      // Texto de topo
      var progD = t * Math.PI;
      h.txt(g, 230, 38, 'Giro: ' + Math.round(t * 360) + '°  •  Avanço: ' + h.fmt(progD, 2) + ' · d = ' + h.fmt(progD * d, 2) + ' u', {
        fill: '#0f172a', size: 12, weight: 800
      });
      h.txt(g, 230, 58, 'A razão C / d não depende do tamanho do raio: sempre dá π ≈ 3,1416!', {
        fill: '#475569', size: 10.5, weight: 600
      });
    }
  });

  /* =========================================================================
     5. ISOMETRIAS CONTÍNUAS — Translação, Rotação, Reflexão e Combinada
     ========================================================================= */
  D.register('isometrias', function (ctx) {
    var op = ctx.op || 'todas';
    ctx.state.tipoIso = (op === 'todas') ? 'translacao' : op;
    ctx.state.angRot = 90;
    ctx.state.eixoRef = 'y';

    var controles = [];
    if (op === 'todas') {
      controles.push({
        tipo: 'opcoes', id: 'tipoIso', label: 'Transformação isométrica', value: 'translacao',
        opcoes: [
          { valor: 'translacao', rotulo: 'Translação' },
          { valor: 'rotacao', rotulo: 'Rotação' },
          { valor: 'reflexao', rotulo: 'Reflexão' }
        ]
      });
    }
    if (op === 'rotacao' || op === 'todas') {
      controles.push({
        tipo: 'opcoes', id: 'angRot', label: 'Ângulo de rotação (anti-horário)', value: 90,
        opcoes: [
          { valor: 90, rotulo: '90°' },
          { valor: 180, rotulo: '180°' },
          { valor: 270, rotulo: '270°' }
        ]
      });
    }
    if (op === 'reflexao' || op === 'todas') {
      controles.push({
        tipo: 'opcoes', id: 'eixoRef', label: 'Eixo espelho', value: 'y',
        opcoes: [
          { valor: 'y', rotulo: 'Eixo Oy' },
          { valor: 'x', rotulo: 'Eixo Ox' }
        ]
      });
    }

    return {
      kicker: 'Demonstração Animada • Isometrias no Plano',
      titulo: op === 'translacao' ? 'Translação Contínua por Vetor' :
              op === 'rotacao' ? 'Rotação Contínua em Torno da Origem' :
              op === 'reflexao' ? 'Reflexão ("Dobra") em Eixo Espelho' :
              op === 'combinada' ? 'Composição de Transformações' :
              'Isometrias: Movimento Preservando Medidas',
      subtitulo: 'Observe o movimento contínuo da figura e confira como lados e ângulos permanecem exatamente congruentes.',
      duracaoMs: 4800,
      controles: controles,
      etapas: function (s) {
        if (s.tipoIso === 'rotacao') {
          var regra = s.angRot === 90 ? '(x, y) → (−y, x)' : (s.angRot === 180 ? '(x, y) → (−x, −y)' : '(x, y) → (y, −x)');
          return [
            { t: 0, titulo: 'Figura original ABC', texto: 'Cada vértice está a uma distância fixa da origem O(0, 0).', formula: 'Giro anti-horário de ' + s.angRot + '°' },
            { t: 0.5, titulo: 'Giro ao longo de arcos concêntricos', texto: 'Os vértices descrevem arcos de circunferência centrados em O.', formula: 'A distância até O não muda!' },
            { t: 1, titulo: 'Posição final A′B′C′', texto: 'A figura girada é congruente à original.', formula: regra }
          ];
        }
        if (s.tipoIso === 'reflexao') {
          var eixoTxt = s.eixoRef === 'y' ? 'eixo vertical Oy' : 'eixo horizontal Ox';
          var regRef = s.eixoRef === 'y' ? '(x, y) → (−x, y)' : '(x, y) → (x, −y)';
          return [
            { t: 0, titulo: 'Figura original em frente ao espelho', texto: 'O ' + eixoTxt + ' atua como linha de simetria (espelho).', formula: 'Distância perpendicular preservada' },
            { t: 0.5, titulo: 'Dobramento sobre o eixo', texto: 'Imagine dobrar o papel exatamente sobre o ' + eixoTxt + ': a figura atravessa para o lado oposto.', formula: 'Orientação é invertida!' },
            { t: 1, titulo: 'Imagem refletida A′B′C′', texto: 'Cada ponto e sua imagem ficam equidistantes do ' + eixoTxt + '.', formula: regRef }
          ];
        }
        if (s.tipoIso === 'combinada') {
          return [
            { t: 0, titulo: 'Posição inicial no 2º quadrante', texto: 'Vamos aplicar duas isometrias seguidas: primeiro translação, depois reflexão em Oy.', formula: 'Etapa 1: (x, y) → (x + 1, y − 3)' },
            { t: 0.5, titulo: 'Após a translação (A′B′C′)', texto: 'O triângulo deslizou 1 unidade para a direita e 3 para baixo.', formula: 'Etapa 2: reflexão no eixo Oy' },
            { t: 1, titulo: 'Após a reflexão (A″B″C″)', texto: 'O resultado final continua congruente à figura original, com orientação invertida.', formula: 'Composição: (x, y) → (−(x + 1), y − 3)' }
          ];
        }
        return [
          { t: 0, titulo: 'Posição inicial ABC', texto: 'Vamos deslocar a figura pelo vetor v = (+5, +3).', formula: '5 para a direita, 3 para cima' },
          { t: 0.5, titulo: 'Todos os pontos andam iguais', texto: 'Os vetores que ligam cada vértice são paralelos e têm o mesmo comprimento.', formula: 'Mesma forma, tamanho e orientação!' },
          { t: 1, titulo: 'Imagem transladada A′B′C′', texto: 'Cada coordenada recebeu (+5, +3).', formula: '(x, y) → (x + 5, y + 3)' }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Original</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Movimento / Imagem</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Vetor / Eixo / Centro</span>';
      },
      render: function (t, s, g, h) {
        var cx = 230, cy = 160, unit = 24;
        var xMin = -6, xMax = 6, yMin = -5, yMax = 5;
        function px(x) { return cx + x * unit; }
        function py(y) { return cy - y * unit; }

        // Malha cartesiana
        for (var gx = xMin; gx <= xMax; gx++) {
          g.appendChild(h.el('line', {
            x1: px(gx), y1: py(yMax), x2: px(gx), y2: py(yMin),
            stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.8 : 0.9
          }));
        }
        for (var gy = yMin; gy <= yMax; gy++) {
          g.appendChild(h.el('line', {
            x1: px(xMin), y1: py(gy), x2: px(xMax), y2: py(gy),
            stroke: gy === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.8 : 0.9
          }));
        }
        h.txt(g, px(xMax) + 8, cy + 4, 'x', { fill: '#334155', size: 10.5, weight: 800, anchor: 'start' });
        h.txt(g, cx + 6, py(yMax) - 4, 'y', { fill: '#334155', size: 10.5, weight: 800, anchor: 'start' });

        function desenharTri(pts, fill, stroke, lbl, opAlpha) {
          g.appendChild(h.el('polygon', {
            points: h.polyPts(pts.map(function (p) { return [px(p[0]), py(p[1])]; })),
            fill: fill, stroke: stroke, 'stroke-width': 2.2, opacity: opAlpha === undefined ? 1 : opAlpha
          }));
          if (lbl) {
            pts.forEach(function (p, i) {
              var nome = ['A', 'B', 'C'][i] + lbl;
              g.appendChild(h.el('circle', { cx: px(p[0]), cy: py(p[1]), r: 3.3, fill: stroke, opacity: opAlpha === undefined ? 1 : opAlpha }));
              h.txt(g, px(p[0]) + (i === 1 ? 8 : -8), py(p[1]) + (i === 2 ? -7 : 12), nome, { fill: stroke, size: 9.5, weight: 800, opacity: opAlpha === undefined ? 1 : opAlpha });
            });
          }
        }

        var tipo = s.tipoIso;
        var e = h.easeInOut(t);

        if (tipo === 'translacao') {
          var base = [[-4, -2], [-2, -2], [-4, 0]];
          var vx = 5, vy = 3;
          desenharTri(base, 'rgba(37,99,235,0.16)', '#2563eb', '', 0.85);
          base.forEach(function (p) {
            g.appendChild(h.el('line', {
              x1: px(p[0]), y1: py(p[1]), x2: px(p[0] + vx * e), y2: py(p[1] + vy * e),
              stroke: '#dc2626', 'stroke-width': 1.5, 'stroke-dasharray': '4 3'
            }));
          });
          var cur = base.map(function (p) { return [p[0] + vx * e, p[1] + vy * e]; });
          desenharTri(cur, 'rgba(124,58,237,0.28)', '#7c3aed', t > 0.05 ? '′' : '');
        } else if (tipo === 'rotacao') {
          var baseR = [[1, 1], [4, 1], [1, 3]];
          var angDeg = s.angRot;
          var angCur = e * angDeg * Math.PI / 180;
          desenharTri(baseR, 'rgba(37,99,235,0.16)', '#2563eb', '', 0.8);
          baseR.forEach(function (p) {
            var rad = Math.hypot(p[0], p[1]) * unit;
            var a0 = Math.atan2(p[1], p[0]) * 180 / Math.PI;
            if (e > 0.02) {
              g.appendChild(h.el('path', {
                d: h.arcPath(cx, cy, rad, a0, a0 + angDeg * e, true),
                fill: 'none', stroke: '#dc2626', 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: 0.75
              }));
            }
          });
          g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 4.5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 1.5 }));
          var curR = baseR.map(function (p) { return rotPonto(p[0], p[1], 0, 0, angCur); });
          desenharTri(curR, 'rgba(124,58,237,0.28)', '#7c3aed', t > 0.05 ? '′' : '');
        } else if (tipo === 'reflexao') {
          var eixo = s.eixoRef || 'y';
          var baseF = eixo === 'y' ? [[1, 1], [4, 1], [2, 4]] : [[-2, 1], [2, 1], [-1, 4]];
          // Destaca espelho
          if (eixo === 'y') {
            g.appendChild(h.el('line', { x1: cx, y1: py(yMax), x2: cx, y2: py(yMin), stroke: '#dc2626', 'stroke-width': 3 }));
          } else {
            g.appendChild(h.el('line', { x1: px(xMin), y1: cy, x2: px(xMax), y2: cy, stroke: '#dc2626', 'stroke-width': 3 }));
          }
          desenharTri(baseF, 'rgba(37,99,235,0.16)', '#2563eb', '', 0.8);
          var mult = h.lerp(1, -1, e);
          var curF = baseF.map(function (p) { return eixo === 'y' ? [p[0] * mult, p[1]] : [p[0], p[1] * mult]; });
          baseF.forEach(function (p, i) {
            g.appendChild(h.el('line', {
              x1: px(p[0]), y1: py(p[1]), x2: px(curF[i][0]), y2: py(curF[i][1]),
              stroke: '#94a3b8', 'stroke-width': 1.2, 'stroke-dasharray': '3 3'
            }));
          });
          desenharTri(curF, 'rgba(124,58,237,0.28)', '#7c3aed', t > 0.5 ? '′' : '');
        } else {
          // combinada: translação (+0.5, -3) depois reflexão Oy
          var baseC = [[-4.5, 1], [-2.5, 1], [-4.5, 3]];
          var p1 = h.easeInOut(h.subT(t, 0, 0.48));
          var p2 = h.easeInOut(h.subT(t, 0.52, 1.0));
          desenharTri(baseC, 'rgba(37,99,235,0.15)', '#2563eb', '', 0.75);
          if (t > 0.48) {
            g.appendChild(h.el('line', { x1: cx, y1: py(yMax), x2: cx, y2: py(yMin), stroke: '#dc2626', 'stroke-width': 2.6, opacity: h.subT(t, 0.48, 0.58) }));
          }
          var step1 = baseC.map(function (p) { return [p[0] + 0.5 * p1, p[1] - 3 * p1]; });
          if (p2 > 0.01) {
            desenharTri(step1, 'rgba(22,163,74,0.14)', '#16a34a', '′', 0.65);
            var mRef = h.lerp(1, -1, p2);
            var step2 = step1.map(function (p) { return [p[0] * mRef, p[1]]; });
            desenharTri(step2, 'rgba(124,58,237,0.28)', '#7c3aed', '″');
          } else {
            desenharTri(step1, 'rgba(22,163,74,0.26)', '#16a34a', t > 0.05 ? '′' : '');
          }
        }
      }
    };
  });

  /* =========================================================================
     6. POLÍGONOS — Soma dos Ângulos Internos (Sᵢ) e Externos (Sₑ = 360°)
     ========================================================================= */
  D.register('poligonos-angulos', {
    kicker: 'Demonstração Animada • Ângulos em Polígonos',
    titulo: 'Por que Sᵢ = (n − 2)·180° e Sₑ = 360°?',
    subtitulo: 'Veja a triangulação interna somando múltiplos de 180° e o encolhimento do polígono juntando os ângulos externos em 1 volta completa.',
    duracaoMs: 5200,
    controles: [
      {
        tipo: 'opcoes', id: 'tipo', label: 'Escolha a prova', value: 'internos',
        opcoes: [
          { valor: 'internos', rotulo: 'Internos (Sᵢ)' },
          { valor: 'externos', rotulo: 'Externos (Sₑ)' }
        ]
      },
      { id: 'n', label: 'Número de lados (<strong>n</strong>)', min: 4, max: 8, step: 1, value: 5, unit: ' lados', cor: 'blue' }
    ],
    etapas: function (s) {
      var n = s.n;
      if (s.tipo === 'externos') {
        return [
          { t: 0, titulo: 'Ângulos externos do ' + n + '-ágono', texto: 'Prolongamos cada lado em um único sentido destacando os ' + n + ' ângulos externos.', formula: 'Cada ângulo externo vale ' + D.helpers.fmt(360 / n, 1) + '°' },
          { t: 0.50, titulo: 'Encolhendo o polígono', texto: 'Os lados encolhem em direção ao centro, mas a abertura de cada setor colorido NÃO muda.', formula: 'Sₑ = ' + n + ' × ' + D.helpers.fmt(360 / n, 1) + '°' },
          { t: 1, titulo: 'Uma volta completa: 360°!', texto: 'Todos os ângulos externos se encaixam perfeitamente em um círculo completo — para QUALQUER polígono convexo!', formula: 'Sₑ = 360° (independe de n!)' }
        ];
      }
      var numTri = n - 2;
      return [
        { t: 0, titulo: 'Polígono convexo de ' + n + ' lados', texto: 'Escolhemos um vértice V₀ e vamos traçar todas as diagonais que partem dele.', formula: 'Diagonais de V₀ = n − 3 = ' + (n - 3) },
        { t: 0.50, titulo: 'Dividindo em triângulos', texto: 'As diagonais repartem o polígono sem sobreposição em (n − 2) triângulos.', formula: numTri + ' triângulos × 180°' },
        { t: 1, titulo: 'Soma total Sᵢ = ' + (numTri * 180) + '°', texto: 'Como cada triângulo soma 180° internamente, a soma total é sempre (n − 2)·180°.', formula: 'Sᵢ = (' + n + ' − 2) · 180° = ' + (numTri * 180) + '°' }
      ];
    },
    render: function (t, s, g, h) {
      var n = s.n;
      var cx = 230, cy = 148;
      var paleta = ['#dbeafe', '#ede9fe', '#dcfce7', '#fef3c7', '#fee2e2', '#cffafe'];
      var coresF = ['#2563eb', '#7c3aed', '#16a34a', '#d97706', '#dc2626', '#0891b2', '#db2777', '#4f46e5'];

      function verts(rad) {
        var arr = [];
        for (var i = 0; i < n; i++) {
          var a = (Math.PI / 2) + (i * 2 * Math.PI) / n;
          arr.push([cx + rad * Math.cos(a), cy - rad * Math.sin(a)]);
        }
        return arr;
      }

      if (s.tipo === 'internos') {
        var R = 104;
        var v = verts(R);
        var numTri = n - 2;
        var diagTotal = n - 3;
        var prog = t * numTri;

        // Preenchimento progressivo dos triângulos
        for (var k = 0; k < numTri; k++) {
          var op = h.clamp(prog - k, 0, 1);
          if (op > 0.02) {
            g.appendChild(h.el('polygon', {
              points: h.polyPts([v[0], v[k + 1], v[k + 2]]),
              fill: paleta[k % paleta.length], stroke: 'none', opacity: op * 0.9
            }));
            var mx = (v[0][0] + v[k + 1][0] + v[k + 2][0]) / 3;
            var my = (v[0][1] + v[k + 1][1] + v[k + 2][1]) / 3;
            h.txt(g, mx, my + 4, '180°', { fill: '#1e293b', size: 10, weight: 800, opacity: op });
          }
        }
        // Contorno do polígono
        g.appendChild(h.el('polygon', {
          points: h.polyPts(v), fill: 'none', stroke: '#1e293b', 'stroke-width': 2.2
        }));
        // Diagonais animadas a partir de V0
        for (var d = 1; d <= diagTotal; d++) {
          var dOp = h.easeInOut(h.subT(t, (d - 1) / numTri, d / numTri));
          if (dOp > 0.02) {
            g.appendChild(h.el('line', {
              x1: v[0][0], y1: v[0][1],
              x2: h.lerp(v[0][0], v[d + 1][0], dOp),
              y2: h.lerp(v[0][1], v[d + 1][1], dOp),
              stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '5 3'
            }));
          }
        }
        g.appendChild(h.el('circle', { cx: v[0][0], cy: v[0][1], r: 5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 1.5 }));
        h.txt(g, v[0][0], v[0][1] - 11, 'V₀', { fill: '#dc2626', size: 11, weight: 800 });

        var triVis = Math.max(0, Math.min(numTri, Math.ceil(prog - 0.05)));
        h.txt(g, 230, 286, triVis + ' × 180° = ' + (triVis * 180) + '°  (final: ' + (numTri * 180) + '°)', {
          fill: '#1d4ed8', size: 12.2, weight: 800
        });
        return;
      }

      // externos: encolhe R de 74 até 0 mantendo tamanho constante dos setores externos
      var shrink = h.easeInOut(h.subT(t, 0.22, 0.90));
      var radCur = h.lerp(72, 0.1, shrink);
      var ve = verts(radCur);
      var wedgeR = 46;

      // Desenha os n setores externos
      for (var i = 0; i < n; i++) {
        var pCur = ve[i];
        var pPrev = ve[(i - 1 + n) % n];
        var pNext = ve[(i + 1) % n];
        var angIn = Math.atan2(-(pNext[1] - pCur[1]), pNext[0] - pCur[0]) * 180 / Math.PI;
        var angExtStart = Math.atan2(-(pCur[1] - pPrev[1]), pCur[0] - pPrev[0]) * 180 / Math.PI;
        var diff = angIn - angExtStart;
        while (diff < 0) diff += 360;
        while (diff > 180) diff -= 360;
        var a0 = diff >= 0 ? angExtStart : angIn;
        var a1 = diff >= 0 ? angIn : angExtStart;

        // Prolongamento do lado
        var er = angExtStart * Math.PI / 180;
        if (radCur > 6) {
          g.appendChild(h.el('line', {
            x1: pCur[0], y1: pCur[1],
            x2: pCur[0] + (wedgeR + 14) * Math.cos(er),
            y2: pCur[1] - (wedgeR + 14) * Math.sin(er),
            stroke: '#64748b', 'stroke-width': 1.2, 'stroke-dasharray': '4 3', opacity: 1 - shrink * 0.7
          }));
        }
        g.appendChild(h.el('path', {
          d: h.wedgePath(pCur[0], pCur[1], wedgeR, a0, a1),
          fill: coresF[i % coresF.length], 'fill-opacity': 0.36,
          stroke: coresF[i % coresF.length], 'stroke-width': 1.8
        }));
      }

      if (radCur > 2) {
        g.appendChild(h.el('polygon', {
          points: h.polyPts(ve), fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': 2
        }));
      } else {
        h.txt(g, cx, cy + 5, '360°', { fill: '#0f172a', size: 16, weight: 800 });
      }
      h.txt(g, 230, 286, shrink > 0.85 ? 'Todos os ângulos externos formam 1 volta = 360°!' : ('Cada ângulo externo = 360° ÷ ' + n + ' = ' + h.fmt(360 / n, 1) + '°'), {
        fill: shrink > 0.85 ? '#15803d' : '#6d28d9', size: 12, weight: 800
      });
    }
  });

  /* =========================================================================
     7. ÂNGULOS NA CIRCUNFERÊNCIA — Prova (β = α/2) e Arco Invariante / 90°
     ========================================================================= */
  D.register('angulos-circunferencia', function (ctx) {
    var op = ctx.op || 'prova';
    ctx.state.modoAng = op === 'semicirculo' ? 'semi' : 'prova';
    ctx.state.alfa = op === 'semicirculo' ? 180 : 110;
    var h = { fmtSimple: function (n) { return D.helpers.fmt(n, 1); } };

    return {
      kicker: 'Demonstração Animada • Ângulos na Circunferência',
      titulo: op === 'semicirculo' ? 'Ângulo Inscrito no Semicírculo & Arco Capaz' : 'Por que o Ângulo Inscrito é Metade do Central?',
      subtitulo: 'Acompanhe a demonstração usando triângulos isósceles de lado igual ao raio R ou deslize o vértice V sobre o arco.',
      duracaoMs: 5600,
      controles: [
        {
          tipo: 'opcoes', id: 'modoAng', label: 'Modo de demonstração', value: ctx.state.modoAng,
          opcoes: [
            { valor: 'prova', rotulo: '1. Prova (β = α/2)' },
            { valor: 'semi', rotulo: '2. Arco Invariante' }
          ]
        },
        { id: 'alfa', label: 'Arco central (<strong>α</strong>)', min: 60, max: 180, step: 10, value: ctx.state.alfa, unit: '°', cor: 'blue' }
      ],
      etapas: function (s) {
        var beta = s.alfa / 2;
        if (s.modoAng === 'semi') {
          return [
            { t: 0, titulo: 'Arco fixo AB = ' + s.alfa + '°', texto: 'O vértice V está sobre o arco maior. O ângulo inscrito mede β = ' + h.fmtSimple(beta) + '°.', formula: 'β = α / 2 = ' + s.alfa + '° / 2 = ' + h.fmtSimple(beta) + '°' },
            { t: 0.50, titulo: 'Deslizando V pela circunferência', texto: 'As cordas VA e VB mudam de tamanho, mas a abertura β NÃO se altera porque o arco AB é fixo!', formula: s.alfa === 180 ? 'Diâmetro ⇒ ângulo sempre RETO (90°)!' : 'Arco invariante: β = ' + h.fmtSimple(beta) + '°' },
            { t: 1, titulo: 'Conclusão', texto: 'Todos os ângulos inscritos que enxergam o mesmo arco são congruentes.', formula: 'β = ' + h.fmtSimple(beta) + '° em todo o arco!' }
          ];
        }
        return [
          { t: 0, titulo: 'Ângulo central α e inscrito β', texto: 'Ambos determinam o mesmo arco AB na circunferência de centro O.', formula: 'α = ' + s.alfa + '° • Queremos provar β = ' + h.fmtSimple(beta) + '°' },
          { t: 0.34, titulo: 'Traçamos o diâmetro por V e O', texto: 'O segmento VD divide β em (β₁ + β₂) e divide α em (α₁ + α₂).', formula: 'β = β₁ + β₂  e  α = α₁ + α₂' },
          { t: 0.68, titulo: 'Dois triângulos isósceles!', texto: 'Como OA = OV = OB = R (raios iguais), os triângulos OVA e OVB têm ângulos da base congruentes.', formula: 'α₁ = 2β₁  e  α₂ = 2β₂ (ângulo externo)' },
          { t: 1, titulo: 'Relação 2 : 1 comprovada!', texto: 'Somando as duas igualdades obtemos α = 2(β₁ + β₂) = 2β.', formula: 'β = α / 2 = ' + s.alfa + '° / 2 = ' + h.fmtSimple(beta) + '°' }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Ângulo central (α)</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Ângulo inscrito (β)</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Raios iguais / Diâmetro</span>';
      },
      render: function (t, s, g, h) {
        var cx = 230, cy = 148, R = 104;
        var alfa = s.alfa;
        var beta = alfa / 2;

        // Pontos A e B simétricos na parte inferior
        var angA = -90 - alfa / 2;
        var angB = -90 + alfa / 2;
        var A = [cx + R * Math.cos(angA * Math.PI / 180), cy - R * Math.sin(angA * Math.PI / 180)];
        var B = [cx + R * Math.cos(angB * Math.PI / 180), cy - R * Math.sin(angB * Math.PI / 180)];

        // Vértice V no arco superior
        var angV = s.modoAng === 'semi' ? h.lerp(150, 30, h.easeInOut(t)) : 106;
        var V = [cx + R * Math.cos(angV * Math.PI / 180), cy - R * Math.sin(angV * Math.PI / 180)];
        var angD = angV + 180;
        var Diam = [cx + R * Math.cos(angD * Math.PI / 180), cy - R * Math.sin(angD * Math.PI / 180)];

        // Circunferência
        g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2 }));
        // Arco AB destacado
        g.appendChild(h.el('path', {
          d: h.arcPath(cx, cy, R, angA, angB, true),
          fill: 'none', stroke: '#2563eb', 'stroke-width': 5, 'stroke-linecap': 'round'
        }));

        if (s.modoAng === 'prova') {
          var pDiam = h.subT(t, 0.22, 0.42);
          var pIso = h.subT(t, 0.50, 0.72);
          // Destaque dos 2 triângulos isósceles
          if (pIso > 0.02) {
            g.appendChild(h.el('polygon', { points: h.polyPts([V, [cx, cy], A]), fill: 'rgba(220,38,38,0.12)', stroke: 'none', opacity: pIso }));
            g.appendChild(h.el('polygon', { points: h.polyPts([V, [cx, cy], B]), fill: 'rgba(22,163,74,0.12)', stroke: 'none', opacity: pIso }));
          }
          if (pDiam > 0.02) {
            g.appendChild(h.el('line', {
              x1: V[0], y1: V[1],
              x2: h.lerp(V[0], Diam[0], pDiam), y2: h.lerp(V[1], Diam[1], pDiam),
              stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '5 3'
            }));
          }
        }

        // Raios OA e OB (ou diâmetro se alfa=180)
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: A[0], y2: A[1], stroke: '#2563eb', 'stroke-width': 2 }));
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: B[0], y2: B[1], stroke: '#2563eb', 'stroke-width': 2 }));

        // Cordas VA e VB
        g.appendChild(h.el('line', { x1: V[0], y1: V[1], x2: A[0], y2: A[1], stroke: '#7c3aed', 'stroke-width': 2.3 }));
        g.appendChild(h.el('line', { x1: V[0], y1: V[1], x2: B[0], y2: B[1], stroke: '#7c3aed', 'stroke-width': 2.3 }));

        // Setor central α
        g.appendChild(h.el('path', {
          d: h.wedgePath(cx, cy, 24, angA, angB),
          fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 1.4
        }));

        // Marcação de ângulo reto no semicírculo
        if (alfa === 180) {
          var u1 = [(A[0] - V[0]) / Math.hypot(A[0] - V[0], A[1] - V[1]), (A[1] - V[1]) / Math.hypot(A[0] - V[0], A[1] - V[1])];
          var u2 = [(B[0] - V[0]) / Math.hypot(B[0] - V[0], B[1] - V[1]), (B[1] - V[1]) / Math.hypot(B[0] - V[0], B[1] - V[1])];
          var sq = 12;
          g.appendChild(h.el('polyline', {
            points: h.polyPts([
              [V[0] + u1[0] * sq, V[1] + u1[1] * sq],
              [V[0] + (u1[0] + u2[0]) * sq, V[1] + (u1[1] + u2[1]) * sq],
              [V[0] + u2[0] * sq, V[1] + u2[1] * sq]
            ]),
            fill: 'none', stroke: '#16a34a', 'stroke-width': 2.2
          }));
        }

        // Pontos e rótulos
        g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 4, fill: '#0f172a' }));
        g.appendChild(h.el('circle', { cx: A[0], cy: A[1], r: 4.5, fill: '#2563eb', stroke: '#fff', 'stroke-width': 1.5 }));
        g.appendChild(h.el('circle', { cx: B[0], cy: B[1], r: 4.5, fill: '#2563eb', stroke: '#fff', 'stroke-width': 1.5 }));
        g.appendChild(h.el('circle', { cx: V[0], cy: V[1], r: 5.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.8 }));

        h.txt(g, cx + 10, cy - 6, 'O', { fill: '#0f172a', size: 10.5, weight: 800, anchor: 'start' });
        h.txt(g, A[0] - 12, A[1] + 12, 'A', { fill: '#1d4ed8', size: 11, weight: 800 });
        h.txt(g, B[0] + 12, B[1] + 12, 'B', { fill: '#1d4ed8', size: 11, weight: 800 });
        h.txt(g, V[0], V[1] - 12, 'V (β=' + h.fmt(beta, 1) + '°)', { fill: '#6d28d9', size: 11, weight: 800 });
        h.txt(g, cx, cy + 44, 'α = ' + alfa + '°', { fill: '#1d4ed8', size: 11.5, weight: 800 });
        h.txt(g, 230, 291, 'β = α ÷ 2 = ' + alfa + '° ÷ 2 = ' + h.fmt(beta, 1) + '°', {
          fill: alfa === 180 ? '#15803d' : '#6d28d9', size: 12.5, weight: 800
        });
      }
    };
  });
})();
