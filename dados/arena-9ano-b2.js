/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (9º Ano • Coleção Infinito 2027)
   Bloco 2 (índices 16..31): Livro 3 (Mód. 37–54), Livro 4 (Mód. 55–68)
   16 módulos: 5 openers (12q) + 11 regulares (revisaoSlide + 8q + 12q) = 280q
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
      '<rect x="326" y="96" width="208" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="130" text-anchor="middle" font-family="' + FONT + '" font-size="15.5" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="156" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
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

  // Cartão algébrico / fórmula (420 x 144)
  function mkCardEq(aria, titulo, eq, rodape, cor) {
    var bd = cor || '#2563eb';
    return svgWrap(420, 144, aria,
      '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + bd + '">' + titulo + '</text>' +
      '<rect x="24" y="38" width="372" height="64" rx="10" fill="#ffffff" stroke="' + bd + '" stroke-width="2"/>' +
      '<text x="210" y="76" text-anchor="middle" font-family="' + MONO + '" font-size="15.5" font-weight="800" fill="#0f172a">' + eq + '</text>' +
      '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#475569">' + rodape + '</text>'
    );
  }

  // Segmento dividido em partes iguais (420 x 144)
  function mkSegmentos(aria, n1, n2, lA, lB, lC, nota) {
    var total = n1 + n2;
    var x0 = 42, w = 238, y = 76;
    var step = w / total;
    var xB = x0 + n1 * step;
    var s =
      '<text x="161" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e3a8a">' + nota + '</text>' +
      '<line x1="' + x0 + '" y1="' + y + '" x2="' + xB.toFixed(1) + '" y2="' + y + '" stroke="#2563eb" stroke-width="5"/>' +
      '<line x1="' + xB.toFixed(1) + '" y1="' + y + '" x2="' + (x0 + w) + '" y2="' + y + '" stroke="#7c3aed" stroke-width="5"/>';
    for (var i = 0; i <= total; i++) {
      var tx = x0 + i * step;
      s += '<line x1="' + tx.toFixed(1) + '" y1="' + (y - 9) + '" x2="' + tx.toFixed(1) + '" y2="' + (y + 9) + '" stroke="#0f172a" stroke-width="1.8"/>';
    }
    s +=
      '<circle cx="' + x0 + '" cy="' + y + '" r="4.5" fill="#1d4ed8"/>' +
      '<circle cx="' + xB.toFixed(1) + '" cy="' + y + '" r="4.5" fill="#dc2626"/>' +
      '<circle cx="' + (x0 + w) + '" cy="' + y + '" r="4.5" fill="#6d28d9"/>' +
      '<text x="' + x0 + '" y="' + (y + 26) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#1d4ed8">' + lA + '</text>' +
      '<text x="' + xB.toFixed(1) + '" y="' + (y + 26) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#dc2626">' + lB + '</text>' +
      '<text x="' + (x0 + w) + '" y="' + (y + 26) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#6d28d9">' + lC + '</text>' +
      '<text x="' + ((x0 + xB) / 2).toFixed(1) + '" y="' + (y - 18) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1d4ed8">' + n1 + ' u</text>' +
      '<text x="' + ((xB + x0 + w) / 2).toFixed(1) + '" y="' + (y - 18) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#6d28d9">' + n2 + ' u</text>' +
      '<rect x="296" y="42" width="106" height="60" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<text x="349" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#1e3a8a">Total AC</text>' +
      '<text x="349" y="88" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#0f172a">' + total + ' partes</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Comparação de dois retângulos (420 x 144)
  function mkRetangulos(aria, w1, h1, w2, h2, l1, l2, nota, cor2) {
    var bd2 = cor2 || '#16a34a';
    var fl2 = bd2 === '#dc2626' ? '#fee2e2' : '#dcfce7';
    var s =
      '<rect x="34" y="' + (102 - h1) + '" width="' + w1 + '" height="' + h1 + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="' + (34 + w1 / 2) + '" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">' + l1[0] + '</text>' +
      '<text x="' + (28) + '" y="' + (106 - h1 / 2) + '" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">' + l1[1] + '</text>' +
      '<rect x="148" y="' + (102 - h2) + '" width="' + w2 + '" height="' + h2 + '" fill="' + fl2 + '" stroke="' + bd2 + '" stroke-width="2.2"/>' +
      '<text x="' + (148 + w2 / 2) + '" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + bd2 + '">' + l2[0] + '</text>' +
      '<text x="142" y="' + (106 - h2 / 2) + '" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + bd2 + '">' + l2[1] + '</text>' +
      '<rect x="278" y="42" width="124" height="60" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<text x="340" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#1e3a8a">' + nota[0] + '</text>' +
      '<text x="340" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#334155">' + nota[1] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Plano cartesiano compacto com pontos/triângulo para isometrias (420 x 144)
  function mkPlanoIso(aria, pA, pB, eixo, nota) {
    var cx = 140, cy = 72, sc = 12;
    var s = '<rect x="56" y="16" width="168" height="112" rx="6" fill="#ffffff" stroke="#cbd5e1"/>';
    for (var i = -5; i <= 5; i++) {
      s += '<line x1="' + (cx + i * sc) + '" y1="16" x2="' + (cx + i * sc) + '" y2="128" stroke="#f1f5f9" stroke-width="1"/>';
    }
    for (var j = -4; j <= 4; j++) {
      s += '<line x1="56" y1="' + (cy + j * sc) + '" x2="224" y2="' + (cy + j * sc) + '" stroke="#f1f5f9" stroke-width="1"/>';
    }
    s += '<line x1="56" y1="' + cy + '" x2="224" y2="' + cy + '" stroke="' + (eixo === 'x' ? '#dc2626' : '#334155') + '" stroke-width="' + (eixo === 'x' ? 2.4 : 1.5) + '"/>';
    s += '<line x1="' + cx + '" y1="16" x2="' + cx + '" y2="128" stroke="' + (eixo === 'y' ? '#dc2626' : '#334155') + '" stroke-width="' + (eixo === 'y' ? 2.4 : 1.5) + '"/>';
    var ax = cx + pA[0] * sc, ay = cy - pA[1] * sc;
    var bx = cx + pB[0] * sc, by = cy - pB[1] * sc;
    s += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>';
    s += '<circle cx="' + ax + '" cy="' + ay + '" r="5" fill="#2563eb"/>';
    s += '<text x="' + ax + '" y="' + (ay - 9) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#1d4ed8">' + pA[2] + '</text>';
    s += '<circle cx="' + bx + '" cy="' + by + '" r="5" fill="#7c3aed"/>';
    s += '<text x="' + bx + '" y="' + (by - 9) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#6d28d9">' + pB[2] + '</text>';
    s += '<rect x="246" y="38" width="154" height="68" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
    s += '<text x="323" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">' + nota[0] + '</text>';
    s += '<text x="323" y="84" text-anchor="middle" font-family="' + MONO + '" font-size="11.2" font-weight="700" fill="#334155">' + nota[1] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Esquema de homotetia direta ou inversa (420 x 144)
  function mkHomotetia(aria, kTxt, direta, nota) {
    var s;
    if (direta) {
      s =
        '<line x1="36" y1="98" x2="246" y2="30" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="36" y1="98" x2="246" y2="98" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<polygon points="94,98 134,98 114,72" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<polygon points="158,98 238,98 198,46" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="2"/>' +
        '<circle cx="36" cy="98" r="4.5" fill="#dc2626"/>' +
        '<text x="36" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#dc2626">O</text>' +
        '<text x="114" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">ΔABC</text>' +
        '<text x="198" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#15803d">ΔA\'B\'C\'</text>';
    } else {
      s =
        '<line x1="38" y1="106" x2="246" y2="34" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="38" y1="42" x2="246" y2="98" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<polygon points="172,56 226,44 218,88" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<polygon points="108,82 64,96 72,58" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
        '<circle cx="142" cy="70" r="4.5" fill="#dc2626"/>' +
        '<text x="142" y="90" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#dc2626">O</text>' +
        '<text x="205" y="106" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">Original</text>' +
        '<text x="82" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#6d28d9">Imagem</text>';
    }
    s += '<rect x="266" y="40" width="136" height="64" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>';
    s += '<text x="334" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#92400e">' + kTxt + '</text>';
    s += '<text x="334" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Dois triângulos semelhantes lado a lado (420 x 144)
  function mkTriSem(aria, l1, l2, aTxt, nota) {
    var s =
      '<polygon points="28,104 98,104 62,56" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="63" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">' + l1[0] + '</text>' +
      '<text x="36" y="76" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">' + l1[1] + '</text>' +
      '<text x="88" y="76" text-anchor="start" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">' + l1[2] + '</text>' +
      '<text x="62" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="900" fill="#dc2626">' + aTxt[0] + '</text>' +
      '<text x="122" y="82" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#64748b">∼</text>' +
      '<polygon points="142,104 252,104 196,28" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
      '<text x="197" y="119" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#15803d">' + l2[0] + '</text>' +
      '<text x="160" y="64" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#15803d">' + l2[1] + '</text>' +
      '<text x="234" y="64" text-anchor="start" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#15803d">' + l2[2] + '</text>' +
      '<text x="196" y="56" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="900" fill="#dc2626">' + aTxt[1] + '</text>' +
      '<rect x="278" y="42" width="124" height="60" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
      '<text x="340" y="66" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#166534">' + nota[0] + '</text>' +
      '<text x="340" y="88" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="700" fill="#334155">' + nota[1] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Triângulo com segmento interno paralelo à base (420 x 144)
  function mkTriParalela(aria, top, base, mn, esq1, esq2, dir1, dir2, nota) {
    var s =
      '<polygon points="140,22 46,114 234,114" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<line x1="88" y1="73" x2="192" y2="73" stroke="#dc2626" stroke-width="2.5"/>' +
      '<text x="140" y="16" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">' + top + '</text>' +
      '<text x="140" y="67" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#dc2626">' + mn + '</text>' +
      '<text x="140" y="129" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">' + base + '</text>' +
      '<text x="108" y="48" text-anchor="end" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#334155">' + esq1 + '</text>' +
      '<text x="61" y="96" text-anchor="end" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#334155">' + esq2 + '</text>' +
      '<text x="172" y="48" text-anchor="start" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#334155">' + dir1 + '</text>' +
      '<text x="219" y="96" text-anchor="start" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#334155">' + dir2 + '</text>' +
      '<rect x="272" y="40" width="132" height="64" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>' +
      '<text x="338" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#991b1b">' + nota[0] + '</text>' +
      '<text x="338" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="700" fill="#334155">' + nota[1] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Feixe de 3 retas paralelas cortadas por 2 transversais (Teorema de Tales)
  function mkTales(aria, s1, s2, t1, t2, nota) {
    var s =
      '<line x1="28" y1="30" x2="254" y2="30" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="28" y1="74" x2="254" y2="74" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="28" y1="118" x2="254" y2="118" stroke="#0f172a" stroke-width="2.2"/>' +
      '<text x="19" y="34" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#475569">a</text>' +
      '<text x="19" y="78" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#475569">b</text>' +
      '<text x="19" y="122" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#475569">c</text>' +
      '<line x1="66" y1="16" x2="108" y2="132" stroke="#2563eb" stroke-width="2.4"/>' +
      '<line x1="164" y1="16" x2="226" y2="132" stroke="#7c3aed" stroke-width="2.4"/>' +
      '<text x="68" y="56" text-anchor="end" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">' + s1 + '</text>' +
      '<text x="84" y="100" text-anchor="end" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">' + s2 + '</text>' +
      '<text x="200" y="56" text-anchor="start" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#6d28d9">' + t1 + '</text>' +
      '<text x="220" y="100" text-anchor="start" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#6d28d9">' + t2 + '</text>' +
      '<rect x="274" y="40" width="128" height="64" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<text x="338" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">a // b // c</text>' +
      '<text x="338" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Feixe de paralelas com ângulos e segmentos (420 x 144)
  function mkTalesAng(aria, ang1, ang2, seg1, seg2, nota) {
    var s =
      '<line x1="26" y1="36" x2="256" y2="36" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="26" y1="78" x2="256" y2="78" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="26" y1="118" x2="256" y2="118" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="60" y1="20" x2="112" y2="132" stroke="#2563eb" stroke-width="2.4"/>' +
      '<line x1="168" y1="20" x2="218" y2="132" stroke="#059669" stroke-width="2.4"/>' +
      '<text x="88" y="30" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="900" fill="#dc2626">' + ang1 + '</text>' +
      '<text x="112" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="900" fill="#7c3aed">' + ang2 + '</text>' +
      '<text x="174" y="61" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#047857">' + seg1 + '</text>' +
      '<text x="192" y="102" text-anchor="end" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#047857">' + seg2 + '</text>' +
      '<rect x="272" y="40" width="130" height="64" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>' +
      '<text x="337" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="900" fill="#166534">r // s // t</text>' +
      '<text x="337" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Grade 2x2 de área para produtos notáveis e fatoração (420 x 144)
  function mkArea2x2(aria, l1, l2, c1, c2, g) {
    var s =
      '<text x="150" y="24" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + c1 + '</text>' +
      '<text x="274" y="24" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + c2 + '</text>' +
      '<text x="80" y="59" text-anchor="end" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#7c3aed">' + l1 + '</text>' +
      '<text x="80" y="103" text-anchor="end" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#7c3aed">' + l2 + '</text>' +
      '<rect x="90" y="34" width="120" height="42" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
      '<rect x="212" y="34" width="124" height="42" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>' +
      '<rect x="90" y="78" width="120" height="42" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>' +
      '<rect x="212" y="78" width="124" height="42" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>' +
      '<text x="150" y="60" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1e3a8a">' + g[0] + '</text>' +
      '<text x="274" y="60" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#92400e">' + g[1] + '</text>' +
      '<text x="150" y="104" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#92400e">' + g[2] + '</text>' +
      '<text x="274" y="104" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#166534">' + g[3] + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Mosaico 3x3 para (a + b + c)² (420 x 144)
  function mkArea3x3(aria, a, b, c, nota) {
    var xs = [54, 118, 166], ws = [64, 48, 36];
    var ys = [26, 62, 92], hs = [36, 30, 26];
    var lb = [a, b, c];
    var colors = ['#dbeafe', '#dcfce7', '#fef3c7'];
    var s = '';
    for (var r = 0; r < 3; r++) {
      for (var k = 0; k < 3; k++) {
        var fill = r === k ? colors[r] : '#f1f5f9';
        var txt = r === k ? lb[r] + '²' : lb[r] + lb[k];
        s += '<rect x="' + xs[k] + '" y="' + ys[r] + '" width="' + ws[k] + '" height="' + hs[r] + '" fill="' + fill + '" stroke="#475569" stroke-width="1.2"/>';
        s += '<text x="' + (xs[k] + ws[k] / 2) + '" y="' + (ys[r] + hs[r] / 2 + 4) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.2" font-weight="800" fill="#0f172a">' + txt + '</text>';
      }
    }
    s += '<text x="86" y="19" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#1d4ed8">' + a + '</text>';
    s += '<text x="142" y="19" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#047857">' + b + '</text>';
    s += '<text x="184" y="19" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="#b45309">' + c + '</text>';
    s += '<rect x="228" y="38" width="174" height="68" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
    s += '<text x="315" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">Mosaico 3×3 (9 peças)</text>';
    s += '<text x="315" y="86" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="700" fill="#334155">' + nota + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Cartão de racionalização por conjugado (420 x 144)
  function mkConj(aria, num, den, conj, nota) {
    var s =
      '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#1e3a8a">' + nota + '</text>' +
      '<text x="112" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="16" font-weight="900" fill="#0f172a">' + num + '</text>' +
      '<line x1="62" y1="74" x2="162" y2="74" stroke="#0f172a" stroke-width="2.4"/>' +
      '<text x="112" y="98" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#dc2626">' + den + '</text>' +
      '<text x="196" y="80" text-anchor="middle" font-family="' + FONT + '" font-size="20" font-weight="900" fill="#2563eb">×</text>' +
      '<rect x="226" y="40" width="136" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="294" y="64" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1d4ed8">' + conj + '</text>' +
      '<line x1="242" y1="74" x2="346" y2="74" stroke="#1d4ed8" stroke-width="2"/>' +
      '<text x="294" y="96" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1d4ed8">' + conj + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Agrupamento visual de 4 termos (420 x 144)
  function mkAgrupamento(aria, g1, g2, nota) {
    var s =
      '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#1e3a8a">' + nota + '</text>' +
      '<rect x="34" y="40" width="166" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="117" y="75" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#1e3a8a">' + g1 + '</text>' +
      '<text x="210" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="18" font-weight="900" fill="#475569">+</text>' +
      '<rect x="220" y="40" width="166" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
      '<text x="303" y="75" text-anchor="middle" font-family="' + MONO + '" font-size="14.5" font-weight="900" fill="#5b21b6">' + g2 + '</text>' +
      '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="700" fill="#475569">Fatore cada par para revelar o binômio comum</text>';
    return svgWrap(420, 144, aria, s);
  }

  // =========================================================================
  // 16. 9ef-l03-mod-37-39 — Segmentos proporcionais (OPENER — só fechamento)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-37-39'] = {
    titulo: 'Segmentos proporcionais',
    referencia: 'Livro 3 • Grupo 3 • Módulos 37 a 39',
    fechamento: [
      {
        id: 'm37-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 30,
        q: 'Para calcular corretamente a <strong>razão entre dois segmentos</strong> AB e CD, qual condição é obrigatória?',
        alts: [
          'Os dois segmentos devem ter a mesma medida.',
          'As medidas devem estar expressas na mesma unidade de comprimento.',
          'Os segmentos precisam ser perpendiculares entre si.',
          'A medida do primeiro deve ser sempre maior que a do segundo.'
        ],
        correta: 1,
        res: 'A razão entre dois segmentos é o quociente entre suas medidas tomadas na mesma unidade (ex.: ambos em cm ou ambos em m).'
      },
      {
        id: 'm37-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 30,
        q: 'Quando quatro segmentos <strong>AB, CD, EF e GH</strong> são proporcionais <em>nessa ordem</em>, vale a igualdade:',
        alts: [
          'AB/CD = EF/GH',
          'AB/EF = GH/CD',
          'AB + CD = EF + GH',
          'AB · CD = EF · GH'
        ],
        correta: 0,
        res: 'Na ordem dada, a razão entre os dois primeiros (AB/CD) é igual à razão entre os dois últimos (EF/GH).'
      },
      {
        id: 'm37-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 30,
        q: 'Se a razão <strong>AB/BC = 3/4</strong>, qual afirmação descreve corretamente a razão inversa <strong>BC/AB</strong>?',
        alts: [
          'Também vale 3/4.',
          'Vale −3/4.',
          'Vale 4/3, pois a ordem altera a razão.',
          'Não existe razão inversa entre segmentos.'
        ],
        correta: 2,
        res: 'A ordem importa: inverter os termos do quociente produz a razão inversa (4/3).'
      },
      {
        id: 'm37-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 30,
        q: 'Observe o segmento AC dividido em partes iguais. Qual é a razão <strong>AB / AC</strong>?',
        svg: mkSegmentos('Segmento AC dividido em 7 partes iguais: AB = 3 e BC = 4', 3, 4, 'A', 'B', 'C', 'Partes iguais de medida u'),
        alts: ['3/4', '4/7', '4/3', '3/7'],
        correta: 3,
        res: 'AB mede 3 u e AC mede 3 u + 4 u = 7 u. Logo, AB/AC = 3u/7u = 3/7.'
      },
      {
        id: 'm37-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 30,
        q: 'Qual é a razão entre um segmento de <strong>8 cm</strong> e outro de <strong>20 cm</strong>, na forma irredutível?',
        alts: ['2/5', '4/5', '5/2', '1/4'],
        correta: 0,
        res: 'Dividindo numerador e denominador por 4: 8/20 = 2/5.'
      },
      {
        id: 'm37-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 30,
        q: 'Na proporção <strong>AB/CD = EF/GH</strong>, a propriedade fundamental das proporções garante que:',
        alts: [
          'AB · EF = CD · GH',
          'AB − CD = EF − GH',
          'AB · GH = CD · EF',
          'AB/GH = CD/EF'
        ],
        correta: 2,
        res: 'Em toda proporção, o produto dos extremos (AB · GH) é igual ao produto dos meios (CD · EF).'
      },
      {
        id: 'm37-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 60,
        q: 'Os segmentos <strong>EF, GH, IJ e KL</strong> são proporcionais nessa ordem. Com EF = 6 cm, GH = 9 cm e IJ = 10 cm, quanto mede <strong>KL</strong>?',
        alts: ['12 cm', '15 cm', '18 cm', '13,5 cm'],
        correta: 1,
        res: '6/9 = 10/x ⇒ 6x = 90 ⇒ x = 15 cm.'
      },
      {
        id: 'm37-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 60,
        q: 'Dois retângulos têm medidas <strong>4 × 5 cm</strong> e <strong>8 × 10 cm</strong>. Por que seus lados correspondentes são proporcionais?',
        svg: mkRetangulos('Dois retângulos 4x5 e 8x10 com mesma razão entre lados', 52, 42, 88, 70, ['5 cm', '4 cm'], ['10 cm', '8 cm'], ['Mesma razão', '4/5 = 8/10']),
        alts: [
          'Porque têm a mesma área.',
          'Porque têm o mesmo perímetro.',
          'Porque a diferença entre comprimento e largura é igual.',
          'Porque a razão largura/comprimento é igual em ambos (4/5).'
        ],
        correta: 3,
        res: '4/5 = 8/10 = 0,8: a razão entre as dimensões correspondentes é constante.'
      },
      {
        id: 'm37-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 60,
        q: 'Determine a razão <strong>AB / CD</strong> sabendo que <strong>AB = 15 cm</strong> e <strong>CD = 0,5 m</strong>.',
        alts: ['3/10', '3/1', '1/3', '30/1'],
        correta: 0,
        res: 'Convertendo para cm: 0,5 m = 50 cm. Então AB/CD = 15/50 = 3/10.'
      },
      {
        id: 'm37-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 60,
        q: 'Se quatro medidas positivas <strong>a, b, c, d</strong> formam a proporção a/b = c/d, qual sequência também é uma proporção válida?',
        alts: [
          'a/c = d/b',
          'a/d = b/c',
          'a/c = b/d',
          '(a + 1)/b = (c + 1)/d'
        ],
        correta: 2,
        res: 'Alternando os meios, a · d = b · c permanece verdadeiro em a/c = b/d.'
      },
      {
        id: 'm37-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 90,
        q: 'Os segmentos <strong>AB = 12 cm</strong> e <strong>BC</strong> têm soma <strong>AC = 30 cm</strong>. Se a razão <strong>MN/PQ = AB/BC</strong> e PQ = 12 cm, quanto mede <strong>MN</strong>?',
        alts: ['6 cm', '8 cm', '10 cm', '9 cm'],
        correta: 1,
        res: 'BC = 30 − 12 = 18 cm. Assim MN/12 = 12/18 = 2/3 ⇒ MN = 8 cm.'
      },
      {
        id: 'm37-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 37–39', tempo: 90,
        q: 'Na proporção <strong>(x + 2)/6 = (2x − 1)/9</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['5', '6', '7', '8'],
        correta: 3,
        res: '9(x + 2) = 6(2x − 1) ⇒ 9x + 18 = 12x − 6 ⇒ 24 = 3x ⇒ x = 8.'
      }
    ]
  };

  // =========================================================================
  // 17. 9ef-l03-mod-40-41 — Reflexão, translação e rotação
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-40-41'] = {
    titulo: 'Reflexão, translação e rotação',
    referencia: 'Livro 3 • Grupo 3 • Módulos 40 e 41',
    moduloAnterior: 'Segmentos proporcionais',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 37 a 39',
      titulo: 'O Essencial: Segmentos Proporcionais',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 37 a 39: Segmentos proporcionais',
        'Segmentos Proporcionais',
        'Módulos 37 a 39',
        ['MESMA UNIDADE', 'Antes de dividir, converta', 'ex.: 0,5 m = 50 cm'],
        ['ORDEM IMPORTA', 'AB/BC ≠ BC/AB', 'Inverter gera o inverso'],
        ['4 SEGMENTOS EM ORDEM', 'AB / CD = EF / GH', 'Produtos cruzados iguais'],
        ['4ª PROPORCIONAL', '6/9 = 10/x ⇒ 6x = 90', 'x = 15 cm']
      ),
      pontos: [
        'A razão entre dois segmentos exige <strong>mesma unidade de comprimento</strong> antes de simplificar o quociente.',
        'Quatro segmentos AB, CD, EF e GH são proporcionais em ordem quando <strong>AB/CD = EF/GH</strong>.',
        'A propriedade fundamental (<strong>AB · GH = CD · EF</strong>) permite calcular qualquer medida desconhecida.'
      ]
    },
    abertura: [
      {
        id: 'm40-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 30,
        q: 'Qual é a primeira verificação antes de calcular a razão entre <strong>AB = 12 cm</strong> e <strong>CD = 0,4 m</strong>?',
        alts: [
          'Somar as duas medidas.',
          'Converter ambas para a mesma unidade.',
          'Multiplicar os dois valores.',
          'Arredondar 0,4 para 1.'
        ],
        correta: 1,
        res: 'Só podemos comparar medidas em razão quando estão expressas na mesma unidade (ex.: 12 cm e 40 cm).'
      },
      {
        id: 'm40-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 30,
        q: 'Se <strong>AB/BC = 2/5</strong>, quanto vale a razão <strong>BC/AB</strong>?',
        alts: ['5/2', '2/5', '−2/5', '3/5'],
        correta: 0,
        res: 'Inverter a ordem dos segmentos inverte a fração: BC/AB = 5/2.'
      },
      {
        id: 'm40-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 30,
        q: 'Quando dois segmentos têm <strong>exatamente a mesma medida</strong>, qual é a razão entre eles?',
        alts: ['0', '2', '1/2', '1'],
        correta: 3,
        res: 'Segmentos congruentes têm medidas iguais; logo, o quociente entre elas é sempre 1.'
      },
      {
        id: 'm40-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 30,
        q: 'Na proporção <strong>AB/CD = EF/GH</strong>, os segmentos são considerados proporcionais:',
        alts: [
          'Em qualquer ordem escolhida.',
          'Apenas se forem paralelos.',
          'Nessa ordem específica.',
          'Apenas se medirem menos de 10 cm.'
        ],
        correta: 2,
        res: 'A proporcionalidade de quatro segmentos depende diretamente da ordem informada.'
      },
      {
        id: 'm40-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 30,
        q: 'Qual é a razão irredutível entre <strong>15 cm</strong> e <strong>25 cm</strong>?',
        alts: ['3/5', '5/3', '2/5', '1/2'],
        correta: 0,
        res: 'Dividindo por 5: 15/25 = 3/5.'
      },
      {
        id: 'm40-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 60,
        q: 'Se <strong>4/6 = 10/x</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['12', '14', '15', '16'],
        correta: 2,
        res: '4x = 60 ⇒ x = 15.'
      },
      {
        id: 'm40-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 60,
        q: 'O segmento AC tem 9 partes iguais, sendo <strong>AB = 4 partes</strong> e <strong>BC = 5 partes</strong>. Qual razão está <em>incorreta</em>?',
        alts: ['AB/BC = 4/5', 'AB/AC = 4/9', 'BC/AC = 5/9', 'AC/AB = 4/9'],
        correta: 3,
        res: 'AC/AB vale 9/4 (e não 4/9, que corresponde a AB/AC).'
      },
      {
        id: 'm40-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 37–39', tempo: 60,
        q: 'Qual grupo de medidas, <strong>nessa ordem</strong>, forma quatro segmentos proporcionais?',
        alts: [
          '2, 3, 5 e 6',
          '3, 4, 6 e 8',
          '4, 6, 8 e 10',
          '5, 6, 10 e 14'
        ],
        correta: 1,
        res: '3/4 = 6/8 (= 0,75). Nos demais pares, os produtos cruzados são diferentes.'
      }
    ],
    fechamento: [
      {
        id: 'm40-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 30,
        q: 'O que toda <strong>isometria</strong> preserva ao transformar uma figura no plano?',
        alts: [
          'Apenas a posição no plano.',
          'Distâncias (medidas dos lados) e ângulos.',
          'Apenas as coordenadas positivas.',
          'Apenas a área, alterando os ângulos.'
        ],
        correta: 1,
        res: 'Isometrias produzem figuras congruentes: todas as medidas lineares e angulares se mantêm iguais.'
      },
      {
        id: 'm40-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 30,
        q: 'Qual isometria corresponde a um <strong>deslizamento em linha reta</strong> sem girar nem espelhar a figura?',
        alts: ['Translação', 'Reflexão', 'Rotação', 'Inversão'],
        correta: 0,
        res: 'A translação desloca todos os pontos da figura na mesma direção, sentido e distância.'
      },
      {
        id: 'm40-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 30,
        q: 'A escrita invertida no capô de ambulâncias e carros de bombeiros utiliza qual isometria para ser lida corretamente no retrovisor?',
        alts: ['Rotação de 90°', 'Translação vertical', 'Reflexão', 'Homotetia'],
        correta: 2,
        res: 'O espelho retrovisor realiza uma reflexão, invertendo novamente a escrita para leitura normal.'
      },
      {
        id: 'm40-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 30,
        q: 'Uma <strong>rotação</strong> no plano fica completamente definida quando conhecemos:',
        alts: [
          'Apenas a cor e a área da figura.',
          'Um eixo de espelhamento paralelo ao lado.',
          'O vetor de deslizamento.',
          'O centro de rotação, o ângulo e o sentido (horário ou anti-horário).'
        ],
        correta: 3,
        res: 'Toda rotação precisa do ponto fixo (centro O), da abertura angular e do sentido de giro.'
      },
      {
        id: 'm40-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 30,
        q: 'Observe o ponto <strong>P(3, 2)</strong> refletido em relação ao <strong>eixo y</strong>. Quais são as coordenadas de <strong>P\'</strong>?',
        svg: mkPlanoIso('Reflexão do ponto P(3,2) no eixo y', [3, 2, 'P(3,2)'], [-3, 2, "P'"], 'y', ['Reflexão no eixo y', '(x, y) → (−x, y)']),
        alts: ['(−3, 2)', '(3, −2)', '(−3, −2)', '(2, 3)'],
        correta: 0,
        res: 'Na reflexão em relação ao eixo y, troca-se o sinal de x e mantém-se y: (3, 2) → (−3, 2).'
      },
      {
        id: 'm40-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 30,
        q: 'Qual é a imagem do ponto <strong>A(4, −1)</strong> após uma reflexão em relação ao <strong>eixo x</strong>?',
        alts: ['(−4, −1)', '(−4, 1)', '(4, 1)', '(1, −4)'],
        correta: 2,
        res: 'Na reflexão em relação ao eixo x, mantém-se x e troca-se o sinal de y: (4, −1) → (4, 1).'
      },
      {
        id: 'm40-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 60,
        q: 'Um ponto <strong>M(−2, 5)</strong> sofre translação de <strong>dx = +6</strong> e <strong>dy = −3</strong>. Quais são as novas coordenadas?',
        alts: ['(4, 8)', '(4, 2)', '(−8, 2)', '(−8, 8)'],
        correta: 1,
        res: '(−2 + 6, 5 − 3) = (4, 2).'
      },
      {
        id: 'm40-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 60,
        q: 'Ao aplicar uma <strong>rotação de 180°</strong> em torno da origem O(0, 0), o ponto <strong>B(3, −5)</strong> vai para:',
        alts: ['(−3, −5)', '(5, 3)', '(−5, −3)', '(−3, 5)'],
        correta: 3,
        res: 'A rotação de 180° na origem obedece a (x, y) → (−x, −y): (3, −5) → (−3, 5).'
      },
      {
        id: 'm40-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 60,
        q: 'O que define uma <strong>reflexão com deslizamento</strong>?',
        alts: [
          'Composição de uma translação com uma reflexão.',
          'Duas ampliações consecutivas.',
          'Uma rotação seguida de corte de área.',
          'Troca dos ângulos internos da figura.'
        ],
        correta: 0,
        res: 'Pegadas alternadas na areia exemplificam a reflexão com deslizamento: espelhamento + translação ao longo de um eixo.'
      },
      {
        id: 'm40-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 60,
        q: 'A razão entre os comprimentos de um segmento original <strong>AB</strong> e de sua imagem <strong>A\'B\'</strong> obtida por qualquer isometria é sempre:',
        alts: ['0', '2', '1', '−1'],
        correta: 2,
        res: 'Como a isometria preserva comprimentos (AB = A\'B\'), a razão AB/A\'B\' é sempre igual a 1.'
      },
      {
        id: 'm40-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 90,
        q: 'Aplicando uma <strong>rotação de 90° anti-horária</strong> em torno de O(0, 0) no ponto <strong>C(2, 5)</strong>, obtemos:',
        alts: ['(5, −2)', '(−5, 2)', '(−2, −5)', '(2, −5)'],
        correta: 1,
        res: 'A regra da rotação de 90° anti-horária na origem é (x, y) → (−y, x). Logo, (2, 5) → (−5, 2).'
      },
      {
        id: 'm40-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 40–41', tempo: 90,
        q: 'Um ponto <strong>P(1, 4)</strong> sofre reflexão no <strong>eixo x</strong> e, em seguida, reflexão no <strong>eixo y</strong>. Essa dupla reflexão equivale a qual transformação?',
        alts: [
          'Translação de (+2, +8).',
          'Rotação de 90° horária.',
          'Identidade: volta para (1, 4).',
          'Rotação de 180° na origem: (−1, −4).'
        ],
        correta: 3,
        res: '(1, 4) → (1, −4) → (−1, −4), que equivale exatamente à rotação de 180° em torno da origem.'
      }
    ]
  };

  // =========================================================================
  // 18. 9ef-l03-mod-42-43 — Semelhança
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-42-43'] = {
    titulo: 'Semelhança',
    referencia: 'Livro 3 • Grupo 3 • Módulos 42 e 43',
    moduloAnterior: 'Reflexão, translação e rotação',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 40 e 41',
      titulo: 'O Essencial: Isometrias no Plano',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 40 e 41: Reflexão, translação e rotação',
        'Isometrias no Plano',
        'Módulos 40 e 41',
        ['CONGRUÊNCIA', 'Preservam distâncias e ângulos', 'Razão de medida = 1'],
        ['REFLEXÃO', 'Eixo y: (x,y) → (−x,y)', 'Eixo x: (x,y) → (x,−y)'],
        ['TRANSLAÇÃO', 'Deslizamento em linha reta', '(x,y) → (x+dx, y+dy)'],
        ['ROTAÇÃO EM O(0,0)', '90° anti-h.: (−y, x)', '180°: (−x, −y)']
      ),
      pontos: [
        '<strong>Isometrias</strong> movem a figura mantendo todas as medidas de lados e ângulos (figuras congruentes).',
        'Na <strong>reflexão</strong>, o sinal que troca é o da coordenada perpendicular ao eixo de espelhamento.',
        'Na <strong>rotação de 180°</strong> em torno da origem, ambas as coordenadas trocam de sinal: <strong>(−x, −y)</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm42-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 30,
        q: 'Qual é a característica principal de qualquer <strong>isometria</strong>?',
        alts: [
          'Dobra todas as medidas dos lados.',
          'Altera apenas os ângulos retos.',
          'Preserva distâncias e medidas angulares.',
          'Sempre inverte a figura no eixo x.'
        ],
        correta: 2,
        res: 'Isometria significa “mesma medida”: lados e ângulos permanecem congruentes.'
      },
      {
        id: 'm42-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 30,
        q: 'O movimento de um vagão de metrô em um trilho reto, sem girar, representa uma:',
        alts: ['Translação', 'Reflexão', 'Rotação', 'Simetria axial'],
        correta: 0,
        res: 'Deslizamento paralelo em linha reta é uma translação.'
      },
      {
        id: 'm42-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 30,
        q: 'Qual isometria corresponde ao giro dos ponteiros de um relógio ao redor do centro?',
        alts: ['Translação', 'Rotação', 'Reflexão no eixo y', 'Escala'],
        correta: 1,
        res: 'Os ponteiros giram em torno de um ponto fixo (centro) segundo um ângulo e sentido.'
      },
      {
        id: 'm42-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 30,
        q: 'Refletindo o ponto <strong>(5, 2)</strong> no <strong>eixo x</strong>, obtemos:',
        alts: ['(−5, 2)', '(−5, −2)', '(2, 5)', '(5, −2)'],
        correta: 3,
        res: 'Reflexão no eixo x: (x, y) → (x, −y), resultando em (5, −2).'
      },
      {
        id: 'm42-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 30,
        q: 'Em uma reflexão no <strong>eixo y</strong>, qual coordenada muda de sinal?',
        alts: ['A abscissa x.', 'A ordenada y.', 'Ambas as coordenadas.', 'Nenhuma delas.'],
        correta: 0,
        res: 'A regra é (x, y) → (−x, y): muda apenas o sinal de x.'
      },
      {
        id: 'm42-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 60,
        q: 'O ponto <strong>(−1, 3)</strong> sofre rotação de <strong>180°</strong> na origem. Qual é sua imagem?',
        alts: ['(−1, −3)', '(1, 3)', '(1, −3)', '(3, −1)'],
        correta: 2,
        res: '(x, y) → (−x, −y) ⇒ (−1, 3) → (1, −3).'
      },
      {
        id: 'm42-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 60,
        q: 'Qual transformação pode transformar um segmento de <strong>4 cm</strong> em outro de <strong>8 cm</strong>?',
        alts: [
          'Uma translação horizontal.',
          'Nenhuma isometria, pois isometrias preservam comprimentos.',
          'Uma reflexão no eixo y.',
          'Uma rotação de 90°.'
        ],
        correta: 1,
        res: 'Isometrias mantêm a mesma medida (razão 1). Mudar o tamanho exige semelhança/homotetia.'
      },
      {
        id: 'm42-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 40–41', tempo: 60,
        q: 'Uma translação levou <strong>A(2, 1)</strong> até <strong>A\'(5, −2)</strong>. Para onde ela leva <strong>B(−1, 4)</strong>?',
        alts: ['(2, 7)', '(−4, 1)', '(3, 1)', '(2, 1)'],
        correta: 3,
        res: 'O deslocamento é dx = +3 e dy = −3. Logo B\' = (−1 + 3, 4 − 3) = (2, 1).'
      }
    ],
    fechamento: [
      {
        id: 'm42-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 30,
        q: 'Dois polígonos são <strong>semelhantes</strong> quando apresentam:',
        alts: [
          'Apenas ângulos correspondentes iguais.',
          'Apenas lados correspondentes proporcionais.',
          'Ângulos correspondentes congruentes E lados correspondentes proporcionais.',
          'Exatamente a mesma área e o mesmo perímetro.'
        ],
        correta: 2,
        res: 'As duas condições devem ocorrer simultaneamente em polígonos com 4 ou mais lados.'
      },
      {
        id: 'm42-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 30,
        q: 'Um <strong>quadrado</strong> e um <strong>retângulo não quadrado</strong> têm todos os ângulos de 90°. Eles são semelhantes?',
        svg: mkRetangulos('Quadrado 4x4 comparado a retângulo 4x8 não semelhante', 54, 54, 96, 54, ['4', '4'], ['8', '4'], ['NÃO semelhantes', '4/8 ≠ 4/4'], '#dc2626'),
        alts: [
          'Não, pois seus lados correspondentes não são proporcionais.',
          'Sim, pois têm quatro ângulos retos.',
          'Sim, porque ambos são quadriláteros.',
          'Depende apenas da cor.'
        ],
        correta: 0,
        res: 'Ângulos iguais sozinhos não bastam: as razões entre lados correspondentes precisam ser iguais.'
      },
      {
        id: 'm42-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 30,
        q: 'Na semelhança de dois polígonos, se todos os lados do primeiro medem o dobro dos lados do segundo, a razão de semelhança <strong>do menor para o maior</strong> é:',
        alts: ['2', '1/2', '4', '1/4'],
        correta: 1,
        res: 'A ordem importa: dividindo a medida do menor pela do maior, obtemos k = 1/2 (ou 0,5).'
      },
      {
        id: 'm42-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 30,
        q: 'Dois <strong>quadrados quaisquer</strong> de tamanhos diferentes são sempre semelhantes?',
        alts: [
          'Não, apenas se tiverem lados pares.',
          'Não, pois as áreas são diferentes.',
          'Apenas se um couber dentro do outro.',
          'Sim: ângulos sempre 90° e lados sempre na mesma razão.'
        ],
        correta: 3,
        res: 'Em quaisquer dois quadrados, todos os ângulos medem 90° e todas as razões entre lados correspondentes valem L₁/L₂.'
      },
      {
        id: 'm42-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 30,
        q: 'Dois retângulos semelhantes têm medidas <strong>3 × 2 cm</strong> e <strong>6 × 4 cm</strong>. Qual é a razão de semelhança do maior para o menor?',
        alts: ['2', '1/2', '3', '1,5'],
        correta: 0,
        res: '6/3 = 4/2 = 2.'
      },
      {
        id: 'm42-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 30,
        q: 'Um <strong>quadrado</strong> e um <strong>losango</strong> (não quadrado) de mesmo lado têm lados proporcionais (razão 1). Por que <em>não</em> são semelhantes?',
        alts: [
          'Porque têm áreas iguais.',
          'Porque não têm 4 lados.',
          'Porque seus ângulos correspondentes não são congruentes.',
          'Porque a razão entre os lados é 1.'
        ],
        correta: 2,
        res: 'A segunda condição falha: o losango não quadrado não tem ângulos de 90°.'
      },
      {
        id: 'm42-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 60,
        q: 'Dois retângulos são semelhantes. O primeiro mede <strong>4 cm × 6 cm</strong> e o segundo tem <strong>15 cm</strong> de comprimento. Qual é a largura do segundo?',
        alts: ['8 cm', '10 cm', '12 cm', '9 cm'],
        correta: 1,
        res: 'k = 6/15 = 2/5. Assim 4/x = 2/5 ⇒ 2x = 20 ⇒ x = 10 cm.'
      },
      {
        id: 'm42-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 60,
        q: 'Dois polígonos semelhantes têm razão de semelhança <strong>k = 3</strong> (do maior para o menor). Se o perímetro do menor é <strong>18 cm</strong>, qual é o perímetro do maior?',
        alts: ['21 cm', '36 cm', '162 cm', '54 cm'],
        correta: 3,
        res: 'A razão entre perímetros é igual à razão linear k: 18 × 3 = 54 cm.'
      },
      {
        id: 'm42-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 60,
        q: 'Por que uma imagem 4:3 em uma TV widescreen 16:9 pode ficar cortada ou esticada?',
        alts: [
          'Porque os retângulos das telas não são semelhantes.',
          'Porque os ângulos deixam de medir 90°.',
          'Porque toda TV tem áreas proporcionais ao lado.',
          'Porque a razão 4/3 é maior que 16/9.'
        ],
        correta: 0,
        res: '4/3 ≈ 1,33 e 16/9 ≈ 1,78: as razões entre largura e altura são diferentes, logo não há semelhança.'
      },
      {
        id: 'm42-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 60,
        q: 'Um polígono tem lados <strong>6, 8 e 10 cm</strong>. Um polígono semelhante maior tem menor lado igual a <strong>9 cm</strong>. Quanto mede seu maior lado?',
        alts: ['12 cm', '13 cm', '15 cm', '18 cm'],
        correta: 2,
        res: 'Razão k = 9/6 = 1,5. Maior lado: 10 × 1,5 = 15 cm.'
      },
      {
        id: 'm42-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 90,
        q: 'Se dois quadrados são semelhantes com razão de semelhança linear <strong>k = 2</strong>, qual é a razão entre suas <strong>áreas</strong>?',
        alts: ['2', '4', '6', '8'],
        correta: 1,
        res: 'As áreas variam com o quadrado da razão linear: k² = 2² = 4.'
      },
      {
        id: 'm42-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 42–43', tempo: 90,
        q: 'Uma foto <strong>10 cm × 15 cm</strong> será ampliada mantendo semelhança até atingir <strong>24 cm</strong> no lado menor. Qual será a <strong>área</strong> da foto ampliada?',
        alts: ['360 cm²', '480 cm²', '720 cm²', '864 cm²'],
        correta: 3,
        res: 'k = 24/10 = 2,4. Lado maior = 15 × 2,4 = 36 cm. Área = 24 × 36 = 864 cm².'
      }
    ]
  };

  // =========================================================================
  // 19. 9ef-l03-mod-44-46 — Ampliar e reduzir: homotetia
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-44-46'] = {
    titulo: 'Ampliar e reduzir: homotetia',
    referencia: 'Livro 3 • Grupo 3 • Módulos 44 a 46',
    moduloAnterior: 'Semelhança',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 42 e 43',
      titulo: 'O Essencial: Semelhança de Polígonos',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 42 e 43: Semelhança',
        'Semelhança',
        'Módulos 42 e 43',
        ['DUAS CONDIÇÕES', 'Ângulos iguais E', 'lados proporcionais'],
        ['RAZÃO k', 'Razão constante entre', 'lados correspondentes'],
        ['CONTRAEXEMPLOS', 'Quadrado × Retângulo', 'Quadrado × Losango'],
        ['PERÍMETRO E ÁREA', 'Perímetros: razão k', 'Áreas: razão k²']
      ),
      pontos: [
        'Polígonos semelhantes precisam cumprir <strong>simultaneamente</strong>: ângulos congruentes e lados proporcionais.',
        'A constante <strong>k</strong> entre lados correspondentes é a <strong>razão de semelhança</strong> (atenção à ordem!).',
        'Enquanto os <strong>perímetros</strong> variam com <strong>k</strong>, as <strong>áreas</strong> variam com <strong>k²</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm44-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 30,
        q: 'Qual condição isolada <em>não</em> garante que dois quadriláteros sejam semelhantes?',
        alts: [
          'Ter ângulos iguais e lados proporcionais.',
          'Ter apenas todos os ângulos de 90°.',
          'Serem dois quadrados de lados diferentes.',
          'Manter razão constante e ângulos congruentes.'
        ],
        correta: 1,
        res: 'Retângulo e quadrado têm todos os ângulos de 90°, mas seus lados podem não ser proporcionais.'
      },
      {
        id: 'm44-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 30,
        q: 'A razão constante entre as medidas dos lados correspondentes de dois polígonos semelhantes chama-se:',
        alts: ['Razão de semelhança (k)', 'Eixo de reflexão', 'Vetor de translação', 'Hipotenusa'],
        correta: 0,
        res: 'A constante k = AB/EF = BC/FG = ... é a razão de semelhança.'
      },
      {
        id: 'm44-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 30,
        q: 'Em polígonos semelhantes, os ângulos correspondentes são:',
        alts: ['Suplementares.', 'Proporcionais à razão k.', 'Complementares.', 'Congruentes (mesma medida).'],
        correta: 3,
        res: 'Ampliar ou reduzir uma figura mantém os ângulos exatamente iguais.'
      },
      {
        id: 'm44-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 30,
        q: 'Se a razão de semelhança do polígono A para o polígono B é <strong>k = 1/3</strong>, então B é em relação a A:',
        alts: [
          'Três vezes menor.',
          'Igual em tamanho.',
          'Três vezes maior.',
          'Nove vezes menor.'
        ],
        correta: 2,
        res: 'Se A/B = 1/3, então B = 3A (B tem lados três vezes maiores que A).'
      },
      {
        id: 'm44-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 30,
        q: 'Um quadrado de lado 5 cm é semelhante a outro de lado 15 cm. Qual é a razão de semelhança do maior para o menor?',
        alts: ['3', '1/3', '9', '10'],
        correta: 0,
        res: '15/5 = 3.'
      },
      {
        id: 'm44-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 60,
        q: 'Um retângulo <strong>3 × 5</strong> é semelhante a outro cujo lado menor mede <strong>12</strong>. Quanto mede o lado maior?',
        alts: ['15', '18', '20', '25'],
        correta: 2,
        res: 'k = 12/3 = 4 ⇒ 5 × 4 = 20.'
      },
      {
        id: 'm44-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 60,
        q: 'Quando dobramos todos os lados de um polígono mantendo os ângulos, sua área fica:',
        alts: ['Igual.', '4 vezes maior.', '2 vezes maior.', '8 vezes maior.'],
        correta: 1,
        res: 'Com k = 2, a razão entre áreas é k² = 2² = 4.'
      },
      {
        id: 'm44-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 42–43', tempo: 60,
        q: 'Dois polígonos semelhantes têm razão <strong>k = 2/5</strong>. Se o perímetro do maior é <strong>40 cm</strong>, qual é o do menor?',
        alts: ['10 cm', '12 cm', '20 cm', '16 cm'],
        correta: 3,
        res: 'Perímetro menor = 40 × (2/5) = 16 cm.'
      }
    ],
    fechamento: [
      {
        id: 'm44-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 30,
        q: 'Além de serem semelhantes, que propriedade geométrica caracteriza duas <strong>figuras homotéticas</strong>?',
        alts: [
          'Seus lados correspondentes são paralelos.',
          'Seus lados correspondentes são perpendiculares.',
          'Elas sempre têm a mesma área.',
          'Seus vértices nunca estão alinhados com o centro O.'
        ],
        correta: 0,
        res: 'Na homotetia, os lados correspondentes são paralelos e os raios que ligam pontos correspondentes passam pelo centro O.'
      },
      {
        id: 'm44-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 30,
        q: 'Em uma homotetia <strong>direta</strong>, o fator de escala k satisfaz:',
        svg: mkHomotetia('Homotetia direta com k maior que 1', 'k &gt; 1', true, 'Ampliação direta'),
        alts: ['k < 0', 'k > 0', 'k = 0', 'Apenas k = −1'],
        correta: 1,
        res: 'Quando k > 0, o ponto original P e sua imagem P\' ficam na mesma semirreta a partir de O.'
      },
      {
        id: 'm44-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 30,
        q: 'Qual valor de <strong>k</strong> gera uma homotetia <strong>inversa com redução</strong>?',
        alts: ['k = 2', 'k = 0,5', 'k = −2', 'k = −0,5'],
        correta: 3,
        res: 'Inversa exige k < 0 e redução exige |k| < 1; portanto −1 < k < 0, como k = −0,5.'
      },
      {
        id: 'm44-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 30,
        q: 'Quando a razão de homotetia é <strong>k = 1</strong>, o que acontece com a figura?',
        alts: [
          'Ela vira um ponto.',
          'Ela dobra de tamanho.',
          'Identidade: cada ponto permanece no mesmo lugar (P\' = P).',
          'Ela se inverte para o outro lado de O.'
        ],
        correta: 2,
        res: 'Com k = 1, OP\' = 1 · OP na mesma direção e sentido, ou seja, a imagem coincide com a original.'
      },
      {
        id: 'm44-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 30,
        q: 'Com centro de homotetia na origem O(0, 0) e razão <strong>k = 3</strong>, qual é a imagem do ponto <strong>A(2, −1)</strong>?',
        alts: ['(6, −3)', '(5, 2)', '(−6, 3)', '(2/3, −1/3)'],
        correta: 0,
        res: 'Para centro na origem, multiplicamos cada coordenada por k: (3·2, 3·(−1)) = (6, −3).'
      },
      {
        id: 'm44-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 30,
        q: 'Qual é o efeito geométrico de uma homotetia de razão <strong>k = −1</strong>?',
        svg: mkHomotetia('Homotetia inversa com k negativo', 'k = −1', false, 'Simetria em O'),
        alts: [
          'Amplia a figura pela metade.',
          'Não altera a posição de nenhum ponto.',
          'Simetria central em relação a O (mesmo tamanho, invertida).',
          'Transforma a figura em uma reta.'
        ],
        correta: 2,
        res: 'Com k = −1, |k| = 1 preserva o tamanho e o sinal negativo inverte o sentido em relação a O.'
      },
      {
        id: 'm44-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 60,
        q: 'O ponto <strong>B(6, 2)</strong> sofre homotetia de centro O(0, 0) e razão <strong>k = −1/2</strong>. Quais são as coordenadas de <strong>B\'</strong>?',
        alts: ['(3, 1)', '(−3, −1)', '(−12, −4)', '(−3, 1)'],
        correta: 1,
        res: '(6 · (−1/2), 2 · (−1/2)) = (−3, −1).'
      },
      {
        id: 'm44-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 60,
        q: 'Se <strong>OP = 5 cm</strong> e a razão de homotetia é <strong>k = −3</strong>, qual é a distância real <strong>OP\'</strong>?',
        alts: ['−15 cm', '8 cm', '5/3 cm', '15 cm'],
        correta: 3,
        res: 'Distâncias são sempre positivas: OP\' = |k| · OP = |−3| · 5 = 15 cm (no lado oposto a O).'
      },
      {
        id: 'm44-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 60,
        q: 'Uma homotetia com <strong>k = 0,4</strong> é classificada como:',
        alts: [
          'Direta com redução.',
          'Direta com ampliação.',
          'Inversa com redução.',
          'Inversa com ampliação.'
        ],
        correta: 0,
        res: 'Como 0 < 0,4 < 1, é direta (mesmo lado de O) e produz redução.'
      },
      {
        id: 'm44-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 60,
        q: 'Um segmento AB mede <strong>8 cm</strong>. Após uma homotetia de razão <strong>k = −1,5</strong>, quanto mede o segmento <strong>A\'B\'</strong>?',
        alts: ['5,3 cm', '−12 cm', '12 cm', '9,5 cm'],
        correta: 2,
        res: 'A\'B\' = |−1,5| × 8 = 12 cm.'
      },
      {
        id: 'm44-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 90,
        q: 'Um triângulo de área <strong>12 cm²</strong> sofre uma homotetia de razão <strong>k = −2</strong>. Qual é a área da imagem?',
        alts: ['24 cm²', '48 cm²', '−48 cm²', '36 cm²'],
        correta: 1,
        res: 'A razão entre áreas é k² = (−2)² = 4. Logo, 12 × 4 = 48 cm².'
      },
      {
        id: 'm44-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 44–46', tempo: 90,
        q: 'Em uma homotetia de centro O(0, 0), o ponto <strong>P(−4, 6)</strong> foi levado a <strong>P\'(10, −15)</strong>. Qual foi a razão <strong>k</strong>?',
        alts: ['2,5', '−0,4', '−2', '−2,5'],
        correta: 3,
        res: 'k = 10/(−4) = −2,5 (confira em y: −15/6 = −2,5).'
      }
    ]
  };

  // =========================================================================
  // 20. 9ef-l03-mod-47-48 — Triângulos semelhantes (OPENER — só fechamento)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-47-48'] = {
    titulo: 'Triângulos semelhantes',
    referencia: 'Livro 3 • Grupo 3 • Módulos 47 e 48',
    fechamento: [
      {
        id: 'm47-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 30,
        q: 'Por que o critério <strong>AA (Ângulo-Ângulo)</strong> é suficiente para garantir que dois triângulos sejam semelhantes?',
        alts: [
          'Porque a soma dos ângulos internos é sempre 180°, então o 3º ângulo também será igual.',
          'Porque todo triângulo é isósceles.',
          'Porque triângulos nunca têm lados proporcionais.',
          'Porque os dois triângulos precisam ser retângulos.'
        ],
        correta: 0,
        res: 'Se dois pares de ângulos são congruentes, o terceiro ângulo fica automaticamente igual pela soma 180°.'
      },
      {
        id: 'm47-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 30,
        q: 'Na semelhança de triângulos <strong>ΔABC ∼ ΔDEF</strong>, o que são lados <strong>homólogos</strong>?',
        alts: [
          'Lados que sempre têm a mesma medida.',
          'Lados opostos a ângulos correspondentes congruentes.',
          'Lados que formam ângulo de 90°.',
          'Os dois maiores lados de cada triângulo somados.'
        ],
        correta: 1,
        res: 'Lados homólogos ocupam posições correspondentes, estando opostos aos ângulos iguais.'
      },
      {
        id: 'm47-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 30,
        q: 'Dois <strong>triângulos equiláteros</strong> quaisquer são sempre semelhantes?',
        alts: [
          'Não, pois seus perímetros diferem.',
          'Apenas se tiverem lados inteiros.',
          'Sim, pois todos os ângulos medem 60° (caso AA).',
          'Não, porque a altura muda.'
        ],
        correta: 2,
        res: 'Todo triângulo equilátero tem ângulos de 60°, 60° e 60°; pelo caso AA, quaisquer dois são semelhantes.'
      },
      {
        id: 'm47-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 30,
        q: 'O símbolo <strong>∼</strong> em <strong>ΔABC ∼ ΔDEF</strong> lê-se:',
        alts: ['é paralelo a', 'é igual a', 'é perpendicular a', 'é semelhante a'],
        correta: 3,
        res: 'O símbolo ∼ indica semelhança entre figuras geométricas.'
      },
      {
        id: 'm47-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 30,
        q: 'Nos triângulos semelhantes abaixo, qual é o valor do lado <strong>x</strong>?',
        svg: mkTriSem('Dois triângulos semelhantes com lados 3, 5, 7 e 6, x, 14', ['7', '3', '5'], ['14', '6', 'x'], ['α', 'α'], ['ΔABC ∼ ΔDEF', 'k = 2']),
        alts: ['10', '8', '12', '7,5'],
        correta: 0,
        res: 'A razão do maior para o menor é 6/3 = 14/7 = 2. Logo, x = 5 × 2 = 10.'
      },
      {
        id: 'm47-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 30,
        q: 'Um triângulo tem ângulos de <strong>50° e 65°</strong>. Outro tem ângulos de <strong>50° e 65°</strong>. Quanto mede o terceiro ângulo em ambos?',
        alts: ['55°', '60°', '65°', '70°'],
        correta: 2,
        res: '180° − (50° + 65°) = 180° − 115° = 65°.'
      },
      {
        id: 'm47-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 60,
        q: 'Um triângulo tem ângulos de <strong>40° e 70°</strong>. Qual par de ângulos garante que outro triângulo seja semelhante a ele?',
        alts: [
          '40° e 80°',
          '70° e 70°',
          '40° e 50°',
          '60° e 60°'
        ],
        correta: 1,
        res: 'O terceiro ângulo do primeiro é 180° − 110° = 70°. Assim ele tem ângulos 40°, 70°, 70° — combinando com 70° e 70°!'
      },
      {
        id: 'm47-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 60,
        q: 'No mesmo instante, um poste projeta sombra de <strong>6 m</strong> enquanto uma estaca de <strong>1,5 m</strong> projeta sombra de <strong>1,2 m</strong>. Qual é a altura do poste?',
        alts: ['6,5 m', '7,0 m', '8,0 m', '7,5 m'],
        correta: 3,
        res: 'h/6 = 1,5/1,2 ⇒ h/6 = 1,25 ⇒ h = 7,5 m.'
      },
      {
        id: 'm47-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 60,
        q: 'Se <strong>ΔABC ∼ ΔDEF</strong> com razão linear <strong>k = 1,5</strong>, então a razão entre suas áreas é:',
        alts: ['2,25', '1,5', '3,0', '4,5'],
        correta: 0,
        res: 'A razão entre áreas é k² = (1,5)² = 2,25.'
      },
      {
        id: 'm47-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 60,
        q: 'Um triângulo tem lados <strong>4, 6 e 8 cm</strong>. Um triângulo semelhante tem perímetro de <strong>45 cm</strong>. Quanto mede seu maior lado?',
        alts: ['15 cm', '18 cm', '20 cm', '24 cm'],
        correta: 2,
        res: 'Perímetro do menor = 18 cm. Razão k = 45/18 = 2,5. Maior lado = 8 × 2,5 = 20 cm.'
      },
      {
        id: 'm47-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 90,
        q: 'Na topografia de um rio, no terreno AB = <strong>100 m</strong> (com Â = 98° e B̂ = 32°). No papel, um triângulo semelhante tem AB = <strong>5 cm</strong> e AC = <strong>3,5 cm</strong>. Qual é a largura aproximada AC do rio?',
        alts: ['65 m', '70 m', '75 m', '80 m'],
        correta: 1,
        res: '3,5/5 = x/100 ⇒ x = 0,7 × 100 = 70 m.'
      },
      {
        id: 'm47-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 47–48', tempo: 90,
        q: 'Dois triângulos semelhantes têm áreas <strong>18 cm²</strong> e <strong>50 cm²</strong>. Se um lado do menor mede <strong>6 cm</strong>, quanto mede o lado homólogo do maior?',
        alts: ['8 cm', '9 cm', '12 cm', '10 cm'],
        correta: 3,
        res: 'k² = 50/18 = 25/9 ⇒ k = 5/3. Lado maior = 6 × (5/3) = 10 cm.'
      }
    ]
  };

  // =========================================================================
  // 21. 9ef-l03-mod-49-50 — Teorema fundamental da semelhança
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-49-50'] = {
    titulo: 'Teorema fundamental da semelhança – Triângulos semelhantes',
    referencia: 'Livro 3 • Grupo 3 • Módulos 49 e 50',
    moduloAnterior: 'Triângulos semelhantes',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 47 e 48',
      titulo: 'O Essencial: Triângulos Semelhantes',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 47 e 48: Triângulos semelhantes',
        'Triângulos Semelhantes',
        'Módulos 47 e 48',
        ['CRITÉRIO AA', '2 ângulos congruentes', 'garantem o 3º (soma 180°)'],
        ['LADOS HOMÓLOGOS', 'Opostos aos ângulos', 'correspondentes iguais'],
        ['RAZÃO k', 'AB/DE = BC/EF = AC/DF = k', 'Áreas variam com k²'],
        ['APLICAÇÕES', 'Sombras, rios e plantas', 'Mesma unidade sempre!']
      ),
      pontos: [
        'Em triângulos, <strong>dois ângulos congruentes (caso AA)</strong> bastam para provar a semelhança.',
        'Monte as proporções sempre comparando <strong>lados homólogos</strong> (opostos ao mesmo ângulo).',
        'Em problemas de topografia e sombras, converta medidas para a <strong>mesma unidade</strong> antes de calcular.'
      ]
    },
    abertura: [
      {
        id: 'm49-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 30,
        q: 'Qual critério garante diretamente que dois triângulos sejam semelhantes apenas observando seus ângulos?',
        alts: ['Caso AA (dois ângulos congruentes).', 'Ter um lado igual.', 'Ter a mesma cor.', 'Ter o mesmo perímetro.'],
        correta: 0,
        res: 'Como a soma dos ângulos internos é 180°, dois pares iguais forçam o terceiro par a ser igual.'
      },
      {
        id: 'm49-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 30,
        q: 'Se dois triângulos têm ângulos de <strong>35° e 95°</strong>, quanto mede o terceiro ângulo de ambos?',
        alts: ['40°', '50°', '60°', '45°'],
        correta: 1,
        res: '180° − (35° + 95°) = 180° − 130° = 50°.'
      },
      {
        id: 'm49-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 30,
        q: 'Em <strong>ΔABC ∼ ΔDEF</strong>, os lados homólogos são encontrados identificando:',
        alts: [
          'Os lados que se cruzam no desenho.',
          'Os lados desenhados sempre na vertical.',
          'Os lados opostos aos ângulos congruentes correspondentes.',
          'Os menores lados somados.'
        ],
        correta: 2,
        res: 'Lados homólogos estão sempre opostos a ângulos correspondentes de mesma medida.'
      },
      {
        id: 'm49-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 30,
        q: 'Todo par de <strong>triângulos equiláteros</strong> é semelhante porque:',
        alts: [
          'Seus lados medem sempre 1 cm.',
          'Têm um ângulo reto.',
          'Têm áreas iguais.',
          'Todos os ângulos internos medem 60°.'
        ],
        correta: 3,
        res: 'Pelo critério AA (60° e 60°), todos os triângulos equiláteros são semelhantes entre si.'
      },
      {
        id: 'm49-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 30,
        q: 'Se <strong>ΔPQR ∼ ΔXYZ</strong> com razão k = 2 (do maior XYZ para o menor PQR) e PQ = 7 cm, quanto mede XY?',
        alts: ['14 cm', '3,5 cm', '9 cm', '21 cm'],
        correta: 0,
        res: 'XY = 2 × PQ = 2 × 7 = 14 cm.'
      },
      {
        id: 'm49-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 60,
        q: 'Uma árvore projeta sombra de <strong>10 m</strong> ao mesmo tempo em que um bastão de <strong>2 m</strong> projeta sombra de <strong>2,5 m</strong>. Qual é a altura da árvore?',
        alts: ['6 m', '7 m', '8 m', '12,5 m'],
        correta: 2,
        res: 'h/10 = 2/2,5 = 0,8 ⇒ h = 8 m.'
      },
      {
        id: 'm49-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 60,
        q: 'Se a razão entre as alturas de dois triângulos semelhantes é <strong>3</strong>, então a razão entre suas áreas é:',
        alts: ['3', '9', '6', '12'],
        correta: 1,
        res: 'A razão entre áreas é o quadrado da razão linear: 3² = 9.'
      },
      {
        id: 'm49-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 47–48', tempo: 60,
        q: 'Dois triângulos semelhantes têm lados homólogos <strong>6 cm e 9 cm</strong>. Se o perímetro do menor é <strong>20 cm</strong>, qual é o do maior?',
        alts: ['24 cm', '27 cm', '36 cm', '30 cm'],
        correta: 3,
        res: 'k = 9/6 = 1,5 ⇒ perímetro maior = 20 × 1,5 = 30 cm.'
      }
    ],
    fechamento: [
      {
        id: 'm49-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 30,
        q: 'O <strong>Teorema Fundamental da Semelhança</strong> afirma que uma reta paralela a um lado de um triângulo, intersectando os outros dois:',
        alts: [
          'Divide o triângulo em dois quadrados.',
          'Determina um novo triângulo semelhante ao original.',
          'Gera apenas um triângulo com a mesma área.',
          'Só funciona em triângulos equiláteros.'
        ],
        correta: 1,
        res: 'Se MN // BC em ΔABC, o ângulo Â é comum e os pares correspondentes são congruentes ⇒ ΔAMN ∼ ΔABC.'
      },
      {
        id: 'm49-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 30,
        q: 'Em <strong>ΔABC</strong> com <strong>MN // BC</strong>, por que os ângulos B̂ e M̂ são congruentes?',
        alts: [
          'Porque são ângulos correspondentes em retas paralelas.',
          'Porque são opostos pelo vértice.',
          'Porque ambos sempre medem 60°.',
          'Porque são suplementares.'
        ],
        correta: 0,
        res: 'As paralelas MN e BC cortadas pela transversal AB formam ângulos correspondentes congruentes.'
      },
      {
        id: 'm49-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 30,
        q: 'Qual é o ângulo <strong>comum</strong> aos triângulos sobrepostos <strong>ΔAMN</strong> e <strong>ΔABC</strong> (com MN // BC)?',
        alts: ['B̂', 'Ĉ', 'Â', 'M̂'],
        correta: 2,
        res: 'O vértice A pertence aos dois triângulos, compartilhando o mesmo ângulo Â.'
      },
      {
        id: 'm49-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 30,
        q: 'Qual erro é mais comum ao resolver exercícios com triângulos sobrepostos (“um dentro do outro”)?',
        alts: [
          'Somar 180° para achar ângulos.',
          'Simplificar frações antes de multiplicar.',
          'Usar a mesma unidade de medida.',
          'Usar apenas o pedaço de baixo (MB) no lugar do lado total (AB = AM + MB).'
        ],
        correta: 3,
        res: 'Para comparar com o triângulo maior ΔABC, devemos usar o lado completo AB = AM + MB!'
      },
      {
        id: 'm49-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 30,
        q: 'No esquema abaixo (<strong>MN // BC</strong>), qual é a medida da base <strong>BC</strong>?',
        svg: mkTriParalela('Triângulo ABC com MN paralelo a BC', 'A', 'BC = ?', 'MN = 6', 'AM = 4', 'MB = 4', '', '', ['MN // BC', 'ΔAMN ∼ ΔABC']),
        alts: ['12', '10', '9', '8'],
        correta: 0,
        res: 'O lado total AB = 4 + 4 = 8. Assim AM/AB = 4/8 = 1/2 ⇒ 6/BC = 1/2 ⇒ BC = 12.'
      },
      {
        id: 'm49-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 30,
        q: 'Ao separar dois triângulos semelhantes <strong>ΔAMN</strong> e <strong>ΔABC</strong> (MN // BC), qual proporção está <em>correta</em>?',
        alts: [
          'AM/MB = MN/BC',
          'AM/AC = MN/BC',
          'AM/AB = MN/BC',
          'MB/AB = MN/BC'
        ],
        correta: 2,
        res: 'Razão entre lados homólogos de ΔAMN e ΔABC: AM/AB = AN/AC = MN/BC.'
      },
      {
        id: 'm49-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 60,
        q: 'Em <strong>ΔACB</strong> com <strong>ED // AB</strong>, temos AB = 9, ED = 6, DC = x e BD = 4 (com BC = x + 4). Qual é o valor de <strong>x</strong>?',
        alts: ['6', '8', '10', '9'],
        correta: 1,
        res: '(x + 4)/x = 9/6 ⇒ 9x = 6x + 24 ⇒ 3x = 24 ⇒ x = 8.'
      },
      {
        id: 'm49-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 60,
        q: 'Na mesma configuração (<strong>ED // AB</strong>, AB = 9, ED = 6, EC = 8 e AE = y, com AC = y + 8), qual é o valor de <strong>y</strong>?',
        alts: ['2', '6', '8', '4'],
        correta: 3,
        res: '(y + 8)/8 = 9/6 = 3/2 ⇒ y + 8 = 12 ⇒ y = 4.'
      },
      {
        id: 'm49-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 60,
        q: 'Se <strong>M</strong> e <strong>N</strong> são os <em>pontos médios</em> dos lados AB e AC de ΔABC, qual afirmação é verdadeira sobre MN?',
        alts: [
          'MN // BC e MN = BC/2.',
          'MN = BC.',
          'MN = 2 · BC.',
          'ΔAMN tem área igual à metade da área de ΔABC.'
        ],
        correta: 0,
        res: 'A razão linear é 1/2, então MN é paralelo a BC e mede metade de BC (e a área é 1/4 da original).'
      },
      {
        id: 'm49-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 60,
        q: 'Em <strong>ΔABC</strong> com <strong>DE // BC</strong>, AD = 3, DB = 6 e DE = 5. Quanto mede <strong>BC</strong>?',
        alts: ['10', '12', '15', '18'],
        correta: 2,
        res: 'AB = 3 + 6 = 9. Logo AD/AB = 3/9 = 1/3 ⇒ 5/BC = 1/3 ⇒ BC = 15.'
      },
      {
        id: 'm49-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 90,
        q: 'Em <strong>ΔABC</strong> com <strong>MN // BC</strong>, temos AM = 2 e MB = 3. Se a área de <strong>ΔAMN</strong> é <strong>8 cm²</strong>, qual é a área do triângulo maior <strong>ΔABC</strong>?',
        alts: ['20 cm²', '50 cm²', '40 cm²', '32 cm²'],
        correta: 1,
        res: 'AB = 2 + 3 = 5, então k = 5/2. Área(ΔABC) = 8 × (5/2)² = 8 × 25/4 = 50 cm².'
      },
      {
        id: 'm49-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 49–50', tempo: 90,
        q: 'Em <strong>ΔABC</strong> com <strong>DE // BC</strong>, AD = x, DB = 4, AE = x + 3 e EC = 6. Qual é o valor de <strong>x</strong>?',
        alts: ['4', '5', '8', '6'],
        correta: 3,
        res: 'x/4 = (x + 3)/6 ⇒ 6x = 4x + 12 ⇒ 2x = 12 ⇒ x = 6.'
      }
    ]
  };

  // =========================================================================
  // 22. 9ef-l03-mod-51-53 — Feixe paralelas –Teorema de Tales (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-51-53'] = {
    titulo: 'Feixe paralelas –Teorema de Tales',
    referencia: 'Livro 3 • Grupo 3 • Módulos 51 a 53',
    fechamento: [
      {
        id: 'm51-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 30,
        q: 'O que afirma o <strong>Teorema de Tales</strong> para um feixe de retas paralelas cortado por duas transversais?',
        alts: [
          'Os segmentos correspondentes nas transversais são sempre iguais.',
          'Os segmentos determinados em uma transversal são proporcionais aos correspondentes na outra.',
          'As transversais devem ser perpendiculares às paralelas.',
          'A soma dos segmentos é sempre igual a 180.'
        ],
        correta: 1,
        res: 'Em a // b // c cortadas por t e u, vale AB/BC = DE/EF e também AB/AC = DE/DF.'
      },
      {
        id: 'm51-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 30,
        q: 'No Teorema de Tales, além da proporção <em>parte / parte</em> (AB/BC = DE/EF), podemos usar:',
        alts: [
          'A razão parte / todo (AB/AC = DE/DF).',
          'Apenas multiplicação cruzada com soma.',
          'Apenas medidas em metros.',
          'A razão entre segmentos de faixas diferentes.'
        ],
        correta: 0,
        res: 'Tales vale tanto para parte/parte quanto para parte/todo, respeitando sempre a correspondência entre as faixas.'
      },
      {
        id: 'm51-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 30,
        q: 'Qual condição é indispensável para aplicar o Teorema de Tales entre retas <strong>a, b e c</strong>?',
        alts: [
          'Que elas se cruzem no mesmo ponto.',
          'Que formem ângulos de 45°.',
          'Que sejam paralelas entre si (a // b // c).',
          'Que estejam à mesma distância entre si.'
        ],
        correta: 2,
        res: 'As retas precisam ser paralelas; os espaçamentos entre elas podem ser diferentes.'
      },
      {
        id: 'm51-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 30,
        q: 'No feixe de paralelas abaixo, qual é o valor de <strong>x</strong>?',
        svg: mkTales('Feixe de três paralelas a, b, c com segmentos 4, 6 e 6, x', '4', '6', '6', 'x', 'Teorema de Tales'),
        alts: ['8', '10', '7,5', '9'],
        correta: 3,
        res: '4/6 = 6/x ⇒ 4x = 36 ⇒ x = 9.'
      },
      {
        id: 'm51-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 30,
        q: 'Qual teorema do capítulo anterior pode ser <strong>demonstrado</strong> usando o Teorema de Tales?',
        alts: [
          'O Teorema Fundamental da Semelhança de triângulos.',
          'A área do círculo.',
          'A soma dos ângulos de um pentágono.',
          'O produto notável do cubo.'
        ],
        correta: 0,
        res: 'Com Tales e uma paralela auxiliar no triângulo, demonstramos a proporcionalidade dos lados em ΔAMN ∼ ΔABC.'
      },
      {
        id: 'm51-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 30,
        q: 'Em um feixe <strong>a // b // c</strong>, a transversal 1 tem segmentos <strong>3 e 5</strong>. Na transversal 2, o segmento correspondente a 3 mede <strong>9</strong>. Quanto mede o outro?',
        alts: ['12', '18', '15', '11'],
        correta: 2,
        res: '3/5 = 9/x ⇒ 3x = 45 ⇒ x = 15.'
      },
      {
        id: 'm51-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 60,
        q: 'Em um feixe <strong>a // b // c</strong>, uma transversal tem segmentos consecutivos <strong>6 e 21</strong>. Na outra, os correspondentes são <strong>x e y</strong> com <strong>x + y = 18</strong>. Quanto valem x e y?',
        alts: ['x = 6 e y = 12', 'x = 4 e y = 14', 'x = 5 e y = 13', 'x = 3 e y = 15'],
        correta: 1,
        res: 'Total na 1ª transversal: 6 + 21 = 27. Assim x/18 = 6/27 ⇒ x = 4; e y = 18 − 4 = 14.'
      },
      {
        id: 'm51-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 60,
        q: 'Se uma transversal tem dois segmentos de <strong>medidas iguais</strong> entre três paralelas, o que ocorre em qualquer outra transversal?',
        alts: [
          'Os segmentos terão medidas diferentes.',
          'Serão o dobro dos primeiros.',
          'Não é possível afirmar sem medir os ângulos.',
          'Os segmentos correspondentes também terão medidas iguais.'
        ],
        correta: 3,
        res: 'Se AB/BC = 1, por Tales DE/EF = 1, logo DE = EF.'
      },
      {
        id: 'm51-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 60,
        q: 'Qual situação prática do cotidiano aplica diretamente o Teorema de Tales?',
        alts: [
          'Divisão proporcional de frentes de lotes urbanos entre ruas paralelas.',
          'Cálculo da temperatura média de uma sala.',
          'Medição do peso de uma caixa.',
          'Conversão de horas em minutos.'
        ],
        correta: 0,
        res: 'Ruas paralelas e divisas transversais formam um feixe clássico de Tales em loteamentos e plantas.'
      },
      {
        id: 'm51-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 60,
        q: 'Dois terrenos vizinhos ficam entre duas avenidas paralelas. Pela avenida A, as frentes medem <strong>12 m e 18 m</strong>. Pela avenida B, o total das duas frentes é <strong>40 m</strong>. Qual é a frente do maior terreno na avenida B?',
        alts: ['16 m', '20 m', '24 m', '26 m'],
        correta: 2,
        res: 'Total em A = 30 m. Maior em B: y/40 = 18/30 = 3/5 ⇒ y = 24 m.'
      },
      {
        id: 'm51-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 90,
        q: 'Em um feixe <strong>a // b // c</strong>, os segmentos na transversal 1 medem <strong>x</strong> e <strong>x + 4</strong>, e na transversal 2 medem <strong>4</strong> e <strong>6</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['6', '8', '10', '12'],
        correta: 1,
        res: 'x/(x + 4) = 4/6 = 2/3 ⇒ 3x = 2x + 8 ⇒ x = 8.'
      },
      {
        id: 'm51-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 51–53', tempo: 90,
        q: 'Em um feixe <strong>a // b // c</strong>, a transversal s tem segmentos <strong>2x − 1</strong> e <strong>x + 5</strong>, enquanto t tem segmentos <strong>6</strong> e <strong>4</strong> (respectivamente). Quanto vale <strong>x</strong>?',
        alts: ['10', '12', '15', '17'],
        correta: 3,
        res: '(2x − 1)/(x + 5) = 6/4 = 3/2 ⇒ 4x − 2 = 3x + 15 ⇒ x = 17.'
      }
    ]
  };

  // =========================================================================
  // 23. 9ef-l03-mod-54 — Feixe de paralelas – Aplicação no estudo de ângulos
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l03-mod-54'] = {
    titulo: 'Feixe de paralelas – Aplicação no estudo de ângulos',
    referencia: 'Livro 3 • Grupo 3 • Módulo 54',
    moduloAnterior: 'Feixe paralelas –Teorema de Tales',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 51 a 53',
      titulo: 'O Essencial: Teorema de Tales',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 51 a 53: Teorema de Tales',
        'Teorema de Tales',
        'Módulos 51 a 53',
        ['FEIXE PARALELO', 'a // b // c cortadas por', 'duas transversais t e u'],
        ['PARTE / PARTE', 'AB / BC = DE / EF', 'Mesmas faixas paralelas'],
        ['PARTE / TODO', 'AB / AC = DE / DF', 'Útil quando dão a soma!'],
        ['APLICAÇÕES', 'Loteamentos, escadas', 'e prova da semelhança']
      ),
      pontos: [
        'Em retas <strong>paralelas cortadas por transversais</strong>, os segmentos correspondentes são proporcionais.',
        'Podemos montar tanto razões <strong>parte/parte</strong> quanto <strong>parte/todo</strong>.',
        'Quando a soma x + y é fornecida, use a razão <strong>parte/todo</strong> para resolver rapidamente.'
      ]
    },
    abertura: [
      {
        id: 'm54-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 30,
        q: 'Qual é a condição para usar o Teorema de Tales em três retas cortadas por duas transversais?',
        alts: [
          'As três retas precisam ser paralelas entre si.',
          'As transversais precisam ser paralelas.',
          'Os segmentos precisam ser todos iguais.',
          'As retas precisam formar 90° com a transversal.'
        ],
        correta: 0,
        res: 'O feixe deve ser composto por retas paralelas (a // b // c).'
      },
      {
        id: 'm54-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 30,
        q: 'No Teorema de Tales, quando conhecemos apenas a <strong>soma total (x + y)</strong> em uma transversal, qual razão facilita o cálculo?',
        alts: ['Multiplicação direta.', 'Razão parte / todo.', 'Soma dos ângulos.', 'Subtraindo as paralelas.'],
        correta: 1,
        res: 'A razão parte/todo compara cada pedaço ao comprimento total x + y da transversal.'
      },
      {
        id: 'm54-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 30,
        q: 'Se <strong>AB/BC = DE/EF</strong> vale em um feixe paralelo, e sabemos que <strong>AB = 2 · BC</strong>, então:',
        alts: ['DE = BC.', 'EF = 2 · DE.', 'DE = 2 · EF.', 'DE + EF = 180.'],
        correta: 2,
        res: 'A razão se preserva na outra transversal: DE/EF = 2 ⇒ DE = 2 · EF.'
      },
      {
        id: 'm54-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 30,
        q: 'Em um feixe <strong>a // b // c</strong>, os segmentos correspondentes ficam localizados:',
        alts: [
          'Sempre fora do feixe.',
          'Em diagonais aleatórias.',
          'Apenas na reta central b.',
          'Entre o mesmo par de retas paralelas.'
        ],
        correta: 3,
        res: 'Segmentos correspondentes ocupam a mesma faixa entre as mesmas duas paralelas.'
      },
      {
        id: 'm54-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 30,
        q: 'Em um feixe paralelo, <strong>5/10 = x/14</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['7', '6', '8', '9'],
        correta: 0,
        res: '5/10 = 1/2 ⇒ x = 14/2 = 7.'
      },
      {
        id: 'm54-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 60,
        q: 'Uma transversal tem segmentos <strong>4 e 8</strong>; na outra, os correspondentes são <strong>x e y</strong> com <strong>x + y = 15</strong>. Qual é o valor de <strong>y</strong>?',
        alts: ['5', '8', '10', '12'],
        correta: 2,
        res: 'Total = 12. Assim y/15 = 8/12 = 2/3 ⇒ y = 10.'
      },
      {
        id: 'm54-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 60,
        q: 'Ao aplicar o Teorema de Tales, podemos comparar dois segmentos da <strong>1ª transversal com uma razão</strong> e igualar aos dois correspondentes da 2ª?',
        alts: [
          'Não, só podemos somar segmentos.',
          'Sim, desde que mantida a ordem entre as faixas paralelas.',
          'Não, as transversais precisam ter o mesmo comprimento total.',
          'Apenas se as retas forem verticais.'
        ],
        correta: 1,
        res: 'Respeitando a ordem das faixas, AB/BC = DE/EF sempre vale.'
      },
      {
        id: 'm54-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 51–53', tempo: 60,
        q: 'Num feixe paralelo, a razão entre duas faixas é <strong>3/4</strong>. Se a menor faixa em uma transversal mede <strong>9 cm</strong>, quanto mede a maior?',
        alts: ['10 cm', '11 cm', '13,5 cm', '12 cm'],
        correta: 3,
        res: '3/4 = 9/y ⇒ 3y = 36 ⇒ y = 12 cm.'
      }
    ],
    fechamento: [
      {
        id: 'm54-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 30,
        q: 'Quando duas retas paralelas são cortadas por uma transversal, os <strong>ângulos correspondentes</strong> são:',
        alts: ['Suplementares (soma 180°).', 'Complementares (soma 90°).', 'Congruentes (mesma medida).', 'Sempre retos.'],
        correta: 2,
        res: 'Ângulos correspondentes ocupam a mesma posição relativa em relação às paralelas e têm medidas iguais.'
      },
      {
        id: 'm54-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 30,
        q: 'Dois ângulos <strong>colaterais internos</strong> em retas paralelas cortadas por uma transversal são:',
        alts: ['Suplementares (somam 180°).', 'Sempre iguais.', 'Opostos pelo vértice.', 'Complementares (somam 90°).'],
        correta: 0,
        res: 'Ângulos colaterais internos (mesmo lado da transversal, entre as paralelas) somam sempre 180°.'
      },
      {
        id: 'm54-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 30,
        q: 'Em retas paralelas cortadas por uma transversal, os ângulos <strong>alternos internos</strong> são:',
        alts: ['Suplementares.', 'Congruentes.', 'Sempre obtusos.', 'Sempre agudos.'],
        correta: 1,
        res: 'Em lados opostos da transversal e entre as paralelas, ângulos alternos internos têm medidas iguais.'
      },
      {
        id: 'm54-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 30,
        q: 'Qual é a melhor estratégia em problemas mistos que pedem <strong>ângulos e segmentos</strong> no mesmo feixe de paralelas?',
        alts: [
          'Misturar graus e metros na mesma fração.',
          'Ignorar as retas paralelas.',
          'Aplicar Tales para os ângulos.',
          'Resolver ângulos (relações em paralelas) e segmentos (Tales) separadamente.'
        ],
        correta: 3,
        res: 'Ângulos usam congruência/suplemento; segmentos usam proporcionalidade (Teorema de Tales).'
      },
      {
        id: 'm54-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 30,
        q: 'No feixe <strong>r // s // t</strong> abaixo, o ângulo indicado mede <strong>65°</strong>. Quanto mede seu ângulo <strong>correspondente x</strong>?',
        svg: mkTalesAng('Feixe r, s, t com ângulo 65 graus, correspondente x e segmentos 4,4 e p', '65°', 'x', '4,4 m', 'p', 'Ângulos + Tales'),
        alts: ['65°', '115°', '25°', '130°'],
        correta: 0,
        res: 'Ângulos correspondentes em retas paralelas são congruentes: x = 65°.'
      },
      {
        id: 'm54-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 30,
        q: 'Em uma mesma reta transversal que corta duas paralelas, por que um ângulo agudo e o ângulo adjacente obtuso são chamados de <strong>suplementares</strong>?',
        alts: [
          'Porque têm sempre a mesma medida.',
          'Porque ambos são menores que 90°.',
          'Porque juntos formam um ângulo raso de 180°.',
          'Porque ambos medem 45°.'
        ],
        correta: 2,
        res: 'Ângulos suplementares somam exatamente 180° — formando um ângulo raso sobre a reta.'
      },
      {
        id: 'm54-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 60,
        q: 'No feixe <strong>r // s // t</strong>, a transversal u tem segmentos <strong>4 m e 6 m</strong> e a transversal v tem <strong>4,4 m e p</strong>. Quanto mede <strong>p</strong>?',
        alts: ['5,5 m', '6,6 m', '6,0 m', '7,2 m'],
        correta: 1,
        res: '4/6 = 4,4/p ⇒ 4p = 26,4 ⇒ p = 6,6 m.'
      },
      {
        id: 'm54-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 60,
        q: 'Em duas paralelas cortadas por uma transversal, dois ângulos <strong>alternos internos</strong> medem <strong>3x − 10°</strong> e <strong>x + 40°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['15°', '20°', '30°', '25°'],
        correta: 3,
        res: '3x − 10 = x + 40 ⇒ 2x = 50 ⇒ x = 25°.'
      },
      {
        id: 'm54-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 60,
        q: 'Na “regra dos bicos” entre duas paralelas <strong>r // s</strong>, quando traçamos uma paralela auxiliar pelo vértice do ângulo interno <strong>θ</strong> entre os ângulos α e β, obtemos:',
        alts: ['θ = α + β', 'θ = α − β', 'θ = 180° − α − β', 'θ = (α + β)/2'],
        correta: 0,
        res: 'Por alternos internos, a paralela auxiliar divide θ exatamente em α e β, logo θ = α + β.'
      },
      {
        id: 'm54-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 60,
        q: 'Dois ângulos <strong>colaterais internos</strong> em paralelas medem <strong>2x</strong> e <strong>x + 60°</strong>. Quanto mede o menor deles?',
        alts: ['40°', '60°', '80°', '100°'],
        correta: 2,
        res: '2x + x + 60° = 180° ⇒ 3x = 120° ⇒ x = 40°. Os ângulos são 2x = 80° e x + 60° = 100°; o menor é 80°.'
      },
      {
        id: 'm54-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 90,
        q: 'Pela regra dos bicos entre <strong>r // s</strong>, os ângulos que apontam para a direita medem <strong>35° e 48°</strong>. Qual é o ângulo θ que aponta para a esquerda?',
        alts: ['73°', '83°', '97°', '65°'],
        correta: 1,
        res: 'θ = 35° + 48° = 83°.'
      },
      {
        id: 'm54-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 54', tempo: 90,
        q: 'Um feixe paralelo <strong>r // s // t</strong> tem segmentos <strong>6 e 9</strong> em uma transversal e <strong>x e 12</strong> na outra. Além disso, um ângulo na reta r mede <strong>72°</strong>. Quais são <strong>x</strong> e o ângulo <strong>colateral interno y</strong>?',
        alts: ['x = 8 e y = 72°', 'x = 10 e y = 108°', 'x = 9 e y = 108°', 'x = 8 e y = 108°'],
        correta: 3,
        res: 'Tales: 6/9 = x/12 ⇒ x = 8. Colateral interno: y = 180° − 72° = 108°.'
      }
    ]
  };

  // =========================================================================
  // 24. 9ef-l04-mod-55-56 — Quadrado da soma e da diferença (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-55-56'] = {
    titulo: 'Quadrado da soma e da diferença de dois termos',
    referencia: 'Livro 4 • Grupo 4 • Módulos 55 e 56',
    fechamento: [
      {
        id: 'm55-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Qual é o desenvolvimento correto do produto notável <strong>(a + b)²</strong>?',
        alts: ['a² + b²', 'a² + 2ab + b²', 'a² − 2ab + b²', '2a + 2b'],
        correta: 1,
        res: '(a + b)² = a² + 2ab + b² (quadrado do 1º + 2×1º×2º + quadrado do 2º).'
      },
      {
        id: 'm55-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Na expansão de <strong>(a − b)² = a² − 2ab + b²</strong>, qual é o sinal do último termo <strong>b²</strong>?',
        alts: [
          'Sempre positivo (+b²).',
          'Sempre negativo (−b²).',
          'Depende de a ser maior que b.',
          'É igual a zero.'
        ],
        correta: 0,
        res: 'Como (−b) · (−b) = +b², o quadrado do segundo termo é sempre positivo.'
      },
      {
        id: 'm55-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Por que a igualdade <strong>(a + b)² = a² + b²</strong> é um erro clássico?',
        alts: [
          'Porque falta elevar b ao quadrado.',
          'Porque o sinal do meio deveria ser negativo.',
          'Porque está faltando o termo central +2ab.',
          'Porque o resultado deveria ter 4 termos.'
        ],
        correta: 2,
        res: 'Aplicando a distributiva em (a + b)(a + b), surgem os dois retângulos ab + ab = +2ab.'
      },
      {
        id: 'm55-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Observe o mosaico de áreas para <strong>(x + 3)²</strong>. Qual termo está faltando na casa destacada?',
        svg: mkArea2x2('Mosaico 2x2 representando (x + 3) ao quadrado', 'x', '+3', 'x', '+3', ['x²', '3x', '?', '9']),
        alts: ['x', '6x', '9x', '3x'],
        correta: 3,
        res: 'A área da casa inferior esquerda é (+3) · x = 3x; somando com a outra, temos 6x.'
      },
      {
        id: 'm55-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Desenvolva corretamente <strong>(x + 5)²</strong>:',
        alts: ['x² + 10x + 25', 'x² + 25', 'x² + 5x + 25', 'x² − 10x + 25'],
        correta: 0,
        res: 'x² + 2 · x · 5 + 5² = x² + 10x + 25.'
      },
      {
        id: 'm55-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 30,
        q: 'Qual é a diferença entre os resultados de <strong>(a + b)²</strong> e <strong>(a − b)²</strong>?',
        alts: [
          'Todos os três termos trocam de sinal.',
          'O último termo troca de sinal.',
          'Apenas o sinal do termo central (±2ab) muda.',
          'Não há diferença nenhuma.'
        ],
        correta: 2,
        res: 'Os quadrados a² e b² permanecem positivos em ambos; apenas o duplo produto muda de +2ab para −2ab.'
      },
      {
        id: 'm55-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Desenvolva o produto notável <strong>(2x + 5)²</strong>:',
        alts: ['2x² + 20x + 25', '4x² + 20x + 25', '4x² + 10x + 25', '4x² + 25'],
        correta: 1,
        res: '(2x)² + 2 · (2x) · 5 + 5² = 4x² + 20x + 25.'
      },
      {
        id: 'm55-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Desenvolva <strong>(3x − 4)²</strong>:',
        alts: ['9x² − 12x + 16', '9x² − 24x − 16', '6x² − 24x + 16', '9x² − 24x + 16'],
        correta: 3,
        res: '(3x)² − 2 · (3x) · 4 + 4² = 9x² − 24x + 16.'
      },
      {
        id: 'm55-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Usando cálculo mental com o quadrado da soma, <strong>21² = (20 + 1)²</strong> resulta em:',
        alts: ['441', '401', '421', '440'],
        correta: 0,
        res: '20² + 2 · 20 · 1 + 1² = 400 + 40 + 1 = 441.'
      },
      {
        id: 'm55-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 60,
        q: 'Qual identidade algébrica é sempre equivalente a <strong>(a + b)² − (a − b)²</strong>?',
        alts: ['2a² + 2b²', '0', '4ab', '2ab'],
        correta: 2,
        res: '(a² + 2ab + b²) − (a² − 2ab + b²) = 4ab.'
      },
      {
        id: 'm55-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 90,
        q: 'Simplifique ao máximo a expressão <strong>(3x + 2)² − (3x − 2)²</strong>:',
        alts: ['12x', '24x', '18x² + 8', '0'],
        correta: 1,
        res: '(9x² + 12x + 4) − (9x² − 12x + 4) = 24x.'
      },
      {
        id: 'm55-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 55–56', tempo: 90,
        q: 'Sabendo que <strong>a + b = 7</strong> e <strong>ab = 10</strong>, qual é o valor de <strong>a² + b²</strong>?',
        alts: ['49', '39', '19', '29'],
        correta: 3,
        res: '(a + b)² = a² + 2ab + b² ⇒ 49 = a² + b² + 20 ⇒ a² + b² = 29.'
      }
    ]
  };

  // =========================================================================
  // 25. 9ef-l04-mod-57-58 — Produto da soma pela diferença de dois termos
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-57-58'] = {
    titulo: 'Produto da soma pela diferença de dois termos',
    referencia: 'Livro 4 • Grupo 4 • Módulos 57 e 58',
    moduloAnterior: 'Quadrado da soma e da diferença de dois termos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 55 e 56',
      titulo: 'O Essencial: (a + b)² e (a − b)²',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 55 e 56: Quadrado da soma e da diferença',
        'Quadrado de Binômio',
        'Módulos 55 e 56',
        ['QUADRADO DA SOMA', '(a + b)² = a² + 2ab + b²', 'Sempre 3 termos'],
        ['QUADRADO DA DIFERENÇA', '(a − b)² = a² − 2ab + b²', 'Último termo é +b²!'],
        ['ERRO CLÁSSICO', '(a + b)² ≠ a² + b²', 'Não esqueça o ±2ab'],
        ['CÁLCULO MENTAL', '21² = (20 + 1)²', '400 + 40 + 1 = 441']
      ),
      pontos: [
        '<strong>(a + b)² = a² + 2ab + b²</strong> e <strong>(a − b)² = a² − 2ab + b²</strong> sempre geram trinômios.',
        'O quadrado do 2º termo (<strong>+b²</strong>) é <strong>sempre positivo</strong> nos dois casos.',
        'Nunca esqueça o termo central <strong>±2ab</strong>: ele representa os dois retângulos do mosaico de áreas.'
      ]
    },
    abertura: [
      {
        id: 'm57-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Qual é o desenvolvimento de <strong>(a + b)²</strong>?',
        alts: ['a² + 2ab + b²', 'a² + b²', 'a² − 2ab + b²', '2ab'],
        correta: 0,
        res: '(a + b)² = a² + 2ab + b².'
      },
      {
        id: 'm57-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Na expansão de <strong>(x − 6)²</strong>, o sinal do termo <strong>36</strong> é:',
        alts: ['Negativo (−36).', 'Positivo (+36).', 'Nulo (0).', 'Depende do valor de x.'],
        correta: 1,
        res: '(−6)² = +36: o último termo é sempre positivo.'
      },
      {
        id: 'm57-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Quantos termos aparecem após desenvolver <strong>(x + 4)²</strong>?',
        alts: ['1 termo', '2 termos', '3 termos', '4 termos'],
        correta: 2,
        res: 'x² + 8x + 16 é um trinômio (3 termos).'
      },
      {
        id: 'm57-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Ao calcular <strong>(2x)²</strong>, devemos elevar ao quadrado:',
        alts: [
          'Apenas o x.',
          'Apenas o 2.',
          'Nenhum dos dois.',
          'Tanto o coeficiente 2 quanto a variável x (resultando em 4x²).'
        ],
        correta: 3,
        res: '(2x)² = 2² · x² = 4x².'
      },
      {
        id: 'm57-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 30,
        q: 'Qual é o termo central de <strong>(x − 7)²</strong>?',
        alts: ['−14x', '+14x', '−7x', '−49x'],
        correta: 0,
        res: '−2 · x · 7 = −14x.'
      },
      {
        id: 'm57-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 60,
        q: 'Desenvolva <strong>(2a + 3)²</strong>:',
        alts: ['4a² + 6a + 9', '2a² + 12a + 9', '4a² + 12a + 9', '4a² + 9'],
        correta: 2,
        res: '(2a)² + 2(2a)(3) + 3² = 4a² + 12a + 9.'
      },
      {
        id: 'm57-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 60,
        q: 'Para calcular <strong>99²</strong> mentalmente como <strong>(100 − 1)²</strong>, o resultado correto é:',
        alts: ['9999', '9801', '9899', '9901'],
        correta: 1,
        res: '10000 − 200 + 1 = 9801.'
      },
      {
        id: 'm57-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 55–56', tempo: 60,
        q: 'Se <strong>x² + kx + 25 = (x + 5)²</strong>, qual é o valor de <strong>k</strong>?',
        alts: ['5', '−10', '25', '10'],
        correta: 3,
        res: '(x + 5)² = x² + 10x + 25 ⇒ k = 10.'
      }
    ],
    fechamento: [
      {
        id: 'm57-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Qual é o resultado do produto notável <strong>(a + b)(a − b)</strong>?',
        alts: ['a² + b²', 'a² − b²', 'a² − 2ab + b²', 'a² + 2ab − b²'],
        correta: 1,
        res: 'Os termos opostos +ab e −ab se anulam, sobrando a diferença de dois quadrados: a² − b².'
      },
      {
        id: 'm57-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Por que o produto da soma pela diferença tem apenas <strong>dois termos</strong>?',
        alts: [
          'Porque os termos cruzados (+ab e −ab) são opostos e se cancelam.',
          'Porque b² sempre vira zero.',
          'Porque não aplicamos a distributiva.',
          'Porque a² soma com b².'
        ],
        correta: 0,
        res: 'Na distributiva: a² − ab + ab − b² = a² − b².'
      },
      {
        id: 'm57-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Na regra prática do produto da soma pela diferença, escrevemos sempre:',
        alts: [
          'Quadrado do 1º mais quadrado do 2º.',
          'Dobro do 1º menos dobro do 2º.',
          'Quadrado de quem mantém o sinal menos quadrado de quem troca de sinal.',
          'O produto dos dois sinais positivos.'
        ],
        correta: 2,
        res: 'Identificar quem mantém o sinal e quem troca evita erros quando os fatores vêm fora de ordem!'
      },
      {
        id: 'm57-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Observe o quadro de distributiva de <strong>(x + 4)(x − 4)</strong>. Quais dois termos se anulam na soma final?',
        svg: mkArea2x2('Grade 2x2 de (x + 4)(x - 4)', 'x', '−4', 'x', '+4', ['x²', '+4x', '−4x', '−16']),
        alts: ['x² e −16', 'x² e +4x', '−4x e −16', '+4x e −4x'],
        correta: 3,
        res: 'Os termos cruzados +4x e −4x são opostos e somam zero, restando apenas x² − 16.'
      },
      {
        id: 'm57-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Desenvolva <strong>(5x + 3y)(5x − 3y)</strong>:',
        alts: ['25x² − 9y²', '25x² + 9y²', '5x² − 3y²', '25x² − 15xy − 9y²'],
        correta: 0,
        res: '(5x)² − (3y)² = 25x² − 9y².'
      },
      {
        id: 'm57-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 30,
        q: 'Em <strong>(y + 4)(4 − y)</strong>, qual termo <strong>mantém</strong> o sinal positivo nos dois parênteses?',
        alts: ['O termo y.', 'Ambos trocam.', 'O termo 4 (resultando em 16 − y²).', 'Nenhum deles.'],
        correta: 2,
        res: 'O 4 é positivo em ambos os fatores e o y troca de sinal; logo, 4² − y² = 16 − y².'
      },
      {
        id: 'm57-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Calcule mentalmente <strong>53 × 47</strong> usando <strong>(50 + 3)(50 − 3)</strong>:',
        alts: ['2509', '2491', '2497', '2481'],
        correta: 1,
        res: '50² − 3² = 2500 − 9 = 2491.'
      },
      {
        id: 'm57-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Calcule <strong>104 × 96</strong> usando a diferença de quadrados:',
        alts: ['9964', '9996', '10016', '9984'],
        correta: 3,
        res: '(100 + 4)(100 − 4) = 10000 − 16 = 9984.'
      },
      {
        id: 'm57-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Qual produto de binômios produz exatamente <strong>9 − a²</strong>?',
        alts: ['(3 + a)(3 − a)', '(a + 3)(a − 3)', '(3 − a)²', '(3 + a)²'],
        correta: 0,
        res: '(3 + a)(3 − a) = 3² − a² = 9 − a².'
      },
      {
        id: 'm57-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 60,
        q: 'Desenvolva <strong>(x² + 5)(x² − 5)</strong>:',
        alts: ['x² − 25', 'x⁴ + 25', 'x⁴ − 25', 'x⁴ − 10x² − 25'],
        correta: 2,
        res: '(x²)² − 5² = x⁴ − 25.'
      },
      {
        id: 'm57-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 90,
        q: 'Simplifique ao máximo o produto sucessivo <strong>(x − 2)(x + 2)(x² + 4)</strong>:',
        alts: ['x⁴ + 16', 'x⁴ − 16', 'x⁴ − 8x² + 16', 'x² − 16'],
        correta: 1,
        res: '(x − 2)(x + 2) = x² − 4; depois (x² − 4)(x² + 4) = x⁴ − 16.'
      },
      {
        id: 'm57-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 57–58', tempo: 90,
        q: 'Quanto vale <strong>(√7 + √3)(√7 − √3)</strong>?',
        alts: ['10', '2', '21', '4'],
        correta: 3,
        res: '(√7)² − (√3)² = 7 − 3 = 4.'
      }
    ]
  };

  // =========================================================================
  // 26. 9ef-l04-mod-59 — Racionalização com produto notável
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-59'] = {
    titulo: 'Racionalização com produto notável',
    referencia: 'Livro 4 • Grupo 4 • Módulo 59',
    moduloAnterior: 'Produto da soma pela diferença de dois termos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 57 e 58',
      titulo: 'O Essencial: (a + b)(a − b)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 57 e 58: Produto da soma pela diferença',
        'Soma pela Diferença',
        'Módulos 57 e 58',
        ['IDENTIDADE', '(a + b)(a − b) = a² − b²', 'Cancelamento de ±ab'],
        ['ATENÇÃO À ORDEM', 'Quem mantém o sinal fica', 'positivo: (4+y)(4−y)=16−y²'],
        ['CÁLCULO MENTAL', '53 × 47 = (50+3)(50−3)', '2500 − 9 = 2491'],
        ['COM RADICAIS', '(√7+√3)(√7−√3) = 7 − 3 = 4', 'Base da racionalização!']
      ),
      pontos: [
        '<strong>(a + b)(a − b) = a² − b²</strong>: os termos opostos +ab e −ab se anulam automaticamente.',
        'Respeite sempre a ordem: quadrado de quem <strong>mantém o sinal</strong> menos quadrado de quem troca.',
        'Com raízes quadradas, esse produto <strong>elimina os radicais</strong> — preparando a racionalização!'
      ]
    },
    abertura: [
      {
        id: 'm59-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Qual é o resultado de <strong>(a + b)(a − b)</strong>?',
        alts: ['a² + b²', 'a² − b²', 'a² − 2ab + b²', '2a − 2b'],
        correta: 1,
        res: 'A soma pela diferença gera sempre a diferença de dois quadrados: a² − b².'
      },
      {
        id: 'm59-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'O que acontece com os termos <strong>+ab</strong> e <strong>−ab</strong> ao expandir (a + b)(a − b)?',
        alts: ['Eles se somam em 2ab.', 'Eles viram a²b².', 'Eles se anulam (soma zero).', 'Ficam negativos.'],
        correta: 2,
        res: 'Por serem simétricos/opostos, +ab − ab = 0.'
      },
      {
        id: 'm59-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Qual produto de binômios é igual a <strong>x² − 9</strong>?',
        alts: ['(x + 3)(x − 3)', '(x − 3)²', '(x + 9)(x − 1)', '(x + 3)²'],
        correta: 0,
        res: '(x + 3)(x − 3) = x² − 3² = x² − 9.'
      },
      {
        id: 'm59-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Qual é o resultado de <strong>(√5)²</strong>?',
        alts: ['25', '√10', '2√5', '5'],
        correta: 3,
        res: 'A potenciação ao quadrado e a raiz quadrada são operações inversas: (√5)² = 5.'
      },
      {
        id: 'm59-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 30,
        q: 'Desenvolva <strong>(4 + y)(4 − y)</strong>:',
        alts: ['16 − y²', 'y² − 16', '16 + y²', '8 − y²'],
        correta: 0,
        res: '4 mantém o sinal e y troca: 4² − y² = 16 − y².'
      },
      {
        id: 'm59-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 60,
        q: 'Quanto vale <strong>(√11 + √5)(√11 − √5)</strong>?',
        alts: ['16', '6', '√6', '55'],
        correta: 1,
        res: '(√11)² − (√5)² = 11 − 5 = 6.'
      },
      {
        id: 'm59-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 60,
        q: 'Qual produto de cálculo mental corresponde exatamente a <strong>40² − 2²</strong>?',
        alts: ['42 × 42', '38 × 38', '42 × 38', '40 × 36'],
        correta: 2,
        res: '(40 + 2)(40 − 2) = 42 × 38 = 1600 − 4 = 1596.'
      },
      {
        id: 'm59-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 57–58', tempo: 60,
        q: 'Quanto vale <strong>(3 + √2)(3 − √2)</strong>?',
        alts: ['11', '5', '1', '7'],
        correta: 3,
        res: '3² − (√2)² = 9 − 2 = 7.'
      }
    ],
    fechamento: [
      {
        id: 'm59-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 30,
        q: 'Qual é o <strong>fator conjugado</strong> do denominador <strong>√5 + √2</strong>?',
        alts: ['√5 + √2', '√5 − √2', '−√5 − √2', '5 − 2'],
        correta: 1,
        res: 'Para obter o conjugado de um binômio com raízes, trocamos apenas o sinal que separa os dois termos.'
      },
      {
        id: 'm59-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 30,
        q: 'Ao racionalizar uma fração multiplicando numerador e denominador pelo mesmo conjugado, o valor numérico da fração:',
        alts: [
          'Permanece exatamente o mesmo (fração equivalente).',
          'Dobra de valor.',
          'Fica negativo.',
          'Fica sempre igual a 1.'
        ],
        correta: 0,
        res: 'Multiplicar em cima e em baixo pela mesma expressão não nula equivale a multiplicar por 1.'
      },
      {
        id: 'm59-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 30,
        q: 'Qual é o fator conjugado de <strong>√7 − 2</strong>?',
        alts: ['√7 − 2', '2 − √7', '√7 + 2', '7 + 4'],
        correta: 2,
        res: 'Trocamos o sinal central (−) por (+): o conjugado é √7 + 2.'
      },
      {
        id: 'm59-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 30,
        q: 'Qual dica evita contas desnecessárias ao racionalizar <strong>12 / (√7 − √3)</strong>?',
        svg: mkConj('Racionalização de 12 sobre raiz de 7 menos raiz de 3', '12', '√7 − √3', '√7 + √3', 'Multiplicação pelo conjugado'),
        alts: [
          'Somar 12 com 7 antes de começar.',
          'Apagar as raízes direto do denominador.',
          'Multiplicar só o denominador pelo conjugado.',
          'Calcular o denominador primeiro para simplificar com o 12 antes de distribuir.'
        ],
        correta: 3,
        res: '(√7 − √3)(√7 + √3) = 4, e 12/4 = 3 simplifica imediatamente o cálculo!'
      },
      {
        id: 'm59-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 30,
        q: 'Qual número racional resulta do produto <strong>(√5 + √2)(√5 − √2)</strong>?',
        alts: ['3', '7', '√3', '23'],
        correta: 0,
        res: '(√5)² − (√2)² = 5 − 2 = 3.'
      },
      {
        id: 'm59-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 30,
        q: 'Por que o produto pelo conjugado <strong>(a − b)(a + b) = a² − b²</strong> elimina as raízes quadradas do denominador?',
        alts: [
          'Porque soma os índices das raízes.',
          'Porque transforma o denominador em zero.',
          'Porque eleva cada radical ao quadrado sem gerar termo cruzado com raiz.',
          'Porque apaga o sinal negativo da fração.'
        ],
        correta: 2,
        res: 'Em (√a + √b)(√a − √b) = (√a)² − (√b)² = a − b, os radicais desaparecem completamente.'
      },
      {
        id: 'm59-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 60,
        q: 'Racionalizando e simplificando <strong>12 / (√7 − √3)</strong>, obtemos:',
        alts: ['4(√7 + √3)', '3√7 + 3√3', '3√7 − 3√3', '12√7 + 12√3'],
        correta: 1,
        res: '12(√7 + √3)/(7 − 3) = 12(√7 + √3)/4 = 3(√7 + √3) = 3√7 + 3√3.'
      },
      {
        id: 'm59-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 60,
        q: 'Racionalize o denominador de <strong>6 / (√5 + √2)</strong>:',
        alts: ['6(√5 − √2)', '2√5 + 2√2', '3(√5 − √2)', '2(√5 − √2)'],
        correta: 3,
        res: '6(√5 − √2)/(5 − 2) = 6(√5 − √2)/3 = 2(√5 − √2).'
      },
      {
        id: 'm59-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 60,
        q: 'Por que multiplicar o denominador <strong>√5 + √2</strong> por <strong>√5 + √2</strong> (em vez do conjugado) <em>não</em> racionaliza a fração?',
        alts: [
          'Porque surge o termo +2√10, que mantém um radical no denominador.',
          'Porque o resultado vira zero.',
          'Porque o numerador desaparece.',
          'Porque (√5)² não dá 5.'
        ],
        correta: 0,
        res: '(√5 + √2)² = 5 + 2√10 + 2 = 7 + 2√10 — a raiz continua lá!'
      },
      {
        id: 'm59-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 60,
        q: 'Racionalize o denominador da fração <strong>10 / (√7 − 2)</strong>:',
        alts: ['10(√7 + 2)/5', '2(√7 + 2)', '10(√7 + 2)/3', '3(√7 + 2)'],
        correta: 2,
        res: 'Denominador: (√7)² − 2² = 7 − 4 = 3. Logo 10(√7 + 2)/3.'
      },
      {
        id: 'm59-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 90,
        q: 'Simplifique a fração racionalizando o denominador: <strong>1 / (√3 − √2) − 1 / (√3 + √2)</strong>:',
        alts: ['2√3', '2√2', '0', '√3 + √2'],
        correta: 1,
        res: 'Como (√3)² − (√2)² = 1: (√3 + √2) − (√3 − √2) = 2√2.'
      },
      {
        id: 'm59-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 59', tempo: 90,
        q: 'Racionalize o denominador de <strong>14 / (3 + √2)</strong>:',
        alts: ['2(3 + √2)', '14(3 − √2)/11', '7(3 − √2)/2', '2(3 − √2)'],
        correta: 3,
        res: 'Denominador: 3² − (√2)² = 9 − 2 = 7. Então 14(3 − √2)/7 = 2(3 − √2).'
      }
    ]
  };

  // =========================================================================
  // 27. 9ef-l04-mod-60-61 — Cubo da soma e da diferença de dois termos
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-60-61'] = {
    titulo: 'Cubo da soma e da diferença de dois termos',
    referencia: 'Livro 4 • Grupo 4 • Módulos 60 e 61',
    moduloAnterior: 'Racionalização com produto notável',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 59',
      titulo: 'O Essencial: Racionalização com Conjugado',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 59: Racionalização com produto notável',
        'Racionalização',
        'Módulo 59',
        ['FATOR CONJUGADO', 'Troque o sinal entre os', 'termos do denominador'],
        ['MULTIPLIQUE EM CIMA', 'e em baixo pelo conjugado', 'Valor não se altera (×1)'],
        ['DIFERENÇA DE QUADRADOS', '(√a+√b)(√a−√b) = a − b', 'As raízes somem!'],
        ['DICA DE OURO', 'Resolva o denominador', 'antes de distribuir o num.']
      ),
      pontos: [
        'Para denominadores binomiais com raízes quadradas, multiplicamos numerador e denominador pelo <strong>conjugado</strong>.',
        'A identidade <strong>(a + b)(a − b) = a² − b²</strong> elimina completamente os radicais do denominador.',
        'Calcule sempre o <strong>denominador primeiro</strong> para simplificar com o numerador antes de distribuir.'
      ]
    },
    abertura: [
      {
        id: 'm60-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 30,
        q: 'Qual é o fator conjugado de <strong>√10 − √3</strong>?',
        alts: ['√10 + √3', '−√10 − √3', '√10 − √3', '10 + 3'],
        correta: 0,
        res: 'O conjugado inverte apenas o sinal entre os dois termos: √10 + √3.'
      },
      {
        id: 'm60-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 30,
        q: 'Por que devemos multiplicar <em>tanto o numerador quanto o denominador</em> pelo conjugado?',
        alts: [
          'Para aumentar o valor da fração.',
          'Para manter a fração equivalente (multiplicando por 1).',
          'Para eliminar o numerador.',
          'Para transformar o resultado em zero.'
        ],
        correta: 1,
        res: 'c/c = 1 mantém o valor original da fração.'
      },
      {
        id: 'm60-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 30,
        q: 'Qual produto notável fundamenta a racionalização de denominadores binomiais?',
        alts: [
          'Quadrado da soma.',
          'Quadrado da diferença.',
          'Produto da soma pela diferença.',
          'Cubo da soma.'
        ],
        correta: 2,
        res: '(a + b)(a − b) = a² − b² eleva ambos os termos ao quadrado sem deixar termo central.'
      },
      {
        id: 'm60-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 30,
        q: 'Qual é o objetivo da racionalização de denominadores?',
        alts: [
          'Tornar o numerador igual a zero.',
          'Trocar a fração por uma potência.',
          'Aumentar o número de raízes embaixo.',
          'Eliminar radicais irracionais do denominador.'
        ],
        correta: 3,
        res: 'Racionalizar significa reescrever a fração com denominador racional.'
      },
      {
        id: 'm60-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 30,
        q: 'Quanto vale <strong>(√8 + √3)(√8 − √3)</strong>?',
        alts: ['5', '11', '√5', '24'],
        correta: 0,
        res: '8 − 3 = 5.'
      },
      {
        id: 'm60-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 60,
        q: 'Racionalize <strong>4 / (√6 − √2)</strong>:',
        alts: ['4(√6 + √2)', '√6 − √2', '√6 + √2', '2(√6 + √2)'],
        correta: 2,
        res: 'Denominador: 6 − 2 = 4. Cancela com o 4 do numerador ⇒ √6 + √2.'
      },
      {
        id: 'm60-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 60,
        q: 'Em <strong>9 / (5 − √7)</strong>, qual valor racional surge no denominador após aplicar o conjugado?',
        alts: ['2', '18', '12', '32'],
        correta: 1,
        res: '5² − (√7)² = 25 − 7 = 18 (e depois 9/18 = 1/2!).'
      },
      {
        id: 'm60-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 59', tempo: 60,
        q: 'Simplifique <strong>8 / (√5 + 1)</strong>:',
        alts: ['4(√5 − 1)', '2(√5 + 1)', '8(√5 − 1)', '2(√5 − 1)'],
        correta: 3,
        res: '8(√5 − 1)/(5 − 1) = 8(√5 − 1)/4 = 2(√5 − 1).'
      }
    ],
    fechamento: [
      {
        id: 'm60-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 30,
        q: 'Qual é o padrão de <strong>coeficientes</strong> na expansão de <strong>(a + b)³ = a³ + 3a²b + 3ab² + b³</strong>?',
        alts: ['1, 2, 2, 1', '1, 3, 3, 1', '1, 3, 1', '3, 3, 3, 3'],
        correta: 1,
        res: 'Os coeficientes binomiais do cubo são sempre 1, 3, 3 e 1.'
      },
      {
        id: 'm60-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 30,
        q: 'Como se comportam os <strong>sinais</strong> na expansão de <strong>(a − b)³</strong>?',
        alts: [
          'Alternam: +, −, +, −.',
          'São todos positivos.',
          'São todos negativos.',
          'Apenas o último é negativo.'
        ],
        correta: 0,
        res: '(a − b)³ = a³ − 3a²b + 3ab² − b³: os termos com expoente ímpar de b ficam negativos.'
      },
      {
        id: 'm60-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 30,
        q: 'Quantos termos obtemos ao desenvolver <strong>(a + b)³</strong>?',
        alts: ['2 termos', '3 termos', '4 termos', '6 termos'],
        correta: 2,
        res: 'a³ + 3a²b + 3ab² + b³ possui exatamente 4 termos.'
      },
      {
        id: 'm60-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 30,
        q: 'Em <strong>(a + b)³</strong>, por que afirmar que é igual a <strong>a³ + b³</strong> está <em>errado</em>?',
        svg: mkCardEq('Expansão do cubo da soma', 'Padrão do Cubo da Soma', '(a + b)³ = a³ + 3a²b + 3ab² + b³', 'Expoentes de a descem (3→0) e os de b sobem (0→3)', '#7c3aed'),
        alts: [
          'Porque o último termo deveria ser negativo.',
          'Porque a³ deveria ser 3a³.',
          'Porque falta um sinal de menos.',
          'Porque faltam os termos intermediários +3a²b + 3ab².'
        ],
        correta: 3,
        res: 'O produto (a + b)²(a + b) gera também os termos cruzados 3a²b e 3ab².'
      },
      {
        id: 'm60-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 30,
        q: 'Desenvolva corretamente <strong>(x + 2)³</strong>:',
        alts: [
          'x³ + 6x² + 12x + 8',
          'x³ + 8',
          'x³ + 6x² + 6x + 8',
          'x³ + 2x² + 4x + 8'
        ],
        correta: 0,
        res: 'x³ + 3x²(2) + 3x(2²) + 2³ = x³ + 6x² + 12x + 8.'
      },
      {
        id: 'm60-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 30,
        q: 'Qual é o sinal do último termo no desenvolvimento de <strong>(x − 5)³</strong>?',
        alts: ['Positivo (+125).', 'Nulo (0).', 'Negativo (−125).', 'Positivo (+25).'],
        correta: 2,
        res: 'Como (−5)³ = −125, o último termo é negativo.'
      },
      {
        id: 'm60-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 60,
        q: 'Desenvolva <strong>(x − 1)³</strong>:',
        alts: [
          'x³ − 3x² − 3x − 1',
          'x³ − 3x² + 3x − 1',
          'x³ + 3x² − 3x + 1',
          'x³ − 1'
        ],
        correta: 1,
        res: 'x³ − 3x²(1) + 3x(1²) − 1³ = x³ − 3x² + 3x − 1.'
      },
      {
        id: 'm60-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 60,
        q: 'Na expressão <strong>(2x)³</strong>, qual erro deve ser evitado?',
        alts: [
          'Multiplicar 2 × 2 × 2 = 8.',
          'Elevar x ao cubo dando x³.',
          'Usar parênteses ao substituir.',
          'Escrever 2x³ em vez de 8x³ (esquecer de elevar o coeficiente 2 ao cubo).'
        ],
        correta: 3,
        res: '(2x)³ = 2³ · x³ = 8x³.'
      },
      {
        id: 'm60-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 60,
        q: 'Qual é o termo em <strong>x²</strong> no desenvolvimento de <strong>(2x − 3)³</strong>?',
        alts: ['−36x²', '+36x²', '−18x²', '−12x²'],
        correta: 0,
        res: '−3 · (2x)² · 3 = −3 · 4x² · 3 = −36x².'
      },
      {
        id: 'm60-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 60,
        q: 'Desenvolva <strong>(x + 3)³</strong>:',
        alts: [
          'x³ + 9x² + 9x + 27',
          'x³ + 6x² + 18x + 27',
          'x³ + 9x² + 27x + 27',
          'x³ + 27'
        ],
        correta: 2,
        res: 'x³ + 3x²(3) + 3x(9) + 27 = x³ + 9x² + 27x + 27.'
      },
      {
        id: 'm60-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 90,
        q: 'Desenvolva completamente <strong>(2x − 3)³</strong>:',
        alts: [
          '8x³ − 18x² + 27x − 27',
          '8x³ − 36x² + 54x − 27',
          '8x³ − 36x² − 54x − 27',
          '6x³ − 36x² + 54x − 27'
        ],
        correta: 1,
        res: '8x³ − 3(4x²)(3) + 3(2x)(9) − 27 = 8x³ − 36x² + 54x − 27.'
      },
      {
        id: 'm60-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 60–61', tempo: 90,
        q: 'Sabendo que <strong>a + b = 5</strong> e <strong>ab = 6</strong>, quanto vale <strong>a³ + b³</strong>?',
        alts: ['125', '95', '45', '35'],
        correta: 3,
        res: '(a + b)³ = a³ + b³ + 3ab(a + b) ⇒ 125 = a³ + b³ + 3(6)(5) = a³ + b³ + 90 ⇒ a³ + b³ = 35.'
      }
    ]
  };

  // =========================================================================
  // 28. 9ef-l04-mod-62 — Quadrado da soma de três termos
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-62'] = {
    titulo: 'Quadrado da soma de três termos',
    referencia: 'Livro 4 • Grupo 4 • Módulo 62',
    moduloAnterior: 'Cubo da soma e da diferença de dois termos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 60 e 61',
      titulo: 'O Essencial: Cubo de um Binômio',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 60 e 61: Cubo da soma e da diferença',
        'Cubo de Binômio',
        'Módulos 60 e 61',
        ['COEFICIENTES', 'Sempre 1, 3, 3, 1', 'Total de 4 termos'],
        ['CUBO DA SOMA', 'a³ + 3a²b + 3ab² + b³', 'Todos os sinais positivos'],
        ['CUBO DA DIFERENÇA', 'a³ − 3a²b + 3ab² − b³', 'Alterna: +, −, +, −'],
        ['USE PARÊNTESES', '(2x)³ = 8x³', 'Eleve número e letra!']
      ),
      pontos: [
        'O cubo de dois termos segue o padrão <strong>1, 3, 3, 1</strong> e gera sempre <strong>4 termos</strong>.',
        'Em <strong>(a − b)³</strong>, os sinais se alternam (<strong>+, −, +, −</strong>) e o último termo é negativo.',
        'Use sempre parênteses em termos como <strong>(2x)³ = 8x³</strong> para não errar potências.'
      ]
    },
    abertura: [
      {
        id: 'm62-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 30,
        q: 'Quais são os coeficientes numéricos na expansão de <strong>(a + b)³</strong>?',
        alts: ['1, 3, 3, 1', '1, 2, 1', '1, 3, 1', '2, 3, 3, 2'],
        correta: 0,
        res: '(a + b)³ = 1a³ + 3a²b + 3ab² + 1b³.'
      },
      {
        id: 'm62-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 30,
        q: 'Na expansão de <strong>(a − b)³</strong>, a sequência correta de sinais é:',
        alts: ['+, +, +, +', '+, −, +, −', '+, −, −, +', '−, +, −, +'],
        correta: 1,
        res: 'a³ − 3a²b + 3ab² − b³.'
      },
      {
        id: 'm62-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 30,
        q: 'No cubo <strong>(a + b)³</strong>, à medida que lemos da esquerda para a direita, os expoentes de <strong>a</strong>:',
        alts: ['Sobem: 0 → 1 → 2 → 3.', 'Permanecem iguais a 3.', 'Descem: 3 → 2 → 1 → 0.', 'São todos pares.'],
        correta: 2,
        res: 'Os expoentes de a diminuem enquanto os de b aumentam, mantendo soma 3 em cada termo.'
      },
      {
        id: 'm62-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 30,
        q: 'Ao calcular <strong>(3x)³</strong>, qual propriedade das potências devemos aplicar?',
        alts: [
          'Elevar apenas a variável x ao cubo.',
          'Somar 3 + 3 e manter x.',
          'Multiplicar o coeficiente 3 pelo expoente 3.',
          'Elevar ao cubo tanto o coeficiente 3 quanto a variável x.'
        ],
        correta: 3,
        res: 'Na potência de um produto, o expoente distribui para cada fator: (3x)³ = 3³ · x³ = 27x³.'
      },
      {
        id: 'm62-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 30,
        q: 'Qual é o último termo de <strong>(x − 2)³</strong>?',
        alts: ['−8', '+8', '−6', '−4'],
        correta: 0,
        res: '(−2)³ = −8.'
      },
      {
        id: 'm62-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 60,
        q: 'Qual é o termo em <strong>x</strong> na expansão de <strong>(x + 2)³</strong>?',
        alts: ['6x', '8x', '12x', '24x'],
        correta: 2,
        res: '3 · x · 2² = 3 · x · 4 = 12x.'
      },
      {
        id: 'm62-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 60,
        q: 'Em todo termo do desenvolvimento de <strong>(a + b)³</strong>, a soma dos expoentes de <strong>a</strong> e <strong>b</strong> é sempre:',
        alts: ['2', '3', '4', '6'],
        correta: 1,
        res: 'É um polinômio homogêneo de grau 3: 3+0, 2+1, 1+2 e 0+3.'
      },
      {
        id: 'm62-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 60–61', tempo: 60,
        q: 'Desenvolva <strong>(x − 3)³</strong>:',
        alts: [
          'x³ − 9x² − 27x − 27',
          'x³ − 6x² + 18x − 27',
          'x³ − 9x² + 9x − 27',
          'x³ − 9x² + 27x − 27'
        ],
        correta: 3,
        res: 'x³ − 3x²(3) + 3x(9) − 27 = x³ − 9x² + 27x − 27.'
      }
    ],
    fechamento: [
      {
        id: 'm62-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 30,
        q: 'Quantos termos aparecem na expansão final de <strong>(a + b + c)²</strong>?',
        alts: ['3 termos', '6 termos', '9 termos', '4 termos'],
        correta: 1,
        res: 'São 3 quadrados (a², b², c²) + 3 duplos produtos (2ab, 2ac, 2bc) = 6 termos.'
      },
      {
        id: 'm62-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 30,
        q: 'Qual é a fórmula completa do <strong>quadrado da soma de três termos</strong>?',
        alts: [
          'a² + b² + c² + 2ab + 2ac + 2bc',
          'a² + b² + c²',
          'a² + b² + c² + ab + ac + bc',
          'a² + b² + c² + 3ab + 3ac + 3bc'
        ],
        correta: 0,
        res: 'Soma dos quadrados dos 3 termos mais todos os duplos produtos combinados dois a dois.'
      },
      {
        id: 'm62-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 30,
        q: 'No mosaico <strong>3×3</strong> que representa geometricamente <strong>(a + b + c)²</strong>, os três quadrados da diagonal principal correspondem a:',
        svg: mkArea3x3('Mosaico 3x3 de (a + b + c) ao quadrado', 'a', 'b', 'c', '3 quadrados + 3 pares iguais'),
        alts: ['ab, ac e bc', '2ab, 2ac e 2bc', 'a², b² e c²', 'a, b e c'],
        correta: 2,
        res: 'A diagonal principal reúne a², b² e c²; os 6 retângulos restantes formam 2ab + 2ac + 2bc.'
      },
      {
        id: 'm62-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 30,
        q: 'Em <strong>(x − y + 3)²</strong>, qual é o sinal dos três termos quadráticos <strong>x², y² e 9</strong>?',
        alts: [
          'O termo y² fica negativo.',
          'Todos ficam negativos.',
          'Apenas o 9 é positivo.',
          'Todos os três quadrados são sempre positivos.'
        ],
        correta: 3,
        res: 'Todo termo real elevado ao quadrado resulta positivo: (−y)² = +y².'
      },
      {
        id: 'm62-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 30,
        q: 'Desenvolva <strong>(x + y + 1)²</strong>:',
        alts: [
          'x² + y² + 1 + 2xy + 2x + 2y',
          'x² + y² + 1',
          'x² + y² + 1 + xy + x + y',
          'x² + y² + 1 + 2xy'
        ],
        correta: 0,
        res: 'x² + y² + 1² + 2xy + 2x(1) + 2y(1) = x² + y² + 1 + 2xy + 2x + 2y.'
      },
      {
        id: 'm62-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 30,
        q: 'Em <strong>(x − y + z)²</strong>, quais duplos produtos têm sinal <strong>negativo</strong>?',
        alts: [
          'Apenas +2xz.',
          'Todos os três.',
          '−2xy e −2yz (os que envolvem o termo −y).',
          'Nenhum deles.'
        ],
        correta: 2,
        res: '2(x)(−y) = −2xy, 2(x)(z) = +2xz e 2(−y)(z) = −2yz.'
      },
      {
        id: 'm62-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 60,
        q: 'Quais são os <strong>três duplos produtos</strong> de <strong>(2x − y + 3)²</strong>?',
        alts: [
          '+4xy, +12x, +6y',
          '−4xy, +12x, −6y',
          '−2xy, +6x, −3y',
          '−4xy, −12x, −6y'
        ],
        correta: 1,
        res: '2(2x)(−y) = −4xy; 2(2x)(3) = +12x; 2(−y)(3) = −6y.'
      },
      {
        id: 'm62-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 60,
        q: 'Desenvolva completamente <strong>(a + b − 2)²</strong>:',
        alts: [
          'a² + b² − 4 + 2ab − 4a − 4b',
          'a² + b² + 4 + 2ab + 4a + 4b',
          'a² + b² + 4 − 2ab − 4a − 4b',
          'a² + b² + 4 + 2ab − 4a − 4b'
        ],
        correta: 3,
        res: 'a² + b² + (−2)² + 2ab + 2a(−2) + 2b(−2) = a² + b² + 4 + 2ab − 4a − 4b.'
      },
      {
        id: 'm62-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 60,
        q: 'Para demonstrar a fórmula de <strong>(a + b + c)²</strong> a partir do quadrado da soma de dois termos, qual agrupamento usamos?',
        alts: ['[(a + b) + c]²', '(a + b)² + c²', 'a² + (b + c)²', '(a · b · c)²'],
        correta: 0,
        res: 'Tratar (a + b) como 1º termo e c como 2º termo permite aplicar (X + Y)² = X² + 2XY + Y².'
      },
      {
        id: 'm62-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 60,
        q: 'No desenvolvimento de <strong>(2x − y + 3)²</strong>, qual é a soma dos três termos quadráticos?',
        alts: ['2x² + y² + 9', '4x² − y² + 9', '4x² + y² + 9', '4x² + y² + 6'],
        correta: 2,
        res: '(2x)² + (−y)² + 3² = 4x² + y² + 9.'
      },
      {
        id: 'm62-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 90,
        q: 'Sabendo que <strong>a + b + c = 9</strong> e <strong>ab + ac + bc = 26</strong>, qual é o valor de <strong>a² + b² + c²</strong>?',
        alts: ['39', '29', '55', '81'],
        correta: 1,
        res: '9² = (a² + b² + c²) + 2(26) ⇒ 81 = (a² + b² + c²) + 52 ⇒ a² + b² + c² = 29.'
      },
      {
        id: 'm62-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 62', tempo: 90,
        q: 'Se <strong>a² + b² + c² = 30</strong> e <strong>a + b + c = 8</strong>, quanto vale <strong>ab + ac + bc</strong>?',
        alts: ['34', '22', '15', '17'],
        correta: 3,
        res: '64 = 30 + 2(ab + ac + bc) ⇒ 34 = 2(ab + ac + bc) ⇒ ab + ac + bc = 17.'
      }
    ]
  };

  // =========================================================================
  // 29. 9ef-l04-mod-63-64 — Fator comum e agrupamento (OPENER — só fechamento)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-63-64'] = {
    titulo: 'Fator comum e agrupamento',
    referencia: 'Livro 4 • Grupo 4 • Módulos 63 e 64',
    fechamento: [
      {
        id: 'm63-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'O que significa <strong>fatorar</strong> uma expressão algébrica?',
        alts: [
          'Somar todos os coeficientes numéricos.',
          'Reescrever uma soma ou diferença como um produto de fatores.',
          'Eliminar todas as letras da expressão.',
          'Trocar todos os sinais por negativos.'
        ],
        correta: 1,
        res: 'Fatorar é o processo inverso da multiplicação/distributiva: transformar adições e subtrações em produto.'
      },
      {
        id: 'm63-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Qual deve ser sempre o <strong>primeiro teste</strong> ao fatorar qualquer polinômio?',
        alts: [
          'Verificar se existe fator comum em evidência.',
          'Aplicar o cubo da soma.',
          'Racionalizar o denominador.',
          'Multiplicar toda a expressão por zero.'
        ],
        correta: 0,
        res: 'Regra de ouro: procure sempre primeiro o fator comum em evidência (MDC numérico e menores expoentes literais).'
      },
      {
        id: 'm63-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Ao colocar a parte literal comum em evidência, qual <strong>expoente</strong> escolhemos para cada letra comum?',
        alts: [
          'O maior expoente.',
          'A soma dos expoentes.',
          'O menor expoente presente em todos os termos.',
          'Sempre o expoente 2.'
        ],
        correta: 2,
        res: 'Para dividir todos os termos exatamente, escolhemos o MDC dos números e o menor expoente de cada letra comum.'
      },
      {
        id: 'm63-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Fatorando <strong>12x³ + 18x²</strong> pelo fator comum em evidência, obtemos:',
        alts: ['6x(2x² + 3)', '3x²(4x + 6)', '12x²(x + 6)', '6x²(2x + 3)'],
        correta: 3,
        res: 'MDC(12, 18) = 6 e menor expoente de x é 2. Assim 6x²(2x + 3).'
      },
      {
        id: 'm63-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Observe os pares agrupados abaixo. Qual <strong>binômio comum</strong> surge ao fatorar cada grupo?',
        svg: mkAgrupamento('Agrupamento de ax + ay com bx + by', 'ax + ay', 'bx + by', 'Fatoração por agrupamento'),
        alts: ['(x + y)', '(a + x)', '(b + y)', '(a − b)'],
        correta: 0,
        res: 'a(x + y) + b(x + y) = (x + y)(a + b).'
      },
      {
        id: 'm63-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Fatore colocando o fator comum em evidência: <strong>5a + 5b − 5c</strong>:',
        alts: ['5(a + b + c)', 'a + b − c', '5(a + b − c)', '15(a + b − c)'],
        correta: 2,
        res: 'O fator comum é 5: 5(a + b − c).'
      },
      {
        id: 'm63-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Fatore completamente a expressão <strong>8x³y² − 12x²y³</strong>:',
        alts: ['4xy(2x²y − 3xy²)', '4x²y²(2x − 3y)', '2x²y²(4x − 6y)', '4x²y²(2y − 3x)'],
        correta: 1,
        res: 'MDC(8, 12) = 4, menor expoente de x é 2 e de y é 2 ⇒ 4x²y²(2x − 3y).'
      },
      {
        id: 'm63-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Na fatoração por agrupamento, se o 2º grupo produzir um binômio com <strong>sinais opostos</strong> ao do 1º grupo (ex.: 3 − x em vez de x − 3), o que fazemos?',
        alts: [
          'Desistimos, pois não é possível fatorar.',
          'Ignoramos os sinais e juntamos mesmo assim.',
          'Trocamos apenas o primeiro termo.',
          'Colocamos −1 (ou fator negativo) em evidência no 2º grupo para igualar os parênteses.'
        ],
        correta: 3,
        res: 'Ajustar o sinal colocando fator negativo em evidência alinha os dois binômios idênticos.'
      },
      {
        id: 'm63-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Fatore por agrupamento: <strong>2ax − 6a − bx + 3b</strong>:',
        alts: ['(x − 3)(2a − b)', '(x + 3)(2a − b)', '(x − 3)(2a + b)', '(2a − 3)(x − b)'],
        correta: 0,
        res: '2a(x − 3) − b(x − 3) = (x − 3)(2a − b).'
      },
      {
        id: 'm63-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Ao fatorar <strong>6x + 3</strong> como <strong>3(2x + 1)</strong>, por que o número <strong>+1</strong> não pode desaparecer dentro dos parênteses?',
        alts: [
          'Porque 3 + 1 = 4.',
          'Porque todo parêntese precisa de um sinal de menos.',
          'Porque 3 ÷ 3 = 1; sem ele, a distributiva não recupera o termo +3.',
          'Porque o termo 3x vira zero.'
        ],
        correta: 2,
        res: 'Conferência pela distributiva: 3 · 2x + 3 · 1 = 6x + 3.'
      },
      {
        id: 'm63-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 90,
        q: 'Fatore por agrupamento a expressão <strong>x³ + x² + x + 1</strong>:',
        alts: ['(x + 1)(x − 1)', '(x + 1)(x² + 1)', '(x² − 1)(x + 1)', 'x(x² + 1)'],
        correta: 1,
        res: 'x²(x + 1) + 1(x + 1) = (x + 1)(x² + 1).'
      },
      {
        id: 'm63-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 63–64', tempo: 90,
        q: 'Fatore completamente <strong>3xy − 6x − 5y + 10</strong>:',
        alts: ['(y + 2)(3x − 5)', '(y − 2)(3x + 5)', '(3x − 2)(y − 5)', '(y − 2)(3x − 5)'],
        correta: 3,
        res: '3x(y − 2) − 5(y − 2) = (y − 2)(3x − 5).'
      }
    ]
  };

  // =========================================================================
  // 30. 9ef-l04-mod-65-66 — Diferença de dois quadrados
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-65-66'] = {
    titulo: 'Diferença de dois quadrados',
    referencia: 'Livro 4 • Grupo 4 • Módulos 65 e 66',
    moduloAnterior: 'Fator comum e agrupamento',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 63 e 64',
      titulo: 'O Essencial: Fator Comum e Agrupamento',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 63 e 64: Fator comum e agrupamento',
        'Fatoração Inicial',
        'Módulos 63 e 64',
        ['FATORAR', 'Transformar soma/subtração', 'em produto de fatores'],
        ['FATOR COMUM', '1º teste obrigatório!', 'MDC + menores expoentes'],
        ['AGRUPAMENTO', 'Pares de termos →', 'binômio comum em evidência'],
        ['AJUSTE DE SINAL', '−bx + 3b = −b(x − 3)', 'Iguale os parênteses!']
      ),
      pontos: [
        'O <strong>fator comum em evidência</strong> (MDC e menores expoentes) é sempre o 1º passo.',
        'No <strong>agrupamento</strong>, formamos pares para revelar um <strong>binômio comum</strong>.',
        'Quando os sinais do 2º par saem trocados, coloque um <strong>fator negativo</strong> em evidência.'
      ]
    },
    abertura: [
      {
        id: 'm65-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Qual é o primeiro teste recomendado em qualquer exercício de fatoração?',
        alts: [
          'Procurar fator comum em evidência.',
          'Aplicar o quadrado da soma.',
          'Elevar tudo ao quadrado.',
          'Eliminar as variáveis.'
        ],
        correta: 0,
        res: 'Sempre verifique primeiro se há fator comum a todos os termos.'
      },
      {
        id: 'm65-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Qual operação é o <strong>inverso</strong> da fatoração?',
        alts: ['Radiciação.', 'Multiplicação (distributiva).', 'Subtração.', 'Simplificação de frações.'],
        correta: 1,
        res: 'Fatorar reescreve uma soma em produto; a distributiva retorna do produto para a soma.'
      },
      {
        id: 'm65-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Ao fatorar <strong>10x⁴ + 15x²</strong>, qual é o fator comum máximo?',
        alts: ['5x⁴', '10x²', '5x²', 'x²'],
        correta: 2,
        res: 'MDC(10, 15) = 5 e menor expoente de x é 2 ⇒ 5x².'
      },
      {
        id: 'm65-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'No agrupamento, quando obtemos <strong>a(x − 2) + b(2 − x)</strong>, devemos:',
        alts: [
          'Somar a com b sem mexer nos sinais.',
          'Concluir que não existe fatoração.',
          'Multiplicar tudo por 2.',
          'Reescrever b(2 − x) como −b(x − 2) para igualar os binômios.'
        ],
        correta: 3,
        res: 'Colocando −1 em evidência, obtemos (x − 2)(a − b).'
      },
      {
        id: 'm65-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Fatore <strong>4m + 4</strong>:',
        alts: ['4(m + 1)', '4(m + 0)', '4m', '2(2m + 1)'],
        correta: 0,
        res: '4(m + 1) = 4m + 4.'
      },
      {
        id: 'm65-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 60,
        q: 'Fatore por agrupamento <strong>ax + 2a + bx + 2b</strong>:',
        alts: ['(x + 2)(a − b)', '(x − 2)(a + b)', '(x + 2)(a + b)', '(a + 2)(x + b)'],
        correta: 2,
        res: 'a(x + 2) + b(x + 2) = (x + 2)(a + b).'
      },
      {
        id: 'm65-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 60,
        q: 'Qual fatoração de <strong>12a² + 18a</strong> está na forma <em>mais completa</em> possível?',
        alts: ['2a(6a + 9)', '6a(2a + 3)', '3a(4a + 6)', 'a(12a + 18)'],
        correta: 1,
        res: 'As demais são fatorações parciais; 6 é o MDC completo de 12 e 18.'
      },
      {
        id: 'm65-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 63–64', tempo: 60,
        q: 'Fatore <strong>xy − 4x − y + 4</strong>:',
        alts: ['(y + 4)(x − 1)', '(y − 4)(x + 1)', '(x − 4)(y − 1)', '(y − 4)(x − 1)'],
        correta: 3,
        res: 'x(y − 4) − 1(y − 4) = (y − 4)(x − 1).'
      }
    ],
    fechamento: [
      {
        id: 'm65-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 30,
        q: 'Qual é a forma fatorada da <strong>diferença de dois quadrados</strong> <strong>a² − b²</strong>?',
        alts: ['(a − b)²', '(a + b)(a − b)', '(a + b)²', 'a(a − b²)'],
        correta: 1,
        res: 'A diferença de dois quadrados é o caminho inverso do produto da soma pela diferença: (a + b)(a − b).'
      },
      {
        id: 'm65-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 30,
        q: 'A expressão <strong>x² + 9</strong> (soma de dois quadrados) pode ser fatorada nos números <strong>reais</strong>?',
        alts: [
          'Não: a soma de dois quadrados não se fatora nos reais.',
          'Sim, em (x + 3)(x − 3).',
          'Sim, em (x + 3)².',
          'Sim, em (x + 9)(x + 1).'
        ],
        correta: 0,
        res: 'Nos números reais, apenas a DIFERENÇA de dois quadrados (a² − b²) se fatora assim.'
      },
      {
        id: 'm65-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 30,
        q: 'Ao fatorar <strong>49x² − 25y²</strong>, quais são as raízes quadradas dos dois termos que definem <em>a</em> e <em>b</em>?',
        alts: ['49x e 25y', '7x² e 5y²', '7x e 5y', '24,5x e 12,5y'],
        correta: 2,
        res: '√(49x²) = 7x e √(25y²) = 5y ⇒ (7x + 5y)(7x − 5y).'
      },
      {
        id: 'm65-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 30,
        q: 'Observe a identidade no cartão. Que tipo de operação deve separar os dois quadrados perfeitos para aplicá-la nos reais?',
        svg: mkCardEq('Regra da diferença de dois quadrados', '3º Caso de Fatoração', 'a² − b² = (a + b)(a − b)', 'Extraia a raiz quadrada de cada termo', '#047857'),
        alts: [
          'Uma multiplicação entre eles.',
          'Uma adição entre eles.',
          'Uma divisão exata.',
          'Uma subtração (diferença) entre os dois quadrados perfeitos.'
        ],
        correta: 3,
        res: 'A regra só se aplica à diferença (a² − b²); uma soma de quadrados não se fatora nos reais.'
      },
      {
        id: 'm65-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 30,
        q: 'Fatore <strong>49x² − 25y²</strong>:',
        alts: ['(7x + 5y)(7x − 5y)', '(7x − 5y)²', '(49x + 25y)(49x − 25y)', '(7x + 25y)(7x − y)'],
        correta: 0,
        res: '(7x)² − (5y)² = (7x + 5y)(7x − 5y).'
      },
      {
        id: 'm65-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 30,
        q: 'Por que a ordem da subtração importa ao fatorar <strong>100 − x²</strong>?',
        alts: [
          'Não importa: dá igual a (x + 10)(x − 10).',
          'É igual a (x − 10)².',
          'Porque o resultado correto é (10 + x)(10 − x), diferente de (x + 10)(x − 10).',
          'Porque 100 não é quadrado perfeito.'
        ],
        correta: 2,
        res: '(10 + x)(10 − x) = 100 − x², enquanto (x + 10)(x − 10) = x² − 100.'
      },
      {
        id: 'm65-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 60,
        q: 'Fatore completamente combinando fator comum e diferença de quadrados: <strong>3x² − 27</strong>:',
        alts: ['(3x + 9)(x − 3)', '3(x + 3)(x − 3)', '3(x − 3)²', '3(x² + 9)'],
        correta: 1,
        res: 'Primeiro fator comum: 3(x² − 9). Depois diferença de quadrados: 3(x + 3)(x − 3).'
      },
      {
        id: 'm65-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 60,
        q: 'Fatore completamente nos reais a expressão <strong>x⁴ − 16</strong>:',
        alts: [
          '(x² + 4)(x² − 4)',
          '(x + 2)²(x − 2)²',
          '(x + 2)(x − 2)(x − 2)(x + 2)',
          '(x² + 4)(x + 2)(x − 2)'
        ],
        correta: 3,
        res: 'x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x + 2)(x − 2). Note que x² + 4 não fatora nos reais!'
      },
      {
        id: 'm65-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 60,
        q: 'Qual é o valor de <strong>105² − 95²</strong> calculado rapidamente usando diferença de dois quadrados?',
        alts: ['2000', '1000', '100', '200'],
        correta: 0,
        res: '(105 + 95)(105 − 95) = 200 × 10 = 2000.'
      },
      {
        id: 'm65-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 60,
        q: 'Simplifique a fração algébrica (com x ≠ −3): <strong>(x² − 9) / (x + 3)</strong>:',
        alts: ['x + 3', 'x − 9', 'x − 3', 'x² − 3'],
        correta: 2,
        res: '(x + 3)(x − 3)/(x + 3) = x − 3.'
      },
      {
        id: 'm65-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 90,
        q: 'Fatore completamente nos reais a expressão <strong>2x⁴ − 32</strong>:',
        alts: [
          '2(x² + 4)(x² − 4)',
          '2(x² + 4)(x + 2)(x − 2)',
          '2(x + 2)²(x − 2)²',
          '(2x² + 8)(x + 2)(x − 2)'
        ],
        correta: 1,
        res: '2(x⁴ − 16) = 2(x² + 4)(x² − 4) = 2(x² + 4)(x + 2)(x − 2).'
      },
      {
        id: 'm65-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 65–66', tempo: 90,
        q: 'Calcule o valor exato de <strong>(2027² − 2025²) / 4</strong>:',
        alts: ['2025', '2027', '4052', '2026'],
        correta: 3,
        res: '(2027 + 2025)(2027 − 2025)/4 = (4052 · 2)/4 = 4052/2 = 2026.'
      }
    ]
  };

  // =========================================================================
  // 31. 9ef-l04-mod-67-68 — Trinômio quadrado perfeito
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l04-mod-67-68'] = {
    titulo: 'Trinômio quadrado perfeito',
    referencia: 'Livro 4 • Grupo 4 • Módulos 67 e 68',
    moduloAnterior: 'Diferença de dois quadrados',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 65 e 66',
      titulo: 'O Essencial: Diferença de Dois Quadrados',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 65 e 66: Diferença de dois quadrados',
        'a² − b²',
        'Módulos 65 e 66',
        ['FÓRMULA', 'a² − b² = (a + b)(a − b)', 'Ordem da subtração importa!'],
        ['SOMA DE QUADRADOS', 'x² + 9 NÃO fatora', 'nos números reais'],
        ['FATOR COMUM ANTES', '2x⁴ − 32 = 2(x⁴ − 16)', 'Depois fatore sucessivamente'],
        ['APLICAÇÕES', '105² − 95² = 200 × 10', 'Simplificação de frações']
      ),
      pontos: [
        '<strong>a² − b² = (a + b)(a − b)</strong>: extraia a raiz quadrada de cada termo respeitando a ordem.',
        'A <strong>soma de quadrados</strong> (como x² + 4 ou x² + 9) <strong>não se fatora</strong> nos números reais.',
        'Combine sempre com <strong>fator comum</strong> e verifique se o fator (a − b) ainda pode ser fatorado.'
      ]
    },
    abertura: [
      {
        id: 'm67-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 30,
        q: 'Qual é a fatoração de <strong>a² − b²</strong>?',
        alts: ['(a + b)(a − b)', '(a − b)²', '(a + b)²', 'a² + b²'],
        correta: 0,
        res: 'A diferença de quadrados fatora no produto da soma pela diferença.'
      },
      {
        id: 'm67-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 30,
        q: 'Qual expressão <strong>não</strong> pode ser fatorada nos números reais?',
        alts: ['x² − 16', 'x² + 16', '9 − y²', '4x² − 1'],
        correta: 1,
        res: 'x² + 16 é uma soma de dois quadrados positivos; não se fatora em ℝ.'
      },
      {
        id: 'm67-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 30,
        q: 'Por que convém testar o fator comum em <strong>2x² − 18</strong> antes de aplicar a diferença de dois quadrados?',
        alts: [
          'Porque 18 é menor que 2.',
          'Porque o sinal negativo impede fatoração.',
          'Porque, ao evidenciar 2, surgem os quadrados perfeitos x² e 9.',
          'Porque o resultado deve sempre ser uma soma.'
        ],
        correta: 2,
        res: '2x² − 18 = 2(x² − 9) = 2(x + 3)(x − 3): o fator comum revela a diferença de quadrados!'
      },
      {
        id: 'm67-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 30,
        q: 'Fatore <strong>16 − y²</strong>:',
        alts: ['(y + 4)(y − 4)', '(4 − y)²', '(y − 4)²', '(4 + y)(4 − y)'],
        correta: 3,
        res: '4² − y² = (4 + y)(4 − y).'
      },
      {
        id: 'm67-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 30,
        q: 'Ao fatorar <strong>5x² − 20</strong>, qual deve ser o primeiro passo?',
        alts: [
          'Colocar o fator comum 5 em evidência: 5(x² − 4).',
          'Extrair a raiz de 5.',
          'Somar 5 e 20.',
          'Escrever (5x + 20)(x − 1).'
        ],
        correta: 0,
        res: '5(x² − 4) = 5(x + 2)(x − 2).'
      },
      {
        id: 'm67-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 60,
        q: 'Calcule rapidamente <strong>52² − 48²</strong>:',
        alts: ['4', '200', '400', '16'],
        correta: 2,
        res: '(52 + 48)(52 − 48) = 100 × 4 = 400.'
      },
      {
        id: 'm67-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 60,
        q: 'Em <strong>x⁴ − 1 = (x² + 1)(x² − 1)</strong>, qual fator ainda precisa ser fatorado?',
        alts: ['Nenhum dos dois.', 'x² − 1 = (x + 1)(x − 1).', 'x² + 1 = (x + 1)².', 'Ambos.'],
        correta: 1,
        res: 'Fatoração completa nos reais: (x² + 1)(x + 1)(x − 1).'
      },
      {
        id: 'm67-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 65–66', tempo: 60,
        q: 'Simplifique <strong>(x² − 25) / (x − 5)</strong> para x ≠ 5:',
        alts: ['x − 5', '5', 'x² − 5', 'x + 5'],
        correta: 3,
        res: '(x + 5)(x − 5)/(x − 5) = x + 5.'
      }
    ],
    fechamento: [
      {
        id: 'm67-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 30,
        q: 'Um trinômio ordenado <strong>a² ± 2ab + b²</strong> é um <strong>Trinômio Quadrado Perfeito (TQP)</strong> quando:',
        alts: [
          'Os três termos são negativos.',
          'Dois termos são quadrados perfeitos positivos e o terceiro tem módulo igual a 2ab.',
          'Apenas o primeiro termo é quadrado perfeito.',
          'O termo central é sempre igual a ab.'
        ],
        correta: 1,
        res: 'Para ser TQP, os 3 critérios precisam valer: dois quadrados positivos (a² e b²) e termo restante igual a ±2ab.'
      },
      {
        id: 'm67-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 30,
        q: 'Em um TQP fatorado como <strong>(a ± b)²</strong>, o que determina o sinal (+ ou −) dentro dos parênteses?',
        alts: [
          'O sinal do termo central ±2ab.',
          'O sinal de a².',
          'O sinal de b².',
          'A escolha livre de quem resolve.'
        ],
        correta: 0,
        res: 'Os quadrados a² e b² são sempre positivos; quem define soma ou diferença é o sinal do termo ±2ab.'
      },
      {
        id: 'm67-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 30,
        q: 'Por que o trinômio <strong>x² + 5x + 9</strong> <em>não</em> é um Trinômio Quadrado Perfeito?',
        alts: [
          'Porque x² não é quadrado perfeito.',
          'Porque 9 não é quadrado perfeito.',
          'Porque 2 · x · 3 = 6x, que é diferente do termo central 5x.',
          'Porque tem sinal de mais.'
        ],
        correta: 2,
        res: 'Os extremos dão raízes x e 3, mas o teste do duplo produto resulta em 6x ≠ 5x.'
      },
      {
        id: 'm67-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 30,
        q: 'No cartão do TQP abaixo, além dos dois quadrados positivos, qual condição confirma que o trinômio é exatamente <strong>(a − b)²</strong>?',
        svg: mkCardEq('Teste dos 3 critérios do TQP', 'Teste do TQP', 'a² ± 2ab + b² = (a ± b)²', 'Confirme sempre se o termo central vale ±2·a·b', '#7c3aed'),
        alts: [
          'O termo b² ser negativo.',
          'O termo central ser apenas +ab.',
          'Todos os três termos serem negativos.',
          'O termo central ser exatamente igual a −2ab.'
        ],
        correta: 3,
        res: 'Apenas quando os quadrados são positivos e o termo restante vale −2ab obtemos (a − b)².'
      },
      {
        id: 'm67-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 30,
        q: 'Fatore o trinômio quadrado perfeito <strong>9x² − 24x + 16</strong>:',
        alts: ['(3x − 4)²', '(3x + 4)²', '(9x − 4)²', '(3x + 4)(3x − 4)'],
        correta: 0,
        res: 'Raízes: 3x e 4; teste: 2 · 3x · 4 = 24x ✓ ⇒ (3x − 4)².'
      },
      {
        id: 'm67-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 30,
        q: 'Qual dos trinômios abaixo <strong>é</strong> um Trinômio Quadrado Perfeito?',
        alts: ['x² + 6x + 8', 'x² − 8x − 16', 'x² − 8x + 16', 'x² + 4x + 16'],
        correta: 2,
        res: 'Em x² − 8x + 16: ambos os quadrados são positivos e 2 · x · 4 = 8x ✓ ⇒ (x − 4)².'
      },
      {
        id: 'm67-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 60,
        q: 'Qual valor positivo de <strong>k</strong> transforma <strong>x² + kx + 36</strong> em um TQP?',
        alts: ['6', '12', '18', '24'],
        correta: 1,
        res: 'Raízes: x e 6 ⇒ k = 2 · x · 6 / x = 12.'
      },
      {
        id: 'm67-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 60,
        q: 'Qual valor de <strong>c</strong> torna <strong>4x² + 20x + c</strong> um Trinômio Quadrado Perfeito?',
        alts: ['5', '10', '16', '25'],
        correta: 3,
        res: 'a = 2x. Como 2(2x)b = 20x ⇒ 4b = 20 ⇒ b = 5 ⇒ c = 5² = 25.'
      },
      {
        id: 'm67-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 60,
        q: 'Por que <strong>x² + 8x − 16</strong> <em>não</em> é um Trinômio Quadrado Perfeito?',
        alts: [
          'Porque o termo −16 é negativo (um quadrado perfeito real nunca é negativo).',
          'Porque 16 não tem raiz exata.',
          'Porque 8 não é par.',
          'Porque x² é positivo.'
        ],
        correta: 0,
        res: 'No desenvolvimento de (a ± b)², ambos os termos quadráticos a² e b² são obrigatoriamente positivos.'
      },
      {
        id: 'm67-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 60,
        q: 'Fatore combinando fator comum e TQP: <strong>2x² + 12x + 18</strong>:',
        alts: ['2(x − 3)²', '(2x + 3)²', '2(x + 3)²', '2(x + 9)²'],
        correta: 2,
        res: '2(x² + 6x + 9) = 2(x + 3)².'
      },
      {
        id: 'm67-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 90,
        q: 'Fatore completamente combinando TQP e diferença de dois quadrados: <strong>x² + 6x + 9 − y²</strong>:',
        alts: [
          '(x + 3 + y)²',
          '(x + 3 + y)(x + 3 − y)',
          '(x − 3 + y)(x − 3 − y)',
          '(x + y)(x − y + 9)'
        ],
        correta: 1,
        res: '(x + 3)² − y² = [(x + 3) + y][(x + 3) − y] = (x + 3 + y)(x + 3 − y).'
      },
      {
        id: 'm67-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 67–68', tempo: 90,
        q: 'Simplifique a fração algébrica (para x ≠ 4): <strong>(x² − 8x + 16) / (x² − 16)</strong>:',
        alts: [
          '(x + 4)/(x − 4)',
          '1',
          '−8x/(−16)',
          '(x − 4)/(x + 4)'
        ],
        correta: 3,
        res: '(x − 4)² / [(x + 4)(x − 4)] = (x − 4)/(x + 4).'
      }
    ]
  };
})();
