/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 2 • Diversidade em foco • Matemática (Cap. 6–9) e Geometria (Cap. 2)
   16 módulos: 5 openers (12q) + 11 regulares (revisaoSlide + 8q + 12q) = 280q
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'|'autoral_piloto'),
              origemLabel, tempo (30|60|90), q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var FONT = '-apple-system,Segoe UI,sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';
  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="' + FONT + '" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.74">Prof. Pedro Ivo Brasil</text>';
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
        '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
        '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="16.5" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.2" font-weight="900" fill="' + r.t + '">' + r.d[0] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="600" fill="#1E293B">' + r.d[1] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="' + r.c + '">' + r.d[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + WM_MAPA + '</svg>';
  }

  // Reta numérica horizontal (420 x 144)
  function mkReta(aria, min, max, sub, pts, arcos) {
    var x0 = 42, x1 = 378, y = 78;
    var span = max - min;
    function X(v) { return x0 + ((v - min) / span) * (x1 - x0); }
    var s = '<line x1="22" y1="' + y + '" x2="394" y2="' + y + '" stroke="#0f172a" stroke-width="2.4"/>' +
      '<polygon points="400,' + y + ' 390,' + (y - 5.5) + ' 390,' + (y + 5.5) + '" fill="#0f172a"/>' +
      '<polygon points="18,' + y + ' 28,' + (y - 5.5) + ' 28,' + (y + 5.5) + '" fill="#0f172a"/>';
    if (sub && sub > 1) {
      var total = span * sub;
      for (var k = 0; k <= total; k++) {
        var vx = min + k / sub;
        var px = X(vx).toFixed(1);
        var maj = (k % sub === 0);
        if (!maj) {
          s += '<line x1="' + px + '" y1="' + (y - 4) + '" x2="' + px + '" y2="' + (y + 4) + '" stroke="#94a3b8" stroke-width="1.2"/>';
        }
      }
    }
    for (var v = min; v <= max; v++) {
      var tx = X(v).toFixed(1);
      var isZ = (v === 0);
      var lbl = v === 0 ? '0' : (v > 0 ? '+' + v : '−' + Math.abs(v));
      s += '<line x1="' + tx + '" y1="' + (y - (isZ ? 11 : 7)) + '" x2="' + tx + '" y2="' + (y + (isZ ? 11 : 7)) + '" stroke="' + (isZ ? '#dc2626' : '#334155') + '" stroke-width="' + (isZ ? 2.6 : 1.7) + '"/>';
      s += '<text x="' + tx + '" y="' + (y + 26) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + (isZ ? '#dc2626' : '#334155') + '">' + lbl + '</text>';
    }
    if (arcos) {
      for (var a = 0; a < arcos.length; a++) {
        var ac = arcos[a];
        var ax1 = X(ac.de), ax2 = X(ac.ate);
        var mx = ((ax1 + ax2) / 2).toFixed(1);
        var hArc = ac.h || 44;
        var cy = y - hArc;
        s += '<path d="M ' + ax1.toFixed(1) + ' ' + (y - 2) + ' Q ' + mx + ' ' + cy + ' ' + ax2.toFixed(1) + ' ' + (y - 2) + '" fill="none" stroke="' + (ac.cor || '#059669') + '" stroke-width="2.2" ' + (ac.dash ? 'stroke-dasharray="5 3"' : '') + '/>';
        if (ac.txt) {
          s += '<text x="' + mx + '" y="' + (cy + 14) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="' + (ac.cor || '#047857') + '">' + ac.txt + '</text>';
        }
      }
    }
    if (pts) {
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var qx = X(p.v).toFixed(1);
        s += '<circle cx="' + qx + '" cy="' + y + '" r="7" fill="' + (p.cor || '#2563eb') + '" stroke="#fff" stroke-width="2"/>';
        s += '<text x="' + qx + '" y="' + (p.below ? y + 43 : y - 16) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="800" fill="' + (p.cor || '#1d4ed8') + '">' + p.lbl + '</text>';
      }
    }
    return svgWrap(420, 144, aria, s);
  }

  // Modelo de barra fracionária (420 x 144)
  function mkBarra(aria, titulo, segs, sub) {
    var x0 = 28, W = 364, y = 48, H = 44;
    var tot = 0, i;
    for (i = 0; i < segs.length; i++) tot += segs[i].n;
    var s = '<text x="210" y="30" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    var cur = x0;
    for (i = 0; i < segs.length; i++) {
      var sg = segs[i];
      var sw = (sg.n / tot) * W;
      s += '<rect x="' + cur.toFixed(1) + '" y="' + y + '" width="' + sw.toFixed(1) + '" height="' + H + '" fill="' + sg.bg + '" stroke="#334155" stroke-width="1.5"/>';
      if (sg.txt) {
        s += '<text x="' + (cur + sw / 2).toFixed(1) + '" y="' + (y + 27) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + (sg.fg || '#0f172a') + '">' + sg.txt + '</text>';
      }
      cur += sw;
    }
    // Divisões unitárias tracejadas
    var uw = W / tot;
    for (var u = 1; u < tot; u++) {
      s += '<line x1="' + (x0 + u * uw).toFixed(1) + '" y1="' + y + '" x2="' + (x0 + u * uw).toFixed(1) + '" y2="' + (y + H) + '" stroke="#475569" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.55"/>';
    }
    if (sub) {
      s += '<text x="210" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#475569">' + sub + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Quadro de cards ou destaque algébrico (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10, pad = 20;
    var cw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = pad + i * (cw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="38" width="' + cw.toFixed(1) + '" height="66" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="59" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + c.t + '</text>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 17) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + c.v + '</text>';
    }
    if (nota) {
      s += '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Plano cartesiano com malha fina, ticks, rótulos x/y e watermark (420 x 216)
  function mkCart(aria, o) {
    var W = 420, H = 216;
    var xmin = o.xmin, xmax = o.xmax, ymin = o.ymin, ymax = o.ymax;
    var sc = o.s || 16;
    var ox = o.ox || 210, oy = o.oy || 106;
    function PX(x) { return ox + x * sc; }
    function PY(y) { return oy - y * sc; }
    var left = PX(xmin), right = PX(xmax), top = PY(ymax), bot = PY(ymin);
    var s = '<rect x="' + left + '" y="' + top + '" width="' + (right - left) + '" height="' + (bot - top) + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';
    // Malha fina
    var x, y;
    for (x = xmin; x <= xmax; x++) {
      s += '<line x1="' + PX(x) + '" y1="' + top + '" x2="' + PX(x) + '" y2="' + bot + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    for (y = ymin; y <= ymax; y++) {
      s += '<line x1="' + left + '" y1="' + PY(y) + '" x2="' + right + '" y2="' + PY(y) + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    // Eixos com setas
    s += '<line x1="' + (left - 6) + '" y1="' + oy + '" x2="' + (right + 10) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<polygon points="' + (right + 15) + ',' + oy + ' ' + (right + 8) + ',' + (oy - 3.8) + ' ' + (right + 8) + ',' + (oy + 3.8) + '" fill="#0f172a"/>' +
      '<text x="' + (right + 22) + '" y="' + (oy + 4) + '" font-family="' + FONT + '" font-size="12" font-weight="800" font-style="italic" fill="#0f172a">x</text>';
    s += '<line x1="' + ox + '" y1="' + (bot + 6) + '" x2="' + ox + '" y2="' + (top - 10) + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<polygon points="' + ox + ',' + (top - 15) + ' ' + (ox - 3.8) + ',' + (top - 8) + ' ' + (ox + 3.8) + ',' + (top - 8) + '" fill="#0f172a"/>' +
      '<text x="' + (ox + 8) + '" y="' + (top - 6) + '" font-family="' + FONT + '" font-size="12" font-weight="800" font-style="italic" fill="#0f172a">y</text>';
    // Ticks e rótulos numéricos
    var tStep = o.tStep || 2;
    for (x = xmin; x <= xmax; x++) {
      if (x === 0) continue;
      s += '<line x1="' + PX(x) + '" y1="' + (oy - 3) + '" x2="' + PX(x) + '" y2="' + (oy + 3) + '" stroke="#334155" stroke-width="1.2"/>';
      if (x % tStep === 0) {
        s += '<text x="' + PX(x) + '" y="' + (oy + 12.5) + '" text-anchor="middle" font-family="' + FONT + '" font-size="8.6" font-weight="700" fill="#475569">' + (x < 0 ? '−' + Math.abs(x) : x) + '</text>';
      }
    }
    for (y = ymin; y <= ymax; y++) {
      if (y === 0) continue;
      s += '<line x1="' + (ox - 3) + '" y1="' + PY(y) + '" x2="' + (ox + 3) + '" y2="' + PY(y) + '" stroke="#334155" stroke-width="1.2"/>';
      if (y % tStep === 0) {
        s += '<text x="' + (ox - 6) + '" y="' + (PY(y) + 3) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.6" font-weight="700" fill="#475569">' + (y < 0 ? '−' + Math.abs(y) : y) + '</text>';
      }
    }
    s += '<text x="' + (ox - 5) + '" y="' + (oy + 11.5) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.5" font-weight="800" fill="#dc2626">0</text>';
    // Retas auxiliares (ex.: y = x, x = k)
    if (o.retas) {
      for (var r = 0; r < o.retas.length; r++) {
        var rt = o.retas[r];
        s += '<line x1="' + PX(rt.x1) + '" y1="' + PY(rt.y1) + '" x2="' + PX(rt.x2) + '" y2="' + PY(rt.y2) + '" stroke="' + (rt.cor || '#dc2626') + '" stroke-width="1.8" stroke-dasharray="5 3"/>';
        if (rt.lbl) {
          s += '<text x="' + PX(rt.lx) + '" y="' + PY(rt.ly) + '" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="' + (rt.cor || '#dc2626') + '">' + rt.lbl + '</text>';
        }
      }
    }
    // Polígonos
    if (o.polis) {
      for (var g = 0; g < o.polis.length; g++) {
        var pg = o.polis[g];
        var str = [];
        for (var k = 0; k < pg.pts.length; k++) str.push(PX(pg.pts[k][0]) + ',' + PY(pg.pts[k][1]));
        s += '<polygon points="' + str.join(' ') + '" fill="' + (pg.fill || '#3b82f6') + '" fill-opacity="' + (pg.op || '0.25') + '" stroke="' + (pg.stroke || '#1d4ed8') + '" stroke-width="2" ' + (pg.dash ? 'stroke-dasharray="4 2"' : '') + '/>';
      }
    }
    // Segmentos / vetores
    if (o.segs) {
      for (var j = 0; j < o.segs.length; j++) {
        var sg = o.segs[j];
        var x1 = PX(sg.x1), y1 = PY(sg.y1), x2 = PX(sg.x2), y2 = PY(sg.y2);
        s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (sg.cor || '#d97706') + '" stroke-width="2" ' + (sg.dash ? 'stroke-dasharray="4 2"' : '') + '/>';
        if (sg.arrow) {
          var ang = Math.atan2(y2 - y1, x2 - x1);
          var ax = x2 - 7 * Math.cos(ang - 0.45), ay = y2 - 7 * Math.sin(ang - 0.45);
          var bx = x2 - 7 * Math.cos(ang + 0.45), by = y2 - 7 * Math.sin(ang + 0.45);
          s += '<polygon points="' + x2 + ',' + y2 + ' ' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="' + (sg.cor || '#d97706') + '"/>';
        }
        if (sg.lbl) {
          s += '<text x="' + ((x1 + x2) / 2 + (sg.dx || 0)).toFixed(1) + '" y="' + ((y1 + y2) / 2 + (sg.dy || -6)).toFixed(1) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="' + (sg.cor || '#b45309') + '">' + sg.lbl + '</text>';
        }
      }
    }
    // Arcos de rotação
    if (o.arcos) {
      for (var q = 0; q < o.arcos.length; q++) {
        var ar = o.arcos[q];
        s += '<path d="M ' + PX(ar.x1) + ' ' + PY(ar.y1) + ' A ' + (ar.r * sc) + ' ' + (ar.r * sc) + ' 0 0 ' + (ar.sweep || 0) + ' ' + PX(ar.x2) + ' ' + PY(ar.y2) + '" fill="none" stroke="' + (ar.cor || '#7c3aed') + '" stroke-width="1.8" stroke-dasharray="4 3"/>';
      }
    }
    // Pontos
    if (o.pts) {
      for (var i = 0; i < o.pts.length; i++) {
        var p = o.pts[i];
        s += '<circle cx="' + PX(p.x) + '" cy="' + PY(p.y) + '" r="' + (p.r || 4.8) + '" fill="' + (p.cor || '#1d4ed8') + '" stroke="#fff" stroke-width="1.5"/>';
        if (p.lbl) {
          s += '<text x="' + (PX(p.x) + (p.dx || 8)) + '" y="' + (PY(p.y) + (p.dy || -6)) + '" text-anchor="' + (p.ta || 'start') + '" font-family="' + FONT + '" font-size="10.2" font-weight="900" fill="' + (p.cor || '#1e3a8a') + '">' + p.lbl + '</text>';
        }
      }
    }
    if (o.tag) {
      s += '<text x="16" y="20" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#334155">' + o.tag + '</text>';
    }
    return svgWrap(W, H, aria, s);
  }

  // =========================================================================
  // CAPÍTULO 6 — NÚMEROS RACIONAIS (I)
  // =========================================================================

  // 1) Módulos 26 e 27 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-26-27'] = {
    titulo: 'Introdução aos números racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 26 e 27',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm26-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 30,
        q: 'Qual condição obrigatória define o denominador <strong>b</strong> na fração ' + F('a', 'b') + ' de um número racional?',
        alts: ['b deve ser positivo.', 'b deve ser diferente de zero (b ∈ ℤ*).', 'b deve ser maior que a.', 'b deve ser um número par.'],
        correta: 1,
        res: 'Não existe divisão por zero; portanto, b pode ser qualquer inteiro não nulo (b ∈ ℤ*).'
      },
      {
        id: 'm26-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 30,
        q: 'Qual relação de inclusão entre os conjuntos numéricos é <strong>verdadeira</strong>?',
        alts: ['ℚ ⊂ ℤ ⊂ ℕ', 'ℤ ⊂ ℕ ⊂ ℚ', 'ℕ ⊂ ℤ ⊂ ℚ', 'ℕ ⊂ ℚ ⊂ ℤ'],
        correta: 2,
        res: 'Todo natural é inteiro e todo inteiro pode ser escrito como n/1, logo ℕ ⊂ ℤ ⊂ ℚ.'
      },
      {
        id: 'm26-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 30,
        q: 'Qual é a representação decimal da fração <strong>−' + F('3', '4') + '</strong>?',
        alts: ['−0,75', '−0,34', '−1,33', '+0,75'],
        correta: 0,
        res: 'Dividindo 3 por 4 obtemos 0,75; mantendo o sinal negativo, temos −0,75.'
      },
      {
        id: 'm26-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 30,
        q: 'Observe a reta abaixo, em que cada unidade foi dividida em 4 partes iguais. Qual número representa o ponto <strong>P</strong>?',
        svg: mkReta('Reta numérica dividida em quartos com ponto P em −0,75 e ponto Q em +1,5', -2, 2, 4, [
          { v: -0.75, lbl: 'P', cor: '#7c3aed' },
          { v: 1.5, lbl: 'Q', cor: '#059669' }
        ]),
        alts: ['−' + F('1', '4'), '−' + F('1', '2'), '+' + F('3', '4'), '−' + F('3', '4')],
        correta: 3,
        res: 'Cada tracinho vale 1/4: contando 3 tracinhos à esquerda do zero, chegamos em −3/4 = −0,75.'
      },
      {
        id: 'm26-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 30,
        q: 'Qual é o número <strong>oposto (simétrico)</strong> de <strong>+' + F('5', '2') + '</strong>?',
        alts: ['+' + F('2', '5'), '−' + F('5', '2'), '−' + F('2', '5'), '0'],
        correta: 1,
        res: 'O oposto mantém o valor absoluto e apenas troca o sinal: +5/2 ↔ −5/2.'
      },
      {
        id: 'm26-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 30,
        q: 'Qual é o valor de <strong>|−1,8|</strong>?',
        alts: ['−1,8', '−0,8', '1,8', '18'],
        correta: 2,
        res: 'O módulo mede a distância até o zero na reta numérica, por isso |−1,8| = 1,8.'
      },
      {
        id: 'm26-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 60,
        q: 'Quantos números racionais existem entre <strong>0,2</strong> e <strong>0,3</strong> na reta numérica?',
        alts: ['Infinitos números racionais.', 'Apenas 9 números.', 'Nenhum, pois são consecutivos.', 'Apenas 1: o 0,25.'],
        correta: 0,
        res: 'O conjunto ℚ é denso: entre quaisquer dois racionais distintos há infinitos outros (0,21; 0,201; …).'
      },
      {
        id: 'm26-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 60,
        q: 'Comparando os racionais negativos <strong>−1,2</strong> e <strong>−0,75</strong>, qual afirmação é verdadeira?',
        alts: ['−1,2 > −0,75, pois 1,2 > 0,75.', 'Eles são iguais.', '−1,2 é positivo e −0,75 é negativo.', '−1,2 < −0,75, pois −1,2 está mais à esquerda na reta.'],
        correta: 3,
        res: 'Entre dois números negativos, é menor aquele que possui maior módulo e fica mais à esquerda do zero.'
      },
      {
        id: 'm26-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 60,
        q: 'A dízima periódica <strong>0,333…</strong> pertence ao conjunto dos números racionais (ℚ)?',
        alts: ['Não, pois tem infinitas casas decimais.', 'Não, pois só frações decimais pertencem a ℚ.', 'Sim, pois equivale à fração ' + F('1', '3') + '.', 'Apenas se arredondarmos para 0,3.'],
        correta: 2,
        res: 'Toda dízima periódica pode ser escrita como razão entre inteiros (0,333… = 1/3), logo pertence a ℚ.'
      },
      {
        id: 'm26-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 60,
        q: 'Qual alternativa apresenta os racionais <strong>−' + F('3', '4') + '</strong>, <strong>+0,5</strong>, <strong>−1,2</strong> e <strong>−' + F('1', '5') + '</strong> em <strong>ordem crescente</strong>?',
        svg: mkCards('Quatro cartões com números racionais', 'CONVERTA PARA DECIMAL E ORDENE', [
          { t: 'Cartão A', v: '−3/4', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'Cartão B', v: '+0,5', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669' },
          { t: 'Cartão C', v: '−1,2', bg: '#fef2f2', bd: '#fca5a5', tc: '#991b1b', vc: '#dc2626' },
          { t: 'Cartão D', v: '−1/5', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706' }
        ], 'Dica: −3/4 = −0,75 e −1/5 = −0,20'),
        alts: [
          '−1,2 < −' + F('3', '4') + ' < −' + F('1', '5') + ' < +0,5',
          '−' + F('1', '5') + ' < −' + F('3', '4') + ' < −1,2 < +0,5',
          '−1,2 < −' + F('1', '5') + ' < −' + F('3', '4') + ' < +0,5',
          '+0,5 < −' + F('1', '5') + ' < −' + F('3', '4') + ' < −1,2'
        ],
        correta: 0,
        res: 'Em decimal: −1,2 < −0,75 < −0,20 < +0,5, seguindo da esquerda para a direita na reta.'
      },
      {
        id: 'm26-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 90,
        q: 'Qual é a forma fracionária <strong>irredutível</strong> do número decimal <strong>−0,625</strong>?',
        alts: ['−' + F('625', '100'), '−' + F('3', '8'), '−' + F('6', '25'), '−' + F('5', '8')],
        correta: 3,
        res: '−0,625 = −625/1000; dividindo numerador e denominador por 125, obtemos −5/8.'
      },
      {
        id: 'm26-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 26–27', tempo: 90,
        q: 'Um número racional <strong>x</strong> satisfaz <strong>−2 < x < −1</strong> e tem módulo <strong>|x| = 1,4</strong>. Qual afirmação sobre <strong>x</strong> é necessariamente verdadeira?',
        alts: ['x pode ser +1,4 ou −1,4.', 'x = −1,4, pois deve ser negativo.', 'x = −0,4.', 'Não existe tal número em ℚ.'],
        correta: 1,
        res: 'Embora |+1,4| = |−1,4| = 1,4, apenas −1,4 está no intervalo entre −2 e −1.'
      }
    ]
  };

  // 2) Módulos 28 e 29 (Adição e subtração de números racionais)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-28-29'] = {
    titulo: 'Adição e subtração de números racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 28 e 29',
    moduloAnterior: 'Módulos 26 e 27',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 26 e 27',
      titulo: 'O Essencial: Introdução aos Números Racionais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 26 e 27: Introdução aos números racionais',
        'Números Racionais', 'Conjunto ℚ = { a/b | b ≠ 0 }',
        ['1. DEFINIÇÃO DE ℚ', 'Razão a/b entre inteiros', 'Denominador b nunca é 0'],
        ['2. INCLUSÃO', 'Todo inteiro é racional', 'ℕ ⊂ ℤ ⊂ ℚ (n = n/1)'],
        ['3. FRAÇÃO ↔ DECIMAL', 'Dividir numerador por den.', '−3/4 = −0,75 • 5/2 = +2,5'],
        ['4. RETA E DENSIDADE', 'Negativos à esquerda do 0', 'Infinitos racionais entre 2']
      ),
      pontos: [
        'Todo número escrito como <strong>' + F('a', 'b') + '</strong> (com <strong>b ≠ 0</strong>), decimal exato ou dízima periódica pertence a <strong>ℚ</strong>.',
        'Na reta numérica, <strong>ℕ ⊂ ℤ ⊂ ℚ</strong> e existem <strong>infinitos racionais</strong> entre dois valores quaisquer.',
        'Para comparar frações e decimais, converta tudo para a mesma forma; nos negativos, <strong>maior módulo = menor número</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm28-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 26–27', tempo: 30,
        q: 'Por que o número <strong>−7</strong> pertence ao conjunto <strong>ℚ</strong>?',
        alts: ['Porque todo negativo é fração própria.', 'Porque é uma dízima periódica.', 'Porque pode ser escrito como ' + F('−7', '1') + '.', 'Porque tem módulo menor que zero.'],
        correta: 2,
        res: 'Todo inteiro n equivale à fração n/1, logo −7 = −7/1 pertence a ℚ.'
      },
      {
        id: 'm28-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 26–27', tempo: 30,
        q: 'Qual fração <strong>NÃO</strong> representa um número racional?',
        alts: [F('5', '0'), F('0', '5'), '−' + F('5', '1'), F('−5', '−5')],
        correta: 0,
        res: 'A definição de ℚ exige denominador diferente de zero; 5/0 não é definida.'
      },
      {
        id: 'm28-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 26–27', tempo: 30,
        q: 'A fração <strong>' + F('5', '2') + '</strong> equivale a qual número decimal?',
        alts: ['0,25', '0,52', '5,2', '2,5'],
        correta: 3,
        res: 'Dividindo 5 por 2 obtemos exatamente 2,5.'
      },
      {
        id: 'm28-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 28–29', tempo: 30,
        q: 'Para somar frações com <strong>denominadores diferentes</strong>, qual deve ser o primeiro passo?',
        alts: ['Somar os numeradores e os denominadores.', 'Reduzi-las ao mesmo denominador (MMC).', 'Inverter a segunda fração.', 'Multiplicar os sinais por zero.'],
        correta: 1,
        res: 'Só podemos somar partes de mesmo tamanho; por isso calculamos frações equivalentes pelo MMC.'
      },
      {
        id: 'm28-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 26–27', tempo: 30,
        q: 'Na reta numérica, qual número está exatamente <strong>à mesma distância do zero</strong> que −' + F('3', '5') + '?',
        alts: ['−' + F('5', '3'), '+' + F('5', '3'), '+' + F('3', '5'), '0'],
        correta: 2,
        res: 'Dois números simétricos (opostos) têm mesmo módulo e sinais contrários: −3/5 e +3/5.'
      },
      {
        id: 'm28-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 26–27', tempo: 60,
        q: 'Qual alternativa apresenta a comparação <strong>correta</strong>?',
        alts: ['−' + F('1', '2') + ' > −' + F('3', '4'), '−' + F('1', '2') + ' < −' + F('3', '4'), '−0,5 = −' + F('3', '4'), '+0,25 < −0,1'],
        correta: 0,
        res: '−1/2 = −0,5 fica à direita de −3/4 = −0,75 na reta numérica, portanto −1/2 > −3/4.'
      },
      {
        id: 'm28-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 26–27', tempo: 60,
        q: 'Quantas unidades separam os pontos <strong>−0,5</strong> e <strong>+1,5</strong> na reta numérica?',
        svg: mkReta('Reta numérica com pontos em −0,5 e +1,5', -2, 2, 2, [
          { v: -0.5, lbl: 'A', cor: '#dc2626' },
          { v: 1.5, lbl: 'B', cor: '#2563eb' }
        ], [{ de: -0.5, ate: 1.5, h: 40, cor: '#059669', txt: 'distância = ?' }]),
        alts: ['1 unidade', '1,5 unidade', '2,5 unidades', '2 unidades'],
        correta: 3,
        res: 'De −0,5 até 0 há 0,5 unidade e de 0 até +1,5 há 1,5 unidade: 0,5 + 1,5 = 2 unidades.'
      },
      {
        id: 'm28-a08', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 28–29', tempo: 60,
        q: 'Na expressão <strong>(−' + F('3', '4') + ') − (−' + F('1', '2') + ')</strong>, ao eliminar os parênteses, o termo <strong>−(−' + F('1', '2') + ')</strong> se transforma em:',
        alts: ['−' + F('1', '2'), '+' + F('1', '2'), '−' + F('2', '1'), '0'],
        correta: 1,
        res: 'A regra de sinais de ℤ vale em ℚ: o oposto de um número negativo é positivo, logo −(−1/2) = +1/2.'
      }
    ],

    fechamento: [
      {
        id: 'm28-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Ao somar <strong>' + F('2', '7') + ' + ' + F('3', '7') + '</strong>, por que o denominador continua sendo <strong>7</strong>?',
        alts: ['Porque apenas juntamos partes de mesmo tamanho (sétimos).', 'Porque o MMC de 7 e 7 é 14.', 'Porque 7 é número primo.', 'Porque somamos 7 − 7 + 7.'],
        correta: 0,
        res: 'Com denominadores iguais, o tamanho da fatia não muda: 2 sétimos + 3 sétimos = 5 sétimos.'
      },
      {
        id: 'm28-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Um estudante escreveu que <strong>' + F('1', '2') + ' + ' + F('1', '3') + ' = ' + F('2', '5') + '</strong>. Onde está o erro?',
        alts: ['Esqueceu de inverter a segunda fração.', 'Não simplificou 2/5.', 'Usou regra de sinais errada.', 'Somou os denominadores em vez de reduzi-los ao MMC (6).'],
        correta: 3,
        res: '1/2 + 1/3 = 3/6 + 2/6 = 5/6 (que é 0,833…); 2/5 = 0,4 é até menor que 1/2!'
      },
      {
        id: 'm28-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Quanto vale <strong>(−' + F('3', '4') + ') − (−' + F('1', '2') + ')</strong>?',
        alts: ['−' + F('5', '4'), '−' + F('1', '4'), '+' + F('1', '4'), '+' + F('5', '4')],
        correta: 1,
        res: 'Eliminando os parênteses: −3/4 + 1/2 = −3/4 + 2/4 = −1/4.'
      },
      {
        id: 'm28-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Qual é o <strong>menor denominador comum (MMC)</strong> para somar frações com denominadores <strong>3, 6 e 4</strong>?',
        alts: ['6', '24', '12', '18'],
        correta: 2,
        res: '12 é o menor múltiplo positivo comum a 3, 6 e 4.'
      },
      {
        id: 'm28-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'Observe a barra: somar a parte azul (<strong>' + F('1', '2') + '</strong>) com a verde (<strong>' + F('1', '4') + '</strong>) equivale a:',
        svg: mkBarra('Barra dividida em 4 quartos: 2 quartos azuis e 1 quarto verde', 'SOMA VISUAL: 1/2 + 1/4', [
          { n: 2, bg: '#93c5fd', fg: '#1e3a8a', txt: '1/2 = 2/4' },
          { n: 1, bg: '#6ee7b7', fg: '#065f46', txt: '1/4' },
          { n: 1, bg: '#f1f5f9', fg: '#64748b', txt: '' }
        ], 'Cada bloco tracejado representa 1/4 do inteiro'),
        alts: ['2 sextos (' + F('2', '6') + ')', '1 quarto (' + F('1', '4') + ')', '1 inteiro', '3 quartos (' + F('3', '4') + ')'],
        correta: 3,
        res: 'Como 1/2 equivale a 2/4, a união de 2/4 + 1/4 ocupa exatamente 3/4 da barra.'
      },
      {
        id: 'm28-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 30,
        q: 'O resultado da soma <strong>(−2,4) + (+1,9)</strong> é:',
        alts: ['−0,5', '+0,5', '−4,3', '+4,3'],
        correta: 0,
        res: 'Sinais diferentes: subtraímos os módulos (2,4 − 1,9 = 0,5) e mantemos o sinal do maior módulo (−).'
      },
      {
        id: 'm28-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'Qual é o resultado da soma de dois números racionais <strong>opostos</strong> quaisquer, como <strong>(−' + F('5', '8') + ') + (+' + F('5', '8') + ')</strong>?',
        alts: ['+1', '−1', '0', '+' + F('10', '8')],
        correta: 2,
        res: 'Números opostos se anulam na adição: (−a) + (+a) = 0 para todo racional a.'
      },
      {
        id: 'm28-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'Calcule na forma irredutível: <strong>(−' + F('2', '3') + ') + (+' + F('5', '6') + ') − (+' + F('1', '4') + ')</strong>.',
        alts: ['+' + F('1', '12'), '−' + F('1', '12'), '−' + F('11', '12'), '+' + F('5', '12')],
        correta: 1,
        res: 'Com MMC(3, 6, 4) = 12: (−8 + 10 − 3)/12 = −1/12.'
      },
      {
        id: 'm28-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'Na adição e subtração de números decimais exatos, por que alinhamos <strong>vírgula embaixo de vírgula</strong>?',
        alts: ['Apenas por estética no caderno.', 'Para deixar os números mais curtos.', 'Para multiplicar sem precisar de MMC.', 'Para somar unidades com unidades, décimos com décimos e centésimos com centésimos.'],
        correta: 3,
        res: 'O alinhamento pela vírgula garante que somemos apenas algarismos da mesma ordem decimal.'
      },
      {
        id: 'm28-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 60,
        q: 'O saldo inicial de uma conta era <strong>−R$ 15,50</strong>. Após um depósito de <strong>R$ 40,25</strong> e um débito de <strong>R$ 12,75</strong>, o novo saldo é:',
        alts: ['+R$ 12,00', '−R$ 12,00', '+R$ 37,50', '+R$ 24,75'],
        correta: 0,
        res: '−15,50 + 40,25 = +24,75; depois 24,75 − 12,75 = +R$ 12,00.'
      },
      {
        id: 'm28-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 90,
        q: 'Calcule o valor da expressão <strong>1,5 − ' + F('3', '4') + ' + (−' + F('1', '2') + ')</strong>.',
        alts: ['−' + F('1', '4'), '+' + F('1', '4'), '+' + F('3', '4'), '+1,25'],
        correta: 1,
        res: 'Em decimais: 1,50 − 0,75 − 0,50 = +0,25 = +1/4.'
      },
      {
        id: 'm28-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 28–29', tempo: 90,
        q: 'Se <strong>x</strong> é um racional negativo e <strong>y</strong> é um racional positivo com <strong>|x| > |y|</strong>, qual é obrigatoriamente o sinal de <strong>x + y</strong>?',
        alts: ['Sempre positivo.', 'Sempre igual a zero.', 'Sempre negativo.', 'Depende do denominador.'],
        correta: 2,
        res: 'Na soma de sinais opostos prevalece o sinal do número de maior módulo; como |x| > |y|, x + y < 0.'
      }
    ]
  };

  // 3) Módulo 30 (Situações-problema com racionais I)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-30'] = {
    titulo: 'Situações-problema com racionais (I)',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulo 30',
    moduloAnterior: 'Módulos 28 e 29',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 28 e 29',
      titulo: 'O Essencial: Adição e Subtração em ℚ',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 28 e 29: Adição e subtração de números racionais',
        'Soma e Subtração em ℚ', 'Frações e decimais com sinais',
        ['1. MESMO DENOMINADOR', 'Mantém o denominador', 'Soma/subtrai numeradores'],
        ['2. DENOM. DIFERENTES', 'Calcula o MMC', 'Cria frações equivalentes'],
        ['3. REGRA DE SINAIS', 'Igual à de ℤ', '−(−a/b) = +a/b'],
        ['4. SIMPLIFIQUE SEMPRE', 'Entregue forma irredutível', 'Ou use decimais exatos']
      ),
      pontos: [
        'Com denominadores distintos, <strong>nunca some os denominadores</strong>: reduza primeiro ao <strong>MMC</strong>.',
        'A eliminação de parênteses em <strong>ℚ</strong> segue a mesma regra de sinais de <strong>ℤ</strong>.',
        'No resultado final, <strong>simplifique a fração</strong> até a forma irredutível (ou confira em decimal).'
      ]
    },

    abertura: [
      {
        id: 'm30-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Para calcular <strong>' + F('1', '3') + ' + ' + F('2', '5') + '</strong>, qual denominador comum devemos usar?',
        alts: ['8', '15', '10', '3'],
        correta: 1,
        res: 'Como 3 e 5 são primos entre si, MMC(3, 5) = 3 · 5 = 15.'
      },
      {
        id: 'm30-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Em uma expressão com frações, qual sinal resulta de <strong>+(−' + F('4', '9') + ')</strong>?',
        alts: ['+' + F('4', '9'), '0', '+' + F('9', '4'), '−' + F('4', '9')],
        correta: 3,
        res: 'O sinal de + antes dos parênteses mantém o sinal interno: +(−4/9) = −4/9.'
      },
      {
        id: 'm30-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Quanto é <strong>' + F('5', '8') + ' − ' + F('1', '8') + '</strong> na forma irredutível?',
        alts: [F('1', '2'), F('4', '16'), F('6', '8'), F('1', '4')],
        correta: 0,
        res: '5/8 − 1/8 = 4/8; dividindo numerador e denominador por 4, obtemos 1/2.'
      },
      {
        id: 'm30-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 30', tempo: 30,
        q: 'Quando somamos frações que representam partes de um <strong>mesmo todo</strong>, que número representa o inteiro completo?',
        alts: ['0', '100 (sem %)', '1', 'O numerador'],
        correta: 2,
        res: 'O todo completo é a unidade 1 (como 8/8, 15/15 ou 100/100).'
      },
      {
        id: 'm30-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 30,
        q: 'Por que <strong>' + F('1', '4') + ' = ' + F('2', '8') + '</strong> são chamadas de frações equivalentes?',
        alts: ['Porque têm o mesmo numerador.', 'Porque representam exatamente a mesma quantidade.', 'Porque ambas são negativas.', 'Porque somam 1 inteiro.'],
        correta: 1,
        res: 'Multiplicar numerador e denominador por 2 não altera o valor da razão: ambas valem 0,25.'
      },
      {
        id: 'm30-a06', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 30', tempo: 60,
        q: 'Antes de somar <strong>' + F('1', '2') + ' h</strong> com <strong>15 min</strong>, o que é indispensável fazer?',
        alts: ['Somar 1 + 15.', 'Dividir por 100.', 'Descartar a fração.', 'Colocar as duas medidas na mesma unidade (ambas em h ou em min).'],
        correta: 3,
        res: 'Não podemos somar unidades diferentes: 1/2 h = 30 min, logo 30 + 15 = 45 min (ou 3/4 h).'
      },
      {
        id: 'm30-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 60,
        q: 'Calcule <strong>' + F('1', '3') + ' + ' + F('2', '5') + '</strong>.',
        alts: [F('3', '8'), F('2', '15'), F('11', '15'), F('7', '15')],
        correta: 2,
        res: 'MMC(3, 5) = 15: 5/15 + 6/15 = 11/15.'
      },
      {
        id: 'm30-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 28–29', tempo: 60,
        q: 'Qual alternativa mostra uma forma correta de estimar que <strong>' + F('3', '4') + ' + ' + F('1', '3') + '</strong> é <strong>maior que 1</strong>?',
        alts: ['3/4 = 0,75 e 1/3 ≈ 0,33; como 0,75 + 0,33 > 1, a soma passa de 1 inteiro.', 'Porque 3 + 1 = 4.', 'Porque o denominador é 12.', 'Porque ambas são frações maiores que 1.'],
        correta: 0,
        res: 'Para completar 1 a partir de 3/4 falta apenas 1/4; como 1/3 > 1/4, a soma ultrapassa 1.'
      }
    ],

    fechamento: [
      {
        id: 'm30-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 30,
        q: 'Se uma tarefa já está <strong>' + F('5', '8') + '</strong> concluída, como calculamos a fração que <strong>falta</strong> para terminar?',
        alts: ['Somando 1 + 5/8.', 'Multiplicando 5/8 por 8.', 'Dividindo 5 por 8.', 'Subtraindo 1 − 5/8 (= 8/8 − 5/8).'],
        correta: 3,
        res: 'O complemento para o inteiro completo é sempre 1 − parte concluída: 8/8 − 5/8 = 3/8.'
      },
      {
        id: 'm30-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 30,
        q: 'Observe a barra da viagem: foram percorridos <strong>' + F('3', '8') + '</strong> e depois <strong>' + F('1', '4') + '</strong> (= ' + F('2', '8') + '). Que fração da viagem ainda <strong>falta</strong>?',
        svg: mkBarra('Barra com 8 partes iguais: 3 oitavos azuis, 2 oitavos verdes e 3 oitavos livres', 'PERCURSO DE VIAGEM', [
          { n: 3, bg: '#93c5fd', fg: '#1e3a8a', txt: '3/8' },
          { n: 2, bg: '#6ee7b7', fg: '#065f46', txt: '1/4 (2/8)' },
          { n: 3, bg: '#fef3c7', fg: '#92400e', txt: 'falta ?' }
        ], 'O inteiro completo corresponde a 8/8'),
        alts: [F('3', '8'), F('5', '8'), F('1', '8'), F('4', '8')],
        correta: 0,
        res: 'Já foram percorridos 3/8 + 2/8 = 5/8; faltam 8/8 − 5/8 = 3/8 da viagem.'
      },
      {
        id: 'm30-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 30,
        q: 'Quanto é <strong>' + F('1', '2') + ' hora + ' + F('1', '4') + ' hora</strong> em minutos?',
        alts: ['30 min', '60 min', '45 min', '75 min'],
        correta: 2,
        res: '1/2 h + 1/4 h = 3/4 h; como 1/4 h = 15 min, 3 · 15 = 45 min.'
      },
      {
        id: 'm30-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 30,
        q: 'Para saber quanto sobrou de um salário após vários gastos em frações do <strong>mesmo</strong> salário, qual estratégia funciona?',
        alts: ['Multiplicar todas as frações gastas.', 'Somar as frações gastas e subtrair de 1.', 'Subtrair os denominadores de 1.', 'Dividir cada fração por 2.'],
        correta: 1,
        res: 'Como todas se referem ao mesmo todo, o restante é 1 − (gasto 1 + gasto 2 + …).'
      },
      {
        id: 'm30-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 30,
        q: 'Em uma receita vão <strong>0,75 L</strong> de leite e <strong>0,25 L</strong> de creme. O volume total desses líquidos é:',
        alts: ['1 L exato.', '0,100 L.', '1,5 L.', '0,50 L.'],
        correta: 0,
        res: '0,75 + 0,25 = 1,00 L (ou 3/4 + 1/4 = 4/4 = 1 inteiro).'
      },
      {
        id: 'm30-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 30,
        q: 'Lucas gastou <strong>' + F('1', '3') + '</strong> da mesada em transporte e <strong>' + F('2', '5') + '</strong> em alimentação. Que fração da mesada <strong>sobrou</strong>?',
        alts: [F('11', '15'), F('1', '15'), F('2', '15'), F('4', '15')],
        correta: 3,
        res: 'Gasto total: 1/3 + 2/5 = 5/15 + 6/15 = 11/15. Sobrou: 15/15 − 11/15 = 4/15.'
      },
      {
        id: 'm30-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 60,
        q: 'Uma caixa d’água estava com <strong>' + F('2', '3') + '</strong> de água. Um vazamento retirou <strong>' + F('1', '2') + '</strong> da capacidade total. Como verificar rapidamente se sobrou pouca água?',
        alts: ['Somando 2/3 + 1/2.', 'Observando que 2/3 − 1/2 = 4/6 − 3/6 = 1/6 (menos que a metade).', 'Dizendo que sobrou 1/1.', 'Invertendo 2/3 para 3/2.'],
        correta: 1,
        res: 'Reduzindo a sextos: 4/6 − 3/6 = 1/6, o que confirma que restou apenas uma pequena fração.'
      },
      {
        id: 'm30-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 60,
        q: 'Um tanque tinha <strong>' + F('7', '10') + '</strong> de combustível. Gastaram-se <strong>' + F('2', '5') + '</strong> e depois colocaram <strong>' + F('1', '2') + '</strong> da capacidade. Com que fração o tanque ficou?',
        alts: [F('3', '10'), F('1', '2'), F('4', '5'), F('9', '10')],
        correta: 2,
        res: 'Em décimos: 7/10 − 4/10 + 5/10 = 8/10 = 4/5 da capacidade.'
      },
      {
        id: 'm30-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 60,
        q: 'Um aluno afirmou que leu <strong>' + F('3', '5') + '</strong> de um livro ontem e <strong>' + F('1', '2') + '</strong> do mesmo livro hoje. Por que essa afirmação é <strong>impossível</strong>?',
        alts: ['Porque 3/5 + 1/2 = 11/10, que é maior que 1 livro inteiro.', 'Porque não se pode somar quintos com meios.', 'Porque 3/5 é negativo.', 'Porque o MMC de 5 e 2 não existe.'],
        correta: 0,
        res: '6/10 + 5/10 = 11/10 > 1; não se pode ler mais de 100% do mesmo livro uma única vez.'
      },
      {
        id: 'm30-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 60,
        q: 'Uma temperatura caiu <strong>2,6 °C</strong> pela manhã e depois subiu <strong>4,1 °C</strong> à tarde. Qual foi a variação líquida do período?',
        alts: ['−6,7 °C', '+6,7 °C', '−1,5 °C', '+1,5 °C'],
        correta: 3,
        res: 'Variação líquida: −2,6 + 4,1 = +1,5 °C (saldo positivo de subida).'
      },
      {
        id: 'm30-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 90,
        q: 'Em uma escola, <strong>' + F('1', '4') + '</strong> dos alunos pratica vôlei, <strong>' + F('1', '3') + '</strong> pratica futebol e <strong>' + F('1', '6') + '</strong> pratica natação (sem repetições). Que fração <strong>não</strong> pratica nenhuma dessas três?',
        alts: [F('1', '6'), F('3', '4'), F('1', '4'), F('1', '12')],
        correta: 2,
        res: 'MMC(4, 3, 6) = 12: 3/12 + 4/12 + 2/12 = 9/12 = 3/4. Logo falta 1 − 3/4 = 1/4.'
      },
      {
        id: 'm30-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 30', tempo: 90,
        q: 'Em uma pesquisa, <strong>' + F('1', '2') + '</strong> escolheu A e <strong>' + F('1', '3') + '</strong> escolheu B. Qual é a condição para que o restante (<strong>' + F('1', '6') + '</strong>) represente exatamente quem não escolheu nem A nem B?',
        alts: ['Todos os participantes devem ter menos de 12 anos.', 'Os grupos A e B não podem ter pessoas em comum (votos exclusivos).', 'A deve ter menos votos que B.', 'A pesquisa deve ter exatamente 6 pessoas.'],
        correta: 1,
        res: 'Só podemos somar diretamente 1/2 + 1/3 = 5/6 se ninguém tiver votado nas duas opções ao mesmo tempo.'
      }
    ]
  };

  // =========================================================================
  // CAPÍTULO 7 — NÚMEROS RACIONAIS (II)
  // =========================================================================

  // 4) Módulos 31 e 32 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-31-32'] = {
    titulo: 'Multiplicação de números racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 31 e 32',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm31-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Na multiplicação de duas frações com denominadores diferentes, é necessário calcular o <strong>MMC</strong>?',
        alts: ['Sim, sempre antes de multiplicar.', 'Apenas se as frações forem negativas.', 'Não; multiplicamos numerador por numerador e denominador por denominador.', 'Sim, mas apenas no resultado final.'],
        correta: 2,
        res: 'Diferente da soma, o produto segue diretamente (a/b) · (c/d) = (a · c)/(b · d), sem MMC.'
      },
      {
        id: 'm31-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Qual é o sinal do produto de <strong>duas frações negativas</strong>?',
        alts: ['Positivo (+).', 'Negativo (−).', 'Sempre zero.', 'Depende do maior denominador.'],
        correta: 0,
        res: 'A regra de sinais de ℤ vale em ℚ: (−) · (−) = + (sinais iguais dão resultado positivo).'
      },
      {
        id: 'm31-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Usando cancelamento cruzado, quanto vale <strong>' + F('4', '9') + ' · ' + F('3', '8') + '</strong>?',
        alts: [F('7', '17'), F('1', '3'), F('12', '72'), F('1', '6')],
        correta: 3,
        res: 'Simplificando 4 com 8 (÷4 → 1 e 2) e 3 com 9 (÷3 → 1 e 3): (1/3) · (1/2) = 1/6.'
      },
      {
        id: 'm31-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Qual é a principal vantagem da <strong>técnica do cancelamento</strong> antes de multiplicar frações?',
        alts: ['Trocar a multiplicação por adição.', 'Operar com números menores e já obter a fração irredutível.', 'Eliminar os sinais negativos.', 'Aumentar o denominador final.'],
        correta: 1,
        res: 'Dividir um numerador e um denominador por um fator comum antes do produto evita contas grandes.'
      },
      {
        id: 'm31-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Qual é o <strong>elemento neutro</strong> da multiplicação no conjunto ℚ?',
        alts: ['0', '−1', '+1', F('1', '2')],
        correta: 2,
        res: 'Qualquer número racional multiplicado por +1 mantém o próprio valor: a · 1 = a.'
      },
      {
        id: 'm31-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Calcule o produto <strong>(−' + F('5', '12') + ') · (+' + F('8', '15') + ')</strong> na forma irredutível.',
        alts: ['−' + F('2', '9'), '+' + F('2', '9'), '−' + F('40', '180'), '−' + F('1', '9')],
        correta: 0,
        res: 'Sinal (−). Cancelando 5 com 15 (1 e 3) e 8 com 12 (2 e 3): −(1 · 2)/(3 · 3) = −2/9.'
      },
      {
        id: 'm31-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Ao multiplicar um número positivo por uma fração própria positiva (entre <strong>0 e 1</strong>), como <strong>' + F('1', '2') + '</strong>, o resultado fica:',
        svg: mkBarra('Barra mostrando metade de 2/3 resultando em 1/3', 'IDEIA DE PRODUTO: 1/2 × 2/3', [
          { n: 1, bg: '#60a5fa', fg: '#1e3a8a', txt: '1/3' },
          { n: 1, bg: '#dbeafe', fg: '#1d4ed8', txt: '1/3' },
          { n: 1, bg: '#f1f5f9', fg: '#94a3b8', txt: 'fora' }
        ], 'Metade de dois terços é apenas um terço'),
        alts: ['Sempre maior que o número inicial.', 'Sempre igual a zero.', 'Sempre negativo.', 'Menor que o número inicial.'],
        correta: 3,
        res: 'Multiplicar por um fator entre 0 e 1 toma apenas uma parte do valor original, reduzindo-o.'
      },
      {
        id: 'm31-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Qual é o valor de <strong>(−0,4) · (−2,5)</strong>?',
        alts: ['−1', '+1', '+10', '−0,1'],
        correta: 1,
        res: 'Sinais iguais → positivo. 4 · 25 = 100; com 2 casas decimais, temos +1,00 = +1.'
      },
      {
        id: 'm31-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Em um produto com <strong>três frações negativas</strong> e <strong>uma positiva</strong> (todas não nulas), qual será o sinal final?',
        alts: ['Negativo (−), pois há quantidade ímpar de fatores negativos.', 'Positivo (+), pois há quatro frações.', 'Sempre zero.', 'Positivo (+), pois existe uma fração positiva.'],
        correta: 0,
        res: 'Cada par de sinais (−) vira (+); com 3 negativos (ímpar), sobra um sinal (−).'
      },
      {
        id: 'm31-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Calcule <strong>' + F('7', '10') + ' · (−' + F('5', '14') + ') · (−' + F('4', '3') + ')</strong>.',
        alts: ['−' + F('1', '3'), '+' + F('2', '3'), '+' + F('1', '3'), '+' + F('140', '420')],
        correta: 2,
        res: 'Dois sinais (−) dão (+). Cancelando 7/14 (1/2), 5/10 (1/2) e 4 com 2·2 (1): +(1 · 1)/(1 · 3) = +1/3.'
      },
      {
        id: 'm31-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 90,
        q: 'Simplifique o produto <strong>(1 − ' + F('1', '2') + ') · (1 − ' + F('1', '3') + ') · (1 − ' + F('1', '4') + ') · (1 − ' + F('1', '5') + ')</strong>.',
        alts: [F('1', '4'), F('4', '5'), F('1', '120'), F('1', '5')],
        correta: 3,
        res: 'Transformando em frações: (1/2)·(2/3)·(3/4)·(4/5); cancelando em cadeia, resta apenas 1/5.'
      },
      {
        id: 'm31-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 31–32', tempo: 90,
        q: 'Um aluno multiplicou <strong>' + F('3', '5') + ' · ' + F('2', '3') + '</strong> e cancelou o <strong>3</strong> com o <strong>3</strong>, escrevendo <strong>' + F('2', '5') + '</strong>. Por que ele NÃO pode cancelar dois números ambos no <strong>numerador</strong>?',
        alts: ['Porque 3 é um número primo.', 'Porque cancelar equivale a dividir numerador e denominador pelo mesmo fator comum.', 'Porque o cancelamento só vale para números pares.', 'Porque a resposta precisa ser negativa.'],
        correta: 1,
        res: 'Dividir em cima e embaixo pelo mesmo número preserva a fração; dividir dois numeradores altera o valor.'
      }
    ]
  };

  // 5) Módulos 33 e 34 (Divisão de números racionais)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-33-34'] = {
    titulo: 'Divisão de números racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 33 e 34',
    moduloAnterior: 'Módulos 31 e 32',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 31 e 32',
      titulo: 'O Essencial: Multiplicação de Racionais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 31 e 32: Multiplicação de números racionais',
        'Multiplicação em ℚ', 'Produto direto e cancelamento',
        ['1. SEM MMC', 'Numerador × numerador', 'Denominador × denominador'],
        ['2. REGRA DE SINAIS', 'Sinais iguais → (+)', 'Sinais diferentes → (−)'],
        ['3. CANCELAMENTO', 'Simplifica antes de calc.', 'Um em cima, um embaixo'],
        ['4. PROPRIEDADES', 'Neutro = +1 • Zero anula', 'Fator entre 0 e 1 reduz']
      ),
      pontos: [
        'Na multiplicação de frações <strong>não há MMC</strong>: multiplique em linha reta (<strong>' + F('a · c', 'b · d') + '</strong>).',
        'Use o <strong>cancelamento cruzado</strong> (um numerador com um denominador) para facilitar as contas.',
        'Valem as mesmas regras de sinais de <strong>ℤ</strong>: quantidade par de (−) dá <strong>+</strong>; ímpar dá <strong>−</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm33-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Qual é o sinal do produto <strong>(−' + F('2', '7') + ') · (+' + F('3', '5') + ')</strong>?',
        alts: ['Negativo (−).', 'Positivo (+).', 'Zero.', 'Depende do MMC.'],
        correta: 0,
        res: 'Sinais diferentes na multiplicação produzem resultado negativo: (−) · (+) = −.'
      },
      {
        id: 'm33-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Na multiplicação <strong>' + F('6', '7') + ' · ' + F('7', '6') + '</strong>, qual é o resultado?',
        alts: ['0', F('13', '13'), '−1', '+1'],
        correta: 3,
        res: 'Cancelando 6 com 6 e 7 com 7, sobra 1/1 = +1 (esse é o conceito de número inverso!).'
      },
      {
        id: 'm33-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Calcule <strong>' + F('2', '3') + ' · ' + F('9', '4') + '</strong> na forma irredutível.',
        alts: [F('18', '12'), F('3', '2'), F('2', '3'), F('11', '7')],
        correta: 1,
        res: 'Cancelando 2 com 4 (1 e 2) e 9 com 3 (3 e 1): (1 · 3)/(1 · 2) = 3/2.'
      },
      {
        id: 'm33-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 33–34', tempo: 30,
        q: 'O <strong>inverso</strong> de um número racional não nulo deve ter qual propriedade quando multiplicado pelo número original?',
        alts: ['Produto igual a 0.', 'Produto igual a −1.', 'Produto igual a +1.', 'Soma igual a 0.'],
        correta: 2,
        res: 'Dois números são inversos (recíprocos) quando seu produto é o elemento neutro +1.'
      },
      {
        id: 'm33-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Qual é o valor de <strong>0 · (−' + F('11', '13') + ')</strong>?',
        alts: ['0', '−' + F('11', '13'), '+' + F('11', '13'), '−1'],
        correta: 0,
        res: 'Todo número multiplicado por zero resulta em zero (elemento nulo da multiplicação).'
      },
      {
        id: 'm33-a06', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 33–34', tempo: 60,
        q: 'Qual número racional é o <strong>único</strong> que NÃO possui inverso (recíproco)?',
        alts: ['+1', '−1', F('1', '2'), '0'],
        correta: 3,
        res: 'Nenhum número multiplicado por 0 dá +1, e não podemos escrever 1/0.'
      },
      {
        id: 'm33-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 31–32', tempo: 60,
        q: 'Calcule <strong>(−' + F('3', '5') + ') · (−' + F('10', '9') + ')</strong>.',
        alts: ['−' + F('2', '3'), '+' + F('2', '3'), '+' + F('3', '2'), '−' + F('30', '45')],
        correta: 1,
        res: 'Sinais iguais → (+). Cancelando 3 com 9 (1 e 3) e 10 com 5 (2 e 1): +2/3.'
      },
      {
        id: 'm33-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 31–32', tempo: 60,
        q: 'A afirmação <strong>“oposto e inverso significam a mesma coisa”</strong> está:',
        alts: ['Correta para frações.', 'Correta para negativos.', 'Falsa: oposto troca o sinal (soma 0) e inverso inverte a fração (produto +1).', 'Correta apenas para o número 2.'],
        correta: 2,
        res: 'Exemplo com −3/5: o oposto é +3/5, enquanto o inverso é −5/3.'
      }
    ],

    fechamento: [
      {
        id: 'm33-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Qual é o <strong>inverso (recíproco)</strong> de <strong>−' + F('3', '5') + '</strong>?',
        alts: ['+' + F('5', '3'), '−' + F('5', '3'), '+' + F('3', '5'), '0'],
        correta: 1,
        res: 'O inverso mantém o sinal! Como (−3/5) · (−5/3) = +1, o inverso é −5/3.'
      },
      {
        id: 'm33-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Para dividir uma fração pela outra, mantemos a primeira e fazemos o quê com a segunda?',
        alts: ['Somamos com a segunda.', 'Subtraímos a segunda.', 'Invertemos o sinal da primeira.', 'Multiplicamos pelo inverso da segunda.'],
        correta: 3,
        res: 'A regra fundamental é (a/b) ÷ (c/d) = (a/b) · (d/c), desde que c ≠ 0.'
      },
      {
        id: 'm33-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Calcule <strong>' + F('3', '4') + ' ÷ ' + F('9', '8') + '</strong> na forma irredutível.',
        alts: [F('2', '3'), F('27', '32'), F('3', '2'), F('1', '3')],
        correta: 0,
        res: '(3/4) · (8/9): cancelando 3/9 (1/3) e 8/4 (2/1), obtemos 2/3.'
      },
      {
        id: 'm33-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Qual é o sinal da divisão <strong>(−' + F('7', '8') + ') ÷ (−' + F('14', '12') + ')</strong>?',
        alts: ['Negativo (−).', 'Zero.', 'Positivo (+).', 'Indefinido.'],
        correta: 2,
        res: 'A regra de sinais da divisão é igual à da multiplicação: (−) ÷ (−) = +.'
      },
      {
        id: 'm33-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Quais são os únicos números racionais que são <strong>iguais ao seu próprio inverso</strong>?',
        alts: ['0 e 1', '+1 e −1', '2 e 1/2', 'Apenas o 0'],
        correta: 1,
        res: 'Pois (+1) · (+1) = +1 e (−1) · (−1) = +1; nenhum outro racional satisfaz a = 1/a.'
      },
      {
        id: 'm33-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Calcule o quociente <strong>(−' + F('7', '8') + ') ÷ (−' + F('14', '12') + ')</strong>.',
        alts: ['−' + F('3', '4'), '+' + F('4', '3'), '−' + F('4', '3'), '+' + F('3', '4')],
        correta: 3,
        res: '+(7/8) · (12/14): cancelando 7/14 (1/2) e 12/8 (3/2), obtemos +3/4.'
      },
      {
        id: 'm33-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'Por que dividir um número positivo por <strong>' + F('1', '2') + '</strong> resulta no <strong>dobro</strong> dele?',
        svg: mkCards('Comparação visual de divisão por meio', 'DIVIDIR POR 1/2 = MULTIPLICAR POR 2', [
          { t: 'Exemplo', v: '3 ÷ 1/2', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8', fs: 15 },
          { t: 'Inverso', v: '3 × 2', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 15 },
          { t: 'Resultado', v: '6 metades', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#b45309', fs: 14 }
        ], 'Em cada inteiro cabem exatamente 2 metades'),
        alts: ['Porque o inverso de 1/2 é 2 (em cada inteiro cabem duas metades).', 'Porque sempre somamos 2 na divisão.', 'Porque 1/2 é negativo.', 'Porque a divisão é sempre maior que a soma.'],
        correta: 0,
        res: 'Dividir por 1/2 pergunta quantas metades cabem no valor; e multiplicar pelo inverso de 1/2 é multiplicar por 2.'
      },
      {
        id: 'm33-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'Qual é o valor de <strong>(−1,2) ÷ (+0,4)</strong>?',
        alts: ['+3', '−0,3', '−3', '−0,48'],
        correta: 2,
        res: 'Multiplicando dividendo e divisor por 10: (−12) ÷ (+4) = −3.'
      },
      {
        id: 'm33-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'A divisão no conjunto dos números racionais é <strong>comutativa</strong> (ou seja, a ÷ b = b ÷ a)?',
        alts: ['Sim, sempre.', 'Apenas para negativos.', 'Sim, quando usamos MMC.', 'Não; trocar a ordem inverte o quociente (ex.: 4 ÷ 2 ≠ 2 ÷ 4).'],
        correta: 3,
        res: '4 ÷ 2 = 2, mas 2 ÷ 4 = 1/2; portanto, a ordem importa na divisão.'
      },
      {
        id: 'm33-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'Qual é o quociente de <strong>(−' + F('5', '6') + ') ÷ (+5)</strong>?',
        alts: ['−' + F('25', '6'), '−' + F('1', '6'), '+' + F('1', '6'), '−6'],
        correta: 1,
        res: '(−5/6) · (1/5): cancelando o 5, resta −1/6.'
      },
      {
        id: 'm33-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 90,
        q: 'Calcule o valor da fração composta <strong>' + F(F('2', '3'), F('4', '9')) + '</strong>.',
        alts: [F('3', '2'), F('8', '27'), F('2', '3'), F('6', '4')],
        correta: 0,
        res: 'A barra principal representa divisão: (2/3) ÷ (4/9) = (2/3) · (9/4) = 18/12 = 3/2.'
      },
      {
        id: 'm33-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 33–34', tempo: 90,
        q: 'Qual é o inverso da soma <strong>' + F('1', '2') + ' + ' + F('1', '3') + '</strong>?',
        alts: ['5', F('5', '6'), F('6', '5'), F('2', '5')],
        correta: 2,
        res: 'Primeiro somamos: 1/2 + 1/3 = 5/6. Depois invertemos o resultado: 6/5.'
      }
    ]
  };

  // 6) Módulo 35 (Situações-problema com racionais II)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-35'] = {
    titulo: 'Situações-problema com racionais (II)',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulo 35',
    moduloAnterior: 'Módulos 33 e 34',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 33 e 34',
      titulo: 'O Essencial: Divisão de Números Racionais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 33 e 34: Divisão de números racionais',
        'Divisão em ℚ', 'Inverso e regra prática',
        ['1. NÚMERO INVERSO', 'Produto igual a +1', 'Mantém o mesmo sinal!'],
        ['2. REGRA PRÁTICA', 'Mantém a 1ª fração', 'Multiplica pelo inverso da 2ª'],
        ['3. EXCEÇÃO DO ZERO', 'Zero NÃO tem inverso', 'Não se divide por 0'],
        ['4. ORDEM E SINAIS', 'Divisão não é comutativa', 'Sinais iguais (+) • Dif. (−)']
      ),
      pontos: [
        'O <strong>inverso</strong> de <strong>−' + F('3', '5') + '</strong> é <strong>−' + F('5', '3') + '</strong> (troca posições, mantém o sinal!).',
        'Para dividir frações: <strong>' + F('a', 'b') + ' ÷ ' + F('c', 'd') + ' = ' + F('a', 'b') + ' · ' + F('d', 'c') + '</strong>, com c ≠ 0.',
        'Após inverter a 2ª fração, use <strong>cancelamento cruzado</strong> e simplifique sempre.'
      ]
    },

    abertura: [
      {
        id: 'm35-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Qual é o inverso do número inteiro <strong>+4</strong>?',
        alts: ['−4', '+4', '−' + F('1', '4'), '+' + F('1', '4')],
        correta: 3,
        res: 'Como +4 = +4/1, seu inverso é +1/4 (pois 4 · 1/4 = +1).'
      },
      {
        id: 'm35-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Para calcular <strong>' + F('9', '2') + ' ÷ ' + F('3', '8') + '</strong>, qual multiplicação equivalente escrevemos?',
        alts: [F('2', '9') + ' · ' + F('3', '8'), F('9', '2') + ' · ' + F('8', '3'), F('2', '9') + ' · ' + F('8', '3'), F('9', '2') + ' · ' + F('3', '8')],
        correta: 1,
        res: 'Mantemos a primeira fração (9/2) e multiplicamos pelo inverso da segunda (8/3).'
      },
      {
        id: 'm35-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Calcule <strong>3 ÷ ' + F('1', '5') + '</strong>.',
        alts: [F('3', '5'), F('1', '15'), '15', '8'],
        correta: 2,
        res: 'Multiplicar pelo inverso de 1/5: 3 · 5 = 15.'
      },
      {
        id: 'm35-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 35', tempo: 30,
        q: 'Em um problema, a expressão <strong>“' + F('2', '3') + ' DE ' + F('3', '4') + '”</strong> (fração de uma fração) traduz-se em qual operação?',
        alts: ['Multiplicação.', 'Adição.', 'Subtração.', 'Divisão.'],
        correta: 0,
        res: 'A preposição “de” entre frações indica multiplicação: (2/3) · (3/4) = 1/2.'
      },
      {
        id: 'm35-a05', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 35', tempo: 30,
        q: 'Quando um problema pergunta <strong>“quantos copos de ' + F('1', '4') + ' L cabem em uma jarra de 2 L?”</strong>, qual operação resolve?',
        alts: ['Adição.', 'Multiplicação.', 'Subtração.', 'Divisão (total ÷ tamanho do copo).'],
        correta: 3,
        res: 'Repartir um total em porções iguais usa divisão: 2 ÷ (1/4) = 8 copos.'
      },
      {
        id: 'm35-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 33–34', tempo: 60,
        q: 'Qual é o sinal de <strong>(−' + F('4', '7') + ') ÷ (+' + F('2', '7') + ')</strong>?',
        alts: ['Positivo (+).', 'Negativo (−).', 'Zero.', 'Indefinido.'],
        correta: 1,
        res: 'Sinais diferentes na divisão geram quociente negativo: (−4/7) · (7/2) = −2.'
      },
      {
        id: 'm35-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 33–34', tempo: 60,
        q: 'Calcule <strong>' + F('5', '6') + ' ÷ ' + F('10', '9') + '</strong> na forma irredutível.',
        alts: [F('3', '4'), F('4', '3'), F('50', '54'), F('25', '27')],
        correta: 0,
        res: '(5/6) · (9/10): cancelando 5/10 (1/2) e 9/6 (3/2), obtemos 3/4.'
      },
      {
        id: 'm35-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 33–34', tempo: 60,
        q: 'Dividir um número positivo por uma fração entre <strong>0 e 1</strong> (ex.: <strong>' + F('3', '4') + '</strong>) faz o resultado ficar:',
        alts: ['Menor que o dividendo.', 'Sempre negativo.', 'Maior que o dividendo.', 'Igual a zero.'],
        correta: 2,
        res: 'Como cada porção é menor que 1 inteiro, cabem mais porções do que o valor numérico inicial.'
      }
    ],

    fechamento: [
      {
        id: 'm35-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 30,
        q: 'Em um terreno, <strong>' + F('3', '4') + '</strong> são jardim, e <strong>' + F('2', '3') + '</strong> desse jardim têm grama. Qual conta encontra a fração do terreno com grama?',
        alts: [F('2', '3') + ' · ' + F('3', '4'), F('2', '3') + ' + ' + F('3', '4'), F('3', '4') + ' − ' + F('2', '3'), F('3', '4') + ' ÷ ' + F('2', '3')],
        correta: 0,
        res: 'É fração de uma fração (“2/3 de 3/4”), resolvida pela multiplicação: (2/3) · (3/4) = 1/2.'
      },
      {
        id: 'm35-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 30,
        q: 'Quantos frascos de <strong>' + F('1', '5') + ' L</strong> podem ser enchidos totalmente com <strong>3 L</strong> de perfume?',
        alts: ['6 frascos', '8 frascos', '15 frascos', '5 frascos'],
        correta: 2,
        res: '3 ÷ (1/5) = 3 · 5 = 15 frascos (5 frascos por litro).'
      },
      {
        id: 'm35-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 30,
        q: 'Um galão contém <strong>' + F('9', '2') + ' L</strong> de suco. Quantos copos de <strong>' + F('3', '8') + ' L</strong> podem ser enchidos?',
        alts: ['6 copos', '9 copos', '16 copos', '12 copos'],
        correta: 3,
        res: '(9/2) ÷ (3/8) = (9/2) · (8/3) = 3 · 4 = 12 copos.'
      },
      {
        id: 'm35-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 30,
        q: 'Se uma receita pede <strong>' + F('3', '4') + '</strong> de xícara e você vai fazer apenas <strong>metade da receita</strong>, qual operação usar?',
        alts: ['Somar 1/2 + 3/4.', 'Multiplicar 1/2 · 3/4.', 'Subtrair 3/4 − 1/2.', 'Dividir 1/2 ÷ 3/4.'],
        correta: 1,
        res: 'Metade de 3/4 é (1/2) · (3/4) = 3/8 de xícara.'
      },
      {
        id: 'm35-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 30,
        q: 'Observe a repartição de uma fita de <strong>2 m</strong> em pedaços de <strong>' + F('1', '2') + ' m</strong>. A imagem confirma que o resultado é:',
        svg: mkBarra('Barra de 2 metros dividida em 4 pedaços de meio metro', 'FITA DE 2 m EM PEDAÇOS DE 1/2 m', [
          { n: 1, bg: '#93c5fd', fg: '#1e3a8a', txt: '1/2 m' },
          { n: 1, bg: '#bfdbfe', fg: '#1e3a8a', txt: '1/2 m' },
          { n: 1, bg: '#6ee7b7', fg: '#065f46', txt: '1/2 m' },
          { n: 1, bg: '#a7f3d0', fg: '#065f46', txt: '1/2 m' }
        ], '2 ÷ 1/2 = 2 × 2 = 4 pedaços'),
        alts: ['1 pedaço', '2 pedaços', '4 pedaços', '8 pedaços'],
        correta: 2,
        res: 'Dividindo 2 m em metades, obtemos 2 ÷ (1/2) = 4 pedaços.'
      },
      {
        id: 'm35-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 30,
        q: 'Qual é o valor de <strong>' + F('2', '3') + '</strong> de <strong>' + F('3', '4') + '</strong>?',
        alts: [F('1', '2'), F('5', '7'), F('6', '7'), F('8', '9')],
        correta: 0,
        res: '(2/3) · (3/4): cancelando o 3 e simplificando 2/4, obtemos 1/2.'
      },
      {
        id: 'm35-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 60,
        q: 'Em um problema de repartição, a resposta encontrada para “número de garrafas cheias” foi <strong>5,7</strong>. O que significa a parte decimal <strong>0,7</strong>?',
        alts: ['Que existem 7 garrafas a mais.', 'Que faltam 5 garrafas.', 'Que a conta está errada.', 'Que enchem 5 garrafas completas e sobra líquido para 7/10 de outra garrafa.'],
        correta: 3,
        res: 'Na interpretação contextual, 5 garrafas ficam cheias e 0,7 é uma fração incompleta de garrafa.'
      },
      {
        id: 'm35-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 60,
        q: 'Um pacote com <strong>2,4 kg</strong> de café será dividido em embalagens de <strong>0,3 kg</strong>. Quantas embalagens serão formadas?',
        alts: ['6 embalagens', '8 embalagens', '12 embalagens', '7 embalagens'],
        correta: 1,
        res: '2,4 ÷ 0,3 = 24 ÷ 3 = 8 embalagens.'
      },
      {
        id: 'm35-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 60,
        q: 'Uma parede tem <strong>' + F('5', '6') + '</strong> pintados de azul, e <strong>' + F('1', '2') + '</strong> do <strong>restante</strong> será pintado de branco. Qual fração representa esse <strong>restante</strong>?',
        alts: [F('1', '6'), F('5', '12'), F('1', '2'), F('1', '12')],
        correta: 0,
        res: 'Antes de calcular 1/2 do restante, achamos o restante: 1 − 5/6 = 1/6 (depois 1/2 de 1/6 = 1/12).'
      },
      {
        id: 'm35-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 60,
        q: 'Um ciclista consome <strong>' + F('2', '5') + '</strong> da água de sua garrafa na 1ª hora e <strong>' + F('1', '2') + '</strong> do que <strong>sobrou</strong> na 2ª hora. Que fração da garrafa total ele bebeu na 2ª hora?',
        alts: [F('1', '5'), F('1', '2'), F('3', '10'), F('7', '10')],
        correta: 2,
        res: 'Sobrou 1 − 2/5 = 3/5. Na 2ª hora bebeu (1/2) · (3/5) = 3/10 do total.'
      },
      {
        id: 'm35-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 90,
        q: 'Quantas tábuas de <strong>' + F('3', '4') + ' m</strong> podem ser cortadas de uma viga de <strong>6 m</strong> sem desperdiçar nada?',
        alts: ['6 tábuas', '8 tábuas', '4 tábuas', '9 tábuas'],
        correta: 1,
        res: '6 ÷ (3/4) = 6 · (4/3) = 24/3 = 8 tábuas exatas.'
      },
      {
        id: 'm35-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 35', tempo: 90,
        q: 'Qual é o erro conceitual em dizer que <strong>“desconto de ' + F('1', '2') + ' seguido de desconto de ' + F('1', '2') + ' deixa o produto de graça”</strong>?',
        alts: ['Descontos são sempre negativos.', 'Não se pode usar frações em preços.', 'Na segunda etapa, o desconto não pode ser de 1/2.', 'O segundo desconto incide sobre o valor restante (1/2), restando ainda 1/4 do preço.'],
        correta: 3,
        res: 'Após o 1º desconto sobra 1/2; tirando metade disso, resta (1/2) · (1/2) = 1/4 (25% do preço).'
      }
    ]
  };

  // =========================================================================
  // CAPÍTULO 8 — NÚMEROS RACIONAIS (III)
  // =========================================================================

  // 7) Módulos 36 e 37 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-36-37'] = {
    titulo: 'Fração de uma quantidade',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 36 e 37',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm36-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 30,
        q: 'Para calcular <strong>' + F('a', 'b') + '</strong> de um total <strong>N</strong>, o significado direto é:',
        alts: ['Somar a + b e multiplicar por N.', 'Dividir N por a e multiplicar por b.', 'Multiplicar N por b e dividir por a.', 'Dividir N em b partes iguais e tomar a dessas partes.'],
        correta: 3,
        res: '(a/b) de N = (N ÷ b) · a: o denominador diz em quantas partes dividir e o numerador quantas tomar.'
      },
      {
        id: 'm36-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 30,
        q: 'Quanto vale <strong>' + F('3', '5') + ' de 45</strong>?',
        alts: ['15', '27', '75', '9'],
        correta: 1,
        res: '(45 ÷ 5) · 3 = 9 · 3 = 27.'
      },
      {
        id: 'm36-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 30,
        q: 'No <strong>problema inverso</strong>, sabemos que <strong>' + F('2', '5') + '</strong> de um valor equivalem a <strong>18</strong>. Qual deve ser o primeiro passo para achar o total?',
        alts: ['Descobrir quanto vale 1/5 dividindo 18 por 2 (= 9).', 'Multiplicar 18 por 2.', 'Dividir 18 por 5.', 'Subtrair 5 − 2.'],
        correta: 0,
        res: 'Se 2 partes valem 18, cada parte (1/5) vale 18 ÷ 2 = 9; depois 5 · 9 = 45.'
      },
      {
        id: 'm36-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 30,
        q: 'Observe a barra: <strong>3 partes iguais</strong> de um percurso totalizam <strong>15 km</strong>. Quanto vale o percurso inteiro (7 partes)?',
        svg: mkBarra('Barra dividida em 7 partes iguais: 3 partes coloridas totalizando 15 km', 'TRAJETO: 3/7 EQUIVALEM A 15 km', [
          { n: 3, bg: '#60a5fa', fg: '#1e3a8a', txt: '3 partes = 15 km' },
          { n: 4, bg: '#f1f5f9', fg: '#475569', txt: '4 partes restantes' }
        ], 'Cada parte vale 15 ÷ 3 = 5 km'),
        alts: ['21 km', '45 km', '35 km', '20 km'],
        correta: 2,
        res: 'Cada parte (1/7) vale 15 ÷ 3 = 5 km; logo 7 partes = 7 · 5 = 35 km.'
      },
      {
        id: 'm36-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 30,
        q: 'Em uma turma de <strong>36 alunos</strong>, <strong>' + F('2', '3') + '</strong> usam ônibus escolar. Quantos alunos usam ônibus?',
        alts: ['12 alunos', '18 alunos', '27 alunos', '24 alunos'],
        correta: 3,
        res: '(36 ÷ 3) · 2 = 12 · 2 = 24 alunos.'
      },
      {
        id: 'm36-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 30,
        q: 'Se <strong>' + F('1', '4') + '</strong> de uma reserva financeira é <strong>R$ 200,00</strong>, o valor total da reserva é:',
        alts: ['R$ 50,00', 'R$ 800,00', 'R$ 400,00', 'R$ 250,00'],
        correta: 1,
        res: 'Se uma de 4 partes iguais vale 200, o inteiro (4/4) vale 4 · 200 = R$ 800,00.'
      },
      {
        id: 'm36-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 60,
        q: 'Qual alternativa diferencia corretamente <strong>problema direto</strong> e <strong>problema inverso</strong>?',
        alts: ['Não existe diferença entre os dois.', 'No direto sempre somamos frações.', 'No direto conhecemos o todo e achamos a parte; no inverso conhecemos a parte e achamos o todo.', 'No inverso a resposta é sempre menor que a parte.'],
        correta: 2,
        res: 'Direto: (a/b) · N = P. Inverso: P ÷ (a/b) = (P ÷ a) · b = N.'
      },
      {
        id: 'm36-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 60,
        q: 'Se <strong>' + F('2', '5') + '</strong> da capacidade de um reservatório correspondem a <strong>18 L</strong>, qual é a capacidade total?',
        alts: ['45 L', '36 L', '7,2 L', '90 L'],
        correta: 0,
        res: '1/5 vale 18 ÷ 2 = 9 L; logo o total (5/5) é 5 · 9 = 45 L.'
      },
      {
        id: 'm36-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 60,
        q: 'Calcular <strong>' + F('5', '4') + ' de R$ 80,00</strong> produz um valor <strong>maior</strong> que R$ 80,00 porque:',
        alts: ['O resultado sempre aumenta com frações.', '5/4 é uma fração imprópria (maior que 1 inteiro).', '80 é múltiplo de 4.', 'R$ 80,00 é um número par.'],
        correta: 1,
        res: '5/4 = 1,25 > 1; por isso (80 ÷ 4) · 5 = R$ 100,00 supera o todo original.'
      },
      {
        id: 'm36-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 60,
        q: 'Um livro tem <strong>120 páginas</strong>. Clara já leu <strong>' + F('3', '8') + '</strong>. Quantas páginas ainda <strong>faltam</strong> para terminar?',
        alts: ['45 páginas', '35 páginas', '60 páginas', '75 páginas'],
        correta: 3,
        res: 'Faltam 5/8: (120 ÷ 8) · 5 = 15 · 5 = 75 páginas (conferindo: 45 + 75 = 120).'
      },
      {
        id: 'm36-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 90,
        q: 'Após pagar <strong>' + F('2', '7') + '</strong> de uma dívida, ainda restam <strong>R$ 250,00</strong>. Qual era o valor <strong>total</strong> da dívida?',
        alts: ['R$ 350,00', 'R$ 875,00', 'R$ 500,00', 'R$ 300,00'],
        correta: 0,
        res: 'Os R$ 250,00 correspondem a 5/7 restantes: 1/7 = 250 ÷ 5 = 50; logo o total (7/7) é 7 · 50 = R$ 350,00.'
      },
      {
        id: 'm36-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 36–37', tempo: 90,
        q: 'Em um problema inverso, por que calcular <strong>' + F('a', 'b') + ' de P</strong> (em vez de dividir P por ' + F('a', 'b') + ') leva ao erro?',
        alts: ['Porque a/b não pode ser dividido.', 'Porque só funciona com decimais.', 'Porque multiplica uma fração menor que 1 sobre a parte, reduzindo em vez de reconstruir o todo.', 'Porque P nunca é inteiro.'],
        correta: 2,
        res: 'Para recuperar o inteiro a partir de uma fração própria P, dividimos por a/b (= multiplicar por b/a).'
      }
    ]
  };

  // 8) Módulos 38 e 39 (Potenciação de números racionais)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-38-39'] = {
    titulo: 'Potenciação de números racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 38 e 39',
    moduloAnterior: 'Módulos 36 e 37',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 36 e 37',
      titulo: 'O Essencial: Fração de uma Quantidade',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 36 e 37: Fração de uma quantidade',
        'Fração de Quantidade', 'Problema direto e inverso',
        ['1. PROBLEMA DIRETO', 'Achar a parte do todo N', '(a/b) de N = (N ÷ b) · a'],
        ['2. PROBLEMA INVERSO', 'Achar o todo pela parte P', 'Total = (P ÷ a) · b'],
        ['3. COMPLEMENTO', 'Restante = 1 − parte', 'Ligue a fração certa ao valor'],
        ['4. CONFERÊNCIA', 'Recalcule a/b do total', 'Deve voltar à parte P!']
      ),
      pontos: [
        '<strong>Direto:</strong> para calcular <strong>' + F('a', 'b') + '</strong> de N, divida por <strong>b</strong> e multiplique por <strong>a</strong>.',
        '<strong>Inverso:</strong> se <strong>' + F('a', 'b') + '</strong> valem P, ache 1 parte (<strong>P ÷ a</strong>) e multiplique por <strong>b</strong>.',
        'Sempre <strong>confira</strong>: se a resposta do total for 35, calcule <strong>' + F('3', '7') + '</strong> de 35 (= 15).'
      ]
    },

    abertura: [
      {
        id: 'm38-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 36–37', tempo: 30,
        q: 'Para calcular <strong>' + F('4', '9') + '</strong> de <strong>90</strong>, fazemos:',
        alts: ['(90 ÷ 4) · 9', '90 + 4 + 9', '(90 ÷ 9) · 4', '(90 · 9) ÷ 4'],
        correta: 2,
        res: 'Dividimos o total em 9 partes iguais (10) e tomamos 4 delas (40).'
      },
      {
        id: 'm38-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 36–37', tempo: 30,
        q: 'Se <strong>' + F('1', '5') + '</strong> de uma quantia é <strong>R$ 30,00</strong>, quanto é a quantia inteira?',
        alts: ['R$ 150,00', 'R$ 6,00', 'R$ 35,00', 'R$ 60,00'],
        correta: 0,
        res: '5 partes iguais de R$ 30,00 totalizam 5 · 30 = R$ 150,00.'
      },
      {
        id: 'm38-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 36–37', tempo: 30,
        q: 'Quanto é <strong>' + F('2', '3') + '</strong> de <strong>24</strong>?',
        alts: ['8', '16', '36', '12'],
        correta: 1,
        res: '(24 ÷ 3) · 2 = 8 · 2 = 16.'
      },
      {
        id: 'm38-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 38–39', tempo: 30,
        q: 'O que significa elevar uma fração <strong>(' + F('2', '3') + ')<sup>3</sup></strong> ao cubo?',
        alts: ['Multiplicar 2/3 por 3.', 'Somar 2/3 + 3.', 'Inverter a fração 3 vezes.', 'Multiplicar 2/3 por ela mesma 3 vezes: (2/3)·(2/3)·(2/3).'],
        correta: 3,
        res: 'Potenciação é multiplicação de fatores iguais: (a/b)ⁿ = aⁿ/bⁿ.'
      },
      {
        id: 'm38-a05', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 38–39', tempo: 30,
        q: 'Uma base <strong>negativa</strong> entre parênteses elevada a um <strong>expoente par</strong> resulta em um número:',
        alts: ['Sempre negativo.', 'Sempre zero.', 'Positivo (+).', 'Depende da fração.'],
        correta: 2,
        res: 'Cada par de fatores negativos gera (+); logo (−a/b)²ⁿ > 0.'
      },
      {
        id: 'm38-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 36–37', tempo: 60,
        q: 'Se <strong>' + F('3', '7') + '</strong> de uma prova têm <strong>15 km</strong>, por que o total é <strong>35 km</strong>?',
        alts: ['Porque 15 ÷ 3 = 5 km por sétimo e 7 · 5 = 35 km.', 'Porque 15 + 3 + 7 = 25.', 'Porque 3 · 7 = 21.', 'Porque 15 · 3 = 45.'],
        correta: 0,
        res: 'Encontramos o valor unitário (1/7 = 5 km) e multiplicamos pelas 7 partes.'
      },
      {
        id: 'm38-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 36–37', tempo: 60,
        q: 'Numa escola de <strong>200 alunos</strong>, <strong>' + F('3', '4') + '</strong> vão a pé. Quantos <strong>NÃO</strong> vão a pé?',
        alts: ['150 alunos', '100 alunos', '75 alunos', '50 alunos'],
        correta: 3,
        res: 'Não vão a pé 1/4 de 200 = 200 ÷ 4 = 50 alunos.'
      },
      {
        id: 'm38-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 36–37', tempo: 60,
        q: 'Calcular <strong>' + F('1', '2') + '</strong> de <strong>' + F('1', '2') + '</strong> equivale a qual potência?',
        alts: [F('1', '2') + ' · 2', '(' + F('1', '2') + ')<sup>2</sup>', '2<sup>2</sup>', '(' + F('1', '2') + ')<sup>0</sup>'],
        correta: 1,
        res: 'Multiplicar um número por ele mesmo é exatamente elevá-lo ao quadrado: (1/2)² = 1/4.'
      }
    ],

    fechamento: [
      {
        id: 'm38-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 30,
        q: 'Qual é o sinal de <strong>(−' + F('2', '3') + ')<sup>3</sup></strong>?',
        alts: ['Positivo (+), pois 2 é par.', 'Zero.', 'Negativo (−), pois o expoente 3 é ímpar.', 'Positivo (+), pois está entre parênteses.'],
        correta: 2,
        res: 'Base negativa com expoente ímpar resulta em potência negativa: (−2/3)³ = −8/27.'
      },
      {
        id: 'm38-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 30,
        q: 'Qual é o valor de <strong>(0,3)<sup>2</sup></strong>?',
        alts: ['0,09', '0,9', '0,6', '0,009'],
        correta: 0,
        res: '(3/10)² = 9/100 = 0,09 (1 casa decimal × expoente 2 = 2 casas decimais).'
      },
      {
        id: 'm38-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 30,
        q: 'Todo número racional <strong>não nulo</strong> elevado a <strong>0</strong> é igual a:',
        alts: ['0', '1', 'Ele mesmo.', '−1'],
        correta: 1,
        res: 'Por propriedade das potências, para todo a ≠ 0, temos a⁰ = 1.'
      },
      {
        id: 'm38-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 30,
        q: 'Um estudante escreveu <strong>(0,2)<sup>3</sup> = 0,6</strong>. Qual é o erro principal?',
        alts: ['O resultado deveria ser negativo.', 'Deveria somar 0,2 + 3.', 'Deveria ter 2 casas decimais.', 'Multiplicou a base pelo expoente em vez de calcular 0,2 · 0,2 · 0,2 = 0,008.'],
        correta: 3,
        res: '(0,2)³ = (2/10)³ = 8/1000 = 0,008 (3 casas decimais!).'
      },
      {
        id: 'm38-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 30,
        q: 'Qual alternativa mostra corretamente a <strong>regra dos parênteses</strong> na potenciação de frações?',
        alts: [
          '(' + F('a', 'b') + ')<sup>n</sup> = ' + F('a<sup>n</sup>', 'b<sup>n</sup>'),
          '(' + F('a', 'b') + ')<sup>n</sup> = ' + F('a<sup>n</sup>', 'b'),
          '(' + F('a', 'b') + ')<sup>n</sup> = ' + F('a · n', 'b · n'),
          '(' + F('a', 'b') + ')<sup>n</sup> = ' + F('a', 'b<sup>n</sup>')
        ],
        correta: 0,
        res: 'Os parênteses indicam que tanto o numerador quanto o denominador são elevados ao expoente n.'
      },
      {
        id: 'm38-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 30,
        q: 'Calcule <strong>(−' + F('3', '4') + ')<sup>2</sup></strong>.',
        alts: ['−' + F('9', '16'), '+' + F('6', '8'), '+' + F('9', '16'), '−' + F('9', '4')],
        correta: 2,
        res: 'Expoente par torna o resultado positivo: (−3)² / 4² = +9/16.'
      },
      {
        id: 'm38-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 60,
        q: 'Compare <strong>(−' + F('1', '2') + ')<sup>2</sup></strong> e <strong>−(' + F('1', '2') + ')<sup>2</sup></strong>:',
        svg: mkCards('Comparação de sinal com e sem parênteses', 'ATENÇÃO AOS PARÊNTESES', [
          { t: 'Com parênteses', v: '(−1/2)² = +1/4', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 13.5 },
          { t: 'Sem parênteses', v: '−(1/2)² = −1/4', bg: '#fef2f2', bd: '#fca5a5', tc: '#991b1b', vc: '#dc2626', fs: 13.5 }
        ], 'Os parênteses decidem se o sinal (−) entra na potência'),
        alts: ['Ambos valem +1/4.', 'O primeiro vale +1/4 e o segundo vale −1/4.', 'Ambos valem −1/4.', 'O primeiro vale −1/4 e o segundo vale +1/4.'],
        correta: 1,
        res: 'Em (−1/2)² o sinal está elevado ao quadrado; em −(1/2)² o sinal está fora da potência.'
      },
      {
        id: 'm38-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 60,
        q: 'Calcule o valor de <strong>(−' + F('2', '3') + ')<sup>3</sup> + (' + F('1', '3') + ')<sup>2</sup></strong>.',
        alts: ['−' + F('7', '27'), '+' + F('5', '27'), '−' + F('11', '27'), '−' + F('5', '27')],
        correta: 3,
        res: '−8/27 + 1/9 = −8/27 + 3/27 = −5/27.'
      },
      {
        id: 'm38-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 60,
        q: 'Quantas casas decimais terá a potência <strong>(0,02)<sup>3</sup></strong>?',
        alts: ['3 casas decimais.', '5 casas decimais.', '6 casas decimais (0,000008).', '2 casas decimais.'],
        correta: 2,
        res: 'Multiplicamos o número de casas (2) pelo expoente (3): 2 · 3 = 6 casas decimais.'
      },
      {
        id: 'm38-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 60,
        q: 'Reduzindo a uma só potência, quanto é <strong>(' + F('1', '2') + ')<sup>3</sup> · (' + F('1', '2') + ')<sup>2</sup></strong>?',
        alts: ['(' + F('1', '2') + ')<sup>5</sup>', '(' + F('1', '2') + ')<sup>6</sup>', '(' + F('1', '4') + ')<sup>5</sup>', '(' + F('1', '2') + ')<sup>1</sup>'],
        correta: 0,
        res: 'Multiplicação de potências de mesma base: conserva-se a base e somam-se os expoentes (3 + 2 = 5).'
      },
      {
        id: 'm38-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 90,
        q: 'Calcule o valor de <strong>(' + F('2', '5') + ')<sup>0</sup> + (−' + F('1', '2') + ')<sup>3</sup> + (0,5)<sup>2</sup></strong>.',
        alts: [F('5', '8'), F('7', '8'), F('3', '8'), F('9', '8')],
        correta: 3,
        res: '1 − 1/8 + 1/4 = 8/8 − 1/8 + 2/8 = 9/8.'
      },
      {
        id: 'm38-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 38–39', tempo: 90,
        q: 'Por que elevar uma fração própria positiva (como <strong>' + F('1', '2') + '</strong>) ao quadrado gera um resultado <strong>MENOR</strong> que a própria base?',
        alts: ['Porque todo quadrado é negativo.', 'Porque multiplicamos a base por um fator menor que 1, tomando apenas uma parte dela.', 'Porque o numerador diminui.', 'Porque o expoente 2 divide por 2.'],
        correta: 1,
        res: '(1/2)² = 1/2 de 1/2 = 1/4 < 1/2: potências de números entre 0 e 1 vão ficando menores!'
      }
    ]
  };

  // 9) Módulo 40 (Potência com expoente inteiro negativo)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-40'] = {
    titulo: 'Potência com expoente inteiro negativo',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulo 40',
    moduloAnterior: 'Módulos 38 e 39',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 38 e 39',
      titulo: 'O Essencial: Potenciação de Racionais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 38 e 39: Potenciação de números racionais',
        'Potenciação em ℚ', 'Frações e decimais',
        ['1. FRAÇÕES', 'Eleva cima e baixo', '(a/b)ⁿ = aⁿ / bⁿ'],
        ['2. DECIMAIS', 'Casas × expoente', '(0,3)² = 0,09 • (0,2)³ = 0,008'],
        ['3. PARIDADE DO EXP.', 'Base neg. + exp. par → +', 'Base neg. + exp. ímpar → −'],
        ['4. CASOS ESPECIAIS', 'a⁰ = 1 (para a ≠ 0)', 'Mesma base: · soma, ÷ subtrai']
      ),
      pontos: [
        'Com parênteses, eleve <strong>numerador e denominador</strong>: <strong>(' + F('a', 'b') + ')<sup>n</sup> = ' + F('a<sup>n</sup>', 'b<sup>n</sup>') + '</strong>.',
        'Nos decimais, o total de casas decimais é <strong>casas da base × expoente</strong>.',
        'Cuidado com <strong>(−1/2)² = +1/4</strong> vs. <strong>−(1/2)² = −1/4</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm40-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 38–39', tempo: 30,
        q: 'Qual é o valor de <strong>(−' + F('5', '7') + ')<sup>0</sup></strong>?',
        alts: ['0', '1', '−1', '−' + F('5', '7')],
        correta: 1,
        res: 'Todo racional não nulo elevado ao expoente zero vale 1.'
      },
      {
        id: 'm40-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 38–39', tempo: 30,
        q: 'Por que <strong>(0,2)<sup>2</sup></strong> tem <strong>2 casas decimais</strong> (0,04)?',
        alts: ['Porque 0,2 é fração própria.', 'Porque sempre dobramos o número.', 'Porque 0,2 tem 1 casa e 1 × 2 = 2 casas.', 'Porque o expoente é menor que 10.'],
        correta: 2,
        res: '(2/10)² = 4/100 = 0,04: 1 casa vezes expoente 2 dá 2 casas.'
      },
      {
        id: 'm40-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 38–39', tempo: 30,
        q: 'Calcule <strong>(' + F('3', '5') + ')<sup>2</sup></strong>.',
        alts: [F('9', '25'), F('6', '10'), F('9', '5'), F('3', '25')],
        correta: 0,
        res: 'Elevamos numerador e denominador: 3² / 5² = 9/25.'
      },
      {
        id: 'm40-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 40', tempo: 30,
        q: 'Na divisão <strong>10<sup>2</sup> ÷ 10<sup>3</sup></strong>, pela propriedade de subtrair expoentes, obtemos:',
        alts: ['10<sup>5</sup>', '10<sup>1</sup>', '10<sup>0</sup>', '10<sup>−1</sup>'],
        correta: 3,
        res: '2 − 3 = −1, e como 100/1000 = 1/10, descobrimos que 10⁻¹ = 1/10 = 0,1!'
      },
      {
        id: 'm40-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 38–39', tempo: 30,
        q: 'Qual é o sinal de <strong>(−' + F('1', '3') + ')<sup>4</sup></strong>?',
        alts: ['Negativo (−).', 'Positivo (+).', 'Zero.', 'Indefinido.'],
        correta: 1,
        res: 'Base negativa com expoente par (4) resulta em número positivo (+1/81).'
      },
      {
        id: 'm40-a06', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 40', tempo: 60,
        q: 'O expoente <strong>negativo</strong> em <strong>2<sup>−3</sup></strong> transforma o resultado em um número negativo?',
        alts: ['Sim, vale −8.', 'Sim, vale −6.', 'Não! Ele inverte a base: 1/2³ = 1/8 (positivo).', 'Depende se o expoente é par.'],
        correta: 2,
        res: 'Expoente negativo significa inversão da base, nunca troca de sinal do resultado.'
      },
      {
        id: 'm40-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 38–39', tempo: 60,
        q: 'Simplifique <strong>(−2)<sup>3</sup> + (−2)<sup>2</sup></strong>.',
        alts: ['+12', '−12', '+4', '−4'],
        correta: 3,
        res: '(−2)³ = −8 e (−2)² = +4; logo −8 + 4 = −4.'
      },
      {
        id: 'm40-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 38–39', tempo: 60,
        q: 'Na sequência <strong>10<sup>2</sup> = 100 → 10<sup>1</sup> = 10 → 10<sup>0</sup> = 1</strong>, qual operação gera o próximo termo <strong>10<sup>−1</sup></strong>?',
        alts: ['Dividir por 10 (obtendo 0,1).', 'Subtrair 10.', 'Multiplicar por −1.', 'Multiplicar por 10.'],
        correta: 0,
        res: 'Diminuir 1 no expoente equivale a dividir por 10: 1 ÷ 10 = 1/10 = 0,1.'
      }
    ],

    fechamento: [
      {
        id: 'm40-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 30,
        q: 'O que faz um <strong>expoente inteiro negativo</strong> com uma fração não nula <strong>(' + F('a', 'b') + ')<sup>−n</sup></strong>?',
        alts: ['Inverte a base e troca o sinal do expoente: (' + F('b', 'a') + ')<sup>n</sup>.', 'Torna o resultado negativo.', 'Multiplica a fração por −n.', 'Zera o denominador.'],
        correta: 0,
        res: 'A definição garante que (a/b)⁻ⁿ = (b/a)ⁿ, para todo a, b ≠ 0.'
      },
      {
        id: 'm40-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 30,
        q: 'Qual é o valor de <strong>10<sup>−3</sup></strong> na forma decimal?',
        alts: ['−1 000', '−0,003', '0,03', '0,001'],
        correta: 3,
        res: '10⁻³ = 1/1000 = 0,001 (3 casas decimais após a vírgula).'
      },
      {
        id: 'm40-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 30,
        q: 'Qual é o <strong>erro mais comum</strong> ao calcular <strong>4<sup>−1</sup></strong>?',
        alts: ['Escrever 1/4.', 'Escrever 0,25.', 'Escrever −4 (achando que o resultado fica negativo).', 'Escrever (1/4)¹.'],
        correta: 2,
        res: '4⁻¹ é o inverso de 4 (+1/4 = 0,25), nunca −4.'
      },
      {
        id: 'm40-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 30,
        q: 'Observe o padrão das potências de 10 abaixo. O expoente <strong>−n</strong> indica:',
        svg: mkCards('Escala de potências negativas de 10', 'POTÊNCIAS NEGATIVAS DE 10', [
          { t: '10⁻¹', v: '0,1', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8', fs: 16 },
          { t: '10⁻²', v: '0,01', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 16 },
          { t: '10⁻³', v: '0,001', bg: '#f5f3ff', bd: '#c4b5fd', tc: '#5b21b6', vc: '#7c3aed', fs: 15 }
        ], 'O valor absoluto de −n conta as casas decimais'),
        alts: ['O número de zeros à direita do 1.', 'Exatamente n casas decimais após a vírgula.', 'Que o número é menor que zero.', 'Que multiplicamos por 10n.'],
        correta: 1,
        res: '10⁻ⁿ = 1/10ⁿ possui exatamente n casas decimais após a vírgula.'
      },
      {
        id: 'm40-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 30,
        q: 'Qual potência de base inteira corresponde a <strong>' + F('1', '9') + '</strong>?',
        alts: ['9<sup>−2</sup>', '3<sup>2</sup>', '−3<sup>2</sup>', '3<sup>−2</sup>'],
        correta: 3,
        res: 'Como 9 = 3², temos 1/9 = 1/3² = 3⁻².'
      },
      {
        id: 'm40-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 30,
        q: 'Calcule <strong>(' + F('2', '3') + ')<sup>−2</sup></strong>.',
        alts: [F('9', '4'), '−' + F('4', '9'), F('4', '9'), '−' + F('9', '4')],
        correta: 0,
        res: 'Inverte-se a base e troca-se o sinal do expoente: (3/2)² = 9/4.'
      },
      {
        id: 'm40-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 60,
        q: 'Qual é o sinal de <strong>(−' + F('1', '2') + ')<sup>−3</sup></strong>?',
        alts: ['Positivo (+8), pois o expoente é negativo.', 'Positivo (+1/8).', 'Negativo (−8), pois a base continua negativa e −3 é ímpar.', 'Zero.'],
        correta: 2,
        res: 'Inverter a base não muda o sinal dela: (−2)³ = −8.'
      },
      {
        id: 'm40-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 60,
        q: 'Calcule o valor de <strong>(' + F('2', '5') + ')<sup>−2</sup> + 4<sup>−1</sup></strong>.',
        alts: [F('26', '2'), F('13', '2'), F('5', '2'), F('21', '4')],
        correta: 1,
        res: '(5/2)² + 1/4 = 25/4 + 1/4 = 26/4 = 13/2 (ou 6,5).'
      },
      {
        id: 'm40-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 60,
        q: 'Por que <strong>0<sup>−1</sup></strong> NÃO é definido no conjunto dos números racionais?',
        alts: ['Porque equivaleria a 1/0, e divisão por zero não existe.', 'Porque 0 é par.', 'Porque daria um número negativo.', 'Porque 0⁻¹ = 0.'],
        correta: 0,
        res: 'Expoente negativo inverte a base; como o zero não tem inverso, 0⁻ⁿ não existe.'
      },
      {
        id: 'm40-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 60,
        q: 'Escreva <strong>0,0001</strong> como uma potência de base <strong>10</strong>.',
        alts: ['10<sup>−3</sup>', '10<sup>−5</sup>', '10<sup>4</sup>', '10<sup>−4</sup>'],
        correta: 3,
        res: 'Há 4 casas decimais após a vírgula: 0,0001 = 1/10000 = 10⁻⁴.'
      },
      {
        id: 'm40-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 90,
        q: 'Reduza a uma só potência e calcule: <strong>2<sup>−5</sup> · 2<sup>7</sup> · 2<sup>−1</sup></strong>.',
        alts: ['1', '4', '2', F('1', '2')],
        correta: 2,
        res: 'Somando os expoentes: −5 + 7 + (−1) = +1; logo 2¹ = 2.'
      },
      {
        id: 'm40-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 40', tempo: 90,
        q: 'Comparando <strong>10<sup>−5</sup></strong> e <strong>10<sup>−2</sup></strong>, qual é <strong>maior</strong> e por quê?',
        alts: ['10⁻⁵ é maior, pois 5 > 2.', '10⁻² é maior (0,01 > 0,00001), pois está mais longe de zero à direita.', 'São iguais.', 'Ambos são negativos, logo 10⁻² > 10⁻⁵.'],
        correta: 1,
        res: 'Ambos são positivos! Como 0,01 é mil vezes maior que 0,00001, temos 10⁻² > 10⁻⁵.'
      }
    ]
  };

  // =========================================================================
  // CAPÍTULO 9 — NÚMEROS RACIONAIS (IV)
  // =========================================================================

  // 10) Módulos 41 e 42 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-41-42'] = {
    titulo: 'Notação científica',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 41 e 42',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm41-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Na notação científica <strong>a · 10<sup>n</sup></strong>, qual intervalo deve respeitar a mantissa <strong>a</strong>?',
        alts: ['0 < a < 1', '1 ≤ a < 10', '10 ≤ a < 100', 'Qualquer inteiro positivo'],
        correta: 1,
        res: 'A forma padronizada exige exatamente um algarismo não nulo (de 1 a 9) antes da vírgula: 1 ≤ a < 10.'
      },
      {
        id: 'm41-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Qual dos números abaixo está escrito <strong>corretamente</strong> em notação científica?',
        alts: ['45 · 10<sup>3</sup>', '0,45 · 10<sup>5</sup>', '4,5 · 10<sup>0,5</sup>', '4,5 · 10<sup>4</sup>'],
        correta: 3,
        res: 'Apenas 4,5 · 10⁴ respeita simultaneamente 1 ≤ 4,5 < 10 e expoente inteiro n ∈ ℤ.'
      },
      {
        id: 'm41-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Como se escreve o número <strong>380 000</strong> em notação científica?',
        alts: ['3,8 · 10<sup>5</sup>', '38 · 10<sup>4</sup>', '3,8 · 10<sup>−5</sup>', '0,38 · 10<sup>6</sup>'],
        correta: 0,
        res: 'A vírgula anda 5 casas para a esquerda até chegar após o 3: 3,8 · 10⁵.'
      },
      {
        id: 'm41-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Um número positivo muito pequeno, como o diâmetro de uma célula (<strong>0,000025 m</strong>), tem expoente de 10:',
        alts: ['Sempre positivo.', 'Sempre igual a zero.', 'Negativo (pois está entre 0 e 1).', 'Fracionário.'],
        correta: 2,
        res: 'Números entre 0 e 1 exigem deslocar a vírgula para a direita, gerando expoente negativo (2,5 · 10⁻⁵).'
      },
      {
        id: 'm41-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Observe os cartões de escala abaixo. Qual deles representa o <strong>maior</strong> valor?',
        svg: mkCards('Comparação de números em notação científica', 'ORDEM DE GRANDEZA', [
          { t: 'Microscópico', v: '5,2 · 10⁻⁴', bg: '#f5f3ff', bd: '#c4b5fd', tc: '#5b21b6', vc: '#7c3aed', fs: 14.5 },
          { t: 'Intermediário', v: '3,8 · 10⁵', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8', fs: 14.5 },
          { t: 'Astronômico', v: '5,97 · 10⁹', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 14.5 }
        ], 'Compare primeiro o expoente da potência de 10'),
        alts: ['5,2 · 10<sup>−4</sup>', '5,97 · 10<sup>9</sup>', '3,8 · 10<sup>5</sup>', 'Todos têm a mesma ordem.'],
        correta: 1,
        res: 'Como 9 > 5 > −4, o maior expoente (10⁹) indica o maior valor (bilhões).'
      },
      {
        id: 'm41-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Escreva <strong>0,00052</strong> em notação científica.',
        alts: ['5,2 · 10<sup>4</sup>', '52 · 10<sup>−5</sup>', '0,52 · 10<sup>−3</sup>', '5,2 · 10<sup>−4</sup>'],
        correta: 3,
        res: 'A vírgula desloca 4 casas para a direita até formar 5,2, portanto 5,2 · 10⁻⁴.'
      },
      {
        id: 'm41-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Ao transformar <strong>5 970 000 000</strong> em notação científica, por que escrevemos <strong>5,97 · 10<sup>9</sup></strong> e não <strong>5,97 · 10<sup>7</sup></strong>?',
        alts: ['Porque a vírgula salta 9 casas para a esquerda (os 7 zeros mais o 7 e o 9).', 'Porque o número tem 9 zeros.', 'Porque sempre somamos 2 ao expoente.', 'Porque 5,97 tem 2 algarismos após a vírgula.'],
        correta: 0,
        res: 'Contamos todas as casas após o primeiro algarismo (5): 9, 7 e mais 7 zeros = 9 casas.'
      },
      {
        id: 'm41-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Passe <strong>7,4 · 10<sup>−3</sup></strong> para a forma decimal usual.',
        alts: ['7 400', '0,074', '0,0074', '−0,0074'],
        correta: 2,
        res: 'Expoente −3 move a vírgula 3 casas para a esquerda: 0,0074.'
      },
      {
        id: 'm41-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Comparando <strong>9,1 · 10<sup>6</sup></strong> e <strong>1,2 · 10<sup>7</sup></strong>, qual número é <strong>maior</strong>?',
        alts: ['9,1 · 10<sup>6</sup>, pois 9,1 > 1,2.', '1,2 · 10<sup>7</sup>, pois o expoente 7 é maior que 6.', 'São iguais.', 'Não é possível comparar sem calculadora.'],
        correta: 1,
        res: '1,2 · 10⁷ = 12 000 000, enquanto 9,1 · 10⁶ = 9 100 000; o expoente decide primeiro!'
      },
      {
        id: 'm41-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Ajuste o número <strong>32 · 10<sup>5</sup></strong> para a forma padrão de notação científica.',
        alts: ['3,2 · 10<sup>4</sup>', '3,2 · 10<sup>5</sup>', '0,32 · 10<sup>7</sup>', '3,2 · 10<sup>6</sup>'],
        correta: 3,
        res: 'Dividimos a mantissa por 10 (32 → 3,2), então compensamos multiplicando a potência por 10 (10⁵ → 10⁶).'
      },
      {
        id: 'm41-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 90,
        q: 'Calcule e escreva em notação científica: <strong>(3 · 10<sup>4</sup>) · (4 · 10<sup>−2</sup>)</strong>.',
        alts: ['1,2 · 10<sup>3</sup>', '12 · 10<sup>2</sup>', '1,2 · 10<sup>2</sup>', '7 · 10<sup>2</sup>'],
        correta: 0,
        res: '(3 · 4) · 10⁴⁻² = 12 · 10² = 1,2 · 10³.'
      },
      {
        id: 'm41-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 41–42', tempo: 90,
        q: 'Um aluno ajustou <strong>0,045 · 10<sup>−3</sup></strong> para <strong>4,5 · 10<sup>−1</sup></strong>. Por que o expoente <strong>−1</strong> está errado?',
        alts: ['Porque a notação científica não aceita expoente negativo.', 'Porque 4,5 é maior que 10.', 'Porque multiplicar 0,045 por 100 exige compensar dividindo 10⁻³ por 100 (10⁻⁵, não 10⁻¹).', 'Porque deveria somar 4,5 com 3.'],
        correta: 2,
        res: 'Ao aumentar a mantissa 2 casas (×10²), devemos diminuir 2 no expoente: −3 − 2 = −5 → 4,5 · 10⁻⁵.'
      }
    ]
  };

  // 11) Módulos 43 e 44 (Radiciação de números racionais)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-43-44'] = {
    titulo: 'Radiciação de números racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 43 e 44',
    moduloAnterior: 'Módulos 41 e 42',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 41 e 42',
      titulo: 'O Essencial: Notação Científica',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 41 e 42: Notação científica',
        'Notação Científica', 'Escalas extremas: a · 10ⁿ',
        ['1. FORMA PADRÃO', 'Mantissa: 1 ≤ a < 10', 'Só 1 algarismo (1–9) antes'],
        ['2. NÚMEROS GRANDES', 'Vírgula vai p/ esquerda', 'Expoente positivo (+)'],
        ['3. NÚMEROS PEQUENOS', 'Vírgula vai p/ direita', 'Expoente negativo (−)'],
        ['4. COMPENSAÇÃO', '32 · 10⁵ = 3,2 · 10⁶', 'Compare 1º o expoente!']
      ),
      pontos: [
        'Em <strong>a · 10<sup>n</sup></strong>, a mantissa respeita <strong>1 ≤ a < 10</strong> e o expoente <strong>n</strong> é inteiro.',
        'Grandezas ≥ 10 usam expoente <strong>positivo</strong>; grandezas entre 0 e 1 usam expoente <strong>negativo</strong>.',
        'Para comparar números em notação científica, olhe <strong>primeiro o expoente</strong> da potência de 10.'
      ]
    },

    abertura: [
      {
        id: 'm43-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Qual condição a mantissa <strong>a</strong> deve cumprir em <strong>a · 10<sup>n</sup></strong>?',
        alts: ['1 ≤ a < 10', '0 < a ≤ 10', 'a > 10', 'a < 0'],
        correta: 0,
        res: 'A mantissa tem sempre exatamente um algarismo de 1 a 9 antes da vírgula.'
      },
      {
        id: 'm43-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'O número <strong>0,000025</strong> em notação científica tem expoente:',
        alts: ['+5', '+6', '−5', '−4'],
        correta: 2,
        res: 'A vírgula avança 5 casas para a direita até formar 2,5: 2,5 · 10⁻⁵.'
      },
      {
        id: 'm43-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Escreva <strong>6 000 000</strong> em notação científica.',
        alts: ['6 · 10<sup>5</sup>', '60 · 10<sup>5</sup>', '6 · 10<sup>−6</sup>', '6 · 10<sup>6</sup>'],
        correta: 3,
        res: 'São 6 zeros após o 6: 6 · 10⁶.'
      },
      {
        id: 'm43-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 43–44', tempo: 30,
        q: 'Por que <strong>√49 = 7</strong>?',
        alts: ['Porque 49 ÷ 2 = 7.', 'Porque 7 ≥ 0 e 7² = 49.', 'Porque 7 + 7 = 49.', 'Porque 49 é ímpar.'],
        correta: 1,
        res: 'A raiz quadrada exata é o número não negativo cujo quadrado retorna o radicando.'
      },
      {
        id: 'm43-a05', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 43–44', tempo: 30,
        q: 'Existe raiz quadrada de número <strong>negativo</strong> (como <strong>√(−16)</strong>) no conjunto dos números racionais <strong>ℚ</strong>?',
        alts: ['Sim, vale −4.', 'Sim, vale +4.', 'Não, pois todo quadrado em ℚ é não negativo.', 'Sim, mas apenas em forma decimal.'],
        correta: 2,
        res: 'Tanto (+4)² quanto (−4)² resultam em +16, nunca em −16.'
      },
      {
        id: 'm43-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 41–42', tempo: 60,
        q: 'Qual alternativa apresenta a escrita decimal de <strong>2,5 · 10<sup>4</sup></strong>?',
        alts: ['25 000', '2 500', '250 000', '0,00025'],
        correta: 0,
        res: 'Movemos a vírgula 4 casas para a direita: 25 000.'
      },
      {
        id: 'm43-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 41–42', tempo: 60,
        q: 'Passe <strong>45 · 10<sup>−4</sup></strong> para a forma padrão de notação científica.',
        alts: ['4,5 · 10<sup>−5</sup>', '4,5 · 10<sup>−3</sup>', '4,5 · 10<sup>−2</sup>', '0,45 · 10<sup>−2</sup>'],
        correta: 1,
        res: 'Dividindo 45 por 10 (4,5), compensamos multiplicando 10⁻⁴ por 10 → 10⁻³.'
      },
      {
        id: 'm43-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 41–42', tempo: 60,
        q: 'Entre <strong>3 · 10<sup>−3</sup></strong> e <strong>8 · 10<sup>−4</sup></strong>, qual é o maior número?',
        alts: ['8 · 10<sup>−4</sup>, pois 8 > 3.', 'São iguais.', 'Nenhum dos dois é positivo.', '3 · 10<sup>−3</sup>, pois −3 > −4 (0,003 > 0,0008).'],
        correta: 3,
        res: 'O expoente −3 supera −4: 0,003 é maior que 0,0008.'
      }
    ],

    fechamento: [
      {
        id: 'm43-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 30,
        q: 'Para calcular a raiz quadrada exata de uma fração positiva <strong>' + F('a', 'b') + '</strong>, qual regra aplicamos?',
        alts: ['Dividimos a por 2 e b por 2.', 'Somamos a + b e tiramos a raiz.', 'Invertemos a fração antes.', 'Extraímos a raiz do numerador e a raiz do denominador: ' + F('√a', '√b') + '.'],
        correta: 3,
        res: 'Pois (√a/√b)² = a/b, mantendo numerador e denominador como quadrados perfeitos.'
      },
      {
        id: 'm43-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 30,
        q: 'Qual é o valor de <strong>√(' + F('49', '81') + ')</strong>?',
        alts: [F('7', '9'), F('9', '7'), '−' + F('7', '9'), F('7', '81')],
        correta: 0,
        res: '√49 = 7 e √81 = 9; logo √(49/81) = 7/9.'
      },
      {
        id: 'm43-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 30,
        q: 'Qual é o <strong>truque da fração decimal</strong> para extrair <strong>√0,36</strong>?',
        svg: mkCards('Passos para raiz de decimal via fração', 'TRUQUE DA FRAÇÃO DECIMAL', [
          { t: '1. Fração', v: '36 / 100', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8', fs: 15 },
          { t: '2. Raízes', v: '6 / 10', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 15 },
          { t: '3. Decimal', v: '0,6', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#b45309', fs: 16 }
        ], 'Metade das casas decimais do radicando!'),
        alts: ['Escrever como 36/10 e tirar a raiz.', 'Multiplicar 0,36 por 10.', 'Escrever como 36/100, extrair √36/√100 = 6/10 = 0,6.', 'Dividir 0,36 por 2.'],
        correta: 2,
        res: 'Denominadores como 100 e 10 000 têm raiz quadrada exata (10 e 100), facilitando o cálculo.'
      },
      {
        id: 'm43-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 30,
        q: 'Por que <strong>−√(' + F('16', '25') + ')</strong> existe em ℚ, mas <strong>√(−' + F('16', '25') + ')</strong> não existe?',
        alts: ['Ambos não existem em ℚ.', 'No primeiro o sinal (−) está fora da raiz (= −4/5); no segundo está dentro do radicando.', 'Ambos valem −4/5.', 'Porque 16/25 não é decimal.'],
        correta: 1,
        res: '−√(16/25) calcula primeiro √(16/25) = 4/5 e depois aplica o sinal (−): −4/5.'
      },
      {
        id: 'm43-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 30,
        q: 'Se um decimal tem <strong>2 casas decimais</strong> e possui raiz quadrada exata, quantas casas decimais terá a raiz?',
        alts: ['1 casa decimal (metade).', '2 casas decimais.', '4 casas decimais.', 'Nenhuma casa decimal.'],
        correta: 0,
        res: 'Ao elevar ao quadrado o número de casas dobra; logo na raiz o número de casas cai pela metade.'
      },
      {
        id: 'm43-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 30,
        q: 'Qual é o valor de <strong>√0,09</strong>?',
        alts: ['0,03', '0,9', '0,3', '3'],
        correta: 2,
        res: '√(9/100) = 3/10 = 0,3 (conferindo: 0,3 · 0,3 = 0,09).'
      },
      {
        id: 'm43-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 60,
        q: 'Por que <strong>√0,4</strong> NÃO é igual a <strong>0,2</strong>?',
        alts: ['Porque 0,4 é negativo.', 'Porque 0,2 é fração imprópria.', 'Porque √4 não existe.', 'Porque (0,2)² = 0,04 (e não 0,4); 0,4 = 4/10 não tem denominador quadrado perfeito.'],
        correta: 3,
        res: 'Para dar 0,2 o radicando precisa ser 0,04 (número par de casas decimais).'
      },
      {
        id: 'm43-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 60,
        q: 'Calcule <strong>√(' + F('25', '64') + ') + √0,09</strong>.',
        alts: ['0,625', '0,925 (ou ' + F('37', '40') + ')', '0,37', F('8', '18')],
        correta: 1,
        res: '5/8 = 0,625 e √0,09 = 0,3; somando: 0,625 + 0,300 = 0,925 = 37/40.'
      },
      {
        id: 'm43-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 60,
        q: 'Qual é a medida do lado de um quadrado cuja área é <strong>1,44 m²</strong>?',
        alts: ['0,72 m', '0,12 m', '1,2 m', '12 m'],
        correta: 2,
        res: 'O lado é √1,44 = √(144/100) = 12/10 = 1,2 m.'
      },
      {
        id: 'm43-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 60,
        q: 'Calcule <strong>√0,0016</strong>.',
        alts: ['0,04', '0,4', '0,004', '0,08'],
        correta: 0,
        res: '√(16/10 000) = 4/100 = 0,04 (4 casas → metade = 2 casas).'
      },
      {
        id: 'm43-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 90,
        q: 'Simplifique a expressão <strong>√(' + F('1', '4') + ') + √(' + F('9', '16') + ') − √0,25</strong>.',
        alts: [F('1', '2'), F('3', '4'), '1', F('5', '4')],
        correta: 1,
        res: '1/2 + 3/4 − 1/2 = 3/4 (pois 1/2 e −√0,25 se cancelam).'
      },
      {
        id: 'm43-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 43–44', tempo: 90,
        q: 'Comparando <strong>0,25</strong> e sua raiz quadrada <strong>√0,25 (= 0,5)</strong>, por que a raiz ficou <strong>MAIOR</strong> que o número inicial?',
        alts: ['Porque houve erro de sinal.', 'Porque 0,25 é negativo.', 'Porque 0,5 é fração imprópria.', 'Porque para números entre 0 e 1, elevar ao quadrado diminui — então a raiz aumenta.'],
        correta: 3,
        res: 'Como (0,5)² = 0,25 < 0,5, inverter a operação faz a raiz ficar maior que o radicando.'
      }
    ]
  };

  // 12) Módulo 45 (Expressões numéricas com racionais)
  window.CMAT_ARENA_BANCO['7ef-l02-mod-45'] = {
    titulo: 'Expressões numéricas com racionais',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulo 45',
    moduloAnterior: 'Módulos 43 e 44',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 43 e 44',
      titulo: 'O Essencial: Radiciação em ℚ',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 43 e 44: Radiciação de números racionais',
        'Radiciação em ℚ', 'Raiz quadrada exata',
        ['1. FRAÇÕES', 'Raiz em cima e embaixo', '√(a/b) = √a / √b'],
        ['2. DECIMAIS', 'Converta p/ fração decimal', '√0,36 = √(36/100) = 0,6'],
        ['3. CASAS DECIMAIS', 'Raiz tem metade das casas', '4 casas → 2 casas'],
        ['4. SINAL', '√(−a) não existe em ℚ', '−√a existe (sinal fora)']
      ),
      pontos: [
        'Extraia raiz do <strong>numerador e do denominador</strong>: <strong>√(' + F('49', '81') + ') = ' + F('7', '9') + '</strong>.',
        'Em decimais, use <strong>fração decimal</strong> (100, 10 000…); a raiz tem <strong>metade das casas</strong>.',
        'Atenção: <strong>√(−16)</strong> não existe em ℚ, mas <strong>−√16 = −4</strong> existe!'
      ]
    },

    abertura: [
      {
        id: 'm45-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 43–44', tempo: 30,
        q: 'Qual é o valor de <strong>√(' + F('9', '16') + ')</strong>?',
        alts: [F('9', '4'), F('3', '4'), F('4', '3'), '−' + F('3', '4')],
        correta: 1,
        res: '√9 = 3 e √16 = 4, logo √(9/16) = 3/4.'
      },
      {
        id: 'm45-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 43–44', tempo: 30,
        q: 'Quantas casas decimais terá a raiz exata de <strong>0,0025</strong>?',
        alts: ['4 casas.', '1 casa.', '3 casas.', '2 casas (0,05).'],
        correta: 3,
        res: '0,0025 tem 4 casas; metade disso são 2 casas: √(25/10 000) = 5/100 = 0,05.'
      },
      {
        id: 'm45-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 43–44', tempo: 30,
        q: 'Calcule <strong>√0,64</strong>.',
        alts: ['0,8', '0,08', '0,32', '8'],
        correta: 0,
        res: '√(64/100) = 8/10 = 0,8.'
      },
      {
        id: 'm45-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 45', tempo: 30,
        q: 'Na hierarquia das operações em ℚ, qual grupo deve ser resolvido <strong>PRIMEIRO</strong>?',
        alts: ['Adições e subtrações.', 'Multiplicações e divisões.', 'Potenciações e radiciações.', 'Tanto faz a ordem.'],
        correta: 2,
        res: 'A ordem segura é: 1º Potências e raízes → 2º × e ÷ → 3º + e − (respeitando parênteses/colchetes).'
      },
      {
        id: 'm45-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 43–44', tempo: 30,
        q: 'O que resulta de <strong>−√0,01</strong>?',
        alts: ['−0,1', '+0,1', 'Não existe em ℚ.', '−0,01'],
        correta: 0,
        res: 'O sinal (−) está fora da raiz: primeiro √0,01 = 0,1, depois aplicamos o sinal → −0,1.'
      },
      {
        id: 'm45-a06', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 45', tempo: 60,
        q: 'Quando uma expressão mistura frações e decimais simples (como <strong>0,5</strong> e <strong>' + F('1', '3') + '</strong>), qual estratégia evita erros de arredondamento?',
        alts: ['Arredondar 1/3 para 0,3.', 'Somar todos os denominadores.', 'Ignorar os decimais.', 'Converter os decimais para frações irredutíveis.'],
        correta: 3,
        res: '1/3 é dízima periódica (0,333…); manter tudo em fração preserva o valor exato.'
      },
      {
        id: 'm45-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 43–44', tempo: 60,
        q: 'Calcule <strong>√(' + F('16', '25') + ') − 0,2</strong>.',
        alts: ['0,4', '0,8', '0,6', '1'],
        correta: 2,
        res: '√(16/25) = 4/5 = 0,8; logo 0,8 − 0,2 = 0,6.'
      },
      {
        id: 'm45-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 43–44', tempo: 60,
        q: 'Entre multiplicação e divisão de mesma prioridade em <strong>a ÷ b · c</strong>, devemos resolver:',
        alts: ['Sempre a multiplicação antes.', 'Da esquerda para a direita.', 'Da direita para a esquerda.', 'Somando b + c.'],
        correta: 1,
        res: 'Operações de mesma hierarquia são resolvidas na ordem em que aparecem, da esquerda para a direita.'
      }
    ],

    fechamento: [
      {
        id: 'm45-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 30,
        q: 'Observe o roteiro de hierarquia abaixo. Qual etapa completa o passo <strong>1º</strong>?',
        svg: mkCards('Hierarquia das operações em Q', 'ORDEM DE RESOLUÇÃO EM ℚ', [
          { t: '1º Passo', v: '?', bg: '#fef3c7', bd: '#f59e0b', tc: '#92400e', vc: '#b45309', fs: 22 },
          { t: '2º Passo', v: '× e ÷', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8', fs: 18 },
          { t: '3º Passo', v: '+ e −', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669', fs: 18 }
        ], 'Sempre respeitando ( ), [ ] e { } de dentro para fora'),
        alts: ['MMC e simplificação', 'Somas com sinais iguais', 'Potências e raízes', 'Conversão para porcentagem'],
        correta: 2,
        res: 'Primeiro resolvemos potências e raízes; depois × e ÷; por último + e −.'
      },
      {
        id: 'm45-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 30,
        q: 'Qual é o valor de <strong>(' + F('1', '2') + ')<sup>−2</sup> − √(' + F('9', '16') + ')</strong>?',
        alts: [F('13', '4'), F('7', '4'), F('19', '4'), '−' + F('13', '4')],
        correta: 0,
        res: '(1/2)⁻² = 2² = 4 e √(9/16) = 3/4. Logo 4 − 3/4 = 16/4 − 3/4 = 13/4.'
      },
      {
        id: 'm45-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 30,
        q: 'Na expressão <strong>(−' + F('1', '2') + ')<sup>2</sup> + √(' + F('9', '16') + ') − 2<sup>−1</sup></strong>, qual termo gera um número <strong>negativo</strong> antes de juntar as parcelas?',
        alts: ['(−1/2)²', '√(9/16)', '2⁻¹', 'Nenhum: todos são positivos, apenas há uma subtração antes de 2⁻¹.'],
        correta: 3,
        res: '(−1/2)² = +1/4, √(9/16) = +3/4 e 2⁻¹ = +1/2; o sinal (−) indica subtração.'
      },
      {
        id: 'm45-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 30,
        q: 'Por que devemos <strong>simplificar frações intermediárias</strong> durante uma expressão longa?',
        alts: ['Porque a simplificação muda o valor da resposta.', 'Para evitar denominadores enormes e reduzir chance de erro.', 'Para eliminar o sinal de igual.', 'Porque só frações pares podem ser somadas.'],
        correta: 1,
        res: 'Reduzir a cada passo mantém contas leves e facilita encontrar o MMC.'
      },
      {
        id: 'm45-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 30,
        q: 'Em <strong>' + F('1', '2') + ' + ' + F('1', '2') + ' · 4</strong>, qual resultado está <strong>correto</strong>?',
        alts: ['4', '1', F('9', '2'), F('5', '2')],
        correta: 3,
        res: 'Primeiro multiplicamos: (1/2) · 4 = 2. Depois somamos: 1/2 + 2 = 5/2.'
      },
      {
        id: 'm45-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 30,
        q: 'Calcule <strong>(−' + F('1', '2') + ')<sup>2</sup> + √(' + F('9', '16') + ') − 2<sup>−1</sup></strong>.',
        alts: [F('1', '2'), F('3', '2'), '1', '0'],
        correta: 0,
        res: '1/4 + 3/4 − 1/2 = 4/4 − 2/4 = 2/4 = 1/2 (ou 0,5).'
      },
      {
        id: 'm45-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 60,
        q: 'Qual é a sequência correta dos <strong>sinais de associação</strong>, de dentro para fora?',
        alts: ['Chaves → colchetes → parênteses.', 'Colchetes → parênteses → chaves.', 'Parênteses ( ) → colchetes [ ] → chaves { }.', 'A ordem não interfere.'],
        correta: 2,
        res: 'Resolvemos primeiro os parênteses, depois os colchetes e por último as chaves.'
      },
      {
        id: 'm45-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 60,
        q: 'Calcule o valor de <strong>[1 − (' + F('1', '3') + ')<sup>2</sup>] ÷ ' + F('4', '9') + '</strong>.',
        alts: [F('1', '2'), '2', F('32', '81'), '1'],
        correta: 1,
        res: '1 − 1/9 = 8/9; depois (8/9) ÷ (4/9) = (8/9) · (9/4) = 2.'
      },
      {
        id: 'm45-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 60,
        q: 'Um aluno resolveu <strong>2 + 3 · 0,4</strong> fazendo <strong>(2 + 3) · 0,4 = 2</strong>. Onde errou?',
        alts: ['Somou antes de multiplicar, violando a hierarquia das operações.', 'Esqueceu de tirar a raiz quadrada.', 'Deveria dividir por 0,4.', 'Acertou: a resposta é 2.'],
        correta: 0,
        res: 'O correto é multiplicar primeiro: 3 · 0,4 = 1,2; depois somar: 2 + 1,2 = 3,2.'
      },
      {
        id: 'm45-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 60,
        q: 'Calcule <strong>√0,36 + 0,5 · (−2)<sup>2</sup> − 3<sup>0</sup></strong>.',
        alts: ['0,6', '2,6', '−0,4', '1,6'],
        correta: 3,
        res: '0,6 + 0,5 · 4 − 1 = 0,6 + 2 − 1 = 1,6.'
      },
      {
        id: 'm45-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 90,
        q: 'Calcule <strong>(' + F('2', '3') + ')<sup>−1</sup> · √(' + F('4', '9') + ') − (−' + F('1', '2') + ')<sup>3</sup></strong>.',
        alts: [F('7', '8'), F('5', '8'), F('9', '8'), F('1', '8')],
        correta: 2,
        res: '(3/2) · (2/3) − (−1/8) = 1 + 1/8 = 9/8.'
      },
      {
        id: 'm45-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 45', tempo: 90,
        q: 'Qual afirmação sobre a expressão <strong>[(−' + F('3', '4') + ') + (+' + F('3', '4') + ')]<sup>5</sup> · 10<sup>−2</sup></strong> permite dar a resposta <strong>instantaneamente</strong>?',
        alts: ['As frações são negativas.', 'A base dentro dos colchetes vale zero, e 0⁵ · 10⁻² = 0.', 'Basta somar os expoentes.', 'O expoente negativo deixa tudo igual a 1.'],
        correta: 1,
        res: 'Números opostos somam 0; logo 0⁵ = 0 e qualquer produto por zero é 0.'
      }
    ]
  };

  // =========================================================================
  // GEOMETRIA • CAPÍTULO 2 — SIMETRIA E TRANSFORMAÇÕES
  // =========================================================================

  // 13) Geo Módulo 6 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['7ef-l02-geo-mod-06'] = {
    titulo: 'Simetria de translação',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 6',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'g06-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 30,
        q: 'O que caracteriza uma <strong>simetria de translação</strong> no plano cartesiano?',
        alts: ['Giro da figura em torno de um centro.', 'Deslizamento de todos os pontos na mesma direção, sentido e distância.', 'Espelhamento em uma reta.', 'Ampliação proporcional da figura.'],
        correta: 1,
        res: 'A translação desloca cada ponto pelo mesmo vetor (Δx, Δy), preservando forma, tamanho e orientação.'
      },
      {
        id: 'g06-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 30,
        q: 'Na translação <strong>P(x, y) → P\'(x + Δx, y + Δy)</strong>, o que indica <strong>Δx < 0</strong>?',
        alts: ['Deslocamento para cima.', 'Deslocamento para baixo.', 'Deslocamento para a direita.', 'Deslocamento para a esquerda.'],
        correta: 3,
        res: 'O eixo x cresce para a direita; logo Δx negativo desloca a figura para a esquerda.'
      },
      {
        id: 'g06-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 30,
        q: 'Aplicando o vetor de translação <strong>(+3, −2)</strong> ao ponto <strong>A(1, 5)</strong>, obtemos:',
        alts: ['A\'(4, 3)', 'A\'(−2, 7)', 'A\'(4, 7)', 'A\'(−2, 3)'],
        correta: 0,
        res: '(1 + 3, 5 − 2) = (4, 3).'
      },
      {
        id: 'g06-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 30,
        q: 'Observe o triângulo <strong>ABC</strong> e sua imagem <strong>A\'B\'C\'</strong> no plano cartesiano. Qual foi o <strong>vetor de translação</strong> aplicado?',
        svg: mkCart('Plano cartesiano com triângulo A(1,2) B(3,2) C(1,5) transladado para A\'(−3,3) B\'(−1,3) C\'(−3,6)', {
          xmin: -5, xmax: 5, ymin: -2, ymax: 7, s: 15, ox: 210, oy: 148, tStep: 1,
          tag: 'Translação: ABC → A\'B\'C\'',
          polis: [
            { pts: [[1, 2], [3, 2], [1, 5]], fill: '#3b82f6', stroke: '#1d4ed8', op: '0.28' },
            { pts: [[-3, 3], [-1, 3], [-3, 6]], fill: '#10b981', stroke: '#047857', op: '0.28' }
          ],
          segs: [{ x1: 1, y1: 5, x2: -3, y2: 6, cor: '#d97706', dash: true, arrow: true, lbl: 'v', dy: -8 }],
          pts: [
            { x: 1, y: 2, lbl: 'A', cor: '#1d4ed8', dx: -10, dy: 12 },
            { x: 3, y: 2, lbl: 'B', cor: '#1d4ed8', dx: 6, dy: 12 },
            { x: 1, y: 5, lbl: 'C', cor: '#1d4ed8', dx: 6, dy: -4 },
            { x: -3, y: 3, lbl: 'A\'', cor: '#047857', dx: -14, dy: 12 },
            { x: -1, y: 3, lbl: 'B\'', cor: '#047857', dx: 6, dy: 12 },
            { x: -3, y: 6, lbl: 'C\'', cor: '#047857', dx: -16, dy: -2 }
          ]
        }),
        alts: ['(+4, −1)', '(−1, +4)', '(−4, +1)', '(+1, −4)'],
        correta: 2,
        res: 'Comparando A(1, 2) com A\'(−3, 3): Δx = −3 − 1 = −4 e Δy = 3 − 2 = +1.'
      },
      {
        id: 'g06-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 30,
        q: 'Por que a translação é chamada de <strong>isometria direta</strong>?',
        alts: ['Porque gira a figura em 90°.', 'Porque mantém medidas, ângulos e a mesma orientação da figura.', 'Porque muda a área pela metade.', 'Porque inverte esquerda e direita.'],
        correta: 1,
        res: '“Isometria” significa mesma medida, e “direta” indica que a orientação da figura não se inverte.'
      },
      {
        id: 'g06-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 30,
        q: 'O ponto <strong>M(−2, −1)</strong> foi transladado pelo vetor <strong>(+5, +4)</strong>. Quais são as coordenadas de <strong>M\'</strong>?',
        alts: ['(−7, −5)', '(3, −5)', '(−3, 3)', '(3, 3)'],
        correta: 3,
        res: '(−2 + 5, −1 + 4) = (3, 3).'
      },
      {
        id: 'g06-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 60,
        q: 'Ao transladar um segmento <strong>AB</strong> pelo vetor <strong>(Δx, Δy)</strong> não nulo, qual é a relação geométrica entre <strong>AB</strong> e <strong>A\'B\'</strong>?',
        alts: ['São paralelos e têm o mesmo comprimento.', 'São perpendiculares.', 'A\'B\' tem o dobro do comprimento de AB.', 'Formam sempre um ângulo de 45°.'],
        correta: 0,
        res: 'Na translação, todo segmento imagem permanece paralelo e congruente ao original.'
      },
      {
        id: 'g06-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 60,
        q: 'Um vértice <strong>P(2, −3)</strong> foi deslocado para <strong>P\'(−4, 1)</strong>. Qual vetor realizou essa translação?',
        alts: ['(+6, −4)', '(−2, −2)', '(−6, +4)', '(+4, −6)'],
        correta: 2,
        res: 'Δx = −4 − 2 = −6 e Δy = 1 − (−3) = +4 → vetor (−6, +4).'
      },
      {
        id: 'g06-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 60,
        q: 'Em um jogo 2D, um personagem faz duas translações seguidas: primeiro por <strong>(+2, +3)</strong> e depois por <strong>(+1, −5)</strong>. Trocar a ordem das duas translações muda a posição final?',
        alts: ['Sim, sempre muda.', 'Não; duas translações seguidas somam vetores e o resultado é sempre (+3, −2).', 'Depende da posição inicial.', 'Apenas se houver número negativo.'],
        correta: 1,
        res: 'A soma de deslocamentos é comutativa: (+2+1, +3−5) = (+1+2, −5+3) = (+3, −2).'
      },
      {
        id: 'g06-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 60,
        q: 'Qual vetor <strong>desfaz</strong> (volta à origem inicial) uma translação pelo vetor <strong>(−7, +2)</strong>?',
        alts: ['(−7, −2)', '(+2, −7)', '(0, 0)', '(+7, −2)'],
        correta: 3,
        res: 'Para anular (−7, +2), aplicamos o vetor oposto (+7, −2), cuja soma é (0, 0).'
      },
      {
        id: 'g06-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 90,
        q: 'Um quadrado tem vértice <strong>A(−1, 1)</strong> e lado <strong>2</strong>. Após transladá-lo pelo vetor <strong>(+3, −2)</strong>, qual será a sua nova <strong>área</strong>?',
        alts: ['4 u²', '6 u²', '8 u²', '2 u²'],
        correta: 0,
        res: 'A translação é uma isometria e preserva a área: 2² = 4 u² (o vetor não muda o tamanho!).'
      },
      {
        id: 'g06-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 6', tempo: 90,
        q: 'Existe algum <strong>ponto fixo</strong> (que não sai do lugar) em uma translação de vetor não nulo <strong>(Δx, Δy) ≠ (0, 0)</strong>?',
        alts: ['Sim, a origem (0, 0).', 'Sim, o centro da figura.', 'Não; todos os pontos do plano se movem exatamente a mesma distância.', 'Sim, todos os pontos do eixo x.'],
        correta: 2,
        res: 'Se (x + Δx, y + Δy) = (x, y), então Δx = 0 e Δy = 0; portanto, translações não nulas não têm pontos fixos.'
      }
    ]
  };

  // 14) Geo Módulo 7 (Simetria de rotação)
  window.CMAT_ARENA_BANCO['7ef-l02-geo-mod-07'] = {
    titulo: 'Simetria de rotação',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 7',
    moduloAnterior: 'Geo Módulo 6',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 6',
      titulo: 'O Essencial: Simetria de Translação',
      mapaSvg: mkMapa(
        'Mapa mental do Geo Módulo 6: Simetria de translação',
        'Translação', 'Deslizamento por vetor (Δx, Δy)',
        ['1. FÓRMULA', 'Soma em cada vértice', 'P\'(x + Δx, y + Δy)'],
        ['2. DIREÇÃO E SENTIDO', 'Δx: direita(+) / esq.(−)', 'Δy: cima(+) / baixo(−)'],
        ['3. INVARIANTES', 'Isometria direta', 'Congruente e paralela'],
        ['4. INVERSA', 'Desfazer translação', 'Use o vetor oposto (−Δx, −Δy)']
      ),
      pontos: [
        'Na translação, todo ponto soma o mesmo vetor: <strong>(x, y) → (x + Δx, y + Δy)</strong>.',
        'É uma <strong>isometria direta</strong>: área, perímetro, ângulos e orientação permanecem idênticos.',
        'Segmentos correspondentes (<strong>AB</strong> e <strong>A\'B\'</strong>) ficam sempre <strong>paralelos</strong> e congruentes.'
      ]
    },

    abertura: [
      {
        id: 'g07-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 6', tempo: 30,
        q: 'Qual transformação desloca todos os pontos da figura em linha reta pelo mesmo vetor <strong>(Δx, Δy)</strong>?',
        alts: ['Reflexão.', 'Rotação.', 'Translação.', 'Ampliação.'],
        correta: 2,
        res: 'A translação é o deslizamento rígido definido por direção, sentido e distância constantes.'
      },
      {
        id: 'g07-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 6', tempo: 30,
        q: 'Ao transladar uma figura no plano, o que acontece com o seu <strong>perímetro</strong> e sua <strong>área</strong>?',
        alts: ['Não mudam (são preservados).', 'O perímetro dobra.', 'A área muda de sinal.', 'Ambos diminuem.'],
        correta: 0,
        res: 'Como isometria, a translação gera uma figura 100% congruente à original.'
      },
      {
        id: 'g07-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 6', tempo: 30,
        q: 'Qual é a imagem de <strong>P(−1, 4)</strong> pela translação <strong>(+3, −2)</strong>?',
        alts: ['(−4, 6)', '(2, 6)', '(−2, 2)', '(2, 2)'],
        correta: 3,
        res: '(−1 + 3, 4 − 2) = (2, 2).'
      },
      {
        id: 'g07-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 7', tempo: 30,
        q: 'Qual movimento do dia a dia representa melhor uma <strong>simetria de rotação</strong>?',
        alts: ['Abertura de uma gaveta.', 'Giro dos ponteiros de um relógio.', 'Imagem no espelho plano.', 'Escada rolante.'],
        correta: 1,
        res: 'Os ponteiros giram em torno de um centro fixo, descrevendo arcos de circunferência.'
      },
      {
        id: 'g07-a05', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 7', tempo: 30,
        q: 'Um giro de <strong>90° no sentido anti-horário</strong> é o mesmo que qual giro no <strong>sentido horário</strong>?',
        alts: ['90° horário.', '180° horário.', '270° horário.', '360° horário.'],
        correta: 2,
        res: 'Uma volta completa tem 360°: girar +90° anti-horário chega ao mesmo lugar que girar 360° − 90° = 270° horário.'
      },
      {
        id: 'g07-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 6', tempo: 60,
        q: 'Se <strong>Q(3, 1)</strong> foi levado para <strong>Q\'(3, −4)</strong> por uma translação, o deslocamento foi exclusivamente:',
        alts: ['5 unidades para baixo.', '5 unidades para cima.', '5 unidades para a esquerda.', '5 unidades para a direita.'],
        correta: 0,
        res: 'x não mudou (Δx = 0) e y foi de 1 para −4 (Δy = −5): 5 unidades para baixo.'
      },
      {
        id: 'g07-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 6', tempo: 60,
        q: 'Qual vetor leva <strong>R(−3, −2)</strong> diretamente até a origem <strong>O(0, 0)</strong>?',
        alts: ['(−3, −2)', '(+2, +3)', '(−2, +3)', '(+3, +2)'],
        correta: 3,
        res: 'Δx = 0 − (−3) = +3 e Δy = 0 − (−2) = +2 → vetor (+3, +2).'
      },
      {
        id: 'g07-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 6', tempo: 60,
        q: 'Em uma translação, dois vértices consecutivos A e B têm coordenadas diferentes. As setas que ligam <strong>A → A\'</strong> e <strong>B → B\'</strong> são:',
        alts: ['De tamanhos diferentes.', 'Paralelas, de mesmo sentido e mesmo comprimento.', 'Perpendiculares entre si.', 'Cruzam-se sempre na origem.'],
        correta: 1,
        res: 'Todos os pontos percorrem exatamente o mesmo vetor de translação.'
      }
    ],

    fechamento: [
      {
        id: 'g07-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 30,
        q: 'Quais <strong>três elementos</strong> definem completamente uma rotação no plano?',
        alts: ['Centro de rotação, ângulo e sentido.', 'Base, altura e área.', 'Vetor, eixo x e escala.', 'Apenas o ângulo.'],
        correta: 0,
        res: 'Toda rotação exige saber em torno de qual ponto (O), quanto (α) e para que lado (horário ou anti-horário) girar.'
      },
      {
        id: 'g07-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 30,
        q: 'Na rotação de <strong>90° no sentido anti-horário</strong> em torno da origem, a regra de coordenadas é:',
        alts: ['(x, y) → (x, −y)', '(x, y) → (−x, −y)', '(x, y) → (−y, x)', '(x, y) → (y, x)'],
        correta: 2,
        res: 'Trocamos x e y e invertemos o sinal da nova abscissa: (x, y) → (−y, x).'
      },
      {
        id: 'g07-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 30,
        q: 'Girando o ponto <strong>P(4, 1)</strong> em <strong>90° no sentido anti-horário</strong> em torno da origem, obtemos:',
        alts: ['P1(4, −1)', 'P1(−1, 4)', 'P1(1, 4)', 'P1(−4, −1)'],
        correta: 1,
        res: 'Aplicando (x, y) → (−y, x): P(4, 1) → P1(−1, 4), no 2º quadrante.'
      },
      {
        id: 'g07-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 30,
        q: 'Observe o plano cartesiano: <strong>P(4, 1)</strong> girou até <strong>P1(−1, 4)</strong> e depois até <strong>P2(−4, −1)</strong> em torno de <strong>O(0, 0)</strong>. Que relação vale para as distâncias <strong>OP, OP1 e OP2</strong>?',
        svg: mkCart('Plano cartesiano com rotação de P(4,1) em 90° e 180° anti-horário em torno da origem O', {
          xmin: -5, xmax: 5, ymin: -3, ymax: 5, s: 16, ox: 210, oy: 118, tStep: 1,
          tag: 'Rotação em torno de O(0,0)',
          segs: [
            { x1: 0, y1: 0, x2: 4, y2: 1, cor: '#2563eb', dash: true },
            { x1: 0, y1: 0, x2: -1, y2: 4, cor: '#7c3aed', dash: true },
            { x1: 0, y1: 0, x2: -4, y2: -1, cor: '#059669', dash: true }
          ],
          arcos: [
            { x1: 4, y1: 1, x2: -1, y2: 4, r: 4.123, sweep: 0, cor: '#7c3aed' },
            { x1: -1, y1: 4, x2: -4, y2: -1, r: 4.123, sweep: 0, cor: '#059669' }
          ],
          pts: [
            { x: 0, y: 0, lbl: 'O', cor: '#dc2626', dx: 6, dy: 12 },
            { x: 4, y: 1, lbl: 'P', cor: '#2563eb', dx: 7, dy: 3 },
            { x: -1, y: 4, lbl: 'P1', cor: '#7c3aed', dx: 8, dy: -3 },
            { x: -4, y: -1, lbl: 'P2', cor: '#059669', dx: -19, dy: 12 }
          ]
        }),
        alts: ['OP2 é o dobro de OP.', 'OP1 é menor que OP.', 'Não há relação entre elas.', 'OP = OP1 = OP2 (estão na mesma circunferência).'],
        correta: 3,
        res: 'Na rotação, cada ponto e sua imagem permanecem à mesma distância do centro O.'
      },
      {
        id: 'g07-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 30,
        q: 'Uma rotação de <strong>180°</strong> em torno da origem leva <strong>(x, y)</strong> para qual coordenada?',
        alts: ['(−x, −y)', '(y, −x)', '(−y, x)', '(x, −y)'],
        correta: 0,
        res: 'Meia-volta (180°) inverte os dois sinais: (x, y) → (−x, −y), seja horário ou anti-horário.'
      },
      {
        id: 'g07-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 30,
        q: 'Girando <strong>Q(−2, 5)</strong> em <strong>180°</strong> em torno da origem, qual ponto obtemos?',
        alts: ['(−5, −2)', '(2, 5)', '(2, −5)', '(−2, −5)'],
        correta: 2,
        res: 'Trocando os dois sinais: (−2, 5) → (2, −5).'
      },
      {
        id: 'g07-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 60,
        q: 'Um giro de <strong>180°</strong> depende do sentido (horário ou anti-horário)?',
        alts: ['Sim: horário vai para o 4º quadrante e anti-horário para o 2º.', 'Depende do ponto ser positivo.', 'Apenas para triângulos.', 'Não; ambos completam meia-volta e chegam ao mesmo ponto (−x, −y).'],
        correta: 3,
        res: '+180° e −180° coincidem no lado oposto do centro de rotação.'
      },
      {
        id: 'g07-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 60,
        q: 'Qual é a imagem de <strong>R(3, 2)</strong> após rotação de <strong>90° no sentido horário</strong> (= 270° anti-horário) em torno da origem?',
        alts: ['(−2, 3)', '(2, −3)', '(−3, −2)', '(2, 3)'],
        correta: 1,
        res: 'A regra de 90° horário é (x, y) → (y, −x): (3, 2) → (2, −3).'
      },
      {
        id: 'g07-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 60,
        q: 'Em uma rotação de ângulo não múltiplo de 360° em torno de <strong>O</strong>, qual é o <strong>único ponto fixo</strong>?',
        alts: ['Todos os pontos do eixo x.', 'Nenhum ponto.', 'O próprio centro de rotação O.', 'Qualquer vértice da figura.'],
        correta: 2,
        res: 'Apenas o centro O não percorre nenhum arco durante o giro.'
      },
      {
        id: 'g07-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 60,
        q: 'Uma rosácea de vitral tem <strong>6 pétalas</strong> perfeitamente iguais distribuídas em círculo. Qual é o menor ângulo de rotação que faz a figura coincidir com ela mesma?',
        alts: ['60°', '90°', '45°', '120°'],
        correta: 0,
        res: '360° ÷ 6 pétalas = 60°.'
      },
      {
        id: 'g07-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 90,
        q: 'Um ponto <strong>A(2, −3)</strong> gira <strong>90° anti-horário</strong> e depois mais <strong>180°</strong> em torno da origem. Onde ele termina?',
        alts: ['(−2, 3)', '(−3, −2)', '(3, 2)', '(2, −3)'],
        correta: 1,
        res: '90° + 180° = 270° anti-horário (= 90° horário): (x, y) → (y, −x) ⇒ (2, −3) → (−3, −2).'
      },
      {
        id: 'g07-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 7', tempo: 90,
        q: 'A rotação altera o tamanho ou a orientação (horária/anti-horária dos vértices) de uma figura?',
        alts: ['Inverte a orientação como um espelho.', 'Aumenta a área proporcionalmente ao ângulo.', 'Muda os ângulos internos.', 'Não; a rotação é uma isometria direta e preserva medidas, ângulos e orientação.'],
        correta: 3,
        res: 'Girar um objeto no plano não o espelha nem deforma: continua exatamente congruente.'
      }
    ]
  };

  // 15) Geo Módulo 8 (Simetria de reflexão)
  window.CMAT_ARENA_BANCO['7ef-l02-geo-mod-08'] = {
    titulo: 'Simetria de reflexão',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 8',
    moduloAnterior: 'Geo Módulo 7',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 7',
      titulo: 'O Essencial: Simetria de Rotação',
      mapaSvg: mkMapa(
        'Mapa mental do Geo Módulo 7: Simetria de rotação',
        'Rotação', 'Giro em torno de um centro O',
        ['1. TRÊS ELEMENTOS', 'Centro O, ângulo α', 'Sentido horário / anti-hor.'],
        ['2. 90° ANTI-HORÁRIO', 'Traz p/ próximo quadrante', '(x, y) → (−y, x)'],
        ['3. 180° (MEIA-VOLTA)', 'Independe do sentido', '(x, y) → (−x, −y)'],
        ['4. 90° HORÁRIO', '= 270° anti-horário', '(x, y) → (y, −x) • OP = OP\'']
      ),
      pontos: [
        'Toda rotação preserva a distância ao centro: <strong>OP = OP\'</strong> e <strong>m(PÔP\') = α</strong>.',
        'Regras na origem: <strong>90° anti-horário → (−y, x)</strong> • <strong>180° → (−x, −y)</strong> • <strong>90° horário → (y, −x)</strong>.',
        'É uma <strong>isometria direta</strong>: não espelha a figura nem altera medidas ou ângulos.'
      ]
    },

    abertura: [
      {
        id: 'g08-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 7', tempo: 30,
        q: 'Em uma rotação de <strong>90° anti-horário</strong> em torno de O(0, 0), o ponto <strong>(x, y)</strong> vai para:',
        alts: ['(x, −y)', '(−x, y)', '(y, x)', '(−y, x)'],
        correta: 3,
        res: 'O giro de 90° anti-horário aplica (x, y) → (−y, x).'
      },
      {
        id: 'g08-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 7', tempo: 30,
        q: 'Durante uma rotação de <strong>45°</strong> em torno de <strong>O</strong>, a distância do ponto <strong>A</strong> até <strong>O</strong>:',
        alts: ['Dobra.', 'Permanece exatamente igual (OA = OA\').', 'Cai pela metade.', 'Fica zero.'],
        correta: 1,
        res: 'Pontos em rotação descrevem arcos de circunferência centrados em O.'
      },
      {
        id: 'g08-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 7', tempo: 30,
        q: 'Qual é a imagem de <strong>P(1, −3)</strong> após rotação de <strong>180°</strong> em torno da origem?',
        alts: ['(−1, 3)', '(3, −1)', '(−3, −1)', '(1, 3)'],
        correta: 0,
        res: 'Meia-volta inverte os dois sinais: (1, −3) → (−1, 3).'
      },
      {
        id: 'g08-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 8', tempo: 30,
        q: 'Qual transformação geométrica funciona como um <strong>espelho</strong> e inverte a orientação da figura (mão direita ↔ mão esquerda)?',
        alts: ['Translação.', 'Rotação.', 'Reflexão em relação a uma reta.', 'Ampliação.'],
        correta: 2,
        res: 'A reflexão é uma isometria inversa: preserva medidas, mas inverte a orientação.'
      },
      {
        id: 'g08-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 7', tempo: 30,
        q: 'Um ponto <strong>B</strong> está a <strong>3 cm</strong> do centro de rotação. Após girar <strong>180°</strong>, a distância entre <strong>B</strong> e <strong>B\'</strong> será:',
        alts: ['3 cm.', '0 cm.', '9 cm.', '6 cm.'],
        correta: 3,
        res: 'B e B\' ficam em lados opostos sobre o mesmo diâmetro: 3 + 3 = 6 cm.'
      },
      {
        id: 'g08-a06', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 8', tempo: 60,
        q: 'Ao refletir um ponto no <strong>eixo y</strong> (espelho vertical), qual coordenada permanece <strong>inalterada</strong>?',
        alts: ['A abscissa x.', 'A ordenada y.', 'Ambas mudam de sinal.', 'Nenhuma permanece igual.'],
        correta: 1,
        res: 'A altura (y) não muda no espelhamento horizontal: (x, y) → (−x, y).'
      },
      {
        id: 'g08-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 7', tempo: 60,
        q: 'Girando <strong>S(−2, 3)</strong> em <strong>90° horário</strong> em torno da origem, chegamos em:',
        alts: ['(3, 2)', '(−3, −2)', '(2, −3)', '(−3, 2)'],
        correta: 0,
        res: 'Regra de 90° horário: (x, y) → (y, −x) ⇒ (−2, 3) → (3, 2).'
      },
      {
        id: 'g08-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 7', tempo: 60,
        q: 'Um cata-vento de <strong>4 pás iguais</strong> tem simetria rotacional de:',
        alts: ['45°.', '60°.', '90°.', '180° apenas.'],
        correta: 2,
        res: '360° ÷ 4 pás = 90° (e também seus múltiplos 180° e 270°).'
      }
    ],

    fechamento: [
      {
        id: 'g08-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 30,
        q: 'Por que a simetria de reflexão é classificada como <strong>isometria inversa</strong>?',
        alts: ['Porque reduz a figura pela metade.', 'Porque desloca em linha reta.', 'Porque mantém medidas e ângulos, mas inverte a orientação.', 'Porque sempre gira 180°.'],
        correta: 2,
        res: 'Como olhar a mão direita no espelho e ver a mão esquerda, a reflexão inverte o sentido da figura.'
      },
      {
        id: 'g08-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 30,
        q: 'Qual é a imagem do ponto <strong>P(5, −2)</strong> após reflexão no <strong>eixo y</strong>?',
        alts: ['(−5, −2)', '(5, 2)', '(−5, 2)', '(−2, 5)'],
        correta: 0,
        res: 'Reflexão no eixo y troca apenas o sinal de x: (x, y) → (−x, y) ⇒ (−5, −2).'
      },
      {
        id: 'g08-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 30,
        q: 'Na reflexão em relação à reta diagonal (bissetriz) <strong>y = x</strong>, qual é a regra?',
        alts: ['(x, y) → (−x, y)', '(x, y) → (x, −y)', '(x, y) → (−x, −y)', '(x, y) → (y, x)'],
        correta: 3,
        res: 'A bissetriz y = x troca as posições das coordenadas x e y.'
      },
      {
        id: 'g08-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 30,
        q: 'Observe o plano cartesiano com o segmento <strong>AB</strong> e sua reflexão <strong>A\'B\'</strong> na reta <strong>y = x</strong>. Quais são as coordenadas de <strong>A\'</strong> e <strong>B\'</strong>?',
        svg: mkCart('Plano cartesiano com segmento A(1,4) B(3,5) refletido na reta y = x em A\'(4,1) B\'(5,3)', {
          xmin: -1, xmax: 6, ymin: -1, ymax: 6, s: 19, ox: 158, oy: 154, tStep: 1,
          tag: 'Reflexão na reta y = x',
          retas: [{ x1: -1, y1: -1, x2: 6, y2: 6, cor: '#dc2626', lbl: 'y = x', lx: 5.1, ly: 5.7 }],
          segs: [
            { x1: 1, y1: 4, x2: 3, y2: 5, cor: '#1d4ed8' },
            { x1: 4, y1: 1, x2: 5, y2: 3, cor: '#059669' }
          ],
          pts: [
            { x: 1, y: 4, lbl: 'A', cor: '#1d4ed8', dx: -13, dy: -4 },
            { x: 3, y: 5, lbl: 'B', cor: '#1d4ed8', dx: 6, dy: -4 },
            { x: 4, y: 1, lbl: 'A\'', cor: '#059669', dx: 7, dy: 12 },
            { x: 5, y: 3, lbl: 'B\'', cor: '#059669', dx: 7, dy: -2 }
          ]
        }),
        alts: ['A\'(−1, 4) e B\'(−3, 5)', 'A\'(4, 1) e B\'(5, 3)', 'A\'(1, −4) e B\'(3, −5)', 'A\'(−4, −1) e B\'(−5, −3)'],
        correta: 1,
        res: 'Aplicando (x, y) → (y, x): A(1, 4) → A\'(4, 1) e B(3, 5) → B\'(5, 3).'
      },
      {
        id: 'g08-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 30,
        q: 'Geometricamente, a reta de reflexão (espelho) é sempre a __________ de qualquer segmento <strong>PP\'</strong>.',
        alts: ['Diagonal maior.', 'Altura externa.', 'Mediatriz (perpendicular no ponto médio).', 'Bissetriz de um círculo.'],
        correta: 2,
        res: 'P e P\' ficam à mesma distância perpendicular do espelho, em lados opostos.'
      },
      {
        id: 'g08-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 30,
        q: 'Refletindo <strong>M(−3, 4)</strong> no <strong>eixo x</strong>, obtemos:',
        alts: ['(−3, −4)', '(3, 4)', '(3, −4)', '(4, −3)'],
        correta: 0,
        res: 'Reflexão no eixo x troca apenas o sinal de y: (x, y) → (x, −y) ⇒ (−3, −4).'
      },
      {
        id: 'g08-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 60,
        q: 'Se um ponto está exatamente <strong>sobre a reta de reflexão</strong> (espelho), onde fica a sua imagem?',
        alts: ['No lado oposto à distância 1.', 'Na origem (0, 0).', 'Desaparece.', 'No mesmo lugar (é um ponto fixo).'],
        correta: 3,
        res: 'Sua distância até o espelho é zero, logo ele coincide com sua própria imagem.'
      },
      {
        id: 'g08-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 60,
        q: 'Qual é a imagem do ponto <strong>P(5, 1)</strong> ao ser refletido na reta vertical <strong>x = 2</strong>?',
        alts: ['(−5, 1)', '(−1, 1)', '(3, 1)', '(1, 1)'],
        correta: 1,
        res: 'P está 3 unidades à direita de x = 2; repetindo 3 unidades à esquerda: 2 − 3 = −1 ⇒ P\'(−1, 1).'
      },
      {
        id: 'g08-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 60,
        q: 'O que acontece quando aplicamos a <strong>mesma reflexão duas vezes seguidas</strong>?',
        alts: ['A figura volta exatamente à posição original.', 'A figura gira 90°.', 'A figura fica invertida para sempre.', 'A figura duplica de tamanho.'],
        correta: 0,
        res: 'Espelhar o espelho desfaz a inversão: é a transformação identidade.'
      },
      {
        id: 'g08-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 60,
        q: 'Um ponto <strong>K(−2, 3)</strong> é refletido na reta horizontal <strong>y = 1</strong>. Qual é a sua imagem <strong>K\'</strong>?',
        alts: ['(−2, −3)', '(2, 1)', '(−2, −1)', '(−2, 5)'],
        correta: 2,
        res: 'K está 2 unidades acima de y = 1; descendo 2 unidades abaixo de y = 1: 1 − 2 = −1 ⇒ K\'(−2, −1).'
      },
      {
        id: 'g08-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 90,
        q: 'Refletir um ponto primeiro no <strong>eixo y</strong> e depois no <strong>eixo x</strong> equivale a qual transformação única em torno da origem?',
        alts: ['Translação por (−1, −1).', 'Reflexão em y = x.', 'Rotação de 90°.', 'Rotação de 180°: (x, y) → (−x, −y).'],
        correta: 3,
        res: '(x, y) → (−x, y) → (−x, −y), que é exatamente a regra da rotação de 180°!'
      },
      {
        id: 'g08-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 8', tempo: 90,
        q: 'Uma peça em formato de <strong>“L”</strong> é refletida em duas retas <strong>perpendiculares</strong> (eixo y e depois eixo x). A figura final mantém a mesma orientação da original?',
        alts: ['Não, fica ainda mais invertida.', 'Sim! Duas inversões seguidas recuperam a orientação original (isometria direta).', 'Sim, mas apenas se for um quadrado.', 'Não, muda o comprimento dos lados.'],
        correta: 1,
        res: 'Cada reflexão inverte a orientação; fazer duas reflexões seguidas equivale a uma rotação (isometria direta).'
      }
    ]
  };

  // 16) Geo Módulo 9 (Combinação de transformações)
  window.CMAT_ARENA_BANCO['7ef-l02-geo-mod-09'] = {
    titulo: 'Combinação de transformações',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 9',
    moduloAnterior: 'Geo Módulo 8',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 8',
      titulo: 'O Essencial: Simetria de Reflexão',
      mapaSvg: mkMapa(
        'Mapa mental do Geo Módulo 8: Simetria de reflexão',
        'Reflexão', 'Espelhamento em uma reta',
        ['1. EIXO y E EIXO x', 'Eixo y: (−x, y)', 'Eixo x: (x, −y)'],
        ['2. RETA DIAGONAL', 'Bissetriz y = x', 'Troca: (x, y) → (y, x)'],
        ['3. RETA x = k ou y = k', 'Mesma distância ao espelho', 'Reta é mediatriz de PP\''],
        ['4. ISOMETRIA INVERSA', 'Inverte orientação', '2 reflexões = direta!']
      ),
      pontos: [
        'A reflexão é uma <strong>isometria inversa</strong>: preserva medidas, mas inverte esquerda e direita.',
        'Regras principais: <strong>eixo y → (−x, y)</strong> • <strong>eixo x → (x, −y)</strong> • <strong>reta y = x → (y, x)</strong>.',
        'A reta espelho é sempre a <strong>mediatriz</strong> do segmento que liga cada ponto à sua imagem.'
      ]
    },

    abertura: [
      {
        id: 'g09-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 8', tempo: 30,
        q: 'Qual transformação leva <strong>(x, y)</strong> em <strong>(−x, y)</strong>?',
        alts: ['Reflexão no eixo y.', 'Reflexão no eixo x.', 'Translação.', 'Rotação de 180°.'],
        correta: 0,
        res: 'Apenas o sinal de x troca, mantendo a altura y: reflexão no eixo vertical y.'
      },
      {
        id: 'g09-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 8', tempo: 30,
        q: 'Qual propriedade é verdadeira para <strong>TODAS</strong> as isometrias (translação, rotação e reflexão)?',
        alts: ['Todas invertem a orientação.', 'Todas mudam o perímetro.', 'Todas preservam comprimentos e ângulos (congruência).', 'Todas têm centro de rotação.'],
        correta: 2,
        res: 'Translação, rotação e reflexão geram figuras 100% congruentes às originais.'
      },
      {
        id: 'g09-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 8', tempo: 30,
        q: 'Qual é a imagem de <strong>A(2, 5)</strong> pela reflexão na reta <strong>y = x</strong>?',
        alts: ['(−2, 5)', '(5, 2)', '(2, −5)', '(−5, −2)'],
        correta: 1,
        res: 'A regra da reta y = x troca as coordenadas: (2, 5) → (5, 2).'
      },
      {
        id: 'g09-a04', nivel: 'facil', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 9', tempo: 30,
        q: 'O que acontece quando combinamos uma <strong>reflexão</strong> com uma <strong>translação</strong> paralela ao espelho?',
        alts: ['Giro de 90°.', 'Ampliação da peça.', 'Eliminação da simetria.', 'Reflexão deslizante (muito usada em mosaicos e pegadas).'],
        correta: 3,
        res: 'A composição de reflexão + translação cria o padrão conhecido como reflexão deslizante.'
      },
      {
        id: 'g09-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 8', tempo: 30,
        q: 'Um ponto sobre a reta <strong>y = x</strong> (por exemplo, <strong>(3, 3)</strong>) após reflexão nessa mesma reta vai para:',
        alts: ['(3, 3).', '(−3, −3).', '(−3, 3).', '(0, 0).'],
        correta: 0,
        res: 'Pontos sobre o espelho são fixos: trocar (3, 3) continua (3, 3).'
      },
      {
        id: 'g09-a06', nivel: 'media', tipo: 'conceitual', origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 9', tempo: 60,
        q: 'Ao combinar transformações geométricas <strong>diferentes</strong>, trocar a ordem de execução pode mudar o resultado final?',
        alts: ['Nunca muda.', 'Apenas se uma delas for translação.', 'Sim! Em geral T2(T1(P)) ≠ T1(T2(P)).', 'Somente no 3º quadrante.'],
        correta: 2,
        res: 'A composição de isometrias não é comutativa em geral: siga sempre a ordem indicada.'
      },
      {
        id: 'g09-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 8', tempo: 60,
        q: 'Refletindo <strong>P(4, 2)</strong> na reta <strong>x = 1</strong>, qual é a imagem <strong>P\'</strong>?',
        alts: ['(−4, 2)', '(−2, 2)', '(−3, 2)', '(2, 2)'],
        correta: 1,
        res: 'P está 3 unidades à direita de x = 1; andando 3 à esquerda: 1 − 3 = −2 ⇒ (−2, 2).'
      },
      {
        id: 'g09-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 8', tempo: 60,
        q: 'Qual das três isometrias básicas é a <strong>única</strong> que inverte a orientação de uma figura?',
        alts: ['Translação.', 'Rotação de 90°.', 'Rotação de 180°.', 'Reflexão.'],
        correta: 3,
        res: 'Apenas a reflexão é uma isometria inversa; translação e rotação são isometrias diretas.'
      }
    ],

    fechamento: [
      {
        id: 'g09-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 30,
        q: 'O que é uma <strong>reflexão deslizante</strong>?',
        alts: ['Uma ampliação seguida de rotação.', 'A combinação de uma reflexão em reta com uma translação.', 'Duas translações verticais.', 'Uma rotação de 360°.'],
        correta: 1,
        res: 'Como a sequência de pegadas na areia, ela combina espelhamento e deslizamento.'
      },
      {
        id: 'g09-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 30,
        q: 'Nos mosaicos e pavimentações criados por artistas como <strong>M. C. Escher</strong>, por que todas as peças se encaixam com o mesmo tamanho?',
        alts: ['Porque usam ampliações aleatórias.', 'Porque cada peça tem um ângulo diferente.', 'Porque todas são obtidas por composições de isometrias.', 'Porque não têm eixos nem vetores.'],
        correta: 2,
        res: 'Compor isometrias (translação, rotação, reflexão) mantém 100% de congruência em cada peça.'
      },
      {
        id: 'g09-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 30,
        q: 'Observe a sequência no plano: <strong>P(2, 3)</strong> sofre primeiro uma <strong>reflexão no eixo y</strong> (chegando em P1) e depois uma <strong>translação (+4, −2)</strong>. Quais são as coordenadas finais <strong>P2</strong>?',
        svg: mkCart('Plano cartesiano com P(2,3) refletido no eixo y para P1(−2,3) e transladado (+4,−2) para P2(2,1)', {
          xmin: -4, xmax: 5, ymin: -1, ymax: 5, s: 19, ox: 200, oy: 150, tStep: 1,
          tag: '1º Refl. eixo y • 2º Transl. (+4, −2)',
          segs: [
            { x1: 2, y1: 3, x2: -2, y2: 3, cor: '#dc2626', dash: true, arrow: true, lbl: 'refl. y', dy: -8 },
            { x1: -2, y1: 3, x2: 2, y2: 1, cor: '#059669', dash: true, arrow: true, lbl: '(+4,−2)', dx: -4, dy: 14 }
          ],
          pts: [
            { x: 2, y: 3, lbl: 'P', cor: '#1d4ed8', dx: 8, dy: -4 },
            { x: -2, y: 3, lbl: 'P1', cor: '#dc2626', dx: -20, dy: -4 },
            { x: 2, y: 1, lbl: 'P2', cor: '#059669', dx: 8, dy: 6 }
          ]
        }),
        alts: ['P2(−2, 1)', 'P2(6, 1)', 'P2(2, 5)', 'P2(2, 1)'],
        correta: 3,
        res: 'P(2, 3) → eixo y → P1(−2, 3) → (+4, −2) → P2(2, 1).'
      },
      {
        id: 'g09-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 30,
        q: 'Se em vez da ordem anterior fizermos em <strong>P(2, 3)</strong> primeiro a translação <strong>(+4, −2)</strong> e só depois a reflexão no eixo y, obtemos:',
        alts: ['P2(−6, 1) — diferente de (2, 1)!', 'O mesmo ponto (2, 1).', 'O ponto (0, 0).', 'O ponto (6, −1).'],
        correta: 0,
        res: 'P(2, 3) → (+4, −2) → (6, 1) → eixo y → (−6, 1); isso prova que a ordem importa!'
      },
      {
        id: 'g09-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 30,
        q: 'Qual é o resultado da composição de <strong>duas rotações</strong> seguidas em torno da origem: <strong>90° anti-horário</strong> e depois <strong>90° anti-horário</strong>?',
        alts: ['Reflexão no eixo y.', 'Translação por (0, 2).', 'Volta à posição inicial.', 'Rotação de 180° em torno da origem.'],
        correta: 3,
        res: 'Rotações com mesmo centro somam os ângulos: 90° + 90° = 180°.'
      },
      {
        id: 'g09-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 30,
        q: 'Aplique em <strong>A(1, 2)</strong>: primeiro <strong>translação (+2, +1)</strong> e depois <strong>reflexão no eixo x</strong>.',
        alts: ['(−3, 3)', '(3, −3)', '(3, 3)', '(1, −2)'],
        correta: 1,
        res: '(1, 2) → (+2, +1) → (3, 3) → eixo x → (3, −3).'
      },
      {
        id: 'g09-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 60,
        q: 'Uma figura sofre <strong>1 reflexão</strong> seguida de <strong>1 translação</strong>. A imagem final tem orientação direta ou inversa em relação à original?',
        alts: ['Inversa (a translação não desfaz a inversão da reflexão).', 'Direta.', 'Perde todos os ângulos.', 'Fica simétrica ao zero.'],
        correta: 0,
        res: 'Apenas uma segunda reflexão (número par) desfaz a inversão de orientação.'
      },
      {
        id: 'g09-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 60,
        q: 'O ponto <strong>B(3, 1)</strong> sofre uma <strong>rotação de 180°</strong> em torno da origem e, em seguida, uma <strong>translação (+1, +2)</strong>. Onde ele chega?',
        alts: ['(4, 3)', '(−4, −3)', '(−2, 1)', '(−2, −1)'],
        correta: 2,
        res: '180°: (3, 1) → (−3, −1). Translação (+1, +2): (−3+1, −1+2) = (−2, 1).'
      },
      {
        id: 'g09-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 60,
        q: 'Para voltar à posição original depois de aplicar <strong>“1º reflexão no eixo y; 2º translação (+4, −2)”</strong>, qual é a ordem correta para <strong>desfazer</strong>?',
        alts: ['Repetir a translação (+4, −2).', '1º translação (−4, +2); 2º reflexão no eixo y.', '1º reflexão no eixo y; 2º translação (−4, +2).', 'Rotação de 90°.'],
        correta: 1,
        res: 'Para desfazer uma sequência, revertemos cada passo na ordem inversa (de trás para frente).'
      },
      {
        id: 'g09-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 60,
        q: 'Um ponto <strong>C(1, 4)</strong> sofre <strong>reflexão na reta y = x</strong> e depois <strong>rotação de 90° anti-horário</strong>. Qual é sua coordenada final?',
        alts: ['(4, 1)', '(−4, −1)', '(1, 4)', '(−1, 4)'],
        correta: 3,
        res: 'Reflexão em y = x: (1, 4) → (4, 1). Rotação 90° anti-horário: (x, y) → (−y, x) ⇒ (−1, 4).'
      },
      {
        id: 'g09-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 90,
        q: 'A sequência <strong>reflexão no eixo x</strong> seguida de <strong>reflexão na reta y = x</strong> aplicada a <strong>P(2, 5)</strong> produz qual imagem?',
        alts: ['(2, 5)', '(5, −2)', '(−5, 2)', '(−2, −5)'],
        correta: 2,
        res: '(2, 5) → eixo x → (2, −5) → reta y = x → (−5, 2) (equivale a girar 90° anti-horário!).'
      },
      {
        id: 'g09-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 9', tempo: 90,
        q: 'Qual combinação de transformações garante que uma figura passe por <strong>3 etapas</strong> e ainda preserve sua <strong>orientação original</strong> (isometria direta)?',
        alts: ['2 reflexões e 1 translação.', '1 reflexão e 2 translações.', '3 reflexões.', '1 reflexão, 1 rotação e 1 translação.'],
        correta: 0,
        res: 'Um número par de reflexões (2) mantém a orientação original, e a translação também é direta.'
      }
    ]
  };
})();
