/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (8º Ano • Coleção Infinito 2027)
   Bloco 6: Livro 8 (Cap. 21 — Circunferência, círculo e seus elementos)
            + Livro 9 (Cap. 22 — Contagem e probabilidade)
   15 módulos (2 openers + 13 continuações) • 284 questões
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

  function svgPlanoDist(lblA, lblB, dxLbl, dyLbl, hipLbl, aria) {
    return svgShell(
      '<line x1="78" y1="104" x2="210" y2="104" stroke="#2563EB" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<line x1="210" y1="104" x2="210" y2="34" stroke="#7C3AED" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<rect x="198" y="92" width="12" height="12" fill="none" stroke="#334155" stroke-width="1.5"/>' +
      '<line x1="78" y1="104" x2="210" y2="34" stroke="#DC2626" stroke-width="3"/>' +
      '<circle cx="78" cy="104" r="5.5" fill="#1D4ED8" stroke="#fff" stroke-width="1.6"/>' +
      '<circle cx="210" cy="34" r="5.5" fill="#059669" stroke="#fff" stroke-width="1.6"/>' +
      '<text x="72" y="121" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">' + esc(lblA) + '</text>' +
      '<text x="210" y="23" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">' + esc(lblB) + '</text>' +
      '<text x="144" y="121" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#2563EB">' + esc(dxLbl) + '</text>' +
      '<text x="220" y="74" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#6D28D9">' + esc(dyLbl) + '</text>' +
      '<text x="128" y="61" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#DC2626">' + esc(hipLbl) + '</text>' +
      '<rect x="272" y="42" width="128" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>' +
      '<text x="336" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">Pitágoras no plano</text>' +
      '<text x="336" y="85" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">d² = Δx² + Δy²</text>',
      aria
    );
  }

  function svgPontoCirc(rel, rLbl, dLbl, aria) {
    var px = rel === 'interno' ? 148 : (rel === 'sobre' ? 174 : 204);
    var py = rel === 'interno' ? 56 : (rel === 'sobre' ? 70 : 48);
    var tag = rel === 'interno' ? 'd < r (interno)' : (rel === 'sobre' ? 'd = r (na linha)' : 'd > r (externo)');
    var cor = rel === 'interno' ? '#059669' : (rel === 'sobre' ? '#2563EB' : '#DC2626');
    return svgShell(
      '<circle cx="128" cy="70" r="46" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
      '<circle cx="128" cy="70" r="3.4" fill="#0F172A"/>' +
      '<text x="116" y="84" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0F172A">O</text>' +
      '<line x1="128" y1="70" x2="128" y2="24" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4 2"/>' +
      '<text x="134" y="44" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#475569">' + esc(rLbl) + '</text>' +
      '<line x1="128" y1="70" x2="' + px + '" y2="' + py + '" stroke="' + cor + '" stroke-width="2"/>' +
      '<circle cx="' + px + '" cy="' + py + '" r="5" fill="' + cor + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="' + (px + 10) + '" y="' + (py + 4) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="' + cor + '">P</text>' +
      '<rect x="242" y="38" width="154" height="64" rx="8" fill="#FFFFFF" stroke="' + cor + '" stroke-width="1.8"/>' +
      '<text x="319" y="61" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(dLbl) + '</text>' +
      '<text x="319" y="82" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="' + cor + '">' + esc(tag) + '</text>',
      aria
    );
  }

  function svgCorda(rLbl, dLbl, mLbl, tag, aria) {
    return svgShell(
      '<circle cx="136" cy="72" r="50" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.4"/>' +
      '<line x1="96" y1="102" x2="176" y2="102" stroke="#059669" stroke-width="3"/>' +
      '<line x1="136" y1="72" x2="136" y2="102" stroke="#7C3AED" stroke-width="2.2"/>' +
      '<line x1="136" y1="72" x2="176" y2="102" stroke="#DC2626" stroke-width="2.2"/>' +
      '<rect x="136" y="92" width="10" height="10" fill="none" stroke="#334155" stroke-width="1.4"/>' +
      '<circle cx="136" cy="72" r="3.4" fill="#0F172A"/>' +
      '<circle cx="96" cy="102" r="3.4" fill="#059669"/>' +
      '<circle cx="176" cy="102" r="3.4" fill="#059669"/>' +
      '<text x="128" y="68" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0F172A">O</text>' +
      '<text x="128" y="90" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#6D28D9">' + esc(dLbl) + '</text>' +
      '<text x="166" y="82" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#DC2626">' + esc(rLbl) + '</text>' +
      '<text x="156" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(mLbl) + '</text>' +
      '<text x="90" y="106" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">A</text>' +
      '<text x="184" y="106" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">B</text>' +
      '<rect x="228" y="42" width="168" height="58" rx="8" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.6"/>' +
      '<text x="312" y="64" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#5B21B6">Raio ⊥ corda AB</text>' +
      '<text x="312" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#1E293B">' + esc(tag) + '</text>',
      aria
    );
  }

  function svgParteCirc(tipo, l1, l2, aria) {
    var fig = '';
    if (tipo === 'setor') {
      fig = '<circle cx="130" cy="72" r="48" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.8"/>' +
        '<path d="M 130 72 L 130 24 A 48 48 0 0 1 178 72 Z" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2.4"/>' +
        '<rect x="130" y="60" width="12" height="12" fill="none" stroke="#1E3A8A" stroke-width="1.5"/>' +
        '<circle cx="130" cy="72" r="3.2" fill="#0F172A"/>';
    } else if (tipo === 'segmento') {
      fig = '<circle cx="130" cy="72" r="48" fill="#F1F5F9" stroke="#1D4ED8" stroke-width="2"/>' +
        '<path d="M 88 48 A 48 48 0 0 1 172 48 Z" fill="#C4B5FD" stroke="#6D28D9" stroke-width="2.4"/>' +
        '<circle cx="130" cy="72" r="3" fill="#0F172A"/>';
    } else {
      fig = '<circle cx="130" cy="72" r="50" fill="#A7F3D0" stroke="#047857" stroke-width="2.4"/>' +
        '<circle cx="130" cy="72" r="28" fill="#FFFFFF" stroke="#059669" stroke-width="2.2"/>' +
        '<circle cx="130" cy="72" r="3.2" fill="#0F172A"/>' +
        '<line x1="130" y1="72" x2="158" y2="72" stroke="#059669" stroke-width="1.8"/>' +
        '<line x1="130" y1="72" x2="130" y2="22" stroke="#047857" stroke-width="1.8"/>' +
        '<text x="145" y="67" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#047857">r</text>' +
        '<text x="122" y="46" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#047857">R</text>';
    }
    return svgShell(
      fig +
      '<rect x="216" y="40" width="180" height="62" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>' +
      '<text x="306" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="900" fill="#0F172A">' + esc(l1) + '</text>' +
      '<text x="306" y="86" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#1D4ED8">' + esc(l2) + '</text>',
      aria
    );
  }

  function svgRetaCirc(tipo, rLbl, dLbl, aria) {
    var lx = tipo === 'secante' ? 156 : (tipo === 'tangente' ? 178 : 204);
    var cor = tipo === 'secante' ? '#2563EB' : (tipo === 'tangente' ? '#059669' : '#DC2626');
    var pts = tipo === 'secante'
      ? '<circle cx="156" cy="36" r="4" fill="#2563EB"/><circle cx="156" cy="108" r="4" fill="#2563EB"/>'
      : (tipo === 'tangente' ? '<circle cx="178" cy="72" r="4.5" fill="#059669"/><rect x="167" y="61" width="11" height="11" fill="none" stroke="#047857" stroke-width="1.4"/>' : '');
    var nome = tipo === 'secante' ? 'Secante (2 pts)' : (tipo === 'tangente' ? 'Tangente (1 pt)' : 'Externa (0 pts)');
    return svgShell(
      '<circle cx="132" cy="72" r="46" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
      '<line x1="' + lx + '" y1="16" x2="' + lx + '" y2="128" stroke="' + cor + '" stroke-width="2.8"/>' +
      '<line x1="132" y1="72" x2="' + lx + '" y2="72" stroke="#64748B" stroke-width="1.8" stroke-dasharray="4 2"/>' +
      '<circle cx="132" cy="72" r="3.4" fill="#0F172A"/>' + pts +
      '<text x="122" y="76" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0F172A">O</text>' +
      '<rect x="234" y="38" width="162" height="66" rx="8" fill="#FFFFFF" stroke="' + cor + '" stroke-width="1.8"/>' +
      '<text x="315" y="60" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="' + cor + '">' + esc(nome) + '</text>' +
      '<text x="315" y="80" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(rLbl) + ' • ' + esc(dLbl) + '</text>',
      aria
    );
  }

  function svgDuasCirc(tipo, l1, l2, aria) {
    var inner = '';
    if (tipo === 'externas') {
      inner = '<circle cx="84" cy="72" r="36" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="182" cy="72" r="24" fill="#D1FAE5" stroke="#047857" stroke-width="2.2"/>' +
        '<line x1="84" y1="72" x2="182" y2="72" stroke="#0F172A" stroke-width="1.6" stroke-dasharray="4 2"/>';
    } else if (tipo === 'tang_ext') {
      inner = '<circle cx="90" cy="72" r="38" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="154" cy="72" r="26" fill="#D1FAE5" stroke="#047857" stroke-width="2.2"/>' +
        '<circle cx="128" cy="72" r="3.8" fill="#DC2626"/>';
    } else if (tipo === 'secantes') {
      inner = '<circle cx="104" cy="72" r="38" fill="#DBEAFE" fill-opacity="0.7" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="152" cy="72" r="30" fill="#EDE9FE" fill-opacity="0.7" stroke="#6D28D9" stroke-width="2.2"/>';
    } else if (tipo === 'tang_int') {
      inner = '<circle cx="124" cy="72" r="46" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="144" cy="72" r="26" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>' +
        '<circle cx="170" cy="72" r="3.8" fill="#DC2626"/>';
    } else if (tipo === 'internas') {
      inner = '<circle cx="124" cy="72" r="46" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="138" cy="72" r="22" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.2"/>';
    } else {
      inner = '<circle cx="124" cy="72" r="46" fill="#EDE9FE" stroke="#6D28D9" stroke-width="2.2"/>' +
        '<circle cx="124" cy="72" r="25" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<circle cx="124" cy="72" r="3.5" fill="#0F172A"/>';
    }
    return svgShell(
      inner +
      '<rect x="224" y="38" width="174" height="66" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>' +
      '<text x="311" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#0F172A">' + esc(l1) + '</text>' +
      '<text x="311" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1D4ED8">' + esc(l2) + '</text>',
      aria
    );
  }

  function svgTangentesExt(paLbl, pbLbl, rLbl, poLbl, aria) {
    return svgShell(
      '<circle cx="118" cy="72" r="42" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
      '<line x1="258" y1="72" x2="132" y2="32" stroke="#059669" stroke-width="2.6"/>' +
      '<line x1="258" y1="72" x2="132" y2="112" stroke="#059669" stroke-width="2.6"/>' +
      '<line x1="118" y1="72" x2="132" y2="32" stroke="#64748B" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<line x1="118" y1="72" x2="132" y2="112" stroke="#64748B" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<line x1="118" y1="72" x2="258" y2="72" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<circle cx="118" cy="72" r="3.4" fill="#0F172A"/>' +
      '<circle cx="132" cy="32" r="4" fill="#059669"/>' +
      '<circle cx="132" cy="112" r="4" fill="#059669"/>' +
      '<circle cx="258" cy="72" r="4.5" fill="#DC2626"/>' +
      '<text x="108" y="76" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0F172A">O</text>' +
      '<text x="134" y="23" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">A</text>' +
      '<text x="134" y="127" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">B</text>' +
      '<text x="268" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#DC2626">P</text>' +
      '<text x="198" y="42" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(paLbl) + '</text>' +
      '<text x="198" y="109" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(pbLbl) + '</text>' +
      '<text x="115" y="54" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#334155">' + esc(rLbl) + '</text>' +
      '<text x="196" y="68" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#DC2626">' + esc(poLbl) + '</text>' +
      '<rect x="292" y="44" width="108" height="54" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.6"/>' +
      '<text x="346" y="66" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#047857">PA = PB</text>' +
      '<text x="346" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="700" fill="#334155">OA ⊥ PA (90°)</text>',
      aria
    );
  }

  function svgPitot(ab, bc, cd, ad, aria) {
    return svgShell(
      '<circle cx="150" cy="72" r="39" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
      '<polygon points="98,33 196,33 212,111 88,111" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>' +
      '<text x="147" y="25" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">' + esc(ab) + '</text>' +
      '<text x="214" y="75" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">' + esc(bc) + '</text>' +
      '<text x="150" y="126" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E3A8A">' + esc(cd) + '</text>' +
      '<text x="82" y="75" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#047857">' + esc(ad) + '</text>' +
      '<text x="90" y="31" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#334155">A</text>' +
      '<text x="199" y="31" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#334155">B</text>' +
      '<text x="215" y="116" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#334155">C</text>' +
      '<text x="77" y="116" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="900" fill="#334155">D</text>' +
      '<rect x="262" y="40" width="136" height="62" rx="8" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.6"/>' +
      '<text x="330" y="63" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#B45309">Teorema de Pitot</text>' +
      '<text x="330" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E293B">AB + CD = BC + AD</text>',
      aria
    );
  }

  function svgArcoCentral(angDeg, lbl, l2, aria) {
    var rad = (angDeg * Math.PI) / 180;
    var r = 46, cx = 132, cy = 72;
    var x1 = cx + r, y1 = cy;
    var x2 = cx + r * Math.cos(-rad), y2 = cy + r * Math.sin(-rad);
    var large = angDeg > 180 ? 1 : 0;
    return svgShell(
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>' +
      '<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 ' + large + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="#DBEAFE" fill-opacity="0.7" stroke="none"/>' +
      '<path d="M ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 ' + large + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" fill="none" stroke="#DC2626" stroke-width="4"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#1D4ED8" stroke-width="2"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#1D4ED8" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.4" fill="#0F172A"/>' +
      '<text x="120" y="84" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0F172A">O</text>' +
      '<text x="184" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1D4ED8">A</text>' +
      '<text x="' + (x2 + 6).toFixed(1) + '" y="' + (y2 - 4).toFixed(1) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1D4ED8">B</text>' +
      '<rect x="224" y="38" width="174" height="66" rx="8" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.6"/>' +
      '<text x="311" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#DC2626">' + esc(lbl) + '</text>' +
      '<text x="311" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#334155">' + esc(l2) + '</text>',
      aria
    );
  }

  function svgAngInscrito(tipo, l1, l2, aria) {
    var inner = '';
    if (tipo === 'inscrito') {
      inner = '<circle cx="132" cy="72" r="46" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<path d="M 164 104 A 46 46 0 0 1 100 104" fill="none" stroke="#DC2626" stroke-width="3.6"/>' +
        '<line x1="132" y1="26" x2="100" y2="104" stroke="#7C3AED" stroke-width="2.2"/>' +
        '<line x1="132" y1="26" x2="164" y2="104" stroke="#7C3AED" stroke-width="2.2"/>' +
        '<line x1="132" y1="72" x2="100" y2="104" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="3 2"/>' +
        '<line x1="132" y1="72" x2="164" y2="104" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="3 2"/>' +
        '<circle cx="132" cy="72" r="3" fill="#0F172A"/>' +
        '<circle cx="132" cy="26" r="3.6" fill="#7C3AED"/>' +
        '<text x="132" y="18" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#6D28D9">V</text>' +
        '<text x="90" y="114" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#DC2626">A</text>' +
        '<text x="168" y="114" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#DC2626">B</text>';
    } else if (tipo === 'segmento') {
      inner = '<circle cx="132" cy="68" r="44" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="68" y1="112" x2="196" y2="112" stroke="#059669" stroke-width="2.6"/>' +
        '<line x1="132" y1="112" x2="174" y2="52" stroke="#7C3AED" stroke-width="2.6"/>' +
        '<path d="M 132 112 A 44 44 0 0 0 174 52" fill="none" stroke="#DC2626" stroke-width="3.6"/>' +
        '<circle cx="132" cy="112" r="3.8" fill="#059669"/>' +
        '<text x="132" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#047857">A (tangência)</text>' +
        '<text x="180" y="50" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#6D28D9">B</text>';
    } else {
      inner = '<circle cx="132" cy="72" r="46" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="86" y1="72" x2="178" y2="72" stroke="#0F172A" stroke-width="2.6"/>' +
        '<line x1="86" y1="72" x2="132" y2="26" stroke="#7C3AED" stroke-width="2.4"/>' +
        '<line x1="178" y1="72" x2="132" y2="26" stroke="#7C3AED" stroke-width="2.4"/>' +
        '<text x="132" y="47" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#DC2626">90°</text>' +
        '<circle cx="132" cy="72" r="3" fill="#0F172A"/>' +
        '<text x="76" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0F172A">A</text>' +
        '<text x="184" y="76" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0F172A">B</text>' +
        '<text x="132" y="18" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#6D28D9">C</text>';
    }
    return svgShell(
      inner +
      '<rect x="218" y="38" width="180" height="66" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.6"/>' +
      '<text x="308" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#5B21B6">' + esc(l1) + '</text>' +
      '<text x="308" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E293B">' + esc(l2) + '</text>',
      aria
    );
  }

  function svgExcentrico(tipo, l1, l2, aria) {
    var inner = '';
    if (tipo === 'interior') {
      inner = '<circle cx="128" cy="72" r="46" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="90" y1="45" x2="170" y2="92" stroke="#7C3AED" stroke-width="2.4"/>' +
        '<line x1="96" y1="104" x2="162" y2="40" stroke="#059669" stroke-width="2.4"/>' +
        '<circle cx="124" cy="72" r="4" fill="#DC2626"/>' +
        '<text x="124" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">x</text>';
    } else {
      inner = '<circle cx="114" cy="72" r="42" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="2.2"/>' +
        '<line x1="214" y1="72" x2="94" y2="34" stroke="#7C3AED" stroke-width="2.2"/>' +
        '<line x1="214" y1="72" x2="94" y2="110" stroke="#059669" stroke-width="2.2"/>' +
        '<circle cx="214" cy="72" r="4" fill="#DC2626"/>' +
        '<text x="200" y="66" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#DC2626">y</text>';
    }
    return svgShell(
      inner +
      '<rect x="234" y="38" width="166" height="66" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.6"/>' +
      '<text x="317" y="62" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#0F172A">' + esc(l1) + '</text>' +
      '<text x="317" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1D4ED8">' + esc(l2) + '</text>',
      aria
    );
  }

  function svgQuadInscrito(a, b, c, d, aria) {
    return svgShell(
      '<circle cx="132" cy="72" r="46" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="2.2"/>' +
      '<polygon points="104,35 170,46 164,106 90,88" fill="#EDE9FE" fill-opacity="0.55" stroke="#6D28D9" stroke-width="2.4"/>' +
      '<text x="98" y="28" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#5B21B6">A=' + esc(a) + '</text>' +
      '<text x="180" y="42" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#047857">B=' + esc(b) + '</text>' +
      '<text x="172" y="118" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#5B21B6">C=' + esc(c) + '</text>' +
      '<text x="78" y="96" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="900" fill="#047857">D=' + esc(d) + '</text>' +
      '<rect x="234" y="40" width="166" height="62" rx="8" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.6"/>' +
      '<text x="317" y="63" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#5B21B6">Opostos suplementares</text>' +
      '<text x="317" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1E293B">Â+Ĉ = 180° • B̂+D̂ = 180°</text>',
      aria
    );
  }

  function svgSlotsPFC(slots, lbls, resLbl, aria) {
    var n = slots.length;
    var w = 68, gap = 24;
    var startX = 210 - ((n * w + (n - 1) * gap) / 2);
    var inner = '';
    for (var i = 0; i < n; i++) {
      var x = startX + i * (w + gap);
      inner += '<rect x="' + x.toFixed(1) + '" y="36" width="' + w + '" height="44" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="20" font-weight="900" fill="#1D4ED8">' + esc(slots[i]) + '</text>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="96" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#334155">' + esc(lbls[i]) + '</text>';
      if (i < n - 1) {
        inner += '<text x="' + (x + w + gap / 2).toFixed(1) + '" y="65" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#DC2626">×</text>';
      }
    }
    inner += '<text x="210" y="122" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#047857">' + esc(resLbl) + '</text>';
    return svgShell(inner, aria);
  }

  function svgUrna(bolas, legenda, aria) {
    var inner = '<path d="M 52 34 L 52 108 Q 52 118 64 118 L 212 118 Q 224 118 224 108 L 224 34" fill="#fff" stroke="#334155" stroke-width="2.4"/>' +
      '<ellipse cx="138" cy="34" rx="86" ry="7" fill="#E2E8F0" stroke="#334155" stroke-width="1.6"/>';
    var n = bolas.length;
    var step = Math.min(28, 134 / Math.max(1, n));
    var startX = 138 - ((n - 1) * step) / 2;
    for (var i = 0; i < n; i++) {
      var cx = startX + i * step;
      var cy = (i % 2 === 0) ? 94 : 68;
      inner += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy + '" r="12" fill="' + bolas[i].c + '" stroke="#fff" stroke-width="1.8"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="800" fill="#fff">' + esc(bolas[i].t) + '</text>';
    }
    inner += '<rect x="246" y="34" width="154" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>';
    for (var j = 0; j < legenda.length; j++) {
      inner += '<text x="323" y="' + (56 + j * 18) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="' + legenda[j].c + '">' + esc(legenda[j].t) + '</text>';
    }
    return svgShell(inner, aria);
  }

  function svgDadosSoma(alvo, aria) {
    var inner = '<text x="210" y="16" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#0F172A">Matriz 6×6 de dois dados — Soma = ' + alvo + '</text>';
    var x0 = 60, y0 = 24, cw = 26, ch = 16;
    var fav = 0;
    for (var r = 1; r <= 6; r++) {
      for (var c = 1; c <= 6; c++) {
        var s = r + c;
        var hit = (s === alvo);
        if (hit) fav++;
        var rx = x0 + (c - 1) * cw;
        var ry = y0 + (r - 1) * ch;
        inner += '<rect x="' + rx + '" y="' + ry + '" width="' + (cw - 2) + '" height="' + (ch - 2) + '" rx="3" fill="' + (hit ? '#2563EB' : '#E2E8F0') + '"/>' +
          '<text x="' + (rx + (cw - 2) / 2) + '" y="' + (ry + 11) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="800" fill="' + (hit ? '#FFFFFF' : '#334155') + '">' + s + '</text>';
      }
    }
    inner += '<rect x="242" y="42" width="154" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>' +
      '<text x="319" y="64" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#1D4ED8">Favoráveis: ' + fav + '</text>' +
      '<text x="319" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#334155">Total n(Ω) = 36</text>';
    return svgShell(inner, aria);
  }

  function svgBarras(dados, titulo, aria) {
    var maxV = 0;
    for (var i = 0; i < dados.length; i++) if (dados[i].v > maxV) maxV = dados[i].v;
    var baseY = 108, topY = 34, hMax = baseY - topY;
    var inner = '<text x="210" y="19" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0F172A">' + esc(titulo) + '</text>' +
      '<line x1="48" y1="' + topY + '" x2="48" y2="' + baseY + '" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="48" y1="' + baseY + '" x2="386" y2="' + baseY + '" stroke="#334155" stroke-width="1.8"/>';
    var n = dados.length;
    var slot = 310 / n;
    var bw = Math.min(48, slot * 0.56);
    var cores = ['#2563EB', '#10B981', '#7C3AED', '#F59E0B'];
    for (var j = 0; j < n; j++) {
      var d = dados[j];
      var bh = (d.v / Math.max(1, maxV)) * (hMax - 6);
      var bx = 62 + j * slot + (slot - bw) / 2;
      var by = baseY - bh;
      inner += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + cores[j % cores.length] + '"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#0F172A">' + d.v + '</text>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (baseY + 14) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#334155">' + esc(d.l) + '</text>';
    }
    return svgShell(inner, aria);
  }

  // =========================================================================
  // 1. 8ef-l08-mod-157 (OPENER) — Distância entre dois pontos
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-157'] = {
    titulo: 'Distância entre dois pontos',
    referencia: 'Livro 8 • Grupo 11 • Módulo 157',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 30,
        q: 'Geometricamente, o que representa a <strong>distância d(A, B)</strong> entre dois pontos distintos A e B no plano?',
        alts: [
          'O comprimento do segmento de reta que une A e B.',
          'A soma das coordenadas x e y de A.',
          'O comprimento de qualquer curva que passe por A e B.',
          'A área do quadrado construído sobre AB.'
        ],
        correta: 0,
        res: 'A distância entre dois pontos é o menor caminho entre eles, isto é, a medida do segmento reto AB.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 30,
        q: 'Uma <strong>circunferência</strong> de centro O e raio r é exatamente o conjunto de todos os pontos P do plano tais que:',
        alts: [
          'd(P, O) &lt; r',
          'd(P, O) &gt; r',
          'd(P, O) = r',
          'd(P, O) = 2r'
        ],
        correta: 2,
        res: 'Todos os pontos da circunferência são equidistantes do centro O, com distância exatamente igual ao raio r.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 30,
        q: 'Um ponto P está <strong>no interior</strong> de uma circunferência de centro O e raio r quando:',
        alts: [
          'd(P, O) = r',
          'd(P, O) &lt; r',
          'd(P, O) &gt; r',
          'd(P, O) = 3r'
        ],
        correta: 1,
        res: 'Se a distância de P até o centro O é menor que o raio r, o ponto P é interno à circunferência.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 30,
        q: 'Qual teorema fundamenta a fórmula <strong>d(A, B) = √[(x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²]</strong> no plano cartesiano?',
        alts: [
          'Teorema de Tales',
          'Teorema de Pitot',
          'Teorema do Ângulo Externo',
          'Teorema de Pitágoras'
        ],
        correta: 3,
        res: 'Os deslocamentos horizontal (Δx) e vertical (Δy) formam os catetos de um triângulo retângulo cuja hipotenusa é d(A, B).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 30,
        q: 'Observe o diagrama. Qual é a distância entre os pontos <strong>A(1, 1)</strong> e <strong>B(4, 5)</strong>?',
        svg: svgPlanoDist('A(1,1)', 'B(4,5)', 'Δx = 3', 'Δy = 4', 'd = ?', 'Triângulo retângulo com catetos 3 e 4 para distância entre A(1,1) e B(4,5)'),
        alts: [
          '7 unidades',
          '5 unidades',
          '12 unidades',
          '25 unidades'
        ],
        correta: 1,
        res: 'Δx = 4 − 1 = 3 e Δy = 5 − 1 = 4. Por Pitágoras, d = √(3² + 4²) = √(9 + 16) = √25 = 5.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 30,
        q: 'Uma circunferência tem raio <strong>r = 6 cm</strong>. Se um ponto P está a <strong>8 cm</strong> do centro O, ele é:',
        svg: svgPontoCirc('externo', 'r = 6 cm', 'd(P,O) = 8 cm', 'Ponto P externo a uma circunferência de raio 6 cm'),
        alts: [
          'Externo à circunferência.',
          'Interno à circunferência.',
          'Pertencente à circunferência.',
          'O próprio centro O.'
        ],
        correta: 0,
        res: 'Como d(P, O) = 8 cm &gt; r = 6 cm, o ponto P fica fora (externo) da circunferência.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 60,
        q: 'O que acontece com o valor da distância d(A, B) quando <strong>trocamos a ordem</strong> dos pontos e calculamos d(B, A)?',
        alts: [
          'O valor muda de sinal (fica negativo).',
          'O valor dobra.',
          'O valor permanece exatamente igual.',
          'O valor é dividido por 2.'
        ],
        correta: 2,
        res: 'Como Δx e Δy são elevados ao quadrado, (xA − xB)² = (xB − xA)²; logo d(B, A) = d(A, B).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 60,
        q: 'Se dois pontos têm a <strong>mesma ordenada y</strong> (y<sub>A</sub> = y<sub>B</sub>), a distância entre eles é obtida por:',
        alts: [
          'd = |x<sub>B</sub> + x<sub>A</sub>|',
          'd = |y<sub>B</sub> − y<sub>A</sub>|',
          'd = 0 sempre',
          'd = |x<sub>B</sub> − x<sub>A</sub>|'
        ],
        correta: 3,
        res: 'Quando Δy = 0, o segmento é horizontal e d = √[(xB − xA)²] = |xB − xA|.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 60,
        q: 'Calcule a distância entre os pontos <strong>A(1, 2)</strong> e <strong>B(7, 10)</strong> no plano cartesiano.',
        svg: svgPlanoDist('A(1,2)', 'B(7,10)', 'Δx = 6', 'Δy = 8', 'd = ?', 'Triângulo retângulo com catetos 6 e 8 entre A(1,2) e B(7,10)'),
        alts: [
          '14 unidades',
          '12 unidades',
          '10 unidades',
          '8 unidades'
        ],
        correta: 2,
        res: 'Δx = 7 − 1 = 6 e Δy = 10 − 2 = 8. Logo d = √(6² + 8²) = √(36 + 64) = √100 = 10 unidades.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 60,
        q: 'Uma circunferência tem centro <strong>O(0, 0)</strong> e raio <strong>r = 5</strong>. O ponto <strong>P(3, 4)</strong> está:',
        alts: [
          'Exatamente sobre a circunferência.',
          'No interior da circunferência.',
          'No exterior da circunferência.',
          'A 7 unidades da origem.'
        ],
        correta: 0,
        res: 'd(P, O) = √(3² + 4²) = √25 = 5. Como d = r, o ponto P pertence à circunferência.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 90,
        q: 'Uma circunferência tem centro <strong>O(2, −1)</strong> e raio <strong>r = 10</strong>. Qual é a distância do ponto <strong>Q(8, 7)</strong> ao centro O e sua posição?',
        alts: [
          'd = 8 (interno)',
          'd = 10 (sobre a circunferência)',
          'd = 12 (externo)',
          'd = 14 (externo)'
        ],
        correta: 1,
        res: 'Δx = 8 − 2 = 6 e Δy = 7 − (−1) = 8. Assim d = √(6² + 8²) = 10 = r: Q está sobre a circunferência.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 157',
        tempo: 90,
        q: 'Qual é o valor da distância entre os pontos <strong>M(−3, 1)</strong> e <strong>N(2, 13)</strong>?',
        alts: [
          '17 unidades',
          '11 unidades',
          '15 unidades',
          '13 unidades'
        ],
        correta: 3,
        res: 'Δx = 2 − (−3) = 5 e Δy = 13 − 1 = 12. Logo d = √(5² + 12²) = √(25 + 144) = √169 = 13.'
      }
    ]
  };

  // =========================================================================
  // 2. 8ef-l08-mod-158 — Circunferência, corda e diâmetro
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-158'] = {
    titulo: 'Circunferência, corda e diâmetro',
    referencia: 'Livro 8 • Grupo 11 • Módulo 158',
    moduloAnterior: 'Distância entre dois pontos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 157',
      titulo: 'O Essencial: Distância entre Dois Pontos',
      mapaSvg: svgMapa('Distância', 'Dois pontos', 'Mapa mental do Módulo 157: Distância entre dois pontos', ['1. CONCEITO', 'Menor caminho entre A e B', 'Comprimento do segmento AB'], ['2. NO PLANO', 'Aplicação de Pitágoras', 'd² = Δx² + Δy²'], ['3. CIRCUNFERÊNCIA', 'Pontos equidistantes de O', 'd(P, O) = r'], ['4. POSIÇÃO DE P', 'd < r: interno • d = r: sobre', 'd > r: externo']),
      pontos: [
        'A <strong>distância d(A, B)</strong> é o comprimento do segmento reto que une A e B.',
        'No plano cartesiano: <strong>d(A, B) = √(Δx² + Δy²)</strong> (Teorema de Pitágoras).',
        'Comparando com o raio <em>r</em>: <strong>d &lt; r</strong> interno, <strong>d = r</strong> na linha e <strong>d &gt; r</strong> externo.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 30,
        q: 'Qual é o nome do segmento reto cuja medida define a <strong>distância</strong> entre dois pontos A e B?',
        alts: ['Segmento AB', 'Circunferência AB', 'Reta infinita AB', 'Ângulo AB'],
        correta: 0,
        res: 'A distância entre A e B é exatamente o comprimento do segmento reto AB.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 30,
        q: 'Se um ponto P satisfaz <strong>d(P, O) = r</strong>, então P está:',
        alts: [
          'Fora da circunferência.',
          'Exatamente sobre a circunferência.',
          'Dentro, sem tocar a linha.',
          'No dobro do raio.'
        ],
        correta: 1,
        res: 'A circunferência é o conjunto de todos os pontos cuja distância ao centro O é igual ao raio r.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 30,
        q: 'Quando um ponto Q tem <strong>d(Q, O) &gt; r</strong>, ele é classificado como:',
        alts: ['Interno', 'Pertencente', 'Externo', 'Central'],
        correta: 2,
        res: 'Distância maior que o raio indica que o ponto está fora (externo) da circunferência.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 30,
        q: 'A distância entre os pontos <strong>A(0, 0)</strong> e <strong>B(3, 4)</strong> vale:',
        alts: ['7', '12', '1', '5'],
        correta: 3,
        res: 'd = √(3² + 4²) = √(9 + 16) = √25 = 5.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 30,
        q: 'A distância entre dois pontos distintos é <strong>sempre</strong> um número:',
        alts: ['Negativo', 'Positivo', 'Igual a zero', 'Imaginário'],
        correta: 1,
        res: 'Comprimento entre dois pontos distintos é sempre estritamente positivo (d &gt; 0).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 60,
        q: 'Numa circunferência de centro O e raio <strong>r = 7 cm</strong>, se um segmento liga O até um ponto da linha, ele mede:',
        alts: ['3,5 cm', '14 cm', 'Menos de 7 cm', '7 cm'],
        correta: 3,
        res: 'Qualquer segmento que liga o centro O a um ponto da circunferência é um raio e mede r = 7 cm.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 60,
        q: 'Se dois pontos estão alinhados verticalmente, <strong>A(2, 1)</strong> e <strong>B(2, 9)</strong>, a distância d(A, B) é:',
        alts: ['8', '10', '2', '4'],
        correta: 0,
        res: 'Como xA = xB = 2, temos Δx = 0 e d = |9 − 1| = 8.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 157',
        tempo: 60,
        q: 'Entre dois pontos A e B da circunferência, o segmento reto AB passa pelo interior do círculo. Essa ideia introduz o conceito de:',
        alts: ['Reta externa', 'Ponto médio isolado', 'Corda', 'Coroa circular'],
        correta: 2,
        res: 'Todo segmento com extremidades sobre a circunferência é chamado de corda.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 30,
        q: 'Qual é a diferença fundamental entre <strong>circunferência</strong> e <strong>círculo</strong>?',
        alts: [
          'Circunferência tem área maior que círculo.',
          'Circunferência é apenas o contorno (linha); círculo é o contorno mais o interior.',
          'Círculo é apenas o contorno; circunferência é o interior preenchido.',
          'Não existe nenhuma diferença entre os dois.'
        ],
        correta: 1,
        res: 'A circunferência é a linha curva fechada; o círculo é a região plana formada por ela e seu interior.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 30,
        q: 'A <strong>maior corda</strong> de uma circunferência é sempre:',
        alts: [
          'Qualquer raio.',
          'O segmento que não passa pelo centro.',
          'A metade do raio.',
          'O diâmetro (d = 2r).'
        ],
        correta: 3,
        res: 'O diâmetro é a corda que passa pelo centro O e tem comprimento máximo igual a 2r.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 30,
        q: 'Todo segmento que une <strong>dois pontos quaisquer</strong> de uma circunferência recebe o nome de:',
        alts: ['Corda', 'Bissetriz', 'Mediatriz', 'Reta externa'],
        correta: 0,
        res: 'Por definição, corda é qualquer segmento cujas duas extremidades pertencem à circunferência.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 30,
        q: 'O que acontece quando um <strong>raio é perpendicular</strong> (90°) a uma corda AB?',
        alts: [
          'Ele duplica o comprimento da corda.',
          'Ele forma um ângulo de 45° com a corda.',
          'Ele divide a corda exatamente ao meio.',
          'Ele nunca cruza a corda.'
        ],
        correta: 2,
        res: 'O raio perpendicular a uma corda passa pelo seu ponto médio, dividindo-a em duas metades congruentes.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 30,
        q: 'Uma circunferência tem raio <strong>r = 9 cm</strong>. Quanto mede seu <strong>diâmetro</strong>?',
        alts: ['4,5 cm', '18 cm', '9 cm', '27 cm'],
        correta: 1,
        res: 'd = 2 · r = 2 · 9 = 18 cm.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 30,
        q: 'Se o diâmetro de uma roda é <strong>52 cm</strong>, qual é a medida do seu <strong>raio</strong>?',
        alts: ['104 cm', '24 cm', '26 cm', '13 cm'],
        correta: 2,
        res: 'r = d ÷ 2 = 52 ÷ 2 = 26 cm.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 60,
        q: 'Quando uma corda se <strong>afasta</strong> do centro O de uma circunferência, o que ocorre com o seu comprimento?',
        alts: [
          'Aumenta indefinidamente.',
          'Diminui.',
          'Permanece constante.',
          'Torna-se igual ao diâmetro.'
        ],
        correta: 1,
        res: 'Quanto maior a distância ao centro, menor é a corda. O valor máximo (diâmetro) ocorre quando d = 0.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 60,
        q: 'No triângulo retângulo formado por raio <em>r</em>, distância ao centro <em>d</em> e metade da corda <em>m</em>, a relação correta é:',
        alts: [
          'r² = d² + m²',
          'd² = r² + m²',
          'm² = r² + d²',
          'r = d + m'
        ],
        correta: 0,
        res: 'O raio r é a hipotenusa desse triângulo retângulo; logo r² = d² + (corda/2)².'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 60,
        q: 'Observe a figura: raio <strong>r = 5 cm</strong> e distância ao centro <strong>d = 3 cm</strong>. Qual é o comprimento <strong>total</strong> da corda AB?',
        svg: svgCorda('r = 5', 'd = 3', 'm = ?', 'AB = 2m', 'Circunferência de raio 5 cm e corda AB a 3 cm do centro'),
        alts: ['4 cm', '6 cm', '10 cm', '8 cm'],
        correta: 3,
        res: 'Metade da corda: m² + 3² = 5² ⇒ m² = 16 ⇒ m = 4 cm. Corda inteira AB = 2 · 4 = 8 cm.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 60,
        q: 'Em uma circunferência de raio <strong>r = 10 cm</strong>, uma corda mede <strong>16 cm</strong>. Qual é a distância dessa corda ao centro O?',
        svg: svgCorda('r = 10', 'd = ?', 'm = 8', 'AB = 16 cm', 'Circunferência de raio 10 cm e corda de 16 cm'),
        alts: ['6 cm', '8 cm', '4 cm', '12 cm'],
        correta: 0,
        res: 'Metade da corda: m = 16 ÷ 2 = 8 cm. Por Pitágoras: d² + 8² = 10² ⇒ d² = 36 ⇒ d = 6 cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 90,
        q: 'Uma corda de <strong>24 cm</strong> está a <strong>5 cm</strong> do centro de uma circunferência. Quanto mede o <strong>diâmetro</strong> dessa circunferência?',
        alts: ['13 cm', '29 cm', '26 cm', '34 cm'],
        correta: 2,
        res: 'Metade da corda: m = 12 cm. r² = 5² + 12² = 25 + 144 = 169 ⇒ r = 13 cm. Diâmetro = 2 · 13 = 26 cm.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 158',
        tempo: 90,
        q: 'Em uma circunferência de <strong>diâmetro 34 cm</strong>, uma corda está a <strong>8 cm</strong> do centro. O comprimento total dessa corda é:',
        alts: ['15 cm', '24 cm', '26 cm', '30 cm'],
        correta: 3,
        res: 'Raio r = 34 ÷ 2 = 17 cm. m² + 8² = 17² ⇒ m² = 289 − 64 = 225 ⇒ m = 15 cm. Corda = 2 · 15 = 30 cm.'
      }
    ]
  };

  // =========================================================================
  // 3. 8ef-l08-mod-159 — Partes do círculo
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-159'] = {
    titulo: 'Partes do círculo',
    referencia: 'Livro 8 • Grupo 11 • Módulo 159',
    moduloAnterior: 'Circunferência, corda e diâmetro',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 158',
      titulo: 'O Essencial: Circunferência, Corda e Diâmetro',
      mapaSvg: svgMapa('Elementos', 'da circunferência', 'Mapa mental do Módulo 158: Circunferência, corda e diâmetro', ['1. DISTINÇÃO', 'Circunferência = linha', 'Círculo = linha + interior'], ['2. CORDA E DIÂMETRO', 'Corda liga 2 pontos', 'Maior corda: d = 2r'], ['3. PERPENDICULAR', 'Raio ⊥ corda', 'Divide a corda ao meio'], ['4. PITÁGORAS', 'Triângulo retângulo com O', 'r² = d² + (corda/2)²']),
      pontos: [
        '<strong>Circunferência</strong> é apenas o contorno; <strong>círculo</strong> inclui o contorno e a região interna.',
        'O <strong>diâmetro (d = 2r)</strong> é a corda que passa pelo centro e é sempre a maior corda.',
        'O raio perpendicular a uma corda divide-a ao meio: <strong>r² = d² + (corda/2)²</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 30,
        q: 'Qual figura é formada <strong>apenas pelo contorno</strong> (linha curva fechada), sem o preenchimento interno?',
        alts: ['Círculo', 'Circunferência', 'Setor circular', 'Coroa circular'],
        correta: 1,
        res: 'A circunferência é o contorno (1D); o círculo inclui também o interior.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 30,
        q: 'A relação entre o <strong>diâmetro d</strong> e o <strong>raio r</strong> de uma mesma circunferência é:',
        alts: ['d = r / 2', 'd = r + 2', 'd = 2r', 'd = r²'],
        correta: 2,
        res: 'O diâmetro equivale a dois raios alinhados passando pelo centro: d = 2r.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 30,
        q: 'Entre todas as cordas de uma circunferência, qual é a <strong>maior possível</strong>?',
        alts: ['A corda mais distante do centro.', 'A corda de comprimento igual ao raio.', 'A menor corda.', 'O diâmetro.'],
        correta: 3,
        res: 'O diâmetro passa pelo centro O (distância 0) e atinge o comprimento máximo 2r.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 30,
        q: 'Se uma circunferência tem raio <strong>r = 7,5 cm</strong>, seu diâmetro mede:',
        alts: ['15 cm', '14 cm', '3,75 cm', '22,5 cm'],
        correta: 0,
        res: 'd = 2 · 7,5 = 15 cm.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 30,
        q: 'Um raio perpendicular a uma corda divide essa corda em:',
        alts: [
          'Duas partes iguais.',
          'Três partes iguais.',
          'Um terço e dois terços.',
          'Dois raios.'
        ],
        correta: 0,
        res: 'A perpendicular pelo centro cai exatamente no ponto médio da corda.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 60,
        q: 'Na fórmula <strong>r² = d² + m²</strong> aplicada a uma corda, o que significa a letra <strong>m</strong>?',
        alts: [
          'A corda inteira.',
          'O diâmetro.',
          'A metade da corda.',
          'O comprimento do arco.'
        ],
        correta: 2,
        res: 'A perpendicular divide a corda em dois segmentos iguais de medida m = corda ÷ 2.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 60,
        q: 'Uma corda está a <strong>6 cm</strong> do centro de uma circunferência de raio <strong>10 cm</strong>. Quanto mede a <strong>metade</strong> dessa corda?',
        alts: ['4 cm', '8 cm', '16 cm', '12 cm'],
        correta: 1,
        res: 'm² + 6² = 10² ⇒ m² = 100 − 36 = 64 ⇒ m = 8 cm (logo a corda inteira mede 16 cm).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 158',
        tempo: 60,
        q: 'Duas circunferências que possuem o <strong>mesmo centro O</strong> são chamadas de:',
        alts: ['Tangentes', 'Externas', 'Secantes', 'Concêntricas'],
        correta: 3,
        res: 'Circunferências concêntricas compartilham o mesmo centro O (e formam uma coroa circular quando têm raios distintos).'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 30,
        q: 'Qual parte do círculo lembra uma <strong>“fatia de pizza”</strong>, limitada por dois raios e um arco?',
        svg: svgParteCirc('setor', 'Setor Circular', '2 raios + 1 arco', 'Setor circular destacado em azul'),
        alts: ['Segmento circular', 'Coroa circular', 'Setor circular', 'Semicorda'],
        correta: 2,
        res: 'O setor circular é a região limitada por dois raios que partem do centro O e pelo arco entre eles.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 30,
        q: 'A região do círculo em forma de <strong>“anel”</strong>, limitada por dois círculos concêntricos de raios R e r, chama-se:',
        svg: svgParteCirc('coroa', 'Coroa Circular', 'A = π(R² − r²)', 'Coroa circular entre duas circunferências concêntricas'),
        alts: ['Coroa circular', 'Setor circular', 'Segmento circular', 'Raio circular'],
        correta: 0,
        res: 'A coroa circular é a diferença entre o círculo maior (raio R) e o círculo menor concêntrico (raio r).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 30,
        q: 'A região sombreada na figura, limitada por <strong>uma corda e um arco</strong>, é um:',
        svg: svgParteCirc('segmento', 'Segmento Circular', '1 corda + 1 arco', 'Segmento circular destacado em roxo'),
        alts: ['Setor circular', 'Coroa circular', 'Semicírculo reto', 'Segmento circular'],
        correta: 3,
        res: 'O segmento circular é recortado por uma corda que separa uma parte da região interna do círculo.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 30,
        q: 'Qual fórmula calcula a <strong>área de uma coroa circular</strong> de raio externo R e raio interno r?',
        alts: [
          'A = π · (R − r)²',
          'A = π · (R² − r²)',
          'A = 2π · (R − r)',
          'A = π · (R² + r²)'
        ],
        correta: 1,
        res: 'Subtraímos a área do círculo menor da área do maior: πR² − πr² = π(R² − r²).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 30,
        q: 'Qual fração do círculo inteiro corresponde a um <strong>setor circular de 90°</strong>?',
        alts: ['1/2', '1/3', '1/4', '1/6'],
        correta: 2,
        res: '90° ÷ 360° = 1/4 do círculo.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 30,
        q: 'Calcule a área de um <strong>setor de 90°</strong> em um círculo de raio <strong>r = 6 cm</strong> (em função de π).',
        alts: ['9π cm²', '18π cm²', '36π cm²', '6π cm²'],
        correta: 0,
        res: 'Área total = π · 6² = 36π. Como 90° = 1/4 da volta, Asetor = 36π ÷ 4 = 9π cm².'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 60,
        q: 'Por que a expressão <strong>π(R² − r²)</strong> NÃO é equivalente a <strong>π(R − r)²</strong>?',
        alts: [
          'Porque π muda de valor.',
          'Porque (R − r)² gera um termo −2Rr extra e dá resultado menor.',
          'Porque R² − r² só vale quando R = r.',
          'Elas são exatamente iguais.'
        ],
        correta: 1,
        res: 'R² − r² = (R + r)(R − r), enquanto (R − r)² = R² − 2Rr + r². Por isso são diferentes quando r &gt; 0!'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 60,
        q: 'Quando o ângulo central de um setor circular mede <strong>180°</strong>, o setor coincide com qual figura?',
        alts: ['Coroa circular', 'Corda', 'Raio', 'Semicírculo'],
        correta: 3,
        res: '180° é exatamente metade de 360°, formando um semicírculo limitado pelo diâmetro.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 60,
        q: 'Calcule a área de uma <strong>coroa circular</strong> com raio externo <strong>R = 5 cm</strong> e raio interno <strong>r = 3 cm</strong> (em função de π).',
        alts: ['4π cm²', '8π cm²', '16π cm²', '25π cm²'],
        correta: 2,
        res: 'A = π(5² − 3²) = π(25 − 9) = 16π cm².'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 60,
        q: 'Qual é a área de um <strong>setor circular de 60°</strong> em um círculo de raio <strong>r = 6 cm</strong>?',
        alts: ['6π cm²', '12π cm²', '18π cm²', '3π cm²'],
        correta: 0,
        res: '60°/360° = 1/6. Área total = 36π, logo Asetor = 36π ÷ 6 = 6π cm².'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 90,
        q: 'Uma coroa circular tem <strong>R = 10 cm</strong> e área <strong>64π cm²</strong>. Qual é o raio interno <strong>r</strong>?',
        alts: ['8 cm', '4 cm', '2 cm', '6 cm'],
        correta: 3,
        res: 'π(10² − r²) = 64π ⇒ 100 − r² = 64 ⇒ r² = 36 ⇒ r = 6 cm.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 159',
        tempo: 90,
        q: 'Um setor circular de <strong>120°</strong> tem área igual a <strong>12π cm²</strong>. Quanto mede o <strong>raio r</strong> desse círculo?',
        alts: ['3 cm', '6 cm', '9 cm', '4 cm'],
        correta: 1,
        res: '120° = 1/3 do círculo. Se 1/3 vale 12π, a área total é 36π ⇒ πr² = 36π ⇒ r = 6 cm.'
      }
    ]
  };

  // =========================================================================
  // 4. 8ef-l08-mod-160 — Posição relativa de reta e circunferência
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-160'] = {
    titulo: 'Posição relativa de reta e circunferência',
    referencia: 'Livro 8 • Grupo 11 • Módulo 160',
    moduloAnterior: 'Partes do círculo',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 159',
      titulo: 'O Essencial: Partes do Círculo',
      mapaSvg: svgMapa('Partes', 'do círculo', 'Mapa mental do Módulo 159: Partes do círculo', ['1. SETOR CIRCULAR', '“Fatia de pizza”', '2 raios + 1 arco'], ['2. SEGMENTO', 'Recorte por uma corda', '1 corda + 1 arco'], ['3. COROA CIRCULAR', 'Anel entre concêntricas', 'A = π(R² − r²)'], ['4. ÁREA DO SETOR', 'Fração da volta 360°', 'A = (α / 360°) · πr²']),
      pontos: [
        '<strong>Setor</strong>: dois raios e um arco; <strong>segmento</strong>: uma corda e um arco.',
        '<strong>Coroa circular</strong>: região entre dois círculos concêntricos, com área <strong>π(R² − r²)</strong>.',
        'Área do setor circular: fração <strong>α / 360°</strong> multiplicada pela área total <strong>πr²</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 30,
        q: 'Qual recorte do círculo é limitado por <strong>dois raios e um arco</strong>?',
        alts: ['Coroa circular', 'Segmento circular', 'Setor circular', 'Diâmetro'],
        correta: 2,
        res: 'O setor circular tem formato de fatia de pizza: dois raios e o arco correspondente.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 30,
        q: 'Qual região é formada entre <strong>dois círculos concêntricos</strong> de raios diferentes?',
        alts: ['Coroa circular', 'Setor circular', 'Segmento circular', 'Corda máxima'],
        correta: 0,
        res: 'A coroa circular tem formato de anel entre dois círculos de mesmo centro.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 30,
        q: 'A fórmula da <strong>área de uma coroa circular</strong> (raios R e r, com R &gt; r) é:',
        alts: [
          'π(R + r)',
          'π(R − r)²',
          '2π(R − r)',
          'π(R² − r²)'
        ],
        correta: 3,
        res: 'Subtraímos a área menor (πr²) da maior (πR²): π(R² − r²).'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 30,
        q: 'Um setor de <strong>180°</strong> equivale a qual fração da área do círculo?',
        alts: ['1/4', '1/2', '1/3', '1/6'],
        correta: 1,
        res: '180° ÷ 360° = 1/2 (metade do círculo).'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 30,
        q: 'Qual elemento separa um <strong>segmento circular</strong> do restante do círculo?',
        alts: ['Um centro', 'Um setor', 'Uma corda', 'Uma coroa'],
        correta: 2,
        res: 'O segmento circular é limitado por uma corda e pelo arco correspondente.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 60,
        q: 'Calcule a área de uma coroa circular com <strong>R = 4 cm</strong> e <strong>r = 2 cm</strong> (em função de π).',
        alts: ['12π cm²', '2π cm²', '4π cm²', '20π cm²'],
        correta: 0,
        res: 'A = π(4² − 2²) = π(16 − 4) = 12π cm².'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 60,
        q: 'Duplicando apenas o ângulo central de um setor (de 30° para 60°) e mantendo o raio fixo, a área do setor:',
        alts: ['Quadruplica.', 'Permanece igual.', 'Cai pela metade.', 'Dobra.'],
        correta: 3,
        res: 'A área do setor é diretamente proporcional ao ângulo central α.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 159',
        tempo: 60,
        q: 'Em uma circunferência, o raio mede distância do centro até a linha. Se uma reta encosta na linha em <strong>apenas 1 ponto</strong>, sua distância ao centro é:',
        alts: [
          'Menor que o raio.',
          'Igual ao raio.',
          'Maior que o raio.',
          'Igual ao diâmetro.'
        ],
        correta: 1,
        res: 'Quando a reta toca a circunferência em um único ponto T, ela é tangente e d = r.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 30,
        q: 'Quando uma reta corta uma circunferência em <strong>exatamente 2 pontos</strong>, ela é chamada de:',
        svg: svgRetaCirc('secante', 'r', 'd < r', 'Reta secante cortando circunferência em dois pontos'),
        alts: ['Reta externa', 'Reta tangente', 'Reta secante', 'Reta paralela'],
        correta: 2,
        res: 'Uma reta secante atravessa a circunferência em 2 pontos distintos e tem distância d &lt; r.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 30,
        q: 'Se uma reta toca a circunferência em <strong>apenas 1 ponto T</strong>, dizemos que ela é:',
        svg: svgRetaCirc('tangente', 'r', 'd = r', 'Reta tangente tocando circunferência em um ponto'),
        alts: ['Reta tangente', 'Reta secante', 'Reta externa', 'Reta oblíqua'],
        correta: 0,
        res: 'A reta tangente tem exatamente um ponto comum com a circunferência (d = r).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 30,
        q: 'Se uma reta <strong>não possui nenhum ponto</strong> em comum com a circunferência, qual relação vale entre d e r?',
        svg: svgRetaCirc('externa', 'r', 'd > r', 'Reta externa sem pontos comuns com a circunferência'),
        alts: ['d = 0', 'd &lt; r', 'd = r', 'd &gt; r'],
        correta: 3,
        res: 'Reta externa fica totalmente afastada da circunferência, portanto d &gt; r.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 30,
        q: 'No ponto de tangência T, qual é o ângulo formado entre o <strong>raio OT</strong> e a <strong>reta tangente</strong>?',
        alts: ['45°', '90° (perpendicular)', '60°', '180°'],
        correta: 1,
        res: 'Propriedade fundamental: o raio traçado até o ponto de tangência é sempre perpendicular à reta tangente (OT ⊥ t).'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 30,
        q: 'Uma circunferência tem <strong>diâmetro 14 cm</strong> e uma reta está a <strong>7 cm</strong> do centro. Essa reta é:',
        alts: ['Secante', 'Externa', 'Tangente', 'Diagonal'],
        correta: 2,
        res: 'Raio r = 14 ÷ 2 = 7 cm. Como d = 7 cm = r, a reta é tangente.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 30,
        q: 'Uma circunferência tem raio <strong>r = 8 cm</strong> e uma reta está a <strong>5 cm</strong> do centro. Essa reta é:',
        alts: ['Secante (2 pontos)', 'Tangente (1 ponto)', 'Externa (0 pontos)', 'Concêntrica'],
        correta: 0,
        res: 'Como d = 5 cm &lt; r = 8 cm, a reta é secante e corta a circunferência em 2 pontos.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 60,
        q: 'Quando a distância do centro O até uma reta é <strong>d = 0</strong>, a reta contém:',
        alts: ['Apenas um raio.', 'O diâmetro (passa pelo centro).', 'Um único ponto T.', 'Nenhum ponto da circunferência.'],
        correta: 1,
        res: 'Com d = 0, a reta passa pelo centro O e intercepta a circunferência nas extremidades de um diâmetro.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 60,
        q: 'Duas retas tangentes traçadas nas extremidades de um <strong>mesmo diâmetro</strong> são sempre:',
        alts: ['Perpendiculares entre si.', 'Concorrentes no centro.', 'Secantes.', 'Paralelas entre si.'],
        correta: 3,
        res: 'Ambas são perpendiculares à mesma reta suporte do diâmetro, logo são paralelas entre si.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 60,
        q: 'Uma reta <em>t</em> é tangente a uma circunferência de raio <strong>6 cm</strong>. Se sua distância ao centro é expressa por <strong>2x − 4</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['2', '5', '10', '4'],
        correta: 1,
        res: 'Para ser tangente, d = r: 2x − 4 = 6 ⇒ 2x = 10 ⇒ x = 5.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 60,
        q: 'Uma circunferência tem raio <strong>r = 9 cm</strong>. Uma reta está a <strong>12 cm</strong> do centro. Quantos pontos comuns existem?',
        alts: ['Nenhum ponto (externa).', '1 ponto (tangente).', '2 pontos (secante).', 'Infinitos pontos.'],
        correta: 0,
        res: 'd = 12 &gt; r = 9: a reta é externa e possui 0 pontos comuns.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 90,
        q: 'Uma reta secante passa a <strong>4 cm</strong> do centro de uma circunferência de raio <strong>5 cm</strong>. Qual é o comprimento da corda determinada por ela?',
        alts: ['3 cm', '5 cm', '6 cm', '8 cm'],
        correta: 2,
        res: 'Metade da corda: m² + 4² = 5² ⇒ m² = 9 ⇒ m = 3 cm. Corda inteira = 2 · 3 = 6 cm.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 160',
        tempo: 90,
        q: 'De um ponto P externo traça-se uma reta tangente no ponto T. Se <strong>OT = 8 cm</strong> e <strong>PT = 15 cm</strong>, qual é a distância <strong>OP</strong>?',
        alts: ['23 cm', '13 cm', '19 cm', '17 cm'],
        correta: 3,
        res: 'Como OT ⊥ PT, OP é hipotenusa: OP² = 8² + 15² = 64 + 225 = 289 ⇒ OP = 17 cm.'
      }
    ]
  };

  // =========================================================================
  // 5. 8ef-l08-mod-161 — Posição relativa de duas circunferências
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-161'] = {
    titulo: 'Posição relativa de duas circunferências',
    referencia: 'Livro 8 • Grupo 11 • Módulo 161',
    moduloAnterior: 'Posição relativa de reta e circunferência',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 160',
      titulo: 'O Essencial: Reta e Circunferência',
      mapaSvg: svgMapa('Reta ×', 'Circunferência', 'Mapa mental do Módulo 160: Posição relativa de reta e circunferência', ['1. SECANTE', 'Corta em 2 pontos', 'd < r'], ['2. TANGENTE', 'Toca em 1 único ponto T', 'd = r'], ['3. EXTERNA', 'Não possui ponto comum', 'd > r'], ['4. RAIO ⊥ TANGENTE', 'Ângulo reto em T (90°)', 'OT ⊥ reta tangente']),
      pontos: [
        'Comparamos a distância <em>d</em> (centro–reta) com o raio <em>r</em>.',
        '<strong>d &lt; r</strong>: secante (2 pts) • <strong>d = r</strong>: tangente (1 pt) • <strong>d &gt; r</strong>: externa (0 pts).',
        'No ponto de tangência T, o raio é sempre perpendicular à tangente (<strong>90°</strong>).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 30,
        q: 'Uma reta que tem <strong>d &lt; r</strong> em relação a uma circunferência é:',
        alts: ['Secante', 'Tangente', 'Externa', 'Concêntrica'],
        correta: 0,
        res: 'Quando d &lt; r, a reta atravessa a circunferência em 2 pontos: é secante.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 30,
        q: 'O ângulo entre o raio OT e uma reta tangente no ponto T mede:',
        alts: ['45°', '90°', '60°', '180°'],
        correta: 1,
        res: 'O raio até o ponto de tangência é sempre perpendicular à tangente (90°).'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 30,
        q: 'Quando uma reta é <strong>externa</strong> à circunferência, quantos pontos comuns existem?',
        alts: ['2 pontos', '1 ponto', '0 pontos', 'Infinitos'],
        correta: 2,
        res: 'Reta externa satisfaz d &gt; r e não toca a circunferência.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 30,
        q: 'Se uma circunferência tem raio <strong>10 cm</strong> e a reta está a <strong>10 cm</strong> do centro, a reta é:',
        alts: ['Secante', 'Externa', 'Inexistente', 'Tangente'],
        correta: 3,
        res: 'Como d = 10 cm = r, a reta é tangente.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 30,
        q: 'Para classificar duas circunferências de raios <strong>R</strong> e <strong>r</strong>, além de <em>d</em> (distância entre os centros), usamos:',
        alts: [
          'A soma (R + r) e a diferença (R − r).',
          'Apenas o produto R · r.',
          'O quociente R ÷ r.',
          'A área total.'
        ],
        correta: 0,
        res: 'Comparamos d com R + r e com |R − r| para identificar todos os 6 casos.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 60,
        q: 'Com raios <strong>R = 8 cm</strong> e <strong>r = 5 cm</strong>, quais são os dois valores de referência (R − r e R + r)?',
        alts: ['5 e 8', '4 e 13', '3 e 13', '2 e 12'],
        correta: 2,
        res: 'Diferença: 8 − 5 = 3 cm. Soma: 8 + 5 = 13 cm.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 60,
        q: 'Quando uma reta é tangente a uma circunferência de diâmetro <em>D</em>, sua distância ao centro é:',
        alts: ['D', 'D ÷ 2', '2D', 'D²'],
        correta: 1,
        res: 'd = r = D ÷ 2.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 160',
        tempo: 60,
        q: 'Uma reta tangente no ponto T pertence ao plano. No triângulo OTP (com P sobre a tangente), qual segmento é a <strong>hipotenusa</strong>?',
        alts: ['OT', 'PT', 'O raio r', 'OP'],
        correta: 3,
        res: 'O ângulo reto fica em T; portanto o lado oposto a T, que é OP, é a hipotenusa.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 30,
        q: 'Duas circunferências são <strong>externas</strong> (sem pontos comuns, uma fora da outra) quando:',
        svg: svgDuasCirc('externas', 'Externas', 'd > R + r (0 pts)', 'Duas circunferências externas sem pontos comuns'),
        alts: ['d = R + r', 'd &gt; R + r', 'd = R − r', 'd = 0'],
        correta: 1,
        res: 'Se a distância d entre os centros supera a soma dos raios (R + r), elas não se tocam e são externas.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 30,
        q: 'Quando duas circunferências se tocam em <strong>1 ponto</strong> pelo lado de fora (<strong>tangentes externas</strong>), vale:',
        svg: svgDuasCirc('tang_ext', 'Tangentes Externas', 'd = R + r (1 pt)', 'Duas circunferências tangentes externas'),
        alts: ['d &gt; R + r', 'd &lt; R − r', 'd = R − r', 'd = R + r'],
        correta: 3,
        res: 'No contato externo, a distância entre os centros é exatamente a soma dos raios: d = R + r.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 30,
        q: 'Quantos pontos em comum possuem duas circunferências <strong>secantes</strong>?',
        svg: svgDuasCirc('secantes', 'Secantes', 'R−r < d < R+r', 'Duas circunferências secantes cruzando em 2 pontos'),
        alts: ['2 pontos', '1 ponto', '0 pontos', '3 pontos'],
        correta: 0,
        res: 'Duas circunferências secantes se cruzam em exatamente 2 pontos distintos.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 30,
        q: 'Quando duas circunferências possuem exatamente o <strong>mesmo centro</strong> (d = 0), elas são chamadas de:',
        svg: svgDuasCirc('concentricas', 'Concêntricas', 'd = 0 (mesmo O)', 'Duas circunferências concêntricas'),
        alts: ['Externas', 'Tangentes externas', 'Concêntricas', 'Secantes'],
        correta: 2,
        res: 'Distância zero entre os centros significa que O₁ = O₂: circunferências concêntricas.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 30,
        q: 'Para <strong>R = 8 cm</strong>, <strong>r = 5 cm</strong> e <strong>d = 10 cm</strong>, qual é a posição relativa das duas circunferências?',
        alts: ['Externas', 'Secantes', 'Tangentes externas', 'Internas'],
        correta: 1,
        res: 'R − r = 3 e R + r = 13. Como 3 &lt; 10 &lt; 13, elas são secantes.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 30,
        q: 'Se <strong>R = 6 cm</strong>, <strong>r = 3 cm</strong> e <strong>d = 9 cm</strong>, as circunferências são:',
        alts: ['Internas', 'Secantes', 'Tangentes externas', 'Externas'],
        correta: 2,
        res: 'R + r = 6 + 3 = 9 cm = d. Logo são tangentes externas.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 60,
        q: 'Qual condição caracteriza duas circunferências <strong>tangentes internas</strong>?',
        svg: svgDuasCirc('tang_int', 'Tangentes Internas', 'd = R − r (1 pt)', 'Duas circunferências tangentes internas'),
        alts: ['d = R − r', 'd = R + r', 'd &gt; R + r', 'd &lt; R − r'],
        correta: 0,
        res: 'Quando uma encosta por dentro da outra em 1 ponto, a distância entre os centros é d = R − r.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 60,
        q: 'Duas circunferências de <strong>mesmo raio</strong> (R = r) e centros distintos <strong>podem</strong> ser:',
        alts: [
          'Internas (uma estritamente dentro da outra).',
          'Tangentes internas.',
          'Concêntricas.',
          'Secantes, tangentes externas ou externas.'
        ],
        correta: 3,
        res: 'Como R − r = 0 e d &gt; 0, não há caso interno nem tangente interna; só externas, tangentes externas ou secantes.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 60,
        q: 'Com <strong>R = 9 cm</strong>, <strong>r = 4 cm</strong> e <strong>d = 5 cm</strong>, qual é a posição relativa?',
        alts: ['Tangentes externas', 'Tangentes internas', 'Internas', 'Secantes'],
        correta: 1,
        res: 'R − r = 9 − 4 = 5 cm = d. Elas são tangentes internas.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 60,
        q: 'Com <strong>R = 7 cm</strong>, <strong>r = 3 cm</strong> e <strong>d = 2 cm</strong>, elas são:',
        svg: svgDuasCirc('internas', 'Internas', 'd < R − r (0 pts)', 'Uma circunferência interna à outra sem contato'),
        alts: ['Internas (0 pontos comuns)', 'Secantes', 'Externas', 'Concêntricas'],
        correta: 0,
        res: 'R − r = 4 cm. Como 0 &lt; 2 &lt; 4, a menor está dentro da maior sem tocá-la: internas.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 90,
        q: 'Duas circunferências têm raios <strong>R = 11 cm</strong> e <strong>r = 5 cm</strong>. Para que sejam <strong>secantes</strong>, quais valores inteiros de <strong>d</strong> são possíveis?',
        alts: [
          'Apenas d = 6 e d = 16.',
          'De d = 0 até d = 5.',
          'De d = 7 até d = 15.',
          'Apenas d &gt; 16.'
        ],
        correta: 2,
        res: 'Para ser secantes: R − r &lt; d &lt; R + r ⇒ 6 &lt; d &lt; 16. Os inteiros possíveis vão de 7 a 15.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 161',
        tempo: 90,
        q: 'Três circunferências de raios <strong>2 cm, 3 cm e 4 cm</strong> são duas a duas <strong>tangentes externas</strong>. Qual é o perímetro do triângulo formado pelos seus três centros?',
        alts: ['9 cm', '12 cm', '16 cm', '18 cm'],
        correta: 3,
        res: 'Lados: (2+3)=5, (3+4)=7 e (2+4)=6. Perímetro = 5 + 7 + 6 = 18 cm (ou 2 · (2+3+4)).'
      }
    ]
  };

  // =========================================================================
  // 6. 8ef-l08-mod-162 — Segmentos tangentes
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-162'] = {
    titulo: 'Segmentos tangentes',
    referencia: 'Livro 8 • Grupo 11 • Módulo 162',
    moduloAnterior: 'Posição relativa de duas circunferências',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 161',
      titulo: 'O Essencial: Duas Circunferências',
      mapaSvg: svgMapa('Duas', 'circunferências', 'Mapa mental do Módulo 161: Posição relativa de duas circunferências', ['1. EXTERNAS', 'Fora uma da outra', 'd > R + r'], ['2. TANG. EXTERNAS', 'Tocam em 1 ponto fora', 'd = R + r'], ['3. SECANTES', 'Cruzam em 2 pontos', 'R − r < d < R + r'], ['4. INTERNAS', 'Tang. int: d = R − r', 'Internas: d < R − r']),
      pontos: [
        'Comparamos a distância <em>d</em> entre os centros com <strong>R + r</strong> e <strong>R − r</strong>.',
        '<strong>Secantes</strong>: R − r &lt; d &lt; R + r (2 pontos comuns).',
        '<strong>Concêntricas</strong>: d = 0 (mesmo centro).'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 30,
        q: 'Quando <strong>d = R + r</strong>, duas circunferências são:',
        alts: ['Externas', 'Tangentes externas', 'Secantes', 'Concêntricas'],
        correta: 1,
        res: 'A soma dos raios iguala a distância entre os centros: contato em 1 ponto externo.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 30,
        q: 'Qual posição relativa corresponde a <strong>d = 0</strong>?',
        alts: ['Externas', 'Secantes', 'Concêntricas', 'Tangentes externas'],
        correta: 2,
        res: 'Se d = 0, os centros coincidem: circunferências concêntricas.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 30,
        q: 'Quando <strong>R − r &lt; d &lt; R + r</strong>, as circunferências são:',
        alts: ['Internas', 'Tangentes internas', 'Externas', 'Secantes'],
        correta: 3,
        res: 'Entre a diferença e a soma dos raios, há sempre 2 pontos de cruzamento.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 30,
        q: 'Com <strong>R = 10 cm</strong>, <strong>r = 4 cm</strong> e <strong>d = 15 cm</strong>, elas são:',
        alts: ['Externas', 'Secantes', 'Tangentes externas', 'Internas'],
        correta: 0,
        res: 'R + r = 14 cm. Como 15 &gt; 14, são externas.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 30,
        q: 'Retomando a tangência: o raio OT forma com a reta tangente em T um ângulo de:',
        alts: ['90°', '60°', '45°', '120°'],
        correta: 0,
        res: 'O raio é sempre perpendicular (90°) à reta tangente no ponto de contato.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 60,
        q: 'Se <strong>R = 9 cm</strong>, <strong>r = 3 cm</strong> e <strong>d = 6 cm</strong>, a posição relativa é:',
        alts: ['Secantes', 'Internas sem contato', 'Tangentes internas', 'Externas'],
        correta: 2,
        res: 'R − r = 9 − 3 = 6 cm = d: tangentes internas.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 60,
        q: 'A partir de um ponto P <strong>externo</strong> a uma circunferência, quantas retas tangentes podem ser traçadas?',
        alts: ['Nenhuma', 'Exatamente duas', 'Apenas uma', 'Infinitas'],
        correta: 1,
        res: 'De qualquer ponto externo P partem exatamente duas retas tangentes à circunferência.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 161',
        tempo: 60,
        q: 'Nos triângulos retângulos PAO e PBO formados pelas duas tangentes de P, os lados OA e OB são congruentes porque ambos são:',
        alts: ['Cordas', 'Bissetrizes', 'Tangentes', 'Raios'],
        correta: 3,
        res: 'OA = OB = r (raios da mesma circunferência).'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 30,
        q: 'De um ponto externo P traçam-se as tangentes PA e PB a uma circunferência. Pelo teorema dos segmentos tangentes:',
        svg: svgTangentesExt('PA', 'PB', 'r', 'PO', 'Segmentos tangentes PA e PB traçados de P'),
        alts: ['PA = 2 · PB', 'PA + PB = r', 'PA = PB', 'PA = r'],
        correta: 2,
        res: 'Os segmentos tangentes traçados de um mesmo ponto externo são sempre congruentes: PA = PB.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 30,
        q: 'O segmento <strong>PO</strong> (que liga o ponto externo P ao centro O) atua no ângulo A&#770;PB como:',
        alts: ['Bissetriz', 'Mediana de OA', 'Altura de AB apenas', 'Corda'],
        correta: 0,
        res: 'Como ΔPAO ≡ ΔPBO, PO divide o ângulo APB em dois ângulos iguais: é sua bissetriz.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 30,
        q: 'Por que os triângulos retângulos <strong>ΔPAO</strong> e <strong>ΔPBO</strong> são congruentes?',
        alts: [
          'Porque PA e PB são sempre perpendiculares.',
          'Porque ambos têm ângulo de 60°.',
          'Porque o raio é sempre igual a PA.',
          'Porque têm hipotenusa comum PO e catetos OA = OB = r.'
        ],
        correta: 3,
        res: 'Pelo caso especial de congruência de triângulos retângulos (hipotenusa e cateto iguais), ΔPAO ≡ ΔPBO.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 30,
        q: 'No triângulo retângulo PAO (reto em A), qual relação de Pitágoras está correta?',
        alts: [
          'PA² = PO² + r²',
          'PO² = PA² + r²',
          'r² = PO² + PA²',
          'PO = PA + r'
        ],
        correta: 1,
        res: 'O ângulo de 90° está em A; portanto PO é a hipotenusa e PO² = PA² + r².'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 30,
        q: 'Se <strong>PA = 3x + 2</strong> e <strong>PB = x + 12</strong> são segmentos tangentes do mesmo ponto P, qual é o valor de <strong>x</strong>?',
        alts: ['3', '7', '5', '10'],
        correta: 2,
        res: '3x + 2 = x + 12 ⇒ 2x = 10 ⇒ x = 5.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 30,
        q: 'Na figura, <strong>PO = 13 cm</strong> e o raio é <strong>r = 5 cm</strong>. Quanto medem PA e PB?',
        svg: svgTangentesExt('PA = ?', 'PB = ?', 'r = 5', 'PO = 13', 'Tangentes PA e PB com PO=13 e r=5'),
        alts: ['12 cm', '8 cm', '14 cm', '18 cm'],
        correta: 0,
        res: 'PA² + 5² = 13² ⇒ PA² = 169 − 25 = 144 ⇒ PA = 12 cm. Logo PA = PB = 12 cm.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 60,
        q: 'No quadrilátero <strong>PAOB</strong> formado pelas duas tangentes e pelos dois raios em A e B, os ângulos em P e O somam sempre:',
        alts: ['90°', '180° (suplementares)', '270°', '360°'],
        correta: 1,
        res: 'A soma interna é 360°. Como Â = 90° e B̂ = 90°, resta P̂ + Ô = 360° − 180° = 180°.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 60,
        q: 'Qual tipo de triângulo é sempre o triângulo <strong>ΔPAB</strong> formado pelo ponto externo P e pelos pontos de tangência A e B?',
        alts: ['Escaleno', 'Retângulo em P', 'Obtusângulo em A', 'Isósceles (PA = PB)'],
        correta: 3,
        res: 'Como PA = PB, ΔPAB possui sempre dois lados congruentes, sendo isósceles de base AB.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 60,
        q: 'Se o ângulo <strong>A&#770;PB</strong> mede <strong>70°</strong>, quanto mede o ângulo central <strong>AÔB</strong>?',
        alts: ['70°', '140°', '110°', '35°'],
        correta: 2,
        res: 'P̂ + Ô = 180° ⇒ Ô = 180° − 70° = 110°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 60,
        q: 'De um ponto externo P, traçam-se PA e PB com <strong>PA = 4x − 5</strong> e <strong>PB = 2x + 7</strong>. Qual é a medida de <strong>PA</strong>?',
        alts: ['19', '6', '12', '24'],
        correta: 0,
        res: '4x − 5 = 2x + 7 ⇒ 2x = 12 ⇒ x = 6. Substituindo: PA = 4(6) − 5 = 19.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 90,
        q: 'Uma circunferência de raio <strong>8 cm</strong> está a <strong>17 cm</strong> de um ponto externo P. Qual é a soma <strong>PA + PB</strong> dos dois segmentos tangentes?',
        alts: ['15 cm', '25 cm', '34 cm', '30 cm'],
        correta: 3,
        res: 'PA² + 8² = 17² ⇒ PA² = 289 − 64 = 225 ⇒ PA = 15 cm. Como PB = PA, PA + PB = 15 + 15 = 30 cm.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 162',
        tempo: 90,
        q: 'Um triângulo ABC circunscreve uma circunferência, tocando-a em D (em AB), E (em BC) e F (em AC). Se <strong>AD = 4</strong>, <strong>BE = 5</strong> e <strong>CF = 6</strong>, qual é o <strong>perímetro</strong> do triângulo ABC?',
        alts: ['15', '30', '22', '28'],
        correta: 1,
        res: 'Por segmentos tangentes: AD=AF=4, BD=BE=5, CE=CF=6. Perímetro = 2 · (4 + 5 + 6) = 30.'
      }
    ]
  };

  // =========================================================================
  // 7. 8ef-l08-mod-163 — Quadriláteros circunscritíveis
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-163'] = {
    titulo: 'Quadriláteros circunscritíveis',
    referencia: 'Livro 8 • Grupo 11 • Módulo 163',
    moduloAnterior: 'Segmentos tangentes',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 162',
      titulo: 'O Essencial: Segmentos Tangentes',
      mapaSvg: svgMapa('Segmentos', 'Tangentes', 'Mapa mental do Módulo 162: Segmentos tangentes', ['1. CONGRUÊNCIA', 'Do ponto externo P', 'PA = PB sempre'], ['2. BISSETRIZ', 'Segmento PO', 'Divide o ângulo APB'], ['3. PITÁGORAS', 'Triângulo retângulo PAO', 'PO² = PA² + r²'], ['4. SUPLEMENTARES', 'Quadrilátero PAOB', 'P̂ + Ô = 180°']),
      pontos: [
        'Segmentos tangentes traçados de um mesmo ponto externo P são iguais: <strong>PA = PB</strong>.',
        '<strong>PO</strong> é bissetriz do ângulo formado pelas tangentes e hipotenusa de ΔPAO.',
        'Essa igualdade aplicada aos 4 vértices de um quadrilátero circunscrito origina o <strong>Teorema de Pitot</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 30,
        q: 'De um ponto externo P, os dois segmentos tangentes PA e PB têm sempre:',
        alts: ['Medidas opostas.', 'Medidas diferentes.', 'A mesma medida (PA = PB).', 'Soma igual ao raio.'],
        correta: 2,
        res: 'Teorema dos segmentos tangentes: PA = PB.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 30,
        q: 'No quadrilátero PAOB formado por duas tangentes e dois raios, <strong>P̂ + Ô</strong> vale:',
        alts: ['180°', '90°', '360°', '120°'],
        correta: 0,
        res: 'Como os ângulos em A e B medem 90°, P̂ + Ô = 360° − 180° = 180°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 30,
        q: 'A semirreta PO em relação ao ângulo A&#770;PB é sua:',
        alts: ['Corda', 'Tangente', 'Diagonal externa', 'Bissetriz'],
        correta: 3,
        res: 'ΔPAO ≡ ΔPBO garante que os ângulos em P são iguais.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 30,
        q: 'Se <strong>PA = 11 cm</strong> e PB também é tangente a partir de P, quanto mede <strong>PB</strong>?',
        alts: ['5,5 cm', '11 cm', '22 cm', '1 cm'],
        correta: 1,
        res: 'PA = PB = 11 cm.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 30,
        q: 'Um quadrilátero é chamado de <strong>circunscrito</strong> a uma circunferência quando:',
        alts: [
          'Os 4 vértices estão sobre a circunferência.',
          'Apenas 1 lado toca a circunferência.',
          'Todos os 4 lados são tangentes à circunferência.',
          'A circunferência passa fora dele.'
        ],
        correta: 2,
        res: 'Circunscrito = por fora, com os 4 lados tangenciando a circunferência inscrita.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 60,
        q: 'Se <strong>PO = 10 cm</strong> e <strong>r = 6 cm</strong>, quanto mede o segmento tangente <strong>PA</strong>?',
        alts: ['8 cm', '4 cm', '16 cm', '12 cm'],
        correta: 0,
        res: 'PA² + 6² = 10² ⇒ PA² = 64 ⇒ PA = 8 cm.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 60,
        q: 'Quantos pares de segmentos tangentes iguais surgem nos 4 vértices de um quadrilátero circunscrito?',
        alts: ['1 par', '2 pares', '3 pares', '4 pares'],
        correta: 3,
        res: 'Cada um dos 4 vértices origina 1 par de segmentos tangentes congruentes (total de 4 pares).'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 162',
        tempo: 60,
        q: 'Qual destes quadriláteros possui os 4 lados iguais e, por isso, é <strong>sempre</strong> circunscritível?',
        alts: ['Retângulo não quadrado', 'Losango', 'Trapézio escaleno', 'Paralelogramo qualquer'],
        correta: 1,
        res: 'No losango (e no quadrado), os 4 lados são iguais: L + L = L + L, satisfazendo Pitot.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 30,
        q: 'Pelo <strong>Teorema de Pitot</strong>, em todo quadrilátero ABCD circunscrito a uma circunferência vale:',
        svg: svgPitot('AB', 'BC', 'CD', 'AD', 'Quadrilátero ABCD circunscrito a uma circunferência'),
        alts: [
          'AB + BC = CD + AD',
          'AB · CD = BC · AD',
          'AB + CD = BC + AD',
          'AB = BC = CD = AD'
        ],
        correta: 2,
        res: 'A soma dos comprimentos dos lados opostos é sempre igual: AB + CD = BC + AD.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 30,
        q: 'Se a soma de um par de lados opostos de um quadrilátero circunscrito é <strong>S</strong>, o <strong>perímetro</strong> inteiro vale:',
        alts: ['2 · S', 'S', 'S ÷ 2', '4 · S'],
        correta: 0,
        res: 'Cada par de lados opostos vale metade do perímetro, logo P = S + S = 2 · S.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 30,
        q: 'Qual par de quadriláteros é <strong>sempre</strong> circunscritível a uma circunferência?',
        alts: [
          'Retângulo e trapézio qualquer.',
          'Paralelogramo e retângulo não quadrado.',
          'Qualquer quadrilátero convexo.',
          'Quadrado e losango.'
        ],
        correta: 3,
        res: 'Todo quadrado e todo losango têm lados opostos cuja soma é igual (L + L = L + L).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 30,
        q: 'Um <strong>retângulo</strong> de lados <strong>6 cm e 10 cm</strong> pode circunscrever uma circunferência?',
        alts: [
          'Sim, porque é paralelogramo.',
          'Não, porque 6 + 6 ≠ 10 + 10.',
          'Sim, porque tem 4 ângulos retos.',
          'Sim, com raio 8 cm.'
        ],
        correta: 1,
        res: 'Pelo Teorema de Pitot, precisaria valer 6 + 6 = 10 + 10 (12 ≠ 20). Só o quadrado entre os retângulos é circunscritível!'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 30,
        q: 'Em um quadrilátero circunscrito ABCD, temos <strong>AB = 9 cm</strong>, <strong>BC = 12 cm</strong> e <strong>CD = 15 cm</strong>. Quanto mede <strong>AD</strong>?',
        svg: svgPitot('AB = 9', 'BC = 12', 'CD = 15', 'AD = ?', 'Quadrilátero circunscrito com AB=9, BC=12, CD=15'),
        alts: ['9 cm', '15 cm', '12 cm', '18 cm'],
        correta: 2,
        res: '9 + 15 = 12 + AD ⇒ 24 = 12 + AD ⇒ AD = 12 cm.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 30,
        q: 'Se em um quadrilátero circunscrito <strong>AB = 8 cm</strong> e <strong>CD = 12 cm</strong>, qual é o <strong>perímetro</strong> total?',
        alts: ['40 cm', '20 cm', '32 cm', '48 cm'],
        correta: 0,
        res: 'AB + CD = 20 cm (metade do perímetro). Perímetro total = 2 · 20 = 40 cm.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 60,
        q: 'Qual teorema anterior é usado diretamente para <strong>demonstrar</strong> o Teorema de Pitot?',
        alts: [
          'Teorema do ângulo inscrito.',
          'Teorema dos segmentos tangentes (PA = PB).',
          'Teorema da soma dos ângulos externos.',
          'Fórmula da coroa circular.'
        ],
        correta: 1,
        res: 'Nomeando os 4 pares de segmentos tangentes iguais nos vértices A, B, C e D, somamos os lados opostos e obtemos a+b+c+d em ambos.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 60,
        q: 'Qual das sequências abaixo (AB, BC, CD, AD) <strong>pode</strong> corresponder a um quadrilátero circunscritível?',
        alts: ['5, 7, 8, 9', '4, 6, 8, 10', '3, 5, 6, 7', '5, 8, 9, 6'],
        correta: 3,
        res: 'Conferindo Pitot (AB + CD = BC + AD): 5 + 9 = 14 e 8 + 6 = 14 ✓.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 60,
        q: 'Os lados consecutivos de um quadrilátero circunscrito medem <strong>x + 2</strong>, <strong>2x</strong>, <strong>x + 6</strong> e <strong>3x − 4</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['2', '3', '4', '5'],
        correta: 2,
        res: 'Por Pitot: (x + 2) + (x + 6) = 2x + (3x − 4) ⇒ 2x + 8 = 5x − 4 ⇒ 3x = 12 ⇒ x = 4 (lados 6, 8, 10 e 8).'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 60,
        q: 'Um trapézio isósceles circunscrito tem bases <strong>8 cm e 14 cm</strong>. Quanto mede cada <strong>lado oblíquo</strong>?',
        alts: ['11 cm', '10 cm', '12 cm', '22 cm'],
        correta: 0,
        res: 'Soma das bases = 8 + 14 = 22 cm = soma dos dois lados oblíquos iguais. Cada lado = 22 ÷ 2 = 11 cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 90,
        q: 'Um quadrilátero circunscrito tem perímetro <strong>56 cm</strong>. Se os lados opostos AB e CD estão na razão <strong>3 : 4</strong>, quanto mede o lado <strong>CD</strong>?',
        alts: ['12 cm', '14 cm', '24 cm', '16 cm'],
        correta: 3,
        res: 'AB + CD = 56 ÷ 2 = 28 cm. Em 3 + 4 = 7 partes, cada parte vale 28 ÷ 7 = 4 cm. Logo CD = 4 · 4 = 16 cm.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 163',
        tempo: 90,
        q: 'Um trapézio retângulo circunscrito tem bases <strong>6 cm e 12 cm</strong> e lado oblíquo <strong>10 cm</strong>. Quanto mede a <strong>altura</strong> (e o diâmetro da circunferência inscrita)?',
        alts: ['6 cm', '8 cm', '9 cm', '10 cm'],
        correta: 1,
        res: 'Por Pitot: b + B = h + oblíquo ⇒ 6 + 12 = h + 10 ⇒ h = 8 cm (que também é o diâmetro do círculo inscrito).'
      }
    ]
  };

  // =========================================================================
  // 8. 8ef-l08-mod-164 — Arcos e circunferências
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-164'] = {
    titulo: 'Arcos e circunferências',
    referencia: 'Livro 8 • Grupo 11 • Módulo 164',
    moduloAnterior: 'Quadriláteros circunscritíveis',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 163',
      titulo: 'O Essencial: Quadriláteros Circunscritíveis',
      mapaSvg: svgMapa('Teorema', 'de Pitot', 'Mapa mental do Módulo 163: Quadriláteros circunscritíveis', ['1. CONDIÇÃO', '4 lados tangentes', 'AB + CD = BC + AD'], ['2. PERÍMETRO', 'Cada par vale metade', 'P = 2 · (AB + CD)'], ['3. SEMPRE VALEM', 'Lados todos iguais', 'Quadrado e losango'], ['4. NÃO VALEM', 'Retângulo não quadrado', 'Ex.: 6 + 6 ≠ 10 + 10']),
      pontos: [
        'Pelo <strong>Teorema de Pitot</strong>, em quadriláteros circunscritos: <strong>AB + CD = BC + AD</strong>.',
        'O perímetro total equivale ao dobro da soma de qualquer par de lados opostos: <strong>P = 2 · S</strong>.',
        'Todo <strong>quadrado</strong> e todo <strong>losango</strong> são circunscritíveis; retângulos não quadrados não são.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 30,
        q: 'Em todo quadrilátero ABCD circunscrito a uma circunferência, vale a relação de Pitot:',
        alts: ['AB + CD = BC + AD', 'AB + BC = CD + AD', 'AB · BC = CD · AD', 'AB = CD apenas'],
        correta: 0,
        res: 'A soma das medidas dos lados opostos é sempre igual.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 30,
        q: 'Se <strong>AB + CD = 18 cm</strong> em um quadrilátero circunscrito, o seu perímetro vale:',
        alts: ['18 cm', '36 cm', '9 cm', '54 cm'],
        correta: 1,
        res: 'P = 2 · (AB + CD) = 2 · 18 = 36 cm.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 30,
        q: 'Qual figura é <strong>sempre</strong> circunscritível a uma circunferência?',
        alts: ['Retângulo 4 × 9', 'Trapézio escaleno', 'Losango', 'Paralelogramo 3 × 8'],
        correta: 2,
        res: 'Todos os lados do losango são iguais, satisfazendo L + L = L + L.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 30,
        q: 'Em um quadrilátero circunscrito com <strong>AB = 7</strong>, <strong>BC = 10</strong> e <strong>CD = 13</strong>, o lado <strong>AD</strong> mede:',
        alts: ['6', '13', '20', '10'],
        correta: 3,
        res: '7 + 13 = 10 + AD ⇒ 20 = 10 + AD ⇒ AD = 10.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 30,
        q: 'Em graus, quanto mede uma <strong>volta completa</strong> de uma circunferência?',
        alts: ['180°', '360°', '90°', '270°'],
        correta: 1,
        res: 'A circunferência inteira corresponde a um arco completo de 360°.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 60,
        q: 'Quanto mede a <strong>metade</strong> de uma circunferência (semicircunferência) em graus?',
        alts: ['180°', '90°', '120°', '360°'],
        correta: 0,
        res: '360° ÷ 2 = 180°.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 60,
        q: 'O comprimento linear (em cm ou metros) da volta completa de uma circunferência de raio <strong>r</strong> é dado por:',
        alts: ['πr²', 'πr', '2πr', '4πr'],
        correta: 2,
        res: 'C = 2πr é a fórmula do comprimento (perímetro) da circunferência.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 163',
        tempo: 60,
        q: 'Um ângulo cujo vértice fica exatamente no <strong>centro O</strong> da circunferência chama-se:',
        alts: ['Ângulo inscrito', 'Ângulo reto', 'Ângulo externo', 'Ângulo central'],
        correta: 3,
        res: 'Por definição, ângulo central tem vértice no centro O e lados contendo dois raios.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 30,
        q: 'Qual é a relação entre a <strong>medida angular</strong> de um arco AB e a medida do <strong>ângulo central AÔB</strong> correspondente?',
        svg: svgArcoCentral(72, 'med(AB) = AÔB', 'Volta completa = 360°', 'Arco AB determinado pelo ângulo central de 72 graus'),
        alts: [
          'O arco mede o dobro do ângulo central.',
          'São exatamente iguais: med(arco AB) = AÔB.',
          'O arco mede a metade do ângulo central.',
          'Somam sempre 180°.'
        ],
        correta: 1,
        res: 'Por definição, a medida em graus de um arco é igual à medida do seu ângulo central.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 30,
        q: 'Dois pontos distintos A e B sobre uma circunferência determinam um arco menor e um arco maior. A <strong>soma</strong> das medidas angulares desses dois arcos é:',
        alts: ['90°', '180°', '360°', '270°'],
        correta: 2,
        res: 'Os dois arcos juntos completam a circunferência inteira: arco menor + arco maior = 360°.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 30,
        q: 'Qual é a fórmula do <strong>comprimento linear L</strong> de um arco de ângulo central α (em graus) numa circunferência de raio r?',
        alts: [
          'L = (α / 360°) · 2πr',
          'L = (α / 360°) · πr²',
          'L = α · r',
          'L = 2πr ÷ α'
        ],
        correta: 0,
        res: 'Por regra de três, L é a fração α/360° do comprimento total 2πr.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 30,
        q: 'Uma <strong>semicircunferência</strong> é um arco determinado por um diâmetro. Sua medida angular é sempre:',
        alts: ['90°', '120°', '360°', '180°'],
        correta: 3,
        res: 'O ângulo central de um diâmetro é um ângulo raso (180°), logo a semicircunferência mede 180°.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 30,
        q: 'Se o ângulo central AÔB mede <strong>72°</strong>, qual é a medida do <strong>arco maior AB</strong>?',
        alts: ['108°', '288°', '144°', '252°'],
        correta: 1,
        res: 'Arco maior = 360° − 72° = 288°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 30,
        q: 'Qual fração da circunferência inteira corresponde a um arco de <strong>60°</strong>?',
        alts: ['1/6', '1/4', '1/5', '1/8'],
        correta: 0,
        res: '60° ÷ 360° = 1/6 da volta completa.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 60,
        q: 'Duas circunferências de <strong>raios diferentes</strong> possuem arcos de <strong>60°</strong>. O que podemos afirmar sobre eles?',
        alts: [
          'Têm mesmo comprimento linear e mesma medida em graus.',
          'Têm comprimentos lineares diferentes e medidas em graus diferentes.',
          'Têm a mesma medida angular (60°), mas o de maior raio tem maior comprimento linear.',
          'O de menor raio tem maior comprimento linear.'
        ],
        correta: 2,
        res: 'A medida angular (60°) depende só do ângulo central; já o comprimento L = (60/360)·2πr cresce com o raio r.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 60,
        q: 'Em um relógio analógico, cada hora inteira (ex.: do 12 ao 1) corresponde a um arco de:',
        alts: ['15°', '45°', '60°', '30°'],
        correta: 3,
        res: 'São 12 espaços iguais na volta completa: 360° ÷ 12 = 30° por hora.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 60,
        q: 'Numa circunferência de raio <strong>r = 10 cm</strong>, calcule o comprimento linear de um arco de <strong>72°</strong> (em função de π).',
        svg: svgArcoCentral(72, 'α = 72° • r = 10 cm', 'L = (α / 360°) · 2πr', 'Arco de 72 graus em circunferência de raio 10 cm'),
        alts: ['2π cm', '4π cm', '5π cm', '10π cm'],
        correta: 1,
        res: '72°/360° = 1/5. Comprimento total = 2π(10) = 20π. Logo L = 20π ÷ 5 = 4π cm.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 60,
        q: 'Em uma circunferência de raio <strong>r = 12 cm</strong>, quanto mede o comprimento de um arco de <strong>90°</strong> (em função de π)?',
        alts: ['3π cm', '12π cm', '6π cm', '24π cm'],
        correta: 2,
        res: '90° = 1/4 da volta. L = (1/4) · 2π(12) = 24π ÷ 4 = 6π cm.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 90,
        q: 'Um arco de <strong>120°</strong> tem comprimento igual a <strong>6π cm</strong>. Quanto mede o <strong>raio r</strong> dessa circunferência?',
        alts: ['9 cm', '3 cm', '6 cm', '18 cm'],
        correta: 0,
        res: '120° = 1/3 da volta. Se 1/3 vale 6π, a circunferência inteira mede 18π ⇒ 2πr = 18π ⇒ r = 9 cm.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 164',
        tempo: 90,
        q: 'Em um relógio, qual é a medida do <strong>menor arco</strong> determinado pelos ponteiros exatamente às <strong>4 horas</strong>?',
        alts: ['90°', '150°', '100°', '120°'],
        correta: 3,
        res: 'Às 4h há 4 espaços de hora entre o 12 e o 4. Como cada espaço vale 30°, 4 · 30° = 120°.'
      }
    ]
  };

  // =========================================================================
  // 9. 8ef-l08-mod-165-166 — Ângulos inscritos e ângulo de segmento
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-165-166'] = {
    titulo: 'Ângulos inscritos na circunferência e ângulo de segmento',
    referencia: 'Livro 8 • Grupo 11 • Módulos 165 e 166',
    moduloAnterior: 'Arcos e circunferências',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 164',
      titulo: 'O Essencial: Arcos e Circunferências',
      mapaSvg: svgMapa('Arcos', 'e ângulo central', 'Mapa mental do Módulo 164: Arcos e circunferências', ['1. ÂNGULO CENTRAL', 'Vértice no centro O', 'med(AB) = AÔB'], ['2. ARCO MAIOR/MENOR', 'Completam a volta', 'Soma = 360°'], ['3. SEMICIRCUNFERÊNCIA', 'Metade da volta', 'Medida = 180°'], ['4. COMPRIMENTO L', 'Regra de três com 2πr', 'L = (α / 360°) · 2πr']),
      pontos: [
        'A <strong>medida angular do arco AB</strong> é exatamente igual ao <strong>ângulo central AÔB</strong>.',
        'Arco menor + arco maior = <strong>360°</strong>; uma semicircunferência mede <strong>180°</strong>.',
        'Comprimento linear do arco: <strong>L = (α / 360°) · 2πr</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 30,
        q: 'Qual é a medida angular de um arco quando seu ângulo central mede <strong>84°</strong>?',
        alts: ['42°', '168°', '84°', '96°'],
        correta: 2,
        res: 'A medida angular do arco é igual à do ângulo central correspondente: 84°.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 30,
        q: 'Se o arco menor AB mede <strong>100°</strong>, quanto mede o arco maior AB?',
        alts: ['260°', '80°', '180°', '200°'],
        correta: 0,
        res: '360° − 100° = 260°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 30,
        q: 'Uma semicircunferência tem medida angular igual a:',
        alts: ['90°', '120°', '360°', '180°'],
        correta: 3,
        res: 'Metade de 360° = 180°.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 30,
        q: 'Qual é a metade de um arco que mede <strong>116°</strong>?',
        alts: ['56°', '58°', '62°', '232°'],
        correta: 1,
        res: '116° ÷ 2 = 58°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 30,
        q: 'No <strong>ângulo central</strong>, onde fica localizado o vértice?',
        alts: [
          'Sobre a circunferência.',
          'Fora da circunferência.',
          'No centro O.',
          'No ponto de tangência.'
        ],
        correta: 2,
        res: 'O vértice do ângulo central é o próprio centro O; já no inscrito fica sobre a linha.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 60,
        q: 'Em uma circunferência de raio <strong>r = 6 cm</strong>, um arco de <strong>180°</strong> tem comprimento:',
        alts: ['6π cm', '12π cm', '3π cm', '18π cm'],
        correta: 0,
        res: 'Metade de 2π(6) = 12π ÷ 2 = 6π cm.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 60,
        q: 'Quando o vértice de um ângulo sai do centro e vai parar <strong>sobre a circunferência</strong>, mantendo o mesmo arco AB, o que acontece com sua abertura?',
        alts: ['Dobra.', 'Permanece igual.', 'Aumenta 90°.', 'Cai pela metade.'],
        correta: 3,
        res: 'O ângulo inscrito mede exatamente a metade do ângulo central que enxerga o mesmo arco.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 164',
        tempo: 60,
        q: 'Quais dois elementos formam um <strong>ângulo de segmento</strong>?',
        alts: [
          'Dois raios.',
          'Uma corda e uma reta tangente na extremidade da corda.',
          'Duas retas externas.',
          'Duas coroas circulares.'
        ],
        correta: 1,
        res: 'O ângulo de segmento tem vértice no ponto de tangência, com um lado sendo corda e outro tangente.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 30,
        q: 'Um <strong>ângulo inscrito</strong> na circunferência mede sempre:',
        svg: svgAngInscrito('inscrito', 'Ângulo Inscrito', 'β = arco AB / 2', 'Ângulo inscrito V enxergando o mesmo arco AB que o central'),
        alts: [
          'O dobro do arco que enxerga.',
          'Igual ao arco que enxerga.',
          'A metade do arco (e do ângulo central) que enxerga.',
          'Um quarto do arco que enxerga.'
        ],
        correta: 2,
        res: 'Teorema fundamental: β = (arco AB) ÷ 2 = (ângulo central) ÷ 2.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 30,
        q: 'Qual é a regra para calcular a medida de um <strong>ângulo de segmento</strong> (corda + tangente)?',
        svg: svgAngInscrito('segmento', 'Ângulo de Segmento', 'θ = arco AB / 2', 'Ângulo de segmento formado por corda AB e reta tangente em A'),
        alts: [
          'Metade da medida do arco subtendido (θ = AB / 2).',
          'Sempre igual a 90°.',
          'O dobro do arco subtendido.',
          'Igual à medida inteira do arco.'
        ],
        correta: 0,
        res: 'O ângulo de segmento obedece à mesma regra do ângulo inscrito: mede metade do arco AB.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 30,
        q: 'Dois ângulos inscritos diferentes enxergam exatamente o <strong>mesmo arco AB</strong>. Logo, eles são:',
        alts: ['Suplementares.', 'Complementares.', 'Um o dobro do outro.', 'Sempre iguais (congruentes).'],
        correta: 3,
        res: 'Ambos medem (arco AB) ÷ 2; portanto têm exatamente a mesma medida.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 30,
        q: 'Se um ângulo inscrito mede <strong>x</strong>, quanto mede o <strong>ângulo central</strong> que enxerga o mesmo arco?',
        alts: ['x ÷ 2', '2 · x', 'x', '180° − x'],
        correta: 1,
        res: 'Se o inscrito é metade do central, o central é sempre o dobro do inscrito: 2x.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 30,
        q: 'Um ângulo inscrito enxerga o mesmo arco que um ângulo central de <strong>116°</strong>. Quanto mede esse ângulo inscrito?',
        alts: ['116°', '232°', '58°', '64°'],
        correta: 2,
        res: 'β = 116° ÷ 2 = 58°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 30,
        q: 'Uma corda AB subtende um arco de <strong>110°</strong>. Quanto mede o <strong>ângulo de segmento</strong> formado por essa corda e a tangente em A?',
        alts: ['55°', '110°', '220°', '70°'],
        correta: 0,
        res: 'θ = arco AB ÷ 2 = 110° ÷ 2 = 55°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 60,
        q: 'O que acontece quando um ângulo de segmento e um ângulo inscrito enxergam o <strong>mesmo arco AB</strong>?',
        alts: [
          'O de segmento é maior.',
          'Ambos têm exatamente a mesma medida.',
          'O inscrito é o dobro do de segmento.',
          'Somam 90°.'
        ],
        correta: 1,
        res: 'Ambos valem (arco AB) ÷ 2, sendo portanto congruentes.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 60,
        q: 'Se um ângulo inscrito é <strong>agudo</strong> (menor que 90°), o arco que ele enxerga é:',
        alts: [
          'Maior que 180°.',
          'Exatamente 180°.',
          'Menor que 90°.',
          'Menor que 180°.'
        ],
        correta: 3,
        res: 'Se arco ÷ 2 &lt; 90°, então arco &lt; 180°.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 60,
        q: 'Um ângulo inscrito mede <strong>37°</strong>. Qual é a medida do <strong>arco AB</strong> que ele enxerga?',
        alts: ['18,5°', '37°', '74°', '143°'],
        correta: 2,
        res: 'Arco = 2 · 37° = 74°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 60,
        q: 'Se o ângulo central mede <strong>2x + 20°</strong> e o ângulo inscrito correspondente mede <strong>50°</strong>, quanto vale <strong>x</strong>?',
        alts: ['40°', '15°', '80°', '30°'],
        correta: 0,
        res: 'O central vale o dobro do inscrito: 2x + 20° = 100° ⇒ 2x = 80° ⇒ x = 40°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 90,
        q: 'Um ângulo inscrito mede <strong>x + 15°</strong> e o ângulo central correspondente mede <strong>3x − 10°</strong>. Qual é a medida do <strong>ângulo central</strong>?',
        alts: ['40°', '55°', '100°', '110°'],
        correta: 3,
        res: '3x − 10 = 2(x + 15) ⇒ 3x − 10 = 2x + 30 ⇒ x = 40°. Logo central = 3(40) − 10 = 110°.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 165–166',
        tempo: 90,
        q: 'A soma de um ângulo inscrito com o ângulo central que enxerga o mesmo arco é <strong>135°</strong>. Quanto mede o <strong>arco</strong> correspondente?',
        alts: ['45°', '90°', '67,5°', '135°'],
        correta: 1,
        res: 'Se inscrito = β, central = 2β. Assim β + 2β = 135° ⇒ 3β = 135° ⇒ β = 45°. Arco = 2β = 90°.'
      }
    ]
  };

  // =========================================================================
  // 10. 8ef-l08-mod-167 — Ângulos inscritos na semicircunferência e excêntricos
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-167'] = {
    titulo: 'Ângulos inscritos na semicircunferência e excêntricos',
    referencia: 'Livro 8 • Grupo 11 • Módulo 167',
    moduloAnterior: 'Ângulos inscritos na circunferência e ângulo de segmento',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 165 e 166',
      titulo: 'O Essencial: Ângulo Inscrito e de Segmento',
      mapaSvg: svgMapa('Inscrito e', 'Segmento', 'Mapa mental dos Módulos 165 e 166: Ângulos inscritos e de segmento', ['1. INSCRITO', 'Vértice na circunferência', 'β = arco / 2 = central / 2'], ['2. DE SEGMENTO', 'Corda + tangente', 'θ = arco / 2'], ['3. MESMO ARCO', 'Todos os inscritos iguais', 'Central = 2 · inscrito'], ['4. CASO ESPECIAL', 'Arco de 180° (diâmetro)', 'Inscrito = 90°!']),
      pontos: [
        'Tanto o <strong>ângulo inscrito</strong> quanto o <strong>ângulo de segmento</strong> medem metade do arco.',
        'O <strong>ângulo central</strong> é sempre o dobro do ângulo inscrito correspondente.',
        'Todos os ângulos inscritos que enxergam o mesmo arco são congruentes.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 30,
        q: 'Um ângulo inscrito mede sempre a <strong>_____</strong> do arco que ele enxerga.',
        alts: ['Metade', 'Soma', 'Diferença', 'Quarta parte'],
        correta: 0,
        res: 'Teorema do ângulo inscrito: β = (arco) ÷ 2.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 30,
        q: 'Se um ângulo inscrito enxerga um arco de <strong>140°</strong>, ele mede:',
        alts: ['140°', '70°', '280°', '40°'],
        correta: 1,
        res: '140° ÷ 2 = 70°.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 30,
        q: 'Um ângulo de segmento é formado por:',
        alts: ['Dois diâmetros.', 'Duas retas externas.', 'Uma corda e uma tangente.', 'Dois raios.'],
        correta: 2,
        res: 'Seu vértice fica no ponto de tangência, entre a corda e a reta tangente.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 30,
        q: 'Se um ângulo inscrito mede <strong>45°</strong>, quanto mede o arco correspondente?',
        alts: ['22,5°', '45°', '135°', '90°'],
        correta: 3,
        res: 'Arco = 2 · 45° = 90°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 30,
        q: 'Quanto mede a metade de uma <strong>semicircunferência</strong> (180°)?',
        alts: ['45°', '90°', '120°', '60°'],
        correta: 1,
        res: '180° ÷ 2 = 90° (ângulo reto!).'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 60,
        q: 'A soma de dois ângulos de <strong>100° e 40°</strong> dividida por 2 (semissoma) resulta em:',
        alts: ['30°', '140°', '60°', '70°'],
        correta: 3,
        res: '(100° + 40°) ÷ 2 = 140° ÷ 2 = 70°.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 60,
        q: 'A diferença entre <strong>100° e 40°</strong> dividida por 2 (semidiferença) resulta em:',
        alts: ['30°', '70°', '60°', '20°'],
        correta: 0,
        res: '(100° − 40°) ÷ 2 = 60° ÷ 2 = 30°.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 165–166',
        tempo: 60,
        q: 'A soma dos três ângulos internos de qualquer triângulo é sempre:',
        alts: ['90°', '360°', '180°', '270°'],
        correta: 2,
        res: 'Em todo triângulo euclidiano, a soma dos ângulos internos vale 180°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 30,
        q: 'Todo triângulo inscrito em uma <strong>semicircunferência</strong> (tendo o diâmetro como um dos lados) é sempre:',
        svg: svgAngInscrito('semicirc', 'Semicircunferência (180°)', 'Ângulo reto = 90°', 'Triângulo inscrito em semicircunferência com ângulo reto no vértice C'),
        alts: ['Equilátero', 'Obtusângulo', 'Retângulo (90°)', 'Isósceles sempre'],
        correta: 2,
        res: 'O vértice oposto ao diâmetro enxerga um arco de 180°, logo mede 180° ÷ 2 = 90°.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 30,
        q: 'No triângulo retângulo inscrito em uma circunferência, qual segmento é sempre a <strong>hipotenusa</strong>?',
        alts: ['O diâmetro.', 'O raio.', 'Uma corda qualquer.', 'Um lado externo.'],
        correta: 0,
        res: 'A hipotenusa fica oposta ao ângulo de 90° e coincide exatamente com o diâmetro.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 30,
        q: 'Como calculamos um <strong>ângulo excêntrico interior</strong> (cruzamento de duas cordas dentro do círculo)?',
        svg: svgExcentrico('interior', 'Excêntrico Interior', 'x = (AB + CD) / 2', 'Duas cordas se cruzando no interior da circunferência'),
        alts: [
          'Subtraímos os arcos e dividimos por 2.',
          'Multiplicamos os arcos.',
          'Somamos os arcos sem dividir.',
          'Somamos os arcos opostos e dividimos por 2 (semissoma).'
        ],
        correta: 3,
        res: 'Dentro do círculo: x = (AB + CD) ÷ 2 (semissoma dos arcos compreendidos).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 30,
        q: 'Como calculamos um <strong>ângulo excêntrico exterior</strong> (duas secantes que se encontram fora do círculo)?',
        svg: svgExcentrico('exterior', 'Excêntrico Exterior', 'y = (AB − CD) / 2', 'Duas secantes partindo de um ponto externo'),
        alts: [
          'Semissoma: (AB + CD) / 2.',
          'Semidiferença: (AB − CD) / 2.',
          'Diferença sem dividir: AB − CD.',
          'Dobro do arco maior.'
        ],
        correta: 1,
        res: 'Fora do círculo: y = (arco maior − arco menor) ÷ 2.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 30,
        q: 'Duas cordas se cruzam no interior da circunferência formando arcos opostos de <strong>100° e 40°</strong>. Qual é a medida do ângulo excêntrico interior?',
        alts: ['30°', '60°', '70°', '140°'],
        correta: 2,
        res: 'x = (100° + 40°) ÷ 2 = 140° ÷ 2 = 70°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 30,
        q: 'Duas secantes se encontram fora da circunferência e determinam arcos de <strong>100° e 40°</strong>. Qual é a medida do ângulo excêntrico exterior?',
        alts: ['30°', '70°', '60°', '50°'],
        correta: 0,
        res: 'y = (100° − 40°) ÷ 2 = 60° ÷ 2 = 30°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 60,
        q: 'Quando duas cordas se cruzam exatamente no <strong>centro O</strong>, os arcos opostos são iguais (α = α) e a fórmula da semissoma devolve:',
        alts: ['α ÷ 2', 'α (o próprio ângulo central!)', '2α', '90° sempre'],
        correta: 1,
        res: '(α + α) ÷ 2 = 2α ÷ 2 = α: o ângulo central é caso limite do excêntrico interior.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 60,
        q: 'Em um triângulo ABC inscrito numa semicircunferência de diâmetro AB, os outros dois ângulos (Â e B̂) são sempre:',
        alts: [
          'Obtusos.',
          'Suplementares (somam 180°).',
          'Iguais a 60°.',
          'Complementares (somam 90°).'
        ],
        correta: 3,
        res: 'Como Ĉ = 90°, resta Â + B̂ = 180° − 90° = 90°.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 60,
        q: 'No triângulo ABC inscrito numa semicircunferência de diâmetro AB, se <strong>Â = 34°</strong>, quanto mede o ângulo <strong>B̂</strong>?',
        alts: ['146°', '34°', '56°', '66°'],
        correta: 2,
        res: 'Ĉ = 90° ⇒ B̂ = 90° − 34° = 56°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 60,
        q: 'Um ângulo excêntrico exterior mede <strong>25°</strong> e o arco menor mede <strong>30°</strong>. Quanto mede o <strong>arco maior</strong>?',
        alts: ['80°', '55°', '50°', '110°'],
        correta: 0,
        res: '(M − 30°) ÷ 2 = 25° ⇒ M − 30° = 50° ⇒ M = 80°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 90,
        q: 'Um ângulo excêntrico interior mede <strong>65°</strong> e um dos arcos opostos mede <strong>90°</strong>. Quanto mede o outro arco oposto?',
        alts: ['25°', '35°', '155°', '40°'],
        correta: 3,
        res: '(90° + x) ÷ 2 = 65° ⇒ 90° + x = 130° ⇒ x = 40°.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 167',
        tempo: 90,
        q: 'Um triângulo retângulo está inscrito em uma circunferência de <strong>raio 5 cm</strong>. Se um dos catetos mede <strong>6 cm</strong>, quanto mede o outro cateto?',
        alts: ['4 cm', '8 cm', '7 cm', '10 cm'],
        correta: 1,
        res: 'Hipotenusa = diâmetro = 2 · 5 = 10 cm. Cateto² + 6² = 10² ⇒ Cateto² = 64 ⇒ Cateto = 8 cm.'
      }
    ]
  };

  // =========================================================================
  // 11. 8ef-l08-mod-168 — Quadriláteros inscritíveis
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-168'] = {
    titulo: 'Quadriláteros inscritíveis',
    referencia: 'Livro 8 • Grupo 11 • Módulo 168',
    moduloAnterior: 'Ângulos inscritos na semicircunferência e excêntricos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 167',
      titulo: 'O Essencial: Semicircunferência e Excêntricos',
      mapaSvg: svgMapa('Semicírculo e', 'Excêntricos', 'Mapa mental do Módulo 167: Semicircunferência e ângulos excêntricos', ['1. SEMICIRCUNFERÊNCIA', 'Inscrito sobre o diâmetro', 'Sempre = 90°'], ['2. EXCÊNTRICO INT.', 'Cruzamento dentro', 'x = (AB + CD) / 2'], ['3. EXCÊNTRICO EXT.', 'Cruzamento fora', 'y = (AB − CD) / 2'], ['4. PONTE PRO MÓD. 168', 'Ângulos opostos no círculo', 'Somam 360° ÷ 2 = 180°']),
      pontos: [
        'Todo triângulo inscrito em uma semicircunferência é <strong>retângulo (90°)</strong>.',
        'Excêntrico <strong>interior</strong>: semissoma <strong>(AB + CD)/2</strong>; <strong>exterior</strong>: semidiferença <strong>(AB − CD)/2</strong>.',
        'Dois ângulos inscritos opostos em um quadrilátero enxergam juntos 360°, logo somam <strong>180°</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 30,
        q: 'Todo triângulo inscrito em uma semicircunferência possui um ângulo de:',
        alts: ['60°', '45°', '90°', '120°'],
        correta: 2,
        res: 'O ângulo oposto ao diâmetro enxerga 180° e mede 180° ÷ 2 = 90°.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 30,
        q: 'Para calcular o ângulo excêntrico <strong>interior</strong>, fazemos a:',
        alts: ['Semissoma dos arcos.', 'Semidiferença dos arcos.', 'Soma sem dividir.', 'Multiplicação dos arcos.'],
        correta: 0,
        res: 'Dentro do círculo: x = (AB + CD) ÷ 2.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 30,
        q: 'Para calcular o ângulo excêntrico <strong>exterior</strong>, fazemos a:',
        alts: ['Semissoma dos arcos.', 'Soma dos arcos.', 'Produto dos arcos.', 'Semidiferença dos arcos.'],
        correta: 3,
        res: 'Fora do círculo: y = (AB − CD) ÷ 2.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 30,
        q: 'Dois ângulos são <strong>suplementares</strong> quando sua soma é 180°. Qual é o suplemento de <strong>75°</strong>?',
        alts: ['15°', '105°', '115°', '95°'],
        correta: 1,
        res: '180° − 75° = 105°.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 30,
        q: 'Qual é a soma dos <strong>4 ângulos internos</strong> de qualquer quadrilátero convexo?',
        alts: ['180°', '270°', '360°', '540°'],
        correta: 2,
        res: 'Todo quadrilátero pode ser dividido em 2 triângulos: 2 · 180° = 360°.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 60,
        q: 'Arcos opostos medem <strong>120° e 60°</strong>. O ângulo excêntrico interior correspondente é:',
        alts: ['90°', '30°', '60°', '180°'],
        correta: 0,
        res: '(120° + 60°) ÷ 2 = 180° ÷ 2 = 90°.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 60,
        q: 'Um quadrilátero é <strong>inscrito</strong> em uma circunferência quando:',
        alts: [
          'Os 4 lados tangenciam a circunferência.',
          'Apenas 2 vértices estão na linha.',
          'Ele tem todos os lados iguais.',
          'Os 4 vértices pertencem à circunferência.'
        ],
        correta: 3,
        res: 'Inscrito = por dentro, com os 4 vértices sobre a circunferência.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 167',
        tempo: 60,
        q: 'No quadrilátero ABCD inscrito, juntos os arcos enxergados por Â e Ĉ completam a circunferência (360°). Logo, Â + Ĉ vale:',
        alts: ['90°', '180°', '270°', '360°'],
        correta: 1,
        res: 'Cada um vale metade do seu arco: Â + Ĉ = 360° ÷ 2 = 180°.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 30,
        q: 'Em todo quadrilátero ABCD <strong>inscrito</strong> em uma circunferência, os ângulos internos opostos são sempre:',
        svg: svgQuadInscrito('Â', 'B̂', 'Ĉ', 'D̂', 'Quadrilátero ABCD inscrito em uma circunferência'),
        alts: [
          'Suplementares (Â + Ĉ = 180° e B̂ + D̂ = 180°).',
          'Complementares (somam 90°).',
          'Sempre iguais entre si.',
          'Todos agudos.'
        ],
        correta: 0,
        res: 'Propriedade característica dos quadriláteros inscritíveis: opostos somam 180°.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 30,
        q: 'Qual grupo reúne apenas quadriláteros que são <strong>sempre inscritíveis</strong>?',
        alts: [
          'Losango, quadrado e paralelogramo.',
          'Retângulo, quadrado e trapézio isósceles.',
          'Qualquer trapézio e losango.',
          'Paralelogramo qualquer e pipa.'
        ],
        correta: 1,
        res: 'Em retângulos, quadrados e trapézios isósceles, os ângulos opostos são sempre suplementares.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 30,
        q: 'Um <strong>losango não quadrado</strong> pode ser inscrito em uma circunferência?',
        alts: [
          'Sim, sempre.',
          'Sim, se tiver lado par.',
          'Não, pois seus opostos são iguais, mas não somam 180°.',
          'Sim, porque é circunscritível.'
        ],
        correta: 2,
        res: 'No losango os opostos são iguais (ex.: 60° e 60°, soma 120° ≠ 180°). Só é inscritível se for quadrado (90° + 90°).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 30,
        q: 'Por que <strong>Â + Ĉ = 180°</strong> em todo quadrilátero inscrito?',
        alts: [
          'Porque o centro fica sobre o lado AC.',
          'Porque todos os lados são iguais.',
          'Porque o quadrilátero é sempre um quadrado.',
          'Porque juntos enxergam a volta inteira (360° ÷ 2 = 180°).'
        ],
        correta: 3,
        res: 'Os ângulos inscritos opostos subtendem arcos complementares cuja soma é 360°; a metade de 360° é 180°.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 30,
        q: 'Um quadrilátero ABCD está inscrito em uma circunferência. Se <strong>Â = 75°</strong> e <strong>B̂ = 110°</strong>, quanto medem <strong>Ĉ</strong> e <strong>D̂</strong>?',
        svg: svgQuadInscrito('75°', '110°', '?', '?', 'Quadrilátero inscrito com Â=75 e B̂=110'),
        alts: [
          'Ĉ = 105° e D̂ = 70°',
          'Ĉ = 75° e D̂ = 110°',
          'Ĉ = 110° e D̂ = 75°',
          'Ĉ = 15° e D̂ = 70°'
        ],
        correta: 0,
        res: 'Ĉ = 180° − 75° = 105° e D̂ = 180° − 110° = 70°.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 30,
        q: 'Se um quadrilátero está inscrito e um ângulo mede <strong>92°</strong>, o ângulo oposto a ele mede:',
        alts: ['92°', '8°', '88°', '98°'],
        correta: 2,
        res: '180° − 92° = 88°.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 60,
        q: 'Qual quadrilátero é simultaneamente <strong>inscritível E circunscritível</strong> em TODOS os casos?',
        alts: ['Retângulo', 'Losango', 'Trapézio isósceles', 'Quadrado'],
        correta: 3,
        res: 'O quadrado tem 4 lados iguais (Pitot: circunscritível) e 4 ângulos de 90° (opostos somam 180°: inscritível).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 60,
        q: 'Se um quadrilátero convexo possui um par de ângulos opostos medindo <strong>80° e 100°</strong>, podemos concluir que:',
        alts: [
          'Ele é inscritível em uma circunferência.',
          'Ele é necessariamente um quadrado.',
          'Ele nunca pode ser inscrito.',
          'Seus 4 lados têm a mesma medida.'
        ],
        correta: 0,
        res: 'A condição é necessária e suficiente: se Â + Ĉ = 180° (e logo B̂ + D̂ = 180°), o quadrilátero é inscritível.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 60,
        q: 'Em um quadrilátero inscrito ABCD, <strong>Â = 2x + 10°</strong> e <strong>Ĉ = 3x + 20°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['20°', '30°', '40°', '50°'],
        correta: 1,
        res: '(2x + 10) + (3x + 20) = 180 ⇒ 5x + 30 = 180 ⇒ 5x = 150 ⇒ x = 30°.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 60,
        q: 'Um <strong>trapézio isósceles</strong> está inscrito em uma circunferência. Se um ângulo da base maior mede <strong>64°</strong>, quanto medem os dois ângulos da base menor?',
        alts: ['64° cada', '126° cada', '116° cada', '90° cada'],
        correta: 2,
        res: 'O oposto a 64° mede 180° − 64° = 116°. Como o trapézio é isósceles, ambos da base menor medem 116°.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 90,
        q: 'Em um quadrilátero inscrito, os ângulos opostos Â e Ĉ estão na razão <strong>4 : 5</strong>. Quanto mede o <strong>maior</strong> desses dois ângulos?',
        alts: ['80°', '100°', '90°', '120°'],
        correta: 1,
        res: '4 + 5 = 9 partes equivalem a 180°. Cada parte vale 20°. O maior (5 partes) mede 5 · 20° = 100°.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 168',
        tempo: 90,
        q: 'Num quadrilátero inscrito ABCD, sabe-se que <strong>B̂ = 128°</strong> e que a diagonal AC é bissetriz do ângulo <strong>Â</strong>. Se <strong>DÂC = 32°</strong>, quanto medem <strong>Ĉ</strong> e <strong>D̂</strong>?',
        alts: ['Ĉ = 52° e D̂ = 116°', 'Ĉ = 148° e D̂ = 52°', 'Ĉ = 64° e D̂ = 128°', 'Ĉ = 116° e D̂ = 52°'],
        correta: 3,
        res: 'Como AC é bissetriz de Â e DÂC = 32°, temos Â = 2 · 32° = 64°. Assim Ĉ = 180° − 64° = 116° e D̂ = 180° − 128° = 52°.'
      }
    ]
  };

  // =========================================================================
  // 12. 8ef-l09-mod-169-171 (OPENER) — Problemas de contagem
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l09-mod-169-171'] = {
    titulo: 'Problemas de contagem',
    referencia: 'Livro 9 • Grupo 12 • Módulos 169 a 171',
    moduloAnterior: '',

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 30,
        q: 'Segundo o <strong>Princípio Fundamental da Contagem (PFC)</strong>, se uma decisão ocorre em etapas independentes com <em>m</em>, <em>n</em> e <em>p</em> escolhas, o total de possibilidades é:',
        alts: ['m + n + p', 'm · n · p', '(m + n) ÷ p', 'm · n − p'],
        correta: 1,
        res: 'O PFC é o princípio multiplicativo: multiplicamos as quantidades de opções de cada etapa.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 30,
        q: 'Quando formamos senhas ou números <strong>sem repetição</strong> de elementos, o que acontece com o número de opções a cada nova etapa?',
        alts: [
          'Diminui em 1 opção disponível.',
          'Permanece sempre igual.',
          'Aumenta em 1 opção.',
          'É sempre dividido por 2.'
        ],
        correta: 0,
        res: 'Como o elemento escolhido não pode ser usado novamente, resta 1 opção a menos na etapa seguinte.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 30,
        q: 'Em um problema de contagem com alguma <strong>restrição</strong> (ex.: 1º dígito ≠ 0 ou número par), por qual etapa devemos começar?',
        alts: [
          'Sempre pela última casa.',
          'Sempre pela casa do meio.',
          'Sempre pela posição que possui a restrição.',
          'Tanto faz, mesmo sem cuidado.'
        ],
        correta: 2,
        res: 'Começar pela etapa restrita evita contar casos inválidos ou perder possibilidades.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 30,
        q: 'Para visualizar todos os caminhos possíveis de decisões em etapas sucessivas, usamos um:',
        alts: ['Quadrilátero inscrito', 'Raio perpendicular', 'Gráfico de coroa', 'Diagrama de árvore'],
        correta: 3,
        res: 'O diagrama de árvore ramifica cada escolha da etapa anterior e mostra todas as combinações finais.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 30,
        q: 'Com <strong>4 camisetas</strong>, <strong>3 calças</strong> e <strong>2 pares de tênis</strong>, quantos visuais diferentes podem ser montados?',
        svg: svgSlotsPFC(['4', '3', '2'], ['camisetas', 'calças', 'tênis'], 'Total = 4 × 3 × 2 = ?', 'Princípio multiplicativo com 4 camisetas, 3 calças e 2 tênis'),
        alts: ['9 visuais', '24 visuais', '14 visuais', '18 visuais'],
        correta: 1,
        res: 'Pelo PFC: 4 · 3 · 2 = 24 combinações diferentes.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 30,
        q: 'Quantos números de <strong>3 algarismos distintos</strong> podem ser formados usando apenas <strong>{1, 2, 3, 4, 5}</strong>?',
        svg: svgSlotsPFC(['5', '4', '3'], ['centenas', 'dezenas', 'unidades'], 'Algarismos distintos', 'Três etapas para números de 3 algarismos distintos'),
        alts: ['125', '12', '60', '20'],
        correta: 2,
        res: 'Sem repetição: 5 · 4 · 3 = 60 números distintos.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 60,
        q: 'Qual é a diferença entre contar senhas de 3 dígitos de {1,2,3,4,5} <strong>com repetição</strong> e <strong>sem repetição</strong>?',
        alts: [
          'Com repetição: 5·5·5 = 125; sem repetição: 5·4·3 = 60.',
          'Com repetição: 5·4·3 = 60; sem repetição: 5·5·5 = 125.',
          'Ambas dão 15.',
          'Com repetição: 5+5+5 = 15; sem repetição: 5+4+3 = 12.'
        ],
        correta: 0,
        res: 'Com repetição mantemos todas as 5 opções em cada casa (125); sem repetição reduzimos 1 a cada casa (60).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 60,
        q: 'Ao formar um número de <strong>3 algarismos</strong> usando {0, 1, 2, 3, 4}, por que a casa das <strong>centenas</strong> não pode receber o 0?',
        alts: [
          'Porque 0 é número negativo.',
          'Porque 0 é par.',
          'Porque 0 só existe na unidade.',
          'Porque 0 à esquerda formaria um número de apenas 2 algarismos.'
        ],
        correta: 3,
        res: 'Ex.: 042 é o número 42 (2 algarismos), não um número de 3 algarismos.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 60,
        q: 'Quantas senhas de <strong>3 letras distintas</strong> podemos formar com as vogais <strong>{A, E, I, O, U}</strong>?',
        alts: ['125', '60', '15', '100'],
        correta: 1,
        res: 'São 5 vogais distintas: 5 · 4 · 3 = 60 senhas.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 60,
        q: 'Um cardápio oferece <strong>3 entradas</strong>, <strong>5 pratos principais</strong> e <strong>4 sobremesas</strong>. Quantas refeições completas diferentes (1 de cada) existem?',
        alts: ['60', '12', '45', '35'],
        correta: 0,
        res: 'Pelo PFC: 3 · 5 · 4 = 60 refeições.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 90,
        q: 'Quantos números de <strong>3 algarismos distintos</strong> podemos formar com os algarismos <strong>{0, 1, 2, 3, 4}</strong>?',
        alts: ['60', '100', '48', '36'],
        correta: 2,
        res: 'Centenas (≠ 0): 4 opções. Dezenas (pode usar 0, mas sem repetir a centena): 4 opções. Unidades: 3 opções. Total: 4 · 4 · 3 = 48.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 169–171',
        tempo: 90,
        q: 'Quantos números <strong>pares</strong> de <strong>3 algarismos distintos</strong> podem ser formados usando <strong>{1, 2, 3, 4, 5}</strong>?',
        alts: ['12', '30', '36', '24'],
        correta: 3,
        res: 'Começando pela restrição (unidade par: 2 ou 4): 2 opções. Sobram 4 opções para centenas e 3 para dezenas: 4 · 3 · 2 = 24.'
      }
    ]
  };

  // =========================================================================
  // 13. 8ef-l09-mod-172-175 — Possibilidades e probabilidades
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l09-mod-172-175'] = {
    titulo: 'Possibilidades e probabilidades',
    referencia: 'Livro 9 • Grupo 12 • Módulos 172 a 175',
    moduloAnterior: 'Problemas de contagem',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 169 a 171',
      titulo: 'O Essencial: Problemas de Contagem',
      mapaSvg: svgMapa('Princípio', 'da Contagem', 'Mapa mental dos Módulos 169 a 171: Problemas de contagem', ['1. PFC', 'Etapas independentes', 'Total = m · n · p'], ['2. COM REPETIÇÃO', 'Mesmas opções sempre', 'Ex.: 5 · 5 · 5 = 125'], ['3. DISTINTOS', 'Perde 1 opção por etapa', 'Ex.: 5 · 4 · 3 = 60'], ['4. RESTRIÇÕES', 'Comece pela restrição', 'Ex.: 1º ≠ 0 ou último par']),
      pontos: [
        'O <strong>PFC</strong> multiplica as opções de cada etapa independente: <strong>m · n · p</strong>.',
        '<strong>Sem repetição</strong>: cada etapa perde 1 opção disponível.',
        'Esse total de possibilidades será o nosso <strong>espaço amostral n(Ω)</strong> em probabilidade.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 30,
        q: 'Pelo Princípio Fundamental da Contagem, para saber o total de escolhas independentes devemos:',
        alts: ['Multiplicar as opções de cada etapa.', 'Somar todas as opções.', 'Subtrair as opções.', 'Dividir a maior pela menor.'],
        correta: 0,
        res: 'O PFC é multiplicativo: Total = m · n · p.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 30,
        q: 'Ao formar códigos <strong>sem repetição</strong> de algarismos, cada nova casa possui:',
        alts: ['1 opção a mais.', '1 opção a menos.', 'Exatamente 10 opções.', 'A metade das opções.'],
        correta: 1,
        res: 'Cada escolha consome um elemento que não pode ser repetido.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 30,
        q: 'Com <strong>2 sabores</strong> de sorvete e <strong>3 tipos</strong> de cobertura, quantas combinações (1 de cada) existem?',
        alts: ['5', '8', '6', '9'],
        correta: 2,
        res: '2 · 3 = 6 combinações.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 30,
        q: 'Quantos resultados possíveis há ao lançar <strong>uma moeda</strong> e <strong>um dado</strong> comum?',
        alts: ['8', '6', '10', '12'],
        correta: 3,
        res: '2 · 6 = 12 resultados possíveis.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 30,
        q: 'A fração <strong>3 / 10</strong> escrita em porcentagem corresponde a:',
        alts: ['3%', '30%', '0,3%', '300%'],
        correta: 1,
        res: '3 ÷ 10 = 0,30 = 30%.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 60,
        q: 'Quantas placas distintas de <strong>2 letras diferentes</strong> podemos formar com <strong>{A, B, C, D}</strong>?',
        alts: ['16', '8', '6', '12'],
        correta: 3,
        res: 'Sem repetição: 4 · 3 = 12.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 60,
        q: 'O conjunto formado por <strong>todos os resultados possíveis</strong> de um experimento aleatório é chamado de:',
        alts: ['Espaço amostral (Ω).', 'Evento impossível.', 'Probabilidade nula.', 'Amostra viciada.'],
        correta: 0,
        res: 'Ω (ômega) reúne todas as possibilidades do experimento.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 169–171',
        tempo: 60,
        q: 'Em um experimento aleatório, um resultado tem <strong>mesma chance</strong> que os demais quando o experimento é:',
        alts: ['Impossível', 'Enviesado', 'Equiprovável', 'Determinístico'],
        correta: 2,
        res: 'Equiprovável significa que todos os casos elementares têm a mesma probabilidade.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 30,
        q: 'Na definição clássica de probabilidade (experimento equiprovável), <strong>P(E)</strong> é dada por:',
        alts: [
          'n(Ω) ÷ n(E)',
          'n(E) ÷ n(Ω)',
          'n(E) + n(Ω)',
          'n(E) · n(Ω)'
        ],
        correta: 1,
        res: 'Probabilidade clássica: casos favoráveis n(E) divididos pelo total de casos possíveis n(Ω).'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 30,
        q: 'Qual é o valor da probabilidade de um <strong>evento impossível</strong> e de um <strong>evento certo</strong>?',
        alts: [
          '0% e 100%',
          '100% e 0%',
          '50% e 100%',
          '0% e 50%'
        ],
        correta: 0,
        res: 'Sempre vale 0 ≤ P(E) ≤ 1: 0 (0%) para impossível e 1 (100%) para certo.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 30,
        q: 'A relação correta para o <strong>evento complementar</strong> (“não ocorrer E”) é:',
        alts: [
          'P(não E) = 1 + P(E)',
          'P(não E) = P(E) ÷ 2',
          'P(não E) = 1 − P(E)',
          'P(não E) = P(E)'
        ],
        correta: 2,
        res: 'Como E e “não E” esgotam o espaço amostral, P(E) + P(não E) = 1 ⇒ P(não E) = 1 − P(E).'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 30,
        q: 'Qual dos valores abaixo <strong>NÃO pode</strong> representar uma probabilidade?',
        alts: ['0,25', '7/10', '100%', '1,2'],
        correta: 3,
        res: 'Toda probabilidade está entre 0 e 1 (0% e 100%). O valor 1,2 (120%) ultrapassa o limite máximo.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 30,
        q: 'Na urna ilustrada (<strong>5 azuis, 3 vermelhas e 2 verdes</strong>), qual é a probabilidade de sortear 1 bolinha <strong>vermelha</strong>?',
        svg: svgUrna(
          [{c:'#2563EB',t:'Az'},{c:'#2563EB',t:'Az'},{c:'#DC2626',t:'Vm'},{c:'#10B981',t:'Vd'},{c:'#2563EB',t:'Az'},{c:'#DC2626',t:'Vm'},{c:'#2563EB',t:'Az'},{c:'#10B981',t:'Vd'},{c:'#2563EB',t:'Az'},{c:'#DC2626',t:'Vm'}],
          [{c:'#2563EB',t:'5 Azuis'},{c:'#DC2626',t:'3 Vermelhas'},{c:'#10B981',t:'2 Verdes'}]
        , 'Urna com 5 bolinhas azuis, 3 vermelhas e 2 verdes'),
        alts: ['20%', '30%', '50%', '33%'],
        correta: 1,
        res: 'Total n(Ω) = 5 + 3 + 2 = 10. P(vermelha) = 3/10 = 0,30 = 30%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 30,
        q: 'Na mesma urna (5 azuis, 3 vermelhas e 2 verdes), qual é a probabilidade de a bolinha sorteada <strong>NÃO ser verde</strong>?',
        alts: ['20%', '70%', '80%', '50%'],
        correta: 2,
        res: 'P(não verde) = 1 − P(verde) = 1 − 2/10 = 8/10 = 80%.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 60,
        q: 'Se a chance de chover amanhã é <strong>35%</strong>, qual é a probabilidade de <strong>NÃO chover</strong>?',
        alts: ['65%', '35%', '75%', '55%'],
        correta: 0,
        res: 'P(não chover) = 100% − 35% = 65%.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 60,
        q: 'Ao lançar um dado comum de 6 faces, o evento <strong>“obter o número 7”</strong> é classificado como:',
        alts: ['Evento provável', 'Evento certo', 'Evento complementar', 'Evento impossível'],
        correta: 3,
        res: 'Um dado comum só tem faces de 1 a 6; logo n(E) = 0 e P(E) = 0 (impossível).'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 60,
        q: 'No lançamento de um dado comum de 6 faces, qual é a probabilidade de sair um número <strong>primo</strong>?',
        alts: ['1/3', '1/2', '2/3', '1/6'],
        correta: 1,
        res: 'Primos no dado: {2, 3, 5} (3 casos). P = 3/6 = 1/2 = 50%.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 60,
        q: 'Uma caixa tem <strong>20 fichas</strong> numeradas de 1 a 20. Sorteando uma ficha, qual é a probabilidade de ser múltiplo de <strong>5</strong>?',
        alts: ['20%', '25%', '15%', '5%'],
        correta: 0,
        res: 'Múltiplos de 5: {5, 10, 15, 20} (4 fichas). P = 4/20 = 1/5 = 20%.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 90,
        q: 'Uma urna tem <strong>6 bolas azuis</strong> e algumas bolas vermelhas. Se a probabilidade de sortear uma bola azul é <strong>3/8</strong>, quantas bolas <strong>vermelhas</strong> há na urna?',
        alts: ['16', '12', '10', '8'],
        correta: 2,
        res: '6 / total = 3/8 ⇒ total = 16 bolas. Logo vermelhas = 16 − 6 = 10 bolas.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 172–175',
        tempo: 90,
        q: 'Sorteando uma letra ao acaso da palavra <strong>MATEMÁTICA</strong> (10 letras), qual é a probabilidade de sortear uma <strong>vogal</strong>?',
        alts: ['30%', '40%', '60%', '50%'],
        correta: 3,
        res: 'Vogais em MATEMÁTICA: A, E, Á, I, A (5 vogais em 10 letras). P = 5/10 = 1/2 = 50%.'
      }
    ]
  };

  // =========================================================================
  // 14. 8ef-l09-mod-176-177 — Amostras
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l09-mod-176-177'] = {
    titulo: 'Amostras',
    referencia: 'Livro 9 • Grupo 12 • Módulos 176 e 177',
    moduloAnterior: 'Possibilidades e probabilidades',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 172 a 175',
      titulo: 'O Essencial: Possibilidades e Probabilidades',
      mapaSvg: svgMapa('Probabilidade', 'Clássica', 'Mapa mental dos Módulos 172 a 175: Possibilidades e probabilidades', ['1. FÓRMULA', 'Experimento equiprovável', 'P(E) = n(E) / n(Ω)'], ['2. LIMITES', 'Impossível = 0%', 'Certo = 100%'], ['3. COMPLEMENTAR', 'Chance de não ocorrer', 'P(não E) = 1 − P(E)'], ['4. PRÓXIMO PASSO', 'Quando não sabemos tudo', 'Amostras e frequência']),
      pontos: [
        'Probabilidade clássica: <strong>P(E) = n(E) / n(Ω)</strong>, sempre entre <strong>0% e 100%</strong>.',
        'Evento complementar: <strong>P(não E) = 1 − P(E)</strong>.',
        'Na prática estatística, estudamos <strong>amostras representativas</strong> e a probabilidade <strong>frequentista</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 30,
        q: 'Na fórmula <strong>P(E) = n(E) / n(Ω)</strong>, o denominador n(Ω) representa:',
        alts: [
          'Apenas os casos favoráveis.',
          'O total de casos possíveis.',
          'O dobro dos acertos.',
          'A porcentagem final.'
        ],
        correta: 1,
        res: 'n(Ω) é a quantidade total de resultados do espaço amostral.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 30,
        q: 'Se <strong>P(E) = 0,25</strong>, quanto vale <strong>P(não E)</strong>?',
        alts: ['0,25', '0,50', '0,75', '1,25'],
        correta: 2,
        res: '1 − 0,25 = 0,75 (ou 75%).'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 30,
        q: 'Um evento com probabilidade igual a <strong>100%</strong> é chamado de:',
        alts: ['Evento impossível', 'Evento improvável', 'Evento aleatório nulo', 'Evento certo'],
        correta: 3,
        res: 'P = 1 (100%) indica certeza absoluta de ocorrência.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 30,
        q: 'Quanto é <strong>10% de 300</strong> alunos?',
        alts: ['30 alunos', '3 alunos', '15 alunos', '60 alunos'],
        correta: 0,
        res: '10% = 0,10; logo 0,10 · 300 = 30 alunos.'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 30,
        q: 'Em uma pesquisa estatística, quando entrevistamos <strong>apenas uma parte</strong> da população para representá-la, essa parte é chamada de:',
        alts: ['Amostra', 'Espaço vazio', 'Complemento', 'Evento impossível'],
        correta: 0,
        res: 'Amostra é um subconjunto selecionado da população pesquisada.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 60,
        q: 'Em uma escola com <strong>500 alunos</strong>, selecionamos <strong>50 alunos</strong>. Que fração percentual representa essa amostra?',
        alts: ['5%', '20%', '10%', '25%'],
        correta: 2,
        res: '50 ÷ 500 = 0,10 = 10%.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 60,
        q: 'Por que entrevistar <strong>somente</strong> os alunos do time de basquete sobre o esporte favorito da escola gera um resultado <strong>tendencioso</strong>?',
        alts: [
          'Porque o basquete não tem regras.',
          'Porque a amostra não representa proporcionalmente toda a escola (é enviesada).',
          'Porque a amostra é grande demais.',
          'Porque ninguém gosta de esportes.'
        ],
        correta: 1,
        res: 'Uma amostra escolhida só em um grupo interessado distorce a conclusão sobre o todo.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 172–175',
        tempo: 60,
        q: 'Ao repetir um experimento muitas vezes, a fração <strong>(nº de acertos) ÷ (nº de repetições)</strong> é chamada de:',
        alts: ['Evento certo', 'Corda média', 'Amostra sistemática', 'Frequência relativa'],
        correta: 3,
        res: 'A frequência relativa baseia a chamada probabilidade frequentista.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Quando sorteamos os participantes da amostra <strong>totalmente ao acaso</strong>, dando a todos a mesma chance (ex.: nomes numa urna), temos uma amostragem:',
        alts: ['Estratificada', 'Sistemática', 'Aleatória simples', 'Enviesada'],
        correta: 2,
        res: 'A amostragem aleatória simples funciona como um sorteio justo em que todos têm igual probabilidade.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Escolher <strong>1 em cada k elementos</strong> de uma lista ordenada (ex.: 1 a cada 10 produtos na esteira) caracteriza a amostragem:',
        alts: ['Sistemática', 'Estratificada', 'Aleatória simples', 'Impossível'],
        correta: 0,
        res: 'A amostragem sistemática segue um intervalo fixo k após o sorteio do ponto de partida.'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Quando dividimos a população em grupos (ex.: 8º e 9º ano) e sorteamos <strong>proporcionalmente</strong> em cada grupo, usamos amostragem:',
        alts: ['Sistemática', 'Aleatória viciada', 'De conveniência', 'Estratificada'],
        correta: 3,
        res: 'Na amostragem estratificada, cada estrato mantém na amostra a mesma proporção que tem na população.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'O que afirma a <strong>Lei dos Grandes Números</strong> (base da probabilidade frequentista)?',
        alts: [
          'Em poucos lançamentos a frequência relativa nunca varia.',
          'Quanto maior o número de repetições, mais a frequência relativa se aproxima da probabilidade teórica.',
          'Quanto mais repetições, mais longe fica do valor real.',
          'A probabilidade teórica muda a cada jogada.'
        ],
        correta: 1,
        res: 'Em 10 moedas pode sair 70% cara; em 10 000 lançamentos a frequência relativa converge para perto de 50%.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Uma escola tem <strong>300 alunos do 8º Ano</strong> e <strong>200 do 9º Ano</strong>. Numa amostra estratificada de <strong>50 alunos</strong>, quantos devem vir de cada ano?',
        svg: svgBarras([{l:'8º Ano (pop)',v:300},{l:'9º Ano (pop)',v:200}], 'População total = 500 • Amostra = 50 (10%)', 'População de 300 alunos no 8º ano e 200 no 9º ano'),
        alts: ['25 e 25', '40 e 10', '30 e 20', '35 e 15'],
        correta: 2,
        res: 'Fração amostral = 50/500 = 10%. Logo: 10% de 300 = 30 do 8º ano e 10% de 200 = 20 do 9º ano.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 30,
        q: 'Em <strong>200 lançamentos</strong> de uma moeda, saiu “Cara” <strong>106 vezes</strong>. Qual foi a <strong>frequência relativa</strong> de Cara?',
        alts: ['53%', '47%', '50%', '56%'],
        correta: 0,
        res: 'fr = 106 ÷ 200 = 0,53 = 53%.'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Por que muitas vezes realizamos uma pesquisa por <strong>amostragem</strong> em vez de um censo (pesquisar todos)?',
        alts: [
          'Porque o censo é proibido por lei.',
          'Para economizar tempo e custo mantendo alta confiabilidade quando a amostra é bem feita.',
          'Porque amostras nunca têm margem de erro.',
          'Porque só existe um grupo na população.'
        ],
        correta: 1,
        res: 'A amostragem bem planejada é mais rápida, barata e viável do que consultar milhões de pessoas.'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Ao inspecionar qualidade em uma fábrica, o controle retira a <strong>1ª peça sorteada entre 1 e 20</strong> e depois todas as peças a cada 20 unidades. Esse método é:',
        alts: ['Estratificado', 'Aleatório simples', 'De conveniência', 'Sistemático'],
        correta: 3,
        res: 'A retirada periódica de k em k (k = 20) define a amostragem sistemática.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Uma fábrica produziu <strong>1 200 peças</strong> e quer inspecionar uma amostra sistemática de <strong>60 peças</strong>. De quantas em quantas peças (passo <em>k</em>) deve inspecionar?',
        alts: ['k = 10', 'k = 15', 'k = 20', 'k = 30'],
        correta: 2,
        res: 'k = N ÷ n = 1 200 ÷ 60 = 20.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 60,
        q: 'Em um teste, um dado viciado mostrou a face <strong>6</strong> em <strong>90 de 300</strong> lançamentos. A probabilidade frequentista estimada da face 6 é:',
        alts: ['30%', '16,7%', '25%', '45%'],
        correta: 0,
        res: 'fr = 90 ÷ 300 = 0,30 = 30% (bem acima de 16,7%, sugerindo viés).'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 90,
        q: 'Uma cidade tem <strong>600 jovens</strong>, <strong>1 000 adultos</strong> e <strong>400 idosos</strong>. Em uma amostra estratificada de <strong>100 pessoas</strong>, quantos <strong>adultos</strong> devem ser entrevistados?',
        alts: ['30', '40', '20', '50'],
        correta: 3,
        res: 'Total = 600 + 1 000 + 400 = 2 000. Fração = 100/2 000 = 5%. Adultos: 5% de 1 000 = 50.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 176–177',
        tempo: 90,
        q: 'Em um lote de <strong>500 lâmpadas</strong>, uma amostra representativa de <strong>40 lâmpadas</strong> apresentou <strong>3 defeituosas</strong>. Quantas defeituosas são <strong>estimadas</strong> no lote inteiro?',
        alts: ['15', '38 (aprox. 37,5)', '25', '60'],
        correta: 1,
        res: 'Taxa = 3/40 = 7,5%. Estimativa = 7,5% de 500 = 37,5 (cerca de 38 lâmpadas).'
      }
    ]
  };

  // =========================================================================
  // 15. 8ef-l09-mod-178-180 — Resolução de problemas
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l09-mod-178-180'] = {
    titulo: 'Resolução de problemas',
    referencia: 'Livro 9 • Grupo 12 • Módulos 178 a 180',
    moduloAnterior: 'Amostras',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 176 e 177',
      titulo: 'O Essencial: Amostras e Frequência',
      mapaSvg: svgMapa('Amostras', 'e Frequência', 'Mapa mental dos Módulos 176 e 177: Amostras', ['1. ALEATÓRIA', 'Sorteio simples', 'Todos têm mesma chance'], ['2. SISTEMÁTICA', 'Intervalo fixo k', 'k = População / amostra'], ['3. ESTRATIFICADA', 'Proporcional por grupo', 'Mantém a fração de cada'], ['4. FREQUENTISTA', 'Muitas repetições', 'fr → P(teórica)']),
      pontos: [
        'Tipos de amostra: <strong>aleatória simples</strong>, <strong>sistemática</strong> (de k em k) e <strong>estratificada</strong> (proporcional).',
        'A probabilidade <strong>frequentista</strong> estima chances via <strong>fr = acertos / repetições</strong>.',
        'Agora integramos <strong>PFC + probabilidade</strong> em dois dados (36 pares), moedas sucessivas e sorteios!'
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
        q: 'Qual amostragem mantém a <strong>mesma proporção</strong> de cada grupo (ex.: turmas) que existe na população?',
        alts: ['Estratificada', 'Sistemática', 'Enviesada', 'Impossível'],
        correta: 0,
        res: 'A amostragem estratificada respeita as proporções de cada estrato.'
      },
      {
        id: 'ab-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Na probabilidade frequentista, ao <strong>aumentar muito</strong> o número de lançamentos de uma moeda honesta, a frequência de Cara se aproxima de:',
        alts: ['100%', '50%', '25%', '0%'],
        correta: 1,
        res: 'Pela Lei dos Grandes Números, fr tende à probabilidade teórica de 50%.'
      },
      {
        id: 'ab-03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Pelo PFC, quantos pares ordenados existem ao lançar <strong>dois dados comuns</strong> de 6 faces?',
        alts: ['12', '18', '36', '24'],
        correta: 2,
        res: '6 · 6 = 36 resultados igualmente prováveis.'
      },
      {
        id: 'ab-04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Quantos resultados possíveis há ao lançar <strong>duas moedas</strong> sucessivas?',
        alts: ['2', '6', '8', '4'],
        correta: 3,
        res: '2 · 2 = 4 resultados: (C,C), (C,K), (K,C) e (K,K).'
      },
      {
        id: 'ab-05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 30,
        q: 'Em uma amostragem <strong>sistemática</strong> de uma lista ordenada, os elementos são escolhidos:',
        alts: ['De k em k (intervalo fixo).', 'Apenas no início da lista.', 'Somente os maiores valores.', 'Sem nenhuma regra.'],
        correta: 0,
        res: 'Após sortear o ponto inicial, avançamos sempre com passo fixo k.'
      },
      {
        id: 'ab-06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 60,
        q: 'Em 500 jogadas, um evento ocorreu <strong>125 vezes</strong>. Sua frequência relativa é:',
        alts: ['20%', '50%', '25%', '12,5%'],
        correta: 2,
        res: '125 ÷ 500 = 1/4 = 0,25 = 25%.'
      },
      {
        id: 'ab-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 60,
        q: 'Por que o par <strong>(2, 5)</strong> e o par <strong>(5, 2)</strong> contam como <strong>DOIS resultados distintos</strong> no lançamento de dois dados?',
        alts: [
          'Eles na verdade são o mesmo resultado.',
          'Porque o 1º dado e o 2º dado são eventos independentes (pares ordenados).',
          'Porque 2 + 5 ≠ 5 + 2.',
          'Apenas se os dados forem iguais.'
        ],
        correta: 1,
        res: 'Na tabela 6×6, linha indica o 1º dado e coluna o 2º dado: são duas células distintas.'
      },
      {
        id: 'ab-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 176–177',
        tempo: 60,
        q: 'Dois eventos são chamados de <strong>independentes</strong> quando:',
        alts: [
          'Um impede o outro de acontecer.',
          'Sempre dão o mesmo resultado.',
          'Só acontecem em dados.',
          'A ocorrência de um não altera a probabilidade do outro.'
        ],
        correta: 3,
        res: 'Ex.: o resultado da 1ª moeda não influencia em nada o resultado da 2ª moeda.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 30,
        q: 'No lançamento de <strong>dois dados comuns</strong> (36 pares possíveis), qual é a <strong>soma mais provável</strong>?',
        svg: svgDadosSoma(7, 'Matriz 6x6 mostrando que a soma 7 ocorre 6 vezes'),
        alts: ['Soma 6', 'Soma 8', 'Soma 7', 'Soma 12'],
        correta: 2,
        res: 'A soma 7 tem 6 pares favoráveis: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6/36 = 1/6.'
      },
      {
        id: 'fe-02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 30,
        q: 'Pela <strong>Regra do “E”</strong>, quando dois eventos A e B são independentes, a probabilidade de ambos ocorrerem é:',
        alts: [
          'P(A) · P(B)',
          'P(A) + P(B)',
          'P(A) − P(B)',
          'P(A) ÷ P(B)'
        ],
        correta: 0,
        res: 'Eventos independentes: multiplicamos suas probabilidades: P(A e B) = P(A) · P(B).'
      },
      {
        id: 'fe-03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 30,
        q: 'Por que as somas <strong>2</strong> e <strong>12</strong> são as <strong>menos prováveis</strong> ao lançar dois dados?',
        alts: [
          'Porque nunca acontecem.',
          'Porque são números pares.',
          'Porque têm 2 pares cada.',
          'Porque cada uma só ocorre de 1 único modo: (1,1) e (6,6).'
        ],
        correta: 3,
        res: 'Cada uma tem apenas 1/36 (≈ 2,8%) de probabilidade.'
      },
      {
        id: 'fe-04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 30,
        q: 'Qual é o número total de sequências possíveis ao lançar <strong>três moedas</strong> distintas?',
        alts: ['6', '8', '9', '12'],
        correta: 1,
        res: 'Pelo PFC: 2 · 2 · 2 = 8 sequências.'
      },
      {
        id: 'fe-05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 30,
        q: 'Ao lançar <strong>duas moedas</strong> honestas, qual é a probabilidade de saírem <strong>duas Caras seguidas</strong>?',
        alts: ['50%', '12,5%', '25%', '75%'],
        correta: 2,
        res: 'P(C e C) = (1/2) · (1/2) = 1/4 = 25%.'
      },
      {
        id: 'fe-06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 30,
        q: 'Observe a matriz 6×6. Qual é a probabilidade de a <strong>soma</strong> em dois dados ser exatamente <strong>8</strong>?',
        svg: svgDadosSoma(8, 'Matriz 6x6 destacando os 5 pares de soma 8'),
        alts: ['5/36', '6/36', '4/36', '8/36'],
        correta: 0,
        res: 'Pares favoráveis: (2,6),(3,5),(4,4),(5,3),(6,2) → 5/36 (≈ 13,9%).'
      },
      {
        id: 'fe-07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 60,
        q: 'No lançamento de <strong>dois dados</strong>, qual evento tem probabilidade exatamente igual a <strong>1/6</strong>?',
        alts: [
          'Soma igual a 2.',
          'Faces iguais (duplos: 1-1, 2-2, …, 6-6).',
          'Soma igual a 11.',
          'Soma maior que 10.'
        ],
        correta: 1,
        res: 'São 6 pares com faces iguais em 36 possíveis: 6/36 = 1/6 (a mesma chance da soma 7!).'
      },
      {
        id: 'fe-08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 60,
        q: 'Lançando <strong>duas moedas</strong>, “pelo menos uma Cara” é o evento <strong>complementar</strong> de:',
        alts: [
          'Duas Caras.',
          'Exatamente uma Cara.',
          'Uma Cara e uma Coroa.',
          'Duas Coroas.'
        ],
        correta: 3,
        res: 'O único caso que NÃO tem nenhuma Cara é (Coroa, Coroa). Logo P(≥1 Cara) = 1 − 1/4 = 3/4.'
      },
      {
        id: 'fe-09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 60,
        q: 'Qual é a probabilidade de obter <strong>três Caras seguidas</strong> no lançamento de 3 moedas honestas?',
        alts: ['1/6', '3/8', '1/8', '1/4'],
        correta: 2,
        res: 'P(C,C,C) = (1/2) · (1/2) · (1/2) = 1/8 = 12,5%.'
      },
      {
        id: 'fe-10',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 60,
        q: 'Ao lançar um <strong>dado</strong> e uma <strong>moeda</strong>, qual é a probabilidade de sair <strong>número par E Cara</strong>?',
        alts: ['1/4', '1/2', '1/6', '1/3'],
        correta: 0,
        res: 'P(par) = 3/6 = 1/2 e P(Cara) = 1/2. Logo P(par e Cara) = (1/2) · (1/2) = 1/4 = 25%.'
      },
      {
        id: 'fe-11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 90,
        q: 'No lançamento de <strong>dois dados comuns</strong>, qual é a probabilidade de a soma ser <strong>maior ou igual a 10</strong>?',
        alts: ['1/12', '1/4', '1/9', '1/6'],
        correta: 3,
        res: 'Soma 10: (4,6),(5,5),(6,4) [3]; soma 11: (5,6),(6,5) [2]; soma 12: (6,6) [1]. Total = 6/36 = 1/6.'
      },
      {
        id: 'fe-12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 178–180',
        tempo: 90,
        q: 'Uma senha de <strong>2 algarismos</strong> é sorteada ao acaso entre todos os números de <strong>00 a 99</strong>. Qual é a probabilidade de ela ter os <strong>dois algarismos iguais</strong> (ex.: 00, 11, …, 99)?',
        alts: ['1/9', '1/10', '1/100', '1/5'],
        correta: 1,
        res: 'Há 100 senhas possíveis (00 a 99) e 10 com algarismos iguais (00, 11, …, 99). P = 10/100 = 1/10 = 10%.'
      }
    ]
  };
})();
