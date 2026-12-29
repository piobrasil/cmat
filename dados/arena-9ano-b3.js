/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (9º Ano • Coleção Infinito 2027)
   Bloco 3 (índices 32..47): Livro 4 (Cap. 8) e Livro 5 (Cap. 9, 10 e 11)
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
        '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
        '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="322" y="94" width="216" height="90" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="15.5" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="156" text-anchor="middle" font-family="' + FONT + '" font-size="11.6" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="900" fill="' + r.t + '">' + r.d[0] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.1" font-weight="600" fill="#1E293B">' + r.d[1] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="' + r.c + '">' + r.d[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + WM_MAPA + '</svg>';
  }

  // Quadro de cards algébricos (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10, pad = 16;
    var cw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = pad + i * (cw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="36" width="' + cw.toFixed(1) + '" height="68" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="56" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + c.t + '</text>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="84" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 13.2) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + c.v + '</text>';
    }
    if (nota) {
      s += '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Fluxo horizontal de passos algébricos (420 x 136)
  function mkFluxo(aria, titulo, etapas, nota) {
    var n = etapas.length;
    var pad = 14, gap = 18;
    var bw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="23" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    var bgs = ['#eff6ff', '#f5f3ff', '#ecfdf5', '#fffbeb'];
    var bds = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];
    var fgs = ['#1e3a8a', '#5b21b6', '#065f46', '#92400e'];
    for (var i = 0; i < n; i++) {
      var x = pad + i * (bw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="36" width="' + bw.toFixed(1) + '" height="60" rx="9" fill="' + bgs[i % 4] + '" stroke="' + bds[i % 4] + '" stroke-width="1.7"/>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="56" text-anchor="middle" font-family="' + FONT + '" font-size="9.2" font-weight="800" fill="' + fgs[i % 4] + '">' + etapas[i][0] + '</text>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="10.8" font-weight="900" fill="#0f172a">' + etapas[i][1] + '</text>';
      if (i < n - 1) {
        s += '<text x="' + (x + bw + gap / 2).toFixed(1) + '" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="15" font-weight="900" fill="#475569">→</text>';
      }
    }
    if (nota) {
      s += '<text x="210" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 136, aria, s);
  }

  // Grade retangular 2x2 para modelo de área (x + m)(x + n) (420 x 162)
  function mkGrade2x2(aria, titulo, c1, c2, r1, r2, cells) {
    var x0 = 96, y0 = 52, w1 = 114, w2 = 114, h1 = 44, h2 = 44;
    var s = '<text x="210" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<text x="' + (x0 + w1 / 2) + '" y="44" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#1d4ed8">' + c1 + '</text>';
    s += '<text x="' + (x0 + w1 + w2 / 2) + '" y="44" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#047857">' + c2 + '</text>';
    s += '<text x="' + (x0 - 12) + '" y="' + (y0 + h1 / 2 + 4) + '" text-anchor="end" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#6d28d9">' + r1 + '</text>';
    s += '<text x="' + (x0 - 12) + '" y="' + (y0 + h1 + h2 / 2 + 4) + '" text-anchor="end" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#b45309">' + r2 + '</text>';
    var rects = [
      { x: x0, y: y0, bg: '#eff6ff', bd: '#3b82f6', txt: cells[0], fg: '#1e3a8a' },
      { x: x0 + w1, y: y0, bg: '#ecfdf5', bd: '#10b981', txt: cells[1], fg: '#065f46' },
      { x: x0, y: y0 + h1, bg: '#f5f3ff', bd: '#8b5cf6', txt: cells[2], fg: '#5b21b6' },
      { x: x0 + w1, y: y0 + h1, bg: '#fffbeb', bd: '#f59e0b', txt: cells[3], fg: '#92400e' }
    ];
    for (var i = 0; i < 4; i++) {
      var q = rects[i];
      s += '<rect x="' + q.x + '" y="' + q.y + '" width="' + w1 + '" height="' + h1 + '" fill="' + q.bg + '" stroke="' + q.bd + '" stroke-width="1.6"/>';
      s += '<text x="' + (q.x + w1 / 2) + '" y="' + (q.y + 27) + '" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="' + q.fg + '">' + q.txt + '</text>';
    }
    return svgWrap(420, 162, aria, s);
  }

  // Reta numérica com pontos abertos/fechados para C.E. e raízes (420 x 136)
  function mkRetaPts(aria, titulo, min, max, pts, nota) {
    var x0 = 40, x1 = 380, y = 70;
    var span = max - min;
    function X(v) { return x0 + ((v - min) / span) * (x1 - x0); }
    var s = '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<line x1="22" y1="' + y + '" x2="394" y2="' + y + '" stroke="#0f172a" stroke-width="2.2"/>' +
      '<polygon points="400,' + y + ' 390,' + (y - 5) + ' 390,' + (y + 5) + '" fill="#0f172a"/>';
    for (var v = min; v <= max; v++) {
      var px = X(v).toFixed(1);
      var lbl = v === 0 ? '0' : (v > 0 ? String(v) : '−' + Math.abs(v));
      s += '<line x1="' + px + '" y1="' + (y - 5) + '" x2="' + px + '" y2="' + (y + 5) + '" stroke="#475569" stroke-width="1.3"/>';
      s += '<text x="' + px + '" y="' + (y + 21) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var qx = X(p.v).toFixed(1);
      if (p.aberto) {
        s += '<circle cx="' + qx + '" cy="' + y + '" r="7" fill="#ffffff" stroke="#dc2626" stroke-width="2.6"/>';
      } else {
        s += '<circle cx="' + qx + '" cy="' + y + '" r="7" fill="' + (p.cor || '#2563eb') + '" stroke="#ffffff" stroke-width="2"/>';
      }
      if (p.lbl) {
        s += '<text x="' + qx + '" y="' + (y - 14) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="900" fill="' + (p.aberto ? '#dc2626' : (p.cor || '#1d4ed8')) + '">' + p.lbl + '</text>';
      }
    }
    if (nota) {
      s += '<text x="210" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 136, aria, s);
  }

  // Gráfico esquemático de parábola e posição em relação ao eixo x (420 x 162)
  function mkParabola(aria, titulo, modo, sub) {
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    // Eixo x e eixo y no quadro esquerdo
    var bx = 34, by = 34, bw = 200, bh = 104;
    s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>';
    s += '<line x1="46" y1="92" x2="222" y2="92" stroke="#334155" stroke-width="1.8"/>';
    s += '<polygon points="226,92 218,88 218,96" fill="#334155"/>';
    s += '<text x="223" y="106" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#334155">x</text>';
    if (modo === 'pos') {
      s += '<path d="M 68 44 Q 134 148 200 44" fill="none" stroke="#2563eb" stroke-width="2.8"/>';
      s += '<circle cx="98" cy="92" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>';
      s += '<circle cx="170" cy="92" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>';
      s += '<text x="90" y="112" font-family="' + MONO + '" font-size="10" font-weight="800" fill="#047857">x₁</text>';
      s += '<text x="166" y="112" font-family="' + MONO + '" font-size="10" font-weight="800" fill="#047857">x₂</text>';
    } else if (modo === 'zero') {
      s += '<path d="M 74 42 Q 134 142 194 42" fill="none" stroke="#7c3aed" stroke-width="2.8"/>';
      s += '<circle cx="134" cy="92" r="5.5" fill="#d97706" stroke="#fff" stroke-width="1.5"/>';
      s += '<text x="134" y="114" text-anchor="middle" font-family="' + MONO + '" font-size="10" font-weight="800" fill="#b45309">x₁ = x₂</text>';
    } else if (modo === 'neg') {
      s += '<path d="M 74 36 Q 134 106 194 36" fill="none" stroke="#dc2626" stroke-width="2.8"/>';
      s += '<text x="134" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="#b91c1c">não toca o eixo x</text>';
    } else if (modo === 'down') {
      s += '<path d="M 68 128 Q 134 26 200 128" fill="none" stroke="#0891b2" stroke-width="2.8"/>';
      s += '<circle cx="94" cy="92" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>';
      s += '<circle cx="174" cy="92" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>';
    }
    // Painel lateral de leitura
    s += '<rect x="252" y="34" width="148" height="104" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
    for (var i = 0; i < sub.length; i++) {
      s += '<text x="326" y="' + (62 + i * 22) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + (i === 0 ? 11.4 : 10.6) + '" font-weight="' + (i === 0 ? 900 : 700) + '" fill="' + (i === 0 ? '#1e3a8a' : '#334155') + '">' + sub[i] + '</text>';
    }
    return svgWrap(420, 162, aria, s);
  }

  // Curva de equação biquadrada (W simétrico) (420 x 162)
  function mkBiquadrada(aria, titulo, qtd, sub) {
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<rect x="28" y="34" width="212" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>';
    s += '<line x1="40" y1="88" x2="228" y2="88" stroke="#334155" stroke-width="1.7"/>';
    s += '<line x1="134" y1="40" x2="134" y2="132" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>';
    if (qtd === 4) {
      s += '<path d="M 52 40 C 70 132, 108 130, 134 62 C 160 130, 198 132, 216 40" fill="none" stroke="#2563eb" stroke-width="2.6"/>';
      var xs = [66, 114, 154, 202];
      for (var i = 0; i < xs.length; i++) s += '<circle cx="' + xs[i] + '" cy="88" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
    } else if (qtd === 3) {
      s += '<path d="M 52 40 C 72 132, 110 130, 134 88 C 158 130, 196 132, 216 40" fill="none" stroke="#7c3aed" stroke-width="2.6"/>';
      s += '<circle cx="67" cy="88" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
      s += '<circle cx="134" cy="88" r="4.5" fill="#d97706" stroke="#fff" stroke-width="1.4"/>';
      s += '<circle cx="201" cy="88" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
    } else if (qtd === 2) {
      s += '<path d="M 54 40 Q 134 148 214 40" fill="none" stroke="#0891b2" stroke-width="2.6"/>';
      s += '<circle cx="88" cy="88" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
      s += '<circle cx="180" cy="88" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
    } else {
      s += '<path d="M 54 38 C 78 96, 110 66, 134 52 C 158 66, 190 96, 214 38" fill="none" stroke="#dc2626" stroke-width="2.6"/>';
    }
    s += '<rect x="256" y="34" width="144" height="104" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>';
    for (var j = 0; j < sub.length; j++) {
      s += '<text x="328" y="' + (62 + j * 22) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + (j === 0 ? 11.4 : 10.4) + '" font-weight="' + (j === 0 ? 900 : 700) + '" fill="' + (j === 0 ? '#5b21b6' : '#334155') + '">' + sub[j] + '</text>';
    }
    return svgWrap(420, 162, aria, s);
  }

  // Diagrama de equação irracional: ramo +√ vs ramo fantasma −√ (420 x 158)
  function mkIrracional(aria, titulo, eqTxt, sub) {
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<rect x="28" y="32" width="212" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>';
    s += '<line x1="38" y1="84" x2="230" y2="84" stroke="#334155" stroke-width="1.5"/>';
    s += '<line x1="76" y1="38" x2="76" y2="130" stroke="#94a3b8" stroke-width="1.2"/>';
    // Ramo real +sqrt e fantasma -sqrt
    s += '<path d="M 76 84 Q 112 46 218 40" fill="none" stroke="#059669" stroke-width="2.6"/>';
    s += '<path d="M 76 84 Q 112 122 218 128" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
    // Reta que cruza os dois ramos
    s += '<line x1="68" y1="126" x2="210" y2="34" stroke="#2563eb" stroke-width="2.1"/>';
    s += '<circle cx="192" cy="46" r="5" fill="#059669" stroke="#fff" stroke-width="1.5"/>';
    s += '<circle cx="90" cy="112" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>';
    s += '<text x="195" y="64" font-family="' + FONT + '" font-size="9.2" font-weight="800" fill="#047857">real ✓</text>';
    s += '<text x="102" y="124" font-family="' + FONT + '" font-size="9.2" font-weight="800" fill="#b91c1c">estranha ✕</text>';
    // Quadro lateral
    s += '<rect x="256" y="32" width="144" height="104" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>';
    s += '<text x="328" y="60" text-anchor="middle" font-family="' + MONO + '" font-size="11.2" font-weight="900" fill="#065f46">' + eqTxt + '</text>';
    for (var i = 0; i < sub.length; i++) {
      s += '<text x="328" y="' + (86 + i * 20) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="700" fill="#334155">' + sub[i] + '</text>';
    }
    return svgWrap(420, 158, aria, s);
  }

  // Interseção de reta e curva (sistemas do 2º grau) (420 x 162)
  function mkSistemaPlano(aria, titulo, modo, sub) {
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<rect x="28" y="34" width="206" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>';
    s += '<line x1="38" y1="90" x2="224" y2="90" stroke="#94a3b8" stroke-width="1.2"/>';
    s += '<line x1="131" y1="40" x2="131" y2="132" stroke="#94a3b8" stroke-width="1.2"/>';
    if (modo === 'circulo') {
      s += '<circle cx="131" cy="86" r="36" fill="none" stroke="#2563eb" stroke-width="2.4"/>';
      s += '<line x1="78" y1="126" x2="184" y2="44" stroke="#dc2626" stroke-width="2.2"/>';
      s += '<circle cx="107" cy="103" r="4.8" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
      s += '<circle cx="159" cy="63" r="4.8" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
    } else if (modo === 'tangente') {
      s += '<path d="M 76 42 Q 131 142 186 42" fill="none" stroke="#2563eb" stroke-width="2.4"/>';
      s += '<line x1="56" y1="92" x2="206" y2="92" stroke="#dc2626" stroke-width="2.2"/>';
      s += '<circle cx="131" cy="92" r="5" fill="#d97706" stroke="#fff" stroke-width="1.4"/>';
    } else if (modo === 'vazio') {
      s += '<path d="M 76 38 Q 131 112 186 38" fill="none" stroke="#2563eb" stroke-width="2.4"/>';
      s += '<line x1="56" y1="112" x2="206" y2="104" stroke="#dc2626" stroke-width="2.2"/>';
    } else {
      s += '<path d="M 72 42 Q 131 154 190 42" fill="none" stroke="#2563eb" stroke-width="2.4"/>';
      s += '<line x1="58" y1="98" x2="204" y2="56" stroke="#dc2626" stroke-width="2.2"/>';
      s += '<circle cx="96" cy="87" r="4.8" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
      s += '<circle cx="170" cy="66" r="4.8" fill="#059669" stroke="#fff" stroke-width="1.4"/>';
    }
    s += '<rect x="250" y="34" width="150" height="104" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>';
    for (var i = 0; i < sub.length; i++) {
      s += '<text x="325" y="' + (62 + i * 22) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + (i === 0 ? 11.2 : 10.3) + '" font-weight="' + (i === 0 ? 900 : 700) + '" fill="' + (i === 0 ? '#92400e' : '#334155') + '">' + sub[i] + '</text>';
    }
    return svgWrap(420, 162, aria, s);
  }

  // Moldura retangular (situações-problema de área) (420 x 162)
  function mkMoldura(aria, titulo, wInt, hInt, xLbl, totalLbl) {
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<rect x="76" y="36" width="212" height="100" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>';
    s += '<rect x="108" y="58" width="148" height="56" rx="2" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>';
    s += '<text x="182" y="90" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="900" fill="#1e3a8a">' + wInt + ' × ' + hInt + '</text>';
    // Cotas x
    s += '<text x="92" y="90" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="900" fill="#92400e">' + xLbl + '</text>';
    s += '<text x="272" y="90" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="900" fill="#92400e">' + xLbl + '</text>';
    s += '<text x="182" y="50" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="900" fill="#92400e">' + xLbl + '</text>';
    s += '<text x="182" y="130" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="900" fill="#92400e">' + xLbl + '</text>';
    // Área total lateral
    s += '<rect x="306" y="48" width="96" height="76" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="354" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#475569">Área total</text>';
    s += '<text x="354" y="102" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#047857">' + totalLbl + '</text>';
    return svgWrap(420, 162, aria, s);
  }

  // Triângulo retângulo simples (Teorema de Pitágoras) (420 x 166)
  function mkTriRet(aria, lblA, lblB, lblC, nota) {
    var s = '';
    var ax = 72, ay = 132, bx = 228, by = 132, cx = 72, cy = 42;
    s += '<polygon points="' + ax + ',' + ay + ' ' + bx + ',' + by + ' ' + cx + ',' + cy + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>';
    s += '<polyline points="' + (ax + 14) + ',' + ay + ' ' + (ax + 14) + ',' + (ay - 14) + ' ' + ax + ',' + (ay - 14) + '" fill="none" stroke="#dc2626" stroke-width="2"/>';
    s += '<circle cx="' + (ax + 7) + '" cy="' + (ay - 7) + '" r="1.8" fill="#dc2626"/>';
    s += '<text x="' + (ax - 12) + '" y="' + ((ay + cy) / 2 + 4) + '" text-anchor="end" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1e3a8a">' + lblB + '</text>';
    s += '<text x="' + ((ax + bx) / 2) + '" y="' + (ay + 20) + '" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#047857">' + lblC + '</text>';
    s += '<text x="' + ((bx + cx) / 2 + 12) + '" y="' + ((by + cy) / 2 - 4) + '" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#dc2626">' + lblA + '</text>';
    // Painel de fórmula
    s += '<rect x="262" y="42" width="138" height="90" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="331" y="72" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#0f172a">a² = b² + c²</text>';
    s += '<text x="331" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="700" fill="#475569">' + (nota || 'hipotenusa oposta a 90°') + '</text>';
    s += '<text x="331" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="9.6" font-weight="700" fill="#64748b">catetos formam 90°</text>';
    return svgWrap(420, 166, aria, s);
  }

  // Triângulo retângulo com altura h e projeções m, n (420 x 172)
  function mkTriMetricas(aria, lblA, lblB, lblC, lblH, lblM, lblN, formula) {
    var ax = 148, ay = 38;
    var bx = 54, by = 132;
    var cx = 290, cy = 132;
    var hx = 148, hy = 132;
    var s = '<polygon points="' + bx + ',' + by + ' ' + ax + ',' + ay + ' ' + cx + ',' + cy + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>';
    s += '<line x1="' + ax + '" y1="' + ay + '" x2="' + hx + '" y2="' + hy + '" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 3"/>';
    // Ângulo reto em H
    s += '<polyline points="' + (hx + 11) + ',' + hy + ' ' + (hx + 11) + ',' + (hy - 11) + ' ' + hx + ',' + (hy - 11) + '" fill="none" stroke="#7c3aed" stroke-width="1.6"/>';
    // Ângulo reto em A
    s += '<path d="M 140 46 L 148 54 L 156 46" fill="none" stroke="#dc2626" stroke-width="1.8"/>';
    // Rótulos
    s += '<text x="' + ax + '" y="' + (ay - 9) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">A (90°)</text>';
    s += '<text x="' + (bx - 8) + '" y="' + (by + 4) + '" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">B</text>';
    s += '<text x="' + (cx + 8) + '" y="' + (cy + 4) + '" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">C</text>';
    s += '<text x="' + (hx) + '" y="' + (hy + 29) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.2" font-weight="800" fill="#dc2626">' + lblA + '</text>';
    s += '<text x="' + ((bx + ax) / 2 - 12) + '" y="' + ((by + ay) / 2 - 2) + '" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#047857">' + lblC + '</text>';
    s += '<text x="' + ((cx + ax) / 2 + 12) + '" y="' + ((cy + ay) / 2 - 2) + '" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#047857">' + lblB + '</text>';
    s += '<text x="' + (hx - 6) + '" y="' + ((ay + hy) / 2 + 4) + '" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#6d28d9">' + lblH + '</text>';
    s += '<text x="' + ((bx + hx) / 2) + '" y="' + (hy + 14) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.6" font-weight="900" fill="#b45309">' + lblM + '</text>';
    s += '<text x="' + ((cx + hx) / 2) + '" y="' + (hy + 14) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.6" font-weight="900" fill="#b45309">' + lblN + '</text>';
    // Cartão da fórmula
    s += '<rect x="306" y="42" width="102" height="82" rx="9" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>';
    s += '<text x="357" y="70" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#5b21b6">Relação</text>';
    s += '<text x="357" y="96" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#1e293b">' + formula + '</text>';
    return svgWrap(420, 172, aria, s);
  }

  // Quadrado com diagonal d = l√2 (420 x 162)
  function mkQuadradoDiag(aria, lado, diag, nota) {
    var x = 66, y = 34, side = 98;
    var s = '<rect x="' + x + '" y="' + y + '" width="' + side + '" height="' + side + '" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>';
    s += '<line x1="' + x + '" y1="' + (y + side) + '" x2="' + (x + side) + '" y2="' + y + '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>';
    s += '<polyline points="' + (x + side - 12) + ',' + (y + side) + ' ' + (x + side - 12) + ',' + (y + side - 12) + ' ' + (x + side) + ',' + (y + side - 12) + '" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>';
    s += '<text x="' + (x + side / 2) + '" y="' + (y + side + 18) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11.8" font-weight="900" fill="#1e3a8a">' + lado + '</text>';
    s += '<text x="' + (x + side + 10) + '" y="' + (y + side / 2 + 4) + '" font-family="' + MONO + '" font-size="11.8" font-weight="900" fill="#1e3a8a">' + lado + '</text>';
    s += '<text x="' + (x + side / 2 - 6) + '" y="' + (y + side / 2 - 6) + '" text-anchor="end" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#dc2626">' + diag + '</text>';
    s += '<rect x="232" y="38" width="166" height="90" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>';
    s += '<text x="315" y="70" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="900" fill="#b91c1c">d = ℓ√2</text>';
    s += '<text x="315" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#475569">' + nota + '</text>';
    return svgWrap(420, 162, aria, s);
  }

  // Triângulo equilátero com altura h = l√3/2 (420 x 162)
  function mkTriEq(aria, lado, alt, nota) {
    var ax = 120, ay = 32, bx = 62, by = 132, cx = 178, cy = 132;
    var s = '<polygon points="' + ax + ',' + ay + ' ' + bx + ',' + by + ' ' + cx + ',' + cy + '" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>';
    s += '<line x1="' + ax + '" y1="' + ay + '" x2="' + ax + '" y2="' + by + '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>';
    s += '<polyline points="' + (ax + 10) + ',' + by + ' ' + (ax + 10) + ',' + (by - 10) + ' ' + ax + ',' + (by - 10) + '" fill="none" stroke="#dc2626" stroke-width="1.5"/>';
    s += '<text x="' + ((bx + ax) / 2 - 12) + '" y="' + ((by + ay) / 2) + '" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#065f46">' + lado + '</text>';
    s += '<text x="' + (ax + 6) + '" y="' + ((ay + by) / 2 + 8) + '" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#dc2626">' + alt + '</text>';
    s += '<text x="' + (ax) + '" y="' + (by + 16) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.4" font-weight="800" fill="#065f46">' + lado + '</text>';
    s += '<rect x="224" y="38" width="174" height="90" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>';
    s += '<text x="311" y="70" text-anchor="middle" font-family="' + MONO + '" font-size="12.8" font-weight="900" fill="#065f46">h = ℓ√3 / 2</text>';
    s += '<text x="311" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="10.3" font-weight="700" fill="#475569">' + nota + '</text>';
    return svgWrap(420, 162, aria, s);
  }

  // Trapézio retângulo decomposto (420 x 162)
  function mkTrapezioRet(aria, B, b, h, lado, nota) {
    var s = '<polygon points="48,46 154,46 226,124 48,124" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>';
    s += '<line x1="154" y1="46" x2="154" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
    s += '<polyline points="48,112 60,112 60,124" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>';
    s += '<polyline points="154,112 166,112 166,124" fill="none" stroke="#dc2626" stroke-width="1.5"/>';
    s += '<text x="101" y="38" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#1e3a8a">' + b + '</text>';
    s += '<text x="137" y="142" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#1e3a8a">' + B + '</text>';
    s += '<text x="40" y="90" text-anchor="end" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#047857">' + h + '</text>';
    s += '<text x="200" y="80" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#dc2626">' + lado + '</text>';
    s += '<rect x="256" y="42" width="144" height="86" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>';
    s += '<text x="328" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#92400e">Corte vertical</text>';
    s += '<text x="328" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="10.1" font-weight="700" fill="#475569">' + nota + '</text>';
    return svgWrap(420, 162, aria, s);
  }

  // Losango com diagonais perpendiculares (420 x 162)
  function mkLosango(aria, D, d, lado, nota) {
    var cx = 132, cy = 84;
    var s = '<polygon points="' + cx + ',32 ' + (cx + 76) + ',' + cy + ' ' + cx + ',136 ' + (cx - 76) + ',' + cy + '" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>';
    s += '<line x1="' + cx + '" y1="32" x2="' + cx + '" y2="136" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<line x1="' + (cx - 76) + '" y1="' + cy + '" x2="' + (cx + 76) + '" y2="' + cy + '" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>';
    s += '<polyline points="' + (cx + 9) + ',' + cy + ' ' + (cx + 9) + ',' + (cy - 9) + ' ' + cx + ',' + (cy - 9) + '" fill="none" stroke="#0f172a" stroke-width="1.5"/>';
    s += '<text x="' + (cx + 42) + '" y="54" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#5b21b6">' + lado + '</text>';
    s += '<rect x="242" y="38" width="158" height="92" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="321" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#1d4ed8">D = ' + D + '</text>';
    s += '<text x="321" y="84" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#dc2626">d = ' + d + '</text>';
    s += '<text x="321" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="700" fill="#475569">' + nota + '</text>';
    return svgWrap(420, 162, aria, s);
  }

  // =========================================================================
  // LIVRO 4 • CAPÍTULO 8 — TÉCNICAS ALGÉBRICAS – FATORAÇÃO (Módulos 69–72)
  // =========================================================================

  // 32) Módulos 69 e 70 — Trinômio do 2º grau
  window.CMAT_ARENA_BANCO['9ef-l04-mod-69-70'] = {
    titulo: 'Trinômio do 2º grau',
    referencia: 'Livro 4 • Grupo 4 • Módulos 69 e 70',
    moduloAnterior: 'Trinômio quadrado perfeito',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 67 e 68',
      titulo: 'O Essencial: Trinômio Quadrado Perfeito (TQP)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 67 e 68: Trinômio quadrado perfeito',
        'TQP', 'a² ± 2ab + b² = (a ± b)²',
        ['1. ESTRUTURA', 'Dois termos são quadrados', 'perfeitos e positivos'],
        ['2. TESTE CENTRAL', 'Termo do meio deve valer', 'exatamente ±2 · a · b'],
        ['3. SINAL DO PARÊNTESE', 'Acompanha o sinal de ±2ab', '(a + b)² ou (a − b)²'],
        ['4. USO COMBINADO', 'TQP + dif. de quadrados', '(x + 3)² − y²']
      ),
      pontos: [
        'Um trinômio só é <strong>TQP</strong> se tiver dois quadrados perfeitos positivos e o termo central igual a <strong>±2ab</strong>.',
        'Fatoração direta: <strong>a² + 2ab + b² = (a + b)²</strong> e <strong>a² − 2ab + b² = (a − b)²</strong>.',
        'Se o termo central falhar no teste de <strong>2ab</strong> (como em x² + 5x + 9), não é TQP.'
      ]
    },

    abertura: [
      {
        id: 'm69-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 30,
        q: 'Um trinômio ordenado <strong>a² ± 2ab + b²</strong> é chamado de <strong>trinômio quadrado perfeito (TQP)</strong> quando se origina de:',
        alts: [
          'Produto da soma pela diferença.',
          'Quadrado de uma soma ou de uma diferença.',
          'Soma de dois cubos.',
          'Fator comum simples apenas.'
        ],
        correta: 1,
        res: 'Os TQPs resultam da expansão de (a + b)² = a² + 2ab + b² ou (a − b)² = a² − 2ab + b².'
      },
      {
        id: 'm69-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 30,
        q: 'No teste dos 3 critérios do TQP, o que define o <strong>sinal</strong> entre <em>a</em> e <em>b</em> dentro do parêntese <strong>(a ± b)²</strong>?',
        alts: [
          'O sinal do termo do meio (±2ab).',
          'O sinal do primeiro quadrado (a²).',
          'O sinal do segundo quadrado (b²).',
          'A soma dos expoentes dos termos.'
        ],
        correta: 0,
        res: 'Os dois termos quadrados (a² e b²) são sempre positivos; o sinal de ±2ab define se o binômio é soma ou diferença.'
      },
      {
        id: 'm69-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 30,
        q: 'Por que o trinômio <strong>x² + 5x + 9</strong> <strong>NÃO</strong> é um trinômio quadrado perfeito?',
        alts: [
          'Porque x² não tem raiz exata.',
          'Porque 9 é ímpar.',
          'Porque 2 · x · 3 = 6x ≠ 5x.',
          'Porque todos os sinais são positivos.'
        ],
        correta: 2,
        res: 'As raízes dos extremos são x e 3, então o termo central precisaria ser ±6x para ser TQP.'
      },
      {
        id: 'm69-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 30,
        q: 'Qual é a forma fatorada do trinômio quadrado perfeito <strong>x² + 10x + 25</strong>?',
        svg: mkCards('Verificação do TQP x² + 10x + 25', 'Teste do TQP', [
          { t: '√(x²)', v: 'x', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: '2 · a · b', v: '10x ✓', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' },
          { t: '√25', v: '5', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' }
        ], 'Os 3 critérios estão satisfeitos'),
        alts: ['(x − 5)²', '(x + 5)(x − 5)', '(x + 25)²', '(x + 5)²'],
        correta: 3,
        res: 'Com raízes x e 5 e termo central positivo (+10x = 2 · x · 5), temos (x + 5)².'
      },
      {
        id: 'm69-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 30,
        q: 'Qual destes trinômios é um <strong>quadrado perfeito</strong>?',
        alts: ['x² + 6x − 9', 'x² + 5x + 4', 'x² − 6x + 9', 'x² + 8x + 9'],
        correta: 2,
        res: 'Em x² − 6x + 9, os quadrados x² e 9 são positivos e 2 · x · 3 = 6x: resulta em (x − 3)².'
      },
      {
        id: 'm69-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 60,
        q: 'Fatore o trinômio <strong>9x² − 24x + 16</strong>:',
        alts: ['(9x − 4)²', '(3x − 4)²', '(3x + 4)²', '(3x − 8)²'],
        correta: 1,
        res: '√(9x²) = 3x, √16 = 4 e 2 · (3x) · 4 = 24x. Como o termo do meio é negativo, obtemos (3x − 4)².'
      },
      {
        id: 'm69-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 60,
        q: 'Qual valor positivo de <strong>k</strong> transforma <strong>x² + kx + 49</strong> em um TQP?',
        alts: ['7', '12', '24', '14'],
        correta: 3,
        res: 'As raízes dos extremos são x e 7. O termo central deve ser 2 · x · 7 = 14x, logo k = 14.'
      },
      {
        id: 'm69-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 67–68', tempo: 60,
        q: 'Fatorando completamente <strong>x² + 6x + 9 − y²</strong> (TQP seguido de diferença de quadrados), obtemos:',
        alts: [
          '(x + 3 + y)(x + 3 − y)',
          '(x − 3 + y)(x − 3 − y)',
          '(x + 3 − y)²',
          '(x + 9 + y)(x − 9 − y)'
        ],
        correta: 0,
        res: 'Agrupando o TQP temos (x + 3)² − y² = [(x + 3) + y][(x + 3) − y] = (x + 3 + y)(x + 3 − y).'
      }
    ],

    fechamento: [
      {
        id: 'm69-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 30,
        q: 'Ao fatorar <strong>x² + Sx + P</strong> como <strong>(x + m)(x + n)</strong>, que relação <em>m</em> e <em>n</em> devem obedecer?',
        alts: [
          'm + n = P e m · n = S.',
          'm + n = S e m · n = P.',
          'm − n = S e m / n = P.',
          'm² + n² = S e m + n = P.'
        ],
        correta: 1,
        res: 'Expandindo (x + m)(x + n) = x² + (m + n)x + m·n. Portanto a soma é S e o produto é P.'
      },
      {
        id: 'm69-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 30,
        q: 'Pela bússola dos sinais, se <strong>P &gt; 0</strong> e <strong>S &lt; 0</strong>, os números <em>m</em> e <em>n</em> têm quais sinais?',
        alts: [
          'Ambos positivos.',
          'Um positivo e um negativo.',
          'Ambos negativos.',
          'Um deles é obrigatoriamente zero.'
        ],
        correta: 2,
        res: 'Produto positivo indica sinais iguais; soma negativa garante que os dois números são negativos.'
      },
      {
        id: 'm69-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 30,
        q: 'Se <strong>P &lt; 0</strong> na fatoração de x² + Sx + P, o que podemos garantir sobre <em>m</em> e <em>n</em>?',
        alts: [
          'Têm sinais opostos, e o de maior módulo tem o sinal de S.',
          'Ambos são negativos.',
          'São sempre números iguais.',
          'Têm sinais opostos, e o de menor módulo tem o sinal de S.'
        ],
        correta: 0,
        res: 'Um produto só é negativo quando os fatores têm sinais opostos; na soma vence o sinal do de maior módulo.'
      },
      {
        id: 'm69-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 30,
        q: 'Observe o modelo de área abaixo para <strong>(x + 3)(x + 4)</strong>. Qual trinômio ele representa?',
        svg: mkGrade2x2('Modelo de área (x + 3)(x + 4)', 'Malha distributiva (x + 3)(x + 4)', 'x', '+4', 'x', '+3', ['x²', '4x', '3x', '12']),
        alts: ['x² + 12x + 7', 'x² + 7x + 7', 'x² + 12x + 12', 'x² + 7x + 12'],
        correta: 3,
        res: 'Somando as 4 áreas da malha: x² + 3x + 4x + 12 = x² + 7x + 12.'
      },
      {
        id: 'm69-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 30,
        q: 'No método de Soma e Produto, por que é mais rápido começar listando os divisores de <strong>P</strong>?',
        alts: [
          'Porque existem finitos pares inteiros cujo produto é P.',
          'Porque P é sempre primo.',
          'Porque S não influencia os sinais.',
          'Porque P sempre vale 1.'
        ],
        correta: 0,
        res: 'Há infinitos pares com soma S, mas poucos pares inteiros com produto P — reduzindo as tentativas.'
      },
      {
        id: 'm69-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 30,
        q: 'Qual é a forma fatorada de <strong>x² + 9x + 20</strong>?',
        alts: ['(x + 2)(x + 10)', '(x + 4)(x + 5)', '(x − 4)(x − 5)', '(x + 1)(x + 20)'],
        correta: 1,
        res: 'Procuramos soma 9 e produto 20: 4 + 5 = 9 e 4 · 5 = 20 ⇒ (x + 4)(x + 5).'
      },
      {
        id: 'm69-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 60,
        q: 'Fatore o trinômio <strong>x² − 2x − 15</strong>:',
        alts: ['(x + 5)(x − 3)', '(x − 1)(x + 15)', '(x + 3)(x − 5)', '(x − 3)(x − 5)'],
        correta: 2,
        res: 'Como P = −15 < 0 e S = −2 < 0, o de maior módulo é negativo: (+3) e (−5) ⇒ (x + 3)(x − 5).'
      },
      {
        id: 'm69-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 60,
        q: 'Fatore <strong>x² − 8x + 12</strong>:',
        alts: ['(x + 2)(x + 6)', '(x − 3)(x − 4)', '(x − 2)(x − 6)', '(x − 4)(x + 3)'],
        correta: 2,
        res: 'P = +12 e S = −8 pedem dois negativos: (−2) + (−6) = −8 e (−2)(−6) = 12 ⇒ (x − 2)(x − 6).'
      },
      {
        id: 'm69-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 60,
        q: 'Quando fatoramos <strong>x² + 5x − 14</strong>, os dois números constantes têm qual configuração?',
        alts: [
          'Ambos negativos (−7 e −2).',
          'Ambos positivos (+7 e +2).',
          'Sinais opostos, sendo −7 e +2.',
          'Sinais opostos, sendo +7 e −2.'
        ],
        correta: 3,
        res: 'P = −14 < 0 exige sinais opostos; S = +5 > 0 coloca o sinal positivo no de maior módulo: +7 e −2.'
      },
      {
        id: 'm69-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 60,
        q: 'Fatore colocando o fator comum antes da Soma e Produto: <strong>2x² + 14x + 24</strong>.',
        alts: [
          '2(x + 2)(x + 6)',
          '2(x + 3)(x + 4)',
          '(2x + 3)(x + 8)',
          '2(x − 3)(x − 4)'
        ],
        correta: 1,
        res: 'Evidenciando 2: 2(x² + 7x + 12). Com S = 7 e P = 12, temos 3 e 4 ⇒ 2(x + 3)(x + 4).'
      },
      {
        id: 'm69-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 90,
        q: 'Simplificando a fração algébrica <strong>' + F('x² − x − 12', 'x² − 16') + '</strong> (para x ≠ ±4), obtemos:',
        svg: mkFluxo('Simplificação de fração algébrica por fatoração', 'Fatorar → Cancelar', [
          ['Numerador', '(x−4)(x+3)'],
          ['Denominador', '(x−4)(x+4)'],
          ['Resultado', 'cancelar x−4']
        ], 'Restrição: x ≠ 4 e x ≠ −4'),
        alts: [
          F('x + 3', 'x + 4'),
          F('x − 3', 'x + 4'),
          F('x + 3', 'x − 4'),
          F('x − 4', 'x + 4')
        ],
        correta: 0,
        res: 'x² − x − 12 = (x − 4)(x + 3) e x² − 16 = (x − 4)(x + 4). Cancelando (x − 4) resta (x + 3)/(x + 4).'
      },
      {
        id: 'm69-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69–70', tempo: 90,
        q: 'Sabendo que <strong>x² + bx − 18</strong> se fatora em dois binômios de coeficientes inteiros <strong>(x + m)(x + n)</strong>, qual dos valores abaixo <strong>NÃO</strong> pode ser <em>b</em>?',
        alts: ['3', '7', '17', '5'],
        correta: 3,
        res: 'Pares de produto −18: (6, −3) → soma 3; (9, −2) → soma 7; (18, −1) → soma 17. Nenhum par dá soma 5.'
      }
    ]
  };

  // 33) Módulos 71 e 72 — Soma e diferença de dois cubos
  window.CMAT_ARENA_BANCO['9ef-l04-mod-71-72'] = {
    titulo: 'Soma e diferença de dois cubos',
    referencia: 'Livro 4 • Grupo 4 • Módulos 71 e 72',
    moduloAnterior: 'Trinômio do 2º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 69 e 70',
      titulo: 'O Essencial: Trinômio do 2º Grau (Soma e Produto)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 69 e 70: Trinômio do 2º grau',
        'x² + Sx + P', '(x + m)(x + n)',
        ['1. RELAÇÃO', 'Soma dos dois: m + n = S', 'Produto dos dois: m · n = P'],
        ['2. ESTRATÉGIA', 'Liste primeiro os pares', 'de divisores inteiros de P'],
        ['3. P > 0', 'Mesmo sinal de S:', '(+ e +) ou (− e −)'],
        ['4. P < 0', 'Sinais opostos (+ e −)', 'Maior módulo leva sinal de S']
      ),
      pontos: [
        'Fatoração do trinômio mônico: <strong>x² + Sx + P = (x + m)(x + n)</strong> com <strong>m + n = S</strong> e <strong>m · n = P</strong>.',
        'Comece sempre pelos divisores de <strong>P</strong> para filtrar rapidamente os sinais.',
        'Exemplo-chave: <strong>x² − 2x − 15 = (x + 3)(x − 5)</strong>, pois 3 + (−5) = −2 e 3 · (−5) = −15.'
      ]
    },

    abertura: [
      {
        id: 'm71-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 30,
        q: 'Na fatoração <strong>x² + Sx + P = (x + m)(x + n)</strong>, a letra <strong>S</strong> representa:',
        alts: [
          'A soma m + n.',
          'O produto m · n.',
          'A diferença m² − n².',
          'O quadrado (m + n)².'
        ],
        correta: 0,
        res: 'O coeficiente linear S é a soma m + n dos dois termos constantes.'
      },
      {
        id: 'm71-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 30,
        q: 'Se <strong>P &gt; 0</strong> e <strong>S &gt; 0</strong> em x² + Sx + P, então <em>m</em> e <em>n</em> são:',
        alts: [
          'Ambos negativos.',
          'De sinais opostos.',
          'Ambos positivos.',
          'Iguais a zero.'
        ],
        correta: 2,
        res: 'Produto positivo indica sinais iguais; soma positiva confirma que ambos são positivos.'
      },
      {
        id: 'm71-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 30,
        q: 'Em <strong>x² + 2x − 8</strong>, como P = −8 &lt; 0 e S = +2 &gt; 0, qual número tem maior módulo?',
        alts: ['O negativo.', 'O positivo.', 'Ambos têm o mesmo módulo.', 'Nenhum deles.'],
        correta: 1,
        res: 'Com P < 0 os sinais são opostos; como a soma é positiva (+2), o número positivo (+4) tem maior módulo que −2.'
      },
      {
        id: 'm71-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 30,
        q: 'Fatorando <strong>x² + 7x + 12</strong>, encontramos:',
        alts: ['(x + 2)(x + 6)', '(x − 3)(x − 4)', '(x + 1)(x + 12)', '(x + 3)(x + 4)'],
        correta: 3,
        res: '3 + 4 = 7 e 3 · 4 = 12, logo x² + 7x + 12 = (x + 3)(x + 4).'
      },
      {
        id: 'm71-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 30,
        q: 'Qual expressão é equivalente ao produto notável <strong>a² − b²</strong>?',
        alts: ['(a − b)²', '(a + b)²', 'a² + b²', '(a + b)(a − b)'],
        correta: 3,
        res: 'A diferença de dois quadrados fatora-se como produto da soma pela diferença: (a + b)(a − b).'
      },
      {
        id: 'm71-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 60,
        q: 'Fatore o trinômio <strong>x² − 5x − 14</strong>:',
        alts: ['(x + 7)(x − 2)', '(x + 2)(x − 7)', '(x − 2)(x − 7)', '(x + 14)(x − 1)'],
        correta: 1,
        res: 'P = −14 e S = −5 ⇒ +2 e −7 (2 − 7 = −5 e 2 · (−7) = −14) ⇒ (x + 2)(x − 7).'
      },
      {
        id: 'm71-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 60,
        q: 'Qual é o valor de <strong>∛64</strong> e <strong>∛125</strong>, úteis para reconhecer cubos perfeitos?',
        alts: ['8 e 25', '4 e 25', '4 e 5', '8 e 5'],
        correta: 2,
        res: '4³ = 64 e 5³ = 125. Reconhecer cubos perfeitos (1, 8, 27, 64, 125…) prepara a fatoração de cubos.'
      },
      {
        id: 'm71-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69–70', tempo: 60,
        q: 'Quais são os valores de <strong>m</strong> e <strong>n</strong> na fatoração de <strong>x² − 11x + 28 = (x + m)(x + n)</strong>?',
        alts: ['−4 e −7 (soma −11)', '+4 e +7 (soma +11)', '−2 e −14 (soma −16)', '+4 e −7 (soma −3)'],
        correta: 0,
        res: 'Com P = +28 e S = −11, os dois números são negativos: −4 e −7, pois (−4) + (−7) = −11 e (−4)·(−7) = 28.'
      }
    ],

    fechamento: [
      {
        id: 'm71-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 30,
        q: 'Qual é a regra de sinais <strong>M.O.P.</strong> na fatoração da <strong>soma e diferença de cubos</strong>?',
        svg: mkCards('Regra M.O.P. para soma e diferença de cubos', 'Regra dos Sinais M.O.P.', [
          { t: 'M — Mesmo', v: '(a ± b)', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'O — Oposto', v: '∓ ab', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' },
          { t: 'P — Positivo', v: '+ b²', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], 'O termo do meio é ±ab, nunca ±2ab!'),
        alts: [
          'Mesmo sinal no binômio, Oposto no termo ab e sempre Positivo em b².',
          'Todos os sinais positivos nos dois fatores.',
          'Sinais alternados começando sempre por negativo.',
          'Oposto no binômio e mesmo sinal no termo ab.'
        ],
        correta: 0,
        res: 'a³ + b³ = (a + b)(a² − ab + b²) e a³ − b³ = (a − b)(a² + ab + b²): Mesmo, Oposto, sempre Positivo.'
      },
      {
        id: 'm71-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 30,
        q: 'Qual é a diferença crucial entre o trinômio <strong>a² − ab + b²</strong> (da soma de cubos) e um <strong>TQP</strong>?',
        alts: [
          'O sinal de b² é negativo.',
          'O termo central é −ab e não −2ab.',
          'O expoente de a é 3.',
          'Não há diferença: ambos são TQP.'
        ],
        correta: 1,
        res: 'Em um TQP o termo central é ±2ab; na fatoração de cubos aparece apenas ±ab, impedindo nova fatoração real.'
      },
      {
        id: 'm71-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 30,
        q: 'Em relação ao conjunto dos números reais ℝ, qual afirmação é verdadeira?',
        alts: [
          'Nem a² + b² nem a³ + b³ podem ser fatorados.',
          'a² + b² se fatora, mas a³ + b³ não.',
          'a³ + b³ sempre se fatora nos reais, ao contrário de a² + b².',
          'Ambos se fatoram como (a + b)² e (a + b)³.'
        ],
        correta: 2,
        res: 'A soma de dois quadrados não fatora em ℝ, mas a soma de dois cubos sim: (a + b)(a² − ab + b²).'
      },
      {
        id: 'm71-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 30,
        q: 'Fatore a soma de cubos <strong>x³ + 8</strong>:',
        alts: [
          '(x + 2)(x² + 2x + 4)',
          '(x − 2)(x² + 2x + 4)',
          '(x + 2)(x² − 4x + 4)',
          '(x + 2)(x² − 2x + 4)'
        ],
        correta: 3,
        res: 'x³ + 2³ = (x + 2)(x² − 2x + 4), seguindo M.O.P. (+, −, +).'
      },
      {
        id: 'm71-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 30,
        q: 'Para aplicar <strong>a³ − b³</strong> em <strong>27x³ − 64</strong>, quais são as raízes cúbicas <em>a</em> e <em>b</em>?',
        alts: ['a = 3x e b = 4', 'a = 9x e b = 8', 'a = 3x e b = 8', 'a = 27x e b = 4'],
        correta: 0,
        res: '∛(27x³) = 3x e ∛64 = 4, pois (3x)³ = 27x³ e 4³ = 64.'
      },
      {
        id: 'm71-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 30,
        q: 'Fatore a diferença de cubos <strong>x³ − 27</strong>:',
        alts: [
          '(x − 3)(x² − 3x + 9)',
          '(x − 3)(x² + 3x + 9)',
          '(x + 3)(x² − 3x + 9)',
          '(x − 3)(x² + 6x + 9)'
        ],
        correta: 1,
        res: 'x³ − 3³ = (x − 3)(x² + 3x + 9), com sinais M.O.P. (−, +, +).'
      },
      {
        id: 'm71-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 60,
        q: 'Fatore completamente <strong>x³ + 27</strong> e identifique o termo central do trinômio:',
        alts: ['+3x', '−6x', '−3x', '+6x'],
        correta: 2,
        res: 'x³ + 27 = (x + 3)(x² − 3x + 9); o termo central tem sinal oposto e vale −3x.'
      },
      {
        id: 'm71-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 60,
        q: 'Fatore completamente <strong>8x³ − 125y³</strong>:',
        alts: [
          '(2x − 5y)(4x² + 20xy + 25y²)',
          '(2x + 5y)(4x² − 10xy + 25y²)',
          '(2x − 5y)(4x² − 10xy + 25y²)',
          '(2x − 5y)(4x² + 10xy + 25y²)'
        ],
        correta: 3,
        res: 'Com a = 2x e b = 5y: (2x − 5y)[(2x)² + (2x)(5y) + (5y)²] = (2x − 5y)(4x² + 10xy + 25y²).'
      },
      {
        id: 'm71-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 60,
        q: 'Qual erro acontece quando alguém fatora <strong>a³ − b³</strong> como <strong>(a − b)³</strong>?',
        alts: [
          'Esquece que (a − b)³ gera também −3a²b + 3ab².',
          'Troca o sinal de b³.',
          'Divide os expoentes por 2.',
          'Não há erro: são identidades iguais.'
        ],
        correta: 0,
        res: '(a − b)³ = a³ − 3a²b + 3ab² − b³, diferente da diferença de cubos a³ − b³.'
      },
      {
        id: 'm71-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 60,
        q: 'Simplifique a fração algébrica <strong>' + F('x³ + 1', 'x + 1') + '</strong> (para x ≠ −1):',
        alts: ['x² + x + 1', 'x² − x + 1', 'x² − 1', 'x² − 2x + 1'],
        correta: 1,
        res: 'x³ + 1 = (x + 1)(x² − x + 1). Cancelando (x + 1) resta x² − x + 1.'
      },
      {
        id: 'm71-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 90,
        q: 'Ao fatorar <strong>2x³ − 16</strong> nos números reais, qual é o primeiro passo obrigatório antes de aplicar cubos?',
        svg: mkFluxo('Fatoração completa de 2x³ − 16', 'Fator Comum → Cubos', [
          ['1. Evidência', '2(x³ − 8)'],
          ['2. Raízes ∛', 'x e 2'],
          ['3. M.O.P.', '2(x−2)(x²+2x+4)']
        ], '2 e 16 não são cubos perfeitos antes de evidenciar'),
        alts: [
          'Extrair raiz quadrada de 2.',
          'Escrever como (2x − 4)(4x² + 8x + 16).',
          'Colocar o fator comum 2 em evidência: 2(x³ − 8).',
          'Agrupar em pares.'
        ],
        correta: 2,
        res: '2 e 16 não são cubos perfeitos; evidenciando 2 surge x³ − 8 = x³ − 2³, permitindo fatorar completamente.'
      },
      {
        id: 'm71-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71–72', tempo: 90,
        q: 'Qual é o valor numérico da expressão <strong>' + F('a³ − b³', 'a − b') + '</strong> quando <strong>a = 5</strong> e <strong>b = 2</strong>?',
        alts: ['9', '27', '19', '39'],
        correta: 3,
        res: '(a³ − b³)/(a − b) = a² + ab + b² = 25 + 10 + 4 = 39 (confirmando: (125 − 8)/3 = 117/3 = 39).'
      }
    ]
  };

  // =========================================================================
  // LIVRO 5 • CAPÍTULO 9 — EQUAÇÃO DO 2º GRAU (Módulos 73–81)
  // =========================================================================

  // 34) Módulos 73 e 74 — Equação do 2º grau (OPENER: apenas fechamento 12q)
  window.CMAT_ARENA_BANCO['9ef-l05-mod-73-74'] = {
    titulo: 'Equação do 2º grau',
    referencia: 'Livro 5 • Grupo 5 • Módulos 73 e 74',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'm73-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Na forma reduzida <strong>ax² + bx + c = 0</strong>, qual restrição garante que a equação seja realmente do <strong>2º grau</strong>?',
        alts: ['a ≠ 0', 'b ≠ 0', 'c ≠ 0', 'a &gt; 0'],
        correta: 0,
        res: 'Se a = 0, o termo ax² desaparece e a equação deixa de ser do 2º grau.'
      },
      {
        id: 'm73-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Na equação <strong>5 − 3x² + x = 0</strong>, quais são corretamente os coeficientes <em>a</em>, <em>b</em> e <em>c</em>?',
        svg: mkCards('Identificação de coeficientes em 5 − 3x² + x = 0', 'Ordem não muda os coeficientes!', [
          { t: 'a (de x²)', v: '−3', bg: '#fef2f2', bd: '#ef4444', tc: '#991b1b', vc: '#dc2626' },
          { t: 'b (de x)', v: '+1', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'c (const.)', v: '+5', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], 'Sempre leia junto com o sinal que antecede cada termo'),
        alts: [
          'a = 5, b = −3, c = 1',
          'a = −3, b = 1, c = 5',
          'a = 3, b = 1, c = 5',
          'a = −3, b = 5, c = 1'
        ],
        correta: 1,
        res: 'Ordenando: −3x² + 1x + 5 = 0. Portanto a = −3, b = 1 e c = 5.'
      },
      {
        id: 'm73-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Em uma equação incompleta do tipo <strong>ax² + bx = 0</strong> (com <em>c = 0</em>), qual número é <strong>sempre</strong> uma de suas raízes?',
        alts: ['1', '−1', '0', 'a'],
        correta: 2,
        res: 'Fatorando x(ax + b) = 0, o primeiro fator anula-se sempre em x = 0.'
      },
      {
        id: 'm73-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Qual é o conjunto solução em ℝ de <strong>x² − 25 = 0</strong>?',
        alts: ['{5}', '{−25, 25}', '{0, 5}', '{−5, 5}'],
        correta: 3,
        res: 'Isolando x² = 25, temos x = ±√25 = ±5 ⇒ S = {−5, 5}.'
      },
      {
        id: 'm73-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Quando uma equação do 2º grau é classificada como <strong>completa</strong>?',
        alts: [
          'Quando a ≠ 0, b ≠ 0 e c ≠ 0.',
          'Quando todas as raízes são inteiras.',
          'Quando a = 1 e b = 0.',
          'Quando possui duas raízes positivas.'
        ],
        correta: 0,
        res: 'Uma equação do 2º grau é completa quando todos os três coeficientes (a, b e c) são diferentes de zero.'
      },
      {
        id: 'm73-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Resolva em ℝ a equação incompleta <strong>2x² − 8x = 0</strong>:',
        alts: ['S = {−4, 4}', 'S = {0, 4}', 'S = {0, 2}', 'S = {2, 4}'],
        correta: 1,
        res: 'Colocando 2x em evidência: 2x(x − 4) = 0 ⇒ x = 0 ou x = 4.'
      },
      {
        id: 'm73-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Qual é o conjunto solução em ℝ da equação <strong>x² + 9 = 0</strong>?',
        alts: ['{−3, 3}', '{3}', '∅ (vazio)', '{0, −9}'],
        correta: 2,
        res: 'Isolando x² = −9, não existe número real cujo quadrado seja negativo ⇒ S = ∅.'
      },
      {
        id: 'm73-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Reduza <strong>(x + 3)² = 6x + 25</strong> à forma geral e encontre suas raízes em ℝ:',
        svg: mkFluxo('Redução de (x + 3)² = 6x + 25', 'Reduzir → Isolar', [
          ['Expandir', 'x²+6x+9 = 6x+25'],
          ['Reduzir', 'x² − 16 = 0'],
          ['Raízes', 'x = ±4']
        ], 'Os termos +6x se cancelam: b = 0!'),
        alts: ['S = {4}', 'S = {0, 4}', 'S = {−16, 16}', 'S = {−4, 4}'],
        correta: 3,
        res: 'x² + 6x + 9 = 6x + 25 ⇒ x² − 16 = 0 ⇒ x² = 16 ⇒ S = {−4, 4}.'
      },
      {
        id: 'm73-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Na equação <strong>3x² = 12x</strong>, por que <strong>dividir os dois membros por x</strong> é um erro grave?',
        alts: [
          'Porque elimina a solução válida x = 0.',
          'Porque muda o grau para 3.',
          'Porque torna a equação impossível.',
          'Porque inverte o sinal da raiz 4.'
        ],
        correta: 0,
        res: 'Não se pode dividir por uma incógnita que pode valer 0: isso faz perder a raiz x = 0. O correto é fatorar x(3x − 12) = 0.'
      },
      {
        id: 'm73-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Qual é o conjunto solução em ℝ de <strong>4x² − 1 = 0</strong>?',
        alts: [
          '{−1, 1}',
          '{−1/2, 1/2}',
          '{−1/4, 1/4}',
          '{0, 1/2}'
        ],
        correta: 1,
        res: '4x² = 1 ⇒ x² = 1/4 ⇒ x = ±1/2 ⇒ S = {−1/2, 1/2}.'
      },
      {
        id: 'm73-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 90,
        q: 'Para que a equação <strong>(k − 3)x² + 5x − 2 = 0</strong> seja uma equação do <strong>2º grau</strong>, o parâmetro <em>k</em> deve satisfazer:',
        alts: ['k ≠ 0', 'k &gt; 3', 'k ≠ 3', 'k = 3'],
        correta: 2,
        res: 'O coeficiente líder é a = k − 3. Exigimos a ≠ 0 ⇒ k − 3 ≠ 0 ⇒ k ≠ 3.'
      },
      {
        id: 'm73-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 90,
        q: 'O dobro do quadrado de um número positivo é igual a <strong>50</strong>. Qual é esse número?',
        alts: ['10', '25', '√50', '5'],
        correta: 3,
        res: '2x² = 50 ⇒ x² = 25 ⇒ x = ±5. Como o número é positivo, x = 5.'
      }
    ]
  };

  // 35) Módulos 75 e 76 — Fórmula de Bhaskara
  window.CMAT_ARENA_BANCO['9ef-l05-mod-75-76'] = {
    titulo: 'Fórmula de Bhaskara',
    referencia: 'Livro 5 • Grupo 5 • Módulos 75 e 76',
    moduloAnterior: 'Equação do 2º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 73 e 74',
      titulo: 'O Essencial: Equação do 2º Grau e Incompletas',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 73 e 74: Equação do 2º grau',
        'ax²+bx+c=0', 'a, b, c ∈ ℝ e a ≠ 0',
        ['1. COEFICIENTES', 'Leia com sinal e ordem:', 'a em x², b em x, c livre'],
        ['2. INCOMPLETA c = 0', 'ax² + bx = 0 → x(ax+b)=0', 'Uma raiz é sempre 0'],
        ['3. INCOMPLETA b = 0', 'ax² + c = 0 → x² = −c/a', 'Raízes opostas ±√(−c/a)'],
        ['4. b = 0 e c = 0', 'ax² = 0', 'Raiz única x = 0']
      ),
      pontos: [
        'A forma reduzida exige <strong>a ≠ 0</strong>: leia sempre <em>a</em>, <em>b</em> e <em>c</em> com seus respectivos sinais.',
        'Quando <strong>c = 0</strong>, coloque <strong>x</strong> em evidência (nunca divida por x!).',
        'Quando <strong>b = 0</strong>, isole <strong>x² = −c/a</strong>: se negativo, não há solução em ℝ.'
      ]
    },

    abertura: [
      {
        id: 'm75-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Na equação <strong>2x² − 7x + 3 = 0</strong>, quais são os coeficientes <em>a</em>, <em>b</em> e <em>c</em>?',
        alts: [
          'a = 2, b = −7, c = 3',
          'a = 2, b = 7, c = 3',
          'a = −7, b = 2, c = 3',
          'a = 2, b = −7, c = −3'
        ],
        correta: 0,
        res: 'Cada coeficiente carrega o sinal que o antecede: a = 2, b = −7 e c = 3.'
      },
      {
        id: 'm75-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Para resolver <strong>x² + 5x = 0</strong> sem fórmula, qual é a técnica correta?',
        alts: [
          'Isolar x² = 5x e tirar raiz.',
          'Colocar x em evidência: x(x + 5) = 0.',
          'Somar 25 aos dois membros apenas.',
          'Dividir ambos os lados por x.'
        ],
        correta: 1,
        res: 'Fatorar x(x + 5) = 0 preserva as duas raízes: x = 0 e x = −5.'
      },
      {
        id: 'm75-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Qual é o valor de <strong>(−5)²</strong> (armadilha clássica ao calcular b²)?',
        alts: ['−25', '−10', '+25', '+10'],
        correta: 2,
        res: 'Com parênteses, (−5)² = (−5) · (−5) = +25. O quadrado de qualquer número real é não negativo.'
      },
      {
        id: 'm75-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Resolva em ℝ: <strong>3x² − 12 = 0</strong>.',
        alts: ['S = {−4, 4}', 'S = {0, 2}', 'S = {2}', 'S = {−2, 2}'],
        correta: 3,
        res: '3x² = 12 ⇒ x² = 4 ⇒ x = ±2 ⇒ S = {−2, 2}.'
      },
      {
        id: 'm75-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Uma equação do 2º grau incompleta da forma <strong>ax² = 0</strong> (com a ≠ 0) tem qual conjunto solução?',
        alts: ['{0}', '∅', '{−a, a}', '{0, a}'],
        correta: 0,
        res: 'Dividindo por a ≠ 0 temos x² = 0, logo a única raiz real é x = 0.'
      },
      {
        id: 'm75-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 60,
        q: 'Quais são as raízes de <strong>x² − 6x + 9 = 0</strong> usando o TQP?',
        alts: ['{−3, 3}', '{3} (raiz dupla)', '{0, 3}', '{−3}'],
        correta: 1,
        res: 'x² − 6x + 9 = (x − 3)² = 0 ⇒ x = 3 (raiz real dupla).'
      },
      {
        id: 'm75-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 60,
        q: 'Na expressão <strong>x² + 6x</strong>, qual número devemos somar para <strong>completar o quadrado</strong>?',
        alts: ['3', '6', '9', '36'],
        correta: 2,
        res: 'Metade de 6 é 3, e 3² = 9: x² + 6x + 9 = (x + 3)².'
      },
      {
        id: 'm75-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 60,
        q: 'Reescreva <strong>(x − 1)(x + 4) = 0</strong> na forma reduzida <strong>ax² + bx + c = 0</strong>:',
        alts: [
          'x² − 3x − 4 = 0',
          'x² + 3x + 4 = 0',
          'x² − 5x − 4 = 0',
          'x² + 3x − 4 = 0'
        ],
        correta: 3,
        res: 'Expandindo: x² + 4x − x − 4 = x² + 3x − 4 = 0.'
      }
    ],

    fechamento: [
      {
        id: 'm75-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 30,
        q: 'Qual é a expressão correta do <strong>discriminante Δ</strong> na fórmula de Bhaskara?',
        alts: ['Δ = b² − 4ac', 'Δ = b² + 4ac', 'Δ = −b ± 4ac', 'Δ = 4ac − b²'],
        correta: 0,
        res: 'O discriminante de ax² + bx + c = 0 é sempre Δ = b² − 4ac.'
      },
      {
        id: 'm75-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 30,
        q: 'Na fórmula de Bhaskara <strong>x = ' + F('−b ± √Δ', '2a') + '</strong>, o denominador <strong>2a</strong> divide:',
        alts: [
          'Apenas √Δ.',
          'Tanto −b quanto ±√Δ juntos.',
          'Apenas −b.',
          'Apenas o sinal de Δ.'
        ],
        correta: 1,
        res: 'O traço de fração abrange o numerador inteiro (−b ± √Δ), dividindo ambos os termos por 2a.'
      },
      {
        id: 'm75-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 30,
        q: 'Se <strong>b = −5</strong> na equação do 2º grau, qual deve ser o valor de <strong>−b</strong> e de <strong>b²</strong> em Bhaskara?',
        alts: [
          '−b = −5 e b² = −25',
          '−b = +5 e b² = −25',
          '−b = +5 e b² = +25',
          '−b = −5 e b² = +25'
        ],
        correta: 2,
        res: '−(−5) = +5 e (−5)² = +25. O uso de parênteses evita as duas armadilhas mais comuns!'
      },
      {
        id: 'm75-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 30,
        q: 'Calcule o discriminante <strong>Δ</strong> da equação <strong>x² − 5x + 6 = 0</strong>:',
        svg: mkCards('Cálculo de Δ em x² − 5x + 6 = 0', 'Δ = b² − 4ac', [
          { t: 'a', v: '1', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'b', v: '−5', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' },
          { t: 'c', v: '6', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], '(−5)² − 4 · 1 · 6'),
        alts: ['49', '−1', '24', '1'],
        correta: 3,
        res: 'Δ = (−5)² − 4 · 1 · 6 = 25 − 24 = 1.'
      },
      {
        id: 'm75-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 30,
        q: 'Em <strong>ax² + bx + c = 0</strong>, quando <strong>a</strong> e <strong>c</strong> têm sinais opostos, o termo <strong>−4ac</strong> fica:',
        alts: ['Positivo.', 'Negativo.', 'Igual a zero.', 'Igual a b².'],
        correta: 0,
        res: 'Se a · c < 0, então −4 · (a · c) > 0, garantindo Δ = b² + |4ac| > 0.'
      },
      {
        id: 'm75-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 30,
        q: 'Qual é o conjunto solução de <strong>x² − 5x + 6 = 0</strong>?',
        alts: ['{−2, −3}', '{2, 3}', '{1, 6}', '{−1, 6}'],
        correta: 1,
        res: 'Com Δ = 1: x = (5 ± 1)/2 ⇒ x₁ = 2 e x₂ = 3.'
      },
      {
        id: 'm75-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 60,
        q: 'Resolva em ℝ pela fórmula de Bhaskara: <strong>2x² − 3x − 2 = 0</strong>.',
        alts: [
          '{−2, 1/2}',
          '{1/2, 2}',
          '{−1/2, 2}',
          '{−1, 2}'
        ],
        correta: 2,
        res: 'Δ = (−3)² − 4·2·(−2) = 9 + 16 = 25. x = (3 ± 5)/4 ⇒ x₁ = −2/4 = −1/2 e x₂ = 8/4 = 2.'
      },
      {
        id: 'm75-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 60,
        q: 'Para facilitar os cálculos em <strong>2x² − 10x + 12 = 0</strong> antes de aplicar Bhaskara, podemos:',
        alts: [
          'Somar 2 a todos os coeficientes.',
          'Trocar o sinal apenas do termo c.',
          'Apagar o coeficiente 2 sem alterar os outros.',
          'Dividir todos os termos da equação por 2.'
        ],
        correta: 3,
        res: 'Dividir toda a equação por uma constante não nula preserva as raízes: x² − 5x + 6 = 0.'
      },
      {
        id: 'm75-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 60,
        q: 'Qual é o conjunto solução de <strong>x² − 4x − 12 = 0</strong>?',
        alts: ['{−2, 6}', '{2, −6}', '{−3, 4}', '{3, 4}'],
        correta: 0,
        res: 'Δ = 16 + 48 = 64 ⇒ x = (4 ± 8)/2 ⇒ x₁ = −2 e x₂ = 6.'
      },
      {
        id: 'm75-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 60,
        q: 'Resolva <strong>x² + 2x + 5 = 0</strong> em ℝ:',
        svg: mkParabola('Parábola sem raízes reais (Δ < 0)', 'Interpretação de Δ = −16 < 0', 'neg', ['Δ = −16 < 0', 'Sem raiz real', 'S = ∅']),
        alts: ['{−1, 5}', '∅ (sem raízes reais)', '{1, −5}', '{−2, 2}'],
        correta: 1,
        res: 'Δ = 2² − 4·1·5 = 4 − 20 = −16 < 0. Como não existe √−16 em ℝ, S = ∅.'
      },
      {
        id: 'm75-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 90,
        q: 'Na equação <strong>x² − 4x + 1 = 0</strong>, as raízes irracionais simplificadas são:',
        alts: ['4 ± 2√3', '2 ± 2√3', '2 ± √3', '4 ± √12'],
        correta: 2,
        res: 'Δ = 16 − 4 = 12 ⇒ √12 = 2√3. Assim x = (4 ± 2√3)/2 = 2 ± √3.'
      },
      {
        id: 'm75-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75–76', tempo: 90,
        q: 'Qual é a <strong>maior raiz</strong> da equação <strong>3x² − 7x + 2 = 0</strong>?',
        alts: ['1/3', '3', '1', '2'],
        correta: 3,
        res: 'Δ = 49 − 24 = 25 ⇒ x = (7 ± 5)/6 ⇒ x₁ = 1/3 e x₂ = 2. A maior raiz é 2.'
      }
    ]
  };

  // 36) Módulo 77 — Das raízes ao trinômio do 2º grau
  window.CMAT_ARENA_BANCO['9ef-l05-mod-77'] = {
    titulo: 'Das raízes ao trinômio do 2º grau',
    referencia: 'Livro 5 • Grupo 5 • Módulo 77',
    moduloAnterior: 'Fórmula de Bhaskara',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 75 e 76',
      titulo: 'O Essencial: Fórmula de Bhaskara',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 75 e 76: Fórmula de Bhaskara',
        'Bhaskara', 'x = (−b ± √Δ) / (2a)',
        ['1. DISCRIMINANTE', 'Calcule Δ primeiro:', 'Δ = b² − 4ac'],
        ['2. PARÊNTESES', 'Se b = −5:', '(−5)² = +25 e −b = +5'],
        ['3. TRAÇO COMPLETO', '2a divide todo o numerador', '(−b ± √Δ) / (2a)'],
        ['4. DICA RÁPIDA', 'Simplifique coeficientes', 'múltiplos antes de calcular']
      ),
      pontos: [
        'Primeiro calcule <strong>Δ = b² − 4ac</strong>; depois aplique <strong>x = ' + F('−b ± √Δ', '2a') + '</strong>.',
        'Proteja sempre <strong>b</strong> negativo com parênteses em <strong>b²</strong> e inverta o sinal em <strong>−b</strong>.',
        'O denominador <strong>2a</strong> divide <em>−b</em> e <em>±√Δ</em> juntos.'
      ]
    },

    abertura: [
      {
        id: 'm77-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 30,
        q: 'Na fórmula de Bhaskara, se o discriminante for <strong>Δ = 0</strong>, as duas raízes reais são:',
        alts: [
          'Reais e iguais (raiz dupla).',
          'Inexistentes em ℝ.',
          'Opostas (r e −r).',
          'Sempre iguais a 0.'
        ],
        correta: 0,
        res: 'Com √Δ = 0, tanto −b + 0 quanto −b − 0 resultam em −b/(2a): uma raiz real dupla.'
      },
      {
        id: 'm77-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 30,
        q: 'Para calcular <strong>Δ</strong> em <strong>x² + x − 6 = 0</strong>, usamos:',
        alts: [
          'Δ = 1² − 4 · 1 · 6',
          'Δ = 1² − 4 · 1 · (−6)',
          'Δ = (−6)² − 4 · 1 · 1',
          'Δ = 1 + 6 − 4'
        ],
        correta: 1,
        res: 'Com a = 1, b = 1 e c = −6: Δ = 1² − 4·1·(−6) = 1 + 24 = 25.'
      },
      {
        id: 'm77-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 30,
        q: 'Qual é o valor de <strong>√Δ</strong> quando <strong>Δ = 49</strong>?',
        alts: ['24,5', '49', '7', '±49'],
        correta: 2,
        res: 'A raiz quadrada principal de 49 é 7 (o sinal ± já aparece antes do radical na fórmula).'
      },
      {
        id: 'm77-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 30,
        q: 'Quais são as raízes de <strong>x² + x − 6 = 0</strong>?',
        alts: ['{−2, 3}', '{2, 3}', '{−3, −2}', '{−3, 2}'],
        correta: 3,
        res: 'Δ = 25 ⇒ x = (−1 ± 5)/2 ⇒ x₁ = −3 e x₂ = 2.'
      },
      {
        id: 'm77-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 30,
        q: 'Se <strong>x = −4</strong> é raiz de uma equação do 2º grau, qual fator se anula quando substituímos x = −4?',
        alts: ['(x + 4)', '(x − 4)', '(x² − 4)', '(4x + 1)'],
        correta: 0,
        res: 'Pois x − (−4) = x + 4; quando x = −4, temos −4 + 4 = 0.'
      },
      {
        id: 'm77-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 60,
        q: 'Simplificando a equação <strong>3x² + 3x − 18 = 0</strong> pela divisão por 3, obtemos:',
        alts: [
          'x² + 3x − 6 = 0',
          'x² + x − 6 = 0',
          'x² − x − 6 = 0',
          'x² + x − 18 = 0'
        ],
        correta: 1,
        res: 'Dividindo cada termo por 3: (3/3)x² + (3/3)x − (18/3) = x² + x − 6 = 0.'
      },
      {
        id: 'm77-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 60,
        q: 'Qual é o valor de <strong>Δ</strong> em <strong>x² − 2x + 1 = 0</strong>?',
        alts: ['4', '8', '0', '−4'],
        correta: 2,
        res: 'Δ = (−2)² − 4 · 1 · 1 = 4 − 4 = 0 (raiz dupla x = 1).'
      },
      {
        id: 'm77-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75–76', tempo: 60,
        q: 'Resolva <strong>x² − 7x + 10 = 0</strong>:',
        alts: ['{−2, −5}', '{−2, 5}', '{1, 10}', '{2, 5}'],
        correta: 3,
        res: 'Δ = 49 − 40 = 9 ⇒ x = (7 ± 3)/2 ⇒ x₁ = 2 e x₂ = 5.'
      }
    ],

    fechamento: [
      {
        id: 'm77-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 30,
        q: 'Conhecendo as raízes reais <em>x₁</em> e <em>x₂</em> de <strong>ax² + bx + c</strong> (a ≠ 0), sua forma fatorada é:',
        alts: [
          'a(x − x₁)(x − x₂)',
          '(x − x₁)(x − x₂)',
          'a(x + x₁)(x + x₂)',
          'a(x − x₁)(x + x₂)'
        ],
        correta: 0,
        res: 'A forma fatorada completa inclui obrigatoriamente o coeficiente líder a: a(x − x₁)(x − x₂).'
      },
      {
        id: 'm77-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 30,
        q: 'Qual é o erro mais comum ao fatorar um trinômio com <strong>a ≠ 1</strong>, como <strong>2x² − 10x + 12</strong>?',
        alts: [
          'Somar as raízes em vez de subtrair.',
          'Esquecer de multiplicar os fatores pelo coeficiente líder a = 2.',
          'Trocar o sinal de x².',
          'Usar x³ em vez de x².'
        ],
        correta: 1,
        res: 'Sem o fator 2 na frente, (x − 2)(x − 3) expande para x² − 5x + 6, metade do trinômio original!'
      },
      {
        id: 'm77-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 30,
        q: 'Se uma das raízes de um trinômio mônico é <strong>x₁ = −4</strong>, qual fator corresponde a essa raiz na forma <strong>(x − x₁)</strong>?',
        alts: ['(x − 4)', '(−x − 4)', '(x + 4)', '(x − 1/4)'],
        correta: 2,
        res: 'Substituindo x₁ = −4 em (x − x₁): x − (−4) = x + 4.'
      },
      {
        id: 'm77-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 30,
        q: 'Qual é o trinômio mônico (a = 1) cujas raízes são <strong>1</strong> e <strong>3</strong>?',
        svg: mkFluxo('Construção reversa: das raízes ao trinômio', 'Raízes → Forma Fatorada → Expansão', [
          ['Raízes', 'r₁ = 1, r₂ = 3'],
          ['Fatorada', '(x − 1)(x − 3)'],
          ['Trinômio', 'x² − 4x + 3']
        ], 'Sempre confira substituindo as raízes!'),
        alts: ['x² + 4x + 3', 'x² − 2x + 3', 'x² + 2x − 3', 'x² − 4x + 3'],
        correta: 3,
        res: '(x − 1)(x − 3) = x² − 3x − x + 3 = x² − 4x + 3.'
      },
      {
        id: 'm77-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 30,
        q: 'Se uma equação do 2º grau tem <strong>raiz real dupla x₁ = x₂ = r</strong>, sua forma fatorada é:',
        alts: ['a(x − r)²', 'a(x − r)(x + r)', 'a(x + r)²', 'a(x² − r²)'],
        correta: 0,
        res: 'Substituindo x₁ = x₂ = r em a(x − x₁)(x − x₂), obtemos a(x − r)².'
      },
      {
        id: 'm77-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 30,
        q: 'Fatore o trinômio <strong>2x² − 10x + 12</strong> sabendo que suas raízes são <strong>2</strong> e <strong>3</strong>:',
        alts: [
          '(x − 2)(x − 3)',
          '2(x − 2)(x − 3)',
          '2(x + 2)(x + 3)',
          '12(x − 2)(x − 3)'
        ],
        correta: 1,
        res: 'Com a = 2, x₁ = 2 e x₂ = 3: 2(x − 2)(x − 3).'
      },
      {
        id: 'm77-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 60,
        q: 'Fatore completamente o trinômio <strong>3x² + 3x − 18</strong>:',
        alts: [
          '3(x − 3)(x + 2)',
          '(x + 3)(x − 2)',
          '3(x + 3)(x − 2)',
          '3(x + 6)(x − 1)'
        ],
        correta: 2,
        res: 'As raízes de x² + x − 6 = 0 são −3 e 2. Com a = 3: 3(x − (−3))(x − 2) = 3(x + 3)(x − 2).'
      },
      {
        id: 'm77-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 60,
        q: 'Simplifique a fração <strong>' + F('x² − 5x + 6', 'x² − 9') + '</strong> (para x ≠ ±3):',
        alts: [
          F('x + 2', 'x + 3'),
          F('x − 3', 'x + 3'),
          F('x − 2', 'x − 3'),
          F('x − 2', 'x + 3')
        ],
        correta: 3,
        res: 'Numerador (x − 2)(x − 3) e denominador (x + 3)(x − 3). Cancelando (x − 3) resta (x − 2)/(x + 3).'
      },
      {
        id: 'm77-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 60,
        q: 'Qual é a condição de existência para simplificar <strong>' + F('x² − 5x + 6', 'x² − 9') + '</strong>?',
        alts: ['x ≠ 3 e x ≠ −3', 'x ≠ 2 e x ≠ 3', 'x ≠ 0', 'x &gt; 3'],
        correta: 0,
        res: 'O denominador original x² − 9 = (x − 3)(x + 3) não pode se anular: logo x ≠ 3 e x ≠ −3.'
      },
      {
        id: 'm77-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 60,
        q: 'Reconstrua o trinômio com <strong>a = −1</strong> e raízes <strong>−2</strong> e <strong>5</strong>:',
        alts: [
          'x² − 3x − 10',
          '−x² + 3x + 10',
          '−x² − 3x + 10',
          '−x² + 3x − 10'
        ],
        correta: 1,
        res: '−1 · (x + 2)(x − 5) = −(x² − 3x − 10) = −x² + 3x + 10.'
      },
      {
        id: 'm77-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 90,
        q: 'Por que <strong>x² + 4</strong> <strong>NÃO</strong> pode ser decomposto na forma <strong>a(x − x₁)(x − x₂)</strong> com raízes reais?',
        alts: [
          'Porque seu coeficiente líder é 1.',
          'Porque b = 0 sempre impede fatoração.',
          'Porque Δ = −16 < 0, logo não existem raízes reais x₁ e x₂.',
          'Porque 4 é quadrado perfeito.'
        ],
        correta: 2,
        res: 'A decomposição real só existe quando Δ ≥ 0; com Δ = −16 < 0 não há raízes reais.'
      },
      {
        id: 'm77-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77', tempo: 90,
        q: 'Simplifique <strong>' + F('2x² − 2x − 12', 'x² − 4x + 3') + '</strong> (para x ≠ 1 e x ≠ 3):',
        alts: [
          F('x + 2', 'x − 1'),
          F('2(x − 2)', 'x − 1'),
          F('2(x + 2)', 'x + 1'),
          F('2(x + 2)', 'x − 1')
        ],
        correta: 3,
        res: '2(x² − x − 6) = 2(x − 3)(x + 2) e x² − 4x + 3 = (x − 3)(x − 1). Cancelando (x − 3): 2(x + 2)/(x − 1).'
      }
    ]
  };

  // 37) Módulo 78 — Quantidade de raízes reais
  window.CMAT_ARENA_BANCO['9ef-l05-mod-78'] = {
    titulo: 'Quantidade de raízes reais',
    referencia: 'Livro 5 • Grupo 5 • Módulo 78',
    moduloAnterior: 'Das raízes ao trinômio do 2º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 77',
      titulo: 'O Essencial: Das Raízes ao Trinômio do 2º Grau',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 77: Das raízes ao trinômio do 2º grau',
        'Fatoração', 'a(x − x₁)(x − x₂)',
        ['1. FORMA FATORADA', 'Inclua sempre o coeficiente', 'líder a quando a ≠ 1'],
        ['2. SINAL INVERTIDO', 'Raiz x₁ = −4 vira o fator', '(x − (−4)) = (x + 4)'],
        ['3. RAIZ DUPLA', 'Quando x₁ = x₂ = r:', 'a(x − r)²'],
        ['4. SIMPLIFICAÇÃO', 'Cancele fatores comuns', 'respeitando a C.E.']
      ),
      pontos: [
        'Com raízes reais <em>x₁</em> e <em>x₂</em>: <strong>ax² + bx + c = a(x − x₁)(x − x₂)</strong>.',
        'Nunca esqueça de multiplicar pelo coeficiente <strong>a</strong> quando <em>a ≠ 1</em>.',
        'Fatorar trinômios permite simplificar frações algébricas cancelando fatores comuns.'
      ]
    },

    abertura: [
      {
        id: 'm78-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 30,
        q: 'Qual é a forma fatorada do trinômio <strong>ax² + bx + c</strong> (a ≠ 0) conhecendo suas raízes reais <em>x₁</em> e <em>x₂</em>?',
        alts: [
          'a(x − x₁)(x − x₂)',
          '(x + x₁)(x + x₂)',
          'a(x + x₁)(x + x₂)',
          'a(x² − x₁x₂)'
        ],
        correta: 0,
        res: 'A forma fatorada completa multiplica o coeficiente líder a pelos fatores (x − x₁) e (x − x₂).'
      },
      {
        id: 'm78-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 30,
        q: 'Se uma equação mônica (a = 1) possui raízes <strong>−2</strong> e <strong>5</strong>, seus fatores são:',
        alts: [
          '(x − 2)(x + 5)',
          '(x + 2)(x − 5)',
          '(x − 2)(x − 5)',
          '(x + 2)(x + 5)'
        ],
        correta: 1,
        res: 'Cada raiz entra com sinal trocado: (x − (−2))(x − 5) = (x + 2)(x − 5).'
      },
      {
        id: 'm78-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 30,
        q: 'Na expressão <strong>' + F('(x − 2)(x − 3)', '(x + 3)(x − 3)') + '</strong>, qual fator pode ser cancelado para x ≠ ±3?',
        alts: ['(x − 2)', '(x + 3)', '(x − 3)', 'x²'],
        correta: 2,
        res: 'O fator (x − 3) aparece multiplicando numerador e denominador e é não nulo para x ≠ 3.'
      },
      {
        id: 'm78-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 30,
        q: 'Expandindo <strong>2(x − 1)(x − 4)</strong>, qual trinômio obtemos?',
        alts: [
          'x² − 5x + 4',
          '2x² − 5x + 4',
          '2x² + 10x + 8',
          '2x² − 10x + 8'
        ],
        correta: 3,
        res: '2(x² − 5x + 4) = 2x² − 10x + 8.'
      },
      {
        id: 'm78-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 30,
        q: 'O que acontece quando calculamos o discriminante <strong>Δ = b² − 4ac</strong> em uma equação do 2º grau?',
        alts: [
          'Seu sinal determina quantas raízes reais a equação possui.',
          'Ele sempre indica o valor de x₁.',
          'Ele só existe quando a = 1.',
          'Ele nunca pode ser negativo.'
        ],
        correta: 0,
        res: 'O sinal de Δ decide entre 2 raízes reais distintas (Δ > 0), 1 raiz real dupla (Δ = 0) ou nenhuma (Δ < 0).'
      },
      {
        id: 'm78-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 60,
        q: 'Qual é o trinômio com <strong>a = 2</strong> e raízes <strong>−3</strong> e <strong>1</strong>?',
        alts: [
          '2x² − 4x − 6',
          '2x² + 4x − 6',
          '2x² + 4x + 6',
          'x² + 2x − 3'
        ],
        correta: 1,
        res: '2(x + 3)(x − 1) = 2(x² + 2x − 3) = 2x² + 4x − 6.'
      },
      {
        id: 'm78-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 60,
        q: 'Em uma equação do 2º grau, o termo <strong>√Δ</strong> só representa um número real quando:',
        alts: ['Δ &lt; 0', 'Δ ≠ 0', 'Δ ≥ 0', 'a &gt; 0'],
        correta: 2,
        res: 'Em ℝ não há raiz quadrada de número negativo; portanto precisamos de Δ ≥ 0.'
      },
      {
        id: 'm78-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77', tempo: 60,
        q: 'Calcule <strong>Δ</strong> da equação <strong>x² − 2x − 3 = 0</strong>:',
        alts: ['−8', '4', '12', '16'],
        correta: 3,
        res: 'Δ = (−2)² − 4 · 1 · (−3) = 4 + 12 = 16.'
      }
    ],

    fechamento: [
      {
        id: 'm78-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 30,
        q: 'Quando <strong>Δ &gt; 0</strong> em uma equação do 2º grau com coeficientes reais, a parábola correspondente:',
        svg: mkParabola('Parábola cortando o eixo x em 2 pontos', 'Caso Δ > 0', 'pos', ['Δ > 0', '2 raízes reais', 'e distintas']),
        alts: [
          'Corta o eixo x em 2 pontos distintos.',
          'Tangencia o eixo x em 1 único ponto.',
          'Não toca o eixo x.',
          'Torna-se uma reta horizontal.'
        ],
        correta: 0,
        res: 'Δ > 0 garante duas raízes reais e distintas (x₁ ≠ x₂), ou seja, 2 interseções com o eixo x.'
      },
      {
        id: 'm78-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 30,
        q: 'Quando <strong>Δ = 0</strong>, quantas raízes reais distintas existem e como a parábola se posiciona?',
        svg: mkParabola('Parábola tangenciando o eixo x em 1 ponto', 'Caso Δ = 0', 'zero', ['Δ = 0', '1 raiz real dupla', 'x₁ = x₂']),
        alts: [
          '2 raízes reais distintas; corta em 2 pontos.',
          '1 raiz real dupla; tangencia o eixo x em 1 ponto.',
          'Nenhuma raiz real; não toca o eixo x.',
          'Infinitas raízes reais.'
        ],
        correta: 1,
        res: 'Quando Δ = 0, x₁ = x₂ = −b/(2a): o vértice encosta exatamente no eixo x.'
      },
      {
        id: 'm78-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 30,
        q: 'Se <strong>Δ &lt; 0</strong>, qual é o conjunto solução em ℝ?',
        alts: ['{0}', '{−1, 1}', '∅ (vazio)', '{Δ}'],
        correta: 2,
        res: 'Não existe √Δ em ℝ para Δ negativo; a parábola não toca o eixo x e S = ∅.'
      },
      {
        id: 'm78-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 30,
        q: 'Sem resolver a equação, quantas raízes reais distintas tem <strong>x² − 6x + 9 = 0</strong>?',
        alts: ['Nenhuma', 'Duas distintas', 'Três', 'Uma raiz real dupla'],
        correta: 3,
        res: 'Δ = (−6)² − 4·1·9 = 36 − 36 = 0 ⇒ exatamente uma raiz real dupla (x = 3).'
      },
      {
        id: 'm78-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 30,
        q: 'Para que uma equação do 2º grau admita <strong>raízes reais</strong> (sejam distintas ou iguais), devemos impor:',
        alts: ['Δ ≥ 0', 'Δ &gt; 0', 'Δ = 0', 'Δ ≤ 0'],
        correta: 0,
        res: '“Admitir raízes reais” engloba os dois casos com solução real: Δ > 0 ou Δ = 0, isto é, Δ ≥ 0.'
      },
      {
        id: 'm78-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 30,
        q: 'Determine a quantidade de raízes reais de <strong>2x² + 3x + 5 = 0</strong>:',
        alts: ['2 raízes reais', 'Nenhuma raiz real', '1 raiz real dupla', 'Depende de x'],
        correta: 1,
        res: 'Δ = 3² − 4·2·5 = 9 − 40 = −31 < 0 ⇒ nenhuma raiz real.'
      },
      {
        id: 'm78-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 60,
        q: 'Qual deve ser o valor de <strong>m</strong> para que <strong>x² − 6x + (m − 1) = 0</strong> tenha <strong>uma raiz real dupla</strong>?',
        alts: ['m = 8', 'm = 9', 'm = 10', 'm = 11'],
        correta: 2,
        res: 'Δ = (−6)² − 4·1·(m − 1) = 36 − 4m + 4 = 40 − 4m. Impondo Δ = 0 ⇒ 40 = 4m ⇒ m = 10.'
      },
      {
        id: 'm78-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 60,
        q: 'Para quais valores de <strong>m</strong> a equação <strong>x² − 6x + (m − 1) = 0</strong> possui <strong>duas raízes reais e distintas</strong>?',
        alts: ['m &gt; 10', 'm = 10', 'm ≤ 10', 'm &lt; 10'],
        correta: 3,
        res: 'Impondo Δ > 0: 40 − 4m > 0 ⇒ −4m > −40 ⇒ m < 10.'
      },
      {
        id: 'm78-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 60,
        q: 'Ao resolver a inequação <strong>−4m &gt; −40</strong> no estudo de Δ, o que ocorre quando multiplicamos ambos os lados por <strong>−1</strong>?',
        alts: [
          'O sentido da desigualdade se inverte: 4m &lt; 40.',
          'O sentido permanece igual: 4m &gt; 40.',
          'A desigualdade vira igualdade.',
          'O termo 40 mantém o sinal negativo.'
        ],
        correta: 0,
        res: 'Multiplicar ou dividir uma inequação por número negativo sempre inverte o sinal de desigualdade!'
      },
      {
        id: 'm78-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 60,
        q: 'Determine os valores de <strong>k</strong> para que <strong>x² + kx + 9 = 0</strong> <strong>NÃO</strong> tenha raízes reais:',
        alts: [
          'k &lt; −6 ou k &gt; 6',
          '−6 &lt; k &lt; 6',
          'k = ±6',
          'k &gt; 9'
        ],
        correta: 1,
        res: 'Δ = k² − 36 < 0 ⇒ k² < 36 ⇒ −6 < k < 6.'
      },
      {
        id: 'm78-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 90,
        q: 'Uma equação do 2º grau <strong>ax² + bx + c = 0</strong> (a ≠ 0) tem <strong>a &gt; 0</strong> e <strong>c &lt; 0</strong>. Sem fazer contas, o que é <strong>SEMPRE</strong> verdade?',
        alts: [
          'Δ &lt; 0 (sem raízes reais).',
          'Δ = 0 (raiz dupla).',
          'Δ &gt; 0 (duas raízes reais e distintas).',
          'As duas raízes são negativas.'
        ],
        correta: 2,
        res: 'Com a > 0 e c < 0, o termo −4ac é estritamente positivo. Somado a b² ≥ 0, garante Δ > 0 sempre.'
      },
      {
        id: 'm78-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 78', tempo: 90,
        q: 'Para que valores reais de <strong>p</strong> a equação <strong>px² − 4x + 2 = 0</strong> é do <strong>2º grau</strong> e possui <strong>raiz real dupla</strong>?',
        alts: ['p = 0', 'p = 1', 'p = 4', 'p = 2'],
        correta: 3,
        res: 'Precisamos de p ≠ 0 e Δ = (−4)² − 4·p·2 = 16 − 8p = 0 ⇒ p = 2 (que satisfaz p ≠ 0).'
      }
    ]
  };

  // 38) Módulos 79 e 80 — Equações literais
  window.CMAT_ARENA_BANCO['9ef-l05-mod-79-80'] = {
    titulo: 'Equações literais',
    referencia: 'Livro 5 • Grupo 5 • Módulos 79 e 80',
    moduloAnterior: 'Quantidade de raízes reais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 78',
      titulo: 'O Essencial: Quantidade de Raízes Reais (Δ)',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 78: Quantidade de raízes reais',
        'Discriminante', 'Δ = b² − 4ac',
        ['1. Δ > 0', '2 raízes reais distintas', 'Corta eixo x em 2 pontos'],
        ['2. Δ = 0', '1 raiz real dupla', 'Tangencia eixo x (1 ponto)'],
        ['3. Δ < 0', 'Nenhuma raiz real (S = ∅)', 'Não toca o eixo x'],
        ['4. PARÂMETROS', 'Imponha Δ > 0, = 0 ou < 0', 'Atenção ao sinal na inequação']
      ),
      pontos: [
        '<strong>Δ &gt; 0</strong>: 2 raízes reais distintas; <strong>Δ = 0</strong>: 1 raiz real dupla; <strong>Δ &lt; 0</strong>: nenhuma raiz real.',
        '“Admitir raízes reais” significa <strong>Δ ≥ 0</strong>.',
        'Ao multiplicar uma inequação por <strong>−1</strong>, inverta sempre o sinal da desigualdade.'
      ]
    },

    abertura: [
      {
        id: 'm79-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 30,
        q: 'Se o discriminante de uma equação do 2º grau vale <strong>Δ = −9</strong>, podemos afirmar que:',
        alts: [
          'Não existem raízes reais.',
          'Existem duas raízes negativas.',
          'Existe uma raiz dupla igual a −3.',
          'As raízes são −3 e +3.'
        ],
        correta: 0,
        res: 'Com Δ < 0 não existe raiz real quadrada de Δ, portanto S = ∅ em ℝ.'
      },
      {
        id: 'm79-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 30,
        q: 'A condição para uma parábola <strong>tangenciar</strong> o eixo x em exatamente um ponto é:',
        alts: ['Δ &gt; 0', 'Δ = 0', 'Δ &lt; 0', 'c = 0'],
        correta: 1,
        res: 'A parábola tangencia o eixo x quando as duas raízes coincidem, isto é, Δ = 0.'
      },
      {
        id: 'm79-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 30,
        q: 'Na equação <strong>kx² + 2x − 1 = 0</strong> (incógnita x), qual restrição garante que ela seja do <strong>2º grau</strong>?',
        alts: ['k &gt; 0', 'k = 1', 'k ≠ 0', 'k ≠ 2'],
        correta: 2,
        res: 'O coeficiente de x² não pode ser zero: exigimos k ≠ 0.'
      },
      {
        id: 'm79-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 30,
        q: 'Calcule <strong>√(4n²)</strong> para qualquer número real <em>n</em>:',
        alts: ['2n²', '4n', '4|n|', '2|n|'],
        correta: 3,
        res: 'A raiz quadrada principal é sempre não negativa: √(4n²) = 2|n|.'
      },
      {
        id: 'm79-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 30,
        q: 'Na equação <strong>x² − 4x + c = 0</strong>, qual valor de <em>c</em> produz <strong>raiz real dupla</strong>?',
        alts: ['c = 4', 'c = −4', 'c = 2', 'c = 16'],
        correta: 0,
        res: 'Δ = 16 − 4c = 0 ⇒ c = 4 (gera o TQP (x − 2)² = 0).'
      },
      {
        id: 'm79-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 60,
        q: 'Desenvolvendo <strong>(a + 1)² − 4a</strong>, qual expressão fatorada obtemos?',
        alts: ['(a + 1)²', '(a − 1)²', 'a² − 1', '(a − 2)²'],
        correta: 1,
        res: 'a² + 2a + 1 − 4a = a² − 2a + 1 = (a − 1)².'
      },
      {
        id: 'm79-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 60,
        q: 'Na equação <strong>x² − 5x + k = 0</strong>, para que haja <strong>duas raízes reais distintas</strong>, devemos ter:',
        alts: ['k &gt; 25/4', 'k = 25/4', 'k &lt; 25/4', 'k &lt; 0'],
        correta: 2,
        res: 'Δ = 25 − 4k > 0 ⇒ 4k < 25 ⇒ k < 25/4.'
      },
      {
        id: 'm79-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 78', tempo: 60,
        q: 'Simplifique a fração <strong>' + F('(m + n) + (m − n)', '2') + '</strong>:',
        alts: ['n', '2m', 'm − n', 'm'],
        correta: 3,
        res: 'Os termos +n e −n se cancelam: (2m)/2 = m.'
      }
    ],

    fechamento: [
      {
        id: 'm79-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 30,
        q: 'Em uma <strong>equação literal do 2º grau</strong> na incógnita <em>x</em>, o papel das demais letras (como <em>m</em>, <em>n</em> ou <em>p</em>) é de:',
        alts: [
          'Parâmetros (constantes conhecidas).',
          'Outras incógnitas que também precisam de Bhaskara separado.',
          'Expoentes obrigatórios.',
          'Números necessariamente negativos.'
        ],
        correta: 0,
        res: 'Resolvemos em função da incógnita principal x tratando os parâmetros como constantes.'
      },
      {
        id: 'm79-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 30,
        q: 'Na equação literal <strong>x² − 2mx + (m² − n²) = 0</strong> (incógnita x), quais são os coeficientes <em>A</em>, <em>B</em> e <em>C</em>?',
        svg: mkCards('Coeficientes literais na incógnita x', 'Incógnita: x', [
          { t: 'A (de x²)', v: '1', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'B (de x)', v: '−2m', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' },
          { t: 'C (livre)', v: 'm²−n²', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857', fs: 11.4 }
        ], 'Tudo que não multiplica x ou x² faz parte de C'),
        alts: [
          'A = 1, B = 2m, C = m² − n²',
          'A = 1, B = −2m, C = m² − n²',
          'A = m, B = −2, C = −n²',
          'A = 1, B = −2, C = m − n'
        ],
        correta: 1,
        res: 'Separando as potências de x: A = 1, B = −2m e C = (m² − n²).'
      },
      {
        id: 'm79-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 30,
        q: 'Quando o resultado de uma equação literal apresenta o parâmetro <strong>a</strong> no denominador (ex.: 1/a), devemos declarar:',
        alts: ['a &gt; 0', 'a = 1', 'a ≠ 0', 'a &lt; 0'],
        correta: 2,
        res: 'Não existe divisão por zero: sempre que um parâmetro estiver no denominador, declaramos a ≠ 0.'
      },
      {
        id: 'm79-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 30,
        q: 'Resolva em <em>x</em> a equação literal incompleta <strong>x² − 9m² = 0</strong>:',
        alts: ['S = {3m}', 'S = {0, 3m}', 'S = {−9m, 9m}', 'S = {−3m, 3m}'],
        correta: 3,
        res: 'x² = 9m² ⇒ x = ±√(9m²) = ±3|m|, gerando o conjunto solução {−3m, 3m}.'
      },
      {
        id: 'm79-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 30,
        q: 'Se uma solução literal real envolve <strong>√p</strong>, qual condição de existência precisa ser declarada para <em>p</em>?',
        alts: ['p ≥ 0', 'p &lt; 0', 'p ≠ 1', 'p = 0'],
        correta: 0,
        res: 'Para que √p exista no conjunto dos reais ℝ, o radicando deve ser não negativo: p ≥ 0.'
      },
      {
        id: 'm79-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 30,
        q: 'Resolva em <em>x</em>: <strong>x² − 5ax = 0</strong>.',
        alts: ['S = {5a}', 'S = {0, 5a}', 'S = {−5a, 5a}', 'S = {0, a}'],
        correta: 1,
        res: 'Colocando x em evidência: x(x − 5a) = 0 ⇒ x = 0 ou x = 5a.'
      },
      {
        id: 'm79-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 60,
        q: 'Calcule o discriminante <strong>Δ</strong> de <strong>x² − 2mx + (m² − n²) = 0</strong> na incógnita <em>x</em>:',
        alts: ['4m²', 'm² − n²', '4n²', '4m² − 4n²'],
        correta: 2,
        res: 'Δ = (−2m)² − 4·1·(m² − n²) = 4m² − 4m² + 4n² = 4n².'
      },
      {
        id: 'm79-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 60,
        q: 'Resolva em <em>x</em> a equação <strong>x² − 2mx + (m² − n²) = 0</strong>:',
        alts: [
          'S = {m, n}',
          'S = {2m − n, 2m + n}',
          'S = {m − 2n, m + 2n}',
          'S = {m − n, m + n}'
        ],
        correta: 3,
        res: 'Com Δ = 4n²: x = (2m ± 2n)/2 = m ± n ⇒ S = {m − n, m + n}.'
      },
      {
        id: 'm79-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 60,
        q: 'Por que na fórmula <strong>x = ' + F('2m ± √(4n²)', '2') + '</strong> podemos trocar <strong>±2|n|</strong> por <strong>±2n</strong>?',
        alts: [
          'Porque o sinal ± já contempla tanto o valor positivo quanto o negativo de n.',
          'Porque n é sempre positivo.',
          'Porque o denominador 2 elimina o módulo.',
          'Porque |n| é igual a n².'
        ],
        correta: 0,
        res: 'Seja n positivo ou negativo, o par {+n, −n} gerado por ± é exatamente o mesmo que {+|n|, −|n|}.'
      },
      {
        id: 'm79-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 60,
        q: 'Qual é o discriminante fatorado de <strong>ax² − (a + 1)x + 1 = 0</strong> (a ≠ 0)?',
        svg: mkFluxo('Fatoração do Δ em equação literal', 'Calcular Δ → Fatorar TQP', [
          ['Expandir', '(a+1)² − 4a'],
          ['Reduzir', 'a² − 2a + 1'],
          ['Fatorar', '(a − 1)²']
        ], 'Δ virou quadrado perfeito algébrico!'),
        alts: ['(a + 1)²', '(a − 1)²', 'a² − 1', '4a²'],
        correta: 1,
        res: 'Δ = a² + 2a + 1 − 4a = a² − 2a + 1 = (a − 1)².'
      },
      {
        id: 'm79-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 90,
        q: 'Resolva em <em>x</em> (com <strong>a ≠ 0</strong>): <strong>ax² − (a + 1)x + 1 = 0</strong>.',
        alts: [
          'S = {a, 1/a}',
          'S = {−1, 1/a}',
          'S = {1, 1/a}',
          'S = {1, a}'
        ],
        correta: 2,
        res: 'Com √Δ = (a − 1): x = [(a + 1) ± (a − 1)] / (2a). Assim x₁ = 2a/(2a) = 1 e x₂ = 2/(2a) = 1/a.'
      },
      {
        id: 'm79-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79–80', tempo: 90,
        q: 'Na equação <strong>ax² − (a + 1)x + 1 = 0</strong> (a ≠ 0), para qual valor de <em>a</em> as duas raízes ficam <strong>iguais</strong> (raiz dupla)?',
        alts: ['a = 0', 'a = −1', 'a = 2', 'a = 1'],
        correta: 3,
        res: 'Δ = (a − 1)² = 0 ⇒ a = 1. De fato, as raízes {1, 1/a} coincidem em x = 1 quando a = 1.'
      }
    ]
  };

  // 39) Módulo 81 — Relação entre coeficientes e raízes
  window.CMAT_ARENA_BANCO['9ef-l05-mod-81'] = {
    titulo: 'Relação entre coeficientes e raízes',
    referencia: 'Livro 5 • Grupo 5 • Módulo 81',
    moduloAnterior: 'Equações literais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 79 e 80',
      titulo: 'O Essencial: Equações Literais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 79 e 80: Equações literais',
        'Literais', 'Incógnita x + Parâmetros',
        ['1. PAPEL DAS LETRAS', 'x é a incógnita principal', 'm, n, a, p são constantes'],
        ['2. Δ QUADRADO PERFEITO', 'Frequentemente Δ fatora:', '(a − 1)² ou 4n²'],
        ['3. RESTRIÇÕES', 'Coeficiente de x² ≠ 0', 'e denominadores ≠ 0'],
        ['4. RADICAL REAL', '√(4n²) = 2|n|, mas ± cobre', 'Se restar √p, exija p ≥ 0']
      ),
      pontos: [
        'Em equações literais, separe corretamente <strong>A</strong>, <strong>B</strong> e <strong>C</strong> em relação à incógnita principal <em>x</em>.',
        'Declare sempre as restrições: denominador <strong>≠ 0</strong>, coeficiente de x² <strong>≠ 0</strong> e radicando <strong>≥ 0</strong>.',
        'Muitas vezes <strong>Δ</strong> se transforma em um <strong>TQP algébrico</strong>, simplificando a fórmula de Bhaskara.'
      ]
    },

    abertura: [
      {
        id: 'm81-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 30,
        q: 'Em uma equação literal na incógnita <em>x</em>, como <strong>x² − 2mx + m² = 0</strong>, o que representa a letra <em>m</em>?',
        alts: [
          'Um parâmetro (constante literal).',
          'A segunda raiz obrigatória.',
          'O discriminante Δ.',
          'Um número proibido.'
        ],
        correta: 0,
        res: 'A equação é resolvida para x, enquanto m funciona como coeficiente constante (parâmetro).'
      },
      {
        id: 'm81-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 30,
        q: 'Se uma solução literal é <strong>x = 1/k</strong>, qual condição deve acompanhar a resposta?',
        alts: ['k &gt; 0', 'k ≠ 0', 'k = 1', 'k &lt; 0'],
        correta: 1,
        res: 'O denominador nunca pode ser zero: exigimos k ≠ 0.'
      },
      {
        id: 'm81-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 30,
        q: 'Na expansão de <strong>(x − x₁)(x − x₂) = 0</strong>, obtemos:',
        alts: [
          'x² + (x₁ + x₂)x + x₁x₂ = 0',
          'x² − (x₁x₂)x + (x₁ + x₂) = 0',
          'x² − (x₁ + x₂)x + x₁x₂ = 0',
          'x² − x₁² − x₂² = 0'
        ],
        correta: 2,
        res: 'A distributiva gera x² − (x₁ + x₂)x + x₁x₂ = 0, origem direta das relações de Girard!'
      },
      {
        id: 'm81-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 30,
        q: 'Quais são as raízes da equação <strong>x² − 2mx + m² = 0</strong>?',
        alts: ['{0, m}', '{−m, m}', '{0, 2m}', '{m} (raiz dupla)'],
        correta: 3,
        res: 'Trata-se do TQP (x − m)² = 0, cuja raiz real dupla é x = m.'
      },
      {
        id: 'm81-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 30,
        q: 'Na equação <strong>x² − 7x + 10 = 0</strong>, qual é o sinal do coeficiente <strong>b</strong>?',
        alts: ['Negativo (−7).', 'Positivo (+7).', 'Nulo (0).', 'Igual a 10.'],
        correta: 0,
        res: 'O coeficiente de x carrega o sinal que o antecede: b = −7.'
      },
      {
        id: 'm81-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 60,
        q: 'Simplifique a expressão algébrica <strong>' + F('1', 'x₁') + ' + ' + F('1', 'x₂') + '</strong> em uma única fração:',
        alts: [
          F('2', 'x₁ + x₂'),
          F('x₁ + x₂', 'x₁ · x₂'),
          F('x₁ · x₂', 'x₁ + x₂'),
          F('1', 'x₁ + x₂')
        ],
        correta: 1,
        res: 'Reduzindo ao MMC x₁·x₂: (x₂ + x₁)/(x₁·x₂) = S/P.'
      },
      {
        id: 'm81-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 60,
        q: 'Qual identidade permite reescrever <strong>x₁² + x₂²</strong> usando apenas a soma <strong>S = x₁ + x₂</strong> e o produto <strong>P = x₁ · x₂</strong>?',
        alts: ['S² + 2P', '(S − P)²', 'S² − 2P', 'S² − P²'],
        correta: 2,
        res: 'Como (x₁ + x₂)² = x₁² + 2x₁x₂ + x₂², isolamos x₁² + x₂² = S² − 2P.'
      },
      {
        id: 'm81-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79–80', tempo: 60,
        q: 'Para <strong>x² − 6x + 8 = 0</strong>, as raízes são 2 e 4. Quanto valem sua <strong>soma</strong> e seu <strong>produto</strong>?',
        alts: ['S = −6 e P = 8', 'S = 6 e P = −8', 'S = 8 e P = 6', 'S = 6 e P = 8'],
        correta: 3,
        res: '2 + 4 = 6 (= −b/a) e 2 · 4 = 8 (= c/a).'
      }
    ],

    fechamento: [
      {
        id: 'm81-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 30,
        q: 'Pelas <strong>relações de Girard</strong> na equação <strong>ax² + bx + c = 0</strong> (a ≠ 0), a soma <strong>S</strong> e o produto <strong>P</strong> das raízes são:',
        svg: mkCards('Relações de Girard', 'Soma e Produto das Raízes', [
          { t: 'Soma (S)', v: '−b / a', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'Produto (P)', v: 'c / a', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], 'Composição mônica: x² − Sx + P = 0'),
        alts: [
          'S = −b/a e P = c/a',
          'S = b/a e P = −c/a',
          'S = c/a e P = −b/a',
          'S = −c/a e P = b/a'
        ],
        correta: 0,
        res: 'x₁ + x₂ = −b/a e x₁ · x₂ = c/a.'
      },
      {
        id: 'm81-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 30,
        q: 'Conhecendo a soma <strong>S</strong> e o produto <strong>P</strong> das raízes, qual é a equação do 2º grau mônica correspondente?',
        alts: [
          'x² + Sx + P = 0',
          'x² − Sx + P = 0',
          'x² − Px + S = 0',
          'x² + Sx − P = 0'
        ],
        correta: 1,
        res: 'Atenção ao sinal invertido de S: x² − Sx + P = 0.'
      },
      {
        id: 'm81-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 30,
        q: 'Na equação <strong>x² − 7x + 10 = 0</strong>, qual é a <strong>soma</strong> das raízes?',
        alts: ['−7', '10', '+7', '−10'],
        correta: 2,
        res: 'S = −b/a = −(−7)/1 = +7 (armadilha clássica: não esqueça de inverter o sinal de b!).'
      },
      {
        id: 'm81-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 30,
        q: 'Sem resolver por Bhaskara, qual é o <strong>produto</strong> das raízes de <strong>2x² − 9x − 14 = 0</strong>?',
        alts: ['14', '9/2', '7', '−7'],
        correta: 3,
        res: 'P = c/a = −14/2 = −7.'
      },
      {
        id: 'm81-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 30,
        q: 'Quando uma equação do 2º grau possui <strong>raízes opostas</strong> (x₂ = −x₁), o que é obrigatório acontecer?',
        alts: ['b = 0 (logo S = 0)', 'c = 0 (logo P = 0)', 'a = 1', 'b = c'],
        correta: 0,
        res: 'Se x₁ + x₂ = 0, então −b/a = 0, o que implica b = 0.'
      },
      {
        id: 'm81-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 30,
        q: 'Escreva a equação mônica cujas raízes têm soma <strong>S = 8</strong> e produto <strong>P = 15</strong>:',
        alts: [
          'x² + 8x + 15 = 0',
          'x² − 8x + 15 = 0',
          'x² − 15x + 8 = 0',
          'x² − 8x − 15 = 0'
        ],
        correta: 1,
        res: 'Aplicando x² − Sx + P = 0: x² − 8x + 15 = 0 (raízes 3 e 5).'
      },
      {
        id: 'm81-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 60,
        q: 'Quando duas raízes reais não nulas são <strong>inversas</strong> uma da outra (x₂ = 1/x₁), qual relação vale?',
        alts: ['S = 1', 'P = 0', 'P = 1 (logo c = a)', 'S = 0'],
        correta: 2,
        res: 'O produto x₁ · (1/x₁) = 1. Logo c/a = 1, ou seja, c = a.'
      },
      {
        id: 'm81-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 60,
        q: 'Na equação <strong>2x² − 12x + k = 0</strong>, uma raiz é o <strong>dobro</strong> da outra (x₂ = 2x₁). Qual é o valor de <strong>k</strong>?',
        alts: ['8', '12', '4', '16'],
        correta: 3,
        res: 'S = 12/2 = 6 ⇒ x₁ + 2x₁ = 6 ⇒ x₁ = 2 e x₂ = 4. Logo P = k/2 = 2·4 = 8 ⇒ k = 16.'
      },
      {
        id: 'm81-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 60,
        q: 'Sendo <em>x₁</em> e <em>x₂</em> as raízes de <strong>x² − 5x + 3 = 0</strong>, quanto vale <strong>' + F('1', 'x₁') + ' + ' + F('1', 'x₂') + '</strong>?',
        alts: ['5/3', '3/5', '−5/3', '1/3'],
        correta: 0,
        res: 'S = 5 e P = 3. Assim 1/x₁ + 1/x₂ = S/P = 5/3 — sem precisar achar as raízes irracionais!'
      },
      {
        id: 'm81-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 60,
        q: 'Para a equação <strong>x² − 6x + 4 = 0</strong>, qual é o valor de <strong>x₁² + x₂²</strong>?',
        alts: ['36', '28', '32', '20'],
        correta: 1,
        res: 'S = 6 e P = 4. x₁² + x₂² = S² − 2P = 6² − 2·4 = 36 − 8 = 28.'
      },
      {
        id: 'm81-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 90,
        q: 'Para que uma equação do 2º grau tenha duas raízes reais <strong>ambas positivas</strong>, além de Δ ≥ 0, que sinais precisam ter <strong>S</strong> e <strong>P</strong>?',
        alts: [
          'S &lt; 0 e P &gt; 0',
          'S &gt; 0 e P &lt; 0',
          'S &gt; 0 e P &gt; 0',
          'S &lt; 0 e P &lt; 0'
        ],
        correta: 2,
        res: 'Duas raízes positivas têm produto positivo (P > 0) e soma positiva (S > 0).'
      },
      {
        id: 'm81-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 81', tempo: 90,
        q: 'Uma das raízes de <strong>x² − 11x + k = 0</strong> é <strong>3</strong>. Qual é a outra raiz e o valor de <strong>k</strong>?',
        alts: [
          'Raiz 7 e k = 21',
          'Raiz 8 e k = 11',
          'Raiz 3 e k = 9',
          'Raiz 8 e k = 24'
        ],
        correta: 3,
        res: 'S = 11 ⇒ 3 + x₂ = 11 ⇒ x₂ = 8. Logo k = P = 3 · 8 = 24.'
      }
    ]
  };

  // =========================================================================
  // LIVRO 5 • CAPÍTULO 10 — EQUAÇÕES REDUTÍVEIS AO 2º GRAU (Módulos 82–90)
  // =========================================================================

  // 40) Módulo 82 — Equação fracionária redutível ao 2º grau (OPENER: apenas fechamento 12q)
  window.CMAT_ARENA_BANCO['9ef-l05-mod-82'] = {
    titulo: 'Equação fracionária redutível ao 2º grau',
    referencia: 'Livro 5 • Grupo 5 • Módulo 82',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'm82-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 30,
        q: 'Qual é o <strong>1º passo obrigatório</strong> antes de eliminar denominadores em uma equação fracionária?',
        alts: [
          'Estabelecer a condição de existência (C.E.: denominador ≠ 0).',
          'Elevar os dois membros ao quadrado.',
          'Aplicar imediatamente a fórmula de Bhaskara.',
          'Cancelar todos os x da equação.'
        ],
        correta: 0,
        res: 'Não existe divisão por zero: listar os valores proibidos (C.E.) evita aceitar raízes inválidas.'
      },
      {
        id: 'm82-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 30,
        q: 'Qual é a condição de existência (C.E.) da equação <strong>' + F('3', 'x − 2') + ' + ' + F('x', 'x + 1') + ' = 4</strong>?',
        svg: mkRetaPts('Condição de existência: x diferente de −1 e 2', 'Valores proibidos no eixo x', -3, 4, [
          { v: -1, aberto: true, lbl: 'x ≠ −1' },
          { v: 2, aberto: true, lbl: 'x ≠ 2' }
        ], 'Bolinha aberta = zera o denominador!'),
        alts: ['x ≠ 2 apenas', 'x ≠ 2 e x ≠ −1', 'x ≠ −2 e x ≠ 1', 'x ≠ 0'],
        correta: 1,
        res: 'x − 2 ≠ 0 ⇒ x ≠ 2 e x + 1 ≠ 0 ⇒ x ≠ −1.'
      },
      {
        id: 'm82-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 30,
        q: 'O que devemos fazer se uma das raízes encontradas ao resolver a equação do 2º grau <strong>violar a C.E.</strong>?',
        alts: [
          'Trocar o sinal dessa raiz.',
          'Multiplicá-la por 2.',
          'Descartá-la imediatamente do conjunto solução.',
          'Mantê-la apenas se for positiva.'
        ],
        correta: 2,
        res: 'Qualquer valor que zera um denominador original não pertence ao domínio e é descartado.'
      },
      {
        id: 'm82-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 30,
        q: 'Qual é a C.E. da equação <strong>' + F('1', 'x² − 4') + ' = ' + F('1', 'x − 2') + '</strong>?',
        alts: ['x ≠ 2', 'x ≠ 4', 'x ≠ 0', 'x ≠ 2 e x ≠ −2'],
        correta: 3,
        res: 'Fatorando x² − 4 = (x + 2)(x − 2) ≠ 0 ⇒ x ≠ −2 e x ≠ 2.'
      },
      {
        id: 'm82-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 30,
        q: 'Qual é o erro clássico ao eliminar o denominador com o <strong>MMC algébrico</strong> em <strong>' + F('x', 'x − 3') + ' = 2</strong>?',
        alts: [
          'Esquecer de multiplicar também o termo inteiro 2 pelo MMC (x − 3).',
          'Manter o sinal de igualdade.',
          'Passar tudo para um mesmo membro.',
          'Fatorar os denominadores.'
        ],
        correta: 0,
        res: 'Ao reduzir toda a equação ao MMC, todos os termos — inclusive os inteiros — devem ser multiplicados por ele.'
      },
      {
        id: 'm82-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 30,
        q: 'Resolva em ℝ (com x ≠ 0): <strong>x + ' + F('6', 'x') + ' = 5</strong>.',
        alts: ['S = {−2, −3}', 'S = {2, 3}', 'S = {1, 6}', 'S = {0, 5}'],
        correta: 1,
        res: 'Multiplicando por x: x² + 6 = 5x ⇒ x² − 5x + 6 = 0 ⇒ x = 2 ou x = 3 (ambas atendem x ≠ 0).'
      },
      {
        id: 'm82-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 60,
        q: 'Resolva em ℝ: <strong>' + F('x²', 'x − 3') + ' = ' + F('9', 'x − 3') + ' + 2</strong>.',
        alts: ['S = {−1, 3}', 'S = {3}', 'S = {−1}', 'S = ∅'],
        correta: 2,
        res: 'C.E.: x ≠ 3. x² = 9 + 2(x − 3) ⇒ x² − 2x − 3 = 0 ⇒ x = −1 ou x = 3. Descartando 3, resta S = {−1}.'
      },
      {
        id: 'm82-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 60,
        q: 'Na equação <strong>' + F('x²', 'x − 2') + ' = ' + F('4', 'x − 2') + '</strong>, as raízes candidatas são −2 e 2. Por que o conjunto solução é apenas <strong>{−2}</strong>?',
        alts: [
          'Porque 2 é par.',
          'Porque a solução precisa ser negativa.',
          'Porque x² não pode valer 4.',
          'Porque x = 2 anula o denominador x − 2.'
        ],
        correta: 3,
        res: 'A C.E. exige x − 2 ≠ 0, ou seja, x ≠ 2. Logo 2 é descartada e S = {−2}.'
      },
      {
        id: 'm82-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 60,
        q: 'Qual é o <strong>MMC algébrico</strong> entre os denominadores <strong>x² − 4</strong> e <strong>x + 2</strong>?',
        alts: ['x² − 4', '(x² − 4)(x + 2)', 'x + 2', 'x − 2'],
        correta: 0,
        res: 'Como x² − 4 = (x + 2)(x − 2) já contém o fator (x + 2), o MMC é o próprio x² − 4!'
      },
      {
        id: 'm82-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 60,
        q: 'Resolva em ℝ: <strong>' + F('1', 'x − 1') + ' + x = 2</strong>.',
        alts: ['S = {1}', 'S = ∅', 'S = {0, 2}', 'S = {1, 2}'],
        correta: 1,
        res: 'C.E.: x ≠ 1. 1 + x(x − 1) = 2(x − 1) ⇒ x² − x + 1 = 2x − 2 ⇒ x² − 3x + 3 = 0 ⇒ Δ = 9 − 12 = −3 < 0 ⇒ S = ∅.'
      },
      {
        id: 'm82-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 90,
        q: 'Por que é vantajoso <strong>fatorar denominadores compostos</strong> antes de calcular o MMC algébrico?',
        alts: [
          'Porque dispensa o cálculo da condição de existência.',
          'Porque elimina todas as raízes negativas.',
          'Porque evita elevar o grau da equação desnecessariamente.',
          'Porque transforma a equação em 1º grau sempre.'
        ],
        correta: 2,
        res: 'Fatorar identifica fatores repetidos, gerando o menor MMC possível e contas muito mais simples.'
      },
      {
        id: 'm82-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82', tempo: 90,
        q: 'Resolva em ℝ: <strong>' + F('x', 'x − 1') + ' + ' + F('x', 'x + 1') + ' = ' + F('2', 'x² − 1') + '</strong>.',
        alts: ['S = {−1, 1}', 'S = {1}', 'S = {−1}', 'S = ∅'],
        correta: 3,
        res: 'C.E.: x ≠ ±1. MMC = x² − 1: x(x + 1) + x(x − 1) = 2 ⇒ 2x² = 2 ⇒ x² = 1 ⇒ x = ±1. Ambas violam a C.E. ⇒ S = ∅.'
      }
    ]
  };

  // 41) Módulos 83 e 84 — Equação biquadrada
  window.CMAT_ARENA_BANCO['9ef-l05-mod-83-84'] = {
    titulo: 'Equação biquadrada',
    referencia: 'Livro 5 • Grupo 5 • Módulos 83 e 84',
    moduloAnterior: 'Equação fracionária redutível ao 2º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 82',
      titulo: 'O Essencial: Equação Fracionária Redutível ao 2º Grau',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 82: Equação fracionária',
        'Fracionária', 'A(x)/B(x) = C(x)',
        ['1. C.E. PRIMEIRO', 'Imponha todo denominador', 'B(x) ≠ 0 antes de resolver'],
        ['2. FATORAR', 'Fatore denominadores', 'para achar o menor MMC'],
        ['3. ELIMINAR MMC', 'Multiplique TODOS os termos', '(inclusive os inteiros)'],
        ['4. FILTRAR RAÍZES', 'Descarte qualquer raiz', 'que viole a C.E.']
      ),
      pontos: [
        'Comece sempre pela <strong>condição de existência (C.E.)</strong>: nenhum denominador pode ser zero.',
        'Fatore os denominadores antes do <strong>MMC algébrico</strong> para evitar equações gigantes.',
        'Ao final, <strong>filtre</strong> as raízes pela C.E. — se todas forem proibidas, <strong>S = ∅</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm83-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 30,
        q: 'Qual é a primeira ação obrigatória ao resolver uma <strong>equação fracionária</strong>?',
        alts: [
          'Declarar a C.E. (denominador ≠ 0).',
          'Substituir x por 0.',
          'Calcular Δ imediatamente.',
          'Ignorar os denominadores.'
        ],
        correta: 0,
        res: 'A condição de existência impede divisões por zero e prepara o filtro final das raízes.'
      },
      {
        id: 'm83-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 30,
        q: 'Se uma equação fracionária exige <strong>x ≠ 3</strong> e encontramos as raízes <strong>−1</strong> e <strong>3</strong>, qual é o conjunto solução?',
        alts: ['{−1, 3}', '{−1}', '{3}', '∅'],
        correta: 1,
        res: 'A raiz x = 3 viola a C.E. e é descartada; apenas −1 permanece válida.'
      },
      {
        id: 'm83-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 30,
        q: 'Quantas soluções reais possui a equação <strong>x² = −4</strong>?',
        alts: ['2 soluções (−2 e 2).', '1 solução (0).', '0 soluções reais (∅).', 'Infinitas soluções.'],
        correta: 2,
        res: 'Nenhum número real elevado ao quadrado resulta em um número negativo.'
      },
      {
        id: 'm83-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 30,
        q: 'Resolva em ℝ: <strong>x² = 16</strong>.',
        alts: ['{4}', '{−16, 16}', '{8}', '{−4, 4}'],
        correta: 3,
        res: 'Tanto (+4)² quanto (−4)² resultam em 16 ⇒ S = {−4, 4}.'
      },
      {
        id: 'm83-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 30,
        q: 'Se <strong>y = x²</strong>, então a potência <strong>x⁴</strong> pode ser reescrita como:',
        alts: ['y²', '2y', 'y⁴', '√y'],
        correta: 0,
        res: 'Pela propriedade de potência de potência: x⁴ = (x²)² = y².'
      },
      {
        id: 'm83-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 60,
        q: 'Resolva em ℝ (x ≠ 0): <strong>x − ' + F('4', 'x') + ' = 0</strong>.',
        alts: ['{0, 2}', '{−2, 2}', '{2}', '{−4, 4}'],
        correta: 1,
        res: 'Multiplicando por x: x² − 4 = 0 ⇒ x = ±2 (ambas respeitam x ≠ 0).'
      },
      {
        id: 'm83-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 60,
        q: 'Qual é o número de soluções reais de <strong>x² = 0</strong>?',
        alts: ['0 soluções.', '2 soluções distintas.', '1 solução (x = 0).', '4 soluções.'],
        correta: 2,
        res: 'Apenas o zero tem quadrado igual a zero.'
      },
      {
        id: 'm83-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 82', tempo: 60,
        q: 'Fatorando <strong>y² − 5y + 4 = 0</strong>, encontramos quais raízes para <em>y</em>?',
        alts: ['{−1, −4}', '{−1, 4}', '{1, −4}', '{1, 4}'],
        correta: 3,
        res: 'Soma = 5 e Produto = 4 ⇒ y₁ = 1 e y₂ = 4.'
      }
    ],

    fechamento: [
      {
        id: 'm83-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 30,
        q: 'Qual substituição transforma a equação biquadrada <strong>ax⁴ + bx² + c = 0</strong> em uma equação do 2º grau?',
        alts: ['y = x²', 'y = x⁴', 'y = 2x', 'y = √x'],
        correta: 0,
        res: 'Fazendo y = x², temos x⁴ = y² e a equação vira ay² + by + c = 0.'
      },
      {
        id: 'm83-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 30,
        q: 'Ao voltar de <strong>y</strong> para <strong>x² = y</strong>, quantas raízes reais um valor auxiliar <strong>y &gt; 0</strong> gera?',
        alts: ['1 raiz real', '2 raízes reais opostas (±√y)', '0 raízes reais', '4 raízes reais'],
        correta: 1,
        res: 'Se y > 0, x² = y tem duas soluções simétricas: x = +√y e x = −√y.'
      },
      {
        id: 'm83-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 30,
        q: 'Qual é a <strong>soma de todas as raízes reais</strong> de qualquer equação biquadrada (quando S ≠ ∅)?',
        alts: ['−b/a', 'c/a', 'Sempre 0', 'Sempre positiva'],
        correta: 2,
        res: 'Toda raiz não nula aparece com sua oposta (+r e −r), anulando a soma!'
      },
      {
        id: 'm83-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 30,
        q: 'Observe o gráfico abaixo de uma biquadrada. Quantas raízes reais ela possui?',
        svg: mkBiquadrada('Curva biquadrada cruzando o eixo x em 4 pontos', 'Simetria da curva de 4º grau', 4, ['y₁ > 0 e y₂ > 0', '4 raízes reais', '2 pares opostos']),
        alts: ['1 raiz real', '2 raízes reais', '3 raízes reais', '4 raízes reais'],
        correta: 3,
        res: 'A curva cruza o eixo x em 4 pontos simétricos: ambos os y auxiliares são positivos.'
      },
      {
        id: 'm83-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 30,
        q: 'Qual é o erro mais comum cometido ao resolver uma equação biquadrada?',
        alts: [
          'Entregar os valores de y como resposta final sem calcular x = ±√y.',
          'Descartar valores negativos de y.',
          'Usar Bhaskara na variável y.',
          'Escrever as raízes em pares opostos.'
        ],
        correta: 0,
        res: 'y é apenas uma variável auxiliar; sempre precisamos retornar para x resolvendo x² = y.'
      },
      {
        id: 'm83-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 30,
        q: 'Resolva em ℝ a biquadrada <strong>x⁴ − 5x² + 4 = 0</strong>:',
        alts: [
          'S = {1, 4}',
          'S = {−2, −1, 1, 2}',
          'S = {−1, 1}',
          'S = {−4, 4}'
        ],
        correta: 1,
        res: 'y² − 5y + 4 = 0 ⇒ y = 1 ou y = 4. Retornando: x² = 1 ⇒ ±1 e x² = 4 ⇒ ±2.'
      },
      {
        id: 'm83-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 60,
        q: 'Resolva em ℝ: <strong>x⁴ − 7x² − 18 = 0</strong>.',
        alts: ['S = {−3, −√2, √2, 3}', 'S = {−2, 9}', 'S = {−3, 3}', 'S = ∅'],
        correta: 2,
        res: 'y² − 7y − 18 = 0 ⇒ y = 9 ou y = −2. Apenas y = 9 serve (y = −2 < 0 é descartado) ⇒ x = ±3.'
      },
      {
        id: 'm83-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 60,
        q: 'Em que situação uma equação biquadrada possui <strong>exatamente 3 raízes reais distintas</strong>?',
        svg: mkBiquadrada('Curva biquadrada com 3 raízes reais', 'Caso de 3 raízes reais', 3, ['y₁ > 0 e y₂ = 0', '3 raízes reais', '{−r, 0, +r}']),
        alts: [
          'Quando y₁ > 0 e y₂ > 0.',
          'Quando y₁ < 0 e y₂ < 0.',
          'Quando y₁ > 0 e y₂ < 0.',
          'Quando uma raiz auxiliar é positiva (y₁ > 0) e a outra é nula (y₂ = 0).'
        ],
        correta: 3,
        res: 'y₁ > 0 gera 2 raízes opostas (±√y₁) e y₂ = 0 gera 1 raiz (0), totalizando 3 raízes reais.'
      },
      {
        id: 'm83-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 60,
        q: 'Quantas raízes reais possui <strong>x⁴ + 5x² + 4 = 0</strong>?',
        alts: ['0 (S = ∅)', '2 raízes reais', '3 raízes reais', '4 raízes reais'],
        correta: 0,
        res: 'y² + 5y + 4 = 0 ⇒ y = −1 e y = −4. Como ambos são negativos, não há raízes reais (S = ∅).'
      },
      {
        id: 'm83-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 60,
        q: 'Determine o conjunto solução de <strong>x⁴ − 9x² = 0</strong> em ℝ:',
        alts: ['{0, 3}', '{−3, 0, 3}', '{−3, 3}', '{−9, 0, 9}'],
        correta: 1,
        res: 'Fatorando x²(x² − 9) = 0 ⇒ x = 0 ou x = ±3 ⇒ S = {−3, 0, 3}.'
      },
      {
        id: 'm83-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 90,
        q: 'Qual equação abaixo <strong>NÃO</strong> é biquadrada?',
        alts: [
          'x⁴ − 10x² + 9 = 0',
          '2x⁴ + 3x² − 5 = 0',
          'x⁴ − 2x³ + x² − 1 = 0',
          'x⁴ − 16 = 0'
        ],
        correta: 2,
        res: 'A equação biquadrada só admite potências pares de x (x⁴ e x²). O termo −2x³ impede a substituição y = x².'
      },
      {
        id: 'm83-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 83–84', tempo: 90,
        q: 'Resolva em ℝ: <strong>x⁴ − 13x² + 36 = 0</strong> e indique o produto de suas raízes <strong>positivas</strong>:',
        alts: ['36', '13', '12', '6'],
        correta: 3,
        res: 'y² − 13y + 36 = 0 ⇒ y = 4 ou y = 9 ⇒ x ∈ {−3, −2, 2, 3}. As positivas são 2 e 3, cujo produto é 6.'
      }
    ]
  };

  // 42) Módulos 85 e 86 — Equação irracional
  window.CMAT_ARENA_BANCO['9ef-l05-mod-85-86'] = {
    titulo: 'Equação irracional',
    referencia: 'Livro 5 • Grupo 5 • Módulos 85 e 86',
    moduloAnterior: 'Equação biquadrada',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 83 e 84',
      titulo: 'O Essencial: Equação Biquadrada',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 83 e 84: Equação biquadrada',
        'Biquadrada', 'ax⁴ + bx² + c = 0',
        ['1. SUBSTITUIÇÃO', 'Faça y = x² e x⁴ = y²', 'ay² + by + c = 0'],
        ['2. RETORNO OBRIGATÓRIO', 'Nunca pare em y!', 'Resolva x² = y para cada y'],
        ['3. FILTRO REAL', 'y > 0 → 2 raízes (±√y)', 'y = 0 → 1 • y < 0 → 0'],
        ['4. SIMETRIA', 'Raízes em pares (+r e −r)', 'Soma total = 0']
      ),
      pontos: [
        'Substitua <strong>y = x²</strong> para reduzir <strong>ax⁴ + bx² + c = 0</strong> ao 2º grau.',
        'Cada <strong>y &gt; 0</strong> gera duas raízes opostas (<strong>±√y</strong>); <strong>y = 0</strong> gera 1; <strong>y &lt; 0</strong> é descartado.',
        'O erro mais comum é entregar os valores de <em>y</em> sem retornar para <em>x</em>.'
      ]
    },

    abertura: [
      {
        id: 'm85-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 30,
        q: 'Qual substituição resolve uma equação biquadrada <strong>ax⁴ + bx² + c = 0</strong>?',
        alts: ['y = x²', 'y = x⁴', 'y = x − 2', 'y = 1/x'],
        correta: 0,
        res: 'Com y = x², temos x⁴ = y², reduzindo o grau de 4 para 2.'
      },
      {
        id: 'm85-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 30,
        q: 'Se uma equação biquadrada tem raízes auxiliares <strong>y₁ = 9</strong> e <strong>y₂ = −1</strong>, quantas raízes reais em <em>x</em> ela possui?',
        alts: ['4 raízes', '2 raízes (−3 e 3)', '1 raiz', '0 raízes'],
        correta: 1,
        res: 'y = 9 gera x = ±3; y = −1 < 0 é descartado em ℝ.'
      },
      {
        id: 'm85-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 30,
        q: 'Por definição, no conjunto ℝ, a raiz quadrada principal <strong>√A</strong> (com A ≥ 0) é sempre:',
        alts: ['Negativa.', 'Positiva ou negativa.', 'Não negativa (≥ 0).', 'Menor que 1.'],
        correta: 2,
        res: 'Por convenção matemática, o símbolo √ indica apenas a raiz não negativa: √9 = +3, nunca −3.'
      },
      {
        id: 'm85-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 30,
        q: 'Desenvolva o quadrado da diferença <strong>(x − 4)²</strong>:',
        alts: ['x² − 16', 'x² + 16', 'x² − 4x + 16', 'x² − 8x + 16'],
        correta: 3,
        res: '(x − 4)² = x² − 2·x·4 + 4² = x² − 8x + 16.'
      },
      {
        id: 'm85-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 30,
        q: 'Quanto vale <strong>(√(x + 2))²</strong> para x ≥ −2?',
        alts: ['x + 2', 'x² + 4', 'x + 4', '2x + 4'],
        correta: 0,
        res: 'Elevar ao quadrado cancela o radical quadrático: (√(x + 2))² = x + 2.'
      },
      {
        id: 'm85-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 60,
        q: 'Quais são as raízes da equação <strong>x² − 9x + 14 = 0</strong>?',
        alts: ['{−2, −7}', '{2, 7}', '{1, 14}', '{−2, 7}'],
        correta: 1,
        res: 'Soma = 9 e Produto = 14 ⇒ x₁ = 2 e x₂ = 7.'
      },
      {
        id: 'm85-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 60,
        q: 'Se <strong>A² = B²</strong>, podemos concluir com certeza que <strong>A = B</strong>?',
        alts: [
          'Sim, sempre.',
          'Sim, se A e B forem inteiros.',
          'Não, pois pode acontecer de A = −B (ex.: (−2)² = (+2)²).',
          'Não, porque A² nunca é igual a B².'
        ],
        correta: 2,
        res: 'Elevar ao quadrado é implicação de mão única — exatamente por isso surgem raízes estranhas!'
      },
      {
        id: 'm85-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 83–84', tempo: 60,
        q: 'Verifique qual valor satisfaz <strong>√(x + 5) = x − 1</strong>:',
        alts: ['x = −1', 'x = 1', 'x = 0', 'x = 4'],
        correta: 3,
        res: 'Testando x = 4: √(4 + 5) = √9 = 3 e 4 − 1 = 3 ✓. Para x = −1 teríamos √4 = −2 (falso!).'
      }
    ],

    fechamento: [
      {
        id: 'm85-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 30,
        q: 'Qual é o <strong>1º passo</strong> recomendado antes de elevar ao quadrado uma equação irracional com um radical?',
        alts: [
          'Isolar o radical em um dos membros.',
          'Trocar a raiz por x².',
          'Apagar o radical diretamente.',
          'Somar os dois membros.'
        ],
        correta: 0,
        res: 'Isolar o radical evita que apareça um termo misto 2·A·√B ao elevar ao quadrado.'
      },
      {
        id: 'm85-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 30,
        q: 'Por que <strong>raízes estranhas</strong> surgem naturalmente em equações irracionais, mesmo sem erro de conta?',
        svg: mkIrracional('Gráfico de raiz quadrada e ramo fantasma negativo', 'Origem da raiz estranha', '√(x+5) = x−1', ['+√ ramo real ✓', '−√ ramo fantasma', 'Elevar² une ambos']),
        alts: [
          'Porque Bhaskara só funciona com números pares.',
          'Porque elevar ao quadrado aceita tanto A = B quanto A = −B (ramo fantasma −√).',
          'Porque o sinal de igual deixa de valer.',
          'Porque todo radical é sempre negativo.'
        ],
        correta: 1,
        res: 'Ao elevar ao quadrado, também incluímos as interseções com o ramo negativo −√, gerando soluções falsas.'
      },
      {
        id: 'm85-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 30,
        q: 'Qual é a <strong>última etapa obrigatória</strong> em toda equação irracional?',
        alts: [
          'Multiplicar as raízes por −1.',
          'Dividir todas as raízes por 2.',
          'Verificar TODAS as candidatas na equação original.',
          'Descartar sempre a menor raiz.'
        ],
        correta: 2,
        res: 'Somente substituindo na equação original filtramos as raízes estranhas com 100% de segurança.'
      },
      {
        id: 'm85-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 30,
        q: 'Resolva em ℝ: <strong>√(x − 3) = 4</strong>.',
        alts: ['S = {7}', 'S = {13}', 'S = {1}', 'S = {19}'],
        correta: 3,
        res: 'Elevando ao quadrado: x − 3 = 16 ⇒ x = 19. Verificando: √(19 − 3) = √16 = 4 ✓.'
      },
      {
        id: 'm85-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 30,
        q: 'Sem fazer nenhuma conta, qual é o conjunto solução em ℝ de <strong>√(x + 1) = −3</strong>?',
        alts: ['∅ (vazio)', '{8}', '{−10}', '{−4}'],
        correta: 0,
        res: 'A raiz quadrada real √(x + 1) é sempre ≥ 0, jamais igual a −3!'
      },
      {
        id: 'm85-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 30,
        q: 'Isolando o radical em <strong>√(x + 2) + 4 = x</strong>, obtemos:',
        alts: [
          '√(x + 2) = x + 4',
          '√(x + 2) = x − 4',
          'x + 2 = x² + 16',
          '√(x + 6) = x'
        ],
        correta: 1,
        res: 'Subtraindo 4 dos dois membros: √(x + 2) = x − 4.'
      },
      {
        id: 'm85-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 60,
        q: 'Resolva em ℝ a equação <strong>√(x + 2) + 4 = x</strong> (filtrando raízes estranhas):',
        alts: ['S = {2, 7}', 'S = {2}', 'S = {7}', 'S = ∅'],
        correta: 2,
        res: 'x + 2 = (x − 4)² ⇒ x² − 9x + 14 = 0 ⇒ x = 2 ou x = 7. Testando: x = 2 dá √4 + 4 = 6 ≠ 2 (estranha); x = 7 dá √9 + 4 = 7 ✓.'
      },
      {
        id: 'm85-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 60,
        q: 'Na equação <strong>√(x + 5) = x − 1</strong>, as candidatas são <strong>−1</strong> e <strong>4</strong>. Qual é o conjunto solução?',
        alts: ['{−1, 4}', '{−1}', '∅', '{4}'],
        correta: 3,
        res: 'Para x = −1: √4 = 2 ≠ −2 (descartada). Para x = 4: √9 = 3 = 3 ✓ ⇒ S = {4}.'
      },
      {
        id: 'm85-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 60,
        q: 'Para resolver uma equação com <strong>dois radicais</strong>, qual estratégia é a mais segura?',
        alts: [
          'Isolar um radical, elevar ao quadrado, isolar o radical restante e elevar uma segunda vez.',
          'Elevar apenas um dos lados ao quadrado.',
          'Somar os radicandos dentro de uma única raiz.',
          'Substituir ambos por zero.'
        ],
        correta: 0,
        res: 'Isolando um radical por vez, duas elevações ao quadrado eliminam completamente as raízes.'
      },
      {
        id: 'm85-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 60,
        q: 'Resolva em ℝ: <strong>√(x + 2) = x</strong>.',
        alts: ['S = {−1, 2}', 'S = {2}', 'S = {−1}', 'S = {0, 2}'],
        correta: 1,
        res: 'x + 2 = x² ⇒ x² − x − 2 = 0 ⇒ x = −1 ou x = 2. Como x ≥ 0, descartamos −1 ⇒ S = {2}.'
      },
      {
        id: 'm85-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 90,
        q: 'Resolva em ℝ: <strong>√(2x + 3) = √(x + 7)</strong>.',
        alts: ['S = {−4}', 'S = {2}', 'S = {4}', 'S = ∅'],
        correta: 2,
        res: 'Elevando ao quadrado: 2x + 3 = x + 7 ⇒ x = 4. Verificando: √11 = √11 ✓.'
      },
      {
        id: 'm85-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 85–86', tempo: 90,
        q: 'Na equação <strong>√(x − 1) = x − 3</strong>, por que o valor <strong>x = 2</strong> é automaticamente descartável mesmo antes de avaliar a raiz?',
        alts: [
          'Porque x = 2 é par.',
          'Porque x − 1 fica negativo.',
          'Porque 2 é menor que 1.',
          'Porque o lado direito x − 3 fica negativo (2 − 3 = −1 < 0).'
        ],
        correta: 3,
        res: 'Em √(x − 1) = x − 3, precisamos de x − 3 ≥ 0 ⇒ x ≥ 3. Logo x = 2 viola a condição do membro direito.'
      }
    ]
  };

  // 43) Módulos 87 e 88 — Sistema de equações do 2º grau
  window.CMAT_ARENA_BANCO['9ef-l05-mod-87-88'] = {
    titulo: 'Sistema de equações do 2º grau',
    referencia: 'Livro 5 • Grupo 5 • Módulos 87 e 88',
    moduloAnterior: 'Equação irracional',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 85 e 86',
      titulo: 'O Essencial: Equação Irracional',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 85 e 86: Equação irracional',
        'Irracional', 'Incógnita dentro do radical',
        ['1. ISOLAR', 'Deixe o radical sozinho', 'em um dos membros'],
        ['2. ELEVAR²', 'Elimine o radical elevando', 'ambos os lados ao quadrado'],
        ['3. RAIZ ESTRANHA', 'Vem do ramo fantasma −√', 'pois (−a)² = (+a)²'],
        ['4. VERIFICAR', 'Teste TODAS as candidatas', 'na equação original']
      ),
      pontos: [
        'Roteiro em 4 etapas: <strong>isolar o radical</strong> → <strong>elevar ambos os lados</strong> → <strong>resolver</strong> → <strong>verificar na original</strong>.',
        'Por definição, <strong>√A ≥ 0</strong> em ℝ: equações como √(x + 1) = −3 têm <strong>S = ∅</strong>.',
        'Mesmo sem erro de conta, elevar ao quadrado pode criar <strong>raízes estranhas</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm87-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 30,
        q: 'Por que precisamos <strong>testar as raízes na equação original</strong> ao resolver uma equação irracional?',
        alts: [
          'Porque elevar ao quadrado pode introduzir raízes estranhas.',
          'Porque a soma das raízes é sempre negativa.',
          'Porque não existe raiz quadrada de números pares.',
          'Porque o método só vale para equações do 1º grau.'
        ],
        correta: 0,
        res: 'Elevar ao quadrado é implicação de mão única e pode gerar soluções falsas que não satisfazem √A ≥ 0.'
      },
      {
        id: 'm87-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 30,
        q: 'Qual é o conjunto solução em ℝ de <strong>√(x − 2) = −5</strong>?',
        alts: ['{27}', '∅ (vazio)', '{−23}', '{7}'],
        correta: 1,
        res: 'A raiz quadrada real nunca é negativa, portanto não há solução real.'
      },
      {
        id: 'm87-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 30,
        q: 'Em um sistema com uma equação do <strong>1º grau</strong> e outra do <strong>2º grau</strong>, como escrevemos cada solução?',
        alts: [
          'Como um único número x.',
          'Como uma fração x/y.',
          'Como um par ordenado (x, y).',
          'Como um intervalo aberto.'
        ],
        correta: 2,
        res: 'Cada solução associa um valor de x ao seu correspondente y, formando um par ordenado (x, y).'
      },
      {
        id: 'm87-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 30,
        q: 'Isolando <strong>x</strong> na equação <strong>x − y = 1</strong>, obtemos:',
        alts: ['x = y − 1', 'x = 1 − y', 'x = −y − 1', 'x = y + 1'],
        correta: 3,
        res: 'Somando y aos dois membros: x = y + 1.'
      },
      {
        id: 'm87-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 30,
        q: 'Qual produto notável ajuda a resolver sistemas com <strong>x² − y²</strong>?',
        alts: [
          'x² − y² = (x + y)(x − y)',
          'x² − y² = (x − y)²',
          'x² − y² = (x + y)²',
          'x² − y² = x(x − y)'
        ],
        correta: 0,
        res: 'A diferença de quadrados fatora-se como produto da soma pela diferença, reduzindo o sistema ao 1º grau!'
      },
      {
        id: 'm87-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 60,
        q: 'Resolva em ℝ a equação irracional <strong>√(x + 6) = x</strong>:',
        alts: ['S = {−2, 3}', 'S = {3}', 'S = {−2}', 'S = {6}'],
        correta: 1,
        res: 'x + 6 = x² ⇒ x² − x − 6 = 0 ⇒ x = −2 ou x = 3. Como x ≥ 0, descartamos −2 ⇒ S = {3}.'
      },
      {
        id: 'm87-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 60,
        q: 'Se substituirmos <strong>x = y + 1</strong> em <strong>x² + y² = 25</strong>, obtemos:',
        alts: [
          'y² + 1 + y² = 25',
          '2y² + y − 24 = 0',
          '2y² + 2y − 24 = 0',
          'y² + 2y − 25 = 0'
        ],
        correta: 2,
        res: '(y + 1)² + y² = y² + 2y + 1 + y² = 2y² + 2y + 1 = 25 ⇒ 2y² + 2y − 24 = 0.'
      },
      {
        id: 'm87-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 85–86', tempo: 60,
        q: 'Qual par ordenado satisfaz simultaneamente <strong>x + y = 5</strong> e <strong>x · y = 6</strong>?',
        alts: ['(1, 6)', '(2, 4)', '(5, 6)', '(2, 3)'],
        correta: 3,
        res: '2 + 3 = 5 e 2 · 3 = 6 ✓ (e o par simétrico (3, 2) também é solução!).'
      }
    ],

    fechamento: [
      {
        id: 'm87-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 30,
        q: 'Na interpretação geométrica de um sistema formado por uma <strong>reta</strong> e uma <strong>curva do 2º grau</strong>, quando <strong>Δ &gt; 0</strong> temos:',
        svg: mkSistemaPlano('Reta secante cruzando uma parábola em dois pontos', 'Caso Δ > 0: reta secante', 'secante', ['Δ > 0', '2 interseções', '2 pares (x, y)']),
        alts: [
          'Reta secante: 2 pontos de interseção (2 pares ordenados).',
          'Reta tangente: 1 único ponto.',
          'Nenhuma interseção (S = ∅).',
          'Infinitos pontos coincidentes.'
        ],
        correta: 0,
        res: 'Δ > 0 fornece duas raízes reais distintas, correspondendo a 2 pontos de cruzamento no plano.'
      },
      {
        id: 'm87-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 30,
        q: 'Se a reta é <strong>tangente</strong> à parábola, quantas soluções reais possui o sistema e qual é o sinal de <strong>Δ</strong>?',
        svg: mkSistemaPlano('Reta tangente tocando a parábola em um único ponto', 'Caso Δ = 0: reta tangente', 'tangente', ['Δ = 0', '1 interseção', '1 par (x, y)']),
        alts: [
          '2 soluções; Δ &gt; 0.',
          '1 solução (par único); Δ = 0.',
          '0 soluções; Δ &lt; 0.',
          '4 soluções; Δ = 1.'
        ],
        correta: 1,
        res: 'Tangência significa um único ponto em comum, portanto Δ = 0.'
      },
      {
        id: 'm87-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 30,
        q: 'No método da <strong>substituição</strong>, qual é o erro clássico ao montar o conjunto solução <strong>{(x₁, y₁), (x₂, y₂)}</strong>?',
        alts: [
          'Isolar a variável mais simples.',
          'Dividir a equação por 2.',
          'Misturar x₁ com y₂ na hora de formar os pares ordenados.',
          'Testar os pares encontrados.'
        ],
        correta: 2,
        res: 'Cada valor de y gera um único x correspondente na equação do 1º grau; jamais cruze índices!'
      },
      {
        id: 'm87-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 30,
        q: 'Resolva o sistema <strong>x + y = 7</strong> e <strong>x · y = 12</strong> em ℝ × ℝ:',
        alts: [
          '{(2, 6), (6, 2)}',
          '{(3, 4)}',
          '{(−3, −4), (−4, −3)}',
          '{(3, 4), (4, 3)}'
        ],
        correta: 3,
        res: 'Os dois números satisfazem t² − 7t + 12 = 0 ⇒ t = 3 ou t = 4. Como o sistema é simétrico: S = {(3, 4), (4, 3)}.'
      },
      {
        id: 'm87-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 30,
        q: 'Quando o sistema linear–quadrático gera uma equação final com <strong>Δ &lt; 0</strong>, geometricamente a reta e a curva:',
        alts: [
          'Não se interceptam (S = ∅).',
          'Se cruzam em 2 pontos.',
          'Se tangenciam na origem.',
          'São paralelas verticais.'
        ],
        correta: 0,
        res: 'Sem raízes reais, não há ponto comum entre os dois gráficos.'
      },
      {
        id: 'm87-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 30,
        q: 'Encontre os pares ordenados que resolvem <strong>y = x + 1</strong> e <strong>y = x² − 1</strong>:',
        alts: [
          '{(−1, 0), (2, 1)}',
          '{(−1, 0), (2, 3)}',
          '{(1, 2), (−2, −1)}',
          '{(0, 1), (2, 3)}'
        ],
        correta: 1,
        res: 'x² − 1 = x + 1 ⇒ x² − x − 2 = 0 ⇒ x = −1 (y = 0) ou x = 2 (y = 3).'
      },
      {
        id: 'm87-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 60,
        q: 'Resolva em ℝ × ℝ o sistema <strong>x − y = 1</strong> e <strong>x² + y² = 25</strong>:',
        svg: mkSistemaPlano('Circunferência x² + y² = 25 interceptada pela reta x − y = 1', 'Circunferência × Reta', 'circulo', ['x − y = 1', 'x² + y² = 25', '2 pares reais']),
        alts: [
          '{(4, 3), (3, 4)}',
          '{(−4, −3), (3, 4)}',
          '{(4, 3), (−3, −4)}',
          '{(5, 0), (0, −5)}'
        ],
        correta: 2,
        res: 'x = y + 1 ⇒ (y + 1)² + y² = 25 ⇒ y² + y − 12 = 0 ⇒ y = 3 (x = 4) ou y = −4 (x = −3).'
      },
      {
        id: 'm87-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 60,
        q: 'Usando fatoração de diferença de quadrados, resolva <strong>x + y = 8</strong> e <strong>x² − y² = 16</strong>:',
        alts: ['{(3, 5)}', '{(6, 2)}', '{(4, 4)}', '{(5, 3)}'],
        correta: 3,
        res: '(x + y)(x − y) = 16 ⇒ 8(x − y) = 16 ⇒ x − y = 2. Somando com x + y = 8: 2x = 10 ⇒ x = 5 e y = 3.'
      },
      {
        id: 'm87-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 60,
        q: 'Um sistema de <strong>soma e produto</strong> (x + y = S e x · y = P) é equivalente a resolver qual equação do 2º grau?',
        alts: [
          't² − St + P = 0',
          't² + St + P = 0',
          't² − Pt + S = 0',
          't² + St − P = 0'
        ],
        correta: 0,
        res: 'Pelas relações de Girard, os dois números x e y são as raízes de t² − St + P = 0.'
      },
      {
        id: 'm87-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 60,
        q: 'Resolva o sistema <strong>y = 2x</strong> e <strong>x² + y² = 20</strong>:',
        alts: [
          '{(2, 4)}',
          '{(2, 4), (−2, −4)}',
          '{(4, 2), (−4, −2)}',
          '{(2, −4), (−2, 4)}'
        ],
        correta: 1,
        res: 'x² + (2x)² = 20 ⇒ 5x² = 20 ⇒ x² = 4 ⇒ x = ±2. Com y = 2x: (2, 4) e (−2, −4).'
      },
      {
        id: 'm87-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 90,
        q: 'Para qual valor positivo de <strong>k</strong> a reta <strong>y = k</strong> tangencia a parábola <strong>y = x² + 3</strong>?',
        alts: ['k = 0', 'k = 1', 'k = 3', 'k = 9'],
        correta: 2,
        res: 'Igualando x² + 3 = k ⇒ x² + (3 − k) = 0. Para tangenciar (Δ = 0): 0 − 4(3 − k) = 0 ⇒ k = 3.'
      },
      {
        id: 'm87-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 87–88', tempo: 90,
        q: 'A soma de dois números reais é <strong>2</strong> e seu produto é <strong>−15</strong>. Quais são os dois pares ordenados <strong>(x, y)</strong>?',
        alts: [
          '{(3, 5), (5, 3)}',
          '{(−5, 3), (3, −5)}',
          '{(5, −3)}',
          '{(5, −3), (−3, 5)}'
        ],
        correta: 3,
        res: 't² − 2t − 15 = 0 ⇒ t = 5 ou t = −3. Como é simétrico: S = {(5, −3), (−3, 5)}.'
      }
    ]
  };

  // 44) Módulos 89 e 90 — Situações-problema
  window.CMAT_ARENA_BANCO['9ef-l05-mod-89-90'] = {
    titulo: 'Situações-problema',
    referencia: 'Livro 5 • Grupo 5 • Módulos 89 e 90',
    moduloAnterior: 'Sistema de equações do 2º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 87 e 88',
      titulo: 'O Essencial: Sistema de Equações do 2º Grau',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 87 e 88: Sistema de equações do 2º grau',
        'Sistemas 2º Grau', 'Pares ordenados (x, y)',
        ['1. SUBSTITUIÇÃO', 'Isole na equação do 1º grau', 'e substitua na do 2º grau'],
        ['2. FATORAÇÃO', 'Use x² − y² = (x+y)(x−y)', 'para encurtar as contas'],
        ['3. INTERSEÇÕES', 'Δ > 0 → 2 • Δ = 0 → 1', 'Δ < 0 → S = ∅'],
        ['4. PARES CORRETOS', 'Escreva {(x₁,y₁), (x₂,y₂)}', 'Nunca misture x₁ com y₂!']
      ),
      pontos: [
        'Isole uma variável na equação do <strong>1º grau</strong> e substitua na do <strong>2º grau</strong>.',
        'Geometricamente, cada par ordenado <strong>(x, y)</strong> é um ponto de interseção entre reta e curva.',
        'No sistema de <strong>soma e produto</strong>, resolva <strong>t² − St + P = 0</strong> e liste os pares simétricos.'
      ]
    },

    abertura: [
      {
        id: 'm89-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 30,
        q: 'Na resolução de um sistema com uma equação do 1º grau e outra do 2º grau, o método mais seguro é:',
        alts: [
          'Isolar uma incógnita no 1º grau e substituir no 2º grau.',
          'Somar sempre os termos independentes.',
          'Multiplicar as duas equações.',
          'Ignorar os pares ordenados.'
        ],
        correta: 0,
        res: 'A substituição transforma o sistema em uma única equação do 2º grau em uma só variável.'
      },
      {
        id: 'm89-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 30,
        q: 'Um sistema de equações do 2º grau representa geometricamente:',
        alts: [
          'A área de um triângulo.',
          'Os pontos de interseção entre os gráficos das equações.',
          'O perímetro de uma circunferência.',
          'A inclinação do eixo x.'
        ],
        correta: 1,
        res: 'Todo par (x, y) que satisfaz ambas as equações pertence simultaneamente às duas curvas.'
      },
      {
        id: 'm89-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 30,
        q: 'Dois números inteiros <strong>consecutivos</strong> podem ser escritos algebricamente como:',
        alts: ['x e 2x', 'x e x²', 'x e x + 1', 'x e x + 2'],
        correta: 2,
        res: 'Números inteiros consecutivos diferem em 1 unidade: x e x + 1.'
      },
      {
        id: 'm89-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 30,
        q: 'Se <strong>x + y = 9</strong> e <strong>x · y = 20</strong>, qual é o conjunto solução?',
        alts: ['{(2, 10), (10, 2)}', '{(4, 5)}', '{(1, 20), (20, 1)}', '{(4, 5), (5, 4)}'],
        correta: 3,
        res: '4 + 5 = 9 e 4 · 5 = 20 ⇒ S = {(4, 5), (5, 4)}.'
      },
      {
        id: 'm89-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 30,
        q: 'Em um problema sobre <strong>comprimento ou idade</strong>, uma raiz matemática negativa encontrada ao resolver Bhaskara deve ser:',
        alts: [
          'Descartada por incoerência física.',
          'Mantida como segunda resposta.',
          'Elevada ao cubo.',
          'Somada à raiz positiva.'
        ],
        correta: 0,
        res: 'Medidas de comprimento, área e idade precisam ser estritamente positivas (x > 0).'
      },
      {
        id: 'm89-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 60,
        q: 'Resolva o sistema <strong>x − y = 2</strong> e <strong>x² − y² = 12</strong>:',
        alts: ['{(2, 4)}', '{(4, 2)}', '{(5, 3)}', '{(3, 1)}'],
        correta: 1,
        res: '(x + y)(x − y) = 12 ⇒ (x + y)·2 = 12 ⇒ x + y = 6. Somando com x − y = 2: 2x = 8 ⇒ x = 4 e y = 2.'
      },
      {
        id: 'm89-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 60,
        q: 'Uma foto retangular <strong>10 × 8 cm</strong> recebe uma moldura de largura <strong>x</strong> em toda a volta. As dimensões totais são:',
        alts: [
          '(10 + x) e (8 + x)',
          '10x e 8x',
          '(10 + 2x) e (8 + 2x)',
          '(10 − 2x) e (8 − 2x)'
        ],
        correta: 2,
        res: 'A moldura acrescenta largura x de cada lado (esquerda + direita, cima + baixo), somando 2x a cada dimensão.'
      },
      {
        id: 'm89-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 87–88', tempo: 60,
        q: 'Quais são as raízes de <strong>n² − 2n − 48 = 0</strong>?',
        alts: ['{−8, 6}', '{6, 8}', '{−6, −8}', '{−6, 8}'],
        correta: 3,
        res: 'Soma = 2 e Produto = −48 ⇒ n₁ = −6 e n₂ = 8.'
      }
    ],

    fechamento: [
      {
        id: 'm89-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Em um problema que busca a <strong>quantidade de amigos</strong> em um rateio de despesa, qual domínio numérico faz sentido?',
        alts: [
          'Números naturais positivos (n ∈ ℕ*).',
          'Qualquer número real negativo.',
          'Qualquer número irracional.',
          'Apenas frações próprias.'
        ],
        correta: 0,
        res: 'Quantidade de pessoas é sempre um número inteiro positivo (ℕ*).'
      },
      {
        id: 'm89-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Em qual situação <strong>ambas</strong> as raízes (positiva e negativa) de uma equação do 2º grau podem ser respostas válidas do problema?',
        alts: [
          'Quando x representa a largura de uma sala.',
          'Quando o problema fala em “dois números inteiros quaisquer”.',
          'Quando x representa o tempo decorrido após um lançamento.',
          'Quando x representa o número de alunos de uma turma.'
        ],
        correta: 1,
        res: 'Sem restrição física, números inteiros podem ser positivos ou negativos.'
      },
      {
        id: 'm89-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Qual é a <strong>última verificação</strong> fundamental antes de marcar a alternativa em uma situação-problema?',
        alts: [
          'Multiplicar a resposta por 2.',
          'Escolher sempre a menor raiz.',
          'Conferir se a raiz é coerente com o contexto E se responde exatamente à pergunta final.',
          'Trocar a unidade de medida.'
        ],
        correta: 2,
        res: 'Muitos problemas pedem o novo preço, o perímetro ou a maior dimensão — não apenas o valor de x!'
      },
      {
        id: 'm89-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'O produto de dois números <strong>positivos consecutivos</strong> é <strong>72</strong>. Quais são esses números?',
        alts: ['6 e 12', '7 e 8', '9 e 10', '8 e 9'],
        correta: 3,
        res: 'x(x + 1) = 72 ⇒ x² + x − 72 = 0 ⇒ x = 8 (descartamos −9). Os números são 8 e 9.'
      },
      {
        id: 'm89-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Um grupo de <em>n</em> amigos dividiu igualmente uma conta de <strong>R$ 240</strong>. Com 2 amigos a menos, cada restante pagou <strong>R$ 10 a mais</strong>. Qual equação modela o problema?',
        alts: [
          F('240', 'n − 2') + ' − ' + F('240', 'n') + ' = 10',
          F('240', 'n') + ' − ' + F('240', 'n − 2') + ' = 10',
          '240(n − 2) − 240n = 10',
          F('240', 'n + 2') + ' + ' + F('240', 'n') + ' = 10'
        ],
        correta: 0,
        res: 'Menos pessoas pagam uma cota MAIOR: nova cota (240/(n−2)) menos cota inicial (240/n) = 10.'
      },
      {
        id: 'm89-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Um terreno quadrado tem área de <strong>169 m²</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['13 m', '52 m', '26 m', '65 m'],
        correta: 1,
        res: 'Lado: ℓ² = 169 ⇒ ℓ = 13 m (ℓ > 0). Atenção à pergunta: perímetro = 4 × 13 = 52 m!'
      },
      {
        id: 'm89-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'Resolvendo o rateio de R$ 240 (<strong>' + F('240', 'n − 2') + ' − ' + F('240', 'n') + ' = 10</strong>), quantos amigos havia <strong>inicialmente</strong>?',
        alts: ['6 amigos', '10 amigos', '8 amigos', '12 amigos'],
        correta: 2,
        res: 'Dividindo por 10 e aplicando MMC: n² − 2n − 48 = 0 ⇒ n = 8 (ou −6, descartado). 8 × R$ 30 = 6 × R$ 40 = R$ 240.'
      },
      {
        id: 'm89-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'Uma foto de <strong>10 × 8 cm</strong> recebeu uma moldura de largura uniforme <strong>x</strong>, atingindo área total de <strong>168 cm²</strong>. Qual é o valor de <strong>x</strong>?',
        svg: mkMoldura('Foto retangular 10 por 8 com moldura de largura x', 'Modelagem da moldura', '10 cm', '8 cm', 'x', '168 cm²'),
        alts: ['1 cm', '3 cm', '4 cm', '2 cm'],
        correta: 3,
        res: '(10 + 2x)(8 + 2x) = 168 ⇒ 4x² + 36x − 88 = 0 ⇒ x² + 9x − 22 = 0 ⇒ x = 2 cm (descartando −11).'
      },
      {
        id: 'm89-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'O quadrado de um número diminuído de seu quádruplo é igual a <strong>12</strong>. Qual equação traduz essa frase?',
        alts: [
          'x² − 4x = 12',
          'x² + 4x = 12',
          '2x − 4x = 12',
          '(x − 4)² = 12'
        ],
        correta: 0,
        res: '“Quadrado de um número” = x²; “diminuído de seu quádruplo” = −4x. Logo x² − 4x = 12.'
      },
      {
        id: 'm89-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'A área de um retângulo é <strong>60 m²</strong> e seu comprimento supera a largura em <strong>4 m</strong>. Qual é a sua <strong>largura</strong>?',
        alts: ['10 m', '6 m', '8 m', '5 m'],
        correta: 1,
        res: 'x(x + 4) = 60 ⇒ x² + 4x − 60 = 0 ⇒ x = 6 m (descartando −10). Dimensões: 6 m e 10 m.'
      },
      {
        id: 'm89-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 90,
        q: 'A soma dos quadrados de dois números naturais consecutivos é <strong>61</strong>. Qual é o <strong>maior</strong> deles?',
        alts: ['5', '7', '6', '8'],
        correta: 2,
        res: 'x² + (x + 1)² = 61 ⇒ 2x² + 2x − 60 = 0 ⇒ x² + x − 30 = 0 ⇒ x = 5. Os números são 5 e 6; o maior é 6.'
      },
      {
        id: 'm89-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 90,
        q: 'Ao modelar um problema de diagonais de um polígono convexo (d = ' + F('n(n − 3)', '2') + ' = 20), obtemos <strong>n = 8</strong> e <strong>n = −5</strong>. Por que apenas <strong>n = 8</strong> é aceito?',
        alts: [
          'Porque todo polígono tem número par de lados.',
          'Porque o polígono precisa ter menos de 10 lados.',
          'Porque n = −5 é ímpar.',
          'Porque o número de lados de um polígono deve ser um inteiro n ≥ 3.'
        ],
        correta: 3,
        res: 'No contexto geométrico, n(n − 3)/2 = 20 ⇒ n² − 3n − 40 = 0 gera n = 8 e n = −5; apenas n ≥ 3 existe geometricamente (octógono).'
      }
    ]
  };

  // =========================================================================
  // LIVRO 5 • CAPÍTULO 11 — TRIÂNGULO RETÂNGULO (Módulos 91–95)
  // =========================================================================

  // 45) Módulos 91 e 92 — Teorema de Pitágoras (OPENER: apenas fechamento 12q)
  window.CMAT_ARENA_BANCO['9ef-l05-mod-91-92'] = {
    titulo: 'Teorema de Pitágoras',
    referencia: 'Livro 5 • Grupo 6 • Módulos 91 e 92',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'm91-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 30,
        q: 'Em todo triângulo retângulo, como se chama o lado <strong>oposto ao ângulo de 90°</strong> (e o maior lado do triângulo)?',
        svg: mkTriRet('Triângulo retângulo destacando hipotenusa a e catetos b e c', 'a', 'b', 'c', 'a é o maior lado'),
        alts: ['Hipotenusa.', 'Cateto oposto.', 'Cateto adjacente.', 'Altura relativa.'],
        correta: 0,
        res: 'O lado oposto ao ângulo reto é sempre a hipotenusa; os dois lados que formam 90° são os catetos.'
      },
      {
        id: 'm91-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 30,
        q: 'Qual é a interpretação geométrica clássica do <strong>Teorema de Pitágoras (a² = b² + c²)</strong>?',
        alts: [
          'O perímetro dos três lados é sempre igual.',
          'A área do quadrado sobre a hipotenusa equivale à soma das áreas dos quadrados sobre os catetos.',
          'A soma dos catetos é igual à hipotenusa.',
          'Todos os triângulos retângulos são equiláteros.'
        ],
        correta: 1,
        res: 'Os quadrados a², b² e c² representam exatamente as áreas construídas sobre cada lado.'
      },
      {
        id: 'm91-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 30,
        q: 'Qual dos ternos abaixo é um <strong>terno pitagórico</strong> clássico?',
        alts: ['(2, 3, 4)', '(4, 5, 6)', '(3, 4, 5)', '(5, 6, 7)'],
        correta: 2,
        res: '3² + 4² = 9 + 16 = 25 = 5².'
      },
      {
        id: 'm91-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 30,
        q: 'Um triângulo retângulo tem catetos medindo <strong>6 cm</strong> e <strong>8 cm</strong>. Qual é a medida da <strong>hipotenusa</strong>?',
        alts: ['12 cm', '14 cm', '9 cm', '10 cm'],
        correta: 3,
        res: 'a² = 6² + 8² = 36 + 64 = 100 ⇒ a = 10 cm (múltiplo do terno 3–4–5).'
      },
      {
        id: 'm91-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 30,
        q: 'Ao montar o Teorema de Pitágoras, qual lado deve ficar <strong>sempre isolado</strong> no 1º membro (a² = b² + c²)?',
        alts: [
          'A hipotenusa (lado oposto ao ângulo de 90°).',
          'Sempre a incógnita x.',
          'Sempre o menor lado.',
          'Qualquer lado escolhido ao acaso.'
        ],
        correta: 0,
        res: 'Mesmo quando a incógnita x é um cateto, a hipotenusa fica isolada: a² = b² + c².'
      },
      {
        id: 'm91-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 30,
        q: 'Uma escada de <strong>13 m</strong> apoia-se em um muro vertical com o pé a <strong>5 m</strong> da base. Qual altura ela alcança no muro?',
        svg: mkTriRet('Escada de 13 m apoiada em muro vertical a 5 m da base', '13 m', 'h', '5 m', '13² = 5² + h²'),
        alts: ['10 m', '12 m', '8 m', '11 m'],
        correta: 1,
        res: '13² = 5² + h² ⇒ 169 = 25 + h² ⇒ h² = 144 ⇒ h = 12 m (terno 5–12–13).'
      },
      {
        id: 'm91-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 60,
        q: 'Pela <strong>recíproca de Pitágoras</strong>, sendo <em>a</em> o maior lado, se <strong>a² &lt; b² + c²</strong> o triângulo é classificado como:',
        alts: ['Retângulo.', 'Obtusângulo.', 'Acutângulo.', 'Equilátero sempre.'],
        correta: 2,
        res: 'a² = b² + c² → retângulo; a² < b² + c² → acutângulo; a² > b² + c² → obtusângulo.'
      },
      {
        id: 'm91-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 60,
        q: 'Qual é o comprimento da <strong>diagonal</strong> de um retângulo de lados <strong>9 cm</strong> e <strong>12 cm</strong>?',
        alts: ['14 cm', '21 cm', '18 cm', '15 cm'],
        correta: 3,
        res: 'd² = 9² + 12² = 81 + 144 = 225 ⇒ d = 15 cm (3 × terno 3–4–5).'
      },
      {
        id: 'm91-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 60,
        q: 'Um triângulo possui lados <strong>8 cm</strong>, <strong>15 cm</strong> e <strong>17 cm</strong>. Ele é um triângulo:',
        alts: [
          'Retângulo (8² + 15² = 17²).',
          'Acutângulo.',
          'Obtusângulo.',
          'Isósceles.'
        ],
        correta: 0,
        res: '8² + 15² = 64 + 225 = 289 = 17². Trata-se de um terno pitagórico primitivo!'
      },
      {
        id: 'm91-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 60,
        q: 'Se multiplicarmos todos os lados do terno <strong>(3, 4, 5)</strong> por um número positivo <strong>k</strong>, o novo triângulo <strong>(3k, 4k, 5k)</strong>:',
        alts: [
          'Deixa de ser retângulo.',
          'Continua sendo retângulo (terno múltiplo).',
          'Vira obtusângulo.',
          'Perde o ângulo de 90°.'
        ],
        correta: 1,
        res: '(3k)² + (4k)² = 9k² + 16k² = 25k² = (5k)².'
      },
      {
        id: 'm91-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 90,
        q: 'Um triângulo tem lados <strong>x</strong>, <strong>x + 1</strong> e hipotenusa <strong>x + 2</strong> (x &gt; 0). Qual é o valor de <strong>x</strong>?',
        alts: ['1', '2', '3', '4'],
        correta: 2,
        res: '(x + 2)² = x² + (x + 1)² ⇒ x² + 4x + 4 = 2x² + 2x + 1 ⇒ x² − 2x − 3 = 0 ⇒ x = 3 (lados 3, 4 e 5!).'
      },
      {
        id: 'm91-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–92', tempo: 90,
        q: 'Classifique o triângulo de lados <strong>5 cm</strong>, <strong>6 cm</strong> e <strong>8 cm</strong>:',
        alts: [
          'Retângulo.',
          'Acutângulo.',
          'Não existe triângulo.',
          'Obtusângulo (8² &gt; 5² + 6²).'
        ],
        correta: 3,
        res: '8² = 64 e 5² + 6² = 25 + 36 = 61. Como 64 > 61, o triângulo é obtusângulo.'
      }
    ]
  };

  // 46) Módulos 93 e 94 — Relações métricas no triângulo retângulo
  window.CMAT_ARENA_BANCO['9ef-l05-mod-93-94'] = {
    titulo: 'Relações métricas no triângulo retângulo',
    referencia: 'Livro 5 • Grupo 6 • Módulos 93 e 94',
    moduloAnterior: 'Teorema de Pitágoras',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 91 e 92',
      titulo: 'O Essencial: Teorema de Pitágoras',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 91 e 92: Teorema de Pitágoras',
        'Pitágoras', 'a² = b² + c²',
        ['1. RELAÇÃO BASE', 'Hipotenusa² = soma dos', 'quadrados dos catetos'],
        ['2. CUIDADO COM 90°', 'Sempre isole o lado oposto', 'ao ângulo reto'],
        ['3. TERNOS CLÁSSICOS', '(3,4,5) • (5,12,13)', '(8,15,17) • (7,24,25)'],
        ['4. RECÍPROCA', 'a² < b²+c² acutângulo', 'a² > b²+c² obtusângulo']
      ),
      pontos: [
        'Em todo triângulo retângulo: <strong>a² = b² + c²</strong> (a = hipotenusa oposta a 90°).',
        'Ternos clássicos economizam tempo: <strong>(3, 4, 5)</strong>, <strong>(5, 12, 13)</strong>, <strong>(8, 15, 17)</strong> e <strong>(7, 24, 25)</strong>.',
        'A recíproca classifica qualquer triângulo comparando <strong>a²</strong> com <strong>b² + c²</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm93-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 30,
        q: 'No Teorema de Pitágoras <strong>a² = b² + c²</strong>, a letra <strong>a</strong> representa:',
        alts: [
          'A hipotenusa (lado oposto ao ângulo reto).',
          'O menor cateto.',
          'A altura relativa à hipotenusa.',
          'Uma das projeções.'
        ],
        correta: 0,
        res: 'A hipotenusa a fica sempre isolada no 1º membro por ser oposta ao ângulo de 90°.'
      },
      {
        id: 'm93-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 30,
        q: 'Qual alternativa apresenta um <strong>múltiplo</strong> do terno pitagórico (3, 4, 5)?',
        alts: ['(6, 7, 10)', '(9, 12, 15)', '(6, 8, 12)', '(12, 15, 25)'],
        correta: 1,
        res: 'Multiplicando (3, 4, 5) por 3 obtemos (9, 12, 15).'
      },
      {
        id: 'm93-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 30,
        q: 'Ao traçar a <strong>altura h</strong> relativa à hipotenusa de um triângulo retângulo, ela o divide em:',
        alts: [
          'Dois triângulos equiláteros.',
          'Um quadrado e um triângulo.',
          'Dois triângulos retângulos semelhantes entre si e ao original.',
          'Dois triângulos obtusângulos.'
        ],
        correta: 2,
        res: 'Os 3 triângulos (maior + 2 menores) compartilham os mesmos ângulos e são semelhantes (AA) — origem das relações métricas!'
      },
      {
        id: 'm93-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 30,
        q: 'Calcule a hipotenusa de um triângulo retângulo com catetos <strong>15 cm</strong> e <strong>20 cm</strong>:',
        alts: ['35 cm', '22 cm', '30 cm', '25 cm'],
        correta: 3,
        res: 'a² = 15² + 20² = 225 + 400 = 625 ⇒ a = 25 cm (5 × terno 3–4–5).'
      },
      {
        id: 'm93-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 30,
        q: 'A altura <em>h</em> divide a hipotenusa <em>a</em> em duas projeções ortogonais <em>m</em> e <em>n</em>. Qual igualdade é imediata?',
        alts: ['a = m + n', 'a = m · n', 'a² = m + n', 'a = m − n'],
        correta: 0,
        res: 'A hipotenusa completa é exatamente a soma das duas projeções: a = m + n.'
      },
      {
        id: 'm93-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 60,
        q: 'Em um triângulo retângulo de hipotenusa <strong>10 cm</strong> e um cateto <strong>6 cm</strong>, quanto mede o outro cateto?',
        alts: ['4 cm', '8 cm', '7 cm', '9 cm'],
        correta: 1,
        res: '10² = 6² + c² ⇒ c² = 100 − 36 = 64 ⇒ c = 8 cm.'
      },
      {
        id: 'm93-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 60,
        q: 'Por que a área de um triângulo retângulo pode ser escrita tanto como <strong>' + F('b · c', '2') + '</strong> quanto como <strong>' + F('a · h', '2') + '</strong>?',
        alts: [
          'Porque b = h sempre.',
          'Porque c = a sempre.',
          'Porque ambas usam uma base e sua altura perpendicular correspondente.',
          'Porque só vale no triângulo equilátero.'
        ],
        correta: 2,
        res: 'Igualando as duas áreas obtemos diretamente a relação métrica a · h = b · c!'
      },
      {
        id: 'm93-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–92', tempo: 60,
        q: 'Em um triângulo de lados <strong>7, 24 e 25</strong>, podemos afirmar que ele é:',
        alts: ['Acutângulo', 'Obtusângulo', 'Isósceles', 'Retângulo'],
        correta: 3,
        res: '7² + 24² = 49 + 576 = 625 = 25² (terno pitagórico clássico!).'
      }
    ],

    fechamento: [
      {
        id: 'm93-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 30,
        q: 'Qual relação métrica envolve apenas a <strong>altura h</strong> e as duas <strong>projeções m e n</strong>?',
        svg: mkTriMetricas('Triângulo retângulo com altura h e projeções m e n', 'a = m + n', 'b', 'c', 'h', 'm', 'n', 'h² = m · n'),
        alts: ['h² = m · n', 'h = m + n', 'b² = a · m', 'a · h = b · c'],
        correta: 0,
        res: 'A altura relativa à hipotenusa é a média geométrica das projeções: h² = m · n.'
      },
      {
        id: 'm93-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 30,
        q: 'Quando conhecemos a hipotenusa <strong>a</strong> e os dois catetos <strong>b</strong> e <strong>c</strong>, qual relação encontra diretamente a <strong>altura h</strong>?',
        alts: ['h² = m · n', 'a · h = b · c', 'b² = a · n', 'c² = a · m'],
        correta: 1,
        res: 'Pela equivalência de áreas, o produto hipotenusa × altura iguala o produto dos catetos: a · h = b · c.'
      },
      {
        id: 'm93-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 30,
        q: 'Na relação <strong>b² = a · n</strong>, qual projeção deve ser multiplicada pela hipotenusa <em>a</em>?',
        alts: [
          'A projeção mais distante de b.',
          'A altura h.',
          'A projeção n que está encostada no cateto b.',
          'O outro cateto c.'
        ],
        correta: 2,
        res: 'Regra de ouro: cateto² = hipotenusa × SUA projeção adjacente.'
      },
      {
        id: 'm93-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 30,
        q: 'Se as projeções sobre a hipotenusa medem <strong>m = 4 cm</strong> e <strong>n = 9 cm</strong>, quanto mede a <strong>altura h</strong>?',
        alts: ['5 cm', '13 cm', '6,5 cm', '6 cm'],
        correta: 3,
        res: 'h² = m · n = 4 · 9 = 36 ⇒ h = 6 cm.'
      },
      {
        id: 'm93-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 30,
        q: 'As 4 relações métricas além de Pitágoras são deduzidas geometricamente por meio de:',
        alts: [
          'Semelhança entre os 3 triângulos retângulos formados pela altura h.',
          'Soma dos ângulos externos.',
          'Equação biquadrada.',
          'Congruência de polígonos regulares.'
        ],
        correta: 0,
        res: 'Traçar h cria dois subtriângulos semelhantes ao triângulo maior (caso AA).'
      },
      {
        id: 'm93-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 30,
        q: 'Em um triângulo retângulo de catetos <strong>b = 15 cm</strong>, <strong>c = 20 cm</strong> e hipotenusa <strong>a = 25 cm</strong>, calcule a <strong>altura h</strong>:',
        alts: ['10 cm', '12 cm', '14 cm', '16 cm'],
        correta: 1,
        res: 'a · h = b · c ⇒ 25 · h = 15 · 20 = 300 ⇒ h = 12 cm.'
      },
      {
        id: 'm93-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 60,
        q: 'No triângulo de hipotenusa <strong>a = 25 cm</strong> e catetos <strong>c = 20 cm</strong> e <strong>b = 15 cm</strong>, quanto medem as projeções <strong>m</strong> (de c) e <strong>n</strong> (de b)?',
        alts: [
          'm = 9 cm e n = 16 cm',
          'm = 10 cm e n = 15 cm',
          'm = 16 cm e n = 9 cm',
          'm = 12 cm e n = 13 cm'
        ],
        correta: 2,
        res: 'c² = a·m ⇒ 400 = 25m ⇒ m = 16 cm; b² = a·n ⇒ 225 = 25n ⇒ n = 9 cm (e m + n = 25 ✓).'
      },
      {
        id: 'm93-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 60,
        q: 'Se as projeções medem <strong>m = 9 cm</strong> e <strong>n = 16 cm</strong>, quanto mede o cateto <strong>c</strong> (adjacente a m)?',
        alts: ['12 cm', '20 cm', '25 cm', '15 cm'],
        correta: 3,
        res: 'a = m + n = 25 cm. Logo c² = a · m = 25 · 9 = 225 ⇒ c = 15 cm.'
      },
      {
        id: 'm93-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 60,
        q: 'Somando as duas relações <strong>b² = a · n</strong> e <strong>c² = a · m</strong>, qual teorema famoso aparece automaticamente?',
        alts: [
          'Teorema de Pitágoras: b² + c² = a(n + m) = a².',
          'Teorema de Tales.',
          'Fórmula de Bhaskara.',
          'Regra de sinais M.O.P.'
        ],
        correta: 0,
        res: 'b² + c² = a·n + a·m = a(n + m) = a·a = a²!'
      },
      {
        id: 'm93-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 60,
        q: 'Um triângulo retângulo tem altura relativa à hipotenusa <strong>h = 6 cm</strong> e uma das projeções <strong>m = 3 cm</strong>. Quanto mede a <strong>outra projeção n</strong>?',
        alts: ['9 cm', '12 cm', '15 cm', '18 cm'],
        correta: 1,
        res: 'h² = m · n ⇒ 36 = 3 · n ⇒ n = 12 cm.'
      },
      {
        id: 'm93-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 90,
        q: 'Um triângulo retângulo isósceles tem projeções iguais <strong>m = n = 5 cm</strong>. Quanto mede a <strong>altura h</strong> e cada <strong>cateto</strong>?',
        svg: mkTriMetricas('Triângulo retângulo isósceles com projeções iguais a 5 cm', 'a = 10 cm', 'b', 'b', 'h = ?', '5 cm', '5 cm', 'h² = m · n'),
        alts: [
          'h = 10 cm e cateto = 5 cm',
          'h = 5√2 cm e cateto = 5 cm',
          'h = 5 cm e cateto = 5√2 cm',
          'h = 5 cm e cateto = 10 cm'
        ],
        correta: 2,
        res: 'h² = 5·5 = 25 ⇒ h = 5 cm. a = 10 cm ⇒ b² = 10·5 = 50 ⇒ b = 5√2 cm.'
      },
      {
        id: 'm93-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 93–94', tempo: 90,
        q: 'Conhecendo apenas as projeções <strong>m</strong> e <strong>n</strong> sobre a hipotenusa de um triângulo retângulo, qual sequência de relações determina <strong>a</strong>, <strong>h</strong> e o produto <strong>b · c</strong>?',
        alts: [
          'Primeiro h = m + n, depois a² = m·n e por fim b·c = h.',
          'Primeiro b = m + n, depois a = m·n.',
          'Apenas Pitágoras direto, sem usar h ou a.',
          'Primeiro a = m + n e h = √(m·n); depois b·c = a·h.'
        ],
        correta: 3,
        res: 'Com m e n determinamos imediatamente a = m + n e h = √(m·n), e então b·c = a·h (ex.: m = 2, n = 8 ⇒ a = 10, h = 4, b·c = 40).'
      }
    ]
  };

  // 47) Módulo 95 — Aplicações do teorema de Pitágoras e relações métricas
  window.CMAT_ARENA_BANCO['9ef-l05-mod-95'] = {
    titulo: 'Aplicações do teorema de Pitágoras e relações métricas',
    referencia: 'Livro 5 • Grupo 6 • Módulo 95',
    moduloAnterior: 'Relações métricas no triângulo retângulo',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 93 e 94',
      titulo: 'O Essencial: Relações Métricas no Triângulo Retângulo',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 93 e 94: Relações métricas',
        'Relações Métricas', 'Altura h e projeções m, n',
        ['1. SOMA DAS PROJEÇÕES', 'Hipotenusa inteira:', 'a = m + n'],
        ['2. ALTURA E PROJEÇÕES', 'Média geométrica:', 'h² = m · n'],
        ['3. CATETO E PROJEÇÃO', 'Projeção adjacente:', 'b² = a · n e c² = a · m'],
        ['4. ÁREA DUPLA', 'Equivalência das áreas:', 'a · h = b · c']
      ),
      pontos: [
        'Trace a altura <strong>h</strong> relativa à hipotenusa <strong>a</strong> para obter <strong>a = m + n</strong> e <strong>h² = m · n</strong>.',
        'Cada cateto ao quadrado é a hipotenusa vezes a <strong>sua projeção</strong>: <strong>b² = a · n</strong> e <strong>c² = a · m</strong>.',
        'Use <strong>a · h = b · c</strong> sempre que tiver os três lados e quiser descobrir a altura.'
      ]
    },

    abertura: [
      {
        id: 'm95-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 30,
        q: 'Qual fórmula liga a altura relativa à hipotenusa (<em>h</em>) com as duas projeções (<em>m</em> e <em>n</em>)?',
        alts: ['h² = m · n', 'h = m · n', 'a · h = m · n', 'h² = m + n'],
        correta: 0,
        res: 'A altura relativa à hipotenusa satisfaz h² = m · n.'
      },
      {
        id: 'm95-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 30,
        q: 'Conhecendo os catetos <strong>b</strong>, <strong>c</strong> e a hipotenusa <strong>a</strong>, qual relação fornece a altura <strong>h</strong>?',
        alts: ['h² = b · c', 'a · h = b · c', 'a = b + c', 'h = b + c'],
        correta: 1,
        res: 'Da equivalência das duas fórmulas de área decorre a · h = b · c.'
      },
      {
        id: 'm95-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 30,
        q: 'Ao traçar uma <strong>diagonal</strong> em um quadrado de lado <strong>ℓ</strong>, que tipo de triângulo aparece?',
        alts: [
          'Equilátero.',
          'Obtusângulo.',
          'Retângulo isósceles (catetos ℓ e ℓ).',
          'Escaleno sem ângulo reto.'
        ],
        correta: 2,
        res: 'Dois lados adjacentes do quadrado formam 90° e têm a mesma medida ℓ.'
      },
      {
        id: 'm95-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 30,
        q: 'Um triângulo retângulo tem catetos <strong>3 cm</strong> e <strong>4 cm</strong> e hipotenusa <strong>5 cm</strong>. Quanto mede a altura <strong>h</strong>?',
        alts: ['3,5 cm', '2,5 cm', '2,0 cm', '2,4 cm'],
        correta: 3,
        res: '5 · h = 3 · 4 = 12 ⇒ h = 12/5 = 2,4 cm.'
      },
      {
        id: 'm95-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 30,
        q: 'Ao traçar a <strong>altura</strong> de um triângulo equilátero de lado <strong>ℓ</strong>, onde ela toca a base oposta?',
        alts: [
          'No ponto médio da base (dividindo-a em ℓ/2 e ℓ/2).',
          'Em um terço da base.',
          'Em um dos vértices da base.',
          'Fora da base.'
        ],
        correta: 0,
        res: 'Por simetria, no triângulo equilátero a altura coincide com a mediana e a bissetriz.'
      },
      {
        id: 'm95-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 60,
        q: 'Se <strong>b² = a · n</strong> com <strong>a = 20 cm</strong> e <strong>n = 5 cm</strong>, quanto mede o cateto <strong>b</strong>?',
        alts: ['25 cm', '10 cm', '15 cm', '5√2 cm'],
        correta: 1,
        res: 'b² = 20 · 5 = 100 ⇒ b = 10 cm.'
      },
      {
        id: 'm95-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 60,
        q: 'As duas diagonais de um <strong>losango</strong> cortam-se sempre:',
        alts: [
          'Em ângulo de 60°.',
          'Fora do losango.',
          'Perpendicularmente (90°) e nos seus pontos médios.',
          'Sem dividir uma à outra.'
        ],
        correta: 2,
        res: 'Por isso o losango se divide em 4 triângulos retângulos congruentes de catetos D/2 e d/2!'
      },
      {
        id: 'm95-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 93–94', tempo: 60,
        q: 'Simplifique a fração <strong>' + F('6', '√2') + '</strong> racionalizando o denominador:',
        alts: ['6√2', '2√3', '√3', '3√2'],
        correta: 3,
        res: '(6 · √2)/(√2 · √2) = 6√2/2 = 3√2.'
      }
    ],

    fechamento: [
      {
        id: 'm95-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 30,
        q: 'Qual é a fórmula da <strong>diagonal d</strong> de um quadrado de lado <strong>ℓ</strong>?',
        svg: mkQuadradoDiag('Quadrado de lado l com diagonal d', 'ℓ', 'd = ℓ√2', 'd² = ℓ² + ℓ² = 2ℓ²'),
        alts: ['d = ℓ√2', 'd = ℓ√3', 'd = 2ℓ', 'd = ℓ√3 / 2'],
        correta: 0,
        res: 'Por Pitágoras: d² = ℓ² + ℓ² = 2ℓ² ⇒ d = ℓ√2.'
      },
      {
        id: 'm95-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 30,
        q: 'Qual é a fórmula da <strong>altura h</strong> de um triângulo equilátero de lado <strong>ℓ</strong>?',
        svg: mkTriEq('Triângulo equilátero de lado l com altura h', 'ℓ', 'h', 'base dividida em ℓ/2'),
        alts: ['h = ℓ√2', 'h = ℓ√3 / 2', 'h = ℓ√3', 'h = ℓ / 2'],
        correta: 1,
        res: 'h² + (ℓ/2)² = ℓ² ⇒ h² = 3ℓ²/4 ⇒ h = ℓ√3 / 2.'
      },
      {
        id: 'm95-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 30,
        q: 'Conhecendo a diagonal <strong>d</strong> de um quadrado, como encontramos a medida do seu lado <strong>ℓ</strong>?',
        alts: [
          'ℓ = d√2',
          'ℓ = d / 2',
          'ℓ = d√2 / 2',
          'ℓ = d√3 / 2'
        ],
        correta: 2,
        res: 'De d = ℓ√2 tiramos ℓ = d/√2; racionalizando: ℓ = d√2 / 2.'
      },
      {
        id: 'm95-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 30,
        q: 'Quanto mede a <strong>diagonal</strong> de um quadrado cujo lado vale <strong>8 cm</strong>?',
        alts: ['16 cm', '8√3 cm', '4√2 cm', '8√2 cm'],
        correta: 3,
        res: 'Aplicando d = ℓ√2 com ℓ = 8 cm ⇒ d = 8√2 cm.'
      },
      {
        id: 'm95-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 30,
        q: 'Quanto mede a <strong>altura</strong> de um triângulo equilátero de lado <strong>10 cm</strong>?',
        alts: ['5√3 cm', '10√3 cm', '5√2 cm', '5 cm'],
        correta: 0,
        res: 'h = ℓ√3 / 2 = 10√3 / 2 = 5√3 cm.'
      },
      {
        id: 'm95-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 30,
        q: 'Qual é a fórmula da <strong>área</strong> de um triângulo equilátero de lado <strong>ℓ</strong> (usando h = ℓ√3 / 2)?',
        alts: [
          'A = ℓ²√2 / 2',
          'A = ℓ²√3 / 4',
          'A = ℓ²√3 / 2',
          'A = ℓ² / 4'
        ],
        correta: 1,
        res: 'A = (base × altura)/2 = (ℓ · ℓ√3/2)/2 = ℓ²√3 / 4.'
      },
      {
        id: 'm95-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 60,
        q: 'Um trapézio retângulo tem bases <strong>18 cm</strong> e <strong>10 cm</strong> e altura <strong>6 cm</strong>. Qual é o seu <strong>perímetro</strong>?',
        svg: mkTrapezioRet('Trapézio retângulo com bases 18 e 10 e altura 6', '18 cm', '10 cm', '6 cm', 'x = ?', 'catetos: 8 e 6'),
        alts: ['34 cm', '42 cm', '44 cm', '48 cm'],
        correta: 2,
        res: 'Catetos do triângulo lateral: 18 − 10 = 8 cm e 6 cm ⇒ lado oblíquo x = √(64 + 36) = 10 cm. Perímetro = 18 + 10 + 6 + 10 = 44 cm.'
      },
      {
        id: 'm95-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 60,
        q: 'Um losango possui diagonais medindo <strong>D = 16 cm</strong> e <strong>d = 12 cm</strong>. Qual é o seu <strong>perímetro</strong>?',
        svg: mkLosango('Losango com diagonais 16 e 12 cm', '16 cm', '12 cm', 'ℓ = ?', 'catetos: 8 e 6'),
        alts: ['28 cm', '32 cm', '36 cm', '40 cm'],
        correta: 3,
        res: 'As metades das diagonais são 8 cm e 6 cm. Cada lado vale ℓ = √(8² + 6²) = 10 cm. Perímetro = 4 × 10 = 40 cm.'
      },
      {
        id: 'm95-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 60,
        q: 'Para calcular o lado oblíquo de um <strong>trapézio retângulo</strong> de bases <em>B</em> e <em>b</em> e altura <em>h</em>, os catetos do triângulo retângulo formado são:',
        alts: ['h e (B − b)', 'h e (B + b)', 'B e b', 'h e b/2'],
        correta: 0,
        res: 'Traçando a altura a partir do vértice da base menor, sobra um trecho horizontal de medida (B − b).'
      },
      {
        id: 'm95-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 60,
        q: 'Se a <strong>diagonal</strong> de um quadrado mede <strong>10√2 cm</strong>, qual é a <strong>área</strong> desse quadrado?',
        alts: ['20 cm²', '100 cm²', '200 cm²', '50 cm²'],
        correta: 1,
        res: 'Como d = ℓ√2 = 10√2, temos ℓ = 10 cm. Logo a área é A = ℓ² = 10² = 100 cm².'
      },
      {
        id: 'm95-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 90,
        q: 'A <strong>altura</strong> de um triângulo equilátero mede <strong>6√3 cm</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['18 cm', '24 cm', '36 cm', '12√3 cm'],
        correta: 2,
        res: 'ℓ√3 / 2 = 6√3 ⇒ ℓ/2 = 6 ⇒ ℓ = 12 cm. Perímetro = 3 × 12 = 36 cm.'
      },
      {
        id: 'm95-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 95', tempo: 90,
        q: 'Um quadrado de diagonal <strong>d</strong> e lado <strong>ℓ</strong> sempre satisfaz a razão <strong>d / ℓ = √2</strong>. O que isso significa geometricamente?',
        alts: [
          'A diagonal é sempre igual ao dobro do lado.',
          'A razão muda conforme o tamanho do quadrado.',
          'A diagonal é sempre menor que o lado.',
          'Todos os quadrados são semelhantes, e a diagonal é incomensurável com o lado (razão irracional fixa √2).'
        ],
        correta: 3,
        res: 'Como d = ℓ√2 para qualquer ℓ > 0, a razão d/ℓ é sempre o número irracional constante √2 ≈ 1,414.'
      }
    ]
  };
})();
