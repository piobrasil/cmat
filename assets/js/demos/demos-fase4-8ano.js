/* =========================================================================
   CMAT 8º Ano — Fase 4: 15 Demonstrações Visuais Animadas de Alta Qualidade
   (Cobrindo 20 módulos do 8º ano com controles interativos, 4 etapas e
    animação contínua em t ∈ [0, 1])
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  /* 1. CONSTRUÇÕES COM COMPASSO — Mediatriz e Bissetriz (mod-01-02) */
  D.register('construcoes-compasso', {
    kicker: 'Demonstração Animada • Régua e Compasso',
    titulo: 'Construção Passo a Passo: Mediatriz e Bissetriz',
    subtitulo: 'Veja cada arco de compasso ser traçado com abertura fixa, revelando os pontos de interseção exatos.',
    duracaoMs: 6400,
    controles: [
      {
        tipo: 'opcoes', id: 'tipoC', label: 'Construção geométrica', value: 'mediatriz',
        opcoes: [
          { valor: 'mediatriz', rotulo: 'Mediatriz de AB' },
          { valor: 'bissetriz', rotulo: 'Bissetriz de AÔB' }
        ]
      }
    ],
    etapas: function (s) {
      if (s.tipoC === 'bissetriz') {
        return [
          { t: 0, titulo: '1. Ângulo inicial AÔB', texto: 'Partimos do vértice O e dos lados OA e OB que definem o ângulo a ser dividido ao meio.', formula: 'Objetivo: dividir AÔB em 2 ângulos congruentes' },
          { t: 0.28, titulo: '2. Primeiro arco centrado em O', texto: 'Com ponta seca em O, traçamos um arco que corta os lados nos pontos P e Q à mesma distância de O.', formula: 'OP = OQ = r' },
          { t: 0.58, titulo: '3. Dois arcos iguais em P e Q', texto: 'Com a mesma abertura, traçamos arcos centrados em P e Q que se cruzam no ponto X no interior do ângulo.', formula: 'PX = QX ⇒ ΔOPX ≡ ΔOQX (LLL)' },
          { t: 0.85, titulo: '4. Semirreta OX — a bissetriz!', texto: 'A semirreta ligando O a X divide o ângulo exatamente ao meio.', formula: 'med(AÔX) = med(XÔB)' }
        ];
      }
      return [
        { t: 0, titulo: '1. Segmento inicial AB', texto: 'Queremos a reta perpendicular a AB que passa exatamente pelo seu ponto médio M.', formula: 'Abertura do compasso: R > AB / 2' },
        { t: 0.26, titulo: '2. Arco centrado em A', texto: 'Fixamos a ponta seca em A com abertura maior que a metade de AB e traçamos o arco azul.', formula: 'Todos os pontos do arco distam R de A' },
        { t: 0.56, titulo: '3. Arco de mesmo raio em B', texto: 'Mantendo exatamente o mesmo raio R, traçamos o arco roxo centrado em B, gerando as interseções P e Q.', formula: 'PA = PB = QA = QB = R (losango APBQ)' },
        { t: 0.84, titulo: '4. Reta PQ — a mediatriz!', texto: 'Unindo P e Q obtemos a mediatriz: perpendicular (90°) e passando pelo ponto médio M de AB.', formula: 'AM = MB  e  PQ ⊥ AB' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Arco 1</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Arco 2</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Reta construída</span>';
    },
    render: function (t, s, g, h) {
      if (s.tipoC === 'bissetriz') {
        var Ox = 78, Oy = 228, L = 275;
        var a1 = 8, a2 = 58, aMid = (a1 + a2) / 2;
        var r1 = 108, r2 = 96;
        var xA = Ox + L * Math.cos(a1 * Math.PI / 180), yA = Oy - L * Math.sin(a1 * Math.PI / 180);
        var xB = Ox + L * Math.cos(a2 * Math.PI / 180), yB = Oy - L * Math.sin(a2 * Math.PI / 180);
        var Px = Ox + r1 * Math.cos(a1 * Math.PI / 180), Py = Oy - r1 * Math.sin(a1 * Math.PI / 180);
        var Qx = Ox + r1 * Math.cos(a2 * Math.PI / 180), Qy = Oy - r1 * Math.sin(a2 * Math.PI / 180);
        // Interseção X sobre a bissetriz
        var dPQ = Math.hypot(Qx - Px, Qy - Py);
        var hX = Math.sqrt(Math.max(1, r2 * r2 - (dPQ / 2) * (dPQ / 2)));
        var mx = (Px + Qx) / 2, my = (Py + Qy) / 2;
        var ux = Math.cos(aMid * Math.PI / 180), uy = -Math.sin(aMid * Math.PI / 180);
        var Xx = mx + hX * ux, Xy = my + hX * uy;

        // Lados do ângulo
        g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: xA, y2: yA, stroke: '#0f172a', 'stroke-width': 2.4 }));
        g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: xB, y2: yB, stroke: '#0f172a', 'stroke-width': 2.4 }));
        g.appendChild(h.el('circle', { cx: Ox, cy: Oy, r: 4, fill: '#0f172a' }));
        h.txt(g, Ox - 14, Oy + 4, 'O', { fill: '#0f172a', size: 12, weight: 800 });
        h.txt(g, xA + 10, yA + 4, 'A', { fill: '#0f172a', size: 12, weight: 800 });
        h.txt(g, xB + 8, yB - 6, 'B', { fill: '#0f172a', size: 12, weight: 800 });

        var p1 = h.easeInOut(h.subT(t, 0.08, 0.32));
        var pLift1 = h.subT(t, 0.32, 0.38);
        var p2 = h.easeInOut(h.subT(t, 0.38, 0.56));
        var pLift2 = h.subT(t, 0.56, 0.62);
        var p3 = h.easeInOut(h.subT(t, 0.62, 0.78));
        var p4 = h.easeInOut(h.subT(t, 0.80, 0.97));
        var tools = h.tools;

        // Arco 1 centrado em O
        if (p1 > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Ox, Oy, r1, a1 - 4, h.lerp(a1 - 4, a2 + 4, p1)), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.2 }));
          if (p1 > 0.3) {
            g.appendChild(h.el('circle', { cx: Px, cy: Py, r: 4, fill: '#2563eb' }));
            h.txt(g, Px + 4, Py + 16, 'P', { fill: '#1d4ed8', size: 11, weight: 800 });
          }
          if (p1 > 0.85) {
            g.appendChild(h.el('circle', { cx: Qx, cy: Qy, r: 4, fill: '#2563eb' }));
            h.txt(g, Qx - 14, Qy - 6, 'Q', { fill: '#1d4ed8', size: 11, weight: 800 });
          }
        }
        // Arco 2 centrado em P
        if (p2 > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Px, Py, r2, 32, h.lerp(32, 86, p2)), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.1, 'stroke-dasharray': '5 3' }));
        }
        // Arco 3 centrado em Q
        if (p3 > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Qx, Qy, r2, -16, h.lerp(-16, 36, p3)), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.1, 'stroke-dasharray': '5 3' }));
          if (p3 > 0.75) {
            g.appendChild(h.el('circle', { cx: Xx, cy: Xy, r: 4.5, fill: '#dc2626' }));
            h.txt(g, Xx + 12, Xy - 6, 'X', { fill: '#b91c1c', size: 12, weight: 800 });
          }
        }
        // Bissetriz OX
        var ex = Ox + L * p4 * ux, ey = Oy + L * p4 * uy;
        if (p4 > 0.01) {
          g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: ex, y2: ey, stroke: '#16a34a', 'stroke-width': 2.8 }));
          if (p4 > 0.5) {
            g.appendChild(h.el('path', { d: h.arcPath(Ox, Oy, 48, a1, aMid), fill: 'none', stroke: '#16a34a', 'stroke-width': 2 }));
            g.appendChild(h.el('path', { d: h.arcPath(Ox, Oy, 56, aMid, a2), fill: 'none', stroke: '#16a34a', 'stroke-width': 2 }));
            h.txt(g, 330, 82, '25° = 25° ✓', { fill: '#15803d', size: 12.5, weight: 800, opacity: h.subT(p4, 0.5, 1) });
          }
        }

        // Ferramentas reais: compasso articulado + régua lisa + lápis
        if (tools) {
          var sO0 = { needle: [Ox, Oy], r: r1, ang: a1 - 4 };
          var sO1 = { needle: [Ox, Oy], r: r1, ang: a2 + 4 };
          var sP0 = { needle: [Px, Py], r: r2, ang: 32 };
          var sP1 = { needle: [Px, Py], r: r2, ang: 86 };
          var sQ0 = { needle: [Qx, Qy], r: r2, ang: -16 };
          var sQ1 = { needle: [Qx, Qy], r: r2, ang: 36 };
          if (t < 0.32) {
            var aNow = h.lerp(a1 - 4, a2 + 4, p1);
            var tipO = tools.arcTip(Ox, Oy, r1, aNow);
            tools.compasso(g, Ox, Oy, tipO[0], tipO[1], { cor: '#2563eb', legLen: 88, opacity: t < 0.08 ? 0.92 : 1 });
          } else if (t < 0.38) {
            var ic1 = tools.interpCompasso(sO1, sP0, pLift1);
            tools.compasso(g, ic1.needle[0], ic1.needle[1], ic1.tip[0], ic1.tip[1], { cor: '#7c3aed', legLen: 88, lift: ic1.lift });
          } else if (t < 0.56) {
            var aNowP = h.lerp(32, 86, p2);
            var tipP = tools.arcTip(Px, Py, r2, aNowP);
            tools.compasso(g, Px, Py, tipP[0], tipP[1], { cor: '#7c3aed', legLen: 88 });
          } else if (t < 0.62) {
            var ic2 = tools.interpCompasso(sP1, sQ0, pLift2);
            tools.compasso(g, ic2.needle[0], ic2.needle[1], ic2.tip[0], ic2.tip[1], { cor: '#7c3aed', legLen: 88, lift: ic2.lift });
          } else if (t < 0.78) {
            var aNowQ = h.lerp(-16, 36, p3);
            var tipQ = tools.arcTip(Qx, Qy, r2, aNowQ);
            tools.compasso(g, Qx, Qy, tipQ[0], tipQ[1], { cor: '#7c3aed', legLen: 88 });
          } else {
            var opR = tools.envelope(h.subT(t, 0.78, 1.0), 0.14, 0.16);
            tools.regua(g, Ox, Oy, Ox + L * ux, Oy + L * uy, { side: 1, margin: 16, graduada: false, width: 22, label: 'régua', opacity: opR });
            if (t >= 0.79 && t <= 0.99) {
              tools.lapis(g, ex, ey, { cor: '#16a34a', angleDeg: -38, opacity: opR, drawing: p4 > 0.01 && p4 < 0.99 });
            }
          }
        }
        h.txt(g, 230, 286, 'Bissetriz divide AÔB (50°) em dois ângulos congruentes de 25°', { fill: '#0f172a', size: 11, weight: 700 });
        return;
      }

      // Mediatriz de AB
      var Ax = 128, Ay = 162, Bx = 332, By = 162, R = 136;
      var dy = Math.sqrt(R * R - 102 * 102);
      var Mx = 230, My = 162, Px2 = Mx, Py2 = My - dy, Qx2 = Mx, Qy2 = My + dy;

      var q1 = h.easeInOut(h.subT(t, 0.08, 0.34));
      var qLift = h.subT(t, 0.34, 0.42);
      var q2 = h.easeInOut(h.subT(t, 0.42, 0.70));
      var q3 = h.easeInOut(h.subT(t, 0.74, 0.96));
      var toolsM = h.tools;

      // Segmento AB
      g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Bx, y2: By, stroke: '#0f172a', 'stroke-width': 2.8 }));
      g.appendChild(h.el('circle', { cx: Ax, cy: Ay, r: 4.5, fill: '#2563eb' }));
      g.appendChild(h.el('circle', { cx: Bx, cy: By, r: 4.5, fill: '#7c3aed' }));
      h.txt(g, Ax - 14, Ay + 4, 'A', { fill: '#1d4ed8', size: 12.5, weight: 800 });
      h.txt(g, Bx + 14, By + 4, 'B', { fill: '#6d28d9', size: 12.5, weight: 800 });

      // Arco 1 centrado em A
      if (q1 > 0.01) {
        g.appendChild(h.el('path', { d: h.arcPath(Ax, Ay, R, -58, h.lerp(-58, 58, q1)), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }));
        var angA = h.lerp(-58, 58, q1) * Math.PI / 180;
        if (q1 < 0.98) {
          g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Ax + R * Math.cos(angA), y2: Ay - R * Math.sin(angA), stroke: '#93c5fd', 'stroke-width': 1.4 }));
        }
      }
      // Arco 2 centrado em B
      if (q2 > 0.01) {
        g.appendChild(h.el('path', { d: h.arcPath(Bx, By, R, 122, h.lerp(122, 238, q2)), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }));
        var angB = h.lerp(122, 238, q2) * Math.PI / 180;
        if (q2 < 0.98) {
          g.appendChild(h.el('line', { x1: Bx, y1: By, x2: Bx + R * Math.cos(angB), y2: By - R * Math.sin(angB), stroke: '#c4b5fd', 'stroke-width': 1.4 }));
        }
        if (q2 > 0.78) {
          g.appendChild(h.el('circle', { cx: Px2, cy: Py2, r: 4.5, fill: '#dc2626' }));
          g.appendChild(h.el('circle', { cx: Qx2, cy: Qy2, r: 4.5, fill: '#dc2626' }));
          h.txt(g, Px2 + 12, Py2 - 4, 'P', { fill: '#b91c1c', size: 11.5, weight: 800 });
          h.txt(g, Qx2 + 12, Qy2 + 12, 'Q', { fill: '#b91c1c', size: 11.5, weight: 800 });
        }
      }
      // Mediatriz PQ + ângulo reto + marcas de congruência
      var yEnd = h.lerp(34, 272, q3);
      if (q3 > 0.01) {
        g.appendChild(h.el('line', { x1: Mx, y1: 34, x2: Mx, y2: yEnd, stroke: '#16a34a', 'stroke-width': 2.8 }));
        var pMarks = h.subT(q3, 0.52, 1.0);
        g.appendChild(h.el('rect', { x: Mx, y: My - 12, width: 12, height: 12, fill: 'none', stroke: '#16a34a', 'stroke-width': 1.8, opacity: pMarks }));
        g.appendChild(h.el('circle', { cx: Mx, cy: My, r: 4, fill: '#16a34a', opacity: pMarks }));
        h.txt(g, Mx - 14, My - 10, 'M', { fill: '#15803d', size: 11.5, weight: 800, opacity: pMarks });
        // Marcas AM = MB
        g.appendChild(h.el('line', { x1: (Ax + Mx) / 2, y1: Ay - 6, x2: (Ax + Mx) / 2, y2: Ay + 6, stroke: '#16a34a', 'stroke-width': 2, opacity: pMarks }));
        g.appendChild(h.el('line', { x1: (Bx + Mx) / 2, y1: Ay - 6, x2: (Bx + Mx) / 2, y2: Ay + 6, stroke: '#16a34a', 'stroke-width': 2, opacity: pMarks }));
      }

      // Ferramentas reais: compasso articulado (A → levanta → B) + régua lisa + lápis
      if (toolsM) {
        var mA1 = { needle: [Ax, Ay], r: R, ang: 58 };
        var mB0 = { needle: [Bx, By], r: R, ang: 122 };
        if (t < 0.34) {
          var tA = toolsM.arcTip(Ax, Ay, R, h.lerp(-58, 58, q1));
          toolsM.compasso(g, Ax, Ay, tA[0], tA[1], { cor: '#2563eb', legLen: 94, opacity: t < 0.08 ? 0.92 : 1 });
        } else if (t < 0.42) {
          var icM = toolsM.interpCompasso(mA1, mB0, qLift);
          toolsM.compasso(g, icM.needle[0], icM.needle[1], icM.tip[0], icM.tip[1], { cor: '#7c3aed', legLen: 94, lift: icM.lift });
        } else if (t < 0.70) {
          var tB = toolsM.arcTip(Bx, By, R, h.lerp(122, 238, q2));
          toolsM.compasso(g, Bx, By, tB[0], tB[1], { cor: '#7c3aed', legLen: 94 });
        } else {
          var opRM = toolsM.envelope(h.subT(t, 0.70, 1.0), 0.14, 0.14);
          toolsM.regua(g, Mx, 272, Mx, 34, { side: -1, margin: 10, graduada: false, width: 22, label: 'régua', opacity: opRM });
          if (t >= 0.72 && t <= 0.99) {
            toolsM.lapis(g, Mx, q3 > 0.01 ? yEnd : 34, { cor: '#16a34a', angleDeg: -32, opacity: opRM, drawing: q3 > 0.01 && q3 < 0.99 });
          }
        }
      }
      h.txt(g, 230, 294, 'Mediatriz PQ: perpendicular a AB (90°) passando pelo ponto médio M', { fill: '#0f172a', size: 10.8, weight: 700 });
    }
  });

  /* 2. DIVISÃO DE POLINÔMIOS NA CHAVE (mod-35-36) */
  D.register('chave-polinomios', {
    kicker: 'Demonstração Animada • Algoritmo da Chave',
    titulo: 'Divisão de Polinômio por Polinômio Passo a Passo',
    subtitulo: 'Acompanhe o ciclo "Divide → Multiplica → Troca o sinal e Soma → Baixa o próximo termo".',
    duracaoMs: 7000,
    controles: [
      {
        tipo: 'opcoes', id: 'casoP', label: 'Exemplo na chave', value: 'exata',
        opcoes: [
          { valor: 'exata', rotulo: '(x² + 5x + 6) ÷ (x + 2)' },
          { valor: 'resto', rotulo: '(2x² + 5x + 1) ÷ (x + 3)' }
        ]
      }
    ],
    etapas: function (s) {
      if (s.casoP === 'resto') {
        return [
          { t: 0, titulo: '1. Armar a chave em ordem decrescente', texto: 'Dividendo 2x² + 5x + 1 à esquerda e divisor x + 3 na chave.', formula: '2x² ÷ x = 2x (1º termo do quociente)' },
          { t: 0.28, titulo: '2. Multiplicar 2x · (x + 3) e trocar os sinais', texto: '2x(x + 3) = 2x² + 6x. Levamos como −2x² − 6x para cancelar 2x².', formula: '(2x² + 5x) − (2x² + 6x) = −x' },
          { t: 0.60, titulo: '3. Baixar +1 e dividir (−x) ÷ x = −1', texto: 'O segundo termo do quociente é −1. Multiplicamos −1(x + 3) = −x − 3 e trocamos os sinais para +x + 3.', formula: '(−x + 1) + (x + 3) = +4' },
          { t: 0.88, titulo: '4. Resto 4 (grau menor que x + 3)', texto: 'Como grau(4) < grau(x + 3), a divisão termina!', formula: '2x² + 5x + 1 = (x + 3)(2x − 1) + 4' }
        ];
      }
      return [
        { t: 0, titulo: '1. Dividir os termos de maior grau', texto: 'Dividimos x² (líder do dividendo) por x (líder do divisor): obtemos x no quociente.', formula: 'x² ÷ x = x' },
        { t: 0.28, titulo: '2. Multiplicar x · (x + 2) e inverter sinais', texto: 'x(x + 2) = x² + 2x. Subtraímos escrevendo −x² − 2x sob o dividendo.', formula: '(x² + 5x) + (−x² − 2x) = 3x' },
        { t: 0.60, titulo: '3. Baixar +6 e repetir: 3x ÷ x = +3', texto: 'Colocamos +3 no quociente, multiplicamos 3(x + 2) = 3x + 6 e trocamos os sinais para −3x − 6.', formula: '(3x + 6) + (−3x − 6) = 0' },
        { t: 0.88, titulo: '4. Divisão exata (resto zero)!', texto: 'Resto 0 confirma que (x + 2) e (x + 3) são fatores de x² + 5x + 6.', formula: 'x² + 5x + 6 = (x + 2)(x + 3)' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Quociente</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Subtração (sinais trocados)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Resto final</span>';
    },
    render: function (t, s, g, h) {
      var resto = s.casoP === 'resto';
      var divd = resto ? '2x²  +  5x  +  1' : 'x²   +  5x  +  6';
      var divr = resto ? 'x + 3' : 'x + 2';
      var q1 = resto ? '2x' : 'x';
      var q2 = resto ? ' − 1' : ' + 3';
      var sub1 = resto ? '−2x²  −  6x' : '−x²   −  2x';
      var rem1 = resto ? '0   −   x   +  1' : '0    +  3x  +  6';
      var sub2 = resto ? '     +   x   +  3' : '     −  3x  −  6';
      var remF = resto ? 'Resto = 4' : 'Resto = 0 (Exata!)';
      var verif = resto ? '2x² + 5x + 1 = (x + 3)(2x − 1) + 4' : 'x² + 5x + 6 = (x + 2)(x + 3)';

      var p1 = h.easeInOut(h.subT(t, 0.08, 0.28));
      var p2 = h.easeInOut(h.subT(t, 0.30, 0.56));
      var p3 = h.easeInOut(h.subT(t, 0.58, 0.82));
      var p4 = h.easeInOut(h.subT(t, 0.82, 1.0));

      // Quadro da chave
      g.appendChild(h.el('rect', { x: 24, y: 24, width: 412, height: 214, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      // Chave L
      g.appendChild(h.el('line', { x1: 268, y1: 44, x2: 268, y2: 92, stroke: '#0f172a', 'stroke-width': 2.5 }));
      g.appendChild(h.el('line', { x1: 268, y1: 92, x2: 414, y2: 92, stroke: '#0f172a', 'stroke-width': 2.5 }));

      // Dividendo e divisor
      h.txt(g, 146, 72, divd, { fill: '#0f172a', size: 15, weight: 800 });
      h.txt(g, 340, 72, divr, { fill: '#0f172a', size: 15, weight: 800 });

      // Passo 1: 1º termo do quociente + seta
      if (p1 > 0.02) {
        g.appendChild(h.el('rect', { x: 278, y: 100, width: 46, height: 28, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.5, opacity: p1 }));
        h.txt(g, 301, 119, q1, { fill: '#1d4ed8', size: 15, weight: 800, opacity: p1 });
      }
      // Passo 2: 1ª subtração e 1º resto
      if (p2 > 0.02) {
        h.txt(g, 124, h.lerp(86, 106, p2), sub1, { fill: '#dc2626', size: 14.5, weight: 800, opacity: p2 });
        g.appendChild(h.el('line', { x1: 52, y1: 116, x2: 248, y2: 116, stroke: '#64748b', 'stroke-width': 1.6, opacity: p2 }));
        if (p2 > 0.5) {
          h.txt(g, 148, 138, rem1, { fill: '#7c3aed', size: 14.5, weight: 800, opacity: h.subT(p2, 0.5, 1) });
        }
      }
      // Passo 3: 2º termo do quociente + 2ª subtração
      if (p3 > 0.02) {
        g.appendChild(h.el('rect', { x: 328, y: 100, width: 64, height: 28, rx: 6, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 1.5, opacity: p3 }));
        h.txt(g, 360, 119, q2, { fill: '#6d28d9', size: 15, weight: 800, opacity: p3 });
        h.txt(g, 148, h.lerp(150, 168, p3), sub2, { fill: '#dc2626', size: 14.5, weight: 800, opacity: p3 });
        g.appendChild(h.el('line', { x1: 96, y1: 178, x2: 248, y2: 178, stroke: '#64748b', 'stroke-width': 1.6, opacity: p3 }));
      }
      // Passo 4: Resto final + prova real
      if (p4 > 0.02) {
        g.appendChild(h.el('rect', { x: 110, y: 188, width: 140, height: 30, rx: 7, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, opacity: p4 }));
        h.txt(g, 180, 208, remF, { fill: '#15803d', size: 13, weight: 800, opacity: p4 });
      }

      // Barra de verificação inferior
      g.appendChild(h.el('rect', { x: 24, y: 252, width: 412, height: 34, rx: 8, fill: '#f1f5f9', stroke: p4 > 0.5 ? '#16a34a' : '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 230, 273, p4 > 0.3 ? 'Prova real: ' + verif : 'Ciclo: Divide líderes → Multiplica → Troca sinais → Soma', {
        fill: p4 > 0.3 ? '#15803d' : '#334155', size: 11.5, weight: 800
      });
    }
  });

  /* 3. PARALELAS E SOMA 180° DO TRIÂNGULO (mod-43-45) */
  D.register('paralelas-triangulo-180', {
    kicker: 'Demonstração Animada • Paralelas e Transversal',
    titulo: 'Alternos Internos Provam que α + β + γ = 180°',
    subtitulo: 'Uma reta paralela à base passando pelo topo transporta α e β para formar meia-volta perfeita.',
    duracaoMs: 6000,
    controles: [
      { id: 'alfa', label: 'Ângulo <strong>α</strong> (esq.)', min: 35, max: 75, step: 5, value: 55, unit: '°', cor: 'blue' },
      { id: 'beta', label: 'Ângulo <strong>β</strong> (dir.)', min: 35, max: 75, step: 5, value: 50, unit: '°', cor: 'purple' }
    ],
    etapas: function (s) {
      var gama = 180 - s.alfa - s.beta;
      return [
        { t: 0, titulo: '1. Triângulo qualquer com ângulos α, β e γ', texto: 'Temos α = ' + s.alfa + '°, β = ' + s.beta + '° e o ângulo superior γ = ' + gama + '°.', formula: 'Queremos provar que α + β + γ = 180°' },
        { t: 0.28, titulo: '2. Traçamos a reta r paralela à base BC', texto: 'Pelo vértice superior A, passa uma única reta r paralela ao lado BC (r ∥ BC).', formula: 'Os lados AB e AC atuam como transversais!' },
        { t: 0.56, titulo: '3. Alternos internos: α e β sobem ao vértice A', texto: 'Pelo teorema das paralelas (padrão "Z"), o ângulo α copia-se à esquerda de γ e β copia-se à direita de γ.', formula: 'α (alterno interno) + γ + β (alterno interno)' },
        { t: 0.86, titulo: '4. Meia-volta completa sobre a reta r!', texto: 'Os três ângulos encaixam sem folga nem sobreposição formando um ângulo raso.', formula: s.alfa + '° + ' + gama + '° + ' + s.beta + '° = 180°' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> α (alterno)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> γ (topo)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> β (alterno)</span>';
    },
    render: function (t, s, g, h) {
      var aDeg = s.alfa, bDeg = s.beta, gDeg = 180 - aDeg - bDeg;
      var Bx = 92, By = 230, Cx = 368, Cy = 230, base = Cx - Bx;
      var tanA = Math.tan(aDeg * Math.PI / 180), tanB = Math.tan(bDeg * Math.PI / 180);
      var dx = base * tanB / (tanA + tanB);
      var alt = Math.min(148, dx * tanA);
      var Ax = Bx + dx, Ay = By - alt;

      var pR = h.easeInOut(h.subT(t, 0.14, 0.36));
      var pMove = h.easeInOut(h.subT(t, 0.40, 0.82));
      var pFin = h.easeInOut(h.subT(t, 0.82, 1.0));

      // Reta paralela à base s (BC) e reta paralela r por A
      g.appendChild(h.el('line', { x1: 36, y1: By, x2: 424, y2: By, stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }));
      if (pR > 0.01) {
        g.appendChild(h.el('line', { x1: h.lerp(Ax, 36, pR), y1: Ay, x2: h.lerp(Ax, 424, pR), y2: Ay, stroke: '#dc2626', 'stroke-width': 2.3 }));
        h.txt(g, 412, Ay - 8, 'r ∥ BC', { fill: '#dc2626', size: 11, weight: 800, anchor: 'end', opacity: pR });
      }

      // Triângulo ABC
      g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, By], [Cx, Cy]]), fill: 'rgba(241,245,249,0.85)', stroke: '#0f172a', 'stroke-width': 2.4 }));

      // Setores fixos nos vértices B, C e A
      var rArc = 34;
      g.appendChild(h.el('path', { d: h.wedgePath(Bx, By, rArc, 0, aDeg), fill: 'rgba(37,99,235,0.28)', stroke: '#2563eb', 'stroke-width': 1.6 }));
      g.appendChild(h.el('path', { d: h.wedgePath(Cx, Cy, rArc, 180 - bDeg, 180), fill: 'rgba(124,58,237,0.28)', stroke: '#7c3aed', 'stroke-width': 1.6 }));
      g.appendChild(h.el('path', { d: h.wedgePath(Ax, Ay, rArc, 180 + aDeg, 360 - bDeg), fill: 'rgba(22,163,74,0.28)', stroke: '#16a34a', 'stroke-width': 1.6 }));

      // Cópias móveis de α e β subindo até A como alternos internos
      if (pMove > 0.02) {
        var cxA = h.lerp(Bx, Ax, pMove), cyA = h.lerp(By, Ay, pMove);
        g.appendChild(h.el('path', { d: h.wedgePath(cxA, cyA, rArc, h.lerp(0, 180, pMove), h.lerp(aDeg, 180 + aDeg, pMove)), fill: 'rgba(37,99,235,0.34)', stroke: '#2563eb', 'stroke-width': 2 }));
        var cxB = h.lerp(Cx, Ax, pMove), cyB = h.lerp(Cy, Ay, pMove);
        g.appendChild(h.el('path', { d: h.wedgePath(cxB, cyB, rArc, h.lerp(180 - bDeg, 360 - bDeg, pMove), h.lerp(180, 360, pMove)), fill: 'rgba(124,58,237,0.34)', stroke: '#7c3aed', 'stroke-width': 2 }));
      }

      // Arco raso de 180° ao final
      if (pFin > 0.05) {
        g.appendChild(h.el('path', { d: h.arcPath(Ax, Ay, rArc + 9, 180, 360), fill: 'none', stroke: '#dc2626', 'stroke-width': 2.2, opacity: pFin }));
        h.txt(g, Ax, Ay - 14, 'α + γ + β = 180°', { fill: '#b91c1c', size: 12, weight: 800, opacity: pFin });
      }

      // Ferramentas reais: esquadro desliza da base BC até A e lápis traça r ∥ BC; transferidor confirma 180°
      if (h.tools) {
        if (t >= 0.06 && t < 0.42) {
          var pSlide = h.easeInOut(h.subT(t, 0.08, 0.16));
          var opEsq = h.tools.envelope(h.subT(t, 0.06, 0.42), 0.16, 0.18);
          var yEsq = h.lerp(By, Ay, pSlide);
          h.tools.esquadro(g, 118, yEsq, 0, { leg1: 112, leg2: 52, flip: 1, opacity: opEsq * 0.85 });
          h.tools.regua(g, 118, By + 18, 118, Ay - 32, { side: -1, graduada: false, width: 16, margin: 12, opacity: opEsq * 0.85 });
          if (pR > 0.02 && pR < 0.99) {
            h.tools.lapis(g, h.lerp(Ax, 424, pR), Ay, { cor: '#dc2626', angleDeg: -42, opacity: opEsq });
          }
        } else if (t >= 0.80) {
          var opTr = h.easeInOut(h.subT(t, 0.80, 0.92)) * 0.56;
          h.tools.transferidor(g, Ax, Ay, 52, 180, { opacity: opTr });
        }
      }

      h.txt(g, Bx + 44, By - 10, 'α=' + aDeg + '°', { fill: '#1d4ed8', size: 10.5, weight: 800 });
      h.txt(g, Cx - 46, Cy - 10, 'β=' + bDeg + '°', { fill: '#6d28d9', size: 10.5, weight: 800 });
      h.txt(g, Ax, Ay + 48, 'γ=' + gDeg + '°', { fill: '#15803d', size: 10.5, weight: 800 });
      h.txt(g, Bx - 12, By + 16, 'B', { fill: '#0f172a', size: 11, weight: 800 });
      h.txt(g, Cx + 12, Cy + 16, 'C', { fill: '#0f172a', size: 11, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 258, width: 412, height: 30, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 277, 'Soma interna: ' + aDeg + '° + ' + bDeg + '° + ' + gDeg + '° = 180° (ângulo raso)', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 4. ARCOS E DESIGUALDADE TRIANGULAR (mod-50-52 e mod-53-54) */
  D.register('triangulo-arcos-existencia', function (ctx) {
    var op = ctx.op || 'construcao';
    ctx.state.cLado = op === 'existencia' ? 4 : 6;
    return {
      kicker: 'Demonstração Animada • Desigualdade Triangular',
      titulo: op === 'existencia' ? 'Condição de Existência: Quando os Arcos NÃO se Cruzam?' : 'Construção de Triângulo com Régua e Compasso (LLL)',
      subtitulo: 'Ajuste o lado c e veja os arcos de compasso centrados nas pontas da base a = 9.',
      duracaoMs: 6000,
      controles: [
        { id: 'cLado', label: 'Lado <strong>c</strong> (com base a = 9 e b = 4)', min: 2, max: 8, step: 1, value: ctx.state.cLado, unit: ' u', cor: 'purple' }
      ],
      etapas: function (s) {
        var c = s.cLado, b = 4, a = 9;
        var ok = (b + c > a);
        var deg = (b + c === a);
        return [
          { t: 0, titulo: '1. Base fixa a = 9', texto: 'Desenhamos o segmento AB de comprimento a = 9. Precisamos posicionar b = 4 (em A) e c = ' + c + ' (em B).', formula: 'a = 9 • b = 4 • c = ' + c },
          { t: 0.30, titulo: '2. Arco de raio b = 4 centrado em A', texto: 'O terceiro vértice C deve estar sobre a circunferência azul de raio 4 a partir de A.', formula: 'Distância AC = 4' },
          { t: 0.62, titulo: '3. Arco de raio c = ' + c + ' centrado em B', texto: 'Traçamos o arco roxo de raio ' + c + ' a partir de B para procurar o ponto de encontro C.', formula: 'b + c = 4 + ' + c + ' = ' + (b + c) + (ok ? ' > 9' : (deg ? ' = 9' : ' < 9')) },
          { t: 0.88, titulo: ok ? '4. Os arcos se cruzam ⇒ Triângulo existe!' : (deg ? '4. Tangentes na reta ⇒ Triângulo achatado!' : '4. Os arcos não se tocam ⇒ Impossível!'), texto: ok ? 'A interseção C fecha o triângulo de lados 9, 4 e ' + c + '.' : 'A soma dos dois lados menores (' + (b + c) + ') não supera a base (9), então não há vértice acima da base.', formula: ok ? '4 + ' + c + ' > 9 ✓ Existe!' : '4 + ' + c + ' ≤ 9 ✗ Não existe triângulo' }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Arco b = 4</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Arco c</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Triângulo fechado</span>';
      },
      render: function (t, s, g, h) {
        var a = 9, b = 4, c = s.cLado;
        var esc = 26, Ax = 113, Ay = 216, Bx = Ax + a * esc, By = Ay;
        var rB = b * esc, rC = c * esc;
        var ok = b + c > a;

        var pBase = h.easeInOut(h.subT(t, 0.0, 0.08));
        var p1 = h.easeInOut(h.subT(t, 0.08, 0.36));
        var pLift = h.subT(t, 0.36, 0.44);
        var p2 = h.easeInOut(h.subT(t, 0.44, 0.72));
        var p3 = h.easeInOut(h.subT(t, 0.74, 1.0));
        var toolsT = h.tools;

        // Base AB (desenhada com régua graduada)
        var bxNow = t < 0.08 ? h.lerp(Ax, Bx, pBase) : Bx;
        g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: bxNow, y2: By, stroke: '#0f172a', 'stroke-width': 3 }));
        g.appendChild(h.el('circle', { cx: Ax, cy: Ay, r: 4.5, fill: '#2563eb' }));
        if (t >= 0.06) g.appendChild(h.el('circle', { cx: Bx, cy: By, r: 4.5, fill: '#7c3aed' }));
        h.txt(g, Ax - 12, Ay + 16, 'A', { fill: '#1d4ed8', size: 11.5, weight: 800 });
        h.txt(g, Bx + 12, By + 16, 'B', { fill: '#6d28d9', size: 11.5, weight: 800 });
        h.txt(g, (Ax + Bx) / 2, Ay + 20, 'Base a = 9', { fill: '#0f172a', size: 11.5, weight: 800 });

        // Arco azul (b = 4)
        var angBEnd = ok ? Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI : 18;
        if (p1 > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Ax, Ay, rB, 0, h.lerp(0, 120, p1)), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }));
          var angB = h.lerp(0, angBEnd, p1);
          g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Ax + rB * Math.cos(angB * Math.PI / 180), y2: Ay - rB * Math.sin(angB * Math.PI / 180), stroke: '#2563eb', 'stroke-width': 2.4 }));
        }
        // Arco roxo (c)
        var angCEnd = ok ? 180 - Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180 / Math.PI : 162;
        if (p2 > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Bx, By, rC, h.lerp(180, 60, p2), 180), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.2, 'stroke-dasharray': '5 3' }));
          var angC = h.lerp(180, angCEnd, p2);
          g.appendChild(h.el('line', { x1: Bx, y1: By, x2: Bx + rC * Math.cos(angC * Math.PI / 180), y2: By - rC * Math.sin(angC * Math.PI / 180), stroke: '#7c3aed', 'stroke-width': 2.4 }));
        }

        // Conclusão
        var Cx = Ax, Cy = Ay;
        if (ok) {
          var dx = (a * a + b * b - c * c) / (2 * a);
          var dy = Math.sqrt(Math.max(0, b * b - dx * dx));
          Cx = Ax + dx * esc; Cy = Ay - dy * esc;
          if (p3 > 0.02) {
            var pAC = h.easeInOut(h.subT(p3, 0.0, 0.45));
            var pBC = h.easeInOut(h.subT(p3, 0.45, 0.90));
            var pFill = h.easeInOut(h.subT(p3, 0.72, 1.0));
            g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, By], [Cx, Cy]]), fill: 'rgba(22,163,74,0.20)', stroke: 'none', opacity: pFill }));
            g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: h.lerp(Ax, Cx, pAC), y2: h.lerp(Ay, Cy, pAC), stroke: '#16a34a', 'stroke-width': 2.6 }));
            if (pBC > 0.01) g.appendChild(h.el('line', { x1: Bx, y1: By, x2: h.lerp(Bx, Cx, pBC), y2: h.lerp(By, Cy, pBC), stroke: '#16a34a', 'stroke-width': 2.6 }));
            g.appendChild(h.el('circle', { cx: Cx, cy: Cy, r: 5, fill: '#16a34a', opacity: Math.min(1, p3 * 2) }));
            h.txt(g, Cx, Cy - 12, 'C (encontro!)', { fill: '#15803d', size: 11.5, weight: 800, opacity: Math.min(1, p3 * 2) });
          }
        } else if (p3 > 0.05) {
          var gapX1 = Ax + rB, gapX2 = Bx - rC;
          if (gapX2 > gapX1 + 2) {
            g.appendChild(h.el('line', { x1: gapX1, y1: Ay - 14, x2: gapX2, y2: Ay - 14, stroke: '#dc2626', 'stroke-width': 2.6, opacity: p3 }));
            h.txt(g, (gapX1 + gapX2) / 2, Ay - 24, 'Folga = ' + (a - b - c) + ' u!', { fill: '#dc2626', size: 11.5, weight: 800, opacity: p3 });
          } else {
            g.appendChild(h.el('circle', { cx: gapX1, cy: Ay, r: 6, fill: '#f59e0b', opacity: p3 }));
            h.txt(g, gapX1, Ay - 18, 'Apenas tangenciam na base (área 0)!', { fill: '#b45309', size: 11, weight: 800, opacity: p3 });
          }
        }

        // Ferramentas reais: régua graduada na base, compasso em A → levanta → compasso em B, régua+lápis fechando AC e BC
        if (toolsT) {
          var sA1 = { needle: [Ax, Ay], r: rB, ang: 120 };
          var sB0 = { needle: [Bx, By], r: rC, ang: 180 };
          if (t < 0.08) {
            toolsT.regua(g, Ax, Ay, Bx, By, { side: 1, margin: 16, graduada: true, tickStep: 13, width: 20, label: 'a = 9', opacity: 0.92 });
            toolsT.lapis(g, bxNow, By, { cor: '#0f172a', angleDeg: -42, drawing: t > 0.01 });
          } else if (t < 0.36) {
            var tipA = toolsT.arcTip(Ax, Ay, rB, h.lerp(0, 120, p1));
            toolsT.compasso(g, Ax, Ay, tipA[0], tipA[1], { cor: '#2563eb', legLen: 88 });
          } else if (t < 0.44) {
            var icT = toolsT.interpCompasso(sA1, sB0, pLift);
            toolsT.compasso(g, icT.needle[0], icT.needle[1], icT.tip[0], icT.tip[1], { cor: '#7c3aed', legLen: 92, lift: icT.lift });
          } else if (t < 0.72) {
            var tipB = toolsT.arcTip(Bx, By, rC, h.lerp(180, 60, p2));
            toolsT.compasso(g, Bx, By, tipB[0], tipB[1], { cor: '#7c3aed', legLen: 92 });
          } else if (ok && t < 0.98) {
            var opEnd = toolsT.envelope(h.subT(t, 0.74, 0.98), 0.12, 0.16);
            if (p3 < 0.45) {
              var qAC = h.easeInOut(h.subT(p3, 0.0, 0.45));
              toolsT.regua(g, Ax, Ay, Cx, Cy, { side: 1, margin: 14, graduada: true, tickStep: 13, width: 19, label: 'b = 4', opacity: opEnd });
              toolsT.lapis(g, h.lerp(Ax, Cx, qAC), h.lerp(Ay, Cy, qAC), { cor: '#16a34a', angleDeg: -40, opacity: opEnd });
            } else {
              var qBC = h.easeInOut(h.subT(p3, 0.45, 0.90));
              toolsT.regua(g, Bx, By, Cx, Cy, { side: -1, margin: 14, graduada: true, tickStep: 13, width: 19, label: 'c = ' + c, opacity: opEnd });
              toolsT.lapis(g, h.lerp(Bx, Cx, qBC), h.lerp(By, Cy, qBC), { cor: '#16a34a', angleDeg: -38, opacity: opEnd });
            }
          }
        }

        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: ok ? '#f0fdf4' : '#fef2f2', stroke: ok ? '#86efac' : '#fca5a5', 'stroke-width': 1.4 }));
        h.txt(g, 230, 276, 'b + c = 4 + ' + c + ' = ' + (b + c) + (ok ? ' > 9  ⇒  Triângulo EXISTE!' : ' ≤ 9  ⇒  NÃO forma triângulo!'), {
          fill: ok ? '#15803d' : '#b91c1c', size: 11.8, weight: 800
        });
      }
    };
  });

  /* 5. DIAGONAIS DOS POLÍGONOS d = n(n−3)/2 (mod-61-62) */
  D.register('diagonais-poligono', {
    kicker: 'Demonstração Animada • Combinatória Geométrica',
    titulo: 'De onde vem a fórmula d = n·(n − 3) / 2?',
    subtitulo: 'Veja as (n − 3) diagonais saindo de um vértice e por que dividimos por 2 ao contar todos os vértices.',
    duracaoMs: 6200,
    controles: [
      { id: 'n', label: 'Número de lados (<strong>n</strong>)', min: 4, max: 8, step: 1, value: 6, unit: ' lados', cor: 'blue' }
    ],
    etapas: function (s) {
      var n = s.n, dv = n - 3, tot = n * dv / 2;
      return [
        { t: 0, titulo: '1. Polígono de n = ' + n + ' vértices', texto: 'Fixamos o vértice V₁. Ele não pode ligar-se a si mesmo nem aos seus 2 vizinhos adjacentes.', formula: 'Excluídos: 3 vértices ⇒ restam (n − 3) = ' + dv },
        { t: 0.30, titulo: '2. Diagonais partindo de V₁', texto: 'De V₁ saem exatamente ' + dv + ' diagonais (em azul) para os vértices não consecutivos.', formula: 'De 1 vértice saem ' + dv + ' diagonais' },
        { t: 0.62, titulo: '3. Repetindo nos n vértices (contagem dupla!)', texto: 'Se somarmos ' + dv + ' para cada um dos ' + n + ' vértices, obtemos ' + (n * dv) + ', mas cada diagonal é contada 2 vezes (ida e volta)!', formula: 'n · (n − 3) = ' + n + ' · ' + dv + ' = ' + (n * dv) + ' (dobro)' },
        { t: 0.88, titulo: '4. Dividimos por 2 ⇒ Total exato!', texto: 'Dividindo por 2 eliminamos as repetições e obtemos as ' + tot + ' diagonais únicas.', formula: 'd = ' + n + '·(' + n + ' − 3) / 2 = ' + tot + ' diagonais' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Diagonais de V₁</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Demais diagonais</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> 3 vértices excluídos</span>';
    },
    render: function (t, s, g, h) {
      var n = s.n, dv = n - 3, tot = n * dv / 2;
      var cx = 165, cy = 148, R = 96;
      var pts = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
        pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
      }

      var p1 = h.easeInOut(h.subT(t, 0.12, 0.44));
      var p2 = h.easeInOut(h.subT(t, 0.46, 0.84));
      var p3 = h.easeInOut(h.subT(t, 0.82, 1.0));

      g.appendChild(h.el('polygon', { points: h.polyPts(pts), fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': 2.2 }));

      // Demais diagonais (i > 0)
      var todas = [];
      for (var a = 0; a < n; a++) {
        for (var b = a + 2; b < n; b++) {
          if (a === 0 && b === n - 1) continue;
          if (a > 0) todas.push([a, b]);
        }
      }
      var showOutras = Math.floor(p2 * todas.length);
      for (var k = 0; k < todas.length; k++) {
        if (k < showOutras || (k === showOutras && p2 > 0.02)) {
          var frac = k < showOutras ? 1 : (p2 * todas.length - showOutras);
          var A = pts[todas[k][0]], B = pts[todas[k][1]];
          g.appendChild(h.el('line', {
            x1: A[0], y1: A[1], x2: h.lerp(A[0], B[0], frac), y2: h.lerp(A[1], B[1], frac),
            stroke: '#7c3aed', 'stroke-width': 1.6, opacity: 0.72
          }));
        }
      }

      // Diagonais de V1 (índice 0)
      for (var j = 2; j <= n - 2; j++) {
        var fj = h.subT(p1, (j - 2) / dv, (j - 1) / dv);
        if (fj > 0.01) {
          g.appendChild(h.el('line', {
            x1: pts[0][0], y1: pts[0][1],
            x2: h.lerp(pts[0][0], pts[j][0], fj), y2: h.lerp(pts[0][1], pts[j][1], fj),
            stroke: '#2563eb', 'stroke-width': 2.4
          }));
        }
      }

      // Vértices (destaca os 3 excluídos em vermelho no início)
      for (var v = 0; v < n; v++) {
        var excl = (v === 0 || v === 1 || v === n - 1);
        g.appendChild(h.el('circle', {
          cx: pts[v][0], cy: pts[v][1], r: v === 0 ? 6 : 4.5,
          fill: v === 0 ? '#2563eb' : (excl && p2 < 0.3 ? '#dc2626' : '#0f172a')
        }));
      }
      h.txt(g, pts[0][0], pts[0][1] - 12, 'V₁', { fill: '#1d4ed8', size: 11.5, weight: 800 });

      // Cartão explicativo à direita
      var rx = 290, ry = 46;
      g.appendChild(h.el('rect', { x: rx, y: ry, width: 152, height: 184, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, rx + 76, ry + 22, 'Contagem (n = ' + n + ')', { fill: '#0f172a', size: 11.5, weight: 800 });
      h.txt(g, rx + 76, ry + 50, 'De cada vértice:', { fill: '#475569', size: 10, weight: 700 });
      h.txt(g, rx + 76, ry + 68, 'n − 3 = ' + dv + ' diag.', { fill: '#1d4ed8', size: 12.5, weight: 800 });
      h.txt(g, rx + 76, ry + 100, 'Nos ' + n + ' vértices:', { fill: '#475569', size: 10, weight: 700, opacity: h.subT(t, 0.4, 0.6) });
      h.txt(g, rx + 76, ry + 118, n + ' × ' + dv + ' = ' + (n * dv) + ' (2×)', { fill: '#6d28d9', size: 12, weight: 800, opacity: h.subT(t, 0.4, 0.6) });
      g.appendChild(h.el('rect', { x: rx + 12, y: ry + 134, width: 128, height: 36, rx: 7, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.8, opacity: p3 }));
      h.txt(g, rx + 76, ry + 157, 'd = ' + (n * dv) + ' ÷ 2 = ' + tot, { fill: '#15803d', size: 12.5, weight: 800, opacity: p3 });

      g.appendChild(h.el('rect', { x: 24, y: 258, width: 412, height: 30, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 277, 'd = n·(n − 3) / 2 = ' + n + '·' + dv + ' / 2 = ' + tot + ' diagonais únicas', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 6. BASE MÉDIA DO TRAPÉZIO (mod-100-102) */
  D.register('trapezio-base-media', {
    kicker: 'Demonstração Animada • Trapézios',
    titulo: 'Por que a Base Média vale (B + b) / 2?',
    subtitulo: 'Duplicando e girando o trapézio 180°, formamos um paralelogramo de base (B + b) — a base média é exatamente a metade!',
    duracaoMs: 6000,
    controles: [
      { id: 'B', label: 'Base maior (<strong>B</strong>)', min: 8, max: 14, step: 1, value: 12, unit: ' u', cor: 'blue' },
      { id: 'b', label: 'Base menor (<strong>b</strong>)', min: 4, max: 8, step: 1, value: 6, unit: ' u', cor: 'purple' }
    ],
    onControlChange: function (id, val, s) {
      if (s.b >= s.B) s.b = Math.max(4, s.B - 2);
    },
    etapas: function (s) {
      var m = (s.B + s.b) / 2;
      return [
        { t: 0, titulo: '1. Trapézio com bases B = ' + s.B + ' e b = ' + s.b, texto: 'Marcamos os pontos médios M e N dos lados não paralelos e traçamos a base média MN.', formula: 'B = ' + s.B + ' • b = ' + s.b },
        { t: 0.30, titulo: '2. Criamos uma cópia congruente e giramos 180°', texto: 'A cópia roxa gira 180° em torno do ponto médio N do lado direito.', formula: 'O lado lateral encaixa perfeitamente!' },
        { t: 0.65, titulo: '3. Forma-se um paralelogramo de largura B + b', texto: 'A base inferior e a superior passam a medir exatamente B + b = ' + (s.B + s.b) + '!', formula: '2 · MN = B + b = ' + (s.B + s.b) },
        { t: 0.90, titulo: '4. Logo, MN = (B + b) / 2!', texto: 'Como as duas bases médias alinhadas medem B + b, cada uma mede exatamente a média aritmética.', formula: 'MN = (' + s.B + ' + ' + s.b + ') / 2 = ' + hFmt(m) }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Trapézio original</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Cópia girada 180°</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Base média MN</span>';
    },
    render: function (t, s, g, h) {
      var B = s.B, b = s.b, mVal = (B + b) / 2;
      var esc = 340 / (B + b + 1.5);
      var x0 = 56, yBot = 208, alt = 112, yTop = yBot - alt;
      var off = (B - b) * esc * 0.35;
      var A = [x0, yBot], Dp = [x0 + B * esc, yBot];
      var Bp = [x0 + off, yTop], Cp = [x0 + off + b * esc, yTop];
      var M = [(A[0] + Bp[0]) / 2, (A[1] + Bp[1]) / 2];
      var N = [(Dp[0] + Cp[0]) / 2, (Dp[1] + Cp[1]) / 2];

      var pRot = h.easeInOut(h.subT(t, 0.20, 0.72));
      var pFin = h.easeInOut(h.subT(t, 0.72, 1.0));
      var ang = pRot * Math.PI;

      // Cópia girada em torno de N
      if (t > 0.14) {
        var orig = [A, Dp, Cp, Bp];
        var rotPts = orig.map(function (p) {
          var dx = p[0] - N[0], dy = p[1] - N[1];
          return [N[0] + dx * Math.cos(ang) - dy * Math.sin(ang), N[1] + dx * Math.sin(ang) + dy * Math.cos(ang)];
        });
        g.appendChild(h.el('polygon', { points: h.polyPts(rotPts), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 2.1, opacity: h.subT(t, 0.14, 0.30) }));
        // Base média da cópia
        var m2 = [N[0] + (M[0] - N[0]) * Math.cos(ang) - (M[1] - N[1]) * Math.sin(ang), N[1] + (M[0] - N[0]) * Math.sin(ang) + (M[1] - N[1]) * Math.cos(ang)];
        g.appendChild(h.el('line', { x1: N[0], y1: N[1], x2: m2[0], y2: m2[1], stroke: '#ea580c', 'stroke-width': 2.6, 'stroke-dasharray': '5 3', opacity: h.subT(t, 0.18, 0.4) }));
      }

      // Trapézio original
      g.appendChild(h.el('polygon', { points: h.polyPts([A, Dp, Cp, Bp]), fill: 'rgba(37,99,235,0.20)', stroke: '#2563eb', 'stroke-width': 2.4 }));
      // Base média MN
      g.appendChild(h.el('line', { x1: M[0], y1: M[1], x2: N[0], y2: N[1], stroke: '#dc2626', 'stroke-width': 3.2 }));
      g.appendChild(h.el('circle', { cx: M[0], cy: M[1], r: 4, fill: '#dc2626' }));
      g.appendChild(h.el('circle', { cx: N[0], cy: N[1], r: 4.5, fill: '#dc2626' }));

      h.txt(g, (A[0] + Dp[0]) / 2, yBot + 18, 'B = ' + B, { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, (Bp[0] + Cp[0]) / 2, yTop - 10, 'b = ' + b, { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, (M[0] + N[0]) / 2, M[1] - 8, 'MN = ' + h.fmt(mVal, 1), { fill: '#b91c1c', size: 11, weight: 800 });

      if (pFin > 0.1) {
        h.txt(g, Dp[0] + (b * esc) / 2, yBot + 18, '+ b = ' + b, { fill: '#6d28d9', size: 11.5, weight: 800, opacity: pFin });
        h.txt(g, 230, 56, '2 · MN = B + b = ' + (B + b) + '  ⇒  MN = ' + h.fmt(mVal, 1), { fill: '#15803d', size: 12.5, weight: 800, opacity: pFin });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Base Média MN = (B + b) / 2 = (' + B + ' + ' + b + ') / 2 = ' + h.fmt(mVal, 1), { fill: '#0f172a', size: 11.8, weight: 800 });
    }
  });

  function hFmt(v) { return String(v).replace('.', ','); }

  /* 7. CONGRUÊNCIA DE TRIÂNGULOS — CONTRAEXEMPLO LLA (mod-123-124) */
  D.register('congruencia-contraexemplo', {
    kicker: 'Demonstração Animada • Casos de Congruência',
    titulo: 'Por que LLA (Lado–Lado–Ângulo) NÃO Garante Congruência?',
    subtitulo: 'Com ângulo α = 32°, lado adjacente c = 10 e lado oposto b = 6, o compasso corta a base em DOIS pontos diferentes!',
    duracaoMs: 6200,
    controles: [
      { id: 'bOp', label: 'Lado oposto (<strong>b</strong>)', min: 6, max: 8, step: 1, value: 6, unit: ' u', cor: 'purple' }
    ],
    etapas: function (s) {
      return [
        { t: 0, titulo: '1. Fixamos o ângulo A = 32° e o lado AB = 10', texto: 'Fixamos um ângulo e um lado adjacente. Falta fechar o terceiro lado BC de medida b = ' + s.bOp + '.', formula: 'Dados LLA: AB = 10, BC = ' + s.bOp + ', Â = 32°' },
        { t: 0.30, titulo: '2. O compasso de raio b = ' + s.bOp + ' gira a partir de B', texto: 'Giramos o segmento de medida ' + s.bOp + ' em torno de B para ver onde ele toca a semirreta inferior.', formula: 'Circunferência de centro B e raio ' + s.bOp },
        { t: 0.62, titulo: '3. Dois pontos de interseção: C₁ e C₂!', texto: 'O arco corta a base em C₁ (triângulo obtusângulo, mais estreito) e C₂ (triângulo acutângulo, mais largo)!', formula: 'Mesmos dados LLA → 2 triângulos NÃO congruentes!' },
        { t: 0.88, titulo: '4. Conclusão: LLA é ambíguo (não é caso)', texto: 'Para garantir unicidade, o ângulo precisa estar ENTRE os dois lados (caso LAL)!', formula: 'LAL ✓ garante unicidade • LLA ✗ é ambíguo' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Triângulo ABC₁ (obtusângulo)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Triângulo ABC₂ (acutângulo)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Arco de raio b</span>';
    },
    render: function (t, s, g, h) {
      var esc = 24, aDeg = 32, rad = aDeg * Math.PI / 180;
      var Ax = 56, Ay = 224;
      var Bx = Ax + 10 * esc * Math.cos(rad), By = Ay - 10 * esc * Math.sin(rad);
      var r = s.bOp * esc;
      var hB = Ay - By;
      var dx = Math.sqrt(Math.max(1, r * r - hB * hB));
      var C1x = Bx - dx, C2x = Bx + dx;

      var pArc = h.easeInOut(h.subT(t, 0.14, 0.56));
      var pSwing = h.easeInOut(h.subT(t, 0.50, 0.88));
      var pFin = h.easeInOut(h.subT(t, 0.82, 1.0));

      // Semirreta base
      g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: 432, y2: Ay, stroke: '#64748b', 'stroke-width': 2 }));
      // Lado AB fixo
      g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Bx, y2: By, stroke: '#0f172a', 'stroke-width': 2.8 }));
      g.appendChild(h.el('path', { d: h.wedgePath(Ax, Ay, 34, 0, aDeg), fill: 'rgba(22,163,74,0.25)', stroke: '#16a34a', 'stroke-width': 1.6 }));
      h.txt(g, Ax + 46, Ay - 8, '32°', { fill: '#15803d', size: 10.5, weight: 800 });

      // Arco do compasso centrado em B
      if (pArc > 0.01) {
        g.appendChild(h.el('path', { d: h.arcPath(Bx, By, r, 210, h.lerp(210, 330, pArc)), fill: 'none', stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
      }

      // Triângulo 1 (obtusângulo, C1)
      if (pArc > 0.35) {
        var op1 = h.subT(pArc, 0.35, 0.75);
        g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, By], [C1x, Ay]]), fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2.2, opacity: op1 }));
        g.appendChild(h.el('circle', { cx: C1x, cy: Ay, r: 4.5, fill: '#2563eb', opacity: op1 }));
        h.txt(g, C1x, Ay + 16, 'C₁', { fill: '#1d4ed8', size: 11.5, weight: 800, opacity: op1 });
      }

      // Pêndulo animado de C1 até C2 + Triângulo 2
      if (pSwing > 0.01) {
        var ang1 = Math.atan2(By - Ay, C1x - Bx), ang2 = Math.atan2(By - Ay, C2x - Bx);
        var angNow = h.lerp(ang1, ang2, pSwing);
        var px = Bx + r * Math.cos(angNow), py = By - r * Math.sin(angNow);
        g.appendChild(h.el('line', { x1: Bx, y1: By, x2: px, y2: py, stroke: '#7c3aed', 'stroke-width': 2.6 }));
        g.appendChild(h.el('circle', { cx: px, cy: py, r: 4.5, fill: '#7c3aed' }));
        if (pSwing > 0.85) {
          var op2 = h.subT(pSwing, 0.85, 1);
          g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, By], [C2x, Ay]]), fill: 'rgba(124,58,237,0.16)', stroke: '#7c3aed', 'stroke-width': 2.2, opacity: op2 }));
          h.txt(g, C2x, Ay + 16, 'C₂', { fill: '#6d28d9', size: 11.5, weight: 800, opacity: op2 });
        }
      }

      g.appendChild(h.el('circle', { cx: Ax, cy: Ay, r: 4, fill: '#0f172a' }));
      g.appendChild(h.el('circle', { cx: Bx, cy: By, r: 4.5, fill: '#dc2626' }));
      h.txt(g, Ax - 12, Ay + 14, 'A', { fill: '#0f172a', size: 11, weight: 800 });
      h.txt(g, Bx, By - 12, 'B (c = 10)', { fill: '#0f172a', size: 11, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#fef2f2', stroke: pFin > 0.3 ? '#dc2626' : '#fca5a5', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, 'ΔABC₁ ≠ ΔABC₂ mesmo com mesmos (c=10, b=' + s.bOp + ', Â=32°) ⇒ LLA não garante!', { fill: '#b91c1c', size: 10.8, weight: 800 });
    }
  });

  /* 8. PONTOS NOTÁVEIS BICO (mod-127-128, mod-129-130, mod-131) */
  D.register('pontos-notaveis-bico', function (ctx) {
    var op = ctx.op || 'bi';
    var modoIni = op === 'co' ? 'circuncentro' : (op === 'compasso' ? 'ortocentro' : 'baricentro');
    ctx.state.ponto = modoIni;
    var tit = {
      bi: 'Baricentro (Medianas) e Incentro (Bissetrizes)',
      co: 'Circuncentro (Mediatrizes) e Ortocentro (Alturas)',
      compasso: 'Pontos Notáveis no Triângulo: Todos os 4 Centros (BICO)'
    };
    return {
      kicker: 'Demonstração Animada • Pontos Notáveis (BICO)',
      titulo: tit[op] || tit.bi,
      subtitulo: 'Veja as 3 cevianas serem traçadas uma a uma e se encontrarem exatamente em um único ponto notável.',
      duracaoMs: 6200,
      controles: [
        {
          tipo: 'opcoes', id: 'ponto', label: 'Ponto notável', value: modoIni,
          opcoes: [
            { valor: 'baricentro', rotulo: 'Baricentro (G)' },
            { valor: 'incentro', rotulo: 'Incentro (I)' },
            { valor: 'circuncentro', rotulo: 'Circuncentro (O)' },
            { valor: 'ortocentro', rotulo: 'Ortocentro (H)' }
          ]
        }
      ],
      etapas: function (s) {
        var map = {
          baricentro: ['Medianas (vértice ao ponto médio)', 'Baricentro G — centro de gravidade', 'Divide cada mediana na razão 2 : 1'],
          incentro: ['Bissetrizes internas dos 3 ângulos', 'Incentro I — centro da circunferência inscrita', 'Equidistante dos 3 lados do triângulo'],
          circuncentro: ['Mediatrizes (perpendiculares nos pontos médios)', 'Circuncentro O — centro da circunscrita', 'Equidistante dos 3 vértices (OA = OB = OC)'],
          ortocentro: ['Alturas (perpendiculares aos lados opostos)', 'Ortocentro H — encontro das 3 alturas', 'Fica interno no triângulo acutângulo']
        };
        var info = map[s.ponto] || map.baricentro;
        return [
          { t: 0, titulo: '1. Triângulo ABC de referência', texto: 'Vamos traçar uma a uma as 3 linhas notáveis: ' + info[0] + '.', formula: info[0] },
          { t: 0.28, titulo: '2. Traçamos a 1ª e a 2ª linha notável', texto: 'As duas primeiras linhas já determinam um único ponto de cruzamento.', formula: '2 linhas definem a interseção' },
          { t: 0.62, titulo: '3. A 3ª linha passa EXATAMENTE pelo mesmo ponto!', texto: 'A terceira linha confirma a concorrência exata no ponto notável.', formula: info[1] },
          { t: 0.88, titulo: '4. Propriedade geométrica fundamental', texto: info[2] + '.', formula: info[1] + ' ✓' }
        ];
      },
      legenda: function (s) {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1ª e 2ª linhas</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 3ª linha (concorrência)</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> ' + (s.ponto === 'baricentro' ? 'Baricentro G' : s.ponto === 'incentro' ? 'Incentro I' : s.ponto === 'circuncentro' ? 'Circuncentro O' : 'Ortocentro H') + '</span>';
      },
      render: function (t, s, g, h) {
        var A = [212, 46], B = [98, 224], C = [356, 224];
        var ab = Math.hypot(B[0] - A[0], B[1] - A[1]);
        var bc = Math.hypot(C[0] - B[0], C[1] - B[1]);
        var ca = Math.hypot(A[0] - C[0], A[1] - C[1]);
        var per = ab + bc + ca;
        var mAB = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        var mBC = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
        var mCA = [(C[0] + A[0]) / 2, (C[1] + A[1]) / 2];

        // Centros exatos
        var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        var I = [(bc * A[0] + ca * B[0] + ab * C[0]) / per, (bc * A[1] + ca * B[1] + ab * C[1]) / per];
        var rIn = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / per;
        // Circuncentro O
        var D2 = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
        var Ox = ((A[0] * A[0] + A[1] * A[1]) * (B[1] - C[1]) + (B[0] * B[0] + B[1] * B[1]) * (C[1] - A[1]) + (C[0] * C[0] + C[1] * C[1]) * (A[1] - B[1])) / D2;
        var Oy = ((A[0] * A[0] + A[1] * A[1]) * (C[0] - B[0]) + (B[0] * B[0] + B[1] * B[1]) * (A[0] - C[0]) + (C[0] * C[0] + C[1] * C[1]) * (B[0] - A[0])) / D2;
        var O = [Ox, Oy], rCirc = Math.hypot(A[0] - Ox, A[1] - Oy);
        // Ortocentro H = A + B + C - 2O
        var H = [A[0] + B[0] + C[0] - 2 * Ox, A[1] + B[1] + C[1] - 2 * Oy];

        function proj(P, U, V) {
          var ux = V[0] - U[0], uy = V[1] - U[1];
          var k = ((P[0] - U[0]) * ux + (P[1] - U[1]) * uy) / (ux * ux + uy * uy);
          return [U[0] + k * ux, U[1] + k * uy];
        }

        var lines = [], centro = G, letra = 'G';
        if (s.ponto === 'baricentro') {
          lines = [[A, mBC], [B, mCA], [C, mAB]]; centro = G; letra = 'G';
        } else if (s.ponto === 'incentro') {
          // Pontos onde as bissetrizes tocam lados opostos
          var dA = [(ca * B[0] + ab * C[0]) / (ca + ab), (ca * B[1] + ab * C[1]) / (ca + ab)];
          var dB = [(ab * C[0] + bc * A[0]) / (ab + bc), (ab * C[1] + bc * A[1]) / (ab + bc)];
          var dC = [(bc * A[0] + ca * B[0]) / (bc + ca), (bc * A[1] + ca * B[1]) / (bc + ca)];
          lines = [[A, dA], [B, dB], [C, dC]]; centro = I; letra = 'I';
        } else if (s.ponto === 'circuncentro') {
          lines = [[mBC, O], [mCA, O], [mAB, O]]; centro = O; letra = 'O';
        } else {
          lines = [[A, proj(A, B, C)], [B, proj(B, A, C)], [C, proj(C, A, B)]]; centro = H; letra = 'H';
        }

        var p1 = h.easeInOut(h.subT(t, 0.08, 0.34));
        var p2 = h.easeInOut(h.subT(t, 0.30, 0.56));
        var p3 = h.easeInOut(h.subT(t, 0.56, 0.80));
        var p4 = h.easeInOut(h.subT(t, 0.80, 1.0));

        // Triângulo
        g.appendChild(h.el('polygon', { points: h.polyPts([A, B, C]), fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': 2.4 }));

        // Círculo inscrito ou circunscrito na etapa 4 (traçado com compasso!)
        if (p4 > 0.02 && s.ponto === 'incentro') {
          g.appendChild(h.el('circle', { cx: I[0], cy: I[1], r: rIn, fill: 'rgba(22,163,74,0.12)', stroke: 'none', opacity: h.subT(p4, 0.7, 1) }));
          g.appendChild(h.el('path', { d: h.arcPath(I[0], I[1], rIn, 0, h.lerp(0, 359.5, p4)), fill: 'none', stroke: '#16a34a', 'stroke-width': 2.1 }));
        }
        if (p4 > 0.02 && s.ponto === 'circuncentro') {
          g.appendChild(h.el('path', { d: h.arcPath(O[0], O[1], rCirc, 0, h.lerp(0, 359.5, p4)), fill: 'none', stroke: '#16a34a', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
        }

        // 3 linhas notáveis crescendo progressivamente
        var ps = [p1, p2, p3];
        var cols = ['#2563eb', '#2563eb', '#7c3aed'];
        var activeIdx = -1;
        for (var i = 0; i < 3; i++) {
          if (ps[i] > 0.01) {
            var P0 = lines[i][0], P1 = lines[i][1];
            g.appendChild(h.el('line', {
              x1: P0[0], y1: P0[1], x2: h.lerp(P0[0], P1[0], ps[i]), y2: h.lerp(P0[1], P1[1], ps[i]),
              stroke: cols[i], 'stroke-width': 2.2, 'stroke-dasharray': s.ponto === 'circuncentro' ? '5 3' : 'none'
            }));
            if (ps[i] < 0.99 && activeIdx === -1) activeIdx = i;
          }
        }

        // Ponto notável
        if (p2 > 0.85) {
          var opC = h.subT(t, 0.50, 0.68);
          g.appendChild(h.el('circle', { cx: centro[0], cy: centro[1], r: 5 + p4 * 2, fill: '#dc2626', opacity: opC }));
          h.txt(g, centro[0] + 13, centro[1] - 8, letra, { fill: '#b91c1c', size: 13, weight: 800, opacity: opC });
        }

        // Ferramentas reais: régua / esquadro + lápis nas 3 linhas; compasso nas circunferências (Incentro / Circuncentro)
        if (h.tools) {
          if (t < 0.80 && activeIdx >= 0) {
            var L0 = lines[activeIdx][0], L1 = lines[activeIdx][1];
            var pa = ps[activeIdx];
            var lx = h.lerp(L0[0], L1[0], pa), ly = h.lerp(L0[1], L1[1], pa);
            var usaEsquadro = (s.ponto === 'circuncentro' || s.ponto === 'ortocentro');
            if (usaEsquadro) {
              var ladosRef = [[B, C], [C, A], [A, B]][activeIdx];
              var angSide = Math.atan2(-(ladosRef[1][1] - ladosRef[0][1]), ladosRef[1][0] - ladosRef[0][0]) * 180 / Math.PI;
              var footPt = (s.ponto === 'circuncentro') ? L0 : L1;
              h.tools.esquadro(g, footPt[0], footPt[1], angSide, { leg1: 60, leg2: 46, flip: 1, opacity: 0.78 });
            } else {
              h.tools.regua(g, L0[0], L0[1], L1[0], L1[1], { side: 1, margin: 12, graduada: false, width: 17, opacity: 0.76 });
            }
            h.tools.lapis(g, lx, ly, { cor: cols[activeIdx], angleDeg: -42, opacity: 0.95 });
          } else if (t >= 0.80 && t < 0.99) {
            var opCp = h.tools.envelope(h.subT(t, 0.80, 0.99), 0.14, 0.16);
            if (s.ponto === 'incentro') {
              var tipI = h.tools.arcTip(I[0], I[1], rIn, h.lerp(0, 359.5, p4));
              h.tools.compasso(g, I[0], I[1], tipI[0], tipI[1], { cor: '#16a34a', legLen: 82, opacity: opCp });
            } else if (s.ponto === 'circuncentro') {
              var tipO = h.tools.arcTip(O[0], O[1], rCirc, h.lerp(0, 359.5, p4));
              h.tools.compasso(g, O[0], O[1], tipO[0], tipO[1], { cor: '#16a34a', legLen: 96, opacity: opCp });
            }
          }
        }

        h.txt(g, A[0], A[1] - 10, 'A', { fill: '#0f172a', size: 11.5, weight: 800 });
        h.txt(g, B[0] - 12, B[1] + 14, 'B', { fill: '#0f172a', size: 11.5, weight: 800 });
        h.txt(g, C[0] + 12, C[1] + 14, 'C', { fill: '#0f172a', size: 11.5, weight: 800 });

        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
        var foot = s.ponto === 'baricentro' ? 'Baricentro G: encontro das 3 medianas (razão 2 : 1)' :
                   s.ponto === 'incentro' ? 'Incentro I: encontro das 3 bissetrizes (centro da inscrita)' :
                   s.ponto === 'circuncentro' ? 'Circuncentro O: encontro das 3 mediatrizes (centro da circunscrita)' :
                   'Ortocentro H: encontro das 3 alturas perpendiculares';
        h.txt(g, 230, 276, foot, { fill: '#0f172a', size: 11, weight: 800 });
      }
    };
  });

  /* 9. FRAÇÃO GERATRIZ DE DÍZIMA PERIÓDICA (mod-04-05) */
  D.register('geratriz-dizima', {
    kicker: 'Demonstração Animada • Números Racionais',
    titulo: 'Eliminação da Cauda Infinita: Achando a Geratriz',
    subtitulo: 'Veja como multiplicar por 10 (ou 100) alinha exatamente a parte periódica para cancelá-la na subtração.',
    duracaoMs: 6400,
    controles: [
      {
        tipo: 'opcoes', id: 'diz', label: 'Escolha a dízima', value: '07',
        opcoes: [
          { valor: '07', rotulo: '0,777...' },
          { valor: '023', rotulo: '0,232323...' },
          { valor: '14', rotulo: '1,444...' }
        ]
      }
    ],
    etapas: function (s) {
      var cfg = {
        '07': { x: '0,777...', mul: 10, mx: '7,777...', coef: 9, num: 7, res: '7/9' },
        '023': { x: '0,232323...', mul: 100, mx: '23,232323...', coef: 99, num: 23, res: '23/99' },
        '14': { x: '1,444...', mul: 10, mx: '14,444...', coef: 9, num: 13, res: '13/9' }
      }[s.diz] || { x: '0,777...', mul: 10, mx: '7,777...', coef: 9, num: 7, res: '7/9' };
      return [
        { t: 0, titulo: '1. Chamamos a dízima de x', texto: 'Definimos x = ' + cfg.x + '. A cauda periódica é infinita.', formula: 'x = ' + cfg.x },
        { t: 0.28, titulo: '2. Multiplicamos por ' + cfg.mul + ' para deslocar 1 período', texto: 'A vírgula anda para a direita e a parte decimal continua idêntica à de x!', formula: cfg.mul + 'x = ' + cfg.mx },
        { t: 0.60, titulo: '3. Subtraímos as duas equações', texto: 'As duas caudas infinitas idênticas se ANULAM completamente! Sobra apenas um número inteiro.', formula: cfg.mul + 'x − x = ' + cfg.coef + 'x = ' + cfg.num },
        { t: 0.88, titulo: '4. Isolamos x ⇒ Fração geratriz!', texto: 'Dividindo por ' + cfg.coef + ', encontramos a fração geratriz exata.', formula: 'x = ' + cfg.res + ' = ' + cfg.x }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Equação multiplicada</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Cauda infinita cancelada</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Fração geratriz</span>';
    },
    render: function (t, s, g, h) {
      var cfg = {
        '07': { int0: '0', per: ',777...', mul: 10, int1: '7', coef: 9, num: 7, res: '7 / 9' },
        '023': { int0: '0', per: ',2323...', mul: 100, int1: '23', coef: 99, num: 23, res: '23 / 99' },
        '14': { int0: '1', per: ',444...', mul: 10, int1: '14', coef: 9, num: 13, res: '13 / 9' }
      }[s.diz] || { int0: '0', per: ',777...', mul: 10, int1: '7', coef: 9, num: 7, res: '7 / 9' };

      var p1 = h.easeInOut(h.subT(t, 0.14, 0.42));
      var p2 = h.easeInOut(h.subT(t, 0.46, 0.76));
      var p3 = h.easeInOut(h.subT(t, 0.78, 1.0));

      g.appendChild(h.el('rect', { x: 28, y: 26, width: 404, height: 210, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));

      // Linha superior: mul*x = int1,per (aparece em p1)
      if (p1 > 0.02) {
        var y1 = h.lerp(116, 72, p1);
        h.txt(g, 118, y1, cfg.mul + 'x  =', { fill: '#1d4ed8', size: 17, weight: 800, anchor: 'end', opacity: p1 });
        h.txt(g, 198, y1, cfg.int1, { fill: '#1d4ed8', size: 17, weight: 800, anchor: 'end', opacity: p1 });
        h.txt(g, 200, y1, cfg.per, { fill: '#dc2626', size: 17, weight: 800, anchor: 'start', opacity: p1 * (1 - p2 * 0.55) });
      }

      // Linha do meio: x = int0,per
      h.txt(g, 118, 116, (p1 > 0.3 ? '−   x  =' : 'x  ='), { fill: '#0f172a', size: 17, weight: 800, anchor: 'end' });
      h.txt(g, 198, 116, cfg.int0, { fill: '#0f172a', size: 17, weight: 800, anchor: 'end' });
      h.txt(g, 200, 116, cfg.per, { fill: '#dc2626', size: 17, weight: 800, anchor: 'start', opacity: 1 - p2 * 0.55 });

      // Caixa de cancelamento sobre as caudas infinitas
      if (p2 > 0.04) {
        g.appendChild(h.el('rect', { x: 198, y: 50, width: 102, height: 78, rx: 6, fill: 'rgba(220,38,38,0.12)', stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '4 3', opacity: p2 }));
        g.appendChild(h.el('line', { x1: 204, y1: 120, x2: h.lerp(204, 294, p2), y2: h.lerp(120, 56, p2), stroke: '#dc2626', 'stroke-width': 2.8 }));
        h.txt(g, 356, 94, 'ANULA! (= 0)', { fill: '#dc2626', size: 11.5, weight: 800, opacity: p2 });

        // Traço da subtração e resultado coef*x = num
        g.appendChild(h.el('line', { x1: 54, y1: 134, x2: 310, y2: 134, stroke: '#334155', 'stroke-width': 2, opacity: p2 }));
        h.txt(g, 118, 166, cfg.coef + 'x  =', { fill: '#6d28d9', size: 18, weight: 800, anchor: 'end', opacity: p2 });
        h.txt(g, 198, 166, String(cfg.num), { fill: '#6d28d9', size: 18, weight: 800, anchor: 'end', opacity: p2 });
        h.txt(g, 208, 166, '+ 0', { fill: '#94a3b8', size: 14, weight: 700, anchor: 'start', opacity: p2 });
      }

      // Fração geratriz final
      if (p3 > 0.02) {
        g.appendChild(h.el('rect', { x: 124, y: 182, width: 212, height: 42, rx: 9, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2, opacity: p3 }));
        h.txt(g, 230, 209, 'x = ' + cfg.res + '  ✓', { fill: '#15803d', size: 17, weight: 800, opacity: p3 });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, cfg.int0 + cfg.per + ' = ' + cfg.res + ' (multiplicando por ' + cfg.mul + ' e subtraindo x)', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 10. ESCALAS k, k² e k³ (mod-59-60) */
  D.register('escalas-k-k2-k3', {
    kicker: 'Demonstração Animada • Proporcionalidade em 1D, 2D e 3D',
    titulo: 'Dobrar o Lado (k) Multiplica Área por k² e Volume por k³!',
    subtitulo: 'Ajuste o fator de escala k e veja os quadrados (2D) e cubos unitários (3D) se multiplicarem.',
    duracaoMs: 6000,
    controles: [
      { id: 'k', label: 'Fator de escala (<strong>k</strong>)', min: 2, max: 3, step: 1, value: 2, unit: '×', cor: 'blue' }
    ],
    etapas: function (s) {
      var k = s.k;
      return [
        { t: 0, titulo: '1. Escala 1D (Comprimento × ' + k + ')', texto: 'Multiplicando o segmento por k = ' + k + ', o comprimento fica ' + k + ' vezes maior.', formula: 'L′ = ' + k + ' · L' },
        { t: 0.30, titulo: '2. Escala 2D (Área × ' + (k * k) + ')', texto: 'Ao multiplicar base E altura por ' + k + ', cabem ' + k + ' × ' + k + ' = ' + (k * k) + ' quadrados unitários!', formula: 'A′ = k² · A = ' + (k * k) + ' · A' },
        { t: 0.65, titulo: '3. Escala 3D (Volume × ' + (k * k * k) + ')', texto: 'Em 3 dimensões (largura, profundidade e altura × ' + k + '), cabem ' + k + '³ = ' + (k * k * k) + ' cubinhos!', formula: 'V′ = k³ · V = ' + (k * k * k) + ' · V' },
        { t: 0.90, titulo: '4. Resumo: k, k² e k³', texto: 'Cuidado: multiplicar medidas por ' + k + ' NÃO multiplica área nem volume apenas por ' + k + '!', formula: '1D: ×' + k + '  •  2D: ×' + (k * k) + '  •  3D: ×' + (k * k * k) }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1D (×k)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 2D (×k²)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> 3D (×k³)</span>';
    },
    render: function (t, s, g, h) {
      var k = s.k;
      var p1 = h.easeInOut(h.subT(t, 0.05, 0.32));
      var p2 = h.easeInOut(h.subT(t, 0.32, 0.66));
      var p3 = h.easeInOut(h.subT(t, 0.66, 0.98));

      // Painel 1D (esquerda)
      g.appendChild(h.el('rect', { x: 22, y: 34, width: 122, height: 204, rx: 8, fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': 1.4 }));
      h.txt(g, 83, 54, '1D: Comprimento', { fill: '#1e40af', size: 11, weight: 800 });
      var u1 = 26;
      g.appendChild(h.el('line', { x1: 36, y1: 110, x2: 36 + u1, y2: 110, stroke: '#64748b', 'stroke-width': 4 }));
      h.txt(g, 36 + u1 / 2, 98, '1', { fill: '#475569', size: 10, weight: 800 });
      var curLen = h.lerp(u1, u1 * k, p1);
      g.appendChild(h.el('line', { x1: 36, y1: 158, x2: 36 + curLen, y2: 158, stroke: '#2563eb', 'stroke-width': 6 }));
      for (var i = 1; i < k; i++) {
        if (curLen >= i * u1) g.appendChild(h.el('line', { x1: 36 + i * u1, y1: 150, x2: 36 + i * u1, y2: 166, stroke: '#ffffff', 'stroke-width': 2 }));
      }
      h.txt(g, 83, 212, '× k = ×' + k, { fill: '#1d4ed8', size: 14, weight: 800 });

      // Painel 2D (centro)
      g.appendChild(h.el('rect', { x: 156, y: 34, width: 136, height: 204, rx: 8, fill: '#f5f3ff', stroke: '#c4b5fd', 'stroke-width': 1.4 }));
      h.txt(g, 224, 54, '2D: Área', { fill: '#5b21b6', size: 11, weight: 800 });
      var u2 = k === 3 ? 28 : 38;
      var ox2 = 224 - (k * u2) / 2, oy2 = 82;
      var total2 = k * k;
      var vis2 = Math.max(1, Math.round(1 + p2 * (total2 - 1)));
      var idx2 = 0;
      for (var r = 0; r < k; r++) {
        for (var c = 0; c < k; c++) {
          idx2++;
          if (idx2 <= vis2) {
            g.appendChild(h.el('rect', {
              x: ox2 + c * u2, y: oy2 + r * u2, width: u2 - 2, height: u2 - 2, rx: 3,
              fill: idx2 === 1 ? '#c4b5fd' : '#ddd6fe', stroke: '#7c3aed', 'stroke-width': 1.6
            }));
          }
        }
      }
      h.txt(g, 224, 212, '× k² = ×' + (k * k), { fill: '#6d28d9', size: 14, weight: 800 });

      // Painel 3D (direita — cubo isométrico em camadas)
      g.appendChild(h.el('rect', { x: 304, y: 34, width: 136, height: 204, rx: 8, fill: '#f0fdf4', stroke: '#86efac', 'stroke-width': 1.4 }));
      h.txt(g, 372, 54, '3D: Volume', { fill: '#15803d', size: 11, weight: 800 });
      var u3 = k === 3 ? 16 : 22;
      var ox3 = 372, oy3 = 166;
      var total3 = k * k * k;
      var vis3 = Math.max(1, Math.round(1 + p3 * (total3 - 1)));
      function drawCube(ix, iy, iz) {
        var px = ox3 + (ix - iy) * u3 * 0.86;
        var py = oy3 + (ix + iy) * u3 * 0.45 - iz * u3 * 0.92;
        var dx = u3 * 0.86, dy = u3 * 0.45, dz = u3 * 0.92;
        g.appendChild(h.el('polygon', { points: h.polyPts([[px, py - dz], [px + dx, py - dz + dy], [px, py - dz + 2 * dy], [px - dx, py - dz + dy]]), fill: '#bbf7d0', stroke: '#15803d', 'stroke-width': 1 }));
        g.appendChild(h.el('polygon', { points: h.polyPts([[px - dx, py - dz + dy], [px, py - dz + 2 * dy], [px, py + 2 * dy], [px - dx, py + dy]]), fill: '#86efac', stroke: '#15803d', 'stroke-width': 1 }));
        g.appendChild(h.el('polygon', { points: h.polyPts([[px + dx, py - dz + dy], [px, py - dz + 2 * dy], [px, py + 2 * dy], [px + dx, py + dy]]), fill: '#4ade80', stroke: '#15803d', 'stroke-width': 1 }));
      }
      var cnt3 = 0;
      for (var z = 0; z < k; z++) {
        for (var y = 0; y < k; y++) {
          for (var x = 0; x < k; x++) {
            cnt3++;
            if (cnt3 <= vis3) drawCube(x, y, z);
          }
        }
      }
      h.txt(g, 372, 212, '× k³ = ×' + total3, { fill: '#15803d', size: 14, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Escala k = ' + k + '  ⇒  Lado ×' + k + '  |  Área ×' + (k * k) + '  |  Volume ×' + total3, { fill: '#0f172a', size: 11.8, weight: 800 });
    }
  });

  /* 11. FATORAÇÃO REVERSA (mod-75 agrup, mod-76 dq, mod-77-78 tqp) */
  D.register('fatoracao-reversa', function (ctx) {
    var op = ctx.op || 'agrup';
    var tit = {
      agrup: 'Fatoração por Agrupamento: Montando o Retângulo',
      dq: 'Fatorando a² − b² em (a + b)(a − b)',
      tqp: 'Trinômio Quadrado Perfeito: Reagrupando em (a + b)²'
    };
    return {
      kicker: 'Demonstração Animada • Fatoração Geométrica',
      titulo: tit[op] || tit.agrup,
      subtitulo: 'Fatorar é transformar uma soma de áreas soltas em um único retângulo (base × altura)!',
      duracaoMs: 6200,
      controles: [
        { id: 'x', label: 'Dimensão <strong>a</strong>', min: 4, max: 7, step: 1, value: 5, unit: ' u', cor: 'blue' },
        { id: 'y', label: 'Dimensão <strong>b</strong>', min: 2, max: 3, step: 1, value: 2, unit: ' u', cor: 'purple' }
      ],
      etapas: function (s) {
        if (op === 'dq') {
          return [
            { t: 0, titulo: '1. Soma/diferença algébrica: a² − b²', texto: 'Partimos da diferença entre dois quadrados: área ' + (s.x * s.x) + ' − ' + (s.y * s.y) + ' = ' + (s.x * s.x - s.y * s.y) + '.', formula: 'a² − b²' },
            { t: 0.30, titulo: '2. Fatiamento da peça em "L"', texto: 'Cortamos o "L" em dois retângulos com a mesma largura (a − b).', formula: 'a(a − b) + b(a − b)' },
            { t: 0.64, titulo: '3. Fator comum (a − b) em evidência!', texto: 'A faixa b(a − b) gira 90° e se junta a a(a − b), formando uma única base (a + b).', formula: 'Base = a + b • Altura = a − b' },
            { t: 0.88, titulo: '4. Forma fatorada concluída!', texto: 'A diferença virou um produto de dois fatores lineares.', formula: 'a² − b² = (a + b)(a − b)' }
          ];
        }
        if (op === 'tqp') {
          return [
            { t: 0, titulo: '1. Três peças soltas: a² + 2ab + b²', texto: 'Temos um quadrado a², dois retângulos ab e um quadradinho b² separados.', formula: 'a² + 2ab + b² (soma de 3 termos)' },
            { t: 0.30, titulo: '2. Alinhando os dois retângulos ab', texto: 'Encaixamos um retângulo ab à direita de a² e o outro abaixo de a².', formula: 'a² + ab + ab' },
            { t: 0.64, titulo: '3. Encaixando b² no canto faltante', texto: 'O quadradinho b² preenche exatamente o canto vazio, fechando um quadrado perfeito!', formula: 'Lado horizontal = a + b • Lado vertical = a + b' },
            { t: 0.88, titulo: '4. Trinômio fatorado em (a + b)²!', texto: 'As 4 peças formam um quadrado de área (a + b)².', formula: 'a² + 2ab + b² = (a + b)²' }
          ];
        }
        // agrup: ax + ay + bx + by = (a+b)(x+y)
        return [
          { t: 0, titulo: '1. Quatro termos soltos: ax + ay + bx + by', texto: 'Não há fator comum a todos os 4 termos ao mesmo tempo — precisamos agrupar dois a dois!', formula: 'ax + ay + bx + by' },
          { t: 0.30, titulo: '2. Agrupamos em pares com fator comum', texto: 'Em cima: a(x + y) (fator comum a). Embaixo: b(x + y) (fator comum b).', formula: 'a(x + y) + b(x + y)' },
          { t: 0.64, titulo: '3. Novo fator comum: (x + y) aparece nos dois grupos!', texto: 'As duas faixas têm a mesma largura (x + y) e se encaixam uma sobre a outra.', formula: 'Largura = (x + y) • Altura = (a + b)' },
          { t: 0.88, titulo: '4. Retângulo único: (a + b)(x + y)', texto: 'Os 4 termos viraram um único produto!', formula: 'ax + ay + bx + by = (a + b)(x + y)' }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Grupo 1 / a²</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Grupo 2 / ab</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Forma fatorada</span>';
      },
      render: function (t, s, g, h) {
        var a = s.x, b = s.y;
        var p1 = h.easeInOut(h.subT(t, 0.10, 0.48));
        var p2 = h.easeInOut(h.subT(t, 0.50, 0.88));
        var p3 = h.easeInOut(h.subT(t, 0.84, 1.0));

        if (op === 'dq') {
          var esc = 24, d = a - b;
          var x0 = h.lerp(148, 120, p2), y0 = 64;
          // Corpo fixo a*(a-b)
          g.appendChild(h.el('rect', { x: x0, y: y0, width: a * esc, height: d * esc, rx: 3, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2 }));
          h.txt(g, x0 + (a * esc) / 2, y0 + (d * esc) / 2 + 4, 'a(a−b)', { fill: '#1d4ed8', size: 11.5, weight: 800 });
          // Faixa b*(a-b) que gira 90°
          var wT = d * esc, hT = b * esc;
          var cx = h.lerp(x0 + wT / 2, x0 + a * esc + hT / 2, p2);
          var cy = h.lerp(y0 + d * esc + hT / 2 + (1 - p1) * 14, y0 + wT / 2, p2);
          var ang = h.lerp(0, -Math.PI / 2, p2);
          var loc = [[-wT / 2, -hT / 2], [wT / 2, -hT / 2], [wT / 2, hT / 2], [-wT / 2, hT / 2]];
          var pts = loc.map(function (p) { return [cx + p[0] * Math.cos(ang) - p[1] * Math.sin(ang), cy + p[0] * Math.sin(ang) + p[1] * Math.cos(ang)]; });
          g.appendChild(h.el('polygon', { points: h.polyPts(pts), fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2.2 }));
          h.txt(g, cx, cy + 4, 'b(a−b)', { fill: '#6d28d9', size: 9.5, weight: 800 });
          if (p3 > 0.05) {
            g.appendChild(h.el('rect', { x: x0, y: y0, width: (a + b) * esc, height: d * esc, rx: 4, fill: 'none', stroke: '#16a34a', 'stroke-width': 2.6, opacity: p3 }));
            h.txt(g, x0 + ((a + b) * esc) / 2, y0 - 12, 'Base = a + b = ' + (a + b), { fill: '#15803d', size: 11.5, weight: 800, opacity: p3 });
          }
          g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
          h.txt(g, 230, 276, 'a² − b² = (a + b)(a − b)  ⇒  ' + (a * a) + ' − ' + (b * b) + ' = ' + (a + b) + ' · ' + d, { fill: '#0f172a', size: 11.5, weight: 800 });
          return;
        }

        if (op === 'tqp') {
          var S = a + b, escT = 166 / S, aw = a * escT, bw = b * escT;
          var ox = 146, oy = 46;
          // a² fixo
          g.appendChild(h.el('rect', { x: ox, y: oy, width: aw, height: aw, rx: 4, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2 }));
          h.txt(g, ox + aw / 2, oy + aw / 2 + 4, 'a²', { fill: '#1d4ed8', size: 13, weight: 800 });
          // ab direita entra da direita
          var dxR = (1 - p1) * 70;
          g.appendChild(h.el('rect', { x: ox + aw + dxR, y: oy, width: bw, height: aw, rx: 4, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2 }));
          h.txt(g, ox + aw + dxR + bw / 2, oy + aw / 2 + 4, 'ab', { fill: '#6d28d9', size: 11, weight: 800 });
          // ab baixo entra de baixo
          var dyB = (1 - p1) * 34;
          g.appendChild(h.el('rect', { x: ox, y: oy + aw + dyB, width: aw, height: bw, rx: 4, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2 }));
          h.txt(g, ox + aw / 2, oy + aw + dyB + bw / 2 + 4, 'ab', { fill: '#6d28d9', size: 11, weight: 800 });
          // b² entra na etapa 3
          var dxC = (1 - p2) * 86, dyC = (1 - p2) * 34;
          g.appendChild(h.el('rect', { x: ox + aw + dxC, y: oy + aw + dyC, width: bw, height: bw, rx: 4, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
          h.txt(g, ox + aw + dxC + bw / 2, oy + aw + dyC + bw / 2 + 4, 'b²', { fill: '#15803d', size: 10.5, weight: 800 });
          if (p3 > 0.05) {
            g.appendChild(h.el('rect', { x: ox, y: oy, width: aw + bw, height: aw + bw, rx: 5, fill: 'none', stroke: '#16a34a', 'stroke-width': 2.8, opacity: p3 }));
            h.txt(g, ox + (aw + bw) / 2, oy - 12, 'Lado = a + b = ' + S, { fill: '#15803d', size: 11.5, weight: 800, opacity: p3 });
          }
          g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
          h.txt(g, 230, 276, 'a² + 2ab + b² = (a + b)²  ⇒  ' + (a * a) + ' + ' + (2 * a * b) + ' + ' + (b * b) + ' = ' + (S * S), { fill: '#0f172a', size: 11.5, weight: 800 });
          return;
        }

        // Agrupamento: ax + ay + bx + by -> a(x+y) + b(x+y) -> (a+b)(x+y)
        var w1 = 112, w2 = 76, h1 = 84, h2 = 56;
        var oxA = 136, oyA = 54;
        var gapX = (1 - p1) * 36;
        var gapY = (1 - p2) * 32;
        g.appendChild(h.el('rect', { x: oxA - gapX / 2, y: oyA, width: w1, height: h1, rx: 4, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
        h.txt(g, oxA - gapX / 2 + w1 / 2, oyA + h1 / 2 + 4, 'ax', { fill: '#1d4ed8', size: 14, weight: 800 });
        g.appendChild(h.el('rect', { x: oxA + w1 + gapX / 2, y: oyA, width: w2, height: h1, rx: 4, fill: '#bfdbfe', stroke: '#2563eb', 'stroke-width': 2 }));
        h.txt(g, oxA + w1 + gapX / 2 + w2 / 2, oyA + h1 / 2 + 4, 'ay', { fill: '#1e40af', size: 14, weight: 800 });

        g.appendChild(h.el('rect', { x: oxA - gapX / 2, y: oyA + h1 + gapY, width: w1, height: h2, rx: 4, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2 }));
        h.txt(g, oxA - gapX / 2 + w1 / 2, oyA + h1 + gapY + h2 / 2 + 4, 'bx', { fill: '#6d28d9', size: 14, weight: 800 });
        g.appendChild(h.el('rect', { x: oxA + w1 + gapX / 2, y: oyA + h1 + gapY, width: w2, height: h2, rx: 4, fill: '#ddd6fe', stroke: '#7c3aed', 'stroke-width': 2 }));
        h.txt(g, oxA + w1 + gapX / 2 + w2 / 2, oyA + h1 + gapY + h2 / 2 + 4, 'by', { fill: '#5b21b6', size: 14, weight: 800 });

        h.txt(g, oxA - gapX / 2 + w1 / 2, oyA - 10, 'x', { fill: '#334155', size: 12, weight: 800 });
        h.txt(g, oxA + w1 + gapX / 2 + w2 / 2, oyA - 10, 'y', { fill: '#334155', size: 12, weight: 800 });
        h.txt(g, oxA - gapX / 2 - 14, oyA + h1 / 2 + 4, 'a', { fill: '#1d4ed8', size: 12, weight: 800 });
        h.txt(g, oxA - gapX / 2 - 14, oyA + h1 + gapY + h2 / 2 + 4, 'b', { fill: '#6d28d9', size: 12, weight: 800 });

        if (p3 > 0.05) {
          g.appendChild(h.el('rect', { x: oxA, y: oyA, width: w1 + w2, height: h1 + h2, rx: 5, fill: 'none', stroke: '#16a34a', 'stroke-width': 2.8, opacity: p3 }));
          h.txt(g, oxA + (w1 + w2) / 2, oyA + h1 + h2 + 18, '(a + b)(x + y) ✓', { fill: '#15803d', size: 12.5, weight: 800, opacity: p3 });
        }
        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
        h.txt(g, 230, 276, 'ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y)', { fill: '#0f172a', size: 11.5, weight: 800 });
      }
    };
  });

  /* 12. SISTEMA DE EQUAÇÕES — MÉTODO DA ADIÇÃO (mod-108-109) */
  D.register('sistemas-adicao', {
    kicker: 'Demonstração Animada • Método da Adição',
    titulo: 'Eliminando uma Incógnita por Termos Opostos (+y e −y)',
    subtitulo: 'Veja como somar membro a membro anula a incógnita oposta e revela x e y passo a passo.',
    duracaoMs: 6400,
    controles: [
      { id: 'soma', label: 'Valor de <strong>x + y</strong>', min: 8, max: 14, step: 2, value: 10, unit: '', cor: 'blue' },
      { id: 'dif', label: 'Valor de <strong>x − y</strong>', min: 2, max: 6, step: 2, value: 4, unit: '', cor: 'purple' }
    ],
    etapas: function (s) {
      var x = (s.soma + s.dif) / 2, y = (s.soma - s.dif) / 2;
      return [
        { t: 0, titulo: '1. Sistema com coeficientes opostos (+y e −y)', texto: 'Temos x + y = ' + s.soma + ' e x − y = ' + s.dif + '. Repare que +y e −y têm soma zero!', formula: '{ x + y = ' + s.soma + ' ; x − y = ' + s.dif + ' }' },
        { t: 0.28, titulo: '2. Somamos coluna por coluna', texto: 'x + x = 2x, (+y) + (−y) = 0 (ANULA!), e ' + s.soma + ' + ' + s.dif + ' = ' + (s.soma + s.dif) + '.', formula: '2x + 0 = ' + (s.soma + s.dif) },
        { t: 0.62, titulo: '3. Isolamos x = ' + x, texto: 'Dividindo ' + (s.soma + s.dif) + ' por 2, descobrimos x = ' + x + '.', formula: 'x = ' + (s.soma + s.dif) + ' / 2 = ' + x },
        { t: 0.88, titulo: '4. Substituímos para achar y = ' + y, texto: 'Na 1ª equação: ' + x + ' + y = ' + s.soma + ' ⇒ y = ' + y + '. Solução: (' + x + ', ' + y + ')!', formula: 'S = { (' + x + ', ' + y + ') } ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Termos opostos anulados</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Valor de x</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Par ordenado (x, y)</span>';
    },
    render: function (t, s, g, h) {
      var x = (s.soma + s.dif) / 2, y = (s.soma - s.dif) / 2;
      var p1 = h.easeInOut(h.subT(t, 0.14, 0.44));
      var p2 = h.easeInOut(h.subT(t, 0.48, 0.76));
      var p3 = h.easeInOut(h.subT(t, 0.78, 1.0));

      g.appendChild(h.el('rect', { x: 28, y: 26, width: 404, height: 212, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));

      // Equações empilhadas em colunas alinhadas
      h.txt(g, 114, 72, 'x', { fill: '#1d4ed8', size: 18, weight: 800 });
      h.txt(g, 174, 72, '+  y', { fill: '#dc2626', size: 18, weight: 800, opacity: 1 - p1 * 0.55 });
      h.txt(g, 244, 72, '=  ' + s.soma, { fill: '#0f172a', size: 18, weight: 800 });

      h.txt(g, 72, 112, '+', { fill: '#6d28d9', size: 18, weight: 800, opacity: p1 });
      h.txt(g, 114, 112, 'x', { fill: '#1d4ed8', size: 18, weight: 800 });
      h.txt(g, 174, 112, '−  y', { fill: '#dc2626', size: 18, weight: 800, opacity: 1 - p1 * 0.55 });
      h.txt(g, 244, 112, '=  ' + s.dif, { fill: '#0f172a', size: 18, weight: 800 });

      // Cancelamento de +y e -y
      if (p1 > 0.04) {
        g.appendChild(h.el('rect', { x: 146, y: 48, width: 56, height: 74, rx: 7, fill: 'rgba(220,38,38,0.12)', stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '4 3', opacity: p1 }));
        g.appendChild(h.el('line', { x1: 152, y1: 116, x2: h.lerp(152, 196, p1), y2: h.lerp(116, 54, p1), stroke: '#dc2626', 'stroke-width': 2.8 }));
        g.appendChild(h.el('line', { x1: 86, y1: 128, x2: 288, y2: 128, stroke: '#334155', 'stroke-width': 2, opacity: p1 }));
        h.txt(g, 114, 158, '2x', { fill: '#1d4ed8', size: 18, weight: 800, opacity: p1 });
        h.txt(g, 174, 158, '+  0', { fill: '#94a3b8', size: 15, weight: 700, opacity: p1 });
        h.txt(g, 244, 158, '=  ' + (s.soma + s.dif), { fill: '#6d28d9', size: 18, weight: 800, opacity: p1 });
      }

      // Cartão à direita: x e substituição para y
      if (p2 > 0.04) {
        g.appendChild(h.el('rect', { x: 304, y: 48, width: 114, height: 54, rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.8, opacity: p2 }));
        h.txt(g, 361, 70, '2x = ' + (s.soma + s.dif), { fill: '#1e40af', size: 11.5, weight: 800, opacity: p2 });
        h.txt(g, 361, 91, 'x = ' + x, { fill: '#1d4ed8', size: 15, weight: 800, opacity: p2 });
      }
      if (p3 > 0.04) {
        g.appendChild(h.el('rect', { x: 304, y: 112, width: 114, height: 54, rx: 8, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 1.8, opacity: p3 }));
        h.txt(g, 361, 134, x + ' + y = ' + s.soma, { fill: '#5b21b6', size: 11.5, weight: 800, opacity: p3 });
        h.txt(g, 361, 155, 'y = ' + y, { fill: '#6d28d9', size: 15, weight: 800, opacity: p3 });

        g.appendChild(h.el('rect', { x: 108, y: 184, width: 244, height: 38, rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2, opacity: p3 }));
        h.txt(g, 230, 209, 'Solução: (x, y) = (' + x + ', ' + y + ') ✓', { fill: '#15803d', size: 14, weight: 800, opacity: p3 });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Conferência: ' + x + ' + ' + y + ' = ' + s.soma + '  e  ' + x + ' − ' + y + ' = ' + s.dif, { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 13. SISTEMAS LINEARES NO PLANO — SPD, SI e SPI (mod-116-117) */
  D.register('sistemas-retas-posicoes', {
    kicker: 'Demonstração Animada • Interpretação Gráfica',
    titulo: 'Posição das Retas: SPD (1), SI (0) e SPI (∞ Soluções)',
    subtitulo: 'Veja a segunda reta se mover e girar no plano cartesiano passando pelos três tipos de sistema.',
    duracaoMs: 6600,
    controles: [
      {
        tipo: 'opcoes', id: 'tipoS', label: 'Ir direto ao caso', value: 'anim',
        opcoes: [
          { valor: 'anim', rotulo: 'Animação completa' },
          { valor: 'spd', rotulo: 'SPD (Concorrentes)' },
          { valor: 'si', rotulo: 'SI (Paralelas)' },
          { valor: 'spi', rotulo: 'SPI (Coincidentes)' }
        ]
      }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. SPD — Retas Concorrentes', texto: 'As retas têm inclinações diferentes e se cruzam em exatamente 1 ponto (x, y).', formula: 'Sistema Possível e Determinado (1 solução)' },
        { t: 0.36, titulo: '2. SI — Retas Paralelas Distintas', texto: 'A segunda reta gira até ficar paralela à primeira, mas deslocada: nunca se encontram!', formula: 'Sistema Impossível (0 soluções, S = ∅)' },
        { t: 0.72, titulo: '3. SPI — Retas Coincidentes', texto: 'A reta paralela desliza até ficar exatamente sobre a primeira: todos os pontos são comuns!', formula: 'Sistema Possível e Indeterminado (∞ soluções)' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Reta r (fixa)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Reta s (móvel)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Ponto(s) de solução</span>';
    },
    render: function (t, s, g, h) {
      var ox = 230, oy = 148, sc = 24;
      // Grade cartesiana
      for (var gx = -6; gx <= 6; gx++) {
        g.appendChild(h.el('line', { x1: ox + gx * sc, y1: 32, x2: ox + gx * sc, y2: 244, stroke: '#e2e8f0', 'stroke-width': 1 }));
      }
      for (var gy = -4; gy <= 4; gy++) {
        g.appendChild(h.el('line', { x1: 72, y1: oy - gy * sc, x2: 388, y2: oy - gy * sc, stroke: '#e2e8f0', 'stroke-width': 1 }));
      }
      g.appendChild(h.el('line', { x1: 72, y1: oy, x2: 388, y2: oy, stroke: '#64748b', 'stroke-width': 1.6 }));
      g.appendChild(h.el('line', { x1: ox, y1: 32, x2: ox, y2: 244, stroke: '#64748b', 'stroke-width': 1.6 }));

      // Reta fixa r: y = 0.6x + 0.5
      function px(x) { return ox + x * sc; }
      function py(y) { return oy - y * sc; }
      g.appendChild(h.el('line', { x1: px(-5.5), y1: py(0.6 * -5.5 + 0.5), x2: px(5.5), y2: py(0.6 * 5.5 + 0.5), stroke: '#2563eb', 'stroke-width': 2.8 }));

      var m2, b2, badge, corB;
      if (s.tipoS === 'spd') { m2 = -0.8; b2 = 1.9; badge = 'SPD: 1 solução única (1, 1.1)'; corB = '#15803d'; }
      else if (s.tipoS === 'si') { m2 = 0.6; b2 = -1.6; badge = 'SI: Paralelas distintas (0 soluções)'; corB = '#dc2626'; }
      else if (s.tipoS === 'spi') { m2 = 0.6; b2 = 0.5; badge = 'SPI: Coincidentes (∞ soluções)'; corB = '#6d28d9'; }
      else {
        var pRot = h.easeInOut(h.subT(t, 0.14, 0.48));
        var pSlide = h.easeInOut(h.subT(t, 0.54, 0.92));
        m2 = h.lerp(-0.8, 0.6, pRot);
        b2 = pRot < 0.99 ? h.lerp(1.9, -1.6, pRot) : h.lerp(-1.6, 0.5, pSlide);
        if (Math.abs(m2 - 0.6) > 0.08) { badge = 'SPD: Retas concorrentes → 1 solução'; corB = '#15803d'; }
        else if (Math.abs(b2 - 0.5) > 0.12) { badge = 'SI: Retas paralelas → 0 soluções (∅)'; corB = '#dc2626'; }
        else { badge = 'SPI: Retas coincidentes → ∞ soluções'; corB = '#6d28d9'; }
      }

      g.appendChild(h.el('line', {
        x1: px(-5.5), y1: py(m2 * -5.5 + b2), x2: px(5.5), y2: py(m2 * 5.5 + b2),
        stroke: '#7c3aed', 'stroke-width': 2.8, 'stroke-dasharray': Math.abs(b2 - 0.5) < 0.12 && Math.abs(m2 - 0.6) < 0.08 ? '8 5' : 'none'
      }));

      // Ponto de interseção se concorrentes
      if (Math.abs(m2 - 0.6) > 0.08) {
        var xi = (b2 - 0.5) / (0.6 - m2), yi = 0.6 * xi + 0.5;
        if (Math.abs(xi) < 5.5 && Math.abs(yi) < 4) {
          g.appendChild(h.el('circle', { cx: px(xi), cy: py(yi), r: 6, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 2 }));
        }
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: corB, 'stroke-width': 1.5 }));
      h.txt(g, 230, 276, badge, { fill: corB, size: 12, weight: 800 });
    }
  });

  /* 14. POSIÇÃO RELATIVA DE DUAS CIRCUNFERÊNCIAS (mod-161) */
  D.register('duas-circunferencias', {
    kicker: 'Demonstração Animada • Circunferências',
    titulo: 'Aproximação Contínua: As 5 Posições Relativas (d vs R ± r)',
    subtitulo: 'Acompanhe a distância d entre os centros O₁ e O₂ diminuir continuamente comparada a R + r e R − r.',
    duracaoMs: 7000,
    controles: [
      { id: 'r2', label: 'Raio menor (<strong>r</strong>, com R = 60)', min: 25, max: 45, step: 5, value: 35, unit: ' px', cor: 'purple' }
    ],
    etapas: function (s) {
      var R = 60, r = s.r2;
      return [
        { t: 0, titulo: '1. Exteriores (d > R + r)', texto: 'Os centros estão bem afastados (d > ' + (R + r) + '): nenhum ponto em comum.', formula: 'd > R + r  (0 pontos)' },
        { t: 0.25, titulo: '2. Tangentes Exteriores (d = R + r)', texto: 'As circunferências se encostam por fora em exatamente 1 ponto!', formula: 'd = R + r = ' + (R + r) + '  (1 ponto)' },
        { t: 0.50, titulo: '3. Secantes (R − r < d < R + r)', texto: 'As circunferências se cruzam em 2 pontos distintos.', formula: (R - r) + ' < d < ' + (R + r) + '  (2 pontos)' },
        { t: 0.78, titulo: '4. Tangentes Interiores & Interiores (d ≤ R − r)', texto: 'Em d = R − r = ' + (R - r) + ' tocam-se por dentro; quando d < R − r (até d = 0 concêntricas), não se tocam.', formula: 'd = R − r (1 pt) → d < R − r (0 pts)' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> C₁ (raio R = 60)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> C₂ (raio r)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Distância d = O₁O₂</span>';
    },
    render: function (t, s, g, h) {
      var R = 60, r = s.r2, c1x = 165, cy = 136;
      var dMax = R + r + 52;
      var d = h.lerp(dMax, 0, h.easeInOut(t));
      var c2x = c1x + d;

      // Círculos
      g.appendChild(h.el('circle', { cx: c1x, cy: cy, r: R, fill: 'rgba(37,99,235,0.12)', stroke: '#2563eb', 'stroke-width': 2.5 }));
      g.appendChild(h.el('circle', { cx: c2x, cy: cy, r: r, fill: 'rgba(124,58,237,0.14)', stroke: '#7c3aed', 'stroke-width': 2.5 }));

      // Segmento d entre centros
      g.appendChild(h.el('line', { x1: c1x, y1: cy, x2: c2x, y2: cy, stroke: '#dc2626', 'stroke-width': 2.4 }));
      g.appendChild(h.el('circle', { cx: c1x, cy: cy, r: 4, fill: '#2563eb' }));
      g.appendChild(h.el('circle', { cx: c2x, cy: cy, r: 4, fill: '#7c3aed' }));
      h.txt(g, c1x, cy - 10, 'O₁', { fill: '#1d4ed8', size: 10.5, weight: 800 });
      if (d > 30) h.txt(g, c2x, cy - 10, 'O₂', { fill: '#6d28d9', size: 10.5, weight: 800 });

      // Pontos de interseção reais
      var eps = 2.5;
      var pos = '', cor = '#0f172a';
      if (d > R + r + eps) { pos = 'Exteriores (d > R + r) — 0 pontos'; cor = '#475569'; }
      else if (Math.abs(d - (R + r)) <= eps) {
        pos = 'Tangentes Exteriores (d = R + r) — 1 ponto'; cor = '#15803d';
        g.appendChild(h.el('circle', { cx: c1x + R, cy: cy, r: 5.5, fill: '#16a34a' }));
      } else if (d > R - r + eps) {
        pos = 'Secantes (R − r < d < R + r) — 2 pontos'; cor = '#1d4ed8';
        var ax = (d * d + R * R - r * r) / (2 * d);
        var ay = Math.sqrt(Math.max(0, R * R - ax * ax));
        g.appendChild(h.el('circle', { cx: c1x + ax, cy: cy - ay, r: 5, fill: '#16a34a' }));
        g.appendChild(h.el('circle', { cx: c1x + ax, cy: cy + ay, r: 5, fill: '#16a34a' }));
      } else if (Math.abs(d - (R - r)) <= eps) {
        pos = 'Tangentes Interiores (d = R − r) — 1 ponto'; cor = '#15803d';
        g.appendChild(h.el('circle', { cx: c1x + R, cy: cy, r: 5.5, fill: '#16a34a' }));
      } else if (d > 2) {
        pos = 'Interiores (d < R − r) — 0 pontos'; cor = '#7c3aed';
      } else {
        pos = 'Concêntricas (d = 0) — mesmo centro!'; cor = '#6d28d9';
      }

      // Régua comparativa de d vs R-r e R+r
      var rx0 = 56, rxW = 348, ry = 222;
      g.appendChild(h.el('line', { x1: rx0, y1: ry, x2: rx0 + rxW, y2: ry, stroke: '#cbd5e1', 'stroke-width': 4 }));
      var mDiff = rx0 + ((R - r) / dMax) * rxW;
      var mSum = rx0 + ((R + r) / dMax) * rxW;
      var mCur = rx0 + (d / dMax) * rxW;
      g.appendChild(h.el('line', { x1: mDiff, y1: ry - 7, x2: mDiff, y2: ry + 7, stroke: '#16a34a', 'stroke-width': 2.2 }));
      g.appendChild(h.el('line', { x1: mSum, y1: ry - 7, x2: mSum, y2: ry + 7, stroke: '#16a34a', 'stroke-width': 2.2 }));
      h.txt(g, mDiff, ry + 18, 'R−r=' + (R - r), { fill: '#15803d', size: 9.5, weight: 800 });
      h.txt(g, mSum, ry + 18, 'R+r=' + (R + r), { fill: '#15803d', size: 9.5, weight: 800 });
      g.appendChild(h.el('circle', { cx: mCur, cy: ry, r: 6, fill: '#dc2626' }));
      h.txt(g, mCur, ry - 11, 'd=' + Math.round(d), { fill: '#dc2626', size: 10, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 258, width: 412, height: 30, rx: 8, fill: '#f1f5f9', stroke: cor, 'stroke-width': 1.4 }));
      h.txt(g, 230, 277, pos, { fill: cor, size: 11.5, weight: 800 });
    }
  });

  /* 15. TEOREMA DE PITOT (mod-163) */
  D.register('teorema-pitot', {
    kicker: 'Demonstração Animada • Quadrilátero Circunscrito',
    titulo: 'Por que AB + CD = BC + AD no Teorema de Pitot?',
    subtitulo: 'De cada vértice saem duas tangentes congruentes (x, y, z, w). Somando lados opostos, obtemos x + y + z + w nos dois pares!',
    duracaoMs: 6200,
    controles: [
      { id: 'x', label: 'Tangente <strong>x</strong>', min: 2, max: 5, step: 1, value: 3, unit: ' u', cor: 'blue' },
      { id: 'z', label: 'Tangente <strong>z</strong>', min: 3, max: 6, step: 1, value: 4, unit: ' u', cor: 'purple' }
    ],
    etapas: function (s) {
      var x = s.x, y = 4, z = s.z, w = 5;
      var sum = x + y + z + w;
      return [
        { t: 0, titulo: '1. Quadrilátero circunscrito à circunferência', texto: 'Os 4 lados tocam a circunferência nos pontos de tangência T₁, T₂, T₃ e T₄.', formula: '4 pontos de tangência' },
        { t: 0.28, titulo: '2. Tangentes a partir de cada vértice são iguais!', texto: 'De A saem dois trechos x = ' + x + '; de B saem y = ' + y + '; de C saem z = ' + z + '; de D saem w = ' + w + '.', formula: 'x=' + x + ', y=' + y + ', z=' + z + ', w=' + w },
        { t: 0.62, titulo: '3. Somando os lados opostos (topo + base)', texto: 'AB + CD = (x + y) + (z + w) = ' + (x + y) + ' + ' + (z + w) + ' = ' + sum + '.', formula: 'AB + CD = x + y + z + w = ' + sum },
        { t: 0.88, titulo: '4. Somando os outros lados opostos (esq. + dir.)', texto: 'BC + AD = (y + z) + (w + x) = ' + (y + z) + ' + ' + (w + x) + ' = ' + sum + '. Mesmas 4 parcelas!', formula: 'AB + CD = BC + AD = ' + sum + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> x</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> y</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> z</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#ea580c;"></span> w</span>';
    },
    render: function (t, s, g, h) {
      var x = s.x, y = 4, z = s.z, w = 5, sum = x + y + z + w;
      var cx = 166, cy = 142, R = 64;
      // Vértices de um quadrilátero circunscrito bonito em torno do círculo (cx,cy,R)
      var A = [88, 78], B = [248, 78], C = [262, 206], Dp = [76, 206];
      var T1 = [cx, cy - R], T2 = [254, cy], T3 = [cx, cy + R], T4 = [82, cy];

      var p1 = h.easeInOut(h.subT(t, 0.14, 0.44));
      var p2 = h.easeInOut(h.subT(t, 0.46, 0.74));
      var p3 = h.easeInOut(h.subT(t, 0.76, 1.0));

      // Círculo inscrito e contorno do quadrilátero
      g.appendChild(h.el('polygon', { points: h.polyPts([A, B, C, Dp]), fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: 'rgba(148,163,184,0.12)', stroke: '#64748b', 'stroke-width': 2 }));

      // 8 segmentos tangentes coloridos em pares iguais (crescem em p1)
      var segs = [
        [A, T1, '#2563eb', 'x=' + x], [A, T4, '#2563eb', 'x=' + x],
        [B, T1, '#16a34a', 'y=' + y], [B, T2, '#16a34a', 'y=' + y],
        [C, T2, '#7c3aed', 'z=' + z], [C, T3, '#7c3aed', 'z=' + z],
        [Dp, T3, '#ea580c', 'w=' + w], [Dp, T4, '#ea580c', 'w=' + w]
      ];
      segs.forEach(function (sg) {
        var P = sg[0], Q = sg[1];
        g.appendChild(h.el('line', {
          x1: P[0], y1: P[1], x2: h.lerp(P[0], Q[0], Math.max(0.15, p1)), y2: h.lerp(P[1], Q[1], Math.max(0.15, p1)),
          stroke: sg[2], 'stroke-width': 4
        }));
      });
      [T1, T2, T3, T4].forEach(function (T) {
        g.appendChild(h.el('circle', { cx: T[0], cy: T[1], r: 3.5, fill: '#0f172a' }));
      });
      h.txt(g, 126, 68, 'x', { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, 206, 68, 'y', { fill: '#15803d', size: 11.5, weight: 800 });
      h.txt(g, 268, 112, 'y', { fill: '#15803d', size: 11.5, weight: 800 });
      h.txt(g, 272, 178, 'z', { fill: '#6d28d9', size: 11.5, weight: 800 });
      h.txt(g, 212, 222, 'z', { fill: '#6d28d9', size: 11.5, weight: 800 });
      h.txt(g, 120, 222, 'w', { fill: '#c2410c', size: 11.5, weight: 800 });
      h.txt(g, 66, 178, 'w', { fill: '#c2410c', size: 11.5, weight: 800 });
      h.txt(g, 72, 112, 'x', { fill: '#1d4ed8', size: 11.5, weight: 800 });

      // Painel lateral de soma dos pares opostos
      var px = 294, py = 46;
      g.appendChild(h.el('rect', { x: px, y: py, width: 148, height: 184, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, px + 74, py + 22, 'Somas Opostas', { fill: '#0f172a', size: 11.5, weight: 800 });

      g.appendChild(h.el('rect', { x: px + 10, y: py + 34, width: 128, height: 48, rx: 7, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.5, opacity: Math.max(0.2, p2) }));
      h.txt(g, px + 74, py + 53, 'AB + CD =', { fill: '#1e40af', size: 10.5, weight: 800, opacity: Math.max(0.2, p2) });
      h.txt(g, px + 74, py + 71, '(x+y)+(z+w) = ' + sum, { fill: '#1d4ed8', size: 10.5, weight: 800, opacity: Math.max(0.2, p2) });

      g.appendChild(h.el('rect', { x: px + 10, y: py + 92, width: 128, height: 48, rx: 7, fill: '#f5f3ff', stroke: '#7c3aed', 'stroke-width': 1.5, opacity: Math.max(0.2, p3) }));
      h.txt(g, px + 74, py + 111, 'BC + AD =', { fill: '#5b21b6', size: 10.5, weight: 800, opacity: Math.max(0.2, p3) });
      h.txt(g, px + 74, py + 129, '(y+z)+(w+x) = ' + sum, { fill: '#6d28d9', size: 10.5, weight: 800, opacity: Math.max(0.2, p3) });

      h.txt(g, px + 74, py + 166, sum + ' = ' + sum + '  ✓', { fill: '#15803d', size: 14, weight: 800, opacity: p3 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Teorema de Pitot: AB + CD = BC + AD = x + y + z + w = ' + sum, { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });
})();
