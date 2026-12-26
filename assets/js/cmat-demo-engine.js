/* =========================================================================
   CMAT — Motor Reutilizável de Demonstrações Visuais & Animações Passo a Passo
   Suporta 2 modos automáticos:
     1) Embutido em Laboratório 7º/8º (#painel-lab-demo[data-cmat-demo="..."])
     2) Card Independente ([data-cmat-demo="..."]) para 9º ano e Teoria
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var REGISTRO = {};
  var INSTANCIAS = [];
  var CONTADOR_UID = 0;

  function el(tag, attrs, texto) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (typeof texto === 'string' || typeof texto === 'number') {
      node.textContent = String(texto);
    }
    return node;
  }

  function limpar(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function txt(parent, x, y, text, opts) {
    opts = opts || {};
    var node = el('text', {
      x: x,
      y: y,
      'text-anchor': opts.anchor || opts.anc || 'middle',
      'font-family': opts.font || "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': opts.size || opts.tam || 11,
      'font-weight': opts.weight || opts.peso || 700,
      fill: opts.fill || opts.cor || '#0f172a',
      opacity: opts.opacity
    }, text);
    if (opts.rotate) node.setAttribute('transform', opts.rotate);
    parent.appendChild(node);
    return node;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function easeInOut(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function subT(t, t0, t1) {
    if (t1 <= t0) return t >= t1 ? 1 : 0;
    return clamp((t - t0) / (t1 - t0), 0, 1);
  }

  function fmt(n, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') {
      return window.CMAT.fmtBr(n, c);
    }
    var num = Number(n);
    if (!isFinite(num)) return String(n);
    return num.toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function polyPts(arr) {
    return arr.map(function (p) {
      return Number(p[0]).toFixed(1) + ',' + Number(p[1]).toFixed(1);
    }).join(' ');
  }

  function arcPath(cx, cy, r, a0Deg, a1Deg, ccw) {
    var rad0 = a0Deg * Math.PI / 180;
    var rad1 = a1Deg * Math.PI / 180;
    var x0 = cx + r * Math.cos(rad0);
    var y0 = cy - r * Math.sin(rad0);
    var x1 = cx + r * Math.cos(rad1);
    var y1 = cy - r * Math.sin(rad1);
    var diff = Math.abs(a1Deg - a0Deg);
    var largeArc = diff > 180 ? 1 : 0;
    var sweep = ccw === false ? 1 : 0;
    return 'M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
           ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 ' + largeArc + ' ' + sweep +
           ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1);
  }

  function wedgePath(cx, cy, r, a0Deg, a1Deg) {
    var rad0 = a0Deg * Math.PI / 180;
    var rad1 = a1Deg * Math.PI / 180;
    var x0 = cx + r * Math.cos(rad0);
    var y0 = cy - r * Math.sin(rad0);
    var x1 = cx + r * Math.cos(rad1);
    var y1 = cy - r * Math.sin(rad1);
    var diff = a1Deg - a0Deg;
    while (diff < 0) diff += 360;
    while (diff >= 360) diff -= 360;
    var largeArc = diff > 180 ? 1 : 0;
    return 'M ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
           ' L ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
           ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 ' + largeArc + ' 0 ' +
           x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z';
  }

  /* =========================================================================
     FERRAMENTAS VIRTUAIS DE CONSTRUÇÃO GEOMÉTRICA (100% SVG offline)
     Compasso articulado, régua (graduada ou lisa), lápis, esquadro e transferidor
     ========================================================================= */
  function arcTip(cx, cy, r, aDeg) {
    var rad = aDeg * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  }

  function lerpPt(p0, p1, t) {
    return [lerp(p0[0], p1[0], t), lerp(p0[1], p1[1], t)];
  }

  function envelope(p, fadeIn, fadeOut) {
    var fi = typeof fadeIn === 'number' ? fadeIn : 0.12;
    var fo = typeof fadeOut === 'number' ? fadeOut : 0.12;
    var op = 1;
    if (fi > 0 && p < fi) op = Math.min(op, p / fi);
    if (fo > 0 && p > 1 - fo) op = Math.min(op, (1 - p) / fo);
    return clamp(op, 0, 1);
  }

  function interpCompasso(a, b, u) {
    var e = easeInOut(clamp(u, 0, 1));
    var n = lerpPt(a.needle, b.needle, e);
    var r = lerp(a.r, b.r, e);
    // Interpola pelo menor arco angular entre a.ang e b.ang
    var da = b.ang - a.ang;
    while (da > 180) da -= 360;
    while (da < -180) da += 360;
    var ang = a.ang + da * e;
    var tip = arcTip(n[0], n[1], r, ang);
    return {
      needle: n,
      tip: tip,
      r: r,
      ang: ang,
      lift: Math.sin(Math.PI * clamp(u, 0, 1))
    };
  }

  function drawCompasso(g, nx, ny, px, py, opts) {
    opts = opts || {};
    var op = opts.opacity === undefined ? 1 : clamp(opts.opacity, 0, 1);
    if (op <= 0.01) return;

    var lift = clamp(opts.lift || 0, 0, 1);
    var dxL = lift * 5, dyL = -lift * 12;
    nx += dxL; ny += dyL;
    px += dxL; py += dyL;

    var cor = opts.cor || '#2563eb';
    var vx = px - nx, vy = py - ny;
    var dist = Math.hypot(vx, vy);
    if (dist < 4) dist = 4;
    var ux = vx / dist, uy = vy / dist;
    var mx = (nx + px) / 2, my = (ny + py) / 2;

    // Normal apontando preferencialmente para cima no SVG (y menor)
    var perpX = -uy, perpY = ux;
    if (perpY > 0) { perpX = -perpX; perpY = -perpY; }
    if (opts.flip === -1) { perpX = -perpX; perpY = -perpY; }

    // Altura realista da articulação (perna de comprimento confortável ~96px)
    var legLen = Math.max(opts.legLen || 96, dist * 0.56 + 22);
    var hHinge = Math.sqrt(Math.max(260, legLen * legLen - (dist / 2) * (dist / 2)));
    hHinge = Math.min(hHinge, 108);
    var hx = mx + perpX * hHinge;
    var hy = my + perpY * hHinge;

    var grp = el('g', { 'class': 'cmat-tool-compasso', opacity: op * (1 - lift * 0.25) });

    // Sombra suave quando levantado ou marca de apoio quando plantado
    if (lift > 0.05) {
      grp.appendChild(el('ellipse', {
        cx: nx - dxL, cy: ny - dyL + 1, rx: 3.5 + lift * 2, ry: 1.8 + lift,
        fill: 'rgba(15,23,42,0.18)'
      }));
    } else if (opts.planted !== false) {
      grp.appendChild(el('circle', {
        cx: nx, cy: ny, r: 6.5,
        fill: 'rgba(15,23,42,0.08)', stroke: '#475569', 'stroke-width': 1
      }));
    }

    // Direções unitárias de cada perna (da articulação até a ponta)
    function unitTo(tx, ty) {
      var ddx = tx - hx, ddy = ty - hy;
      var dd = Math.hypot(ddx, ddy) || 1;
      return [ddx / dd, ddy / dd, dd];
    }
    var u1 = unitTo(nx, ny);
    var u2 = unitTo(px, py);

    // Perna 1 (ponta seca metálica)
    var nBaseX = nx - u1[0] * 17, nBaseY = ny - u1[1] * 17;
    var nW = 3.6;
    var nPx = -u1[1] * nW, nPy = u1[0] * nW;
    // Corpo escovado da perna
    grp.appendChild(el('polygon', {
      points: polyPts([
        [hx - nPx * 1.35, hy - nPy * 1.35],
        [hx + nPx * 1.35, hy + nPy * 1.35],
        [nBaseX + nPx * 0.65, nBaseY + nPy * 0.65],
        [nBaseX - nPx * 0.65, nBaseY - nPy * 0.65]
      ]),
      fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 1.1, 'stroke-linejoin': 'round'
    }));
    // Brilho metálico
    grp.appendChild(el('line', {
      x1: hx + nPx * 0.3, y1: hy + nPy * 0.3, x2: nBaseX + nPx * 0.2, y2: nBaseY + nPy * 0.2,
      stroke: '#f8fafc', 'stroke-width': 1.2
    }));
    // Agulha de aço
    grp.appendChild(el('line', {
      x1: nBaseX, y1: nBaseY, x2: nx, y2: ny,
      stroke: '#1e293b', 'stroke-width': 1.8, 'stroke-linecap': 'round'
    }));
    grp.appendChild(el('circle', { cx: nx, cy: ny, r: 1.6, fill: '#0f172a' }));

    // Perna 2 (porta-grafite)
    var pSleeveStartX = px - u2[0] * 26, pSleeveStartY = py - u2[1] * 26;
    var pLeadBaseX = px - u2[0] * 8, pLeadBaseY = py - u2[1] * 8;
    var pPx = -u2[1] * nW, pPy = u2[0] * nW;
    grp.appendChild(el('polygon', {
      points: polyPts([
        [hx - pPx * 1.35, hy - pPy * 1.35],
        [hx + pPx * 1.35, hy + pPy * 1.35],
        [pSleeveStartX + pPx * 0.72, pSleeveStartY + pPy * 0.72],
        [pSleeveStartX - pPx * 0.72, pSleeveStartY - pPy * 0.72]
      ]),
      fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 1.1, 'stroke-linejoin': 'round'
    }));
    // Manga colorida do lápis/grafite
    grp.appendChild(el('polygon', {
      points: polyPts([
        [pSleeveStartX - pPx * 0.9, pSleeveStartY - pPy * 0.9],
        [pSleeveStartX + pPx * 0.9, pSleeveStartY + pPy * 0.9],
        [pLeadBaseX + pPx * 0.55, pLeadBaseY + pPy * 0.55],
        [pLeadBaseX - pPx * 0.55, pLeadBaseY - pPy * 0.55]
      ]),
      fill: cor, stroke: '#1e293b', 'stroke-width': 0.9, 'stroke-linejoin': 'round'
    }));
    // Ponta cônica apontada
    grp.appendChild(el('polygon', {
      points: polyPts([
        [pLeadBaseX - pPx * 0.52, pLeadBaseY - pPy * 0.52],
        [pLeadBaseX + pPx * 0.52, pLeadBaseY + pPy * 0.52],
        [px, py]
      ]),
      fill: '#fde68a', stroke: '#334155', 'stroke-width': 0.75
    }));
    grp.appendChild(el('circle', { cx: px, cy: py, r: 1.9, fill: cor }));

    // Barra estabilizadora / rosca central discreta
    var br1 = [lerp(hx, nx, 0.36), lerp(hy, ny, 0.36)];
    var br2 = [lerp(hx, px, 0.36), lerp(hy, py, 0.36)];
    grp.appendChild(el('line', { x1: br1[0], y1: br1[1], x2: br2[0], y2: br2[1], stroke: '#64748b', 'stroke-width': 1.9 }));
    var brMid = [(br1[0] + br2[0]) / 2, (br1[1] + br2[1]) / 2];
    grp.appendChild(el('rect', {
      x: brMid[0] - 4.5, y: brMid[1] - 3, width: 9, height: 6, rx: 1.5,
      fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 0.8,
      transform: 'rotate(' + (Math.atan2(br2[1] - br1[1], br2[0] - br1[0]) * 180 / Math.PI).toFixed(1) + ' ' + brMid[0].toFixed(1) + ' ' + brMid[1].toFixed(1) + ')'
    }));

    // Cabo superior recartilhado
    var handleTipX = hx + perpX * 22, handleTipY = hy + perpY * 22;
    grp.appendChild(el('line', {
      x1: hx, y1: hy, x2: handleTipX, y2: handleTipY,
      stroke: '#334155', 'stroke-width': 7.5, 'stroke-linecap': 'round'
    }));
    grp.appendChild(el('line', {
      x1: hx, y1: hy, x2: handleTipX, y2: handleTipY,
      stroke: '#94a3b8', 'stroke-width': 4.4, 'stroke-linecap': 'round'
    }));
    grp.appendChild(el('line', {
      x1: hx + perpX * 6, y1: hy + perpY * 6, x2: hx + perpX * 19, y2: hy + perpY * 19,
      stroke: '#f1f5f9', 'stroke-width': 1.5, 'stroke-dasharray': '1.8 2.2'
    }));

    // Articulação circular metálica com parafuso dourado
    grp.appendChild(el('circle', { cx: hx, cy: hy, r: 7.5, fill: '#94a3b8', stroke: '#1e293b', 'stroke-width': 1.3 }));
    grp.appendChild(el('circle', { cx: hx, cy: hy, r: 4.2, fill: '#f59e0b', stroke: '#78350f', 'stroke-width': 0.9 }));
    grp.appendChild(el('circle', { cx: hx, cy: hy, r: 1.5, fill: '#475569' }));

    g.appendChild(grp);
  }

  function drawRegua(g, x1, y1, x2, y2, opts) {
    opts = opts || {};
    var op = opts.opacity === undefined ? 1 : clamp(opts.opacity, 0, 1);
    if (op <= 0.01) return;

    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.hypot(dx, dy);
    if (len < 6) return;
    var ux = dx / len, uy = dy / len;
    var side = opts.side === -1 ? -1 : 1;
    var nx = -uy * side, ny = ux * side;
    var margin = opts.margin !== undefined ? opts.margin : 20;
    var thickness = opts.width || 24;

    var ax = x1 - ux * margin, ay = y1 - uy * margin;
    var bx = x2 + ux * margin, by = y2 + uy * margin;
    // Pequeno afastamento para a borda encostar exatamente no traço sem cobri-lo
    var ox = nx * 1.2, oy = ny * 1.2;
    ax += ox; ay += oy; bx += ox; by += oy;

    var grp = el('g', { 'class': 'cmat-tool-regua', opacity: op });
    var pts = [
      [ax, ay],
      [bx, by],
      [bx + nx * thickness, by + ny * thickness],
      [ax + nx * thickness, ay + ny * thickness]
    ];
    grp.appendChild(el('polygon', {
      points: polyPts(pts),
      fill: 'rgba(224,242,254,0.72)',
      stroke: '#0369a1',
      'stroke-width': 1.2,
      'stroke-linejoin': 'round'
    }));
    // Chanfro superior branco (efeito acrílico)
    grp.appendChild(el('line', {
      x1: ax + nx * 2.5, y1: ay + ny * 2.5,
      x2: bx + nx * 2.5, y2: by + ny * 2.5,
      stroke: 'rgba(255,255,255,0.85)', 'stroke-width': 2
    }));

    // Marcações de escala (opcional)
    var totalLen = len + 2 * margin;
    if (opts.graduada !== false) {
      var step = opts.tickStep || 6;
      var nTicks = Math.floor(totalLen / step);
      for (var i = 0; i <= nTicks; i++) {
        var d = i * step;
        var major = (i % 5 === 0);
        var tLen = major ? 7.5 : (i % 2 === 0 ? 4.8 : 3.2);
        var tx = ax + ux * d, ty = ay + uy * d;
        grp.appendChild(el('line', {
          x1: tx, y1: ty, x2: tx + nx * tLen, y2: ty + ny * tLen,
          stroke: '#0c4a6e', 'stroke-width': major ? 1.05 : 0.7, opacity: major ? 0.85 : 0.55
        }));
      }
    }

    if (opts.label) {
      var mx = (ax + bx) / 2 + nx * (thickness * 0.62);
      var my = (ay + by) / 2 + ny * (thickness * 0.62);
      var angDeg = Math.atan2(uy, ux) * 180 / Math.PI;
      if (angDeg > 90) angDeg -= 180;
      if (angDeg < -90) angDeg += 180;
      txt(grp, mx, my + 3, opts.label, {
        fill: '#0c4a6e', size: 8.6, weight: 800, opacity: 0.82,
        rotate: 'rotate(' + angDeg.toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1) + ')'
      });
    }

    g.appendChild(grp);
  }

  function drawLapis(g, tipX, tipY, opts) {
    opts = opts || {};
    var op = opts.opacity === undefined ? 1 : clamp(opts.opacity, 0, 1);
    if (op <= 0.01) return;

    var cor = opts.cor || '#16a34a';
    var ang = opts.angleDeg !== undefined ? opts.angleDeg : -46;
    var len = opts.len || 56;
    var w = 8.2;

    var grp = el('g', {
      'class': 'cmat-tool-lapis',
      opacity: op,
      transform: 'translate(' + tipX.toFixed(1) + ',' + tipY.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')'
    });

    // Marca sutil de contato da ponta
    if (opts.drawing !== false) {
      grp.appendChild(el('circle', { cx: 0, cy: 0, r: 2.3, fill: cor, opacity: 0.75 }));
    }
    // Ponta grafite/colorida
    grp.appendChild(el('polygon', {
      points: '0,0 5.5,-2.1 5.5,2.1',
      fill: cor, stroke: '#1e293b', 'stroke-width': 0.7
    }));
    // Cone de madeira apontada
    grp.appendChild(el('polygon', {
      points: '5.5,-2.1 14,-' + (w / 2) + ' 14,' + (w / 2) + ' 5.5,2.1',
      fill: '#fde68a', stroke: '#78350f', 'stroke-width': 0.8, 'stroke-linejoin': 'round'
    }));
    // Corpo hexagonal amarelo clássico (3 faixas para relevo)
    grp.appendChild(el('rect', {
      x: 14, y: -w / 2, width: len - 22, height: w, rx: 0.6,
      fill: '#fbbf24', stroke: '#92400e', 'stroke-width': 0.9
    }));
    grp.appendChild(el('rect', {
      x: 14, y: -w / 2 + 0.5, width: len - 22, height: w * 0.30,
      fill: '#fde68a', opacity: 0.85
    }));
    grp.appendChild(el('rect', {
      x: 14, y: w * 0.16, width: len - 22, height: w * 0.28,
      fill: '#d97706', opacity: 0.55
    }));
    // Virola metálica
    grp.appendChild(el('rect', {
      x: len - 8, y: -w / 2, width: 6, height: w,
      fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 0.8
    }));
    grp.appendChild(el('line', { x1: len - 5, y1: -w / 2, x2: len - 5, y2: w / 2, stroke: '#64748b', 'stroke-width': 0.7 }));
    // Borracha rosa
    grp.appendChild(el('rect', {
      x: len - 2, y: -w / 2 + 0.3, width: 6.5, height: w - 0.6, rx: 2,
      fill: '#f472b6', stroke: '#9d174d', 'stroke-width': 0.8
    }));

    g.appendChild(grp);
  }

  function drawEsquadro(g, vx, vy, angleDeg, opts) {
    opts = opts || {};
    var op = opts.opacity === undefined ? 1 : clamp(opts.opacity, 0, 1);
    if (op <= 0.01) return;

    var leg1 = opts.leg1 || 74;
    var leg2 = opts.leg2 || 56;
    var flip = opts.flip === -1 ? -1 : 1;
    // Transformação: vértice de 90° em (0,0), cateto 1 ao longo de +x, cateto 2 ao longo de -y (ou +y se flip=-1)
    var sY = -flip;
    var ix = 14, iy = 14;
    var s1 = Math.max(10, leg1 - 36);
    var s2 = Math.max(10, leg2 - 28);

    var dOuter = 'M 0 0 L ' + leg1.toFixed(1) + ' 0 L 0 ' + (leg2 * sY).toFixed(1) + ' Z';
    var dInner = 'M ' + ix + ' ' + (iy * sY) +
                 ' L ' + (ix + s1).toFixed(1) + ' ' + (iy * sY) +
                 ' L ' + ix + ' ' + ((iy + s2) * sY).toFixed(1) + ' Z';

    var grp = el('g', {
      'class': 'cmat-tool-esquadro',
      opacity: op,
      transform: 'translate(' + vx.toFixed(1) + ',' + vy.toFixed(1) + ') rotate(' + (-angleDeg).toFixed(1) + ')'
    });

    grp.appendChild(el('path', {
      d: dOuter + ' ' + dInner,
      'fill-rule': 'evenodd',
      fill: opts.fill || 'rgba(186,230,253,0.58)',
      stroke: opts.stroke || '#0284c7',
      'stroke-width': 1.35,
      'stroke-linejoin': 'round'
    }));
    // Marca do ângulo reto no canto
    grp.appendChild(el('path', {
      d: 'M 0 ' + (8 * sY) + ' L 8 ' + (8 * sY) + ' L 8 0',
      fill: 'none', stroke: '#0369a1', 'stroke-width': 1
    }));
    // Ticks finos ao longo do cateto 1
    for (var i = 1; i < Math.floor(leg1 / 7); i++) {
      var tx = i * 7;
      var maj = (i % 4 === 0);
      grp.appendChild(el('line', {
        x1: tx, y1: 0, x2: tx, y2: (maj ? 5.8 : 3.5) * sY,
        stroke: '#0c4a6e', 'stroke-width': maj ? 0.95 : 0.6, opacity: 0.65
      }));
    }

    g.appendChild(grp);
  }

  function drawTransferidor(g, cx, cy, r, baseAngleDeg, opts) {
    opts = opts || {};
    var op = opts.opacity === undefined ? 1 : clamp(opts.opacity, 0, 1);
    if (op <= 0.01) return;

    var rIn = r * 0.56;
    var base = baseAngleDeg || 0;
    var grp = el('g', {
      'class': 'cmat-tool-transferidor',
      opacity: op,
      transform: 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + (-base).toFixed(1) + ')'
    });

    // Corpo semicircular com recorte central (evenodd)
    var dExt = 'M ' + (-r).toFixed(1) + ' 0 A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 1 ' + r.toFixed(1) + ' 0 Z';
    var dInt = 'M ' + (-rIn).toFixed(1) + ' -6 A ' + rIn.toFixed(1) + ' ' + rIn.toFixed(1) + ' 0 0 1 ' + rIn.toFixed(1) + ' -6 Z';
    grp.appendChild(el('path', {
      d: dExt + ' ' + dInt,
      'fill-rule': 'evenodd',
      fill: 'rgba(254,243,199,0.52)',
      stroke: '#b45309',
      'stroke-width': 1.25
    }));

    // Mira central
    grp.appendChild(el('line', { x1: -7, y1: 0, x2: 7, y2: 0, stroke: '#92400e', 'stroke-width': 1 }));
    grp.appendChild(el('line', { x1: 0, y1: -7, x2: 0, y2: 2, stroke: '#92400e', 'stroke-width': 1 }));
    grp.appendChild(el('circle', { cx: 0, cy: 0, r: 2, fill: '#b45309' }));

    // Escala em graus (0° a 180°)
    for (var deg = 0; deg <= 180; deg += 5) {
      var rad = deg * Math.PI / 180;
      var maj = (deg % 30 === 0);
      var med = (deg % 10 === 0);
      var tIn = maj ? r - 9 : (med ? r - 6 : r - 3.5);
      grp.appendChild(el('line', {
        x1: r * Math.cos(rad), y1: -r * Math.sin(rad),
        x2: tIn * Math.cos(rad), y2: -tIn * Math.sin(rad),
        stroke: '#78350f', 'stroke-width': maj ? 1.05 : 0.6, opacity: maj ? 0.9 : 0.6
      }));
      if (maj && deg > 0 && deg < 180 && r >= 48) {
        var lr = r - 17;
        txt(grp, lr * Math.cos(rad), -lr * Math.sin(rad) + 2.5, deg + '°', {
          fill: '#78350f', size: 6.8, weight: 800, opacity: 0.85
        });
      }
    }

    g.appendChild(grp);
  }

  function obterCamadaFerramentas(svg, layerId) {
    if (!svg) return null;
    var id = layerId || 'cmat-lab-tools-layer';
    var g = svg.querySelector('#' + id);
    if (!g) {
      var vb = (svg.getAttribute('viewBox') || '0 0 440 310').split(/\s+/).map(Number);
      var vw = vb[2] || 440, vh = vb[3] || 310;
      var clipId = id + '-clip';
      var defs = svg.querySelector('defs');
      if (!defs) {
        defs = el('defs');
        svg.insertBefore(defs, svg.firstChild);
      }
      if (!svg.querySelector('#' + clipId)) {
        var cp = el('clipPath', { id: clipId });
        cp.appendChild(el('rect', { x: 4, y: 4, width: vw - 8, height: vh - 8, rx: 8 }));
        defs.appendChild(cp);
      }
      g = el('g', { id: id, 'class': 'cmat-lab-tools-layer', 'clip-path': 'url(#' + clipId + ')' });
      g.style.pointerEvents = 'none';
      svg.appendChild(g);
    }
    return g;
  }

  function criarToggleFerramentas(container, onChange, opts) {
    opts = opts || {};
    var ativo = !!opts.inicial;
    var wrap = document.createElement('div');
    wrap.className = 'cmat-tools-toggle-box';
    wrap.style.cssText = 'margin:0 0 0.75rem;display:flex;align-items:center;';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm';
    btn.style.cssText = 'display:inline-flex;align-items:center;gap:0.38rem;padding:0.32rem 0.72rem;font-size:0.78rem;font-weight:700;border-radius:999px;white-space:nowrap;cursor:pointer;transition:all 0.16s ease;';

    var labelAtivo = opts.labelAtivo || opts.titulo || 'Ferramentas visíveis';
    var labelInativo = opts.labelInativo || ('Mostrar ' + (opts.titulo ? opts.titulo.toLowerCase() : 'ferramentas'));
    var iconSvgOff = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="2"/><path d="M10.5 6.8 5 21"/><path d="M13.5 6.8 19 21"/><path d="M7.5 14h9"/></svg>';
    var iconSvgOn = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

    function atualizarUI() {
      btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
      if (ativo) {
        btn.style.background = '#4f46e5';
        btn.style.color = '#ffffff';
        btn.style.border = '1.5px solid #4338ca';
        btn.innerHTML = iconSvgOn + '<span>' + labelAtivo + '</span>';
      } else {
        btn.style.background = '#eef2ff';
        btn.style.color = '#4338ca';
        btn.style.border = '1.5px dashed #6366f1';
        btn.innerHTML = iconSvgOff + '<span>' + labelInativo + '</span>';
      }
    }

    btn.addEventListener('click', function () {
      ativo = !ativo;
      atualizarUI();
      if (typeof onChange === 'function') onChange(ativo);
    });

    wrap.appendChild(btn);
    if (container) {
      var atalhos = container.querySelector ? container.querySelector('.atalhos-row') : null;
      if (atalhos && atalhos.parentNode === container) {
        atalhos.style.marginBottom = '0.55rem';
        container.insertBefore(wrap, atalhos.nextSibling);
      } else {
        container.insertBefore(wrap, container.firstChild);
      }
    }
    atualizarUI();

    return {
      el: wrap,
      isAtivo: function () { return ativo; },
      setAtivo: function (v) {
        ativo = !!v;
        atualizarUI();
        if (typeof onChange === 'function') onChange(ativo);
      }
    };
  }

  var TOOLS = {
    arcTip: arcTip,
    lerpPt: lerpPt,
    envelope: envelope,
    interpCompasso: interpCompasso,
    compasso: drawCompasso,
    regua: drawRegua,
    lapis: drawLapis,
    esquadro: drawEsquadro,
    transferidor: drawTransferidor,
    camada: obterCamadaFerramentas,
    criarToggle: criarToggleFerramentas
  };

  var HELPERS = {
    NS: NS,
    el: el,
    limpar: limpar,
    txt: txt,
    lerp: lerp,
    clamp: clamp,
    easeInOut: easeInOut,
    subT: subT,
    fmt: fmt,
    polyPts: polyPts,
    arcPath: arcPath,
    wedgePath: wedgePath,
    tools: TOOLS
  };

  function register(chave, definicao) {
    if (!chave || !definicao) return;
    REGISTRO[chave] = definicao;
  }

  function criarSvgPadrao(width, height) {
    var w = width || 460;
    var h = height || 320;
    var clipId = 'cmat-demo-clip-' + (CONTADOR_UID++);
    var svg = el('svg', {
      'class': 'cmat-demo-svg',
      width: w,
      height: h,
      viewBox: '0 0 ' + w + ' ' + h,
      role: 'img',
      'aria-label': 'Demonstração visual animada'
    });
    svg.style.maxWidth = '100%';
    svg.style.height = 'auto';
    var defs = el('defs');
    var cp = el('clipPath', { id: clipId });
    cp.appendChild(el('rect', { x: 8, y: 8, width: w - 16, height: h - 16, rx: 10 }));
    defs.appendChild(cp);
    svg.appendChild(defs);
    svg.appendChild(el('rect', {
      x: 8, y: 8, width: w - 16, height: h - 16, rx: 10,
      fill: '#ffffff', stroke: '#e2e8f0', 'stroke-width': 1.2
    }));
    var gCena = el('g', { 'class': 'cmat-demo-cena', 'clip-path': 'url(#' + clipId + ')' });
    svg.appendChild(gCena);
    svg.appendChild(el('text', {
      x: w - 16,
      y: h - 12,
      'text-anchor': 'end',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': 10,
      'font-weight': 600,
      fill: '#64748b',
      opacity: 0.72
    }, 'Prof. Pedro Ivo Brasil'));
    return { svg: svg, gCena: gCena };
  }

  function montarInstancia(host) {
    if (!host || host.getAttribute('data-demo-montado') === '1') return;
    var chave = host.getAttribute('data-cmat-demo');
    var op = host.getAttribute('data-demo-op') || '';
    var rawDef = REGISTRO[chave];
    if (!rawDef) return;

    host.setAttribute('data-demo-montado', '1');
    var uid = 'demo-' + (CONTADOR_UID++);
    var embutido = host.id === 'painel-lab-demo';

    var state = {};
    var ctx = {
      uid: uid,
      op: op,
      chave: chave,
      host: host,
      state: state,
      helpers: HELPERS,
      embutido: embutido
    };

    var def = typeof rawDef === 'function' ? rawDef(ctx) : rawDef;
    if (!def) return;

    var controlsDef = typeof def.controles === 'function' ? def.controles(state, ctx) : (def.controles || []);
    if (typeof def.init === 'function') def.init(ctx);

    // Garante valores iniciais no state para todos os controles
    controlsDef.forEach(function (c) {
      if (state[c.id] === undefined && c.value !== undefined) {
        state[c.id] = c.value;
      }
    });

    // Cria/posiciona SVG e legenda
    var svgPack = criarSvgPadrao(def.width || 460, def.height || 320);
    var legEl = document.createElement('div');
    legEl.className = 'cmat-demo-legenda legenda-jarra';

    var controlesCol = document.createElement('div');
    controlesCol.className = 'cmat-demo-controles';

    var origSvgNodes = [];
    var labCard = null;

    if (embutido) {
      var split = host.closest('.lab-split');
      labCard = host.closest('.card') || host.closest('.tab-panel') || document;
      var vis = split ? split.querySelector('.lab-visual') : null;
      if (vis) {
        Array.prototype.slice.call(vis.children).forEach(function (ch) {
          if (ch.tagName && (ch.tagName.toLowerCase() === 'svg' || ch.classList.contains('legenda-jarra'))) {
            ch.setAttribute('data-demo-orig-el', '1');
            origSvgNodes.push({ node: ch, displayOrig: ch.style.display || '' });
          }
        });
        svgPack.svg.style.display = 'none';
        legEl.style.display = 'none';
        vis.appendChild(svgPack.svg);
        vis.appendChild(legEl);
      }
      host.innerHTML = '';
      if (def.titulo) {
        var hdr = document.createElement('div');
        hdr.className = 'cmat-demo-emb-hdr';
        hdr.innerHTML =
          '<span class="kicker" style="color:var(--purple); margin-bottom:0.15rem;">' + (def.kicker || 'Demonstração / Animação') + '</span>' +
          '<div style="font-size:0.96rem; font-weight:800; color:var(--text-main); margin-bottom:0.2rem;">' + def.titulo + '</div>' +
          (def.subtitulo ? '<p class="text-sec" style="font-size:0.82rem; margin:0 0 0.65rem;">' + def.subtitulo + '</p>' : '');
        host.appendChild(hdr);
      }
      host.appendChild(controlesCol);
    } else {
      host.classList.add('cmat-demo-card');
      host.innerHTML = '';
      var cab = document.createElement('div');
      cab.style.marginBottom = '0.85rem';
      cab.innerHTML =
        '<span class="kicker" style="color:var(--purple);">' + (def.kicker || 'Demonstração Visual Passo a Passo') + '</span>' +
        '<h2 class="card-title" style="margin-bottom:0.25rem;">' + (def.titulo || 'Demonstração Interativa') + '</h2>' +
        (def.subtitulo ? '<p class="text-sec" style="font-size:0.88rem; margin:0;">' + def.subtitulo + '</p>' : '');
      host.appendChild(cab);

      var splitDiv = document.createElement('div');
      splitDiv.className = 'lab-split';
      splitDiv.appendChild(controlesCol);

      var visDiv = document.createElement('div');
      visDiv.className = 'lab-visual';
      visDiv.style.display = 'flex';
      visDiv.style.flexDirection = 'column';
      visDiv.style.alignItems = 'center';
      visDiv.style.justifyContent = 'center';
      visDiv.style.padding = '0.9rem';
      visDiv.style.background = 'var(--bg-page)';
      visDiv.style.border = '1px solid var(--border)';
      visDiv.style.borderRadius = 'var(--radius-md)';
      visDiv.appendChild(svgPack.svg);
      visDiv.appendChild(legEl);
      splitDiv.appendChild(visDiv);
      host.appendChild(splitDiv);
    }

    // Constrói controles específicos da demonstração (opções + sliders)
    var rangeInputs = {};
    var rangeLabels = {};
    var optionGroups = {};

    function obterEtapas() {
      var arr = typeof def.etapas === 'function' ? def.etapas(state, ctx) : (def.etapas || []);
      if (!arr.length) {
        return [{ t: 0, titulo: 'Início', texto: '', formula: '' }, { t: 1, titulo: 'Conclusão', texto: '', formula: '' }];
      }
      return arr;
    }

    function criarControlesEspecificos() {
      controlsDef.forEach(function (c) {
        if (c.tipo === 'opcoes') {
          var wrap = document.createElement('div');
          wrap.className = 'cmat-demo-opt-group';
          if (c.label) {
            var lbl = document.createElement('div');
            lbl.className = 'cmat-demo-opt-label';
            lbl.textContent = c.label;
            wrap.appendChild(lbl);
          }
          var row = document.createElement('div');
          row.className = 'cmat-demo-pills';
          var botoes = [];
          (c.opcoes || []).forEach(function (o) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn btn-outline btn-sm' + (String(state[c.id]) === String(o.valor) ? ' ativo' : '');
            b.setAttribute('data-val', String(o.valor));
            b.textContent = o.rotulo;
            b.addEventListener('click', function () {
              pausar();
              state[c.id] = o.valor;
              botoes.forEach(function (x) { x.classList.toggle('ativo', x === b); });
              if (typeof c.onChange === 'function') c.onChange(o.valor, state, ctx);
              if (typeof def.onControlChange === 'function') def.onControlChange(c.id, o.valor, state, ctx);
              definirT(0);
            });
            botoes.push(b);
            row.appendChild(b);
          });
          optionGroups[c.id] = botoes;
          wrap.appendChild(row);
          controlesCol.appendChild(wrap);
        } else {
          var cg = document.createElement('div');
          cg.className = 'ctrl-group';
          var ch = document.createElement('div');
          ch.className = 'ctrl-header';
          var spLbl = document.createElement('span');
          if (c.cor) spLbl.style.color = 'var(--' + c.cor + ')';
          spLbl.innerHTML = c.label;
          var spVal = document.createElement('span');
          spVal.className = 'ctrl-val' + (c.cor && c.cor !== 'blue' ? ' ' + c.cor : '');
          spVal.id = uid + '-val-' + c.id;
          var inp = document.createElement('input');
          inp.type = 'range';
          inp.id = uid + '-rng-' + c.id;
          if (c.cor && c.cor !== 'blue') inp.className = 'range-' + c.cor;
          inp.min = String(c.min);
          inp.max = String(c.max);
          inp.step = String(c.step || 1);
          inp.value = String(state[c.id]);

          function atualizarLabel() {
            var v = Number(state[c.id]);
            spVal.textContent = (c.formatar ? c.formatar(v, state) : (fmt(v, c.casas || 0) + (c.unit || '')));
          }
          atualizarLabel();

          inp.addEventListener('input', function () {
            var v = Number(inp.value);
            state[c.id] = v;
            if (typeof def.onControlChange === 'function') def.onControlChange(c.id, v, state, ctx);
            // Sincroniza outros sliders caso onControlChange tenha limitado valores
            Object.keys(rangeInputs).forEach(function (k) {
              if (state[k] !== undefined && Number(rangeInputs[k].value) !== Number(state[k])) {
                rangeInputs[k].value = String(state[k]);
              }
              if (rangeLabels[k]) rangeLabels[k]();
            });
            renderAtual();
          });

          rangeInputs[c.id] = inp;
          rangeLabels[c.id] = atualizarLabel;
          ch.appendChild(spLbl);
          ch.appendChild(spVal);
          cg.appendChild(ch);
          cg.appendChild(inp);
          controlesCol.appendChild(cg);
        }
      });
    }

    criarControlesEspecificos();

    // Barra de Timeline
    var bar = document.createElement('div');
    bar.className = 'cmat-demo-timeline';
    var btnPlay = document.createElement('button');
    btnPlay.type = 'button';
    btnPlay.className = 'btn btn-blue btn-sm';
    btnPlay.id = uid + '-play';
    btnPlay.textContent = '▶ Animar';

    var btnPrev = document.createElement('button');
    btnPrev.type = 'button';
    btnPrev.className = 'btn btn-outline btn-sm';
    btnPrev.id = uid + '-prev';
    btnPrev.textContent = '← Passo';

    var btnNext = document.createElement('button');
    btnNext.type = 'button';
    btnNext.className = 'btn btn-outline btn-sm';
    btnNext.id = uid + '-next';
    btnNext.textContent = 'Passo →';

    var btnReset = document.createElement('button');
    btnReset.type = 'button';
    btnReset.className = 'btn btn-outline btn-sm';
    btnReset.id = uid + '-reset';
    btnReset.textContent = '↺';
    btnReset.title = 'Reiniciar demonstração';

    bar.appendChild(btnPlay);
    bar.appendChild(btnPrev);
    bar.appendChild(btnNext);
    bar.appendChild(btnReset);
    controlesCol.appendChild(bar);

    // Slider de progresso
    var progGroup = document.createElement('div');
    progGroup.className = 'ctrl-group';
    var progHdr = document.createElement('div');
    progHdr.className = 'ctrl-header';
    var progLbl = document.createElement('span');
    progLbl.textContent = 'Progresso da animação';
    var progVal = document.createElement('span');
    progVal.className = 'ctrl-val purple';
    progVal.id = uid + '-prog-val';
    progVal.textContent = '0%';
    var rngProg = document.createElement('input');
    rngProg.type = 'range';
    rngProg.className = 'range-purple';
    rngProg.id = uid + '-prog';
    rngProg.min = '0';
    rngProg.max = '100';
    rngProg.step = '0.5';
    rngProg.value = '0';
    progHdr.appendChild(progLbl);
    progHdr.appendChild(progVal);
    progGroup.appendChild(progHdr);
    progGroup.appendChild(rngProg);
    controlesCol.appendChild(progGroup);

    // Caixa de etapa atual + legenda
    var stepBox = document.createElement('div');
    stepBox.className = 'cmat-demo-step-box';
    var stepBadge = document.createElement('div');
    stepBadge.className = 'cmat-demo-step-badge';
    var stepTitle = document.createElement('div');
    stepTitle.className = 'cmat-demo-step-title';
    var stepText = document.createElement('div');
    stepText.className = 'cmat-demo-step-text';
    var stepFormula = document.createElement('div');
    stepFormula.className = 'cmat-demo-formula';
    stepBox.appendChild(stepBadge);
    stepBox.appendChild(stepTitle);
    stepBox.appendChild(stepText);
    stepBox.appendChild(stepFormula);
    controlesCol.appendChild(stepBox);

    var FATOR_DURACAO = 1.19; // ~16% mais lento para melhor acompanhamento visual
    var tAtual = 0;
    var rafId = null;
    var ultimoTs = null;
    var duracaoMs = Math.round((def.duracaoMs || 5500) * FATOR_DURACAO);
    var alvoT = null;
    var duracaoAlvoMs = Math.round(450 * FATOR_DURACAO);

    function etapaAtiva(t) {
      var etapas = obterEtapas();
      var idx = 0;
      for (var i = 0; i < etapas.length; i++) {
        if (t >= etapas[i].t - 0.015) idx = i;
      }
      return { idx: idx, total: etapas.length, etapa: etapas[idx] };
    }

    function renderAtual() {
      rngProg.value = String(Math.round(tAtual * 1000) / 10);
      progVal.textContent = Math.round(tAtual * 100) + '%';

      limpar(svgPack.gCena);
      if (typeof def.render === 'function') {
        def.render(tAtual, state, svgPack.gCena, HELPERS, ctx);
      }

      var legHtml = typeof def.legenda === 'function' ? def.legenda(state, tAtual, ctx) : (def.legenda || '');
      legEl.innerHTML = legHtml;

      var info = etapaAtiva(tAtual);
      stepBadge.textContent = 'Etapa ' + (info.idx + 1) + ' de ' + info.total;
      stepTitle.innerHTML = info.etapa.titulo || '';
      stepText.innerHTML = info.etapa.texto || '';
      if (info.etapa.formula) {
        stepFormula.innerHTML = info.etapa.formula;
        stepFormula.style.display = '';
      } else {
        stepFormula.style.display = 'none';
      }

      btnPrev.disabled = info.idx <= 0 && tAtual <= 0.01;
      btnNext.disabled = info.idx >= info.total - 1 && tAtual >= 0.99;
    }

    function pausar() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ultimoTs = null;
      alvoT = null;
      btnPlay.textContent = '▶ Animar';
    }

    function definirT(novoT) {
      tAtual = clamp(novoT, 0, 1);
      renderAtual();
    }

    function tick(ts) {
      if (ultimoTs === null) ultimoTs = ts;
      var dt = Math.min(80, ts - ultimoTs);
      ultimoTs = ts;

      if (alvoT !== null) {
        var passo = dt / duracaoAlvoMs;
        if (Math.abs(alvoT - tAtual) <= passo) {
          tAtual = alvoT;
          alvoT = null;
          renderAtual();
          pausar();
          return;
        }
        tAtual += (alvoT > tAtual ? passo : -passo);
        renderAtual();
        rafId = requestAnimationFrame(tick);
        return;
      }

      tAtual = clamp(tAtual + dt / duracaoMs, 0, 1);
      renderAtual();
      if (tAtual >= 1) {
        pausar();
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    function iniciarAnimacao() {
      if (rafId !== null && alvoT === null) {
        pausar();
        return;
      }
      if (tAtual >= 0.99) tAtual = 0;
      alvoT = null;
      ultimoTs = null;
      btnPlay.textContent = '⏸ Pausar';
      rafId = requestAnimationFrame(tick);
    }

    function animarAte(destinoT) {
      pausar();
      destinoT = clamp(destinoT, 0, 1);
      if (Math.abs(destinoT - tAtual) < 0.005) {
        definirT(destinoT);
        return;
      }
      alvoT = destinoT;
      duracaoAlvoMs = Math.max(310, Math.abs(destinoT - tAtual) * 900 * FATOR_DURACAO);
      ultimoTs = null;
      btnPlay.textContent = '⏸ Pausar';
      rafId = requestAnimationFrame(tick);
    }

    btnPlay.addEventListener('click', iniciarAnimacao);
    btnReset.addEventListener('click', function () {
      pausar();
      definirT(0);
    });
    btnPrev.addEventListener('click', function () {
      var etapas = obterEtapas();
      var info = etapaAtiva(tAtual);
      var targetIdx = Math.max(0, tAtual > etapas[info.idx].t + 0.06 ? info.idx : info.idx - 1);
      animarAte(etapas[targetIdx].t);
    });
    btnNext.addEventListener('click', function () {
      var etapas = obterEtapas();
      var info = etapaAtiva(tAtual);
      var targetIdx = Math.min(etapas.length - 1, info.idx + 1);
      animarAte(etapas[targetIdx].t);
    });
    rngProg.addEventListener('input', function () {
      pausar();
      definirT(Number(rngProg.value) / 100);
    });

    // Renderização inicial
    renderAtual();

    // Conecta alternância de modo para painéis embutidos no 7º/8º ano
    if (embutido && labCard) {
      var btnsModo = labCard.querySelectorAll('.btn-lab-modo');
      btnsModo.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var m = btn.getAttribute('data-modo');
          if (m === 'demo') {
            host.style.display = '';
            svgPack.svg.style.display = '';
            legEl.style.display = legEl.innerHTML ? '' : 'none';
            origSvgNodes.forEach(function (item) { item.node.style.display = 'none'; });
            renderAtual();
          } else {
            pausar();
            host.style.display = 'none';
            svgPack.svg.style.display = 'none';
            legEl.style.display = 'none';
            origSvgNodes.forEach(function (item) { item.node.style.display = item.displayOrig; });
          }
        });
      });
    }

    INSTANCIAS.push({ host: host, pausar: pausar, render: renderAtual });
  }

  function montarTodos() {
    var nodes = document.querySelectorAll('[data-cmat-demo]');
    Array.prototype.forEach.call(nodes, montarInstancia);
  }

  function pausarTodas() {
    INSTANCIAS.forEach(function (inst) { inst.pausar(); });
  }

  document.addEventListener('DOMContentLoaded', montarTodos);
  window.addEventListener('cmat:aba-alterada', function () { pausarTodas(); });

  window.CMAT_DEMO = {
    register: register,
    montarTodos: montarTodos,
    pausarTodas: pausarTodas,
    helpers: HELPERS,
    tools: TOOLS
  };
})();
