/* =========================================================================
   CMAT — Lab Gráfico CMAT (Motor de Geometria Dinâmica Reativa)
   100% offline • Padrão IIFE (funciona em file:// e PWA)
   - Grafo de dependências (DAG) com recomputação topológica segura
   - Primitivas Etapa 1: Ponto livre, Ponto na interseção, Ponto médio,
     Segmento, Reta, Semirreta, Paralela, Perpendicular, Mediatriz, Bissetriz,
     Polígono, Círculo, Ângulo, Medida.
   - Registro extensível para transformações geométricas da Etapa 2.
   ========================================================================= */
(function (global) {
  'use strict';

  var EPS = 1e-8;
  var ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var DEFAULT_COLORS = ['#1d4ed8', '#dc2626', '#059669', '#7c3aed', '#ea580c', '#0891b2', '#be185d'];

  var seq = 1;
  function makeId(prefix) {
    return (prefix || 'g') + '_' + (seq++) + '_' + Math.random().toString(36).slice(2, 6);
  }

  function syncSeq(objects) {
    for (var i = 0; i < (objects || []).length; i++) {
      var m = String(objects[i].id || '').match(/_(\d+)_/);
      if (m) {
        var n = parseInt(m[1], 10);
        if (n >= seq) seq = n + 1;
      }
    }
  }

  function nextPointLabel(objects) {
    var used = {};
    for (var i = 0; i < objects.length; i++) {
      if (isPointLike(objects[i]) && objects[i].label) used[objects[i].label] = true;
    }
    for (var k = 0; k < 20; k++) {
      var suffix = k === 0 ? '' : String(k);
      for (var j = 0; j < ALPHABET.length; j++) {
        var name = ALPHABET[j] + suffix;
        if (!used[name]) return name;
      }
    }
    return 'P' + (objects.length + 1);
  }

  function isPointLike(o) {
    return o && (
      o.type === 'point' ||
      o.type === 'midpoint' ||
      o.type === 'intersection' ||
      o.type === 'point_on_object' ||
      (o.computed && o.computed.renderAs === 'point')
    );
  }

  function isLinearLike(o) {
    return o && (
      o.type === 'line' ||
      o.type === 'segment' ||
      o.type === 'ray' ||
      o.type === 'parallel' ||
      o.type === 'perpendicular' ||
      o.type === 'perp_bisector' ||
      o.type === 'angle_bisector'
    );
  }

  function dist(ax, ay, bx, by) {
    return Math.hypot(bx - ax, by - ay);
  }

  function fmt(v, dec) {
    if (!isFinite(v)) return '—';
    var d = typeof dec === 'number' ? dec : 2;
    if (Math.abs(v) < 1e-6) v = 0;
    var s = v.toFixed(d);
    if (d > 0) s = s.replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('.', '{,}');
  }

  function fmtFixed(v, dec) {
    if (!isFinite(v)) return '—';
    var d = typeof dec === 'number' ? dec : 2;
    if (Math.abs(v) < 1e-6) v = 0;
    return v.toFixed(d).replace('.', '{,}');
  }

  /* ---------------- Formatação de equações em LaTeX ---------------- */
  function formatLinearEquation(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    if (Math.hypot(dx, dy) < EPS) return '\\text{indefinida}';
    if (Math.abs(dx) < 1e-7) {
      return 'x = ' + fmt(x1, 2);
    }
    var m = dy / dx;
    var n = y1 - m * x1;
    var parts = [];
    if (Math.abs(m) < 1e-6) {
      return 'y = ' + fmt(n, 2);
    }
    if (Math.abs(m - 1) < 1e-6) parts.push('x');
    else if (Math.abs(m + 1) < 1e-6) parts.push('-x');
    else parts.push(fmt(m, 2) + 'x');

    if (Math.abs(n) >= 1e-6) {
      parts.push((n > 0 ? ' + ' : ' - ') + fmt(Math.abs(n), 2));
    }
    return 'y = ' + parts.join('');
  }

  function formatCircleEquation(h, k, r) {
    var termX = Math.abs(h) < 1e-6 ? 'x^2' : '(x ' + (h > 0 ? '- ' : '+ ') + fmt(Math.abs(h), 2) + ')^2';
    var termY = Math.abs(k) < 1e-6 ? 'y^2' : '(y ' + (k > 0 ? '- ' : '+ ') + fmt(Math.abs(k), 2) + ')^2';
    return termX + ' + ' + termY + ' = ' + fmt(r * r, 2);
  }

  /* ---------------- Interseções analíticas ---------------- */
  function lineFromObj(o) {
    if (!o || o.defined === false || !o.computed) return null;
    var c = o.computed;
    var dx = c.x2 - c.x1;
    var dy = c.y2 - c.y1;
    if (Math.hypot(dx, dy) < EPS) return null;
    return { x1: c.x1, y1: c.y1, x2: c.x2, y2: c.y2, dx: dx, dy: dy, type: o.type };
  }

  function pointOnLinearBound(px, py, l) {
    var lenSq = l.dx * l.dx + l.dy * l.dy;
    if (lenSq < EPS) return false;
    var t = ((px - l.x1) * l.dx + (py - l.y1) * l.dy) / lenSq;
    if (l.type === 'segment') return t >= -1e-5 && t <= 1 + 1e-5;
    if (l.type === 'ray') return t >= -1e-5;
    return true;
  }

  function intersectTwoObjects(a, b) {
    if (!a || !b || a.defined === false || b.defined === false) return [];
    var la = isLinearLike(a) ? lineFromObj(a) : null;
    var lb = isLinearLike(b) ? lineFromObj(b) : null;

    // Reta x Reta
    if (la && lb) {
      var denom = la.dx * lb.dy - la.dy * lb.dx;
      if (Math.abs(denom) < 1e-9) return [];
      var t = ((lb.x1 - la.x1) * lb.dy - (lb.y1 - la.y1) * lb.dx) / denom;
      var ix = la.x1 + t * la.dx;
      var iy = la.y1 + t * la.dy;
      if (pointOnLinearBound(ix, iy, la) && pointOnLinearBound(ix, iy, lb)) {
        return [{ x: ix, y: iy }];
      }
      return [];
    }

    // Reta x Círculo
    if ((la && b.type === 'circle') || (lb && a.type === 'circle')) {
      var l = la || lb;
      var circ = a.type === 'circle' ? a : b;
      var cc = circ.computed;
      if (!cc || cc.r < EPS) return [];
      var fx = l.x1 - cc.cx;
      var fy = l.y1 - cc.cy;
      var A = l.dx * l.dx + l.dy * l.dy;
      var B = 2 * (fx * l.dx + fy * l.dy);
      var C = fx * fx + fy * fy - cc.r * cc.r;
      var disc = B * B - 4 * A * C;
      if (disc < -1e-7) return [];
      var sd = Math.sqrt(Math.max(0, disc));
      var ts = sd < 1e-7 ? [-B / (2 * A)] : [(-B - sd) / (2 * A), (-B + sd) / (2 * A)];
      var out = [];
      for (var i = 0; i < ts.length; i++) {
        var px = l.x1 + ts[i] * l.dx;
        var py = l.y1 + ts[i] * l.dy;
        if (pointOnLinearBound(px, py, l)) out.push({ x: px, y: py });
      }
      return out;
    }

    // Círculo x Círculo
    if (a.type === 'circle' && b.type === 'circle') {
      var c1 = a.computed, c2 = b.computed;
      if (!c1 || !c2 || c1.r < EPS || c2.r < EPS) return [];
      var d = dist(c1.cx, c1.cy, c2.cx, c2.cy);
      if (d < EPS || d > c1.r + c2.r + 1e-7 || d < Math.abs(c1.r - c2.r) - 1e-7) return [];
      var aLen = (c1.r * c1.r - c2.r * c2.r + d * d) / (2 * d);
      var hSq = Math.max(0, c1.r * c1.r - aLen * aLen);
      var h = Math.sqrt(hSq);
      var xm = c1.cx + (aLen * (c2.cx - c1.cx)) / d;
      var ym = c1.cy + (aLen * (c2.cy - c1.cy)) / d;
      var rx = -(c2.cy - c1.cy) * (h / d);
      var ry = (c2.cx - c1.cx) * (h / d);
      if (h < 1e-6) return [{ x: xm, y: ym }];
      return [
        { x: xm + rx, y: ym + ry },
        { x: xm - rx, y: ym - ry }
      ];
    }

    return [];
  }

  /* ---------------- Dependências e recomputação topológica ---------------- */
  function getParents(o) {
    if (!o) return [];
    if (o.type === 'point') return [];
    if (o.type === 'midpoint' || o.type === 'segment' || o.type === 'line' || o.type === 'ray' || o.type === 'perp_bisector' || o.type === 'vector' || o.type === 'regular_polygon') {
      return [o.p1, o.p2];
    }
    if (o.type === 'circle3') return [o.p1, o.p2, o.p3];
    if (o.type === 'point_on_object') return o.target ? [o.target] : [];
    if (o.type === 'intersection') return [o.o1, o.o2];
    if (o.type === 'parallel' || o.type === 'perpendicular') return [o.ref, o.through];
    if (o.type === 'angle_bisector' || o.type === 'angle') return [o.p1, o.vertex, o.p3];
    if (o.type === 'polygon') return o.points ? o.points.slice() : [];
    if (o.type === 'circle') return [o.center, o.rim];
    if (o.type === 'measure') return o.target ? [o.target] : [];
    if (o.type === 'transform') {
      var list = [o.source];
      if (o.ref) list.push(o.ref);
      return list;
    }
    return [];
  }

  function applyTransformPt(pt, kind, refObj, o) {
    if (!pt) return null;
    if (kind === 'reflect_point' && refObj && refObj.computed) {
      return { x: 2 * refObj.computed.x - pt.x, y: 2 * refObj.computed.y - pt.y };
    }
    if (kind === 'reflect_line' && refObj && isLinearLike(refObj) && refObj.computed) {
      var l = lineFromObj(refObj);
      if (!l) return null;
      var len2 = l.dx * l.dx + l.dy * l.dy;
      var t = ((pt.x - l.x1) * l.dx + (pt.y - l.y1) * l.dy) / len2;
      var fx = l.x1 + t * l.dx;
      var fy = l.y1 + t * l.dy;
      return { x: 2 * fx - pt.x, y: 2 * fy - pt.y };
    }
    if (kind === 'rotate' && refObj && refObj.computed) {
      var rad = ((typeof o.angleDeg === 'number' ? o.angleDeg : 90) * Math.PI) / 180;
      var cs = Math.cos(rad), sn = Math.sin(rad);
      var dx = pt.x - refObj.computed.x;
      var dy = pt.y - refObj.computed.y;
      return { x: refObj.computed.x + dx * cs - dy * sn, y: refObj.computed.y + dx * sn + dy * cs };
    }
    if (kind === 'homothety' && refObj && refObj.computed) {
      var k = typeof o.factor === 'number' ? o.factor : 2;
      return {
        x: refObj.computed.x + k * (pt.x - refObj.computed.x),
        y: refObj.computed.y + k * (pt.y - refObj.computed.y)
      };
    }
    return null;
  }

  function computeSingle(o, byId) {
    o.defined = false;
    o.computed = null;

    var getP = function (id) {
      var p = byId[id];
      return (p && p.defined && p.computed && isFinite(p.computed.x)) ? p.computed : null;
    };

    switch (o.type) {
      case 'point': {
        o.defined = isFinite(o.x) && isFinite(o.y);
        o.computed = { x: o.x, y: o.y };
        o.latex = (o.label || 'P') + ' = \\left(' + fmt(o.x, 2) + ',\\; ' + fmt(o.y, 2) + '\\right)';
        break;
      }
      case 'midpoint': {
        var mp1 = getP(o.p1), mp2 = getP(o.p2);
        if (!mp1 || !mp2) { o.latex = (o.label || 'M') + ' = \\text{indef.}'; break; }
        var mx = (mp1.x + mp2.x) * 0.5;
        var my = (mp1.y + mp2.y) * 0.5;
        o.defined = true;
        o.computed = { x: mx, y: my };
        var n1 = byId[o.p1].label || 'P1', n2 = byId[o.p2].label || 'P2';
        o.latex = (o.label || 'M') + ' = \\text{PM}(' + n1 + n2 + ') = \\left(' + fmt(mx, 2) + ',\\; ' + fmt(my, 2) + '\\right)';
        break;
      }
      case 'intersection': {
        var oa = byId[o.o1], ob = byId[o.o2];
        var pts = intersectTwoObjects(oa, ob);
        var idx = o.index || 0;
        if (pts.length > idx) {
          o.defined = true;
          o.computed = { x: pts[idx].x, y: pts[idx].y };
          o.latex = (o.label || 'I') + ' = \\left(' + fmt(pts[idx].x, 2) + ',\\; ' + fmt(pts[idx].y, 2) + '\\right)';
        } else {
          o.latex = (o.label || 'I') + ' = \\varnothing';
        }
        break;
      }
      case 'segment': {
        var sp1 = getP(o.p1), sp2 = getP(o.p2);
        if (!sp1 || !sp2) break;
        var slen = dist(sp1.x, sp1.y, sp2.x, sp2.y);
        o.defined = true;
        o.computed = { x1: sp1.x, y1: sp1.y, x2: sp2.x, y2: sp2.y, length: slen };
        var sn1 = byId[o.p1].label || 'A', sn2 = byId[o.p2].label || 'B';
        o.latex = '\\overline{' + sn1 + sn2 + '} = ' + fmtFixed(slen, 2);
        break;
      }
      case 'vector': {
        var vp1 = getP(o.p1), vp2 = getP(o.p2);
        if (!vp1 || !vp2) break;
        var vx = vp2.x - vp1.x, vy = vp2.y - vp1.y;
        var vlen = Math.hypot(vx, vy);
        o.defined = true;
        o.computed = { x1: vp1.x, y1: vp1.y, x2: vp2.x, y2: vp2.y, vx: vx, vy: vy, length: vlen };
        o.latex = '\\vec{' + (o.label || 'v') + '} = \\left(' + fmt(vx, 2) + ',\\; ' + fmt(vy, 2) + '\\right) \\;(\\|\\vec{' + (o.label || 'v') + '}\\| = ' + fmtFixed(vlen, 2) + ')';
        break;
      }
      case 'regular_polygon': {
        var rCenter = getP(o.p1), rVert = getP(o.p2);
        if (!rCenter || !rVert) break;
        var rRad = dist(rCenter.x, rCenter.y, rVert.x, rVert.y);
        if (rRad < EPS) break;
        var nSides = Math.max(3, Math.min(20, Math.round(o.sides || 6)));
        var startA = Math.atan2(rVert.y - rCenter.y, rVert.x - rCenter.x);
        var rVerts = [];
        for (var si = 0; si < nSides; si++) {
          var sa = startA + (si / nSides) * Math.PI * 2;
          rVerts.push({ x: rCenter.x + rRad * Math.cos(sa), y: rCenter.y + rRad * Math.sin(sa) });
        }
        var sideL = 2 * rRad * Math.sin(Math.PI / nSides);
        var rPer = nSides * sideL;
        var rArea = 0.5 * nSides * rRad * rRad * Math.sin((2 * Math.PI) / nSides);
        o.defined = true;
        o.computed = { renderAs: 'polygon', vertices: rVerts, perimeter: rPer, area: rArea, sides: nSides };
        o.latex = '\\text{Pol. Reg.}(' + nSides + '):\\; A = ' + fmtFixed(rArea, 2) + ',\\; P = ' + fmtFixed(rPer, 2);
        break;
      }
      case 'circle3': {
        var cA = getP(o.p1), cB = getP(o.p2), cC = getP(o.p3);
        if (!cA || !cB || !cC) break;
        var dDen = 2 * (cA.x * (cB.y - cC.y) + cB.x * (cC.y - cA.y) + cC.x * (cA.y - cB.y));
        if (Math.abs(dDen) < 1e-7) break;
        var a2 = cA.x * cA.x + cA.y * cA.y;
        var b2 = cB.x * cB.x + cB.y * cB.y;
        var c2 = cC.x * cC.x + cC.y * cC.y;
        var cx3 = (a2 * (cB.y - cC.y) + b2 * (cC.y - cA.y) + c2 * (cA.y - cB.y)) / dDen;
        var cy3 = (a2 * (cC.x - cB.x) + b2 * (cA.x - cC.x) + c2 * (cB.x - cA.x)) / dDen;
        var cr3 = dist(cx3, cy3, cA.x, cA.y);
        o.defined = true;
        o.computed = { renderAs: 'circle', cx: cx3, cy: cy3, r: cr3, circumference: 2 * Math.PI * cr3, area: Math.PI * cr3 * cr3 };
        o.latex = formatCircleEquation(cx3, cy3, cr3) + ' \\; (r = ' + fmtFixed(cr3, 2) + ')';
        break;
      }
      case 'point_on_object': {
        var host = byId[o.target];
        if (!host || !host.defined || !host.computed) break;
        var tParam = typeof o.t === 'number' ? o.t : 0.5;
        var pox = 0, poy = 0;
        if (host.type === 'segment' || isLinearLike(host)) {
          pox = host.computed.x1 + tParam * (host.computed.x2 - host.computed.x1);
          poy = host.computed.y1 + tParam * (host.computed.y2 - host.computed.y1);
        } else if (host.type === 'circle' || host.type === 'circle3') {
          pox = host.computed.cx + host.computed.r * Math.cos(tParam);
          poy = host.computed.cy + host.computed.r * Math.sin(tParam);
        } else break;
        o.defined = true;
        o.computed = { x: pox, y: poy };
        o.latex = (o.label || 'S') + ' = \\left(' + fmt(pox, 2) + ',\\; ' + fmt(poy, 2) + '\\right)';
        break;
      }
      case 'line': {
        var lp1 = getP(o.p1), lp2 = getP(o.p2);
        if (!lp1 || !lp2 || dist(lp1.x, lp1.y, lp2.x, lp2.y) < EPS) break;
        o.defined = true;
        o.computed = { x1: lp1.x, y1: lp1.y, x2: lp2.x, y2: lp2.y };
        var ln1 = byId[o.p1].label || 'A', ln2 = byId[o.p2].label || 'B';
        o.latex = '\\overleftrightarrow{' + ln1 + ln2 + '}:\\; ' + formatLinearEquation(lp1.x, lp1.y, lp2.x, lp2.y);
        break;
      }
      case 'ray': {
        var rp1 = getP(o.p1), rp2 = getP(o.p2);
        if (!rp1 || !rp2 || dist(rp1.x, rp1.y, rp2.x, rp2.y) < EPS) break;
        o.defined = true;
        o.computed = { x1: rp1.x, y1: rp1.y, x2: rp2.x, y2: rp2.y };
        var rn1 = byId[o.p1].label || 'A', rn2 = byId[o.p2].label || 'B';
        o.latex = '\\overrightarrow{' + rn1 + rn2 + '}:\\; ' + formatLinearEquation(rp1.x, rp1.y, rp2.x, rp2.y);
        break;
      }
      case 'parallel': {
        var refL = lineFromObj(byId[o.ref]);
        var thr = getP(o.through);
        if (!refL || !thr) break;
        o.defined = true;
        o.computed = { x1: thr.x, y1: thr.y, x2: thr.x + refL.dx, y2: thr.y + refL.dy };
        o.latex = '\\parallel:\\; ' + formatLinearEquation(thr.x, thr.y, thr.x + refL.dx, thr.y + refL.dy);
        break;
      }
      case 'perpendicular': {
        var refP = lineFromObj(byId[o.ref]);
        var thrP = getP(o.through);
        if (!refP || !thrP) break;
        o.defined = true;
        o.computed = { x1: thrP.x, y1: thrP.y, x2: thrP.x - refP.dy, y2: thrP.y + refP.dx };
        o.latex = '\\perp:\\; ' + formatLinearEquation(thrP.x, thrP.y, thrP.x - refP.dy, thrP.y + refP.dx);
        break;
      }
      case 'perp_bisector': {
        var bp1 = getP(o.p1), bp2 = getP(o.p2);
        if (!bp1 || !bp2 || dist(bp1.x, bp1.y, bp2.x, bp2.y) < EPS) break;
        var bmx = (bp1.x + bp2.x) * 0.5;
        var bmy = (bp1.y + bp2.y) * 0.5;
        var bdx = bp2.x - bp1.x;
        var bdy = bp2.y - bp1.y;
        o.defined = true;
        o.computed = { x1: bmx, y1: bmy, x2: bmx - bdy, y2: bmy + bdx };
        var bn1 = byId[o.p1].label || 'A', bn2 = byId[o.p2].label || 'B';
        o.latex = '\\text{Med}(' + bn1 + bn2 + '):\\; ' + formatLinearEquation(bmx, bmy, bmx - bdy, bmy + bdx);
        break;
      }
      case 'angle_bisector': {
        var ab1 = getP(o.p1), abv = getP(o.vertex), ab3 = getP(o.p3);
        if (!ab1 || !abv || !ab3) break;
        var d1 = dist(abv.x, abv.y, ab1.x, ab1.y);
        var d3 = dist(abv.x, abv.y, ab3.x, ab3.y);
        if (d1 < EPS || d3 < EPS) break;
        var ux = (ab1.x - abv.x) / d1 + (ab3.x - abv.x) / d3;
        var uy = (ab1.y - abv.y) / d1 + (ab3.y - abv.y) / d3;
        if (Math.hypot(ux, uy) < EPS) {
          // Pontos colineares opostos: perpendicular ao segmento
          ux = -(ab1.y - abv.y) / d1;
          uy = (ab1.x - abv.x) / d1;
        }
        o.defined = true;
        o.computed = { x1: abv.x, y1: abv.y, x2: abv.x + ux, y2: abv.y + uy };
        var vn = byId[o.vertex].label || 'B';
        o.latex = '\\text{Bissetriz}(' + (byId[o.p1].label || 'A') + vn + (byId[o.p3].label || 'C') + '):\\; ' +
          formatLinearEquation(abv.x, abv.y, abv.x + ux, abv.y + uy);
        break;
      }
      case 'polygon': {
        if (!o.points || o.points.length < 3) break;
        var verts = [];
        var labels = '';
        for (var i = 0; i < o.points.length; i++) {
          var vp = getP(o.points[i]);
          if (!vp) { verts = null; break; }
          verts.push(vp);
          labels += (byId[o.points[i]].label || '');
        }
        if (!verts) break;
        var perim = 0;
        var area2 = 0;
        for (var j = 0; j < verts.length; j++) {
          var a = verts[j];
          var b = verts[(j + 1) % verts.length];
          perim += dist(a.x, a.y, b.x, b.y);
          area2 += (a.x * b.y - b.x * a.y);
        }
        var area = Math.abs(area2) * 0.5;
        var prefix = verts.length === 3 ? '\\triangle ' : '';
        var rightTrig = null;
        if (verts.length === 3) {
          var s01 = dist(verts[0].x, verts[0].y, verts[1].x, verts[1].y);
          var s12 = dist(verts[1].x, verts[1].y, verts[2].x, verts[2].y);
          var s20 = dist(verts[2].x, verts[2].y, verts[0].x, verts[0].y);
          var sides = [
            { len: s12, oppIdx: 0, vA: verts[1], vB: verts[2], vOpp: verts[0] },
            { len: s20, oppIdx: 1, vA: verts[2], vB: verts[0], vOpp: verts[1] },
            { len: s01, oppIdx: 2, vA: verts[0], vB: verts[1], vOpp: verts[2] }
          ].sort(function (x, y) { return y.len - x.len; });
          var hyp = sides[0].len, cat1 = sides[1].len, cat2 = sides[2].len;
          if (hyp > EPS && Math.abs(hyp * hyp - (cat1 * cat1 + cat2 * cat2)) <= Math.max(0.05, hyp * hyp * 0.015)) {
            var angDeg = Math.asin(Math.max(0, Math.min(1, cat1 / hyp))) * 180 / Math.PI;
            var rightLbl = byId[o.points[sides[0].oppIdx]].label || '';
            var angLbl = byId[o.points[sides[1].oppIdx]].label || 'α';
            rightTrig = {
              rightVertex: rightLbl,
              angleVertex: angLbl,
              hyp: hyp, opp: cat1, adj: cat2,
              angleDeg: angDeg,
              sen: cat1 / hyp, cos: cat2 / hyp, tg: cat2 > EPS ? cat1 / cat2 : Infinity,
              latex: '\\text{Retângulo em }' + rightLbl + ':\\; ' +
                fmtFixed(hyp, 2) + '^2 \\approx ' + fmtFixed(cat1, 2) + '^2 + ' + fmtFixed(cat2, 2) + '^2' +
                '\\;\\cdot\\; \\operatorname{sen}(' + angLbl + ')=' + fmtFixed(cat1 / hyp, 3) +
                ',\\; \\cos=' + fmtFixed(cat2 / hyp, 3) +
                ',\\; \\operatorname{tg}=' + (cat2 > EPS ? fmtFixed(cat1 / cat2, 3) : '\\nexists')
            };
          }
        }
        o.defined = true;
        o.computed = { vertices: verts, perimeter: perim, area: area, rightTrig: rightTrig };
        o.latex = '\\text{Área}(' + prefix + labels + ') = ' + fmtFixed(area, 2) +
          ' \\;\\cdot\\; P = ' + fmtFixed(perim, 2);
        break;
      }
      case 'circle': {
        var cc = getP(o.center), cr = getP(o.rim);
        if (!cc || !cr) break;
        var rad = dist(cc.x, cc.y, cr.x, cr.y);
        if (rad < EPS) break;
        var circ = 2 * Math.PI * rad;
        var cArea = Math.PI * rad * rad;
        o.defined = true;
        o.computed = { cx: cc.x, cy: cc.y, r: rad, circumference: circ, area: cArea };
        o.latex = formatCircleEquation(cc.x, cc.y, rad) + ' \\; (r = ' + fmtFixed(rad, 2) + ')';
        break;
      }
      case 'angle': {
        var ap1 = getP(o.p1), apv = getP(o.vertex), ap3 = getP(o.p3);
        if (!ap1 || !apv || !ap3) break;
        var v1x = ap1.x - apv.x, v1y = ap1.y - apv.y;
        var v2x = ap3.x - apv.x, v2y = ap3.y - apv.y;
        var m1 = Math.hypot(v1x, v1y), m2 = Math.hypot(v2x, v2y);
        if (m1 < EPS || m2 < EPS) break;
        var dot = (v1x * v2x + v1y * v2y) / (m1 * m2);
        dot = Math.max(-1, Math.min(1, dot));
        var radA = Math.acos(dot);
        var deg = (radA * 180) / Math.PI;
        var ang1 = Math.atan2(v1y, v1x);
        var ang2 = Math.atan2(v2y, v2x);
        var diff = ang2 - ang1;
        while (diff <= -Math.PI) diff += 2 * Math.PI;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        o.defined = true;
        o.computed = {
          vx: apv.x, vy: apv.y,
          ang1: ang1,
          ang2: ang2,
          sweep: diff,
          deg: deg,
          isRight: Math.abs(deg - 90) < 0.08
        };
        var nA = byId[o.p1].label || 'A';
        var nV = byId[o.vertex].label || 'B';
        var nC = byId[o.p3].label || 'C';
        o.latex = '\\angle ' + nA + nV + nC + ' = ' + fmt(deg, 1) + '^\\circ';
        break;
      }
      case 'measure': {
        var tgt = byId[o.target];
        if (!tgt || !tgt.defined || !tgt.computed) break;
        o.defined = true;
        if (tgt.type === 'segment') {
          o.computed = { kind: 'length', value: tgt.computed.length, target: o.target };
          o.latex = 'd = ' + fmtFixed(tgt.computed.length, 2);
        } else if (tgt.type === 'polygon') {
          o.computed = { kind: 'area', value: tgt.computed.area, perimeter: tgt.computed.perimeter, target: o.target };
          o.latex = 'A = ' + fmtFixed(tgt.computed.area, 2) + ',\\; P = ' + fmtFixed(tgt.computed.perimeter, 2);
        } else if (tgt.type === 'circle') {
          o.computed = { kind: 'circle', area: tgt.computed.area, circumference: tgt.computed.circumference, r: tgt.computed.r, target: o.target };
          o.latex = 'A = ' + fmtFixed(tgt.computed.area, 2) + ',\\; C = ' + fmtFixed(tgt.computed.circumference, 2);
        }
        break;
      }
      case 'transform': {
        var src = byId[o.source];
        var refObj = byId[o.ref];
        if (!src || !src.defined || !src.computed || !refObj || !refObj.defined) break;
        var kind = o.kind;
        var tag = kind === 'reflect_line' ? '\\text{Refl.}'
          : (kind === 'reflect_point' ? '\\text{Sim.}'
            : (kind === 'rotate' ? '\\text{Rot.}(' + fmt(o.angleDeg || 90, 0) + '^\\circ)'
              : '\\text{Hom.}(' + fmt(o.factor || 2, 2) + ')'));

        if (isPointLike(src)) {
          var tp = applyTransformPt(src.computed, kind, refObj, o);
          if (!tp) break;
          o.defined = true;
          o.computed = { renderAs: 'point', x: tp.x, y: tp.y };
          o.latex = (o.label || ((src.label || 'P') + "'")) + ' = ' + tag + ' = \\left(' + fmt(tp.x, 2) + ',\\; ' + fmt(tp.y, 2) + '\\right)';
        } else if (src.type === 'segment') {
          var q1 = applyTransformPt({ x: src.computed.x1, y: src.computed.y1 }, kind, refObj, o);
          var q2 = applyTransformPt({ x: src.computed.x2, y: src.computed.y2 }, kind, refObj, o);
          if (!q1 || !q2) break;
          o.defined = true;
          o.computed = { renderAs: 'segment', x1: q1.x, y1: q1.y, x2: q2.x, y2: q2.y, length: dist(q1.x, q1.y, q2.x, q2.y) };
          o.latex = tag + ': \\; d = ' + fmtFixed(o.computed.length, 2);
        } else if (src.type === 'polygon') {
          var tVerts = [];
          for (var vi = 0; vi < src.computed.vertices.length; vi++) {
            var tv = applyTransformPt(src.computed.vertices[vi], kind, refObj, o);
            if (!tv) { tVerts = null; break; }
            tVerts.push(tv);
          }
          if (!tVerts) break;
          var tpPer = 0, tpArea2 = 0;
          for (var vj = 0; vj < tVerts.length; vj++) {
            var va = tVerts[vj], vb = tVerts[(vj + 1) % tVerts.length];
            tpPer += dist(va.x, va.y, vb.x, vb.y);
            tpArea2 += va.x * vb.y - vb.x * va.y;
          }
          o.defined = true;
          o.computed = { renderAs: 'polygon', vertices: tVerts, perimeter: tpPer, area: Math.abs(tpArea2) * 0.5 };
          o.latex = tag + ': \\; \\text{Área} = ' + fmtFixed(o.computed.area, 2);
        } else if (src.type === 'circle') {
          var tc = applyTransformPt({ x: src.computed.cx, y: src.computed.cy }, kind, refObj, o);
          var kScale = kind === 'homothety' ? Math.abs(typeof o.factor === 'number' ? o.factor : 2) : 1;
          var tr = src.computed.r * kScale;
          if (!tc || tr < EPS) break;
          o.defined = true;
          o.computed = { renderAs: 'circle', cx: tc.x, cy: tc.y, r: tr, circumference: 2 * Math.PI * tr, area: Math.PI * tr * tr };
          o.latex = tag + ': \\; r = ' + fmtFixed(tr, 2);
        }
        break;
      }
    }
  }

  function recompute(objects) {
    var byId = {};
    for (var i = 0; i < objects.length; i++) byId[objects[i].id] = objects[i];

    // Ordenação topológica (DFS com detecção de ciclos)
    var state = {}; // 0 = não visitado, 1 = visitando, 2 = pronto
    var order = [];

    function visit(o) {
      if (!o || state[o.id] === 2 || state[o.id] === 1) return;
      state[o.id] = 1;
      var parents = getParents(o);
      for (var p = 0; p < parents.length; p++) {
        if (byId[parents[p]]) visit(byId[parents[p]]);
      }
      state[o.id] = 2;
      order.push(o);
    }

    for (var j = 0; j < objects.length; j++) visit(objects[j]);
    for (var k = 0; k < order.length; k++) computeSingle(order[k], byId);
    return objects;
  }

  function collectDescendants(objects, rootId) {
    var toRemove = {};
    toRemove[rootId] = true;
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < objects.length; i++) {
        var o = objects[i];
        if (toRemove[o.id]) continue;
        var parents = getParents(o);
        for (var p = 0; p < parents.length; p++) {
          if (toRemove[parents[p]]) {
            toRemove[o.id] = true;
            changed = true;
            break;
          }
        }
      }
    }
    return toRemove;
  }

  function deleteCascade(objects, rootId) {
    var toRemove = collectDescendants(objects, rootId);
    return objects.filter(function (o) { return !toRemove[o.id]; });
  }

  function pickColor(index) {
    return DEFAULT_COLORS[index % DEFAULT_COLORS.length];
  }

  function serialize(objects) {
    return objects.map(function (o) {
      var copy = Object.assign({}, o);
      delete copy.computed;
      delete copy.defined;
      delete copy.latex;
      delete copy._tracePts;
      delete copy._animating;
      delete copy._animDir;
      return copy;
    });
  }

  function deserialize(arr) {
    if (!Array.isArray(arr)) return [];
    var out = arr.map(function (o) { return Object.assign({}, o); });
    syncSeq(out);
    recompute(out);
    return out;
  }

  /* ---------------- API Pública ---------------- */
  global.CMAT_LAB_GEOM = {
    makeId: makeId,
    syncSeq: syncSeq,
    nextPointLabel: nextPointLabel,
    isPointLike: isPointLike,
    isLinearLike: isLinearLike,
    lineFromObj: lineFromObj,
    intersectTwoObjects: intersectTwoObjects,
    recompute: recompute,
    deleteCascade: deleteCascade,
    pickColor: pickColor,
    serialize: serialize,
    deserialize: deserialize,
    formatLinearEquation: formatLinearEquation,
    formatCircleEquation: formatCircleEquation,
    dist: dist,
    DEFAULT_COLORS: DEFAULT_COLORS
  };
})(window);
