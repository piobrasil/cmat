/* =========================================================================
   CMAT 7º Ano — Fase 5: 12 Demonstrações Visuais Animadas de Alta Qualidade
   (Cobrindo 16 módulos do 7º ano, +2 cards na Teoria em mod-10 e mod-40,
    com controles interativos, 4 etapas e animação contínua em t ∈ [0, 1])
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  /* 1. SALTOS NA RETA NUMÉRICA EM ℤ (mod-06-07 adição, mod-08-09 subtração) */
  D.register('inteiros-saltos-reta', function (ctx) {
    var sub = ctx.op === 'subtracao';
    ctx.state.ini = sub ? 2 : -3;
    ctx.state.passo = sub ? -4 : 5;
    return {
      kicker: 'Demonstração Animada • Reta Numérica em ℤ',
      titulo: sub ? 'Subtração de Inteiros: Por que a − (−b) = a + b?' : 'Adição de Inteiros: Saltos na Reta Numérica',
      subtitulo: sub ? 'Subtrair um número negativo inverte o sentido do salto para a direita!' : 'Acompanhe o ponto saindo do zero até a e dando saltos unitários até o resultado.',
      duracaoMs: 6000,
      controles: [
        { id: 'ini', label: 'Ponto inicial (<strong>a</strong>)', min: -4, max: 3, step: 1, value: ctx.state.ini, unit: '', cor: 'blue' },
        { id: 'passo', label: sub ? 'Subtrair (<strong>b</strong>)' : 'Somar (<strong>b</strong>)', min: -4, max: 5, step: 1, value: ctx.state.passo, unit: '', cor: 'purple' }
      ],
      etapas: function (s) {
        var a = s.ini, b = s.passo, res = sub ? (a - b) : (a + b);
        var bTxt = b < 0 ? '(' + b + ')' : String(b);
        if (sub) {
          return [
            { t: 0, titulo: '1. Localizamos o ponto inicial a = ' + a, texto: 'Marcamos a = ' + a + ' na reta numérica dos inteiros.', formula: 'Partida: ' + a },
            { t: 0.28, titulo: '2. Interpretamos o sinal de menos "− ' + bTxt + '"', texto: b < 0 ? 'Subtrair um negativo (' + b + ') significa INVERTER a direção: em vez de ir para a esquerda, vamos ' + Math.abs(b) + ' unidades para a DIREITA!' : 'Subtrair um positivo (' + b + ') significa recuar ' + b + ' unidades para a ESQUERDA.', formula: a + ' − ' + bTxt + ' = ' + a + (b < 0 ? ' + ' + Math.abs(b) : ' − ' + b) },
            { t: 0.62, titulo: '3. Executamos os saltos na reta', texto: 'Cada arco representa 1 unidade deslocada até atingir a posição final.', formula: 'Deslocamento = ' + (-b >= 0 ? '+' + (-b) : String(-b)) },
            { t: 0.90, titulo: '4. Resultado final: ' + res, texto: 'O marcador pousa exatamente em ' + res + '.', formula: a + ' − ' + bTxt + ' = ' + res }
          ];
        }
        return [
          { t: 0, titulo: '1. Saímos do zero até a = ' + a, texto: 'O primeiro deslocamento posiciona o marcador em a = ' + a + ' na reta numérica.', formula: 'Posição inicial: ' + a },
          { t: 0.30, titulo: '2. Sentido do segundo salto (b = ' + b + ')', texto: b >= 0 ? 'Como b é positivo, avançamos ' + b + ' unidades para a direita.' : 'Como b é negativo, recuamos ' + Math.abs(b) + ' unidades para a esquerda.', formula: 'Operação: ' + a + ' + ' + bTxt },
          { t: 0.65, titulo: '3. Contando salto por salto', texto: 'Veja o marcador percorrer cada unidade até completar o deslocamento total.', formula: 'Chegada prevista: ' + res },
          { t: 0.90, titulo: '4. Soma concluída: ' + res, texto: 'O ponto final na reta é exatamente ' + res + '.', formula: a + ' + ' + bTxt + ' = ' + res }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Posição inicial (a)</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Saltos</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Resultado final</span>';
      },
      render: function (t, s, g, h) {
        var a = s.ini, b = s.passo, delta = sub ? -b : b, res = a + delta;
        var minV = Math.min(-6, a - 1, res - 1), maxV = Math.max(6, a + 1, res + 1);
        var xL = 34, xR = 426, yLine = 166;
        function px(v) { return xL + ((v - minV) / (maxV - minV)) * (xR - xL); }

        // Eixo com setas
        g.appendChild(h.el('line', { x1: xL - 8, y1: yLine, x2: xR + 8, y2: yLine, stroke: '#334155', 'stroke-width': 2.4 }));
        for (var v = minV; v <= maxV; v++) {
          var xv = px(v);
          g.appendChild(h.el('line', { x1: xv, y1: yLine - (v === 0 ? 9 : 5), x2: xv, y2: yLine + (v === 0 ? 9 : 5), stroke: v === 0 ? '#0f172a' : '#64748b', 'stroke-width': v === 0 ? 2.4 : 1.4 }));
          // Evita sobreposição pulando rótulos só se muito denso (aqui >= 28px espaçamento, ok para todos)
          if ((maxV - minV) <= 14 || v % 2 === 0 || v === a || v === res || v === 0) {
            h.txt(g, xv, yLine + 22, String(v), { fill: v === 0 ? '#0f172a' : '#475569', size: v === 0 ? 11 : 9.8, weight: v === 0 ? 800 : 700 });
          }
        }

        var p1 = h.easeInOut(h.subT(t, 0.05, 0.28));
        var p2 = h.easeInOut(h.subT(t, 0.30, 0.86));
        var p3 = h.easeInOut(h.subT(t, 0.84, 1.0));

        // Seta 0 -> a
        var x0 = px(0), xA = px(a), xCur1 = h.lerp(x0, xA, p1);
        g.appendChild(h.el('line', { x1: x0, y1: yLine + 36, x2: xCur1, y2: yLine + 36, stroke: '#2563eb', 'stroke-width': 3 }));
        g.appendChild(h.el('circle', { cx: xA, cy: yLine, r: 5.5, fill: '#2563eb', opacity: p1 }));
        h.txt(g, xA, yLine - 14, 'a = ' + a, { fill: '#1d4ed8', size: 11, weight: 800, opacity: p1 });

        // Saltos unitários em arcos acima da reta
        var steps = Math.abs(delta), dir = delta >= 0 ? 1 : -1;
        var posNow = a + delta * p2;
        for (var k = 0; k < steps; k++) {
          var fk = h.subT(p2, k / Math.max(1, steps), (k + 1) / Math.max(1, steps));
          if (fk > 0.01) {
            var u0 = px(a + dir * k), u1 = px(a + dir * (k + 1));
            var um = (u0 + u1) / 2;
            g.appendChild(h.el('path', {
              d: 'M ' + u0.toFixed(1) + ' ' + (yLine - 4) + ' Q ' + um.toFixed(1) + ' ' + (yLine - 48) + ' ' + u1.toFixed(1) + ' ' + (yLine - 4),
              fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.2, opacity: fk
            }));
          }
        }
        // Marcador animado saltando
        var hop = steps > 0 && p2 > 0 && p2 < 1 ? Math.abs(Math.sin(p2 * steps * Math.PI)) * 22 : 0;
        g.appendChild(h.el('circle', { cx: px(posNow), cy: yLine - hop, r: 7, fill: p3 > 0.3 ? '#16a34a' : '#7c3aed', stroke: '#ffffff', 'stroke-width': 2 }));

        if (p3 > 0.05) {
          h.txt(g, px(res), yLine - 56, 'Resultado = ' + res, { fill: '#15803d', size: 12.5, weight: 800, opacity: p3 });
        }

        // Banner explicativo superior (para subtração de negativo)
        var bStr = b < 0 ? '(' + b + ')' : String(b);
        g.appendChild(h.el('rect', { x: 46, y: 26, width: 368, height: 34, rx: 8, fill: '#f5f3ff', stroke: '#c4b5fd', 'stroke-width': 1.4 }));
        h.txt(g, 230, 47, sub ? (a + ' − ' + bStr + '  =  ' + a + (delta >= 0 ? ' + ' + delta : ' − ' + Math.abs(delta)) + '  =  ' + res) : (a + ' + ' + bStr + '  =  ' + res), { fill: '#5b21b6', size: 13.5, weight: 800 });

        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
        h.txt(g, 230, 276, delta >= 0 ? 'Deslocamento positivo (+' + delta + '): anda para a DIREITA →' : 'Deslocamento negativo (' + delta + '): anda para a ESQUERDA ←', { fill: '#0f172a', size: 11.5, weight: 800 });
      }
    };
  });

  /* 2. MULTIPLICAÇÃO DE FRAÇÕES EM MALHA (mod-31-32) */
  D.register('fracoes-malha-mult', {
    kicker: 'Demonstração Animada • Área e Frações',
    titulo: 'Por que Multiplicamos Numerador × Numerador e Denominador × Denominador?',
    subtitulo: 'Sobrepondo duas faixas fracionárias em um quadrado unitário, a interseção revela exatamente o produto!',
    duracaoMs: 6000,
    controles: [
      { id: 'n1', label: '1ª fração (<strong>a / 4</strong>)', min: 1, max: 3, step: 1, value: 3, unit: '/4', cor: 'blue' },
      { id: 'n2', label: '2ª fração (<strong>c / 3</strong>)', min: 1, max: 2, step: 1, value: 2, unit: '/3', cor: 'purple' }
    ],
    etapas: function (s) {
      var a = s.n1, c = s.n2;
      return [
        { t: 0, titulo: '1. Quadrado unitário (1 inteiro)', texto: 'Começamos com um quadrado de área 1 × 1 = 1 inteiro.', formula: '1 inteiro = 1' },
        { t: 0.28, titulo: '2. Pintamos ' + a + '/4 na vertical (azul)', texto: 'Dividimos a largura em 4 colunas iguais e selecionamos ' + a + ' delas.', formula: a + '/4 da largura' },
        { t: 0.60, titulo: '3. Sobrepondo ' + c + '/3 na horizontal (roxo)', texto: 'Dividimos a altura em 3 faixas iguais e selecionamos ' + c + ' delas. A grade agora tem 4 × 3 = 12 quadradinhos!', formula: 'Total de partes = 4 × 3 = 12' },
        { t: 0.88, titulo: '4. A interseção verde é o produto!', texto: 'A região pintada pelas DUAS cores tem ' + a + ' × ' + c + ' = ' + (a * c) + ' quadradinhos entre os 12 totais.', formula: a + '/4 × ' + c + '/3 = (' + a + '·' + c + ')/(4·3) = ' + (a * c) + '/12' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> a/4 (colunas)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> c/3 (linhas)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Interseção (produto)</span>';
    },
    render: function (t, s, g, h) {
      var a = s.n1, b = 4, c = s.n2, d = 3;
      var x0 = 112, y0 = 48, W = 236, H = 177;
      var cw = W / b, ch = H / d;

      var p1 = h.easeInOut(h.subT(t, 0.10, 0.38));
      var p2 = h.easeInOut(h.subT(t, 0.42, 0.72));
      var p3 = h.easeInOut(h.subT(t, 0.74, 1.0));

      // Fundo do inteiro
      g.appendChild(h.el('rect', { x: x0, y: y0, width: W, height: H, rx: 4, fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': 2.2 }));

      // Faixa vertical azul: a/4
      if (p1 > 0.01) {
        g.appendChild(h.el('rect', { x: x0, y: y0, width: a * cw * p1, height: H, fill: 'rgba(37,99,235,0.22)' }));
      }
      // Faixa horizontal roxa: c/3
      if (p2 > 0.01) {
        g.appendChild(h.el('rect', { x: x0, y: y0, width: W, height: c * ch * p2, fill: 'rgba(124,58,237,0.22)' }));
      }
      // Destaque verde na interseção + contagem numerada
      if (p3 > 0.02) {
        g.appendChild(h.el('rect', { x: x0, y: y0, width: a * cw, height: c * ch, fill: 'rgba(22,163,74,0.34)', stroke: '#15803d', 'stroke-width': 2.6, opacity: p3 }));
        var num = 0;
        for (var r = 0; r < c; r++) {
          for (var col = 0; col < a; col++) {
            num++;
            h.txt(g, x0 + (col + 0.5) * cw, y0 + (r + 0.5) * ch + 5, String(num), { fill: '#14532d', size: 13, weight: 800, opacity: p3 });
          }
        }
      }

      // Grade 4 x 3
      for (var i = 1; i < b; i++) {
        g.appendChild(h.el('line', { x1: x0 + i * cw, y1: y0, x2: x0 + i * cw, y2: y0 + H, stroke: '#475569', 'stroke-width': 1.4, opacity: Math.max(0.2, p1) }));
      }
      for (var j = 1; j < d; j++) {
        g.appendChild(h.el('line', { x1: x0, y1: y0 + j * ch, x2: x0 + W, y2: y0 + j * ch, stroke: '#475569', 'stroke-width': 1.4, opacity: Math.max(0.2, p2) }));
      }

      h.txt(g, x0 + (a * cw) / 2, y0 - 10, a + '/' + b, { fill: '#1d4ed8', size: 12, weight: 800 });
      h.txt(g, x0 - 14, y0 + (c * ch) / 2 + 4, c + '/' + d, { fill: '#6d28d9', size: 12, weight: 800, anchor: 'end' });
      h.txt(g, x0 + W + 12, y0 + H / 2 + 4, '12 partes', { fill: '#475569', size: 10.5, weight: 700, anchor: 'start', opacity: p2 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: p3 > 0.3 ? '#16a34a' : '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, a + '/4  ×  ' + c + '/3  =  (' + a + ' × ' + c + ') / (4 × 3)  =  ' + (a * c) + '/12', { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 3. COMPASSO EM ÂNGULOS — Bissetriz e Transporte (geo-mod-11 e geo-mod-12) */
  D.register('compasso-angulos', function (ctx) {
    var cong = ctx.op === 'congruente';
    return {
      kicker: 'Demonstração Animada • Compasso Virtual',
      titulo: cong ? 'Transportando um Ângulo Congruente com Compasso' : 'Traçando a Bissetriz de um Ângulo com Compasso',
      subtitulo: cong ? 'Veja como copiar exatamente a abertura de um ângulo usando apenas régua não graduada e compasso.' : 'Acompanhe os 3 arcos de compasso que dividem qualquer ângulo exatamente ao meio.',
      duracaoMs: 6400,
      controles: [
        { id: 'ang', label: 'Abertura do ângulo', min: 40, max: 80, step: 10, value: 60, unit: '°', cor: 'blue' }
      ],
      etapas: function (s) {
        if (cong) {
          return [
            { t: 0, titulo: '1. Ângulo original (' + s.ang + '°) e semirreta vazia', texto: 'Queremos copiar o ângulo azul de ' + s.ang + '° sobre a semirreta à direita.', formula: 'Sem transferidor: apenas compasso!' },
            { t: 0.28, titulo: '2. Mesmo arco de raio r nos dois vértices', texto: 'Traçamos o arco azul de raio r em O e repetimos o MESMO raio r em O′.', formula: 'OP = OQ = O′P′ = r' },
            { t: 0.62, titulo: '3. Copiamos a corda PQ com o compasso', texto: 'Medimos a distância d = PQ no original e marcamos esse mesmo arco a partir de P′, obtendo Q′.', formula: 'P′Q′ = PQ ⇒ ΔOPQ ≡ ΔO′P′Q′ (LLL)' },
            { t: 0.88, titulo: '4. Ligamos O′ a Q′ ⇒ Ângulo congruente!', texto: 'A semirreta O′Q′ forma exatamente ' + s.ang + '°!', formula: 'med(Â′) = med(Â) = ' + s.ang + '° ✓' }
          ];
        }
        return [
          { t: 0, titulo: '1. Ângulo inicial AÔB = ' + s.ang + '°', texto: 'Queremos traçar a semirreta que divide ' + s.ang + '° em duas metades de ' + (s.ang / 2) + '°.', formula: 'AÔB = ' + s.ang + '°' },
          { t: 0.28, titulo: '2. Arco centrado em O marca P e Q', texto: 'Com ponta seca em O, marcamos pontos P e Q equidistantes do vértice.', formula: 'OP = OQ = r' },
          { t: 0.60, titulo: '3. Arcos iguais em P e Q se cruzam em X', texto: 'Usando a mesma abertura a partir de P e Q, obtemos o ponto central X.', formula: 'PX = QX' },
          { t: 0.88, titulo: '4. Semirreta OX divide o ângulo ao meio!', texto: 'Cada metade mede exatamente ' + (s.ang / 2) + '°.', formula: s.ang + '° ÷ 2 = ' + (s.ang / 2) + '° ✓' }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Arco de raio r</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Arco auxiliar</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Semirreta construída</span>';
      },
      render: function (t, s, g, h) {
        var ang = s.ang, rad = ang * Math.PI / 180;
        var p1 = h.easeInOut(h.subT(t, 0.08, 0.36));
        var p2 = h.easeInOut(h.subT(t, 0.38, 0.72));
        var p3 = h.easeInOut(h.subT(t, 0.74, 1.0));

        if (cong) {
          var O1x = 46, O1y = 212, O2x = 256, O2y = 212, L = 148, r = 82;
          // Original
          g.appendChild(h.el('line', { x1: O1x, y1: O1y, x2: O1x + L, y2: O1y, stroke: '#0f172a', 'stroke-width': 2.4 }));
          g.appendChild(h.el('line', { x1: O1x, y1: O1y, x2: O1x + L * Math.cos(rad), y2: O1y - L * Math.sin(rad), stroke: '#0f172a', 'stroke-width': 2.4 }));
          h.txt(g, O1x + 70, 56, 'Original (' + ang + '°)', { fill: '#1d4ed8', size: 11.5, weight: 800 });
          // Cópia base
          g.appendChild(h.el('line', { x1: O2x, y1: O2y, x2: O2x + L, y2: O2y, stroke: '#0f172a', 'stroke-width': 2.4 }));
          h.txt(g, O2x + 74, 56, 'Cópia em O′', { fill: '#15803d', size: 11.5, weight: 800 });

          var P1 = [O1x + r, O1y], Q1 = [O1x + r * Math.cos(rad), O1y - r * Math.sin(rad)];
          var P2 = [O2x + r, O2y], Q2 = [O2x + r * Math.cos(rad), O2y - r * Math.sin(rad)];
          var chord = Math.hypot(Q1[0] - P1[0], Q1[1] - P1[1]);
          var angQ = Math.atan2(P2[1] - Q2[1], Q2[0] - P2[0]) * 180 / Math.PI;
          var angQ1 = Math.atan2(P1[1] - Q1[1], Q1[0] - P1[0]) * 180 / Math.PI;

          // Sub-etapas fluidas para o compasso realmente transportar cada abertura
          var c1a = h.easeInOut(h.subT(t, 0.04, 0.20));   // arco em O
          var cLift1 = h.subT(t, 0.20, 0.25);              // levanta O -> O'
          var c1b = h.easeInOut(h.subT(t, 0.25, 0.40));   // arco em O'
          var cLift2 = h.subT(t, 0.40, 0.45);              // levanta O' -> P (mede corda)
          var cMeas = h.easeInOut(h.subT(t, 0.45, 0.56));  // abre até Q medindo d
          var cLift3 = h.subT(t, 0.56, 0.62);              // levanta P -> P' (mantém d!)
          var c2 = h.easeInOut(h.subT(t, 0.62, 0.78));    // arco de raio d em P'
          var c3 = h.easeInOut(h.subT(t, 0.82, 0.96));    // régua + lápis O' -> Q'

          if (c1a > 0.01) {
            g.appendChild(h.el('path', { d: h.arcPath(O1x, O1y, r, -5, h.lerp(-5, ang + 10, c1a)), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.2 }));
            g.appendChild(h.el('circle', { cx: P1[0], cy: P1[1], r: 3.5, fill: '#2563eb' }));
            if (c1a > 0.85) g.appendChild(h.el('circle', { cx: Q1[0], cy: Q1[1], r: 3.5, fill: '#2563eb' }));
          }
          if (c1b > 0.01) {
            g.appendChild(h.el('path', { d: h.arcPath(O2x, O2y, r, -5, h.lerp(-5, ang + 15, c1b)), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.2 }));
            g.appendChild(h.el('circle', { cx: P2[0], cy: P2[1], r: 3.5, fill: '#2563eb' }));
          }
          if (cMeas > 0.01) {
            g.appendChild(h.el('line', { x1: P1[0], y1: P1[1], x2: h.lerp(P1[0], Q1[0], cMeas), y2: h.lerp(P1[1], Q1[1], cMeas), stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '4 3', opacity: Math.max(0.4, cMeas) }));
          }
          if (c2 > 0.01) {
            g.appendChild(h.el('path', { d: h.arcPath(P2[0], P2[1], chord, angQ - 20, h.lerp(angQ - 20, angQ + 18, c2)), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }));
            if (c2 > 0.62) g.appendChild(h.el('circle', { cx: Q2[0], cy: Q2[1], r: 4.5, fill: '#dc2626' }));
          }
          if (c3 > 0.01) {
            g.appendChild(h.el('line', { x1: O2x, y1: O2y, x2: O2x + L * c3 * Math.cos(rad), y2: O2y - L * c3 * Math.sin(rad), stroke: '#16a34a', 'stroke-width': 2.8 }));
            h.txt(g, O2x + 56, O2y - 16, ang + '° ✓', { fill: '#15803d', size: 12, weight: 800, opacity: c3 });
          }

          if (h.tools) {
            var tc = h.tools;
            var sO1end = { needle: [O1x, O1y], r: r, ang: ang + 10 };
            var sO2ini = { needle: [O2x, O2y], r: r, ang: -5 };
            var sO2end = { needle: [O2x, O2y], r: r, ang: ang + 15 };
            var sP1ini = { needle: P1, r: Math.max(24, chord * 0.45), ang: angQ1 };
            var sP1end = { needle: P1, r: chord, ang: angQ1 };
            var sP2ini = { needle: P2, r: chord, ang: angQ - 20 };

            if (t < 0.20) {
              var tpO1 = tc.arcTip(O1x, O1y, r, h.lerp(-5, ang + 10, c1a));
              tc.compasso(g, O1x, O1y, tpO1[0], tpO1[1], { cor: '#2563eb', legLen: 84, opacity: t < 0.04 ? 0.92 : 1 });
            } else if (t < 0.25) {
              var m1 = tc.interpCompasso(sO1end, sO2ini, cLift1);
              tc.compasso(g, m1.needle[0], m1.needle[1], m1.tip[0], m1.tip[1], { cor: '#2563eb', legLen: 84, lift: m1.lift });
            } else if (t < 0.40) {
              var tpO2 = tc.arcTip(O2x, O2y, r, h.lerp(-5, ang + 15, c1b));
              tc.compasso(g, O2x, O2y, tpO2[0], tpO2[1], { cor: '#2563eb', legLen: 84 });
            } else if (t < 0.45) {
              var m2 = tc.interpCompasso(sO2end, sP1ini, cLift2);
              tc.compasso(g, m2.needle[0], m2.needle[1], m2.tip[0], m2.tip[1], { cor: '#7c3aed', legLen: 84, lift: m2.lift });
            } else if (t < 0.56) {
              var tpM = tc.arcTip(P1[0], P1[1], h.lerp(Math.max(24, chord * 0.45), chord, cMeas), angQ1);
              tc.compasso(g, P1[0], P1[1], tpM[0], tpM[1], { cor: '#7c3aed', legLen: 84 });
            } else if (t < 0.62) {
              var m3 = tc.interpCompasso(sP1end, sP2ini, cLift3);
              tc.compasso(g, m3.needle[0], m3.needle[1], m3.tip[0], m3.tip[1], { cor: '#7c3aed', legLen: 84, lift: m3.lift });
            } else if (t < 0.78) {
              var tpP2 = tc.arcTip(P2[0], P2[1], chord, h.lerp(angQ - 20, angQ + 18, c2));
              tc.compasso(g, P2[0], P2[1], tpP2[0], tpP2[1], { cor: '#7c3aed', legLen: 84 });
            } else {
              var opRc = tc.envelope(h.subT(t, 0.78, 1.0), 0.16, 0.18);
              tc.regua(g, O2x, O2y, O2x + L * Math.cos(rad), O2y - L * Math.sin(rad), { side: 1, margin: 14, graduada: false, width: 20, label: 'régua', opacity: opRc });
              if (t >= 0.80 && t <= 0.99) {
                tc.lapis(g, O2x + L * c3 * Math.cos(rad), O2y - L * c3 * Math.sin(rad), { cor: '#16a34a', angleDeg: -38, opacity: opRc, drawing: c3 > 0.01 && c3 < 0.99 });
              }
            }
          }
          g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
          h.txt(g, 230, 276, 'Mesmo raio r e mesma corda d ⇒ Ângulo copiado = ' + ang + '°', { fill: '#0f172a', size: 11.5, weight: 800 });
          return;
        }

        // Bissetriz
        var Ox = 82, Oy = 224, Lb = 270, rb = 104, r2 = 88, mid = ang / 2;
        var mRad = mid * Math.PI / 180;
        g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: Ox + Lb, y2: Oy, stroke: '#0f172a', 'stroke-width': 2.4 }));
        g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: Ox + Lb * Math.cos(rad), y2: Oy - Lb * Math.sin(rad), stroke: '#0f172a', 'stroke-width': 2.4 }));
        var P = [Ox + rb, Oy], Q = [Ox + rb * Math.cos(rad), Oy - rb * Math.sin(rad)];
        var dPQ = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
        var hX = Math.sqrt(Math.max(4, r2 * r2 - (dPQ / 2) * (dPQ / 2)));
        var mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2;
        var X = [mx + hX * Math.cos(mRad), my - hX * Math.sin(mRad)];
        var aPX = Math.atan2(P[1] - X[1], X[0] - P[0]) * 180 / Math.PI;
        var aQX = Math.atan2(Q[1] - X[1], X[0] - Q[0]) * 180 / Math.PI;

        var b1 = h.easeInOut(h.subT(t, 0.06, 0.30));
        var bLift1 = h.subT(t, 0.30, 0.36);
        var b2a = h.easeInOut(h.subT(t, 0.36, 0.54));
        var bLift2 = h.subT(t, 0.54, 0.60);
        var b2b = h.easeInOut(h.subT(t, 0.60, 0.76));
        var b3 = h.easeInOut(h.subT(t, 0.80, 0.96));

        if (b1 > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Ox, Oy, rb, -4, h.lerp(-4, ang + 4, b1)), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.2 }));
          g.appendChild(h.el('circle', { cx: P[0], cy: P[1], r: 4, fill: '#2563eb' }));
          if (b1 > 0.85) g.appendChild(h.el('circle', { cx: Q[0], cy: Q[1], r: 4, fill: '#2563eb' }));
        }
        if (b2a > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(P[0], P[1], r2, aPX - 22, h.lerp(aPX - 22, aPX + 22, b2a)), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.1, 'stroke-dasharray': '5 3' }));
        }
        if (b2b > 0.01) {
          g.appendChild(h.el('path', { d: h.arcPath(Q[0], Q[1], r2, aQX - 22, h.lerp(aQX - 22, aQX + 22, b2b)), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.1, 'stroke-dasharray': '5 3' }));
          if (b2b > 0.65) {
            g.appendChild(h.el('circle', { cx: X[0], cy: X[1], r: 4.5, fill: '#dc2626' }));
            h.txt(g, X[0] + 12, X[1] - 6, 'X', { fill: '#b91c1c', size: 11.5, weight: 800 });
          }
        }
        if (b3 > 0.01) {
          g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: Ox + Lb * b3 * Math.cos(mRad), y2: Oy - Lb * b3 * Math.sin(mRad), stroke: '#16a34a', 'stroke-width': 2.8 }));
          g.appendChild(h.el('path', { d: h.wedgePath(Ox, Oy, 48, 0, mid), fill: 'rgba(22,163,74,0.18)', stroke: '#16a34a', 'stroke-width': 1.5, opacity: b3 }));
          g.appendChild(h.el('path', { d: h.wedgePath(Ox, Oy, 56, mid, ang), fill: 'rgba(37,99,235,0.14)', stroke: '#2563eb', 'stroke-width': 1.5, opacity: b3 }));
        }

        if (h.tools) {
          var tb = h.tools;
          var sbO1 = { needle: [Ox, Oy], r: rb, ang: ang + 4 };
          var sbP0 = { needle: P, r: r2, ang: aPX - 22 };
          var sbP1 = { needle: P, r: r2, ang: aPX + 22 };
          var sbQ0 = { needle: Q, r: r2, ang: aQX - 22 };
          if (t < 0.30) {
            var tpB1 = tb.arcTip(Ox, Oy, rb, h.lerp(-4, ang + 4, b1));
            tb.compasso(g, Ox, Oy, tpB1[0], tpB1[1], { cor: '#2563eb', legLen: 88, opacity: t < 0.06 ? 0.92 : 1 });
          } else if (t < 0.36) {
            var mb1 = tb.interpCompasso(sbO1, sbP0, bLift1);
            tb.compasso(g, mb1.needle[0], mb1.needle[1], mb1.tip[0], mb1.tip[1], { cor: '#7c3aed', legLen: 88, lift: mb1.lift });
          } else if (t < 0.54) {
            var tpB2 = tb.arcTip(P[0], P[1], r2, h.lerp(aPX - 22, aPX + 22, b2a));
            tb.compasso(g, P[0], P[1], tpB2[0], tpB2[1], { cor: '#7c3aed', legLen: 88 });
          } else if (t < 0.60) {
            var mb2 = tb.interpCompasso(sbP1, sbQ0, bLift2);
            tb.compasso(g, mb2.needle[0], mb2.needle[1], mb2.tip[0], mb2.tip[1], { cor: '#7c3aed', legLen: 88, lift: mb2.lift });
          } else if (t < 0.76) {
            var tpB3 = tb.arcTip(Q[0], Q[1], r2, h.lerp(aQX - 22, aQX + 22, b2b));
            tb.compasso(g, Q[0], Q[1], tpB3[0], tpB3[1], { cor: '#7c3aed', legLen: 88 });
          } else {
            var opRb = tb.envelope(h.subT(t, 0.76, 1.0), 0.14, 0.16);
            tb.regua(g, Ox, Oy, Ox + Lb * Math.cos(mRad), Oy - Lb * Math.sin(mRad), { side: 1, margin: 14, graduada: false, width: 20, label: 'régua', opacity: opRb });
            if (t >= 0.78 && t <= 0.99) {
              tb.lapis(g, Ox + Lb * b3 * Math.cos(mRad), Oy - Lb * b3 * Math.sin(mRad), { cor: '#16a34a', angleDeg: -38, opacity: opRb, drawing: b3 > 0.01 && b3 < 0.99 });
            }
          }
        }
        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
        h.txt(g, 230, 276, 'Bissetriz divide ' + ang + '° em duas partes congruentes de ' + mid + '°', { fill: '#0f172a', size: 11.5, weight: 800 });
      }
    };
  });

  /* 4. BALANÇA DA IGUALDADE E EQUAÇÃO (mod-63-64 igualdade, mod-71-72 equacao) */
  D.register('balanca-equacao', function (ctx) {
    var eqMode = ctx.op === 'equacao';
    ctx.state.valX = 3;
    return {
      kicker: eqMode ? 'Demonstração Animada • Equação do 1º Grau' : 'Demonstração Animada • Princípios da Igualdade',
      titulo: eqMode ? 'Resolvendo 2x + 3 = ' + (2 * 3 + 3) + ' na Balança de Pratos' : 'Equilíbrio da Balança: Somar ou Retirar nos Dois Pratos',
      subtitulo: eqMode ? 'Veja cada operação inversa aplicada igualmente nos dois pratos até isolar x.' : 'Qualquer operação feita em um prato exige a mesma operação no outro para preservar a igualdade.',
      duracaoMs: 6400,
      controles: eqMode ? [
        { id: 'valX', label: 'Massa oculta de <strong>x</strong>', min: 2, max: 5, step: 1, value: 3, unit: ' kg', cor: 'blue' }
      ] : [
        {
          tipo: 'opcoes', id: 'acao', label: 'Princípio na balança', value: 'aditivo',
          opcoes: [
            { valor: 'aditivo', rotulo: 'Princípio Aditivo (+2)' },
            { valor: 'mult', rotulo: 'Princípio Multiplicativo (×2)' }
          ]
        }
      ],
      etapas: function (s) {
        if (!eqMode) {
          var mult = s.acao === 'mult';
          return [
            { t: 0, titulo: '1. Igualdade inicial equilibrada: 5 = 5', texto: 'Os dois pratos possuem exatamente 5 kg: a balança está perfeitamente horizontal.', formula: '5 = 5 (equilíbrio)' },
            { t: 0.30, titulo: mult ? '2. Dobramos APENAS o prato esquerdo' : '2. Adicionamos +2 APENAS à esquerda', texto: 'A balança tomba imediatamente! A igualdade foi quebrada porque os lados ficaram diferentes.', formula: mult ? '10 ≠ 5 (desequilíbrio!)' : '7 ≠ 5 (desequilíbrio!)' },
            { t: 0.64, titulo: mult ? '3. Dobramos TAMBÉM o prato direito' : '3. Adicionamos +2 TAMBÉM à direita', texto: 'Fazendo a mesma operação no segundo membro, o travessão volta à horizontal!', formula: mult ? '5 × 2 = 5 × 2' : '5 + 2 = 5 + 2' },
            { t: 0.90, titulo: '4. Igualdade preservada!', texto: 'Operações iguais nos dois membros mantêm a igualdade sempre verdadeira.', formula: mult ? '10 = 10 ✓' : '7 = 7 ✓' }
          ];
        }
        var x = s.valX, dir = 2 * x + 3;
        return [
          { t: 0, titulo: '1. Balança equilibrada: 2x + 3 = ' + dir, texto: 'À esquerda há 2 caixas x e 3 pesos de 1 kg. À direita há ' + dir + ' kg.', formula: '2x + 3 = ' + dir },
          { t: 0.30, titulo: '2. Retiramos 3 kg dos DOIS pratos', texto: 'Para manter o equilíbrio, subtraímos 3 da esquerda e 3 da direita.', formula: '2x = ' + dir + ' − 3 = ' + (2 * x) },
          { t: 0.64, titulo: '3. Dividimos os DOIS pratos por 2', texto: 'Ficando com metade de cada prato, sobra exatamente 1 caixa x à esquerda.', formula: 'x = ' + (2 * x) + ' ÷ 2' },
          { t: 0.90, titulo: '4. Solução encontrada: x = ' + x + ' kg!', texto: 'Conferência: 2·(' + x + ') + 3 = ' + dir + ' kg.', formula: 'x = ' + x + ' ✓' }
        ];
      },
      legenda: function () {
        return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Incógnita / Prato esq.</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#f59e0b;"></span> Pesos unitários</span>' +
               '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Equilíbrio final</span>';
      },
      render: function (t, s, g, h) {
        var cx = 230, pyPivo = 178, arm = 122;
        var tilt = 0;
        if (!eqMode) {
          var mult = s.acao === 'mult';
          var pL = h.easeInOut(h.subT(t, 0.16, 0.44));
          var pR = h.easeInOut(h.subT(t, 0.54, 0.84));
          tilt = (pL - pR) * -14; // inclina à esquerda quando só o esquerdo aumenta
          var rad = tilt * Math.PI / 180;
          var lx = cx - arm * Math.cos(rad), ly = pyPivo - arm * Math.sin(rad);
          var rx = cx + arm * Math.cos(rad), ry = pyPivo + arm * Math.sin(rad);

          // Base e pivô
          g.appendChild(h.el('polygon', { points: h.polyPts([[cx - 26, 232], [cx + 26, 232], [cx, pyPivo]]), fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }));
          g.appendChild(h.el('line', { x1: lx, y1: ly, x2: rx, y2: ry, stroke: Math.abs(tilt) > 1 ? '#dc2626' : '#16a34a', 'stroke-width': 4 }));
          g.appendChild(h.el('rect', { x: lx - 48, y: ly, width: 96, height: 8, rx: 4, fill: '#475569' }));
          g.appendChild(h.el('rect', { x: rx - 48, y: ry, width: 96, height: 8, rx: 4, fill: '#475569' }));

          // Peso 5 kg em cada prato
          g.appendChild(h.el('rect', { x: lx - 36, y: ly - 32, width: 34, height: 32, rx: 5, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
          h.txt(g, lx - 19, ly - 12, '5', { fill: '#1d4ed8', size: 13, weight: 800 });
          g.appendChild(h.el('rect', { x: rx - 36, y: ry - 32, width: 34, height: 32, rx: 5, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
          h.txt(g, rx - 19, ry - 12, '5', { fill: '#1d4ed8', size: 13, weight: 800 });

          // Peso extra entrando no prato esquerdo e depois no direito
          var extraLbl = mult ? '+5' : '+2';
          if (pL > 0.02) {
            var yEL = h.lerp(ly - 90, ly - 32, pL);
            g.appendChild(h.el('rect', { x: lx + 4, y: yEL, width: 34, height: 32, rx: 5, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2, opacity: pL }));
            h.txt(g, lx + 21, yEL + 20, extraLbl, { fill: '#b45309', size: 12, weight: 800, opacity: pL });
          }
          if (pR > 0.02) {
            var yER = h.lerp(ry - 90, ry - 32, pR);
            g.appendChild(h.el('rect', { x: rx + 4, y: yER, width: 34, height: 32, rx: 5, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, opacity: pR }));
            h.txt(g, rx + 21, yER + 20, extraLbl, { fill: '#15803d', size: 12, weight: 800, opacity: pR });
          }

          var resVal = mult ? 10 : 7;
          var statusTxt = Math.abs(tilt) > 1 ? 'DESEQUILÍBRIO! (' + resVal + ' ≠ 5)' : (pR > 0.8 ? 'EQUILÍBRIO RESTAURADO! (' + resVal + ' = ' + resVal + ')' : 'Equilíbrio inicial: 5 = 5');
          g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: Math.abs(tilt) > 1 ? '#dc2626' : '#16a34a', 'stroke-width': 1.4 }));
          h.txt(g, 230, 276, statusTxt, { fill: Math.abs(tilt) > 1 ? '#dc2626' : '#15803d', size: 11.8, weight: 800 });
          return;
        }

        // Modo Equação: 2x + 3 = 2*valX + 3
        var x = s.valX, dir = 2 * x + 3;
        var pSub = h.easeInOut(h.subT(t, 0.16, 0.48));
        var pDiv = h.easeInOut(h.subT(t, 0.56, 0.88));
        var pFin = h.easeInOut(h.subT(t, 0.86, 1.0));

        var lx2 = cx - arm, rx2 = cx + arm;
        g.appendChild(h.el('polygon', { points: h.polyPts([[cx - 26, 232], [cx + 26, 232], [cx, pyPivo]]), fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }));
        g.appendChild(h.el('line', { x1: lx2, y1: pyPivo, x2: rx2, y2: pyPivo, stroke: '#16a34a', 'stroke-width': 4 }));
        g.appendChild(h.el('rect', { x: lx2 - 58, y: pyPivo, width: 116, height: 8, rx: 4, fill: '#475569' }));
        g.appendChild(h.el('rect', { x: rx2 - 58, y: pyPivo, width: 116, height: 8, rx: 4, fill: '#475569' }));

        // Caixa x #1 (permanece)
        g.appendChild(h.el('rect', { x: lx2 - 48, y: pyPivo - 36, width: 36, height: 36, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2 }));
        h.txt(g, lx2 - 30, pyPivo - 13, 'x', { fill: '#1d4ed8', size: 15, weight: 800 });

        // Caixa x #2 (sai na divisão por 2)
        if (pDiv < 0.98) {
          g.appendChild(h.el('rect', { x: lx2 - 6, y: pyPivo - 36 - pDiv * 46, width: 36, height: 36, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2, opacity: 1 - pDiv }));
          h.txt(g, lx2 + 12, pyPivo - 13 - pDiv * 46, 'x', { fill: '#1d4ed8', size: 15, weight: 800, opacity: 1 - pDiv });
        }

        // Bloco +3 kg (sai na subtração)
        if (pSub < 0.98) {
          g.appendChild(h.el('rect', { x: lx2 + 34, y: pyPivo - 26 - pSub * 48, width: 26, height: 26, rx: 5, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8, opacity: 1 - pSub }));
          h.txt(g, lx2 + 47, pyPivo - 9 - pSub * 48, '+3', { fill: '#b45309', size: 11, weight: 800, opacity: 1 - pSub });
          g.appendChild(h.el('rect', { x: rx2 + 28, y: pyPivo - 26 - pSub * 48, width: 26, height: 26, rx: 5, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8, opacity: 1 - pSub }));
          h.txt(g, rx2 + 41, pyPivo - 9 - pSub * 48, '3', { fill: '#b45309', size: 11, weight: 800, opacity: 1 - pSub });
        }

        // Lado direito: dois blocos de x kg (um sai na divisão por 2)
        g.appendChild(h.el('rect', { x: rx2 - 48, y: pyPivo - 36, width: 36, height: 36, rx: 6, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
        h.txt(g, rx2 - 30, pyPivo - 13, String(x), { fill: '#15803d', size: 15, weight: 800 });
        if (pDiv < 0.98) {
          g.appendChild(h.el('rect', { x: rx2 - 8, y: pyPivo - 36 - pDiv * 46, width: 36, height: 36, rx: 6, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2, opacity: 1 - pDiv }));
          h.txt(g, rx2 + 10, pyPivo - 13 - pDiv * 46, String(x), { fill: '#15803d', size: 15, weight: 800, opacity: 1 - pDiv });
        }

        // Equação ao vivo no topo
        var eqNow = pDiv > 0.65 ? ('x = ' + x + ' kg  ✓') : (pSub > 0.65 ? ('2x = ' + (2 * x)) : ('2x + 3 = ' + dir));
        g.appendChild(h.el('rect', { x: 110, y: 26, width: 240, height: 36, rx: 8, fill: pFin > 0.3 ? '#dcfce7' : '#eff6ff', stroke: pFin > 0.3 ? '#16a34a' : '#2563eb', 'stroke-width': 1.8 }));
        h.txt(g, 230, 50, eqNow, { fill: pFin > 0.3 ? '#15803d' : '#1e40af', size: 15, weight: 800 });

        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
        h.txt(g, 230, 276, '2x + 3 = ' + dir + '  →  (−3) 2x = ' + (2 * x) + '  →  (÷2) x = ' + x, { fill: '#0f172a', size: 11.8, weight: 800 });
      }
    };
  });

  /* 5. PARALELAS CORTADAS POR TRANSVERSAL — 7º ANO (geo-mod-15) */
  D.register('paralelas-transversal-7', {
    kicker: 'Demonstração Animada • Paralelas e Transversal',
    titulo: 'Deslizamento de Correspondentes e Alternos Internos',
    subtitulo: 'Deslize o cruzamento superior sobre a transversal até coincidir exatamente com o cruzamento inferior!',
    duracaoMs: 6000,
    controles: [
      { id: 'ang', label: 'Ângulo agudo (<strong>α</strong>)', min: 35, max: 75, step: 5, value: 55, unit: '°', cor: 'blue' }
    ],
    etapas: function (s) {
      var a = s.ang, b = 180 - a;
      return [
        { t: 0, titulo: '1. Duas retas paralelas r ∥ s e a transversal t', texto: 'Cada cruzamento forma 4 ângulos: dois agudos de ' + a + '° e dois obtusos de ' + b + '°.', formula: 'α = ' + a + '°  •  β = ' + b + '°  (α + β = 180°)' },
        { t: 0.30, titulo: '2. Copiamos os 4 ângulos de r e deslizamos por t', texto: 'Como r ∥ s, o feixe superior desliza ao longo da transversal sem mudar nenhuma inclinação.', formula: 'Translação paralela preserva ângulos!' },
        { t: 0.68, titulo: '3. Encaixe exato sobre o cruzamento da reta s!', texto: 'Os ângulos na mesma posição coincidem perfeitamente: são os ângulos CORRESPONDENTES.', formula: 'Correspondentes são congruentes (' + a + '° = ' + a + '°)' },
        { t: 0.90, titulo: '4. Alternos internos e colaterais comprovados!', texto: 'Todos os 4 ângulos azuis medem ' + a + '° e os 4 roxos medem ' + b + '° (somando 180°).', formula: 'Agudos = ' + a + '°  •  Obtusos = ' + b + '°' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Ângulos α (agudos)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Ângulos β (obtusos)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Cópia deslizante</span>';
    },
    render: function (t, s, g, h) {
      var a = s.ang, b = 180 - a, rad = a * Math.PI / 180;
      var y1 = 88, y2 = 196, dy = y2 - y1;
      var x2 = 205, x1 = x2 + dy / Math.tan(rad);
      var pSlide = h.easeInOut(h.subT(t, 0.16, 0.78));
      var pFin = h.easeInOut(h.subT(t, 0.78, 1.0));

      // Retas paralelas r e s
      g.appendChild(h.el('line', { x1: 34, y1: y1, x2: 426, y2: y1, stroke: '#0f172a', 'stroke-width': 2.5 }));
      g.appendChild(h.el('line', { x1: 34, y1: y2, x2: 426, y2: y2, stroke: '#0f172a', 'stroke-width': 2.5 }));
      h.txt(g, 418, y1 - 8, 'r', { fill: '#0f172a', size: 12, weight: 800 });
      h.txt(g, 418, y2 - 8, 's (r ∥ s)', { fill: '#0f172a', size: 11, weight: 800, anchor: 'end' });

      // Transversal t
      var ext = 52;
      var dxE = ext / Math.tan(rad);
      g.appendChild(h.el('line', { x1: x2 - dxE, y1: y2 + ext, x2: x1 + dxE, y2: y1 - ext, stroke: '#dc2626', 'stroke-width': 2.4 }));

      // Setores fixos em r e s
      var rA = 28;
      g.appendChild(h.el('path', { d: h.wedgePath(x1, y1, rA, 0, a), fill: 'rgba(37,99,235,0.28)', stroke: '#2563eb', 'stroke-width': 1.6 }));
      g.appendChild(h.el('path', { d: h.wedgePath(x1, y1, rA, 180, 180 + a), fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 1.4 }));
      g.appendChild(h.el('path', { d: h.wedgePath(x1, y1, rA, a, 180), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 1.4 }));

      g.appendChild(h.el('path', { d: h.wedgePath(x2, y2, rA, 0, a), fill: 'rgba(37,99,235,0.28)', stroke: '#2563eb', 'stroke-width': 1.6 }));
      g.appendChild(h.el('path', { d: h.wedgePath(x2, y2, rA, a, 180), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 1.4 }));

      // Setor deslizante de (x1,y1) até (x2,y2)
      var sx = h.lerp(x1, x2, pSlide), sy = h.lerp(y1, y2, pSlide);
      g.appendChild(h.el('path', { d: h.wedgePath(sx, sy, rA + 5, 0, a), fill: 'rgba(22,163,74,0.34)', stroke: '#16a34a', 'stroke-width': 2.4 }));

      h.txt(g, x1 + 42, y1 - 12, a + '°', { fill: '#1d4ed8', size: 11, weight: 800 });
      h.txt(g, x1 - 44, y1 - 12, b + '°', { fill: '#6d28d9', size: 11, weight: 800 });
      h.txt(g, x2 + 42, y2 - 12, a + '°', { fill: '#1d4ed8', size: 11, weight: 800 });
      if (pFin > 0.2) {
        h.txt(g, x2 - 58, y2 - 14, 'Encaixe exato! ✓', { fill: '#15803d', size: 11.5, weight: 800, opacity: pFin });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Correspondentes = ' + a + '°  •  Suplementares = ' + b + '°  (' + a + '° + ' + b + '° = 180°)', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 6. TRIÂNGULO: 180° E CONDIÇÃO DE EXISTÊNCIA (geo-mod-24) */
  D.register('triangulo-180-existencia', {
    kicker: 'Demonstração Animada • Triângulos',
    titulo: 'Dobradura dos 3 Vértices em 180° & Condição de Existência',
    subtitulo: 'Alterne entre a prova visual de α + β + γ = 180° e o teste dos arcos da desigualdade triangular.',
    duracaoMs: 6200,
    controles: [
      {
        tipo: 'opcoes', id: 'modoT', label: 'Demonstração', value: 'soma180',
        opcoes: [
          { valor: 'soma180', rotulo: 'Soma = 180° (Dobradura)' },
          { valor: 'exist', rotulo: 'Existência (a < b + c)' }
        ]
      }
    ],
    etapas: function (s) {
      if (s.modoT === 'exist') {
        return [
          { t: 0, titulo: '1. Base a = 10 e lados b = 4, c = 4', texto: 'Tentamos fechar um triângulo com lados 10, 4 e 4.', formula: '4 + 4 = 8 < 10' },
          { t: 0.34, titulo: '2. Os dois segmentos giram tentando se encontrar', texto: 'Mesmo deitando completamente sobre a base, falta espaço (folga de 2 unidades)!', formula: 'Não se cruzam ⇒ Impossível!' },
          { t: 0.68, titulo: '3. Aumentamos c para 7 (4 + 7 = 11 > 10)', texto: 'Agora a soma dos lados menores supera a base: os arcos se cruzam acima da base!', formula: '4 + 7 = 11 > 10 ✓' },
          { t: 0.90, titulo: '4. Condição de existência comprovada!', texto: 'Cada lado deve ser estritamente menor que a soma dos outros dois.', formula: 'a < b + c' }
        ];
      }
      return [
        { t: 0, titulo: '1. Triângulo com ângulos α, β e γ', texto: 'Pintamos os três ângulos internos: α = 60°, β = 50° e γ = 70°.', formula: 'α + β + γ = ?' },
        { t: 0.30, titulo: '2. Destacamos os 3 cantos do triângulo', texto: 'Os três setores angulares se desprendem dos vértices mantendo suas aberturas exatas.', formula: 'Nenhuma abertura é alterada!' },
        { t: 0.66, titulo: '3. Reunimos os 3 vértices em um único ponto', texto: 'Os três ângulos encaixam lado a lado sobre uma linha reta horizontal.', formula: 'Formam um semicírculo perfeito!' },
        { t: 0.90, titulo: '4. Soma dos ângulos internos = 180°!', texto: '60° + 50° + 70° = 180° (sempre meia-volta para qualquer triângulo).', formula: 'α + β + γ = 180° ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> α = 60°</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> β = 50°</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> γ = 70°</span>';
    },
    render: function (t, s, g, h) {
      if (s.modoT === 'exist') {
        var esc = 24, Ax = 110, Ay = 212, Bx = Ax + 10 * esc;
        var pGrow = h.easeInOut(h.subT(t, 0.45, 0.85));
        var b = 4, c = h.lerp(4, 7, pGrow);
        var ok = b + c > 10.05;
        g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Bx, y2: Ay, stroke: '#0f172a', 'stroke-width': 3 }));
        h.txt(g, (Ax + Bx) / 2, Ay + 18, 'Base a = 10', { fill: '#0f172a', size: 11.5, weight: 800 });

        g.appendChild(h.el('path', { d: h.arcPath(Ax, Ay, b * esc, 0, 110), fill: 'none', stroke: '#2563eb', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
        g.appendChild(h.el('path', { d: h.arcPath(Bx, Ay, c * esc, 70, 180), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));

        if (ok) {
          var dx = (100 + b * b - c * c) / 20;
          var dy = Math.sqrt(Math.max(0, b * b - dx * dx));
          var Cx = Ax + dx * esc, Cy = Ay - dy * esc;
          g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, Ay], [Cx, Cy]]), fill: 'rgba(22,163,74,0.22)', stroke: '#16a34a', 'stroke-width': 2.5 }));
          g.appendChild(h.el('circle', { cx: Cx, cy: Cy, r: 5, fill: '#16a34a' }));
          h.txt(g, Cx, Cy - 12, 'Fechou! (4 + ' + h.fmt(c, 1) + ' > 10)', { fill: '#15803d', size: 11.5, weight: 800 });
          if (h.tools && t < 0.96) {
            var opC = h.tools.envelope(h.subT(t, 0.72, 0.96), 0.14, 0.25);
            h.tools.regua(g, Ax, Ay, Cx, Cy, { side: 1, margin: 12, graduada: true, tickStep: 12, width: 18, opacity: opC * 0.8 });
            h.tools.lapis(g, Cx, Cy, { cor: '#16a34a', angleDeg: -40, opacity: opC });
          }
        } else {
          var angT = h.lerp(45, 5, h.easeInOut(h.subT(t, 0.05, 0.40))) * Math.PI / 180;
          var exA = Ax + b * esc * Math.cos(angT), eyA = Ay - b * esc * Math.sin(angT);
          var exB = Bx - c * esc * Math.cos(angT), eyB = Ay - c * esc * Math.sin(angT);
          g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: exA, y2: eyA, stroke: '#2563eb', 'stroke-width': 3 }));
          g.appendChild(h.el('line', { x1: Bx, y1: Ay, x2: exB, y2: eyB, stroke: '#7c3aed', 'stroke-width': 3 }));
          h.txt(g, 230, 82, '4 + ' + h.fmt(c, 1) + ' ≤ 10 ⇒ Arcos não se tocam!', { fill: '#dc2626', size: 12, weight: 800 });
          if (h.tools) {
            if (t < 0.36) {
              h.tools.compasso(g, Ax, Ay, exA, eyA, { cor: '#2563eb', legLen: 88, opacity: 0.92 });
            } else {
              h.tools.compasso(g, Bx, Ay, exB, eyB, { cor: '#7c3aed', legLen: 94, opacity: 0.92 });
            }
          }
        }
        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: ok ? '#f0fdf4' : '#fef2f2', stroke: ok ? '#86efac' : '#fca5a5', 'stroke-width': 1.4 }));
        h.txt(g, 230, 276, ok ? 'b + c = ' + h.fmt(b + c, 1) + ' > 10  ⇒  Triângulo EXISTE!' : 'b + c = ' + h.fmt(b + c, 1) + ' ≤ 10  ⇒  Impossível fechar!', { fill: ok ? '#15803d' : '#b91c1c', size: 11.5, weight: 800 });
        return;
      }

      // Soma = 180° (3 setores migram para um único ponto formando semicírculo)
      var A = [108, 178], B = [352, 178], C = [208, 52];
      var pMove = h.easeInOut(h.subT(t, 0.18, 0.80));
      var pFin = h.easeInOut(h.subT(t, 0.80, 1.0));
      var Px = 230, Py = 228, R = 38;

      g.appendChild(h.el('polygon', { points: h.polyPts([A, B, C]), fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': 2.2, opacity: 1 - pMove * 0.45 }));
      // Reta raso na base destino
      g.appendChild(h.el('line', { x1: 110, y1: Py, x2: 350, y2: Py, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '5 3', opacity: pMove }));

      // Setor α (60°) sai de A -> [0°, 60°] em P
      var ax = h.lerp(A[0], Px, pMove), ay = h.lerp(A[1], Py, pMove);
      g.appendChild(h.el('path', { d: h.wedgePath(ax, ay, R, 0, 60), fill: 'rgba(37,99,235,0.34)', stroke: '#2563eb', 'stroke-width': 2 }));

      // Setor γ (70°) sai de C -> [60°, 130°] em P
      var cx = h.lerp(C[0], Px, pMove), cy = h.lerp(C[1], Py, pMove);
      g.appendChild(h.el('path', { d: h.wedgePath(cx, cy, R, h.lerp(240, 60, pMove), h.lerp(310, 130, pMove)), fill: 'rgba(22,163,74,0.34)', stroke: '#16a34a', 'stroke-width': 2 }));

      // Setor β (50°) sai de B -> [130°, 180°] em P
      var bx = h.lerp(B[0], Px, pMove), by = h.lerp(B[1], Py, pMove);
      g.appendChild(h.el('path', { d: h.wedgePath(bx, by, R, 130, 180), fill: 'rgba(124,58,237,0.34)', stroke: '#7c3aed', 'stroke-width': 2 }));

      if (pFin > 0.05) {
        if (h.tools) {
          h.tools.transferidor(g, Px, Py, 56, 0, { opacity: pFin * 0.72 });
        }
        g.appendChild(h.el('path', { d: h.arcPath(Px, Py, R + 8, 0, 180), fill: 'none', stroke: '#dc2626', 'stroke-width': 2.2, opacity: pFin }));
        h.txt(g, Px, Py - R - 24, '60° + 70° + 50° = 180°!', { fill: '#b91c1c', size: 12.5, weight: 800, opacity: pFin });
      }

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Os 3 ângulos internos sempre formam exatamente meia-volta (180°)', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 7. VOLUME POR CAMADAS 3D (mod-126-127) */
  D.register('volume-camadas-3d', {
    kicker: 'Demonstração Animada • Volume de Blocos Retangulares',
    titulo: 'Contando Cubos Unitários: Base (a × b) × Camadas (c)',
    subtitulo: 'Ajuste as dimensões e veja o paralelepípedo ser preenchido cubo a cubo e camada por camada.',
    duracaoMs: 6400,
    controles: [
      { id: 'c', label: 'Altura / Camadas (<strong>c</strong>)', min: 2, max: 4, step: 1, value: 3, unit: ' cam.', cor: 'purple' }
    ],
    etapas: function (s) {
      var a = 4, b = 3, c = s.c, base = a * b, tot = base * c;
      return [
        { t: 0, titulo: '1. Primeira fileira (4 cubos)', texto: 'Alinhamos a = 4 cubinhos unitários de 1 cm³ ao longo do comprimento.', formula: '1 fileira = 4 cubos' },
        { t: 0.28, titulo: '2. Primeira camada completa (4 × 3 = 12)', texto: 'Com b = 3 fileiras, fechamos a área da base com 12 cubos.', formula: 'Área da base = 4 × 3 = ' + base + ' cubos' },
        { t: 0.62, titulo: '3. Empilhando ' + c + ' camadas iguais', texto: 'Cada nova camada acrescenta exatamente mais ' + base + ' cubinhos.', formula: c + ' camadas × ' + base + ' cubos' },
        { t: 0.90, titulo: '4. Volume total = ' + tot + ' u³!', texto: 'Multiplicando comprimento × largura × altura obtemos todos os ' + tot + ' cubos.', formula: 'V = 4 · 3 · ' + c + ' = ' + tot + ' u³' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Camada 1</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Camada 2</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Camadas superiores</span>';
    },
    render: function (t, s, g, h) {
      var a = 4, b = 3, c = s.c, tot = a * b * c;
      var vis = Math.max(1, Math.min(tot, Math.round(1 + h.easeInOut(t) * (tot - 1))));
      var u = 22, ox = 218, oy = 186;
      var pal = [
        ['#dbeafe', '#93c5fd', '#3b82f6'],
        ['#ede9fe', '#c4b5fd', '#7c3aed'],
        ['#dcfce7', '#86efac', '#16a34a'],
        ['#fef3c7', '#fcd34d', '#d97706']
      ];
      function drawCube(ix, iy, iz) {
        var col = pal[iz % pal.length];
        var px = ox + (ix - iy) * u * 0.86;
        var py = oy + (ix + iy) * u * 0.46 - iz * u * 0.92;
        var dx = u * 0.86, dy = u * 0.46, dz = u * 0.92;
        g.appendChild(h.el('polygon', { points: h.polyPts([[px, py - dz], [px + dx, py - dz + dy], [px, py - dz + 2 * dy], [px - dx, py - dz + dy]]), fill: col[0], stroke: '#1e293b', 'stroke-width': 0.9 }));
        g.appendChild(h.el('polygon', { points: h.polyPts([[px - dx, py - dz + dy], [px, py - dz + 2 * dy], [px, py + 2 * dy], [px - dx, py + dy]]), fill: col[1], stroke: '#1e293b', 'stroke-width': 0.9 }));
        g.appendChild(h.el('polygon', { points: h.polyPts([[px + dx, py - dz + dy], [px, py - dz + 2 * dy], [px, py + 2 * dy], [px + dx, py + dy]]), fill: col[2], stroke: '#1e293b', 'stroke-width': 0.9 }));
      }
      var cnt = 0;
      for (var z = 0; z < c; z++) {
        for (var y = 0; y < b; y++) {
          for (var x = 0; x < a; x++) {
            cnt++;
            if (cnt <= vis) drawCube(x, y, z);
          }
        }
      }
      h.txt(g, 370, 86, 'Cubos:', { fill: '#475569', size: 11, weight: 700 });
      h.txt(g, 370, 114, vis + ' / ' + tot, { fill: '#1d4ed8', size: 18, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'V = (4 × 3) × ' + c + ' camadas = 12 × ' + c + ' = ' + tot + ' cubos unitários', { fill: '#0f172a', size: 11.8, weight: 800 });
    }
  });

  /* 8. REGRA DE SINAIS POR PADRÃO (mod-10 — Lab + Teoria) */
  D.register('regra-sinais-padrao', {
    kicker: 'Demonstração Animada • Padrão Numérico',
    titulo: 'Por que (−) × (−) = (+)? Veja o Padrão da Tabuada!',
    subtitulo: 'Descendo de 1 em 1 no segundo fator da tabuada de (−a), o resultado SEMPRE aumenta +a — cruzando o zero para os positivos!',
    duracaoMs: 6400,
    controles: [
      { id: 'k', label: 'Fator negativo (<strong>−a</strong>)', min: 2, max: 5, step: 1, value: 3, unit: '', cor: 'purple' }
    ],
    etapas: function (s) {
      var k = s.k;
      return [
        { t: 0, titulo: '1. Parte conhecida: (−' + k + ') × positivo', texto: '(−' + k + ')·2 = −' + (2 * k) + ' e (−' + k + ')·1 = −' + k + '. Repare: ao diminuir o 2º fator em 1, o resultado SOBE +' + k + '!', formula: 'Padrão constante: +' + k + ' a cada linha' },
        { t: 0.34, titulo: '2. Passando pelo zero: (−' + k + ') × 0 = 0', texto: 'Seguindo o mesmo passo +' + k + ', chegamos exatamente em −' + k + ' + ' + k + ' = 0.', formula: '(−' + k + ') · 0 = 0' },
        { t: 0.68, titulo: '3. Cruzando para os negativos: (−' + k + ') × (−1) = +' + k, texto: 'Mantendo a regularidade (+' + k + '), 0 + ' + k + ' resulta obrigatoriamente em +' + k + '!', formula: '(−' + k + ') · (−1) = +' + k },
        { t: 0.90, titulo: '4. Regra confirmada: (−' + k + ') × (−2) = +' + (2 * k) + '!', texto: 'A consistência da matemática exige que negativo × negativo seja POSITIVO.', formula: '(−) × (−) = (+) ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Produto negativo</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#64748b;"></span> Zero</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Produto positivo (+a a cada passo)</span>';
    },
    render: function (t, s, g, h) {
      var k = s.k;
      var rows = [
        { f: '2', r: -2 * k, col: '#dc2626', bg: '#fef2f2' },
        { f: '1', r: -k, col: '#dc2626', bg: '#fef2f2' },
        { f: '0', r: 0, col: '#475569', bg: '#f1f5f9' },
        { f: '(−1)', r: k, col: '#15803d', bg: '#dcfce7' },
        { f: '(−2)', r: 2 * k, col: '#15803d', bg: '#dcfce7' }
      ];
      var prog = h.easeInOut(t);
      var vis = 1 + prog * 4;

      g.appendChild(h.el('rect', { x: 26, y: 24, width: 408, height: 218, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      for (var i = 0; i < rows.length; i++) {
        var op = h.clamp(vis - i, 0, 1);
        if (op <= 0.02) continue;
        var y = 40 + i * 38;
        var rw = rows[i];
        g.appendChild(h.el('rect', { x: 46, y: y, width: 252, height: 30, rx: 6, fill: rw.bg, stroke: rw.col, 'stroke-width': i >= 3 ? 1.8 : 1.2, opacity: op }));
        var resStr = rw.r > 0 ? '+' + rw.r : String(rw.r);
        h.txt(g, 172, y + 20, '(−' + k + ')  ×  ' + rw.f + '   =   ' + resStr, { fill: rw.col, size: 13.5, weight: 800, opacity: op });
        if (i > 0) {
          // Seta de passo +k à direita
          g.appendChild(h.el('path', { d: 'M 306 ' + (y - 16) + ' Q 332 ' + (y - 4) + ' 306 ' + (y + 12), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2, opacity: op }));
          h.txt(g, 356, y - 1, '+' + k, { fill: '#6d28d9', size: 12, weight: 800, opacity: op });
        }
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f0fdf4', stroke: '#86efac', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, 'A cada passo o resultado sobe +' + k + '  ⇒  (−' + k + ') · (−2) = +' + (2 * k), { fill: '#15803d', size: 11.8, weight: 800 });
    }
  });

  /* 9. MMC E MDC VISUAIS (mod-21-22 mmc, mod-23-24 mdc) */
  D.register('mmc-mdc-visual', function (ctx) {
    var mdc = ctx.op === 'mdc';
    return {
      kicker: 'Demonstração Animada • ' + (mdc ? 'Máximo Divisor Comum' : 'Mínimo Múltiplo Comum'),
      titulo: mdc ? 'MDC por Quadrados Máximos (Algoritmo de Euclides)' : 'MMC: O Primeiro Encontro de Dois Ciclos na Reta',
      subtitulo: mdc ? 'Veja o retângulo 12 × 8 ser ladrilhado pelos maiores quadrados possíveis até zerar o resto!' : 'Acompanhe dois corredores dando saltos de tamanhos diferentes até pousarem juntos no primeiro múltiplo comum!',
      duracaoMs: 6200,
      controles: mdc ? [
        {
          tipo: 'opcoes', id: 'parM', label: 'Retângulo (A × B)', value: '12x8',
          opcoes: [
            { valor: '12x8', rotulo: 'MDC(12, 8) = 4' },
            { valor: '15x6', rotulo: 'MDC(15, 6) = 3' }
          ]
        }
      ] : [
        {
          tipo: 'opcoes', id: 'parC', label: 'Par de ciclos', value: '4-6',
          opcoes: [
            { valor: '4-6', rotulo: 'MMC(4, 6) = 12' },
            { valor: '3-5', rotulo: 'MMC(3, 5) = 15' }
          ]
        }
      ],
      etapas: function (s) {
        if (mdc) {
          var is15 = s.parM === '15x6';
          return [
            { t: 0, titulo: is15 ? '1. Retângulo inicial 15 × 6' : '1. Retângulo inicial 12 × 8', texto: 'Queremos o maior quadrado que ladrilha exatamente todo o retângulo sem sobras.', formula: is15 ? 'MDC(15, 6) = ?' : 'MDC(12, 8) = ?' },
            { t: 0.30, titulo: is15 ? '2. Retiramos quadrados 6 × 6' : '2. Retiramos o maior quadrado possível (8 × 8)', texto: is15 ? 'Cabem dois quadrados 6×6 e sobra uma faixa 3 × 6.' : 'Cabe um quadrado 8×8 e sobra um retângulo 4 × 8.', formula: is15 ? '15 = 2·6 + 3 (sobra 3×6)' : '12 = 1·8 + 4 (sobra 4×8)' },
            { t: 0.64, titulo: is15 ? '3. A sobra 3 × 6 recebe dois quadrados 3 × 3!' : '3. A sobra 4 × 8 recebe dois quadrados 4 × 4!', texto: 'A última sobra foi preenchida sem resto algum!', formula: is15 ? '6 = 2·3 + 0' : '8 = 2·4 + 0' },
            { t: 0.90, titulo: is15 ? '4. MDC(15, 6) = 3!' : '4. MDC(12, 8) = 4!', texto: 'O lado do menor quadrado que encaixa sem resto é o MDC exato.', formula: is15 ? 'MDC(15, 6) = 3 ✓' : 'MDC(12, 8) = 4 ✓' }
          ];
        }
        var is35 = s.parC === '3-5';
        return [
          { t: 0, titulo: is35 ? '1. Partida em 0: saltos de 3 e de 5' : '1. Partida em 0: saltos de 4 e de 6', texto: 'O corredor azul salta de ' + (is35 ? 3 : 4) + ' em ' + (is35 ? 3 : 4) + '; o roxo salta de ' + (is35 ? 5 : 6) + ' em ' + (is35 ? 5 : 6) + '.', formula: 'Partida simultânea no 0' },
          { t: 0.32, titulo: '2. Primeiros múltiplos (ainda não coincidem)', texto: 'Os marcadores avançam em ritmos diferentes pela reta numérica.', formula: is35 ? 'Azul: 3, 6, 9... • Roxo: 5, 10...' : 'Azul: 4, 8... • Roxo: 6...' },
          { t: 0.68, titulo: '3. Aproximação do primeiro encontro!', texto: 'Ambos os arcos convergem exatamente para a mesma marca.', formula: is35 ? '5×3 = 3×5 = 15' : '3×4 = 2×6 = 12' },
          { t: 0.90, titulo: is35 ? '4. Primeiro encontro: MMC(3, 5) = 15!' : '4. Primeiro encontro: MMC(4, 6) = 12!', texto: 'Esse é o menor múltiplo comum positivo dos dois números.', formula: is35 ? 'MMC(3, 5) = 15 ✓' : 'MMC(4, 6) = 12 ✓' }
        ];
      },
      legenda: function () {
        return mdc ?
          '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1ª divisão</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Quadrado MDC (encaixe exato)</span>' :
          '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Múltiplos do 1º</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Múltiplos do 2º</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Encontro (MMC)</span>';
      },
      render: function (t, s, g, h) {
        if (mdc) {
          var is15 = s.parM === '15x6';
          var W = is15 ? 15 : 12, H = is15 ? 6 : 8, ans = is15 ? 3 : 4;
          var esc = is15 ? 23 : 24;
          var x0 = (460 - W * esc) / 2, y0 = (232 - H * esc) / 2 + 12;
          var p1 = h.easeInOut(h.subT(t, 0.12, 0.45));
          var p2 = h.easeInOut(h.subT(t, 0.48, 0.85));
          var p3 = h.easeInOut(h.subT(t, 0.82, 1.0));

          g.appendChild(h.el('rect', { x: x0, y: y0, width: W * esc, height: H * esc, fill: '#f8fafc', stroke: '#0f172a', 'stroke-width': 2.2 }));
          if (!is15) {
            // 8x8 azul
            g.appendChild(h.el('rect', { x: x0, y: y0, width: 8 * esc * p1, height: 8 * esc, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
            if (p1 > 0.5) h.txt(g, x0 + 4 * esc, y0 + 4 * esc + 4, '8 × 8', { fill: '#1d4ed8', size: 13, weight: 800, opacity: p1 });
            // dois 4x4 verdes
            if (p2 > 0.02) {
              g.appendChild(h.el('rect', { x: x0 + 8 * esc, y: y0, width: 4 * esc, height: 4 * esc * Math.min(1, p2 * 2), fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
              g.appendChild(h.el('rect', { x: x0 + 8 * esc, y: y0 + 4 * esc, width: 4 * esc, height: 4 * esc * h.subT(p2, 0.45, 1), fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
              if (p2 > 0.7) {
                h.txt(g, x0 + 10 * esc, y0 + 2 * esc + 4, '4×4', { fill: '#15803d', size: 12, weight: 800 });
                h.txt(g, x0 + 10 * esc, y0 + 6 * esc + 4, '4×4', { fill: '#15803d', size: 12, weight: 800 });
              }
            }
          } else {
            // dois 6x6 azuis
            g.appendChild(h.el('rect', { x: x0, y: y0, width: 6 * esc * Math.min(1, p1 * 2), height: 6 * esc, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
            g.appendChild(h.el('rect', { x: x0 + 6 * esc, y: y0, width: 6 * esc * h.subT(p1, 0.45, 1), height: 6 * esc, fill: '#bfdbfe', stroke: '#2563eb', 'stroke-width': 2 }));
            if (p1 > 0.6) {
              h.txt(g, x0 + 3 * esc, y0 + 3 * esc + 4, '6×6', { fill: '#1d4ed8', size: 12, weight: 800 });
              h.txt(g, x0 + 9 * esc, y0 + 3 * esc + 4, '6×6', { fill: '#1d4ed8', size: 12, weight: 800 });
            }
            // dois 3x3 verdes
            if (p2 > 0.02) {
              g.appendChild(h.el('rect', { x: x0 + 12 * esc, y: y0, width: 3 * esc, height: 3 * esc * Math.min(1, p2 * 2), fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
              g.appendChild(h.el('rect', { x: x0 + 12 * esc, y: y0 + 3 * esc, width: 3 * esc, height: 3 * esc * h.subT(p2, 0.45, 1), fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
              if (p2 > 0.7) {
                h.txt(g, x0 + 13.5 * esc, y0 + 1.5 * esc + 4, '3×3', { fill: '#15803d', size: 11, weight: 800 });
                h.txt(g, x0 + 13.5 * esc, y0 + 4.5 * esc + 4, '3×3', { fill: '#15803d', size: 11, weight: 800 });
              }
            }
          }
          // Malha fina do MDC na conclusão
          if (p3 > 0.1) {
            for (var gx = ans; gx < W; gx += ans) g.appendChild(h.el('line', { x1: x0 + gx * esc, y1: y0, x2: x0 + gx * esc, y2: y0 + H * esc, stroke: '#16a34a', 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: p3 }));
            for (var gy = ans; gy < H; gy += ans) g.appendChild(h.el('line', { x1: x0, y1: y0 + gy * esc, x2: x0 + W * esc, y2: y0 + gy * esc, stroke: '#16a34a', 'stroke-width': 1.2, 'stroke-dasharray': '3 3', opacity: p3 }));
          }
          g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f0fdf4', stroke: '#86efac', 'stroke-width': 1.4 }));
          h.txt(g, 230, 276, 'MDC(' + W + ', ' + H + ') = ' + ans + ' (maior quadrado que ladrilha sem resto!)', { fill: '#15803d', size: 11.5, weight: 800 });
          return;
        }

        // MMC
        var is35 = s.parC === '3-5';
        var a = is35 ? 3 : 4, b = is35 ? 5 : 6, mmc = is35 ? 15 : 12;
        var xL = 36, xR = 424, yLine = 152;
        function px(v) { return xL + (v / mmc) * (xR - xL); }
        g.appendChild(h.el('line', { x1: xL, y1: yLine, x2: xR, y2: yLine, stroke: '#334155', 'stroke-width': 2.4 }));
        for (var v = 0; v <= mmc; v++) {
          var xv = px(v);
          g.appendChild(h.el('line', { x1: xv, y1: yLine - 5, x2: xv, y2: yLine + 5, stroke: '#64748b', 'stroke-width': 1.4 }));
          if (v % 3 === 0 || v === mmc || v === a || v === b || mmc <= 12) {
            h.txt(g, xv, yLine + 18, String(v), { fill: v === mmc ? '#15803d' : '#475569', size: 9.5, weight: 700 });
          }
        }
        var pMove = h.easeInOut(h.subT(t, 0.06, 0.88));
        var pFin = h.easeInOut(h.subT(t, 0.86, 1.0));
        var cur = pMove * mmc;

        // Saltos de a (acima, azul)
        for (var i = 0; i < mmc / a; i++) {
          var fa = h.subT(cur, i * a, (i + 1) * a);
          if (fa > 0.01) {
            var u0 = px(i * a), u1 = px((i + 1) * a);
            g.appendChild(h.el('path', { d: 'M ' + u0.toFixed(1) + ' ' + (yLine - 4) + ' Q ' + ((u0 + u1) / 2).toFixed(1) + ' ' + (yLine - 62) + ' ' + u1.toFixed(1) + ' ' + (yLine - 4), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.3, opacity: fa }));
          }
        }
        // Saltos de b (abaixo, roxo)
        for (var j = 0; j < mmc / b; j++) {
          var fb = h.subT(cur, j * b, (j + 1) * b);
          if (fb > 0.01) {
            var w0 = px(j * b), w1 = px((j + 1) * b);
            g.appendChild(h.el('path', { d: 'M ' + w0.toFixed(1) + ' ' + (yLine + 4) + ' Q ' + ((w0 + w1) / 2).toFixed(1) + ' ' + (yLine + 64) + ' ' + w1.toFixed(1) + ' ' + (yLine + 4), fill: 'none', stroke: '#7c3aed', 'stroke-width': 2.3, opacity: fb }));
          }
        }
        g.appendChild(h.el('circle', { cx: px(cur), cy: yLine - 6, r: 5, fill: '#2563eb' }));
        g.appendChild(h.el('circle', { cx: px(cur), cy: yLine + 6, r: 5, fill: '#7c3aed' }));
        if (pFin > 0.05) {
          g.appendChild(h.el('circle', { cx: px(mmc), cy: yLine, r: 9, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 2, opacity: pFin }));
          h.txt(g, px(mmc) - 24, yLine - 66, 'MMC = ' + mmc + '!', { fill: '#15803d', size: 13, weight: 800, opacity: pFin });
        }
        g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
        h.txt(g, 230, 276, 'Saltos de ' + a + ' (azul) e de ' + b + ' (roxo) se encontram em MMC(' + a + ', ' + b + ') = ' + mmc, { fill: '#0f172a', size: 11.5, weight: 800 });
      }
    };
  });

  /* 10. DIVISÃO DE FRAÇÕES EM BARRAS (mod-33-34) */
  D.register('fracoes-divisao-barras', {
    kicker: 'Demonstração Animada • Divisão de Frações',
    titulo: 'Por que Dividir por 1/b é Multiplicar por b?',
    subtitulo: 'Veja quantos pedaços de 1/4 cabem dentro de 3/2: dividir é contar quantas vezes o divisor cabe no dividendo!',
    duracaoMs: 6000,
    controles: [
      { id: 'metades', label: 'Dividendo (<strong>n / 2</strong>)', min: 1, max: 3, step: 1, value: 3, unit: '/2', cor: 'blue' }
    ],
    etapas: function (s) {
      var n = s.metades, ans = n * 2;
      return [
        { t: 0, titulo: '1. Dividendo: ' + n + '/2 em barras', texto: 'Representamos ' + n + ' metades (' + n + '/2). Queremos saber quantos pedaços de 1/4 cabem aqui.', formula: n + '/2 ÷ 1/4 = ?' },
        { t: 0.30, titulo: '2. Cada 1/2 equivale a DOIS quartos (2/4)', texto: 'Dividimos cada barra de 1/2 ao meio para alinhar na mesma unidade (quartos).', formula: '1/2 = 2/4' },
        { t: 0.65, titulo: '3. Encaixando os blocos de 1/4 um a um', texto: 'Os blocos roxos de 1/4 preenchem exatamente toda a faixa azul.', formula: 'Cabem ' + ans + ' blocos de 1/4!' },
        { t: 0.90, titulo: '4. Regra comprovada: multiplica pelo inverso!', texto: n + '/2 ÷ 1/4 = ' + n + '/2 × 4/1 = ' + (n * 4) + '/2 = ' + ans + '.', formula: n + '/2 ÷ 1/4 = ' + n + '/2 × 4 = ' + ans + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Dividendo (n/2)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Blocos de 1/4 medidos</span>';
    },
    render: function (t, s, g, h) {
      var n = s.metades, ans = n * 2;
      var x0 = 56, W = 348, uHalf = W / 3, uQ = uHalf / 2;
      var pSplit = h.easeInOut(h.subT(t, 0.16, 0.44));
      var pFill = h.easeInOut(h.subT(t, 0.46, 0.90));
      var pFin = h.easeInOut(h.subT(t, 0.86, 1.0));

      // Barra superior: dividendo n/2
      h.txt(g, x0, 56, 'Dividendo: ' + n + '/2', { fill: '#1d4ed8', size: 12, weight: 800, anchor: 'start' });
      for (var i = 0; i < n; i++) {
        g.appendChild(h.el('rect', { x: x0 + i * uHalf, y: 66, width: uHalf - 2, height: 50, rx: 5, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
        h.txt(g, x0 + (i + 0.5) * uHalf, 96, '1/2', { fill: '#1e40af', size: 13, weight: 800 });
        if (pSplit > 0.05) {
          g.appendChild(h.el('line', { x1: x0 + (i + 0.5) * uHalf, y1: 66, x2: x0 + (i + 0.5) * uHalf, y2: 66 + 50 * pSplit, stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
        }
      }

      // Barra inferior: medindo em pedaços de 1/4
      h.txt(g, x0, 148, 'Quantos pedaços de 1/4 cabem?', { fill: '#6d28d9', size: 12, weight: 800, anchor: 'start' });
      var vis = Math.floor(pFill * ans);
      for (var j = 0; j < ans; j++) {
        var fj = j < vis ? 1 : (j === vis ? (pFill * ans - vis) : 0);
        if (fj > 0.02) {
          var yJ = h.lerp(186, 158, fj);
          g.appendChild(h.el('rect', { x: x0 + j * uQ, y: yJ, width: uQ - 2, height: 48, rx: 5, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2, opacity: fj }));
          h.txt(g, x0 + (j + 0.5) * uQ, yJ + 22, '1/4', { fill: '#5b21b6', size: 10.5, weight: 800, opacity: fj });
          h.txt(g, x0 + (j + 0.5) * uQ, yJ + 38, '#' + (j + 1), { fill: '#15803d', size: 10, weight: 800, opacity: fj });
        }
      }
      if (pFin > 0.1) {
        h.txt(g, 230, 232, 'Cabem exatamente ' + ans + ' pedaços de 1/4! ✓', { fill: '#15803d', size: 12.5, weight: 800, opacity: pFin });
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, n + '/2  ÷  1/4  =  ' + n + '/2  ×  4/1  =  ' + ans, { fill: '#0f172a', size: 12.5, weight: 800 });
    }
  });

  /* 11. EXPOENTE ZERO E NEGATIVO — ESCADA DE POTÊNCIAS (mod-40 — Lab + Teoria) */
  D.register('expoente-negativo-escada', {
    kicker: 'Demonstração Animada • Escada das Potências',
    titulo: 'Por que a⁰ = 1 e a⁻ⁿ = 1/aⁿ? Desça a Escada!',
    subtitulo: 'A cada degrau que o expoente cai em 1, dividimos o valor anterior pela base — sem nunca criar número negativo!',
    duracaoMs: 6400,
    controles: [
      { id: 'base', label: 'Base (<strong>a</strong>)', min: 2, max: 3, step: 1, value: 2, unit: '', cor: 'blue' }
    ],
    etapas: function (s) {
      var b = s.base;
      return [
        { t: 0, titulo: '1. Expoentes positivos (' + b + '³ e ' + b + '²)', texto: b + '³ = ' + (b * b * b) + ' e ' + b + '² = ' + (b * b) + '. Para descer 1 no expoente, dividimos por ' + b + '!', formula: 'Regra do degrau: ÷ ' + b },
        { t: 0.30, titulo: '2. Chegando ao expoente ZERO: ' + b + '⁰ = 1', texto: 'De ' + b + '¹ = ' + b + ', dividimos por ' + b + ': ' + b + ' ÷ ' + b + ' = 1 (nunca 0!).', formula: b + '⁰ = ' + b + ' ÷ ' + b + ' = 1' },
        { t: 0.62, titulo: '3. Expoente −1 gera fração: ' + b + '⁻¹ = 1/' + b, texto: 'Dividindo 1 por ' + b + ' obtemos 1/' + b + '. O sinal negativo no expoente INVERTE a base!', formula: b + '⁻¹ = 1 / ' + b },
        { t: 0.88, titulo: '4. Expoente −2: ' + b + '⁻² = 1/' + (b * b) + ' (sempre positivo!)', texto: 'Dividindo mais uma vez por ' + b + ', chegamos em 1/' + (b * b) + ' = 1/' + b + '².', formula: b + '⁻ⁿ = 1 / ' + b + 'ⁿ ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Expoentes positivos</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Expoente zero (= 1)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Expoentes negativos (frações)</span>';
    },
    render: function (t, s, g, h) {
      var b = s.base;
      var degs = [
        { exp: '³', val: String(b * b * b), col: '#2563eb', bg: '#dbeafe' },
        { exp: '²', val: String(b * b), col: '#2563eb', bg: '#dbeafe' },
        { exp: '¹', val: String(b), col: '#2563eb', bg: '#eff6ff' },
        { exp: '⁰', val: '1', col: '#15803d', bg: '#dcfce7' },
        { exp: '⁻¹', val: '1/' + b, col: '#6d28d9', bg: '#ede9fe' },
        { exp: '⁻²', val: '1/' + (b * b), col: '#6d28d9', bg: '#ddd6fe' }
      ];
      var vis = 1 + h.easeInOut(t) * (degs.length - 1);
      g.appendChild(h.el('rect', { x: 22, y: 24, width: 416, height: 218, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));

      for (var i = 0; i < degs.length; i++) {
        var op = h.clamp(vis - i, 0, 1);
        if (op <= 0.02) continue;
        var x = 34 + i * 65, y = 42 + i * 28;
        var dg = degs[i];
        g.appendChild(h.el('rect', { x: x, y: y, width: 58, height: 48, rx: 7, fill: dg.bg, stroke: dg.col, 'stroke-width': i >= 3 ? 2 : 1.5, opacity: op }));
        h.txt(g, x + 29, y + 19, b + dg.exp, { fill: dg.col, size: 12, weight: 800, opacity: op });
        h.txt(g, x + 29, y + 38, '= ' + dg.val, { fill: '#0f172a', size: 11.5, weight: 800, opacity: op });
        if (i > 0) {
          h.txt(g, x - 4, y - 4, '÷' + b, { fill: '#dc2626', size: 9.5, weight: 800, opacity: op });
        }
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f5f3ff', stroke: '#c4b5fd', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, 'Expoente negativo INVERTE a base: ' + b + '⁻² = 1/' + b + '² = 1/' + (b * b) + ' > 0', { fill: '#5b21b6', size: 11.8, weight: 800 });
    }
  });

  /* 12. INEQUAÇÃO: ESPELHO NA RETA AO MULTIPLICAR POR −1 (mod-83-84) */
  D.register('inequacao-espelho-reta', {
    kicker: 'Demonstração Animada • Inequações do 1º Grau',
    titulo: 'Por que Multiplicar por (−1) INVERTE o Sinal da Desigualdade?',
    subtitulo: 'Multiplicar por −1 reflete todos os pontos pelo zero (espelho): quem estava à direita vai para a esquerda!',
    duracaoMs: 6200,
    controles: [
      { id: 'a', label: 'Ponto azul (<strong>a</strong>)', min: 1, max: 3, step: 1, value: 2, unit: '', cor: 'blue' },
      { id: 'b', label: 'Ponto roxo (<strong>b</strong>)', min: 4, max: 6, step: 1, value: 5, unit: '', cor: 'purple' }
    ],
    etapas: function (s) {
      var a = s.a, b = s.b;
      return [
        { t: 0, titulo: '1. Situação inicial: ' + a + ' < ' + b, texto: 'Na reta numérica, ' + a + ' está à ESQUERDA de ' + b + ', logo ' + a + ' é menor que ' + b + '.', formula: a + ' < ' + b },
        { t: 0.30, titulo: '2. Aplicamos o espelho ×(−1) pelo zero', texto: 'Multiplicar por −1 reflete cada número em torno da origem 0: ' + a + ' → −' + a + ' e ' + b + ' → −' + b + '.', formula: 'Reflexão simétrica em torno de 0' },
        { t: 0.68, titulo: '3. As posições relativas se INVERTEM!', texto: 'Agora −' + b + ' fica à ESQUERDA de −' + a + '! Quem era maior ficou mais negativo (menor).', formula: '−' + a + ' > −' + b },
        { t: 0.90, titulo: '4. Regra geral em inequações!', texto: 'Sempre que multiplicar ou dividir uma inequação por número negativo, INVERTEREMOS < para > (e vice-versa).', formula: '−x < ' + a + '  ⇒  ×(−1)  ⇒  x > −' + a }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> a → −a</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> b → −b</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Espelho (origem 0)</span>';
    },
    render: function (t, s, g, h) {
      var a = s.a, b = s.b;
      var xL = 36, xR = 424, yLine = 156;
      function px(v) { return xL + ((v + 7) / 14) * (xR - xL); }
      var pFlip = h.easeInOut(h.subT(t, 0.16, 0.80));
      var pFin = h.easeInOut(h.subT(t, 0.80, 1.0));

      // Espelho no 0
      g.appendChild(h.el('line', { x1: px(0), y1: 68, x2: px(0), y2: 222, stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }));
      h.txt(g, px(0), 58, 'Espelho ×(−1)', { fill: '#dc2626', size: 10.5, weight: 800 });

      // Reta numérica -6..6 (espaçamento ~28px, passo de 2 para 0 overlap)
      g.appendChild(h.el('line', { x1: xL, y1: yLine, x2: xR, y2: yLine, stroke: '#334155', 'stroke-width': 2.4 }));
      for (var v = -6; v <= 6; v += 2) {
        var xv = px(v);
        g.appendChild(h.el('line', { x1: xv, y1: yLine - 6, x2: xv, y2: yLine + 6, stroke: v === 0 ? '#dc2626' : '#64748b', 'stroke-width': v === 0 ? 2.4 : 1.5 }));
        h.txt(g, xv, yLine + 22, String(v), { fill: v === 0 ? '#dc2626' : '#475569', size: 10.5, weight: 800 });
      }

      // Pontos originais fantasmas
      g.appendChild(h.el('circle', { cx: px(a), cy: yLine, r: 5, fill: 'none', stroke: '#93c5fd', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: px(b), cy: yLine, r: 5, fill: 'none', stroke: '#c4b5fd', 'stroke-width': 2 }));

      // Pontos refletidos em arco semicircular sobre o 0
      var va = h.lerp(a, -a, pFlip), vb = h.lerp(b, -b, pFlip);
      var liftA = Math.sin(pFlip * Math.PI) * 34;
      var liftB = Math.sin(pFlip * Math.PI) * 58;
      g.appendChild(h.el('circle', { cx: px(va), cy: yLine - liftA, r: 7, fill: '#2563eb', stroke: '#ffffff', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: px(vb), cy: yLine - liftB, r: 7, fill: '#7c3aed', stroke: '#ffffff', 'stroke-width': 2 }));
      h.txt(g, px(va), yLine - liftA - 12, pFlip > 0.5 ? '−' + a : String(a), { fill: '#1d4ed8', size: 12, weight: 800 });
      h.txt(g, px(vb), yLine - liftB - 12, pFlip > 0.5 ? '−' + b : String(b), { fill: '#6d28d9', size: 12, weight: 800 });

      // Sinal central ao vivo
      var sig = pFlip < 0.5 ? (a + '  <  ' + b) : ('−' + a + '  >  −' + b + '  (INVERTEU!)');
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: pFin > 0.2 ? '#fef2f2' : '#f1f5f9', stroke: pFin > 0.2 ? '#dc2626' : '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, sig, { fill: pFin > 0.2 ? '#b91c1c' : '#0f172a', size: 12.5, weight: 800 });
    }
  });
})();
