/* =========================================================================
   CMAT — Laboratório Interativo: Fórmula de Bhaskara e Discriminante (Mód. 75–76)
   3 Estações: 1) Parábola & Bhaskara  2) Oficina Completando Quadrados  3) Desafio
   Livro 5 • Grupo 5 • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  function byId(id) { return document.getElementById(id); }

  function elSvg(tag, attrs, texto) {
    var el = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    if (typeof texto === 'string') el.textContent = texto;
    return el;
  }

  function limpar(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function fmt(n, casas) {
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') {
      return window.CMAT.fmtBr(n, casas);
    }
    var c = typeof casas === 'number' ? casas : 2;
    return Number(n).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function fmtSinal(n, casas) {
    var v = Math.abs(n) < 1e-9 ? 0 : n;
    return (v < 0 ? '−' : '') + fmt(Math.abs(v), casas);
  }

  function mdc(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  function simplificarRadical(n) {
    n = Math.round(n);
    if (n <= 0) return { fora: 0, dentro: 0, exato: true };
    var fora = 1;
    var dentro = n;
    for (var d = 2; d * d <= dentro; d++) {
      while (dentro % (d * d) === 0) {
        fora *= d;
        dentro = dentro / (d * d);
      }
    }
    return { fora: fora, dentro: dentro, exato: dentro === 1 };
  }

  function radicalHtml(n) {
    var s = simplificarRadical(n);
    if (s.dentro === 0) return '0';
    if (s.dentro === 1) return String(s.fora);
    var prefix = s.fora === 1 ? '' : String(s.fora);
    return prefix + '<span class="rad"><span class="rad-val">' + s.dentro + '</span></span>';
  }

  function equacaoHtml(a, b, c) {
    var partes = [];
    if (a === 1) partes.push('<span class="m-var">x</span><sup>2</sup>');
    else if (a === -1) partes.push('−<span class="m-var">x</span><sup>2</sup>');
    else partes.push((a < 0 ? '−' : '') + Math.abs(a) + '<span class="m-var">x</span><sup>2</sup>');

    if (b !== 0) {
      var sb = b < 0 ? ' − ' : ' + ';
      var ab = Math.abs(b) === 1 ? '' : String(Math.abs(b));
      partes.push(sb + ab + '<span class="m-var">x</span>');
    }
    if (c !== 0) {
      partes.push((c < 0 ? ' − ' : ' + ') + Math.abs(c));
    }
    return partes.join('') + ' = 0';
  }

  function fracaoExataHtml(num, den) {
    if (den < 0) { num = -num; den = -den; }
    if (num === 0) return '0';
    var g = mdc(num, den);
    num = num / g;
    den = den / g;
    var neg = num < 0;
    num = Math.abs(num);
    if (den === 1) return (neg ? '−' : '') + num;
    return (neg ? '−' : '') + '<span class="frac"><span class="num">' + num + '</span><span class="den">' + den + '</span></span>';
  }

  function textoSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y,
      'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11.5,
      'font-weight': peso || 700,
      fill: cor || '#0f172a'
    }, txt));
  }

  function desenharPlanoCartesiano(g, cfg) {
    var x0 = cfg.x0, y0 = cfg.y0, w = cfg.w, h = cfg.h;
    var xMin = cfg.xMin, xMax = cfg.xMax, yMin = cfg.yMin, yMax = cfg.yMax;
    var stepX = cfg.stepX || 1, stepY = cfg.stepY || 2;

    function px(x) { return x0 + ((x - xMin) / (xMax - xMin)) * w; }
    function py(y) { return y0 + h - ((y - yMin) / (yMax - yMin)) * h; }

    g.appendChild(elSvg('rect', { x: x0, y: y0, width: w, height: h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

    // Malha quadriculada fina
    for (var gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      var cx = px(gx);
      g.appendChild(elSvg('line', {
        x1: cx, y1: y0, x2: cx, y2: y0 + h,
        stroke: gx === 0 ? '#64748b' : '#e2e8f0',
        'stroke-width': gx === 0 ? 1.5 : 0.9
      }));
    }
    for (var gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
      var cy = py(gy);
      g.appendChild(elSvg('line', {
        x1: x0, y1: cy, x2: x0 + w, y2: cy,
        stroke: gy === 0 ? '#64748b' : '#e2e8f0',
        'stroke-width': gy === 0 ? 1.5 : 0.9
      }));
    }

    // Eixos com setas
    var axisY = py(0);
    var axisX = px(0);
    if (axisY >= y0 && axisY <= y0 + h) {
      g.appendChild(elSvg('line', { x1: x0, y1: axisY, x2: x0 + w, y2: axisY, stroke: '#334155', 'stroke-width': 1.7 }));
      g.appendChild(elSvg('polygon', { points: (x0 + w) + ',' + axisY + ' ' + (x0 + w - 7) + ',' + (axisY - 4) + ' ' + (x0 + w - 7) + ',' + (axisY + 4), fill: '#334155' }));
      textoSvg(g, x0 + w - 8, axisY - 8, 'x', '#334155', 12, 800, 'end');
    }
    if (axisX >= x0 && axisX <= x0 + w) {
      g.appendChild(elSvg('line', { x1: axisX, y1: y0 + h, x2: axisX, y2: y0, stroke: '#334155', 'stroke-width': 1.7 }));
      g.appendChild(elSvg('polygon', { points: axisX + ',' + y0 + ' ' + (axisX - 4) + ',' + (y0 + 7) + ' ' + (axisX + 4) + ',' + (y0 + 7), fill: '#334155' }));
      textoSvg(g, axisX + 10, y0 + 12, 'y', '#334155', 12, 800, 'start');
    }

    // Ticks numéricos
    for (var tx = Math.ceil(xMin); tx <= Math.floor(xMax); tx += stepX) {
      if (tx === 0) continue;
      var ptx = px(tx);
      var tyPos = Math.min(Math.max(axisY, y0 + 10), y0 + h - 14);
      g.appendChild(elSvg('line', { x1: ptx, y1: tyPos - 3, x2: ptx, y2: tyPos + 3, stroke: '#475569', 'stroke-width': 1.2 }));
      textoSvg(g, ptx, tyPos + 13, String(tx).replace('-', '−'), '#475569', 9.5, 600);
    }
    for (var ty = Math.ceil(yMin); ty <= Math.floor(yMax); ty += stepY) {
      if (ty === 0) continue;
      var pty = py(ty);
      var txPos = Math.min(Math.max(axisX, x0 + 20), x0 + w - 10);
      g.appendChild(elSvg('line', { x1: txPos - 3, y1: pty, x2: txPos + 3, y2: pty, stroke: '#475569', 'stroke-width': 1.2 }));
      textoSvg(g, txPos - 6, pty + 3.5, String(ty).replace('-', '−'), '#475569', 9.5, 600, 'end');
    }
    if (axisX >= x0 && axisX <= x0 + w && axisY >= y0 && axisY <= y0 + h) {
      textoSvg(g, axisX - 6, axisY + 12, '0', '#475569', 9.5, 700, 'end');
    }

    return { px: px, py: py };
  }

  function iniciar() {
    var svg = byId('svg-bhaskara');
    if (!svg) return;

    var gCena = byId('bh-cena');
    var btnsEst = document.querySelectorAll('.btn-bh-estacao');
    var pM1 = byId('bh-painel-m1');
    var pM2 = byId('bh-painel-m2');
    var pM3 = byId('bh-painel-m3');
    var legBox = byId('bh-legenda');

    /* ===================================================================
       ESTAÇÃO 1: PARÁBOLA, BHASKARA E DISCRIMINANTE
       =================================================================== */
    var m1 = { a: 1, b: -5, c: 6 };
    var btnsA = document.querySelectorAll('.btn-bh-a');
    var rngB = byId('rng-bh-b');
    var rngC = byId('rng-bh-c');
    var valA = byId('val-bh-a');
    var valB = byId('val-bh-b');
    var valC = byId('val-bh-c');
    var outEq = byId('bh-m1-eq');
    var outDelta = byId('bh-m1-delta');
    var outRaizes = byId('bh-m1-raizes');
    var outVert = byId('bh-m1-vertice');
    var btnsAtalho = document.querySelectorAll('.btn-bh-atalho');

    function renderM1() {
      var a = m1.a, b = m1.b, c = m1.c;
      if (valA) valA.textContent = (a < 0 ? '−' : '') + Math.abs(a);
      if (valB) valB.textContent = (b < 0 ? '−' : '') + Math.abs(b);
      if (valC) valC.textContent = (c < 0 ? '−' : '') + Math.abs(c);

      btnsA.forEach(function (btn) {
        btn.classList.toggle('ativo', parseInt(btn.getAttribute('data-a'), 10) === a);
      });

      var delta = b * b - 4 * a * c;
      var xv = -b / (2 * a);
      var yv = -delta / (4 * a);

      if (outEq) outEq.innerHTML = equacaoHtml(a, b, c);
      if (outDelta) {
        var bStr = b < 0 ? '(' + b + ')' : String(b);
        var aStr = a < 0 ? '(' + a + ')' : String(a);
        var cStr = c < 0 ? '(' + c + ')' : String(c);
        var corD = delta > 0 ? 'var(--green)' : (delta === 0 ? 'var(--purple)' : 'var(--red)');
        var clsD = delta > 0 ? '2 raízes reais distintas' : (delta === 0 ? '1 raiz real dupla' : 'Nenhuma raiz real em ℝ');
        outDelta.innerHTML =
          '<strong>Δ = ' + bStr.replace('-', '−') + '² − 4·' + aStr.replace('-', '−') + '·' + cStr.replace('-', '−') +
          ' = <span style="color:' + corD + ';">' + fmtSinal(delta, 0) + '</span></strong> → ' + clsD;
      }

      var r1 = null, r2 = null;
      if (delta === 0) {
        r1 = -b / (2 * a);
      } else if (delta > 0) {
        var sq = Math.sqrt(delta);
        r1 = (-b - sq) / (2 * a);
        r2 = (-b + sq) / (2 * a);
      }
      if (outRaizes) {
        if (delta < 0) {
          outRaizes.innerHTML = 'Como <strong>Δ &lt; 0</strong>, a parábola não cruza o eixo <span class="m-var">x</span> ⇒ <strong>S = ∅</strong> (em ℝ).';
        } else if (delta === 0) {
          outRaizes.innerHTML =
            '<strong>Raiz dupla:</strong> <span class="m-var">x</span><sub>1</sub> = <span class="m-var">x</span><sub>2</sub> = ' +
            fracaoExataHtml(-b, 2 * a) + (Math.abs(r1 - Math.round(r1)) > 1e-6 ? ' ≈ ' + fmtSinal(r1, 2) : '');
        } else {
          var sim = simplificarRadical(delta);
          if (sim.exato) {
            var xA = (-b + sim.fora) / (2 * a);
            var xB = (-b - sim.fora) / (2 * a);
            outRaizes.innerHTML =
              '<strong>Raízes exatas:</strong> <span class="m-var">x</span><sub>1</sub> = ' + fracaoExataHtml(-b - sim.fora, 2 * a) +
              (Math.abs(xB - Math.round(xB)) > 1e-6 ? ' (' + fmtSinal(xB, 2) + ')' : '') +
              ' &nbsp;|&nbsp; <span class="m-var">x</span><sub>2</sub> = ' + fracaoExataHtml(-b + sim.fora, 2 * a) +
              (Math.abs(xA - Math.round(xA)) > 1e-6 ? ' (' + fmtSinal(xA, 2) + ')' : '');
          } else {
            outRaizes.innerHTML =
              '<strong>Forma exata:</strong> <span class="m-var">x</span> = <span class="frac"><span class="num">' +
              fmtSinal(-b, 0) + ' ± ' + radicalHtml(delta) + '</span><span class="den">' + fmtSinal(2 * a, 0) + '</span></span>' +
              '<br/><span style="font-size:0.8rem; color:var(--text-sec);">Aprox.: x₁ ≈ ' + fmtSinal(Math.min(r1, r2), 2) + ' e x₂ ≈ ' + fmtSinal(Math.max(r1, r2), 2) + '</span>';
          }
        }
      }

      if (outVert) {
        outVert.innerHTML =
          '<strong>Concavidade:</strong> voltada para ' + (a > 0 ? '<strong>cima</strong> (a &gt; 0)' : '<strong>baixo</strong> (a &lt; 0)') +
          ' &nbsp;•&nbsp; <strong>Vértice:</strong> V(' + fmtSinal(xv, 2) + '; ' + fmtSinal(yv, 2) + ')' +
          ' &nbsp;•&nbsp; <strong>Eixo y:</strong> (0; ' + fmtSinal(c, 0) + ')';
      }

      // Desenhar gráfico cartesiano
      limpar(gCena);
      var cfg = { x0: 42, y0: 28, w: 356, h: 300, xMin: -6, xMax: 6, yMin: -10, yMax: 10, stepX: 1, stepY: 2 };
      var map = desenharPlanoCartesiano(gCena, cfg);

      // Clip para a parábola não vazar da área do gráfico
      var defs = elSvg('defs');
      var clip = elSvg('clipPath', { id: 'bh-clip' });
      clip.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h }));
      defs.appendChild(clip);
      gCena.appendChild(defs);

      var gClip = elSvg('g', { 'clip-path': 'url(#bh-clip)' });
      var pts = [];
      for (var ix = 0; ix <= 180; ix++) {
        var xvSample = cfg.xMin + (ix / 180) * (cfg.xMax - cfg.xMin);
        var yvSample = a * xvSample * xvSample + b * xvSample + c;
        pts.push(map.px(xvSample).toFixed(1) + ',' + map.py(yvSample).toFixed(1));
      }
      gClip.appendChild(elSvg('polyline', {
        points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.6, 'stroke-linecap': 'round'
      }));

      // Eixo de simetria
      if (xv >= cfg.xMin && xv <= cfg.xMax) {
        gClip.appendChild(elSvg('line', {
          x1: map.px(xv), y1: cfg.y0, x2: map.px(xv), y2: cfg.y0 + cfg.h,
          stroke: '#94a3b8', 'stroke-width': 1.1, 'stroke-dasharray': '4 4'
        }));
      }

      // Intercepto em y (0, c)
      if (c >= cfg.yMin && c <= cfg.yMax) {
        gClip.appendChild(elSvg('circle', { cx: map.px(0), cy: map.py(c), r: 4.5, fill: '#0284c7', stroke: '#ffffff', 'stroke-width': 1.5 }));
      }

      // Vértice
      if (xv >= cfg.xMin && xv <= cfg.xMax && yv >= cfg.yMin && yv <= cfg.yMax) {
        gClip.appendChild(elSvg('circle', { cx: map.px(xv), cy: map.py(yv), r: 5.5, fill: '#7c3aed', stroke: '#ffffff', 'stroke-width': 1.6 }));
        var labelY = a > 0 ? map.py(yv) + 15 : map.py(yv) - 10;
        textoSvg(gClip, map.px(xv), Math.min(Math.max(labelY, cfg.y0 + 14), cfg.y0 + cfg.h - 6), 'V', '#6d28d9', 11, 800);
      }

      // Raízes no eixo x
      if (delta >= 0) {
        var listaR = delta === 0 ? [r1] : [Math.min(r1, r2), Math.max(r1, r2)];
        var proximas = listaR.length === 2 && Math.abs(listaR[1] - listaR[0]) < 1.8;
        listaR.forEach(function (rv, i) {
          if (rv >= cfg.xMin && rv <= cfg.xMax) {
            var rx = map.px(rv), ry = map.py(0);
            gClip.appendChild(elSvg('circle', { cx: rx, cy: ry, r: 6, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 1.8 }));
            var tag = delta === 0 ? 'x₁=x₂' : ('x' + (i === 0 ? '₁' : '₂'));
            var lblX = Math.max(cfg.x0 + 36, Math.min(cfg.x0 + cfg.w - 36, rx));
            var lblY = (proximas && i === 1) ? (ry + 22) : (ry - 11);
            textoSvg(gClip, lblX, lblY, tag + ' (' + fmtSinal(rv, 2) + ')', '#15803d', 10.2, 800);
          }
        });
      }
      gCena.appendChild(gClip);

      // Selo Δ no topo do gráfico
      var badgeCor = delta > 0 ? '#dcfce7' : (delta === 0 ? '#ede9fe' : '#fee2e2');
      var badgeTxt = delta > 0 ? '#166534' : (delta === 0 ? '#5b21b6' : '#991b1b');
      gCena.appendChild(elSvg('rect', { x: 256, y: 34, width: 134, height: 24, rx: 6, fill: badgeCor, stroke: badgeTxt, 'stroke-width': 0.9 }));
      textoSvg(gCena, 323, 50, 'Δ = ' + fmtSinal(delta, 0) + (delta > 0 ? ' (>0)' : (delta === 0 ? ' (=0)' : ' (<0)')), badgeTxt, 11, 800);
    }

    /* ===================================================================
       ESTAÇÃO 2: OFICINA COMPLETANDO QUADRADOS (x² + bx = k)
       =================================================================== */
    var m2 = { b: 6, k: 7, etapa: 0 };
    var btnsM2B = document.querySelectorAll('.btn-bh-m2-b');
    var rngM2K = byId('rng-bh-m2-k');
    var rngM2Etapa = byId('rng-bh-m2-etapa');
    var valM2K = byId('val-bh-m2-k');
    var valM2Etapa = byId('val-bh-m2-etapa');
    var outM2Linha = byId('bh-m2-linha');
    var outM2Nota = byId('bh-m2-nota');

    var nomesEtapaM2 = [
      '0. Equação original x² + bx = k',
      '1. Dividir o retângulo bx em duas metades (b/2)·x',
      '2. Completar o canto com o quadrado (b/2)²',
      '3. Fatorar como quadrado perfeito (x + b/2)² = N',
      '4. Extrair a raiz ±√N e isolar x'
    ];

    function renderM2() {
      var b = m2.b, metade = b / 2, quad = metade * metade, k = m2.k, N = k + quad, et = m2.etapa;
      if (valM2K) valM2K.textContent = fmtSinal(k, 0);
      if (valM2Etapa) valM2Etapa.textContent = nomesEtapaM2[et];
      btnsM2B.forEach(function (btn) {
        btn.classList.toggle('ativo', parseInt(btn.getAttribute('data-b'), 10) === b);
      });

      if (outM2Linha) {
        var linhas = [
          '<span class="m-var">x</span><sup>2</sup> + ' + b + '<span class="m-var">x</span> = ' + fmtSinal(k, 0),
          '<span class="m-var">x</span><sup>2</sup> + ' + metade + '<span class="m-var">x</span> + ' + metade + '<span class="m-var">x</span> = ' + fmtSinal(k, 0),
          '<span class="m-var">x</span><sup>2</sup> + ' + b + '<span class="m-var">x</span> + <strong style="color:var(--green);">' + quad + '</strong> = ' + fmtSinal(k, 0) + ' + <strong style="color:var(--green);">' + quad + '</strong> = <strong>' + fmtSinal(N, 0) + '</strong>',
          '(<span class="m-var">x</span> + ' + metade + ')<sup>2</sup> = <strong>' + fmtSinal(N, 0) + '</strong>',
          N < 0
            ? '(<span class="m-var">x</span> + ' + metade + ')<sup>2</sup> = ' + fmtSinal(N, 0) + ' &lt; 0 ⇒ <strong style="color:var(--red);">Sem raízes reais (S = ∅)</strong>'
            : (N === 0
              ? '(<span class="m-var">x</span> + ' + metade + ')<sup>2</sup> = 0 ⇒ <strong style="color:var(--green);">x = −' + metade + ' (raiz dupla)</strong>'
              : '<span class="m-var">x</span> + ' + metade + ' = ±' + radicalHtml(N) + ' ⇒ <strong style="color:var(--green);">x = −' + metade + ' ± ' + radicalHtml(N) + '</strong>')
        ];
        outM2Linha.innerHTML = linhas[et];
      }

      if (outM2Nota) {
        var notas = [
          'Imagine um quadrado de lado <strong>x</strong> (área x²) somado a um retângulo de área <strong>' + b + 'x</strong>, totalizando área ' + fmtSinal(k, 0) + '.',
          'Cortamos o retângulo <strong>' + b + 'x</strong> ao meio e encaixamos uma tira de largura <strong>' + metade + '</strong> à direita e outra abaixo do quadrado x².',
          'Falta exatamente um quadradinho de lado <strong>' + metade + '</strong> (área <strong>' + metade + '² = ' + quad + '</strong>) no canto inferior direito! Somamos <strong>+' + quad + '</strong> nos dois membros.',
          'Agora os 4 pedaços formam um quadrado perfeito de lado <strong>(x + ' + metade + ')</strong>, cuja área vale <strong>' + fmtSinal(N, 0) + '</strong>.',
          N < 0 ? 'Como nenhum número real ao quadrado dá negativo, não há solução real.' : 'Basta tirar ±√' + fmtSinal(N, 0) + ' e subtrair ' + metade + ' — exatamente o mesmo mecanismo que origina a Fórmula de Bhaskara!'
        ];
        outM2Nota.innerHTML = notas[et];
      }

      // Desenho geométrico
      limpar(gCena);
      var ox = 85, oy = 62, sx = 150, sb = Math.min(82, 22 + metade * 14);
      textoSvg(gCena, 210, 42, 'Modelo Geométrico de Completar o Quadrado', '#1e293b', 13, 800);

      // Quadrado x²
      gCena.appendChild(elSvg('rect', { x: ox, y: oy, width: sx, height: sx, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
      textoSvg(gCena, ox + sx / 2, oy + sx / 2 + 5, 'x²', '#1d4ed8', 18, 800);
      textoSvg(gCena, ox + sx / 2, oy - 8, 'x', '#1d4ed8', 12.5, 800);
      textoSvg(gCena, ox - 10, oy + sx / 2 + 4, 'x', '#1d4ed8', 12.5, 800, 'end');

      if (et === 0) {
        // Retângulo inteiro bx separado ao lado
        var rw = Math.min(115, sb * 1.6);
        gCena.appendChild(elSvg('rect', { x: ox + sx + 22, y: oy, width: rw, height: sx, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2 }));
        textoSvg(gCena, ox + sx + 22 + rw / 2, oy + sx / 2 + 5, b + 'x', '#6d28d9', 16, 800);
        textoSvg(gCena, ox + sx + 22 + rw / 2, oy - 8, String(b), '#6d28d9', 12.5, 800);
      } else {
        // Dois retângulos (b/2)x encaixados
        gCena.appendChild(elSvg('rect', { x: ox + sx, y: oy, width: sb, height: sx, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2 }));
        textoSvg(gCena, ox + sx + sb / 2, oy + sx / 2 + 5, metade + 'x', '#6d28d9', 14, 800);
        textoSvg(gCena, ox + sx + sb / 2, oy - 8, String(metade), '#6d28d9', 12.5, 800);

        gCena.appendChild(elSvg('rect', { x: ox, y: oy + sx, width: sx, height: sb, fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 2 }));
        textoSvg(gCena, ox + sx / 2, oy + sx + sb / 2 + 5, metade + 'x', '#6d28d9', 14, 800);
        textoSvg(gCena, ox - 10, oy + sx + sb / 2 + 4, String(metade), '#6d28d9', 12.5, 800, 'end');

        if (et === 1) {
          gCena.appendChild(elSvg('rect', { x: ox + sx, y: oy + sx, width: sb, height: sb, fill: '#fef2f2', stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }));
          textoSvg(gCena, ox + sx + sb / 2, oy + sx + sb / 2 + 4, '?', '#dc2626', 16, 800);
        } else {
          gCena.appendChild(elSvg('rect', { x: ox + sx, y: oy + sx, width: sb, height: sb, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2.2 }));
          textoSvg(gCena, ox + sx + sb / 2, oy + sx + sb / 2 + 5, '+' + quad, '#15803d', 14, 800);
        }

        if (et >= 3) {
          gCena.appendChild(elSvg('rect', { x: ox - 3, y: oy - 3, width: sx + sb + 6, height: sx + sb + 6, fill: 'none', stroke: '#0f172a', 'stroke-width': 2.2, rx: 4 }));
          textoSvg(gCena, ox + (sx + sb) / 2, oy + sx + sb + 24, 'Área total = (x + ' + metade + ')² = ' + fmtSinal(N, 0), '#0f172a', 13, 800);
        }
      }
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO CAÇADOR DE Δ E RAÍZES
       =================================================================== */
    var desafios = [
      { eq: 'x² − 6x + 9 = 0', perg: 'Qual é o valor de Δ e quantas raízes reais existem?', opcoes: ['Δ = 0 (1 raiz dupla)', 'Δ = 36 (2 raízes)', 'Δ = −12 (nenhuma raiz)', 'Δ = 18 (2 raízes)'], certa: 0, dica: 'Δ = (−6)² − 4·1·9 = 36 − 36.', exp: 'Δ = 0 indica um trinômio quadrado perfeito (x − 3)² = 0, com uma única raiz dupla x = 3.' },
      { eq: '2x² − 5x − 3 = 0', perg: 'Quais são as duas raízes reais dessa equação?', opcoes: ['x = −1/2 e x = 3', 'x = 1/2 e x = −3', 'x = −1 e x = 6', 'x = 3/2 e x = −1'], certa: 0, dica: 'Δ = (−5)² − 4·2·(−3) = 25 + 24 = 49. Lembre que −b = +5 e o denominador é 2a = 4.', exp: 'x = (5 ± 7)/4 ⇒ x₁ = −2/4 = −1/2 e x₂ = 12/4 = 3.' },
      { eq: 'x² − 4x + 5 = 0', perg: 'Qual é o conjunto solução S em ℝ?', opcoes: ['S = ∅ (Δ = −4 < 0)', 'S = {1, 4}', 'S = {−1, 5}', 'S = {2}'], certa: 0, dica: 'Calcule Δ = (−4)² − 4·1·5 antes de tentar extrair a raiz.', exp: 'Δ = 16 − 20 = −4 < 0. Como não existe √(−4) nos reais, S = ∅.' },
      { eq: 'x² + kx + 16 = 0', perg: 'Para qual valor positivo de k a equação tem raiz dupla?', opcoes: ['k = 8', 'k = 4', 'k = 16', 'k = 32'], certa: 0, dica: 'Raiz dupla exige Δ = 0 ⇒ k² − 4·1·16 = 0.', exp: 'k² = 64 ⇒ como k > 0, temos k = 8.' },
      { eq: '−x² + 2x + 8 = 0', perg: 'Quais são as raízes da equação?', opcoes: ['−2 e 4', '2 e −4', '−1 e 8', '1 e −8'], certa: 0, dica: 'Cuidado com a = −1 no denominador 2a = −2! Você também pode multiplicar tudo por −1 primeiro.', exp: 'x² − 2x − 8 = 0 ⇒ Δ = 4 + 32 = 36 ⇒ x = (2 ± 6)/2 ⇒ x = −2 ou x = 4.' },
      { eq: '3x² − 12 = 0', perg: 'Quais são as raízes dessa equação incompleta?', opcoes: ['−2 e +2', 'apenas +2', '−4 e +4', '0 e +4'], certa: 0, dica: 'Isole x²: 3x² = 12 ⇒ x² = 4. Não esqueça o sinal ±!', exp: 'x = ±√4 = ±2 ⇒ S = {−2, 2}.' },
      { eq: 'x² − 6x + 7 = 0', perg: 'Qual é a forma exata simplificada das raízes?', opcoes: ['3 ± √2', '6 ± √8', '3 ± 2√2', '−3 ± √2'], certa: 0, dica: 'Δ = 36 − 28 = 8, e √8 = 2√2. Depois divida tudo por 2a = 2.', exp: 'x = (6 ± 2√2)/2 = 3 ± √2.' },
      { eq: 'x² − 5x = 0', perg: 'Quais são as raízes (sem usar Bhaskara)?', opcoes: ['0 e 5', 'apenas 5', '−5 e 5', '0 e −5'], certa: 0, dica: 'Quando c = 0, coloque x em evidência: x(x − 5) = 0.', exp: 'Produto nulo: x = 0 ou x − 5 = 0 ⇒ S = {0, 5}.' }
    ];

    var dIdx = 0, dAcertos = 0, dResp = false;
    var elDEq = byId('bh-d-eq');
    var elDPerg = byId('bh-d-perg');
    var elDOps = byId('bh-d-opcoes');
    var elDFeed = byId('bh-d-feed');
    var elDPlacar = byId('bh-d-placar');
    var btnDDica = byId('btn-bh-dica');
    var btnDProx = byId('btn-bh-prox');

    function carregarDesafio() {
      var d = desafios[dIdx];
      dResp = false;
      if (elDEq) elDEq.textContent = d.eq;
      if (elDPerg) elDPerg.textContent = 'Desafio ' + (dIdx + 1) + '/' + desafios.length + ': ' + d.perg;
      if (elDFeed) { elDFeed.style.display = 'none'; elDFeed.innerHTML = ''; }
      if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAcertos + ' / ' + desafios.length;

      // Embaralhar mantendo índice correto
      var itens = d.opcoes.map(function (txt, i) { return { txt: txt, ok: i === d.certa }; });
      for (var i = itens.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = itens[i]; itens[i] = itens[j]; itens[j] = tmp;
      }

      if (elDOps) {
        elDOps.innerHTML = '';
        itens.forEach(function (item) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn btn-outline btn-sm';
          b.style.justifyContent = 'flex-start';
          b.style.textAlign = 'left';
          b.textContent = item.txt;
          b.addEventListener('click', function () {
            if (dResp) return;
            dResp = true;
            if (item.ok) {
              dAcertos++;
              b.style.background = '#dcfce7'; b.style.borderColor = '#16a34a'; b.style.color = '#14532d';
              if (elDFeed) {
                elDFeed.className = 'passo conclusao visivel';
                elDFeed.style.display = 'block';
                elDFeed.innerHTML = '<strong>Correto!</strong> ' + d.exp;
              }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) {
                elDFeed.className = 'alerta-conceitual';
                elDFeed.style.display = 'block';
                elDFeed.innerHTML = '<strong>Quase!</strong> ' + d.exp;
              }
            }
            if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAcertos + ' / ' + desafios.length;
            desenharCenaDesafio(d, dResp);
          });
          elDOps.appendChild(b);
        });
      }
      desenharCenaDesafio(d, false);
    }

    function desenharCenaDesafio(d, resolvido) {
      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 26, y: 28, width: 368, height: 300, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 62, 'ARENA DE DESAFIOS • BHASKARA E Δ', '#1d4ed8', 12, 800);
      gCena.appendChild(elSvg('rect', { x: 48, y: 84, width: 324, height: 74, rx: 10, fill: '#ffffff', stroke: '#93c5fd', 'stroke-width': 1.6 }));
      textoSvg(gCena, 210, 129, d.eq, '#0f172a', 22, 800);
      textoSvg(gCena, 210, 194, 'Fórmula: x = (−b ± √Δ) / (2a)   |   Δ = b² − 4ac', '#475569', 12, 700);
      var pct = Math.round((dAcertos / desafios.length) * 100);
      gCena.appendChild(elSvg('rect', { x: 65, y: 232, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAcertos > 0) {
        gCena.appendChild(elSvg('rect', { x: 65, y: 232, width: Math.max(14, (290 * dAcertos) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      }
      textoSvg(gCena, 210, 268, 'Progresso: ' + dAcertos + ' de ' + desafios.length + ' (' + pct + '%)', '#334155', 11.5, 700);
      textoSvg(gCena, 210, 298, resolvido ? 'Confira a explicação e avance para o próximo!' : 'Resolva no caderno e escolha a alternativa à esquerda.', '#64748b', 11, 600);
    }

    function trocarEstacao(est) {
      btnsEst.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-estacao') === est); });
      if (pM1) pM1.style.display = est === 'm1' ? 'block' : 'none';
      if (pM2) pM2.style.display = est === 'm2' ? 'block' : 'none';
      if (pM3) pM3.style.display = est === 'm3' ? 'block' : 'none';
      if (legBox) legBox.style.display = est === 'm1' ? 'flex' : 'none';
      if (est === 'm1') renderM1();
      else if (est === 'm2') renderM2();
      else carregarDesafio();
    }

    btnsEst.forEach(function (b) {
      b.addEventListener('click', function () { trocarEstacao(b.getAttribute('data-estacao')); });
    });

    btnsA.forEach(function (b) {
      b.addEventListener('click', function () { m1.a = parseInt(b.getAttribute('data-a'), 10); renderM1(); });
    });
    if (rngB) rngB.addEventListener('input', function () { m1.b = parseInt(rngB.value, 10); renderM1(); });
    if (rngC) rngC.addEventListener('input', function () { m1.c = parseInt(rngC.value, 10); renderM1(); });
    btnsAtalho.forEach(function (b) {
      b.addEventListener('click', function () {
        m1.a = parseInt(b.getAttribute('data-a'), 10);
        m1.b = parseInt(b.getAttribute('data-b'), 10);
        m1.c = parseInt(b.getAttribute('data-c'), 10);
        if (rngB) rngB.value = String(m1.b);
        if (rngC) rngC.value = String(m1.c);
        renderM1();
      });
    });

    btnsM2B.forEach(function (b) {
      b.addEventListener('click', function () { m2.b = parseInt(b.getAttribute('data-b'), 10); renderM2(); });
    });
    if (rngM2K) rngM2K.addEventListener('input', function () { m2.k = parseInt(rngM2K.value, 10); renderM2(); });
    if (rngM2Etapa) rngM2Etapa.addEventListener('input', function () { m2.etapa = parseInt(rngM2Etapa.value, 10); renderM2(); });

    if (btnDDica) btnDDica.addEventListener('click', function () {
      if (elDFeed) {
        elDFeed.className = 'exemplo-box';
        elDFeed.style.display = 'block';
        elDFeed.innerHTML = '<strong>Dica:</strong> ' + desafios[dIdx].dica;
      }
    });
    if (btnDProx) btnDProx.addEventListener('click', function () {
      dIdx = (dIdx + 1) % desafios.length;
      if (dIdx === 0) dAcertos = 0;
      carregarDesafio();
    });

    trocarEstacao('m1');
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
