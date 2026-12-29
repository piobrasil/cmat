/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (9º Ano • Coleção Infinito 2027)
   Bloco 6: Livro 8 (Cap. 19 — Matemática financeira; Cap. 20 — Medidas de
            tendência central; Cap. 21 — Contagem e Probabilidade)
            + Livro 9 (Cap. 22 — Área de figuras geométricas planas;
            Cap. 23 — Volume)
   15 módulos (5 openers + 10 continuações) • 260 questões
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('livro_aplicacao'|'revisao_anterior'), origemLabel,
              tempo (30|60|90), q, svg (opcional), alts[4], correta, res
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
        '<text x="' + (x + 106) + '" y="' + (y + 47) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="600" fill="#1E293B">' + esc(b[1]) + '</text>' +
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
      '<rect x="328" y="96" width="204" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="16.5" font-weight="900" fill="#FFFFFF">' + esc(c1) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#DBEAFE">' + esc(c2) + '</text>' +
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

  function svgFluxo(titulo, b1t, b1v, op, b2t, b2v, b3t, b3v, aria) {
    var inner =
      '<text x="210" y="24" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(titulo) + '</text>' +
      '<rect x="18" y="42" width="110" height="62" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.8"/>' +
      '<text x="73" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#1E3A8A">' + esc(b1t) + '</text>' +
      '<text x="73" y="88" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="900" fill="#1D4ED8">' + esc(b1v) + '</text>' +
      '<line x1="128" y1="73" x2="152" y2="73" stroke="#475569" stroke-width="2.2"/>' +
      '<polygon points="156,73 148,68 148,78" fill="#475569"/>' +
      '<rect x="156" y="42" width="108" height="62" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.8"/>' +
      '<text x="210" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#92400E">' + esc(b2t) + '</text>' +
      '<text x="210" y="88" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13.5" font-weight="900" fill="#B45309">' + esc(b2v) + '</text>' +
      '<line x1="264" y1="73" x2="288" y2="73" stroke="#475569" stroke-width="2.2"/>' +
      '<polygon points="292,73 284,68 284,78" fill="#475569"/>' +
      '<rect x="292" y="42" width="110" height="62" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.8"/>' +
      '<text x="347" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#065F46">' + esc(b3t) + '</text>' +
      '<text x="347" y="88" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="900" fill="#047857">' + esc(b3v) + '</text>' +
      '<text x="210" y="122" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#475569">' + esc(op) + '</text>';
    return svgShell(inner, aria);
  }

  function svgBarras(titulo, labels, vals, maxV, cor, aria) {
    var n = labels.length;
    var plotX = 48, plotW = 340, baseY = 108, maxH = 68;
    var step = plotW / n;
    var bw = Math.min(48, step * 0.56);
    var out = '<text x="210" y="21" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(titulo) + '</text>' +
      '<line x1="42" y1="' + baseY + '" x2="396" y2="' + baseY + '" stroke="#334155" stroke-width="1.6"/>';
    for (var i = 0; i < n; i++) {
      var h = Math.round((vals[i] / maxV) * maxH);
      var cx = plotX + step * i + step / 2;
      var x = cx - bw / 2;
      var y = baseY - h;
      var c = (typeof cor === 'string') ? cor : cor[i % cor.length];
      out += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="' + h + '" rx="4" fill="' + c + '"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y - 5) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(String(vals[i]).replace('.', ',')) + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (baseY + 15) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#475569">' + esc(labels[i]) + '</text>';
    }
    return svgShell(out, aria);
  }

  function svgRol(titulo, nums, hiIdx, nota, aria) {
    var n = nums.length;
    var w = Math.min(44, Math.floor(360 / n) - 4);
    var totalW = n * (w + 4) - 4;
    var startX = (420 - totalW) / 2;
    var out = '<text x="210" y="26" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(titulo) + '</text>';
    for (var i = 0; i < n; i++) {
      var hi = hiIdx.indexOf(i) !== -1;
      var x = startX + i * (w + 4);
      out += '<rect x="' + x + '" y="46" width="' + w + '" height="44" rx="7" fill="' + (hi ? '#DBEAFE' : '#FFFFFF') + '" stroke="' + (hi ? '#1D4ED8' : '#CBD5E1') + '" stroke-width="' + (hi ? '2.4' : '1.4') + '"/>' +
        '<text x="' + (x + w / 2) + '" y="74" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="14" font-weight="900" fill="' + (hi ? '#1E3A8A' : '#334155') + '">' + esc(nums[i]) + '</text>' +
        '<text x="' + (x + w / 2) + '" y="103" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="700" fill="#64748B">' + (i + 1) + 'º</text>';
    }
    out += '<text x="210" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#475569">' + esc(nota) + '</text>';
    return svgShell(out, aria);
  }

  function svgSlots(titulo, slots, rodape, aria) {
    var n = slots.length;
    var bw = Math.min(62, Math.floor(340 / n) - 14);
    var gap = 18;
    var totalW = n * bw + (n - 1) * gap;
    var sx = (420 - totalW) / 2;
    var out = '<text x="210" y="25" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(titulo) + '</text>';
    for (var i = 0; i < n; i++) {
      var x = sx + i * (bw + gap);
      out += '<rect x="' + x + '" y="46" width="' + bw + '" height="48" rx="9" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>' +
        '<text x="' + (x + bw / 2) + '" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="16" font-weight="900" fill="#1D4ED8">' + esc(slots[i][0]) + '</text>' +
        '<text x="' + (x + bw / 2) + '" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + esc(slots[i][1]) + '</text>';
      if (i < n - 1) {
        out += '<text x="' + (x + bw + gap / 2) + '" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="16" font-weight="900" fill="#64748B">×</text>';
      }
    }
    out += '<text x="210" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">' + esc(rodape) + '</text>';
    return svgShell(out, aria);
  }

  function svgUrna(nV, nA, nota, aria) {
    var out = '<path d="M 66 36 L 66 106 Q 66 118 78 118 L 166 118 Q 178 118 178 106 L 178 36" fill="#FFFFFF" stroke="#334155" stroke-width="2.4"/>' +
      '<line x1="58" y1="36" x2="186" y2="36" stroke="#334155" stroke-width="2.8" stroke-linecap="round"/>';
    var total = nV + nA;
    for (var i = 0; i < total && i < 10; i++) {
      var col = i % 5;
      var row = Math.floor(i / 5);
      var cx = 86 + col * 18;
      var cy = 104 - row * 20;
      var cor = i < nV ? '#DC2626' : '#2563EB';
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="7.5" fill="' + cor + '" stroke="#fff" stroke-width="1.3"/>';
    }
    out += '<rect x="212" y="34" width="184" height="76" rx="10" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<circle cx="232" cy="56" r="6" fill="#DC2626"/>' +
      '<text x="245" y="60" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + nV + ' vermelhas</text>' +
      '<circle cx="232" cy="78" r="6" fill="#2563EB"/>' +
      '<text x="245" y="82" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + nA + ' azuis</text>' +
      '<text x="304" y="101" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#1D4ED8">' + esc(nota) + '</text>';
    return svgShell(out, aria);
  }

  function svgParal(tipo, l1, l2, l3, aria) {
    var out = '';
    if (tipo === 'losango') {
      out = '<polygon points="145,22 225,70 145,118 65,70" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
        '<line x1="65" y1="70" x2="225" y2="70" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<line x1="145" y1="22" x2="145" y2="118" stroke="#059669" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<rect x="145" y="60" width="9" height="10" fill="none" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="190" y="64" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(l1) + '</text>' +
        '<text x="152" y="45" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">' + esc(l2) + '</text>' +
        '<rect x="256" y="42" width="142" height="58" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>' +
        '<text x="327" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065F46">Losango</text>' +
        '<text x="327" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#047857">' + esc(l3) + '</text>';
    } else if (tipo === 'paralelogramo') {
      out = '<polygon points="72,106 206,106 242,36 108,36" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
        '<line x1="108" y1="36" x2="108" y2="106" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<rect x="108" y="96" width="10" height="10" fill="none" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="140" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">' + esc(l1) + '</text>' +
        '<text x="115" y="75" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(l2) + '</text>' +
        '<text x="233" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#475569">' + esc(l3) + '</text>' +
        '<rect x="278" y="42" width="122" height="58" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>' +
        '<text x="339" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#92400E">Use a altura ⊥</text>' +
        '<text x="339" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#B45309">A = b · h</text>';
    } else {
      out = '<rect x="74" y="34" width="154" height="72" rx="3" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
        '<text x="151" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">' + esc(l1) + '</text>' +
        '<text x="236" y="75" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#047857">' + esc(l2) + '</text>' +
        '<rect x="278" y="44" width="122" height="54" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>' +
        '<text x="339" y="66" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">Retângulo</text>' +
        '<text x="339" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">' + esc(l3) + '</text>';
    }
    return svgShell(out, aria);
  }

  function svgTrapezio(tipo, BLbl, bLbl, hLbl, nota, aria) {
    var pts = tipo === 'retangulo' ? '72,106 232,106 184,36 72,36' : '64,106 236,106 196,36 104,36';
    var hx = tipo === 'retangulo' ? 72 : 104;
    var out = '<polygon points="' + pts + '" fill="#F5F3FF" stroke="#7C3AED" stroke-width="2.4"/>' +
      '<line x1="' + hx + '" y1="36" x2="' + hx + '" y2="106" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<rect x="' + hx + '" y="96" width="10" height="10" fill="none" stroke="#334155" stroke-width="1.3"/>' +
      '<text x="150" y="28" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#5B21B6">' + esc(bLbl) + '</text>' +
      '<text x="150" y="123" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#5B21B6">' + esc(BLbl) + '</text>' +
      '<text x="' + (hx + 7) + '" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(hLbl) + '</text>' +
      '<rect x="262" y="42" width="136" height="58" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.6"/>' +
      '<text x="330" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#5B21B6">Trapézio</text>' +
      '<text x="330" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#0F172A">' + esc(nota) + '</text>';
    return svgShell(out, aria);
  }

  function svgTriangulo(tipo, l1, l2, l3, aria) {
    var out = '';
    if (tipo === 'heron') {
      out = '<polygon points="62,108 232,108 164,30" fill="#ECFDF5" stroke="#059669" stroke-width="2.4"/>' +
        '<text x="147" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#065F46">' + esc(l1) + '</text>' +
        '<text x="101" y="64" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#065F46">' + esc(l2) + '</text>' +
        '<text x="206" y="64" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#065F46">' + esc(l3) + '</text>' +
        '<rect x="260" y="38" width="140" height="66" rx="8" fill="#FFFFFF" stroke="#10B981" stroke-width="1.6"/>' +
        '<text x="330" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065F46">Fórmula de Heron</text>' +
        '<text x="330" y="80" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#334155">p = (a + b + c) / 2</text>' +
        '<text x="330" y="96" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">A = √(p(p−a)(p−b)(p−c))</text>';
    } else if (tipo === 'obtuso') {
      out = '<polygon points="96,106 210,106 54,36" fill="#FEF3C7" stroke="#D97706" stroke-width="2.4"/>' +
        '<line x1="54" y1="106" x2="96" y2="106" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<line x1="54" y1="36" x2="54" y2="106" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<rect x="54" y="96" width="9" height="10" fill="none" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="153" y="123" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#92400E">' + esc(l1) + '</text>' +
        '<text x="48" y="75" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(l2) + '</text>' +
        '<rect x="252" y="42" width="146" height="58" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.6"/>' +
        '<text x="325" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#92400E">Obtusângulo</text>' +
        '<text x="325" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#B45309">' + esc(l3) + '</text>';
    } else {
      out = '<polygon points="74,108 214,108 144,28" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
        '<line x1="144" y1="28" x2="144" y2="108" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<rect x="144" y="98" width="9" height="10" fill="none" stroke="#334155" stroke-width="1.3"/>' +
        '<text x="144" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">' + esc(l1) + '</text>' +
        '<text x="152" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(l2) + '</text>' +
        '<rect x="254" y="42" width="144" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
        '<text x="326" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">Triângulo</text>' +
        '<text x="326" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">' + esc(l3) + '</text>';
    }
    return svgShell(out, aria);
  }

  function svgPoligReg(n, lLbl, aLbl, nota, aria) {
    var cx = 132, cy = 72, r = 50;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pts.push((cx + r * Math.cos(ang)).toFixed(1) + ',' + (cy + r * Math.sin(ang)).toFixed(1));
    }
    var a1 = -Math.PI / 2 + (2 * Math.PI * Math.floor(n / 2)) / n;
    var a2 = -Math.PI / 2 + (2 * Math.PI * (Math.floor(n / 2) + 1)) / n;
    var mx = cx + r * (Math.cos(a1) + Math.cos(a2)) / 2;
    var my = cy + r * (Math.sin(a1) + Math.sin(a2)) / 2;
    var out = '<polygon points="' + pts.join(' ') + '" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#DC2626" stroke-width="2.2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.4" fill="#0F172A"/>' +
      '<text x="' + (cx + 8) + '" y="' + (cy + 26) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(aLbl) + '</text>' +
      '<text x="' + cx + '" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">' + esc(lLbl) + '</text>' +
      '<rect x="232" y="42" width="166" height="58" rx="8" fill="#FFFFFF" stroke="#3B82F6" stroke-width="1.6"/>' +
      '<text x="315" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">Polígono regular (' + n + ' lados)</text>' +
      '<text x="315" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1D4ED8">' + esc(nota) + '</text>';
    return svgShell(out, aria);
  }

  function svgCircReg(tipo, RLbl, rLbl, tag, aria) {
    var out = '';
    if (tipo === 'coroa') {
      out = '<circle cx="132" cy="72" r="50" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="132" cy="72" r="24" fill="#f8fafc" stroke="#DC2626" stroke-width="2"/>' +
        '<circle cx="132" cy="72" r="3" fill="#0F172A"/>' +
        '<line x1="132" y1="72" x2="182" y2="72" stroke="#1D4ED8" stroke-width="2"/>' +
        '<line x1="132" y1="72" x2="132" y2="48" stroke="#DC2626" stroke-width="2"/>' +
        '<text x="160" y="67" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#1E3A8A">' + esc(RLbl) + '</text>' +
        '<text x="137" y="62" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(rLbl) + '</text>' +
        '<rect x="232" y="42" width="166" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
        '<text x="315" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">Coroa circular</text>' +
        '<text x="315" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">' + esc(tag) + '</text>';
    } else {
      out = '<circle cx="132" cy="72" r="48" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>' +
        '<path d="M 132 72 L 180 72 A 48 48 0 0 0 156 30.4 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2.2"/>' +
        '<text x="155" y="60" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#92400E">' + esc(rLbl) + '</text>' +
        '<text x="156" y="85" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#1E3A8A">' + esc(RLbl) + '</text>' +
        '<rect x="232" y="42" width="166" height="58" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.6"/>' +
        '<text x="315" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#92400E">Setor circular</text>' +
        '<text x="315" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#B45309">' + esc(tag) + '</text>';
    }
    return svgShell(out, aria);
  }

  function svgPrisma(tipo, d1, d2, d3, aria) {
    var out = '';
    if (tipo === 'hex') {
      out = '<polygon points="90,42 122,30 154,42 154,60 122,72 90,60" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2"/>' +
        '<path d="M 90 60 L 90 100 L 122 112 L 154 100 L 154 60" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>' +
        '<line x1="122" y1="72" x2="122" y2="112" stroke="#1D4ED8" stroke-width="1.8"/>' +
        '<text x="122" y="127" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">' + esc(d1) + '</text>' +
        '<text x="163" y="84" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(d2) + '</text>' +
        '<rect x="234" y="42" width="164" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
        '<text x="316" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">Prisma hexagonal</text>' +
        '<text x="316" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">' + esc(d3) + '</text>';
    } else {
      out = '<polygon points="68,54 156,54 186,32 98,32" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2"/>' +
        '<rect x="68" y="54" width="88" height="52" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2"/>' +
        '<polygon points="156,54 186,32 186,84 156,106" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>' +
        '<text x="112" y="122" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">' + esc(d1) + '</text>' +
        '<text x="193" y="64" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(d2) + '</text>' +
        '<text x="176" y="106" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(d3) + '</text>' +
        '<rect x="242" y="42" width="156" height="58" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>' +
        '<text x="320" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#065F46">Prisma reto</text>' +
        '<text x="320" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#047857">V = A base · h</text>';
    }
    return svgShell(out, aria);
  }

  function svgCilindro(modo, rLbl, hLbl, tag, aria) {
    var out = '';
    if (modo === 'planificacao') {
      out = '<rect x="64" y="46" width="156" height="52" rx="2" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="142" cy="28" r="16" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.8"/>' +
        '<circle cx="142" cy="116" r="16" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.8"/>' +
        '<text x="142" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">' + esc(rLbl) + '</text>' +
        '<text x="56" y="76" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#DC2626">' + esc(hLbl) + '</text>' +
        '<rect x="242" y="42" width="156" height="58" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.6"/>' +
        '<text x="320" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#92400E">Planificação</text>' +
        '<text x="320" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#B45309">' + esc(tag) + '</text>';
    } else {
      out = '<ellipse cx="122" cy="40" rx="44" ry="12" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<path d="M 78 40 L 78 102 A 44 12 0 0 0 166 102 L 166 40" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="122" y1="40" x2="166" y2="40" stroke="#DC2626" stroke-width="2"/>' +
        '<circle cx="122" cy="40" r="2.8" fill="#0F172A"/>' +
        '<text x="144" y="34" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(rLbl) + '</text>' +
        '<text x="174" y="75" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">' + esc(hLbl) + '</text>' +
        '<rect x="234" y="42" width="164" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
        '<text x="316" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1E3A8A">' + (modo === 'semi' ? 'Semicilindro' : 'Cilindro reto') + '</text>' +
        '<text x="316" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">' + esc(tag) + '</text>';
    }
    return svgShell(out, aria);
  }

  function svgVistas(titulo, gF, gL, gS, aria) {
    function miniGrid(ox, oy, label, mat, cor) {
      var rows = mat.length, cols = mat[0].length, sz = 24;
      var s = '<text x="' + (ox + cols * sz / 2) + '" y="' + (oy - 7) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(label) + '</text>';
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var v = mat[r][c];
          s += '<rect x="' + (ox + c * sz) + '" y="' + (oy + r * sz) + '" width="' + sz + '" height="' + sz + '" fill="' + (v ? cor : '#FFFFFF') + '" stroke="#475569" stroke-width="1.3"/>';
          if (v && typeof v === 'string') {
            s += '<text x="' + (ox + c * sz + sz / 2) + '" y="' + (oy + r * sz + 16) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">' + esc(v) + '</text>';
          }
        }
      }
      return s;
    }
    var out = '<text x="210" y="23" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(titulo) + '</text>' +
      miniGrid(44, 52, 'Frontal', gF, '#2563EB') +
      miniGrid(176, 52, 'Lateral', gL, '#7C3AED') +
      miniGrid(308, 52, 'Superior', gS, '#059669');
    return svgShell(out, aria);
  }

  /* =========================================================================
     [78] 9ef-l08-mod-151 — Lucro e prejuízo (OPENER)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-151'] = {
    titulo: 'Lucro e prejuízo',
    referencia: 'Livro 8 • Grupo 10 • Módulo 151',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 30,
        q: 'Em uma venda comercial com preço de compra <strong>C</strong> e preço de venda <strong>V</strong>, há <strong>lucro</strong> sempre que:',
        alts: ['V = C', 'V &lt; C', 'V &gt; C', 'C &gt; 2V'],
        correta: 2,
        res: 'O lucro ocorre quando o valor vendido supera o custo de compra (V > C), resultando em L = V − C.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 30,
        q: 'Na definição trabalhada em sala, a taxa percentual de lucro ou de prejuízo é calculada sempre em relação ao:',
        alts: [
          'preço de compra (C).',
          'valor fixo de R$ 100,00.',
          'dobro do preço de venda.',
          'produto entre C e V.'
        ],
        correta: 0,
        res: 'Sem indicação em contrário, Taxa de lucro = L / C e Taxa de prejuízo = P / C, sempre sobre o custo C.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 30,
        q: 'Qual <strong>fator multiplicativo</strong> corresponde a um lucro de <strong>35%</strong> sobre o preço de compra C?',
        alts: ['0,35', '1,35', '0,65', '3,50'],
        correta: 1,
        res: 'Para aumento/lucro de i = 35% = 0,35, o fator é 1 + 0,35 = 1,35, logo V = 1,35 · C.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 30,
        q: 'Um produto sofre um <strong>desconto de 10%</strong> e depois um <strong>aumento de 10%</strong>. Comparando com o preço inicial, o preço final fica:',
        svg: svgFluxo('Remarcações Sucessivas', 'Início', 'P₀', 'Nunca se somam porcentagens: multiplicam-se os fatores!', '× 0,90', '−10%', '× 1,10', '+10%', 'Fluxo de desconto de 10% seguido de aumento de 10%'),
        alts: [
          'igual ao preço inicial.',
          '1% maior que o inicial.',
          '1% menor que o inicial.',
          '10% menor que o inicial.'
        ],
        correta: 2,
        res: 'Multiplicando os fatores: 0,90 · 1,10 = 0,99 = 99%. Logo há redução líquida de 1%.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 30,
        q: 'Uma blusa foi comprada por <strong>R$ 25,00</strong> e vendida por <strong>R$ 30,00</strong>. Qual foi a taxa de lucro sobre a compra?',
        alts: ['5%', '15%', '20%', '25%'],
        correta: 2,
        res: 'L = 30 − 25 = R$ 5,00. Taxa de lucro = 5 / 25 = 0,20 = 20%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 30,
        q: 'Uma camiseta custou <strong>R$ 25,00</strong> e foi vendida por <strong>R$ 22,00</strong>. Qual foi o prejuízo percentual sobre o custo?',
        alts: ['12%', '10%', '3%', '13,6%'],
        correta: 0,
        res: 'P = 25 − 22 = R$ 3,00. Taxa de prejuízo = 3 / 25 = 0,12 = 12%.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 60,
        q: 'Ao aplicar duas remarcações sucessivas em um preço, qual procedimento está <strong>matematicamente correto</strong>?',
        alts: ['Somar as duas taxas percentuais e aplicar uma vez.', 'Subtrair a menor taxa da maior e dividir por 2.', 'Aplicar a segunda taxa sempre sobre o preço original.', 'Multiplicar os respectivos fatores (1 ± i) pelo preço inicial.'],
        correta: 3,
        res: 'Cada remarcação incide sobre o valor atualizado; por isso multiplicam-se os fatores (1 + i) ou (1 − i).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 60,
        q: 'Após um prejuízo de <strong>10%</strong>, um bem foi vendido por V. Por que <strong>não</strong> recuperamos o custo C apenas somando 10% a V?',
        alts: [
          'Porque 10% de V é menor que 10% de C, já que V &lt; C.',
          'Porque 10% de V é sempre maior que C.',
          'Porque porcentagens não podem ser usadas em descontos.',
          'Porque seria necessário subtrair 10% de V.'
        ],
        correta: 0,
        res: 'Como V = 0,90·C é menor que C, calcular 10% sobre V resulta em valor menor do que o descontado inicialmente.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 60,
        q: 'Felipe obteve lucro de <strong>35%</strong> sobre a compra ao vender um produto por <strong>R$ 303,75</strong>. Qual foi o preço de compra C?',
        svg: svgFluxo('Cálculo Inverso', 'Compra (C)', '?', 'V = 1,35 · C  ⇒  C = V ÷ 1,35', 'Fator', '× 1,35', 'Venda (V)', 'R$ 303,75', 'Cálculo inverso do custo com lucro de 35%'),
        alts: ['R$ 197,44', 'R$ 225,00', 'R$ 268,75', 'R$ 200,00'],
        correta: 1,
        res: '1,35 · C = 303,75 ⇒ C = 303,75 / 1,35 = R$ 225,00.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 60,
        q: 'Uma mercadoria recebeu dois descontos sucessivos de <strong>20%</strong> e <strong>10%</strong>. Qual foi o desconto único equivalente?',
        alts: ['30%', '28%', '29%', '32%'],
        correta: 1,
        res: 'Fator final = 0,80 · 0,90 = 0,72 (72% do preço). Logo, o desconto total foi 100% − 72% = 28%.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 90,
        q: 'Um item sofreu um aumento de <strong>20%</strong> e, em seguida, outro aumento de <strong>20%</strong>. Em relação ao preço original, a alta acumulada foi:',
        alts: [
          'exatamente 40%, pois 20% + 20% = 40%.',
          'inferior a 40%, pois o segundo aumento incide sobre um valor menor.',
          'exatamente 42%, pela média das taxas.',
          'superior a 40% (44%), pois o segundo aumento incide também sobre o primeiro.'
        ],
        correta: 3,
        res: 'Fator acumulado = 1,20 · 1,20 = 1,44, o que representa aumento total de 44%.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 151',
        tempo: 90,
        q: 'Após uma perda de <strong>10%</strong> no valor, um carro foi vendido por <strong>R$ 31.050,00</strong>. Qual era o valor original desse carro?',
        alts: ['R$ 34.155,00', 'R$ 34.000,00', 'R$ 34.300,00', 'R$ 34.500,00'],
        correta: 3,
        res: '0,90 · C = 31.050 ⇒ C = 31.050 / 0,90 = R$ 34.500,00.'
      }
    ]
  };

  /* =========================================================================
     [79] 9ef-l08-mod-152-153 — Juros simples (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-152-153'] = {
    titulo: 'Juros simples',
    referencia: 'Livro 8 • Grupo 10 • Módulos 152 e 153',
    moduloAnterior: 'Lucro e prejuízo',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 151',
      titulo: 'O Essencial: Lucro e Prejuízo',
      mapaSvg: svgMapa('Lucro e', 'Prejuízo', 'Mapa mental do Módulo 151: Lucro e prejuízo', ['1. LUCRO E PREJUÍZO', 'L = V − C (se V > C)', 'P = C − V (se V < C)'], ['2. TAXA SOBRE CUSTO', 'Sempre em relação a C', 'L / C ou P / C'], ['3. FATOR MULTIPLICATIVO', 'Lucro: × (1 + i)', 'Prejuízo: × (1 − i)'], ['4. REMARCAÇÕES', 'Nunca somar porcentagens', 'Multiplicar os fatores']),
      pontos: [
        '<strong>Lucro</strong> (V &gt; C): L = V − C. <strong>Prejuízo</strong> (V &lt; C): P = C − V.',
        'Use o fator <strong>(1 + i)</strong> para lucro/aumento e <strong>(1 − i)</strong> para prejuízo/desconto.',
        'No cálculo inverso, <strong>divida</strong> pelo fator (C = V ÷ fator) — nunca aplique a taxa sobre V.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 30,
        q: 'Qual fórmula define o <strong>lucro (L)</strong> quando um produto de custo C é vendido por V (com V &gt; C)?',
        alts: ['L = C − V', 'L = V − C', 'L = C + V', 'L = V ÷ C'],
        correta: 1,
        res: 'O lucro é a diferença positiva entre o preço de venda e o custo: L = V − C.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 30,
        q: 'Qual fator multiplicativo representa um <strong>desconto de 15%</strong> sobre um valor?',
        alts: ['0,85', '0,15', '1,15', '1,85'],
        correta: 0,
        res: 'Desconto de 15% corresponde a 1 − 0,15 = 0,85 (85% do valor original).'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 30,
        q: 'Em uma liquidação, uma loja vende um item abaixo do preço de compra. Esse resultado é chamado de:',
        alts: ['montante.', 'superávit.', 'prejuízo.', 'fator unitário.'],
        correta: 2,
        res: 'Quando V < C, a diferença P = C − V representa prejuízo.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 30,
        q: 'Uma taxa percentual de <strong>4%</strong> escrita na forma decimal é:',
        alts: ['4,0', '0,4', '0,004', '0,04'],
        correta: 3,
        res: '4% = 4 / 100 = 0,04. Usar 4 em vez de 0,04 é um erro clássico em juros.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 30,
        q: 'Um objeto comprado por <strong>R$ 80,00</strong> foi vendido com lucro de <strong>25%</strong>. Qual foi o preço de venda?',
        alts: ['R$ 95,00', 'R$ 100,00', 'R$ 105,00', 'R$ 125,00'],
        correta: 1,
        res: 'V = 80 · 1,25 = R$ 100,00 (lucro de R$ 20,00).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 60,
        q: 'Um produto teve aumento de 10% e depois desconto de 10%. O preço final em relação ao inicial é:',
        alts: ['1% menor.', 'igual ao inicial.', '1% maior.', '10% maior.'],
        correta: 0,
        res: '1,10 · 0,90 = 0,99, ou seja, 1% menor que o preço original.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 60,
        q: 'Após lucro de 20%, um produto foi vendido por <strong>R$ 180,00</strong>. Qual foi o custo de compra C?',
        alts: ['R$ 144,00', 'R$ 160,00', 'R$ 150,00', 'R$ 155,00'],
        correta: 2,
        res: '1,20 · C = 180 ⇒ C = 180 / 1,20 = R$ 150,00.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 151',
        tempo: 60,
        q: 'Dois aumentos sucessivos de 10% e 20% equivalem a um único aumento de:',
        alts: ['30%', '28%', '31%', '32%'],
        correta: 3,
        res: '1,10 · 1,20 = 1,32 ⇒ aumento total de 32%.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 30,
        q: 'No regime de <strong>juros simples</strong>, os juros de cada período são calculados sempre sobre:',
        alts: [
          'o capital inicial (C).',
          'o montante do mês anterior.',
          'a metade da taxa i.',
          'o dobro do tempo t.'
        ],
        correta: 0,
        res: 'Nos juros simples, a base de cálculo é fixa: sempre o capital inicial C, gerando acréscimo constante.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 30,
        q: 'Qual par de fórmulas resume os juros simples e o montante total?',
        alts: [
          'j = C + i + t  e  M = C · j',
          'j = C · i · t  e  M = C + j',
          'j = (C · t) / i  e  M = C − j',
          'j = C · (1 + i)  e  M = j · t'
        ],
        correta: 1,
        res: 'Os juros simples são j = C · i · t e o montante soma capital e juros: M = C + j.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 30,
        q: 'Antes de aplicar <strong>j = C · i · t</strong>, o que é obrigatório conferir sobre a taxa (i) e o tempo (t)?',
        alts: [
          'Que i e t tenham o mesmo valor numérico.',
          'Que t seja sempre menor que 12.',
          'Que i e t estejam na mesma unidade de tempo.',
          'Que C seja múltiplo de 1.000.'
        ],
        correta: 2,
        res: 'Taxa ao mês pede tempo em meses; taxa ao ano pede tempo em anos (compatibilidade de unidades).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 30,
        q: 'No comércio, considera-se que 1 mês comercial e 1 ano comercial têm, respectivamente:',
        alts: ['28 e 365 dias.', '30 e 365 dias.', '31 e 360 dias.', '30 e 360 dias.'],
        correta: 3,
        res: 'O padrão comercial adota 30 dias por mês e 12 · 30 = 360 dias por ano.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 30,
        q: 'Um capital de <strong>R$ 3.000,00</strong> a <strong>4% a.m.</strong> durante <strong>5 meses</strong> rende juros simples de:',
        svg: svgBarras('Crescimento Linear (C = R$ 3.000)', ['0m', '1m', '2m', '3m', '4m', '5m'], [3000, 3120, 3240, 3360, 3480, 3600], 3800, '#2563EB', 'Montante linear de 3000 até 3600 em 5 meses'),
        alts: ['R$ 120,00', 'R$ 600,00', 'R$ 480,00', 'R$ 750,00'],
        correta: 1,
        res: 'j = 3.000 · 0,04 · 5 = R$ 600,00 (e o montante é M = R$ 3.600,00).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 30,
        q: 'A taxa proporcional mensal correspondente a <strong>6% ao ano (a.a.)</strong> em juros simples é:',
        alts: ['0,5% a.m.', '1% a.m.', '6% a.m.', '72% a.m.'],
        correta: 0,
        res: 'Como 1 ano = 12 meses, dividimos: 6% ÷ 12 = 0,5% ao mês.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 60,
        q: 'Ao observar o gráfico do montante <strong>M(t) = C + C · i · t</strong> ao longo do tempo nos juros simples, seu formato é:',
        alts: [
          'uma curva que dobra a cada mês.',
          'uma reta horizontal constante.',
          'uma reta crescente com inclinação constante.',
          'uma parábola com vértice na origem.'
        ],
        correta: 2,
        res: 'Como o juro é fixo por período (C · i), o montante cresce de forma linear (reta crescente).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 60,
        q: 'Para isolar o <strong>tempo t</strong> na fórmula j = C · i · t, a expressão correta é:',
        alts: ['t = j · C · i', 't = (C · i) / j', 't = j − C · i', 't = j / (C · i)'],
        correta: 3,
        res: 'Dividindo os dois lados por C · i, obtemos t = j / (C · i).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 60,
        q: 'Um capital de <strong>R$ 6.000,00</strong> aplicado a <strong>4,5% a.m.</strong> por <strong>4 meses</strong> gera montante simples de:',
        alts: ['R$ 7.080,00', 'R$ 6.270,00', 'R$ 6.840,00', 'R$ 7.200,00'],
        correta: 0,
        res: 'j = 6.000 · 0,045 · 4 = 1.080. Logo, M = 6.000 + 1.080 = R$ 7.080,00.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 60,
        q: 'Aplicando <strong>R$ 4.000,00</strong> à taxa simples de <strong>1% a.m.</strong> por <strong>2 anos</strong>, o montante final será:',
        alts: ['R$ 4.080,00', 'R$ 4.480,00', 'R$ 4.960,00', 'R$ 5.200,00'],
        correta: 2,
        res: '2 anos = 24 meses. j = 4.000 · 0,01 · 24 = 960. M = 4.000 + 960 = R$ 4.960,00.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 90,
        q: 'Se um estudante aplicar <strong>i = 1,8% a.a.</strong> com tempo igual a <strong>1 trimestre</strong> sem converter unidades, qual erro cometerá?',
        alts: [
          'Obterá os juros corretos, apenas em centavos.',
          'Calculará juros 4 vezes maiores que os reais (como se fosse 1 ano inteiro).',
          'Calculará juros 12 vezes menores que os reais.',
          'Obterá o montante negativo.'
        ],
        correta: 1,
        res: 'Usando t = 1 em vez de t = 1/4 = 0,25 ano, o valor calculado corresponde a 4 trimestres (4× maior).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 152–153',
        tempo: 90,
        q: 'Um capital de <strong>R$ 30.000,00</strong> foi aplicado a juros simples de <strong>1,8% a.a.</strong> durante <strong>um trimestre</strong>. Qual foi o montante final?',
        alts: ['R$ 30.540,00', 'R$ 30.045,00', 'R$ 30.270,00', 'R$ 30.135,00'],
        correta: 3,
        res: '1 trimestre = 0,25 ano. j = 30.000 · 0,018 · 0,25 = 135. M = 30.000 + 135 = R$ 30.135,00.'
      }
    ]
  };

  /* =========================================================================
     [80] 9ef-l08-mod-154-156 — Juros compostos (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-154-156'] = {
    titulo: 'Juros compostos',
    referencia: 'Livro 8 • Grupo 10 • Módulos 154 a 156',
    moduloAnterior: 'Juros simples',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 152–153',
      titulo: 'O Essencial: Juros Simples',
      mapaSvg: svgMapa('Juros', 'Simples', 'Mapa mental dos Módulos 152–153: Juros simples', ['1. BASE FIXA', 'Sempre sobre o capital C', 'Crescimento linear'], ['2. FÓRMULAS', 'j = C · i · t', 'M = C + j'], ['3. UNIDADES', 'Taxa (i) e tempo (t)', 'na mesma unidade'], ['4. PADRÃO COMERCIAL', '1 mês = 30 dias', '1 ano = 360 dias (12m)']),
      pontos: [
        'Nos juros simples, <strong>j = C · i · t</strong> e <strong>M = C + j</strong> (acréscimo constante).',
        'Use sempre a taxa na forma decimal (ex.: 4% = <strong>0,04</strong>) e compatível com o tempo.',
        'Ano comercial: <strong>360 dias (12 meses)</strong>; 1 trimestre = 0,25 ano = 3 meses.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 30,
        q: 'Nos juros simples, o <strong>montante (M)</strong> é calculado por:',
        alts: ['M = C − j', 'M = C · j', 'M = C + j', 'M = j / C'],
        correta: 2,
        res: 'O montante é a soma do capital inicial com os juros gerados: M = C + j.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 30,
        q: 'A principal característica do regime de juros simples é que os juros incidem sempre sobre:',
        alts: ['o capital inicial.', 'o montante atualizado.', 'o dobro da taxa.', 'a soma C + t.'],
        correta: 0,
        res: 'No regime simples, a base é fixa: apenas o capital inicial C rende juros.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 30,
        q: 'Um trimestre equivale a qual fração de um ano?',
        alts: ['1/2 ano', '1/3 ano', '1/12 ano', '1/4 ano'],
        correta: 3,
        res: 'Um ano possui 4 trimestres (12 ÷ 3 = 4), logo 1 trimestre = 1/4 = 0,25 ano.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 30,
        q: 'Qual é o fator multiplicativo para incorporar uma taxa mensal de <strong>5%</strong> ao saldo?',
        alts: ['0,05', '1,05', '1,50', '0,95'],
        correta: 1,
        res: '1 + i = 1 + 0,05 = 1,05.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 30,
        q: 'Em juros simples, <strong>R$ 1.000,00</strong> a <strong>2% a.m.</strong> por <strong>6 meses</strong> rendem:',
        alts: ['R$ 120,00', 'R$ 20,00', 'R$ 60,00', 'R$ 200,00'],
        correta: 0,
        res: 'j = 1.000 · 0,02 · 6 = R$ 120,00.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 60,
        q: 'Para usar a fórmula j = C · i · t com taxa de <strong>12% a.a.</strong> e prazo de <strong>4 meses</strong>, podemos converter a taxa para:',
        alts: ['0,5% a.m.', '2% a.m.', '1% a.m.', '3% a.m.'],
        correta: 2,
        res: '12% ÷ 12 meses = 1% a.m.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 60,
        q: 'Qual capital rende <strong>R$ 300,00</strong> em <strong>5 meses</strong> a juros simples de <strong>3% a.m.</strong>?',
        alts: ['R$ 1.500,00', 'R$ 2.000,00', 'R$ 1.800,00', 'R$ 2.500,00'],
        correta: 1,
        res: 'C = j / (i · t) = 300 / (0,03 · 5) = 300 / 0,15 = R$ 2.000,00.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 152–153',
        tempo: 60,
        q: 'Em quanto tempo <strong>R$ 2.000,00</strong> geram <strong>R$ 240,00</strong> de juros simples a <strong>4% a.m.</strong>?',
        alts: ['2 meses', '4 meses', '5 meses', '3 meses'],
        correta: 3,
        res: 't = 240 / (2.000 · 0,04) = 240 / 80 = 3 meses.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 30,
        q: 'A ideia central dos <strong>juros compostos</strong> é que os juros de cada período:',
        alts: [
          'são descartados ao final de cada mês.',
          'são incorporados ao saldo e passam a render novos juros.',
          'incidem sempre apenas sobre o capital inicial.',
          'diminuem conforme o prazo aumenta.'
        ],
        correta: 1,
        res: 'É o regime de “juros sobre juros”: cada período aplica a taxa sobre o saldo acumulado.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 30,
        q: 'Sem decorar fórmulas rígidas, como obtemos o montante após <strong>3 meses</strong> a juros compostos de taxa fixa <strong>5% a.m.</strong>?',
        svg: svgFluxo('Multiplicações Sucessivas (5% a.m.)', 'Início', 'C', 'M = C · 1,05 · 1,05 · 1,05', '1º → 2º', '× 1,05²', '3º mês', '× 1,05³', 'Cadeia de multiplicações sucessivas pelo fator 1,05'),
        alts: [
          'Multiplicando C por 1,05 três vezes seguidas.',
          'Somando 0,05 ao capital C três vezes.',
          'Multiplicando C por 1,15.',
          'Dividindo C por 1,05 três vezes.'
        ],
        correta: 0,
        res: 'A cada mês multiplicamos o saldo atualizado por (1 + 0,05) = 1,05: M = C · 1,05 · 1,05 · 1,05.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 30,
        q: 'Quando a taxa varia mês a mês (ex.: <strong>0,65%</strong> no 1º mês e <strong>0,55%</strong> no 2º), como calculamos o montante?',
        alts: [
          'Calculando M = C · 1,0065 · 1,0055.',
          'Multiplicando C apenas pela menor taxa.',
          'Somando C + 0,0065 + 0,0055.',
          'Multiplicando C por 1,65 · 1,55.'
        ],
        correta: 0,
        res: 'Cada mês traz seu próprio fator (1 + i): 1,0065 no 1º e 1,0055 no 2º.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 30,
        q: 'O “<strong>efeito bola de neve</strong>” no cartão de crédito rotativo e no cheque especial acontece porque:',
        alts: [
          'o banco não cobra juros acima de 100 reais.',
          'os juros são simples e caem com o tempo.',
          'taxas mensais altas capitalizadas mês a mês fazem a dívida acelerar rapidamente.',
          'a fatura é dividida sem acréscimo.'
        ],
        correta: 2,
        res: 'Juros compostos mensais elevados multiplicam a dívida de forma exponencial.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 30,
        q: 'Um capital de <strong>R$ 1.000,00</strong> aplicado a juros compostos de <strong>10% a.m.</strong> por <strong>2 meses</strong> atinge:',
        alts: ['R$ 1.200,00', 'R$ 1.210,00', 'R$ 1.110,00', 'R$ 1.220,00'],
        correta: 1,
        res: '1º mês: 1.000 · 1,10 = 1.100. 2º mês: 1.100 · 1,10 = R$ 1.210,00.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 30,
        q: 'Na aplicação de <strong>R$ 10.000,00</strong> a <strong>4% a.m.</strong>, qual é o saldo após o <strong>2º mês</strong> em juros compostos?',
        alts: ['R$ 10.800,00', 'R$ 10.400,00', 'R$ 10.840,00', 'R$ 10.816,00'],
        correta: 3,
        res: '1º mês: 10.000 · 1,04 = 10.400. 2º mês: 10.400 · 1,04 = R$ 10.816,00.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 60,
        q: 'Comparando juros simples e compostos de mesma taxa positiva (i &gt; 0) ao longo do tempo, em qual situação os dois produzem <strong>exatamente o mesmo montante</strong>?',
        alts: [
          'Após 1 único período de capitalização.',
          'Após 12 meses.',
          'Nunca, nem no primeiro mês.',
          'Apenas quando o capital for R$ 100,00.'
        ],
        correta: 0,
        res: 'Ao fim do 1º período ainda não há “juros sobre juros”; para t > 1, os compostos superam os simples.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 60,
        q: 'Ao calcular valores monetários passo a passo em juros compostos, a boa prática de arredondamento é:',
        alts: [
          'descartar sempre os centavos desde o 1º mês.',
          'arredondar para a centena mais próxima.',
          'manter a precisão e arredondar os centavos apenas ao final (ou como pede o enunciado).',
          'multiplicar por 100 antes de somar.'
        ],
        correta: 2,
        res: 'Arredondamentos intermediários acumulam erro ao longo das multiplicações sucessivas.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 60,
        q: 'R$ 10.000,00 rendem por <strong>3 meses a 4% a.m.</strong> Qual é a diferença (<strong>composto − simples</strong>) ao final?',
        svg: svgBarras('Juros Simples × Compostos (4% a.m.)', ['Simples 3m', 'Composto 3m'], [11200, 11248.64], 11600, ['#64748B', '#059669'], 'Comparação entre montante simples e composto após 3 meses'),
        alts: ['R$ 40,00', 'R$ 16,00', 'R$ 48,64', 'R$ 400,00'],
        correta: 2,
        res: 'Simples: 10.000 + 1.200 = 11.200. Composto: 10.816 · 1,04 = 11.248,64. Diferença = R$ 48,64.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 60,
        q: 'Uma dívida de <strong>R$ 1.000,00</strong> a <strong>13% a.m.</strong> no rotativo cresce para quanto em <strong>12 meses</strong>? (Use 1,13¹² ≈ 4,33452)',
        alts: ['R$ 2.560,00', 'R$ 4.334,52', 'R$ 3.334,52', 'R$ 1.130,00'],
        correta: 1,
        res: 'M = 1.000 · 4,33452 = R$ 4.334,52 (crescimento de cerca de 333,5% em um ano!).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 90,
        q: 'Um consumidor tem o dinheiro para pagar à vista com desconto, mas cogita parcelar. Para decidir corretamente usando Educação Financeira, ele deve:',
        alts: [
          'escolher sempre a maior quantidade de parcelas.',
          'comparar apenas o valor da primeira parcela com seu saldo.',
          'ignorar se o dinheiro ficaria rendendo ou não.',
          'comparar o valor à vista com o saldo do dinheiro aplicado mês a mês abatendo cada parcela.'
        ],
        correta: 3,
        res: 'Comparar à vista × parcelado exige considerar o rendimento do dinheiro mantido aplicado durante o prazo.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 154–156',
        tempo: 90,
        q: 'Aplicando <strong>R$ 2.000,00</strong> por <strong>3 meses</strong> a juros compostos de <strong>10% a.m.</strong>, o juro total recebido será:',
        alts: ['R$ 600,00', 'R$ 620,00', 'R$ 640,00', 'R$ 662,00'],
        correta: 3,
        res: 'M = 2.000 · 1,10³ = 2.000 · 1,331 = 2.662. Logo, j = 2.662 − 2.000 = R$ 662,00.'
      }
    ]
  };

  /* =========================================================================
     [81] 9ef-l08-mod-157-159 — Média aritmética e média ponderada (OPENER)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-157-159'] = {
    titulo: 'Média aritmética e média ponderada',
    referencia: 'Livro 8 • Grupo 11 • Módulos 157 a 159',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 30,
        q: 'Intuitivamente, calcular a <strong>média aritmética (Mₐ)</strong> de n valores equivale a:',
        alts: [
          'escolher o maior valor da lista.',
          'redistribuir a soma total igualmente entre todas as n observações.',
          'eliminar os valores pares.',
          'somar os valores sem dividir.'
        ],
        correta: 1,
        res: 'Mₐ = (x₁ + x₂ + … + xₙ) / n representa o valor que cada item teria se o total fosse repartido igualmente.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 30,
        q: 'Na <strong>média ponderada (Mₚ)</strong> de uma tabela de frequências, o denominador da divisão deve ser sempre:',
        alts: [
          'a soma de todos os pesos (ou total de indivíduos).',
          'a quantidade de linhas da tabela.',
          'o maior peso listado.',
          'a soma dos valores xᵢ.'
        ],
        correta: 0,
        res: 'Dividimos a soma dos produtos (valor × peso) pela soma total dos pesos — nunca pelo número de linhas!'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 30,
        q: 'A média aritmética de uma lista de dados precisa obrigatoriamente ser um número que aparece na lista original?',
        alts: [
          'Sim, sempre.',
          'Sim, quando n é ímpar.',
          'Não, ela pode ser um valor que não pertence à lista.',
          'Somente em tabelas com pesos.'
        ],
        correta: 2,
        res: 'A média é uma medida resumo e frequentemente resulta em número decimal ou ausente da lista original.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 30,
        q: 'Se a média das alturas de 3 pessoas é <strong>1,75 m</strong>, qual afirmação é <strong>obrigatoriamente verdadeira</strong>?',
        alts: [
          'Pelo menos uma mede mais que 1,75 m.',
          'Nenhuma pode medir exatamente 1,75 m.',
          'A soma das três alturas é 5,25 m (todas podem medir 1,75 m).',
          'A mais baixa mede 1,60 m.'
        ],
        correta: 2,
        res: 'Se Mₐ = 1,75 com n = 3, a soma é 3 · 1,75 = 5,25 m; todas podem ter exatamente 1,75 m.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 30,
        q: 'Qual é a <strong>média aritmética</strong> das notas 6, 7, 8 e 9?',
        alts: ['7,0', '8,0', '7,2', '7,5'],
        correta: 3,
        res: 'Mₐ = (6 + 7 + 8 + 9) / 4 = 30 / 4 = 7,5.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 30,
        q: 'Em um grupo há <strong>3 pessoas com 80 kg</strong>, <strong>4 com 82 kg</strong> e <strong>3 com 86 kg</strong>. Qual é a massa média (Mₚ)?',
        svg: svgBarras('Frequência por Massa (kg)', ['80 kg', '82 kg', '86 kg'], [3, 4, 3], 5, '#7C3AED', 'Distribuição de 10 pessoas em 80, 82 e 86 kg'),
        alts: ['82,6 kg', '82,0 kg', '83,0 kg', '82,7 kg'],
        correta: 0,
        res: 'Mₚ = (80·3 + 82·4 + 86·3) / (3 + 4 + 3) = (240 + 328 + 258) / 10 = 826 / 10 = 82,6 kg.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 60,
        q: 'Quando todas as observações recebem o <strong>mesmo peso</strong> (p₁ = p₂ = … = pₙ), a média ponderada torna-se igual à:',
        alts: ['moda.', 'amplitude.', 'média aritmética simples.', 'soma dos valores.'],
        correta: 2,
        res: 'Pesos iguais cancelam-se entre numerador e denominador, reduzindo Mₚ à média aritmética simples Mₐ.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 60,
        q: 'Ao atribuir um peso muito alto a uma nota maior, o que acontece com a média ponderada em relação à aritmética simples?',
        alts: ['Ela permanece idêntica.', 'Ela cai abaixo da menor nota.', 'Ela passa a valer zero.', 'Ela é puxada na direção da nota de maior peso.'],
        correta: 3,
        res: 'O peso aumenta a influência do dado correspondente, deslocando Mₚ em direção a ele.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 60,
        q: 'A média de 4 provas é <strong>7,0</strong>. Se adicionarmos uma 5ª prova com nota <strong>9,5</strong>, qual passa a ser a nova média?',
        alts: ['7,5', '7,2', '8,0', '8,25'],
        correta: 0,
        res: 'Soma inicial = 4 · 7,0 = 28. Nova soma = 28 + 9,5 = 37,5. Nova média = 37,5 / 5 = 7,5.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 60,
        q: 'Com Avaliação (peso 5), Participação (peso 3) e Trabalho (peso 4), um aluno tirou <strong>6,4</strong> e <strong>8,0</strong> nas duas primeiras. Quanto precisa no Trabalho para média <strong>7,5</strong>?',
        svg: svgFluxo('Meta na Média Ponderada', 'Aval. (p=5)', '6,4 → 32', 'Soma dos pesos = 5 + 3 + 4 = 12  •  Meta = 7,5 × 12 = 90', 'Part. (p=3)', '8,0 → 24', 'Trab. (p=4)', 'x = ?', 'Cálculo inverso da nota necessária na média ponderada'),
        alts: ['7,5', '8,0', '9,0', '8,5'],
        correta: 3,
        res: '32 + 24 + 4x = 7,5 · 12 = 90 ⇒ 4x = 34 ⇒ x = 8,5.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 90,
        q: 'Por que somar apenas os valores distintos de uma tabela de frequências e dividir pelo número de linhas costuma dar um resultado errado?',
        alts: ['Porque tabelas só admitem mediana.', 'Porque trata cada linha com o mesmo peso, ignorando quantas vezes cada dado ocorreu.', 'Porque o denominador deve ser o maior valor da coluna.', 'Porque a soma das frequências é sempre 100.'],
        correta: 1,
        res: 'Se um dado se repete mais vezes, ele pesa mais no conjunto; dividir pelo nº de linhas ignora as frequências.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157–159',
        tempo: 90,
        q: 'Em um boletim com pesos <strong>3, 3, 2 e 1</strong>, um estudante obteve notas <strong>7, 8, 6 e 9</strong>. Qual é sua média ponderada?',
        alts: ['7,5', '7,3', '7,2', '7,4'],
        correta: 1,
        res: '(7·3 + 8·3 + 6·2 + 9·1) / (3+3+2+1) = (21 + 24 + 12 + 9) / 9 = 66 / 9 ≈ 7,33 (7,3).'
      }
    ]
  };

  /* =========================================================================
     [82] 9ef-l08-mod-160-162 — Mediana e moda (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-160-162'] = {
    titulo: 'Mediana e moda',
    referencia: 'Livro 8 • Grupo 11 • Módulos 160 a 162',
    moduloAnterior: 'Média aritmética e média ponderada',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 157–159',
      titulo: 'O Essencial: Média Aritmética e Ponderada',
      mapaSvg: svgMapa('Médias', 'Mₐ e Mₚ', 'Mapa mental dos Módulos 157–159: Médias', ['1. MÉDIA ARITMÉTICA', 'Soma ÷ quantidade n', 'Redistribuição igual'], ['2. MÉDIA PONDERADA', 'Soma(x · p) ÷ soma(p)', 'Pesos ou frequências'], ['3. ARMADILHA', 'Nunca dividir apenas', 'pelo nº de linhas'], ['4. CÁLCULO INVERSO', 'Meta = Mₚ · soma(p)', 'Isolar a nota x']),
      pontos: [
        '<strong>Média aritmética</strong>: Mₐ = soma dos valores ÷ quantidade n.',
        '<strong>Média ponderada</strong>: soma(valor × peso) ÷ <strong>soma dos pesos</strong>.',
        'Em problemas de meta, multiplique a média desejada pela soma dos pesos para achar o total necessário.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 30,
        q: 'A média aritmética de n valores é definida como:',
        alts: [
          'a diferença entre o maior e o menor.',
          'o termo que mais se repete.',
          'a soma dos valores dividida por n.',
          'o valor central sem ordenar.'
        ],
        correta: 2,
        res: 'Mₐ = (x₁ + … + xₙ) / n.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 30,
        q: 'Em uma média ponderada, o denominador é sempre:',
        alts: ['a soma dos pesos.', 'o maior peso.', 'o número de linhas.', 'a menor nota.'],
        correta: 0,
        res: 'Mₚ divide a soma dos produtos (xᵢ · pᵢ) pela soma de todos os pesos.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 30,
        q: 'Três amigos têm média de idade igual a 15 anos. A soma das três idades vale:',
        alts: ['15 anos.', '30 anos.', '60 anos.', '45 anos.'],
        correta: 3,
        res: 'Soma = 3 · 15 = 45 anos.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 30,
        q: 'Quando todos os valores de uma amostra são iguais a 8, sua média aritmética vale:',
        alts: ['8.', '16.', '4.', 'depende de n.'],
        correta: 0,
        res: '(8·n) / n = 8 para qualquer quantidade n de observações.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 30,
        q: 'Qual é a média aritmética de <strong>5, 10 e 15</strong>?',
        alts: ['8', '10', '12', '15'],
        correta: 1,
        res: '(5 + 10 + 15) / 3 = 30 / 3 = 10.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 60,
        q: 'Um único valor extremamente alto em uma lista tende a:',
        alts: [
          'não alterar a média.',
          'diminuir a média.',
          'puxar a média para cima.',
          'zerar a soma dos pesos.'
        ],
        correta: 2,
        res: 'A média aritmética é sensível a valores extremos (outliers), que deslocam o resultado.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 60,
        q: 'Qual é a média ponderada de <strong>nota 6 (peso 2)</strong> e <strong>nota 9 (peso 1)</strong>?',
        alts: ['7,5', '7,0', '8,0', '6,5'],
        correta: 1,
        res: '(6·2 + 9·1) / (2 + 1) = 21 / 3 = 7,0.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157–159',
        tempo: 60,
        q: 'Se a média de 5 números é 12 e um deles vale 20, qual é a soma dos outros 4?',
        alts: ['60', '32', '48', '40'],
        correta: 3,
        res: 'Soma total = 5 · 12 = 60. Retirando 20, sobram 60 − 20 = 40.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 30,
        q: 'Qual é o <strong>passo obrigatório</strong> antes de procurar a mediana (M<sub>d</sub>) de uma série de dados?',
        alts: [
          'Organizar os dados em rol (ordem crescente ou decrescente).',
          'Excluir os valores repetidos.',
          'Somar todos os elementos.',
          'Multiplicar cada número por 2.'
        ],
        correta: 0,
        res: 'A mediana depende da posição central; sem ordenar os dados em rol, o termo do meio fica errado.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 30,
        q: 'Como se calcula a <strong>mediana</strong> quando o rol tem uma quantidade <strong>par</strong> de elementos?',
        alts: [
          'Escolhendo apenas o menor dos dois centrais.',
          'Somando todos e dividindo por 2.',
          'Fazendo a média aritmética dos dois termos centrais.',
          'Declarando que não existe mediana.'
        ],
        correta: 2,
        res: 'Com n par, há dois termos no centro do rol: M<sub>d</sub> = (x<sub>centro1</sub> + x<sub>centro2</sub>) / 2.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 30,
        q: 'Em uma série em que <strong>todos</strong> os elementos aparecem o mesmo número de vezes (ex.: 38, 40, 42, 44), dizemos que ela é:',
        alts: ['unimodal.', 'amodal (sem moda).', 'bimodal.', 'multimodal.'],
        correta: 1,
        res: 'Quando não há valor com frequência estritamente maior que os demais, a série é amodal.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 30,
        q: 'Em uma <strong>tabela de frequências</strong>, a moda (M<sub>o</sub>) corresponde:',
        alts: [
          'ao maior número da coluna de frequências.',
          'à soma das frequências.',
          'à média das frequências.',
          'ao valor ou categoria que possui a maior frequência.'
        ],
        correta: 3,
        res: 'Cuidado clássico: a moda é o DADO/CATEGORIA mais frequente, não a contagem de vezes que ele aparece.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 30,
        q: 'Qual é a <strong>moda</strong> da sequência: <strong>38, 38, 40, 44, 44, 44</strong>?',
        alts: ['38', '44', '40', '41'],
        correta: 1,
        res: 'O valor 44 aparece 3 vezes (maior frequência), logo é unimodal com M<sub>o</sub> = 44.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 30,
        q: 'Qual é a <strong>mediana</strong> do rol: <strong>10, 12, 14, 18, 25</strong>?',
        svg: svgRol('Rol Ordenado (n = 5, ímpar)', [10, 12, 14, 18, 25], [2], 'Termo central (3º): mediana', 'Rol de 5 elementos com o termo central 14 destacado'),
        alts: ['14', '12', '15,8', '18'],
        correta: 0,
        res: 'Com n = 5 (ímpar), a mediana é exatamente o 3º termo do rol: 14.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 60,
        q: 'Sobre a <strong>moda</strong> em pesquisas estatísticas, qual afirmação é verdadeira?',
        alts: [
          'Só pode ser calculada para dados numéricos.',
          'Pode ser usada em dados qualitativos (ex.: cores, sabores).',
          'Nunca pode haver empate entre duas modas.',
          'É sempre igual à mediana.'
        ],
        correta: 1,
        res: 'A moda é a única medida de tendência central aplicável diretamente a variáveis qualitativas.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 60,
        q: 'Quando uma série tem n par e os dois termos centrais do rol são <strong>iguais</strong> (ex.: 7 e 7), a mediana:',
        alts: [
          'não existe.',
          'é zero.',
          'é 7 (pertence à série original).',
          'passa a ser 14.'
        ],
        correta: 2,
        res: '(7 + 7) / 2 = 7. Só surge valor ausente da lista quando n é par e os dois centrais são distintos.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 60,
        q: 'Considere as 8 idades: <strong>14, 17, 15, 18, 19, 14, 15, 17</strong>. Qual é a <strong>mediana</strong>?',
        svg: svgRol('Rol das Idades (n = 8, par)', [14, 14, 15, 15, 17, 17, 18, 19], [3, 4], 'Dois centrais: 4º (15) e 5º (17)', 'Rol ordenado das 8 idades com 4º e 5º termos destacados'),
        alts: ['15', '17', '16', '15,5'],
        correta: 2,
        res: 'Rol: 14, 14, 15, 15, 17, 17, 18, 19. Os termos centrais são 15 e 17 ⇒ M<sub>d</sub> = (15 + 17) / 2 = 16.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 60,
        q: 'Na mesma série <strong>14, 14, 15, 15, 17, 17, 18, 19</strong>, como ela é classificada quanto à moda?',
        alts: ['Unimodal', 'Bimodal', 'Amodal', 'Multimodal (14, 15 e 17)'],
        correta: 3,
        res: 'Os valores 14, 15 e 17 empatam na frequência máxima (2 vezes cada): 3 modas → multimodal.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 90,
        q: 'Se multiplicarmos apenas o <strong>maior valor</strong> de um rol por 100 (criando um valor extremo), o que acontece com a média e a mediana?',
        alts: ['A média aumenta muito, mas a mediana permanece inalterada.', 'Ambas sobem exatamente 100 vezes.', 'A mediana aumenta e a média não muda.', 'Ambas permanecem inalteradas.'],
        correta: 0,
        res: 'A mediana depende apenas da posição central; já a média usa o valor numérico e sobe drasticamente.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160–162',
        tempo: 90,
        q: 'Qual é a <strong>mediana</strong> do conjunto desordenado: <strong>21, 9, 15, 11, 20, 13</strong>?',
        alts: ['13', '15', '14,5', '14'],
        correta: 3,
        res: 'Rol: 9, 11, 13, 15, 20, 21 (n = 6). Centrais: 13 e 15 ⇒ M<sub>d</sub> = (13 + 15) / 2 = 14.'
      }
    ]
  };

  /* =========================================================================
     [83] 9ef-l08-mod-163-165 — Contagem (OPENER)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-163-165'] = {
    titulo: 'Contagem',
    referencia: 'Livro 8 • Grupo 11 • Módulos 163 a 165',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 30,
        q: 'Pelo <strong>Princípio Fundamental da Contagem (PFC)</strong>, quando uma decisão tem etapas independentes sucessivas com n₁, n₂, …, nₖ opções, o total de possibilidades é:',
        alts: [
          'a soma n₁ + n₂ + … + nₖ.',
          'a média das opções.',
          'o produto n₁ · n₂ · … · nₖ.',
          'apenas a maior etapa.'
        ],
        correta: 2,
        res: 'No PFC (princípio multiplicativo), multiplicamos as quantidades de opções de cada etapa sucessiva.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 30,
        q: 'Ao montar senhas ou números <strong>sem repetição</strong> de algarismos, o que acontece a cada nova etapa escolhida?',
        alts: [
          'As opções disponíveis diminuem em 1.',
          'As opções permanecem constantes.',
          'As opções dobram.',
          'Sempre dividimos por 2.'
        ],
        correta: 0,
        res: 'Sem repetição, o elemento já usado não pode voltar, reduzindo em 1 o número de opções seguintes.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 30,
        q: 'Qual é a “dica de ouro” ao resolver problemas de contagem com <strong>restrição</strong> (ex.: número par ou primeiro dígito não nulo)?',
        alts: [
          'Ignorar a restrição até o final.',
          'Preencher primeiro a posição mais restrita.',
          'Começar sempre pela esquerda.',
          'Dividir o resultado por 10.'
        ],
        correta: 1,
        res: 'Resolver primeiro a casa mais restrita evita conflitos de escolhas repetidas ou inválidas.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 30,
        q: 'Para contar casos com “<strong>pelo menos uma repetição</strong>”, a estratégia complementar consiste em fazer:',
        alts: [
          '(Total sem repetição) + (Total com repetição).',
          '(Total com repetição) ÷ 2.',
          '(Total sem repetição) − (Total com repetição).',
          '(Total com repetição) − (Total sem repetição).'
        ],
        correta: 3,
        res: 'Retirando do total geral (com repetição) os casos todos distintos, sobram os casos com ao menos uma repetição.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 30,
        q: 'Quantas senhas de <strong>3 dígitos (0 a 9)</strong>, podendo repetir algarismos, existem para um cadeado?',
        svg: svgSlots('Cadeado de 3 Dígitos (com repetição)', [['10', '1º díg.'], ['10', '2º díg.'], ['10', '3º díg.']], 'Total = 10 × 10 × 10 = ?', 'Três etapas de 10 opções cada para senha de cadeado'),
        alts: ['30', '720', '1.000', '900'],
        correta: 2,
        res: 'Como pode repetir: 10 · 10 · 10 = 1.000 senhas (de 000 a 999).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 30,
        q: 'De quantas maneiras diferentes <strong>3 atletas</strong> podem ocupar o pódio (1º, 2º e 3º lugares)?',
        alts: ['6', '9', '3', '27'],
        correta: 0,
        res: 'Sem repetição: 3 · 2 · 1 = 6 ordenações possíveis.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 60,
        q: 'Por que a <strong>placa Mercosul (LLLNLNN)</strong> permite muito mais combinações que a antiga (LLL-NNNN)?',
        alts: [
          'Porque tem mais caracteres no total.',
          'Porque troca 1 casa numérica (10 opções) por 1 letra (26 opções).',
          'Porque proíbe repetir números.',
          'Porque elimina as vogais.'
        ],
        correta: 1,
        res: 'São 7 posições em ambas; trocar 1 dígito por letra multiplica o total por 26/10 = 2,6.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 60,
        q: 'Com <strong>5 algarismos</strong> disponíveis (ex.: 1, 2, 3, 4, 5), ao formar senhas de 3 dígitos <strong>com repetição</strong>, o total é 125. O que significa <strong>5 · 4 · 3 = 60</strong>?',
        alts: [
          'Senhas com pelo menos uma repetição.',
          'Senhas pares.',
          'Senhas com os 3 algarismos distintos.',
          'Senhas começando em 5.'
        ],
        correta: 2,
        res: '5 · 4 · 3 = 60 conta apenas as senhas sem repetição de algarismos.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 60,
        q: 'Com apenas os moldes <strong>{2, 3, 5, 7, 8}</strong>, quantos números <strong>pares de 3 algarismos</strong> (podendo repetir) existem entre 99 e 1.000?',
        svg: svgSlots('Moldes {2, 3, 5, 7, 8} • Par', [['5', 'centena'], ['5', 'dezena'], ['2', 'unidade']], 'Restrição primeiro: unidade ∈ {2, 8}', 'Slots de contagem para número par de 3 algarismos'),
        alts: ['50', '125', '25', '75'],
        correta: 0,
        res: 'Comece pela unidade par ({2, 8}: 2 opções). Centena e dezena têm 5 opções cada: 5 · 5 · 2 = 50.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 60,
        q: 'De quantos modos <strong>6 pessoas</strong> podem formar uma fila indiana?',
        alts: ['36', '120', '216', '720'],
        correta: 3,
        res: '6 · 5 · 4 · 3 · 2 · 1 = 720 ordenações distintas.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 90,
        q: 'Na expressão <strong>26⁴ · 10³</strong> para placas Mercosul, qual é o papel dos expoentes <strong>4</strong> e <strong>3</strong>?',
        alts: ['Indicam a média de combinações por estado.', 'Indicam que as letras não podem se repetir.', 'Indicam o número de cores da placa.', 'Indicam respectivamente 4 letras e 3 algarismos (com repetição permitida).'],
        correta: 3,
        res: 'O formato LLLNLNN possui 4 posições de letras (26 opções cada) e 3 posições numéricas (10 opções cada).'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163–165',
        tempo: 90,
        q: 'Quantas senhas de <strong>3 algarismos</strong> usando {1, 2, 3, 4, 5} têm <strong>pelo menos um algarismo repetido</strong>?',
        alts: ['60', '65', '50', '75'],
        correta: 1,
        res: 'Complementar: total com repetição (5³ = 125) − sem repetição (5·4·3 = 60) = 65 senhas.'
      }
    ]
  };

  /* =========================================================================
     [84] 9ef-l08-mod-166-168 — Probabilidade (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l08-mod-166-168'] = {
    titulo: 'Probabilidade',
    referencia: 'Livro 8 • Grupo 11 • Módulos 166 a 168',
    moduloAnterior: 'Contagem',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 163–165',
      titulo: 'O Essencial: Contagem (PFC)',
      mapaSvg: svgMapa('Contagem', 'PFC', 'Mapa mental dos Módulos 163–165: Contagem', ['1. PFC', 'Etapas independentes', 'Total = n₁ · n₂ · … · nₖ'], ['2. REPETIÇÃO', 'Com: mantém opções', 'Sem: reduz 1 por etapa'], ['3. RESTRIÇÕES', 'Comece sempre pela', 'posição mais restrita'], ['4. COMPLEMENTAR', 'Ao menos 1 repetição:', 'Total − Distintos']),
      pontos: [
        '<strong>PFC</strong>: multiplique as possibilidades de cada etapa sucessiva.',
        '<strong>Sem repetição</strong>: a cada escolha, diminui em 1 as opções seguintes.',
        'Quando houver restrição (como número par), <strong>preencha primeiro a casa mais restrita</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 30,
        q: 'No Princípio Fundamental da Contagem (PFC), combinamos as opções das etapas sucessivas por:',
        alts: ['multiplicação.', 'subtração.', 'divisão.', 'média aritmética.'],
        correta: 0,
        res: 'O PFC é o princípio multiplicativo: Total = n₁ · n₂ · … · nₖ.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 30,
        q: 'Quando formamos um número <strong>par</strong> com restrição no último dígito, por qual posição devemos começar?',
        alts: ['centena.', 'dezena.', 'unidade (mais restrita).', 'qualquer uma.'],
        correta: 2,
        res: 'Começar pela casa mais restrita (unidade par) evita erros de contagem.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 30,
        q: 'Em um problema <strong>sem repetição</strong>, após escolher o 1º item entre 5, quantas opções restam para o 2º?',
        alts: ['5', '4', '3', '2'],
        correta: 1,
        res: 'Sem repetição, o item escolhido sai do grupo: restam 5 − 1 = 4 opções.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 30,
        q: 'No lançamento de <strong>2 moedas</strong>, o total de resultados possíveis (sequências de cara/coroa) é:',
        alts: ['2', '3', '6', '4'],
        correta: 3,
        res: 'Pelo PFC: 2 · 2 = 4 resultados (CC, CK, KC, KK).'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 30,
        q: 'Quantos resultados possíveis existem no lançamento de <strong>3 moedas</strong> distintas?',
        alts: ['8', '6', '9', '12'],
        correta: 0,
        res: '2 · 2 · 2 = 8 resultados possíveis.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 60,
        q: 'No lançamento de <strong>2 dados honestos</strong>, o quadro 6 × 6 representa o total de:',
        alts: ['12 pares.', '18 pares.', '36 pares ordenados.', '6 pares.'],
        correta: 2,
        res: 'Pelo PFC: 6 · 6 = 36 resultados possíveis no espaço amostral.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 60,
        q: 'Com 3 camisetas e 4 calças, quantos conjuntos diferentes podem ser montados?',
        alts: ['7', '12', '24', '16'],
        correta: 1,
        res: 'Pelo PFC: 3 · 4 = 12 conjuntos.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163–165',
        tempo: 60,
        q: 'De quantos modos <strong>4 livros</strong> distintos podem ser alinhados em uma prateleira?',
        alts: ['16', '12', '20', '24'],
        correta: 3,
        res: '4 · 3 · 2 · 1 = 24 ordenações.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 30,
        q: 'Em um experimento aleatório equiprovável, o que representam <strong>U</strong> e <strong>E</strong> na fórmula <strong>P(E) = n(E) / n(U)</strong>?',
        alts: [
          'U é o evento e E é o espaço amostral.',
          'U é o espaço amostral (todos os casos) e E é o evento (casos favoráveis).',
          'Ambos representam a porcentagem.',
          'U é sempre 100 e E é o dado.'
        ],
        correta: 1,
        res: 'Espaço amostral (U) reúne todos os resultados possíveis; evento (E) é o subconjunto favorável.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 30,
        q: 'A probabilidade P(E) de qualquer evento está sempre compreendida no intervalo:',
        alts: [
          'entre 0 e 1 (0% a 100%).',
          'entre −1 e 1.',
          'entre 1 e 10.',
          'maior que 100%.'
        ],
        correta: 0,
        res: '0 ≤ P(E) ≤ 1: 0 é evento impossível e 1 (100%) é evento certo.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 30,
        q: 'Ao sortear uma bola de uma urna <strong>com reposição</strong>, os sorteios sucessivos são classificados como:',
        alts: [
          'dependentes, pois n(U) diminui.',
          'impossíveis.',
          'certos.',
          'independentes, pois o espaço amostral não se altera.'
        ],
        correta: 3,
        res: 'Devolvendo o item sorteado, as condições da urna permanecem idênticas na etapa seguinte.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 30,
        q: 'Em sorteios com bolinhas numeradas de 1 a 6, qual cuidado sobre <strong>números primos</strong> evita erros?',
        alts: [
          'O 1 é primo e o 2 não é.',
          'Todos os ímpares são primos.',
          'O 1 não é primo e o 2 é o único primo par.',
          'Não existem primos menores que 5.'
        ],
        correta: 2,
        res: 'No dado de 1 a 6, os números primos são exatamente {2, 3, 5}: 3 casos em 6 (50%).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 30,
        q: 'Uma urna tem <strong>4 bolas vermelhas</strong> e <strong>6 azuis</strong>. Qual a probabilidade de sortear uma vermelha no 1º sorteio?',
        svg: svgUrna(4, 6, 'Total inicial: n(U) = 10', 'Urna com 4 bolas vermelhas e 6 bolas azuis'),
        alts: ['40%', '60%', '25%', '50%'],
        correta: 0,
        res: 'P₁ = 4 / 10 = 2/5 = 40%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 30,
        q: 'Retirando <strong>1 bola azul sem reposição</strong> da urna acima (4V e 6A), qual é a nova probabilidade de sortear uma vermelha?',
        alts: ['4/10 (40%)', '4/9 (≈ 44,4%)', '3/9 (≈ 33,3%)', '5/9 (≈ 55,6%)'],
        correta: 1,
        res: 'Restam 4 vermelhas e 5 azuis ⇒ n(U′) = 9. Logo, P₂ = 4/9 ≈ 44,4%.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 60,
        q: 'Quando lançamos um dado honesto milhares de vezes (probabilidade experimental), a frequência relativa de cada face:',
        alts: [
          'afasta-se de 1/6.',
          'fica exatamente igual a 50%.',
          'tende a se aproximar da probabilidade teórica (1/6).',
          'cai para zero.'
        ],
        correta: 2,
        res: 'Quanto maior o número de repetições, mais a frequência observada estabiliza perto da probabilidade teórica.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 60,
        q: 'No sorteio sem reposição do exercício anterior, por que a probabilidade de sair bola vermelha <strong>aumentou</strong> de 40% para 44,4%?',
        alts: [
          'Porque saíram 2 bolas vermelhas.',
          'Porque o total caiu para 9 mantendo as mesmas 4 vermelhas.',
          'Porque a urna passou a ter 11 bolas.',
          'Porque eventos dependentes sempre valem 100%.'
        ],
        correta: 1,
        res: '4/9 > 4/10: o numerador ficou igual (4) enquanto o denominador diminuiu (de 10 para 9).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 60,
        q: 'No lançamento de <strong>2 dados honestos</strong> (36 pares), qual a probabilidade de as <strong>faces serem iguais</strong>?',
        alts: ['1/6', '1/36', '1/3', '1/12'],
        correta: 0,
        res: 'São 6 pares iguais: (1,1) até (6,6). P = 6/36 = 1/6.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 60,
        q: 'No lançamento de <strong>2 dados honestos</strong>, qual a probabilidade de a <strong>soma das faces ser 7</strong>?',
        alts: ['1/12', '5/36', '1/6', '7/36'],
        correta: 2,
        res: 'Pares com soma 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 casos em 36 = 1/6.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 90,
        q: 'No lançamento de 2 dados honestos, por que o evento “<strong>produto par</strong>” é mais provável que “<strong>produto ímpar</strong>”?',
        alts: ['Porque o número 1 torna o produto par.', 'Porque existem mais faces pares que ímpares no dado.', 'Porque a soma é sempre par.', 'Porque basta pelo menos um dado ser par para o produto ser par.'],
        correta: 3,
        res: 'Produto ímpar exige (ímpar × ímpar): 3 · 3 = 9 casos (25%). Logo produto par tem 27/36 = 75%!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 166–168',
        tempo: 90,
        q: 'Em <strong>3 lançamentos de uma moeda</strong> honesta, qual é a probabilidade de sair <strong>exatamente 2 caras</strong>?',
        alts: ['1/8', '1/4', '1/2', '3/8'],
        correta: 3,
        res: 'Favoráveis entre os 8 resultados: {CCK, CKC, KCC} → 3 casos. P = 3/8.'
      }
    ]
  };

  /* =========================================================================
     [85] 9ef-l09-mod-169-170 — Área dos paralelogramos (OPENER)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-169-170'] = {
    titulo: 'Área dos paralelogramos',
    referencia: 'Livro 9 • Grupo 12 • Módulos 169 e 170',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 30,
        q: 'Geometricamente, o que significa calcular a <strong>área</strong> de uma região plana?',
        alts: [
          'Determinar o comprimento do contorno externo.',
          'Determinar quantas unidades quadradas (como 1 cm² ou 1 m²) cabem em sua superfície.',
          'Somar os ângulos internos da figura.',
          'Multiplicar a quantidade de vértices por 2.'
        ],
        correta: 1,
        res: 'Área mede a extensão da superfície em unidades quadradas (cm², m², etc.).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 30,
        q: 'Na fórmula <strong>A = b · h</strong> de um paralelogramo qualquer, o segmento <strong>h</strong> deve ser sempre:',
        svg: svgParal('paralelogramo', 'base b', 'h ⊥ b', 'lado inclinado', 'Paralelogramo destacando a altura perpendicular h'),
        alts: [
          'o lado inclinado da figura.',
          'a maior diagonal.',
          'a distância perpendicular (90°) entre duas bases paralelas.',
          'a metade do perímetro.'
        ],
        correta: 2,
        res: 'Nunca use o lado inclinado no lugar da altura: h é sempre perpendicular à base b.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 30,
        q: 'Por que a área do <strong>losango</strong> é calculada por <strong>A = (D · d) / 2</strong>?',
        svg: svgParal('losango', 'D', 'd', 'A = (D · d) / 2', 'Losango com suas diagonais perpendiculares D e d'),
        alts: [
          'Porque o losango ocupa exatamente metade do retângulo envolvido pelas suas diagonais.',
          'Porque o losango tem apenas dois lados.',
          'Porque D e d são sempre iguais.',
          'Porque sua área é o dobro da do quadrado.'
        ],
        correta: 0,
        res: 'O retângulo de lados D e d contém o losango e mais 4 triângulos congruentes aos internos: razão 1/2.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 30,
        q: 'Um <strong>cubo</strong> de aresta L possui 6 faces quadradas congruentes. Sua área total da superfície vale:',
        alts: ['L³', '4L²', '2L²', '6L²'],
        correta: 3,
        res: 'Cada face tem área L²; somando as 6 faces obtemos A<sub>total</sub> = 6L².'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 30,
        q: 'Um paralelogramo tem base <strong>b = 6 cm</strong>, altura perpendicular <strong>h = 4 cm</strong> e lado inclinado <strong>5 cm</strong>. Qual é sua área?',
        alts: ['30 cm²', '20 cm²', '24 cm²', '12 cm²'],
        correta: 2,
        res: 'Usamos base × altura perpendicular: A = 6 · 4 = 24 cm² (ignorando o lado inclinado 5 cm).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 30,
        q: 'Um emblema em formato de losango tem diagonais medindo <strong>24 cm</strong> e <strong>16 cm</strong>. Qual é sua área?',
        alts: ['192 cm²', '384 cm²', '80 cm²', '96 cm²'],
        correta: 0,
        res: 'A = (D · d) / 2 = (24 · 16) / 2 = 384 / 2 = 192 cm².'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 60,
        q: 'Ao recortar o triângulo retângulo de uma ponta do paralelogramo e encaixá-lo na outra ponta, obtemos um <strong>retângulo</strong>. O que se conserva nessa transformação?',
        alts: [
          'O perímetro e os ângulos.',
          'A base b, a altura h e a área.',
          'Apenas a cor da figura.',
          'O lado inclinado vira a base.'
        ],
        correta: 1,
        res: 'Recortar e transladar preserva exatamente a superfície (área), mantendo a mesma base b e altura h.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 60,
        q: 'Na planificação de um <strong>bloco retangular</strong> fechado de arestas a, b e c, a expressão <strong>2(ab + ac + bc)</strong> calcula:',
        alts: [
          'o volume do bloco.',
          'a soma das arestas.',
          'a área total das 6 faces retangulares.',
          'a diagonal interna.'
        ],
        correta: 2,
        res: 'O bloco tem três pares de faces congruentes: duas de área ab, duas de área ac e duas de área bc.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 60,
        q: 'Uma caixa fechada em bloco retangular mede <strong>40 cm × 25 cm × 15 cm</strong>. Qual é a sua área total?',
        svg: svgParal('retangulo', '40 cm', '25 cm', 'h = 15 cm', 'Dimensões da base e altura do bloco retangular'),
        alts: ['3.950 cm²', '1.975 cm²', '15.000 cm²', '3.200 cm²'],
        correta: 0,
        res: 'A = 2 · (40·25 + 40·15 + 25·15) = 2 · (1.000 + 600 + 375) = 2 · 1.975 = 3.950 cm².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 60,
        q: 'Se um quadrado tem área igual a <strong>81 m²</strong>, qual é o seu <strong>perímetro</strong>?',
        alts: ['18 m', '27 m', '9 m', '36 m'],
        correta: 3,
        res: 'L² = 81 ⇒ L = 9 m. Perímetro = 4 · 9 = 36 m.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 90,
        q: 'Se <strong>dobrarmos</strong> a medida do lado de um quadrado, o que ocorre com a sua área?',
        alts: [
          'Ela apenas dobra (×2).',
          'Ela triplica (×3).',
          'Ela permanece igual.',
          'Ela quadruplica (×4).'
        ],
        correta: 3,
        res: '(2L)² = 4L²: como a área cresce com o quadrado do lado, dobrar o lado multiplica a área por 4.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–170',
        tempo: 90,
        q: 'Um losango tem área de <strong>72 cm²</strong> e diagonal maior <strong>D = 12 cm</strong>. Quanto mede a diagonal menor <strong>d</strong>?',
        alts: ['6 cm', '12 cm', '9 cm', '18 cm'],
        correta: 1,
        res: '(12 · d) / 2 = 72 ⇒ 6d = 72 ⇒ d = 12 cm (nesse caso, trata-se de um quadrado!).'
      }
    ]
  };

  /* =========================================================================
     [86] 9ef-l09-mod-171 — Área do trapézio (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-171'] = {
    titulo: 'Área do trapézio',
    referencia: 'Livro 9 • Grupo 12 • Módulo 171',
    moduloAnterior: 'Área dos paralelogramos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 169–170',
      titulo: 'O Essencial: Área dos Paralelogramos',
      mapaSvg: svgMapa('Paralelogramos', 'e Superfície', 'Mapa mental dos Módulos 169–170: Área dos paralelogramos', ['1. RETÂNGULO / PARAL.', 'A = b · h', 'h sempre ⊥ à base'], ['2. QUADRADO', 'A = L²', 'Dobrar L → área ×4'], ['3. LOSANGO', 'Pelas diagonais D e d', 'A = (D · d) / 2'], ['4. SÓLIDOS', 'Cubo: A = 6L²', 'Bloco: 2(ab + ac + bc)']),
      pontos: [
        '<strong>Retângulo e paralelogramo</strong>: A = b · h (h é sempre a altura perpendicular).',
        '<strong>Losango</strong>: A = (D · d) / 2 (metade do retângulo das diagonais).',
        '<strong>Superfície</strong>: cubo 6L² e bloco retangular 2(ab + ac + bc).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 30,
        q: 'Qual fórmula calcula a área de um <strong>losango</strong> conhecendo suas diagonais D e d?',
        alts: ['A = D · d', 'A = (D + d) / 2', 'A = (D · d) / 2', 'A = D² − d²'],
        correta: 2,
        res: 'A área do losango equivale à metade do produto de suas diagonais: (D · d) / 2.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 30,
        q: 'Em um paralelogramo, a medida usada para multiplicar pela base b deve ser:',
        alts: ['a altura perpendicular (90°).', 'o lado inclinado.', 'a diagonal maior.', 'a soma dos lados.'],
        correta: 0,
        res: 'A = b · h exige sempre a distância perpendicular entre as bases paralelas.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 30,
        q: 'A área total de um <strong>cubo</strong> de aresta a é dada por:',
        alts: ['a³', '4a²', '2a²', '6a²'],
        correta: 3,
        res: 'São 6 faces quadradas de área a² cada: A<sub>total</sub> = 6a².'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 30,
        q: 'A unidade adequada para expressar a área de uma sala de aula é:',
        alts: ['metro quadrado (m²).', 'metro (m).', 'litro (L).', 'metro cúbico (m³).'],
        correta: 0,
        res: 'Área mede superfície (2 dimensões), portanto usa unidades ao quadrado como m² ou cm².'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 30,
        q: 'Um retângulo de <strong>12 cm</strong> por <strong>7 cm</strong> tem área igual a:',
        alts: ['38 cm²', '84 cm²', '19 cm²', '42 cm²'],
        correta: 1,
        res: 'A = 12 · 7 = 84 cm².'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 60,
        q: 'Se um quadrado e um retângulo têm o mesmo perímetro de 20 cm, ambos têm a mesma área?',
        alts: [
          'Sim, perímetro igual garante área igual.',
          'Não necessariamente; o quadrado (5×5 = 25) tem área maior que 4×6 = 24.',
          'O retângulo sempre tem área maior.',
          'Só se ambos forem trapézios.'
        ],
        correta: 1,
        res: 'Figuras de mesmo perímetro podem ter áreas bem diferentes; entre retângulos, o quadrado maximiza a área.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 60,
        q: 'Um losango tem diagonais <strong>D = 10 cm</strong> e <strong>d = 8 cm</strong>. Qual é sua área?',
        alts: ['80 cm²', '36 cm²', '40 cm²', '18 cm²'],
        correta: 2,
        res: 'A = (10 · 8) / 2 = 40 cm².'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–170',
        tempo: 60,
        q: 'Qual é a área total de um cubo de aresta <strong>5 cm</strong>?',
        alts: ['125 cm²', '100 cm²', '25 cm²', '150 cm²'],
        correta: 3,
        res: 'A<sub>total</sub> = 6 · 5² = 6 · 25 = 150 cm².'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 30,
        q: 'A fórmula geral da área de um <strong>trapézio</strong> de base maior B, base menor b e altura h é:',
        svg: svgTrapezio('isosceles', 'Base maior (B)', 'Base menor (b)', 'h', 'A = (B + b) · h / 2', 'Trapézio isósceles com bases B, b e altura perpendicular h'),
        alts: [
          'A = (B · b · h) / 2',
          'A = ((B + b) · h) / 2',
          'A = (B − b) · h',
          'A = B · h + b'
        ],
        correta: 1,
        res: 'A área do trapézio é o produto da média das bases pela altura: ((B + b) · h) / 2.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 30,
        q: 'No <strong>trapézio retângulo</strong>, qual elemento já coincide exatamente com a altura h?',
        svg: svgTrapezio('retangulo', 'B', 'b', 'h = lado ⊥', 'Trapézio retângulo com lado perpendicular coincidindo com h'),
        alts: [
          'A diagonal maior.',
          'O lado oblíquo.',
          'Um dos lados não paralelos (perpendicular às bases).',
          'A base maior.'
        ],
        correta: 2,
        res: 'No trapézio retângulo, um dos lados não paralelos forma 90° com as bases e já é a altura h.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 30,
        q: 'Na expressão <strong>[(B + b) · h] / 2</strong>, qual cuidado com a ordem das operações evita erros?',
        alts: [
          'Somar primeiro (B + b) antes de multiplicar por h.',
          'Multiplicar apenas b por h e depois somar B.',
          'Multiplicar B por b primeiro.',
          'Usar o lado oblíquo no lugar de h.'
        ],
        correta: 0,
        res: 'Os parênteses indicam que devemos somar as duas bases antes de multiplicar pela altura h.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 30,
        q: 'Ao planificar um <strong>tronco de pirâmide regular</strong> de base quadrada, as 4 faces laterais têm formato de:',
        alts: ['quadrados.', 'triângulos equiláteros.', 'losangos.', 'trapézios isósceles congruentes.'],
        correta: 3,
        res: 'O corte paralelo à base transforma cada triângulo lateral em um trapézio isósceles.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 30,
        q: 'Um trapézio tem bases <strong>B = 10 cm</strong> e <strong>b = 6 cm</strong>, com altura <strong>h = 4 cm</strong>. Qual é sua área?',
        alts: ['40 cm²', '64 cm²', '32 cm²', '24 cm²'],
        correta: 2,
        res: 'A = ((10 + 6) · 4) / 2 = (16 · 4) / 2 = 32 cm².'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 30,
        q: 'A face lateral de um cachepô é um trapézio com <strong>B = 20 cm</strong>, <strong>b = 10 cm</strong> e apótema (altura) <strong>h = 12 cm</strong>. Qual é a área dessa face?',
        alts: ['180 cm²', '360 cm²', '120 cm²', '240 cm²'],
        correta: 0,
        res: 'A = ((20 + 10) · 12) / 2 = (30 · 12) / 2 = 180 cm².'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 60,
        q: 'No tronco de pirâmide regular, o chamado <strong>apótema do tronco</strong> corresponde exatamente a qual medida da face lateral?',
        alts: [
          'À base maior B.',
          'À altura h de cada trapézio lateral.',
          'Ao lado da base menor b.',
          'À diagonal da base.'
        ],
        correta: 1,
        res: 'O apótema do tronco une os pontos médios das bases paralelas da face lateral, sendo a altura h do trapézio.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 60,
        q: 'Para calcular a área externa de um <strong>cachepô aberto no topo</strong> (tronco de pirâmide quadrangular), quais faces devem ser somadas?',
        alts: [
          'As 2 bases quadradas + 4 trapézios.',
          'Apenas os 4 trapézios laterais.',
          '1 base quadrada menor + 4 trapézios laterais.',
          '1 base quadrada maior + 2 trapézios.'
        ],
        correta: 2,
        res: 'Como a abertura maior fica sem tampa, somamos apenas o fundo (quadrado menor) e as 4 faces laterais.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 60,
        q: 'Um cachepô aberto no topo tem base inferior quadrada de lado <strong>10 cm</strong>, abertura superior de lado <strong>20 cm</strong> e apótema <strong>12 cm</strong>. Qual é a área total de papelão?',
        alts: ['820 cm²', '720 cm²', '1.220 cm²', '1.120 cm²'],
        correta: 0,
        res: 'Fundo = 10² = 100 cm². 4 faces = 4 · 180 = 720 cm². Total = 100 + 720 = 820 cm².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 60,
        q: 'A fórmula do trapézio vale igualmente para trapézios isósceles, escalenos e retângulos. Um trapézio escaleno com <strong>B = 14 m</strong>, <strong>b = 8 m</strong> e <strong>h = 5 m</strong> tem área de:',
        alts: ['110 m²', '44 m²', '70 m²', '55 m²'],
        correta: 3,
        res: 'A = ((14 + 8) · 5) / 2 = (22 · 5) / 2 = 55 m².'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 90,
        q: 'Se <strong>juntarmos dois trapézios congruentes</strong> (um deles girado 180°), que figura se forma e como isso explica a fórmula ((B + b) · h) / 2?',
        alts: [
          'Um triângulo de base B − b.',
          'Um paralelogramo de base (B + b) e altura h; cada trapézio é metade dele.',
          'Um quadrado de lado B.',
          'Um losango de diagonais B e b.'
        ],
        correta: 1,
        res: 'Dois trapézios idênticos formam um paralelogramo de base B + b e altura h; logo um vale a metade.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 171',
        tempo: 90,
        q: 'Um trapézio tem área <strong>90 cm²</strong>, altura <strong>h = 6 cm</strong> e base maior <strong>B = 18 cm</strong>. Quanto mede a base menor <strong>b</strong>?',
        alts: ['10 cm', '15 cm', '8 cm', '12 cm'],
        correta: 3,
        res: '((18 + b) · 6) / 2 = 90 ⇒ 3(18 + b) = 90 ⇒ 18 + b = 30 ⇒ b = 12 cm.'
      }
    ]
  };

  /* =========================================================================
     [87] 9ef-l09-mod-172 — Área do triângulo (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-172'] = {
    titulo: 'Área do triângulo',
    referencia: 'Livro 9 • Grupo 12 • Módulo 172',
    moduloAnterior: 'Área do trapézio',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 171',
      titulo: 'O Essencial: Área do Trapézio',
      mapaSvg: svgMapa('Área do', 'Trapézio', 'Mapa mental do Módulo 171: Área do trapézio', ['1. FÓRMULA GERAL', 'Média das bases × h', 'A = ((B + b) · h) / 2'], ['2. TIPOS', 'Isósceles, escaleno', 'e retângulo (lado = h)'], ['3. PARÊNTESES', 'Somar (B + b) primeiro', 'e nunca usar lado oblíquo'], ['4. TRONCO DE PIRÂMIDE', '4 trapézios laterais', 'Apótema = altura h']),
      pontos: [
        '<strong>Fórmula geral</strong>: A = ((B + b) · h) / 2 — some as bases antes de multiplicar!',
        'No <strong>trapézio retângulo</strong>, o lado perpendicular às bases já é a altura h.',
        'No <strong>tronco de pirâmide</strong>, o apótema do tronco é a altura de cada trapézio lateral.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 30,
        q: 'Na fórmula da área do trapézio <strong>A = ((B + b) · h) / 2</strong>, B e b representam:',
        alts: ['os dois lados paralelos.', 'as duas diagonais.', 'os lados oblíquos.', 'dois ângulos internos.'],
        correta: 0,
        res: 'Todo trapézio possui um par de lados paralelos chamados base maior (B) e base menor (b).'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 30,
        q: 'A fórmula do trapézio vale para qual tipo de trapézio?',
        alts: [
          'Apenas o isósceles.',
          'Apenas o retângulo.',
          'Isósceles, escaleno e retângulo.',
          'Apenas quando B = 2b.'
        ],
        correta: 2,
        res: '((B + b) · h) / 2 é universal para qualquer trapézio.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 30,
        q: 'No tronco de pirâmide regular, as faces laterais têm forma de:',
        alts: ['retângulos.', 'trapézios isósceles.', 'triângulos.', 'círculos.'],
        correta: 1,
        res: 'As faces laterais de um tronco de pirâmide regular são trapézios isósceles congruentes.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 30,
        q: 'Um cachepô aberto em cima (tronco de base quadrada) exige calcular a área de:',
        alts: ['2 quadrados e 4 trapézios.', '4 quadrados.', '1 quadrado maior e 4 trapézios.', '1 quadrado menor e 4 trapézios.'],
        correta: 3,
        res: 'Sem tampa superior, restam apenas o fundo (quadrado menor) e as 4 faces laterais.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 30,
        q: 'Um trapézio tem <strong>B = 8 cm</strong>, <strong>b = 4 cm</strong> e <strong>h = 5 cm</strong>. Sua área é:',
        alts: ['30 cm²', '60 cm²', '20 cm²', '40 cm²'],
        correta: 0,
        res: 'A = ((8 + 4) · 5) / 2 = (12 · 5) / 2 = 30 cm².'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 60,
        q: 'Se a base menor b de um trapézio encolher até virar um ponto (<strong>b = 0</strong>), a fórmula ((B + b) · h) / 2 reduz-se à área de um:',
        alts: ['quadrado.', 'losango.', 'triângulo (B · h / 2).', 'círculo.'],
        correta: 2,
        res: 'Substituindo b = 0: ((B + 0) · h) / 2 = (B · h) / 2, a fórmula do triângulo!'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 60,
        q: 'A base média ((B + b) / 2) de um trapézio mede <strong>9 cm</strong> e sua altura mede <strong>7 cm</strong>. Qual é sua área?',
        alts: ['31,5 cm²', '63 cm²', '126 cm²', '16 cm²'],
        correta: 1,
        res: 'A = base média × h = 9 · 7 = 63 cm².'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 171',
        tempo: 60,
        q: 'Um trapézio de área <strong>48 m²</strong> tem <strong>B = 10 m</strong> e <strong>b = 6 m</strong>. Qual é sua altura h?',
        alts: ['3 m', '4 m', '8 m', '6 m'],
        correta: 3,
        res: '((10 + 6) · h) / 2 = 48 ⇒ 8h = 48 ⇒ h = 6 m.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 30,
        q: 'Por que a fórmula geral da área de qualquer triângulo é <strong>A = (b · h) / 2</strong>?',
        svg: svgTriangulo('geral', 'base b', 'altura h', 'A = (b · h) / 2', 'Triângulo com base b e altura perpendicular h'),
        alts: [
          'Porque todo triângulo equivale à metade de um paralelogramo de mesma base b e altura h.',
          'Porque o triângulo tem 3 lados.',
          'Porque h é sempre igual a b.',
          'Porque todo triângulo é retângulo.'
        ],
        correta: 0,
        res: 'Dois triângulos congruentes unidos formam um paralelogramo de área b · h; logo um vale a metade.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 30,
        q: 'No <strong>triângulo retângulo</strong>, quais segmentos funcionam diretamente como base e altura?',
        alts: ['A hipotenusa e a altura.', 'Os dois catetos (já são perpendiculares).', 'Apenas a hipotenusa.', 'As medianas.'],
        correta: 1,
        res: 'Como os catetos formam 90° entre si, um serve de base e o outro de altura.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 30,
        q: 'Em um <strong>triângulo obtusângulo</strong>, quando a altura cai <em>fora</em> do triângulo (no prolongamento da base), a fórmula (b · h) / 2:',
        svg: svgTriangulo('obtuso', 'base b', 'h externa', 'A = (b · h) / 2', 'Triângulo obtusângulo com altura traçada fora da figura'),
        alts: [
          'deixa de valer.',
          'precisa ser dividida por 4.',
          'continua exatamente válida.',
          'passa a ser negativa.'
        ],
        correta: 2,
        res: 'Independente de o pé da altura estar dentro ou fora da base, a área continua sendo (b · h) / 2.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 30,
        q: 'Quando conhecemos <strong>apenas os três lados a, b e c</strong> de um triângulo (sem altura), qual ferramenta é mais indicada?',
        alts: ['Fórmula do losango.', 'Fórmula de Heron.', 'Teorema de Tales.', 'Média ponderada.'],
        correta: 1,
        res: 'A Fórmula de Heron calcula a área diretamente a partir de a, b, c e do semiperímetro p.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 30,
        q: 'Um triângulo tem base <strong>6 cm</strong> e altura <strong>4 cm</strong>. Qual é sua área?',
        alts: ['24 cm²', '10 cm²', '12 cm²', '16 cm²'],
        correta: 2,
        res: 'A = (6 · 4) / 2 = 12 cm².'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 30,
        q: 'Um triângulo equilátero de lado <strong>ℓ = 6 cm</strong> tem área igual a:',
        alts: ['9√3 cm²', '18√3 cm²', '36√3 cm²', '6√3 cm²'],
        correta: 0,
        res: 'A = (ℓ²√3) / 4 = (36√3) / 4 = 9√3 cm².'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 60,
        q: 'Na Fórmula de Heron, o que significa a letra <strong>p</strong> em <strong>A = √(p(p − a)(p − b)(p − c))</strong>?',
        alts: [
          'O perímetro completo (a + b + c).',
          'O maior lado.',
          'O semiperímetro (a + b + c) / 2.',
          'O produto dos lados.'
        ],
        correta: 2,
        res: 'p é sempre a metade do perímetro: p = (a + b + c) / 2.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 60,
        q: 'Deslizando o vértice superior de um triângulo paralelamente à base fixa b, o que acontece com a área?',
        alts: [
          'Aumenta conforme fica mais inclinado.',
          'Permanece invariante, pois b e h não mudam.',
          'Diminui até a metade.',
          'Só permanece igual se for isósceles.'
        ],
        correta: 1,
        res: 'Movimento paralelo à base mantém constante a distância perpendicular h, preservando a área b · h / 2.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 60,
        q: 'Um canteiro triangular tem lados <strong>13 m, 14 m e 15 m</strong>. Usando a Fórmula de Heron, qual é sua área exata?',
        svg: svgTriangulo('heron', '15 m', '13 m', '14 m', 'Triângulo de lados 13 m, 14 m e 15 m para Fórmula de Heron'),
        alts: ['84 m²', '42 m²', '96 m²', '105 m²'],
        correta: 0,
        res: 'p = 21. A = √(21 · 8 · 7 · 6) = √(7² · 3² · 16) = 7 · 3 · 4 = 84 m².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 60,
        q: 'Qual é a altura de um triângulo equilátero de lado <strong>ℓ = 10 cm</strong>?',
        alts: ['10√3 cm', '5 cm', '25√3 cm', '5√3 cm'],
        correta: 3,
        res: 'h = (ℓ√3) / 2 = (10√3) / 2 = 5√3 cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 90,
        q: 'Ao aplicar Heron em <strong>√(21 · 8 · 7 · 6)</strong>, por que <strong>fatorar antes de multiplicar</strong> é uma estratégia recomendada?',
        alts: ['Porque elimina a raiz quadrada sem tirar pares.', 'Porque altera o resultado para cima.', 'Porque só assim p pode ser par.', 'Porque evita calcular raízes de números enormes como √7.056 à mão.'],
        correta: 3,
        res: 'Agrupar fatores primos em quadrados perfeitos (7² · 3² · 4²) simplifica a raiz instantaneamente.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172',
        tempo: 90,
        q: 'Um triângulo isósceles tem lados <strong>5 cm, 5 cm e 6 cm</strong>. Qual é sua área?',
        alts: ['15 cm²', '10 cm²', '16 cm²', '12 cm²'],
        correta: 3,
        res: 'p = 8. Heron: √(8 · 3 · 3 · 2) = √(16 · 9) = 4 · 3 = 12 cm².'
      }
    ]
  };

  /* =========================================================================
     [88] 9ef-l09-mod-173 — Área dos polígonos regulares (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-173'] = {
    titulo: 'Área dos polígonos regulares',
    referencia: 'Livro 9 • Grupo 12 • Módulo 173',
    moduloAnterior: 'Área do triângulo',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 172',
      titulo: 'O Essencial: Área do Triângulo',
      mapaSvg: svgMapa('Área do', 'Triângulo', 'Mapa mental do Módulo 172: Área do triângulo', ['1. FÓRMULA GERAL', 'Base × altura ÷ 2', 'A = (b · h) / 2'], ['2. EQUILÁTERO', 'h = (ℓ√3) / 2', 'A = (ℓ²√3) / 4'], ['3. FÓRMULA DE HERON', 'p = (a + b + c) / 2', '√(p(p−a)(p−b)(p−c))'], ['4. DICAS', 'Catetos já são ⊥', 'Altura pode cair fora']),
      pontos: [
        '<strong>Geral</strong>: A = (b · h) / 2 (vale mesmo no obtusângulo com altura externa).',
        '<strong>Equilátero</strong>: A = (ℓ²√3) / 4 — fundamental para hexágonos regulares!',
        '<strong>Heron</strong>: use os três lados e o semiperímetro p = (a + b + c) / 2.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 30,
        q: 'Qual fórmula calcula a área de um triângulo equilátero de lado ℓ?',
        alts: ['(ℓ²√3) / 4', 'ℓ² / 2', 'ℓ√3 / 2', '6ℓ²'],
        correta: 0,
        res: 'A<sub>equilátero</sub> = (ℓ²√3) / 4.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 30,
        q: 'Na Fórmula de Heron, o semiperímetro p é obtido por:',
        alts: ['a + b + c', 'a · b · c', '(a + b + c) / 2', '(a + b + c) / 3'],
        correta: 2,
        res: 'Semiperímetro significa metade do perímetro.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 30,
        q: 'No triângulo retângulo de catetos 3 e 4 e hipotenusa 5, usamos como base e altura:',
        alts: ['5 e 4.', '3 e 4.', '5 e 3.', '5 e 5.'],
        correta: 1,
        res: 'Os catetos formam 90° entre si, sendo base e altura diretas.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 30,
        q: 'A fórmula A = (b · h) / 2 continua exata quando a altura cai fora da figura?',
        alts: ['Nunca.', 'Só em equiláteros.', 'Apenas se h = b.', 'Sim, sempre.'],
        correta: 3,
        res: 'No triângulo obtusângulo, a altura relativa cai no prolongamento da base, mas a fórmula não muda.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 30,
        q: 'Qual é a área de um triângulo retângulo de catetos <strong>6 cm e 8 cm</strong>?',
        alts: ['24 cm²', '48 cm²', '14 cm²', '30 cm²'],
        correta: 0,
        res: 'A = (6 · 8) / 2 = 24 cm².'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 60,
        q: 'Quantos <strong>triângulos equiláteros congruentes</strong> compõem exatamente um hexágono regular?',
        alts: ['4', '5', '6', '8'],
        correta: 2,
        res: 'O ângulo central do hexágono é 360°/6 = 60°, gerando 6 triângulos equiláteros.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 60,
        q: 'A área de um triângulo equilátero de lado <strong>4 cm</strong> vale:',
        alts: ['8√3 cm²', '4√3 cm²', '16√3 cm²', '2√3 cm²'],
        correta: 1,
        res: 'A = (4²√3) / 4 = 4√3 cm².'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172',
        tempo: 60,
        q: 'Um triângulo tem base <strong>10 m</strong> e área <strong>35 m²</strong>. Qual é sua altura h?',
        alts: ['3,5 m', '14 m', '5 m', '7 m'],
        correta: 3,
        res: '(10 · h) / 2 = 35 ⇒ 5h = 35 ⇒ h = 7 m.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 30,
        q: 'Na fórmula universal <strong>A = p · a</strong> para polígonos regulares, o que representam <strong>p</strong> e <strong>a</strong>?',
        svg: svgPoligReg(6, 'lado ℓ', 'apótema a', 'A = p · a', 'Hexágono regular destacando o apótema a'),
        alts: [
          'p é o perímetro total e a é o lado.',
          'p é o semiperímetro e a é o apótema.',
          'p é o número de lados e a é o ângulo.',
          'p é o raio e a é a área.'
        ],
        correta: 1,
        res: 'p = (n · ℓ) / 2 é o semiperímetro; a é o apótema (distância do centro ao ponto médio do lado).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 30,
        q: 'Em um polígono regular, o segmento chamado <strong>apótema (a)</strong> une o centro:',
        alts: [
          'a um dos vértices.',
          'a outro lado sem formar 90°.',
          'perpendicularmente ao ponto médio de um lado.',
          'ao ponto médio de uma diagonal.'
        ],
        correta: 2,
        res: 'O segmento do centro ao vértice é o raio R; o apótema vai do centro ao ponto médio do lado (90°).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 30,
        q: 'Todo polígono regular de n lados pode ser decomposto a partir do centro em:',
        alts: [
          'n triângulos isósceles congruentes.',
          'n quadrados.',
          '2 trapézios.',
          'n/2 losangos.'
        ],
        correta: 0,
        res: 'Cada triângulo tem base ℓ e altura a; somando os n triângulos: n · (ℓ · a / 2) = p · a.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 30,
        q: 'Qual é o ângulo α do <strong>triângulo retângulo do apótema</strong> em um polígono regular de n lados?',
        alts: ['360° / n', '90° / n', 'n / 180°', '180° / n'],
        correta: 3,
        res: 'O apótema bissecta o ângulo central (360° / n), formando um ângulo α = 180° / n.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 30,
        q: 'Um <strong>decágono regular</strong> (10 lados) tem lado <strong>ℓ = 10 cm</strong>. Qual é o seu <strong>semiperímetro p</strong>?',
        alts: ['100 cm', '20 cm', '50 cm', '25 cm'],
        correta: 2,
        res: 'Perímetro = 10 · 10 = 100 cm ⇒ p = 100 / 2 = 50 cm.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 30,
        q: 'Um polígono regular tem semiperímetro <strong>p = 24 cm</strong> e apótema <strong>a = 6 cm</strong>. Qual é sua área?',
        alts: ['144 cm²', '72 cm²', '288 cm²', '30 cm²'],
        correta: 0,
        res: 'A = p · a = 24 · 6 = 144 cm².'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 60,
        q: 'No triângulo retângulo formado pelo apótema (a), meio lado (ℓ/2) e raio (R), qual razão trigonométrica liga diretamente <strong>ℓ/2</strong> e <strong>a</strong> ao ângulo α?',
        alts: [
          'sen(α) = (ℓ/2) / a',
          'cos(α) = (ℓ/2) / a',
          'tg(α) = (ℓ/2) / a',
          'tg(α) = a / R'
        ],
        correta: 2,
        res: 'O cateto oposto a α é ℓ/2 e o cateto adjacente é o apótema a: tg(α) = (ℓ/2) / a.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 60,
        q: 'À medida que aumentamos o número de lados n de um polígono regular inscrito em uma circunferência (ex.: 6 → 12 → 24 → …), sua área:',
        alts: [
          'diminui para zero.',
          'aproxima-se cada vez mais da área do círculo circunscrito.',
          'ultrapassa a área do círculo.',
          'fica igual à do quadrado.'
        ],
        correta: 1,
        res: 'O apótema se aproxima do raio R e o perímetro se aproxima de 2πR, convergindo para πR².'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 60,
        q: 'Qual é a área exata de um <strong>hexágono regular</strong> de lado <strong>ℓ = 4 cm</strong>?',
        alts: ['24√3 cm²', '16√3 cm²', '12√3 cm²', '48√3 cm²'],
        correta: 0,
        res: 'A = 6 · (4²√3) / 4 = 6 · 4√3 = 24√3 cm².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 60,
        q: 'Em um <strong>decágono regular</strong> (10 lados) de lado <strong>10 cm</strong>, com <strong>tg(18°) ≈ 0,33</strong>, qual é o apótema aproximado?',
        svg: svgPoligReg(10, 'ℓ = 10 cm', 'a = ?', 'α = 18° • ℓ/2 = 5', 'Decágono regular com ângulo α de 18 graus e meio lado 5 cm'),
        alts: ['3,3 cm', '5,0 cm', '1,65 cm', '15,2 cm'],
        correta: 3,
        res: 'tg(18°) = 5 / a ⇒ a = 5 / 0,33 ≈ 15,15 cm (≈ 15,2 cm).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 90,
        q: 'Por que o <strong>hexágono regular</strong> não precisa de tabela trigonométrica para achar o apótema a partir do lado ℓ?',
        alts: ['Porque o apótema é sempre igual ao lado ℓ.', 'Porque ele é formado por 6 triângulos equiláteros, então a = (ℓ√3) / 2 diretamente.', 'Porque ele não tem ângulo central.', 'Porque seu semiperímetro é 2ℓ.'],
        correta: 1,
        res: 'Como cada um dos 6 triângulos é equilátero, sua altura (apótema) já é conhecida: (ℓ√3)/2.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 173',
        tempo: 90,
        q: 'Com p = 50 cm e apótema aproximado <strong>a ≈ 15,2 cm</strong>, qual é a área aproximada do decágono regular?',
        alts: ['380 cm²', '650 cm²', '1.520 cm²', '760 cm²'],
        correta: 3,
        res: 'A = p · a ≈ 50 · 15,2 = 760 cm².'
      }
    ]
  };

  /* =========================================================================
     [89] 9ef-l09-mod-174-175 — Área das regiões circulares (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-174-175'] = {
    titulo: 'Área das regiões circulares',
    referencia: 'Livro 9 • Grupo 12 • Módulos 174 e 175',
    moduloAnterior: 'Área dos polígonos regulares',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 173',
      titulo: 'O Essencial: Polígonos Regulares',
      mapaSvg: svgMapa('Polígonos', 'Regulares', 'Mapa mental do Módulo 173: Área dos polígonos regulares', ['1. FÓRMULA UNIVERSAL', 'A = p · a', 'p = semiperímetro'], ['2. APÓTEMA', 'Centro ao ponto médio', 'do lado (a ⊥ ℓ)'], ['3. HEXÁGONO', '6 triângulos equiláteros', 'A = (3ℓ²√3) / 2'], ['4. TRIGONOMETRIA', 'α = 180° / n', 'tg(α) = (ℓ/2) / a']),
      pontos: [
        '<strong>A = p · a</strong>, onde p é o semiperímetro e a é o apótema.',
        '<strong>Hexágono regular</strong>: formado por 6 triângulos equiláteros → A = 6 · (ℓ²√3)/4.',
        'No triângulo do apótema: <strong>α = 180° / n</strong> e <strong>tg(α) = (ℓ/2) / a</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 30,
        q: 'Na fórmula <strong>A = p · a</strong> dos polígonos regulares, o apótema <em>a</em> é:',
        alts: ['a distância do centro ao ponto médio do lado.', 'o perímetro.', 'o lado.', 'o raio até o vértice.'],
        correta: 0,
        res: 'O apótema é perpendicular ao lado em seu ponto médio.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 30,
        q: 'Qual é o ângulo central (360° / n) de um <strong>octógono regular</strong> (8 lados)?',
        alts: ['36°', '60°', '45°', '30°'],
        correta: 2,
        res: '360° ÷ 8 = 45°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 30,
        q: 'Quando o número de lados n de um polígono regular inscrito cresce muito, ele converge para:',
        alts: ['um triângulo.', 'um círculo.', 'um losango.', 'um trapézio.'],
        correta: 1,
        res: 'Quanto maior n, mais o polígono se aproxima da circunferência circunscrita.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 30,
        q: 'O comprimento de uma circunferência e a área do círculo de raio r são dados por:',
        alts: ['πr² e 2πr.', 'πr e 2πr².', 'πd e πd².', '2πr e πr².'],
        correta: 3,
        res: 'Contorno (comprimento): C = 2πr. Superfície (área): A = πr².'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 30,
        q: 'Um pentágono regular tem lado <strong>8 cm</strong> e apótema <strong>5,5 cm</strong>. Sua área é:',
        alts: ['110 cm²', '220 cm²', '44 cm²', '88 cm²'],
        correta: 0,
        res: 'p = (5 · 8) / 2 = 20 cm. A = 20 · 5,5 = 110 cm².'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 60,
        q: 'Se uma praça circular tem <strong>diâmetro</strong> 24 m, qual medida devemos usar como raio R na fórmula πR²?',
        alts: ['24 m', '48 m', '12 m', '6 m'],
        correta: 2,
        res: 'Raio é sempre metade do diâmetro: R = 24 / 2 = 12 m.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 60,
        q: 'A área de um círculo de raio <strong>5 cm</strong> (adotando π = 3,14) é:',
        alts: ['31,4 cm²', '78,5 cm²', '15,7 cm²', '50 cm²'],
        correta: 1,
        res: 'A = π · 5² = 25 · 3,14 = 78,5 cm².'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 173',
        tempo: 60,
        q: 'Um setor de <strong>90°</strong> corresponde a qual fração de um círculo completo?',
        alts: ['1/6', '1/3', '1/2', '1/4'],
        correta: 3,
        res: '90° / 360° = 1/4 do círculo.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 30,
        q: 'A fórmula correta da área da <strong>coroa circular</strong> entre duas circunferências concêntricas de raios R e r (R &gt; r) é:',
        svg: svgCircReg('coroa', 'R', 'r', 'π · (R² − r²)', 'Coroa circular entre circunferências concêntricas de raios R e r'),
        alts: [
          'π · (R − r)²',
          'π · (R² − r²)',
          '2π · (R − r)',
          'π · (R² + r²)'
        ],
        correta: 1,
        res: 'Subtraímos as áreas dos dois círculos: πR² − πr² = π(R² − r²). Nunca faça π(R − r)²!'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 30,
        q: 'Um <strong>setor circular</strong> (“fatia de pizza”) de ângulo central <strong>60°</strong> equivale a qual fração do círculo inteiro?',
        svg: svgCircReg('setor', 'r', '60°', '60°/360° = 1/6', 'Setor circular de ângulo central 60 graus'),
        alts: ['1/3', '1/4', '1/6', '1/12'],
        correta: 2,
        res: '60° / 360° = 1/6 da área total do círculo.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 30,
        q: 'A forma fatorada <strong>π(R + r)(R − r)</strong> é equivalente à área da coroa circular graças à:',
        alts: [
          'diferença de quadrados (R² − r²).',
          'fórmula de Heron.',
          'média ponderada.',
          'distributiva inversa apenas de R.'
        ],
        correta: 0,
        res: '(R + r)(R − r) = R² − r², o que agiliza bastante o cálculo mental da coroa circular.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 30,
        q: 'Um setor de ângulo central <strong>45°</strong> representa qual fração da volta completa de 360°?',
        alts: ['1/4', '1/6', '1/12', '1/8'],
        correta: 3,
        res: '45° / 360° = 1/8 do círculo.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 30,
        q: 'Uma coroa circular tem raio externo <strong>R = 7 cm</strong> e interno <strong>r = 4 cm</strong>. Qual é sua área exata em π?',
        alts: ['9π cm²', '65π cm²', '33π cm²', '11π cm²'],
        correta: 2,
        res: 'π · (7² − 4²) = π · (49 − 16) = 33π cm².'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 30,
        q: 'Um setor circular tem raio <strong>r = 6 cm</strong> e ângulo central <strong>α = 60°</strong>. Qual é sua área exata em π?',
        alts: ['6π cm²', '12π cm²', '36π cm²', '3π cm²'],
        correta: 0,
        res: '(60° / 360°) · π · 6² = (1/6) · 36π = 6π cm².'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 60,
        q: 'Por que <strong>π · (R − r)²</strong> dá um resultado errado para a área da coroa circular?',
        alts: [
          'Porque calcula apenas a área de um círculo menor de raio R − r, não a diferença entre as áreas.',
          'Porque π deveria ser elevado ao quadrado.',
          'Porque falta dividir por 2.',
          'Porque funciona apenas quando r = 0.'
        ],
        correta: 0,
        res: 'Por exemplo, com R = 5 e r = 3: R² − r² = 16, enquanto (R − r)² = 4 (erro enorme!).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 60,
        q: 'Ao dobrar o ângulo central α de um setor circular (mantendo o mesmo raio r), sua área:',
        alts: [
          'quadruplica (×4).',
          'dobra (×2), pois é diretamente proporcional a α.',
          'não muda.',
          'diminui pela metade.'
        ],
        correta: 1,
        res: 'A<sub>setor</sub> = (α / 360°) · πr² é proporcional a α: dobrar α dobra a área.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 60,
        q: 'Uma praça tem <strong>24 m de diâmetro externo</strong> e uma fonte central de <strong>4 m de raio</strong>. Qual é a área aproximada da coroa circular? (π = 3,14)',
        alts: ['452,16 m²', '200,96 m²', '1.758,40 m²', '401,92 m²'],
        correta: 3,
        res: 'R = 12 m, r = 4 m. A = π(144 − 16) = 128π ≈ 128 · 3,14 = 401,92 m².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 60,
        q: 'Um setor de <strong>120°</strong> em um círculo de raio <strong>9 cm</strong> possui área exata igual a:',
        alts: ['9π cm²', '18π cm²', '27π cm²', '54π cm²'],
        correta: 2,
        res: '120°/360° = 1/3. A = (1/3) · π · 9² = (1/3) · 81π = 27π cm².'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 90,
        q: 'Em uma coroa circular onde R dobra e r também dobra, o que acontece com a área da coroa?',
        alts: ['Ela apenas dobra (×2).', 'Ela quadruplica (×4).', 'Ela fica 8 vezes maior.', 'Ela não se altera.'],
        correta: 1,
        res: 'π((2R)² − (2r)²) = 4π(R² − r²): toda área escala com o quadrado do fator linear!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 174–175',
        tempo: 90,
        q: 'Um setor de <strong>60°</strong> da calçada em coroa circular (401,92 m²) recebe piso especial. Qual é a área aproximada desse trecho?',
        alts: ['100,48 m²', '200,96 m²', '33,49 m²', '66,99 m²'],
        correta: 3,
        res: '60°/360° = 1/6. Área = 401,92 / 6 ≈ 66,99 m².'
      }
    ]
  };

  /* =========================================================================
     [90] 9ef-l09-mod-176-177 — Volume dos prismas (OPENER)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-176-177'] = {
    titulo: 'Volume dos prismas',
    referencia: 'Livro 9 • Grupo 12 • Módulos 176 e 177',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Qual é a <strong>fórmula universal</strong> do volume de qualquer prisma reto?',
        svg: svgPrisma('bloco', 'a', 'h', 'b', 'Bloco retangular representando V = Abase · h'),
        alts: [
          'V = A<sub>base</sub> + h',
          'V = A<sub>base</sub> · h',
          'V = (A<sub>base</sub> · h) / 2',
          'V = (A<sub>base</sub> · h) / 3'
        ],
        correta: 1,
        res: 'Pensando em camadas iguais empilhadas até a altura h, obtemos V = A<sub>base</sub> · h.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Um cubo de aresta <strong>10 cm (1 dm)</strong> tem volume de 1 dm³. Essa capacidade equivale exatamente a:',
        alts: ['100 mL.', '10 L.', '1 L.', '1.000 L.'],
        correta: 2,
        res: 'Relação fundamental: 1 dm³ = 1 L (1.000 cm³ = 1 L).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Para converter um volume em <strong>metros cúbicos (m³)</strong> para <strong>litros (L)</strong>, devemos:',
        alts: [
          'multiplicar por 1.000.',
          'dividir por 1.000.',
          'multiplicar por 100.',
          'dividir por 10.'
        ],
        correta: 0,
        res: '1 m³ = 1.000 L. Logo, multiplicamos m³ por 1.000.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Qual é a equivalência entre <strong>1 cm³</strong> e a unidade de capacidade em mililitros?',
        alts: ['1 cm³ = 10 mL', '1 cm³ = 100 mL', '1 cm³ = 0,1 mL', '1 cm³ = 1 mL'],
        correta: 3,
        res: 'Como 1.000 cm³ = 1 L = 1.000 mL, temos 1 cm³ = 1 mL.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Um bloco retangular mede <strong>4 m × 3 m × 3 m</strong>. Qual é o seu volume em metros cúbicos e litros?',
        alts: ['10 m³ (10.000 L)', '24 m³ (24.000 L)', '36 m³ (36.000 L)', '18 m³ (18.000 L)'],
        correta: 2,
        res: 'V = 4 · 3 · 3 = 36 m³ = 36.000 L.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Qual é o volume de um <strong>cubo</strong> de aresta <strong>5 cm</strong>?',
        alts: ['125 cm³', '25 cm³', '150 cm³', '75 cm³'],
        correta: 0,
        res: 'V = a³ = 5³ = 125 cm³ (125 mL).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Em um problema de aquário, duas medidas estão em <strong>metros</strong> e a altura está em <strong>centímetros</strong>. O que é obrigatório fazer antes de multiplicar?',
        alts: [
          'Multiplicar diretamente e colocar m³.',
          'Converter todas as dimensões para a mesma unidade.',
          'Dividir o resultado por 2.',
          'Ignorar a menor dimensão.'
        ],
        correta: 1,
        res: 'Unidades misturadas geram erros de escala por potências de 10; padronize sempre antes de calcular.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Para calcular o volume de um prisma reto de base <strong>hexagonal regular</strong>, qual área da base devemos usar?',
        alts: [
          '6 · (ℓ²√3) / 4 = (3ℓ²√3) / 2',
          'ℓ²',
          '(D · d) / 2',
          'πℓ²'
        ],
        correta: 0,
        res: 'O hexágono regular é formado por 6 triângulos equiláteros de lado ℓ.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Um prisma triangular reto tem base de área <strong>15 cm²</strong> e altura <strong>12 cm</strong>. Qual é o seu volume?',
        alts: ['90 cm³', '60 cm³', '180 cm³', '27 cm³'],
        correta: 2,
        res: 'V = A<sub>base</sub> · h = 15 · 12 = 180 cm³.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Uma caixa d’água retangular comporta <strong>2.500 L</strong>. Esse volume equivale a quantos metros cúbicos?',
        alts: ['25 m³', '0,25 m³', '250 m³', '2,5 m³'],
        correta: 3,
        res: '2.500 ÷ 1.000 = 2,5 m³.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 90,
        q: 'Se <strong>dobrarmos todas as três arestas</strong> (comprimento, largura e altura) de um bloco retangular, seu volume:',
        alts: [
          'multiplica por 2.',
          'multiplica por 8 (2³).',
          'multiplica por 4.',
          'multiplica por 6.'
        ],
        correta: 1,
        res: '(2a)(2b)(2c) = 8abc: o volume cresce com o cubo do fator linear!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 90,
        q: 'Uma piscina em <strong>prisma hexagonal regular</strong> tem lado da base <strong>4 m</strong> e profundidade <strong>2 m</strong>. Com √3 ≈ 1,73, qual sua capacidade em litros?',
        svg: svgPrisma('hex', 'ℓ = 4 m', 'h = 2 m', '√3 ≈ 1,73', 'Piscina em forma de prisma hexagonal regular de lado 4 m e profundidade 2 m'),
        alts: ['41.520 L', '62.280 L', '166.080 L', '83.040 L'],
        correta: 3,
        res: 'A<sub>base</sub> = 6 · (16√3)/4 = 24√3 ≈ 41,52 m². V = 41,52 · 2 = 83,04 m³ = 83.040 litros.'
      }
    ]
  };

  /* =========================================================================
     [91] 9ef-l09-mod-178 — Volume do cilindro (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-178'] = {
    titulo: 'Volume do cilindro',
    referencia: 'Livro 9 • Grupo 12 • Módulo 178',
    moduloAnterior: 'Volume dos prismas',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 176–177',
      titulo: 'O Essencial: Volume dos Prismas',
      mapaSvg: svgMapa('Volume dos', 'Prismas', 'Mapa mental dos Módulos 176–177: Volume dos prismas', ['1. FÓRMULA GERAL', 'Camadas empilhadas', 'V = A base · h'], ['2. BASES COMUNS', 'Retângulo: a · b', 'Hexágono: (3ℓ²√3)/2'], ['3. CAPACIDADE', '1 dm³ = 1 L', '1 m³ = 1.000 L'], ['4. MILILITROS', '1.000 cm³ = 1 L', '1 cm³ = 1 mL']),
      pontos: [
        '<strong>Prisma reto</strong>: V = A<sub>base</sub> · h (vale para qualquer base poligonal).',
        '<strong>Conversões</strong>: 1 m³ = 1.000 L • 1 dm³ = 1 L • 1 cm³ = 1 mL.',
        'Padronize <strong>todas as medidas</strong> na mesma unidade antes de multiplicar.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Qual fórmula calcula o volume de qualquer prisma reto?',
        alts: ['V = A<sub>base</sub> · h', 'V = A<sub>base</sub> + h', 'V = (A<sub>base</sub> · h) / 3', 'V = 6L²'],
        correta: 0,
        res: 'O volume resulta de camadas iguais da área da base ao longo da altura h.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Quantos litros cabem em <strong>1 m³</strong>?',
        alts: ['10 L', '100 L', '1.000 L', '10.000 L'],
        correta: 2,
        res: '1 m³ = 1.000 dm³ = 1.000 L.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Para converter <strong>cm³</strong> em <strong>litros (L)</strong>, devemos:',
        alts: ['multiplicar por 1.000.', 'dividir por 1.000.', 'dividir por 100.', 'multiplicar por 10.'],
        correta: 1,
        res: 'Como 1 L = 1.000 cm³, dividimos por 1.000.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'O <strong>cilindro reto</strong> segue a mesma ideia de camadas empilhadas dos prismas. Qual figura forma sua base?',
        alts: ['Hexágono.', 'Retângulo.', 'Losango.', 'Círculo (A = πr²).'],
        correta: 3,
        res: 'A base do cilindro é um círculo de área πr², por isso V = πr²h.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Um prisma tem área da base <strong>20 cm²</strong> e altura <strong>8 cm</strong>. Qual é o seu volume em mL?',
        alts: ['160 mL', '28 mL', '16 mL', '320 mL'],
        correta: 0,
        res: 'V = 20 · 8 = 160 cm³ = 160 mL.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 60,
        q: 'Um cubo de 1 m de aresta tem quantas vezes o volume de um cubo de 10 cm (1 dm) de aresta?',
        alts: ['10 vezes.', '100 vezes.', '1.000 vezes.', '3 vezes.'],
        correta: 2,
        res: '1 m = 10 dm ⇒ (10)³ = 1.000 vezes maior.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 60,
        q: 'Um reservatório retangular mede <strong>2 m × 1,5 m × 1 m</strong>. Sua capacidade em litros é:',
        alts: ['300 L', '3.000 L', '4.500 L', '30.000 L'],
        correta: 1,
        res: 'V = 2 · 1,5 · 1 = 3 m³ = 3.000 L.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 60,
        q: 'Um prisma reto de base quadrada tem volume <strong>180 cm³</strong> e altura <strong>5 cm</strong>. Quanto mede o lado da base?',
        alts: ['9 cm', '36 cm', '12 cm', '6 cm'],
        correta: 3,
        res: 'A<sub>base</sub> = 180 / 5 = 36 cm² ⇒ L = √36 = 6 cm.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 30,
        q: 'Qual fórmula calcula o <strong>volume de um cilindro reto</strong> de raio r e altura h?',
        svg: svgCilindro('cilindro', 'raio r', 'h', 'V = π · r² · h', 'Cilindro reto com raio r e altura h'),
        alts: ['V = 2πrh', 'V = πr²h', 'V = πrh²', 'V = (πr²h) / 3'],
        correta: 1,
        res: 'Assim como nos prismas (A<sub>base</sub> · h), multiplicamos a área do círculo (πr²) pela altura h.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 30,
        q: 'Ao <strong>planificar a superfície lateral</strong> de um cilindro reto, obtemos um retângulo cujos lados medem:',
        svg: svgCilindro('planificacao', 'largura = 2πr', 'h', 'A lateral = 2πrh', 'Planificação do cilindro mostrando retângulo lateral 2πr por h'),
        alts: ['r e h.', 'πr² e h.', '2πr e h.', 'd e 2h.'],
        correta: 2,
        res: 'A largura do retângulo enrola exatamente o contorno da base circular: 2πr.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 30,
        q: 'Mantendo o raio fixo, se <strong>dobrarmos a altura</strong> de um cilindro, o seu volume:',
        alts: ['dobra (×2).', 'quadruplica (×4).', 'fica 8 vezes maior.', 'não muda.'],
        correta: 0,
        res: 'O volume é linear em h: V(2h) = πr²(2h) = 2V.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 30,
        q: 'Se um enunciado informar o <strong>diâmetro d</strong> da base cilíndrica em vez do raio, o primeiro passo é:',
        alts: [
          'multiplicar d por 2.',
          'elevar d ao cubo.',
          'substituir d direto no lugar de r.',
          'dividir d por 2 para obter r = d / 2.'
        ],
        correta: 3,
        res: 'Usar o diâmetro no lugar do raio quadruplica erroneamente o volume!'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 30,
        q: 'Um cilindro reto tem raio <strong>r = 3 cm</strong> e altura <strong>h = 5 cm</strong>. Qual é o seu volume exato em π?',
        alts: ['15π cm³', '30π cm³', '45π cm³', '75π cm³'],
        correta: 2,
        res: 'V = π · 3² · 5 = 45π cm³.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 30,
        q: 'Um comedouro em formato de <strong>semicilindro</strong> (metade de um cilindro) tem o cilindro inteiro com <strong>V = 400 L</strong>. Qual é a capacidade do comedouro?',
        alts: ['200 L', '100 L', '400 L', '800 L'],
        correta: 0,
        res: 'V<sub>semicilindro</sub> = (πr²h) / 2 = 400 / 2 = 200 L.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 60,
        q: 'Mantendo a altura h fixa, por que <strong>dobrar o raio r</strong> multiplica o volume do cilindro por <strong>4</strong>?',
        alts: [
          'Porque h também dobra.',
          'Porque na fórmula o raio está ao quadrado: (2r)² = 4r².',
          'Porque π vale aproximadamente 4.',
          'Porque o diâmetro é dividido por 4.'
        ],
        correta: 1,
        res: 'É o efeito quadrático do raio: V = π(2r)²h = 4πr²h.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 60,
        q: 'Qual fórmula representa a <strong>área total</strong> de uma lata cilíndrica <em>fechada</em> (2 bases + lateral)?',
        alts: [
          'A<sub>total</sub> = πr² + 2πrh',
          'A<sub>total</sub> = πr²h',
          'A<sub>total</sub> = 2πr² + 2πrh',
          'A<sub>total</sub> = 2πrh'
        ],
        correta: 2,
        res: 'São dois círculos de área πr² (tampa e fundo) mais o retângulo lateral 2πrh.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 60,
        q: 'Uma lata cilíndrica fechada tem <strong>20 cm de diâmetro</strong> e <strong>15 cm de altura</strong>. Usando π = 3,14, qual é sua <strong>área total</strong>?',
        alts: ['1.570 cm²', '942 cm²', '628 cm²', '3.140 cm²'],
        correta: 0,
        res: 'r = 10 cm. 2 bases = 2 · 3,14 · 100 = 628. Lateral = 2 · 3,14 · 10 · 15 = 942. Total = 1.570 cm².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 60,
        q: 'Qual é a <strong>capacidade em litros</strong> dessa mesma lata (d = 20 cm, h = 15 cm, π = 3,14)?',
        alts: ['47,1 L', '18,84 L', '1,57 L', '4,71 L'],
        correta: 3,
        res: 'V = 3,14 · 10² · 15 = 4.710 cm³. Dividindo por 1.000: 4,71 litros.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 90,
        q: 'Entre dois cilindros de mesma altura, o cilindro A tem raio 2r e o cilindro B tem raio r e altura 2h. Qual tem maior volume?',
        alts: [
          'Ambos têm o mesmo volume.',
          'O cilindro A tem o dobro do volume do cilindro B.',
          'O cilindro B tem o dobro do volume do A.',
          'O cilindro A tem o quádruplo do volume do B.'
        ],
        correta: 1,
        res: 'V<sub>A</sub> = π(2r)²h = 4πr²h; V<sub>B</sub> = πr²(2h) = 2πr²h. Logo V<sub>A</sub> = 2 · V<sub>B</sub>!'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178',
        tempo: 90,
        q: 'Um cilindro tem raio <strong>r = 2 m</strong> e altura <strong>h = 5 m</strong>. Usando π = 3,14, sua capacidade em litros é:',
        alts: ['31.400 L', '12.560 L', '15.700 L', '62.800 L'],
        correta: 3,
        res: 'V = 3,14 · 4 · 5 = 62,8 m³ = 62.800 L.'
      }
    ]
  };

  /* =========================================================================
     [92] 9ef-l09-mod-179-180 — Projeções e perspectiva (CONTINUAÇÃO)
     ========================================================================= */
  window.CMAT_ARENA_BANCO['9ef-l09-mod-179-180'] = {
    titulo: 'Projeções e perspectiva',
    referencia: 'Livro 9 • Grupo 12 • Módulos 179 e 180',
    moduloAnterior: 'Volume do cilindro',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 178',
      titulo: 'O Essencial: Volume do Cilindro',
      mapaSvg: svgMapa('Volume do', 'Cilindro', 'Mapa mental do Módulo 178: Volume do cilindro', ['1. VOLUME', 'Base circular × altura', 'V = π · r² · h'], ['2. RAIO × DIÂMETRO', 'Sempre usar r = d / 2', 'Dobrar r → volume ×4'], ['3. PLANIFICAÇÃO', 'Lateral = retângulo', '2πr × h'], ['4. ÁREA TOTAL', '2 bases + lateral', '2πr² + 2πrh']),
      pontos: [
        '<strong>Volume</strong>: V = πr²h (no semicilindro, divida por 2).',
        '<strong>Efeito quadrático</strong>: dobrar a altura dobra o volume; dobrar o raio <strong>quadruplica</strong>!',
        '<strong>Planificação</strong>: área lateral = 2πrh; área total fechada = 2πr² + 2πrh.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 30,
        q: 'Qual fórmula dá o volume de um cilindro reto de raio r e altura h?',
        alts: ['πr²h', '2πrh', 'πrh', 'πr² + h'],
        correta: 0,
        res: 'V = A<sub>base</sub> · h = πr²h.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 30,
        q: 'Se dobrarmos o raio r de um cilindro mantendo a altura h, o volume fica multiplicado por:',
        alts: ['2', '8', '4', '6'],
        correta: 2,
        res: '(2r)² = 4r², logo o volume quadruplica.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 30,
        q: 'A largura do retângulo formado ao abrir a lateral de um cilindro de raio r mede:',
        alts: ['πr²', '2πr', 'r', 'd / 2'],
        correta: 1,
        res: 'A lateral contorna a circunferência da base: 2πr.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 30,
        q: 'Um cilindro tem diâmetro 12 cm. Qual é o valor do raio r a usar na fórmula?',
        alts: ['12 cm', '24 cm', '3 cm', '6 cm'],
        correta: 3,
        res: 'r = d / 2 = 12 / 2 = 6 cm.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 30,
        q: 'Um cilindro de raio <strong>2 cm</strong> e altura <strong>10 cm</strong> tem volume exato em π de:',
        alts: ['40π cm³', '20π cm³', '100π cm³', '80π cm³'],
        correta: 0,
        res: 'V = π · 2² · 10 = 40π cm³.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 60,
        q: 'O volume de um semicilindro reto de raio r e altura h é obtido por:',
        alts: ['2πr²h', 'πr²h / 4', 'πr²h / 2', 'πrh / 2'],
        correta: 2,
        res: 'Metade do volume do cilindro correspondente.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 60,
        q: 'Qual é a <strong>área lateral</strong> de um cilindro de raio <strong>5 cm</strong> e altura <strong>8 cm</strong> em função de π?',
        alts: ['40π cm²', '80π cm²', '25π cm²', '130π cm²'],
        correta: 1,
        res: 'A<sub>lat</sub> = 2 · π · 5 · 8 = 80π cm².'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 178',
        tempo: 60,
        q: 'Um tanque cilíndrico tem volume de <strong>3,5 m³</strong>. Sua capacidade em litros é:',
        alts: ['35 L', '350 L', '35.000 L', '3.500 L'],
        correta: 3,
        res: '3,5 · 1.000 = 3.500 L.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 30,
        q: 'Na <strong>projeção ortogonal</strong> de um sólido sobre um plano, como imaginamos os raios que formam a “sombra”?',
        alts: [
          'Curvos e inclinados.',
          'Paralelos entre si e perpendiculares ao plano de projeção.',
          'Partindo de um único ponto bem próximo.',
          'Sempre vindos de baixo.'
        ],
        correta: 1,
        res: 'Raios paralelos e perpendiculares ao plano preservam exatamente a forma e as dimensões do contorno.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 30,
        q: 'A <strong>Vista Superior (Planta)</strong> mostra o sólido quando olhamos exatamente:',
        alts: [
          'de lado (90°).',
          'de frente.',
          'de cima para baixo.',
          'na diagonal.'
        ],
        correta: 2,
        res: 'A planta (vista superior) revela o contorno da base ocupada vista diretamente do alto.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 30,
        q: 'Na <strong>malha isométrica</strong> usada para desenhar sólidos em 3D no papel, quais direções assumem as arestas?',
        alts: [
          'Verticais em pé e horizontais giradas a ±30°.',
          'Apenas linhas horizontais.',
          'Apenas linhas a 45°.',
          'Curvas concêntricas.'
        ],
        correta: 0,
        res: 'A inclinação de ±30° com verticais preservadas permite desenhar em 3D sem distorcer os comprimentos.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 30,
        q: 'A projeção ortogonal de uma <strong>esfera</strong> sobre qualquer plano (frontal, lateral ou superior) tem sempre o formato de:',
        alts: ['triângulo.', 'retângulo.', 'elipse.', 'círculo.'],
        correta: 3,
        res: 'Por simetria total, a sombra ortogonal de uma esfera em qualquer direção é sempre um círculo.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 30,
        q: 'Um <strong>cilindro reto em pé</strong> (base circular apoiada na mesa) tem como vista <strong>Superior</strong> e vista <strong>Frontal</strong>, respectivamente:',
        alts: [
          'retângulo e círculo.',
          'triângulo e círculo.',
          'círculo e retângulo.',
          'dois círculos.'
        ],
        correta: 2,
        res: 'De cima vemos a base (círculo); de frente vemos a silhueta reta lateral (retângulo).'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 30,
        q: 'Em uma base 2 × 2, se a <strong>Vista Superior</strong> mostra todas as 4 células preenchidas, quantos cubos há garantidos no <strong>1º andar (térreo)</strong>?',
        alts: ['4 cubos.', '2 cubos.', '3 cubos.', '8 cubos.'],
        correta: 0,
        res: 'Cada célula visível na vista superior exige pelo menos 1 cubo apoiado na base.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 60,
        q: 'É verdade que <strong>sempre</strong> três projeções ortogonais (frontal, lateral e superior) determinam um <strong>único</strong> sólido possível?',
        alts: [
          'Sim, nunca há ambiguidade.',
          'Não; um cubo escondido atrás de uma torre mais alta pode ficar oculto nas vistas.',
          'Sim, apenas para sólidos com curvas.',
          'Não, porque a vista superior nunca mostra a base.'
        ],
        correta: 1,
        res: 'Cuidado com a ambiguidade: sempre analise o mínimo e o máximo de cubos compatíveis com as três vistas.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 60,
        q: 'Qual sólido tem vista superior circular e vistas frontal e lateral triangulares?',
        alts: ['Cilindro.', 'Cubo.', 'Cone reto.', 'Pirâmide quadrangular.'],
        correta: 2,
        res: 'O cone apoiado na base projeta um círculo visto de cima e triângulos vistos de frente e de lado.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 60,
        q: 'Observe as 3 vistas de uma pilha em base 2 × 2. Quantos cubos compõem esse sólido (solução única)?',
        svg: svgVistas('Pilha de Cubos (Base 2 × 2)', [[1, 0], [1, 1]], [[1, 0], [1, 1]], [['1', '1'], ['1', '1']], 'Três projeções ortogonais: frontal altura 2 esquerda e 1 direita, lateral altura 2 trás e 1 frente, superior 2x2 cheia'),
        alts: ['5 cubos.', '4 cubos.', '6 cubos.', '7 cubos.'],
        correta: 0,
        res: 'Base cheia = 4 cubos. O único cruzamento de altura 2 (esquerda na Frontal e trás na Lateral) é trás-esquerda: +1 cubo → 5 cubos.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 60,
        q: 'Em uma pilha de base 2 × 2 totalmente ocupada, tanto a Frontal quanto a Lateral mostram altura <strong>2</strong> nas <strong>duas colunas</strong>. Qual é o <strong>máximo</strong> de cubos?',
        alts: ['4 cubos.', '6 cubos.', '5 cubos.', '8 cubos.'],
        correta: 3,
        res: 'Todas as 4 posições da base podem ter altura 2: 4 · 2 = 8 cubos.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 90,
        q: 'Qual vantagem prática a <strong>malha isométrica</strong> oferece em relação ao desenho em perspectiva com ponto de fuga?',
        alts: [
          'Esconde as faces superiores.',
          'Permite medir e comparar arestas paralelas diretamente na mesma escala, sem distorção de comprimento.',
          'Transforma cilindros em cubos.',
          'Elimina a necessidade de altura.'
        ],
        correta: 1,
        res: 'Na isométrica, os três eixos mantêm escala uniforme, facilitando contar e construir pilhas de cubos.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 179–180',
        tempo: 90,
        q: 'Uma base 2 × 2 cheia tem altura <strong>2</strong> nas 2 colunas da Frontal e altura <strong>2</strong> nas 2 colunas da Lateral. Qual é o número <strong>mínimo</strong> de cubos possível?',
        alts: ['4 cubos.', '5 cubos.', '7 cubos.', '6 cubos.'],
        correta: 3,
        res: '4 cubos na base + 2 torres de altura 2 em posições opostas na diagonal (ex.: trás-esq e frente-dir) = 6 cubos.'
      }
    ]
  };
})();
