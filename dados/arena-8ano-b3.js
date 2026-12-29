/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (8º Ano • Coleção Infinito 2027)
   Bloco 3 (índices 32..47): Livro 4 (Cap. 10–11) e Livro 5 (Cap. 12–13)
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
      '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#FFFFFF">' + titulo + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="12.2" font-weight="700" fill="#DBEAFE">' + sub + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="' + r.t + '">' + r.d[0] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.3" font-weight="600" fill="#1E293B">' + r.d[1] + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + r.c + '">' + r.d[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' + body + WM_MAPA + '</svg>';
  }

  // Quadro de cards ou destaque algébrico (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10, pad = 18;
    var cw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="25" text-anchor="middle" font-family="' + FONT + '" font-size="11.6" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = pad + i * (cw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="38" width="' + cw.toFixed(1) + '" height="66" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="58" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + c.t + '</text>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="86" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 14.5) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + c.v + '</text>';
    }
    if (nota) {
      s += '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Polígono regular com diagonais, triangulação ou ângulos (420 x 186)
  function mkPoligono(aria, n, modo, rotulo, sub) {
    var cx = 132, cy = 94, R = 64;
    var pts = [], i, j;
    for (i = 0; i < n; i++) {
      var ang = (-Math.PI / 2) + (2 * Math.PI * i) / n;
      pts.push({ x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) });
    }
    var cores = ['#dbeafe', '#ede9fe', '#dcfce7', '#fef3c7', '#fee2e2', '#e0f2fe', '#fce7f3', '#f3e8ff'];
    var s = '';
    if (modo === 'triangulos') {
      for (i = 1; i < n - 1; i++) {
        s += '<polygon points="' +
          pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1) + ' ' +
          pts[i].x.toFixed(1) + ',' + pts[i].y.toFixed(1) + ' ' +
          pts[i + 1].x.toFixed(1) + ',' + pts[i + 1].y.toFixed(1) +
          '" fill="' + cores[(i - 1) % cores.length] + '" stroke="#2563eb" stroke-width="1.6"/>';
      }
    } else {
      var polyStr = '';
      for (i = 0; i < n; i++) {
        polyStr += pts[i].x.toFixed(1) + ',' + pts[i].y.toFixed(1) + ' ';
      }
      s += '<polygon points="' + polyStr.trim() + '" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.2"/>';
    }
    if (modo === 'diag1') {
      for (i = 2; i < n - 1; i++) {
        s += '<line x1="' + pts[0].x.toFixed(1) + '" y1="' + pts[0].y.toFixed(1) +
          '" x2="' + pts[i].x.toFixed(1) + '" y2="' + pts[i].y.toFixed(1) +
          '" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>';
      }
    } else if (modo === 'diagAll') {
      for (i = 0; i < n; i++) {
        for (j = i + 2; j < n; j++) {
          if (i === 0 && j === n - 1) continue;
          s += '<line x1="' + pts[i].x.toFixed(1) + '" y1="' + pts[i].y.toFixed(1) +
            '" x2="' + pts[j].x.toFixed(1) + '" y2="' + pts[j].y.toFixed(1) +
            '" stroke="#7c3aed" stroke-width="1.5" opacity="0.82"/>';
        }
      }
    } else if (modo === 'ext') {
      var pA = pts[0], pB = pts[1];
      var dx = pB.x - pA.x, dy = pB.y - pA.y;
      var len = Math.sqrt(dx * dx + dy * dy);
      var ex = pB.x + (dx / len) * 42, ey = pB.y + (dy / len) * 42;
      s += '<line x1="' + pB.x.toFixed(1) + '" y1="' + pB.y.toFixed(1) +
        '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) +
        '" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>';
      s += '<circle cx="' + pB.x.toFixed(1) + '" cy="' + pB.y.toFixed(1) + '" r="14" fill="none" stroke="#059669" stroke-width="2" opacity="0.75"/>';
      s += '<text x="' + (pB.x + 14).toFixed(1) + '" y="' + (pB.y - 10).toFixed(1) + '" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#dc2626">aₑ</text>';
      s += '<text x="' + (pB.x - 24).toFixed(1) + '" y="' + (pB.y + 18).toFixed(1) + '" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#059669">aᵢ</text>';
    }
    for (i = 0; i < n; i++) {
      s += '<circle cx="' + pts[i].x.toFixed(1) + '" cy="' + pts[i].y.toFixed(1) +
        '" r="' + ((modo === 'diag1' || modo === 'triangulos') && i === 0 ? 5.5 : 3.5) +
        '" fill="' + ((modo === 'diag1' || modo === 'triangulos') && i === 0 ? '#dc2626' : '#1e3a8a') + '"/>';
    }
    // Painel informativo à direita
    s += '<rect x="234" y="34" width="166" height="114" rx="11" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="317" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="#1e3a8a">' + rotulo + '</text>';
    s += '<line x1="252" y1="76" x2="382" y2="76" stroke="#e2e8f0" stroke-width="1.2"/>';
    if (sub && sub.length) {
      for (i = 0; i < sub.length; i++) {
        s += '<text x="317" y="' + (98 + i * 20) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#334155">' + sub[i] + '</text>';
      }
    }
    return svgWrap(420, 186, aria, s);
  }

  // Diagrama de ladrilhamento ao redor de um vértice (420 x 162)
  function mkLadrilho(aria, titulo, angs, nota) {
    var cx = 118, cy = 84, r = 52;
    var cores = ['#93c5fd', '#c4b5fd', '#6ee7b7', '#fcd34d', '#fca5a5', '#a5f3fc'];
    var start = -90, s = '';
    s += '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    for (var i = 0; i < angs.length; i++) {
      var a1 = start * Math.PI / 180;
      var a2 = (start + angs[i]) * Math.PI / 180;
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      var large = angs[i] > 180 ? 1 : 0;
      s += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
        ' Z" fill="' + cores[i % cores.length] + '" stroke="#1e293b" stroke-width="1.5"/>';
      var mid = ((start + angs[i] / 2) * Math.PI) / 180;
      s += '<text x="' + (cx + 30 * Math.cos(mid)).toFixed(1) + '" y="' + (cy + 30 * Math.sin(mid) + 4).toFixed(1) +
        '" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#0f172a">' + angs[i] + '°</text>';
      start += angs[i];
    }
    var soma = 0;
    for (var k = 0; k < angs.length; k++) soma += angs[k];
    var folga = 360 - soma;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#dc2626"/>';
    s += '<rect x="206" y="42" width="194" height="84" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="303" y="68" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="' + (folga === 0 ? '#047857' : '#b91c1c') + '">' +
      'Soma: ' + soma + '°' + (folga === 0 ? ' (Fecha 360°!)' : ' (Sobra ' + folga + '°)') + '</text>';
    s += '<text x="303" y="94" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="700" fill="#475569">' + nota + '</text>';
    return svgWrap(420, 162, aria, s);
  }

  // Mosaico geométrico de (a + b)² (420 x 172)
  function mkQuadSoma(aria, aLbl, bLbl, a2Txt, abTxt, b2Txt) {
    var x0 = 56, y0 = 32, a = 78, b = 42;
    var s = '<text x="210" y="18" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#0f172a">Mosaico de (' + aLbl + ' + ' + bLbl + ')²</text>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + a + '" height="' + a + '" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>';
    s += '<rect x="' + (x0 + a) + '" y="' + y0 + '" width="' + b + '" height="' + a + '" fill="#bbf7d0" stroke="#059669" stroke-width="1.8"/>';
    s += '<rect x="' + x0 + '" y="' + (y0 + a) + '" width="' + a + '" height="' + b + '" fill="#bbf7d0" stroke="#059669" stroke-width="1.8"/>';
    s += '<rect x="' + (x0 + a) + '" y="' + (y0 + a) + '" width="' + b + '" height="' + b + '" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>';
    s += '<text x="' + (x0 + a / 2) + '" y="' + (y0 + a / 2 + 5) + '" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="900" fill="#1e3a8a">' + a2Txt + '</text>';
    s += '<text x="' + (x0 + a + b / 2) + '" y="' + (y0 + a / 2 + 4) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#065f46">' + abTxt + '</text>';
    s += '<text x="' + (x0 + a / 2) + '" y="' + (y0 + a + b / 2 + 4) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#065f46">' + abTxt + '</text>';
    s += '<text x="' + (x0 + a + b / 2) + '" y="' + (y0 + a + b / 2 + 4) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#92400e">' + b2Txt + '</text>';
    // Cotas
    s += '<text x="' + (x0 + a / 2) + '" y="' + (y0 - 5) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">' + aLbl + '</text>';
    s += '<text x="' + (x0 + a + b / 2) + '" y="' + (y0 - 5) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#b45309">' + bLbl + '</text>';
    s += '<text x="' + (x0 - 14) + '" y="' + (y0 + a / 2 + 4) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1d4ed8">' + aLbl + '</text>';
    s += '<text x="' + (x0 - 14) + '" y="' + (y0 + a + b / 2 + 4) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#b45309">' + bLbl + '</text>';
    // Legenda à direita
    s += '<rect x="208" y="40" width="188" height="102" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="302" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#0f172a">Soma das 4 áreas:</text>';
    s += '<text x="302" y="90" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + a2Txt + ' + 2·(' + abTxt + ') + ' + b2Txt + '</text>';
    s += '<text x="302" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">4 peças = 3 termos finais</text>';
    return svgWrap(420, 172, aria, s);
  }

  // Recorte geométrico de (a − b)² (420 x 172)
  function mkQuadDif(aria, aLbl, bLbl) {
    var x0 = 56, y0 = 32, d = 78, b = 42;
    var s = '<text x="210" y="18" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#0f172a">Recorte Geométrico de (' + aLbl + ' − ' + bLbl + ')²</text>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + d + '" height="' + d + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>';
    s += '<rect x="' + (x0 + d) + '" y="' + y0 + '" width="' + b + '" height="' + d + '" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2"/>';
    s += '<rect x="' + x0 + '" y="' + (y0 + d) + '" width="' + d + '" height="' + b + '" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2"/>';
    s += '<rect x="' + (x0 + d) + '" y="' + (y0 + d) + '" width="' + b + '" height="' + b + '" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>';
    s += '<text x="' + (x0 + d / 2) + '" y="' + (y0 + d / 2 + 4) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#1e3a8a">(' + aLbl + '−' + bLbl + ')²</text>';
    s += '<text x="' + (x0 + d + b / 2) + '" y="' + (y0 + d + b / 2 + 4) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.8" font-weight="900" fill="#92400e">+' + bLbl + '²</text>';
    s += '<text x="' + (x0 + (d + b) / 2) + '" y="' + (y0 - 5) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#334155">lado total: ' + aLbl + '</text>';
    s += '<text x="' + (x0 + d + b / 2) + '" y="' + (y0 + d / 2 + 4) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#991b1b">faixa</text>';
    s += '<text x="' + (x0 + d / 2) + '" y="' + (y0 + d + b / 2 + 4) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="#991b1b">faixa</text>';
    s += '<rect x="208" y="40" width="190" height="102" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
    s += '<text x="303" y="64" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#991b1b">Canto retirado 2 vezes!</text>';
    s += '<text x="303" y="92" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + aLbl + '² − 2' + aLbl + bLbl + ' + ' + bLbl + '²</text>';
    s += '<text x="303" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="700" fill="#475569">Por isso devolvemos +' + bLbl + '²</text>';
    return svgWrap(420, 172, aria, s);
  }

  // Rearranjo da diferença de quadrados (420 x 154)
  function mkDifQuad(aria, aLbl, bLbl, resTxt) {
    var s = '<text x="210" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#0f172a">Identidade Geométrica: ' + aLbl + '² − ' + bLbl + '²</text>';
    // Figura em L à esquerda
    s += '<path d="M 32 38 L 116 38 L 116 86 L 84 86 L 84 122 L 32 122 Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>';
    s += '<rect x="84" y="86" width="32" height="36" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2"/>';
    s += '<text x="100" y="108" text-anchor="middle" font-family="' + MONO + '" font-size="10.5" font-weight="900" fill="#b91c1c">' + bLbl + '²</text>';
    s += '<text x="74" y="33" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#1e3a8a">' + aLbl + '</text>';
    s += '<text x="148" y="85" text-anchor="middle" font-family="' + FONT + '" font-size="22" font-weight="900" fill="#475569">⇒</text>';
    // Retângulo rearranjado à direita
    s += '<rect x="180" y="54" width="136" height="52" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>';
    s += '<line x1="274" y1="54" x2="274" y2="106" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>';
    s += '<text x="248" y="47" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#065f46">' + aLbl + ' + ' + bLbl + '</text>';
    s += '<text x="356" y="84" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#065f46">altura: ' + aLbl + ' − ' + bLbl + '</text>';
    s += '<text x="210" y="136" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#1e293b">' + resTxt + '</text>';
    return svgWrap(420, 154, aria, s);
  }

  // Grade retangular 2x2 para distributiva / Stevin / agrupamento (420 x 162)
  function mkGrade2x2(aria, titulo, c1, c2, r1, r2, cells) {
    var x0 = 96, y0 = 52, w1 = 114, w2 = 114, h1 = 44, h2 = 44;
    var s = '<text x="210" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#0f172a">' + titulo + '</text>';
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
      s += '<text x="' + (q.x + w1 / 2) + '" y="' + (q.y + 27) + '" text-anchor="middle" font-family="' + MONO + '" font-size="13" font-weight="900" fill="' + q.fg + '">' + q.txt + '</text>';
    }
    return svgWrap(420, 162, aria, s);
  }

  // Fluxo horizontal de passos algébricos (420 x 136)
  function mkFluxo(aria, titulo, etapas, nota) {
    var n = etapas.length;
    var pad = 16, gap = 20;
    var bw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="23" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    var bgs = ['#eff6ff', '#f5f3ff', '#ecfdf5'], bds = ['#3b82f6', '#8b5cf6', '#10b981'], fgs = ['#1e3a8a', '#5b21b6', '#065f46'];
    for (var i = 0; i < n; i++) {
      var x = pad + i * (bw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="36" width="' + bw.toFixed(1) + '" height="60" rx="9" fill="' + bgs[i % 3] + '" stroke="' + bds[i % 3] + '" stroke-width="1.7"/>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="56" text-anchor="middle" font-family="' + FONT + '" font-size="9.4" font-weight="800" fill="' + fgs[i % 3] + '">' + etapas[i][0] + '</text>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="80" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#0f172a">' + etapas[i][1] + '</text>';
      if (i < n - 1) {
        s += '<text x="' + (x + bw + gap / 2).toFixed(1) + '" y="72" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#475569">→</text>';
      }
    }
    if (nota) {
      s += '<text x="210" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 136, aria, s);
  }

  // Eixo de raízes ou condição de existência (420 x 136)
  function mkRetaPts(aria, titulo, min, max, pts, nota) {
    var x0 = 40, x1 = 380, y = 72;
    var span = max - min;
    function X(v) { return x0 + ((v - min) / span) * (x1 - x0); }
    var s = '<text x="210" y="23" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#0f172a">' + titulo + '</text>';
    s += '<line x1="22" y1="' + y + '" x2="394" y2="' + y + '" stroke="#0f172a" stroke-width="2.2"/>' +
      '<polygon points="400,' + y + ' 390,' + (y - 5) + ' 390,' + (y + 5) + '" fill="#0f172a"/>';
    for (var v = min; v <= max; v++) {
      var px = X(v).toFixed(1);
      var lbl = v === 0 ? '0' : (v > 0 ? String(v) : '−' + Math.abs(v));
      s += '<line x1="' + px + '" y1="' + (y - 6) + '" x2="' + px + '" y2="' + (y + 6) + '" stroke="#475569" stroke-width="1.4"/>';
      s += '<text x="' + px + '" y="' + (y + 22) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var qx = X(p.v).toFixed(1);
      if (p.aberto) {
        s += '<circle cx="' + qx + '" cy="' + y + '" r="7" fill="#ffffff" stroke="#dc2626" stroke-width="2.6"/>';
      } else {
        s += '<circle cx="' + qx + '" cy="' + y + '" r="7" fill="' + (p.cor || '#2563eb') + '" stroke="#ffffff" stroke-width="2"/>';
      }
      s += '<text x="' + qx + '" y="' + (y - 14) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="900" fill="' + (p.aberto ? '#b91c1c' : (p.cor || '#1d4ed8')) + '">' + p.lbl + '</text>';
    }
    if (nota) {
      s += '<text x="210" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">' + nota + '</text>';
    }
    return svgWrap(420, 136, aria, s);
  }

  // =========================================================================
  // LIVRO 4 • CAPÍTULO 10 — POLÍGONOS (Módulos 63–67)
  // =========================================================================

  // 32) Módulos 63 e 64 — Soma dos ângulos de um polígono
  window.CMAT_ARENA_BANCO['8ef-l04-mod-63-64'] = {
    titulo: 'Soma dos ângulos de um polígono',
    referencia: 'Livro 4 • Grupo 4 • Módulos 63 e 64',
    moduloAnterior: 'Diagonais dos polígonos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 61 e 62',
      titulo: 'O Essencial: Diagonais dos Polígonos',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 61 e 62: Diagonais dos polígonos',
        'Diagonais', 'Polígono convexo de n lados',
        ['1. DEFINIÇÃO', 'Segmento que liga dois', 'vértices não consecutivos'],
        ['2. DE UM VÉRTICE', 'Exclui ele e os 2 vizinhos', 'd₁ = n − 3'],
        ['3. TOTAL DE DIAGONAIS', 'Divide por 2 (ida e volta)', 'd = n(n − 3) / 2'],
        ['4. EXEMPLOS-CHAVE', 'Triângulo (n=3): d = 0', 'Hexágono: 9 • Octógono: 20']
      ),
      pontos: [
        'De cada vértice de um polígono convexo de <strong>n</strong> lados partem exatamente <strong>d₁ = n − 3</strong> diagonais.',
        'Como cada diagonal une dois vértices (contagem dupla), o total é <strong>d = ' + F('n(n − 3)', '2') + '</strong>.',
        'O <strong>triângulo</strong> é o único polígono sem diagonais (d = 0); o quadrilátero tem 2 e o pentágono tem 5.'
      ]
    },

    abertura: [
      {
        id: 'm63-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 30,
        q: 'Em um polígono convexo, uma <strong>diagonal</strong> é um segmento que liga:',
        alts: [
          'Dois vértices consecutivos.',
          'O centro a um ponto médio.',
          'Dois vértices não consecutivos.',
          'Dois lados opostos pelo ponto médio.'
        ],
        correta: 2,
        res: 'Segmentos entre vértices consecutivos são lados; entre vértices não consecutivos são diagonais.'
      },
      {
        id: 'm63-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 30,
        q: 'Na fórmula <strong>d₁ = n − 3</strong>, por que subtraímos exatamente <strong>3</strong> do número de vértices?',
        alts: [
          'Porque não ligamos o vértice a ele mesmo nem aos 2 vértices vizinhos.',
          'Porque todo polígono tem 3 ângulos retos.',
          'Porque cada lado perde 3 centímetros.',
          'Porque existem sempre 3 diagonais fixas.'
        ],
        correta: 0,
        res: 'Um vértice não forma diagonal consigo próprio nem com seus dois vizinhos (esses segmentos são lados).'
      },
      {
        id: 'm63-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 30,
        q: 'Qual polígono convexo <strong>NÃO</strong> possui nenhuma diagonal?',
        alts: ['Quadrilátero', 'Pentágono', 'Hexágono', 'Triângulo'],
        correta: 3,
        res: 'No triângulo (n = 3), temos d₁ = 3 − 3 = 0 diagonais por vértice e total d = 0.'
      },
      {
        id: 'm63-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 30,
        q: 'Observe o hexágono abaixo. Quantas diagonais partem do vértice destacado em vermelho?',
        svg: mkPoligono('Hexágono com diagonais traçadas a partir de um único vértice', 6, 'diag1', 'Hexágono (n = 6)', ['d₁ = n − 3']),
        alts: ['2 diagonais', '3 diagonais', '6 diagonais', '9 diagonais'],
        correta: 1,
        res: 'Para n = 6, de um único vértice partem d₁ = 6 − 3 = 3 diagonais.'
      },
      {
        id: 'm63-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 30,
        q: 'Qual é a <strong>soma dos ângulos internos</strong> de qualquer triângulo?',
        alts: ['180°', '90°', '270°', '360°'],
        correta: 0,
        res: 'Em todo triângulo, a soma dos três ângulos internos é sempre 180° — base para deduzir a soma de qualquer polígono.'
      },
      {
        id: 'm63-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 60,
        q: 'Por que dividimos por <strong>2</strong> na fórmula do total de diagonais <strong>d = ' + F('n(n − 3)', '2') + '</strong>?',
        alts: [
          'Porque metade dos vértices é interna.',
          'Porque só contamos diagonais horizontais.',
          'Porque cada diagonal é contada duas vezes (uma em cada extremidade).',
          'Porque cada triângulo tem dois lados livres.'
        ],
        correta: 2,
        res: 'A diagonal AC é a mesma que CA; dividindo por 2 eliminamos a contagem dupla.'
      },
      {
        id: 'm63-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 60,
        q: 'Quantas diagonais possui, ao todo, um <strong>octógono convexo</strong> (n = 8)?',
        svg: mkPoligono('Octógono convexo com todas as suas diagonais', 8, 'diagAll', 'Octógono (n = 8)', ['d = n(n − 3) / 2']),
        alts: ['16 diagonais', '20 diagonais', '24 diagonais', '40 diagonais'],
        correta: 1,
        res: 'd = 8 · (8 − 3) / 2 = 8 · 5 / 2 = 40 / 2 = 20 diagonais.'
      },
      {
        id: 'm63-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 61–62', tempo: 60,
        q: 'Um polígono convexo tem <strong>7 diagonais partindo de um único vértice</strong>. Quantos lados ele possui?',
        alts: ['4 lados', '7 lados', '14 lados', '10 lados'],
        correta: 3,
        res: 'Se d₁ = n − 3 = 7, então n = 7 + 3 = 10 lados (decágono).'
      }
    ],

    fechamento: [
      {
        id: 'm63-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Traçando todas as diagonais a partir de um vértice de um polígono convexo de <strong>n</strong> lados, em quantos triângulos ele é dividido?',
        alts: ['n − 2 triângulos', 'n − 3 triângulos', 'n triângulos', '2n triângulos'],
        correta: 0,
        res: 'As (n − 3) diagonais de um vértice dividem o polígono em exatamente (n − 2) triângulos.'
      },
      {
        id: 'm63-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Qual é a <strong>soma dos ângulos externos (Sₑ)</strong> de qualquer polígono convexo?',
        alts: ['180°', 'Depende do número de lados n.', '360°', '540°'],
        correta: 2,
        res: 'Em todo polígono convexo, dar uma volta completa pelo contorno soma sempre Sₑ = 360°.'
      },
      {
        id: 'm63-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Observe a triangulação do pentágono abaixo. Qual é a soma dos seus ângulos internos <strong>Sᵢ</strong>?',
        svg: mkPoligono('Pentágono dividido em 3 triângulos a partir de um vértice', 5, 'triangulos', 'Pentágono (n = 5)', ['3 triângulos', 'Sᵢ = 3 · 180°']),
        alts: ['360°', '540°', '720°', '900°'],
        correta: 1,
        res: 'São 5 − 2 = 3 triângulos, cada um somando 180°: Sᵢ = 3 · 180° = 540°.'
      },
      {
        id: 'm63-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Comparando um <strong>triângulo</strong> e um <strong>dodecágono</strong> convexos, qual afirmação é verdadeira sobre Sₑ?',
        alts: [
          'A Sₑ do dodecágono é 4 vezes maior.',
          'A Sₑ do triângulo é 180° e a do dodecágono é 1800°.',
          'Não é possível comparar sem saber se são regulares.',
          'Ambos possuem soma dos ângulos externos igual a 360°.'
        ],
        correta: 3,
        res: 'A soma dos ângulos externos é um invariante geométrico: Sₑ = 360° para qualquer polígono convexo.'
      },
      {
        id: 'm63-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Qual é a soma dos ângulos internos de um <strong>hexágono convexo</strong> (n = 6)?',
        alts: ['720°', '540°', '900°', '1080°'],
        correta: 0,
        res: 'Sᵢ = (6 − 2) · 180° = 4 · 180° = 720°.'
      },
      {
        id: 'm63-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 30,
        q: 'Na fórmula <strong>Sᵢ = (n − 2) · 180°</strong>, o que acontece com Sᵢ cada vez que aumentamos <strong>1 lado</strong> no polígono?',
        alts: ['Aumenta 90°.', 'Aumenta 360°.', 'Aumenta 180°.', 'Permanece constante.'],
        correta: 2,
        res: 'Cada lado a mais acrescenta 1 novo triângulo na decomposição, somando +180° em Sᵢ.'
      },
      {
        id: 'm63-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Um polígono convexo possui soma dos ângulos internos igual a <strong>1080°</strong>. Qual é esse polígono?',
        alts: ['Heptágono (n = 7)', 'Octógono (n = 8)', 'Eneágono (n = 9)', 'Decágono (n = 10)'],
        correta: 1,
        res: '(n − 2) · 180° = 1080° ⇒ n − 2 = 6 ⇒ n = 8 lados (octógono).'
      },
      {
        id: 'm63-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'A soma de todos os ângulos internos de um polígono convexo pode ser igual a <strong>600°</strong>?',
        alts: [
          'Sim, para um polígono de 5 lados.',
          'Sim, desde que não seja regular.',
          'Não, pois 600° não é múltiplo de 180°.',
          'Não, pois Sᵢ é sempre menor que 360°.'
        ],
        correta: 2,
        res: 'Como Sᵢ = (n − 2) · 180° e n é inteiro, Sᵢ deve ser múltiplo de 180°; 600° ÷ 180° não é exato.'
      },
      {
        id: 'm63-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Quatro ângulos internos de um <strong>pentágono</strong> medem 100°, 110°, 95° e 125°. Qual é a medida do 5º ângulo?',
        alts: ['100°', '120°', '130°', '110°'],
        correta: 3,
        res: 'No pentágono, Sᵢ = 540°. Somando os quatro: 100 + 110 + 95 + 125 = 430°. Falta 540° − 430° = 110°.'
      },
      {
        id: 'm63-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 60,
        q: 'Em um mesmo vértice de um polígono convexo, o ângulo interno <strong>aᵢ</strong> e o ângulo externo <strong>aₑ</strong> são sempre:',
        svg: mkPoligono('Hexágono destacando um ângulo interno e seu ângulo externo adjacente', 6, 'ext', 'Par no vértice', ['aᵢ + aₑ = 180°', 'Sₑ = 360°']),
        alts: ['Suplementares (somam 180°).', 'Complementares (somam 90°).', 'Congruentes (sempre iguais).', 'Replementares (somam 360°).'],
        correta: 0,
        res: 'O ângulo externo é formado prolongando um lado; logo, aᵢ e aₑ formam um ângulo raso: aᵢ + aₑ = 180°.'
      },
      {
        id: 'm63-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 90,
        q: 'Qual polígono convexo tem a soma dos ângulos internos igual ao <strong>quádruplo</strong> da soma dos ângulos externos?',
        alts: ['Octógono (n = 8)', 'Eneágono (n = 9)', 'Dodecágono (n = 12)', 'Decágono (n = 10)'],
        correta: 3,
        res: 'Sᵢ = 4 · 360° = 1440°. Logo (n − 2) · 180° = 1440° ⇒ n − 2 = 8 ⇒ n = 10 (decágono).'
      },
      {
        id: 'm63-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 63–64', tempo: 90,
        q: 'Em um polígono convexo de <strong>n</strong> lados, se somarmos <strong>todos os ângulos internos e todos os ângulos externos</strong> (Sᵢ + Sₑ), obtemos:',
        alts: ['(n − 2) · 360°', 'n · 180°', 'n · 360°', '540°'],
        correta: 1,
        res: 'Há n vértices e em cada vértice aᵢ + aₑ = 180°, então Sᵢ + Sₑ = n · 180° (confira: (n − 2)·180° + 360° = n·180°).'
      }
    ]
  };

  // 33) Módulos 65 a 67 — Ângulos internos e externos dos polígonos regulares
  window.CMAT_ARENA_BANCO['8ef-l04-mod-65-67'] = {
    titulo: 'Ângulos internos e externos dos polígonos regulares',
    referencia: 'Livro 4 • Grupo 4 • Módulos 65 a 67',
    moduloAnterior: 'Soma dos ângulos de um polígono',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 63 e 64',
      titulo: 'O Essencial: Soma dos Ângulos de um Polígono',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 63 e 64: Soma dos ângulos de um polígono',
        'Soma dos Ângulos', 'Polígono convexo de n lados',
        ['1. TRIANGULAÇÃO', 'Diagonais de 1 vértice criam', '(n − 2) triângulos'],
        ['2. SOMA INTERNA (Sᵢ)', 'Cada triângulo soma 180°', 'Sᵢ = (n − 2) · 180°'],
        ['3. SOMA EXTERNA (Sₑ)', 'Invariante em todo convexo', 'Sₑ = 360° sempre!'],
        ['4. NO MESMO VÉRTICE', 'Interno + externo = raso', 'aᵢ + aₑ = 180°']
      ),
      pontos: [
        'A soma dos ângulos internos cresce com o número de lados: <strong>Sᵢ = (n − 2) · 180°</strong>.',
        'A soma dos ângulos externos é <strong>sempre 360°</strong>, independentemente do número de lados.',
        'Em cada vértice, <strong>aᵢ + aₑ = 180°</strong>; isso permite achar n sabendo Sᵢ ou um par de ângulos.'
      ]
    },

    abertura: [
      {
        id: 'm65-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Qual é a soma dos ângulos internos de um <strong>quadrilátero convexo</strong>?',
        alts: ['180°', '360°', '540°', '720°'],
        correta: 1,
        res: 'Para n = 4: Sᵢ = (4 − 2) · 180° = 2 · 180° = 360°.'
      },
      {
        id: 'm65-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'A soma dos ângulos externos de um <strong>eneágono convexo</strong> (n = 9) vale:',
        alts: ['360°', '1260°', '180°', '40°'],
        correta: 0,
        res: 'Para qualquer polígono convexo, a soma dos ângulos externos é sempre 360°.'
      },
      {
        id: 'm65-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Se um ângulo externo de um polígono mede <strong>36°</strong>, quanto mede o ângulo interno adjacente?',
        alts: ['54°', '126°', '144°', '324°'],
        correta: 2,
        res: 'Como aᵢ + aₑ = 180°, temos aᵢ = 180° − 36° = 144°.'
      },
      {
        id: 'm65-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'O que caracteriza um <strong>polígono regular</strong>?',
        alts: [
          'Apenas ter todos os lados iguais.',
          'Apenas ter todos os ângulos iguais.',
          'Ter número par de lados.',
          'Ter todos os lados congruentes e todos os ângulos internos congruentes.'
        ],
        correta: 3,
        res: 'Polígono regular é equilátero (lados iguais) e equiângulo (ângulos iguais) ao mesmo tempo.'
      },
      {
        id: 'm65-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 30,
        q: 'Um polígono convexo é dividido em <strong>4 triângulos</strong> por diagonais de um mesmo vértice. Qual é sua soma interna Sᵢ?',
        alts: ['540°', '360°', '900°', '720°'],
        correta: 3,
        res: 'Cada triângulo soma 180°: 4 · 180° = 720° (trata-se de um hexágono).'
      },
      {
        id: 'm65-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 60,
        q: 'Se <strong>Sᵢ = 900°</strong>, quantos lados tem esse polígono convexo?',
        alts: ['5 lados', '6 lados', '7 lados', '8 lados'],
        correta: 2,
        res: '(n − 2) · 180° = 900° ⇒ n − 2 = 5 ⇒ n = 7 lados (heptágono).'
      },
      {
        id: 'm65-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 60,
        q: 'Qual é a medida de <strong>cada</strong> ângulo externo de um polígono regular de <strong>n</strong> lados?',
        alts: [
          '180° ÷ n',
          '360° ÷ n',
          '(n − 2) · 180°',
          '360° · n'
        ],
        correta: 1,
        res: 'Os n ângulos externos são congruentes e somam 360°, logo cada um mede aₑ = 360°/n.'
      },
      {
        id: 'm65-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 63–64', tempo: 60,
        q: 'Ao aumentar o número de lados de um polígono regular, o que ocorre com a medida de <strong>aₑ</strong> e de <strong>aᵢ</strong>?',
        alts: [
          'aₑ diminui e aᵢ aumenta.',
          'aₑ aumenta e aᵢ diminui.',
          'Ambos aumentam.',
          'Ambos permanecem iguais.'
        ],
        correta: 0,
        res: 'Como aₑ = 360°/n, quanto maior n, menor aₑ; e como aᵢ = 180° − aₑ, maior fica aᵢ.'
      }
    ],

    fechamento: [
      {
        id: 'm65-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 30,
        q: 'Qual é o <strong>atalho mais rápido</strong> para calcular o ângulo interno <strong>aᵢ</strong> de um polígono regular de n lados?',
        alts: [
          'Calcular Sᵢ = 360° · n e dividir por 2.',
          'Dividir 180° por n.',
          'Calcular aₑ = 360° ÷ n e depois fazer aᵢ = 180° − aₑ.',
          'Subtrair 3 de n e multiplicar por 360°.'
        ],
        correta: 2,
        res: 'Como Sₑ = 360° é constante, achar aₑ = 360°/n e subtrair de 180° é direto e evita contas grandes.'
      },
      {
        id: 'm65-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 30,
        q: 'Qual é a medida do ângulo externo <strong>aₑ</strong> de um <strong>decágono regular</strong> (n = 10)?',
        alts: ['36°', '30°', '40°', '144°'],
        correta: 0,
        res: 'aₑ = 360° ÷ 10 = 36° (e o interno é 180° − 36° = 144°).'
      },
      {
        id: 'm65-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 30,
        q: 'Quanto mede cada <strong>ângulo interno (aᵢ)</strong> de um <strong>hexágono regular</strong> (n = 6)?',
        alts: ['60°', '108°', '135°', '120°'],
        correta: 3,
        res: 'aₑ = 360° ÷ 6 = 60° ⇒ aᵢ = 180° − 60° = 120°.'
      },
      {
        id: 'm65-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 30,
        q: 'Quais são os <strong>únicos três</strong> polígonos regulares que conseguem ladrilhar o plano sozinhos (sem sobras nem sobreposições)?',
        alts: [
          'Triângulo, quadrado e pentágono.',
          'Triângulo equilátero, quadrado e hexágono regular.',
          'Quadrado, pentágono e hexágono.',
          'Triângulo, hexágono e octógono.'
        ],
        correta: 1,
        res: 'Apenas 60° (6×), 90° (4×) e 120° (3×) dividem 360° exatamente.'
      },
      {
        id: 'm65-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 30,
        q: 'Observe o encontro de três pentágonos regulares em um vértice. Por que eles <strong>não ladrilham</strong> o plano sozinhos?',
        svg: mkLadrilho('Três pentágonos regulares de 108° em torno de um vértice somando 324°', 'LADRILHAMENTO: PENTÁGONO REGULAR', [108, 108, 108], '360° ÷ 108° não é inteiro'),
        alts: [
          'Porque 3 × 108° = 324°, sobrando uma fresta de 36°.',
          'Porque o pentágono tem número ímpar de lados.',
          'Porque seus ângulos externos são maiores que 180°.',
          'Porque 108° é maior que 120°.'
        ],
        correta: 0,
        res: 'Para ladrilhar sem folga, k · aᵢ deve dar 360°; com 108°, 3 peças dão 324° e 4 passam para 432°.'
      },
      {
        id: 'm65-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 30,
        q: 'Um polígono regular tem ângulo externo medindo <strong>45°</strong>. Quantos lados ele tem?',
        alts: ['6 lados', '9 lados', '8 lados', '10 lados'],
        correta: 2,
        res: 'n = 360° ÷ 45° = 8 lados (octógono regular).'
      },
      {
        id: 'm65-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 60,
        q: 'Qual é o ângulo interno <strong>aᵢ</strong> de um <strong>octógono regular</strong> (n = 8)?',
        alts: ['120°', '135°', '140°', '144°'],
        correta: 1,
        res: 'aₑ = 360° ÷ 8 = 45° ⇒ aᵢ = 180° − 45° = 135°.'
      },
      {
        id: 'm65-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 60,
        q: 'Em um ladrilhamento com <strong>hexágonos regulares</strong>, quantos hexágonos se encontram em cada vértice?',
        svg: mkLadrilho('Três hexágonos regulares de 120° fechando 360° em um vértice', 'LADRILHAMENTO: HEXÁGONO REGULAR', [120, 120, 120], 'Encaixe perfeito no plano'),
        alts: ['3 hexágonos', '4 hexágonos', '5 hexágonos', '6 hexágonos'],
        correta: 0,
        res: 'Cada ângulo interno mede 120° e 360° ÷ 120° = 3 hexágonos por vértice.'
      },
      {
        id: 'm65-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 60,
        q: 'Em qual polígono regular o ângulo interno é <strong>igual ao ângulo externo</strong> (aᵢ = aₑ)?',
        alts: ['Triângulo equilátero', 'Hexágono regular', 'Pentágono regular', 'Quadrado'],
        correta: 3,
        res: 'Como aᵢ + aₑ = 180°, se forem iguais ambos medem 90°; logo n = 360° ÷ 90° = 4 (quadrado).'
      },
      {
        id: 'm65-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 60,
        q: 'Cada ângulo interno de um polígono regular mede <strong>150°</strong>. Qual é o número de lados desse polígono?',
        alts: ['10 lados', '15 lados', '18 lados', '12 lados'],
        correta: 3,
        res: 'aₑ = 180° − 150° = 30° ⇒ n = 360° ÷ 30° = 12 lados (dodecágono regular).'
      },
      {
        id: 'm65-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 90,
        q: 'Um piso mistura <strong>octógonos regulares (aᵢ = 135°)</strong> com pequenos polígonos regulares para fechar 360° em cada vértice com 2 octógonos e 1 peça menor. Qual polígono é a peça menor?',
        alts: ['Triângulo equilátero', 'Quadrado', 'Pentágono regular', 'Hexágono regular'],
        correta: 1,
        res: '2 · 135° = 270°. Faltam 360° − 270° = 90° para fechar a volta: é um quadrado!'
      },
      {
        id: 'm65-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 65–67', tempo: 90,
        q: 'Em um polígono regular, o ângulo interno é o <strong>triplo</strong> do ângulo externo (aᵢ = 3aₑ). Quantos lados ele possui?',
        alts: ['6 lados', '9 lados', '8 lados', '12 lados'],
        correta: 2,
        res: '3aₑ + aₑ = 180° ⇒ 4aₑ = 180° ⇒ aₑ = 45° ⇒ n = 360° ÷ 45° = 8 lados (octógono regular).'
      }
    ]
  };

  // =========================================================================
  // LIVRO 4 • CAPÍTULO 11 — PRODUTOS NOTÁVEIS (Módulos 68–72)
  // =========================================================================

  // 34) Módulo 68 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['8ef-l04-mod-68'] = {
    titulo: 'Cálculo algébrico',
    referencia: 'Livro 4 • Grupo 4 • Módulo 68',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm68-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 30,
        q: 'Na multiplicação de dois binômios <strong>(a + b)(c + d)</strong>, a propriedade distributiva garante que obtemos:',
        alts: ['ac + ad + bc + bd', 'ac + bd', 'a + b + c + d', 'ab + cd'],
        correta: 0,
        res: 'Cada termo do 1º binômio multiplica cada termo do 2º binômio, gerando 4 produtos parciais.'
      },
      {
        id: 'm68-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 30,
        q: 'Quando dois monômios podem ser somados ou subtraídos como <strong>termos semelhantes</strong>?',
        alts: [
          'Quando têm o mesmo coeficiente numérico.',
          'Quando ambos são positivos.',
          'Quando possuem exatamente a mesma parte literal (letras e expoentes).',
          'Quando aparecem dentro do mesmo parêntese.'
        ],
        correta: 2,
        res: 'Apenas monômios com a mesma parte literal (como 3x² e −5x²) podem ser reduzidos em um único termo.'
      },
      {
        id: 'm68-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 30,
        q: 'Qual é o resultado da redução de <strong>3x(x + 2) − 2x²</strong>?',
        alts: ['x² + 2', 'x² + 6x', '5x² + 6x', 'x² + 6'],
        correta: 1,
        res: 'Distribuindo: 3x² + 6x − 2x² = (3x² − 2x²) + 6x = x² + 6x.'
      },
      {
        id: 'm68-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 30,
        q: 'Ao somar <strong>4x² + 3x²</strong>, o grau da parte literal x²:',
        alts: [
          'Dobra para x⁴.',
          'Aumenta para x³.',
          'Desaparece.',
          'Não muda — o resultado é 7x².'
        ],
        correta: 3,
        res: 'Na adição e subtração de termos semelhantes, somamos os coeficientes e mantemos a parte literal.'
      },
      {
        id: 'm68-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 30,
        q: 'Observe a grade retangular de <strong>(x + 2)(x + 3)</strong>. Qual é a forma reduzida do produto?',
        svg: mkGrade2x2('Grade retangular de (x + 2)(x + 3) com áreas x², 3x, 2x e 6', 'DISTRIBUTIVA: (x + 2)(x + 3)', 'x', '+3', 'x', '+2', ['x²', '3x', '2x', '6']),
        alts: ['x² + 5x + 6', 'x² + 6x + 5', 'x² + 6', '2x + 5'],
        correta: 0,
        res: 'Somando as 4 áreas: x² + 3x + 2x + 6 = x² + 5x + 6.'
      },
      {
        id: 'm68-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 30,
        q: 'Em <strong>−2(x − 5)</strong>, qual é o sinal correto após aplicar a propriedade distributiva?',
        alts: ['−2x − 10', '2x − 10', '−2x + 10', '2x + 10'],
        correta: 2,
        res: 'Multiplicando os sinais: (−2)·x = −2x e (−2)·(−5) = +10.'
      },
      {
        id: 'm68-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 60,
        q: 'Desenvolva e reduza: <strong>(x − 1)(x + 4)</strong>.',
        alts: ['x² − 3x − 4', 'x² + 3x − 4', 'x² + 5x − 4', 'x² + 3x + 4'],
        correta: 1,
        res: 'x² + 4x − x − 4 = x² + 3x − 4.'
      },
      {
        id: 'm68-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 60,
        q: 'Um aluno simplificou <strong>5x² + 2x</strong> e escreveu <strong>7x³</strong>. Qual foi o erro?',
        alts: [
          'Deveria ter escrito 7x².',
          'Deveria ter escrito 10x³.',
          'Esqueceu de inverter o sinal de 2x.',
          'Somou termos que não são semelhantes (x² e x têm expoentes diferentes).'
        ],
        correta: 3,
        res: '5x² e 2x não são semelhantes, portanto a expressão 5x² + 2x já está na forma reduzida.'
      },
      {
        id: 'm68-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 60,
        q: 'Simplifique a expressão <strong>2x(x + 3) + (x − 1)(x + 4)</strong>.',
        alts: ['3x² + 9x − 4', '3x² + 3x − 4', '2x² + 9x − 4', '3x² + 9x + 4'],
        correta: 0,
        res: '(2x² + 6x) + (x² + 3x − 4) = 3x² + 9x − 4.'
      },
      {
        id: 'm68-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 60,
        q: 'Qual é o valor de <strong>(2x) · (3x²)</strong> na multiplicação de monômios?',
        alts: ['5x³', '6x²', '6x³', '5x²'],
        correta: 2,
        res: 'Multiplicamos os coeficientes (2 · 3 = 6) e somamos os expoentes da mesma base (x¹ · x² = x³).'
      },
      {
        id: 'm68-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 90,
        q: 'Desenvolva e reduza: <strong>(2x − 3)(x + 5) − 2x²</strong>.',
        alts: ['7x + 15', '13x − 15', '−7x − 15', '7x − 15'],
        correta: 3,
        res: '(2x² + 10x − 3x − 15) − 2x² = 2x² + 7x − 15 − 2x² = 7x − 15.'
      },
      {
        id: 'm68-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 68', tempo: 90,
        q: 'Qual é a expressão do <strong>perímetro</strong> de um retângulo cujos lados medem <strong>(3x + 2)</strong> e <strong>(x − 1)</strong>?',
        alts: ['4x + 1', '8x + 2', '3x² − x − 2', '6x + 2'],
        correta: 1,
        res: 'Perímetro = 2(3x + 2) + 2(x − 1) = 6x + 4 + 2x − 2 = 8x + 2.'
      }
    ]
  };

  // 35) Módulo 69 — Quadrado da soma de dois termos
  window.CMAT_ARENA_BANCO['8ef-l04-mod-69'] = {
    titulo: 'Quadrado da soma de dois termos',
    referencia: 'Livro 4 • Grupo 4 • Módulo 69',
    moduloAnterior: 'Cálculo algébrico',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 68',
      titulo: 'O Essencial: Cálculo Algébrico',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 68: Cálculo algébrico',
        'Cálculo Algébrico', 'Base dos produtos notáveis',
        ['1. DISTRIBUTIVA', 'Multiplica cada termo por', '(a + b)(c + d) = ac+ad+bc+bd'],
        ['2. TERMOS SEMELHANTES', 'Mesma parte literal', 'Expoente não muda na soma'],
        ['3. REGRA DE SINAIS', 'Atenção ao sinal de menos', '−2(x − 5) = −2x + 10'],
        ['4. PRODUTO DE MONÔMIOS', 'Multiplica coeficientes e', 'soma expoentes: 2x·3x² = 6x³']
      ),
      pontos: [
        'Na distributiva de binômios, <strong>(a + b)(c + d) = ac + ad + bc + bd</strong>.',
        'Só somamos ou subtraímos monômios com a <strong>mesma parte literal</strong> (ex.: 3x² e −2x²).',
        'Ao multiplicar potências de mesma base, <strong>somamos os expoentes</strong> (x · x² = x³).'
      ]
    },

    abertura: [
      {
        id: 'm69-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 30,
        q: 'Quantos produtos parciais surgem ao aplicar a distributiva em <strong>(a + b)(a + b)</strong> antes de reduzir?',
        alts: ['2 produtos', '3 produtos', '4 produtos', '1 produto'],
        correta: 2,
        res: 'São 4 produtos: a·a, a·b, b·a e b·b (depois a·b e b·a se somam em 2ab).'
      },
      {
        id: 'm69-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 30,
        q: 'Reduza a expressão <strong>ab + ab</strong>:',
        alts: ['2ab', 'a²b²', '2a²b²', 'a + b'],
        correta: 0,
        res: 'ab e ab são termos semelhantes: 1ab + 1ab = 2ab.'
      },
      {
        id: 'm69-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 30,
        q: 'Qual é o valor de <strong>(2x)²</strong>?',
        alts: ['2x²', '4x', '4x⁴', '4x²'],
        correta: 3,
        res: 'Elevamos tanto o número quanto a letra ao quadrado: 2² · x² = 4x².'
      },
      {
        id: 'm69-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 30,
        q: 'Qual é o significado da potência <strong>(a + b)²</strong>?',
        alts: [
          '2 · (a + b)',
          '(a + b) · (a + b)',
          'a² + b²',
          'a + b²'
        ],
        correta: 1,
        res: 'Elevar ao quadrado significa multiplicar a base inteira por ela mesma: (a + b)(a + b).'
      },
      {
        id: 'm69-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 30,
        q: 'Na soma <strong>x² + 5x + 3x + 15</strong>, os dois termos semelhantes são:',
        alts: ['5x e 3x', 'x² e 5x', '3x e 15', 'x² e 15'],
        correta: 0,
        res: 'Apenas 5x e 3x possuem a mesma parte literal (x), somando 8x.'
      },
      {
        id: 'm69-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 60,
        q: 'Quanto vale <strong>2 · (3x) · 4</strong>?',
        alts: ['14x', '12x', '24x', '24x²'],
        correta: 2,
        res: 'Multiplicando os coeficientes: 2 · 3 · 4 = 24; mantendo a letra x: 24x.'
      },
      {
        id: 'm69-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 60,
        q: 'A área de um quadrado de lado <strong>(a + b)</strong> é dada por:',
        alts: ['2a + 2b', '(a + b)²', '4a + 4b', 'a + b²'],
        correta: 1,
        res: 'Área do quadrado = lado × lado = (a + b) · (a + b) = (a + b)².'
      },
      {
        id: 'm69-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 68', tempo: 60,
        q: 'Para testar se <strong>(2 + 3)²</strong> é igual a <strong>2² + 3²</strong>, comparamos os valores e obtemos:',
        alts: ['25 = 13 (verdadeiro)', '10 = 13 (falso)', '25 = 25 (verdadeiro)', '25 ≠ 13 (faltam 12 = 2·2·3)'],
        correta: 3,
        res: '(2 + 3)² = 5² = 25, enquanto 2² + 3² = 4 + 9 = 13. A diferença 12 é justamente o termo 2·2·3!'
      }
    ],

    fechamento: [
      {
        id: 'm69-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 30,
        q: 'Qual identidade representa corretamente o <strong>quadrado da soma de dois termos</strong>?',
        alts: [
          '(a + b)² = a² + b²',
          '(a + b)² = a² + 2ab + b²',
          '(a + b)² = a² + ab + b²',
          '(a + b)² = 2a + 2b'
        ],
        correta: 1,
        res: 'Quadrado do 1º + duas vezes o 1º pelo 2º + quadrado do 2º: a² + 2ab + b².'
      },
      {
        id: 'm69-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 30,
        q: 'No mosaico geométrico de <strong>(a + b)²</strong>, quantas peças formam o quadrado grande e quais são suas áreas?',
        svg: mkQuadSoma('Mosaico geométrico do quadrado de lado a + b dividido em a², ab, ab e b²', 'a', 'b', 'a²', 'ab', 'b²'),
        alts: [
          '4 peças: um quadrado a², dois retângulos ab e um quadrado b².',
          '2 peças: dois quadrados a² e b².',
          '3 peças: a², ab e b².',
          '4 peças iguais de área ab.'
        ],
        correta: 0,
        res: 'O mosaico tem 4 peças (a², ab, ab e b²); juntando os dois retângulos ab, obtemos +2ab.'
      },
      {
        id: 'm69-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 30,
        q: 'Desenvolvendo <strong>(x + 4)²</strong>, obtemos:',
        alts: ['x² + 16', 'x² + 4x + 16', 'x² + 8x + 8', 'x² + 8x + 16'],
        correta: 3,
        res: 'x² + 2·x·4 + 4² = x² + 8x + 16.'
      },
      {
        id: 'm69-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 30,
        q: 'Qual é o erro clássico ao escrever <strong>(x + 5)² = x² + 25</strong>?',
        alts: [
          'O último termo deveria ser 10.',
          'O sinal deveria ser negativo.',
          'Esqueceu o termo central +2ab = +10x.',
          'O primeiro termo deveria ser 2x².'
        ],
        correta: 2,
        res: 'Nunca podemos esquecer o dobro do produto: (x + 5)² = x² + 10x + 25.'
      },
      {
        id: 'm69-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 30,
        q: 'Usando o quadrado da soma para cálculo mental, <strong>21² = (20 + 1)²</strong> vale:',
        alts: ['441', '401', '421', '420'],
        correta: 0,
        res: '20² + 2·20·1 + 1² = 400 + 40 + 1 = 441.'
      },
      {
        id: 'm69-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 30,
        q: 'Em <strong>(a + b)²</strong>, se <strong>a</strong> e <strong>b</strong> são positivos, os três termos do resultado são:',
        alts: ['Todos negativos.', 'Todos positivos.', 'Alternados (+, −, +).', 'Dois positivos e um nulo.'],
        correta: 1,
        res: 'a² > 0, +2ab > 0 e b² > 0: todos os três termos são positivos.'
      },
      {
        id: 'm69-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 60,
        q: 'Desenvolva a expressão <strong>(2x + 5)²</strong>:',
        alts: ['2x² + 20x + 25', '4x² + 10x + 25', '4x² + 20x + 25', '4x² + 25'],
        correta: 2,
        res: '(2x)² + 2·(2x)·5 + 5² = 4x² + 20x + 25.'
      },
      {
        id: 'm69-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 60,
        q: 'Qual é o desenvolvimento correto de <strong>(3m + 2n)²</strong>?',
        alts: ['9m² + 6mn + 4n²', '6m² + 12mn + 4n²', '9m² + 4n²', '9m² + 12mn + 4n²'],
        correta: 3,
        res: '(3m)² + 2·(3m)·(2n) + (2n)² = 9m² + 12mn + 4n².'
      },
      {
        id: 'm69-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 60,
        q: 'Qual termo completa a igualdade <strong>(x + 7)² = x² + ____ + 49</strong>?',
        alts: ['14x', '7x', '28x', '14'],
        correta: 0,
        res: 'O termo central é 2 · x · 7 = 14x.'
      },
      {
        id: 'm69-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 60,
        q: 'A diferença entre <strong>(a + b)²</strong> e <strong>a² + b²</strong> é exatamente igual a:',
        alts: ['ab', '2ab', '4ab', '0'],
        correta: 1,
        res: '(a² + 2ab + b²) − (a² + b²) = 2ab.'
      },
      {
        id: 'm69-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 90,
        q: 'Sabendo que <strong>x + y = 10</strong> e <strong>x · y = 21</strong>, qual é o valor de <strong>x² + y²</strong>?',
        alts: ['100', '79', '58', '42'],
        correta: 2,
        res: '(x + y)² = x² + 2xy + y² ⇒ 10² = x² + y² + 2·21 ⇒ x² + y² = 100 − 42 = 58.'
      },
      {
        id: 'm69-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 69', tempo: 90,
        q: 'Desenvolvendo <strong>(x² + 3)²</strong>, qual é o expoente do termo de maior grau e qual é o termo central?',
        alts: ['x⁴ e +6x', 'x² e +6x', 'x⁴ e +3x²', 'x⁴ e +6x²'],
        correta: 3,
        res: '(x²)² + 2·x²·3 + 3² = x⁴ + 6x² + 9.'
      }
    ]
  };

  // 36) Módulo 70 — Quadrado da diferença de dois termos
  window.CMAT_ARENA_BANCO['8ef-l04-mod-70'] = {
    titulo: 'Quadrado da diferença de dois termos',
    referencia: 'Livro 4 • Grupo 4 • Módulo 70',
    moduloAnterior: 'Quadrado da soma de dois termos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 69',
      titulo: 'O Essencial: Quadrado da Soma',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 69: Quadrado da soma de dois termos',
        '(a + b)²', 'Quadrado da soma',
        ['1. FÓRMULA', 'Quadrado do 1º + 2·1º·2º', 'a² + 2ab + b²'],
        ['2. MOSAICO (4 PEÇAS)', '1 quadrado a² + 1 quad. b²', '+ 2 retângulos ab'],
        ['3. ERRO CLÁSSICO', '(a + b)² ≠ a² + b²', 'Nunca omita o +2ab!'],
        ['4. CÁLCULO MENTAL', '21² = (20 + 1)²', '400 + 40 + 1 = 441']
      ),
      pontos: [
        '<strong>(a + b)² = a² + 2ab + b²</strong>: três termos sempre positivos quando a, b &gt; 0.',
        'Geometricamente, o quadrado de lado (a + b) reúne <strong>a² + ab + ab + b²</strong>.',
        'Cuidado clássico: nunca escreva apenas a² + b² — sempre confira o termo central <strong>+2ab</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm70-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 30,
        q: 'No desenvolvimento de <strong>(a + b)²</strong>, o termo central vale:',
        alts: ['+ab', '+2ab', '−2ab', '+b²'],
        correta: 1,
        res: '(a + b)² = a² + 2ab + b².'
      },
      {
        id: 'm70-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 30,
        q: 'Desenvolvendo <strong>(x + 3)²</strong>, obtemos:',
        alts: ['x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', 'x² + 6x + 6'],
        correta: 0,
        res: 'x² + 2·x·3 + 3² = x² + 6x + 9.'
      },
      {
        id: 'm70-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 30,
        q: 'Qual é o sinal do produto <strong>(−b) · (−b)</strong>?',
        alts: ['−b²', '−2b', '+b²', '0'],
        correta: 2,
        res: 'Na multiplicação de dois números negativos, o resultado é sempre positivo: (−b)·(−b) = +b².'
      },
      {
        id: 'm70-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 30,
        q: 'Qual é o sinal do produto <strong>(+a) · (−b)</strong>?',
        alts: ['+ab', '−a²', '+a²b', '−ab'],
        correta: 3,
        res: 'Sinais diferentes na multiplicação geram produto negativo: (+a)·(−b) = −ab.'
      },
      {
        id: 'm70-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 30,
        q: 'Qual valor mental corresponde a <strong>(10 + 2)²</strong>?',
        alts: ['104', '144', '124', '122'],
        correta: 1,
        res: '10² + 2·10·2 + 2² = 100 + 40 + 4 = 144.'
      },
      {
        id: 'm70-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 60,
        q: 'Se substituirmos <strong>+b</strong> por <strong>−b</strong> em (a + b)², quais termos trocam de sinal?',
        alts: [
          'Apenas o termo central (passa a ser −2ab).',
          'Todos os três termos.',
          'Apenas o último termo (passa a ser −b²).',
          'Nenhum termo troca de sinal.'
        ],
        correta: 0,
        res: 'Como (−b)² = +b², somente o termo linear em b troca de sinal: +2ab → −2ab.'
      },
      {
        id: 'm70-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 60,
        q: 'Quanto vale <strong>(3x)²</strong>?',
        alts: ['3x²', '6x²', '9x²', '9x'],
        correta: 2,
        res: '3² · x² = 9x².'
      },
      {
        id: 'm70-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 69', tempo: 60,
        q: 'Em uma expressão <strong>(a + b)²</strong>, quantas peças formam o mosaico de área?',
        alts: ['2 peças', '3 peças', '5 peças', '4 peças'],
        correta: 3,
        res: 'São 4 peças: a², ab, ab e b².'
      }
    ],

    fechamento: [
      {
        id: 'm70-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 30,
        q: 'Qual é a identidade correta do <strong>quadrado da diferença de dois termos</strong>?',
        alts: [
          '(a − b)² = a² − b²',
          '(a − b)² = a² − 2ab − b²',
          '(a − b)² = a² − 2ab + b²',
          '(a − b)² = a² + 2ab − b²'
        ],
        correta: 2,
        res: 'Quadrado do 1º, menos 2 vezes o 1º pelo 2º, MAIS quadrado do 2º: a² − 2ab + b².'
      },
      {
        id: 'm70-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 30,
        q: 'Em <strong>(a − b)² = a² − 2ab + b²</strong>, por que o último termo é <strong>+b²</strong> (positivo)?',
        alts: [
          'Porque (−b) · (−b) = +b².',
          'Porque é uma regra apenas estética.',
          'Porque b é sempre maior que a.',
          'Porque a² anula o sinal negativo.'
        ],
        correta: 0,
        res: 'Algebricamente, (−b)·(−b) = +b²; geometricamente, compensa o canto b² subtraído duas vezes.'
      },
      {
        id: 'm70-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 30,
        q: 'Desenvolva a expressão <strong>(x − 5)²</strong>:',
        alts: ['x² − 25', 'x² − 5x + 25', 'x² − 10x − 25', 'x² − 10x + 25'],
        correta: 3,
        res: 'x² − 2·x·5 + 5² = x² − 10x + 25.'
      },
      {
        id: 'm70-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 30,
        q: 'Observe o recorte geométrico de <strong>(a − b)²</strong>. Ao tirar duas faixas de área ab do quadrado a², por que somamos <strong>+b²</strong>?',
        svg: mkQuadDif('Recorte geométrico mostrando o canto b² retirado duas vezes em (a − b)²', 'a', 'b'),
        alts: [
          'Porque o canto b² nunca fez parte de a².',
          'Porque o canto b² foi retirado duas vezes e precisa ser devolvido uma vez.',
          'Porque o quadrado central vale b².',
          'Porque as duas faixas têm área 2b².'
        ],
        correta: 1,
        res: 'O canto superior/inferior b² é comum às duas faixas ab; subtraí-lo 2 vezes exige devolver +b².'
      },
      {
        id: 'm70-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 30,
        q: 'Calculando mentalmente, quanto vale <strong>29² = (30 − 1)²</strong>?',
        alts: ['841', '899', '961', '839'],
        correta: 0,
        res: '30² − 2·30·1 + 1² = 900 − 60 + 1 = 841.'
      },
      {
        id: 'm70-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 30,
        q: 'Comparando <strong>(a + b)²</strong> e <strong>(a − b)²</strong>, o que muda entre os dois desenvolvimentos?',
        alts: [
          'O sinal do primeiro termo a².',
          'O sinal do último termo b².',
          'O sinal do termo central (+2ab vs. −2ab).',
          'Os coeficientes numéricos 1, 2 e 1.'
        ],
        correta: 2,
        res: 'Apenas o sinal do termo central muda: +2ab no quadrado da soma e −2ab no quadrado da diferença.'
      },
      {
        id: 'm70-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 60,
        q: 'Desenvolva a expressão <strong>(3x − 4)²</strong>:',
        alts: ['9x² − 12x + 16', '9x² − 24x + 16', '3x² − 24x + 16', '9x² − 24x − 16'],
        correta: 1,
        res: '(3x)² − 2·(3x)·4 + 4² = 9x² − 24x + 16.'
      },
      {
        id: 'm70-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 60,
        q: 'Calcule <strong>98² = (100 − 2)²</strong> usando o quadrado da diferença:',
        alts: ['9604', '9804', '9600', '9596'],
        correta: 0,
        res: '10000 − 400 + 4 = 9604.'
      },
      {
        id: 'm70-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 60,
        q: 'Para todo par de números reais <strong>a</strong> e <strong>b</strong>, <strong>(a − b)²</strong> e <strong>(b − a)²</strong> são:',
        alts: [
          'Opostos (um é o negativo do outro).',
          'Diferentes quando a ≠ b.',
          'Indefinidos quando a &lt; b.',
          'Sempre iguais.'
        ],
        correta: 3,
        res: '(b − a)² = b² − 2ba + a² = a² − 2ab + b² = (a − b)²; números opostos têm o mesmo quadrado.'
      },
      {
        id: 'm70-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 60,
        q: 'Qual é o valor de <strong>(a + b)² − (a − b)²</strong>?',
        alts: ['0', '2a² + 2b²', '4ab', '2ab'],
        correta: 2,
        res: '(a² + 2ab + b²) − (a² − 2ab + b²) = 2ab + 2ab = 4ab.'
      },
      {
        id: 'm70-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 90,
        q: 'Desenvolva <strong>(2y − 3x)²</strong> e identifique o coeficiente de <strong>xy</strong>:',
        alts: ['−6', '−12', '+12', '−9'],
        correta: 1,
        res: '4y² − 2·(2y)·(3x) + 9x² = 4y² − 12xy + 9x² ⇒ coeficiente de xy é −12.'
      },
      {
        id: 'm70-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 70', tempo: 90,
        q: 'Se <strong>x² + y² = 34</strong> e <strong>xy = 15</strong>, quanto vale <strong>(x − y)²</strong>?',
        alts: ['64', '19', '49', '4'],
        correta: 3,
        res: '(x − y)² = x² + y² − 2xy = 34 − 2·15 = 34 − 30 = 4.'
      }
    ]
  };

  // 37) Módulo 71 — Produto da soma pela diferença de dois termos
  window.CMAT_ARENA_BANCO['8ef-l04-mod-71'] = {
    titulo: 'Produto da soma pela diferença de dois termos',
    referencia: 'Livro 4 • Grupo 4 • Módulo 71',
    moduloAnterior: 'Quadrado da diferença de dois termos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 70',
      titulo: 'O Essencial: Quadrado da Diferença',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 70: Quadrado da diferença de dois termos',
        '(a − b)²', 'Quadrado da diferença',
        ['1. FÓRMULA', 'Quadrado do 1º − 2·1º·2º', 'a² − 2ab + b²'],
        ['2. SINAL DE +b²', 'Sempre positivo no final', '(−b) · (−b) = +b²'],
        ['3. RECORTE GEOMÉTRICO', 'Subtraímos duas faixas ab', 'Devolvemos o canto +b²'],
        ['4. CÁLCULO MENTAL', '29² = (30 − 1)²', '900 − 60 + 1 = 841']
      ),
      pontos: [
        '<strong>(a − b)² = a² − 2ab + b²</strong>: compare com (a + b)² — só muda o sinal do termo central.',
        'O último termo é <strong>sempre +b²</strong>, pois o quadrado de qualquer termo negativo é positivo.',
        'Ótimo para potências mentais próximas de dezenas e centenas: <strong>98² = 10000 − 400 + 4 = 9604</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm71-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 30,
        q: 'Qual é o desenvolvimento de <strong>(a − b)²</strong>?',
        alts: ['a² − 2ab + b²', 'a² − b²', 'a² − 2ab − b²', 'a² + 2ab + b²'],
        correta: 0,
        res: 'O quadrado da diferença gera o trinômio a² − 2ab + b².'
      },
      {
        id: 'm71-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 30,
        q: 'Qual é a soma dos termos opostos <strong>+ab</strong> e <strong>−ab</strong>?',
        alts: ['+2ab', '0', '−2ab', '−a²b²'],
        correta: 1,
        res: 'Termos exatamente opostos se anulam: +ab − ab = 0.'
      },
      {
        id: 'm71-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 30,
        q: 'Aplicando a distributiva em <strong>(x + 3)(x − 3)</strong>, os dois termos cruzados são:',
        alts: ['+3x e +3x', '−3x e −3x', '−3x e +3x', '+9 e −9'],
        correta: 2,
        res: 'x·(−3) = −3x e 3·x = +3x; eles são opostos e se cancelam!'
      },
      {
        id: 'm71-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 30,
        q: 'Qual é o sinal do produto <strong>(+b) · (−b)</strong>?',
        alts: ['+b²', '2b', '0', '−b²'],
        correta: 3,
        res: 'Sinais diferentes multiplicados resultam em negativo: (+b)(−b) = −b².'
      },
      {
        id: 'm71-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 30,
        q: 'Qual é o valor de <strong>(5y)²</strong>?',
        alts: ['25y²', '10y²', '25y', '5y²'],
        correta: 0,
        res: '5² · y² = 25y².'
      },
      {
        id: 'm71-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 60,
        q: 'Por que <strong>(a + b)(a − b)</strong> tem apenas <strong>2 termos</strong> após simplificar?',
        alts: [
          'Porque a² e b² se anulam.',
          'Porque os termos opostos −ab e +ab se cancelam.',
          'Porque o termo b vale zero.',
          'Porque não aplicamos a distributiva.'
        ],
        correta: 1,
        res: 'a² − ab + ab − b² = a² − b².'
      },
      {
        id: 'm71-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 60,
        q: 'Desenvolvendo <strong>(x − 4)²</strong>, obtemos:',
        alts: ['x² − 16', 'x² − 4x + 16', 'x² − 8x − 16', 'x² − 8x + 16'],
        correta: 3,
        res: 'x² − 2·x·4 + 4² = x² − 8x + 16.'
      },
      {
        id: 'm71-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 70', tempo: 60,
        q: 'Em <strong>43 · 37</strong>, qual número está exatamente no meio entre 43 e 37?',
        alts: ['39', '41', '40', '38'],
        correta: 2,
        res: '43 = 40 + 3 e 37 = 40 − 3: ambos estão a 3 unidades de 40.'
      }
    ],

    fechamento: [
      {
        id: 'm71-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 30,
        q: 'Qual é o resultado do <strong>produto da soma pela diferença</strong> <strong>(a + b)(a − b)</strong>?',
        alts: ['a² − b²', 'a² + b²', 'a² − 2ab + b²', 'a² + 2ab − b²'],
        correta: 0,
        res: 'Os termos opostos −ab e +ab se cancelam, sobrando a diferença de quadrados: a² − b².'
      },
      {
        id: 'm71-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 30,
        q: 'Desenvolva <strong>(5y + 3)(5y − 3)</strong>:',
        alts: ['25y² + 9', '5y² − 9', '25y² − 9', '25y² − 30y − 9'],
        correta: 2,
        res: '(5y)² − 3² = 25y² − 9.'
      },
      {
        id: 'm71-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 30,
        q: 'No produto <strong>(a + b)(a − b)</strong>, como identificamos quem é o 1º termo da diferença de quadrados?',
        alts: [
          'É sempre a letra x.',
          'É o termo que mantém o mesmo sinal nos dois parênteses.',
          'É o termo que troca de sinal.',
          'É sempre o menor número.'
        ],
        correta: 1,
        res: 'O termo que repete o sinal fica positivo ao quadrado; o que troca de sinal fica negativo ao quadrado.'
      },
      {
        id: 'm71-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 30,
        q: 'Observe o rearranjo geométrico abaixo. A região <strong>a² − b²</strong> equivale ao retângulo de dimensões:',
        svg: mkDifQuad('Rearranjo geométrico da diferença de quadrados a² − b² em um retângulo (a + b) por (a − b)', 'a', 'b', 'a² − b² = (a + b)(a − b)'),
        alts: ['(a + b) e (a + b)', '(a − b) e (a − b)', 'a e b', '(a + b) e (a − b)'],
        correta: 3,
        res: 'Recortando e girando uma tira da figura em L, montamos um retângulo de base (a + b) e altura (a − b).'
      },
      {
        id: 'm71-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 30,
        q: 'Usando multiplicação simétrica, calcule mentalmente <strong>43 · 37 = (40 + 3)(40 − 3)</strong>:',
        alts: ['1591', '1609', '1599', '1600'],
        correta: 0,
        res: '40² − 3² = 1600 − 9 = 1591.'
      },
      {
        id: 'm71-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 30,
        q: 'O produto <strong>(x − 8)(x + 8)</strong> é igual a <strong>(x + 8)(x − 8)</strong>?',
        alts: [
          'Não, pois a ordem muda o sinal.',
          'Não, pois o primeiro dá 64 − x².',
          'Sim, pela propriedade comutativa da multiplicação.',
          'Apenas se x for positivo.'
        ],
        correta: 2,
        res: 'A multiplicação é comutativa: ambos resultam em x² − 64.'
      },
      {
        id: 'm71-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 60,
        q: 'Qual é o resultado de <strong>(3a + 2b)(3a − 2b)</strong>?',
        alts: ['9a² − 4b²', '6a² − 4b²', '9a² + 4b²', '9a² − 12ab − 4b²'],
        correta: 0,
        res: '(3a)² − (2b)² = 9a² − 4b².'
      },
      {
        id: 'm71-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 60,
        q: 'Calcule <strong>202 · 198</strong> usando produto da soma pela diferença:',
        alts: ['40004', '39996', '39992', '39600'],
        correta: 1,
        res: '(200 + 2)(200 − 2) = 200² − 2² = 40000 − 4 = 39996.'
      },
      {
        id: 'm71-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 60,
        q: 'Compare <strong>(x − 5)²</strong> com <strong>(x + 5)(x − 5)</strong>. Qual afirmação é verdadeira?',
        alts: [
          'São sempre idênticos.',
          'Ambos dão x² − 25.',
          'O segundo tem termo central −10x.',
          'O primeiro é um trinômio (x² − 10x + 25) e o segundo é um binômio (x² − 25).'
        ],
        correta: 3,
        res: 'Não confunda quadrado da diferença (3 termos) com diferença de quadrados (2 termos)!'
      },
      {
        id: 'm71-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 60,
        q: 'Qual alternativa <strong>NÃO</strong> é um produto da soma pela diferença?',
        alts: ['(x + 4)(x − 4)', '(7 − m)(7 + m)', '(x − 4)(x − 4)', '(2a + b)(b − 2a)'],
        correta: 2,
        res: '(x − 4)(x − 4) é o quadrado da diferença (x − 4)²; os dois parênteses são idênticos.'
      },
      {
        id: 'm71-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 90,
        q: 'Desenvolva <strong>(−x + 4)(x + 4)</strong> com atenção à ordem dos sinais:',
        alts: ['x² − 16', '16 − x²', 'x² + 16', '−x² − 16'],
        correta: 1,
        res: 'O termo que repete o sinal é +4 e o que troca é x: (4 − x)(4 + x) = 4² − x² = 16 − x².'
      },
      {
        id: 'm71-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 71', tempo: 90,
        q: 'Simplificando a expressão <strong>(x + 1)(x − 1)(x² + 1)</strong>, obtemos:',
        alts: ['x⁴ + 1', 'x² − 1', 'x⁴ − 2x² + 1', 'x⁴ − 1'],
        correta: 3,
        res: 'Primeiro (x + 1)(x − 1) = x² − 1; depois (x² − 1)(x² + 1) = (x²)² − 1² = x⁴ − 1.'
      }
    ]
  };

  // 38) Módulo 72 — Produto da forma (x + a)·(x + b)
  window.CMAT_ARENA_BANCO['8ef-l04-mod-72'] = {
    titulo: 'Produto da forma (x + a)·(x + b)',
    referencia: 'Livro 4 • Grupo 4 • Módulo 72',
    moduloAnterior: 'Produto da soma pela diferença de dois termos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 71',
      titulo: 'O Essencial: Produto da Soma pela Diferença',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 71: Produto da soma pela diferença',
        '(a + b)(a − b)', 'Diferença de quadrados',
        ['1. IDENTIDADE', 'Cancelamento de +ab e −ab', '(a + b)(a − b) = a² − b²'],
        ['2. REGRA DO SINAL', 'Quem repete fica + (a²)', 'Quem troca fica − (−b²)'],
        ['3. CÁLCULO MENTAL', 'Multiplicações simétricas', '43·37 = 40² − 3² = 1591'],
        ['4. NÃO CONFUNDIR', '(x−5)² = trinômio (3 termos)', '(x+5)(x−5) = binômio (2)']
      ),
      pontos: [
        '<strong>(a + b)(a − b) = a² − b²</strong>: os dois termos cruzados se anulam exatamente.',
        'Identifique o termo que <strong>repete o sinal</strong> (vai primeiro, ao quadrado) e o que <strong>troca</strong> (vai com menos).',
        'Atenção à ordem: em <strong>(4 − x)(4 + x)</strong>, o resultado é <strong>16 − x²</strong> (e não x² − 16).'
      ]
    },

    abertura: [
      {
        id: 'm72-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 30,
        q: 'Qual é o resultado de <strong>(x + 6)(x − 6)</strong>?',
        alts: ['x² − 12x − 36', 'x² + 36', 'x² − 36', 'x² − 12'],
        correta: 2,
        res: 'Produto da soma pela diferença: x² − 6² = x² − 36.'
      },
      {
        id: 'm72-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 30,
        q: 'Quando somamos dois números inteiros <strong>de mesmo sinal</strong>, obtemos:',
        alts: ['Um número com o mesmo sinal.', 'Sempre zero.', 'Sempre um número positivo.', 'Sempre um número negativo.'],
        correta: 0,
        res: 'Positivo + positivo = positivo; negativo + negativo = negativo.'
      },
      {
        id: 'm72-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 30,
        q: 'Qual é a soma <strong>(+5) + (−2)</strong> e o produto <strong>(+5) · (−2)</strong>?',
        alts: ['+7 e −10', '+3 e +10', '−3 e −10', '+3 e −10'],
        correta: 3,
        res: 'Soma: 5 − 2 = +3; produto (sinais opostos): 5 · (−2) = −10.'
      },
      {
        id: 'm72-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 30,
        q: 'Qual é a soma <strong>(−4) + (−3)</strong> e o produto <strong>(−4) · (−3)</strong>?',
        alts: ['+7 e −12', '−7 e +12', '−7 e −12', '−1 e +12'],
        correta: 1,
        res: 'Soma: −4 − 3 = −7; produto (mesmo sinal): (−4)(−3) = +12.'
      },
      {
        id: 'm72-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 30,
        q: 'Quando o produto <strong>a · b</strong> é <strong>negativo</strong>, o que sabemos sobre os sinais de a e b?',
        alts: ['São sinais opostos (um + e um −).', 'Ambos são positivos.', 'Ambos são negativos.', 'Um deles é zero.'],
        correta: 0,
        res: 'Só temos produto negativo quando multiplicamos um positivo por um negativo.'
      },
      {
        id: 'm72-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 60,
        q: 'Qual caso especial de <strong>(x + a)(x + b)</strong> ocorre quando <strong>b = −a</strong>?',
        alts: ['Quadrado da soma.', 'Quadrado da diferença.', 'Produto da soma pela diferença.', 'Monômio nulo.'],
        correta: 2,
        res: 'Quando b = −a, a soma é 0 e o produto é −a², dando (x + a)(x − a) = x² − a²!'
      },
      {
        id: 'm72-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 60,
        q: 'Qual caso especial de <strong>(x + a)(x + b)</strong> ocorre quando <strong>b = a</strong>?',
        alts: ['Diferença de quadrados.', 'Quadrado da soma (x + a)².', 'Fatoração por agrupamento.', 'Trinômio nulo.'],
        correta: 1,
        res: 'Com b = a, temos (x + a)(x + a) = (x + a)² = x² + 2ax + a².'
      },
      {
        id: 'm72-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 71', tempo: 60,
        q: 'Em <strong>(x + 2)(x + 5)</strong>, os dois termos cruzados que se somam são:',
        alts: ['2x e 10x', 'x² e 10', '5 e 2', '5x e 2x'],
        correta: 3,
        res: 'x·5 = 5x e 2·x = 2x, somando (2 + 5)x = 7x.'
      }
    ],

    fechamento: [
      {
        id: 'm72-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 30,
        q: 'No produto de Stevin <strong>(x + a)(x + b) = x² + Sx + P</strong>, quem são <strong>S</strong> e <strong>P</strong>?',
        alts: [
          'S = a · b e P = a + b',
          'S = a + b e P = a · b',
          'S = a − b e P = a ÷ b',
          'S = 2ab e P = b²'
        ],
        correta: 1,
        res: 'O coeficiente de x é a Soma (S = a + b) e o termo independente é o Produto (P = a · b).'
      },
      {
        id: 'm72-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 30,
        q: 'Observe a grade abaixo para <strong>(x + 4)(x − 2)</strong>. Qual trinômio ela representa?',
        svg: mkGrade2x2('Grade de Stevin para (x + 4)(x − 2): áreas x², −2x, +4x e −8', 'STEVIN: (x + 4)(x − 2)', 'x', '−2', 'x', '+4', ['x²', '−2x', '+4x', '−8']),
        alts: ['x² + 2x − 8', 'x² − 2x − 8', 'x² + 6x − 8', 'x² + 2x + 8'],
        correta: 0,
        res: 'S = 4 + (−2) = +2 e P = 4 · (−2) = −8 ⇒ x² + 2x − 8.'
      },
      {
        id: 'm72-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 30,
        q: 'Desenvolvendo <strong>(x + 5)(x − 2)</strong>, obtemos:',
        alts: ['x² + 7x − 10', 'x² − 3x − 10', 'x² + 3x + 10', 'x² + 3x − 10'],
        correta: 3,
        res: 'Soma = 5 + (−2) = +3; Produto = 5 · (−2) = −10 ⇒ x² + 3x − 10.'
      },
      {
        id: 'm72-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 30,
        q: 'Ao expandir <strong>(x − 6)(x + 2)</strong>, os sinais dos termos <strong>S</strong> e <strong>P</strong> são:',
        alts: [
          'S positivo e P positivo.',
          'S positivo e P negativo.',
          'S negativo e P negativo.',
          'S negativo e P positivo.'
        ],
        correta: 2,
        res: 'S = −6 + 2 = −4 (negativo) e P = (−6)·(+2) = −12 (negativo).'
      },
      {
        id: 'm72-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 30,
        q: 'Desenvolva <strong>(x − 3)(x − 7)</strong>:',
        alts: ['x² − 10x + 21', 'x² + 10x + 21', 'x² − 10x − 21', 'x² − 4x + 21'],
        correta: 0,
        res: 'S = −3 + (−7) = −10 e P = (−3)(−7) = +21 ⇒ x² − 10x + 21.'
      },
      {
        id: 'm72-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 30,
        q: 'Por que o produto de Stevin exige que os dois binômios tenham o <strong>mesmo termo inicial x</strong>?',
        alts: [
          'Para que o termo independente seja zero.',
          'Para que a soma dos termos cruzados seja exatamente (a + b)x.',
          'Porque só funciona com a letra x.',
          'Para que o coeficiente de x² seja sempre 2.'
        ],
        correta: 1,
        res: 'Tendo o mesmo 1º termo x, obtemos ax + bx = (a + b)x; se fossem coeficientes diferentes, isso mudaria.'
      },
      {
        id: 'm72-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 60,
        q: 'Desenvolva <strong>(x − 6)(x + 2)</strong>:',
        alts: ['x² + 4x − 12', 'x² − 8x − 12', 'x² − 4x + 12', 'x² − 4x − 12'],
        correta: 3,
        res: 'S = −6 + 2 = −4 e P = (−6)·2 = −12 ⇒ x² − 4x − 12.'
      },
      {
        id: 'm72-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 60,
        q: 'Se <strong>(x + a)(x + b) = x² − 9x + 20</strong>, o que podemos afirmar sobre <strong>a</strong> e <strong>b</strong>?',
        alts: [
          'Ambos são negativos.',
          'Ambos são positivos.',
          'Têm sinais opostos.',
          'Um deles é zero.'
        ],
        correta: 0,
        res: 'P = +20 > 0 indica mesmo sinal; S = −9 < 0 confirma que ambos são negativos (−4 e −5).'
      },
      {
        id: 'm72-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 60,
        q: 'Qual número completa a identidade <strong>(x + 8)(x − 5) = x² + ____ − 40</strong>?',
        alts: ['−3x', '+13x', '+3x', '−13x'],
        correta: 2,
        res: 'S = +8 + (−5) = +3, logo o termo central é +3x.'
      },
      {
        id: 'm72-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 60,
        q: 'Um trinômio <strong>x² + Sx + P</strong> veio de <strong>(x + a)(x + b)</strong> com <strong>P &lt; 0</strong>. Isso significa que:',
        alts: [
          'a e b são ambos negativos.',
          'a e b têm sinais opostos.',
          'S é obrigatoriamente negativo.',
          'a = b.'
        ],
        correta: 1,
        res: 'Produto negativo só ocorre com um fator positivo e um negativo.'
      },
      {
        id: 'm72-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 90,
        q: 'Desenvolva <strong>(a² + 3)(a² − 7)</strong> aplicando a ideia de Stevin:',
        alts: ['a² − 4a − 21', 'a⁴ + 4a² − 21', 'a⁴ − 4a² − 21', 'a⁴ − 10a² − 21'],
        correta: 2,
        res: 'Trocando x por a²: (a²)² + (3 − 7)a² + 3·(−7) = a⁴ − 4a² − 21.'
      },
      {
        id: 'm72-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 72', tempo: 90,
        q: 'Se <strong>(x + a)(x + b) = x² + 5x − 24</strong>, qual é o valor da expressão <strong>a + b − ab</strong>?',
        alts: ['−19', '19', '−29', '29'],
        correta: 3,
        res: 'Diretamente dos coeficientes: S = a + b = 5 e P = ab = −24. Logo S − P = 5 − (−24) = 29!'
      }
    ]
  };

  // =========================================================================
  // LIVRO 5 • CAPÍTULO 12 — FATORAÇÃO (Módulos 73–83)
  // =========================================================================

  // 39) Módulos 73 e 74 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['8ef-l05-mod-73-74'] = {
    titulo: 'Fatoração',
    referencia: 'Livro 5 • Grupo 5 • Módulos 73 e 74',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm73-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'O que significa <strong>fatorar</strong> um polinômio?',
        alts: [
          'Somar todos os coeficientes numéricos.',
          'Reescrever uma soma ou diferença como um produto de fatores.',
          'Substituir todas as letras por zero.',
          'Elevar cada termo ao quadrado.'
        ],
        correta: 1,
        res: 'Fatorar é transformar uma soma ou subtração em multiplicação — o inverso da distributiva.'
      },
      {
        id: 'm73-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'A técnica de colocar o <strong>fator comum em evidência</strong> (ab + ac = a(b + c)) é a operação inversa de qual propriedade?',
        alts: ['Propriedade distributiva.', 'Propriedade associativa da soma.', 'Elemento neutro.', 'Radiciação.'],
        correta: 0,
        res: 'Ao aplicar a distributiva em a(b + c) retornamos exatamente a ab + ac.'
      },
      {
        id: 'm73-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Para escolher o <strong>maior fator comum</strong> entre monômios, combinamos:',
        alts: [
          'O MMC dos coeficientes com o maior expoente das letras.',
          'A soma dos coeficientes com o produto das letras.',
          'O MDC dos coeficientes com cada letra comum elevada ao menor expoente.',
          'Apenas os termos sem letras.'
        ],
        correta: 2,
        res: 'O maior fator que divide todos os termos usa o MDC numérico e o menor expoente de cada letra presente em TODOS os termos.'
      },
      {
        id: 'm73-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Colocando o maior fator comum em evidência em <strong>6x³ + 9x²</strong>, obtemos:',
        alts: ['3x(2x² + 3x)', '6x²(x + 3)', '9x²(x + 1)', '3x²(2x + 3)'],
        correta: 3,
        res: 'MDC(6, 9) = 3 e menor expoente de x é x². Dividindo cada termo por 3x²: 2x + 3.'
      },
      {
        id: 'm73-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Por que a fatoração <strong>2x(3x² + 6x)</strong> do polinômio <strong>6x³ + 12x²</strong> ainda está <strong>incompleta</strong>?',
        alts: [
          'Porque ainda há um fator comum (3x) dentro dos parênteses.',
          'Porque não é permitido colocar número fora dos parênteses.',
          'Porque o sinal dentro dos parênteses deveria ser negativo.',
          'Porque deveria ter 3 termos dentro dos parênteses.'
        ],
        correta: 0,
        res: 'Faltou retirar o maior fator comum: 6x²(x + 2) é a forma totalmente fatorada.'
      },
      {
        id: 'm73-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 30,
        q: 'Observe o fluxo abaixo para fatorar <strong>10y + 15</strong>. Qual expressão preenche os parênteses?',
        svg: mkFluxo('Fluxo de fatoração de 10y + 15 colocando 5 em evidência', 'FATOR COMUM EM EVIDÊNCIA', [
          ['ORIGINAL', '10y + 15'],
          ['MDC(10, 15)', 'fator: 5'],
          ['FATORADO', '5 · ( ? )']
        ], 'Divida cada termo pelo fator comum 5'),
        alts: ['2y + 5', '5y + 3', '2y + 3', '2y + 15'],
        correta: 2,
        res: '10y ÷ 5 = 2y e 15 ÷ 5 = 3 ⇒ 5(2y + 3).'
      },
      {
        id: 'm73-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Fatore completamente o polinômio <strong>12a³b + 18a²b²</strong>:',
        alts: ['6ab(2a² + 3ab)', '6a²b(2a + 3b)', '12a²b(a + 3b)', '3a²b(4a + 6b)'],
        correta: 1,
        res: 'MDC(12, 18) = 6, menor expoente de a é a², de b é b: 6a²b(2a + 3b).'
      },
      {
        id: 'm73-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Ao colocar <strong>5x</strong> em evidência em <strong>5x² + 5x</strong>, qual termo fica no lugar de <strong>5x</strong> dentro dos parênteses?',
        alts: ['0 (zero)', 'x', '5', '1 (um)'],
        correta: 3,
        res: 'Todo termo não nulo dividido por ele mesmo vale 1: 5x ÷ 5x = 1 ⇒ 5x(x + 1).'
      },
      {
        id: 'm73-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'Coloque o fator comum em evidência em <strong>4x⁴ − 8x³ + 12x²</strong>:',
        alts: ['4x²(x² − 2x + 3)', '4x(x³ − 2x² + 3x)', '2x²(2x² − 4x + 6)', '4x²(x² + 2x − 3)'],
        correta: 0,
        res: 'MDC(4, 8, 12) = 4 e menor expoente de x é x² ⇒ 4x²(x² − 2x + 3).'
      },
      {
        id: 'm73-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 60,
        q: 'No polinômio <strong>7a²b + 14a³ − 21ac</strong>, qual letra faz parte do fator comum?',
        alts: ['Apenas b.', 'Apenas c.', 'Apenas a (com expoente 1).', 'a, b e c.'],
        correta: 2,
        res: 'A letra b falta no 2º termo e c falta nos dois primeiros; só a aparece em todos os 3 termos.'
      },
      {
        id: 'm73-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 90,
        q: 'Calcule o valor numérico de <strong>37 · 84 + 37 · 16</strong> usando fator comum em evidência:',
        alts: ['370', '3700', '3784', '7400'],
        correta: 1,
        res: 'Colocando 37 em evidência: 37 · (84 + 16) = 37 · 100 = 3700.'
      },
      {
        id: 'm73-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 73–74', tempo: 90,
        q: 'Como podemos conferir rapidamente se uma fatoração por fator comum está correta?',
        alts: [
          'Somando os expoentes de todos os termos.',
          'Substituindo as letras apenas por zero.',
          'Invertendo todos os sinais do resultado.',
          'Aplicando a propriedade distributiva para voltar ao polinômio original.'
        ],
        correta: 3,
        res: 'A distributiva é o teste imediato: se k(m + n) volta ao polinômio original e não há fator comum interno, está perfeito!'
      }
    ]
  };

  // 40) Módulo 75 — Fatoração por agrupamento
  window.CMAT_ARENA_BANCO['8ef-l05-mod-75'] = {
    titulo: 'Fatoração por agrupamento',
    referencia: 'Livro 5 • Grupo 5 • Módulo 75',
    moduloAnterior: 'Fatoração',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 73 e 74',
      titulo: 'O Essencial: Fator Comum em Evidência',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 73 e 74: Fator comum em evidência',
        'Fator Comum', 'ab + ac = a · (b + c)',
        ['1. IDEIA CENTRAL', 'Soma → Produto', 'Inverso da distributiva'],
        ['2. COEFICIENTE', 'Escolha o maior divisor', 'MDC dos números'],
        ['3. PARTE LITERAL', 'Somente letras em TODOS', 'Menor expoente de cada'],
        ['4. ATENÇÃO AO "1"', '5x² + 5x = 5x(x + 1)', 'n ÷ n = 1, nunca 0!']
      ),
      pontos: [
        'Fatorar é reescrever uma soma ou diferença como um <strong>produto</strong> (o inverso da distributiva).',
        'O maior fator comum une o <strong>MDC dos coeficientes</strong> e as letras presentes em todos os termos com <strong>menor expoente</strong>.',
        'Sempre confira o termo inteiro dividido por ele mesmo: dá <strong>1</strong> (ex.: 5x² + 5x = 5x(x + 1)).'
      ]
    },

    abertura: [
      {
        id: 'm75-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Qual é o maior fator comum entre <strong>8x³</strong> e <strong>12x²</strong>?',
        alts: ['4x²', '2x²', '4x³', '8x'],
        correta: 0,
        res: 'MDC(8, 12) = 4 e menor expoente de x é x² ⇒ 4x².'
      },
      {
        id: 'm75-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Fatorando <strong>ax + ay</strong>, obtemos:',
        alts: ['a(x − y)', 'xy(a + a)', 'a(x + y)', '2a(x + y)'],
        correta: 2,
        res: 'Colocando o fator comum a em evidência: a(x + y).'
      },
      {
        id: 'm75-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'No polinômio <strong>ax + ay + bx + by</strong>, existe alguma letra comum a <strong>todos os 4 termos</strong> ao mesmo tempo?',
        alts: [
          'Sim, a letra a.',
          'Sim, a letra x.',
          'Sim, todas as letras.',
          'Não — nenhuma letra aparece nos 4 termos.'
        ],
        correta: 3,
        res: 'a falta em bx/by, b falta em ax/ay, x falta em ay/by e y falta em ax/bx; por isso agrupamos!'
      },
      {
        id: 'm75-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Colocando <strong>−2</strong> em evidência em <strong>−2x − 6</strong>, obtemos:',
        alts: ['−2(x − 3)', '−2(x + 3)', '2(x + 3)', '−2(x + 6)'],
        correta: 1,
        res: '−2x ÷ (−2) = +x e −6 ÷ (−2) = +3 ⇒ −2(x + 3).'
      },
      {
        id: 'm75-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 30,
        q: 'Um fator comum em evidência pode ser um <strong>parêntese inteiro</strong>, como <strong>(x + y)</strong>?',
        alts: ['Sim, em a(x + y) + b(x + y).', 'Não, apenas números.', 'Não, apenas monômios.', 'Apenas se x = y.'],
        correta: 0,
        res: 'O binômio (x + y) age como um bloco único e pode ser evidenciado: (x + y)(a + b).'
      },
      {
        id: 'm75-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 60,
        q: 'Ao colocar <strong>−1</strong> em evidência na expressão <strong>−x + y</strong>, obtemos:',
        alts: ['−(x + y)', '+(x − y)', '−(x − y)', '−(y − x)'],
        correta: 2,
        res: 'O sinal de menos fora dos parênteses inverte os sinais internos: −(x − y) = −x + y.'
      },
      {
        id: 'm75-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 60,
        q: 'Na expressão <strong>x(m + 2) + 3(m + 2)</strong>, colocando o binômio comum em evidência obtemos:',
        alts: ['(m + 2)²(x + 3)', '(m + 2)(x + 3)', '3x(m + 2)', '(m + 2)(3x)'],
        correta: 1,
        res: 'Evidenciando (m + 2), sobram x e +3: (m + 2)(x + 3).'
      },
      {
        id: 'm75-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 73–74', tempo: 60,
        q: 'Se colocamos <strong>3a</strong> em evidência em <strong>3a + 3ab</strong>, o resultado correto é:',
        alts: ['3a(b)', '3a(a + b)', '3a(1 + ab)', '3a(1 + b)'],
        correta: 3,
        res: '3a ÷ 3a = 1 e 3ab ÷ 3a = b ⇒ 3a(1 + b).'
      }
    ],

    fechamento: [
      {
        id: 'm75-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 30,
        q: 'Quantas etapas de colocação em evidência usamos na <strong>fatoração por agrupamento</strong> de 4 termos?',
        alts: [
          'Apenas uma etapa.',
          'Duas etapas: primeiro em cada par, depois no binômio comum repetido.',
          'Quatro etapas independentes.',
          'Nenhuma etapa — basta dividir por 4.'
        ],
        correta: 1,
        res: 'Primeiro evidenciamos em cada par (ex.: a(x+y) + b(x+y)) e depois evidenciamos (x+y).'
      },
      {
        id: 'm75-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 30,
        q: 'Observe a grade do agrupamento <strong>2ax + 2ay + 3bx + 3by</strong>. Qual é sua forma fatorada?',
        svg: mkGrade2x2('Grade de agrupamento de 2ax + 2ay + 3bx + 3by mostrando fatores (2a + 3b)(x + y)', 'AGRUPAMENTO EM GRADE', 'x', '+y', '2a', '+3b', ['2ax', '2ay', '3bx', '3by']),
        alts: ['(2a + 3b)(x + y)', '(2x + 3y)(a + b)', '(2a + x)(3b + y)', '6ab(x + y)'],
        correta: 0,
        res: '2a(x + y) + 3b(x + y) = (x + y)(2a + 3b).'
      },
      {
        id: 'm75-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 30,
        q: 'Após agrupar e evidenciar em cada par, os <strong>parênteses obtidos</strong> em um agrupamento bem-sucedido devem ser:',
        alts: ['Completamente diferentes.', 'Somente números.', 'Idênticos (o mesmo binômio comum).', 'Elevados ao cubo.'],
        correta: 2,
        res: 'O segredo do agrupamento é fazer aparecer o mesmo binômio nos dois grupos para evidenciá-lo.'
      },
      {
        id: 'm75-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 30,
        q: 'Fatore por agrupamento: <strong>ax + ay + bx + by</strong>.',
        alts: ['(a + x)(b + y)', '(a + y)(b + x)', 'ab(x + y)', '(a + b)(x + y)'],
        correta: 3,
        res: 'a(x + y) + b(x + y) = (x + y)(a + b).'
      },
      {
        id: 'm75-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 30,
        q: 'Se no 1º par apareceu <strong>(x − y)</strong> e no 2º par apareceu <strong>(−x + y)</strong>, o que devemos fazer?',
        alts: [
          'Colocar −1 em evidência no 2º grupo para inverter seus sinais e obter (x − y).',
          'Concluir que não é possível fatorar.',
          'Somar os dois parênteses e obter zero.',
          'Trocar a letra x por y.'
        ],
        correta: 0,
        res: 'Como (−x + y) = −(x − y), colocar −1 em evidência iguala os dois parênteses!'
      },
      {
        id: 'm75-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 30,
        q: 'Em <strong>mx + my − nx − ny</strong>, após evidenciar m no 1º par, qual fator colocamos em evidência no 2º par?',
        alts: ['+n', '+1', '−n', '−m'],
        correta: 2,
        res: '−nx − ny = −n(x + y), fazendo aparecer (x + y) igual ao 1º par m(x + y).'
      },
      {
        id: 'm75-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 60,
        q: 'Fatore por agrupamento: <strong>x² + 3x − 2x − 6</strong>.',
        alts: ['(x − 3)(x + 2)', '(x + 3)(x − 2)', '(x + 3)(x + 2)', '(x − 3)(x − 2)'],
        correta: 1,
        res: 'x(x + 3) − 2(x + 3) = (x + 3)(x − 2).'
      },
      {
        id: 'm75-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 60,
        q: 'Fatore completamente: <strong>x³ + x² + x + 1</strong>.',
        alts: ['x²(x + 1)', '(x + 1)²', '(x² + 1)(x − 1)', '(x² + 1)(x + 1)'],
        correta: 3,
        res: 'x²(x + 1) + 1(x + 1) = (x + 1)(x² + 1).'
      },
      {
        id: 'm75-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 60,
        q: 'Na fatoração de <strong>ax + bx + ay + by</strong>, agrupar (ax + bx) + (ay + by) em vez de (ax + ay) + (bx + by) leva ao:',
        alts: [
          'Mesmo resultado final: (a + b)(x + y).',
          'Resultado oposto: −(a + b)(x + y).',
          'Resultado errado.',
          'Resultado sem parênteses.'
        ],
        correta: 0,
        res: 'x(a + b) + y(a + b) = (a + b)(x + y), pois a multiplicação é comutativa.'
      },
      {
        id: 'm75-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 60,
        q: 'Em um agrupamento, um aluno obteve <strong>a(x − 2) − b(x − 2)</strong>. A forma fatorada final correta é:',
        alts: ['(a + b)(x − 2)', '−ab(x − 2)', '(a − b)(x − 2)', '(a − b)(x + 2)'],
        correta: 2,
        res: 'Mantemos o binômio comum (x − 2) e reunimos os fatores externos: (a − b)(x − 2).'
      },
      {
        id: 'm75-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 90,
        q: 'Fatore por agrupamento com atenção aos sinais: <strong>6xy − 4x − 9y + 6</strong>.',
        alts: ['(2x + 3)(3y − 2)', '(2x − 3)(3y − 2)', '(2x − 3)(3y + 2)', '(3x − 2)(2y − 3)'],
        correta: 1,
        res: '2x(3y − 2) − 3(3y − 2) = (3y − 2)(2x − 3).'
      },
      {
        id: 'm75-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 75', tempo: 90,
        q: 'Se <strong>a + b = 5</strong> e <strong>x − y = 4</strong>, qual é o valor numérico de <strong>ax − ay + bx − by</strong>?',
        alts: ['9', '1', '10', '20'],
        correta: 3,
        res: 'Fatorando por agrupamento: (a + b)(x − y) = 5 · 4 = 20.'
      }
    ]
  };

  // 41) Módulo 76 — Diferença entre dois quadrados
  window.CMAT_ARENA_BANCO['8ef-l05-mod-76'] = {
    titulo: 'Diferença entre dois quadrados',
    referencia: 'Livro 5 • Grupo 5 • Módulo 76',
    moduloAnterior: 'Fatoração por agrupamento',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 75',
      titulo: 'O Essencial: Fatoração por Agrupamento',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 75: Fatoração por agrupamento',
        'Agrupamento', '4 termos em 2 pares',
        ['1. QUANDO USAR', 'Sem fator comum global', 'Normalmente 4 termos'],
        ['2. DUPLA EVIDÊNCIA', 'Evidencia em cada par', 'Depois evidencia o ( )'],
        ['3. SINAL NEGATIVO', '−nx − ny = −n(x + y)', 'Menos fora inverte dentro'],
        ['4. CONFERÊNCIA', 'Aplique a distributiva', 'Deve voltar ao original']
      ),
      pontos: [
        'No agrupamento, formamos <strong>dois pares</strong>, evidenciamos em cada par e obtemos um <strong>binômio comum</strong>.',
        'Exemplo clássico: <strong>ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)</strong>.',
        'Se o sinal ficar invertido no 2º par, coloque <strong>−1</strong> (ou fator negativo) em evidência.'
      ]
    },

    abertura: [
      {
        id: 'm76-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 30,
        q: 'Qual produto notável resulta diretamente em <strong>a² − b²</strong>?',
        alts: ['(a + b)²', '(a − b)²', '(a + b)(a − b)', 'a(a − b)'],
        correta: 2,
        res: 'O produto da soma pela diferença gera a diferença de quadrados: (a + b)(a − b) = a² − b².'
      },
      {
        id: 'm76-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 30,
        q: 'Qual é a raiz quadrada de <strong>49m²</strong>?',
        alts: ['7m', '7m²', '49m', '14m'],
        correta: 0,
        res: '√49 = 7 e √(m²) = m (dividimos o expoente por 2) ⇒ 7m.'
      },
      {
        id: 'm76-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 30,
        q: 'Para extrair a raiz quadrada de uma potência literal <strong>y⁴</strong>, o que fazemos com o expoente?',
        alts: ['Multiplicamos por 2.', 'Subtraímos 2.', 'Somamos 2.', 'Dividimos por 2 (√y⁴ = y²).'],
        correta: 3,
        res: 'Como (y²)² = y⁴, a raiz quadrada divide o expoente par por 2.'
      },
      {
        id: 'm76-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 30,
        q: 'Fatorando <strong>x(y + 1) + 2(y + 1)</strong> por agrupamento, obtemos:',
        alts: ['2x(y + 1)', '(y + 1)(x + 2)', '(x + y)(1 + 2)', '(y + 1)²'],
        correta: 1,
        res: 'Evidenciando o binômio comum (y + 1): (y + 1)(x + 2).'
      },
      {
        id: 'm76-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 30,
        q: 'Qual número é um <strong>quadrado perfeito</strong>?',
        alts: ['64', '50', '18', '32'],
        correta: 0,
        res: '64 = 8² é um quadrado perfeito; 50, 18 e 32 não têm raiz quadrada inteira.'
      },
      {
        id: 'm76-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 60,
        q: 'Qual é a raiz quadrada do monômio <strong>16y⁴</strong>?',
        alts: ['8y²', '4y⁴', '4y²', '16y²'],
        correta: 2,
        res: '√16 = 4 e √(y⁴) = y² ⇒ 4y².'
      },
      {
        id: 'm76-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 60,
        q: 'Na fatoração por agrupamento de <strong>am − bm + an − bn</strong>, o fator comum final entre os dois grupos é:',
        alts: ['(a + b)', '(a − b)', '(m − n)', 'ab'],
        correta: 1,
        res: 'm(a − b) + n(a − b) = (a − b)(m + n).'
      },
      {
        id: 'm76-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 75', tempo: 60,
        q: 'Qual é o produto <strong>(x + 9)(x − 9)</strong>?',
        alts: ['x² + 81', 'x² − 18x + 81', 'x² − 18', 'x² − 81'],
        correta: 3,
        res: 'Diferença de quadrados: x² − 9² = x² − 81.'
      }
    ],

    fechamento: [
      {
        id: 'm76-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 30,
        q: 'Qual é a forma fatorada da <strong>diferença entre dois quadrados</strong> <strong>a² − b²</strong>?',
        alts: ['(a + b)(a − b)', '(a − b)²', '(a + b)²', 'a(a − b²)'],
        correta: 0,
        res: 'a² − b² fatora-se no produto da soma pela diferença das duas raízes: (a + b)(a − b).'
      },
      {
        id: 'm76-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 30,
        q: 'A <strong>soma de dois quadrados</strong>, como <strong>x² + 9</strong>, pode ser fatorada no conjunto dos números reais?',
        alts: [
          'Sim, como (x + 3)(x + 3).',
          'Sim, como (x + 3)(x − 3).',
          'Não — soma de quadrados não se fatora nos reais.',
          'Sim, como (x − 3)².'
        ],
        correta: 2,
        res: '(x + 3)² tem o termo +6x e (x + 3)(x − 3) dá x² − 9; a² + b² é irredutível em ℝ.'
      },
      {
        id: 'm76-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 30,
        q: 'Fatore o binômio <strong>49m² − 9n²</strong>:',
        alts: ['(7m − 3n)²', '(7m + 3n)(7m − 3n)', '(49m + 9n)(49m − 9n)', '(7m + 9n)(7m − 9n)'],
        correta: 1,
        res: '√(49m²) = 7m e √(9n²) = 3n ⇒ (7m + 3n)(7m − 3n).'
      },
      {
        id: 'm76-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 30,
        q: 'Observe o diagrama da diferença de quadrados. Qual é a forma fatorada de <strong>25x² − 16y⁴</strong>?',
        svg: mkFluxo('Fluxo de fatoração de 25x² − 16y⁴ em (5x + 4y²)(5x − 4y²)', 'DIFERENÇA DE QUADRADOS', [
          ['BINÔMIO', '25x² − 16y⁴'],
          ['RAÍZES', '5x  e  4y²'],
          ['FATORADO', '(soma)(dif.)']
        ], 'a² − b² = (a + b)(a − b)'),
        alts: ['(5x + 4y⁴)(5x − 4y⁴)', '(25x + 16y²)(25x − 16y²)', '(5x − 4y²)²', '(5x + 4y²)(5x − 4y²)'],
        correta: 3,
        res: '√(25x²) = 5x e √(16y⁴) = 4y² ⇒ (5x + 4y²)(5x − 4y²).'
      },
      {
        id: 'm76-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 30,
        q: 'Qual alternativa apresenta um binômio que <strong>NÃO</strong> é uma diferença de dois quadrados perfeitos (com coeficientes inteiros)?',
        alts: ['x² + 16', 'x² − 1', '4a² − 9', '100 − y²'],
        correta: 0,
        res: 'x² + 16 é uma SOMA de quadrados, não uma diferença.'
      },
      {
        id: 'm76-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 30,
        q: 'Fatore <strong>81 − a²</strong> respeitando a ordem dos termos:',
        alts: ['(a + 9)(a − 9)', '(9 − a)²', '(9 + a)(9 − a)', '(81 + a)(81 − a)'],
        correta: 2,
        res: '√81 = 9 vem primeiro e √(a²) = a vem segundo: (9 + a)(9 − a).'
      },
      {
        id: 'm76-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 60,
        q: 'Calcule o valor de <strong>52² − 48²</strong> sem elevar os números ao quadrado:',
        alts: ['4', '400', '200', '40'],
        correta: 1,
        res: '(52 + 48)(52 − 48) = 100 · 4 = 400.'
      },
      {
        id: 'm76-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 60,
        q: 'Um aluno fatorou <strong>x² − 16</strong> como <strong>(x − 4)²</strong>. Por que está errado?',
        alts: [
          'Porque √16 é 8.',
          'Porque (x − 4)² não tem raízes.',
          'Porque deveria ser (x + 4)².',
          'Porque (x − 4)² = x² − 8x + 16, que possui o termo central −8x e termina em +16.'
        ],
        correta: 3,
        res: 'O correto para x² − 16 é (x + 4)(x − 4).'
      },
      {
        id: 'm76-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 60,
        q: 'Fatore a expressão <strong>' + F('x²', '4') + ' − 1</strong>:',
        alts: [
          '(' + F('x', '2') + ' + 1)(' + F('x', '2') + ' − 1)',
          '(' + F('x', '4') + ' + 1)(' + F('x', '4') + ' − 1)',
          '(' + F('x', '2') + ' − 1)²',
          '(' + F('x', '2') + ' + 1)²'
        ],
        correta: 0,
        res: '√(x²/4) = x/2 e √1 = 1 ⇒ (x/2 + 1)(x/2 − 1).'
      },
      {
        id: 'm76-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 60,
        q: 'Quantos termos deve ter um polinômio para aplicarmos diretamente o caso da <strong>diferença de dois quadrados</strong>?',
        alts: ['3 termos.', '4 termos.', '2 termos separados por sinal de menos.', 'Apenas 1 termo.'],
        correta: 2,
        res: 'É sempre um binômio com subtração entre dois quadrados perfeitos: a² − b².'
      },
      {
        id: 'm76-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 90,
        q: 'Fatore a expressão <strong>(x + 3)² − 25</strong>:',
        alts: ['(x + 28)(x − 22)', '(x + 8)(x − 2)', '(x + 8)(x + 2)', '(x − 2)²'],
        correta: 1,
        res: 'Tratando (x + 3) como A e 5 como B: [(x + 3) + 5][(x + 3) − 5] = (x + 8)(x − 2).'
      },
      {
        id: 'm76-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 76', tempo: 90,
        q: 'Sabendo que <strong>a + b = 12</strong> e <strong>a² − b² = 48</strong>, qual é o valor de <strong>a − b</strong>?',
        alts: ['36', '60', '6', '4'],
        correta: 3,
        res: 'Como a² − b² = (a + b)(a − b), temos 48 = 12 · (a − b) ⇒ a − b = 48 ÷ 12 = 4.'
      }
    ]
  };

  // 42) Módulos 77 e 78 — Trinômio quadrado perfeito
  window.CMAT_ARENA_BANCO['8ef-l05-mod-77-78'] = {
    titulo: 'Trinômio quadrado perfeito',
    referencia: 'Livro 5 • Grupo 5 • Módulos 77 e 78',
    moduloAnterior: 'Diferença entre dois quadrados',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 76',
      titulo: 'O Essencial: Diferença entre Dois Quadrados',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 76: Diferença entre dois quadrados',
        'a² − b²', 'Diferença de quadrados',
        ['1. FÓRMULA', 'Produto da soma pela dif.', 'a² − b² = (a + b)(a − b)'],
        ['2. EXTRAIR RAÍZES', 'Divide expoentes por 2', '√(25x²) = 5x • √(16y⁴) = 4y²'],
        ['3. ALERTA EM ℝ', 'a² + b² NÃO se fatora', 'Precisa do sinal de MENOS'],
        ['4. CÁLCULO MENTAL', '52² − 48²', '(52+48)(52−48) = 400']
      ),
      pontos: [
        '<strong>a² − b² = (a + b)(a − b)</strong>: extraia a raiz quadrada de cada termo e monte (soma)(diferença).',
        'Atenção: a <strong>soma de quadrados (a² + b²)</strong> não se fatora no conjunto dos números reais.',
        'Em expressões numéricas, como <strong>52² − 48²</strong>, a fatoração resolve de cabeça: 100 · 4 = 400.'
      ]
    },

    abertura: [
      {
        id: 'm77-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 30,
        q: 'Quantos termos formam um <strong>trinômio</strong>?',
        alts: ['2 termos', '3 termos', '4 termos', '1 termo'],
        correta: 1,
        res: 'Um trinômio é um polinômio com exatamente 3 termos.'
      },
      {
        id: 'm77-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 30,
        q: 'Fatorando <strong>x² − 25</strong>, obtemos:',
        alts: ['(x + 5)(x − 5)', '(x − 5)²', '(x + 5)²', 'x(x − 25)'],
        correta: 0,
        res: 'Diferença de quadrados: √(x²) = x e √25 = 5 ⇒ (x + 5)(x − 5).'
      },
      {
        id: 'm77-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 30,
        q: 'Quais são as raízes quadradas de <strong>9x²</strong> e <strong>25</strong>?',
        alts: ['9x e 5', '3x e 25', '3x e 5', '3x² e 5'],
        correta: 2,
        res: '√(9x²) = 3x e √25 = 5.'
      },
      {
        id: 'm77-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 30,
        q: 'O quadrado da soma <strong>(a + b)²</strong> expande-se em:',
        alts: ['a² + b²', 'a² − 2ab + b²', '2a + 2b', 'a² + 2ab + b²'],
        correta: 3,
        res: 'É exatamente um trinômio quadrado perfeito: a² + 2ab + b².'
      },
      {
        id: 'm77-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 30,
        q: 'Em um trinômio quadrado perfeito ordenado, os dois termos das extremidades (<strong>a²</strong> e <strong>b²</strong>) devem ser sempre:',
        alts: ['Positivos e quadrados perfeitos.', 'Ambos negativos.', 'Um positivo e um negativo.', 'Números ímpares.'],
        correta: 0,
        res: 'Todo quadrado de termo real é positivo; se uma ponta for negativa, já não é TQP.'
      },
      {
        id: 'm77-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 60,
        q: 'Quanto vale <strong>2 · (3x) · 5</strong>?',
        alts: ['15x', '30x', '30x²', '10x'],
        correta: 1,
        res: '2 · 3 · 5 = 30 ⇒ 30x (esse é o teste do termo central!).'
      },
      {
        id: 'm77-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 60,
        q: 'Por que <strong>x² + 4</strong> não é diferença de quadrados?',
        alts: ['Porque 4 não é quadrado.', 'Porque x² não tem raiz.', 'Porque o sinal entre eles é de adição (+).', 'Porque tem apenas 2 termos.'],
        correta: 2,
        res: 'A diferença de quadrados exige subtração (a² − b²).'
      },
      {
        id: 'm77-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 76', tempo: 60,
        q: 'Qual é o valor de <strong>11² − 9²</strong> pela diferença de quadrados?',
        alts: ['4', '20', '200', '40'],
        correta: 3,
        res: '(11 + 9)(11 − 9) = 20 · 2 = 40.'
      }
    ],

    fechamento: [
      {
        id: 'm77-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 30,
        q: 'Além de ter dois termos quadrados perfeitos positivos (a² e b²), qual condição <strong>obrigatória</strong> confirma um Trinômio Quadrado Perfeito (TQP)?',
        alts: [
          'O terceiro termo deve valer exatamente ±2 · √(a²) · √(b²) (isto é, ±2ab).',
          'O termo central deve ser igual a a + b.',
          'Todos os coeficientes devem ser pares.',
          'O termo central deve ser negativo.'
        ],
        correta: 0,
        res: 'O teste do termo central (2ab) é o que separa um TQP verdadeiro de um falso TQP!'
      },
      {
        id: 'm77-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 30,
        q: 'O trinômio <strong>x² + 5x + 9</strong> é um Trinômio Quadrado Perfeito?',
        alts: [
          'Sim, pois x² e 9 são quadrados perfeitos.',
          'Sim, e sua forma fatorada é (x + 3)².',
          'Não, pois o teste do meio dá 2·x·3 = 6x ≠ 5x.',
          'Não, pois 9 é ímpar.'
        ],
        correta: 2,
        res: 'Pontas quadradas não bastam! Como 2·x·3 = 6x e o meio é 5x, NÃO é TQP.'
      },
      {
        id: 'm77-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 30,
        q: 'Observe o fluxo abaixo. Qual é a forma fatorada de <strong>9x² − 30x + 25</strong>?',
        svg: mkFluxo('Teste do termo central de 9x² − 30x + 25 e fatoração em (3x − 5)²', 'DIAGNÓSTICO DE TQP', [
          ['RAÍZES', '3x  e  5'],
          ['TESTE 2ab', '2·3x·5 = 30x ✓'],
          ['FATORADO', '(3x − 5)²']
        ], 'Copie o sinal do termo central (−)'),
        alts: ['(3x + 5)²', '(3x − 5)²', '(3x + 5)(3x − 5)', '(9x − 5)²'],
        correta: 1,
        res: 'As raízes são 3x e 5, o teste 2·3x·5 = 30x fecha, e o sinal central é negativo ⇒ (3x − 5)².'
      },
      {
        id: 'm77-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 30,
        q: 'Em um TQP já verificado, de onde tiramos o <strong>sinal</strong> que vai dentro dos parênteses <strong>(a ± b)²</strong>?',
        alts: [
          'Do primeiro termo a².',
          'Do último termo b².',
          'Escolhemos sempre o sinal de mais.',
          'Do termo central (±2ab).'
        ],
        correta: 3,
        res: 'Se o meio é +2ab, fechamos (a + b)²; se é −2ab, fechamos (a − b)².'
      },
      {
        id: 'm77-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 30,
        q: 'Fatore o TQP <strong>x² + 12x + 36</strong>:',
        alts: ['(x + 6)²', '(x − 6)²', '(x + 6)(x − 6)', '(x + 12)²'],
        correta: 0,
        res: '√(x²) = x, √36 = 6 e 2·x·6 = 12x ✓ ⇒ (x + 6)².'
      },
      {
        id: 'm77-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 30,
        q: 'Qual dos trinômios abaixo <strong>NÃO</strong> pode ser um TQP apenas olhando os sinais das extremidades?',
        alts: ['x² + 4x + 4', '4a² − 12a + 9', 'x² + 6x − 9', 'm² − 2m + 1'],
        correta: 2,
        res: 'Em x² + 6x − 9, o termo 9 está com sinal NEGATIVO, impedindo que seja quadrado perfeito positivo.'
      },
      {
        id: 'm77-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 60,
        q: 'Qual valor positivo de <strong>k</strong> transforma <strong>4x² + kx + 49</strong> em um Trinômio Quadrado Perfeito?',
        alts: ['14', '28', '56', '196'],
        correta: 1,
        res: '√(4x²) = 2x e √49 = 7 ⇒ k = 2 · 2 · 7 = 28.'
      },
      {
        id: 'm77-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 60,
        q: 'Qual valor completa o TQP <strong>16a² − 24ab + ____</strong>?',
        alts: ['3b²', '6b²', '12b²', '9b²'],
        correta: 3,
        res: '√(16a²) = 4a. Como 2·(4a)·b′ = 24ab ⇒ 8b′ = 24b ⇒ b′ = 3b ⇒ (b′)² = 9b².'
      },
      {
        id: 'm77-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 60,
        q: 'A área de um quadrado é expressa pelo trinômio <strong>25y² + 20y + 4</strong>. Qual é a medida do lado desse quadrado?',
        alts: ['5y + 2', '5y − 2', '25y + 4', '10y + 2'],
        correta: 0,
        res: '25y² + 20y + 4 = (5y + 2)² (pois 2·5y·2 = 20y), logo o lado mede 5y + 2.'
      },
      {
        id: 'm77-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 60,
        q: 'Qual alternativa apresenta um <strong>verdadeiro</strong> Trinômio Quadrado Perfeito?',
        alts: ['x² + 10x + 16', 'a² + 6a + 12', '4x² − 4x + 1', 'y² − 8y − 16'],
        correta: 2,
        res: 'Em 4x² − 4x + 1: √(4x²) = 2x, √1 = 1 e 2·(2x)·1 = 4x ✓ ⇒ (2x − 1)².'
      },
      {
        id: 'm77-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 90,
        q: 'Calcule o valor numérico de <strong>x² − 14x + 49</strong> quando <strong>x = 107</strong>:',
        alts: ['1000', '10000', '10700', '12996'],
        correta: 1,
        res: 'Fatorando: (x − 7)² = (107 − 7)² = 100² = 10000!'
      },
      {
        id: 'm77-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 77–78', tempo: 90,
        q: 'Qual é o valor de <strong>k</strong> para que o trinômio <strong>x² + 16x + k</strong> seja um TQP?',
        alts: ['8', '16', '32', '64'],
        correta: 3,
        res: '2·x·b = 16x ⇒ b = 8 ⇒ k = b² = 8² = 64.'
      }
    ]
  };

  // 43) Módulo 79 — Trinômio do segundo grau
  window.CMAT_ARENA_BANCO['8ef-l05-mod-79'] = {
    titulo: 'Trinômio do segundo grau',
    referencia: 'Livro 5 • Grupo 5 • Módulo 79',
    moduloAnterior: 'Trinômio quadrado perfeito',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 77 e 78',
      titulo: 'O Essencial: Trinômio Quadrado Perfeito',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 77 e 78: Trinômio quadrado perfeito',
        'TQP', 'a² ± 2ab + b² = (a ± b)²',
        ['1. AS EXTREMIDADES', 'Dois quadrados perfeitos', 'Ambos sempre positivos'],
        ['2. TESTE DO MEIO', 'Confira ±2 · a · b', '2·3x·5 = 30x ✓'],
        ['3. CONTRAEXEMPLO', 'x² + 5x + 9 não é TQP', 'Pois 2·x·3 = 6x ≠ 5x'],
        ['4. SINAL DO ( )', 'Copia o sinal do meio', '9x²−30x+25 = (3x−5)²']
      ),
      pontos: [
        'Um trinômio só é quadrado perfeito (TQP) se tiver <strong>duas pontas quadradas positivas</strong> e o meio igual a <strong>±2ab</strong>.',
        'Cuidado com falsos TQPs: em <strong>x² + 5x + 9</strong>, o teste 2·x·3 = 6x não bate com 5x.',
        'Passou no teste? Copie o sinal do termo central: <strong>9x² − 30x + 25 = (3x − 5)²</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm79-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 30,
        q: 'No produto de Stevin <strong>(x + a)(x + b) = x² + Sx + P</strong>, quem é <strong>S</strong> e quem é <strong>P</strong>?',
        alts: ['S = a · b e P = a + b', 'S = a − b e P = a · b', 'S = a + b e P = a · b', 'S = 2ab e P = b²'],
        correta: 2,
        res: 'O coeficiente de x é a Soma (S = a + b) e o termo independente é o Produto (P = a · b).'
      },
      {
        id: 'm79-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 30,
        q: 'O trinômio <strong>x² + 7x + 12</strong> é um Trinômio Quadrado Perfeito?',
        alts: ['Não, pois 12 não é quadrado perfeito.', 'Sim, pois 7 é ímpar.', 'Sim, (x + 6)².', 'Sim, (x + 4)².'],
        correta: 0,
        res: '12 não tem raiz quadrada inteira, então não é TQP — fatoramos por Soma e Produto!'
      },
      {
        id: 'm79-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 30,
        q: 'Quais dois números inteiros têm <strong>soma +5</strong> e <strong>produto +6</strong>?',
        alts: ['+1 e +6', '−2 e −3', '+2 e −3', '+2 e +3'],
        correta: 3,
        res: '2 + 3 = 5 e 2 · 3 = 6.'
      },
      {
        id: 'm79-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 30,
        q: 'Se o produto <strong>P = a · b</strong> é <strong>positivo</strong> e a soma <strong>S = a + b</strong> é <strong>negativa</strong>, os números a e b são:',
        alts: ['Ambos positivos.', 'Ambos negativos.', 'De sinais opostos.', 'Um deles é zero.'],
        correta: 1,
        res: 'P > 0 garante mesmo sinal; S < 0 garante que ambos são negativos.'
      },
      {
        id: 'm79-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 30,
        q: 'Ao procurar dois números com <strong>soma S</strong> e <strong>produto P</strong>, por onde é mais rápido começar?',
        alts: [
          'Pelos pares de divisores do produto P.',
          'Testando frações aleatórias.',
          'Multiplicando S por P.',
          'Elevando S ao quadrado.'
        ],
        correta: 0,
        res: 'Há poucos pares inteiros que multiplicam P, mas infinitos pares que somam S; comece sempre por P!'
      },
      {
        id: 'm79-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 60,
        q: 'Quais dois números inteiros têm <strong>soma +2</strong> e <strong>produto −15</strong>?',
        alts: ['−5 e +3', '+15 e −1', '+5 e −3', '−5 e −3'],
        correta: 2,
        res: '5 + (−3) = +2 e 5 · (−3) = −15.'
      },
      {
        id: 'm79-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 60,
        q: 'Fatorando o TQP <strong>x² − 6x + 9</strong>, obtemos:',
        alts: ['(x + 3)²', '(x − 3)²', '(x + 3)(x − 3)', '(x − 9)(x + 1)'],
        correta: 1,
        res: 'Repare que até no TQP a regra vale: (−3) + (−3) = −6 e (−3)·(−3) = +9!'
      },
      {
        id: 'm79-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 77–78', tempo: 60,
        q: 'Quais dois números inteiros têm <strong>soma −7</strong> e <strong>produto +12</strong>?',
        alts: ['+3 e +4', '−6 e −2', '−12 e +1', '−3 e −4'],
        correta: 3,
        res: '(−3) + (−4) = −7 e (−3)·(−4) = +12.'
      }
    ],

    fechamento: [
      {
        id: 'm79-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 30,
        q: 'Na fatoração do trinômio <strong>x² + Sx + P = (x + a)(x + b)</strong>, qual relação os números a e b devem satisfazer?',
        alts: ['a + b = S e a · b = P.', 'a · b = S e a + b = P.', 'a − b = S e a ÷ b = P.', 'a² + b² = P.'],
        correta: 0,
        res: 'Desfazendo o produto de Stevin, procuramos dois números cuja soma seja S e cujo produto seja P.'
      },
      {
        id: 'm79-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 30,
        q: 'Fatore o trinômio <strong>x² + 2x − 15</strong>:',
        alts: ['(x − 5)(x + 3)', '(x + 5)(x + 3)', '(x + 5)(x − 3)', '(x − 5)(x − 3)'],
        correta: 2,
        res: 'S = +2 e P = −15 ⇒ números +5 e −3 ⇒ (x + 5)(x − 3).'
      },
      {
        id: 'm79-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 30,
        q: 'Na leitura rápida de sinais de <strong>x² + Sx + P</strong>, quando <strong>P &lt; 0</strong> sabemos imediatamente que:',
        alts: [
          'Os dois números são positivos.',
          'Os dois números têm sinais opostos (um + e um −).',
          'Os dois números são negativos.',
          'Os dois números são iguais.'
        ],
        correta: 1,
        res: 'Produto negativo só existe quando multiplicamos sinais contrários.'
      },
      {
        id: 'm79-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 30,
        q: 'Observe o painel de Soma e Produto abaixo. Qual é a forma fatorada de <strong>x² − 5x + 6</strong>?',
        svg: mkCards('Painel com Soma −5 e Produto +6 para fatorar x² − 5x + 6', 'CAÇA À SOMA E PRODUTO', [
          { t: 'SOMA (S)', v: '−5', bg: '#eff6ff', bd: '#93c5fd', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'PRODUTO (P)', v: '+6', bg: '#ecfdf5', bd: '#6ee7b7', tc: '#065f46', vc: '#059669' },
          { t: 'SINAIS', v: '(−) e (−)', bg: '#fffbeb', bd: '#fcd34d', tc: '#92400e', vc: '#d97706', fs: 13 }
        ], 'Quais números somam −5 e multiplicam +6?'),
        alts: ['(x − 1)(x − 6)', '(x + 2)(x + 3)', '(x − 2)(x + 3)', '(x − 2)(x − 3)'],
        correta: 3,
        res: 'Ambos negativos: (−2) + (−3) = −5 e (−2)·(−3) = +6 ⇒ (x − 2)(x − 3).'
      },
      {
        id: 'm79-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 30,
        q: 'Se <strong>x² + Sx + P</strong> tem <strong>P &gt; 0</strong> e <strong>S &gt; 0</strong>, quais são os sinais de a e b em (x + a)(x + b)?',
        alts: ['Ambos positivos.', 'Ambos negativos.', 'Um positivo e um negativo.', 'Impossível determinar.'],
        correta: 0,
        res: 'P > 0 indica mesmo sinal e S > 0 confirma que ambos são positivos.'
      },
      {
        id: 'm79-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 30,
        q: 'Fatore o trinômio <strong>x² + 8x + 15</strong>:',
        alts: ['(x + 1)(x + 15)', '(x − 3)(x − 5)', '(x + 3)(x + 5)', '(x + 3)(x − 5)'],
        correta: 2,
        res: '3 + 5 = 8 e 3 · 5 = 15 ⇒ (x + 3)(x + 5).'
      },
      {
        id: 'm79-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 60,
        q: 'Fatore o trinômio <strong>x² − 3x − 18</strong>:',
        alts: ['(x + 6)(x − 3)', '(x − 6)(x + 3)', '(x − 9)(x + 2)', '(x − 6)(x − 3)'],
        correta: 1,
        res: 'P = −18 (sinais opostos) e S = −3 (maior módulo negativo): −6 e +3 ⇒ (x − 6)(x + 3).'
      },
      {
        id: 'm79-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 60,
        q: 'No trinômio <strong>x² − 4x − 21</strong>, já que P &lt; 0 e S &lt; 0, o número de <strong>maior valor absoluto</strong> (módulo) é:',
        alts: ['Positivo.', 'Igual a zero.', 'Igual ao menor.', 'Negativo.'],
        correta: 3,
        res: 'Na soma de sinais opostos, vence o sinal do maior módulo: aqui −7 e +3 (|−7| > |+3|).'
      },
      {
        id: 'm79-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 60,
        q: 'Fatore o trinômio <strong>y² − 11y + 24</strong>:',
        alts: ['(y − 3)(y − 8)', '(y − 4)(y − 6)', '(y + 3)(y + 8)', '(y − 12)(y + 1)'],
        correta: 0,
        res: '(−3) + (−8) = −11 e (−3)·(−8) = +24 ⇒ (y − 3)(y − 8).'
      },
      {
        id: 'm79-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 60,
        q: 'Quando a área de um retângulo é <strong>x² + 9x + 20</strong> e um dos lados mede <strong>(x + 4)</strong>, quanto mede o outro lado?',
        alts: ['x + 4', 'x + 16', 'x + 5', 'x − 5'],
        correta: 2,
        res: 'x² + 9x + 20 = (x + 4)(x + 5), pois 4 + 5 = 9 e 4·5 = 20.'
      },
      {
        id: 'm79-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 90,
        q: 'Fatore o trinômio com duas variáveis <strong>x² + 5xy − 14y²</strong>:',
        alts: ['(x − 7y)(x + 2y)', '(x + 7y)(x − 2y)', '(x + 7y)(x + 2y)', '(x + 14y)(x − y)'],
        correta: 1,
        res: 'Buscamos soma +5 e produto −14: +7 e −2 ⇒ (x + 7y)(x − 2y).'
      },
      {
        id: 'm79-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 79', tempo: 90,
        q: 'O trinômio <strong>x² + x + 1</strong> pode ser fatorado como <strong>(x + a)(x + b)</strong> com <strong>a</strong> e <strong>b</strong> inteiros?',
        alts: [
          'Sim, com a = 1 e b = 1.',
          'Sim, com a = 1 e b = 0.',
          'Sim, com a = −1 e b = −1.',
          'Não, pois nenhum par de divisores inteiros de +1 soma +1.'
        ],
        correta: 3,
        res: 'Os únicos pares inteiros com P = +1 são (1, 1) (soma 2) e (−1, −1) (soma −2).'
      }
    ]
  };

  // 44) Módulos 80 e 81 — Fatoração e equações
  window.CMAT_ARENA_BANCO['8ef-l05-mod-80-81'] = {
    titulo: 'Fatoração e equações',
    referencia: 'Livro 5 • Grupo 5 • Módulos 80 e 81',
    moduloAnterior: 'Trinômio do segundo grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 79',
      titulo: 'O Essencial: Trinômio do Segundo Grau',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 79: Trinômio do segundo grau',
        'x² + Sx + P', 'Soma e Produto',
        ['1. FATORAÇÃO', 'Desfaz o produto de Stevin', '(x + a)(x + b)'],
        ['2. RELAÇÕES', 'a + b = S (meio)', 'a · b = P (ponta)'],
        ['3. SINAIS DE P', 'P &gt; 0: mesmo sinal', 'P &lt; 0: sinais opostos'],
        ['4. EXEMPLO-CHAVE', 'x² + 2x − 15', '(x + 5)(x − 3)']
      ),
      pontos: [
        'Para fatorar <strong>x² + Sx + P</strong>, procure dois números que somem <strong>S</strong> e multipliquem <strong>P</strong>.',
        'Comece sempre pelos divisores de <strong>P</strong>: se P &gt; 0, mesmo sinal; se P &lt; 0, sinais opostos.',
        'Exemplo: em <strong>x² − 5x + 6</strong>, P = +6 e S = −5 ⇒ <strong>(x − 2)(x − 3)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm80-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 30,
        q: 'Se o produto de dois números reais <strong>A · B</strong> é igual a <strong>zero</strong>, o que podemos concluir?',
        alts: [
          'Ambos precisam ser negativos.',
          'Pelo menos um dos fatores (A ou B) é zero.',
          'A deve ser igual a 1.',
          'A soma A + B é zero.'
        ],
        correta: 1,
        res: 'É a propriedade do produto nulo: A · B = 0 ⇔ A = 0 ou B = 0.'
      },
      {
        id: 'm80-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 30,
        q: 'Fatorando o trinômio <strong>x² − 5x + 6</strong>, obtemos:',
        alts: ['(x − 2)(x − 3)', '(x + 2)(x + 3)', '(x − 6)(x + 1)', '(x − 2)(x + 3)'],
        correta: 0,
        res: 'Soma −5 e produto +6 ⇒ −2 e −3 ⇒ (x − 2)(x − 3).'
      },
      {
        id: 'm80-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 30,
        q: 'Qual é o valor de <strong>x</strong> que zera o binômio <strong>x − 7</strong>?',
        alts: ['−7', '0', '+7', '1'],
        correta: 2,
        res: 'x − 7 = 0 ⇒ x = 7.'
      },
      {
        id: 'm80-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 30,
        q: 'Na equação <strong>x(x − 4) = 0</strong>, quais valores de x tornam o produto nulo?',
        alts: ['Apenas x = 4.', 'Apenas x = 0.', 'x = 0 e x = −4.', 'x = 0 e x = 4.'],
        correta: 3,
        res: 'Ou o 1º fator zera (x = 0), ou o 2º fator zera (x − 4 = 0 ⇒ x = 4).'
      },
      {
        id: 'm80-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 30,
        q: 'Fatorando <strong>x² − 25</strong>, obtemos:',
        alts: ['(x + 5)(x − 5)', '(x − 5)²', '(x + 25)(x − 1)', 'x(x − 25)'],
        correta: 0,
        res: 'Diferença de quadrados: x² − 5² = (x + 5)(x − 5).'
      },
      {
        id: 'm80-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 60,
        q: 'Qual valor de <strong>x</strong> zera o fator <strong>(x + 9)</strong>?',
        alts: ['+9', '0', '−9', '−1'],
        correta: 2,
        res: 'x + 9 = 0 ⇒ x = −9.'
      },
      {
        id: 'm80-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 60,
        q: 'Para aplicar a propriedade do produto nulo, qual número precisa estar <strong>sozinho</strong> em um dos lados da equação?',
        alts: ['O número 1.', 'O número 0.', 'O número −1.', 'Qualquer número inteiro.'],
        correta: 1,
        res: 'Só vale afirmar A = 0 ou B = 0 quando o produto é igual a ZERO (A · B = 1 não obriga A = 1!).'
      },
      {
        id: 'm80-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 79', tempo: 60,
        q: 'Qual é o primeiro passo para resolver <strong>x² = 7x</strong> usando fatoração?',
        alts: [
          'Dividir ambos os lados por x.',
          'Elevar ambos os lados ao quadrado.',
          'Somar 7 aos dois lados.',
          'Passar 7x para o 1º membro para zerar a equação: x² − 7x = 0.'
        ],
        correta: 3,
        res: 'Zerar um dos lados preserva todas as raízes; dividir por x apagaria a raiz x = 0!'
      }
    ],

    fechamento: [
      {
        id: 'm80-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 30,
        q: 'Qual propriedade fundamenta a resolução de equações polinomiais por fatoração?',
        alts: [
          'A · B = 0 ⇔ A = 0 ou B = 0 (produto nulo).',
          'A · B = 1 ⇔ A = 1 ou B = 1.',
          'A + B = 0 ⇔ A = 0 e B = 0.',
          'A · B = A + B.'
        ],
        correta: 0,
        res: 'Um produto de números reais só é zero quando pelo menos um dos seus fatores é zero.'
      },
      {
        id: 'm80-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 30,
        q: 'Qual é o conjunto solução em ℝ da equação <strong>x² − 5x + 6 = 0</strong>?',
        alts: ['S = {−2, −3}', 'S = {2, 3}', 'S = {−2, 3}', 'S = {1, 6}'],
        correta: 1,
        res: '(x − 2)(x − 3) = 0 ⇒ x = 2 ou x = 3 ⇒ S = {2, 3}.'
      },
      {
        id: 'm80-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 30,
        q: 'Por que <strong>NUNCA</strong> devemos dividir os dois lados de <strong>x² = 7x</strong> por <strong>x</strong> para resolver a equação?',
        alts: [
          'Porque x não pode ser positivo.',
          'Porque dá resultado imaginário.',
          'Porque perdemos a raiz x = 0.',
          'Porque o resultado vira x = −7.'
        ],
        correta: 2,
        res: 'O correto é x² − 7x = 0 ⇒ x(x − 7) = 0 ⇒ S = {0, 7}. Dividir por x perde o zero!'
      },
      {
        id: 'm80-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 30,
        q: 'Observe as raízes destacadas no eixo abaixo para <strong>(x + 2)(x − 3) = 0</strong>. Qual é o conjunto solução?',
        svg: mkRetaPts('Reta numérica destacando as raízes r1 = −2 e r2 = +3', 'RAÍZES DE (x + 2)(x − 3) = 0', -4, 5, [
          { v: -2, lbl: 'r₁=−2', cor: '#2563eb' },
          { v: 3, lbl: 'r₂=+3', cor: '#059669' }
        ], 'Cada fator zerado gera uma raiz'),
        alts: ['S = {2, −3}', 'S = {2, 3}', 'S = {−2, −3}', 'S = {−2, 3}'],
        correta: 3,
        res: 'x + 2 = 0 ⇒ x = −2; x − 3 = 0 ⇒ x = 3. Logo S = {−2, 3}.'
      },
      {
        id: 'm80-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 30,
        q: 'Qual é o roteiro correto de <strong>3 passos</strong> para resolver uma equação polinomial por fatoração?',
        alts: [
          '1) Zerar um lado • 2) Fatorar • 3) Igualar cada fator a zero.',
          '1) Dividir por x • 2) Expandir • 3) Somar 1.',
          '1) Fatorar só a metade • 2) Ignorar os sinais • 3) Tirar raiz.',
          '1) Substituir x = 1 • 2) Isolar 0 • 3) Multiplicar tudo.'
        ],
        correta: 0,
        res: 'Zerar um dos lados é obrigatório antes de fatorar e aplicar o produto nulo.'
      },
      {
        id: 'm80-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 30,
        q: 'Resolva em ℝ a equação <strong>x² − 25 = 0</strong>:',
        alts: ['S = {5}', 'S = {−5}', 'S = {−5, 5}', 'S = {0, 25}'],
        correta: 2,
        res: '(x + 5)(x − 5) = 0 ⇒ x = −5 ou x = 5 ⇒ S = {−5, 5}.'
      },
      {
        id: 'm80-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 60,
        q: 'Qual é o conjunto solução de <strong>x² + 2x − 15 = 0</strong>?',
        alts: ['S = {5, −3}', 'S = {−5, 3}', 'S = {−5, −3}', 'S = {3, 5}'],
        correta: 1,
        res: '(x + 5)(x − 3) = 0 ⇒ x = −5 ou x = 3 ⇒ S = {−5, 3}.'
      },
      {
        id: 'm80-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 60,
        q: 'Em uma equação fatorada como <strong>(x − 1)(x + 4)(x − 7) = 0</strong>, quantas soluções reais ela possui?',
        alts: ['1 solução.', '2 soluções.', 'Nenhuma solução.', '3 soluções: −4, 1 e 7.'],
        correta: 3,
        res: 'A propriedade do produto nulo vale para qualquer quantidade de fatores: basta zerar cada um.'
      },
      {
        id: 'm80-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 60,
        q: 'Resolva em ℝ: <strong>3x² − 12x = 0</strong>.',
        alts: ['S = {0, 4}', 'S = {0, 3}', 'S = {−4, 4}', 'S = {4}'],
        correta: 0,
        res: 'Colocando 3x em evidência: 3x(x − 4) = 0 ⇒ x = 0 ou x = 4.'
      },
      {
        id: 'm80-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 60,
        q: 'A equação <strong>(x − 6)² = 0</strong> possui quantas raízes reais distintas?',
        alts: ['Nenhuma raiz.', 'Duas raízes opostas: −6 e 6.', 'Apenas uma raiz distinta: x = 6.', 'Infinitas raízes.'],
        correta: 2,
        res: '(x − 6)(x − 6) = 0 leva a x = 6 nos dois fatores (raiz dupla x = 6).'
      },
      {
        id: 'm80-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 90,
        q: 'Resolva a equação <strong>x² = 4x + 21</strong> usando fatoração:',
        alts: ['S = {−7, 3}', 'S = {−3, 7}', 'S = {3, 7}', 'S = {−7, −3}'],
        correta: 1,
        res: 'Zerando: x² − 4x − 21 = 0 ⇒ (x − 7)(x + 3) = 0 ⇒ S = {−3, 7}.'
      },
      {
        id: 'm80-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 80–81', tempo: 90,
        q: 'A equação <strong>x² + 9 = 0</strong> possui solução no conjunto dos números <strong>reais (ℝ)</strong>?',
        alts: [
          'Sim, S = {−3, 3}.',
          'Sim, S = {−9, 9}.',
          'Sim, S = {3}.',
          'Não, pois x² ≥ 0 para todo x ∈ ℝ, logo x² + 9 nunca se anula.'
        ],
        correta: 3,
        res: 'x² = −9 não tem solução real; além disso, soma de quadrados não se fatora em ℝ ⇒ S = ∅.'
      }
    ]
  };

  // 45) Módulos 82 e 83 — Fatoração combinada
  window.CMAT_ARENA_BANCO['8ef-l05-mod-82-83'] = {
    titulo: 'Fatoração combinada',
    referencia: 'Livro 5 • Grupo 5 • Módulos 82 e 83',
    moduloAnterior: 'Fatoração e equações',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 80 e 81',
      titulo: 'O Essencial: Fatoração e Equações',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 80 e 81: Fatoração e equações',
        'A · B = 0', 'Produto nulo em equações',
        ['1. PRODUTO NULO', 'Produto = 0 exige que', 'A = 0 ou B = 0'],
        ['2. ROTEIRO (3 PASSOS)', '1) Zerar um dos lados', '2) Fatorar  3) Zerar fatores'],
        ['3. ERRO PROIBIDO', 'Nunca divida por x!', 'Você perde a raiz x = 0'],
        ['4. EXEMPLO-CHAVE', 'x² − 5x + 6 = 0', '(x−2)(x−3)=0 ⇒ S = {2, 3}']
      ),
      pontos: [
        'Propriedade do produto nulo: <strong>A · B = 0 ⇔ A = 0 ou B = 0</strong>.',
        'Roteiro: <strong>zere um lado → fatore → iguale cada fator a zero</strong>.',
        'Em equações como <strong>x² = 7x</strong>, nunca divida por x; faça <strong>x(x − 7) = 0 ⇒ S = {0, 7}</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm82-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 30,
        q: 'Qual é o conjunto solução de <strong>(x − 1)(x + 5) = 0</strong>?',
        alts: ['S = {−1, 5}', 'S = {−1, −5}', 'S = {−5, 1}', 'S = {1, 5}'],
        correta: 2,
        res: 'x − 1 = 0 ⇒ x = 1; x + 5 = 0 ⇒ x = −5. Logo S = {−5, 1}.'
      },
      {
        id: 'm82-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 30,
        q: 'Ao analisar <strong>2x² − 18</strong>, qual é o primeiro caso de fatoração que devemos tentar?',
        alts: ['Fator comum em evidência (2).', 'Agrupamento de 4 termos.', 'Trinômio do 2º grau.', 'Produto de Stevin.'],
        correta: 0,
        res: 'A regra de ouro da fatoração é SEMPRE procurar primeiro um fator comum em evidência!'
      },
      {
        id: 'm82-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 30,
        q: 'Fatorando <strong>x² − 9</strong>, obtemos:',
        alts: ['(x − 3)²', '(x + 3)²', 'x(x − 9)', '(x + 3)(x − 3)'],
        correta: 3,
        res: 'Diferença de quadrados: (x + 3)(x − 3).'
      },
      {
        id: 'm82-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 30,
        q: 'A soma de quadrados <strong>x² + 4</strong> pode ser fatorada em ℝ?',
        alts: ['Sim, (x + 2)(x − 2).', 'Não, é irredutível em ℝ.', 'Sim, (x + 2)².', 'Sim, 2(x + 2).'],
        correta: 1,
        res: 'x² + 4 é soma de quadrados, logo é irredutível no conjunto dos reais.'
      },
      {
        id: 'm82-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 30,
        q: 'Colocando o fator comum 3 em evidência em <strong>3x² − 12x + 12</strong>, obtemos:',
        alts: ['3(x² − 4x + 4)', '3(x² − 12x + 4)', '3x(x − 4)', '3(x² − 4)'],
        correta: 0,
        res: 'Dividindo todos os termos por 3: 3(x² − 4x + 4). Depois ainda dá para fatorar o TQP!'
      },
      {
        id: 'm82-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 60,
        q: 'Na equação <strong>x² − 6x = 0</strong>, quais são as duas raízes?',
        alts: ['−6 e 6', '0 e −6', '0 e 6', '1 e 6'],
        correta: 2,
        res: 'x(x − 6) = 0 ⇒ x = 0 ou x = 6.'
      },
      {
        id: 'm82-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 60,
        q: 'Por que <strong>2(x² − 9)</strong> não é considerada uma fatoração <strong>completa</strong>?',
        alts: [
          'Porque 2 não é primo.',
          'Porque (x² − 9) ainda pode ser fatorado em (x + 3)(x − 3).',
          'Porque deveria ter 3 fatores iguais.',
          'Porque falta um termo central.'
        ],
        correta: 1,
        res: 'Fatorar completamente exige decompor até todos os fatores serem irredutíveis.'
      },
      {
        id: 'm82-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 80–81', tempo: 60,
        q: 'Qual é a forma fatorada do TQP <strong>x² − 4x + 4</strong>?',
        alts: ['(x + 2)²', '(x + 2)(x − 2)', '(x − 4)²', '(x − 2)²'],
        correta: 3,
        res: '√(x²) = x, √4 = 2 e 2·x·2 = 4x (sinal negativo) ⇒ (x − 2)².'
      }
    ],

    fechamento: [
      {
        id: 'm82-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 30,
        q: 'Na <strong>fatoração combinada</strong>, qual deve ser sempre a <strong>primeira tentativa</strong>?',
        alts: [
          'Colocar o fator comum em evidência.',
          'Testar Soma e Produto.',
          'Multiplicar tudo por 2.',
          'Tirar raiz quadrada do último termo.'
        ],
        correta: 0,
        res: 'Retirar o fator comum primeiro revela produtos notáveis que estavam escondidos!'
      },
      {
        id: 'm82-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 30,
        q: 'Observe a cadeia de fatoração abaixo. Qual é a forma <strong>completamente</strong> fatorada de <strong>2x² − 18</strong>?',
        svg: mkFluxo('Cadeia de fatoração de 2x² − 18: 2(x² − 9) até 2(x + 3)(x − 3)', 'FATORAÇÃO EM CADEIA', [
          ['1) COMUM', '2(x² − 9)'],
          ['2) DIF. QUAD.', 'x² − 9'],
          ['COMPLETA', '2(x+3)(x−3)']
        ], 'Não pare no meio do caminho!'),
        alts: ['2(x² − 9)', '2(x − 3)²', '2(x + 3)(x − 3)', '(2x + 6)(x − 3)'],
        correta: 2,
        res: 'Primeiro evidenciamos 2: 2(x² − 9); depois aplicamos diferença de quadrados: 2(x + 3)(x − 3).'
      },
      {
        id: 'm82-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 30,
        q: 'Fatore completamente o polinômio <strong>3x² − 12x + 12</strong>:',
        alts: ['3(x² − 4x + 4)', '3(x − 2)²', '3(x + 2)(x − 2)', '3(x + 2)²'],
        correta: 1,
        res: '3(x² − 4x + 4) = 3(x − 2)² (fator comum + TQP).'
      },
      {
        id: 'm82-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 30,
        q: 'Na fatoração de <strong>x⁴ − 16</strong>, após a 1ª etapa obtemos <strong>(x² + 4)(x² − 4)</strong>. Qual dos dois fatores ainda pode ser fatorado em ℝ?',
        alts: [
          'Apenas x² + 4.',
          'Ambos os fatores.',
          'Nenhum dos dois.',
          'Apenas x² − 4 (que abre em (x + 2)(x − 2)).'
        ],
        correta: 3,
        res: 'x² + 4 é soma de quadrados (irredutível em ℝ), mas x² − 4 ainda é diferença de quadrados!'
      },
      {
        id: 'm82-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 30,
        q: 'Quando sabemos que uma <strong>fatoração combinada terminou</strong>?',
        alts: [
          'Quando nenhum fator restante pode mais ser fatorado (todos irredutíveis).',
          'Sempre após o primeiro parêntese.',
          'Quando obtemos exatamente 2 termos.',
          'Quando desaparece a letra x.'
        ],
        correta: 0,
        res: 'Uma fatoração só está completa quando todos os fatores são polinômios irredutíveis.'
      },
      {
        id: 'm82-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 30,
        q: 'Qual é a forma completamente fatorada de <strong>x⁴ − 16</strong>?',
        alts: [
          '(x² − 4)²',
          '(x + 2)²(x − 2)²',
          '(x² + 4)(x + 2)(x − 2)',
          '(x² + 4)(x² − 4)'
        ],
        correta: 2,
        res: 'x⁴ − 16 = (x² + 4)(x² − 4) = (x² + 4)(x + 2)(x − 2).'
      },
      {
        id: 'm82-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 60,
        q: 'Fatore completamente: <strong>5a³ − 5a</strong>.',
        alts: ['5a(a² − 1)', '5a(a + 1)(a − 1)', '5a(a − 1)²', '5(a³ − a)'],
        correta: 1,
        res: 'Evidenciamos 5a → 5a(a² − 1); depois abrimos a diferença de quadrados → 5a(a + 1)(a − 1).'
      },
      {
        id: 'm82-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 60,
        q: 'Fatore completamente o trinômio <strong>2x² + 10x + 12</strong>:',
        alts: ['2(x² + 5x + 6)', '2(x + 1)(x + 6)', '2(x − 2)(x − 3)', '2(x + 2)(x + 3)'],
        correta: 3,
        res: 'Fator comum 2 → 2(x² + 5x + 6); Soma e Produto (2 e 3) → 2(x + 2)(x + 3).'
      },
      {
        id: 'm82-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 60,
        q: 'Quais dois casos de fatoração foram combinados em <strong>4x²y − 4y = 4y(x + 1)(x − 1)</strong>?',
        alts: [
          'Fator comum em evidência + diferença de quadrados.',
          'Agrupamento + TQP.',
          'TQP + Soma e Produto.',
          'Apenas agrupamento.'
        ],
        correta: 0,
        res: 'Primeiro retiramos 4y (fator comum), depois fatoramos x² − 1 (diferença de quadrados).'
      },
      {
        id: 'm82-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 60,
        q: 'Se um estudante fatorou <strong>x⁴ − 1</strong> e parou em <strong>(x² + 1)(x² − 1)</strong>, qual etapa faltou?',
        alts: [
          'Evidenciar o número 4.',
          'Abrir x² + 1 como (x + 1)².',
          'Abrir x² − 1 como (x + 1)(x − 1).',
          'Nada — já estava completa.'
        ],
        correta: 2,
        res: 'A forma completa é (x² + 1)(x + 1)(x − 1).'
      },
      {
        id: 'm82-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 90,
        q: 'Fatore completamente o polinômio <strong>a³ − a² − 4a + 4</strong>:',
        alts: ['(a − 1)(a² − 4)', '(a − 1)(a + 2)(a − 2)', '(a + 1)(a + 2)(a − 2)', '(a − 1)(a − 2)²'],
        correta: 1,
        res: 'Agrupamento: a²(a − 1) − 4(a − 1) = (a − 1)(a² − 4); diferença de quadrados: (a − 1)(a + 2)(a − 2).'
      },
      {
        id: 'm82-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 82–83', tempo: 90,
        q: 'Quantos <strong>fatores polinomiais irredutíveis</strong> (com variáveis) existem na fatoração completa de <strong>x³ − x</strong> em ℝ?',
        alts: [
          'Apenas 1 fator.',
          '2 fatores.',
          '4 fatores.',
          '3 fatores: x, (x + 1) e (x − 1).'
        ],
        correta: 3,
        res: 'x³ − x = x(x² − 1) = x(x + 1)(x − 1): são exatamente 3 fatores do 1º grau!'
      }
    ]
  };

  // =========================================================================
  // LIVRO 5 • CAPÍTULO 13 — OPERAÇÕES COM FRAÇÕES ALGÉBRICAS (Módulos 84–88)
  // =========================================================================

  // 46) Módulos 84 e 85 (OPENER — apenas fechamento, 12q)
  window.CMAT_ARENA_BANCO['8ef-l05-mod-84-85'] = {
    titulo: 'Frações algébricas – Simplificação de fração algébrica',
    referencia: 'Livro 5 • Grupo 5 • Módulos 84 e 85',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm84-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 30,
        q: 'O que define uma <strong>fração algébrica</strong>?',
        alts: [
          'É uma fração que possui pelo menos uma variável (letra) no denominador.',
          'É qualquer fração com número negativo.',
          'É uma fração cujo numerador é zero.',
          'É uma fração escrita apenas em forma decimal.'
        ],
        correta: 0,
        res: 'A presença de variável no denominador é o que caracteriza a fração algébrica e exige condição de existência.'
      },
      {
        id: 'm84-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 30,
        q: 'Por que precisamos indicar a <strong>condição de existência (C.E.)</strong> em uma fração algébrica?',
        alts: [
          'Para garantir que o numerador nunca seja negativo.',
          'Para deixar o denominador sempre igual a 1.',
          'Porque não existe divisão por zero nos números reais.',
          'Apenas para facilitar a soma de coeficientes.'
        ],
        correta: 2,
        res: 'Todo valor que zera o denominador deve ser excluído da C.E., pois dividir por zero é indefinido em ℝ.'
      },
      {
        id: 'm84-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 30,
        q: 'Qual é a condição de existência da fração <strong>' + F('x + 3', 'x − 5') + '</strong>?',
        alts: ['x ≠ −3', 'x ≠ 5', 'x ≠ −5', 'x ≠ 0'],
        correta: 1,
        res: 'Exigimos denominador diferente de zero: x − 5 ≠ 0 ⇒ x ≠ 5.'
      },
      {
        id: 'm84-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 30,
        q: 'Na simplificação de frações algébricas, o que é <strong>permitido cancelar</strong> entre numerador e denominador?',
        alts: [
          'Parcelas de uma soma (como x em (x + 2)/x).',
          'Qualquer número par.',
          'Expoentes aleatórios.',
          'Apenas fatores multiplicativos comuns (depois de fatorar!).'
        ],
        correta: 3,
        res: 'Regra de ouro: fatore primeiro, cancele depois! Nunca corte parcelas soltas de uma soma ou subtração.'
      },
      {
        id: 'm84-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 30,
        q: 'Simplificando <strong>' + F('x² − 9', 'x + 3') + '</strong> (para x ≠ −3), obtemos:',
        alts: ['x − 3', 'x + 3', 'x − 9', 'x² − 3'],
        correta: 0,
        res: 'Fatorando o numerador: (x + 3)(x − 3)/(x + 3). Cancelando (x + 3), resta x − 3.'
      },
      {
        id: 'm84-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 30,
        q: 'Observe a reta da C.E. de <strong>' + F('x − 2', 'x² − 4') + '</strong>. As bolinhas <strong>abertas</strong> indicam que:',
        svg: mkRetaPts('Reta numérica com bolinhas abertas em −2 e +2 excluindo esses valores da condição de existência', 'C.E. DE x² − 4 ≠ 0', -4, 4, [
          { v: -2, lbl: 'x≠−2', aberto: true },
          { v: 2, lbl: 'x≠+2', aberto: true }
        ], 'Valores proibidos no denominador original'),
        alts: [
          '−2 e +2 são as únicas soluções.',
          'A fração não existe para x = 0.',
          'x ≠ −2 e x ≠ 2 (valores proibidos).',
          'Apenas x = 2 é proibido.'
        ],
        correta: 2,
        res: 'Mesmo após simplificar, a C.E. vem do denominador original: x² − 4 ≠ 0 ⇒ x ≠ −2 e x ≠ 2.'
      },
      {
        id: 'm84-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 60,
        q: 'Simplifique <strong>' + F('x² − 4x + 4', 'x² − 4') + '</strong> (para x ≠ −2 e x ≠ 2):',
        alts: [
          F('x + 2', 'x − 2'),
          F('x − 2', 'x + 2'),
          F('−4x', '−4'),
          '1'
        ],
        correta: 1,
        res: 'Numerador (TQP): (x − 2)². Denominador: (x + 2)(x − 2). Cancelando (x − 2), resta (x − 2)/(x + 2).'
      },
      {
        id: 'm84-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 60,
        q: 'Um aluno simplificou <strong>' + F('x + 5', 'x') + '</strong> cortando o <strong>x</strong> e escreveu <strong>5</strong>. Por que está errado?',
        alts: [
          'Deveria ter escrito 6.',
          'Deveria ter escrito 5x.',
          'Deveria ter escrito 0.',
          'Porque x no numerador é uma parcela de soma, não um fator multiplicativo.'
        ],
        correta: 3,
        res: 'Teste com x = 1: (1 + 5)/1 = 6 ≠ 5! Não se cancela parcela de soma.'
      },
      {
        id: 'm84-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 60,
        q: 'Simplifique a fração de monômios <strong>' + F('12a³b²', '18ab⁴') + '</strong> (a ≠ 0, b ≠ 0):',
        alts: [
          F('2a²', '3b²'),
          F('3a²', '2b²'),
          F('2a³', '3b²'),
          F('2a', '3b')
        ],
        correta: 0,
        res: '12/18 = 2/3; a³/a = a²; b²/b⁴ = 1/b². Resultado: 2a²/(3b²).'
      },
      {
        id: 'm84-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 60,
        q: 'A condição de existência deve ser determinada a partir do denominador:',
        alts: [
          'Apenas depois de simplificar.',
          'Apenas olhando o numerador.',
          'Original (antes de qualquer cancelamento).',
          'Apenas quando x for negativo.'
        ],
        correta: 2,
        res: 'Se cancelar primeiro, você pode esconder uma restrição (como x ≠ 2 em (x² − 4)/(x − 2)).'
      },
      {
        id: 'm84-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 90,
        q: 'Simplifique <strong>' + F('x² + 5x + 6', 'x² − 4') + '</strong> (para x ≠ ±2):',
        alts: [
          F('x + 3', 'x + 2'),
          F('x + 3', 'x − 2'),
          F('x − 3', 'x − 2'),
          F('x + 2', 'x − 2')
        ],
        correta: 1,
        res: 'Numerador: (x + 2)(x + 3). Denominador: (x + 2)(x − 2). Cancelando (x + 2): (x + 3)/(x − 2).'
      },
      {
        id: 'm84-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 84–85', tempo: 90,
        q: 'Para quais valores reais de <strong>x</strong> a fração <strong>' + F('x − 1', 'x² + 1') + '</strong> está definida?',
        alts: [
          'Apenas para x ≠ 1.',
          'Apenas para x ≠ −1.',
          'Apenas para x ≠ −1 e x ≠ 1.',
          'Para todo número real x (x ∈ ℝ), pois x² + 1 nunca é zero.'
        ],
        correta: 3,
        res: 'Como x² ≥ 0 para todo x ∈ ℝ, temos x² + 1 ≥ 1 > 0; logo o denominador nunca se anula!'
      }
    ]
  };

  // 47) Módulos 86 a 88 — MMC de polinômios – Adição e subtração de frações algébricas
  window.CMAT_ARENA_BANCO['8ef-l05-mod-86-88'] = {
    titulo: 'Mínimo múltiplo comum de polinômios – Adição e subtração de frações algébricas',
    referencia: 'Livro 5 • Grupo 5 • Módulos 86 a 88',
    moduloAnterior: 'Frações algébricas – Simplificação de fração algébrica',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 84 e 85',
      titulo: 'O Essencial: Frações Algébricas e Simplificação',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 84 e 85: Frações algébricas e simplificação',
        'Frações Algébricas', 'C.E. e Simplificação',
        ['1. DEFINIÇÃO', 'Variável no denominador', 'Ex.: (x + 3) / (x − 5)'],
        ['2. CONDIÇÃO (C.E.)', 'Denominador original ≠ 0', 'x − 5 ≠ 0 ⇒ x ≠ 5'],
        ['3. REGRA DE OURO', 'Fatore antes de cancelar', 'Nunca corte parcela solta'],
        ['4. EXEMPLO-CHAVE', '(x² − 9) / (x + 3)', '= (x+3)(x−3)/(x+3) = x−3']
      ),
      pontos: [
        'Antes de simplificar, determine a <strong>Condição de Existência (C.E.)</strong>: denominador original ≠ 0.',
        '<strong>Fatore primeiro, cancele depois</strong> — só fatores multiplicativos comuns podem ser simplificados.',
        'Exemplo: <strong>' + F('x² − 4x + 4', 'x² − 4') + ' = ' + F('(x − 2)²', '(x + 2)(x − 2)') + ' = ' + F('x − 2', 'x + 2') + '</strong> (x ≠ ±2).'
      ]
    },

    abertura: [
      {
        id: 'm86-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 30,
        q: 'Qual é o primeiro passo para somar duas frações com <strong>denominadores diferentes</strong>?',
        alts: [
          'Somar numeradores e denominadores.',
          'Reduzi-las ao mesmo denominador (MMC).',
          'Cancelar as letras iguais.',
          'Multiplicar os numeradores por zero.'
        ],
        correta: 1,
        res: 'Só podemos somar ou subtrair frações quando elas estão reduzidas ao mesmo denominador.'
      },
      {
        id: 'm86-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 30,
        q: 'Qual é a condição de existência da fração <strong>' + F('5', '2x') + '</strong>?',
        alts: ['x ≠ 0', 'x ≠ 2', 'x ≠ 5', 'x ≠ −2'],
        correta: 0,
        res: '2x ≠ 0 ⇒ x ≠ 0.'
      },
      {
        id: 'm86-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 30,
        q: 'Para calcular o <strong>MMC</strong> de dois números fatorados, escolhemos os fatores comuns e não comuns com o:',
        alts: ['Menor expoente.', 'Expoente igual a zero.', 'Maior expoente.', 'Dobro do expoente.'],
        correta: 2,
        res: 'MMC = comuns e não comuns com MAIOR expoente (enquanto o MDC usa só comuns com menor).'
      },
      {
        id: 'm86-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 30,
        q: 'Qual é o <strong>MMC(4, 6)</strong>?',
        alts: ['2', '24', '10', '12'],
        correta: 3,
        res: '4 = 2² e 6 = 2·3 ⇒ MMC = 2² · 3 = 12.'
      },
      {
        id: 'm86-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 30,
        q: 'Quando somamos duas frações algébricas de <strong>mesmo denominador</strong>, como ' + F('a', 'x') + ' + ' + F('b', 'x') + ', obtemos:',
        alts: [
          F('a + b', 'x'),
          F('a + b', '2x'),
          F('ab', 'x'),
          F('a + b', 'x²')
        ],
        correta: 0,
        res: 'Mantemos o denominador comum x e somamos apenas os numeradores: (a + b)/x.'
      },
      {
        id: 'm86-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 60,
        q: 'Simplificando a fração <strong>' + F('x² − 1', 'x + 1') + '</strong> (x ≠ −1), obtemos:',
        alts: ['x + 1', '1', 'x − 1', 'x²'],
        correta: 2,
        res: '(x + 1)(x − 1)/(x + 1) = x − 1.'
      },
      {
        id: 'm86-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 60,
        q: 'O que acontece quando há um <strong>sinal de menos (−)</strong> antes de uma fração cujo numerador é um binômio, como <strong>−' + F('x − 3', '2') + '</strong>?',
        alts: [
          'Inverte apenas o sinal do x.',
          'Inverte o sinal de TODOS os termos do numerador (use parênteses!).',
          'Não altera nenhum sinal.',
          'Inverte apenas o denominador.'
        ],
        correta: 1,
        res: '−(x − 3) = −x + 3! Usar parênteses evita o erro de sinal mais comum em frações algébricas.'
      },
      {
        id: 'm86-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 84–85', tempo: 60,
        q: 'Qual é o <strong>MDC(x², x)</strong> e qual é o <strong>MMC(x², x)</strong>?',
        alts: [
          'MDC = x² e MMC = x',
          'MDC = x e MMC = x³',
          'MDC = 1 e MMC = x²',
          'MDC = x e MMC = x²'
        ],
        correta: 3,
        res: 'Menor expoente para MDC (x¹ = x) e maior expoente para MMC (x²).'
      }
    ],

    fechamento: [
      {
        id: 'm86-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 30,
        q: 'Como calculamos o <strong>MMC de polinômios</strong>?',
        alts: [
          'Fatoramos cada polinômio e multiplicamos todos os fatores (comuns e não comuns) com o maior expoente.',
          'Somamos todos os polinômios.',
          'Pegamos apenas os fatores comuns com o menor expoente.',
          'Eliminamos as variáveis e fazemos MMC só dos números.'
        ],
        correta: 0,
        res: 'A regra do MMC é idêntica à dos números inteiros: fatores comuns e não comuns elevados ao maior expoente.'
      },
      {
        id: 'm86-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 30,
        q: 'Qual é o <strong>MMC(4x², 6xy)</strong>?',
        alts: ['2x', '24x³y', '12x²y', '12xy'],
        correta: 2,
        res: 'MMC(4, 6) = 12; maior expoente de x é x²; y aparece como y¹ ⇒ 12x²y.'
      },
      {
        id: 'm86-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 30,
        q: 'Observe o fluxo abaixo. Qual é o resultado de <strong>' + F('3', 'x') + ' + ' + F('5', '2x') + '</strong> (para x ≠ 0)?',
        svg: mkFluxo('Fluxo de soma 3/x + 5/(2x) com MMC 2x resultando em 11/(2x)', 'SOMA COM MMC: 3/x + 5/(2x)', [
          ['1) MMC', 'MMC = 2x'],
          ['2) AJUSTE', '(6 + 5) / 2x'],
          ['RESULTADO', '11 / (2x)']
        ], 'Divide pelo de baixo, multiplica pelo de cima'),
        alts: [
          F('8', '3x'),
          F('11', '2x'),
          F('8', '2x'),
          F('11', 'x')
        ],
        correta: 1,
        res: 'MMC(x, 2x) = 2x. Ajustando: (2·3 + 1·5)/(2x) = (6 + 5)/(2x) = 11/(2x).'
      },
      {
        id: 'm86-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 30,
        q: 'Qual é o <strong>MMC</strong> dos polinômios <strong>(x² − 1)</strong> e <strong>(x + 1)</strong>?',
        alts: ['x + 1', '(x + 1)²(x − 1)', 'x³ + 1', 'x² − 1'],
        correta: 3,
        res: 'Como x² − 1 = (x + 1)(x − 1) já contém o fator (x + 1), o MMC é (x + 1)(x − 1) = x² − 1.'
      },
      {
        id: 'm86-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 30,
        q: 'Se dois polinômios <strong>não possuem nenhum fator comum</strong> (como x e x + 1), qual é o MMC deles?',
        alts: [
          'O produto deles: x(x + 1).',
          'A soma deles: 2x + 1.',
          'Sempre igual a 1.',
          'Sempre igual a 0.'
        ],
        correta: 0,
        res: 'Polinômios primos entre si têm MMC igual ao próprio produto: MMC(x, x + 1) = x(x + 1).'
      },
      {
        id: 'm86-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 30,
        q: 'Calcule a soma <strong>' + F('2', 'x') + ' + ' + F('3', 'x + 1') + '</strong> (x ≠ 0, x ≠ −1):',
        alts: [
          F('5', '2x + 1'),
          F('5x + 1', 'x(x + 1)'),
          F('5x + 2', 'x(x + 1)'),
          F('6', 'x(x + 1)')
        ],
        correta: 2,
        res: 'MMC = x(x + 1) ⇒ [2(x + 1) + 3x] / [x(x + 1)] = (2x + 2 + 3x) / [x(x + 1)] = (5x + 2) / [x(x + 1)].'
      },
      {
        id: 'm86-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 60,
        q: 'Calcule a subtração <strong>' + F('5', '3a') + ' − ' + F('1', '2a') + '</strong> (a ≠ 0):',
        alts: [
          F('4', 'a'),
          F('7', '6a'),
          F('13', '6a'),
          F('4', '6a')
        ],
        correta: 1,
        res: 'MMC(3a, 2a) = 6a ⇒ (2·5 − 3·1)/(6a) = (10 − 3)/(6a) = 7/(6a).'
      },
      {
        id: 'm86-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 60,
        q: 'Em <strong>' + F('3x + 2', 'x') + ' − ' + F('x − 4', 'x') + '</strong>, qual cuidado evita errar o sinal do termo <strong>4</strong>?',
        alts: [
          'Somar 2 e −4.',
          'Trocar o denominador para x².',
          'Multiplicar os numeradores.',
          'Escrever −(x − 4) = −x + 4, resultando em (2x + 6)/x.'
        ],
        correta: 3,
        res: '(3x + 2) − (x − 4) = 3x + 2 − x + 4 = 2x + 6 ⇒ (2x + 6)/x.'
      },
      {
        id: 'm86-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 60,
        q: 'Calcule e simplifique <strong>' + F('1', 'x − 1') + ' + ' + F('1', 'x + 1') + '</strong> (x ≠ ±1):',
        alts: [
          F('2x', 'x² − 1'),
          F('2', 'x² − 1'),
          F('2', '2x'),
          F('2x + 2', 'x² − 1')
        ],
        correta: 0,
        res: 'MMC = (x − 1)(x + 1) = x² − 1 ⇒ [(x + 1) + (x − 1)] / (x² − 1) = 2x / (x² − 1).'
      },
      {
        id: 'm86-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 60,
        q: 'Qual é o <strong>MMC</strong> entre <strong>(x − 2)²</strong> e <strong>(x − 2)</strong>?',
        alts: ['x − 2', '(x − 2)³', '(x − 2)²', '2(x − 2)'],
        correta: 2,
        res: 'Entre potências da mesma base polinomial, o MMC pega o maior expoente: (x − 2)².'
      },
      {
        id: 'm86-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 90,
        q: 'Efetue a subtração <strong>' + F('2x', 'x² − 9') + ' − ' + F('1', 'x + 3') + '</strong> (x ≠ ±3) e simplifique:',
        alts: [
          F('x − 3', 'x² − 9'),
          F('1', 'x − 3'),
          F('1', 'x + 3'),
          F('3x − 3', 'x² − 9')
        ],
        correta: 1,
        res: 'MMC = (x + 3)(x − 3). Numerador: 2x − (x − 3) = x + 3. Cancelando o fator comum (x + 3), resta 1/(x − 3).'
      },
      {
        id: 'm86-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 86–88', tempo: 90,
        q: 'Por que precisamos <strong>fatorar os denominadores</strong> antes de escolher o MMC em <strong>' + F('3', 'x² − 4') + ' + ' + F('1', 'x − 2') + '</strong>?',
        alts: [
          'Apenas para deixar a expressão mais longa.',
          'Para eliminar o numerador.',
          'Porque x² − 4 só existe se x = 2.',
          'Para descobrir fatores comuns ocultos (x − 2) e evitar um denominador desnecessariamente enorme.'
        ],
        correta: 3,
        res: 'Fatorando x² − 4 = (x + 2)(x − 2), vemos que (x − 2) já está incluído, logo o MMC é apenas x² − 4!'
      }
    ]
  };
})();
