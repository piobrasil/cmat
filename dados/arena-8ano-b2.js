/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (8º Ano • Coleção Infinito 2027)
   Bloco 2 (índices 16..31): Livro 2 (Mód. 27–36), Livro 3 (Mód. 37–54),
   Livro 4 (Mód. 55–62)
   16 módulos: 4 openers (12q) + 12 regulares (revisaoSlide + 8q + 12q) = 288q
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
      '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="' + r.t + '">' + r.d[0] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="600" fill="#1E293B">' + r.d[1] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + r.c + '">' + r.d[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + WM_MAPA + '</svg>';
  }

  // Cartão de equação / expressão algébrica (420 x 144)
  function mkCardEq(aria, titulo, eq, rodape, cor) {
    var bd = cor || '#2563eb';
    var bg = '#ffffff';
    return svgWrap(420, 144, aria,
      '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="' + bd + '">' + titulo + '</text>' +
      '<rect x="28" y="38" width="364" height="64" rx="10" fill="' + bg + '" stroke="' + bd + '" stroke-width="2"/>' +
      '<text x="210" y="77" text-anchor="middle" font-family="' + MONO + '" font-size="17" font-weight="800" fill="#0f172a">' + eq + '</text>' +
      '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="700" fill="#475569">' + rodape + '</text>'
    );
  }

  // Polinômios alinhados em colunas (x², x, ind.) (420 x 144)
  function mkColunas(aria, titulo, sinal, p, q, resTxt) {
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e3a8a">' + titulo + '</text>';
    s += '<rect x="34" y="30" width="352" height="90" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="58" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="20" font-weight="900" fill="#dc2626">' + sinal + '</text>';
    var xs = [132, 232, 330];
    var i;
    for (i = 0; i < 3; i++) {
      s += '<text x="' + xs[i] + '" y="54" text-anchor="middle" font-family="' + MONO + '" font-size="15" font-weight="800" fill="#1d4ed8">' + p[i] + '</text>';
      s += '<text x="' + xs[i] + '" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="15" font-weight="800" fill="#7c3aed">' + q[i] + '</text>';
    }
    s += '<line x1="74" y1="89" x2="372" y2="89" stroke="#334155" stroke-width="2"/>';
    s += '<text x="224" y="111" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#047857">' + resTxt + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Retângulos adjacentes (distributiva / divisão por monômio) (420 x 144)
  function mkRetAdj(aria, alt, b1, b2, a1, a2, rodape) {
    var s =
      '<text x="210" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#334155">' + rodape + '</text>' +
      '<text x="48" y="77" text-anchor="end" font-family="' + MONO + '" font-size="14" font-weight="900" fill="#dc2626">' + alt + '</text>' +
      '<rect x="60" y="42" width="160" height="64" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<rect x="220" y="42" width="144" height="64" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
      '<text x="140" y="36" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="800" fill="#1d4ed8">' + b1 + '</text>' +
      '<text x="292" y="36" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="800" fill="#6d28d9">' + b2 + '</text>' +
      '<text x="140" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="15.5" font-weight="900" fill="#1e3a8a">' + a1 + '</text>' +
      '<text x="292" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="15.5" font-weight="900" fill="#5b21b6">' + a2 + '</text>' +
      '<text x="212" y="124" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#475569">Área total = soma das áreas parciais</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Grade 2x2 para multiplicação de binômios (420 x 144)
  function mkGrade2x2(aria, l1, l2, c1, c2, g) {
    var s =
      '<text x="162" y="25" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1d4ed8">' + c1 + '</text>' +
      '<text x="296" y="25" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1d4ed8">' + c2 + '</text>' +
      '<text x="84" y="59" text-anchor="end" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#7c3aed">' + l1 + '</text>' +
      '<text x="84" y="102" text-anchor="end" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#7c3aed">' + l2 + '</text>' +
      '<rect x="96" y="34" width="132" height="42" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
      '<rect x="230" y="34" width="132" height="42" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>' +
      '<rect x="96" y="78" width="132" height="42" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>' +
      '<rect x="230" y="78" width="132" height="42" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="162" y="61" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#1e3a8a">' + g[0] + '</text>' +
      '<text x="296" y="61" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#92400e">' + g[1] + '</text>' +
      '<text x="162" y="105" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#92400e">' + g[2] + '</text>' +
      '<text x="296" y="105" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#166534">' + g[3] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Algoritmo da chave polinomial (420 x 144)
  function mkChave(aria, D, d, Q, R, sub) {
    var s =
      '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#1e3a8a">' + sub + '</text>' +
      '<rect x="28" y="32" width="364" height="86" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<text x="130" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="15.5" font-weight="800" fill="#0f172a">' + D + '</text>' +
      '<line x1="226" y1="42" x2="226" y2="108" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="226" y1="74" x2="372" y2="74" stroke="#0f172a" stroke-width="2.2"/>' +
      '<text x="299" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="15.5" font-weight="800" fill="#7c3aed">' + d + '</text>' +
      '<text x="299" y="99" text-anchor="middle" font-family="' + MONO + '" font-size="15.5" font-weight="900" fill="#1d4ed8">' + Q + '</text>' +
      '<text x="130" y="99" text-anchor="middle" font-family="' + MONO + '" font-size="14" font-weight="900" fill="#047857">Resto: ' + R + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Polígono regular inscrito / diagonais (420 x 144)
  function mkPoligono(aria, n, titulo, det, modo) {
    var cx = 112, cy = 74, R = 48;
    var pts = [];
    var i, ang, x, y, pStr = '', diagStr = '';
    for (i = 0; i < n; i++) {
      ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      x = cx + R * Math.cos(ang);
      y = cy + R * Math.sin(ang);
      pts.push([x, y]);
      pStr += x.toFixed(1) + ',' + y.toFixed(1) + ' ';
    }
    var s = '';
    if (modo === 'inscrito') {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="4 3"/>';
    }
    s += '<polygon points="' + pStr.trim() + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.2"/>';
    if (modo === 'inscrito') {
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[0][0].toFixed(1) + '" y2="' + pts[0][1].toFixed(1) + '" stroke="#dc2626" stroke-width="2"/>';
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[1][0].toFixed(1) + '" y2="' + pts[1][1].toFixed(1) + '" stroke="#dc2626" stroke-width="2"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#dc2626"/>';
    } else if (modo === 'v1') {
      for (i = 2; i < n - 1; i++) {
        diagStr += '<line x1="' + pts[0][0].toFixed(1) + '" y1="' + pts[0][1].toFixed(1) + '" x2="' + pts[i][0].toFixed(1) + '" y2="' + pts[i][1].toFixed(1) + '" stroke="#dc2626" stroke-width="2"/>';
      }
      s += diagStr;
    } else if (modo === 'todas') {
      var j;
      for (i = 0; i < n; i++) {
        for (j = i + 2; j < n; j++) {
          if (i === 0 && j === n - 1) continue;
          diagStr += '<line x1="' + pts[i][0].toFixed(1) + '" y1="' + pts[i][1].toFixed(1) + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '" stroke="#7c3aed" stroke-width="1.3" opacity="0.8"/>';
        }
      }
      s += diagStr;
    }
    for (i = 0; i < n; i++) {
      s += '<circle cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="' + (i === 0 && modo === 'v1' ? 5 : 3) + '" fill="' + (i === 0 && modo === 'v1' ? '#dc2626' : '#1e3a8a') + '"/>';
    }
    s += '<text x="192" y="56" font-family="' + FONT + '" font-size="14" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<text x="192" y="80" font-family="' + MONO + '" font-size="12.8" font-weight="800" fill="#1d4ed8">' + det[0] + '</text>';
    s += '<text x="192" y="102" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#475569">' + det[1] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Gráfico de setores simplificado (420 x 144)
  function mkSetores(aria, titulo, fatias) {
    var cx = 104, cy = 74, R = 48;
    var a0 = -Math.PI / 2;
    var s = '<text x="200" y="29" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    var i, f, a1, x1, y1, x2, y2, large, ly;
    for (i = 0; i < fatias.length; i++) {
      f = fatias[i];
      a1 = a0 + (f.pct / 100) * 2 * Math.PI;
      x1 = cx + R * Math.cos(a0);
      y1 = cy + R * Math.sin(a0);
      x2 = cx + R * Math.cos(a1);
      y2 = cy + R * Math.sin(a1);
      large = f.pct > 50 ? 1 : 0;
      s += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + R + ' ' + R + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + f.cor + '" stroke="#ffffff" stroke-width="2"/>';
      ly = 50 + i * 22;
      s += '<rect x="200" y="' + (ly - 10) + '" width="12" height="12" rx="3" fill="' + f.cor + '"/>';
      s += '<text x="219" y="' + ly + '" font-family="' + FONT + '" font-size="11.8" font-weight="700" fill="#1e293b">' + f.lbl + '</text>';
      a0 = a1;
    }
    return svgWrap(420, 144, aria, s);
  }

  // Retas concorrentes (OPV) (420 x 144)
  function mkCruzamento(aria, aTop, aRight, aBot, aLeft, nota) {
    var s =
      '<line x1="36" y1="30" x2="254" y2="118" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>' +
      '<line x1="36" y1="118" x2="254" y2="30" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="145" cy="74" r="4" fill="#dc2626"/>' +
      '<text x="145" y="47" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + aTop + '</text>' +
      '<text x="145" y="110" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + aBot + '</text>' +
      '<text x="196" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#7c3aed">' + aRight + '</text>' +
      '<text x="94" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="#7c3aed">' + aLeft + '</text>' +
      '<rect x="272" y="44" width="128" height="60" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<text x="336" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#1e3a8a">Retas concorrentes</text>' +
      '<text x="336" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Retas paralelas cortadas por transversal (420 x 144)
  function mkParalelas(aria, l1, l2, nota, cor1, cor2) {
    var s =
      '<line x1="28" y1="48" x2="274" y2="48" stroke="#0f172a" stroke-width="2.6"/>' +
      '<line x1="28" y1="98" x2="274" y2="98" stroke="#0f172a" stroke-width="2.6"/>' +
      '<text x="20" y="52" text-anchor="end" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#0f172a">r</text>' +
      '<text x="20" y="102" text-anchor="end" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#0f172a">s</text>' +
      '<line x1="94" y1="126" x2="206" y2="18" stroke="#2563eb" stroke-width="2.4"/>' +
      '<text x="214" y="25" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#2563eb">t</text>' +
      '<text x="' + l1.x + '" y="' + l1.y + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="' + (cor1 || '#dc2626') + '">' + l1.t + '</text>' +
      '<text x="' + l2.x + '" y="' + l2.y + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="' + (cor2 || '#7c3aed') + '">' + l2.t + '</text>' +
      '<rect x="286" y="42" width="118" height="62" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
      '<text x="345" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#166534">r // s</text>' +
      '<text x="345" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Triângulo anotado (420 x 144)
  function mkTri(aria, a, b, c, lados, angs, extTxt, nota) {
    var s =
      '<polygon points="' + a[0] + ',' + a[1] + ' ' + b[0] + ',' + b[1] + ' ' + c[0] + ',' + c[1] + '" fill="#dbeafe" fill-opacity="0.5" stroke="#1d4ed8" stroke-width="2.4"/>';
    if (extTxt) {
      s += '<line x1="' + b[0] + '" y1="' + b[1] + '" x2="' + (b[0] + 62) + '" y2="' + b[1] + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>';
      s += '<text x="' + (b[0] + 28) + '" y="' + (b[1] - 10) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#dc2626">' + extTxt + '</text>';
    }
    if (lados) {
      s += '<text x="' + ((a[0] + c[0]) / 2 - 12) + '" y="' + ((a[1] + c[1]) / 2 - 2) + '" text-anchor="end" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#0f172a">' + lados[0] + '</text>';
      s += '<text x="' + ((b[0] + c[0]) / 2 + 12) + '" y="' + ((b[1] + c[1]) / 2 - 2) + '" text-anchor="start" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#0f172a">' + lados[1] + '</text>';
      s += '<text x="' + ((a[0] + b[0]) / 2) + '" y="' + (a[1] + 17) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#0f172a">' + lados[2] + '</text>';
    }
    if (angs) {
      s += '<text x="' + (a[0] + 24) + '" y="' + (a[1] - 7) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="900" fill="#7c3aed">' + angs[0] + '</text>';
      s += '<text x="' + (b[0] - 24) + '" y="' + (b[1] - 7) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="900" fill="#7c3aed">' + angs[1] + '</text>';
      s += '<text x="' + c[0] + '" y="' + (c[1] + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="900" fill="#1d4ed8">' + angs[2] + '</text>';
    }
    s += '<rect x="278" y="42" width="124" height="60" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="340" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#1e3a8a">' + nota[0] + '</text>';
    s += '<text x="340" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#475569">' + nota[1] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Teste de varetas (desigualdade triangular) (420 x 144)
  function mkVaretas(aria, a, b, c, fecha, nota) {
    var s =
      '<line x1="44" y1="100" x2="254" y2="100" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>' +
      '<text x="149" y="120" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#0f172a">Base: ' + a + '</text>';
    if (fecha) {
      s += '<line x1="44" y1="100" x2="142" y2="34" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<line x1="254" y1="100" x2="142" y2="34" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<circle cx="142" cy="34" r="4.5" fill="#16a34a"/>';
      s += '<text x="78" y="60" text-anchor="end" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#15803d">' + b + '</text>';
      s += '<text x="214" y="60" text-anchor="start" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#1d4ed8">' + c + '</text>';
    } else {
      s += '<line x1="44" y1="100" x2="112" y2="70" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<line x1="254" y1="100" x2="196" y2="72" stroke="#ea580c" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<line x1="112" y1="70" x2="196" y2="72" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>';
      s += '<text x="72" y="72" text-anchor="end" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#dc2626">' + b + '</text>';
      s += '<text x="228" y="72" text-anchor="start" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#c2410c">' + c + '</text>';
    }
    s += '<rect x="278" y="42" width="124" height="60" rx="8" fill="' + (fecha ? '#dcfce7' : '#fee2e2') + '" stroke="' + (fecha ? '#16a34a' : '#dc2626') + '" stroke-width="1.5"/>';
    s += '<text x="340" y="67" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="' + (fecha ? '#166534' : '#991b1b') + '">' + (fecha ? 'FECHA!' : 'NÃO FECHA') + '</text>';
    s += '<text x="340" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Palitos em fileira de quadrados (420 x 144)
  function mkPalitos(aria, qtd, nota) {
    var s = '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="800" fill="#1e3a8a">' + nota + '</text>';
    var size = 50, x0 = 60, y0 = 46;
    var i, gx;
    for (i = 0; i < qtd; i++) {
      gx = x0 + i * size;
      if (i === 0) {
        s += '<line x1="' + gx + '" y1="' + y0 + '" x2="' + gx + '" y2="' + (y0 + size) + '" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>';
      }
      s += '<line x1="' + gx + '" y1="' + y0 + '" x2="' + (gx + size) + '" y2="' + y0 + '" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>';
      s += '<line x1="' + gx + '" y1="' + (y0 + size) + '" x2="' + (gx + size) + '" y2="' + (y0 + size) + '" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>';
      s += '<line x1="' + (gx + size) + '" y1="' + y0 + '" x2="' + (gx + size) + '" y2="' + (y0 + size) + '" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>';
      s += '<text x="' + (gx + size / 2) + '" y="' + (y0 + 30) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#78350f">Q' + (i + 1) + '</text>';
    }
    s += '<text x="210" y="122" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="800" fill="#334155">1º: 4 • 2º: 7 • 3º: 10 • 4º: 13 ...</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Comparação de escalas (lado L e lado kL) (420 x 144)
  function mkEscala(aria, kLbl, l1, l2, nota) {
    var s =
      '<rect x="52" y="64" width="38" height="38" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="71" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1d4ed8">' + l1 + '</text>' +
      '<text x="132" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#dc2626">→ ×' + kLbl + '</text>' +
      '<rect x="176" y="30" width="72" height="72" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="212" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#15803d">' + l2 + '</text>' +
      '<rect x="272" y="38" width="130" height="68" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
      '<text x="337" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#92400e">Efeito de Escala</text>' +
      '<text x="337" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // =========================================================================
  // 16. 8ef-l02-mod-27-28 — Subtração de polinômios (anterior: Mód. 25–26)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-27-28'] = {
    titulo: 'Subtração de polinômios',
    referencia: 'Livro 2 • Grupo 2 • Módulos 27 e 28',
    moduloAnterior: 'Módulos 25 e 26',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 25 e 26',
      titulo: 'O Essencial: Adição de Polinômios',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 25 e 26: Adição de polinômios',
        'Adição de Polinômios',
        'Módulos 25 e 26',
        ['ELIMINAR PARÊNTESES', 'Na soma P + Q,', 'mantemos todos os sinais'],
        ['TERMOS SEMELHANTES', 'Somam-se os coeficientes', 'Expoentes não mudam!'],
        ['EM COLUNAS', 'Alinhe x², x e termo', 'independente por grau'],
        ['PERÍMETRO ALGÉBRICO', 'Soma de todos os lados', 'Ret.: (3x+2) e (x+4) → 8x+12']
      ),
      pontos: [
        'Na adição <strong>P(x) + Q(x)</strong>, eliminamos os parênteses mantendo os sinais originais de todos os termos.',
        'Somamos apenas os <strong>coeficientes</strong> de mesma parte literal; os <strong>expoentes nunca são somados</strong>.',
        'Alinhar os termos em <strong>colunas por grau</strong> evita erros de sinal e facilita o perímetro algébrico.'
      ]
    },
    abertura: [
      {
        id: 'm27-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Ao somar <strong>4x²</strong> com <strong>−x²</strong> na adição de polinômios, o que acontece com o expoente <strong>2</strong>?',
        alts: [
          'Dobra e vira x⁴.',
          'Permanece x², pois só operamos os coeficientes.',
          'É subtraído e vira x¹.',
          'É zerado e some a letra x.'
        ],
        correta: 1,
        res: 'Na adição e subtração de termos semelhantes, apenas os coeficientes mudam: (4 − 1)x² = 3x².'
      },
      {
        id: 'm27-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Na adição <strong>P(x) + Q(x)</strong>, ao eliminar os parênteses precedidos pelo sinal <strong>+</strong>:',
        alts: [
          'Todos os sinais dentro dos parênteses se mantêm.',
          'Apenas o primeiro sinal se inverte.',
          'Todos os sinais se invertem.',
          'Todos os termos ficam positivos.'
        ],
        correta: 0,
        res: 'O sinal de mais antes dos parênteses não altera o sinal de nenhum termo interno.'
      },
      {
        id: 'm27-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Qual é o resultado da adição alinhada em colunas abaixo?',
        svg: mkColunas('Adição em colunas de 4x² - 3x + 2 com -x² + 5x - 7', 'Adição em colunas por grau', '+', ['4x²', '−3x', '+2'], ['−x²', '+5x', '−7'], '?'),
        alts: ['3x² + 2x − 5', '5x² + 8x − 5', '3x² − 8x + 9', '3x⁴ + 2x² − 5'],
        correta: 0,
        res: 'Coluna por coluna: (4 − 1)x² = 3x², (−3 + 5)x = +2x e (2 − 7) = −5.'
      },
      {
        id: 'm27-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Quais dos termos abaixo são <strong>semelhantes</strong> e podem ser somados em um único monômio?',
        alts: ['3x² e 3x', '5x e 5y', '−2x² e 7x²', '4x³ e 4'],
        correta: 2,
        res: 'Termos semelhantes têm exatamente a mesma parte literal (mesmas letras com os mesmos expoentes): −2x² e 7x².'
      },
      {
        id: 'm27-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 30,
        q: 'Como calculamos o <strong>perímetro algébrico</strong> de um polígono cujos lados são polinômios?',
        alts: [
          'Multiplicando todos os lados.',
          'Somando as expressões de todos os lados.',
          'Elevando a base ao quadrado.',
          'Dividindo o maior lado pelo menor.'
        ],
        correta: 1,
        res: 'Perímetro é sempre a soma das medidas de todos os lados do contorno da figura.'
      },
      {
        id: 'm27-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 60,
        q: 'Um retângulo tem lados medindo <strong>3x + 2</strong> e <strong>x + 4</strong>. Seu perímetro algébrico é:',
        alts: ['4x + 6', '6x + 8', '8x + 6', '8x + 12'],
        correta: 3,
        res: 'P = (3x+2) + (3x+2) + (x+4) + (x+4) = 8x + 12.'
      },
      {
        id: 'm27-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 60,
        q: 'Por que organizar polinômios em <strong>colunas por grau</strong> ajuda na soma?',
        alts: [
          'Porque muda o grau dos polinômios.',
          'Porque permite somar termos não semelhantes.',
          'Porque elimina a necessidade de sinais.',
          'Porque alinha automaticamente termos semelhantes e evita esquecer termos.'
        ],
        correta: 3,
        res: 'Alinhar x², x e termos independentes mantém cada família em sua própria coluna, evitando erros.'
      },
      {
        id: 'm27-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 25–26', tempo: 60,
        q: 'Efetuando <strong>(5x² + 2x − 1) + (−2x² − 2x + 6)</strong>, obtemos:',
        alts: ['7x² + 5', '3x² + 4x + 5', '3x² + 5', '3x² − 7'],
        correta: 2,
        res: '(5 − 2)x² = 3x²; (+2 − 2)x = 0 (se cancela!); (−1 + 6) = +5 ⇒ 3x² + 5.'
      }
    ],
    fechamento: [
      {
        id: 'm27-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 30,
        q: 'Na subtração de polinômios, calcular <strong>P(x) − Q(x)</strong> equivale a:',
        alts: [
          'Somar P(x) com o polinômio oposto −Q(x).',
          'Trocar o sinal apenas de P(x).',
          'Multiplicar P(x) por Q(x).',
          'Trocar apenas o sinal do primeiro termo de Q(x).'
        ],
        correta: 0,
        res: 'Subtrair Q(x) é somar com seu oposto: P(x) − Q(x) = P(x) + [−Q(x)].'
      },
      {
        id: 'm27-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 30,
        q: 'Qual é o <strong>polinômio oposto</strong> de <strong>4x² − 2x − 6</strong>?',
        alts: ['−4x² − 2x − 6', '4x² + 2x + 6', '−4x² + 2x + 6', '−4x² + 2x − 6'],
        correta: 2,
        res: 'O polinômio oposto inverte o sinal de TODOS os termos: −4x² + 2x + 6.'
      },
      {
        id: 'm27-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 30,
        q: 'Eliminando corretamente os parênteses em <strong>−(x² − 3x + 5)</strong>, obtemos:',
        alts: ['−x² − 3x + 5', '−x² + 3x − 5', 'x² + 3x − 5', '−x² + 3x + 5'],
        correta: 1,
        res: 'O sinal negativo distribui para todos os termos: −x² + 3x − 5.'
      },
      {
        id: 'm27-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 30,
        q: 'Qual é o erro clássico cometido ao escrever <strong>(4x² − x) − (x² − 3x) = 3x² − 4x</strong>?',
        alts: [
          'Somar os expoentes de x.',
          'Somar 4x² com x².',
          'Esquecer de inverter o sinal de −3x, que deveria virar +3x.',
          'Não é erro: o resultado está correto.'
        ],
        correta: 2,
        res: 'Como −(−3x) = +3x, a redução correta é 4x² − x − x² + 3x = 3x² + 2x.'
      },
      {
        id: 'm27-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 30,
        q: 'Qual é o resultado de <strong>(7a + 4b) − (3a − 2b)</strong>?',
        alts: ['4a + 6b', '4a + 2b', '10a + 2b', '4a − 6b'],
        correta: 0,
        res: '7a + 4b − 3a + 2b = (7 − 3)a + (4 + 2)b = 4a + 6b.'
      },
      {
        id: 'm27-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 30,
        q: 'Se somarmos um polinômio <strong>P(x)</strong> qualquer com o seu oposto <strong>−P(x)</strong>, obtemos:',
        alts: ['2P(x)', 'O polinômio nulo (0)', '1', '−P²(x)'],
        correta: 1,
        res: 'Cada termo se anula com o seu oposto, resultando sempre no polinômio nulo (0).'
      },
      {
        id: 'm27-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 60,
        q: 'Dados <strong>P(x) = 2x² − 5x + 1</strong> e <strong>Q(x) = 4x² − 2x − 6</strong>, quanto vale <strong>P(x) − Q(x)</strong>?',
        svg: mkColunas('Subtração P(x) menos Q(x)', 'P(x) − Q(x): troque os sinais de Q', '−', ['2x²', '−5x', '+1'], ['4x²', '−2x', '−6'], 'P − Q = ?'),
        alts: ['−2x² − 7x − 5', '2x² + 3x − 7', '−2x² − 3x + 7', '6x² − 7x − 5'],
        correta: 2,
        res: 'Invertendo Q(x): 2x² − 5x + 1 − 4x² + 2x + 6 = −2x² − 3x + 7.'
      },
      {
        id: 'm27-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 60,
        q: 'A subtração de polinômios é <strong>comutativa</strong> (ou seja, P(x) − Q(x) é igual a Q(x) − P(x))?',
        alts: [
          'Sim, a ordem nunca altera o resultado.',
          'Sim, apenas para polinômios de grau 2.',
          'Não: o grau do resultado muda.',
          'Não: trocar a ordem produz o polinômio oposto.'
        ],
        correta: 3,
        res: 'Exceto quando P = Q, Q(x) − P(x) = −[P(x) − Q(x)] (todos os sinais ficam invertidos).'
      },
      {
        id: 'm27-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 60,
        q: 'Qual é o resultado de <strong>(5x² − 3x + 8) − (5x² + 2x − 1)</strong>?',
        alts: ['−5x + 9', '−x + 7', '10x² − 5x + 9', '−5x + 7'],
        correta: 0,
        res: '5x² − 5x² = 0; −3x − 2x = −5x; 8 − (−1) = 8 + 1 = 9 ⇒ −5x + 9.'
      },
      {
        id: 'm27-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 60,
        q: 'Ao subtrair um polinômio de grau 2 de outro polinômio de grau 2, o resultado <strong>pode</strong> ter grau menor que 2?',
        alts: [
          'Não, o grau é sempre 2.',
          'Sim, se os termos em x² se cancelarem.',
          'Não, o grau sempre dobra para 4.',
          'Sim, mas apenas se os termos independentes forem zero.'
        ],
        correta: 1,
        res: 'Se os coeficientes de x² forem iguais (como 5x² − 5x²), o termo líder desaparece e o grau cai.'
      },
      {
        id: 'm27-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 90,
        q: 'Um triângulo tem perímetro <strong>10x + 4</strong>. Dois de seus lados medem <strong>3x − 2</strong> e <strong>3x + 1</strong>. Qual é a expressão do <strong>terceiro lado</strong>?',
        alts: ['4x + 3', '16x + 3', '4x − 5', '4x + 5'],
        correta: 3,
        res: 'Soma dos dois lados: (3x−2) + (3x+1) = 6x − 1. Terceiro lado: (10x+4) − (6x−1) = 10x + 4 − 6x + 1 = 4x + 5.'
      },
      {
        id: 'm27-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 27–28', tempo: 90,
        q: 'Efetue <strong>(3x³ − 2x + 5) − (x³ + 4x² − 2x + 2)</strong> e assinale o resultado reduzido:',
        alts: ['2x³ + 4x² − 4x + 3', '2x³ − 4x² − 4x + 7', '2x³ + 4x² + 3', '2x³ − 4x² + 3'],
        correta: 3,
        res: 'Completando 0x² no 1º polinômio: (3−1)x³ + (0−4)x² + (−2+2)x + (5−2) = 2x³ − 4x² + 3.'
      }
    ]
  };

  // =========================================================================
  // 17. 8ef-l02-mod-29-30 — Multiplicação de monômio por polinômio (ant: 27–28)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-29-30'] = {
    titulo: 'Multiplicação de monômio por polinômio',
    referencia: 'Livro 2 • Grupo 2 • Módulos 29 e 30',
    moduloAnterior: 'Módulos 27 e 28',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 27 e 28',
      titulo: 'O Essencial: Subtração de Polinômios',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 27 e 28: Subtração de polinômios',
        'Subtração de Polinômios',
        'Módulos 27 e 28',
        ['POLINÔMIO OPOSTO', 'Troca o sinal de TODOS', 'os termos de Q(x)'],
        ['REGRA PRINCIPAL', 'P(x) − Q(x) =', 'P(x) + [−Q(x)]'],
        ['CUIDADO CLÁSSICO', 'Nunca esqueça os sinais', 'dos últimos termos: −(−3x) = +3x'],
        ['REDUÇÃO FINAL', 'Agrupe termos semelhantes', 'mantendo os expoentes']
      ),
      pontos: [
        'Subtrair um polinômio equivale a <strong>somar com o seu oposto</strong>: <strong>P(x) − Q(x) = P(x) + [−Q(x)]</strong>.',
        'Reescreva <strong>todos os termos</strong> sem parênteses invertendo cada sinal antes de agrupar.',
        'Atenção especial ao sinal duplo: <strong>−(−a) = +a</strong>; nunca esqueça os últimos termos.'
      ]
    },
    abertura: [
      {
        id: 'm29-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 30,
        q: 'Qual é o oposto do polinômio <strong>−5x² + 3x − 1</strong>?',
        alts: ['5x² + 3x − 1', '5x² − 3x + 1', '−5x² − 3x + 1', '5x² − 3x − 1'],
        correta: 1,
        res: 'Invertemos o sinal de cada um dos três termos: +5x² − 3x + 1.'
      },
      {
        id: 'm29-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 30,
        q: 'Ao remover os parênteses em <strong>A − (B − C)</strong>, a expressão equivalente é:',
        alts: ['A − B − C', 'A + B − C', 'A − B + C', '−A − B + C'],
        correta: 2,
        res: 'O sinal negativo inverte B (fica −B) e inverte −C (fica +C): A − B + C.'
      },
      {
        id: 'm29-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 30,
        q: 'O resultado de <strong>(6x + 4) − (2x + 7)</strong> é:',
        alts: ['4x − 3', '4x + 11', '8x − 3', '4x + 3'],
        correta: 0,
        res: '6x + 4 − 2x − 7 = 4x − 3.'
      },
      {
        id: 'm29-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 30,
        q: 'Qual afirmação sobre <strong>P(x) − P(x)</strong> é sempre verdadeira?',
        alts: ['Resulta em 2P(x).', 'Resulta em 1.', 'Resulta em 0.', 'Depende do grau de P(x).'],
        correta: 2,
        res: 'Todo polinômio subtraído de si mesmo se anula: P(x) − P(x) = 0.'
      },
      {
        id: 'm29-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 30,
        q: 'Por que é vantajoso completar termos ausentes com <strong>0</strong> (ex.: <strong>0x²</strong>) na subtração?',
        alts: [
          'Porque mantém as colunas alinhadas e evita somar graus diferentes.',
          'Porque muda o valor numérico do polinômio.',
          'Porque dobra o coeficiente líder.',
          'Porque elimina todos os sinais negativos.'
        ],
        correta: 0,
        res: 'O termo 0x² não altera o valor do polinômio e deixa claro qual grau está sendo subtraído.'
      },
      {
        id: 'm29-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 60,
        q: 'Calcule <strong>(3x² − 4x + 2) − (x² − 4x + 5)</strong>:',
        alts: ['2x² − 8x − 3', '2x² + 3', '4x² − 3', '2x² − 3'],
        correta: 3,
        res: '3x² − 4x + 2 − x² + 4x − 5 = 2x² + 0x − 3 = 2x² − 3.'
      },
      {
        id: 'm29-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 60,
        q: 'Se <strong>P(x) − Q(x) = 2x − 7</strong>, quanto vale <strong>Q(x) − P(x)</strong>?',
        alts: ['2x − 7', '−2x − 7', '2x + 7', '−2x + 7'],
        correta: 3,
        res: 'Inverter a ordem da subtração produz o oposto: −(2x − 7) = −2x + 7.'
      },
      {
        id: 'm29-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 27–28', tempo: 60,
        q: 'Se <strong>A = 5a² − 3</strong> e <strong>B = 2a² + 4a − 1</strong>, qual é <strong>A − B</strong>?',
        alts: ['3a² + 4a − 4', '3a² − 4a − 2', '3a² − 4a − 4', '7a² − 4a − 2'],
        correta: 1,
        res: '(5a² + 0a − 3) − (2a² + 4a − 1) = 3a² − 4a − 2.'
      }
    ],
    fechamento: [
      {
        id: 'm29-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 30,
        q: 'Na multiplicação de dois monômios com a mesma base, como <strong>x<sup>m</sup> · x<sup>n</sup></strong>, o que fazemos com os expoentes?',
        alts: [
          'Mantemos iguais.',
          'Multiplicamos m · n.',
          'Somamos m + n.',
          'Subtraímos m − n.'
        ],
        correta: 2,
        res: 'Propriedade de potências de mesma base: conserva-se a base e somam-se os expoentes (xᵐ · xⁿ = xᵐ⁺ⁿ).'
      },
      {
        id: 'm29-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 30,
        q: 'Qual propriedade algébrica permite expandir <strong>k · (a + b) = k·a + k·b</strong>?',
        alts: ['Comutativa', 'Distributiva', 'Elemento neutro', 'Associativa'],
        correta: 1,
        res: 'A propriedade distributiva multiplica o fator externo por cada termo dentro dos parênteses.'
      },
      {
        id: 'm29-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 30,
        q: 'Qual é a expressão expandida de <strong>3x · (2x + 5)</strong>?',
        svg: mkRetAdj('Retângulos adjacentes representando 3x vezes 2x mais 5', '3x', '2x', '+5', '6x²', '+15x', 'Modelo de área (distributiva)'),
        alts: ['5x² + 8x', '6x + 15x', '6x² + 15', '6x² + 15x'],
        correta: 3,
        res: '3x · 2x = 6x² e 3x · 5 = 15x ⇒ 6x² + 15x.'
      },
      {
        id: 'm29-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 30,
        q: 'O que acontece com o sinal do resultado ao multiplicar <strong>−2a</strong> por <strong>(a − 4)</strong>?',
        alts: [
          'Os dois termos ficam negativos.',
          'Fica −2a² + 8a (menos com menos dá mais!).',
          'Fica +2a² + 8a.',
          'Os dois termos ficam positivos.'
        ],
        correta: 1,
        res: '(−2a)·a = −2a² e (−2a)·(−4) = +8a.'
      },
      {
        id: 'm29-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 30,
        q: 'Geometricamente, multiplicar <strong>2x · (3x + 4y)</strong> representa:',
        alts: [
          'O perímetro de um quadrado de lado 3x.',
          'A soma das áreas de dois retângulos de altura 2x e bases 3x e 4y.',
          'A diferença entre dois triângulos.',
          'A diagonal de um retângulo.'
        ],
        correta: 1,
        res: 'Dois retângulos lado a lado com mesma altura 2x têm área total 6x² + 8xy.'
      },
      {
        id: 'm29-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 30,
        q: 'A área de um retângulo de altura <strong>5x</strong> e base <strong>2x + 7</strong> é:',
        alts: ['10x² + 35x', '7x² + 12x', '10x² + 7', '10x + 35'],
        correta: 0,
        res: '5x · (2x + 7) = 10x² + 35x.'
      },
      {
        id: 'm29-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 60,
        q: 'Expandindo <strong>4x² · (2x³ − x + 3)</strong>, encontramos:',
        alts: ['8x⁶ − 4x² + 12x²', '6x⁵ − 4x³ + 7x²', '8x⁵ − 4x³ + 12x²', '8x⁵ − x + 12x²'],
        correta: 2,
        res: 'Somando expoentes: 4x²·2x³ = 8x⁵, 4x²·(−x) = −4x³ e 4x²·3 = +12x².'
      },
      {
        id: 'm29-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 60,
        q: 'Um polinômio tem <strong>4 termos</strong>. Ao multiplicá-lo por um monômio não nulo, quantos termos terá o resultado (antes de reduzir)?',
        alts: ['1 termo', '3 termos', '5 termos', '4 termos'],
        correta: 3,
        res: 'Cada termo do polinômio gera exatamente um termo no produto pela distributiva.'
      },
      {
        id: 'm29-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 60,
        q: 'Desenvolva <strong>−3m² · (2m² − m + 5)</strong>:',
        alts: ['−6m⁴ + 3m³ − 15m²', '−6m⁴ − 3m³ − 15m²', '−6m⁴ + 3m³ + 15m²', '6m⁴ + 3m³ − 15m²'],
        correta: 0,
        res: 'Aplicando regra de sinais e soma de expoentes: −6m⁴ + 3m³ − 15m².'
      },
      {
        id: 'm29-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 60,
        q: 'Multiplicar um monômio de <strong>grau 2</strong> por um polinômio de <strong>grau 3</strong> produz um polinômio de qual grau?',
        alts: ['Grau 2', 'Grau 3', 'Grau 5', 'Grau 6'],
        correta: 2,
        res: 'Na multiplicação, os expoentes se somam: 2 + 3 = 5 (grau 5).'
      },
      {
        id: 'm29-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 90,
        q: 'Simplifique a expressão <strong>3x(x − 2) − x(3x − 5)</strong>:',
        alts: ['−x', '6x² − x', '−11x', 'x'],
        correta: 0,
        res: '3x² − 6x − 3x² + 5x = (3 − 3)x² + (−6 + 5)x = −x.'
      },
      {
        id: 'm29-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 29–30', tempo: 90,
        q: 'Simplificando <strong>2x(x + 3) + 3x(2x − 1)</strong>, obtemos:',
        alts: ['8x² + 9x', '8x² − 3x', '5x² + 3x', '8x² + 3x'],
        correta: 3,
        res: '(2x² + 6x) + (6x² − 3x) = 8x² + 3x.'
      }
    ]
  };

  // =========================================================================
  // 18. 8ef-l02-mod-31-32 — Multiplicação de polinômio por polinômio (ant: 29–30)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-31-32'] = {
    titulo: 'Multiplicação de polinômio por polinômio',
    referencia: 'Livro 2 • Grupo 2 • Módulos 31 e 32',
    moduloAnterior: 'Módulos 29 e 30',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 29 e 30',
      titulo: 'O Essencial: Monômio × Polinômio',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 29 e 30: Multiplicação de monômio por polinômio',
        'Monômio × Polinômio',
        'Módulos 29 e 30',
        ['DISTRIBUTIVA', 'Multiplica o monômio', 'por CADA termo'],
        ['POTÊNCIAS', 'Multiplica coeficientes', 'e soma expoentes: xᵐ·xⁿ = xᵐ⁺ⁿ'],
        ['SINAIS', '−2a(a − 4) =', '−2a² + 8a'],
        ['INTERPRETAÇÃO', 'Soma das áreas de', 'retângulos adjacentes']
      ),
      pontos: [
        'Na <strong>distributiva</strong>, multiplicamos o monômio externo por <strong>todos os termos</strong> do polinômio.',
        'Multiplicam-se os <strong>coeficientes</strong> (com regra de sinais) e <strong>somam-se os expoentes</strong> de mesma base.',
        'Geometricamente, <strong>k(a + b)</strong> corresponde à soma das áreas de dois retângulos de altura <strong>k</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm31-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 30,
        q: 'No produto <strong>2x³ · 5x⁴</strong>, o coeficiente e o expoente finais são:',
        alts: ['7 e 7', '10 e 12', '10 e 7', '7 e 12'],
        correta: 2,
        res: 'Coeficientes multiplicam (2 · 5 = 10) e expoentes somam (3 + 4 = 7): 10x⁷.'
      },
      {
        id: 'm31-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 30,
        q: 'Para calcular <strong>−x · (x − 6)</strong>, qual sinal terá o segundo termo?',
        alts: ['Positivo (+6x)', 'Negativo (−6x)', 'Zero', 'Depende de x'],
        correta: 0,
        res: 'Produto de dois negativos é positivo: (−x)·(−6) = +6x.'
      },
      {
        id: 'm31-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 30,
        q: 'Expandindo <strong>4a · (a + 3b)</strong>, temos:',
        alts: ['4a² + 12ab', '4a + 7ab', '4a² + 3b', '7a² + 12ab'],
        correta: 0,
        res: '4a·a = 4a² e 4a·3b = 12ab.'
      },
      {
        id: 'm31-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 30,
        q: 'Qual é o valor de <strong>x · x</strong> na linguagem algébrica?',
        alts: ['2x', 'x', 'x²', '2x²'],
        correta: 2,
        res: 'x¹ · x¹ = x¹⁺¹ = x² (não confunda com x + x = 2x!).'
      },
      {
        id: 'm31-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 30,
        q: 'A soma das áreas de dois retângulos de altura <strong>k</strong> e bases <strong>a</strong> e <strong>b</strong> é:',
        alts: ['k + a + b', 'ka + b', 'k²ab', 'k(a + b) = ka + kb'],
        correta: 3,
        res: 'A altura k multiplica cada base: ka + kb.'
      },
      {
        id: 'm31-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 60,
        q: 'Reduza <strong>5x(x − 1) + 2x(3 − x)</strong>:',
        alts: ['7x² + x', '3x² + x', '3x² − 11x', '3x² + 11x'],
        correta: 1,
        res: '5x² − 5x + 6x − 2x² = 3x² + x.'
      },
      {
        id: 'm31-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 60,
        q: 'Qual expressão equivale ao triplo de <strong>x² − 2x</strong>?',
        alts: ['3x² − 2x', 'x⁶ − 2x³', '3x² + 6x', '3x² − 6x'],
        correta: 3,
        res: '3 · (x² − 2x) = 3x² − 6x.'
      },
      {
        id: 'm31-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 29–30', tempo: 60,
        q: 'Expandindo <strong>−2y² · (3y − 4)</strong>, obtemos:',
        alts: ['−6y³ − 8y²', '−6y³ + 8y²', '6y³ + 8y²', '−6y² + 8y'],
        correta: 1,
        res: '(−2y²)·(3y) = −6y³ e (−2y²)·(−4) = +8y².'
      }
    ],
    fechamento: [
      {
        id: 'm31-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Na multiplicação de dois binômios <strong>(a + b)(c + d)</strong>, quantos produtos parciais surgem antes de reduzir?',
        alts: ['2 produtos', '3 produtos', '4 produtos', '6 produtos'],
        correta: 2,
        res: 'Cada um dos 2 termos do primeiro multiplica cada um dos 2 do segundo: 2 × 2 = 4 produtos.'
      },
      {
        id: 'm31-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Ao multiplicar um polinômio de <strong>grau 2</strong> por um polinômio de <strong>grau 3</strong>, qual é o grau do produto?',
        alts: ['Grau 5', 'Grau 6', 'Grau 3', 'Grau 2'],
        correta: 0,
        res: 'O grau do produto é sempre a soma dos graus dos fatores: 2 + 3 = 5.'
      },
      {
        id: 'm31-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Observe a grade de áreas para <strong>(2x + 1)(x + 3)</strong>. Qual é o polinômio reduzido final?',
        svg: mkGrade2x2('Grade 2x2 multiplicando 2x+1 por x+3', '2x', '+1', 'x', '+3', ['2x²', '+6x', '+x', '+3']),
        alts: ['2x² + 6x + 3', '2x² + 7x + 3', '3x² + 7x + 3', '2x² + 5x + 3'],
        correta: 1,
        res: 'Somando a diagonal semelhante (+6x + x = +7x), obtemos 2x² + 7x + 3.'
      },
      {
        id: 'm31-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'No caso especial <strong>(x + 5)(x − 5)</strong>, por que o resultado tem apenas <strong>2 termos</strong> (<strong>x² − 25</strong>)?',
        alts: [
          'Porque x · x vale x.',
          'Porque não aplicamos a distributiva.',
          'Porque os termos +5x e −5x se cancelam na redução.',
          'Porque 5 − 5 é igual a 25.'
        ],
        correta: 2,
        res: 'x² − 5x + 5x − 25 = x² − 25, pois −5x + 5x = 0.'
      },
      {
        id: 'm31-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Qual é a principal vantagem de usar a <strong>grade 2×2</strong> na multiplicação de binômios?',
        alts: [
          'Garantir que nenhum produto parcial seja esquecido e destacar termos semelhantes.',
          'Eliminar a necessidade de multiplicar coeficientes.',
          'Diminuir o grau dos termos.',
          'Impedir o uso de sinais negativos.'
        ],
        correta: 0,
        res: 'A organização visual deixa claros os 4 produtos e destaca na diagonal os termos semelhantes.'
      },
      {
        id: 'm31-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 30,
        q: 'Desenvolvendo <strong>(x + 4)(x + 2)</strong>, obtemos:',
        alts: ['x² + 8', 'x² + 6x + 6', 'x² + 6x + 8', '2x² + 6x + 8'],
        correta: 2,
        res: 'x² + 2x + 4x + 8 = x² + 6x + 8.'
      },
      {
        id: 'm31-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Um terreno retangular tem lados <strong>3x + 2</strong> e <strong>2x − 1</strong>. Sua área reduzida é:',
        alts: ['6x² + x − 2', '6x² − x − 2', '6x² + 7x − 2', '5x² + x − 2'],
        correta: 0,
        res: '3x(2x − 1) + 2(2x − 1) = 6x² − 3x + 4x − 2 = 6x² + x − 2.'
      },
      {
        id: 'm31-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Qual é o produto de <strong>(2x − 3)(x − 4)</strong>?',
        alts: ['2x² − 5x + 12', '2x² − 11x + 12', '2x² − 11x − 12', '2x² + 11x + 12'],
        correta: 1,
        res: '2x² − 8x − 3x + 12 = 2x² − 11x + 12.'
      },
      {
        id: 'm31-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Um aluno escreveu <strong>(x + 3)² = x² + 9</strong>. Por que essa igualdade está <strong>incorreta</strong>?',
        alts: [
          'Porque 3² é igual a 6.',
          'Porque (x + 3)² = (x + 3)(x + 3) = x² + 6x + 9 (faltou o termo +6x!).',
          'Porque o sinal final deveria ser negativo.',
          'Na verdade, a igualdade está correta.'
        ],
        correta: 1,
        res: 'Na distributiva completa surgem +3x e +3x, somando +6x além de x² e 9.'
      },
      {
        id: 'm31-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 60,
        q: 'Ao multiplicar um <strong>binômio</strong> (2 termos) por um <strong>trinômio</strong> (3 termos), quantos produtos parciais existem antes de reduzir?',
        alts: ['3 produtos', '5 produtos', '9 produtos', '6 produtos'],
        correta: 3,
        res: 'Pela distributiva completa: 2 × 3 = 6 produtos parciais.'
      },
      {
        id: 'm31-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 90,
        q: 'Desenvolva <strong>(2x + 1)²</strong> e assinale o trinômio resultante:',
        alts: ['4x² + 1', '4x² + 2x + 1', '2x² + 4x + 1', '4x² + 4x + 1'],
        correta: 3,
        res: '(2x + 1)(2x + 1) = 4x² + 2x + 2x + 1 = 4x² + 4x + 1.'
      },
      {
        id: 'm31-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 31–32', tempo: 90,
        q: 'Efetuando <strong>(x − 3)(x² + 3x + 9)</strong>, qual polinômio simplificado é obtido?',
        alts: ['x³ + 6x² − 27', 'x³ + 27', 'x³ − 6x² − 27', 'x³ − 27'],
        correta: 3,
        res: 'x³ + 3x² + 9x − 3x² − 9x − 27 = x³ − 27 (os termos em x² e em x se anulam!).'
      }
    ]
  };

  // =========================================================================
  // 19. 8ef-l02-mod-33-34 — Divisão de polinômio por monômio (ant: 31–32)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-33-34'] = {
    titulo: 'Divisão de polinômio por monômio',
    referencia: 'Livro 2 • Grupo 2 • Módulos 33 e 34',
    moduloAnterior: 'Módulos 31 e 32',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 31 e 32',
      titulo: 'O Essencial: Polinômio × Polinômio',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 31 e 32: Multiplicação de polinômio por polinômio',
        'Polinômio × Polinômio',
        'Módulos 31 e 32',
        ['TODOS CONTRA TODOS', '(a+b)(c+d) =', 'ac + ad + bc + bd'],
        ['GRADE 2×2', 'Evita esquecer termos e', 'destaca a diagonal semelhante'],
        ['GRAU DO PRODUTO', 'Soma dos graus dos', 'polinômios multiplicados'],
        ['CASO ESPECIAL', '(x + 5)(x − 5) = x² − 25', '(termos em x se cancelam)']
      ),
      pontos: [
        'Multiplicamos <strong>cada termo</strong> do primeiro polinômio por <strong>cada termo</strong> do segundo e reduzimos.',
        'A <strong>grade 2×2</strong> garante que nenhum produto parcial fique de fora e agrupa a diagonal semelhante.',
        'O <strong>grau do produto</strong> é sempre a soma dos graus dos fatores multiplicados.'
      ]
    },
    abertura: [
      {
        id: 'm33-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Qual é o grau do produto entre dois polinômios de <strong>grau 1</strong>?',
        alts: ['Grau 1', 'Grau 2', 'Grau 3', 'Grau 0'],
        correta: 1,
        res: 'Grau 1 + Grau 1 = Grau 2.'
      },
      {
        id: 'm33-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Qual é o resultado de <strong>(x + 2)(x + 5)</strong>?',
        alts: ['x² + 7x + 10', 'x² + 10', 'x² + 3x + 10', '2x² + 7x + 7'],
        correta: 0,
        res: 'x² + 5x + 2x + 10 = x² + 7x + 10.'
      },
      {
        id: 'm33-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'No produto <strong>(x + 7)(x − 7)</strong>, o resultado reduzido é:',
        alts: ['x² + 49', 'x² − 14x − 49', 'x² − 49', '2x − 49'],
        correta: 2,
        res: 'Os termos −7x e +7x se cancelam, sobrando x² − 49.'
      },
      {
        id: 'm33-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Ao multiplicar um binômio por um binômio, por que frequentemente restam <strong>3 termos</strong> após reduzir?',
        alts: [
          'Porque dois produtos parciais costumam ser semelhantes.',
          'Porque um dos termos sempre vale zero.',
          'Porque a distributiva só tem 3 setas.',
          'Porque o termo independente é eliminado.'
        ],
        correta: 0,
        res: 'Dos 4 produtos parciais, os dois do meio (diagonal da grade) costumam ser termos semelhantes em x.'
      },
      {
        id: 'm33-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 30,
        q: 'Na expressão <strong>(a + b)(c + d)</strong>, o termo <strong>b</strong> deve multiplicar:',
        alts: ['Apenas a.', 'Apenas d.', 'Apenas c.', 'Tanto c quanto d.'],
        correta: 3,
        res: 'Cada termo do 1º parêntese multiplica todos os termos do 2º parêntese.'
      },
      {
        id: 'm33-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 60,
        q: 'Calcule <strong>(3x − 1)(x + 4)</strong>:',
        alts: ['3x² + 13x − 4', '3x² + 11x − 4', '3x² − 11x − 4', '3x² + 11x + 4'],
        correta: 1,
        res: '3x² + 12x − x − 4 = 3x² + 11x − 4.'
      },
      {
        id: 'm33-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 60,
        q: 'Qual é o <strong>termo independente</strong> (sem x) no produto <strong>(4x − 3)(2x + 5)</strong>?',
        alts: ['+2', '−8', '+15', '−15'],
        correta: 3,
        res: 'Basta multiplicar os termos independentes: (−3) · (+5) = −15.'
      },
      {
        id: 'm33-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 31–32', tempo: 60,
        q: 'Desenvolva <strong>(x − 2)²</strong>:',
        alts: ['x² − 4', 'x² + 4x + 4', 'x² − 4x + 4', 'x² − 2x + 4'],
        correta: 2,
        res: '(x − 2)(x − 2) = x² − 2x − 2x + 4 = x² − 4x + 4.'
      }
    ],
    fechamento: [
      {
        id: 'm33-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Na divisão de monômios com mesma base <strong>x<sup>m</sup> ÷ x<sup>n</sup></strong> (x ≠ 0), o que fazemos com os expoentes?',
        alts: ['Somamos m + n.', 'Subtraímos m − n.', 'Multiplicamos m · n.', 'Dividimos m ÷ n.'],
        correta: 1,
        res: 'Na divisão de potências de mesma base, conserva-se a base e subtraem-se os expoentes.'
      },
      {
        id: 'm33-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Quanto vale <strong>3x ÷ 3x</strong> (para x ≠ 0)?',
        alts: ['0', 'x', '1', '3'],
        correta: 2,
        res: 'Qualquer número ou expressão não nula dividida por ela mesma resulta em 1 (pois x⁰ = 1).'
      },
      {
        id: 'm33-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'O resultado de <strong>(12x⁵) ÷ (3x²)</strong> é:',
        alts: ['4x³', '4x⁷', '9x³', '4x²'],
        correta: 0,
        res: '12 ÷ 3 = 4 e x⁵⁻² = x³ ⇒ 4x³.'
      },
      {
        id: 'm33-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Por que o monômio divisor deve ser <strong>diferente de zero</strong>?',
        alts: [
          'Porque o resultado ficaria sempre negativo.',
          'Porque não existe divisão por zero na Matemática.',
          'Porque o expoente dobraria.',
          'Porque só podemos dividir por números pares.'
        ],
        correta: 1,
        res: 'A divisão por zero é matematicamente indefinida, por isso exigimos divisor ≠ 0.'
      },
      {
        id: 'm33-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Como dividimos um polinômio por um monômio não nulo?',
        alts: [
          'Dividimos apenas o termo de maior grau.',
          'Somamos o monômio a cada termo.',
          'Dividimos cada termo do polinômio pelo monômio divisor (termo a termo).',
          'Invertemos todos os sinais do polinômio.'
        ],
        correta: 2,
        res: 'Fatiando o polinômio em frações individuais, dividimos cada termo pelo monômio divisor.'
      },
      {
        id: 'm33-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 30,
        q: 'Efetue <strong>(9x³ − 6x² + 3x) ÷ (3x)</strong>:',
        alts: ['3x² − 2x', '3x² − 2x + 1', '3x³ − 2x² + x', '3x² + 2x + 1'],
        correta: 1,
        res: '9x³/3x = 3x², −6x²/3x = −2x e +3x/3x = +1 (nunca 0!).'
      },
      {
        id: 'm33-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'Um retângulo tem área <strong>10x² + 15xy</strong> e altura <strong>5x</strong> (x > 0). Qual é a sua base?',
        svg: mkRetAdj('Retângulo de altura 5x e área total 10x² + 15xy', '5x', '?', '?', '10x²', '+15xy', 'Área ÷ Altura = Base'),
        alts: ['2x + 3y', '5x + 10y', '2x² + 3xy', '2 + 3y'],
        correta: 0,
        res: '(10x² ÷ 5x) + (15xy ÷ 5x) = 2x + 3y.'
      },
      {
        id: 'm33-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'Dividindo <strong>−16a⁴b³</strong> por <strong>4a²b</strong> (a, b ≠ 0), obtemos:',
        alts: ['−4a²b³', '4a²b²', '−4a⁶b⁴', '−4a²b²'],
        correta: 3,
        res: '−16 ÷ 4 = −4; a⁴⁻² = a²; b³⁻¹ = b² ⇒ −4a²b².'
      },
      {
        id: 'm33-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'Como podemos fazer a <strong>prova real</strong> de uma divisão de polinômio por monômio?',
        alts: [
          'Somando o quociente com o divisor.',
          'Subtraindo o divisor do dividendo.',
          'Multiplicando o quociente pelo divisor para recuperar o dividendo.',
          'Dividindo o quociente por 2.'
        ],
        correta: 2,
        res: 'Se Q = D ÷ d, então d · Q deve ser exatamente igual ao polinômio dividendo D.'
      },
      {
        id: 'm33-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 60,
        q: 'No exemplo <strong>(6m² − 9m) ÷ (3m) = 2m − 3</strong>, qual propriedade liga a multiplicação à divisão?',
        alts: [
          'Distributiva: 3m · (2m − 3) = 6m² − 9m.',
          'Comutativa da divisão.',
          'Regra do oposto aditivo.',
          'Desigualdade triangular.'
        ],
        correta: 0,
        res: 'A divisão termo a termo é exatamente a operação inversa da distributiva.'
      },
      {
        id: 'm33-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 90,
        q: 'Efetue <strong>(15x³y² − 20x²y³) ÷ (−5xy)</strong> (com x, y ≠ 0):',
        alts: ['−3x²y − 4xy²', '3x²y − 4xy²', '−3xy² + 4x²y', '−3x²y + 4xy²'],
        correta: 3,
        res: '15x³y² ÷ (−5xy) = −3x²y e (−20x²y³) ÷ (−5xy) = +4xy².'
      },
      {
        id: 'm33-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 33–34', tempo: 90,
        q: 'Determine o quociente de <strong>(8a⁴ − 12a³ + 4a²) ÷ (4a²)</strong> (a ≠ 0):',
        alts: ['2a² − 3a', '2a² − 3a + 4', '2a⁶ − 3a⁵ + a⁴', '2a² − 3a + 1'],
        correta: 3,
        res: '8a⁴/4a² = 2a², −12a³/4a² = −3a e +4a²/4a² = +1.'
      }
    ]
  };

  // =========================================================================
  // 20. 8ef-l02-mod-35-36 — Divisão de polinômio por polinômio (ant: 33–34)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l02-mod-35-36'] = {
    titulo: 'Divisão de polinômio por polinômio',
    referencia: 'Livro 2 • Grupo 2 • Módulos 35 e 36',
    moduloAnterior: 'Módulos 33 e 34',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 33 e 34',
      titulo: 'O Essencial: Polinômio ÷ Monômio',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 33 e 34: Divisão de polinômio por monômio',
        'Polinômio ÷ Monômio',
        'Módulos 33 e 34',
        ['EXPOENTES', 'Divide coeficientes e', 'subtrai expoentes: xᵐ ÷ xⁿ'],
        ['TERMO A TERMO', 'Fatia o dividendo em', 'divisões individuais'],
        ['ARMADILHA CLÁSSICA', '3x ÷ 3x = +1', '(nunca resulta em 0!)'],
        ['PROVA REAL', 'Divisor × Quociente', '= Dividendo original']
      ),
      pontos: [
        'Para dividir monômios (divisor ≠ 0), dividimos os <strong>coeficientes</strong> e <strong>subtraímos os expoentes</strong>.',
        'Dividimos o polinômio <strong>termo a termo</strong> pelo monômio, mantendo atenção redobrada aos sinais.',
        'Cuidado clássico: <strong>xⁿ ÷ xⁿ = x⁰ = 1</strong> — o termo nunca some virando zero!'
      ]
    },
    abertura: [
      {
        id: 'm35-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Qual é o valor de <strong>(8x⁴) ÷ (2x²)</strong> (x ≠ 0)?',
        alts: ['4x²', '4x⁶', '6x²', '4x'],
        correta: 0,
        res: '8 ÷ 2 = 4 e x⁴⁻² = x² ⇒ 4x².'
      },
      {
        id: 'm35-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Ao dividir <strong>(5x² + 5x) ÷ (5x)</strong>, qual erro deve ser evitado?',
        alts: [
          'Esquecer o expoente 1 em x.',
          'Escrever x + 0 em vez de x + 1.',
          'Dividir 5 por 5.',
          'Manter o sinal de adição.'
        ],
        correta: 1,
        res: '5x ÷ 5x = +1, portanto o quociente é x + 1.'
      },
      {
        id: 'm35-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Na divisão de <strong>x⁷</strong> por <strong>x⁷</strong> (x ≠ 0), o expoente resultante é:',
        alts: ['14', '1', '0 (e x⁰ = 1)', '−1'],
        correta: 2,
        res: '7 − 7 = 0, e toda base não nula elevada a 0 vale 1.'
      },
      {
        id: 'm35-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Calcule <strong>(14a³ − 21a²) ÷ (7a²)</strong> (a ≠ 0):',
        alts: ['2a − 3', '2a² − 3a', '2a + 3', '7a − 14'],
        correta: 0,
        res: '14a³ ÷ 7a² = 2a e −21a² ÷ 7a² = −3 ⇒ 2a − 3.'
      },
      {
        id: 'm35-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 30,
        q: 'Se dividimos uma expressão algébrica por um monômio <strong>negativo</strong>, o que ocorre com o sinal de cada termo do dividendo?',
        alts: [
          'Mantém-se igual.',
          'Inverte-se em todos os termos.',
          'Vira sempre positivo.',
          'Fica indeterminado.'
        ],
        correta: 1,
        res: 'Pela regra de sinais na divisão (+/− = − e −/− = +), todos os sinais se invertem.'
      },
      {
        id: 'm35-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 60,
        q: 'Dividindo <strong>(6x³ − 12x² + 18x)</strong> por <strong>(−6x)</strong> (x ≠ 0), obtemos:',
        alts: ['−x² − 2x − 3', 'x² + 2x − 3', '−x² + 2x − 3', '−x² + 2x + 3'],
        correta: 2,
        res: '6/(−6) = −1, −12/(−6) = +2 e 18/(−6) = −3 ⇒ −x² + 2x − 3.'
      },
      {
        id: 'm35-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 60,
        q: 'Qual é a relação entre os graus do <strong>dividendo (grau 5)</strong> e do <strong>divisor (grau 2)</strong> no quociente?',
        alts: ['Quociente tem grau 7.', 'Quociente tem grau 2.', 'Quociente tem grau 10.', 'Quociente tem grau 3.'],
        correta: 3,
        res: 'Na divisão, o grau do quociente é a diferença: 5 − 2 = 3.'
      },
      {
        id: 'm35-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 33–34', tempo: 60,
        q: 'Uma área retangular mede <strong>12x³ + 18x²</strong> e um lado mede <strong>6x²</strong> (x > 0). O outro lado mede:',
        alts: ['2x − 3', '2x² + 3x', '6x + 12', '2x + 3'],
        correta: 3,
        res: '(12x³ ÷ 6x²) + (18x² ÷ 6x²) = 2x + 3.'
      }
    ],
    fechamento: [
      {
        id: 'm35-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 30,
        q: 'Qual é a <strong>relação fundamental</strong> da divisão polinomial entre dividendo D, divisor d, quociente Q e resto R?',
        alts: [
          'D(x) = d(x) + Q(x) · R(x)',
          'D(x) = d(x) · Q(x) + R(x)',
          'Q(x) = D(x) · d(x) + R(x)',
          'R(x) = d(x) · Q(x) − D(x)'
        ],
        correta: 1,
        res: 'Assim como nos inteiros: Dividendo = Divisor × Quociente + Resto.'
      },
      {
        id: 'm35-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 30,
        q: 'Quando o algoritmo da chave na divisão de polinômios <strong>deve parar</strong>?',
        alts: [
          'Quando o resto tiver o mesmo grau do divisor.',
          'Após exatamente 1 passo.',
          'Quando R(x) = 0 ou grau(R) < grau(d).',
          'Quando o quociente ficar negativo.'
        ],
        correta: 2,
        res: 'A divisão encerra quando é exata (R = 0) ou quando o resto tem grau estritamente menor que o divisor.'
      },
      {
        id: 'm35-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 30,
        q: 'Antes de iniciar a chave, como devemos preparar dividendo e divisor?',
        alts: [
          'Ordenar em grau decrescente e completar termos faltantes com 0.',
          'Somar todos os coeficientes.',
          'Ordenar em grau crescente e ignorar termos faltantes.',
          'Trocar todos os sinais do dividendo.'
        ],
        correta: 0,
        res: 'Ordenar em ordem decrescente e preencher graus ausentes com 0 evita desalinhamento na subtração.'
      },
      {
        id: 'm35-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 30,
        q: 'Na divisão exata <strong>(x² + 5x + 6) ÷ (x + 2)</strong>, qual é o quociente?',
        svg: mkChave('Chave da divisão de x² + 5x + 6 por x + 2', 'x² + 5x + 6', 'x + 2', '?', '0', 'Algoritmo da chave (divisão exata)'),
        alts: ['x + 2', 'x + 4', 'x + 3', '2x + 3'],
        correta: 2,
        res: 'Conferindo pela relação fundamental: (x + 2)(x + 3) = x² + 5x + 6 ⇒ Q(x) = x + 3.'
      },
      {
        id: 'm35-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 30,
        q: 'Qual é o <strong>1º passo</strong> do algoritmo da chave em <strong>(2x² + 7x + 5) ÷ (x + 1)</strong>?',
        alts: [
          'Dividir os termos líderes: 2x² ÷ x = 2x.',
          'Dividir 5 ÷ 1 = 5.',
          'Somar 2x² com x.',
          'Multiplicar os dois polinômios.'
        ],
        correta: 0,
        res: 'Sempre começamos dividindo o termo de maior grau do dividendo pelo de maior grau do divisor.'
      },
      {
        id: 'm35-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 30,
        q: 'O que significa dizer que uma divisão de polinômios é <strong>exata</strong>?',
        alts: [
          'Que o quociente é igual a 1.',
          'Que o resto R(x) é igual a 0.',
          'Que o dividendo e o divisor têm o mesmo grau.',
          'Que todos os coeficientes são positivos.'
        ],
        correta: 1,
        res: 'Divisão exata ocorre quando R(x) = 0, logo D(x) = d(x) · Q(x).'
      },
      {
        id: 'm35-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 60,
        q: 'Na divisão de <strong>x² + 3x + 7</strong> por <strong>x + 1</strong>, quais são o quociente e o resto?',
        svg: mkChave('Chave de x² + 3x + 7 por x + 1 com quociente x + 2 e resto 5', 'x² + 3x + 7', 'x + 1', 'x + 2', '?', 'Conferência: (x+1)(x+2) + R = D'),
        alts: ['Q = x + 2 e R = 5', 'Q = x + 2 e R = 9', 'Q = x + 3 e R = 4', 'Q = x + 4 e R = 3'],
        correta: 0,
        res: '(x + 1)(x + 2) = x² + 3x + 2; falta +5 para chegar a x² + 3x + 7 ⇒ R = 5.'
      },
      {
        id: 'm35-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 60,
        q: 'Qual é o quociente da divisão exata <strong>(2x² + 7x + 5) ÷ (x + 1)</strong>?',
        alts: ['2x + 3', 'x + 5', '2x + 6', '2x + 5'],
        correta: 3,
        res: 'Prova real: (x + 1)(2x + 5) = 2x² + 5x + 2x + 5 = 2x² + 7x + 5.'
      },
      {
        id: 'm35-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 60,
        q: 'Para dividir <strong>x² − 9</strong> por <strong>x − 3</strong> na chave, qual termo faltante convém preencher com zero?',
        alts: ['0x³', '0x', '0x²', 'Não falta nenhum termo.'],
        correta: 1,
        res: 'Escrevemos x² + 0x − 9 para alinhar corretamente o termo em x que aparece na subtração.'
      },
      {
        id: 'm35-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 60,
        q: 'Na divisão de um polinômio por <strong>d(x) = 3x² + 1</strong> (grau 2), qual é o <strong>maior grau possível</strong> para um resto não nulo?',
        alts: ['Grau 2', 'Grau 3', 'Grau 1', 'Grau 4'],
        correta: 2,
        res: 'Como grau(R) < grau(d) e grau(d) = 2, o resto pode ter no máximo grau 1 (ou ser constante / 0).'
      },
      {
        id: 'm35-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 90,
        q: 'Dividindo <strong>2x² + 5x + 4</strong> por <strong>x + 2</strong>, obtemos:',
        alts: ['Q = 2x + 2 e R = 0', 'Q = 2x + 1 e R = 6', 'Q = 2x + 3 e R = −2', 'Q = 2x + 1 e R = 2'],
        correta: 3,
        res: '1º líder: 2x; subtrai 2x²+4x ⇒ sobra x+4. 2º líder: +1; subtrai x+2 ⇒ R = 2. Prova: (x+2)(2x+1)+2 = 2x²+5x+4.'
      },
      {
        id: 'm35-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 35–36', tempo: 90,
        q: 'Qual é o quociente da divisão exata <strong>(x³ − 1) ÷ (x − 1)</strong>?',
        alts: ['x² + 1', 'x² − x + 1', 'x² + x − 1', 'x² + x + 1'],
        correta: 3,
        res: 'Completando x³ + 0x² + 0x − 1, obtemos Q(x) = x² + x + 1 e R = 0. Prova: (x−1)(x²+x+1) = x³ − 1.'
      }
    ]
  };

  // =========================================================================
  // 21. 8ef-l03-mod-37-38 — OPENER: Construção de ângulos e polígonos
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-37-38'] = {
    titulo: 'Construção de ângulos e polígonos',
    referencia: 'Livro 3 • Grupo 3 • Módulos 37 e 38',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm37-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 30,
        q: 'Como calculamos o <strong>ângulo central (a<sub>c</sub>)</strong> de um polígono regular de <strong>n</strong> lados inscrito em uma circunferência?',
        alts: [
          'a<sub>c</sub> = ' + F('180°', 'n'),
          'a<sub>c</sub> = ' + F('360°', 'n'),
          'a<sub>c</sub> = 360° · n',
          'a<sub>c</sub> = 180° · (n − 2)'
        ],
        correta: 1,
        res: 'A circunferência completa mede 360° e é dividida em n arcos congruentes: aᶜ = 360° ÷ n.'
      },
      {
        id: 'm37-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 30,
        q: 'Qual é o ângulo central de um <strong>hexágono regular</strong> (n = 6) inscrito na circunferência?',
        svg: mkPoligono('Hexágono regular inscrito em uma circunferência', 6, 'Hexágono Regular (n = 6)', ['aᶜ = 360° ÷ 6 = ?', 'lado = raio da circunferência'], 'inscrito'),
        alts: ['45°', '72°', '60°', '120°'],
        correta: 2,
        res: '360° ÷ 6 = 60°! E no hexágono regular, cada lado mede exatamente o mesmo que o raio.'
      },
      {
        id: 'm37-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 30,
        q: 'Qual é a <strong>soma de todos os ângulos centrais</strong> em um gráfico de setores (gráfico de pizza)?',
        alts: ['180°', '100°', '270°', '360°'],
        correta: 3,
        res: 'Os setores fecham sempre uma circunferência completa: 360° (equivalente a 100%).'
      },
      {
        id: 'm37-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 30,
        q: 'Em um gráfico de setores, qual ângulo central corresponde exatamente a <strong>25%</strong> do total?',
        svg: mkSetores('Gráfico de setores destacando uma fatia de 25 por cento', 'Gráfico de Setores', [
          { pct: 25, cor: '#2563eb', lbl: '25% → ângulo = ?' },
          { pct: 75, cor: '#cbd5e1', lbl: '75% → restante (270°)' }
        ]),
        alts: ['90°', '25°', '72°', '45°'],
        correta: 0,
        res: '25% equivale a 1/4 do círculo: 360° ÷ 4 = 90°.'
      },
      {
        id: 'm37-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 30,
        q: 'Em qual polígono regular inscrito o <strong>lado tem a mesma medida do raio</strong> da circunferência?',
        alts: ['Quadrado', 'Triângulo equilátero', 'Hexágono regular', 'Octógono regular'],
        correta: 2,
        res: 'Como aᶜ = 60° e os dois raios são iguais, formam-se 6 triângulos equiláteros: lado = raio!'
      },
      {
        id: 'm37-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 30,
        q: 'Qual é o ângulo central de um <strong>dodecágono regular</strong> (n = 12)?',
        alts: ['24°', '30°', '36°', '45°'],
        correta: 1,
        res: '360° ÷ 12 = 30°.'
      },
      {
        id: 'm37-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 60,
        q: 'Em uma pesquisa com <strong>40 alunos</strong>, <strong>15</strong> escolheram Futebol. Qual deve ser o ângulo central desse setor no gráfico?',
        alts: ['135°', '120°', '108°', '150°'],
        correta: 0,
        res: '15/40 = 3/8 (37,5%). Multiplicando por 360°: (3/8) · 360° = 3 · 45° = 135°.'
      },
      {
        id: 'm37-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 60,
        q: 'Qual é o ângulo central de um <strong>octógono regular</strong> (n = 8) inscrito?',
        alts: ['36°', '60°', '40°', '45°'],
        correta: 3,
        res: '360° ÷ 8 = 45°.'
      },
      {
        id: 'm37-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 60,
        q: 'Ao <strong>aumentar o número de lados n</strong> de um polígono regular inscrito, o que acontece com o ângulo central?',
        alts: [
          'Aumenta na mesma proporção.',
          'Permanece sempre 90°.',
          'Diminui, pois os 360° são divididos em mais partes iguais.',
          'Fica igual a 360°.'
        ],
        correta: 2,
        res: 'Quanto maior n, menor cada fatia angular 360° ÷ n.'
      },
      {
        id: 'm37-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 60,
        q: 'Em um gráfico de setores, qual é o valor angular que equivale a <strong>20%</strong> do total?',
        alts: ['72°', '60°', '20°', '90°'],
        correta: 0,
        res: '20% = 1/5; então 360° ÷ 5 = 72° (mesmo ângulo central do pentágono regular!).'
      },
      {
        id: 'm37-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 90,
        q: 'Em um gráfico de setores, uma categoria ocupa um ângulo central de <strong>54°</strong>. Que <strong>porcentagem</strong> do total ela representa?',
        alts: ['12%', '18%', '20%', '15%'],
        correta: 3,
        res: '(54° ÷ 360°) × 100% = (3/20) × 100% = 15%.'
      },
      {
        id: 'm37-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–38', tempo: 90,
        q: 'Em uma turma com <strong>60 alunos</strong>, <strong>12</strong> preferem Vôlei e <strong>20</strong> preferem Basquete. A soma dos ângulos centrais desses dois setores é:',
        alts: ['160°', '192°', '180°', '210°'],
        correta: 1,
        res: '(12 + 20) / 60 = 32/60 = 8/15. Logo (8/15) · 360° = 8 · 24° = 192°.'
      }
    ]
  };

  // =========================================================================
  // 22. 8ef-l03-mod-39-40 — Tempo e grau – A base 60 (ant: Mód. 37–38)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-39-40'] = {
    titulo: 'Tempo e grau – A base 60',
    referencia: 'Livro 3 • Grupo 3 • Módulos 39 e 40',
    moduloAnterior: 'Módulos 37 e 38',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 37 e 38',
      titulo: 'O Essencial: Polígonos Inscritos e Setores',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 37 e 38: Construção de ângulos e polígonos',
        'Ângulos e Polígonos',
        'Módulos 37 e 38',
        ['ÂNGULO CENTRAL', 'aᶜ = 360° ÷ n', 'Tri. 120° • Quad. 90°'],
        ['HEXÁGONO REGULAR', 'aᶜ = 60° e', 'lado = raio da circunf.'],
        ['GRÁFICO DE SETORES', 'Ângulo = (% ÷ 100) · 360°', '25% = 90° • 20% = 72°'],
        ['FECHAMENTO', 'A soma dos setores', 'fecha sempre 360°']
      ),
      pontos: [
        'O ângulo central de um polígono regular de <strong>n</strong> lados é <strong>a<sub>c</sub> = 360° ÷ n</strong>.',
        'No <strong>hexágono regular</strong> (n = 6), o ângulo central é <strong>60°</strong> e o <strong>lado equivale ao raio</strong>.',
        'Em gráficos de setores, convertemos porcentagens com <strong>(% ÷ 100) · 360°</strong>; a soma fecha <strong>360°</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm39-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 30,
        q: 'Qual é o ângulo central de um <strong>triângulo equilátero</strong> inscrito em uma circunferência?',
        alts: ['60°', '90°', '120°', '180°'],
        correta: 2,
        res: '360° ÷ 3 = 120°.'
      },
      {
        id: 'm39-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 30,
        q: 'Em um gráfico de setores, <strong>50%</strong> da turma corresponde a qual ângulo central?',
        alts: ['180°', '90°', '50°', '360°'],
        correta: 0,
        res: 'Metade de 360° é exatamente 180°.'
      },
      {
        id: 'm39-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 30,
        q: 'Qual é o ângulo central de um <strong>quadrado</strong> inscrito na circunferência?',
        alts: ['45°', '60°', '90°', '120°'],
        correta: 2,
        res: '360° ÷ 4 = 90°.'
      },
      {
        id: 'm39-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 30,
        q: 'Ao traçar um <strong>hexágono regular</strong> inscrito em uma circunferência de raio <strong>5 cm</strong>, cada lado mede:',
        alts: ['2,5 cm', '5 cm', '10 cm', '6 cm'],
        correta: 1,
        res: 'No hexágono regular inscrito, o lado é igual ao raio: 5 cm.'
      },
      {
        id: 'm39-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 30,
        q: 'Se um polígono regular tem ângulo central de <strong>72°</strong>, quantos lados ele possui?',
        alts: ['5 lados', '6 lados', '4 lados', '8 lados'],
        correta: 0,
        res: 'n = 360° ÷ 72° = 5 lados (pentágono regular).'
      },
      {
        id: 'm39-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 60,
        q: 'Em um gráfico de setores, <strong>10%</strong> corresponde a:',
        alts: ['10°', '18°', '45°', '36°'],
        correta: 3,
        res: '10% de 360° = 36°.'
      },
      {
        id: 'm39-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 60,
        q: 'Um gráfico de pizza já tem três setores: <strong>120°</strong>, <strong>90°</strong> e <strong>85°</strong>. O quarto setor mede:',
        alts: ['75°', '65°', '55°', '85°'],
        correta: 1,
        res: '360° − (120° + 90° + 85°) = 360° − 295° = 65°.'
      },
      {
        id: 'm39-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–38', tempo: 60,
        q: 'Qual é o ângulo central de um polígono regular de <strong>10 lados</strong> (decágono)?',
        alts: ['30°', '32°', '40°', '36°'],
        correta: 3,
        res: '360° ÷ 10 = 36°.'
      }
    ],
    fechamento: [
      {
        id: 'm39-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 30,
        q: 'No <strong>sistema sexagesimal</strong> (base 60), quantos <strong>segundos</strong> existem em <strong>1 grau (1°)</strong>?',
        alts: ['60"', '360"', '3 600"', '1 000"'],
        correta: 2,
        res: '1° = 60\' e cada 1\' = 60", logo 1° = 60 × 60 = 3 600".'
      },
      {
        id: 'm39-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 30,
        q: 'Por que <strong>0,5 h</strong> NÃO equivale a <strong>50 minutos</strong>?',
        alts: [
          'Porque 1 hora tem 100 minutos.',
          'Porque 1 hora tem 60 minutos (base 60): metade de 60 é 30 min!',
          'Porque 0,5 h equivale a 5 minutos.',
          'Porque tempo não aceita vírgula.'
        ],
        correta: 1,
        res: 'O tempo opera na base 60: 0,5 × 60 min = 30 min.'
      },
      {
        id: 'm39-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 30,
        q: 'Para calcular <strong>90° − 34° 20\'</strong> sem erro, como devemos reescrever <strong>90°</strong>?',
        alts: ['89° 100\'', '90° 60\'', '89° 60\'', '89° 59\''],
        correta: 2,
        res: 'Emprestamos 1° (= 60\'): 90° = 89° 60\'.'
      },
      {
        id: 'm39-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 30,
        q: 'Qual é o resultado de <strong>90° − 34° 20\'</strong>?',
        svg: mkCardEq('Subtração em base 60: 90 graus menos 34 graus e 20 minutos', 'Empréstimo em Base 60', '89° 60\' − 34° 20\'', '1° emprestado equivale a 60\'', '#7c3aed'),
        alts: ['55° 40\'', '56° 80\'', '55° 80\'', '56° 40\''],
        correta: 0,
        res: '60\' − 20\' = 40\' e 89° − 34° = 55° ⇒ 55° 40\'.'
      },
      {
        id: 'm39-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 30,
        q: 'Para reescrever <strong>180°</strong> em graus, minutos e segundos antes de uma subtração, usamos:',
        alts: ['179° 60\' 60"', '180° 59\' 60"', '179° 99\' 100"', '179° 59\' 60"'],
        correta: 3,
        res: '180° = 179° 60\' = 179° 59\' 60".'
      },
      {
        id: 'm39-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 30,
        q: 'Convertendo <strong>2° 30\'</strong> totalmente para minutos, obtemos:',
        alts: ['230\'', '150\'', '120\'', '180\''],
        correta: 1,
        res: '2 × 60\' + 30\' = 120\' + 30\' = 150\'.'
      },
      {
        id: 'm39-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 60,
        q: 'Determine o <strong>suplemento</strong> de <strong>112° 45\' 20"</strong> (quanto falta para 180°):',
        alts: ['67° 14\' 40"', '68° 14\' 40"', '67° 54\' 80"', '67° 15\' 40"'],
        correta: 0,
        res: '179° 59\' 60" − 112° 45\' 20" = 67° 14\' 40".'
      },
      {
        id: 'm39-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 60,
        q: 'Qual é a soma em base 60 de <strong>25° 42\' + 18° 35\'</strong>?',
        alts: ['43° 77\'', '44° 17\'', '43° 17\'', '44° 27\''],
        correta: 1,
        res: '42\' + 35\' = 77\' = 1° 17\'. Somando aos graus: 25° + 18° + 1° = 44° ⇒ 44° 17\'.'
      },
      {
        id: 'm39-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 60,
        q: 'Qual é a semelhança estrutural entre medir <strong>tempo (h, min, s)</strong> e medir <strong>ângulos (°, \', ")</strong>?',
        alts: [
          'Ambos usam base 100.',
          'Ambos usam base 10.',
          'Ambos agrupam subunidades de 60 em 60 (base sexagesimal).',
          'Não têm nenhuma semelhança.'
        ],
        correta: 2,
        res: 'Tanto horas quanto graus dividem-se em 60 minutos e cada minuto em 60 segundos.'
      },
      {
        id: 'm39-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 60,
        q: 'Na forma decimal, <strong>1,25°</strong> corresponde a:',
        alts: ['1° 25\'', '1° 20\'', '1° 12\'', '1° 15\''],
        correta: 3,
        res: '0,25 = 1/4 de grau; 1/4 de 60\' = 15\' ⇒ 1° 15\'.'
      },
      {
        id: 'm39-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 90,
        q: 'Um filme dura <strong>2 h 40 min</strong> e a continuação dura <strong>1 h 35 min</strong>. Qual é o tempo total de sessão?',
        alts: ['3 h 75 min', '3 h 15 min', '4 h 05 min', '4 h 15 min'],
        correta: 3,
        res: '40 + 35 = 75 min = 1 h 15 min. Total: 2 h + 1 h + 1 h 15 min = 4 h 15 min.'
      },
      {
        id: 'm39-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 39–40', tempo: 90,
        q: 'Calcule a metade (bissetriz) do ângulo <strong>45° 10\'</strong>:',
        alts: ['22° 35\'', '22° 55\'', '22° 05\'', '23° 05\''],
        correta: 0,
        res: '45° 10\' = 44° + 60\' + 10\' = 44° 70\'. Dividindo por 2: 22° 35\'.'
      }
    ]
  };

  // =========================================================================
  // 23. 8ef-l03-mod-41-42 — Ângulos no cruzamento de retas (ant: Mód. 39–40)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-41-42'] = {
    titulo: 'Ângulos formados pelo cruzamento de retas',
    referencia: 'Livro 3 • Grupo 3 • Módulos 41 e 42',
    moduloAnterior: 'Módulos 39 e 40',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 39 e 40',
      titulo: 'O Essencial: Tempo e Grau (Base 60)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 39 e 40: Tempo e grau na base 60',
        'Base 60 (Sexagesimal)',
        'Módulos 39 e 40',
        ['EQUIVALÊNCIAS', '1° = 60\' • 1\' = 60"', '1° = 3 600"'],
        ['TEMPO EM BASE 60', '0,5 h = 30 min', '(nunca 50 min!)'],
        ['VAI-UM NA SOMA', 'Cada 60\' vira +1°', 'Cada 60" vira +1\''],
        ['EMPRÉSTIMO', '90° = 89° 60\'', '180° = 179° 59\' 60"']
      ),
      pontos: [
        'Medidas de tempo e ângulo agrupam de <strong>60 em 60</strong>: <strong>1° = 60\'</strong>, <strong>1\' = 60"</strong> e <strong>1° = 3 600"</strong>.',
        'Cuidado decimal: <strong>0,5 h = 30 min</strong> e <strong>1,25° = 1° 15\'</strong> (multiplique a parte decimal por 60!).',
        'Nas subtrações, reescreva <strong>90° = 89° 60\'</strong> e <strong>180° = 179° 59\' 60"</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm41-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 30,
        q: 'Quantos minutos equivalem a <strong>1 grau (1°)</strong>?',
        alts: ['60\'', '100\'', '36\'', '3 600\''],
        correta: 0,
        res: 'Na base sexagesimal, 1° = 60\'.'
      },
      {
        id: 'm41-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 30,
        q: 'Na leitura de tempo, <strong>1,5 hora</strong> equivale exatamente a:',
        alts: ['1 h 50 min', '1 h 30 min', '1 h 05 min', '1 h 15 min'],
        correta: 1,
        res: '0,5 × 60 min = 30 min ⇒ 1 h 30 min.'
      },
      {
        id: 'm41-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 30,
        q: 'Qual é o valor de <strong>1° + 45\' + 30\'</strong> na forma simplificada?',
        alts: ['1° 75\'', '2° 05\'', '2° 15\'', '2° 25\''],
        correta: 2,
        res: '45\' + 30\' = 75\' = 1° 15\'. Logo 1° + 1° 15\' = 2° 15\'.'
      },
      {
        id: 'm41-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 30,
        q: 'O complemento (quanto falta para <strong>90°</strong>) de <strong>89° 60\' − 40° 10\'</strong> exige qual conceito?',
        alts: ['Empréstimo de 1° = 60\'.', 'Divisão por 10.', 'Multiplicação por 360.', 'Soma de expoentes.'],
        correta: 0,
        res: 'Como 90° tem 0\', emprestamos 1° como 60\': 89° 60\' − 40° 10\' = 49° 50\'.'
      },
      {
        id: 'm41-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 30,
        q: 'Dois minutos angulares (<strong>2\'</strong>) equivalem a quantos segundos?',
        alts: ['20"', '100"', '120"', '200"'],
        correta: 2,
        res: '2 × 60" = 120".'
      },
      {
        id: 'm41-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 60,
        q: 'Calcule <strong>90° − 62° 15\'</strong>:',
        alts: ['28° 45\'', '27° 85\'', '28° 15\'', '27° 45\''],
        correta: 3,
        res: '89° 60\' − 62° 15\' = 27° 45\'.'
      },
      {
        id: 'm41-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 60,
        q: 'Qual é a representação em graus e minutos de <strong>2,5°</strong>?',
        alts: ['2° 25\'', '2° 50\'', '2° 05\'', '2° 30\''],
        correta: 3,
        res: '0,5° = 0,5 × 60\' = 30\' ⇒ 2° 30\'.'
      },
      {
        id: 'm41-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 39–40', tempo: 60,
        q: 'Efetue <strong>38° 50\' + 21° 30\'</strong>:',
        alts: ['59° 80\'', '60° 20\'', '60° 10\'', '59° 20\''],
        correta: 1,
        res: '50\' + 30\' = 80\' = 1° 20\'. Somando graus: 38° + 21° + 1° = 60° ⇒ 60° 20\'.'
      }
    ],
    fechamento: [
      {
        id: 'm41-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Quando duas retas se cruzam, os ângulos <strong>opostos pelo vértice (OPV)</strong> são sempre:',
        alts: ['Complementares (90°)', 'Congruentes (mesma medida)', 'Sempre iguais a 90°', 'Sempre agudos'],
        correta: 1,
        res: 'Por simetria do cruzamento, pares opostos pelo vértice têm exatamente a mesma medida.'
      },
      {
        id: 'm41-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Dois ângulos são chamados <strong>complementares</strong> quando sua soma é:',
        alts: ['90°', '180°', '360°', '45°'],
        correta: 0,
        res: 'Complementares somam 90° (ângulo reto); suplementares somam 180° (ângulo raso).'
      },
      {
        id: 'm41-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Na figura, <strong>α</strong> e <strong>β</strong> são ângulos adjacentes sobre uma mesma reta. Sua soma <strong>α + β</strong> vale:',
        svg: mkCruzamento('Cruzamento de duas retas formando ângulos alfa e beta', 'α', 'β', 'γ', 'δ', 'α+β+γ+δ = 360°'),
        alts: ['90°', '120°', '360°', '180°'],
        correta: 3,
        res: 'Ângulos adjacentes sobre uma reta formam um ângulo raso, somando 180° (suplementares).'
      },
      {
        id: 'm41-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>32°</strong>?',
        alts: ['148°', '68°', '58°', '48°'],
        correta: 2,
        res: '90° − 32° = 58°.'
      },
      {
        id: 'm41-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'Qual é o <strong>suplemento</strong> de um ângulo de <strong>115°</strong>?',
        alts: ['65°', '75°', '55°', '25°'],
        correta: 0,
        res: '180° − 115° = 65°.'
      },
      {
        id: 'm41-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 30,
        q: 'No cruzamento de duas retas, conhecendo apenas <strong>1 dos 4 ângulos</strong>, quantos outros conseguimos descobrir?',
        alts: ['Nenhum.', 'Apenas 1.', 'Apenas 2.', 'Todos os outros 3 imediatamente.'],
        correta: 3,
        res: 'O OPV é igual ao conhecido e os dois adjacentes são o suplemento (180° − α).'
      },
      {
        id: 'm41-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'No cruzamento de duas retas, um ângulo mede <strong>52°</strong>. Quais são as medidas dos outros três ângulos?',
        alts: ['52°, 38° e 38°', '52°, 128° e 128°', '52°, 138° e 138°', '128°, 128° e 128°'],
        correta: 1,
        res: 'Seu OPV mede 52° e cada adjacente mede 180° − 52° = 128°.'
      },
      {
        id: 'm41-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Dois ângulos OPV medem <strong>4x − 20°</strong> e <strong>2x + 30°</strong>. Qual é a medida de <strong>cada um</strong> e do seu <strong>adjacente</strong>?',
        svg: mkCruzamento('Dois ângulos opostos pelo vértice 4x-20 e 2x+30', '4x−20°', 'adj.', '2x+30°', 'adj.', 'OPV são iguais!'),
        alts: ['80° e adjacente 100°', '25° e adjacente 155°', '70° e adjacente 110°', '100° e adjacente 80°'],
        correta: 0,
        res: '4x − 20° = 2x + 30° ⇒ 2x = 50° ⇒ x = 25°. Ângulo = 4(25°) − 20° = 80°; adjacente = 180° − 80° = 100°.'
      },
      {
        id: 'm41-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Quando dois ângulos <strong>OPV</strong> são também <strong>suplementares</strong>, quanto mede cada um?',
        alts: ['45°', '60°', '90° (retas perpendiculares)', '180°'],
        correta: 2,
        res: 'Iguais (α = α) e somando 180°: 2α = 180° ⇒ α = 90°.'
      },
      {
        id: 'm41-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 60,
        q: 'Dois ângulos <strong>complementares</strong> podem ser ambos <strong>obtusos</strong>?',
        alts: [
          'Sim, se forem menores que 120°.',
          'Não, pois cada obtuso já é maior que 90°.',
          'Sim, quando somam 180°.',
          'Depende da posição das retas.'
        ],
        correta: 1,
        res: 'A soma de dois ângulos maiores que 90° ultrapassa 180°, nunca podendo ser 90°.'
      },
      {
        id: 'm41-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 90,
        q: 'Dois ângulos adjacentes suplementares medem <strong>x</strong> e <strong>3x</strong>. Suas medidas são:',
        alts: ['30° e 150°', '40° e 140°', '60° e 120°', '45° e 135°'],
        correta: 3,
        res: 'x + 3x = 180° ⇒ 4x = 180° ⇒ x = 45° e 3x = 135°.'
      },
      {
        id: 'm41-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 41–42', tempo: 90,
        q: 'A soma do <strong>complemento</strong> de um ângulo x com o seu <strong>suplemento</strong> é <strong>210°</strong>. Qual é a medida de x?',
        alts: ['20°', '40°', '30°', '60°'],
        correta: 2,
        res: '(90° − x) + (180° − x) = 210° ⇒ 270° − 2x = 210° ⇒ 2x = 60° ⇒ x = 30°.'
      }
    ]
  };

  // =========================================================================
  // 24. 8ef-l03-mod-43-45 — Retas paralelas e transversal (ant: Mód. 41–42)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-43-45'] = {
    titulo: 'Retas paralelas interceptadas por uma transversal',
    referencia: 'Livro 3 • Grupo 3 • Módulos 43 a 45',
    moduloAnterior: 'Módulos 41 e 42',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 41 e 42',
      titulo: 'O Essencial: Cruzamento de Retas (OPV)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 41 e 42: Ângulos formados pelo cruzamento de retas',
        'Cruzamento de Retas',
        'Módulos 41 e 42',
        ['OPOSTOS (OPV)', 'Pares opostos são', 'sempre congruentes (α = γ)'],
        ['COMPLEMENTARES', 'Soma igual a 90°', 'α + β = 90°'],
        ['SUPLEMENTARES', 'Adjacentes na reta:', 'α + β = 180°'],
        ['VOLTA COMPLETA', 'Os 4 ângulos somam 360°', '1 conhecido revela os 3!']
      ),
      pontos: [
        'Ângulos <strong>opostos pelo vértice (OPV)</strong> são sempre <strong>congruentes</strong> (mesma medida).',
        '<strong>Complementares</strong> somam <strong>90°</strong>; <strong>suplementares</strong> (adjacentes em uma reta) somam <strong>180°</strong>.',
        'Conhecendo apenas <strong>1 ângulo</strong> no cruzamento de duas retas, determinamos os outros 3 imediatamente.'
      ]
    },
    abertura: [
      {
        id: 'm43-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Dois ângulos são <strong>suplementares</strong> quando a soma de suas medidas é igual a:',
        alts: ['90°', '180°', '360°', '270°'],
        correta: 1,
        res: 'Suplementares formam um ângulo raso: α + β = 180°.'
      },
      {
        id: 'm43-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Dois ângulos OPV sempre têm:',
        alts: ['Soma 90°', 'Soma 180°', 'A mesma medida', 'Diferença de 45°'],
        correta: 2,
        res: 'Ângulos opostos pelo vértice são sempre congruentes.'
      },
      {
        id: 'm43-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Se um ângulo mede <strong>68°</strong>, qual é a medida do seu <strong>adjacente suplementar</strong>?',
        alts: ['112°', '22°', '122°', '68°'],
        correta: 0,
        res: '180° − 68° = 112°.'
      },
      {
        id: 'm43-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Qual é o <strong>complemento</strong> de um ângulo reto (<strong>90°</strong>)?',
        alts: ['90°', '180°', '45°', '0°'],
        correta: 3,
        res: '90° − 90° = 0°.'
      },
      {
        id: 'm43-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 30,
        q: 'Qual é a soma dos <strong>quatro ângulos</strong> formados no encontro de duas retas concorrentes?',
        alts: ['180°', '270°', '360°', '90°'],
        correta: 2,
        res: 'Os quatro ângulos juntos completam uma volta inteira: 360°.'
      },
      {
        id: 'm43-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 60,
        q: 'Dois ângulos OPV medem <strong>3x + 10°</strong> e <strong>x + 50°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '15°', '25°', '30°'],
        correta: 0,
        res: '3x + 10° = x + 50° ⇒ 2x = 40° ⇒ x = 20°.'
      },
      {
        id: 'm43-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 60,
        q: 'Dois ângulos adjacentes suplementares têm a mesma medida. Que tipo de retas eles formam?',
        alts: ['Retas paralelas', 'Retas perpendiculares (90°)', 'Retas coincidentes', 'Não se cruzam'],
        correta: 1,
        res: '2α = 180° ⇒ α = 90°, caracterizando retas perpendiculares.'
      },
      {
        id: 'm43-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 41–42', tempo: 60,
        q: 'O <strong>complemento</strong> de <strong>x</strong> é <strong>37°</strong>. Quanto vale o <strong>suplemento</strong> de <strong>x</strong>?',
        alts: ['53°', '143°', '137°', '127°'],
        correta: 3,
        res: 'x = 90° − 37° = 53°. Logo o suplemento de x é 180° − 53° = 127°.'
      }
    ],
    fechamento: [
      {
        id: 'm43-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 30,
        q: 'Duas retas paralelas <strong>r // s</strong> são cortadas por uma transversal <strong>t</strong>. Os ângulos <strong>correspondentes</strong> são sempre:',
        alts: ['Congruentes (iguais)', 'Complementares (90°)', 'Suplementares (180°)', 'Sempre retos'],
        correta: 0,
        res: 'Correspondentes ocupam a mesma posição relativa nos dois cruzamentos e têm medidas iguais.'
      },
      {
        id: 'm43-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 30,
        q: 'Qual é a relação entre dois ângulos <strong>colaterais internos</strong> em retas paralelas cortadas por transversal?',
        alts: ['São congruentes.', 'Somam 90°.', 'Somam 180° (suplementares).', 'Somam 360°.'],
        correta: 2,
        res: 'Colaterais (mesmo lado da transversal, ambos internos ou externos) somam sempre 180°.'
      },
      {
        id: 'm43-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 30,
        q: 'Observe os ângulos marcados em formato de “Z” entre as paralelas <strong>r // s</strong>. Eles são chamados de:',
        svg: mkParalelas('Retas paralelas r e s com transversal t destacando alternos internos', { x: 146, y: 65, t: 'α' }, { x: 158, y: 92, t: 'β' }, 'Formato de “Z”', '#2563eb', '#2563eb'),
        alts: ['Colaterais internos', 'Alternos externos', 'Alternos internos (iguais)', 'Complementares'],
        correta: 2,
        res: 'Alternos internos ficam entre as paralelas e em lados opostos da transversal (formato “Z”) e são iguais.'
      },
      {
        id: 'm43-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 30,
        q: 'Se um ângulo agudo formado por <strong>r // s</strong> e uma transversal mede <strong>65°</strong>, quanto mede qualquer ângulo <strong>obtuso</strong> dessa figura?',
        alts: ['65°', '115°', '25°', '125°'],
        correta: 1,
        res: 'Em paralelas, ou os ângulos são iguais ou somam 180°: 180° − 65° = 115°.'
      },
      {
        id: 'm43-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 30,
        q: 'Qual é a “regra visual de ouro” para quaisquer 2 dos 8 ângulos formados por <strong>r // s</strong> e uma transversal?',
        alts: [
          'Ou eles são iguais, ou somam 90°.',
          'São sempre diferentes entre si.',
          'Somam sempre 360°.',
          'Ou eles são iguais, ou somam 180°.'
        ],
        correta: 3,
        res: 'Entre paralelas e transversal existem apenas duas medidas: α (agudo) e 180° − α (obtuso), ou ambos 90°.'
      },
      {
        id: 'm43-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 30,
        q: 'Dois ângulos <strong>alternos externos</strong> em retas paralelas são:',
        alts: ['Congruentes (iguais)', 'Suplementares (180°)', 'Complementares (90°)', 'Sempre obtusos'],
        correta: 0,
        res: 'Tanto os alternos internos quanto os alternos externos são congruentes.'
      },
      {
        id: 'm43-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 60,
        q: 'Dois ângulos <strong>colaterais internos</strong> medem <strong>x</strong> e <strong>2x + 30°</strong>. Suas medidas são:',
        svg: mkParalelas('Retas paralelas com colaterais internos x e 2x+30', { x: 188, y: 65, t: 'x' }, { x: 162, y: 92, t: '2x+30°' }, 'Soma = 180°', '#dc2626', '#7c3aed'),
        alts: ['40° e 140°', '60° e 120°', '50° e 130°', '30° e 150°'],
        correta: 2,
        res: 'x + (2x + 30°) = 180° ⇒ 3x = 150° ⇒ x = 50° e 2(50°) + 30° = 130°.'
      },
      {
        id: 'm43-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 60,
        q: 'Dois ângulos <strong>alternos internos</strong> medem <strong>3x − 10°</strong> e <strong>2x + 25°</strong>. Quanto vale cada ângulo?',
        alts: ['95°', '35°', '85°', '105°'],
        correta: 0,
        res: 'Como são iguais: 3x − 10° = 2x + 25° ⇒ x = 35°. Logo 3(35°) − 10° = 95°.'
      },
      {
        id: 'm43-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 60,
        q: 'Um par de ângulos <strong>colaterais internos</strong> é composto por um ângulo agudo e um obtuso — exceto quando:',
        alts: [
          'Os dois são agudos.',
          'A transversal é perpendicular às paralelas (ambos 90°).',
          'As paralelas se cruzam.',
          'Os dois são obtusos.'
        ],
        correta: 1,
        res: 'Se t ⊥ r e t ⊥ s, todos os 8 ângulos medem exatamente 90°.'
      },
      {
        id: 'm43-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 60,
        q: 'Dois ângulos <strong>correspondentes</strong> medem <strong>5x − 20°</strong> e <strong>3x + 40°</strong>. O valor de <strong>x</strong> é:',
        alts: ['10°', '20°', '25°', '30°'],
        correta: 3,
        res: '5x − 20° = 3x + 40° ⇒ 2x = 60° ⇒ x = 30°.'
      },
      {
        id: 'm43-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 90,
        q: 'Dois ângulos <strong>colaterais externos</strong> medem <strong>4x + 10°</strong> e <strong>2x + 50°</strong>. Qual é a medida de cada um?',
        alts: ['70° e 110°', '90° e 90°', '80° e 100°', '60° e 120°'],
        correta: 1,
        res: '(4x + 10°) + (2x + 50°) = 180° ⇒ 6x = 120° ⇒ x = 20°. Substituindo: 90° e 90°.'
      },
      {
        id: 'm43-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 43–45', tempo: 90,
        q: 'Se duas retas <strong>r</strong> e <strong>s</strong> cortadas por uma transversal <strong>t</strong> formam ângulos alternos internos <strong>diferentes</strong> (ex.: 62° e 65°), concluímos que:',
        alts: [
          'r e s são paralelas.',
          'r e s são perpendiculares.',
          'Os colaterais internos ainda somam 180°.',
          'r e s NÃO são paralelas (vão se cruzar).'
        ],
        correta: 3,
        res: 'A igualdade dos alternos internos (e correspondentes) só vale quando r // s.'
      }
    ]
  };

  // =========================================================================
  // 25. 8ef-l03-mod-46-49 — OPENER: Triângulos e propriedades
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-46-49'] = {
    titulo: 'Triângulos e propriedades',
    referencia: 'Livro 3 • Grupo 3 • Módulos 46 a 49',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm46-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 30,
        q: 'Em <strong>qualquer triângulo</strong>, a soma das medidas dos três ângulos <strong>internos</strong> é sempre:',
        alts: ['90°', '180°', '270°', '360°'],
        correta: 1,
        res: 'Propriedade fundamental dos triângulos: Â + B̂ + Ĉ = 180°.'
      },
      {
        id: 'm46-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 30,
        q: 'Qual é a soma dos três ângulos <strong>externos</strong> (um em cada vértice) de um triângulo?',
        alts: ['180°', '360°', '540°', '270°'],
        correta: 1,
        res: 'Em qualquer polígono convexo, e no triângulo em particular, eᴬ + eᴮ + eᶜ = 360°.'
      },
      {
        id: 'm46-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 30,
        q: 'Um triângulo tem dois ângulos internos medindo <strong>50°</strong> e <strong>60°</strong>. O terceiro ângulo mede:',
        svg: mkTri('Triângulo com ângulos internos 50, 60 e incógnita', [60, 114], [204, 114], [136, 32], null, ['50°', '60°', '?'], null, ['Soma interna', 'Â + B̂ + Ĉ = 180°']),
        alts: ['70°', '60°', '80°', '50°'],
        correta: 0,
        res: '180° − (50° + 60°) = 180° − 110° = 70° (triângulo acutângulo!).'
      },
      {
        id: 'm46-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 30,
        q: 'Como é classificado um triângulo que possui <strong>um ângulo obtuso</strong> (maior que 90°)?',
        alts: ['Acutângulo', 'Retângulo', 'Equilátero', 'Obtusângulo'],
        correta: 3,
        res: 'Quanto aos ângulos: Acutângulo (todos < 90°), Retângulo (um = 90°), Obtusângulo (um > 90°).'
      },
      {
        id: 'm46-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 30,
        q: 'No <strong>teorema do ângulo externo</strong>, todo ângulo externo de um triângulo equivale à:',
        alts: [
          'Diferença dos três internos.',
          'Metade de 180°.',
          'Soma dos dois ângulos internos não adjacentes.',
          'Soma de todos os lados.'
        ],
        correta: 2,
        res: 'Por exemplo: eᶜ = Â + B̂ (e também eᶜ = 180° − Ĉ).'
      },
      {
        id: 'm46-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 30,
        q: 'Um triângulo que possui exatamente <strong>três lados diferentes</strong> é classificado como:',
        alts: ['Escaleno', 'Isósceles', 'Equilátero', 'Retângulo'],
        correta: 0,
        res: 'Equilátero (3 lados iguais), Isósceles (2 iguais) e Escaleno (3 diferentes).'
      },
      {
        id: 'm46-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 60,
        q: 'Em um triângulo <strong>isósceles</strong>, o ângulo do vértice mede <strong>40°</strong>. Quanto mede cada <strong>ângulo da base</strong> e o <strong>ângulo externo</strong> adjacente à base?',
        svg: mkTri('Triângulo isósceles com ângulo do vértice 40 graus e ângulo externo', [58, 114], [190, 114], [124, 30], null, ['x', 'x', '40°'], 'e = ?', ['Isósceles', '40° + 2x = 180°']),
        alts: ['70° e externo 110°', '60° e externo 120°', '70° e externo 140°', '80° e externo 100°'],
        correta: 0,
        res: '40° + x + x = 180° ⇒ 2x = 140° ⇒ x = 70°. Externo = 40° + 70° = 110°.'
      },
      {
        id: 'm46-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 60,
        q: 'No triângulo ABC, sabemos que <strong>Â = 80°</strong>, <strong>B̂ = 60°</strong> e <strong>Ĉ = 40°</strong>. Qual é o <strong>maior lado</strong> desse triângulo?',
        alts: ['Lado AB', 'Lado AC', 'Lado BC (oposto ao ângulo Â)', 'Todos têm a mesma medida.'],
        correta: 2,
        res: 'Ao maior ângulo opõe-se sempre o maior lado: Â = 80° é o maior ângulo, logo BC é o maior lado.'
      },
      {
        id: 'm46-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 60,
        q: 'Em um triângulo ABC, <strong>Â = 45°</strong> e <strong>B̂ = 65°</strong>. Quanto mede o <strong>ângulo externo</strong> no vértice C?',
        alts: ['70°', '110°', '115°', '135°'],
        correta: 1,
        res: 'Pelo teorema do ângulo externo: eᶜ = Â + B̂ = 45° + 65° = 110°.'
      },
      {
        id: 'm46-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 60,
        q: 'Por que <strong>nenhum triângulo</strong> pode ter dois ângulos retos (<strong>90°</strong>)?',
        alts: [
          'Porque os lados ficariam iguais.',
          'Porque triângulos só aceitam ângulos agudos.',
          'Porque a soma interna seria 360°.',
          'Porque 90° + 90° já soma 180°, não sobrando medida para o 3º ângulo.'
        ],
        correta: 3,
        res: 'Todo ângulo interno deve ser maior que 0°; dois de 90° já esgotam os 180°.'
      },
      {
        id: 'm46-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 90,
        q: 'Os ângulos internos de um triângulo medem <strong>x</strong>, <strong>2x</strong> e <strong>3x</strong>. Esse triângulo é classificado como:',
        alts: ['Acutângulo (60°, 60°, 60°)', 'Obtusângulo (20°, 40°, 120°)', 'Equilátero', 'Retângulo (30°, 60°, 90°)'],
        correta: 3,
        res: 'x + 2x + 3x = 180° ⇒ 6x = 180° ⇒ x = 30°. Os ângulos são 30°, 60° e 90° (retângulo!).'
      },
      {
        id: 'm46-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 46–49', tempo: 90,
        q: 'Um triângulo tem dois ângulos internos medindo <strong>3x − 10°</strong> e <strong>x + 20°</strong>, e o ângulo externo do 3º vértice mede <strong>110°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '30°', '25°', '35°'],
        correta: 2,
        res: '(3x − 10°) + (x + 20°) = 110° ⇒ 4x + 10° = 110° ⇒ 4x = 100° ⇒ x = 25°.'
      }
    ]
  };

  // =========================================================================
  // 26. 8ef-l03-mod-50-52 — Construção de triângulos (ant: Mód. 46–49)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-50-52'] = {
    titulo: 'Construção de triângulos',
    referencia: 'Livro 3 • Grupo 3 • Módulos 50 a 52',
    moduloAnterior: 'Módulos 46 a 49',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 46 a 49',
      titulo: 'O Essencial: Triângulos e Propriedades',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 46 a 49: Triângulos e propriedades',
        'Triângulos',
        'Módulos 46 a 49',
        ['SOMA ANGULAR', 'Internos: 180°', 'Externos: 360°'],
        ['ÂNGULO EXTERNO', 'eᶜ = Â + B̂', '(soma dos não adjacentes)'],
        ['LADO ↔ ÂNGULO', 'Maior ângulo oposto', 'ao maior lado'],
        ['CLASSIFICAÇÕES', 'Acut. / Ret. / Obtus.', 'Equil. / Isósc. / Escal.']
      ),
      pontos: [
        'Em todo triângulo: soma dos <strong>internos = 180°</strong> e soma dos <strong>externos = 360°</strong>.',
        '<strong>Teorema do ângulo externo</strong>: cada externo equivale à soma dos dois internos não adjacentes (<strong>e<sub>C</sub> = Â + B̂</strong>).',
        'Ao <strong>maior ângulo</strong> opõe-se o <strong>maior lado</strong>; no isósceles, os ângulos da base são congruentes.'
      ]
    },
    abertura: [
      {
        id: 'm50-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 30,
        q: 'Qual é a medida de cada ângulo interno de um <strong>triângulo equilátero</strong>?',
        alts: ['45°', '90°', '60°', '120°'],
        correta: 2,
        res: 'Os 3 ângulos são iguais: 180° ÷ 3 = 60°.'
      },
      {
        id: 'm50-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 30,
        q: 'A soma dos ângulos externos de qualquer triângulo é:',
        alts: ['360°', '180°', '90°', '540°'],
        correta: 0,
        res: 'eᴬ + eᴮ + eᶜ = 360°.'
      },
      {
        id: 'm50-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 30,
        q: 'Em um triângulo retângulo, um dos ângulos agudos mede <strong>35°</strong>. O outro ângulo agudo mede:',
        alts: ['65°', '55°', '45°', '145°'],
        correta: 1,
        res: 'Os dois ângulos agudos somam 90°: 90° − 35° = 55°.'
      },
      {
        id: 'm50-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 30,
        q: 'Em um triângulo ABC, se <strong>AB > BC > AC</strong>, qual ângulo tem a <strong>menor medida</strong>?',
        alts: ['Ângulo Â', 'Ângulo Ĉ', 'Ângulo B̂ (oposto a AC)', 'Todos são iguais'],
        correta: 2,
        res: 'Ao menor lado (AC) opõe-se o menor ângulo (B̂).'
      },
      {
        id: 'm50-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 30,
        q: 'Se um triângulo tem dois lados congruentes (iguais), ele é chamado de:',
        alts: ['Escaleno', 'Retângulo', 'Obtusângulo', 'Isósceles'],
        correta: 3,
        res: 'Triângulo isósceles possui dois lados congruentes e dois ângulos da base congruentes.'
      },
      {
        id: 'm50-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 60,
        q: 'Um ângulo interno mede <strong>42°</strong> e o outro mede <strong>88°</strong>. O ângulo externo do 3º vértice mede:',
        alts: ['130°', '50°', '120°', '140°'],
        correta: 0,
        res: 'Pelo teorema do ângulo externo: 42° + 88° = 130°.'
      },
      {
        id: 'm50-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 60,
        q: 'Classifique um triângulo com ângulos <strong>100°, 40° e 40°</strong> quanto aos ângulos e aos lados:',
        alts: [
          'Acutângulo e equilátero',
          'Retângulo e isósceles',
          'Obtusângulo e escaleno',
          'Obtusângulo e isósceles'
        ],
        correta: 3,
        res: 'Tem um ângulo de 100° (obtusângulo) e dois ângulos iguais de 40° (isósceles).'
      },
      {
        id: 'm50-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 46–49', tempo: 60,
        q: 'Em um triângulo isósceles, cada ângulo da base mede <strong>65°</strong>. O ângulo do vértice mede:',
        alts: ['65°', '50°', '70°', '45°'],
        correta: 1,
        res: '180° − (65° + 65°) = 180° − 130° = 50°.'
      }
    ],
    fechamento: [
      {
        id: 'm50-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 30,
        q: 'Quais instrumentos usamos para construir um triângulo no caso <strong>LLL</strong> (três lados conhecidos)?',
        alts: ['Régua e compasso', 'Apenas esquadro', 'Apenas transferidor', 'Esquadro e transferidor'],
        correta: 0,
        res: 'Traçamos a base com a régua e localizamos o terceiro vértice cruzando dois arcos com o compasso.'
      },
      {
        id: 'm50-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 30,
        q: 'Por que pontes, torres e telhados usam <strong>estruturas triangulares</strong> (treliças)?',
        alts: [
          'Porque o triângulo tem a maior área possível.',
          'Porque o triângulo é uma figura rígida (não se deforma sem mudar o tamanho dos lados).',
          'Porque o triângulo tem 4 vértices.',
          'Apenas por estética.'
        ],
        correta: 1,
        res: 'Dados os 3 lados, existe um único triângulo (LLL) — garantindo rigidez estrutural.'
      },
      {
        id: 'm50-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 30,
        q: 'Qual conjunto de informações <strong>NÃO fixa</strong> um triângulo único (deixa infinitos tamanhos possíveis)?',
        alts: ['LLL (3 lados)', 'LAL (2 lados e ângulo entre eles)', 'AAA (apenas os 3 ângulos)', 'ALA (1 lado e 2 ângulos adjacentes)'],
        correta: 2,
        res: 'Apenas os 3 ângulos (AAA) permitem ampliar ou reduzir o triângulo infinitamente mantendo a forma.'
      },
      {
        id: 'm50-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 30,
        q: 'Para construir o triângulo ABC com <strong>AB = 6 cm</strong>, <strong>AC = 5 cm</strong> e <strong>BC = 4 cm</strong>, após traçar AB, colocamos a ponta seca do compasso em <strong>A</strong> com abertura:',
        svg: mkTri('Esboço do triângulo ABC com lados 6 cm, 5 cm e 4 cm', [54, 112], [220, 112], [160, 32], ['5 cm', '4 cm', '6 cm'], ['A', 'B', 'C'], null, ['Caso LLL', 'Régua e compasso']),
        alts: ['6 cm', '4 cm', '5 cm', '9 cm'],
        correta: 2,
        res: 'O vértice C dista 5 cm de A (AC = 5 cm) e 4 cm de B (BC = 4 cm).'
      },
      {
        id: 'm50-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 30,
        q: 'O que significa a sigla <strong>LAL</strong> na construção de triângulos?',
        alts: [
          'Lado, Lado, Lado.',
          'Dois ângulos e um lado externo.',
          'Três ângulos iguais.',
          'Dois lados e o ângulo compreendido entre eles.'
        ],
        correta: 3,
        res: 'LAL = Lado – Ângulo – Lado, com o ângulo exatamente entre os dois lados conhecidos.'
      },
      {
        id: 'm50-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 30,
        q: 'Para garantir que o <strong>tamanho</strong> de um triângulo fique fixo na construção, é obrigatório conhecer pelo menos:',
        alts: ['Um lado.', 'Dois ângulos retos.', 'O perímetro dobrado.', 'Nenhuma medida.'],
        correta: 0,
        res: 'Sem conhecer pelo menos um lado, não há escala definida para o tamanho da figura.'
      },
      {
        id: 'm50-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 60,
        q: 'Qual instrumento é essencial para marcar os ângulos nos casos <strong>LAL</strong> e <strong>ALA</strong>?',
        alts: ['Apenas o compasso sem régua.', 'O transferidor (junto à régua).', 'O barbante esticado.', 'A borracha.'],
        correta: 1,
        res: 'O transferidor mede com precisão os ângulos conhecidos em LAL e ALA.'
      },
      {
        id: 'm50-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 60,
        q: 'Em um triângulo construído pelo caso <strong>ALA</strong> com <strong>AB = 8 cm</strong>, <strong>Â = 50°</strong> e <strong>B̂ = 60°</strong>, quanto medirá o ângulo <strong>Ĉ</strong> no encontro dos lados?',
        alts: ['60°', '80°', '70°', '50°'],
        correta: 2,
        res: 'Como a soma dos internos é 180°: Ĉ = 180° − (50° + 60°) = 70°.'
      },
      {
        id: 'm50-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 60,
        q: 'Dois colegas constroem, cada um em seu caderno, um triângulo com <strong>lados 5 cm, 7 cm e 8 cm</strong>. Comparando os desenhos recortados:',
        alts: [
          'Eles serão congruentes (encaixam perfeitamente).',
          'Terão áreas completamente diferentes.',
          'Terão ângulos diferentes.',
          'Um será o dobro do outro.'
        ],
        correta: 0,
        res: 'Pelo caso LLL, os três lados determinam um único triângulo (mesma forma e mesmo tamanho).'
      },
      {
        id: 'm50-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 60,
        q: 'Um portão retangular de madeira está balançando. Qual barra de reforço torna o portão <strong>totalmente rígido</strong>?',
        alts: [
          'Uma barra paralela à base fora do portão.',
          'Uma barra diagonal dividindo o retângulo em dois triângulos.',
          'Trocar apenas os pregos.',
          'Pintar a madeira.'
        ],
        correta: 1,
        res: 'A diagonal forma dois triângulos, e a rigidez triangular impede a deformação do retângulo.'
      },
      {
        id: 'm50-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 90,
        q: 'No traçado LLL de um triângulo com <strong>AB = 7 cm</strong>, um aluno abre o compasso com <strong>3 cm</strong> em A e <strong>3 cm</strong> em B. O que acontece com os arcos?',
        alts: [
          'Cruzam-se em dois pontos acima e abaixo.',
          'Formam um triângulo equilátero.',
          'Cruzam-se exatamente sobre o centro de AB.',
          'Não se cruzam, pois 3 + 3 = 6 < 7.'
        ],
        correta: 3,
        res: 'A soma dos raios (6 cm) é menor que a base (7 cm), então os arcos não se tocam — não há triângulo!'
      },
      {
        id: 'm50-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 50–52', tempo: 90,
        q: 'Ana construiu um triângulo equilátero de lado <strong>6 cm</strong>. Bia construiu um triângulo com ângulos <strong>60°, 60° e 60°</strong> e lado <strong>9 cm</strong>. Eles são:',
        alts: [
          'Congruentes (mesmo tamanho).',
          'Escalenos.',
          'Impossíveis de existir.',
          'Semelhantes (mesma forma, mas tamanhos diferentes — caso AAA).'
        ],
        correta: 3,
        res: 'Mesmos ângulos (AAA) garantem a mesma forma, mas lados diferentes mostram tamanhos diferentes.'
      }
    ]
  };

  // =========================================================================
  // 27. 8ef-l03-mod-53-54 — Existência de um triângulo (ant: Mód. 50–52)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l03-mod-53-54'] = {
    titulo: 'Existência de um triângulo',
    referencia: 'Livro 3 • Grupo 3 • Módulos 53 e 54',
    moduloAnterior: 'Módulos 50 a 52',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 50 a 52',
      titulo: 'O Essencial: Construção de Triângulos',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 50 a 52: Construção de triângulos',
        'Construção (LLL/LAL/ALA)',
        'Módulos 50 a 52',
        ['CASO LLL', 'Régua (base) + compasso', '(2 arcos acham o vértice C)'],
        ['CASOS LAL E ALA', 'Régua + transferidor', 'Determinam triângulo único'],
        ['ALERTA AAA', 'Apenas 3 ângulos NÃO', 'fixam o tamanho!'],
        ['RIGIDEZ', 'Treliças triangulares', 'evitam deformações']
      ),
      pontos: [
        'Construímos um triângulo único conhecendo <strong>LLL</strong> (régua e compasso), <strong>LAL</strong> ou <strong>ALA</strong> (com transferidor).',
        'Conhecer apenas os <strong>3 ângulos (AAA)</strong> <strong>não</strong> fixa o tamanho — é obrigatório ter pelo menos um lado.',
        'A unicidade do triângulo explica a <strong>rigidez estrutural</strong> em pontes, torres e telhados.'
      ]
    },
    abertura: [
      {
        id: 'm53-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 30,
        q: 'Na construção de um triângulo pelo caso <strong>LLL</strong>, o terceiro vértice <strong>C</strong> é encontrado na:',
        alts: ['Metade da régua.', 'Ponta do transferidor.', 'Interseção dos dois arcos do compasso.', 'Soma dos ângulos externos.'],
        correta: 2,
        res: 'O cruzamento dos arcos centrados em A e B marca a posição exata de C.'
      },
      {
        id: 'm53-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 30,
        q: 'Qual figura geométrica é famosa pela sua <strong>rigidez estrutural</strong> na engenharia?',
        alts: ['Quadrado', 'Triângulo', 'Pentágono', 'Hexágono'],
        correta: 1,
        res: 'Apenas o triângulo é intrinsecamente rígido a partir das medidas dos seus lados.'
      },
      {
        id: 'm53-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 30,
        q: 'Qual caso de construção exige <strong>um lado e os dois ângulos adjacentes</strong> a ele?',
        alts: ['ALA', 'LLL', 'LAL', 'AAA'],
        correta: 0,
        res: 'ALA significa Ângulo – Lado – Ângulo.'
      },
      {
        id: 'm53-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 30,
        q: 'O caso <strong>AAA</strong> (três ângulos conhecidos) determina um único triângulo?',
        alts: [
          'Sim, sempre.',
          'Sim, apenas se for retângulo.',
          'Não, porque não fixa o tamanho dos lados.',
          'Sim, desde que os ângulos somem 180°.'
        ],
        correta: 2,
        res: 'AAA determina infinitos triângulos semelhantes de tamanhos diferentes.'
      },
      {
        id: 'm53-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 30,
        q: 'Ao traçar um triângulo <strong>LAL</strong> com lados 4 cm e 6 cm e ângulo de 50°, onde fica o ângulo de 50°?',
        alts: [
          'Fora do triângulo.',
          'Oposto ao lado de 6 cm.',
          'Oposto ao lado de 4 cm.',
          'Compreendido exatamente entre os lados de 4 cm e 6 cm.'
        ],
        correta: 3,
        res: 'No caso LAL, o ângulo está sempre entre os dois lados informados.'
      },
      {
        id: 'm53-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 60,
        q: 'Se dois lados de um triângulo medem <strong>5 cm</strong> e <strong>5 cm</strong> e o ângulo entre eles é <strong>60°</strong>, o triângulo construído será:',
        alts: ['Retângulo', 'Equilátero (terceiro lado = 5 cm)', 'Escaleno', 'Obtusângulo'],
        correta: 1,
        res: 'Como os dois lados são iguais, os ângulos da base somam 120° e valem 60° cada → equilátero!'
      },
      {
        id: 'm53-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 60,
        q: 'Quantos lados no mínimo precisamos conhecer para travar a escala (o tamanho) de um triângulo?',
        alts: ['Pelo menos 1 lado.', 'No mínimo 3 lados.', 'Nenhum lado.', 'Apenas a soma dos externos.'],
        correta: 0,
        res: 'Os casos ALA, LAL e LLL têm sempre pelo menos 1 lado conhecido.'
      },
      {
        id: 'm53-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 50–52', tempo: 60,
        q: 'Em um triângulo <strong>ALA</strong> com <strong>Â = 30°</strong> e <strong>B̂ = 110°</strong>, o 3º ângulo <strong>Ĉ</strong> mede:',
        alts: ['50°', '60°', '70°', '40°'],
        correta: 3,
        res: '180° − (30° + 110°) = 40°.'
      }
    ],
    fechamento: [
      {
        id: 'm53-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 30,
        q: 'Pela <strong>desigualdade triangular</strong>, o maior lado de um triângulo deve ser sempre:',
        alts: [
          'Igual à soma dos outros dois.',
          'Maior que a soma dos outros dois.',
          'Estritamente menor que a soma dos outros dois.',
          'O dobro do menor lado.'
        ],
        correta: 2,
        res: 'Atalho prático: maior lado < soma dos outros dois (a < b + c).'
      },
      {
        id: 'm53-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 30,
        q: 'Com varetas de <strong>8 cm, 5 cm e 6 cm</strong>, é possível formar um triângulo?',
        svg: mkVaretas('Teste com varetas 8 cm, 5 cm e 6 cm fechando um triângulo', '8 cm', '5 cm', '6 cm', true, '5 + 6 = 11 &gt; 8'),
        alts: ['Sim, pois 8 < 5 + 6.', 'Não, pois 8 > 6.', 'Não, pois são números diferentes.', 'Sim, mas apenas um triângulo retângulo.'],
        correta: 0,
        res: 'O maior lado (8 cm) é menor que a soma dos outros dois (5 + 6 = 11 cm) — fecha!'
      },
      {
        id: 'm53-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 30,
        q: 'As medidas <strong>10 cm, 4 cm e 5 cm</strong> formam um triângulo?',
        svg: mkVaretas('Teste com varetas 10 cm, 4 cm e 5 cm que não fecham', '10 cm', '4 cm', '5 cm', false, '4 + 5 = 9 &lt; 10'),
        alts: ['Sim, perfeitamente.', 'Não, pois 4 + 5 = 9 < 10.', 'Sim, um triângulo isósceles.', 'Apenas se dobrarmos o lado 10.'],
        correta: 1,
        res: 'As duas varetas menores somam apenas 9 cm e não conseguem alcançar os extremos da base de 10 cm.'
      },
      {
        id: 'm53-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 30,
        q: 'O que acontece quando temos varetas de <strong>7 cm, 3 cm e 4 cm</strong> (em que <strong>3 + 4 = 7</strong>)?',
        alts: [
          'Forma um triângulo equilátero.',
          'Forma um triângulo retângulo.',
          'Forma um quadrado.',
          'Não forma triângulo: as varetas ficam deitadas sobre a base.'
        ],
        correta: 3,
        res: 'A desigualdade é estrita (<): se b + c = a, os três pontos ficam colineares (não fecha triângulo!).'
      },
      {
        id: 'm53-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 30,
        q: 'Conhecendo dois lados <strong>b</strong> e <strong>c</strong> de um triângulo, entre quais valores deve estar o 3º lado <strong>x</strong>?',
        alts: [
          '|b − c| < x < b + c',
          'b + c < x < 2b',
          '0 < x < b − c',
          'x = b + c'
        ],
        correta: 0,
        res: 'O terceiro lado fica sempre entre a diferença absoluta e a soma dos outros dois.'
      },
      {
        id: 'm53-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 30,
        q: 'Qual dos conjuntos abaixo <strong>permite</strong> construir um triângulo?',
        alts: ['2 cm, 3 cm e 6 cm', '5 cm, 5 cm e 10 cm', '6 cm, 7 cm e 8 cm', '1 cm, 4 cm e 9 cm'],
        correta: 2,
        res: 'Em 6, 7 e 8: maior lado 8 < 6 + 7 = 13 (único que satisfaz a desigualdade triangular!).'
      },
      {
        id: 'm53-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 60,
        q: 'Dois lados de um triângulo medem <strong>5 cm</strong> e <strong>9 cm</strong>. O intervalo possível para o terceiro lado <strong>x</strong> é:',
        alts: ['4 cm < x < 14 cm', '5 cm < x < 9 cm', '0 cm < x < 14 cm', '4 cm ≤ x ≤ 14 cm'],
        correta: 0,
        res: '|9 − 5| = 4 e 9 + 5 = 14 ⇒ 4 cm < x < 14 cm (estritamente menor e maior!).'
      },
      {
        id: 'm53-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 60,
        q: 'Um triângulo <strong>isósceles</strong> tem dois lados medindo <strong>4 cm</strong> e <strong>9 cm</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['17 cm', '13 cm', '22 cm', '26 cm'],
        correta: 2,
        res: 'O 3º lado não pode ser 4 (pois 4+4 = 8 < 9); deve ser 9. Perímetro = 9 + 9 + 4 = 22 cm.'
      },
      {
        id: 'm53-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 60,
        q: 'Por que basta testar apenas se o <strong>maior lado</strong> é menor que a soma dos outros dois?',
        alts: [
          'Na verdade, é preciso testar apenas o menor lado.',
          'Porque o maior lado sempre vale 10 cm.',
          'Porque os outros lados são sempre iguais.',
          'Porque as outras duas desigualdades são automaticamente verdadeiras.'
        ],
        correta: 3,
        res: 'Se a ≥ b ≥ c e a < b + c, então b < a + c e c < a + b já estão garantidas automaticamente.'
      },
      {
        id: 'm53-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 60,
        q: 'Dois lados medem <strong>6 cm</strong> e <strong>10 cm</strong>. Qual é o <strong>maior valor inteiro</strong> possível para o 3º lado?',
        alts: ['16 cm', '15 cm', '14 cm', '10 cm'],
        correta: 1,
        res: 'Como x < 6 + 10 = 16, o maior inteiro estritamente menor que 16 é 15 cm.'
      },
      {
        id: 'm53-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 90,
        q: 'Quantos valores <strong>inteiros</strong> diferentes pode assumir o 3º lado de um triângulo cujos outros lados medem <strong>5 cm</strong> e <strong>9 cm</strong>?',
        alts: ['8 valores', '10 valores', '11 valores', '9 valores'],
        correta: 3,
        res: '4 < x < 14 ⇒ x ∈ {5, 6, 7, 8, 9, 10, 11, 12, 13} — exatamente 9 valores inteiros.'
      },
      {
        id: 'm53-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 53–54', tempo: 90,
        q: 'Se os lados de um triângulo medem <strong>x</strong>, <strong>x + 2</strong> e <strong>10</strong> (com x inteiro), qual é o <strong>menor valor inteiro</strong> possível para x?',
        alts: ['4', '5', '6', '3'],
        correta: 1,
        res: 'Precisamos que x + (x + 2) > 10 ⇒ 2x > 8 ⇒ x > 4. Logo o menor inteiro é x = 5 (lados 5, 7 e 10).'
      }
    ]
  };

  // =========================================================================
  // 28. 8ef-l04-mod-55-56 — OPENER: Generalizações – A variável
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l04-mod-55-56'] = {
    titulo: 'Generalizações – A variável',
    referencia: 'Livro 4 • Grupo 4 • Módulos 55 e 56',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm55-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Na Matemática, qual é o papel de uma <strong>variável</strong> (como a letra <em>n</em> ou <em>x</em>)?',
        alts: [
          'Representar sempre o número 1.',
          'Substituir sinais de soma.',
          'Representar diferentes valores numéricos em uma mesma regra geral.',
          'Indicar apenas figuras geométricas.'
        ],
        correta: 2,
        res: 'A variável permite escrever uma única lei válida para infinitos casos numéricos.'
      },
      {
        id: 'm55-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Para qualquer número natural <strong>n</strong>, qual expressão representa sempre um <strong>número par</strong>?',
        alts: ['2n', '2n + 1', 'n + 2', 'n²'],
        correta: 0,
        res: 'Todo múltiplo de 2 tem a forma 2n (0, 2, 4, 6, …).'
      },
      {
        id: 'm55-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Para <strong>n ∈ ℕ*</strong> (n = 1, 2, 3, …), qual expressão gera todos os <strong>números ímpares</strong> (1, 3, 5, 7, …)?',
        alts: ['2n', '2n − 1', 'n − 1', '3n'],
        correta: 1,
        res: 'Testando: n=1 → 1; n=2 → 3; n=3 → 5; n=4 → 7.'
      },
      {
        id: 'm55-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Na fileira de quadrados com palitos abaixo, qual é a <strong>lei de formação</strong> para <strong>n</strong> quadrados?',
        svg: mkPalitos('Fileira de 4 quadrados ligados formados por palitos', 4, 'Quantos palitos para n quadrados?'),
        alts: ['4n', '3n', '3n + 1', '2n + 2'],
        correta: 2,
        res: 'Cresce de 3 em 3 (3n) e para n=1 dá 4 palitos (3·1 + 1 = 4) ⇒ P(n) = 3n + 1.'
      },
      {
        id: 'm55-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Qual é o <strong>6º termo</strong> da sequência definida por <strong>a<sub>n</sub> = 3n + 1</strong>?',
        alts: ['19', '18', '16', '21'],
        correta: 0,
        res: 'a₆ = 3 · 6 + 1 = 18 + 1 = 19.'
      },
      {
        id: 'm55-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Em uma sequência linear <strong>a<sub>n</sub> = r · n + b</strong>, o que indica a constante <strong>r</strong>?',
        alts: [
          'O primeiro termo da sequência.',
          'O número total de termos.',
          'A posição do último termo.',
          'A variação (acréscimo) constante de um termo para o seguinte.'
        ],
        correta: 3,
        res: 'O coeficiente r de n representa exatamente quanto a sequência aumenta (ou diminui) a cada passo.'
      },
      {
        id: 'm55-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Usando a lei da fileira de quadrados (<strong>P(n) = 3n + 1</strong>), quantos palitos são necessários para <strong>20 quadrados</strong>?',
        alts: ['60 palitos', '80 palitos', '61 palitos', '64 palitos'],
        correta: 2,
        res: 'P(20) = 3 · 20 + 1 = 60 + 1 = 61 palitos.'
      },
      {
        id: 'm55-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Determine a lei de formação da sequência <strong>5, 9, 13, 17, …</strong>:',
        alts: ['a<sub>n</sub> = 4n + 1', 'a<sub>n</sub> = 5n + 4', 'a<sub>n</sub> = 4n + 5', 'a<sub>n</sub> = 3n + 2'],
        correta: 0,
        res: 'Cresce de 4 em 4 (4n). Para n = 1: 4·1 + 1 = 5 ⇒ aₙ = 4n + 1.'
      },
      {
        id: 'm55-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Como representamos algebricamente <strong>“o dobro de um número somado ao seu sucessor”</strong>?',
        alts: ['2n + n', '2n + (n + 1)', 'n² + (n + 1)', '2(n + 1)'],
        correta: 1,
        res: 'Dobro: 2n. Sucessor: n + 1. Soma: 2n + (n + 1) = 3n + 1.'
      },
      {
        id: 'm55-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Se somarmos um número <strong>par (2n)</strong> com um número <strong>ímpar (2m − 1)</strong>, o resultado será:',
        alts: ['Sempre par.', 'Sempre múltiplo de 4.', 'Sempre 0.', 'Sempre ímpar.'],
        correta: 3,
        res: '2n + 2m − 1 = 2(n + m) − 1, que tem sempre a forma de número ímpar.'
      },
      {
        id: 'm55-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 90,
        q: 'Na sequência <strong>2, 5, 8, 11, …</strong>, qual é o <strong>15º termo</strong>?',
        alts: ['47', '44', '45', '42'],
        correta: 1,
        res: 'Cresce de 3 em 3; n=1 → 3·1 − 1 = 2 ⇒ aₙ = 3n − 1. Para n = 15: 3·15 − 1 = 44.'
      },
      {
        id: 'm55-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 90,
        q: 'Com <strong>100 palitos</strong> na fileira de quadrados (<strong>P(n) = 3n + 1</strong>), quantos quadrados completos podem ser montados?',
        alts: ['32 quadrados', '34 quadrados', '25 quadrados', '33 quadrados'],
        correta: 3,
        res: '3n + 1 = 100 ⇒ 3n = 99 ⇒ n = 33 quadrados exatos!'
      }
    ]
  };

  // =========================================================================
  // 29. 8ef-l04-mod-57-58 — Deduzindo fórmulas (ant: Mód. 55–56)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l04-mod-57-58'] = {
    titulo: 'Deduzindo fórmulas',
    referencia: 'Livro 4 • Grupo 4 • Módulos 57 e 58',
    moduloAnterior: 'Módulos 55 e 56',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 55 e 56',
      titulo: 'O Essencial: A Variável e Sequências',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 55 e 56: Generalizações – A variável',
        'A Variável e Padrões',
        'Módulos 55 e 56',
        ['VARIÁVEL', 'Letra representa qualquer', 'valor em uma regra geral'],
        ['PAR E ÍMPAR', 'Dobro/Par: 2n', 'Ímpar: 2n − 1'],
        ['TERMO GERAL', 'aₙ = r · n + b', '(r = acréscimo constante)'],
        ['EXEMPLO CLÁSSICO', '4, 7, 10, 13, ...', '⇒ aₙ = 3n + 1']
      ),
      pontos: [
        'A <strong>variável</strong> é uma letra que representa diferentes valores em uma mesma regra válida para infinitos casos.',
        'Linguagem algébrica básica: <strong>par = 2n</strong> e <strong>ímpar = 2n − 1</strong> (para n ∈ ℕ*).',
        'Em sequências com crescimento constante <strong>r</strong>, usamos <strong>a<sub>n</sub> = r · n + b</strong> (ex.: palitos <strong>3n + 1</strong>).'
      ]
    },
    abertura: [
      {
        id: 'm57-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Qual expressão representa sempre o <strong>triplo de um número n diminuído de 4</strong>?',
        alts: ['3n − 4', '3(n − 4)', 'n³ − 4', '3n + 4'],
        correta: 0,
        res: 'Primeiro o triplo (3n), depois subtrai 4: 3n − 4.'
      },
      {
        id: 'm57-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Na sequência <strong>a<sub>n</sub> = 2n + 5</strong>, quanto a sequência aumenta de um termo para o seguinte?',
        alts: ['5', '7', '2', '10'],
        correta: 2,
        res: 'O coeficiente de n é r = 2, portanto cresce de 2 em 2.'
      },
      {
        id: 'm57-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Qual é o <strong>1º termo</strong> da sequência <strong>a<sub>n</sub> = 5n − 2</strong>?',
        alts: ['5', '3', '7', '−2'],
        correta: 1,
        res: 'Para n = 1: 5 · 1 − 2 = 3.'
      },
      {
        id: 'm57-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'A expressão <strong>2n + 1</strong> (com n natural) representa sempre um número:',
        alts: ['Par', 'Múltiplo de 3', 'Negativo', 'Ímpar'],
        correta: 3,
        res: 'Um múltiplo de 2 somado a 1 é sempre ímpar.'
      },
      {
        id: 'm57-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Por que usamos letras na Matemática em vez de apenas exemplos numéricos?',
        alts: [
          'Para dificultar a leitura.',
          'Para expressar regras válidas para infinitos valores de uma só vez.',
          'Porque números não servem para somar.',
          'Apenas para desenhar polígonos.'
        ],
        correta: 1,
        res: 'Generalizar com variáveis captura o padrão para todos os casos.'
      },
      {
        id: 'm57-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 60,
        q: 'Qual é o <strong>10º termo</strong> da sequência <strong>4, 7, 10, 13, …</strong> (<strong>a<sub>n</sub> = 3n + 1</strong>)?',
        alts: ['31', '30', '34', '28'],
        correta: 0,
        res: 'a₁₀ = 3 · 10 + 1 = 31.'
      },
      {
        id: 'm57-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 60,
        q: 'A diferença entre um número <strong>n</strong> e seu <strong>antecessor (n − 1)</strong> é sempre igual a:',
        alts: ['0', '2', '−1', '1'],
        correta: 3,
        res: 'n − (n − 1) = n − n + 1 = 1.'
      },
      {
        id: 'm57-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 60,
        q: 'Qual expressão gera a sequência <strong>6, 11, 16, 21, …</strong>?',
        alts: ['a<sub>n</sub> = 6n − 1', 'a<sub>n</sub> = 5n + 6', 'a<sub>n</sub> = 5n + 1', 'a<sub>n</sub> = 4n + 2'],
        correta: 2,
        res: 'Cresce de 5 em 5 (5n) e para n=1 vale 6 (5·1 + 1 = 6) ⇒ aₙ = 5n + 1.'
      }
    ],
    fechamento: [
      {
        id: 'm57-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'O que é uma <strong>fórmula matemática</strong>?',
        alts: [
          'Uma igualdade algébrica que relaciona grandezas para qualquer dado de entrada.',
          'Um desenho feito com transferidor.',
          'Um número primo maior que 100.',
          'Uma lista de palavras.'
        ],
        correta: 0,
        res: 'Fórmulas sintetizam um cálculo geral relacionando duas ou mais grandezas.'
      },
      {
        id: 'm57-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Em um plano com <strong>taxa fixa F</strong> e <strong>custo unitário c</strong> por unidade <strong>x</strong>, qual fórmula expressa o custo total <strong>C(x)</strong>?',
        alts: ['C(x) = F · c + x', 'C(x) = F + c · x', 'C(x) = (F + c) · x', 'C(x) = F · x + c'],
        correta: 1,
        res: 'Separamos parte fixa + parte variável: C(x) = F + c · x.'
      },
      {
        id: 'm57-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Quais são as fórmulas do <strong>perímetro (P)</strong> e da <strong>área (A)</strong> de um retângulo de base <strong>b</strong> e altura <strong>h</strong>?',
        alts: [
          'P = b · h e A = 2b + 2h',
          'P = b + h e A = b · h',
          'P = 2b + 2h e A = b · h',
          'P = 4b e A = b²'
        ],
        correta: 2,
        res: 'Perímetro soma os 4 lados (2b + 2h) e área multiplica base por altura (b · h).'
      },
      {
        id: 'm57-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Um aplicativo cobra bandeirada de <strong>R$ 6,00</strong> mais <strong>R$ 2,50 por km</strong>. A fórmula do custo <strong>C</strong> para <strong>x</strong> quilômetros é:',
        svg: mkCardEq('Fórmula de tarifa: bandeirada fixa mais valor por km', 'Parte Fixa + Parte Variável', 'C = 6 + 2,5x', 'x = quilômetros percorridos', '#059669'),
        alts: ['C = 2,5 + 6x', 'C = 8,5x', 'C = 6 · 2,5x', 'C = 6 + 2,5x'],
        correta: 3,
        res: 'Taxa fixa = 6; custo variável = 2,5x ⇒ C = 6 + 2,5x.'
      },
      {
        id: 'm57-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Na tarifa <strong>C = 6 + 2,5x</strong>, quanto custa uma corrida de <strong>10 km</strong>?',
        alts: ['R$ 31,00', 'R$ 25,00', 'R$ 62,50', 'R$ 18,50'],
        correta: 0,
        res: 'C = 6 + 2,5 · 10 = 6 + 25 = R$ 31,00.'
      },
      {
        id: 'm57-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Na fórmula <strong>C = 15 + 0,80x</strong> (gráfica), o que significa o número <strong>15</strong>?',
        alts: [
          'O preço de cada folheto.',
          'O valor fixo cobrado mesmo antes de imprimir folhetos (taxa da arte).',
          'A quantidade máxima de folhetos.',
          'O desconto de 15%.'
        ],
        correta: 1,
        res: 'Para x = 0, C = 15 — trata-se da taxa fixa inicial.'
      },
      {
        id: 'm57-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Uma gráfica cobra <strong>R$ 15,00</strong> pela arte mais <strong>R$ 0,80</strong> por folheto. Quanto custam <strong>50 folhetos</strong>?',
        alts: ['R$ 40,00', 'R$ 65,00', 'R$ 55,00', 'R$ 45,00'],
        correta: 2,
        res: 'C = 15 + 0,80 · 50 = 15 + 40 = R$ 55,00.'
      },
      {
        id: 'm57-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Um vendedor ganha salário fixo de <strong>R$ 1 200,00</strong> mais <strong>R$ 50,00</strong> por venda. Se fizer <strong>8 vendas</strong> no mês, receberá:',
        alts: ['R$ 1 600,00', 'R$ 1 258,00', 'R$ 1 400,00', 'R$ 1 650,00'],
        correta: 0,
        res: 'S = 1 200 + 50 · 8 = 1 200 + 400 = R$ 1 600,00.'
      },
      {
        id: 'm57-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'O que chamamos de <strong>calcular o valor numérico</strong> de uma fórmula?',
        alts: [
          'Apagar todas as letras.',
          'Trocar os sinais de + por −.',
          'Substituir as variáveis por números dados e efetuar as operações.',
          'Desenhar o gráfico sem fazer contas.'
        ],
        correta: 2,
        res: 'Valor numérico é o resultado obtido ao substituir as variáveis pelos valores conhecidos.'
      },
      {
        id: 'm57-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Se uma fórmula de perímetro de quadrado é <strong>P = 4L</strong>, qual é a fórmula inversa para descobrir o <strong>lado L</strong> a partir do perímetro?',
        alts: [
          'L = 4P',
          'L = P − 4',
          'L = P + 4',
          'L = ' + F('P', '4')
        ],
        correta: 3,
        res: 'Dividindo os dois lados por 4: L = P ÷ 4.'
      },
      {
        id: 'm57-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 90,
        q: 'Na gráfica (<strong>C = 15 + 0,80x</strong>), um cliente pagou exatamente <strong>R$ 79,00</strong>. Quantos folhetos foram impressos?',
        alts: ['90 folhetos', '64 folhetos', '75 folhetos', '80 folhetos'],
        correta: 3,
        res: '15 + 0,80x = 79 ⇒ 0,80x = 64 ⇒ x = 64 ÷ 0,80 = 80 folhetos.'
      },
      {
        id: 'm57-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 90,
        q: 'Um estacionamento cobra <strong>R$ 8,00</strong> pela 1ª hora e <strong>R$ 4,00</strong> por hora adicional. Para <strong>h ≥ 1</strong> horas totais, a fórmula correta do valor <strong>V</strong> é:',
        alts: ['V = 8 + 4h', 'V = 4 + 4h', 'V = 12h', 'V = 8h − 4'],
        correta: 1,
        res: 'V = 8 + 4(h − 1) = 8 + 4h − 4 = 4 + 4h. Teste: h = 1 → 8; h = 2 → 12; h = 3 → 16.'
      }
    ]
  };

  // =========================================================================
  // 30. 8ef-l04-mod-59-60 — Propriedades, regularidades e escalas (ant: 57–58)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l04-mod-59-60'] = {
    titulo: 'Propriedades e regularidades, grandezas e medidas',
    referencia: 'Livro 4 • Grupo 4 • Módulos 59 e 60',
    moduloAnterior: 'Módulos 57 e 58',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 57 e 58',
      titulo: 'O Essencial: Deduzindo Fórmulas',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 57 e 58: Deduzindo fórmulas',
        'Deduzindo Fórmulas',
        'Módulos 57 e 58',
        ['MODELAGEM', 'Traduz situações em', 'igualdades algébricas'],
        ['GEOMETRIA', 'P = 2b + 2h', 'A = b · h'],
        ['TARIFAS / CUSTOS', 'C(x) = F + c · x', '(fixo + variável)'],
        ['VALOR NUMÉRICO', 'Substituir a variável', 'e efetuar as contas']
      ),
      pontos: [
        'Uma <strong>fórmula</strong> relaciona duas ou mais grandezas por meio de uma igualdade algébrica.',
        'Situações cotidianas e tarifas seguem o modelo <strong>C(x) = F + c · x</strong> (parte fixa + parte variável).',
        'Calcular o <strong>valor numérico</strong> significa substituir a variável pelo valor dado e resolver a expressão.'
      ]
    },
    abertura: [
      {
        id: 'm59-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Qual fórmula representa o <strong>perímetro</strong> de um quadrado de lado <strong>L</strong>?',
        alts: ['P = L²', 'P = 4L', 'P = 2L', 'P = L + 4'],
        correta: 1,
        res: 'Um quadrado tem 4 lados iguais: P = L + L + L + L = 4L.'
      },
      {
        id: 'm59-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Na fórmula <strong>C = 10 + 3x</strong>, se <strong>x = 0</strong>, qual é o valor de <strong>C</strong>?',
        alts: ['0', '3', '13', '10'],
        correta: 3,
        res: '10 + 3 · 0 = 10 (a taxa fixa inicial).'
      },
      {
        id: 'm59-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Um retângulo tem base <strong>b = 8 cm</strong> e altura <strong>h = 5 cm</strong>. Usando <strong>P = 2b + 2h</strong>, o perímetro é:',
        alts: ['26 cm', '13 cm', '40 cm', '21 cm'],
        correta: 0,
        res: '2(8) + 2(5) = 16 + 10 = 26 cm.'
      },
      {
        id: 'm59-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'A fórmula da <strong>área</strong> de um quadrado de lado <strong>L</strong> é:',
        alts: ['A = 4L', 'A = 2L', 'A = L²', 'A = L ÷ 2'],
        correta: 2,
        res: 'A = base × altura = L · L = L².'
      },
      {
        id: 'm59-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Um plano de celular cobra <strong>R$ 30,00 fixos + R$ 2,00 por GB extra</strong>. A fórmula para <strong>g</strong> GB extras é:',
        alts: ['C = 30g + 2', 'C = 30 + 2g', 'C = 32g', 'C = 30 − 2g'],
        correta: 1,
        res: 'Taxa fixa 30 mais variável 2g: C = 30 + 2g.'
      },
      {
        id: 'm59-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 60,
        q: 'Usando <strong>C = 30 + 2g</strong>, qual é o valor da conta para <strong>7 GB extras</strong>?',
        alts: ['R$ 37,00', 'R$ 51,00', 'R$ 44,00', 'R$ 42,00'],
        correta: 2,
        res: 'C = 30 + 2 · 7 = 30 + 14 = R$ 44,00.'
      },
      {
        id: 'm59-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 60,
        q: 'Se <strong>A = b · h</strong> vale <strong>48 cm²</strong> e <strong>b = 6 cm</strong>, quanto mede a altura <strong>h</strong>?',
        alts: ['8 cm', '42 cm', '6 cm', '12 cm'],
        correta: 0,
        res: 'h = A ÷ b = 48 ÷ 6 = 8 cm.'
      },
      {
        id: 'm59-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 60,
        q: 'Se a fórmula <strong>P = 4L</strong> resulta em <strong>P = 36 m</strong>, o lado <strong>L</strong> do quadrado mede:',
        alts: ['18 m', '12 m', '6 m', '9 m'],
        correta: 3,
        res: 'L = 36 ÷ 4 = 9 m.'
      }
    ],
    fechamento: [
      {
        id: 'm59-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 30,
        q: 'Ao multiplicar todas as dimensões lineares de uma figura por um fator <strong>k</strong>, a <strong>área</strong> fica multiplicada por:',
        alts: ['k', '2k', 'k²', 'k³'],
        correta: 2,
        res: 'Perímetro × k • Área × k² • Volume × k³.'
      },
      {
        id: 'm59-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 30,
        q: 'Se <strong>dobrarmos</strong> o lado de um quadrado (<strong>k = 2</strong>), o que acontece com o <strong>perímetro</strong> e com a <strong>área</strong>?',
        svg: mkEscala('Quadrado de lado L ampliado por fator 2 para lado 2L', '2', 'Lado L', 'Lado 2L', 'P × 2 • A × 4'),
        alts: [
          'Perímetro dobra e área quadruplica.',
          'Ambos dobram.',
          'Perímetro quadruplica e área dobra.',
          'Perímetro dobra e área fica 8 vezes maior.'
        ],
        correta: 0,
        res: 'Para k = 2: perímetro multiplica por 2 e área multiplica por 2² = 4!'
      },
      {
        id: 'm59-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 30,
        q: 'Ao dobrar todas as arestas de um <strong>cubo</strong> (<strong>k = 2</strong>), seu <strong>volume</strong> fica multiplicado por:',
        alts: ['2', '4', '6', '8'],
        correta: 3,
        res: 'Volume é grandeza tridimensional: multiplica por k³ = 2³ = 8.'
      },
      {
        id: 'm59-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 30,
        q: 'A soma de <strong>três números inteiros consecutivos</strong> <strong>n + (n + 1) + (n + 2)</strong> é igual a:',
        alts: ['3n + 1', '3n + 3 = 3(n + 1)', 'n³ + 3', '3n + 2'],
        correta: 1,
        res: 'Agrupando: n + n + n + 1 + 2 = 3n + 3 = 3(n + 1), sempre múltiplo de 3!'
      },
      {
        id: 'm59-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 30,
        q: 'Como provamos que a soma de três inteiros consecutivos é <strong>sempre múltipla de 3</strong>?',
        alts: [
          'Testando apenas 1 + 2 + 3 = 6.',
          'Escrevendo com variável e fatorando: 3(n + 1).',
          'Dividindo por 2.',
          'Não é possível provar para todos.'
        ],
        correta: 1,
        res: 'Exemplos mostram casos isolados; a álgebra 3(n + 1) demonstra a propriedade para todos os inteiros.'
      },
      {
        id: 'm59-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 30,
        q: 'Um terreno quadrado de lado <strong>L</strong> tem suas dimensões <strong>triplicadas</strong> (<strong>3L</strong>). A nova área é quantas vezes a original?',
        alts: ['3 vezes', '6 vezes', '9 vezes', '27 vezes'],
        correta: 2,
        res: '(3L)² = 9L² = 9 · A (k² = 3² = 9).'
      },
      {
        id: 'm59-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 60,
        q: 'A aresta de um reservatório cúbico é <strong>triplicada</strong> (<strong>k = 3</strong>). Sua capacidade (<strong>volume</strong>) fica multiplicada por:',
        alts: ['9', '27', '6', '12'],
        correta: 1,
        res: 'V\' = (3a)³ = 27a³ = 27 · V (k³ = 3³ = 27).'
      },
      {
        id: 'm59-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 60,
        q: 'Um jardim quadrado de <strong>5 m × 5 m</strong> (área = <strong>25 m²</strong>) será ampliado com fator <strong>k = 4</strong>. Qual será a nova área?',
        alts: ['400 m²', '100 m²', '200 m²', '625 m²'],
        correta: 0,
        res: 'A\' = k² · A = 4² · 25 = 16 · 25 = 400 m².'
      },
      {
        id: 'm59-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 60,
        q: 'Qual é o resultado algébrico da soma de <strong>dois números pares consecutivos</strong>: <strong>2n + (2n + 2)</strong>?',
        alts: ['4n', '2n + 2', '4n + 2', '4n + 4'],
        correta: 2,
        res: '2n + 2n + 2 = 4n + 2 (sempre par e nunca múltiplo de 4!).'
      },
      {
        id: 'm59-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 60,
        q: 'Ao multiplicar as dimensões de um retângulo por <strong>k = 3</strong>, a razão entre o <strong>novo perímetro</strong> e o <strong>perímetro original</strong> é:',
        alts: ['9', '6', '1', '3'],
        correta: 3,
        res: 'Perímetro é grandeza linear (1D), portanto P\' ÷ P = k = 3.'
      },
      {
        id: 'm59-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 90,
        q: 'A soma de <strong>dois ímpares consecutivos</strong> é <strong>(2n + 1) + (2n + 3)</strong>. Simplificando, provamos que essa soma é sempre múltipla de:',
        alts: ['4', '3', '5', '6'],
        correta: 0,
        res: '(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1), portanto sempre múltipla de 4!'
      },
      {
        id: 'm59-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59–60', tempo: 90,
        q: 'A área de um quadrado foi ampliada e passou a ser <strong>25 vezes maior</strong> que a original. Por qual fator <strong>k</strong> o lado desse quadrado foi multiplicado?',
        alts: ['25', '12,5', '625', '5'],
        correta: 3,
        res: 'Como a área multiplica por k²: k² = 25 ⇒ k = 5.'
      }
    ]
  };

  // =========================================================================
  // 31. 8ef-l04-mod-61-62 — OPENER: Diagonais dos polígonos
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l04-mod-61-62'] = {
    titulo: 'Diagonais dos polígonos',
    referencia: 'Livro 4 • Grupo 4 • Módulos 61 e 62',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm61-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 30,
        q: 'O que é uma <strong>diagonal</strong> de um polígono convexo?',
        alts: [
          'Um segmento que liga dois vértices consecutivos.',
          'Um segmento que liga dois vértices não consecutivos.',
          'A soma de todos os lados.',
          'Qualquer ângulo interno.'
        ],
        correta: 1,
        res: 'Diagonal liga dois vértices que não são vizinhos (não formam lado do polígono).'
      },
      {
        id: 'm61-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 30,
        q: 'De um <strong>único vértice</strong> de um polígono convexo de <strong>n</strong> lados, quantas diagonais partem?',
        alts: ['n', 'n − 2', 'n − 3', 'n − 1'],
        correta: 2,
        res: 'Excluímos o próprio vértice e seus 2 vizinhos consecutivos: d₁ = n − 3.'
      },
      {
        id: 'm61-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 30,
        q: 'Por que o <strong>triângulo</strong> (<strong>n = 3</strong>) não possui nenhuma diagonal?',
        alts: [
          'Porque d₁ = 3 − 3 = 0: todos os vértices são vizinhos entre si.',
          'Porque seus lados são curvos.',
          'Porque a soma interna é 180°.',
          'Porque tem apenas ângulos agudos.'
        ],
        correta: 0,
        res: 'No triângulo, qualquer par de vértices já forma um lado — não existem vértices não consecutivos.'
      },
      {
        id: 'm61-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 30,
        q: 'Na fórmula geral do total de diagonais <strong>d = ' + F('n · (n − 3)', '2') + '</strong>, por que <strong>dividimos por 2</strong>?',
        alts: [
          'Porque metade dos vértices não tem diagonais.',
          'Porque todo polígono tem número par de lados.',
          'Porque só contamos diagonais maiores.',
          'Porque cada diagonal liga 2 vértices e foi contada duas vezes.'
        ],
        correta: 3,
        res: 'A diagonal AC é a mesma que CA; dividindo por 2 evitamos a contagem dupla.'
      },
      {
        id: 'm61-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 30,
        q: 'Observe o <strong>hexágono</strong> (<strong>n = 6</strong>) com as diagonais partindo de um único vértice. Quantas diagonais ele tem <strong>ao todo</strong>?',
        svg: mkPoligono('Hexágono com as 3 diagonais partindo de um único vértice', 6, 'Hexágono (n = 6)', ['d₁ = 6 − 3 = 3', 'Total d = ?'], 'v1'),
        alts: ['9 diagonais', '6 diagonais', '12 diagonais', '18 diagonais'],
        correta: 0,
        res: 'd = 6 · (6 − 3) / 2 = 6 · 3 / 2 = 18 / 2 = 9 diagonais.'
      },
      {
        id: 'm61-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 30,
        q: 'Quantas diagonais possui, ao todo, um <strong>pentágono convexo</strong> (<strong>n = 5</strong>)?',
        svg: mkPoligono('Pentágono convexo com todas as suas diagonais formando uma estrela', 5, 'Pentágono (n = 5)', ['d₁ = 5 − 3 = 2', 'Total d = 5·2 ÷ 2'], 'todas'),
        alts: ['2 diagonais', '10 diagonais', '5 diagonais', '4 diagonais'],
        correta: 2,
        res: 'd = 5 · (5 − 3) / 2 = 5 · 2 / 2 = 5 diagonais.'
      },
      {
        id: 'm61-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 60,
        q: 'Em um <strong>octógono convexo</strong> (<strong>n = 8</strong>), quantas diagonais partem de 1 vértice e quantas existem ao todo?',
        alts: ['4 por vértice e 16 no total', '5 por vértice e 40 no total', '6 por vértice e 24 no total', '5 por vértice e 20 no total'],
        correta: 3,
        res: 'd₁ = 8 − 3 = 5 por vértice. Total: d = 8 · 5 / 2 = 20 diagonais.'
      },
      {
        id: 'm61-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 60,
        q: 'Quantas diagonais possui um <strong>decágono convexo</strong> (<strong>n = 10</strong>)?',
        alts: ['35 diagonais', '70 diagonais', '27 diagonais', '40 diagonais'],
        correta: 0,
        res: 'd = 10 · (10 − 3) / 2 = 10 · 7 / 2 = 35 diagonais.'
      },
      {
        id: 'm61-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 60,
        q: 'Qual é o único polígono convexo cujo <strong>número total de diagonais é igual ao número de lados</strong> (<strong>d = n</strong>)?',
        alts: ['Quadrilátero (n = 4)', 'Hexágono (n = 6)', 'Pentágono (n = 5)', 'Octógono (n = 8)'],
        correta: 2,
        res: 'n(n − 3)/2 = n ⇒ n − 3 = 2 ⇒ n = 5 (pentágono: 5 lados e 5 diagonais!).'
      },
      {
        id: 'm61-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 60,
        q: 'Ao aumentar o número de lados de um polígono de <strong>n = 4</strong> para <strong>n = 5</strong>, quantas diagonais <strong>a mais</strong> ele ganha?',
        alts: ['1 diagonal', '3 diagonais', '2 diagonais', '5 diagonais'],
        correta: 1,
        res: 'Quadrilátero tem 2 diagonais; pentágono tem 5 diagonais. Aumento: 5 − 2 = 3 diagonais.'
      },
      {
        id: 'm61-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 90,
        q: 'De cada vértice de um polígono convexo partem exatamente <strong>9 diagonais</strong>. Qual é o polígono e quantas diagonais ele tem ao todo?',
        alts: ['Eneágono • 27 diagonais', 'Dodecágono • 54 diagonais', 'Dodecágono • 108 diagonais', 'Undecágono • 44 diagonais'],
        correta: 1,
        res: 'n − 3 = 9 ⇒ n = 12 (dodecágono). Total: d = 12 · 9 / 2 = 54 diagonais.'
      },
      {
        id: 'm61-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 61–62', tempo: 90,
        q: 'Um polígono convexo possui exatamente <strong>14 diagonais</strong> no total. Quantos lados ele tem?',
        alts: ['9 lados (eneágono)', '8 lados (octógono)', '6 lados (hexágono)', '7 lados (heptágono)'],
        correta: 3,
        res: 'n(n − 3)/2 = 14 ⇒ n(n − 3) = 28. Testando n = 7: 7 · 4 = 28 ⇒ heptágono!'
      }
    ]
  };
})();
