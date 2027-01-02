/* =========================================================================
   CMAT — Mesa de Desenho Geométrico (Motor Matemático & Snapping)
   100% offline • JavaScript nativo • Zero dependências externas
   - Coordenadas do mundo em unidades canônicas (PX_PER_CM = 40)
   - Interseções analíticas (reta×reta, reta×círculo/arco, círculo×círculo)
   - Prioridade de imã (snapping): ponto/vértice > interseção > ponto médio > malha > curva
   - API pronta para futura camada de construções guiadas e desafios
   ========================================================================= */
(function (global) {
  'use strict';

  var PX_PER_CM = 40;
  var EPS = 1e-6;
  var LABEL_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  var seqId = 1;
  function gerarId(prefixo) {
    return (prefixo || 'obj') + '_' + (seqId++) + '_' + Math.random().toString(36).slice(2, 6);
  }

  function sincronizarSeqId(objetos) {
    if (!Array.isArray(objetos)) return;
    for (var i = 0; i < objetos.length; i++) {
      var id = String(objetos[i].id || '');
      var m = id.match(/_(\d+)_/);
      if (m) {
        var n = parseInt(m[1], 10);
        if (n >= seqId) seqId = n + 1;
      }
    }
  }

  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function distSq(x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    return dx * dx + dy * dy;
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function normAngle(a) {
    var two = Math.PI * 2;
    var r = a % two;
    return r < 0 ? r + two : r;
  }

  function radToDeg(r) {
    return (r * 180) / Math.PI;
  }

  function degToRad(d) {
    return (d * Math.PI) / 180;
  }

  function pxToCm(px) {
    return px / PX_PER_CM;
  }

  function cmToPx(cm) {
    return cm * PX_PER_CM;
  }

  function formatCm(px, casas) {
    var c = typeof casas === 'number' ? casas : 1;
    return (px / PX_PER_CM).toFixed(c).replace('.', ',') + ' cm';
  }

  function formatDeg(deg, casas) {
    var c = typeof casas === 'number' ? casas : 1;
    var val = Math.round(deg * Math.pow(10, c)) / Math.pow(10, c);
    var txt = (c === 0 || Math.abs(val - Math.round(val)) < 1e-9)
      ? String(Math.round(val))
      : val.toFixed(c).replace('.', ',');
    return txt + '°';
  }

  /* Verifica se o ângulo `a` está coberto pelo arco { startAngle, sweepAngle, full } */
  function angleInArc(a, arc, tol) {
    if (!arc || arc.full || Math.abs(arc.sweepAngle) >= Math.PI * 2 - 1e-3) return true;
    var epsA = typeof tol === 'number' ? tol : 0.025;
    var sweep = arc.sweepAngle;
    if (sweep >= 0) {
      var rel = normAngle(a - arc.startAngle);
      return rel <= sweep + epsA || rel >= Math.PI * 2 - epsA;
    } else {
      var relNeg = normAngle(arc.startAngle - a);
      return relNeg <= Math.abs(sweep) + epsA || relNeg >= Math.PI * 2 - epsA;
    }
  }

  /* Próximo rótulo alfabético disponível (A..Z, A1..Z1, ...) */
  function proximoRotuloPonto(objetos) {
    var usados = {};
    for (var i = 0; i < objetos.length; i++) {
      var o = objetos[i];
      if (o.type === 'point' && o.label) usados[o.label] = true;
    }
    for (var k = 0; k < 20; k++) {
      var sufixo = k === 0 ? '' : String(k);
      for (var j = 0; j < LABEL_ALPHABET.length; j++) {
        var nome = LABEL_ALPHABET[j] + sufixo;
        if (!usados[nome]) return nome;
      }
    }
    return 'P' + (objetos.length + 1);
  }

  /* ---------------- Projeção & distância até primitivas ---------------- */

  /* Retorna projeção { x, y, t, dist } de (px, py) em reta/semirreta/segmento */
  function projectOnLinear(px, py, obj) {
    var dx = obj.x2 - obj.x1;
    var dy = obj.y2 - obj.y1;
    var lenSq = dx * dx + dy * dy;
    if (lenSq < EPS) {
      return { x: obj.x1, y: obj.y1, t: 0, dist: dist(px, py, obj.x1, obj.y1) };
    }
    var t = ((px - obj.x1) * dx + (py - obj.y1) * dy) / lenSq;
    if (obj.type === 'segment') t = clamp(t, 0, 1);
    else if (obj.type === 'ray') t = Math.max(0, t);
    var qx = obj.x1 + t * dx;
    var qy = obj.y1 + t * dy;
    return { x: qx, y: qy, t: t, dist: dist(px, py, qx, qy) };
  }

  /* Retorna projeção { x, y, angle, dist } de (px, py) em arco/circunferência */
  function projectOnArc(px, py, arc) {
    var ang = Math.atan2(py - arc.cy, px - arc.cx);
    var r = arc.r;
    if (r < EPS) return null;
    if (angleInArc(ang, arc, 0.01)) {
      var qx = arc.cx + r * Math.cos(ang);
      var qy = arc.cy + r * Math.sin(ang);
      return { x: qx, y: qy, angle: ang, dist: dist(px, py, qx, qy) };
    }
    // Testa extremos do arco
    var a1 = arc.startAngle;
    var a2 = arc.startAngle + arc.sweepAngle;
    var p1x = arc.cx + r * Math.cos(a1), p1y = arc.cy + r * Math.sin(a1);
    var p2x = arc.cx + r * Math.cos(a2), p2y = arc.cy + r * Math.sin(a2);
    var d1 = dist(px, py, p1x, p1y);
    var d2 = dist(px, py, p2x, p2y);
    return d1 <= d2
      ? { x: p1x, y: p1y, angle: a1, dist: d1 }
      : { x: p2x, y: p2y, angle: a2, dist: d2 };
  }

  function distToFreehand(px, py, obj) {
    var pts = obj.points;
    if (!pts || pts.length === 0) return Infinity;
    if (pts.length === 1) return dist(px, py, pts[0].x, pts[0].y);
    var best = Infinity;
    for (var i = 0; i < pts.length - 1; i++) {
      var p = projectOnLinear(px, py, {
        type: 'segment',
        x1: pts[i].x,
        y1: pts[i].y,
        x2: pts[i + 1].x,
        y2: pts[i + 1].y
      });
      if (p.dist < best) best = p.dist;
    }
    return best;
  }

  /* ---------------- Solvers analíticos de interseção ---------------- */

  function isLinear(obj) {
    return obj.type === 'segment' || obj.type === 'line' || obj.type === 'ray';
  }

  function tValido(t, tipo) {
    var tol = 1e-4;
    if (tipo === 'line') return true;
    if (tipo === 'ray') return t >= -tol;
    return t >= -tol && t <= 1 + tol;
  }

  function intersectLinearLinear(a, b) {
    var x1 = a.x1, y1 = a.y1, dx1 = a.x2 - a.x1, dy1 = a.y2 - a.y1;
    var x2 = b.x1, y2 = b.y1, dx2 = b.x2 - b.x1, dy2 = b.y2 - b.y1;
    var denom = dx1 * dy2 - dy1 * dx2;
    if (Math.abs(denom) < 1e-5) return [];
    var t = ((x2 - x1) * dy2 - (y2 - y1) * dx2) / denom;
    var u = ((x2 - x1) * dy1 - (y2 - y1) * dx1) / denom;
    if (!tValido(t, a.type) || !tValido(u, b.type)) return [];
    return [{ x: x1 + t * dx1, y: y1 + t * dy1 }];
  }

  function intersectLinearArc(lin, arc) {
    var dx = lin.x2 - lin.x1;
    var dy = lin.y2 - lin.y1;
    var fx = lin.x1 - arc.cx;
    var fy = lin.y1 - arc.cy;
    var A = dx * dx + dy * dy;
    if (A < EPS || arc.r < EPS) return [];
    var B = 2 * (fx * dx + fy * dy);
    var C = fx * fx + fy * fy - arc.r * arc.r;
    var disc = B * B - 4 * A * C;
    if (disc < -1e-4) return [];
    if (disc < 0) disc = 0;
    var sqrtD = Math.sqrt(disc);
    var ts = disc < 1e-4 ? [-B / (2 * A)] : [(-B - sqrtD) / (2 * A), (-B + sqrtD) / (2 * A)];
    var out = [];
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i];
      if (!tValido(t, lin.type)) continue;
      var ix = lin.x1 + t * dx;
      var iy = lin.y1 + t * dy;
      var ang = Math.atan2(iy - arc.cy, ix - arc.cx);
      if (angleInArc(ang, arc, 0.03)) {
        out.push({ x: ix, y: iy });
      }
    }
    return out;
  }

  function intersectArcArc(a, b) {
    var d = dist(a.cx, a.cy, b.cx, b.cy);
    if (d < 1e-4 || d > a.r + b.r + 1e-3 || d < Math.abs(a.r - b.r) - 1e-3) return [];
    var aa = (a.r * a.r - b.r * b.r + d * d) / (2 * d);
    var hSq = a.r * a.r - aa * aa;
    if (hSq < 0) hSq = 0;
    var h = Math.sqrt(hSq);
    var ux = (b.cx - a.cx) / d;
    var uy = (b.cy - a.cy) / d;
    var px = a.cx + aa * ux;
    var py = a.cy + aa * uy;
    var cand = h < 1e-3
      ? [{ x: px, y: py }]
      : [
          { x: px + h * -uy, y: py + h * ux },
          { x: px - h * -uy, y: py - h * ux }
        ];
    var out = [];
    for (var i = 0; i < cand.length; i++) {
      var p = cand[i];
      var angA = Math.atan2(p.y - a.cy, p.x - a.cx);
      var angB = Math.atan2(p.y - b.cy, p.x - b.cx);
      if (angleInArc(angA, a, 0.03) && angleInArc(angB, b, 0.03)) {
        out.push(p);
      }
    }
    return out;
  }

  /* Calcula pontos notáveis da cena para o imã (snapping) */
  function coletarPontosSnap(objetos, ocultarAux) {
    var lista = [];
    var geom = [];

    function pushUnico(x, y, kind, refId, label) {
      if (!isFinite(x) || !isFinite(y)) return;
      // Evita duplicar exatamente o mesmo ponto no mesmo nível ou inferior
      for (var i = 0; i < lista.length; i++) {
        if (distSq(lista[i].x, lista[i].y, x, y) < 0.8) {
          var prio = { point: 5, endpoint: 4, center: 4, intersection: 3, midpoint: 2 };
          if ((prio[kind] || 1) > (prio[lista[i].kind] || 1)) {
            lista[i].kind = kind;
            if (label) lista[i].label = label;
          }
          return;
        }
      }
      lista.push({ x: x, y: y, kind: kind, refId: refId || null, label: label || '' });
    }

    for (var i = 0; i < objetos.length; i++) {
      var o = objetos[i];
      if (ocultarAux && o.layer === 'aux') continue;
      if (o.type === 'point') {
        pushUnico(o.x, o.y, 'point', o.id, o.label || '');
      } else if (o.type === 'segment') {
        pushUnico(o.x1, o.y1, 'endpoint', o.id);
        pushUnico(o.x2, o.y2, 'endpoint', o.id);
        pushUnico((o.x1 + o.x2) / 2, (o.y1 + o.y2) / 2, 'midpoint', o.id);
        geom.push(o);
      } else if (o.type === 'ray') {
        pushUnico(o.x1, o.y1, 'endpoint', o.id);
        geom.push(o);
      } else if (o.type === 'line') {
        geom.push(o);
      } else if (o.type === 'arc') {
        pushUnico(o.cx, o.cy, 'center', o.id);
        if (!o.full && Math.abs(o.sweepAngle) < Math.PI * 2 - 1e-2) {
          pushUnico(o.cx + o.r * Math.cos(o.startAngle), o.cy + o.r * Math.sin(o.startAngle), 'endpoint', o.id);
          var endA = o.startAngle + o.sweepAngle;
          pushUnico(o.cx + o.r * Math.cos(endA), o.cy + o.r * Math.sin(endA), 'endpoint', o.id);
        }
        geom.push(o);
      } else if (o.type === 'angleMark') {
        pushUnico(o.vx, o.vy, 'endpoint', o.id);
      }
    }

    // Interseções analíticas par-a-par
    for (var a = 0; a < geom.length; a++) {
      for (var b = a + 1; b < geom.length; b++) {
        var oa = geom[a], ob = geom[b];
        var pts = [];
        if (isLinear(oa) && isLinear(ob)) {
          pts = intersectLinearLinear(oa, ob);
        } else if (isLinear(oa) && ob.type === 'arc') {
          pts = intersectLinearArc(oa, ob);
        } else if (oa.type === 'arc' && isLinear(ob)) {
          pts = intersectLinearArc(ob, oa);
        } else if (oa.type === 'arc' && ob.type === 'arc') {
          pts = intersectArcArc(oa, ob);
        }
        for (var p = 0; p < pts.length; p++) {
          pushUnico(pts[p].x, pts[p].y, 'intersection');
        }
      }
    }

    return lista;
  }

  /* Calcula passo de malha de acordo com o papel ativo */
  function snapParaMalha(wx, wy, papel) {
    if (papel === 'quadriculado' || papel === 'pontilhado' || papel === 'cartesiano') {
      var step = PX_PER_CM * 0.5; // 0,5 cm (20 u)
      return { x: Math.round(wx / step) * step, y: Math.round(wy / step) * step, step: step };
    }
    if (papel === 'isometrico') {
      var s = PX_PER_CM * 0.75; // lado do triângulo equilátero = 30 u
      var h = s * Math.sqrt(3) / 2;
      var row = Math.round(wy / h);
      var offset = (Math.abs(row) % 2 === 1) ? s / 2 : 0;
      var gx = Math.round((wx - offset) / s) * s + offset;
      var gy = row * h;
      return { x: gx, y: gy, step: s };
    }
    return null;
  }

  /* Encontra o melhor ponto de snap dentro de `raioMundo` */
  function findSnapPoint(wx, wy, cachePontos, objetos, opcoes) {
    var opts = opcoes || {};
    var raio = opts.radius || 14;
    var best = null;
    var bestScore = Infinity;

    // Prioridade numérica (menor score vence)
    var bonus = { point: 0, endpoint: 0.1, center: 0.1, intersection: 0.15, midpoint: 0.35 };

    if (cachePontos) {
      for (var i = 0; i < cachePontos.length; i++) {
        var pt = cachePontos[i];
        var d = dist(wx, wy, pt.x, pt.y);
        if (d <= raio) {
          var score = d + (bonus[pt.kind] || 0.4) * raio * 0.45;
          if (score < bestScore) {
            bestScore = score;
            best = { x: pt.x, y: pt.y, kind: pt.kind, label: pt.label || '', dist: d };
          }
        }
      }
    }
    if (best) return best;

    // Snap na malha (se ativado)
    if (opts.snapGrid && opts.paper && opts.paper !== 'branco') {
      var g = snapParaMalha(wx, wy, opts.paper);
      if (g) {
        var dg = dist(wx, wy, g.x, g.y);
        if (dg <= raio * 0.85) {
          return { x: g.x, y: g.y, kind: 'grid', label: '', dist: dg };
        }
      }
    }

    // Projeção em arestas/arcos existentes (útil para marcar ponto sobre segmento/circunferência)
    if (opts.allowCurve && objetos) {
      var bestCurve = null;
      var bestCd = raio * 0.72;
      for (var j = 0; j < objetos.length; j++) {
        var o = objetos[j];
        if (opts.hideAux && o.layer === 'aux') continue;
        var proj = null;
        if (isLinear(o)) proj = projectOnLinear(wx, wy, o);
        else if (o.type === 'arc') proj = projectOnArc(wx, wy, o);
        if (proj && proj.dist < bestCd) {
          bestCd = proj.dist;
          bestCurve = { x: proj.x, y: proj.y, kind: 'curve', label: '', dist: proj.dist, refId: o.id };
        }
      }
      if (bestCurve) return bestCurve;
    }

    return null;
  }

  function pointInPolygon(px, py, pts) {
    if (!Array.isArray(pts) || pts.length < 3) return false;
    var inside = false;
    for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      var xi = pts[i].x, yi = pts[i].y;
      var xj = pts[j].x, yj = pts[j].y;
      var intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  /* Hit-test de objeto para Borracha / Selecionar */
  function hitTestObject(wx, wy, objetos, tolMundo, ocultarAux) {
    var tol = tolMundo || 10;
    var best = null;
    var bestD = tol;
    // Varre de cima para baixo (últimos desenhados têm preferência)
    for (var i = objetos.length - 1; i >= 0; i--) {
      var o = objetos[i];
      if (ocultarAux && o.layer === 'aux') continue;
      var d = Infinity;
      if (o.type === 'point') {
        d = dist(wx, wy, o.x, o.y) - 4;
      } else if (isLinear(o)) {
        d = projectOnLinear(wx, wy, o).dist - (o.width || 2) * 0.5;
      } else if (o.type === 'arc') {
        var pa = projectOnArc(wx, wy, o);
        d = pa ? pa.dist - (o.width || 2) * 0.5 : Infinity;
      } else if (o.type === 'polygon' && Array.isArray(o.points) && o.points.length >= 3) {
        var dEdge = Infinity;
        for (var pi = 0; pi < o.points.length; pi++) {
          var pA = o.points[pi];
          var pB = o.points[(pi + 1) % o.points.length];
          var pe = projectOnLinear(wx, wy, { type: 'segment', x1: pA.x, y1: pA.y, x2: pB.x, y2: pB.y });
          if (pe.dist < dEdge) dEdge = pe.dist;
        }
        d = dEdge < tol ? dEdge : (pointInPolygon(wx, wy, o.points) ? tol * 0.6 : Infinity);
      } else if (o.type === 'freehand') {
        d = distToFreehand(wx, wy, o) - (o.width || 2) * 0.5;
      } else if (o.type === 'angleMark') {
        var da = dist(wx, wy, o.vx, o.vy);
        var ang = Math.atan2(wy - o.vy, wx - o.vx);
        if (angleInArc(ang, { startAngle: o.a1, sweepAngle: o.sweep, full: false }, 0.08)) {
          d = Math.abs(da - o.r);
        }
        if (da < o.r * 0.65 && angleInArc(ang, { startAngle: o.a1, sweepAngle: o.sweep, full: false }, 0.08)) {
          d = Math.min(d, 4);
        }
      } else if (o.type === 'text') {
        var w = Math.max(24, String(o.text || '').length * (o.size || 15) * 0.6);
        var h = (o.size || 15) * 1.25;
        if (wx >= o.x - 6 && wx <= o.x + w + 6 && wy >= o.y - h - 4 && wy <= o.y + 8) {
          d = 0;
        }
      }
      if (d < bestD) {
        bestD = d;
        best = o;
      }
    }
    return best;
  }

  /* Deslocamento de um objeto (usado pela ferramenta Selecionar/Mover) */
  function translateObject(o, dx, dy) {
    if (o.type === 'point') {
      if (o.fixed) return;
      o.x += dx;
      o.y += dy;
    } else if (isLinear(o)) {
      o.x1 += dx; o.y1 += dy;
      o.x2 += dx; o.y2 += dy;
    } else if (o.type === 'arc') {
      o.cx += dx; o.cy += dy;
    } else if (o.type === 'polygon' && Array.isArray(o.points)) {
      for (var pp = 0; pp < o.points.length; pp++) {
        o.points[pp].x += dx;
        o.points[pp].y += dy;
      }
    } else if (o.type === 'freehand' && Array.isArray(o.points)) {
      for (var i = 0; i < o.points.length; i++) {
        o.points[i].x += dx;
        o.points[i].y += dy;
      }
    } else if (o.type === 'angleMark') {
      o.vx += dx; o.vy += dy;
    } else if (o.type === 'text') {
      o.x += dx; o.y += dy;
    }
  }

  /* Distância de um ponto a uma reta infinita com ângulo `angle` passando por (ox, oy) */
  function distPointToRayDir(px, py, ox, oy, angle) {
    var nx = -Math.sin(angle);
    var ny = Math.cos(angle);
    return Math.abs((px - ox) * nx + (py - oy) * ny);
  }

  function projParamAlongDir(px, py, ox, oy, angle) {
    return (px - ox) * Math.cos(angle) + (py - oy) * Math.sin(angle);
  }

  /* Limites de uma reta/semirreta dentro de um retângulo de mundo { minX, minY, maxX, maxY } */
  function clipLinearToRect(obj, rect) {
    var dx = obj.x2 - obj.x1;
    var dy = obj.y2 - obj.y1;
    var len = Math.hypot(dx, dy);
    if (len < EPS) return null;
    var ux = dx / len;
    var uy = dy / len;
    var tMin = obj.type === 'ray' ? 0 : -1e5;
    var tMax = 1e5;

    function clip(p, q) {
      if (Math.abs(p) < EPS) return q >= 0;
      var r = q / p;
      if (p < 0) {
        if (r > tMax) return false;
        if (r > tMin) tMin = r;
      } else {
        if (r < tMin) return false;
        if (r < tMax) tMax = r;
      }
      return true;
    }

    if (!clip(-ux, obj.x1 - rect.minX)) return null;
    if (!clip(ux, rect.maxX - obj.x1)) return null;
    if (!clip(-uy, obj.y1 - rect.minY)) return null;
    if (!clip(uy, rect.maxY - obj.y1)) return null;
    if (tMax < tMin) return null;

    return {
      x1: obj.x1 + tMin * ux,
      y1: obj.y1 + tMin * uy,
      x2: obj.x1 + tMax * ux,
      y2: obj.y1 + tMax * uy
    };
  }

  /* Apara (apaga) apenas o trecho clicado de um objeto entre interseções/pontos vizinhos.
     Retorna { replace: [novosObjetos] } ou null se não for aparado. */
  function trimObjectAt(target, wx, wy, objetos, tolPt, hideAux) {
    if (!target) return null;
    var tol = tolPt || 5;

    function cloneStyle(base) {
      return {
        layer: base.layer,
        color: base.color,
        width: base.width,
        dash: base.dash
      };
    }

    // 1. Segmento, semirreta ou reta infinita
    if (isLinear(target)) {
      var dx = target.x2 - target.x1;
      var dy = target.y2 - target.y1;
      var len = Math.hypot(dx, dy);
      if (len < EPS) return { replace: [] };

      var ts = [];
      function pushT(t) {
        if (!isFinite(t)) return;
        if (!tValido(t, target.type)) return;
        for (var k = 0; k < ts.length; k++) {
          if (Math.abs(ts[k] - t) * len < 1.5) return;
        }
        ts.push(t);
      }

      if (target.type === 'segment') { pushT(0); pushT(1); }
      else if (target.type === 'ray') { pushT(0); }

      for (var i = 0; i < objetos.length; i++) {
        var o = objetos[i];
        if (o === target || o.id === target.id) continue;
        if (hideAux && o.layer === 'aux') continue;
        var pts = [];
        if (o.type === 'point') {
          var projP = projectOnLinear(o.x, o.y, target);
          if (projP.dist <= tol) pushT(projP.t);
        } else if (isLinear(o)) {
          pts = intersectLinearLinear(target, o);
        } else if (o.type === 'arc') {
          pts = intersectLinearArc(target, o);
        }
        for (var p = 0; p < pts.length; p++) {
          var proj = projectOnLinear(pts[p].x, pts[p].y, target);
          pushT(proj.t);
        }
      }

      ts.sort(function (a, b) { return a - b; });
      if (ts.length === 0) return { replace: [] };

      var tClick = projectOnLinear(wx, wy, target).t;
      var tLeft = -Infinity;
      var tRight = Infinity;
      for (var m = 0; m < ts.length; m++) {
        if (ts[m] <= tClick) tLeft = ts[m];
        else if (ts[m] > tClick && !isFinite(tRight)) { tRight = ts[m]; break; }
      }

      function ptAt(t) {
        return { x: target.x1 + t * dx, y: target.y1 + t * dy };
      }

      var out = [];
      var st = cloneStyle(target);

      // Pedaço à esquerda do trecho clicado
      if (target.type === 'segment') {
        if (isFinite(tLeft) && tLeft * len > 3) {
          var pl = ptAt(tLeft);
          out.push(Object.assign({ id: gerarId('segment'), type: 'segment', x1: target.x1, y1: target.y1, x2: pl.x, y2: pl.y }, st));
        }
        if (isFinite(tRight) && (1 - tRight) * len > 3) {
          var pr = ptAt(tRight);
          out.push(Object.assign({ id: gerarId('segment'), type: 'segment', x1: pr.x, y1: pr.y, x2: target.x2, y2: target.y2 }, st));
        }
      } else if (target.type === 'ray') {
        if (isFinite(tLeft) && tLeft * len > 3) {
          var rpl = ptAt(tLeft);
          out.push(Object.assign({ id: gerarId('segment'), type: 'segment', x1: target.x1, y1: target.y1, x2: rpl.x, y2: rpl.y }, st));
        }
        if (isFinite(tRight)) {
          var rpr = ptAt(tRight);
          out.push(Object.assign({ id: gerarId('ray'), type: 'ray', x1: rpr.x, y1: rpr.y, x2: rpr.x + dx, y2: rpr.y + dy }, st));
        }
      } else if (target.type === 'line') {
        if (!isFinite(tLeft) && !isFinite(tRight)) {
          return { replace: [] };
        }
        if (isFinite(tLeft)) {
          var lpl = ptAt(tLeft);
          out.push(Object.assign({ id: gerarId('ray'), type: 'ray', x1: lpl.x, y1: lpl.y, x2: lpl.x - dx, y2: lpl.y - dy }, st));
        }
        if (isFinite(tRight)) {
          var lpr = ptAt(tRight);
          out.push(Object.assign({ id: gerarId('ray'), type: 'ray', x1: lpr.x, y1: lpr.y, x2: lpr.x + dx, y2: lpr.y + dy }, st));
        }
      }
      return { replace: out };
    }

    // 2. Arco ou circunferência completa
    if (target.type === 'arc') {
      var full = !!(target.full || Math.abs(target.sweepAngle) >= Math.PI * 2 - 1e-2);
      var angs = [];
      function pushAng(a) {
        var na = normAngle(a);
        if (!full && !angleInArc(na, target, 0.02)) return;
        for (var k = 0; k < angs.length; k++) {
          var diff = Math.abs(na - angs[k]);
          if (diff > Math.PI) diff = Math.PI * 2 - diff;
          if (diff * target.r < 2) return;
        }
        angs.push(na);
      }

      for (var j = 0; j < objetos.length; j++) {
        var ob = objetos[j];
        if (ob === target || ob.id === target.id) continue;
        if (hideAux && ob.layer === 'aux') continue;
        var ipts = [];
        if (ob.type === 'point') {
          if (Math.abs(dist(ob.x, ob.y, target.cx, target.cy) - target.r) <= tol) {
            pushAng(Math.atan2(ob.y - target.cy, ob.x - target.cx));
          }
        } else if (isLinear(ob)) {
          ipts = intersectLinearArc(ob, target);
        } else if (ob.type === 'arc') {
          ipts = intersectArcArc(target, ob);
        }
        for (var q = 0; q < ipts.length; q++) {
          pushAng(Math.atan2(ipts[q].y - target.cy, ipts[q].x - target.cx));
        }
      }

      var aClick = normAngle(Math.atan2(wy - target.cy, wx - target.cx));
      var stArc = cloneStyle(target);

      if (full) {
        if (angs.length < 2) return { replace: [] };
        angs.sort(function (a, b) { return a - b; });
        var idxSeg = -1;
        for (var s = 0; s < angs.length; s++) {
          var a0 = angs[s];
          var a1 = angs[(s + 1) % angs.length];
          var span = a1 >= a0 ? (a1 - a0) : (Math.PI * 2 - a0 + a1);
          var rel = normAngle(aClick - a0);
          if (rel <= span + 1e-4) {
            idxSeg = s;
            break;
          }
        }
        if (idxSeg === -1) return { replace: [] };
        var cutStart = angs[idxSeg];
        var cutEnd = angs[(idxSeg + 1) % angs.length];
        var cutSpan = cutEnd >= cutStart ? (cutEnd - cutStart) : (Math.PI * 2 - cutStart + cutEnd);
        var keepSweep = Math.PI * 2 - cutSpan;
        if (keepSweep < 0.03) return { replace: [] };
        return {
          replace: [
            Object.assign({
              id: gerarId('arc'),
              type: 'arc',
              cx: target.cx, cy: target.cy, r: target.r,
              startAngle: cutEnd,
              sweepAngle: keepSweep,
              full: false
            }, stArc)
          ]
        };
      } else {
        // Arco parcial: converte ângulos para parâmetro u ∈ [0, |sweep|] na direção do arco
        var dir = target.sweepAngle >= 0 ? 1 : -1;
        var absSw = Math.abs(target.sweepAngle);
        var us = [0, absSw];
        for (var h = 0; h < angs.length; h++) {
          var relU = dir >= 0 ? normAngle(angs[h] - target.startAngle) : normAngle(target.startAngle - angs[h]);
          if (relU > 0.015 && relU < absSw - 0.015) {
            var dup = false;
            for (var c = 0; c < us.length; c++) {
              if (Math.abs(us[c] - relU) * target.r < 2) { dup = true; break; }
            }
            if (!dup) us.push(relU);
          }
        }
        us.sort(function (a, b) { return a - b; });
        if (us.length <= 2) return { replace: [] };
        var uClick = dir >= 0 ? normAngle(aClick - target.startAngle) : normAngle(target.startAngle - aClick);
        uClick = clamp(uClick, 0, absSw);
        var uL = 0, uR = absSw;
        for (var uIdx = 0; uIdx < us.length; uIdx++) {
          if (us[uIdx] <= uClick) uL = us[uIdx];
          else if (us[uIdx] > uClick) { uR = us[uIdx]; break; }
        }
        var resArcs = [];
        if (uL * target.r > 3) {
          resArcs.push(Object.assign({
            id: gerarId('arc'), type: 'arc',
            cx: target.cx, cy: target.cy, r: target.r,
            startAngle: target.startAngle,
            sweepAngle: dir * uL,
            full: false
          }, stArc));
        }
        if ((absSw - uR) * target.r > 3) {
          resArcs.push(Object.assign({
            id: gerarId('arc'), type: 'arc',
            cx: target.cx, cy: target.cy, r: target.r,
            startAngle: target.startAngle + dir * uR,
            sweepAngle: dir * (absSw - uR),
            full: false
          }, stArc));
        }
        return { replace: resArcs };
      }
    }

    // 3. Traço livre (remove pontos dentro de um raio local e divide o traço)
    if (target.type === 'freehand' && Array.isArray(target.points)) {
      var raio = Math.max(12, tol * 2.2);
      var chunks = [];
      var cur = [];
      var removeu = false;
      for (var f = 0; f < target.points.length; f++) {
        var fp = target.points[f];
        if (dist(fp.x, fp.y, wx, wy) <= raio) {
          removeu = true;
          if (cur.length >= 2) chunks.push(cur);
          cur = [];
        } else {
          cur.push(fp);
        }
      }
      if (cur.length >= 2) chunks.push(cur);
      if (!removeu) return null;
      var stF = cloneStyle(target);
      return {
        replace: chunks.map(function (ptsF) {
          return Object.assign({ id: gerarId('freehand'), type: 'freehand', points: ptsF }, stF);
        })
      };
    }

    // Demais objetos (ponto, legenda, marca de ângulo): remove normalmente
    return { replace: [] };
  }

  global.CMAT_MESA_GEOM = {
    PX_PER_CM: PX_PER_CM,
    EPS: EPS,
    gerarId: gerarId,
    sincronizarSeqId: sincronizarSeqId,
    dist: dist,
    distSq: distSq,
    clamp: clamp,
    normAngle: normAngle,
    radToDeg: radToDeg,
    degToRad: degToRad,
    pxToCm: pxToCm,
    cmToPx: cmToPx,
    formatCm: formatCm,
    formatDeg: formatDeg,
    angleInArc: angleInArc,
    proximoRotuloPonto: proximoRotuloPonto,
    isLinear: isLinear,
    projectOnLinear: projectOnLinear,
    projectOnArc: projectOnArc,
    intersectLinearLinear: intersectLinearLinear,
    intersectLinearArc: intersectLinearArc,
    intersectArcArc: intersectArcArc,
    coletarPontosSnap: coletarPontosSnap,
    snapParaMalha: snapParaMalha,
    findSnapPoint: findSnapPoint,
    hitTestObject: hitTestObject,
    pointInPolygon: pointInPolygon,
    trimObjectAt: trimObjectAt,
    translateObject: translateObject,
    distPointToRayDir: distPointToRayDir,
    projParamAlongDir: projParamAlongDir,
    clipLinearToRect: clipLinearToRect
  };
})(window);
