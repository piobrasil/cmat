/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 6 • Cenários de transformação • Matemática (Cap. 18–20) e Geometria (Cap. 7)
   21 módulos (4 openers + 17 continuações) • 388 questões
   ATENÇÃO: PDFs do Livro 6 ainda não recebidos — TODAS as questões estão
            marcadas com origem: 'provisoria_sem_pdf' (baseadas nos HTMLs reais).
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('provisoria_sem_pdf'), origemLabel, tempo (30|60|90),
              q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function svgMapa(c1, c2, aria, b1, b2, b3, b4) {
    function card(x, y, h, bg, bd, tc, b) {
      return '<rect x="' + x + '" y="' + y + '" width="212" height="' + h + '" rx="12" fill="' + bg + '" stroke="' + bd + '" stroke-width="2"/>' +
        '<text x="' + (x + 106) + '" y="' + (y + 25) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="' + tc + '">' + esc(b[0]) + '</text>' +
        '<text x="' + (x + 106) + '" y="' + (y + 47) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="600" fill="#1E293B">' + esc(b[1]) + '</text>' +
        '<text x="' + (x + 106) + '" y="' + (y + 67) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="' + tc + '">' + esc(b[2]) + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' +
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
        '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">' + esc(c1) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="700" fill="#DBEAFE">' + esc(c2) + '</text>' +
      card(26, 24, 84, '#EFF6FF', '#3B82F6', '#1D4ED8', b1) +
      card(26, 168, 86, '#F5F3FF', '#8B5CF6', '#6D28D9', b2) +
      card(622, 24, 84, '#ECFDF5', '#10B981', '#047857', b3) +
      card(622, 168, 86, '#FFFBEB', '#F59E0B', '#B45309', b4) +
      WM_MAPA +
    '</svg>';
  }

  function svgShell(inner, aria) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      inner + WM_Q + '</svg>';
  }

  function svgBloco(comp, larg, alt, tag, aria) {
    return svgShell(
      '<polygon points="90,56 205,56 250,32 135,32" fill="#bfdbfe" stroke="#1e40af" stroke-width="1.8"/>' +
      '<polygon points="90,56 205,56 205,108 90,108" fill="#60a5fa" stroke="#1e40af" stroke-width="1.8"/>' +
      '<polygon points="205,56 250,32 250,84 205,108" fill="#3b82f6" stroke="#1e40af" stroke-width="1.8"/>' +
      '<text x="148" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(comp) + '</text>' +
      '<text x="236" y="108" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">' + esc(larg) + '</text>' +
      '<text x="80" y="86" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(alt) + '</text>' +
      '<rect x="278" y="50" width="124" height="40" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>' +
      '<text x="340" y="74" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">' + esc(tag) + '</text>',
      aria
    );
  }

  function svgCubo(aresta, aria) {
    return svgShell(
      '<polygon points="150,48 220,48 254,26 184,26" fill="#ddd6fe" stroke="#5b21b6" stroke-width="1.8"/>' +
      '<polygon points="150,48 220,48 220,108 150,108" fill="#a78bfa" stroke="#5b21b6" stroke-width="1.8"/>' +
      '<polygon points="220,48 254,26 254,86 220,108" fill="#7c3aed" stroke="#5b21b6" stroke-width="1.8"/>' +
      '<text x="185" y="126" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#4c1d95">a = ' + esc(aresta) + '</text>' +
      '<text x="136" y="82" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#5b21b6">' + esc(aresta) + '</text>',
      aria
    );
  }

  function svgUrna(bolas, aria) {
    var inner = '<path d="M 110 34 L 110 112 Q 110 120 122 120 L 298 120 Q 310 120 310 112 L 310 34" fill="#fff" stroke="#334155" stroke-width="2.5"/>' +
      '<ellipse cx="210" cy="34" rx="100" ry="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>';
    var n = bolas.length;
    var step = Math.min(34, 160 / Math.max(1, n));
    var startX = 210 - ((n - 1) * step) / 2;
    for (var i = 0; i < n; i++) {
      var cx = startX + i * step;
      var cy = (i % 2 === 0) ? 94 : 68;
      inner += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy + '" r="14" fill="' + bolas[i].c + '" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (cy + 4) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#fff">' + esc(bolas[i].t) + '</text>';
    }
    return svgShell(inner, aria);
  }

  function svgRoleta(setores, aria) {
    var cx = 150, cy = 72, r = 56;
    var n = setores.length;
    var inner = '';
    for (var i = 0; i < n; i++) {
      var a1 = (i * 2 * Math.PI) / n - Math.PI / 2;
      var a2 = ((i + 1) * 2 * Math.PI) / n - Math.PI / 2;
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      var am = (a1 + a2) / 2;
      var tx = cx + (r * 0.65) * Math.cos(am), ty = cy + (r * 0.65) * Math.sin(am) + 4;
      inner += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + setores[i].c + '" stroke="#fff" stroke-width="1.6"/>' +
        '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="800" fill="#fff">' + esc(setores[i].t) + '</text>';
    }
    inner += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#0f172a"/>' +
      '<polygon points="' + cx + ',12 ' + (cx - 6) + ',2 ' + (cx + 6) + ',2" fill="#dc2626"/>' +
      '<text x="242" y="54" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">Roleta (' + n + ' setores iguais)</text>' +
      '<text x="242" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#2563EB">■ Az = Azul (3)</text>' +
      '<text x="242" y="94" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#059669">■ Vd = Verde (2)</text>' +
      '<text x="242" y="112" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#B45309">■ Am = Amarelo (3)</text>';
    return svgShell(inner, aria);
  }

  function svgSetores(fatias, titulo, aria) {
    var cx = 128, cy = 76, r = 52;
    var acc = 0;
    var inner = '<text x="210" y="18" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    for (var i = 0; i < fatias.length; i++) {
      var f = fatias[i];
      var a1 = (acc / 100) * 2 * Math.PI - Math.PI / 2;
      acc += f.p;
      var a2 = (acc / 100) * 2 * Math.PI - Math.PI / 2;
      var large = f.p > 50 ? 1 : 0;
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      inner += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + f.c + '" stroke="#fff" stroke-width="1.8"/>';
      var ly = 44 + i * 22;
      inner += '<rect x="214" y="' + (ly - 10) + '" width="12" height="12" rx="3" fill="' + f.c + '"/>' +
        '<text x="234" y="' + ly + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">' + esc(f.l) + ' — ' + f.p + '%</text>';
    }
    return svgShell(inner, aria);
  }

  function svgBarras(dados, titulo, yZero, aria) {
    var maxV = 0;
    for (var i = 0; i < dados.length; i++) if (dados[i].v > maxV) maxV = dados[i].v;
    var baseY = 110, topY = 34, hMax = baseY - topY;
    var inner = '<text x="210" y="19" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<line x1="48" y1="' + topY + '" x2="48" y2="' + baseY + '" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="48" y1="' + baseY + '" x2="386" y2="' + baseY + '" stroke="#334155" stroke-width="1.8"/>';
    if (yZero) {
      inner += '<text x="42" y="' + (baseY + 4) + '" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#64748b">0</text>';
    }
    var n = dados.length;
    var slot = 310 / n;
    var bw = Math.min(44, slot * 0.56);
    var cores = ['#2563EB', '#10B981', '#7C3AED', '#F59E0B', '#DC2626'];
    for (var j = 0; j < n; j++) {
      var d = dados[j];
      var bh = (d.v / Math.max(1, maxV)) * (hMax - 6);
      var bx = 62 + j * slot + (slot - bw) / 2;
      var by = baseY - bh;
      inner += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + cores[j % cores.length] + '"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">' + d.v + '</text>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (baseY + 14) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#334155">' + esc(d.l) + '</text>';
    }
    return svgShell(inner, aria);
  }

  function svgLinhas(pts, titulo, aria) {
    var minV = pts[0].v, maxV = pts[0].v;
    for (var i = 1; i < pts.length; i++) {
      if (pts[i].v < minV) minV = pts[i].v;
      if (pts[i].v > maxV) maxV = pts[i].v;
    }
    var lo = Math.floor(minV - 2), hi = Math.ceil(maxV + 2);
    var baseY = 108, topY = 34, x0 = 56, x1 = 368;
    var poly = [], dots = '';
    for (var j = 0; j < pts.length; j++) {
      var x = x0 + (j * (x1 - x0)) / Math.max(1, pts.length - 1);
      var y = baseY - ((pts[j].v - lo) / Math.max(1, hi - lo)) * (baseY - topY);
      poly.push(x.toFixed(1) + ',' + y.toFixed(1));
      dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="#1D4ED8" stroke="#fff" stroke-width="1.5"/>' +
        '<text x="' + x.toFixed(1) + '" y="' + (y - 9).toFixed(1) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">' + pts[j].v + '</text>' +
        '<text x="' + x.toFixed(1) + '" y="' + (baseY + 14) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#334155">' + esc(pts[j].l) + '</text>';
    }
    return svgShell(
      '<text x="210" y="19" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<line x1="46" y1="' + topY + '" x2="46" y2="' + baseY + '" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="46" y1="' + baseY + '" x2="386" y2="' + baseY + '" stroke="#334155" stroke-width="1.8"/>' +
      '<polyline fill="none" stroke="#2563EB" stroke-width="2.6" points="' + poly.join(' ') + '"/>' +
      dots,
      aria
    );
  }

  function svgDadosCards(titulo, vals, sub, aria) {
    var n = vals.length;
    var gap = 8;
    var totalW = 368;
    var cw = Math.min(62, (totalW - gap * (n - 1)) / n);
    var startX = 210 - (n * cw + (n - 1) * gap) / 2;
    var inner = '<text x="210" y="24" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    for (var i = 0; i < n; i++) {
      var x = startX + i * (cw + gap);
      inner += '<rect x="' + x.toFixed(1) + '" y="42" width="' + cw.toFixed(1) + '" height="54" rx="9" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.6"/>' +
        '<text x="' + (x + cw / 2).toFixed(1) + '" y="76" text-anchor="middle" font-family="ui-monospace,monospace" font-size="18" font-weight="900" fill="#1e3a8a">' + esc(vals[i]) + '</text>';
    }
    inner += '<text x="210" y="118" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#475569">' + esc(sub) + '</text>';
    return svgShell(inner, aria);
  }

  function svgTabelaFreq(titulo, rows, aria) {
    var inner = '<text x="210" y="20" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<rect x="52" y="28" width="316" height="22" rx="4" fill="#1d4ed8"/>' +
      '<text x="120" y="43" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#fff">Categoria</text>' +
      '<text x="240" y="43" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#fff">Freq. Abs.</text>' +
      '<text x="326" y="43" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#fff">Freq. Rel.</text>';
    for (var i = 0; i < rows.length; i++) {
      var y = 50 + i * 19;
      inner += '<rect x="52" y="' + y + '" width="316" height="19" fill="' + (i % 2 === 0 ? '#fff' : '#f1f5f9') + '" stroke="#cbd5e1" stroke-width="0.8"/>' +
        '<text x="120" y="' + (y + 13) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#1e293b">' + esc(rows[i][0]) + '</text>' +
        '<text x="240" y="' + (y + 13) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">' + esc(rows[i][1]) + '</text>' +
        '<text x="326" y="' + (y + 13) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">' + esc(rows[i][2]) + '</text>';
    }
    return svgShell(inner, aria);
  }

  function svgPoligono(lados, label, sub, aria) {
    var cx = 136, cy = 72, r = 50;
    var pts = [];
    for (var i = 0; i < lados; i++) {
      var a = (i * 2 * Math.PI) / lados - Math.PI / 2;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return svgShell(
      '<polygon points="' + pts.join(' ') + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<text x="228" y="64" font-family="-apple-system,Segoe UI,sans-serif" font-size="15" font-weight="900" fill="#1e3a8a">' + esc(label) + '</text>' +
      '<text x="228" y="88" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#475569">' + esc(sub) + '</text>',
      aria
    );
  }

  function svgTrapezio(tipo, baseM, basem, angL, angR, aria) {
    return svgShell(
      '<polygon points="90,108 300,108 250,36 140,36" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/>' +
      '<line x1="126" y1="68" x2="108" y2="76" stroke="#b45309" stroke-width="2"/>' +
      '<line x1="264" y1="68" x2="282" y2="76" stroke="#b45309" stroke-width="2"/>' +
      '<text x="195" y="28" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#92400e">' + esc(basem) + ' (paralela)</text>' +
      '<text x="195" y="126" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#92400e">' + esc(baseM) + ' (paralela)</text>' +
      '<text x="116" y="100" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#b45309">' + esc(angL) + '</text>' +
      '<text x="276" y="100" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#b45309">' + esc(angR) + '</text>',
      aria
    );
  }

  function svgCirc(raioLabel, extra, aria) {
    return svgShell(
      '<circle cx="136" cy="72" r="48" fill="#ecfdf5" stroke="#059669" stroke-width="2.6"/>' +
      '<circle cx="136" cy="72" r="3.5" fill="#0f172a"/>' +
      '<line x1="136" y1="72" x2="184" y2="72" stroke="#047857" stroke-width="2.2"/>' +
      '<text x="160" y="64" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#065f46">r</text>' +
      '<text x="224" y="64" font-family="-apple-system,Segoe UI,sans-serif" font-size="15" font-weight="900" fill="#065f46">' + esc(raioLabel) + '</text>' +
      '<text x="224" y="88" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#334155">' + esc(extra) + '</text>',
      aria
    );
  }

  function svgConcentricas(r1, r2, label, aria) {
    return svgShell(
      '<circle cx="136" cy="72" r="50" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.2"/>' +
      '<circle cx="136" cy="72" r="30" fill="#fff" stroke="#2563eb" stroke-width="2.2"/>' +
      '<circle cx="136" cy="72" r="3.2" fill="#0f172a"/>' +
      '<line x1="136" y1="72" x2="166" y2="72" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="136" y1="72" x2="136" y2="22" stroke="#6d28d9" stroke-width="2"/>' +
      '<text x="222" y="64" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#4c1d95">Concêntricas (mesmo O)</text>' +
      '<text x="222" y="88" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#334155">' + esc(label) + '</text>',
      aria
    );
  }

  // =========================================================================
  // 1. 7ef-l06-mod-126-127 (OPENER) — Volume de blocos retangulares
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-126-127'] = {
    titulo: 'Volume de blocos retangulares',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 126 e 127',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 30,
        q: 'O que mede o <strong>volume</strong> de um bloco retangular?',
        alts: [
          'A soma dos comprimentos de todas as arestas.',
          'A área de apenas uma de suas faces.',
          'O espaço ocupado por ele em unidades cúbicas.',
          'O contorno da sua base em centímetros lineares.'
        ],
        correta: 2,
        res: 'Volume mede o espaço tridimensional ocupado por um sólido, expresso em unidades cúbicas (m³, dm³, cm³).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 30,
        q: 'Para calcular o volume de um <strong>paralelepípedo reto-retângulo</strong> com dimensões <em>a</em>, <em>b</em> e <em>c</em>, usamos:',
        alts: [
          'V = a · b · c',
          'V = 2 · (a + b + c)',
          'V = a + b + c',
          'V = a · b + c'
        ],
        correta: 0,
        res: 'Multiplicamos comprimento, largura e altura (todas na mesma unidade): V = a · b · c.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 30,
        q: 'Qual é a unidade de medida adequada para expressar o <strong>volume de uma caixa de sapatos</strong>?',
        alts: [
          'Quilômetro (km)',
          'Centímetro (cm)',
          'Centímetro quadrado (cm²)',
          'Centímetro cúbico (cm³)'
        ],
        correta: 3,
        res: 'Volume exige unidade cúbica. Para uma caixa de sapatos, cm³ (ou dm³) é a escolha adequada.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 30,
        q: 'No sistema métrico, ao passar de uma unidade de volume para a vizinha <strong>imediatamente menor</strong> (ex.: de m³ para dm³), devemos:',
        alts: [
          'Multiplicar por 10.',
          'Multiplicar por 1 000.',
          'Multiplicar por 100.',
          'Dividir por 1 000.'
        ],
        correta: 1,
        res: 'Em unidades cúbicas (3 dimensões), cada degrau vale 10³ = 1 000. Para unidade menor, multiplicamos por 1 000.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 30,
        q: 'Observe o bloco retangular da figura. Qual é o seu volume?',
        svg: svgBloco('5 cm', '4 cm', '4 cm', 'Volume = ?', 'Bloco retangular de dimensões 5 cm, 4 cm e 4 cm'),
        alts: [
          '80 cm³',
          '40 cm³',
          '60 cm³',
          '14 cm³'
        ],
        correta: 0,
        res: 'V = comprimento × largura × altura = 5 × 4 × 4 = 80 cm³.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 30,
        q: 'Qual é o volume de um <strong>cubo</strong> cuja aresta mede <strong>3 cm</strong>?',
        svg: svgCubo('3 cm', 'Cubo de aresta 3 cm'),
        alts: [
          '9 cm³',
          '12 cm³',
          '27 cm³',
          '18 cm³'
        ],
        correta: 2,
        res: 'No cubo, V = a³ = 3 × 3 × 3 = 27 cm³.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 60,
        q: 'Um bloco retangular tem base quadrada de lado <em>L</em> e altura <em>h</em>. Outra forma correta de escrever seu volume é:',
        alts: [
          'Perímetro da base vezes a altura (4L · h).',
          'Área da base vezes a altura (L² · h).',
          'Soma de todas as arestas (8L + 4h).',
          'Metade da área da base vezes a altura.'
        ],
        correta: 1,
        res: 'Para qualquer bloco retangular, V = (área da base) × altura. Como a base é quadrada, A_base = L² e V = L² · h.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 60,
        q: 'Quantos cubinhos de <strong>1 dm³</strong> cabem exatamente dentro de um cubo de <strong>1 m³</strong>?',
        alts: [
          '10 cubinhos',
          '100 cubinhos',
          '10 000 cubinhos',
          '1 000 cubinhos'
        ],
        correta: 3,
        res: 'Como 1 m = 10 dm, cabem 10 × 10 × 10 = 1 000 cubinhos de 1 dm³ em 1 m³.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 60,
        q: 'Uma caixa tem <strong>60 cm</strong> de comprimento, <strong>20 cm</strong> de largura e <strong>30 cm</strong> de altura. Seu volume em <strong>cm³</strong> é:',
        alts: [
          '1 100 cm³',
          '3 600 cm³',
          '60 000 cm³',
          '36 000 cm³'
        ],
        correta: 3,
        res: 'V = 60 × 20 × 30 = 1 200 × 30 = 36 000 cm³.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 60,
        q: 'Converta <strong>2,5 m³</strong> para <strong>dm³</strong>:',
        alts: [
          '25 dm³',
          '2 500 dm³',
          '250 dm³',
          '25 000 dm³'
        ],
        correta: 1,
        res: 'Cada m³ equivale a 1 000 dm³. Logo, 2,5 × 1 000 = 2 500 dm³.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 90,
        q: 'Se um estudante multiplica <strong>2 m × 50 cm × 30 cm</strong> diretamente e responde “3 000”, qual foi o erro cometido?',
        alts: [
          'Ele deveria somar as medidas em vez de multiplicar.',
          'Ele esqueceu de dividir o produto por 3.',
          'Ele não converteu todas as dimensões para a mesma unidade linear antes de multiplicar.',
          'Não existe volume para blocos com dimensões em metros e centímetros.'
        ],
        correta: 2,
        res: 'Para calcular volume corretamente, todas as arestas precisam estar na mesma unidade: 200 cm × 50 cm × 30 cm = 300 000 cm³ (= 0,3 m³).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 126–127',
        tempo: 90,
        q: 'Um bloco retangular tem volume de <strong>120 cm³</strong>, comprimento <strong>6 cm</strong> e largura <strong>5 cm</strong>. Qual é a sua altura?',
        alts: [
          '4 cm',
          '3 cm',
          '5 cm',
          '6 cm'
        ],
        correta: 0,
        res: 'V = a · b · c ⇒ 120 = 6 · 5 · h ⇒ 120 = 30h ⇒ h = 120 ÷ 30 = 4 cm.'
      }
    ]
  };

  // =========================================================================
  // 2. 7ef-l06-mod-128-129  — Situações-problema envolvendo volume
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-128-129'] = {
    titulo: 'Situações-problema envolvendo volume',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 128 e 129',
    moduloAnterior: 'Volume de blocos retangulares',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 126 e 127',
      titulo: 'O Essencial: Volume de Blocos Retangulares',
      mapaSvg: svgMapa('Volume', 'Blocos retangulares', 'Mapa mental dos Módulos 126 e 127: Volume de blocos retangulares', ['1. CONCEITO', 'Espaço ocupado no 3D', 'Unidade cúbica: m³, dm³, cm³'], ['2. FÓRMULAS', 'Paralelepípedo: V = a · b · c', 'Cubo: V = a³'], ['3. CONVERSÃO', 'Cada degrau vale 1 000', '1 m³ = 1 000 dm³'], ['4. CUIDADO CHAVE', 'Mesma unidade antes', 'de multiplicar as arestas!']),
      pontos: [
        'O <strong>volume</strong> mede o espaço ocupado por um sólido em unidades cúbicas (<strong>m³, dm³, cm³</strong>).',
        'No paralelepípedo, <strong>V = a · b · c</strong>; no cubo de aresta <em>a</em>, <strong>V = a³</strong>.',
        'Nas unidades cúbicas, cada degrau multiplica ou divide por <strong>1 000</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 30,
        q: 'Qual expressão representa o volume de um <strong>cubo</strong> de aresta <em>a</em>?',
        alts: [
          '3 · a',
          'a²',
          '6 · a²',
          'a³'
        ],
        correta: 3,
        res: 'O cubo tem comprimento, largura e altura iguais a a, logo V = a · a · a = a³.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 30,
        q: 'Qual das unidades abaixo mede <strong>volume</strong>?',
        alts: [
          'm³',
          'm²',
          'm',
          'km/h'
        ],
        correta: 0,
        res: 'Apenas o metro cúbico (m³) tem três dimensões e mede volume.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 30,
        q: 'Antes de multiplicar comprimento, largura e altura de uma caixa, é obrigatório:',
        alts: [
          'Arredondar cada medida para o maior inteiro.',
          'Trocar metros por centímetros quadrados.',
          'Colocar todas as dimensões na mesma unidade de comprimento.',
          'Somar as duas menores dimensões.'
        ],
        correta: 2,
        res: 'Dimensões em unidades diferentes não podem ser multiplicadas diretamente sem conversão.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 30,
        q: 'Um bloco retangular mede <strong>4 cm × 3 cm × 2 cm</strong>. Seu volume é:',
        alts: [
          '9 cm³',
          '18 cm³',
          '24 cm³',
          '36 cm³'
        ],
        correta: 2,
        res: 'V = 4 × 3 × 2 = 24 cm³.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 30,
        q: 'Ao converter <strong>3 000 cm³</strong> para <strong>dm³</strong>, obtemos:',
        alts: [
          '3 dm³',
          '30 dm³',
          '300 dm³',
          '3 000 000 dm³'
        ],
        correta: 0,
        res: 'Subindo um degrau (cm³ → dm³), dividimos por 1 000: 3 000 ÷ 1 000 = 3 dm³.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 60,
        q: 'Quantos cubos de <strong>1 cm³</strong> formam uma camada com <strong>4 fileiras de 5 cubinhos</strong>?',
        alts: [
          '9 cubinhos',
          '100 cubinhos',
          '40 cubinhos',
          '20 cubinhos'
        ],
        correta: 3,
        res: 'Uma única camada equivale à área da base: 4 × 5 = 20 cubinhos de 1 cm³.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 60,
        q: 'Se um paralelepípedo tem base de área <strong>25 cm²</strong> e altura <strong>1 cm</strong>, seu volume é:',
        alts: [
          '25 cm',
          '25 cm³',
          '25 cm²',
          '50 cm³'
        ],
        correta: 1,
        res: 'V = Área da base × altura = 25 cm² × 1 cm = 25 cm³.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 126–127',
        tempo: 60,
        q: 'Um cubo de aresta <strong>4 dm</strong> tem volume igual a:',
        alts: [
          '16 dm³',
          '64 dm³',
          '48 dm³',
          '32 dm³'
        ],
        correta: 1,
        res: 'V = 4³ = 4 × 4 × 4 = 64 dm³.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 30,
        q: 'Quando <strong>dobramos</strong> as três arestas (comprimento, largura e altura) de um bloco retangular, o seu volume:',
        alts: [
          'Fica 8 vezes maior (multiplica por 2³ = 8).',
          'Dobra (multiplica por 2).',
          'Quadruplica (multiplica por 4).',
          'Fica igual ao original.'
        ],
        correta: 0,
        res: 'Se a, b e c viram 2a, 2b e 2c, o novo volume é (2a)(2b)(2c) = 8abc — 8 vezes o original!'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 30,
        q: 'Para encontrar o volume de um sólido formado por <strong>dois blocos retangulares unidos</strong> sem sobreposição, devemos:',
        alts: [
          'Calcular a média entre os dois volumes.',
          'Subtrair o menor volume do maior.',
          'Multiplicar os dois volumes.',
          'Somar o volume de cada bloco separado.'
        ],
        correta: 3,
        res: 'Volumes compostos sem sobreposição são obtidos decompondo a figura em blocos e somando os volumes.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 30,
        q: 'Em uma pilha de caixas cúbicas idênticas, se há <strong>2 camadas</strong> e cada camada tem <strong>6 caixas</strong>, quantas caixas há no total?',
        alts: [
          '8 caixas',
          '12 caixas',
          '18 caixas',
          '36 caixas'
        ],
        correta: 1,
        res: 'Total = (caixas por camada) × (número de camadas) = 6 × 2 = 12 caixas.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 30,
        q: 'Para saber se um conjunto de caixas menores cabe dentro de uma caixa maior (sem sobrar nem cortar), é útil verificar:',
        alts: [
          'Quantas caixas cabem ao longo do comprimento, da largura e da altura.',
          'Apenas a cor das caixas.',
          'Apenas o peso da caixa maior.',
          'A soma dos perímetros das faces.'
        ],
        correta: 0,
        res: 'No empilhamento real, dividimos cada dimensão da caixa grande pela dimensão correspondente da menor.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 30,
        q: 'Uma sala em formato de bloco retangular tem base de <strong>18 m²</strong> e altura de <strong>3 m</strong>. Qual é o volume de ar dessa sala?',
        alts: [
          '21 m³',
          '36 m³',
          '54 m³',
          '72 m³'
        ],
        correta: 2,
        res: 'V = área da base × altura = 18 × 3 = 54 m³.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 30,
        q: 'Um bloco tem volume de <strong>10 cm³</strong>. Se todas as suas arestas forem <strong>dobradas</strong>, qual será o novo volume?',
        alts: [
          '20 cm³',
          '80 cm³',
          '60 cm³',
          '40 cm³'
        ],
        correta: 1,
        res: 'Ao dobrar as 3 arestas, o volume é multiplicado por 8: 10 × 8 = 80 cm³.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 60,
        q: 'O que acontece com o volume de uma caixa se <strong>apenas a altura</strong> for triplicada, mantendo o comprimento e a largura iguais?',
        alts: [
          'O volume não muda.',
          'O volume fica 9 vezes maior (× 9).',
          'O volume fica 27 vezes maior (× 27).',
          'O volume triplica (× 3).'
        ],
        correta: 3,
        res: 'Como apenas uma dimensão foi multiplicada por 3, o produto a · b · (3c) = 3abc triplica.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 60,
        q: 'Para calcular o espaço <strong>livre</strong> de uma caixa grande que já contém uma caixa menor, fazemos:',
        alts: [
          'Volume da grande + volume da menor.',
          'Área da base da grande − altura da menor.',
          'Volume da grande ÷ volume da menor.',
          'Volume da grande − volume da menor.'
        ],
        correta: 3,
        res: 'Espaço restante = Volume total − Volume ocupado.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 60,
        q: 'Quantas caixas cúbicas de aresta <strong>10 cm</strong> cabem exatamente em um caixote de <strong>50 cm × 30 cm × 20 cm</strong>?',
        alts: [
          '10 caixas',
          '30 caixas',
          '20 caixas',
          '60 caixas'
        ],
        correta: 1,
        res: 'Ao longo das arestas: (50÷10) × (30÷10) × (20÷10) = 5 × 3 × 2 = 30 caixas.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 60,
        q: 'Um degrau em L é formado por dois blocos: um de <strong>40 cm × 20 cm × 10 cm</strong> e outro de <strong>40 cm × 20 cm × 20 cm</strong>. Qual é o volume total?',
        alts: [
          '8 000 cm³',
          '16 000 cm³',
          '24 000 cm³',
          '32 000 cm³'
        ],
        correta: 2,
        res: 'Bloco 1: 8 000 cm³. Bloco 2: 16 000 cm³. Soma: 8 000 + 16 000 = 24 000 cm³.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 90,
        q: 'Se um cubo tiver sua aresta multiplicada por <strong>3</strong>, seu volume aumentará quantas vezes?',
        alts: [
          '27 vezes',
          '6 vezes',
          '9 vezes',
          '3 vezes'
        ],
        correta: 0,
        res: 'Novo volume = (3a)³ = 27a³. Triplicar as 3 dimensões multiplica o volume por 3³ = 27.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 128–129',
        tempo: 90,
        q: 'Uma caixa de <strong>1 m × 40 cm × 50 cm</strong> precisa receber blocos de <strong>20 cm × 20 cm × 25 cm</strong>. Qual é o número máximo de blocos que cabem?',
        alts: [
          '10 blocos',
          '16 blocos',
          '20 blocos',
          '40 blocos'
        ],
        correta: 2,
        res: '1 m = 100 cm. Cabem (100÷20) × (40÷20) × (50÷25) = 5 × 2 × 2 = 20 blocos.'
      }
    ]
  };

  // =========================================================================
  // 3. 7ef-l06-mod-130  — Volume e capacidade
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-130'] = {
    titulo: 'Volume e capacidade',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulo 130',
    moduloAnterior: 'Situações-problema envolvendo volume',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 128 e 129',
      titulo: 'O Essencial: Problemas com Volume',
      mapaSvg: svgMapa('Problemas', 'de Volume', 'Mapa mental dos Módulos 128 e 129: Situações-problema envolvendo volume', ['1. ESCALA', 'Dobrar 3 arestas:', 'Volume × 8 (2³)'], ['2. COMPOSTOS', 'Dividir em blocos', 'e somar os volumes'], ['3. EMPILHAMENTO', 'Multiplicar quantos cabem', 'em cada uma das 3 arestas'], ['4. MESMA UNIDADE', 'Converter antes de', 'calcular ou dividir!']),
      pontos: [
        '<strong>Dobrar</strong> todas as arestas multiplica o volume por <strong>8</strong> (2³); <strong>triplicar</strong> multiplica por <strong>27</strong> (3³).',
        'Sólidos compostos são resolvidos <strong>somando</strong> (ou subtraindo) volumes de blocos simples.',
        'Em empilhamentos, verifique quantas caixas cabem em cada dimensão na <strong>mesma unidade</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 30,
        q: 'O que acontece com o volume de um cubo se dobrarmos o tamanho da sua aresta?',
        alts: [
          'Multiplica por 8.',
          'Quadruplica.',
          'Multiplica por 6.',
          'Dobra.'
        ],
        correta: 0,
        res: '2³ = 8. O volume passa a ser 8 vezes maior.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 30,
        q: 'Se um sólido é formado por um bloco A encostado a um bloco B, o volume total é:',
        alts: [
          'V(A) − V(B)',
          'V(A) × V(B)',
          'V(A) + V(B)',
          '2 · V(A)'
        ],
        correta: 2,
        res: 'Sem sobreposição, basta somar os volumes dos blocos componentes.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 30,
        q: 'Para saber o volume de uma parede com uma janela aberta no meio, fazemos:',
        alts: [
          'Volume da parede inteira + volume da janela.',
          'Volume da parede ÷ volume da janela.',
          'Volume da parede inteira − volume da janela.',
          'Apenas a área da janela.'
        ],
        correta: 2,
        res: 'Subtraímos o volume do espaço vazio (janela) do volume cheio (parede inteira).'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 30,
        q: 'Uma pilha tem <strong>3 camadas</strong>, cada uma com <strong>4 caixas de 2 dm³</strong>. O volume total da pilha é:',
        alts: [
          '24 dm³',
          '18 dm³',
          '12 dm³',
          '48 dm³'
        ],
        correta: 0,
        res: 'Total de caixas: 3 × 4 = 12. Volume: 12 × 2 = 24 dm³.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 30,
        q: 'Um bloco de <strong>20 m³</strong> tem seu comprimento <strong>dobrado</strong> (largura e altura não mudam). Seu novo volume é:',
        alts: [
          '22 m³',
          '160 m³',
          '80 m³',
          '40 m³'
        ],
        correta: 3,
        res: 'Alterando apenas uma aresta pelo fator 2, o volume dobra: 20 × 2 = 40 m³.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 60,
        q: 'Se uma caixa grande tem exatamente o dobro do comprimento, da largura e da altura de uma caixa pequena, quantas pequenas cabem na grande?',
        alts: [
          '2 caixas',
          '8 caixas',
          '6 caixas',
          '4 caixas'
        ],
        correta: 1,
        res: '2 × 2 × 2 = 8 caixas pequenas cabem na caixa grande.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 60,
        q: 'Qual erro ocorre ao dividir o volume de uma caixa grande pelo volume de uma pequena sem testar as dimensões?',
        alts: [
          'Nenhum erro; sempre cabe exatamente.',
          'Pode haver sobra de espaço se as arestas da pequena não dividirem exatamente as da grande.',
          'O volume sempre fica negativo.',
          'A altura deixa de importar.'
        ],
        correta: 1,
        res: 'Em caixas rígidas, a divisão das medidas lineares mostra se há encaixe exato sem sobras.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 128–129',
        tempo: 60,
        q: 'Em um depósito de <strong>6 m × 4 m × 2 m</strong>, o volume ocupado por metade dele é:',
        alts: [
          '12 m³',
          '48 m³',
          '36 m³',
          '24 m³'
        ],
        correta: 3,
        res: 'V_total = 6 × 4 × 2 = 48 m³. Metade = 48 ÷ 2 = 24 m³.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 30,
        q: 'Qual é a equivalência fundamental entre <strong>decímetro cúbico (dm³)</strong> e <strong>litro (L)</strong>?',
        alts: [
          '1 dm³ = 10 L',
          '1 dm³ = 1 000 L',
          '1 dm³ = 100 L',
          '1 dm³ = 1 L'
        ],
        correta: 3,
        res: 'Por definição, 1 dm³ corresponde exatamente a 1 litro (1 L).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 30,
        q: 'Quantos <strong>litros</strong> cabem em um reservatório de volume igual a <strong>1 m³</strong>?',
        alts: [
          '10 L',
          '1 000 L',
          '100 L',
          '10 000 L'
        ],
        correta: 1,
        res: 'Como 1 m³ = 1 000 dm³ e 1 dm³ = 1 L, então 1 m³ = 1 000 L.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 30,
        q: 'Um frasco pequeno indica <strong>1 cm³</strong>. Essa medida corresponde a qual capacidade?',
        alts: [
          '1 mL',
          '1 L',
          '10 mL',
          '100 mL'
        ],
        correta: 0,
        res: 'Como 1 dm³ = 1 000 cm³ e 1 L = 1 000 mL, temos 1 cm³ = 1 mL.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 30,
        q: 'Qual unidade é mais usada para indicar a <strong>capacidade</strong> de uma garrafa de água ou de uma caixa-d’água?',
        alts: [
          'Grama (g)',
          'Metro quadrado (m²)',
          'Litro (L) ou mililitro (mL)',
          'Grau (°)'
        ],
        correta: 2,
        res: 'Capacidade refere-se ao líquido que um recipiente comporta, medida em L, mL etc.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 30,
        q: 'Uma caixa-d’água tem capacidade para <strong>2 000 L</strong>. Qual é o seu volume interno em <strong>m³</strong>?',
        alts: [
          '0,2 m³',
          '2 m³',
          '20 m³',
          '200 m³'
        ],
        correta: 1,
        res: '1 m³ = 1 000 L ⇒ 2 000 ÷ 1 000 = 2 m³.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 30,
        q: 'Uma ampola de remédio comporta <strong>15 mL</strong>. Qual é o volume interno equivalente em <strong>cm³</strong>?',
        alts: [
          '1,5 cm³',
          '1 500 cm³',
          '150 cm³',
          '15 cm³'
        ],
        correta: 3,
        res: 'Como 1 mL = 1 cm³, temos 15 mL = 15 cm³.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 60,
        q: 'Qual é a diferença prática entre <strong>volume</strong> e <strong>capacidade</strong>?',
        alts: [
          'Capacidade é sempre medida em metros lineares.',
          'Volume só existe em cubos; capacidade só existe em esferas.',
          'São grandezas que não têm nenhuma relação entre si.',
          'Volume é o espaço ocupado pelo corpo; capacidade é o quanto de líquido cabe dentro do recipiente.'
        ],
        correta: 3,
        res: 'Volume mede o espaço 3D ocupado (m³, dm³, cm³) e capacidade mede quanto o recipiente comporta internamente (L, mL).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 60,
        q: 'Para saber quantos <strong>litros</strong> cabem em um aquário com medidas dadas em <strong>metros</strong>, um caminho rápido é:',
        alts: [
          'Calcular o volume em m³ e dividir por 1 000.',
          'Calcular o volume em m³ e multiplicar por 1 000.',
          'Somar as três dimensões em metros.',
          'Multiplicar o volume por 10.'
        ],
        correta: 1,
        res: '1 m³ = 1 000 L. Basta achar V em m³ e multiplicar por 1 000.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 60,
        q: 'Um aquário mede <strong>5 dm × 3 dm × 4 dm</strong>. Quantos <strong>litros</strong> de água cabem nele totalmente cheio?',
        svg: svgBloco('5 dm', '3 dm', '4 dm', 'Capacidade = ? L', 'Aquário de dimensões 5 dm, 3 dm e 4 dm'),
        alts: [
          '12 L',
          '30 L',
          '60 L',
          '600 L'
        ],
        correta: 2,
        res: 'V = 5 × 3 × 4 = 60 dm³. Como 1 dm³ = 1 L, cabem 60 L.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 60,
        q: 'Uma piscina retangular mede <strong>4 m × 2,5 m × 1,5 m</strong>. Qual é a sua capacidade total em <strong>litros</strong>?',
        alts: [
          '15 000 L',
          '7 500 L',
          '1 500 L',
          '150 000 L'
        ],
        correta: 0,
        res: 'V = 4 × 2,5 × 1,5 = 15 m³ = 15 × 1 000 = 15 000 L.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 90,
        q: 'Um tanque cúbico tem aresta interna de <strong>10 cm</strong>. Se enchermos esse tanque completamente, ele conterá:',
        alts: [
          '10 mL',
          '100 mL',
          '1 L (1 000 mL)',
          '10 L'
        ],
        correta: 2,
        res: 'V = 10 × 10 × 10 = 1 000 cm³ = 1 000 mL = 1 L (pois 10 cm = 1 dm).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 130',
        tempo: 90,
        q: 'Um reservatório de <strong>2 m × 1 m × 1 m</strong> está com <strong>75%</strong> de água. Quantos litros ainda cabem para enchê-lo?',
        alts: [
          '500 L',
          '250 L',
          '1 500 L',
          '2 000 L'
        ],
        correta: 0,
        res: 'Capacidade total: 2 × 1 × 1 = 2 m³ = 2 000 L. Faltam 25%: 0,25 × 2 000 = 500 L.'
      }
    ]
  };

  // =========================================================================
  // 4. 7ef-l06-mod-131-132 (OPENER) — Probabilidade — introdução
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-131-132'] = {
    titulo: 'Probabilidade — introdução',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 131 e 132',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 30,
        q: 'O que caracteriza um <strong>experimento aleatório</strong>?',
        alts: [
          'Um experimento cujo resultado é sempre idêntico e previsível.',
          'Um experimento em que não é possível prever o resultado exato antes de realizá-lo, embora se conheçam os resultados possíveis.',
          'Qualquer conta de multiplicação com números inteiros.',
          'Um experimento sem nenhum resultado possível.'
        ],
        correta: 1,
        res: 'No experimento aleatório (como lançar uma moeda ou dado), conhecemos o conjunto de resultados possíveis, mas o resultado depende do acaso.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 30,
        q: 'Na probabilidade, o conjunto de <strong>todos os resultados possíveis</strong> de um experimento chama-se:',
        alts: [
          'Espaço amostral (Ω)',
          'Evento impossível',
          'Média aritmética',
          'Frequência absoluta'
        ],
        correta: 0,
        res: 'O espaço amostral (Ω) reúne todos os resultados possíveis de um experimento aleatório.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 30,
        q: 'Um evento com probabilidade igual a <strong>0</strong> é chamado de:',
        alts: [
          'Evento certo',
          'Evento provável',
          'Evento impossível',
          'Evento aleatório'
        ],
        correta: 2,
        res: 'Quando não há casos favoráveis, P(E) = 0: trata-se de um evento impossível.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 30,
        q: 'A probabilidade de qualquer evento sempre está entre quais valores?',
        alts: [
          'Entre −1 e 1',
          'Entre 0 e 1 (ou 0% e 100%)',
          'Entre 1 e 10',
          'Entre 0 e 1 000'
        ],
        correta: 1,
        res: 'Nenhuma probabilidade é negativa nem maior que 1 (100%): 0 ≤ P(E) ≤ 1.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 30,
        q: 'Ao lançar um dado comum de 6 faces (1 a 6), qual é a probabilidade de sair um número <strong>par</strong>?',
        alts: [
          '1/6',
          '1/3',
          '2/3',
          '1/2'
        ],
        correta: 3,
        res: 'Pares: {2, 4, 6} (3 casos). Total: 6 casos. P = 3/6 = 1/2 (50%).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 30,
        q: 'Uma moeda honesta é lançada uma vez. Qual é a probabilidade de sair <strong>cara</strong>?',
        alts: [
          '25%',
          '100%',
          '75%',
          '50%'
        ],
        correta: 3,
        res: 'Espaço amostral: {cara, coroa}. P(cara) = 1/2 = 0,5 = 50%.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 60,
        q: 'No lançamento de um dado comum de 6 faces, o evento <strong>“sair um número menor que 7”</strong> é:',
        alts: [
          'Impossível (P = 0).',
          'Evento certo (P = 1 ou 100%).',
          'Pouco provável (P = 1/6).',
          'Não faz parte do espaço amostral.'
        ],
        correta: 1,
        res: 'Todas as faces (1, 2, 3, 4, 5, 6) são menores que 7. P = 6/6 = 1 (evento certo).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 60,
        q: 'A <strong>fórmula de Laplace</strong> (casos favoráveis ÷ casos possíveis) só pode ser aplicada diretamente quando:',
        alts: [
          'O experimento é realizado no máximo duas vezes.',
          'Há exatamente 10 resultados possíveis.',
          'Todos os resultados possíveis têm a mesma chance de ocorrer (equiprováveis).',
          'O evento é impossível.'
        ],
        correta: 2,
        res: 'A regra de Laplace pressupõe resultados equiprováveis (moeda honesta, dado não viciado, sorteio justo).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 60,
        q: 'Na urna da figura, uma bola é sorteada ao acaso. Qual é a probabilidade de retirar uma bola <strong>azul</strong>?',
        svg: svgUrna([{c:'#2563EB',t:'A'},{c:'#2563EB',t:'A'},{c:'#DC2626',t:'V'},{c:'#DC2626',t:'V'},{c:'#DC2626',t:'V'}], 'Urna com 2 bolas azuis e 3 vermelhas'),
        alts: [
          '2/5',
          '1/5',
          '3/5',
          '2/3'
        ],
        correta: 0,
        res: 'Há 2 bolas azuis em um total de 2 + 3 = 5 bolas. P(azul) = 2/5 (40%).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 60,
        q: 'Uma roleta está dividida em <strong>8 setores iguais</strong> numerados de 1 a 8. Qual é a probabilidade de parar em um <strong>múltiplo de 4</strong>?',
        alts: [
          '1/8',
          '3/8',
          '1/4',
          '1/2'
        ],
        correta: 2,
        res: 'Múltiplos de 4 entre 1 e 8: {4, 8} (2 casos). P = 2/8 = 1/4 (25%).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 90,
        q: 'Em uma sala há 12 meninos e 18 meninas. Se uma professora diz “a chance de sortear um menino é 12/18”, o erro cometido foi:',
        alts: [
          'O denominador deve ser o total de alunos da sala (12 + 18 = 30), e não apenas a outra parte.',
          'Deveria dividir 18 por 12.',
          'Não é possível sortear alunos.',
          'A probabilidade de meninos é sempre 50%.'
        ],
        correta: 0,
        res: 'Na fórmula de Laplace, o denominador é sempre o total do espaço amostral: 12/30 = 2/5 = 40%.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 131–132',
        tempo: 90,
        q: 'Ao lançar um dado comum de 6 faces, qual é a probabilidade de sair um número <strong>primo</strong>?',
        alts: [
          '1/6',
          '1/3',
          '2/3',
          '1/2'
        ],
        correta: 3,
        res: 'Os números primos de 1 a 6 são {2, 3, 5} (lembre: 1 não é primo!). P = 3/6 = 1/2 (50%).'
      }
    ]
  };

  // =========================================================================
  // 5. 7ef-l06-mod-133-134  — Experimentos envolvendo probabilidade
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-133-134'] = {
    titulo: 'Experimentos envolvendo probabilidade',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 133 e 134',
    moduloAnterior: 'Probabilidade — introdução',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 131 e 132',
      titulo: 'O Essencial: Introdução à Probabilidade',
      mapaSvg: svgMapa('Probabilidade', 'Fórmula de Laplace', 'Mapa mental dos Módulos 131 e 132: Introdução à probabilidade', ['1. ESPAÇO AMOSTRAL Ω', 'Todos os resultados', 'possíveis do experimento'], ['2. EVENTO E', 'Subconjunto de Ω', 'que queremos observar'], ['3. FÓRMULA', 'P(E) = favoráveis / possíveis', '(resultados equiprováveis)'], ['4. ESCALA 0 A 1', '0 = impossível', '1 (100%) = evento certo']),
      pontos: [
        'O <strong>espaço amostral (Ω)</strong> reúne todos os resultados possíveis de um experimento aleatório.',
        '<strong>P(E) = casos favoráveis ÷ casos possíveis</strong> (para eventos equiprováveis).',
        'Toda probabilidade varia entre <strong>0 (impossível)</strong> e <strong>1 ou 100% (certo)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 30,
        q: 'Em um sorteio aleatório, o que representa o conjunto <strong>Ω</strong>?',
        alts: [
          'Apenas os casos favoráveis.',
          'Todos os resultados possíveis (espaço amostral).',
          'A chance em porcentagem.',
          'O evento impossível.'
        ],
        correta: 1,
        res: 'Ω (ômega) representa o espaço amostral: todos os resultados possíveis.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 30,
        q: 'Um evento cuja probabilidade vale <strong>1 (100%)</strong> é chamado de:',
        alts: [
          'Impossível',
          'Improvável',
          'Evento complementar',
          'Evento certo'
        ],
        correta: 3,
        res: 'Se todos os casos são favoráveis, P(E) = 1: evento certo.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 30,
        q: 'Pode existir um evento com probabilidade igual a <strong>120%</strong>?',
        alts: [
          'Não, pois a probabilidade máxima é 100% (ou 1).',
          'Sim, quando há empate.',
          'Sim, em sorteios grandes.',
          'Apenas em dados de 12 faces.'
        ],
        correta: 0,
        res: 'Probabilidade está sempre no intervalo de 0 a 1 (0% a 100%).'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 30,
        q: 'Uma roleta com 4 setores iguais tem 1 verde e 3 amarelos. Qual a probabilidade de cair no <strong>verde</strong>?',
        alts: [
          '3/4',
          '1/3',
          '1/4',
          '1/2'
        ],
        correta: 2,
        res: '1 setor favorável em 4 possíveis: P(verde) = 1/4 = 25%.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 30,
        q: 'No lançamento de um dado de 6 faces, qual é a probabilidade de sair o número <strong>5</strong>?',
        alts: [
          '1/5',
          '5/6',
          '1/6',
          '1/2'
        ],
        correta: 2,
        res: 'Há apenas 1 face com o número 5 entre 6 faces: P(5) = 1/6.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 60,
        q: 'Qual é o tamanho do espaço amostral ao escolher ao acaso uma letra da palavra <strong>“BOLA”</strong>?',
        alts: [
          '4 resultados',
          '3 resultados',
          '2 resultados',
          '5 resultados'
        ],
        correta: 0,
        res: 'Ω = {B, O, L, A} possui 4 letras distintas.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 60,
        q: 'Se uma caixa só tem bolas vermelhas, sortear uma bola <strong>branca</strong> é um evento:',
        alts: [
          'Certo',
          'Com chance de 50%',
          'Equiprovável',
          'Impossível'
        ],
        correta: 3,
        res: 'Como não há bolas brancas, P(branca) = 0 (evento impossível).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 131–132',
        tempo: 60,
        q: 'Um dado comum é lançado. Qual é a probabilidade de obter um número <strong>maior que 4</strong>?',
        alts: [
          '1/6',
          '1/3',
          '1/2',
          '2/3'
        ],
        correta: 1,
        res: 'Maiores que 4: {5, 6} (2 casos). P = 2/6 = 1/3.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 30,
        q: 'O que é a <strong>frequência relativa experimental</strong> em um experimento repetido várias vezes?',
        alts: [
          'A soma dos números sorteados.',
          'O número máximo de faces de um dado.',
          'A razão entre quantas vezes o evento ocorreu e o total de repetições feitas.',
          'A probabilidade que nunca muda.'
        ],
        correta: 2,
        res: 'f_rel = (ocorrências observadas) ÷ (total de repetições).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 30,
        q: 'Ao repetir o lançamento de uma moeda <strong>muitas vezes</strong> (100, 1 000, 10 000 vezes), espera-se que a frequência relativa de “cara”:',
        alts: [
          'Se aproxime da probabilidade teórica (50%).',
          'Se afaste cada vez mais de 50%.',
          'Vire exatamente 100%.',
          'Vire exatamente 0%.'
        ],
        correta: 0,
        res: 'Quanto maior o número de repetições, mais a frequência relativa tende a se aproximar da probabilidade teórica.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 30,
        q: 'Se a probabilidade de chover hoje é <strong>P(E)</strong>, a probabilidade do evento complementar <strong>“não chover”</strong> é:',
        alts: [
          '1 + P(E)',
          '−P(E)',
          'P(E) ÷ 2',
          '1 − P(E)'
        ],
        correta: 3,
        res: 'Eventos complementares somam 1: P(não E) = 1 − P(E).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 30,
        q: 'Num experimento com 10 lançamentos de moeda, saiu “cara” 7 vezes e “coroa” 3 vezes. Isso significa que a moeda está viciada?',
        alts: [
          'Sim, com certeza está viciada.',
          'Não necessariamente; em poucas repetições é comum a frequência variar em torno da chance teórica.',
          'Sim, pois deveria sair 5 e 5 obrigatoriamente.',
          'Não, porque coroa nunca acontece.'
        ],
        correta: 1,
        res: 'Com poucas repetições (n = 10), pequenas oscilações ao acaso são normais.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 30,
        q: 'Se a probabilidade de acertar um alvo é <strong>30%</strong>, qual é a probabilidade de <strong>errar</strong>?',
        alts: [
          '70%',
          '60%',
          '30%',
          '130%'
        ],
        correta: 0,
        res: 'Evento complementar: 100% − 30% = 70%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 30,
        q: 'Um dado foi lançado <strong>50 vezes</strong> e o número 6 saiu <strong>10 vezes</strong>. A frequência relativa do 6 foi:',
        alts: [
          '10%',
          '30%',
          '20%',
          '50%'
        ],
        correta: 2,
        res: 'f_rel = 10 ÷ 50 = 0,20 = 20%.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 60,
        q: 'Em qual situação a frequência relativa tende a ficar <strong>mais próxima</strong> da probabilidade teórica?',
        alts: [
          'Em 5 lançamentos.',
          'Em 5 000 lançamentos.',
          'Em 50 lançamentos.',
          'Em 20 lançamentos.'
        ],
        correta: 1,
        res: 'Aumentar o número de repetições reduz o efeito das oscilações aleatórias.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 60,
        q: 'Um dado comum é lançado 60 vezes. Em teoria, quantas vezes esperamos que saia cada face?',
        alts: [
          '6 vezes',
          '30 vezes',
          '12 vezes',
          '10 vezes'
        ],
        correta: 3,
        res: 'Cada face tem P = 1/6. Em 60 lançamentos: 60 × (1/6) = 10 vezes (valor esperado).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 60,
        q: 'Na tabela do experimento com uma urna, houve <strong>40 sorteios</strong> e saíram <strong>18 bolas verdes</strong>. A frequência relativa de “não verde” foi:',
        alts: [
          '45%',
          '50%',
          '60%',
          '55%'
        ],
        correta: 3,
        res: 'Não verdes = 40 − 18 = 22. f_rel = 22/40 = 0,55 = 55%.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 60,
        q: 'Se <strong>P(E) = 3/8</strong>, qual é a probabilidade do evento complementar <strong>P(não E)</strong>?',
        alts: [
          '1/8',
          '5/8',
          '3/8',
          '8/3'
        ],
        correta: 1,
        res: 'P(não E) = 1 − 3/8 = 8/8 − 3/8 = 5/8.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 90,
        q: 'Em um jogo de moeda honesta, já saíram <strong>5 caras seguidas</strong>. Sobre o 6º lançamento, é correto afirmar:',
        alts: [
          'A chance de coroa agora é maior que 50% para compensar.',
          'A chance de cara agora é 100%.',
          'A moeda não tem memória: cara e coroa continuam com 50% cada.',
          'É impossível sair cara novamente.'
        ],
        correta: 2,
        res: 'Lançamentos de moeda são independentes: em cada jogada isolada, P(cara) = P(coroa) = 50%.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 133–134',
        tempo: 90,
        q: 'Um estudante girou uma roleta <strong>200 vezes</strong>: Vermelho saiu <strong>48 vezes</strong>, Azul <strong>102</strong> e Amarelo <strong>50</strong>. A diferença entre a frequência relativa de Azul e a de Vermelho é:',
        alts: [
          '27%',
          '24%',
          '30%',
          '54%'
        ],
        correta: 0,
        res: 'f_rel(Azul) = 102/200 = 51%. f_rel(Vermelho) = 48/200 = 24%. Diferença = 51% − 24% = 27%.'
      }
    ]
  };

  // =========================================================================
  // 6. 7ef-l06-mod-135  — Situações-problema de probabilidade
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-135'] = {
    titulo: 'Situações-problema de probabilidade',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulo 135',
    moduloAnterior: 'Experimentos envolvendo probabilidade',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 133 e 134',
      titulo: 'O Essencial: Experimentos e Frequência Relativa',
      mapaSvg: svgMapa('Experimentos', 'Probabilísticos', 'Mapa mental dos Módulos 133 e 134: Experimentos envolvendo probabilidade', ['1. FREQ. RELATIVA', 'ocorrências ÷ total', 'medida no experimento'], ['2. CONVERGÊNCIA', 'Mais repetições ⇒', 'f_rel → P teórica'], ['3. COMPLEMENTAR', 'P(não E) = 1 − P(E)', 'Os dois somam 100%'], ['4. INDEPENDÊNCIA', 'Moeda/dado não têm', 'memória da jogada anterior']),
      pontos: [
        'A <strong>frequência relativa</strong> é calculada dividindo o número de ocorrências pelo total de repetições.',
        'Quanto <strong>mais repetições</strong>, mais a frequência relativa tende à probabilidade teórica.',
        'Eventos complementares satisfazem <strong>P(não E) = 1 − P(E)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 30,
        q: 'A soma de <strong>P(E)</strong> e <strong>P(não E)</strong> é sempre igual a:',
        alts: [
          '0',
          '0,5',
          '2',
          '1 (ou 100%)'
        ],
        correta: 3,
        res: 'Um evento ou acontece ou não acontece; juntos cobrem todo o espaço amostral (100%).'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 30,
        q: 'A probabilidade calculada apenas com dados coletados em testes práticos é chamada de:',
        alts: [
          'Frequência relativa experimental.',
          'Média ponderada.',
          'Amplitude.',
          'Evento certo.'
        ],
        correta: 0,
        res: 'Quando vem da observação de repetições reais, chamamos de frequência relativa experimental.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 30,
        q: 'Se P(vencer) = 0,65, o valor de P(não vencer) é:',
        alts: [
          '0,25',
          '0,65',
          '0,35',
          '1,65'
        ],
        correta: 2,
        res: '1 − 0,65 = 0,35 (35%).'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 30,
        q: 'Uma moeda foi lançada <strong>80 vezes</strong> e deu coroa <strong>36 vezes</strong>. A frequência relativa de coroa é:',
        alts: [
          '36%',
          '40%',
          '45%',
          '55%'
        ],
        correta: 2,
        res: '36 ÷ 80 = 9 ÷ 20 = 0,45 = 45%.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 30,
        q: 'Se <strong>P(chuva) = 2/5</strong>, qual é <strong>P(sem chuva)</strong>?',
        alts: [
          '3/5',
          '2/5',
          '1/5',
          '4/5'
        ],
        correta: 0,
        res: '1 − 2/5 = 3/5 (60%).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 60,
        q: 'Qual afirmação está correta sobre <strong>frequência relativa</strong>?',
        alts: [
          'É sempre exatamente igual à teoria em 10 jogadas.',
          'Ignora o total de lançamentos.',
          'Pode ser maior que 100%.',
          'Aproxima-se da probabilidade teórica quando aumentamos o número de repetições.'
        ],
        correta: 3,
        res: 'Com mais repetições, o comportamento experimental estabiliza próximo à probabilidade teórica.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 60,
        q: 'Ao girar uma roleta 1 000 vezes, é mais provável encontrar a chance real dela do que girando apenas 10 vezes?',
        alts: [
          'Não, 10 vezes já bastam sempre.',
          'Sim, pois amostras maiores reduzem variações aleatórias.',
          'Não, pois a roleta desgasta e perde sentido.',
          'Ambas dão sempre o mesmo resultado exato.'
        ],
        correta: 1,
        res: 'Quanto maior o número de repetições, mais confiável é a estimativa experimental.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 133–134',
        tempo: 60,
        q: 'Num pacote de <strong>25 sorteios</strong>, saíram <strong>7 prêmios</strong>. Qual é a frequência relativa de <strong>não</strong> sair prêmio?',
        alts: [
          '28%',
          '72%',
          '50%',
          '80%'
        ],
        correta: 1,
        res: 'Sem prêmio = 25 − 7 = 18. 18 ÷ 25 = 0,72 = 72%.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 30,
        q: 'Quando um jogo entre dois participantes é considerado <strong>justo</strong>?',
        alts: [
          'Quando ambos têm a mesma probabilidade de vencer.',
          'Quando quem começa sempre ganha.',
          'Quando um jogador tem o dobro da chance do outro.',
          'Quando o jogo dura exatamente 10 minutos.'
        ],
        correta: 0,
        res: 'Um jogo é justo quando nenhum jogador tem vantagem probabilística sobre o outro.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 30,
        q: 'Em formato percentual, a fração irredutível <strong>3/4</strong> corresponde a:',
        alts: [
          '34%',
          '50%',
          '80%',
          '75%'
        ],
        correta: 3,
        res: '3 ÷ 4 = 0,75 = 75%.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 30,
        q: 'Ao listar todos os resultados de <strong>duas moedas lançadas juntas</strong>, por que não devemos juntar “(cara, coroa)” com “(coroa, cara)” como um único caso?',
        alts: [
          'Porque moeda não tem coroa.',
          'Porque são dois resultados distintos (moeda 1 e moeda 2), garantindo equiprobabilidade.',
          'Porque existem só 2 casos no total.',
          'Porque a probabilidade passaria de 100%.'
        ],
        correta: 1,
        res: 'Ω = {KK, KC, CK, CC} tem 4 resultados equiprováveis; KC e CK são casos diferentes.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 30,
        q: 'Em uma urna com <strong>5 bolas azuis</strong> e <strong>5 bolas amarelas</strong>, sortear azul ou amarela tem:',
        alts: [
          'Mesma chance (50% cada).',
          'Mais chance para amarela.',
          'Mais chance para azul.',
          'Chance nula.'
        ],
        correta: 0,
        res: 'Com quantidades iguais (5 de cada em 10), P(azul) = P(amarela) = 5/10 = 1/2 = 50%.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 30,
        q: 'Uma urna contém <strong>4 bolas verdes, 3 azuis e 3 vermelhas</strong>. Qual a probabilidade, em <strong>porcentagem</strong>, de sortear uma bola <strong>verde</strong>?',
        alts: [
          '20%',
          '30%',
          '40%',
          '50%'
        ],
        correta: 2,
        res: 'Total = 4 + 3 + 3 = 10 bolas. P(verde) = 4/10 = 40%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 30,
        q: 'Represente a probabilidade <strong>6/15</strong> como <strong>fração irredutível</strong>:',
        alts: [
          '3/5',
          '2/5',
          '1/3',
          '6/15'
        ],
        correta: 1,
        res: 'Dividindo numerador e denominador por 3: 6/15 = 2/5 (= 0,4 = 40%).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 60,
        q: 'Num jogo de dado comum: <em>Ana ganha se sair 1 ou 2; Beto ganha se sair 3, 4, 5 ou 6</em>. Esse jogo é:',
        alts: [
          'Justo, pois ambos têm números distintos.',
          'Impossível de jogar.',
          'Injusto, pois Ana tem mais chance.',
          'Injusto, pois Beto tem o dobro de chance de vencer.'
        ],
        correta: 3,
        res: 'P(Ana) = 2/6 = 1/3; P(Beto) = 4/6 = 2/3. Beto tem o dobro de chance de ganhar.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 60,
        q: 'Qual é o total de casos possíveis ao lançar <strong>duas moedas</strong> ao mesmo tempo?',
        alts: [
          '2',
          '3',
          '6',
          '4'
        ],
        correta: 3,
        res: 'Ω = {(K,K), (K,C), (C,K), (C,C)}: 2 × 2 = 4 casos equiprováveis.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 60,
        q: 'Ao lançar <strong>duas moedas</strong>, qual é a probabilidade de saírem <strong>faces iguais</strong>?',
        alts: [
          '1/4',
          '1/2',
          '3/4',
          '1/3'
        ],
        correta: 1,
        res: 'Favoráveis: {(K,K), (C,C)} = 2 casos em 4. P = 2/4 = 1/2 (50%).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 60,
        q: 'Observe a roleta da figura (8 setores iguais). Qual a probabilidade, em <strong>decimal</strong>, de sortear <strong>Azul</strong>?',
        svg: svgRoleta([{c:'#2563EB',t:'Az'},{c:'#2563EB',t:'Az'},{c:'#2563EB',t:'Az'},{c:'#10B981',t:'Vd'},{c:'#10B981',t:'Vd'},{c:'#F59E0B',t:'Am'},{c:'#F59E0B',t:'Am'},{c:'#F59E0B',t:'Am'}], 'Roleta com 8 setores iguais: 3 azuis, 2 verdes e 3 amarelos'),
        alts: [
          '0,25',
          '0,5',
          '0,375',
          '0,625'
        ],
        correta: 2,
        res: 'Há 3 setores azuis em 8: P(Azul) = 3/8 = 0,375 (37,5%).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 90,
        q: 'Para que o sorteio de uma bola numa urna com <strong>3 azuis</strong> e <strong>7 vermelhas</strong> fique justo (50% / 50%), o que é suficiente fazer?',
        alts: [
          'Adicionar 4 bolas azuis.',
          'Retirar 1 azul.',
          'Adicionar 3 bolas vermelhas.',
          'Retirar 2 vermelhas.'
        ],
        correta: 0,
        res: 'Com +4 azuis, ficam 7 azuis e 7 vermelhas: P(azul) = P(vermelha) = 7/14 = 50%.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 135',
        tempo: 90,
        q: 'Uma urna tem <strong>12 cartões</strong> numerados de 1 a 12. Qual é a probabilidade de sortear um número <strong>par E múltiplo de 3</strong>?',
        alts: [
          '1/3',
          '1/4',
          '1/6',
          '1/2'
        ],
        correta: 2,
        res: 'Pares múltiplos de 3 (ou seja, múltiplos de 6) entre 1 e 12: {6, 12} (2 casos). P = 2/12 = 1/6.'
      }
    ]
  };

  // =========================================================================
  // 7. 7ef-l06-mod-136-137  — Estatística: população e amostras
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-136-137'] = {
    titulo: 'Estatística: população e amostras',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 136 e 137',
    moduloAnterior: 'Situações-problema de probabilidade',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 135',
      titulo: 'O Essencial: Problemas de Probabilidade',
      mapaSvg: svgMapa('Problemas', 'de Probabilidade', 'Mapa mental do Módulo 135: Situações-problema de probabilidade', ['1. JOGO JUSTO', 'Todos os jogadores têm', 'a mesma chance de vencer'], ['2. REPRESENTAÇÕES', 'Fração irredutível,', 'número decimal ou %'], ['3. ESPAÇO AMOSTRAL', 'Listar pares sem', 'omitir nem duplicar casos'], ['4. CONVERSÃO RÁPIDA', '1/4 = 0,25 = 25%', '1/2 = 0,5 = 50%']),
      pontos: [
        'Um jogo é <strong>justo</strong> quando todos os jogadores têm a mesma probabilidade de vitória.',
        'Podemos expressar <strong>P(E)</strong> como <strong>fração irredutível</strong>, <strong>decimal</strong> ou <strong>porcentagem</strong>.',
        'Listar o espaço amostral com cuidado evita omitir ou duplicar casos (ex.: 2 moedas → 4 casos).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 30,
        q: 'A forma percentual de <strong>1/5</strong> é:',
        alts: [
          '20%',
          '15%',
          '25%',
          '50%'
        ],
        correta: 0,
        res: '1 ÷ 5 = 0,20 = 20%.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 30,
        q: 'Em uma rifa de 100 bilhetes, quem compra <strong>25 bilhetes</strong> tem que chance de ganhar?',
        alts: [
          '1/5',
          '1/2',
          '1/4',
          '3/4'
        ],
        correta: 2,
        res: '25/100 = 1/4 = 25%.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 30,
        q: 'Quando um sorteio dá vantagem para um jogador sobre outro, dizemos que o jogo é:',
        alts: [
          'Impossível',
          'Certo',
          'Injusto',
          'Amostral'
        ],
        correta: 2,
        res: 'Probabilidades desiguais tornam o jogo injusto.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 30,
        q: 'Numa urna há <strong>6 bolas pretas e 4 brancas</strong>. A probabilidade de sair preta é:',
        alts: [
          '60%',
          '50%',
          '40%',
          '70%'
        ],
        correta: 0,
        res: 'Total = 10. P(preta) = 6/10 = 60%.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 30,
        q: 'Simplifique a fração <strong>8/20</strong> para a forma irredutível:',
        alts: [
          '4/10',
          '3/5',
          '1/4',
          '2/5'
        ],
        correta: 3,
        res: 'Dividindo por 4: 8/20 = 2/5 (= 40%).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 60,
        q: 'Ao sortear uma vogal da palavra <strong>“CASA”</strong>, a chance é:',
        alts: [
          '1/4',
          '1/2',
          '3/4',
          '1'
        ],
        correta: 1,
        res: 'São 4 letras: C, A, S, A. Há 2 vogais (A, A). P = 2/4 = 1/2 (50%).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 60,
        q: 'Por que é melhor simplificar a probabilidade para fração irredutível?',
        alts: [
          'Porque muda o valor da probabilidade.',
          'Porque facilita comparar e interpretar a chance (ex.: 2/10 = 1/5).',
          'Porque elimina o denominador.',
          'Porque só funciona em porcentagens.'
        ],
        correta: 1,
        res: 'Frações equivalentes têm o mesmo valor; a irredutível é a leitura mais limpa.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 135',
        tempo: 60,
        q: 'Em um jogo com duas moedas, qual é a probabilidade de sair <strong>exatamente uma cara</strong>?',
        alts: [
          '1/4',
          '2/3',
          '3/4',
          '1/2'
        ],
        correta: 3,
        res: 'Ω = {KK, KC, CK, CC}. Favoráveis: {KC, CK} (2 casos). P = 2/4 = 1/2.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 30,
        q: 'Na Estatística, o conjunto completo de <strong>todos os elementos</strong> de interesse em uma pesquisa é chamado de:',
        alts: [
          'Amostra',
          'Mediana',
          'Variável',
          'População'
        ],
        correta: 3,
        res: 'População é o universo inteiro da pesquisa; amostra é apenas uma parte dela.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 30,
        q: 'Quando uma pesquisa entrevista <strong>todos os moradores</strong> de um país (como o Censo do IBGE), trata-se de uma pesquisa:',
        alts: [
          'Amostral',
          'Censitária',
          'Aleatória simples',
          'Qualitativa'
        ],
        correta: 1,
        res: 'Censo = levantamento com 100% da população.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 30,
        q: 'Por que muitas pesquisas usam uma <strong>amostra</strong> em vez de entrevistar toda a população?',
        alts: [
          'Por economia de tempo, custo e viabilidade prática quando a população é muito grande.',
          'Porque amostras nunca têm erro algum.',
          'Porque é proibido fazer censo.',
          'Porque uma amostra tem mais pessoas que a população.'
        ],
        correta: 0,
        res: 'Pesquisas amostrais são mais rápidas e baratas e, se bem escolhidas, estimam bem o todo.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 30,
        q: 'Qual das variáveis abaixo é <strong>qualitativa</strong> (expressa uma categoria, e não uma medida numérica)?',
        alts: [
          'Altura em metros',
          'Número de irmãos',
          'Cor favorita dos alunos',
          'Idade em anos'
        ],
        correta: 2,
        res: 'Cor favorita é uma categoria/atributo (variável qualitativa). As outras são numéricas (quantitativas).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 30,
        q: 'Uma escola tem <strong>800 alunos</strong> e o grêmio entrevistou <strong>120 alunos</strong> sorteados de todas as turmas. Qual porcentagem da população compõe essa amostra?',
        alts: [
          '10%',
          '15%',
          '12%',
          '20%'
        ],
        correta: 1,
        res: '120 ÷ 800 = 0,15 = 15%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 30,
        q: 'Classifique a variável <strong>“quantidade de livros lidos no ano”</strong>:',
        alts: [
          'Qualitativa nominal',
          'Qualitativa ordinal',
          'Censitária',
          'Quantitativa'
        ],
        correta: 3,
        res: 'É um dado numérico obtido por contagem — variável quantitativa.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 60,
        q: 'Um colégio quer saber qual esporte a maioria dos <strong>900 alunos</strong> prefere. Qual amostra é <strong>menos enviesada</strong> (mais representativa)?',
        alts: [
          'Entrevistar apenas os jogadores do time de futsal.',
          'Perguntar apenas para 5 amigos na cantina.',
          'Entrevistar apenas professores de Educação Física.',
          'Sortear alunos de todos os anos e turnos, mantendo a proporção.'
        ],
        correta: 3,
        res: 'Uma boa amostra inclui representantes variados de toda a população, evitando vieses.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 60,
        q: 'Uma fábrica de lâmpadas precisa testar a durabilidade média de um lote de 50 000 unidades. Por que deve usar <strong>pesquisa amostral</strong>?',
        alts: [
          'Porque só existe lâmpada em amostras.',
          'Porque testar todas destruiria ou esgotaria a vida útil de todo o lote.',
          'Porque o censo dá sempre o resultado errado.',
          'Porque não é possível contar lâmpadas.'
        ],
        correta: 1,
        res: 'Quando o teste é destrutivo (ou inviável em escala total), a amostra é indispensável.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 60,
        q: 'Numa amostra representativa de <strong>50 estudantes</strong>, <strong>30</strong> vão à escola de ônibus. Estime quantos entre <strong>600 estudantes</strong> usam ônibus:',
        alts: [
          '180',
          '300',
          '360',
          '420'
        ],
        correta: 2,
        res: 'Proporção: 30/50 = 60%. Aplicando à população: 0,60 × 600 = 360 estudantes.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 60,
        q: 'Em uma pesquisa sobre hábitos de leitura, qual é o número de alunos de <strong>uma amostra de 25%</strong> de uma escola com <strong>440 alunos</strong>?',
        alts: [
          '110',
          '100',
          '88',
          '220'
        ],
        correta: 0,
        res: '25% = 1/4. 440 ÷ 4 = 110 alunos.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 90,
        q: 'Um site pergunta: <em>“Você gosta de usar a internet?”</em> e conclui que 99% da população mundial usa internet diariamente. Qual é o principal problema?',
        alts: [
          'Faltou calcular a área do site.',
          'A porcentagem não pode passar de 50%.',
          'A amostra é enviesada, pois só responde quem já acessa a internet.',
          'Deveriam ter feito a pergunta apenas à noite.'
        ],
        correta: 2,
        res: 'Viés de seleção: entrevistar apenas usuários online não representa quem não tem acesso à rede.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 136–137',
        tempo: 90,
        q: 'Uma cidade tem <strong>40 000 habitantes</strong>. Uma pesquisa entrevistou <strong>2 000 pessoas</strong> e <strong>840</strong> apoiaram a construção de uma ciclovia. Qual a estimativa de apoiadores na cidade?',
        alts: [
          '16 800',
          '12 600',
          '8 400',
          '21 000'
        ],
        correta: 0,
        res: 'Proporção na amostra: 840/2 000 = 42%. Na população: 0,42 × 40 000 = 16 800 habitantes.'
      }
    ]
  };

  // =========================================================================
  // 8. 7ef-l06-mod-138-139  — Gráfico de setores
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-138-139'] = {
    titulo: 'Gráfico de setores',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 138 e 139',
    moduloAnterior: 'Estatística: população e amostras',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 136 e 137',
      titulo: 'O Essencial: População e Amostras',
      mapaSvg: svgMapa('População', 'e Amostras', 'Mapa mental dos Módulos 136 e 137: Estatística — população e amostras', ['1. CENSO', 'Entrevista 100%', 'de toda a população'], ['2. AMOSTRA', 'Subconjunto representativo', 'sem viés de escolha'], ['3. QUALITATIVA', 'Categoria ou atributo', '(cor, esporte, bairro)'], ['4. QUANTITATIVA', 'Medida ou contagem', 'numérica (idade, altura)']),
      pontos: [
        '<strong>Censo</strong> pesquisa toda a população; <strong>amostra</strong> pesquisa um subconjunto representativo.',
        'Uma boa amostra evita <strong>vieses</strong> para permitir estimar o comportamento do todo.',
        'Variáveis <strong>qualitativas</strong> indicam categorias; <strong>quantitativas</strong> indicam valores numéricos.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 30,
        q: 'A pesquisa que ouve apenas uma <strong>parte representativa</strong> da população chama-se:',
        alts: [
          'Censitária',
          'Impossível',
          'Amostral',
          'Gráfica'
        ],
        correta: 2,
        res: 'Pesquisa amostral estuda um subconjunto (amostra) da população.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 30,
        q: 'Qual das opções é uma variável <strong>quantitativa</strong>?',
        alts: [
          'Sabor de sorvete',
          'Time de futebol',
          'Massa corporal em kg',
          'Mês de nascimento'
        ],
        correta: 2,
        res: 'Massa em kg é uma medida numérica, logo variável quantitativa.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 30,
        q: 'Entrevistar todos os alunos de uma única turma para concluir algo sobre a escola inteira pode causar:',
        alts: [
          'Viés de amostragem.',
          'Precisão absoluta.',
          'Um censo perfeito.',
          'Uma variável qualitativa.'
        ],
        correta: 0,
        res: 'A turma pode ter características diferentes do restante da escola, gerando viés.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 30,
        q: 'Em uma amostra de <strong>40 alunos</strong>, <strong>10</strong> preferem vôlei. Qual percentual prefere vôlei?',
        alts: [
          '10%',
          '20%',
          '40%',
          '25%'
        ],
        correta: 3,
        res: '10 ÷ 40 = 0,25 = 25%.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 30,
        q: 'Se <strong>30%</strong> de uma amostra de <strong>200 pessoas</strong> prefere leitura digital, quantas pessoas são?',
        alts: [
          '30',
          '60',
          '90',
          '120'
        ],
        correta: 1,
        res: '0,30 × 200 = 60 pessoas.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 60,
        q: 'Um exemplo típico de <strong>pesquisa censitária</strong> no Brasil é:',
        alts: [
          'Entrevista com 100 torcedores na saída do estádio.',
          'O Censo Demográfico do IBGE, que busca visitar todos os domicílios.',
          'Prova de uma degustação de suco em um mercado.',
          'Enquete com 10 seguidores em uma rede social.'
        ],
        correta: 1,
        res: 'O Censo Demográfico busca abranger toda a população do país.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 60,
        q: 'Qual das variáveis abaixo é <strong>qualitativa</strong>?',
        alts: [
          'Número de gols',
          'Distância até a escola',
          'Nota da prova',
          'Meio de transporte usado'
        ],
        correta: 3,
        res: 'Meio de transporte (ônibus, a pé, carro...) é uma categoria qualitativa.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 136–137',
        tempo: 60,
        q: 'Se 1 em cada 4 entrevistados prefere cinema, em uma população de <strong>1 200 pessoas</strong> estima-se:',
        alts: [
          '300',
          '200',
          '400',
          '600'
        ],
        correta: 0,
        res: '1/4 de 1 200 = 1 200 ÷ 4 = 300 pessoas.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 30,
        q: 'Num <strong>gráfico de setores</strong> (pizza), a soma de todos os ângulos centrais é sempre:',
        alts: [
          '100°',
          '360°',
          '270°',
          '180°'
        ],
        correta: 1,
        res: 'O círculo completo mede 360°.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 30,
        q: 'Para que situação o <strong>gráfico de setores</strong> é mais recomendado?',
        alts: [
          'Mostrar como um todo (100%) é dividido em partes proporcionais.',
          'Acompanhar a variação de temperatura hora a hora durante um mês.',
          'Comparar 40 categorias diferentes com valores quase iguais.',
          'Calcular a altura de um prédio.'
        ],
        correta: 0,
        res: 'O gráfico de setores destaca a participação proporcional de cada parte dentro de um todo de 100%.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 30,
        q: 'Em um gráfico de setores, a soma de todas as porcentagens das categorias deve fechar em:',
        alts: [
          '50%',
          '90%',
          '100%',
          '360%'
        ],
        correta: 2,
        res: 'Todas as fatias compõem o todo, logo somam 100%.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 30,
        q: 'Metade de um gráfico de setores (<strong>50%</strong>) corresponde a um ângulo central de:',
        alts: [
          '90°',
          '180°',
          '120°',
          '360°'
        ],
        correta: 1,
        res: '50% de 360° = 360° ÷ 2 = 180° (meia volta).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 30,
        q: 'Um setor representa <strong>25%</strong> de uma pesquisa. Qual é o seu <strong>ângulo central</strong>?',
        alts: [
          '45°',
          '72°',
          '120°',
          '90°'
        ],
        correta: 3,
        res: '25% = 1/4 de 360° = 90° (um ângulo reto).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 30,
        q: 'Qual é o ângulo central correspondente a <strong>10%</strong> de um gráfico de setores?',
        alts: [
          '10°',
          '18°',
          '45°',
          '36°'
        ],
        correta: 3,
        res: '0,10 × 360° = 36°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 60,
        q: 'Qual relação permite converter corretamente uma porcentagem <strong>p%</strong> em ângulo central?',
        alts: [
          '(p ÷ 360) × 100°',
          '(p ÷ 100) × 360°',
          'p × 360°',
          'p + 260°'
        ],
        correta: 1,
        res: 'A fração p/100 aplicada à volta completa (360°) dá o ângulo do setor.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 60,
        q: 'Observe o gráfico de setores da figura. Qual categoria corresponde ao ângulo de <strong>90°</strong>?',
        svg: svgSetores([{p:50,l:'Futebol',c:'#2563EB'},{p:25,l:'Vôlei',c:'#10B981'},{p:15,l:'Basquete',c:'#F59E0B'},{p:10,l:'Natação',c:'#8B5CF6'}], 'Esporte preferido', 'Gráfico de setores: Futebol 50%, Vôlei 25%, Basquete 15%, Natação 10%'),
        alts: [
          'Futebol',
          'Basquete',
          'Vôlei',
          'Natação'
        ],
        correta: 2,
        res: 'Um setor de 90° corresponde a 90°/360° = 25% do círculo — na figura, Vôlei (25%).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 60,
        q: 'Um setor de um gráfico de pizza tem ângulo central de <strong>72°</strong>. Qual porcentagem ele representa?',
        alts: [
          '20%',
          '15%',
          '25%',
          '30%'
        ],
        correta: 0,
        res: '72° ÷ 360° = 1/5 = 0,20 = 20%.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 60,
        q: 'Numa pesquisa com <strong>400 estudantes</strong>, um setor representa <strong>35%</strong>. Quantos estudantes estão nessa categoria?',
        alts: [
          '70',
          '105',
          '140',
          '175'
        ],
        correta: 2,
        res: '0,35 × 400 = 140 estudantes.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 90,
        q: 'No mesmo gráfico de setores com <strong>3 categorias</strong>, duas delas ocupam <strong>126°</strong> e <strong>162°</strong>. Qual é a porcentagem da terceira categoria?',
        alts: [
          '20%',
          '15%',
          '25%',
          '30%'
        ],
        correta: 0,
        res: 'Terceiro ângulo = 360° − (126° + 162°) = 360° − 288° = 72°. Como 72°/360° = 20%.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 138–139',
        tempo: 90,
        q: 'Em uma pesquisa com <strong>180 pessoas</strong>, <strong>45</strong> escolheram “Ficção”. Qual será o ângulo central desse setor no gráfico?',
        alts: [
          '45°',
          '72°',
          '120°',
          '90°'
        ],
        correta: 3,
        res: 'Fração = 45/180 = 1/4 = 25%. Ângulo = 1/4 × 360° = 90°.'
      }
    ]
  };

  // =========================================================================
  // 9. 7ef-l06-mod-140  — Aplicação de pesquisa estatística
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-140'] = {
    titulo: 'Aplicação de pesquisa estatística',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulo 140',
    moduloAnterior: 'Gráfico de setores',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 138 e 139',
      titulo: 'O Essencial: Gráfico de Setores',
      mapaSvg: svgMapa('Gráfico de', 'Setores (Pizza)', 'Mapa mental dos Módulos 138 e 139: Gráfico de setores', ['1. TODO = 100%', 'As fatias somam', '100% e 360°'], ['2. FÓRMULA DO ÂNGULO', 'Ângulo = (p / 100) · 360°', 'Regra de três simples'], ['3. MARCOS RÁPIDOS', '50% = 180° • 25% = 90°', '10% = 36° • 20% = 72°'], ['4. USO IDEAL', 'Destacar partes de um', 'todo com poucas categorias']),
      pontos: [
        'O círculo completo vale <strong>100%</strong> ou <strong>360°</strong>.',
        'Para achar o ângulo central: <strong>Ângulo = (p ÷ 100) × 360°</strong>.',
        'Referências rápidas: <strong>50% = 180°</strong>, <strong>25% = 90°</strong>, <strong>10% = 36°</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 30,
        q: 'No gráfico de setores, a volta completa corresponde a:',
        alts: [
          '100°',
          '360°',
          '270°',
          '180°'
        ],
        correta: 1,
        res: 'Uma circunferência inteira tem 360°.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 30,
        q: 'Uma fatia de <strong>90°</strong> equivale a qual parte do gráfico de setores?',
        alts: [
          'Metade (50%)',
          'Um quinto (20%)',
          'Um décimo (10%)',
          'Um quarto (25%)'
        ],
        correta: 3,
        res: '90° ÷ 360° = 1/4 = 25%.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 30,
        q: 'Em um gráfico de setores bem construído, as porcentagens das fatias devem somar:',
        alts: [
          '100%',
          '50%',
          '180%',
          '360%'
        ],
        correta: 0,
        res: 'O todo corresponde sempre a 100%.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 30,
        q: 'Qual é o ângulo central de um setor de <strong>20%</strong>?',
        alts: [
          '36°',
          '60°',
          '72°',
          '90°'
        ],
        correta: 2,
        res: '0,20 × 360° = 72°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 30,
        q: 'Um setor ocupa <strong>180°</strong> do círculo. Qual é a porcentagem dessa categoria?',
        alts: [
          '25%',
          '40%',
          '50%',
          '60%'
        ],
        correta: 2,
        res: '180° ÷ 360° = 1/2 = 50%.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 60,
        q: 'Se um gráfico de pizza mostra duas fatias de <strong>40%</strong> e <strong>35%</strong>, quanto resta para a última fatia?',
        alts: [
          '25%',
          '20%',
          '15%',
          '30%'
        ],
        correta: 0,
        res: '100% − (40% + 35%) = 100% − 75% = 25%.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 60,
        q: 'Cada <strong>1%</strong> em um gráfico de setores corresponde a quantos graus?',
        alts: [
          '1°',
          '36°',
          '10°',
          '3,6°'
        ],
        correta: 3,
        res: '360° ÷ 100 = 3,6° por 1%.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 138–139',
        tempo: 60,
        q: 'Em uma turma de <strong>40 alunos</strong>, um setor tem <strong>36°</strong>. Quantos alunos representa?',
        alts: [
          '2 alunos',
          '4 alunos',
          '8 alunos',
          '10 alunos'
        ],
        correta: 1,
        res: '36° = 10%. 10% de 40 = 4 alunos.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 30,
        q: 'Qual é a <strong>primeira etapa</strong> de uma pesquisa estatística planejada?',
        alts: [
          'Construir o gráfico antes de ouvir as pessoas.',
          'Apagar os dados que deram menor valor.',
          'Definir o objetivo, a pergunta da pesquisa e o público (população/amostra).',
          'Dividir todos os números por 360.'
        ],
        correta: 2,
        res: 'Toda pesquisa começa definindo o que queremos investigar, para quem e como coletaremos os dados.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 30,
        q: 'Na tabela de frequências, o que significa a <strong>frequência absoluta</strong>?',
        alts: [
          'O número exato de vezes que uma resposta apareceu na coleta.',
          'O ângulo em graus no gráfico de setores.',
          'A diferença entre o maior e o menor dado.',
          'A porcentagem sempre igual a 100%.'
        ],
        correta: 0,
        res: 'Frequência absoluta (f_abs) é a contagem simples de ocorrências de cada categoria.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 30,
        q: 'Como se calcula a <strong>frequência relativa percentual</strong> de uma categoria?',
        alts: [
          '(Total ÷ f_abs) × 100%',
          'f_abs × 360',
          'f_abs + Total',
          '(f_abs ÷ Total) × 100%'
        ],
        correta: 3,
        res: 'f_rel = (frequência absoluta ÷ total de respostas) × 100%.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 30,
        q: 'A soma de todas as frequências relativas de uma tabela completa deve ser igual a:',
        alts: [
          '0%',
          '100% (ou 1)',
          '50%',
          'O dobro do total'
        ],
        correta: 1,
        res: 'As partes cobrem todo o conjunto de respostas: soma = 1 (ou 100%).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 30,
        q: 'Em uma pesquisa com <strong>50 alunos</strong>, <strong>15</strong> escolheram música pop. Qual é a frequência relativa dessa resposta?',
        alts: [
          '30%',
          '25%',
          '15%',
          '35%'
        ],
        correta: 0,
        res: '15 ÷ 50 = 0,30 = 30%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 30,
        q: 'Observe a tabela de pesquisa da figura. Qual é o <strong>total</strong> de entrevistados?',
        svg: svgTabelaFreq('Lanche Preferido (Turma 7A)', [['Salgado','16','40%'],['Fruta','12','30%'],['Sanduíche','8','20%'],['Iogurte','4','10%']], 'Tabela com Salgado 16, Fruta 12, Sanduíche 8, Iogurte 4'),
        alts: [
          '30',
          '35',
          '40',
          '50'
        ],
        correta: 2,
        res: 'Total = 16 + 12 + 8 + 4 = 40 entrevistados.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 60,
        q: 'Depois de coletar as respostas brutas de um questionário, qual etapa vem logo em seguida?',
        alts: [
          'Inventar uma conclusão.',
          'Organizar e tabular os dados (contagem e tabela de frequências).',
          'Descartar metade das respostas.',
          'Esconder a fonte dos dados.'
        ],
        correta: 1,
        res: 'A tabulação organiza os dados brutos em tabela para facilitar a análise e os gráficos.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 60,
        q: 'Uma boa <strong>comunicação final</strong> de uma pesquisa estatística deve conter:',
        alts: [
          'Apenas uma frase sem números.',
          'Somente porcentagens sem dizer o tema.',
          'Apenas os resultados que agradam o pesquisador.',
          'Título claro, gráfico/tabela adequados, fonte/total entrevistado e conclusão fiel aos dados.'
        ],
        correta: 3,
        res: 'Clareza, transparência do total pesquisado e coerência com os dados garantem credibilidade.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 60,
        q: 'Em uma tabela com <strong>80 respostas</strong>, uma categoria tem frequência relativa de <strong>15%</strong>. Qual é a sua frequência absoluta?',
        alts: [
          '8',
          '18',
          '15',
          '12'
        ],
        correta: 3,
        res: '0,15 × 80 = 12 respostas.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 60,
        q: 'Numa enquete com <strong>25 pessoas</strong>, <strong>9</strong> responderam “Sim”. Qual é a frequência relativa de “Não” (considerando só Sim/Não)?',
        alts: [
          '36%',
          '64%',
          '50%',
          '72%'
        ],
        correta: 1,
        res: 'Não = 25 − 9 = 16. f_rel = 16 ÷ 25 = 0,64 = 64%.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 90,
        q: 'Ao arredondar frequências relativas para 1 casa decimal, por que a soma pode eventualmente dar <strong>99,9%</strong> ou <strong>100,1%</strong>?',
        alts: [
          'Porque porcentagens podem somar qualquer valor.',
          'Porque a pesquisa está completamente errada.',
          'Por causa de pequenos desvios de arredondamento, embora o valor exato feche sempre em 100%.',
          'Porque faltou multiplicar por 360°.'
        ],
        correta: 2,
        res: 'Arredondamentos decimais podem gerar diferenças de ±0,1%, mas a soma exata das frações é sempre 1 (100%).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 140',
        tempo: 90,
        q: 'Numa pesquisa escolar sobre leitura: <strong>18</strong> leram até 2 livros, <strong>27</strong> leram de 3 a 5, e o restante — <strong>25%</strong> do total — leu mais de 5 livros. Quantas pessoas participaram?',
        alts: [
          '60',
          '50',
          '72',
          '80'
        ],
        correta: 0,
        res: 'Os 18 + 27 = 45 alunos correspondem a 75% (100% − 25%). Se 75% = 45, então 25% = 15 e 100% = 60 alunos.'
      }
    ]
  };

  // =========================================================================
  // 10. 7ef-l06-mod-141-142 (OPENER) — Gráfico de barras e colunas
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-141-142'] = {
    titulo: 'Gráfico de barras e colunas',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 141 e 142',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 30,
        q: 'No <strong>gráfico de colunas</strong>, a altura de cada retângulo vertical é proporcional a quê?',
        alts: [
          'À frequência (ou valor) daquela categoria.',
          'À cor escolhida pelo autor.',
          'À ordem alfabética da palavra.',
          'A um número fixo de 100.'
        ],
        correta: 0,
        res: 'Cada coluna representa uma categoria, e sua altura/comprimento é proporcional ao valor correspondente.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 30,
        q: 'Qual é a principal diferença visual entre um <strong>gráfico de colunas</strong> e um <strong>gráfico de barras</strong>?',
        alts: [
          'Barras não podem ter legenda.',
          'Barras só mostram porcentagens; colunas só mostram temperaturas.',
          'Colunas não têm escala numérica.',
          'Colunas são verticais; barras são horizontais.'
        ],
        correta: 3,
        res: 'Ambos comparam categorias discretas: colunas dispõem retângulos na vertical; barras, na horizontal.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 30,
        q: 'Por que o eixo numérico de um gráfico de colunas deve normalmente <strong>começar no zero</strong>?',
        alts: [
          'Para deixar o gráfico menor.',
          'Para evitar distorção visual que exagera pequenas diferenças entre as categorias.',
          'Porque não existem números maiores que zero.',
          'Porque o zero apaga a legenda.'
        ],
        correta: 1,
        res: 'Um eixo truncado (ex.: começando em 80) faz uma barra de 90 parecer muito maior do que uma de 85.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 30,
        q: 'Qual elemento é indispensável para entender o tema e a medida de um gráfico de barras ou colunas?',
        alts: [
          'Título claro, eixos rotulados e fonte dos dados',
          'Fundo colorido',
          'Efeito 3D com sombra',
          'Bordas tracejadas'
        ],
        correta: 0,
        res: 'Título, rótulos dos eixos (com unidade) e fonte permitem leitura correta e confiável.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 30,
        q: 'Observe o gráfico de colunas da figura. Qual mês teve <strong>mais livros emprestados</strong>?',
        svg: svgBarras([{l:'Mar',v:25},{l:'Abr',v:35},{l:'Mai',v:45},{l:'Jun',v:30}], 'Livros emprestados na biblioteca', true, 'Gráfico de colunas: Março 25, Abril 35, Maio 45, Junho 30'),
        alts: [
          'Março',
          'Abril',
          'Maio',
          'Junho'
        ],
        correta: 2,
        res: 'A coluna mais alta é a de Maio (45 livros).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 30,
        q: 'Com base no mesmo gráfico de colunas (Mar: 25, Abr: 35, Mai: 45, Jun: 30), qual é o <strong>total</strong> de empréstimos nos quatro meses?',
        alts: [
          '120 livros',
          '135 livros',
          '125 livros',
          '145 livros'
        ],
        correta: 1,
        res: '25 + 35 + 45 + 30 = 135 livros.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 60,
        q: 'Num gráfico de barras comparando duas cidades, o eixo horizontal começa em <strong>90</strong> e vai até <strong>100</strong>. A cidade A tem valor 98 e a cidade B tem valor 92. Visualmente, a barra de A parece:',
        alts: [
          'Apenas um pouco maior (cerca de 6% maior).',
          'Menor que a de B.',
          'Exatamente do mesmo tamanho.',
          'Quatro vezes maior que a de B, gerando uma impressão exagerada.'
        ],
        correta: 3,
        res: 'Partindo do 90: (98 − 90) = 8 e (92 − 90) = 2. O comprimento visual fica 4× maior, distorcendo a razão real (98/92 ≈ 1,07).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 60,
        q: 'Quando é especialmente útil usar <strong>gráfico de barras horizontais</strong> em vez de colunas verticais?',
        alts: [
          'Apenas quando há exatamente duas categorias.',
          'Quando não há dados para representar.',
          'Quando queremos esconder a escala.',
          'Quando os nomes das categorias são longos, facilitando a leitura na horizontal.'
        ],
        correta: 3,
        res: 'Barras horizontais acomodam rótulos longos (ex.: nomes de cidades ou países) sem inclinar o texto.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 60,
        q: 'Em um gráfico de colunas, cada marcação vertical sobe de <strong>15 em 15</strong> unidades. Se uma coluna atinge a <strong>4ª marcação acima do zero</strong>, qual valor ela representa?',
        alts: [
          '45',
          '60',
          '50',
          '75'
        ],
        correta: 1,
        res: '4 × 15 = 60 unidades.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 60,
        q: 'Num gráfico de colunas agrupadas, a turma A fez <strong>28 pontos</strong> e a turma B fez <strong>40 pontos</strong> na gincana. Qual é a diferença percentual aproximada usando B como base?',
        alts: [
          '12%',
          '25%',
          '30%',
          '40%'
        ],
        correta: 2,
        res: 'Diferença = 40 − 28 = 12. Em relação a B (40): 12 ÷ 40 = 0,30 = 30%.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 90,
        q: 'Uma propaganda mostra duas colunas: Produto X (valor 102) e Produto Y (valor 100), com eixo vertical iniciando em <strong>99</strong>. Qual crítica matemática é mais precisa?',
        alts: [
          'A diferença real é de apenas 2 unidades (2%), mas o corte do eixo faz X parecer 3× maior que Y.',
          'As colunas têm que ter sempre a mesma largura e altura.',
          'Produtos não podem ser colocados em gráficos.',
          'O gráfico deveria mostrar números negativos.'
        ],
        correta: 0,
        res: 'Com eixo iniciando em 99, X tem altura visual 3 e Y tem altura visual 1 — distorcendo uma vantagem real de apenas 2%.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 141–142',
        tempo: 90,
        q: 'Em um gráfico de barras, a barra mais longa mede <strong>8 cm</strong> no papel e representa <strong>240 alunos</strong>. Quanto deve medir uma barra que representa <strong>150 alunos</strong>?',
        alts: [
          '4 cm',
          '6 cm',
          '5 cm',
          '6,5 cm'
        ],
        correta: 2,
        res: 'Escala: 240 ÷ 8 = 30 alunos por cm. Logo, 150 ÷ 30 = 5 cm.'
      }
    ]
  };

  // =========================================================================
  // 11. 7ef-l06-mod-143-144  — Gráfico de linhas
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-143-144'] = {
    titulo: 'Gráfico de linhas',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 143 e 144',
    moduloAnterior: 'Gráfico de barras e colunas',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 141 e 142',
      titulo: 'O Essencial: Gráfico de Barras e Colunas',
      mapaSvg: svgMapa('Barras e', 'Colunas', 'Mapa mental dos Módulos 141 e 142: Gráfico de barras e colunas', ['1. PROPORÇÃO', 'Altura/comprimento', 'proporcional ao valor'], ['2. ORIENTAÇÃO', 'Colunas = verticais', 'Barras = horizontais'], ['3. EIXO NO ZERO', 'Evita distorção visual', 'e exagero nas diferenças'], ['4. USO IDEAL', 'Comparar categorias', 'discretas com clareza']),
      pontos: [
        'A altura (colunas) ou comprimento (barras) é <strong>proporcional à frequência</strong> da categoria.',
        'Colunas são <strong>verticais</strong>; barras são <strong>horizontais</strong> (ótimas para nomes longos).',
        'Sempre confira se o eixo numérico <strong>começa no zero</strong> para evitar distorção visual.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 30,
        q: 'Gráficos de barras e colunas são ideais principalmente para:',
        alts: [
          'Comparar categorias discretas.',
          'Substituir equações.',
          'Esconder a escala.',
          'Desenhar polígonos.'
        ],
        correta: 0,
        res: 'Barras e colunas comparam valores de categorias distintas de forma direta.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 30,
        q: 'Quando o eixo vertical de um gráfico de colunas é cortado acima do zero (ex.: começa em 50), isso pode:',
        alts: [
          'Melhorar a precisão.',
          'Impedir a leitura do título.',
          'Exagerar visualmente pequenas diferenças.',
          'Trocar colunas por setores.'
        ],
        correta: 2,
        res: 'O eixo truncado altera a proporção visual entre as colunas.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 30,
        q: 'Em um gráfico de barras horizontais, as categorias costumam ficar listadas no:',
        alts: [
          'Rodapé sem números.',
          'Título apenas.',
          'Eixo vertical.',
          'Centro do círculo.'
        ],
        correta: 2,
        res: 'Nas barras horizontais, os nomes das categorias ficam no eixo vertical e os valores no horizontal.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 30,
        q: 'Se 4 colunas representam respectivamente <strong>10, 20, 15 e 25</strong> alunos, quantos alunos há no total?',
        alts: [
          '70',
          '60',
          '55',
          '75'
        ],
        correta: 0,
        res: '10 + 20 + 15 + 25 = 70 alunos.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 30,
        q: 'Num gráfico de colunas, a categoria A tem valor <strong>48</strong> e a categoria B tem valor <strong>32</strong>. Qual é a diferença entre elas?',
        alts: [
          '12',
          '20',
          '18',
          '16'
        ],
        correta: 3,
        res: '48 − 32 = 16.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 60,
        q: 'Para que o leitor não se engane com a largura das colunas em um gráfico, todas as colunas devem ter:',
        alts: [
          'Larguras proporcionais às cores.',
          'A mesma largura.',
          'Largura sempre igual ao dobro da altura.',
          'Largura diferente para cada item.'
        ],
        correta: 1,
        res: 'Manter a mesma largura garante que apenas a altura represente o valor da categoria.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 60,
        q: 'A escala do eixo vertical de um gráfico vai de <strong>0 a 100</strong> em intervalos iguais de 20. Quais são os números marcados no eixo?',
        alts: [
          '0, 10, 20, 40, 100',
          '0, 20, 40, 60, 80, 100',
          '0, 25, 50, 75, 100',
          '20, 30, 40, 50, 60'
        ],
        correta: 1,
        res: 'Intervalos constantes de 20 a partir do 0: 0, 20, 40, 60, 80, 100.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 141–142',
        tempo: 60,
        q: 'Em um gráfico, cada centímetro de altura vale <strong>40 unidades</strong>. Uma coluna de <strong>3,5 cm</strong> representa:',
        alts: [
          '120 unidades',
          '160 unidades',
          '150 unidades',
          '140 unidades'
        ],
        correta: 3,
        res: '3,5 × 40 = 140 unidades.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 30,
        q: 'Para que tipo de dado o <strong>gráfico de linhas</strong> é mais adequado?',
        alts: [
          'Divisão de um todo em 100%.',
          'Preferência entre sabores de pizza.',
          'Comparação de áreas de polígonos.',
          'Evolução de uma grandeza ao longo do tempo (séries temporais).'
        ],
        correta: 3,
        res: 'O gráfico de linhas evidencia tendências de subida, queda ou estabilidade ao longo do tempo.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 30,
        q: 'Num gráfico de linhas, um segmento que <strong>sobe da esquerda para a direita</strong> indica:',
        alts: [
          'Estabilidade (valor constante).',
          'Crescimento (aumento) naquele intervalo.',
          'Queda (redução) naquele intervalo.',
          'Ausência de dados.'
        ],
        correta: 1,
        res: 'Subida da esquerda para a direita mostra aumento do valor de um período para o seguinte.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 30,
        q: 'O que significa um segmento <strong>horizontal</strong> (totalmente plano) em um gráfico de linhas?',
        alts: [
          'O valor permaneceu constante naquele intervalo.',
          'A grandeza caiu a zero.',
          'O gráfico está invertido.',
          'Houve aumento máximo.'
        ],
        correta: 0,
        res: 'Inclinação zero indica variação nula — o valor se manteve estável.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 30,
        q: 'Quando um segmento de reta é <strong>mais inclinado</strong> para cima do que outro (no mesmo intervalo de tempo), isso mostra:',
        alts: [
          'Nenhuma variação.',
          'Crescimento mais lento.',
          'Crescimento mais rápido.',
          'Erro de escala.'
        ],
        correta: 2,
        res: 'Maior inclinação (declividade) significa maior taxa de variação no mesmo intervalo.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 30,
        q: 'Observe o gráfico de linhas da figura. Entre quais meses houve a <strong>maior subida</strong> de temperatura?',
        svg: svgLinhas([{l:'Jan',v:18},{l:'Fev',v:22},{l:'Mar',v:20},{l:'Abr',v:28},{l:'Mai',v:26}], 'Temperatura média (°C)', 'Gráfico de linhas: Jan 18, Fev 22, Mar 20, Abr 28, Mai 26'),
        alts: [
          'Jan → Fev',
          'Mar → Abr',
          'Fev → Mar',
          'Abr → Mai'
        ],
        correta: 1,
        res: 'De Mar (20 °C) para Abr (28 °C) subiu 8 °C — maior inclinação e maior variação positiva.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 30,
        q: 'Ainda no gráfico da figura (Jan: 18, Fev: 22, Mar: 20, Abr: 28, Mai: 26), qual foi a variação de temperatura de <strong>Jan para Mai</strong>?',
        alts: [
          'Aumentou 6 °C',
          'Não variou',
          'Diminuiu 2 °C',
          'Aumentou 8 °C'
        ],
        correta: 3,
        res: '26 °C − 18 °C = +8 °C (aumento de 8 °C).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 60,
        q: 'Em um gráfico de linhas com <strong>duas curvas</strong> (ex.: vendas da Loja A e da Loja B), o que significa o ponto onde as duas linhas <strong>se cruzam</strong>?',
        alts: [
          'Houve erro no desenho.',
          'Ambas as lojas fecharam.',
          'A Loja A sempre vence depois dali.',
          'Nesse instante, as duas lojas tiveram exatamente o mesmo valor.'
        ],
        correta: 3,
        res: 'O cruzamento indica igualdade de valores entre as duas séries naquele momento.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 60,
        q: 'Por que não faz sentido ligar por uma linha pontos de categorias sem ordem temporal (ex.: “maçã”, “banana”, “uva”)?',
        alts: [
          'Porque frutas não têm quantidade.',
          'Porque não existe continuidade ou transição entre categorias independentes.',
          'Porque linhas só aceitam números negativos.',
          'Porque é proibido usar cores.'
        ],
        correta: 1,
        res: 'Segmentos de linha sugerem evolução contínua ou tendência entre pontos ordenados (como o tempo).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 60,
        q: 'As vendas de uma loja caíram de <strong>120</strong> unidades em janeiro para <strong>90</strong> em março. Qual foi a queda média por mês (de jan a mar)?',
        alts: [
          '10 unidades/mês',
          '20 unidades/mês',
          '15 unidades/mês',
          '30 unidades/mês'
        ],
        correta: 2,
        res: 'Queda total = 120 − 90 = 30 unidades em 2 meses ⇒ 30 ÷ 2 = 15 unidades por mês.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 60,
        q: 'Se o nível de um reservatório subiu de <strong>40%</strong> para <strong>55%</strong> em 3 horas, mantendo esse ritmo, em mais <strong>2 horas</strong> ele estará em:',
        alts: [
          '65%',
          '60%',
          '70%',
          '75%'
        ],
        correta: 0,
        res: 'Taxa = 15% ÷ 3 h = 5% por hora. Em mais 2 h: 55% + 10% = 65%.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 90,
        q: 'Um gráfico de linhas tem os meses no eixo horizontal fora de ordem (Jan, Mar, Fev, Abr) mas mantém o espaçamento igual. Por que isso compromete a leitura?',
        alts: [
          'Porque a curva desaparece.',
          'Porque o eixo horizontal só pode ter números pares.',
          'Porque quebra a sequência cronológica e distorce as tendências de crescimento e queda.',
          'Não compromete em nada.'
        ],
        correta: 2,
        res: 'Séries temporais exigem eixo horizontal em ordem cronológica e intervalos coerentes.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 143–144',
        tempo: 90,
        q: 'O faturamento de uma empresa variou: <strong>2023: R$ 80 mil</strong>; <strong>2024: R$ 100 mil</strong>; <strong>2025: R$ 120 mil</strong>; <strong>2026: R$ 110 mil</strong>. Qual foi a variação percentual de 2023 para 2024 e de 2024 para 2025?',
        alts: [
          '+25% de 2023→2024 e +20% de 2024→2025.',
          'Ambas cresceram 25%.',
          'Ambas cresceram 20%.',
          '+20% de 2023→2024 e +25% de 2024→2025.'
        ],
        correta: 0,
        res: '2023→2024: +20/80 = +25%. 2024→2025: +20/100 = +20%. Mesmo aumento absoluto (+20 mil), porcentagens distintas!'
      }
    ]
  };

  // =========================================================================
  // 12. 7ef-l06-mod-145  — Comparações de gráficos
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-145'] = {
    titulo: 'Comparações de gráficos',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulo 145',
    moduloAnterior: 'Gráfico de linhas',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 143 e 144',
      titulo: 'O Essencial: Gráfico de Linhas',
      mapaSvg: svgMapa('Gráfico', 'de Linhas', 'Mapa mental dos Módulos 143 e 144: Gráfico de linhas', ['1. SÉRIES TEMPORAIS', 'Evolução ao longo de', 'horas, dias, meses, anos'], ['2. INCLINAÇÃO', 'Mais inclinado =', 'variação mais rápida'], ['3. TENDÊNCIA', 'Sobe: crescimento', 'Plano: estável • Desce: queda'], ['4. DUAS CURVAS', 'Cruzamento indica', 'valores iguais no instante']),
      pontos: [
        'O gráfico de linhas é ideal para <strong>séries temporais</strong> (variação ao longo do tempo).',
        '<strong>Inclinação maior</strong> representa uma variação mais rápida no mesmo intervalo.',
        'Segmento <strong>horizontal</strong> indica estabilidade (variação nula).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 30,
        q: 'Qual é o melhor gráfico para mostrar a evolução mensal da conta de luz durante o ano?',
        alts: [
          'Setores',
          'Pictograma sem escala',
          'Linhas',
          'Tabela de nomes'
        ],
        correta: 2,
        res: 'A conta de luz mês a mês é uma série temporal — gráfico de linhas evidencia a tendência.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 30,
        q: 'Num gráfico de linhas, um trecho que <strong>desce</strong> indica:',
        alts: [
          'Aumento.',
          'Valor constante.',
          'Queda.',
          'Erro.'
        ],
        correta: 2,
        res: 'Descida da esquerda para a direita mostra diminuição.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 30,
        q: 'Quando duas linhas de um gráfico se encontram no mesmo ponto, podemos concluir que:',
        alts: [
          'As duas séries tiveram o mesmo valor naquele momento.',
          'Uma delas é negativa.',
          'O total virou zero.',
          'O eixo foi truncado.'
        ],
        correta: 0,
        res: 'Interseção de duas curvas significa igualdade de valores naquele instante.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 30,
        q: 'A massa de um filhote subiu de <strong>2 kg</strong> na semana 1 para <strong>5 kg</strong> na semana 4. O aumento total foi de:',
        alts: [
          '2 kg',
          '7 kg',
          '5 kg',
          '3 kg'
        ],
        correta: 3,
        res: '5 − 2 = 3 kg.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 30,
        q: 'Se a temperatura caiu de <strong>29 °C</strong> às 14h para <strong>21 °C</strong> às 20h, qual foi a variação?',
        alts: [
          '+8 °C',
          '−8 °C',
          '−6 °C',
          '+21 °C'
        ],
        correta: 1,
        res: '21 − 29 = −8 °C (queda de 8 °C).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 60,
        q: 'Entre dois trechos subindo no mesmo intervalo de 1 hora, aquele que está <strong>mais em pé (mais inclinado)</strong> mostra:',
        alts: [
          'Menos variação.',
          'Maior velocidade de aumento.',
          'Nenhuma diferença.',
          'Queda brusca.'
        ],
        correta: 1,
        res: 'Maior inclinação corresponde a maior variação por unidade de tempo.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 60,
        q: 'Qual eixo costuma abrigar o <strong>tempo</strong> em um gráfico de linhas?',
        alts: [
          'Fora do gráfico.',
          'Eixo vertical (y).',
          'Apenas o título.',
          'Eixo horizontal (x).'
        ],
        correta: 3,
        res: 'Por convenção, o tempo corre da esquerda para a direita no eixo horizontal.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 143–144',
        tempo: 60,
        q: 'Um reservatório tinha <strong>500 L</strong> às 8h, <strong>650 L</strong> às 9h e <strong>650 L</strong> às 10h. Entre 9h e 10h, a linha fica:',
        alts: [
          'Horizontal (constante).',
          'Descendo.',
          'Subindo.',
          'Vertical.'
        ],
        correta: 0,
        res: 'Como o valor permaneceu em 650 L, a inclinação é zero (linha horizontal).'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 30,
        q: 'Qual é a combinação correta entre <strong>objetivo</strong> e <strong>tipo de gráfico</strong>?',
        alts: [
          'Evolução no tempo → Gráfico de setores.',
          'Partes de um todo (100%) → Gráfico de setores.',
          'Comparação de 12 categorias distintas → Gráfico de linhas.',
          'Proporção percentual do orçamento → Apenas texto corrido.'
        ],
        correta: 1,
        res: 'Partes de 100% → Setores; Tempo → Linhas; Categorias discretas → Colunas/Barras.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 30,
        q: 'Um jornal quer mostrar a <strong>variação do preço da cesta básica mês a mês</strong> nos últimos 12 meses. O gráfico mais adequado é:',
        alts: [
          'Linhas',
          'Setores (pizza)',
          'Diagrama de Venn',
          'Árvore de possibilidades'
        ],
        correta: 0,
        res: 'Variação ao longo do tempo (12 meses) é melhor representada em gráfico de linhas.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 30,
        q: 'Para comparar a <strong>população de 5 países</strong> em um único ano, qual gráfico facilita mais a comparação direta?',
        alts: [
          'Setores com 100% fora do contexto',
          'Linhas',
          'Barras ou colunas',
          'Esboço livre'
        ],
        correta: 2,
        res: 'Categorias discretas (países) num mesmo instante são mais claras em barras ou colunas.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 30,
        q: 'Na leitura crítica de um gráfico publicado na mídia, o que devemos verificar <strong>primeiro</strong>?',
        alts: [
          'Apenas se as cores são bonitas.',
          'Título, fonte, unidade, período e se a escala começa no zero.',
          'Se há efeito 3D.',
          'Se o gráfico ocupa meia folha.'
        ],
        correta: 1,
        res: 'Fonte, unidade, período e integridade da escala evitam cair em manipulações visuais.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 30,
        q: 'Um gráfico de setores mostra apenas 3 itens: <strong>45%</strong>, <strong>30%</strong> e <strong>35%</strong>. Qual inconsistência você identifica?',
        alts: [
          'Não há nenhum erro.',
          'Setores não podem usar porcentagem.',
          'Falta um quarto item negativo.',
          'As porcentagens somam 110%, acima do todo de 100%.'
        ],
        correta: 3,
        res: '45% + 30% + 35% = 110%. Num gráfico de setores de categorias excludentes, a soma deve ser 100%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 30,
        q: 'Em uma pesquisa de <strong>200 alunos</strong>, 50% preferem Futebol, 25% Vôlei e 25% Basquete. Quantos alunos escolheram Vôlei?',
        alts: [
          '25',
          '100',
          '75',
          '50'
        ],
        correta: 3,
        res: '25% de 200 = 200 ÷ 4 = 50 alunos.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 60,
        q: 'Por que um <strong>gráfico de setores em 3D</strong> inclinado costuma ser criticado na Estatística?',
        alts: [
          'Porque ele apaga os títulos.',
          'Porque a perspectiva faz as fatias da frente parecerem maiores que as de trás com o mesmo percentual.',
          'Porque só permite 2 categorias.',
          'Porque ocupa menos memória.'
        ],
        correta: 1,
        res: 'O efeito 3D em perspectiva distorce visualmente áreas e ângulos.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 60,
        q: 'Um gráfico de barras usa <strong>ícones de tamanhos diferentes</strong> (pictograma) onde dobrar a altura do ícone também dobra sua largura. Qual é o efeito enganoso?',
        alts: [
          'O ícone fica invisível.',
          'A área fica igual.',
          'A área do ícone fica 4 vezes maior, exagerando o dobro real.',
          'Não existe nenhum efeito visual.'
        ],
        correta: 2,
        res: 'Ao escalar altura e largura por 2, a área cresce 2² = 4×, enganando o olho do leitor.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 60,
        q: 'Um gráfico de colunas mostra vendas em <strong>milhares de reais</strong>: Q1 = 4, Q2 = 6, Q3 = 5, Q4 = 9. Qual foi a venda total do ano em reais?',
        alts: [
          'R$ 24 000',
          'R$ 2 400',
          'R$ 24',
          'R$ 240 000'
        ],
        correta: 0,
        res: '4 + 6 + 5 + 9 = 24. Como a unidade é milhares de reais: 24 × 1 000 = R$ 24 000.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 60,
        q: 'Comparando duas pesquisas: Escola A (amostra 100, 60 gostam de leitura) e Escola B (amostra 400, 200 gostam de leitura). Qual tem maior <strong>percentual</strong>?',
        alts: [
          'As duas empatam.',
          'Escola B (200 > 60).',
          'Escola A (60% > 50%).',
          'Não é possível comparar.'
        ],
        correta: 2,
        res: 'A: 60/100 = 60%. B: 200/400 = 50%. Porcentagem permite comparar amostras de tamanhos diferentes!'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 90,
        q: 'Um candidato diz que o desemprego “caiu vertiginosamente” mostrando um gráfico de linhas de <strong>10,4% para 10,1%</strong> com eixo vertical indo apenas de <strong>10,0% a 10,5%</strong>. A análise correta é:',
        alts: [
          'Houve uma queda pequena (0,3 ponto percentual), amplificada visualmente pelo eixo muito recortado.',
          'A queda foi de 50%.',
          'O gráfico prova que o desemprego zerou.',
          'Gráficos de linha não aceitam números decimais.'
        ],
        correta: 0,
        res: 'Ler sempre a escala do eixo evita confundir uma oscilação pequena com uma grande transformação.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 145',
        tempo: 90,
        q: 'Num gráfico de setores com <strong>5 fatias</strong>, quatro delas correspondem a <strong>1/4, 1/5, 3/20 e 1/10</strong> do total. Qual é a porcentagem da 5ª fatia?',
        alts: [
          '20%',
          '25%',
          '35%',
          '30%'
        ],
        correta: 3,
        res: '1/4 = 25%, 1/5 = 20%, 3/20 = 15%, 1/10 = 10%. Soma = 70%. Resta 100% − 70% = 30%.'
      }
    ]
  };

  // =========================================================================
  // 13. 7ef-l06-mod-146-147  — Média aritmética e média ponderada
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-146-147'] = {
    titulo: 'Média aritmética e média ponderada',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 146 e 147',
    moduloAnterior: 'Comparações de gráficos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 145',
      titulo: 'O Essencial: Comparações de Gráficos',
      mapaSvg: svgMapa('Escolha do', 'Gráfico Ideal', 'Mapa mental do Módulo 145: Comparações de gráficos', ['1. SETORES', 'Partes de um todo', 'que fecha em 100%'], ['2. LINHAS', 'Evolução e tendências', 'ao longo do tempo'], ['3. COLUNAS / BARRAS', 'Comparar categorias', 'discretas com clareza'], ['4. LEITURA CRÍTICA', 'Checar escala, zero,', 'unidade, período e fonte']),
      pontos: [
        '<strong>Partes de 100%</strong> → Setores • <strong>Tempo</strong> → Linhas • <strong>Categorias</strong> → Colunas/Barras.',
        'Evite distorções como <strong>eixos truncados</strong>, gráficos <strong>3D inclinados</strong> e pictogramas mal escalados.',
        'Sempre verifique <strong>título, unidade, período e fonte</strong> antes de concluir.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 30,
        q: 'Para representar a distribuição percentual dos gastos de uma família (que somam 100%), o gráfico mais indicado é:',
        alts: [
          'Linhas',
          'Setores',
          'Dispersão',
          'Histograma sem escala'
        ],
        correta: 1,
        res: 'Gastos formando 100% do orçamento são bem exibidos em gráfico de setores.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 30,
        q: 'Para mostrar a variação do dólar dia após dia em um mês, usamos preferencialmente:',
        alts: [
          'Árvore de fatores',
          'Gráfico de setores',
          'Diagrama de Venn',
          'Gráfico de linhas'
        ],
        correta: 3,
        res: 'Séries temporais pedem gráfico de linhas.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 30,
        q: 'Num gráfico de setores com categorias que não se sobrepõem, as porcentagens devem somar:',
        alts: [
          '100%',
          '50%',
          '180%',
          '360%'
        ],
        correta: 0,
        res: 'Soma das partes = 100%.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 30,
        q: 'Um gráfico mostra <strong>450 votos</strong> em <strong>1 000</strong> entrevistados. Em porcentagem, isso vale:',
        alts: [
          '4,5%',
          '55%',
          '45%',
          '90%'
        ],
        correta: 2,
        res: '450 ÷ 1 000 = 0,45 = 45%.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 30,
        q: 'Se um gráfico indica valores em <strong>milhões</strong> e uma barra marca <strong>3,2</strong>, o valor real é:',
        alts: [
          '3 200',
          '32 000',
          '3 200 000',
          '320 000'
        ],
        correta: 2,
        res: '3,2 × 1 000 000 = 3 200 000.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 60,
        q: 'Qual é o problema de comparar apenas valores absolutos de dois grupos com tamanhos muito diferentes?',
        alts: [
          'Um grupo maior pode ter mais casos mesmo tendo percentual menor.',
          'Valores absolutos não existem.',
          'Porcentagens são proibidas.',
          'Não há problema nenhum.'
        ],
        correta: 0,
        res: 'Para comparações justas entre populações distintas, use taxas ou porcentagens.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 60,
        q: 'Gráficos 3D inclinados costumam prejudicar a leitura porque:',
        alts: [
          'Somem na tela.',
          'Impedem usar números.',
          'Não têm título.',
          'Distorcem visualmente a proporção das áreas e ângulos.'
        ],
        correta: 3,
        res: 'A perspectiva 3D faz elementos frontais parecerem maiores do que realmente são.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 145',
        tempo: 60,
        q: 'Num total de <strong>80 alunos</strong>, 24 escolheram Ciências e 16 escolheram Artes. A soma percentual dessas duas opções é:',
        alts: [
          '40%',
          '50%',
          '60%',
          '75%'
        ],
        correta: 1,
        res: '(24 + 16) = 40. 40 ÷ 80 = 0,50 = 50%.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 30,
        q: 'Como calculamos a <strong>média aritmética simples</strong> de <em>n</em> valores?',
        alts: [
          'Subtraindo o menor valor do maior.',
          'Multiplicando todos os valores e dividindo por 2.',
          'Somando todos os valores e dividindo pelo número de valores (n).',
          'Escolhendo o valor que aparece mais vezes.'
        ],
        correta: 2,
        res: 'M = (soma dos valores) ÷ quantidade de valores.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 30,
        q: 'O que diferencia a <strong>média ponderada</strong> da média simples?',
        alts: [
          'Na ponderada, cada valor recebe um peso (importância) e dividimos pela soma dos pesos.',
          'A ponderada só usa números negativos.',
          'Na ponderada, não fazemos divisão.',
          'A ponderada ignora os valores menores.'
        ],
        correta: 0,
        res: 'M_p = (Σ peso × valor) ÷ (Σ pesos). Quando todos os pesos são iguais, coincide com a média simples.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 30,
        q: 'Um estudante diz que a média das notas <strong>6, 8 e 10</strong> é <strong>12</strong>. Sem fazer conta, por que sabemos que está errado?',
        alts: [
          'Porque não existe média para 3 notas.',
          'Porque a média nunca é um número par.',
          'Porque 12 é múltiplo de 3.',
          'Porque a média deve ficar sempre entre o menor valor (6) e o maior valor (10).'
        ],
        correta: 3,
        res: 'A média aritmética é um ponto de equilíbrio: sempre satisfaz mínimo ≤ M ≤ máximo.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 30,
        q: 'O que acontece com a <strong>média</strong> de um conjunto quando um valor <strong>extremamente alto</strong> (outlier) é adicionado?',
        alts: [
          'A média nunca muda.',
          'A média é puxada para cima (aumenta).',
          'A média cai para zero.',
          'A média vira negativa.'
        ],
        correta: 1,
        res: 'A média é sensível a valores extremos porque eles entram diretamente na soma.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 30,
        q: 'Calcule a média aritmética simples das notas da figura:',
        svg: svgDadosCards('Notas do Bimestre', ['6','7','8','9'], 'Qual é a média simples?', 'Quatro notas: 6, 7, 8 e 9'),
        alts: [
          '7,5',
          '7,0',
          '6,5',
          '8,0'
        ],
        correta: 0,
        res: 'Soma = 6 + 7 + 8 + 9 = 30. Média = 30 ÷ 4 = 7,5.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 30,
        q: 'Um aluno tirou <strong>6</strong> (peso 1) e <strong>9</strong> (peso 2). Qual é a sua <strong>média ponderada</strong>?',
        alts: [
          '7,0',
          '7,5',
          '8,0',
          '8,5'
        ],
        correta: 2,
        res: 'M_p = (6·1 + 9·2) ÷ (1 + 2) = (6 + 18) ÷ 3 = 24 ÷ 3 = 8,0.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 60,
        q: 'Se somarmos <strong>+2</strong> a cada um dos 5 números de uma lista, o que acontece com a média aritmética?',
        alts: [
          'A média aumenta em 10.',
          'A média aumenta em 2.',
          'A média dobra.',
          'A média não muda.'
        ],
        correta: 1,
        res: 'Se todos sobem 2, a soma sobe 5×2 = 10, e ao dividir por 5 a média sobe exatamente 2.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 60,
        q: 'Um time fez média de <strong>2 gols por jogo</strong> em <strong>5 partidas</strong>. Quantos gols marcou ao todo?',
        alts: [
          '7 gols',
          '20 gols',
          '12 gols',
          '10 gols'
        ],
        correta: 3,
        res: 'Soma = média × quantidade = 2 × 5 = 10 gols.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 60,
        q: 'As idades de 4 amigos são <strong>12, 13, 13 e 14 anos</strong>. Se entrar um 5º amigo de <strong>18 anos</strong>, a nova média passa a ser:',
        alts: [
          '13 anos',
          '15 anos',
          '14,5 anos',
          '14 anos'
        ],
        correta: 3,
        res: 'Soma = 12 + 13 + 13 + 14 + 18 = 70. Nova média = 70 ÷ 5 = 14 anos.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 60,
        q: 'Na disciplina de Matemática: Prova 1 = <strong>5,0 (peso 2)</strong>, Prova 2 = <strong>8,0 (peso 3)</strong> e Trabalho = <strong>10,0 (peso 1)</strong>. Qual é a média ponderada?',
        alts: [
          '7,0',
          '7,3',
          '7,5',
          '8,0'
        ],
        correta: 1,
        res: 'M_p = (5·2 + 8·3 + 10·1) ÷ (2 + 3 + 1) = (10 + 24 + 10) ÷ 6 = 44 ÷ 6 ≈ 7,33 (7,3).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 90,
        q: 'Uma pequena empresa tem 4 funcionários que ganham <strong>R$ 2 000</strong> e 1 diretor que ganha <strong>R$ 12 000</strong>. A média salarial é R$ 4 000. Por que esse número pode enganar?',
        alts: [
          'Porque todos ganham R$ 4 000.',
          'Porque média salarial não pode ser dividida por 5.',
          'Porque o salário extremo do diretor puxa a média para cima, embora 80% ganhem R$ 2 000.',
          'Porque a soma está errada.'
        ],
        correta: 2,
        res: 'Soma = 4×2 000 + 12 000 = 20 000; 20 000 ÷ 5 = 4 000. Um único outlier distorce a representatividade da média!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 146–147',
        tempo: 90,
        q: 'Para ficar com média simples <strong>8,0</strong> em <strong>4 provas</strong>, um aluno já tirou <strong>7,0; 7,5 e 8,5</strong>. Quanto precisa tirar na 4ª prova?',
        alts: [
          '9,0',
          '8,5',
          '8,0',
          '9,5'
        ],
        correta: 0,
        res: 'Soma necessária = 4 × 8,0 = 32,0. Já somou 7,0 + 7,5 + 8,5 = 23,0. Falta 32,0 − 23,0 = 9,0.'
      }
    ]
  };

  // =========================================================================
  // 14. 7ef-l06-mod-148-149  — Mediana e moda
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-148-149'] = {
    titulo: 'Mediana e moda',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulos 148 e 149',
    moduloAnterior: 'Média aritmética e média ponderada',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 146 e 147',
      titulo: 'O Essencial: Média Simples e Ponderada',
      mapaSvg: svgMapa('Média Simples', 'e Ponderada', 'Mapa mental dos Módulos 146 e 147: Média aritmética e ponderada', ['1. MÉDIA SIMPLES', 'M = soma ÷ quantidade', 'ponto de equilíbrio'], ['2. MÉDIA PONDERADA', 'M_p = Σ(p · x) ÷ Σp', 'cada valor tem seu peso'], ['3. REGRA DE OURO', 'Mínimo ≤ Média ≤ Máximo', 'sempre entre os extremos'], ['4. OUTLIERS', 'Valores muito altos ou', 'baixos puxam a média']),
      pontos: [
        '<strong>Média simples</strong>: soma dos valores dividida pela quantidade de elementos.',
        '<strong>Média ponderada</strong>: soma de (peso × valor) dividida pela <strong>soma dos pesos</strong>.',
        'A média é <strong>sensível a valores extremos</strong> (outliers) e fica sempre entre o mínimo e o máximo.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 30,
        q: 'A média aritmética simples de um conjunto de números sempre se encontra:',
        alts: [
          'Abaixo do menor valor.',
          'Igual ao dobro da soma.',
          'Acima do maior valor.',
          'Entre o menor e o maior valor.'
        ],
        correta: 3,
        res: 'Mínimo ≤ Média ≤ Máximo.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 30,
        q: 'Na média ponderada, dividimos a soma dos produtos (peso × valor) por:',
        alts: [
          'Pela soma dos pesos.',
          'Pelo maior valor.',
          'Sempre por 2.',
          'Pelo menor peso.'
        ],
        correta: 0,
        res: 'M_p = Σ(p_i · x_i) ÷ Σp_i.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 30,
        q: 'Um único número gigantesco em uma lista altera fortemente qual medida?',
        alts: [
          'A cor do gráfico.',
          'A quantidade de letras do título.',
          'A média aritmética.',
          'Nada se altera.'
        ],
        correta: 2,
        res: 'Valores extremos (outliers) puxam a média na sua direção.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 30,
        q: 'Qual é a média simples de <strong>4, 8 e 12</strong>?',
        alts: [
          '6',
          '9',
          '8',
          '10'
        ],
        correta: 2,
        res: '(4 + 8 + 12) ÷ 3 = 24 ÷ 3 = 8.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 30,
        q: 'Se a média de <strong>3 números</strong> é <strong>10</strong>, qual é a soma deles?',
        alts: [
          '30',
          '20',
          '13',
          '40'
        ],
        correta: 0,
        res: 'Soma = 3 × 10 = 30.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 60,
        q: 'Se todos os pesos de uma média ponderada forem iguais a 1, ela se torna igual à:',
        alts: [
          'Metade do maior valor.',
          'Diferença entre máximo e mínimo.',
          'Soma total.',
          'Média aritmética simples.'
        ],
        correta: 3,
        res: 'Com todos os pesos iguais a 1, M_p = Σx_i ÷ n = média simples.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 60,
        q: 'Qual das notas abaixo tem maior peso se a média final é <strong>(2·A + 5·B) ÷ 7</strong>?',
        alts: [
          'Nota A',
          'Nota B',
          'Ambas têm o mesmo peso',
          'Nenhuma'
        ],
        correta: 1,
        res: 'A nota B é multiplicada por 5 (peso 5), enquanto A tem peso 2.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 146–147',
        tempo: 60,
        q: 'Num teste, um aluno tirou <strong>10</strong> (peso 1) e <strong>6</strong> (peso 3). Sua média ponderada é:',
        alts: [
          '6,5',
          '7,0',
          '7,5',
          '8,0'
        ],
        correta: 1,
        res: '(10·1 + 6·3) ÷ (1 + 3) = (10 + 18) ÷ 4 = 28 ÷ 4 = 7,0.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 30,
        q: 'O que é a <strong>moda</strong> de um conjunto de dados?',
        alts: [
          'O valor mais frequente (que mais se repete).',
          'A soma dividida pela quantidade.',
          'A diferença entre o maior e o menor valor.',
          'Sempre o primeiro número da lista.'
        ],
        correta: 0,
        res: 'Moda é o valor (ou categoria) de maior frequência no conjunto.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 30,
        q: 'Qual é o passo <strong>obrigatório</strong> antes de encontrar a <strong>mediana</strong> de uma lista numérica?',
        alts: [
          'Arredondar para múltiplos de 10.',
          'Multiplicar tudo por 2.',
          'Apagar os números repetidos.',
          'Ordenar os dados (do menor para o maior ou do maior para o menor).'
        ],
        correta: 3,
        res: 'A mediana é a posição central da lista ordenada. Sem ordenar, o valor do meio não tem significado.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 30,
        q: 'Um conjunto em que <strong>nenhum valor se repete</strong> (todos têm frequência 1) é chamado de:',
        alts: [
          'Bimodal',
          'Amodal (sem moda)',
          'Simétrico',
          'Ponderado'
        ],
        correta: 1,
        res: 'Quando não há um valor mais frequente, o conjunto é amodal.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 30,
        q: 'Quando uma lista ordenada tem quantidade <strong>par</strong> de elementos, como determinamos a mediana?',
        alts: [
          'Calculamos a média dos dois valores centrais.',
          'Escolhemos sempre o maior número.',
          'Escolhemos sempre o primeiro número.',
          'Não existe mediana.'
        ],
        correta: 0,
        res: 'Em conjuntos de tamanho par, a mediana é a média aritmética dos dois termos do meio.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 30,
        q: 'Observe os dados da figura. Qual é a <strong>moda</strong>?',
        svg: svgDadosCards('Tamanhos de Tênis', ['37','38','36','37','39','37','38'], 'Qual é a moda?', 'Tamanhos: 37, 38, 36, 37, 39, 37, 38'),
        alts: [
          '36',
          '38',
          '37',
          '39'
        ],
        correta: 2,
        res: 'O número 37 aparece 3 vezes, mais do que qualquer outro.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 30,
        q: 'Qual é a <strong>mediana</strong> da lista: <strong>9, 2, 7, 4, 15</strong>?',
        alts: [
          '4',
          '7',
          '9',
          '15'
        ],
        correta: 1,
        res: 'Ordenando: 2, 4, [7], 9, 15. O valor central é 7.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 60,
        q: 'Uma lista tem os valores <strong>2, 2, 5, 8, 8, 10</strong>. Essa distribuição é:',
        alts: [
          'Amodal (sem moda).',
          'Unimodal (moda 5).',
          'Impossível de analisar.',
          'Bimodal (modas 2 e 8).'
        ],
        correta: 3,
        res: 'Tanto 2 quanto 8 aparecem 2 vezes (maior frequência). Logo, há duas modas: bimodal.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 60,
        q: 'Qual é uma vantagem importante da <strong>mediana</strong> em relação à média quando há um salário extremamente alto (outlier)?',
        alts: [
          'A mediana só funciona sem números.',
          'A mediana é sempre igual ao maior salário.',
          'A mediana exige multiplicar os salários.',
          'A mediana não é puxada pelo valor extremo, representando melhor o valor típico central.'
        ],
        correta: 3,
        res: 'A mediana depende apenas da posição central, sendo resistente a outliers.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 60,
        q: 'Encontre a <strong>mediana</strong> da lista com quantidade par: <strong>14, 6, 10, 2, 18, 12</strong>:',
        alts: [
          '10',
          '11',
          '12',
          '13'
        ],
        correta: 1,
        res: 'Ordenando: 2, 6, [10, 12], 14, 18. Média dos centrais: (10 + 12) ÷ 2 = 11.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 60,
        q: 'Numa lista de <strong>7 notas</strong>, já em ordem crescente: <strong>5; 6; 6; 7; 8; 8; 9</strong>. Qual é a diferença entre a mediana e a média?',
        alts: [
          '1,0',
          '0,5',
          '0',
          '1,5'
        ],
        correta: 2,
        res: 'Mediana = 7 (4º termo). Média = (5+6+6+7+8+8+9) ÷ 7 = 49 ÷ 7 = 7. Diferença = 0!'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 90,
        q: 'Qual das três medidas de tendência central (<strong>média, mediana, moda</strong>) é a única que pode ser aplicada a dados <strong>qualitativos</strong> (ex.: cor favorita)?',
        alts: [
          'Moda',
          'Mediana',
          'Média',
          'Nenhuma delas'
        ],
        correta: 0,
        res: 'Não dá para somar ou ordenar cores, mas dá para apontar a categoria mais frequente: a moda!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 148–149',
        tempo: 90,
        q: 'Considere 5 números ordenados: <strong>3, 5, x, 11, 20</strong>. Se a <strong>mediana</strong> é <strong>8</strong>, qual é o valor de <strong>x</strong> e qual será a <strong>média</strong>?',
        alts: [
          'x = 7 e média = 9,2',
          'x = 8 e média = 8,0',
          'x = 8 e média = 9,4',
          'x = 9 e média = 9,6'
        ],
        correta: 2,
        res: 'Como há 5 termos em ordem, a mediana é o 3º termo: x = 8. Soma = 3+5+8+11+20 = 47. Média = 47 ÷ 5 = 9,4.'
      }
    ]
  };

  // =========================================================================
  // 15. 7ef-l06-mod-150  — Amplitude de dados
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-mod-150'] = {
    titulo: 'Amplitude de dados',
    referencia: 'Livro 6 • Cenários de transformação • Matemática • Módulo 150',
    moduloAnterior: 'Mediana e moda',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 148 e 149',
      titulo: 'O Essencial: Mediana e Moda',
      mapaSvg: svgMapa('Mediana', 'e Moda', 'Mapa mental dos Módulos 148 e 149: Mediana e moda', ['1. MEDIANA', 'Valor central da lista', 'OBRIGATORIAMENTE ordenada'], ['2. TAMANHO PAR', 'Média aritmética dos', '2 termos centrais'], ['3. MODA', 'Valor mais frequente', '(serve p/ qualitativos)'], ['4. TIPOS', 'Amodal (sem moda)', 'ou multimodal (2+ modas)']),
      pontos: [
        'A <strong>mediana</strong> é o valor central da lista <strong>ordenada</strong> (em tamanho par, média dos 2 centrais).',
        'A <strong>moda</strong> é o valor que <strong>mais se repete</strong> e funciona até com variáveis qualitativas.',
        'Um conjunto pode ser <strong>amodal</strong> (sem moda), unimodal ou <strong>multimodal</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 30,
        q: 'A <strong>moda</strong> de uma lista de dados é:',
        alts: [
          'O valor que mais aparece.',
          'O maior valor.',
          'O menor valor.',
          'A soma de todos.'
        ],
        correta: 0,
        res: 'Moda = maior frequência.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 30,
        q: 'Antes de localizar a mediana, precisamos sempre:',
        alts: [
          'Ignorar o menor valor.',
          'Somar apenas os pares.',
          'Ordenar os dados.',
          'Multiplicar por 10.'
        ],
        correta: 2,
        res: 'A mediana exige a lista ordenada.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 30,
        q: 'Um conjunto sem valores repetidos é chamado de:',
        alts: [
          'Bimodal',
          'Regular',
          'Amodal',
          'Equilátero'
        ],
        correta: 2,
        res: 'Sem moda = amodal.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 30,
        q: 'Qual é a <strong>mediana</strong> de <strong>10, 2, 8, 4, 6</strong>?',
        alts: [
          '6',
          '4',
          '8',
          '10'
        ],
        correta: 0,
        res: 'Ordenado: 2, 4, [6], 8, 10 → mediana = 6.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 30,
        q: 'Qual é a <strong>moda</strong> de <strong>5, 3, 5, 7, 2, 5, 3</strong>?',
        alts: [
          '2',
          '3',
          '7',
          '5'
        ],
        correta: 3,
        res: '5 aparece 3 vezes; 3 aparece 2 vezes. Moda = 5.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 60,
        q: 'Para os dados <strong>“azul, verde, azul, rosa, azul”</strong>, qual medida podemos calcular?',
        alts: [
          'Média',
          'Moda (azul)',
          'Mediana',
          'Amplitude'
        ],
        correta: 1,
        res: 'Em categorias qualitativas, apenas a moda se aplica.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 60,
        q: 'Por que a mediana não muda se o maior número de <strong>2, 4, 6, 8, 10</strong> virar <strong>100</strong>?',
        alts: [
          'Porque 100 vira zero.',
          'Porque o termo central continua sendo 6.',
          'Porque a lista fica vazia.',
          'Porque mediana ignora números pares.'
        ],
        correta: 1,
        res: 'Ordenando: 2, 4, [6], 8, 100 — a posição central ainda é 6.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Mód. 148–149',
        tempo: 60,
        q: 'A <strong>mediana</strong> de <strong>3, 5, 9, 13</strong> é:',
        alts: [
          '5',
          '9',
          '8',
          '7'
        ],
        correta: 3,
        res: 'Quantidade par (4): (5 + 9) ÷ 2 = 14 ÷ 2 = 7.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 30,
        q: 'Como é definida a <strong>amplitude</strong> de um conjunto de dados numéricos?',
        alts: [
          'Amplitude = valor que mais se repete.',
          'Amplitude = valor máximo + valor mínimo.',
          'Amplitude = soma dos dados ÷ quantidade.',
          'Amplitude = valor máximo − valor mínimo.'
        ],
        correta: 3,
        res: 'Amplitude mede a extensão total dos dados: x_máx − x_mín.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 30,
        q: 'A amplitude é uma medida de:',
        alts: [
          'Tendência central (como a média).',
          'Dispersão (espalhamento dos dados).',
          'Ângulo interno.',
          'Probabilidade.'
        ],
        correta: 1,
        res: 'Ela indica o quão espalhados ou concentrados os dados estão entre seus extremos.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 30,
        q: 'Se todos os valores de um conjunto forem <strong>iguais</strong> (ex.: 7, 7, 7, 7), qual é a sua amplitude?',
        alts: [
          '0',
          '1',
          '7',
          '28'
        ],
        correta: 0,
        res: 'Máximo = 7, mínimo = 7 ⇒ amplitude = 7 − 7 = 0 (dispersão nula).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 30,
        q: 'A amplitude de um conjunto de dados pode ser um número <strong>negativo</strong>?',
        alts: [
          'Sim, quando há números negativos.',
          'Sim, quando a média é zero.',
          'Não, pois fazemos sempre o maior menos o menor (≥ 0).',
          'Apenas em dados estatísticos ímpares.'
        ],
        correta: 2,
        res: 'Como x_máx ≥ x_mín, a diferença x_máx − x_mín é sempre maior ou igual a zero.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 30,
        q: 'As temperaturas do dia foram registradas na figura. Qual é a <strong>amplitude térmica</strong>?',
        svg: svgDadosCards('Temperaturas do Dia (°C)', ['15°','22°','29°','24°','18°'], 'Amplitude = Máx − Mín', 'Temperaturas: 15, 22, 29, 24 e 18 graus'),
        alts: [
          '10 °C',
          '14 °C',
          '12 °C',
          '18 °C'
        ],
        correta: 1,
        res: 'Máximo = 29 °C, mínimo = 15 °C. Amplitude = 29 − 15 = 14 °C.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 30,
        q: 'Calcule a amplitude das notas <strong>4,5; 8,0; 6,5; 9,5; 7,0</strong>:',
        alts: [
          '3,5',
          '4,0',
          '5,5',
          '5,0'
        ],
        correta: 3,
        res: 'Máximo = 9,5 e mínimo = 4,5. Amplitude = 9,5 − 4,5 = 5,0.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 60,
        q: 'Dois alunos têm a <strong>mesma média (7,0)</strong>: Ana tirou <em>(6,8; 7,0; 7,2)</em> e Bruno tirou <em>(4,0; 7,0; 10,0)</em>. Qual afirmação é verdadeira?',
        alts: [
          'A amplitude não depende das notas.',
          'Bruno é mais regular, pois tem maior amplitude.',
          'Como têm a mesma média, têm a mesma amplitude.',
          'Ana é mais regular, pois tem menor amplitude.'
        ],
        correta: 3,
        res: 'Amplitude de Ana = 0,4; de Bruno = 6,0. Menor amplitude indica dados mais consistentes e próximos da média.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 60,
        q: 'O que acontece com a amplitude se <strong>somarmos +5</strong> a todos os números de um conjunto?',
        alts: [
          'A amplitude aumenta em 5.',
          'A amplitude não se altera.',
          'A amplitude aumenta em 10.',
          'A amplitude vira zero.'
        ],
        correta: 1,
        res: '(x_máx + 5) − (x_mín + 5) = x_máx − x_mín. Somar uma constante desloca todos juntos sem mudar o espalhamento.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 60,
        q: 'Em uma cidade, a temperatura mínima foi <strong>−3 °C</strong> e a máxima foi <strong>+12 °C</strong>. Qual foi a amplitude térmica?',
        alts: [
          '9 °C',
          '12 °C',
          '15 °C',
          '−15 °C'
        ],
        correta: 2,
        res: 'Amplitude = (+12) − (−3) = 12 + 3 = 15 °C.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 60,
        q: 'Um conjunto tem amplitude <strong>18</strong> e seu <strong>menor</strong> valor é <strong>27</strong>. Qual é o seu <strong>maior</strong> valor?',
        alts: [
          '45',
          '36',
          '9',
          '54'
        ],
        correta: 0,
        res: 'Máx − Mín = 18 ⇒ Máx = 27 + 18 = 45.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 90,
        q: 'Por que dizer apenas “a amplitude é 20” não permite saber se os valores estão concentrados em torno de 10 ou de 100?',
        alts: [
          'Porque a média é sempre 20.',
          'Porque amplitude não serve para números.',
          'Porque a amplitude mede apenas a distância entre os extremos, sem informar a posição central (média/mediana).',
          'Porque amplitude só vale para dados negativos.'
        ],
        correta: 2,
        res: 'É sempre útil combinar medidas de tendência central (média/mediana) com medidas de dispersão (amplitude).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Mód. 150',
        tempo: 90,
        q: 'Se multiplicarmos todos os valores de uma lista de amplitude <strong>6</strong> por <strong>3</strong>, qual será a nova amplitude?',
        alts: [
          '18',
          '9',
          '12',
          '6'
        ],
        correta: 0,
        res: '3·x_máx − 3·x_mín = 3·(x_máx − x_mín) = 3 × 6 = 18.'
      }
    ]
  };

  // =========================================================================
  // 16. 7ef-l06-geo-mod-25 (OPENER) — Ângulos em polígonos (I)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-geo-mod-25'] = {
    titulo: 'Ângulos em polígonos (I)',
    referencia: 'Livro 6 • Cenários de transformação • Geometria • Módulo 25',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 30,
        q: 'Qual é a fórmula da <strong>soma dos ângulos internos (Sᵢ)</strong> de um polígono convexo de <em>n</em> lados?',
        alts: [
          'Sᵢ = n · 180°',
          'Sᵢ = (n − 2) · 180°',
          'Sᵢ = (n + 2) · 180°',
          'Sᵢ = 360°'
        ],
        correta: 1,
        res: 'Ao decompor um polígono de n lados a partir de um vértice, formamos (n − 2) triângulos: Sᵢ = (n − 2) · 180°.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 30,
        q: 'A partir de um único vértice, um <strong>pentágono</strong> (5 lados) é decomposto em quantos triângulos?',
        alts: [
          '3 triângulos',
          '2 triângulos',
          '4 triângulos',
          '5 triângulos'
        ],
        correta: 0,
        res: 'Número de triângulos = n − 2 = 5 − 2 = 3 triângulos.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 30,
        q: 'A soma dos ângulos internos de qualquer <strong>quadrilátero</strong> convexo é sempre:',
        alts: [
          '180°',
          '270°',
          '360°',
          '540°'
        ],
        correta: 2,
        res: 'Para n = 4: Sᵢ = (4 − 2) · 180° = 2 · 180° = 360°.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 30,
        q: 'Por que cada triângulo formado na decomposição contribui com <strong>180°</strong> para a soma Sᵢ?',
        alts: [
          'Porque todo triângulo é equilátero.',
          'Porque a soma dos ângulos internos de todo triângulo é 180°.',
          'Porque 180° é um ângulo reto.',
          'Porque polígonos não têm ângulos maiores que 180°.'
        ],
        correta: 1,
        res: 'A soma dos ângulos internos de qualquer triângulo é sempre 180°.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 30,
        q: 'Qual é a soma dos ângulos internos de um <strong>pentágono</strong> (5 lados)?',
        svg: svgPoligono(5, 'Pentágono', 'n = 5 • Sᵢ = ?', 'Pentágono regular com 5 lados'),
        alts: [
          '360°',
          '900°',
          '720°',
          '540°'
        ],
        correta: 3,
        res: 'Sᵢ = (5 − 2) · 180° = 3 · 180° = 540°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 30,
        q: 'Qual é a soma dos ângulos internos de um <strong>hexágono</strong> (6 lados)?',
        alts: [
          '540°',
          '600°',
          '900°',
          '720°'
        ],
        correta: 3,
        res: 'Sᵢ = (6 − 2) · 180° = 4 · 180° = 720°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 60,
        q: 'Cada lado a mais que adicionamos a um polígono convexo faz a soma Sᵢ aumentar em:',
        alts: [
          '90°',
          '180°',
          '120°',
          '360°'
        ],
        correta: 1,
        res: 'Aumentar n em 1 acrescenta exatamente 1 novo triângulo na decomposição, isto é, +180°.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 60,
        q: 'Um estudante disse que encontrou um polígono convexo cuja soma dos ângulos internos é <strong>500°</strong>. Isso é possível?',
        alts: [
          'Sim, é um pentágono irregular.',
          'Sim, se todos os lados forem diferentes.',
          'Não, pois Sᵢ precisa ser um múltiplo exato de 180°.',
          'Não, porque polígonos só vão até 360°.'
        ],
        correta: 2,
        res: 'Como Sᵢ = (n − 2) · 180° com n inteiro ≥ 3, Sᵢ só pode assumir múltiplos de 180° (180°, 360°, 540°, ...).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 60,
        q: 'Três ângulos internos de um quadrilátero medem <strong>80°, 95° e 110°</strong>. Quanto mede o quarto ângulo?',
        alts: [
          '75°',
          '65°',
          '85°',
          '95°'
        ],
        correta: 0,
        res: 'Sᵢ = 360°. 360° − (80° + 95° + 110°) = 360° − 285° = 75°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 60,
        q: 'Qual é a soma dos ângulos internos de um <strong>octógono</strong> (8 lados)?',
        alts: [
          '720°',
          '900°',
          '1 080°',
          '1 260°'
        ],
        correta: 2,
        res: 'Sᵢ = (8 − 2) · 180° = 6 · 180° = 1 080°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 90,
        q: 'Por que traçamos <strong>(n − 3) diagonais</strong> a partir de um único vértice e obtemos <strong>(n − 2) triângulos</strong>?',
        alts: [
          'Cada diagonal corta o polígono em mais um pedaço; logo (n − 3) cortes geram (n − 3) + 1 = (n − 2) triângulos.',
          'Porque as diagonais somem nos vértices.',
          'Porque n = 2 sempre.',
          'Apenas em hexágonos isso acontece.'
        ],
        correta: 0,
        res: 'Um vértice não se liga a si mesmo nem aos 2 vizinhos (n − 3 diagonais), e k cortes formam k + 1 regiões (n − 2 triângulos).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 25',
        tempo: 90,
        q: 'A soma dos ângulos internos de um polígono convexo é <strong>1 440°</strong>. Quantos <strong>lados</strong> tem esse polígono?',
        alts: [
          '8 lados',
          '9 lados',
          '12 lados',
          '10 lados'
        ],
        correta: 3,
        res: '(n − 2) · 180° = 1 440° ⇒ n − 2 = 8 ⇒ n = 10 lados (decágono).'
      }
    ]
  };

  // =========================================================================
  // 17. 7ef-l06-geo-mod-26  — Ângulos em polígonos (II)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-geo-mod-26'] = {
    titulo: 'Ângulos em polígonos (II)',
    referencia: 'Livro 6 • Cenários de transformação • Geometria • Módulo 26',
    moduloAnterior: 'Ângulos em polígonos (I)',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 25',
      titulo: 'O Essencial: Soma dos Ângulos Internos',
      mapaSvg: svgMapa('Ângulos em', 'Polígonos (I)', 'Mapa mental do Módulo 25 de Geometria: Soma dos ângulos internos', ['1. DECOMPOSIÇÃO', 'Um vértice divide em', '(n − 2) triângulos'], ['2. FÓRMULA GERAL', 'Sᵢ = (n − 2) · 180°', 'sempre múltiplo de 180°'], ['3. VALORES-CHAVE', '3 lados: 180° • 4: 360°', '5: 540° • 6: 720°'], ['4. INCREMENTO', 'Cada lado a mais', 'soma +180° em Sᵢ']),
      pontos: [
        'Um polígono convexo de <em>n</em> lados se decompõe em <strong>(n − 2) triângulos</strong>.',
        'Fórmula da soma dos ângulos internos: <strong>Sᵢ = (n − 2) · 180°</strong>.',
        'Memorize: <strong>triângulo 180°</strong>, <strong>quadrilátero 360°</strong>, <strong>pentágono 540°</strong>, <strong>hexágono 720°</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 30,
        q: 'A fórmula da soma dos ângulos internos Sᵢ de um polígono convexo de <em>n</em> lados é:',
        alts: [
          'n · 180°',
          '(n − 2) · 180°',
          '(n − 2) · 360°',
          '360° ÷ n'
        ],
        correta: 1,
        res: 'Sᵢ = (n − 2) · 180°.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 30,
        q: 'Quantos triângulos se formam a partir de um vértice em um <strong>hexágono</strong>?',
        alts: [
          '3',
          '6',
          '5',
          '4'
        ],
        correta: 3,
        res: 'n − 2 = 6 − 2 = 4 triângulos.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 30,
        q: 'Qual é a soma dos ângulos internos de um <strong>pentágono</strong>?',
        alts: [
          '540°',
          '360°',
          '720°',
          '180°'
        ],
        correta: 0,
        res: '(5 − 2) · 180° = 540°.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 30,
        q: 'Um triângulo tem dois ângulos de <strong>50° e 65°</strong>. Quanto mede o terceiro?',
        alts: [
          '55°',
          '75°',
          '65°',
          '85°'
        ],
        correta: 2,
        res: '180° − (50° + 65°) = 180° − 115° = 65°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 30,
        q: 'Calcule Sᵢ para um <strong>heptágono</strong> (7 lados):',
        alts: [
          '720°',
          '1 080°',
          '900°',
          '1 260°'
        ],
        correta: 2,
        res: '(7 − 2) · 180° = 5 · 180° = 900°.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 60,
        q: 'Se um polígono convexo tem Sᵢ = <strong>720°</strong>, ele é um:',
        alts: [
          'Hexágono',
          'Pentágono',
          'Heptágono',
          'Octógono'
        ],
        correta: 0,
        res: '720 ÷ 180 = 4 ⇒ n − 2 = 4 ⇒ n = 6 (hexágono).'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 60,
        q: 'A soma Sᵢ de um polígono convexo pode valer <strong>400°</strong>?',
        alts: [
          'Sim.',
          'Apenas no espaço 3D.',
          'Sim, se for regular.',
          'Não, pois 400 não é múltiplo de 180.'
        ],
        correta: 3,
        res: 'Sᵢ é sempre múltiplo de 180° (180, 360, 540, ...).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 25',
        tempo: 60,
        q: 'Em um quadrilátero com ângulos <strong>x, x, 100° e 120°</strong>, quanto vale <strong>x</strong>?',
        alts: [
          '60°',
          '70°',
          '80°',
          '90°'
        ],
        correta: 1,
        res: '2x + 220° = 360° ⇒ 2x = 140° ⇒ x = 70°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 30,
        q: 'Em qualquer polígono convexo, quanto vale a <strong>soma dos ângulos externos (Sₑ)</strong>, considerando um por vértice?',
        alts: [
          'Depende do número de lados.',
          '180°',
          '360°',
          '540°'
        ],
        correta: 2,
        res: 'Independente de quantos lados tenha o polígono convexo, Sₑ = 360° (uma volta completa).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 30,
        q: 'Em qualquer vértice de um polígono, o ângulo interno (aᵢ) e o ângulo externo adjacente (aₑ) somam sempre:',
        alts: [
          '180° (suplementares)',
          '90°',
          '270°',
          '360°'
        ],
        correta: 0,
        res: 'Juntos eles formam um ângulo raso sobre o prolongamento do lado: aᵢ + aₑ = 180°.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 30,
        q: 'O que caracteriza um <strong>polígono regular</strong>?',
        alts: [
          'Tem sempre 4 lados.',
          'Tem apenas lados iguais.',
          'Tem apenas ângulos retos.',
          'Tem todos os lados congruentes e todos os ângulos internos congruentes.'
        ],
        correta: 3,
        res: 'Polígono regular é equilátero (lados iguais) e equiângulo (ângulos iguais).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 30,
        q: 'Qual é a fórmula do <strong>ângulo externo (aₑ)</strong> de um polígono regular de <em>n</em> lados?',
        alts: [
          'aₑ = 180° ÷ n',
          'aₑ = 360° ÷ n',
          'aₑ = (n − 2) · 180°',
          'aₑ = n · 360°'
        ],
        correta: 1,
        res: 'Como todos os n ângulos externos são iguais e somam 360°, temos aₑ = 360° ÷ n.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 30,
        q: 'Quanto mede cada <strong>ângulo interno</strong> de um <strong>pentágono regular</strong> (5 lados)?',
        alts: [
          '108°',
          '100°',
          '90°',
          '120°'
        ],
        correta: 0,
        res: 'Sᵢ = 540° ⇒ aᵢ = 540° ÷ 5 = 108° (ou aₑ = 360° ÷ 5 = 72° ⇒ aᵢ = 180° − 72° = 108°).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 30,
        q: 'Quanto mede cada <strong>ângulo externo</strong> de um <strong>hexágono regular</strong> (6 lados)?',
        svg: svgPoligono(6, 'Hexágono regular', 'aₑ = 360° ÷ 6 = ?', 'Hexágono regular com 6 lados'),
        alts: [
          '45°',
          '90°',
          '60°',
          '120°'
        ],
        correta: 2,
        res: 'aₑ = 360° ÷ 6 = 60°. (Logo, cada ângulo interno mede 120°.)'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 60,
        q: 'Por que é mais rápido calcular o ângulo interno de um polígono regular usando o <strong>ângulo externo</strong> primeiro?',
        alts: [
          'Porque aᵢ é sempre igual a aₑ.',
          'Porque basta fazer 360° ÷ n e subtrair de 180°, sem precisar calcular Sᵢ.',
          'Porque Sₑ varia conforme n.',
          'Porque não é preciso dividir.'
        ],
        correta: 1,
        res: 'Caminho rápido: aₑ = 360° ÷ n e aᵢ = 180° − aₑ.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 60,
        q: 'O que acontece com o <strong>ângulo externo aₑ</strong> de um polígono regular conforme aumentamos o número de lados <em>n</em>?',
        alts: [
          'Ele vira 360°.',
          'Ele fica cada vez maior.',
          'Ele permanece sempre 90°.',
          'Ele fica cada vez menor (mais próximo de 0°).'
        ],
        correta: 3,
        res: 'Como aₑ = 360° ÷ n, ao aumentar o denominador n, cada ângulo externo diminui (e aᵢ aumenta rumo a 180°).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 60,
        q: 'Em um polígono regular, cada <strong>ângulo externo</strong> mede <strong>45°</strong>. Quantos <strong>lados</strong> tem esse polígono?',
        alts: [
          '6 lados',
          '10 lados',
          '9 lados',
          '8 lados'
        ],
        correta: 3,
        res: 'n = 360° ÷ 45° = 8 lados (octógono regular).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 60,
        q: 'Quanto mede cada <strong>ângulo interno</strong> de um <strong>decágono regular</strong> (10 lados)?',
        alts: [
          '120°',
          '144°',
          '135°',
          '150°'
        ],
        correta: 1,
        res: 'aₑ = 360° ÷ 10 = 36° ⇒ aᵢ = 180° − 36° = 144°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 90,
        q: 'Qual é o único polígono regular em que o <strong>ângulo interno</strong> é igual ao <strong>ângulo externo</strong>?',
        alts: [
          'Triângulo equilátero',
          'Pentágono regular',
          'Quadrado',
          'Hexágono regular'
        ],
        correta: 2,
        res: 'Se aᵢ = aₑ e aᵢ + aₑ = 180°, então aᵢ = aₑ = 90° ⇒ n = 360° ÷ 90° = 4 (quadrado).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 26',
        tempo: 90,
        q: 'Um polígono regular tem cada <strong>ângulo interno</strong> medindo <strong>150°</strong>. Quantos lados ele possui?',
        alts: [
          '12 lados',
          '10 lados',
          '8 lados',
          '15 lados'
        ],
        correta: 0,
        res: 'aₑ = 180° − 150° = 30° ⇒ n = 360° ÷ 30° = 12 lados (dodecágono regular).'
      }
    ]
  };

  // =========================================================================
  // 18. 7ef-l06-geo-mod-27  — Quadriláteros especiais (I)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-geo-mod-27'] = {
    titulo: 'Quadriláteros especiais (I)',
    referencia: 'Livro 6 • Cenários de transformação • Geometria • Módulo 27',
    moduloAnterior: 'Ângulos em polígonos (II)',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 26',
      titulo: 'O Essencial: Polígonos Regulares e Ângulos Externos',
      mapaSvg: svgMapa('Polígonos', 'Regulares', 'Mapa mental do Módulo 26 de Geometria: Ângulos em polígonos II', ['1. SOMA EXTERNA', 'Sₑ = 360° sempre', '(todo polígono convexo)'], ['2. NO VÉRTICE', 'aᵢ + aₑ = 180°', 'ângulos suplementares'], ['3. REGULAR', 'Lados iguais E', 'ângulos iguais'], ['4. FÓRMULAS', 'aₑ = 360° ÷ n', 'aᵢ = 180° − aₑ']),
      pontos: [
        'Em todo polígono convexo, a soma dos ângulos externos é <strong>Sₑ = 360°</strong>.',
        'Em qualquer vértice, <strong>aᵢ + aₑ = 180°</strong> (suplementares).',
        'No polígono regular: <strong>aₑ = 360° ÷ n</strong> e <strong>aᵢ = Sᵢ ÷ n</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 30,
        q: 'A soma dos ângulos externos de qualquer polígono convexo é:',
        alts: [
          '180°',
          '720°',
          '540°',
          '360°'
        ],
        correta: 3,
        res: 'Sₑ = 360° sempre.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 30,
        q: 'No mesmo vértice, aᵢ e aₑ juntos formam:',
        alts: [
          'Um ângulo raso (180°).',
          'Um ângulo reto (90°).',
          'Uma volta completa (360°).',
          'Um ângulo agudo.'
        ],
        correta: 0,
        res: 'aᵢ + aₑ = 180°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 30,
        q: 'Para que um polígono seja chamado de <strong>regular</strong>, basta ter todos os lados iguais?',
        alts: [
          'Sim.',
          'Apenas se for um quadrado.',
          'Não; também precisa ter todos os ângulos internos iguais.',
          'Não; basta ter lados paralelos.'
        ],
        correta: 2,
        res: 'Um losango tem lados iguais, mas pode não ter ângulos iguais — logo não é necessariamente regular.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 30,
        q: 'Qual é o ângulo externo de um <strong>triângulo equilátero</strong>?',
        alts: [
          '60°',
          '90°',
          '120°',
          '180°'
        ],
        correta: 2,
        res: 'aₑ = 360° ÷ 3 = 120°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 30,
        q: 'Qual é o ângulo interno de um <strong>quadrado</strong>?',
        alts: [
          '90°',
          '60°',
          '108°',
          '120°'
        ],
        correta: 0,
        res: 'aₑ = 360° ÷ 4 = 90° ⇒ aᵢ = 90°.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 60,
        q: 'Se o ângulo interno de um polígono regular é <strong>135°</strong>, seu ângulo externo é:',
        alts: [
          '35°',
          '60°',
          '55°',
          '45°'
        ],
        correta: 3,
        res: 'aₑ = 180° − 135° = 45°.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 60,
        q: 'Quanto maior o número de lados de um polígono regular, o seu ângulo externo fica:',
        alts: [
          'Maior.',
          'Menor.',
          'Igual.',
          'Negativo.'
        ],
        correta: 1,
        res: 'aₑ = 360° ÷ n diminui conforme n cresce.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 26',
        tempo: 60,
        q: 'Um polígono regular tem <strong>aₑ = 30°</strong>. Quantos lados ele tem?',
        alts: [
          '10',
          '12',
          '15',
          '18'
        ],
        correta: 1,
        res: 'n = 360° ÷ 30° = 12 lados.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 30,
        q: 'O que define um <strong>paralelogramo</strong>?',
        alts: [
          'Um quadrilátero com dois pares de lados opostos paralelos.',
          'Um quadrilátero com apenas um par de lados paralelos.',
          'Um triângulo com dois lados iguais.',
          'Qualquer figura curva fechada.'
        ],
        correta: 0,
        res: 'No paralelogramo, ambos os pares de lados opostos são paralelos e congruentes.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 30,
        q: 'Qual é a principal característica do <strong>retângulo</strong>?',
        alts: [
          'Tem apenas 1 par de lados paralelos.',
          'Tem sempre os 4 lados diferentes.',
          'Tem diagonais perpendiculares obrigatoriamente.',
          'Tem os 4 ângulos retos (90°).'
        ],
        correta: 3,
        res: 'O retângulo é o paralelogramo com 4 ângulos internos de 90°.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 30,
        q: 'Qual é a principal característica do <strong>losango</strong>?',
        alts: [
          'Tem sempre os 4 ângulos de 90°.',
          'Tem os 4 lados congruentes (mesma medida).',
          'Não tem lados paralelos.',
          'Tem diagonais sempre de mesma medida.'
        ],
        correta: 1,
        res: 'O losango é o paralelogramo com os 4 lados congruentes (suas diagonais são perpendiculares!).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 30,
        q: 'Sobre a relação entre <strong>quadrado, retângulo e losango</strong>, é correto afirmar:',
        alts: [
          'Todo quadrado é, ao mesmo tempo, um retângulo e um losango.',
          'Todo retângulo é um quadrado.',
          'Todo losango é um retângulo.',
          'Quadrados não são paralelogramos.'
        ],
        correta: 0,
        res: 'O quadrado reúne os 4 ângulos de 90° (retângulo) e os 4 lados iguais (losango), dentro dos paralelogramos.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 30,
        q: 'Em um paralelogramo, um ângulo interno mede <strong>70°</strong>. Quanto mede o ângulo <strong>oposto</strong> a ele?',
        alts: [
          '140°',
          '110°',
          '70°',
          '180°'
        ],
        correta: 2,
        res: 'Em todo paralelogramo, os ângulos opostos são congruentes: 70°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 30,
        q: 'No mesmo paralelogramo com um ângulo de <strong>70°</strong>, quanto mede o ângulo <strong>vizinho (consecutivo)</strong>?',
        alts: [
          '70°',
          '110°',
          '90°',
          '140°'
        ],
        correta: 1,
        res: 'Ângulos consecutivos de um paralelogramo são suplementares: 180° − 70° = 110°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 60,
        q: 'Qual propriedade das <strong>diagonais</strong> vale em <strong>todo paralelogramo</strong> (incluindo retângulo, losango e quadrado)?',
        alts: [
          'As diagonais não se cruzam.',
          'As diagonais são sempre iguais.',
          'As diagonais são sempre perpendiculares.',
          'As diagonais se cruzam exatamente nos seus pontos médios (cortam-se ao meio).'
        ],
        correta: 3,
        res: 'Em todo paralelogramo, as diagonais se bissectam (cortam-se ao meio).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 60,
        q: 'Em qual dos quadriláteros abaixo as diagonais são <strong>perpendiculares (90°)</strong> mas <strong>não</strong> necessariamente iguais?',
        alts: [
          'Retângulo comum',
          'Paralelogramo qualquer',
          'Trapézio escaleno',
          'Losango'
        ],
        correta: 3,
        res: 'No losango, as diagonais se cruzam formando 90°, e só têm o mesmo comprimento se ele for um quadrado.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 60,
        q: 'Um retângulo tem perímetro de <strong>36 cm</strong>. Se um lado mede <strong>11 cm</strong>, quanto mede o lado adjacente?',
        alts: [
          '11 cm',
          '7 cm',
          '14 cm',
          '25 cm'
        ],
        correta: 1,
        res: '2(11 + b) = 36 ⇒ 11 + b = 18 ⇒ b = 7 cm.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 60,
        q: 'Num losango, uma diagonal mede <strong>10 cm</strong> e a outra mede <strong>16 cm</strong>. Elas se cruzam dividindo-se em segmentos de:',
        alts: [
          '10 cm e 16 cm',
          '4 cm e 8 cm',
          '5 cm e 8 cm',
          '6 cm e 6 cm'
        ],
        correta: 2,
        res: 'Como as diagonais se cortam ao meio: 10 ÷ 2 = 5 cm e 16 ÷ 2 = 8 cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 90,
        q: 'Se as diagonais de um paralelogramo forem <strong>congruentes (iguais)</strong> e <strong>perpendiculares (90°)</strong> ao mesmo tempo, ele é obrigatoriamente um:',
        alts: [
          'Quadrado',
          'Losango não quadrado',
          'Retângulo não quadrado',
          'Trapézio isósceles'
        ],
        correta: 0,
        res: 'Diagonais iguais ⇒ retângulo; diagonais perpendiculares ⇒ losango. Ambos juntos ⇒ quadrado!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 27',
        tempo: 90,
        q: 'Em um paralelogramo, dois ângulos consecutivos medem <strong>(2x + 10°)</strong> e <strong>(3x + 20°)</strong>. Qual é a medida do <strong>menor</strong> ângulo?',
        alts: [
          '30°',
          '110°',
          '70°',
          '120°'
        ],
        correta: 2,
        res: 'Consecutivos somam 180°: 5x + 30° = 180° ⇒ 5x = 150° ⇒ x = 30°. Ângulos: 2(30)+10 = 70° e 110°. Menor = 70°.'
      }
    ]
  };

  // =========================================================================
  // 19. 7ef-l06-geo-mod-28  — Quadriláteros especiais (II)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-geo-mod-28'] = {
    titulo: 'Quadriláteros especiais (II)',
    referencia: 'Livro 6 • Cenários de transformação • Geometria • Módulo 28',
    moduloAnterior: 'Quadriláteros especiais (I)',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 27',
      titulo: 'O Essencial: Paralelogramos Especiais',
      mapaSvg: svgMapa('Paralelogramos', 'Especiais', 'Mapa mental do Módulo 27 de Geometria: Quadriláteros especiais I', ['1. PARALELOGRAMO', '2 pares de lados paralelos', 'diagonais cortam ao meio'], ['2. RETÂNGULO', '4 ângulos retos (90°)', 'diagonais congruentes'], ['3. LOSANGO', '4 lados congruentes', 'diagonais perpendiculares'], ['4. QUADRADO', 'É retângulo E losango', 'ao mesmo tempo!']),
      pontos: [
        'Em todo paralelogramo, <strong>lados e ângulos opostos são congruentes</strong> e as diagonais cortam-se ao meio.',
        '<strong>Retângulo</strong>: 4 ângulos de 90° • <strong>Losango</strong>: 4 lados iguais (diagonais a 90°).',
        'Todo <strong>quadrado</strong> é simultaneamente <strong>retângulo e losango</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 30,
        q: 'Um quadrilátero que possui <strong>4 lados congruentes</strong> e <strong>4 ângulos retos</strong> é chamado de:',
        alts: [
          'Quadrado',
          'Retângulo não quadrado',
          'Losango obtuso',
          'Trapézio'
        ],
        correta: 0,
        res: 'Quadrado = 4 lados iguais + 4 ângulos de 90°.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 30,
        q: 'Em um paralelogramo qualquer, os <strong>ângulos opostos</strong> são sempre:',
        alts: [
          'Complementares (90°).',
          'Sempre agudos.',
          'Congruentes (mesma medida).',
          'Sempre obtusos.'
        ],
        correta: 2,
        res: 'Ângulos opostos de um paralelogramo têm a mesma medida.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 30,
        q: 'Quantos pares de lados paralelos tem um <strong>paralelogramo</strong>?',
        alts: [
          'Nenhum',
          '1 par',
          '2 pares',
          '4 pares'
        ],
        correta: 2,
        res: 'São 2 pares de lados opostos paralelos.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 30,
        q: 'Um ângulo de um paralelogramo mede <strong>125°</strong>. Quanto mede seu ângulo vizinho?',
        alts: [
          '55°',
          '45°',
          '65°',
          '125°'
        ],
        correta: 0,
        res: '180° − 125° = 55°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 30,
        q: 'Qual é o perímetro de um <strong>losango</strong> de lado <strong>9 cm</strong>?',
        alts: [
          '18 cm',
          '27 cm',
          '81 cm',
          '36 cm'
        ],
        correta: 3,
        res: 'Os 4 lados são iguais: 4 × 9 = 36 cm.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 60,
        q: 'Qual afirmação abaixo é <strong>falsa</strong>?',
        alts: [
          'Todo quadrado é um retângulo.',
          'Todo losango é um quadrado.',
          'Todo quadrado é um losango.',
          'Todo retângulo é um paralelogramo.'
        ],
        correta: 1,
        res: 'Um losango pode ter ângulos de 60° e 120° (não retos), portanto nem todo losango é quadrado.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 60,
        q: 'As diagonais de um <strong>retângulo</strong> são sempre:',
        alts: [
          'Perpendiculares entre si.',
          'Congruentes (mesma medida).',
          'Uma o dobro da outra.',
          'Paralelas.'
        ],
        correta: 1,
        res: 'No retângulo, as duas diagonais têm o mesmo comprimento.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 27',
        tempo: 60,
        q: 'Se um lado de um paralelogramo mede <strong>8 cm</strong> e seu perímetro é <strong>26 cm</strong>, quanto mede o outro lado?',
        alts: [
          '18 cm',
          '6 cm',
          '9 cm',
          '5 cm'
        ],
        correta: 3,
        res: '2(8 + b) = 26 ⇒ 8 + b = 13 ⇒ b = 5 cm.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 30,
        q: 'O que define um <strong>trapézio</strong>?',
        alts: [
          'Um quadrilátero sem nenhum lado paralelo.',
          'Um quadrilátero com dois pares de lados paralelos.',
          'Um polígono com 5 lados.',
          'Um quadrilátero com exatamente um par de lados paralelos (chamados bases).'
        ],
        correta: 3,
        res: 'O trapézio tem exatamente 1 par de lados opostos paralelos: base maior (B) e base menor (b).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 30,
        q: 'Como se chama o trapézio cujos dois lados não paralelos têm a <strong>mesma medida</strong>?',
        alts: [
          'Trapézio retângulo',
          'Trapézio isósceles',
          'Trapézio escaleno',
          'Paralelogramo'
        ],
        correta: 1,
        res: 'No trapézio isósceles, os dois lados oblíquos são congruentes e os ângulos de cada base são iguais.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 30,
        q: 'Um <strong>trapézio retângulo</strong> possui exatamente quantos <strong>ângulos retos (90°)</strong>?',
        alts: [
          '2',
          '1',
          '3',
          '4'
        ],
        correta: 0,
        res: 'Um lado não paralelo é perpendicular às duas bases paralelas, formando exatamente 2 ângulos retos.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 30,
        q: 'No trapézio <strong>escaleno</strong>, os dois lados não paralelos são:',
        alts: [
          'Iguais e perpendiculares.',
          'Sempre paralelos.',
          'De medidas diferentes entre si.',
          'Inexistentes.'
        ],
        correta: 2,
        res: 'Escaleno significa lados não paralelos com medidas distintas (e sem ângulos retos).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 30,
        q: 'Observe o trapézio isósceles da figura. Quanto mede o ângulo <strong>x</strong> da base maior?',
        svg: svgTrapezio('isosceles', 'B', 'b', '65°', 'x', 'Trapézio isósceles com ângulo da base esquerda igual a 65° e base direita igual a x'),
        alts: [
          '55°',
          '65°',
          '115°',
          '180°'
        ],
        correta: 1,
        res: 'No trapézio isósceles, os ângulos adjacentes à mesma base são congruentes: x = 65°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 30,
        q: 'No mesmo trapézio isósceles com ângulos da base maior iguais a <strong>65°</strong>, quanto mede cada ângulo da base menor?',
        alts: [
          '65°',
          '90°',
          '125°',
          '115°'
        ],
        correta: 3,
        res: 'Os ângulos colaterais entre as bases somam 180°: 180° − 65° = 115°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 60,
        q: 'A soma dos 4 ângulos internos de qualquer trapézio é sempre:',
        alts: [
          '180°',
          '270°',
          '540°',
          '360°'
        ],
        correta: 3,
        res: 'Todo trapézio é um quadrilátero convexo, portanto Sᵢ = 360°.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 60,
        q: 'Qual propriedade das <strong>diagonais</strong> é exclusiva do <strong>trapézio isósceles</strong> (entre os trapézios)?',
        alts: [
          'Suas diagonais são paralelas.',
          'Suas diagonais têm o mesmo comprimento (são congruentes).',
          'Suas diagonais nunca se encontram.',
          'Suas diagonais têm sempre 90°.'
        ],
        correta: 1,
        res: 'Pela simetria do trapézio isósceles, suas duas diagonais são congruentes.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 60,
        q: 'Um trapézio retângulo tem um ângulo agudo medindo <strong>52°</strong>. Quais são as medidas dos seus <strong>outros três ângulos</strong>?',
        alts: [
          '90°, 90° e 38°',
          '90°, 52° e 128°',
          '90°, 90° e 128°',
          '60°, 90° e 158°'
        ],
        correta: 2,
        res: 'Há dois ângulos de 90°. O quarto é 360° − (90° + 90° + 52°) = 128°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 60,
        q: 'Os quatro ângulos internos de um trapézio escaleno incluem <strong>70° e 110°</strong> (entre um par de lados) e <strong>60°</strong> na base maior. Qual é o quarto ângulo?',
        alts: [
          '120°',
          '110°',
          '100°',
          '130°'
        ],
        correta: 0,
        res: '360° − (70° + 110° + 60°) = 360° − 240° = 120°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 90,
        q: 'Por que um trapézio <strong>não pode</strong> ter exatamente <strong>3 ângulos retos</strong>?',
        alts: [
          'Porque a soma daria 180°.',
          'Porque trapézio não tem ângulo de 90°.',
          'Porque o 4º ângulo teria que ser 360° − 270° = 90°, transformando-o em um retângulo (2 pares paralelos).',
          'Porque o lado ficaria curvo.'
        ],
        correta: 2,
        res: 'Três ângulos de 90° forçam o quarto a ser 90° também — gerando um retângulo, não um trapézio!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 28',
        tempo: 90,
        q: 'Num trapézio isósceles, os ângulos de uma mesma base medem <strong>2x</strong> e <strong>x + 40°</strong>. Qual é a medida dos ângulos da <strong>outra base</strong>?',
        alts: [
          '100°',
          '80°',
          '110°',
          '120°'
        ],
        correta: 0,
        res: '2x = x + 40° ⇒ x = 40°, então cada ângulo dessa base mede 80°. Os da outra base medem 180° − 80° = 100°.'
      }
    ]
  };

  // =========================================================================
  // 20. 7ef-l06-geo-mod-29  — Circunferência e seu perímetro
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-geo-mod-29'] = {
    titulo: 'Circunferência e seu perímetro',
    referencia: 'Livro 6 • Cenários de transformação • Geometria • Módulo 29',
    moduloAnterior: 'Quadriláteros especiais (II)',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 28',
      titulo: 'O Essencial: Trapézios e Seus Ângulos',
      mapaSvg: svgMapa('Trapézios', 'e Tipos', 'Mapa mental do Módulo 28 de Geometria: Quadriláteros especiais II', ['1. DEFINIÇÃO', 'Exatamente 1 par de', 'lados paralelos (bases)'], ['2. ISÓSCELES', 'Lados oblíquos iguais', 'ângulos da base iguais'], ['3. RETÂNGULO', 'Possui exatamente', '2 ângulos retos (90°)'], ['4. ESCALENO', 'Lados não paralelos', 'diferentes • Sᵢ = 360°']),
      pontos: [
        'O <strong>trapézio</strong> possui exatamente <strong>1 par de lados paralelos</strong> (bases maior e menor).',
        'Tipos: <strong>retângulo</strong> (2 ângulos de 90°), <strong>isósceles</strong> (lados não paralelos iguais) e <strong>escaleno</strong>.',
        'Os ângulos colaterais entre as bases somam <strong>180°</strong> e todos os quatro somam <strong>360°</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 30,
        q: 'Quantos pares de lados paralelos definem um <strong>trapézio</strong>?',
        alts: [
          '0',
          '2',
          '1',
          '3'
        ],
        correta: 2,
        res: 'Exatamente 1 par de lados opostos paralelos.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 30,
        q: 'No trapézio <strong>isósceles</strong>, os ângulos de uma mesma base são:',
        alts: [
          'Suplementares.',
          'Sempre 90°.',
          'Congruentes (iguais).',
          'Sempre agudos.'
        ],
        correta: 2,
        res: 'Simetria ⇒ ângulos de cada base são iguais.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 30,
        q: 'Um trapézio com 2 ângulos retos é chamado de:',
        alts: [
          'Retângulo',
          'Isósceles',
          'Escaleno',
          'Regular'
        ],
        correta: 0,
        res: 'Trapézio retângulo possui um lado perpendicular às bases.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 30,
        q: 'Um trapézio isósceles tem um ângulo da base maior medindo <strong>72°</strong>. Os ângulos da base menor medem:',
        alts: [
          '72°',
          '90°',
          '118°',
          '108°'
        ],
        correta: 3,
        res: '180° − 72° = 108°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 30,
        q: 'A soma dos quatro ângulos internos de um trapézio é:',
        alts: [
          '180°',
          '360°',
          '270°',
          '540°'
        ],
        correta: 1,
        res: 'Todo quadrilátero convexo tem Sᵢ = 360°.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 60,
        q: 'Um trapézio cujos lados não paralelos têm medidas <strong>5 cm e 7 cm</strong> é:',
        alts: [
          'Isósceles',
          'Escaleno',
          'Quadrado',
          'Losango'
        ],
        correta: 1,
        res: 'Lados não paralelos diferentes ⇒ escaleno.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 60,
        q: 'Um trapézio retângulo pode ter um ângulo interno de <strong>60°</strong>?',
        alts: [
          'Apenas se for isósceles.',
          'Não, todos devem ser 90°.',
          'Não, pois passaria de 360°.',
          'Sim, o outro ângulo será 120°.'
        ],
        correta: 3,
        res: '90° + 90° + 60° + 120° = 360°!'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 28',
        tempo: 60,
        q: 'Um trapézio retângulo tem ângulos <strong>90°, 90°, 130° e x</strong>. Qual é o valor de <strong>x</strong>?',
        alts: [
          '50°',
          '40°',
          '60°',
          '70°'
        ],
        correta: 0,
        res: '180° − 130° = 50°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 30,
        q: 'Qual é a definição correta de <strong>circunferência</strong>?',
        alts: [
          'Um polígono com 100 lados.',
          'O conjunto de todos os pontos do plano que estão à mesma distância (raio) de um ponto fixo (centro).',
          'Qualquer reta que corta o plano.',
          'Um retângulo arredondado.'
        ],
        correta: 1,
        res: 'Circunferência é o lugar geométrico dos pontos equidistantes do centro: d(P, O) = r.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 30,
        q: 'Como o <strong>diâmetro (d)</strong> se relaciona com o <strong>raio (r)</strong> de uma circunferência?',
        alts: [
          'd = 2 · r',
          'd = r ÷ 2',
          'd = r + 2',
          'd = r²'
        ],
        correta: 0,
        res: 'O diâmetro atravessa o centro ligando dois pontos da circunferência: d = 2r.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 30,
        q: 'Qual é a fórmula do <strong>comprimento (perímetro) C</strong> de uma circunferência?',
        alts: [
          'C = π · r',
          'C = 2 · r',
          'C = 2 · π · r (ou π · d)',
          'C = π · r²'
        ],
        correta: 2,
        res: 'A razão C ÷ d é constante e vale π ≈ 3,14; logo C = π · d = 2 · π · r.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 30,
        q: 'Qual valor aproximado costuma ser usado para o número <strong>π (pi)</strong> nos cálculos escolares?',
        alts: [
          '2,14',
          '3,14',
          '3,41',
          '4,13'
        ],
        correta: 1,
        res: 'π é um número irracional aproximadamente igual a 3,14159... (usamos π ≈ 3,14).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 30,
        q: 'Observe a circunferência da figura. Usando <strong>π = 3,14</strong>, qual é o seu comprimento?',
        svg: svgCirc('r = 5 cm', 'C = ? (π ≈ 3,14)', 'Circunferência de raio 5 cm'),
        alts: [
          '15,7 cm',
          '78,5 cm',
          '62,8 cm',
          '31,4 cm'
        ],
        correta: 3,
        res: 'r = 5 cm ⇒ C = 2 · 3,14 · 5 = 31,4 cm.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 30,
        q: 'Uma moeda tem <strong>diâmetro de 2 cm</strong>. Usando <strong>π = 3,14</strong>, seu contorno mede aproximadamente:',
        alts: [
          '3,14 cm',
          '4 cm',
          '12,56 cm',
          '6,28 cm'
        ],
        correta: 3,
        res: 'C = π · d = 3,14 × 2 = 6,28 cm.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 60,
        q: 'Se <strong>triplicarmos o raio</strong> de uma circunferência, o que acontece com o seu comprimento (perímetro)?',
        alts: [
          'Fica 6 vezes maior.',
          'Triplica também (× 3).',
          'Fica 9 vezes maior.',
          'Não muda.'
        ],
        correta: 1,
        res: 'C = 2πr é diretamente proporcional ao raio: triplicar r triplica C.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 60,
        q: 'A razão <strong>C ÷ d</strong> (comprimento dividido pelo diâmetro) em uma moeda pequena comparada à roda de um caminhão:',
        alts: [
          'É maior no caminhão.',
          'É maior na moeda.',
          'É exatamente igual em ambas (vale π).',
          'Depende do material.'
        ],
        correta: 2,
        res: 'Para toda circunferência, independente do tamanho, C ÷ d = π ≈ 3,14.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 60,
        q: 'Uma pista circular tem comprimento de <strong>62,8 m</strong>. Usando <strong>π = 3,14</strong>, qual é o seu <strong>raio</strong>?',
        alts: [
          '10 m',
          '5 m',
          '15 m',
          '20 m'
        ],
        correta: 0,
        res: '62,8 = 2 · 3,14 · r ⇒ 62,8 = 6,28 · r ⇒ r = 10 m.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 60,
        q: 'Qual é o comprimento de uma <strong>semicircunferência</strong> (apenas o arco) de raio <strong>10 cm</strong>, usando <strong>π = 3,14</strong>?',
        alts: [
          '15,7 cm',
          '51,4 cm',
          '31,4 cm',
          '62,8 cm'
        ],
        correta: 2,
        res: 'Arco inteiro = 2 · 3,14 · 10 = 62,8 cm. Metade = 31,4 cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 90,
        q: 'Para calcular o <strong>perímetro da figura fechada</strong> de um semicírculo (arco + base reta), um estudante fez apenas <strong>π · r</strong>. O que ele esqueceu?',
        alts: [
          'De somar o diâmetro (2r) que fecha a figura pela base reta.',
          'De multiplicar por 2.',
          'De dividir por 3,14.',
          'Não esqueceu nada.'
        ],
        correta: 0,
        res: 'Um semicírculo fechado tem perímetro = arco (πr) + diâmetro (2r).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 29',
        tempo: 90,
        q: 'Uma roda de bicicleta tem <strong>diâmetro de 0,6 m</strong>. Usando <strong>π = 3,14</strong>, quantos metros ela avança aproximadamente em <strong>10 voltas completas</strong>?',
        alts: [
          '1,884 m',
          '6,28 m',
          '37,68 m',
          '18,84 m'
        ],
        correta: 3,
        res: '1 volta: C = 3,14 × 0,6 = 1,884 m. Em 10 voltas: 1,884 × 10 = 18,84 m.'
      }
    ]
  };

  // =========================================================================
  // 21. 7ef-l06-geo-mod-30  — Construção de circunferências e arte
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l06-geo-mod-30'] = {
    titulo: 'Construção de circunferências e arte',
    referencia: 'Livro 6 • Cenários de transformação • Geometria • Módulo 30',
    moduloAnterior: 'Circunferência e seu perímetro',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geo Módulo 29',
      titulo: 'O Essencial: Circunferência e Seu Perímetro',
      mapaSvg: svgMapa('Circunferência', 'e Perímetro', 'Mapa mental do Módulo 29 de Geometria: Circunferência e seu perímetro', ['1. DEFINIÇÃO', 'Pontos à mesma', 'distância r do centro O'], ['2. RAIO E DIÂMETRO', 'd = 2 · r', 'r = d ÷ 2'], ['3. NÚMERO π', 'π = C ÷ d ≈ 3,14', 'igual em todo círculo'], ['4. COMPRIMENTO', 'C = 2 · π · r', 'ou C = π · d']),
      pontos: [
        'A circunferência reúne todos os pontos equidistantes do centro (<strong>d(P, O) = r</strong>).',
        'O <strong>diâmetro</strong> é o dobro do raio (<strong>d = 2r</strong>) e <strong>C ÷ d = π ≈ 3,14</strong>.',
        'Fórmula do perímetro: <strong>C = 2 · π · r = π · d</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 30,
        q: 'A distância fixa entre o centro O e qualquer ponto da circunferência chama-se:',
        alts: [
          'Perímetro',
          'Raio',
          'Vértice',
          'Diagonal'
        ],
        correta: 1,
        res: 'O raio (r) é a distância constante do centro à circunferência.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 30,
        q: 'Se o raio de uma circunferência mede <em>r</em>, o diâmetro mede:',
        alts: [
          'r ÷ 2',
          'r²',
          'π · r',
          '2 · r'
        ],
        correta: 3,
        res: 'O diâmetro atravessa o centro e equivale exatamente ao dobro do raio: d = 2r.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 30,
        q: 'A fórmula do comprimento da circunferência é:',
        alts: [
          'C = 2 · π · r',
          'C = π · r',
          'C = 2 · r',
          'C = π + d'
        ],
        correta: 0,
        res: 'C = 2πr = πd.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 30,
        q: 'Qual é o <strong>raio</strong> de uma circunferência de diâmetro <strong>18 cm</strong>?',
        alts: [
          '6 cm',
          '12 cm',
          '9 cm',
          '36 cm'
        ],
        correta: 2,
        res: 'r = 18 ÷ 2 = 9 cm.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 30,
        q: 'Com <strong>π = 3,14</strong>, qual é o comprimento de uma circunferência de <strong>diâmetro 10 cm</strong>?',
        alts: [
          '15,7 cm',
          '62,8 cm',
          '31,4 cm',
          '100 cm'
        ],
        correta: 2,
        res: 'C = 3,14 × 10 = 31,4 cm.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 60,
        q: 'Ao dobrarmos o raio de uma circunferência, o comprimento:',
        alts: [
          'Dobra.',
          'Triplica.',
          'Quadruplica.',
          'Não muda.'
        ],
        correta: 0,
        res: 'C é proporcional a r.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 60,
        q: 'O número π é obtido pela razão:',
        alts: [
          'C − d',
          'r ÷ d',
          'd ÷ C',
          'C ÷ d'
        ],
        correta: 3,
        res: 'π = Comprimento ÷ diâmetro.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Rev. Geo 29',
        tempo: 60,
        q: 'Com <strong>π = 3</strong> (aproximação), o comprimento de uma roda de raio <strong>5 cm</strong> é:',
        alts: [
          '15 cm',
          '30 cm',
          '20 cm',
          '45 cm'
        ],
        correta: 1,
        res: 'C = 2 · 3 · 5 = 30 cm.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 30,
        q: 'Qual instrumento geométrico clássico é usado para traçar circunferências e arcos preservando exatamente a medida do <strong>raio</strong>?',
        alts: [
          'Esquadro',
          'Transferidor',
          'Compasso',
          'Trena dobrável'
        ],
        correta: 2,
        res: 'A ponta seca fixa o centro O e a abertura fixa o raio r com precisão.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 30,
        q: 'Na construção de uma <strong>rosácea de 6 pétalas</strong> dentro de uma circunferência, qual abertura mantemos no compasso?',
        alts: [
          'A mesma medida do raio (r) da circunferência.',
          'O dobro do diâmetro.',
          'Um terço do raio.',
          'Uma abertura diferente a cada arco.'
        ],
        correta: 0,
        res: 'Caminhando com a abertura igual ao raio r sobre a circunferência, obtemos exatamente 6 divisões iguais!'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 30,
        q: 'Quando ligamos consecutivamente os <strong>6 pontos</strong> obtidos marcando arcos de abertura igual ao raio sobre a circunferência, formamos um:',
        alts: [
          'Quadrado',
          'Pentágono regular',
          'Trapézio',
          'Hexágono regular'
        ],
        correta: 3,
        res: '6 cordas de comprimento r fecham um hexágono regular inscrito.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 30,
        q: 'O que são <strong>circunferências concêntricas</strong> muito usadas em mandalas e composições artísticas?',
        alts: [
          'Circunferências que não têm centro.',
          'Circunferências que compartilham o mesmo centro e têm raios diferentes.',
          'Circunferências do mesmo tamanho separadas.',
          'Linhas retas paralelas.'
        ],
        correta: 1,
        res: 'Concêntricas = mesmo centro O, raios distintos (como as ondas em um lago).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 30,
        q: 'Se desenharmos um hexágono regular inscrito numa circunferência de <strong>raio 4 cm</strong>, qual será o <strong>perímetro</strong> desse hexágono?',
        alts: [
          '24 cm',
          '20 cm',
          '16 cm',
          '28 cm'
        ],
        correta: 0,
        res: 'Cada lado vale r = 4 cm. Como são 6 lados: P = 6 × 4 = 24 cm.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 30,
        q: 'Na figura de duas circunferências concêntricas (<strong>r₁ = 3 cm</strong> e <strong>r₂ = 5 cm</strong>), qual é a distância entre as duas linhas circulares?',
        svg: svgConcentricas(3, 5, 'r₁ = 3 cm • r₂ = 5 cm', 'Duas circunferências concêntricas de raios 3 cm e 5 cm'),
        alts: [
          '5 cm',
          '3 cm',
          '2 cm',
          '8 cm'
        ],
        correta: 2,
        res: 'Distância radial entre elas = r₂ − r₁ = 5 − 3 = 2 cm.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 60,
        q: 'Por que <strong>6 arcos de abertura r</strong> fecham exatamente uma volta completa (360°) na circunferência?',
        alts: [
          'Porque π vale exatamente 6.',
          'Porque cada lado r forma com dois raios um triângulo equilátero de ângulo central 60°, e 6 × 60° = 360°.',
          'Porque todo polígono tem 6 lados.',
          'Porque o compasso gira apenas 6 vezes.'
        ],
        correta: 1,
        res: 'Cada setor junta dois raios r e uma corda r → triângulo equilátero (60°). Seis deles somam 360°!'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 60,
        q: 'Se ligarmos de forma alternada apenas <strong>3 dos 6 pontos</strong> da rosácea (pulando um ponto a cada passo), qual figura surge?',
        alts: [
          'Retângulo.',
          'Quadrado.',
          'Losango.',
          'Triângulo equilátero inscrito.'
        ],
        correta: 3,
        res: 'Pulando um vértice no hexágono regular, obtemos 3 lados iguais: um triângulo equilátero!'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 60,
        q: 'Uma composição usa <strong>3 circunferências tangentes externas iguais</strong> alinhadas, cada uma com <strong>raio 2,5 cm</strong>. Qual é o comprimento total da faixa horizontal ocupada?',
        alts: [
          '7,5 cm',
          '10 cm',
          '18 cm',
          '15 cm'
        ],
        correta: 3,
        res: 'Cada diâmetro mede 2 × 2,5 = 5 cm. Alinhadas lado a lado: 3 × 5 = 15 cm.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 60,
        q: 'Numa mandala artística há uma rosácea central de 6 pétalas. Se o raio da circunferência maior for <strong>6 cm</strong>, quanto mede cada <strong>arco de circunferência</strong> (1/6 da volta), com <strong>π = 3,14</strong>?',
        alts: [
          '3,14 cm',
          '6,28 cm',
          '9,42 cm',
          '12,56 cm'
        ],
        correta: 1,
        res: 'Volta completa: C = 2 · 3,14 · 6 = 37,68 cm. 1/6 da volta = 37,68 ÷ 6 = 6,28 cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 90,
        q: 'Em uma construção geométrica com compasso, ao desenharmos dois círculos de mesmo raio <strong>r</strong> cujos centros estão à distância <strong>r</strong> um do outro, os dois pontos de interseção formam com os centros:',
        alts: [
          'Dois ângulos rasos.',
          'Um quadrado perfeito.',
          'Dois triângulos equiláteros (um acima e outro abaixo da linha dos centros).',
          'Nenhum polígono fechado.'
        ],
        correta: 2,
        res: 'Todos os segmentos (centro-centro e centro-interseção) medem r — formando dois triângulos equiláteros!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'provisoria_sem_pdf',
        origemLabel: 'Provisória • Geo 30',
        tempo: 90,
        q: 'Para criar um padrão simétrico com <strong>8 pétalas</strong> igualmente espaçadas ao redor do centro O, qual deve ser o <strong>ângulo central</strong> entre os centros de duas pétalas vizinhas?',
        alts: [
          '45°',
          '30°',
          '60°',
          '72°'
        ],
        correta: 0,
        res: '360° ÷ 8 = 45° entre pétalas consecutivas.'
      }
    ]
  };

})();
