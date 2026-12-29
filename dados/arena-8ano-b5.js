/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (8º Ano • Bloco 5)
   Livro 7 (Cap. 17–19: Mód. 125–144) e Livro 8 (Cap. 20: Mód. 145–156)
   15 módulos (3 openers + 12 continuações) • 276 questões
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
        '<text x="' + (x + 106) + '" y="' + (y + 67) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="' + tc + '">' + esc(b[2]) + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' +
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
        '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="326" y="96" width="208" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="17" font-weight="900" fill="#FFFFFF">' + esc(c1) + '</text>' +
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

  // Par de triângulos para casos de congruência (LLL, LAL, ALA, LAAo, AAA)
  function svgCongr(caso, aria) {
    var inner =
      '<polygon points="48,112 110,28 164,112" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<polygon points="248,112 310,28 364,112" fill="#dcfce7" stroke="#047857" stroke-width="2.2"/>' +
      '<text x="110" y="20" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">A</text>' +
      '<text x="38" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">B</text>' +
      '<text x="174" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">C</text>' +
      '<text x="310" y="20" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065f46">D</text>' +
      '<text x="238" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065f46">E</text>' +
      '<text x="374" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065f46">F</text>';
    if (caso === 'LAL') {
      inner +=
        '<text x="64" y="68" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">6</text>' +
        '<text x="106" y="127" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">8</text>' +
        '<path d="M 66 112 A 18 18 0 0 0 58 97" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
        '<text x="72" y="103" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">50°</text>' +
        '<text x="264" y="68" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">6</text>' +
        '<text x="306" y="127" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">8</text>' +
        '<path d="M 266 112 A 18 18 0 0 0 258 97" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
        '<text x="272" y="103" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">50°</text>';
    } else if (caso === 'ALA') {
      inner +=
        '<text x="106" y="127" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#7c3aed">10</text>' +
        '<path d="M 66 112 A 18 18 0 0 0 58 97" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
        '<path d="M 146 112 A 18 18 0 0 1 153 96" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="306" y="127" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#7c3aed">10</text>' +
        '<path d="M 266 112 A 18 18 0 0 0 258 97" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
        '<path d="M 346 112 A 18 18 0 0 1 353 96" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
        '<text x="72" y="103" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="800" fill="#dc2626">55°</text>' +
        '<text x="131" y="103" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="800" fill="#2563eb">60°</text>' +
        '<text x="272" y="103" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="800" fill="#dc2626">55°</text>' +
        '<text x="331" y="103" font-family="-apple-system,Segoe UI,sans-serif" font-size="9" font-weight="800" fill="#2563eb">60°</text>';
    } else {
      inner +=
        '<text x="110" y="78" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">' + esc(caso) + '</text>' +
        '<text x="310" y="78" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065f46">?</text>';
    }
    inner += '<text x="206" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="18" font-weight="900" fill="#475569">≡</text>';
    return svgShell(inner, aria);
  }

  // Triângulo isósceles com ceviana AM relativa à base BC
  function svgIsosceles(angTop, baseVal, rotuloM, aria) {
    return svgShell(
      '<polygon points="105,112 200,24 295,112" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<line x1="200" y1="24" x2="200" y2="112" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="200" y="100" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
      '<line x1="146" y1="62" x2="158" y2="74" stroke="#1d4ed8" stroke-width="2"/>' +
      '<line x1="242" y1="74" x2="254" y2="62" stroke="#1d4ed8" stroke-width="2"/>' +
      '<circle cx="200" cy="112" r="3.5" fill="#dc2626"/>' +
      '<text x="200" y="16" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">A (' + esc(angTop) + ')</text>' +
      '<text x="92" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">B</text>' +
      '<text x="308" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">C</text>' +
      '<text x="200" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#dc2626">' + esc(rotuloM) + '</text>' +
      '<text x="150" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#475569">BC = ' + esc(baseVal) + '</text>',
      aria
    );
  }

  // Diagrama de mediana com baricentro G na razão 2:1
  function svgBaricentro(agTxt, gmTxt, amTxt, aria) {
    return svgShell(
      '<polygon points="78,112 188,24 316,112" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2.2"/>' +
      '<line x1="188" y1="24" x2="197" y2="112" stroke="#2563eb" stroke-width="2.4"/>' +
      '<line x1="78" y1="112" x2="252" y2="68" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="316" y1="112" x2="133" y2="68" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="194" cy="83" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="1.8"/>' +
      '<text x="210" y="86" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#dc2626">G</text>' +
      '<text x="188" y="16" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#4c1d95">A</text>' +
      '<text x="66" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#4c1d95">B</text>' +
      '<text x="328" y="116" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#4c1d95">C</text>' +
      '<text x="197" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#2563eb">M</text>' +
      '<rect x="332" y="28" width="76" height="84" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="1.4"/>' +
      '<text x="370" y="48" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AM = ' + esc(amTxt) + '</text>' +
      '<text x="370" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">AG = ' + esc(agTxt) + '</text>' +
      '<text x="370" y="96" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#059669">GM = ' + esc(gmTxt) + '</text>',
      aria
    );
  }

  // Incentro (circunferência inscrita) ou Triângulo retângulo (circuncentro/ortocentro)
  function svgPontoCirculo(modo, rotulo, aria) {
    if (modo === 'inscrito') {
      return svgShell(
        '<polygon points="100,114 210,22 320,114" fill="#ecfdf5" stroke="#047857" stroke-width="2.2"/>' +
        '<circle cx="210" cy="83" r="31" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2"/>' +
        '<circle cx="210" cy="83" r="4.5" fill="#dc2626"/>' +
        '<text x="210" y="74" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#dc2626">I</text>' +
        '<text x="210" y="130" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#065f46">' + esc(rotulo) + '</text>',
        aria
      );
    }
    return svgShell(
      '<circle cx="210" cy="88" r="50" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<polygon points="160,88 260,88 188,44" fill="#eff6ff" stroke="#1e40af" stroke-width="2.2"/>' +
      '<rect x="188" y="44" width="9" height="9" transform="rotate(31 188 44)" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
      '<circle cx="210" cy="88" r="4.5" fill="#2563eb"/>' +
      '<text x="210" y="104" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#1d4ed8">O</text>' +
      '<circle cx="188" cy="44" r="4" fill="#dc2626"/>' +
      '<text x="188" y="34" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="900" fill="#dc2626">H (90°)</text>' +
      '<text x="330" y="72" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">' + esc(rotulo) + '</text>',
      aria
    );
  }

  // Construção com compasso: mediatriz ou bissetriz
  function svgMediatrizCompasso(aria) {
    return svgShell(
      '<line x1="120" y1="74" x2="300" y2="74" stroke="#0f172a" stroke-width="2.6"/>' +
      '<circle cx="120" cy="74" r="4.5" fill="#1d4ed8"/>' +
      '<circle cx="300" cy="74" r="4.5" fill="#1d4ed8"/>' +
      '<path d="M 185 24 A 108 108 0 0 1 228 124" fill="none" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<path d="M 235 24 A 108 108 0 0 0 192 124" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="210" y1="16" x2="210" y2="128" stroke="#dc2626" stroke-width="2.2"/>' +
      '<rect x="210" y="64" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
      '<text x="108" y="78" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">A</text>' +
      '<text x="312" y="78" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">B</text>' +
      '<text x="220" y="28" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#dc2626">P</text>' +
      '<text x="220" y="122" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#dc2626">Q</text>' +
      '<text x="222" y="88" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">M</text>',
      aria
    );
  }

  // Gráfico de barras simples
  function svgBarras(dados, titulo, aria) {
    var maxV = 1, i;
    for (i = 0; i < dados.length; i++) {
      if (dados[i].v > maxV) maxV = dados[i].v;
    }
    var n = dados.length;
    var gap = 280 / n;
    var bw = Math.min(48, gap * 0.62);
    var inner = '<text x="210" y="20" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<line x1="60" y1="112" x2="360" y2="112" stroke="#334155" stroke-width="2"/>';
    for (i = 0; i < n; i++) {
      var h = (dados[i].v / maxV) * 72;
      var cx = 70 + i * gap + gap / 2;
      var x = cx - bw / 2;
      var y = 112 - h;
      inner += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="4" fill="' + (dados[i].c || '#2563eb') + '"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#0f172a">' + esc(dados[i].v) + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#475569">' + esc(dados[i].k) + '</text>';
    }
    return svgShell(inner, aria);
  }

  // Gráfico de setores (pizza) com ângulos em graus
  function svgSetores(fatias, titulo, aria) {
    var cx = 136, cy = 76, r = 46;
    var ang = -Math.PI / 2;
    var total = 0, i;
    for (i = 0; i < fatias.length; i++) total += fatias[i].v;
    var inner = '<text x="210" y="19" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    for (i = 0; i < fatias.length; i++) {
      var frac = fatias[i].v / total;
      var da = frac * Math.PI * 2;
      var x1 = cx + r * Math.cos(ang);
      var y1 = cy + r * Math.sin(ang);
      var x2 = cx + r * Math.cos(ang + da);
      var y2 = cy + r * Math.sin(ang + da);
      var large = da > Math.PI ? 1 : 0;
      inner += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + fatias[i].c + '" stroke="#fff" stroke-width="2"/>';
      ang += da;
      var ly = 44 + i * 24;
      inner += '<rect x="214" y="' + (ly - 9) + '" width="12" height="12" rx="3" fill="' + fatias[i].c + '"/>' +
        '<text x="232" y="' + (ly + 1) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">' + esc(fatias[i].label) + '</text>';
    }
    return svgShell(inner, aria);
  }

  // Tabela de frequências compacta
  function svgTabelaFreq(titulo, col1, col2, linhas, aria) {
    var inner = '<text x="210" y="20" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<rect x="70" y="28" width="280" height="24" rx="4" fill="#1d4ed8"/>' +
      '<text x="140" y="44" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#fff">' + esc(col1) + '</text>' +
      '<text x="280" y="44" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#fff">' + esc(col2) + '</text>';
    for (var i = 0; i < linhas.length; i++) {
      var y = 52 + i * 22;
      inner += '<rect x="70" y="' + y + '" width="280" height="22" fill="' + (i % 2 === 0 ? '#ffffff' : '#f1f5f9') + '" stroke="#cbd5e1" stroke-width="0.8"/>' +
        '<text x="140" y="' + (y + 15) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">' + esc(linhas[i][0]) + '</text>' +
        '<text x="280" y="' + (y + 15) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">' + esc(linhas[i][1]) + '</text>';
    }
    return svgShell(inner, aria);
  }

  // Cartões de lista de dados (moda, mediana, média, outlier)
  function svgListaDados(vals, titulo, aria) {
    var n = vals.length;
    var w = Math.min(46, 320 / n - 8);
    var tot = n * w + (n - 1) * 8;
    var sx = 210 - tot / 2;
    var inner = '<text x="210" y="28" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    for (var i = 0; i < n; i++) {
      var x = sx + i * (w + 8);
      inner += '<rect x="' + x.toFixed(1) + '" y="48" width="' + w.toFixed(1) + '" height="48" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="79" text-anchor="middle" font-family="ui-monospace,monospace" font-size="17" font-weight="900" fill="#1d4ed8">' + esc(vals[i]) + '</text>';
    }
    return svgShell(inner, aria);
  }

  // Reta numérica para inequação simples
  function svgRetaInequacao(rotuloPonto, dir, fechada, info, aria) {
    var px = 210;
    var inner = '<text x="210" y="24" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#0f172a">' + esc(info) + '</text>' +
      '<line x1="36" y1="76" x2="384" y2="76" stroke="#334155" stroke-width="2.2"/>' +
      '<polygon points="390,76 380,71 380,81" fill="#334155"/>' +
      '<polygon points="30,76 40,71 40,81" fill="#334155"/>';
    if (dir === 'dir') {
      inner += '<line x1="' + px + '" y1="76" x2="380" y2="76" stroke="#2563eb" stroke-width="7" opacity="0.82"/>';
    } else {
      inner += '<line x1="40" y1="76" x2="' + px + '" y2="76" stroke="#dc2626" stroke-width="7" opacity="0.82"/>';
    }
    var strokeC = dir === 'dir' ? '#1d4ed8' : '#b91c1c';
    inner += '<circle cx="' + px + '" cy="76" r="8" fill="' + (fechada ? strokeC : '#ffffff') + '" stroke="' + strokeC + '" stroke-width="2.6"/>' +
      '<text x="' + px + '" y="106" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="' + strokeC + '">' + esc(rotuloPonto) + '</text>' +
      '<text x="' + px + '" y="125" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="700" fill="#64748b">' + (fechada ? 'bolinha fechada (inclui)' : 'bolinha aberta (exclui)') + '</text>';
    return svgShell(inner, aria);
  }

  // Interseção de dois intervalos S1 ∩ S2
  function svgSistemaReta(aTxt, bTxt, incA, incB, titulo, vazia, aria) {
    var inner = '<text x="210" y="20" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>' +
      '<text x="38" y="47" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">S₁</text>' +
      '<text x="38" y="77" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">S₂</text>' +
      '<text x="38" y="109" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#7c3aed">∩</text>' +
      '<line x1="60" y1="43" x2="378" y2="43" stroke="#cbd5e1" stroke-width="2"/>' +
      '<line x1="60" y1="73" x2="378" y2="73" stroke="#cbd5e1" stroke-width="2"/>' +
      '<line x1="60" y1="105" x2="378" y2="105" stroke="#94a3b8" stroke-width="2"/>';
    if (!vazia) {
      inner += '<line x1="150" y1="43" x2="378" y2="43" stroke="#2563eb" stroke-width="5.5"/>' +
        '<circle cx="150" cy="43" r="5.5" fill="' + (incA ? '#1d4ed8' : '#fff') + '" stroke="#1d4ed8" stroke-width="2"/>' +
        '<line x1="60" y1="73" x2="290" y2="73" stroke="#059669" stroke-width="5.5"/>' +
        '<circle cx="290" cy="73" r="5.5" fill="' + (incB ? '#047857' : '#fff') + '" stroke="#047857" stroke-width="2"/>' +
        '<line x1="150" y1="105" x2="290" y2="105" stroke="#7c3aed" stroke-width="6.5"/>' +
        '<circle cx="150" cy="105" r="5.5" fill="' + (incA ? '#6d28d9' : '#fff') + '" stroke="#6d28d9" stroke-width="2"/>' +
        '<circle cx="290" cy="105" r="5.5" fill="' + (incB ? '#6d28d9' : '#fff') + '" stroke="#6d28d9" stroke-width="2"/>' +
        '<text x="150" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#6d28d9">' + esc(aTxt) + '</text>' +
        '<text x="290" y="124" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#6d28d9">' + esc(bTxt) + '</text>';
    } else {
      inner += '<line x1="60" y1="43" x2="170" y2="43" stroke="#2563eb" stroke-width="5.5"/>' +
        '<circle cx="170" cy="43" r="5.5" fill="' + (incA ? '#1d4ed8' : '#fff') + '" stroke="#1d4ed8" stroke-width="2"/>' +
        '<line x1="270" y1="73" x2="378" y2="73" stroke="#059669" stroke-width="5.5"/>' +
        '<circle cx="270" cy="73" r="5.5" fill="' + (incB ? '#047857' : '#fff') + '" stroke="#047857" stroke-width="2"/>' +
        '<text x="170" y="59" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">' + esc(aTxt) + '</text>' +
        '<text x="270" y="89" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#047857">' + esc(bTxt) + '</text>' +
        '<text x="220" y="123" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="900" fill="#dc2626">Sem sobreposição: S = ∅</text>';
    }
    return svgShell(inner, aria);
  }

  // Retângulo para faixa de perímetro
  function svgRetanguloFaixa(largTxt, compTxt, faixaTxt, aria) {
    return svgShell(
      '<rect x="112" y="34" width="196" height="68" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<text x="210" y="25" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">' + esc(compTxt) + '</text>' +
      '<text x="100" y="72" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(largTxt) + '</text>' +
      '<text x="210" y="73" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">' + esc(faixaTxt) + '</text>',
      aria
    );
  }

  // Comparador visual de 2 planos
  function svgPlanos(tA, fA, tB, fB, aria) {
    return svgShell(
      '<rect x="28" y="26" width="172" height="90" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      '<text x="114" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#1d4ed8">' + esc(tA) + '</text>' +
      '<text x="114" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">' + esc(fA) + '</text>' +
      '<rect x="220" y="26" width="172" height="90" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>' +
      '<text x="306" y="54" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#047857">' + esc(tB) + '</text>' +
      '<text x="306" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">' + esc(fB) + '</text>' +
      '<text x="210" y="76" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="900" fill="#64748b">vs</text>',
      aria
    );
  }

  // =========================================================================
  // [64] 8ef-l07-mod-125-126 — Cevianas e propriedades do triângulo isósceles
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-125-126'] = {
    titulo: 'Cevianas e propriedades do triângulo isósceles',
    referencia: 'Livro 7 • Grupo 8 • Módulos 125 e 126',
    moduloAnterior: 'Casos de congruência de triângulos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 123 e 124',
      titulo: 'O Essencial: Casos de Congruência de Triângulos',
      mapaSvg: svgMapa(
        'Congruência',
        'Triângulos ≡',
        'Mapa mental dos Módulos 123 e 124: Casos de congruência de triângulos',
        ['1. OS 4 CASOS', 'LLL • LAL • ALA • LAAₒ', 'Bastam 3 elementos certos!'],
        ['2. REGRA DO LAL', 'Ângulo COMPREENDIDO', 'entre os dois lados iguais'],
        ['3. CORRESPONDÊNCIA', 'ΔABC ≡ ΔDEF', 'Lados e ângulos na ordem'],
        ['4. NÃO GARANTEM!', 'AAA (só semelhança)', 'e LLA falham na prova!']
      ),
      pontos: [
        'Os 4 casos oficiais que garantem congruência são <strong>LLL, LAL, ALA e LAAₒ</strong>.',
        'No caso <strong>LAL</strong>, o ângulo precisa estar exatamente <em>entre</em> os dois lados correspondentes.',
        '<strong>AAA</strong> e <strong>LLA</strong> não garantem congruência: é obrigatório ter ao menos 1 lado igual.'
      ]
    },
    abertura: [
      {
        id: 'm125-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 30,
        q: 'Qual conjunto reúne <strong>apenas</strong> critérios oficiais de congruência entre triângulos?',
        alts: ['LLL, LAL, ALA e LAAₒ', 'LLL, AAA, ALA e LLA', 'LAL, AAA, LLA e ALA', 'AAA, LLL, AA e LAL'],
        correta: 0,
        res: 'Os quatro critérios oficiais são LLL, LAL (ângulo entre os lados), ALA e LAAₒ.'
      },
      {
        id: 'm125-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 30,
        q: 'Por que o critério <strong>AAA</strong> (três ângulos iguais) <strong>não</strong> garante congruência?',
        alts: [
          'Porque a soma dos ângulos deixaria de ser 180°.',
          'Porque os triângulos podem ter tamanhos diferentes (apenas semelhantes).',
          'Porque triângulos retângulos nunca têm ângulos iguais.',
          'Porque AAA só vale para quadriláteros.'
        ],
        correta: 1,
        res: 'Triângulos com os mesmos ângulos podem ser ampliações ou reduções um do outro; falta fixar pelo menos um lado.'
      },
      {
        id: 'm125-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 30,
        q: 'No critério <strong>LAL</strong>, onde deve ficar o ângulo congruente?',
        alts: [
          'Oposto ao maior lado do triângulo.',
          'Fora do triângulo, como ângulo externo.',
          'Exatamente compreendido entre os dois lados congruentes.',
          'Sempre igual a 90°.'
        ],
        correta: 2,
        res: 'A sigla LAL indica Lado – Ângulo compreendido – Lado.'
      },
      {
        id: 'm125-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 30,
        q: 'Quantos elementos mínimos (convenientes) bastam para garantir que dois triângulos sejam congruentes?',
        alts: ['Todos os 6 elementos', 'Apenas 2 ângulos', 'Apenas 1 lado e 1 ângulo', '3 elementos convenientes'],
        correta: 3,
        res: 'Não é preciso medir os 6 elementos; bastam 3 elementos adequados (como em LLL, LAL, ALA ou LAAₒ).'
      },
      {
        id: 'm125-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 30,
        q: 'Dois triângulos <strong>ΔABC</strong> e <strong>ΔDEF</strong> têm AB = DE = 6, BC = EF = 8 e B̂ = Ê = 50°. Qual caso garante <strong>ΔABC ≡ ΔDEF</strong>?',
        svg: svgCongr('LAL', 'Dois triângulos com lados 6 e 8 e ângulo compreendido de 50 graus'),
        alts: ['LLL', 'LAL', 'AAA', 'LLA'],
        correta: 1,
        res: 'Os ângulos B̂ e Ê ficam entre os lados de 6 e 8: trata-se do caso LAL.'
      },
      {
        id: 'm125-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 60,
        q: 'Sabendo que <strong>ΔABC ≡ ΔDEF</strong>, se AB = 7 cm, BC = 9 cm e AC = 11 cm, qual é a medida do lado <strong>DF</strong>?',
        alts: ['7 cm', '9 cm', '11 cm', '27 cm'],
        correta: 2,
        res: 'Na ordem das letras ΔABC ≡ ΔDEF, o lado DF corresponde a AC, que mede 11 cm.'
      },
      {
        id: 'm125-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 60,
        q: 'Observe os triângulos com o lado BC = EF = 10 e os dois ângulos adjacentes iguais (55° e 60°). Qual caso garante congruência?',
        svg: svgCongr('ALA', 'Dois triângulos com base 10 e ângulos adjacentes de 55 e 60 graus'),
        alts: ['LLL', 'LAL', 'LAAₒ', 'ALA'],
        correta: 3,
        res: 'Temos Ângulo – Lado compreendido – Ângulo: critério ALA.'
      },
      {
        id: 'm125-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 123–124', tempo: 60,
        q: 'Além de AAA, qual outro arranjo de 3 elementos <strong>não</strong> garante congruência em geral?',
        alts: ['LLA (dois lados e ângulo não compreendido)', 'LLL (três lados)', 'ALA (ângulo, lado, ângulo)', 'LAAₒ (lado, ângulo e ângulo oposto)'],
        correta: 0,
        res: 'LLA (ou ALL) pode gerar dois triângulos diferentes; os quatro casos garantidos são LLL, LAL, ALA e LAAₒ.'
      }
    ],
    fechamento: [
      {
        id: 'm125-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 30,
        q: 'Qual ceviana liga um vértice ao <strong>ponto médio</strong> do lado oposto?',
        alts: ['Altura', 'Bissetriz interna', 'Mediana', 'Mediatriz'],
        correta: 2,
        res: 'A mediana une um vértice exatamente ao ponto médio do lado oposto.'
      },
      {
        id: 'm125-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 30,
        q: 'Qual ceviana divide um <strong>ângulo interno</strong> do triângulo em duas partes congruentes?',
        alts: ['Mediana', 'Bissetriz interna', 'Altura', 'Base'],
        correta: 1,
        res: 'A bissetriz interna parte do vértice e divide o ângulo em duas metades iguais.'
      },
      {
        id: 'm125-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 30,
        q: 'Qual ceviana forma ângulo de <strong>90°</strong> com o lado oposto (ou seu prolongamento)?',
        alts: ['Altura', 'Mediana', 'Bissetriz', 'Hipotenusa'],
        correta: 0,
        res: 'A altura é sempre perpendicular (90°) à reta suporte do lado oposto.'
      },
      {
        id: 'm125-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 30,
        q: 'Em um triângulo <strong>escaleno</strong> (três lados diferentes), as três cevianas partindo do mesmo vértice (mediana, bissetriz e altura):',
        alts: ['Coincidem sempre no mesmo segmento.', 'São perpendiculares entre si.', 'Formam sempre ângulos de 60°.', 'São três segmentos distintos.'],
        correta: 3,
        res: 'No triângulo escaleno, mediana, bissetriz e altura partindo de um mesmo vértice são diferentes entre si.'
      },
      {
        id: 'm125-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 30,
        q: 'No triângulo <strong>isósceles</strong>, em relação à base, quais linhas coincidem em um único segmento?',
        alts: ['Apenas mediana e base', 'Mediana, bissetriz interna, altura e mediatriz', 'Apenas duas alturas', 'Nenhuma linha coincide'],
        correta: 1,
        res: 'Em relação à base do triângulo isósceles, mediana, bissetriz interna, altura e mediatriz coincidem!'
      },
      {
        id: 'm125-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 30,
        q: 'No triângulo isósceles ABC de base <strong>BC = 12 cm</strong>, AM é a altura relativa à base. Quanto mede <strong>BM</strong>?',
        svg: svgIsosceles('50°', '12 cm', 'M', 'Triângulo isósceles ABC com altura AM e base BC igual a 12 cm'),
        alts: ['6 cm', '4 cm', '12 cm', '3 cm'],
        correta: 0,
        res: 'Na base do isósceles, a altura também é mediana: M é ponto médio de BC, logo BM = 12 ÷ 2 = 6 cm.'
      },
      {
        id: 'm125-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 60,
        q: 'No triângulo isósceles ABC de base BC, o ângulo do vértice mede <strong>Â = 50°</strong>. Quanto mede o ângulo <strong>BÂM</strong> formado pela altura AM?',
        svg: svgIsosceles('50°', '12 cm', 'M', 'Triângulo isósceles ABC com ângulo A igual a 50 graus e altura AM'),
        alts: ['50°', '65°', '25°', '40°'],
        correta: 2,
        res: 'A altura relativa à base também é bissetriz de Â: BÂM = 50° ÷ 2 = 25°.'
      },
      {
        id: 'm125-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 60,
        q: 'Em um triângulo isósceles ABC de base BC, sabe-se que <strong>Â = 40°</strong>. Quanto mede cada ângulo da base (B̂ e Ĉ)?',
        alts: ['40°', '50°', '80°', '70°'],
        correta: 3,
        res: 'Os ângulos da base são congruentes: (180° − 40°) ÷ 2 = 140° ÷ 2 = 70°.'
      },
      {
        id: 'm125-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 60,
        q: 'Em qual tipo de triângulo a coincidência entre mediana, bissetriz, altura e mediatriz vale para os <strong>3 lados</strong>?',
        alts: ['Equilátero', 'Retângulo escaleno', 'Obtusângulo', 'Qualquer isósceles não equilátero'],
        correta: 0,
        res: 'No triângulo equilátero todos os 3 lados são iguais, então a superpropriedade vale para os três vértices.'
      },
      {
        id: 'm125-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 60,
        q: 'Num triângulo isósceles ABC de base BC, a bissetriz AM forma com a base um ângulo de 90° e <strong>BM = 7,5 cm</strong>. Quanto mede <strong>BC</strong>?',
        alts: ['7,5 cm', '10 cm', '15 cm', '22,5 cm'],
        correta: 2,
        res: 'Como AM também é mediana, M é ponto médio de BC: BC = 2 × 7,5 = 15 cm.'
      },
      {
        id: 'm125-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 90,
        q: 'No triângulo isósceles ABC de base BC, a altura AM divide Â de modo que <strong>BÂM = 28°</strong>. Quanto mede o ângulo da base <strong>B̂</strong>?',
        alts: ['56°', '62°', '34°', '76°'],
        correta: 1,
        res: 'No triângulo retângulo AMB, temos Â/2 = 28° e M̂ = 90°. Logo B̂ = 90° − 28° = 62°.'
      },
      {
        id: 'm125-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 125–126', tempo: 90,
        q: 'Por que <strong>ΔAMB ≡ ΔAMC</strong> quando AM é a altura relativa à base de um triângulo isósceles ABC (AB = AC)?',
        alts: [
          'Pelo caso AAA, pois ambos têm os mesmos ângulos.',
          'Porque toda ceviana sempre divide o triângulo em dois congruentes.',
          'Porque BM é igual a AB em qualquer triângulo.',
          'Porque B̂ = Ĉ, Â/2 = Â/2 (ou ângulos retos em M) e AB = AC (caso LAAₒ).'
        ],
        correta: 3,
        res: 'Nos triângulos retângulos AMB e AMC: M̂ = 90°, B̂ = Ĉ e AB = AC, garantindo ΔAMB ≡ ΔAMC (e logo BM = CM e BÂM = CÂM).'
      }
    ]
  };

  // =========================================================================
  // [65] 8ef-l07-mod-127-128 — Baricentro e incentro (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-127-128'] = {
    titulo: 'Baricentro e incentro',
    referencia: 'Livro 7 • Grupo 8 • Módulos 127 e 128',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm127-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'O <strong>baricentro (G)</strong> de um triângulo é o ponto de encontro das três:',
        alts: ['Alturas', 'Bissetrizes internas', 'Mediatrizes', 'Medianas'],
        correta: 3,
        res: 'O baricentro (G) é o ponto de encontro das 3 medianas do triângulo.'
      },
      {
        id: 'm127-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Qual ponto notável é conhecido como o <strong>centro de gravidade</strong> (ponto de equilíbrio) de uma placa triangular homogênea?',
        alts: ['Baricentro (G)', 'Incentro (I)', 'Circuncentro (O)', 'Ortocentro (H)'],
        correta: 0,
        res: 'O baricentro (G) é o centro de gravidade do triângulo.'
      },
      {
        id: 'm127-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'O <strong>incentro (I)</strong> de um triângulo é o ponto de encontro das três:',
        alts: ['Medianas', 'Bissetrizes internas', 'Alturas', 'Mediatrizes'],
        correta: 1,
        res: 'O incentro (I) resulta do cruzamento das 3 bissetrizes internas.'
      },
      {
        id: 'm127-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'Sobre a posição do baricentro (G) e do incentro (I), é <strong>sempre verdadeiro</strong> que ambos ficam:',
        alts: [
          'Fora de triângulos obtusângulos.',
          'Sobre a hipotenusa de triângulos retângulos.',
          'Dentro de qualquer triângulo.',
          'Sobre um dos vértices do triângulo.'
        ],
        correta: 2,
        res: 'Tanto G quanto I são pontos estritamente internos em todo e qualquer triângulo.'
      },
      {
        id: 'm127-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'A principal propriedade de distância do <strong>incentro (I)</strong> é estar à mesma distância dos:',
        alts: ['3 lados (centro da circunferência inscrita)', '3 vértices (centro da circunscrita)', '3 pontos médios apenas', '2 catetos apenas'],
        correta: 0,
        res: 'O incentro é equidistante dos 3 lados, sendo o centro da circunferência inscrita.'
      },
      {
        id: 'm127-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 30,
        q: 'No ΔABC, G é o baricentro e a mediana AM mede <strong>15 cm</strong>. Quanto medem <strong>AG</strong> (do vértice a G) e <strong>GM</strong> (de G ao lado)?',
        svg: svgBaricentro('?', '?', '15 cm', 'Triângulo ABC com baricentro G dividindo a mediana AM de 15 cm na razão 2 para 1'),
        alts: ['7,5 cm e 7,5 cm', '12 cm e 3 cm', '10 cm e 5 cm', '9 cm e 6 cm'],
        correta: 2,
        res: 'Dividindo 15 cm em 3 partes iguais: 15 ÷ 3 = 5 cm. Assim AG = 2×5 = 10 cm e GM = 5 cm.'
      },
      {
        id: 'm127-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Se G é o baricentro e a mediana AM mede <strong>18 cm</strong>, qual é a medida de <strong>AG</strong>?',
        svg: svgBaricentro('?', '?', '18 cm', 'Triângulo ABC com baricentro G e mediana AM medindo 18 cm'),
        alts: ['6 cm', '9 cm', '15 cm', '12 cm'],
        correta: 3,
        res: 'AM = 3 partes = 18 cm → 1 parte (GM) = 6 cm → AG = 2 partes = 12 cm.'
      },
      {
        id: 'm127-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Em um triângulo com baricentro G, o segmento <strong>GM</strong> (de G ao ponto médio) mede <strong>7 cm</strong>. Qual é o comprimento total da mediana <strong>AM</strong>?',
        alts: ['14 cm', '21 cm', '10,5 cm', '28 cm'],
        correta: 1,
        res: 'Se GM = 7 cm (1 parte), então AG = 14 cm (2 partes) e AM = 14 + 7 = 21 cm.'
      },
      {
        id: 'm127-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Se <strong>I</strong> é o incentro de ΔABC e a distância de I até o lado AB é <strong>4 cm</strong>, qual é o diâmetro da circunferência inscrita?',
        svg: svgPontoCirculo('inscrito', 'I equidistante dos 3 lados', 'Triângulo com circunferência inscrita centrada no incentro I'),
        alts: ['2 cm', '4 cm', '8 cm', '12 cm'],
        correta: 2,
        res: 'A distância de I ao lado é o raio r = 4 cm. Portanto, o diâmetro é 2r = 8 cm.'
      },
      {
        id: 'm127-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 60,
        q: 'Qual fração do comprimento total da mediana corresponde à parte <strong>mais longa</strong> (do vértice ao baricentro G)?',
        alts: ['1/3', '1/2', '3/4', '2/3'],
        correta: 3,
        res: 'Na razão 2:1, são 3 partes no total: 2/3 ficam do vértice até G, e 1/3 fica de G até o ponto médio.'
      },
      {
        id: 'm127-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 90,
        q: 'No ΔABC, <strong>AG = 16 cm</strong> (G é baricentro). Em outro triângulo, <strong>I</strong> é incentro com Â = 80°. Quanto valem, respectivamente, a mediana total <strong>AM</strong> e o ângulo <strong>BÎC</strong>?',
        alts: ['24 cm e 130°', '24 cm e 100°', '32 cm e 130°', '20 cm e 140°'],
        correta: 0,
        res: 'AG = 16 ⇒ GM = 8 ⇒ AM = 24 cm. Com Â = 80°, B̂ + Ĉ = 100°, logo no ΔBIC os ângulos da base somam 50° e BÎC = 180° − 50° = 130°.'
      },
      {
        id: 'm127-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 127–128', tempo: 90,
        q: 'Um arquiteto quer instalar uma fonte circular <strong>encostada nos três muros retos</strong> de uma praça triangular. Qual ponto notável deve ser o centro da fonte?',
        alts: ['Baricentro (G)', 'Incentro (I)', 'Qualquer vértice', 'Ponto médio de um muro'],
        correta: 1,
        res: 'Para ser tangente aos três lados (mesma distância dos três muros), o centro da circunferência inscrita deve ser o incentro (I).'
      }
    ]
  };

  // =========================================================================
  // [66] 8ef-l07-mod-129-130 — Circuncentro e ortocentro
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-129-130'] = {
    titulo: 'Circuncentro e ortocentro',
    referencia: 'Livro 7 • Grupo 8 • Módulos 129 e 130',
    moduloAnterior: 'Baricentro e incentro',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 127 e 128',
      titulo: 'O Essencial: Baricentro e Incentro',
      mapaSvg: svgMapa(
        'G e I',
        'Pontos sempre internos',
        'Mapa mental dos Módulos 127 e 128: Baricentro e incentro',
        ['1. BARICENTRO (G)', 'Encontro das 3 medianas', 'Centro de gravidade'],
        ['2. RAZÃO 2 : 1', 'AG = 2 · GM', '2/3 do vértice, 1/3 do lado'],
        ['3. INCENTRO (I)', 'Encontro das 3 bissetrizes', 'Equidistante dos 3 lados'],
        ['4. CÍRCULO INSCRITO', 'Tangente aos 3 lados', 'G e I são sempre internos']
      ),
      pontos: [
        'O <strong>baricentro (G)</strong> é o encontro das medianas e divide cada uma na razão <strong>2 : 1</strong> a partir do vértice.',
        'O <strong>incentro (I)</strong> é o encontro das bissetrizes internas e o centro da <strong>circunferência inscrita</strong>.',
        'Em todo triângulo, tanto <strong>G</strong> quanto <strong>I</strong> estão sempre na região interna.'
      ]
    },
    abertura: [
      {
        id: 'm129-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Qual par associa corretamente <strong>ponto notável → segmento formador</strong>?',
        alts: ['Baricentro → Bissetrizes', 'Incentro → Medianas', 'Baricentro → Medianas', 'Incentro → Alturas'],
        correta: 2,
        res: 'O baricentro é formado pelas medianas e o incentro é formado pelas bissetrizes internas.'
      },
      {
        id: 'm129-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'O <strong>incentro (I)</strong> é o centro de qual circunferência?',
        alts: ['Circunscrita (passa nos vértices)', 'Externa ao triângulo', 'Que corta apenas um lado', 'Inscrita (tangente aos 3 lados)'],
        correta: 3,
        res: 'Por estar à mesma distância dos 3 lados, o incentro é o centro da circunferência inscrita.'
      },
      {
        id: 'm129-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Em um triângulo obtusângulo, onde ficam o baricentro (G) e o incentro (I)?',
        alts: ['Ambos sempre dentro do triângulo.', 'Ambos fora do triângulo.', 'G dentro e I fora.', 'Ambos sobre o maior lado.'],
        correta: 0,
        res: 'Em qualquer triângulo (acutângulo, retângulo ou obtusângulo), G e I são sempre internos.'
      },
      {
        id: 'm129-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'No encontro das medianas, qual pedaço é o <strong>maior</strong>?',
        alts: ['Do baricentro ao ponto médio do lado.', 'Do vértice ao baricentro (vale o dobro).', 'Ambos têm sempre a mesma medida.', 'Depende do tipo de triângulo.'],
        correta: 1,
        res: 'O baricentro divide a mediana na proporção 2:1, com a parte maior saindo do vértice (AG = 2·GM).'
      },
      {
        id: 'm129-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 30,
        q: 'Uma mediana mede <strong>12 cm</strong>. Quais são as medidas dos dois pedaços determinados pelo baricentro G?',
        alts: ['6 cm e 6 cm', '9 cm e 3 cm', '8 cm e 4 cm', '10 cm e 2 cm'],
        correta: 2,
        res: 'Dividindo 12 cm por 3: 4 cm (GM) e 8 cm (AG = 2 × 4).'
      },
      {
        id: 'm129-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 60,
        q: 'No ΔABC, I é o incentro e a bissetriz BI forma um ângulo de <strong>32°</strong> com o lado BC. Quanto mede o ângulo inteiro <strong>B̂</strong>?',
        alts: ['64°', '16°', '32°', '96°'],
        correta: 0,
        res: 'A bissetriz divide B̂ ao meio: se a metade mede 32°, o ângulo inteiro mede 2 × 32° = 64°.'
      },
      {
        id: 'm129-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 60,
        q: 'Se <strong>AG = 10 cm</strong> (do vértice ao baricentro), quanto mede a mediana inteira <strong>AM</strong>?',
        alts: ['20 cm', '12 cm', '30 cm', '15 cm'],
        correta: 3,
        res: 'Como AG vale 2 partes = 10 cm, cada parte (GM) vale 5 cm. Logo AM = 10 + 5 = 15 cm.'
      },
      {
        id: 'm129-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 127–128', tempo: 60,
        q: 'Um triângulo é equilibrado na ponta de um lápis sem tombar. O lápis está apoiado exatamente no:',
        alts: ['Incentro', 'Baricentro', 'Ponto médio de um lado', 'Vértice oposto à base'],
        correta: 1,
        res: 'O ponto de equilíbrio físico (centro de gravidade) de um triângulo homogêneo é o baricentro.'
      }
    ],
    fechamento: [
      {
        id: 'm129-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'O <strong>circuncentro (O)</strong> é o ponto de encontro das três:',
        alts: ['Alturas', 'Medianas', 'Bissetrizes', 'Mediatrizes dos lados'],
        correta: 3,
        res: 'O circuncentro (O) é o encontro das 3 mediatrizes dos lados do triângulo.'
      },
      {
        id: 'm129-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'O <strong>ortocentro (H)</strong> é o ponto de encontro das três:',
        alts: ['Alturas (ou seus prolongamentos)', 'Mediatrizes', 'Medianas', 'Bissetrizes internas'],
        correta: 0,
        res: 'O ortocentro (H) é o encontro das 3 alturas (ou seus prolongamentos).'
      },
      {
        id: 'm129-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'A principal propriedade do <strong>circuncentro (O)</strong> é estar à mesma distância dos:',
        alts: ['3 lados', '3 vértices (OA = OB = OC = R)', '2 catetos apenas', '3 ortocentros'],
        correta: 1,
        res: 'O circuncentro é o centro da circunferência circunscrita, logo equidistante dos 3 vértices.'
      },
      {
        id: 'm129-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Em um triângulo <strong>acutângulo</strong> (todos os ângulos menores que 90°), onde ficam O e H?',
        alts: ['Ambos externos.', 'Ambos sobre a borda.', 'Ambos internos ao triângulo.', 'O interno e H externo.'],
        correta: 2,
        res: 'No triângulo acutângulo, todos os 4 pontos notáveis (G, I, O e H) são internos.'
      },
      {
        id: 'm129-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'Em um triângulo <strong>obtusângulo</strong>, onde ficam o circuncentro (O) e o ortocentro (H)?',
        alts: ['Ambos dentro do triângulo.', 'Ambos fora (externos) do triângulo.', 'Sobre os catetos.', 'No ponto médio do menor lado.'],
        correta: 1,
        res: 'Quando há um ângulo obtuso (> 90°), tanto O quanto H ficam fora do triângulo.'
      },
      {
        id: 'm129-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 30,
        q: 'No triângulo retângulo de hipotenusa <strong>10 cm</strong> (catetos 6 e 8), qual é o raio <strong>R</strong> da circunferência circunscrita?',
        svg: svgPontoCirculo('retangulo', 'Hipotenusa = 10 cm', 'Triângulo retângulo inscrito em circunferência com O na hipotenusa e H no vértice reto'),
        alts: ['10 cm', '4 cm', '5 cm', '3 cm'],
        correta: 2,
        res: 'No triângulo retângulo, O fica no ponto médio da hipotenusa: R = 10 ÷ 2 = 5 cm.'
      },
      {
        id: 'm129-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Em um triângulo <strong>retângulo</strong>, onde se localiza exatamente o <strong>ortocentro (H)</strong>?',
        svg: svgPontoCirculo('retangulo', 'Onde fica H?', 'Triângulo retângulo destacando o vértice do ângulo reto H'),
        alts: ['No ponto médio da hipotenusa.', 'Fora do triângulo.', 'Na metade do cateto maior.', 'No vértice do ângulo reto (90°).'],
        correta: 3,
        res: 'As duas alturas relativas aos catetos coincidem com os próprios catetos e se cruzam no vértice de 90°.'
      },
      {
        id: 'm129-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Se <strong>O</strong> é o circuncentro do ΔABC e a distância <strong>OA = 13 cm</strong>, quanto vale a soma <strong>OB + OC</strong>?',
        alts: ['26 cm', '13 cm', '39 cm', '6,5 cm'],
        correta: 0,
        res: 'Como OA = OB = OC = R = 13 cm, então OB + OC = 13 + 13 = 26 cm.'
      },
      {
        id: 'm129-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Um triângulo retângulo está inscrito em uma circunferência de raio <strong>R = 9 cm</strong>. Quanto mede sua hipotenusa?',
        alts: ['9 cm', '18 cm', '4,5 cm', '27 cm'],
        correta: 1,
        res: 'A hipotenusa é o diâmetro da circunferência circunscrita: 2 × 9 = 18 cm.'
      },
      {
        id: 'm129-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 60,
        q: 'Para instalar uma antena de celular à <strong>mesma distância de 3 cidades</strong> (vértices de um triângulo), deve-se escolher o:',
        alts: ['Incentro', 'Baricentro', 'Circuncentro', 'Ortocentro'],
        correta: 2,
        res: 'O circuncentro (O) é o ponto equidistante dos 3 vértices do triângulo.'
      },
      {
        id: 'm129-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 90,
        q: 'Um triângulo possui ângulos de <strong>35° e 45°</strong>. Seu circuncentro (O) e seu ortocentro (H) ficam:',
        alts: [
          'Ambos dentro do triângulo.',
          'O na hipotenusa e H no vértice reto.',
          'O dentro e H fora do triângulo.',
          'Ambos fora do triângulo.'
        ],
        correta: 3,
        res: 'O 3º ângulo é 180° − (35° + 45°) = 100° (> 90°). Logo é um triângulo obtusângulo: O e H são externos!'
      },
      {
        id: 'm129-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 129–130', tempo: 90,
        q: 'Em qual triângulo os quatro pontos notáveis <strong>G, I, O e H</strong> coincidem em um <strong>único ponto</strong>?',
        alts: ['Triângulo equilátero', 'Triângulo retângulo isósceles', 'Triângulo escaleno acutângulo', 'Qualquer triângulo isósceles'],
        correta: 0,
        res: 'Apenas no triângulo equilátero mediana, bissetriz, altura e mediatriz coincidem nos 3 lados, fazendo G = I = O = H.'
      }
    ]
  };

  // =========================================================================
  // [67] 8ef-l07-mod-131 — Construções geométricas
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-131'] = {
    titulo: 'Construções geométricas',
    referencia: 'Livro 7 • Grupo 8 • Módulo 131',
    moduloAnterior: 'Circuncentro e ortocentro',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 129 e 130',
      titulo: 'O Essencial: Circuncentro e Ortocentro',
      mapaSvg: svgMapa(
        'O e H',
        'Mudam de posição!',
        'Mapa mental dos Módulos 129 e 130: Circuncentro e ortocentro',
        ['1. CIRCUNCENTRO (O)', 'Encontro das mediatrizes', 'Equidistante dos 3 vértices'],
        ['2. ORTOCENTRO (H)', 'Encontro das 3 alturas', '(ou prolongamentos)'],
        ['3. NO RETÂNGULO', 'O: meio da hipotenusa', 'H: vértice de 90°'],
        ['4. POSIÇÃO GERAL', 'Acutângulo: internos', 'Obtusângulo: externos']
      ),
      pontos: [
        'O <strong>circuncentro (O)</strong> nasce das mediatrizes e é equidistante dos 3 vértices (centro da circunscrita).',
        'O <strong>ortocentro (H)</strong> é o encontro das alturas e fica no vértice de 90° no triângulo retângulo.',
        'Em triângulos <strong>obtusângulos</strong>, tanto O quanto H ficam fora do triângulo.'
      ]
    },
    abertura: [
      {
        id: 'm131-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'As <strong>mediatrizes</strong> de um triângulo se encontram em qual ponto notável?',
        alts: ['Circuncentro (O)', 'Ortocentro (H)', 'Baricentro (G)', 'Incentro (I)'],
        correta: 0,
        res: 'O encontro das três mediatrizes define o circuncentro (O).'
      },
      {
        id: 'm131-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'As <strong>alturas</strong> de um triângulo se cruzam no:',
        alts: ['Incentro (I)', 'Ortocentro (H)', 'Circuncentro (O)', 'Baricentro (G)'],
        correta: 1,
        res: 'O ponto de encontro das alturas é o ortocentro (H).'
      },
      {
        id: 'm131-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Em qual triângulo o circuncentro fica <strong>exatamente sobre o ponto médio da hipotenusa</strong>?',
        alts: ['Equilátero', 'Obtusângulo', 'Retângulo', 'Escaleno acutângulo'],
        correta: 2,
        res: 'No triângulo retângulo, O é o ponto médio da hipotenusa.'
      },
      {
        id: 'm131-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Um ponto à <strong>mesma distância dos 3 vértices</strong> de um triângulo é o:',
        alts: ['Incentro', 'Ortocentro', 'Baricentro', 'Circuncentro'],
        correta: 3,
        res: 'O circuncentro (O) satisfaz OA = OB = OC = R.'
      },
      {
        id: 'm131-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 30,
        q: 'Um triângulo retângulo tem hipotenusa de <strong>14 cm</strong>. Qual é o raio da circunferência circunscrita?',
        alts: ['7 cm', '14 cm', '28 cm', '3,5 cm'],
        correta: 0,
        res: 'Como O está no meio da hipotenusa, o raio é metade: 14 ÷ 2 = 7 cm.'
      },
      {
        id: 'm131-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 60,
        q: 'Um triângulo tem dois ângulos iguais a <strong>30° e 40°</strong>. Onde se encontra o seu ortocentro?',
        alts: ['No interior', 'No exterior', 'No vértice de 40°', 'No ponto médio do lado maior'],
        correta: 1,
        res: 'O terceiro ângulo é 180° − 70° = 110° (> 90°). Por ser obtusângulo, o ortocentro fica fora.'
      },
      {
        id: 'm131-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 60,
        q: 'No triângulo retângulo ABC (reto em Â), os pontos <strong>O</strong> e <strong>H</strong> ficam, respectivamente:',
        alts: [
          'Ambos no vértice Â.',
          'Fora do triângulo.',
          'No ponto médio de BC e no vértice Â.',
          'No vértice Â e no ponto médio de BC.'
        ],
        correta: 2,
        res: 'O fica no ponto médio da hipotenusa BC, e H coincide com o vértice do ângulo reto Â.'
      },
      {
        id: 'm131-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 129–130', tempo: 60,
        q: 'No ΔABC, O é circuncentro e <strong>OB = 8,5 cm</strong>. Quanto mede o diâmetro da circunferência circunscrita?',
        alts: ['8,5 cm', '4,25 cm', '25,5 cm', '17 cm'],
        correta: 3,
        res: 'O raio é R = OB = 8,5 cm, logo o diâmetro é 2 × 8,5 = 17 cm.'
      }
    ],
    fechamento: [
      {
        id: 'm131-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 30,
        q: 'Para traçar a <strong>mediatriz</strong> de um segmento AB com compasso, a abertura inicial deve ser:',
        svg: svgMediatrizCompasso('Construção da mediatriz de AB com arcos de compasso cruzando em P e Q'),
        alts: ['Menor que AB/2.', 'Maior que a metade de AB.', 'Exatamente igual a 1 cm.', 'Sempre o dobro de AB.'],
        correta: 1,
        res: 'Se a abertura for menor ou igual a AB/2, os arcos não se cruzam em dois pontos distintos P e Q.'
      },
      {
        id: 'm131-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 30,
        q: 'Na construção da mediatriz de AB, ao passar a ponta seca do compasso de A para B, o que devemos fazer com a abertura?',
        alts: ['Dobrarmos a abertura.', 'Reduzirmos pela metade.', 'Mantermos exatamente a mesma abertura.', 'Ajustarmos para zero.'],
        correta: 2,
        res: 'A mesma abertura garante que P e Q fiquem equidistantes de A e B, definindo a mediatriz exata.'
      },
      {
        id: 'm131-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 30,
        q: 'A reta PQ obtida na construção da mediatriz corta o segmento AB:',
        alts: ['Perpendicularmente (90°) e no ponto médio M.', 'Com ângulo de 45° no ponto A.', 'Apenas no ponto B.', 'Sem tocar o segmento AB.'],
        correta: 0,
        res: 'A mediatriz é sempre perpendicular ao segmento e passa exatamente pelo seu ponto médio.'
      },
      {
        id: 'm131-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 30,
        q: 'Para encontrar o <strong>circuncentro (O)</strong> com régua e compasso, basta construir no mínimo quantas mediatrizes?',
        alts: ['1 mediatriz', '3 mediatrizes obrigatórias', '4 mediatrizes', '2 mediatrizes'],
        correta: 3,
        res: 'O cruzamento de 2 mediatrizes já determina O; a terceira passa automaticamente pelo mesmo ponto.'
      },
      {
        id: 'm131-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 30,
        q: 'Qual é o <strong>primeiro passo</strong> para construir a <strong>bissetriz</strong> de um ângulo com régua e compasso?',
        alts: [
          'Traçar um arco com ponta seca no vértice cortando os dois lados.',
          'Medir o lado oposto com régua.',
          'Ligar os dois pontos médios.',
          'Desenhar um círculo circunscrito.'
        ],
        correta: 0,
        res: 'Primeiro marcamos dois pontos equidistantes do vértice (1 arco com centro no vértice); depois fazemos os 2 arcos cruzados.'
      },
      {
        id: 'm131-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 30,
        q: 'Um segmento AB mede <strong>14 cm</strong>. Qual das aberturas abaixo <strong>funciona</strong> para traçar sua mediatriz?',
        alts: ['5 cm', '7 cm', '9 cm', '4 cm'],
        correta: 2,
        res: 'A abertura deve ser estritamente maior que AB/2 = 7 cm. Apenas 9 cm serve!'
      },
      {
        id: 'm131-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 60,
        q: 'Após achar o circuncentro <strong>O</strong>, você posiciona a ponta seca do compasso em O. Qual deve ser a <strong>abertura</strong> para traçar a circunferência circunscrita?',
        alts: ['Distância de O até o ponto médio de um lado.', 'Distância de O até um dos vértices (OA).', 'Metade do lado AB.', 'A altura inteira do triângulo.'],
        correta: 1,
        res: 'A circunferência circunscrita passa por A, B e C, então o raio é a abertura OA (igual a OB e OC).'
      },
      {
        id: 'm131-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 60,
        q: 'Para construir geometricamente o <strong>incentro (I)</strong> de um triângulo, traçamos pelo menos:',
        alts: ['2 alturas', '2 mediatrizes', '2 medianas', '2 bissetrizes internas'],
        correta: 3,
        res: 'Duas bissetrizes internas já se cruzam no incentro (I); a terceira automaticamente passa por I.'
      },
      {
        id: 'm131-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 60,
        q: 'No traçado da mediatriz, por que o ponto de encontro <strong>P</strong> pertence à mediatriz de AB?',
        alts: [
          'Porque PA = PB (mesma abertura do compasso a partir de A e B).',
          'Porque P é sempre o vértice oposto.',
          'Porque PA é o dobro de PB.',
          'Porque o ângulo em P é sempre 90°.'
        ],
        correta: 0,
        res: 'A mediatriz é o lugar geométrico dos pontos equidistantes de A e B; como usamos a mesma abertura, PA = PB.'
      },
      {
        id: 'm131-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 60,
        q: 'Qual sequência constrói corretamente o <strong>ponto médio M</strong> de um segmento AB apenas com régua não graduada e compasso?',
        alts: [
          'Traçar um ângulo reto só em A.',
          'Traçar a reta que passa por A e B duas vezes.',
          'Traçar a mediatriz de AB e marcar seu cruzamento com AB.',
          'Abrir o compasso com raio igual a AB/4.'
        ],
        correta: 2,
        res: 'A interseção da mediatriz PQ com o segmento AB é exatamente o ponto médio M.'
      },
      {
        id: 'm131-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 90,
        q: 'Depois de localizar o <strong>incentro I</strong> com duas bissetrizes, qual erro comum estraga o traçado da circunferência inscrita?',
        alts: [
          'Traçar o arco no vértice.',
          'Usar a distância de I até um <strong>vértice</strong> em vez da distância perpendicular até um <strong>lado</strong>.',
          'Fazer 2 bissetrizes em vez de 3.',
          'Usar ponta seca em I.'
        ],
        correta: 1,
        res: 'O raio da inscrita é a perpendicular de I até um lado (não até um vértice, que geraria um círculo grande demais!).'
      },
      {
        id: 'm131-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 131', tempo: 90,
        q: 'Um aluno quer construir o <strong>baricentro G</strong> com régua e compasso. Quantas <strong>mediatrizes</strong> ele precisa traçar para achar os pontos médios e ligar aos vértices?',
        alts: [
          'Nenhuma, basta traçar ângulos.',
          'Pelo menos 3 mediatrizes obrigatórias + 1 altura.',
          'Apenas 1 mediatriz.',
          '2 mediatrizes (para achar 2 pontos médios e traçar 2 medianas).'
        ],
        correta: 3,
        res: 'Cada mediatriz dá o ponto médio de um lado; ligando ao vértice oposto temos uma mediana. Com 2 medianas achamos G!'
      }
    ]
  };

  // =========================================================================
  // [68] 8ef-l07-mod-132 — Problemas e exercícios sobre triângulos
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-132'] = {
    titulo: 'Problemas e exercícios sobre triângulos',
    referencia: 'Livro 7 • Grupo 8 • Módulo 132',
    moduloAnterior: 'Construções geométricas',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 131',
      titulo: 'O Essencial: Construções Geométricas',
      mapaSvg: svgMapa(
        'Construções',
        'Régua e compasso',
        'Mapa mental do Módulo 131: Construções geométricas',
        ['1. MEDIATRIZ', 'Abertura > AB/2 em A e B', 'Gera 90° e ponto médio M'],
        ['2. BISSETRIZ', '1 arco no vértice', '+ 2 arcos cruzados iguais'],
        ['3. REGRA DAS 2 LINHAS', '2 mediatrizes ⇒ O', '2 bissetrizes ⇒ I • 2 med. ⇒ G'],
        ['4. RAIOS CERTOS', 'Circunscrita: abertura OA', 'Inscrita: ⊥ de I ao lado']
      ),
      pontos: [
        'Na <strong>mediatriz</strong>, abra o compasso além da metade de AB e mantenha a mesma abertura em A e B.',
        'Basta traçar <strong>duas</strong> linhas notáveis do mesmo tipo para obter o ponto de encontro (O, I ou G).',
        'A circunferência <strong>circunscrita</strong> usa raio até o vértice; a <strong>inscrita</strong> usa a perpendicular ao lado.'
      ]
    },
    abertura: [
      {
        id: 'm132-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 30,
        q: 'Na construção da mediatriz de um segmento AB, o que acontece se a abertura do compasso for <strong>menor que AB/2</strong>?',
        alts: ['Os arcos se cruzam em 3 pontos.', 'Os arcos não se cruzam.', 'Forma uma bissetriz.', 'Gera um triângulo equilátero.'],
        correta: 1,
        res: 'Com abertura menor que a metade, as circunferências centradas em A e B não se interceptam.'
      },
      {
        id: 'm132-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 30,
        q: 'Quantas <strong>bissetrizes</strong> internas bastam construir para localizar o incentro (I)?',
        alts: ['2 bissetrizes', '1 bissetriz', '4 bissetrizes', '5 bissetrizes'],
        correta: 0,
        res: 'Duas bissetrizes internas já se cruzam exatamente no incentro (I).'
      },
      {
        id: 'm132-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 30,
        q: 'Qual construção geométrica encontra o <strong>ponto médio</strong> e a perpendicular ao mesmo tempo?',
        alts: ['Bissetriz', 'Mediana qualquer', 'Mediatriz', 'Arco simples'],
        correta: 2,
        res: 'A mediatriz é a reta perpendicular que passa pelo ponto médio do segmento.'
      },
      {
        id: 'm132-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 30,
        q: 'Após achar o circuncentro <strong>O</strong>, a circunferência traçada com abertura <strong>OA</strong> passa por:',
        alts: ['Apenas pelo ponto A.', 'Pelos 3 pontos médios.', 'Apenas por 2 lados.', 'Pelos 3 vértices A, B e C.'],
        correta: 3,
        res: 'Como OA = OB = OC, o círculo centrado em O com raio OA passa exatamente pelos 3 vértices.'
      },
      {
        id: 'm132-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 30,
        q: 'Para traçar a mediatriz de um segmento de <strong>10 cm</strong>, qual abertura de compasso é válida?',
        alts: ['3 cm', '5 cm', '6 cm', '4,5 cm'],
        correta: 2,
        res: 'Precisamos de abertura maior que 10 ÷ 2 = 5 cm. Apenas 6 cm atende.'
      },
      {
        id: 'm132-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 60,
        q: 'A principal diferença entre a construção da <strong>mediatriz</strong> e da <strong>bissetriz</strong> é que:',
        alts: [
          'A bissetriz começa com 1 arco no vértice; a mediatriz começa nas pontas A e B.',
          'A mediatriz não usa compasso.',
          'A bissetriz divide um lado em 3 partes.',
          'Ambas exigem abertura menor que a metade.'
        ],
        correta: 0,
        res: 'A mediatriz parte das extremidades do segmento; a bissetriz começa com um arco centrado no vértice do ângulo.'
      },
      {
        id: 'm132-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 60,
        q: 'Construindo a bissetriz de um ângulo de <strong>76°</strong> com compasso, cada um dos dois ângulos formados mede:',
        alts: ['152°', '38°', '42°', '36°'],
        correta: 1,
        res: 'A bissetriz divide o ângulo em duas metades exatas: 76° ÷ 2 = 38°.'
      },
      {
        id: 'm132-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 131', tempo: 60,
        q: 'No traçado da circunferência <strong>inscrita</strong>, o raio é medido do incentro (I) até:',
        alts: ['Um vértice qualquer.', 'O ponto médio da mediana.', 'O ortocentro.', 'Um lado, formando ângulo de 90°.'],
        correta: 3,
        res: 'A distância de um ponto a um lado é sempre tomada perpendicularmente (90°).'
      }
    ],
    fechamento: [
      {
        id: 'm132-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 30,
        q: 'No mnemônico <strong>B.I.C.O.</strong> dos pontos notáveis, as letras representam em ordem:',
        alts: [
          'Base, Incentro, Cateto, Ortocentro',
          'Baricentro, Incentro, Circuncentro, Ortocentro',
          'Bissetriz, Isósceles, Centro, Oposto',
          'Baricentro, Interno, Congruente, Obtuso'
        ],
        correta: 1,
        res: 'B.I.C.O. = Baricentro (medianas), Incentro (bissetrizes), Circuncentro (mediatrizes) e Ortocentro (alturas).'
      },
      {
        id: 'm132-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 30,
        q: 'Associe corretamente: equidistante dos <strong>lados</strong> e equidistante dos <strong>vértices</strong> são, respectivamente:',
        alts: ['Circuncentro e Incentro', 'Incentro e Circuncentro', 'Baricentro e Ortocentro', 'Ortocentro e Baricentro'],
        correta: 1,
        res: 'Incentro = equidistante dos lados (inscrita). Circuncentro = equidistante dos vértices (circunscrita).'
      },
      {
        id: 'm132-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 30,
        q: 'A sigla <strong>B.I.C.O.</strong> conecta cada ponto notável à sua linha. Qual linha corresponde à letra <strong>C</strong>?',
        alts: ['Alturas', 'Medianas', 'Mediatrizes', 'Bissetrizes'],
        correta: 2,
        res: 'C = Circuncentro, ponto de encontro das 3 mediatrizes dos lados.'
      },
      {
        id: 'm132-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 30,
        q: 'Em um triângulo <strong>equilátero</strong>, qual relação entre os 4 pontos notáveis é verdadeira?',
        alts: ['Todos ficam fora.', 'Apenas G e I coincidem.', 'O e H são sempre opostos.', 'G = I = O = H (todos coincidem).'],
        correta: 3,
        res: 'No triângulo equilátero, os 4 pontos notáveis ocupam exatamente o mesmo lugar.'
      },
      {
        id: 'm132-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 30,
        q: 'No ΔABC, <strong>G</strong> é baricentro e a mediana AM mede <strong>27 cm</strong>. Quanto mede <strong>AG</strong> (do vértice a G)?',
        svg: svgBaricentro('?', '?', '27 cm', 'Triângulo ABC com baricentro G e mediana AM igual a 27 cm'),
        alts: ['9 cm', '13,5 cm', '18 cm', '20 cm'],
        correta: 2,
        res: '27 ÷ 3 = 9 cm (GM). Como AG = 2 · GM, então AG = 18 cm.'
      },
      {
        id: 'm132-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 30,
        q: 'No triângulo ABC, <strong>Â = 60°</strong> e <strong>I</strong> é o incentro. Quanto mede o ângulo <strong>BÎC</strong>?',
        alts: ['120°', '60°', '90°', '150°'],
        correta: 0,
        res: 'B̂ + Ĉ = 180° − 60° = 120°. No ΔBIC, as metades somam 60°, logo BÎC = 180° − 60° = 120°.'
      },
      {
        id: 'm132-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 60,
        q: 'Em um triângulo ABC com incentro <strong>I</strong>, sabe-se que <strong>Â = 40°</strong>. Qual é a medida do ângulo <strong>BÎC</strong>?',
        alts: ['140°', '70°', '100°', '110°'],
        correta: 3,
        res: 'B̂ + Ĉ = 140° → (B̂ + Ĉ)/2 = 70° → BÎC = 180° − 70° = 110°.'
      },
      {
        id: 'm132-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 60,
        q: 'No triângulo retângulo ABC (reto em Â), a hipotenusa BC mede <strong>20 cm</strong>. Quanto mede a mediana relativa à hipotenusa?',
        svg: svgPontoCirculo('retangulo', 'BC = 20 cm', 'Triângulo retângulo com hipotenusa 20 cm e circuncentro O no ponto médio'),
        alts: ['10 cm', '20 cm', '5 cm', '15 cm'],
        correta: 0,
        res: 'O ponto médio da hipotenusa é o circuncentro O; logo OA = OB = OC = R = 20 ÷ 2 = 10 cm.'
      },
      {
        id: 'm132-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 60,
        q: 'Se um triângulo tem o <strong>ortocentro exatamente sobre um de seus vértices</strong>, podemos garantir que ele é:',
        alts: ['Equilátero', 'Retângulo', 'Obtusângulo', 'Isósceles acutângulo'],
        correta: 1,
        res: 'Somente no triângulo retângulo o ortocentro coincide com o vértice do ângulo reto (90°).'
      },
      {
        id: 'm132-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 60,
        q: 'Ao resolver um problema de prova com triângulos, qual combinação de pistas aponta imediatamente para o <strong>baricentro</strong>?',
        alts: [
          'Circunferência tangente aos 3 lados.',
          'Ângulo reto no vértice.',
          'Segmentos ligando vértices a pontos médios e razão 2 : 1.',
          'Mediatrizes fora do triângulo.'
        ],
        correta: 2,
        res: 'Vértice → ponto médio = mediana; encontro das medianas na razão 2:1 = baricentro.'
      },
      {
        id: 'm132-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 90,
        q: 'Um triângulo <strong>equilátero</strong> tem altura igual a <strong>12 cm</strong>. Sabendo que G = I = O = H, quais são os raios das circunferências <strong>inscrita</strong> e <strong>circunscrita</strong>?',
        alts: ['6 cm e 6 cm', '3 cm e 9 cm', '4 cm e 12 cm', '4 cm e 8 cm'],
        correta: 3,
        res: 'A altura também é mediana! G divide 12 cm na razão 2:1 → 4 cm (inscrita, até o lado) e 8 cm (circunscrita, até o vértice).'
      },
      {
        id: 'm132-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 132', tempo: 90,
        q: 'No triângulo <strong>isósceles</strong> ABC de base BC, o ângulo do vértice mede <strong>Â = 70°</strong> e <strong>I</strong> é o incentro. Quanto mede <strong>BÎC</strong>?',
        alts: ['125°', '110°', '145°', '55°'],
        correta: 0,
        res: 'No ΔABC, B̂ = Ĉ = (180° − 70°)/2 = 55°. As bissetrizes dão 27,5° cada; logo BÎC = 180° − 55° = 125°.'
      }
    ]
  };

  // =========================================================================
  // [69] 8ef-l07-mod-133 — Iniciação à Estatística (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-133'] = {
    titulo: 'Iniciação à Estatística',
    referencia: 'Livro 7 • Grupo 9 • Módulo 133',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm133-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Em uma pesquisa estatística, o conjunto <strong>completo</strong> de todos os elementos que se deseja estudar chama-se:',
        alts: ['Amostra', 'Variável', 'População', 'Frequência'],
        correta: 2,
        res: 'A população (ou universo) reúne todos os indivíduos/elementos alvo do estudo.'
      },
      {
        id: 'm133-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Quando pesquisamos <strong>100% da população</strong> (todos os habitantes de um país, por exemplo), realizamos um:',
        alts: ['Sorteio simples', 'Estudo de caso isolado', 'Histograma', 'Censo'],
        correta: 3,
        res: 'O censo coleta dados de toda a população sem exceção.'
      },
      {
        id: 'm133-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'A variável <strong>“cor dos olhos”</strong> é classificada como:',
        alts: ['Qualitativa', 'Quantitativa discreta', 'Quantitativa contínua', 'Numérica'],
        correta: 0,
        res: 'As respostas são categorias/palavras (castanho, azul, verde), portanto variável qualitativa.'
      },
      {
        id: 'm133-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'A variável <strong>“número de irmãos de um estudante”</strong> é classificada como:',
        alts: ['Qualitativa nominal', 'Qualitativa ordinal', 'Quantitativa contínua', 'Quantitativa discreta'],
        correta: 3,
        res: 'Trata-se de uma contagem em números inteiros (0, 1, 2, ...): quantitativa discreta.'
      },
      {
        id: 'm133-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Qual característica é indispensável para que uma <strong>amostra</strong> seja considerada boa e confiável?',
        alts: [
          'Entrevistar apenas os amigos do pesquisador.',
          'Ser representativa, aleatória e sem viés.',
          'Ter sempre exatamente 5 pessoas.',
          'Ser igual à população inteira.'
        ],
        correta: 1,
        res: 'Uma boa amostra deve ser aleatória e representativa, evitando viés de seleção.'
      },
      {
        id: 'm133-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 30,
        q: 'Numa escola de <strong>600 alunos</strong>, entrevistaram-se <strong>60 estudantes</strong> sorteados. Qual percentual da população compõe essa amostra?',
        alts: ['6%', '60%', '10%', '20%'],
        correta: 2,
        res: '60 ÷ 600 = 0,10 = 10% da população.'
      },
      {
        id: 'm133-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'A variável <strong>“tempo diário de estudo em horas”</strong> (ex.: 1,5 h; 2,25 h) é classificada como:',
        alts: ['Quantitativa contínua', 'Qualitativa ordinal', 'Qualitativa nominal', 'Quantitativa discreta'],
        correta: 0,
        res: 'Tempo é uma grandeza medida em escala contínua (admite valores decimais): quantitativa contínua.'
      },
      {
        id: 'm133-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'Qual par apresenta, respectivamente, uma variável <strong>qualitativa nominal</strong> e uma <strong>qualitativa ordinal</strong>?',
        alts: [
          'Idade e altura',
          'Número de filhos e salário',
          'Altura e esporte favorito',
          'Esporte favorito e grau de satisfação (baixo, médio, alto)'
        ],
        correta: 3,
        res: 'Esporte não tem ordem (nominal); grau de satisfação possui hierarquia natural (ordinal).'
      },
      {
        id: 'm133-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'Uma pesquisa amostral ouviu <strong>200 moradores</strong> de um bairro com <strong>800 habitantes</strong>. Qual fração da população foi consultada?',
        alts: ['1/4 (25%)', '1/2 (50%)', '1/8 (12,5%)', '1/5 (20%)'],
        correta: 0,
        res: '200 / 800 = 1/4 = 25% da população do bairro.'
      },
      {
        id: 'm133-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 60,
        q: 'Deseja-se ouvir uma amostra de <strong>5%</strong> de um município com <strong>1 200 estudantes</strong>. Quantos estudantes serão entrevistados?',
        alts: ['12', '60', '120', '240'],
        correta: 1,
        res: '5% de 1 200 = 0,05 × 1 200 = 60 estudantes.'
      },
      {
        id: 'm133-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 90,
        q: 'Para saber o <strong>tipo de transporte favorito</strong> de toda uma escola, um aluno entrevistou <strong>apenas</strong> colegas que chegam de ônibus. Qual é o problema dessa pesquisa?',
        alts: [
          'A amostra é grande demais.',
          'Variáveis qualitativas não podem ser pesquisadas.',
          'Há viés de seleção: a amostra não representa a população toda.',
          'Trata-se de um censo mal contado.'
        ],
        correta: 2,
        res: 'Entrevistar só quem usa ônibus enviesa o resultado em favor do ônibus; a amostra precisa incluir todos os perfis.'
      },
      {
        id: 'm133-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 133', tempo: 90,
        q: 'Por que uma empresa de lâmpadas usa <strong>pesquisa amostral</strong> (e não censo) para testar a durabilidade média de sua produção?',
        alts: [
          'Porque o censo é proibido por lei.',
          'Porque testar todas as lâmpadas até queimar destruiria todo o estoque (além de custo/tempo).',
          'Porque a amostra sempre dá o número exato de cada lâmpada.',
          'Porque durabilidade é variável qualitativa nominal.'
        ],
        correta: 1,
        res: 'Quando o teste é destrutivo, ou a população é muito grande, a amostra representativa é a única opção viável.'
      }
    ]
  };

  // =========================================================================
  // [70] 8ef-l07-mod-134-136 — Tabelas, gráficos e porcentagens
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-134-136'] = {
    titulo: 'Tabelas, gráficos e porcentagens',
    referencia: 'Livro 7 • Grupo 9 • Módulos 134 a 136',
    moduloAnterior: 'Iniciação à Estatística',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 133',
      titulo: 'O Essencial: Iniciação à Estatística',
      mapaSvg: svgMapa(
        'Estatística',
        'Coleta e variáveis',
        'Mapa mental do Módulo 133: Iniciação à Estatística',
        ['1. POPULAÇÃO', 'Conjunto total (100%)', 'Pesquisa total = Censo'],
        ['2. AMOSTRA', 'Parte representativa', 'Aleatória e sem viés'],
        ['3. QUALITATIVA', 'Palavras / categorias', 'Nominal ou ordinal'],
        ['4. QUANTITATIVA', 'Números / medidas', 'Discreta (cont.) ou contínua']
      ),
      pontos: [
        '<strong>Censo</strong> pesquisa 100% da população; <strong>pesquisa amostral</strong> analisa uma parte representativa.',
        'Variáveis <strong>qualitativas</strong> usam palavras/categorias; <strong>quantitativas</strong> usam números.',
        'Quantitativa <strong>discreta</strong> vem de contagem (irmãos); <strong>contínua</strong> vem de medida (altura, tempo).'
      ]
    },
    abertura: [
      {
        id: 'm134-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Qual é a diferença essencial entre <strong>censo</strong> e <strong>pesquisa amostral</strong>?',
        alts: [
          'Censo ouve 100% da população; amostral ouve uma parte representativa.',
          'Amostral ouve todo mundo; censo só usa gráficos.',
          'Censo serve apenas para esportes.',
          'Não há nenhuma diferença.'
        ],
        correta: 0,
        res: 'O censo envolve toda a população; a pesquisa amostral seleciona um subconjunto representativo.'
      },
      {
        id: 'm134-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'Qual das opções representa uma variável <strong>qualitativa</strong>?',
        alts: ['Altura em cm', 'Número de pets', 'Sabor de sorvete favorito', 'Temperatura em °C'],
        correta: 2,
        res: 'Sabor de sorvete expressa uma categoria/palavra, sendo qualitativa.'
      },
      {
        id: 'm134-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'A variável <strong>“quantidade de gols em uma partida”</strong> é:',
        alts: ['Qualitativa nominal', 'Quantitativa discreta', 'Quantitativa contínua', 'Qualitativa ordinal'],
        correta: 1,
        res: 'Gols são contados em números inteiros (0, 1, 2, ...): variável quantitativa discreta.'
      },
      {
        id: 'm134-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'O <strong>subconjunto</strong> escolhido para representar uma população grande recebe o nome de:',
        alts: ['Censo', 'Moda', 'Mediana', 'Amostra'],
        correta: 3,
        res: 'Amostra é a parcela representativa extraída da população.'
      },
      {
        id: 'm134-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 30,
        q: 'A variável <strong>“massa corporal (kg)”</strong> (ex.: 54,8 kg) é:',
        alts: ['Quantitativa contínua', 'Quantitativa discreta', 'Qualitativa nominal', 'Qualitativa ordinal'],
        correta: 0,
        res: 'Por resultar de medição em escala contínua (com decimais), é quantitativa contínua.'
      },
      {
        id: 'm134-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 60,
        q: 'Em uma escola com <strong>400 estudantes</strong>, sortearam-se <strong>80</strong> para responder a uma pesquisa. Qual percentual foi entrevistado?',
        alts: ['8%', '25%', '20%', '40%'],
        correta: 2,
        res: '80 ÷ 400 = 0,20 = 20%.'
      },
      {
        id: 'm134-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 60,
        q: 'Classifique <strong>“nível de escolaridade”</strong> (Fundamental, Médio, Superior):',
        alts: ['Qualitativa nominal', 'Quantitativa discreta', 'Quantitativa contínua', 'Qualitativa ordinal'],
        correta: 3,
        res: 'São categorias com uma ordem lógica crescente: variável qualitativa ordinal.'
      },
      {
        id: 'm134-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 133', tempo: 60,
        q: 'Uma enquete feita <strong>apenas</strong> na porta de um estádio de futebol para descobrir “o hobby preferido da cidade” sofre de:',
        alts: ['Censo completo', 'Viés de seleção amostral', 'Variável contínua', 'Amostra aleatória perfeita'],
        correta: 1,
        res: 'A escolha do local favorece fãs de futebol, tornando a amostra enviesada.'
      }
    ],
    fechamento: [
      {
        id: 'm134-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 30,
        q: 'Em uma tabela de frequências, a soma de todas as <strong>frequências relativas (%)</strong> deve resultar sempre em:',
        alts: ['360%', '50%', '100%', 'Depende do total N'],
        correta: 2,
        res: 'Como a frequência relativa expressa a fração do todo, a soma fecha sempre 100% (ou 1,00).'
      },
      {
        id: 'm134-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 30,
        q: 'No gráfico de setores (pizza), a volta completa vale <strong>360°</strong>. Portanto, cada <strong>1%</strong> corresponde a:',
        alts: ['3,6°', '1°', '10°', '36°'],
        correta: 0,
        res: '360° ÷ 100 = 3,6° para cada 1%.'
      },
      {
        id: 'm134-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 30,
        q: 'Qual tipo de gráfico é mais indicado para acompanhar a <strong>evolução de uma grandeza ao longo do tempo</strong> (meses ou anos)?',
        alts: ['Gráfico de setores', 'Gráfico de linhas', 'Pictograma sem escala', 'Tabela sem títulos'],
        correta: 1,
        res: 'O gráfico de linhas evidencia tendências, subidas e quedas ao longo do tempo.'
      },
      {
        id: 'm134-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 30,
        q: 'O que representa a <strong>frequência absoluta (fₐ)</strong> de uma categoria?',
        alts: ['O ângulo em graus no círculo.', 'A porcentagem em relação ao total.', 'A diferença entre o maior e o menor dado.', 'A contagem direta de quantas vezes ela apareceu.'],
        correta: 3,
        res: 'A frequência absoluta fₐ é simplesmente o número de ocorrências (votos/respostas) da categoria.'
      },
      {
        id: 'm134-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 30,
        q: 'Em uma pesquisa com <strong>40 alunos</strong>, 10 escolheram Futebol. Qual é a frequência relativa (<strong>fᵣ</strong>) e o ângulo no gráfico de setores?',
        svg: svgSetores(
          [{ v: 10, c: '#2563eb', label: 'Futebol (10)' }, { v: 20, c: '#10b981', label: 'Vôlei (20)' }, { v: 10, c: '#f59e0b', label: 'Basquete (10)' }],
          'Esporte favorito (N = 40 alunos)',
          'Gráfico de setores com Futebol 10, Vôlei 20 e Basquete 10'
        ),
        alts: ['25% e 90°', '10% e 36°', '40% e 144°', '20% e 72°'],
        correta: 0,
        res: '10/40 = 0,25 = 25%. Como 25% = 1/4, o ângulo é 360° ÷ 4 = 90°.'
      },
      {
        id: 'm134-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 30,
        q: 'Uma fatia do gráfico de setores representa <strong>15%</strong> dos dados. Qual é o seu ângulo central?',
        alts: ['15°', '36°', '45°', '54°'],
        correta: 3,
        res: '15 × 3,6° = 54°.'
      },
      {
        id: 'm134-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 60,
        q: 'Em uma turma de <strong>60 alunos</strong>, 18 preferem natação. Quais são a frequência relativa e o ângulo no setor?',
        alts: ['18% e 64,8°', '30% e 108°', '25% e 90°', '35% e 126°'],
        correta: 1,
        res: '18 ÷ 60 = 0,30 = 30%. Ângulo: 30 × 3,6° = 108°.'
      },
      {
        id: 'm134-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 60,
        q: 'No gráfico de setores de uma pesquisa, a fatia de “Cinema” tem ângulo central de <strong>144°</strong>. Que porcentagem ela representa?',
        alts: ['36%', '44%', '40%', '30%'],
        correta: 2,
        res: '144° ÷ 3,6° = 40%.'
      },
      {
        id: 'm134-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 60,
        q: 'Observe as barras de livros lidos no trimestre. Qual é a frequência relativa do mês de <strong>Abril</strong> no total dos 3 meses?',
        svg: svgBarras(
          [{ k: 'Março', v: 15, c: '#3b82f6' }, { k: 'Abril', v: 25, c: '#10b981' }, { k: 'Maio', v: 10, c: '#f59e0b' }],
          'Livros emprestados (Total = 50)',
          'Gráfico de barras com Março 15, Abril 25 e Maio 10'
        ),
        alts: ['25%', '50%', '30%', '40%'],
        correta: 1,
        res: 'Total = 15 + 25 + 10 = 50. Abril: 25 ÷ 50 = 0,50 = 50%.'
      },
      {
        id: 'm134-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 60,
        q: 'Quando queremos mostrar como um <strong>todo único (100%)</strong> se reparte em poucas categorias (ex.: votos em 3 esportes), qual gráfico destaca melhor essa proporção parte-todo?',
        alts: ['Gráfico de linhas', 'Reta numérica simples', 'Tabela sem frequências relativas', 'Gráfico de setores (pizza)'],
        correta: 3,
        res: 'O gráfico de setores (pizza) evidencia visualmente a participação de cada parte dentro do total de 100% (360°).'
      },
      {
        id: 'm134-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 90,
        q: 'Um gráfico de setores tem 4 fatias: A = <strong>90°</strong>, B = <strong>144°</strong>, C = <strong>54°</strong> e D = restante. Qual é a porcentagem da fatia <strong>D</strong>?',
        alts: ['15%', '25%', '20%', '18%'],
        correta: 2,
        res: 'A + B + C = 90° + 144° + 54° = 288°. D = 360° − 288° = 72°. Em %: 72 ÷ 3,6 = 20%.'
      },
      {
        id: 'm134-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 134–136', tempo: 90,
        q: 'Ao analisar criticamente um gráfico de colunas cujo eixo vertical <strong>começa no 90</strong> (e não no 0), qual distorção visual pode ocorrer?',
        alts: [
          'Pequenas diferenças entre os valores parecem visualmente gigantescas.',
          'As porcentagens passam a somar 360%.',
          'Todas as colunas ficam obrigatoriamente iguais.',
          'Não há nenhuma distorção possível.'
        ],
        correta: 0,
        res: 'Cortar a base do eixo vertical exagera a proporção visual entre barras (ex.: 92 parece muito maior que 91).'
      }
    ]
  };

  // =========================================================================
  // [71] 8ef-l07-mod-137-139 — Tipos de média
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-137-139'] = {
    titulo: 'Tipos de média',
    referencia: 'Livro 7 • Grupo 9 • Módulos 137 a 139',
    moduloAnterior: 'Tabelas, gráficos e porcentagens',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 134 a 136',
      titulo: 'O Essencial: Tabelas, Gráficos e Porcentagens',
      mapaSvg: svgMapa(
        'Gráficos',
        'Frequência e setores',
        'Mapa mental dos Módulos 134 a 136: Tabelas, gráficos e porcentagens',
        ['1. FREQ. ABSOLUTA (fₐ)', 'Contagem direta', 'Total N = soma de fₐ'],
        ['2. FREQ. RELATIVA (fᵣ)', '(fₐ / N) · 100%', 'Soma fecha sempre 100%'],
        ['3. SETORES (PIZZA)', 'α = 3,6° · (%)', '25% = 90° • 50% = 180°'],
        ['4. LEITURA CRÍTICA', 'Linhas = evolução', 'Checar eixo começa no 0!']
      ),
      pontos: [
        'A <strong>frequência relativa</strong> é dada por <em>(fₐ / N) · 100%</em> e sua soma fecha sempre <strong>100%</strong>.',
        'No gráfico de setores, cada <strong>1%</strong> corresponde a <strong>3,6°</strong> (pois 360° ÷ 100 = 3,6°).',
        'Gráficos de <strong>linhas</strong> mostram evolução no tempo; sempre confira se o eixo vertical parte do zero.'
      ]
    },
    abertura: [
      {
        id: 'm137-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 30,
        q: 'Qual é a soma obrigatória de todas as <strong>frequências relativas</strong> de uma tabela bem construída?',
        alts: ['100% (ou 1)', '360%', '50%', 'Depende do tamanho da tabela'],
        correta: 0,
        res: 'A soma das frações ou porcentagens relativas ao todo fecha sempre 100% (ou 1,00).'
      },
      {
        id: 'm137-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 30,
        q: 'No gráfico de setores, uma categoria de <strong>50%</strong> ocupa um ângulo central de:',
        alts: ['90°', '180°', '50°', '360°'],
        correta: 1,
        res: '50% é metade do círculo completo: 360° ÷ 2 = 180°.'
      },
      {
        id: 'm137-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 30,
        q: 'Para mostrar a variação da <strong>temperatura média ao longo dos 12 meses</strong>, qual gráfico é o mais adequado?',
        alts: ['Gráfico de pizza sem legenda', 'Cartograma apenas', 'Gráfico de linhas', 'Círculo concêntrico'],
        correta: 2,
        res: 'O gráfico de linhas destaca tendências e variações contínuas no tempo.'
      },
      {
        id: 'm137-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 30,
        q: 'No cálculo do ângulo de um setor circular, multiplicamos a porcentagem por:',
        alts: ['1°', '10°', '0,36°', '3,6°'],
        correta: 3,
        res: 'Como 100% = 360°, cada 1% equivale a 3,6°.'
      },
      {
        id: 'm137-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 30,
        q: 'Em uma tabela com <strong>N = 50 alunos</strong>, 10 preferem xadrez. Qual é a frequência relativa (<strong>fᵣ</strong>)?',
        alts: ['20%', '10%', '25%', '50%'],
        correta: 0,
        res: '10 ÷ 50 = 0,20 = 20%.'
      },
      {
        id: 'm137-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 60,
        q: 'Uma fatia do gráfico de setores mede <strong>72°</strong>. Que porcentagem dos dados ela representa?',
        alts: ['18%', '25%', '20%', '30%'],
        correta: 2,
        res: '72° ÷ 3,6° = 20%.'
      },
      {
        id: 'm137-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 60,
        q: 'Uma categoria ocupa <strong>35%</strong> em um gráfico de setores. Qual é o seu ângulo central?',
        alts: ['105°', '126°', '135°', '140°'],
        correta: 1,
        res: '35 × 3,6° = 126°.'
      },
      {
        id: 'm137-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 134–136', tempo: 60,
        q: 'Por que devemos checar se o eixo vertical de um gráfico de colunas <strong>inicia no zero</strong>?',
        alts: [
          'Porque colunas sem zero sempre somam mais de 100%.',
          'Porque o eixo horizontal precisa começar em 360°.',
          'Porque números negativos não cabem em tabelas.',
          'Porque um eixo cortado exagera visualmente pequenas diferenças.'
        ],
        correta: 3,
        res: 'Iniciar acima do zero altera a proporção das alturas e pode induzir uma leitura equivocada.'
      }
    ],
    fechamento: [
      {
        id: 'm137-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 30,
        q: 'Ao calcular a <strong>média aritmética ponderada (Mₚ)</strong>, o denominador (número pelo qual dividimos) deve ser sempre:',
        alts: ['A soma de todos os pesos.', 'Apenas a quantidade de provas.', 'O maior peso da lista.', 'A soma das notas.'],
        correta: 0,
        res: 'Na média ponderada, dividimos Σ(xᵢ · pᵢ) pela soma dos pesos Σpᵢ.'
      },
      {
        id: 'm137-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 30,
        q: 'Qual afirmação sobre a <strong>média aritmética</strong> de uma lista de números é <strong>sempre verdadeira</strong>?',
        alts: [
          'Ela é sempre maior que o maior valor.',
          'Ela fica sempre entre o menor e o maior valor (inclusive).',
          'Ela precisa obrigatoriamente aparecer na lista.',
          'Ela é sempre um número inteiro.'
        ],
        correta: 1,
        res: 'A média é uma medida de equilíbrio: min ≤ média ≤ max.'
      },
      {
        id: 'm137-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 30,
        q: 'Quando todos os pesos de uma média ponderada são <strong>iguais</strong> (ex.: todos valem 1), ela coincide com a:',
        alts: ['Moda', 'Mediana', 'Média aritmética simples', 'Frequência absoluta'],
        correta: 2,
        res: 'Com pesos iguais, cada dado tem a mesma importância, voltando à média aritmética simples.'
      },
      {
        id: 'm137-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 30,
        q: 'Se uma prova tem <strong>peso 3</strong> e outra tem <strong>peso 1</strong>, a nota da média ponderada será puxada para mais perto de:',
        alts: ['A prova mais fácil.', 'A nota sempre menor.', 'Exatamente o meio entre as duas.', 'A nota da prova de peso 3.'],
        correta: 3,
        res: 'Quanto maior o peso, maior a influência daquela nota no resultado final.'
      },
      {
        id: 'm137-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 30,
        q: 'Calcule a <strong>média aritmética simples</strong> das notas <strong>6,0; 8,0 e 10,0</strong>.',
        svg: svgListaDados(['6,0', '8,0', '10,0'], 'Notas do trimestre (pesos iguais)', 'Três notas 6,0, 8,0 e 10,0'),
        alts: ['7,5', '8,0', '8,5', '9,0'],
        correta: 1,
        res: '(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8,0.'
      },
      {
        id: 'm137-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 30,
        q: 'Calcule a <strong>média aritmética simples</strong> de <strong>5, 7, 8 e 12</strong>.',
        alts: ['8', '7', '9', '7,5'],
        correta: 0,
        res: '(5 + 7 + 8 + 12) ÷ 4 = 32 ÷ 4 = 8.'
      },
      {
        id: 'm137-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 60,
        q: 'Um aluno tirou <strong>6,0</strong> na prova de peso <strong>2</strong> e <strong>9,0</strong> na prova de peso <strong>3</strong>. Qual foi sua média ponderada?',
        alts: ['7,5', '8,0', '7,8', '7,2'],
        correta: 2,
        res: '(6×2 + 9×3) ÷ (2+3) = (12 + 27) ÷ 5 = 39 ÷ 5 = 7,8.'
      },
      {
        id: 'm137-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 60,
        q: 'Em um concurso, a prova objetiva (peso 1) teve nota <strong>4,0</strong> e a discursiva (peso 3) teve nota <strong>8,0</strong>. Qual é a média ponderada?',
        alts: ['6,0', '6,5', '7,5', '7,0'],
        correta: 3,
        res: '(4×1 + 8×3) ÷ (1+3) = (4 + 24) ÷ 4 = 28 ÷ 4 = 7,0.'
      },
      {
        id: 'm137-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 60,
        q: 'Um candidato obteve notas <strong>5,0 (peso 2)</strong>, <strong>7,0 (peso 3)</strong> e <strong>9,0 (peso 5)</strong>. Sua média ponderada é:',
        alts: ['7,6', '7,0', '7,4', '8,0'],
        correta: 0,
        res: '(5×2 + 7×3 + 9×5) ÷ (2+3+5) = (10 + 21 + 45) ÷ 10 = 76 ÷ 10 = 7,6.'
      },
      {
        id: 'm137-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 60,
        q: 'Qual erro grave comete o aluno que calcula a média ponderada das notas 6 (peso 2) e 9 (peso 3) fazendo <strong>(12 + 27) ÷ 2</strong>?',
        alts: [
          'Esqueceu de multiplicar as notas pelos pesos.',
          'Somou os pesos em vez de multiplicar.',
          'Dividiu pelo nº de provas (2) em vez da soma dos pesos (5).',
          'Inverteu os pesos.'
        ],
        correta: 2,
        res: 'O denominador deve ser sempre a soma dos pesos (2 + 3 = 5), nunca apenas 2 provas.'
      },
      {
        id: 'm137-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 90,
        q: 'Em uma pequena empresa, 4 funcionários ganham <strong>R$ 1 500</strong> e o dono ganha <strong>R$ 14 000</strong>. Qual é a média salarial dos 5?',
        alts: ['R$ 1 500', 'R$ 4 000', 'R$ 7 750', 'R$ 3 100'],
        correta: 1,
        res: '(4×1 500 + 14 000) ÷ 5 = (6 000 + 14 000) ÷ 5 = 20 000 ÷ 5 = R$ 4 000.'
      },
      {
        id: 'm137-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 137–139', tempo: 90,
        q: 'No caso da empresa acima (quatro salários de R$ 1 500 e um de R$ 14 000), por que a média de <strong>R$ 4 000</strong> engana sobre o salário típico?',
        alts: [
          'Porque a média aritmética nunca pode ser calculada em dinheiro.',
          'Porque a média simples sempre dá menor que o menor salário.',
          'Porque deveríamos dividir por 4 em vez de 5.',
          'Porque a média é muito sensível a valores extremos (outliers) como R$ 14 000.'
        ],
        correta: 3,
        res: 'Um único valor muito acima dos demais puxa a média para cima, afastando-a da realidade da maioria do grupo.'
      }
    ]
  };

  // =========================================================================
  // [72] 8ef-l07-mod-140-141 — Calculando média em uma tabela de frequência
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-140-141'] = {
    titulo: 'Calculando média em uma tabela de frequência',
    referencia: 'Livro 7 • Grupo 9 • Módulos 140 e 141',
    moduloAnterior: 'Tipos de média',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 137 a 139',
      titulo: 'O Essencial: Tipos de Média',
      mapaSvg: svgMapa(
        'Médias',
        'Simples e ponderada',
        'Mapa mental dos Módulos 137 a 139: Tipos de média',
        ['1. MÉDIA SIMPLES', '(x₁ + x₂ + ... + xₙ) / n', 'Todos os dados têm peso 1'],
        ['2. MÉDIA PONDERADA', 'Σ (xᵢ · pᵢ) / Σ pᵢ', 'Divide pela SOMA dos pesos'],
        ['3. LIMITES', 'min ≤ média ≤ max', 'Ponto de equilíbrio'],
        ['4. EXTREMOS', 'Outliers puxam a média', 'Distorcem o valor típico']
      ),
      pontos: [
        'Na <strong>média simples</strong>, somamos todos os dados e dividimos pela quantidade total <em>n</em>.',
        'Na <strong>média ponderada</strong>, dividimos sempre pela <strong>soma dos pesos</strong> (nunca só pelo nº de itens).',
        'A média fica sempre entre o <strong>menor e o maior</strong> valor, mas sofre influência de extremos.'
      ]
    },
    abertura: [
      {
        id: 'm140-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 30,
        q: 'Na média aritmética <strong>ponderada</strong>, dividimos a soma dos produtos <em>(valor × peso)</em> por:',
        alts: ['Número de valores diferentes', 'Soma dos pesos', 'Maior peso', 'Menor valor'],
        correta: 1,
        res: 'O denominador da média ponderada é sempre a soma dos pesos.'
      },
      {
        id: 'm140-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 30,
        q: 'Se todas as notas de um aluno estão entre <strong>5,0 e 9,0</strong>, sua média aritmética pode ser <strong>9,5</strong>?',
        alts: ['Sim, se usar peso 3.', 'Sim, em provas finais.', 'Não, pois a média fica entre o mínimo e o máximo.', 'Sim, se houver 10 provas.'],
        correta: 2,
        res: 'A média nunca ultrapassa o maior valor nem fica abaixo do menor valor do conjunto.'
      },
      {
        id: 'm140-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 30,
        q: 'Qual tipo de média atribui <strong>importâncias diferentes</strong> a cada nota ou medida?',
        alts: ['Média ponderada', 'Média simples', 'Frequência relativa', 'Amplitude'],
        correta: 0,
        res: 'A média ponderada usa pesos para diferenciar a importância de cada dado.'
      },
      {
        id: 'm140-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 30,
        q: 'O que acontece com a média de uma turma se um único aluno tiver uma nota muito fora do padrão (outlier)?',
        alts: ['Nada muda.', 'A média é sempre anulada.', 'A média vira zero.', 'A média é puxada na direção desse valor extremo.'],
        correta: 3,
        res: 'Valores muito altos puxam a média para cima; valores muito baixos puxam para baixo.'
      },
      {
        id: 'm140-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 30,
        q: 'A média aritmética simples de <strong>4, 6 e 11</strong> é:',
        alts: ['7', '6', '8', '10,5'],
        correta: 0,
        res: '(4 + 6 + 11) ÷ 3 = 21 ÷ 3 = 7.'
      },
      {
        id: 'm140-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 60,
        q: 'Calcule a média ponderada de <strong>6,0 (peso 1)</strong> e <strong>10,0 (peso 3)</strong>:',
        alts: ['8,0', '8,5', '9,0', '7,5'],
        correta: 2,
        res: '(6×1 + 10×3) ÷ (1+3) = 36 ÷ 4 = 9,0.'
      },
      {
        id: 'm140-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 60,
        q: 'As médias de dois bimestres foram <strong>7,0</strong> e <strong>8,5</strong> (mesmo peso). A média semestral é:',
        alts: ['7,5', '7,75', '8,0', '7,25'],
        correta: 1,
        res: '(7,0 + 8,5) ÷ 2 = 15,5 ÷ 2 = 7,75.'
      },
      {
        id: 'm140-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 137–139', tempo: 60,
        q: 'Se em uma lista de números todos forem aumentados em <strong>+2 pontos</strong>, o que acontece com a média?',
        alts: ['Multiplica por 2.', 'Permanece igual.', 'Aumenta em 2 pontos multiplicados por n.', 'Aumenta exatamente em +2 pontos.'],
        correta: 3,
        res: 'Somar uma constante k a todos os dados soma k à média aritmética.'
      }
    ],
    fechamento: [
      {
        id: 'm140-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 30,
        q: 'Em uma tabela de frequências, qual papel desempenha a <strong>frequência absoluta (fᵢ)</strong> no cálculo da média?',
        alts: ['Ela é o valor da média.', 'Ela funciona como o peso de cada valor xᵢ.', 'Ela substitui o valor xᵢ.', 'Ela é ignorada na conta.'],
        correta: 1,
        res: 'Como xᵢ se repete fᵢ vezes, a média na tabela é uma média ponderada pelas frequências!'
      },
      {
        id: 'm140-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 30,
        q: 'Qual <strong>erro clássico</strong> devemos evitar ao calcular a média de uma tabela de frequência com 4 linhas?',
        alts: [
          'Dividir pelo número de linhas (4) em vez da soma das frequências (Σfᵢ).',
          'Multiplicar xᵢ por fᵢ.',
          'Somar as frequências para achar o total N.',
          'Conferir se a média está entre o menor e o maior xᵢ.'
        ],
        correta: 0,
        res: 'Dividimos sempre pelo total de observações N = Σfᵢ, nunca pelo número de linhas!'
      },
      {
        id: 'm140-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 30,
        q: 'Qual coluna auxiliar agiliza e evita erros no cálculo da média diretamente de uma tabela?',
        alts: ['xᵢ ÷ fᵢ', 'fᵢ − xᵢ', 'xᵢ · fᵢ', 'xᵢ²'],
        correta: 2,
        res: 'A coluna produto xᵢ · fᵢ mostra o total de cada linha, pronto para somar e dividir por Σfᵢ.'
      },
      {
        id: 'm140-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 30,
        q: 'Na tabela de frequência de um campeonato, se o valor <strong>0 gols</strong> aparece em <strong>2 jogos</strong>, o produto xᵢ · fᵢ dessa linha é:',
        alts: ['2', '1', 'Não entra na conta da soma total de jogos.', '0 (mas o 2 entra na soma das frequências!).'],
        correta: 3,
        res: '0 × 2 = 0 no numerador, porém os 2 jogos entram obrigatoriamente no denominador Σfᵢ!'
      },
      {
        id: 'm140-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 30,
        q: 'Calcule a média de <strong>gols por partida</strong> usando a tabela abaixo:',
        svg: svgTabelaFreq('Gols marcados por partida', 'Gols (xᵢ)', 'Jogos (fᵢ)', [['0', '2'], ['1', '5'], ['2', '3']], 'Tabela de frequência de gols: 0 em 2 jogos, 1 em 5 jogos, 2 em 3 jogos'),
        alts: ['1,0 gol', '1,1 gol', '1,5 gol', '2,0 gols'],
        correta: 1,
        res: '(0×2 + 1×5 + 2×3) ÷ (2+5+3) = 11 ÷ 10 = 1,1 gol por jogo.'
      },
      {
        id: 'm140-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 30,
        q: 'Com base na tabela de <strong>notas de 20 alunos</strong>, qual é a média da turma?',
        svg: svgTabelaFreq('Notas da turma (N = 20)', 'Nota (xᵢ)', 'Alunos (fᵢ)', [['6', '4'], ['8', '10'], ['10', '6']], 'Tabela de notas: 6 por 4 alunos, 8 por 10 alunos, 10 por 6 alunos'),
        alts: ['8,2', '8,0', '7,8', '8,4'],
        correta: 0,
        res: '(6×4 + 8×10 + 10×6) ÷ 20 = (24 + 80 + 60) ÷ 20 = 164 ÷ 20 = 8,2.'
      },
      {
        id: 'm140-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 60,
        q: 'Numa pesquisa sobre número de irmãos: <strong>0 irmãos</strong> (5 alunos), <strong>1 irmão</strong> (10 alunos) e <strong>2 irmãos</strong> (5 alunos). A média é:',
        alts: ['0,5', '1,5', '1,0', '2,0'],
        correta: 2,
        res: '(0×5 + 1×10 + 2×5) ÷ (5+10+5) = 20 ÷ 20 = 1,0 irmão por aluno.'
      },
      {
        id: 'm140-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 60,
        q: 'Em uma turma de 20 estudantes: <strong>6 têm 12 anos</strong>, <strong>10 têm 13 anos</strong> e <strong>4 têm 14 anos</strong>. Qual é a idade média?',
        alts: ['13,0 anos', '13,1 anos', '12,8 anos', '12,9 anos'],
        correta: 3,
        res: '(12×6 + 13×10 + 14×4) ÷ 20 = (72 + 130 + 56) ÷ 20 = 258 ÷ 20 = 12,9 anos.'
      },
      {
        id: 'm140-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 60,
        q: 'Após calcular a média em uma tabela cujos valores <em>xᵢ</em> são <strong>2, 4 e 6</strong>, um aluno obteve <strong>7,5</strong>. O que isso garante?',
        alts: [
          'Houve erro de conta: a média nunca pode ser maior que 6.',
          'Está certo porque fᵢ era grande.',
          'A tabela tem mais de 3 linhas.',
          'A frequência de 6 deve ser negativa.'
        ],
        correta: 0,
        res: 'A média sempre pertence ao intervalo [menor xᵢ, maior xᵢ] = [2, 6]; obter 7,5 indica erro.'
      },
      {
        id: 'm140-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 60,
        q: 'Em uma tabela, <strong>Σ(xᵢ · fᵢ) = 150</strong> e <strong>Σfᵢ = 25</strong>. Qual é a média aritmética?',
        alts: ['5', '6,5', '6', '7,5'],
        correta: 2,
        res: 'M = 150 ÷ 25 = 6.'
      },
      {
        id: 'm140-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 90,
        q: 'Uma tabela registra: <strong>nota 5</strong> (2 alunos) e <strong>nota 8</strong> (<em>k</em> alunos). Se a média da turma é <strong>7,0</strong>, qual é o valor de <strong>k</strong>?',
        alts: ['2', '4', '3', '6'],
        correta: 1,
        res: '(10 + 8k) ÷ (2 + k) = 7 ⇒ 10 + 8k = 14 + 7k ⇒ k = 4 alunos.'
      },
      {
        id: 'm140-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 140–141', tempo: 90,
        q: 'Um aluno dividiu a soma <strong>0·2 + 1·5 + 2·3 = 11</strong> por <strong>3</strong> (número de linhas da tabela) e achou 3,67 gols/jogo. Qual é a melhor justificativa de que 3,67 está errado?',
        alts: [
          'Porque gols não podem ser decimais.',
          'Porque faltou multiplicar por 100%.',
          'Porque o denominador correto é 2 + 3 = 5.',
          'Porque o máximo da tabela é 2 gols/jogo; é impossível a média ser 3,67!'
        ],
        correta: 3,
        res: 'Além de violar o denominador correto (10 jogos), a média jamais pode superar o maior valor observado (2 gols).'
      }
    ]
  };

  // =========================================================================
  // [73] 8ef-l07-mod-142 — Moda e mediana
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-142'] = {
    titulo: 'Moda e mediana',
    referencia: 'Livro 7 • Grupo 9 • Módulo 142',
    moduloAnterior: 'Calculando média em uma tabela de frequência',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 140 e 141',
      titulo: 'O Essencial: Média em Tabela de Frequência',
      mapaSvg: svgMapa(
        'Média na Tabela',
        'Σ(xᵢ·fᵢ) / Σfᵢ',
        'Mapa mental dos Módulos 140 e 141: Média na tabela de frequência',
        ['1. FREQUÊNCIA = PESO', 'Cada xᵢ repete fᵢ vezes', 'É média ponderada!'],
        ['2. COLUNA AUXILIAR', 'Calcule xᵢ · fᵢ', 'Inclusive quando xᵢ = 0'],
        ['3. DENOMINADOR', 'Total N = Σ fᵢ', 'NUNCA nº de linhas!'],
        ['4. CONFERÊNCIA', 'min(xᵢ) ≤ M ≤ max(xᵢ)', 'Se sair, houve erro!']
      ),
      pontos: [
        'Na tabela de frequência, cada <strong>fᵢ</strong> atua como peso: <strong>M = Σ(xᵢ · fᵢ) / Σfᵢ</strong>.',
        'Divida sempre pela <strong>soma das frequências</strong> (total de dados), jamais pelo número de linhas.',
        'Linhas com <strong>xᵢ = 0</strong> têm produto 0, mas sua frequência <strong>entra na soma do denominador</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm142-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 30,
        q: 'Na fórmula da média em uma tabela de frequência, <strong>Σ fᵢ</strong> representa:',
        alts: ['O número de linhas da tabela.', 'O total de dados/observações (N).', 'O maior valor xᵢ.', 'A média aritmética.'],
        correta: 1,
        res: 'Σfᵢ é a soma de todas as frequências absolutas, ou seja, o total de elementos pesquisados.'
      },
      {
        id: 'm142-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 30,
        q: 'Por que <strong>não</strong> devemos dividir pelo número de linhas ao calcular a média numa tabela agrupada?',
        alts: [
          'Porque cada linha pode representar quantidades diferentes de dados (fᵢ).',
          'Porque linhas não podem ser contadas.',
          'Porque a tabela sempre tem 100 linhas.',
          'Porque a média deve ser sempre menor que zero.'
        ],
        correta: 0,
        res: 'Dividir pelo número de linhas ignora que os valores aparecem com frequências diferentes.'
      },
      {
        id: 'm142-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 30,
        q: 'Se uma linha da tabela mostra <strong>xᵢ = 0</strong> com frequência <strong>fᵢ = 4</strong>, o que acontece com o <strong>4</strong>?',
        alts: ['É apagado da tabela.', 'É somado no numerador.', 'Entra na soma do denominador (Σfᵢ).', 'Vira peso negativo.'],
        correta: 2,
        res: '0 × 4 = 0 no numerador, mas os 4 registros entram obrigatoriamente no total N.'
      },
      {
        id: 'm142-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 30,
        q: 'A coluna auxiliar mais prática para achar a média numa tabela é:',
        alts: ['xᵢ + fᵢ', 'xᵢ − fᵢ', 'fᵢ ÷ xᵢ', 'xᵢ · fᵢ'],
        correta: 3,
        res: 'Multiplicar cada valor por sua frequência dá o total parcial de cada linha.'
      },
      {
        id: 'm142-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 30,
        q: 'Em uma tabela com <strong>xᵢ = 1 (f = 4)</strong> e <strong>xᵢ = 3 (f = 6)</strong>, a média é:',
        alts: ['2,2', '2,0', '2,5', '1,8'],
        correta: 0,
        res: '(1×4 + 3×6) ÷ (4+6) = 22 ÷ 10 = 2,2.'
      },
      {
        id: 'm142-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 60,
        q: 'Uma tabela soma <strong>Σ(xᵢ·fᵢ) = 180</strong> e <strong>Σfᵢ = 30</strong>. Qual é a média?',
        alts: ['5', '7', '6', '8'],
        correta: 2,
        res: 'M = 180 ÷ 30 = 6.'
      },
      {
        id: 'm142-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 60,
        q: 'Se 5 jogos tiveram <strong>0 gols</strong> e 5 jogos tiveram <strong>2 gols</strong>, qual é a média de gols por jogo?',
        alts: ['2,0', '1,0', '0,5', '1,5'],
        correta: 1,
        res: '(0×5 + 2×5) ÷ (5+5) = 10 ÷ 10 = 1,0 gol/jogo.'
      },
      {
        id: 'm142-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 140–141', tempo: 60,
        q: 'Em uma tabela onde todos os valores <em>xᵢ</em> estão entre <strong>10 e 20</strong>, qual dos resultados abaixo é <strong>impossível</strong> para a média?',
        alts: ['10,0', '14,5', '19,9', '9,8'],
        correta: 3,
        res: 'A média não pode ser menor que o menor valor observado (10).'
      }
    ],
    fechamento: [
      {
        id: 'm142-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 30,
        q: 'Qual é o <strong>primeiro passo obrigatório</strong> para calcular a <strong>mediana (Mₑ)</strong> de uma lista de números?',
        alts: [
          'Somar todos os números.',
          'Ordenar os dados em ordem crescente ou decrescente (rol).',
          'Dividir pelo número de linhas.',
          'Eliminar os números repetidos.'
        ],
        correta: 1,
        res: 'Sem ordenar os dados em rol, o valor do meio não representa a mediana!'
      },
      {
        id: 'm142-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 30,
        q: 'Qual das três medidas centrais é a <strong>única</strong> que pode ser usada com variáveis <strong>qualitativas</strong> (ex.: cor mais votada)?',
        alts: ['Moda', 'Média simples', 'Média ponderada', 'Mediana'],
        correta: 0,
        res: 'A moda (valor mais frequente) não exige contas nem ordem numérica: vale para variáveis qualitativas!'
      },
      {
        id: 'm142-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 30,
        q: 'Quando o número de dados <strong>n</strong> é <strong>par</strong>, como calculamos a mediana no rol ordenado?',
        alts: [
          'Pegamos apenas o primeiro número.',
          'Multiplicamos os dois centrais.',
          'Calculamos a média dos dois termos centrais.',
          'A mediana não existe.'
        ],
        correta: 2,
        res: 'Com n par, há dois valores centrais; a mediana é a média aritmética deles.'
      },
      {
        id: 'm142-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 30,
        q: 'Um conjunto no qual <strong>nenhum</strong> valor se repete (todos têm frequência 1) é chamado de:',
        alts: ['Unimodal', 'Bimodal', 'Multimodal', 'Amodal'],
        correta: 3,
        res: 'Amodal significa sem moda (nenhum valor ocorre com frequência maior que os demais).'
      },
      {
        id: 'm142-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 30,
        q: 'Determine a <strong>moda</strong> e a <strong>mediana</strong> do conjunto abaixo:',
        svg: svgListaDados(['12', '4', '9', '4', '15', '7'], 'Lista bruta (n = 6 — ordene em rol!)', 'Lista com 6 números: 12, 4, 9, 4, 15 e 7'),
        alts: ['Moda = 4 e Mediana = 8', 'Moda = 4 e Mediana = 7', 'Moda = 9 e Mediana = 8', 'Moda = 4 e Mediana = 9'],
        correta: 0,
        res: 'Rol: 4, 4, 7, 9, 12, 15. Moda = 4 (aparece 2x). Mediana = (7 + 9) ÷ 2 = 8.'
      },
      {
        id: 'm142-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 30,
        q: 'Qual é a <strong>mediana</strong> da lista <strong>{10, 3, 7, 5, 11}</strong>?',
        alts: ['5', '7', '10', '6'],
        correta: 1,
        res: 'Rol: 3, 5, 7, 10, 11 (n = 5, ímpar). O termo central é o 3º: 7.'
      },
      {
        id: 'm142-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 60,
        q: 'Como é classificado o conjunto <strong>{2, 5, 5, 8, 8, 12}</strong> quanto à moda?',
        alts: ['Amodal', 'Unimodal', 'Bimodal (modas 5 e 8)', 'Sem mediana'],
        correta: 2,
        res: 'Tanto 5 quanto 8 aparecem duas vezes (maior frequência): conjunto bimodal.'
      },
      {
        id: 'm142-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 60,
        q: 'No conjunto <strong>{4, 5, 5, 6, 100}</strong>, qual afirmação é verdadeira sobre Média, Moda e Mediana?',
        alts: [
          'As três são iguais a 5.',
          'A mediana dispara para 50.',
          'A moda vira 100.',
          'Moda = 5, Mediana = 5, mas a Média dispara para 24.'
        ],
        correta: 3,
        res: 'O outlier 100 faz a média subir para (4+5+5+6+100)/5 = 24, enquanto moda e mediana ficam estáveis em 5!'
      },
      {
        id: 'm142-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 60,
        q: 'Se uma lista ordenada possui <strong>11 números</strong>, em qual posição está exatamente a <strong>mediana</strong>?',
        alts: ['6ª posição', '5ª posição', '5,5ª posição', '7ª posição'],
        correta: 0,
        res: 'Com n = 11 (ímpar): (11 + 1) ÷ 2 = 6ª posição (5 números antes e 5 depois).'
      },
      {
        id: 'm142-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 60,
        q: 'Por que a <strong>mediana</strong> não se distorce quando o maior número da lista cresce de 10 para 1 000?',
        alts: [
          'Porque a mediana descarta todos os números ímpares.',
          'Porque a mediana depende da posição central do rol, não do tamanho exato dos extremos.',
          'Porque a mediana é sempre igual à média.',
          'Porque números maiores que 100 não entram na conta.'
        ],
        correta: 1,
        res: 'A mediana olha apenas para quem ocupa o centro do rol ordenado.'
      },
      {
        id: 'm142-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 90,
        q: 'Na lista ordenada <strong>{2, 4, x, 10, 12}</strong>, sabe-se que a mediana é <strong>7</strong>. Se acrescentarmos o número <strong>20</strong> no final, qual passa a ser a nova mediana?',
        alts: ['7', '8', '8,5', '9'],
        correta: 2,
        res: 'Como a mediana inicial é 7, x = 7. A nova lista (n = 6) é {2, 4, 7, 10, 12, 20}. Nova mediana = (7 + 10) ÷ 2 = 8,5.'
      },
      {
        id: 'm142-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 142', tempo: 90,
        q: 'Um aluno afirmou: <em>“A mediana de {12, 4, 9, 4, 15} é 9 porque 9 está no meio da lista escrita.”</em> O erro do aluno foi:',
        alts: [
          'Não perceber que a lista tem número par de elementos.',
          'Não dividir 9 por 2.',
          'Não somar todos os números antes.',
          'Não ordenar os dados em rol antes de escolher o termo central (o rol é 4, 4, 9, 12, 15 — aqui 9 coincidiu por sorte!).'
        ],
        correta: 3,
        res: 'Mesmo quando coincide por acaso, o método sem rol é inválido e falha na maioria das listas (ex.: {15, 12, 4, 4, 9} daria 4 em vez de 9!).'
      }
    ]
  };

  // =========================================================================
  // [74] 8ef-l07-mod-143-144 — Problemas de Estatística
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-143-144'] = {
    titulo: 'Problemas de Estatística',
    referencia: 'Livro 7 • Grupo 9 • Módulos 143 e 144',
    moduloAnterior: 'Moda e mediana',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 142',
      titulo: 'O Essencial: Moda e Mediana',
      mapaSvg: svgMapa(
        'Moda & Mediana',
        'Outras medidas centrais',
        'Mapa mental do Módulo 142: Moda e mediana',
        ['1. MODA (Mₒ)', 'Valor mais frequente', 'Amodal, unimodal, bimodal'],
        ['2. QUALITATIVAS', 'Só a MODA serve', 'para categorias/palavras'],
        ['3. MEDIANA (Mₑ)', 'Ordene em ROL primeiro!', 'Ímpar: meio • Par: média dos 2'],
        ['4. OUTLIERS', 'Mediana é resistente', 'não dispara com extremos!']
      ),
      pontos: [
        'A <strong>moda</strong> é o valor mais frequente e a única medida aplicável a dados <strong>qualitativos</strong>.',
        'Para a <strong>mediana</strong>, ordene sempre em <strong>rol</strong>: ímpar → meio; par → média dos 2 centrais.',
        'A mediana permanece <strong>estável</strong> mesmo na presença de valores extremos (outliers).'
      ]
    },
    abertura: [
      {
        id: 'm143-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 30,
        q: 'Qual medida central corresponde ao valor que aparece com <strong>maior frequência</strong>?',
        alts: ['Mediana', 'Moda', 'Média simples', 'Amplitude'],
        correta: 1,
        res: 'A moda (Mₒ) é o dado de maior frequência no conjunto.'
      },
      {
        id: 'm143-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 30,
        q: 'Antes de identificar a <strong>mediana</strong> de um conjunto de dados, o que é obrigatório fazer?',
        alts: ['Ordenar os valores em rol.', 'Somar e dividir por 2.', 'Retirar o menor número.', 'Achar a moda primeiro.'],
        correta: 0,
        res: 'O rol (ordem crescente ou decrescente) é indispensável para localizar a posição central.'
      },
      {
        id: 'm143-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 30,
        q: 'Uma pesquisa sobre <strong>“time de futebol preferido”</strong> pode usar qual medida central?',
        alts: ['Média aritmética', 'Mediana', 'Moda', 'Média ponderada'],
        correta: 2,
        res: 'Por ser variável qualitativa, apenas a moda pode resumir o resultado mais frequente.'
      },
      {
        id: 'm143-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 30,
        q: 'O conjunto <strong>{1, 4, 7, 9, 13}</strong> é classificado como:',
        alts: ['Unimodal', 'Bimodal', 'Multimodal', 'Amodal'],
        correta: 3,
        res: 'Nenhum valor se repete, logo o conjunto não possui moda (amodal).'
      },
      {
        id: 'm143-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 30,
        q: 'Qual é a <strong>mediana</strong> do conjunto <strong>{8, 2, 14, 6}</strong>?',
        alts: ['7', '8', '6', '10'],
        correta: 0,
        res: 'Rol: 2, 6, 8, 14. Como n = 4 (par), Mₑ = (6 + 8) ÷ 2 = 7.'
      },
      {
        id: 'm143-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 60,
        q: 'Se uma lista tem um único salário milionário entre vários salários comuns, qual medida é mais resistente a essa distorção?',
        alts: ['Média simples', 'Mediana', 'Média ponderada', 'Soma total'],
        correta: 1,
        res: 'A mediana não se deixa arrastar por valores muito altos ou muito baixos.'
      },
      {
        id: 'm143-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 60,
        q: 'Em uma tabela com <strong>10 dados ordenados</strong>, a mediana é a média entre os termos de quais posições?',
        alts: ['4ª e 5ª posições', '6ª e 7ª posições', '5ª e 6ª posições', '1ª e 10ª posições'],
        correta: 2,
        res: 'Para n = 10: 4 antes, os dois centrais (5º e 6º) e 4 depois.'
      },
      {
        id: 'm143-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 142', tempo: 60,
        q: 'No conjunto <strong>{3, 7, 3, 9, 7, 1}</strong>, quais são as modas?',
        alts: ['Apenas 3', 'Apenas 7', 'Nenhuma (amodal)', '3 e 7 (bimodal)'],
        correta: 3,
        res: '3 e 7 aparecem duas vezes cada, tornando o conjunto bimodal.'
      }
    ],
    fechamento: [
      {
        id: 'm143-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 30,
        q: 'Nos problemas inversos de média, qual fórmula permite descobrir a <strong>soma total necessária</strong> para atingir determinada média em <em>n</em> provas?',
        alts: ['Soma = Média ÷ n', 'Soma = Média × n', 'Soma = Média + n', 'Soma = n ÷ Média'],
        correta: 1,
        res: 'Como Média = Soma ÷ n, isolando a soma obtemos Soma = Média × n.'
      },
      {
        id: 'm143-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 30,
        q: 'Quando o conjunto de dados possui <strong>valores extremos (outliers)</strong> muito discrepantes, qual medida retrata melhor a realidade típica?',
        alts: ['Mediana', 'Soma total', 'Maior valor', 'Amplitude'],
        correta: 0,
        res: 'Sem extremos, a média funciona bem; com extremos, a mediana representa melhor o grupo típico.'
      },
      {
        id: 'm143-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 30,
        q: 'Para ter média <strong>8,0 em 4 provas</strong>, quantos pontos no total o aluno precisa somar?',
        alts: ['12 pontos', '24 pontos', '40 pontos', '32 pontos'],
        correta: 3,
        res: 'Soma desejada = 8,0 × 4 = 32,0 pontos.'
      },
      {
        id: 'm143-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 30,
        q: 'Na leitura crítica de um gráfico de colunas publicado em uma notícia, o primeiro item visual a checar é:',
        alts: ['A cor das barras.', 'O nome da fonte usada no título.', 'Se há pelo menos 10 barras.', 'Se o eixo vertical começa no zero.'],
        correta: 3,
        res: 'Um eixo vertical truncado (que não parte do zero) pode exagerar artificialmente as diferenças.'
      },
      {
        id: 'm143-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 30,
        q: 'Lucas tirou <strong>7,0; 7,5 e 8,5</strong> nas 3 primeiras provas. Quanto precisa tirar na 4ª prova para fechar média exata <strong>8,0</strong>?',
        svg: svgListaDados(['7,0', '7,5', '8,5', '?'], 'Meta: média 8,0 nas 4 provas', 'Notas 7,0, 7,5, 8,5 e uma quarta nota desconhecida para média 8,0'),
        alts: ['8,5', '9,0', '9,5', '8,0'],
        correta: 1,
        res: 'Soma necessária = 8,0 × 4 = 32,0. Já somou 7,0 + 7,5 + 8,5 = 23,0. Falta: 32,0 − 23,0 = 9,0.'
      },
      {
        id: 'm143-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 30,
        q: 'A média de <strong>3 números</strong> é <strong>7,0</strong>. Se dois deles são <strong>6 e 8</strong>, qual é o terceiro?',
        alts: ['6', '8', '7', '9'],
        correta: 2,
        res: 'Soma = 3 × 7 = 21. Já temos 6 + 8 = 14. O 3º é 21 − 14 = 7.'
      },
      {
        id: 'm143-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 60,
        q: 'A média de <strong>5 números</strong> é <strong>12</strong>. Retirando-se o número <strong>20</strong>, qual passa a ser a média dos 4 restantes?',
        alts: ['10', '8', '11', '9'],
        correta: 0,
        res: 'Soma inicial = 5 × 12 = 60. Sem o 20: 60 − 20 = 40. Nova média = 40 ÷ 4 = 10.'
      },
      {
        id: 'm143-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 60,
        q: 'Um estudante somou <strong>26 pontos</strong> em 4 provas. Se tirar <strong>9,0</strong> na 5ª prova, qual será sua nova média?',
        alts: ['6,5', '7,0', '7,5', '6,8'],
        correta: 1,
        res: 'Nova soma = 26 + 9 = 35 em 5 provas ⇒ 35 ÷ 5 = 7,0.'
      },
      {
        id: 'm143-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 60,
        q: 'Um anúncio diz: <em>“Média dos preços da loja: R$ 90”</em>, mas 9 de cada 10 produtos custam R$ 20 e apenas 1 custa R$ 720. O que explica isso?',
        alts: [
          'A loja calculou a mediana em vez da média.',
          'A soma dos preços foi dividida por 2.',
          'O único produto caro (outlier) puxou a média para R$ 90.',
          'Trata-se de uma variável qualitativa.'
        ],
        correta: 2,
        res: '(9×20 + 720) ÷ 10 = 900 ÷ 10 = R$ 90; a mediana seria R$ 20, muito mais fiel.'
      },
      {
        id: 'm143-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 60,
        q: 'Em um grupo com dados <strong>homogêneos</strong> (sem valores extremos discrepantes), qual medida central costuma resumir bem o conjunto?',
        alts: ['Apenas o maior valor', 'Apenas o menor valor', 'Nenhuma medida serve', 'A média aritmética'],
        correta: 3,
        res: 'Sem outliers, a média aritmética equilibra todos os dados e representa bem o grupo.'
      },
      {
        id: 'm143-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 90,
        q: 'A média de idade de <strong>6 amigos</strong> é <strong>14 anos</strong>. Quando o professor de <strong>35 anos</strong> entra no grupo, qual passa a ser a idade média das 7 pessoas?',
        alts: ['17 anos', '16 anos', '18 anos', '15 anos'],
        correta: 0,
        res: 'Soma dos 6 amigos = 6 × 14 = 84. Com o professor: 84 + 35 = 119. Nova média = 119 ÷ 7 = 17 anos!'
      },
      {
        id: 'm143-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 143–144', tempo: 90,
        q: 'Com nota máxima <strong>10,0</strong> em cada prova, Ana somou <strong>18 pontos</strong> nas 3 primeiras provas. Ela consegue alcançar média final <strong>7,5</strong> após a 4ª prova?',
        alts: [
          'Sim, basta tirar 9,0.',
          'Sim, basta tirar 10,0.',
          'Não, pois precisaria tirar 12,0 na 4ª prova (impossível).',
          'Não, pois a soma já passa de 30.'
        ],
        correta: 2,
        res: 'Para média 7,5 em 4 provas: 7,5 × 4 = 30. Faltam 30 − 18 = 12 pontos, acima do máximo (10,0).'
      }
    ]
  };

  // =========================================================================
  // [75] 8ef-l08-mod-145-147 — Inequações do 1º grau (OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-145-147'] = {
    titulo: 'Inequações do 1º grau',
    referencia: 'Livro 8 • Grupo 10 • Módulos 145 a 147',
    moduloAnterior: '',
    fechamento: [
      {
        id: 'm145-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 30,
        q: 'Qual é a <strong>regra de ouro</strong> ao multiplicar ou dividir ambos os membros de uma inequação por um <strong>número negativo</strong>?',
        alts: [
          'Apagar o sinal negativo.',
          'Inverter obrigatoriamente o sentido da desigualdade.',
          'Trocar a desigualdade por um sinal de igual.',
          'Manter o sinal exatamente como estava.'
        ],
        correta: 1,
        res: 'Multiplicar ou dividir por número negativo inverte a ordem na reta numérica (< ↔ > e ≤ ↔ ≥).'
      },
      {
        id: 'm145-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 30,
        q: 'Na representação de uma inequação na reta numérica, usamos <strong>bolinha aberta (○)</strong> para os sinais:',
        alts: ['< e > (exclui o extremo)', '≤ e ≥ (inclui o extremo)', 'Apenas =', 'Todos os sinais'],
        correta: 0,
        res: 'Bolinha aberta (○) indica que o extremo NÃO faz parte da solução (< ou >).'
      },
      {
        id: 'm145-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 30,
        q: 'O símbolo <strong>≤</strong> significa “menor ou igual a”. Na reta numérica, seu extremo é marcado com:',
        alts: ['Bolinha aberta (○)', 'Seta para cima', 'Bolinha fechada (●)', 'X vermelho'],
        correta: 2,
        res: 'Os sinais ≤ e ≥ incluem o extremo, usando bolinha fechada (●).'
      },
      {
        id: 'm145-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 30,
        q: 'A principal diferença entre a solução de uma <strong>equação</strong> e a de uma <strong>inequação</strong> do 1º grau é que a inequação geralmente possui:',
        alts: [
          'Apenas um número exato.',
          'Nenhuma solução possível.',
          'Sempre o número zero.',
          'Um intervalo (infinitas soluções reais).'
        ],
        correta: 3,
        res: 'Desigualdades lineares determinam conjuntos inteiros de valores na reta real.'
      },
      {
        id: 'm145-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 30,
        q: 'Qual é a solução da inequação <strong>−2x &gt; 8</strong>?',
        svg: svgRetaInequacao('−4', 'esq', false, '−2x > 8  ⇒  dividindo por −2...', 'Reta numérica destacando x menor que menos 4 com bolinha aberta'),
        alts: ['x < −4', 'x > −4', 'x ≤ −4', 'x > 4'],
        correta: 0,
        res: 'Dividindo por −2, invertemos o sinal: x < 8 ÷ (−2) ⇒ x < −4.'
      },
      {
        id: 'm145-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 30,
        q: 'Qual número abaixo <strong>pertence</strong> ao conjunto solução de <strong>x ≥ −3</strong>?',
        alts: ['−5', '−4', '−3', '−10'],
        correta: 2,
        res: 'O sinal ≥ inclui o extremo: −3 ≥ −3 é verdadeiro!'
      },
      {
        id: 'm145-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 60,
        q: 'Resolva em ℝ a inequação <strong>5 − 3x ≤ 17</strong> e indique o <strong>menor número inteiro</strong> da solução:',
        svg: svgRetaInequacao('−4', 'dir', true, '5 − 3x ≤ 17', 'Reta numérica destacando x maior ou igual a menos 4 com bolinha fechada'),
        alts: ['−5', '−3', '4', '−4'],
        correta: 3,
        res: '−3x ≤ 12 → dividindo por −3 e invertendo: x ≥ −4. Como inclui −4, o menor inteiro é −4.'
      },
      {
        id: 'm145-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 60,
        q: 'Qual é o <strong>maior número inteiro</strong> que satisfaz <strong>3x − 7 &lt; 8</strong>?',
        alts: ['4', '5', '3', '6'],
        correta: 0,
        res: '3x < 15 ⇒ x < 5. Como 5 não entra (bolinha aberta), o maior inteiro é 4.'
      },
      {
        id: 'm145-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 60,
        q: 'A solução da inequação <strong>4 − x &gt; 10</strong> é:',
        alts: ['x > −6', 'x < −6', 'x < 6', 'x > 6'],
        correta: 1,
        res: '−x > 10 − 4 ⇒ −x > 6 ⇒ multiplicando por −1: x < −6.'
      },
      {
        id: 'm145-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 60,
        q: 'Resolvendo <strong>2(x − 3) ≥ 10</strong>, encontramos:',
        alts: ['x ≥ 2', 'x ≥ 5', 'x ≥ 8', 'x ≤ 8'],
        correta: 2,
        res: '2x − 6 ≥ 10 ⇒ 2x ≥ 16 ⇒ x ≥ 8.'
      },
      {
        id: 'm145-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 90,
        q: 'Qual é o conjunto solução de <strong>−5x + 1 ≥ 16</strong>?',
        alts: ['x ≥ −3', 'x ≤ −3', 'x ≤ 3', 'x < −3'],
        correta: 1,
        res: '−5x ≥ 15 ⇒ dividindo por −5 e invertendo: x ≤ −3.'
      },
      {
        id: 'm145-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 145–147', tempo: 90,
        q: 'Por que a desigualdade verdadeira <strong>2 &lt; 5</strong> muda para <strong>−2 &gt; −5</strong> ao multiplicarmos ambos os lados por <strong>−1</strong>?',
        alts: [
          'Apenas por convenção sem motivo geométrico.',
          'Porque 5 é número primo.',
          'Porque todo número negativo vira maior que qualquer positivo.',
          'Porque na reta numérica a reflexão pelo zero inverte a posição esquerda/direita.'
        ],
        correta: 3,
        res: 'Na reta, 2 está à esquerda de 5; ao refletir no zero, −2 fica à direita de −5, logo −2 > −5.'
      }
    ]
  };

  // =========================================================================
  // [76] 8ef-l08-mod-148-150 — Situações-problema envolvendo inequações do 1º grau
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-148-150'] = {
    titulo: 'Situações-problema envolvendo inequações do 1º grau',
    referencia: 'Livro 8 • Grupo 10 • Módulos 148 a 150',
    moduloAnterior: 'Inequações do 1º grau',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 145 a 147',
      titulo: 'O Essencial: Inequações do 1º Grau',
      mapaSvg: svgMapa(
        'Inequações',
        '1º grau na reta',
        'Mapa mental dos Módulos 145 a 147: Inequações do 1º grau',
        ['1. SINAIS', '<, >, ≤, ≥', 'Infinitas soluções reais'],
        ['2. REGRA DE OURO', '× ou ÷ por negativo', 'INVERTE o sinal!'],
        ['3. BOLINHA ABERTA', '< ou >  →  (○)', 'EXCLUI o extremo'],
        ['4. BOLINHA FECHADA', '≤ ou ≥  →  (●)', 'INCLUI o extremo']
      ),
      pontos: [
        'Ao multiplicar ou dividir por um <strong>número negativo</strong>, inverta o sinal da desigualdade.',
        'Use <strong>bolinha aberta (○)</strong> para <em>&lt;</em> e <em>&gt;</em>; use <strong>bolinha fechada (●)</strong> para <em>≤</em> e <em>≥</em>.',
        'Sempre confira testando um número dentro do intervalo encontrado na inequação original!'
      ]
    },
    abertura: [
      {
        id: 'm148-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 30,
        q: 'Ao dividir os dois lados de uma inequação por <strong>−4</strong>, o sinal <strong>≤</strong> passa a ser:',
        alts: ['<', '≥', '>', '≤'],
        correta: 1,
        res: 'Dividir por negativo inverte o sentido mantendo a igualdade: ≤ vira ≥.'
      },
      {
        id: 'm148-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 30,
        q: 'Qual sinal corresponde à <strong>bolinha fechada (●)</strong> na reta numérica?',
        alts: ['≤ ou ≥', 'Apenas <', 'Apenas >', 'Nenhum sinal'],
        correta: 0,
        res: 'Bolinha fechada inclui o extremo, representando ≤ ou ≥.'
      },
      {
        id: 'm148-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 30,
        q: 'Quando passamos um termo somando ou subtraindo para o outro lado (ex.: <strong>x + 5 &gt; 9</strong>), o sinal da desigualdade:',
        alts: ['Inverte sempre.', 'Vira igual.', 'Permanece o mesmo.', 'Some da expressão.'],
        correta: 2,
        res: 'Somar ou subtrair qualquer número mantém intacto o sentido da desigualdade.'
      },
      {
        id: 'm148-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 30,
        q: 'O número <strong>2</strong> faz parte da solução de <strong>x &lt; 2</strong>?',
        alts: ['Sim, sempre.', 'Sim, só em ℝ.', 'Depende do valor de a.', 'Não, pois a bolinha é aberta.'],
        correta: 3,
        res: 'x < 2 significa estritamente menor que 2; o próprio 2 fica excluído.'
      },
      {
        id: 'm148-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 30,
        q: 'A solução de <strong>−4x ≤ 20</strong> é:',
        alts: ['x ≥ −5', 'x ≤ −5', 'x ≥ 5', 'x ≤ 5'],
        correta: 0,
        res: 'Dividindo por −4 e invertendo o sinal: x ≥ 20 ÷ (−4) ⇒ x ≥ −5.'
      },
      {
        id: 'm148-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 60,
        q: 'Resolvendo <strong>x + 9 &gt; 14</strong>, qual é o <strong>menor número inteiro</strong> da solução?',
        alts: ['5', '4', '6', '7'],
        correta: 2,
        res: 'x > 5; como não inclui o 5, o menor inteiro é 6.'
      },
      {
        id: 'm148-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 60,
        q: 'Qual é a solução de <strong>3 − x ≥ 1</strong>?',
        alts: ['x ≥ 2', 'x ≤ 2', 'x ≤ −2', 'x ≥ −2'],
        correta: 1,
        res: '−x ≥ −2 ⇒ multiplicando por −1: x ≤ 2.'
      },
      {
        id: 'm148-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 145–147', tempo: 60,
        q: 'Testando <strong>x = −5</strong> na inequação <strong>−2x &gt; 8</strong>, obtemos <strong>+10 &gt; 8</strong>. Isso prova que:',
        alts: [
          '−5 não é solução.',
          'A inequação está errada.',
          'O sinal deveria ser =',
          '−5 pertence ao conjunto solução (x < −4).'
        ],
        correta: 3,
        res: 'A sentença verdadeira +10 > 8 confirma que −5 satisfaz a inequação.'
      }
    ],
    fechamento: [
      {
        id: 'm148-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 30,
        q: 'No dicionário das inequações, a expressão <strong>“no máximo 50”</strong> é traduzida matematicamente por:',
        alts: ['x < 50', 'x ≤ 50', 'x ≥ 50', 'x > 50'],
        correta: 1,
        res: '“No máximo” inclui o limite e proíbe passar dele: x ≤ 50.'
      },
      {
        id: 'm148-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 30,
        q: 'A expressão <strong>“pelo menos 18 anos”</strong> (ou “no mínimo 18”) corresponde a:',
        alts: ['x ≥ 18', 'x > 18', 'x ≤ 18', 'x < 18'],
        correta: 0,
        res: '“Pelo menos” significa 18 ou mais: x ≥ 18.'
      },
      {
        id: 'm148-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 30,
        q: 'Para uma loja ter <strong>lucro</strong> (saldo estritamente positivo), qual relação deve valer?',
        alts: ['Receita = Custo', 'Receita < Custo', 'Receita > Custo', 'Custo = 0'],
        correta: 2,
        res: 'Lucro positivo exige que o dinheiro que entra (Receita) supere o que sai (Custo).'
      },
      {
        id: 'm148-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 30,
        q: 'Se para ter lucro precisamos vender <strong>x &gt; 7,2 unidades</strong> inteiras, qual é o número <strong>mínimo</strong> de vendas?',
        alts: ['7 unidades', '6 unidades', '7,2 unidades', '8 unidades'],
        correta: 3,
        res: 'Com 7 unidades ainda não passa de 7,2; logo precisamos arredondar para cima: 8 unidades!'
      },
      {
        id: 'm148-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 30,
        q: 'Se um orçamento permite comprar <strong>x ≤ 14,8 itens</strong> inteiros, o <strong>máximo</strong> possível é:',
        alts: ['14 itens', '15 itens', '16 itens', '14,8 itens'],
        correta: 0,
        res: '15 itens estouram o orçamento; o máximo inteiro que cabe é 14.'
      },
      {
        id: 'm148-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 30,
        q: 'Um estacionamento cobra <strong>R$ 10 fixos + R$ 5 por hora</strong>. Com <strong>R$ 40</strong>, qual é o máximo de horas?',
        alts: ['5 horas', '7 horas', '6 horas', '8 horas'],
        correta: 2,
        res: '10 + 5x ≤ 40 ⇒ 5x ≤ 30 ⇒ x ≤ 6 horas.'
      },
      {
        id: 'm148-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 60,
        q: 'A partir de quantas entregas <strong>x</strong> o <strong>Plano A</strong> fica mais barato que o <strong>Plano B</strong>?',
        svg: svgPlanos('PLANO A', 'R$ 40 + R$ 2 · x', 'PLANO B', 'R$ 20 + R$ 4 · x', 'Comparação entre Plano A (40 + 2x) e Plano B (20 + 4x)'),
        alts: ['10 entregas', '11 entregas', '9 entregas', '12 entregas'],
        correta: 1,
        res: '40 + 2x < 20 + 4x ⇒ 20 < 2x ⇒ x > 10. Como x é inteiro, a partir de 11 entregas!'
      },
      {
        id: 'm148-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 60,
        q: 'Com orçamento máximo de <strong>R$ 100</strong>, taxa fixa de entrega de <strong>R$ 20</strong> e itens de <strong>R$ 12</strong> cada, qual é o máximo inteiro de itens?',
        alts: ['7 itens', '8 itens', '5 itens', '6 itens'],
        correta: 3,
        res: '20 + 12x ≤ 100 ⇒ 12x ≤ 80 ⇒ x ≤ 6,66... ⇒ máximo de 6 itens.'
      },
      {
        id: 'm148-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 60,
        q: 'Um artesão tem custo fixo de <strong>R$ 150</strong> e lucra <strong>R$ 20 por peça</strong> vendida. Quantas peças no mínimo deve vender para ter lucro positivo?',
        alts: ['8 peças', '7 peças', '6 peças', '9 peças'],
        correta: 0,
        res: '20x > 150 ⇒ x > 7,5 ⇒ pelo menos 8 peças.'
      },
      {
        id: 'm148-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 60,
        q: 'Na frase <em>“A altura do jogador é <strong>acima de 1,80 m</strong>”</em>, o sinal correto é:',
        alts: ['h ≥ 1,80', 'h ≤ 1,80', 'h > 1,80', 'h < 1,80'],
        correta: 2,
        res: '“Acima de” exclui exatamente 1,80 m: h > 1,80.'
      },
      {
        id: 'm148-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 90,
        q: 'Um elevador suporta <strong>no máximo 480 kg</strong>. Já há uma caixa de <strong>120 kg</strong> lá dentro. Quantas pessoas de <strong>75 kg</strong> ainda podem entrar?',
        alts: ['5 pessoas', '4 pessoas', '3 pessoas', '6 pessoas'],
        correta: 1,
        res: '120 + 75p ≤ 480 ⇒ 75p ≤ 360 ⇒ p ≤ 4,8 ⇒ máximo inteiro de 4 pessoas.'
      },
      {
        id: 'm148-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 148–150', tempo: 90,
        q: 'Em um problema de compra com orçamento, o cálculo deu <strong>x ≤ 6,9</strong>. Por que <strong>não</strong> podemos arredondar 6,9 para 7 como fazemos em notas?',
        alts: [
          'Porque 6,9 é número primo.',
          'Porque só existe arredondamento para cima em inequações.',
          'Porque em problemas reais o preço vira zero.',
          'Porque comprar 7 itens ultrapassaria o orçamento máximo permitido (viola x ≤ 6,9).'
        ],
        correta: 3,
        res: 'O arredondamento em inequações sempre respeita o sentido da restrição real!'
      }
    ]
  };

  // =========================================================================
  // [77] 8ef-l08-mod-151-153 — Sistema de inequações do 1º grau
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-151-153'] = {
    titulo: 'Sistema de inequações do 1º grau',
    referencia: 'Livro 8 • Grupo 10 • Módulos 151 a 153',
    moduloAnterior: 'Situações-problema envolvendo inequações do 1º grau',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 148 a 150',
      titulo: 'O Essencial: Problemas com Inequações',
      mapaSvg: svgMapa(
        'Problemas',
        'Do texto à desigualdade',
        'Mapa mental dos Módulos 148 a 150: Situações-problema com inequações',
        ['1. MÁXIMO / MÍNIMO', 'No máximo: ≤', 'Pelo menos: ≥'],
        ['2. ESTRITAS', 'Acima de: >', 'Abaixo de: <'],
        ['3. LUCRO', 'Receita > Custo', 'Comparar planos A e B'],
        ['4. ARREDONDAMENTO', 'x > 7,2 ⇒ mín. 8', 'x ≤ 6,9 ⇒ máx. 6']
      ),
      pontos: [
        'Traduza com rigor: <strong>no máximo (≤)</strong>, <strong>pelo menos (≥)</strong>, <strong>acima de (&gt;)</strong> e <strong>abaixo de (&lt;)</strong>.',
        'Em problemas de lucro, monte sempre <strong>Receita &gt; Custo</strong>.',
        'Respeite o contexto inteiro: <em>x &gt; 7,2</em> exige no mínimo <strong>8</strong>; <em>x ≤ 6,9</em> permite no máximo <strong>6</strong>.'
      ]
    },
    abertura: [
      {
        id: 'm151-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 30,
        q: 'Qual desigualdade traduz a frase <strong>“a mochila pesa no máximo 5 kg”</strong>?',
        alts: ['p ≤ 5', 'p < 5', 'p ≥ 5', 'p > 5'],
        correta: 0,
        res: '“No máximo” inclui o limite 5: p ≤ 5.'
      },
      {
        id: 'm151-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 30,
        q: 'Qual sinal traduz <strong>“é preciso tirar pelo menos 6,0”</strong>?',
        alts: ['n < 6', 'n ≥ 6', 'n > 6', 'n ≤ 6'],
        correta: 1,
        res: '“Pelo menos 6” equivale a 6 ou mais: n ≥ 6.'
      },
      {
        id: 'm151-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 30,
        q: 'Uma empresa só tem <strong>lucro</strong> quando:',
        alts: ['Receita = Custo', 'Custo > Receita', 'Receita > Custo', 'Receita ≤ 0'],
        correta: 2,
        res: 'Lucro positivo acontece quando a Receita supera o Custo.'
      },
      {
        id: 'm151-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 30,
        q: 'Se o número inteiro de caixas deve satisfazer <strong>x &gt; 4,1</strong>, qual é o menor valor possível?',
        alts: ['4', '3', '4,1', '5'],
        correta: 3,
        res: '4 não satisfaz x > 4,1; o primeiro inteiro válido é 5.'
      },
      {
        id: 'm151-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 30,
        q: 'Se cabem <strong>x ≤ 9,9 litros</strong> inteiros, o máximo inteiro é:',
        alts: ['9 litros', '10 litros', '8 litros', '11 litros'],
        correta: 0,
        res: '10 ultrapassa 9,9; o máximo inteiro é 9.'
      },
      {
        id: 'm151-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 60,
        q: 'Um aplicativo cobra <strong>R$ 6 fixos + R$ 3 por km</strong>. Com no máximo <strong>R$ 27</strong>, quantos km inteiros podem ser percorridos?',
        alts: ['6 km', '8 km', '7 km', '9 km'],
        correta: 2,
        res: '6 + 3x ≤ 27 ⇒ 3x ≤ 21 ⇒ x ≤ 7 km.'
      },
      {
        id: 'm151-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 60,
        q: 'Qual é o menor número inteiro que satisfaz <strong>2x − 1 &gt; 11</strong>?',
        alts: ['6', '7', '5', '8'],
        correta: 1,
        res: '2x > 12 ⇒ x > 6 ⇒ menor inteiro é 7.'
      },
      {
        id: 'm151-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 148–150', tempo: 60,
        q: 'Em um problema, a frase <em>“gastar menos de R$ 100”</em> usa qual desigualdade?',
        alts: ['g ≤ 100', 'g ≥ 100', 'g > 100', 'g < 100'],
        correta: 3,
        res: '“Menos de” exclui R$ 100 exato: g < 100.'
      }
    ],
    fechamento: [
      {
        id: 'm151-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 30,
        q: 'A solução final de um <strong>sistema de inequações</strong> na mesma variável é obtida fazendo qual operação entre S₁ e S₂?',
        alts: ['União (S₁ ∪ S₂)', 'Interseção (S₁ ∩ S₂)', 'Diferença (S₁ − S₂)', 'Soma (S₁ + S₂)'],
        correta: 1,
        res: 'x precisa atender TODAS as inequações ao mesmo tempo: S = S₁ ∩ S₂.'
      },
      {
        id: 'm151-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 30,
        q: 'Quando os intervalos S₁ e S₂ <strong>não se sobrepõem</strong> em nenhum ponto da reta, qual é o conjunto solução?',
        svg: svgSistemaReta('3', '7', false, false, 'S₁: x < 3   e   S₂: x > 7', true, 'Dois intervalos disjuntos na reta numérica formando conjunto vazio'),
        alts: ['Conjunto vazio (S = ∅)', 'Todos os reais (S = ℝ)', 'Apenas o zero', 'S₁ ∪ S₂'],
        correta: 0,
        res: 'Sem valores em comum, nenhuma solução atende simultaneamente ambas as inequações: S = ∅.'
      },
      {
        id: 'm151-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 30,
        q: 'Escrevendo juntas as condições <strong>x &gt; 2</strong> e <strong>x ≤ 7</strong>, obtemos a faixa:',
        alts: ['2 ≤ x < 7', '2 ≥ x > 7', '2 < x ≤ 7', '7 < x ≤ 2'],
        correta: 2,
        res: 'x está acima de 2 (aberto) e até 7 (fechado): 2 < x ≤ 7.'
      },
      {
        id: 'm151-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 30,
        q: 'Ao resolver uma <strong>inequação dupla</strong> do tipo <strong>3 &lt; 2x − 1 ≤ 9</strong>, devemos aplicar cada operação:',
        alts: ['Só no lado direito.', 'Só no meio.', 'Só no lado esquerdo.', 'Nos três blocos ao mesmo tempo.'],
        correta: 3,
        res: 'Somar 1 e dividir por 2 simultaneamente nos três blocos preserva as duas desigualdades.'
      },
      {
        id: 'm151-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 30,
        q: 'Quais números inteiros pertencem à interseção <strong>2 &lt; x ≤ 6</strong>?',
        svg: svgSistemaReta('2', '6', false, true, 'Interseção de { 2x − 4 > 0 ; x + 1 ≤ 7 }', false, 'Interseção na reta entre 2 aberto e 6 fechado'),
        alts: ['{3, 4, 5, 6}', '{2, 3, 4, 5, 6}', '{3, 4, 5}', '{2, 3, 4, 5}'],
        correta: 0,
        res: '2 está fora (aberto) e 6 está dentro (fechado): {3, 4, 5, 6}.'
      },
      {
        id: 'm151-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 30,
        q: 'Resolva a inequação dupla <strong>3 &lt; 2x − 1 ≤ 9</strong>:',
        alts: ['1 < x ≤ 4', '2 ≤ x < 5', '2 < x ≤ 5', '3 < x ≤ 5'],
        correta: 2,
        res: 'Somando 1: 4 < 2x ≤ 10. Dividindo por 2: 2 < x ≤ 5.'
      },
      {
        id: 'm151-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 60,
        q: 'Qual é o conjunto solução do sistema <strong>{ x − 5 &gt; 2 ; x + 3 &lt; 6 }</strong>?',
        alts: ['3 < x < 7', 'S = ∅ (vazio)', 'x > 7', 'x < 3'],
        correta: 1,
        res: 'Da 1ª: x > 7. Da 2ª: x < 3. Nenhum número é maior que 7 e menor que 3 ao mesmo tempo: S = ∅.'
      },
      {
        id: 'm151-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 60,
        q: 'Quantos <strong>números inteiros</strong> pertencem à solução de <strong>{ x ≥ −2 ; x &lt; 3 }</strong>?',
        alts: ['4 inteiros', '6 inteiros', '3 inteiros', '5 inteiros'],
        correta: 3,
        res: 'Inteiros: {−2, −1, 0, 1, 2} — exatamente 5 números inteiros.'
      },
      {
        id: 'm151-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 60,
        q: 'Resolvendo <strong>−1 ≤ 3x + 2 ≤ 11</strong>, encontramos:',
        alts: ['−1 ≤ x ≤ 3', '0 ≤ x ≤ 3', '−1 < x < 3', '1 ≤ x ≤ 4'],
        correta: 0,
        res: 'Subtraindo 2: −3 ≤ 3x ≤ 9. Dividindo por 3: −1 ≤ x ≤ 3.'
      },
      {
        id: 'm151-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 60,
        q: 'Quais são os inteiros que resolvem o sistema <strong>{ −x &gt; −4 ; 2x ≥ 2 }</strong>?',
        alts: ['{1, 2, 3, 4}', '{2, 3}', '{1, 2, 3}', '{0, 1, 2, 3}'],
        correta: 2,
        res: '−x > −4 ⇒ x < 4. E 2x ≥ 2 ⇒ x ≥ 1. Interseção: 1 ≤ x < 4 ⇒ {1, 2, 3}.'
      },
      {
        id: 'm151-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 90,
        q: 'Qual é o intervalo solução de <strong>{ x ≥ 4 ; x ≤ 4 }</strong>?',
        alts: ['S = ∅', 'S = {4} (apenas o 4)', 'S = ℝ', 'S = (4, +∞)'],
        correta: 1,
        res: 'O único número que é ao mesmo tempo maior ou igual a 4 e menor ou igual a 4 é o próprio 4!'
      },
      {
        id: 'm151-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 151–153', tempo: 90,
        q: 'Qual é a interseção entre os intervalos <strong>x &gt; 4</strong> e <strong>x &lt; 4</strong>?',
        alts: [
          'Apenas o número 4.',
          'Todos os números reais.',
          'Os inteiros 3 e 5.',
          'Conjunto vazio (∅), pois ambos excluem o 4.'
        ],
        correta: 3,
        res: 'Como nenhum lado inclui o 4 (bolinhas abertas), não há ponto em comum: S = ∅.'
      }
    ]
  };

  // =========================================================================
  // [78] 8ef-l08-mod-154-156 — Situações-problema envolvendo sistema de inequações
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l08-mod-154-156'] = {
    titulo: 'Situações-problema envolvendo sistema de inequações do 1º grau',
    referencia: 'Livro 8 • Grupo 10 • Módulos 154 a 156',
    moduloAnterior: 'Sistema de inequações do 1º grau',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 151 a 153',
      titulo: 'O Essencial: Sistema de Inequações',
      mapaSvg: svgMapa(
        'Sistemas',
        'S = S₁ ∩ S₂',
        'Mapa mental dos Módulos 151 a 153: Sistema de inequações do 1º grau',
        ['1. INTERSEÇÃO', 'S = S₁ ∩ S₂', 'Vale todas ao mesmo tempo'],
        ['2. RETA SOBREPOSTA', 'Pinte S₁, S₂ e a faixa', 'comum às duas!'],
        ['3. SEM ENCONTRO', 'Sem sobreposição:', 'S = ∅ (conjunto vazio)'],
        ['4. DUPLA', 'a < expr ≤ b', 'Opere nos 3 blocos juntos']
      ),
      pontos: [
        'Um sistema de inequações exige resolver cada desigualdade e tomar a <strong>interseção (S₁ ∩ S₂)</strong>.',
        'Se os intervalos não têm ponto em comum, a solução é <strong>vazia (S = ∅)</strong>.',
        'Na inequação dupla <em>a &lt; expr ≤ b</em>, faça cada operação nos <strong>três blocos</strong> simultaneamente.'
      ]
    },
    abertura: [
      {
        id: 'm154-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 30,
        q: 'Na resolução de um sistema de inequações, o símbolo <strong>∩</strong> significa:',
        alts: ['União', 'Interseção (elementos em comum)', 'Divisão', 'Conjunto vazio'],
        correta: 1,
        res: 'S₁ ∩ S₂ reúne apenas os valores que pertencem simultaneamente a S₁ e a S₂.'
      },
      {
        id: 'm154-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 30,
        q: 'Quando o sistema apresenta as condições <strong>x &gt; 5</strong> e <strong>x &lt; 2</strong>, a solução é:',
        alts: ['∅ (conjunto vazio)', '2 < x < 5', 'x = 3', 'ℝ'],
        correta: 0,
        res: 'Nenhum número é simultaneamente maior que 5 e menor que 2.'
      },
      {
        id: 'm154-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 30,
        q: 'Qual número inteiro pertence à interseção <strong>{ x ≥ 4 ; x ≤ 6 }</strong>?',
        alts: ['3', '7', '5', '8'],
        correta: 2,
        res: 'Os inteiros são {4, 5, 6}; apenas 5 aparece nas alternativas.'
      },
      {
        id: 'm154-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 30,
        q: 'A inequação dupla <strong>1 &lt; x − 2 &lt; 5</strong> equivale a qual intervalo?',
        alts: ['−1 < x < 3', '1 < x < 5', '2 < x < 7', '3 < x < 7'],
        correta: 3,
        res: 'Somando 2 nos três blocos: 1 + 2 < x < 5 + 2 ⇒ 3 < x < 7.'
      },
      {
        id: 'm154-a05', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 30,
        q: 'Quais inteiros satisfazem <strong>{ x &gt; −1 ; x ≤ 2 }</strong>?',
        alts: ['{0, 1, 2}', '{−1, 0, 1, 2}', '{0, 1}', '{1, 2}'],
        correta: 0,
        res: '−1 fica fora (aberto) e 2 fica dentro (fechado): {0, 1, 2}.'
      },
      {
        id: 'm154-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 60,
        q: 'Resolva <strong>4 ≤ 2x ≤ 10</strong>:',
        alts: ['1 ≤ x ≤ 5', '2 ≤ x ≤ 5', '2 < x < 5', '4 ≤ x ≤ 10'],
        correta: 1,
        res: 'Dividindo os três blocos por 2: 2 ≤ x ≤ 5.'
      },
      {
        id: 'm154-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 60,
        q: 'Qual é o maior inteiro que pertence ao sistema <strong>{ x ≥ 1 ; 2x &lt; 9 }</strong>?',
        alts: ['5', '3', '4', '9'],
        correta: 2,
        res: '2x < 9 ⇒ x < 4,5. Com x ≥ 1, temos 1 ≤ x < 4,5 ⇒ maior inteiro é 4.'
      },
      {
        id: 'm154-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior', origemLabel: 'Revisão Mód. 151–153', tempo: 60,
        q: 'Ao multiplicar os três blocos de <strong>−2 &lt; −x &lt; 5</strong> por <strong>−1</strong>, devemos:',
        alts: [
          'Manter os sinais intactos.',
          'Somar 1 em vez de inverter.',
          'Apagar o lado esquerdo.',
          'Inverter ambos os sinais (2 > x > −5, ou seja, −5 < x < 2).'
        ],
        correta: 3,
        res: 'Multiplicar por −1 inverte as duas desigualdades simultaneamente: −5 < x < 2.'
      }
    ],
    fechamento: [
      {
        id: 'm154-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 30,
        q: 'Em problemas de faixa segura, a expressão <strong>“de 18 °C até 24 °C (inclusive)”</strong> é escrita como:',
        alts: ['18 < T < 24', '18 ≤ T ≤ 24', 'T ≥ 24', 'T ≤ 18'],
        correta: 1,
        res: '“De ... até ... (inclusive)” inclui ambos os extremos: 18 ≤ T ≤ 24.'
      },
      {
        id: 'm154-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 30,
        q: 'Qual é a diferença de linguagem entre <strong>“entre 10 e 20”</strong> (estrito) e <strong>“de 10 até 20”</strong> (inclusivo)?',
        alts: [
          '“Entre” geralmente exclui os extremos (<); “de ... até ...” inclui (≤).',
          'Não existe diferença alguma.',
          '“Entre” só vale para números negativos.',
          '“De ... até ...” exclui os extremos.'
        ],
        correta: 0,
        res: 'Fique atento ao enunciado: estrito usa < (bolinha aberta) e inclusivo usa ≤ (bolinha fechada).'
      },
      {
        id: 'm154-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 30,
        q: 'Após encontrar a faixa permitida para <em>x</em> em um problema real, uma excelente checagem final é:',
        alts: [
          'Trocar x por zero sempre.',
          'Apagar uma das frases do enunciado.',
          'Testar um valor dentro da faixa nas duas frases do problema.',
          'Somar os extremos e dividir por 10.'
        ],
        correta: 2,
        res: 'Substituir um valor da faixa nas duas restrições confirma se o modelo está 100% correto.'
      },
      {
        id: 'm154-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 30,
        q: 'Qual sistema (inequação dupla) modela a frase: <em>“o perímetro de um quadrado de lado L fica de 24 cm até 40 cm (inclusive)”</em>?',
        alts: ['24 < 4L < 40', '24 ≤ L ≤ 40', '4L ≤ 24 ou 4L ≥ 40', '24 ≤ 4L ≤ 40'],
        correta: 3,
        res: 'O perímetro do quadrado é 4L; “de ... até ... (inclusive)” usa sinais ≤ nos dois lados: 24 ≤ 4L ≤ 40 (que dá 6 ≤ L ≤ 10).'
      },
      {
        id: 'm154-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 30,
        q: 'Um retângulo tem largura <strong>5 cm</strong> e comprimento <strong>x</strong>. Para o perímetro ficar de <strong>26 cm até 34 cm (inclusive)</strong>, qual é a faixa de <strong>x</strong>?',
        svg: svgRetanguloFaixa('5 cm', 'x = ?', '26 ≤ 2x + 10 ≤ 34', 'Retângulo de largura 5 cm e comprimento x com perímetro entre 26 e 34 cm'),
        alts: ['8 cm ≤ x ≤ 12 cm', '6 cm ≤ x ≤ 10 cm', '16 cm ≤ x ≤ 24 cm', '5 cm ≤ x ≤ 12 cm'],
        correta: 0,
        res: '26 ≤ 2x + 10 ≤ 34 ⇒ 16 ≤ 2x ≤ 24 ⇒ 8 cm ≤ x ≤ 12 cm.'
      },
      {
        id: 'm154-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 30,
        q: 'Se uma vacina exige armazenamento na faixa <strong>2 °C ≤ T ≤ 8 °C</strong>, qual temperatura <strong>estraga</strong> o lote?',
        alts: ['2 °C', '5 °C', '9 °C', '8 °C'],
        correta: 2,
        res: '9 °C ultrapassa o limite máximo de 8 °C permitido pela faixa segura.'
      },
      {
        id: 'm154-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 60,
        q: 'Um retângulo de largura <strong>4 cm</strong> e comprimento <strong>x</strong> deve ter perímetro de <strong>24 cm até 36 cm (inclusive)</strong>. Qual é a faixa de x?',
        svg: svgRetanguloFaixa('4 cm', 'x = ?', '24 ≤ 2x + 8 ≤ 36', 'Retângulo de largura 4 cm e comprimento x com perímetro de 24 a 36 cm'),
        alts: ['6 cm ≤ x ≤ 12 cm', '8 cm ≤ x ≤ 14 cm', '10 cm ≤ x ≤ 14 cm', '8 cm ≤ x ≤ 16 cm'],
        correta: 1,
        res: '24 ≤ 2x + 8 ≤ 36 ⇒ 16 ≤ 2x ≤ 28 ⇒ 8 cm ≤ x ≤ 14 cm.'
      },
      {
        id: 'm154-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 60,
        q: 'Uma caixa vazia pesa <strong>300 g</strong> e cada pote pesa <strong>200 g</strong>. Para o pacote pesar de <strong>900 g até 1 500 g (inclusive)</strong>, quantos potes podem ir dentro?',
        alts: ['2, 3, 4 ou 5 potes', '3, 4 ou 5 potes', '4, 5 ou 6 potes', '3, 4, 5 ou 6 potes'],
        correta: 3,
        res: '900 ≤ 300 + 200n ≤ 1 500 ⇒ 600 ≤ 200n ≤ 1 200 ⇒ 3 ≤ n ≤ 6.'
      },
      {
        id: 'm154-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 60,
        q: 'O <strong>dobro da idade</strong> de Rafa somado a <strong>4 anos</strong> fica de <strong>24 até 32 anos (inclusive)</strong>. Qual é a faixa da idade de Rafa?',
        alts: ['10 ≤ x ≤ 14', '12 ≤ x ≤ 16', '8 ≤ x ≤ 14', '10 < x < 14'],
        correta: 0,
        res: '24 ≤ 2x + 4 ≤ 32 ⇒ 20 ≤ 2x ≤ 28 ⇒ 10 ≤ x ≤ 14 anos.'
      },
      {
        id: 'm154-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 60,
        q: 'Em um problema, a 1ª restrição dá <strong>x ≥ 12</strong> e a 2ª dá <strong>x ≤ 8</strong>. O que isso significa na prática?',
        alts: [
          'Qualquer número serve.',
          'Basta escolher x = 10.',
          'Não existe valor real que atenda ambas as exigências (S = ∅).',
          'A resposta é x = 8 ou x = 12.'
        ],
        correta: 2,
        res: 'As duas restrições são contraditórias entre si; o sistema não possui solução.'
      },
      {
        id: 'm154-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 90,
        q: 'Uma corrida de táxi custa <strong>R$ 10 fixos + R$ 3 por km</strong>. Um cliente gastou <strong>mais de R$ 25 e no máximo R$ 40</strong>. Qual faixa representa a distância <strong>d</strong>?',
        alts: ['5 ≤ d ≤ 10', '5 < d ≤ 10', '5 < d < 10', '4 < d ≤ 10'],
        correta: 1,
        res: '25 < 10 + 3d ≤ 40 ⇒ 15 < 3d ≤ 30 ⇒ 5 < d ≤ 10 km.'
      },
      {
        id: 'm154-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao', origemLabel: 'Aplicação Mód. 154–156', tempo: 90,
        q: 'Em um terreno retangular com largura <strong>6 m</strong> e comprimento <strong>x m</strong> (maior que a largura), o perímetro é de <strong>no máximo 36 m</strong>. Qual é a faixa de <strong>x</strong>?',
        alts: ['0 < x ≤ 12', '6 ≤ x ≤ 12', '6 < x < 12', '6 < x ≤ 12'],
        correta: 3,
        res: '1ª restrição: x > 6. 2ª: 2x + 12 ≤ 36 ⇒ 2x ≤ 24 ⇒ x ≤ 12. Interseção: 6 < x ≤ 12 m.'
      }
    ]
  };
})();
