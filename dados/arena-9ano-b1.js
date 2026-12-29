/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (9º Ano • Coleção Infinito 2027)
   Bloco 1: Livro 1 (Cap. 1) + Livro 2 (Cap. 2 e Cap. 3) • Módulos 0 a 15
   16 módulos: 3 openers (12q) + 13 regulares (revisaoSlide + 8q + 12q) = 296q
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'),
              origemLabel, tempo (30|60|90), q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var FONT = '-apple-system,Segoe UI,sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.74">Prof. Pedro Ivo Brasil</text>';

  function wmAt(w, h) {
    return '<text x="' + (w - 8) + '" y="' + (h - 6) + '" text-anchor="end" font-family="' + FONT + '" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.74">Prof. Pedro Ivo Brasil</text>';
  }

  function F(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  function svgWrap(w, h, aria, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      body + wmAt(w, h) + '</svg>';
  }

  // Mapa mental padronizado (860 x 278, 4 ramos + nó central + watermark)
  function mkMapa(aria, titulo, sub, b1, b2, b3, b4) {
    var ramos = [
      { x: 26, y: 24, h: 84, bg: '#EFF6FF', bd: '#3B82F6', t: '#1D4ED8', c: '#1E40AF', d: b1 },
      { x: 26, y: 168, h: 86, bg: '#F5F3FF', bd: '#8B5CF6', t: '#6D28D9', c: '#5B21B6', d: b2 },
      { x: 622, y: 24, h: 84, bg: '#ECFDF5', bd: '#10B981', t: '#047857', c: '#065F46', d: b3 },
      { x: 622, y: 168, h: 86, bg: '#FFFBEB', bd: '#F59E0B', t: '#B45309', c: '#92400E', d: b4 }
    ];
    var body =
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path d="M 336 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 336 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
        '<path d="M 524 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 524 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="314" y="96" width="232" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="14.5" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.3" font-weight="900" fill="' + r.t + '">' + r.d[0] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="600" fill="#1E293B">' + r.d[1] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="' + r.c + '">' + r.d[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + WM_MAPA + '</svg>';
  }

  // Cartões lado a lado (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10;
    var w = (380 - gap * (n - 1)) / n;
    var s = '';
    if (titulo) {
      s += '<text x="210" y="23" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    }
    var y = titulo ? 35 : 22;
    var h = nota ? 74 : 92;
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = 20 + i * (w + gap);
      var cx = x + w / 2;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y + 20) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + c.t + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y + (c.s ? 45 : 52)) + '" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 14.5) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + c.v + '</text>';
      if (c.s) {
        s += '<text x="' + cx.toFixed(1) + '" y="' + (y + 63) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.2" font-weight="600" fill="#475569">' + c.s + '</text>';
      }
    }
    if (nota) {
      s += '<text x="210" y="125" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#334155">' + nota + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Reta numérica horizontal (420 x 144)
  function mkReta(aria, min, max, sub, pts, arcos) {
    var x0 = 38, x1 = 382, y = 78;
    var span = max - min;
    function X(v) { return x0 + ((v - min) / span) * (x1 - x0); }
    var s = '<line x1="20" y1="' + y + '" x2="394" y2="' + y + '" stroke="#0f172a" stroke-width="2.3"/>' +
      '<polygon points="400,' + y + ' 390,' + (y - 5.5) + ' 390,' + (y + 5.5) + '" fill="#0f172a"/>' +
      '<polygon points="16,' + y + ' 26,' + (y - 5.5) + ' 26,' + (y + 5.5) + '" fill="#0f172a"/>';
    if (sub && sub > 1) {
      var total = Math.round(span * sub);
      for (var k = 0; k <= total; k++) {
        if (k % sub !== 0) {
          var vx = min + k / sub;
          var px = X(vx).toFixed(1);
          s += '<line x1="' + px + '" y1="' + (y - 4) + '" x2="' + px + '" y2="' + (y + 4) + '" stroke="#94a3b8" stroke-width="1.1"/>';
        }
      }
    }
    var step = span > 8 ? 2 : 1;
    for (var v = min; v <= max; v += step) {
      var tx = X(v).toFixed(1);
      var isZ = (v === 0);
      var lbl = v === 0 ? '0' : (v > 0 ? '+' + v : '−' + Math.abs(v));
      s += '<line x1="' + tx + '" y1="' + (y - (isZ ? 10 : 7)) + '" x2="' + tx + '" y2="' + (y + (isZ ? 10 : 7)) + '" stroke="' + (isZ ? '#dc2626' : '#334155') + '" stroke-width="' + (isZ ? 2.5 : 1.6) + '"/>';
      s += '<text x="' + tx + '" y="' + (y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + (isZ ? '#dc2626' : '#334155') + '">' + lbl + '</text>';
    }
    if (arcos) {
      for (var a = 0; a < arcos.length; a++) {
        var ac = arcos[a];
        var ax1 = X(ac.de), ax2 = X(ac.ate);
        var mx = ((ax1 + ax2) / 2).toFixed(1);
        var cy = y - (ac.h || 42);
        s += '<path d="M ' + ax1.toFixed(1) + ' ' + (y - 2) + ' Q ' + mx + ' ' + cy + ' ' + ax2.toFixed(1) + ' ' + (y - 2) + '" fill="none" stroke="' + (ac.cor || '#059669') + '" stroke-width="2" ' + (ac.dash ? 'stroke-dasharray="4 3"' : '') + '/>';
        if (ac.txt) {
          s += '<text x="' + mx + '" y="' + (cy + 13) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="' + (ac.cor || '#047857') + '">' + ac.txt + '</text>';
        }
      }
    }
    if (pts) {
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var qx = X(p.v).toFixed(1);
        s += '<circle cx="' + qx + '" cy="' + y + '" r="6" fill="' + (p.cor || '#2563eb') + '" stroke="#fff" stroke-width="2"/>';
        s += '<text x="' + qx + '" y="' + (p.below ? y + 40 : y - 14) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + (p.cor || '#1d4ed8') + '">' + p.lbl + '</text>';
      }
    }
    return svgWrap(420, 144, aria, s);
  }

  // Plano cartesiano no 1º quadrante (ou geral) com malha fina + ticks + rótulos x/y (420 x 192)
  function mkGraf(aria, o) {
    var W = 420, H = 192;
    var minX = o.minX || 0, maxX = o.maxX;
    var minY = o.minY || 0, maxY = o.maxY;
    var padL = 56, padR = 46, padT = 22, padB = 34;
    var gw = W - padL - padR, gh = H - padT - padB;
    var stepX = o.stepX || 1, stepY = o.stepY || 1;
    var minorX = o.minorX || stepX / 2, minorY = o.minorY || stepY / 2;
    function PX(x) { return padL + ((x - minX) / (maxX - minX)) * gw; }
    function PY(y) { return padT + gh - ((y - minY) / (maxY - minY)) * gh; }
    var s = '';
    // Malha fina
    var eps = 1e-6;
    for (var mx = minX; mx <= maxX + eps; mx += minorX) {
      s += '<line x1="' + PX(mx).toFixed(1) + '" y1="' + PY(maxY).toFixed(1) + '" x2="' + PX(mx).toFixed(1) + '" y2="' + PY(minY).toFixed(1) + '" stroke="#e2e8f0" stroke-width="0.7"/>';
    }
    for (var my = minY; my <= maxY + eps; my += minorY) {
      s += '<line x1="' + PX(minX).toFixed(1) + '" y1="' + PY(my).toFixed(1) + '" x2="' + PX(maxX).toFixed(1) + '" y2="' + PY(my).toFixed(1) + '" stroke="#e2e8f0" stroke-width="0.7"/>';
    }
    // Malha principal
    for (var gx = minX; gx <= maxX + eps; gx += stepX) {
      s += '<line x1="' + PX(gx).toFixed(1) + '" y1="' + PY(maxY).toFixed(1) + '" x2="' + PX(gx).toFixed(1) + '" y2="' + PY(minY).toFixed(1) + '" stroke="#cbd5e1" stroke-width="1"/>';
    }
    for (var gy = minY; gy <= maxY + eps; gy += stepY) {
      s += '<line x1="' + PX(minX).toFixed(1) + '" y1="' + PY(gy).toFixed(1) + '" x2="' + PX(maxX).toFixed(1) + '" y2="' + PY(gy).toFixed(1) + '" stroke="#cbd5e1" stroke-width="1"/>';
    }
    // Eixos x e y
    var axY = PY(0), axX = PX(0);
    s += '<line x1="' + (PX(minX) - 4).toFixed(1) + '" y1="' + axY.toFixed(1) + '" x2="' + (PX(maxX) + 12).toFixed(1) + '" y2="' + axY.toFixed(1) + '" stroke="#0f172a" stroke-width="2.1"/>' +
      '<polygon points="' + (PX(maxX) + 17).toFixed(1) + ',' + axY.toFixed(1) + ' ' + (PX(maxX) + 9).toFixed(1) + ',' + (axY - 4).toFixed(1) + ' ' + (PX(maxX) + 9).toFixed(1) + ',' + (axY + 4).toFixed(1) + '" fill="#0f172a"/>' +
      '<text x="' + (PX(maxX) + 23).toFixed(1) + '" y="' + (axY + 4).toFixed(1) + '" font-family="' + FONT + '" font-size="11.5" font-style="italic" font-weight="800" fill="#0f172a">' + (o.xLabel || 'x') + '</text>' +
      '<line x1="' + axX.toFixed(1) + '" y1="' + (PY(minY) + 4).toFixed(1) + '" x2="' + axX.toFixed(1) + '" y2="' + (PY(maxY) - 10).toFixed(1) + '" stroke="#0f172a" stroke-width="2.1"/>' +
      '<polygon points="' + axX.toFixed(1) + ',' + (PY(maxY) - 15).toFixed(1) + ' ' + (axX - 4).toFixed(1) + ',' + (PY(maxY) - 7).toFixed(1) + ' ' + (axX + 4).toFixed(1) + ',' + (PY(maxY) - 7).toFixed(1) + '" fill="#0f172a"/>' +
      '<text x="' + (axX + 9).toFixed(1) + '" y="' + (PY(maxY) - 7).toFixed(1) + '" font-family="' + FONT + '" font-size="11.5" font-style="italic" font-weight="800" fill="#0f172a">' + (o.yLabel || 'y') + '</text>';
    // Ticks
    for (var tx = minX; tx <= maxX + eps; tx += stepX) {
      var rtx = Math.round(tx * 100) / 100;
      if (Math.abs(rtx) < eps) continue;
      s += '<line x1="' + PX(tx).toFixed(1) + '" y1="' + (axY - 3).toFixed(1) + '" x2="' + PX(tx).toFixed(1) + '" y2="' + (axY + 3).toFixed(1) + '" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="' + PX(tx).toFixed(1) + '" y="' + (axY + 14).toFixed(1) + '" text-anchor="middle" font-family="' + FONT + '" font-size="8.8" font-weight="700" fill="#475569">' + String(rtx).replace('.', ',') + '</text>';
    }
    for (var ty = minY; ty <= maxY + eps; ty += stepY) {
      var rty = Math.round(ty * 100) / 100;
      if (Math.abs(rty) < eps) continue;
      s += '<line x1="' + (axX - 3).toFixed(1) + '" y1="' + PY(ty).toFixed(1) + '" x2="' + (axX + 3).toFixed(1) + '" y2="' + PY(ty).toFixed(1) + '" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="' + (axX - 7).toFixed(1) + '" y="' + (PY(ty) + 3).toFixed(1) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.8" font-weight="700" fill="#475569">' + String(rty).replace('.', ',') + '</text>';
    }
    // Origem
    s += '<text x="' + (axX - 7).toFixed(1) + '" y="' + (axY + 13).toFixed(1) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.5" font-weight="700" fill="#64748b">0</text>';
    // Curvas
    if (o.curves) {
      for (var c = 0; c < o.curves.length; c++) {
        var cv = o.curves[c];
        var dStr = '';
        var nSeg = cv.n || 60;
        var started = false;
        for (var k = 0; k <= nSeg; k++) {
          var xv = cv.x0 + ((cv.x1 - cv.x0) * k) / nSeg;
          var yv = cv.fn(xv);
          if (yv < minY - 0.01 || yv > maxY + 0.01 || !isFinite(yv)) { started = false; continue; }
          dStr += (started ? ' L ' : 'M ') + PX(xv).toFixed(1) + ' ' + PY(yv).toFixed(1);
          started = true;
        }
        if (dStr) {
          s += '<path d="' + dStr + '" fill="none" stroke="' + (cv.cor || '#2563eb') + '" stroke-width="' + (cv.sw || 2.5) + '" ' + (cv.dash ? 'stroke-dasharray="5 3"' : '') + ' stroke-linecap="round"/>';
        }
        if (cv.lbl) {
          s += '<text x="' + PX(cv.lx).toFixed(1) + '" y="' + PY(cv.ly).toFixed(1) + '" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="' + (cv.cor || '#1d4ed8') + '">' + cv.lbl + '</text>';
        }
      }
    }
    // Guias pontilhadas
    if (o.guides) {
      for (var gi = 0; gi < o.guides.length; gi++) {
        var gd = o.guides[gi];
        s += '<line x1="' + PX(gd.x).toFixed(1) + '" y1="' + PY(0).toFixed(1) + '" x2="' + PX(gd.x).toFixed(1) + '" y2="' + PY(gd.y).toFixed(1) + '" stroke="' + (gd.cor || '#94a3b8') + '" stroke-width="1.2" stroke-dasharray="3 3"/>' +
          '<line x1="' + PX(0).toFixed(1) + '" y1="' + PY(gd.y).toFixed(1) + '" x2="' + PX(gd.x).toFixed(1) + '" y2="' + PY(gd.y).toFixed(1) + '" stroke="' + (gd.cor || '#94a3b8') + '" stroke-width="1.2" stroke-dasharray="3 3"/>';
      }
    }
    // Pontos
    if (o.pts) {
      for (var pi = 0; pi < o.pts.length; pi++) {
        var pt = o.pts[pi];
        s += '<circle cx="' + PX(pt.x).toFixed(1) + '" cy="' + PY(pt.y).toFixed(1) + '" r="4.5" fill="' + (pt.cor || '#dc2626') + '" stroke="#fff" stroke-width="1.6"/>';
        if (pt.lbl) {
          s += '<text x="' + (PX(pt.x) + (pt.dx || 6)).toFixed(1) + '" y="' + (PY(pt.y) + (pt.dy || -6)).toFixed(1) + '" text-anchor="' + (pt.ta || 'start') + '" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="' + (pt.cor || '#b91c1c') + '">' + pt.lbl + '</text>';
        }
      }
    }
    if (o.titulo) {
      s += '<text x="210" y="13" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="800" fill="#1e293b">' + o.titulo + '</text>';
    }
    return svgWrap(W, H, aria, s);
  }

  // Barra de diluição / mistura proporcional (420 x 144)
  function mkMistura(aria, titulo, aLbl, aVal, aCor, bLbl, bVal, bCor, nota) {
    var tot = aVal + bVal;
    var wA = Math.round((aVal / tot) * 340);
    var wB = 340 - wA;
    var body =
      '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="40" y="42" width="' + wA + '" height="48" rx="6" fill="' + aCor + '" stroke="#1e293b" stroke-width="1.4"/>' +
      '<rect x="' + (40 + wA) + '" y="42" width="' + wB + '" height="48" rx="6" fill="' + bCor + '" stroke="#1e293b" stroke-width="1.4"/>' +
      '<text x="' + (40 + wA / 2) + '" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#fff">' + aLbl + '</text>' +
      '<text x="' + (40 + wA + wB / 2) + '" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#0f172a">' + bLbl + '</text>' +
      '<line x1="40" y1="102" x2="380" y2="102" stroke="#64748b" stroke-width="1.3"/>' +
      '<text x="210" y="121" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, body);
  }

  // Tabela com flechas para regra de três (420 x 148)
  function mkFlechas(aria, titulo, c1, v1a, v1b, c2, v2a, v2b, dir1, dir2, rel) {
    var col = rel === 'inversa' ? '#dc2626' : '#059669';
    var body =
      '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="52" y="36" width="136" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>' +
      '<rect x="232" y="36" width="136" height="72" rx="10" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.8"/>' +
      '<text x="120" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#1d4ed8">' + c1 + '</text>' +
      '<text x="120" y="76" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#0f172a">' + v1a + '</text>' +
      '<text x="120" y="96" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1e40af">' + v1b + '</text>' +
      '<text x="300" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#6d28d9">' + c2 + '</text>' +
      '<text x="300" y="76" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#0f172a">' + v2a + '</text>' +
      '<text x="300" y="96" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#5b21b6">' + v2b + '</text>' +
      // Flechas
      '<text x="34" y="79" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="900" fill="#1d4ed8">' + dir1 + '</text>' +
      '<text x="386" y="79" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="900" fill="' + col + '">' + dir2 + '</text>' +
      '<text x="210" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#64748b">↔</text>' +
      '<text x="210" y="128" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="800" fill="' + col + '">' + (rel === 'inversa' ? 'Sentidos opostos: inverter uma razão' : 'Mesmo sentido: manter as razões') + '</text>';
    return svgWrap(420, 148, aria, body);
  }

  // Diagrama de conjuntos reais (N ⊂ Z ⊂ Q ∪ I = R)
  var SVG_CONJ_R = svgWrap(420, 158, 'Diagrama de inclusão dos números reais: N dentro de Z dentro de Q, separado de I, todos dentro de R',
    '<rect x="18" y="16" width="384" height="120" rx="14" fill="#f1f5f9" stroke="#0f172a" stroke-width="2.2"/>' +
    '<text x="34" y="34" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#0f172a">ℝ (Números Reais)</text>' +
    '<ellipse cx="148" cy="82" rx="116" ry="44" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<text x="46" y="62" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#1d4ed8">ℚ</text>' +
    '<ellipse cx="132" cy="84" rx="78" ry="32" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>' +
    '<text x="66" y="74" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">ℤ</text>' +
    '<ellipse cx="122" cy="86" rx="40" ry="20" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>' +
    '<text x="93" y="84" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#047857">ℕ</text>' +
    '<text x="128" y="92" text-anchor="middle" font-family="' + MONO + '" font-size="9.5" font-weight="700" fill="#065f46">0, 1, 7</text>' +
    '<text x="184" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="9.5" font-weight="700" fill="#5b21b6">−5</text>' +
    '<text x="233" y="76" text-anchor="middle" font-family="' + MONO + '" font-size="9" font-weight="700" fill="#1e40af">2/3</text>' +
    '<text x="230" y="95" text-anchor="middle" font-family="' + MONO + '" font-size="8.6" font-weight="700" fill="#1e40af">0,777…</text>' +
    '<ellipse cx="332" cy="82" rx="56" ry="40" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    '<text x="332" y="59" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#c2410c">𝕀</text>' +
    '<text x="332" y="79" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="800" fill="#9a3412">√2  √3</text>' +
    '<text x="332" y="99" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="800" fill="#9a3412">π</text>'
  );

  // Diagrama de escala de potências de 10 (notação científica)
  var SVG_ESCALA_10 = svgWrap(420, 144, 'Escala de potências de 10: do nanômetro 10^-9 ao raio solar e além',
    '<line x1="34" y1="74" x2="386" y2="74" stroke="#0f172a" stroke-width="2.4"/>' +
    '<polygon points="392,74 382,69 382,79" fill="#0f172a"/>' +
    '<polygon points="28,74 38,69 38,79" fill="#0f172a"/>' +
    '<circle cx="72" cy="74" r="6" fill="#7c3aed"/><text x="72" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#6d28d9">10⁻⁹ m</text><text x="72" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="9" font-weight="700" fill="#475569">nm</text>' +
    '<circle cx="144" cy="74" r="6" fill="#2563eb"/><text x="144" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#1d4ed8">10⁻⁶ m</text><text x="144" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="9" font-weight="700" fill="#475569">µm</text>' +
    '<circle cx="210" cy="74" r="7" fill="#dc2626"/><text x="210" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="900" fill="#dc2626">10⁰ m</text><text x="210" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="9" font-weight="700" fill="#475569">1 m</text>' +
    '<circle cx="278" cy="74" r="6" fill="#059669"/><text x="278" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#047857">10³ m</text><text x="278" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="9" font-weight="700" fill="#475569">km</text>' +
    '<circle cx="348" cy="74" r="6" fill="#d97706"/><text x="348" y="55" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#b45309">10⁶ m</text><text x="348" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="9" font-weight="700" fill="#475569">1000 km</text>' +
    '<text x="210" y="28" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#0f172a">Escalas métricas em potências de base 10</text>' +
    '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="700" fill="#334155">1 µm = 10³ nm  •  1 km = 10⁶ mm  •  forma padrão: a · 10ⁿ (1 ≤ a &lt; 10)</text>'
  );

  // Diagramas específicos de proporção e escala
  var SVG_PROP_TERMOS = svgWrap(420, 144, 'Termos da proporção 32 : 40 = 24 : 30 destacando extremos e meios',
    '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">Propriedade Fundamental das Proporções</text>' +
    '<path d="M 96 58 Q 210 18 324 58" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>' +
    '<text x="210" y="42" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="#1d4ed8">EXTREMOS: 32 × 30 = 960</text>' +
    '<text x="96" y="79" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#1d4ed8">32</text>' +
    '<text x="135" y="78" text-anchor="middle" font-family="' + MONO + '" font-size="20" font-weight="900" fill="#64748b">:</text>' +
    '<text x="172" y="79" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#7c3aed">40</text>' +
    '<text x="210" y="78" text-anchor="middle" font-family="' + MONO + '" font-size="20" font-weight="900" fill="#0f172a">=</text>' +
    '<text x="248" y="79" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#7c3aed">24</text>' +
    '<text x="285" y="78" text-anchor="middle" font-family="' + MONO + '" font-size="20" font-weight="900" fill="#64748b">:</text>' +
    '<text x="324" y="79" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#1d4ed8">30</text>' +
    '<path d="M 172 88 Q 210 122 248 88" fill="none" stroke="#7c3aed" stroke-width="2.2"/>' +
    '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="#6d28d9">MEIOS: 40 × 24 = 960</text>'
  );

  var SVG_ESCALA_MAPA = svgWrap(420, 144, 'Mapa na escala 1 : 250 000 com distância de 4 cm entre as cidades A e B',
    '<rect x="36" y="28" width="348" height="72" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>' +
    '<text x="210" y="47" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#065f46">ESCALA 1 : 250 000</text>' +
    '<line x1="92" y1="74" x2="328" y2="74" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>' +
    '<circle cx="92" cy="74" r="6" fill="#1d4ed8"/><text x="92" y="92" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1e3a8a">Cidade A</text>' +
    '<circle cx="328" cy="74" r="6" fill="#1d4ed8"/><text x="328" y="92" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1e3a8a">Cidade B</text>' +
    '<rect x="176" y="59" width="68" height="22" rx="6" fill="#fff" stroke="#dc2626" stroke-width="1.4"/>' +
    '<text x="210" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#dc2626">4 cm</text>' +
    '<text x="210" y="121" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#334155">1 cm no desenho = 250 000 cm (2,5 km) na realidade</text>'
  );

  var SVG_PORC_FATORES = svgWrap(420, 144, 'Aumento de 20% seguido de desconto de 20% sobre R$ 200',
    '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.3" font-weight="800" fill="#0f172a">Variações Percentuais Sucessivas</text>' +
    '<rect x="26" y="46" width="96" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
    '<text x="74" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#1d4ed8">INICIAL</text>' +
    '<text x="74" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="14" font-weight="900" fill="#0f172a">R$ 200</text>' +
    '<line x1="124" y1="73" x2="158" y2="73" stroke="#059669" stroke-width="2.2"/><polygon points="162,73 154,68 154,78" fill="#059669"/>' +
    '<text x="142" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="#047857">× 1,20</text>' +
    '<rect x="164" y="46" width="96" height="54" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>' +
    '<text x="212" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#047857">+20%</text>' +
    '<text x="212" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="14" font-weight="900" fill="#065f46">R$ 240</text>' +
    '<line x1="262" y1="73" x2="296" y2="73" stroke="#dc2626" stroke-width="2.2"/><polygon points="300,73 292,68 292,78" fill="#dc2626"/>' +
    '<text x="280" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="#b91c1c">× 0,80</text>' +
    '<rect x="302" y="46" width="96" height="54" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>' +
    '<text x="350" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#b91c1c">−20%</text>' +
    '<text x="350" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="14" font-weight="900" fill="#991b1b">R$ ?</text>' +
    '<text x="210" y="124" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#334155">Fator combinado: f = 1,20 × 0,80</text>'
  );

  // Gráficos de variações (Mód. 11–18)
  var SVG_GRAF_DIR = mkGraf('Semirreta passando pela origem representando proporção direta y = 2x', {
    titulo: 'Proporção direta: reta saindo da origem (0, 0)',
    minX: 0, maxX: 5, minY: 0, maxY: 10, stepX: 1, stepY: 2, minorX: 0.5, minorY: 1,
    curves: [
      { x0: 0, x1: 5, fn: function (x) { return 2 * x; }, cor: '#2563eb', lbl: 'y = 2x', lx: 3.3, ly: 8.2 },
      { x0: 0, x1: 5, fn: function (x) { return 1 * x; }, cor: '#7c3aed', dash: true, lbl: 'y = x', lx: 4.1, ly: 4.6 }
    ],
    guides: [{ x: 2, y: 4 }, { x: 4, y: 8 }],
    pts: [{ x: 0, y: 0, cor: '#0f172a' }, { x: 2, y: 4, cor: '#2563eb', lbl: '(2; 4)' }, { x: 4, y: 8, cor: '#2563eb', lbl: '(4; 8)' }]
  });

  var SVG_GRAF_LINEAR = mkGraf('Reta linear y = 2,5x + 5 com valor inicial b = 5 no eixo y', {
    titulo: 'Variação linear com valor inicial (b ≠ 0)',
    minX: 0, maxX: 6, minY: 0, maxY: 20, stepX: 1, stepY: 5, minorX: 0.5, minorY: 2.5,
    curves: [
      { x0: 0, x1: 6, fn: function (x) { return 2.5 * x + 5; }, cor: '#059669', lbl: 'y = 2,5x + 5', lx: 2.6, ly: 15.8 }
    ],
    guides: [{ x: 2, y: 10 }, { x: 4, y: 15 }],
    pts: [{ x: 0, y: 5, cor: '#dc2626', lbl: '(0; 5)', dx: 8, dy: 4 }, { x: 2, y: 10, cor: '#059669', lbl: '(2; 10)' }, { x: 4, y: 15, cor: '#059669', lbl: '(4; 15)' }]
  });

  var SVG_GRAF_QUAD = mkGraf('Parábola y = x ao quadrado no 1º quadrante', {
    titulo: 'Variação do quadrado: y = x² (1º quadrante)',
    minX: 0, maxX: 4, minY: 0, maxY: 16, stepX: 1, stepY: 4, minorX: 0.5, minorY: 2,
    curves: [
      { x0: 0, x1: 4, fn: function (x) { return x * x; }, cor: '#d97706', lbl: 'y = x²', lx: 2.8, ly: 12.6 }
    ],
    guides: [{ x: 2, y: 4 }, { x: 4, y: 16 }],
    pts: [{ x: 0, y: 0, cor: '#0f172a' }, { x: 2, y: 4, cor: '#d97706', lbl: '(2; 4)' }, { x: 4, y: 16, cor: '#d97706', lbl: '(4; 16)', dx: -36, dy: 12 }]
  });

  var SVG_GRAF_INV = mkGraf('Hipérbole y = 12 dividido por x no 1º quadrante', {
    titulo: 'Proporção inversa: y = 12 / x (hipérbole)',
    minX: 0, maxX: 6, minY: 0, maxY: 12, stepX: 1, stepY: 3, minorX: 0.5, minorY: 1.5,
    curves: [
      { x0: 1, x1: 6, fn: function (x) { return 12 / x; }, cor: '#7c3aed', lbl: 'y = 12/x', lx: 3.1, ly: 5.5 }
    ],
    guides: [{ x: 2, y: 6 }, { x: 4, y: 3 }],
    pts: [{ x: 1, y: 12, cor: '#7c3aed', lbl: '(1; 12)', dx: 6, dy: 8 }, { x: 2, y: 6, cor: '#7c3aed', lbl: '(2; 6)' }, { x: 4, y: 3, cor: '#7c3aed', lbl: '(4; 3)' }]
  });

  // Triângulo equilátero com altura h (Mód. 28–29)
  var SVG_TRI_EQ = svgWrap(420, 152, 'Triângulo equilátero de lado L dividido pela altura h em dois triângulos retângulos de base L/2',
    '<polygon points="106,126 218,126 162,28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<line x1="162" y1="28" x2="162" y2="126" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
    '<rect x="162" y="114" width="11" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="124" y="76" text-anchor="end" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1e3a8a">L</text>' +
    '<text x="200" y="76" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1e3a8a">L</text>' +
    '<text x="155" y="88" text-anchor="end" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#dc2626">h</text>' +
    '<text x="134" y="140" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#475569">L/2</text>' +
    '<text x="190" y="140" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#475569">L/2</text>' +
    '<rect x="252" y="38" width="142" height="76" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<text x="323" y="61" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#334155">Pitágoras:</text>' +
    '<text x="323" y="81" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="800" fill="#1e293b">h² + (L/2)² = L²</text>' +
    '<text x="323" y="102" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#dc2626">h = L√3 / 2</text>'
  );

  // Retângulo com medidas irracionais (Mód. 32–33)
  var SVG_RET_RAD = svgWrap(420, 144, 'Retângulo de base (5 + √2) cm e altura (3 − √2) cm',
    '<rect x="92" y="34" width="236" height="72" rx="4" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>' +
    '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#065f46">(5 + √2) cm</text>' +
    '<text x="338" y="74" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#065f46">(3 − √2) cm</text>' +
    '<text x="210" y="75" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#047857">Área = base × altura</text>' +
    '<text x="210" y="124" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#334155">Use a propriedade distributiva e lembre: √2 · √2 = 2</text>'
  );

  // Fatoração prima de 72 (Mód. 27)
  var SVG_FAT_72 = svgWrap(420, 148, 'Decomposição de 72 em fatores primos: 72 = 2³ · 3²',
    '<text x="115" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#0f172a">Fatoração de 72</text>' +
    '<line x1="115" y1="32" x2="115" y2="128" stroke="#334155" stroke-width="2"/>' +
    '<text x="106" y="45" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#0f172a">72</text><text x="124" y="45" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#2563eb">2</text>' +
    '<text x="106" y="61" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#0f172a">36</text><text x="124" y="61" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#2563eb">2</text>' +
    '<text x="106" y="77" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#0f172a">18</text><text x="124" y="77" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#7c3aed">2</text>' +
    '<text x="106" y="93" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#0f172a">9</text><text x="124" y="93" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#059669">3</text>' +
    '<text x="106" y="109" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#0f172a">3</text><text x="124" y="109" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#059669">3</text>' +
    '<text x="106" y="125" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#64748b">1</text>' +
    '<rect x="190" y="34" width="198" height="86" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>' +
    '<text x="289" y="57" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#1e3a8a">72 = 2² · 3² · 2</text>' +
    '<text x="289" y="81" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#334155">Saem da raiz quadrada: 2 e 3</text>' +
    '<text x="289" y="103" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="900" fill="#1d4ed8">√72 = 2 · 3 · √2 = 6√2</text>'
  );

  // Reta estimativa √30 (Mód. 24)
  var SVG_EST_30 = mkReta('Reta numérica mostrando √30 entre 5 e 6, mais próxima de 5,5', 4, 7, 2, [
    { v: 5.477, lbl: '√30', cor: '#dc2626' }
  ], [
    { de: 5, ate: 6, txt: '5² = 25  <  30  <  36 = 6²', h: 48, cor: '#2563eb', dash: true }
  ]);

  // =========================================================================
  // 0) 9ef-l01-mod-01-02 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l01-mod-01-02'] = {
    titulo: 'Razão',
    referencia: 'Livro 1 • Grupo 1 • Módulos 1 e 2',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm01-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Na definição dos números racionais ℚ = { ' + F('a', 'b') + ' | a ∈ ℤ, b ∈ ℤ* }, por que exigimos <strong>b ∈ ℤ*</strong>?',
        alts: [
          'Para impedir que a fração seja negativa.',
          'Porque não existe divisão por zero (b ≠ 0).',
          'Para que o resultado seja sempre inteiro.',
          'Porque o numerador deve ser maior que b.'
        ],
        correta: 1,
        res: 'O asterisco em ℤ* exclui o zero, garantindo b ≠ 0, pois a divisão por zero não é definida.'
      },
      {
        id: 'm01-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Na razão ' + F('a', 'b') + ' (lê-se “a está para b”), os termos <strong>a</strong> e <strong>b</strong> são chamados, respectivamente, de:',
        alts: [
          'Extremo e meio.',
          'Divisor e quociente.',
          'Antecedente e consequente.',
          'Multiplicador e produto.'
        ],
        correta: 2,
        res: 'O primeiro termo (numerador) é o antecedente e o segundo (denominador) é o consequente.'
      },
      {
        id: 'm01-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Em uma mistura com <strong>200 mL</strong> de suco concentrado e <strong>500 mL</strong> de água, qual é a <strong>forma irredutível</strong> da razão entre suco e água?',
        svg: mkMistura('Barra de mistura: 200 mL de suco e 500 mL de água', 'Mistura de Suco e Água', '200 mL', 200, '#f97316', '500 mL', 500, '#93c5fd', 'Simplifique dividindo ambos os termos pelo MDC'),
        alts: [F('2', '5'), F('5', '2'), F('2', '7'), F('1', '5')],
        correta: 0,
        res: 'Dividindo 200 e 500 pelo MDC (100): 200/500 = 20/50 = 2/5.'
      },
      {
        id: 'm01-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Quando calculamos uma razão entre <strong>grandezas de mesma espécie</strong> (como a escala de um mapa), o que é obrigatório fazer antes de dividir?',
        alts: [
          'Multiplicar os dois valores por 100.',
          'Converter ambas para a mesma unidade de medida.',
          'Inverter a ordem para colocar o maior em cima.',
          'Somar as duas medidas no denominador.'
        ],
        correta: 1,
        res: 'Grandezas de mesma espécie exigem a mesma unidade; o quociente resulta em um número puro (sem unidade).'
      },
      {
        id: 'm01-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Qual dos exemplos abaixo representa uma razão entre <strong>grandezas de espécies diferentes</strong>?',
        alts: [
          'Escala cartográfica (cm / cm).',
          'Razão entre a altura de duas portas (m / m).',
          'Acesso proporcional entre dois recipientes (L / L).',
          'Velocidade média de um carro (km / h).'
        ],
        correta: 3,
        res: 'Distância (km) e tempo (h) têm naturezas distintas, preservando a unidade composta km/h.'
      },
      {
        id: 'm01-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Um automóvel percorre <strong>300 km</strong> em <strong>4 horas</strong>. Qual é a sua velocidade média?',
        alts: ['60 km/h', '120 km/h', '80 km/h', '75 km/h'],
        correta: 3,
        res: 'Velocidade média = distância ÷ tempo = 300 km ÷ 4 h = 75 km/h.'
      },
      {
        id: 'm01-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'A dízima periódica <strong>0,333…</strong> pertence ao conjunto dos números racionais (ℚ) porque:',
        alts: [
          'É um decimal infinito sem repetição.',
          'Não possui vírgula na escrita decimal.',
          'Pode ser escrita como a razão ' + F('1', '3') + '.',
          'É um número inteiro positivo.'
        ],
        correta: 2,
        res: 'Todo número que pode ser representado como quociente de dois inteiros (b ≠ 0) pertence a ℚ, e 0,333… = 1/3.'
      },
      {
        id: 'm01-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Em um mapa com escala <strong>1 : 250 000</strong>, o que significa o valor <strong>250 000</strong>?',
        alts: [
          'Cada 1 cm no mapa equivale a 250 000 km reais.',
          'Cada 1 km no mapa equivale a 250 000 cm reais.',
          'O mapa tem área total de 250 000 cm².',
          'Cada 1 cm no mapa equivale a 250 000 cm (2,5 km) reais.'
        ],
        correta: 3,
        res: 'Como a escala é adimensional, 1 cm no desenho corresponde a 250 000 cm reais; dividindo por 100 000, obtemos 2,5 km.'
      },
      {
        id: 'm01-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Em um mapa na escala <strong>1 : 250 000</strong>, duas cidades estão separadas por <strong>4 cm</strong>. Qual é a distância real entre elas?',
        svg: SVG_ESCALA_MAPA,
        alts: ['10 km', '1 km', '25 km', '100 km'],
        correta: 0,
        res: 'D = 4 × 250 000 cm = 1 000 000 cm. Dividindo por 100 000 (cm → km): D = 10 km.'
      },
      {
        id: 'm01-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Uma densidade demográfica de <strong>45 hab./km²</strong> foi obtida em um município com área de <strong>200 km²</strong>. Qual é a população aproximada?',
        alts: ['4 500 hab.', '900 hab.', '9 000 hab.', '2 450 hab.'],
        correta: 2,
        res: 'Densidade = população ÷ área ⇒ população = 45 × 200 = 9 000 habitantes.'
      },
      {
        id: 'm01-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 90,
        q: 'A distância real entre duas estações é <strong>15 km</strong>. Em uma planta na escala <strong>1 : 500 000</strong>, quantos centímetros separam as duas estações?',
        alts: ['0,3 cm', '3 cm', '30 cm', '7,5 cm'],
        correta: 1,
        res: '15 km = 1 500 000 cm. Na escala 1 : 500 000: d = 1 500 000 ÷ 500 000 = 3 cm.'
      },
      {
        id: 'm01-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 90,
        q: 'Na mistura de suco (200 mL) e água (500 mL), qual é a razão entre o volume de <strong>suco</strong> e o <strong>volume total da mistura</strong>?',
        alts: [F('2', '7'), F('2', '5'), F('5', '7'), F('1', '3')],
        correta: 0,
        res: 'Volume total = 200 + 500 = 700 mL. Razão suco/total = 200/700 = 2/7.'
      }
    ]
  };

  // =========================================================================
  // 1) 9ef-l01-mod-03-04 — Proporção (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l01-mod-03-04'] = {
    titulo: 'Proporção',
    referencia: 'Livro 1 • Grupo 1 • Módulos 3 e 4',
    moduloAnterior: 'Razão',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 1 e 2',
      titulo: 'O Essencial: Razão e Números Racionais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 1 e 2: Razão',
        'Razão', 'a / b  (b ≠ 0)',
        ['1. RACIONAIS (ℚ)', 'a/b com a ∈ ℤ e b ∈ ℤ*', 'Ex.: 5, 0,4 e 0,333…'],
        ['2. TERMOS E FORMA', 'Antecedente / consequente', 'Simplifique pelo MDC'],
        ['3. MESMA ESPÉCIE', 'Mesma unidade → puro', 'Escala = desenho / real'],
        ['4. ESPÉCIES DIFERENTES', 'Unidade composta', 'km/h, hab./km², km/L']
      ),
      pontos: [
        'A razão <strong>' + F('a', 'b') + '</strong> compara duas grandezas por divisão, com <strong>b ≠ 0</strong>; <strong>a</strong> é o antecedente e <strong>b</strong> é o consequente.',
        'Em grandezas de mesma espécie (como <strong>escala</strong>), converta tudo para a <strong>mesma unidade</strong> antes de dividir.',
        'Em espécies diferentes, o quociente preserva a unidade composta (velocidade em <strong>km/h</strong>, densidade em <strong>hab./km²</strong>, consumo em <strong>km/L</strong>).'
      ]
    },

    abertura: [
      {
        id: 'm03-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 30,
        q: 'Na razão ' + F('7', '10') + ', o número <strong>10</strong> recebe o nome de:',
        alts: ['Consequente', 'Antecedente', 'Extremo', 'Escala'],
        correta: 0,
        res: 'O denominador (segundo termo) de uma razão é o consequente; o numerador (7) é o antecedente.'
      },
      {
        id: 'm03-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 30,
        q: 'Uma razão é chamada de <strong>escala</strong> quando compara:',
        alts: [
          'Distância percorrida e tempo gasto.',
          'População total e área territorial.',
          'Medida no desenho e medida real (mesma unidade).',
          'Massa de um corpo e volume ocupado.'
        ],
        correta: 2,
        res: 'Escala = (medida no desenho) ÷ (medida real), sempre na mesma unidade de medida.'
      },
      {
        id: 'm03-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 30,
        q: 'Qual fração é equivalente à razão <strong>20 : 50</strong> em sua forma irredutível?',
        alts: [F('4', '5'), F('2', '5'), F('1', '3'), F('5', '2')],
        correta: 1,
        res: 'Dividindo numerador e denominador por 10: 20/50 = 2/5.'
      },
      {
        id: 'm03-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 30,
        q: 'Para converter uma distância em <strong>quilômetros</strong> para <strong>centímetros</strong>, devemos multiplicar por:',
        alts: ['100', '1 000', '10 000', '100 000'],
        correta: 3,
        res: '1 km = 1 000 m e 1 m = 100 cm; logo, 1 km = 1 000 × 100 = 100 000 cm.'
      },
      {
        id: 'm03-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 30,
        q: 'Qual número <strong>não</strong> pertence ao conjunto ℚ?',
        alts: ['−5', '0,4', '0,333…', 'Decimal infinito não periódico'],
        correta: 3,
        res: 'Decimais infinitos e não periódicos não podem ser escritos como fração a/b; são números irracionais.'
      },
      {
        id: 'm03-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 60,
        q: 'Um carro percorreu <strong>240 km</strong> consumindo <strong>20 L</strong> de combustível. Qual foi o consumo médio?',
        alts: ['12 km/L', '10 km/L', '15 km/L', '20 km/L'],
        correta: 0,
        res: 'Consumo = distância ÷ volume = 240 km ÷ 20 L = 12 km/L.'
      },
      {
        id: 'm03-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 60,
        q: 'Um aluno acertou <strong>32 de 40</strong> testes na Prova A e <strong>24 de 30</strong> na Prova B. Comparando as duas razões:',
        alts: [
          'A Prova A tem razão maior.',
          'A Prova B tem razão maior.',
          'Ambas equivalem à mesma razão ' + F('4', '5') + '.',
          'Não é possível comparar provas com totais diferentes.'
        ],
        correta: 2,
        res: 'Simplificando: 32/40 = 4/5 e 24/30 = 4/5. São razões equivalentes (nota 8,0 em 10).'
      },
      {
        id: 'm03-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 1–2', tempo: 60,
        q: 'Numa escala <strong>1 : 250 000</strong>, a medida de <strong>2 cm</strong> no mapa corresponde a qual distância real?',
        alts: ['2,5 km', '5 km', '25 km', '50 km'],
        correta: 1,
        res: '2 × 250 000 cm = 500 000 cm = 5 km.'
      }
    ],

    fechamento: [
      {
        id: 'm03-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 30,
        q: 'O que define uma <strong>proporção</strong> em Matemática?',
        alts: [
          'A soma de duas frações com mesmo denominador.',
          'A igualdade entre duas razões equivalentes.',
          'A diferença entre antecedente e consequente.',
          'Qualquer produto de dois números naturais.'
        ],
        correta: 1,
        res: 'Proporção é a igualdade entre duas razões: a/b = c/d (com b ≠ 0 e d ≠ 0).'
      },
      {
        id: 'm03-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 30,
        q: 'Na proporção linear <strong>32 : 40 = 24 : 30</strong>, quais números são os <strong>meios</strong>?',
        svg: SVG_PROP_TERMOS,
        alts: ['32 e 30', '32 e 24', '40 e 24', '40 e 30'],
        correta: 2,
        res: 'Na forma a : b = c : d, os termos internos b e c (40 e 24) são os meios; a e d (32 e 30) são os extremos.'
      },
      {
        id: 'm03-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 30,
        q: 'De acordo com a <strong>Propriedade Fundamental das Proporções</strong>, ' + F('a', 'b') + ' = ' + F('c', 'd') + ' equivale a:',
        alts: [
          'a · c = b · d',
          'a · b = c · d',
          'a + d = b + c',
          'a · d = b · c'
        ],
        correta: 3,
        res: 'O produto dos extremos (a · d) é sempre igual ao produto dos meios (b · c).'
      },
      {
        id: 'm03-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 30,
        q: 'Qual dos pares de razões abaixo <strong>forma uma proporção</strong>?',
        alts: [
          F('2', '3') + ' e ' + F('3', '4'),
          F('3', '5') + ' e ' + F('6', '15'),
          F('4', '6') + ' e ' + F('8', '10'),
          F('5', '2') + ' e ' + F('15', '6')
        ],
        correta: 3,
        res: 'Testando a · d = b · c em 5/2 e 15/6: 5 × 6 = 30 e 2 × 15 = 30 (verdadeiro).'
      },
      {
        id: 'm03-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 30,
        q: 'Ao montar uma proporção com um termo desconhecido <strong>x</strong>, qual cuidado é essencial?',
        alts: [
          'Colocar sempre x no numerador da primeira fração.',
          'Manter a mesma ordem entre as grandezas nas duas razões.',
          'Trocar a unidade de uma das razões.',
          'Arredondar os números antes de multiplicar.'
        ],
        correta: 1,
        res: 'Se a 1ª razão é tinta/água, a 2ª também deve seguir tinta/água para preservar a equivalência.'
      },
      {
        id: 'm03-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 30,
        q: 'Determine o valor de <strong>x</strong> na proporção ' + F('3', '4') + ' = ' + F('x', '20') + '.',
        alts: ['12', '15', '16', '24'],
        correta: 1,
        res: 'Aplicando a propriedade fundamental: 4 · x = 3 · 20 ⇒ 4x = 60 ⇒ x = 15.'
      },
      {
        id: 'm03-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 60,
        q: 'Qual é o valor de <strong>a · d</strong> e <strong>b · c</strong> na proporção <strong>32 : 40 = 24 : 30</strong>?',
        alts: ['Ambos valem 960.', 'Ambos valem 720.', '960 e 720.', '1 280 e 960.'],
        correta: 0,
        res: 'Extremos: 32 × 30 = 960. Meios: 40 × 24 = 960.'
      },
      {
        id: 'm03-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 60,
        q: 'Um pintor mistura <strong>5 partes de tinta</strong> para <strong>2 partes de água</strong>. Com <strong>18 L de tinta</strong>, quantos litros de água deve usar?',
        alts: ['6,5 L', '7 L', '7,2 L', '9 L'],
        correta: 2,
        res: '5/2 = 18/x ⇒ 5x = 36 ⇒ x = 36/5 = 7,2 L de água.'
      },
      {
        id: 'm03-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 60,
        q: 'Se <strong>' + F('x', '6') + ' = ' + F('14', '21') + '</strong>, o valor de <strong>x</strong> é:',
        alts: ['2', '3', '4', '5'],
        correta: 2,
        res: 'Simplificando 14/21 = 2/3, temos x/6 = 2/3 ⇒ 3x = 12 ⇒ x = 4.'
      },
      {
        id: 'm03-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 60,
        q: 'Por que trocar de posição os dois meios (de a/b = c/d para a/c = b/d) continua mantendo uma proporção válida?',
        alts: [
          'Porque o produto a · d e o produto b · c não mudam.',
          'Porque a soma a + b permanece constante.',
          'Porque toda fração pode ser invertida livremente.',
          'Porque os denominadores tornam-se iguais a 1.'
        ],
        correta: 0,
        res: 'Na propriedade fundamental, b · c = c · b pela comutatividade da multiplicação, então a · d continua igual a b · c.'
      },
      {
        id: 'm03-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 90,
        q: 'Resolva a proporção ' + F('x + 2', '5') + ' = ' + F('x − 1', '3') + '.',
        alts: ['x = 5,5', 'x = 8', 'x = 11', 'x = 14'],
        correta: 0,
        res: '3(x + 2) = 5(x − 1) ⇒ 3x + 6 = 5x − 5 ⇒ 11 = 2x ⇒ x = 5,5.'
      },
      {
        id: 'm03-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3–4', tempo: 90,
        q: 'Na diluição de tinta (5 partes de tinta : 2 partes de água), foram preparados <strong>28 L de mistura pronta</strong>. Quantos litros de <strong>tinta</strong> foram usados?',
        alts: ['14 L', '16 L', '18 L', '20 L'],
        correta: 3,
        res: 'O total tem 5 + 2 = 7 partes. Razão tinta/total = 5/7 = t/28 ⇒ 7t = 140 ⇒ t = 20 L.'
      }
    ]
  };

  // =========================================================================
  // 2) 9ef-l01-mod-05-07 — Regra de três (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l01-mod-05-07'] = {
    titulo: 'Regra de três',
    referencia: 'Livro 1 • Grupo 1 • Módulos 5 a 7',
    moduloAnterior: 'Proporção',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 3 e 4',
      titulo: 'O Essencial: Proporção e Propriedade Fundamental',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 3 e 4: Proporção',
        'Proporção', 'a / b = c / d',
        ['1. DEFINIÇÃO', 'Igualdade de duas razões', 'b ≠ 0 e d ≠ 0'],
        ['2. NOMENCLATURA', 'a : b = c : d', 'a, d extremos • b, c meios'],
        ['3. PROP. FUNDAMENTAL', 'Produto dos extremos =', 'produto dos meios (a·d = b·c)'],
        ['4. INCÓGNITA x', 'Mesma ordem nas razões', 'Base da regra de três']
      ),
      pontos: [
        'Proporção é a <strong>igualdade entre duas razões equivalentes</strong>: ' + F('a', 'b') + ' = ' + F('c', 'd') + '.',
        'Pela propriedade fundamental, <strong>a · d = b · c</strong> (produto dos extremos = produto dos meios).',
        'Mantenha sempre a <strong>mesma ordem das grandezas</strong> ao montar a equação para encontrar x.'
      ]
    },

    abertura: [
      {
        id: 'm05-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 30,
        q: 'Na proporção ' + F('a', 'b') + ' = ' + F('c', 'd') + ', os termos <strong>a</strong> e <strong>d</strong> são chamados de:',
        alts: ['Meios', 'Antecedentes', 'Extremos', 'Consequentes'],
        correta: 2,
        res: 'Na leitura a : b = c : d, o primeiro (a) e o último (d) são os extremos.'
      },
      {
        id: 'm05-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 30,
        q: 'Duas razões formam uma proporção se, e somente se:',
        alts: [
          'Os produtos cruzados forem iguais.',
          'As somas dos numeradores forem iguais.',
          'Os denominadores forem números primos.',
          'Ambas forem menores que 1.'
        ],
        correta: 0,
        res: 'Pela propriedade fundamental, a/b = c/d ⇔ a · d = b · c.'
      },
      {
        id: 'm05-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 30,
        q: 'Se ' + F('2', '5') + ' = ' + F('x', '25') + ', então <strong>x</strong> vale:',
        alts: ['8', '10', '12', '15'],
        correta: 1,
        res: '5x = 2 × 25 = 50 ⇒ x = 10.'
      },
      {
        id: 'm05-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 30,
        q: 'Qual par abaixo <strong>não</strong> forma uma proporção?',
        alts: [
          F('1', '2') + ' e ' + F('4', '8'),
          F('3', '4') + ' e ' + F('9', '12'),
          F('5', '6') + ' e ' + F('15', '18'),
          F('2', '3') + ' e ' + F('5', '6')
        ],
        correta: 3,
        res: 'Em 2/3 e 5/6: 2 × 6 = 12 ≠ 3 × 5 = 15.'
      },
      {
        id: 'm05-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 30,
        q: 'Na proporção ' + F('4', 'x') + ' = ' + F('8', '14') + ', qual é o valor de <strong>x</strong>?',
        alts: ['7', '6', '8', '9'],
        correta: 0,
        res: '8x = 4 × 14 = 56 ⇒ x = 7.'
      },
      {
        id: 'm05-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 60,
        q: 'Para saber se <strong>32 : 40 = 24 : 30</strong> é verdadeira sem simplificar, verificamos:',
        alts: [
          '32 + 30 = 40 + 24',
          '32 · 30 = 40 · 24',
          '32 · 40 = 24 · 30',
          '32 − 24 = 40 − 30'
        ],
        correta: 1,
        res: 'Produto dos extremos (32 · 30 = 960) igual ao produto dos meios (40 · 24 = 960).'
      },
      {
        id: 'm05-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 60,
        q: 'Uma receita pede <strong>3 ovos</strong> para cada <strong>1 bolo</strong>. Mantendo a proporção, para <strong>10 bolos</strong> serão necessários:',
        alts: ['13 ovos', '20 ovos', '30 ovos', '33 ovos'],
        correta: 2,
        res: '3/1 = x/10 ⇒ x = 3 × 10 = 30 ovos.'
      },
      {
        id: 'm05-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3–4', tempo: 60,
        q: 'Quando a propriedade fundamental é aplicada com três valores conhecidos e um desconhecido, temos a base da:',
        alts: [
          'Notação científica.',
          'Racionalização.',
          'Fatoração prima.',
          'Regra de três simples.'
        ],
        correta: 3,
        res: 'A regra de três simples organiza duas grandezas proporcionais para encontrar o 4º termo pela proporção.'
      }
    ],

    fechamento: [
      {
        id: 'm05-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 30,
        q: 'Em Matemática, o que é uma <strong>grandeza</strong>?',
        alts: [
          'Apenas números maiores que 100.',
          'Tudo o que pode ser medido, mensurado ou contado.',
          'Somente figuras geométricas planas.',
          'A fração cujo denominador é 100.'
        ],
        correta: 1,
        res: 'Comprimento, tempo, massa, velocidade e quantidade de bolos são exemplos de grandezas.'
      },
      {
        id: 'm05-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 30,
        q: 'Quando duas grandezas são <strong>diretamente proporcionais</strong>, ao duplicar a primeira grandeza:',
        alts: [
          'A segunda reduz-se à metade.',
          'A segunda não sofre alteração.',
          'A segunda também duplica.',
          'O produto das duas permanece constante.'
        ],
        correta: 2,
        res: 'Em grandezas diretamente proporcionais, a razão é constante: dobrando uma, dobra-se a outra.'
      },
      {
        id: 'm05-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 30,
        q: 'Em um bolão com prêmio total fixo de <strong>R$ 24 000</strong>, o número de ganhadores e o prêmio individual são grandezas:',
        alts: [
          'Independentes (sem relação).',
          'Diretamente proporcionais.',
          'Inversamente proporcionais.',
          'Sempre iguais entre si.'
        ],
        correta: 2,
        res: 'Dobrando o número de ganhadores, o prêmio de cada um cai pela metade; o produto é constante (24 000).'
      },
      {
        id: 'm05-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 30,
        q: 'No método das flechas, setas em <strong>sentidos contrários (↑ ↓)</strong> indicam que devemos:',
        alts: [
          'Multiplicar em cruz sem alterar as razões.',
          'Somar os valores das duas colunas.',
          'Ignorar a grandeza com o menor número.',
          'Inverter uma das razões antes de aplicar a propriedade fundamental.'
        ],
        correta: 3,
        res: 'Sentidos opostos indicam proporcionalidade inversa: é indispensável inverter uma das razões.'
      },
      {
        id: 'm05-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 30,
        q: 'Um prêmio de <strong>R$ 24 000</strong> será dividido igualmente entre <strong>8 ganhadores</strong>. Quanto receberá cada um?',
        alts: ['R$ 2 400', 'R$ 6 000', 'R$ 4 000', 'R$ 3 000'],
        correta: 3,
        res: 'Como o produto é constante: 8 · p = 24 000 ⇒ p = R$ 3 000.'
      },
      {
        id: 'm05-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 30,
        q: 'Uma esteira percorre <strong>8 m em 5 s</strong> com velocidade constante. Quantos metros percorrerá em <strong>15 s</strong>?',
        svg: mkFlechas('Tabela de regra de três direta: distância 8 e x; tempo 5 e 15', 'Esteira Industrial (Velocidade Constante)', 'DISTÂNCIA (m)', '8', 'x', 'TEMPO (s)', '5', '15', '↓', '↓', 'direta'),
        alts: ['18 m', '20 m', '24 m', '32 m'],
        correta: 2,
        res: 'Grandezas diretamente proporcionais: 8/x = 5/15 ⇒ 5x = 120 ⇒ x = 24 m.'
      },
      {
        id: 'm05-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 60,
        q: 'Qual característica numérica distingue grandezas <strong>diretamente</strong> de <strong>inversamente</strong> proporcionais?',
        alts: [
          'Diretas têm razão constante; inversas têm produto constante.',
          'Diretas têm soma constante; inversas têm diferença constante.',
          'Diretas usam números inteiros; inversas usam apenas decimais.',
          'Não há diferença: ambas têm razão constante.'
        ],
        correta: 0,
        res: 'Na direta, y/x = k (ex.: ovos/bolos = 3). Na inversa, x·y = k (ex.: ganhadores × prêmio = 24 000).'
      },
      {
        id: 'm05-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 60,
        q: 'A <strong>60 km/h</strong>, um trem percorre um trajeto em <strong>5 horas</strong>. A <strong>40 km/h</strong>, quanto tempo levará no mesmo trajeto?',
        svg: mkFlechas('Tabela de regra de três inversa: velocidade 60 e 40; tempo 5 e x', 'Trem no Mesmo Trajeto', 'VELOC. (km/h)', '60', '40', 'TEMPO (h)', '5', 'x', '↓', '↑', 'inversa'),
        alts: ['3,3 h', '6,5 h', '7 h', '7,5 h'],
        correta: 3,
        res: 'Inversamente proporcionais: 60/40 = x/5 ⇒ 40x = 300 ⇒ x = 7,5 horas (7 h 30 min).'
      },
      {
        id: 'm05-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 60,
        q: '<strong>6 operários</strong> concluem um muro em <strong>10 dias</strong>. Trabalhando no mesmo ritmo, <strong>12 operários</strong> concluiriam em:',
        alts: ['5 dias', '8 dias', '15 dias', '20 dias'],
        correta: 0,
        res: 'Mais operários ⇒ menos dias (inversa): 6 · 10 = 12 · x ⇒ x = 60/12 = 5 dias.'
      },
      {
        id: 'm05-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 60,
        q: 'Em uma situação de <strong>velocidade e tempo</strong> para a mesma distância, um aluno montou 60/40 = 5/x e obteve 3,3 h. Qual foi o erro?',
        alts: [
          'Esqueceu de converter km/h para m/s.',
          'Multiplicou em cruz sem inverter uma das razões na relação inversa.',
          'Dividiu o resultado por 2 no final.',
          'Não deveria usar proporção para tempo.'
        ],
        correta: 1,
        res: 'Diminuir a velocidade aumenta o tempo; não se pode montar a proporção direta 60/40 = 5/x.'
      },
      {
        id: 'm05-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 90,
        q: 'Uma equipe com <strong>5 máquinas</strong> imprime um lote em <strong>12 horas</strong>. Para reduzir o prazo para <strong>4 horas</strong>, quantas máquinas <strong>a mais</strong> devem ser ligadas?',
        alts: ['10 máquinas', '15 máquinas', '8 máquinas', '6 máquinas'],
        correta: 0,
        res: '5 · 12 = m · 4 ⇒ m = 15 máquinas no total. Como já havia 5, são necessárias 15 − 5 = 10 máquinas a mais.'
      },
      {
        id: 'm05-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 5–7', tempo: 90,
        q: 'Um trem faz um trajeto a <strong>60 km/h</strong> em <strong>5 horas</strong>. Se aumentar a velocidade em <strong>25%</strong>, qual será o novo tempo de viagem?',
        alts: ['3 h 45 min', '4 h', '4 h 15 min', '4 h 30 min'],
        correta: 1,
        res: 'Nova velocidade: 60 × 1,25 = 75 km/h. Distância = 60 × 5 = 300 km. Tempo = 300 ÷ 75 = 4 h.'
      }
    ]
  };

  // =========================================================================
  // 3) 9ef-l01-mod-08-10 — Porcentagem (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l01-mod-08-10'] = {
    titulo: 'Porcentagem',
    referencia: 'Livro 1 • Grupo 1 • Módulos 8 a 10',
    moduloAnterior: 'Regra de três',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 5 a 7',
      titulo: 'O Essencial: Regra de Três Simples',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 5 a 7: Regra de três',
        'Regra de Três', 'Tabela → Flechas → Equação',
        ['1. GRANDEZA', 'Tudo que pode ser medido', 'ou contado (tempo, massa…)'],
        ['2. DIRETAMENTE PROP.', 'Mesmo sentido (↑ ↑)', 'Razão constante (y/x = k)'],
        ['3. INVERSAMENTE PROP.', 'Sentidos opostos (↑ ↓)', 'Produto constante (x·y = k)'],
        ['4. ATENÇÃO', 'Na inversa, inverta', 'uma razão antes de cruzar!']
      ),
      pontos: [
        'Sempre siga os 3 passos: <strong>organizar a tabela</strong>, <strong>analisar com flechas</strong> e <strong>montar a proporção</strong>.',
        'Grandezas diretas (↑ ↑) têm <strong>razão constante</strong>; inversas (↑ ↓) têm <strong>produto constante</strong>.',
        'No caso inverso, <strong>inverta uma das razões</strong> antes de aplicar a propriedade fundamental.'
      ]
    },

    abertura: [
      {
        id: 'm08-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 30,
        q: 'No método das flechas, grandezas <strong>diretamente proporcionais</strong> são marcadas com:',
        alts: [
          'Flechas no mesmo sentido (↑ ↑ ou ↓ ↓).',
          'Flechas em sentidos opostos (↑ ↓).',
          'Apenas uma flecha horizontal.',
          'Nenhuma flecha.'
        ],
        correta: 0,
        res: 'Quando ambas crescem (ou decrescem) na mesma razão, as flechas apontam no mesmo sentido.'
      },
      {
        id: 'm08-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 30,
        q: 'Quanto maior a velocidade em um trajeto fixo, menor é o tempo de viagem. Essas grandezas são:',
        alts: [
          'Diretamente proporcionais.',
          'Sem relação matemática.',
          'Inversamente proporcionais.',
          'Sempre constantes.'
        ],
        correta: 2,
        res: 'Velocidade × tempo = distância constante ⇒ são grandezas inversamente proporcionais.'
      },
      {
        id: 'm08-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 30,
        q: 'Se <strong>2 bolos</strong> levam <strong>6 ovos</strong>, quantos ovos levam <strong>5 bolos</strong>?',
        alts: ['12 ovos', '10 ovos', '18 ovos', '15 ovos'],
        correta: 3,
        res: '6/2 = 3 ovos por bolo ⇒ 5 × 3 = 15 ovos.'
      },
      {
        id: 'm08-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 30,
        q: 'Qual é o <strong>primeiro passo</strong> para resolver um problema por regra de três simples?',
        alts: [
          'Inverter imediatamente uma das razões.',
          'Multiplicar os números em linha.',
          'Somar todos os dados do enunciado.',
          'Organizar as grandezas de mesma espécie em colunas.'
        ],
        correta: 3,
        res: 'Agrupar em colunas facilita identificar correspondências e aplicar as flechas sem erro.'
      },
      {
        id: 'm08-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 30,
        q: 'Um prêmio fixo dividido por <strong>3 ganhadores</strong> dá R$ 8 000 a cada um. Se fossem <strong>6 ganhadores</strong>, o prêmio individual seria:',
        alts: ['R$ 16 000', 'R$ 4 000', 'R$ 6 000', 'R$ 2 000'],
        correta: 1,
        res: 'Dobrando o número de ganhadores, o prêmio individual cai pela metade: R$ 4 000.'
      },
      {
        id: 'm08-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 60,
        q: 'Por regra de três, se <strong>100%</strong> correspondem a <strong>R$ 50,00</strong>, quanto correspondem <strong>12%</strong>?',
        alts: ['R$ 5,00', 'R$ 6,00', 'R$ 7,50', 'R$ 12,00'],
        correta: 1,
        res: 'Grandezas diretas: 100/12 = 50/x ⇒ 100x = 600 ⇒ x = R$ 6,00.'
      },
      {
        id: 'm08-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 60,
        q: '<strong>4 torneiras</strong> iguais enchem um tanque em <strong>6 horas</strong>. Em quantas horas <strong>3 torneiras</strong> enchem o mesmo tanque?',
        alts: ['4,5 h', '7 h', '8 h', '9 h'],
        correta: 2,
        res: 'Relação inversa: 4 · 6 = 3 · x ⇒ x = 24/3 = 8 horas.'
      },
      {
        id: 'm08-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 5–7', tempo: 60,
        q: 'A porcentagem também pode ser calculada por regra de três simples porque a parte e a taxa percentual são:',
        alts: [
          'Diretamente proporcionais.',
          'Inversamente proporcionais.',
          'Não proporcionais.',
          'Sempre iguais a 1.'
        ],
        correta: 0,
        res: 'Dobrar a taxa percentual dobra o valor correspondente em relação ao mesmo todo.'
      }
    ],

    fechamento: [
      {
        id: 'm08-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 30,
        q: 'Por que a porcentagem é chamada de <strong>razão centesimal</strong>?',
        alts: [
          'Porque seu numerador é sempre 100.',
          'Porque seu consequente (denominador) é 100.',
          'Porque só existe para valores acima de R$ 100.',
          'Porque sempre tem duas casas antes da vírgula.'
        ],
        correta: 1,
        res: 'p% significa p/100: razão cujo denominador (consequente) é 100.'
      },
      {
        id: 'm08-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 30,
        q: 'As representações fracionária e decimal equivalentes a <strong>7%</strong> são:',
        alts: [
          F('7', '10') + ' e 0,7',
          F('7', '100') + ' e 0,7',
          F('7', '100') + ' e 0,07',
          F('7', '1000') + ' e 0,007'
        ],
        correta: 2,
        res: '7% = 7/100 = 0,07.'
      },
      {
        id: 'm08-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 30,
        q: 'Qual é o <strong>fator multiplicativo</strong> correspondente a um <strong>desconto de 30%</strong>?',
        alts: ['0,70', '0,30', '1,30', '0,75'],
        correta: 0,
        res: 'Desconto: 1 − i = 1 − 0,30 = 0,70.'
      },
      {
        id: 'm08-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 30,
        q: 'Multiplicar um valor por <strong>1,08</strong> equivale a aplicar qual variação percentual?',
        alts: [
          'Desconto de 8%.',
          'Aumento de 80%.',
          'Aumento de 108%.',
          'Aumento de 8%.'
        ],
        correta: 3,
        res: '1,08 = 1 + 0,08, que representa acréscimo de 8%.'
      },
      {
        id: 'm08-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 30,
        q: 'Qual é o valor final de <strong>R$ 50,00</strong> após um <strong>aumento de 12%</strong>?',
        alts: ['R$ 54,00', 'R$ 58,00', 'R$ 56,00', 'R$ 62,00'],
        correta: 2,
        res: '1,12 × 50 = R$ 56,00.'
      },
      {
        id: 'm08-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 30,
        q: 'A fração centesimal ' + F('115', '100') + ' equivale a qual taxa percentual e decimal?',
        alts: ['11,5% e 1,15', '115% e 11,5', '15% e 1,15', '115% e 1,15'],
        correta: 3,
        res: '115/100 = 1,15 = 115%.'
      },
      {
        id: 'm08-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 60,
        q: 'Qual é o fator multiplicativo para um <strong>acréscimo de 165%</strong>?',
        alts: ['1,65', '2,65', '0,65', '16,5'],
        correta: 1,
        res: '1 + i = 1 + 1,65 = 2,65.'
      },
      {
        id: 'm08-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 60,
        q: 'Um produto de <strong>R$ 200,00</strong> sofre <strong>+20%</strong> e depois <strong>−20%</strong>. Qual é o preço final?',
        svg: SVG_PORC_FATORES,
        alts: ['R$ 192,00', 'R$ 196,00', 'R$ 200,00', 'R$ 204,00'],
        correta: 0,
        res: 'Fator combinado: 1,20 × 0,80 = 0,96. Preço final = 200 × 0,96 = R$ 192,00 (queda real de 4%).'
      },
      {
        id: 'm08-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 60,
        q: 'Um aumento de <strong>R$ 1,00</strong> representa +50% sobre um produto de R$ 2,00, mas apenas +1% sobre um de R$ 100,00. Isso ocorre porque:',
        alts: [
          'A taxa percentual sempre toma como base o valor de referência.',
          'Produtos baratos usam outra regra de divisão.',
          '100% vale mais em produtos caros.',
          'R$ 1,00 muda de valor conforme a loja.'
        ],
        correta: 0,
        res: 'A mesma variação absoluta gera porcentagens distintas quando a base de referência muda.'
      },
      {
        id: 'm08-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 60,
        q: 'Após um desconto de <strong>15%</strong>, qual é o preço de um item que custava <strong>R$ 90,00</strong>?',
        alts: ['R$ 75,00', 'R$ 76,50', 'R$ 78,00', 'R$ 81,50'],
        correta: 1,
        res: '0,85 × 90 = R$ 76,50.'
      },
      {
        id: 'm08-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 90,
        q: 'Uma mochila de <strong>R$ 200,00</strong> sofre aumento de <strong>20%</strong> em janeiro e desconto de <strong>15%</strong> em fevereiro. Qual foi o preço final e a variação acumulada?',
        alts: [
          'R$ 210,00 (+5%)',
          'R$ 200,00 (0%)',
          'R$ 204,00 (+2%)',
          'R$ 198,00 (−1%)'
        ],
        correta: 2,
        res: 'f = 1,20 × 0,85 = 1,02 (+2%). Preço final = 200 × 1,02 = R$ 204,00.'
      },
      {
        id: 'm08-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–10', tempo: 90,
        q: 'Se uma loja dá <strong>desconto de 20%</strong>, de quanto deve ser o <strong>aumento</strong> seguinte para voltar exatamente ao preço original?',
        alts: ['20%', '22%', '24%', '25%'],
        correta: 3,
        res: '0,80 · f = 1 ⇒ f = 1/0,80 = 1,25, ou seja, aumento de 25%.'
      }
    ]
  };

  // =========================================================================
  // 4) 9ef-l01-mod-11-18 — Variações e Gráficos (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l01-mod-11-18'] = {
    titulo: 'Variações e Gráficos',
    referencia: 'Livro 1 • Grupo 1 • Módulos 11 a 18',
    moduloAnterior: 'Porcentagem',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 8 a 10',
      titulo: 'O Essencial: Porcentagem e Fator Multiplicativo',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 8 a 10: Porcentagem',
        'Porcentagem', 'p% = p / 100',
        ['1. 3 REPRESENTAÇÕES', 'Fração, decimal e %', 'Ex.: 7/100 = 0,07 = 7%'],
        ['2. ACRÉSCIMO', 'V = (1 + i) · V₀', 'Ex.: +20% → × 1,20'],
        ['3. DESCONTO', 'V = (1 − i) · V₀', 'Ex.: −15% → × 0,85'],
        ['4. SUCESSIVAS', 'Multiplique os fatores!', '+20% e −20% → × 0,96']
      ),
      pontos: [
        'Razão centesimal: <strong>7% = ' + F('7', '100') + ' = 0,07</strong>; o inteiro corresponde a <strong>100% = 1</strong>.',
        'Use o fator multiplicativo: <strong>1 + i</strong> para acréscimo e <strong>1 − i</strong> para desconto.',
        'Em variações sucessivas, <strong>nunca some/subtraia as taxas</strong>: multiplique os fatores (ex.: 1,20 × 0,85 = 1,02).'
      ]
    },

    abertura: [
      {
        id: 'm11-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 30,
        q: 'Qual fator multiplicativo corresponde a um <strong>aumento de 20%</strong>?',
        alts: ['0,20', '0,80', '1,20', '2,00'],
        correta: 2,
        res: 'Acréscimo de 20%: 1 + 0,20 = 1,20.'
      },
      {
        id: 'm11-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 30,
        q: 'Qual fator multiplicativo corresponde a um <strong>desconto de 9%</strong>?',
        alts: ['0,91', '0,09', '1,09', '0,19'],
        correta: 0,
        res: 'Desconto de 9%: 1 − 0,09 = 0,91.'
      },
      {
        id: 'm11-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 30,
        q: 'Quanto é <strong>12% de R$ 50,00</strong>?',
        alts: ['R$ 4,00', 'R$ 5,00', 'R$ 6,00', 'R$ 8,00'],
        correta: 2,
        res: '0,12 × 50 = R$ 6,00.'
      },
      {
        id: 'm11-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 30,
        q: 'Um desconto de <strong>75%</strong> deixa qual fração do preço original para ser paga?',
        alts: [F('3', '4'), F('1', '4'), F('1', '2'), F('1', '3')],
        correta: 1,
        res: '100% − 75% = 25% = 25/100 = 1/4.'
      },
      {
        id: 'm11-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 30,
        q: 'O número decimal <strong>0,70</strong> equivale a qual taxa percentual?',
        alts: ['7%', '0,7%', '700%', '70%'],
        correta: 3,
        res: '0,70 = 70/100 = 70%.'
      },
      {
        id: 'm11-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 60,
        q: 'Dois aumentos sucessivos de <strong>10%</strong> equivalem a um único aumento de:',
        alts: ['20%', '21%', '22%', '11%'],
        correta: 1,
        res: '1,10 × 1,10 = 1,21 ⇒ aumento acumulado de 21%.'
      },
      {
        id: 'm11-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 60,
        q: 'Dois descontos sucessivos de <strong>30%</strong> e <strong>20%</strong> resultam em qual fator multiplicativo combinado?',
        alts: ['0,50', '0,54', '0,60', '0,56'],
        correta: 3,
        res: '0,70 × 0,80 = 0,56 (desconto real acumulado de 44%).'
      },
      {
        id: 'm11-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–10', tempo: 60,
        q: 'Aplicar <strong>+20%</strong> e depois <strong>−20%</strong> sobre um preço resulta em:',
        alts: [
          'Redução final de 4%.',
          'Retorno exato ao valor original.',
          'Aumento final de 4%.',
          'Redução final de 2%.'
        ],
        correta: 0,
        res: '1,20 × 0,80 = 0,96, isto é, 96% do valor inicial (redução de 4%).'
      }
    ],

    fechamento: [
      {
        id: 'm11-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 30,
        q: 'No 1º quadrante do plano cartesiano, o gráfico de uma <strong>proporção direta (y = k · x)</strong> é:',
        svg: SVG_GRAF_DIR,
        alts: [
          'Uma semirreta partindo da origem (0, 0).',
          'Uma hipérbole que não toca os eixos.',
          'Uma parábola crescente.',
          'Uma reta horizontal constante.'
        ],
        correta: 0,
        res: 'Quando x = 0, y = 0; como a razão y/x = k é constante, o gráfico é uma semirreta saindo de (0, 0).'
      },
      {
        id: 'm11-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 30,
        q: 'Na <strong>variação do quadrado (y = k · x²)</strong>, ao dobrar o valor de <strong>x</strong>, o valor de <strong>y</strong> é multiplicado por:',
        alts: ['2', '4', '6', '8'],
        correta: 1,
        res: 'Como (2x)² = 4x², dobrar x multiplica y por 2² = 4.'
      },
      {
        id: 'm11-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 30,
        q: 'Na <strong>variação do cubo (y = k · x³)</strong>, ao dobrar o valor de <strong>x</strong>, o valor de <strong>y</strong> é multiplicado por:',
        alts: ['3', '6', '8', '9'],
        correta: 2,
        res: 'Como (2x)³ = 8x³, dobrar x multiplica y por 2³ = 8.'
      },
      {
        id: 'm11-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 30,
        q: 'O gráfico de uma <strong>proporção inversa (y = k / x, com x > 0)</strong> no 1º quadrante é chamado de:',
        svg: SVG_GRAF_INV,
        alts: [
          'Reta linear com b ≠ 0.',
          'Parábola.',
          'Semirreta na origem.',
          'Hipérbole (não toca os eixos).'
        ],
        correta: 3,
        res: 'Com x·y = k constante, a curva aproxima-se dos eixos sem jamais tocá-los: é um ramo de hipérbole.'
      },
      {
        id: 'm11-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 30,
        q: 'Se 1 litro de combustível custa <strong>R$ 6,00</strong> (y = 6x), quanto se paga por <strong>10 L</strong>?',
        alts: ['R$ 30,00', 'R$ 54,00', 'R$ 66,00', 'R$ 60,00'],
        correta: 3,
        res: 'y = 6 × 10 = R$ 60,00.'
      },
      {
        id: 'm11-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 30,
        q: 'Na <strong>variação linear y = k · x + b</strong> (com b ≠ 0), o que acontece com <strong>y</strong> ao dobrar <strong>x</strong>?',
        svg: SVG_GRAF_LINEAR,
        alts: [
          'y também dobra exatamente.',
          'y não dobra, por causa da parcela fixa b.',
          'y cai pela metade.',
          'y é multiplicado por 4.'
        ],
        correta: 1,
        res: 'Com b ≠ 0, a reta não passa pela origem: dobrar x não dobra y (ex.: 2 km custa R$ 10; 4 km custa R$ 15).'
      },
      {
        id: 'm11-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 60,
        q: 'Qual é a <strong>taxa de variação</strong> (k = Δy / Δx) entre os pontos <strong>(2; 7)</strong> e <strong>(5; 16)</strong>?',
        alts: ['3', '2', '4,5', '9'],
        correta: 0,
        res: 'k = (16 − 7) ÷ (5 − 2) = 9 ÷ 3 = 3.'
      },
      {
        id: 'm11-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 60,
        q: 'A área de um quadrado é <strong>A = x²</strong>. Se o lado passa de <strong>2 m</strong> para <strong>4 m</strong>, a área vai de 4 m² para:',
        svg: SVG_GRAF_QUAD,
        alts: ['8 m²', '12 m²', '16 m²', '32 m²'],
        correta: 2,
        res: 'A(4) = 4² = 16 m² (quádruplo da área inicial).'
      },
      {
        id: 'm11-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 60,
        q: 'Na <strong>variação com o inverso do quadrado (y = k / x²)</strong>, ao dobrar a distância <strong>x</strong>, a intensidade luminosa <strong>y</strong>:',
        alts: [
          'Cai pela metade (÷ 2).',
          'Multiplica-se por 4.',
          'Permanece constante.',
          'Cai para um quarto (÷ 4).'
        ],
        correta: 3,
        res: 'Como (2x)² = 4x², dobrar x divide y por 2² = 4.'
      },
      {
        id: 'm11-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 60,
        q: 'A intensidade luminosa de uma fonte vale <strong>12 unidades</strong> a <strong>1 m</strong>. A <strong>2 m</strong> de distância (y = k/x²), ela valerá:',
        alts: ['3 unidades', '6 unidades', '4 unidades', '1,5 unidade'],
        correta: 0,
        res: 'Como a distância dobrou, a intensidade divide por 2² = 4: 12 ÷ 4 = 3 unidades.'
      },
      {
        id: 'm11-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 90,
        q: 'Um reservatório cúbico de aresta <strong>2 m</strong> comporta <strong>8 000 L</strong>. Dobrando a aresta para <strong>4 m</strong>, qual será a nova capacidade?',
        alts: ['16 000 L', '32 000 L', '64 000 L', '48 000 L'],
        correta: 2,
        res: 'V = k · x³ ⇒ k = 8 000 ÷ 8 = 1 000 L/m³. Para x = 4 m: V = 1 000 × 64 = 64 000 L (8 vezes maior).'
      },
      {
        id: 'm11-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–18', tempo: 90,
        q: 'Na corrida de aplicativo <strong>y = 2,5x + 5</strong>, um passageiro pagou <strong>R$ 22,50</strong>. Quantos quilômetros ele percorreu?',
        alts: ['6 km', '7 km', '8 km', '9 km'],
        correta: 1,
        res: '2,5x + 5 = 22,5 ⇒ 2,5x = 17,5 ⇒ x = 17,5 ÷ 2,5 = 7 km.'
      }
    ]
  };

  // =========================================================================
  // 5) 9ef-l02-mod-19 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-19'] = {
    titulo: 'Números reais',
    referencia: 'Livro 2 • Grupo 2 • Módulo 19',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm19-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 30,
        q: 'O conjunto dos <strong>números reais (ℝ)</strong> é formado pela união de quais dois conjuntos disjuntos?',
        svg: SVG_CONJ_R,
        alts: [
          'ℕ e ℤ',
          'ℚ e 𝕀',
          'ℤ e 𝕀',
          'ℕ e ℚ'
        ],
        correta: 1,
        res: 'ℝ = ℚ ∪ 𝕀, com ℚ ∩ 𝕀 = ∅: todo real é racional ou irracional, nunca os dois ao mesmo tempo.'
      },
      {
        id: 'm19-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 30,
        q: 'Qual é a característica da representação decimal de todo <strong>número irracional (𝕀)</strong>?',
        alts: [
          'Decimal exata (finita).',
          'Decimal infinita e periódica.',
          'Decimal infinita e não periódica.',
          'Sempre igual a uma fração de denominador 9.'
        ],
        correta: 2,
        res: 'Irracionais como √2, √3 e π têm infinitas casas decimais sem padrão de repetição.'
      },
      {
        id: 'm19-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 30,
        q: 'Qual dos números abaixo é <strong>irracional</strong>?',
        alts: ['0,777…', '−5', F('2', '3'), '√2'],
        correta: 3,
        res: '√2 ≈ 1,414213… é infinita e não periódica. Os demais pertencem a ℚ.'
      },
      {
        id: 'm19-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 30,
        q: 'Em relação ao número <strong>−5</strong>, qual afirmação é verdadeira?',
        alts: [
          '−5 ∈ ℤ, ℚ e ℝ (mas −5 ∉ ℕ).',
          '−5 ∈ ℕ e −5 ∈ ℤ.',
          '−5 ∈ 𝕀 e −5 ∈ ℝ.',
          '−5 ∉ ℚ.'
        ],
        correta: 0,
        res: 'Inteiros negativos não estão em ℕ, mas pertencem a ℤ, ℚ e ℝ.'
      },
      {
        id: 'm19-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 30,
        q: 'Qual relação de inclusão entre conjuntos numéricos está escrita corretamente?',
        alts: [
          'ℝ ⊂ ℚ ⊂ ℤ ⊂ ℕ',
          'ℕ ⊂ ℤ ⊂ 𝕀 ⊂ ℝ',
          'ℚ ⊂ 𝕀 ⊂ ℝ',
          'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'
        ],
        correta: 3,
        res: 'Todo natural é inteiro, todo inteiro é racional e todo racional é real: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.'
      },
      {
        id: 'm19-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 30,
        q: 'A dízima periódica <strong>0,777…</strong> equivale a qual fração irredutível?',
        alts: [F('7', '10'), F('7', '9'), F('7', '99'), F('1', '7')],
        correta: 1,
        res: 'Período de 1 algarismo (7) sobre um 9: 0,777… = 7/9 ∈ ℚ.'
      },
      {
        id: 'm19-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 60,
        q: 'Quando usamos os símbolos <strong>∈</strong> (pertence) e <strong>⊂</strong> (está contido)?',
        alts: [
          '∈ entre elemento e conjunto; ⊂ entre conjuntos.',
          '∈ entre conjuntos; ⊂ entre elemento e conjunto.',
          'Ambos podem ser trocados livremente.',
          '⊂ apenas para números negativos.'
        ],
        correta: 0,
        res: 'Exemplos: −5 ∈ ℤ (elemento em conjunto) e ℤ ⊂ ℝ (conjunto em conjunto).'
      },
      {
        id: 'm19-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 60,
        q: 'Qual dos pares de números reais está totalmente compreendido entre <strong>−2</strong> e <strong>−1</strong> na reta real?',
        svg: mkReta('Reta real destacando o intervalo entre −2 e −1', -3, 1, 4, [
          { v: -1.5, lbl: '−3/2', cor: '#7c3aed' },
          { v: -1.25, lbl: '−1,25', cor: '#059669', below: true }
        ]),
        alts: [
          '−2,5 e −1,5',
          '−0,5 e −1,25',
          '−1,5 e −1,25',
          '−2,1 e −0,9'
        ],
        correta: 2,
        res: 'Ambos satisfazem −2 < x < −1: −1,5 (= −3/2) e −1,25 ficam entre −2 e −1.'
      },
      {
        id: 'm19-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 60,
        q: 'Qual é a ordem <strong>crescente</strong> correta dos números <strong>√3</strong>, <strong>√2</strong>, <strong>1,5</strong> e <strong>π</strong>?',
        alts: [
          '√2 < √3 < 1,5 < π',
          '1,5 < √2 < √3 < π',
          '√2 < 1,5 < π < √3',
          '√2 < 1,5 < √3 < π'
        ],
        correta: 3,
        res: 'Aproximações: √2 ≈ 1,41; 1,5; √3 ≈ 1,73; π ≈ 3,14.'
      },
      {
        id: 'm19-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 60,
        q: 'Sobre a interseção <strong>ℚ ∩ 𝕀</strong>, podemos afirmar que ela é igual a:',
        alts: ['{ 0 }', '∅ (conjunto vazio)', 'ℝ', 'ℤ'],
        correta: 1,
        res: 'Nenhum número é simultaneamente racional e irracional; logo, ℚ ∩ 𝕀 = ∅.'
      },
      {
        id: 'm19-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 90,
        q: 'Quantos números <strong>inteiros</strong> pertencem ao intervalo real compreendido entre <strong>−√10</strong> e <strong>π</strong>?',
        alts: ['5', '6', '7', '8'],
        correta: 2,
        res: '−√10 ≈ −3,16 e π ≈ 3,14. Os inteiros entre eles são: −3, −2, −1, 0, 1, 2, 3 (total: 7 inteiros).'
      },
      {
        id: 'm19-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19', tempo: 90,
        q: 'A afirmação <em>“existem lacunas na reta numérica que nenhum número real ocupa”</em> é:',
        alts: [
          'Falsa: cada ponto da reta corresponde a um único número real (ℚ ∪ 𝕀).',
          'Verdadeira: os números irracionais deixam espaços vazios.',
          'Verdadeira: faltam os decimais infinitos.',
          'Falsa, pois apenas os números inteiros preenchem toda a reta.'
        ],
        correta: 0,
        res: 'O conjunto ℝ completa geometricamente a reta numérica: há correspondência exata ponto ↔ número real, sem lacunas.'
      }
    ]
  };

  // =========================================================================
  // 6) 9ef-l02-mod-20-21 — Potenciação (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-20-21'] = {
    titulo: 'Potenciação',
    referencia: 'Livro 2 • Grupo 2 • Módulos 20 e 21',
    moduloAnterior: 'Números reais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 19',
      titulo: 'O Essencial: Números Reais e Reta Numérica',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 19: Números reais',
        'Números Reais', 'ℝ = ℚ ∪ 𝕀  (ℚ ∩ 𝕀 = ∅)',
        ['1. RACIONAIS (ℚ)', 'ℕ ⊂ ℤ ⊂ ℚ', 'Exatos e dízimas periódicas'],
        ['2. IRRACIONAIS (𝕀)', 'Infinitos não periódicos', 'Ex.: √2, √3 e π'],
        ['3. SÍMBOLOS', '∈ / ∉: elemento ↔ conj.', '⊂: conjunto ↔ conjunto'],
        ['4. RETA REAL', 'Sem lacunas', '1 ponto ↔ 1 número real']
      ),
      pontos: [
        '<strong>ℝ = ℚ ∪ 𝕀</strong> e <strong>ℚ ∩ 𝕀 = ∅</strong>: nenhum número é racional e irracional ao mesmo tempo.',
        'Use <strong>∈ / ∉</strong> para elemento em conjunto (ex.: −5 ∈ ℤ) e <strong>⊂</strong> entre conjuntos (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ).',
        'Exemplos irracionais famosos: <strong>√2 ≈ 1,414…</strong>, <strong>√3 ≈ 1,732…</strong> e <strong>π ≈ 3,141…</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm20-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 30,
        q: 'Qual conjunto representa a união <strong>ℚ ∪ 𝕀</strong>?',
        alts: ['ℕ', 'ℤ', 'ℚ', 'ℝ'],
        correta: 3,
        res: 'A união dos racionais com os irracionais forma o conjunto dos números reais (ℝ).'
      },
      {
        id: 'm20-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 30,
        q: 'Entre os números abaixo, qual pertence ao conjunto <strong>𝕀</strong>?',
        alts: ['0,75', 'π', '−3', '0,333…'],
        correta: 1,
        res: 'π ≈ 3,141592… tem representação decimal infinita e não periódica.'
      },
      {
        id: 'm20-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 30,
        q: 'Qual símbolo deve preencher corretamente: <strong>ℕ ___ ℤ</strong>?',
        alts: ['∩', '∈', '∉', '⊂'],
        correta: 3,
        res: 'Entre dois conjuntos usamos está contido (⊂): ℕ ⊂ ℤ.'
      },
      {
        id: 'm20-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 30,
        q: 'O número <strong>−3</strong> pertence a qual grupo de conjuntos?',
        alts: [
          'ℕ, ℤ e ℝ',
          'ℤ, 𝕀 e ℝ',
          'ℤ, ℚ e ℝ',
          'Apenas ℕ'
        ],
        correta: 2,
        res: 'Inteiros negativos pertencem a ℤ, ℚ e ℝ, mas não a ℕ nem a 𝕀.'
      },
      {
        id: 'm20-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 30,
        q: 'Qual decimal exato equivale à fração <strong>' + F('3', '4') + '</strong>?',
        alts: ['0,34', '0,75', '0,80', '1,33'],
        correta: 1,
        res: '3 ÷ 4 = 0,75.'
      },
      {
        id: 'm20-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 60,
        q: 'A afirmação <em>“' + F('2', '3') + ' ∈ ℤ”</em> é:',
        alts: [
          'Falsa, pois 2/3 ∈ ℚ e 2/3 ∉ ℤ.',
          'Verdadeira, pois 2 e 3 são inteiros.',
          'Verdadeira, pois toda fração é inteira.',
          'Falsa, pois 2/3 é irracional.'
        ],
        correta: 0,
        res: 'A razão 2/3 não é divisível exatamente para inteiro; logo, pertence a ℚ e ℝ, mas não a ℤ.'
      },
      {
        id: 'm20-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 60,
        q: 'Qual dos números abaixo fica <strong>entre 1 e 2</strong> na reta numérica?',
        alts: ['√2', 'π', '−1,5', '√9'],
        correta: 0,
        res: '√2 ≈ 1,414…, logo 1 < √2 < 2.'
      },
      {
        id: 'm20-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19', tempo: 60,
        q: 'Qual afirmação sobre <strong>0,777…</strong> é verdadeira?',
        alts: [
          'Pertence a 𝕀 por ter infinitas casas.',
          'Pertence a ℤ por repetir o algarismo 7.',
          'Pertence a ℚ e a ℝ (pois vale 7/9).',
          'Não pode ser localizada na reta real.'
        ],
        correta: 2,
        res: 'Dízimas periódicas são sempre racionais (ℚ ⊂ ℝ).'
      }
    ],

    fechamento: [
      {
        id: 'm20-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 30,
        q: 'Na <strong>multiplicação de potências de mesma base</strong> (a<sup>b</sup> · a<sup>c</sup>), devemos:',
        alts: [
          'Conservar a base e somar os expoentes.',
          'Multiplicar as bases e somar os expoentes.',
          'Conservar a base e multiplicar os expoentes.',
          'Conservar a base e subtrair os expoentes.'
        ],
        correta: 0,
        res: '1ª propriedade: aᵇ · aᶜ = aᵇ⁺ᶜ.'
      },
      {
        id: 'm20-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 30,
        q: 'Para toda base real não nula (a ∈ ℝ*), quanto vale <strong>a<sup>0</sup></strong>?',
        alts: ['0', 'a', '1', '−1'],
        correta: 2,
        res: 'Como aᵇ ÷ aᵇ = 1 e aᵇ ÷ aᵇ = aᵇ⁻ᵇ = a⁰, temos a⁰ = 1.'
      },
      {
        id: 'm20-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 30,
        q: 'Qual é o valor de <strong>2<sup>−3</sup></strong>?',
        alts: ['−6', '−8', F('1', '6'), F('1', '8')],
        correta: 3,
        res: 'Expoente negativo inverte a base: 2⁻³ = 1/2³ = 1/8.'
      },
      {
        id: 'm20-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 30,
        q: 'Reduzindo a uma só potência, <strong>10<sup>−8</sup> · 10<sup>12</sup></strong> é igual a:',
        alts: ['10<sup>−96</sup>', '10<sup>4</sup>', '10<sup>20</sup>', '10<sup>−4</sup>'],
        correta: 1,
        res: 'Conserva-se a base 10 e somam-se os expoentes: −8 + 12 = 4 ⇒ 10⁴.'
      },
      {
        id: 'm20-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 30,
        q: 'Qual é o resultado de <strong>(−3)<sup>2</sup></strong> e de <strong>−3<sup>2</sup></strong>, respectivamente?',
        svg: mkCards('Comparação de sinais e parênteses em potenciação', 'Atenção aos Parênteses!', [
          { t: 'COM PARÊNTESES', v: '(−3)²', s: '(−3) · (−3)', bg: '#ecfdf5', bd: '#10b981', tc: '#047857', vc: '#065f46' },
          { t: 'SEM PARÊNTESES', v: '−3²', s: '−(3 · 3)', bg: '#fef2f2', bd: '#ef4444', tc: '#b91c1c', vc: '#991b1b' }
        ], 'O expoente afeta o sinal apenas quando há parênteses'),
        alts: ['+9 e −9', '+9 e +9', '−9 e −9', '−9 e +9'],
        correta: 0,
        res: '(−3)² = (−3)(−3) = +9; já −3² = −(3²) = −9.'
      },
      {
        id: 'm20-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 30,
        q: 'Qual é o efeito do <strong>expoente inteiro negativo</strong> sobre uma fração (' + F('a', 'b') + ')<sup>−n</sup>?',
        alts: [
          'Torna o resultado sempre negativo.',
          'Zera o numerador da fração.',
          'Multiplica a fração por −n.',
          'Inverte a base (' + F('b', 'a') + ') e troca o sinal do expoente para +n.'
        ],
        correta: 3,
        res: 'Por definição, (a/b)⁻ⁿ = (b/a)ⁿ (com a, b ∈ ℝ*).'
      },
      {
        id: 'm20-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 60,
        q: 'Comparando <strong>(5<sup>2</sup>)<sup>3</sup></strong> e <strong>5<sup>2<sup>3</sup></sup></strong>, obtemos respectivamente:',
        alts: [
          '5<sup>5</sup> e 5<sup>6</sup>',
          '5<sup>6</sup> e 5<sup>8</sup>',
          '5<sup>6</sup> e 5<sup>6</sup>',
          '5<sup>8</sup> e 5<sup>6</sup>'
        ],
        correta: 1,
        res: 'Com parênteses: 5²·³ = 5⁶. Sem parênteses, resolve-se primeiro 2³ = 8 ⇒ 5⁸.'
      },
      {
        id: 'm20-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 60,
        q: 'Calcule o valor de <strong>(' + F('3', '2') + ')<sup>−2</sup></strong>.',
        alts: [F('4', '9'), F('9', '4'), '−' + F('9', '4'), '−' + F('4', '9')],
        correta: 0,
        res: '(3/2)⁻² = (2/3)² = 4/9.'
      },
      {
        id: 'm20-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 60,
        q: 'Qual é o valor de <strong>7<sup>8</sup> ÷ 7<sup>6</sup> + (−12)<sup>0</sup></strong>?',
        alts: ['49', '50', '15', '48'],
        correta: 1,
        res: '7⁸⁻⁶ + 1 = 7² + 1 = 49 + 1 = 50.'
      },
      {
        id: 'm20-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 60,
        q: 'Qual propriedade justifica escrever <strong>(4 · 3)<sup>2</sup> = 4<sup>2</sup> · 3<sup>2</sup></strong>?',
        alts: [
          'Potência de um quociente.',
          'Potência de uma potência.',
          'Potência de um produto.',
          'Divisão de potências de mesma base.'
        ],
        correta: 2,
        res: '3ª propriedade: (a · b)ᶜ = aᶜ · bᶜ.'
      },
      {
        id: 'm20-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 90,
        q: 'Determine o valor exato da expressão: <strong>E = ' + F('(2<sup>3</sup>)<sup>2</sup> · 2<sup>−4</sup>', '2<sup>0</sup>') + ' + (' + F('3', '2') + ')<sup>−2</sup></strong>.',
        alts: [F('13', '9'), F('36', '9'), F('40', '9'), F('20', '9')],
        correta: 2,
        res: '(2⁶ · 2⁻⁴)/1 + (2/3)² = 2² + 4/9 = 4 + 4/9 = 40/9.'
      },
      {
        id: 'm20-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 20–21', tempo: 90,
        q: 'Simplifique <strong>' + F('[(−3)<sup>4</sup>]<sup>2</sup>', '(−3)<sup>6</sup>') + '</strong>:',
        alts: ['−9', '−3', '3', '9'],
        correta: 3,
        res: '[(−3)⁴]² = (−3)⁸. Dividindo por (−3)⁶: (−3)⁸⁻⁶ = (−3)² = 9.'
      }
    ]
  };

  // =========================================================================
  // 7) 9ef-l02-mod-22-23 — Notação científica (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-22-23'] = {
    titulo: 'Notação científica',
    referencia: 'Livro 2 • Grupo 2 • Módulos 22 e 23',
    moduloAnterior: 'Potenciação',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 20 e 21',
      titulo: 'O Essencial: Propriedades da Potenciação',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 20 e 21: Potenciação',
        'Potenciação', 'a ∈ ℝ • b, c ∈ ℤ',
        ['1. MESMA BASE', 'Produto: aᵇ · aᶜ = aᵇ⁺ᶜ', 'Divisão: aᵇ ÷ aᶜ = aᵇ⁻ᶜ'],
        ['2. POTÊNCIA DE POTÊNCIA', '(aᵇ)ᶜ = aᵇ·ᶜ', 'Cuidado: (5²)³ ≠ 5²³'],
        ['3. EXPOENTE ZERO', 'a⁰ = 1 (a ≠ 0)', 'Ex.: (−12)⁰ = 1'],
        ['4. EXPOENTE NEGATIVO', 'a⁻ᵇ = 1 / aᵇ', '(a/b)⁻ⁿ = (b/a)ⁿ']
      ),
      pontos: [
        'Produto e divisão de mesma base: <strong>some os expoentes</strong> na multiplicação e <strong>subtraia</strong> na divisão.',
        '<strong>Expoente zero</strong>: para toda base não nula, <strong>a⁰ = 1</strong>.',
        '<strong>Expoente negativo</strong> inverte a base e troca o sinal do expoente: <strong>2⁻³ = 1/8</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm22-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 30,
        q: 'Na divisão <strong>10<sup>17</sup> ÷ 10<sup>15</sup></strong>, o resultado em potência de base 10 é:',
        alts: ['10<sup>32</sup>', '10<sup>1,1</sup>', '10<sup>−2</sup>', '10<sup>2</sup>'],
        correta: 3,
        res: 'Conservamos a base 10 e subtraímos os expoentes: 17 − 15 = 2 ⇒ 10².'
      },
      {
        id: 'm22-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 30,
        q: 'Quanto vale <strong>10<sup>0</sup></strong>?',
        alts: ['1', '0', '10', '−1'],
        correta: 0,
        res: 'Toda potência de base não nula com expoente zero é igual a 1.'
      },
      {
        id: 'm22-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 30,
        q: 'Qual é a forma decimal de <strong>10<sup>−3</sup></strong>?',
        alts: ['0,03', '−0,001', '0,001', '0,0001'],
        correta: 2,
        res: '10⁻³ = 1/10³ = 1/1 000 = 0,001.'
      },
      {
        id: 'm22-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 30,
        q: 'Para calcular <strong>10<sup>−8</sup> · 10<sup>15</sup></strong>, aplicamos a 1ª propriedade e obtemos:',
        alts: ['10<sup>−23</sup>', '10<sup>−7</sup>', '10<sup>23</sup>', '10<sup>7</sup>'],
        correta: 3,
        res: 'Somando os expoentes: −8 + 15 = 7 ⇒ 10⁷.'
      },
      {
        id: 'm22-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 30,
        q: 'Em <strong>10<sup>−5</sup></strong>, o sinal negativo no expoente significa:',
        alts: [
          'Que o número é menor que zero (negativo).',
          'Que a base foi invertida (1/10⁵ = 0,00001).',
          'Que o resultado vale −50.',
          'Que a potência é nula.'
        ],
        correta: 1,
        res: 'Expoente negativo indica inverso multiplicativo, mantendo o número positivo (0,00001 > 0).'
      },
      {
        id: 'm22-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 60,
        q: 'Simplifique <strong>(10<sup>2</sup>)<sup>−3</sup> · 10<sup>8</sup></strong>:',
        alts: ['10<sup>2</sup>', '10<sup>14</sup>', '10<sup>−2</sup>', '10<sup>3</sup>'],
        correta: 0,
        res: '10⁻⁶ · 10⁸ = 10⁻⁶⁺⁸ = 10².'
      },
      {
        id: 'm22-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 60,
        q: 'A igualdade <strong>' + F('10<sup>5</sup>', '10<sup>−2</sup>') + ' = 10<sup>3</sup></strong> está errada porque:',
        alts: [
          'Deveria multiplicar os expoentes.',
          'O certo é 10⁵ − 10⁻².',
          'Na divisão, subtraímos: 5 − (−2) = 7, logo 10⁷.',
          'Potências negativas não podem ficar no denominador.'
        ],
        correta: 2,
        res: '5 − (−2) = 5 + 2 = 7 ⇒ 10⁷.'
      },
      {
        id: 'm22-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 20–21', tempo: 60,
        q: 'Decompondo <strong>2 345</strong> em potências de 10, o algarismo <strong>3</strong> multiplica qual potência?',
        alts: ['10<sup>3</sup>', '10<sup>2</sup>', '10<sup>1</sup>', '10<sup>0</sup>'],
        correta: 1,
        res: '2 345 = 2·10³ + 3·10² + 4·10¹ + 5·10⁰.'
      }
    ],

    fechamento: [
      {
        id: 'm22-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 30,
        q: 'Na notação científica <strong>a · 10<sup>n</sup></strong>, qual condição a mantissa <strong>a</strong> deve obedecer?',
        alts: [
          '1 ≤ a < 10 (e n ∈ ℤ)',
          '0 < a < 1',
          '10 ≤ a < 100',
          'a deve ser número inteiro'
        ],
        correta: 0,
        res: 'Por padrão, a mantissa tem apenas um algarismo não nulo antes da vírgula: 1 ≤ a < 10.'
      },
      {
        id: 'm22-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 30,
        q: 'Qual dos números abaixo está escrito corretamente em <strong>notação científica</strong>?',
        alts: ['43 · 10<sup>4</sup>', '0,43 · 10<sup>6</sup>', '4,3 · 10<sup>5</sup>', '10,2 · 10<sup>3</sup>'],
        correta: 2,
        res: 'Somente 4,3 satisfaz 1 ≤ a < 10.'
      },
      {
        id: 'm22-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 30,
        q: 'Escreva <strong>0,000 045</strong> em notação científica:',
        alts: ['4,5 · 10<sup>5</sup>', '4,5 · 10<sup>−5</sup>', '45 · 10<sup>−6</sup>', '4,5 · 10<sup>−4</sup>'],
        correta: 1,
        res: 'A vírgula desloca 5 casas para a direita até 4,5 ⇒ expoente −5: 4,5 · 10⁻⁵.'
      },
      {
        id: 'm22-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 30,
        q: 'Na nanociência, 1 micrômetro (µm) e 1 nanômetro (nm) equivalem, em metros, respectivamente a:',
        svg: SVG_ESCALA_10,
        alts: [
          '10<sup>−3</sup> m e 10<sup>−6</sup> m',
          '10<sup>6</sup> m e 10<sup>9</sup> m',
          '10<sup>−9</sup> m e 10<sup>−6</sup> m',
          '10<sup>−6</sup> m e 10<sup>−9</sup> m'
        ],
        correta: 3,
        res: '1 µm = 10⁻⁶ m (milionésimo do metro) e 1 nm = 10⁻⁹ m (bilionésimo do metro).'
      },
      {
        id: 'm22-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 30,
        q: 'Em uma potência de base 10 com <strong>expoente positivo</strong> (como 10<sup>5</sup>), o expoente indica diretamente:',
        alts: [
          'A mantissa da notação científica.',
          'O número de casas decimais antes do 1.',
          'Que o resultado é menor que 1.',
          'A quantidade de zeros após o algarismo 1.'
        ],
        correta: 3,
        res: '10¹ = 10, 10³ = 1 000, 10⁵ = 100 000: o expoente positivo indica a quantidade de zeros após o 1.'
      },
      {
        id: 'm22-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 30,
        q: 'Efetue a divisão: <strong>(8 · 10<sup>17</sup>) ÷ (2 · 10<sup>15</sup>)</strong>.',
        alts: ['4 · 10<sup>32</sup>', '4 · 10<sup>2</sup>', '6 · 10<sup>2</sup>', '4 · 10<sup>−2</sup>'],
        correta: 1,
        res: '(8 ÷ 2) · 10¹⁷⁻¹⁵ = 4 · 10².'
      },
      {
        id: 'm22-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 60,
        q: 'Efetue a adição e ajuste o resultado para notação científica: <strong>6 · 10<sup>5</sup> + 7 · 10<sup>5</sup></strong>.',
        alts: ['13 · 10<sup>5</sup>', '1,3 · 10<sup>4</sup>', '1,3 · 10<sup>6</sup>', '1,3 · 10<sup>10</sup>'],
        correta: 2,
        res: '(6 + 7) · 10⁵ = 13 · 10⁵. Ajustando 13 = 1,3 · 10¹: 1,3 · 10⁶.'
      },
      {
        id: 'm22-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 60,
        q: 'Calcule o produto: <strong>(3 · 10<sup>−8</sup>) · (2 · 10<sup>15</sup>)</strong>.',
        alts: ['6 · 10<sup>7</sup>', '5 · 10<sup>7</sup>', '6 · 10<sup>23</sup>', '6 · 10<sup>−7</sup>'],
        correta: 0,
        res: '(3 · 2) · 10⁻⁸⁺¹⁵ = 6 · 10⁷.'
      },
      {
        id: 'm22-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 60,
        q: 'Ao ajustar <strong>13 · 10<sup>5</sup></strong> para a forma padrão <strong>1,3 · 10<sup>n</sup></strong>, por que o expoente <strong>aumenta</strong> de 5 para 6?',
        alts: [
          'Porque toda soma aumenta o expoente em 1.',
          'Porque dividimos 13 por 10 e compensamos multiplicando 10⁵ por 10¹.',
          'Porque 1,3 é maior que 13.',
          'Para eliminar a vírgula do número.'
        ],
        correta: 1,
        res: '13 · 10⁵ = (1,3 · 10¹) · 10⁵ = 1,3 · 10⁶, mantendo o valor exatamente igual.'
      },
      {
        id: 'm22-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 60,
        q: 'Para somar ou subtrair dois números em notação científica, é obrigatório que eles tenham:',
        alts: [
          'A mesma mantissa a.',
          'Sinais opostos nos expoentes.',
          'Expoentes obrigatoriamente positivos.',
          'O mesmo expoente n na base 10.'
        ],
        correta: 3,
        res: 'Só podemos colocar a potência 10ⁿ em evidência quando ambos os termos têm o mesmo expoente n.'
      },
      {
        id: 'm22-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 90,
        q: 'Uma amostra tem <strong>450 000</strong> microrganismos por mL, cada um com massa <strong>0,000 002 g</strong>. Qual é a massa total em <strong>10 mL</strong>?',
        alts: ['9 · 10<sup>−1</sup> g', '9 · 10<sup>1</sup> g', '9 · 10<sup>0</sup> g (9 g)', '4,5 · 10<sup>1</sup> g'],
        correta: 2,
        res: 'Em 10 mL: 4,5 · 10⁶ microrganismos. Massa = (4,5 · 10⁶) · (2 · 10⁻⁶) = 9 · 10⁰ g = 9 g.'
      },
      {
        id: 'm22-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 22–23', tempo: 90,
        q: 'A massa de um átomo de hidrogênio é <strong>1,66 · 10<sup>−24</sup> g</strong>. Qual é a massa aproximada de <strong>10<sup>23</sup> átomos</strong>?',
        alts: ['1,66 · 10<sup>−1</sup> g', '1,66 · 10<sup>1</sup> g', '1,66 · 10<sup>−47</sup> g', '1,66 · 10<sup>47</sup> g'],
        correta: 0,
        res: '(1,66 · 10⁻²⁴) · 10²³ = 1,66 · 10⁻¹ g (0,166 g).'
      }
    ]
  };

  // =========================================================================
  // 8) 9ef-l02-mod-24 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-24'] = {
    titulo: 'Radiciação',
    referencia: 'Livro 2 • Grupo 2 • Módulo 24',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm24-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 30,
        q: 'Na igualdade <strong>ⁿ√a = b ⇔ bⁿ = a</strong>, os termos <strong>n</strong>, <strong>a</strong> e <strong>b</strong> são chamados, respectivamente, de:',
        alts: [
          'Índice, radicando e raiz.',
          'Expoente, base e potência.',
          'Divisor, dividendo e quociente.',
          'Antecedente, consequente e razão.'
        ],
        correta: 0,
        res: 'Em ⁿ√a = b: n é o índice (n ∈ ℕ, n > 1), a é o radicando e b é a raiz.'
      },
      {
        id: 'm24-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 30,
        q: 'Quando o índice <strong>não aparece</strong> escrito no radical (como em √9), trata-se de qual índice?',
        alts: ['Índice 1', 'Índice 2 (raiz quadrada)', 'Índice 3 (raiz cúbica)', 'Índice 0'],
        correta: 1,
        res: 'Por convenção, o radical sem índice indicado corresponde à raiz quadrada (índice 2).'
      },
      {
        id: 'm24-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 30,
        q: 'Qual das expressões abaixo <strong>não existe</strong> no conjunto dos números reais (ℝ)?',
        alts: ['³√−64', '⁵√−32', '√−9', '√25'],
        correta: 2,
        res: 'Não existe número real que elevado a expoente par (como 2) resulte em número negativo (−9).'
      },
      {
        id: 'm24-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 30,
        q: 'Qual é o valor de <strong>³√−64</strong> em ℝ?',
        alts: ['+4', '−8', 'Não existe em ℝ', '−4'],
        correta: 3,
        res: 'Como o índice 3 é ímpar e (−4)³ = −64, temos ³√−64 = −4.'
      },
      {
        id: 'm24-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 30,
        q: 'Por definição em ℝ, qual é o valor exato de <strong>√25</strong>?',
        alts: ['−5', '+5 (apenas o não negativo)', '±5', '0'],
        correta: 1,
        res: 'Embora (−5)² = 25, o símbolo √25 indica apenas a raiz quadrada não negativa: +5.'
      },
      {
        id: 'm24-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 30,
        q: 'Qual é o valor de <strong>⁵√−32</strong>?',
        alts: ['−2', '+2', '−16', 'Não existe em ℝ'],
        correta: 0,
        res: 'Pois (−2)⁵ = −32.'
      },
      {
        id: 'm24-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 60,
        q: 'Quando o radicando <strong>a</strong> é negativo e o índice <strong>n</strong> é <strong>ímpar</strong>, o resultado de ⁿ√a em ℝ:',
        alts: [
          'Não existe em ℝ.',
          'É sempre positivo.',
          'É um número real negativo.',
          'É sempre zero.'
        ],
        correta: 2,
        res: 'Potência de base negativa e expoente ímpar resulta em número negativo (ex.: ³√−8 = −2).'
      },
      {
        id: 'm24-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 60,
        q: 'Entre quais dois números inteiros consecutivos está localizada a raiz não exata <strong>√20</strong>?',
        alts: ['3 e 4', '4 e 5', '5 e 6', '6 e 7'],
        correta: 1,
        res: 'Como 4² = 16 e 5² = 25, temos 16 < 20 < 25 ⇒ 4 < √20 < 5.'
      },
      {
        id: 'm24-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 60,
        q: 'Sabendo que <strong>(4,4)² = 19,36</strong> e <strong>(4,5)² = 20,25</strong>, qual é a melhor aproximação de <strong>√20</strong> com 1 casa decimal?',
        alts: ['4,4', '4,3', '4,6', '4,5'],
        correta: 3,
        res: '|20 − 20,25| = 0,25 < |20 − 19,36| = 0,64 ⇒ √20 ≈ 4,5.'
      },
      {
        id: 'm24-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 60,
        q: 'Quando um número inteiro positivo <strong>não é quadrado perfeito</strong> (como 20 ou 30), sua raiz quadrada pertence a qual conjunto?',
        alts: ['Irracionais (𝕀)', 'Naturais (ℕ)', 'Inteiros (ℤ)', 'Racionais (ℚ)'],
        correta: 0,
        res: 'A raiz quadrada de qualquer inteiro positivo não quadrado perfeito é um número irracional.'
      },
      {
        id: 'm24-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 90,
        q: 'Estimando <strong>√30</strong> com uma casa decimal — sabendo que (5,4)² = 29,16 e (5,5)² = 30,25 — concluímos que:',
        svg: SVG_EST_30,
        alts: [
          '√30 ≈ 5,4',
          '√30 ≈ 5,6',
          '√30 ≈ 5,5',
          '√30 ≈ 5,3'
        ],
        correta: 2,
        res: '30 está a 0,25 de 30,25 e a 0,84 de 29,16; logo √30 ≈ 5,5 (calculadora: 5,4772…).'
      },
      {
        id: 'm24-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 24', tempo: 90,
        q: 'Quantos números <strong>inteiros</strong> estão compreendidos entre <strong>√10</strong> e <strong>√55</strong>?',
        alts: ['2', '3', '5', '4'],
        correta: 3,
        res: '√10 ≈ 3,16 e √55 ≈ 7,42. Os inteiros entre eles são 4, 5, 6 e 7 (total: 4 inteiros).'
      }
    ]
  };

  // =========================================================================
  // 9) 9ef-l02-mod-25-26 — Propriedades da radiciação (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-25-26'] = {
    titulo: 'Propriedades da radiciação',
    referencia: 'Livro 2 • Grupo 2 • Módulos 25 e 26',
    moduloAnterior: 'Radiciação',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 24',
      titulo: 'O Essencial: Radiciação e Existência em ℝ',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 24: Radiciação',
        'Radiciação', 'ⁿ√a = b ⇔ bⁿ = a',
        ['1. ELEMENTOS', 'n = índice (n > 1)', 'a = radicando • b = raiz'],
        ['2. a ≥ 0', 'ⁿ√a existe em ℝ', 'e é sempre ≥ 0 (ex.: √25 = 5)'],
        ['3. a < 0', 'n par: ∉ ℝ (ex.: √−9)', 'n ímpar: < 0 (ex.: ³√−64 = −4)'],
        ['4. ESTIMATIVA', 'Enquadre entre inteiros', '4 < √20 < 5 → √20 ≈ 4,5']
      ),
      pontos: [
        'A radiciação é a <strong>operação inversa da potenciação</strong>: <strong>ⁿ√a = b ⇔ bⁿ = a</strong>.',
        'Em ℝ: <strong>√−9 ∉ ℝ</strong> (índice par, radicando negativo), mas <strong>³√−64 = −4</strong> (índice ímpar).',
        'Raízes não exatas são <strong>irracionais</strong>: enquadre entre quadrados perfeitos e refine em décimos.'
      ]
    },

    abertura: [
      {
        id: 'm25-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 30,
        q: 'Qual é a operação inversa da <strong>potenciação</strong>?',
        alts: ['Multiplicação', 'Divisão', 'Radiciação', 'Subtração'],
        correta: 2,
        res: 'ⁿ√a = b ⇔ bⁿ = a.'
      },
      {
        id: 'm25-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 30,
        q: 'Em <strong>³√27 = 3</strong>, qual número é o <strong>radicando</strong>?',
        alts: ['27', '3 (índice)', '3 (raiz)', '0'],
        correta: 0,
        res: 'O radicando é o valor sob o sinal do radical: 27.'
      },
      {
        id: 'm25-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 30,
        q: 'Qual afirmação sobre <strong>√−16</strong> em ℝ é correta?',
        alts: ['Vale −4', 'Vale +4', 'Não existe em ℝ', 'Vale ±4'],
        correta: 2,
        res: 'Índice par com radicando negativo não tem raiz real.'
      },
      {
        id: 'm25-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 30,
        q: 'Calcule <strong>³√8</strong>:',
        alts: ['4', '2', '3', '8'],
        correta: 1,
        res: 'Pois 2³ = 8.'
      },
      {
        id: 'm25-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 30,
        q: 'Por definição, <strong>√9</strong> é igual a:',
        alts: ['−3', '±3', '9', '+3'],
        correta: 3,
        res: 'A raiz quadrada principal é sempre não negativa: √9 = 3.'
      },
      {
        id: 'm25-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 60,
        q: 'Qual raiz quadrada está situada entre <strong>5 e 6</strong> na reta real?',
        alts: ['√30', '√20', '√40', '√15'],
        correta: 0,
        res: '5² = 25 < 30 < 36 = 6² ⇒ 5 < √30 < 6.'
      },
      {
        id: 'm25-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 60,
        q: 'Calcule <strong>³√−27 + √16</strong>:',
        alts: ['7', '−7', '−1', '1'],
        correta: 3,
        res: '³√−27 = −3 e √16 = 4 ⇒ −3 + 4 = 1.'
      },
      {
        id: 'm25-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 24', tempo: 60,
        q: 'Para <strong>a ≥ 0</strong>, a raiz <strong>ⁿ√a</strong> é sempre:',
        alts: [
          'Um número real negativo.',
          'Um número real não negativo (≥ 0).',
          'Um número irracional.',
          'Um número inteiro.'
        ],
        correta: 1,
        res: 'Qualquer raiz de radicando não negativo é sempre real e ≥ 0.'
      }
    ],

    fechamento: [
      {
        id: 'm25-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Para <strong>a ≥ 0</strong> e <strong>n > 1</strong>, quanto vale <strong>ⁿ√(aⁿ)</strong> (1ª propriedade)?',
        alts: ['a', 'a²', 'n', '1'],
        correta: 0,
        res: 'Índice igual ao expoente do radicando não negativo cancela o radical: ⁿ√(aⁿ) = a.'
      },
      {
        id: 'm25-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Como escrevemos <strong>⁵√(10⁴)</strong> na forma de potência com expoente fracionário (4ª propriedade)?',
        alts: ['10<sup>5/4</sup>', '10<sup>4/5</sup>', '10<sup>20</sup>', '4<sup>10/5</sup>'],
        correta: 1,
        res: 'ⁿ√(aᵇ) = aᵇ/ⁿ: o expoente vira numerador e o índice vira denominador (10⁴/⁵).'
      },
      {
        id: 'm25-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Usando a recíproca da 2ª propriedade, calcule <strong>√5 · √20</strong>:',
        alts: ['√25 = 5', '25', '10', '100'],
        correta: 2,
        res: '√5 · √20 = √(5 · 20) = √100 = 10.'
      },
      {
        id: 'm25-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Usando a recíproca da 3ª propriedade, calcule <strong>³√56 ÷ ³√7</strong>:',
        alts: ['8', '³√49', '4', '2'],
        correta: 3,
        res: '³√(56 ÷ 7) = ³√8 = 2.'
      },
      {
        id: 'm25-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'A igualdade <strong>√(9 + 16) = √9 + √16</strong> é:',
        svg: mkCards('Armadilha clássica: raiz da soma versus soma das raízes', 'Verifique a Armadilha!', [
          { t: '√(9 + 16)', v: '√25 = 5', s: 'correto', bg: '#ecfdf5', bd: '#10b981', tc: '#047857', vc: '#065f46' },
          { t: '√9 + √16', v: '3 + 4 = 7', s: 'valor diferente!', bg: '#fef2f2', bd: '#ef4444', tc: '#b91c1c', vc: '#991b1b' }
        ], 'As propriedades valem para produto e quociente — nunca para soma/subtração!'),
        alts: [
          'Falsa, pois 5 ≠ 7.',
          'Verdadeira pela 2ª propriedade.',
          'Verdadeira apenas para raízes exatas.',
          'Verdadeira pela 1ª propriedade.'
        ],
        correta: 0,
        res: '√(9 + 16) = √25 = 5, enquanto √9 + √16 = 3 + 4 = 7. A raiz NÃO distribui na soma!'
      },
      {
        id: 'm25-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Calcule <strong>√(4 · 9 · 25)</strong> aplicando a raiz de um produto:',
        alts: ['38', '30', '90', '15'],
        correta: 1,
        res: '√4 · √9 · √25 = 2 · 3 · 5 = 30.'
      },
      {
        id: 'm25-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Qual propriedade permite transformar <strong>√3 · √12</strong> em <strong>√36 = 6</strong> sem aproximar raízes?',
        alts: [
          '1ª propriedade (índice = expoente).',
          '4ª propriedade (expoente fracionário).',
          'Recíproca da 2ª propriedade (raiz de um produto).',
          'Recíproca da 3ª propriedade (raiz de um quociente).'
        ],
        correta: 2,
        res: 'ⁿ√a · ⁿ√b = ⁿ√(a · b) une dois radicais de mesmo índice sob um único radical.'
      },
      {
        id: 'm25-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Determine o valor exato de <strong>√(7<sup>6</sup>)</strong> usando expoente fracionário:',
        alts: ['7<sup>2</sup> = 49', '7<sup>3</sup> = 343', '7<sup>4</sup> = 2 401', '7<sup>12</sup>'],
        correta: 1,
        res: '√(7⁶) = 7⁶/² = 7³ = 343.'
      },
      {
        id: 'm25-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Na 3ª propriedade <strong>ⁿ√(a / b) = ⁿ√a / ⁿ√b</strong>, qual restrição é obrigatória para <strong>b</strong>?',
        alts: ['b ≥ 0', 'b ≠ 1', 'b < 0', 'b > 0'],
        correta: 3,
        res: 'Como b está no denominador, além de não negativo ele não pode ser zero (b > 0).'
      },
      {
        id: 'm25-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Calcule <strong>³√81 ÷ ³√3</strong>:',
        alts: ['3', '9', '27', '³√78'],
        correta: 0,
        res: '³√(81 ÷ 3) = ³√27 = 3.'
      },
      {
        id: 'm25-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 90,
        q: 'Determine o valor exato da expressão: <strong>M = √2 · √18 + ' + F('³√81', '³√3') + ' + ⁴√(5<sup>8</sup>)</strong>.',
        alts: ['19', '31', '34', '39'],
        correta: 2,
        res: '√36 + ³√27 + 5⁸/⁴ = 6 + 3 + 5² = 6 + 3 + 25 = 34.'
      },
      {
        id: 'm25-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 90,
        q: 'Um estudante escreveu <strong>√(a²) = a</strong> para qualquer número real <strong>a</strong>. Quando essa igualdade <strong>falha</strong>?',
        alts: [
          'Quando a é um número primo.',
          'Quando a = 0.',
          'Quando a > 1.',
          'Quando a é negativo (ex.: √((−5)²) = +5 ≠ −5).'
        ],
        correta: 3,
        res: 'Por isso a 1ª propriedade exige a ≥ 0. Para a negativo, √(a²) = |a| = −a.'
      }
    ]
  };

  // =========================================================================
  // 10) 9ef-l02-mod-27 — Simplificação de radicais (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-27'] = {
    titulo: 'Simplificação de radicais',
    referencia: 'Livro 2 • Grupo 2 • Módulo 27',
    moduloAnterior: 'Propriedades da radiciação',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 25 e 26',
      titulo: 'O Essencial: 4 Propriedades da Radiciação',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 25 e 26: Propriedades da radiciação',
        'Propriedades', 'n ∈ ℕ, n > 1 • a, b ≥ 0',
        ['1ª PROPRIEDADE', 'ⁿ√(aⁿ) = a', 'Ex.: √(5²) = 5'],
        ['2ª PRODUTO', 'ⁿ√(a·b) = ⁿ√a · ⁿ√b', 'Rec.: √5·√20 = √100 = 10'],
        ['3ª QUOCIENTE', 'ⁿ√(a/b) = ⁿ√a / ⁿ√b', 'Rec.: ³√56/³√7 = ³√8 = 2'],
        ['4ª EXPOENTE FRAC.', 'ⁿ√(aᵇ) = aᵇ/ⁿ', 'Ex.: √(7⁶) = 7³ = 343']
      ),
      pontos: [
        'As propriedades e suas recíprocas valem para <strong>produto</strong> e <strong>quociente</strong> — <strong>nunca para soma</strong>!',
        '<strong>ⁿ√(aⁿ) = a</strong> (com a ≥ 0) e <strong>ⁿ√(aᵇ) = aᵇ/ⁿ</strong> permitem simplificar potências dentro do radical.',
        'Juntar radicais de mesmo índice evita aproximações precoces (ex.: <strong>√2 · √18 = √36 = 6</strong>).'
      ]
    },

    abertura: [
      {
        id: 'm27-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Quanto vale <strong>³√(7³)</strong>?',
        alts: ['3', '7', '21', '343'],
        correta: 1,
        res: 'Pela 1ª propriedade, ⁿ√(aⁿ) = a ⇒ ³√(7³) = 7.'
      },
      {
        id: 'm27-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Qual propriedade permite separar <strong>√(25 · 2)</strong> em <strong>√25 · √2</strong>?',
        alts: [
          'Raiz de um produto (2ª propriedade).',
          'Raiz de um quociente (3ª propriedade).',
          'Expoente fracionário (4ª propriedade).',
          'Regra de três simples.'
        ],
        correta: 0,
        res: 'ⁿ√(a · b) = ⁿ√a · ⁿ√b.'
      },
      {
        id: 'm27-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Calcule <strong>√3 · √12</strong>:',
        alts: ['√15', '12', '6', '18'],
        correta: 2,
        res: '√(3 · 12) = √36 = 6.'
      },
      {
        id: 'm27-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'A potência <strong>a<sup>b/n</sup></strong> equivale ao radical:',
        alts: ['ᵇ√(aⁿ)', 'ⁿ√(a + b)', 'ᵃ√(bⁿ)', 'ⁿ√(aᵇ)'],
        correta: 3,
        res: 'Quem está na sombra (denominador n) vai para fora (índice); quem está no sol (b) fica dentro.'
      },
      {
        id: 'm27-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Qual igualdade abaixo é <strong>falsa</strong>?',
        alts: [
          '√(4 · 9) = 2 · 3',
          '√(4 + 9) = 2 + 3',
          '√(9 / 4) = 3 / 2',
          '√(5²) = 5'
        ],
        correta: 1,
        res: '√13 ≠ 5; a raiz não se distribui sobre a adição.'
      },
      {
        id: 'm27-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 60,
        q: 'Qual é o valor de <strong>³√(2³ · 3³)</strong>?',
        alts: ['6', '5', '9', '12'],
        correta: 0,
        res: '³√(2³) · ³√(3³) = 2 · 3 = 6.'
      },
      {
        id: 'm27-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 60,
        q: 'Usando a 4ª propriedade, <strong>³√(5<sup>6</sup>)</strong> é igual a:',
        alts: ['5', '5³ = 125', '5² = 25', '5⁹'],
        correta: 2,
        res: '5⁶/³ = 5² = 25.'
      },
      {
        id: 'm27-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 25–26', tempo: 60,
        q: 'Para retirar um fator <strong>p<sup>m</sup></strong> de dentro de uma raiz de índice <strong>n</strong>, é útil agrupar expoentes:',
        alts: [
          'Ímpares menores que n.',
          'Sempre iguais a 1.',
          'Maiores que o radicando.',
          'Múltiplos do índice n.'
        ],
        correta: 3,
        res: 'Cada expoente múltiplo de n sai da raiz dividido por n (ex.: p⁶ sai de √ como p³).'
      }
    ],

    fechamento: [
      {
        id: 'm27-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 30,
        q: 'Na escrita matemática <strong>5√2</strong> (sem sinal entre 5 e √2), qual operação está implícita?',
        alts: ['Adição (5 + √2)', 'Multiplicação (5 · √2)', 'Divisão (5 ÷ √2)', 'Potenciação (5^√2)'],
        correta: 1,
        res: 'A justaposição de um número e um radical representa sempre o produto: 5√2 = 5 · √2.'
      },
      {
        id: 'm27-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 30,
        q: 'Qual técnica usamos para <strong>simplificar um radical</strong> cujo radicando não é potência perfeita?',
        alts: [
          'Dividir o radicando por 2 uma única vez.',
          'Arredondar o radicando para a dezena mais próxima.',
          'Somar 1 ao índice do radical.',
          'Decompor o radicando em fatores primos.'
        ],
        correta: 3,
        res: 'Fatorar em números primos revela os expoentes iguais ou múltiplos do índice.'
      },
      {
        id: 'm27-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 30,
        q: 'Simplifique <strong>√50</strong>:',
        alts: ['25√2', '2√5', '5√2', '10√5'],
        correta: 2,
        res: '50 = 5² · 2 ⇒ √50 = √(5²) · √2 = 5√2.'
      },
      {
        id: 'm27-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 30,
        q: 'Simplifique <strong>√12</strong>:',
        alts: ['4√3', '3√2', '6√2', '2√3'],
        correta: 3,
        res: '12 = 2² · 3 ⇒ √12 = 2√3.'
      },
      {
        id: 'm27-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 30,
        q: 'Quando <strong>todos</strong> os fatores primos do radicando têm expoentes múltiplos do índice, a raiz é:',
        alts: ['Exata (sem radical restante).', 'Negativa.', 'Inexistente em ℝ.', 'Sempre igual a 2.'],
        correta: 0,
        res: 'Todos os fatores saem do radical (ex.: ³√216 = ³√(2³ · 3³) = 2 · 3 = 6).'
      },
      {
        id: 'm27-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 30,
        q: 'Um radical quadrado <strong>√n</strong> já está totalmente simplificado quando, na fatoração prima de <strong>n</strong>:',
        alts: [
          'Todos os expoentes são pares.',
          'Nenhum fator primo possui expoente maior ou igual a 2.',
          'O número n é obrigatoriamente par.',
          'Existe pelo menos um fator primo igual a 5.'
        ],
        correta: 1,
        res: 'Se nenhum expoente primo for ≥ 2, nenhum quadrado perfeito pode ser extraído da raiz quadrada.'
      },
      {
        id: 'm27-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 60,
        q: 'Decompondo <strong>72</strong> em fatores primos, qual é a forma simplificada máxima de <strong>√72</strong>?',
        svg: SVG_FAT_72,
        alts: ['2√18', '3√8', '6√2', '12√2'],
        correta: 2,
        res: '72 = 2³ · 3² = 2² · 3² · 2 ⇒ √72 = 2 · 3 · √2 = 6√2.'
      },
      {
        id: 'm27-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 60,
        q: 'Calcule <strong>³√216</strong> por decomposição em fatores primos:',
        alts: ['6', '8', '9', '12'],
        correta: 0,
        res: '216 = 2³ · 3³ ⇒ ³√216 = 2 · 3 = 6.'
      },
      {
        id: 'm27-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 60,
        q: 'Por que <strong>2√18</strong> ainda <strong>não</strong> está na forma simplificada máxima de √72?',
        alts: [
          'Porque 2 é um número primo.',
          'Porque 18 ainda contém um quadrado perfeito (9 = 3²).',
          'Porque toda raiz simplificada precisa ter índice 3.',
          'Porque 2√18 ≠ √72.'
        ],
        correta: 1,
        res: 'Como √18 = 3√2, ainda é possível extrair o fator 3: 2 · 3√2 = 6√2.'
      },
      {
        id: 'm27-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 60,
        q: 'Qual é a forma simplificada de <strong>√200</strong>?',
        alts: ['2√50', '5√8', '20√2', '10√2'],
        correta: 3,
        res: '200 = 100 · 2 = 10² · 2 ⇒ √200 = 10√2.'
      },
      {
        id: 'm27-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 90,
        q: 'Simplifique ao máximo a raiz cúbica <strong>³√54</strong>:',
        alts: ['3³√2', '2³√3', '9³√2', '6³√3'],
        correta: 0,
        res: '54 = 2 · 27 = 2 · 3³ ⇒ ³√54 = 3 · ³√2.'
      },
      {
        id: 'm27-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 27', tempo: 90,
        q: 'Simplificando <strong>√128</strong> (sabendo que 128 = 2<sup>7</sup>), obtemos:',
        alts: ['4√8', '16√2', '8√2', '7√2'],
        correta: 2,
        res: '2⁷ = 2⁶ · 2 ⇒ √(2⁶) · √2 = 2³√2 = 8√2.'
      }
    ]
  };

  // =========================================================================
  // 11) 9ef-l02-mod-28-29 — Aplicando conhecimentos (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-28-29'] = {
    titulo: 'Aplicando conhecimentos',
    referencia: 'Livro 2 • Grupo 2 • Módulos 28 e 29',
    moduloAnterior: 'Simplificação de radicais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 27',
      titulo: 'O Essencial: Simplificação de Radicais',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 27: Simplificação de radicais',
        'Simplificação', 'Fatores Primos',
        ['1. FATORAÇÃO', 'Decomponha o radicando', 'em fatores primos'],
        ['2. AGRUPAMENTO', 'Expoentes múltiplos', 'do índice n saem da raiz'],
        ['3. EXEMPLO √72', '72 = 2² · 3² · 2', '√72 = 2·3·√2 = 6√2'],
        ['4. RAIZ EXATA', 'Todos saem do radical', 'Ex.: ³√216 = 2·3 = 6']
      ),
      pontos: [
        'Decomponha o radicando em <strong>fatores primos</strong> e extraia fatores com expoente múltiplo do índice.',
        '<strong>5√2 = 5 · √2</strong>: sempre verifique se o radicando restante não tem mais fatores extraíveis.',
        'Exemplo cúbico: <strong>54 = 3³ · 2 ⇒ ³√54 = 3³√2</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm28-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 30,
        q: 'Por que simplificamos um radical como √50 para 5√2?',
        alts: [
          'Para obter um radicando menor, facilitando cálculos e comparações.',
          'Para transformar um número irracional em inteiro.',
          'Para mudar o valor numérico do radical.',
          'Para eliminar o índice do radical.'
        ],
        correta: 0,
        res: '5√2 = √50 (mesmo valor!), mas com radicando reduzido.'
      },
      {
        id: 'm28-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 30,
        q: 'Qual é a forma simplificada de <strong>√45</strong>?',
        alts: ['9√5', '5√3', '3√5', '15√3'],
        correta: 2,
        res: '45 = 3² · 5 ⇒ √45 = 3√5.'
      },
      {
        id: 'm28-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 30,
        q: 'Qual é a forma simplificada de <strong>√98</strong>?',
        alts: ['49√2', '7√2', '2√7', '14√2'],
        correta: 1,
        res: '98 = 49 · 2 = 7² · 2 ⇒ √98 = 7√2.'
      },
      {
        id: 'm28-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 30,
        q: 'Qual dos radicais abaixo já está na <strong>forma simplificada máxima</strong>?',
        alts: ['√12', '√18', '√50', '√6'],
        correta: 3,
        res: '6 = 2 · 3 não tem fatores primos com expoente ≥ 2.'
      },
      {
        id: 'm28-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 30,
        q: 'Ao retirar <strong>3<sup>2</sup></strong> de uma raiz quadrada, qual fator aparece <strong>fora</strong> do radical?',
        alts: ['3', '9', '6', '2'],
        correta: 0,
        res: '√(3²) = 3.'
      },
      {
        id: 'm28-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 60,
        q: 'Simplifique <strong>√32</strong>:',
        alts: ['2√8', '4√2', '8√2', '16√2'],
        correta: 1,
        res: '32 = 16 · 2 = 4² · 2 ⇒ √32 = 4√2.'
      },
      {
        id: 'm28-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 60,
        q: 'O radical <strong>√24</strong> simplificado corretamente é:',
        alts: ['4√6', '6√2', '2√6', '3√8'],
        correta: 2,
        res: '24 = 4 · 6 = 2² · 6 ⇒ √24 = 2√6.'
      },
      {
        id: 'm28-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 27', tempo: 60,
        q: 'Em uma raiz de índice <strong>3</strong>, um fator primo <strong>p<sup>k</sup></strong> pode sair integralmente do radical quando <strong>k</strong> é:',
        alts: [
          'Qualquer número ímpar.',
          'Menor que 3.',
          'Um número primo maior que 3.',
          'Um múltiplo de 3.'
        ],
        correta: 3,
        res: 'Pela 4ª propriedade, ³√(pᵏ) = pᵏ/³; o expoente k/3 é inteiro exatamente quando k é múltiplo de 3.'
      }
    ],

    fechamento: [
      {
        id: 'm28-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Conhecendo a área <strong>A</strong> de um quadrado, qual expressão determina a medida de seu lado <strong>x</strong>?',
        alts: ['x = √A', 'x = A / 2', 'x = A²', 'x = ³√A'],
        correta: 0,
        res: 'Como A = x² (e x > 0), temos x = √A.'
      },
      {
        id: 'm28-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Conhecendo o volume <strong>V</strong> de um cubo, qual expressão determina a medida de sua aresta <strong>x</strong>?',
        alts: ['x = V / 3', 'x = ³√V', 'x = √V', 'x = V³'],
        correta: 1,
        res: 'Como V = x³, a aresta é x = ³√V.'
      },
      {
        id: 'm28-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Um terreno quadrado tem área de <strong>81 m²</strong>. Quanto mede cada lado?',
        alts: ['8 m', '20,25 m', '9 m', '27 m'],
        correta: 2,
        res: 'x = √81 = 9 m.'
      },
      {
        id: 'm28-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Uma caixa cúbica tem volume de <strong>27 m³</strong>. Quanto mede cada aresta?',
        alts: ['9 m', '6 m', '2 m', '3 m'],
        correta: 3,
        res: 'x = ³√27 = 3 m.'
      },
      {
        id: 'm28-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Qual é a fórmula da <strong>altura (h)</strong> de um triângulo equilátero de lado <strong>L</strong>?',
        svg: SVG_TRI_EQ,
        alts: [
          'h = ' + F('L√3', '2'),
          'h = L√2',
          'h = ' + F('L', '2'),
          'h = L√3'
        ],
        correta: 0,
        res: 'Por Pitágoras: h² + (L/2)² = L² ⇒ h² = 3L²/4 ⇒ h = L√3/2.'
      },
      {
        id: 'm28-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Qual é a fórmula da <strong>diagonal (d)</strong> de um quadrado de lado <strong>ℓ</strong>?',
        alts: ['d = ℓ√3', 'd = 2ℓ', 'd = ℓ√2', 'd = ℓ²'],
        correta: 2,
        res: 'Por Pitágoras: d² = ℓ² + ℓ² = 2ℓ² ⇒ d = ℓ√2.'
      },
      {
        id: 'm28-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'Na fórmula de queda livre <strong>t = ' + F('√(5a)', '5') + '</strong>, qual é o tempo de queda para <strong>a = 20 m</strong>?',
        alts: ['1 s', '2 s', '4 s', '5 s'],
        correta: 1,
        res: 't = √(5 · 20) ÷ 5 = √100 ÷ 5 = 10 ÷ 5 = 2 s.'
      },
      {
        id: 'm28-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'Na queda livre <strong>t = ' + F('√(5a)', '5') + '</strong>, se a altura <strong>quadruplicar</strong> (4a), o tempo de queda:',
        alts: [
          'Também quadruplica.',
          'Permanece o mesmo.',
          'Multiplica-se por 8.',
          'Dobra (pois √4 = 2).'
        ],
        correta: 3,
        res: 'Tempo e altura não são diretamente proporcionais: √(4a) = 2√a, logo o tempo apenas dobra.'
      },
      {
        id: 'm28-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'A diagonal de um quadrado de lado <strong>6 cm</strong> mede, aproximadamente (com √2 ≈ 1,41):',
        alts: ['8,46 cm', '6,00 cm', '7,20 cm', '12,00 cm'],
        correta: 0,
        res: 'd = 6√2 ≈ 6 × 1,41 = 8,46 cm.'
      },
      {
        id: 'm28-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'Na dedução de <strong>h = ' + F('L√3', '2') + '</strong> para o triângulo equilátero, a altura divide a base ao meio porque o triângulo:',
        alts: [
          'É retângulo.',
          'Possui dois ângulos obtusos.',
          'Tem os três lados iguais (simétrico).',
          'Tem perímetro sempre par.'
        ],
        correta: 2,
        res: 'Em todo triângulo equilátero (e isósceles em relação à base), a altura coincide com a mediana: base L/2.'
      },
      {
        id: 'm28-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 90,
        q: 'Um triângulo equilátero tem lado <strong>L = √6 cm</strong>. Qual é sua altura <strong>h</strong> na forma radical simplificada?',
        alts: [F('√18', '4') + ' cm', F('3√2', '2') + ' cm', '3√2 cm', F('√6', '2') + ' cm'],
        correta: 1,
        res: 'h = (√6 · √3)/2 = √18/2 = (3√2)/2 cm.'
      },
      {
        id: 'm28-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 90,
        q: 'Usando <strong>√2 ≈ 1,41</strong>, qual é o valor aproximado da altura <strong>h = ' + F('3√2', '2') + ' cm</strong>?',
        alts: ['1,41 cm', '2,82 cm', '4,23 cm', '2,115 cm'],
        correta: 3,
        res: 'h ≈ (3 × 1,41) ÷ 2 = 4,23 ÷ 2 = 2,115 cm.'
      }
    ]
  };

  // =========================================================================
  // 12) 9ef-l02-mod-30-31 — Adição e subtração de radicais (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-30-31'] = {
    titulo: 'Adição e subtração de radicais',
    referencia: 'Livro 2 • Grupo 2 • Módulos 30 e 31',
    moduloAnterior: 'Aplicando conhecimentos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 28 e 29',
      titulo: 'O Essencial: Aplicações da Radiciação',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 28 e 29: Aplicando conhecimentos',
        'Aplicações', 'Geometria & Física',
        ['1. QUADRADO E CUBO', 'Lado: x = √A', 'Aresta: x = ³√V'],
        ['2. QUEDA LIVRE', 't = √(5a) / 5', 'a = 20 m → t = 2 s'],
        ['3. DIAGONAL QUADRADO', 'Pitágoras: d² = ℓ² + ℓ²', 'd = ℓ√2'],
        ['4. TRIÂNG. EQUILÁTERO', 'h² + (L/2)² = L²', 'h = L√3 / 2']
      ),
      pontos: [
        'Área do quadrado e volume do cubo: <strong>x = √A</strong> e <strong>x = ³√V</strong>.',
        'Diagonal do quadrado de lado ℓ: <strong>d = ℓ√2</strong>; altura do equilátero de lado L: <strong>h = L√3 / 2</strong>.',
        'Na queda livre (<strong>t = √(5a) / 5</strong>), quadruplicar a altura apenas <strong>dobra</strong> o tempo.'
      ]
    },

    abertura: [
      {
        id: 'm30-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Qual é o lado de um quadrado cuja área mede <strong>49 m²</strong>?',
        alts: ['14 m', '12,25 m', '7 m', '24,5 m'],
        correta: 2,
        res: 'x = √49 = 7 m.'
      },
      {
        id: 'm30-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'A aresta de um cubo de volume <strong>8 cm³</strong> mede:',
        alts: ['4 cm', '2 cm', '3 cm', '1 cm'],
        correta: 1,
        res: 'x = ³√8 = 2 cm.'
      },
      {
        id: 'm30-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Um quadrado de lado <strong>ℓ</strong> tem diagonal dada por:',
        alts: ['ℓ / 2', 'ℓ√3', '2ℓ', 'ℓ√2'],
        correta: 3,
        res: 'Aplicando Pitágoras ao quadrado: d = ℓ√2.'
      },
      {
        id: 'm30-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Qual é a altura exata de um triângulo equilátero de lado <strong>4 cm</strong>?',
        alts: ['2√2 cm', '2√3 cm', '4√3 cm', '2 cm'],
        correta: 1,
        res: 'h = (4√3) ÷ 2 = 2√3 cm.'
      },
      {
        id: 'm30-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Qual teorema geométrico fundamenta as fórmulas da diagonal do quadrado e da altura do triângulo equilátero?',
        alts: ['Teorema de Pitágoras', 'Regra de três', 'Notação científica', 'Razão centesimal'],
        correta: 0,
        res: 'Ambas nascem de triângulos retângulos: a² = b² + c².'
      },
      {
        id: 'm30-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 60,
        q: 'Um terreno quadrado tem perímetro <strong>40 m</strong>. Sua diagonal mede:',
        alts: ['40√2 m', '20√2 m', '10√2 m', '5√2 m'],
        correta: 2,
        res: 'Lado = 40 ÷ 4 = 10 m ⇒ diagonal d = 10√2 m.'
      },
      {
        id: 'm30-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 60,
        q: 'Na expressão <strong>4x + 2x + x = 7x</strong>, podemos somar os termos porque são:',
        alts: ['Números primos', 'Fatores racionais', 'Potências iguais', 'Termos semelhantes'],
        correta: 3,
        res: 'Essa mesma ideia de termos semelhantes se aplica aos radicais semelhantes!'
      },
      {
        id: 'm30-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 60,
        q: 'Qual é o valor de <strong>√12 + √27</strong> apenas pensando na simplificação de cada termo?',
        alts: [
          '2√3 e 3√3 (ambos com √3)',
          '4√3 e 9√3',
          '2√6 e 3√9',
          'Não é possível simplificar'
        ],
        correta: 0,
        res: '√12 = 2√3 e √27 = 3√3 — simplificar revela que são radicais semelhantes!'
      }
    ],

    fechamento: [
      {
        id: 'm30-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 30,
        q: 'Dois ou mais radicais são chamados de <strong>semelhantes</strong> quando possuem:',
        alts: [
          'O mesmo coeficiente externo.',
          'Exatamente o mesmo índice e o mesmo radicando.',
          'Apenas o mesmo índice.',
          'Apenas o mesmo radicando.'
        ],
        correta: 1,
        res: 'Ex.: 4³√7 e −6³√7 são semelhantes; já 3√5 e 4³√5 não são (índices diferentes).'
      },
      {
        id: 'm30-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 30,
        q: 'Qual é o erro clássico cometido por quem escreve <strong>√2 + √3 = √5</strong>?',
        alts: [
          'Somar os radicandos de radicais não semelhantes.',
          'Esquecer de multiplicar os índices.',
          'Não simplificar √5.',
          'Trocar o sinal da soma.'
        ],
        correta: 0,
        res: '√2 + √3 ≈ 1,41 + 1,73 = 3,14, enquanto √5 ≈ 2,24: nunca se soma radicando!'
      },
      {
        id: 'm30-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 30,
        q: 'Reduza a expressão: <strong>4√3 + 2√3 + √3</strong>.',
        alts: ['6√3', '7√9', '7√3', '6√9'],
        correta: 2,
        res: '(4 + 2 + 1)√3 = 7√3.'
      },
      {
        id: 'm30-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 30,
        q: 'Qual par abaixo representa radicais <strong>não semelhantes</strong>?',
        alts: [
          '√5 e 2√5',
          '4³√7 e −6³√7',
          '−√2 e 9√2',
          '3√5 e 4³√5'
        ],
        correta: 3,
        res: '3√5 tem índice 2 e 4³√5 tem índice 3: índices diferentes.'
      },
      {
        id: 'm30-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 30,
        q: 'Quando somamos <strong>3√7 + 5√7</strong>, o radical √7 funciona de forma análoga a qual elemento da álgebra?',
        alts: [
          'À parte literal de um monômio (3x + 5x = 8x).',
          'A um denominador comum.',
          'Ao expoente de uma potência.',
          'Ao sinal de igualdade.'
        ],
        correta: 0,
        res: 'Conservamos o radical comum e somamos apenas os coeficientes externos: 8√7.'
      },
      {
        id: 'm30-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 30,
        q: 'Reduza <strong>9√5 − 4√5 + √5</strong>:',
        alts: ['5√5', '6√5', '14√5', '6√15'],
        correta: 1,
        res: '(9 − 4 + 1)√5 = 6√5.'
      },
      {
        id: 'm30-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 60,
        q: 'Simplifique os radicais e reduza: <strong>6√20 + 7√5 − √45</strong>.',
        alts: ['10√5', '13√5', '16√5', '22√5'],
        correta: 2,
        res: '6(2√5) + 7√5 − 3√5 = 12√5 + 7√5 − 3√5 = 16√5.'
      },
      {
        id: 'm30-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 60,
        q: 'Ao reduzir uma expressão em que sobram <strong>16√3</strong> e <strong>√5</strong>, como escrevemos o resultado exato?',
        alts: [
          '17√8',
          '16√15',
          '17√3',
          '16√3 + √5 (mantém indicado)'
        ],
        correta: 3,
        res: 'Como √3 e √5 não são semelhantes, a soma permanece indicada.'
      },
      {
        id: 'm30-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 60,
        q: 'Calcule o perímetro de um triângulo cujos lados medem <strong>√18 cm</strong>, <strong>√50 cm</strong> e <strong>√8 cm</strong>:',
        alts: ['10√2 cm', '8√2 cm', '12√2 cm', '√76 cm'],
        correta: 0,
        res: '3√2 + 5√2 + 2√2 = 10√2 cm.'
      },
      {
        id: 'm30-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 60,
        q: 'Antes de concluir que dois radicais <strong>não podem</strong> ser somados, qual verificação deve ser feita?',
        alts: [
          'Elevar ambos ao quadrado.',
          'Simplificar cada radical por fatoração prima.',
          'Arredondar ambos para o inteiro mais próximo.',
          'Inverter as frações.'
        ],
        correta: 1,
        res: 'Radicandos diferentes (como √12 e √27) podem revelar o mesmo radical (2√3 e 3√3) após simplificar.'
      },
      {
        id: 'm30-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 90,
        q: 'Simplifique e reduza ao máximo: <strong>5√3 + 2√5 + 4√12 − √5 + √27</strong>.',
        alts: [
          '12√3 + √5',
          '16√3 + 3√5',
          '16√3 + √5',
          '17√8'
        ],
        correta: 2,
        res: '5√3 + 2√5 + 8√3 − √5 + 3√3 = (5 + 8 + 3)√3 + (2 − 1)√5 = 16√3 + √5.'
      },
      {
        id: 'm30-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30–31', tempo: 90,
        q: 'Adotando <strong>√3 ≈ 1,73</strong> e <strong>√5 ≈ 2,24</strong>, qual é o valor aproximado de <strong>16√3 + √5</strong>?',
        alts: ['27,68', '28,92', '30,14', '29,92'],
        correta: 3,
        res: '16 × 1,73 + 2,24 = 27,68 + 2,24 = 29,92.'
      }
    ]
  };

  // =========================================================================
  // 13) 9ef-l02-mod-32-33 — Multiplicação, divisão e potenciação de radicais
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-32-33'] = {
    titulo: 'Multiplicação, divisão e potenciação de radicais',
    referencia: 'Livro 2 • Grupo 2 • Módulos 32 e 33',
    moduloAnterior: 'Adição e subtração de radicais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 30 e 31',
      titulo: 'O Essencial: Adição e Subtração de Radicais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 30 e 31: Adição e subtração de radicais',
        'Adição e Subtração', 'Radicais Semelhantes',
        ['1. SEMELHANTES', 'Mesmo índice e', 'mesmo radicando'],
        ['2. REGRA PRÁTICA', 'Some/subtraia fatores', 'externos (4√3+2√3 = 6√3)'],
        ['3. SIMPLIFIQUE ANTES', '6√20 + 7√5 − √45', '= 12√5 + 7√5 − 3√5 = 16√5'],
        ['4. ERRO A EVITAR', '√2 + √3 ≠ √5!', 'Não some radicandos']
      ),
      pontos: [
        'Só somamos ou subtraímos <strong>radicais semelhantes</strong> (mesmo índice e mesmo radicando).',
        '<strong>Sempre simplifique antes</strong>: radicais diferentes como √12 e √27 viram 2√3 e 3√3.',
        'Termos não semelhantes ficam <strong>indicados</strong> (ex.: 16√3 + √5).'
      ]
    },

    abertura: [
      {
        id: 'm32-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 30,
        q: 'Para somar dois radicais diretamente, eles devem ter:',
        alts: [
          'O mesmo coeficiente externo.',
          'Mesmo índice e mesmo radicando.',
          'Apenas o mesmo radicando.',
          'Sinais opostos.'
        ],
        correta: 1,
        res: 'Definição de radicais semelhantes.'
      },
      {
        id: 'm32-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 30,
        q: 'Reduza <strong>3√2 + 5√2</strong>:',
        alts: ['8√2', '8√4', '15√2', '8'],
        correta: 0,
        res: '(3 + 5)√2 = 8√2.'
      },
      {
        id: 'm32-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 30,
        q: 'O resultado de <strong>5√7 − √7</strong> é:',
        alts: ['5', '4√0', '4√7', '6√7'],
        correta: 2,
        res: 'Como √7 = 1√7, temos (5 − 1)√7 = 4√7.'
      },
      {
        id: 'm32-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 30,
        q: 'Qual soma <strong>não</strong> pode ser reduzida a um único radical?',
        alts: ['2√3 + 4√3', '√12 + √27', '√8 + √2', '√2 + √3'],
        correta: 3,
        res: '√2 e √3 já estão simplificados e não são semelhantes.'
      },
      {
        id: 'm32-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 30,
        q: 'Calcule <strong>√8 + √2</strong>:',
        alts: ['√10', '3√2', '2√2', '4√2'],
        correta: 1,
        res: '√8 = 2√2 ⇒ 2√2 + 1√2 = 3√2.'
      },
      {
        id: 'm32-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 60,
        q: 'Reduza <strong>√12 + √27 − √3</strong>:',
        alts: ['4√3', '5√3', '6√3', '3√3'],
        correta: 0,
        res: '2√3 + 3√3 − 1√3 = 4√3.'
      },
      {
        id: 'm32-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 60,
        q: 'Um aluno afirmou que <strong>√18 − √2 = √16 = 4</strong>. O erro foi:',
        alts: [
          'Não fatorar 16.',
          'Trocar subtração por multiplicação.',
          'Subtrair radicandos diretamente; o correto é 3√2 − √2 = 2√2.',
          'Esquecer o sinal negativo.'
        ],
        correta: 2,
        res: '√18 = 3√2, então 3√2 − √2 = 2√2 (≈ 2,83 ≠ 4).'
      },
      {
        id: 'm32-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 30–31', tempo: 60,
        q: 'Diferente da adição, na <strong>multiplicação</strong> de radicais de mesmo índice:',
        alts: [
          'Não é possível multiplicar radicandos diferentes.',
          'O resultado é sempre um número inteiro.',
          'Os radicandos devem ser obrigatoriamente iguais.',
          'Basta conservar o índice e multiplicar os radicandos.'
        ],
        correta: 3,
        res: 'ⁿ√a · ⁿ√b = ⁿ√(a · b) funciona para quaisquer a, b ≥ 0!'
      }
    ],

    fechamento: [
      {
        id: 'm32-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 30,
        q: 'Para multiplicar radicais de <strong>mesmo índice</strong> (ⁿ√a · ⁿ√b), devemos:',
        alts: [
          'Conservar o índice e multiplicar os radicandos: ⁿ√(a·b).',
          'Multiplicar os índices e somar os radicandos.',
          'Conservar os radicandos e somar os índices.',
          'Somar índices e radicandos.'
        ],
        correta: 0,
        res: 'Recíproca da 2ª propriedade: ⁿ√a · ⁿ√b = ⁿ√(a · b).'
      },
      {
        id: 'm32-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 30,
        q: 'Efetue: <strong>√5 · √7</strong>.',
        alts: ['√12', '√35', '35', '2√35'],
        correta: 1,
        res: '√(5 · 7) = √35.'
      },
      {
        id: 'm32-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 30,
        q: 'Efetue a divisão: <strong>√80 ÷ √5</strong>.',
        alts: ['16', '√75', '4', '2'],
        correta: 2,
        res: '√(80 ÷ 5) = √16 = 4.'
      },
      {
        id: 'm32-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 30,
        q: 'Na potenciação de radicais, quanto vale <strong>(ᵐ√(aⁿ))<sup>p</sup></strong>?',
        alts: [
          'ᵐ√(aⁿ⁺ᵖ)',
          'ᵐ·ᵖ√(aⁿ)',
          'ᵐ√(aⁿ/ᵖ)',
          'ᵐ√(aⁿ·ᵖ)'
        ],
        correta: 3,
        res: 'O expoente externo multiplica o expoente do radicando.'
      },
      {
        id: 'm32-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 30,
        q: 'Ao aplicar a distributiva em uma multiplicação com fatores externos, como <strong>(2√3) · (5√7)</strong>, multiplicamos:',
        alts: [
          'Fator externo por fator externo e radicando por radicando.',
          'Apenas os radicandos, ignorando os coeficientes.',
          'Apenas os coeficientes, somando os radicandos.',
          'Os índices entre si.'
        ],
        correta: 0,
        res: 'Pela comutatividade da multiplicação: (2 · 5) · (√3 · √7) = 10√21.'
      },
      {
        id: 'm32-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 30,
        q: 'Para todo <strong>a ≥ 0</strong>, quanto vale <strong>(√a)² = √a · √a</strong>?',
        alts: ['2a', 'a', 'a²', '√(2a)'],
        correta: 1,
        res: '√a · √a = √(a²) = a.'
      },
      {
        id: 'm32-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 60,
        q: 'Aplicando a distributiva em <strong>√2 · (3 + √2)</strong>, obtemos:',
        alts: ['3√2 + 4', '5√2', '3√2 + 2', '6√2'],
        correta: 2,
        res: '3√2 + √2 · √2 = 3√2 + 2.'
      },
      {
        id: 'm32-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 60,
        q: 'Qual é o resultado de <strong>(⁴√11)<sup>3</sup></strong> e <strong>(³√(5<sup>2</sup>))<sup>4</sup></strong>, respectivamente?',
        alts: [
          '⁴√(11³) e ³√(5⁶)',
          '⁴√(11⁴) e ³√(5⁸)',
          '⁴√(33) e ³√(40)',
          '⁴√(11³) e ³√(5⁸)'
        ],
        correta: 3,
        res: 'Multiplicamos o expoente interno pelo externo: 1·3 = 3 e 2·4 = 8.'
      },
      {
        id: 'm32-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 60,
        q: 'No desenvolvimento do quadrado da soma <strong>(√3 + √2)²</strong>, por que o resultado é <strong>5 + 2√6</strong> (e não apenas 5)?',
        alts: [
          'Porque há o termo central 2·√3·√2 = 2√6 do produto notável.',
          'Porque (√3)² = 9.',
          'Porque √3 + √2 = √6.',
          'Porque os radicandos se somam duas vezes.'
        ],
        correta: 0,
        res: '(a + b)² = a² + 2ab + b² = 3 + 2√6 + 2 = 5 + 2√6.'
      },
      {
        id: 'm32-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 60,
        q: 'Calcule <strong>⁴√1 000 ÷ ⁴√20</strong>:',
        alts: ['⁴√5', '⁴√50', '5', '50'],
        correta: 1,
        res: '⁴√(1 000 ÷ 20) = ⁴√50.'
      },
      {
        id: 'm32-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 90,
        q: 'Determine a área exata do retângulo de lados <strong>(5 + √2) cm</strong> e <strong>(3 − √2) cm</strong>:',
        svg: SVG_RET_RAD,
        alts: [
          '(15 − 2√2) cm²',
          '(13 + 2√2) cm²',
          '(13 − 2√2) cm²',
          '(17 − 2√2) cm²'
        ],
        correta: 2,
        res: '15 − 5√2 + 3√2 − 2 = (15 − 2) + (−5 + 3)√2 = (13 − 2√2) cm².'
      },
      {
        id: 'm32-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 32–33', tempo: 90,
        q: 'Ao multiplicar <strong>(4 + √3) · (3 − √2)</strong> pela distributiva, quantos termos restam após tentar reduzir os semelhantes?',
        alts: [
          '1 termo',
          '2 termos',
          '3 termos',
          '4 termos (12 − 4√2 + 3√3 − √6)'
        ],
        correta: 3,
        res: 'Nenhum dos quatro termos (racional, √2, √3 e √6) é semelhante aos demais.'
      }
    ]
  };

  // =========================================================================
  // 14) 9ef-l02-mod-34-35 — Expressões com radicais (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-34-35'] = {
    titulo: 'Expressões com radicais',
    referencia: 'Livro 2 • Grupo 2 • Módulos 34 e 35',
    moduloAnterior: 'Multiplicação, divisão e potenciação de radicais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 32 e 33',
      titulo: 'O Essencial: Multiplicação, Divisão e Potenciação',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 32 e 33: Operações com radicais',
        'Operações', 'Mesmo Índice',
        ['1. MULTIPLICAÇÃO', 'ⁿ√a · ⁿ√b = ⁿ√(a·b)', 'Ex.: √5·√7 = √35'],
        ['2. DIVISÃO', 'ⁿ√a / ⁿ√b = ⁿ√(a/b)', 'Ex.: √80/√5 = √16 = 4'],
        ['3. POTENCIAÇÃO', '(ᵐ√(aⁿ))ᵖ = ᵐ√(aⁿ·ᵖ)', 'Ex.: (³√5²)⁴ = ³√5⁸'],
        ['4. PRODUTOS NOTÁVEIS', '(√a + √b)² =', 'a + 2√(ab) + b']
      ),
      pontos: [
        'Com mesmo índice: <strong>multiplique ou divida</strong> os radicandos mantendo o índice comum.',
        '<strong>Potência de radical</strong>: o expoente externo entra multiplicando o expoente do radicando.',
        'Em binômios com radicais, aplique a <strong>distributiva</strong> e lembre do termo central <strong>2√(ab)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm34-a01', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 30,
        q: 'Calcule <strong>√3 · √15</strong> na forma simplificada:',
        alts: ['3√5', '√18', '5√3', '45'],
        correta: 0,
        res: '√(3 · 15) = √45 = √(9 · 5) = 3√5.'
      },
      {
        id: 'm34-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 30,
        q: 'Quanto vale <strong>(√3)²</strong>?',
        alts: ['9', '√6', '3', '6'],
        correta: 2,
        res: '√3 · √3 = √9 = 3.'
      },
      {
        id: 'm34-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 30,
        q: 'Qual condição é necessária para unir diretamente <strong>ⁿ√a ÷ ⁿ√b</strong> em um único radical <strong>ⁿ√(a / b)</strong>?',
        alts: [
          'Os radicandos devem ser iguais.',
          'Os índices devem ser iguais (com a ≥ 0 e b > 0).',
          'O denominador deve ser maior que o numerador.',
          'O índice deve ser obrigatoriamente par.'
        ],
        correta: 1,
        res: 'A recíproca da 3ª propriedade exige mesmo índice, a ≥ 0 e b > 0.'
      },
      {
        id: 'm34-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 30,
        q: 'Desenvolvendo <strong>(a + b)²</strong>, obtemos:',
        alts: [
          'a² + b²',
          'a² − b²',
          '2a + 2b',
          'a² + 2ab + b²'
        ],
        correta: 3,
        res: 'Quadrado da soma: a² + 2ab + b².'
      },
      {
        id: 'm34-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 30,
        q: 'Em uma expressão com <strong>(√2 + √3)²</strong>, a parte racional do resultado é:',
        alts: ['2 + 3 = 5', '2 · 3 = 6', '2 − 3 = −1', '2² + 3² = 13'],
        correta: 0,
        res: '(√2)² + (√3)² = 2 + 3 = 5 (além do termo irracional 2√6).'
      },
      {
        id: 'm34-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 60,
        q: 'Calcule <strong>(√5 − √2) · (√5 + √2)</strong>:',
        alts: ['7', '3', '√3', '5 − 2√10'],
        correta: 1,
        res: 'Produto da soma pela diferença: (√5)² − (√2)² = 5 − 2 = 3.'
      },
      {
        id: 'm34-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 60,
        q: 'Na expressão <strong>√5 − √3 · √15</strong>, qual operação deve ser realizada <strong>primeiro</strong>?',
        alts: [
          'Subtrair √5 − √3.',
          'Somar 5 + 15.',
          'Multiplicar √3 · √15.',
          'Extrair a raiz de 15 com calculadora.'
        ],
        correta: 2,
        res: 'Multiplicações e divisões têm precedência sobre adições e subtrações.'
      },
      {
        id: 'm34-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 32–33', tempo: 60,
        q: 'Qual é o valor de <strong>(√2 + √3)²</strong>?',
        alts: ['5', '5 + √6', '25', '5 + 2√6'],
        correta: 3,
        res: '(√2)² + 2√2√3 + (√3)² = 2 + 2√6 + 3 = 5 + 2√6.'
      }
    ],

    fechamento: [
      {
        id: 'm34-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 30,
        q: 'Em expressões numéricas com radicais, a ordem de resolução das operações é:',
        alts: [
          'Diferente da dos números naturais.',
          'Exatamente a mesma ordem dos números reais.',
          'Sempre da direita para a esquerda.',
          'Sempre somas antes de multiplicações.'
        ],
        correta: 1,
        res: 'Todo radical é um número real: ( ), [ ], { } → potências/raízes → ×/÷ → +/−.'
      },
      {
        id: 'm34-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 30,
        q: 'Quando há um <strong>radical dentro de outro radical</strong> (radical aninhado), resolvemos:',
        alts: [
          'De dentro para fora.',
          'De fora para dentro.',
          'Somando os radicandos diretamente.',
          'Apenas o radical externo.'
        ],
        correta: 0,
        res: 'Primeiro avaliamos o radical interno; depois substituímos seu valor no externo.'
      },
      {
        id: 'm34-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 30,
        q: 'Quando existe uma expressão numérica completa <strong>dentro do radicando</strong>, o que deve ser feito primeiro?',
        alts: [
          'Extrair a raiz de cada parcela separada.',
          'Ignorar a ordem das operações.',
          'Resolver completamente a expressão interna e só depois extrair a raiz.',
          'Multiplicar o índice por 2.'
        ],
        correta: 2,
        res: 'O sinal do radical funciona como um agrupador: simplifica-se tudo lá dentro primeiro.'
      },
      {
        id: 'm34-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 30,
        q: 'Calcule o valor de <strong>√(7 + ³√8)</strong>:',
        alts: ['√15', '9', '5', '3'],
        correta: 3,
        res: '³√8 = 2 ⇒ √(7 + 2) = √9 = 3.'
      },
      {
        id: 'm34-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 30,
        q: 'Em uma expressão com parênteses contendo uma adição e uma potenciação, o que é calculado primeiro dentro dos parênteses?',
        alts: [
          'A potenciação (antes da adição).',
          'A adição (antes da potenciação).',
          'A operação mais à direita.',
          'Qualquer uma das duas, sem alterar o resultado.'
        ],
        correta: 0,
        res: 'Mesmo dentro de sinais de associação, a precedência é mantida: potências/raízes → ×/÷ → +/−.'
      },
      {
        id: 'm34-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 30,
        q: 'Na hierarquia de sinais de associação, resolvemos na ordem:',
        alts: [
          'Chaves, colchetes, parênteses.',
          'Parênteses ( ), colchetes [ ], chaves { }.',
          'Colchetes, parênteses, chaves.',
          'Em qualquer ordem.'
        ],
        correta: 1,
        res: 'Sempre do agrupador mais interno para o mais externo: ( ) → [ ] → { }.'
      },
      {
        id: 'm34-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 60,
        q: 'Calcule respeitando a precedência: <strong>√5 − √3 · √15</strong>.',
        alts: ['2√5', '4√5', '−2√5', '√30'],
        correta: 2,
        res: '√5 − √45 = √5 − 3√5 = −2√5.'
      },
      {
        id: 'm34-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 60,
        q: 'Calcule <strong>√(13 + √(7 + √4))</strong>:',
        alts: ['4', '3', '5', '16'],
        correta: 0,
        res: '√4 = 2 → √(7 + 2) = √9 = 3 → √(13 + 3) = √16 = 4.'
      },
      {
        id: 'm34-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 60,
        q: 'Em <strong>√(9 + 16)</strong>, um aluno respondeu <strong>3 + 4 = 7</strong>. Ele desrespeitou o fato de que:',
        alts: [
          '16 não tem raiz exata.',
          'A raiz não distribui na adição; deve-se somar primeiro (√25 = 5).',
          'O correto é √(9 · 16).',
          '7 é um número ímpar.'
        ],
        correta: 1,
        res: 'Primeiro resolve-se o radicando (9 + 16 = 25), depois extrai-se a raiz (√25 = 5).'
      },
      {
        id: 'm34-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 60,
        q: 'Reduza a expressão: <strong>2 · √18 − 3 · √8 + √50</strong>.',
        alts: ['3√2', '4√2', '6√2', '5√2'],
        correta: 3,
        res: '2(3√2) − 3(2√2) + 5√2 = 6√2 − 6√2 + 5√2 = 5√2.'
      },
      {
        id: 'm34-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 90,
        q: 'Calcule o valor simplificado de: <strong>(√2 + √3)² + √(7 + ³√8)</strong>.',
        alts: ['8 + √6', '5 + 2√6', '8 + 2√6', '10 + 2√6'],
        correta: 2,
        res: '(2 + 2√6 + 3) + √(7 + 2) = (5 + 2√6) + 3 = 8 + 2√6.'
      },
      {
        id: 'm34-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 34–35', tempo: 90,
        q: 'Simplifique <strong>[(√5 + 1)² − 2√5] ÷ √(16 − 7)</strong>:',
        alts: ['1', '3', '4', '2'],
        correta: 3,
        res: 'Numerador: (5 + 2√5 + 1) − 2√5 = 6. Denominador: √9 = 3. Quociente: 6 ÷ 3 = 2.'
      }
    ]
  };

  // =========================================================================
  // 15) 9ef-l02-mod-36 — Racionalização de denominador (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l02-mod-36'] = {
    titulo: 'Racionalização de denominador',
    referencia: 'Livro 2 • Grupo 2 • Módulo 36',
    moduloAnterior: 'Expressões com radicais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 34 e 35',
      titulo: 'O Essencial: Expressões com Radicais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 34 e 35: Expressões com radicais',
        'Expressões', 'Ordem em ℝ',
        ['1. ASSOCIAÇÃO', '( ) → [ ] → { }', 'e o interior do radical'],
        ['2. PRECEDÊNCIA', 'Potências e raízes', 'antes de ×/÷ e +/−'],
        ['3. RADICAL ANINHADO', 'De dentro para fora', '√(7 + ³√8) = √9 = 3'],
        ['4. PRODUTO NOTÁVEL', '(√2 + √3)² = 5 + 2√6', 'Cuidado com 2√(ab)!']
      ),
      pontos: [
        'Respeite a ordem de ℝ: <strong>parênteses → potências/raízes → multiplicações/divisões → somas/subtrações</strong>.',
        'Em <strong>radicais aninhados</strong>, resolva sempre <strong>de dentro para fora</strong>.',
        'Resolva toda a operação <strong>dentro do radicando</strong> antes de extrair a raiz externa.'
      ]
    },

    abertura: [
      {
        id: 'm36-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 30,
        q: 'Em uma expressão com radical aninhado como <strong>√(7 + ³√8)</strong>, começamos por:',
        alts: ['√7', '³√8', '7 + 8', 'A multiplicação por 2'],
        correta: 1,
        res: 'Nos radicais aninhados, resolvemos sempre de dentro para fora: ³√8 = 2.'
      },
      {
        id: 'm36-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 30,
        q: 'Em uma expressão com <strong>radical</strong> cobrindo várias operações (como √(10 + 6)), o sinal da raiz funciona como:',
        alts: [
          'Um agrupador: deve-se resolver todo o interior antes de extrair a raiz.',
          'Um operador que sempre é feito antes das multiplicações internas.',
          'Um símbolo que permite separar √10 + √6.',
          'Uma indicação para ignorar os parênteses.'
        ],
        correta: 0,
        res: 'Primeiro avalia-se toda a expressão dentro do radicando (10 + 6 = 16) e só depois extrai-se a raiz (4).'
      },
      {
        id: 'm36-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 30,
        q: 'Na expressão <strong>√2 − √2 · √9</strong>, o resultado correto é:',
        alts: ['0', '√18', '−2√2', '3√2'],
        correta: 2,
        res: 'Primeiro √2 · √9 = 3√2; depois √2 − 3√2 = −2√2.'
      },
      {
        id: 'm36-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 30,
        q: 'Qual produto notável elimina raízes quadradas ao multiplicar <strong>(√a + √b) · (√a − √b)</strong>?',
        alts: [
          'Quadrado da soma.',
          'Quadrado da diferença.',
          'Cubo da soma.',
          'Produto da soma pela diferença (= a − b).'
        ],
        correta: 3,
        res: '(√a)² − (√b)² = a − b (base da racionalização por conjugado!).'
      },
      {
        id: 'm36-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 30,
        q: 'Quanto vale <strong>(6 + √3) · (6 − √3)</strong>?',
        alts: ['33', '39', '36', '3'],
        correta: 0,
        res: '6² − (√3)² = 36 − 3 = 33.'
      },
      {
        id: 'm36-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 60,
        q: 'Calcule <strong>√(4 · 5 + 5)</strong>:',
        alts: ['4√5', '5', '25', '√29'],
        correta: 1,
        res: 'Multiplicação antes da soma: √(20 + 5) = √25 = 5.'
      },
      {
        id: 'm36-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 60,
        q: 'Quanto vale a fração unitária <strong>' + F('√2', '√2') + '</strong>?',
        alts: ['√2', '2', '1', '0'],
        correta: 2,
        res: 'Todo número não nulo dividido por si mesmo é igual a 1 — multiplicar por 1 não altera o valor!'
      },
      {
        id: 'm36-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 34–35', tempo: 60,
        q: 'Calcule <strong>(√3 + √2) · (√3 − √2)</strong>:',
        alts: ['5', '√5', '2√6', '1'],
        correta: 3,
        res: '3 − 2 = 1.'
      }
    ],

    fechamento: [
      {
        id: 'm36-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 30,
        q: 'Qual é o objetivo da <strong>racionalização de denominadores</strong>?',
        alts: [
          'Transformar uma soma em divisão.',
          'Alterar o valor numérico da fração para um inteiro.',
          'Eliminar o numerador da fração.',
          'Obter uma fração equivalente cujo denominador seja racional (sem radical).'
        ],
        correta: 3,
        res: 'Racionalizar mantém exatamente o mesmo valor decimal, mas remove o radical do denominador.'
      },
      {
        id: 'm36-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 30,
        q: 'Por que multiplicar uma fração por <strong>' + F('√a', '√a') + '</strong> (a > 0) <strong>não altera</strong> o valor da fração?',
        alts: [
          'Porque √a vale zero.',
          'Porque √a / √a = 1 (elemento neutro da multiplicação).',
          'Porque toda raiz quadrada é racional.',
          'Porque apenas o denominador muda.'
        ],
        correta: 1,
        res: 'Multiplicar por 1 gera sempre uma fração equivalente com o mesmo valor real.'
      },
      {
        id: 'm36-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 30,
        q: 'Racionalize o denominador da fração <strong>' + F('2', '√2') + '</strong>:',
        alts: ['2√2', F('√2', '2'), '√2', '2'],
        correta: 2,
        res: '(2√2) / (√2 · √2) = (2√2) / 2 = √2.'
      },
      {
        id: 'm36-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 30,
        q: 'Qual é o <strong>conjugado</strong> do binômio <strong>(6 + √3)</strong>?',
        alts: ['(6 + √3)', '(−6 − √3)', '(√3 + 6)', '(6 − √3)'],
        correta: 3,
        res: 'O conjugado de (a + √b) é (a − √b), trocando apenas o sinal central.'
      },
      {
        id: 'm36-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 30,
        q: 'Racionalize <strong>' + F('1', '√3') + '</strong>:',
        alts: [F('√3', '3'), '√3', '3', F('3', '√3')],
        correta: 0,
        res: '(1 · √3) / (√3 · √3) = √3 / 3.'
      },
      {
        id: 'm36-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 30,
        q: 'Para racionalizar uma fração com denominador <strong>(√5 − √2)</strong>, qual deve ser o fator racionalizante multiplicado no numerador e no denominador?',
        alts: [
          '√5 − √2',
          '√5 + √2',
          '√3',
          '5 − 2'
        ],
        correta: 1,
        res: 'O conjugado de (√5 − √2) é (√5 + √2), pois (√5 − √2)(√5 + √2) = 5 − 2 = 3 (racional).'
      },
      {
        id: 'm36-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 60,
        q: 'Racionalize o denominador e simplifique <strong>' + F('6', '√3') + '</strong>:',
        alts: ['6√3', '3√3', '2√3', F('√3', '2')],
        correta: 2,
        res: '(6√3) / 3 = 2√3.'
      },
      {
        id: 'm36-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 60,
        q: 'Por que, em <strong>' + F('4', '√3 + √2') + '</strong>, multiplicar por <strong>' + F('√3', '√3') + '</strong> <strong>não</strong> resolve a racionalização?',
        alts: [
          'Porque √3 · √2 = √6 continua irracional no denominador.',
          'Porque √3 é negativo.',
          'Porque 4 é par.',
          'Porque não se pode multiplicar binômios.'
        ],
        correta: 0,
        res: '√3(√3 + √2) = 3 + √6: o radical não desaparece! Por isso usamos o conjugado (√3 − √2).'
      },
      {
        id: 'm36-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 60,
        q: 'Racionalize <strong>' + F('4', '√3 + √2') + '</strong>:',
        alts: [
          '4(√3 + √2)',
          '4(√3 − √2)',
          '2(√3 − √2)',
          F('4(√3 − √2)', '5')
        ],
        correta: 1,
        res: '4(√3 − √2) / (3 − 2) = 4(√3 − √2) / 1 = 4(√3 − √2).'
      },
      {
        id: 'm36-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 60,
        q: 'Racionalizando <strong>' + F('k', '√a') + '</strong> para <strong>' + F('k√a', 'a') + '</strong>, o valor decimal obtido na calculadora:',
        alts: [
          'Fica multiplicado por a.',
          'Fica dividido por √a.',
          'Aumenta sempre em 1.',
          'Permanece exatamente idêntico.'
        ],
        correta: 3,
        res: 'São frações equivalentes que representam o mesmo número real.'
      },
      {
        id: 'm36-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 90,
        q: 'Racionalize o denominador e simplifique ao máximo: <strong>' + F('6', '6 + √3') + '</strong>.',
        alts: [
          F('6 − √3', '11'),
          F('2(6 + √3)', '11'),
          F('2(6 − √3)', '11'),
          F('2(6 − √3)', '33')
        ],
        correta: 2,
        res: '6(6 − √3) / (36 − 3) = 6(6 − √3) / 33. Dividindo numerador e denominador por 3: 2(6 − √3) / 11.'
      },
      {
        id: 'm36-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36', tempo: 90,
        q: 'Efetue a soma após racionalizar: <strong>' + F('2', '√2') + ' + ' + F('6', '√2') + '</strong>.',
        alts: ['4√2', '8√2', '2√2', '4'],
        correta: 0,
        res: 'Somando frações de mesmo denominador: 8/√2 = (8√2)/2 = 4√2.'
      }
    ]
  };
})();
