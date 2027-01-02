/* =========================================================================
   CMAT — Lab Gráfico CMAT (Motor de Geometria Espacial 3D Offline v3)
   100% offline • Zero WebGL / Zero Three.js • Canvas HiDPI
   - Vistas ortográficas exatas (sem distorção): Frente (XZ), Topo (XY), Lateral (YZ)
   - Vista Isométrica verdadeira (yaw = -45°, pitch = atan(1/√2))
   - Esfera fotorrealista com gradiente radial especular + equador/meridiano com
     profundidade (parte de trás tracejada, da frente contínua!)
   - Cilindro e Cone suaves (48 segmentos), silhueta contínua sem costuras,
     tampa traseira tracejada e desenrolamento suave do cilindro
   - Suporte a montagem de sólidos compostos: posição (px, py, pz),
     cor, opacidade, aresta da base L ou raio r, linhas-guia e rótulos de medidas
   - Relação de Euler (V, A, F) e Volume total composto
   ========================================================================= */
(function (global) {
  'use strict';

  var P = global.CMAT_LAB_PARSER;

  function fmt(v, dec) {
    return P ? P.fmtNumLatex(v, dec === undefined ? 2 : dec) : v.toFixed(2).replace('.', '{,}');
  }
  function fmtPlain(v, dec) {
    return P ? P.fmtNum(v, dec === undefined ? 2 : dec) : v.toFixed(2).replace('.', ',');
  }

  function hexToRgb(hex) {
    var h = String(hex || '#2563eb').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return [37, 99, 235];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function vSub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
  function vCross(a, b) {
    return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
  }
  function vDot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function vNorm(a) {
    var m = Math.hypot(a.x, a.y, a.z) || 1;
    return { x: a.x / m, y: a.y / m, z: a.z / m };
  }

  function rotateAroundAxis(pt, p0, axisDir, angle) {
    var u = vNorm(axisDir);
    var v = vSub(pt, p0);
    var c = Math.cos(angle), s = Math.sin(angle);
    var dot = vDot(u, v);
    var cr = vCross(u, v);
    return {
      x: p0.x + v.x * c + cr.x * s + u.x * dot * (1 - c),
      y: p0.y + v.y * c + cr.y * s + u.y * dot * (1 - c),
      z: p0.z + v.z * c + cr.z * s + u.z * dot * (1 - c)
    };
  }

  function shiftPt(pt, ox, oy, oz) {
    return { x: pt.x + ox, y: pt.y + oy, z: pt.z + oz };
  }

  function heightColor(t) {
    // Paleta didática de altitude: azul → ciano → esmeralda → âmbar → coral
    t = Math.max(0, Math.min(1, t));
    var stops = [
      [37, 99, 235],
      [6, 182, 212],
      [16, 185, 129],
      [245, 158, 11],
      [220, 38, 38]
    ];
    var scaled = t * (stops.length - 1);
    var idx = Math.min(stops.length - 2, Math.floor(scaled));
    var f = scaled - idx;
    var a = stops[idx], b = stops[idx + 1];
    var r = Math.round(a[0] + (b[0] - a[0]) * f);
    var g = Math.round(a[1] + (b[1] - a[1]) * f);
    var bl = Math.round(a[2] + (b[2] - a[2]) * f);
    return '#' + [r, g, bl].map(function (c) { var s = c.toString(16); return s.length === 1 ? '0' + s : s; }).join('');
  }

  function evalSurfaceGrid(o) {
    if (!P) return null;
    var expr = String(o.expr || '0.18*(x^2 - y^2)').replace(/^z\s*=\s*/i, '').trim();
    var ast;
    try { ast = P.parseExpression(expr); } catch (_) { return null; }
    var xMin = isFinite(o.xMin) ? o.xMin : -3.5;
    var xMax = isFinite(o.xMax) ? o.xMax : 3.5;
    var yMin = isFinite(o.yMin) ? o.yMin : -3.5;
    var yMax = isFinite(o.yMax) ? o.yMax : 3.5;
    var seg = Math.max(8, Math.min(28, Math.round(o.seg || 20)));
    var dx = (xMax - xMin) / seg;
    var dy = (yMax - yMin) / seg;
    var zMin = Infinity, zMax = -Infinity;
    var grid = [];
    for (var ix = 0; ix <= seg; ix++) {
      var col = [];
      var x = xMin + ix * dx;
      for (var iy = 0; iy <= seg; iy++) {
        var y = yMin + iy * dy;
        var z = NaN;
        try { z = P.evalAst(ast, { x: x, y: y }, { angleMode: 'rad' }); } catch (_) {}
        if (isFinite(z) && Math.abs(z) < 50) {
          if (z < zMin) zMin = z;
          if (z > zMax) zMax = z;
        } else {
          z = NaN;
        }
        col.push({ x: x, y: y, z: z });
      }
      grid.push(col);
    }
    if (!isFinite(zMin)) return null;
    return { grid: grid, seg: seg, zMin: zMin, zMax: zMax, expr: expr };
  }

  function computeSurfaceContourSegments(o, zK) {
    var data = evalSurfaceGrid(o);
    if (!data) return [];
    var g = data.grid, seg = data.seg, segs = [];
    var interp = function (p1, p2) {
      var d = p2.z - p1.z;
      var t = Math.abs(d) < 1e-9 ? 0.5 : (zK - p1.z) / d;
      t = Math.max(0, Math.min(1, t));
      return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y), z: zK };
    };
    for (var ix = 0; ix < seg; ix++) {
      for (var iy = 0; iy < seg; iy++) {
        var c0 = g[ix][iy], c1 = g[ix + 1][iy], c2 = g[ix + 1][iy + 1], c3 = g[ix][iy + 1];
        if (!isFinite(c0.z) || !isFinite(c1.z) || !isFinite(c2.z) || !isFinite(c3.z)) continue;
        var edges = [[c0, c1], [c1, c2], [c2, c3], [c3, c0]];
        var hits = [];
        for (var e = 0; e < 4; e++) {
          var a = edges[e][0], b = edges[e][1];
          if ((a.z <= zK && b.z >= zK) || (a.z >= zK && b.z <= zK)) {
            if (Math.abs(a.z - b.z) > 1e-9) hits.push(interp(a, b));
          }
        }
        if (hits.length >= 2) segs.push([hits[0], hits[1]]);
      }
    }
    return segs;
  }

  /* ---------------- Cálculo de métricas e malha de cada objeto ---------------- */
  function buildObjectGeometry(o) {
    var faces = [];
    var edges = [];
    var points = [];
    var dimLabels = [];
    var specials = []; // renderizadores suaves dedicados (sphere, closed cylinder/cone)
    var metricsLatex = '';
    var eulerInfo = '';
    var volume = 0;
    var totalArea = 0;

    var u = Math.max(0, Math.min(1, o.unfold || 0));
    var color = o.color || '#2563eb';
    var baseAlpha = typeof o.opacity === 'number' ? o.opacity : 0.42;
    var ox = o.px || 0, oy = o.py || 0, oz = o.pz || 0;

    var addFace = function (pts, alphaMul) {
      faces.push({ pts: pts.map(function (pt) { return shiftPt(pt, ox, oy, oz); }), color: color, alpha: baseAlpha * (alphaMul || 1) });
    };
    var addEdge = function (a, b, ec, ew, dash, arrow) {
      edges.push({ a: shiftPt(a, ox, oy, oz), b: shiftPt(b, ox, oy, oz), color: ec || '#0f172a', width: ew || 1.35, dash: !!dash, arrow: !!arrow });
    };
    var addPt = function (pt, pc, pr, lbl) {
      points.push({ x: pt.x + ox, y: pt.y + oy, z: pt.z + oz, color: pc || color, r: pr || 4.5, label: lbl || '' });
    };
    var addDim = function (pt, txt, col) {
      dimLabels.push({ pt: shiftPt(pt, ox, oy, oz), text: txt, color: col || '#0f172a' });
    };

    if (o.type === 'point3d') {
      var px = o.x || 0, py = o.y || 0, pz = o.z || 0;
      addPt({ x: px, y: py, z: pz }, color, 5.8, (o.label || 'P') + ' (' + fmtPlain(px, 1) + '; ' + fmtPlain(py, 1) + '; ' + fmtPlain(pz, 1) + ')');
      addEdge({ x: px, y: py, z: pz }, { x: px, y: py, z: 0 }, '#64748b', 1.15, true);
      addEdge({ x: px, y: py, z: 0 }, { x: px, y: 0, z: 0 }, '#94a3b8', 1.0, true);
      addEdge({ x: px, y: py, z: 0 }, { x: 0, y: py, z: 0 }, '#94a3b8', 1.0, true);
      metricsLatex = (o.label || 'P') + ' = \\left(' + fmt(px, 2) + ',\\; ' + fmt(py, 2) + ',\\; ' + fmt(pz, 2) + '\\right)';
    } else if (o.type === 'segment3d' || o.type === 'vector3d') {
      var a = { x: o.x1 || 0, y: o.y1 || 0, z: o.z1 || 0 };
      var b = { x: o.x2 || 2, y: o.y2 || 2, z: o.z2 || 2 };
      var d = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
      addEdge(a, b, color, 2.8, false, o.type === 'vector3d');
      addEdge(b, { x: b.x, y: b.y, z: 0 }, '#94a3b8', 1.0, true);
      addPt(a, '#334155', 4, o.type === 'vector3d' ? '' : 'A');
      addPt(b, color, 4.8, o.type === 'vector3d' ? (o.label || 'v⃗') : 'B');
      addDim({ x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5, z: (a.z + b.z) * 0.5 + 0.25 }, 'd=' + fmtPlain(d, 2), color);
      metricsLatex = o.type === 'vector3d'
        ? '\\vec{v} = \\left(' + fmt(b.x - a.x, 2) + ',\\; ' + fmt(b.y - a.y, 2) + ',\\; ' + fmt(b.z - a.z, 2) + '\\right) \\;\\cdot\\; \\|\\vec{v}\\| = ' + fmt(d, 2)
        : '\\overline{AB} = ' + fmt(d, 2);
    } else if (o.type === 'surface') {
      var sData = evalSurfaceGrid(o);
      if (sData) {
        var zSpan = Math.max(1e-6, sData.zMax - sData.zMin);
        var sg = sData.seg, gr = sData.grid;
        var surfAlpha = typeof o.opacity === 'number' ? Math.max(0.35, Math.min(0.95, o.opacity + 0.35)) : 0.78;
        for (var sx = 0; sx < sg; sx++) {
          for (var sy = 0; sy < sg; sy++) {
            var q0 = gr[sx][sy], q1 = gr[sx + 1][sy], q2 = gr[sx + 1][sy + 1], q3 = gr[sx][sy + 1];
            if (!isFinite(q0.z) || !isFinite(q1.z) || !isFinite(q2.z) || !isFinite(q3.z)) continue;
            var zAvg = (q0.z + q1.z + q2.z + q3.z) * 0.25;
            var colH = heightColor((zAvg - sData.zMin) / zSpan);
            faces.push({ pts: [q0, q1, q2, q3], color: colH, alpha: surfAlpha, stroke: 'rgba(15,23,42,0.16)' });
          }
        }
        metricsLatex = 'z = ' + (P ? P.astToLatex(P.parseExpression(sData.expr)) : sData.expr);
        eulerInfo = 'Malha ' + sg + '×' + sg + ' • z ∈ [' + fmtPlain(sData.zMin, 2) + '; ' + fmtPlain(sData.zMax, 2) + ']';
      } else {
        metricsLatex = '\\text{Expressão 3D inválida}';
      }
    } else if (o.type === 'curve3d') {
      var ex = o.fx || 'cos(t)';
      var ey = o.fy || 'sen(t)';
      var ez = o.fz || 't/3';
      var tMin = typeof o.tMin === 'number' ? o.tMin : 0;
      var tMax = typeof o.tMax === 'number' ? o.tMax : 12.566;
      var steps3 = 140;
      var dt3 = (tMax - tMin) / steps3;
      if (P) {
        try {
          var axC = P.parseExpression(ex);
          var ayC = P.parseExpression(ey);
          var azC = P.parseExpression(ez);
          var prevP = null;
          var arcLen = 0;
          for (var ci3 = 0; ci3 <= steps3; ci3++) {
            var tv = tMin + ci3 * dt3;
            var sc = { t: tv };
            var cx3 = P.evalAst(axC, sc, {});
            var cy3 = P.evalAst(ayC, sc, {});
            var cz3 = P.evalAst(azC, sc, {});
            if (!isFinite(cx3) || !isFinite(cy3) || !isFinite(cz3)) { prevP = null; continue; }
            var curP = { x: cx3, y: cy3, z: cz3 };
            if (prevP) {
              addEdge(prevP, curP, color, 2.5);
              arcLen += Math.hypot(curP.x - prevP.x, curP.y - prevP.y, curP.z - prevP.z);
            }
            if (ci3 === 0) addPt(curP, '#059669', 4.5, 't₀');
            if (ci3 === steps3) addPt(curP, '#dc2626', 4.8, 't₁');
            prevP = curP;
          }
          metricsLatex = '\\vec{r}(t) = \\left(' + P.astToLatex(axC) + ',\\;' + P.astToLatex(ayC) + ',\\;' + P.astToLatex(azC) + '\\right)';
          eulerInfo = 'Curva espacial • Comprimento ≈ ' + fmtPlain(arcLen, 2) + ' • t ∈ [' + fmtPlain(tMin, 1) + '; ' + fmtPlain(tMax, 1) + ']';
        } catch (_) {
          metricsLatex = '\\text{Curva paramétrica 3D inválida}';
        }
      }
    } else if (o.type === 'plane3d') {
      var pa = o.a !== undefined ? o.a : 0;
      var pb = o.b !== undefined ? o.b : 0;
      var pc = o.c !== undefined ? o.c : 1;
      var pd = o.d !== undefined ? o.d : 2;
      var span = 3.6;
      var pts = [];
      if (Math.abs(pc) > 1e-6) {
        pts = [
          { x: -span, y: -span, z: (pd - pa * (-span) - pb * (-span)) / pc },
          { x: span, y: -span, z: (pd - pa * span - pb * (-span)) / pc },
          { x: span, y: span, z: (pd - pa * span - pb * span) / pc },
          { x: -span, y: span, z: (pd - pa * (-span) - pb * span) / pc }
        ];
      } else if (Math.abs(pb) > 1e-6) {
        pts = [
          { x: -span, y: (pd - pa * (-span)) / pb, z: -span },
          { x: span, y: (pd - pa * span) / pb, z: -span },
          { x: span, y: (pd - pa * span) / pb, z: span },
          { x: -span, y: (pd - pa * (-span)) / pb, z: span }
        ];
      } else if (Math.abs(pa) > 1e-6) {
        pts = [
          { x: pd / pa, y: -span, z: -span },
          { x: pd / pa, y: span, z: -span },
          { x: pd / pa, y: span, z: span },
          { x: pd / pa, y: -span, z: span }
        ];
      }
      if (pts.length === 4) {
        addFace(pts, 0.65);
        for (var i = 0; i < 4; i++) addEdge(pts[i], pts[(i + 1) % 4], color, 1.8);
      }
      metricsLatex = fmt(pa, 1) + 'x + ' + fmt(pb, 1) + 'y + ' + fmt(pc, 1) + 'z = ' + fmt(pd, 1);
    } else if (o.type === 'cube' || o.type === 'box') {
      var lx = o.type === 'cube' ? (o.a || 3) : (o.a || 4);
      var ly = o.type === 'cube' ? lx : (o.b || 2.5);
      var lz = o.type === 'cube' ? lx : (o.c || 2);
      var hx = lx * 0.5, hy = ly * 0.5;
      var ang = u * (Math.PI * 0.5);

      var b0 = { x: -hx, y: -hy, z: 0 }, b1 = { x: hx, y: -hy, z: 0 };
      var b2 = { x: hx, y: hy, z: 0 }, b3 = { x: -hx, y: hy, z: 0 };
      var rawFaces = [[b0, b1, b2, b3]];

      var fPts = [b0, b1, { x: hx, y: -hy, z: lz }, { x: -hx, y: -hy, z: lz }].map(function (pt) {
        return rotateAroundAxis(pt, b0, { x: 1, y: 0, z: 0 }, ang);
      });
      rawFaces.push(fPts);

      var topHingeA = fPts[3], topHingeB = fPts[2];
      var topDir = vSub(topHingeB, topHingeA);
      rawFaces.push([{ x: -hx, y: -hy, z: lz }, { x: hx, y: -hy, z: lz }, { x: hx, y: hy, z: lz }, { x: -hx, y: hy, z: lz }].map(function (pt) {
        return rotateAroundAxis(pt, b0, { x: 1, y: 0, z: 0 }, ang);
      }).map(function (pt) {
        return rotateAroundAxis(pt, topHingeA, topDir, ang);
      }));

      rawFaces.push([b2, b3, { x: -hx, y: hy, z: lz }, { x: hx, y: hy, z: lz }].map(function (pt) {
        return rotateAroundAxis(pt, b2, { x: -1, y: 0, z: 0 }, ang);
      }));
      rawFaces.push([b1, b2, { x: hx, y: hy, z: lz }, { x: hx, y: -hy, z: lz }].map(function (pt) {
        return rotateAroundAxis(pt, b1, { x: 0, y: 1, z: 0 }, ang);
      }));
      rawFaces.push([b3, b0, { x: -hx, y: -hy, z: lz }, { x: -hx, y: hy, z: lz }].map(function (pt) {
        return rotateAroundAxis(pt, b3, { x: 0, y: -1, z: 0 }, ang);
      }));

      rawFaces.forEach(function (rf, idx) {
        addFace(rf, idx === 0 ? 1.15 : (idx === 2 ? 0.85 : 0.98));
        for (var k = 0; k < rf.length; k++) addEdge(rf[k], rf[(k + 1) % rf.length], '#0f172a', 1.45);
      });

      if (u < 0.02) {
        addEdge(b0, { x: hx, y: hy, z: lz }, '#dc2626', 1.4, true);
        addDim({ x: 0, y: -hy - 0.25, z: 0 }, 'a=' + fmtPlain(lx, 2));
        if (o.type === 'box') {
          addDim({ x: hx + 0.28, y: 0, z: 0 }, 'b=' + fmtPlain(ly, 2));
          addDim({ x: hx + 0.28, y: -hy, z: lz * 0.5 }, 'c=' + fmtPlain(lz, 2));
        } else {
          addDim({ x: hx + 0.25, y: -hy, z: lz * 0.5 }, 'a=' + fmtPlain(lz, 2));
        }
      }

      volume = lx * ly * lz;
      totalArea = 2 * (lx * ly + lx * lz + ly * lz);
      var diag = Math.hypot(lx, ly, lz);
      metricsLatex = 'V = ' + fmt(volume, 2) + ' \\;\\cdot\\; A_t = ' + fmt(totalArea, 2) + ' \\;\\cdot\\; D = ' + fmt(diag, 2);
      eulerInfo = 'Poliedro • V = 8 • A = 12 • F = 6 (Euler: 8−12+6 = 2)';
    } else if (o.type === 'prism') {
      var sides = Math.max(3, Math.min(12, Math.round(o.sides || 6)));
      var rad = o.r || 2.0;
      var h = o.h || 3.0;
      var base = [];
      for (var s = 0; s < sides; s++) {
        var a0 = (s / sides) * Math.PI * 2;
        base.push({ x: rad * Math.cos(a0), y: rad * Math.sin(a0), z: 0 });
      }
      addFace(base, 1.12);
      for (var be = 0; be < sides; be++) addEdge(base[be], base[(be + 1) % sides], '#0f172a', 1.4);

      var foldAng = u * (Math.PI * 0.5);
      var firstQuad = null;
      for (var s2 = 0; s2 < sides; s2++) {
        var pA = base[s2], pB = base[(s2 + 1) % sides];
        var edgeDir = vSub(pB, pA);
        var quad = [pA, pB, { x: pB.x, y: pB.y, z: h }, { x: pA.x, y: pA.y, z: h }].map(function (pt) {
          return rotateAroundAxis(pt, pA, edgeDir, foldAng);
        });
        if (s2 === 0) firstQuad = quad;
        addFace(quad, 0.92);
        for (var qk = 0; qk < 4; qk++) addEdge(quad[qk], quad[(qk + 1) % 4], '#0f172a', 1.3);
      }

      if (firstQuad) {
        var thA = firstQuad[3], thB = firstQuad[2];
        var tDir = vSub(thB, thA);
        var topPts = base.map(function (pt) { return { x: pt.x, y: pt.y, z: h }; })
          .map(function (pt) { return rotateAroundAxis(pt, base[0], vSub(base[1], base[0]), foldAng); })
          .map(function (pt) { return rotateAroundAxis(pt, thA, tDir, foldAng); });
        addFace(topPts, 0.85);
        for (var te = 0; te < topPts.length; te++) addEdge(topPts[te], topPts[(te + 1) % topPts.length], '#0f172a', 1.3);
      }

      if (u < 0.04) {
        addEdge({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: h }, '#dc2626', 1.4, true);
        addDim({ x: 0.25, y: 0, z: h * 0.5 }, 'h=' + fmtPlain(h, 2), '#dc2626');
      }

      var sideLen = 2 * rad * Math.sin(Math.PI / sides);
      var ab = 0.5 * sides * sideLen * (rad * Math.cos(Math.PI / sides));
      var al = sides * sideLen * h;
      volume = ab * h;
      totalArea = 2 * ab + al;
      metricsLatex = 'V = ' + fmt(volume, 2) + ' \\;\\cdot\\; A_b = ' + fmt(ab, 2) + ' \\;\\cdot\\; A_t = ' + fmt(totalArea, 2);
      eulerInfo = 'Poliedro • V = ' + (2 * sides) + ' • A = ' + (3 * sides) + ' • F = ' + (sides + 2);
    } else if (o.type === 'pyramid') {
      var pSides = Math.max(3, Math.min(12, Math.round(o.sides || 4)));
      var pRad = o.r || 2.3;
      var pH = o.h || 3.2;
      var pBase = [];
      for (var ps = 0; ps < pSides; ps++) {
        var pa0 = (ps / pSides) * Math.PI * 2 + (pSides === 4 ? Math.PI / 4 : 0);
        pBase.push({ x: pRad * Math.cos(pa0), y: pRad * Math.sin(pa0), z: 0 });
      }
      addFace(pBase, 1.15);
      for (var pbe = 0; pbe < pSides; pbe++) addEdge(pBase[pbe], pBase[(pbe + 1) % pSides], '#0f172a', 1.4);

      var apothemBase = pRad * Math.cos(Math.PI / pSides);
      var dihedral = Math.PI - Math.atan2(pH, apothemBase);
      var foldP = u * dihedral;
      var apex = { x: 0, y: 0, z: pH };
      for (var pf = 0; pf < pSides; pf++) {
        var qA = pBase[pf], qB = pBase[(pf + 1) % pSides];
        var dirP = vSub(qB, qA);
        var tri = [qA, qB, apex].map(function (pt) {
          return rotateAroundAxis(pt, qA, dirP, foldP);
        });
        addFace(tri, 0.94);
        for (var tk = 0; tk < 3; tk++) addEdge(tri[tk], tri[(tk + 1) % 3], '#0f172a', 1.35);
      }

      if (u < 0.04) {
        addEdge({ x: 0, y: 0, z: 0 }, apex, '#dc2626', 1.5, true);
        addPt({ x: 0, y: 0, z: 0 }, '#dc2626', 3.5, '');
        addDim({ x: 0.22, y: 0, z: pH * 0.5 }, 'h=' + fmtPlain(pH, 2), '#dc2626');
      }

      var sLen = 2 * pRad * Math.sin(Math.PI / pSides);
      var pAb = 0.5 * pSides * sLen * apothemBase;
      var pApothem = Math.hypot(pH, apothemBase);
      var pAl = 0.5 * pSides * sLen * pApothem;
      volume = (pAb * pH) / 3;
      totalArea = pAb + pAl;
      metricsLatex = 'V = ' + fmt(volume, 2) + ' \\;\\cdot\\; A_b = ' + fmt(pAb, 2) + ' \\;\\cdot\\; A_t = ' + fmt(totalArea, 2);
      eulerInfo = 'Poliedro • V = ' + (pSides + 1) + ' • A = ' + (2 * pSides) + ' • F = ' + (pSides + 1);
    } else if (o.type === 'cylinder') {
      var cr = o.r || 1.6, ch = o.h || 3.2;
      var cAb = Math.PI * cr * cr;
      var cAl = 2 * Math.PI * cr * ch;
      volume = cAb * ch;
      totalArea = 2 * cAb + cAl;
      metricsLatex = 'V = ' + fmt(volume, 2) + ' \\;\\cdot\\; A_l = ' + fmt(cAl, 2) + ' \\;\\cdot\\; A_t = ' + fmt(totalArea, 2);
      eulerInfo = 'Corpo redondo • Base circular (r = ' + fmtPlain(cr, 2) + ', h = ' + fmtPlain(ch, 2) + ')';

      if (u < 0.02) {
        // Renderizador dedicado SUAVE de cilindro (zero costuras, base traseira tracejada!)
        specials.push({ kind: 'cylinder', center: { x: ox, y: oy, z: oz }, r: cr, h: ch, color: color, alpha: baseAlpha });
        addDim({ x: cr * 0.5, y: 0, z: -0.15 }, 'r=' + fmtPlain(cr, 2), '#059669');
        addDim({ x: 0.2, y: 0, z: ch * 0.5 }, 'h=' + fmtPlain(ch, 2), '#dc2626');
      } else {
        // Planificação animada suave
        var segs = 48;
        var bot = [];
        for (var ci = 0; ci < segs; ci++) {
          var ca = (ci / segs) * Math.PI * 2;
          bot.push({ x: cr * Math.cos(ca), y: cr * Math.sin(ca), z: 0 });
        }
        addFace(bot, 1.08);
        for (var ce = 0; ce < segs; ce++) addEdge(bot[ce], bot[(ce + 1) % segs], '#0f172a', 1.2);
        var stripA = [], stripB = [];
        for (var si2 = 0; si2 <= segs; si2++) {
          var sFrac = (si2 / segs) - 0.5;
          var theta = sFrac * Math.PI * 2;
          var arcLen = sFrac * (2 * Math.PI * cr);
          var px2 = (cr * Math.sin(theta)) * (1 - u) + arcLen * u;
          var py2 = (cr * Math.cos(theta)) * (1 - u) + cr * u;
          stripA.push({ x: px2, y: py2, z: 0 });
          stripB.push({ x: px2, y: py2, z: ch });
        }
        for (var q = 0; q < segs; q++) addFace([stripA[q], stripA[q + 1], stripB[q + 1], stripB[q]], 0.72);
        addEdge(stripA[0], stripB[0], '#0f172a', 1.3);
        addEdge(stripA[segs], stripB[segs], '#0f172a', 1.3);
        for (var qe = 0; qe < segs; qe++) {
          addEdge(stripB[qe], stripB[qe + 1], '#0f172a', 1.15);
          addEdge(stripA[qe], stripA[qe + 1], '#0f172a', 1.1);
        }
        var topCap = bot.map(function (pt) { return { x: pt.x, y: pt.y + 2 * cr * u, z: ch * (1 - u) }; });
        addFace(topCap, 0.92);
        for (var tce = 0; tce < segs; tce++) addEdge(topCap[tce], topCap[(tce + 1) % segs], '#0f172a', 1.15);
      }
    } else if (o.type === 'cone') {
      var kr = o.r || 2.0, kh = o.h || 3.6;
      var kg = Math.hypot(kr, kh);
      var kAb = Math.PI * kr * kr;
      var kAl = Math.PI * kr * kg;
      volume = (kAb * kh) / 3;
      totalArea = kAb + kAl;
      metricsLatex = 'V = ' + fmt(volume, 2) + ' \\;\\cdot\\; g = ' + fmt(kg, 2) + ' \\;\\cdot\\; A_t = ' + fmt(totalArea, 2);
      eulerInfo = 'Corpo redondo • Geratriz g = ' + fmtPlain(kg, 2) + ' • Ângulo do setor θ = ' + fmtPlain((2 * Math.PI * kr / kg) * 180 / Math.PI, 1) + '°';
      if (u < 0.02) {
        specials.push({ kind: 'cone', center: { x: ox, y: oy, z: oz }, r: kr, h: kh, color: color, alpha: baseAlpha });
        addDim({ x: kr * 0.5, y: 0, z: -0.15 }, 'r=' + fmtPlain(kr, 2), '#059669');
        addDim({ x: 0.22, y: 0, z: kh * 0.45 }, 'h=' + fmtPlain(kh, 2), '#dc2626');
      } else {
        // Planificação animada do cone: base circular em z=0 + setor circular de raio g desenrolando!
        var kSegs = 40;
        var kBase = [];
        for (var ki = 0; ki < kSegs; ki++) {
          var ka = (ki / kSegs) * Math.PI * 2;
          kBase.push({ x: kr * Math.cos(ka), y: kr * Math.sin(ka), z: 0 });
        }
        addFace(kBase, 1.08);
        for (var kbe = 0; kbe < kSegs; kbe++) addEdge(kBase[kbe], kBase[(kbe + 1) % kSegs], '#0f172a', 1.2);

        var secAngTotal = (2 * Math.PI * kr) / kg; // radianos do setor planificado
        var apexFlat = { x: 0, y: kr + kg, z: 0 };
        var apexCone = { x: 0, y: 0, z: kh };
        var apexCur = {
          x: apexCone.x * (1 - u) + apexFlat.x * u,
          y: apexCone.y * (1 - u) + apexFlat.y * u,
          z: apexCone.z * (1 - u) + apexFlat.z * u
        };
        var arcPts = [];
        for (var ks = 0; ks <= kSegs; ks++) {
          var sf = (ks / kSegs) - 0.5;
          var thC = sf * Math.PI * 2;
          var cPt = { x: kr * Math.sin(thC), y: kr * Math.cos(thC), z: 0 };
          var phi = sf * secAngTotal;
          var fPt = { x: apexFlat.x + kg * Math.sin(phi), y: apexFlat.y - kg * Math.cos(phi), z: 0 };
          arcPts.push({
            x: cPt.x * (1 - u) + fPt.x * u,
            y: cPt.y * (1 - u) + fPt.y * u,
            z: cPt.z * (1 - u) + fPt.z * u
          });
        }
        for (var kq = 0; kq < kSegs; kq++) {
          addFace([apexCur, arcPts[kq], arcPts[kq + 1]], 0.78);
          addEdge(arcPts[kq], arcPts[kq + 1], '#0f172a', 1.15);
        }
        addEdge(apexCur, arcPts[0], '#0f172a', 1.35);
        addEdge(apexCur, arcPts[kSegs], '#0f172a', 1.35);
        addDim({ x: apexCur.x, y: apexCur.y + 0.25, z: apexCur.z + 0.15 }, 'g=' + fmtPlain(kg, 2), '#dc2626');
      }
    } else if (o.type === 'sphere') {
      var sr = o.r || 2.2;
      volume = (4 / 3) * Math.PI * sr * sr * sr;
      totalArea = 4 * Math.PI * sr * sr;
      metricsLatex = 'V = ' + fmt(volume, 2) + ' \\;\\cdot\\; A = ' + fmt(totalArea, 2);
      eulerInfo = 'Esfera • Raio r = ' + fmtPlain(sr, 2);
      // Renderizador dedicado fotorrealista com gradiente especular e elipses reais!
      specials.push({ kind: 'sphere', center: { x: ox, y: oy, z: oz + sr * 0 }, r: sr, color: color, alpha: baseAlpha });
      addDim({ x: sr * 0.5, y: 0, z: 0.16 }, 'r=' + fmtPlain(sr, 2), '#dc2626');
    }

    o.metricsLatex = metricsLatex;
    o.eulerInfo = eulerInfo;
    o._volume = volume;
    o._totalArea = totalArea;
    return { faces: faces, edges: edges, points: points, dimLabels: dimLabels, specials: specials };
  }

  /* ---------------- Controlador 3D ---------------- */
  function Lab3DViewport(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.width = 800;
    this.height = 600;
    this.dpr = Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));

    // Câmera: isométrica verdadeira por padrão
    this.yaw = -Math.PI / 4;
    this.pitch = Math.atan(1 / Math.sqrt(2));
    this.ortho = false;
    this.viewName = 'iso';
    this.panX = 0;
    this.panY = 0;
    this.distance = 16;
    this.scale = 68;
    this.showGrid = true;
    this.showAxes = true;
    this.showDims = true;
    this.sliceEnabled = false;
    this.sliceZ = 1.5;
    this.autoRotate = false;
    this.autoRotId = null;
    this.projectorMode = false;
    this.objects = [];
    this._setupEvents();
    this.resize();
  }

  Lab3DViewport.prototype.resize = function () {
    var parent = this.canvas.parentElement;
    if (!parent) return;
    var rect = parent.getBoundingClientRect();
    this.width = Math.max(200, Math.round(rect.width));
    this.height = Math.max(200, Math.round(rect.height));
    this.dpr = Math.max(1, Math.min(2.5, global.devicePixelRatio || 1));
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = this.width + 'px';
    this.canvas.style.height = this.height + 'px';
    this.render();
  };

  Lab3DViewport.prototype.setView = function (preset) {
    this.viewName = preset;
    this.panX = 0; this.panY = 0;
    if (preset === 'iso') {
      this.ortho = false;
      this.yaw = -Math.PI / 4;
      this.pitch = Math.atan(1 / Math.sqrt(2));
    } else if (preset === 'front') {
      // Vista Frontal EXATA (plano XZ): X direita (→), Z cima (↑)
      this.ortho = true;
      this.yaw = 0;
      this.pitch = 0;
    } else if (preset === 'top') {
      // Vista Superior EXATA (plano XY): X direita (→), Y cima (↑)
      this.ortho = true;
      this.yaw = 0;
      this.pitch = Math.PI / 2;
    } else if (preset === 'side') {
      // Vista Lateral Direita EXATA (plano YZ): Y direita (→), Z cima (↑)
      this.ortho = true;
      this.yaw = -Math.PI / 2;
      this.pitch = 0;
    }
    this.render();
  };

  Lab3DViewport.prototype.zoomBy = function (factor) {
    this.scale = Math.max(6, Math.min(600, this.scale * factor));
    this.render();
  };

  Lab3DViewport.prototype.resetView = function () {
    this.scale = 68;
    this.setView('iso');
  };

  Lab3DViewport.prototype.setAutoRotate = function (on) {
    this.autoRotate = !!on;
    var self = this;
    if (this.autoRotate && !this.autoRotId) {
      this.ortho = false;
      var step = function () {
        if (!self.autoRotate) { self.autoRotId = null; return; }
        self.yaw += 0.009;
        self.render();
        self.autoRotId = requestAnimationFrame(step);
      };
      this.autoRotId = requestAnimationFrame(step);
    } else if (!this.autoRotate && this.autoRotId) {
      cancelAnimationFrame(this.autoRotId);
      this.autoRotId = null;
    }
  };

  Lab3DViewport.prototype.project = function (pt) {
    // Casos ortográficos exatos (frente XZ, topo XY, lateral YZ) — zero erro de sinal!
    if (this.ortho && this.viewName === 'front') {
      return { x: this.width * 0.5 + this.panX + pt.x * this.scale, y: this.height * 0.62 + this.panY - pt.z * this.scale, depth: pt.y };
    }
    if (this.ortho && this.viewName === 'top') {
      return { x: this.width * 0.5 + this.panX + pt.x * this.scale, y: this.height * 0.5 + this.panY - pt.y * this.scale, depth: -pt.z };
    }
    if (this.ortho && this.viewName === 'side') {
      return { x: this.width * 0.5 + this.panX + pt.y * this.scale, y: this.height * 0.62 + this.panY - pt.z * this.scale, depth: -pt.x };
    }

    var cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    var cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    var x1 = pt.x * cy - pt.y * sy;
    var y1 = pt.x * sy + pt.y * cy;
    var z1 = pt.z;

    var rx = x1;
    var ry = y1 * sp - z1 * cp;
    var depth = y1 * cp + z1 * sp + this.distance;
    var persp = this.distance / Math.max(2, depth);
    return {
      x: this.width * 0.5 + this.panX + rx * this.scale * persp,
      y: this.height * 0.56 + this.panY + ry * this.scale * persp,
      depth: depth,
      persp: persp
    };
  };

  Lab3DViewport.prototype._setupEvents = function () {
    var self = this;
    var dragMode = null, lx = 0, ly = 0;

    this.canvas.addEventListener('pointerdown', function (ev) {
      dragMode = (ev.shiftKey || ev.button === 1 || ev.button === 2) ? 'pan' : 'orbit';
      lx = ev.clientX; ly = ev.clientY;
      self.canvas.setPointerCapture(ev.pointerId);
      self.canvas.style.cursor = 'grabbing';
    });
    this.canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    this.canvas.addEventListener('pointermove', function (ev) {
      if (!dragMode) return;
      var dx = ev.clientX - lx, dy = ev.clientY - ly;
      lx = ev.clientX; ly = ev.clientY;
      if (dragMode === 'pan') {
        self.panX += dx; self.panY += dy;
      } else {
        if (self.ortho) {
          self.ortho = false;
          self.viewName = 'free';
        }
        self.yaw += dx * 0.008;
        self.pitch = Math.max(-Math.PI / 2 + 0.04, Math.min(Math.PI / 2 - 0.04, self.pitch + dy * 0.008));
      }
      self.render();
    });
    var end = function () { dragMode = null; self.canvas.style.cursor = 'grab'; };
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);
    this.canvas.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      if (ev.ctrlKey || ev.metaKey || ev.deltaMode !== 0 || (Math.abs(ev.deltaX) === 0 && Math.abs(ev.deltaY) >= 40)) {
        var clampedD = Math.max(-60, Math.min(60, ev.deltaY));
        var z3d = (ev.deltaMode === 0 && (ev.ctrlKey || ev.metaKey))
          ? Math.exp(-clampedD * 0.0095)
          : (ev.deltaY < 0 ? 1.07 : 1 / 1.07);
        self.zoomBy(z3d);
      } else {
        self.panX -= ev.deltaX * 0.7;
        self.panY -= ev.deltaY * 0.7;
        self.render();
      }
    }, { passive: false });
  };

  /* ---------------- Renderizadores Suaves: Esfera, Cilindro, Cone ---------------- */
  Lab3DViewport.prototype._drawSphereSmooth = function (ctx, sp) {
    var c = this.project(sp.center);
    var pScale = c.persp || 1;
    var rPx = Math.max(4, sp.r * this.scale * pScale);
    var rgb = hexToRgb(sp.color);

    // 1) Corpo esférico com sombreamento especular radial realista
    var gx = c.x - rPx * 0.34, gy = c.y - rPx * 0.34;
    var grad = ctx.createRadialGradient(gx, gy, rPx * 0.06, c.x, c.y, rPx);
    grad.addColorStop(0, 'rgba(255,255,255,0.92)');
    grad.addColorStop(0.28, 'rgba(' + Math.min(255, rgb[0] + 65) + ',' + Math.min(255, rgb[1] + 65) + ',' + Math.min(255, rgb[2] + 65) + ',0.78)');
    grad.addColorStop(0.75, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.68)');
    grad.addColorStop(1, 'rgba(' + Math.round(rgb[0] * 0.45) + ',' + Math.round(rgb[1] * 0.45) + ',' + Math.round(rgb[2] * 0.45) + ',0.80)');

    ctx.save();
    ctx.beginPath();
    ctx.arc(c.x, c.y, rPx, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = this.projectorMode ? 2.4 : 1.7;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    // 2) Equador e meridiano com detecção de frente/trás (tracejado atrás, contínuo na frente!)
    var drawGreatCircle = function (self, fnPt, col) {
      var steps = 64;
      for (var i = 0; i < steps; i++) {
        var t1 = (i / steps) * Math.PI * 2;
        var t2 = ((i + 1) / steps) * Math.PI * 2;
        var p1 = self.project(fnPt(t1));
        var p2 = self.project(fnPt(t2));
        var isBack = ((p1.depth + p2.depth) * 0.5) > c.depth;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = col;
        ctx.lineWidth = isBack ? 1.0 : 1.45;
        ctx.setLineDash(isBack ? [4, 4] : []);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };

    var cx = sp.center.x, cy = sp.center.y, cz = sp.center.z, sr = sp.r;
    drawGreatCircle(this, function (t) { return { x: cx + sr * Math.cos(t), y: cy + sr * Math.sin(t), z: cz }; }, 'rgba(15,23,42,0.55)');
    drawGreatCircle(this, function (t) { return { x: cx + sr * Math.cos(t), y: cy, z: cz + sr * Math.sin(t) }; }, 'rgba(15,23,42,0.32)');

    // 3) Raio r tracejado + centro
    var pr = this.project({ x: cx + sr, y: cy, z: cz });
    ctx.beginPath();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 1.8;
    ctx.moveTo(c.x, c.y); ctx.lineTo(pr.x, pr.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(c.x, c.y, 3.6, 0, Math.PI * 2); ctx.fillStyle = '#dc2626'; ctx.fill();
    ctx.restore();
  };

  Lab3DViewport.prototype._drawCylinderSmooth = function (ctx, sp) {
    var segs = 64;
    var cx = sp.center.x, cy = sp.center.y, cz = sp.center.z, r = sp.r, h = sp.h;
    var rgb = hexToRgb(sp.color);
    var pBot = [], pTop = [];
    for (var i = 0; i <= segs; i++) {
      var t = (i / segs) * Math.PI * 2;
      pBot.push(this.project({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t), z: cz }));
      pTop.push(this.project({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t), z: cz + h }));
    }
    var cBot = this.project({ x: cx, y: cy, z: cz });
    var cTop = this.project({ x: cx, y: cy, z: cz + h });

    ctx.save();
    // 1) Base inferior preenchida suave
    ctx.beginPath();
    for (var b = 0; b <= segs; b++) { if (b === 0) ctx.moveTo(pBot[b].x, pBot[b].y); else ctx.lineTo(pBot[b].x, pBot[b].y); }
    ctx.closePath();
    ctx.fillStyle = 'rgba(' + Math.round(rgb[0] * 0.85) + ',' + Math.round(rgb[1] * 0.85) + ',' + Math.round(rgb[2] * 0.85) + ',0.38)';
    ctx.fill();

    // 2) Encontra extremos laterais da silhueta para gradiente contínuo
    var minI = 0, maxI = 0;
    for (var k = 1; k < segs; k++) {
      if (pBot[k].x < pBot[minI].x) minI = k;
      if (pBot[k].x > pBot[maxI].x) maxI = k;
    }
    var grad = ctx.createLinearGradient(pBot[minI].x, cBot.y, pBot[maxI].x, cBot.y);
    grad.addColorStop(0, 'rgba(' + Math.round(rgb[0] * 0.55) + ',' + Math.round(rgb[1] * 0.55) + ',' + Math.round(rgb[2] * 0.55) + ',0.68)');
    grad.addColorStop(0.32, 'rgba(' + Math.min(255, rgb[0] + 75) + ',' + Math.min(255, rgb[1] + 75) + ',' + Math.min(255, rgb[2] + 75) + ',0.62)');
    grad.addColorStop(0.75, 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.60)');
    grad.addColorStop(1, 'rgba(' + Math.round(rgb[0] * 0.45) + ',' + Math.round(rgb[1] * 0.45) + ',' + Math.round(rgb[2] * 0.45) + ',0.70)');

    // Desenha corpo lateral (frente)
    ctx.fillStyle = grad;
    for (var j = 0; j < segs; j++) {
      ctx.beginPath();
      ctx.moveTo(pBot[j].x, pBot[j].y);
      ctx.lineTo(pBot[j + 1].x, pBot[j + 1].y);
      ctx.lineTo(pTop[j + 1].x, pTop[j + 1].y);
      ctx.lineTo(pTop[j].x, pTop[j].y);
      ctx.closePath();
      ctx.fill();
    }

    // 3) Tampa superior nítida
    ctx.beginPath();
    for (var tp = 0; tp <= segs; tp++) { if (tp === 0) ctx.moveTo(pTop[tp].x, pTop[tp].y); else ctx.lineTo(pTop[tp].x, pTop[tp].y); }
    ctx.closePath();
    ctx.fillStyle = 'rgba(' + Math.min(255, rgb[0] + 50) + ',' + Math.min(255, rgb[1] + 50) + ',' + Math.min(255, rgb[2] + 50) + ',0.68)';
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = this.projectorMode ? 2.1 : 1.5;
    ctx.stroke();

    // 4) Base inferior com frente sólida / trás tracejada
    for (var bi = 0; bi < segs; bi++) {
      var isBack = ((pBot[bi].depth + pBot[bi + 1].depth) * 0.5) > cBot.depth;
      ctx.beginPath();
      ctx.moveTo(pBot[bi].x, pBot[bi].y);
      ctx.lineTo(pBot[bi + 1].x, pBot[bi + 1].y);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = isBack ? 1.15 : 1.55;
      ctx.setLineDash(isBack ? [5, 4] : []);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // 5) Geratrizes da silhueta esquerda e direita
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = this.projectorMode ? 2.1 : 1.5;
    ctx.beginPath();
    ctx.moveTo(pBot[minI].x, pBot[minI].y); ctx.lineTo(pTop[minI].x, pTop[minI].y);
    ctx.moveTo(pBot[maxI].x, pBot[maxI].y); ctx.lineTo(pTop[maxI].x, pTop[maxI].y);
    ctx.stroke();

    // 6) Guias: altura h (vermelha) e raio r (verde)
    var pr = this.project({ x: cx + r, y: cy, z: cz });
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cBot.x, cBot.y); ctx.lineTo(cTop.x, cTop.y); ctx.stroke();
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cBot.x, cBot.y); ctx.lineTo(pr.x, pr.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  };

  Lab3DViewport.prototype._drawConeSmooth = function (ctx, sp) {
    var segs = 64;
    var cx = sp.center.x, cy = sp.center.y, cz = sp.center.z, r = sp.r, h = sp.h;
    var rgb = hexToRgb(sp.color);
    var pBot = [];
    for (var i = 0; i <= segs; i++) {
      var t = (i / segs) * Math.PI * 2;
      pBot.push(this.project({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t), z: cz }));
    }
    var cBot = this.project({ x: cx, y: cy, z: cz });
    var apex = this.project({ x: cx, y: cy, z: cz + h });

    var minI = 0, maxI = 0;
    for (var k = 1; k < segs; k++) {
      if (pBot[k].x < pBot[minI].x) minI = k;
      if (pBot[k].x > pBot[maxI].x) maxI = k;
    }

    ctx.save();
    // Base inferior
    ctx.beginPath();
    for (var b = 0; b <= segs; b++) { if (b === 0) ctx.moveTo(pBot[b].x, pBot[b].y); else ctx.lineTo(pBot[b].x, pBot[b].y); }
    ctx.closePath();
    ctx.fillStyle = 'rgba(' + Math.round(rgb[0] * 0.8) + ',' + Math.round(rgb[1] * 0.8) + ',' + Math.round(rgb[2] * 0.8) + ',0.38)';
    ctx.fill();

    // Superfície lateral com gradiente suave
    var grad = ctx.createLinearGradient(pBot[minI].x, cBot.y, pBot[maxI].x, cBot.y);
    grad.addColorStop(0, 'rgba(' + Math.round(rgb[0] * 0.55) + ',' + Math.round(rgb[1] * 0.55) + ',' + Math.round(rgb[2] * 0.55) + ',0.68)');
    grad.addColorStop(0.35, 'rgba(' + Math.min(255, rgb[0] + 75) + ',' + Math.min(255, rgb[1] + 75) + ',' + Math.min(255, rgb[2] + 75) + ',0.62)');
    grad.addColorStop(1, 'rgba(' + Math.round(rgb[0] * 0.45) + ',' + Math.round(rgb[1] * 0.45) + ',' + Math.round(rgb[2] * 0.45) + ',0.72)');
    ctx.fillStyle = grad;
    for (var j = 0; j < segs; j++) {
      ctx.beginPath();
      ctx.moveTo(pBot[j].x, pBot[j].y);
      ctx.lineTo(pBot[j + 1].x, pBot[j + 1].y);
      ctx.lineTo(apex.x, apex.y);
      ctx.closePath();
      ctx.fill();
    }

    // Borda da base (frente sólida, trás tracejada)
    for (var bi = 0; bi < segs; bi++) {
      var isBack = ((pBot[bi].depth + pBot[bi + 1].depth) * 0.5) > cBot.depth;
      ctx.beginPath();
      ctx.moveTo(pBot[bi].x, pBot[bi].y);
      ctx.lineTo(pBot[bi + 1].x, pBot[bi + 1].y);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = isBack ? 1.15 : 1.55;
      ctx.setLineDash(isBack ? [5, 4] : []);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Geratrizes externas
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = this.projectorMode ? 2.1 : 1.5;
    ctx.beginPath();
    ctx.moveTo(pBot[minI].x, pBot[minI].y); ctx.lineTo(apex.x, apex.y);
    ctx.moveTo(pBot[maxI].x, pBot[maxI].y); ctx.lineTo(apex.x, apex.y);
    ctx.stroke();

    // Guias: altura h e raio r
    var pr = this.project({ x: cx + r, y: cy, z: cz });
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cBot.x, cBot.y); ctx.lineTo(apex.x, apex.y); ctx.stroke();
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cBot.x, cBot.y); ctx.lineTo(pr.x, pr.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  };

  /* ---------------- Seção Plana Horizontal z = k ---------------- */
  function computeCrossSection(o, zK) {
    if (!o || o.visible === false || !isFinite(zK)) return null;
    var ox = o.px || 0, oy = o.py || 0, oz = o.pz || 0;
    var dz = zK - oz;
    var EPS = 1e-6;
    var regPolyPts = function (n, R) {
      var pts = [];
      for (var i = 0; i < n; i++) {
        var ang = (i / n) * Math.PI * 2;
        pts.push({ x: ox + R * Math.cos(ang), y: oy + R * Math.sin(ang), z: zK });
      }
      return pts;
    };
    var circlePts = function (R) {
      var segs = 64;
      var pts = [];
      for (var i = 0; i < segs; i++) {
        var ang = (i / segs) * Math.PI * 2;
        pts.push({ x: ox + R * Math.cos(ang), y: oy + R * Math.sin(ang), z: zK });
      }
      return pts;
    };

    if (o.type === 'cube') {
      var a = o.a || 3;
      if (dz < -EPS || dz > a + EPS) return null;
      var ha = a * 0.5;
      return {
        kind: 'Quadrado',
        pts: [
          { x: ox - ha, y: oy - ha, z: zK }, { x: ox + ha, y: oy - ha, z: zK },
          { x: ox + ha, y: oy + ha, z: zK }, { x: ox - ha, y: oy + ha, z: zK }
        ],
        area: a * a,
        perimeter: 4 * a,
        descLatex: '\\text{Cubo: quadrado } ' + fmt(a, 2) + ' \\times ' + fmt(a, 2) + ' \\Rightarrow A = ' + fmt(a * a, 2)
      };
    }
    if (o.type === 'box') {
      var bx = o.a || 4, by = o.b || 2.5, bz = o.c || 2;
      if (dz < -EPS || dz > bz + EPS) return null;
      var hbx = bx * 0.5, hby = by * 0.5;
      return {
        kind: 'Retângulo',
        pts: [
          { x: ox - hbx, y: oy - hby, z: zK }, { x: ox + hbx, y: oy - hby, z: zK },
          { x: ox + hbx, y: oy + hby, z: zK }, { x: ox - hbx, y: oy + hby, z: zK }
        ],
        area: bx * by,
        perimeter: 2 * (bx + by),
        descLatex: '\\text{Paralelepípedo: retâng. } ' + fmt(bx, 2) + ' \\times ' + fmt(by, 2) + ' \\Rightarrow A = ' + fmt(bx * by, 2)
      };
    }
    if (o.type === 'prism') {
      var n = Math.max(3, Math.min(12, Math.round(o.sides || 5)));
      var rp = o.r || 1.8, hp = o.h || 3.2;
      if (dz < -EPS || dz > hp + EPS) return null;
      var sp = 2 * rp * Math.sin(Math.PI / n);
      var ap = 0.5 * n * rp * rp * Math.sin((2 * Math.PI) / n);
      return {
        kind: 'Polígono (' + n + ' lados)',
        pts: regPolyPts(n, rp),
        area: ap,
        perimeter: n * sp,
        descLatex: '\\text{Prisma (' + n + '): } A = ' + fmt(ap, 2) + ',\\; P = ' + fmt(n * sp, 2)
      };
    }
    if (o.type === 'pyramid') {
      var np = Math.max(3, Math.min(12, Math.round(o.sides || 4)));
      var rpy = o.r || 2.1, hpy = o.h || 3.4;
      if (dz < -EPS || dz > hpy + EPS) return null;
      var ratio = Math.max(0, 1 - dz / hpy);
      var rCut = rpy * ratio;
      var spy = 2 * rCut * Math.sin(Math.PI / np);
      var apy = 0.5 * np * rCut * rCut * Math.sin((2 * Math.PI) / np);
      return {
        kind: rCut < 1e-4 ? 'Ponto (vértice)' : 'Polígono (' + np + ' lados)',
        pts: regPolyPts(np, rCut),
        area: apy,
        perimeter: np * spy,
        descLatex: '\\text{Pirâmide (' + np + '): } A = ' + fmt(apy, 2) + ',\\; P = ' + fmt(np * spy, 2)
      };
    }
    if (o.type === 'cylinder') {
      var rc = o.r || 1.6, hc = o.h || 3.4;
      if (dz < -EPS || dz > hc + EPS) return null;
      return {
        kind: 'Círculo',
        pts: circlePts(rc),
        area: Math.PI * rc * rc,
        perimeter: 2 * Math.PI * rc,
        descLatex: '\\text{Cilindro: círculo } r = ' + fmt(rc, 2) + ' \\Rightarrow A = ' + fmt(Math.PI * rc * rc, 2)
      };
    }
    if (o.type === 'cone') {
      var rco = o.r || 1.9, hco = o.h || 3.6;
      if (dz < -EPS || dz > hco + EPS) return null;
      var rCutCo = rco * Math.max(0, 1 - dz / hco);
      return {
        kind: rCutCo < 1e-4 ? 'Ponto (vértice)' : 'Círculo',
        pts: circlePts(rCutCo),
        area: Math.PI * rCutCo * rCutCo,
        perimeter: 2 * Math.PI * rCutCo,
        descLatex: '\\text{Cone: círculo } r = ' + fmt(rCutCo, 2) + ' \\Rightarrow A = ' + fmt(Math.PI * rCutCo * rCutCo, 2)
      };
    }
    if (o.type === 'sphere') {
      var rs = o.r || 2.1;
      var rem = rs * rs - dz * dz;
      if (rem < -EPS) return null;
      var rCutS = Math.sqrt(Math.max(0, rem));
      return {
        kind: rCutS < 1e-4 ? 'Ponto (polo)' : 'Círculo',
        pts: circlePts(rCutS),
        area: Math.PI * rCutS * rCutS,
        perimeter: 2 * Math.PI * rCutS,
        descLatex: '\\text{Esfera: círculo } r = ' + fmt(rCutS, 2) + ' \\Rightarrow A = ' + fmt(Math.PI * rCutS * rCutS, 2)
      };
    }
    if (o.type === 'surface') {
      var cSegs = computeSurfaceContourSegments(o, zK);
      if (!cSegs.length) return null;
      return {
        kind: 'Curva de nível',
        pts: [],
        segments: cSegs,
        area: 0,
        perimeter: 0,
        descLatex: '\\text{Superfície: curva de nível em } z = ' + zK.toFixed(2).replace('.', '{,}') + '\\;(' + cSegs.length + '\\text{ segs})'
      };
    }
    return null;
  }

  /* ---------------- Renderização Principal ---------------- */
  Lab3DViewport.prototype.render = function () {
    var ctx = this.ctx;
    var w = this.width, h = this.height;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = '#FAFAFA';
    ctx.fillRect(0, 0, w, h);

    // Grade conforme a vista ativa
    if (this.showGrid) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var g = -6; g <= 6; g++) {
        var a1, a2, b1, b2;
        if (this.ortho && this.viewName === 'front') {
          a1 = this.project({ x: g, y: 0, z: -2 }); a2 = this.project({ x: g, y: 0, z: 6 });
          b1 = this.project({ x: -6, y: 0, z: g }); b2 = this.project({ x: 6, y: 0, z: g });
        } else if (this.ortho && this.viewName === 'side') {
          a1 = this.project({ x: 0, y: g, z: -2 }); a2 = this.project({ x: 0, y: g, z: 6 });
          b1 = this.project({ x: 0, y: -6, z: g }); b2 = this.project({ x: 0, y: 6, z: g });
        } else {
          a1 = this.project({ x: g, y: -6, z: 0 }); a2 = this.project({ x: g, y: 6, z: 0 });
          b1 = this.project({ x: -6, y: g, z: 0 }); b2 = this.project({ x: 6, y: g, z: 0 });
        }
        ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y);
        ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y);
      }
      ctx.stroke();
    }

    if (this.showAxes) {
      var axes = [
        { to: { x: 6, y: 0, z: 0 }, from: { x: -5.5, y: 0, z: 0 }, color: '#dc2626', lbl: 'x' },
        { to: { x: 0, y: 6, z: 0 }, from: { x: 0, y: -5.5, z: 0 }, color: '#059669', lbl: 'y' },
        { to: { x: 0, y: 0, z: 5.8 }, from: { x: 0, y: 0, z: -1.5 }, color: '#2563eb', lbl: 'z' }
      ];
      axes.forEach(function (ax) {
        if (this.ortho && this.viewName === 'front' && ax.lbl === 'y') return;
        if (this.ortho && this.viewName === 'top' && ax.lbl === 'z') return;
        if (this.ortho && this.viewName === 'side' && ax.lbl === 'x') return;
        var p1 = this.project(ax.from), p2 = this.project(ax.to);
        ctx.strokeStyle = ax.color;
        ctx.lineWidth = this.projectorMode ? 2.4 : 1.75;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        ctx.fillStyle = ax.color;
        ctx.font = 'italic 700 ' + (this.projectorMode ? 16 : 13.5) + 'px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        var lx = Math.max(12, Math.min(w - 18, p2.x + 6));
        var ly = Math.max(42, Math.min(h - 18, p2.y - 4));
        ctx.fillText(ax.lbl, lx, ly);
      }, this);
    }

    // Badge indicando a vista ortográfica/3D atual
    var vBadge = this.ortho
      ? (this.viewName === 'front' ? 'Vista Frontal (XZ) — Ortográfica'
        : (this.viewName === 'top' ? 'Vista Superior (XY) — Ortográfica' : 'Vista Lateral (YZ) — Ortográfica'))
      : (this.viewName === 'iso' ? 'Vista Isométrica 3D' : 'Câmera Livre 3D');
    ctx.font = '700 11.5px -apple-system, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(vBadge, 56, 18);

    // Coleta malhas, especiais, arestas, pontos e rótulos de medida
    var drawFaces = [], drawEdges = [], drawPoints = [], drawDims = [], drawSpecials = [];
    for (var i = 0; i < this.objects.length; i++) {
      var obj = this.objects[i];
      if (obj.visible === false) continue;
      var mesh = buildObjectGeometry(obj);
      mesh.specials.forEach(function (sp) {
        var cp = this.project(sp.center);
        drawSpecials.push({ sp: sp, depth: cp.depth });
      }, this);
      mesh.faces.forEach(function (f) {
        var projPts = f.pts.map(this.project, this);
        var avgDepth = projPts.reduce(function (s, p) { return s + p.depth; }, 0) / projPts.length;
        var light = 1.0;
        if (f.pts.length >= 3) {
          var n = vNorm(vCross(vSub(f.pts[1], f.pts[0]), vSub(f.pts[2], f.pts[0])));
          light = 0.72 + 0.35 * Math.abs(vDot(n, vNorm({ x: 0.4, y: -0.5, z: 0.8 })));
        }
        drawFaces.push({ pts: projPts, depth: avgDepth, color: f.color, alpha: f.alpha, light: light, stroke: f.stroke });
      }, this);
      mesh.edges.forEach(function (e) {
        drawEdges.push({ a: this.project(e.a), b: this.project(e.b), color: e.color, width: e.width, dash: e.dash, arrow: e.arrow });
      }, this);
      mesh.points.forEach(function (p) {
        var pp = this.project(p);
        drawPoints.push({ x: pp.x, y: pp.y, color: p.color, r: p.r, label: p.label });
      }, this);
      mesh.dimLabels.forEach(function (d) {
        var dp = this.project(d.pt);
        drawDims.push({ x: dp.x, y: dp.y, text: d.text, color: d.color });
      }, this);
    }

    // Ordena e desenha faces planas
    drawFaces.sort(function (a, b) { return b.depth - a.depth; });
    drawFaces.forEach(function (f) {
      var rgb = hexToRgb(f.color);
      var r = Math.min(255, Math.round(rgb[0] * f.light));
      var g = Math.min(255, Math.round(rgb[1] * f.light));
      var b = Math.min(255, Math.round(rgb[2] * f.light));
      ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + f.alpha + ')';
      ctx.beginPath();
      for (var k = 0; k < f.pts.length; k++) {
        if (k === 0) ctx.moveTo(f.pts[k].x, f.pts[k].y);
        else ctx.lineTo(f.pts[k].x, f.pts[k].y);
      }
      ctx.closePath();
      ctx.fill();
      if (f.stroke) {
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    });

    // Ordena e desenha corpos redondos suaves
    drawSpecials.sort(function (a, b) { return b.depth - a.depth; });
    drawSpecials.forEach(function (it) {
      if (it.sp.kind === 'sphere') this._drawSphereSmooth(ctx, it.sp);
      else if (it.sp.kind === 'cylinder') this._drawCylinderSmooth(ctx, it.sp);
      else if (it.sp.kind === 'cone') this._drawConeSmooth(ctx, it.sp);
    }, this);

    // Arestas e vetores
    drawEdges.forEach(function (e) {
      ctx.save();
      ctx.strokeStyle = e.color || '#0f172a';
      ctx.lineWidth = (e.width || 1.4) + (this.projectorMode ? 0.8 : 0);
      if (e.dash) ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();
      ctx.restore();
      if (e.arrow) {
        var ang = Math.atan2(e.b.y - e.a.y, e.b.x - e.a.x);
        ctx.fillStyle = e.color || '#2563eb';
        ctx.beginPath();
        ctx.moveTo(e.b.x, e.b.y);
        ctx.lineTo(e.b.x - 10 * Math.cos(ang - 0.35), e.b.y - 10 * Math.sin(ang - 0.35));
        ctx.lineTo(e.b.x - 10 * Math.cos(ang + 0.35), e.b.y - 10 * Math.sin(ang + 0.35));
        ctx.closePath(); ctx.fill();
      }
    }, this);

    // Pontos
    drawPoints.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r + (this.projectorMode ? 1.5 : 0), 0, Math.PI * 2);
      ctx.fillStyle = p.color; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      if (p.label) {
        ctx.font = '700 ' + (this.projectorMode ? 14 : 12) + 'px -apple-system, sans-serif';
        ctx.strokeStyle = 'rgba(250,250,250,0.94)'; ctx.lineWidth = 3.5;
        ctx.strokeText(p.label, p.x + 8, p.y - 6);
        ctx.fillStyle = p.color; ctx.fillText(p.label, p.x + 8, p.y - 6);
      }
    }, this);

    // Rótulos de medidas didáticas
    if (this.showDims) {
      ctx.font = '700 ' + (this.projectorMode ? 13 : 11.5) + 'px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      drawDims.forEach(function (d) {
        ctx.strokeStyle = 'rgba(250,250,250,0.95)';
        ctx.lineWidth = 4;
        ctx.strokeText(d.text, d.x, d.y);
        ctx.fillStyle = d.color;
        ctx.fillText(d.text, d.x, d.y);
      });
    }

    // Plano horizontal de corte z = k + seções destacadas
    if (this.sliceEnabled) {
      var zk = this.sliceZ;
      var planeCorners = [
        this.project({ x: -5.2, y: -5.2, z: zk }),
        this.project({ x: 5.2, y: -5.2, z: zk }),
        this.project({ x: 5.2, y: 5.2, z: zk }),
        this.project({ x: -5.2, y: 5.2, z: zk })
      ];
      ctx.save();
      ctx.fillStyle = 'rgba(6, 182, 212, 0.13)';
      ctx.strokeStyle = 'rgba(14, 116, 144, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (var pi = 0; pi < planeCorners.length; pi++) {
        if (pi === 0) ctx.moveTo(planeCorners[pi].x, planeCorners[pi].y);
        else ctx.lineTo(planeCorners[pi].x, planeCorners[pi].y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      var pLbl = this.project({ x: 4.9, y: -4.8, z: zk });
      ctx.font = '700 ' + (this.projectorMode ? 14 : 12) + 'px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = '#0e7490';
      ctx.textAlign = 'right';
      ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 3.5;
      ctx.strokeText('z = ' + fmtPlain(zk, 2), pLbl.x, pLbl.y - 6);
      ctx.fillText('z = ' + fmtPlain(zk, 2), pLbl.x, pLbl.y - 6);

      // Destaca a seção exata (ou curva de nível) em cada objeto interceptado
      for (var si = 0; si < this.objects.length; si++) {
        var cs = computeCrossSection(this.objects[si], zk);
        if (!cs) continue;
        if (cs.segments && cs.segments.length) {
          ctx.beginPath();
          for (var csi = 0; csi < cs.segments.length; csi++) {
            var pa = this.project(cs.segments[csi][0]);
            var pb = this.project(cs.segments[csi][1]);
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
          }
          ctx.strokeStyle = '#0e7490';
          ctx.lineWidth = this.projectorMode ? 3.2 : 2.6;
          ctx.stroke();
          continue;
        }
        if (!cs.pts.length) continue;
        var sPts = cs.pts.map(this.project, this);
        ctx.beginPath();
        for (var q = 0; q < sPts.length; q++) {
          if (q === 0) ctx.moveTo(sPts[q].x, sPts[q].y);
          else ctx.lineTo(sPts[q].x, sPts[q].y);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(8, 145, 178, 0.36)';
        ctx.fill();
        ctx.strokeStyle = '#0e7490';
        ctx.lineWidth = this.projectorMode ? 3 : 2.3;
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  Lab3DViewport.prototype.exportPNG = function (filename, scaleOverride) {
    var scale = Math.max(1, Math.min(4, Number(scaleOverride) || this.dpr || 2));
    var out = document.createElement('canvas');
    out.width = Math.round(this.width * scale);
    out.height = Math.round(this.height * scale);
    var octx = out.getContext('2d');
    octx.drawImage(this.canvas, 0, 0, out.width, out.height);
    octx.scale(scale, scale);
    octx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    octx.fillStyle = 'rgba(71, 85, 105, 0.72)';
    octx.textAlign = 'right';
    octx.textBaseline = 'bottom';
    octx.fillText('CMAT - Prof. Pedro Ivo Brasil', this.width - 12, this.height - 10);
    var a = document.createElement('a');
    a.download = filename || 'lab-grafico-3d-cmat.png';
    a.href = out.toDataURL('image/png');
    a.click();
  };

  global.CMAT_LAB_3D = {
    Viewport: Lab3DViewport,
    buildObjectGeometry: buildObjectGeometry,
    computeCrossSection: computeCrossSection
  };
})(window);
