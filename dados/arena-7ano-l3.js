/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 3 • Mundos conectados • Matemática (Caps. 10 e 11) + Geometria (Cap. 3)
   Total: 15 módulos (3 aberturas de capítulo + 12 módulos com revisão e abertura)
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('provisoria_sem_pdf'), origemLabel, tempo (30|60|90),
              q, svg (opcional), alts[4], correta (0..3), res
   Nota: Todas as questões estão marcadas com origem: 'provisoria_sem_pdf'
         até a chegada dos PDFs oficiais do Livro 3.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgShell(ariaLabel, body) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(ariaLabel) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      body +
      WM_Q +
    '</svg>';
  }

  function svgMapa(ariaLabel, c1, c2, b1T, b1S, b2T, b2S, b3T, b3S, b4T, b4S) {
    var b1 = '<rect x="24" y="22" width="222" height="84" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="135" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">' + esc(b1T) + '</text>' +
      '<text x="135" y="77" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#334155">' + esc(b1S) + '</text>';
    var b2 = '<rect x="24" y="168" width="222" height="84" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
      '<text x="135" y="200" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#5b21b6">' + esc(b2T) + '</text>' +
      '<text x="135" y="223" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#334155">' + esc(b2S) + '</text>';
    var b3 = '<rect x="614" y="22" width="222" height="84" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
      '<text x="725" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#065f46">' + esc(b3T) + '</text>' +
      '<text x="725" y="77" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#334155">' + esc(b3S) + '</text>';
    var b4 = '<rect x="614" y="168" width="222" height="84" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
      '<text x="725" y="200" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="800" fill="#92400e">' + esc(b4T) + '</text>' +
      '<text x="725" y="223" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#334155">' + esc(b4S) + '</text>';
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(ariaLabel) + '">' +
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path d="M 325 126 C 280 110, 272 72, 246 64" stroke="#2563EB"/>' +
        '<path d="M 325 152 C 280 168, 272 204, 246 210" stroke="#7C3AED"/>' +
        '<path d="M 535 126 C 580 110, 588 72, 614 64" stroke="#059669"/>' +
        '<path d="M 535 152 C 580 168, 588 204, 614 210" stroke="#D97706"/>' +
      '</g>' +
      b1 + b2 + b3 + b4 +
      '<rect x="325" y="96" width="210" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="133" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="16.5" font-weight="900" fill="#FFFFFF">' + esc(c1) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="700" fill="#DBEAFE">' + esc(c2) + '</text>' +
      WM_MAPA +
    '</svg>';
  }

  function svgExpr(ariaLabel, expr, nota) {
    var fs = expr.length > 26 ? 17 : (expr.length > 20 ? 19.5 : 22);
    var body = '<rect x="22" y="22" width="376" height="96" rx="12" fill="#0f172a"/>' +
      '<text x="210" y="' + (nota ? 69 : 77) + '" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="' + fs + '" font-weight="900" fill="#f8fafc">' + esc(expr) + '</text>';
    if (nota) {
      body += '<text x="210" y="98" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#93c5fd">' + esc(nota) + '</text>';
    }
    return svgShell(ariaLabel, body);
  }

  function svgCards(ariaLabel, titulo, items) {
    var n = items.length;
    var gap = 10;
    var padX = 20;
    var w = Math.floor((420 - padX * 2 - gap * (n - 1)) / n);
    var body = '<text x="210" y="24" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    var i, x, it;
    for (i = 0; i < n; i++) {
      it = items[i];
      x = padX + i * (w + gap);
      body += '<rect x="' + x + '" y="36" width="' + w + '" height="82" rx="9" fill="' + (it.bg || '#eff6ff') + '" stroke="' + (it.bd || '#93c5fd') + '" stroke-width="1.6"/>' +
        '<text x="' + (x + w / 2) + '" y="59" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="' + (it.fg || '#1e3a8a') + '">' + esc(it.t) + '</text>' +
        '<text x="' + (x + w / 2) + '" y="89" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="' + (it.fs || (n >= 4 ? 16 : 19)) + '" font-weight="900" fill="' + (it.vc || it.fg || '#0f172a') + '">' + esc(it.v) + '</text>';
      if (it.s) {
        body += '<text x="' + (x + w / 2) + '" y="109" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + esc(it.s) + '</text>';
      }
    }
    return svgShell(ariaLabel, body);
  }

  function svgExtrato(ariaLabel, titulo, linhas) {
    var body = '<rect x="30" y="14" width="360" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<rect x="30" y="14" width="360" height="26" rx="10" fill="#0f172a"/>' +
      '<rect x="30" y="28" width="360" height="12" fill="#0f172a"/>' +
      '<text x="210" y="31" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#f8fafc">' + esc(titulo) + '</text>';
    var step = Math.floor(74 / Math.max(linhas.length, 1));
    var i, y, l;
    for (i = 0; i < linhas.length; i++) {
      l = linhas[i];
      y = 58 + i * step;
      body += '<text x="48" y="' + y + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#334155">' + esc(l.k) + '</text>' +
        '<text x="372" y="' + y + '" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="12.5" font-weight="900" fill="' + (l.c || '#0f172a') + '">' + esc(l.v) + '</text>';
      if (i < linhas.length - 1) {
        body += '<line x1="48" y1="' + (y + 8) + '" x2="372" y2="' + (y + 8) + '" stroke="#e2e8f0"/>';
      }
    }
    return svgShell(ariaLabel, body);
  }

  function svgTabelaDecimal(ariaLabel, titulo, r1, r2, r3, op) {
    // r1, r2, r3 = strings no formato "  3,45" ou " 12,80" (alinhados pela vírgula)
    var cols = ['D', 'U', ',', 'd', 'c', 'm'];
    var xs = [108, 152, 192, 232, 276, 320];
    var body = '<text x="210" y="21" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<rect x="74" y="28" width="272" height="92" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="192" y1="28" x2="192" y2="120" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>';
    var i, j, ch;
    for (i = 0; i < cols.length; i++) {
      body += '<text x="' + xs[i] + '" y="44" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="' + (cols[i] === ',' ? '#dc2626' : '#64748b') + '">' + cols[i] + '</text>';
    }
    body += '<line x1="74" y1="50" x2="346" y2="50" stroke="#e2e8f0"/>';
    var rows = [r1, r2, r3];
    var ys = [71, 91, 113];
    for (j = 0; j < 3; j++) {
      if (j === 1 && op) {
        body += '<text x="86" y="' + ys[j] + '" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="14" font-weight="900" fill="#2563eb">' + esc(op) + '</text>';
      }
      if (j === 2) {
        body += '<line x1="84" y1="97" x2="338" y2="97" stroke="#0f172a" stroke-width="1.8"/>';
      }
      for (i = 0; i < 6; i++) {
        ch = rows[j][i] || '';
        if (ch !== ' ') {
          body += '<text x="' + xs[i] + '" y="' + ys[j] + '" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="15" font-weight="900" fill="' + (ch === ',' ? '#dc2626' : (j === 2 ? '#047857' : '#0f172a')) + '">' + esc(ch) + '</text>';
        }
      }
    }
    return svgShell(ariaLabel, body);
  }

  function svgDesloca(ariaLabel, antes, seta, depois, cor) {
    var c = cor || '#2563eb';
    var body = '<rect x="26" y="34" width="132" height="66" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>' +
      '<text x="92" y="74" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="22" font-weight="900" fill="#0f172a">' + esc(antes) + '</text>' +
      '<line x1="162" y1="67" x2="254" y2="67" stroke="' + c + '" stroke-width="3"/>' +
      '<polygon points="258,67 248,61 248,73" fill="' + c + '"/>' +
      '<rect x="172" y="40" width="76" height="22" rx="11" fill="#eff6ff" stroke="' + c + '" stroke-width="1.4"/>' +
      '<text x="210" y="55" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="' + c + '">' + esc(seta) + '</text>' +
      '<rect x="262" y="34" width="132" height="66" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>' +
      '<text x="328" y="74" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="22" font-weight="900" fill="#047857">' + esc(depois) + '</text>';
    return svgShell(ariaLabel, body);
  }

  function svgBalanca(ariaLabel, esq, dir, status) {
    var cor = status === 'ok' ? '#059669' : '#1d4ed8';
    var body = '<polygon points="210,74 190,118 230,118" fill="#334155"/>' +
      '<rect x="160" y="116" width="100" height="8" rx="4" fill="#0f172a"/>' +
      '<line x1="72" y1="68" x2="348" y2="68" stroke="' + cor + '" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="210" cy="68" r="6" fill="#fff" stroke="' + cor + '" stroke-width="2.5"/>' +
      // Prato esquerdo
      '<line x1="92" y1="68" x2="92" y2="54" stroke="#64748b" stroke-width="2"/>' +
      '<rect x="34" y="22" width="116" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
      '<text x="92" y="45" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="16" font-weight="900" fill="#1e3a8a">' + esc(esq) + '</text>' +
      // Prato direito
      '<line x1="328" y1="68" x2="328" y2="54" stroke="#64748b" stroke-width="2"/>' +
      '<rect x="270" y="22" width="116" height="36" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>' +
      '<text x="328" y="45" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="16" font-weight="900" fill="#065f46">' + esc(dir) + '</text>' +
      '<text x="210" y="44" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="22" font-weight="900" fill="' + cor + '">=</text>';
    return svgShell(ariaLabel, body);
  }

  function svgAngulo(ariaLabel, graus, txtAng, opts) {
    opts = opts || {};
    var cx = 148, cy = 108, r = 90;
    var rad = graus * Math.PI / 180;
    var x1 = cx + r, y1 = cy;
    var x2 = cx + r * Math.cos(rad);
    var y2 = cy - r * Math.sin(rad);
    var arcR = 32;
    var ax1 = cx + arcR, ay1 = cy;
    var ax2 = cx + arcR * Math.cos(rad), ay2 = cy - arcR * Math.sin(rad);
    var largeArc = graus > 180 ? 1 : 0;
    var midRad = (graus / 2) * Math.PI / 180;
    var lx = cx + 52 * Math.cos(midRad), ly = cy - 52 * Math.sin(midRad);
    var body = '<line x1="' + cx + '" y1="' + cy + '" x2="' + x1.toFixed(1) + '" y2="' + y1.toFixed(1) + '" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>';
    if (opts.reto) {
      body += '<path d="M ' + (cx + 18) + ' ' + cy + ' L ' + (cx + 18) + ' ' + (cy - 18) + ' L ' + cx + ' ' + (cy - 18) + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<circle cx="' + (cx + 9) + '" cy="' + (cy - 9) + '" r="2.2" fill="#2563eb"/>';
    } else {
      body += '<path d="M ' + ax1.toFixed(1) + ' ' + ay1.toFixed(1) + ' A ' + arcR + ' ' + arcR + ' 0 ' + largeArc + ' 0 ' + ax2.toFixed(1) + ' ' + ay2.toFixed(1) + '" fill="none" stroke="#2563eb" stroke-width="2.4"/>';
    }
    if (opts.bissetriz) {
      var bx = cx + (r + 4) * Math.cos(midRad), by = cy - (r + 4) * Math.sin(midRad);
      body += '<line x1="' + cx + '" y1="' + cy + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="#059669" stroke-width="2.4" stroke-dasharray="6 4"/>' +
        '<text x="' + (bx + 8).toFixed(1) + '" y="' + (by + 4).toFixed(1) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#047857">' + esc(opts.bissetrizLabel || 'P') + '</text>';
    }
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#dc2626"/>' +
      '<text x="' + (cx - 10) + '" y="' + (cy + 16) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">O</text>' +
      '<text x="' + (x1 + 12) + '" y="' + (y1 + 4) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(opts.lblA || 'A') + '</text>' +
      '<text x="' + (x2 + (x2 >= cx ? 10 : -14)).toFixed(1) + '" y="' + (y2 - 4).toFixed(1) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(opts.lblB || 'B') + '</text>' +
      '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#1d4ed8">' + esc(txtAng) + '</text>';
    if (opts.nota) {
      body += '<rect x="268" y="26" width="132" height="72" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>' +
        '<text x="334" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">' + esc(opts.notaT || 'DADO') + '</text>' +
        '<text x="334" y="79" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="13.5" font-weight="900" fill="#1d4ed8">' + esc(opts.nota) + '</text>';
    }
    return svgShell(ariaLabel, body);
  }

  function svgRetasOPV(ariaLabel, alphaGraus, lblEsq, lblDir, lblCima, lblBaixo) {
    var cx = 210, cy = 72, len = 104;
    var rad = alphaGraus * Math.PI / 180;
    var dx = len * Math.cos(rad), dy = len * Math.sin(rad);
    var body = '<line x1="' + (cx - len) + '" y1="' + cy + '" x2="' + (cx + len) + '" y2="' + cy + '" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>' +
      '<line x1="' + (cx - dx).toFixed(1) + '" y1="' + (cy + dy).toFixed(1) + '" x2="' + (cx + dx).toFixed(1) + '" y2="' + (cy - dy).toFixed(1) + '" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>' +
      '<path d="M ' + (cx + 30) + ' ' + cy + ' A 30 30 0 0 0 ' + (cx + 30 * Math.cos(rad)).toFixed(1) + ' ' + (cy - 30 * Math.sin(rad)).toFixed(1) + '" fill="none" stroke="#059669" stroke-width="2.6"/>' +
      '<path d="M ' + (cx - 30) + ' ' + cy + ' A 30 30 0 0 0 ' + (cx - 30 * Math.cos(rad)).toFixed(1) + ' ' + (cy + 30 * Math.sin(rad)).toFixed(1) + '" fill="none" stroke="#059669" stroke-width="2.6"/>' +
      '<path d="M ' + (cx + 22 * Math.cos(rad)).toFixed(1) + ' ' + (cy - 22 * Math.sin(rad)).toFixed(1) + ' A 22 22 0 0 0 ' + (cx - 22) + ' ' + cy + '" fill="none" stroke="#7c3aed" stroke-width="2.4"/>' +
      '<path d="M ' + (cx - 22 * Math.cos(rad)).toFixed(1) + ' ' + (cy + 22 * Math.sin(rad)).toFixed(1) + ' A 22 22 0 0 0 ' + (cx + 22) + ' ' + cy + '" fill="none" stroke="#7c3aed" stroke-width="2.4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#dc2626"/>' +
      '<text x="' + (cx + 58) + '" y="' + (cy - 12) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#047857">' + esc(lblDir) + '</text>' +
      '<text x="' + (cx - 58) + '" y="' + (cy + 22) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#047857">' + esc(lblEsq) + '</text>' +
      '<text x="' + (cx - 6) + '" y="' + (cy - 36) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#6d28d9">' + esc(lblCima) + '</text>' +
      '<text x="' + (cx + 6) + '" y="' + (cy + 46) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#6d28d9">' + esc(lblBaixo) + '</text>';
    return svgShell(ariaLabel, body);
  }

  function svgRelogio(ariaLabel, hora, rotulo) {
    var cx = 136, cy = 72, r = 52;
    var hAng = (90 - (hora % 12) * 30) * Math.PI / 180;
    var hx = cx + 30 * Math.cos(hAng), hy = cy - 30 * Math.sin(hAng);
    var body = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>' +
      '<text x="' + cx + '" y="' + (cy - 37) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#334155">12</text>' +
      '<text x="' + (cx + 40) + '" y="' + (cy + 4) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#334155">3</text>' +
      '<text x="' + cx + '" y="' + (cy + 44) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#334155">6</text>' +
      '<text x="' + (cx - 40) + '" y="' + (cy + 4) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#334155">9</text>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - 34) + '" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
      '<rect x="218" y="34" width="174" height="74" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>' +
      '<text x="305" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">HORÁRIO: ' + esc(hora + ':00') + '</text>' +
      '<text x="305" y="88" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#334155">' + esc(rotulo) + '</text>';
    return svgShell(ariaLabel, body);
  }

  function svgCompasso(ariaLabel, titulo, nota) {
    var body = '<text x="210" y="21" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      // Ângulo original à esquerda
      '<line x1="46" y1="106" x2="174" y2="106" stroke="#0f172a" stroke-width="2.6"/>' +
      '<line x1="46" y1="106" x2="132" y2="38" stroke="#0f172a" stroke-width="2.6"/>' +
      '<path d="M 106 106 A 60 60 0 0 0 93 69" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="106" y1="106" x2="93" y2="69" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<circle cx="106" cy="106" r="3.5" fill="#2563eb"/><text x="106" y="121" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">M</text>' +
      '<circle cx="93" cy="69" r="3.5" fill="#2563eb"/><text x="82" y="64" font-size="10.5" font-weight="800" fill="#1d4ed8">N</text>' +
      '<text x="38" y="114" font-size="11" font-weight="800" fill="#0f172a">O</text>' +
      // Seta de transporte
      '<path d="M 186 72 L 222 72" stroke="#059669" stroke-width="2.5"/>' +
      '<polygon points="228,72 218,67 218,77" fill="#059669"/>' +
      // Cópia à direita
      '<line x1="248" y1="106" x2="376" y2="106" stroke="#0f172a" stroke-width="2.6"/>' +
      '<line x1="248" y1="106" x2="334" y2="38" stroke="#059669" stroke-width="2.6"/>' +
      '<path d="M 308 106 A 60 60 0 0 0 295 69" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="308" cy="106" r="3.5" fill="#059669"/><text x="308" y="121" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">M\'</text>' +
      '<circle cx="295" cy="69" r="3.5" fill="#059669"/><text x="284" y="64" font-size="10.5" font-weight="800" fill="#047857">N\'</text>' +
      '<text x="236" y="114" font-size="11" font-weight="800" fill="#0f172a">O\'</text>' +
      '<text x="210" y="136" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#475569">' + esc(nota) + '</text>';
    return svgShell(ariaLabel, body);
  }

  // =========================================================================
  // 1) MÓDULOS 46 E 47 — CAP 10 (OPENER) — Adição com números decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-46-47'] = {
    titulo: 'Adição com números decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 46 e 47',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 30,
        q: 'Qual é a regra essencial ao armar uma <strong>adição de números decimais</strong> no quadro de ordens?',
        svg: svgTabelaDecimal('Quadro de ordens com vírgula alinhada em 3,45 + 1,80 = 5,25', 'ALINHAMENTO POSICIONAL', ' 3,45 ', ' 1,80 ', ' 5,25 ', '+'),
        alts: [
          'Alinhar os números pelo último algarismo à direita.',
          'Alinhar vírgula embaixo de vírgula (ordem com ordem).',
          'Ignorar a vírgula e somar tudo como se fossem inteiros.',
          'Colocar sempre o menor número acima do maior.'
        ],
        correta: 1,
        res: 'Alinhar vírgula embaixo de vírgula garante que décimos sejam somados com décimos, centésimos com centésimos e inteiros com inteiros.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 30,
        q: 'O que acontece quando acrescentamos <strong>zeros à direita</strong> da parte decimal de um número, como em 1,8 = 1,80 = 1,800?',
        alts: [
          'O valor do número fica dez vezes maior a cada zero.',
          'O valor do número fica dez vezes menor a cada zero.',
          'O número passa a ser negativo.',
          'O valor do número permanece exatamente igual.'
        ],
        correta: 3,
        res: 'Zeros à direita da parte decimal não alteram o valor numérico e ajudam a igualar as casas antes da soma.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 30,
        q: 'Qual é o resultado da adição <strong>3,45 + 1,8</strong>?',
        alts: ['3,63', '4,25', '5,25', '5,15'],
        correta: 2,
        res: 'Igualando as casas: 3,45 + 1,80 = 5,25. O resultado 3,63 é o erro típico de desalinhar a vírgula.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 30,
        q: 'Para <strong>estimar rapidamente</strong> o resultado de 3,45 + 1,80 antes de armar a conta, qual pensamento é mais adequado?',
        alts: [
          'Arredondar para 3,5 + 1,8 = 5,3 para checar a ordem de grandeza.',
          'Somar 345 + 18 = 363 e colocar a vírgula no começo.',
          'Descartar os algarismos inteiros e somar apenas 0,45 + 0,80.',
          'Multiplicar 3 por 1 e ignorar os décimos.'
        ],
        correta: 0,
        res: 'A estimativa mental usando valores próximos (3,5 + 1,8 = 5,3) acusa imediatamente erros de posição da vírgula.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 30,
        q: 'Quanto vale <strong>0,7 + 0,6</strong>?',
        alts: ['0,13', '1,13', '1,03', '1,3'],
        correta: 3,
        res: '7 décimos + 6 décimos = 13 décimos = 1 inteiro e 3 décimos (1,3).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 30,
        q: 'No número <strong>1,325</strong>, qual ordem posicional é ocupada pelo algarismo <strong>5</strong>?',
        alts: ['Décimos', 'Centésimos', 'Milésimos', 'Unidades inteiras'],
        correta: 2,
        res: 'Após a vírgula, a 1ª casa é dos décimos (3), a 2ª dos centésimos (2) e a 3ª dos milésimos (5).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 60,
        q: 'Um cabo é formado por três trechos de <strong>2,4 m</strong>, <strong>0,75 m</strong> e <strong>1,325 m</strong>. Qual é o comprimento total?',
        svg: svgCards('Três trechos de cabo: 2,4 m, 0,75 m e 1,325 m', 'COMPRIMENTO DOS TRECHOS', [
          { t: 'TRECHO 1', v: '2,4 m', s: '2,400 m', bg: '#eff6ff', bd: '#93c5fd', fg: '#1e3a8a' },
          { t: 'TRECHO 2', v: '0,75 m', s: '0,750 m', bg: '#f5f3ff', bd: '#c4b5fd', fg: '#5b21b6' },
          { t: 'TRECHO 3', v: '1,325 m', s: '1,325 m', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46' }
        ]),
        alts: ['4,475 m', '3,475 m', '4,575 m', '4,375 m'],
        correta: 0,
        res: 'Igualando a 3 casas: 2,400 + 0,750 + 1,325 = 4,475 m.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 60,
        q: 'Um estudante somou <strong>4,25 + 1,5</strong> e obteve <strong>4,40</strong>. Por que essa resposta está errada?',
        alts: [
          'Porque ele somou os inteiros antes dos décimos.',
          'Porque alinhou o 5 dos décimos sob o 5 dos centésimos.',
          'Porque não é possível somar números com quantidades diferentes de casas.',
          'Porque 1,5 é maior que 4,25.'
        ],
        correta: 1,
        res: 'Sem preencher 1,50, o 5 foi somado nos centésimos (0,05) em vez dos décimos (0,50). A soma correta é 5,75.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 60,
        q: 'Ao somar o número inteiro <strong>7</strong> com <strong>2,085</strong>, obtemos:',
        alts: ['2,092', '7,285', '9,850', '9,085'],
        correta: 3,
        res: 'Todo inteiro tem vírgula à direita: 7 = 7,000. Assim, 7,000 + 2,085 = 9,085.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 60,
        q: 'Qual par de números decimais apresenta exatamente a mesma soma que <strong>0,45 + 0,55</strong>?',
        alts: ['0,25 + 0,65', '0,3 + 0,7', '0,4 + 0,5', '0,85 + 0,25'],
        correta: 1,
        res: '0,45 + 0,55 = 1,00. Apenas 0,3 + 0,7 também resulta em 1,0.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 90,
        q: 'Qual é o valor de <strong>12,08 + 3,9 + 0,045 + 4</strong>?',
        svg: svgExpr('Adição de quatro parcelas decimais e inteira', '12,08 + 3,9 + 0,045 + 4 = ?', 'Iguale todas as parcelas a 3 casas decimais'),
        alts: ['19,925', '16,425', '20,025', '20,125'],
        correta: 2,
        res: '12,080 + 3,900 = 15,980; 15,980 + 0,045 = 16,025; 16,025 + 4,000 = 20,025.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 46–47',
        tempo: 90,
        q: 'Na adição <strong>x + 1,75 = 4,2</strong>, somando as parcelas corretamente, qual é o número decimal <strong>x</strong>?',
        alts: ['2,45', '2,55', '3,55', '5,95'],
        correta: 0,
        res: 'Testando pela operação inversa: 2,45 + 1,75 = 4,20 = 4,2.'
      }
    ]
  };

  // =========================================================================
  // 2) MÓDULOS 48 E 49 — CAP 10 — Subtração com números decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-48-49'] = {
    titulo: 'Subtração com números decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 48 e 49',
    moduloAnterior: 'Módulos 46 e 47',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 46 e 47',
      titulo: 'O Essencial: Adição com Números Decimais',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 46 e 47: Adição com números decimais',
        'Adição', 'Decimal',
        'Alinhar Vírgula', 'Ordem embaixo de ordem',
        'Igualar Casas', 'Zeros à direita não alteram',
        'Estimativa Rápida', 'Cheque os inteiros antes',
        'Soma com Reagrupamento', '10 décimos = 1 unidade'
      ),
      pontos: [
        '<strong>Vírgula embaixo de vírgula</strong>: alinhe décimos com décimos, centésimos com centésimos e milésimos com milésimos.',
        '<strong>Zeros à direita</strong> na parte decimal (ex.: 2,4 = 2,400) apenas igualam casas e não mudam o valor.',
        '<strong>Estimativa mental</strong> das partes inteiras evita erros grosseiros de posição da vírgula.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 30,
        q: 'Na adição <strong>2,5 + 0,75</strong>, por que escrevemos <strong>2,5</strong> como <strong>2,50</strong>?',
        alts: [
          'Para igualar as casas decimais sem alterar o valor do número.',
          'Para multiplicar o número 2,5 por 10.',
          'Para transformar o número em inteiro.',
          'Para arredondar o número para 3.'
        ],
        correta: 0,
        res: 'Acrescentar zero à direita da parte decimal mantém o valor (2,5 = 2,50) e alinha as ordens.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 30,
        q: 'Onde fica a <strong>vírgula invisível</strong> de qualquer número inteiro, como o número <strong>10</strong>?',
        alts: [
          'À esquerda do 1.',
          'Entre o 1 e o 0.',
          'À direita do 0 (10 = 10,00).',
          'Números inteiros não podem ser escritos com vírgula.'
        ],
        correta: 2,
        res: 'Todo número inteiro termina na casa das unidades, logo sua vírgula fica imediatamente à direita: 10 = 10,00.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 30,
        q: 'Qual é a soma <strong>1,25 + 2,5</strong>?',
        alts: ['1,50', '3,75', '3,30', '4,25'],
        correta: 1,
        res: '1,25 + 2,50 = 3,75.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 30,
        q: 'Qual estimativa está mais próxima de <strong>4,9 + 2,05</strong>?',
        alts: ['5', '6', '9', '7'],
        correta: 3,
        res: '4,9 ≈ 5 e 2,05 ≈ 2, então a soma fica próxima de 5 + 2 = 7 (valor exato: 6,95).'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 30,
        q: 'Quantos centésimos existem em <strong>0,4</strong>?',
        alts: ['4', '400', '0,4', '40'],
        correta: 3,
        res: '0,4 = 0,40, o que corresponde a 40 centésimos.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 60,
        q: 'Na soma decimal, se os <strong>centésimos</strong> somarem <strong>14</strong>, o que fazemos?',
        alts: [
          'Escrevemos 4 nos centésimos e levamos 1 para os décimos.',
          'Escrevemos 14 inteiro na casa dos centésimos.',
          'Levamos 1 para as unidades inteiras e pulamos os décimos.',
          'Descartamos o algarismo 1.'
        ],
        correta: 0,
        res: 'Como 10 centésimos equivalem a 1 décimo, ficam 4 centésimos e vai 1 décimo.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 60,
        q: 'Em qual igualdade os dois lados representam o <strong>mesmo número</strong>?',
        alts: ['3,05 = 3,5', '0,9 = 0,09', '10,4 = 10,400', '2,10 = 2,01'],
        correta: 2,
        res: 'Apenas acrescentar zeros à direita após a vírgula preserva o valor: 10,4 = 10,400.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 46–47',
        tempo: 60,
        q: 'Calcule mentalmente: <strong>1,6 + 0,8 + 0,6</strong>.',
        alts: ['2,8', '3,0', '3,2', '2,4'],
        correta: 1,
        res: '1,6 + 0,6 = 2,2; somando 0,8 obtemos 3,0.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 30,
        q: 'Ao calcular <strong>10 − 3,45</strong>, por que é indispensável escrever <strong>10</strong> como <strong>10,00</strong>?',
        alts: [
          'Porque 10,00 é maior que 10.',
          'Para poder realizar os reagrupamentos corretos nas casas de décimos e centésimos.',
          'Porque números inteiros não aceitam subtração.',
          'Para deixar a vírgula no meio do número.'
        ],
        correta: 1,
        res: 'Sem os zeros no minuendo (10,00), os reagrupamentos de inteiros para décimos e centésimos não ficam alinhados.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 30,
        q: 'Qual é o resultado de <strong>10 − 3,45</strong>?',
        svg: svgTabelaDecimal('Subtração 10,00 − 3,45 = 6,55 alinhada pela vírgula', 'COMPLETE COM ZEROS', '10,00 ', ' 3,45 ', ' 6,55 ', '−'),
        alts: ['7,45', '7,55', '6,55', '6,45'],
        correta: 2,
        res: '10,00 − 3,45 = 6,55. Conferindo: 6,55 + 3,45 = 10,00.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 30,
        q: 'Quando subtraímos um decimal <strong>maior</strong> de um <strong>menor</strong>, como em <strong>2,5 − 4,1</strong>, qual é o sinal do resultado?',
        alts: ['Sempre positivo', 'Sempre negativo', 'Igual a zero', 'Depende da quantidade de casas'],
        correta: 1,
        res: 'Pela regra de sinais, o módulo maior é negativo (−4,1), logo o resultado é negativo: −(4,1 − 2,5) = −1,6.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 30,
        q: 'Qual é o valor de <strong>2,5 − 4,1</strong>?',
        alts: ['−1,6', '+1,6', '−2,4', '−1,4'],
        correta: 0,
        res: '2,5 − 4,1 = −(4,1 − 2,5) = −1,6.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 30,
        q: 'Qual erro acontece quando alguém faz <strong>8 − 2,35 = 6,35</strong>?',
        alts: [
          'Esqueceu de subtrair os inteiros.',
          'Alinhou os números pela esquerda em vez da vírgula.',
          'Somou em vez de subtrair.',
          'Apenas desceu o 0,35 sem completar 8,00 e reagrupar.'
        ],
        correta: 3,
        res: 'O aluno subtraiu 8 − 2 = 6 e simplesmente copiou ,35. O correto é 8,00 − 2,35 = 5,65.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 30,
        q: 'Para conferir se <strong>a − b = c</strong> está certa, qual soma deve ser verdadeira?',
        alts: ['a + b = c', 'a + c = b', 'b − c = a', 'c + b = a'],
        correta: 3,
        res: 'A operação inversa da subtração é a adição: resultado (c) + subtraendo (b) = minuendo (a).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 60,
        q: 'Uma compra custou <strong>R$ 34,68</strong> e foi paga com uma cédula de <strong>R$ 50,00</strong>. Qual é o troco exato?',
        svg: svgCards('Pagamento de R$ 50,00 para compra de R$ 34,68', 'CÁLCULO DE TROCO', [
          { t: 'PAGO', v: 'R$ 50,00', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46' },
          { t: 'COMPRA', v: 'R$ 34,68', bg: '#fef2f2', bd: '#fca5a5', fg: '#991b1b' },
          { t: 'TROCO', v: '?', bg: '#eff6ff', bd: '#93c5fd', fg: '#1e3a8a' }
        ]),
        alts: ['R$ 16,32', 'R$ 15,32', 'R$ 15,42', 'R$ 16,42'],
        correta: 1,
        res: '50,00 − 34,68: 100 − 68 = 32 centavos e 49 − 34 = 15 reais ⇒ R$ 15,32.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 60,
        q: 'Qual é o sinal e o significado de <strong>−3,2 − 1,8</strong>?',
        alts: [
          'Positivo (+5,0), pois os sinais são iguais.',
          'Negativo (−1,4), pois subtraímos 1,8 de 3,2.',
          'Negativo (−5,0), pois acumulamos duas parcelas negativas.',
          'Zero, pois as casas decimais se anulam.'
        ],
        correta: 2,
        res: 'Sinais iguais: soma-se os módulos (3,2 + 1,8 = 5,0) e conserva-se o sinal negativo: −5,0.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 60,
        q: 'Quanto é <strong>6,3 − 2,745</strong>?',
        alts: ['3,555', '3,655', '4,555', '3,445'],
        correta: 0,
        res: 'Igualando a 3 casas: 6,300 − 2,745 = 3,555.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 60,
        q: 'Se uma conta tinha saldo de <strong>−R$ 12,40</strong> e sofreu outro débito de <strong>R$ 5,60</strong>, o novo saldo fica:',
        alts: ['Mais próximo de zero.', 'Igual a −R$ 6,80.', 'Positivo (+R$ 18,00).', 'Mais negativo (−R$ 18,00).'],
        correta: 3,
        res: 'Débito sobre saldo negativo afunda ainda mais o saldo: −12,40 − 5,60 = −R$ 18,00.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 90,
        q: 'Calcule o valor da diferença <strong>100 − 47,835</strong>.',
        svg: svgExpr('Subtração 100 − 47,835', '100,000 − 47,835 = ?', 'Use reagrupamento ou complete até 100'),
        alts: ['53,165', '52,265', '52,165', '52,175'],
        correta: 2,
        res: '99,999 − 47,835 = 52,164; somando 0,001 chegamos a 52,165.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 48–49',
        tempo: 90,
        q: 'Em uma prova, a temperatura mínima foi <strong>−4,6 °C</strong> e a máxima foi <strong>+7,25 °C</strong>. Qual foi a variação (máx − mín)?',
        alts: ['11,85 °C', '2,65 °C', '11,75 °C', '−11,85 °C'],
        correta: 0,
        res: '7,25 − (−4,6) = 7,25 + 4,60 = 11,85 °C.'
      }
    ]
  };

  // =========================================================================
  // 3) MÓDULO 50 — CAP 10 — Problemas de adição e subtração decimal
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-50'] = {
    titulo: 'Problemas de adição e subtração decimal',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulo 50',
    moduloAnterior: 'Módulos 48 e 49',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 48 e 49',
      titulo: 'O Essencial: Subtração com Números Decimais',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 48 e 49: Subtração com números decimais',
        'Subtração', 'Decimal',
        'Complete com Zeros', 'Ex.: 10 = 10,00',
        'Vírgula Alinhada', 'Subtraia ordem por ordem',
        'Regra de Sinais', 'Se B > A, resultado negativo',
        'Prova Real', 'c + b deve voltar para a'
      ),
      pontos: [
        '<strong>Complete o minuendo com zeros</strong> sempre que ele tiver menos casas decimais que o subtraendo.',
        '<strong>Sinais</strong>: em 2,5 − 4,1, subtraia os módulos (4,1 − 2,5) e conserve o sinal do maior módulo (−1,6).',
        '<strong>Conferência rápida</strong>: some o resultado com o subtraendo para confirmar o minuendo original.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 30,
        q: 'Ao calcular <strong>15 − 6,28</strong>, como devemos reescrever o número <strong>15</strong> para não errar?',
        alts: ['1,50', '15,0', '15,00', '0,15'],
        correta: 2,
        res: '15 tem duas casas a completar para alinhar com 6,28: 15,00.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 30,
        q: 'Qual operação confere se <strong>50,00 − 34,68 = 15,32</strong> está correta?',
        alts: ['15,32 + 34,68 = 50,00', '50,00 + 15,32 = 34,68', '34,68 − 15,32 = 50,00', '15,32 × 34,68 = 50,00'],
        correta: 0,
        res: 'Somando o troco (15,32) com o valor da compra (34,68), voltamos ao valor pago (50,00).'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 30,
        q: 'Quanto vale <strong>5,0 − 1,75</strong>?',
        alts: ['4,25', '3,25', '3,75', '3,35'],
        correta: 1,
        res: '5,00 − 1,75 = 3,25.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 30,
        q: 'Qual afirmação sobre <strong>1,4 − 3,9</strong> é verdadeira?',
        alts: [
          'O resultado é positivo porque 3,9 > 1,4.',
          'O resultado é igual a −2,5.',
          'O resultado é igual a −5,3.',
          'Não existe resultado porque o minuendo é menor.'
        ],
        correta: 1,
        res: 'Subtraindo os módulos: 3,9 − 1,4 = 2,5; conservando o sinal do maior módulo: −2,5.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 30,
        q: 'Um aluno pagou R$ 13,20 com uma nota de R$ 20,00. O troco correto é:',
        alts: ['R$ 7,80', 'R$ 7,20', 'R$ 6,20', 'R$ 6,80'],
        correta: 3,
        res: '20,00 − 13,20 = R$ 6,80.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 60,
        q: 'Sem fazer conta exata, qual é a ordem de grandeza de <strong>29,85 − 11,92</strong>?',
        alts: ['Cerca de 18', 'Cerca de 11', 'Cerca de 42', 'Cerca de 8'],
        correta: 0,
        res: 'Aproximando: 30 − 12 = 18 (valor exato: 17,93).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 60,
        q: 'Na reta numérica, qual é a distância entre <strong>−2,5</strong> e <strong>+1,5</strong>?',
        alts: ['1,0', '3,5', '4,0', '−4,0'],
        correta: 2,
        res: 'Distância = maior − menor = 1,5 − (−2,5) = 1,5 + 2,5 = 4,0.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 48–49',
        tempo: 60,
        q: 'Qual número completa a igualdade <strong>7,4 − □ = 2,65</strong>?',
        alts: ['4,85', '5,75', '10,05', '4,75'],
        correta: 3,
        res: '□ = 7,40 − 2,65 = 4,75.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 30,
        q: 'Em um extrato bancário, um <strong>depósito (crédito)</strong> e uma <strong>compra (débito)</strong> são representados, respectivamente, por:',
        alts: ['Sinal negativo (−) e sinal positivo (+).', 'Sinal positivo (+) e sinal negativo (−).', 'Ambos com sinal positivo (+).', 'Ambos com sinal negativo (−).'],
        correta: 1,
        res: 'Créditos/entradas somam ao saldo (+) e débitos/saídas subtraem do saldo (−).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 30,
        q: 'Qual fórmula organiza corretamente o cálculo de um saldo final a partir de várias movimentações?',
        alts: [
          'Saldo final = Entradas − Saldo inicial',
          'Saldo final = Saldo inicial − Entradas − Saídas',
          'Saldo final = Saldo inicial + Entradas − Saídas',
          'Saldo final = Saídas − Entradas'
        ],
        correta: 2,
        res: 'Agrupar todas as entradas (+) e subtrair todas as saídas (−) do saldo inicial reduz erros de sinal.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 30,
        q: 'Em uma corrida, Lia fez <strong>12,48 s</strong> e Ana fez <strong>12,15 s</strong>. Quem foi mais rápida e por quanto tempo?',
        alts: [
          'Ana, por 0,33 s.',
          'Lia, por 0,33 s.',
          'Ana, por 0,43 s.',
          'Empataram no tempo.'
        ],
        correta: 0,
        res: 'Em cronômetros, o menor tempo vence: 12,48 − 12,15 = 0,33 s mais rápida.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 30,
        q: 'Para conferir se um troco de <strong>R$ 15,32</strong> em uma compra de <strong>R$ 34,68</strong> paga com <strong>R$ 50,00</strong> está certo, você deve:',
        alts: [
          'Subtrair 34,68 de 15,32.',
          'Multiplicar 15,32 por 2.',
          'Ignorar os centavos e conferir só 15 + 34.',
          'Somar 15,32 + 34,68 e verificar se dá 50,00.'
        ],
        correta: 3,
        res: 'A operação inversa (c + b = a) valida instantaneamente a subtração em prova.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 30,
        q: 'Uma nota fiscal mostra dois itens: <strong>R$ 14,90</strong> e <strong>R$ 8,60</strong>. O total a pagar é:',
        alts: ['R$ 22,50', 'R$ 23,50', 'R$ 24,50', 'R$ 23,40'],
        correta: 1,
        res: '14,90 + 8,60 = 23,50.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 30,
        q: 'Se uma conta termina o mês com saldo de <strong>−R$ 13,70</strong>, o que isso significa?',
        alts: [
          'Há R$ 13,70 disponíveis para saque.',
          'Não houve movimentação no mês.',
          'O banco depositou R$ 13,70 de bônus.',
          'Faltaram R$ 13,70 para cobrir os débitos (saldo devedor).'
        ],
        correta: 3,
        res: 'Saldo negativo indica que as saídas superaram o saldo inicial mais os depósitos em R$ 13,70.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 60,
        q: 'Observe o extrato bancário. Qual é o <strong>novo saldo</strong> da conta?',
        svg: svgExtrato('Extrato bancário: saldo inicial 120,50, depósito +45,80 e débito -180,00', 'EXTRATO DA CONTA', [
          { k: 'Saldo inicial', v: 'R$ 120,50', c: '#0f172a' },
          { k: 'Depósito (crédito)', v: '+R$ 45,80', c: '#059669' },
          { k: 'Débito (saída)', v: '−R$ 180,00', c: '#dc2626' }
        ]),
        alts: ['−R$ 13,70', '+R$ 13,70', '−R$ 14,70', '−R$ 12,70'],
        correta: 0,
        res: '120,50 + 45,80 = 166,30; 166,30 − 180,00 = −(180,00 − 166,30) = −R$ 13,70.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 60,
        q: 'Uma tábua de <strong>2,5 m</strong> teve dois pedaços serrados: <strong>0,85 m</strong> e <strong>0,675 m</strong>. Quanto sobrou?',
        alts: ['1,075 m', '0,985 m', '0,975 m', '1,525 m'],
        correta: 2,
        res: 'Pedaços serrados: 0,850 + 0,675 = 1,525 m. Sobra: 2,500 − 1,525 = 0,975 m.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 60,
        q: 'Em uma prova de natação, o recorde é <strong>54,20 s</strong>. Um atleta nadou em <strong>54,85 s</strong>. Ele bateu o recorde?',
        alts: [
          'Sim, por 0,65 s.',
          'Não, ficou 0,65 s acima do recorde.',
          'Não, ficou 1,05 s acima do recorde.',
          'Sim, porque 54,85 > 54,20.'
        ],
        correta: 1,
        res: 'Para bater um recorde de tempo é preciso fazer menos segundos; 54,85 − 54,20 = 0,65 s acima.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 60,
        q: 'Qual estratégia evita erro de sinal quando há <strong>3 créditos</strong> e <strong>4 débitos</strong> no mesmo dia?',
        alts: [
          'Ignorar os valores menores que R$ 1,00.',
          'Subtraí-los na ordem em que o primeiro aparecer, trocando sinais.',
          'Somar primeiro os créditos, depois os débitos e só então fazer a diferença.',
          'Multiplicar os créditos pelos débitos.'
        ],
        correta: 2,
        res: 'Agrupar todas as entradas e todas as saídas reduz drasticamente a chance de errar o sinal.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 90,
        q: 'Um elevador de carga suporta <strong>250 kg</strong>. Já estão nele caixas de <strong>82,4 kg</strong>, <strong>64,75 kg</strong> e <strong>58,9 kg</strong>. Qual é a massa máxima de uma 4ª caixa?',
        alts: ['43,85 kg', '44,05 kg', '44,95 kg', '43,95 kg'],
        correta: 3,
        res: 'Soma: 82,40 + 64,75 + 58,90 = 206,05 kg. Sobra: 250,00 − 206,05 = 43,95 kg.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 50',
        tempo: 90,
        q: 'Uma carteira tinha <strong>R$ 85,00</strong>. Após comprar livros por <strong>R$ 49,90</strong>, receber <strong>R$ 22,50</strong> e pagar um lanche de <strong>R$ 18,75</strong>, quanto restou?',
        alts: ['R$ 38,85', 'R$ 39,85', 'R$ 37,85', 'R$ 38,75'],
        correta: 0,
        res: 'Entradas: 85,00 + 22,50 = 107,50. Saídas: 49,90 + 18,75 = 68,65. Saldo: 107,50 − 68,65 = R$ 38,85.'
      }
    ]
  };

  // =========================================================================
  // 4) MÓDULOS 51 E 52 — CAP 10 — Multiplicação com números decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-51-52'] = {
    titulo: 'Multiplicação com números decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 51 e 52',
    moduloAnterior: 'Módulo 50',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 50',
      titulo: 'O Essencial: Problemas de Adição e Subtração Decimal',
      mapaSvg: svgMapa(
        'Mapa mental do Módulo 50: Problemas de adição e subtração decimal',
        'Problemas', 'Decimais (+ / −)',
        'Crédito vs. Débito', 'Entradas (+) e saídas (−)',
        'Agrupe Sinais', 'Total + menos Total −',
        'Cronômetros', 'Menor tempo é mais rápido',
        'Operação Inversa', 'Confira somando de volta'
      ),
      pontos: [
        '<strong>Saldo final</strong> = Saldo inicial + Entradas − Saídas (organize créditos e débitos separadamente).',
        '<strong>Em provas de tempo</strong>, vence quem registra o menor número decimal (ex.: 12,15 s vence 12,48 s).',
        '<strong>Confira sempre</strong> a subtração usando a operação inversa antes de finalizar.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 30,
        q: 'Em um extrato financeiro, um valor de <strong>−R$ 24,50</strong> indica:',
        alts: ['Um débito (saída) de R$ 24,50.', 'Um depósito de R$ 24,50.', 'Um desconto aplicado no salário.', 'Apenas um erro de impressão.'],
        correta: 0,
        res: 'No extrato, o sinal negativo representa retirada ou saldo devedor.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 30,
        q: 'Em uma corrida de 100 metros, qual tempo representa o <strong>atleta mais rápido</strong>?',
        alts: ['10,85 s', '10,58 s', '11,02 s', '10,90 s'],
        correta: 1,
        res: 'Quem gasta menos tempo é mais rápido: 10,58 s é o menor valor.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 30,
        q: 'A soma de <strong>0,75 + 0,75 + 0,75</strong> é igual a:',
        alts: ['1,50', '2,50', '2,25', '2,15'],
        correta: 2,
        res: '0,75 + 0,75 = 1,50; somando 0,75 obtemos 2,25 (que já prepara 3 × 0,75!).'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 30,
        q: 'Se uma conta tinha R$ 30,00 e recebeu um débito de R$ 40,00, o novo saldo é:',
        alts: ['+R$ 10,00', 'R$ 70,00', 'R$ 0,00', '−R$ 10,00'],
        correta: 3,
        res: '30,00 − 40,00 = −R$ 10,00.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 30,
        q: 'Você compra dois cadernos de <strong>R$ 14,50</strong> e paga com <strong>R$ 50,00</strong>. Qual é o troco?',
        alts: ['R$ 21,00', 'R$ 22,00', 'R$ 35,50', 'R$ 20,00'],
        correta: 0,
        res: '14,50 + 14,50 = 29,00; troco = 50,00 − 29,00 = R$ 21,00.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 60,
        q: 'Somar o mesmo número decimal <strong>0,4</strong> exatamente <strong>5 vezes</strong> equivale a qual operação?',
        alts: ['0,4 + 5', '0,4 ÷ 5', '5 × 0,4', '5 − 0,4'],
        correta: 2,
        res: 'A multiplicação resume a adição de parcelas iguais: 0,4 + 0,4 + 0,4 + 0,4 + 0,4 = 5 × 0,4 = 2,0.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 60,
        q: 'Em um problema, o saldo inicial era <strong>R$ 120,00</strong>, entrou <strong>R$ 35,50</strong> e saiu <strong>R$ 80,25</strong>. Qual expressão resolve corretamente?',
        alts: ['120,00 − 35,50 + 80,25', '120,00 + 35,50 − 80,25', '35,50 + 80,25 − 120,00', '120,00 − (35,50 + 80,25)'],
        correta: 1,
        res: 'Saldo final = inicial + entradas − saídas = 120,00 + 35,50 − 80,25 = R$ 75,25.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 50',
        tempo: 60,
        q: 'Qual é o valor de <strong>10,00 − (3,40 + 4,85)</strong>?',
        alts: ['2,25', '1,85', '8,25', '1,75'],
        correta: 3,
        res: '3,40 + 4,85 = 8,25; 10,00 − 8,25 = 1,75.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 30,
        q: 'Na <strong>multiplicação de números decimais</strong>, como posicionamos a vírgula no produto final?',
        alts: [
          'Alinhando vírgula embaixo de vírgula, como na adição.',
          'Somando as quantidades de casas decimais dos dois fatores.',
          'Mantendo sempre apenas uma casa decimal.',
          'Colocando a vírgula sempre antes do primeiro algarismo.'
        ],
        correta: 1,
        res: 'Na multiplicação não alinhamos vírgulas: multiplicamos como inteiros e somamos o total de casas decimais dos fatores.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 30,
        q: 'Quantas casas decimais terá o produto <strong>1,25 × 0,4</strong> antes de simplificar zeros à direita?',
        alts: ['1 casa', '2 casas', '3 casas', '4 casas'],
        correta: 2,
        res: '1,25 tem 2 casas e 0,4 tem 1 casa: 2 + 1 = 3 casas decimais (0,500 = 0,5).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 30,
        q: 'Observe o deslocamento da vírgula. Quanto vale <strong>3,47 × 100</strong>?',
        svg: svgDesloca('Multiplicação 3,47 × 100 deslocando a vírgula 2 casas para a direita', '3,47', '× 100 →', '?', '#2563eb'),
        alts: ['347', '34,7', '0,0347', '3 470'],
        correta: 0,
        res: 'Multiplicar por 100 desloca a vírgula 2 casas para a direita: 3,47 → 347.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 30,
        q: 'Multiplicar um número positivo por <strong>0,5</strong> equivale a:',
        alts: ['Dobrar o número (× 2).', 'Somar 0,5 ao número.', 'Dividir o número por 10.', 'Dividir o número por 2 (calcular a metade).'],
        correta: 3,
        res: 'Como 0,5 = 1/2, multiplicar por 0,5 é o mesmo que dividir por 2.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 30,
        q: 'Qual é o resultado de <strong>0,3 × 0,4</strong>?',
        alts: ['1,2', '0,12', '0,012', '0,7'],
        correta: 1,
        res: '3 × 4 = 12. Como cada fator tem 1 casa decimal (total 2 casas), obtemos 0,12.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 30,
        q: 'Ao multiplicar um número positivo por <strong>10, 100 ou 1 000</strong>, para que lado a vírgula se desloca?',
        alts: ['Para a esquerda.', 'Alterna conforme o número for par ou ímpar.', 'Não se desloca.', 'Para a direita.'],
        correta: 3,
        res: 'Multiplicar por potências de 10 aumenta o número, deslocando a vírgula para a direita (1, 2 ou 3 casas).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 60,
        q: 'Um queijo custa <strong>R$ 42,80 por kg</strong>. Quanto custará uma peça de <strong>0,35 kg</strong>?',
        svg: svgCards('Queijo a R$ 42,80/kg, peça de 0,35 kg', 'CUSTO POR QUILOGRAMA', [
          { t: 'PREÇO / KG', v: 'R$ 42,80', bg: '#fffbeb', bd: '#fcd34d', fg: '#92400e' },
          { t: 'MASSA', v: '0,35 kg', bg: '#eff6ff', bd: '#93c5fd', fg: '#1e3a8a' },
          { t: 'TOTAL', v: '?', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46' }
        ]),
        alts: ['R$ 14,98', 'R$ 149,80', 'R$ 15,98', 'R$ 1,49'],
        correta: 0,
        res: '428 × 35 = 14 980; com 1 + 2 = 3 casas decimais: 14,980 = R$ 14,98.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 60,
        q: 'Quando multiplicamos <strong>18</strong> por um número decimal entre <strong>0 e 1</strong> (por exemplo, 0,7), o resultado será:',
        alts: ['Maior que 18.', 'Igual a 18.', 'Menor que 18 (e positivo).', 'Negativo.'],
        correta: 2,
        res: 'Multiplicar por um fator menor que 1 (e positivo) reduz o valor inicial: 18 × 0,7 = 12,6.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 60,
        q: 'Quanto vale <strong>3,47 × 1 000</strong>?',
        alts: ['34,7', '347', '34 700', '3 470'],
        correta: 3,
        res: 'A vírgula anda 3 casas para a direita; completa-se com um zero: 3 470.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 60,
        q: 'Multiplicar um número por <strong>0,25</strong> é um atalho equivalente a:',
        alts: ['Multiplicar por 4.', 'Dividir por 4.', 'Dividir por 25.', 'Somar 0,25.'],
        correta: 1,
        res: 'Como 0,25 = 1/4, multiplicar por 0,25 equivale a dividir o número por 4.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 90,
        q: 'Qual é o valor de <strong>(−1,5) × 0,04 × (−10)</strong>?',
        svg: svgExpr('Produto (−1,5) × 0,04 × (−10)', '(−1,5) · 0,04 · (−10) = ?', 'Conte os sinais negativos e as casas decimais'),
        alts: ['−0,6', '+0,06', '+0,6', '+6,0'],
        correta: 2,
        res: 'Dois fatores negativos → resultado positivo. 1,5 × 0,04 = 0,06; 0,06 × 10 = +0,6.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 51–52',
        tempo: 90,
        q: 'Um terreno retangular mede <strong>12,5 m</strong> por <strong>8,4 m</strong>. Qual é a sua área em metros quadrados?',
        alts: ['105 m²', '104,5 m²', '10,5 m²', '115 m²'],
        correta: 0,
        res: '125 × 84 = 10 500; com 1 + 1 = 2 casas decimais: 105,00 = 105 m².'
      }
    ]
  };

  // =========================================================================
  // 5) MÓDULOS 53 E 54 — CAP 10 — Divisão com números decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-53-54'] = {
    titulo: 'Divisão com números decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 53 e 54',
    moduloAnterior: 'Módulos 51 e 52',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 51 e 52',
      titulo: 'O Essencial: Multiplicação com Números Decimais',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 51 e 52: Multiplicação com números decimais',
        'Multiplicação', 'Decimal',
        'Multiplique Inteiros', 'Ignore a vírgula no início',
        'Some as Casas', 'Total de casas dos fatores',
        '× 10, 100, 1 000', 'Vírgula para a direita',
        'Atalhos Úteis', '× 0,5 = ÷ 2 • × 0,25 = ÷ 4'
      ),
      pontos: [
        '<strong>Não alinhe vírgulas</strong>: multiplique como inteiros e some as casas decimais dos dois fatores.',
        '<strong>Por 10, 100 ou 1 000</strong>: desloque a vírgula 1, 2 ou 3 casas para a direita.',
        '<strong>Atalhos</strong>: × 0,5 equivale a metade (÷ 2) e × 0,25 equivale à quarta parte (÷ 4).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 30,
        q: 'No produto <strong>2,4 × 0,15</strong>, quantas casas decimais somam os dois fatores?',
        alts: ['2 casas', '3 casas', '4 casas', '1 casa'],
        correta: 1,
        res: '2,4 (1 casa) + 0,15 (2 casas) = 3 casas decimais.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 30,
        q: 'Ao multiplicar <strong>6,85</strong> por <strong>10</strong>, a vírgula se desloca:',
        alts: ['1 casa para a esquerda.', '2 casas para a direita.', '1 casa para a direita.', '2 casas para a esquerda.'],
        correta: 2,
        res: '6,85 × 10 = 68,5 (1 casa para a direita).'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 30,
        q: 'Calcule mentalmente: <strong>18 × 0,5</strong>.',
        alts: ['9', '36', '1,8', '4,5'],
        correta: 0,
        res: 'Multiplicar por 0,5 é dividir por 2: 18 ÷ 2 = 9.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 30,
        q: 'Por qual potência de 10 devemos multiplicar <strong>0,25</strong> para transformá-lo no inteiro <strong>25</strong>?',
        alts: ['10', '1 000', '10 000', '100'],
        correta: 3,
        res: '0,25 tem 2 casas decimais, logo 0,25 × 100 = 25.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 30,
        q: 'Quanto vale <strong>2,5 × 4</strong>?',
        alts: ['1,0', '10', '100', '8,5'],
        correta: 1,
        res: '25 × 4 = 100; com 1 casa decimal: 10,0 = 10.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 60,
        q: 'Se multiplicarmos <strong>4,8</strong> e <strong>0,12</strong> ambos por <strong>100</strong>, o que acontece com o quociente <strong>4,8 ÷ 0,12</strong>?',
        alts: [
          'O quociente não muda (480 ÷ 12 dá o mesmo resultado).',
          'O quociente fica 100 vezes maior.',
          'O quociente fica 100 vezes menor.',
          'O quociente vira negativo.'
        ],
        correta: 0,
        res: 'Multiplicar dividendo e divisor pela mesma potência de 10 mantém o quociente inalterado — é a base da igualação de casas!'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 60,
        q: 'Qual alternativa apresenta a conversão correta?',
        alts: ['0,04 × 10 = 4', '2,3 × 100 = 23', '40 × 0,25 = 10', '0,5 × 0,5 = 2,5'],
        correta: 2,
        res: '40 × 0,25 = 40 ÷ 4 = 10.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 51–52',
        tempo: 60,
        q: 'Calcule <strong>0,6 × 0,15</strong>.',
        alts: ['0,9', '0,009', '0,90', '0,09'],
        correta: 3,
        res: '6 × 15 = 90; com 1 + 2 = 3 casas decimais: 0,090 = 0,09.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 30,
        q: 'No <strong>método da igualação de casas</strong> para dividir decimais, o que fazemos antes de efetuar a divisão?',
        alts: [
          'Igualamos as casas decimais com zeros e cortamos as vírgulas.',
          'Somamos as casas decimais dos dois números.',
          'Arredondamos o divisor para 1.',
          'Alinhamos os números apenas pelo lado esquerdo.'
        ],
        correta: 0,
        res: 'Igualar casas equivale a multiplicar dividendo e divisor pela mesma potência de 10, virando divisão de inteiros.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 30,
        q: 'Transformando <strong>4,8 ÷ 0,12</strong> em divisão de inteiros, obtemos:',
        svg: svgDesloca('Igualação de casas: 4,80 ÷ 0,12 vira 480 ÷ 12', '4,8 ÷ 0,12', '× 100 →', '480 ÷ 12', '#7c3aed'),
        alts: ['48 ÷ 12 = 4', '480 ÷ 12 = 40', '48 ÷ 120 = 0,4', '4 800 ÷ 12 = 400'],
        correta: 1,
        res: '4,80 ÷ 0,12 = 480 ÷ 12 = 40.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 30,
        q: 'Ao dividir um número por <strong>10, 100 ou 1 000</strong>, a vírgula se desloca para qual lado?',
        alts: ['Para a direita.', 'Não muda de lugar.', 'Para a esquerda.', 'Depende se o divisor é par.'],
        correta: 2,
        res: 'Dividir por 10, 100 ou 1 000 diminui o número, deslocando a vírgula 1, 2 ou 3 casas para a esquerda.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 30,
        q: 'Quanto vale <strong>45,2 ÷ 100</strong>?',
        alts: ['4,52', '4 520', '0,0452', '0,452'],
        correta: 3,
        res: 'Deslocando a vírgula 2 casas para a esquerda: 45,2 → 0,452.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 30,
        q: 'Dividir um número positivo por <strong>0,5</strong> equivale a:',
        alts: ['Dobrar o número (× 2).', 'Dividir o número por 2.', 'Quadruplicar o número (× 4).', 'Dividir o número por 5.'],
        correta: 0,
        res: 'Cabem dois 0,5 em cada inteiro! Logo, a ÷ 0,5 = a × 2.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 30,
        q: 'Por que dividir por um número decimal entre <strong>0 e 1</strong> produz um quociente <strong>maior</strong> que o dividendo positivo?',
        alts: [
          'Porque a vírgula sempre vai para a esquerda.',
          'Porque cabem mais partes menores que 1 dentro do inteiro.',
          'Porque a divisão decimal é sempre aproximada.',
          'Porque o sinal muda para positivo.'
        ],
        correta: 1,
        res: 'Ex.: quantas moedas de R$ 0,50 formam R$ 6,00? São 12 moedas — mais que 6!'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 60,
        q: 'Calcule o quociente exato de <strong>7,5 ÷ 0,25</strong>.',
        svg: svgExpr('Divisão 7,5 ÷ 0,25', '7,5 ÷ 0,25 = ?', 'Iguale a 2 casas: 7,50 ÷ 0,25'),
        alts: ['3', '300', '30', '0,3'],
        correta: 2,
        res: '7,50 ÷ 0,25 = 750 ÷ 25 = 30. (Atalho: dividir por 0,25 é multiplicar por 4: 7,5 × 4 = 30!)'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 60,
        q: 'Qual divisão inteira tem exatamente o <strong>mesmo quociente</strong> que <strong>3,6 ÷ 0,04</strong>?',
        alts: ['36 ÷ 4', '3,6 ÷ 4', '360 ÷ 40', '360 ÷ 4'],
        correta: 3,
        res: 'Igualando a 2 casas: 3,60 ÷ 0,04 = 360 ÷ 4 = 90.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 60,
        q: 'Quanto é <strong>9 ÷ 0,5</strong>?',
        alts: ['18', '4,5', '90', '1,8'],
        correta: 0,
        res: '9,0 ÷ 0,5 = 90 ÷ 5 = 18 (ou 9 × 2 = 18).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 60,
        q: 'Dividir um número por <strong>0,25</strong> é um atalho equivalente a:',
        alts: ['Dividir por 4.', 'Multiplicar por 4.', 'Multiplicar por 2.', 'Dividir por 25.'],
        correta: 1,
        res: 'Cabem quatro 0,25 em cada inteiro; portanto a ÷ 0,25 = a × 4.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 90,
        q: 'Calcule o quociente exato: <strong>1,44 ÷ 0,012</strong>.',
        alts: ['12', '1,2', '120', '1 200'],
        correta: 2,
        res: 'Igualando a 3 casas: 1,440 ÷ 0,012 = 1 440 ÷ 12 = 120.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 53–54',
        tempo: 90,
        q: 'Uma fita de <strong>6,3 m</strong> foi cortada em pedaços iguais de <strong>0,45 m</strong>. Quantos pedaços inteiros foram obtidos?',
        alts: ['12 pedaços', '13 pedaços', '15 pedaços', '14 pedaços'],
        correta: 3,
        res: '6,30 ÷ 0,45 = 630 ÷ 45 = 14 pedaços exatos.'
      }
    ]
  };

  // =========================================================================
  // 6) MÓDULO 55 — CAP 10 — Problemas de multiplicação e divisão decimal
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-55'] = {
    titulo: 'Problemas de multiplicação e divisão decimal',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulo 55',
    moduloAnterior: 'Módulos 53 e 54',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 53 e 54',
      titulo: 'O Essencial: Divisão com Números Decimais',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 53 e 54: Divisão com números decimais',
        'Divisão', 'Decimal',
        'Igualar Casas', 'Zeros para mesma precisão',
        'Cortar Vírgulas', 'Vira divisão de inteiros',
        '÷ 10, 100, 1 000', 'Vírgula para a esquerda',
        'Atalhos Úteis', '÷ 0,5 = × 2 • ÷ 0,25 = × 4'
      ),
      pontos: [
        '<strong>Iguale as casas decimais</strong> de dividendo e divisor, corte as vírgulas e divida como inteiros.',
        '<strong>Por 10, 100 ou 1 000</strong>: desloque a vírgula 1, 2 ou 3 casas para a esquerda.',
        '<strong>Atalhos</strong>: ÷ 0,5 dobra o número (× 2) e ÷ 0,25 quadruplica o número (× 4).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 30,
        q: 'Qual é o primeiro passo para resolver <strong>8,4 ÷ 0,2</strong> usando números inteiros?',
        alts: ['Multiplicar ambos por 10 (84 ÷ 2).', 'Multiplicar só 0,2 por 10.', 'Somar 8,4 + 0,2.', 'Dividir 84 ÷ 200.'],
        correta: 0,
        res: 'Ambos têm 1 casa decimal; multiplicando por 10 viram 84 ÷ 2 = 42.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 30,
        q: 'Ao dividir <strong>125</strong> por <strong>100</strong>, o resultado é:',
        alts: ['12,5', '1,25', '0,125', '12 500'],
        correta: 1,
        res: 'A vírgula anda 2 casas para a esquerda: 125 → 1,25.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 30,
        q: 'Calcule mentalmente: <strong>6 ÷ 0,5</strong>.',
        alts: ['3', '0,3', '12', '30'],
        correta: 2,
        res: 'Dividir por 0,5 equivale a dobrar: 6 × 2 = 12.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 30,
        q: 'Qual operação dá o mesmo resultado que <strong>3,5 ÷ 0,25</strong>?',
        alts: ['3,5 ÷ 4', '3,5 × 0,25', '3,5 × 25', '3,5 × 4'],
        correta: 3,
        res: 'Dividir por 0,25 equivale a multiplicar por 4: 3,5 × 4 = 14.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 30,
        q: 'Quanto vale <strong>2,4 ÷ 0,8</strong>?',
        alts: ['3', '0,3', '30', '1,6'],
        correta: 0,
        res: '2,4 ÷ 0,8 = 24 ÷ 8 = 3.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 60,
        q: 'Qual divisão inteira equivale a <strong>5,6 ÷ 0,07</strong>?',
        alts: ['56 ÷ 7', '560 ÷ 7', '56 ÷ 70', '5 600 ÷ 7'],
        correta: 1,
        res: 'Igualando a 2 casas decimais: 5,60 ÷ 0,07 = 560 ÷ 7 = 80.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 60,
        q: 'Em uma divisão decimal, multiplicar o dividendo por 10 e o divisor por 100:',
        alts: [
          'Mantém o mesmo quociente.',
          'Dobra o quociente.',
          'Altera o quociente — é obrigatório usar a mesma potência de 10.',
          'Transforma a divisão em multiplicação.'
        ],
        correta: 2,
        res: 'Para preservar o quociente, dividendo e divisor devem ser multiplicados pela mesma potência de 10.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 53–54',
        tempo: 60,
        q: 'Quanto vale <strong>0,72 ÷ 0,9</strong>?',
        alts: ['8', '0,08', '7,2', '0,8'],
        correta: 3,
        res: '0,72 ÷ 0,90 = 72 ÷ 90 = 8 ÷ 10 = 0,8.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 30,
        q: 'Para comparar qual embalagem oferece o <strong>melhor custo-benefício</strong>, qual grandeza devemos calcular?',
        alts: [
          'O preço unitário (preço total ÷ massa ou volume).',
          'Apenas o menor preço na etiqueta.',
          'Apenas a embalagem mais pesada.',
          'O produto do preço pela massa.'
        ],
        correta: 0,
        res: 'Preço unitário coloca embalagens de tamanhos diferentes na mesma base (ex.: R$/kg ou R$/L).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 30,
        q: 'Qual fórmula calcula a <strong>autonomia (distância)</strong> de um carro com determinado combustível?',
        alts: [
          'Rendimento ÷ Litros',
          'Rendimento (km/L) × Litros',
          'Litros ÷ Rendimento',
          'Rendimento + Litros'
        ],
        correta: 1,
        res: 'Multiplicando quantos km o carro faz por litro (km/L) pelos litros no tanque (L), obtemos a distância em km.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 30,
        q: 'Um pacote de <strong>0,8 kg</strong> custa <strong>R$ 9,60</strong>. Qual é o preço por quilograma?',
        alts: ['R$ 7,68/kg', 'R$ 10,40/kg', 'R$ 12,00/kg', 'R$ 14,00/kg'],
        correta: 2,
        res: '9,60 ÷ 0,80 = 960 ÷ 80 = 96 ÷ 8 = R$ 12,00/kg.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 30,
        q: 'Um carro faz <strong>13,5 km/L</strong> e tem <strong>24 L</strong> no tanque. Quantos quilômetros ele consegue percorrer?',
        svg: svgCards('Autonomia: 13,5 km/L × 24 L', 'AUTONOMIA DE VIAGEM', [
          { t: 'RENDIMENTO', v: '13,5 km/L', bg: '#eff6ff', bd: '#93c5fd', fg: '#1e3a8a' },
          { t: 'COMBUSTÍVEL', v: '24 L', bg: '#fffbeb', bd: '#fcd34d', fg: '#92400e' },
          { t: 'DISTÂNCIA', v: '?', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46' }
        ]),
        alts: ['240 km', '312 km', '336 km', '324 km'],
        correta: 3,
        res: '13,5 × 24 = 13,5 × 20 + 13,5 × 4 = 270 + 54 = 324 km.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 30,
        q: 'Para descobrir <strong>quantos litros</strong> são necessários para viajar 300 km conhecendo o rendimento em km/L, fazemos:',
        alts: ['Distância ÷ Rendimento', 'Distância × Rendimento', 'Rendimento ÷ Distância', 'Distância − Rendimento'],
        correta: 0,
        res: 'Litros necessários = Distância (km) ÷ Rendimento (km/L).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 30,
        q: 'Um produto de <strong>R$ 150,00</strong> dividido em <strong>4 parcelas iguais sem juros</strong> terá cada parcela:',
        alts: ['Maior que R$ 40,00.', 'Entre R$ 35,00 e R$ 40,00.', 'Igual a R$ 30,00.', 'Menor que R$ 25,00.'],
        correta: 1,
        res: '4 × 35 = 140 e 4 × 40 = 160; exatamente: 150 ÷ 4 = R$ 37,50.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 60,
        q: 'Um pacote de <strong>0,4 kg</strong> de café custa <strong>R$ 14,40</strong>. Qual é o preço de <strong>1 kg</strong> desse café?',
        alts: ['R$ 32,00', 'R$ 34,00', 'R$ 36,00', 'R$ 28,80'],
        correta: 2,
        res: '14,40 ÷ 0,40 = 1 440 ÷ 40 = 144 ÷ 4 = R$ 36,00/kg.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 60,
        q: 'Duas marcas vendem sabão: Marca A (<strong>0,5 kg por R$ 8,00</strong>) e Marca B (<strong>1,2 kg por R$ 18,00</strong>). Qual compensa mais?',
        svg: svgCards('Marca A: 0,5 kg por R$ 8,00 vs Marca B: 1,2 kg por R$ 18,00', 'CUSTO-BENEFÍCIO', [
          { t: 'MARCA A', v: 'R$ 8,00', s: '0,5 kg', bg: '#fef2f2', bd: '#fca5a5', fg: '#991b1b' },
          { t: 'MARCA B', v: 'R$ 18,00', s: '1,2 kg', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46' }
        ]),
        alts: [
          'Marca A, pois paga-se menos na hora.',
          'Ambas têm exatamente o mesmo preço por kg.',
          'Não é possível comparar sem medir em gramas.',
          'Marca B, pois sai a R$ 15,00/kg contra R$ 16,00/kg da A.'
        ],
        correta: 3,
        res: 'A: 8,00 ÷ 0,5 = R$ 16,00/kg. B: 18,00 ÷ 1,2 = 180 ÷ 12 = R$ 15,00/kg. B é mais vantajosa.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 60,
        q: 'Uma mochila custa <strong>R$ 189,60</strong> e será paga em <strong>6 parcelas iguais</strong>. Qual o valor de cada parcela?',
        alts: ['R$ 31,60', 'R$ 31,40', 'R$ 32,60', 'R$ 30,60'],
        correta: 0,
        res: '189,60 ÷ 6 = 31,60 (180 ÷ 6 = 30 e 9,60 ÷ 6 = 1,60).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 60,
        q: 'Por que conferir as <strong>unidades de medida</strong> (km, L, kg, R$) antes de multiplicar ou dividir ajuda a não errar o problema?',
        alts: [
          'Porque as unidades eliminam a necessidade de vírgula.',
          'Porque mostram se a conta correta é multiplicação ou divisão (ex.: km/L × L = km).',
          'Porque transformam qualquer problema em soma.',
          'Porque permitem arredondar tudo para inteiros.'
        ],
        correta: 1,
        res: 'Acompanhar as unidades garante consistência física e evita inverter multiplicação com divisão.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 90,
        q: 'Em uma viagem de <strong>405 km</strong>, um carro faz <strong>13,5 km/L</strong>. Se o litro custa <strong>R$ 6,00</strong>, qual será o gasto total com combustível?',
        alts: ['R$ 160,00', 'R$ 175,00', 'R$ 180,00', 'R$ 192,00'],
        correta: 2,
        res: 'Litros: 405 ÷ 13,5 = 4 050 ÷ 135 = 30 L. Gasto: 30 × 6,00 = R$ 180,00.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 55',
        tempo: 90,
        q: 'Uma jarra tem <strong>2,25 L</strong> de suco. Quantos copos cheios de <strong>0,18 L</strong> podem ser servidos e quanto sobra?',
        alts: ['11 copos, sobra 0,27 L.', '13 copos, sem sobra.', '12 copos, sem sobra.', '12 copos, sobra 0,09 L.'],
        correta: 3,
        res: '225 ÷ 18 = 12 com resto 9 centésimos: 12 copos e sobra 0,09 L.'
      }
    ]
  };

  // =========================================================================
  // 7) MÓDULOS 56 E 57 — CAP 11 (OPENER) — Situações-problema com decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-56-57'] = {
    titulo: 'Situações-problema com decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 56 e 57',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 30,
        q: 'Em um problema com <strong>múltiplas etapas</strong> e operações decimais, qual deve ser o primeiro passo antes de calcular?',
        alts: [
          'Arredondar todos os valores para números inteiros.',
          'Listar e planejar cada etapa na ordem lógica do enunciado.',
          'Multiplicar todos os números que aparecem no texto.',
          'Dividir imediatamente pelo maior número.'
        ],
        correta: 1,
        res: 'Planejar cada etapa antes da conta evita pular descontos, quantidades ou trocos.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 30,
        q: 'Quando precisamos arredondar valores em um problema com várias contas (ex.: dinheiro em 2 casas decimais), qual é o momento certo?',
        alts: [
          'Apenas no resultado final, evitando acumular erros intermediários.',
          'No início, descartando todos os centavos.',
          'A cada etapa, sempre para cima.',
          'Somente quando o resultado for menor que 1.'
        ],
        correta: 0,
        res: 'Guardar a precisão exata durante o cálculo e arredondar só no final evita distorções acumuladas.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 30,
        q: 'Ao terminar os cálculos de uma compra com pagamento em dinheiro, qual fórmula fornece o <strong>troco</strong>?',
        alts: [
          'Total gasto − Valor pago',
          'Valor pago + Total gasto',
          'Valor pago − Total gasto',
          'Total gasto ÷ Valor pago'
        ],
        correta: 2,
        res: 'Sempre releia a pergunta final para garantir que respondeu o troco (pago − gasto), e não o total gasto.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 30,
        q: 'Na expressão de orçamento <strong>Total = (3 × 42,50) + (2 × 11,25)</strong>, quanto custam apenas os <strong>2 sucos</strong>?',
        alts: ['R$ 22,25', 'R$ 21,50', 'R$ 23,00', 'R$ 22,50'],
        correta: 3,
        res: '2 × 11,25 = R$ 22,50.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 30,
        q: 'Três amigos compraram um lanche de <strong>R$ 75,60</strong> e dividiram igualmente. Quanto cada um pagou?',
        alts: ['R$ 25,20', 'R$ 24,20', 'R$ 25,60', 'R$ 26,20'],
        correta: 0,
        res: '75 ÷ 3 = 25 e 0,60 ÷ 3 = 0,20 ⇒ R$ 25,20 cada.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 30,
        q: 'Qual checagem rápida ajuda a saber se a sua resposta final em um problema <strong>faz sentido</strong>?',
        alts: [
          'Escolher a alternativa com mais algarismos.',
          'Estimar a ordem de grandeza e reler exatamente o que a pergunta pediu.',
          'Descartar a vírgula da resposta.',
          'Verificar se o resultado é sempre um número inteiro.'
        ],
        correta: 1,
        res: 'Checar a ordem de grandeza e a pergunta final elimina respostas absurdas e trocas entre gasto e troco.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 60,
        q: 'Quatro amigos compraram <strong>3 pizzas de R$ 42,50</strong> e <strong>2 sucos de R$ 11,25</strong>, dividindo a conta igualmente. Quanto cada um pagou?',
        svg: svgExtrato('Conta de lanche: 3 pizzas de 42,50 e 2 sucos de 11,25 para 4 amigos', 'ORÇAMENTO DO LANCHE', [
          { k: '3 pizzas (R$ 42,50 cada)', v: 'R$ 127,50', c: '#0f172a' },
          { k: '2 sucos (R$ 11,25 cada)', v: 'R$ 22,50', c: '#0f172a' },
          { k: 'Dividir igualmente por', v: '4 amigos', c: '#1d4ed8' }
        ]),
        alts: ['R$ 35,50', 'R$ 38,50', 'R$ 37,50', 'R$ 40,00'],
        correta: 2,
        res: '127,50 + 22,50 = R$ 150,00; dividido por 4 amigos: 150,00 ÷ 4 = R$ 37,50 cada.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 60,
        q: 'Uma pessoa comprou 2 camisetas de R$ 39,90, ganhou um desconto de R$ 10,00 e pagou com R$ 100,00. Qual expressão dá o <strong>troco</strong>?',
        alts: [
          '100 − 2 × 39,90 − 10',
          '2 × 39,90 − 10',
          '100 − (39,90 + 10)',
          '100 − (2 × 39,90 − 10)'
        ],
        correta: 3,
        res: 'Primeiro calcula-se o total com desconto (2 × 39,90 − 10 = 69,80); depois subtrai-se de 100.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 60,
        q: 'Um aluno comprou <strong>4 canetas de R$ 3,25</strong> e <strong>1 caderno de R$ 18,50</strong>. Pagou com <strong>R$ 50,00</strong>. Qual foi o troco?',
        alts: ['R$ 18,50', 'R$ 19,50', 'R$ 31,50', 'R$ 17,50'],
        correta: 0,
        res: '4 × 3,25 = 13,00; total = 13,00 + 18,50 = 31,50; troco = 50,00 − 31,50 = R$ 18,50.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 60,
        q: 'Um texto diz: "Um rolo tinha 15 m. Foram cortados 4 pedaços de 2,3 m." Antes de responder quanto sobrou, a estimativa correta é:',
        alts: [
          'Sobrou mais de 12 m.',
          'Sobrou perto de 6 m (15 − 9,2 ≈ 5,8 m).',
          'Faltou fio no rolo.',
          'Sobrou cerca de 2 m.'
        ],
        correta: 1,
        res: '4 × 2,3 = 9,2 m; 15 − 9,2 = 5,8 m, muito próximo de 6 m.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 90,
        q: 'Uma família abasteceu <strong>32,5 L</strong> de gasolina a <strong>R$ 5,80/L</strong> e gastou <strong>R$ 26,50</strong> na loja. Qual foi o gasto total?',
        alts: ['R$ 205,00', 'R$ 214,00', 'R$ 215,00', 'R$ 225,00'],
        correta: 2,
        res: 'Combustível: 32,5 × 5,80 = 188,50. Total: 188,50 + 26,50 = R$ 215,00.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 56–57',
        tempo: 90,
        q: 'Em uma rifa solidária, foram vendidos <strong>45 bilhetes</strong> a <strong>R$ 4,50</strong>. Descontados os <strong>R$ 32,50</strong> do prêmio, o restante foi dividido igualmente entre <strong>2 turmas</strong>. Quanto recebeu cada turma?',
        alts: ['R$ 84,50', 'R$ 86,00', 'R$ 95,00', 'R$ 85,00'],
        correta: 3,
        res: 'Arrecadado: 45 × 4,50 = 202,50. Líquido: 202,50 − 32,50 = 170,00. Por turma: 170,00 ÷ 2 = R$ 85,00.'
      }
    ]
  };

  // =========================================================================
  // 8) MÓDULOS 58 E 59 — CAP 11 — Expressões com números decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-58-59'] = {
    titulo: 'Expressões com números decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 58 e 59',
    moduloAnterior: 'Módulos 56 e 57',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 56 e 57',
      titulo: 'O Essencial: Situações-Problema com Decimais',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 56 e 57: Situações-problema com decimais',
        'Problemas', 'Multi-etapas',
        'Planeje Etapas', 'Liste cada conta antes',
        'Precisão Total', 'Arredonde só no final',
        'Releia a Pergunta', 'Troco ≠ Total gasto',
        'Cheque a Grandeza', 'O resultado faz sentido?'
      ),
      pontos: [
        '<strong>Planeje antes de calcular</strong>: separe quantidades, preços unitários e descontos em etapas claras.',
        '<strong>Não arredonde no meio</strong>: mantenha as casas decimais exatas até obter a resposta final.',
        '<strong>Cheque coerência</strong>: confirme a ordem de grandeza e releia exatamente o que o enunciado pede.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 30,
        q: 'Qual é o melhor hábito ao resolver um problema de compras com 3 etapas diferentes?',
        alts: [
          'Organizar cada etapa separadamente em ordem.',
          'Fazer tudo de cabeça sem anotar valores.',
          'Arredondar cada produto para o inteiro mais próximo logo no início.',
          'Ignorar a parte decimal dos descontos.'
        ],
        correta: 0,
        res: 'Separar cada etapa reduz erros de leitura e facilita a conferência.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 30,
        q: 'Em uma conta com <strong>pagamento</strong> e <strong>desconto</strong>, o que significa dar o "total gasto" no lugar do "troco"?',
        alts: [
          'Uma estimativa válida.',
          'Não reler o que foi perguntado ao final.',
          'Uma operação inversa.',
          'Um arredondamento correto.'
        ],
        correta: 1,
        res: 'Reler a pergunta final garante responder exatamente o que foi pedido.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 30,
        q: 'Quanto custam <strong>3 itens de R$ 4,50</strong> juntos?',
        alts: ['R$ 12,50', 'R$ 14,50', 'R$ 13,50', 'R$ 13,00'],
        correta: 2,
        res: '3 × 4,50 = R$ 13,50.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 30,
        q: 'Em uma expressão numérica com adição e multiplicação, qual operação fazemos primeiro?',
        alts: ['A que aparecer primeiro da esquerda para a direita.', 'A adição.', 'A subtração.', 'A multiplicação.'],
        correta: 3,
        res: 'Na hierarquia das operações, multiplicações e divisões têm prioridade sobre adições e subtrações.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 30,
        q: 'Cinco amigos dividiram igualmente uma conta de <strong>R$ 62,50</strong>. Cada um pagou:',
        alts: ['R$ 12,50', 'R$ 13,50', 'R$ 11,50', 'R$ 12,00'],
        correta: 0,
        res: '62,50 ÷ 5 = R$ 12,50.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 60,
        q: 'Se uma expressão representa "tirar 2 sucos de R$ 5,50 de uma nota de R$ 20,00", qual é a escrita correta?',
        alts: ['(20 − 2) × 5,50', '20 − 2 × 5,50', '20 × 2 − 5,50', '2 × (20 − 5,50)'],
        correta: 1,
        res: 'Primeiro multiplicamos 2 × 5,50 = 11,00 e depois subtraímos de 20,00 (= 9,00).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 60,
        q: 'Por que devemos evitar arredondamentos intermediários em problemas de várias etapas?',
        alts: [
          'Porque arredondar impede o uso de vírgula.',
          'Porque deixa as contas maiores.',
          'Porque pequenos erros somam-se e podem afastar o resultado final do valor exato.',
          'Porque não é permitido usar decimais em problemas financeiros.'
        ],
        correta: 2,
        res: 'Erros de arredondamento acumulam-se ao longo das etapas; arredonde apenas no final.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 56–57',
        tempo: 60,
        q: 'Calcule o valor de <strong>10,00 − 2 × 3,40</strong>.',
        alts: ['27,20', '3,40', '2,20', '3,20'],
        correta: 3,
        res: '2 × 3,40 = 6,80; 10,00 − 6,80 = 3,20.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 30,
        q: 'Qual é a <strong>ordem correta de prioridade</strong> ao resolver expressões com números decimais?',
        alts: [
          'Parênteses → potências → multiplicações/divisões → adições/subtrações.',
          'Sempre da esquerda para a direita, ignorando símbolos.',
          'Adições primeiro, depois multiplicações e por fim parênteses.',
          'Potências sempre por último.'
        ],
        correta: 0,
        res: 'A hierarquia das operações vale igualmente para naturais, inteiros, frações e decimais.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 30,
        q: 'Qual é o valor de <strong>(0,4)²</strong>?',
        alts: ['0,8', '0,16', '1,6', '0,04'],
        correta: 1,
        res: '0,4 × 0,4 = 0,16 (1 casa + 1 casa = 2 casas decimais).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 30,
        q: 'Ao elevar um número decimal com <strong>2 casas decimais</strong> ao quadrado (expoente 2), quantas casas terá o resultado (sem cortar zeros)?',
        alts: ['2 casas', '3 casas', '4 casas', '1 casa'],
        correta: 2,
        res: 'Multiplicamos o número de casas pelo expoente: 2 × 2 = 4 casas decimais.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 30,
        q: 'Quanto vale <strong>(1,2)²</strong>?',
        alts: ['2,4', '14,4', '0,144', '1,44'],
        correta: 3,
        res: '12 × 12 = 144; com 2 casas decimais: 1,44.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 30,
        q: 'Para um decimal negativo entre parênteses, qual é o sinal de <strong>(−0,5)²</strong> e de <strong>(−0,5)³</strong>?',
        alts: [
          'Positivo em (−0,5)² e negativo em (−0,5)³.',
          'Ambos positivos.',
          'Ambos negativos.',
          'Negativo em (−0,5)² e positivo em (−0,5)³.'
        ],
        correta: 0,
        res: 'Expoente par → positivo (+0,25); expoente ímpar → negativo (−0,125).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 30,
        q: 'Qual é o primeiro cálculo em <strong>8,4 − 1,5 × (2,2 + 0,8)</strong>?',
        alts: ['8,4 − 1,5', '2,2 + 0,8', '1,5 × 2,2', '8,4 + 0,8'],
        correta: 1,
        res: 'Resolvemos primeiro o interior dos parênteses: 2,2 + 0,8 = 3,0.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 60,
        q: 'Calcule <strong>8,4 − 1,5 × (2,2 + 0,8)</strong>.',
        svg: svgExpr('Expressão 8,4 − 1,5 · (2,2 + 0,8)', '8,4 − 1,5 · (2,2 + 0,8)', '1º parênteses • 2º produto • 3º subtração'),
        alts: ['20,7', '6,9', '3,9', '4,5'],
        correta: 2,
        res: '2,2 + 0,8 = 3; 1,5 × 3 = 4,5; 8,4 − 4,5 = 3,9.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 60,
        q: 'Qual é o resultado de <strong>6,5 − [1,2 × 2,5 − (0,5)²]</strong>?',
        alts: ['3,25', '2,75', '4,25', '3,75'],
        correta: 3,
        res: '(0,5)² = 0,25; 1,2 × 2,5 = 3,00; [3,00 − 0,25] = 2,75; 6,50 − 2,75 = 3,75.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 60,
        q: 'Compare <strong>(0,3)²</strong> com <strong>0,3</strong>. Qual afirmação está correta?',
        alts: [
          '(0,3)² é menor que 0,3, pois 0,09 < 0,3.',
          '(0,3)² é maior que 0,3, pois elevar ao quadrado sempre aumenta o número.',
          '(0,3)² é igual a 0,9.',
          'Ambos valem 0,6.'
        ],
        correta: 0,
        res: 'Para números entre 0 e 1, elevar ao quadrado diminui o valor: (0,3)² = 0,09 < 0,30.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 60,
        q: 'Por que um aluno que resolveu <strong>8,4 − 1,5 × 3 = 6,9 × 3 = 20,7</strong> cometeu um erro?',
        alts: [
          'Porque errou 8,4 − 1,5.',
          'Porque fez a subtração antes da multiplicação.',
          'Porque esqueceu que 1,5 × 3 é negativo.',
          'Porque não elevou 3 ao quadrado.'
        ],
        correta: 1,
        res: 'A multiplicação deve ser feita antes da subtração: 8,4 − 4,5 = 3,9.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 90,
        q: 'Calcule o valor de <strong>(−0,2)³ × 100 + 2,5 ÷ 0,5</strong>.',
        alts: ['+5,8', '+4,8', '+4,2', '−4,2'],
        correta: 2,
        res: '(−0,2)³ = −0,008; −0,008 × 100 = −0,8; 2,5 ÷ 0,5 = 5; soma: −0,8 + 5,0 = +4,2.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 58–59',
        tempo: 90,
        q: 'Resolva: <strong>12 − {2,4 ÷ 0,6 + [0,5 × 4 − (0,4)²]}</strong>.',
        svg: svgExpr('Expressão com parênteses, colchetes e chaves', '12 − {2,4÷0,6 + [0,5·4 − (0,4)²]}', 'Resolva de dentro para fora, uma linha por vez'),
        alts: ['7,16', '6,84', '5,84', '6,16'],
        correta: 3,
        res: '(0,4)² = 0,16; 0,5×4 = 2; [2 − 0,16] = 1,84; 2,4÷0,6 = 4; {4 + 1,84} = 5,84; 12 − 5,84 = 6,16.'
      }
    ]
  };

  // =========================================================================
  // 9) MÓDULO 60 — CAP 11 — Revisão de números decimais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-60'] = {
    titulo: 'Revisão de números decimais',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulo 60',
    moduloAnterior: 'Módulos 58 e 59',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 58 e 59',
      titulo: 'O Essencial: Expressões com Números Decimais',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 58 e 59: Expressões com números decimais',
        'Expressões', 'Decimais',
        'Hierarquia', '( ) → [ ] → { }',
        'Potências', 'Casas × expoente',
        'Produto/Divisão', 'Antes de + e −',
        'Sinal da Base', 'Par: + • Ímpar: −'
      ),
      pontos: [
        '<strong>Prioridade</strong>: parênteses/colchetes/chaves, depois potências, multiplicações/divisões e por fim somas/subtrações.',
        '<strong>Potências decimais</strong>: o número de casas multiplica pelo expoente (ex.: (0,4)² = 0,16).',
        '<strong>Atenção</strong>: uma linha por operação mantém o raciocínio limpo e evita erros de sinal.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 30,
        q: 'Qual é o valor de <strong>(0,5)²</strong>?',
        alts: ['0,25', '2,5', '0,10', '1,0'],
        correta: 0,
        res: '0,5 × 0,5 = 0,25.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 30,
        q: 'Em <strong>4,5 + 2 × 1,5</strong>, qual conta deve ser resolvida primeiro?',
        alts: ['4,5 + 2', '2 × 1,5', '4,5 + 1,5', 'Tanto faz a ordem.'],
        correta: 1,
        res: 'A multiplicação tem prioridade: 4,5 + 3,0 = 7,5.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 30,
        q: 'Calcule <strong>2 + 0,5 × 6</strong>.',
        alts: ['15', '2,3', '5', '3,5'],
        correta: 2,
        res: '0,5 × 6 = 3; 2 + 3 = 5.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 30,
        q: 'Qual é o sinal de <strong>(−0,1)³</strong>?',
        alts: ['Positivo (+0,001)', 'Zero', 'Positivo (+0,3)', 'Negativo (−0,001)'],
        correta: 3,
        res: 'Expoente ímpar (3) preserva o sinal negativo da base: −0,001.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 30,
        q: 'Quanto vale <strong>(3,2 − 1,2) × 2,5</strong>?',
        alts: ['5,0', '0,2', '2,0', '6,8'],
        correta: 0,
        res: '3,2 − 1,2 = 2,0; 2,0 × 2,5 = 5,0.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 60,
        q: 'Em uma expressão com parênteses, colchetes e chaves, resolvemos:',
        alts: [
          'Chaves primeiro, depois colchetes e por último parênteses.',
          'De dentro para fora: parênteses, colchetes e depois chaves.',
          'Apenas os parênteses e apagamos o resto.',
          'Sempre de fora para dentro.'
        ],
        correta: 1,
        res: 'A regra de agrupadores é sempre de dentro para fora: ( ) → [ ] → { }.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 60,
        q: 'Quantas casas decimais tem <strong>(0,02)²</strong>?',
        alts: ['2 casas', '3 casas', '4 casas', '6 casas'],
        correta: 2,
        res: '2 casas × expoente 2 = 4 casas decimais: 0,0004.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 58–59',
        tempo: 60,
        q: 'Calcule <strong>5,0 − [1,5 + (0,5)²]</strong>.',
        alts: ['3,75', '3,50', '4,25', '3,25'],
        correta: 3,
        res: '(0,5)² = 0,25; 1,5 + 0,25 = 1,75; 5,00 − 1,75 = 3,25.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 30,
        q: 'Qual linha resume corretamente o procedimento de cada uma das <strong>4 operações decimais</strong>?',
        svg: svgCards('Resumo: + e − alinham vírgula, × soma casas, ÷ iguala casas', 'MAPA RÁPIDO DAS 4 OPERAÇÕES', [
          { t: '+ e −', v: 'Alinha ,', bg: '#eff6ff', bd: '#93c5fd', fg: '#1e3a8a', fs: 14 },
          { t: '×', v: 'Soma casas', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46', fs: 13 },
          { t: '÷', v: 'Iguala casas', bg: '#f5f3ff', bd: '#c4b5fd', fg: '#5b21b6', fs: 12.5 }
        ]),
        alts: [
          '+ e −: soma casas • ×: alinha vírgula • ÷: ignora vírgula.',
          '+ e −: alinha vírgula • ×: soma casas • ÷: iguala casas.',
          '+ e −: iguala vírgula • ×: iguala casas • ÷: soma casas.',
          'Todas usam exatamente a mesma regra.'
        ],
        correta: 1,
        res: 'Esse resumo de uma linha evita quase todos os erros clássicos com vírgula.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 30,
        q: 'Qual é a forma decimal equivalente à fração notável <strong>3/4</strong>?',
        alts: ['0,34', '0,25', '0,75', '0,6'],
        correta: 2,
        res: '3 ÷ 4 = 0,75 (três quartos de um inteiro).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 30,
        q: 'Qual fração corresponde ao número decimal <strong>0,125</strong>?',
        alts: ['1/8', '1/4', '1/5', '1/2'],
        correta: 0,
        res: '1 ÷ 8 = 0,125 (metade de 1/4 = 0,25).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 30,
        q: 'Converta <strong>1/5</strong> para a forma decimal:',
        alts: ['0,5', '0,15', '0,25', '0,2'],
        correta: 3,
        res: '1/5 = 2/10 = 0,2.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 30,
        q: 'Quanto vale <strong>(3,6 ÷ 0,4) − (1,5 × 4) + 0,75</strong>?',
        svg: svgExpr('Revisão integrada: (3,6 ÷ 0,4) − (1,5 · 4) + 0,75', '(3,6 ÷ 0,4) − (1,5 · 4) + 0,75', 'Resolva cada parênteses antes de somar'),
        alts: ['3,75', '2,25', '4,75', '3,25'],
        correta: 0,
        res: '3,6 ÷ 0,4 = 9; 1,5 × 4 = 6; 9 − 6 + 0,75 = 3,75.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 30,
        q: 'Por que memorizar pares como <strong>1/2 = 0,5</strong>, <strong>1/4 = 0,25</strong> e <strong>1/5 = 0,2</strong> agiliza as contas?',
        alts: [
          'Porque elimina a necessidade de aprender frações.',
          'Porque permite alternar entre fração e decimal escolhendo sempre o cálculo mais rápido.',
          'Porque vale apenas para números inteiros.',
          'Porque substitui a multiplicação pela adição.'
        ],
        correta: 1,
        res: 'Ex.: 48 × 0,25 fica instantâneo pensando como 48 × 1/4 = 48 ÷ 4 = 12!'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 60,
        q: 'Calcule mentalmente usando frações notáveis: <strong>36 × 0,25 + 14 × 0,5</strong>.',
        alts: ['14', '15', '16', '18'],
        correta: 2,
        res: '36 ÷ 4 = 9; 14 ÷ 2 = 7; 9 + 7 = 16.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 60,
        q: 'Qual alternativa ordena corretamente do <strong>menor para o maior</strong>?',
        alts: [
          '0,2 < 0,125 < 0,25 < 0,75',
          '0,75 < 0,25 < 0,2 < 0,125',
          '0,125 < 0,25 < 0,2 < 0,75',
          '0,125 < 0,2 < 0,25 < 0,75'
        ],
        correta: 3,
        res: 'Igualando a 3 casas: 0,125 < 0,200 < 0,250 < 0,750.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 60,
        q: 'Qual é o valor de <strong>1/4 + 0,5 − 1/8</strong> na forma decimal?',
        alts: ['0,625', '0,525', '0,75', '0,375'],
        correta: 0,
        res: '0,250 + 0,500 − 0,125 = 0,750 − 0,125 = 0,625.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 60,
        q: 'Qual cálculo produz exatamente <strong>12</strong>?',
        alts: ['6 × 0,5', '3 ÷ 0,25', '12 × 0,25', '24 ÷ 0,5'],
        correta: 1,
        res: '3 ÷ 0,25 = 3 × 4 = 12.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 90,
        q: 'Calcule o resultado de <strong>(0,75 + 0,5) ÷ 0,25 − 0,125 × 8</strong>.',
        alts: ['3', '5', '4', '6'],
        correta: 2,
        res: '1,25 ÷ 0,25 = 5; 0,125 × 8 = 1; 5 − 1 = 4.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 60',
        tempo: 90,
        q: 'Sem calculadora, qual é o valor de <strong>(4,2 × 100 − 20) ÷ 1 000 + 3/4</strong>?',
        alts: ['1,25', '1,05', '1,35', '1,15'],
        correta: 3,
        res: '4,2 × 100 = 420; 420 − 20 = 400; 400 ÷ 1 000 = 0,40; 0,40 + 0,75 = 1,15.'
      }
    ]
  };

  // =========================================================================
  // 10) MÓDULOS 61 E 62 — CAP 11 — A linguagem algébrica
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-61-62'] = {
    titulo: 'A linguagem algébrica',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 61 e 62',
    moduloAnterior: 'Módulo 60',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 60',
      titulo: 'O Essencial: Revisão de Números Decimais',
      mapaSvg: svgMapa(
        'Mapa mental do Módulo 60: Revisão de números decimais',
        'Revisão', 'Decimais',
        '+ e −', 'Alinhe vírgula com vírgula',
        '× Multiplicação', 'Some as casas dos fatores',
        '÷ Divisão', 'Iguale casas e corte vírgula',
        'Frações Notáveis', '1/2=0,5 • 1/4=0,25 • 1/8=0,125'
      ),
      pontos: [
        '<strong>Regra de ouro</strong>: + e − alinham vírgula; × soma as casas; ÷ iguala as casas decimais.',
        '<strong>Equivalências úteis</strong>: 1/2 = 0,5; 1/4 = 0,25; 3/4 = 0,75; 1/5 = 0,2; 1/8 = 0,125.',
        '<strong>Flexibilidade</strong>: alternar entre fração e decimal permite sempre escolher o caminho mais simples.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 30,
        q: 'Qual é a forma decimal de <strong>1/4</strong>?',
        alts: ['0,25', '0,4', '0,5', '0,75'],
        correta: 0,
        res: '1 ÷ 4 = 0,25.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 30,
        q: 'Qual operação usa a regra <strong>"iguale as casas decimais e corte as vírgulas"</strong>?',
        alts: ['Adição', 'Divisão', 'Subtração', 'Multiplicação'],
        correta: 1,
        res: 'Na divisão decimal, igualar casas transforma a conta em divisão de inteiros.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 30,
        q: 'Calcule <strong>2,5 × 8</strong>.',
        alts: ['18', '16', '20', '25'],
        correta: 2,
        res: '2,5 × 8 = 20,0 = 20.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 30,
        q: 'Como escrevemos a multiplicação de um número qualquer <strong>x</strong> por <strong>3</strong> na Álgebra?',
        alts: ['3 + x', 'x ÷ 3', '3 − x', '3x'],
        correta: 3,
        res: 'Entre número e letra, o sinal de multiplicação fica subentendido: 3 · x = 3x.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 30,
        q: 'Quanto vale <strong>3/4 + 0,25</strong>?',
        alts: ['1', '0,5', '0,9', '1,25'],
        correta: 0,
        res: '0,75 + 0,25 = 1,00 = 1.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 60,
        q: 'Qual número decimal é equivalente a <strong>1/8</strong>?',
        alts: ['0,18', '0,125', '0,25', '0,08'],
        correta: 1,
        res: '1 ÷ 8 = 0,125.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 60,
        q: 'Em uma expressão com decimais e parênteses, qual operação é realizada por último (em geral)?',
        alts: ['Parênteses', 'Potências', 'Adições e subtrações fora dos parênteses', 'Multiplicações e divisões'],
        correta: 2,
        res: 'Por último ficam as somas e subtrações fora dos agrupadores.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 60',
        tempo: 60,
        q: 'Calcule <strong>2,5 × 4 − 1,8 ÷ 0,6</strong>.',
        alts: ['13', '8', '5', '7'],
        correta: 3,
        res: '2,5 × 4 = 10; 1,8 ÷ 0,6 = 3; 10 − 3 = 7.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 30,
        q: 'Na <strong>linguagem algébrica</strong>, para que usamos letras como <strong>x, y, n</strong> ou <strong>a</strong>?',
        alts: [
          'Apenas para enfeitar expressões numéricas.',
          'Para representar números desconhecidos, variáveis ou generalizar padrões.',
          'Somente para indicar unidades de medida.',
          'Para substituir o sinal de igual.'
        ],
        correta: 1,
        res: 'Letras representam quantidades desconhecidas ou variáveis, permitindo generalizar relações matemáticas.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 30,
        q: 'Qual expressão algébrica traduz a frase: <strong>"o triplo de um número somado com 5"</strong>?',
        alts: ['x + 3 + 5', '3(x + 5)', '3x + 5', 'x/3 + 5'],
        correta: 2,
        res: 'O triplo de x é 3x; somado com 5 fica 3x + 5.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 30,
        q: 'Como representamos algebricamente o <strong>sucessor</strong> e a <strong>metade</strong> de um número <strong>x</strong>?',
        alts: ['x + 1 e x/2', 'x − 1 e 2x', '2x e x + 1', 'x + 2 e x/2'],
        correta: 0,
        res: 'Sucessor: x + 1. Metade: x/2.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 30,
        q: 'Qual é o valor numérico de <strong>3x − 4</strong> para <strong>x = 5</strong>?',
        alts: ['19', '12', '4', '11'],
        correta: 3,
        res: '3 · 5 − 4 = 15 − 4 = 11.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 30,
        q: 'Entre um número e uma letra, como em <strong>7y</strong>, qual operação está subentendida?',
        alts: ['Multiplicação (7 · y)', 'Adição (7 + y)', 'Potenciação (7 elevado a y)', 'Divisão (7 ÷ y)'],
        correta: 0,
        res: 'Na notação algébrica, omitimos o ponto da multiplicação: 7y = 7 · y.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 30,
        q: 'Ao substituir uma variável por um <strong>número negativo</strong> (ex.: x = −2 em 3x − 4), qual cuidado é obrigatório?',
        alts: [
          'Apagar o sinal negativo antes de calcular.',
          'Colocar o valor negativo entre parênteses: 3(−2) − 4.',
          'Trocar a multiplicação por soma.',
          'Elevar o número ao quadrado automaticamente.'
        ],
        correta: 1,
        res: 'Usar parênteses impede confundir multiplicação com subtração: 3(−2) − 4 = −6 − 4 = −10.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 60,
        q: 'Um aplicativo de corrida cobra <strong>R$ 5,00</strong> de bandeirada mais <strong>R$ 2,50 por km (x)</strong>. Qual é a expressão do preço e quanto custa uma corrida de <strong>8 km</strong>?',
        svg: svgCards('Corrida: bandeirada R$ 5,00 + R$ 2,50 por km (x = 8 km)', 'PREÇO DA CORRIDA', [
          { t: 'FIXO', v: 'R$ 5,00', bg: '#eff6ff', bd: '#93c5fd', fg: '#1e3a8a' },
          { t: 'VARIÁVEL', v: '2,5x', bg: '#f5f3ff', bd: '#c4b5fd', fg: '#5b21b6' },
          { t: 'PARA x = 8', v: '?', bg: '#ecfdf5', bd: '#6ee7b7', fg: '#065f46' }
        ]),
        alts: [
          '5x + 2,5 • R$ 42,50',
          '2,5x − 5 • R$ 15,00',
          '2,5x + 5 • R$ 25,00',
          '7,5x • R$ 60,00'
        ],
        correta: 2,
        res: 'P = 2,5x + 5. Para x = 8: P = 2,5 · 8 + 5 = 20 + 5 = R$ 25,00.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 60,
        q: 'Qual é o valor numérico de <strong>3x − 4</strong> quando <strong>x = −2</strong>?',
        alts: ['+2', '−2', '−9', '−10'],
        correta: 3,
        res: '3(−2) − 4 = −6 − 4 = −10.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 60,
        q: 'Qual frase corresponde corretamente à expressão <strong>2(x + 3)</strong>?',
        alts: [
          'O dobro da soma de um número com 3.',
          'O dobro de um número somado com 3.',
          'Um número somado com o dobro de 3.',
          'A metade da soma de um número com 3.'
        ],
        correta: 0,
        res: 'Os parênteses indicam que primeiro somamos x + 3 e depois multiplicamos tudo por 2.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 60,
        q: 'Um quadrado tem lado de medida <strong>L</strong>. Qual expressão representa o seu <strong>perímetro</strong>?',
        alts: ['L²', '4L', '2L', 'L + 4'],
        correta: 1,
        res: 'Perímetro é a soma dos 4 lados iguais: L + L + L + L = 4L.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 90,
        q: 'Qual é o valor numérico de <strong>2a + 3b − 1,5</strong> para <strong>a = 4</strong> e <strong>b = −2</strong>?',
        svg: svgExpr('Valor numérico de 2a + 3b − 1,5', '2a + 3b − 1,5', 'Substitua a = 4 e b = −2 com parênteses'),
        alts: ['12,5', '1,5', '0,5', '−0,5'],
        correta: 2,
        res: '2(4) + 3(−2) − 1,5 = 8 − 6 − 1,5 = 2 − 1,5 = 0,5.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 61–62',
        tempo: 90,
        q: 'Dada a expressão <strong>x² − 2x + 1</strong>, qual é o seu valor para <strong>x = −3</strong>?',
        alts: ['4', '10', '−2', '16'],
        correta: 3,
        res: '(−3)² − 2(−3) + 1 = 9 + 6 + 1 = 16.'
      }
    ]
  };

  // =========================================================================
  // 11) MÓDULOS 63 E 64 — CAP 11 — A igualdade
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-mod-63-64'] = {
    titulo: 'A igualdade',
    referencia: 'Livro 3 • Mundos conectados • Matemática • Módulos 63 e 64',
    moduloAnterior: 'Módulos 61 e 62',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 61 e 62',
      titulo: 'O Essencial: A Linguagem Algébrica',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 61 e 62: A linguagem algébrica',
        'Linguagem', 'Algébrica',
        'Variáveis', 'Letras representam números',
        'Tradução', 'Dobro 2x • Metade x/2',
        'Sinal Oculto', '3 · x escreve-se 3x',
        'Valor Numérico', 'Negativos entre parênteses'
      ),
      pontos: [
        '<strong>Letras (x, y, n...)</strong> representam valores desconhecidos ou variáveis em padrões e fórmulas.',
        '<strong>Traduções rápidas</strong>: dobro (2x), triplo (3x), metade (x/2), sucessor (x + 1).',
        '<strong>Valor numérico</strong>: substitua a letra pelo número usando parênteses se ele for negativo.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 30,
        q: 'Qual expressão representa o <strong>dobro de um número x menos 3</strong>?',
        alts: ['2x − 3', '2(x − 3)', 'x/2 − 3', '3 − 2x'],
        correta: 0,
        res: 'O dobro de x é 2x; menos 3 fica 2x − 3.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 30,
        q: 'Na expressão <strong>4x + 7</strong>, o número <strong>4</strong> está:',
        alts: ['Somado a x.', 'Multiplicando x.', 'Dividindo x.', 'Subtraído de x.'],
        correta: 1,
        res: '4x significa 4 · x (produto subentendido).'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 30,
        q: 'Qual é o valor numérico de <strong>2x + 3</strong> para <strong>x = 4</strong>?',
        alts: ['9', '14', '11', '10'],
        correta: 2,
        res: '2 · 4 + 3 = 8 + 3 = 11.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 30,
        q: 'Qual expressão representa a <strong>metade de um número n</strong>?',
        alts: ['2n', 'n − 2', 'n + 2', 'n/2'],
        correta: 3,
        res: 'Metade significa dividir por 2: n/2.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 30,
        q: 'Para <strong>x = −1</strong>, quanto vale <strong>5x + 2</strong>?',
        alts: ['−3', '+3', '+7', '−7'],
        correta: 0,
        res: '5(−1) + 2 = −5 + 2 = −3.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 60,
        q: 'Um ingresso custa R$ 15,00 e a pipoca custa R$ 8,00. Para <strong>x</strong> pessoas que compram ingresso e pipoca, o total é:',
        alts: ['15x + 8', '23x', 'x + 23', '15 + 8x'],
        correta: 1,
        res: 'Cada pessoa paga 15 + 8 = 23 reais; x pessoas pagam 23x.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 60,
        q: 'Uma expressão algébrica vira uma <strong>igualdade (equação)</strong> quando:',
        alts: [
          'Eliminamos todas as letras.',
          'Substituímos x por 0.',
          'Comparamos duas expressões com o sinal "=".',
          'Usamos apenas números decimais.'
        ],
        correta: 2,
        res: 'A igualdade afirma que os dois lados (membros) representam o mesmo valor.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 61–62',
        tempo: 60,
        q: 'Se <strong>3x + 1 = 10</strong>, qual valor de <strong>x</strong> torna a igualdade verdadeira?',
        alts: ['2', '4', '9', '3'],
        correta: 3,
        res: 'Testando x = 3: 3 · 3 + 1 = 9 + 1 = 10 ✓.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 30,
        q: 'Por que comparamos uma <strong>igualdade</strong> a uma <strong>balança de dois pratos em equilíbrio</strong>?',
        svg: svgBalanca('Balança em equilíbrio: 2x + 3 = 11', '2x + 3', '11', 'ok'),
        alts: [
          'Porque o prato esquerdo sempre precisa ser mais pesado.',
          'Porque tudo o que fazemos em um membro deve ser feito igual no outro para manter o equilíbrio.',
          'Porque não é permitido somar números negativos.',
          'Porque a letra x deve ficar sempre à direita.'
        ],
        correta: 1,
        res: 'Os princípios aditivo e multiplicativo garantem que a igualdade continue verdadeira ao operar igual nos dois lados.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 30,
        q: 'Se <strong>a = b</strong>, o <strong>princípio aditivo</strong> da igualdade garante que:',
        alts: ['a + c = b − c', 'a + c = b', 'a + c = b + c', 'a = b + c'],
        correta: 2,
        res: 'Somar (ou subtrair) o mesmo número c nos dois membros preserva a igualdade.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 30,
        q: 'Qual propriedade da igualdade diz: <strong>"se a = b e b = c, então a = c"</strong>?',
        alts: ['Transitiva', 'Reflexiva', 'Simétrica', 'Distributiva'],
        correta: 0,
        res: 'Reflexiva: a = a. Simétrica: a = b ⇒ b = a. Transitiva: a = b e b = c ⇒ a = c.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 30,
        q: 'Usando o princípio da balança em <strong>2x + 3 = 11</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['7', '3', '5', '4'],
        correta: 3,
        res: 'Subtrai 3 dos dois lados: 2x = 8. Divide por 2: x = 4.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 30,
        q: 'No <strong>princípio multiplicativo</strong>, podemos dividir ambos os membros de uma igualdade por qualquer número, <strong>exceto</strong>:',
        alts: ['Zero (0)', 'Um (1)', 'Dois (2)', 'Números negativos'],
        correta: 0,
        res: 'Divisão por zero não é definida na Matemática.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 30,
        q: 'Qual propriedade garante que escrever <strong>x = 5</strong> tem exatamente o mesmo sentido de <strong>5 = x</strong>?',
        alts: ['Reflexiva', 'Simétrica', 'Transitiva', 'Comutativa da divisão'],
        correta: 1,
        res: 'A propriedade simétrica permite inverter os dois membros da igualdade: a = b ⇔ b = a.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 60,
        q: 'Uma balança em equilíbrio tem <strong>3 caixas iguais de massa x + 4 kg</strong> à esquerda e <strong>19 kg</strong> à direita. Qual é a massa de cada caixa?',
        svg: svgBalanca('Balança em equilíbrio: 3x + 4 = 19', '3x + 4', '19 kg', 'ok'),
        alts: ['3 kg', '4 kg', '5 kg', '6 kg'],
        correta: 2,
        res: 'Retira 4 kg dos dois pratos: 3x = 15. Divide por 3: x = 5 kg.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 60,
        q: 'Na igualdade <strong>4x = 28</strong>, qual operação devemos aplicar aos dois lados para isolar <strong>x</strong>?',
        alts: ['Subtrair 4 dos dois lados.', 'Multiplicar os dois lados por 4.', 'Somar 4 nos dois lados.', 'Dividir os dois lados por 4.'],
        correta: 3,
        res: 'A operação inversa de multiplicar por 4 é dividir por 4: 4x ÷ 4 = 28 ÷ 4 ⇒ x = 7.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 60,
        q: 'Resolva a igualdade: <strong>5x − 7 = 18</strong>.',
        alts: ['x = 5', 'x = 2,2', 'x = 4', 'x = 6'],
        correta: 0,
        res: 'Soma 7 nos dois lados: 5x = 25. Divide por 5: x = 5.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 60,
        q: 'Em <strong>x/3 = 6</strong>, qual princípio resolve a igualdade corretamente?',
        alts: [
          'Dividir ambos os lados por 3.',
          'Multiplicar ambos os lados por 3 (x = 18).',
          'Subtrair 3 dos dois lados (x = 3).',
          'Somar 3 nos dois lados (x = 9).'
        ],
        correta: 1,
        res: 'Multiplicando os dois membros por 3, isolamos x: x = 6 · 3 = 18.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 90,
        q: 'Determine o valor de <strong>x</strong> na igualdade <strong>4x + 5 = 2x + 17</strong>.',
        alts: ['x = 4', 'x = 5', 'x = 6', 'x = 11'],
        correta: 2,
        res: 'Subtraia 2x: 2x + 5 = 17. Subtraia 5: 2x = 12. Divida por 2: x = 6.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 63–64',
        tempo: 90,
        q: 'Qual é o número <strong>x</strong> que satisfaz <strong>2,5x + 1,5 = 14</strong>?',
        alts: ['x = 4', 'x = 6', 'x = 4,5', 'x = 5'],
        correta: 3,
        res: 'Subtrai 1,5: 2,5x = 12,5. Divide por 2,5: x = 12,5 ÷ 2,5 = 125 ÷ 25 = 5.'
      }
    ]
  };

  // =========================================================================
  // 12) GEOMETRIA MÓDULO 10 — CAP 3 (OPENER) — Ângulo: conceito e medida
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-geo-mod-10'] = {
    titulo: 'Ângulo: conceito e medida',
    referencia: 'Livro 3 • Mundos conectados • Geometria • Módulo 10',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 30,
        q: 'Um <strong>ângulo</strong> é formado por duas semirretas que possuem a mesma origem. Como chamamos esse ponto de origem?',
        alts: ['Vértice', 'Bissetriz', 'Corda', 'Transferidor'],
        correta: 0,
        res: 'O ponto O comum às duas semirretas é o vértice do ângulo; as semirretas são os lados.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 30,
        q: 'Se desenharmos os <strong>lados de um ângulo mais longos</strong> (mantendo a mesma abertura), o que acontece com a medida em graus?',
        alts: [
          'A medida aumenta proporcionalmente.',
          'A medida permanece exatamente a mesma.',
          'A medida diminui pela metade.',
          'O ângulo vira reto.'
        ],
        correta: 1,
        res: 'A medida de um ângulo depende apenas da abertura entre as semirretas, nunca do comprimento desenhado para os lados.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 30,
        q: 'Qual alternativa apresenta corretamente a medida de <strong>1 volta completa</strong>, <strong>meia volta (raso)</strong> e <strong>1/4 de volta (reto)</strong>?',
        alts: [
          '180°, 90° e 45°',
          '360°, 90° e 45°',
          '360°, 180° e 90°',
          '100°, 50° e 25°'
        ],
        correta: 2,
        res: 'Uma volta completa mede 360°, meia volta (ângulo raso) mede 180° e um quarto de volta (ângulo reto) mede 90°.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 30,
        q: 'Observe o símbolo de pequeno quadrado com ponto interno no vértice. Ele identifica um ângulo:',
        svg: svgAngulo('Ângulo reto de 90 graus com símbolo de quadrado e ponto interno', 90, '90°', { reto: true }),
        alts: ['Agudo (menor que 90°)', 'Obtuso (entre 90° e 180°)', 'Raso (180°)', 'Reto (exatamente 90°)'],
        correta: 3,
        res: 'O quadradinho com ponto interno no vértice é a notação padrão do ângulo reto (90°).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 30,
        q: 'Como se classifica um ângulo cuja medida é <strong>68°</strong>?',
        svg: svgAngulo('Ângulo agudo de 68 graus', 68, '68°', {}),
        alts: ['Agudo', 'Reto', 'Obtuso', 'Raso'],
        correta: 0,
        res: 'Como 0° < 68° < 90°, trata-se de um ângulo agudo.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 30,
        q: 'Qual instrumento usamos tradicionalmente para <strong>medir</strong> a abertura de um ângulo em graus?',
        alts: ['Compasso', 'Transferidor', 'Esquadro sem escala', 'Bússola'],
        correta: 1,
        res: 'O transferidor é o instrumento graduado em graus (°) usado para medir e construir ângulos.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 60,
        q: 'Observe o relógio às <strong>4 horas em ponto</strong>. Qual é o menor ângulo formado pelos ponteiros e como ele se classifica?',
        svg: svgRelogio('Relógio analógico marcando 4 horas em ponto', 4, 'Menor ângulo = ?'),
        alts: [
          '90° — ângulo reto',
          '150° — ângulo obtuso',
          '120° — ângulo obtuso',
          '60° — ângulo agudo'
        ],
        correta: 2,
        res: 'Cada hora equivale a 360° ÷ 12 = 30°. Entre 12 e 4 há 4 espaços: 4 × 30° = 120° (obtuso).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 60,
        q: 'Qual é o menor ângulo entre os ponteiros de um relógio às <strong>2 horas em ponto</strong>?',
        alts: ['30°', '45°', '90°', '60°'],
        correta: 3,
        res: '2 espaços × 30° por hora = 60° (ângulo agudo).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 60,
        q: 'Um ângulo <strong>obtuso</strong> satisfaz qual condição?',
        alts: ['90° < α < 180°', '0° < α < 90°', 'α = 90°', 'α = 180°'],
        correta: 0,
        res: 'O ângulo obtuso é maior que o reto (90°) e menor que o raso (180°).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 60,
        q: 'Ao posicionar o <strong>transferidor</strong> para medir um ângulo AÔB, qual ponto deve coincidir exatamente com o centro do transferidor?',
        alts: [
          'O ponto A de uma semirreta.',
          'O vértice O do ângulo.',
          'A marca de 90°.',
          'Qualquer ponto fora do ângulo.'
        ],
        correta: 1,
        res: 'O centro do transferidor coincide com o vértice O, e a linha base (0°/180°) coincide com um dos lados.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 90,
        q: 'Às <strong>5 horas em ponto</strong>, qual é a medida do <strong>menor</strong> e do <strong>maior</strong> ângulo entre os ponteiros do relógio?',
        alts: [
          '120° e 240°',
          '150° e 180°',
          '150° e 210°',
          '135° e 225°'
        ],
        correta: 2,
        res: 'Menor: 5 × 30° = 150°. Maior: 360° − 150° = 210°.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 10',
        tempo: 90,
        q: 'Um giro corresponde a <strong>3/4 de volta completa</strong>. Quantos graus mede esse giro e quanto falta para completar 1 volta?',
        alts: [
          '240°; faltam 120°.',
          '180°; faltam 180°.',
          '270°; faltam 60°.',
          '270°; faltam 90°.'
        ],
        correta: 3,
        res: '3/4 de 360° = 270°. Falta 1/4 de volta = 360° − 270° = 90°.'
      }
    ]
  };

  // =========================================================================
  // 13) GEOMETRIA MÓDULO 11 — CAP 3 — Bissetriz de um ângulo
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-geo-mod-11'] = {
    titulo: 'Bissetriz de um ângulo',
    referencia: 'Livro 3 • Mundos conectados • Geometria • Módulo 11',
    moduloAnterior: 'Módulo 10',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 10',
      titulo: 'O Essencial: Ângulo — Conceito e Medida',
      mapaSvg: svgMapa(
        'Mapa mental do Módulo 10: Ângulo — conceito e medida',
        'Ângulo:', 'Conceito',
        'Elementos', 'Vértice O e 2 semirretas',
        'Voltas Notáveis', '360° • 180° • 90°',
        'Classificação', 'Agudo, Reto, Obtuso, Raso',
        'Transferidor', 'Mede só a abertura'
      ),
      pontos: [
        '<strong>A abertura manda</strong>: o comprimento desenhado dos lados NÃO altera a medida em graus.',
        '<strong>Classificação</strong>: agudo (0° &lt; α &lt; 90°), reto (90°), obtuso (90° &lt; α &lt; 180°), raso (180°).',
        '<strong>Relógio</strong>: cada hora equivale a 360° ÷ 12 = 30° entre os números consecutivos.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 30,
        q: 'Qual é a medida de um <strong>ângulo raso</strong> (meia volta)?',
        alts: ['180°', '90°', '360°', '45°'],
        correta: 0,
        res: 'Meia volta completa corresponde a 360° ÷ 2 = 180°.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 30,
        q: 'Um ângulo de <strong>115°</strong> é classificado como:',
        alts: ['Agudo', 'Obtuso', 'Reto', 'Raso'],
        correta: 1,
        res: 'Como 90° < 115° < 180°, ele é obtuso.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 30,
        q: 'Qual é a metade de um ângulo reto (<strong>90° ÷ 2</strong>)?',
        alts: ['30°', '60°', '45°', '50°'],
        correta: 2,
        res: '90° ÷ 2 = 45° (ângulo agudo).'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 30,
        q: 'Qual afirmação sobre a medida de um ângulo é verdadeira?',
        alts: [
          'Lados mais compridos significam maior abertura.',
          'O vértice não participa da medida.',
          'Um ângulo de 0° é chamado de reto.',
          'A medida depende somente da abertura entre as semirretas.'
        ],
        correta: 3,
        res: 'O tamanho do desenho dos lados não altera os graus.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 30,
        q: 'Às <strong>3 horas em ponto</strong>, o menor ângulo entre os ponteiros do relógio mede:',
        alts: ['90°', '60°', '120°', '30°'],
        correta: 0,
        res: '3 espaços × 30° = 90° (reto).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 60,
        q: 'Dividir um ângulo de <strong>130°</strong> em <strong>duas partes iguais</strong> gera dois ângulos:',
        alts: ['Obtusos de 65°.', 'Agudos de 65°.', 'Retos de 65°.', 'Agudos de 75°.'],
        correta: 1,
        res: '130° ÷ 2 = 65°, que é menor que 90° (agudo).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 60,
        q: 'Quando dividimos um <strong>ângulo raso</strong> exatamente ao meio, obtemos:',
        alts: ['Dois ângulos agudos.', 'Dois ângulos obtusos.', 'Dois ângulos retos de 90°.', 'Um ângulo de 360°.'],
        correta: 2,
        res: '180° ÷ 2 = 90° (dois ângulos retos).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 10',
        tempo: 60,
        q: 'No relógio, quantos graus percorre o ponteiro das horas das <strong>12h às 4h</strong>?',
        alts: ['90°', '100°', '150°', '120°'],
        correta: 3,
        res: '4 horas × 30° = 120°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 30,
        q: 'O que é a <strong>bissetriz</strong> de um ângulo AÔB?',
        svg: svgAngulo('Ângulo AÔB de 80° com semirreta bissetriz OP tracejada em verde', 80, '80°', { bissetriz: true, bissetrizLabel: 'P', notaT: 'BISSETRIZ OP', nota: '40° | 40°' }),
        alts: [
          'Uma reta que não passa pelo vértice.',
          'A semirreta interna de origem O que divide o ângulo em duas partes congruentes.',
          'O ponto médio de um dos lados do ângulo.',
          'Um arco de compasso de raio fixo.'
        ],
        correta: 1,
        res: 'A bissetriz parte do vértice O e divide AÔB ao meio: m(AÔP) = m(PÔB) = m(AÔB) ÷ 2.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 30,
        q: 'Todo ponto pertencente à <strong>bissetriz</strong> de um ângulo possui qual propriedade geométrica especial?',
        alts: [
          'Está sempre mais perto do vértice O.',
          'Pertence aos dois lados ao mesmo tempo.',
          'Está à mesma distância dos dois lados do ângulo.',
          'Forma apenas ângulos obtusos.'
        ],
        correta: 2,
        res: 'A bissetriz é o lugar geométrico dos pontos equidistantes dos dois lados do ângulo.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 30,
        q: 'Se OP é bissetriz de AÔB e <strong>m(AÔB) = 68°</strong>, quanto mede <strong>m(AÔP)</strong>?',
        alts: ['34°', '136°', '68°', '28°'],
        correta: 0,
        res: '68° ÷ 2 = 34°.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 30,
        q: 'Se OP é bissetriz de AÔB e <strong>m(PÔB) = 52°</strong>, qual é a medida total de <strong>AÔB</strong>?',
        alts: ['26°', '52°', '94°', '104°'],
        correta: 3,
        res: 'Cada metade mede 52°, logo m(AÔB) = 2 × 52° = 104°.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 30,
        q: 'Quais instrumentos bastam para construir a <strong>bissetriz exata</strong> de qualquer ângulo sem medir graus?',
        alts: ['Régua (sem escala) e compasso.', 'Apenas transferidor.', 'Apenas calculadora.', 'Apenas régua graduada.'],
        correta: 0,
        res: 'A construção clássica usa apenas compasso e régua sem escala em 3 passos!'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 30,
        q: 'Na construção da bissetriz com compasso, após achar os pontos <strong>M</strong> e <strong>N</strong> nos lados com um arco centrado em O, qual é o próximo passo?',
        alts: [
          'Apagar o vértice O.',
          'Traçar dois arcos de mesma abertura centrados em M e N para encontrar o ponto P.',
          'Medir M e N com transferidor.',
          'Ligar M diretamente a N e encerrar.'
        ],
        correta: 1,
        res: 'Os arcos centrados em M e N com mesma abertura cruzam-se em P; a semirreta OP é a bissetriz.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 60,
        q: 'A semirreta OP é bissetriz de AÔB. Se <strong>m(AÔP) = 3x − 8°</strong> e <strong>m(PÔB) = x + 24°</strong>, qual é o valor de <strong>x</strong> e de <strong>m(AÔB)</strong>?',
        svg: svgAngulo('Bissetriz OP com metades 3x−8° e x+24°', 80, '80°?', { bissetriz: true, bissetrizLabel: 'P', notaT: 'IGUALE AS METADES', nota: '3x−8° = x+24°' }),
        alts: [
          'x = 16° e m(AÔB) = 40°',
          'x = 8° e m(AÔB) = 64°',
          'x = 16° e m(AÔB) = 80°',
          'x = 32° e m(AÔB) = 112°'
        ],
        correta: 2,
        res: '3x − 8° = x + 24° ⇒ 2x = 32° ⇒ x = 16°. Cada metade mede 40°, logo m(AÔB) = 80°.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 60,
        q: 'A bissetriz de um <strong>ângulo obtuso</strong> (entre 90° e 180°) sempre o divide em dois ângulos:',
        alts: ['Retos', 'Obtusos', 'Rasos', 'Agudos'],
        correta: 3,
        res: 'Metade de qualquer número entre 90° e 180° fica entre 45° e 90°, portanto sempre agudo.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 60,
        q: 'Se <strong>OP</strong> é bissetriz de um ângulo reto e <strong>OQ</strong> é bissetriz de AÔP, quanto mede <strong>m(AÔQ)</strong>?',
        alts: ['22,5°', '45°', '15°', '30°'],
        correta: 0,
        res: '90° ÷ 2 = 45°; dividindo novamente ao meio: 45° ÷ 2 = 22,5°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 60,
        q: 'Se <strong>m(AÔP) = 35°</strong> e <strong>m(PÔB) = 40°</strong>, podemos afirmar que OP é bissetriz de AÔB?',
        alts: [
          'Sim, pois 35° + 40° = 75°.',
          'Não, pois as duas partes não têm a mesma medida.',
          'Sim, pois ambos são ângulos agudos.',
          'Depende do comprimento de OP.'
        ],
        correta: 1,
        res: 'A bissetriz exige partes congruentes (iguais); 35° ≠ 40°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 90,
        q: 'Sendo OP bissetriz de AÔB, temos <strong>m(AÔP) = 4x − 15°</strong> e <strong>m(PÔB) = 2x + 21°</strong>. Qual é a medida de <strong>m(AÔB)</strong>?',
        alts: ['57°', '94°', '114°', '120°'],
        correta: 2,
        res: '4x − 15° = 2x + 21° ⇒ 2x = 36° ⇒ x = 18°. Cada metade = 57°; total m(AÔB) = 114°.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 11',
        tempo: 90,
        q: 'As bissetrizes de dois ângulos adjacentes que somam <strong>180°</strong> formam entre si um ângulo de:',
        alts: ['45°', '60°', '120°', '90°'],
        correta: 3,
        res: 'α/2 + β/2 = (α + β)/2 = 180°/2 = 90° (sempre um ângulo reto!).'
      }
    ]
  };

  // =========================================================================
  // 14) GEOMETRIA MÓDULO 12 — CAP 3 — Ângulos congruentes com compasso
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-geo-mod-12'] = {
    titulo: 'Ângulos congruentes com compasso',
    referencia: 'Livro 3 • Mundos conectados • Geometria • Módulo 12',
    moduloAnterior: 'Módulo 11',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 11',
      titulo: 'O Essencial: Bissetriz de um Ângulo',
      mapaSvg: svgMapa(
        'Mapa mental do Módulo 11: Bissetriz de um ângulo',
        'Bissetriz', 'de Ângulo',
        'Definição', 'Divide em 2 partes iguais',
        'Fórmula', 'm(AÔP) = m(AÔB) ÷ 2',
        'Régua e Compasso', 'Arco O, depois arcos M e N',
        'Equações', 'Iguale as duas metades'
      ),
      pontos: [
        '<strong>Bissetriz</strong> é a semirreta interna que parte do vértice e divide o ângulo em duas metades congruentes.',
        '<strong>Equidistância</strong>: todo ponto da bissetriz está à mesma distância dos dois lados do ângulo.',
        '<strong>Com equações</strong>: igualamos as expressões das duas metades para descobrir o valor de x.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 30,
        q: 'A bissetriz divide um ângulo em duas partes:',
        alts: ['Congruentes (de mesma medida).', 'Sempre retas (90°).', 'Sempre obtusas.', 'Uma o dobro da outra.'],
        correta: 0,
        res: 'Por definição, a bissetriz parte o ângulo exatamente ao meio.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 30,
        q: 'Se <strong>m(AÔB) = 120°</strong> e OP é sua bissetriz, quanto mede <strong>m(AÔP)</strong>?',
        alts: ['40°', '60°', '30°', '240°'],
        correta: 1,
        res: '120° ÷ 2 = 60°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 30,
        q: 'Qual instrumento é essencial para construir a bissetriz exata sem usar transferidor?',
        alts: ['Esquadro de 30°', 'Apenas lápis', 'Compasso', 'Balança'],
        correta: 2,
        res: 'O compasso permite traçar arcos de mesma abertura a partir do vértice e dos pontos M e N.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 30,
        q: 'Se cada metade formada pela bissetriz mede <strong>27°</strong>, quanto mede o ângulo inteiro?',
        alts: ['13,5°', '45°', '90°', '54°'],
        correta: 3,
        res: '2 × 27° = 54°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 30,
        q: 'O que significa o símbolo geométrico <strong>≅</strong>?',
        alts: ['Congruente (mesma medida)', 'Perpendicular', 'Paralelo', 'Maior que'],
        correta: 0,
        res: 'Dois ângulos congruentes (AÔB ≅ CÔ\'D) têm exatamente a mesma abertura em graus.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 60,
        q: 'Se OP é bissetriz de AÔB com <strong>m(AÔP) = 2x</strong> e <strong>m(PÔB) = 40°</strong>, qual equação determina <strong>x</strong>?',
        alts: ['2x + 40° = 90°', '2x = 40°', '2x = 80°', 'x = 80°'],
        correta: 1,
        res: 'Igualamos as duas metades: 2x = 40° ⇒ x = 20°.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 60,
        q: 'Um ponto P pertence à bissetriz de um ângulo. A distância de P até um lado é <strong>5 cm</strong>. Qual é a distância até o outro lado?',
        alts: ['10 cm', '2,5 cm', '5 cm', 'Não é possível saber.'],
        correta: 2,
        res: 'Todo ponto da bissetriz é equidistante dos lados do ângulo: também 5 cm.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 11',
        tempo: 60,
        q: 'Se <strong>3x = x + 30°</strong> representa as duas metades de uma bissetriz, quanto mede o ângulo total?',
        alts: ['15°', '45°', '60°', '90°'],
        correta: 3,
        res: '2x = 30° ⇒ x = 15°. Cada metade = 45°; total = 45° + 45° = 90°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 30,
        q: 'Quando dois ângulos <strong>AÔB</strong> e <strong>CÔ\'D</strong> são chamados de <strong>congruentes (≅)</strong>?',
        alts: [
          'Quando têm exatamente a mesma medida em graus.',
          'Quando seus lados têm o mesmo comprimento em centímetros.',
          'Quando somam 180°.',
          'Quando compartilham o mesmo vértice.'
        ],
        correta: 0,
        res: 'AÔB ≅ CÔ\'D ⇔ m(AÔB) = m(CÔ\'D). Congruência é a igualdade de medidas geométricas.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 30,
        q: 'No <strong>transporte de ângulo com compasso</strong>, depois de traçar o mesmo arco de raio <strong>r</strong> no original e no destino, o que transportamos em seguida?',
        svg: svgCompasso('Transporte de ângulo congruente com compasso usando raio r e corda MN', 'TRANSPORTE COM COMPASSO', 'Raio igual (r) + Corda igual (MN) ⇒ Ângulo congruente!'),
        alts: [
          'O comprimento do lado OA.',
          'A abertura (corda) MN entre os cruzamentos do arco com os lados.',
          'A distância entre O e O\'.',
          'A medida em graus com a régua.'
        ],
        correta: 1,
        res: 'Com o raio r igual e a corda MN igual, o cruzamento N\' garante a mesma abertura angular.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 30,
        q: 'Qual caso de <strong>congruência de triângulos</strong> justifica por que o transporte com compasso copia o ângulo com exatidão?',
        alts: ['Caso ALA', 'Caso LAL', 'Caso LLL (três lados correspondentes iguais)', 'Caso AA'],
        correta: 2,
        res: 'Os triângulos OMN e O\'M\'N\' têm os três lados iguais (r, r e corda MN), logo são congruentes pelo caso LLL.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 30,
        q: 'Construímos um ângulo congruente a <strong>35°</strong> e, adjacente a ele, outro congruente a <strong>55°</strong>. Qual ângulo total obtemos?',
        alts: ['80° (agudo)', '100° (obtuso)', '180° (raso)', '90° (reto)'],
        correta: 3,
        res: '35° + 55° = 90° (ângulo reto). Por isso dizemos que 35° e 55° são complementares.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 30,
        q: 'Dois ângulos cuja soma é exatamente <strong>90°</strong> são chamados de:',
        alts: ['Complementares', 'Suplementares', 'Opostos pelo vértice', 'Congruentes'],
        correta: 0,
        res: 'Complementares somam 90°; suplementares somam 180°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 30,
        q: 'Para transportar um ângulo com régua e compasso, é necessário que a régua possua <strong>escala em centímetros</strong>?',
        alts: [
          'Sim, sem centímetros é impossível.',
          'Não — basta régua sem escala para traçar semirretas.',
          'Sim, mas só para ângulos obtusos.',
          'Não, porque não usamos régua nessa construção.'
        ],
        correta: 1,
        res: 'Na geometria clássica, a régua sem escala serve apenas para traçar retas; o compasso copia as medidas.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 60,
        q: 'Se dois ângulos congruentes medem <strong>2x + 10°</strong> e <strong>x + 35°</strong>, qual é a medida de cada ângulo?',
        alts: ['25°', '50°', '60°', '70°'],
        correta: 2,
        res: '2x + 10° = x + 35° ⇒ x = 25°. Substituindo: 25° + 35° = 60° (e 2·25° + 10° = 60°).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 60,
        q: 'Se um estudante usar <strong>raios diferentes</strong> no arco original e no arco destino ao tentar copiar um ângulo:',
        alts: [
          'O ângulo copiado continua igual.',
          'A cópia fica automaticamente dobrada.',
          'O ângulo copiado vira raso.',
          'A corda MN não corresponderá mais à mesma abertura angular (erro na cópia).'
        ],
        correta: 3,
        res: 'A garantia LLL exige que os dois lados do triângulo isósceles tenham exatamente o mesmo raio r.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 60,
        q: 'Transportando um ângulo de <strong>42°</strong> <strong>três vezes</strong> de forma adjacente, qual ângulo total formamos?',
        alts: ['126° (obtuso)', '84° (agudo)', '136° (obtuso)', '180° (raso)'],
        correta: 0,
        res: '3 × 42° = 126°, que é obtuso (entre 90° e 180°).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 60,
        q: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>28°</strong>?',
        alts: ['152°', '62°', '72°', '52°'],
        correta: 1,
        res: 'Complemento = 90° − 28° = 62°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 90,
        q: 'Transportamos um ângulo <strong>α = 75°</strong> e, depois, construímos sua <strong>diferença</strong> com um ângulo <strong>β = 30°</strong>. Que ângulo resulta?',
        alts: ['105° (obtuso)', '35° (agudo)', '45° (agudo)', '60° (agudo)'],
        correta: 2,
        res: 'Diferença angular: 75° − 30° = 45° (agudo).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 12',
        tempo: 90,
        q: 'Um ângulo de <strong>180°</strong> foi formado copiando-se <strong>5 vezes</strong> o mesmo ângulo <strong>θ</strong> de forma adjacente. Quanto mede <strong>θ</strong>?',
        alts: ['30°', '45°', '40°', '36°'],
        correta: 3,
        res: '5 · θ = 180° ⇒ θ = 180° ÷ 5 = 36°.'
      }
    ]
  };

  // =========================================================================
  // 15) GEOMETRIA MÓDULO 13 — CAP 3 — Ângulos adjacentes, consecutivos e OPV
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l03-geo-mod-13'] = {
    titulo: 'Ângulos adjacentes, consecutivos e OPV',
    referencia: 'Livro 3 • Mundos conectados • Geometria • Módulo 13',
    moduloAnterior: 'Módulo 12',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 12',
      titulo: 'O Essencial: Ângulos Congruentes com Compasso',
      mapaSvg: svgMapa(
        'Mapa mental do Módulo 12: Ângulos congruentes com compasso',
        'Ângulos', 'Congruentes',
        'Congruência (≅)', 'Mesma medida em graus',
        'Passo 1: Arco r', 'Igual no original e destino',
        'Passo 2: Corda MN', 'Copia a abertura exata',
        'Justificativa', 'Triângulos iguais (LLL)'
      ),
      pontos: [
        '<strong>Ângulos congruentes (≅)</strong> possuem exatamente a mesma medida em graus.',
        '<strong>Transporte com compasso</strong>: mantenha o mesmo raio <strong>r</strong> e copie a corda <strong>MN</strong> (caso LLL).',
        '<strong>Complementares</strong>: dois ângulos cuja soma resulta em <strong>90°</strong> (ex.: 35° + 55°).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 30,
        q: 'Dois ângulos são <strong>congruentes</strong> quando:',
        alts: [
          'Têm a mesma medida em graus.',
          'Somam 90°.',
          'Somam 180°.',
          'Têm lados paralelos apenas.'
        ],
        correta: 0,
        res: 'A congruência geométrica corresponde à igualdade das medidas angulares.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 30,
        q: 'Qual é a medida de dois ângulos que são <strong>complementares</strong> e somados?',
        alts: ['180°', '90°', '360°', '45°'],
        correta: 1,
        res: 'Por definição, ângulos complementares somam 90°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 30,
        q: 'Qual é o <strong>complemento</strong> de um ângulo de <strong>35°</strong>?',
        alts: ['45°', '145°', '55°', '65°'],
        correta: 2,
        res: '90° − 35° = 55°.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 30,
        q: 'No transporte de ângulo com compasso, após manter o mesmo raio <strong>r</strong>, usamos a mesma <strong>corda MN</strong> graças ao caso:',
        alts: ['LAL', 'ALA', 'AA', 'LLL'],
        correta: 3,
        res: 'Os três lados correspondentes iguais garantem triângulos congruentes (LLL).'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 30,
        q: 'Qual é o <strong>suplemento</strong> de um ângulo de <strong>70°</strong> (quanto falta para 180°)?',
        alts: ['110°', '20°', '120°', '100°'],
        correta: 0,
        res: '180° − 70° = 110°.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 60,
        q: 'Se dois ângulos congruentes somam <strong>180°</strong>, quanto mede cada um deles?',
        alts: ['45°', '90°', '60°', '180°'],
        correta: 1,
        res: 'x + x = 180° ⇒ 2x = 180° ⇒ x = 90°.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 60,
        q: 'Dois ângulos sobre uma reta formam meia volta. Podemos dizer que sua soma é:',
        alts: ['90° (complementares)', '360° (volta completa)', '180° (suplementares)', 'Depende do vértice'],
        correta: 2,
        res: 'Sobre uma mesma reta, dois ângulos adjacentes formam um ângulo raso (180° — suplementares).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo Mód. 12',
        tempo: 60,
        q: 'Se <strong>3x + 16°</strong> e <strong>5x − 20°</strong> são congruentes, qual é o valor de <strong>x</strong>?',
        alts: ['12°', '16°', '20°', '18°'],
        correta: 3,
        res: '5x − 20° = 3x + 16° ⇒ 2x = 36° ⇒ x = 18°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 30,
        q: 'Qual é a diferença fundamental entre ângulos <strong>consecutivos</strong> e ângulos <strong>adjacentes</strong>?',
        alts: [
          'Adjacentes têm mesmo vértice e lado comum, e não têm pontos internos em comum.',
          'Adjacentes sempre somam 90°.',
          'Consecutivos nunca podem compartilhar lados.',
          'Não existe diferença: são sempre sinônimos.'
        ],
        correta: 0,
        res: 'Todo par adjacente é consecutivo, mas consecutivos podem ter sobreposição interna — adjacentes nunca têm!'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 30,
        q: 'Observe o cruzamento de duas retas concorrentes. Os ângulos verdes <strong>α</strong> e <strong>γ</strong> são <strong>opostos pelo vértice (OPV)</strong>, logo são:',
        svg: svgRetasOPV('Duas retas concorrentes com ângulos OPV α e γ (verdes) e β e δ (roxos)', 40, 'γ', 'α', 'β', 'δ'),
        alts: ['Sempre complementares.', 'Sempre congruentes (α = γ).', 'Sempre retos.', 'Sempre diferentes.'],
        correta: 1,
        res: 'Ângulos OPV são sempre congruentes: α = γ e β = δ.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 30,
        q: 'Em duas retas concorrentes, qual é a soma de um ângulo <strong>α</strong> com o seu ângulo <strong>adjacente β</strong>?',
        alts: ['90°', '360°', '180°', 'Depende da inclinação.'],
        correta: 2,
        res: 'Um par adjacente sobre uma reta forma um ângulo raso: α + β = 180° (suplementares).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 30,
        q: 'Se duas retas se cruzam formando um ângulo de <strong>65°</strong>, quanto medem os <strong>outros três</strong> ângulos?',
        alts: ['65°, 65° e 65°', '115°, 115° e 115°', '25°, 65° e 25°', '65°, 115° e 115°'],
        correta: 3,
        res: 'O OPV mede 65°; cada adjacente suplementar mede 180° − 65° = 115°.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 30,
        q: 'Qual afirmação está <strong>correta</strong>?',
        alts: [
          'Todo par de ângulos adjacentes é consecutivo.',
          'Todo par de ângulos consecutivos é adjacente.',
          'Dois ângulos OPV nunca podem medir 90°.',
          'A soma dos 4 ângulos em retas concorrentes é 180°.'
        ],
        correta: 0,
        res: 'Adjacentes são consecutivos sem sobreposição interna. Nem todo consecutivo é adjacente.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 30,
        q: 'Como provamos rapidamente que dois ângulos OPV (<strong>α</strong> e <strong>γ</strong>) são sempre iguais?',
        alts: [
          'Medindo com régua graduada.',
          'Porque α + β = 180° e γ + β = 180°, logo α = γ.',
          'Porque todos os ângulos de retas são retos.',
          'Porque α + γ = 90°.'
        ],
        correta: 1,
        res: 'Ambos têm o mesmo suplemento (β); portanto α = 180° − β = γ.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 60,
        q: 'Duas retas se cruzam formando ângulos OPV de medidas <strong>5x − 20°</strong> e <strong>3x + 16°</strong>. Quais são as medidas dos <strong>quatro ângulos</strong>?',
        svg: svgRetasOPV('Retas concorrentes com ângulos OPV 5x−20° e 3x+16°', 38, '5x−20°', '3x+16°', '?', '?'),
        alts: [
          '50°, 130°, 50° e 130°',
          '80°, 100°, 80° e 100°',
          '70°, 110°, 70° e 110°',
          '60°, 120°, 60° e 120°'
        ],
        correta: 2,
        res: '5x − 20° = 3x + 16° ⇒ 2x = 36° ⇒ x = 18°. Primeiro par: 3(18°) + 16° = 70°; suplementar: 110°.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 60,
        q: 'Dois ângulos adjacentes sobre uma mesma reta medem <strong>2x + 10°</strong> e <strong>3x + 20°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '25°', '36°', '30°'],
        correta: 3,
        res: '2x + 10° + 3x + 20° = 180° ⇒ 5x + 30° = 180° ⇒ 5x = 150° ⇒ x = 30°.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 60,
        q: 'Se dois ângulos OPV são <strong>suplementares entre si</strong> (somam 180°), então as duas retas concorrentes são:',
        alts: ['Perpendiculares (quatro ângulos de 90°).', 'Paralelas.', 'Coincidentes.', 'Formam ângulos de 60° e 120°.'],
        correta: 0,
        res: 'Como α = γ e α + γ = 180°, temos 2α = 180° ⇒ α = 90° (retas perpendiculares).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 60,
        q: 'Um aluno olha para duas retas concorrentes e soma <strong>todos os 4 ângulos</strong> formados ao redor do vértice. O resultado é sempre:',
        alts: ['180°', '360°', '270°', '90°'],
        correta: 1,
        res: 'Os 4 ângulos formam uma volta completa ao redor do ponto de interseção: 360°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 90,
        q: 'Dois ângulos OPV medem <strong>6x − 25°</strong> e <strong>4x + 15°</strong>. Qual é a medida do ângulo <strong>suplementar adjacente</strong> a eles?',
        alts: ['95°', '75°', '85°', '105°'],
        correta: 2,
        res: '6x − 25° = 4x + 15° ⇒ 2x = 40° ⇒ x = 20°. Par OPV = 4(20°) + 15° = 95°. Adjacente = 180° − 95° = 85°.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo Mód. 13',
        tempo: 90,
        q: 'Em um cruzamento de retas, um ângulo agudo é a <strong>metade</strong> do seu ângulo adjacente obtuso. Quais são os 4 ângulos formados?',
        alts: [
          '45°, 135°, 45° e 135°',
          '30°, 150°, 30° e 150°',
          '50°, 130°, 50° e 130°',
          '60°, 120°, 60° e 120°'
        ],
        correta: 3,
        res: 'x + 2x = 180° ⇒ 3x = 180° ⇒ x = 60° e 2x = 120°.'
      }
    ]
  };

})();
