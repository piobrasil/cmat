/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (9º Ano • Coleção Infinito 2027)
   Bloco 4 (índices 48..62): Livro 5 (Cap. 12, Mód. 96–102) e Livro 6
   (Cap. 13, Mód. 103–109; Cap. 14, Mód. 110–118)
   15 módulos (3 openers + 12 regulares) • 276 questões
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'), origemLabel,
              tempo (30|60|90), q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var FONT = '-apple-system,Segoe UI,sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,monospace';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function wmAt(w, h) {
    return '<text x="' + (w - 8) + '" y="' + (h - 6) + '" text-anchor="end" font-family="' + FONT + '" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.74">Prof. Pedro Ivo Brasil</text>';
  }

  function F(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  function svgWrap(w, h, aria, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' +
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
      '<rect x="318" y="96" width="224" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="15.5" font-weight="900" fill="#FFFFFF">' + esc(titulo) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="700" fill="#DBEAFE">' + esc(sub) + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.8" font-weight="900" fill="' + r.t + '">' + esc(r.d[0]) + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="600" fill="#1E293B">' + esc(r.d[1]) + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="800" fill="' + r.c + '">' + esc(r.d[2]) + '</text>';
    }
    body += '<text x="846" y="268" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.74">Prof. Pedro Ivo Brasil</text>';
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' + body + '</svg>';
  }

  // Cards em destaque (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10, pad = 18;
    var cw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.4" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = pad + i * (cw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="36" width="' + cw.toFixed(1) + '" height="68" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="56" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + esc(c.t) + '</text>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="86" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 14.5) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + esc(c.v) + '</text>';
    }
    if (nota) {
      s += '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#475569">' + esc(nota) + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Triângulo retângulo com ângulo reto, ângulo agudo e rótulos (420 x 164)
  function mkTriRet(aria, o) {
    var x1 = o.x1 || 88, y1 = o.y1 || 132;
    var x2 = o.x2 || 318, y2 = o.y2 || 132;
    var x3 = o.x3 || 318, y3 = o.y3 || 36;
    var s = '';
    if (o.titulo) {
      s += '<text x="210" y="19" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#0f172a">' + esc(o.titulo) + '</text>';
    }
    s += '<polygon points="' + x1 + ',' + y1 + ' ' + x2 + ',' + y2 + ' ' + x3 + ',' + y3 + '" fill="' + (o.fill || '#dbeafe') + '" fill-opacity="0.52" stroke="' + (o.stroke || '#1d4ed8') + '" stroke-width="2.4" stroke-linejoin="round"/>';
    // Ângulo reto em (x2, y2)
    var rt = o.rt || [x2 - 12, y2 - 12, 12, 12];
    s += '<rect x="' + rt[0] + '" y="' + rt[1] + '" width="' + rt[2] + '" height="' + rt[3] + '" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>';
    // Arco de ângulo no vértice especificado
    if (o.arco) {
      s += '<path d="' + o.arco + '" fill="none" stroke="' + (o.arcoCor || '#7c3aed') + '" stroke-width="2.2"/>';
    }
    if (o.extra) s += o.extra;
    var lbls = o.lbls || [];
    for (var i = 0; i < lbls.length; i++) {
      var l = lbls[i];
      s += '<text x="' + l.x + '" y="' + l.y + '" text-anchor="' + (l.ta || 'middle') + '" font-family="' + (l.mono ? MONO : FONT) + '" font-size="' + (l.fs || 11.5) + '" font-weight="' + (l.fw || 800) + '" fill="' + (l.c || '#0f172a') + '">' + esc(l.t) + '</text>';
    }
    return svgWrap(420, o.h || 164, aria, s);
  }

  // Esquema de teodolito / elevação / depressão (420 x 176)
  function mkTeodolito(aria, o) {
    var s = '';
    if (o.titulo) {
      s += '<text x="210" y="18" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#0f172a">' + esc(o.titulo) + '</text>';
    }
    // Solo
    s += '<line x1="26" y1="146" x2="394" y2="146" stroke="#334155" stroke-width="2.4"/>';
    // Torre / prédio
    s += '<rect x="312" y="34" width="38" height="112" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>';
    s += '<rect x="320" y="44" width="8" height="10" fill="#f8fafc"/><rect x="334" y="44" width="8" height="10" fill="#f8fafc"/>';
    s += '<rect x="320" y="64" width="8" height="10" fill="#f8fafc"/><rect x="334" y="64" width="8" height="10" fill="#f8fafc"/>';
    // Observador / teodolito
    var hObsY = o.comObs ? 122 : 146;
    if (o.comObs) {
      s += '<line x1="88" y1="146" x2="88" y2="122" stroke="#0f172a" stroke-width="3"/>';
      s += '<circle cx="88" cy="122" r="5" fill="#7c3aed"/>';
      s += '<text x="72" y="138" text-anchor="end" font-family="' + FONT + '" font-size="10.2" font-weight="800" fill="#6d28d9">' + esc(o.hObs || '1,6 m') + '</text>';
    }
    // Linha horizontal de visada
    s += '<line x1="88" y1="' + hObsY + '" x2="312" y2="' + hObsY + '" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>';
    // Linha de visada inclinada
    s += '<line x1="88" y1="' + hObsY + '" x2="312" y2="34" stroke="#2563eb" stroke-width="2.5"/>';
    // Ângulo reto na torre
    s += '<rect x="302" y="' + (hObsY - 10) + '" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.4"/>';
    // Arco de elevação
    s += '<path d="M 122 ' + hObsY + ' A 34 34 0 0 0 119 ' + (hObsY - 13) + '" fill="none" stroke="#7c3aed" stroke-width="2"/>';
    s += '<text x="130" y="' + (hObsY - 6) + '" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#6d28d9">' + esc(o.ang || '35°') + '</text>';
    // Depressão opcional no topo
    if (o.depressao) {
      s += '<line x1="226" y1="34" x2="312" y2="34" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>';
      s += '<path d="M 278 34 A 34 34 0 0 0 282 47" fill="none" stroke="#dc2626" stroke-width="2"/>';
      s += '<text x="268" y="49" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="900" fill="#b91c1c">' + esc(o.angDep || o.ang) + '</text>';
    }
    // Rótulos
    s += '<text x="200" y="162" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#047857">' + esc(o.dist || 'd') + '</text>';
    s += '<text x="358" y="' + ((34 + hObsY) / 2 + 4) + '" text-anchor="start" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1d4ed8">' + esc(o.alt || 'Δh') + '</text>';
    if (o.nota) {
      s += '<text x="210" y="138" text-anchor="middle" font-family="' + FONT + '" font-size="9.6" font-weight="700" fill="#475569">' + esc(o.nota) + '</text>';
    }
    return svgWrap(420, 176, aria, s);
  }

  // Tabela trigonométrica compacta (420 x 154)
  function mkTabela(aria, titulo, headers, rows, nota) {
    var cols = headers.length;
    var tw = 380, x0 = 20, y0 = 32, rh = 24;
    var cw = tw / cols;
    var s = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    // Cabeçalho
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + tw + '" height="' + rh + '" rx="4" fill="#1e3a8a"/>';
    for (var c = 0; c < cols; c++) {
      s += '<text x="' + (x0 + c * cw + cw / 2).toFixed(1) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#ffffff">' + esc(headers[c]) + '</text>';
    }
    for (var r = 0; r < rows.length; r++) {
      var ry = y0 + (r + 1) * rh;
      s += '<rect x="' + x0 + '" y="' + ry + '" width="' + tw + '" height="' + rh + '" fill="' + (r % 2 === 0 ? '#ffffff' : '#eff6ff') + '" stroke="#cbd5e1" stroke-width="0.8"/>';
      for (var j = 0; j < cols; j++) {
        s += '<text x="' + (x0 + j * cw + cw / 2).toFixed(1) + '" y="' + (ry + 16) + '" text-anchor="middle" font-family="' + MONO + '" font-size="10.6" font-weight="' + (j === 0 ? '900' : '700') + '" fill="' + (j === 0 ? '#1d4ed8' : '#1e293b') + '">' + esc(rows[r][j]) + '</text>';
      }
    }
    if (nota) {
      s += '<text x="210" y="' + (y0 + (rows.length + 1) * rh + 16) + '" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="700" fill="#475569">' + esc(nota) + '</text>';
    }
    return svgWrap(420, Math.max(150, y0 + (rows.length + 1) * rh + 32), aria, s);
  }

  // Diagrama de flechas para Domínio, Contradomínio e Imagem (420 x 162)
  function mkDiagramaFlechas(aria, o) {
    var s = '<text x="210" y="19" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#0f172a">' + esc(o.titulo) + '</text>';
    // Conjuntos A e B
    s += '<ellipse cx="110" cy="90" rx="58" ry="52" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>';
    s += '<ellipse cx="310" cy="90" rx="58" ry="52" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>';
    s += '<text x="110" y="36" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#1d4ed8">' + esc(o.lblA || 'A (Domínio)') + '</text>';
    s += '<text x="310" y="36" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="900" fill="#047857">' + esc(o.lblB || 'B (Contradom.)') + '</text>';
    var A = o.A || [], B = o.B || [];
    var posA = {}, posB = {};
    var i, y;
    for (i = 0; i < A.length; i++) {
      y = 90 + (i - (A.length - 1) / 2) * (A.length > 3 ? 22 : 28);
      posA[A[i]] = y;
      s += '<circle cx="132" cy="' + y + '" r="3.2" fill="#1d4ed8"/>';
      s += '<text x="121" y="' + (y + 4) + '" text-anchor="end" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#1e293b">' + esc(A[i]) + '</text>';
    }
    for (i = 0; i < B.length; i++) {
      y = 90 + (i - (B.length - 1) / 2) * (B.length > 3 ? 22 : 28);
      posB[B[i]] = y;
      s += '<circle cx="288" cy="' + y + '" r="3.2" fill="#047857"/>';
      s += '<text x="299" y="' + (y + 4) + '" text-anchor="start" font-family="' + MONO + '" font-size="11.5" font-weight="800" fill="#1e293b">' + esc(B[i]) + '</text>';
    }
    var setas = o.setas || [];
    for (i = 0; i < setas.length; i++) {
      var st = setas[i];
      var y1 = posA[st[0]], y2 = posB[st[1]];
      var cor = st[2] || '#7c3aed';
      s += '<line x1="136" y1="' + y1 + '" x2="282" y2="' + y2 + '" stroke="' + cor + '" stroke-width="2"/>';
      s += '<circle cx="284" cy="' + y2 + '" r="2.2" fill="' + cor + '"/>';
    }
    if (o.nota) {
      s += '<text x="210" y="151" text-anchor="middle" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#475569">' + esc(o.nota) + '</text>';
    }
    return svgWrap(420, 162, aria, s);
  }

  // Plano cartesiano versátil (420 x 216): malha, eixos, retas, parábolas, pontos e eixo de simetria
  function mkCart(aria, o) {
    var W = 420, H = o.h || 216;
    var xMin = o.xMin !== undefined ? o.xMin : -5;
    var xMax = o.xMax !== undefined ? o.xMax : 5;
    var yMin = o.yMin !== undefined ? o.yMin : -4;
    var yMax = o.yMax !== undefined ? o.yMax : 5;
    var padL = 32, padR = 24, padT = 22, padB = 26;
    var pw = W - padL - padR, ph = H - padT - padB;
    function px(x) { return padL + (x - xMin) / (xMax - xMin) * pw; }
    function py(y) { return padT + (yMax - y) / (yMax - yMin) * ph; }
    var s = '';
    if (o.titulo) {
      s += '<text x="210" y="15" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#0f172a">' + esc(o.titulo) + '</text>';
    }
    // Malha
    var gx, gy;
    var xStep = o.xStep || 1, yStep = o.yStep || 1;
    for (gx = Math.ceil(xMin / xStep) * xStep; gx <= xMax; gx += xStep) {
      s += '<line x1="' + px(gx).toFixed(1) + '" y1="' + padT + '" x2="' + px(gx).toFixed(1) + '" y2="' + (H - padB) + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    for (gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax; gy += yStep) {
      s += '<line x1="' + padL + '" y1="' + py(gy).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + py(gy).toFixed(1) + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    // Eixos
    var y0 = Math.max(padT, Math.min(H - padB, py(0)));
    var x0 = Math.max(padL, Math.min(W - padR, px(0)));
    s += '<line x1="' + padL + '" y1="' + y0.toFixed(1) + '" x2="' + (W - padR + 6) + '" y2="' + y0.toFixed(1) + '" stroke="#0f172a" stroke-width="2"/>';
    s += '<polygon points="' + (W - padR + 10) + ',' + y0.toFixed(1) + ' ' + (W - padR + 2) + ',' + (y0 - 4).toFixed(1) + ' ' + (W - padR + 2) + ',' + (y0 + 4).toFixed(1) + '" fill="#0f172a"/>';
    s += '<text x="' + (W - padR + 12) + '" y="' + (y0 + 4).toFixed(1) + '" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#0f172a">x</text>';
    s += '<line x1="' + x0.toFixed(1) + '" y1="' + (H - padB) + '" x2="' + x0.toFixed(1) + '" y2="' + (padT - 6) + '" stroke="#0f172a" stroke-width="2"/>';
    s += '<polygon points="' + x0.toFixed(1) + ',' + (padT - 10) + ' ' + (x0 - 4).toFixed(1) + ',' + (padT - 2) + ' ' + (x0 + 4).toFixed(1) + ',' + (padT - 2) + '" fill="#0f172a"/>';
    s += '<text x="' + (x0 + 6).toFixed(1) + '" y="' + (padT - 2) + '" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#0f172a">y</text>';
    // Ticks
    if (!o.noTicks) {
      for (gx = Math.ceil(xMin / xStep) * xStep; gx <= xMax; gx += xStep) {
        if (gx === 0) continue;
        s += '<text x="' + px(gx).toFixed(1) + '" y="' + Math.min(H - 12, y0 + 13).toFixed(1) + '" text-anchor="middle" font-family="' + FONT + '" font-size="8.6" font-weight="700" fill="#64748b">' + (gx < 0 ? '−' + (-gx) : gx) + '</text>';
      }
      for (gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax; gy += yStep) {
        if (gy === 0) continue;
        s += '<text x="' + Math.max(18, x0 - 6).toFixed(1) + '" y="' + (py(gy) + 3).toFixed(1) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.6" font-weight="700" fill="#64748b">' + (gy < 0 ? '−' + (-gy) : gy) + '</text>';
      }
    }
    // Linhas verticais tracejadas (eixo de simetria)
    var vlines = o.vlines || [];
    for (var vi = 0; vi < vlines.length; vi++) {
      var vl = vlines[vi];
      s += '<line x1="' + px(vl.x).toFixed(1) + '" y1="' + padT + '" x2="' + px(vl.x).toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + (vl.cor || '#dc2626') + '" stroke-width="1.6" stroke-dasharray="5 3"/>';
      if (vl.lbl) {
        s += '<text x="' + (px(vl.x) + 4).toFixed(1) + '" y="' + (padT + 11) + '" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="' + (vl.cor || '#dc2626') + '">' + esc(vl.lbl) + '</text>';
      }
    }
    // Retas: { a, b, cor, dash } -> y = a*x + b
    var retas = o.retas || [];
    for (var ri = 0; ri < retas.length; ri++) {
      var rt = retas[ri];
      var rx1 = xMin, ry1 = rt.a * rx1 + rt.b;
      var rx2 = xMax, ry2 = rt.a * rx2 + rt.b;
      if (ry1 < yMin) { ry1 = yMin; rx1 = (ry1 - rt.b) / rt.a; }
      if (ry1 > yMax) { ry1 = yMax; rx1 = (ry1 - rt.b) / rt.a; }
      if (ry2 < yMin) { ry2 = yMin; rx2 = (ry2 - rt.b) / rt.a; }
      if (ry2 > yMax) { ry2 = yMax; rx2 = (ry2 - rt.b) / rt.a; }
      if (rt.a === 0) { rx1 = xMin; rx2 = xMax; ry1 = rt.b; ry2 = rt.b; }
      s += '<line x1="' + px(rx1).toFixed(1) + '" y1="' + py(ry1).toFixed(1) + '" x2="' + px(rx2).toFixed(1) + '" y2="' + py(ry2).toFixed(1) + '" stroke="' + (rt.cor || '#2563eb') + '" stroke-width="' + (rt.sw || 2.5) + '"' + (rt.dash ? ' stroke-dasharray="5 3"' : '') + '/>';
    }
    // Parábolas: { a, b, c, cor, dash, xFrom, xTo }
    var paras = o.paras || [];
    for (var pi = 0; pi < paras.length; pi++) {
      var pr = paras[pi];
      var xF = pr.xFrom !== undefined ? pr.xFrom : xMin;
      var xT = pr.xTo !== undefined ? pr.xTo : xMax;
      var segs = [], cur = [];
      for (var k = 0; k <= 120; k++) {
        var xv = xF + (xT - xF) * k / 120;
        var yv = pr.a * xv * xv + pr.b * xv + pr.c;
        if (yv >= yMin && yv <= yMax) {
          cur.push(px(xv).toFixed(1) + ',' + py(yv).toFixed(1));
        } else if (cur.length > 1) {
          segs.push(cur);
          cur = [];
        } else {
          cur = [];
        }
      }
      if (cur.length > 1) segs.push(cur);
      for (var sg = 0; sg < segs.length; sg++) {
        s += '<polyline fill="none" points="' + segs[sg].join(' ') + '" stroke="' + (pr.cor || '#2563eb') + '" stroke-width="' + (pr.sw || 2.6) + '"' + (pr.dash ? ' stroke-dasharray="5 3"' : '') + ' stroke-linecap="round" stroke-linejoin="round"/>';
      }
    }
    // Rótulos de quadrantes / extras
    var lbls = o.lbls || [];
    for (var li = 0; li < lbls.length; li++) {
      var lb = lbls[li];
      s += '<text x="' + px(lb.x).toFixed(1) + '" y="' + py(lb.y).toFixed(1) + '" text-anchor="' + (lb.ta || 'middle') + '" font-family="' + FONT + '" font-size="' + (lb.fs || 10.5) + '" font-weight="' + (lb.fw || 800) + '" fill="' + (lb.c || '#334155') + '">' + esc(lb.t) + '</text>';
    }
    // Pontos
    var pts = o.pts || [];
    for (var ti = 0; ti < pts.length; ti++) {
      var pt = pts[ti];
      var cx = px(pt.x), cy = py(pt.y);
      s += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (pt.r || 4.8) + '" fill="' + (pt.cor || '#dc2626') + '" stroke="#ffffff" stroke-width="1.6"/>';
      if (pt.t) {
        s += '<text x="' + (cx + (pt.dx !== undefined ? pt.dx : 7)).toFixed(1) + '" y="' + (cy + (pt.dy !== undefined ? pt.dy : -7)).toFixed(1) + '" text-anchor="' + (pt.ta || 'start') + '" font-family="' + FONT + '" font-size="10.2" font-weight="900" fill="' + (pt.tc || pt.cor || '#0f172a') + '">' + esc(pt.t) + '</text>';
      }
    }
    return svgWrap(W, H, aria, s);
  }

  // Retângulo / canteiro de perímetro fixo (420 x 144)
  function mkCanteiro(aria, titulo, ladoA, ladoB, nota) {
    var s =
      '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<rect x="112" y="42" width="196" height="68" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="2.4"/>' +
      '<text x="210" y="81" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="900" fill="#15803d">Área = A(x)</text>' +
      '<text x="210" y="36" text-anchor="middle" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#1d4ed8">' + esc(ladoA) + '</text>' +
      '<text x="320" y="80" text-anchor="start" font-family="' + MONO + '" font-size="11.5" font-weight="900" fill="#7c3aed">' + esc(ladoB) + '</text>' +
      '<text x="210" y="128" text-anchor="middle" font-family="' + FONT + '" font-size="10.4" font-weight="700" fill="#475569">' + esc(nota) + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // =========================================================================
  // [48] Livro 5 • Cap. 12 • Módulo 96 (OPENER)
  // Razão trigonométrica tangente
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l05-mod-96'] = {
    titulo: 'Razão trigonométrica tangente',
    referencia: 'Livro 5 • Grupo 6 • Módulo 96',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'm96-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 30,
        q: 'Em um triângulo retângulo, a <strong>tangente</strong> de um ângulo agudo α é definida como a razão entre:',
        alts: [
          'Cateto adjacente e cateto oposto a α.',
          'Cateto oposto a α e hipotenusa.',
          'Cateto oposto a α e cateto adjacente a α.',
          'Hipotenusa e cateto adjacente a α.'
        ],
        correta: 2,
        res: 'Por definição, tg(α) = cateto oposto a α / cateto adjacente a α.'
      },
      {
        id: 'm96-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 30,
        q: 'Por que a tangente de um ângulo agudo α <strong>não muda</strong> quando ampliamos proporcionalmente o triângulo retângulo?',
        svg: mkTriRet('Dois triângulos retângulos semelhantes compartilhando o ângulo agudo alfa', {
          titulo: 'Invariância da tangente por semelhança',
          x1: 60, y1: 134, x2: 330, y2: 134, x3: 330, y3: 34,
          rt: [318, 122, 12, 12],
          arco: 'M 94 134 A 34 34 0 0 0 92 122',
          extra: '<line x1="195" y1="134" x2="195" y2="84" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/><rect x="186" y="125" width="9" height="9" fill="none" stroke="#dc2626" stroke-width="1.3"/>',
          lbls: [
            { x: 102, y: 127, t: 'α', c: '#6d28d9', fs: 12.5 },
            { x: 185, y: 108, t: 'CO₁', ta: 'end', c: '#b91c1c', fs: 10.5 },
            { x: 128, y: 149, t: 'CA₁', c: '#047857', fs: 10.5 },
            { x: 340, y: 88, t: 'CO₂', ta: 'start', c: '#1d4ed8', fs: 10.5 },
            { x: 262, y: 149, t: 'CA₂', c: '#1d4ed8', fs: 10.5 }
          ]
        }),
        alts: [
          'Porque todos os triângulos retângulos com o mesmo ângulo α são semelhantes (caso AA).',
          'Porque a soma dos catetos permanece sempre constante.',
          'Porque o teorema de Pitágoras anula a diferença entre os ângulos.',
          'Porque a hipotenusa nunca se altera na ampliação.'
        ],
        correta: 0,
        res: 'Com α e 90° em comum, os triângulos são semelhantes pelo caso AA, mantendo a razão CO/CA constante.'
      },
      {
        id: 'm96-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 30,
        q: 'Uma rampa reta sobe <strong>2 m</strong> na vertical enquanto avança <strong>10 m</strong> na horizontal. A inclinação dessa rampa, em porcentagem, é:',
        alts: ['5%', '10%', '12%', '20%'],
        correta: 3,
        res: 'A inclinação é tg(α) = 2 / 10 = 0,20, o que corresponde a 20%.'
      },
      {
        id: 'm96-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 30,
        q: 'Observe o triângulo retângulo abaixo. Qual é o valor de <strong>tg(α)</strong>?',
        svg: mkTriRet('Triângulo retângulo com cateto oposto a alfa igual a 6 e adjacente igual a 8', {
          x1: 88, y1: 132, x2: 312, y2: 132, x3: 312, y3: 38,
          rt: [300, 120, 12, 12],
          arco: 'M 124 132 A 36 36 0 0 0 121 118',
          lbls: [
            { x: 132, y: 125, t: 'α', c: '#6d28d9', fs: 13 },
            { x: 200, y: 149, t: '8 cm', c: '#047857', fs: 12 },
            { x: 324, y: 88, t: '6 cm', ta: 'start', c: '#1d4ed8', fs: 12 },
            { x: 186, y: 74, t: '10 cm', c: '#475569', fs: 11.5 }
          ]
        }),
        alts: ['0,60', '0,75', '0,80', '1,33'],
        correta: 1,
        res: 'tg(α) = cateto oposto / cateto adjacente = 6 / 8 = 3 / 4 = 0,75.'
      },
      {
        id: 'm96-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 30,
        q: 'Em um triângulo retângulo, quando os dois catetos têm medidas <strong>iguais</strong>, quanto vale a tangente de qualquer um de seus ângulos agudos?',
        alts: ['0', '0,5', '1', '2'],
        correta: 2,
        res: 'Se CO = CA, então tg(α) = CO / CA = 1 (o que ocorre no ângulo de 45°).'
      },
      {
        id: 'm96-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 30,
        q: 'À medida que um ângulo agudo α aumenta de 1° para 89°, o que acontece com o valor de <strong>tg(α)</strong>?',
        alts: [
          'Aumenta continuamente e pode superar o valor 1.',
          'Diminui continuamente até se aproximar de 0.',
          'Permanece sempre entre 0 e 1.',
          'Mantém-se constante em todos os ângulos.'
        ],
        correta: 0,
        res: 'Quanto maior o ângulo agudo, maior o cateto oposto em relação ao adjacente; assim, tg(α) cresce e ultrapassa 1 após 45°.'
      },
      {
        id: 'm96-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 60,
        q: 'Em um triângulo retângulo, <strong>tg(α) = 0,75</strong> e o cateto adjacente a α mede <strong>24 cm</strong>. Qual é a medida do cateto oposto a α?',
        alts: ['12 cm', '16 cm', '20 cm', '18 cm'],
        correta: 3,
        res: 'CO / 24 = 0,75 = 3/4 ⇒ CO = 24 · 0,75 = 18 cm.'
      },
      {
        id: 'm96-m02', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 60,
        q: 'Se α e β são os dois ângulos agudos de um triângulo retângulo e <strong>tg(α) = ' + F('3', '5') + '</strong>, qual é o valor de <strong>tg(β)</strong>?',
        alts: [F('5', '3'), F('3', '5'), F('2', '5'), F('5', '8')],
        correta: 0,
        res: 'O cateto oposto a β é o adjacente a α e vice-versa; logo, tg(β) = 1 / tg(α) = 5/3.'
      },
      {
        id: 'm96-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 60,
        q: 'Uma árvore projeta no solo plano uma sombra de <strong>15 m</strong> quando a tangente do ângulo de inclinação dos raios solares vale <strong>0,8</strong>. A altura dessa árvore é:',
        alts: ['10 m', '18,75 m', '12 m', '14 m'],
        correta: 2,
        res: 'tg(α) = altura / sombra ⇒ 0,8 = h / 15 ⇒ h = 15 · 0,8 = 12 m.'
      },
      {
        id: 'm96-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 60,
        q: 'Comparando duas rampas: Rampa A (sobe 1 m em 4 m horizontais) e Rampa B (sobe 3 m em 10 m horizontais). Qual é a <strong>mais íngreme</strong>?',
        alts: [
          'Ambas têm a mesma inclinação.',
          'Rampa B, pois tg(B) = 0,30 > tg(A) = 0,25.',
          'Rampa A, pois tem menor base horizontal.',
          'Não é possível comparar sem saber o comprimento inclinado.'
        ],
        correta: 1,
        res: 'tg(A) = 1/4 = 0,25 (25%) e tg(B) = 3/10 = 0,30 (30%). Como 0,30 > 0,25, a Rampa B é mais íngreme.'
      },
      {
        id: 'm96-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 90,
        q: 'Em um triângulo retângulo, <strong>tg(α) = 0,75</strong> e o cateto adjacente a α mede <strong>24 cm</strong>. Qual é a medida da <strong>hipotenusa</strong>?',
        alts: ['28 cm', '30 cm', '32 cm', '36 cm'],
        correta: 1,
        res: 'O cateto oposto vale CO = 24 · 0,75 = 18 cm. Por Pitágoras: a² = 24² + 18² = 576 + 324 = 900 ⇒ a = 30 cm.'
      },
      {
        id: 'm96-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 96', tempo: 90,
        q: 'Um retângulo tem diagonal formando ângulo agudo α com a base. Se <strong>tg(α) = ' + F('5', '12') + '</strong> e a área do retângulo é <strong>240 cm²</strong>, qual é o comprimento da <strong>base</strong>?',
        alts: ['10 cm', '12 cm', '20 cm', '24 cm'],
        correta: 3,
        res: 'Chamando altura = 5k e base = 12k, temos área 60k² = 240 ⇒ k² = 4 ⇒ k = 2. Assim, base = 12 · 2 = 24 cm.'
      }
    ]
  };

  // =========================================================================
  // [49] Livro 5 • Cap. 12 • Módulo 97 (regular)
  // Outras razões trigonométricas: seno e cosseno
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l05-mod-97'] = {
    titulo: 'Outras razões trigonométricas: seno e cosseno',
    referencia: 'Livro 5 • Grupo 6 • Módulo 97',
    moduloAnterior: 'Razão trigonométrica tangente',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 96',
      titulo: 'O Essencial: Razão Trigonométrica Tangente',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 96: razão trigonométrica tangente',
        'Tangente', 'tg(α) = CO / CA',
        ['1. DEFINIÇÃO', 'Cateto oposto a α', 'dividido pelo adjacente'],
        ['2. INVARIÂNCIA', 'Semelhança caso AA', 'Depende só do ângulo α'],
        ['3. INCLINAÇÃO', 'Rampas: desnível / base', 'Pode ser em % (×100)'],
        ['4. COMPLEMENTARES', 'α + β = 90° no retângulo', 'tg(β) = 1 / tg(α)']
      ),
      pontos: [
        'A tangente de um ângulo agudo é sempre <strong>tg(α) = CO / CA</strong> (cateto oposto dividido pelo adjacente).',
        'Triângulos retângulos com o mesmo ângulo agudo são <strong>semelhantes (AA)</strong>, por isso a razão não depende do tamanho.',
        'Em rampas, <strong>tg(α)</strong> mede a inclinação; quanto maior α (entre 1° e 89°), maior o valor de tg(α).'
      ]
    },

    abertura: [
      {
        id: 'm97-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 30,
        q: 'Qual razão trigonométrica é calculada dividindo o <strong>cateto oposto</strong> pelo <strong>cateto adjacente</strong> a um ângulo agudo?',
        alts: ['Seno', 'Cosseno', 'Tangente', 'Hipotenusa'],
        correta: 2,
        res: 'A tangente de um ângulo agudo é a razão CO / CA.'
      },
      {
        id: 'm97-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 30,
        q: 'Ao triplicar todos os lados de um triângulo retângulo, o valor de <strong>tg(α)</strong>:',
        alts: ['Permanece o mesmo.', 'Triplica.', 'Fica dividido por 3.', 'Passa a ser 9 vezes maior.'],
        correta: 0,
        res: 'A ampliação preserva os ângulos e gera triângulo semelhante, mantendo CO/CA invariante.'
      },
      {
        id: 'm97-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 30,
        q: 'Uma rampa tem desnível vertical de <strong>1,5 m</strong> e projeção horizontal de <strong>15 m</strong>. Sua inclinação vale:',
        alts: ['1%', '10%', '15%', '22,5%'],
        correta: 1,
        res: 'tg(α) = 1,5 / 15 = 0,10, isto é, 10%.'
      },
      {
        id: 'm97-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 30,
        q: 'Se os catetos de um triângulo retângulo medem <strong>5 cm</strong> e <strong>5 cm</strong>, qual é a tangente de cada ângulo agudo?',
        alts: ['0', '0,5', '5', '1'],
        correta: 3,
        res: 'CO / CA = 5 / 5 = 1.'
      },
      {
        id: 'm97-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 30,
        q: 'Qual é o nome do lado oposto ao ângulo de <strong>90°</strong> em um triângulo retângulo?',
        alts: ['Cateto oposto', 'Hipotenusa', 'Cateto adjacente', 'Diagonal menor'],
        correta: 1,
        res: 'A hipotenusa é o lado oposto ao ângulo reto e sempre o maior lado do triângulo retângulo.'
      },
      {
        id: 'm97-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 60,
        q: 'Em um triângulo retângulo, <strong>tg(α) = 0,4</strong> e o cateto adjacente a α mede <strong>20 cm</strong>. Quanto mede o cateto oposto a α?',
        alts: ['8 cm', '5 cm', '12 cm', '50 cm'],
        correta: 0,
        res: 'CO / 20 = 0,4 ⇒ CO = 20 · 0,4 = 8 cm.'
      },
      {
        id: 'm97-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 60,
        q: 'Se α e β são agudos em um triângulo retângulo e <strong>tg(α) = 2</strong>, então <strong>tg(β)</strong> é igual a:',
        alts: ['2', '−2', '0,5', '1'],
        correta: 2,
        res: 'Como os catetos trocam de papel entre α e β, tg(β) = 1 / tg(α) = 1/2 = 0,5.'
      },
      {
        id: 'm97-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 96', tempo: 60,
        q: 'Para que a tangente de um ângulo agudo α seja <strong>maior que 1</strong>, deve ocorrer:',
        alts: [
          'CO = CA',
          'CO < CA',
          'Hipotenusa < CO',
          'CO > CA'
        ],
        correta: 3,
        res: 'Como tg(α) = CO / CA, temos tg(α) > 1 exatamente quando o numerador CO é maior que CA.'
      }
    ],

    fechamento: [
      {
        id: 'm97-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 30,
        q: 'No mnemônico <strong>SOH-CAH-TOA</strong>, o <strong>seno</strong> de um ângulo agudo α corresponde à razão:',
        alts: [
          'Cateto oposto / hipotenusa',
          'Cateto adjacente / hipotenusa',
          'Cateto oposto / cateto adjacente',
          'Hipotenusa / cateto oposto'
        ],
        correta: 0,
        res: 'SOH lembra que sen(α) = Cateto Oposto / Hipotenusa.'
      },
      {
        id: 'm97-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 30,
        q: 'Por que, para qualquer ângulo agudo α, valem sempre <strong>0 < sen(α) < 1</strong> e <strong>0 < cos(α) < 1</strong>?',
        alts: [
          'Porque a soma dos catetos é sempre 1.',
          'Porque os ângulos agudos somam 180°.',
          'Porque cada cateto é sempre positivo e menor que a hipotenusa.',
          'Porque a hipotenusa pode ser nula.'
        ],
        correta: 2,
        res: 'Como 0 < cateto < hipotenusa, ao dividir um cateto pela hipotenusa o resultado está estritamente entre 0 e 1.'
      },
      {
        id: 'm97-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 30,
        q: 'Qual expressão relaciona corretamente <strong>sen(α)</strong>, <strong>cos(α)</strong> e <strong>tg(α)</strong>?',
        alts: [
          'tg(α) = sen(α) · cos(α)',
          'tg(α) = sen(α) / cos(α)',
          'tg(α) = cos(α) / sen(α)',
          'tg(α) = sen(α) + cos(α)'
        ],
        correta: 1,
        res: 'Dividindo CO/H por CA/H, a hipotenusa cancela e obtemos CO/CA = tg(α).'
      },
      {
        id: 'm97-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 30,
        q: 'Em um triângulo retângulo de ângulos agudos α e β (α + β = 90°), qual igualdade é <strong>sempre verdadeira</strong>?',
        alts: [
          'sen(α) = sen(β)',
          'cos(α) = tg(β)',
          'sen(α) = cos(β)',
          'sen(α) + cos(β) = 1'
        ],
        correta: 2,
        res: 'O cateto oposto a α é o adjacente a β; logo, sen(α) = cos(β) = cos(90° − α).'
      },
      {
        id: 'm97-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 30,
        q: 'No triângulo retângulo 5–12–13 abaixo, qual é o valor de <strong>cos(α)</strong>?',
        svg: mkTriRet('Triângulo retângulo com cateto oposto 5, adjacente 12 e hipotenusa 13', {
          x1: 80, y1: 132, x2: 320, y2: 132, x3: 320, y3: 38,
          rt: [308, 120, 12, 12],
          arco: 'M 118 132 A 38 38 0 0 0 115 118',
          lbls: [
            { x: 126, y: 125, t: 'α', c: '#6d28d9', fs: 13 },
            { x: 200, y: 149, t: '12', c: '#047857', fs: 12.5 },
            { x: 332, y: 88, t: '5', ta: 'start', c: '#1d4ed8', fs: 12.5 },
            { x: 186, y: 74, t: '13', c: '#334155', fs: 12.5 }
          ]
        }),
        alts: [F('5', '13'), F('5', '12'), F('12', '5'), F('12', '13')],
        correta: 3,
        res: 'CAH: cos(α) = cateto adjacente / hipotenusa = 12 / 13.'
      },
      {
        id: 'm97-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 30,
        q: 'A <strong>identidade fundamental da trigonometria</strong> afirma que, para qualquer ângulo α:',
        alts: [
          'sen²(α) + cos²(α) = 1',
          'sen(α) + cos(α) = 1',
          'sen²(α) − cos²(α) = 1',
          'sen(α) · cos(α) = 1'
        ],
        correta: 0,
        res: 'Pelo teorema de Pitágoras dividido por H², obtemos sen²(α) + cos²(α) = 1.'
      },
      {
        id: 'm97-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 60,
        q: 'Sabendo que α é um ângulo agudo e <strong>sen(α) = ' + F('5', '13') + '</strong>, qual é o valor de <strong>cos(α)</strong>?',
        alts: [F('8', '13'), F('12', '13'), F('5', '12'), F('13', '12')],
        correta: 1,
        res: '(5/13)² + cos²(α) = 1 ⇒ cos²(α) = 1 − 25/169 = 144/169 ⇒ cos(α) = 12/13.'
      },
      {
        id: 'm97-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 60,
        q: 'No triângulo retângulo de lados 6 cm, 8 cm e 10 cm, se α é o ângulo oposto ao lado de 8 cm, então <strong>sen(α)</strong> vale:',
        alts: ['0,6', '0,75', '0,8', '1,25'],
        correta: 2,
        res: 'A hipotenusa é o maior lado (10 cm) e o cateto oposto a α é 8 cm. Logo, sen(α) = 8/10 = 0,8.'
      },
      {
        id: 'm97-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 60,
        q: 'Se <strong>sen(37°) ≈ 0,6018</strong>, então <strong>cos(53°)</strong> vale aproximadamente:',
        alts: ['0,6018', '0,3982', '0,7986', '1,6616'],
        correta: 0,
        res: 'Como 37° + 53° = 90°, são ângulos complementares; portanto, cos(53°) = sen(37°) ≈ 0,6018.'
      },
      {
        id: 'm97-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 60,
        q: 'Um aluno afirma que encontrou um ângulo agudo com <strong>sen(α) = 1,2</strong>. Essa afirmação é:',
        alts: [
          'Correta, se o triângulo for muito grande.',
          'Correta, se a hipotenusa for menor que os catetos.',
          'Impossível de verificar sem a tangente.',
          'Falsa, pois sen(α) é sempre menor que 1 para ângulos agudos.'
        ],
        correta: 3,
        res: 'No triângulo retângulo a hipotenusa é sempre maior que o cateto oposto, logo 0 < sen(α) < 1.'
      },
      {
        id: 'm97-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 90,
        q: 'Dado que α é agudo e <strong>cos(α) = ' + F('3', '5') + '</strong>, qual é o valor de <strong>tg(α)</strong>?',
        alts: [F('3', '4'), F('4', '3'), F('4', '5'), F('5', '4')],
        correta: 1,
        res: 'sen²(α) = 1 − 9/25 = 16/25 ⇒ sen(α) = 4/5. Então tg(α) = (4/5) ÷ (3/5) = 4/3.'
      },
      {
        id: 'm97-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 97', tempo: 90,
        q: 'Se α e β são ângulos agudos complementares, qual é o valor numérico da expressão <strong>E = sen²(α) + sen²(β) + 2·sen(α) − 2·cos(β)</strong>?',
        alts: ['0', '2', '−1', '1'],
        correta: 3,
        res: 'Como β = 90° − α, sen(β) = cos(α) e cos(β) = sen(α). Logo E = sen²(α) + cos²(α) + 2sen(α) − 2sen(α) = 1.'
      }
    ]
  };

  // =========================================================================
  // [50] Livro 5 • Cap. 12 • Módulos 98 e 99 (regular)
  // Problemas utilizando a tabela trigonométrica
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l05-mod-98-99'] = {
    titulo: 'Problemas utilizando a tabela trigonométrica',
    referencia: 'Livro 5 • Grupo 6 • Módulos 98 e 99',
    moduloAnterior: 'Outras razões trigonométricas: seno e cosseno',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 97',
      titulo: 'O Essencial: Seno, Cosseno, Tangente e Identidade Fundamental',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 97: seno, cosseno e tangente',
        'SOH-CAH-TOA', 'As 3 razões no triângulo',
        ['1. SENO E COSSENO', 'sen = CO/H  •  cos = CA/H', 'Sempre entre 0 e 1'],
        ['2. TANGENTE', 'tg(α) = CO / CA', 'tg(α) = sen(α) / cos(α)'],
        ['3. COMPLEMENTARES', 'α + β = 90°', 'sen(α) = cos(90° − α)'],
        ['4. IDENTIDADE', 'sen²(α) + cos²(α) = 1', 'Acha razão faltante']
      ),
      pontos: [
        'Memorize <strong>SOH-CAH-TOA</strong>: sen = CO/H, cos = CA/H e tg = CO/CA = sen/cos.',
        'Em ângulos agudos, <strong>0 &lt; sen(α) &lt; 1</strong> e <strong>0 &lt; cos(α) &lt; 1</strong>; ângulos complementares têm sen(α) = cos(90° − α).',
        'Use <strong>sen²(α) + cos²(α) = 1</strong> para descobrir o cosseno conhecendo o seno (ou vice-versa).'
      ]
    },

    abertura: [
      {
        id: 'm98-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 30,
        q: 'Qual razão relaciona o <strong>cateto adjacente</strong> com a <strong>hipotenusa</strong>?',
        alts: ['Seno', 'Tangente', 'Cosseno', 'Altura'],
        correta: 2,
        res: 'CAH: cos(α) = Cateto Adjacente / Hipotenusa.'
      },
      {
        id: 'm98-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 30,
        q: 'Em um triângulo retângulo, <strong>sen(20°)</strong> é exatamente igual a:',
        alts: ['cos(70°)', 'cos(20°)', 'tg(70°)', 'sen(70°)'],
        correta: 0,
        res: '20° e 70° são complementares (20° + 70° = 90°), portanto sen(20°) = cos(70°).'
      },
      {
        id: 'm98-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 30,
        q: 'Qual dos valores abaixo <strong>NÃO</strong> pode ser o cosseno de um ângulo agudo?',
        alts: ['0,25', '0,8192', '0,0175', '1,05'],
        correta: 3,
        res: 'O cosseno de um ângulo agudo é sempre menor que 1, pois CA < H.'
      },
      {
        id: 'm98-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 30,
        q: 'Em um triângulo retângulo de hipotenusa <strong>10 cm</strong>, se o cateto oposto a α mede <strong>6 cm</strong>, qual é <strong>sen(α)</strong>?',
        alts: ['0,4', '0,6', '0,75', '0,8'],
        correta: 1,
        res: 'sen(α) = CO / H = 6 / 10 = 0,6.'
      },
      {
        id: 'm98-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 30,
        q: 'A identidade fundamental da trigonometria é:',
        alts: [
          'sen²(α) + cos²(α) = 1',
          'sen(α) − cos(α) = 1',
          'sen(α) · tg(α) = 1',
          'cos²(α) − sen²(α) = 1'
        ],
        correta: 0,
        res: 'Para todo ângulo α vale sen²(α) + cos²(α) = 1.'
      },
      {
        id: 'm98-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 60,
        q: 'Se α é agudo e <strong>sen(α) = 0,8</strong>, então <strong>cos(α)</strong> vale:',
        alts: ['0,2', '0,4', '0,6', '0,64'],
        correta: 2,
        res: 'cos²(α) = 1 − 0,8² = 1 − 0,64 = 0,36 ⇒ cos(α) = 0,6.'
      },
      {
        id: 'm98-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 60,
        q: 'Usando o valor anterior (<strong>sen α = 0,8</strong> e <strong>cos α = 0,6</strong>), qual é <strong>tg(α)</strong>?',
        alts: [F('3', '4'), F('4', '5'), F('3', '5'), F('4', '3')],
        correta: 3,
        res: 'tg(α) = sen(α) / cos(α) = 0,8 / 0,6 = 4/3.'
      },
      {
        id: 'm98-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97', tempo: 60,
        q: 'Em um triângulo retângulo, se você mudar o ângulo de referência de α para o outro ângulo agudo β, o que acontece com os catetos?',
        alts: [
          'Ambos viram hipotenusa.',
          'O oposto e o adjacente trocam de papel entre si.',
          'Apenas o cateto oposto muda de tamanho.',
          'Nada se altera na escolha das razões.'
        ],
        correta: 1,
        res: 'O que é oposto a α é adjacente a β, e vice-versa; apenas a hipotenusa permanece a mesma.'
      }
    ],

    fechamento: [
      {
        id: 'm98-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 30,
        q: 'Observando a tabela trigonométrica de <strong>1° a 89°</strong>, qual afirmação é verdadeira?',
        alts: [
          'sen e tg crescem, enquanto cos decresce.',
          'sen, cos e tg crescem juntos.',
          'cos e tg crescem, enquanto sen decresce.',
          'Os valores de sen e cos são sempre iguais.'
        ],
        correta: 0,
        res: 'De 1° a 89°, o cateto oposto aumenta e o adjacente diminui em relação à hipotenusa: sen e tg crescem, cos decresce.'
      },
      {
        id: 'm98-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 30,
        q: 'Qual é o ângulo em que <strong>sen(α) = cos(α)</strong> e <strong>tg(α) = 1</strong> na tabela trigonométrica?',
        alts: ['30°', '60°', '45°', '15°'],
        correta: 2,
        res: 'Em 45°, os catetos têm a mesma medida; logo, sen(45°) = cos(45°) e tg(45°) = 1.'
      },
      {
        id: 'm98-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 30,
        q: 'Ao medir a altura de uma torre com um <strong>teodolito</strong> apoiado a uma altura h<sub>obs</sub> do chão, a fórmula correta é:',
        svg: mkTeodolito('Esquema de teodolito medindo a altura de uma torre', {
          titulo: 'Medição indireta com teodolito',
          comObs: true, hObs: 'h_obs', ang: 'α', dist: 'd', alt: 'Δh'
        }),
        alts: [
          'H = d · tg(α) − h_obs',
          'H = d · tg(α) + h_obs',
          'H = d · sen(α) + h_obs',
          'H = d · cos(α)'
        ],
        correta: 1,
        res: 'O trecho d · tg(α) fornece apenas a altura Δh acima da linha horizontal do aparelho; soma-se h_obs para obter H total.'
      },
      {
        id: 'm98-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 30,
        q: 'Para resolver um problema em que conhecemos um ângulo agudo e a <strong>hipotenusa</strong> e queremos o <strong>cateto adjacente</strong>, qual razão da tabela devemos consultar?',
        alts: ['Seno', 'Tangente', 'Cosseno', 'Teorema de Tales'],
        correta: 2,
        res: 'A razão que liga cateto adjacente e hipotenusa é o cosseno (CAH).'
      },
      {
        id: 'm98-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 30,
        q: 'Consulte o trecho da tabela abaixo. Qual é o valor aproximado de <strong>cos(35°)</strong>?',
        svg: mkTabela('Trecho da tabela trigonométrica para 23°, 35° e 52°', 'Trecho da tabela trigonométrica', ['Ângulo', 'sen ≈', 'cos ≈', 'tg ≈'], [
          ['23°', '0,3907', '0,9205', '0,4245'],
          ['35°', '0,5736', '0,8192', '0,7002'],
          ['52°', '0,7880', '0,6157', '1,2799']
        ], 'Valores aproximados com 4 casas decimais'),
        alts: ['0,5736', '0,7002', '0,9205', '0,8192'],
        correta: 3,
        res: 'Na linha de 35°, coluna cos ≈, lemos 0,8192.'
      },
      {
        id: 'm98-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 30,
        q: 'Um erro muito comum em problemas com teodolito ou observador em pé é:',
        alts: [
          'Esquecer de somar a altura do aparelho/olhos ao valor d · tg(α).',
          'Usar a tangente quando o cateto adjacente é conhecido.',
          'Marcar o ângulo reto entre a torre e o solo plano.',
          'Manter a mesma unidade de medida (metros) nos comprimentos.'
        ],
        correta: 0,
        res: 'A tangente calcula somente o desnível acima da linha de visão; esquecer h_obs subestima a altura total.'
      },
      {
        id: 'm98-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 60,
        q: 'Um topógrafo com teodolito a <strong>1,60 m</strong> do solo, a <strong>40 m</strong> da base de uma torre, observa o topo sob ângulo de <strong>35°</strong>. Usando <strong>tg 35° ≈ 0,7002</strong>, a altura aproximada da torre é:',
        alts: ['28,01 m', '29,61 m', '26,41 m', '32,77 m'],
        correta: 1,
        res: 'Δh = 40 · 0,7002 = 28,008 m. Somando o teodolito: H = 28,008 + 1,60 = 29,608 m ≈ 29,61 m.'
      },
      {
        id: 'm98-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 60,
        q: 'Uma escada de <strong>5 m</strong> está apoiada em uma parede formando <strong>52°</strong> com o solo. Usando <strong>sen 52° ≈ 0,7880</strong>, a altura que ela alcança na parede é:',
        alts: ['3,08 m', '4,10 m', '3,94 m', '6,40 m'],
        correta: 2,
        res: 'sen(52°) = h / 5 ⇒ h = 5 · 0,7880 = 3,94 m.'
      },
      {
        id: 'm98-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 60,
        q: 'Um cabo de aço de <strong>20 m</strong> prende o topo de um poste ao chão, formando ângulo de <strong>35°</strong> com o solo. Usando <strong>cos 35° ≈ 0,8192</strong>, a distância do ponto de fixação no chão até a base do poste é:',
        alts: ['16,38 m', '11,47 m', '14,00 m', '24,41 m'],
        correta: 0,
        res: 'cos(35°) = d / 20 ⇒ d = 20 · 0,8192 = 16,384 m ≈ 16,38 m.'
      },
      {
        id: 'm98-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 60,
        q: 'Na tabela trigonométrica, se <strong>sen(α) ≈ 0,5736</strong>, qual deve ser o ângulo aproximado α?',
        alts: ['23°', '52°', '55°', '35°'],
        correta: 3,
        res: 'Na busca inversa da tabela, sen 35° ≈ 0,5736.'
      },
      {
        id: 'm98-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 90,
        q: 'Um avião decola mantendo ângulo constante de <strong>23°</strong> com a pista plana. Após subir a uma altitude de <strong>390,7 m</strong>, que distância aproximada o avião percorreu no ar? (Use <strong>sen 23° ≈ 0,3907</strong>)',
        alts: ['424,5 m', '1 000 m', '920,5 m', '152,6 m'],
        correta: 1,
        res: 'sen(23°) = 390,7 / d ⇒ d = 390,7 / 0,3907 = 1 000 m.'
      },
      {
        id: 'm98-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 98–99', tempo: 90,
        q: 'Um observador a <strong>1,70 m</strong> do solo mira o topo de um prédio de <strong>32 m</strong> de altura sob ângulo de elevação de <strong>52°</strong>. Qual é a distância horizontal aproximada até o prédio? (Use <strong>tg 52° ≈ 1,28</strong>)',
        alts: ['38,78 m', '25,00 m', '26,33 m', '23,67 m'],
        correta: 3,
        res: 'Δh = 32 − 1,70 = 30,30 m. Como tg 52° = Δh / d, d = 30,30 / 1,28 ≈ 23,67 m.'
      }
    ]
  };

  // =========================================================================
  // [51] Livro 5 • Cap. 12 • Módulos 100 e 101 (regular)
  // Razões trigonométricas de 30°, 45° e 60°
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l05-mod-100-101'] = {
    titulo: 'Razões trigonométricas de 30°, 45° e 60°',
    referencia: 'Livro 5 • Grupo 6 • Módulos 100 e 101',
    moduloAnterior: 'Problemas utilizando a tabela trigonométrica',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 98 e 99',
      titulo: 'O Essencial: Tabela Trigonométrica e Teodolito',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 98 e 99: tabela trigonométrica e teodolito',
        'Tabela 1° a 89°', 'Medições indiretas',
        ['1. ROTEIRO EM 3 PASSOS', 'Esboce o triângulo', 'Escolha sen, cos ou tg'],
        ['2. TENDÊNCIA', 'sen e tg crescem', 'cos decresce de 1° a 89°'],
        ['3. TEODOLITO', 'H = d · tg(α) + h_obs', 'Some a altura dos olhos'],
        ['4. BUSCA INVERSA', 'Decimal conhecido', 'Localize o ângulo α']
      ),
      pontos: [
        'Para ângulos não notáveis, esboce o triângulo, escolha <strong>sen, cos ou tg</strong> e consulte a tabela de 1° a 89°.',
        'De 1° a 89°, <strong>sen e tg crescem</strong> enquanto <strong>cos decresce</strong>; em 45°, sen = cos e tg = 1.',
        'Com teodolito ou observador em pé, não esqueça: <strong>H<sub>total</sub> = d · tg(α) + h<sub>obs</sub></strong>.'
      ]
    },

    abertura: [
      {
        id: 'm100-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 30,
        q: 'Na tabela trigonométrica, qual razão <strong>diminui</strong> quando o ângulo agudo aumenta de 1° para 89°?',
        alts: ['Seno', 'Tangente', 'Cosseno', 'Hipotenusa'],
        correta: 2,
        res: 'O cosseno decresce de 1° (≈ 0,9998) até 89° (≈ 0,0175).'
      },
      {
        id: 'm100-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 30,
        q: 'Em uma medição indireta de prédio com teodolito a 1,7 m do chão, depois de calcular <strong>d · tg(α)</strong>, devemos:',
        alts: [
          'Somar 1,7 m para obter a altura total.',
          'Subtrair 1,7 m.',
          'Multiplicar o resultado por 1,7 m.',
          'Dividir o resultado por 2.'
        ],
        correta: 0,
        res: 'H = d · tg(α) + h_obs, pois a tangente mede apenas o desnível acima da horizontal dos olhos.'
      },
      {
        id: 'm100-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 30,
        q: 'Qual é o ângulo agudo cujo <strong>seno</strong> e <strong>cosseno</strong> têm exatamente o mesmo valor?',
        alts: ['30°', '45°', '60°', '15°'],
        correta: 1,
        res: 'Em 45°, os catetos são iguais, logo sen(45°) = cos(45°).'
      },
      {
        id: 'm100-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 30,
        q: 'Para calcular a <strong>hipotenusa</strong> conhecendo um ângulo agudo e o <strong>cateto oposto</strong>, qual razão usamos?',
        alts: ['Tangente', 'Cosseno', 'Teorema de Pitágoras', 'Seno'],
        correta: 3,
        res: 'SOH: sen(α) = CO / H.'
      },
      {
        id: 'm100-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 30,
        q: 'Se uma torre está a <strong>30 m</strong> de um ponto no solo e o ângulo de elevação é tal que <strong>tg(α) ≈ 0,8</strong> (sem altura de observador), sua altura é:',
        alts: ['24 m', '37,5 m', '18 m', '22 m'],
        correta: 0,
        res: 'h = d · tg(α) = 30 · 0,8 = 24 m.'
      },
      {
        id: 'm100-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 60,
        q: 'Com teodolito a <strong>1,5 m</strong> do solo e a <strong>20 m</strong> de um mastro, o ângulo de elevação satisfaz <strong>tg(α) = 0,65</strong>. A altura total do mastro é:',
        alts: ['13,0 m', '11,5 m', '14,5 m', '15,0 m'],
        correta: 2,
        res: 'Δh = 20 · 0,65 = 13 m. Somando h_obs: H = 13 + 1,5 = 14,5 m.'
      },
      {
        id: 'm100-m02', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 60,
        q: 'Sabendo que na tabela <strong>tg(α) = 1</strong> em α = 45°, para um ângulo de <strong>60°</strong> esperamos que <strong>tg(60°)</strong> seja:',
        alts: ['Menor que 0,5', 'Menor que 1', 'Igual a 1', 'Maior que 1'],
        correta: 3,
        res: 'Como a tangente cresce de 1° a 89° e tg(45°) = 1, para 60° > 45° temos tg(60°) > 1 (vale √3 ≈ 1,73).'
      },
      {
        id: 'm100-m03', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 98–99', tempo: 60,
        q: 'Uma rampa de <strong>10 m</strong> de comprimento inclinado forma ângulo α com o chão, com <strong>sen(α) = 0,5</strong>. Qual é a altura alcançada pela rampa?',
        alts: ['2 m', '5 m', '8,66 m', '20 m'],
        correta: 1,
        res: 'h = 10 · sen(α) = 10 · 0,5 = 5 m.'
      }
    ],

    fechamento: [
      {
        id: 'm100-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 30,
        q: 'De quais duas figuras geométricas obtemos os valores exatos de seno, cosseno e tangente para <strong>30°, 45° e 60°</strong>?',
        alts: [
          'Círculo (45°) e trapézio isósceles (30° e 60°).',
          'Retângulo (30° e 45°) e losango (60°).',
          'Diagonal do quadrado (45°) e altura do triângulo equilátero (30° e 60°).',
          'Pentágono regular (45°) e hexágono (30° e 60°).'
        ],
        correta: 2,
        res: 'A diagonal do quadrado gera o triângulo retângulo isósceles (45°) e a altura do triângulo equilátero gera o triângulo 30°–60°–90°.'
      },
      {
        id: 'm100-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 30,
        q: 'Por que <strong>sen(30°) = ' + F('1', '2') + '</strong> no triângulo obtido pela altura de um triângulo equilátero de lado ℓ?',
        alts: [
          'Porque o cateto oposto a 30° é metade da base (ℓ/2) e a hipotenusa é ℓ.',
          'Porque todos os ângulos do triângulo equilátero medem 30°.',
          'Porque a altura divide a hipotenusa ao meio.',
          'Porque sen(30°) é o dobro de cos(60°).'
        ],
        correta: 0,
        res: 'A altura divide o lado oposto em dois segmentos iguais de ℓ/2; logo sen(30°) = (ℓ/2) ÷ ℓ = 1/2.'
      },
      {
        id: 'm100-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 30,
        q: 'Por que <strong>tg(45°) = 1</strong> quando dividimos um quadrado pela sua diagonal?',
        alts: [
          'Porque a diagonal mede exatamente 1.',
          'Porque o seno de 45° vale 1.',
          'Porque a soma dos ângulos é 45°.',
          'Porque os dois catetos são lados do quadrado (iguais).'
        ],
        correta: 3,
        res: 'Os catetos do triângulo retângulo isósceles têm a mesma medida ℓ, logo tg(45°) = ℓ / ℓ = 1.'
      },
      {
        id: 'm100-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 30,
        q: 'Qual propriedade trigonométrica explica imediatamente por que <strong>cos(60°) = sen(30°) = ' + F('1', '2') + '</strong>?',
        alts: [
          'Porque ambos são múltiplos de 30°.',
          'Porque 30° e 60° são ângulos complementares (somam 90°).',
          'Porque a tangente de ambos é igual a 1.',
          'Porque o seno e o cosseno são sempre iguais.'
        ],
        correta: 1,
        res: 'Como 30° + 60° = 90°, o cateto oposto a 30° é o adjacente a 60°, garantindo sen(30°) = cos(60°).'
      },
      {
        id: 'm100-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 30,
        q: 'No padrão de memorização dos notáveis (30°, 45°, 60°), os numeradores dos <strong>cossenos</strong> (todos sobre 2) aparecem na ordem:',
        alts: [
          '√3, √2, √1',
          '√1, √2, √3',
          '√2, √3, √1',
          '√3, √1, √2'
        ],
        correta: 0,
        res: 'Os senos vão de √1, √2, √3 sobre 2; os cossenos seguem a ordem inversa: √3, √2, √1 sobre 2.'
      },
      {
        id: 'm100-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 30,
        q: 'Observe a tabela abaixo e assinale o valor exato de <strong>tg(30°)</strong>:',
        svg: mkTabela('Tabela oficial dos ângulos notáveis 30°, 45° e 60° com tg(30°) oculto', 'Ângulos Notáveis', ['Razão', '30°', '45°', '60°'], [
          ['sen', '1/2', '√2/2', '√3/2'],
          ['cos', '√3/2', '√2/2', '1/2'],
          ['tg', '?', '1', '√3']
        ], 'Lembre: tg(α) = sen(α) / cos(α)'),
        alts: ['√3', F('√2', '2'), F('√3', '3'), F('1', '2')],
        correta: 2,
        res: 'tg(30°) = (1/2) ÷ (√3/2) = 1/√3 = √3/3 após racionalizar.'
      },
      {
        id: 'm100-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 60,
        q: 'Uma rampa plana sobe até uma plataforma a <strong>6 m</strong> de altura, formando <strong>60°</strong> com o piso horizontal. Qual é o comprimento inclinado exato da rampa?',
        svg: mkTriRet('Rampa com altura 6 m e ângulo de 60 graus com o chão', {
          x1: 118, y1: 134, x2: 278, y2: 134, x3: 278, y3: 32,
          rt: [266, 122, 12, 12],
          arco: 'M 148 134 A 30 30 0 0 0 135 109',
          lbls: [
            { x: 158, y: 124, t: '60°', c: '#6d28d9', fs: 11.5 },
            { x: 290, y: 86, t: '6 m', ta: 'start', c: '#1d4ed8', fs: 12 },
            { x: 184, y: 74, t: 'x', c: '#dc2626', fs: 14 }
          ]
        }),
        alts: ['3√3 m', '4√3 m', '6√3 m', '12 m'],
        correta: 1,
        res: 'sen(60°) = 6/x ⇒ √3/2 = 6/x ⇒ x = 12/√3 = 12√3/3 = 4√3 m.'
      },
      {
        id: 'm100-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 60,
        q: 'Em um triângulo retângulo, um ângulo mede <strong>30°</strong> e a hipotenusa mede <strong>14 cm</strong>. Quanto mede o cateto <strong>oposto</strong> a 30°?',
        alts: ['7 cm', '7√2 cm', '7√3 cm', '14√3 cm'],
        correta: 0,
        res: 'sen(30°) = CO/14 ⇒ 1/2 = CO/14 ⇒ CO = 7 cm.'
      },
      {
        id: 'm100-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 60,
        q: 'Qual é o valor da expressão <strong>E = 2·sen(30°) + tg(45°) + cos(60°)</strong>?',
        alts: ['2', '3', '2,5', '1,5'],
        correta: 2,
        res: 'E = 2·(1/2) + 1 + 1/2 = 1 + 1 + 0,5 = 2,5.'
      },
      {
        id: 'm100-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 60,
        q: 'Qual produto dos valores notáveis é exatamente igual a <strong>1</strong>?',
        alts: [
          'sen(30°) · cos(60°)',
          'sen(45°) · tg(45°)',
          'cos(30°) · cos(60°)',
          'tg(30°) · tg(60°)'
        ],
        correta: 3,
        res: 'tg(30°) · tg(60°) = (√3/3) · √3 = 3/3 = 1 (são ângulos complementares!).'
      },
      {
        id: 'm100-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 90,
        q: 'Um quadrado tem diagonal medindo <strong>8√2 cm</strong>. Usando a trigonometria de <strong>45°</strong>, qual é o <strong>perímetro</strong> desse quadrado?',
        alts: ['16 cm', '32 cm', '32√2 cm', '64 cm'],
        correta: 1,
        res: 'sen(45°) = ℓ / (8√2) ⇒ √2/2 = ℓ / (8√2) ⇒ ℓ = 8 cm. Perímetro = 4 · 8 = 32 cm.'
      },
      {
        id: 'm100-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 100–101', tempo: 90,
        q: 'A altura de um triângulo equilátero mede <strong>6√3 cm</strong>. Qual é a medida do <strong>lado</strong> desse triângulo?',
        alts: ['6 cm', '9 cm', '12√3 cm', '12 cm'],
        correta: 3,
        res: 'sen(60°) = (6√3) / ℓ ⇒ √3/2 = (6√3) / ℓ ⇒ ℓ = 12 cm.'
      }
    ]
  };

  // =========================================================================
  // [52] Livro 5 • Cap. 12 • Módulo 102 (regular)
  // Situações-problema
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l05-mod-102'] = {
    titulo: 'Situações-problema',
    referencia: 'Livro 5 • Grupo 6 • Módulo 102',
    moduloAnterior: 'Razões trigonométricas de 30°, 45° e 60°',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 100 e 101',
      titulo: 'O Essencial: Razões Exatas de 30°, 45° e 60°',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 100 e 101: ângulos notáveis 30°, 45° e 60°',
        '30° • 45° • 60°', 'Valores exatos com radicais',
        ['1. SENO', '30°: 1/2  •  45°: √2/2', '60°: √3/2'],
        ['2. COSSENO', '30°: √3/2  •  45°: √2/2', '60°: 1/2'],
        ['3. TANGENTE', '30°: √3/3  •  45°: 1', '60°: √3'],
        ['4. ORIGEM', 'Quadrado (45°)', 'Equilátero (30° e 60°)']
      ),
      pontos: [
        'Senos de 30°, 45° e 60°: <strong>1/2, √2/2, √3/2</strong>. Cossenos vêm invertidos: <strong>√3/2, √2/2, 1/2</strong>.',
        'Tangentes notáveis: <strong>tg(30°) = √3/3</strong>, <strong>tg(45°) = 1</strong> e <strong>tg(60°) = √3</strong>.',
        'Quando o radical aparece no denominador, lembre-se de <strong>racionalizar</strong> multiplicando em cima e em baixo.'
      ]
    },

    abertura: [
      {
        id: 'm102-a01', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 30,
        q: 'Qual é o valor exato de <strong>sen(60°)</strong>?',
        alts: [F('1', '2'), F('√2', '2'), F('√3', '2'), '√3'],
        correta: 2,
        res: 'Na tabela dos notáveis, sen(60°) = √3/2.'
      },
      {
        id: 'm102-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 30,
        q: 'Entre os ângulos notáveis 30°, 45° e 60°, qual apresenta a <strong>maior tangente</strong>?',
        alts: ['60° (tg = √3)', '30° (tg = √3/3)', '45° (tg = 1)', 'Todas são iguais'],
        correta: 0,
        res: 'A tangente cresce de 1° a 89°: tg(30°) ≈ 0,58 < tg(45°) = 1 < tg(60°) ≈ 1,73.'
      },
      {
        id: 'm102-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 30,
        q: 'A diagonal de um quadrado de lado ℓ forma com cada lado um ângulo de:',
        alts: ['30°', '45°', '60°', '90°'],
        correta: 1,
        res: 'A diagonal bissecta o ângulo reto de 90°, formando dois ângulos de 45°.'
      },
      {
        id: 'm102-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 30,
        q: 'Ao traçar a altura de um triângulo equilátero, dividimos a figura em dois triângulos retângulos cujos ângulos agudos são:',
        alts: ['45° e 45°', '20° e 70°', '15° e 75°', '30° e 60°'],
        correta: 3,
        res: 'A altura também é bissetriz do ângulo de 60°, gerando ângulos de 30° e 60°.'
      },
      {
        id: 'm102-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 30,
        q: 'Quando racionalizamos uma fração como <strong>' + F('1', '√3') + '</strong> multiplicando numerador e denominador por <strong>√3</strong>, o valor numérico da fração:',
        alts: [
          'Permanece exatamente o mesmo, apenas sem radical no denominador.',
          'Fica multiplicado por √3.',
          'Fica dividido por 3.',
          'Torna-se um número inteiro.'
        ],
        correta: 0,
        res: 'Multiplicar em cima e em baixo por √3 equivale a multiplicar por 1, gerando a fração equivalente √3/3.'
      },
      {
        id: 'm102-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 60,
        q: 'Qual é o valor de <strong>sen²(45°) + cos²(45°)</strong>?',
        alts: [F('1', '2'), '√2', '1', '2'],
        correta: 2,
        res: '(√2/2)² + (√2/2)² = 2/4 + 2/4 = 1 (também garantido pela identidade fundamental).'
      },
      {
        id: 'm102-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 60,
        q: 'Se uma escada apoiada no chão forma <strong>45°</strong> com o solo e sua base está a <strong>5 m</strong> da parede, a altura que ela alcança na parede é:',
        alts: ['5√2 m', '5 m', '5√3 m', '10 m'],
        correta: 1,
        res: 'tg(45°) = h / 5 ⇒ 1 = h / 5 ⇒ h = 5 m.'
      },
      {
        id: 'm102-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 100–101', tempo: 60,
        q: 'Entre os ângulos notáveis, qual possui o <strong>menor seno</strong>?',
        alts: ['45°', '60°', 'Todos têm o mesmo seno', '30°'],
        correta: 3,
        res: 'sen(30°) = 0,5 < sen(45°) ≈ 0,71 < sen(60°) ≈ 0,87.'
      }
    ],

    fechamento: [
      {
        id: 'm102-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 30,
        q: 'Os ângulos de <strong>elevação</strong> e de <strong>depressão</strong> são sempre medidos a partir de qual referência?',
        alts: [
          'A linha vertical da parede ou torre.',
          'A linha horizontal dos olhos do observador.',
          'O ponto médio da hipotenusa.',
          'A bissetriz do ângulo reto.'
        ],
        correta: 1,
        res: 'Tanto elevação (acima) quanto depressão (abaixo) são sempre medidos em relação à linha horizontal!'
      },
      {
        id: 'm102-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 30,
        q: 'Um vigia no alto de um farol olha um barco sob ângulo de depressão de <strong>30°</strong>. Por que o ângulo de elevação do barco até o topo do farol também mede <strong>30°</strong>?',
        svg: mkTeodolito('Farol com ângulo de depressão de 30 graus igual ao de elevação', {
          titulo: 'Depressão = Elevação (alternos internos)',
          comObs: false, ang: '30°', depressao: true, angDep: '30°', dist: 'd', alt: '60 m'
        }),
        alts: [
          'Porque as duas horizontais são paralelas e os ângulos são alternos internos.',
          'Porque todo triângulo retângulo é isósceles.',
          'Porque a soma de ângulos agudos é sempre 60°.',
          'Porque a altura do farol é sempre igual à distância d.'
        ],
        correta: 0,
        res: 'A linha horizontal do topo e a superfície horizontal do mar são paralelas; a visada é transversal, formando ângulos alternos internos congruentes.'
      },
      {
        id: 'm102-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 30,
        q: 'Ao resolver um problema envolvendo um <strong>trapézio</strong> ou um <strong>triângulo não retângulo</strong> com ângulo notável, qual é o primeiro passo estratégico?',
        alts: [
          'Aplicar diretamente sen = CO/H sem nenhum traçado.',
          'Multiplicar todos os lados por 2.',
          'Traçar alturas auxiliares para formar triângulos retângulos.',
          'Somar todos os ângulos internos.'
        ],
        correta: 2,
        res: 'Seno, cosseno e tangente exigem um triângulo retângulo; traçar a altura cria essa figura auxiliar.'
      },
      {
        id: 'm102-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 30,
        q: 'À medida que um observador <strong>se aproxima</strong> em linha reta de uma torre vertical, o que acontece com o <strong>ângulo de elevação</strong> até o topo?',
        alts: [
          'Diminui até se tornar 0°.',
          'Permanece constante.',
          'Passa a ser um ângulo de depressão.',
          'Aumenta, pois precisa olhar cada vez mais para cima.'
        ],
        correta: 3,
        res: 'Com a altura fixa e a distância d diminuindo, a razão tg(α) = h/d cresce, portanto o ângulo α aumenta.'
      },
      {
        id: 'm102-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 30,
        q: 'Um erro frequente ao usar ângulo de <strong>depressão</strong> de 30° é marcar 30° entre a linha de visada e:',
        alts: [
          'A parede vertical do farol (trocando por seu complementar 60°).',
          'A linha horizontal do topo.',
          'O raio paralelo ao nível do mar.',
          'A reta horizontal superior.'
        ],
        correta: 0,
        res: 'A depressão é sempre a partir da horizontal; marcar contra a parede vertical gera o complemento 60°.'
      },
      {
        id: 'm102-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 30,
        q: 'Quando o problema fornece apenas <strong>lados</strong> de um triângulo retângulo (sem ângulos agudos), qual ferramenta é mais adequada?',
        alts: [
          'Tabela trigonométrica de 30°, 45° e 60°.',
          'Ângulo de depressão.',
          'Teorema de Pitágoras ou relações métricas.',
          'Apenas a razão tangente.'
        ],
        correta: 2,
        res: 'Sem ângulos agudos dados, usamos Pitágoras e as relações métricas no triângulo retângulo.'
      },
      {
        id: 'm102-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 60,
        q: 'Do topo de um farol a <strong>60 m</strong> do mar, avista-se um barco sob depressão de <strong>30°</strong>. Usando <strong>√3 ≈ 1,73</strong>, a distância horizontal do barco ao pé do farol é aproximadamente:',
        alts: ['34,6 m', '103,8 m', '84,6 m', '120,0 m'],
        correta: 1,
        res: 'tg(30°) = 60/d ⇒ √3/3 = 60/d ⇒ d = 60√3 ≈ 60 · 1,73 = 103,8 m.'
      },
      {
        id: 'm102-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 60,
        q: 'Um cabo de pipa esticado mede <strong>40 m</strong> e forma ângulo de elevação de <strong>30°</strong> com o solo. Desprezando a altura da mão da criança, a pipa está a:',
        alts: ['20 m', '20√2 m', '20√3 m', '40√3 m'],
        correta: 0,
        res: 'sen(30°) = h/40 ⇒ 1/2 = h/40 ⇒ h = 20 m.'
      },
      {
        id: 'm102-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 60,
        q: 'Um observador de <strong>1,6 m</strong> de altura vê o topo de uma árvore a <strong>20 m</strong> de distância sob ângulo de elevação de <strong>45°</strong>. A altura total da árvore é:',
        alts: ['18,4 m', '20,0 m', '21,6 m', '22,0 m'],
        correta: 2,
        res: 'Δh = 20 · tg(45°) = 20 m. Somando os olhos: H = 20 + 1,6 = 21,6 m.'
      },
      {
        id: 'm102-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 60,
        q: 'Um prédio projeta sombra de <strong>10 m</strong> quando os raios solares formam <strong>60°</strong> com o solo. A altura exata do prédio é:',
        alts: ['10√3/3 m', '5√3 m', '10 m', '10√3 m'],
        correta: 3,
        res: 'tg(60°) = h / 10 ⇒ √3 = h / 10 ⇒ h = 10√3 m.'
      },
      {
        id: 'm102-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 90,
        q: 'Em um problema de <strong>dupla visada</strong>, uma pessoa vê o topo de um edifício sob <strong>30°</strong>. Ela caminha <strong>40 m</strong> em direção ao prédio e o ângulo passa a ser <strong>60°</strong>. A altura exata do edifício (acima dos olhos) é:',
        alts: ['10√3 m', '40√3 m', '20 m', '20√3 m'],
        correta: 3,
        res: 'Na segunda posição, x = h/√3; na primeira, x + 40 = h√3. Subtraindo: h(√3 − 1/√3) = 40 ⇒ (2h/√3) = 40 ⇒ h = 20√3 m.'
      },
      {
        id: 'm102-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 5 • Mód. 102', tempo: 90,
        q: 'Um trapézio retângulo tem base menor <strong>6 cm</strong>, altura <strong>4√3 cm</strong> e o lado oblíquo forma <strong>60°</strong> com a base maior. Qual é a medida da <strong>base maior</strong>?',
        alts: ['8 cm', '10 cm', '12 cm', '14 cm'],
        correta: 1,
        res: 'Tracemos a altura auxiliar formando um triângulo retângulo de cateto oposto 4√3 e ângulo 60°: tg(60°) = 4√3 / x ⇒ x = 4 cm. Logo, B = 6 + 4 = 10 cm.'
      }
    ]
  };

  // =========================================================================
  // [53] Livro 6 • Cap. 13 • Módulos 103 e 104 (OPENER)
  // Função – Noções elementares
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-103-104'] = {
    titulo: 'Função – Noções elementares',
    referencia: 'Livro 6 • Grupo 7 • Módulos 103 e 104',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'm103-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 30,
        q: 'Na escrita <strong>y = f(x)</strong>, qual papel desempenham as variáveis <strong>x</strong> e <strong>y</strong>?',
        alts: [
          'x é a variável dependente e y é a independente.',
          'x é a variável independente (entrada) e y é a dependente (saída).',
          'Ambas são sempre constantes numéricas.',
          'x e y representam apenas números positivos.'
        ],
        correta: 1,
        res: 'Em y = f(x), escolhemos x (variável independente / entrada) e obtemos y (variável dependente / saída).'
      },
      {
        id: 'm103-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 30,
        q: 'Para que uma relação entre o conjunto <strong>A (Domínio)</strong> e o conjunto <strong>B (Contradomínio)</strong> seja uma <strong>função</strong>, é obrigatório que:',
        alts: [
          'Todos os elementos de B recebam exatamente uma flecha.',
          'Sobrem elementos sem flecha em A.',
          'Todo elemento de A tenha uma e apenas uma flecha saindo para B.',
          'A e B possuam obrigatoriamente a mesma quantidade de elementos.'
        ],
        correta: 2,
        res: 'Regra de ouro: nenhum elemento do domínio fica sem flecha e nenhum elemento do domínio dispara mais de uma flecha.'
      },
      {
        id: 'm103-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 30,
        q: 'Observe o diagrama de flechas de <strong>f(x) = 2x</strong> abaixo. Qual é o <strong>Conjunto Imagem Im(f)</strong>?',
        svg: mkDiagramaFlechas('Diagrama de flechas de A={1,2,3} para B={2,4,6,8} com f(x)=2x', {
          titulo: 'f(x) = 2x de A em B',
          A: ['1', '2', '3'],
          B: ['2', '4', '6', '8'],
          setas: [['1', '2'], ['2', '4'], ['3', '6']],
          nota: 'O elemento 8 não recebeu flecha'
        }),
        alts: ['{2, 4, 6}', '{1, 2, 3}', '{2, 4, 6, 8}', '{8}'],
        correta: 0,
        res: 'A imagem reúne apenas os valores de B realmente atingidos pelas flechas: Im(f) = {2, 4, 6}.'
      },
      {
        id: 'm103-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 30,
        q: 'Sobre a relação entre o conjunto <strong>Imagem (Im)</strong> e o <strong>Contradomínio (CD)</strong> de qualquer função, é sempre correto afirmar que:',
        alts: [
          'CD ⊂ Im (sempre sobram elementos em Im).',
          'Im e CD não têm elementos em comum.',
          'Im nunca pode ser igual a CD.',
          'Im ⊂ CD (ou Im = CD), pois a imagem está contida no contradomínio.'
        ],
        correta: 3,
        res: 'Toda saída atingida pertence ao contradomínio, portanto a imagem é sempre um subconjunto do contradomínio.'
      },
      {
        id: 'm103-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 30,
        q: 'O perímetro de um quadrado é dado por <strong>P(x) = 4x</strong>, onde x é a medida do lado. Se dobrarmos o lado x, o perímetro P:',
        alts: [
          'Dobra também.',
          'Aumenta em 4 unidades.',
          'Quadruplica.',
          'Permanece constante.'
        ],
        correta: 0,
        res: 'P(2x) = 4 · (2x) = 2 · (4x) = 2·P(x). O perímetro é diretamente proporcional ao lado.'
      },
      {
        id: 'm103-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 30,
        q: 'Observe o diagrama abaixo. Por que essa relação de A em B <strong>NÃO</strong> é uma função?',
        svg: mkDiagramaFlechas('Diagrama de relação que não é função porque 2 tem duas setas', {
          titulo: 'Relação de A em B',
          A: ['1', '2', '3'],
          B: ['5', '6', '7'],
          setas: [['1', '5'], ['2', '6', '#dc2626'], ['2', '7', '#dc2626'], ['3', '7']],
          nota: 'Observe o elemento 2 no conjunto A'
        }),
        alts: [
          'Porque o elemento 7 recebe duas flechas.',
          'Porque o elemento 2 de A dispara duas flechas distintas para B.',
          'Porque os conjuntos A e B têm três elementos.',
          'Porque o elemento 5 recebe uma flecha de 1.'
        ],
        correta: 1,
        res: 'Um mesmo elemento do domínio (x = 2) não pode ter duas imagens diferentes (6 e 7). Já dois valores de A apontando para o mesmo valor de B é permitido!'
      },
      {
        id: 'm103-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 60,
        q: 'Dada a função <strong>f(x) = 3x − 2</strong>, qual é o valor de <strong>f(4) + f(0)</strong>?',
        alts: ['10', '12', '8', '6'],
        correta: 2,
        res: 'f(4) = 3·4 − 2 = 10 e f(0) = 3·0 − 2 = −2. Assim, f(4) + f(0) = 10 + (−2) = 8.'
      },
      {
        id: 'm103-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 60,
        q: 'Para a função <strong>f(x) = −12 − 3x</strong> com domínio <strong>D = {−2, −1, 0, 1}</strong>, qual é o conjunto imagem <strong>Im(f)</strong>?',
        alts: [
          '{−15, −12, −9, −6}',
          '{−18, −15, −12, −9}',
          '{−9, −6, −3, 0}',
          '{6, 9, 12, 15}'
        ],
        correta: 0,
        res: 'f(−2) = −6, f(−1) = −9, f(0) = −12 e f(1) = −15. Logo, Im(f) = {−15, −12, −9, −6}.'
      },
      {
        id: 'm103-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 60,
        q: 'Na função <strong>f(x) = 2x + 5</strong>, qual elemento x do domínio possui imagem igual a <strong>17</strong>?',
        alts: ['5', '7', '11', '6'],
        correta: 3,
        res: '2x + 5 = 17 ⇒ 2x = 12 ⇒ x = 6.'
      },
      {
        id: 'm103-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 60,
        q: 'Em uma função de A em B, é permitido que dois elementos <strong>diferentes</strong> do domínio A tenham a <strong>mesma</strong> imagem em B?',
        alts: [
          'Não, cada imagem pode receber no máximo uma flecha.',
          'Sim, desde que cada elemento de A tenha uma única saída.',
          'Somente quando A e B são conjuntos vazios.',
          'Somente em funções do 1º grau.'
        ],
        correta: 1,
        res: 'Sim! Por exemplo, em f(x) = x², tanto x = −2 quanto x = +2 têm imagem 4, e continua sendo função.'
      },
      {
        id: 'm103-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 90,
        q: 'Considere a função <strong>f(x) = x² − 1</strong> definida para <strong>D = {−2, −1, 0, 1, 2}</strong>. Quantos elementos possui o conjunto imagem <strong>Im(f)</strong>?',
        alts: ['2', '5', '3', '4'],
        correta: 2,
        res: 'f(−2) = f(2) = 3; f(−1) = f(1) = 0; f(0) = −1. Sem repetir elementos: Im(f) = {−1, 0, 3}, logo 3 elementos.'
      },
      {
        id: 'm103-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 103–104', tempo: 90,
        q: 'Sabe-se que <strong>f(x) = 3x + k</strong> satisfaz <strong>f(2) = 11</strong>. Qual é o valor de <strong>f(−1)</strong>?',
        alts: ['−8', '−1', '5', '2'],
        correta: 3,
        res: 'f(2) = 6 + k = 11 ⇒ k = 5. Logo f(x) = 3x + 5, e f(−1) = 3(−1) + 5 = 2.'
      }
    ]
  };

  // =========================================================================
  // [54] Livro 6 • Cap. 13 • Módulo 105 (regular)
  // Sistema de coordenadas cartesianas
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-105'] = {
    titulo: 'Sistema de coordenadas cartesianas',
    referencia: 'Livro 6 • Grupo 7 • Módulo 105',
    moduloAnterior: 'Função – Noções elementares',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 103 e 104',
      titulo: 'O Essencial: Função, Domínio, Contradomínio e Imagem',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 103 e 104: noções elementares de função',
        'Função y = f(x)', 'Dependência entre grandezas',
        ['1. VARIÁVEIS', 'x: entrada (independente)', 'y: saída (dependente)'],
        ['2. REGRA DE OURO', 'Todo x ∈ D tem', '1 única flecha para B'],
        ['3. CONJUNTOS', 'D (Domínio) e CD', 'Im(f) = saídas atingidas'],
        ['4. RELAÇÃO', 'Im ⊂ CD (ou Im = CD)', 'Dois x podem ter mesmo y']
      ),
      pontos: [
        'Em <strong>y = f(x)</strong>, cada entrada <strong>x</strong> (independente) gera exatamente uma única saída <strong>y</strong> (dependente).',
        'No diagrama de flechas, não pode <strong>sobrar elemento sem flecha</strong> nem sair <strong>duas flechas</strong> do mesmo x.',
        'O conjunto <strong>Imagem Im(f)</strong> reúne apenas os valores de saída realmente atingidos (sempre Im ⊂ CD).'
      ]
    },

    abertura: [
      {
        id: 'm105-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Em uma função <strong>y = f(x)</strong>, o conjunto de todas as entradas possíveis é chamado de:',
        alts: ['Imagem', 'Contradomínio', 'Domínio', 'Variável dependente'],
        correta: 2,
        res: 'O conjunto de partida (valores permitidos para x) é o Domínio da função.'
      },
      {
        id: 'm105-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Em uma relação de A em B, se um elemento de A fica <strong>sem nenhuma flecha</strong>, essa relação:',
        alts: [
          'Não é função.',
          'É função constante.',
          'É função do 1º grau.',
          'É função com imagem vazia.'
        ],
        correta: 0,
        res: 'Para ser função, TODOS os elementos do domínio A precisam estar associados a um único elemento de B.'
      },
      {
        id: 'm105-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'O conjunto formado apenas pelas saídas efetivamente atingidas em uma função chama-se:',
        alts: ['Domínio', 'Conjunto Imagem', 'Contradomínio', 'Lei de formação'],
        correta: 1,
        res: 'O conjunto Imagem reúne exclusivamente os valores y atingidos por algum x do domínio.'
      },
      {
        id: 'm105-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Para <strong>f(x) = 5x − 3</strong>, qual é a imagem de <strong>x = 2</strong>?',
        alts: ['5', '10', '13', '7'],
        correta: 3,
        res: 'f(2) = 5 · 2 − 3 = 10 − 3 = 7.'
      },
      {
        id: 'm105-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'O valor pago em uma corrida de táxi depende da distância percorrida. Qual é a <strong>variável dependente</strong>?',
        alts: [
          'O valor pago na corrida.',
          'A distância percorrida.',
          'A cor do táxi.',
          'O número da placa.'
        ],
        correta: 0,
        res: 'O preço varia em função da distância; logo, o valor pago é a variável dependente (y).'
      },
      {
        id: 'm105-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 60,
        q: 'Dada <strong>f(x) = 2x + 1</strong> com domínio <strong>D = {−1, 0, 3}</strong>, o conjunto imagem é:',
        alts: ['{−1, 0, 6}', '{−2, 1, 7}', '{−1, 1, 7}', '{1, 3, 7}'],
        correta: 2,
        res: 'f(−1) = −1, f(0) = 1 e f(3) = 7. Portanto Im(f) = {−1, 1, 7}.'
      },
      {
        id: 'm105-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 60,
        q: 'Se <strong>f(x) = −2x + 10</strong>, para qual valor de x temos <strong>f(x) = 0</strong>?',
        alts: ['−5', '5', '10', '−10'],
        correta: 1,
        res: '−2x + 10 = 0 ⇒ 2x = 10 ⇒ x = 5.'
      },
      {
        id: 'm105-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 60,
        q: 'Qual afirmação sobre <strong>Im(f)</strong> e <strong>CD(f)</strong> é sempre verdadeira?',
        alts: [
          'Todo elemento de CD é obrigatoriamente imagem de algum x.',
          'O conjunto imagem nunca pode ser igual ao contradomínio.',
          'O domínio está sempre contido no contradomínio.',
          'Todo elemento de Im pertence necessariamente a CD.'
        ],
        correta: 3,
        res: 'Como Im(f) ⊂ CD(f), todo valor atingido pertence ao contradomínio, podendo ou não sobrar elementos sem flecha em CD.'
      }
    ],

    fechamento: [
      {
        id: 'm105-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 30,
        q: 'No par ordenado <strong>P(x; y)</strong>, quais são os nomes corretos dos eixos correspondentes a <strong>x</strong> e <strong>y</strong>?',
        alts: [
          'x: abscissas; y: ordenadas.',
          'x: ordenadas; y: abscissas.',
          'x: origem; y: quadrante.',
          'x: diagonal; y: altura.'
        ],
        correta: 0,
        res: 'O eixo horizontal x é o eixo das abscissas e o eixo vertical y é o eixo das ordenadas.'
      },
      {
        id: 'm105-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 30,
        q: 'Quais são os sinais das coordenadas (x; y) de um ponto no <strong>3º quadrante</strong>?',
        alts: ['(+ ; +)', '(− ; +)', '(− ; −)', '(+ ; −)'],
        correta: 2,
        res: 'No 3º quadrante (inferior esquerdo), tanto x quanto y são negativos: (− ; −).'
      },
      {
        id: 'm105-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 30,
        q: 'O ponto <strong>A(−3; 4)</strong> pertence a qual região do plano cartesiano?',
        alts: ['1º quadrante', '2º quadrante', '3º quadrante', 'Eixo y'],
        correta: 1,
        res: 'Abscissa negativa (x = −3 < 0) e ordenada positiva (y = 4 > 0) caracterizam o 2º quadrante.'
      },
      {
        id: 'm105-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 30,
        q: 'Observe o plano cartesiano abaixo. Quais são as coordenadas do ponto <strong>P</strong>?',
        svg: mkCart('Plano cartesiano com ponto P em (3; -2)', {
          titulo: 'Leitura de coordenadas',
          xMin: -4, xMax: 4, yMin: -4, yMax: 4,
          lbls: [
            { x: 2.3, y: 2.8, t: '1º Q', c: '#94a3b8', fs: 10 },
            { x: -2.3, y: 2.8, t: '2º Q', c: '#94a3b8', fs: 10 },
            { x: -2.3, y: -2.8, t: '3º Q', c: '#94a3b8', fs: 10 }
          ],
          pts: [{ x: 3, y: -2, cor: '#2563eb', t: 'P', dx: 8, dy: 4 }]
        }),
        alts: ['(−2; 3)', '(3; 2)', '(−3; −2)', '(3; −2)'],
        correta: 3,
        res: 'Primeiro lemos o eixo x (3 unidades à direita) e depois o eixo y (2 unidades abaixo): P(3; −2).'
      },
      {
        id: 'm105-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 30,
        q: 'O ponto <strong>B(0; −5)</strong> está localizado:',
        alts: [
          'Sobre o eixo das ordenadas (eixo y).',
          'Sobre o eixo das abscissas (eixo x).',
          'No 4º quadrante.',
          'No 3º quadrante.'
        ],
        correta: 0,
        res: 'Todo ponto com abscissa x = 0 está sobre o eixo y e não pertence a nenhum quadrante.'
      },
      {
        id: 'm105-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 30,
        q: 'Os pares ordenados <strong>(2; 5)</strong> e <strong>(5; 2)</strong> representam:',
        alts: [
          'O mesmo ponto, pois a ordem não importa.',
          'Dois pontos opostos em relação à origem.',
          'Dois pontos distintos no 1º quadrante, pois a ordem importa.',
          'Pontos sobre o eixo x.'
        ],
        correta: 2,
        res: 'Em um par ordenado (x; y), a ordem é fixa: trocar x por y altera a posição do ponto no plano.'
      },
      {
        id: 'm105-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 60,
        q: 'Determine o valor de <strong>k</strong> para que o ponto <strong>P(2k − 6; k + 1)</strong> pertença ao <strong>eixo das ordenadas (eixo y)</strong>:',
        alts: ['k = −1', 'k = 3', 'k = 6', 'k = 0'],
        correta: 1,
        res: 'Pertencer ao eixo y exige abscissa nula: 2k − 6 = 0 ⇒ 2k = 6 ⇒ k = 3 (o ponto fica em (0; 4)).'
      },
      {
        id: 'm105-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 60,
        q: 'Para que o ponto <strong>Q(m + 2; 3m − 9)</strong> esteja sobre o <strong>eixo x</strong>, devemos ter:',
        alts: ['m = −2', 'm = 0', 'm = 3', 'm = 9'],
        correta: 2,
        res: 'Estar sobre o eixo x exige ordenada nula: 3m − 9 = 0 ⇒ m = 3.'
      },
      {
        id: 'm105-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 60,
        q: 'Se <strong>a < 0</strong> e <strong>b > 0</strong>, então o ponto <strong>M(b; a)</strong> pertence ao:',
        alts: ['4º quadrante', '1º quadrante', '2º quadrante', '3º quadrante'],
        correta: 0,
        res: 'Atenção à ordem! A abscissa é b > 0 e a ordenada é a < 0: sinais (+ ; −) ⇒ 4º quadrante.'
      },
      {
        id: 'm105-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 60,
        q: 'Os pontos <strong>A(1; 1)</strong>, <strong>B(5; 1)</strong> e <strong>C(5; 4)</strong> são três vértices de um retângulo ABCD. Quais são as coordenadas do vértice <strong>D</strong>?',
        alts: ['(4; 5)', '(1; 5)', '(4; 1)', '(1; 4)'],
        correta: 3,
        res: 'A e D compartilham x = 1; C e D compartilham y = 4. Logo, D(1; 4).'
      },
      {
        id: 'm105-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 90,
        q: 'Se os pares ordenados <strong>(2x + 1; 7)</strong> e <strong>(9; y − 3)</strong> representam o <strong>mesmo ponto</strong> no plano cartesiano, qual é o valor de <strong>x + y</strong>?',
        alts: ['10', '14', '8', '16'],
        correta: 1,
        res: '2x + 1 = 9 ⇒ x = 4. E y − 3 = 7 ⇒ y = 10. Portanto, x + y = 4 + 10 = 14.'
      },
      {
        id: 'm105-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 105', tempo: 90,
        q: 'Qual é a <strong>área</strong> do triângulo retângulo formado pelos pontos <strong>O(0; 0)</strong>, <strong>A(6; 0)</strong> e <strong>B(0; 4)</strong> no plano cartesiano?',
        alts: ['24', '10', '20', '12'],
        correta: 3,
        res: 'A base sobre o eixo x mede 6 e a altura sobre o eixo y mede 4. Área = (6 · 4) / 2 = 12.'
      }
    ]
  };

  // =========================================================================
  // [55] Livro 6 • Cap. 13 • Módulos 106 e 107 (regular)
  // Função polinomial do 1º grau
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-106-107'] = {
    titulo: 'Função polinomial do 1º grau',
    referencia: 'Livro 6 • Grupo 7 • Módulos 106 e 107',
    moduloAnterior: 'Sistema de coordenadas cartesianas',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 105',
      titulo: 'O Essencial: Plano Cartesiano e Quadrantes',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 105: sistema de coordenadas cartesianas',
        'Plano Cartesiano', 'Pares ordenados P(x; y)',
        ['1. EIXOS E ORIGEM', 'x: abscissa • y: ordenada', 'Origem: O(0; 0)'],
        ['2. QUADRANTES', '1º (+;+)  •  2º (−;+)', '3º (−;−)  •  4º (+;−)'],
        ['3. SOBRE OS EIXOS', 'No eixo x: y = 0', 'No eixo y: x = 0'],
        ['4. ORDEM IMPORTA', '(2; 5) ≠ (5; 2)', 'Sempre (horizontal; vertical)']
      ),
      pontos: [
        'No par ordenado <strong>P(x; y)</strong>, x é a <strong>abscissa</strong> (horizontal) e y é a <strong>ordenada</strong> (vertical).',
        'Os quadrantes giram no sentido anti-horário: <strong>1º (+;+), 2º (−;+), 3º (−;−), 4º (+;−)</strong>.',
        'Pontos sobre os eixos não pertencem a nenhum quadrante: <strong>(x; 0)</strong> no eixo x e <strong>(0; y)</strong> no eixo y.'
      ]
    },

    abertura: [
      {
        id: 'm106-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 30,
        q: 'Qual nome recebe o eixo <strong>horizontal</strong> no plano cartesiano?',
        alts: ['Eixo das ordenadas', 'Eixo das abscissas', 'Origem', 'Quadrante principal'],
        correta: 1,
        res: 'O eixo horizontal (x) é o eixo das abscissas.'
      },
      {
        id: 'm106-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 30,
        q: 'Em qual quadrante se localiza o ponto <strong>(5; −3)</strong>?',
        alts: ['1º quadrante', '2º quadrante', '3º quadrante', '4º quadrante'],
        correta: 3,
        res: 'Com x > 0 e y < 0 (+ ; −), o ponto está no 4º quadrante.'
      },
      {
        id: 'm106-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 30,
        q: 'Todo ponto situado sobre o <strong>eixo x</strong> tem:',
        alts: ['Ordenada y = 0.', 'Abscissa x = 0.', 'x = y.', 'x e y negativos.'],
        correta: 0,
        res: 'Qualquer ponto do eixo x tem forma (x; 0), ou seja, ordenada igual a zero.'
      },
      {
        id: 'm106-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 30,
        q: 'As coordenadas da <strong>origem</strong> do sistema cartesiano são:',
        alts: ['(1; 1)', '(0; 1)', '(0; 0)', '(1; 0)'],
        correta: 2,
        res: 'Os eixos perpendiculares cruzam-se na origem O(0; 0).'
      },
      {
        id: 'm106-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 30,
        q: 'Os sinais de um ponto no <strong>2º quadrante</strong> são:',
        alts: ['(− ; +)', '(+ ; +)', '(+ ; −)', '(− ; −)'],
        correta: 0,
        res: 'No 2º quadrante (superior esquerdo), x < 0 e y > 0: (− ; +).'
      },
      {
        id: 'm106-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 60,
        q: 'Se o ponto <strong>P(k − 4; 7)</strong> pertence ao <strong>eixo y</strong>, então o valor de <strong>k</strong> é:',
        alts: ['−4', '7', '4', '0'],
        correta: 2,
        res: 'No eixo y, a abscissa é zero: k − 4 = 0 ⇒ k = 4.'
      },
      {
        id: 'm106-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 60,
        q: 'Em qual posição está o ponto <strong>A(−2; 0)</strong>?',
        alts: ['2º quadrante', 'Sobre o eixo x', '3º quadrante', 'Sobre o eixo y'],
        correta: 1,
        res: 'Como y = 0, o ponto está sobre o semieixo negativo das abscissas (eixo x), não pertencendo a quadrante.'
      },
      {
        id: 'm106-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 105', tempo: 60,
        q: 'Um ponto está no <strong>1º quadrante</strong> e tem abscissa igual ao dobro da ordenada. Qual ponto abaixo atende a essa condição?',
        alts: ['(2; 4)', '(−4; −2)', '(6; 0)', '(6; 3)'],
        correta: 3,
        res: 'No 1º quadrante ambos são positivos, e em (6; 3) temos x = 6 = 2 · 3.'
      }
    ],

    fechamento: [
      {
        id: 'm106-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 30,
        q: 'Na função polinomial do 1º grau <strong>f(x) = ax + b</strong>, qual condição é obrigatória para que ela seja realmente do 1º grau?',
        alts: ['b ≠ 0', 'a > 0', 'a ≠ 0', 'a = b'],
        correta: 2,
        res: 'Se a = 0, o termo ax desaparece e a função vira constante (y = b), deixando de ser do 1º grau.'
      },
      {
        id: 'm106-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 30,
        q: 'Na função <strong>y = 5 − 2x</strong>, quais são os coeficientes <strong>a</strong> e <strong>b</strong>?',
        alts: ['a = −2 e b = 5', 'a = 5 e b = −2', 'a = 2 e b = 5', 'a = 5 e b = 2'],
        correta: 0,
        res: 'O coeficiente a é sempre quem multiplica x (a = −2) e b é o termo independente (b = 5).'
      },
      {
        id: 'm106-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 30,
        q: 'Quando uma função do 1º grau possui <strong>b = 0</strong> (por exemplo, <strong>y = 2,5x</strong>), ela é chamada de:',
        alts: ['Função constante', 'Função linear', 'Função quadrática', 'Função nula'],
        correta: 1,
        res: 'Quando a ≠ 0 e b = 0, temos y = ax, chamada função linear (diretamente proporcional).'
      },
      {
        id: 'm106-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 30,
        q: 'Como se classifica a função <strong>y = 7</strong>?',
        alts: [
          'Função afim do 1º grau.',
          'Função linear.',
          'Função quadrática.',
          'Função constante (a = 0, não é do 1º grau).'
        ],
        correta: 3,
        res: 'Em y = 7 = 0·x + 7, o coeficiente a é zero; logo trata-se de uma função constante.'
      },
      {
        id: 'm106-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 30,
        q: 'Em uma função <strong>f(x) = ax + b</strong>, qual coeficiente representa o <strong>valor inicial f(0)</strong>?',
        alts: ['O coeficiente b.', 'O coeficiente a.', 'A razão a/b.', 'A soma a + b.'],
        correta: 0,
        res: 'Substituindo x = 0: f(0) = a·0 + b = b.'
      },
      {
        id: 'm106-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 30,
        q: 'Um aplicativo de transporte cobra taxa fixa de <strong>R$ 5,00</strong> mais <strong>R$ 2,00</strong> por quilômetro rodado (x). A lei de formação do preço P(x) é:',
        alts: ['P(x) = 5x + 2', 'P(x) = 7x', 'P(x) = 2x + 5', 'P(x) = 2x − 5'],
        correta: 2,
        res: 'Parte variável por km: a = 2. Taxa fixa inicial: b = 5. Logo, P(x) = 2x + 5.'
      },
      {
        id: 'm106-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 60,
        q: 'Um técnico cobra <strong>R$ 60,00</strong> de visita mais <strong>R$ 45,00</strong> por hora. Quanto pagará um cliente por <strong>3 horas</strong> de serviço?',
        alts: ['R$ 135,00', 'R$ 195,00', 'R$ 225,00', 'R$ 150,00'],
        correta: 1,
        res: 'V(x) = 45x + 60 ⇒ V(3) = 45·3 + 60 = 135 + 60 = R$ 195,00.'
      },
      {
        id: 'm106-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 60,
        q: 'No mesmo problema (<strong>V(x) = 45x + 60</strong>), se a conta total foi de <strong>R$ 285,00</strong>, quantas horas durou o serviço?',
        alts: ['4 horas', '6 horas', '5 horas', '7 horas'],
        correta: 2,
        res: '45x + 60 = 285 ⇒ 45x = 225 ⇒ x = 225 / 45 = 5 horas.'
      },
      {
        id: 'm106-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 60,
        q: 'Qual tipo de função do 1º grau representa sempre <strong>grandezas diretamente proporcionais</strong>?',
        alts: ['Função linear (y = ax).', 'Função constante (y = b).', 'Função afim com b > 0.', 'Função com a < 0 e b ≠ 0.'],
        correta: 0,
        res: 'Na função linear y = ax, a razão y/x = a é constante e o gráfico passa pela origem (0; 0).'
      },
      {
        id: 'm106-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 60,
        q: 'Para que valor de <strong>m</strong> a função <strong>f(x) = (m − 4)x + 9</strong> deixa de ser do 1º grau?',
        alts: ['m = −4', 'm = 0', 'm = −9', 'm = 4'],
        correta: 3,
        res: 'Ela deixa de ser do 1º grau quando o coeficiente a = m − 4 se anula: m = 4.'
      },
      {
        id: 'm106-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 90,
        q: 'Em uma função afim <strong>f(x) = ax + b</strong>, sabe-se que <strong>f(1) = 7</strong> e <strong>f(4) = 19</strong>. Qual é a lei de formação dessa função?',
        alts: ['f(x) = 3x + 4', 'f(x) = 4x + 3', 'f(x) = 4x + 7', 'f(x) = 2x + 5'],
        correta: 1,
        res: 'a = (19 − 7) / (4 − 1) = 12 / 3 = 4. Como f(1) = 4·1 + b = 7, temos b = 3. Logo, f(x) = 4x + 3.'
      },
      {
        id: 'm106-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 106–107', tempo: 90,
        q: 'Um reservatório com <strong>800 L</strong> de água esvazia a uma vazão constante de <strong>25 L por minuto</strong>. Depois de quantos minutos restarão exatamente <strong>300 L</strong>?',
        alts: ['12 min', '16 min', '32 min', '20 min'],
        correta: 3,
        res: 'V(t) = 800 − 25t. Fazendo V(t) = 300: 25t = 500 ⇒ t = 20 minutos.'
      }
    ]
  };

  // =========================================================================
  // [56] Livro 6 • Cap. 13 • Módulos 108 e 109 (regular)
  // Gráfico da função polinomial do 1º grau
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-108-109'] = {
    titulo: 'Gráfico da função polinomial do 1º grau',
    referencia: 'Livro 6 • Grupo 7 • Módulos 108 e 109',
    moduloAnterior: 'Função polinomial do 1º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 106 e 107',
      titulo: 'O Essencial: Função Polinomial do 1º Grau (y = ax + b)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 106 e 107: função polinomial do 1º grau',
        'f(x) = ax + b', 'Com a, b ∈ ℝ e a ≠ 0',
        ['1. COEFICIENTE a', 'Multiplica x', 'Taxa de variação'],
        ['2. COEFICIENTE b', 'Termo independente', 'Valor inicial f(0)'],
        ['3. FUNÇÃO LINEAR', 'a ≠ 0 e b = 0 → y = ax', 'Diretamente proporcional'],
        ['4. CONSTANTE', 'a = 0 → y = b', 'Não é do 1º grau']
      ),
      pontos: [
        'Na função afim <strong>f(x) = ax + b (a ≠ 0)</strong>, <strong>a</strong> é a taxa de variação e <strong>b</strong> é o valor inicial.',
        'Cuidado com a ordem: em <strong>y = 5 − 2x</strong>, temos <strong>a = −2</strong> e <strong>b = 5</strong>.',
        'Se <strong>b = 0</strong>, a função é <strong>linear</strong> (proporcionalidade direta); se <strong>a = 0</strong>, é <strong>constante</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm108-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 30,
        q: 'Na função <strong>f(x) = 7x − 3</strong>, o coeficiente <strong>b</strong> (termo independente) é:',
        alts: ['7', '3', '−3', '4'],
        correta: 2,
        res: 'O termo independente é b = −3 (o valor de f(0)).'
      },
      {
        id: 'm108-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 30,
        q: 'Qual função abaixo é uma <strong>função linear</strong>?',
        alts: ['y = 4x', 'y = 4x + 1', 'y = 4', 'y = x²'],
        correta: 0,
        res: 'A função linear tem a forma y = ax, com a ≠ 0 e b = 0.'
      },
      {
        id: 'm108-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 30,
        q: 'Na expressão <strong>y = 10 − 3x</strong>, quem é o coeficiente angular <strong>a</strong>?',
        alts: ['10', '−3', '3', '7'],
        correta: 1,
        res: 'O coeficiente a é sempre o número que multiplica x: a = −3.'
      },
      {
        id: 'm108-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 30,
        q: 'Para que <strong>f(x) = ax + b</strong> seja uma função do 1º grau, qual valor <strong>a</strong> NÃO pode assumir?',
        alts: ['1', '−1', '0,5', '0'],
        correta: 3,
        res: 'Se a = 0, a função se torna constante (y = b).'
      },
      {
        id: 'm108-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 30,
        q: 'Se um estacionamento cobra <strong>R$ 8,00</strong> fixos mais <strong>R$ 5,00</strong> por hora, qual é o valor para <strong>2 horas</strong>?',
        alts: ['R$ 18,00', 'R$ 13,00', 'R$ 21,00', 'R$ 16,00'],
        correta: 0,
        res: 'P(2) = 5·2 + 8 = 10 + 8 = R$ 18,00.'
      },
      {
        id: 'm108-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 60,
        q: 'Dada <strong>f(x) = −2x + 6</strong>, qual é o valor de <strong>f(3)</strong>?',
        alts: ['12', '3', '0', '−6'],
        correta: 2,
        res: 'f(3) = −2·3 + 6 = −6 + 6 = 0.'
      },
      {
        id: 'm108-m02', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 60,
        q: 'A função <strong>y = −5</strong> é classificada como:',
        alts: ['Afim decrescente', 'Constante', 'Linear negativa', 'Quadrática'],
        correta: 1,
        res: 'Como a = 0, o valor de y é sempre −5, configurando uma função constante.'
      },
      {
        id: 'm108-m03', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 106–107', tempo: 60,
        q: 'Em <strong>f(x) = 3x + b</strong>, sabe-se que <strong>f(0) = −4</strong>. O valor de <strong>f(2)</strong> é:',
        alts: ['−4', '10', '−10', '2'],
        correta: 3,
        res: 'Como f(0) = b = −4, temos f(x) = 3x − 4. Assim f(2) = 6 − 4 = 2.'
      }
    ],

    fechamento: [
      {
        id: 'm108-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 30,
        q: 'Qual é o formato do gráfico de uma função polinomial do 1º grau definida em <strong>ℝ</strong>, e quantos pontos distintos bastam para traçá-lo?',
        alts: [
          'Uma reta; bastam 2 pontos distintos.',
          'Uma parábola; bastam 3 pontos.',
          'Uma reta; são necessários no mínimo 5 pontos.',
          'Uma curva em V; bastam 2 pontos.'
        ],
        correta: 0,
        res: 'O gráfico de y = ax + b (D = ℝ) é sempre uma reta, e por dois pontos distintos passa uma única reta.'
      },
      {
        id: 'm108-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 30,
        q: 'Quando o coeficiente <strong>a</strong> é <strong>negativo (a < 0)</strong>, a reta da função y = ax + b é:',
        alts: [
          'Crescente (sobe da esquerda para a direita).',
          'Horizontal (paralela ao eixo x).',
          'Decrescente (desce da esquerda para a direita).',
          'Vertical (paralela ao eixo y).'
        ],
        correta: 2,
        res: 'Quando a < 0, aumentar x faz y diminuir, portanto a função é decrescente.'
      },
      {
        id: 'm108-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 30,
        q: 'Em qual ponto a reta de <strong>y = ax + b</strong> corta sempre o <strong>eixo y</strong>?',
        alts: ['(b; 0)', '(0; b)', '(a; 0)', '(0; a)'],
        correta: 1,
        res: 'No eixo y fazemos x = 0, obtendo y = b; logo o intercepto é o ponto (0; b).'
      },
      {
        id: 'm108-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 30,
        q: 'O gráfico de uma <strong>função constante y = b</strong> é:',
        alts: [
          'Uma reta crescente que passa pela origem.',
          'Uma reta decrescente.',
          'Apenas um ponto sobre o eixo x.',
          'Uma reta horizontal paralela ao eixo x.'
        ],
        correta: 3,
        res: 'Em y = b (a = 0), todos os pontos têm a mesma ordenada b, formando uma reta horizontal.'
      },
      {
        id: 'm108-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 30,
        q: 'Observe o gráfico abaixo. Quais são o corte no eixo y e o <strong>zero da função</strong>?',
        svg: mkCart('Reta y = 2x - 4 cortando eixo y em (0;-4) e eixo x em (2;0)', {
          titulo: 'Reta y = 2x − 4',
          xMin: -2, xMax: 4, yMin: -5, yMax: 3,
          retas: [{ a: 2, b: -4, cor: '#2563eb' }],
          pts: [
            { x: 0, y: -4, cor: '#dc2626', t: 'B(0; −4)', dx: 8, dy: 4 },
            { x: 2, y: 0, cor: '#059669', t: 'R(2; 0)', dx: 6, dy: -8 }
          ]
        }),
        alts: [
          'B(0; −4) e R(2; 0)',
          'B(0; 2) e R(−4; 0)',
          'B(−4; 0) e R(0; 2)',
          'B(0; 4) e R(−2; 0)'
        ],
        correta: 0,
        res: 'Lendo direto nos eixos: intercepto em y é B(0; −4) e zero (corte em x) é R(2; 0).'
      },
      {
        id: 'm108-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 30,
        q: 'O <strong>zero (ou raiz)</strong> de uma função do 1º grau é o valor de x para o qual:',
        alts: ['x = 0', 'a = 0', 'y = 0', 'b = 0'],
        correta: 2,
        res: 'O zero da função é o ponto onde o gráfico encontra o eixo x, isto é, onde y = f(x) = 0.'
      },
      {
        id: 'm108-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 60,
        q: 'Qual é o <strong>zero da função</strong> <strong>y = −2x + 6</strong> e onde ela corta o eixo y?',
        alts: [
          'Zero x = −3 e corte (0; 6)',
          'Zero x = 3 e corte (0; 6)',
          'Zero x = 6 e corte (0; −2)',
          'Zero x = 3 e corte (0; −6)'
        ],
        correta: 1,
        res: 'Corte em y: (0; b) = (0; 6). Zero: −2x + 6 = 0 ⇒ 2x = 6 ⇒ x = 3.'
      },
      {
        id: 'm108-m02', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 60,
        q: 'A fórmula geral do <strong>zero da função</strong> afim <strong>f(x) = ax + b</strong> (a ≠ 0) é:',
        alts: [
          'x = b / a',
          'x = −a / b',
          'x = −b / a',
          'x = a / b'
        ],
        correta: 2,
        res: 'Resolvendo ax + b = 0: ax = −b ⇒ x = −b / a.'
      },
      {
        id: 'm108-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 60,
        q: 'Classifique a função <strong>y = 3 − x</strong> e informe seu intercepto no eixo y:',
        alts: [
          'Decrescente; corte em (0; 3).',
          'Crescente; corte em (0; 3).',
          'Decrescente; corte em (0; −1).',
          'Crescente; corte em (0; −1).'
        ],
        correta: 0,
        res: 'Como a = −1 < 0, a função é decrescente. Como b = 3, corta o eixo y em (0; 3).'
      },
      {
        id: 'm108-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 60,
        q: 'Por que o gráfico de uma <strong>função linear (y = ax)</strong> sempre passa pela origem O(0; 0)?',
        alts: [
          'Porque a é sempre igual a zero.',
          'Porque a reta é sempre horizontal.',
          'Porque o zero da função é sempre 1.',
          'Porque b = 0, logo quando x = 0 temos y = a·0 = 0.'
        ],
        correta: 3,
        res: 'O intercepto (0; b) torna-se (0; 0) quando b = 0.'
      },
      {
        id: 'm108-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 90,
        q: 'Uma reta passa pelos pontos <strong>(0; 4)</strong> e <strong>(2; 0)</strong>. Qual é a lei de formação dessa função?',
        alts: ['y = 2x + 4', 'y = −2x + 4', 'y = −4x + 2', 'y = −x + 4'],
        correta: 1,
        res: 'Do ponto (0; 4) tiramos b = 4. Substituindo (2; 0): 2a + 4 = 0 ⇒ a = −2. Logo, y = −2x + 4.'
      },
      {
        id: 'm108-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 108–109', tempo: 90,
        q: 'Em qual ponto se cruzam as retas <strong>y = 2x − 1</strong> e <strong>y = −x + 5</strong>?',
        alts: ['(1; 1)', '(3; 2)', '(0; 5)', '(2; 3)'],
        correta: 3,
        res: 'Igualando: 2x − 1 = −x + 5 ⇒ 3x = 6 ⇒ x = 2. Substituindo: y = 2·2 − 1 = 3. Cruzam-se em (2; 3).'
      }
    ]
  };

  // =========================================================================
  // [57] Livro 6 • Cap. 14 • Módulos 110 e 111 (OPENER)
  // Função quadrática
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-110-111'] = {
    titulo: 'Função quadrática',
    referencia: 'Livro 6 • Grupo 7 • Módulos 110 e 111',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'm110-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 30,
        q: 'Na função polinomial do 2º grau <strong>f(x) = ax² + bx + c</strong>, qual condição é <strong>indispensável</strong>?',
        alts: ['b ≠ 0', 'c ≠ 0', 'a ≠ 0', 'a > 0'],
        correta: 2,
        res: 'Se a = 0, o termo ax² some e a função deixa de ser do 2º grau (passa a ser do 1º grau ou constante).'
      },
      {
        id: 'm110-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 30,
        q: 'Na função quadrática <strong>y = 5 − x²</strong>, quais são os coeficientes <strong>a, b e c</strong>?',
        alts: [
          'a = −1, b = 0, c = 5',
          'a = 5, b = −1, c = 0',
          'a = 1, b = 0, c = −5',
          'a = −1, b = 5, c = 0'
        ],
        correta: 0,
        res: 'Reordenando: y = −1·x² + 0·x + 5. Logo, a = −1, b = 0 e c = 5.'
      },
      {
        id: 'm110-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 30,
        q: 'Qual das funções abaixo <strong>É</strong> uma função polinomial do 2º grau?',
        alts: [
          'y = 3x + 7',
          'y = 2x³ − x²',
          'y = 8',
          'y = x(x + 2)'
        ],
        correta: 3,
        res: 'Desenvolvendo y = x(x + 2), obtemos y = x² + 2x, que tem a = 1 ≠ 0, b = 2 e c = 0.'
      },
      {
        id: 'm110-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 30,
        q: 'Em uma função quadrática <strong>f(x) = ax² + bx + c</strong>, qual coeficiente corresponde sempre ao valor de <strong>f(0)</strong>?',
        alts: ['a', 'c', 'b', 'a + b + c'],
        correta: 1,
        res: 'Substituindo x = 0: f(0) = a·0² + b·0 + c = c.'
      },
      {
        id: 'm110-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 30,
        q: 'Qual expressão abaixo representa uma <strong>“quadrática disfarçada”</strong> (na verdade, é do 1º grau)?',
        alts: [
          'y = (x + 2)² − x²',
          'y = x² + 2x + 1',
          'y = 4 − x²',
          'y = x(3 − x)'
        ],
        correta: 0,
        res: '(x + 2)² − x² = (x² + 4x + 4) − x² = 4x + 4. O termo x² se cancela!'
      },
      {
        id: 'm110-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 30,
        q: 'A área de um retângulo de lados <strong>x</strong> e <strong>(x + 2)</strong> é modelada por uma função:',
        alts: [
          'Linear: A(x) = 2x.',
          'Constante: A(x) = 2.',
          'Quadrática: A(x) = x² + 2x.',
          'Do 1º grau: A(x) = 4x + 4.'
        ],
        correta: 2,
        res: 'Área = base × altura = x(x + 2) = x² + 2x, uma função do 2º grau com a = 1, b = 2 e c = 0.'
      },
      {
        id: 'm110-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 60,
        q: 'Dada <strong>f(x) = −3x² + 4x − 2</strong>, calcule <strong>f(−3)</strong>:',
        alts: ['13', '−41', '−23', '−17'],
        correta: 1,
        res: 'f(−3) = −3·(−3)² + 4·(−3) − 2 = −3·9 − 12 − 2 = −27 − 12 − 2 = −41.'
      },
      {
        id: 'm110-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 60,
        q: 'Na função <strong>f(x) = −3x² + 4x − 2</strong>, quanto vale <strong>f(−3) + f(5)</strong>?',
        alts: ['−98', '−16', '−57', '−82'],
        correta: 0,
        res: 'f(−3) = −41 e f(5) = −3·25 + 20 − 2 = −75 + 18 = −57. Soma: −41 + (−57) = −98.'
      },
      {
        id: 'm110-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 60,
        q: 'Qual é o valor de <strong>m</strong> para que <strong>f(x) = (2m − 6)x² + 5x − 1</strong> <strong>NÃO</strong> seja uma função quadrática?',
        alts: ['m = −3', 'm = 0', 'm = 6', 'm = 3'],
        correta: 3,
        res: 'Precisamos anular o coeficiente de x²: 2m − 6 = 0 ⇒ 2m = 6 ⇒ m = 3.'
      },
      {
        id: 'm110-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 60,
        q: 'Em <strong>f(x) = x² − 5x + 6</strong>, qual é o valor de <strong>f(2) − f(0)</strong>?',
        alts: ['6', '0', '−6', '−4'],
        correta: 2,
        res: 'f(2) = 4 − 10 + 6 = 0 e f(0) = 6. Logo, f(2) − f(0) = 0 − 6 = −6.'
      },
      {
        id: 'm110-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 90,
        q: 'Um quadrado de lado <strong>x</strong> tem seu comprimento aumentado em 3 cm e sua largura reduzida em 1 cm, formando um retângulo. Qual função expressa a <strong>área A(x)</strong> desse retângulo?',
        alts: [
          'A(x) = x² − 3',
          'A(x) = x² − 2x − 3',
          'A(x) = x² + 4x − 3',
          'A(x) = x² + 2x − 3'
        ],
        correta: 3,
        res: 'A(x) = (x + 3)(x − 1) = x² − x + 3x − 3 = x² + 2x − 3.'
      },
      {
        id: 'm110-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 110–111', tempo: 90,
        q: 'Dada <strong>f(x) = 2x² − 3x + k</strong>, sabe-se que <strong>f(−1) = 9</strong>. Qual é o valor de <strong>f(2)</strong>?',
        alts: ['4', '6', '10', '8'],
        correta: 1,
        res: 'f(−1) = 2(1) − 3(−1) + k = 2 + 3 + k = 5 + k = 9 ⇒ k = 4. Então f(2) = 2(4) − 3(2) + 4 = 8 − 6 + 4 = 6.'
      }
    ]
  };

  // =========================================================================
  // [58] Livro 6 • Cap. 14 • Módulos 112 e 113 (regular)
  // Gráfico da função polinomial do 2º grau
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-112-113'] = {
    titulo: 'Gráfico da função polinomial do 2º grau',
    referencia: 'Livro 6 • Grupo 7 • Módulos 112 e 113',
    moduloAnterior: 'Função quadrática',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 110 e 111',
      titulo: 'O Essencial: Função Quadrática (y = ax² + bx + c)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 110 e 111: função quadrática',
        'f(x) = ax² + bx + c', 'Com a, b, c ∈ ℝ e a ≠ 0',
        ['1. COEFICIENTES', 'a acompanha x² (≠ 0)', 'b acompanha x • c = f(0)'],
        ['2. ARMADILHA', 'Desenvolva antes!', '(x+2)² − x² é do 1º grau'],
        ['3. VALOR NUMÉRICO', 'Use parênteses!', '−3·(−3)² = −3·(+9) = −27'],
        ['4. MODELAGEM', 'Áreas de retângulos', 'A(x) = x(x + k)']
      ),
      pontos: [
        'Em <strong>f(x) = ax² + bx + c</strong>, o coeficiente <strong>a</strong> multiplica x² e <strong>nunca pode ser zero</strong>.',
        'Cuidado ao calcular <strong>f(x)</strong> com negativos: em <strong>−x²</strong>, primeiro eleve ao quadrado e depois troque o sinal.',
        'O termo independente <strong>c</strong> é sempre igual ao valor de <strong>f(0)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm112-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Na função <strong>f(x) = ax² + bx + c</strong>, qual coeficiente garante que a função seja do <strong>2º grau</strong>?',
        alts: ['b ≠ 0', 'c ≠ 0', 'a ≠ 0', 'a = b'],
        correta: 2,
        res: 'Apenas a ≠ 0 é obrigatório; b e c podem ser zero.'
      },
      {
        id: 'm112-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Na função <strong>y = −x² + 2x + 3</strong>, o coeficiente <strong>a</strong> vale:',
        alts: ['−1', '1', '2', '3'],
        correta: 0,
        res: 'O sinal negativo diante de x² indica a = −1.'
      },
      {
        id: 'm112-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Em <strong>y = 4x² − 7</strong>, qual é o valor do coeficiente <strong>b</strong>?',
        alts: ['4', '0', '−7', '−4'],
        correta: 1,
        res: 'Como não há termo com x, temos b = 0 (e c = −7).'
      },
      {
        id: 'm112-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Para <strong>f(x) = x² − 4x + 3</strong>, qual é o valor de <strong>f(0)</strong>?',
        alts: ['−4', '1', '0', '3'],
        correta: 3,
        res: 'f(0) = c = 3.'
      },
      {
        id: 'm112-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Ao calcular <strong>−x²</strong> para <strong>x = −2</strong>, obtemos:',
        alts: ['−4', '+4', '+2', '−2'],
        correta: 0,
        res: 'Primeiro (−2)² = +4; depois o sinal de menos na frente resulta em −(+4) = −4.'
      },
      {
        id: 'm112-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 60,
        q: 'Se <strong>f(x) = x² − 4x + 3</strong>, quanto vale <strong>f(1) + f(3)</strong>?',
        alts: ['6', '−2', '0', '2'],
        correta: 2,
        res: 'f(1) = 1 − 4 + 3 = 0 e f(3) = 9 − 12 + 3 = 0. Soma: 0 + 0 = 0.'
      },
      {
        id: 'm112-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 60,
        q: 'Qual função abaixo é do <strong>2º grau</strong> após simplificar?',
        alts: [
          'y = x² − (x − 1)²',
          'y = x(x − 5) + 2',
          'y = (x + 3)² − x²',
          'y = 5x + 3'
        ],
        correta: 1,
        res: 'x(x − 5) + 2 = x² − 5x + 2 mantém o termo x² (a = 1 ≠ 0).'
      },
      {
        id: 'm112-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 60,
        q: 'Em <strong>f(x) = −2x² + 8</strong>, para <strong>x = −1</strong> e <strong>x = +1</strong>, as imagens f(−1) e f(1) são:',
        alts: [
          'Opostas (−6 e +6).',
          'Diferentes (6 e 10).',
          'Ambas iguais a 10.',
          'Ambas iguais a 6.'
        ],
        correta: 3,
        res: 'f(−1) = −2(1) + 8 = 6 e f(1) = −2(1) + 8 = 6. Isso revela a simetria da função quadrática!'
      }
    ],

    fechamento: [
      {
        id: 'm112-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 30,
        q: 'Qual é o nome da curva simétrica que representa o gráfico de uma <strong>função polinomial do 2º grau</strong>?',
        alts: ['Reta', 'Parábola', 'Hipérbole', 'Circunferência'],
        correta: 1,
        res: 'O gráfico de toda função quadrática f(x) = ax² + bx + c é uma parábola.'
      },
      {
        id: 'm112-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 30,
        q: 'Ao ligar os pontos obtidos em uma tabela para esboçar o gráfico de uma função quadrática em ℝ, devemos:',
        alts: [
          'Unir os pontos com segmentos retos formando um “V”.',
          'Parar obrigatoriamente no primeiro e no último ponto.',
          'Unir os pontos com uma curva suave e contínua, extrapolando nas extremidades.',
          'Ligar apenas os pontos sobre o eixo x.'
        ],
        correta: 2,
        res: 'A parábola é uma curva suave (nunca reta em V) e, com domínio ℝ, continua crescendo ou descendo além dos pontos marcados.'
      },
      {
        id: 'm112-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 30,
        q: 'Observe o gráfico de <strong>y = x² − 4x + 3</strong> abaixo. Qual par de pontos pertence à parábola e tem <strong>y = 3</strong>?',
        svg: mkCart('Parábola y = x^2 - 4x + 3 com cinco pontos marcados', {
          titulo: 'Parábola y = x² − 4x + 3',
          xMin: -1, xMax: 5, yMin: -2, yMax: 5,
          paras: [{ a: 1, b: -4, c: 3, cor: '#2563eb' }],
          pts: [
            { x: 0, y: 3, cor: '#7c3aed', t: '(0;3)', dx: 6, dy: -6 },
            { x: 1, y: 0, cor: '#059669' },
            { x: 2, y: -1, cor: '#dc2626', t: 'V(2;−1)', dx: 6, dy: 12 },
            { x: 3, y: 0, cor: '#059669' },
            { x: 4, y: 3, cor: '#7c3aed', t: '(4;3)', dx: -28, dy: -6 }
          ]
        }),
        alts: ['(0; 3) e (4; 3)', '(1; 0) e (3; 0)', '(2; −1) e (0; 3)', '(1; 3) e (3; 3)'],
        correta: 0,
        res: 'Pela simetria em torno de x = 2, f(0) = 3 e f(4) = 3: os pontos são (0; 3) e (4; 3).'
      },
      {
        id: 'm112-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 30,
        q: 'Em um problema real (como altura de uma bola em função do tempo t ≥ 0), como devemos traçar o gráfico da parábola?',
        alts: [
          'Sempre para valores negativos de t.',
          'Como uma reta horizontal.',
          'Ignorando o eixo x.',
          'Apenas no intervalo que faz sentido físico (domínio contextualizado).'
        ],
        correta: 3,
        res: 'Em situações físicas, tempo e comprimento não podem ser negativos; traçamos apenas a parte da parábola que pertence ao domínio do problema.'
      },
      {
        id: 'm112-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 30,
        q: 'Qual característica visual distingue imediatamente o gráfico de uma <strong>função do 2º grau</strong> do gráfico de uma <strong>função do 1º grau</strong>?',
        alts: [
          'A presença de simetria curva (parábola) em vez de uma reta.',
          'O fato de cruzar sempre a origem (0; 0).',
          'O uso apenas de números positivos.',
          'Não existir corte no eixo y.'
        ],
        correta: 0,
        res: 'O gráfico do 1º grau é uma reta; o do 2º grau é uma parábola simétrica.'
      },
      {
        id: 'm112-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 30,
        q: 'Em qualquer parábola de equação <strong>y = ax² + bx + c</strong>, o ponto <strong>(0; c)</strong> corresponde sempre à interseção com:',
        alts: [
          'O eixo das abscissas (eixo x).',
          'O eixo das ordenadas (eixo y).',
          'O ponto de mínimo.',
          'A reta y = x.'
        ],
        correta: 1,
        res: 'Quando x = 0, os termos com x se anulam e resta y = c; logo (0; c) está sobre o eixo y.'
      },
      {
        id: 'm112-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 60,
        q: 'Para construir a tabela de <strong>y = −x² + 2x + 3</strong>, qual é o par ordenado correto quando <strong>x = −1</strong>?',
        alts: ['(−1; 2)', '(−1; 6)', '(−1; 0)', '(−1; 4)'],
        correta: 2,
        res: 'y = −(−1)² + 2(−1) + 3 = −1 − 2 + 3 = 0 ⇒ ponto (−1; 0).'
      },
      {
        id: 'm112-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 60,
        q: 'Na mesma parábola <strong>y = −x² + 2x + 3</strong>, qual é o valor de <strong>y</strong> no pico <strong>x = 1</strong> e em <strong>x = 3</strong>?',
        alts: ['y = 4 e y = 0', 'y = 6 e y = 0', 'y = 4 e y = 3', 'y = 2 e y = −3'],
        correta: 0,
        res: 'Em x = 1: y = −1 + 2 + 3 = 4. Em x = 3: y = −9 + 6 + 3 = 0.'
      },
      {
        id: 'm112-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 60,
        q: 'Um aluno montou uma tabela para <strong>y = x² − 4x + 3</strong> e obteve (1; 0), (2; −1) e (3; 0). Se ele testar <strong>x = 4</strong>, por que o resultado deve ser igual ao de <strong>x = 0</strong>?',
        alts: [
          'Porque toda função quadrática é periódica de período 4.',
          'Porque os coeficientes a e c são iguais.',
          'Porque a parábola corta o eixo y duas vezes.',
          'Porque 0 e 4 estão à mesma distância (2 unidades) do centro x = 2.'
        ],
        correta: 3,
        res: 'A parábola é simétrica em relação à reta vertical x = 2; pontos equidistantes do centro têm o mesmo y.'
      },
      {
        id: 'm112-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 60,
        q: 'Qual dos pontos abaixo <strong>pertence</strong> ao gráfico da parábola <strong>y = x² − 2x − 3</strong>?',
        alts: ['(2; 0)', '(−1; 0)', '(0; 3)', '(3; 3)'],
        correta: 1,
        res: 'Testando (−1; 0): (−1)² − 2(−1) − 3 = 1 + 2 − 3 = 0. Confere!'
      },
      {
        id: 'm112-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 90,
        q: 'O ponto <strong>P(3; 5)</strong> pertence ao gráfico da função <strong>y = x² − 2x + k</strong>. Qual é o ponto onde essa parábola corta o <strong>eixo y</strong>?',
        alts: ['(0; 5)', '(0; 3)', '(0; 2)', '(0; −2)'],
        correta: 2,
        res: 'Substituindo (3; 5): 5 = 3² − 2·3 + k ⇒ 5 = 9 − 6 + k ⇒ k = 2. Logo o corte em y é (0; k) = (0; 2).'
      },
      {
        id: 'm112-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 112–113', tempo: 90,
        q: 'Para qual valor de <strong>x</strong> a parábola <strong>y = x² − 4x + 3</strong> intercepta a reta horizontal <strong>y = 8</strong> no <strong>1º quadrante</strong>?',
        alts: ['x = 4', 'x = 2', 'x = 3', 'x = 5'],
        correta: 3,
        res: 'x² − 4x + 3 = 8 ⇒ x² − 4x − 5 = 0 ⇒ (x − 5)(x + 1) = 0. No 1º quadrante (x > 0), x = 5.'
      }
    ]
  };

  // =========================================================================
  // [59] Livro 6 • Cap. 14 • Módulo 114 (regular)
  // Concavidade da parábola
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-114'] = {
    titulo: 'Concavidade da parábola',
    referencia: 'Livro 6 • Grupo 7 • Módulo 114',
    moduloAnterior: 'Gráfico da função polinomial do 2º grau',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 112 e 113',
      titulo: 'O Essencial: Gráfico da Função Quadrática (Parábola)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 112 e 113: gráfico da função do 2º grau',
        'Parábola', 'Curva simétrica e suave',
        ['1. ROTEIRO', 'Tabela de pontos (x; y)', 'Marque no plano cartesiano'],
        ['2. TRAÇADO', 'Curva suave (não é V!)', 'Extrapole se D = ℝ'],
        ['3. SIMETRIA', 'Valores equidistantes', 'produzem o mesmo y'],
        ['4. CONTEXTO', 'Em problemas reais', 'Respeite o domínio físico']
      ),
      pontos: [
        'O gráfico de toda função do 2º grau é uma <strong>parábola</strong> — curva simétrica unida suavemente (nunca em “V”).',
        'Para traçar, monte uma <strong>tabela de pontos</strong>, marque os pares (x; y) e extrapole além dos extremos se D = ℝ.',
        'Em situações cotidianas (tempo, lado, área), trace a parábola apenas no <strong>intervalo com sentido físico</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm114-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Como se chama a curva obtida ao representar graficamente uma função do 2º grau?',
        alts: ['Parábola', 'Reta', 'Segmento em V', 'Semicírculo'],
        correta: 0,
        res: 'A curva da função quadrática chama-se parábola.'
      },
      {
        id: 'm114-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Ao ligar os pontos da tabela de uma parábola, é <strong>incorreto</strong>:',
        alts: [
          'Desenhar uma curva suave.',
          'Usar um eixo vertical de simetria.',
          'Ligar os pontos com segmentos retos (como um V).',
          'Extrapolar a curva quando o domínio é ℝ.'
        ],
        correta: 2,
        res: 'A parábola não tem “bico” nem trechos retos; deve ser desenhada como curva suave.'
      },
      {
        id: 'm114-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Em qual ponto a parábola <strong>y = 2x² − 5x + 4</strong> corta o eixo y?',
        alts: ['(0; 2)', '(0; 4)', '(0; −5)', '(4; 0)'],
        correta: 1,
        res: 'Fazendo x = 0: y = c = 4 ⇒ ponto (0; 4).'
      },
      {
        id: 'm114-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Qual é o valor de <strong>y</strong> em <strong>y = −x² + 4</strong> quando <strong>x = 2</strong>?',
        alts: ['8', '2', '−2', '0'],
        correta: 3,
        res: 'y = −(2)² + 4 = −4 + 4 = 0.'
      },
      {
        id: 'm114-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Quantos pontos, no mínimo, usamos na prática para esboçar com boa simetria o gráfico de uma parábola?',
        alts: ['5 pontos', '1 ponto', '2 pontos', '20 pontos'],
        correta: 0,
        res: 'Com 5 pontos simétricos (vértice + 2 de cada lado) já obtemos um esboço preciso da parábola.'
      },
      {
        id: 'm114-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 60,
        q: 'O ponto <strong>(−2; y)</strong> pertence à parábola <strong>y = x² + x − 2</strong>. O valor de <strong>y</strong> é:',
        alts: ['−4', '4', '0', '2'],
        correta: 2,
        res: 'y = (−2)² + (−2) − 2 = 4 − 2 − 2 = 0.'
      },
      {
        id: 'm114-m02', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 60,
        q: 'Em um problema em que <strong>h(t)</strong> é a altura de uma bola lançada no instante t = 0, por que não desenhamos a curva para <strong>t < 0</strong>?',
        alts: [
          'Porque a fórmula só funciona para t par.',
          'Porque tempo negativo não faz sentido físico no lançamento.',
          'Porque parábolas não têm pontos à esquerda do eixo y.',
          'Porque h(0) seria negativo.'
        ],
        correta: 1,
        res: 'O domínio contextualizado restringe a variável tempo a t ≥ 0.'
      },
      {
        id: 'm114-m03', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 60,
        q: 'Para <strong>y = x² − 2x</strong>, qual ponto tem a <strong>mesma ordenada</strong> que <strong>(0; 0)</strong>?',
        alts: ['(1; 0)', '(−1; 0)', '(4; 0)', '(2; 0)'],
        correta: 3,
        res: 'Testando x = 2: y = 2² − 2·2 = 4 − 4 = 0 ⇒ (2; 0).'
      }
    ],

    fechamento: [
      {
        id: 'm114-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 30,
        q: 'Em <strong>y = ax² + bx + c</strong>, qual coeficiente determina exclusivamente se a concavidade da parábola abre <strong>para cima</strong> ou <strong>para baixo</strong>?',
        alts: ['b', 'a', 'c', 'Δ'],
        correta: 1,
        res: 'Quem manda na concavidade é exclusivamente o sinal do coeficiente a (que multiplica x²).'
      },
      {
        id: 'm114-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 30,
        q: 'Quando o coeficiente <strong>a > 0</strong>, a concavidade da parábola é voltada:',
        alts: [
          'Para cima (∪).',
          'Para baixo (∩).',
          'Para a direita.',
          'Para a esquerda.'
        ],
        correta: 0,
        res: 'Com a > 0 (positivo), a abertura da parábola volta-se para cima (∪).'
      },
      {
        id: 'm114-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 30,
        q: 'Qual é a concavidade do gráfico de <strong>f(x) = 8 + 3x − 2x²</strong>?',
        alts: [
          'Para cima, pois o primeiro número é 8 > 0.',
          'Para cima, pois b = 3 > 0.',
          'Para baixo, pois a = −2 < 0.',
          'Reta horizontal, pois falta o termo x³.'
        ],
        correta: 2,
        res: 'Atenção à ordem: quem multiplica x² é a = −2 < 0; logo a concavidade é para baixo (∩).'
      },
      {
        id: 'm114-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 30,
        q: 'Observe as duas parábolas abaixo. O que podemos afirmar sobre o sinal de <strong>a</strong> em cada uma?',
        svg: mkCart('Duas parábolas: azul com concavidade para cima e vermelha para baixo', {
          titulo: 'Comparação de concavidades',
          xMin: -3, xMax: 3, yMin: -4, yMax: 4,
          noTicks: true,
          paras: [
            { a: 0.7, b: 0, c: -2, cor: '#2563eb' },
            { a: -0.7, b: 0, c: 2, cor: '#dc2626' }
          ],
          lbls: [
            { x: -1.8, y: 2.8, t: 'Azul (a > 0)', c: '#1d4ed8', fs: 10 },
            { x: 1.8, y: -2.8, t: 'Vermelha', c: '#b91c1c', fs: 10 }
          ]
        }),
        alts: [
          'Azul: a < 0; Vermelha: a > 0.',
          'Ambas têm a > 0.',
          'Ambas têm a < 0.',
          'Azul: a > 0; Vermelha: a < 0.'
        ],
        correta: 3,
        res: 'A curva azul abre para cima (a > 0) e a curva vermelha abre para baixo (a < 0).'
      },
      {
        id: 'm114-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 30,
        q: 'Quanto maior o valor absoluto <strong>|a|</strong> (por exemplo, comparando y = 3x² com y = x²), a parábola fica:',
        alts: [
          'Mais fechada (mais estreita).',
          'Mais aberta (mais larga).',
          'Com concavidade invertida.',
          'Idêntica, sem nenhuma mudança.'
        ],
        correta: 0,
        res: 'Quanto maior |a|, mais rápido y varia com x, tornando a parábola mais estreita/fechada.'
      },
      {
        id: 'm114-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 30,
        q: 'O coeficiente <strong>c</strong> na parábola y = ax² + bx + c continua indicando:',
        alts: [
          'O sentido da concavidade.',
          'O ponto de corte no eixo y: (0; c).',
          'A largura exata da abertura.',
          'O número de zeros reais.'
        ],
        correta: 1,
        res: 'Fazendo x = 0, obtemos y = c; logo (0; c) é sempre o intercepto vertical.'
      },
      {
        id: 'm114-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 60,
        q: 'Para quais valores reais de <strong>m</strong> a parábola de <strong>f(x) = (2m − 10)x² + 5x − 3</strong> tem concavidade voltada <strong>para baixo</strong>?',
        alts: ['m > 5', 'm < 10', 'm < 5', 'm = 5'],
        correta: 2,
        res: 'Concavidade para baixo exige a < 0: 2m − 10 < 0 ⇒ 2m < 10 ⇒ m < 5.'
      },
      {
        id: 'm114-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 60,
        q: 'Comparando as parábolas <strong>y = 0,25x²</strong> e <strong>y = 4x²</strong>, qual afirmação é verdadeira?',
        alts: [
          'y = 0,25x² é mais aberta (larga) que y = 4x².',
          'y = 0,25x² abre para baixo.',
          'y = 4x² é mais aberta que y = 0,25x².',
          'As duas têm exatamente a mesma abertura.'
        ],
        correta: 0,
        res: 'Como |0,25| < |4|, a parábola y = 0,25x² cresce mais devagar e fica mais larga.'
      },
      {
        id: 'm114-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 60,
        q: 'Na parábola <strong>f(x) = (k + 3)x² − 4x + 1</strong>, se queremos concavidade <strong>para cima</strong>, qual é a condição sobre k?',
        alts: ['k < −3', 'k > 3', 'k = −3', 'k > −3'],
        correta: 3,
        res: 'Concavidade para cima exige a > 0: k + 3 > 0 ⇒ k > −3.'
      },
      {
        id: 'm114-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 60,
        q: 'Uma parábola tem concavidade para <strong>baixo</strong> e corta o eixo y em <strong>(0; 5)</strong>. Qual das equações abaixo pode representá-la?',
        alts: [
          'y = x² − 2x + 5',
          'y = −2x² + 3x + 5',
          'y = −x² + 5x − 2',
          'y = 5x² − x'
        ],
        correta: 1,
        res: 'Precisamos de a < 0 (para baixo) e c = 5 (corte em (0; 5)). Apenas y = −2x² + 3x + 5 satisfaz ambos.'
      },
      {
        id: 'm114-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 90,
        q: 'Qual é o maior número <strong>inteiro</strong> k para que <strong>y = (3k − 14)x² + x + 2</strong> tenha concavidade voltada <strong>para baixo</strong>?',
        alts: ['k = 5', 'k = 3', 'k = 4', 'k = 14'],
        correta: 2,
        res: '3k − 14 < 0 ⇒ k < 14/3 ≈ 4,67. O maior inteiro menor que 4,67 é k = 4.'
      },
      {
        id: 'm114-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 114', tempo: 90,
        q: 'Determine os sinais de <strong>a</strong> e <strong>c</strong> de uma parábola que abre para cima e corta o eixo y <strong>abaixo da origem</strong>:',
        alts: [
          'a < 0 e c > 0',
          'a < 0 e c < 0',
          'a > 0 e c > 0',
          'a > 0 e c < 0'
        ],
        correta: 3,
        res: 'Abre para cima ⇒ a > 0. Corta o eixo y abaixo de (0; 0) ⇒ c < 0.'
      }
    ]
  };

  // =========================================================================
  // [60] Livro 6 • Cap. 14 • Módulo 115 (regular)
  // Zeros da função quadrática
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-115'] = {
    titulo: 'Zeros da função quadrática',
    referencia: 'Livro 6 • Grupo 7 • Módulo 115',
    moduloAnterior: 'Concavidade da parábola',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 114',
      titulo: 'O Essencial: Concavidade e Abertura da Parábola',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 114: concavidade da parábola',
        'Concavidade', 'Depende apenas de a',
        ['1. a > 0', 'Abertura para cima (∪)', 'Ex.: y = 2x² − 4'],
        ['2. a < 0', 'Abertura para baixo (∩)', 'Ex.: y = 8 + 3x − 2x²'],
        ['3. VALOR DE |a|', 'Maior |a| → mais fechada', 'Menor |a| → mais aberta'],
        ['4. COEFICIENTE c', 'Corte no eixo y', 'Sempre em (0; c)']
      ),
      pontos: [
        'Em <strong>y = ax² + bx + c</strong>, só o sinal de <strong>a</strong> decide a concavidade: <strong>a &gt; 0 (∪)</strong> e <strong>a &lt; 0 (∩)</strong>.',
        'Quanto maior <strong>|a|</strong>, mais <strong>fechada</strong> (estreita) fica a parábola; quanto menor |a|, mais aberta.',
        'O coeficiente <strong>c</strong> marca sempre o corte no eixo y: ponto <strong>(0; c)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm115-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 30,
        q: 'Se uma parábola tem concavidade voltada <strong>para baixo (∩)</strong>, sabemos com certeza que:',
        alts: ['c < 0', 'b < 0', 'a < 0', 'a > 0'],
        correta: 2,
        res: 'A concavidade é voltada para baixo se, e somente se, a < 0.'
      },
      {
        id: 'm115-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 30,
        q: 'A parábola de <strong>y = 3x² − 7x + 1</strong> tem concavidade:',
        alts: ['Para cima.', 'Para baixo.', 'Horizontal.', 'Indefinida.'],
        correta: 0,
        res: 'Como a = 3 > 0, a concavidade é para cima.'
      },
      {
        id: 'm115-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 30,
        q: 'Qual função abaixo gera a parábola <strong>mais fechada (estreita)</strong>?',
        alts: ['y = 0,5x²', 'y = 5x²', 'y = x²', 'y = 2x²'],
        correta: 1,
        res: 'Maior |a| = 5 gera a curva mais estreita.'
      },
      {
        id: 'm115-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 30,
        q: 'Onde o gráfico de <strong>f(x) = −x² + 4x − 6</strong> corta o eixo y?',
        alts: ['(0; −1)', '(0; 4)', '(−6; 0)', '(0; −6)'],
        correta: 3,
        res: 'O corte no eixo y é sempre (0; c) = (0; −6).'
      },
      {
        id: 'm115-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 30,
        q: 'Na expressão <strong>y = 10 − 5x²</strong>, a concavidade abre:',
        alts: ['Para baixo.', 'Para cima.', 'Para o lado direito.', 'É uma reta.'],
        correta: 0,
        res: 'Quem multiplica x² é a = −5 < 0; logo a concavidade abre para baixo.'
      },
      {
        id: 'm115-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 60,
        q: 'Para que <strong>f(x) = (m − 2)x² + 3x + 1</strong> tenha concavidade para <strong>cima</strong>, devemos impor:',
        alts: ['m < 2', 'm = 2', 'm > 2', 'm > −2'],
        correta: 2,
        res: 'a > 0 ⇒ m − 2 > 0 ⇒ m > 2.'
      },
      {
        id: 'm115-m02', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 60,
        q: 'Na fórmula do discriminante <strong>Δ = b² − 4ac</strong>, para <strong>y = x² − 5x + 6</strong>, o valor de <strong>Δ</strong> é:',
        alts: ['49', '1', '−1', '25'],
        correta: 1,
        res: 'Δ = (−5)² − 4·1·6 = 25 − 24 = 1.'
      },
      {
        id: 'm115-m03', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114', tempo: 60,
        q: 'As funções <strong>y = 2x² − 1</strong> e <strong>y = −2x² − 1</strong> têm em comum:',
        alts: [
          'A mesma concavidade.',
          'Nenhum ponto em comum.',
          'Os mesmos zeros.',
          'A mesma abertura |a| = 2 e o mesmo corte em (0; −1).'
        ],
        correta: 3,
        res: 'Ambas têm |a| = 2 (mesma largura, mas sentidos opostos) e c = −1 (passam por (0; −1)).'
      }
    ],

    fechamento: [
      {
        id: 'm115-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 30,
        q: 'Geometricamente, os <strong>zeros (raízes)</strong> de uma função quadrática correspondem aos pontos onde a parábola:',
        alts: [
          'Corta ou toca o eixo x (y = 0).',
          'Corta o eixo y (x = 0).',
          'Muda de concavidade.',
          'Passa por (1; 1).'
        ],
        correta: 0,
        res: 'Os zeros são as soluções de ax² + bx + c = 0, ou seja, as interseções com o eixo das abscissas (eixo x).'
      },
      {
        id: 'm115-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 30,
        q: 'Quando o discriminante satisfaz <strong>Δ > 0</strong>, quantas vezes a parábola corta o eixo x?',
        alts: ['Nenhuma vez.', '1 vez (tangencia).', '2 pontos distintos.', 'Infinitas vezes.'],
        correta: 2,
        res: 'Com Δ > 0, existem duas raízes reais distintas (x₁ ≠ x₂), logo 2 cortes no eixo x.'
      },
      {
        id: 'm115-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 30,
        q: 'Quando <strong>Δ = 0</strong>, o que acontece entre a parábola e o eixo x?',
        alts: [
          'Ela não encosta no eixo x.',
          'Ela tangencia (toca) o eixo x em 1 único ponto.',
          'Ela cruza o eixo x em 2 pontos opostos.',
          'Ela deixa de ser uma parábola.'
        ],
        correta: 1,
        res: 'Com Δ = 0, as duas raízes são iguais (x₁ = x₂), então a parábola apenas toca o eixo x em um único ponto.'
      },
      {
        id: 'm115-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 30,
        q: 'Se uma função quadrática tem <strong>Δ < 0</strong> e <strong>a > 0</strong>, sua parábola:',
        alts: [
          'Não existe no plano cartesiano.',
          'Fica toda abaixo do eixo x.',
          'Corta o eixo x em dois pontos negativos.',
          'Fica inteiramente acima do eixo x (sem zeros reais).'
        ],
        correta: 3,
        res: 'Δ < 0 significa sem corte no eixo x. Como abre para cima (a > 0), ela permanece toda acima do eixo x.'
      },
      {
        id: 'm115-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 30,
        q: 'Observe as três parábolas abaixo (azul, verde e vermelha). Qual delas representa o caso <strong>Δ = 0</strong>?',
        svg: mkCart('Três parábolas ilustrando Delta > 0, Delta = 0 e Delta < 0', {
          titulo: 'Interpretação geométrica de Δ',
          xMin: -4, xMax: 4, yMin: -2, yMax: 5,
          noTicks: true,
          paras: [
            { a: 0.7, b: 0, c: -1.6, cor: '#2563eb' },
            { a: 0.7, b: 0, c: 0, cor: '#059669' },
            { a: 0.7, b: 0, c: 1.8, cor: '#dc2626' }
          ],
          lbls: [
            { x: 2.7, y: 2.8, t: 'Azul', c: '#1d4ed8', fs: 10 },
            { x: 0, y: -0.7, t: 'Verde', c: '#047857', fs: 10 },
            { x: 0, y: 3.1, t: 'Vermelha', c: '#b91c1c', fs: 10 }
          ]
        }),
        alts: ['Verde', 'Azul', 'Vermelha', 'Nenhuma delas'],
        correta: 0,
        res: 'A parábola verde tangencia o eixo x em um único ponto (a origem), o que corresponde a Δ = 0.'
      },
      {
        id: 'm115-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 30,
        q: 'Quais são os <strong>zeros</strong> da função <strong>y = x² − 9</strong>?',
        alts: ['0 e 9', '3 e −3', '3 e 9', '−9 e 9'],
        correta: 1,
        res: 'x² − 9 = 0 ⇒ x² = 9 ⇒ x = ±3 (pontos (−3; 0) e (3; 0)).'
      },
      {
        id: 'm115-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 60,
        q: 'Os zeros da função <strong>y = x² − 5x + 6</strong> são:',
        alts: ['−2 e −3', '1 e 6', '2 e 3', '−1 e −6'],
        correta: 2,
        res: 'Δ = 25 − 24 = 1. x = (5 ± 1)/2 ⇒ x₁ = 2 e x₂ = 3.'
      },
      {
        id: 'm115-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 60,
        q: 'Para que a função <strong>f(x) = 3x² − 2x + (6m − 1)</strong> <strong>tangencie</strong> o eixo x (um único ponto), qual deve ser o valor de <strong>m</strong>?',
        alts: [F('2', '9'), F('1', '6'), F('9', '2'), F('1', '9')],
        correta: 0,
        res: 'Tangenciar exige Δ = 0: (−2)² − 4·3·(6m − 1) = 0 ⇒ 4 − 72m + 12 = 0 ⇒ 72m = 16 ⇒ m = 16/72 = 2/9.'
      },
      {
        id: 'm115-m03', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 60,
        q: 'Quantos zeros reais possui a função <strong>f(x) = x² + 2x + 5</strong>?',
        alts: ['2 zeros distintos', '1 zero duplo', 'Infinitos zeros', 'Nenhum zero real'],
        correta: 3,
        res: 'Δ = 2² − 4·1·5 = 4 − 20 = −16 < 0. Como Δ < 0, não há zeros reais.'
      },
      {
        id: 'm115-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 60,
        q: 'Os pontos de interseção de <strong>y = −x² + 4x</strong> com o eixo x são:',
        alts: [
          '(0; 0) e (−4; 0)',
          '(0; 0) e (4; 0)',
          '(2; 0) e (4; 0)',
          '(0; 4) e (4; 0)'
        ],
        correta: 1,
        res: '−x² + 4x = 0 ⇒ x(−x + 4) = 0 ⇒ x = 0 ou x = 4. Pontos (0; 0) e (4; 0).'
      },
      {
        id: 'm115-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 90,
        q: 'Para quais valores reais de <strong>k</strong> a parábola <strong>y = x² − 4x + k</strong> <strong>NÃO</strong> intercepta o eixo x?',
        alts: ['k < 4', 'k = 4', 'k > 4', 'k > −4'],
        correta: 2,
        res: 'Não interceptar exige Δ < 0: (−4)² − 4·1·k < 0 ⇒ 16 − 4k < 0 ⇒ 4k > 16 ⇒ k > 4.'
      },
      {
        id: 'm115-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 115', tempo: 90,
        q: 'Se uma função quadrática <strong>f(x) = x² + bx + 9</strong> tangencia o eixo x e tem <strong>b > 0</strong>, qual é o valor de <strong>b</strong> e seu único zero?',
        alts: [
          'b = 9 e zero x = −1',
          'b = 6 e zero x = 3',
          'b = 3 e zero x = −3',
          'b = 6 e zero x = −3'
        ],
        correta: 3,
        res: 'Δ = b² − 36 = 0 ⇒ b = 6 (pois b > 0). Então x² + 6x + 9 = (x + 3)² = 0 ⇒ x = −3.'
      }
    ]
  };

  // =========================================================================
  // [61] Livro 6 • Cap. 14 • Módulo 116 (regular)
  // Vértice da parábola
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-116'] = {
    titulo: 'Vértice da parábola',
    referencia: 'Livro 6 • Grupo 7 • Módulo 116',
    moduloAnterior: 'Zeros da função quadrática',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 115',
      titulo: 'O Essencial: Zeros da Função Quadrática e Discriminante Δ',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 115: zeros da função quadrática',
        'Zeros e Δ', 'Δ = b² − 4ac',
        ['1. DEFINIÇÃO', 'Fazemos y = 0', 'Cortes no eixo x'],
        ['2. Δ > 0', '2 raízes reais distintas', 'Corta o eixo x em 2 pts'],
        ['3. Δ = 0', '1 raiz real dupla', 'Tangencia o eixo x'],
        ['4. Δ < 0', 'Sem raízes reais', 'Não toca o eixo x']
      ),
      pontos: [
        'Os <strong>zeros</strong> de f(x) = ax² + bx + c são as soluções de <strong>y = 0</strong> (pontos onde a parábola encontra o eixo x).',
        'Sem calcular as raízes, <strong>Δ = b² − 4ac</strong> indica quantas interseções existem: <strong>2 (Δ &gt; 0)</strong>, <strong>1 (Δ = 0)</strong> ou <strong>0 (Δ &lt; 0)</strong>.',
        'Mesmo com <strong>Δ &lt; 0</strong>, a parábola existe normalmente: fica toda acima (a &gt; 0) ou toda abaixo (a &lt; 0) do eixo x.'
      ]
    },

    abertura: [
      {
        id: 'm116-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 30,
        q: 'Os zeros de uma função quadrática são encontrados fazendo:',
        alts: ['x = 0', 'a = 0', 'y = 0', 'c = 0'],
        correta: 2,
        res: 'Para achar os pontos de corte no eixo x, igualamos a ordenada a zero: y = 0.'
      },
      {
        id: 'm116-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 30,
        q: 'Se uma parábola <strong>tangencia</strong> o eixo x em um único ponto, então:',
        alts: ['Δ = 0', 'Δ > 0', 'Δ < 0', 'a = 0'],
        correta: 0,
        res: 'A condição de tangência ao eixo x é exatamente Δ = 0.'
      },
      {
        id: 'm116-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 30,
        q: 'Quando <strong>Δ < 0</strong>, quantos pontos a parábola tem em comum com o eixo x?',
        alts: ['2 pontos', '0 pontos (nenhum)', '1 ponto', '3 pontos'],
        correta: 1,
        res: 'Com Δ negativo não há raízes reais, logo nenhum corte no eixo x.'
      },
      {
        id: 'm116-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 30,
        q: 'Os zeros de <strong>y = x² − 16</strong> são:',
        alts: ['4 e 16', '0 e 4', '0 e 16', '−4 e 4'],
        correta: 3,
        res: 'x² = 16 ⇒ x = ±4.'
      },
      {
        id: 'm116-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 30,
        q: 'Qual fórmula define o discriminante <strong>Δ</strong>?',
        alts: ['Δ = b² − 4ac', 'Δ = b² + 4ac', 'Δ = −b / (2a)', 'Δ = 2b − 4ac'],
        correta: 0,
        res: 'O discriminante da fórmula de Bhaskara é Δ = b² − 4ac.'
      },
      {
        id: 'm116-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 60,
        q: 'Calcule os zeros da função <strong>y = x² − 6x + 5</strong>:',
        alts: ['−1 e −5', '2 e 3', '1 e 5', '0 e 5'],
        correta: 2,
        res: 'Δ = 36 − 20 = 16. x = (6 ± 4)/2 ⇒ x₁ = 1 e x₂ = 5.'
      },
      {
        id: 'm116-m02', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 60,
        q: 'Se uma parábola corta o eixo x em <strong>x₁ = 1</strong> e <strong>x₂ = 5</strong>, qual valor de x está exatamente <strong>no meio</strong> entre eles?',
        alts: ['x = 2', 'x = 3', 'x = 4', 'x = 2,5'],
        correta: 1,
        res: 'A média aritmética dos zeros é (1 + 5)/2 = 3 (que é exatamente o x do vértice!).'
      },
      {
        id: 'm116-m03', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 115', tempo: 60,
        q: 'Qual é o valor de <strong>Δ</strong> para <strong>y = 2x² − 4x + 2</strong>?',
        alts: ['8', '−8', '16', '0'],
        correta: 3,
        res: 'Δ = (−4)² − 4·2·2 = 16 − 16 = 0 (tangencia o eixo x em x = 1).'
      }
    ],

    fechamento: [
      {
        id: 'm116-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 30,
        q: 'Quais fórmulas fornecem as coordenadas do <strong>vértice V(x<sub>v</sub>; y<sub>v</sub>)</strong> de uma parábola y = ax² + bx + c?',
        alts: [
          'x_v = −b/(2a) e y_v = −Δ/(4a)',
          'x_v = b/(2a) e y_v = Δ/(4a)',
          'x_v = −b/a e y_v = c',
          'x_v = −Δ/(4a) e y_v = −b/(2a)'
        ],
        correta: 0,
        res: 'O vértice é dado por x_v = −b/(2a) e y_v = −Δ/(4a) (ou simplesmente f(x_v)).'
      },
      {
        id: 'm116-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 30,
        q: 'A reta vertical que passa pelo vértice e divide a parábola em duas metades espelhadas chama-se <strong>eixo de simetria</strong> e tem equação:',
        alts: ['y = y_v', 'y = c', 'x = x_v', 'x = 0'],
        correta: 2,
        res: 'O eixo de simetria é a reta vertical x = x_v.'
      },
      {
        id: 'm116-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 30,
        q: 'Quando a parábola possui dois zeros reais <strong>x₁</strong> e <strong>x₂</strong>, podemos encontrar <strong>x<sub>v</sub></strong> rapidamente usando:',
        alts: [
          'x_v = x₁ · x₂',
          'x_v = (x₁ + x₂) / 2',
          'x_v = x₁ − x₂',
          'x_v = x₁ + x₂'
        ],
        correta: 1,
        res: 'Pela simetria da parábola, o vértice fica exatamente no ponto médio entre os zeros: x_v = (x₁ + x₂)/2.'
      },
      {
        id: 'm116-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 30,
        q: 'Na estratégia dos <strong>5 pontos simétricos</strong>, se você calcular <strong>f(x<sub>v</sub> − 1)</strong> e <strong>f(x<sub>v</sub> + 1)</strong> e obtiver resultados <strong>diferentes</strong>, isso significa que:',
        alts: [
          'A parábola não tem vértice.',
          'É impossível traçar essa função.',
          'O eixo de simetria é horizontal.',
          'Algum cálculo de sinal ou conta está errado.'
        ],
        correta: 3,
        res: 'Valores igualmente afastados de x_v devem obrigatoriamente gerar a mesma ordenada y!'
      },
      {
        id: 'm116-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 30,
        q: 'Observe a parábola abaixo com seu eixo de simetria. Quais são as coordenadas do <strong>vértice V</strong>?',
        svg: mkCart('Parábola y = x^2 - 4x + 3 com eixo de simetria em x = 2 e vértice (2; -1)', {
          titulo: 'Vértice e eixo de simetria',
          xMin: -1, xMax: 5, yMin: -2, yMax: 4,
          vlines: [{ x: 2, cor: '#dc2626', lbl: 'x = 2' }],
          paras: [{ a: 1, b: -4, c: 3, cor: '#2563eb' }],
          pts: [
            { x: 1, y: 0, cor: '#059669' },
            { x: 3, y: 0, cor: '#059669' },
            { x: 2, y: -1, cor: '#dc2626', t: 'V', dx: 6, dy: 12 }
          ]
        }),
        alts: ['V(2; −1)', 'V(−1; 2)', 'V(1; 0)', 'V(3; 0)'],
        correta: 0,
        res: 'O vértice está sobre o eixo x = 2 na ordenada y = −1: V(2; −1).'
      },
      {
        id: 'm116-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 30,
        q: 'Na prática, depois de descobrir <strong>x<sub>v</sub></strong>, qual é a forma mais rápida de encontrar <strong>y<sub>v</sub></strong> sem decorar outra fórmula?',
        alts: [
          'Multiplicar x_v por 2.',
          'Substituir x_v na própria lei da função: y_v = f(x_v).',
          'Ler o coeficiente b.',
          'Somar a + b + c.'
        ],
        correta: 1,
        res: 'Como o vértice pertence à parábola, y_v é sempre igual a f(x_v).'
      },
      {
        id: 'm116-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 60,
        q: 'Qual é o vértice da parábola <strong>f(x) = x² − 6x + 5</strong>?',
        alts: ['V(−3; 32)', 'V(3; 4)', 'V(3; −4)', 'V(6; 5)'],
        correta: 2,
        res: 'x_v = −(−6)/2 = 3. y_v = f(3) = 9 − 18 + 5 = −4. Logo, V(3; −4).'
      },
      {
        id: 'm116-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 60,
        q: 'Para <strong>f(x) = −x² + 4x − 1</strong>, o vértice V e o eixo de simetria são:',
        alts: [
          'V(2; 3) e x = 2',
          'V(−2; −13) e x = −2',
          'V(2; −1) e x = 2',
          'V(4; −1) e x = 4'
        ],
        correta: 0,
        res: 'x_v = −4 / (2·(−1)) = 2. y_v = −(2)² + 4·2 − 1 = −4 + 8 − 1 = 3. Logo V(2; 3), eixo x = 2.'
      },
      {
        id: 'm116-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 60,
        q: 'Em uma parábola com vértice em <strong>x<sub>v</sub> = 2</strong>, sabe-se que <strong>f(0) = 3</strong>. Pela simetria, qual outro ponto tem obrigatoriamente <strong>y = 3</strong>?',
        alts: ['(−2; 3)', '(1; 3)', '(3; 3)', '(4; 3)'],
        correta: 3,
        res: 'A distância de x = 0 até x_v = 2 é 2. Espelhando para a direita: 2 + 2 = 4 ⇒ ponto (4; 3).'
      },
      {
        id: 'm116-m04', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 60,
        q: 'Quando o coeficiente <strong>b = 0</strong> (como em y = x² − 5), onde fica localizado o <strong>vértice</strong> da parábola?',
        alts: [
          'Sobre o eixo x.',
          'Sobre o eixo y (x_v = 0).',
          'Na origem (0; 0) obrigatoriamente.',
          'No 1º quadrante.'
        ],
        correta: 1,
        res: 'Se b = 0, então x_v = −0/(2a) = 0; logo o vértice fica sobre o eixo y, em (0; c).'
      },
      {
        id: 'm116-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 90,
        q: 'A parábola <strong>y = x² + bx + 8</strong> tem eixo de simetria na reta <strong>x = 3</strong>. Qual é o valor de <strong>b</strong> e de <strong>y<sub>v</sub></strong>?',
        alts: [
          'b = 6 e y_v = 35',
          'b = −3 e y_v = 8',
          'b = −6 e y_v = −1',
          'b = −6 e y_v = 1'
        ],
        correta: 2,
        res: 'x_v = −b/2 = 3 ⇒ b = −6. Então y_v = f(3) = 3² − 6·3 + 8 = 9 − 18 + 8 = −1.'
      },
      {
        id: 'm116-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 116', tempo: 90,
        q: 'Para <strong>f(x) = 2x² − 4x − 2</strong>, qual é o vértice <strong>V(x<sub>v</sub>; y<sub>v</sub>)</strong>?',
        alts: ['V(1; −2)', 'V(−1; 4)', 'V(2; −2)', 'V(1; −4)'],
        correta: 3,
        res: 'x_v = −(−4)/(2·2) = 1. y_v = 2·1² − 4·1 − 2 = 2 − 4 − 2 = −4. Logo, V(1; −4).'
      }
    ]
  };

  // =========================================================================
  // [62] Livro 6 • Cap. 14 • Módulos 117 e 118 (regular)
  // Ponto de máximo e ponto de mínimo da parábola
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-117-118'] = {
    titulo: 'Ponto de máximo e ponto de mínimo da parábola',
    referencia: 'Livro 6 • Grupo 7 • Módulos 117 e 118',
    moduloAnterior: 'Vértice da parábola',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 116',
      titulo: 'O Essencial: Vértice V(xᵥ; yᵥ) e Eixo de Simetria',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 116: vértice da parábola',
        'Vértice V(xᵥ; yᵥ)', 'Eixo de simetria x = xᵥ',
        ['1. ABSCISSA xᵥ', 'xᵥ = −b / (2a)', 'Ou média (x₁ + x₂)/2'],
        ['2. ORDENADA yᵥ', 'yᵥ = −Δ / (4a)', 'Ou direto yᵥ = f(xᵥ)'],
        ['3. SIMETRIA', 'Eixo vertical x = xᵥ', 'f(xᵥ − d) = f(xᵥ + d)'],
        ['4. 5 PONTOS', 'Vértice no centro', '2 à esquerda, 2 à direita']
      ),
      pontos: [
        'O vértice fica sobre o eixo de simetria <strong>x = xᵥ = −b/(2a)</strong> (que também é a média dos zeros).',
        'Para achar a ordenada do vértice, basta calcular <strong>yᵥ = f(xᵥ)</strong> (equivalente a −Δ/(4a)).',
        'Pontos igualmente distantes do vértice têm a <strong>mesma ordenada y</strong> — excelente conferência de conta!'
      ]
    },

    abertura: [
      {
        id: 'm117-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 30,
        q: 'Qual fórmula calcula a abscissa <strong>x<sub>v</sub></strong> do vértice da parábola?',
        alts: ['−b / a', '−b / (2a)', '−Δ / (4a)', 'b² − 4ac'],
        correta: 1,
        res: 'A abscissa do vértice é x_v = −b / (2a).'
      },
      {
        id: 'm117-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 30,
        q: 'A equação do <strong>eixo de simetria</strong> de uma parábola com vértice V(3; −2) é:',
        alts: ['y = −2', 'y = 3', 'x = 3', 'x = −2'],
        correta: 2,
        res: 'O eixo de simetria é a reta vertical x = x_v = 3.'
      },
      {
        id: 'm117-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 30,
        q: 'Se uma parábola tem zeros em <strong>x₁ = 0</strong> e <strong>x₂ = 6</strong>, quanto vale <strong>x<sub>v</sub></strong>?',
        alts: ['3', '0', '6', '12'],
        correta: 0,
        res: 'x_v = (0 + 6) / 2 = 3.'
      },
      {
        id: 'm117-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 30,
        q: 'Depois de encontrar <strong>x<sub>v</sub></strong>, podemos obter <strong>y<sub>v</sub></strong> diretamente calculando:',
        alts: ['f(0)', 'f(−x_v)', '2 · x_v', 'f(x_v)'],
        correta: 3,
        res: 'Substituir x_v na própria lei da função dá y_v = f(x_v) = −Δ/(4a).'
      },
      {
        id: 'm117-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 30,
        q: 'Se o vértice está em <strong>x<sub>v</sub> = 4</strong>, os pontos <strong>x = 3</strong> e <strong>x = 5</strong> terão:',
        alts: [
          'O mesmo valor de y.',
          'Valores opostos de y.',
          'y = 0 obrigatoriamente.',
          'Não há relação entre eles.'
        ],
        correta: 0,
        res: 'Ambos estão a 1 unidade de distância do eixo de simetria x = 4, logo f(3) = f(5).'
      },
      {
        id: 'm117-m01', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 60,
        q: 'Calcule <strong>x<sub>v</sub></strong> para <strong>f(x) = −x² + 6x</strong>:',
        alts: ['−3', '6', '3', '9'],
        correta: 2,
        res: 'x_v = −6 / (2·(−1)) = −6 / (−2) = 3.'
      },
      {
        id: 'm117-m02', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 60,
        q: 'Na função <strong>f(x) = x² − 2x + 5</strong>, qual é o vértice <strong>V</strong>?',
        alts: ['V(−1; 8)', 'V(1; 4)', 'V(1; 5)', 'V(2; 5)'],
        correta: 1,
        res: 'x_v = 2/2 = 1 e y_v = 1 − 2 + 5 = 4 ⇒ V(1; 4).'
      },
      {
        id: 'm117-m03', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116', tempo: 60,
        q: 'Em uma parábola com <strong>a > 0</strong>, o vértice é o ponto mais:',
        alts: [
          'Alto da curva (máximo).',
          'À direita da curva.',
          'À esquerda da curva.',
          'Baixo da curva (mínimo).'
        ],
        correta: 3,
        res: 'Com concavidade para cima (∪), o vértice está no fundo da curva, sendo ponto de mínimo.'
      }
    ],

    fechamento: [
      {
        id: 'm117-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 30,
        q: 'Quando uma função quadrática possui <strong>ponto de máximo</strong>?',
        alts: [
          'Quando a < 0 (concavidade para baixo).',
          'Quando a > 0 (concavidade para cima).',
          'Quando b = 0.',
          'Quando c > 0.'
        ],
        correta: 0,
        res: 'Com a < 0 (∩), o vértice fica no topo da curva, representando um ponto de máximo.'
      },
      {
        id: 'm117-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 30,
        q: 'Em problemas de otimização com função quadrática, o que responde a coordenada <strong>x<sub>v</sub></strong> em comparação com <strong>y<sub>v</sub></strong>?',
        alts: [
          'x_v dá o valor máximo/mínimo atingido; y_v dá onde ocorre.',
          'Ambos sempre têm o mesmo significado.',
          'x_v dá onde (ou em qual instante) o extremo ocorre; y_v dá o valor máximo/mínimo atingido.',
          'x_v dá o corte no eixo y e y_v dá o zero.'
        ],
        correta: 2,
        res: 'Distinção decisiva: x_v é “para qual entrada/tempo ocorre”, e y_v é “qual é o maior ou menor valor atingido”.'
      },
      {
        id: 'm117-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 30,
        q: 'Uma empresa modela seu <strong>custo</strong> por <strong>C(x) = x² − 10x + 40</strong>. Como <strong>a = 1 > 0</strong>, essa função possui:',
        alts: [
          'Valor máximo em y_v.',
          'Valor mínimo em y_v.',
          'Nem máximo nem mínimo.',
          'Apenas valores negativos.'
        ],
        correta: 1,
        res: 'a = 1 > 0 ⇒ concavidade para cima (∪), portanto existe ponto de mínimo (menor custo).'
      },
      {
        id: 'm117-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 30,
        q: 'Na trajetória parabólica de uma bola lançada para cima, qual ponto representa o <strong>instante em que a bola para de subir e começa a descer</strong>?',
        alts: [
          'O zero inicial t = 0.',
          'O segundo corte no eixo t.',
          'O intercepto no eixo vertical.',
          'O vértice da parábola (ponto de máximo).'
        ],
        correta: 3,
        res: 'O vértice marca a virada da subida para a descida, correspondendo à altura máxima atingida.'
      },
      {
        id: 'm117-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 30,
        q: 'Entre todos os retângulos de mesmo <strong>perímetro fixo P</strong> (como um canteiro cercado), qual formato produz sempre a <strong>maior área possível</strong>?',
        svg: mkCanteiro('Canteiro retangular com perímetro 12 m e lados x e 6 - x', 'Canteiro de perímetro P = 12 m', '6 − x', 'x', 'Semiperímetro: x + y = 6 m'),
        alts: [
          'O quadrado (lados iguais).',
          'O retângulo mais estreito e comprido.',
          'Qualquer retângulo com lado 1 m.',
          'Não existe área máxima.'
        ],
        correta: 0,
        res: 'O vértice de A(x) = x(P/2 − x) ocorre em x_v = P/4, fazendo os dois lados iguais (um quadrado!).'
      },
      {
        id: 'm117-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 30,
        q: 'A parábola abaixo modela a trajetória de uma bola. Qual é a <strong>altura máxima</strong> atingida?',
        svg: mkCart('Trajetória parabólica h(t) = -t^2 + 6t com ponto máximo em V(3; 9)', {
          titulo: 'Trajetória h(t) = −t² + 6t',
          xMin: 0, xMax: 6, yMin: 0, yMax: 10,
          xStep: 1, yStep: 2,
          vlines: [{ x: 3, cor: '#dc2626', lbl: 't = 3 s' }],
          paras: [{ a: -1, b: 6, c: 0, cor: '#2563eb', xFrom: 0, xTo: 6 }],
          pts: [{ x: 3, y: 9, cor: '#dc2626', t: 'V(3; 9)', dx: 8, dy: 4 }]
        }),
        alts: ['3 m', '9 m', '6 m', '12 m'],
        correta: 1,
        res: 'A altura máxima é a ordenada do vértice: h_v = 9 m (atingida em t_v = 3 s).'
      },
      {
        id: 'm117-m01', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 60,
        q: 'Para cercar um canteiro retangular com <strong>12 m</strong> de cerca (<strong>A(x) = −x² + 6x</strong>), quais dimensões dão a <strong>área máxima</strong> e qual é essa área?',
        alts: [
          '2 m × 4 m; 8 m²',
          '1 m × 5 m; 5 m²',
          '3 m × 3 m; 9 m²',
          '6 m × 6 m; 36 m²'
        ],
        correta: 2,
        res: 'x_v = −6/(−2) = 3 m; outro lado = 6 − 3 = 3 m; área máxima = 3 · 3 = 9 m².'
      },
      {
        id: 'm117-m02', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 60,
        q: 'Qual é o <strong>valor mínimo</strong> da função <strong>f(x) = x² − 10x + 40</strong>?',
        alts: ['15', '5', '40', '25'],
        correta: 0,
        res: 'x_v = 10/2 = 5. Valor mínimo: y_v = f(5) = 25 − 50 + 40 = 15.'
      },
      {
        id: 'm117-m03', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 60,
        q: 'O lucro diário (em reais) de uma barraca é dado por <strong>L(x) = −x² + 20x − 60</strong>, onde x é a quantidade vendida. Qual é o <strong>lucro máximo</strong>?',
        alts: ['R$ 10,00', 'R$ 60,00', 'R$ 100,00', 'R$ 40,00'],
        correta: 3,
        res: 'x_v = −20/(−2) = 10 unidades. L(10) = −100 + 200 − 60 = R$ 40,00.'
      },
      {
        id: 'm117-m04', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 60,
        q: 'Um projétil segue a trajetória <strong>h(t) = −0,5t² + 4t</strong>. Em que instante ele retorna ao solo (alcance total em tempo)?',
        alts: ['t = 4 s', 't = 8 s', 't = 2 s', 't = 16 s'],
        correta: 1,
        res: 'h(t) = 0 ⇒ t(−0,5t + 4) = 0 ⇒ t = 0 ou t = 8 s (o dobro de t_v = 4 s!).'
      },
      {
        id: 'm117-d01', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 90,
        q: 'A soma de dois números reais é <strong>20</strong>. Qual é o <strong>maior produto possível</strong> entre esses dois números?',
        alts: ['96', '80', '100', '120'],
        correta: 2,
        res: 'P(x) = x(20 − x) = −x² + 20x. x_v = 10 ⇒ ambos são 10, e o produto máximo é 10 · 10 = 100.'
      },
      {
        id: 'm117-d02', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Livro 6 • Mód. 117–118', tempo: 90,
        q: 'A função <strong>f(x) = x² − 4x + k</strong> possui <strong>valor mínimo igual a 8</strong>. Qual é o valor de <strong>k</strong>?',
        alts: ['16', '4', '8', '12'],
        correta: 3,
        res: 'x_v = −(−4)/2 = 2. Logo f(2) = 8 ⇒ 4 − 8 + k = 8 ⇒ k − 4 = 8 ⇒ k = 12.'
      }
    ]
  };

})();
