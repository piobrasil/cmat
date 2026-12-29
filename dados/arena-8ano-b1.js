/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (8º Ano • Coleção Infinito 2027)
   Bloco 1: Livro 1 (Cap. 1–4) + Livro 2 (Cap. 5–6) • Módulos 0 a 15
   16 módulos: 6 openers (12q) + 10 regulares (revisaoSlide + 8q + 12q) = 272q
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
      '<rect x="322" y="96" width="216" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="15.5" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="900" fill="' + r.t + '">' + r.d[0] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#1E293B">' + r.d[1] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="' + r.c + '">' + r.d[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + WM_MAPA + '</svg>';
  }

  // Reta numérica horizontal (420 x 144)
  function mkReta(aria, min, max, sub, pts, arcos, showDecimals) {
    var x0 = 42, x1 = 378, y = 78;
    var span = max - min;
    function X(v) { return x0 + ((v - min) / span) * (x1 - x0); }
    var s = '<line x1="20" y1="' + y + '" x2="394" y2="' + y + '" stroke="#0f172a" stroke-width="2.4"/>' +
      '<polygon points="400,' + y + ' 390,' + (y - 5.5) + ' 390,' + (y + 5.5) + '" fill="#0f172a"/>' +
      '<polygon points="16,' + y + ' 26,' + (y - 5.5) + ' 26,' + (y + 5.5) + '" fill="#0f172a"/>';
    if (sub && sub > 1) {
      var total = Math.round(span * sub);
      for (var k = 0; k <= total; k++) {
        var vx = min + k / sub;
        var px = X(vx).toFixed(1);
        if (k % sub !== 0) {
          s += '<line x1="' + px + '" y1="' + (y - 4.5) + '" x2="' + px + '" y2="' + (y + 4.5) + '" stroke="#94a3b8" stroke-width="1.2"/>';
          if (showDecimals && k % 2 === 0) {
            var dl = vx.toFixed(1).replace('.', ',').replace('-', '−');
            s += '<text x="' + px + '" y="' + (y + 20) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9" font-weight="600" fill="#64748b">' + dl + '</text>';
          }
        }
      }
    }
    var step = span > 8 ? 2 : 1;
    for (var v = min; v <= max; v += step) {
      var tx = X(v).toFixed(1);
      var isZ = (v === 0);
      var lbl = v === 0 ? '0' : (v > 0 ? '+' + v : '−' + Math.abs(v));
      s += '<line x1="' + tx + '" y1="' + (y - (isZ ? 11 : 7.5)) + '" x2="' + tx + '" y2="' + (y + (isZ ? 11 : 7.5)) + '" stroke="' + (isZ ? '#dc2626' : '#334155') + '" stroke-width="' + (isZ ? 2.6 : 1.7) + '"/>';
      s += '<text x="' + tx + '" y="' + (y + 26) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + (isZ ? '#dc2626' : '#334155') + '">' + lbl + '</text>';
    }
    if (arcos) {
      for (var a = 0; a < arcos.length; a++) {
        var ac = arcos[a];
        var ax1 = X(ac.de), ax2 = X(ac.ate);
        var mx = ((ax1 + ax2) / 2).toFixed(1);
        var hArc = ac.h || 42;
        var cy = y - hArc;
        s += '<path d="M ' + ax1.toFixed(1) + ' ' + (y - 2) + ' Q ' + mx + ' ' + cy + ' ' + ax2.toFixed(1) + ' ' + (y - 2) + '" fill="none" stroke="' + (ac.cor || '#059669') + '" stroke-width="2.1" ' + (ac.dash ? 'stroke-dasharray="5 3"' : '') + '/>';
        if (ac.txt) {
          s += '<text x="' + mx + '" y="' + (cy + 13) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="800" fill="' + (ac.cor || '#047857') + '">' + ac.txt + '</text>';
        }
      }
    }
    if (pts) {
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var qx = X(p.v).toFixed(1);
        s += '<circle cx="' + qx + '" cy="' + y + '" r="6.5" fill="' + (p.cor || '#2563eb') + '" stroke="#fff" stroke-width="2"/>';
        s += '<text x="' + qx + '" y="' + (p.below ? y + 42 : y - 14) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + (p.cor || '#1d4ed8') + '">' + p.lbl + '</text>';
      }
    }
    return svgWrap(420, 144, aria, s);
  }

  // Cartões lado a lado (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10;
    var w = (380 - gap * (n - 1)) / n;
    var s = '';
    if (titulo) {
      s += '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    }
    var y = titulo ? 36 : 22;
    var h = nota ? 72 : 90;
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = 20 + i * (w + gap);
      var cx = x + w / 2;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + h + '" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y + 21) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + c.t + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y + (c.s ? 46 : 52)) + '" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 15) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + c.v + '</text>';
      if (c.s) {
        s += '<text x="' + cx.toFixed(1) + '" y="' + (y + 64) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.3" font-weight="600" fill="#475569">' + c.s + '</text>';
      }
    }
    if (nota) {
      s += '<text x="210" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="700" fill="#334155">' + nota + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Plano cartesiano com malha, ticks e eixos x / y (420 x 186)
  function mkPlano(aria, o) {
    var W = 420, H = 186;
    var minX = o.minX, maxX = o.maxX, minY = o.minY, maxY = o.maxY;
    var padL = 48, padR = 48, padT = 20, padB = 24;
    var scX = (W - padL - padR) / (maxX - minX);
    var scY = (H - padT - padB) / (maxY - minY);
    var sc = Math.min(scX, scY);
    var gw = (maxX - minX) * sc, gh = (maxY - minY) * sc;
    var ox = (W - gw) / 2 - minX * sc;
    var oy = (H - gh) / 2 + maxY * sc - 2;
    function PX(x) { return ox + x * sc; }
    function PY(y) { return oy - y * sc; }
    var s = '';
    for (var gx = minX; gx <= maxX; gx++) {
      s += '<line x1="' + PX(gx).toFixed(1) + '" y1="' + PY(maxY).toFixed(1) + '" x2="' + PX(gx).toFixed(1) + '" y2="' + PY(minY).toFixed(1) + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    for (var gy = minY; gy <= maxY; gy++) {
      s += '<line x1="' + PX(minX).toFixed(1) + '" y1="' + PY(gy).toFixed(1) + '" x2="' + PX(maxX).toFixed(1) + '" y2="' + PY(gy).toFixed(1) + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    // Eixos x e y
    s += '<line x1="' + (PX(minX) - 8).toFixed(1) + '" y1="' + PY(0).toFixed(1) + '" x2="' + (PX(maxX) + 12).toFixed(1) + '" y2="' + PY(0).toFixed(1) + '" stroke="#0f172a" stroke-width="2"/>' +
      '<polygon points="' + (PX(maxX) + 16).toFixed(1) + ',' + PY(0).toFixed(1) + ' ' + (PX(maxX) + 8).toFixed(1) + ',' + (PY(0) - 4).toFixed(1) + ' ' + (PX(maxX) + 8).toFixed(1) + ',' + (PY(0) + 4).toFixed(1) + '" fill="#0f172a"/>' +
      '<text x="' + (PX(maxX) + 21).toFixed(1) + '" y="' + (PY(0) + 4).toFixed(1) + '" font-family="' + FONT + '" font-size="11.5" font-style="italic" font-weight="800" fill="#0f172a">x</text>' +
      '<line x1="' + PX(0).toFixed(1) + '" y1="' + (PY(minY) + 8).toFixed(1) + '" x2="' + PX(0).toFixed(1) + '" y2="' + (PY(maxY) - 10).toFixed(1) + '" stroke="#0f172a" stroke-width="2"/>' +
      '<polygon points="' + PX(0).toFixed(1) + ',' + (PY(maxY) - 14).toFixed(1) + ' ' + (PX(0) - 4).toFixed(1) + ',' + (PY(maxY) - 6).toFixed(1) + ' ' + (PX(0) + 4).toFixed(1) + ',' + (PY(maxY) - 6).toFixed(1) + '" fill="#0f172a"/>' +
      '<text x="' + (PX(0) + 8).toFixed(1) + '" y="' + (PY(maxY) - 6).toFixed(1) + '" font-family="' + FONT + '" font-size="11.5" font-style="italic" font-weight="800" fill="#0f172a">y</text>';
    // Ticks
    for (var tx = minX; tx <= maxX; tx++) {
      if (tx === 0) continue;
      s += '<line x1="' + PX(tx).toFixed(1) + '" y1="' + (PY(0) - 3).toFixed(1) + '" x2="' + PX(tx).toFixed(1) + '" y2="' + (PY(0) + 3).toFixed(1) + '" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="' + PX(tx).toFixed(1) + '" y="' + (PY(0) + 13).toFixed(1) + '" text-anchor="middle" font-family="' + FONT + '" font-size="8.5" font-weight="700" fill="#475569">' + tx + '</text>';
    }
    for (var ty = minY; ty <= maxY; ty++) {
      if (ty === 0) continue;
      s += '<line x1="' + (PX(0) - 3).toFixed(1) + '" y1="' + PY(ty).toFixed(1) + '" x2="' + (PX(0) + 3).toFixed(1) + '" y2="' + PY(ty).toFixed(1) + '" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="' + (PX(0) - 7).toFixed(1) + '" y="' + (PY(ty) + 3).toFixed(1) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.5" font-weight="700" fill="#475569">' + ty + '</text>';
    }
    if (o.polys) {
      for (var p = 0; p < o.polys.length; p++) {
        var pl = o.polys[p], ptsStr = '';
        for (var k = 0; k < pl.pts.length; k++) {
          ptsStr += PX(pl.pts[k][0]).toFixed(1) + ',' + PY(pl.pts[k][1]).toFixed(1) + ' ';
        }
        s += '<polygon points="' + ptsStr.trim() + '" fill="' + (pl.fill || '#3b82f6') + '" fill-opacity="' + (pl.op || 0.2) + '" stroke="' + (pl.stroke || '#1d4ed8') + '" stroke-width="2"/>';
      }
    }
    if (o.segs) {
      for (var j = 0; j < o.segs.length; j++) {
        var sg = o.segs[j];
        var x1 = PX(sg.x1), y1 = PY(sg.y1), x2 = PX(sg.x2), y2 = PY(sg.y2);
        s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + (sg.cor || '#d97706') + '" stroke-width="2.2" ' + (sg.dash ? 'stroke-dasharray="4 3"' : '') + '/>';
        if (sg.lbl) {
          s += '<text x="' + ((x1 + x2) / 2 + (sg.dx || 0)).toFixed(1) + '" y="' + ((y1 + y2) / 2 + (sg.dy || -6)).toFixed(1) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="' + (sg.cor || '#b45309') + '">' + sg.lbl + '</text>';
        }
      }
    }
    if (o.pts) {
      for (var i = 0; i < o.pts.length; i++) {
        var pt = o.pts[i];
        s += '<circle cx="' + PX(pt.x).toFixed(1) + '" cy="' + PY(pt.y).toFixed(1) + '" r="4.8" fill="' + (pt.cor || '#1d4ed8') + '" stroke="#fff" stroke-width="1.6"/>';
        if (pt.lbl) {
          s += '<text x="' + (PX(pt.x) + (pt.dx || 7)).toFixed(1) + '" y="' + (PY(pt.y) + (pt.dy || -6)).toFixed(1) + '" text-anchor="' + (pt.ta || 'start') + '" font-family="' + FONT + '" font-size="10" font-weight="900" fill="' + (pt.cor || '#1e3a8a') + '">' + pt.lbl + '</text>';
        }
      }
    }
    return svgWrap(W, H, aria, s);
  }

  // SVGs específicos de módulos (todos com watermark)
  var SVG_MEDIATRIZ = svgWrap(420, 152, 'Segmento AB com ponto médio M e mediatriz perpendicular com arcos de compasso',
    '<path d="M 110 78 A 120 120 0 0 1 210 24" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<path d="M 310 78 A 120 120 0 0 0 210 24" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<path d="M 110 78 A 120 120 0 0 0 210 132" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<path d="M 310 78 A 120 120 0 0 1 210 132" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<line x1="210" y1="14" x2="210" y2="140" stroke="#7c3aed" stroke-width="2.4"/>' +
    '<rect x="210" y="66" width="12" height="12" fill="none" stroke="#7c3aed" stroke-width="1.8"/>' +
    '<line x1="100" y1="78" x2="320" y2="78" stroke="#0f172a" stroke-width="2.8"/>' +
    '<circle cx="100" cy="78" r="5" fill="#1d4ed8"/><text x="88" y="83" text-anchor="end" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#1d4ed8">A</text>' +
    '<circle cx="320" cy="78" r="5" fill="#1d4ed8"/><text x="332" y="83" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#1d4ed8">B</text>' +
    '<circle cx="210" cy="78" r="5" fill="#dc2626"/><text x="196" y="96" text-anchor="end" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#dc2626">M</text>' +
    '<circle cx="210" cy="28" r="4" fill="#059669"/><text x="220" y="30" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#047857">P (PA = PB)</text>' +
    '<text x="220" y="132" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#6d28d9">mediatriz m</text>'
  );

  var SVG_BISSETRIZ = svgWrap(420, 152, 'Ângulo AOB dividido pela bissetriz OP em 3x − 12 graus e x + 28 graus',
    '<line x1="88" y1="120" x2="338" y2="120" stroke="#0f172a" stroke-width="2.6"/>' +
    '<line x1="88" y1="120" x2="256" y2="20" stroke="#0f172a" stroke-width="2.6"/>' +
    '<line x1="88" y1="120" x2="316" y2="62" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="6 3"/>' +
    '<path d="M 150 120 A 62 62 0 0 0 140 88" fill="none" stroke="#059669" stroke-width="2"/>' +
    '<path d="M 148 105 A 62 62 0 0 0 134 78" fill="none" stroke="#d97706" stroke-width="2"/>' +
    '<text x="72" y="126" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#0f172a">O</text>' +
    '<text x="346" y="125" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#0f172a">B</text>' +
    '<text x="262" y="24" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#0f172a">A</text>' +
    '<text x="324" y="66" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#1d4ed8">P (bissetriz)</text>' +
    '<text x="218" y="62" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#b45309">3x − 12°</text>' +
    '<text x="235" y="106" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#047857">x + 28°</text>'
  );

  var SVG_CONJ_Q = svgWrap(420, 150, 'Diagrama de inclusão dos conjuntos N, Z e Q',
    '<ellipse cx="210" cy="75" rx="182" ry="58" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>' +
    '<text x="58" y="42" font-family="' + FONT + '" font-size="14" font-weight="900" fill="#1d4ed8">ℚ</text>' +
    '<text x="325" y="58" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#1e40af">3/4  −0,5</text>' +
    '<text x="325" y="78" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#1e40af">0,333...</text>' +
    '<text x="325" y="98" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#1e40af">0,8333...</text>' +
    '<ellipse cx="164" cy="78" rx="108" ry="42" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.1"/>' +
    '<text x="76" y="64" font-family="' + FONT + '" font-size="13.5" font-weight="900" fill="#6d28d9">ℤ</text>' +
    '<text x="228" y="75" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#5b21b6">−3  −1</text>' +
    '<text x="228" y="94" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#5b21b6">−12</text>' +
    '<ellipse cx="136" cy="80" rx="56" ry="27" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    '<text x="100" y="72" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#047857">ℕ</text>' +
    '<text x="142" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#065f46">0, 1, 5</text>'
  );

  var SVG_PALITOS = svgWrap(420, 148, 'Sequência de quadrados feitos com palitos: 1º com 4, 2º com 7 e 3º com 10',
    '<g stroke="#d97706" stroke-width="4" stroke-linecap="round">' +
      // Fig 1 (4)
      '<line x1="36" y1="42" x2="72" y2="42"/><line x1="36" y1="78" x2="72" y2="78"/>' +
      '<line x1="36" y1="42" x2="36" y2="78"/><line x1="72" y1="42" x2="72" y2="78"/>' +
      // Fig 2 (7)
      '<line x1="118" y1="42" x2="190" y2="42"/><line x1="118" y1="78" x2="190" y2="78"/>' +
      '<line x1="118" y1="42" x2="118" y2="78"/><line x1="154" y1="42" x2="154" y2="78"/><line x1="190" y1="42" x2="190" y2="78"/>' +
      // Fig 3 (10)
      '<line x1="236" y1="42" x2="344" y2="42"/><line x1="236" y1="78" x2="344" y2="78"/>' +
      '<line x1="236" y1="42" x2="236" y2="78"/><line x1="272" y1="42" x2="272" y2="78"/><line x1="308" y1="42" x2="308" y2="78"/><line x1="344" y1="42" x2="344" y2="78"/>' +
    '</g>' +
    '<text x="54" y="103" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e293b">Fig. 1</text>' +
    '<text x="54" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#b45309">4 palitos</text>' +
    '<text x="154" y="103" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e293b">Fig. 2</text>' +
    '<text x="154" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#b45309">7 palitos</text>' +
    '<text x="290" y="103" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e293b">Fig. 3</text>' +
    '<text x="290" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#b45309">10 palitos</text>' +
    '<text x="378" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="18" font-weight="900" fill="#64748b">…</text>'
  );

  var SVG_PONTOS_QUAD = svgWrap(420, 146, 'Sequência de quadrados formados por pontos: 1, 4, 9 e 16',
    '<g fill="#2563eb">' +
      '<circle cx="48" cy="70" r="5"/>' +
      '<circle cx="116" cy="58" r="5"/><circle cx="136" cy="58" r="5"/><circle cx="116" cy="78" r="5"/><circle cx="136" cy="78" r="5"/>' +
      '<circle cx="196" cy="48" r="4.5"/><circle cx="214" cy="48" r="4.5"/><circle cx="232" cy="48" r="4.5"/>' +
      '<circle cx="196" cy="66" r="4.5"/><circle cx="214" cy="66" r="4.5"/><circle cx="232" cy="66" r="4.5"/>' +
      '<circle cx="196" cy="84" r="4.5"/><circle cx="214" cy="84" r="4.5"/><circle cx="232" cy="84" r="4.5"/>' +
      '<circle cx="294" cy="36" r="4"/><circle cx="312" cy="36" r="4"/><circle cx="330" cy="36" r="4"/><circle cx="348" cy="36" r="4"/>' +
      '<circle cx="294" cy="54" r="4"/><circle cx="312" cy="54" r="4"/><circle cx="330" cy="54" r="4"/><circle cx="348" cy="54" r="4"/>' +
      '<circle cx="294" cy="72" r="4"/><circle cx="312" cy="72" r="4"/><circle cx="330" cy="72" r="4"/><circle cx="348" cy="72" r="4"/>' +
      '<circle cx="294" cy="90" r="4"/><circle cx="312" cy="90" r="4"/><circle cx="330" cy="90" r="4"/><circle cx="348" cy="90" r="4"/>' +
    '</g>' +
    '<text x="48" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e3a8a">n=1 (1)</text>' +
    '<text x="126" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e3a8a">n=2 (4)</text>' +
    '<text x="214" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e3a8a">n=3 (9)</text>' +
    '<text x="321" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e3a8a">n=4 (16)</text>'
  );

  var SVG_CIRC_PI = svgWrap(420, 150, 'Circunferência de centro O com raio r = 35 cm e diâmetro d',
    '<circle cx="132" cy="74" r="52" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>' +
    '<line x1="80" y1="74" x2="184" y2="74" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 3"/>' +
    '<line x1="132" y1="74" x2="184" y2="74" stroke="#dc2626" stroke-width="2.6"/>' +
    '<circle cx="132" cy="74" r="4.5" fill="#0f172a"/>' +
    '<text x="126" y="66" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#0f172a">O</text>' +
    '<text x="158" y="67" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#dc2626">r = 35 cm</text>' +
    '<text x="132" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#6d28d9">d = 2r</text>' +
    '<rect x="218" y="34" width="176" height="80" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<text x="306" y="58" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#1d4ed8">C / d = π ≈ 3,14</text>' +
    '<text x="306" y="82" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="800" fill="#0f172a">C = π · d = 2 · π · r</text>' +
    '<text x="306" y="102" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="600" fill="#475569">π ∈ 𝕀 (número irracional)</text>'
  );

  var SVG_RODA_DESENROLADA = svgWrap(420, 144, 'Uma volta completa da circunferência equivale a cerca de 3,14 diâmetros',
    '<circle cx="62" cy="60" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    '<line x1="34" y1="60" x2="90" y2="60" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="62" y="54" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#dc2626">d</text>' +
    '<line x1="62" y1="100" x2="352" y2="100" stroke="#0f172a" stroke-width="2.5"/>' +
    '<rect x="62" y="92" width="90" height="16" fill="#93c5fd" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.4"/>' +
    '<rect x="152" y="92" width="90" height="16" fill="#c4b5fd" fill-opacity="0.55" stroke="#7c3aed" stroke-width="1.4"/>' +
    '<rect x="242" y="92" width="90" height="16" fill="#6ee7b7" fill-opacity="0.55" stroke="#059669" stroke-width="1.4"/>' +
    '<rect x="332" y="92" width="13" height="16" fill="#fcd34d" stroke="#d97706" stroke-width="1.4"/>' +
    '<text x="107" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">1 d</text>' +
    '<text x="197" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#6d28d9">1 d</text>' +
    '<text x="287" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#047857">1 d</text>' +
    '<text x="348" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#b45309">≈0,14 d</text>' +
    '<text x="246" y="46" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#0f172a">1 volta = C ≈ 3,14 · d</text>'
  );

  var SVG_FATOR_576 = svgWrap(420, 152, 'Decomposição de 576 em fatores primos: 2 elevado a 6 vezes 3 ao quadrado',
    '<rect x="38" y="18" width="136" height="118" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<line x1="112" y1="26" x2="112" y2="128" stroke="#0f172a" stroke-width="2"/>' +
    '<g font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="#1e293b">' +
      '<text x="102" y="38" text-anchor="end">576</text><text x="122" y="38" fill="#1d4ed8">2</text>' +
      '<text x="102" y="51" text-anchor="end">288</text><text x="122" y="51" fill="#1d4ed8">2</text>' +
      '<text x="102" y="64" text-anchor="end">144</text><text x="122" y="64" fill="#1d4ed8">2</text>' +
      '<text x="102" y="77" text-anchor="end">72</text><text x="122" y="77" fill="#1d4ed8">2</text>' +
      '<text x="102" y="90" text-anchor="end">36</text><text x="122" y="90" fill="#1d4ed8">2</text>' +
      '<text x="102" y="103" text-anchor="end">18</text><text x="122" y="103" fill="#1d4ed8">2</text>' +
      '<text x="102" y="116" text-anchor="end">9</text><text x="122" y="116" fill="#059669">3</text>' +
      '<text x="102" y="129" text-anchor="end">3</text><text x="122" y="129" fill="#059669">3</text>' +
    '</g>' +
    '<rect x="196" y="30" width="196" height="94" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>' +
    '<text x="294" y="56" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="900" fill="#1e3a8a">576 = 2⁶ · 3²</text>' +
    '<text x="294" y="82" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#0f172a">Expoentes ÷ 2 → 2³ · 3¹</text>' +
    '<text x="294" y="108" text-anchor="middle" font-family="' + MONO + '" font-size="14" font-weight="900" fill="#047857">√576 = 8 · 3 = 24</text>'
  );

  var SVG_PITAGORAS = svgWrap(420, 168, 'Triângulo retângulo de catetos 3 e 4 e hipotenusa 5 com quadrados sobre os lados',
    // Quadrado sobre cateto c=4 (vertical à esquerda)
    '<rect x="76" y="42" width="68" height="68" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
    '<text x="110" y="80" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">4² = 16</text>' +
    // Quadrado sobre cateto b=3 (base embaixo)
    '<rect x="144" y="110" width="51" height="51" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>' +
    '<text x="169.5" y="139" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#047857">3²=9</text>' +
    // Triângulo retângulo
    '<polygon points="144,42 144,110 195,110" fill="#fef3c7" stroke="#0f172a" stroke-width="2.4"/>' +
    '<rect x="144" y="100" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.6"/>' +
    // Quadrado inclinado sobre hipotenusa 5
    '<polygon points="144,42 195,110 263,59 212,-9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>' +
    '<text x="203" y="54" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">5² = 25</text>' +
    // Painel explicativo
    '<rect x="278" y="38" width="124" height="92" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<text x="340" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#0f172a">a² = b² + c²</text>' +
    '<text x="340" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="700" fill="#1e40af">25 = 9 + 16</text>' +
    '<text x="340" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#6d28d9">Terno (3, 4, 5)</text>'
  );

  var SVG_PRACA_DIAG = svgWrap(420, 152, 'Praça retangular de 30 m por 40 m com diagonal d',
    '<rect x="86" y="30" width="192" height="96" rx="4" fill="#dcfce7" stroke="#047857" stroke-width="2.4"/>' +
    '<line x1="86" y1="126" x2="278" y2="30" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="6 4"/>' +
    '<rect x="266" y="114" width="12" height="12" fill="none" stroke="#047857" stroke-width="1.8"/>' +
    '<text x="182" y="141" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#065f46">40 m</text>' +
    '<text x="288" y="82" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#065f46">30 m</text>' +
    '<text x="168" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#dc2626">d = ?</text>' +
    '<text x="352" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1e293b">Contorno:</text>' +
    '<text x="352" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="800" fill="#047857">30 + 40 = 70 m</text>'
  );

  var SVG_CONJ_REAIS = svgWrap(420, 152, 'Conjunto dos números reais dividido em racionais Q e irracionais I disjuntos',
    '<rect x="24" y="18" width="372" height="114" rx="14" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>' +
    '<text x="40" y="38" font-family="' + FONT + '" font-size="14" font-weight="900" fill="#0f172a">ℝ = ℚ ∪ 𝕀</text>' +
    '<rect x="38" y="46" width="224" height="72" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<text x="50" y="64" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#1d4ed8">ℚ (Racionais)</text>' +
    '<rect x="50" y="72" width="128" height="36" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>' +
    '<text x="60" y="94" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#6d28d9">ℤ (−4, 0, 7)</text>' +
    '<rect x="116" y="78" width="54" height="24" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>' +
    '<text x="143" y="94" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="800" fill="#047857">ℕ (7)</text>' +
    '<text x="220" y="92" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="700" fill="#1e40af">−5/2</text>' +
    '<text x="220" y="108" text-anchor="middle" font-family="' + MONO + '" font-size="10" font-weight="700" fill="#1e40af">0,333…</text>' +
    '<rect x="278" y="46" width="104" height="72" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    '<text x="330" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#b45309">𝕀</text>' +
    '<text x="330" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#92400e">√2   π</text>' +
    '<text x="330" y="106" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="700" fill="#b45309">ℚ ∩ 𝕀 = ∅</text>'
  );

  var SVG_DISTRIBUTIVA = svgWrap(420, 144, 'Modelo de área para propriedade distributiva: 8 vezes (100 + 3)',
    '<rect x="54" y="42" width="212" height="62" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    '<rect x="266" y="42" width="90" height="62" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    '<text x="38" y="78" text-anchor="end" font-family="' + FONT + '" font-size="15" font-weight="900" fill="#0f172a">8</text>' +
    '<text x="160" y="34" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#1d4ed8">100</text>' +
    '<text x="311" y="34" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#b45309">3</text>' +
    '<text x="160" y="78" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1e3a8a">8 · 100 = 800</text>' +
    '<text x="311" y="78" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="900" fill="#92400e">8 · 3 = 24</text>' +
    '<text x="210" y="126" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">8 · 103 = 8 · (100 + 3) = 800 + 24 = 824</text>'
  );

  var SVG_TERRENO_L = svgWrap(420, 156, 'Terreno em L dividido em dois retângulos: 4x por 2y e 3x por y',
    '<rect x="74" y="28" width="160" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
    '<rect x="74" y="88" width="108" height="40" fill="#dcfce7" stroke="#047857" stroke-width="2.2"/>' +
    '<text x="154" y="63" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1e3a8a">A₁ = 8xy</text>' +
    '<text x="128" y="112" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#065f46">A₂ = 3xy</text>' +
    '<text x="154" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1d4ed8">4x</text>' +
    '<text x="244" y="62" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1d4ed8">2y</text>' +
    '<text x="128" y="142" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#047857">3x</text>' +
    '<text x="64" y="112" text-anchor="end" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#047857">y</text>' +
    '<rect x="278" y="38" width="122" height="78" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<text x="339" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#334155">Área Total</text>' +
    '<text x="339" y="84" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#0f172a">8xy + 3xy</text>' +
    '<text x="339" y="104" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">= 11xy</text>'
  );

  var SVG_TRAPEZIO = svgWrap(420, 148, 'Trapézio com base maior B, base menor b e altura h',
    '<polygon points="104,34 256,34 316,112 68,112" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.4"/>' +
    '<line x1="126" y1="34" x2="126" y2="112" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>' +
    '<rect x="126" y="100" width="10" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="180" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#5b21b6">b (base menor)</text>' +
    '<text x="192" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#5b21b6">B (base maior)</text>' +
    '<text x="136" y="78" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#dc2626">h</text>' +
    '<text x="348" y="66" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#0f172a">A = (B + b) · h</text>' +
    '<line x1="312" y1="73" x2="384" y2="73" stroke="#0f172a" stroke-width="1.6"/>' +
    '<text x="348" y="90" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#0f172a">2</text>'
  );

  var SVG_PISCINA_3D = svgWrap(420, 158, 'Bloco retangular isométrico de piscina medindo 5 m por 4 m por 1,5 m',
    // Faces
    '<polygon points="78,76 218,76 266,46 126,46" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' +
    '<polygon points="78,76 218,76 218,122 78,122" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<polygon points="218,76 266,46 266,92 218,122" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>' +
    '<text x="148" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1e3a8a">5 m</text>' +
    '<text x="252" y="114" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1e3a8a">4 m</text>' +
    '<text x="66" y="103" text-anchor="end" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1e3a8a">1,5 m</text>' +
    '<rect x="292" y="42" width="110" height="76" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<text x="347" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#475569">V = a · b · c</text>' +
    '<text x="347" y="86" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#1d4ed8">5 · 4 · 1,5</text>' +
    '<text x="347" y="106" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#047857">= 30 m³</text>'
  );

  var SVG_RETANG_PERIM = svgWrap(420, 148, 'Retângulo com lados medindo 3x + 2 e x + 4',
    '<rect x="92" y="34" width="216" height="78" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>' +
    '<text x="200" y="25" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">3x + 2</text>' +
    '<text x="200" y="129" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">3x + 2</text>' +
    '<text x="82" y="77" text-anchor="end" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#047857">x + 4</text>' +
    '<text x="318" y="77" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#047857">x + 4</text>' +
    '<text x="200" y="77" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#334155">Perímetro = soma dos 4 lados</text>'
  );

  var SVG_COLUNAS_POLI = svgWrap(420, 152, 'Adição de polinômios em colunas alinhadas por grau',
    '<rect x="64" y="20" width="292" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<g font-family="' + MONO + '" font-size="14" font-weight="800">' +
      '<text x="148" y="48" text-anchor="middle" fill="#1d4ed8">4x²</text><text x="224" y="48" text-anchor="middle" fill="#7c3aed">− 3x</text><text x="302" y="48" text-anchor="middle" fill="#047857">+ 2</text>' +
      '<text x="90" y="76" text-anchor="middle" fill="#0f172a">+</text>' +
      '<text x="148" y="76" text-anchor="middle" fill="#1d4ed8">−x²</text><text x="224" y="76" text-anchor="middle" fill="#7c3aed">+ 5x</text><text x="302" y="76" text-anchor="middle" fill="#047857">− 7</text>' +
      '<line x1="80" y1="88" x2="340" y2="88" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="148" y="114" text-anchor="middle" fill="#1e3a8a">3x²</text><text x="224" y="114" text-anchor="middle" fill="#5b21b6">+ 2x</text><text x="302" y="114" text-anchor="middle" fill="#065f46">− 5</text>' +
    '</g>'
  );

  // =========================================================================
  // 0) 8ef-l01-mod-01-02 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-01-02'] = {
    titulo: 'Construções geométricas',
    referencia: 'Livro 1 • Grupo 1 • Módulos 1 e 2',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm01-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Quais são os <strong>três entes primitivos</strong> da Geometria Euclidiana (aceitos sem definição formal)?',
        alts: [
          'Ponto, reta e plano',
          'Triângulo, quadrado e círculo',
          'Ângulo, segmento e semirreta',
          'Raio, diâmetro e corda'
        ],
        correta: 0,
        res: 'A Geometria Euclidiana apoia-se em ponto (A, B, P), reta (r, s, t) e plano (α, β).'
      },
      {
        id: 'm01-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Duas retas coplanares <strong>r</strong> e <strong>s</strong> que <strong>não têm nenhum ponto em comum</strong> (r ∩ s = ∅) são classificadas como:',
        alts: ['Concorrentes', 'Perpendiculares', 'Coincidentes', 'Paralelas (r // s)'],
        correta: 3,
        res: 'Retas no mesmo plano com interseção vazia são paralelas: r // s.'
      },
      {
        id: 'm01-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Qual subconjunto da reta possui <strong>duas extremidades</strong> e comprimento finito?',
        alts: ['Reta', 'Semirreta', 'Segmento de reta', 'Plano'],
        correta: 2,
        res: 'O segmento AB tem extremidades A e B e comprimento finito; a semirreta tem apenas origem.'
      },
      {
        id: 'm01-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Observe a construção geométrica do segmento <strong>AB</strong>. A reta roxa <strong>m</strong> é chamada de:',
        svg: SVG_MEDIATRIZ,
        alts: ['Bissetriz de AB', 'Mediatriz de AB', 'Diagonal de AB', 'Paralela a AB'],
        correta: 1,
        res: 'A mediatriz é a reta perpendicular a AB que passa pelo seu ponto médio M.'
      },
      {
        id: 'm01-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'A <strong>bissetriz</strong> de um ângulo AÔB é a semirreta de origem O que:',
        alts: [
          'Divide o ângulo em dois ângulos congruentes.',
          'É sempre perpendicular ao lado OB.',
          'Forma dois ângulos de 90° entre si.',
          'Tem duas extremidades fixas A e B.'
        ],
        correta: 0,
        res: 'Por definição, m(AÔP) = m(PÔB) = m(AÔB)/2.'
      },
      {
        id: 'm01-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 30,
        q: 'Se <strong>M</strong> é o ponto médio do segmento <strong>AB</strong> e <strong>AB = 14 cm</strong>, quanto mede o segmento <strong>AM</strong>?',
        alts: ['28 cm', '14 cm', '7 cm', '6 cm'],
        correta: 2,
        res: 'Como M é ponto médio, AM = MB = 14 ÷ 2 = 7 cm.'
      },
      {
        id: 'm01-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Quando duas retas coplanares concorrentes formam um ângulo de <strong>90°</strong>, elas são denominadas:',
        alts: ['Paralelas (r // s)', 'Perpendiculares (r ⊥ s)', 'Coincidentes (r ≡ s)', 'Oblíquas'],
        correta: 1,
        res: 'Concorrentes que se cruzam formando 90° são retas perpendiculares (r ⊥ s).'
      },
      {
        id: 'm01-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Para construir a <strong>mediatriz</strong> de AB com régua e compasso, a abertura do compasso deve ser:',
        alts: [
          'Menor que a metade de AB.',
          'Igual a um quarto de AB.',
          'Exatamente zero.',
          'Maior que a metade de AB.'
        ],
        correta: 3,
        res: 'Somente com abertura maior que AB/2 os arcos centrados em A e B se cruzam em dois pontos.'
      },
      {
        id: 'm01-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Na figura, <strong>OP</strong> é bissetriz de <strong>AÔB</strong>, com m(AÔP) = <strong>3x − 12°</strong> e m(PÔB) = <strong>x + 28°</strong>. Qual é o valor de <strong>x</strong>?',
        svg: SVG_BISSETRIZ,
        alts: ['x = 10°', 'x = 20°', 'x = 40°', 'x = 48°'],
        correta: 1,
        res: 'Igualando as metades: 3x − 12° = x + 28° ⇒ 2x = 40° ⇒ x = 20°.'
      },
      {
        id: 'm01-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 60,
        q: 'Um ponto <strong>P</strong> pertence à mediatriz de um segmento <strong>AB</strong>. Se <strong>PA = 3x + 2</strong> e <strong>PB = x + 10</strong>, qual é a medida de <strong>PA</strong>?',
        alts: ['4', '10', '12', '14'],
        correta: 3,
        res: 'Todo ponto da mediatriz equidista das extremidades: 3x + 2 = x + 10 ⇒ x = 4 ⇒ PA = 3(4) + 2 = 14.'
      },
      {
        id: 'm01-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 90,
        q: 'Na mesma figura anterior (3x − 12° = x + 28°), qual é a medida do <strong>ângulo completo AÔB</strong>?',
        alts: ['48°', '68°', '96°', '112°'],
        correta: 2,
        res: 'Com x = 20°, cada metade vale 48°, logo m(AÔB) = 48° + 48° = 96°.'
      },
      {
        id: 'm01-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 1–2', tempo: 90,
        q: 'Em um plano, duas retas <strong>r</strong> e <strong>s</strong> compartilham <strong>todos</strong> os seus pontos. Qual é a relação entre elas?',
        alts: [
          'São coincidentes (r ≡ s).',
          'São perpendiculares (r ⊥ s).',
          'São paralelas distintas.',
          'Formam um único ponto de interseção.'
        ],
        correta: 0,
        res: 'Quando duas retas compartilham infinitos pontos, na verdade ocupam a mesma posição: são coincidentes (r ≡ s).'
      }
    ]
  };

  // =========================================================================
  // 1) 8ef-l01-mod-03 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-03'] = {
    titulo: 'Introdução aos números racionais',
    referencia: 'Livro 1 • Grupo 1 • Módulo 3',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm03-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 30,
        q: 'Na definição do conjunto ℚ = { ' + F('a', 'b') + ' | a ∈ ℤ, b ∈ ℤ* }, o símbolo <strong>ℤ*</strong> indica que o denominador <strong>b</strong>:',
        alts: [
          'Deve ser maior que zero.',
          'Deve ser diferente de zero.',
          'Deve ser número par.',
          'Deve ser igual a 1.'
        ],
        correta: 1,
        res: 'O asterisco exclui o zero, pois não existe divisão por zero em Matemática.'
      },
      {
        id: 'm03-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 30,
        q: 'Observando o diagrama abaixo, qual relação de inclusão está <strong>correta</strong>?',
        svg: SVG_CONJ_Q,
        alts: ['ℚ ⊂ ℤ ⊂ ℕ', 'ℤ ⊂ ℕ ⊂ ℚ', 'ℕ ⊂ ℤ ⊂ ℚ', 'ℕ ⊂ ℚ ⊂ ℤ'],
        correta: 2,
        res: 'Todo natural é inteiro e todo inteiro é racional (n = n/1), logo ℕ ⊂ ℤ ⊂ ℚ.'
      },
      {
        id: 'm03-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 30,
        q: 'Qual número abaixo é uma <strong>dízima periódica simples</strong>?',
        alts: ['0,333…', '0,8333…', '0,75', '0,2454545…'],
        correta: 0,
        res: 'Na dízima simples, o período começa logo após a vírgula, como em 0,333…'
      },
      {
        id: 'm03-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 30,
        q: 'Em uma <strong>fração irredutível</strong>, o denominador apresenta apenas os fatores primos <strong>2 e/ou 5</strong>. A forma decimal será:',
        alts: [
          'Dízima periódica simples.',
          'Dízima periódica composta.',
          'Número irracional.',
          'Decimal exato.'
        ],
        correta: 3,
        res: 'Denominadores formados só por fatores 2 e/ou 5 geram frações decimais (resto zero).'
      },
      {
        id: 'm03-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 30,
        q: 'Qual é a representação decimal da fração <strong>' + F('3', '4') + '</strong>?',
        alts: ['0,75', '0,34', '0,6', '0,8333…'],
        correta: 0,
        res: 'Dividindo 3 por 4 obtemos resto zero: 0,75 (decimal exato).'
      },
      {
        id: 'm03-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 30,
        q: 'Qual é o <strong>período</strong> da dízima periódica <strong>0,8333…</strong>?',
        alts: ['8', '83', '3', '0,8'],
        correta: 2,
        res: 'O algarismo 8 é o anteperíodo; apenas o algarismo 3 se repete infinitamente (período).'
      },
      {
        id: 'm03-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 60,
        q: 'Compare as quatro frações irredutíveis abaixo. Qual delas gera uma <strong>dízima periódica composta</strong>?',
        svg: mkCards('Quatro frações irredutíveis para classificar', 'Fração irredutível → Tipo decimal', [
          { t: 'Cartão A', v: '7/20', s: '20 = 2²·5', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'Cartão B', v: '4/9', s: '9 = 3²', bg: '#f5f3ff', bd: '#c4b5fd', tc: '#5b21b6', vc: '#7c3aed' },
          { t: 'Cartão C', v: '5/6', s: '6 = 2·3', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669' },
          { t: 'Cartão D', v: '3/5', s: '5 = 5¹', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706' }
        ], 'Observe os fatores primos do denominador!'),
        alts: [F('7', '20'), F('5', '6'), F('4', '9'), F('3', '5')],
        correta: 1,
        res: 'Em 5/6, o denominador 6 = 2·3 mistura fator 2 com outro primo (3), gerando 0,8333… (composta).'
      },
      {
        id: 'm03-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 60,
        q: 'Classifique a fração <strong>' + F('9', '15') + '</strong> sem efetuar a divisão:',
        alts: [
          'Dízima periódica composta',
          'Dízima periódica simples',
          'Decimal exato (0,6)',
          'Não pertence a ℚ'
        ],
        correta: 2,
        res: 'Primeiro simplifique! 9/15 = 3/5. Como o denominador irredutível é só 5, é decimal exato: 0,6.'
      },
      {
        id: 'm03-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 60,
        q: 'Qual é a representação decimal da fração <strong>' + F('4', '9') + '</strong>?',
        alts: ['0,4', '0,444…', '0,49', '0,0444…'],
        correta: 1,
        res: '4 ÷ 9 = 0,444…, uma dízima periódica simples de período 4.'
      },
      {
        id: 'm03-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 60,
        q: 'Um estudante fatorou <strong>12</strong> em <strong>' + F('9', '12') + '</strong> sem simplificar e afirmou ser dízima composta. Qual foi o erro?',
        alts: [
          'O critério dos fatores primos exige fração irredutível (9/12 = 3/4 = 0,75).',
          'O denominador 12 não tem fator 3.',
          'O número 9 é primo.',
          'A fração 9/12 é negativa.'
        ],
        correta: 0,
        res: 'Simplificando 9/12 por 3 obtemos 3/4 (4 = 2²), que é decimal exato (0,75).'
      },
      {
        id: 'm03-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 90,
        q: 'Sem dividir, qual das frações abaixo gera uma <strong>dízima periódica simples</strong>?',
        alts: [F('7', '20'), F('5', '12'), F('3', '14'), F('7', '21')],
        correta: 3,
        res: 'Simplificando 7/21 = 1/3 (denominador só 3, sem 2 nem 5), gera dízima simples 0,333… As demais têm fator 2.'
      },
      {
        id: 'm03-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 3', tempo: 90,
        q: 'A fração irredutível <strong>' + F('a', 'b') + '</strong> gera um decimal exato com exatamente <strong>2 casas decimais</strong> se <strong>b</strong> puder ser escrito como:',
        alts: ['3 · 7', '2 · 3', '3² · 5', '2² · 5'],
        correta: 3,
        res: '2² · 5 = 20 = 100/5; multiplicando por 5 o denominador vira 100 (potência 10²), gerando decimal exato de 2 casas.'
      }
    ]
  };

  // =========================================================================
  // 2) 8ef-l01-mod-04-05 — Geratriz da dízima (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-04-05'] = {
    titulo: 'Geratriz da dízima',
    referencia: 'Livro 1 • Grupo 1 • Módulos 4 e 5',
    moduloAnterior: 'Introdução aos números racionais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 3',
      titulo: 'O Essencial: Introdução aos Números Racionais',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 3: Introdução aos números racionais',
        'Números Racionais', 'ℚ = { a/b | a ∈ ℤ, b ∈ ℤ* }',
        ['1. DEFINIÇÃO DE ℚ', 'Frações a/b com b ≠ 0', 'ℕ ⊂ ℤ ⊂ ℚ'],
        ['2. DECIMAL EXATO', 'Resto chega a zero', 'Den. irred.: só 2 e/ou 5'],
        ['3. DÍZIMA SIMPLES', 'Período logo após vírgula', 'Den. irred.: sem 2 nem 5'],
        ['4. DÍZIMA COMPOSTA', 'Tem anteperíodo', '2 ou 5 + outros primos']
      ),
      pontos: [
        'Todo número racional pode ser escrito como <strong>' + F('a', 'b') + '</strong> (<strong>b ≠ 0</strong>), incluindo ℕ, ℤ, decimais exatos e dízimas periódicas.',
        '<strong>Sempre simplifique primeiro</strong>: só na forma irredutível o denominador revela o tipo de decimal.',
        'Fatores primos no denominador: só <strong>2 e/ou 5</strong> → exato; nenhum 2 nem 5 → <strong>dízima simples</strong>; misto → <strong>composta</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm04-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 30,
        q: 'Qual afirmação sobre <strong>números racionais (ℚ)</strong> é verdadeira?',
        alts: [
          'Dízimas periódicas não pertencem a ℚ.',
          'Toda dízima periódica pertence a ℚ.',
          'Apenas números positivos estão em ℚ.',
          'O zero não pertence a ℚ.'
        ],
        correta: 1,
        res: 'Toda dízima periódica pode ser escrita como fração a/b (fração geratriz), logo pertence a ℚ.'
      },
      {
        id: 'm04-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 30,
        q: 'A dízima <strong>0,2454545…</strong> é classificada como:',
        alts: ['Decimal exato', 'Dízima simples', 'Dízima composta', 'Número natural'],
        correta: 2,
        res: 'O algarismo 2 é anteperíodo e 45 é o período que se repete: dízima periódica composta.'
      },
      {
        id: 'm04-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 30,
        q: 'A forma decimal da fração <strong>' + F('7', '20') + '</strong> é:',
        alts: ['0,35', '0,72', '0,3535…', '0,035'],
        correta: 0,
        res: '7/20 = 35/100 = 0,35 (decimal exato).'
      },
      {
        id: 'm04-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 30,
        q: 'Qual fração abaixo é <strong>irredutível</strong>?',
        alts: [F('9', '15'), F('6', '9'), F('21', '90'), F('7', '30')],
        correta: 3,
        res: '7 e 30 não têm divisor comum além de 1 (MDC = 1), logo 7/30 é irredutível.'
      },
      {
        id: 'm04-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 30,
        q: 'Ao dividir <strong>5</strong> por <strong>6</strong>, obtemos 0,8333…. Qual é o <strong>anteperíodo</strong>?',
        alts: ['3', '8', '5', '6'],
        correta: 1,
        res: 'O algarismo 8 aparece após a vírgula antes do período 3 começar a repetir.'
      },
      {
        id: 'm04-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 60,
        q: 'Simplifique <strong>' + F('243', '990') + '</strong> pelo MDC = 9:',
        alts: [F('27', '110'), F('81', '330'), F('27', '99'), F('24', '99')],
        correta: 0,
        res: '243 ÷ 9 = 27 e 990 ÷ 9 = 110, resultando na irredutível 27/110.'
      },
      {
        id: 'm04-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 60,
        q: 'Sem dividir, por que <strong>' + F('7', '30') + '</strong> gera uma dízima periódica composta?',
        alts: [
          'Porque 7 é número primo.',
          'Porque 30 = 2 · 3 · 5 é par.',
          'Porque 30 mistura fatores 2 e 5 com o fator 3.',
          'Porque o numerador é menor que o denominador.'
        ],
        correta: 2,
        res: 'A presença de 2 ou 5 junto a outro primo (3) no denominador irredutível caracteriza dízima composta.'
      },
      {
        id: 'm04-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 3', tempo: 60,
        q: 'Quantas casas tem o <strong>período</strong> da dízima <strong>0,171717…</strong>?',
        alts: ['1 casa', '3 casas', '4 casas', '2 casas'],
        correta: 3,
        res: 'O bloco que se repete é "17", formado por 2 algarismos.'
      }
    ],

    fechamento: [
      {
        id: 'm04-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 30,
        q: 'No <strong>método prático</strong> para achar a geratriz, cada algarismo do <strong>período</strong> coloca no denominador um:',
        alts: ['Zero (0)', 'Nove (9)', 'Dez (10)', 'Um (1)'],
        correta: 1,
        res: 'A regra prática usa um 9 para cada algarismo do período e um 0 para cada algarismo do anteperíodo.'
      },
      {
        id: 'm04-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 30,
        q: 'E cada algarismo do <strong>anteperíodo</strong> coloca no denominador um:',
        alts: ['Zero (0)', 'Nove (9)', 'Cinco (5)', 'Dois (2)'],
        correta: 0,
        res: 'Na dízima composta, cada casa decimal que não se repete acrescenta um zero à direita dos noves.'
      },
      {
        id: 'm04-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 30,
        q: 'Qual é a fração geratriz de <strong>x = 0,777…</strong>?',
        alts: [F('7', '10'), F('7', '90'), F('7', '9'), F('9', '7')],
        correta: 2,
        res: '10x − x = 7 ⇒ 9x = 7 ⇒ x = 7/9.'
      },
      {
        id: 'm04-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 30,
        q: 'Qual é a fração geratriz <strong>irredutível</strong> de <strong>0,333…</strong>?',
        alts: [F('3', '10'), F('3', '90'), F('3', '99'), F('1', '3')],
        correta: 3,
        res: '0,333… = 3/9; simplificando por 3, obtemos 1/3.'
      },
      {
        id: 'm04-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 30,
        q: 'Por que no método algébrico subtraímos duas equações (ex.: <strong>10x − x</strong>)?',
        alts: [
          'Para cancelar a parte decimal infinita que se repete.',
          'Para dobrar o valor de x.',
          'Para eliminar o numerador.',
          'Para transformar o período em zero.'
        ],
        correta: 0,
        res: 'Alinhando o período após a vírgula, a subtração elimina exatamente as infinitas casas repetidas.'
      },
      {
        id: 'm04-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 30,
        q: 'Qual é o denominador obtido pela regra prática para a dízima <strong>0,2454545…</strong>?',
        svg: mkCards('Regra prática para 0,2454545...', '0,2454545… → Regra dos 9 e 0', [
          { t: 'Anteperíodo', v: '2', s: '1 algarismo → 0', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706' },
          { t: 'Período', v: '45', s: '2 algarismos → 99', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'Numerador', v: '245−2', s: '= 243', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669' }
        ], 'Denominador = noves seguidos de zeros'),
        alts: ['99', '990', '900', '90'],
        correta: 1,
        res: 'São 2 algarismos no período (99) e 1 no anteperíodo (0), formando o denominador 990.'
      },
      {
        id: 'm04-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 60,
        q: 'Determine a fração geratriz <strong>irredutível</strong> de <strong>0,2333…</strong>:',
        alts: [F('23', '90'), F('21', '99'), F('7', '30'), F('2', '9')],
        correta: 2,
        res: '(23 − 2)/90 = 21/90; simplificando por 3, obtemos 7/30.'
      },
      {
        id: 'm04-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 60,
        q: 'Qual é a fração geratriz da dízima simples <strong>1,222…</strong>?',
        alts: [F('11', '9'), F('12', '9'), F('12', '10'), F('11', '90')],
        correta: 0,
        res: '(12 − 1)/9 = 11/9 (conferência: 11 ÷ 9 = 1,222…).'
      },
      {
        id: 'm04-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 60,
        q: 'Para resolver <strong>x = 0,171717…</strong> pelo método algébrico, qual multiplicação alinha o período?',
        alts: ['10x − x', '100x − 10x', '1000x − x', '100x − x'],
        correta: 3,
        res: 'O período "17" tem 2 algarismos: multiplicamos por 100 (100x = 17,1717…) e subtraímos x.'
      },
      {
        id: 'm04-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 60,
        q: 'Ao aplicar o método algébrico à dízima <strong>0,999…</strong> (9x = 9), qual conclusão conceitual obtemos?',
        alts: ['Vale ' + F('9', '10') + ' (menor que 1)', 'É exatamente igual a 1', 'Vale ' + F('1', '9'), 'É menor que 0,9'],
        correta: 1,
        res: '10x − x = 9 ⇒ 9x = 9 ⇒ x = 9/9 = 1.'
      },
      {
        id: 'm04-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 90,
        q: 'Calcule a fração geratriz irredutível de <strong>0,2454545…</strong>:',
        alts: [F('245', '990'), F('243', '999'), F('27', '110'), F('27', '99')],
        correta: 2,
        res: '1000x − 10x = 245 − 2 ⇒ 990x = 243 ⇒ x = 243/990 = 27/110.'
      },
      {
        id: 'm04-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 4–5', tempo: 90,
        q: 'Determine o valor exato da soma <strong>0,333… + 0,666…</strong> usando frações geratrizes:',
        alts: [F('9', '10'), F('1', '3'), F('9', '18'), '1'],
        correta: 3,
        res: '0,333… = 1/3 e 0,666… = 2/3; somando: 1/3 + 2/3 = 3/3 = 1.'
      }
    ]
  };

  // =========================================================================
  // 3) 8ef-l01-mod-06 — Representação geométrica dos números racionais
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-06'] = {
    titulo: 'Representação geométrica dos números racionais',
    referencia: 'Livro 1 • Grupo 1 • Módulo 6',
    moduloAnterior: 'Geratriz da dízima',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 4 e 5',
      titulo: 'O Essencial: Geratriz da Dízima',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 4 e 5: Geratriz da dízima',
        'Geratriz da Dízima', 'Dízima → Fração a/b',
        ['1. MÉTODO ALGÉBRICO', 'Chame a dízima de x', 'Alinhe o período e subtraia'],
        ['2. REGRA DOS 9', '1 nove por alg. do período', '0,777… = 7/9'],
        ['3. REGRA DOS 0', '1 zero por alg. anteper.', '0,2333… = (23−2)/90'],
        ['4. SIMPLIFICAÇÃO', 'Sempre reduza ao MDC', '243/990 = 27/110']
      ),
      pontos: [
        'No <strong>método algébrico</strong>, multiplicamos por potências de 10 e subtraímos para cancelar a parte infinita.',
        'Na <strong>regra prática</strong>: (até o 1º período − antes do período) sobre <strong>noves</strong> (período) e <strong>zeros</strong> (anteperíodo).',
        'Ao final, <strong>simplifique</strong> sempre a fração geratriz até a forma irredutível.'
      ]
    },

    abertura: [
      {
        id: 'm06-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 30,
        q: 'Qual é o objetivo da <strong>fração geratriz</strong> de uma dízima periódica?',
        alts: [
          'Arredondar a dízima para zero.',
          'Representar exatamente a dízima como fração a/b.',
          'Transformá-la em número irracional.',
          'Excluir a parte inteira.'
        ],
        correta: 1,
        res: 'A geratriz é a fração cujo quociente exato reproduz a dízima periódica.'
      },
      {
        id: 'm06-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 30,
        q: 'A fração geratriz de <strong>0,555…</strong> é:',
        alts: [F('5', '9'), F('5', '10'), F('5', '90'), F('1', '5')],
        correta: 0,
        res: 'Período com 1 algarismo (5): 5/9.'
      },
      {
        id: 'm06-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 30,
        q: 'Na dízima composta <strong>0,2333…</strong>, quantos <strong>noves</strong> e quantos <strong>zeros</strong> vão no denominador?',
        alts: [
          'Dois noves e nenhum zero',
          'Dois noves e um zero',
          'Um nove e dois zeros',
          'Um nove e um zero'
        ],
        correta: 3,
        res: 'Período "3" (um 9) e anteperíodo "2" (um 0): denominador 90.'
      },
      {
        id: 'm06-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 30,
        q: 'Qual é o valor de <strong>9x</strong> se <strong>10x = 7,777…</strong> e <strong>x = 0,777…</strong>?',
        alts: ['0,7', '77', '7', '9'],
        correta: 2,
        res: 'Subtraindo: 10x − x = 9x e 7,777… − 0,777… = 7.'
      },
      {
        id: 'm06-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 30,
        q: 'Por que as frações <strong>' + F('6', '9') + '</strong> e <strong>' + F('2', '3') + '</strong> representam a mesma dízima periódica?',
        alts: ['Porque são equivalentes (dividimos por 3).', 'Porque ambas têm denominador 9.', 'Porque o numerador é primo.', 'Porque somam 1.'],
        correta: 0,
        res: 'Dividindo numerador e denominador por 3 obtemos a fração equivalente irredutível 2/3.'
      },
      {
        id: 'm06-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 60,
        q: 'No numerador da regra prática para <strong>0,2454545…</strong>, subtraímos <strong>2</strong> de <strong>245</strong> porque:',
        alts: [
          '2 é o denominador da fração.',
          '2 é a parte que vem antes do início do período.',
          'O período vale 2.',
          'Precisamos tornar o resultado par.'
        ],
        correta: 1,
        res: 'Subtraímos todos os algarismos anteriores ao 1º período para eliminar o anteperíodo.'
      },
      {
        id: 'm06-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 60,
        q: 'Determine a fração geratriz de <strong>0,121212…</strong> na forma irredutível:',
        alts: [F('12', '100'), F('12', '90'), F('4', '33'), F('1', '8')],
        correta: 2,
        res: '12/99; simplificando por 3, temos 4/33.'
      },
      {
        id: 'm06-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 4–5', tempo: 60,
        q: 'Qual é o decimal equivalente à fração geratriz <strong>' + F('11', '9') + '</strong>?',
        alts: ['1,111…', '1,999…', '1,2', '1,222…'],
        correta: 3,
        res: '11 ÷ 9 = 1 com resto 2 ⇒ 1,222…'
      }
    ],

    fechamento: [
      {
        id: 'm06-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 30,
        q: 'O <strong>módulo</strong> (ou valor absoluto) <strong>|x|</strong> de um número racional representa:',
        alts: [
          'Seu inverso multiplicativo.',
          'O sinal contrário do número.',
          'A distância geométrica do ponto x até o zero na reta.',
          'O dobro do valor de x.'
        ],
        correta: 2,
        res: 'Como mede distância até a origem 0, o módulo |x| é sempre maior ou igual a zero.'
      },
      {
        id: 'm06-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 30,
        q: 'Qual é o valor de <strong>|−2,5|</strong>?',
        alts: ['2,5', '−2,5', '0', '5'],
        correta: 0,
        res: 'A distância de −2,5 até o zero é 2,5 unidades.'
      },
      {
        id: 'm06-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 30,
        q: 'Dois números racionais são <strong>opostos (ou simétricos)</strong> quando sua soma é sempre igual a:',
        alts: ['1', '−1', '2', '0'],
        correta: 3,
        res: 'Por definição, x + (−x) = 0, pois estão à mesma distância do zero em lados opostos.'
      },
      {
        id: 'm06-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 30,
        q: 'Na reta numérica horizontal, qual comparação entre os racionais <strong>−0,4</strong> e <strong>−1,8</strong> é verdadeira?',
        alts: [
          '−0,4 > −1,8',
          '−0,4 < −1,8',
          '−0,4 = −1,8',
          'Não podem ser comparados.'
        ],
        correta: 0,
        res: 'Quanto mais à direita na reta, maior o número: −0,4 está à direita de −1,8.'
      },
      {
        id: 'm06-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 30,
        q: 'Observe a reta numérica. Qual número corresponde ao ponto <strong>A</strong>?',
        svg: mkReta('Reta numérica dividida em quartos com pontos A = −7/4 e B = +7/4', -2, 2, 4, [
          { v: -1.75, lbl: 'A', cor: '#7c3aed' },
          { v: 1.75, lbl: 'B', cor: '#059669' }
        ], [
          { de: -1.75, ate: 0, txt: '|−1,75| = 1,75', cor: '#7c3aed', dash: true, h: 46 },
          { de: 0, ate: 1.75, txt: '|+1,75| = 1,75', cor: '#059669', dash: true, h: 46 }
        ]),
        alts: ['−1,25', '−' + F('7', '4'), '−' + F('9', '4'), '+1,75'],
        correta: 1,
        res: 'Cada subdivisão vale 1/4 = 0,25. O ponto A está 1 tracinho à direita de −2: −1,75 = −7/4.'
      },
      {
        id: 'm06-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 30,
        q: 'Entre quais dois números inteiros consecutivos está localizado o ponto <strong>−' + F('7', '4') + '</strong>?',
        alts: ['Entre −1 e 0', 'Entre 1 e 2', 'Entre −2 e −1', 'Entre −3 e −2'],
        correta: 2,
        res: '−7/4 = −1,75, e −2 < −1,75 < −1.'
      },
      {
        id: 'm06-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 60,
        q: 'Na figura anterior, qual é a <strong>distância</strong> entre o número <strong>−1,75</strong> e o seu simétrico <strong>+1,75</strong>?',
        alts: ['0', '1,75', '2,5', '3,5'],
        correta: 3,
        res: '|1,75 − (−1,75)| = 1,75 + 1,75 = 3,5 unidades.'
      },
      {
        id: 'm06-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 60,
        q: 'Qual é o oposto (simétrico) de <strong>−' + F('9', '4') + '</strong> na forma decimal?',
        alts: ['+2,25', '−2,25', '+4,9', '+2,5'],
        correta: 0,
        res: '9 ÷ 4 = 2,25; invertendo o sinal de −2,25 obtemos seu simétrico +2,25.'
      },
      {
        id: 'm06-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 60,
        q: 'A distância entre dois pontos <strong>A</strong> e <strong>B</strong> quaisquer na reta numérica é calculada pela expressão:',
        alts: ['A + B', '|B − A|', 'A · B', '−(A + B)'],
        correta: 1,
        res: 'O módulo da diferença |B − A| garante sempre uma distância não negativa.'
      },
      {
        id: 'm06-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 60,
        q: 'Qual afirmação sobre <strong>|x| = 2,5</strong> é verdadeira?',
        alts: [
          'A única solução é x = 2,5.',
          'Não existe solução em ℚ.',
          'As soluções são x = +2,5 ou x = −2,5.',
          'A única solução é x = −2,5.'
        ],
        correta: 2,
        res: 'Tanto +2,5 quanto −2,5 estão a 2,5 unidades da origem zero.'
      },
      {
        id: 'm06-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 90,
        q: 'Qual é a distância na reta numérica entre os pontos <strong>A = −2,5</strong> e <strong>B = +1,25</strong>?',
        alts: ['1,25', '2,50', '3,25', '3,75'],
        correta: 3,
        res: '|B − A| = |1,25 − (−2,5)| = |1,25 + 2,5| = 3,75 unidades.'
      },
      {
        id: 'm06-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 6', tempo: 90,
        q: 'Se <strong>x</strong> é um número racional negativo tal que <strong>|x| = 1,6</strong>, qual é a ordem crescente correta?',
        alts: [
          '−x < 0 < x < 1',
          'x < −1 < 0 < −x',
          '−1 < x < 0 < −x',
          'x < 0 < −x < 1'
        ],
        correta: 1,
        res: 'Temos x = −1,6 e −x = +1,6; portanto −1,6 < −1 < 0 < +1,6.'
      }
    ]
  };

  // =========================================================================
  // 4) 8ef-l01-mod-07 — Sequências numéricas ou de figuras
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-07'] = {
    titulo: 'Sequências numéricas ou de figuras',
    referencia: 'Livro 1 • Grupo 1 • Módulo 7',
    moduloAnterior: 'Representação geométrica dos números racionais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 6',
      titulo: 'O Essencial: Reta Racional, Módulo e Opostos',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 6: Representação geométrica dos números racionais',
        'Reta Racional', 'Localização, |x| e simetria',
        ['1. MÓDULO |x|', 'Distância até o zero', 'Sempre ≥ 0 (|−2,5| = 2,5)'],
        ['2. OPOSTOS / SIMÉTRICOS', 'Mesmo módulo, sinais ≠', 'x + (−x) = 0'],
        ['3. DISTÂNCIA ENTRE A E B', 'Use módulo da diferença', 'd(A, B) = |B − A|'],
        ['4. ORDENAÇÃO EM ℚ', 'Mais à direita = maior', 'Ex.: −0,4 > −1,8']
      ),
      pontos: [
        'O <strong>módulo |x|</strong> mede a distância de x até o zero na reta (ex.: |−7/4| = 1,75).',
        'Dois números são <strong>opostos (simétricos)</strong> quando somam zero: x + (−x) = 0.',
        'A distância entre dois pontos A e B é <strong>|B − A|</strong>, e na reta <strong>quanto mais à direita, maior</strong> o número.'
      ]
    },

    abertura: [
      {
        id: 'm07-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 30,
        q: 'Qual é o módulo de <strong>−' + F('7', '4') + '</strong>?',
        alts: ['−1,75', '1,75', '0', '3,5'],
        correta: 1,
        res: '−7/4 = −1,75; seu módulo é sempre não negativo: 1,75.'
      },
      {
        id: 'm07-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 30,
        q: 'Qual número é o <strong>oposto</strong> de <strong>+2,5</strong>?',
        alts: ['−2,5', '+0,25', '0', '+5'],
        correta: 0,
        res: 'O oposto mantém o módulo e inverte o sinal: −2,5.'
      },
      {
        id: 'm07-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 30,
        q: 'Entre <strong>−2,5</strong> e <strong>−1,2</strong>, qual número está mais à direita na reta numérica (é maior)?',
        alts: ['−2,5', 'Ambos são iguais', '−1,2', 'Nenhum está à direita'],
        correta: 2,
        res: '−1,2 está mais próximo do zero (mais à direita), portanto −1,2 > −2,5.'
      },
      {
        id: 'm07-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 30,
        q: 'Qual é o valor de <strong>|0| + |−3|</strong>?',
        alts: ['−3', '0', '6', '3'],
        correta: 3,
        res: '|0| = 0 e |−3| = 3; somando: 0 + 3 = 3.'
      },
      {
        id: 'm07-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 30,
        q: 'Entre quais inteiros consecutivos fica o número racional <strong>+2,25</strong>?',
        alts: ['Entre 0 e 1', 'Entre 2 e 3', 'Entre 1 e 2', 'Entre −3 e −2'],
        correta: 1,
        res: '2 < 2,25 < 3, logo +2,25 está entre 2 e 3.'
      },
      {
        id: 'm07-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 60,
        q: 'Qual é a distância entre <strong>−3,5</strong> e <strong>+0,5</strong> na reta numérica?',
        alts: ['3', '2,5', '4', '4,5'],
        correta: 2,
        res: '|0,5 − (−3,5)| = |0,5 + 3,5| = 4 unidades.'
      },
      {
        id: 'm07-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 60,
        q: 'Observe os pontos na reta abaixo. Qual é o ponto <strong>simétrico</strong> de <strong>P</strong>?',
        svg: mkReta('Reta com ponto P em −1,5 e ponto Q em +1,5', -2, 2, 2, [
          { v: -1.5, lbl: 'P', cor: '#1d4ed8' },
          { v: 1.5, lbl: 'Q', cor: '#059669' }
        ]),
        alts: ['Q (+1,5)', '0 (origem)', '+0,5', '−0,5'],
        correta: 0,
        res: 'P = −1,5 e Q = +1,5 estão à mesma distância do zero em lados opostos.'
      },
      {
        id: 'm07-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 6', tempo: 60,
        q: 'Qual alternativa apresenta os números em <strong>ordem crescente</strong>?',
        alts: [
          '−0,4 < −1,8 < 0 < 0,5',
          '0 < −1,8 < −0,4 < 0,5',
          '0,5 < 0 < −0,4 < −1,8',
          '−1,8 < −0,4 < 0 < 0,5'
        ],
        correta: 3,
        res: 'Da esquerda para a direita: −1,8 < −0,4 < 0 < 0,5.'
      }
    ],

    fechamento: [
      {
        id: 'm07-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 30,
        q: 'Uma sequência é chamada de <strong>recursiva</strong> quando:',
        alts: [
          'Cada termo depende apenas da sua posição n.',
          'Cada termo depende do(s) termo(s) anterior(es).',
          'Todos os seus termos são iguais.',
          'Não possui regra de formação.'
        ],
        correta: 1,
        res: 'Na lei recursiva, precisamos conhecer termo(s) anterior(es) para gerar o próximo, como aₙ = aₙ₋₁ + 3.'
      },
      {
        id: 'm07-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 30,
        q: 'A fórmula <strong>a<sub>n</sub> = 3n + 1</strong> é um exemplo de lei:',
        alts: ['Não recursiva (termo geral)', 'Recursiva', 'Aleatória', 'Constante'],
        correta: 0,
        res: 'Ela calcula qualquer termo diretamente substituindo a posição n, sem depender dos anteriores.'
      },
      {
        id: 'm07-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 30,
        q: 'Observe a sequência de quadrados feitos com palitos. De uma figura para a próxima, quantos palitos são acrescentados?',
        svg: SVG_PALITOS,
        alts: ['+1 palito', '+2 palitos', '+4 palitos', '+3 palitos'],
        correta: 3,
        res: 'Temos 4, 7, 10,… — a variação constante é sempre +3 palitos por quadrado.'
      },
      {
        id: 'm07-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 30,
        q: 'Na sequência <strong>(4, 7, 10, 13, …)</strong>, qual é o próximo termo (5º termo)?',
        alts: ['15', '14', '16', '17'],
        correta: 2,
        res: 'Somando 3 ao 4º termo (13): 13 + 3 = 16.'
      },
      {
        id: 'm07-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 30,
        q: 'A sequência de <strong>Fibonacci</strong> (1, 1, 2, 3, 5, 8, …) segue a regra recursiva:',
        alts: [
          'aₙ = aₙ₋₁ + aₙ₋₂',
          'aₙ = 2 · aₙ₋₁',
          'aₙ = n²',
          'aₙ = 3n + 1'
        ],
        correta: 0,
        res: 'Em Fibonacci, cada termo a partir do 3º é a soma dos dois termos imediatamente anteriores.'
      },
      {
        id: 'm07-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 30,
        q: 'Observe os quadrados formados por pontos. Qual é o termo geral <strong>a<sub>n</sub></strong> da sequência <strong>(1, 4, 9, 16, …)</strong>?',
        svg: SVG_PONTOS_QUAD,
        alts: ['2n', 'n²', 'n + 3', '2n − 1'],
        correta: 1,
        res: 'Cada figura é um quadrado de lado n, contendo n · n = n² pontos.'
      },
      {
        id: 'm07-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 60,
        q: 'Quantos palitos são necessários para montar a <strong>20ª figura</strong> na sequência de quadrados (<strong>a<sub>n</sub> = 3n + 1</strong>)?',
        alts: ['60 palitos', '63 palitos', '61 palitos', '58 palitos'],
        correta: 2,
        res: 'Substituindo n = 20: a₂₀ = 3 · 20 + 1 = 61 palitos.'
      },
      {
        id: 'm07-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 60,
        q: 'Usando o termo geral <strong>a<sub>n</sub> = 3n + 1</strong>, qual é o <strong>50º termo</strong> da sequência?',
        alts: ['150', '153', '149', '151'],
        correta: 3,
        res: 'a₅₀ = 3 · 50 + 1 = 150 + 1 = 151.'
      },
      {
        id: 'm07-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 60,
        q: 'Qual é o termo geral dos <strong>números ímpares positivos</strong> (1, 3, 5, 7, …)?',
        alts: ['2n − 1', '2n + 1', '3n − 2', 'n + 2'],
        correta: 0,
        res: 'Testando: n=1 → 1; n=2 → 3; n=3 → 5; n=4 → 7. A lei é aₙ = 2n − 1.'
      },
      {
        id: 'm07-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 60,
        q: 'Qual é a grande vantagem de ter a <strong>lei não recursiva</strong> (termo geral) em vez da recursiva?',
        alts: [
          'Ela só funciona para n ≤ 5.',
          'Permite calcular diretamente qualquer termo (como a₅₀) sem listar todos os anteriores.',
          'Evita o uso de números naturais.',
          'Dispensa verificar o padrão.'
        ],
        correta: 1,
        res: 'Basta substituir o índice n desejado diretamente na fórmula para obter aₙ.'
      },
      {
        id: 'm07-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 90,
        q: 'Na sequência de quadrados de palitos (<strong>a<sub>n</sub> = 3n + 1</strong>), qual figura usa exatamente <strong>97 palitos</strong>?',
        alts: ['30ª figura', '31ª figura', '32ª figura', '33ª figura'],
        correta: 2,
        res: 'Resolvendo 3n + 1 = 97 ⇒ 3n = 96 ⇒ n = 32 (32ª figura).'
      },
      {
        id: 'm07-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 7', tempo: 90,
        q: 'Na sequência de Fibonacci <strong>(1, 1, 2, 3, 5, 8, …)</strong>, qual é o <strong>9º termo</strong>?',
        alts: ['21', '29', '55', '34'],
        correta: 3,
        res: 'Continuando: 7º = 13, 8º = 21, 9º = 13 + 21 = 34.'
      }
    ]
  };

  // =========================================================================
  // 5) 8ef-l01-mod-08-09 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-08-09'] = {
    titulo: 'π e o perímetro da circunferência',
    referencia: 'Livro 1 • Grupo 1 • Módulos 8 e 9',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm08-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 30,
        q: 'Qual número irracional resulta da razão constante <strong>' + F('C', 'd') + '</strong> entre o comprimento e o diâmetro de qualquer circunferência?',
        svg: SVG_CIRC_PI,
        alts: ['π (pi)', '√2', '1,5', '2,5'],
        correta: 0,
        res: 'Em qualquer circunferência, C ÷ d = π ≈ 3,14159265…, constante universal irracional.'
      },
      {
        id: 'm08-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 30,
        q: 'Por que o número <strong>π</strong> pertence ao conjunto dos <strong>números irracionais (𝕀)</strong>?',
        alts: [
          'Porque é menor que 3.',
          'Porque é uma fração exata de denominador 7.',
          'Porque é sempre inteiro.',
          'Porque tem infinitas casas decimais sem repetição periódica.'
        ],
        correta: 3,
        res: 'Por não possuir período nem fim, π não pode ser escrito como razão entre dois inteiros.'
      },
      {
        id: 'm08-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 30,
        q: 'Qual fórmula expressa o <strong>perímetro (comprimento)</strong> da circunferência em função do <strong>raio r</strong>?',
        alts: ['C = π · r', 'C = r² · π', 'C = 2 · π · r', 'C = 2 · r'],
        correta: 2,
        res: 'Como o diâmetro é o dobro do raio (d = 2r), temos C = π·d = 2·π·r.'
      },
      {
        id: 'm08-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 30,
        q: 'Observe a roda desenrolada abaixo. Uma volta completa equivale aproximadamente a quantos <strong>diâmetros</strong>?',
        svg: SVG_RODA_DESENROLADA,
        alts: ['2 diâmetros', '3,14 diâmetros', '4 diâmetros', '6,28 diâmetros'],
        correta: 1,
        res: 'Como C = π · d e π ≈ 3,14, o contorno corresponde a pouco mais de 3 diâmetros.'
      },
      {
        id: 'm08-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 30,
        q: 'Uma circunferência tem <strong>raio r = 10 cm</strong>. Usando <strong>π ≈ 3,14</strong>, qual é o seu comprimento?',
        alts: ['62,8 cm', '31,4 cm', '20 cm', '314 cm'],
        correta: 0,
        res: 'C = 2 · π · r = 2 · 3,14 · 10 = 62,8 cm.'
      },
      {
        id: 'm08-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 30,
        q: 'Se o <strong>diâmetro</strong> de uma moeda é <strong>2 cm</strong>, seu comprimento exato em função de π é:',
        alts: ['π cm', '4π cm', '2π cm', '6π cm'],
        correta: 2,
        res: 'C = π · d = π · 2 = 2π cm.'
      },
      {
        id: 'm08-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 60,
        q: 'A roda de uma bicicleta tem <strong>raio r = 35 cm</strong>. Usando <strong>π ≈ 3,14</strong>, quanto ela percorre em <strong>1 volta completa</strong>?',
        alts: ['109,9 cm', '219,8 cm', '70 cm', '439,6 cm'],
        correta: 1,
        res: 'C = 2 · 3,14 · 35 = 70 · 3,14 = 219,8 cm.'
      },
      {
        id: 'm08-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 60,
        q: 'Se <strong>dobrarmos</strong> o raio de uma circunferência, o que acontece com o seu comprimento <strong>C</strong>?',
        alts: [
          'Permanece o mesmo.',
          'Fica dividido por 2.',
          'Quadruplica (×4).',
          'Dobra (×2).'
        ],
        correta: 3,
        res: 'O comprimento é diretamente proporcional ao raio (C = 2πr): dobrando r, dobramos C.'
      },
      {
        id: 'm08-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 60,
        q: 'Entre uma moeda e uma pista circular gigante, a razão <strong>C ÷ d</strong> é:',
        alts: [
          'A mesma constante π para ambas.',
          'Maior na pista gigante.',
          'Maior na moeda.',
          'Sempre igual a 2.'
        ],
        correta: 0,
        res: 'A razão C/d = π é invariante e independe do tamanho da circunferência.'
      },
      {
        id: 'm08-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 60,
        q: 'Uma pista circular tem comprimento de <strong>314 m</strong>. Considerando <strong>π ≈ 3,14</strong>, qual é o seu <strong>diâmetro</strong>?',
        alts: ['50 m', '100 m', '200 m', '157 m'],
        correta: 1,
        res: 'C = π · d ⇒ 314 = 3,14 · d ⇒ d = 314 ÷ 3,14 = 100 m.'
      },
      {
        id: 'm08-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 90,
        q: 'Com a roda de bicicleta de <strong>raio 35 cm</strong> (π ≈ 3,14), quantos <strong>metros</strong> ela percorre ao completar <strong>10 voltas</strong>?',
        alts: ['2,198 m', '219,8 m', '21,98 m', '2198 m'],
        correta: 2,
        res: '10 voltas = 10 × 219,8 cm = 2 198 cm; dividindo por 100: 21,98 metros.'
      },
      {
        id: 'm08-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 8–9', tempo: 90,
        q: 'O perímetro de uma circunferência mede <strong>18π cm</strong>. Qual é a medida do seu <strong>raio r</strong>?',
        alts: ['18 cm', '36 cm', '6 cm', '9 cm'],
        correta: 3,
        res: '2πr = 18π ⇒ 2r = 18 ⇒ r = 9 cm.'
      }
    ]
  };

  // =========================================================================
  // 6) 8ef-l01-mod-10 — Raiz quadrada (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-10'] = {
    titulo: 'Raiz quadrada',
    referencia: 'Livro 1 • Grupo 1 • Módulo 10',
    moduloAnterior: 'π e o perímetro da circunferência',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 8 e 9',
      titulo: 'O Essencial: π e o Perímetro da Circunferência',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 8 e 9: π e perímetro da circunferência',
        'Circunferência e π', 'C / d = π ≈ 3,14',
        ['1. CONSTANTE π', 'Razão invariante C/d', 'π ∈ 𝕀 (irracional)'],
        ['2. DIÂMETRO E RAIO', 'Corda máxima pelo centro', 'd = 2 · r'],
        ['3. FÓRMULA DO PERÍMETRO', 'Comprimento de 1 volta', 'C = π · d = 2 · π · r'],
        ['4. CONVERSÕES', 'Atenção às unidades', '1 m = 100 cm (÷ 100)']
      ),
      pontos: [
        'A razão entre o comprimento e o diâmetro de qualquer circunferência é sempre <strong>π ≈ 3,14159…</strong> (irracional).',
        'Como <strong>d = 2r</strong>, calculamos o perímetro por <strong>C = π · d = 2 · π · r</strong>.',
        'Em problemas com voltas de rodas, multiplique <strong>1 volta</strong> pelo nº de voltas e converta <strong>cm → m</strong> dividindo por 100.'
      ]
    },

    abertura: [
      {
        id: 'm10-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 30,
        q: 'Qual é a aproximação mais usada de <strong>π</strong> com duas casas decimais?',
        alts: ['3,12', '3,14', '3,41', '2,14'],
        correta: 1,
        res: 'Como π = 3,14159…, arredondamos para 3,14.'
      },
      {
        id: 'm10-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 30,
        q: 'Em uma circunferência, o <strong>diâmetro d</strong> equivale a:',
        alts: ['Metade do raio', 'Um terço do raio', 'Dobro do raio (2r)', 'Quadrado do raio'],
        correta: 2,
        res: 'O diâmetro atravessa o centro de borda a borda: d = 2r.'
      },
      {
        id: 'm10-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 30,
        q: 'Qual é o perímetro de uma circunferência de <strong>raio 5 cm</strong> (use π ≈ 3,14)?',
        alts: ['31,4 cm', '15,7 cm', '10 cm', '62,8 cm'],
        correta: 0,
        res: 'C = 2 · 3,14 · 5 = 31,4 cm.'
      },
      {
        id: 'm10-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 30,
        q: 'Qual conjunto numérico contém o número <strong>π</strong>?',
        alts: ['Naturais (ℕ)', 'Inteiros (ℤ)', 'Racionais (ℚ)', 'Irracionais (𝕀)'],
        correta: 3,
        res: 'π tem representação decimal infinita e não periódica, logo π ∈ 𝕀.'
      },
      {
        id: 'm10-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 30,
        q: 'Para converter <strong>2 198 cm</strong> em metros, devemos:',
        alts: ['Multiplicar por 100', 'Dividir por 100', 'Dividir por 10', 'Multiplicar por 10'],
        correta: 1,
        res: '1 m = 100 cm, portanto 2 198 ÷ 100 = 21,98 m.'
      },
      {
        id: 'm10-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 60,
        q: 'Um aro tem <strong>diâmetro de 20 cm</strong>. Mantendo π, seu comprimento é:',
        alts: ['20π cm', '10π cm', '40π cm', '100π cm'],
        correta: 0,
        res: 'C = π · d = 20π cm.'
      },
      {
        id: 'm10-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 60,
        q: 'Se uma roda percorre <strong>12 metros</strong> em 1 volta, em <strong>5 voltas</strong> ela percorre:',
        alts: ['17 m', '30 m', '60 m', '24 m'],
        correta: 2,
        res: 'Distância total = 5 × 12 m = 60 m.'
      },
      {
        id: 'm10-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 8–9', tempo: 60,
        q: 'Qual é o <strong>raio</strong> de uma circunferência cujo comprimento é <strong>12π cm</strong>?',
        alts: ['12 cm', '24 cm', '3 cm', '6 cm'],
        correta: 3,
        res: '2πr = 12π ⇒ r = 6 cm.'
      }
    ],

    fechamento: [
      {
        id: 'm10-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 30,
        q: 'Para um número real não negativo <strong>a</strong>, dizer que <strong>√a = b</strong> (com b ≥ 0) significa que:',
        alts: ['b² = a', '2b = a', 'b = a²', 'a + b = 0'],
        correta: 0,
        res: 'Por definição, a raiz quadrada de a é o número não negativo b cujo quadrado é igual a a.'
      },
      {
        id: 'm10-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 30,
        q: 'Um número natural é um <strong>quadrado perfeito</strong> quando, na sua fatoração em números primos, todos os expoentes são:',
        alts: ['Ímpares', 'Primos', 'Negativos', 'Pares'],
        correta: 3,
        res: 'Expoentes pares permitem dividir cada um exatamente por 2 ao extrair a raiz quadrada.'
      },
      {
        id: 'm10-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 30,
        q: 'Qual é o valor exato de <strong>√144</strong>?',
        alts: ['11', '14', '12', '13'],
        correta: 2,
        res: 'Como 12² = 144, temos √144 = 12.'
      },
      {
        id: 'm10-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 30,
        q: 'Qual é o valor de <strong>√(2⁴ · 3²)</strong>?',
        alts: ['6', '12', '24', '36'],
        correta: 1,
        res: 'Dividimos os expoentes por 2: 2² · 3¹ = 4 · 3 = 12.'
      },
      {
        id: 'm10-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 30,
        q: 'Se na decomposição em fatores primos algum primo aparece com <strong>expoente ímpar</strong>, a raiz quadrada:',
        alts: [
          'Não é exata (é irracional).',
          'É sempre igual a zero.',
          'É um número natural.',
          'É sempre negativa.'
        ],
        correta: 0,
        res: 'Expoente ímpar impede a divisão inteira por 2, portanto √N ∈ 𝕀 (irracional).'
      },
      {
        id: 'm10-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 30,
        q: 'Qual dos números abaixo é um <strong>quadrado perfeito</strong>?',
        alts: ['72', '180', '196', '50'],
        correta: 2,
        res: '196 = 14² (2² · 7²), todos os expoentes são pares.'
      },
      {
        id: 'm10-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 60,
        q: 'Observando a fatoração ao lado, qual é o valor exato de <strong>√576</strong>?',
        svg: SVG_FATOR_576,
        alts: ['18', '24', '36', '16'],
        correta: 1,
        res: '576 = 2⁶ · 3² ⇒ √576 = 2³ · 3 = 8 · 3 = 24.'
      },
      {
        id: 'm10-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 60,
        q: 'Decompondo em fatores primos, calcule <strong>√225</strong>:',
        alts: ['13', '14', '25', '15'],
        correta: 3,
        res: '225 = 3² · 5² ⇒ √225 = 3 · 5 = 15.'
      },
      {
        id: 'm10-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 60,
        q: 'Qual dos números abaixo tem <strong>raiz quadrada irracional</strong> (não exata)?',
        alts: ['72', '144', '324', '441'],
        correta: 0,
        res: '72 = 2³ · 3² possui expoente ímpar no fator 2, logo √72 não é exata.'
      },
      {
        id: 'm10-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 60,
        q: 'Um terreno quadrado tem área de <strong>324 m²</strong>. Qual é a medida do seu <strong>lado</strong>?',
        alts: ['16 m', '18 m', '19 m', '22 m'],
        correta: 1,
        res: '324 = 2² · 3⁴ ⇒ lado = √324 = 2 · 3² = 18 m.'
      },
      {
        id: 'm10-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 90,
        q: 'Sabendo que <strong>441 = 3² · 7²</strong>, qual é o valor da soma <strong>√441 + √196</strong>?',
        alts: ['31', '33', '35', '37'],
        correta: 2,
        res: '√441 = 3 · 7 = 21 e √196 = 14; somando: 21 + 14 = 35.'
      },
      {
        id: 'm10-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 10', tempo: 90,
        q: 'Por qual <strong>menor número natural positivo</strong> devemos multiplicar <strong>180 = 2² · 3² · 5</strong> para obter um quadrado perfeito?',
        alts: ['2', '3', '10', '5'],
        correta: 3,
        res: 'O único expoente ímpar é 5¹; multiplicando por 5 obtemos 2² · 3² · 5² = 900 = 30².'
      }
    ]
  };

  // =========================================================================
  // 7) 8ef-l01-mod-11-12 — Extraindo raízes (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-11-12'] = {
    titulo: 'Extraindo raízes',
    referencia: 'Livro 1 • Grupo 1 • Módulos 11 e 12',
    moduloAnterior: 'Raiz quadrada',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 10',
      titulo: 'O Essencial: Raiz Quadrada Exata',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 10: Raiz quadrada',
        'Raiz Quadrada', '√a = b ⇔ b² = a (b ≥ 0)',
        ['1. QUADRADO PERFEITO', 'Expoentes primos pares', 'Ex.: 144, 196, 225, 324'],
        ['2. FATORAÇÃO PRIMA', 'Decomponha o radicando', '576 = 2⁶ · 3²'],
        ['3. DIVIDIR EXPOENTES', 'Divida cada expoente ÷ 2', '√576 = 2³ · 3 = 24'],
        ['4. NÃO EXATA (𝕀)', 'Algum expoente ímpar', 'Ex.: 72 = 2³·3² → √72 ∈ 𝕀']
      ),
      pontos: [
        '<strong>√a = b</strong> (com b ≥ 0) significa exatamente que <strong>b² = a</strong>.',
        'Para números grandes, fatore em primos e <strong>divida todos os expoentes por 2</strong>.',
        'Se algum fator primo tiver <strong>expoente ímpar</strong>, a raiz quadrada não é exata (irracional).'
      ]
    },

    abertura: [
      {
        id: 'm11-a01', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 30,
        q: 'Qual é o valor de <strong>√16</strong>?',
        alts: ['8', '4', '2', '32'],
        correta: 1,
        res: '4² = 16, portanto √16 = 4.'
      },
      {
        id: 'm11-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 30,
        q: 'Qual é o valor de <strong>√25</strong>?',
        alts: ['12,5', '4', '5', '6'],
        correta: 2,
        res: '5² = 25, logo √25 = 5.'
      },
      {
        id: 'm11-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 30,
        q: 'O número <strong>20</strong> é um quadrado perfeito?',
        alts: [
          'Não, pois nenhum inteiro elevado ao quadrado dá 20.',
          'Sim, pois 10 + 10 = 20.',
          'Sim, pois é número par.',
          'Sim, pois 4 · 5 = 20.'
        ],
        correta: 0,
        res: '4² = 16 e 5² = 25; logo não existe inteiro com quadrado igual a 20.'
      },
      {
        id: 'm11-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 30,
        q: 'Na fatoração <strong>36 = 2² · 3²</strong>, por que 36 é quadrado perfeito?',
        alts: [
          'Porque tem base 2.',
          'Porque é menor que 50.',
          'Porque soma 9.',
          'Porque todos os expoentes são pares.'
        ],
        correta: 3,
        res: 'Expoentes pares permitem extrair a raiz exata: √36 = 2¹ · 3¹ = 6.'
      },
      {
        id: 'm11-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 30,
        q: 'Por que dizemos que <strong>√49 = 7</strong> é uma raiz quadrada <strong>exata</strong>?',
        alts: ['Porque 49 é ímpar.', 'Porque 7 é um inteiro positivo com 7² = 49.', 'Porque 49 é divisível por 2.', 'Porque 7 + 7 = 49.'],
        correta: 1,
        res: 'Uma raiz quadrada é exata quando existe um número natural b tal que b² = a; aqui 7² = 49.'
      },
      {
        id: 'm11-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 60,
        q: 'Sabendo que <strong>30 = 2 · 3 · 5</strong>, a raiz quadrada <strong>√30</strong> pertence a qual conjunto?',
        alts: ['Irracionais (𝕀)', 'Naturais (ℕ)', 'Inteiros negativos', 'Frações exatas'],
        correta: 0,
        res: 'Todos os expoentes são ímpares (1), então √30 é um número irracional.'
      },
      {
        id: 'm11-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 60,
        q: 'Qual é o quadrado perfeito imediatamente <strong>menor</strong> que <strong>30</strong>?',
        alts: ['24', '29', '25', '16'],
        correta: 2,
        res: '5² = 25 < 30 < 36 = 6².'
      },
      {
        id: 'm11-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 10', tempo: 60,
        q: 'Qual é o valor de <strong>√(2⁶ · 3²)</strong>?',
        alts: ['12', '18', '36', '24'],
        correta: 3,
        res: 'Dividindo os expoentes por 2: 2³ · 3¹ = 8 · 3 = 24.'
      }
    ],

    fechamento: [
      {
        id: 'm11-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 30,
        q: 'Para estimar uma raiz quadrada não exata <strong>√N</strong>, o 1º passo consiste em:',
        alts: [
          'Enquadrar N entre dois quadrados perfeitos consecutivos.',
          'Dividir N por 2.',
          'Multiplicar N por 10.',
          'Arredondar N para zero.'
        ],
        correta: 0,
        res: 'Os quadrados perfeitos vizinhos determinam imediatamente entre quais inteiros está √N.'
      },
      {
        id: 'm11-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 30,
        q: 'Como <strong>25 < 30 < 36</strong>, entre quais números inteiros consecutivos está <strong>√30</strong>?',
        alts: ['Entre 4 e 5', 'Entre 6 e 7', 'Entre 3 e 4', 'Entre 5 e 6'],
        correta: 3,
        res: 'Tirando a raiz quadrada: √25 < √30 < √36 ⇒ 5 < √30 < 6.'
      },
      {
        id: 'm11-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 30,
        q: 'Qual é a <strong>parte inteira</strong> do número irracional <strong>√20</strong>?',
        alts: ['3', '5', '4', '2'],
        correta: 2,
        res: 'Como 16 < 20 < 25, temos 4 < √20 < 5; logo a parte inteira é 4.'
      },
      {
        id: 'm11-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 30,
        q: 'Observe a reta ampliada abaixo. A posição aproximada de <strong>√20</strong> fica mais próxima de:',
        svg: mkReta('Reta ampliada entre 4 e 5 mostrando 4,4 e 4,5 para raiz de 20', 4, 5, 10, [
          { v: 4.4, lbl: '4,4²=19,36', cor: '#2563eb', below: false },
          { v: 4.5, lbl: '4,5²=20,25', cor: '#059669', below: true }
        ], null, true),
        alts: ['4,1', '4,5', '4,9', '4,2'],
        correta: 1,
        res: '20,25 dista apenas 0,25 de 20, enquanto 19,36 dista 0,64; logo √20 ≈ 4,5.'
      },
      {
        id: 'm11-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 30,
        q: 'Entre quais dois inteiros consecutivos encontra-se <strong>√10</strong>?',
        alts: ['Entre 3 e 4', 'Entre 2 e 3', 'Entre 4 e 5', 'Entre 5 e 6'],
        correta: 0,
        res: 'Como 9 < 10 < 16, temos 3 < √10 < 4.'
      },
      {
        id: 'm11-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 30,
        q: 'Qual é o valor de <strong>5,4²</strong>?',
        alts: ['27,16', '30,25', '29,16', '28,44'],
        correta: 2,
        res: '54² = 2 916 ⇒ 5,4² = 29,16.'
      },
      {
        id: 'm11-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 60,
        q: 'Sabendo que <strong>5,4² = 29,16</strong> e <strong>5,5² = 30,25</strong>, qual é a melhor aproximação em décimos de <strong>√30</strong>?',
        alts: ['5,4', '5,5', '5,2', '5,6'],
        correta: 1,
        res: '30,25 − 30 = 0,25 < 30 − 29,16 = 0,84; portanto √30 ≈ 5,5.'
      },
      {
        id: 'm11-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 60,
        q: 'O número <strong>√50</strong> está mais próximo de qual inteiro?',
        alts: ['6', '8', '5', '7'],
        correta: 3,
        res: '49 < 50 < 64: 50 está a apenas 1 unidade de 49 = 7², então √50 ≈ 7,1.'
      },
      {
        id: 'm11-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 60,
        q: 'Aproximando com 1 casa decimal, <strong>√10</strong> é mais próximo de:',
        alts: ['3,2', '3,5', '3,8', '3,9'],
        correta: 0,
        res: '3,1² = 9,61 e 3,2² = 10,24; 10,24 está mais próximo de 10 (erro 0,24 vs 0,39).'
      },
      {
        id: 'm11-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 60,
        q: 'Observe a reta numérica entre <strong>5 e 6</strong>. Se <strong>5,4² < 30 < 5,5²</strong>, onde está √30?',
        svg: mkReta('Reta entre 5 e 6 com √30 entre 5,4 e 5,5', 5, 6, 10, [
          { v: 5.477, lbl: '√30', cor: '#7c3aed' }
        ], null, true),
        alts: [
          'Entre 5,0 e 5,2',
          'Exatamente entre 5,4 e 5,5',
          'Entre 5,6 e 5,8',
          'À direita de 5,8'
        ],
        correta: 1,
        res: 'Como 29,16 < 30 < 30,25, necessariamente 5,4 < √30 < 5,5.'
      },
      {
        id: 'm11-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 90,
        q: 'Calcule a melhor aproximação com 1 casa decimal de <strong>√12</strong> (teste 3,4² e 3,5²):',
        alts: ['3,3', '3,6', '3,5', '3,2'],
        correta: 2,
        res: '3,4² = 11,56 (dista 0,44) e 3,5² = 12,25 (dista 0,25); logo √12 ≈ 3,5.'
      },
      {
        id: 'm11-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 11–12', tempo: 90,
        q: 'Um quadrado tem área de <strong>60 m²</strong>. Entre quais décimos fica a medida do seu lado <strong>√60</strong>?',
        alts: ['Entre 7,2 e 7,3', 'Entre 7,5 e 7,6', 'Entre 7,9 e 8,0', 'Entre 7,7 e 7,8'],
        correta: 3,
        res: '7,7² = 59,29 e 7,8² = 60,84; logo 7,7 < √60 < 7,8.'
      }
    ]
  };

  // =========================================================================
  // 8) 8ef-l01-mod-13-15 — Teorema de Pitágoras (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-13-15'] = {
    titulo: 'Teorema de Pitágoras',
    referencia: 'Livro 1 • Grupo 1 • Módulos 13 a 15',
    moduloAnterior: 'Extraindo raízes',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 11 e 12',
      titulo: 'O Essencial: Extraindo Raízes Não Exatas',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 11 e 12: Extraindo raízes',
        'Aproximando Raízes', 'Enquadramento decimal',
        ['1. INTEIROS VIZINHOS', 'Use quadrados perfeitos', '25 < 30 < 36 → 5 < √30 < 6'],
        ['2. TESTAR DÉCIMOS', 'Eleve tentativas ao quad.', '5,4² = 29,16 | 5,5² = 30,25'],
        ['3. ESCOLHER MELHOR', 'Compare a menor distância', '√30 ≈ 5,5 (erro 0,25)'],
        ['4. RETA REAL', 'Irracionais têm lugar fixo', 'Preenchem lacunas de ℚ']
      ),
      pontos: [
        'Primeiro, enquadre <strong>N</strong> entre dois <strong>quadrados perfeitos consecutivos</strong> para achar a parte inteira de √N.',
        'Depois, teste <strong>décimos ao quadrado</strong> (ex.: 4,4² = 19,36 e 4,5² = 20,25) até cercar N.',
        'A melhor aproximação é aquela cujo quadrado fica <strong>mais próximo</strong> de N (ex.: √20 ≈ 4,5).'
      ]
    },

    abertura: [
      {
        id: 'm13-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 30,
        q: 'Entre quais dois inteiros consecutivos está localizada <strong>√50</strong>?',
        alts: ['Entre 6 e 7', 'Entre 7 e 8', 'Entre 5 e 6', 'Entre 8 e 9'],
        correta: 1,
        res: '49 < 50 < 64 ⇒ 7 < √50 < 8.'
      },
      {
        id: 'm13-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 30,
        q: 'Qual é o valor exato de <strong>√2 500</strong>?',
        alts: ['25', '500', '50', '100'],
        correta: 2,
        res: '50² = 2 500, logo √2 500 = 50.'
      },
      {
        id: 'm13-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 30,
        q: 'O número <strong>√2</strong> é um exemplo de número:',
        alts: ['Irracional (≈ 1,41)', 'Natural', 'Inteiro negativo', 'Decimal exato'],
        correta: 0,
        res: '√2 não é quadrado perfeito; sua expansão decimal é infinita e não periódica (≈ 1,414…).'
      },
      {
        id: 'm13-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 30,
        q: 'Qual é o valor de <strong>√(9 + 16)</strong>?',
        alts: ['7', '3', '4', '5'],
        correta: 3,
        res: 'Primeiro somamos dentro da raiz: 9 + 16 = 25; depois extraímos: √25 = 5.'
      },
      {
        id: 'm13-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 30,
        q: 'Entre <strong>√9</strong> e <strong>√16</strong>, qual opção representa uma raiz <strong>irracional</strong>?',
        alts: ['√9', '√12', '√16', '√25'],
        correta: 1,
        res: '12 não é quadrado perfeito, logo √12 é irracional (entre 3 e 4).'
      },
      {
        id: 'm13-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 60,
        q: 'Sabendo que <strong>4,4² = 19,36</strong> e <strong>4,5² = 20,25</strong>, qual é a melhor aproximação de <strong>√20</strong> em décimos?',
        alts: ['4,5', '4,4', '4,1', '4,9'],
        correta: 0,
        res: '20,25 está mais próximo de 20 (diferença 0,25 vs 0,64).'
      },
      {
        id: 'm13-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 60,
        q: 'A soma <strong>√9 + √16</strong> é igual a <strong>√25</strong>?',
        alts: [
          'Sim, pois 9 + 16 = 25.',
          'Sim, pois ambas valem 5.',
          'Não, pois √9 + √16 = 3 + 4 = 7 ≠ 5.',
          'Não, pois √25 = 12,5.'
        ],
        correta: 2,
        res: 'A raiz quadrada não se distribui sobre a soma: √9 + √16 = 7, enquanto √(9+16) = 5.'
      },
      {
        id: 'm13-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 11–12', tempo: 60,
        q: 'Qual é o valor de <strong>√65</strong> enquadrado entre inteiros?',
        alts: ['6 < √65 < 7', '7 < √65 < 8', '9 < √65 < 10', '8 < √65 < 9'],
        correta: 3,
        res: '64 < 65 < 81 ⇒ 8 < √65 < 9.'
      }
    ],

    fechamento: [
      {
        id: 'm13-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 30,
        q: 'Em todo triângulo retângulo, o lado <strong>oposto ao ângulo de 90°</strong> (o maior lado) chama-se:',
        alts: ['Hipotenusa', 'Cateto', 'Altura', 'Base'],
        correta: 0,
        res: 'A hipotenusa fica sempre oposta ao ângulo reto e é o maior lado do triângulo retângulo.'
      },
      {
        id: 'm13-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 30,
        q: 'Qual equação traduz corretamente o <strong>Teorema de Pitágoras</strong> (hipotenusa <strong>a</strong>, catetos <strong>b</strong> e <strong>c</strong>)?',
        alts: ['a = b + c', 'a² = b + c', 'b² = a² + c²', 'a² = b² + c²'],
        correta: 3,
        res: 'O quadrado da hipotenusa é igual à soma dos quadrados dos catetos: a² = b² + c².'
      },
      {
        id: 'm13-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 30,
        q: 'Observe a interpretação geométrica do Teorema de Pitágoras. A área do quadrado sobre a hipotenusa vale:',
        svg: SVG_PITAGORAS,
        alts: ['7', '12', '25', '16'],
        correta: 2,
        res: 'Área = 3² + 4² = 9 + 16 = 25 = 5².'
      },
      {
        id: 'm13-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 30,
        q: 'Qual trio de medidas forma um <strong>terno pitagórico</strong> clássico?',
        alts: ['(2, 3, 4)', '(5, 12, 13)', '(4, 5, 6)', '(1, 2, 3)'],
        correta: 1,
        res: 'Conferindo: 5² + 12² = 25 + 144 = 169 = 13².'
      },
      {
        id: 'm13-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 30,
        q: 'Um triângulo retângulo tem catetos <strong>6 cm</strong> e <strong>8 cm</strong>. Qual é a medida da hipotenusa?',
        alts: ['10 cm', '14 cm', '12 cm', '9 cm'],
        correta: 0,
        res: 'É o dobro do terno (3, 4, 5): a² = 36 + 64 = 100 ⇒ a = 10 cm.'
      },
      {
        id: 'm13-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 30,
        q: 'A fórmula da <strong>diagonal d</strong> de um quadrado de lado <strong>ℓ</strong> é:',
        alts: ['d = 2ℓ', 'd = ℓ²', 'd = ℓ√2', 'd = ℓ/2'],
        correta: 2,
        res: 'Pelo teorema: d² = ℓ² + ℓ² = 2ℓ² ⇒ d = ℓ√2.'
      },
      {
        id: 'm13-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 60,
        q: 'Na praça retangular de <strong>30 m por 40 m</strong>, qual é o comprimento da diagonal <strong>d</strong>?',
        svg: SVG_PRACA_DIAG,
        alts: ['70 m', '50 m', '60 m', '45 m'],
        correta: 1,
        res: 'd² = 30² + 40² = 900 + 1 600 = 2 500 ⇒ d = √2 500 = 50 m.'
      },
      {
        id: 'm13-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 60,
        q: 'Um triângulo retângulo tem hipotenusa <strong>17 cm</strong> e um cateto <strong>8 cm</strong>. Quanto mede o outro cateto?',
        alts: ['9 cm', '12 cm', '13 cm', '15 cm'],
        correta: 3,
        res: 'Terno (8, 15, 17): c² = 17² − 8² = 289 − 64 = 225 ⇒ c = 15 cm.'
      },
      {
        id: 'm13-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 60,
        q: 'Qual é a distância entre os pontos <strong>A(1, 1)</strong> e <strong>B(4, 5)</strong> representados no plano cartesiano?',
        svg: mkPlano('Plano cartesiano com segmento AB ligando os pontos A(1,1) e B(4,5) e triângulo retângulo auxiliar', {
          minX: 0, maxX: 6, minY: 0, maxY: 6,
          segs: [
            { x1: 1, y1: 1, x2: 4, y2: 5, cor: '#dc2626', lbl: 'd = ?', dx: -16, dy: -2 },
            { x1: 1, y1: 1, x2: 4, y2: 1, cor: '#2563eb', dash: true, lbl: '3', dy: 13 },
            { x1: 4, y1: 1, x2: 4, y2: 5, cor: '#059669', dash: true, lbl: '4', dx: 10, dy: 2 }
          ],
          pts: [
            { x: 1, y: 1, lbl: 'A(1,1)', cor: '#1d4ed8', dx: -8, dy: 14, ta: 'end' },
            { x: 4, y: 5, lbl: 'B(4,5)', cor: '#1d4ed8', dx: 6, dy: -4 }
          ]
        }),
        alts: ['5 u', '7 u', '6 u', '4 u'],
        correta: 0,
        res: 'Os catetos medem 4 − 1 = 3 e 5 − 1 = 4; logo d² = 3² + 4² = 25 ⇒ d = 5 u.'
      },
      {
        id: 'm13-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 60,
        q: 'Por que <strong>qualquer triângulo</strong> não pode aplicar Pitágoras?',
        alts: [
          'Porque só funciona em quadrados.',
          'Porque o teorema vale exclusivamente para triângulos retângulos (com ângulo de 90°).',
          'Porque só funciona com lados pares.',
          'Porque exige lados irracionais.'
        ],
        correta: 1,
        res: 'O teorema de Pitágoras depende da existência de um ângulo reto (90°) entre os catetos.'
      },
      {
        id: 'm13-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 90,
        q: 'Atravessando a praça de <strong>30 m por 40 m</strong> pela diagonal em vez de contornar dois lados, quantos metros são economizados?',
        alts: ['10 m', '15 m', '20 m', '25 m'],
        correta: 2,
        res: 'Contorno = 30 + 40 = 70 m; diagonal = 50 m. Economia = 70 − 50 = 20 metros.'
      },
      {
        id: 'm13-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 13–15', tempo: 90,
        q: 'Qual é a medida exata da diagonal de um quadrado de lado <strong>5 cm</strong>?',
        alts: ['10 cm', '5 cm', '√10 cm', '5√2 cm'],
        correta: 3,
        res: 'd = ℓ√2 = 5√2 cm (pois d² = 5² + 5² = 50).'
      }
    ]
  };

  // =========================================================================
  // 9) 8ef-l01-mod-16 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-16'] = {
    titulo: 'Propriedades das operações em ℝ',
    referencia: 'Livro 1 • Grupo 1 • Módulo 16',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm16-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 30,
        q: 'O conjunto dos <strong>números reais (ℝ)</strong> é formado pela união:',
        svg: SVG_CONJ_REAIS,
        alts: ['ℝ = ℚ ∪ 𝕀', 'ℝ = ℕ ∪ ℤ', 'ℝ = ℚ ∩ 𝕀', 'ℝ = ℤ ∪ 𝕀'],
        correta: 0,
        res: 'Unindo os racionais (ℚ) aos irracionais (𝕀), preenchemos toda a reta numérica: ℝ = ℚ ∪ 𝕀.'
      },
      {
        id: 'm16-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 30,
        q: 'O que significa a afirmação <strong>ℚ ∩ 𝕀 = ∅</strong>?',
        alts: [
          'Todo racional é irracional.',
          'Não existem números irracionais.',
          'Todos os números são reais.',
          'Nenhum número é racional e irracional ao mesmo tempo.'
        ],
        correta: 3,
        res: 'ℚ e 𝕀 são conjuntos disjuntos: a interseção entre eles é vazia.'
      },
      {
        id: 'm16-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 30,
        q: 'Qual é o <strong>elemento neutro da adição</strong> em ℝ?',
        alts: ['1', '−1', '0', '10'],
        correta: 2,
        res: 'Para qualquer real a, temos a + 0 = 0 + a = a.'
      },
      {
        id: 'm16-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 30,
        q: 'Qual é o <strong>elemento neutro da multiplicação</strong> em ℝ?',
        alts: ['0', '1', '−1', '2'],
        correta: 1,
        res: 'Para qualquer real a, temos a · 1 = 1 · a = a.'
      },
      {
        id: 'm16-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 30,
        q: 'A igualdade <strong>a + b = b + a</strong> expressa a propriedade:',
        alts: ['Comutativa', 'Associativa', 'Distributiva', 'Elemento inverso'],
        correta: 0,
        res: 'Na comutativa, a ordem das parcelas (ou dos fatores) não altera o resultado.'
      },
      {
        id: 'm16-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 30,
        q: 'Qual cadeia de inclusão entre os conjuntos numéricos está <strong>correta</strong>?',
        alts: [
          'ℝ ⊂ ℚ ⊂ ℤ ⊂ ℕ',
          'ℕ ⊂ ℚ ⊂ ℤ ⊂ ℝ',
          'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ',
          'ℕ ⊂ ℤ ⊂ 𝕀 ⊂ ℝ'
        ],
        correta: 2,
        res: 'Todo natural é inteiro, todo inteiro é racional e todo racional é real: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.'
      },
      {
        id: 'm16-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 60,
        q: 'O modelo de área abaixo ilustra qual propriedade das operações em ℝ?',
        svg: SVG_DISTRIBUTIVA,
        alts: ['Associativa', 'Distributiva', 'Comutativa', 'Fechamento'],
        correta: 1,
        res: 'a · (b + c) = a · b + a · c é a propriedade distributiva da multiplicação em relação à adição.'
      },
      {
        id: 'm16-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 60,
        q: 'Aplicando a distributiva em <strong>8 · 103 = 8 · (100 + 3)</strong>, obtemos:',
        alts: ['803', '830', '812', '824'],
        correta: 3,
        res: '800 + 24 = 824.'
      },
      {
        id: 'm16-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 60,
        q: 'Qual propriedade é ilustrada pela igualdade <strong>(a + b) + c = a + (b + c)</strong>?',
        alts: ['Associativa', 'Comutativa', 'Distributiva', 'Neutro aditivo'],
        correta: 0,
        res: 'Associar (agrupar) as parcelas de modos diferentes não altera a soma.'
      },
      {
        id: 'm16-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 60,
        q: 'Use a distributiva para calcular mentalmente <strong>6 · 97 = 6 · (100 − 3)</strong>:',
        alts: ['597', '582', '572', '588'],
        correta: 1,
        res: '600 − 18 = 582.'
      },
      {
        id: 'm16-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 90,
        q: 'Classifique os números <strong>−5/2</strong>, <strong>0,333…</strong> e <strong>√2</strong>, respectivamente:',
        alts: [
          'Irracional, racional, irracional',
          'Racional, irracional, irracional',
          'Racional, racional, irracional',
          'Inteiro, racional, racional'
        ],
        correta: 2,
        res: '−5/2 e 0,333… são racionais (frações/dízima); √2 é irracional.'
      },
      {
        id: 'm16-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 16', tempo: 90,
        q: 'Aplique a distributiva para simplificar <strong>3 · (√2 + 4) − 2√2</strong>:',
        alts: ['5√2 + 12', '√2 + 4', '3√2 + 10', '√2 + 12'],
        correta: 3,
        res: '3√2 + 12 − 2√2 = (3 − 2)√2 + 12 = √2 + 12.'
      }
    ]
  };

  // =========================================================================
  // 10) 8ef-l01-mod-17 — Potenciação: expoente negativo e fracionário
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-17'] = {
    titulo: 'Potenciação: expoente negativo e fracionário',
    referencia: 'Livro 1 • Grupo 1 • Módulo 17',
    moduloAnterior: 'Propriedades das operações ℝ',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 16',
      titulo: 'O Essencial: Propriedades das Operações em ℝ',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 16: Propriedades das operações em ℝ',
        'Números Reais (ℝ)', 'ℝ = ℚ ∪ 𝕀 e ℚ ∩ 𝕀 = ∅',
        ['1. INCLUSÃO', 'Reta numérica completa', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ'],
        ['2. COMUT. / ASSOC.', 'Ordem e agrupamento', 'a+b=b+a • (a+b)+c=a+(b+c)'],
        ['3. NEUTROS', 'Não alteram o número', '0 (adição) e 1 (mult.)'],
        ['4. DISTRIBUTIVA', 'Cálculo mental rápido', '8·103 = 8·(100+3) = 824']
      ),
      pontos: [
        '<strong>ℝ = ℚ ∪ 𝕀</strong> preenche todos os pontos da reta, sem nenhum número pertencer aos dois ao mesmo tempo (<strong>ℚ ∩ 𝕀 = ∅</strong>).',
        'Valem em ℝ as propriedades <strong>comutativa</strong>, <strong>associativa</strong> e os neutros <strong>0</strong> (adição) e <strong>1</strong> (multiplicação).',
        'A <strong>distributiva</strong> facilita cálculos: <strong>6 · 97 = 6 · (100 − 3) = 600 − 18 = 582</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm17-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 30,
        q: 'Qual é o elemento neutro da <strong>multiplicação</strong> em ℝ?',
        alts: ['0', '1', '−1', '2'],
        correta: 1,
        res: 'Multiplicar qualquer número real por 1 mantém o próprio número.'
      },
      {
        id: 'm17-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 30,
        q: 'A união dos conjuntos ℚ e 𝕀 forma o conjunto:',
        alts: ['ℕ', 'ℤ', 'ℝ', '∅'],
        correta: 2,
        res: 'ℝ = ℚ ∪ 𝕀 é o conjunto dos números reais.'
      },
      {
        id: 'm17-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 30,
        q: 'Calculando <strong>8 · (100 + 3)</strong> pela distributiva, obtemos:',
        alts: ['824', '803', '812', '830'],
        correta: 0,
        res: '8 · 100 + 8 · 3 = 800 + 24 = 824.'
      },
      {
        id: 'm17-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 30,
        q: 'Qual número abaixo é <strong>racional</strong>?',
        alts: ['π', '√2', '√5', '−5/2'],
        correta: 3,
        res: '−5/2 é razão entre dois inteiros, portanto pertence a ℚ.'
      },
      {
        id: 'm17-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 30,
        q: 'Qual propriedade garante que <strong>5 · 7 = 7 · 5</strong>?',
        alts: ['Distributiva', 'Comutativa', 'Associativa', 'Neutro aditivo'],
        correta: 1,
        res: 'A ordem dos fatores não altera o produto: propriedade comutativa.'
      },
      {
        id: 'm17-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 60,
        q: 'O valor de <strong>2⁰</strong> (todo número não nulo elevado a zero) é:',
        alts: ['1', '0', '2', '−1'],
        correta: 0,
        res: 'Por convenção das propriedades de potência, a⁰ = 1 para todo a ≠ 0.'
      },
      {
        id: 'm17-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 60,
        q: 'Em ℝ, a expressão <strong>6 · (100 − 3)</strong> é equivalente a:',
        alts: ['600 − 3', '600 + 18', '600 − 18', '597'],
        correta: 2,
        res: 'Distribuindo o 6: 6 · 100 − 6 · 3 = 600 − 18 = 582.'
      },
      {
        id: 'm17-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 16', tempo: 60,
        q: 'Por que <strong>ℚ ∩ 𝕀 = ∅</strong>?',
        alts: [
          'Porque 𝕀 está contido em ℚ.',
          'Porque ℚ está contido em ℕ.',
          'Porque não existem frações.',
          'Porque racionais e irracionais não possuem elementos em comum.'
        ],
        correta: 3,
        res: 'Um número ou admite escrita a/b (racional) ou não admite (irracional).'
      }
    ],

    fechamento: [
      {
        id: 'm17-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 30,
        q: 'Um <strong>expoente inteiro negativo</strong> em uma base não nula (<strong>a⁻ⁿ</strong>):',
        alts: [
          'Inverte a base e torna o expoente positivo (1/aⁿ).',
          'Torna o resultado sempre negativo.',
          'Multiplica a base por −1.',
          'Zera o valor da potência.'
        ],
        correta: 0,
        res: 'Regra fundamental: a⁻ⁿ = 1 / aⁿ (a ≠ 0). O expoente negativo inverte a base!'
      },
      {
        id: 'm17-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 30,
        q: 'Observe a escada das potências de base 2 abaixo. Qual é o valor de <strong>2⁻²</strong>?',
        svg: mkCards('Escada das potências de base 2 decrescendo o expoente', 'A cada degrau à direita, dividimos por 2', [
          { t: '2²', v: '4', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: '2¹', v: '2', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: '2⁰', v: '1', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669' },
          { t: '2⁻¹', v: '1/2', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706' },
          { t: '2⁻²', v: '?', bg: '#f5f3ff', bd: '#c4b5fd', tc: '#5b21b6', vc: '#7c3aed' }
        ], 'Dividir 1/2 por 2 dá…'),
        alts: ['−4', '−1/4', '1/2', '1/4'],
        correta: 3,
        res: '2⁻² = 1/2² = 1/4 = 0,25 (positivo!).'
      },
      {
        id: 'm17-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 30,
        q: 'Qual é o valor de <strong>2⁻³</strong>?',
        alts: ['−8', '−1/8', F('1', '8'), F('1', '6')],
        correta: 2,
        res: '2⁻³ = 1 / 2³ = 1/8.'
      },
      {
        id: 'm17-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 30,
        q: 'Na conversão de expoente fracionário para radical <strong>a<sup>m/n</sup> = <sup>n</sup>√(a<sup>m</sup>)</strong>, o <strong>denominador n</strong> torna-se:',
        alts: [
          'O expoente do radicando.',
          'O índice da raiz.',
          'O sinal da potência.',
          'O denominador do resultado.'
        ],
        correta: 1,
        res: 'O denominador n vira o índice da raiz, e o numerador m vira o expoente de a.'
      },
      {
        id: 'm17-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 30,
        q: 'A potência <strong>9<sup>1/2</sup></strong> é equivalente a:',
        alts: ['√9 = 3', '9/2 = 4,5', '1/9', '−9'],
        correta: 0,
        res: 'Expoente 1/2 representa exatamente a raiz quadrada: 9^(1/2) = ²√9 = 3.'
      },
      {
        id: 'm17-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 30,
        q: 'Qual é o valor da potência <strong>5⁻¹</strong>?',
        alts: ['−5', '0', '0,2', '5'],
        correta: 2,
        res: '5⁻¹ = 1/5 = 0,2.'
      },
      {
        id: 'm17-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 60,
        q: 'Calcule o valor de <strong>(' + F('2', '3') + ')<sup>−2</sup></strong>:',
        alts: [F('4', '9'), F('9', '4'), '−' + F('9', '4'), '−' + F('4', '9')],
        correta: 1,
        res: 'Invertendo a base: (3/2)² = 9/4.'
      },
      {
        id: 'm17-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 60,
        q: 'Qual é a escrita na forma de radical da potência <strong>8<sup>2/3</sup></strong>?',
        alts: ['√(8³)', '2 · √8', '³√8', '³√(8²)'],
        correta: 3,
        res: 'Denominador 3 vira índice cúbico e numerador 2 vira expoente: ³√(8²).'
      },
      {
        id: 'm17-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 60,
        q: 'Qual é o valor exato de <strong>8<sup>2/3</sup></strong>?',
        alts: ['4', '2', '8', '16'],
        correta: 0,
        res: '8^(2/3) = (³√8)² = 2² = 4.'
      },
      {
        id: 'm17-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 60,
        q: 'Por que um aluno que escreveu <strong>3<sup>−2</sup> = −9</strong> cometeu um erro conceitual?',
        alts: [
          'Porque 3² é 6.',
          'Porque expoente negativo inverte a base (1/9), não troca o sinal do resultado.',
          'Porque 3 é primo.',
          'Porque o resultado deveria ser −6.'
        ],
        correta: 1,
        res: '3⁻² = 1/3² = 1/9, que é um número positivo.'
      },
      {
        id: 'm17-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 90,
        q: 'Determine o valor exato da expressão <strong>8<sup>2/3</sup> + 2<sup>−2</sup></strong>:',
        alts: ['4,5', '2,25', '4,25', '3,75'],
        correta: 2,
        res: '8^(2/3) = 4 e 2⁻² = 1/4 = 0,25; somando: 4 + 0,25 = 4,25 (ou 17/4).'
      },
      {
        id: 'm17-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 17', tempo: 90,
        q: 'Simplifique e calcule o valor de <strong>16<sup>3/4</sup> · 2<sup>−3</sup></strong>:',
        alts: ['4', '2', '0,5', '1'],
        correta: 3,
        res: '16^(3/4) = (⁴√16)³ = 2³ = 8; multiplicando por 2⁻³ = 1/8: 8 · (1/8) = 1.'
      }
    ]
  };

  // =========================================================================
  // 11) 8ef-l01-mod-18 — Notação científica (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l01-mod-18'] = {
    titulo: 'Notação científica',
    referencia: 'Livro 1 • Grupo 1 • Módulo 18',
    moduloAnterior: 'Potenciação: expoente negativo e fracionário',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 17',
      titulo: 'O Essencial: Expoente Negativo e Fracionário',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 17: Potenciação com expoente negativo e fracionário',
        'Potências em ℝ', 'Expoentes negativos e racionais',
        ['1. EXPOENTE NEGATIVO', 'Inverte a base (a ≠ 0)', 'a⁻ⁿ = 1/aⁿ • 2⁻³ = 1/8'],
        ['2. BASE FRACIONÁRIA', 'Troque num. ↔ den.', '(2/3)⁻² = (3/2)² = 9/4'],
        ['3. EXP. FRACIONÁRIO', 'Ponte potência ↔ raiz', 'a^(m/n) = ⁿ√(aᵐ)'],
        ['4. EXEMPLO-CHAVE', 'Combine os dois casos', '8^(2/3) + 2⁻² = 4,25']
      ),
      pontos: [
        'Um <strong>expoente negativo</strong> inverte a base e torna o expoente positivo: <strong>a⁻ⁿ = 1/aⁿ</strong> (nunca troca o sinal!).',
        'Um <strong>expoente fracionário</strong> vira radical: <strong>a<sup>m/n</sup> = <sup>n</sup>√(a<sup>m</sup>)</strong> (denominador = índice da raiz).',
        'Exemplo: <strong>8<sup>2/3</sup> = (³√8)² = 4</strong> e <strong>2⁻² = 1/4 = 0,25</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm18-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 30,
        q: 'Qual é o efeito de um <strong>expoente negativo</strong> sobre uma potência de base positiva?',
        alts: [
          'Torna o número negativo.',
          'Inverte a base e mantém o sinal positivo.',
          'Multiplica a base por zero.',
          'Dobra a base.'
        ],
        correta: 1,
        res: 'Por exemplo, 10⁻² = 1/10² = 0,01 (positivo e pequeno).'
      },
      {
        id: 'm18-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 30,
        q: 'Qual é o valor decimal de <strong>10⁻²</strong>?',
        alts: ['−20', '−0,01', '0,01', '0,2'],
        correta: 2,
        res: '10⁻² = 1/100 = 0,01.'
      },
      {
        id: 'm18-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 30,
        q: 'Ao multiplicar potências de mesma base (como <strong>10⁵ · 10⁴</strong>), qual propriedade aplicamos?',
        alts: ['Conservamos a base e somamos os expoentes.', 'Multiplicamos a base e os expoentes.', 'Subtraímos os expoentes.', 'Conservamos o expoente e somamos as bases.'],
        correta: 0,
        res: 'Na multiplicação de potências de mesma base: aᵐ · aⁿ = aᵐ⁺ⁿ (logo 10⁵ · 10⁴ = 10⁹).'
      },
      {
        id: 'm18-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 30,
        q: 'A divisão <strong>10⁸ ÷ 10⁵</strong> resulta em:',
        alts: ['10¹³', '10⁴⁰', '10⁴', '10³'],
        correta: 3,
        res: 'Dividindo potências de mesma base, subtraímos os expoentes: 8 − 5 = 3.'
      },
      {
        id: 'm18-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 30,
        q: 'A potência <strong>4<sup>1/2</sup></strong> equivale a:',
        alts: ['1/4', '√4 = 2', '4/2 = 2,5', '−2'],
        correta: 1,
        res: 'O expoente 1/2 representa a raiz quadrada: √4 = 2.'
      },
      {
        id: 'm18-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 60,
        q: 'Qual é o valor da potência <strong>(1/2)⁻¹</strong>?',
        alts: ['2', '−2', '0,5', '−0,5'],
        correta: 0,
        res: 'Inverter 1/2 resulta em 2¹ = 2.'
      },
      {
        id: 'm18-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 60,
        q: 'O radical <strong>³√(8²)</strong> pode ser reescrito como potência de expoente fracionário na forma:',
        alts: ['8³', '8^(3/2)', '8^(2/3)', '8⁻²'],
        correta: 2,
        res: 'O índice 3 vai para o denominador e o expoente 2 vai para o numerador: 8^(2/3).'
      },
      {
        id: 'm18-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 17', tempo: 60,
        q: 'Comparando <strong>10⁻³</strong> e <strong>10⁻¹</strong>, qual é maior?',
        alts: [
          '10⁻³, pois 3 > 1.',
          'Ambos são iguais.',
          'Nenhum é positivo.',
          '10⁻¹, pois 0,1 > 0,001.'
        ],
        correta: 3,
        res: '10⁻¹ = 0,1 e 10⁻³ = 0,001; logo 10⁻¹ é 100 vezes maior.'
      }
    ],

    fechamento: [
      {
        id: 'm18-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 30,
        q: 'Na forma canônica da <strong>notação científica</strong> (<strong>a · 10ⁿ</strong>), qual intervalo a mantissa <strong>|a|</strong> deve satisfazer?',
        alts: ['1 ≤ |a| < 10', '0 < |a| < 1', '10 ≤ |a| < 100', '1 < |a| ≤ 100'],
        correta: 0,
        res: 'Por padrão científico, a mantissa tem exatamente 1 algarismo não nulo antes da vírgula: 1 ≤ |a| < 10.'
      },
      {
        id: 'm18-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 30,
        q: 'Um número muito pequeno, entre <strong>0 e 1</strong> (como o diâmetro de um vírus), escrito em notação científica tem expoente <strong>n</strong>:',
        alts: ['Igual a zero', 'Sempre par', 'Positivo (n > 0)', 'Negativo (n < 0)'],
        correta: 3,
        res: 'Números menores que 1 exigem divisão por potências de 10, logo n é negativo.'
      },
      {
        id: 'm18-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 30,
        q: 'Qual das opções está corretamente escrita em <strong>notação científica</strong>?',
        alts: ['15 · 10⁷', '0,5 · 10³', '1,5 · 10⁸', '30 · 10⁴'],
        correta: 2,
        res: 'Apenas 1,5 está no intervalo [1, 10). As demais precisam ajustar a vírgula.'
      },
      {
        id: 'm18-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 30,
        q: 'Escreva o número <strong>300 000</strong> (velocidade da luz em km/s) em notação científica:',
        alts: ['3 · 10⁴', '3 · 10⁵', '30 · 10⁴', '0,3 · 10⁶'],
        correta: 1,
        res: 'Deslocamos a vírgula 5 casas para a esquerda: 3 · 10⁵.'
      },
      {
        id: 'm18-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 30,
        q: 'Ao comparar os tamanhos mostrados na escala abaixo, qual grandeza tem o <strong>menor</strong> expoente de 10?',
        svg: mkCards('Escala de potências de 10 do átomo à distância Terra–Sol', 'Do microscópico ao cósmico (em metros)', [
          { t: 'Átomo', v: '10⁻¹⁰ m', bg: '#f5f3ff', bd: '#c4b5fd', tc: '#5b21b6', vc: '#7c3aed', fs: 13 },
          { t: 'Vírus', v: '10⁻⁷ m', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8', fs: 13 },
          { t: 'Cabelo', v: '10⁻⁴ m', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 13 },
          { t: 'Terra–Sol', v: '10¹¹ m', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706', fs: 13 }
        ], 'Menor expoente = menor tamanho real'),
        alts: ['Átomo', 'Vírus', 'Cabelo', 'Terra–Sol'],
        correta: 0,
        res: '−10 é o menor expoente na escala, correspondendo ao tamanho atômico (10⁻¹⁰ m).'
      },
      {
        id: 'm18-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 30,
        q: 'Escreva <strong>0,0004</strong> em notação científica:',
        alts: ['4 · 10⁴', '4 · 10⁻³', '4 · 10⁻⁴', '0,4 · 10⁻³'],
        correta: 2,
        res: 'A vírgula anda 4 casas para a direita, compensando com expoente −4: 4 · 10⁻⁴.'
      },
      {
        id: 'm18-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 60,
        q: 'Calcule o produto <strong>(3 · 10⁵) · (2 · 10⁴)</strong>:',
        alts: ['6 · 10²⁰', '6 · 10⁹', '5 · 10⁹', '6 · 10¹'],
        correta: 1,
        res: 'Multiplicamos mantissas (3 · 2 = 6) e somamos expoentes (5 + 4 = 9): 6 · 10⁹.'
      },
      {
        id: 'm18-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 60,
        q: 'Para ajustar <strong>0,5 · 10³</strong> para notação científica correta, devemos:',
        alts: [
          'Manter como está.',
          'Escrever 5 · 10⁴.',
          'Escrever 50 · 10¹.',
          'Escrever 5 · 10².'
        ],
        correta: 3,
        res: 'Multiplicamos 0,5 por 10 (vira 5) e dividimos 10³ por 10 (vira 10²): 5 · 10².'
      },
      {
        id: 'm18-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 60,
        q: 'O número <strong>1,5 · 10⁸ km</strong> escrito na forma decimal comum equivale a:',
        alts: [
          '150 000 000 km',
          '15 000 000 km',
          '1 500 000 000 km',
          '150 000 km'
        ],
        correta: 0,
        res: 'Movendo a vírgula 8 casas para a direita obtemos 150 milhões de quilômetros.'
      },
      {
        id: 'm18-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 60,
        q: 'Qual é o valor de <strong>(8 · 10⁶) ÷ (4 · 10²)</strong> em notação científica?',
        alts: ['2 · 10³', '2 · 10⁴', '2 · 10⁸', '4 · 10⁴'],
        correta: 1,
        res: '8 ÷ 4 = 2 e 10⁶ ÷ 10² = 10⁴ ⇒ 2 · 10⁴.'
      },
      {
        id: 'm18-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 90,
        q: 'A distância Terra–Sol é <strong>1,5 · 10⁸ km</strong> e a luz viaja a <strong>3 · 10⁵ km/s</strong>. Quantos <strong>segundos</strong> a luz leva para chegar à Terra?',
        alts: ['50 s', '5 000 s', '500 s', '5 s'],
        correta: 2,
        res: 't = (1,5/3) · 10⁸⁻⁵ = 0,5 · 10³ = 5 · 10² s = 500 segundos (≈ 8 min 20 s).'
      },
      {
        id: 'm18-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 18', tempo: 90,
        q: 'Escreva o produto <strong>(4 · 10³) · (5 · 10⁴)</strong> em notação científica correta:',
        alts: ['20 · 10⁷', '2 · 10⁷', '20 · 10⁸', '2 · 10⁸'],
        correta: 3,
        res: '4 · 5 = 20 e 10³ · 10⁴ = 10⁷ ⇒ 20 · 10⁷ = 2 · 10⁸.'
      }
    ]
  };

  // =========================================================================
  // 12) 8ef-l02-mod-19-20 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-19-20'] = {
    titulo: 'Área de figuras planas',
    referencia: 'Livro 2 • Grupo 2 • Módulos 19 e 20',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm19-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 30,
        q: 'Qual fórmula expressa a <strong>área de um triângulo</strong> de base <strong>b</strong> e altura <strong>h</strong>?',
        alts: ['A = (b · h)/2', 'A = b · h', 'A = 2(b + h)', 'A = b + h'],
        correta: 0,
        res: 'Todo triângulo equivale à metade de um paralelogramo de mesma base e altura: A = (b · h)/2.'
      },
      {
        id: 'm19-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 30,
        q: 'Qual figura plana tem área calculada por <strong>A = (D · d)/2</strong> (produto das diagonais dividido por 2)?',
        alts: ['Retângulo', 'Trapézio', 'Quadrado', 'Losango'],
        correta: 3,
        res: 'A área do losango depende da diagonal maior (D) e da diagonal menor (d): A = (D · d)/2.'
      },
      {
        id: 'm19-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 30,
        q: 'Observando o trapézio abaixo, qual expressão fornece a sua <strong>área</strong>?',
        svg: SVG_TRAPEZIO,
        alts: ['B · b · h', '(B − b) · h', '(B + b) · h / 2', 'B + b + h'],
        correta: 2,
        res: 'Multiplicamos a média das bases pela altura: A = [(B + b) · h] / 2.'
      },
      {
        id: 'm19-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 30,
        q: 'A área de um retângulo de lados <strong>4x</strong> e <strong>2y</strong> é escrita como <strong>8xy</strong> porque:',
        alts: ['Somamos 4 + 2 e repetimos xy.', 'Multiplicamos os coeficientes (4 · 2) e as variáveis (x · y).', 'Calculamos o perímetro do retângulo.', 'Dividimos o produto por 2.'],
        correta: 1,
        res: 'Na área do retângulo A = b · h = (4x) · (2y) = 8xy.'
      },
      {
        id: 'm19-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 30,
        q: 'Qual é a área de um quadrado cujo lado mede <strong>5x</strong>?',
        alts: ['25x²', '10x', '20x', '5x²'],
        correta: 0,
        res: 'A = ℓ² = (5x)² = 25x².'
      },
      {
        id: 'm19-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 30,
        q: 'A área de um <strong>paralelogramo</strong> de base <strong>b</strong> e altura <strong>h</strong> é igual à de qual figura com mesma base e altura?',
        alts: ['Losango', 'Triângulo', 'Retângulo', 'Trapézio'],
        correta: 2,
        res: 'Cortando o triângulo lateral e encaixando do outro lado, o paralelogramo vira um retângulo: A = b · h.'
      },
      {
        id: 'm19-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 60,
        q: 'Observe o terreno em formato de L. Somando as duas partes, qual é a <strong>expressão algébrica da área total</strong>?',
        svg: SVG_TERRENO_L,
        alts: ['10xy', '11xy', '12xy', '24xy'],
        correta: 1,
        res: 'A₁ = (4x)(2y) = 8xy e A₂ = (3x)(y) = 3xy; somando termos semelhantes: 11xy.'
      },
      {
        id: 'm19-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 60,
        q: 'De um quadrado de lado <strong>5x</strong> foi recortado um quadrado menor de lado <strong>2x</strong>. Qual expressão representa a área restante?',
        alts: ['3x²', '9x²', '23x²', '21x²'],
        correta: 3,
        res: 'A restante = (5x)² − (2x)² = 25x² − 4x² = 21x².'
      },
      {
        id: 'm19-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 60,
        q: 'Ao multiplicar as dimensões <strong>3x</strong> e <strong>2x</strong> de um retângulo, por que o resultado é <strong>6x²</strong> e não <strong>6x</strong>?',
        alts: [
          'Porque multiplicamos tanto os números (3·2) quanto as variáveis (x·x = x²).',
          'Porque área sempre tem expoente 3.',
          'Porque somamos 3 + 2.',
          'Porque x + x = x².'
        ],
        correta: 0,
        res: 'Na multiplicação algébrica, (3x)·(2x) = (3·2)·(x·x) = 6x².'
      },
      {
        id: 'm19-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 60,
        q: 'Calcule a área de um trapézio com <strong>B = 10 cm</strong>, <strong>b = 6 cm</strong> e <strong>h = 4 cm</strong>:',
        alts: ['64 cm²', '32 cm²', '48 cm²', '20 cm²'],
        correta: 1,
        res: 'A = (10 + 6) · 4 / 2 = 16 · 4 / 2 = 32 cm².'
      },
      {
        id: 'm19-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 90,
        q: 'No terreno em L de área total <strong>11xy</strong>, qual é o valor numérico da área para <strong>x = 5 m</strong> e <strong>y = 3 m</strong>?',
        alts: ['88 m²', '155 m²', '165 m²', '195 m²'],
        correta: 2,
        res: 'A = 11 · 5 · 3 = 55 · 3 = 165 m².'
      },
      {
        id: 'm19-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 19–20', tempo: 90,
        q: 'No plano cartesiano abaixo, qual é a área do triângulo de vértices <strong>A(1,1)</strong>, <strong>B(5,1)</strong> e <strong>C(3,4)</strong>?',
        svg: mkPlano('Plano cartesiano com triângulo ABC de base 4 e altura 3', {
          minX: 0, maxX: 6, minY: 0, maxY: 5,
          polys: [{ pts: [[1, 1], [5, 1], [3, 4]], fill: '#10b981', stroke: '#047857', op: 0.22 }],
          segs: [{ x1: 3, y1: 1, x2: 3, y2: 4, cor: '#dc2626', dash: true, lbl: 'h=3', dx: 14, dy: 2 }],
          pts: [
            { x: 1, y: 1, lbl: 'A(1,1)', cor: '#065f46', dx: -4, dy: 14, ta: 'end' },
            { x: 5, y: 1, lbl: 'B(5,1)', cor: '#065f46', dx: 4, dy: 14 },
            { x: 3, y: 4, lbl: 'C(3,4)', cor: '#065f46', dx: 6, dy: -4 }
          ]
        }),
        alts: ['12 u²', '7 u²', '8 u²', '6 u²'],
        correta: 3,
        res: 'Base AB = 5 − 1 = 4 u e altura h = 4 − 1 = 3 u; logo A = (4 · 3) / 2 = 6 u².'
      }
    ]
  };

  // =========================================================================
  // 13) 8ef-l02-mod-21-22 — Volume e capacidade (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-21-22'] = {
    titulo: 'Volume e capacidade',
    referencia: 'Livro 2 • Grupo 2 • Módulos 21 e 22',
    moduloAnterior: 'Área de figuras planas',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 19 e 20',
      titulo: 'O Essencial: Área de Figuras Planas',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 19 e 20: Área de figuras planas',
        'Áreas Algébricas', 'Expressões em x e y',
        ['1. RETÂNG. / QUADR.', 'Base × altura / lado²', 'A = b·h • A = ℓ²'],
        ['2. TRIÂNG. / LOSANGO', 'Dividir sempre por 2', 'bh/2 • (D·d)/2'],
        ['3. TRAPÉZIO', 'Média das bases × h', 'A = (B + b) · h / 2'],
        ['4. COMPOSIÇÃO', 'Some ou subtraia partes', 'Terreno em L: 8xy+3xy=11xy']
      ),
      pontos: [
        'Retângulo e paralelogramo: <strong>b · h</strong>; quadrado: <strong>ℓ²</strong>; triângulo: <strong>bh/2</strong>; losango: <strong>Dd/2</strong>.',
        'No trapézio, somamos as bases antes de multiplicar pela altura e dividir por 2: <strong>(B + b)h / 2</strong>.',
        'Em figuras compostas ou recortadas, calcule as áreas parciais e <strong>some ou subtraia termos semelhantes</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm21-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 30,
        q: 'No retângulo de dimensões <strong>5 m</strong> por <strong>4 m</strong>, o produto <strong>5 · 4 = 20 m²</strong> representa:',
        alts: ['O perímetro da borda.', 'A medida da superfície (área).', 'O comprimento da diagonal.', 'A altura do sólido.'],
        correta: 1,
        res: 'Área mede a extensão bidimensional da superfície: A = 5 · 4 = 20 m².'
      },
      {
        id: 'm21-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 30,
        q: 'A unidade padrão de <strong>área</strong> no sistema métrico quando medimos lados em metros é:',
        alts: ['m', 'm³', 'm²', 'L'],
        correta: 2,
        res: 'Área mede duas dimensões (comprimento × largura), logo a unidade é m².'
      },
      {
        id: 'm21-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 30,
        q: 'Qual é a expressão da área de um retângulo de lados <strong>2x</strong> e <strong>3x</strong>?',
        alts: ['6x²', '5x', '6x', '5x²'],
        correta: 0,
        res: 'A = (2x) · (3x) = 6x².'
      },
      {
        id: 'm21-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 30,
        q: 'Na fórmula da área do triângulo <strong>A = (b · h)/2</strong>, dividimos por 2 porque:',
        alts: [
          'O triângulo tem 2 lados.',
          'O triângulo é sempre maior que o retângulo.',
          'A altura é sempre par.',
          'O triângulo ocupa metade do paralelogramo de mesma base e altura.'
        ],
        correta: 3,
        res: 'Dois triângulos congruentes unidos formam exatamente um paralelogramo de área b · h.'
      },
      {
        id: 'm21-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 30,
        q: 'A área de um quadrado de lado <strong>3a</strong> é:',
        alts: ['6a²', '9a²', '9a', '12a'],
        correta: 1,
        res: '(3a)² = 3² · a² = 9a².'
      },
      {
        id: 'm21-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 60,
        q: 'Se uma figura tem área da base <strong>20 m²</strong> e pensamos agora em <strong>empilhar</strong> camadas de altura <strong>1,5 m</strong>, passamos a medir:',
        alts: ['Volume (3ª dimensão)', 'Perímetro', 'Diâmetro', 'Ângulo'],
        correta: 0,
        res: 'Multiplicar área da base pela altura leva de 2D (m²) para 3D (m³): volume!'
      },
      {
        id: 'm21-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 60,
        q: 'Qual é a área de um losango de diagonais <strong>8 cm</strong> e <strong>6 cm</strong>?',
        alts: ['48 cm²', '14 cm²', '24 cm²', '28 cm²'],
        correta: 2,
        res: 'A = (D · d)/2 = (8 · 6)/2 = 24 cm².'
      },
      {
        id: 'm21-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 19–20', tempo: 60,
        q: 'Por que podemos reduzir <strong>8xy + 3xy</strong> a um único termo <strong>11xy</strong>?',
        alts: ['Porque 8 e 3 são inteiros.', 'Porque toda soma vira produto.', 'Porque as variáveis somam expoentes.', 'Porque possuem exatamente a mesma parte literal (xy).'],
        correta: 3,
        res: 'Somente termos semelhantes (mesma parte literal xy) podem ser combinados em um só termo.'
      }
    ],

    fechamento: [
      {
        id: 'm21-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 30,
        q: 'Qual ponte de conversão entre <strong>volume</strong> e <strong>capacidade</strong> é verdadeira?',
        alts: ['1 m³ = 1 000 L', '1 m³ = 100 L', '1 m³ = 10 L', '1 m³ = 1 L'],
        correta: 0,
        res: 'As três pontes essenciais são: 1 m³ = 1 000 L, 1 dm³ = 1 L e 1 cm³ = 1 mL.'
      },
      {
        id: 'm21-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 30,
        q: 'Qual unidade de volume equivale exatamente a <strong>1 litro (1 L)</strong>?',
        alts: ['1 m³', '1 cm³', '1 mm³', '1 dm³'],
        correta: 3,
        res: 'Um cubo de aresta 1 dm (10 cm) comporta exatamente 1 litro: 1 dm³ = 1 L.'
      },
      {
        id: 'm21-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 30,
        q: 'Na escala cúbica de unidades (m³, dm³, cm³), cada degrau multiplica ou divide por:',
        alts: ['10', '100', '1 000', '10 000'],
        correta: 2,
        res: 'Como volume envolve três dimensões (10 × 10 × 10), cada degrau vale fator 1 000.'
      },
      {
        id: 'm21-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 30,
        q: 'A equivalência <strong>1 cm³</strong> corresponde a:',
        alts: ['1 L', '1 mL', '100 mL', '10 L'],
        correta: 1,
        res: '1 dm³ = 1 000 cm³ = 1 000 mL ⇒ 1 cm³ = 1 mL.'
      },
      {
        id: 'm21-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 30,
        q: 'Qual é o volume de um <strong>cubo</strong> de aresta <strong>a = 3 cm</strong>?',
        alts: ['27 cm³', '9 cm³', '18 cm³', '6 cm³'],
        correta: 0,
        res: 'V = a³ = 3³ = 27 cm³.'
      },
      {
        id: 'm21-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 30,
        q: 'Um bloco retangular tem arestas <strong>2x</strong>, <strong>3x</strong> e <strong>y</strong>. Qual é a expressão do seu volume?',
        alts: ['5xy', '6xy', '6x²y', '6x³y'],
        correta: 2,
        res: 'V = (2x) · (3x) · y = (2·3) · (x·x) · y = 6x²y.'
      },
      {
        id: 'm21-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 60,
        q: 'Observe a piscina retangular de <strong>5 m × 4 m × 1,5 m</strong>. Qual é o seu volume em metros cúbicos?',
        svg: SVG_PISCINA_3D,
        alts: ['20 m³', '30 m³', '10,5 m³', '45 m³'],
        correta: 1,
        res: 'V = a · b · c = 5 · 4 · 1,5 = 30 m³.'
      },
      {
        id: 'm21-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 60,
        q: 'Na tabela de conversões abaixo, qual afirmação é <strong>falsa</strong>?',
        svg: mkCards('Pontes entre volume e capacidade', 'As três pontes de ouro', [
          { t: 'Metro cúbico', v: '1 m³', s: '= 1 000 L', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'Decímetro cúb.', v: '1 dm³', s: '= 1 L', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669' },
          { t: 'Centímetro cúb.', v: '1 cm³', s: '= 1 mL', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706' }
        ], 'Cada degrau cúbico multiplica ou divide por 1 000'),
        alts: [
          '2 dm³ = 2 L',
          '500 cm³ = 500 mL',
          '3 m³ = 3 000 L',
          '2 m³ = 200 L'
        ],
        correta: 3,
        res: 'Como 1 m³ = 1 000 L, temos 2 m³ = 2 000 L (e não 200 L).'
      },
      {
        id: 'm21-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 60,
        q: 'Um tanque mede <strong>5 dm × 4 dm × 3 dm</strong>. Quantos <strong>litros</strong> de água ele comporta?',
        alts: ['60 L', '12 L', '600 L', '6 L'],
        correta: 0,
        res: 'V = 5 · 4 · 3 = 60 dm³ = 60 litros.'
      },
      {
        id: 'm21-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 60,
        q: 'Um cubo tem aresta algébrica igual a <strong>2x</strong>. Qual é o seu volume?',
        alts: ['6x³', '8x³', '4x³', '8x'],
        correta: 1,
        res: 'V = (2x)³ = 2³ · x³ = 8x³.'
      },
      {
        id: 'm21-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 90,
        q: 'A piscina de <strong>5 m × 4 m × 1,5 m</strong> comporta quantos <strong>litros</strong> totalmente cheia?',
        alts: ['300 L', '3 000 L', '30 000 L', '300 000 L'],
        correta: 2,
        res: 'V = 30 m³; aplicando 1 m³ = 1 000 L: 30 · 1 000 = 30 000 litros.'
      },
      {
        id: 'm21-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22', tempo: 90,
        q: 'Se <strong>dobrarmos</strong> as três dimensões de um bloco retangular, o seu volume fica:',
        alts: [
          'Duplicado (×2)',
          'Quadruplicado (×4)',
          'Sextuplicado (×6)',
          'Multiplicado por 8 (×8)'
        ],
        correta: 3,
        res: 'V novo = (2a)·(2b)·(2c) = 8·(a·b·c): o volume fica 8 vezes maior (2³ = 8).'
      }
    ]
  };

  // =========================================================================
  // 14) 8ef-l02-mod-23-24 — OPENER (12q: 6F + 4M + 2D)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-23-24'] = {
    titulo: 'Polinômios',
    referencia: 'Livro 2 • Grupo 2 • Módulos 23 e 24',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm23-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 30,
        q: 'No monômio <strong>−7x²y³</strong>, qual é o <strong>coeficiente numérico</strong>?',
        svg: mkCards('Anatomia do monômio −7x²y³', 'Decomposição do termo −7x²y³', [
          { t: 'Coeficiente', v: '−7', s: 'parte numérica', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'Parte literal', v: 'x²y³', s: 'variáveis + exp.', bg: '#f5f3ff', bd: '#c4b5fd', tc: '#5b21b6', vc: '#7c3aed' },
          { t: 'Grau', v: '2 + 3 = 5', s: 'soma dos exp.', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 13 }
        ], 'Dois monômios são semelhantes se têm a MESMA parte literal'),
        alts: ['−7', '7', '2', '5'],
        correta: 0,
        res: 'O coeficiente numérico inclui o sinal: −7.'
      },
      {
        id: 'm23-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 30,
        q: 'Qual é o <strong>grau</strong> do monômio <strong>−7x²y³</strong>?',
        alts: ['2º grau', '3º grau', '6º grau', '5º grau'],
        correta: 3,
        res: 'O grau do monômio é a soma dos expoentes da parte literal: 2 + 3 = 5.'
      },
      {
        id: 'm23-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 30,
        q: 'Dois monômios são <strong>semelhantes</strong> quando possuem:',
        alts: [
          'O mesmo coeficiente.',
          'O mesmo sinal.',
          'Exatamente a mesma parte literal.',
          'O mesmo valor numérico.'
        ],
        correta: 2,
        res: 'Termos semelhantes têm as mesmas variáveis com exatamente os mesmos expoentes.'
      },
      {
        id: 'm23-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 30,
        q: 'Qual par de monômios é <strong>semelhante</strong>?',
        alts: [
          '4x²y e 4xy²',
          '4x²y e −9x²y',
          '3x e 3x²',
          '5a e 5b'
        ],
        correta: 1,
        res: 'Ambos possuem exatamente a mesma parte literal x²y (só o coeficiente muda).'
      },
      {
        id: 'm23-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 30,
        q: 'Um polinômio reduzido com <strong>3 termos não nulos</strong> é chamado de:',
        alts: ['Trinômio', 'Monômio', 'Binômio', 'Quociente'],
        correta: 0,
        res: 'Classificação: 1 termo = monômio, 2 termos = binômio, 3 termos = trinômio.'
      },
      {
        id: 'm23-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 30,
        q: 'Simplificando <strong>4x³ − 4x³</strong>, o resultado é:',
        alts: ['8x³', 'x³', '0', '−x³'],
        correta: 2,
        res: 'Termos opostos se anulam: (4 − 4)x³ = 0.'
      },
      {
        id: 'm23-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 60,
        q: 'Qual é o <strong>grau</strong> do polinômio já reduzido <strong>5x² + 2x + 1</strong>?',
        alts: ['1º grau', '2º grau', '3º grau', '5º grau'],
        correta: 1,
        res: 'O grau do polinômio reduzido é o maior grau entre seus termos não nulos (x² → 2º grau).'
      },
      {
        id: 'm23-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 60,
        q: 'Por que <strong>4x²y</strong> e <strong>4xy²</strong> <strong>não</strong> são semelhantes?',
        alts: [
          'Porque ambos têm coeficiente 4.',
          'Porque têm sinais iguais.',
          'Porque falta o termo independente.',
          'Porque os expoentes de x e y estão trocados.'
        ],
        correta: 3,
        res: 'Em x²y o expoente de x é 2; em xy² o expoente de x é 1. Partes literais diferentes!'
      },
      {
        id: 'm23-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 60,
        q: 'Antes de classificar o grau de um polinômio, devemos <strong>sempre</strong>:',
        alts: [
          'Reduzir termos semelhantes (pois termos opostos podem se cancelar).',
          'Somar todos os coeficientes.',
          'Apagar os expoentes negativos.',
          'Multiplicar por x.'
        ],
        correta: 0,
        res: 'No exemplo guiado, 4x³ − 4x³ se cancela e o grau cai de 3 para 2!'
      },
      {
        id: 'm23-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 60,
        q: 'Qual é o coeficiente do monômio <strong>−xy</strong>?',
        alts: ['0', '−1', '1', '2'],
        correta: 1,
        res: 'Quando não aparece número explícito antes das letras, o coeficiente é 1 (ou −1 com sinal negativo).'
      },
      {
        id: 'm23-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 90,
        q: 'Simplifique <strong>P = 4x³ − 2x² + 5x − 4x³ + 7x² − 3x + 1</strong>:',
        alts: [
          '4x³ + 5x² + 2x + 1',
          '9x² + 8x + 1',
          '5x² + 2x + 1',
          '5x² − 2x + 1'
        ],
        correta: 2,
        res: '4x³−4x³ = 0; (−2+7)x² = 5x²; (5−3)x = 2x; termo ind. = +1 ⇒ 5x² + 2x + 1.'
      },
      {
        id: 'm23-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24', tempo: 90,
        q: 'A forma reduzida de <strong>P = 4x³ − 2x² + 5x − 4x³ + 7x² − 3x + 1</strong> classifica-se como:',
        alts: [
          'Polinômio de 4 termos do 3º grau',
          'Binômio do 2º grau',
          'Trinômio do 3º grau',
          'Trinômio do 2º grau'
        ],
        correta: 3,
        res: 'Como P = 5x² + 2x + 1 tem 3 termos e maior expoente 2, é um trinômio do 2º grau.'
      }
    ]
  };

  // =========================================================================
  // 15) 8ef-l02-mod-25-26 — Adição de polinômios (revisaoSlide + 8q + 12q)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-25-26'] = {
    titulo: 'Adição de polinômios',
    referencia: 'Livro 2 • Grupo 2 • Módulos 25 e 26',
    moduloAnterior: 'Polinômios',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 23 e 24',
      titulo: 'O Essencial: Polinômios e Redução de Termos',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 23 e 24: Polinômios',
        'Polinômios', 'Termos, semelhantes e grau',
        ['1. MONÔMIO', 'Coeficiente + parte literal', '−7x²y³ → grau 2+3 = 5'],
        ['2. SEMELHANTES', 'Mesma parte literal exata', '4x²y e −9x²y (sim!)'],
        ['3. CLASSIFICAÇÃO', 'Nº de termos reduzidos', '1=mon. • 2=bin. • 3=trin.'],
        ['4. GRAU DO POLIN.', 'Maior grau após reduzir', '5x²+2x+1 → 2º grau']
      ),
      pontos: [
        'Todo monômio tem <strong>coeficiente numérico</strong> e <strong>parte literal</strong>; seu grau é a soma dos expoentes das variáveis.',
        'Só podemos juntar monômios <strong>semelhantes</strong> (exatamente a mesma parte literal).',
        '<strong>Sempre reduza primeiro</strong> termos semelhantes antes de classificar o polinômio e informar seu grau.'
      ]
    },

    abertura: [
      {
        id: 'm25-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 30,
        q: 'No monômio <strong>4x²</strong>, qual é a <strong>parte literal</strong>?',
        alts: ['4', 'x²', '2', '4x'],
        correta: 1,
        res: 'A parte literal compreende as variáveis e seus respectivos expoentes: x².'
      },
      {
        id: 'm25-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 30,
        q: 'Um polinômio reduzido com <strong>2 termos</strong> é chamado de:',
        alts: ['Monômio', 'Trinômio', 'Binômio', 'Grau'],
        correta: 2,
        res: '2 termos não nulos = binômio (ex.: 3x + 2).'
      },
      {
        id: 'm25-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 30,
        q: 'Qual é o resultado da redução de <strong>3x + x</strong>?',
        alts: ['4x', '3x²', '4x²', '2x'],
        correta: 0,
        res: '(3 + 1)x = 4x (os expoentes não mudam!).'
      },
      {
        id: 'm25-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 30,
        q: 'Qual termo é semelhante a <strong>−3x</strong>?',
        alts: ['−3x²', '−3', '3x³', '+5x'],
        correta: 3,
        res: 'Apenas +5x tem exatamente a mesma parte literal x.'
      },
      {
        id: 'm25-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 30,
        q: 'Qual é o <strong>grau</strong> do binômio <strong>8x + 12</strong>?',
        alts: ['2º grau', '1º grau', '0º grau', '12º grau'],
        correta: 1,
        res: 'O maior expoente de x é 1, logo é um binômio do 1º grau.'
      },
      {
        id: 'm25-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 60,
        q: 'Reduza os termos semelhantes: <strong>−2x² + 7x²</strong>:',
        alts: ['5x²', '−9x²', '5x⁴', '9x²'],
        correta: 0,
        res: 'Somando coeficientes: (−2 + 7)x² = 5x².'
      },
      {
        id: 'm25-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 60,
        q: 'Qual é o coeficiente do termo <strong>−x²</strong>?',
        alts: ['0', '2', '−1', '1'],
        correta: 2,
        res: '−x² equivale a −1 · x², logo o coeficiente é −1.'
      },
      {
        id: 'm25-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24', tempo: 60,
        q: 'Qual é o grau do monômio <strong>6x²y</strong>?',
        alts: ['1º grau', '2º grau', '6º grau', '3º grau'],
        correta: 3,
        res: 'Soma dos expoentes: 2 (de x) + 1 (de y) = 3º grau.'
      }
    ],

    fechamento: [
      {
        id: 'm25-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Na <strong>adição de polinômios</strong> P(x) + Q(x), ao eliminar os parênteses devemos:',
        alts: [
          'Manter os sinais originais e somar os coeficientes de mesma parte literal.',
          'Inverter todos os sinais de Q(x).',
          'Somar os expoentes das variáveis.',
          'Multiplicar os coeficientes.'
        ],
        correta: 0,
        res: 'O sinal + antes dos parênteses conserva todos os sinais originais dos termos.'
      },
      {
        id: 'm25-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Na adição de polinômios, o que acontece com os <strong>expoentes</strong> da parte literal?',
        alts: [
          'São somados.',
          'São multiplicados.',
          'São subtraídos.',
          'Nunca são somados — permanecem iguais.'
        ],
        correta: 3,
        res: 'Apenas os coeficientes são somados; a parte literal permanece intacta (ex.: 4x² − x² = 3x²).'
      },
      {
        id: 'm25-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Qual é a soma <strong>(2x + 3) + (4x + 5)</strong>?',
        alts: ['6x + 2', '8x + 8', '6x + 8', '6x² + 8'],
        correta: 2,
        res: '(2 + 4)x + (3 + 5) = 6x + 8.'
      },
      {
        id: 'm25-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Qual é a principal vantagem de armar a soma de polinômios em <strong>colunas alinhadas por grau</strong>?',
        alts: [
          'Mudar o grau do polinômio.',
          'Evitar erros de sinal e facilitar a soma de termos semelhantes.',
          'Eliminar a necessidade de parênteses na multiplicação.',
          'Permitir somar termos de graus diferentes.'
        ],
        correta: 1,
        res: 'Alinhar x², x e termo independente em colunas evita misturar termos não semelhantes.'
      },
      {
        id: 'm25-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Ao somar os termos independentes <strong>(+2) + (−7)</strong>, por que o resultado é negativo (<strong>−5</strong>)?',
        alts: ['Porque −7 tem maior módulo que +2 e os sinais são diferentes.', 'Porque toda soma com parênteses é negativa.', 'Porque 2 é par.', 'Porque multiplicamos os sinais.'],
        correta: 0,
        res: 'Em sinais diferentes, subtraímos os módulos (7 − 2 = 5) e conservamos o sinal do maior módulo (−).'
      },
      {
        id: 'm25-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 30,
        q: 'Na soma <strong>(−3x) + (+5x)</strong>, por que o resultado é <strong>2x</strong> e <strong>não</strong> <strong>2x²</strong>?',
        alts: ['Porque 5 é maior que 3.', 'Porque o sinal de −3 cancela o quadrado.', 'Porque na adição mantemos a parte literal intacta.', 'Porque x não tem expoente.'],
        correta: 2,
        res: 'Na adição de termos semelhantes, somamos apenas os coeficientes (−3 + 5 = 2) e repetimos x.'
      },
      {
        id: 'm25-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Confira a adição em colunas ilustrada abaixo. Qual é o polinômio soma?',
        svg: SVG_COLUNAS_POLI,
        alts: ['5x² + 2x − 5', '3x² + 2x − 5', '3x² − 2x − 5', '3x² + 8x − 5'],
        correta: 1,
        res: '(4−1)x² + (−3+5)x + (2−7) = 3x² + 2x − 5.'
      },
      {
        id: 'm25-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Observe o retângulo de lados <strong>3x + 2</strong> e <strong>x + 4</strong>. Qual é o seu <strong>perímetro algébrico</strong>?',
        svg: SVG_RETANG_PERIM,
        alts: ['4x + 6', '6x + 12', '8x + 6', '8x + 12'],
        correta: 3,
        res: 'P = (3x+2)+(3x+2)+(x+4)+(x+4) = 8x + 12.'
      },
      {
        id: 'm25-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Um aluno afirmou que <strong>(4x² + 2x) + (x² + 3x) = 5x⁴ + 5x²</strong>. Qual foi o erro?',
        alts: [
          'Somou os expoentes das variáveis na adição.',
          'Errou a soma 4 + 1.',
          'Errou a soma 2 + 3.',
          'Deveria ter subtraído.'
        ],
        correta: 0,
        res: 'O correto é 5x² + 5x: na adição, mantemos exatamente a parte literal de cada coluna.'
      },
      {
        id: 'm25-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 60,
        q: 'Determine o perímetro de um triângulo com lados <strong>2x + 1</strong>, <strong>3x − 2</strong> e <strong>x + 5</strong>:',
        alts: ['6x + 8', '6x + 4', '5x + 4', '6x − 4'],
        correta: 1,
        res: 'Termos em x: (2+3+1)x = 6x. Independentes: 1 − 2 + 5 = +4 ⇒ P = 6x + 4.'
      },
      {
        id: 'm25-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 90,
        q: 'Calcule a soma <strong>(2x³ − x + 4) + (x² + 3x − 6)</strong> (atenção aos graus ausentes!):',
        alts: [
          '3x³ + 2x − 2',
          '2x³ + x² − 2x − 2',
          '2x³ + x² + 2x − 2',
          '2x³ + x² + 2x + 2'
        ],
        correta: 2,
        res: 'Alinhando graus: 2x³ + x² + (−1+3)x + (4−6) = 2x³ + x² + 2x − 2.'
      },
      {
        id: 'm25-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25–26', tempo: 90,
        q: 'No retângulo de perímetro <strong>P = 8x + 12</strong>, qual é o valor numérico do perímetro quando <strong>x = 2,5 m</strong>?',
        alts: ['20 m', '28 m', '30 m', '32 m'],
        correta: 3,
        res: 'P = 8 · 2,5 + 12 = 20 + 12 = 32 m.'
      }
    ]
  };
})();
