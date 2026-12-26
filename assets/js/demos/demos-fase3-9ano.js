/* =========================================================================
   CMAT 9º Ano — Fase 3: 15 Demonstrações Visuais Animadas de Alta Qualidade
   (Controles interativos, 4 etapas claras, animação contínua em t ∈ [0, 1],
    sem sobreposições nem quadros congelados)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  if (!window.CMAT_DEMO) return;
  var D = window.CMAT_DEMO;

  /* 1. HOMOTETIA — VARREDURA DO FATOR k (mod-44-46) */
  D.register('homotetia-varredura', {
    kicker: 'Demonstração Animada • Homotetia',
    titulo: 'Raios de Homotetia: Ampliação (k > 1), Redução (0 < k < 1) e Inversão (k < 0)',
    subtitulo: 'Veja os raios partindo do centro O multiplicarem as distâncias por k mantendo todos os ângulos congruentes.',
    duracaoMs: 6400,
    controles: [
      {
        tipo: 'opcoes', id: 'modoH', label: 'Tipo de homotetia', value: 'anim',
        opcoes: [
          { valor: 'anim', rotulo: 'Varredura (0,5 → 2 → −1)' },
          { valor: 'amp', rotulo: 'Ampliação (k = 2)' },
          { valor: 'inv', rotulo: 'Inversão (k = −1)' }
        ]
      }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Figura original (k = 1) e centro O', texto: 'Traçamos raios ligando o centro O a cada vértice A, B, C da figura original.', formula: 'OA′, OB′, OC′ = k · (OA, OB, OC)' },
        { t: 0.28, titulo: '2. Ampliação direta (k > 1)', texto: 'Quando k = 2, cada distância a O dobra, os lados dobram e a área quadruplica (k² = 4)!', formula: 'k = 2 ⇒ Lados ×2 • Área ×4' },
        { t: 0.62, titulo: '3. Passando por O (redução 0 < k < 1)', texto: 'Entre 0 e 1 a figura encolhe em direção ao centro O, sempre semelhante à original.', formula: '0 < k < 1 ⇒ Redução direta' },
        { t: 0.88, titulo: '4. Homotetia inversa (k < 0)', texto: 'Para k = −1, a figura atravessa O e surge invertida (rotação de 180°) com lados paralelos!', formula: 'k = −1 ⇒ Figura congruente e invertida' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Original (k = 1)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Imagem homotética</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Centro O e raios</span>';
    },
    render: function (t, s, g, h) {
      var Ox = 196, Oy = 148;
      var tri = [[44, -34], [94, -14], [52, 26]];
      var k;
      if (s.modoH === 'amp') k = h.lerp(1, 2, h.easeInOut(t));
      else if (s.modoH === 'inv') k = h.lerp(1, -1.1, h.easeInOut(t));
      else {
        k = t < 0.45 ? h.lerp(0.6, 2.0, h.easeInOut(t / 0.45)) : h.lerp(2.0, -1.1, h.easeInOut((t - 0.45) / 0.55));
      }

      // Raios por O
      tri.forEach(function (v) {
        g.appendChild(h.el('line', {
          x1: Ox - v[0] * 1.4, y1: Oy - v[1] * 1.4,
          x2: Ox + v[0] * 2.25, y2: Oy + v[1] * 2.25,
          stroke: '#cbd5e1', 'stroke-width': 1.4, 'stroke-dasharray': '4 3'
        }));
      });

      var origPts = tri.map(function (v) { return [Ox + v[0], Oy + v[1]]; });
      var imgPts = tri.map(function (v) { return [Ox + v[0] * k, Oy + v[1] * k]; });

      g.appendChild(h.el('polygon', { points: h.polyPts(origPts), fill: 'rgba(37,99,235,0.18)', stroke: '#2563eb', 'stroke-width': 2.2 }));
      g.appendChild(h.el('polygon', { points: h.polyPts(imgPts), fill: 'rgba(124,58,237,0.24)', stroke: '#7c3aed', 'stroke-width': 2.5 }));
      g.appendChild(h.el('circle', { cx: Ox, cy: Oy, r: 5, fill: '#dc2626' }));
      h.txt(g, Ox - 12, Oy - 10, 'O', { fill: '#b91c1c', size: 12, weight: 800 });

      var tipo = k > 1.05 ? 'Ampliação direta' : (k >= 0.05 ? 'Redução direta' : (k <= -0.05 ? 'Homotetia inversa' : 'Colapso em O'));
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Fator k = ' + h.fmt(k, 2) + '  •  ' + tipo + '  (Área × ' + h.fmt(k * k, 2) + ')', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 2. TEOREMA DE TALES — SUBDIVISÃO EM PARTES IGUAIS (mod-51-53) */
  D.register('tales-subdivisao', {
    kicker: 'Demonstração Animada • Teorema de Tales',
    titulo: 'Por que AB / BC = DE / EF? Subdivisão em Unidades Iguais!',
    subtitulo: 'Ajuste a inclinação da segunda transversal e veja o feixe paralelo preservar sempre a mesma razão 2 : 3.',
    duracaoMs: 6000,
    controles: [
      { id: 'incl', label: 'Inclinação da transversal 2', min: 10, max: 45, step: 5, value: 30, unit: '°', cor: 'purple' }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Feixe de 3 retas paralelas (r ∥ s ∥ u)', texto: 'As duas transversais t₁ e t₂ cortam o feixe determinando segmentos AB, BC e DE, EF.', formula: 'Queremos provar: AB / BC = DE / EF' },
        { t: 0.30, titulo: '2. Subdividimos a faixa em 5 faixas paralelas iguais', texto: 'Traçamos paralelas intermediárias equidistantes: AB fica com 2 partes e BC com 3 partes.', formula: 'AB / BC = 2 / 3' },
        { t: 0.64, titulo: '3. Na transversal t₂ surgem 5 segmentos congruentes!', texto: 'Mesmo inclinada, as faixas paralelas recortam segmentos todos iguais (v) sobre t₂: 2 em DE e 3 em EF!', formula: 'DE = 2v  e  EF = 3v  ⇒  DE / EF = 2 / 3' },
        { t: 0.90, titulo: '4. Proporção de Tales comprovada!', texto: 'Independente da inclinação de t₂, a razão permanece exatamente 2 / 3.', formula: 'AB / BC = DE / EF = 2 / 3 ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Transversal t₁ (2u : 3u)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Transversal t₂ (2v : 3v)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Subdivisões paralelas</span>';
    },
    render: function (t, s, g, h) {
      var yTop = 50, yBot = 230, dy = (yBot - yTop) / 5;
      var yMid = yTop + 2 * dy;
      var dx2 = Math.tan(s.incl * Math.PI / 180) * (yBot - yTop);
      var pSub = h.easeInOut(h.subT(t, 0.16, 0.56));
      var pMark = h.easeInOut(h.subT(t, 0.54, 0.88));
      var pFin = h.easeInOut(h.subT(t, 0.84, 1.0));

      // Paralelas principais r, s, u
      [yTop, yMid, yBot].forEach(function (yy, idx) {
        g.appendChild(h.el('line', { x1: 38, y1: yy, x2: 422, y2: yy, stroke: '#0f172a', 'stroke-width': 2.2 }));
        h.txt(g, 428, yy + 4, ['r', 's', 'u'][idx], { fill: '#0f172a', size: 11, weight: 800, anchor: 'start' });
      });

      // Paralelas intermediárias (subdivisão em 5 faixas)
      var subRows = [1, 3, 4];
      if (pSub > 0.01) {
        subRows.forEach(function (k, idx) {
          var yy = yTop + k * dy;
          var pk = h.easeInOut(h.subT(pSub, idx * 0.25, idx * 0.25 + 0.50));
          if (pk > 0.01) {
            g.appendChild(h.el('line', { x1: 38, y1: yy, x2: h.lerp(38, 422, pk), y2: yy, stroke: '#16a34a', 'stroke-width': 1.5, 'stroke-dasharray': '5 3', opacity: Math.min(1, pk * 1.4) }));
          }
        });
      }

      // Esquadro deslizante apoiado em régua vertical + lápis traçando as paralelas
      if (h.tools && t >= 0.14 && t < 0.62) {
        var opEq = h.tools.envelope(h.subT(t, 0.14, 0.62), 0.12, 0.16);
        var activeRowIdx = pSub < 0.34 ? 0 : (pSub < 0.68 ? 1 : 2);
        var pkNow = h.easeInOut(h.subT(pSub, activeRowIdx * 0.25, activeRowIdx * 0.25 + 0.50));
        var yNow = yTop + subRows[activeRowIdx] * dy;
        h.tools.regua(g, 38, yTop - 6, 38, yBot + 6, { side: -1, graduada: true, tickStep: 12, width: 15, margin: 10, opacity: opEq * 0.64 });
        h.tools.esquadro(g, 54, yNow, 0, { leg1: 92, leg2: 46, flip: -1, opacity: opEq * 0.64 });
        if (pkNow > 0.01 && pkNow < 0.99) {
          h.tools.lapis(g, h.lerp(38, 422, pkNow), yNow, { cor: '#16a34a', angleDeg: -42, opacity: opEq });
        }
      }

      // Transversal t1 (quase vertical) e t2 (inclinada)
      var t1x0 = 132, t1x1 = 104;
      var t2x0 = 266, t2x1 = Math.min(404, 266 + dx2);
      g.appendChild(h.el('line', { x1: t1x0 + 8, y1: yTop - 16, x2: t1x1 - 8, y2: yBot + 16, stroke: '#2563eb', 'stroke-width': 2.8 }));
      g.appendChild(h.el('line', { x1: t2x0 - dx2 * 0.08, y1: yTop - 16, x2: t2x1 + dx2 * 0.08, y2: yBot + 16, stroke: '#7c3aed', 'stroke-width': 2.8 }));

      // Marcações dos 5 trechos em t1 e t2
      for (var i = 0; i <= 5; i++) {
        var f = i / 5;
        var x1 = h.lerp(t1x0, t1x1, f), y1 = h.lerp(yTop, yBot, f);
        var x2 = h.lerp(t2x0, t2x1, f), y2 = y1;
        var isMain = (i === 0 || i === 2 || i === 5);
        if (isMain || pMark > 0.05) {
          g.appendChild(h.el('circle', { cx: x1, cy: y1, r: isMain ? 4.5 : 3.2, fill: isMain ? '#2563eb' : '#16a34a', opacity: isMain ? 1 : pMark }));
          g.appendChild(h.el('circle', { cx: x2, cy: y2, r: isMain ? 4.5 : 3.2, fill: isMain ? '#7c3aed' : '#16a34a', opacity: isMain ? 1 : pMark }));
        }
      }
      h.txt(g, 92, (yTop + yMid) / 2 + 4, 'AB = 2u', { fill: '#1d4ed8', size: 11, weight: 800, anchor: 'end' });
      h.txt(g, 82, (yMid + yBot) / 2 + 4, 'BC = 3u', { fill: '#1d4ed8', size: 11, weight: 800, anchor: 'end' });
      h.txt(g, h.lerp(t2x0, t2x1, 0.2) + 14, (yTop + yMid) / 2 + 4, 'DE = 2v', { fill: '#6d28d9', size: 11, weight: 800, anchor: 'start', opacity: Math.max(0.3, pMark) });
      h.txt(g, h.lerp(t2x0, t2x1, 0.7) + 14, (yMid + yBot) / 2 + 4, 'EF = 3v', { fill: '#6d28d9', size: 11, weight: 800, anchor: 'start', opacity: Math.max(0.3, pMark) });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: pFin > 0.3 ? '#f0fdf4' : '#f1f5f9', stroke: pFin > 0.3 ? '#16a34a' : '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, 'AB / BC = 2u / 3u = 2/3   =   DE / EF = 2v / 3v = 2/3  ✓', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 3. INVARIÂNCIA DE SENO E COSSENO POR SEMELHANÇA (mod-97) */
  D.register('trig-invariante', {
    kicker: 'Demonstração Animada • Trigonometria no Triângulo Retângulo',
    titulo: 'Por que sen(α) e cos(α) NÃO Dependem do Tamanho do Triângulo?',
    subtitulo: 'O triângulo retângulo cresce de escala 0,6× até 1,6×, mas a razão cateto / hipotenusa permanece RIGOROSAMENTE constante!',
    duracaoMs: 6200,
    controles: [
      { id: 'ang', label: 'Ângulo agudo (<strong>α</strong>)', min: 25, max: 60, step: 5, value: 35, unit: '°', cor: 'blue' }
    ],
    etapas: function (s) {
      var rad = s.ang * Math.PI / 180;
      var sn = Math.sin(rad).toFixed(2).replace('.', ',');
      var cs = Math.cos(rad).toFixed(2).replace('.', ',');
      return [
        { t: 0, titulo: '1. Triângulo retângulo pequeno (ângulo α = ' + s.ang + '°)', texto: 'Medimos o cateto oposto, o adjacente e a hipotenusa do triângulo inicial.', formula: 'sen(' + s.ang + '°) = ' + sn + ' • cos(' + s.ang + '°) = ' + cs },
        { t: 0.32, titulo: '2. Ampliando o triângulo mantendo α = ' + s.ang + '°', texto: 'Os três lados crescem juntos na mesma proporção k (caso AA de semelhança).', formula: 'Todos os lados multiplicam por k' },
        { t: 0.66, titulo: '3. O fator k corta no numerador e denominador!', texto: '(k · oposto) / (k · hipotenusa) = oposto / hipotenusa — o tamanho se cancela!', formula: 'k / k = 1 ⇒ Razão invariante!' },
        { t: 0.90, titulo: '4. Seno e Cosseno dependem SÓ do ângulo α!', texto: 'Por isso podemos montar a tabela trigonométrica universal para cada ângulo.', formula: 'sen(' + s.ang + '°) = ' + sn + ' • cos(' + s.ang + '°) = ' + cs + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Cateto oposto</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Cateto adjacente</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Hipotenusa</span>';
    },
    render: function (t, s, g, h) {
      var rad = s.ang * Math.PI / 180;
      var k = h.lerp(0.65, 1.55, h.easeInOut(t));
      var Ox = 54, Oy = 220, hip0 = 138;
      var hip = hip0 * k, adj = hip * Math.cos(rad), op = hip * Math.sin(rad);

      // Triângulo fantasma inicial
      var adj0 = hip0 * 0.65 * Math.cos(rad), op0 = hip0 * 0.65 * Math.sin(rad);
      g.appendChild(h.el('polygon', { points: h.polyPts([[Ox, Oy], [Ox + adj0, Oy], [Ox + adj0, Oy - op0]]), fill: 'none', stroke: '#cbd5e1', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));

      // Triângulo escalado
      g.appendChild(h.el('polygon', { points: h.polyPts([[Ox, Oy], [Ox + adj, Oy], [Ox + adj, Oy - op]]), fill: 'rgba(37,99,235,0.10)', stroke: 'none' }));
      g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: Ox + adj, y2: Oy, stroke: '#16a34a', 'stroke-width': 3 }));
      g.appendChild(h.el('line', { x1: Ox + adj, y1: Oy, x2: Ox + adj, y2: Oy - op, stroke: '#dc2626', 'stroke-width': 3 }));
      g.appendChild(h.el('line', { x1: Ox, y1: Oy, x2: Ox + adj, y2: Oy - op, stroke: '#2563eb', 'stroke-width': 3 }));
      g.appendChild(h.el('rect', { x: Ox + adj - 11, y: Oy - 11, width: 11, height: 11, fill: 'none', stroke: '#475569', 'stroke-width': 1.5 }));
      g.appendChild(h.el('path', { d: h.wedgePath(Ox, Oy, 32, 0, s.ang), fill: 'rgba(124,58,237,0.24)', stroke: '#7c3aed', 'stroke-width': 1.6 }));
      h.txt(g, Ox + 46, Oy - 8, s.ang + '°', { fill: '#6d28d9', size: 10.5, weight: 800 });

      // Painel numérico ao vivo mostrando que os lados mudam mas sen/cos ficam travados
      var hVal = (10 * k), opVal = hVal * Math.sin(rad), adVal = hVal * Math.cos(rad);
      g.appendChild(h.el('rect', { x: 274, y: 34, width: 168, height: 152, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 358, 54, 'Escala k = ' + h.fmt(k, 2) + '×', { fill: '#0f172a', size: 11.5, weight: 800 });
      h.txt(g, 358, 76, 'Hipotenusa = ' + h.fmt(hVal, 1), { fill: '#1d4ed8', size: 10.5, weight: 800 });
      h.txt(g, 358, 94, 'Oposto = ' + h.fmt(opVal, 1), { fill: '#dc2626', size: 10.5, weight: 800 });
      h.txt(g, 358, 112, 'Adjacente = ' + h.fmt(adVal, 1), { fill: '#15803d', size: 10.5, weight: 800 });
      g.appendChild(h.el('line', { x1: 288, y1: 124, x2: 428, y2: 124, stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 358, 146, 'sen(' + s.ang + '°) = ' + h.fmt(Math.sin(rad), 3), { fill: '#dc2626', size: 12, weight: 800 });
      h.txt(g, 358, 168, 'cos(' + s.ang + '°) = ' + h.fmt(Math.cos(rad), 3), { fill: '#15803d', size: 12, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f0fdf4', stroke: '#86efac', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, 'Lados mudam com k, mas sen e cos ficam TRAVADOS (invariantes)!', { fill: '#15803d', size: 11.5, weight: 800 });
    }
  });

  /* 4. LEI DOS COSSENOS — DEFORMAÇÃO DE ÂNGULO (mod-127-128) */
  D.register('lei-cossenos-anim', {
    kicker: 'Demonstração Animada • Lei dos Cossenos',
    titulo: 'De Pitágoras à Lei dos Cossenos: o Termo Corretor −2bc·cos(Â)',
    subtitulo: 'Veja o ângulo Â abrir de 50° (agudo) passando por 90° (Pitágoras puro!) até 130° (obtuso).',
    duracaoMs: 6600,
    controles: [
      { id: 'b', label: 'Lado <strong>b</strong>', min: 4, max: 7, step: 1, value: 5, unit: ' u', cor: 'blue' },
      { id: 'c', label: 'Lado <strong>c</strong>', min: 5, max: 8, step: 1, value: 6, unit: ' u', cor: 'purple' }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Ângulo agudo (Â < 90°): cos(Â) > 0', texto: 'Quando Â é menor que 90°, o lado oposto a² é MENOR que b² + c² (subtrai 2bc·cosÂ).', formula: 'a² = b² + c² − 2bc·cos(Â) < b² + c²' },
        { t: 0.45, titulo: '2. Ângulo reto (Â = 90°): cos(90°) = 0!', texto: 'Exatamente em 90°, o termo corretor zera e recuperamos o Teorema de Pitágoras clássico!', formula: 'a² = b² + c² − 0 = b² + c² (Pitágoras!)' },
        { t: 0.80, titulo: '3. Ângulo obtuso (Â > 90°): cos(Â) < 0', texto: 'Como cos(Â) fica negativo, −2bc·cos(Â) vira SOMA (+), tornando a² MAIOR que b² + c²!', formula: 'a² = b² + c² + |2bc·cos(Â)| > b² + c²' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Lado b</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Lado c</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Lado oposto a</span>';
    },
    render: function (t, s, g, h) {
      var b = s.b, c = s.c;
      var ang = h.lerp(45, 135, h.easeInOut(t));
      var rad = ang * Math.PI / 180;
      var cosA = Math.cos(rad);
      var a2 = b * b + c * c - 2 * b * c * cosA;
      var a = Math.sqrt(a2);
      var esc = 17.5;
      var Ax = 205, Ay = 212;
      var Bx = Ax + c * esc, By = Ay;
      var Cx = Ax + b * esc * Math.cos(rad), Cy = Ay - b * esc * Math.sin(rad);

      // Triângulo
      g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, By], [Cx, Cy]]), fill: 'rgba(37,99,235,0.10)', stroke: 'none' }));
      g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Bx, y2: By, stroke: '#7c3aed', 'stroke-width': 3 }));
      g.appendChild(h.el('line', { x1: Ax, y1: Ay, x2: Cx, y2: Cy, stroke: '#2563eb', 'stroke-width': 3 }));
      g.appendChild(h.el('line', { x1: Bx, y1: By, x2: Cx, y2: Cy, stroke: '#dc2626', 'stroke-width': 3 }));

      // Setor do ângulo Â (verde em ~90°)
      var is90 = Math.abs(ang - 90) < 3;
      g.appendChild(h.el('path', { d: h.wedgePath(Ax, Ay, 30, 0, ang), fill: is90 ? 'rgba(22,163,74,0.32)' : 'rgba(124,58,237,0.22)', stroke: is90 ? '#16a34a' : '#7c3aed', 'stroke-width': 1.8 }));
      h.txt(g, Ax, Ay + 18, 'Â = ' + Math.round(ang) + '°' + (is90 ? ' (RETO!)' : ''), { fill: is90 ? '#15803d' : '#0f172a', size: 11.5, weight: 800 });
      h.txt(g, (Ax + Bx) / 2, Ay + 16, 'c=' + c, { fill: '#6d28d9', size: 10.5, weight: 800 });
      h.txt(g, (Bx + Cx) / 2 + 12, (By + Cy) / 2 - 8, 'a=' + h.fmt(a, 2), { fill: '#dc2626', size: 11.5, weight: 800 });

      // Termo corretor destacado no topo
      var corr = -2 * b * c * cosA;
      var sinal = corr >= 0.05 ? ('+' + h.fmt(corr, 1)) : (corr <= -0.05 ? ('−' + h.fmt(Math.abs(corr), 1)) : '0 (Pitágoras!)');
      g.appendChild(h.el('rect', { x: 24, y: 24, width: 412, height: 34, rx: 8, fill: is90 ? '#dcfce7' : '#f8fafc', stroke: is90 ? '#16a34a' : '#cbd5e1', 'stroke-width': 1.5 }));
      h.txt(g, 230, 45, 'a² = ' + (b * b) + ' + ' + (c * c) + '  (' + sinal + ')  =  ' + h.fmt(a2, 1), { fill: is90 ? '#15803d' : '#0f172a', size: 12, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Lei dos Cossenos: a² = b² + c² − 2bc·cos(Â)  |  cos(' + Math.round(ang) + '°) = ' + h.fmt(cosA, 2), { fill: '#0f172a', size: 11.2, weight: 800 });
    }
  });

  /* 5. LEI DOS SENOS E DIÂMETRO 2R (mod-129-130) */
  D.register('lei-senos-diametro', {
    kicker: 'Demonstração Animada • Lei dos Senos',
    titulo: 'Por que a / sen(Â) = 2R? Deslizando o Vértice até o Diâmetro!',
    subtitulo: 'Deslize o vértice A sobre a circunferência circunscrita até formar o diâmetro BA′: o ângulo Â não muda e surge um triângulo retângulo!',
    duracaoMs: 6400,
    controles: [
      { id: 'alfa', label: 'Ângulo inscrito (<strong>Â</strong>)', min: 30, max: 70, step: 5, value: 45, unit: '°', cor: 'blue' }
    ],
    etapas: function (s) {
      return [
        { t: 0, titulo: '1. Triângulo ABC inscrito na circunferência de raio R', texto: 'O lado oposto a = BC enxerga o ângulo inscrito Â = ' + s.alfa + '°.', formula: 'Queremos provar: a / sen(Â) = 2R' },
        { t: 0.32, titulo: '2. Deslizamos A sobre o arco até A′ (formando o diâmetro)', texto: 'Como A′ ainda enxerga a mesma corda BC, o ângulo inscrito continua medindo exatamente ' + s.alfa + '°!', formula: 'med(Â′) = med(Â) = ' + s.alfa + '° (mesmo arco!)' },
        { t: 0.66, titulo: '3. O triângulo BA′C é RETÂNGULO em C!', texto: 'Todo ângulo inscrito no semicírculo é reto (90°). A hipotenusa agora é o diâmetro 2R!', formula: 'sen(Â) = cateto oposto / hipotenusa = a / (2R)' },
        { t: 0.90, titulo: '4. Isolamos 2R ⇒ Lei dos Senos provada!', texto: 'Passando sen(Â) dividindo, obtemos a / sen(Â) = 2R (e o mesmo vale para b e c)!', formula: 'a / sen(Â) = b / sen(B̂) = c / sen(Ĉ) = 2R ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Corda fixa a = BC</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Triângulo deslizante</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Diâmetro 2R (90°)</span>';
    },
    render: function (t, s, g, h) {
      var cx = 230, cy = 136, R = 92;
      var radA = s.alfa * Math.PI / 180;
      // Corda BC centrada na parte inferior com arco central = 2*alfa
      var angB = 270 - s.alfa, angC = 270 + s.alfa;
      var Bx = cx + R * Math.cos(angB * Math.PI / 180), By = cy - R * Math.sin(angB * Math.PI / 180);
      var Cx = cx + R * Math.cos(angC * Math.PI / 180), Cy = cy - R * Math.sin(angC * Math.PI / 180);
      // A desliza de 135° até o ponto diametralmente oposto a B (angB - 180 = 90 - alfa)
      var angStart = 140, angEnd = angB - 180;
      var pMove = h.easeInOut(h.subT(t, 0.14, 0.78));
      var pFin = h.easeInOut(h.subT(t, 0.78, 1.0));
      var angNow = h.lerp(angStart, angEnd, pMove);
      var Ax = cx + R * Math.cos(angNow * Math.PI / 180), Ay = cy - R * Math.sin(angNow * Math.PI / 180);

      // Circunferência e centro
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 }));
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#64748b' }));
      h.txt(g, cx + 10, cy + 4, 'O', { fill: '#64748b', size: 10, weight: 800 });

      // Triângulo ABC
      g.appendChild(h.el('polygon', { points: h.polyPts([[Ax, Ay], [Bx, By], [Cx, Cy]]), fill: pFin > 0.2 ? 'rgba(22,163,74,0.14)' : 'rgba(37,99,235,0.14)', stroke: '#2563eb', 'stroke-width': 2.3 }));
      // Corda a = BC em destaque vermelho
      g.appendChild(h.el('line', { x1: Bx, y1: By, x2: Cx, y2: Cy, stroke: '#dc2626', 'stroke-width': 3.2 }));
      // Diâmetro BA' em verde quando chega ao destino
      if (pFin > 0.05) {
        g.appendChild(h.el('line', { x1: Bx, y1: By, x2: Ax, y2: Ay, stroke: '#16a34a', 'stroke-width': 3.2, opacity: pFin }));
        h.txt(g, cx - 22, cy - 12, '2R', { fill: '#15803d', size: 12.5, weight: 800, opacity: pFin });
        h.txt(g, Cx + 18, Cy - 10, '90° ✓', { fill: '#15803d', size: 11, weight: 800, opacity: pFin });
      }

      g.appendChild(h.el('circle', { cx: Ax, cy: Ay, r: 5, fill: '#7c3aed' }));
      h.txt(g, Ax, Ay - 12, (pMove > 0.8 ? 'A′' : 'A') + ' (' + s.alfa + '°)', { fill: '#6d28d9', size: 11, weight: 800 });
      h.txt(g, Bx - 12, By + 12, 'B', { fill: '#0f172a', size: 11, weight: 800 });
      h.txt(g, Cx + 12, Cy + 12, 'C', { fill: '#0f172a', size: 11, weight: 800 });
      h.txt(g, (Bx + Cx) / 2, By + 16, 'a', { fill: '#dc2626', size: 12, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'sen(' + s.alfa + '°) = a / 2R   ⇒   a / sen(' + s.alfa + '°) = 2R', { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 6. ARQUIMEDES: PIZZA → RETÂNGULO πr × r (mod-138-140) */
  D.register('arquimedes-pizza-circulo', {
    kicker: 'Demonstração Animada • Área do Círculo',
    titulo: 'Fatiamento de Arquimedes: Círculo → Retângulo (πr × r)',
    subtitulo: 'Aumente o número de fatias e veja os setores se desenrolarem formando um retângulo de base πr e altura r!',
    duracaoMs: 6400,
    controles: [
      { id: 'fatias', label: 'Número de fatias', min: 8, max: 24, step: 4, value: 16, unit: ' fatias', cor: 'blue' }
    ],
    etapas: function (s) {
      return [
        { t: 0, titulo: '1. Círculo de raio r dividido em ' + s.fatias + ' fatias', texto: 'Pintamos metade das fatias de azul (arco superior = πr) e metade de roxo (arco inferior = πr).', formula: 'Comprimento total = 2πr' },
        { t: 0.34, titulo: '2. Abrimos o círculo em duas fileiras opostas', texto: 'Os setores azuis e roxos se deslocam para se encaixarem dente com dente.', formula: 'A área permanece idêntica!' },
        { t: 0.70, titulo: '3. Forma-se um paralelogramo quase retangular!', texto: 'Quanto mais fatias usamos, mais reto fica o contorno: base = metade da circunferência (πr) e altura = raio (r).', formula: 'Base ≈ πr  •  Altura = r' },
        { t: 0.90, titulo: '4. Logo, Área = (πr) · r = πr²!', texto: 'O produto base × altura demonstra exatamente a fórmula da área do círculo.', formula: 'A = π · r² ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Metade superior (arco πr)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Metade inferior (arco πr)</span>';
    },
    render: function (t, s, g, h) {
      var n = s.fatias, half = n / 2, R = 74;
      var pOpen = h.easeInOut(h.subT(t, 0.14, 0.84));
      var pFin = h.easeInOut(h.subT(t, 0.82, 1.0));
      var dAng = 360 / n, chord = 2 * R * Math.sin((dAng / 2) * Math.PI / 180);
      var totalW = half * chord;
      var xStart = (460 - totalW) / 2;

      for (var i = 0; i < n; i++) {
        var isTop = i < half;
        var col = isTop ? '#2563eb' : '#7c3aed';
        var fill = isTop ? 'rgba(37,99,235,0.28)' : 'rgba(124,58,237,0.28)';
        // Posição circular inicial (centro 230, 134)
        var a0 = i * dAng;
        var aMid0 = a0 + dAng / 2;
        var cx0 = 230, cy0 = 134;
        // Posição encaixada no retângulo
        var idxH = isTop ? i : (i - half);
        var cx1 = isTop ? (xStart + (idxH + 0.5) * chord) : (xStart + (idxH + 1.0) * chord);
        var cy1 = isTop ? (134 + R / 2) : (134 - R / 2);
        var aMid1 = isTop ? 90 : 270;

        var cx = h.lerp(cx0, cx1, pOpen), cy = h.lerp(cy0, cy1, pOpen);
        var aMid = h.lerp(aMid0, aMid1, pOpen);
        g.appendChild(h.el('path', {
          d: h.wedgePath(cx, cy, R, aMid - dAng / 2, aMid + dAng / 2),
          fill: fill, stroke: col, 'stroke-width': 1.2
        }));
      }
      if (pFin > 0.05) {
        g.appendChild(h.el('line', { x1: xStart, y1: 134 - R / 2 - 14, x2: xStart + totalW, y2: 134 - R / 2 - 14, stroke: '#15803d', 'stroke-width': 2, opacity: pFin }));
        h.txt(g, 230, 134 - R / 2 - 22, 'Base ≈ π · r', { fill: '#15803d', size: 12, weight: 800, opacity: pFin });
        h.txt(g, xStart - 16, 138, 'r', { fill: '#dc2626', size: 12.5, weight: 800, opacity: pFin });
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Área do Círculo = Área do Retângulo = (πr) · r = πr²', { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 7. RELAÇÕES MÉTRICAS NA CIRCUNFERÊNCIA POR SEMELHANÇA (mod-142-143) */
  D.register('relacoes-metricas-circ-sem', {
    kicker: 'Demonstração Animada • Cordas e Semelhança',
    titulo: 'Por que PA · PB = PC · PD? Dois Triângulos Semelhantes (AA)!',
    subtitulo: 'Conecte AC e BD para revelar dois triângulos que enxergam os mesmos arcos e são semelhantes pelo caso AA.',
    duracaoMs: 6200,
    controles: [
      { id: 'px', label: 'Posição do cruzamento P', min: -35, max: 35, step: 5, value: -15, unit: ' px', cor: 'purple' }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Duas cordas AB e CD se cruzam no ponto P', texto: 'P divide a corda AB em PA e PB, e a corda CD em PC e PD.', formula: 'Queremos provar: PA · PB = PC · PD' },
        { t: 0.30, titulo: '2. Traçamos AC e BD formando dois triângulos', texto: 'Surgem ΔPAC (azul) e ΔPDB (roxo) compartilhando o ponto P.', formula: 'ΔPAC e ΔPDB' },
        { t: 0.64, titulo: '3. Ângulos congruentes garantem ΔPAC ~ ΔPDB (AA)!', texto: 'Os ângulos em P são OPV (iguais), e Â e D̂ enxergam o mesmo arco BC (inscritos iguais)!', formula: 'PA / PD = PC / PB' },
        { t: 0.90, titulo: '4. Multiplicando em cruz: PA · PB = PC · PD!', texto: 'O produto dos segmentos de uma corda é sempre igual ao da outra!', formula: 'PA · PB = PC · PD ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> ΔPAC</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> ΔPDB</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Ângulos congruentes</span>';
    },
    render: function (t, s, g, h) {
      var cx = 230, cy = 136, R = 92;
      var P = [cx + s.px, cy + 10];
      function chordPts(angDeg) {
        var rad = angDeg * Math.PI / 180, dx = Math.cos(rad), dy = Math.sin(rad);
        var ox = P[0] - cx, oy = P[1] - cy;
        var b = 2 * (ox * dx + oy * dy), c = ox * ox + oy * oy - R * R;
        var disc = Math.sqrt(Math.max(0, b * b - 4 * c));
        var t1 = (-b - disc) / 2, t2 = (-b + disc) / 2;
        return [[P[0] + t1 * dx, P[1] + t1 * dy], [P[0] + t2 * dx, P[1] + t2 * dy]];
      }
      var ab = chordPts(-18), cd = chordPts(48);
      var A = ab[0], B = ab[1], C = cd[0], Dp = cd[1];
      var pa = Math.hypot(A[0] - P[0], A[1] - P[1]) / 16;
      var pb = Math.hypot(B[0] - P[0], B[1] - P[1]) / 16;
      var pc = Math.hypot(C[0] - P[0], C[1] - P[1]) / 16;
      var pd = Math.hypot(Dp[0] - P[0], Dp[1] - P[1]) / 16;

      var pTri = h.easeInOut(h.subT(t, 0.16, 0.50));
      var pAng = h.easeInOut(h.subT(t, 0.50, 0.84));
      var pFin = h.easeInOut(h.subT(t, 0.82, 1.0));

      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 }));
      if (pTri > 0.02) {
        g.appendChild(h.el('polygon', { points: h.polyPts([P, A, C]), fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2, opacity: pTri }));
        g.appendChild(h.el('polygon', { points: h.polyPts([P, Dp, B]), fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 2, opacity: pTri }));
      }
      g.appendChild(h.el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: '#0f172a', 'stroke-width': 2.5 }));
      g.appendChild(h.el('line', { x1: C[0], y1: C[1], x2: Dp[0], y2: Dp[1], stroke: '#0f172a', 'stroke-width': 2.5 }));
      g.appendChild(h.el('circle', { cx: P[0], cy: P[1], r: 5, fill: '#dc2626' }));
      if (pAng > 0.05) {
        g.appendChild(h.el('circle', { cx: A[0], cy: A[1], r: 6, fill: 'none', stroke: '#16a34a', 'stroke-width': 2.4, opacity: pAng }));
        g.appendChild(h.el('circle', { cx: Dp[0], cy: Dp[1], r: 6, fill: 'none', stroke: '#16a34a', 'stroke-width': 2.4, opacity: pAng }));
      }
      h.txt(g, A[0] - 12, A[1], 'A', { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, B[0] + 12, B[1], 'B', { fill: '#6d28d9', size: 11.5, weight: 800 });
      h.txt(g, C[0] - 10, C[1] - 10, 'C', { fill: '#1d4ed8', size: 11.5, weight: 800 });
      h.txt(g, Dp[0] + 10, Dp[1] + 14, 'D', { fill: '#6d28d9', size: 11.5, weight: 800 });
      h.txt(g, P[0] + 12, P[1] - 8, 'P', { fill: '#dc2626', size: 11.5, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: pFin > 0.3 ? '#f0fdf4' : '#f1f5f9', stroke: pFin > 0.3 ? '#16a34a' : '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 230, 276, 'PA·PB = ' + h.fmt(pa * pb, 1) + '   =   PC·PD = ' + h.fmt(pc * pd, 1) + '  ✓', { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 8. POLÍGONO REGULAR → CÍRCULO (A = p · a / 2 → πr²) (mod-173) */
  D.register('poligono-para-circulo', {
    kicker: 'Demonstração Animada • Área dos Polígonos Regulares',
    titulo: 'Decompondo em n Triângulos: A = (P · a) / 2 → πr²',
    subtitulo: 'Veja o polígono regular crescer de 4 para 24 lados: o apótema se aproxima do raio r e o perímetro de 2πr!',
    duracaoMs: 6400,
    controles: [
      { id: 'nMax', label: 'Lados finais (<strong>n</strong>)', min: 8, max: 24, step: 4, value: 16, unit: ' lados', cor: 'blue' }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Polígono dividido em n triângulos isósceles', texto: 'Cada triângulo tem base ℓ (lado) e altura a (apótema).', formula: 'Área de 1 triângulo = (ℓ · a) / 2' },
        { t: 0.34, titulo: '2. Somando os n triângulos: A = (Perímetro · a) / 2', texto: 'Como n · ℓ = Perímetro (P), a área total é sempre P · a / 2!', formula: 'A = (n · ℓ · a) / 2 = (P · a) / 2' },
        { t: 0.68, titulo: '3. Aumentando n: apótema → R e Perímetro → 2πR', texto: 'Os triângulos ficam cada vez mais finos e o polígono abraça a circunferência!', formula: 'a → R  e  P → 2πR' },
        { t: 0.90, titulo: '4. Limite exato: Área do Círculo = πR²!', texto: 'Substituindo P = 2πR e a = R em P·a/2, obtemos (2πR·R)/2 = πR²!', formula: 'A = (2πR · R) / 2 = πR² ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Polígono regular</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Apótema (a)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Circunferência (R)</span>';
    },
    render: function (t, s, g, h) {
      var n = Math.max(4, Math.round(h.lerp(4, s.nMax, h.easeInOut(t))));
      var cx = 166, cy = 142, R = 92;
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: '#16a34a', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' }));

      var pts = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
        pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
      }
      g.appendChild(h.el('polygon', { points: h.polyPts(pts), fill: 'rgba(37,99,235,0.14)', stroke: '#2563eb', 'stroke-width': 2.2 }));
      // Raios dividindo em n triângulos
      for (var j = 0; j < n; j++) {
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: pts[j][0], y2: pts[j][1], stroke: '#93c5fd', 'stroke-width': 1 }));
      }
      // Destaque 1 triângulo + apótema
      var mx = (pts[0][0] + pts[1][0]) / 2, my = (pts[0][1] + pts[1][1]) / 2;
      g.appendChild(h.el('polygon', { points: h.polyPts([[cx, cy], pts[0], pts[1]]), fill: 'rgba(124,58,237,0.28)', stroke: '#7c3aed', 'stroke-width': 1.8 }));
      g.appendChild(h.el('line', { x1: cx, y1: cy, x2: mx, y2: my, stroke: '#dc2626', 'stroke-width': 2.5 }));

      var aRatio = Math.cos(Math.PI / n);
      var areaRatio = (n / 2) * Math.sin(2 * Math.PI / n);
      g.appendChild(h.el('rect', { x: 284, y: 44, width: 158, height: 184, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 363, 66, 'n = ' + n + ' lados', { fill: '#1d4ed8', size: 14, weight: 800 });
      h.txt(g, 363, 96, 'Apótema a / R:', { fill: '#475569', size: 10.5, weight: 700 });
      h.txt(g, 363, 116, h.fmt(aRatio, 3) + ' → 1,000', { fill: '#dc2626', size: 12, weight: 800 });
      h.txt(g, 363, 148, 'Área / R²:', { fill: '#475569', size: 10.5, weight: 700 });
      h.txt(g, 363, 168, h.fmt(areaRatio, 3) + ' → 3,142 (π)', { fill: '#15803d', size: 12, weight: 800 });
      h.txt(g, 363, 206, 'A = (P · a) / 2', { fill: '#6d28d9', size: 12.5, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Com n → ∞:  A = (P · a) / 2  →  (2πR · R) / 2  =  πR²', { fill: '#0f172a', size: 11.8, weight: 800 });
    }
  });

  /* 9. CILINDRO: PLANIFICAÇÃO 3D → RETÂNGULO 2πr × h (mod-178) */
  D.register('cilindro-planificacao-3d', {
    kicker: 'Demonstração Animada • Cilindro Reto',
    titulo: 'Planificação do Cilindro: Superfície Lateral = Retângulo 2πr × h',
    subtitulo: 'Desenrole o rótulo do cilindro e abra as duas tampas circulares para provar A_lat = 2πrh e V = πr²h.',
    duracaoMs: 6200,
    controles: [
      { id: 'r', label: 'Raio da base (<strong>r</strong>)', min: 2, max: 4, step: 1, value: 3, unit: ' cm', cor: 'blue' },
      { id: 'h', label: 'Altura (<strong>h</strong>)', min: 4, max: 7, step: 1, value: 5, unit: ' cm', cor: 'purple' }
    ],
    etapas: function (s) {
      return [
        { t: 0, titulo: '1. Cilindro reto de raio r = ' + s.r + ' e altura h = ' + s.h, texto: 'Formado por duas bases circulares congruentes (área πr²) e uma superfície lateral curva.', formula: 'V = Área da base × h = πr²h = ' + (s.r * s.r * s.h) + 'π' },
        { t: 0.34, titulo: '2. Abrimos as duas bases circulares', texto: 'As tampas superior e inferior rebatem para o plano mostrando suas áreas πr².', formula: '2 bases = 2 · πr² = ' + (2 * s.r * s.r) + 'π' },
        { t: 0.68, titulo: '3. Desenrolando a superfície lateral!', texto: 'A largura do retângulo desenrolado abraça exatamente toda a circunferência: 2πr!', formula: 'Base do retângulo = 2πr = ' + (2 * s.r) + 'π' },
        { t: 0.90, titulo: '4. Área lateral = 2πrh e Área total = 2πr(r + h)', texto: 'Planificação concluída: dois círculos + um retângulo 2πr × h.', formula: 'A_lat = ' + (2 * s.r * s.h) + 'π • A_tot = ' + (2 * s.r * (s.r + s.h)) + 'π' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Bases circulares (πr²)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Lateral desenrolada (2πrh)</span>';
    },
    render: function (t, s, g, h) {
      var pUnroll = h.easeInOut(h.subT(t, 0.14, 0.86));
      var pFin = h.easeInOut(h.subT(t, 0.84, 1.0));
      var rPx = 24 + s.r * 5, hPx = 64 + s.h * 9;
      var wCur = h.lerp(2 * rPx, Math.min(280, 2 * Math.PI * rPx * 0.72), pUnroll);
      var x0 = 230 - wCur / 2, y0 = 144 - hPx / 2;
      var ryEl = h.lerp(13, rPx * 0.72, pUnroll);

      // Retângulo lateral desenrolando
      g.appendChild(h.el('rect', { x: x0, y: y0, width: wCur, height: hPx, rx: 4, fill: 'rgba(124,58,237,0.22)', stroke: '#7c3aed', 'stroke-width': 2.2 }));
      h.txt(g, 230, 148, pUnroll > 0.5 ? 'Lateral: 2πr × h = ' + (2 * s.r * s.h) + 'π' : 'Cilindro 3D', { fill: '#5b21b6', size: 11.5, weight: 800 });

      // Tampa superior e inferior (de elipse em perspectiva para círculos rebatidos)
      var cyTop = h.lerp(y0, Math.max(44, y0 - ryEl - 2), pUnroll);
      var cyBot = h.lerp(y0 + hPx, Math.min(224, y0 + hPx + ryEl + 2), pUnroll);
      var rxBase = h.lerp(rPx, ryEl, pUnroll);
      g.appendChild(h.el('ellipse', { cx: 230, cy: cyTop, rx: rxBase, ry: ryEl, fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2 }));
      g.appendChild(h.el('ellipse', { cx: 230, cy: cyBot, rx: rxBase, ry: ryEl, fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2 }));

      if (pFin > 0.05) {
        h.txt(g, x0 - 12, 148, 'h=' + s.h, { fill: '#6d28d9', size: 11, weight: 800, anchor: 'end', opacity: pFin });
        h.txt(g, 230, y0 + 16, 'Largura = 2πr = ' + (2 * s.r) + 'π', { fill: '#15803d', size: 10.5, weight: 800, opacity: pFin });
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'A_lat = 2πrh = ' + (2 * s.r * s.h) + 'π  •  V = πr²h = ' + (s.r * s.r * s.h) + 'π', { fill: '#0f172a', size: 11.8, weight: 800 });
    }
  });

  /* 10. ESCADINHA DA FUNÇÃO AFIM (mod-108-109) */
  D.register('escadinha-afim', {
    kicker: 'Demonstração Animada • Função Afim f(x) = ax + b',
    titulo: 'Escadinha da Taxa de Variação: +1 em x ⇒ +a em y!',
    subtitulo: 'Ajuste o coeficiente angular a e veja os degraus constantes subirem ou descerem sempre no mesmo ritmo.',
    duracaoMs: 6000,
    controles: [
      { id: 'a', label: 'Taxa de variação (<strong>a</strong>)', min: -2, max: 3, step: 1, value: 2, unit: '', cor: 'blue' }
    ],
    etapas: function (s) {
      var a = s.a;
      return [
        { t: 0, titulo: '1. Ponto inicial no eixo y: (0, 1)', texto: 'O coeficiente linear b = 1 marca exatamente onde a reta corta o eixo vertical y.', formula: 'f(0) = b = 1' },
        { t: 0.30, titulo: '2. Primeiro degrau: andamos +1 em x', texto: 'Ao avançar +1 na horizontal, y varia exatamente ' + (a >= 0 ? '+' + a : String(a)) + ' na vertical!', formula: 'Δx = +1 ⇒ Δy = ' + (a >= 0 ? '+' + a : String(a)) },
        { t: 0.64, titulo: '3. Todos os degraus são idênticos!', texto: 'A razão Δy / Δx = ' + a + ' é constante em toda a função do 1º grau.', formula: 'Taxa constante a = ' + a },
        { t: 0.90, titulo: '4. Os vértices alinham-se em uma RETA!', texto: a > 0 ? 'Como a > 0, a reta é CRESCENTE.' : (a < 0 ? 'Como a < 0, a reta é DECRESCENTE.' : 'Como a = 0, a função é CONSTANTE (horizontal).'), formula: 'f(x) = ' + a + 'x + 1 ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Degrau Δx = +1</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Degrau Δy = a</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Reta f(x) = ax + 1</span>';
    },
    render: function (t, s, g, h) {
      var a = s.a, b = 1;
      var ox = 128, oy = 156, sx = 54, sy = 22;
      function px(x) { return ox + x * sx; }
      function py(y) { return oy - y * sy; }

      // Grade leve
      for (var gx = -1; gx <= 4; gx++) g.appendChild(h.el('line', { x1: px(gx), y1: 30, x2: px(gx), y2: 242, stroke: '#e2e8f0', 'stroke-width': 1 }));
      for (var gy = -3; gy <= 5; gy++) g.appendChild(h.el('line', { x1: 66, y1: py(gy), x2: 392, y2: py(gy), stroke: '#e2e8f0', 'stroke-width': 1 }));
      g.appendChild(h.el('line', { x1: 66, y1: oy, x2: 392, y2: oy, stroke: '#64748b', 'stroke-width': 1.6 }));
      g.appendChild(h.el('line', { x1: ox, y1: 30, x2: ox, y2: 242, stroke: '#64748b', 'stroke-width': 1.6 }));

      var pSteps = h.easeInOut(h.subT(t, 0.08, 0.80));
      var pLine = h.easeInOut(h.subT(t, 0.78, 1.0));

      // 3 degraus (x = 0->1->2->3)
      for (var i = 0; i < 3; i++) {
        var fi = h.subT(pSteps, i / 3, (i + 1) / 3);
        if (fi > 0.01) {
          var x0 = px(i), y0 = py(a * i + b), x1 = px(i + 1), y1 = py(a * (i + 1) + b);
          var fh = Math.min(1, fi * 2), fv = h.subT(fi, 0.5, 1);
          g.appendChild(h.el('line', { x1: x0, y1: y0, x2: h.lerp(x0, x1, fh), y2: y0, stroke: '#2563eb', 'stroke-width': 2.6 }));
          if (fv > 0.01) {
            g.appendChild(h.el('line', { x1: x1, y1: y0, x2: x1, y2: h.lerp(y0, y1, fv), stroke: '#dc2626', 'stroke-width': 2.6 }));
          }
          if (i === 0 && fv > 0.5) {
            h.txt(g, (x0 + x1) / 2, y0 + 14, '+1', { fill: '#1d4ed8', size: 10.5, weight: 800 });
            h.txt(g, x1 + 14, (y0 + y1) / 2 + 4, a >= 0 ? '+' + a : String(a), { fill: '#dc2626', size: 10.5, weight: 800, anchor: 'start' });
          }
          g.appendChild(h.el('circle', { cx: x0, cy: y0, r: 4.5, fill: '#0f172a' }));
          if (fv > 0.9) g.appendChild(h.el('circle', { cx: x1, cy: y1, r: 4.5, fill: '#0f172a' }));
        }
      }
      if (pLine > 0.01) {
        g.appendChild(h.el('line', { x1: px(-0.8), y1: py(a * -0.8 + b), x2: h.lerp(px(-0.8), px(3.6), pLine), y2: h.lerp(py(a * -0.8 + b), py(a * 3.6 + b), pLine), stroke: '#16a34a', 'stroke-width': 2.8 }));
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'f(x) = ' + a + 'x + 1   •   A cada +1 em x, y varia ' + (a >= 0 ? '+' + a : String(a)), { fill: '#0f172a', size: 11.8, weight: 800 });
    }
  });

  /* 11. VÉRTICE E EIXO DE SIMETRIA DA PARÁBOLA (mod-116) */
  D.register('vertice-simetria', {
    kicker: 'Demonstração Animada • Vértice da Parábola',
    titulo: 'Por que x_v = (x₁ + x₂) / 2 = −b / (2a)?',
    subtitulo: 'Veja pares de pontos simétricos convergirem ao longo da parábola até o ponto de mínimo (vértice V)!',
    duracaoMs: 6000,
    controles: [
      { id: 'xv', label: 'Eixo de simetria (<strong>x_v</strong>)', min: -1, max: 3, step: 1, value: 1, unit: '', cor: 'purple' }
    ],
    etapas: function (s) {
      var xv = s.xv, x1 = xv - 2, x2 = xv + 2;
      return [
        { t: 0, titulo: '1. Raízes simétricas x₁ = ' + x1 + ' e x₂ = ' + x2, texto: 'Os dois zeros da parábola estão à mesma distância (2 unidades) do eixo de simetria.', formula: 'x₁ = ' + x1 + '  •  x₂ = ' + x2 },
        { t: 0.34, titulo: '2. Dobramos a parábola pelo eixo x = ' + xv, texto: 'Cada ponto à esquerda tem um espelho exato à direita com a mesma altura y!', formula: 'Simetria axial em x = ' + xv },
        { t: 0.68, titulo: '3. Os pares simétricos descem até se encontrarem!', texto: 'À medida que y diminui, os dois pontos se aproximam até colidirem no ponto mais baixo.', formula: 'Ponto médio = (' + x1 + ' + ' + x2 + ') / 2 = ' + xv },
        { t: 0.90, titulo: '4. Vértice V(' + xv + ', −4) comprovado!', texto: 'Como x₁ + x₂ = −b/a, a média das raízes é sempre x_v = −b / (2a)!', formula: 'x_v = −b / (2a) = ' + xv + '  •  y_v = −4 ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Parábola</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Eixo de simetria x_v</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Pares simétricos → Vértice</span>';
    },
    render: function (t, s, g, h) {
      var xv = s.xv, yv = -4;
      var ox = 200, oy = 132, sx = 34, sy = 22;
      function px(x) { return ox + x * sx; }
      function py(y) { return oy - y * sy; }
      function f(x) { return (x - xv) * (x - xv) + yv; }

      g.appendChild(h.el('line', { x1: 42, y1: oy, x2: 418, y2: oy, stroke: '#64748b', 'stroke-width': 1.6 }));
      g.appendChild(h.el('line', { x1: ox, y1: 28, x2: ox, y2: 242, stroke: '#64748b', 'stroke-width': 1.6 }));

      // Curva da parábola
      var pts = [];
      for (var x = xv - 3.0; x <= xv + 3.05; x += 0.15) {
        var yy = py(f(x));
        if (yy >= 24 && yy <= 246) pts.push([px(x), yy]);
      }
      g.appendChild(h.el('polyline', { points: h.polyPts(pts), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.6 }));

      // Eixo de simetria
      g.appendChild(h.el('line', { x1: px(xv), y1: 28, x2: px(xv), y2: 242, stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      h.txt(g, px(xv), 22, 'Eixo x = ' + xv, { fill: '#6d28d9', size: 11, weight: 800 });

      // Pares simétricos descendo de d=2 até d=0 (vértice)
      var d = h.lerp(2.0, 0, h.easeInOut(h.subT(t, 0.10, 0.88)));
      var pFin = h.easeInOut(h.subT(t, 0.86, 1.0));
      var xl = xv - d, xr = xv + d, yc = f(xl);
      g.appendChild(h.el('line', { x1: px(xl), y1: py(yc), x2: px(xr), y2: py(yc), stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
      g.appendChild(h.el('circle', { cx: px(xl), cy: py(yc), r: 5.5, fill: '#dc2626' }));
      g.appendChild(h.el('circle', { cx: px(xr), cy: py(yc), r: 5.5, fill: '#dc2626' }));

      // Raízes marcadas
      g.appendChild(h.el('circle', { cx: px(xv - 2), cy: oy, r: 4, fill: '#16a34a' }));
      g.appendChild(h.el('circle', { cx: px(xv + 2), cy: oy, r: 4, fill: '#16a34a' }));
      if (pFin > 0.05) {
        h.txt(g, px(xv), py(yv) + 18, 'V(' + xv + ', −4) ✓', { fill: '#15803d', size: 12, weight: 800, opacity: pFin });
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'x_v = (' + (xv - 2) + ' + ' + (xv + 2) + ') / 2 = ' + xv + '  =  −b / (2a)', { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 12. POLÍGONOS REGULARES INSCRITOS: QUADRADO, HEXÁGONO E TRIÂNGULO (mod-136-137) */
  D.register('poligonos-inscritos-deducao', {
    kicker: 'Demonstração Animada • Polígonos Inscritos',
    titulo: 'Relações Métricas: Lado ℓ e Apótema a em Função do Raio R',
    subtitulo: 'Alterne entre Quadrado, Hexágono e Triângulo Equilátero e veja o triângulo retângulo que deduz ℓ e a!',
    duracaoMs: 6000,
    controles: [
      {
        tipo: 'opcoes', id: 'pol', label: 'Polígono inscrito', value: 'hex',
        opcoes: [
          { valor: 'tri', rotulo: 'Triângulo (n=3)' },
          { valor: 'quad', rotulo: 'Quadrado (n=4)' },
          { valor: 'hex', rotulo: 'Hexágono (n=6)' }
        ]
      }
    ],
    etapas: function (s) {
      var m = {
        tri: { n: 3, ang: 120, l: 'R√3', a: 'R / 2' },
        quad: { n: 4, ang: 90, l: 'R√2', a: 'R√2 / 2' },
        hex: { n: 6, ang: 60, l: 'R', a: 'R√3 / 2' }
      }[s.pol] || { n: 6, ang: 60, l: 'R', a: 'R√3 / 2' };
      return [
        { t: 0, titulo: '1. Polígono de ' + m.n + ' lados inscrito na circunferência', texto: 'Todos os vértices pertencem à circunferência de centro O e raio R.', formula: 'Ângulo central = 360° / ' + m.n + ' = ' + m.ang + '°' },
        { t: 0.34, titulo: '2. Traçamos 2 raios consecutivos (triângulo isósceles)', texto: 'Os raios OA = OB = R fecham um setor com ângulo central de ' + m.ang + '°.', formula: 'OA = OB = R' },
        { t: 0.68, titulo: '3. O apótema divide o setor em 2 triângulos retângulos!', texto: 'A metade do ângulo central é ' + (m.ang / 2) + '°: aplicamos seno e cosseno (ou Pitágoras)!', formula: 'ℓ/2 = R·sen(' + (m.ang / 2) + '°)  •  a = R·cos(' + (m.ang / 2) + '°)' },
        { t: 0.90, titulo: '4. Fórmulas exatas deduzidas!', texto: 'Não precisa decorar: basta resolver o triângulo retângulo de hipotenusa R!', formula: 'ℓ = ' + m.l + '   •   a = ' + m.a + ' ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Polígono</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Raio R</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Apótema a</span>';
    },
    render: function (t, s, g, h) {
      var cfg = {
        tri: { n: 3, l: 'R√3', a: 'R/2', half: 60 },
        quad: { n: 4, l: 'R√2', a: 'R√2/2', half: 45 },
        hex: { n: 6, l: 'R', a: 'R√3/2', half: 30 }
      }[s.pol] || { n: 6, l: 'R', a: 'R√3/2', half: 30 };

      var cx = 166, cy = 142, R = 90;
      var p1 = h.easeInOut(h.subT(t, 0.14, 0.48));
      var p2 = h.easeInOut(h.subT(t, 0.48, 0.86));
      var p3 = h.easeInOut(h.subT(t, 0.84, 1.0));

      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: R, fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': 2 }));
      var pts = [];
      for (var i = 0; i < cfg.n; i++) {
        var ang = -Math.PI / 2 + Math.PI / cfg.n + i * 2 * Math.PI / cfg.n;
        pts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
      }
      g.appendChild(h.el('polygon', { points: h.polyPts(pts), fill: 'rgba(37,99,235,0.14)', stroke: '#2563eb', 'stroke-width': 2.4 }));

      var A = pts[0], B = pts[cfg.n - 1], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      if (p1 > 0.01) {
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: h.lerp(cx, A[0], p1), y2: h.lerp(cy, A[1], p1), stroke: '#7c3aed', 'stroke-width': 2.5 }));
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: h.lerp(cx, B[0], p1), y2: h.lerp(cy, B[1], p1), stroke: '#7c3aed', 'stroke-width': 2.5 }));
      }
      if (p2 > 0.01) {
        g.appendChild(h.el('polygon', { points: h.polyPts([[cx, cy], A, M]), fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626', 'stroke-width': 1.8, opacity: p2 }));
        g.appendChild(h.el('line', { x1: cx, y1: cy, x2: h.lerp(cx, M[0], p2), y2: h.lerp(cy, M[1], p2), stroke: '#dc2626', 'stroke-width': 2.8 }));
      }
      g.appendChild(h.el('circle', { cx: cx, cy: cy, r: 4, fill: '#0f172a' }));

      // Ferramentas reais: régua + lápis nos raios R; esquadro + lápis no apótema perpendicular
      if (h.tools) {
        if (t >= 0.14 && t < 0.48) {
          var opRp = h.tools.envelope(h.subT(t, 0.14, 0.48), 0.15, 0.16);
          h.tools.regua(g, cx, cy, A[0], A[1], { side: 1, margin: 12, graduada: false, width: 17, opacity: opRp * 0.78 });
          h.tools.lapis(g, h.lerp(cx, A[0], p1), h.lerp(cy, A[1], p1), { cor: '#7c3aed', angleDeg: -42, opacity: opRp });
        } else if (t >= 0.48 && t < 0.88) {
          var opAp = h.tools.envelope(h.subT(t, 0.48, 0.88), 0.14, 0.18);
          var angSide = Math.atan2(-(B[1] - A[1]), B[0] - A[0]) * 180 / Math.PI;
          h.tools.esquadro(g, M[0], M[1], angSide, { leg1: 52, leg2: 40, flip: 1, opacity: opAp * 0.72 });
          h.tools.lapis(g, h.lerp(cx, M[0], p2), h.lerp(cy, M[1], p2), { cor: '#dc2626', angleDeg: -40, opacity: opAp });
        }
      }

      // Cartão à direita
      g.appendChild(h.el('rect', { x: 284, y: 44, width: 158, height: 184, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
      h.txt(g, 363, 68, 'Triângulo Retângulo', { fill: '#0f172a', size: 11.5, weight: 800 });
      h.txt(g, 363, 94, 'Hipotenusa = R', { fill: '#6d28d9', size: 11.5, weight: 800 });
      h.txt(g, 363, 116, 'Ângulo = ' + cfg.half + '°', { fill: '#475569', size: 11.5, weight: 700 });
      g.appendChild(h.el('rect', { x: 296, y: 132, width: 134, height: 36, rx: 6, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.5, opacity: Math.max(0.25, p3) }));
      h.txt(g, 363, 155, 'Lado ℓ = ' + cfg.l, { fill: '#1e40af', size: 13, weight: 800, opacity: Math.max(0.25, p3) });
      g.appendChild(h.el('rect', { x: 296, y: 176, width: 134, height: 36, rx: 6, fill: '#fef2f2', stroke: '#dc2626', 'stroke-width': 1.5, opacity: Math.max(0.25, p3) }));
      h.txt(g, 363, 199, 'Apótema a = ' + cfg.a, { fill: '#b91c1c', size: 13, weight: 800, opacity: Math.max(0.25, p3) });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'n = ' + cfg.n + '  ⇒  ℓ = ' + cfg.l + '   e   a = ' + cfg.a, { fill: '#0f172a', size: 12, weight: 800 });
    }
  });

  /* 13. JUROS COMPOSTOS VS SIMPLES EM CAMADAS (mod-154-156) */
  D.register('juros-compostos-camadas', {
    kicker: 'Demonstração Animada • Matemática Financeira',
    titulo: 'Juros Compostos: "Juros sobre Juros" (Crescimento Exponencial)',
    subtitulo: 'Ajuste a taxa mensal e compare o crescimento linear (Juros Simples) com o efeito bola-de-neve dos Compostos!',
    duracaoMs: 6400,
    controles: [
      { id: 'taxa', label: 'Taxa por período (<strong>i</strong>)', min: 10, max: 30, step: 5, value: 20, unit: '%', cor: 'purple' }
    ],
    etapas: function (s) {
      var i = s.taxa / 100;
      var mS = 100 * (1 + 4 * i), mC = 100 * Math.pow(1 + i, 4);
      return [
        { t: 0, titulo: '1. Capital inicial C = R$ 100', texto: 'No mês 0, ambos os regimes partem exatamente de R$ 100.', formula: 'M₀ = R$ 100' },
        { t: 0.30, titulo: '2. Mês 1: Simples e Composto empatam!', texto: 'No primeiro período, os juros incidem apenas sobre o capital inicial (+' + s.taxa + '%).', formula: 'M₁ = R$ ' + (100 + s.taxa) },
        { t: 0.64, titulo: '3. Mês 2 e 3: Surge a camada "juros sobre juros"!', texto: 'A faixa roxa representa o rendimento extra gerado pelos juros dos meses anteriores!', formula: 'M = C · (1 + i)ᵗ' },
        { t: 0.90, titulo: '4. Mês 4: Diferença exponencial!', texto: 'Simples: R$ ' + mS.toFixed(0) + ' • Composto: R$ ' + mC.toFixed(1).replace('.', ',') + ' (ganho extra crescente)!', formula: 'Bônus composto = +R$ ' + (mC - mS).toFixed(1).replace('.', ',') }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Capital inicial</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Juros simples</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Juros sobre juros!</span>';
    },
    render: function (t, s, g, h) {
      var i = s.taxa / 100;
      var maxVal = 100 * Math.pow(1 + i, 4);
      var yBot = 232, maxH = 180;
      var prog = h.easeInOut(t) * 4;

      g.appendChild(h.el('line', { x1: 42, y1: yBot, x2: 422, y2: yBot, stroke: '#334155', 'stroke-width': 2 }));

      for (var k = 0; k <= 4; k++) {
        var fk = h.clamp(prog - k + 1, 0, 1);
        if (fk <= 0.02) continue;
        var x = 66 + k * 74, w = 44;
        var cap = 100;
        var jSimp = 100 * i * k;
        var totC = 100 * Math.pow(1 + i, k);
        var jExtra = totC - (cap + jSimp);

        var hCap = (cap / maxVal) * maxH * fk;
        var hSimp = (jSimp / maxVal) * maxH * fk;
        var hExt = (jExtra / maxVal) * maxH * fk;

        g.appendChild(h.el('rect', { x: x, y: yBot - hCap, width: w, height: hCap, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.6 }));
        if (hSimp > 0.5) {
          g.appendChild(h.el('rect', { x: x, y: yBot - hCap - hSimp, width: w, height: hSimp, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 1.6 }));
        }
        if (hExt > 0.5) {
          g.appendChild(h.el('rect', { x: x, y: yBot - hCap - hSimp - hExt, width: w, height: hExt, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 1.8 }));
        }
        h.txt(g, x + w / 2, yBot - hCap - hSimp - hExt - 6, 'R$' + Math.round(totC), { fill: '#0f172a', size: 10.5, weight: 800, opacity: fk });
        h.txt(g, x + w / 2, yBot + 15, 't = ' + k, { fill: '#475569', size: 10.5, weight: 800 });
      }
      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'M = 100 · (1 + ' + h.fmt(i, 2) + ')⁴ = R$ ' + h.fmt(maxVal, 2) + '  (Simples seria R$ ' + Math.round(100 * (1 + 4 * i)) + ')', { fill: '#0f172a', size: 11.2, weight: 800 });
    }
  });

  /* 14. PRINCÍPIO DE CAVALIERI PARA PRISMAS (mod-176-177) */
  D.register('cavalieri-prismas', {
    kicker: 'Demonstração Animada • Princípio de Cavalieri',
    titulo: 'Por que Prisma Oblíquo e Reto Têm o Mesmo Volume (A_base · h)?',
    subtitulo: 'Cisalhe a pilha de fatias horizontais: a forma inclina, mas cada fatia mantém área A_base e a altura h não muda!',
    duracaoMs: 6000,
    controles: [
      { id: 'fat', label: 'Número de fatias', min: 6, max: 14, step: 2, value: 10, unit: ' fatias', cor: 'blue' }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Prisma reto de base A_b e altura h', texto: 'Empilhamos fatias horizontais congruentes (como um baralho de cartas).', formula: 'V = A_b · h' },
        { t: 0.34, titulo: '2. Deslizamos cada fatia lateralmente', texto: 'Cada carta desliza um pouco mais para a direita formando um prisma oblíquo.', formula: 'Área de cada corte = A_b (inalterada!)' },
        { t: 0.68, titulo: '3. Mesma altura perpendicular h e mesmas seções!', texto: 'A altura perpendicular h continua exatamente igual à do prisma reto!', formula: 'Mesma base • Mesma altura h' },
        { t: 0.90, titulo: '4. Princípio de Cavalieri comprovado!', texto: 'Dois sólidos de mesma altura e seções transversais de mesma área têm sempre o MESMO VOLUME!', formula: 'V_oblíquo = V_reto = A_b · h ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Prisma reto (referência)</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Prisma cisalhado (oblíquo)</span>';
    },
    render: function (t, s, g, h) {
      var n = s.fat, shear = h.easeInOut(t) * 62;
      var yBot = 224, hTot = 152, dh = hTot / n, w = 86;

      // Referência: prisma reto à esquerda
      for (var i = 0; i < n; i++) {
        var yy = yBot - (i + 1) * dh;
        g.appendChild(h.el('rect', { x: 56, y: yy, width: w, height: dh - 1.5, rx: 2, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.2 }));
      }
      h.txt(g, 99, 54, 'Reto', { fill: '#1d4ed8', size: 12, weight: 800 });

      // Prisma cisalhado à direita
      for (var j = 0; j < n; j++) {
        var yy2 = yBot - (j + 1) * dh;
        var dx = (j / Math.max(1, n - 1)) * shear;
        g.appendChild(h.el('rect', { x: 222 + dx, y: yy2, width: w, height: dh - 1.5, rx: 2, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 1.2 }));
      }
      h.txt(g, 265 + shear / 2, 54, shear > 10 ? 'Oblíquo (mesmo V!)' : 'Reto', { fill: '#6d28d9', size: 12, weight: 800 });

      // Cota de altura h compartilhada
      g.appendChild(h.el('line', { x1: 184, y1: yBot - hTot, x2: 184, y2: yBot, stroke: '#16a34a', 'stroke-width': 2.2 }));
      g.appendChild(h.el('line', { x1: 56, y1: yBot - hTot, x2: 374, y2: yBot - hTot, stroke: '#16a34a', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }));
      h.txt(g, 184, yBot - hTot / 2 + 4, 'h', { fill: '#15803d', size: 13, weight: 800 });

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'Cavalieri: mesma área de fatia A_b e mesma altura h ⇒ V = A_b · h', { fill: '#0f172a', size: 11.5, weight: 800 });
    }
  });

  /* 15. PROJEÇÕES ORTOGONAIS — 3 VISTAS DE SÓLIDO EM "L" (mod-179-180) */
  D.register('projecoes-vistas-3d', {
    kicker: 'Demonstração Animada • Vistas Ortogonais',
    titulo: 'Do Sólido 3D às 3 Vistas: Frontal, Superior e Lateral',
    subtitulo: 'Veja os raios ortogonais projetarem cada face da peça em "L" nos planos frontal, superior e lateral!',
    duracaoMs: 6200,
    controles: [
      {
        tipo: 'opcoes', id: 'focoV', label: 'Destacar vista', value: 'todas',
        opcoes: [
          { valor: 'todas', rotulo: 'Todas (3 vistas)' },
          { valor: 'f', rotulo: 'Frontal' },
          { valor: 's', rotulo: 'Superior' },
          { valor: 'l', rotulo: 'Lateral' }
        ]
      }
    ],
    etapas: function () {
      return [
        { t: 0, titulo: '1. Sólido 3D composto por 4 cubos em "L"', texto: 'A peça tem altura 2 na coluna esquerda e extensão 2 na base (formato de escada/L).', formula: '3 direções ortogonais de observação' },
        { t: 0.30, titulo: '2. Vista Frontal (olhando de frente)', texto: 'Vemos o perfil em "L": 2 quadrados empilhados à esquerda + 1 quadrado à direita.', formula: 'Frontal: perfil em "L" (3 quadrados)' },
        { t: 0.62, titulo: '3. Vista Superior (olhando de cima)', texto: 'De cima vemos uma barra retangular de 2 quadrados alinhados com a linha de degrau.', formula: 'Superior: 2 quadrados lado a lado' },
        { t: 0.88, titulo: '4. Vista Lateral (olhando pela direita)', texto: 'Pela lateral vemos uma torre de 2 quadrados empilhados (com a divisão do degrau).', formula: 'Lateral: 2 quadrados empilhados ✓' }
      ];
    },
    legenda: function () {
      return '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Frontal</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Superior</span>' +
             '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Lateral</span>';
    },
    render: function (t, s, g, h) {
      var pF = h.easeInOut(h.subT(t, 0.14, 0.42));
      var pS = h.easeInOut(h.subT(t, 0.44, 0.72));
      var pL = h.easeInOut(h.subT(t, 0.72, 1.0));

      // Sólido 3D em "L" (3 cubos isométricos à esquerda)
      var ox = 112, oy = 166, u = 26;
      function cube(ix, iy, iz) {
        var px = ox + (ix - iy) * u * 0.86, py = oy + (ix + iy) * u * 0.46 - iz * u * 0.92;
        var dx = u * 0.86, dy = u * 0.46, dz = u * 0.92;
        g.appendChild(h.el('polygon', { points: h.polyPts([[px, py - dz], [px + dx, py - dz + dy], [px, py - dz + 2 * dy], [px - dx, py - dz + dy]]), fill: '#bbf7d0', stroke: '#15803d', 'stroke-width': 1.3 }));
        g.appendChild(h.el('polygon', { points: h.polyPts([[px - dx, py - dz + dy], [px, py - dz + 2 * dy], [px, py + 2 * dy], [px - dx, py + dy]]), fill: '#bfdbfe', stroke: '#1d4ed8', 'stroke-width': 1.3 }));
        g.appendChild(h.el('polygon', { points: h.polyPts([[px + dx, py - dz + dy], [px, py - dz + 2 * dy], [px, py + 2 * dy], [px + dx, py + dy]]), fill: '#ddd6fe', stroke: '#6d28d9', 'stroke-width': 1.3 }));
      }
      cube(0, 0, 0); cube(1, 0, 0); cube(0, 0, 1);
      h.txt(g, 118, 224, 'Sólido 3D', { fill: '#0f172a', size: 11.5, weight: 800 });

      // Quadros das 3 vistas à direita
      var q = 28;
      // 1) Vista Frontal (em "L")
      var opF = s.focoV === 'todas' || s.focoV === 'f' ? Math.max(0.25, pF) : 0.2;
      g.appendChild(h.el('rect', { x: 214, y: 36, width: 102, height: 92, rx: 8, fill: '#eff6ff', stroke: '#2563eb', 'stroke-width': 1.6, opacity: opF }));
      h.txt(g, 265, 52, 'Frontal', { fill: '#1d4ed8', size: 11, weight: 800, opacity: opF });
      g.appendChild(h.el('rect', { x: 237, y: 62, width: q, height: q, fill: '#bfdbfe', stroke: '#1d4ed8', 'stroke-width': 1.6, opacity: opF }));
      g.appendChild(h.el('rect', { x: 237, y: 62 + q, width: q, height: q, fill: '#bfdbfe', stroke: '#1d4ed8', 'stroke-width': 1.6, opacity: opF }));
      g.appendChild(h.el('rect', { x: 237 + q, y: 62 + q, width: q, height: q, fill: '#bfdbfe', stroke: '#1d4ed8', 'stroke-width': 1.6, opacity: opF }));

      // 2) Vista Lateral (torre 1x2)
      var opL = s.focoV === 'todas' || s.focoV === 'l' ? Math.max(0.25, pL) : 0.2;
      g.appendChild(h.el('rect', { x: 328, y: 36, width: 102, height: 92, rx: 8, fill: '#f5f3ff', stroke: '#7c3aed', 'stroke-width': 1.6, opacity: opL }));
      h.txt(g, 379, 52, 'Lateral', { fill: '#6d28d9', size: 11, weight: 800, opacity: opL });
      g.appendChild(h.el('rect', { x: 365, y: 62, width: q, height: q, fill: '#ddd6fe', stroke: '#6d28d9', 'stroke-width': 1.6, opacity: opL }));
      g.appendChild(h.el('rect', { x: 365, y: 62 + q, width: q, height: q, fill: '#ddd6fe', stroke: '#6d28d9', 'stroke-width': 1.6, opacity: opL }));

      // 3) Vista Superior (barra 2x1)
      var opS = s.focoV === 'todas' || s.focoV === 's' ? Math.max(0.25, pS) : 0.2;
      g.appendChild(h.el('rect', { x: 214, y: 140, width: 216, height: 92, rx: 8, fill: '#f0fdf4', stroke: '#16a34a', 'stroke-width': 1.6, opacity: opS }));
      h.txt(g, 322, 158, 'Superior (Planta)', { fill: '#15803d', size: 11, weight: 800, opacity: opS });
      g.appendChild(h.el('rect', { x: 294, y: 174, width: q, height: q, fill: '#bbf7d0', stroke: '#15803d', 'stroke-width': 1.6, opacity: opS }));
      g.appendChild(h.el('rect', { x: 294 + q, y: 174, width: q, height: q, fill: '#bbf7d0', stroke: '#15803d', 'stroke-width': 1.6, opacity: opS }));

      g.appendChild(h.el('rect', { x: 24, y: 256, width: 412, height: 32, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      h.txt(g, 230, 276, 'As 3 vistas ortogonais (Frontal, Superior e Lateral) determinam o sólido 3D!', { fill: '#0f172a', size: 11.2, weight: 800 });
    }
  });
})();
