/* =========================================================================
   CMAT — Fase 2 (Lotes 2A + 2B): Demonstrações Animadas dos Livros 6 e 7
   Chaves registradas em window.CMAT_DEMO:
     1. arquimedes-inscrito-circunscrito (mod-134-135)
     2. potencia-ponto                  (mod-144)
     3. teste-reta-vertical             (mod-103-104)
     4. parabola-ponto-a-ponto          (mod-112-113)
     5. concavidade-varredura           (mod-114)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  function desenharEixos(g, h, x0, y0, w, hh, xMin, xMax, yMin, yMax) {
    function px(x) { return x0 + ((x - xMin) / (xMax - xMin)) * w; }
    function py(y) { return y0 + hh - ((y - yMin) / (yMax - yMin)) * hh; }

    g.appendChild(h.el('rect', { x: x0, y: y0, width: w, height: hh, rx: 6, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
    for (var gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      g.appendChild(h.el('line', {
        x1: px(gx), y1: y0, x2: px(gx), y2: y0 + hh,
        stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.7 : 0.9
      }));
      if (gx !== 0 && gx % 2 === 0 && yMin < 0 && yMax > 0) {
        h.txt(g, px(gx), py(0) + 12, String(gx), { fill: '#64748b', size: 8.8, weight: 600 });
      }
    }
    for (var gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
      g.appendChild(h.el('line', {
        x1: x0, y1: py(gy), x2: x0 + w, y2: py(gy),
        stroke: gy === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.7 : 0.9
      }));
      if (gy !== 0 && gy % 2 === 0 && xMin < 0 && xMax > 0) {
        h.txt(g, px(0) - 6, py(gy) + 3, String(gy), { fill: '#64748b', size: 8.8, weight: 600, anchor: 'end' });
      }
    }
    if (yMin < 0 && yMax > 0) h.txt(g, x0 + w - 8, py(0) - 5, 'x', { fill: '#334155', size: 10, weight: 800, anchor: 'end' });
    if (xMin < 0 && xMax > 0) h.txt(g, px(0) + 6, y0 + 12, 'y', { fill: '#334155', size: 10, weight: 800, anchor: 'start' });
    return { px: px, py: py };
  }

  /* 1. ARQUIMEDES: POLÍGONO INSCRITO × CIRCUNSCRITO */
  D.register('arquimedes-inscrito-circunscrito', {
    kicker: 'Demonstração Animada • Método de Arquimedes',
    titulo: 'Cerco a π: Polígonos Inscritos & Circunscritos',
    subtitulo: 'Conforme n cresce (3 → 4 → 6 → 8 → 12 → 24), os perímetros divididos por 2R espremem o valor de π.',
    duracaoMs: 6000,
    etapas: function () {
      return [
        { t: 0, titulo: 'Triângulo (n = 3)', texto: 'O triângulo inscrito subestima bastante a circunferência; o circunscrito superestima bastante.', formula: '2,598 < π < 5,196' },
        { t: 0.22, titulo: 'Quadrado (n = 4)', texto: 'Os cantos se aproximam rapidamente da circunferência unitária (R = 1).', formula: '2,828 < π < 4,000' },
        { t: 0.44, titulo: 'Hexágono (n = 6)', texto: 'No hexágono inscrito, o lado é exatamente igual ao raio (P/2R = 3,000)!', formula: '3,000 < π < 3,464' },
        { t: 0.65, titulo: 'Octógono e Dodecágono (n = 8, 12)', texto: 'As folgas internas e externas ficam cada vez menores.', formula: '3,106 < π < 3,215 (n = 12)' },
        { t: 1, titulo: 'Polígono de 24 lados (n = 24)', texto: 'Os dois polígonos quase se confundem com a própria circunferência!', formula: '3,133 < π ≈ 3,142 < 3,160' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Inscrito (por dentro)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Circunscrito (por fora)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Circunferência (R = 1)</span>';
    },
    render: function (t, s, g, h) {
      var listaN = [3, 4, 6, 8, 12, 24];
      var idx = Math.min(listaN.length - 1, Math.floor(t * listaN.length));
      var n = listaN[idx];
      var cx = 230, cy = 148;
      var R = 80;
      var rCirc = R / Math.cos(Math.PI / n);
      var rDraw = Math.min(118, rCirc);
      var esc = rDraw / rCirc; // reduz suavemente apenas para n=3 caber com folga
      var RR = R * esc;
      var RC = rCirc * esc;

      function poli(rad, rotOff) {
        var pts = [];
        for (var i = 0; i < n; i++) {
          var a = rotOff + (i * 2 * Math.PI) / n;
          pts.push([cx + rad * Math.cos(a), cy - rad * Math.sin(a)]);
        }
        return pts;
      }

      var pOut = poli(RC, Math.PI / 2 + Math.PI / n);
      var pIn = poli(RR, Math.PI / 2);

      g.appendChild(h.el('polygon', { points: h.polyPts(pOut), fill: 'rgba(124,58,237,0.12)', stroke: '#7c3aed', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: RR, fill: 'rgba(22,163,74,0.08)', stroke: '#16a34a', 'stroke-width': 2.2 }));
      g.appendChild(h.el('polygon', { points: h.polyPts(pIn), fill: 'rgba(37,99,235,0.18)', stroke: '#2563eb', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#0f172a' }));

      var piIn = n * Math.sin(Math.PI / n);
      var piOut = n * Math.tan(Math.PI / n);
      h.txt(g, 230, 26, 'n = ' + n + ' lados', { fill: '#0f172a', size: 13.5, weight: 800 });
      h.txt(g, 230, 286, h.fmt(piIn, 3) + '  <  π (3,142)  <  ' + h.fmt(piOut, 3), { fill: '#1d4ed8', size: 12.2, weight: 800 });
      h.txt(g, 230, 302, 'Erro da faixa: ' + h.fmt(piOut - piIn, 3), { fill: '#6d28d9', size: 10.2, weight: 700 });
    }
  });

  /* 2. POTÊNCIA DE UM PONTO — Invariância de PA · PB ao girar a secante */
  D.register('potencia-ponto', {
    kicker: 'Demonstração Animada • Potência de um Ponto',
    titulo: 'Invariância de PA · PB = |d² − R²|',
    subtitulo: 'Gire a reta que passa pelo ponto fixo P: embora PA e PB mudem, o produto permanece absolutamente constante!',
    duracaoMs: 5600,
    controles: [
      {
        tipo: 'opcoes', id: 'tipoP', label: 'Posição do ponto P', value: 'externo',
        opcoes: [
          { valor: 'externo', rotulo: 'Externo (d > R)' },
          { valor: 'interno', rotulo: 'Interno (d < R)' }
        ]
      }
    ],
    etapas: function (s) {
      if (s.tipoP === 'interno') {
        return [
          { t: 0, titulo: 'Ponto interno P (d = 2, R = 4)', texto: 'Toda corda passando por P é dividida em dois segmentos PA e PB.', formula: 'Pot(P) = d² − R² = 4 − 16 = −12' },
          { t: 0.5, titulo: 'Girando a corda ao redor de P', texto: 'Quando PA encurta, PB alonga exatamente na mesma proporção!', formula: '|PA · PB| = 12 (constante!)' },
          { t: 1, titulo: 'Corda perpendicular = simetria total', texto: 'Mesmo girando 180°, o produto PA · PB continua exatamente igual a R² − d² = 12.', formula: 'PA · PB = PC · PD = 12' }
        ];
      }
      return [
        { t: 0, titulo: 'Ponto externo P (d = 5, R = 3)', texto: 'A secante passa por P e corta a circunferência em A e B.', formula: 'Pot(P) = d² − R² = 25 − 9 = +16' },
        { t: 0.5, titulo: 'Girando a secante até perto da tangente', texto: 'Conforme A e B se aproximam, PA e PB tendem ao mesmo valor PT.', formula: 'PA · PB = 16 (sempre constante!)' },
        { t: 1, titulo: 'Caso-limite: Reta Tangente!', texto: 'No ponto de tangência T, A e B coincidem: PA = PB = PT = √16 = 4!', formula: 'PT² = PA · PB = d² − R² = 16' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Ponto fixo P</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Secante/Corda (A e B)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Tangente PT (caso limite)</span>';
    },
    render: function (t, s, g, h) {
      var ext = s.tipoP === 'externo';
      var R = ext ? 3 : 4;
      var d = ext ? 5 : 2;
      var esc = 24;
      var cx = ext ? 175 : 230;
      var cy = 152;
      var Px = cx + d * esc;
      var Py = cy;

      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R * esc, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#0f172a' }));
      h.txt(g, cx - 10, cy + 4, 'O', { fill: '#0f172a', size: 10.5, weight: 800, anchor: 'end' });
      g.appendChild(h.el('line', { x1: cx, y1: cy, x2: Px, y2: Py, stroke: '#94a3b8', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }));

      var angMax = ext ? Math.asin(R / d) : Math.PI;
      var ang = ext ? h.lerp(0, angMax * 0.999, h.easeInOut(t)) : h.lerp(0, Math.PI, t);
      // Direção da reta partindo de P em direção à esquerda (-cos, sin)
      var ux = -Math.cos(ang), uy = Math.sin(ang);
      var dx = Px - cx, dy = Py - cy;
      // Interseção com círculo: |d + s*u|^2 = R^2 => s^2 + 2*(d·u)*s + (d^2 - R^2) = 0
      var bCoef = 2 * ((d * esc) * ux);
      var cCoef = (d * esc) * (d * esc) - (R * esc) * (R * esc);
      var disc = Math.max(0, bCoef * bCoef - 4 * cCoef);
      var s1 = (-bCoef - Math.sqrt(disc)) / 2;
      var s2 = (-bCoef + Math.sqrt(disc)) / 2;

      var Ax = Px + s1 * ux, Ay = Py + s1 * uy;
      var Bx = Px + s2 * ux, By = Py + s2 * uy;
      var PA = Math.abs(s1) / esc;
      var PB = Math.abs(s2) / esc;

      if (ext) {
        // Tangente de referência tracejada verde
        var tAng = Math.asin(R / d);
        var Tx = Px - Math.sqrt(d * d - R * R) * esc * Math.cos(tAng);
        var Ty = Py + Math.sqrt(d * d - R * R) * esc * Math.sin(tAng);
        g.appendChild(h.el('line', { x1: Px, y1: Py, x2: Tx, y2: Ty, stroke: '#16a34a', 'stroke-width': 1.5, 'stroke-dasharray': '4 3', opacity: 0.7 }));
      }

      // Reta secante / corda
      g.appendChild(h.el('line', {
        x1: ext ? Px : Ax, y1: ext ? Py : Ay, x2: Bx, y2: By,
        stroke: (ext && t > 0.94) ? '#16a34a' : '#2563eb', 'stroke-width': 2.5
      }));

      g.appendChild(h.el('circle', { cx: Ax, cy: Ay, r: 4.5, fill: '#2563eb', stroke: '#fff', 'stroke-width': 1.5 }));
      g.appendChild(h.el('circle', { cx: Bx, cy: By, r: 4.5, fill: '#2563eb', stroke: '#fff', 'stroke-width': 1.5 }));
      g.appendChild(h.el('circle', { cx: Px, cy: Py, r: 5.5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 1.8 }));

      h.txt(g, Px + 10, Py - 8, 'P', { fill: '#dc2626', size: 11.5, weight: 800, anchor: 'start' });
      h.txt(g, Ax, Ay - 10, (ext && t > 0.94) ? 'T' : 'A', { fill: '#1d4ed8', size: 10.5, weight: 800 });
      if (!(ext && t > 0.94)) {
        h.txt(g, Bx - 10, By - 8, 'B', { fill: '#1d4ed8', size: 10.5, weight: 800 });
      }
      h.txt(g, 230, 34, 'PA = ' + h.fmt(PA, 2) + '   •   PB = ' + h.fmt(PB, 2), { fill: '#1d4ed8', size: 12, weight: 800 });
      h.txt(g, 230, 290, 'PA · PB = ' + h.fmt(PA * PB, 2) + '   |   Pot(P) = d² − R² = ' + (d * d - R * R), {
        fill: '#15803d', size: 12, weight: 800
      });
    }
  });

  /* 3. TESTE DA RETA VERTICAL — É função ou não é função? */
  D.register('teste-reta-vertical', {
    kicker: 'Demonstração Animada • Teste da Reta Vertical',
    titulo: 'Quando um Gráfico Representa uma Função?',
    subtitulo: 'Uma curva só é função se toda reta vertical cortar o gráfico em no máximo 1 ponto (cada x tem imagem única).',
    duracaoMs: 4800,
    controles: [
      {
        tipo: 'opcoes', id: 'curva', label: 'Escolha a curva', value: 'parabola',
        opcoes: [
          { valor: 'parabola', rotulo: 'Parábola (É função)' },
          { valor: 'circ', rotulo: 'Circunferência (NÃO é)' }
        ]
      }
    ],
    etapas: function (s) {
      if (s.curva === 'circ') {
        return [
          { t: 0, titulo: 'Varredura começando à esquerda', texto: 'Para x < −3, a reta vertical não toca na circunferência.', formula: '0 pontos de corte' },
          { t: 0.5, titulo: 'Violação detectada!', texto: 'Para um mesmo x, a reta corta a curva em DOIS valores diferentes de y!', formula: '2 cortes ⇒ NÃO É FUNÇÃO!' },
          { t: 1, titulo: 'Conclusão', texto: 'Basta existir uma única reta vertical com 2 ou mais cortes para reprovar a relação como função.', formula: 'x² + y² = 9 não é função de x' }
        ];
      }
      return [
        { t: 0, titulo: 'Iniciando o teste da reta vertical', texto: 'Vamos varrer toda a extensão horizontal da parábola y = x² − 2.', formula: 'Máximo permitido: 1 corte por reta' },
        { t: 0.5, titulo: 'Exatamente 1 ponto em cada posição', texto: 'Em cada valor de x existe apenas um único valor correspondente y = f(x).', formula: '1 corte ⇒ continua válido!' },
        { t: 1, titulo: 'Aprovada: É função!', texto: 'Nenhuma reta vertical cortou a parábola mais de uma vez.', formula: 'f(x) = x² − 2 é função de ℝ em ℝ' }
      ];
    },
    render: function (t, s, g, h) {
      var ax = desenharEixos(g, h, 38, 28, 384, 240, -5, 5, -4, 6);
      var xScan = h.lerp(-4.5, 4.5, t);

      if (s.curva === 'parabola') {
        var pts = [];
        for (var x = -2.85; x <= 2.85; x += 0.1) {
          pts.push([ax.px(x), ax.py(x * x - 2)]);
        }
        g.appendChild(h.el('polyline', { points: h.polyPts(pts), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.6 }));
        var yVal = xScan * xScan - 2;
        var hit = yVal >= -4 && yVal <= 6;
        g.appendChild(h.el('line', { x1: ax.px(xScan), y1: 28, x2: ax.px(xScan), y2: 268, stroke: '#16a34a', 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
        if (hit) {
          g.appendChild(h.el('circle', { cx: ax.px(xScan), cy: ax.py(yVal), r: 5.5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 2 }));
        }
        h.txt(g, 230, 291, 'x = ' + h.fmt(xScan, 1) + '  →  ' + (hit ? '1 corte (OK!)' : '0 cortes (OK!)'), { fill: '#15803d', size: 12, weight: 800 });
      } else {
        var R = 3;
        var ptsC = [];
        for (var a = 0; a <= 360; a += 4) {
          var rad = a * Math.PI / 180;
          ptsC.push([ax.px(R * Math.cos(rad)), ax.py(1 + R * Math.sin(rad))]);
        }
        g.appendChild(h.el('polygon', { points: h.polyPts(ptsC), fill: 'rgba(124,58,237,0.08)', stroke: '#7c3aed', 'stroke-width': 2.5 }));
        var disc = R * R - xScan * xScan;
        var cuts = disc > 0.01 ? 2 : (Math.abs(disc) <= 0.01 ? 1 : 0);
        g.appendChild(h.el('line', {
          x1: ax.px(xScan), y1: 28, x2: ax.px(xScan), y2: 268,
          stroke: cuts === 2 ? '#dc2626' : '#64748b', 'stroke-width': 2.2, 'stroke-dasharray': '5 3'
        }));
        if (cuts === 2) {
          var dy = Math.sqrt(disc);
          g.appendChild(h.el('circle', { cx: ax.px(xScan), cy: ax.py(1 + dy), r: 5.5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 2 }));
          g.appendChild(h.el('circle', { cx: ax.px(xScan), cy: ax.py(1 - dy), r: 5.5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 2 }));
        } else if (cuts === 1) {
          g.appendChild(h.el('circle', { cx: ax.px(xScan), cy: ax.py(1), r: 5, fill: '#d97706', stroke: '#fff', 'stroke-width': 2 }));
        }
        h.txt(g, 230, 291, 'x = ' + h.fmt(xScan, 1) + '  →  ' + cuts + (cuts === 2 ? ' cortes! NÃO É FUNÇÃO!' : ' corte(s)'), {
          fill: cuts === 2 ? '#b91c1c' : '#475569', size: 12, weight: 800
        });
      }
    }
  });

  /* 4. PARÁBOLA PONTO A PONTO */
  D.register('parabola-ponto-a-ponto', {
    kicker: 'Demonstração Animada • Construção da Parábola',
    titulo: 'Da Tabela de Valores à Curva Parabólica',
    subtitulo: 'Veja cada par ordenado (x, y) surgir simetricamente antes de serem unidos por uma curva suave.',
    duracaoMs: 5600,
    controles: [
      {
        tipo: 'opcoes', id: 'func', label: 'Escolha a função', value: 'f1',
        opcoes: [
          { valor: 'f1', rotulo: 'y = x² − 2x − 3' },
          { valor: 'f2', rotulo: 'y = −x² + 4' }
        ]
      }
    ],
    etapas: function (s) {
      return [
        { t: 0, titulo: 'Plano cartesiano pronto', texto: 'Calculamos 5 valores de x centrados no vértice para aproveitar a simetria.', formula: s.func === 'f1' ? 'x ∈ {−1, 0, 1, 2, 3}' : 'x ∈ {−2, −1, 0, 1, 2}' },
        { t: 0.35, titulo: 'Marcando os pares ordenados', texto: 'Cada ponto (x, y) da tabela ocupa uma posição única no plano.', formula: s.func === 'f1' ? 'Vértice em V(1, −4)' : 'Vértice em V(0, 4)' },
        { t: 0.68, titulo: 'Eixo de simetria', texto: 'Os pontos simétricos ficam exatamente à mesma distância da reta vertical que passa pelo vértice.', formula: s.func === 'f1' ? 'Eixo: x = 1' : 'Eixo: x = 0 (eixo Oy)' },
        { t: 1, titulo: 'Unindo com curva suave!', texto: 'A parábola não tem bicos nem segmentos retos — ela liga todos os infinitos pares reais.', formula: s.func === 'f1' ? 'Raízes: x = −1 e x = 3' : 'Raízes: x = −2 e x = 2' }
      ];
    },
    render: function (t, s, g, h) {
      var f = s.func === 'f1' ? function (x) { return x * x - 2 * x - 3; } : function (x) { return -x * x + 4; };
      var xs = s.func === 'f1' ? [-1, 0, 1, 2, 3] : [-2, -1, 0, 1, 2];
      var xV = s.func === 'f1' ? 1 : 0;
      var ax = desenharEixos(g, h, 38, 28, 384, 240, -4, 5, -5, 5);

      // Eixo de simetria
      var pEixo = h.subT(t, 0.55, 0.72);
      if (pEixo > 0.02) {
        g.appendChild(h.el('line', {
          x1: ax.px(xV), y1: 28, x2: ax.px(xV), y2: 268,
          stroke: '#7c3aed', 'stroke-width': 1.8, 'stroke-dasharray': '5 4', opacity: pEixo
        }));
      }

      // Curva progressiva
      var pCurve = h.subT(t, 0.68, 1.0);
      if (pCurve > 0.02) {
        var xStart = xs[0] - 0.8;
        var xEnd = h.lerp(xStart, xs[xs.length - 1] + 0.8, h.easeInOut(pCurve));
        var cPts = [];
        for (var x = xStart; x <= xEnd; x += 0.08) {
          var y = f(x);
          if (y >= -5.2 && y <= 5.2) cPts.push([ax.px(x), ax.py(y)]);
        }
        if (cPts.length > 1) {
          g.appendChild(h.el('polyline', { points: h.polyPts(cPts), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.7 }));
        }
      }

      // Pontos da tabela surgindo em sequência
      xs.forEach(function (xv, i) {
        var op = h.subT(t, 0.08 + i * 0.1, 0.18 + i * 0.1);
        if (op > 0.02) {
          var yv = f(xv);
          var isV = xv === xV;
          g.appendChild(h.el('circle', {
            cx: ax.px(xv), cy: ax.py(yv), r: isV ? 6 : 5,
            fill: isV ? '#7c3aed' : '#16a34a', stroke: '#fff', 'stroke-width': 1.8, opacity: op
          }));
          h.txt(g, ax.px(xv), ax.py(yv) + (isV && s.func === 'f1' ? 15 : -10), '(' + xv + ', ' + yv + ')', {
            fill: isV ? '#6d28d9' : '#15803d', size: 9.2, weight: 800, opacity: op
          });
        }
      });

      h.txt(g, 230, 291, s.func === 'f1' ? 'y = x² − 2x − 3  (a = +1 > 0)' : 'y = −x² + 4  (a = −1 < 0)', {
        fill: '#1d4ed8', size: 12, weight: 800
      });
    }
  });

  /* 5. CONCAVIDADE E ABERTURA — Varredura contínua de a */
  D.register('concavidade-varredura', {
    kicker: 'Demonstração Animada • Efeito do Coeficiente a',
    titulo: 'De a > 0 até a < 0 (Passando por a = 0!)',
    subtitulo: 'Observe a parábola y = ax² + 1 se abrir, virar uma reta horizontal em a = 0 e inverter a concavidade.',
    duracaoMs: 5600,
    etapas: function () {
      return [
        { t: 0, titulo: 'a > 0 (a = +2,5): fechada para cima', texto: 'Quanto maior |a|, mais estreita (fechada) fica a parábola.', formula: 'a > 0 ⇒ concavidade p/ cima (mínimo)' },
        { t: 0.35, titulo: 'a se aproxima de 0: abrindo cada vez mais', texto: 'Ao diminuir |a| (ex.: +0,5), os ramos se abrem rapidamente.', formula: '|a| pequeno ⇒ parábola mais aberta' },
        { t: 0.50, titulo: 'Alerta: a = 0 deixa de ser 2º grau!', texto: 'Quando a = 0, o termo x² some e o gráfico vira a reta constante y = 1.', formula: 'a = 0 ⇒ NÃO é função quadrática!' },
        { t: 1, titulo: 'a < 0 (a = −2,5): fechada para baixo', texto: 'Com a negativo, a concavidade aponta para baixo e o vértice vira ponto de máximo.', formula: 'a < 0 ⇒ concavidade p/ baixo (máximo)' }
      ];
    },
    render: function (t, s, g, h) {
      var a = h.lerp(2.5, -2.5, h.easeInOut(t));
      var c = 1;
      var ax = desenharEixos(g, h, 38, 28, 384, 240, -4, 4, -5, 5);

      var cor = Math.abs(a) < 0.08 ? '#dc2626' : (a > 0 ? '#2563eb' : '#7c3aed');
      var pts = [];
      for (var x = -4; x <= 4; x += 0.08) {
        var y = a * x * x + c;
        if (y >= -5.2 && y <= 5.2) pts.push([ax.px(x), ax.py(y)]);
      }
      if (pts.length > 1) {
        g.appendChild(h.el('polyline', { points: h.polyPts(pts), fill: 'none', stroke: cor, 'stroke-width': 2.8 }));
      }
      g.appendChild(h.el('circle', { cx: ax.px(0), cy: ax.py(c), r: 5.5, fill: cor, stroke: '#fff', 'stroke-width': 1.8 }));
      h.txt(g, ax.px(0) + 10, ax.py(c) + (a >= 0 ? 14 : -10), 'V(0, 1)', { fill: cor, size: 10, weight: 800, anchor: 'start' });

      var status = Math.abs(a) < 0.08 ? 'a ≈ 0 → Reta horizontal (não é 2º grau!)' :
                   a > 0 ? 'Concavidade PARA CIMA (ponto de mínimo)' : 'Concavidade PARA BAIXO (ponto de máximo)';
      h.txt(g, 230, 290, 'a = ' + h.fmt(a, 2) + '  •  ' + status, { fill: cor, size: 11.6, weight: 800 });
    }
  });
})();
