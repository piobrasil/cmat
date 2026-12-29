/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (9º Ano • Coleção Infinito 2027)
   Bloco 5: Livro 6 (Cap. 14 fim) + Livro 7 (Cap. 15, 16 e 17)
            + Livro 8 (Cap. 18 — Estatística: tabelas e gráficos)
   15 módulos (4 openers + 11 continuações) • 268 questões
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
      '<text x="430" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="17" font-weight="900" fill="#FFFFFF">' + esc(c1) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="700" fill="#DBEAFE">' + esc(c2) + '</text>' +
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

  function svgCardBox(title, line1, line2, color, bg, aria) {
    return svgShell(
      '<rect x="36" y="22" width="348" height="96" rx="12" fill="' + bg + '" stroke="' + color + '" stroke-width="2"/>' +
      '<text x="210" y="48" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="' + color + '">' + esc(title) + '</text>' +
      '<text x="210" y="75" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="15" font-weight="900" fill="#0F172A">' + esc(line1) + '</text>' +
      '<text x="210" y="99" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#334155">' + esc(line2) + '</text>',
      aria
    );
  }

  function svgParabola(dir, x1Lbl, x2Lbl, yLbl, vLbl, tag1, tag2, aria) {
    var pathD = dir === 'up'
      ? 'M 64 24 Q 134 148 204 24'
      : 'M 64 114 Q 134 -8 204 114';
    var vy = dir === 'up' ? 86 : 53;
    var cor = dir === 'up' ? '#1D4ED8' : '#DC2626';
    return svgShell(
      '<line x1="28" y1="69" x2="232" y2="69" stroke="#334155" stroke-width="1.8"/>' +
      '<polygon points="236,69 228,65 228,73" fill="#334155"/>' +
      '<line x1="108" y1="124" x2="108" y2="18" stroke="#334155" stroke-width="1.8"/>' +
      '<polygon points="108,14 104,22 112,22" fill="#334155"/>' +
      '<path d="' + pathD + '" fill="none" stroke="' + cor + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="94" cy="69" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="174" cy="69" r="4.5" fill="#059669" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="134" cy="' + vy + '" r="4.8" fill="#7C3AED" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="86" y="' + (dir === 'up' ? 60 : 84) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(x1Lbl) + '</text>' +
      '<text x="184" y="' + (dir === 'up' ? 60 : 84) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(x2Lbl) + '</text>' +
      '<text x="134" y="' + (dir === 'up' ? 105 : 42) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#6D28D9">' + esc(vLbl) + '</text>' +
      (yLbl ? '<circle cx="108" cy="' + (dir === 'up' ? 76 : 62) + '" r="3.6" fill="#D97706"/><text x="115" y="' + (dir === 'up' ? 88 : 56) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="800" fill="#B45309">' + esc(yLbl) + '</text>' : '') +
      '<rect x="252" y="34" width="148" height="72" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
      '<text x="326" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1E3A8A">' + esc(tag1) + '</text>' +
      '<text x="326" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(tag2) + '</text>',
      aria
    );
  }

  function svgSinalReta(crescente, raizLbl, aberta, leftSign, rightSign, solSide, aria) {
    var lineD = crescente ? 'M 62 104 L 210 24' : 'M 62 24 L 210 104';
    var lCol = leftSign === '+' ? '#059669' : '#DC2626';
    var rCol = rightSign === '+' ? '#059669' : '#DC2626';
    var sX1 = solSide === 'left' ? 40 : 136;
    var sX2 = solSide === 'left' ? 136 : 230;
    return svgShell(
      '<line x1="36" y1="64" x2="236" y2="64" stroke="#0F172A" stroke-width="2"/>' +
      '<polygon points="240,64 232,60 232,68" fill="#0F172A"/>' +
      '<path d="' + lineD + '" fill="none" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>' +
      (solSide ? '<line x1="' + sX1 + '" y1="64" x2="' + sX2 + '" y2="64" stroke="#059669" stroke-width="6" opacity="0.45"/>' : '') +
      '<circle cx="136" cy="64" r="6" fill="' + (aberta ? '#FFFFFF' : '#1D4ED8') + '" stroke="#1D4ED8" stroke-width="2.4"/>' +
      '<text x="136" y="88" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">' + esc(raizLbl) + '</text>' +
      '<text x="86" y="' + (crescente ? 56 : 82) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="' + lCol + '">' + esc(leftSign) + '</text>' +
      '<text x="186" y="' + (crescente ? 56 : 82) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="' + rCol + '">' + esc(rightSign) + '</text>' +
      '<rect x="256" y="34" width="144" height="70" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>' +
      '<text x="328" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1E3A8A">' + (crescente ? 'a > 0 (crescente)' : 'a < 0 (decrescente)') + '</text>' +
      '<text x="328" y="82" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#475569">' + (aberta ? 'Bolinha aberta (○)' : 'Bolinha fechada (●)') + '</text>',
      aria
    );
  }

  function svgIntervalo(aLbl, bLbl, s1, s2, s3, aberto, nota, aria) {
    return svgShell(
      '<line x1="36" y1="68" x2="384" y2="68" stroke="#0F172A" stroke-width="2.2"/>' +
      '<polygon points="388,68 380,64 380,72" fill="#0F172A"/>' +
      '<circle cx="144" cy="68" r="6" fill="' + (aberto ? '#FFFFFF' : '#1D4ED8') + '" stroke="#1D4ED8" stroke-width="2.4"/>' +
      '<circle cx="276" cy="68" r="6" fill="' + (aberto ? '#FFFFFF' : '#1D4ED8') + '" stroke="#1D4ED8" stroke-width="2.4"/>' +
      '<text x="144" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#0F172A">' + esc(aLbl) + '</text>' +
      '<text x="276" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#0F172A">' + esc(bLbl) + '</text>' +
      '<text x="90" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="20" font-weight="900" fill="' + (s1 === '+' ? '#059669' : '#DC2626') + '">' + esc(s1) + '</text>' +
      '<text x="210" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="20" font-weight="900" fill="' + (s2 === '+' ? '#059669' : '#DC2626') + '">' + esc(s2) + '</text>' +
      '<text x="330" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="20" font-weight="900" fill="' + (s3 === '+' ? '#059669' : '#DC2626') + '">' + esc(s3) + '</text>' +
      '<text x="210" y="118" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1D4ED8">' + esc(nota) + '</text>',
      aria
    );
  }

  function svgTriangulo(lA, lB, lC, angA, angB, angC, box1, box2, aria) {
    return svgShell(
      '<polygon points="62,108 214,108 124,26" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<text x="138" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">' + esc(lC) + '</text>' +
      '<text x="79" y="61" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">' + esc(lB) + '</text>' +
      '<text x="178" y="61" text-anchor="start" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">' + esc(lA) + '</text>' +
      (angA ? '<text x="82" y="102" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">' + esc(angA) + '</text>' : '') +
      (angB ? '<text x="190" y="102" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#7C3AED">' + esc(angB) + '</text>' : '') +
      (angC ? '<text x="124" y="47" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#059669">' + esc(angC) + '</text>' : '') +
      '<rect x="248" y="34" width="152" height="72" rx="10" fill="#FFFFFF" stroke="#3B82F6" stroke-width="1.6"/>' +
      '<text x="324" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1E3A8A">' + esc(box1) + '</text>' +
      '<text x="324" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(box2) + '</text>',
      aria
    );
  }

  function svgTriInscrito(rLbl, angLbl, ladoLbl, box1, box2, aria) {
    return svgShell(
      '<circle cx="128" cy="72" r="50" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
      '<polygon points="82,92 174,92 128,22" fill="#ECFDF5" stroke="#059669" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="128" cy="72" r="3.4" fill="#1D4ED8"/>' +
      '<line x1="128" y1="72" x2="174" y2="92" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="4 2"/>' +
      '<text x="155" y="75" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1D4ED8">' + esc(rLbl) + '</text>' +
      '<text x="128" y="42" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">' + esc(angLbl) + '</text>' +
      '<text x="128" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#047857">' + esc(ladoLbl) + '</text>' +
      '<rect x="218" y="34" width="180" height="72" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>' +
      '<text x="308" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#047857">' + esc(box1) + '</text>' +
      '<text x="308" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(box2) + '</text>',
      aria
    );
  }

  function svgPosDuasCirc(mode, dLbl, r1Lbl, r2Lbl, aria) {
    var cx2 = mode === 'ext' ? 210 : (mode === 'tang_ext' ? 178 : (mode === 'sec' ? 150 : (mode === 'tang_int' ? 124 : 102)));
    var r1 = 44;
    var r2 = 24;
    return svgShell(
      '<circle cx="110" cy="72" r="' + r1 + '" fill="#EFF6FF" fill-opacity="0.55" stroke="#1D4ED8" stroke-width="2.2"/>' +
      '<circle cx="' + cx2 + '" cy="72" r="' + r2 + '" fill="#FFFBEB" fill-opacity="0.7" stroke="#D97706" stroke-width="2.2"/>' +
      '<circle cx="110" cy="72" r="3.2" fill="#1D4ED8"/>' +
      '<circle cx="' + cx2 + '" cy="72" r="3.2" fill="#D97706"/>' +
      '<line x1="110" y1="72" x2="' + cx2 + '" y2="72" stroke="#0F172A" stroke-width="1.6" stroke-dasharray="3 2"/>' +
      '<rect x="258" y="28" width="142" height="82" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6"/>' +
      '<text x="329" y="53" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1E3A8A">' + esc(r1Lbl) + '</text>' +
      '<text x="329" y="73" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#B45309">' + esc(r2Lbl) + '</text>' +
      '<text x="329" y="95" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#DC2626">' + esc(dLbl) + '</text>',
      aria
    );
  }

  function svgTangente90(rLbl, dLbl, tLbl, aria) {
    return svgShell(
      '<circle cx="116" cy="74" r="42" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
      '<circle cx="116" cy="74" r="3.4" fill="#0F172A"/>' +
      '<line x1="116" y1="74" x2="116" y2="32" stroke="#059669" stroke-width="2.2"/>' +
      '<line x1="116" y1="32" x2="236" y2="32" stroke="#DC2626" stroke-width="2.5"/>' +
      '<line x1="116" y1="74" x2="236" y2="32" stroke="#7C3AED" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="116" y="32" width="10" height="10" fill="none" stroke="#0F172A" stroke-width="1.5"/>' +
      '<circle cx="236" cy="32" r="4.5" fill="#DC2626"/>' +
      '<text x="108" y="56" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#047857">' + esc(rLbl) + '</text>' +
      '<text x="176" y="25" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#DC2626">' + esc(tLbl) + '</text>' +
      '<text x="184" y="66" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#6D28D9">' + esc(dLbl) + '</text>' +
      '<text x="108" y="88" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0F172A">O</text>' +
      '<text x="243" y="36" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#DC2626">P</text>' +
      '<rect x="272" y="38" width="128" height="64" rx="10" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.6"/>' +
      '<text x="336" y="63" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#B91C1C">OT ⊥ PT (90°)</text>' +
      '<text x="336" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">d² = R² + PT²</text>',
      aria
    );
  }

  function svgPoligono(n, rLbl, lLbl, aLbl, tag, aria) {
    var pts = '';
    var cx = 128, cy = 72, R = 48;
    var i, ang, x, y;
    for (i = 0; i < n; i++) {
      ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      x = (cx + R * Math.cos(ang)).toFixed(1);
      y = (cy + R * Math.sin(ang)).toFixed(1);
      pts += x + ',' + y + ' ';
    }
    return svgShell(
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="2"/>' +
      '<polygon points="' + pts.trim() + '" fill="#EFF6FF" stroke="#059669" stroke-width="2.4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.4" fill="#0F172A"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - R) + '" stroke="#7C3AED" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<rect x="218" y="26" width="180" height="88" rx="10" fill="#FFFFFF" stroke="#10B981" stroke-width="1.6"/>' +
      '<text x="308" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#047857">' + esc(tag) + '</text>' +
      '<text x="308" y="69" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1D4ED8">' + esc(rLbl) + '</text>' +
      '<text x="308" y="88" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0F172A">' + esc(lLbl) + '</text>' +
      '<text x="308" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#6D28D9">' + esc(aLbl) + '</text>',
      aria
    );
  }

  function svgSetorCoroa(mode, lbl1, lbl2, box1, box2, aria) {
    if (mode === 'coroa') {
      return svgShell(
        '<circle cx="122" cy="72" r="48" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="122" cy="72" r="24" fill="#F8FAFC" stroke="#DC2626" stroke-width="2"/>' +
        '<circle cx="122" cy="72" r="3" fill="#0F172A"/>' +
        '<line x1="122" y1="72" x2="170" y2="72" stroke="#1D4ED8" stroke-width="2"/>' +
        '<line x1="122" y1="72" x2="122" y2="48" stroke="#DC2626" stroke-width="2"/>' +
        '<text x="148" y="66" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1E3A8A">' + esc(lbl1) + '</text>' +
        '<text x="115" y="61" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#B91C1C">' + esc(lbl2) + '</text>' +
        '<rect x="218" y="34" width="180" height="72" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
        '<text x="308" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1E3A8A">' + esc(box1) + '</text>' +
        '<text x="308" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(box2) + '</text>',
        aria
      );
    }
    return svgShell(
      '<circle cx="122" cy="72" r="46" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<path d="M 122 72 L 168 72 A 46 46 0 0 0 145 32 Z" fill="#FDE68A" stroke="#D97706" stroke-width="2.4"/>' +
      '<circle cx="122" cy="72" r="3" fill="#0F172A"/>' +
      '<text x="145" y="86" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#0F172A">' + esc(lbl1) + '</text>' +
      '<text x="136" y="62" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#B45309">' + esc(lbl2) + '</text>' +
      '<rect x="218" y="34" width="180" height="72" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.6"/>' +
      '<text x="308" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#B45309">' + esc(box1) + '</text>' +
      '<text x="308" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(box2) + '</text>',
      aria
    );
  }

  function svgAngCirc(mode, lbl1, lbl2, box1, box2, aria) {
    var fig = '';
    if (mode === 'central_inscrito') {
      fig = '<circle cx="122" cy="72" r="46" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
        '<path d="M 88 103 L 122 72 L 156 103" fill="none" stroke="#DC2626" stroke-width="2.2"/>' +
        '<path d="M 88 103 L 122 26 L 156 103" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="122" cy="72" r="3" fill="#DC2626"/>' +
        '<text x="122" y="92" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">' + esc(lbl1) + '</text>' +
        '<text x="122" y="49" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1D4ED8">' + esc(lbl2) + '</text>';
    } else if (mode === 'exc_int') {
      fig = '<circle cx="122" cy="72" r="46" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
        '<line x1="82" y1="48" x2="162" y2="96" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="82" y1="96" x2="162" y2="48" stroke="#7C3AED" stroke-width="2.2"/>' +
        '<text x="122" y="21" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#047857">' + esc(lbl1) + '</text>' +
        '<text x="122" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#B45309">' + esc(lbl2) + '</text>';
    } else {
      fig = '<circle cx="104" cy="72" r="42" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
        '<line x1="208" y1="72" x2="72" y2="44" stroke="#DC2626" stroke-width="2"/>' +
        '<line x1="208" y1="72" x2="72" y2="100" stroke="#DC2626" stroke-width="2"/>' +
        '<circle cx="208" cy="72" r="3.5" fill="#DC2626"/>' +
        '<text x="58" y="75" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#047857">' + esc(lbl1) + '</text>' +
        '<text x="150" y="75" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#B45309">' + esc(lbl2) + '</text>';
    }
    return svgShell(
      fig +
      '<rect x="224" y="34" width="174" height="72" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
      '<text x="311" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1E3A8A">' + esc(box1) + '</text>' +
      '<text x="311" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(box2) + '</text>',
      aria
    );
  }

  function svgRelMetrica(mode, l1, l2, l3, l4, box1, box2, aria) {
    var fig = '';
    if (mode === 'cordas') {
      fig = '<circle cx="118" cy="72" r="46" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
        '<line x1="74" y1="62" x2="162" y2="84" stroke="#1D4ED8" stroke-width="2.3"/>' +
        '<line x1="100" y1="30" x2="136" y2="114" stroke="#DC2626" stroke-width="2.3"/>' +
        '<circle cx="118" cy="73" r="3.4" fill="#0F172A"/>' +
        '<text x="95" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1D4ED8">' + esc(l1) + '</text>' +
        '<text x="142" y="75" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1D4ED8">' + esc(l2) + '</text>' +
        '<text x="115" y="50" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">' + esc(l3) + '</text>' +
        '<text x="122" y="102" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">' + esc(l4) + '</text>';
    } else if (mode === 'sec_tan') {
      fig = '<circle cx="102" cy="74" r="40" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
        '<line x1="202" y1="90" x2="102" y2="34" stroke="#059669" stroke-width="2.4"/>' +
        '<line x1="202" y1="90" x2="64" y2="90" stroke="#1D4ED8" stroke-width="2.4"/>' +
        '<circle cx="202" cy="90" r="3.5" fill="#DC2626"/>' +
        '<text x="158" y="56" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#047857">' + esc(l1) + '</text>' +
        '<text x="172" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1D4ED8">' + esc(l2) + '</text>' +
        '<text x="104" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#1D4ED8">' + esc(l3) + '</text>';
    } else {
      fig = '<circle cx="102" cy="72" r="40" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
        '<line x1="204" y1="72" x2="72" y2="48" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="204" y1="72" x2="72" y2="96" stroke="#DC2626" stroke-width="2.2"/>' +
        '<circle cx="204" cy="72" r="3.5" fill="#0F172A"/>' +
        '<text x="172" y="58" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#1D4ED8">' + esc(l1) + '</text>' +
        '<text x="106" y="45" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#1D4ED8">' + esc(l2) + '</text>' +
        '<text x="172" y="96" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#DC2626">' + esc(l3) + '</text>' +
        '<text x="106" y="108" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#DC2626">' + esc(l4) + '</text>';
    }
    return svgShell(
      fig +
      '<rect x="224" y="34" width="174" height="72" rx="10" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.6"/>' +
      '<text x="311" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#6D28D9">' + esc(box1) + '</text>' +
      '<text x="311" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(box2) + '</text>',
      aria
    );
  }

  function svgBarras(labels, vals, yBase, titulo, aria) {
    var base = 112;
    var maxH = 74;
    var maxV = Math.max.apply(null, vals);
    var out = '<text x="210" y="22" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">' + esc(titulo) + '</text>' +
      '<line x1="62" y1="30" x2="62" y2="' + base + '" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="62" y1="' + base + '" x2="366" y2="' + base + '" stroke="#334155" stroke-width="1.8"/>' +
      '<text x="56" y="' + (base + 4) + '" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="' + (yBase > 0 ? '#DC2626' : '#334155') + '">' + esc(yBase) + '</text>';
    var n = vals.length;
    var step = 280 / n;
    var cores = ['#2563EB', '#059669', '#D97706', '#7C3AED'];
    var i, h, x, y;
    for (i = 0; i < n; i++) {
      h = Math.max(4, Math.round(((vals[i] - yBase) / (maxV - yBase || 1)) * maxH));
      x = Math.round(78 + i * step);
      y = base - h;
      out += '<rect x="' + x + '" y="' + y + '" width="' + Math.min(48, Math.round(step * 0.62)) + '" height="' + h + '" rx="4" fill="' + cores[i % 4] + '"/>' +
        '<text x="' + (x + Math.min(48, Math.round(step * 0.62)) / 2) + '" y="' + (y - 5) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#0F172A">' + esc(vals[i]) + '</text>' +
        '<text x="' + (x + Math.min(48, Math.round(step * 0.62)) / 2) + '" y="' + (base + 14) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#334155">' + esc(labels[i]) + '</text>';
    }
    return svgShell(out, aria);
  }

  function svgPizza(p1, p2, p3, l1, l2, l3, aria) {
    return svgShell(
      '<circle cx="118" cy="72" r="44" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>' +
      '<path d="M 118 72 L 118 28 A 44 44 0 0 1 159 88 Z" fill="#2563EB" stroke="#fff" stroke-width="2"/>' +
      '<path d="M 118 72 L 159 88 A 44 44 0 0 1 82 96 Z" fill="#10B981" stroke="#fff" stroke-width="2"/>' +
      '<path d="M 118 72 L 82 96 A 44 44 0 0 1 118 28 Z" fill="#F59E0B" stroke="#fff" stroke-width="2"/>' +
      '<rect x="208" y="30" width="190" height="84" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<rect x="222" y="45" width="12" height="12" rx="3" fill="#2563EB"/><text x="242" y="55" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0F172A">' + esc(l1 + ': ' + p1 + '%') + '</text>' +
      '<rect x="222" y="67" width="12" height="12" rx="3" fill="#10B981"/><text x="242" y="77" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0F172A">' + esc(l2 + ': ' + p2 + '%') + '</text>' +
      '<rect x="222" y="89" width="12" height="12" rx="3" fill="#F59E0B"/><text x="242" y="99" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0F172A">' + esc(l3 + ': ' + p3 + '%') + '</text>',
      aria
    );
  }

  // =========================================================================
  // 63. 9ef-l06-mod-119-120 — Revisão – Função polinomial do 2º grau (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l06-mod-119-120'] = {
    titulo: 'Revisão – Função polinomial do 2º grau',
    referencia: 'Livro 6 • Grupo 7 • Módulos 119 e 120',
    moduloAnterior: 'Ponto de máximo e ponto de mínimo da parábola',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 117 e 118',
      titulo: 'O Essencial: Ponto de Máximo e Mínimo da Parábola',
      mapaSvg: svgMapa(
        'Extremos', 'V(xv ; yv)',
        'Mapa mental dos Módulos 117 e 118: Ponto de máximo e de mínimo da parábola',
        ['Sinal de a', 'a > 0 → mínimo', 'a < 0 → máximo'],
        ['Abscissa xv', 'Onde ocorre o extremo', 'xv = −b / (2a)'],
        ['Ordenada yv', 'Valor máx. ou mín.', 'yv = −Δ/(4a) = f(xv)'],
        ['Modelos Reais', 'Área, lucro e altura', 'P = 12 → 3 × 3 = 9 m²']
      ),
      pontos: [
        '<strong>Concavidade decide o extremo:</strong> se <code>a &gt; 0</code> o vértice é <strong>mínimo</strong>; se <code>a &lt; 0</code> o vértice é <strong>máximo</strong>.',
        '<strong>Não confunda x<sub>v</sub> e y<sub>v</sub>:</strong> <code>x<sub>v</sub></code> indica <em>onde/quando</em> ocorre; <code>y<sub>v</sub></code> indica o <em>valor máximo ou mínimo</em> atingido.',
        '<strong>Otimização clássica:</strong> com perímetro fixo, a maior área retangular ocorre quando os lados formam um quadrado (<code>L = P/4</code>).'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 30,
        q: 'Quando o coeficiente <strong>a</strong> de uma função quadrática é <strong>negativo (a &lt; 0)</strong>, o vértice V da parábola é um ponto de:',
        alts: ['Máximo', 'Mínimo', 'Origem', 'Intersecção com o eixo x'], correta: 0,
        res: 'Com a < 0 a concavidade é voltada para baixo, logo o vértice é o ponto mais alto (máximo).' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 30,
        q: 'Em um problema de lançamento parabólico <strong>h(t) = −at² + bt + c</strong>, qual grandeza representa a <strong>altura máxima</strong> atingida?',
        alts: ['O coeficiente c', 'A abscissa t<sub>v</sub>', 'A ordenada h<sub>v</sub>', 'O discriminante Δ'], correta: 2,
        res: 'tᵥ indica o instante em que o topo ocorre; hᵥ = h(tᵥ) é a altura máxima atingida.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 30,
        q: 'Para calcular o <strong>valor mínimo</strong> de uma função de custo com <strong>a &gt; 0</strong>, qual coordenada do vértice deve ser determinada?',
        alts: ['Apenas a raiz x<sub>1</sub>', 'A ordenada y<sub>v</sub> = −Δ/(4a)', 'A abscissa x<sub>v</sub> = −b/(2a)', 'A soma das raízes'], correta: 1,
        res: 'O menor valor assumido pela função (menor custo) é sempre a ordenada yᵥ do vértice.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 30,
        q: 'Qual fórmula calcula corretamente a <strong>abscissa do vértice</strong> de <strong>y = ax² + bx + c</strong>?',
        alts: ['−b / (2a)', '−Δ / (4a)', 'b / (2a)', 'c / a'], correta: 0,
        res: 'A abscissa do vértice é xᵥ = −b / (2a), que também é a média aritmética das raízes.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 30,
        q: 'Um canteiro retangular tem perímetro fixo de <strong>12 m</strong>. Qual é a <strong>área máxima</strong> possível?',
        svg: svgCardBox('OTIMIZAÇÃO CLÁSSICA', 'A(x) = x(6 − x) = −x² + 6x', 'Semiperímetro: x + y = 6 m', '#059669', '#ECFDF5', 'Canteiro retangular de perímetro 12 metros'),
        alts: ['6 m²', '8 m²', '12 m²', '9 m²'], correta: 3,
        res: 'xᵥ = −6 / (2·(−1)) = 3 m; outro lado = 6 − 3 = 3 m. Área máxima: 3 × 3 = 9 m².' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 60,
        q: 'Uma empresa modela seu custo diário por uma parábola com <strong>a &gt; 0</strong>. É correto afirmar que essa função possui:',
        alts: ['Apenas valor máximo', 'Apenas valor mínimo', 'Valor máximo e mínimo finitos', 'Nenhum ponto extremo'], correta: 1,
        res: 'Com concavidade para cima (a > 0), a parábola cresce indefinidamente e tem apenas valor mínimo em yᵥ.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 60,
        q: 'A trajetória de uma bola é <strong>h(t) = −t² + 6t</strong> (t em segundos, h em metros). Qual é a <strong>altura máxima</strong>?',
        alts: ['3 m', '6 m', '9 m', '12 m'], correta: 2,
        res: 'tᵥ = −6 / (−2) = 3 s. Substituindo: h(3) = −9 + 18 = 9 m.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 117–118', tempo: 60,
        q: 'Qual é o <strong>valor mínimo</strong> da função <strong>f(x) = x² − 4x + 7</strong>?',
        alts: ['2', '−3', '7', '3'], correta: 3,
        res: 'xᵥ = 4 / 2 = 2. Logo, f(2) = 4 − 8 + 7 = 3.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 30,
        q: 'Em <strong>y = ax² + bx + c</strong>, qual ponto marca sempre a <strong>intersecção com o eixo y</strong>?',
        alts: ['(0 ; c)', '(c ; 0)', '(0 ; b)', '(−b ; 0)'], correta: 0,
        res: 'Fazendo x = 0 em y = ax² + bx + c, obtemos y = c, ou seja, o ponto (0 ; c).' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 30,
        q: 'Se uma parábola <strong>não toca</strong> o eixo x em nenhum ponto, o que podemos garantir sobre o discriminante <strong>Δ</strong>?',
        alts: ['Δ &gt; 0', 'Δ = 0', 'Δ &lt; 0', 'Δ = c'], correta: 2,
        res: 'Sem raízes reais (não cruza nem tangencia o eixo x), o discriminante é estritamente negativo (Δ < 0).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 30,
        q: 'Para ler o gráfico de uma parábola de forma rápida, qual sequência identifica <strong>sinal de a</strong> e <strong>valor de c</strong>?',
        alts: ['Concavidade (a) e corte no eixo y (c)', 'Zeros (a) e vértice (c)', 'Eixo de simetria (a) e Δ (c)', 'Corte em x (a) e concavidade (c)'], correta: 0,
        res: 'A abertura (cima/baixo) revela o sinal de a, e o ponto onde a curva corta o eixo y revela c.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 30,
        q: 'Quando uma parábola apenas <strong>tangencia</strong> o eixo x em um único ponto, temos:',
        alts: ['Δ &gt; 0 (duas raízes distintas)', 'Δ = 0 (uma raiz real dupla)', 'Δ &lt; 0 (nenhuma raiz real)', 'a = 0 (reta horizontal)'], correta: 1,
        res: 'Tocar o eixo x em um único ponto significa raiz dupla: Δ = 0 e o vértice está sobre o eixo x.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 30,
        q: 'A parábola <strong>y = x² − 2x − 3</strong> corta o eixo y em qual ponto?',
        alts: ['(0 ; 2)', '(−3 ; 0)', '(0 ; 3)', '(0 ; −3)'], correta: 3,
        res: 'O termo independente é c = −3, portanto o corte no eixo y ocorre em (0 ; −3).' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 30,
        q: 'Qual é a <strong>abscissa do vértice</strong> de uma parábola que tem zeros em <strong>−1</strong> e <strong>3</strong>?',
        svg: svgParabola('down', '(−1;0)', '(3;0)', '(0;3)', 'V(xv; yv)', 'a < 0 e c = 3', 'Simetria pelas raízes', 'Parábola com concavidade para baixo, raízes −1 e 3 e corte em y = 3'),
        alts: ['x<sub>v</sub> = 2', 'x<sub>v</sub> = 1', 'x<sub>v</sub> = −2', 'x<sub>v</sub> = 0'], correta: 1,
        res: 'Pela simetria da parábola, xᵥ é a média das raízes: (−1 + 3) / 2 = 2 / 2 = 1.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 60,
        q: 'Se uma função quadrática tem <strong>a &lt; 0</strong> e <strong>y<sub>v</sub> = 4</strong>, qual é o seu <strong>conjunto imagem</strong>?',
        alts: ['{y ∈ ℝ | y ≥ 4}', 'ℝ', '{y ∈ ℝ | y &gt; 4}', '{y ∈ ℝ | y ≤ 4}'], correta: 3,
        res: 'Como a < 0, o vértice é o ponto máximo (yᵥ = 4); todos os outros pontos ficam abaixo ou na altura 4.' },
      { id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 60,
        q: 'Quais são os <strong>zeros</strong> da função <strong>y = x² − 2x − 3</strong>?',
        alts: ['−1 e 3', '1 e −3', '1 e 3', '−1 e −3'], correta: 0,
        res: 'Δ = (−2)² − 4·1·(−3) = 4 + 12 = 16. x = (2 ± 4)/2 → raízes −1 e 3.' },
      { id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 60,
        q: 'Em uma parábola com <strong>a &gt; 0</strong> e duas raízes opostas (ex.: −2 e +2), o valor de <strong>b</strong> é obrigatoriamente:',
        alts: ['Positivo', 'Negativo', 'Zero (b = 0)', 'Igual a c'], correta: 2,
        res: 'A média das raízes é xᵥ = (−2 + 2)/2 = 0. Como xᵥ = −b/(2a) = 0, temos b = 0.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 60,
        q: 'Para a parábola <strong>y = −x² + 2x + 3</strong>, quais são as coordenadas do vértice <strong>V</strong>?',
        alts: ['V(−1 ; 4)', 'V(1 ; 3)', 'V(2 ; 3)', 'V(1 ; 4)'], correta: 3,
        res: 'xᵥ = −2 / (2·(−1)) = 1. yᵥ = −(1)² + 2·1 + 3 = −1 + 2 + 3 = 4. Logo V(1 ; 4).' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 90,
        q: 'Uma parábola passa por <strong>(−1 ; 0)</strong>, <strong>(3 ; 0)</strong> e <strong>(0 ; 3)</strong>. Qual é a sua lei de formação?',
        svg: svgParabola('down', '(−1;0)', '(3;0)', '(0;3)', 'V(1;4)', 'y = ax² + bx + c', 'Descubra a, b e c', 'Esboço de parábola passando por (−1,0), (3,0) e (0,3)'),
        alts: ['y = x² − 2x + 3', 'y = −x² + 2x + 3', 'y = −x² − 2x + 3', 'y = −x² + x + 3'], correta: 1,
        res: 'y = a(x + 1)(x − 3). Usando (0 ; 3): 3 = a·1·(−3) → a = −1. Expandindo: y = −(x² − 2x − 3) = −x² + 2x + 3.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 119–120', tempo: 90,
        q: 'Qual é o valor de <strong>m</strong> para que <strong>y = x² − 6x + m</strong> tangencie o eixo x (<strong>Δ = 0</strong>)?',
        alts: ['m = 3', 'm = 6', 'm = 9', 'm = 12'], correta: 2,
        res: 'Δ = (−6)² − 4·1·m = 0 → 36 − 4m = 0 → m = 9.' }
    ]
  };

  // =========================================================================
  // 64. 9ef-l07-mod-121-123 — Inequações do 1º grau (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-121-123'] = {
    titulo: 'Inequações do 1º grau – Estudo do sinal de uma função polinomial do 1º grau',
    referencia: 'Livro 7 • Grupo 8 • Módulos 121 a 123',
    moduloAnterior: '',
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 30,
        q: 'Ao multiplicar ou dividir os dois membros de uma inequação por um <strong>número negativo</strong>, o que acontece com o sinal da desigualdade?',
        alts: ['Inverte-se (&gt; vira &lt;; ≥ vira ≤)', 'Permanece igual', 'Torna-se sinal de igual (=)', 'Anula o conjunto solução'], correta: 0,
        res: 'Regra fundamental da desigualdade: multiplicar ou dividir por número negativo inverte o sentido da desigualdade.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 30,
        q: 'Na representação na reta real, uma <strong>bolinha aberta (○)</strong> indica que a raiz:',
        alts: ['Faz parte da solução (≥ ou ≤)', 'Não faz parte da solução (&gt; ou &lt;)', 'É sempre zero', 'É um número negativo'], correta: 1,
        res: 'Símbolos estritos (> ou <) excluem a raiz, usando bolinha aberta (○).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 30,
        q: 'No estudo do sinal da função afim <strong>y = ax + b</strong>, qual sinal a função assume para valores de x <strong>à direita da raiz</strong>?',
        svg: svgSinalReta(true, 'x₀', true, '−', '+', '', 'Estudo do sinal da função afim crescente'),
        alts: ['Sempre negativo', 'Sempre positivo', 'O sinal contrário de a', 'O mesmo sinal de a'], correta: 3,
        res: 'Regra prática (ma/ca): à direita da raiz é o mesmo sinal de a; à esquerda, o contrário de a.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 30,
        q: 'Resolver um <strong>sistema de inequações</strong> do 1º grau significa encontrar qual operação entre os conjuntos solução?',
        alts: ['Intersecção (∩)', 'União (∪)', 'Subtração (−)', 'Média aritmética'], correta: 0,
        res: 'O valor de x precisa satisfazer todas as inequações simultaneamente: buscamos a intersecção (∩).' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 30,
        q: 'Qual é o conjunto solução em ℝ da inequação <strong>2x − 4 &gt; 0</strong>?',
        alts: ['x &lt; 2', 'x ≥ 2', 'x &gt; 2', 'x &gt; −2'], correta: 2,
        res: '2x − 4 > 0 → 2x > 4 → x > 2.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 30,
        q: 'Qual é a <strong>raiz</strong> da função <strong>y = −2x + 6</strong>?',
        alts: ['x = −3', 'x = 2', 'x = 6', 'x = 3'], correta: 3,
        res: 'Fazendo y = 0: −2x + 6 = 0 → −2x = −6 → x = 3.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 60,
        q: 'Observe o estudo do sinal de uma reta <strong>decrescente</strong> com raiz em <strong>3</strong> e bolinha fechada. Qual inequação corresponde ao trecho destacado?',
        svg: svgSinalReta(false, '3', false, '+', '−', 'left', 'Reta decrescente com solução à esquerda e bolinha fechada em 3'),
        alts: ['−2x + 6 ≥ 0', '−2x + 6 &lt; 0', '2x − 6 ≥ 0', '−2x + 6 &gt; 0'], correta: 0,
        res: 'O trecho destacado é onde y ≥ 0 (positivo com bolinha fechada), ou seja, x ≤ 3, que vem de −2x + 6 ≥ 0.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 60,
        q: 'Se uma reta <strong>y = ax + b</strong> fica totalmente <strong>acima do eixo x</strong> para qualquer x real, então necessariamente:',
        alts: ['a &gt; 0 e b = 0', 'a = 0 e b &lt; 0', 'a &lt; 0 e b &gt; 0', 'a = 0 e b &gt; 0'], correta: 3,
        res: 'Uma função do 1º grau com a ≠ 0 sempre cruza o eixo x. Para ficar sempre acima, precisa ser constante (a = 0) com b > 0.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 60,
        q: 'Qual é a solução em ℝ da inequação simultânea <strong>2 &lt; x + 1 ≤ 6</strong>?',
        alts: ['1 ≤ x &lt; 5', '2 &lt; x ≤ 5', '1 &lt; x ≤ 5', '3 &lt; x ≤ 7'], correta: 2,
        res: 'Subtraindo 1 em todos os membros: 2 − 1 < x ≤ 6 − 1 → 1 < x ≤ 5.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 60,
        q: 'O lucro de um produto é <strong>L(x) = 15x − 300</strong>. A partir de quantas unidades inteiras o lucro passa a ser <strong>positivo (L &gt; 0)</strong>?',
        alts: ['20 unidades', '21 unidades', '19 unidades', '25 unidades'], correta: 1,
        res: '15x − 300 > 0 → x > 20. Como x = 20 dá lucro zero, o primeiro inteiro com lucro positivo é 21 unidades.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 90,
        q: 'Resolvendo <strong>−3x + 9 &gt; 0</strong> e <strong>x + 2 ≥ 1</strong> ao mesmo tempo, quantos <strong>números inteiros</strong> pertencem à solução?',
        alts: ['3 inteiros', '4 inteiros', '5 inteiros', '6 inteiros'], correta: 1,
        res: '−3x > −9 → x < 3. E x ≥ −1. Intersecção: −1 ≤ x < 3 → inteiros: −1, 0, 1 e 2 (4 inteiros).' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 121–123', tempo: 90,
        q: 'Determine o conjunto solução de <strong>(x − 1)/2 − x ≥ 1</strong> em ℝ.',
        alts: ['x ≥ −3', 'x ≤ 3', 'x ≤ −3', 'x &lt; −3'], correta: 2,
        res: 'Multiplicando por 2: x − 1 − 2x ≥ 2 → −x ≥ 3 → multiplicando por (−1): x ≤ −3.' }
    ]
  };

  // =========================================================================
  // 65. 9ef-l07-mod-124-126 — Inequações do 2º grau (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-124-126'] = {
    titulo: 'Inequações do 2º grau – Estudo do sinal de uma função polinomial do 2º grau',
    referencia: 'Livro 7 • Grupo 8 • Módulos 124 a 126',
    moduloAnterior: 'Inequações do 1º grau – Estudo do sinal de uma função polinomial do 1º grau',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 121 a 123',
      titulo: 'O Essencial: Inequações e Sinal da Função Afim',
      mapaSvg: svgMapa(
        '1º Grau', 'ax + b ≷ 0',
        'Mapa mental dos Módulos 121 a 123: Inequações do 1º grau e estudo do sinal',
        ['Regra de Ouro', 'Multiplicou por (−1)?', 'Inverte o sinal!'],
        ['Bolinhas', '> ou < → aberta (○)', '≥ ou ≤ → fechada (●)'],
        ['Sinal da Reta', 'Direita: mesmo de a', 'Esquerda: contrário'],
        ['Sistemas', 'Simultâneas', 'Intersecção (∩)']
      ),
      pontos: [
        '<strong>Cuidado ao isolar x:</strong> dividir ou multiplicar por número negativo <strong>inverte</strong> o sentido da desigualdade.',
        '<strong>Regra prática da reta:</strong> à direita da raiz <code>x<sub>0</sub> = −b/a</code> vale o mesmo sinal de <code>a</code>; à esquerda, o contrário.',
        '<strong>Sistemas:</strong> a solução final é sempre a <strong>intersecção (∩)</strong> dos intervalos.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 30,
        q: 'Em uma inequação do 1º grau, ao multiplicar os dois lados por <strong>−1</strong>, o sinal <strong>≤</strong> transforma-se em:',
        alts: ['&lt;', '≥', '&gt;', '='], correta: 1,
        res: 'A inversão do sinal ≤ é ≥ (mantendo a inclusão da igualdade).' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 30,
        q: 'Em uma função afim <strong>y = ax + b</strong> com <strong>a &lt; 0</strong>, a reta é:',
        alts: ['Crescente', 'Constante', 'Vertical', 'Decrescente'], correta: 3,
        res: 'Coeficiente angular negativo (a < 0) significa reta decrescente.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 30,
        q: 'Para qual sinal de desigualdade usamos <strong>bolinha fechada (●)</strong> na reta real?',
        alts: ['≥ ou ≤', '&gt; ou &lt;', 'Apenas &gt;', 'Apenas ≠'], correta: 0,
        res: 'Os símbolos ≥ e ≤ incluem a raiz na solução, representados por bolinha fechada (●).' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 30,
        q: 'Na função <strong>y = ax + b</strong>, o sinal <strong>à esquerda da raiz</strong> é sempre:',
        alts: ['Sempre positivo', 'O mesmo sinal de a', 'O sinal contrário de a', 'Igual a zero'], correta: 2,
        res: 'À direita da raiz o sinal é o mesmo de a; à esquerda é o sinal contrário de a.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 30,
        q: 'Qual é o conjunto solução de <strong>−x + 3 &lt; 0</strong>?',
        alts: ['x &lt; 3', 'x &gt; 3', 'x ≤ 3', 'x &gt; −3'], correta: 1,
        res: '−x < −3 → multiplicando por (−1), inverte o sinal: x > 3.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 60,
        q: 'Um sistema exige <strong>x &gt; 2</strong> e <strong>x ≤ 5</strong>. Qual intervalo representa corretamente a solução?',
        alts: ['[2 ; 5]', '[2 ; 5[', ']2 ; 5[', ']2 ; 5]'], correta: 3,
        res: 'x > 2 exclui o 2 (colchete aberto ]2) e x ≤ 5 inclui o 5 (colchete fechado 5]).' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 60,
        q: 'Para quais valores de x a função <strong>y = 3x + 3</strong> é <strong>menor ou igual a zero</strong>?',
        alts: ['x ≤ −1', 'x ≥ −1', 'x ≤ 1', 'x &lt; −1'], correta: 0,
        res: '3x + 3 ≤ 0 → 3x ≤ −3 → x ≤ −1.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 121–123', tempo: 60,
        q: 'Qual é o menor número inteiro que satisfaz <strong>4x − 10 &gt; 2</strong>?',
        alts: ['2', '3', '4', '5'], correta: 2,
        res: '4x > 12 → x > 3. Como 3 não está incluído, o menor inteiro é 4.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 30,
        q: 'Em uma função do 2º grau com <strong>Δ &gt; 0</strong> (duas raízes reais distintas), qual sinal aparece <strong>entre as raízes</strong>?',
        svg: svgIntervalo('x₁', 'x₂', '+', '−', '+', true, 'Exemplo para a > 0 e Δ > 0', 'Esquema de sinais de parábola com a maior que zero e duas raízes'),
        alts: ['Sempre positivo', 'Sempre negativo', 'O mesmo sinal de a', 'O sinal contrário de a'], correta: 3,
        res: 'Com duas raízes reais: mesmo sinal de a fora das raízes e sinal contrário de a entre as raízes.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 30,
        q: 'Em uma inequação-quociente <strong>f(x)/g(x) ≥ 0</strong>, a raiz do <strong>denominador g(x)</strong> deve ter:',
        alts: ['Bolinha fechada (●)', 'Bolinha sempre aberta (○)', 'Sinal invertido', 'Valor igual a zero'], correta: 1,
        res: 'Não existe divisão por zero em ℝ; por isso a raiz do denominador é sempre proibida (bolinha aberta).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 30,
        q: 'Para existir em ℝ a função <strong>√(f(x))</strong>, qual condição deve ser satisfeita?',
        alts: ['f(x) &gt; 0', 'f(x) ≥ 0', 'f(x) ≤ 0', 'f(x) ≠ 0'], correta: 1,
        res: 'Raiz quadrada de índice par exige radicando não negativo: f(x) ≥ 0.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 30,
        q: 'Qual é o conjunto solução de <strong>x² + 4 &lt; 0</strong> em ℝ?',
        alts: ['S = ℝ', 'S = {−2, 2}', 'S = ∅', 'S = ℝ − {0}'], correta: 2,
        res: 'Como x² ≥ 0 para todo x real, x² + 4 ≥ 4 > 0 sempre. Nunca fica negativo → S = ∅.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 30,
        q: 'Qual é o conjunto solução de <strong>x² + 2 &gt; 0</strong> em ℝ?',
        alts: ['S = ℝ', 'S = ∅', 'x &gt; 2', 'x &lt; −2'], correta: 0,
        res: 'Δ < 0 e a = 1 > 0: a parábola está inteiramente acima do eixo x, logo y > 0 para todo x ∈ ℝ.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 30,
        q: 'Quantos <strong>números inteiros</strong> satisfazem <strong>x² − 5x + 6 ≤ 0</strong>?',
        svg: svgIntervalo('2', '3', '+', '−', '+', false, 'y ≤ 0 → entre 2 e 3 (inclusive)', 'Estudo do sinal de x ao quadrado menos 5x mais 6'),
        alts: ['Nenhum', '1 inteiro', '3 inteiros', '2 inteiros (2 e 3)'], correta: 3,
        res: 'As raízes são 2 e 3 e a > 0, logo y ≤ 0 em [2 ; 3]. Os inteiros nesse intervalo são 2 e 3 (2 números).' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 60,
        q: 'Sobre a inequação <strong>(x − 2)² &gt; 0</strong> em ℝ, qual é o conjunto solução?',
        alts: ['S = ℝ', 'S = ℝ − {2}', 'S = {2}', 'S = ∅'], correta: 1,
        res: 'O quadrado é sempre ≥ 0; só zera quando x = 2. Como pede estritamente > 0, excluímos o 2: ℝ − {2}.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 60,
        q: 'Uma parábola com <strong>a &lt; 0</strong> e <strong>Δ &lt; 0</strong> é:',
        alts: ['Sempre positiva para todo x', 'Positiva entre as raízes', 'Sempre negativa para todo x', 'Nula em um único ponto'], correta: 2,
        res: 'Sem raízes reais (Δ < 0) e voltada para baixo (a < 0), toda a curva fica abaixo do eixo x.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 60,
        q: 'Qual é o conjunto solução em ℝ de <strong>−x² + 4x ≥ 0</strong>?',
        alts: ['0 ≤ x ≤ 4', 'x ≤ 0 ou x ≥ 4', '0 &lt; x &lt; 4', 'x ≥ 4'], correta: 0,
        res: 'Raízes: 0 e 4. Como a = −1 < 0, a função é ≥ 0 entre as raízes: [0 ; 4].' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 60,
        q: 'Qual é o conjunto solução de <strong>x² − 4x + 4 ≤ 0</strong>?',
        alts: ['S = ∅', 'S = ℝ', 'S = {2}', 'x ≤ 2'], correta: 2,
        res: '(x − 2)² ≤ 0 nunca é negativo, mas é igual a zero em x = 2. Logo S = {2}.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 90,
        q: 'Determine o domínio em ℝ da função <strong>f(x) = √(−x² + 9)</strong>.',
        alts: ['x ≤ −3 ou x ≥ 3', '−3 &lt; x &lt; 3', 'x ≥ 3', '−3 ≤ x ≤ 3'], correta: 3,
        res: 'Exigimos −x² + 9 ≥ 0. Raízes −3 e 3, a = −1 < 0 → positivo ou nulo entre as raízes: −3 ≤ x ≤ 3.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 124–126', tempo: 90,
        q: 'Qual é o conjunto solução da inequação-quociente <strong>(x − 1) / (x − 4) ≤ 0</strong>?',
        alts: ['1 ≤ x &lt; 4', '1 ≤ x ≤ 4', 'x ≤ 1 ou x &gt; 4', '1 &lt; x &lt; 4'], correta: 0,
        res: 'Pelo quadro de sinais, o quociente é ≤ 0 entre 1 e 4. Como 4 zera o denominador, fica aberto: 1 ≤ x < 4.' }
    ]
  };

  // =========================================================================
  // 66. 9ef-l07-mod-127-128 — Lei dos cossenos (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-127-128'] = {
    titulo: 'Lei dos cossenos',
    referencia: 'Livro 7 • Grupo 8 • Módulos 127 e 128',
    moduloAnterior: '',
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Para um ângulo <strong>obtuso θ</strong> (entre 90° e 180°), quais são os sinais de <strong>sen θ</strong> e <strong>cos θ</strong>?',
        alts: ['sen positivo e cos negativo', 'Ambos positivos', 'Ambos negativos', 'sen negativo e cos positivo'], correta: 0,
        res: 'Para suplementares: sen(180° − α) = +sen α (positivo) e cos(180° − α) = −cos α (negativo).' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Quando o ângulo Â vale exatamente <strong>90°</strong>, a Lei dos Cossenos <strong>a² = b² + c² − 2bc·cos Â</strong> reduz-se ao:',
        alts: ['Teorema de Tales', 'Teorema de Pitágoras', 'Cálculo da área', 'Critério LLL'], correta: 1,
        res: 'Como cos 90° = 0, o termo −2bc·cos 90° desaparece e resta a² = b² + c².' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Conhecendo os 3 lados de um triângulo (LLL), isolamos <strong>cos Â</strong> na Lei dos Cossenos. Se o resultado for <strong>negativo</strong>, o ângulo Â é:',
        alts: ['Agudo', 'Reto', 'Obtuso', 'Raso'], correta: 2,
        res: 'Cosseno negativo entre 0° e 180° indica ângulo obtuso (90° < Â < 180°).' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Qual par de ângulos é <strong>suplementar</strong> (soma 180°), permitindo calcular cos 120° a partir do ângulo notável?',
        alts: ['120° e 30°', '120° e 45°', '120° e 90°', '120° e 60°'], correta: 3,
        res: '120° + 60° = 180°, logo cos 120° = −cos 60° = −1/2.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Quanto vale <strong>cos 120°</strong>?',
        alts: ['−1/2', '1/2', '−√3/2', '−√2/2'], correta: 0,
        res: 'cos 120° = −cos 60° = −1/2.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Quanto vale <strong>sen 150°</strong>?',
        alts: ['−1/2', '√3/2', '√2/2', '1/2'], correta: 3,
        res: 'sen 150° = +sen 30° = 1/2.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Por que na Lei dos Cossenos um ângulo de <strong>120°</strong> faz o termo final virar uma <strong>soma</strong>?',
        alts: ['Porque sen 120° é negativo', 'Porque cos 120° é negativo e − · (−) = +', 'Porque o triângulo vira retângulo', 'Porque os lados se invertem'], correta: 1,
        res: 'A fórmula tem sinal negativo (−2bc·cos Â); com cos 120° = −1/2, o produto de dois negativos resulta em soma.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Se em um triângulo de lados a, b e c vale <strong>a² &lt; b² + c²</strong>, então o ângulo Â oposto ao lado <strong>a</strong> é:',
        alts: ['Obtuso', 'Reto', 'Agudo', 'Igual a 120°'], correta: 2,
        res: 'Se a² < b² + c², então −2bc·cos Â < 0, logo cos Â > 0, o que significa ângulo agudo.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'No triângulo abaixo, <strong>b = 5 cm</strong>, <strong>c = 8 cm</strong> e <strong>Â = 60°</strong>. Qual é a medida do lado <strong>a</strong>?',
        svg: svgTriangulo('a = ?', 'b = 5', 'c = 8', '60°', '', '', 'Lei dos Cossenos', 'cos 60° = 1/2', 'Triângulo com lados 5 e 8 e ângulo de 60 graus entre eles'),
        alts: ['a = 6 cm', 'a = 7 cm', 'a = 8 cm', 'a = 9 cm'], correta: 1,
        res: 'a² = 5² + 8² − 2·5·8·(1/2) = 25 + 64 − 40 = 49 → a = 7 cm.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Um triângulo tem <strong>b = 3 cm</strong>, <strong>c = 5 cm</strong> e ângulo entre eles <strong>Â = 120°</strong>. Calcule <strong>a</strong>.',
        alts: ['a = 6 cm', 'a = 4 cm', 'a = 8 cm', 'a = 7 cm'], correta: 3,
        res: 'a² = 3² + 5² − 2·3·5·(−1/2) = 9 + 25 + 15 = 49 → a = 7 cm.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 90,
        q: 'Em um triângulo de lados <strong>2 cm</strong>, <strong>3 cm</strong> e <strong>4 cm</strong>, quanto vale o cosseno do maior ângulo?',
        alts: ['−1/4', '1/4', '−1/2', '−3/4'], correta: 0,
        res: 'O maior ângulo opõe-se ao maior lado (4): 4² = 2² + 3² − 2·2·3·cos θ → 16 = 13 − 12·cos θ → cos θ = −3/12 = −1/4.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 90,
        q: 'Um triângulo isósceles tem dois lados congruentes medindo <strong>6 cm</strong> e o ângulo entre eles igual a <strong>120°</strong>. Quanto mede a base?',
        alts: ['6 cm', '6√2 cm', '6√3 cm', '12 cm'], correta: 2,
        res: 'a² = 6² + 6² − 2·6·6·(−1/2) = 36 + 36 + 36 = 108 → a = √108 = 6√3 cm.' }
    ]
  };

  // =========================================================================
  // 67. 9ef-l07-mod-129-130 — Lei dos senos (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-129-130'] = {
    titulo: 'Lei dos senos',
    referencia: 'Livro 7 • Grupo 8 • Módulos 129 e 130',
    moduloAnterior: 'Lei dos cossenos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 127 e 128',
      titulo: 'O Essencial: Lei dos Cossenos e Obtusos',
      mapaSvg: svgMapa(
        'Lei dos Cossenos', 'a² = b² + c² − 2bc·cos Â',
        'Mapa mental dos Módulos 127 e 128: Lei dos cossenos',
        ['Suplementares', 'sen(180° − θ) = +sen θ', 'cos(180° − θ) = −cos θ'],
        ['Notáveis Obtusos', 'cos 120° = −1/2', 'cos 135° = −√2/2'],
        ['Pitágoras', 'Se Â = 90° (cos = 0)', 'a² = b² + c²'],
        ['Classificação', 'cos Â < 0 → obtuso', 'cos Â > 0 → agudo']
      ),
      pontos: [
        '<strong>Fórmula geral:</strong> <code>a² = b² + c² − 2bc·cos Â</code> — generaliza Pitágoras para qualquer triângulo.',
        '<strong>Ângulos obtusos:</strong> o seno permanece <strong>positivo</strong>, mas o cosseno fica <strong>negativo</strong> (<code>cos 120° = −1/2</code>).',
        '<strong>Sinal do cosseno:</strong> se <code>cos Â &lt; 0</code> o ângulo é obtuso; se <code>cos Â = 0</code> é reto.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Qual é o sinal de <strong>cos 135°</strong>?',
        alts: ['Positivo', 'Nulo (0)', 'Negativo', 'Indefinido'], correta: 2,
        res: '135° é um ângulo obtuso (suplementar de 45°), portanto cos 135° = −√2/2 < 0.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Na Lei dos Cossenos, se <strong>cos Â = 0</strong>, podemos concluir que o triângulo é:',
        alts: ['Equilátero', 'Obtusângulo', 'Acutângulo', 'Retângulo em A'], correta: 3,
        res: 'cos Â = 0 implica Â = 90°, caracterizando um triângulo retângulo em A.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Para ângulos suplementares (α + β = 180°), qual igualdade é <strong>sempre verdadeira</strong>?',
        alts: ['sen(180° − θ) = sen θ', 'cos(180° − θ) = cos θ', 'sen(180° − θ) = −sen θ', 'cos(180° − θ) = sen θ'], correta: 0,
        res: 'O seno de ângulos suplementares é sempre igual e positivo.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Na expressão <strong>a² = b² + c² − 2bc·cos Â</strong>, o ângulo Â é sempre:',
        alts: ['Qualquer ângulo do triângulo', 'O ângulo formado entre os lados b e c', 'O menor ângulo do triângulo', 'O ângulo oposto ao lado b'], correta: 1,
        res: 'O lado isolado à esquerda (a) é sempre oposto ao ângulo Â, que fica entre b e c.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Quanto vale <strong>cos 150°</strong>?',
        alts: ['√3/2', '−1/2', '−√3/2', '−√2/2'], correta: 2,
        res: '150° é suplementar de 30°, logo cos 150° = −cos 30° = −√3/2.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 60,
        q: 'Se os três lados de um triângulo satisfazem <strong>a² &gt; b² + c²</strong>, então esse triângulo é:',
        alts: ['Retângulo', 'Obtusângulo', 'Acutângulo', 'Equilátero'], correta: 1,
        res: 'Para a² superar b² + c², o termo −2bc·cos Â precisa ser positivo, logo cos Â < 0 (ângulo obtuso).' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 60,
        q: 'Calcule <strong>a</strong> quando <strong>b = 5</strong>, <strong>c = 8</strong> e <strong>Â = 60°</strong>.',
        alts: ['7', '6', '9', '√89'], correta: 0,
        res: 'a² = 25 + 64 − 2·5·8·(1/2) = 49 → a = 7.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 60,
        q: 'Calcule <strong>a</strong> quando <strong>b = 3</strong>, <strong>c = 5</strong> e <strong>Â = 120°</strong>.',
        alts: ['4', '6', '8', '7'], correta: 3,
        res: 'a² = 9 + 25 − 2·3·5·(−1/2) = 34 + 15 = 49 → a = 7.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Na Lei dos Senos, a razão constante <strong>a / sen Â = b / sen B̂ = c / sen Ĉ</strong> é igual a:',
        svg: svgTriInscrito('R', 'Â', 'a', 'a / sen Â = 2R', 'Diâmetro circunscrito', 'Triângulo inscrito em circunferência de raio R'),
        alts: ['Ao raio R', 'Ao diâmetro 2R', 'À área do triângulo', 'Ao perímetro 2p'], correta: 1,
        res: 'A razão entre qualquer lado e o seno do ângulo oposto é sempre o diâmetro 2R da circunferência circunscrita.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Qual propriedade destrava o <strong>terceiro ângulo</strong> quando o enunciado fornece apenas dois ângulos internos?',
        alts: ['sen Â + sen B̂ = 1', 'Â + B̂ + Ĉ = 360°', 'a + b + c = 180°', 'Â + B̂ + Ĉ = 180°'], correta: 3,
        res: 'A soma dos ângulos internos de qualquer triângulo é sempre 180°.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Em um triângulo agudo, quanto <strong>maior</strong> for um ângulo interno (até 90°), o lado oposto a ele é:',
        alts: ['Menor', 'Igual', 'Maior', 'Metade do raio'], correta: 2,
        res: 'De 0° a 90° o seno cresce; pela proporcionalidade da Lei dos Senos, o lado oposto também aumenta.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Um erro clássico na Lei dos Senos é confundir <strong>2R</strong> com <strong>R</strong>. Se <strong>a / sen Â = 12</strong>, qual é o valor do <strong>raio R</strong>?',
        alts: ['24', '12', '3', '6'], correta: 3,
        res: 'Como a / sen Â = 2R, temos 2R = 12 → R = 6.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Em um triângulo ABC com <strong>Â = 105°</strong> e <strong>B̂ = 45°</strong>, quanto mede o ângulo <strong>Ĉ</strong>?',
        alts: ['30°', '40°', '45°', '60°'], correta: 0,
        res: 'Ĉ = 180° − (105° + 45°) = 180° − 150° = 30°.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Um triângulo está inscrito em uma circunferência de raio <strong>R = 10 cm</strong>. Quanto mede o lado oposto ao ângulo de <strong>30°</strong>?',
        alts: ['5 cm', '10 cm', '10√3 cm', '20 cm'], correta: 1,
        res: 'a = 2R · sen 30° = 2·10·(1/2) = 10 cm.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Em todo triângulo inscrito em uma circunferência, o lado oposto a um ângulo de <strong>90°</strong> tem medida igual a:',
        alts: ['R', 'R√2', '2R (diâmetro)', 'R/2'], correta: 2,
        res: 'a = 2R · sen 90° = 2R · 1 = 2R (exatamente o diâmetro).' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Dois ângulos internos são <strong>30°</strong> e <strong>150°</strong>? Isso é possível em um triângulo?',
        alts: ['Não, pois a soma já é 180° e não sobra espaço para o 3º ângulo', 'Sim, pois sen 30° = sen 150°', 'Sim, se for isósceles', 'Sim, se for retângulo'], correta: 0,
        res: 'A soma de apenas dois ângulos não pode atingir ou ultrapassar 180°; o terceiro ângulo deve ser positivo.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'No triângulo ABC, <strong>Â = 30°</strong>, <strong>B̂ = 45°</strong> e <strong>a = 6 cm</strong>. Determine o lado <strong>b</strong>.',
        alts: ['6 cm', '3√2 cm', '6√3 cm', '6√2 cm'], correta: 3,
        res: '6 / (1/2) = b / (√2/2) → 12 = b / (√2/2) → b = 6√2 cm.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Em um triângulo ABC, <strong>Â = 60°</strong> e <strong>a = 6√3 cm</strong>. Qual é o raio <strong>R</strong> da circunferência circunscrita?',
        alts: ['6 cm', '12 cm', '3√3 cm', '6√3 cm'], correta: 0,
        res: '2R = (6√3) / (√3/2) = 12 → R = 6 cm.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 90,
        q: 'Um triângulo tem <strong>Â = 105°</strong>, <strong>B̂ = 45°</strong> e o lado oposto a <strong>Ĉ</strong> mede <strong>5 cm</strong>. Quanto mede o lado <strong>b</strong>?',
        alts: ['5 cm', '5√2 cm', '10 cm', '5√3 cm'], correta: 1,
        res: 'Ĉ = 180° − 150° = 30°. Pela Lei dos Senos: 5 / (1/2) = b / (√2/2) → 10 · (√2/2) = 5√2 cm.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 90,
        q: 'No triângulo ABC, <strong>a = 8 cm</strong>, <strong>Â = 120°</strong> e <strong>B̂ = 30°</strong>. Qual é o comprimento do lado <strong>b</strong>?',
        alts: ['8 cm', '4√3 cm', '8√3/3 cm', '4 cm'], correta: 2,
        res: 'sen 120° = √3/2 e sen 30° = 1/2. Logo b = 8 · (1/2) / (√3/2) = 8/√3 = 8√3/3 cm.' }
    ]
  };

  // =========================================================================
  // 68. 9ef-l07-mod-131-132 — Revisão – Lei dos senos e lei dos cossenos (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-131-132'] = {
    titulo: 'Revisão – Lei dos senos e lei dos cossenos',
    referencia: 'Livro 7 • Grupo 8 • Módulos 131 e 132',
    moduloAnterior: 'Lei dos senos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 129 e 130',
      titulo: 'O Essencial: Lei dos Senos e Raio Circunscrito',
      mapaSvg: svgMapa(
        'Lei dos Senos', 'a / sen Â = 2R',
        'Mapa mental dos Módulos 129 e 130: Lei dos senos',
        ['Proporção', 'Lado / seno oposto', 'a/senÂ = b/senB̂'],
        ['Circunscrita', 'Razão vale o diâmetro', '2R (divida por 2 → R)'],
        ['3º Ângulo', 'Soma interna = 180°', 'Destrava ângulos notáveis'],
        ['Quando Usar', 'Dois ângulos e um lado', 'Padrão ALA ou LAA']
      ),
      pontos: [
        '<strong>Igualdade completa:</strong> <code>a/sen Â = b/sen B̂ = c/sen Ĉ = 2R</code> (diâmetro da circunferência circunscrita).',
        '<strong>Soma interna = 180°:</strong> se faltam ângulos notáveis, calcule primeiro o 3º ângulo por <code>180° − (α + β)</code>.',
        '<strong>Atenção a R vs. 2R:</strong> a razão da fórmula fornece o <strong>diâmetro</strong>; divida por 2 para obter o raio R.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Na Lei dos Senos, se <strong>b / sen B̂ = 16</strong>, qual é a medida do <strong>raio R</strong> da circunferência circunscrita?',
        alts: ['8', '16', '32', '4'], correta: 0,
        res: 'A razão equivale ao diâmetro 2R = 16, portanto o raio é R = 16 ÷ 2 = 8.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Qual configuração de dados em um triângulo favorece diretamente a aplicação da <strong>Lei dos Senos</strong>?',
        alts: ['Os três lados (LLL)', 'Dois lados e o ângulo entre eles (LAL)', 'Dois ângulos e um lado (ALA/LAA)', 'Apenas os três ângulos (AAA)'], correta: 2,
        res: 'Com dois ângulos achamos o terceiro por 180°, e com um lado aplicamos diretamente a proporção dos senos.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Em todo triângulo ABC, o lado oposto ao <strong>ângulo de 90°</strong> corresponde na circunferência circunscrita ao:',
        alts: ['Raio', 'Diâmetro', 'Apótema', 'Arco de 90°'], correta: 1,
        res: 'Pela Lei dos Senos: hipotenusa / sen 90° = 2R → hipotenusa = 2R (diâmetro).' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Dois ângulos de um triângulo medem <strong>45°</strong> e <strong>75°</strong>. Por que convém descobrir o 3º ângulo antes da conta?',
        alts: ['Porque a Lei dos Senos exige ângulo obtuso', 'Porque 60° é ângulo notável', 'Porque 45° não tem seno', 'Porque o triângulo vira retângulo'], correta: 1,
        res: '180° − (45° + 75°) = 60°, cujo seno (√3/2) é notável e facilita o cálculo.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Num círculo de raio <strong>R = 8 cm</strong>, quanto mede o lado oposto a um ângulo inscrito de <strong>30°</strong>?',
        alts: ['4 cm', '8√2 cm', '16 cm', '8 cm'], correta: 3,
        res: 'a = 2R · sen 30° = 2·8·(1/2) = 8 cm.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 60,
        q: 'Apenas conhecer os <strong>três ângulos internos</strong> de um triângulo (sem nenhum lado) permite achar seus lados pela Lei dos Senos?',
        alts: ['Sim, pois a soma é 180°', 'Sim, usando o raio R = 1', 'Não, pois há infinitos triângulos semelhantes', 'Não, pois só vale para retângulos'], correta: 2,
        res: 'Sem ao menos uma medida de comprimento (lado ou raio R), determinamos apenas a proporção entre os lados.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 60,
        q: 'Em um triângulo ABC, <strong>Â = 30°</strong>, <strong>B̂ = 60°</strong> e <strong>a = 5 cm</strong>. Quanto mede o lado <strong>b</strong>?',
        alts: ['5√3 cm', '10 cm', '5√2 cm', '2,5 cm'], correta: 0,
        res: 'b = 5 · (√3/2) / (1/2) = 5√3 cm.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 60,
        q: 'Qual é o raio <strong>R</strong> da circunferência circunscrita a um triângulo com <strong>Â = 45°</strong> e lado oposto <strong>a = 6√2 cm</strong>?',
        alts: ['3 cm', '12 cm', '6√2 cm', '6 cm'], correta: 3,
        res: '2R = (6√2)/(√2/2) = 12 → R = 6 cm.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 30,
        q: 'Quando um problema fornece <strong>dois lados e o ângulo formado entre eles (LAL)</strong>, qual lei deve ser escolhida?',
        alts: ['Lei dos Cossenos', 'Lei dos Senos', 'Apenas Pitágoras', 'Teorema de Tales'], correta: 0,
        res: 'No caso LAL (dois lados e o ângulo compreendido), usamos diretamente a Lei dos Cossenos para achar o 3º lado.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 30,
        q: 'Qual fórmula calcula a <strong>área trigonométrica</strong> de um triângulo conhecendo dois lados <strong>b, c</strong> e o ângulo <strong>Â</strong> entre eles?',
        alts: ['A = b·c·cos Â', 'A = (1/2)·b·c·sen Â', 'A = b·c·sen Â', 'A = (1/2)·b·c·cos Â'], correta: 1,
        res: 'A área de qualquer triângulo é metade do produto de dois lados pelo seno do ângulo entre eles: (1/2)bc·sen Â.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 30,
        q: 'Para descobrir o cosseno de um ângulo conhecendo os <strong>três lados (LLL)</strong> do triângulo, qual lei aplicamos?',
        alts: ['Lei dos Senos', 'Fórmula da área', 'Lei dos Cossenos', 'Relação de Euler'], correta: 2,
        res: 'Com os três lados conhecidos (LLL), isolamos cos Â diretamente na Lei dos Cossenos.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 30,
        q: 'Em um paralelogramo com ângulo agudo de <strong>60°</strong>, a <strong>diagonal maior</strong> opõe-se ao ângulo suplementar de:',
        alts: ['30°', '60°', '90°', '120°'], correta: 3,
        res: 'Os ângulos consecutivos de um paralelogramo somam 180°: 180° − 60° = 120° (ângulo oposto à diagonal maior).' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 30,
        q: 'Um triângulo tem lados <strong>6 cm</strong> e <strong>10 cm</strong> formando ângulo de <strong>30°</strong>. Qual é a sua área?',
        alts: ['15 cm²', '30 cm²', '15√3 cm²', '60 cm²'], correta: 0,
        res: 'A = (1/2)·6·10·sen 30° = 30·(1/2) = 15 cm².' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 30,
        q: 'Dois barcos partem do mesmo porto em direções que formam <strong>120°</strong>. Após 1 h, percorreram <strong>3 km</strong> e <strong>5 km</strong>. Qual é a distância entre eles?',
        svg: svgTriangulo('d = ?', '3 km', '5 km', '120°', '', '', 'Padrão LAL', 'Lei dos Cossenos', 'Dois barcos formando ângulo de 120 graus com lados 3 km e 5 km'),
        alts: ['4 km', '7 km', '6 km', '8 km'], correta: 1,
        res: 'd² = 3² + 5² − 2·3·5·(−1/2) = 9 + 25 + 15 = 49 → d = 7 km.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 60,
        q: 'Se dois lados de um triângulo medem <strong>8 cm</strong> e <strong>5 cm</strong>, para qual ângulo Â entre eles a <strong>área será máxima</strong>?',
        alts: ['30°', '60°', '90°', '120°'], correta: 2,
        res: 'Como A = (1/2)bc·sen Â, a área é máxima quando sen Â atinge seu maior valor (1), ou seja, em Â = 90°.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 60,
        q: 'Qual é a comparação correta entre <strong>sen 60°</strong> e <strong>sen 120°</strong> ao calcular a área de triângulos?',
        alts: ['sen 120° é negativo', 'sen 60° = 2·sen 120°', 'sen 60° + sen 120° = 1', 'São iguais: ambos valem √3/2'], correta: 3,
        res: 'Ângulos suplementares têm senos iguais: sen 120° = sen 60° = √3/2.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 60,
        q: 'Qual é a área do triângulo formado pelos barcos com lados <strong>3 km</strong>, <strong>5 km</strong> e ângulo de <strong>120°</strong>?',
        alts: ['(15√3)/4 km²', '15/2 km²', '(15√2)/4 km²', '15 km²'], correta: 0,
        res: 'A = (1/2)·3·5·sen 120° = (15/2)·(√3/2) = (15√3)/4 km².' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 60,
        q: 'Um paralelogramo tem lados <strong>4 cm</strong> e <strong>6 cm</strong> e ângulo agudo de <strong>60°</strong>. Qual é o quadrado da <strong>diagonal menor</strong>?',
        alts: ['52', '28', '76', '24'], correta: 1,
        res: 'A diagonal menor opõe-se a 60°: d² = 4² + 6² − 2·4·6·(1/2) = 16 + 36 − 24 = 28.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 90,
        q: 'No mesmo paralelogramo de lados <strong>4 cm</strong> e <strong>6 cm</strong> e ângulo agudo de <strong>60°</strong>, quanto mede a <strong>diagonal maior</strong>?',
        alts: ['√28 cm', '2√13 cm', '2√19 cm', '10 cm'], correta: 2,
        res: 'A diagonal maior opõe-se a 120°: D² = 16 + 36 − 2·4·6·(−1/2) = 52 + 24 = 76 → D = √76 = 2√19 cm.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131–132', tempo: 90,
        q: 'A área de um triângulo com lados <strong>8 cm</strong> e <strong>10 cm</strong> é <strong>20√3 cm²</strong>. Qual ângulo <strong>agudo</strong> pode estar entre esses lados?',
        alts: ['15°', '30°', '45°', '60°'], correta: 3,
        res: '20√3 = (1/2)·8·10·sen Â = 40·sen Â → sen Â = √3/2 → ângulo agudo Â = 60°.' }
    ]
  };

  // =========================================================================
  // 69. 9ef-l07-mod-133 — Estudo da circunferência e do círculo (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-133'] = {
    titulo: 'Estudo da circunferência e do círculo',
    referencia: 'Livro 7 • Grupo 9 • Módulo 133',
    moduloAnterior: '',
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Qual é a diferença fundamental entre <strong>circunferência</strong> e <strong>círculo</strong>?',
        alts: ['Circunferência é apenas o contorno (d = r); círculo inclui o interior (d ≤ r)', 'Círculo é apenas o contorno; circunferência é o interior', 'São exatamente o mesmo objeto', 'Circunferência tem área e círculo não tem'], correta: 0,
        res: 'A circunferência é a linha curva fechada (d(P,O) = r); o círculo é o contorno mais a região interna (d(P,O) ≤ r).' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Qual é a <strong>maior corda</strong> que pode ser traçada em uma circunferência de raio <strong>r</strong>?',
        alts: ['O raio', 'O diâmetro (2r)', 'Uma flecha', 'Uma reta externa'], correta: 1,
        res: 'Toda corda que passa pelo centro é um diâmetro, e seu comprimento 2r é o máximo possível.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'No ponto de tangência <strong>T</strong>, qual ângulo a <strong>reta tangente</strong> forma com o raio <strong>OT</strong>?',
        alts: ['45°', '60°', '90° (perpendicular)', '180°'], correta: 2,
        res: 'Toda reta tangente à circunferência é perpendicular (90°) ao raio no ponto de tangência.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Duas circunferências que possuem o <strong>mesmo centro (d = 0)</strong> são chamadas de:',
        alts: ['Secantes', 'Exteriores', 'Tangentes externas', 'Concêntricas'], correta: 3,
        res: 'Distância entre centros igual a zero (d = 0) define circunferências concêntricas.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Uma reta está a distância <strong>d = 6 cm</strong> do centro de uma circunferência de raio <strong>r = 6 cm</strong>. Essa reta é:',
        alts: ['Tangente', 'Secante', 'Externa', 'Concêntrica'], correta: 0,
        res: 'Como d = r (6 = 6), a reta toca a circunferência em exatamente 1 ponto: é tangente.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Duas circunferências têm raios <strong>R = 7 cm</strong> e <strong>r = 4 cm</strong>, com distância entre centros <strong>d = 11 cm</strong>. Elas são:',
        svg: svgPosDuasCirc('tang_ext', 'd = 11 cm', 'R = 7 cm', 'r = 4 cm', 'Duas circunferências tangentes externas com R=7, r=4 e d=11'),
        alts: ['Secantes', 'Tangentes externas', 'Tangentes internas', 'Exteriores'], correta: 1,
        res: 'R + r = 7 + 4 = 11 cm = d → tangentes externas (tocam-se externamente em 1 ponto).' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'De um ponto externo <strong>P</strong>, traçam-se dois segmentos tangentes <strong>PA</strong> e <strong>PB</strong> à mesma circunferência. Sobre suas medidas vale sempre:',
        alts: ['PA = 2·PB', 'PA + PB = R', 'PA = PB', 'PA · PB = R²'], correta: 2,
        res: 'Os dois segmentos tangentes traçados de um mesmo ponto externo são sempre congruentes (PA = PB).' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'Quando duas circunferências de raios <strong>R &gt; r</strong> são <strong>secantes</strong>, a distância <strong>d</strong> entre seus centros obedece à condição:',
        alts: ['d &gt; R + r', 'd = R − r', 'd &lt; R − r', 'R − r &lt; d &lt; R + r'], correta: 3,
        res: 'Para se cruzarem em dois pontos distintos, a distância entre centros fica estritamente entre R − r e R + r.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'Para <strong>R = 7 cm</strong> e <strong>r = 4 cm</strong>, qual é a posição relativa quando <strong>d = 3 cm</strong>?',
        alts: ['Tangentes internas', 'Tangentes externas', 'Internas (sem toque)', 'Secantes'], correta: 0,
        res: 'R − r = 7 − 4 = 3 cm = d → tangentes internas.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'Qual é o maior raio possível para uma circunferência tal que uma reta a <strong>9 cm</strong> do centro seja <strong>externa</strong>?',
        alts: ['9 cm', 'Qualquer raio menor que 9 cm', 'Qualquer raio maior que 9 cm', '18 cm'], correta: 1,
        res: 'Reta externa exige d > r, isto é, 9 > r → r < 9 cm.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 90,
        q: 'Um ponto <strong>P</strong> está a <strong>13 cm</strong> do centro de uma circunferência de raio <strong>5 cm</strong>. Qual é o comprimento do segmento tangente <strong>PT</strong>?',
        svg: svgTangente90('r = 5', 'd = 13', 'PT = ?', 'Triângulo retângulo formado por raio 5, tangente PT e distância OP igual a 13'),
        alts: ['8 cm', '10 cm', '12 cm', '√194 cm'], correta: 2,
        res: 'OT ⊥ PT gera triângulo retângulo: 13² = 5² + PT² → 169 = 25 + PT² → PT² = 144 → PT = 12 cm.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 90,
        q: 'Uma corda de <strong>16 cm</strong> está a uma distância de <strong>6 cm</strong> do centro de uma circunferência. Quanto mede o <strong>raio R</strong>?',
        alts: ['8 cm', '12 cm', '14 cm', '10 cm'], correta: 3,
        res: 'A perpendicular do centro divide a corda ao meio (8 cm). Por Pitágoras: R² = 6² + 8² = 36 + 64 = 100 → R = 10 cm.' }
    ]
  };

  // =========================================================================
  // 70. 9ef-l07-mod-134-135 — Polígonos regulares inscritos e circunscritos (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-134-135'] = {
    titulo: 'Polígonos regulares inscritos na circunferência e circunscritos à circunferência',
    referencia: 'Livro 7 • Grupo 9 • Módulos 134 e 135',
    moduloAnterior: 'Estudo da circunferência e do círculo',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 133',
      titulo: 'O Essencial: Circunferência, Círculo e Posições',
      mapaSvg: svgMapa(
        'Circunferência', 'd vs. r (e R±r)',
        'Mapa mental do Módulo 133: Estudo da circunferência e do círculo',
        ['Contorno × Região', 'Circunferência: d = r', 'Círculo: d ≤ r'],
        ['Corda & Diâmetro', 'Maior corda possível', 'd = 2r'],
        ['Reta Tangente', '1 ponto em comum', 'OT ⊥ PT (90°) e PA = PB'],
        ['2 Circunferências', 'Tang. ext.: d = R + r', 'Tang. int.: d = R − r']
      ),
      pontos: [
        '<strong>Diferença essencial:</strong> <strong>circunferência</strong> é só o contorno; <strong>círculo</strong> é o contorno com o interior.',
        '<strong>Tangente e raio:</strong> no ponto de tangência, o raio forma sempre <strong>90°</strong> com a tangente (Pitágoras em <code>OTP</code>!).',
        '<strong>Duas circunferências:</strong> compare <code>d</code> com <code>R + r</code> e <code>R − r</code> para classificar exteriores, tangentes, secantes ou internas.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Uma reta que cruza a circunferência em <strong>dois pontos distintos</strong> é chamada de:',
        alts: ['Tangente', 'Secante', 'Externa', 'Perpendicular'], correta: 1,
        res: 'A reta secante tem d < r e intercepta a circunferência em exatamente dois pontos.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Quando um ponto P satisfaz <strong>d(P, O) &lt; r</strong>, ele está localizado:',
        alts: ['No exterior da circunferência', 'Sobre a circunferência', 'No interior do círculo', 'Na reta tangente'], correta: 2,
        res: 'Distância menor que o raio significa ponto interno ao círculo.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Qual é o ângulo formado entre o <strong>raio</strong> e a <strong>reta tangente</strong> no ponto de contato?',
        alts: ['90°', '60°', '45°', '120°'], correta: 0,
        res: 'A reta tangente é sempre perpendicular (90°) ao raio no ponto de tangência.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Duas circunferências de raios <strong>R &gt; r</strong> são <strong>exteriores</strong> (sem contato) quando:',
        alts: ['d = R + r', 'd &gt; R + r', 'd = R − r', 'd = 0'], correta: 1,
        res: 'Se a distância entre centros supera a soma dos raios (d > R + r), elas não se tocam e são exteriores.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Numa circunferência de raio <strong>8 cm</strong>, qual é o comprimento da <strong>maior corda</strong> possível?',
        alts: ['4 cm', '8 cm', '12 cm', '16 cm'], correta: 3,
        res: 'A maior corda é o diâmetro: d = 2r = 2 × 8 = 16 cm.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 60,
        q: 'Se <strong>R = 10 cm</strong>, <strong>r = 6 cm</strong> e <strong>d = 10 cm</strong>, como se classificam as duas circunferências?',
        alts: ['Secantes', 'Tangentes internas', 'Tangentes externas', 'Concêntricas'], correta: 0,
        res: 'R − r = 4 e R + r = 16. Como 4 < 10 < 16, são secantes (2 pontos em comum).' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 60,
        q: 'De um ponto externo P traçam-se as tangentes <strong>PA = 3x + 2</strong> e <strong>PB = x + 10</strong>. Quanto mede <strong>PA</strong>?',
        alts: ['4', '12', '14', '16'], correta: 2,
        res: 'Tangentes do mesmo ponto são iguais: 3x + 2 = x + 10 → 2x = 8 → x = 4. Logo PA = 3·4 + 2 = 14.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 60,
        q: 'Um ponto P dista <strong>10 cm</strong> do centro de um círculo de raio <strong>6 cm</strong>. Quanto mede o segmento tangente PT?',
        alts: ['4 cm', '6 cm', '9 cm', '8 cm'], correta: 3,
        res: 'PT² + 6² = 10² → PT² = 100 − 36 = 64 → PT = 8 cm.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 30,
        q: 'Um polígono regular está <strong>inscrito</strong> em uma circunferência quando:',
        alts: ['Todos os seus vértices pertencem à circunferência', 'Todos os seus lados tangenciam a circunferência', 'Apenas um vértice toca a circunferência', 'Seu centro fica fora da circunferência'], correta: 0,
        res: 'Inscrito significa "por dentro tocando pelos vértices": todos os vértices estão sobre a circunferência.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 30,
        q: 'O que é o <strong>apótema</strong> de um polígono regular?',
        alts: ['A soma de todos os lados', 'A distância perpendicular do centro ao ponto médio de um lado', 'A distância do centro a um vértice', 'O ângulo interno dividido por 2'], correta: 1,
        res: 'O apótema é o segmento que vai do centro perpendicularmente até o ponto médio de qualquer lado.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 30,
        q: 'Quando um polígono regular é <strong>circunscrito</strong> a uma circunferência de raio <strong>r</strong>, o seu apótema vale exatamente:',
        alts: ['2r', 'r/2', 'r (o próprio raio)', 'r√2'], correta: 2,
        res: 'Cada lado tangencia a circunferência inscrita, logo a distância perpendicular do centro ao lado é o próprio raio r.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 30,
        q: 'A fórmula universal da área de um polígono regular de semiperímetro <strong>p</strong> e apótema <strong>a</strong> é:',
        alts: ['A = 2·p·a', 'A = p + a', 'A = (p · a)/2', 'A = p · a'], correta: 3,
        res: 'A = (P · a)/2 = (P/2) · a = p · a, onde p é o semiperímetro.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 30,
        q: 'Quanto mede o <strong>ângulo central</strong> de um <strong>hexágono regular</strong>?',
        alts: ['60°', '45°', '72°', '120°'], correta: 0,
        res: 'a꜀ = 360° ÷ n = 360° ÷ 6 = 60°.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 30,
        q: 'Qual é o <strong>ângulo central</strong> de um <strong>pentágono regular (n = 5)</strong>?',
        alts: ['60°', '72°', '90°', '108°'], correta: 1,
        res: 'a꜀ = 360° ÷ 5 = 72°.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 60,
        q: 'Ligando o centro de um polígono regular de <strong>n</strong> lados aos seus vértices, obtemos <strong>n triângulos</strong> que são sempre:',
        alts: ['Retângulos', 'Obtusângulos', 'Isósceles congruentes', 'Escalenos'], correta: 2,
        res: 'Como os dois lados vindos do centro têm a mesma medida (raio R) e os lados da base são iguais, todos são isósceles congruentes.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 60,
        q: 'Em um polígono regular <strong>inscrito</strong>, conforme o número de lados <strong>n</strong> aumenta muito, o apótema aproxima-se de qual medida?',
        alts: ['Zero', 'O diâmetro 2R', 'A metade do lado', 'O raio R da circunferência'], correta: 3,
        res: 'Quanto mais lados o polígono inscrito tem, mais ele se ajusta à circunferência e o apótema tende ao raio R.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 60,
        q: 'Um hexágono regular tem lado <strong>6 cm</strong> e apótema <strong>3√3 cm</strong>. Qual é a sua <strong>área total</strong>?',
        svg: svgPoligono(6, 'n = 6 (hexágono)', 'l = 6 cm', 'a = 3√3 cm', 'A = p · a', 'Hexágono regular inscrito com lado 6 e apótema 3 raiz de 3'),
        alts: ['54√3 cm²', '18√3 cm²', '36√3 cm²', '108√3 cm²'], correta: 0,
        res: 'P = 6·6 = 36 cm → semiperímetro p = 18 cm. Logo A = p·a = 18·3√3 = 54√3 cm².' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 60,
        q: 'Um polígono regular tem perímetro <strong>40 cm</strong> e é circunscrito a uma circunferência de raio <strong>5 cm</strong>. Qual é a sua área?',
        alts: ['200 cm²', '100 cm²', '80 cm²', '50 cm²'], correta: 1,
        res: 'No circunscrito, a = r = 5 cm. Semiperímetro p = 40 ÷ 2 = 20 cm. A = p·a = 20·5 = 100 cm².' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 90,
        q: 'Um octógono regular de área <strong>120 cm²</strong> tem apótema <strong>5 cm</strong>. Qual é a medida de <strong>cada lado</strong>?',
        alts: ['4 cm', '5 cm', '6 cm', '8 cm'], correta: 2,
        res: 'A = p·a → 120 = p·5 → p = 24 cm → P = 48 cm. Como n = 8: l = 48 ÷ 8 = 6 cm.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–135', tempo: 90,
        q: 'O ângulo central de um polígono regular mede <strong>40°</strong>. Qual é o nome desse polígono?',
        alts: ['Hexágono (6 lados)', 'Octógono (8 lados)', 'Decágono (10 lados)', 'Eneágono (9 lados)'], correta: 3,
        res: 'n = 360° ÷ 40° = 9 lados, isto é, um eneágono regular.' }
    ]
  };

  // =========================================================================
  // 71. 9ef-l07-mod-136-137 — Relações métricas de polígonos inscritos (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-136-137'] = {
    titulo: 'Propriedades e relações métricas de polígonos regulares inscritos na circunferência',
    referencia: 'Livro 7 • Grupo 9 • Módulos 136 e 137',
    moduloAnterior: 'Polígonos regulares inscritos na circunferência e circunscritos à circunferência',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 134 e 135',
      titulo: 'O Essencial: Polígonos Inscritos e Circunscritos',
      mapaSvg: svgMapa(
        'Polígonos Reg.', 'Inscrito × Circunsc.',
        'Mapa mental dos Módulos 134 e 135: Polígonos regulares inscritos e circunscritos',
        ['Inscrito', 'Vértices na curva', 'Circunf. por fora'],
        ['Circunscrito', 'Lados tangenciam', 'Apótema = raio (a = r)'],
        ['Ângulo Central', 'Divide 360° por n', 'ac = 360° / n'],
        ['Área Universal', 'n triângulos isósceles', 'A = p · a = (P·a)/2']
      ),
      pontos: [
        '<strong>Inscrito × circunscrito:</strong> no inscrito os <em>vértices</em> tocam a circunferência; no circunscrito os <em>lados</em> tangenciam (e <code>a = r</code>).',
        '<strong>Ângulo central:</strong> calcule sempre por <code>a<sub>c</sub> = 360° / n</code>.',
        '<strong>Área universal:</strong> <code>A = p · a</code>, onde <code>p = P/2</code> é o semiperímetro e <code>a</code> é o apótema.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 30,
        q: 'Qual elemento de um polígono regular vai do centro até o <strong>ponto médio de um lado</strong>, formando 90°?',
        alts: ['Diagonal', 'Apótema', 'Raio externo', 'Corda'], correta: 1,
        res: 'O apótema é a altura dos triângulos isósceles centrais: vai do centro perpendicularmente ao meio do lado.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 30,
        q: 'Num polígono regular <strong>circunscrito</strong> a uma circunferência de raio r, qual é a medida do apótema?',
        alts: ['r', '2r', 'r/2', 'r√3'], correta: 0,
        res: 'Como os lados tangenciam a circunferência, o raio perpendicular no ponto de tangência coincide com o apótema.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 30,
        q: 'Qual é a medida do <strong>ângulo central</strong> de um quadrado regular?',
        alts: ['45°', '60°', '90°', '120°'], correta: 2,
        res: '360° ÷ 4 = 90°.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 30,
        q: 'Na fórmula <strong>A = p · a</strong>, o símbolo <strong>p</strong> representa:',
        alts: ['O perímetro inteiro', 'A área do triângulo', 'O número de lados', 'O semiperímetro (P/2)'], correta: 3,
        res: 'p = P/2 é o semiperímetro (metade da soma dos lados).' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 30,
        q: 'Qual é o <strong>ângulo central</strong> de um <strong>triângulo equilátero</strong>?',
        alts: ['120°', '60°', '90°', '180°'], correta: 0,
        res: '360° ÷ 3 = 120°.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 60,
        q: 'Se um quadrado está <strong>inscrito</strong> em uma circunferência, então o <strong>lado</strong> do quadrado é:',
        alts: ['Igual ao diâmetro', 'Menor que o diâmetro e maior que o raio', 'Igual ao apótema', 'Maior que o diâmetro'], correta: 1,
        res: 'A diagonal do quadrado é o diâmetro 2R; logo o lado l₄ = R√2 ≈ 1,41R fica entre R e 2R.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 60,
        q: 'Um polígono regular tem semiperímetro <strong>p = 15 cm</strong> e apótema <strong>a = 4 cm</strong>. Qual é sua área?',
        alts: ['30 cm²', '45 cm²', '60 cm²', '120 cm²'], correta: 2,
        res: 'A = p · a = 15 · 4 = 60 cm².' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–135', tempo: 60,
        q: 'Quantos lados tem um polígono regular cujo ângulo central mede <strong>30°</strong>?',
        alts: ['8 lados', '10 lados', '15 lados', '12 lados'], correta: 3,
        res: 'n = 360° ÷ 30° = 12 lados (dodecágono regular).' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 30,
        q: 'Em qual polígono regular <strong>inscrito</strong> a medida do <strong>lado</strong> é exatamente igual ao <strong>raio R</strong> da circunferência?',
        alts: ['Hexágono regular (l₆ = R)', 'Quadrado', 'Triângulo equilátero', 'Pentágono regular'], correta: 0,
        res: 'Os 6 triângulos centrais do hexágono regular são equiláteros, portanto l₆ = R.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 30,
        q: 'Qual é a relação de <strong>Pitágoras</strong> que liga o raio <strong>R</strong>, o apótema <strong>a<sub>n</sub></strong> e o lado <strong>l<sub>n</sub></strong> de qualquer polígono regular inscrito?',
        alts: ['R² = aₙ² + lₙ²', 'R² = aₙ² + (lₙ/2)²', 'lₙ² = R² + aₙ²', 'aₙ² = R² + (lₙ/2)²'], correta: 1,
        res: 'O raio R é a hipotenusa do triângulo retângulo de catetos aₙ e metade do lado (lₙ/2).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 30,
        q: 'Em uma mesma circunferência de raio <strong>R</strong>, qual é a fórmula do <strong>lado do quadrado inscrito</strong>?',
        alts: ['l₄ = R', 'l₄ = R√3', 'l₄ = R√2', 'l₄ = 2R'], correta: 2,
        res: 'A diagonal do quadrado é o diâmetro 2R: l₄√2 = 2R → l₄ = R√2.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 30,
        q: 'Em uma mesma circunferência de raio <strong>R</strong>, qual é a fórmula do <strong>apótema do triângulo equilátero inscrito</strong>?',
        alts: ['R√3', 'R√2/2', 'R√3/2', 'R/2'], correta: 3,
        res: 'No triângulo equilátero inscrito (ângulo central 120°), a₃ = R · cos 60° = R/2.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 30,
        q: 'Numa circunferência de raio <strong>R = 8 cm</strong>, quanto mede o <strong>lado do triângulo equilátero inscrito</strong>?',
        svg: svgPoligono(3, 'R = 8 cm', 'l₃ = R√3', 'a₃ = R/2', 'Triângulo (n = 3)', 'Triângulo equilátero inscrito em circunferência de raio 8 cm'),
        alts: ['8√3 cm', '8√2 cm', '4√3 cm', '8 cm'], correta: 0,
        res: 'l₃ = R√3 = 8√3 cm.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 30,
        q: 'Para a mesma circunferência de raio <strong>R = 8 cm</strong>, quanto mede o <strong>apótema do hexágono regular inscrito</strong>?',
        alts: ['4 cm', '4√3 cm', '4√2 cm', '8 cm'], correta: 1,
        res: 'a₆ = (R√3)/2 = (8√3)/2 = 4√3 cm.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 60,
        q: 'Comparando triângulo equilátero, quadrado e hexágono inscritos na <strong>mesma</strong> circunferência, à medida que <strong>n</strong> cresce (3 → 4 → 6):',
        alts: ['Lado e apótema aumentam', 'Lado e apótema diminuem', 'O lado diminui e o apótema aumenta', 'O lado aumenta e o apótema diminui'], correta: 2,
        res: 'l₃ = R√3 > l₄ = R√2 > l₆ = R (lado diminui); a₃ = R/2 < a₄ = R√2/2 < a₆ = R√3/2 (apótema cresce).' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 60,
        q: 'Qual é a razão entre o <strong>apótema</strong> e o <strong>lado</strong> de um <strong>quadrado inscrito</strong>?',
        alts: ['1', '2', '√2', '1/2 (metade do lado)'], correta: 3,
        res: 'a₄ = (R√2)/2 e l₄ = R√2, portanto a₄ = l₄ / 2.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 60,
        q: 'Um quadrado de lado <strong>6 cm</strong> está inscrito em uma circunferência. Quanto mede o <strong>raio R</strong> dessa circunferência?',
        svg: svgPoligono(4, 'R = ?', 'l₄ = 6 cm', 'l₄ = R√2', 'Quadrado (n = 4)', 'Quadrado de lado 6 cm inscrito em uma circunferência'),
        alts: ['3√2 cm', '6√2 cm', '3 cm', '12 cm'], correta: 0,
        res: 'l₄ = R√2 → 6 = R√2 → R = 6/√2 = (6√2)/2 = 3√2 cm.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 60,
        q: 'Se o <strong>apótema</strong> de um triângulo equilátero inscrito mede <strong>5 cm</strong>, quanto mede o <strong>lado</strong> desse triângulo?',
        alts: ['10 cm', '10√3 cm', '5√3 cm', '15 cm'], correta: 1,
        res: 'a₃ = R/2 = 5 → R = 10 cm. Logo l₃ = R√3 = 10√3 cm.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 90,
        q: 'Um hexágono regular inscrito tem perímetro <strong>24 cm</strong>. Quanto mede o <strong>lado do quadrado</strong> inscrito nessa mesma circunferência?',
        alts: ['4 cm', '8 cm', '4√2 cm', '4√3 cm'], correta: 2,
        res: 'l₆ = 24 ÷ 6 = 4 cm = R. Na mesma circunferência, o quadrado inscrito tem lado l₄ = R√2 = 4√2 cm.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 136–137', tempo: 90,
        q: 'O lado de um triângulo equilátero inscrito em uma circunferência mede <strong>6√3 cm</strong>. Qual é o <strong>apótema do hexágono</strong> inscrito nessa mesma circunferência?',
        alts: ['3 cm', '3√2 cm', '6 cm', '3√3 cm'], correta: 3,
        res: 'l₃ = R√3 = 6√3 → R = 6 cm. Logo a₆ = (R√3)/2 = (6√3)/2 = 3√3 cm.' }
    ]
  };

  // =========================================================================
  // 72. 9ef-l07-mod-138-140 — Perímetro da circunferência e área do círculo (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-138-140'] = {
    titulo: 'Cálculo do perímetro da circunferência e da área do círculo',
    referencia: 'Livro 7 • Grupo 9 • Módulos 138 a 140',
    moduloAnterior: 'Propriedades e relações métricas de polígonos regulares inscritos na circunferência',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 136 e 137',
      titulo: 'O Essencial: Triângulo, Quadrado e Hexágono Inscritos',
      mapaSvg: svgMapa(
        'Inscritos em R', 'lₙ e aₙ',
        'Mapa mental dos Módulos 136 e 137: Relações métricas de polígonos regulares inscritos',
        ['Triângulo (n = 3)', 'l₃ = R√3', 'a₃ = R / 2'],
        ['Quadrado (n = 4)', 'l₄ = R√2', 'a₄ = (R√2) / 2'],
        ['Hexágono (n = 6)', 'l₆ = R (equiláteros)', 'a₆ = (R√3) / 2'],
        ['Dedução Geral', 'Triângulo retângulo', 'R² = aₙ² + (lₙ/2)²']
      ),
      pontos: [
        '<strong>Atalho do hexágono:</strong> no hexágono regular inscrito, o lado é igual ao raio (<code>l<sub>6</sub> = R</code>).',
        '<strong>Tabela em função de R:</strong> triângulo (<code>R√3</code>, <code>R/2</code>), quadrado (<code>R√2</code>, <code>R√2/2</code>), hexágono (<code>R</code>, <code>R√3/2</code>).',
        '<strong>Sem decoreba:</strong> aplique Pitágoras no triângulo retângulo formado por <code>R</code>, <code>a<sub>n</sub></code> e <code>l<sub>n</sub>/2</code>.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 30,
        q: 'Qual é a medida do lado de um <strong>hexágono regular inscrito</strong> em função do raio <strong>R</strong>?',
        alts: ['R', 'R√2', 'R√3', 'R/2'], correta: 0,
        res: 'O hexágono inscrito divide-se em 6 triângulos equiláteros de lado R, portanto l₆ = R.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 30,
        q: 'Em uma circunferência de raio <strong>R</strong>, o apótema do <strong>triângulo equilátero inscrito</strong> vale:',
        alts: ['R', 'R/2', 'R√2/2', 'R√3/2'], correta: 1,
        res: 'Para n = 3, a₃ = R/2.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 30,
        q: 'Qual é o lado do <strong>quadrado inscrito</strong> em uma circunferência de raio <strong>R</strong>?',
        alts: ['R', 'R/2', 'R√2', '2R'], correta: 2,
        res: 'Para n = 4, l₄ = R√2.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 30,
        q: 'Entre os três polígonos inscritos (triângulo, quadrado e hexágono) na mesma circunferência, qual possui o <strong>maior apótema</strong>?',
        alts: ['Triângulo equilátero', 'Quadrado', 'Todos têm o mesmo', 'Hexágono regular'], correta: 3,
        res: 'Quanto maior n, maior o apótema: a₆ = R√3/2 ≈ 0,87R é o maior dos três.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 30,
        q: 'Se <strong>R = 10 cm</strong>, quanto mede o <strong>apótema do quadrado inscrito</strong>?',
        alts: ['5√2 cm', '10√2 cm', '5 cm', '5√3 cm'], correta: 0,
        res: 'a₄ = (R√2)/2 = (10√2)/2 = 5√2 cm.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 60,
        q: 'Para deduzir <strong>l<sub>n</sub></strong> e <strong>a<sub>n</sub></strong> de qualquer polígono regular inscrito, o <strong>raio R</strong> atua no triângulo retângulo como:',
        alts: ['Cateto oposto', 'Hipotenusa', 'Base', 'Altura'], correta: 1,
        res: 'O raio liga o centro ao vértice e fica oposto ao ângulo de 90° formado pelo apótema no lado.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 60,
        q: 'Um triângulo equilátero inscrito tem lado <strong>l₃ = 4√3 cm</strong>. Quanto mede o raio <strong>R</strong>?',
        alts: ['2 cm', '8 cm', '4 cm', '4√3 cm'], correta: 2,
        res: 'R√3 = 4√3 → R = 4 cm.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 136–137', tempo: 60,
        q: 'Qual é o perímetro de um <strong>hexágono regular inscrito</strong> em um círculo de raio <strong>7 cm</strong>?',
        alts: ['21 cm', '28 cm', '49 cm', '42 cm'], correta: 3,
        res: 'l₆ = R = 7 cm. Perímetro = 6 × 7 = 42 cm.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 30,
        q: 'O número irracional <strong>π</strong> (aproximadamente 3,14) é definido em qualquer circunferência como a razão entre:',
        alts: ['Comprimento e diâmetro (C/d)', 'Área e raio', 'Comprimento e raio', 'Raio e diâmetro'], correta: 0,
        res: 'Em toda circunferência, C ÷ d = C ÷ (2r) = π ≈ 3,14159...' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 30,
        q: 'Se o raio de um círculo <strong>dobra (× 2)</strong>, o que acontece com o comprimento da circunferência e com a área do círculo?',
        alts: ['Ambos dobram', 'Comprimento dobra; área quadruplica (× 4)', 'Comprimento quadruplica; área dobra', 'Ambos quadruplicam'], correta: 1,
        res: 'C = 2πr é linear (× 2), enquanto A = πr² é quadrática (× 2² = × 4).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 30,
        q: 'Qual fórmula calcula a área da <strong>coroa circular</strong> (anel) de raio externo <strong>R</strong> e raio interno <strong>r</strong>?',
        svg: svgSetorCoroa('coroa', 'R', 'r', 'Coroa Circular', 'A = π(R² − r²)', 'Coroa circular com raio externo R e raio interno r'),
        alts: ['π(R − r)²', '2π(R − r)', 'π(R² − r²)', 'π(R² + r²)'], correta: 2,
        res: 'Subtraímos a área do círculo menor da área do maior: πR² − πr² = π(R² − r²).' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 30,
        q: 'Em um problema de movimento, <strong>1 volta completa</strong> de uma roda de raio <strong>r</strong> faz o veículo avançar exatamente:',
        alts: ['πr', 'πr²', 'r²', '2πr'], correta: 3,
        res: 'Uma volta completa corresponde ao comprimento total da circunferência da roda: C = 2πr.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 30,
        q: 'Qual é o <strong>comprimento</strong> de uma circunferência de raio <strong>10 cm</strong> (em termos de π)?',
        alts: ['20π cm', '10π cm', '100π cm', '5π cm'], correta: 0,
        res: 'C = 2πr = 2·π·10 = 20π cm.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 30,
        q: 'Qual é a <strong>área</strong> de um círculo de diâmetro <strong>12 cm</strong> (em termos de π)?',
        alts: ['144π cm²', '36π cm²', '24π cm²', '12π cm²'], correta: 1,
        res: 'Se d = 12 cm, então r = 6 cm. Logo A = πr² = π·6² = 36π cm².' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 60,
        q: 'Se o raio de um círculo <strong>triplica (× 3)</strong>, a sua área fica multiplicada por:',
        alts: ['3', '6', '9', '12'], correta: 2,
        res: 'A área depende de r², portanto triplicar o raio multiplica a área por 3² = 9.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 60,
        q: 'Um setor circular com ângulo central de <strong>60°</strong> equivale a qual fração do círculo inteiro?',
        svg: svgSetorCoroa('setor', 'r', '60°', 'Setor Circular', '60° / 360° = 1/6', 'Setor circular com ângulo central de 60 graus'),
        alts: ['1/3', '1/4', '1/5', '1/6'], correta: 3,
        res: '60° / 360° = 1/6 do círculo.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 60,
        q: 'Uma pizza de <strong>30 cm de diâmetro</strong> é dividida em 6 fatias iguais. Qual é o <strong>comprimento da borda (arco)</strong> de 1 fatia?',
        alts: ['5π cm', '10π cm', '15π cm', '30π cm'], correta: 0,
        res: 'r = 15 cm, θ = 60° (1/6). ℓ = (1/6)·2π·15 = 30π/6 = 5π cm (≈ 15,7 cm).' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 60,
        q: 'Qual é a <strong>área de uma fatia</strong> dessa mesma pizza (r = 15 cm, θ = 60°) em termos de π?',
        alts: ['225π cm²', '37,5π cm²', '75π cm²', '15π cm²'], correta: 1,
        res: 'A = (1/6)·π·15² = 225π/6 = 37,5π cm².' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 90,
        q: 'Calcule a área de uma <strong>coroa circular</strong> com raio externo <strong>R = 5 cm</strong> e raio interno <strong>r = 3 cm</strong> (use π ≈ 3,14).',
        alts: ['12,56 cm²', '25,12 cm²', '50,24 cm²', '78,5 cm²'], correta: 2,
        res: 'A = π(5² − 3²) = π(25 − 9) = 16π ≈ 16 × 3,14 = 50,24 cm².' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 138–140', tempo: 90,
        q: 'Uma roda de raio <strong>0,5 m</strong> dá <strong>10 voltas completas</strong>. Qual distância aproximada ela percorre? (Use π ≈ 3,14.)',
        alts: ['15,7 m', '7,85 m', '62,8 m', '31,4 m'], correta: 3,
        res: '1 volta = 2·3,14·0,5 = 3,14 m. Em 10 voltas: 10 × 3,14 = 31,4 m.' }
    ]
  };

  // =========================================================================
  // 73. 9ef-l07-mod-141 — Ângulos na circunferência (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-141'] = {
    titulo: 'Ângulos na circunferência',
    referencia: 'Livro 7 • Grupo 9 • Módulo 141',
    moduloAnterior: 'Cálculo do perímetro da circunferência e da área do círculo',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 138 a 140',
      titulo: 'O Essencial: Comprimento, Área, Setor e Coroa',
      mapaSvg: svgMapa(
        'Circunf. & Círculo', 'π ≈ 3,14',
        'Mapa mental dos Módulos 138 a 140: Perímetro da circunferência e área do círculo',
        ['Total', 'Comprimento: C = 2πr', 'Área: A = πr²'],
        ['Efeito de Escala', 'Raio × 2 → C × 2', 'Raio × 2 → Área × 4'],
        ['Arco e Setor', 'Fração θ / 360°', 'ℓ = θ/360°·2πr | A = θ/360°·πr²'],
        ['Coroa Circular', 'Círculo maior − menor', 'A = π(R² − r²)']
      ),
      pontos: [
        '<strong>Fórmulas base:</strong> comprimento <code>C = 2πr = πd</code> e área <code>A = πr²</code> (mantenha π até o último passo).',
        '<strong>Escala no raio:</strong> dobrar o raio <strong>dobra</strong> o comprimento, mas <strong>quadruplica</strong> a área (<code>2² = 4</code>).',
        '<strong>Partes do círculo:</strong> arco e setor usam a fração <code>θ/360°</code>; a coroa usa <code>π(R² − r²)</code>.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 30,
        q: 'Qual fórmula calcula o <strong>comprimento</strong> de uma circunferência de raio <strong>r</strong>?',
        alts: ['πr²', '2πr', 'πr', '4πr²'], correta: 1,
        res: 'O perímetro (comprimento) da circunferência é C = 2πr = πd.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 30,
        q: 'Se o raio de uma circunferência <strong>dobra</strong>, o seu comprimento fica multiplicado por:',
        alts: ['2', '4', '8', 'π'], correta: 0,
        res: 'Como C = 2πr é proporcional à primeira potência de r, dobrar r dobra C.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 30,
        q: 'A área de uma <strong>coroa circular</strong> de raios <strong>R</strong> (externo) e <strong>r</strong> (interno) é calculada por:',
        alts: ['π(R − r)²', '2π(R − r)', 'π(R² − r²)', 'πR² / r²'], correta: 2,
        res: 'Subtraímos o círculo interno do externo: πR² − πr² = π(R² − r²).' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 30,
        q: 'Um setor circular de ângulo central <strong>90°</strong> representa qual fração do círculo inteiro?',
        alts: ['1/2', '1/3', '1/6', '1/4'], correta: 3,
        res: '90° ÷ 360° = 1/4 do círculo.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 30,
        q: 'Qual é a <strong>área</strong> de um círculo de raio <strong>5 cm</strong> (em termos de π)?',
        alts: ['25π cm²', '10π cm²', '5π cm²', '50π cm²'], correta: 0,
        res: 'A = πr² = π·5² = 25π cm².' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 60,
        q: 'Uma pizza circular é ampliada de <strong>20 cm</strong> para <strong>40 cm</strong> de diâmetro. Quantas vezes a área aumenta?',
        alts: ['2 vezes', '4 vezes', '6 vezes', '8 vezes'], correta: 1,
        res: 'Dobrar o diâmetro dobra o raio; a área é multiplicada por 2² = 4 vezes.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 60,
        q: 'Qual é o <strong>comprimento de um arco</strong> de <strong>90°</strong> em uma circunferência de raio <strong>8 cm</strong>?',
        alts: ['2π cm', '8π cm', '4π cm', '16π cm'], correta: 2,
        res: 'ℓ = (90°/360°)·2π·8 = (1/4)·16π = 4π cm.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 138–140', tempo: 60,
        q: 'Calcule a área de um <strong>semicírculo</strong> de raio <strong>6 cm</strong> (em termos de π).',
        alts: ['36π cm²', '12π cm²', '9π cm²', '18π cm²'], correta: 3,
        res: 'A = (π·6²) / 2 = 36π / 2 = 18π cm².' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 30,
        q: 'Qual é a relação entre o <strong>ângulo inscrito (β)</strong> e o <strong>ângulo central (α)</strong> que enxergam o mesmo arco AB̂?',
        svg: svgAngCirc('central_inscrito', 'α = AB̂', 'β = α/2', 'Central e Inscrito', 'β = AB̂ / 2', 'Ângulo central alfa e ângulo inscrito beta no mesmo arco'),
        alts: ['β = α / 2', 'β = α', 'β = 2α', 'β + α = 180°'], correta: 0,
        res: 'O ângulo central mede o próprio arco (α = AB̂) e o ângulo inscrito mede a metade (β = AB̂/2).' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 30,
        q: 'Todo ângulo inscrito em um <strong>semicírculo</strong> (apoiado no diâmetro, arco de 180°) mede sempre:',
        alts: ['45°', '90°', '60°', '180°'], correta: 1,
        res: 'Como o arco é 180°, o ângulo inscrito vale 180° ÷ 2 = 90° (triângulo retângulo).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 30,
        q: 'Em todo <strong>quadrilátero inscrito</strong> em uma circunferência, os ângulos opostos são sempre:',
        alts: ['Congruentes (iguais)', 'Complementares (90°)', 'Suplementares (180°)', 'Agudos'], correta: 2,
        res: 'Os arcos opostos somam 360°, logo os ângulos inscritos opostos somam 360° ÷ 2 = 180°.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 30,
        q: 'Como é calculado um <strong>ângulo excêntrico interior</strong> formado por duas cordas que se cruzam interceptando os arcos AB̂ e CD̂?',
        alts: ['AB̂ − CD̂', 'AB̂ + CD̂', '(AB̂ − CD̂) / 2', '(AB̂ + CD̂) / 2'], correta: 3,
        res: 'O ângulo excêntrico interior é a média aritmética dos dois arcos: (AB̂ + CD̂)/2.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 30,
        q: 'Se o arco maior AB̂ mede <strong>100°</strong>, quanto mede o <strong>ângulo inscrito</strong> que enxerga esse arco?',
        alts: ['50°', '100°', '200°', '25°'], correta: 0,
        res: 'β = AB̂ ÷ 2 = 100° ÷ 2 = 50°.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 30,
        q: 'Um <strong>ângulo de segmento</strong> (corda + tangente) enxerga um arco de <strong>84°</strong>. Quanto mede esse ângulo?',
        alts: ['84°', '42°', '21°', '168°'], correta: 1,
        res: 'Assim como o inscrito, o ângulo de segmento mede a metade do arco: 84° ÷ 2 = 42°.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 60,
        q: 'Qual fórmula fornece o <strong>ângulo excêntrico exterior</strong> formado por duas secantes traçadas de um ponto externo P (AB̂ &gt; CD̂)?',
        svg: svgAngCirc('exc_ext', 'AB̂', 'CD̂', 'Excêntrico Exterior', 'x = (AB̂ − CD̂) / 2', 'Duas secantes partindo de ponto externo interceptando arcos AB e CD'),
        alts: ['(AB̂ + CD̂) / 2', 'AB̂ − CD̂', '(AB̂ − CD̂) / 2', 'AB̂ / 2'], correta: 2,
        res: 'O ângulo excêntrico exterior é a semidiferença positiva dos arcos interceptados: (AB̂ − CD̂)/2.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 60,
        q: 'Ao deslizar o vértice P de um ângulo inscrito ao longo do mesmo arco (mantendo as extremidades A e B fixas), a medida do ângulo AP̂B:',
        alts: ['Aumenta ao se aproximar de A', 'Diminui ao ficar no topo', 'Torna-se 90° sempre', 'Permanece constante (invariante)'], correta: 3,
        res: 'Todos os ângulos inscritos que enxergam o mesmo arco AB̂ têm a mesma medida: AB̂/2.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 60,
        q: 'Duas cordas se cruzam no interior de uma circunferência determinando arcos opostos de <strong>100°</strong> e <strong>40°</strong>. Quanto mede o <strong>ângulo excêntrico interior</strong>?',
        svg: svgAngCirc('exc_int', 'AB̂ = 100°', 'CD̂ = 40°', 'Excêntrico Interior', 'x = (100° + 40°) / 2', 'Duas cordas cruzadas interceptando arcos de 100 e 40 graus'),
        alts: ['70°', '30°', '60°', '140°'], correta: 0,
        res: 'x = (100° + 40°) ÷ 2 = 140° ÷ 2 = 70°.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 60,
        q: 'Para os mesmos arcos <strong>100°</strong> e <strong>40°</strong>, quanto mede o <strong>ângulo excêntrico exterior</strong>?',
        alts: ['70°', '30°', '60°', '20°'], correta: 1,
        res: 'x = (100° − 40°) ÷ 2 = 60° ÷ 2 = 30°.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 90,
        q: 'Em um quadrilátero inscrito ABCD, os ângulos opostos medem <strong>Â = 2x + 10°</strong> e <strong>Ĉ = 3x + 20°</strong>. Quanto mede <strong>Â</strong>?',
        alts: ['30°', '60°', '70°', '110°'], correta: 2,
        res: 'Â + Ĉ = 180° → 5x + 30° = 180° → 5x = 150° → x = 30°. Logo Â = 2·30° + 10° = 70°.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 141', tempo: 90,
        q: 'Um ângulo excêntrico exterior mede <strong>25°</strong> e o arco menor interceptado mede <strong>30°</strong>. Qual é a medida do <strong>arco maior AB̂</strong>?',
        alts: ['50°', '55°', '70°', '80°'], correta: 3,
        res: '25° = (AB̂ − 30°) / 2 → 50° = AB̂ − 30° → AB̂ = 80°.' }
    ]
  };

  // =========================================================================
  // 74. 9ef-l07-mod-142-143 — Três relações métricas na circunferência (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-142-143'] = {
    titulo: 'Três relações métricas na circunferência',
    referencia: 'Livro 7 • Grupo 9 • Módulos 142 e 143',
    moduloAnterior: 'Ângulos na circunferência',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 141',
      titulo: 'O Essencial: Ângulos na Circunferência',
      mapaSvg: svgMapa(
        'Ângulos na Circ.', 'Central, Inscrito e Exc.',
        'Mapa mental do Módulo 141: Ângulos na circunferência',
        ['Central & Inscrito', 'α = AB̂', 'β = AB̂ / 2'],
        ['Corolários', 'Semicírculo → 90°', 'Quad. inscrito → Â+Ĉ = 180°'],
        ['Exc. Interior', 'Duas cordas cruzadas', 'x = (AB̂ + CD̂) / 2'],
        ['Exc. Exterior', 'Duas secantes de fora', 'x = (AB̂ − CD̂) / 2']
      ),
      pontos: [
        '<strong>Base:</strong> ângulo central mede o arco (<code>α = AB̂</code>); inscrito e de segmento medem a <strong>metade</strong> (<code>AB̂/2</code>).',
        '<strong>Corolários decisivos:</strong> ângulo inscrito em semicírculo mede <strong>90°</strong> e ângulos opostos de quadrilátero inscrito somam <strong>180°</strong>.',
        '<strong>Excêntricos:</strong> interior é a <strong>semissoma</strong> dos arcos; exterior é a <strong>semidiferença</strong>.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 30,
        q: 'Qual é a medida de um <strong>ângulo inscrito</strong> que enxerga um arco de <strong>120°</strong>?',
        alts: ['60°', '120°', '240°', '30°'], correta: 0,
        res: 'O ângulo inscrito mede a metade do arco correspondente: 120° ÷ 2 = 60°.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 30,
        q: 'Um triângulo está inscrito em uma circunferência e um de seus lados é o <strong>diâmetro</strong>. Esse triângulo é sempre:',
        alts: ['Equilátero', 'Retângulo', 'Obtusângulo', 'Isósceles'], correta: 1,
        res: 'O ângulo oposto ao diâmetro está inscrito em um semicírculo (180°), medindo sempre 90°.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 30,
        q: 'Em um quadrilátero inscrito na circunferência, se um ângulo mede <strong>75°</strong>, quanto mede o ângulo <strong>oposto</strong>?',
        alts: ['75°', '15°', '105°', '90°'], correta: 2,
        res: 'Ângulos opostos são suplementares: 180° − 75° = 105°.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 30,
        q: 'Para calcular o <strong>ângulo excêntrico interior</strong> entre duas cordas que se cruzam, usamos a:',
        alts: ['Diferença dos arcos', 'Soma dos arcos', 'Semidiferença dos arcos', 'Semissoma (média) dos arcos'], correta: 3,
        res: 'Excêntrico interior = (AB̂ + CD̂) / 2.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 30,
        q: 'Um ângulo inscrito mede <strong>35°</strong>. Quanto mede o <strong>ângulo central</strong> do mesmo arco?',
        alts: ['70°', '35°', '17,5°', '140°'], correta: 0,
        res: 'O ângulo central é o dobro do inscrito: 2 × 35° = 70°.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 60,
        q: 'Um <strong>ângulo excêntrico exterior</strong> sempre produz medida <strong>menor</strong> que a do excêntrico interior pelos mesmos arcos porque usa:',
        alts: ['Multiplicação em vez de soma', 'Subtração em vez de soma', 'O arco menor duas vezes', 'Divisão por 4'], correta: 1,
        res: 'Com arcos positivos AB̂ > CD̂, (AB̂ − CD̂)/2 é sempre menor que (AB̂ + CD̂)/2.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 60,
        q: 'Duas cordas cruzam-se formando arcos opostos de <strong>80°</strong> e <strong>60°</strong>. Qual é o ângulo excêntrico interior?',
        alts: ['10°', '20°', '70°', '140°'], correta: 2,
        res: '(80° + 60°) ÷ 2 = 140° ÷ 2 = 70°.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 141', tempo: 60,
        q: 'Duas secantes partem de um ponto externo e determinam arcos de <strong>110°</strong> e <strong>50°</strong>. Quanto mede o ângulo formado?',
        alts: ['80°', '60°', '40°', '30°'], correta: 3,
        res: '(110° − 50°) ÷ 2 = 60° ÷ 2 = 30°.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 30,
        q: 'Qual propriedade geométrica demonstra as <strong>três relações métricas na circunferência</strong>?',
        alts: ['Semelhança de triângulos (caso AA)', 'Teorema de Pitágoras apenas', 'Área do setor circular', 'Soma dos ângulos externos'], correta: 0,
        res: 'As três relações vêm da semelhança de triângulos pelo caso AA (ângulos inscritos que enxergam o mesmo arco).' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 30,
        q: 'Na relação entre <strong>duas secantes</strong> traçadas de um ponto externo P, qual é o cuidado fundamental anti-erro?',
        alts: ['Somar os segmentos', 'Usar parte externa × segmento inteiro (PA · PB)', 'Usar parte externa × parte interna (PA · AB)', 'Dividir tudo por 2'], correta: 1,
        res: 'Nunca multiplique parte externa pela interna; é sempre PA (externa) × PB (segmento inteiro = PA + AB).' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 30,
        q: 'Na relação entre uma <strong>secante</strong> (segmentos PA e PB) e uma <strong>tangente</strong> (PT), qual fórmula vale?',
        svg: svgRelMetrica('sec_tan', 'PT', 'PA', 'AB', '', 'Secante e Tangente', 'PT² = PA · PB', 'Relação métrica entre tangente PT e secante PAB'),
        alts: ['PT = PA · PB', 'PT² = PA · AB', 'PT² = PA · PB', 'PT = PA + PB'], correta: 2,
        res: 'O quadrado da tangente é igual ao produto da parte externa pelo segmento inteiro: PT² = PA · PB.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 30,
        q: 'Quando duas <strong>cordas</strong> se cruzam em um ponto interno P, determinando segmentos PA, PB numa corda e PC, PD na outra, temos:',
        alts: ['PA + PB = PC + PD', 'PA / PB = PC · PD', 'PA² + PB² = PC² + PD²', 'PA · PB = PC · PD'], correta: 3,
        res: 'O produto dos dois segmentos de uma corda é igual ao produto dos dois segmentos da outra: PA · PB = PC · PD.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 30,
        q: 'Duas cordas se cruzam no interior de uma circunferência com segmentos <strong>4 cm e 6 cm</strong> na primeira, e <strong>3 cm e x</strong> na segunda. Qual é o valor de <strong>x</strong>?',
        svg: svgRelMetrica('cordas', '4', '6', '3', 'x', 'Duas Cordas', '4 · 6 = 3 · x', 'Duas cordas cruzadas com segmentos 4, 6, 3 e x'),
        alts: ['8 cm', '6 cm', '9 cm', '12 cm'], correta: 0,
        res: '4 · 6 = 3 · x → 24 = 3x → x = 8 cm.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 30,
        q: 'De um ponto externo P, uma tangente mede <strong>PT = 6 cm</strong> e uma secante tem parte externa <strong>PA = 4 cm</strong>. Qual é o comprimento do <strong>segmento inteiro PB</strong>?',
        alts: ['5 cm', '9 cm', '10 cm', '12 cm'], correta: 1,
        res: 'PT² = PA · PB → 6² = 4 · PB → 36 = 4 · PB → PB = 9 cm.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 60,
        q: 'Em uma secante traçada de um ponto externo P com parte externa <strong>PA = 4 cm</strong> e corda interna <strong>AB = 5 cm</strong>, qual valor representa <strong>PB</strong> na fórmula?',
        alts: ['5 cm', '4 cm', '9 cm (4 + 5)', '20 cm (4 × 5)'], correta: 2,
        res: 'PB é o segmento inteiro de P até o segundo ponto de corte: PB = PA + AB = 4 + 5 = 9 cm.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 60,
        q: 'Se uma das duas cordas que se cruzam é um <strong>diâmetro</strong> e a outra é perpendicular a ele, os dois segmentos da corda perpendicular são:',
        alts: ['Um o dobro do outro', 'Sempre iguais ao raio', 'Inversamente proporcionais', 'Iguais entre si (dividida ao meio)'], correta: 3,
        res: 'Todo diâmetro perpendicular a uma corda divide-a ao meio (h² = m · n).' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 60,
        q: 'Se <strong>PT = 6 cm</strong> e a parte externa da secante é <strong>PA = 4 cm</strong>, qual é o comprimento da <strong>corda interna AB</strong>?',
        alts: ['5 cm', '9 cm', '6 cm', '2 cm'], correta: 0,
        res: 'PB = 36 ÷ 4 = 9 cm. Logo a corda interna é AB = PB − PA = 9 − 4 = 5 cm.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 60,
        q: 'Duas secantes partem de P: a primeira tem <strong>PA = 3 cm</strong> e <strong>AB = 9 cm</strong>; a segunda tem <strong>PC = 4 cm</strong>. Quanto mede o segmento inteiro <strong>PD</strong>?',
        svg: svgRelMetrica('secantes', '3', '9', '4', 'CD', 'Duas Secantes', 'PA · PB = PC · PD', 'Duas secantes a partir de um ponto externo P'),
        alts: ['6 cm', '9 cm', '12 cm', '15 cm'], correta: 1,
        res: 'PB = 3 + 9 = 12. PA · PB = PC · PD → 3 · 12 = 4 · PD → 36 = 4 · PD → PD = 9 cm.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 90,
        q: 'Uma secante parte de P com parte externa <strong>PA = 4 cm</strong> e corda interna <strong>AB = 12 cm</strong>. Qual é o comprimento da <strong>tangente PT</strong> traçada do mesmo ponto P?',
        alts: ['4√3 cm', '6 cm', '8 cm', '16 cm'], correta: 2,
        res: 'PB = 4 + 12 = 16 cm. PT² = PA · PB = 4 · 16 = 64 → PT = 8 cm.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142–143', tempo: 90,
        q: 'Duas cordas cruzam-se formando segmentos <strong>x e x + 2</strong> numa corda, e <strong>3 e 8</strong> na outra (x &gt; 0). Qual é o valor de <strong>x</strong>?',
        alts: ['2', '3', '5', '4'], correta: 3,
        res: 'x(x + 2) = 3 · 8 = 24 → x² + 2x − 24 = 0 → (x + 6)(x − 4) = 0. Como x > 0, x = 4.' }
    ]
  };

  // =========================================================================
  // 75. 9ef-l07-mod-144 — Potência de um ponto em relação a uma circunf. (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l07-mod-144'] = {
    titulo: 'Potência de um ponto em relação a uma circunferência',
    referencia: 'Livro 7 • Grupo 9 • Módulo 144',
    moduloAnterior: 'Três relações métricas na circunferência',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 142 e 143',
      titulo: 'O Essencial: Três Relações Métricas na Circunferência',
      mapaSvg: svgMapa(
        'Relações Métricas', 'Caso AA de Semelhança',
        'Mapa mental dos Módulos 142 e 143: Três relações métricas na circunferência',
        ['1ª: Duas Cordas', 'P interno à circunf.', 'PA · PB = PC · PD'],
        ['2ª: Duas Secantes', 'P externo à circunf.', 'PA · PB = PC · PD'],
        ['3ª: Sec. e Tangente', 'P externo à circunf.', 'PT² = PA · PB'],
        ['Regra Anti-Erro', 'Externa × Inteira', 'PB = PA + AB']
      ),
      pontos: [
        '<strong>As 3 fórmulas:</strong> duas cordas (<code>PA·PB = PC·PD</code>), duas secantes (<code>PA·PB = PC·PD</code>) e secante-tangente (<code>PT² = PA·PB</code>).',
        '<strong>Armadilha clássica:</strong> nas secantes, use sempre <strong>parte externa × segmento inteiro</strong> (<code>PB = PA + AB</code>).',
        '<strong>Origem:</strong> todas vêm de semelhança de triângulos pelo caso <strong>AA</strong>.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 30,
        q: 'Na relação entre duas <strong>secantes</strong> traçadas de um ponto externo P, o segmento <strong>PB</strong> é igual a:',
        alts: ['PA + AB (inteiro)', 'AB (corda interna)', 'PA − AB', 'AB / 2'], correta: 0,
        res: 'PB vai do ponto externo P até o segundo corte B, somando parte externa e corda interna.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 30,
        q: 'Na relação entre uma tangente <strong>PT</strong> e uma secante <strong>PAB</strong>, a tangente aparece:',
        alts: ['Multiplicada por 2', 'Elevada ao quadrado (PT²)', 'Dividida por PA', 'Somada a PB'], correta: 1,
        res: 'A 3ª relação métrica afirma PT² = PA · PB.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 30,
        q: 'Qual critério de semelhança garante as relações métricas entre cordas e secantes?',
        alts: ['LLL', 'LAL', 'AA (dois ângulos iguais)', 'ALA'], correta: 2,
        res: 'Ângulos inscritos que enxergam o mesmo arco e opostos pelo vértice garantem o caso AA.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 30,
        q: 'Quando duas cordas se cruzam dentro da circunferência, qual quantidade permanece <strong>igual</strong> para ambas?',
        alts: ['A soma dos segmentos', 'A diferença dos segmentos', 'A razão dos segmentos', 'O produto dos segmentos'], correta: 3,
        res: 'PA · PB = PC · PD.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 30,
        q: 'Duas cordas se cruzam formando segmentos <strong>2 e 9</strong> na primeira e <strong>3 e x</strong> na segunda. Qual é o valor de <strong>x</strong>?',
        alts: ['6', '3', '12', '18'], correta: 0,
        res: '2 · 9 = 3 · x → 18 = 3x → x = 6.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 60,
        q: 'Se duas secantes partem de P e a primeira tem <strong>PA · PB = 36</strong>, qual é o valor de <strong>PC · PD</strong> na segunda secante?',
        alts: ['18', '36', '6', '72'], correta: 1,
        res: 'O produto parte externa × segmento inteiro é constante para qualquer secante por P: PC · PD = 36.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 60,
        q: 'De um ponto externo P, traça-se secante com <strong>PA = 3 cm</strong> e <strong>AB = 9 cm</strong>. Quanto mede <strong>PT²</strong>?',
        alts: ['27', '12', '36', '81'], correta: 2,
        res: 'PB = 3 + 9 = 12. PT² = PA · PB = 3 · 12 = 36.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142–143', tempo: 60,
        q: 'Com <strong>PT = 10 cm</strong> e <strong>PA = 5 cm</strong>, quanto mede a corda interna <strong>AB</strong>?',
        alts: ['20 cm', '10 cm', '5 cm', '15 cm'], correta: 3,
        res: '10² = 5 · PB → PB = 20 cm. Logo AB = 20 − 5 = 15 cm.' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 30,
        q: 'Qual é a fórmula geral da <strong>potência de um ponto P</strong> em relação a uma circunferência de centro O, raio <strong>R</strong> e distância <strong>d = PO</strong>?',
        alts: ['Pot(P) = d² − R²', 'Pot(P) = d + R', 'Pot(P) = d² + R²', 'Pot(P) = R² − d'], correta: 0,
        res: 'A potência de um ponto é definida como o número constante Pot(P) = d² − R².' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 30,
        q: 'Quando a potência de um ponto é <strong>negativa (Pot(P) &lt; 0)</strong>, onde está localizado o ponto P?',
        alts: ['Externo à circunferência', 'Interno à circunferência (d &lt; R)', 'Sobre a circunferência', 'No infinito'], correta: 1,
        res: 'Se d² − R² < 0, então d < R: o ponto P está no interior da circunferência.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 30,
        q: 'Se um ponto P pertence exatamente à circunferência (<strong>d = R</strong>), qual é a sua potência <strong>Pot(P)</strong>?',
        alts: ['R', '2R', '0', '−R²'], correta: 2,
        res: 'Substituindo d = R em Pot(P) = d² − R², obtemos R² − R² = 0.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 30,
        q: 'Para um ponto <strong>externo P</strong>, além de <strong>d² − R²</strong>, a potência <strong>Pot(P)</strong> é igual ao quadrado de qual segmento?',
        alts: ['Do raio R', 'Da corda interna', 'Do diâmetro 2R', 'Da tangente PT (PT²)'], correta: 3,
        res: 'Pelo triângulo retângulo OTP: d² = R² + PT² → PT² = d² − R² = Pot(P).' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 30,
        q: 'Calcule <strong>Pot(P)</strong> para um ponto a distância <strong>d = 10 cm</strong> do centro de uma circunferência de raio <strong>R = 6 cm</strong>.',
        svg: svgTangente90('R = 6', 'd = 10', 'PT = ?', 'Circunferência de raio 6 com ponto P a distância 10 do centro'),
        alts: ['64', '4', '16', '136'], correta: 0,
        res: 'Pot(P) = d² − R² = 10² − 6² = 100 − 36 = 64.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 30,
        q: 'Um ponto P está a <strong>d = 3 cm</strong> do centro de uma circunferência de raio <strong>R = 5 cm</strong>. Qual é sua potência?',
        alts: ['16', '−16', '−2', '34'], correta: 1,
        res: 'Pot(P) = 3² − 5² = 9 − 25 = −16 (ponto interno!).' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 60,
        q: 'Por que a potência de um ponto externo vale <strong>d² − R²</strong> usando a reta que passa pelo <strong>centro O</strong>?',
        alts: ['Porque PA = d e PB = R', 'Porque PA = R e PB = 2R', 'Porque (d − R)(d + R) = d² − R²', 'Porque (d + R)² = d² − R²'], correta: 2,
        res: 'Na reta do diâmetro, PA = d − R e PB = d + R. O produto notável dá (d − R)(d + R) = d² − R².' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 60,
        q: 'Se <strong>Pot(P) = −20</strong> para um ponto interno, qual afirmação é verdadeira para qualquer corda passando por P?',
        alts: ['PA · PB = 0', 'PA + PB = 20', 'PA · PB = −10', '|Pot(P)| = PA · PB = 20'], correta: 3,
        res: 'Para ponto interno, Pot(P) < 0 e seu módulo |Pot(P)| = R² − d² = PA · PB = 20.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 60,
        q: 'A potência de um ponto externo P em relação a uma circunferência é <strong>Pot(P) = 81</strong>. Qual é o comprimento da <strong>tangente PT</strong>?',
        alts: ['9', '40,5', '18', '√82'], correta: 0,
        res: 'PT² = Pot(P) = 81 → PT = √81 = 9.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 60,
        q: 'Uma circunferência tem raio <strong>R = 5 cm</strong> e um ponto externo P tem potência <strong>Pot(P) = 144</strong>. Qual é a distância <strong>d = PO</strong>?',
        alts: ['12 cm', '13 cm', '17 cm', '19 cm'], correta: 1,
        res: 'd² − 5² = 144 → d² = 144 + 25 = 169 → d = 13 cm.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 90,
        q: 'Qual é a potência do <strong>próprio centro O</strong> em relação a uma circunferência de raio <strong>R = 7 cm</strong>?',
        alts: ['0', '49', '−49', '−14'], correta: 2,
        res: 'No centro, d = 0. Logo Pot(O) = 0² − 7² = −49.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 144', tempo: 90,
        q: 'Um ponto P está a <strong>d = 8 cm</strong> do centro de uma circunferência de raio <strong>R = 10 cm</strong>. Se uma corda por P tem um segmento de <strong>4 cm</strong>, quanto mede o outro segmento?',
        alts: ['4 cm', '6 cm', '8 cm', '9 cm'], correta: 3,
        res: 'PA · PB = R² − d² = 10² − 8² = 100 − 64 = 36. Como um segmento é 4, o outro é 36 ÷ 4 = 9 cm.' }
    ]
  };

  // =========================================================================
  // 76. 9ef-l08-mod-145-146 — Organização de dados em tabelas (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l08-mod-145-146'] = {
    titulo: 'Organização de dados em tabelas',
    referencia: 'Livro 8 • Grupo 10 • Módulos 145 e 146',
    moduloAnterior: '',
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 30,
        q: 'Na Estatística, quando a população pesquisada é muito grande, estudamos um subconjunto representativo chamado de:',
        alts: ['Amostra', 'Frequência relativa', 'Rol', 'Intervalo de classe'], correta: 0,
        res: 'Amostra é uma parte representativa retirada da população para viabilizar a pesquisa estatística.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 30,
        q: 'O que é a <strong>frequência absoluta (f<sub>a</sub>)</strong> de um valor em uma pesquisa?',
        alts: ['A porcentagem do total', 'A quantidade de vezes que esse valor aparece', 'A soma de todos os dados', 'A diferença entre máximo e mínimo'], correta: 1,
        res: 'Frequência absoluta é simplesmente a contagem de ocorrências de um valor ou classe.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 30,
        q: 'Nos intervalos de classe <strong>60 ⊢ 65</strong> e <strong>65 ⊢ 70</strong>, a qual classe pertence o valor exato <strong>65</strong>?',
        alts: ['À primeira (60 ⊢ 65)', 'Às duas classes', 'À segunda (65 ⊢ 70)', 'A nenhuma das duas'], correta: 2,
        res: 'A notação a ⊢ b inclui o extremo esquerdo (a) e exclui o direito (b). Logo 65 pertence a 65 ⊢ 70.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 30,
        q: 'Qual é o objetivo principal de ordenar os dados em um <strong>rol</strong> (ordem crescente ou decrescente)?',
        alts: ['Apagar valores repetidos', 'Criar a fonte da tabela', 'Calcular sempre 100%', 'Evidenciar facilmente extremos (mínimo e máximo)'], correta: 3,
        res: 'O rol organiza os dados em sequência, tornando imediatos o valor mínimo, o máximo e a contagem.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 30,
        q: 'Em um prédio de <strong>50 apartamentos</strong>, <strong>13</strong> possuem 2 moradores. Qual é a <strong>frequência relativa (f<sub>r</sub>)</strong>?',
        alts: ['26%', '13%', '37%', '52%'], correta: 0,
        res: 'fr = fa / N = 13 ÷ 50 = 0,26 = 26%.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 30,
        q: 'Uma tabela completa de 40 alunos lista as frequências absolutas 12, 10, 8 e <strong>x</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['8', '10', '12', '20'], correta: 1,
        res: 'A soma das frequências absolutas é o total N = 40: 12 + 10 + 8 = 30 → x = 40 − 30 = 10.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 60,
        q: 'Qual é a soma esperada de todas as <strong>frequências relativas</strong> (em porcentagem) de uma tabela bem construída?',
        alts: ['50%', '360%', '100% (ou 1,00 em decimal)', 'Depende da amostra'], correta: 2,
        res: 'Somando todas as partes do todo, o total de frequências relativas é sempre 100% (1,00).' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 60,
        q: 'Qual elemento <strong>não pode faltar</strong> na anatomia de uma tabela estatística completa?',
        alts: ['Símbolo de π', 'Cor de fundo azul', 'Gráfico de setores junto', 'Título, linhas/colunas identificadas e fonte'], correta: 3,
        res: 'Toda tabela completa exige título claro, organização tabular identificada e fonte confiável dos dados.' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 60,
        q: 'Em uma empresa com <strong>20 funcionários</strong>, os salários foram agrupados como no gráfico abaixo. Qual porcentagem ganha <strong>menos que R$ 2.000,00</strong>?',
        svg: svgBarras(['1k–1,5k', '1,5k–2k', '2k–2,5k', '2,5k+'], [8, 6, 3, 3], 0, 'Funcionários por faixa salarial (N = 20)', 'Gráfico de barras de salários com frequências 8, 6, 3 e 3'),
        alts: ['70%', '40%', '30%', '85%'], correta: 0,
        res: 'Abaixo de R$ 2.000: 8 + 6 = 14 funcionários. fr = 14 ÷ 20 = 0,70 = 70%.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 60,
        q: 'Na mesma empresa de <strong>20 funcionários</strong> (2 na faixa [2.500; 3.000[ e 1 na [3.000; 3.500[), que porcentagem ganha <strong>R$ 2.500,00 ou mais</strong>?',
        alts: ['10%', '15%', '20%', '30%'], correta: 1,
        res: '(2 + 1) ÷ 20 = 3 ÷ 20 = 0,15 = 15%.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 90,
        q: 'Em uma pesquisa com <strong>80 pessoas</strong>, uma categoria tem frequência relativa de <strong>35%</strong>. Qual é sua frequência absoluta?',
        alts: ['24', '26', '28', '35'], correta: 2,
        res: 'fa = 35% de 80 = 0,35 × 80 = 28 pessoas.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–146', tempo: 90,
        q: 'As massas (kg) de um grupo vão de <strong>52 kg</strong> a <strong>82 kg</strong>. Se dividirmos em <strong>6 intervalos de classe</strong> de mesma amplitude, qual é a amplitude de cada classe?',
        alts: ['3 kg', '4 kg', '6 kg', '5 kg'], correta: 3,
        res: 'Amplitude total = 82 − 52 = 30 kg. Dividindo por 6 classes iguais: 30 ÷ 6 = 5 kg.' }
    ]
  };

  // =========================================================================
  // 77. 9ef-l08-mod-147-150 — Estudo de gráficos (CONT)
  // =========================================================================
  window.CMAT_ARENA_BANCO['9ef-l08-mod-147-150'] = {
    titulo: 'Estudo de gráficos',
    referencia: 'Livro 8 • Grupo 10 • Módulos 147 a 150',
    moduloAnterior: 'Organização de dados em tabelas',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 145 e 146',
      titulo: 'O Essencial: Tabelas, Frequências e Classes',
      mapaSvg: svgMapa(
        'Tabelas & Dados', 'Estatística Descritiva',
        'Mapa mental dos Módulos 145 e 146: Organização de dados em tabelas',
        ['População/Amostra', 'Amostra representa', 'Anatomia: título + fonte'],
        ['Rol & Extremos', 'Ordem cresc./decresc.', 'Mínimo e máximo claros'],
        ['Frequências', 'fa = contagem direta', 'fr = (fa / N) · 100%'],
        ['Classes (a ⊢ b)', 'Fecha em a, abre em b', 'b entra na próxima classe!']
      ),
      pontos: [
        '<strong>Frequências:</strong> <code>f<sub>a</sub></code> é a contagem; <code>f<sub>r</sub> = (f<sub>a</sub>/N)·100%</code> (e a soma de todas fecha em <strong>100%</strong>).',
        '<strong>Rol ordenado:</strong> colocar em ordem evidencia de imediato o valor mínimo e o máximo.',
        '<strong>Armadilha de fronteira:</strong> em <code>60 ⊢ 65</code> e <code>65 ⊢ 70</code>, o valor <strong>65</strong> entra na segunda classe.'
      ]
    },
    abertura: [
      { id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 30,
        q: 'Qual fórmula converte a frequência absoluta <strong>f<sub>a</sub></strong> em <strong>frequência relativa percentual</strong>?',
        alts: ['(fa / N) · 100%', 'N / fa', 'fa · N', 'fa + 100'], correta: 0,
        res: 'A frequência relativa divide a contagem pelo total N e multiplica por 100%.' },
      { id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 30,
        q: 'O conjunto de dados colocados em ordem crescente ou decrescente recebe o nome de:',
        alts: ['Amostra', 'Rol', 'Tabela', 'Classe'], correta: 1,
        res: 'Rol é a lista ordenada dos dados coletados.' },
      { id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 30,
        q: 'Na notação de classe <strong>[1.500 ; 2.000[</strong>, o valor <strong>2.000</strong> está:',
        alts: ['Incluído nesta classe', 'Excluído de toda a pesquisa', 'Fora desta classe (entra na seguinte)', 'Dividido ao meio'], correta: 2,
        res: 'O colchete voltado para fora ( [ ) indica extremo aberto: o valor 2.000 não entra aqui.' },
      { id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 30,
        q: 'Quando agrupamos valores contínuos como alturas e salários em tabelas, usamos:',
        alts: ['Apenas médias', 'Setores circulares', 'Amostra zero', 'Intervalos de classe (a ⊢ b)'], correta: 3,
        res: 'Muitos valores distintos de variáveis contínuas são organizados em intervalos de classe.' },
      { id: 'ab-05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 30,
        q: 'Em uma turma de <strong>40 alunos</strong>, <strong>10</strong> escolheram voleibol. Qual é a frequência relativa dessa opção?',
        alts: ['25%', '10%', '40%', '20%'], correta: 0,
        res: '10 ÷ 40 = 0,25 = 25%.' },
      { id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 60,
        q: 'Uma tabela sem <strong>título</strong> e sem <strong>fonte</strong> falha principalmente em:',
        alts: ['Permitir somar frequências', 'Garantir clareza e confiabilidade dos dados', 'Mostrar linhas e colunas', 'Usar números inteiros'], correta: 1,
        res: 'Título e fonte são essenciais para identificar o assunto, o período e a credibilidade dos dados.' },
      { id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 60,
        q: 'Se <strong>fa = 15</strong> corresponde a <strong>30%</strong> do total pesquisado, qual é o tamanho total <strong>N</strong> da amostra?',
        alts: ['30', '45', '50', '60'], correta: 2,
        res: '0,30 · N = 15 → N = 15 ÷ 0,30 = 50.' },
      { id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–146', tempo: 60,
        q: 'Em uma lista com intervalos <strong>[0 ; 4[</strong>, <strong>[4 ; 8[</strong> e <strong>[8 ; 10]</strong>, quantos dados do rol <strong>{2, 4, 7, 8, 10}</strong> pertencem à classe <strong>[4 ; 8[</strong>?',
        alts: ['1 dado', '3 dados', '4 dados', '2 dados (4 e 7)'], correta: 3,
        res: 'Entram valores ≥ 4 e < 8: apenas 4 e 7 (o 8 entra na última classe).' }
    ],
    fechamento: [
      { id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 30,
        q: 'Qual tipo de gráfico é mais adequado para acompanhar a <strong>evolução de uma grandeza ao longo do tempo</strong>?',
        alts: ['Gráfico de segmentos (linhas)', 'Gráfico de setores (pizza)', 'Pirâmide etária', 'Tabela sem título'], correta: 0,
        res: 'O gráfico de segmentos (linhas) evidencia tendências de crescimento e queda ao longo do tempo.' },
      { id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 30,
        q: 'Em um gráfico de <strong>setores (pizza)</strong>, o total de <strong>100%</strong> corresponde a qual ângulo central?',
        alts: ['100°', '360°', '180°', '90°'], correta: 1,
        res: 'A volta completa no círculo corresponde a 360°.' },
      { id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 30,
        q: 'Na leitura crítica de gráficos de colunas, iniciar o eixo vertical <strong>acima do zero (eixo truncado)</strong> tende a:',
        svg: svgBarras(['SP (40%)', 'MG (20%)'], [40, 20], 15, 'Exemplo de eixo truncado (início em 15%)', 'Gráfico de barras com eixo vertical começando em 15 por cento distorcendo proporção'),
        alts: ['Tornar o gráfico mais exato', 'Economizar tinta sem distorção', 'Exagerar visualmente diferenças entre as barras', 'Impedir leitura de porcentagens'], correta: 2,
        res: 'Truncar o eixo vertical quebra a proporcionalidade real das alturas e induz o leitor a erro.' },
      { id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 30,
        q: 'Qual tipo de gráfico utiliza <strong>barras horizontais opostas</strong> por sexo e faixa de idade para representar uma população?',
        alts: ['Gráfico de setores', 'Gráfico de segmentos', 'Histograma simples', 'Pirâmide etária'], correta: 3,
        res: 'A pirâmide etária distribui a população por faixas etárias em barras horizontais opostas para cada sexo.' },
      { id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 30,
        q: 'Em um gráfico de setores, uma categoria corresponde a <strong>25%</strong> do total. Qual é o seu <strong>ângulo central</strong>?',
        alts: ['90°', '45°', '72°', '120°'], correta: 0,
        res: 'θ = 0,25 × 360° = 90°.' },
      { id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 30,
        q: 'Numa campanha de doações, São Paulo contribuiu com <strong>40%</strong>, Rio de Janeiro com <strong>35%</strong> e demais estados com <strong>25%</strong>. Qual é o ângulo central de São Paulo?',
        svg: svgPizza(40, 35, 25, 'SP', 'RJ', 'Outros', 'Gráfico de setores com SP 40%, RJ 35% e Outros 25%'),
        alts: ['126°', '144°', '120°', '108°'], correta: 1,
        res: 'θ = (40 / 100) × 360° = 0,40 × 360° = 144°.' },
      { id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 60,
        q: 'Em um gráfico de <strong>segmentos</strong>, ligar o valor de 2020 ao de 2024 por uma linha reta garante que em 2022 o valor esteve exatamente sobre essa linha?',
        alts: ['Sim, sempre', 'Sim, se a fonte for confiável', 'Não, pois não houve medição nesse instante', 'Não, pois linhas só servem para porcentagens'], correta: 2,
        res: 'O segmento apenas liga dois pontos medidos; não garante o comportamento exato nos intervalos sem medição.' },
      { id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 60,
        q: 'Em um gráfico de colunas correto (eixo no zero), se SP tem <strong>40%</strong> e MG tem <strong>20%</strong>, a coluna de SP deve ter:',
        alts: ['O quádruplo da altura de MG', 'A mesma altura de MG', '20 vezes a altura de MG', 'Exatamente o dobro da altura de MG'], correta: 3,
        res: '40% ÷ 20% = 2: a altura da coluna precisa manter a proporção exata (o dobro).' },
      { id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 60,
        q: 'Qual é o ângulo central do setor do Rio de Janeiro (<strong>35%</strong>) na mesma campanha?',
        alts: ['126°', '105°', '140°', '144°'], correta: 0,
        res: 'θ = 0,35 × 360° = 126°.' },
      { id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 60,
        q: 'Em um gráfico de setores, um setor possui ângulo central de <strong>72°</strong>. A que porcentagem do total ele corresponde?',
        alts: ['15%', '20%', '25%', '30%'], correta: 1,
        res: '(72° ÷ 360°) × 100% = 0,20 × 100% = 20%.' },
      { id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 90,
        q: 'Em uma pesquisa com <strong>120 estudantes</strong>, o setor “Esporte” no gráfico de pizza tem ângulo de <strong>108°</strong>. Quantos estudantes escolheram Esporte?',
        alts: ['24 estudantes', '30 estudantes', '36 estudantes', '42 estudantes'], correta: 2,
        res: 'Fração = 108°/360° = 0,30 (30%). Quantidade = 0,30 × 120 = 36 estudantes.' },
      { id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 147–150', tempo: 90,
        q: 'Em um gráfico de colunas sem eixo truncado, a barra A (<strong>25 unidades</strong>) tem altura de <strong>4 cm</strong>. Qual deve ser a altura da barra B (<strong>75 unidades</strong>)?',
        alts: ['8 cm', '10 cm', '15 cm', '12 cm'], correta: 3,
        res: 'Como 75 = 3 × 25, pela proporcionalidade direta a altura deve ser 3 × 4 cm = 12 cm.' }
    ]
  };
})();
