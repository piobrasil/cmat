/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 1 • O ser humano e o mundo
   Matemática — Cap. 5: MMC e MDC (Módulos 21–22, 23–24 e 25)
   Geometria  — Cap. 1: Simetria e movimento (Módulos 1, 2, 3, 4 e 5)
   Inclui Slide 1 de Revisão (mapa mental) para todos os módulos CONT.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  function wm(x, y) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---- Gerador de Plano Cartesiano (escala 1:1 para não distorcer figuras!) ----
  function planoCartesiano(cfg) {
    var W = 420;
    var H = cfg.H || 226;
    var rx = cfg.rx || 6;
    var ry = cfg.ry || 5;
    var step = cfg.step || 18;
    var tickStep = cfg.tickStep || (rx >= 6 ? 2 : 1);
    var cx = 210;
    var cy = cfg.cy || 110;
    var x0 = cx - rx * step;
    var x1 = cx + rx * step;
    var y0 = cy - ry * step;
    var y1 = cy + ry * step;

    function px(x) { return +(cx + x * step).toFixed(1); }
    function py(y) { return +(cy - y * step).toFixed(1); }

    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(cfg.aria || 'Plano cartesiano') + '">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';

    // Malha quadriculada fina
    s += '<g stroke="#e2e8f0" stroke-width="0.9">';
    var i;
    for (i = -rx; i <= rx; i++) {
      if (i === 0) continue;
      s += '<line x1="' + px(i) + '" y1="' + y0 + '" x2="' + px(i) + '" y2="' + y1 + '"/>';
    }
    for (i = -ry; i <= ry; i++) {
      if (i === 0) continue;
      s += '<line x1="' + x0 + '" y1="' + py(i) + '" x2="' + x1 + '" y2="' + py(i) + '"/>';
    }
    s += '</g>';

    // Rótulos sutis de quadrantes (opcional)
    if (cfg.showQuads) {
      s += '<g font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="800" fill="#94a3b8" text-anchor="middle">';
      s += '<text x="' + (cx + rx * step * 0.56) + '" y="' + (cy - ry * step * 0.62) + '">1º Q</text>';
      s += '<text x="' + (cx - rx * step * 0.56) + '" y="' + (cy - ry * step * 0.62) + '">2º Q</text>';
      s += '<text x="' + (cx - rx * step * 0.56) + '" y="' + (cy + ry * step * 0.72) + '">3º Q</text>';
      s += '<text x="' + (cx + rx * step * 0.56) + '" y="' + (cy + ry * step * 0.72) + '">4º Q</text>';
      s += '</g>';
    }

    // Eixos Ox e Oy com setas
    s += '<line x1="' + (x0 - 8) + '" y1="' + cy + '" x2="' + (x1 + 10) + '" y2="' + cy + '" stroke="#0f172a" stroke-width="2"/>';
    s += '<polygon points="' + (x1 + 15) + ',' + cy + ' ' + (x1 + 6) + ',' + (cy - 4.5) + ' ' + (x1 + 6) + ',' + (cy + 4.5) + '" fill="#0f172a"/>';
    s += '<line x1="' + cx + '" y1="' + (y1 + 8) + '" x2="' + cx + '" y2="' + (y0 - 10) + '" stroke="#0f172a" stroke-width="2"/>';
    s += '<polygon points="' + cx + ',' + (y0 - 15) + ' ' + (cx - 4.5) + ',' + (y0 - 6) + ' ' + (cx + 4.5) + ',' + (y0 - 6) + '" fill="#0f172a"/>';

    // Rótulos x, y e 0
    s += '<text x="' + (x1 + 21) + '" y="' + (cy + 4) + '" font-family="Georgia,serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">x</text>';
    s += '<text x="' + (cx + 10) + '" y="' + (y0 - 8) + '" font-family="Georgia,serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">y</text>';
    s += '<text x="' + (cx - 6) + '" y="' + (cy + 13) + '" text-anchor="end" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="700" fill="#475569">0</text>';

    // Ticks e rótulos numéricos
    s += '<g stroke="#334155" stroke-width="1.2" font-family="-apple-system,Segoe UI,sans-serif" font-size="9.5" font-weight="700" fill="#475569">';
    for (i = -rx; i <= rx; i++) {
      if (i === 0) continue;
      if (Math.abs(i) % tickStep === 0 && Math.abs(i) < rx + 0.1) {
        s += '<line x1="' + px(i) + '" y1="' + (cy - 3) + '" x2="' + px(i) + '" y2="' + (cy + 3) + '"/>';
        s += '<text x="' + px(i) + '" y="' + (cy + 13) + '" text-anchor="middle" stroke="none">' + (i < 0 ? '−' + Math.abs(i) : i) + '</text>';
      }
    }
    for (i = -ry; i <= ry; i++) {
      if (i === 0) continue;
      if (Math.abs(i) % tickStep === 0 && Math.abs(i) < ry + 0.1) {
        s += '<line x1="' + (cx - 3) + '" y1="' + py(i) + '" x2="' + (cx + 3) + '" y2="' + py(i) + '"/>';
        s += '<text x="' + (cx - 7) + '" y="' + (py(i) + 3.2) + '" text-anchor="end" stroke="none">' + (i < 0 ? '−' + Math.abs(i) : i) + '</text>';
      }
    }
    s += '</g>';

    // Linhas auxiliares / projeções
    if (cfg.lines) {
      cfg.lines.forEach(function (ln) {
        s += '<line x1="' + px(ln.x1) + '" y1="' + py(ln.y1) + '" x2="' + px(ln.x2) + '" y2="' + py(ln.y2) + '" stroke="' + (ln.stroke || '#64748b') + '" stroke-width="' + (ln.sw || 1.5) + '"' + (ln.dash ? ' stroke-dasharray="' + ln.dash + '"' : '') + '/>';
      });
    }

    // Polígonos
    if (cfg.polys) {
      cfg.polys.forEach(function (pl) {
        var pts = pl.pts.map(function (p) { return px(p[0]) + ',' + py(p[1]); }).join(' ');
        s += '<polygon points="' + pts + '" fill="' + (pl.fill || '#3b82f6') + '" fill-opacity="' + (pl.fo !== undefined ? pl.fo : 0.22) + '" stroke="' + (pl.stroke || '#1d4ed8') + '" stroke-width="' + (pl.sw || 2) + '"' + (pl.dash ? ' stroke-dasharray="' + pl.dash + '"' : '') + ' stroke-linejoin="round"/>';
        if (pl.label) {
          s += '<text x="' + px(pl.lx) + '" y="' + py(pl.ly) + '" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="' + (pl.lfs || 10.5) + '" font-weight="800" fill="' + (pl.stroke || '#1d4ed8') + '">' + esc(pl.label) + '</text>';
        }
      });
    }

    // Pontos
    if (cfg.pts) {
      cfg.pts.forEach(function (pt) {
        var X = px(pt.x);
        var Y = py(pt.y);
        s += '<circle cx="' + X + '" cy="' + Y + '" r="' + (pt.r || 4.8) + '" fill="' + (pt.color || '#2563eb') + '" stroke="#ffffff" stroke-width="1.6"/>';
        if (pt.label) {
          s += '<text x="' + (X + (pt.dx || 0)) + '" y="' + (Y + (pt.dy || -8)) + '" text-anchor="' + (pt.anchor || 'middle') + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="' + (pt.color || '#1d4ed8') + '">' + esc(pt.label) + '</text>';
        }
      });
    }

    // Nota lateral opcional (sem invadir o plano)
    if (cfg.badge) {
      s += '<rect x="10" y="10" width="' + (cfg.bw || 82) + '" height="22" rx="6" fill="' + (cfg.bbg || '#eff6ff') + '" stroke="' + (cfg.bbd || '#93c5fd') + '"/>';
      s += '<text x="' + (10 + (cfg.bw || 82) / 2) + '" y="24.5" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="' + (cfg.bfg || '#1e3a8a') + '">' + esc(cfg.badge) + '</text>';
    }

    s += wm(W - 8, H - 7);
    s += '</svg>';
    return s;
  }

  // ---- Gerador de Mapa Mental (Slide 1 de Revisão — 860×278) ----
  function mapaMental(cfg) {
    var c = cfg.accent || '#2563eb';
    var cs = cfg.accentSoft || '#dbeafe';
    var ct = cfg.accentDark || '#1e3a8a';
    var b = cfg.ramos;
    var s = '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(cfg.aria || cfg.centro1) + '">';
    s += '<rect x="0" y="0" width="860" height="278" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>';

    // Conectores curvos do centro para os 4 ramos
    s += '<g fill="none" stroke-width="2.8" stroke-linecap="round">';
    s += '<path d="M 332 122 C 304 122, 304 72, 278 72" stroke="' + b[0].cor + '" opacity="0.85"/>';
    s += '<path d="M 528 122 C 556 122, 556 72, 582 72" stroke="' + b[1].cor + '" opacity="0.85"/>';
    s += '<path d="M 332 156 C 304 156, 304 202, 278 202" stroke="' + b[2].cor + '" opacity="0.85"/>';
    s += '<path d="M 528 156 C 556 156, 556 202, 582 202" stroke="' + b[3].cor + '" opacity="0.85"/>';
    s += '</g>';

    // 4 cartões de ramos
    var pos = [
      { x: 24, y: 26, w: 254, h: 92 },
      { x: 582, y: 26, w: 254, h: 92 },
      { x: 24, y: 156, w: 254, h: 92 },
      { x: 582, y: 156, w: 254, h: 92 }
    ];
    for (var i = 0; i < 4; i++) {
      var p = pos[i];
      var r = b[i];
      s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="12" fill="#ffffff" stroke="' + r.cor + '" stroke-width="2"/>';
      s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="28" rx="10" fill="' + r.fundo + '"/>';
      s += '<rect x="' + p.x + '" y="' + (p.y + 18) + '" width="' + p.w + '" height="10" fill="' + r.fundo + '"/>';
      s += '<text x="' + (p.x + 14) + '" y="' + (p.y + 19) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="800" fill="' + r.corEsc + '">' + esc(r.titulo) + '</text>';
      s += '<text x="' + (p.x + 14) + '" y="' + (p.y + 52) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.8" font-weight="600" fill="#1e293b">' + esc(r.l1) + '</text>';
      s += '<text x="' + (p.x + 14) + '" y="' + (p.y + 73) + '" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="500" fill="#475569">' + esc(r.l2) + '</text>';
    }

    // Nó central
    s += '<rect x="330" y="96" width="200" height="86" rx="16" fill="' + c + '" stroke="' + ct + '" stroke-width="2.5"/>';
    s += '<rect x="338" y="104" width="184" height="70" rx="11" fill="none" stroke="' + cs + '" stroke-width="1.2" opacity="0.55"/>';
    s += '<text x="430" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="15" font-weight="900" fill="#ffffff">' + esc(cfg.centro1) + '</text>';
    s += '<text x="430" y="153" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="700" fill="' + cs + '">' + esc(cfg.centro2) + '</text>';

    // Marca d'água obrigatória
    s += wm(846, 268);
    s += '</svg>';
    return s;
  }

  // ---- SVGs dedicados de Matemática (MMC e MDC) ----
  var SVG_DECOMP_MMC_12_18 =
    '<svg viewBox="0 0 420 156" width="420" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição simultânea de 12 e 18">' +
      '<rect x="0" y="0" width="420" height="156" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="112" y="14" width="196" height="126" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="226" y1="24" x2="226" y2="128" stroke="#0f172a" stroke-width="2"/>' +
      '<g font-family="ui-monospace,monospace" font-size="15" font-weight="800" fill="#0f172a">' +
        '<text x="212" y="42" text-anchor="end">12, 18</text><text x="242" y="42" fill="#2563eb">2</text>' +
        '<text x="212" y="64" text-anchor="end">6, 9</text><text x="242" y="64" fill="#2563eb">2</text>' +
        '<text x="212" y="86" text-anchor="end">3, 9</text><text x="242" y="86" fill="#2563eb">3</text>' +
        '<text x="212" y="108" text-anchor="end">1, 3</text><text x="242" y="108" fill="#2563eb">3</text>' +
        '<text x="212" y="128" text-anchor="end" fill="#16a34a">1, 1</text>' +
      '</g>' +
      wm(412, 149) +
    '</svg>';

  var SVG_DECOMP_OCULTA =
    '<svg viewBox="0 0 420 148" width="420" height="148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição simultânea de 6 e 15 com um fator primo oculto">' +
      '<rect x="0" y="0" width="420" height="148" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="112" y="14" width="196" height="118" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="226" y1="24" x2="226" y2="120" stroke="#0f172a" stroke-width="2"/>' +
      '<g font-family="ui-monospace,monospace" font-size="15.5" font-weight="800" fill="#0f172a">' +
        '<text x="212" y="44" text-anchor="end">6, 15</text><text x="244" y="44" fill="#2563eb">2</text>' +
        '<text x="212" y="69" text-anchor="end">3, 15</text>' +
        '<rect x="237" y="52" width="26" height="22" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>' +
        '<text x="250" y="69" text-anchor="middle" fill="#b45309">?</text>' +
        '<text x="212" y="95" text-anchor="end">1, 5</text><text x="244" y="95" fill="#2563eb">5</text>' +
        '<text x="212" y="118" text-anchor="end" fill="#16a34a">1, 1</text>' +
      '</g>' +
      wm(412, 141) +
    '</svg>';

  var SVG_CICLOS_FAROL =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Linhas do tempo dos sinais A (a cada 4 s) e B (a cada 6 s)">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="22" y="46" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">Sinal A (4s)</text>' +
      '<line x1="98" y1="42" x2="386" y2="42" stroke="#cbd5e1" stroke-width="2"/>' +
      '<text x="22" y="88" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#7c3aed">Sinal B (6s)</text>' +
      '<line x1="98" y1="84" x2="386" y2="84" stroke="#cbd5e1" stroke-width="2"/>' +
      // escala: 0s=104, cada 1s=22px (até 12s=368)
      '<g font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#475569">' +
        '<line x1="104" y1="30" x2="104" y2="102" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="368" y1="30" x2="368" y2="102" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<circle cx="104" cy="42" r="5" fill="#2563eb"/><circle cx="192" cy="42" r="5" fill="#2563eb"/><circle cx="280" cy="42" r="5" fill="#2563eb"/><circle cx="368" cy="42" r="6" fill="#16a34a"/>' +
        '<circle cx="104" cy="84" r="5" fill="#7c3aed"/><circle cx="236" cy="84" r="5" fill="#7c3aed"/><circle cx="368" cy="84" r="6" fill="#16a34a"/>' +
        '<text x="104" y="116">0s</text><text x="192" y="116">4s</text><text x="236" y="116">6s</text><text x="280" y="116">8s</text><text x="368" y="116" fill="#15803d">?</text>' +
      '</g>' +
      wm(412, 137) +
    '</svg>';

  var SVG_MDC_DECOMP_18_24 =
    '<svg viewBox="0 0 420 176" width="420" height="176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição simultânea de 18 e 24 destacando divisores comuns">' +
      '<rect x="0" y="0" width="420" height="176" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="82" y="14" width="256" height="146" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="202" y1="24" x2="202" y2="148" stroke="#0f172a" stroke-width="2"/>' +
      '<g font-family="ui-monospace,monospace" font-size="14.5" font-weight="800" fill="#0f172a">' +
        '<text x="188" y="42" text-anchor="end">18, 24</text><text x="218" y="42" fill="#16a34a">2 ★</text><text x="266" y="42" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" fill="#15803d">divide os 2</text>' +
        '<text x="188" y="64" text-anchor="end">9, 12</text><text x="218" y="64" fill="#64748b">2</text>' +
        '<text x="188" y="86" text-anchor="end">9, 6</text><text x="218" y="86" fill="#64748b">2</text>' +
        '<text x="188" y="108" text-anchor="end">9, 3</text><text x="218" y="108" fill="#16a34a">3 ★</text><text x="266" y="108" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" fill="#15803d">divide os 2</text>' +
        '<text x="188" y="130" text-anchor="end">3, 1</text><text x="218" y="130" fill="#64748b">3</text>' +
        '<text x="188" y="150" text-anchor="end" fill="#475569">1, 1</text>' +
      '</g>' +
      wm(412, 169) +
    '</svg>';

  var SVG_FITAS_MDC =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Duas fitas: uma de 18 cm e outra de 24 cm a serem cortadas em pedaços iguais">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="36" y="34" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1e40af">Fita azul — 18 cm</text>' +
      '<rect x="36" y="42" width="216" height="24" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>' +
      '<line x1="108" y1="42" x2="108" y2="66" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="42" x2="180" y2="66" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<text x="36" y="88" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#9a3412">Fita laranja — 24 cm</text>' +
      '<rect x="36" y="96" width="288" height="24" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>' +
      '<line x1="108" y1="96" x2="108" y2="120" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="180" y1="96" x2="180" y2="120" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="252" y1="96" x2="252" y2="120" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<text x="356" y="84" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#334155">Maior corte</text>' +
      '<text x="356" y="99" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#dc2626">sem sobra!</text>' +
      wm(412, 137) +
    '</svg>';

  var SVG_DECOMP_MMC_10_15 =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição simultânea de 10 e 15">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="112" y="14" width="196" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="226" y1="24" x2="226" y2="116" stroke="#0f172a" stroke-width="2"/>' +
      '<g font-family="ui-monospace,monospace" font-size="15" font-weight="800" fill="#0f172a">' +
        '<text x="212" y="42" text-anchor="end">10, 15</text><text x="244" y="42" fill="#2563eb">2</text>' +
        '<text x="212" y="66" text-anchor="end">5, 15</text><text x="244" y="66" fill="#2563eb">3</text>' +
        '<text x="212" y="90" text-anchor="end">5, 5</text><text x="244" y="90" fill="#2563eb">5</text>' +
        '<text x="212" y="112" text-anchor="end" fill="#16a34a">1, 1</text>' +
      '</g>' +
      wm(412, 137) +
    '</svg>';

  // ---- SVGs dedicados de Geometria (Eixos de simetria) ----
  var SVG_EIXOS_QUADRADO_RETANGULO =
    '<svg viewBox="0 0 420 154" width="420" height="154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Retângulo com duas linhas tracejadas nos meios dos lados e uma diagonal pontilhada">' +
      '<rect x="0" y="0" width="420" height="154" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<rect x="108" y="34" width="204" height="86" fill="#dbeafe" fill-opacity="0.5" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<line x1="210" y1="18" x2="210" y2="136" stroke="#16a34a" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<line x1="90" y1="77" x2="330" y2="77" stroke="#16a34a" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<line x1="98" y1="29" x2="322" y2="125" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 4"/>' +
      '<text x="210" y="15" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#15803d">eixo r</text>' +
      '<text x="348" y="80" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#15803d">eixo s</text>' +
      '<text x="336" y="130" text-anchor="start" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" font-weight="800" fill="#dc2626">diagonal d</text>' +
      wm(412, 147) +
    '</svg>';

  var SVG_EIXOS_TRI_EQUILATERO =
    '<svg viewBox="0 0 420 156" width="420" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triângulo equilátero com três eixos de simetria">' +
      '<rect x="0" y="0" width="420" height="156" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<polygon points="210,24 148,131 272,131" fill="#ede9fe" fill-opacity="0.7" stroke="#6d28d9" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<line x1="210" y1="12" x2="210" y2="142" stroke="#dc2626" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<line x1="138" y1="137" x2="255" y2="69" stroke="#dc2626" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<line x1="282" y1="137" x2="165" y2="69" stroke="#dc2626" stroke-width="1.9" stroke-dasharray="5 4"/>' +
      '<circle cx="210" cy="95" r="3.5" fill="#dc2626"/>' +
      wm(412, 149) +
    '</svg>';

  var SVG_EIXOS_COMPARACAO =
    '<svg viewBox="0 0 420 150" width="420" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Três figuras: I trapézio isósceles, II paralelogramo comum, III quadrado">' +
      '<rect x="0" y="0" width="420" height="150" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // I - Trapézio isósceles
      '<polygon points="56,42 104,42 122,102 38,102" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
      '<line x1="80" y1="30" x2="80" y2="114" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<text x="80" y="130" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e293b">I. Trap. isósceles</text>' +
      // II - Paralelogramo comum
      '<polygon points="184,42 254,42 236,102 166,102" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
      '<text x="210" y="130" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e293b">II. Paralelogramo</text>' +
      // III - Quadrado
      '<rect x="306" y="40" width="64" height="64" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
      '<line x1="338" y1="28" x2="338" y2="114" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<line x1="294" y1="72" x2="382" y2="72" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<line x1="298" y1="32" x2="378" y2="112" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<line x1="378" y1="32" x2="298" y2="112" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<text x="338" y="130" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e293b">III. Quadrado</text>' +
      wm(412, 143) +
    '</svg>';

  var SVG_EIXOS_HEXAGONO =
    '<svg viewBox="0 0 420 156" width="420" height="156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hexágono regular com alguns eixos tracejados">' +
      '<rect x="0" y="0" width="420" height="156" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<polygon points="268,78 239,128 181,128 152,78 181,28 239,28" fill="#ccfbf1" fill-opacity="0.7" stroke="#0f766e" stroke-width="2.4"/>' +
      '<line x1="142" y1="78" x2="278" y2="78" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="176" y1="19" x2="244" y2="137" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="244" y1="19" x2="176" y2="137" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="210" y1="18" x2="210" y2="138" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="158" y1="48" x2="262" y2="108" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="262" y1="48" x2="158" y2="108" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="210" cy="78" r="3.5" fill="#0f766e"/>' +
      wm(412, 149) +
    '</svg>';

  var SVG_REFLEXAO_PONTO_RETA =
    '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ponto A e seu simétrico A linha refletido em uma reta r a 4 cm de distância">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<line x1="210" y1="18" x2="210" y2="128" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 4"/>' +
      '<text x="210" y="15" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#dc2626">eixo r</text>' +
      '<line x1="108" y1="74" x2="312" y2="74" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<rect x="210" y="64" width="10" height="10" fill="none" stroke="#475569" stroke-width="1.4"/>' +
      '<circle cx="108" cy="74" r="7" fill="#2563eb" stroke="#fff" stroke-width="2"/>' +
      '<text x="108" y="99" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">A</text>' +
      '<circle cx="312" cy="74" r="7" fill="#7c3aed" stroke="#fff" stroke-width="2"/>' +
      '<text x="312" y="99" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="13" font-weight="800" fill="#6d28d9">A′</text>' +
      '<text x="159" y="64" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">4 cm</text>' +
      '<text x="261" y="64" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">?</text>' +
      wm(412, 137) +
    '</svg>';

  // =========================================================================
  // 1. MATEMÁTICA — CAP. 5 — MÓD. 21–22 (OPENER): Mínimo Múltiplo Comum (MMC)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-21-22'] = {
    titulo: 'Mínimo Múltiplo Comum (MMC)',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 21 e 22',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'm21-f01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 30,
        q: 'Na definição de <strong>MMC</strong> entre dois números naturais não nulos, por que excluímos o <strong>zero</strong>?',
        alts: [
          'Porque o zero é múltiplo de todos os números e tornaria todo MMC igual a 0.',
          'Porque o zero não é múltiplo de nenhum número.',
          'Porque o zero é um número primo.',
          'Porque o zero não pode ser escrito em decomposição.'
        ],
        correta: 0,
        res: 'Como 0 é múltiplo comum de quaisquer naturais, o MMC considera apenas o menor múltiplo comum positivo (diferente de zero).'
      },
      {
        id: 'm21-f02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 30,
        q: 'Observe a decomposição simultânea de <strong>12 e 18</strong>. Qual é o valor de <strong>MMC(12, 18)</strong>?',
        svg: SVG_DECOMP_MMC_12_18,
        alts: ['18', '24', '72', '36'],
        correta: 3,
        res: 'Multiplicando os fatores primos à direita: 2 × 2 × 3 × 3 = 4 × 9 = 36.'
      },
      {
        id: 'm21-f03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 30,
        q: 'Se <strong>24 é múltiplo de 6</strong>, sem precisar fazer nenhuma conta longa, qual é o <strong>MMC(6, 24)</strong>?',
        alts: ['6', '24', '12', '144'],
        correta: 1,
        res: 'Quando um número é múltiplo do outro, o MMC entre eles é sempre o maior dos dois: 24.'
      },
      {
        id: 'm21-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 30,
        q: 'Dois sinais piscam juntos no instante 0 s: o sinal A a cada <strong>4 s</strong> e o sinal B a cada <strong>6 s</strong>. Em quantos segundos piscarão juntos novamente?',
        svg: SVG_CICLOS_FAROL,
        alts: ['10 s', '16 s', '12 s', '24 s'],
        correta: 2,
        res: 'O próximo encontro ocorre no MMC(4, 6) = 12 segundos.'
      },
      {
        id: 'm21-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 30,
        q: 'Na decomposição simultânea para encontrar o MMC, quais números podemos escrever à direita da barra vertical?',
        alts: [
          'Apenas números pares.',
          'Apenas múltiplos de 3.',
          'Qualquer divisor menor que 10.',
          'Apenas números primos.'
        ],
        correta: 3,
        res: 'A fatoração simultânea utiliza exclusivamente fatores primos (2, 3, 5, 7, …) até que todas as colunas cheguem a 1.'
      },
      {
        id: 'm21-f06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 30,
        q: 'Qual é o valor de <strong>MMC(7, 9)</strong>?',
        alts: ['63', '21', '56', '16'],
        correta: 0,
        res: 'Como 7 e 9 são primos entre si (não têm fator primo comum), MMC(7, 9) = 7 × 9 = 63.'
      },
      {
        id: 'm21-f07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 60,
        q: 'Dados <strong>a = 2² × 3</strong> e <strong>b = 2 × 3² × 5</strong>, como obtemos o <strong>MMC(a, b)</strong> pela forma fatorada?',
        alts: [
          'Pegando apenas os fatores comuns com menores expoentes: 2 × 3.',
          'Somando os expoentes de cada fator: 2³ × 3³ × 5.',
          'Pegando todos os fatores primos (comuns e não comuns) com os maiores expoentes: 2² × 3² × 5.',
          'Pegando apenas os fatores que não se repetem: 5.'
        ],
        correta: 2,
        res: 'Para ser múltiplo de ambos, o MMC precisa conter todos os fatores primos presentes com seus maiores expoentes.'
      },
      {
        id: 'm21-f08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 60,
        q: 'Na decomposição de <strong>6 e 15</strong> abaixo, falta um fator primo no quadrado amarelo. Qual é esse fator e qual é o <strong>MMC(6, 15)</strong>?',
        svg: SVG_DECOMP_OCULTA,
        alts: [
          'Fator 2 e MMC = 20',
          'Fator 3 e MMC = 30',
          'Fator 5 e MMC = 50',
          'Fator 3 e MMC = 15'
        ],
        correta: 1,
        res: 'De 3 e 15 passamos para 1 e 5 dividindo por 3. Assim, MMC(6, 15) = 2 × 3 × 5 = 30.'
      },
      {
        id: 'm21-f09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 60,
        q: 'Um estudante afirmou: <em>“O MMC de dois números naturais nunca é menor que o maior deles.”</em> Essa frase é:',
        alts: [
          'Falsa, pois MMC(4, 6) = 2.',
          'Verdadeira apenas quando os dois números são ímpares.',
          'Falsa, pois o MMC pode ser 1.',
          'Verdadeira, pois todo múltiplo não nulo de um número é maior ou igual a ele.'
        ],
        correta: 3,
        res: 'O menor múltiplo positivo de um número a é o próprio a; logo, um múltiplo comum positivo de a e b é sempre ≥ max(a, b).'
      },
      {
        id: 'm21-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 60,
        q: 'Quando o <strong>MMC(a, b)</strong> é exatamente igual ao produto <strong>a × b</strong>?',
        alts: [
          'Sempre que a e b forem números pares.',
          'Quando a e b forem primos entre si (sem fatores primos comuns).',
          'Apenas quando um deles for igual a 10.',
          'Nunca, pois o MMC é sempre menor que a × b.'
        ],
        correta: 1,
        res: 'Sem fatores primos repetidos entre a e b, todos entram no produto final, fazendo MMC(a, b) = a × b.'
      },
      {
        id: 'm21-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 90,
        q: 'Três ônibus saem juntos de um terminal às <strong>8h00</strong>. A linha A sai a cada <strong>12 min</strong>, a B a cada <strong>18 min</strong> e a C a cada <strong>24 min</strong>. Em qual horário os três sairão juntos novamente?',
        alts: ['9h12', '9h00', '8h48', '9h36'],
        correta: 0,
        res: 'MMC(12, 18, 24) = 2³ × 3² = 72 min = 1h12min. Somando a 8h00, chegam juntos novamente às 9h12.'
      },
      {
        id: 'm21-f12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 21–22',
        tempo: 90,
        q: 'Sabemos que <strong>MMC(6, b) = 42</strong>. Qual dos valores abaixo <strong>NÃO</strong> pode ser o número <strong>b</strong>?',
        alts: ['7', '14', '12', '21'],
        correta: 2,
        res: 'Como b precisa ser divisor de 42, 12 não serve (MMC(6, 12) = 12 ≠ 42). Já 7, 14 e 21 resultam em MMC = 42.'
      }
    ]
  };

  // =========================================================================
  // 2. MATEMÁTICA — CAP. 5 — MÓD. 23–24 (CONT): Máximo Divisor Comum (MDC)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-23-24'] = {
    titulo: 'Máximo Divisor Comum (MDC)',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 23 e 24',
    moduloAnterior: 'Módulos 21 e 22 — MMC',

    revisaoSlide: {
      kicker: 'Revisão • Módulos 21 e 22',
      titulo: 'Mínimo Múltiplo Comum (MMC)',
      mapaSvg: mapaMental({
        aria: 'Mapa mental de revisão sobre Mínimo Múltiplo Comum (MMC)',
        accent: '#2563eb',
        accentSoft: '#dbeafe',
        accentDark: '#1e3a8a',
        centro1: 'MMC',
        centro2: 'Mód. 21 e 22',
        ramos: [
          { cor: '#2563eb', corEsc: '#1e40af', fundo: '#eff6ff', titulo: '1. Ideia central', l1: 'Menor múltiplo comum positivo.', l2: 'Exclui o zero (múltiplo de todos).' },
          { cor: '#7c3aed', corEsc: '#5b21b6', fundo: '#f5f3ff', titulo: '2. Como calcular', l1: 'Decomposição simultânea em primos.', l2: 'Multiplica TODOS os fatores à direita.' },
          { cor: '#059669', corEsc: '#065f46', fundo: '#ecfdf5', titulo: '3. Atalhos úteis', l1: 'b múltiplo de a → MMC(a, b) = b.', l2: 'Primos entre si → MMC(a, b) = a · b.' },
          { cor: '#ea580c', corEsc: '#9a3412', fundo: '#fff7ed', titulo: '4. Onde aparece', l1: 'Ciclos periódicos e encontros.', l2: '“Quando voltarão a coincidir?”' }
        ]
      }),
      pontos: [
        '<strong>Regra prática:</strong> na fatoração em primos, o MMC junta <em>todos</em> os fatores com os <strong>maiores</strong> expoentes.',
        '<strong>Casos rápidos:</strong> <code>MMC(6, 24) = 24</code> (um é múltiplo do outro) e <code>MMC(7, 9) = 63</code> (primos entre si).',
        '<strong>Ponte para hoje:</strong> enquanto o MMC olha para múltiplos comuns, o <strong>MDC</strong> busca o maior <em>divisor</em> comum.'
      ]
    },

    abertura: [
      {
        id: 'm23-a01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 21–22',
        tempo: 30,
        q: 'O que significa a sigla <strong>MMC</strong> entre dois números naturais não nulos?',
        alts: [
          'Mínimo Múltiplo Comum (diferente de zero)',
          'Maior Múltiplo Comum',
          'Mínimo Módulo Completo',
          'Menor Divisor Comum'
        ],
        correta: 0,
        res: 'MMC é o menor múltiplo positivo que aparece simultaneamente na tabuada de ambos os números.'
      },
      {
        id: 'm23-a02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 21–22',
        tempo: 30,
        q: 'Observando a decomposição simultânea de <strong>10 e 15</strong>, qual é o valor de <strong>MMC(10, 15)</strong>?',
        svg: SVG_DECOMP_MMC_10_15,
        alts: ['5', '15', '30', '150'],
        correta: 2,
        res: 'Multiplicando os fatores primos à direita: 2 × 3 × 5 = 30.'
      },
      {
        id: 'm23-a03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 21–22',
        tempo: 30,
        q: 'Sem fazer a decomposição, qual é o <strong>MMC(9, 27)</strong>?',
        alts: ['3', '27', '9', '243'],
        correta: 1,
        res: 'Como 27 é múltiplo de 9 (3 × 9 = 27), o MMC é o próprio 27.'
      },
      {
        id: 'm23-a04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 21–22',
        tempo: 30,
        q: 'Qual é o valor de <strong>MMC(5, 8)</strong>?',
        alts: ['13', '20', '80', '40'],
        correta: 3,
        res: 'Como 5 e 8 não têm fator primo comum, MMC(5, 8) = 5 × 8 = 40.'
      },
      {
        id: 'm23-a05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 23–24',
        tempo: 30,
        q: 'Um número <strong>d</strong> é chamado de <strong>divisor</strong> de 18 quando:',
        alts: [
          '18 multiplicado por d é igual a 1.',
          'd é sempre maior que 18.',
          '18 dividido por d deixa resto zero.',
          'd é obrigatoriamente um número ímpar.'
        ],
        correta: 2,
        res: 'Divisor exato é aquele que divide o número sem deixar resto (resto = 0).'
      },
      {
        id: 'm23-a06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 21–22',
        tempo: 60,
        q: 'Por que o <strong>MMC(6, 10)</strong> é igual a <strong>30</strong> e não igual ao produto <strong>6 × 10 = 60</strong>?',
        alts: [
          'Porque eles compartilham o fator primo 2, que não precisa ser contado duas vezes.',
          'Porque 6 e 10 são ambos ímpares.',
          'Porque o MMC sempre divide o produto por 3.',
          'Porque 60 não é múltiplo de 6.'
        ],
        correta: 0,
        res: '6 = 2 · 3 e 10 = 2 · 5. O fator comum 2 entra uma única vez: 2 · 3 · 5 = 30.'
      },
      {
        id: 'm23-a07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 21–22',
        tempo: 60,
        q: 'Dois ciclistas largam juntos. Um completa uma volta em <strong>4 min</strong> e o outro em <strong>6 min</strong>. Quantas vezes eles se reencontram na largada em <strong>24 minutos</strong> (após a largada)?',
        alts: ['1 vez', '4 vezes', '3 vezes', '2 vezes'],
        correta: 3,
        res: 'MMC(4, 6) = 12 min. Eles se reencontram aos 12 min e aos 24 min: 2 vezes após a largada.'
      },
      {
        id: 'm23-a08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 23–24',
        tempo: 60,
        q: 'Qual conjunto lista <strong>todos</strong> os divisores comuns de <strong>12 e 18</strong>?',
        alts: ['{2, 3, 6, 12}', '{1, 2, 3, 6}', '{1, 2, 3, 4, 6}', '{6, 12, 18}'],
        correta: 1,
        res: 'D(12) = {1, 2, 3, 4, 6, 12} e D(18) = {1, 2, 3, 6, 9, 18}. Os comuns são {1, 2, 3, 6}, e o maior (MDC) é 6!'
      }
    ],

    fechamento: [
      {
        id: 'm23-f01',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 30,
        q: 'Na decomposição simultânea de <strong>18 e 24</strong>, os fatores marcados com ★ dividiram ambos ao mesmo tempo. Qual é o <strong>MDC(18, 24)</strong>?',
        svg: SVG_MDC_DECOMP_18_24,
        alts: ['6', '3', '2', '72'],
        correta: 0,
        res: 'Multiplicamos apenas os fatores primos que dividiram TODOS os números simultaneamente: 2 × 3 = 6.'
      },
      {
        id: 'm23-f02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 30,
        q: 'Dois números naturais são chamados de <strong>primos entre si</strong> quando:',
        alts: [
          'Os dois são obrigatoriamente números primos.',
          'Um deles é múltiplo do outro.',
          'A soma deles é um número primo.',
          'O único divisor comum positivo entre eles é 1 (MDC = 1).'
        ],
        correta: 3,
        res: 'Dois números são primos entre si (coprimos) sempre que MDC(a, b) = 1, mesmo que sejam compostos.'
      },
      {
        id: 'm23-f03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 30,
        q: 'Se <strong>12 é divisor de 36</strong>, qual é o valor de <strong>MDC(12, 36)</strong>?',
        alts: ['6', '12', '24', '36'],
        correta: 1,
        res: 'Quando um número divide o outro exatamente, o MDC é sempre o menor dos dois: 12.'
      },
      {
        id: 'm23-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 30,
        q: 'Qual é o valor de <strong>MDC(15, 28)</strong>?',
        alts: ['5', '3', '1', '7'],
        correta: 2,
        res: '15 = 3 × 5 e 28 = 2² × 7. Não há fator primo comum, logo MDC(15, 28) = 1 (são primos entre si).'
      },
      {
        id: 'm23-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 30,
        q: 'Qual afirmação sobre a relação entre <strong>MMC e MDC</strong> de dois números naturais não nulos <strong>a</strong> e <strong>b</strong> é verdadeira?',
        alts: [
          'MMC(a, b) + MDC(a, b) = a + b',
          'MMC(a, b) = MDC(a, b) para quaisquer a e b',
          'MMC(a, b) ÷ MDC(a, b) = a · b',
          'MMC(a, b) · MDC(a, b) = a · b'
        ],
        correta: 3,
        res: 'O produto do MMC pelo MDC de dois números é sempre igual ao produto dos próprios números: MMC · MDC = a · b.'
      },
      {
        id: 'm23-f06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 30,
        q: 'Sabendo que <strong>MDC(a, b) = 4</strong> e <strong>MMC(a, b) = 60</strong>, quanto vale o produto <strong>a × b</strong>?',
        alts: ['240', '64', '120', '15'],
        correta: 0,
        res: 'Pela propriedade fundamental: a × b = MDC(a, b) × MMC(a, b) = 4 × 60 = 240.'
      },
      {
        id: 'm23-f07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 60,
        q: 'Dados <strong>a = 2³ × 3² × 5</strong> e <strong>b = 2² × 3 × 7</strong>, qual é o <strong>MDC(a, b)</strong>?',
        alts: ['2 × 3 × 5 × 7', '2³ × 3² × 5 × 7', '2² × 3 (= 12)', '5 × 7 (= 35)'],
        correta: 2,
        res: 'Para o MDC, selecionamos apenas os fatores primos comuns com os menores expoentes: 2² × 3 = 4 × 3 = 12.'
      },
      {
        id: 'm23-f08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 60,
        q: 'A dupla <strong>8 e 9</strong> é formada por dois números compostos. Mesmo assim, eles são <strong>primos entre si</strong>?',
        alts: [
          'Não, porque nenhum dos dois é número primo.',
          'Sim, porque o único divisor comum positivo entre eles é 1.',
          'Não, porque ambos são maiores que 5.',
          'Sim, porque a soma 8 + 9 = 17 é par.'
        ],
        correta: 1,
        res: '8 = 2³ e 9 = 3² não compartilham fatores primos; portanto MDC(8, 9) = 1 e eles são primos entre si.'
      },
      {
        id: 'm23-f09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 60,
        q: 'Para <strong>a = 14</strong> e <strong>b = 21</strong>, qual alternativa traz respectivamente <strong>MDC(14, 21)</strong> e <strong>MMC(14, 21)</strong>?',
        alts: ['14 e 21', '3 e 42', '7 e 294', '7 e 42'],
        correta: 3,
        res: '14 = 2 × 7 e 21 = 3 × 7. Fator comum: 7 (MDC). Todos os fatores: 2 × 3 × 7 = 42 (MMC). Confira: 7 × 42 = 294 = 14 × 21!'
      },
      {
        id: 'm23-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 60,
        q: 'O estudante afirmou: <em>“O MDC de dois números naturais nunca pode ser maior que o menor deles.”</em> Essa frase é:',
        alts: [
          'Falsa, pois o MDC é sempre o produto dos dois.',
          'Verdadeira, pois o maior divisor positivo de um número é ele próprio.',
          'Falsa, pois MDC(6, 12) = 12.',
          'Verdadeira somente para números pares.'
        ],
        correta: 1,
        res: 'Como o MDC divide ambos os números, ele não pode ultrapassar o menor deles: MDC(a, b) ≤ min(a, b).'
      },
      {
        id: 'm23-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 90,
        q: 'Dois números naturais <strong>a</strong> e <strong>b</strong> têm <strong>MDC(a, b) = 6</strong> e <strong>MMC(a, b) = 72</strong>. Sabendo que <strong>a = 18</strong>, qual é o valor de <strong>b</strong>?',
        alts: ['24', '12', '36', '48'],
        correta: 0,
        res: 'Usando MMC · MDC = a · b: 18 × b = 6 × 72 = 432 → b = 432 ÷ 18 = 24. (Conferência: MDC(18, 24) = 6 e MMC = 72.)'
      },
      {
        id: 'm23-f12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 23–24',
        tempo: 90,
        q: 'Três cordas medem <strong>24 m</strong>, <strong>36 m</strong> e <strong>60 m</strong>. Elas serão cortadas em pedaços iguais de <strong>maior comprimento possível</strong>, sem sobras. Quantos pedaços serão obtidos <strong>ao todo</strong>?',
        alts: ['8 pedaços', '12 pedaços', '10 pedaços', '15 pedaços'],
        correta: 2,
        res: 'O maior pedaço é MDC(24, 36, 60) = 12 m. Somando as quantidades: 24/12 + 36/12 + 60/12 = 2 + 3 + 5 = 10 pedaços.'
      }
    ]
  };

  // =========================================================================
  // 3. MATEMÁTICA — CAP. 5 — MÓD. 25 (CONT): Situações-problema com MMC e MDC
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-mod-25'] = {
    titulo: 'Situações-problema com MMC e MDC',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulo 25',
    moduloAnterior: 'Módulos 23 e 24 — MDC',

    revisaoSlide: {
      kicker: 'Revisão • Módulos 23 e 24',
      titulo: 'Máximo Divisor Comum (MDC)',
      mapaSvg: mapaMental({
        aria: 'Mapa mental de revisão sobre Máximo Divisor Comum (MDC)',
        accent: '#059669',
        accentSoft: '#d1fae5',
        accentDark: '#065f46',
        centro1: 'MDC',
        centro2: 'Mód. 23 e 24',
        ramos: [
          { cor: '#059669', corEsc: '#065f46', fundo: '#ecfdf5', titulo: '1. Ideia central', l1: 'Maior divisor comum positivo.', l2: 'Sempre ≤ menor número.' },
          { cor: '#2563eb', corEsc: '#1e40af', fundo: '#eff6ff', titulo: '2. Fatores comuns', l1: 'Na decomposição simultânea:', l2: 'multiplica só quem divide TODOS.' },
          { cor: '#7c3aed', corEsc: '#5b21b6', fundo: '#f5f3ff', titulo: '3. Primos entre si', l1: 'Quando MDC(a, b) = 1.', l2: 'Ex.: 8 e 9 (não precisam ser primos!).' },
          { cor: '#ea580c', corEsc: '#9a3412', fundo: '#fff7ed', titulo: '4. Fórmula de ouro', l1: 'MMC(a, b) · MDC(a, b) = a · b', l2: 'Válida para quaisquer 2 naturais > 0.' }
        ]
      }),
      pontos: [
        '<strong>Só os comuns:</strong> na fatoração em primos, o MDC usa apenas fatores <em>comuns</em> com os <strong>menores</strong> expoentes.',
        '<strong>Fórmula mágica:</strong> <code>MMC · MDC = a · b</code> ajuda a achar o valor faltante sem refazer toda a conta.',
        '<strong>Missão de hoje:</strong> saber decidir com segurança quando o problema pede <strong>MMC</strong> (encontro) ou <strong>MDC</strong> (divisão máxima).'
      ]
    },

    abertura: [
      {
        id: 'm25-a01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24',
        tempo: 30,
        q: 'Na decomposição simultânea, quais fatores primos devemos multiplicar para encontrar o <strong>MDC</strong>?',
        alts: [
          'Apenas os fatores que dividem todos os números daquela linha.',
          'Todos os fatores que aparecerem à direita.',
          'Apenas o maior fator primo encontrado.',
          'Apenas os fatores que aparecem uma única vez.'
        ],
        correta: 0,
        res: 'No MDC entram exclusivamente os fatores primos comuns, isto é, aqueles que dividem todos os números simultaneamente.'
      },
      {
        id: 'm25-a02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24',
        tempo: 30,
        q: 'Qual é o valor de <strong>MDC(20, 30)</strong>?',
        alts: ['5', '15', '10', '60'],
        correta: 2,
        res: '20 = 2² × 5 e 30 = 2 × 3 × 5. Os fatores comuns são 2 e 5, logo MDC = 2 × 5 = 10.'
      },
      {
        id: 'm25-a03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24',
        tempo: 30,
        q: 'Qual das duplas abaixo é formada por números <strong>primos entre si</strong>?',
        alts: ['6 e 9', '4 e 9', '8 e 12', '10 e 15'],
        correta: 1,
        res: '4 = 2² e 9 = 3² não compartilham nenhum fator primo: MDC(4, 9) = 1.'
      },
      {
        id: 'm25-a04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24',
        tempo: 30,
        q: 'Complete: <em>“Se <strong>a</strong> é divisor exato de <strong>b</strong>, então <strong>MDC(a, b)</strong> é igual a ______.”</em>',
        alts: ['1', 'b', 'a × b', 'a'],
        correta: 3,
        res: 'Como a divide a si mesmo e também divide b, ele é o maior divisor comum possível entre os dois.'
      },
      {
        id: 'm25-a05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 25',
        tempo: 30,
        q: 'Em um problema que pergunta <em>“Em qual horário os dois ônibus sairão juntos novamente?”</em>, qual ferramenta devemos usar?',
        alts: ['MDC', 'Apenas subtração', 'MMC', 'Apenas divisão'],
        correta: 2,
        res: 'Encontros periódicos no futuro envolvem múltiplos comuns dos intervalos de tempo → MMC.'
      },
      {
        id: 'm25-a06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24',
        tempo: 60,
        q: 'Qual é o valor de <strong>MDC(16, 24, 40)</strong>?',
        alts: ['8', '4', '12', '16'],
        correta: 0,
        res: '16 = 2⁴, 24 = 2³ × 3 e 40 = 2³ × 5. Único fator comum: 2³ = 8.'
      },
      {
        id: 'm25-a07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 23–24',
        tempo: 60,
        q: 'Para dois números cujo produto é <strong>180</strong> e o <strong>MMC é 60</strong>, qual é o valor do <strong>MDC</strong>?',
        alts: ['2', '12', '6', '3'],
        correta: 3,
        res: 'Pela relação MMC · MDC = a · b: 60 × MDC = 180 → MDC = 180 ÷ 60 = 3.'
      },
      {
        id: 'm25-a08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Mód. 25',
        tempo: 60,
        q: 'Qual dica conceitual ajuda a diferenciar <strong>MMC</strong> de <strong>MDC</strong> em um problema contextualizado?',
        alts: [
          'Problemas de relógio sempre usam MDC.',
          'Se o resultado precisa ser maior que os dados (futuro/encontro), use MMC; se precisa repartir no maior tamanho sem sobra, use MDC.',
          'Problemas com dinheiro sempre usam MMC.',
          'Não existe diferença prática entre os dois.'
        ],
        correta: 1,
        res: 'MMC busca o menor múltiplo comum (repetições/encontros); MDC busca o maior divisor comum (partilhas iguais sem resto).'
      }
    ],

    fechamento: [
      {
        id: 'm25-f01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 30,
        q: 'Qual das situações abaixo se resolve com <strong>MDC</strong>?',
        alts: [
          'Cortar duas tábuas de tamanhos diferentes no maior comprimento igual possível, sem sobrar madeira.',
          'Descobrir quando duas luzes que piscam em tempos diferentes voltarão a piscar juntas.',
          'Descobrir a próxima vez que dois cometas passarão juntos perto da Terra.',
          'Calcular de quantos em quantos dias dois pacientes tomam o mesmo remédio no mesmo horário.'
        ],
        correta: 0,
        res: 'Repartir/cortar em pedaços iguais de maior tamanho possível sem sobra é a ideia central do MDC.'
      },
      {
        id: 'm25-f02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 30,
        q: 'Qual das situações abaixo se resolve com <strong>MMC</strong>?',
        alts: [
          'Montar o maior número de cestas iguais com frutas sem sobrar nenhuma.',
          'Revestir um piso retangular usando o maior azulejo quadrado inteiro possível.',
          'Dividir 24 meninos e 36 meninas no maior número de equipes idênticas.',
          'Descobrir quando dois sinos que badalam em intervalos diferentes voltarão a tocar juntos.'
        ],
        correta: 3,
        res: 'Sinos que voltam a coincidir em um ciclo futuro pedem o menor múltiplo comum (MMC).'
      },
      {
        id: 'm25-f03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 30,
        q: 'Duas fitas de <strong>18 cm</strong> e <strong>24 cm</strong> serão cortadas em pedaços iguais do <strong>maior tamanho possível</strong>, sem sobras. Quanto medirá cada pedaço?',
        svg: SVG_FITAS_MDC,
        alts: ['3 cm', '6 cm', '4 cm', '9 cm'],
        correta: 1,
        res: 'MDC(18, 24) = 6 cm: a fita azul rende 3 pedaços de 6 cm e a laranja rende 4 pedaços de 6 cm.'
      },
      {
        id: 'm25-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 30,
        q: 'Uma pessoa toma um remédio A a cada <strong>6 horas</strong> e um remédio B a cada <strong>8 horas</strong>. Se tomou ambos juntos às <strong>7h</strong>, quando tomará os dois juntos novamente?',
        alts: ['Às 21h do mesmo dia', 'Às 19h do mesmo dia', 'Às 7h do dia seguinte', 'Às 13h do dia seguinte'],
        correta: 2,
        res: 'MMC(6, 8) = 24 horas. Somando 24 h às 7h, ela volta a tomar os dois juntos às 7h do dia seguinte.'
      },
      {
        id: 'm25-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 30,
        q: 'No enunciado <em>“formar o maior número de kits idênticos sem sobrar nenhum item”</em>, a expressão-chave <strong>“sem sobrar”</strong> indica que buscamos:',
        alts: ['Um múltiplo comum.', 'Uma potência de 10.', 'Um número primo.', 'Um divisor comum exato (resto zero).'],
        correta: 3,
        res: 'Dividir quantidades sem deixar sobra exige resto zero — portanto, divisores comuns.'
      },
      {
        id: 'm25-f06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 30,
        q: 'Com <strong>24 lápis</strong> e <strong>36 borrachas</strong>, qual é o <strong>maior número de kits idênticos</strong> que podemos montar sem sobrar material?',
        alts: ['12 kits', '8 kits', '6 kits', '18 kits'],
        correta: 0,
        res: 'MDC(24, 36) = 12 kits (cada kit recebe 2 lápis e 3 borrachas, sem sobras).'
      },
      {
        id: 'm25-f07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 60,
        q: 'Em um problema sobre kits escolares, descobrimos que o maior número de kits iguais com <strong>24 lápis e 36 borrachas</strong> é <strong>12 kits</strong>. Se o enunciado perguntasse <em>“quantos lápis vão em cada kit?”</em>, a resposta seria:',
        alts: ['12 lápis', '3 lápis (36 ÷ 12)', '2 lápis (24 ÷ 12)', '5 lápis'],
        correta: 2,
        res: 'Atenção à pergunta final! 12 é o número de kits (MDC); dividindo os 24 lápis por 12 kits, cada kit recebe 2 lápis.'
      },
      {
        id: 'm25-f08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 60,
        q: 'Em uma pista circular, Marina dá uma volta em <strong>30 s</strong> e Lucas em <strong>45 s</strong>. Partindo juntos, depois de quanto tempo cruzarão a linha de chegada juntos pela primeira vez?',
        alts: ['75 s (1 min 15 s)', '90 s (1 min 30 s)', '120 s (2 min)', '15 s'],
        correta: 1,
        res: 'Trata-se de reencontro cíclico: MMC(30, 45) = 90 segundos (1 min 30 s).'
      },
      {
        id: 'm25-f09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 60,
        q: 'Um aluno usou <strong>MDC</strong> em um problema de encontro de ônibus e obteve <strong>6 minutos</strong> para linhas de <strong>12 min</strong> e <strong>18 min</strong>. Por que essa resposta é claramente absurda?',
        alts: [
          'Porque a resposta deveria ser 1 minuto.',
          'Porque 6 não divide 12.',
          'Porque o encontro só ocorre em horas cheias.',
          'Porque nenhum ônibus pode reencontrar o outro antes mesmo de ambos completarem suas primeiras viagens.'
        ],
        correta: 3,
        res: 'Conferência de bom senso: um reencontro futuro precisa ser ≥ ao maior intervalo (MMC = 36 min), nunca menor (MDC = 6 min)!'
      },
      {
        id: 'm25-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 60,
        q: 'Para cobrir um piso retangular de <strong>120 cm × 160 cm</strong> com o <strong>maior azulejo quadrado possível</strong>, sem recortar nenhuma peça, o lado do azulejo é dado por:',
        alts: ['MMC(120, 160)', 'MDC(120, 160) = 40 cm', '120 + 160 = 280 cm', '160 − 120 = 40 cm, sempre por subtração'],
        correta: 1,
        res: 'O lado precisa dividir 120 e 160 exatamente e ser o maior possível: MDC(120, 160) = 40 cm.'
      },
      {
        id: 'm25-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 90,
        q: 'Uma confeiteira tem <strong>48 brigadeiros</strong> e <strong>72 beijinhos</strong> e quer montar o <strong>maior número de caixas idênticas</strong> sem sobras. Quantos <strong>doces ao todo</strong> haverá em cada caixa?',
        alts: ['5 doces', '4 doces', '6 doces', '24 doces'],
        correta: 0,
        res: 'MDC(48, 72) = 24 caixas. Em cada caixa: 48 ÷ 24 = 2 brigadeiros e 72 ÷ 24 = 3 beijinhos → 2 + 3 = 5 doces.'
      },
      {
        id: 'm25-f12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 25',
        tempo: 90,
        q: 'Três semáforos ficam verdes juntos às <strong>14h00</strong>. Seus ciclos são de <strong>40 s</strong>, <strong>60 s</strong> e <strong>90 s</strong>. Em qual horário eles ficarão verdes juntos novamente?',
        alts: ['14h03', '14h04', '14h06', '14h12'],
        correta: 2,
        res: 'MMC(40, 60, 90) = 2³ × 3² × 5 = 360 s = 6 minutos. Assim, coincidem novamente às 14h06.'
      }
    ]
  };

  // =========================================================================
  // 4. GEOMETRIA — CAP. 1 — MÓD. 01 (OPENER): Eixos de simetria
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l01-geo-mod-01'] = {
    titulo: 'Eixos de simetria',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 1',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'g01-f01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 30,
        q: 'O que caracteriza um <strong>eixo de simetria</strong> (simetria axial) em uma figura plana?',
        alts: [
          'Uma reta que, ao dobrar a figura sobre ela, faz as duas metades coincidirem exatamente.',
          'Qualquer linha que divide a figura em duas partes de mesma área.',
          'Apenas o contorno externo da figura.',
          'Uma linha que sempre passa pelo canto inferior esquerdo.'
        ],
        correta: 0,
        res: 'Na simetria axial, o eixo funciona como espelho/dobra: cada ponto de um lado coincide com seu par do outro.'
      },
      {
        id: 'g01-f02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 30,
        q: 'Quantos eixos de simetria possui um <strong>triângulo equilátero</strong> (3 lados e 3 ângulos iguais)?',
        svg: SVG_EIXOS_TRI_EQUILATERO,
        alts: ['1 eixo', '2 eixos', '6 eixos', '3 eixos'],
        correta: 3,
        res: 'O triângulo equilátero tem 3 eixos de simetria: cada um passa por um vértice e pelo ponto médio do lado oposto.'
      },
      {
        id: 'g01-f03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 30,
        q: 'Um <strong>triângulo escaleno</strong> (com os três lados de medidas diferentes) possui quantos eixos de simetria?',
        alts: ['1 eixo', '0 (nenhum)', '2 eixos', '3 eixos'],
        correta: 1,
        res: 'Sem lados nem ângulos congruentes, nenhuma dobra faz as partes do triângulo escaleno coincidirem.'
      },
      {
        id: 'g01-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 30,
        q: 'Quantos eixos de simetria possui um <strong>hexágono regular</strong>?',
        svg: SVG_EIXOS_HEXAGONO,
        alts: ['3 eixos', '4 eixos', '6 eixos', '12 eixos'],
        correta: 2,
        res: 'Todo polígono regular de n lados possui n eixos de simetria. No hexágono regular (6 lados): 3 por vértices opostos + 3 por lados opostos = 6.'
      },
      {
        id: 'g01-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 30,
        q: 'Quantos eixos de simetria possui uma <strong>circunferência</strong>?',
        alts: ['Apenas 2', 'Apenas 4', '360', 'Infinitos'],
        correta: 3,
        res: 'Qualquer reta que passe pelo centro da circunferência (reta suporte de um diâmetro) é eixo de simetria — portanto há infinitos.'
      },
      {
        id: 'g01-f06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 30,
        q: 'Sobre o <strong>retângulo</strong> (não quadrado) abaixo, quais linhas são <strong>eixos de simetria</strong> verdadeiros?',
        svg: SVG_EIXOS_QUADRADO_RETANGULO,
        alts: [
          'Apenas as retas r e s (2 eixos).',
          'Apenas a diagonal d.',
          'As retas r, s e as duas diagonais (4 eixos).',
          'Nenhuma delas.'
        ],
        correta: 0,
        res: 'Pegadinha clássica! No retângulo não quadrado, a diagonal divide em 2 triângulos iguais, mas NÃO coincidem ao dobrar. Só r e s são eixos!'
      },
      {
        id: 'g01-f07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 60,
        q: 'Observe as três figuras abaixo. Quantos eixos de simetria têm, <strong>respectivamente</strong>, I (trapézio isósceles), II (paralelogramo comum) e III (quadrado)?',
        svg: SVG_EIXOS_COMPARACAO,
        alts: ['1, 2 e 4', '2, 0 e 4', '1, 0 e 4', '1, 1 e 2'],
        correta: 2,
        res: 'Trapézio isósceles tem 1 eixo vertical; paralelogramo comum tem 0 eixos; quadrado tem 4 eixos.'
      },
      {
        id: 'g01-f08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 60,
        q: 'Por que a diagonal de um <strong>paralelogramo comum</strong> divide a figura em duas metades de mesma área, mas <strong>não</strong> é eixo de simetria?',
        alts: [
          'Porque um eixo de simetria não pode tocar vértices.',
          'Porque ao dobrar sobre a diagonal, as pontas não coincidem (elas ficam viradas para lados opostos).',
          'Porque áreas iguais sempre formam simetria.',
          'Porque o paralelogramo tem apenas 3 lados.'
        ],
        correta: 1,
        res: 'Ter mesma área não garante simetria axial: a dobra precisa sobrepor perfeitamente os lados e vértices.'
      },
      {
        id: 'g01-f09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 60,
        q: 'Um <strong>triângulo isósceles</strong> (não equilátero) tem exatamente <strong>1</strong> eixo de simetria. Qual é a soma do número de eixos de um <strong>quadrado</strong>, um <strong>retângulo não quadrado</strong> e um <strong>triângulo isósceles</strong>?',
        alts: ['5 eixos', '6 eixos', '8 eixos', '7 eixos'],
        correta: 3,
        res: 'Quadrado (4) + retângulo não quadrado (2) + triângulo isósceles (1) = 7 eixos.'
      },
      {
        id: 'g01-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 60,
        q: 'Qual letra maiúscula abaixo, desenhada de forma simétrica simples (bloco), possui <strong>exatamente 2 eixos de simetria</strong> (um vertical e um horizontal)?',
        alts: ['A', 'H', 'T', 'F'],
        correta: 1,
        res: 'A e T têm apenas 1 eixo (vertical); F não tem nenhum; já H tem um eixo vertical e um eixo horizontal (2 eixos).'
      },
      {
        id: 'g01-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 90,
        q: 'O ponto <strong>A</strong> está a <strong>4 cm</strong> do eixo de simetria <strong>r</strong>, e <strong>A′</strong> é seu simétrico por reflexão em <strong>r</strong>. Qual é a distância entre <strong>A e A′</strong>?',
        svg: SVG_REFLEXAO_PONTO_RETA,
        alts: ['8 cm', '4 cm', '2 cm', '16 cm'],
        correta: 0,
        res: 'O eixo r fica exatamente no ponto médio do segmento AA′ (perpendicular a ele): 4 cm + 4 cm = 8 cm.'
      },
      {
        id: 'g01-f12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 1',
        tempo: 90,
        q: 'Um polígono regular tem exatamente <strong>12 eixos de simetria</strong>. Somando os eixos desse polígono com os de um <strong>pentágono regular</strong> e de um <strong>octógono regular</strong>, obtemos:',
        alts: ['20', '23', '25', '27'],
        correta: 2,
        res: 'Em polígonos regulares, nº de eixos = nº de lados: 12 + 5 + 8 = 25 eixos.'
      }
    ]
  };

  // =========================================================================
  // 5. GEOMETRIA — CAP. 1 — MÓD. 02 (CONT): Plano cartesiano e simetria na origem
  // =========================================================================
  var SVG_G02_QUAD = planoCartesiano({
    aria: 'Plano cartesiano com os 4 quadrantes e pontos A(3, 2) e B(−4, 1)',
    rx: 5, ry: 4, step: 20, tickStep: 1, cy: 112, H: 226,
    showQuads: true,
    pts: [
      { x: 3, y: 2, label: 'A', color: '#2563eb', dy: -9 },
      { x: -4, y: -2, label: 'B', color: '#7c3aed', dy: 15 },
      { x: 0, y: 3, label: 'C', color: '#dc2626', dx: 12, dy: 4 }
    ]
  });

  var SVG_G02_ORIGEM = planoCartesiano({
    aria: 'Plano cartesiano com ponto P(3, 2) e seu simétrico P linha na origem (−3, −2)',
    rx: 5, ry: 4, step: 20, tickStep: 1, cy: 112, H: 226,
    lines: [
      { x1: 3, y1: 2, x2: -3, y2: -2, stroke: '#dc2626', sw: 1.8, dash: '5 4' }
    ],
    pts: [
      { x: 3, y: 2, label: 'P(3, 2)', color: '#2563eb', dy: -10 },
      { x: -3, y: -2, label: 'P′(?)', color: '#7c3aed', dy: 16 },
      { x: 0, y: 0, label: 'O', color: '#dc2626', dx: 10, dy: -8, r: 3.8 }
    ]
  });

  var SVG_G02_TRI_ORIGEM = planoCartesiano({
    aria: 'Triângulo ABC no primeiro quadrante para simetria em relação à origem',
    rx: 5, ry: 5, step: 17, tickStep: 1, cy: 110, H: 226,
    polys: [
      { pts: [[1, 2], [4, 2], [2, 4]], fill: '#3b82f6', stroke: '#1d4ed8', fo: 0.25 },
      { pts: [[-1, -2], [-4, -2], [-2, -4]], fill: '#a855f7', stroke: '#7e22ce', fo: 0.22, dash: '4 3', label: '?', lx: -2.4, ly: -2.9 }
    ],
    pts: [
      { x: 1, y: 2, label: 'A', color: '#1d4ed8', dx: -9, dy: 4 },
      { x: 4, y: 2, label: 'B', color: '#1d4ed8', dx: 10, dy: 4 },
      { x: 2, y: 4, label: 'C', color: '#1d4ed8', dy: -8 },
      { x: 0, y: 0, color: '#dc2626', r: 3.6 }
    ]
  });

  var SVG_G02_REVISAO_EIXOS = planoCartesiano({
    aria: 'Plano cartesiano vazio destacando a simetria do ponto (−4, 2) em relação à origem',
    rx: 5, ry: 4, step: 20, tickStep: 1, cy: 112, H: 226,
    showQuads: true,
    pts: [
      { x: -4, y: 2, label: 'Q(−4, 2)', color: '#ea580c', dy: -10 }
    ]
  });

  window.CMAT_ARENA_BANCO['7ef-l01-geo-mod-02'] = {
    titulo: 'Plano cartesiano e simetria na origem',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 2',
    moduloAnterior: 'Geometria • Módulo 1 — Eixos de simetria',

    revisaoSlide: {
      kicker: 'Revisão • Geometria • Módulo 1',
      titulo: 'Eixos de simetria',
      mapaSvg: mapaMental({
        aria: 'Mapa mental de revisão sobre eixos de simetria',
        accent: '#7c3aed',
        accentSoft: '#ede9fe',
        accentDark: '#4c1d95',
        centro1: 'Eixos de',
        centro2: 'Simetria • Geo Mód. 1',
        ramos: [
          { cor: '#7c3aed', corEsc: '#5b21b6', fundo: '#f5f3ff', titulo: '1. Simetria axial', l1: 'Dobra que sobrepõe as 2 metades.', l2: 'O eixo age como um espelho.' },
          { cor: '#2563eb', corEsc: '#1e40af', fundo: '#eff6ff', titulo: '2. Quadriláteros', l1: 'Quadrado: 4 • Retângulo: 2.', l2: 'Paralelogramo comum: 0 eixos!' },
          { cor: '#059669', corEsc: '#065f46', fundo: '#ecfdf5', titulo: '3. Polígonos regulares', l1: 'n lados = n eixos de simetria.', l2: 'Circunferência: infinitos (diâmetros).' },
          { cor: '#dc2626', corEsc: '#991b1b', fundo: '#fef2f2', titulo: '4. Distância ao eixo', l1: 'A e A′ ficam à mesma distância.', l2: 'Segmento AA′ é perpendicular ao eixo.' }
        ]
      }),
      pontos: [
        '<strong>Cuidado com a diagonal:</strong> no retângulo não quadrado, as diagonais <em>não</em> são eixos de simetria (só as 2 linhas médias).',
        '<strong>Regra dos regulares:</strong> triângulo equilátero (3), quadrado (4), pentágono (5), hexágono (6) e circunferência (infinitos).',
        '<strong>Próximo passo:</strong> levar a simetria para o <strong>plano cartesiano</strong> usando pares ordenados <code>(x, y)</code>!'
      ]
    },

    abertura: [
      {
        id: 'g02-a01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 30,
        q: 'Uma figura tem <strong>simetria axial</strong> quando:',
        alts: [
          'Pode ser dobrada ao longo de uma reta e as duas metades coincidem exatamente.',
          'Possui pelo menos um lado curvo.',
          'Possui todos os ângulos diferentes.',
          'Cabe inteira dentro de um quadrado.'
        ],
        correta: 0,
        res: 'A reta da dobra é o eixo de simetria, fazendo cada ponto de um lado coincidir com o ponto correspondente do outro.'
      },
      {
        id: 'g02-a02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 30,
        q: 'Quantos eixos de simetria possui um <strong>quadrado</strong>?',
        alts: ['1', '2', '4', '3'],
        correta: 2,
        res: 'O quadrado tem 4 eixos: 2 passando pelos pontos médios de lados opostos e 2 pelas diagonais.'
      },
      {
        id: 'g02-a03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 30,
        q: 'Um <strong>pentágono regular</strong> tem 5 lados iguais. Quantos eixos de simetria ele possui?',
        alts: ['2', '5', '4', '10'],
        correta: 1,
        res: 'Em todo polígono regular de n lados existem exatamente n eixos de simetria.'
      },
      {
        id: 'g02-a04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 30,
        q: 'Qual destes triângulos possui <strong>apenas 1 eixo</strong> de simetria?',
        alts: [
          'Equilátero',
          'Nenhum triângulo tem 1 eixo.',
          'Escaleno',
          'Isósceles (não equilátero)'
        ],
        correta: 3,
        res: 'O triângulo isósceles (dois lados iguais) tem apenas 1 eixo, passando pelo vértice entre os lados iguais até a base.'
      },
      {
        id: 'g02-a05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 30,
        q: 'Se um ponto <strong>P</strong> está a <strong>3 cm</strong> de um eixo de simetria, a que distância do mesmo eixo estará seu simétrico <strong>P′</strong>?',
        alts: ['1,5 cm', '6 cm', '3 cm', '9 cm'],
        correta: 2,
        res: 'A reflexão preserva a distância perpendicular até o eixo: 3 cm de cada lado.'
      },
      {
        id: 'g02-a06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 60,
        q: 'Qual é o erro em afirmar que <em>“todo retângulo tem 4 eixos de simetria”</em>?',
        alts: [
          'Somente o quadrado tem 4 eixos; no retângulo não quadrado, as diagonais não são eixos de simetria.',
          'O retângulo só tem 1 eixo.',
          'O retângulo tem infinitos eixos.',
          'O retângulo não tem nenhum eixo.'
        ],
        correta: 0,
        res: 'As diagonais só são eixos de simetria quando os lados adjacentes têm a mesma medida (como no quadrado e no losango).'
      },
      {
        id: 'g02-a07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 1',
        tempo: 60,
        q: 'Quantos eixos de simetria há <strong>ao todo</strong> ao somar os eixos de um <strong>triângulo equilátero</strong>, um <strong>retângulo não quadrado</strong> e uma <strong>figura assimétrica</strong>?',
        alts: ['3', '7', '6', '5'],
        correta: 3,
        res: '3 (triângulo equilátero) + 2 (retângulo não quadrado) + 0 (figura assimétrica) = 5 eixos.'
      },
      {
        id: 'g02-a08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 2',
        tempo: 60,
        q: 'Em um par ordenado <strong>(x, y)</strong>, o que indica o <strong>primeiro</strong> número (x) e o <strong>segundo</strong> número (y)?',
        alts: [
          'x é o deslocamento vertical e y é o horizontal.',
          'x é a abscissa (eixo horizontal) e y é a ordenada (eixo vertical).',
          'Ambos medem a distância até a borda direita.',
          'A ordem não importa: (2, 5) e (5, 2) são o mesmo ponto.'
        ],
        correta: 1,
        res: 'No par ordenado (x, y), a ordem é fundamental: primeiro a abscissa (horizontal), depois a ordenada (vertical).'
      }
    ],

    fechamento: [
      {
        id: 'g02-f01',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 30,
        q: 'Observe o plano cartesiano. Quais são as coordenadas dos pontos <strong>A</strong> e <strong>B</strong>?',
        svg: SVG_G02_QUAD,
        alts: ['A(3, 2) e B(−4, −2)', 'A(2, 3) e B(−2, −4)', 'A(3, 2) e B(4, −2)', 'A(−3, 2) e B(−4, 2)'],
        correta: 0,
        res: 'A está 3 à direita e 2 acima: (3, 2). B está 4 à esquerda e 2 abaixo: (−4, −2).'
      },
      {
        id: 'g02-f02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 30,
        q: 'No plano cartesiano acima, a qual quadrante pertence o ponto <strong>C(0, 3)</strong>?',
        svg: SVG_G02_QUAD,
        alts: ['1º quadrante', '2º quadrante', 'Ao centro (origem).', 'A nenhum quadrante: está sobre o eixo Oy.'],
        correta: 3,
        res: 'Pontos com x = 0 ou y = 0 ficam sobre os eixos e não pertencem a nenhum dos quatro quadrantes.'
      },
      {
        id: 'g02-f03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 30,
        q: 'Qual é a regra geral para encontrar o ponto simétrico de <strong>P(x, y)</strong> em relação à <strong>origem O(0, 0)</strong>?',
        alts: ['(x, −y)', '(−x, −y)', '(−x, y)', '(y, x)'],
        correta: 1,
        res: 'Na simetria em relação à origem, ambas as coordenadas trocam de sinal: (x, y) → (−x, −y).'
      },
      {
        id: 'g02-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 30,
        q: 'Qual é o ponto <strong>P′</strong> simétrico de <strong>P(3, 2)</strong> em relação à origem <strong>O</strong>?',
        svg: SVG_G02_ORIGEM,
        alts: ['(3, −2)', '(−3, 2)', '(−3, −2)', '(−2, −3)'],
        correta: 2,
        res: 'Trocamos os dois sinais de (3, 2): o simétrico na origem é P′(−3, −2).'
      },
      {
        id: 'g02-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 30,
        q: 'Os pontos do <strong>3º quadrante</strong> têm quais sinais para <strong>(x, y)</strong>?',
        alts: ['(+, +)', '(−, +)', '(+, −)', '(−, −)'],
        correta: 3,
        res: 'No 3º quadrante (canto inferior esquerdo), tanto x quanto y são negativos: (−, −).'
      },
      {
        id: 'g02-f06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 30,
        q: 'Qual é o simétrico do ponto <strong>Q(−4, 2)</strong> em relação à origem <strong>O(0, 0)</strong>?',
        svg: SVG_G02_REVISAO_EIXOS,
        alts: ['(4, −2)', '(4, 2)', '(−4, −2)', '(2, −4)'],
        correta: 0,
        res: 'Invertendo os dois sinais de (−4, 2): x passa a +4 e y passa a −2 → (4, −2), no 4º quadrante.'
      },
      {
        id: 'g02-f07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 60,
        q: 'Um ponto está no <strong>1º quadrante</strong>. Em qual quadrante fica seu simétrico em relação à <strong>origem</strong>?',
        alts: ['1º quadrante', '2º quadrante', '3º quadrante', '4º quadrante'],
        correta: 2,
        res: 'Do 1º Q (+, +) trocam-se os dois sinais, caindo no 3º Q (−, −), diagonalmente oposto pela origem.'
      },
      {
        id: 'g02-f08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 60,
        q: 'Qual é o único ponto do plano cartesiano que coincide com seu próprio simétrico em relação à origem?',
        alts: ['(1, 1)', '(0, 0)', '(−1, −1)', '(0, 1)'],
        correta: 1,
        res: 'Apenas a origem (0, 0) não muda ao trocar os sinais: (−0, −0) = (0, 0).'
      },
      {
        id: 'g02-f09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 60,
        q: 'Qual é o simétrico do ponto <strong>R(0, −5)</strong> em relação à origem?',
        alts: ['(−5, 0)', '(5, 0)', '(0, −5)', '(0, 5)'],
        correta: 3,
        res: 'Trocando os sinais: −0 = 0 e −(−5) = +5. Logo R′ = (0, 5).'
      },
      {
        id: 'g02-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 60,
        q: 'Se ligarmos um ponto <strong>P(5, −3)</strong> ao seu simétrico na origem <strong>P′(−5, 3)</strong> por um segmento reto, onde ficará o <strong>ponto médio</strong> desse segmento?',
        alts: ['No eixo Oy em (0, 3)', 'Na origem (0, 0)', 'No 1º quadrante', 'No ponto (5, 3)'],
        correta: 1,
        res: 'A simetria central em relação à origem garante que O(0, 0) seja sempre o ponto médio entre P e P′.'
      },
      {
        id: 'g02-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 90,
        q: 'O triângulo <strong>A(1, 2), B(4, 2), C(2, 4)</strong> foi refletido na origem formando <strong>A′B′C′</strong>. Quais são as coordenadas dos vértices do triângulo roxo?',
        svg: SVG_G02_TRI_ORIGEM,
        alts: [
          'A′(−1, −2), B′(−4, −2), C′(−2, −4)',
          'A′(1, −2), B′(4, −2), C′(2, −4)',
          'A′(−1, 2), B′(−4, 2), C′(−2, 4)',
          'A′(−2, −1), B′(−2, −4), C′(−4, −2)'
        ],
        correta: 0,
        res: 'Aplicando (x, y) → (−x, −y) em cada vértice obtemos A′(−1, −2), B′(−4, −2) e C′(−2, −4).'
      },
      {
        id: 'g02-f12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 2',
        tempo: 90,
        q: 'Um ponto <strong>P(a, b)</strong> pertence ao <strong>2º quadrante</strong> (logo a &lt; 0 e b &gt; 0). Em qual quadrante estará o ponto <strong>Q(−a, −b)</strong>?',
        alts: ['1º quadrante', '2º quadrante', '4º quadrante', '3º quadrante'],
        correta: 2,
        res: 'Se a < 0, então −a > 0. Se b > 0, então −b < 0. Com sinais (+, −), Q está no 4º quadrante.'
      }
    ]
  };

  // =========================================================================
  // 6. GEOMETRIA — CAP. 1 — MÓD. 03 (CONT): Simetria em relação aos eixos
  // =========================================================================
  var SVG_G03_OX = planoCartesiano({
    aria: 'Reflexão do ponto A(3, 4) no eixo horizontal Ox gerando A linha (3, −4)',
    rx: 5, ry: 5, step: 17, tickStep: 1, cy: 110, H: 226,
    lines: [
      { x1: 3, y1: 4, x2: 3, y2: -4, stroke: '#16a34a', sw: 1.8, dash: '5 4' }
    ],
    pts: [
      { x: 3, y: 4, label: 'A(3, 4)', color: '#2563eb', dy: -8, dx: 2 },
      { x: 3, y: -4, label: 'A′(?)', color: '#16a34a', dy: 15, dx: 2 }
    ],
    badge: 'Eixo: Ox', bbg: '#ecfdf5', bbd: '#6ee7b7', bfg: '#065f46', bw: 68
  });

  var SVG_G03_OY = planoCartesiano({
    aria: 'Reflexão do triângulo ABC no eixo vertical Oy',
    rx: 5, ry: 4, step: 19, tickStep: 1, cy: 112, H: 226,
    polys: [
      { pts: [[1, 1], [4, 1], [2, 3]], fill: '#3b82f6', stroke: '#1d4ed8', fo: 0.25 },
      { pts: [[-1, 1], [-4, 1], [-2, 3]], fill: '#f97316', stroke: '#c2410c', fo: 0.22, dash: '4 3', label: '?', lx: -2.3, ly: 1.7 }
    ],
    pts: [
      { x: 1, y: 1, label: 'A', color: '#1d4ed8', dx: 0, dy: 14 },
      { x: 4, y: 1, label: 'B', color: '#1d4ed8', dx: 8, dy: 4 },
      { x: 2, y: 3, label: 'C', color: '#1d4ed8', dy: -8 }
    ],
    badge: 'Eixo: Oy', bbg: '#fff7ed', bbd: '#fdba74', bfg: '#9a3412', bw: 68
  });

  var SVG_G03_PONTO_M = planoCartesiano({
    aria: 'Ponto M linha (−3, −4) no terceiro quadrante refletido no eixo Ox',
    rx: 5, ry: 5, step: 17, tickStep: 1, cy: 110, H: 226,
    lines: [
      { x1: -3, y1: -5, x2: -3, y2: 5, stroke: '#94a3b8', sw: 1.2, dash: '4 3' }
    ],
    pts: [
      { x: -3, y: -4, label: 'M′(−3, −4)', color: '#7c3aed', dy: 14, dx: -10 }
    ]
  });

  window.CMAT_ARENA_BANCO['7ef-l01-geo-mod-03'] = {
    titulo: 'Simetria em relação aos eixos',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 3',
    moduloAnterior: 'Geometria • Módulo 2 — Plano cartesiano e simetria na origem',

    revisaoSlide: {
      kicker: 'Revisão • Geometria • Módulo 2',
      titulo: 'Plano cartesiano e simetria na origem',
      mapaSvg: mapaMental({
        aria: 'Mapa mental de revisão sobre plano cartesiano e simetria na origem',
        accent: '#0891b2',
        accentSoft: '#cffafe',
        accentDark: '#155e75',
        centro1: 'Plano &',
        centro2: 'Origem • Geo Mód. 2',
        ramos: [
          { cor: '#0891b2', corEsc: '#155e75', fundo: '#ecfeff', titulo: '1. Par ordenado (x, y)', l1: 'x = eixo horizontal (abscissa).', l2: 'y = eixo vertical (ordenada).' },
          { cor: '#2563eb', corEsc: '#1e40af', fundo: '#eff6ff', titulo: '2. Os 4 quadrantes', l1: '1º (+,+)  •  2º (−,+)', l2: '3º (−,−)  •  4º (+,−)' },
          { cor: '#ea580c', corEsc: '#9a3412', fundo: '#fff7ed', titulo: '3. Sobre os eixos', l1: 'x = 0 → está sobre o eixo Oy.', l2: 'y = 0 → está sobre o eixo Ox.' },
          { cor: '#7c3aed', corEsc: '#5b21b6', fundo: '#f5f3ff', titulo: '4. Simetria na origem', l1: '(x, y) → (−x, −y)', l2: 'Troca o sinal de AMBAS as coord.' }
        ]
      }),
      pontos: [
        '<strong>Ordem importa:</strong> <code>(3, 2)</code> e <code>(2, 3)</code> ocupam lugares diferentes no plano cartesiano.',
        '<strong>Pontos nos eixos:</strong> se uma coordenada for zero, o ponto não pertence a nenhum quadrante.',
        '<strong>Novidade de hoje:</strong> na reflexão em um eixo (<code>Ox</code> ou <code>Oy</code>), apenas <strong>uma</strong> coordenada troca de sinal!'
      ]
    },

    abertura: [
      {
        id: 'g03-a01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 30,
        q: 'Qual alternativa apresenta os sinais de <strong>(x, y)</strong> no <strong>4º quadrante</strong>?',
        alts: ['(+, −)', '(−, +)', '(−, −)', '(+, +)'],
        correta: 0,
        res: 'No 4º quadrante (à direita e abaixo da origem), x é positivo e y é negativo: (+, −).'
      },
      {
        id: 'g03-a02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 30,
        q: 'Qual é o ponto simétrico de <strong>(−2, 5)</strong> em relação à <strong>origem (0, 0)</strong>?',
        alts: ['(2, 5)', '(−2, −5)', '(2, −5)', '(5, −2)'],
        correta: 2,
        res: 'Na simetria na origem, trocam-se ambos os sinais: (−2, 5) → (2, −5).'
      },
      {
        id: 'g03-a03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 30,
        q: 'Onde está localizado o ponto <strong>K(−6, 0)</strong> no plano cartesiano?',
        alts: ['No 2º quadrante.', 'Sobre o eixo horizontal Ox.', 'No 3º quadrante.', 'Sobre o eixo vertical Oy.'],
        correta: 1,
        res: 'Como a ordenada y é igual a 0, o ponto está exatamente sobre o eixo Ox (à esquerda do zero).'
      },
      {
        id: 'g03-a04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 30,
        q: 'No par ordenado <strong>(−3, 7)</strong>, qual valor indica o deslocamento na direção <strong>vertical</strong>?',
        alts: ['−3', '10', '4', '7'],
        correta: 3,
        res: 'A segunda coordenada (y = 7) indica o deslocamento vertical (para cima do eixo Ox).'
      },
      {
        id: 'g03-a05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 3',
        tempo: 30,
        q: 'Ao dobrar uma folha quadriculada exatamente sobre o eixo horizontal <strong>Ox</strong>, um ponto que estava <strong>acima</strong> do eixo vai parar:',
        alts: [
          'Do lado oposto (esquerda/direita) acima do eixo.',
          'Na origem (0, 0).',
          'Exatamente abaixo do eixo, mantendo a mesma distância horizontal.',
          'No mesmo lugar.'
        ],
        correta: 2,
        res: 'Dobrar sobre Ox reflete de cima para baixo: a coordenada x permanece igual e apenas o y troca de sinal.'
      },
      {
        id: 'g03-a06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 60,
        q: 'Por que os pares ordenados <strong>(2, −4)</strong> e <strong>(−4, 2)</strong> <strong>não</strong> representam o mesmo ponto?',
        alts: [
          'Porque o 1º valor é sempre x e o 2º é sempre y; (2, −4) está no 4º Q e (−4, 2) está no 2º Q.',
          'Porque têm sinais iguais.',
          'Porque ambos ficam na origem.',
          'Porque números negativos não entram no eixo x.'
        ],
        correta: 0,
        res: 'A ordem define a posição: trocar x e y muda o quadrante e a localização do ponto.'
      },
      {
        id: 'g03-a07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 60,
        q: 'Qual é o ponto médio do segmento que liga <strong>P(−3, 4)</strong> ao seu simétrico na origem <strong>P′(3, −4)</strong>?',
        alts: ['(0, 4)', '(−3, 0)', '(3, 4)', '(0, 0)'],
        correta: 3,
        res: 'Todo ponto e seu simétrico na origem têm sempre O(0, 0) como ponto médio.'
      },
      {
        id: 'g03-a08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 2',
        tempo: 60,
        q: 'Se <strong>x = 0</strong> e <strong>y ≠ 0</strong>, sobre qual elemento do plano cartesiano está o ponto?',
        alts: ['No 1º quadrante', 'Sobre o eixo Oy', 'Sobre o eixo Ox', 'Na origem'],
        correta: 1,
        res: 'Quando x = 0 não há deslocamento lateral: o ponto fica sobre o eixo vertical Oy.'
      }
    ],

    fechamento: [
      {
        id: 'g03-f01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 30,
        q: 'Na reflexão (simetria) de um ponto <strong>(x, y)</strong> em relação ao eixo horizontal <strong>Ox</strong>, obtemos:',
        alts: ['(x, −y)', '(−x, y)', '(−x, −y)', '(y, x)'],
        correta: 0,
        res: 'Refletir em Ox mantém x fixo e inverte apenas o sinal de y: (x, y) → (x, −y).'
      },
      {
        id: 'g03-f02',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 30,
        q: 'Na reflexão (simetria) de um ponto <strong>(x, y)</strong> em relação ao eixo vertical <strong>Oy</strong>, obtemos:',
        alts: ['(−y, −x)', '(x, −y)', '(−x, −y)', '(−x, y)'],
        correta: 3,
        res: 'Refletir em Oy mantém y fixo e inverte apenas o sinal de x: (x, y) → (−x, y).'
      },
      {
        id: 'g03-f03',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 30,
        q: 'Observe o ponto <strong>A(3, 4)</strong> refletido em relação ao eixo <strong>Ox</strong>. Quais são as coordenadas de <strong>A′</strong>?',
        svg: SVG_G03_OX,
        alts: ['(−3, 4)', '(3, −4)', '(−3, −4)', '(4, 3)'],
        correta: 1,
        res: 'No eixo Ox, x = 3 continua igual e y = 4 vira −4: A′(3, −4).'
      },
      {
        id: 'g03-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 30,
        q: 'Qual é o simétrico do ponto <strong>B(−5, 2)</strong> em relação ao eixo vertical <strong>Oy</strong>?',
        alts: ['(5, −2)', '(−5, −2)', '(5, 2)', '(2, −5)'],
        correta: 2,
        res: 'Na reflexão em Oy, trocamos apenas o sinal de x: −5 vira +5 e y = 2 permanece → (5, 2).'
      },
      {
        id: 'g03-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 30,
        q: 'O ponto <strong>P(4, 0)</strong> está sobre o eixo <strong>Ox</strong>. Qual é o seu simétrico em relação ao próprio eixo <strong>Ox</strong>?',
        alts: ['(−4, 0)', '(0, 4)', '(0, −4)', '(4, 0)'],
        correta: 3,
        res: 'Qualquer ponto sobre o espelho (eixo de reflexão) permanece imóvel: (4, −0) = (4, 0).'
      },
      {
        id: 'g03-f06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 30,
        q: 'Um ponto no <strong>1º quadrante</strong> refletido no eixo <strong>Oy</strong> vai parar em qual quadrante?',
        alts: ['2º quadrante', '1º quadrante', '3º quadrante', '4º quadrante'],
        correta: 0,
        res: 'Oy é o eixo vertical: cruza da direita (+, +) para a esquerda (−, +), caindo no 2º quadrante.'
      },
      {
        id: 'g03-f07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 60,
        q: 'No plano cartesiano abaixo, o triângulo <strong>A(1, 1), B(4, 1), C(2, 3)</strong> foi refletido no eixo <strong>Oy</strong>. Quais são os vértices do triângulo laranja?',
        svg: SVG_G03_OY,
        alts: [
          'A′(1, −1), B′(4, −1), C′(2, −3)',
          'A′(−1, −1), B′(−4, −1), C′(−2, −3)',
          'A′(−1, 1), B′(−4, 1), C′(−2, 3)',
          'A′(−1, 1), B′(−2, 3), C′(−4, 2)'
        ],
        correta: 2,
        res: 'Aplicando (x, y) → (−x, y) a cada vértice: A′(−1, 1), B′(−4, 1) e C′(−2, 3).'
      },
      {
        id: 'g03-f08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 60,
        q: 'Quando refletimos um triângulo no eixo <strong>Ox</strong>, o que acontece com o <strong>comprimento dos lados</strong> e com a <strong>área</strong>?',
        alts: [
          'Ambos dobram de tamanho.',
          'Ambos permanecem exatamente iguais (a reflexão é uma isometria).',
          'Ambos caem pela metade.',
          'A área muda de sinal e fica negativa.'
        ],
        correta: 1,
        res: 'Reflexões preservam medidas de lados, ângulos, perímetro e área; apenas mudam a posição/orientação.'
      },
      {
        id: 'g03-f09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 60,
        q: 'Qual é a distância, em unidades, entre o ponto <strong>A(3, 4)</strong> e seu simétrico em relação ao eixo <strong>Ox</strong>, <strong>A′(3, −4)</strong>?',
        svg: SVG_G03_OX,
        alts: ['4 unidades', '6 unidades', '7 unidades', '8 unidades'],
        correta: 3,
        res: 'A está 4 unidades acima de Ox e A′ está 4 unidades abaixo: distância total = 4 + 4 = 8 unidades.'
      },
      {
        id: 'g03-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 60,
        q: 'Os pontos <strong>(−2, 3)</strong> e <strong>(−2, −3)</strong> são simétricos em relação a qual referência?',
        alts: ['Ao eixo Oy', 'Ao eixo Ox', 'À origem (0, 0)', 'Não são simétricos.'],
        correta: 1,
        res: 'Como x = −2 se manteve igual e apenas y trocou de sinal (3 ↔ −3), o eixo de simetria é Ox.'
      },
      {
        id: 'g03-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 90,
        q: 'Um ponto <strong>M</strong> foi refletido no eixo <strong>Ox</strong> e gerou <strong>M′(−3, −4)</strong>. Quais eram as coordenadas de <strong>M</strong> e qual é a distância entre <strong>M e M′</strong>?',
        svg: SVG_G03_PONTO_M,
        alts: [
          'M(−3, 4) e distância 8',
          'M(3, −4) e distância 6',
          'M(3, 4) e distância 10',
          'M(−3, 4) e distância 4'
        ],
        correta: 0,
        res: 'Invertendo a reflexão em Ox, recuperamos M(−3, 4). Como estão a 4 unidades de cada lado de Ox, distância = 4 + 4 = 8.'
      },
      {
        id: 'g03-f12',
        nivel: 'dificil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 3',
        tempo: 90,
        q: 'Um ponto <strong>S(a, b)</strong> pertence ao eixo <strong>Oy</strong> e não é a origem. Qual afirmação é <strong>sempre verdadeira</strong>?',
        alts: [
          'Ele muda de posição ao ser refletido em Oy.',
          'Ele permanece no mesmo lugar ao ser refletido em Ox.',
          'Ele permanece no mesmo lugar ao ser refletido em Oy, mas troca de lado ao ser refletido em Ox.',
          'Seu simétrico em Ox é (−a, −b) com a ≠ 0.'
        ],
        correta: 2,
        res: 'Sobre Oy temos a = 0 e b ≠ 0: em Oy dá (−0, b) = (0, b) (fixo); em Ox dá (0, −b) (vai para o lado oposto).'
      }
    ]
  };

  // =========================================================================
  // 7. GEOMETRIA — CAP. 1 — MÓD. 04 (CONT): Ampliação e redução no plano
  // =========================================================================
  var SVG_G04_RET_K2 = planoCartesiano({
    aria: 'Retângulo original de lados 2 por 1 ampliado com fator k = 2 para lados 4 por 2',
    rx: 7, ry: 5, step: 17, tickStep: 2, cy: 118, H: 226,
    polys: [
      { pts: [[1, 1], [3, 1], [3, 2], [1, 2]], fill: '#2563eb', stroke: '#1d4ed8', fo: 0.28, label: 'F', lx: 2, ly: 1.32, lfs: 10 },
      { pts: [[2, 2], [6, 2], [6, 4], [2, 4]], fill: '#10b981', stroke: '#047857', fo: 0.18, dash: '5 3', label: 'F′ (k = 2)', lx: 4, ly: 3.1, lfs: 10.5 }
    ],
    pts: [
      { x: 1, y: 1, color: '#1d4ed8', r: 3.5 },
      { x: 3, y: 1, color: '#1d4ed8', r: 3.5 },
      { x: 3, y: 2, color: '#1d4ed8', r: 3.5 },
      { x: 1, y: 2, color: '#1d4ed8', r: 3.5 },
      { x: 2, y: 2, color: '#047857', r: 3.5 },
      { x: 6, y: 2, color: '#047857', r: 3.5 },
      { x: 6, y: 4, color: '#047857', r: 3.5 },
      { x: 2, y: 4, color: '#047857', r: 3.5 }
    ],
    badge: 'Fator k = 2', bbg: '#ecfdf5', bbd: '#6ee7b7', bfg: '#065f46', bw: 82
  });

  var SVG_G04_ESCALA_AREA =
    '<svg viewBox="0 0 420 148" width="420" height="148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação de um quadrado 1 por 1 com sua ampliação 3 por 3 contendo 9 quadradinhos">' +
      '<rect x="0" y="0" width="420" height="148" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      // Quadrado original 1x1
      '<rect x="64" y="64" width="30" height="30" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<text x="79" y="114" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">Original (1×1)</text>' +
      '<text x="79" y="128" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10.5" font-weight="600" fill="#475569">Área = 1 u²</text>' +
      // Seta k = 3
      '<line x1="126" y1="79" x2="202" y2="79" stroke="#0f172a" stroke-width="2.2"/>' +
      '<polygon points="208,79 197,73 197,85" fill="#0f172a"/>' +
      '<text x="164" y="70" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="900" fill="#047857">k = 3</text>' +
      // Quadrado ampliado 3x3 com grade
      '<rect x="236" y="24" width="90" height="90" fill="#a7f3d0" stroke="#047857" stroke-width="2"/>' +
      '<line x1="266" y1="24" x2="266" y2="114" stroke="#059669" stroke-width="1.3"/>' +
      '<line x1="296" y1="24" x2="296" y2="114" stroke="#059669" stroke-width="1.3"/>' +
      '<line x1="236" y1="54" x2="326" y2="54" stroke="#059669" stroke-width="1.3"/>' +
      '<line x1="236" y1="84" x2="326" y2="84" stroke="#059669" stroke-width="1.3"/>' +
      '<text x="281" y="131" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" font-weight="800" fill="#065f46">Ampliado (3×3): 9 u²</text>' +
      wm(412, 141) +
    '</svg>';

  window.CMAT_ARENA_BANCO['7ef-l01-geo-mod-04'] = {
    titulo: 'Ampliação e redução no plano',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 4',
    moduloAnterior: 'Geometria • Módulo 3 — Simetria em relação aos eixos',

    revisaoSlide: {
      kicker: 'Revisão • Geometria • Módulo 3',
      titulo: 'Simetria em relação aos eixos',
      mapaSvg: mapaMental({
        aria: 'Mapa mental de revisão sobre simetria em relação aos eixos Ox e Oy',
        accent: '#ea580c',
        accentSoft: '#ffedd5',
        accentDark: '#9a3412',
        centro1: 'Simetria nos',
        centro2: 'Eixos • Geo Mód. 3',
        ramos: [
          { cor: '#16a34a', corEsc: '#166534', fundo: '#f0fdf4', titulo: '1. Reflexão em Ox', l1: '(x, y) → (x, −y)', l2: 'Mantém x; inverte apenas y.' },
          { cor: '#2563eb', corEsc: '#1e40af', fundo: '#eff6ff', titulo: '2. Reflexão em Oy', l1: '(x, y) → (−x, y)', l2: 'Mantém y; inverte apenas x.' },
          { cor: '#7c3aed', corEsc: '#5b21b6', fundo: '#f5f3ff', titulo: '3. Pontos imóveis', l1: 'Sobre Ox → fixo na reflexão em Ox.', l2: 'Sobre Oy → fixo na reflexão em Oy.' },
          { cor: '#dc2626', corEsc: '#991b1b', fundo: '#fef2f2', titulo: '4. Isometria', l1: 'Lados, ângulos e área não mudam.', l2: 'Apenas a posição/orientação muda.' }
        ]
      }),
      pontos: [
        '<strong>Dica de memória:</strong> refletiu no eixo <code>Ox</code>? O <code>x</code> fica quieto. Refletiu em <code>Oy</code>? O <code>y</code> fica quieto!',
        '<strong>Distância dobrada:</strong> um ponto a <em>d</em> unidades do eixo fica a <em>2d</em> unidades de sua imagem refletida.',
        '<strong>Novidade de hoje:</strong> vamos multiplicar <code>(x, y)</code> por um fator <strong>k</strong> para <em>ampliar</em> ou <em>reduzir</em> figuras!'
      ]
    },

    abertura: [
      {
        id: 'g04-a01',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 30,
        q: 'Qual é o simétrico de <strong>P(2, 5)</strong> em relação ao eixo horizontal <strong>Ox</strong>?',
        alts: ['(2, −5)', '(−2, 5)', '(−2, −5)', '(5, 2)'],
        correta: 0,
        res: 'Na reflexão em Ox, mantemos x = 2 e invertemos y = 5 → (2, −5).'
      },
      {
        id: 'g04-a02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 30,
        q: 'Qual é o simétrico de <strong>Q(−3, −4)</strong> em relação ao eixo vertical <strong>Oy</strong>?',
        alts: ['(3, 4)', '(−3, 4)', '(3, −4)', '(−4, −3)'],
        correta: 2,
        res: 'Na reflexão em Oy, trocamos apenas o sinal de x: (−3, −4) → (3, −4).'
      },
      {
        id: 'g04-a03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 30,
        q: 'O que acontece com o <strong>perímetro</strong> e a <strong>área</strong> de um polígono quando o refletimos no eixo <strong>Ox</strong>?',
        alts: [
          'Ficam negativos.',
          'Ambos permanecem iguais.',
          'Ambos dobram.',
          'O perímetro muda, mas a área fica igual.'
        ],
        correta: 1,
        res: 'A reflexão apenas espelha a figura, preservando integralmente suas dimensões, perímetro e área.'
      },
      {
        id: 'g04-a04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 30,
        q: 'Qual ponto permanece <strong>exatamente no mesmo lugar</strong> ao ser refletido no eixo <strong>Oy</strong>?',
        alts: ['(3, 0)', '(−5, 1)', '(2, 2)', '(0, −7)'],
        correta: 3,
        res: 'Pontos com x = 0 estão sobre o próprio eixo Oy, portanto não se movem na reflexão em Oy.'
      },
      {
        id: 'g04-a05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 4',
        tempo: 30,
        q: 'Quando ampliamos uma fotografia sem distorcer o rosto da pessoa, o que permanece igual?',
        alts: [
          'A largura em centímetros.',
          'A área total em cm².',
          'A proporção entre as medidas e o formato (ângulos).',
          'O perímetro da moldura.'
        ],
        correta: 2,
        res: 'Uma ampliação proporcional multiplica todas as dimensões pelo mesmo fator, mantendo a forma e os ângulos.'
      },
      {
        id: 'g04-a06',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 60,
        q: 'Os pontos <strong>(5, −2)</strong> e <strong>(−5, −2)</strong> são simétricos em relação a quê?',
        alts: ['Ao eixo Oy', 'Ao eixo Ox', 'À origem', 'Não há simetria.'],
        correta: 0,
        res: 'A coordenada y = −2 se manteve igual e x trocou de sinal (5 ↔ −5) → simetria no eixo Oy.'
      },
      {
        id: 'g04-a07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 60,
        q: 'Qual é a distância entre o ponto <strong>A(−4, 2)</strong> e seu simétrico em relação ao eixo <strong>Oy</strong>?',
        alts: ['2 unidades', '4 unidades', '6 unidades', '8 unidades'],
        correta: 3,
        res: 'O simétrico em Oy é A′(4, 2). De −4 até +4 há 8 unidades de distância.'
      },
      {
        id: 'g04-a08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 3',
        tempo: 60,
        q: 'Qual é a principal diferença entre refletir <strong>(x, y)</strong> em <strong>Ox</strong> e refletir na <strong>origem</strong>?',
        alts: [
          'Em Ox mudam os dois sinais; na origem só muda x.',
          'Em Ox só muda o sinal de y; na origem mudam os sinais de x e de y.',
          'São transformações exatamente iguais.',
          'Na origem a figura reduz de tamanho.'
        ],
        correta: 1,
        res: 'Ox: (x, −y). Oy: (−x, y). Origem: (−x, −y).'
      }
    ],

    fechamento: [
      {
        id: 'g04-f01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 30,
        q: 'Ao multiplicar as coordenadas <strong>(x, y)</strong> de um polígono por um fator positivo <strong>k</strong>, quando ocorre uma <strong>redução</strong>?',
        alts: ['Quando 0 < k < 1', 'Quando k > 1', 'Quando k = 1', 'Quando k = 2'],
        correta: 0,
        res: 'Fatores positivos menores que 1 (como 0,5 ou 1/3) encolhem as medidas da figura, gerando redução.'
      },
      {
        id: 'g04-f02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 30,
        q: 'Um ponto <strong>A(2, −3)</strong> tem suas coordenadas multiplicadas por <strong>k = 3</strong>. Qual é o novo ponto <strong>A′</strong>?',
        alts: ['(5, 0)', '(2, −9)', '(6, −3)', '(6, −9)'],
        correta: 3,
        res: 'Multiplicamos ambas as coordenadas por 3: (2 × 3, −3 × 3) = (6, −9).'
      },
      {
        id: 'g04-f03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 30,
        q: 'Ao ampliar um triângulo com fator <strong>k = 2</strong>, o que acontece com seus <strong>ângulos internos</strong>?',
        alts: [
          'Todos os ângulos dobram.',
          'Todos os ângulos permanecem exatamente iguais.',
          'Apenas o maior ângulo dobra.',
          'Os ângulos caem pela metade.'
        ],
        correta: 1,
        res: 'Ampliações e reduções preservam o formato (semelhança): os ângulos internos não mudam.'
      },
      {
        id: 'g04-f04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 30,
        q: 'Se os lados de uma figura são multiplicados pelo fator <strong>k</strong>, por quanto ficam multiplicados o <strong>perímetro</strong> e a <strong>área</strong>?',
        alts: [
          'Perímetro × k e Área × k',
          'Perímetro × k² e Área × k',
          'Perímetro × k e Área × k²',
          'Perímetro × 2k e Área × 2k'
        ],
        correta: 2,
        res: 'Perímetro é linear (× k) e área é bidimensional (× k²).'
      },
      {
        id: 'g04-f05',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 30,
        q: 'Um retângulo tem lados <strong>3 cm × 2 cm</strong> (perímetro 10 cm, área 6 cm²). Ele é ampliado com fator <strong>k = 2</strong>. Qual é a nova <strong>área</strong>?',
        alts: ['12 cm²', '18 cm²', '36 cm²', '24 cm²'],
        correta: 3,
        res: 'Com k = 2, a área multiplica por k² = 4: 6 × 4 = 24 cm². (Conferência: lados 6 × 4 → 24 cm².)'
      },
      {
        id: 'g04-f06',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 30,
        q: 'Observe o quadrado unitário ampliado com fator <strong>k = 3</strong>. Quantos quadradinhos unitários cabem na nova figura?',
        svg: SVG_G04_ESCALA_AREA,
        alts: ['9', '6', '3', '12'],
        correta: 0,
        res: 'Como a área cresce com o quadrado do fator: k² = 3² = 9 quadradinhos unitários.'
      },
      {
        id: 'g04-f07',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 60,
        q: 'Um quadrado de lado <strong>4 cm</strong> (área 16 cm²) sofre redução com fator <strong>k = 0,5</strong>. Quais serão seu novo <strong>perímetro</strong> e sua nova <strong>área</strong>?',
        alts: [
          'Perímetro 8 cm e Área 8 cm²',
          'Perímetro 4 cm e Área 4 cm²',
          'Perímetro 8 cm e Área 4 cm²',
          'Perímetro 16 cm e Área 8 cm²'
        ],
        correta: 2,
        res: 'Novo lado = 4 × 0,5 = 2 cm. Perímetro = 4 × 2 = 8 cm (× 0,5). Área = 2² = 4 cm² (× 0,25).'
      },
      {
        id: 'g04-f08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 60,
        q: 'Uma figura foi ampliada e sua <strong>área ficou 9 vezes maior</strong>. Qual foi o fator de ampliação <strong>k</strong> dos seus lados?',
        alts: ['k = 4,5', 'k = 3', 'k = 9', 'k = 81'],
        correta: 1,
        res: 'Se k² = 9 (com k > 0), então k = 3: os lados e o perímetro triplicaram.'
      },
      {
        id: 'g04-f09',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 60,
        q: 'Um triângulo retângulo de lados <strong>3, 4 e 5</strong> (perímetro 12, área 6) foi ampliado com fator <strong>k = 3</strong>. Qual alternativa traz o novo <strong>perímetro</strong> e a nova <strong>área</strong>?',
        alts: ['Perímetro 36 e Área 18', 'Perímetro 18 e Área 54', 'Perímetro 108 e Área 54', 'Perímetro 36 e Área 54'],
        correta: 3,
        res: 'Perímetro: 12 × 3 = 36. Área: 6 × 3² = 6 × 9 = 54.'
      },
      {
        id: 'g04-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 60,
        q: 'Um estudante somou <strong>+2</strong> em todas as coordenadas (x + 2, y + 2) achando que isso ampliaria a figura. O que realmente aconteceu?',
        alts: [
          'A figura dobrou de tamanho.',
          'A figura apenas mudou de lugar (translação), mantendo o mesmo tamanho.',
          'A figura foi reduzida pela metade.',
          'A figura virou um segmento.'
        ],
        correta: 1,
        res: 'Somar uma constante desloca a figura (translação). Para ampliar ou reduzir, é necessário MULTIPLICAR pelo fator k.'
      },
      {
        id: 'g04-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 90,
        q: 'O retângulo <strong>F</strong> abaixo tem vértices <strong>(1, 1), (3, 1), (3, 2), (1, 2)</strong> e foi ampliado com <strong>k = 2</strong> gerando <strong>F′</strong>. Qual é o <strong>perímetro</strong> e a <strong>área</strong> de <strong>F′</strong>?',
        svg: SVG_G04_RET_K2,
        alts: [
          'Perímetro 12 e Área 8',
          'Perímetro 12 e Área 4',
          'Perímetro 6 e Área 8',
          'Perímetro 24 e Área 16'
        ],
        correta: 0,
        res: 'F′ tem vértices (2, 2), (6, 2), (6, 4), (2, 4): largura 4 e altura 2 → Perímetro = 2(4 + 2) = 12 e Área = 4 × 2 = 8 u².'
      },
      {
        id: 'g04-f12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 4',
        tempo: 90,
        q: 'Em um desenho técnico, uma praça triangular tinha área de <strong>8 cm²</strong>. Ela foi ampliada com fator <strong>k = 2,5</strong>. Qual será sua nova área?',
        alts: ['20 cm²', '40 cm²', '50 cm²', '64 cm²'],
        correta: 2,
        res: 'A área é multiplicada por k² = (2,5)² = 6,25. Logo, 8 × 6,25 = 50 cm².'
      }
    ]
  };

  // =========================================================================
  // 8. GEOMETRIA — CAP. 1 — MÓD. 05 (CONT): Combinação de simetrias
  // =========================================================================
  var SVG_G05_OX_OY = planoCartesiano({
    aria: 'Ponto P(3, 2) refletido em Ox para P1(3, −2) e depois em Oy para P2(−3, −2)',
    rx: 5, ry: 4, step: 20, tickStep: 1, cy: 112, H: 226,
    lines: [
      { x1: 3, y1: 2, x2: 3, y2: -2, stroke: '#16a34a', sw: 1.8, dash: '4 3' },
      { x1: 3, y1: -2, x2: -3, y2: -2, stroke: '#2563eb', sw: 1.8, dash: '4 3' },
      { x1: 3, y1: 2, x2: -3, y2: -2, stroke: '#dc2626', sw: 1.5, dash: '2 4' }
    ],
    pts: [
      { x: 3, y: 2, label: 'P(3, 2)', color: '#7c3aed', dy: -9 },
      { x: 3, y: -2, label: 'P₁(3, −2)', color: '#16a34a', dy: 15 },
      { x: -3, y: -2, label: 'P₂(?)', color: '#dc2626', dy: 15 }
    ]
  });

  var SVG_G05_K_NEG = planoCartesiano({
    aria: 'Retângulo original de 2 por 1 no primeiro quadrante transformado por fator k = −2 para o terceiro quadrante',
    rx: 7, ry: 5, step: 17, tickStep: 2, cy: 110, H: 226,
    polys: [
      { pts: [[1, 1], [3, 1], [3, 2], [1, 2]], fill: '#2563eb', stroke: '#1d4ed8', fo: 0.28, label: 'F', lx: 2, ly: 1.32, lfs: 10 },
      { pts: [[-2, -2], [-6, -2], [-6, -4], [-2, -4]], fill: '#e11d48', stroke: '#9f1239', fo: 0.2, dash: '5 3', label: 'F′', lx: -4, ly: -3.2, lfs: 10.5 }
    ],
    pts: [
      { x: 1, y: 1, color: '#1d4ed8', r: 3.3 },
      { x: 3, y: 2, color: '#1d4ed8', r: 3.3 },
      { x: -2, y: -2, color: '#9f1239', r: 3.3 },
      { x: -6, y: -4, color: '#9f1239', r: 3.3 }
    ],
    badge: 'Fator k = −2', bbg: '#fff1f2', bbd: '#fda4af', bfg: '#9f1239', bw: 86
  });

  window.CMAT_ARENA_BANCO['7ef-l01-geo-mod-05'] = {
    titulo: 'Combinação de simetrias',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 5',
    moduloAnterior: 'Geometria • Módulo 4 — Ampliação e redução no plano',

    revisaoSlide: {
      kicker: 'Revisão • Geometria • Módulo 4',
      titulo: 'Ampliação e redução no plano',
      mapaSvg: mapaMental({
        aria: 'Mapa mental de revisão sobre ampliação e redução no plano cartesiano',
        accent: '#db2777',
        accentSoft: '#fce7f3',
        accentDark: '#831843',
        centro1: 'Ampliação &',
        centro2: 'Redução • Geo Mód. 4',
        ramos: [
          { cor: '#db2777', corEsc: '#9d174d', fundo: '#fdf2f8', titulo: '1. Multiplicar por k', l1: '(x, y) → (k·x, k·y)', l2: 'Somar não amplia: só translada!' },
          { cor: '#059669', corEsc: '#065f46', fundo: '#ecfdf5', titulo: '2. Efeito do fator k', l1: 'k > 1: ampliação.', l2: '0 < k < 1: redução.' },
          { cor: '#2563eb', corEsc: '#1e40af', fundo: '#eff6ff', titulo: '3. O que muda × k', l1: 'Lados e perímetro × k.', l2: 'Ângulos internos NÃO mudam!' },
          { cor: '#ea580c', corEsc: '#9a3412', fundo: '#fff7ed', titulo: '4. Atenção à área', l1: 'Área multiplica por k²!', l2: 'Ex.: k = 3 → área × 9.' }
        ]
      }),
      pontos: [
        '<strong>Multiplica, nunca soma:</strong> ampliar por 2 significa fazer <code>(2x, 2y)</code>, mantendo a proporção e os ângulos.',
        '<strong>Efeito quadrado na área:</strong> se o lado dobra (<code>k = 2</code>), a área fica <strong>4×</strong> maior (<code>k² = 4</code>).',
        '<strong>Gran finale do capítulo:</strong> vamos combinar reflexões (<code>Ox + Oy</code>) e usar fator <strong>k negativo</strong> (<code>k &lt; 0</code>)!'
      ]
    },

    abertura: [
      {
        id: 'g05-a01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 30,
        q: 'Qual fator positivo <strong>k</strong> produz uma <strong>ampliação</strong> de uma figura no plano cartesiano?',
        alts: ['k = 2,5', 'k = 0,8', 'k = 1', 'k = 0,5'],
        correta: 0,
        res: 'Para ampliar uma figura, o fator positivo precisa ser maior que 1 (k > 1).'
      },
      {
        id: 'g05-a02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 30,
        q: 'Multiplicando as coordenadas de <strong>A(−2, 3)</strong> por <strong>k = 4</strong>, obtemos:',
        alts: ['(2, 7)', '(−8, 3)', '(−8, 12)', '(−2, 12)'],
        correta: 2,
        res: 'Multiplicamos ambas as coordenadas por 4: (−2 × 4, 3 × 4) = (−8, 12).'
      },
      {
        id: 'g05-a03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 30,
        q: 'Ao multiplicar os lados de um polígono por <strong>k = 2</strong>, o <strong>perímetro</strong> multiplica por:',
        alts: ['1', '2', '4', '8'],
        correta: 1,
        res: 'O perímetro cresce na mesma razão k dos lados: se os lados dobram, o perímetro dobra.'
      },
      {
        id: 'g05-a04',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 30,
        q: 'E a <strong>área</strong> desse mesmo polígono, quando <strong>k = 2</strong>, multiplica por:',
        alts: ['2', '8', '6', '4'],
        correta: 3,
        res: 'A área cresce com o quadrado do fator: k² = 2² = 4 vezes.'
      },
      {
        id: 'g05-a05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 30,
        q: 'O que acontece quando multiplicamos todas as coordenadas de uma figura por <strong>k = 1</strong>?',
        alts: [
          'A figura dobra de tamanho.',
          'A figura reduz à metade.',
          'A figura permanece exatamente igual (congruente).',
          'A figura reflete na origem.'
        ],
        correta: 2,
        res: 'O número 1 é o elemento neutro da multiplicação: (1 · x, 1 · y) = (x, y).'
      },
      {
        id: 'g05-a06',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 60,
        q: 'Um quadrado de lado <strong>6 cm</strong> (área 36 cm²) é reduzido com fator <strong>k = 1/3</strong>. Qual será sua nova <strong>área</strong>?',
        alts: ['4 cm²', '6 cm²', '9 cm²', '12 cm²'],
        correta: 0,
        res: 'Novo lado = 6 ÷ 3 = 2 cm → nova área = 2² = 4 cm² (ou 36 × (1/3)² = 36/9 = 4 cm²).'
      },
      {
        id: 'g05-a07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'revisao_anterior',
        origemLabel: 'Revisão Geo Mód. 4',
        tempo: 60,
        q: 'Uma figura foi reduzida e seu <strong>perímetro caiu pela metade</strong>. O que aconteceu com sua <strong>área</strong>?',
        alts: [
          'Caiu pela metade (÷ 2).',
          'Ficou igual.',
          'Ficou oito vezes menor (÷ 8).',
          'Caiu para um quarto (÷ 4).'
        ],
        correta: 3,
        res: 'Perímetro pela metade indica k = 1/2. Logo, a área é multiplicada por (1/2)² = 1/4.'
      },
      {
        id: 'g05-a08',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'autoral_piloto',
        origemLabel: 'Resgate Geo Mód. 5',
        tempo: 60,
        q: 'Multiplicar um ponto <strong>(x, y)</strong> por <strong>k = −1</strong> resulta em <strong>(−x, −y)</strong>. Essa transformação é igual a:',
        alts: [
          'Uma reflexão apenas em Ox.',
          'Uma simetria em relação à origem (sem mudar o tamanho).',
          'Uma reflexão apenas em Oy.',
          'Uma ampliação.'
        ],
        correta: 1,
        res: 'Multiplicar por −1 preserva o tamanho (|−1| = 1) e troca os sinais de x e y — exatamente a simetria na origem!'
      }
    ],

    fechamento: [
      {
        id: 'g05-f01',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 30,
        q: 'Aplicar uma reflexão no eixo <strong>Ox</strong> seguida de uma reflexão no eixo <strong>Oy</strong> equivale a qual transformação única?',
        alts: [
          'Simetria em relação à origem (x, y) → (−x, −y).',
          'Voltar ao ponto original.',
          'Ampliação com fator k = 2.',
          'Apenas uma reflexão em Ox.'
        ],
        correta: 0,
        res: 'Passo a passo: (x, y) → (x, −y) → (−x, −y), que é exatamente a simetria na origem.'
      },
      {
        id: 'g05-f02',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 30,
        q: 'No gráfico abaixo, <strong>P(3, 2)</strong> foi refletido em <strong>Ox</strong> formando <strong>P₁</strong> e depois em <strong>Oy</strong> formando <strong>P₂</strong>. Quais são as coordenadas de <strong>P₂</strong>?',
        svg: SVG_G05_OX_OY,
        alts: ['(−3, 2)', '(3, −2)', '(−2, −3)', '(−3, −2)'],
        correta: 3,
        res: 'P(3, 2) → Ox: P₁(3, −2) → Oy: P₂(−3, −2).'
      },
      {
        id: 'g05-f03',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 30,
        q: 'O que acontece se aplicarmos <strong>duas reflexões seguidas no mesmo eixo</strong> (por exemplo, Ox e depois Ox novamente)?',
        alts: [
          'A figura vai parar na origem.',
          'A figura retorna exatamente à posição inicial.',
          'A figura dobra de tamanho.',
          'A figura troca de eixo para Oy.'
        ],
        correta: 1,
        res: 'Aplicar a mesma reflexão duas vezes desfaz a inversão: (x, y) → (x, −y) → (x, y).'
      },
      {
        id: 'g05-f04',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 30,
        q: 'Um ponto <strong>A(2, −3)</strong> tem suas coordenadas multiplicadas por <strong>k = −1</strong>. Qual é sua nova posição?',
        alts: ['(2, 3)', '(−2, −3)', '(−2, 3)', '(−3, 2)'],
        correta: 2,
        res: 'Multiplicar por −1 inverte ambos os sinais: (2 × (−1), −3 × (−1)) = (−2, 3).'
      },
      {
        id: 'g05-f05',
        nivel: 'facil',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 30,
        q: 'Se mudarmos a ordem e fizermos <strong>primeiro Oy e depois Ox</strong>, o ponto final será diferente de fazer <strong>primeiro Ox e depois Oy</strong>?',
        alts: [
          'Sim, um termina no 2º Q e outro no 4º Q.',
          'Não, ambas voltam para (x, y).',
          'Sim, só funcionam juntas na origem.',
          'Não, a ordem não altera o resultado: ambas chegam a (−x, −y).'
        ],
        correta: 3,
        res: 'Ox e Oy atuam em coordenadas independentes: (−x, y) → (−x, −y) dá o mesmo que (x, −y) → (−x, −y).'
      },
      {
        id: 'g05-f06',
        nivel: 'facil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 30,
        q: 'Qual é o resultado de multiplicar o ponto <strong>B(−1, 3)</strong> por <strong>k = −2</strong>?',
        alts: ['(2, −6)', '(−2, 6)', '(2, 6)', '(−2, −6)'],
        correta: 0,
        res: 'Fazendo a multiplicação com sinais: (−1) × (−2) = +2 e 3 × (−2) = −6 → (2, −6).'
      },
      {
        id: 'g05-f07',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 60,
        q: 'Quando multiplicamos uma figura por um fator negativo <strong>k = −2</strong>, quais são os <strong>dois efeitos simultâneos</strong>?',
        svg: SVG_G05_K_NEG,
        alts: [
          'Reduz à metade e reflete em Ox.',
          'Mantém o tamanho e reflete em Oy.',
          'Amplia as dimensões por 2 e aplica simetria em relação à origem.',
          'Deixa a área negativa.'
        ],
        correta: 2,
        res: 'O sinal negativo aplica simetria na origem (−1) e o módulo |−2| = 2 amplia todos os lados pelo dobro!'
      },
      {
        id: 'g05-f08',
        nivel: 'media',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 60,
        q: 'Na figura acima, o retângulo <strong>F</strong> (2 × 1, área 2) foi transformado por <strong>k = −2</strong> gerando <strong>F′</strong>. Quais são o <strong>perímetro</strong> e a <strong>área</strong> de <strong>F′</strong>?',
        svg: SVG_G05_K_NEG,
        alts: [
          'Perímetro −12 e Área −8',
          'Perímetro 12 e Área 8',
          'Perímetro 12 e Área −8',
          'Perímetro 6 e Área 4'
        ],
        correta: 1,
        res: 'Medidas geométricas são sempre positivas: perímetro × |−2| = 6 × 2 = 12 e área × (−2)² = 2 × 4 = 8 u².'
      },
      {
        id: 'g05-f09',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 60,
        q: 'Uma figura é multiplicada por <strong>k = −0,5</strong>. O que acontece com seu <strong>tamanho</strong> e sua <strong>área</strong>?',
        alts: [
          'Amplia 2 vezes; área × 4.',
          'A área é multiplicada por −0,5.',
          'Mantém o tamanho e só troca de quadrante.',
          'Reduz à metade (e inverte pela origem); área × 0,25 (um quarto).'
        ],
        correta: 3,
        res: '|−0,5| = 0,5 reduz os lados à metade, o sinal (−) reflete na origem e a área multiplica por (−0,5)² = 0,25.'
      },
      {
        id: 'g05-f10',
        nivel: 'media',
        tipo: 'conceitual',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 60,
        q: 'Um ponto no <strong>2º quadrante</strong> sofre uma reflexão em <strong>Ox</strong> e depois é multiplicado por <strong>k = −1</strong>. Em qual quadrante ele termina?',
        alts: ['2º quadrante', '1º quadrante', '3º quadrante', '4º quadrante'],
        correta: 1,
        res: '2º Q (−, +) → Ox: (−, −) → k = −1: (+, +), que é o 1º quadrante! (Equivale a uma reflexão em Oy.)'
      },
      {
        id: 'g05-f11',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 90,
        q: 'O triângulo <strong>A(1, 2), B(3, 1), C(2, 4)</strong> sofre reflexão em <strong>Ox</strong> e, em seguida, multiplicação por <strong>k = −2</strong>. Quais são os novos vértices?',
        alts: [
          'A′(−2, 4), B′(−6, 2), C′(−4, 8)',
          'A′(2, −4), B′(6, −2), C′(4, −8)',
          'A′(−2, −4), B′(−6, −2), C′(−4, −8)',
          'A′(−1, 2), B′(−3, 1), C′(−2, 4)'
        ],
        correta: 0,
        res: 'Ox: (1, −2), (3, −1), (2, −4). Depois × (−2): A′(−2, 4), B′(−6, 2), C′(−4, 8). (Equivale a Oy + k = 2!)'
      },
      {
        id: 'g05-f12',
        nivel: 'dificil',
        tipo: 'procedimental',
        origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Geo Mód. 5',
        tempo: 90,
        q: 'Partindo do ponto <strong>P(−2, 3)</strong>, execute na ordem:<br/>1º) Reflexão em <strong>Oy</strong> • 2º) Multiplicação por <strong>k = −2</strong> • 3º) Reflexão em <strong>Ox</strong>.<br/>Qual é o ponto final?',
        alts: ['(4, −6)', '(−4, −6)', '(−4, 6)', '(4, 6)'],
        correta: 2,
        res: 'Passo a passo: (−2, 3) → Oy: (2, 3) → × (−2): (−4, −6) → Ox: (−4, 6).'
      }
    ]
  };
})();
