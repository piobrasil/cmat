/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (8º Ano • Coleção Infinito 2027)
   Bloco 4 (índices 48..63): Livro 5 (Mód. 89–102), Livro 6 (Mód. 103–120)
   e Livro 7 (Mód. 121–124) • 16 módulos (4 openers + 12 regulares) • 288q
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
      '<rect x="322" y="96" width="216" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#FFFFFF">' + esc(titulo) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#DBEAFE">' + esc(sub) + '</text>';
    for (var i = 0; i < ramos.length; i++) {
      var r = ramos[i];
      var cx = r.x + 106;
      body +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="212" height="' + r.h + '" rx="12" fill="' + r.bg + '" stroke="' + r.bd + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (r.y + 24) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="900" fill="' + r.t + '">' + esc(r.d[0]) + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="600" fill="#1E293B">' + esc(r.d[1]) + '</text>' +
        '<text x="' + cx + '" y="' + (r.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="' + r.c + '">' + esc(r.d[2]) + '</text>';
    }
    body += '<text x="846" y="268" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.74">Prof. Pedro Ivo Brasil</text>';
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' + body + '</svg>';
  }

  // Cards algébricos ou resumo em destaque (420 x 144)
  function mkCards(aria, titulo, cards, nota) {
    var n = cards.length;
    var gap = 10, pad = 20;
    var cw = (420 - pad * 2 - gap * (n - 1)) / n;
    var s = '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + esc(titulo) + '</text>';
    for (var i = 0; i < n; i++) {
      var c = cards[i];
      var x = pad + i * (cw + gap);
      s += '<rect x="' + x.toFixed(1) + '" y="36" width="' + cw.toFixed(1) + '" height="68" rx="9" fill="' + (c.bg || '#eff6ff') + '" stroke="' + (c.bd || '#93c5fd') + '" stroke-width="1.6"/>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="56" text-anchor="middle" font-family="' + FONT + '" font-size="10.2" font-weight="800" fill="' + (c.tc || '#1e3a8a') + '">' + esc(c.t) + '</text>';
      s += '<text x="' + (x + cw / 2).toFixed(1) + '" y="86" text-anchor="middle" font-family="' + MONO + '" font-size="' + (c.fs || 15) + '" font-weight="900" fill="' + (c.vc || '#1d4ed8') + '">' + esc(c.v) + '</text>';
    }
    if (nota) {
      s += '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="10.6" font-weight="700" fill="#475569">' + esc(nota) + '</text>';
    }
    return svgWrap(420, 144, aria, s);
  }

  // Diagrama de polígono genérico com rótulos de vértices e textos extras (420 x 164)
  function mkPoli(aria, o) {
    var s = '';
    if (o.titulo) {
      s += '<text x="210" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.2" font-weight="800" fill="#0f172a">' + esc(o.titulo) + '</text>';
    }
    if (o.extra) s += o.extra;
    var polys = o.polys || [];
    for (var p = 0; p < polys.length; p++) {
      var pg = polys[p];
      var str = [];
      for (var k = 0; k < pg.pts.length; k++) str.push(pg.pts[k][0] + ',' + pg.pts[k][1]);
      s += '<polygon points="' + str.join(' ') + '" fill="' + (pg.fill || '#dbeafe') + '" fill-opacity="' + (pg.op || '0.55') + '" stroke="' + (pg.stroke || '#1d4ed8') + '" stroke-width="' + (pg.sw || 2.2) + '"' + (pg.dash ? ' stroke-dasharray="5 3"' : '') + '/>';
    }
    var segs = o.segs || [];
    for (var j = 0; j < segs.length; j++) {
      var sg = segs[j];
      s += '<line x1="' + sg.x1 + '" y1="' + sg.y1 + '" x2="' + sg.x2 + '" y2="' + sg.y2 + '" stroke="' + (sg.cor || '#dc2626') + '" stroke-width="' + (sg.sw || 1.8) + '"' + (sg.dash ? ' stroke-dasharray="5 3"' : '') + '/>';
    }
    var rects = o.angRet || [];
    for (var r = 0; r < rects.length; r++) {
      var rt = rects[r];
      s += '<rect x="' + rt[0] + '" y="' + rt[1] + '" width="' + (rt[2] || 10) + '" height="' + (rt[3] || 10) + '" fill="none" stroke="' + (rt[4] || '#dc2626') + '" stroke-width="1.5"/>';
    }
    var lbls = o.lbls || [];
    for (var i = 0; i < lbls.length; i++) {
      var lb = lbls[i];
      s += '<text x="' + lb.x + '" y="' + lb.y + '" text-anchor="' + (lb.ta || 'middle') + '" font-family="' + (lb.mono ? MONO : FONT) + '" font-size="' + (lb.fs || 11.5) + '" font-weight="' + (lb.fw || 800) + '" fill="' + (lb.c || '#0f172a') + '">' + esc(lb.t) + '</text>';
    }
    return svgWrap(420, o.h || 164, aria, s);
  }

  // Plano cartesiano (420 x 216) com malha, eixos, retas, polígonos e pontos
  function mkCart(aria, o) {
    var W = 420, H = 216;
    var xmin = o.xmin, xmax = o.xmax, ymin = o.ymin, ymax = o.ymax;
    var sc = o.s || 18;
    var ox = (o.ox !== undefined) ? o.ox : 210;
    var oy = (o.oy !== undefined) ? o.oy : 112;
    function PX(x) { return ox + x * sc; }
    function PY(y) { return oy - y * sc; }
    var left = PX(xmin), right = PX(xmax), top = PY(ymax), bot = PY(ymin);
    var s = '<rect x="' + left + '" y="' + top + '" width="' + (right - left) + '" height="' + (bot - top) + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';
    var x, y;
    for (x = xmin; x <= xmax; x++) {
      s += '<line x1="' + PX(x) + '" y1="' + top + '" x2="' + PX(x) + '" y2="' + bot + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    for (y = ymin; y <= ymax; y++) {
      s += '<line x1="' + left + '" y1="' + PY(y) + '" x2="' + right + '" y2="' + PY(y) + '" stroke="#e2e8f0" stroke-width="1"/>';
    }
    s += '<line x1="' + (left - 6) + '" y1="' + oy + '" x2="' + (right + 10) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<polygon points="' + (right + 15) + ',' + oy + ' ' + (right + 8) + ',' + (oy - 3.6) + ' ' + (right + 8) + ',' + (oy + 3.6) + '" fill="#0f172a"/>' +
      '<text x="' + (right + 21) + '" y="' + (oy + 4) + '" font-family="' + FONT + '" font-size="11.5" font-weight="800" font-style="italic" fill="#0f172a">x</text>';
    s += '<line x1="' + ox + '" y1="' + (bot + 6) + '" x2="' + ox + '" y2="' + (top - 10) + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<polygon points="' + ox + ',' + (top - 15) + ' ' + (ox - 3.6) + ',' + (top - 8) + ' ' + (ox + 3.6) + ',' + (top - 8) + '" fill="#0f172a"/>' +
      '<text x="' + (ox + 8) + '" y="' + (top - 6) + '" font-family="' + FONT + '" font-size="11.5" font-weight="800" font-style="italic" fill="#0f172a">y</text>';
    var tStep = o.tStep || 2;
    for (x = xmin; x <= xmax; x++) {
      if (x === 0) continue;
      s += '<line x1="' + PX(x) + '" y1="' + (oy - 2.5) + '" x2="' + PX(x) + '" y2="' + (oy + 2.5) + '" stroke="#334155" stroke-width="1.1"/>';
      if (x % tStep === 0) {
        s += '<text x="' + PX(x) + '" y="' + (oy + 12) + '" text-anchor="middle" font-family="' + FONT + '" font-size="8.6" font-weight="700" fill="#475569">' + (x < 0 ? '−' + Math.abs(x) : x) + '</text>';
      }
    }
    for (y = ymin; y <= ymax; y++) {
      if (y === 0) continue;
      s += '<line x1="' + (ox - 2.5) + '" y1="' + PY(y) + '" x2="' + (ox + 2.5) + '" y2="' + PY(y) + '" stroke="#334155" stroke-width="1.1"/>';
      if (y % tStep === 0) {
        s += '<text x="' + (ox - 5) + '" y="' + (PY(y) + 3) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.6" font-weight="700" fill="#475569">' + (y < 0 ? '−' + Math.abs(y) : y) + '</text>';
      }
    }
    s += '<text x="' + (ox - 5) + '" y="' + (oy + 11) + '" text-anchor="end" font-family="' + FONT + '" font-size="8.4" font-weight="800" fill="#dc2626">0</text>';
    var r, g, j, i, k;
    if (o.retas) {
      for (r = 0; r < o.retas.length; r++) {
        var rt = o.retas[r];
        s += '<line x1="' + PX(rt.x1) + '" y1="' + PY(rt.y1) + '" x2="' + PX(rt.x2) + '" y2="' + PY(rt.y2) + '" stroke="' + (rt.cor || '#2563eb') + '" stroke-width="' + (rt.sw || 2.2) + '"' + (rt.dash ? ' stroke-dasharray="6 3"' : '') + '/>';
        if (rt.lbl) {
          s += '<text x="' + PX(rt.lx) + '" y="' + PY(rt.ly) + '" text-anchor="' + (rt.ta || 'start') + '" font-family="' + FONT + '" font-size="9.5" font-weight="800" fill="' + (rt.cor || '#1d4ed8') + '">' + esc(rt.lbl) + '</text>';
        }
      }
    }
    if (o.polis) {
      for (g = 0; g < o.polis.length; g++) {
        var pg = o.polis[g];
        var str = [];
        for (k = 0; k < pg.pts.length; k++) str.push(PX(pg.pts[k][0]) + ',' + PY(pg.pts[k][1]));
        s += '<polygon points="' + str.join(' ') + '" fill="' + (pg.fill || '#3b82f6') + '" fill-opacity="' + (pg.op || '0.25') + '" stroke="' + (pg.stroke || '#1d4ed8') + '" stroke-width="2"' + (pg.dash ? ' stroke-dasharray="4 2"' : '') + '/>';
      }
    }
    if (o.segs) {
      for (j = 0; j < o.segs.length; j++) {
        var sg = o.segs[j];
        var x1 = PX(sg.x1), y1 = PY(sg.y1), x2 = PX(sg.x2), y2 = PY(sg.y2);
        s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (sg.cor || '#d97706') + '" stroke-width="2"' + (sg.dash ? ' stroke-dasharray="4 2"' : '') + '/>';
        if (sg.arrow) {
          var ang = Math.atan2(y2 - y1, x2 - x1);
          var ax = x2 - 7 * Math.cos(ang - 0.45), ay = y2 - 7 * Math.sin(ang - 0.45);
          var bx = x2 - 7 * Math.cos(ang + 0.45), by = y2 - 7 * Math.sin(ang + 0.45);
          s += '<polygon points="' + x2 + ',' + y2 + ' ' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' ' + bx.toFixed(1) + ',' + by.toFixed(1) + '" fill="' + (sg.cor || '#d97706') + '"/>';
        }
      }
    }
    if (o.pts) {
      for (i = 0; i < o.pts.length; i++) {
        var p = o.pts[i];
        s += '<circle cx="' + PX(p.x) + '" cy="' + PY(p.y) + '" r="' + (p.r || 4.8) + '" fill="' + (p.cor || '#1d4ed8') + '" stroke="#fff" stroke-width="1.5"/>';
        if (p.lbl) {
          s += '<text x="' + (PX(p.x) + (p.dx !== undefined ? p.dx : 8)) + '" y="' + (PY(p.y) + (p.dy !== undefined ? p.dy : -6)) + '" text-anchor="' + (p.ta || 'start') + '" font-family="' + FONT + '" font-size="9.8" font-weight="900" fill="' + (p.cor || '#1e3a8a') + '">' + esc(p.lbl) + '</text>';
        }
      }
    }
    if (o.tag) {
      s += '<text x="14" y="18" font-family="' + FONT + '" font-size="10" font-weight="800" fill="#334155">' + esc(o.tag) + '</text>';
    }
    return svgWrap(W, H, aria, s);
  }

  // Diagrama de duas bombas/torneiras enchendo um reservatório (420 x 144)
  function mkTanque(aria, tA, tB, resLbl) {
    var s =
      '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">TRABALHO CONJUNTO: VAZÃO SOMADA</text>' +
      '<rect x="30" y="42" width="118" height="32" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>' +
      '<text x="89" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#1d4ed8">' + esc(tA) + '</text>' +
      '<rect x="30" y="84" width="118" height="32" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>' +
      '<text x="89" y="104" text-anchor="middle" font-family="' + FONT + '" font-size="10.8" font-weight="800" fill="#047857">' + esc(tB) + '</text>' +
      '<line x1="148" y1="58" x2="196" y2="58" stroke="#3b82f6" stroke-width="3"/>' +
      '<polygon points="204,58 194,53 194,63" fill="#3b82f6"/>' +
      '<line x1="148" y1="100" x2="196" y2="100" stroke="#10b981" stroke-width="3"/>' +
      '<polygon points="204,100 194,95 194,105" fill="#10b981"/>' +
      '<rect x="208" y="38" width="108" height="82" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2.2"/>' +
      '<rect x="210" y="66" width="104" height="52" rx="4" fill="#93c5fd" opacity="0.65"/>' +
      '<text x="262" y="96" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="900" fill="#1e3a8a">1 tanque</text>' +
      '<rect x="328" y="54" width="76" height="50" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>' +
      '<text x="366" y="75" text-anchor="middle" font-family="' + FONT + '" font-size="9.8" font-weight="800" fill="#92400e">JUNTAS</text>' +
      '<text x="366" y="94" text-anchor="middle" font-family="' + MONO + '" font-size="12" font-weight="900" fill="#b45309">' + esc(resLbl) + '</text>';
    return svgWrap(420, 144, aria, s);
  }

  // Diagrama de barras de ângulos ou partes iguais (420 x 144)
  function mkFrota(aria, nCarros, nMotos, rodas) {
    var s =
      '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">MODELAGEM DE SISTEMA 2×2</text>' +
      '<rect x="24" y="38" width="118" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>' +
      '<text x="83" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1e3a8a">CARROS (4 rodas)</text>' +
      '<text x="83" y="92" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#1d4ed8">' + esc(nCarros) + '</text>' +
      '<rect x="151" y="38" width="118" height="72" rx="10" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.6"/>' +
      '<text x="210" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#5b21b6">MOTOS (2 rodas)</text>' +
      '<text x="210" y="92" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#6d28d9">' + esc(nMotos) + '</text>' +
      '<rect x="278" y="38" width="118" height="72" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>' +
      '<text x="337" y="60" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#065f46">TOTAL DE RODAS</text>' +
      '<text x="337" y="92" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#047857">' + esc(rodas) + '</text>' +
      '<text x="210" y="128" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569">Monte uma equação para a contagem e outra para as rodas</text>';
    return svgWrap(420, 144, aria, s);
  }

  // =========================================================================
  // [48] Livro 5 • Cap. 13 • Módulos 89 e 90
  // Multiplicação e divisão de frações algébricas (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l05-mod-89-90'] = {
    titulo: 'Multiplicação e divisão de frações algébricas',
    referencia: 'Livro 5 • Grupo 5 • Módulos 89 e 90',
    moduloAnterior: 'Módulos 86 a 88',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 86 a 88',
      titulo: 'O Essencial: MMC de Polinômios e Adição/Subtração de Frações Algébricas',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 86 a 88: MMC de polinômios e adição e subtração de frações algébricas',
        'MMC e Soma/Sub.', 'Frações algébricas (C.E.)',
        ['1. MMC DE MONÔMIOS', 'MMC dos coeficientes', 'Maior expoente das letras'],
        ['2. MMC DE POLINÔMIOS', 'Fatore cada denominador', 'Comuns e não comuns'],
        ['3. MESMO DENOMINADOR', 'Divide pelo antigo', 'Multiplica pelo numerador'],
        ['4. SINAL DE MENOS', 'Antes de fração inteira', 'Use parênteses no topo']
      ),
      pontos: [
        'Para achar o <strong>MMC de polinômios</strong>, fatore cada denominador e multiplique fatores comuns e não comuns com o <strong>maior expoente</strong>.',
        'Na adição e subtração, reduza ao <strong>mesmo denominador</strong> dividindo o MMC pelo denominador antigo e multiplicando pelo numerador.',
        'Cuidado com o sinal <strong>−</strong> antes de uma fração: use parênteses para distribuir o sinal em <strong>todos</strong> os termos do numerador.'
      ]
    },

    abertura: [
      {
        id: 'm89-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 30,
        q: 'Qual é a regra correta para calcular o <strong>MMC entre monômios</strong> como 4x² e 6xy?',
        alts: [
          'Somar os coeficientes e repetir apenas as letras comuns.',
          'Multiplicar o MMC dos coeficientes pelas letras comuns e não comuns de maior expoente.',
          'Calcular o MDC dos coeficientes e usar o menor expoente de cada letra.',
          'Dividir o maior coeficiente pelo menor e cancelar as letras repetidas.'
        ],
        correta: 1,
        res: 'No MMC de monômios, tomamos o MMC dos coeficientes (12) e cada fator literal com o maior expoente: 12x²y.'
      },
      {
        id: 'm89-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 30,
        q: 'O <strong>MMC(4x², 6xy)</strong> é igual a:',
        alts: ['12x²y', '24xy', '2x', '10x³y'],
        correta: 0,
        res: 'MMC(4, 6) = 12; maior expoente de x é x² e aparece y: resultado 12x²y.'
      },
      {
        id: 'm89-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 30,
        q: 'Para somar frações algébricas com <strong>denominadores diferentes</strong>, o primeiro passo é:',
        alts: [
          'Somar numerador com numerador e denominador com denominador.',
          'Inverter a segunda fração antes de operar.',
          'Fatorar os denominadores e determinar o MMC entre eles.',
          'Cancelar as incógnitas iguais em diagonais.'
        ],
        correta: 2,
        res: 'Só podemos somar ou subtrair frações quando estão reduzidas ao mesmo denominador (o MMC).'
      },
      {
        id: 'm89-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 30,
        q: 'Qual é o resultado simplificado de <strong>' + F('3', 'x') + ' + ' + F('5', '2x') + '</strong> (para x ≠ 0)?',
        alts: [F('8', '3x'), F('8', '2x'), F('11', 'x'), F('11', '2x')],
        correta: 3,
        res: 'MMC(x, 2x) = 2x. Logo (2·3 + 1·5)/(2x) = (6 + 5)/(2x) = 11/(2x).'
      },
      {
        id: 'm89-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 30,
        q: 'Na expressão <strong>' + F('5', 'x') + ' − ' + F('x + 2', 'x') + '</strong>, por que devemos usar parênteses em <strong>−(x + 2)</strong>?',
        alts: [
          'Porque o sinal negativo altera o sinal de todos os termos do numerador.',
          'Porque o denominador também deve trocar de sinal.',
          'Porque só é possível subtrair se x for negativo.',
          'Apenas para deixar a expressão mais longa.'
        ],
        correta: 0,
        res: 'A barra de fração funciona como parênteses: 5 − (x + 2) = 5 − x − 2 = 3 − x.'
      },
      {
        id: 'm89-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 60,
        q: 'O <strong>MMC(x² − 1, x + 1)</strong> vale <strong>x² − 1</strong> porque:',
        alts: [
          'x² − 1 é menor que x + 1 para qualquer valor de x.',
          'Os dois polinômios não possuem fatores em comum.',
          'Fatorando, x² − 1 = (x + 1)(x − 1), que já contém o fator (x + 1).',
          'Basta somar os dois termos constantes.'
        ],
        correta: 2,
        res: 'Como x + 1 é divisor de x² − 1 = (x + 1)(x − 1), o MMC é o próprio x² − 1.'
      },
      {
        id: 'm89-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 60,
        q: 'Efetuando <strong>' + F('2', 'x') + ' + ' + F('3', 'x + 1') + '</strong> (x ≠ 0 e x ≠ −1), obtemos:',
        alts: [
          F('5', '2x + 1'),
          F('5x + 2', 'x(x + 1)'),
          F('5x + 3', 'x(x + 1)'),
          F('6', 'x(x + 1)')
        ],
        correta: 1,
        res: 'MMC = x(x + 1). Numerador: 2(x + 1) + 3x = 2x + 2 + 3x = 5x + 2.'
      },
      {
        id: 'm89-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 86–88', tempo: 60,
        q: 'Ao reduzir <strong>' + F('1', 'a') + ' + ' + F('1', 'b') + '</strong> ao MMC, qual é a <strong>condição de existência</strong> dessa soma?',
        alts: ['a + b ≠ 0', 'a = b', 'a ≠ 0 e b ≠ 0 apenas se a = 1', 'a ≠ 0 e b ≠ 0'],
        correta: 3,
        res: 'Nenhum denominador pode se anular, portanto precisamos de a ≠ 0 e b ≠ 0.'
      }
    ],

    fechamento: [
      {
        id: 'm89-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Para multiplicar duas frações algébricas <strong>' + F('A', 'B') + ' · ' + F('C', 'D') + '</strong>, devemos:',
        alts: [
          'Calcular primeiro o MMC de B e D.',
          'Multiplicar A por D e B por C.',
          'Multiplicar numerador por numerador e denominador por denominador.',
          'Somar A + C e manter o maior denominador.'
        ],
        correta: 2,
        res: 'A multiplicação de frações é direta: (A · C) / (B · D), sem necessidade de MMC.'
      },
      {
        id: 'm89-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Por que convém <strong>fatorar e cancelar</strong> fatores comuns antes de multiplicar frações algébricas?',
        alts: [
          'Para evitar expressões gigantes e simplificar o cálculo desde o início.',
          'Porque a multiplicação só funciona com polinômios fatorados.',
          'Para eliminar a necessidade de condição de existência.',
          'Para transformar a multiplicação em adição.'
        ],
        correta: 0,
        res: 'Fatorar e cancelar fatores comuns entre qualquer numerador e qualquer denominador reduz muito o trabalho.'
      },
      {
        id: 'm89-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Na divisão <strong>' + F('A', 'B') + ' ÷ ' + F('C', 'D') + '</strong>, qual é o procedimento correto?',
        alts: [
          'Inverter a primeira fração e dividir pela segunda.',
          'Conservar a primeira fração e multiplicar pelo inverso da segunda.',
          'Multiplicar as duas frações diretamente sem inverter.',
          'Inverter ambas as frações e somar.'
        ],
        correta: 1,
        res: 'Dividir por C/D equivale a multiplicar pela fração inversa D/C: (A/B) · (D/C).'
      },
      {
        id: 'm89-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Na divisão <strong>' + F('A', 'B') + ' ÷ ' + F('C', 'D') + '</strong>, além de <strong>B ≠ 0</strong> e <strong>D ≠ 0</strong>, qual outra restrição é obrigatória?',
        alts: ['A ≠ 0', 'A ≠ C', 'B = D', 'C ≠ 0'],
        correta: 3,
        res: 'Ao inverter C/D para D/C, C passa a ser denominador, exigindo C ≠ 0 (não se divide por zero).'
      },
      {
        id: 'm89-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'Simplificando o produto <strong>' + F('3x', '4') + ' · ' + F('8', '9x') + '</strong> (x ≠ 0), obtemos:',
        svg: mkCards('Produto de frações algébricas 3x/4 vezes 8/9x', 'CANCELE ANTES DE MULTIPLICAR', [
          { t: '1ª FRAÇÃO', v: '3x / 4', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: '2ª FRAÇÃO', v: '8 / 9x', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' },
          { t: 'SIMPLIFICADO', v: '?', bg: '#fffbeb', bd: '#f59e0b', tc: '#92400e', vc: '#b45309' }
        ], 'Cancele x com x, 3 com 9 e 8 com 4'),
        alts: [F('2', '3'), F('3', '2'), F('2x', '3'), F('24', '36x')],
        correta: 0,
        res: 'Cancelando x com x: (3/4)·(8/9) = (1/1)·(2/3) = 2/3.'
      },
      {
        id: 'm89-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 30,
        q: 'O resultado de <strong>' + F('a²', 'b') + ' ÷ ' + F('a', 'b²') + '</strong> (a ≠ 0, b ≠ 0) é:',
        alts: [F('a', 'b'), 'a³b³', F('1', 'ab'), 'ab'],
        correta: 3,
        res: 'Conserva a primeira e multiplica pelo inverso: (a²/b) · (b²/a) = ab.'
      },
      {
        id: 'm89-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'Um aluno afirmou que <strong>' + F('x + 3', 'x') + ' · ' + F('x', 'x − 3') + ' = −1</strong>. Onde está o erro?',
        alts: [
          'Deveria cancelar x com x e obter +1.',
          'Cancelou (x + 3) com (x − 3), mas esses binômios não são opostos nem iguais.',
          'Esqueceu de calcular o MMC dos denominadores.',
          'A resposta correta é x² − 9.'
        ],
        correta: 1,
        res: 'Cancelando x com x, resta (x + 3)/(x − 3). Os fatores (x + 3) e (x − 3) não são iguais nem opostos.'
      },
      {
        id: 'm89-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'Efetuando e simplificando <strong>' + F('x² − 4', '2x') + ' · ' + F('4x', 'x + 2') + '</strong> (x ≠ 0, x ≠ −2), obtemos:',
        alts: ['x − 2', '2x + 4', '2x − 4', '4x − 8'],
        correta: 2,
        res: 'Fatorando x² − 4 = (x + 2)(x − 2), cancelamos (x + 2) e 2x: resta 2(x − 2) = 2x − 4.'
      },
      {
        id: 'm89-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'Qual é o quociente simplificado de <strong>' + F('x² − 9', 'x') + ' ÷ ' + F('x + 3', '2x') + '</strong> (x ≠ 0, x ≠ −3)?',
        alts: ['2x − 6', '2x + 6', F('x − 3', '2'), 'x − 3'],
        correta: 0,
        res: 'Invertendo: [(x + 3)(x − 3)/x] · [2x/(x + 3)]. Cancelando (x + 3) e x, resta 2(x − 3) = 2x − 6.'
      },
      {
        id: 'm89-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 60,
        q: 'Ao calcular <strong>' + F('x + 5', '2') + ' · ' + F('4', 'x + 5') + '</strong> (x ≠ −5), podemos cancelar os blocos <strong>(x + 5)</strong> porque:',
        alts: [
          'x + 5 é um termo somado em cada fração.',
          'Toda adição pode ser cancelada em multiplicações.',
          'x + 5 atua como fator inteiro no numerador e no denominador.',
          'O valor numérico de x precisa ser 5.'
        ],
        correta: 2,
        res: 'O binômio completo (x + 5) é fator multiplicativo do numerador e do denominador, permitindo cancelamento (resultado 2).'
      },
      {
        id: 'm89-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 90,
        q: 'Simplificando <strong>' + F('x² + 6x + 9', 'x² − 1') + ' ÷ ' + F('x + 3', 'x − 1') + '</strong> (x ≠ ±1, x ≠ −3), encontra-se:',
        alts: [F('x + 3', 'x − 1'), F('x − 3', 'x + 1'), F('x + 1', 'x + 3'), F('x + 3', 'x + 1')],
        correta: 3,
        res: 'Fatorando: [(x + 3)² / ((x + 1)(x − 1))] · [(x − 1)/(x + 3)]. Cancelando (x + 3) e (x − 1), sobra (x + 3)/(x + 1).'
      },
      {
        id: 'm89-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 89–90', tempo: 90,
        q: 'Para quais valores reais de <strong>x</strong> a expressão <strong>' + F('x − 2', 'x + 1') + ' ÷ ' + F('x − 4', 'x + 3') + '</strong> <strong>NÃO</strong> está definida?',
        alts: [
          'Apenas x = −1 e x = −3.',
          'x = −1, x = −3 e x = 4.',
          'x = 2, x = −1 e x = 4.',
          'Apenas x = 4.'
        ],
        correta: 1,
        res: 'Precisamos garantir x + 1 ≠ 0 (x ≠ −1), x + 3 ≠ 0 (x ≠ −3) e x − 4 ≠ 0 (x ≠ 4), pois (x − 4) vai ao denominador na inversão.'
      }
    ]
  };

  // =========================================================================
  // [49] Livro 5 • Cap. 14 • Módulos 91 a 93 (OPENER)
  // Quadriláteros e seus elementos
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l05-mod-91-93'] = {
    titulo: 'Quadriláteros e seus elementos',
    referencia: 'Livro 5 • Grupo 6 • Módulos 91 a 93',

    fechamento: [
      {
        id: 'm91-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 30,
        q: 'Quantas <strong>diagonais</strong> possui todo quadrilátero convexo?',
        alts: ['1 diagonal', '4 diagonais', '2 diagonais', '3 diagonais'],
        correta: 2,
        res: 'Todo quadrilátero convexo tem 4 vértices e exatamente 2 diagonais ligando vértices não consecutivos.'
      },
      {
        id: 'm91-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 30,
        q: 'Por que a <strong>soma dos ângulos internos</strong> de qualquer quadrilátero convexo é sempre <strong>360°</strong>?',
        svg: mkPoli('Quadrilátero convexo dividido por uma diagonal em dois triângulos', {
          titulo: '1 DIAGONAL = 2 TRIÂNGULOS',
          polys: [
            { pts: [[120, 44], [292, 36], [268, 128]], fill: '#dbeafe', stroke: '#1d4ed8' },
            { pts: [[120, 44], [268, 128], [98, 118]], fill: '#ede9fe', stroke: '#6d28d9' }
          ],
          segs: [{ x1: 120, y1: 44, x2: 268, y2: 128, cor: '#dc2626', sw: 2.2, dash: true }],
          lbls: [
            { x: 108, y: 40, t: 'A', c: '#0f172a' }, { x: 304, y: 36, t: 'B', c: '#0f172a' },
            { x: 280, y: 136, t: 'C', c: '#0f172a' }, { x: 86, y: 126, t: 'D', c: '#0f172a' },
            { x: 226, y: 74, t: '180°', c: '#1d4ed8', fs: 13 }, { x: 158, y: 104, t: '180°', c: '#6d28d9', fs: 13 }
          ]
        }),
        alts: [
          'Porque uma diagonal divide o quadrilátero em dois triângulos (180° + 180°).',
          'Porque todos os seus lados sempre têm a mesma medida.',
          'Porque cada ângulo mede obrigatoriamente 90°.',
          'Porque possui 4 lados paralelos dois a dois.'
        ],
        correta: 0,
        res: 'Uma diagonal parte um quadrilátero convexo em 2 triângulos, totalizando 2 × 180° = 360°.'
      },
      {
        id: 'm91-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 30,
        q: 'Qual é o critério usado para classificar um quadrilátero como <strong>paralelogramo</strong> ou <strong>trapézio</strong>?',
        alts: [
          'A quantidade de ângulos agudos.',
          'O paralelismo entre seus pares de lados opostos.',
          'O comprimento das diagonais.',
          'O valor do perímetro em centímetros.'
        ],
        correta: 1,
        res: 'Paralelogramos têm 2 pares de lados opostos paralelos; trapézios têm apenas 1 par (ou ao menos 1 par, conforme a convenção).'
      },
      {
        id: 'm91-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 30,
        q: 'A soma dos <strong>4 ângulos externos</strong> de um quadrilátero convexo é sempre:',
        alts: ['180°', '540°', '720°', '360°'],
        correta: 3,
        res: 'Em qualquer polígono convexo, a soma dos ângulos externos vale sempre 360°.'
      },
      {
        id: 'm91-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 30,
        q: 'Três ângulos internos de um quadrilátero medem <strong>85°</strong>, <strong>95°</strong> e <strong>100°</strong>. Quanto mede o quarto ângulo?',
        alts: ['80°', '90°', '70°', '100°'],
        correta: 0,
        res: '85° + 95° + 100° = 280°. Logo, o 4º ângulo é 360° − 280° = 80°.'
      },
      {
        id: 'm91-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 30,
        q: 'Os ângulos internos de um quadrilátero medem <strong>x</strong>, <strong>x + 20°</strong>, <strong>100°</strong> e <strong>80°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['60°', '70°', '80°', '100°'],
        correta: 2,
        res: '2x + 200° = 360° ⇒ 2x = 160° ⇒ x = 80°.'
      },
      {
        id: 'm91-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 60,
        q: 'Um estudante disse: <em>"Todo paralelogramo é um retângulo"</em>. Essa afirmação é:',
        alts: [
          'Verdadeira, pois todo paralelogramo tem 4 ângulos retos.',
          'Falsa: todo retângulo é paralelogramo, mas há paralelogramos sem ângulos de 90°.',
          'Verdadeira apenas quando as diagonais se cruzam.',
          'Falsa, porque retângulos não são quadriláteros.'
        ],
        correta: 1,
        res: 'Retângulos, losangos e quadrados são casos especiais de paralelogramos, mas a recíproca não vale.'
      },
      {
        id: 'm91-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 60,
        q: 'Um quadrilátero convexo tem ângulos internos proporcionais a <strong>1, 2, 3 e 4</strong>. Quanto mede o <strong>maior ângulo</strong>?',
        alts: ['108°', '120°', '144°', '160°'],
        correta: 2,
        res: 'k + 2k + 3k + 4k = 10k = 360° ⇒ k = 36°. O maior ângulo é 4k = 4 × 36° = 144°.'
      },
      {
        id: 'm91-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 60,
        q: 'Se três ângulos externos de um quadrilátero convexo medem <strong>110°</strong>, <strong>75°</strong> e <strong>95°</strong>, qual é a medida do <strong>ângulo interno</strong> adjacente ao quarto ângulo externo?',
        alts: ['80°', '100°', '90°', '110°'],
        correta: 1,
        res: 'O 4º ângulo externo mede 360° − (110° + 75° + 95°) = 80°. Seu interno adjacente é 180° − 80° = 100°.'
      },
      {
        id: 'm91-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 60,
        q: 'Sobre lados e vértices de um quadrilátero <strong>ABCD</strong>, é correto afirmar que:',
        alts: [
          'Os segmentos AB e CD são lados consecutivos.',
          'Os segmentos AC e BD são lados opostos.',
          'Os ângulos Â e B̂ são ângulos opostos.',
          'Os segmentos AB e CD são lados opostos.'
        ],
        correta: 3,
        res: 'Em ABCD, os lados opostos são AB e CD, e BC e AD; já AC e BD são as diagonais.'
      },
      {
        id: 'm91-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 90,
        q: 'Um quadrilátero convexo pode ter exatamente <strong>três ângulos internos obtusos</strong> (maiores que 90°)?',
        alts: [
          'Sim, por exemplo 100°, 100°, 100° e 60° (soma = 360°).',
          'Não, porque a soma ultrapassaria 360° em qualquer caso.',
          'Não, porque todo quadrilátero precisa de dois ângulos agudos.',
          'Sim, mas apenas se for um retângulo.'
        ],
        correta: 0,
        res: 'Três ângulos maiores que 90° podem somar menos de 360°, deixando o quarto ângulo agudo (ex.: 100°+100°+100°+60° = 360°).'
      },
      {
        id: 'm91-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 91–93', tempo: 90,
        q: 'Em um quadrilátero convexo, os ângulos medem <strong>2x − 10°</strong>, <strong>x + 30°</strong>, <strong>3x − 20°</strong> e <strong>x + 10°</strong>. O menor ângulo interno mede:',
        alts: ['70°', '50°', '80°', '60°'],
        correta: 3,
        res: '7x + 10° = 360° ⇒ 7x = 350° ⇒ x = 50°. Os ângulos são 90°, 80°, 130° e 60°, logo o menor mede 60°.'
      }
    ]
  };

  // =========================================================================
  // [50] Livro 5 • Cap. 14 • Módulos 94 a 96
  // Paralelogramos (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l05-mod-94-96'] = {
    titulo: 'Paralelogramos',
    referencia: 'Livro 5 • Grupo 6 • Módulos 94 a 96',
    moduloAnterior: 'Módulos 91 a 93',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 91 a 93',
      titulo: 'O Essencial: Quadriláteros e Seus Elementos',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 91 a 93: Quadriláteros e seus elementos',
        'Quadriláteros', '4 lados • 4 vértices • 2 diag.',
        ['1. SOMA INTERNA', '2 triângulos formados', 'Â + B̂ + Ĉ + D̂ = 360°'],
        ['2. SOMA EXTERNA', 'Sempre constante', 'e₁ + e₂ + e₃ + e₄ = 360°'],
        ['3. PARALELISMO', '2 pares paralelos → Paral.', '1 par paralelo → Trapézio'],
        ['4. CASOS ESPECIAIS', 'Retângulo, losango, quad.', 'São todos paralelogramos']
      ),
      pontos: [
        'Todo quadrilátero convexo possui <strong>4 lados, 4 vértices e 2 diagonais</strong>, dividindo-se em 2 triângulos.',
        'Tanto a <strong>soma dos ângulos internos</strong> quanto a <strong>soma dos ângulos externos</strong> é sempre <strong>360°</strong>.',
        'Classificamos os notáveis pelo paralelismo: <strong>2 pares</strong> (paralelogramos) e <strong>1 par</strong> (trapézios).'
      ]
    },

    abertura: [
      {
        id: 'm94-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 30,
        q: 'Qual é a soma dos <strong>ângulos internos</strong> de qualquer quadrilátero convexo?',
        alts: ['180°', '270°', '360°', '540°'],
        correta: 2,
        res: 'Dividido por uma diagonal em dois triângulos, um quadrilátero convexo sempre soma 360°.'
      },
      {
        id: 'm94-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 30,
        q: 'Um quadrilátero que possui <strong>dois pares de lados opostos paralelos</strong> é chamado de:',
        alts: ['Paralelogramo', 'Trapézio escaleno', 'Trapézio isósceles', 'Triângulo'],
        correta: 0,
        res: 'Por definição, paralelogramo é o quadrilátero convexo com dois pares de lados opostos paralelos.'
      },
      {
        id: 'm94-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 30,
        q: 'Se três ângulos internos de um quadrilátero medem <strong>90°</strong>, <strong>110°</strong> e <strong>70°</strong>, o quarto ângulo mede:',
        alts: ['80°', '100°', '70°', '90°'],
        correta: 3,
        res: '360° − (90° + 110° + 70°) = 360° − 270° = 90°.'
      },
      {
        id: 'm94-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 30,
        q: 'Quantas <strong>diagonais</strong> ligam vértices não consecutivos em um quadrilátero convexo?',
        alts: ['1', '2', '3', '4'],
        correta: 1,
        res: 'Um quadrilátero convexo tem exatamente 2 diagonais (AC e BD).'
      },
      {
        id: 'm94-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 30,
        q: 'A soma dos <strong>ângulos externos</strong> de um quadrilátero convexo é:',
        alts: ['360°', '180°', '90°', '720°'],
        correta: 0,
        res: 'A soma dos ângulos externos de qualquer polígono convexo é sempre 360°.'
      },
      {
        id: 'm94-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 60,
        q: 'Na árvore de classificação dos quadriláteros, retângulos, losangos e quadrados são:',
        alts: [
          'Tipos especiais de trapézios escalenos.',
          'Figuras fora do conjunto dos quadriláteros.',
          'Casos especiais de paralelogramos.',
          'Quadriláteros sem lados paralelos.'
        ],
        correta: 2,
        res: 'Todos os três possuem dois pares de lados opostos paralelos, logo são paralelogramos especiais.'
      },
      {
        id: 'm94-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 60,
        q: 'Os ângulos de um quadrilátero são <strong>x, x, 110° e 110°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['60°', '70°', '80°', '110°'],
        correta: 1,
        res: '2x + 220° = 360° ⇒ 2x = 140° ⇒ x = 70°.'
      },
      {
        id: 'm94-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 91–93', tempo: 60,
        q: 'Um quadrilátero convexo tem ângulos externos iguais. Quanto mede <strong>cada ângulo externo</strong>?',
        alts: ['45°', '60°', '120°', '90°'],
        correta: 3,
        res: '360° ÷ 4 = 90° cada ângulo externo.'
      }
    ],

    fechamento: [
      {
        id: 'm94-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 30,
        q: 'Em todo <strong>paralelogramo</strong>, os <strong>ângulos opostos</strong> são sempre:',
        alts: ['Suplementares (somam 180°).', 'Congruentes (têm a mesma medida).', 'Complementares (somam 90°).', 'Todos retos (90°).'],
        correta: 1,
        res: 'Em qualquer paralelogramo, ângulos opostos têm medidas iguais (Â = Ĉ e B̂ = D̂).'
      },
      {
        id: 'm94-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 30,
        q: 'Em todo paralelogramo, dois <strong>ângulos consecutivos</strong> (vizinhos) são sempre:',
        alts: ['Suplementares (somam 180°).', 'Congruentes.', 'Somam 90°.', 'Somam 360°.'],
        correta: 0,
        res: 'Por serem colaterais internos entre retas paralelas, dois ângulos consecutivos somam 180°.'
      },
      {
        id: 'm94-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 30,
        q: 'Qual propriedade vale para as <strong>diagonais</strong> de <strong>qualquer</strong> paralelogramo?',
        alts: [
          'Elas são sempre perpendiculares.',
          'Elas têm sempre o mesmo comprimento.',
          'Elas se cruzam exatamente nos seus pontos médios.',
          'Elas são sempre bissetrizes dos ângulos internos.'
        ],
        correta: 2,
        res: 'Em todo paralelogramo, AM = MC e BM = MD: as diagonais se cortam ao meio.'
      },
      {
        id: 'm94-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 30,
        q: 'Um ângulo interno de um paralelogramo mede <strong>65°</strong>. Quais são as medidas dos outros três ângulos?',
        svg: mkPoli('Paralelogramo ABCD com ângulo A igual a 65 graus', {
          titulo: 'PARALELOGRAMO ABCD',
          polys: [{ pts: [[98, 128], [282, 128], [326, 48], [142, 48]], fill: '#dbeafe', stroke: '#1d4ed8' }],
          lbls: [
            { x: 86, y: 136, t: 'A' }, { x: 294, y: 136, t: 'B' },
            { x: 338, y: 46, t: 'C' }, { x: 130, y: 46, t: 'D' },
            { x: 126, y: 118, t: '65°', c: '#dc2626', fs: 11.5 },
            { x: 298, y: 64, t: '?', c: '#1d4ed8', fs: 12 },
            { x: 266, y: 118, t: '?', c: '#6d28d9', fs: 12 }
          ]
        }),
        alts: ['65°, 125° e 125°', '65°, 65° e 165°', '115°, 115° e 115°', '65°, 115° e 115°'],
        correta: 3,
        res: 'O oposto também mede 65°, e os dois consecutivos medem 180° − 65° = 115° cada.'
      },
      {
        id: 'm94-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 30,
        q: 'Os <strong>lados opostos</strong> de qualquer paralelogramo são:',
        alts: ['Perpendiculares entre si.', 'Congruentes e paralelos.', 'Sempre diferentes.', 'Sempre iguais aos consecutivos.'],
        correta: 1,
        res: 'Lados opostos de um paralelogramo têm a mesma medida (AB = CD e AD = BC) e são paralelos.'
      },
      {
        id: 'm94-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 30,
        q: 'Um paralelogramo tem dois lados consecutivos medindo <strong>8 cm</strong> e <strong>5 cm</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['26 cm', '13 cm', '40 cm', '21 cm'],
        correta: 0,
        res: 'Os lados são 8, 5, 8 e 5 cm. Logo, o perímetro é 2 × (8 + 5) = 26 cm.'
      },
      {
        id: 'm94-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 60,
        q: 'Em um paralelogramo, dois ângulos <strong>consecutivos</strong> medem <strong>2x + 10°</strong> e <strong>3x − 30°</strong>. Qual é o valor de <strong>x</strong>?',
        alts: ['36°', '40°', '44°', '20°'],
        correta: 1,
        res: 'Consecutivos somam 180°: 5x − 20° = 180° ⇒ 5x = 200° ⇒ x = 40° (os ângulos são 90° e 90°).'
      },
      {
        id: 'm94-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 60,
        q: 'Um colega afirmou: <em>"Num paralelogramo qualquer, as duas diagonais sempre têm o mesmo tamanho."</em> Esse argumento está:',
        alts: [
          'Correto, pois se cruzam no ponto médio.',
          'Correto apenas para ângulos agudos.',
          'Incorreto: elas se cortam ao meio, mas só têm o mesmo tamanho em retângulos e quadrados.',
          'Incorreto: as diagonais nunca se cruzam dentro do paralelogramo.'
        ],
        correta: 2,
        res: 'Num paralelogramo inclinado, uma diagonal é visivelmente mais longa que a outra; a igualdade vale no retângulo e no quadrado.'
      },
      {
        id: 'm94-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 60,
        q: 'As diagonais de um paralelogramo ABCD cruzam-se em <strong>M</strong>. Se <strong>AM = 2x + 3</strong> e <strong>MC = 11</strong>, quanto vale <strong>AC</strong>?',
        alts: ['4', '14', '11', '22'],
        correta: 3,
        res: 'Como M é ponto médio, AM = MC = 11. Logo a diagonal inteira AC = 11 + 11 = 22.'
      },
      {
        id: 'm94-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 60,
        q: 'Se em um paralelogramo dois ângulos <strong>consecutivos</strong> forem <strong>iguais</strong>, essa figura passa a ser obrigatoriamente um:',
        alts: ['Retângulo', 'Trapézio isósceles', 'Triângulo retângulo', 'Losango não retângulo'],
        correta: 0,
        res: 'Se α + α = 180°, então α = 90°; logo todos os quatro ângulos internos medem 90° (é um retângulo).'
      },
      {
        id: 'm94-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 90,
        q: 'Em um paralelogramo, dois ângulos <strong>opostos</strong> medem <strong>4x − 15°</strong> e <strong>2x + 35°</strong>. Quanto mede o <strong>ângulo consecutivo</strong> a eles?',
        alts: ['85°', '75°', '105°', '95°'],
        correta: 3,
        res: 'Opostos são iguais: 4x − 15° = 2x + 35° ⇒ 2x = 50° ⇒ x = 25°. O ângulo é 4(25) − 15 = 85°; o consecutivo é 180° − 85° = 95°.'
      },
      {
        id: 'm94-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 94–96', tempo: 90,
        q: 'O perímetro de um paralelogramo é <strong>40 cm</strong> e um lado mede <strong>6 cm a mais</strong> que o outro. Quais são as medidas de dois lados consecutivos?',
        alts: ['17 cm e 23 cm', '10 cm e 10 cm', '7 cm e 13 cm', '8 cm e 14 cm'],
        correta: 2,
        res: 'Semiperímetro = 20 cm. Logo x + (x + 6) = 20 ⇒ 2x = 14 ⇒ x = 7 cm e o outro lado é 13 cm.'
      }
    ]
  };

  // =========================================================================
  // [51] Livro 5 • Cap. 14 • Módulos 97 a 99
  // Retângulo, losango e quadrado (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l05-mod-97-99'] = {
    titulo: 'Retângulo, losango e quadrado',
    referencia: 'Livro 5 • Grupo 6 • Módulos 97 a 99',
    moduloAnterior: 'Módulos 94 a 96',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 94 a 96',
      titulo: 'O Essencial: Paralelogramos',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 94 a 96: Paralelogramos',
        'Paralelogramos', '2 pares de lados paralelos',
        ['1. LADOS OPOSTOS', 'Paralelos e congruentes', 'AB = CD e AD = BC'],
        ['2. ÂNGULOS OPOSTOS', 'Sempre iguais entre si', 'Â = Ĉ e B̂ = D̂'],
        ['3. CONSECUTIVOS', 'Colaterais internos', 'Â + B̂ = 180°'],
        ['4. DIAGONAIS', 'Cruzam no ponto médio', 'AM = MC e BM = MD']
      ),
      pontos: [
        'Em todo paralelogramo, <strong>lados opostos são congruentes</strong> e <strong>ângulos opostos têm medidas iguais</strong>.',
        'Dois <strong>ângulos consecutivos são suplementares</strong> (somam <strong>180°</strong>).',
        'As diagonais sempre se cruzam no <strong>ponto médio comum</strong>, mesmo sem terem o mesmo comprimento.'
      ]
    },

    abertura: [
      {
        id: 'm97-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 30,
        q: 'Em todo paralelogramo, dois ângulos <strong>consecutivos</strong> somam:',
        alts: ['180°', '90°', '270°', '360°'],
        correta: 0,
        res: 'Ângulos consecutivos de um paralelogramo são suplementares (somam 180°).'
      },
      {
        id: 'm97-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 30,
        q: 'Em um paralelogramo, as diagonais sempre se interceptam:',
        alts: ['Formando 90° em todo caso.', 'No ponto médio de cada uma.', 'Fora da figura.', 'Com tamanhos iguais em todo caso.'],
        correta: 1,
        res: 'A propriedade universal do paralelogramo é que as diagonais se bissecam (AM = MC e BM = MD).'
      },
      {
        id: 'm97-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 30,
        q: 'Se um ângulo interno de um paralelogramo mede <strong>120°</strong>, o ângulo <strong>oposto</strong> mede:',
        alts: ['60°', '90°', '120°', '180°'],
        correta: 2,
        res: 'Ângulos opostos de um paralelogramo são congruentes: 120°.'
      },
      {
        id: 'm97-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 30,
        q: 'Um paralelogramo de lados consecutivos <strong>9 cm</strong> e <strong>4 cm</strong> tem perímetro:',
        alts: ['13 cm', '36 cm', '22 cm', '26 cm'],
        correta: 3,
        res: 'P = 2 × (9 + 4) = 26 cm.'
      },
      {
        id: 'm97-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 30,
        q: 'Em um paralelogramo ABCD, se <strong>AB = 7 cm</strong>, quanto mede o lado <strong>CD</strong>?',
        alts: ['7 cm', '14 cm', '3,5 cm', 'Não é possível saber.'],
        correta: 0,
        res: 'Lados opostos de um paralelogramo são congruentes, logo CD = AB = 7 cm.'
      },
      {
        id: 'm97-a06', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 60,
        q: 'Por que um paralelogramo com um ângulo interno de <strong>90°</strong> tem automaticamente os quatro ângulos retos?',
        alts: [
          'Porque todo polígono tem pelo menos quatro ângulos retos.',
          'Porque o oposto também mede 90° e os consecutivos valem 180° − 90° = 90°.',
          'Porque as diagonais somam 360°.',
          'Porque os lados opostos ficam diferentes.'
        ],
        correta: 1,
        res: 'Basta um ângulo reto: oposto = 90° e suplementares = 180° − 90° = 90°.'
      },
      {
        id: 'm97-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 60,
        q: 'No paralelogramo ABCD, M é o encontro das diagonais. Se <strong>BD = 16 cm</strong>, quanto mede <strong>BM</strong>?',
        alts: ['4 cm', '16 cm', '8 cm', '32 cm'],
        correta: 2,
        res: 'Como M é ponto médio de BD, BM = 16 ÷ 2 = 8 cm.'
      },
      {
        id: 'm97-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 94–96', tempo: 60,
        q: 'Dois ângulos consecutivos de um paralelogramo diferem em <strong>20°</strong>. Eles medem:',
        alts: ['70° e 90°', '60° e 120°', '90° e 110°', '80° e 100°'],
        correta: 3,
        res: 'x + y = 180° e y − x = 20° ⇒ 2y = 200° ⇒ y = 100° e x = 80°.'
      }
    ],

    fechamento: [
      {
        id: 'm97-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 30,
        q: 'Qual é a propriedade <strong>exclusiva</strong> das diagonais de um <strong>retângulo</strong> em relação a um paralelogramo comum?',
        alts: [
          'São sempre perpendiculares.',
          'São congruentes (têm a mesma medida).',
          'Nunca se cruzam ao meio.',
          'Formam sempre 45° com os lados.'
        ],
        correta: 1,
        res: 'No retângulo, além de se cruzarem ao meio, as duas diagonais têm o mesmo comprimento (AC = BD).'
      },
      {
        id: 'm97-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 30,
        q: 'Em todo <strong>losango</strong>, as diagonais se cruzam formando ângulos de:',
        alts: ['45°', '60°', '90°', '120°'],
        correta: 2,
        res: 'As diagonais de qualquer losango são perpendiculares (formam 90°) e também bissetrizes dos ângulos internos.'
      },
      {
        id: 'm97-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 30,
        q: 'Qual paralelogramo notável reúne <strong>ao mesmo tempo</strong> as propriedades do retângulo e do losango?',
        alts: ['Quadrado', 'Trapézio isósceles', 'Paralelogramo inclinado', 'Trapézio retângulo'],
        correta: 0,
        res: 'Todo quadrado tem 4 lados iguais (losango) e 4 ângulos de 90° (retângulo).'
      },
      {
        id: 'm97-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 30,
        q: 'Em um losango ABCD, o ângulo interno <strong>Â</strong> mede <strong>70°</strong>. Quanto mede o ângulo entre a diagonal <strong>AC</strong> e o lado <strong>AB</strong>?',
        svg: mkPoli('Losango ABCD com ângulo A igual a 70 graus e diagonais perpendiculares', {
          titulo: 'LOSANGO ABCD: Â = 70°',
          polys: [{ pts: [[210, 32], [306, 86], [210, 140], [114, 86]], fill: '#f5f3ff', stroke: '#6d28d9' }],
          segs: [
            { x1: 210, y1: 32, x2: 210, y2: 140, cor: '#dc2626', sw: 1.8, dash: true },
            { x1: 114, y1: 86, x2: 306, y2: 86, cor: '#dc2626', sw: 1.8, dash: true }
          ],
          angRet: [[210, 76, 10, 10, '#dc2626']],
          lbls: [
            { x: 100, y: 90, t: 'A' }, { x: 210, y: 26, t: 'B' },
            { x: 320, y: 90, t: 'C' }, { x: 210, y: 154, t: 'D' },
            { x: 142, y: 74, t: '?', c: '#1d4ed8', fs: 12 }
          ]
        }),
        alts: ['70°', '90°', '55°', '35°'],
        correta: 3,
        res: 'No losango, a diagonal é bissetriz do ângulo interno: 70° ÷ 2 = 35°.'
      },
      {
        id: 'm97-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 30,
        q: 'Qual ângulo cada diagonal de um <strong>quadrado</strong> forma com os lados adjacentes?',
        alts: ['45°', '30°', '60°', '90°'],
        correta: 0,
        res: 'Sendo bissetriz de um ângulo reto (90°), cada diagonal do quadrado forma 90° ÷ 2 = 45° com os lados.'
      },
      {
        id: 'm97-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 30,
        q: 'As diagonais de um retângulo medem <strong>3x − 4</strong> e <strong>x + 10</strong>. Quanto mede cada diagonal?',
        alts: ['7', '17', '14', '21'],
        correta: 1,
        res: 'No retângulo as diagonais são iguais: 3x − 4 = x + 10 ⇒ 2x = 14 ⇒ x = 7. Logo cada diagonal mede 7 + 10 = 17.'
      },
      {
        id: 'm97-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 60,
        q: 'Qual afirmação está <strong>CORRETA</strong> sobre inclusão de conjuntos?',
        alts: [
          'Todo losango é um quadrado.',
          'Todo retângulo é um losango.',
          'Todo quadrado é retângulo e losango.',
          'Nenhum quadrado é paralelogramo.'
        ],
        correta: 2,
        res: 'O quadrado está na interseção dos retângulos com os losangos; a recíproca não é verdadeira.'
      },
      {
        id: 'm97-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 60,
        q: 'Um losango tem perímetro de <strong>48 cm</strong>. Quanto mede cada um dos seus quatro lados?',
        alts: ['12 cm', '16 cm', '24 cm', '8 cm'],
        correta: 0,
        res: 'Todos os 4 lados do losango são congruentes: 48 ÷ 4 = 12 cm.'
      },
      {
        id: 'm97-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 60,
        q: 'Por que um <strong>losango não quadrado</strong> não possui diagonais congruentes?',
        alts: [
          'Porque ele não é paralelogramo.',
          'Porque seus ângulos internos não são iguais (dois agudos e dois obtusos), gerando uma diagonal maior e outra menor.',
          'Porque suas diagonais não se cruzam ao meio.',
          'Porque seus lados opostos não são paralelos.'
        ],
        correta: 1,
        res: 'Apenas quando os 4 ângulos chegam a 90° (quadrado) as duas diagonais passam a ter o mesmo comprimento.'
      },
      {
        id: 'm97-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 60,
        q: 'Num losango ABCD, o ângulo interno <strong>B̂</strong> mede <strong>110°</strong>. Quanto mede o ângulo entre a diagonal <strong>AC</strong> e o lado <strong>AD</strong>?',
        alts: ['55°', '70°', '25°', '35°'],
        correta: 3,
        res: 'O consecutivo Â mede 180° − 110° = 70°. A diagonal AC é bissetriz de Â, logo 70° ÷ 2 = 35°.'
      },
      {
        id: 'm97-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 90,
        q: 'Um quadrilátero convexo tem <strong>diagonais que se cruzam no ponto médio, são congruentes e são perpendiculares</strong>. Ele é obrigatoriamente um:',
        alts: ['Retângulo qualquer', 'Losango qualquer', 'Quadrado', 'Trapézio isósceles'],
        correta: 2,
        res: 'Ponto médio = paralelogramo; congruentes = retângulo; perpendiculares = losango. Reunindo os três, é obrigatoriamente um quadrado.'
      },
      {
        id: 'm97-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 97–99', tempo: 90,
        q: 'As diagonais de um retângulo cruzam-se em <strong>O</strong>, formando um triângulo <strong>AOB</strong> com ângulo <strong>AÔB = 50°</strong>. Quanto mede o ângulo <strong>OÂB</strong>?',
        alts: ['50°', '60°', '70°', '65°'],
        correta: 3,
        res: 'Como OA = OB, o triângulo AOB é isósceles: OÂB = (180° − 50°) ÷ 2 = 65°.'
      }
    ]
  };

  // =========================================================================
  // [52] Livro 5 • Cap. 14 • Módulos 100 a 102
  // Trapézios (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l05-mod-100-102'] = {
    titulo: 'Trapézios',
    referencia: 'Livro 5 • Grupo 6 • Módulos 100 a 102',
    moduloAnterior: 'Módulos 97 a 99',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 97 a 99',
      titulo: 'O Essencial: Retângulo, Losango e Quadrado',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 97 a 99: Retângulo, losango e quadrado',
        'Paralelogramos Notáveis', 'Diagonais exclusivas',
        ['1. RETÂNGULO', '4 ângulos de 90°', 'Diagonais congruentes'],
        ['2. LOSANGO', '4 lados congruentes', 'Diagonais ⊥ e bissetrizes'],
        ['3. QUADRADO', 'Retângulo + Losango', 'Diagonais =, ⊥ e 45°'],
        ['4. INCLUSÃO', 'Quadrado ⊂ Ret. e Los.', 'Recíproca NÃO vale']
      ),
      pontos: [
        'O <strong>retângulo</strong> tem 4 ângulos retos e <strong>diagonais congruentes</strong>.',
        'O <strong>losango</strong> tem 4 lados iguais e <strong>diagonais perpendiculares</strong> que atuam como <strong>bissetrizes</strong>.',
        'O <strong>quadrado</strong> reúne todas essas propriedades: diagonais iguais, perpendiculares e a <strong>45°</strong> dos lados.'
      ]
    },

    abertura: [
      {
        id: 'm100-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 30,
        q: 'Qual figura tem sempre <strong>diagonais congruentes</strong>?',
        alts: ['Losango qualquer', 'Retângulo', 'Trapézio escaleno', 'Paralelogramo inclinado'],
        correta: 1,
        res: 'Retângulos (e quadrados, que são retângulos) têm diagonais de mesmo comprimento.'
      },
      {
        id: 'm100-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 30,
        q: 'Em qual quadrilátero as diagonais são sempre <strong>perpendiculares</strong> e <strong>bissetrizes</strong> dos ângulos internos?',
        alts: ['Losango', 'Retângulo', 'Trapézio retângulo', 'Trapézio escaleno'],
        correta: 0,
        res: 'Essas duas propriedades caracterizam todo losango (incluindo o quadrado).'
      },
      {
        id: 'm100-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 30,
        q: 'Cada diagonal de um quadrado divide o ângulo de 90° em dois ângulos de:',
        alts: ['30°', '60°', '45°', '90°'],
        correta: 2,
        res: 'Como a diagonal é bissetriz do ângulo reto: 90° ÷ 2 = 45°.'
      },
      {
        id: 'm100-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 30,
        q: 'Se um quadrado tem perímetro <strong>36 cm</strong>, quanto mede cada lado?',
        alts: ['6 cm', '12 cm', '18 cm', '9 cm'],
        correta: 3,
        res: '36 ÷ 4 = 9 cm por lado.'
      },
      {
        id: 'm100-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 30,
        q: 'A afirmação <em>"todo quadrado é um losango"</em> é:',
        alts: ['Falsa', 'Verdadeira', 'Verdadeira apenas para lados pares', 'Impossível de avaliar'],
        correta: 1,
        res: 'O quadrado tem 4 lados congruentes, logo satisfaz a definição de losango.'
      },
      {
        id: 'm100-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 60,
        q: 'Em um losango, uma diagonal forma <strong>28°</strong> com um lado. Quanto mede o ângulo interno completo desse vértice?',
        alts: ['56°', '28°', '62°', '124°'],
        correta: 0,
        res: 'A diagonal é bissetriz: o ângulo inteiro mede 2 × 28° = 56°.'
      },
      {
        id: 'm100-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 60,
        q: 'Num retângulo, uma diagonal mede <strong>20 cm</strong>. Quanto mede cada metade da outra diagonal?',
        alts: ['5 cm', '20 cm', '10 cm', '40 cm'],
        correta: 2,
        res: 'As diagonais têm o mesmo tamanho (20 cm) e se cortam ao meio: 20 ÷ 2 = 10 cm.'
      },
      {
        id: 'm100-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 97–99', tempo: 60,
        q: 'Que propriedade falta ao <strong>retângulo comum</strong> para que ele seja um quadrado?',
        alts: [
          'Quatro ângulos retos.',
          'Diagonais que se cortam ao meio.',
          'Diagonais congruentes.',
          'Lados consecutivos congruentes (diagonais perpendiculares).'
        ],
        correta: 3,
        res: 'O retângulo já tem 4 ângulos retos e diagonais iguais; faltam os 4 lados congruentes.'
      }
    ],

    fechamento: [
      {
        id: 'm100-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 30,
        q: 'Um <strong>trapézio retângulo</strong> caracteriza-se por possuir exatamente:',
        alts: [
          'Dois ângulos internos retos (90°).',
          'Quatro ângulos internos retos.',
          'Três ângulos agudos.',
          'Dois lados oblíquos congruentes.'
        ],
        correta: 0,
        res: 'Um dos lados não paralelos é perpendicular às bases, formando dois ângulos de 90°.'
      },
      {
        id: 'm100-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 30,
        q: 'Em todo trapézio, os dois ângulos adjacentes a um mesmo <strong>lado não paralelo</strong> somam:',
        alts: ['90°', '180°', '270°', '360°'],
        correta: 1,
        res: 'São ângulos colaterais internos entre as duas bases paralelas, logo são suplementares (180°).'
      },
      {
        id: 'm100-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 30,
        q: 'Qual fórmula calcula a <strong>base média (M)</strong> de um trapézio de bases <strong>B</strong> e <strong>b</strong>?',
        alts: ['M = B − b', 'M = B + b', 'M = (B + b) ÷ 2', 'M = (B − b) ÷ 2'],
        correta: 2,
        res: 'A base média é a média aritmética das bases: M = (B + b) / 2.'
      },
      {
        id: 'm100-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 30,
        q: 'Qual é a fórmula da <strong>mediana de Euler (M<sub>E</sub>)</strong> de um trapézio de bases <strong>B</strong> e <strong>b</strong>?',
        alts: ['(B + b) ÷ 2', 'B × b ÷ 2', 'B − b', '(B − b) ÷ 2'],
        correta: 3,
        res: 'A mediana de Euler une os pontos médios das diagonais e mede a semidiferença: M_E = (B − b) / 2.'
      },
      {
        id: 'm100-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 30,
        q: 'Um trapézio tem base maior <strong>B = 18 cm</strong> e base menor <strong>b = 10 cm</strong>. Quanto medem sua <strong>base média</strong> e sua <strong>mediana de Euler</strong>?',
        svg: mkPoli('Trapézio com base menor b igual a 10 cm, base maior B igual a 18 cm e base média M', {
          titulo: 'TRAPÉZIO: B = 18 cm • b = 10 cm',
          polys: [{ pts: [[86, 126], [334, 126], [282, 42], [138, 42]], fill: '#ecfdf5', stroke: '#047857' }],
          segs: [{ x1: 112, y1: 84, x2: 308, y2: 84, cor: '#d97706', sw: 2.4, dash: true }],
          lbls: [
            { x: 210, y: 34, t: 'b = 10 cm', c: '#047857' },
            { x: 210, y: 144, t: 'B = 18 cm', c: '#047857' },
            { x: 210, y: 78, t: 'M = ?', c: '#b45309', fs: 12 }
          ]
        }),
        alts: ['14 cm e 4 cm', '28 cm e 8 cm', '14 cm e 8 cm', '12 cm e 4 cm'],
        correta: 0,
        res: 'M = (18 + 10) ÷ 2 = 14 cm e M_E = (18 − 10) ÷ 2 = 4 cm.'
      },
      {
        id: 'm100-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 30,
        q: 'Em um <strong>trapézio isósceles</strong>, um ângulo da base maior mede <strong>68°</strong>. Quanto mede um ângulo da base menor?',
        alts: ['68°', '112°', '122°', '102°'],
        correta: 1,
        res: 'Ângulos colaterais entre bases paralelas somam 180°: 180° − 68° = 112°.'
      },
      {
        id: 'm100-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 60,
        q: 'No <strong>trapézio isósceles</strong>, qual afirmação é sempre verdadeira?',
        alts: [
          'Os quatro lados têm a mesma medida.',
          'Possui dois ângulos internos de 90°.',
          'Os ângulos da mesma base são congruentes e as diagonais são iguais.',
          'As diagonais são sempre perpendiculares.'
        ],
        correta: 2,
        res: 'O trapézio isósceles tem simetria axial: lados oblíquos iguais, ângulos da mesma base iguais e diagonais congruentes.'
      },
      {
        id: 'm100-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 60,
        q: 'A <strong>base média</strong> de um trapézio mede <strong>15 cm</strong> e a base menor mede <strong>9 cm</strong>. Quanto mede a base maior?',
        alts: ['12 cm', '24 cm', '18 cm', '21 cm'],
        correta: 3,
        res: '15 = (B + 9) ÷ 2 ⇒ B + 9 = 30 ⇒ B = 21 cm.'
      },
      {
        id: 'm100-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 60,
        q: 'Um <strong>trapézio retângulo</strong> tem um ângulo agudo medindo <strong>55°</strong>. Quais são os seus <strong>quatro ângulos internos</strong>?',
        alts: ['90°, 90°, 55° e 125°', '90°, 90°, 55° e 135°', '90°, 55°, 55° e 160°', '90°, 90°, 65° e 115°'],
        correta: 0,
        res: 'Além dos dois ângulos de 90°, o quarto ângulo é 180° − 55° = 125°.'
      },
      {
        id: 'm100-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 60,
        q: 'A <strong>mediana de Euler</strong> está contida sobre a reta da base média e liga:',
        alts: [
          'Os pontos médios dos lados não paralelos.',
          'Os pontos médios das duas diagonais.',
          'Os vértices opostos das bases.',
          'Os pontos médios das duas bases.'
        ],
        correta: 1,
        res: 'A base média liga os pontos médios dos lados não paralelos; a mediana de Euler é o trecho interno entre os pontos médios das diagonais.'
      },
      {
        id: 'm100-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 90,
        q: 'Em um trapézio, a <strong>base média</strong> mede <strong>14 cm</strong> e a <strong>mediana de Euler</strong> mede <strong>4 cm</strong>. Quais são as medidas das bases <strong>B</strong> e <strong>b</strong>?',
        alts: ['16 cm e 12 cm', '20 cm e 8 cm', '18 cm e 10 cm', '17 cm e 11 cm'],
        correta: 2,
        res: 'B + b = 28 e B − b = 8. Somando: 2B = 36 ⇒ B = 18 cm e b = 10 cm.'
      },
      {
        id: 'm100-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 100–102', tempo: 90,
        q: 'A base maior de um trapézio mede <strong>x + 8</strong> e a base menor mede <strong>x</strong>. Qual expressão representa sempre sua <strong>mediana de Euler</strong>?',
        alts: ['x + 4', '8', '2x + 8', '4'],
        correta: 3,
        res: 'M_E = [(x + 8) − x] ÷ 2 = 8 ÷ 2 = 4, independente do valor de x!'
      }
    ]
  };

  // =========================================================================
  // [53] Livro 6 • Cap. 15 • Módulos 103 e 104 (OPENER)
  // Equações fracionárias
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-103-104'] = {
    titulo: 'Equações fracionárias',
    referencia: 'Livro 6 • Grupo 7 • Módulos 103 e 104',

    fechamento: [
      {
        id: 'm103-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 30,
        q: 'O que caracteriza uma <strong>equação fracionária</strong>?',
        alts: [
          'A presença de frações apenas com números nos denominadores.',
          'A presença da incógnita em pelo menos um denominador.',
          'Ter sempre duas soluções opostas.',
          'Apresentar expoente negativo no segundo membro.'
        ],
        correta: 1,
        res: 'Diferentemente das equações com coeficientes fracionários, a equação fracionária traz a incógnita no denominador.'
      },
      {
        id: 'm103-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 30,
        q: 'Qual é a <strong>condição de existência (C.E.)</strong> da equação <strong>' + F('12', 'x − 2') + ' = 4</strong>?',
        alts: ['x ≠ 2', 'x ≠ 0', 'x ≠ −2', 'x ≠ 4'],
        correta: 0,
        res: 'O denominador x − 2 não pode ser zero: x − 2 ≠ 0 ⇒ x ≠ 2.'
      },
      {
        id: 'm103-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 30,
        q: 'O que fazemos se, ao resolver uma equação fracionária, encontrarmos um valor que <strong>viola a C.E.</strong>?',
        alts: [
          'Aceitamos o valor normalmente.',
          'Trocamos o sinal do valor encontrado.',
          'Descartamos esse valor (raiz estranha); se não sobrar outro, S = ∅.',
          'Multiplicamos a equação por zero.'
        ],
        correta: 2,
        res: 'Valores proibidos pela C.E. anulariam algum denominador; portanto nunca fazem parte do conjunto solução.'
      },
      {
        id: 'm103-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 30,
        q: 'Resolvendo <strong>' + F('12', 'x − 2') + ' = 4</strong> (com x ≠ 2), obtemos:',
        alts: ['x = 3', 'x = 1', 'x = 6', 'x = 5'],
        correta: 3,
        res: '4(x − 2) = 12 ⇒ x − 2 = 3 ⇒ x = 5. Como 5 ≠ 2, S = {5}.'
      },
      {
        id: 'm103-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 30,
        q: 'Qual é o valor de <strong>x</strong> em <strong>' + F('2', 'x') + ' + ' + F('1', '3') + ' = ' + F('5', '6') + '</strong> (x ≠ 0)?',
        alts: ['x = 4', 'x = 2', 'x = 6', 'x = 3'],
        correta: 0,
        res: 'MMC = 6x: 12 + 2x = 5x ⇒ 3x = 12 ⇒ x = 4 (válido, pois 4 ≠ 0).'
      },
      {
        id: 'm103-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 30,
        q: 'Por que a condição de existência deve ser escrita <strong>antes</strong> de eliminar os denominadores?',
        alts: [
          'Apenas por estética da resolução.',
          'Porque, após eliminar os denominadores, a nova equação pode gerar raízes que não valem na original.',
          'Para poder dividir ambos os lados por x.',
          'Porque o MMC só existe depois da C.E.'
        ],
        correta: 1,
        res: 'Eliminar denominadores remove a visibilidade da restrição; anotar a C.E. logo no início evita aceitar raízes estranhas.'
      },
      {
        id: 'm103-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 60,
        q: 'Resolvendo <strong>' + F('3', 'x − 1') + ' = ' + F('6', 'x + 2') + '</strong> (C.E.: x ≠ 1 e x ≠ −2), qual é o conjunto solução?',
        svg: mkCards('Equação fracionária 3 sobre x menos 1 igual a 6 sobre x mais 2', 'ROTEIRO DA EQUAÇÃO FRACIONÁRIA', [
          { t: '1. C.E.', v: 'x ≠ 1, −2', bg: '#fef2f2', bd: '#ef4444', tc: '#991b1b', vc: '#dc2626' },
          { t: '2. CRUZADO', v: '3(x+2)=6(x−1)', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8', fs: 11.5 },
          { t: '3. CONFERIR', v: 'S = { ? }', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], 'Resolva e verifique se a raiz respeita a C.E.'),
        alts: ['S = {2}', 'S = {−4}', 'S = {4}', 'S = ∅'],
        correta: 2,
        res: '3x + 6 = 6x − 6 ⇒ 12 = 3x ⇒ x = 4. Como 4 ≠ 1 e 4 ≠ −2, S = {4}.'
      },
      {
        id: 'm103-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 60,
        q: 'Qual das equações abaixo <strong>NÃO</strong> é uma equação fracionária?',
        alts: [
          F('x', '2') + ' + ' + F('x', '3') + ' = 5',
          F('2', 'x') + ' + 1 = 5',
          F('5', 'x − 1') + ' = ' + F('3', 'x'),
          F('x + 1', 'x − 2') + ' = 4'
        ],
        correta: 0,
        res: 'Em x/2 + x/3 = 5, os denominadores são apenas números (2 e 3); trata-se de equação polinomial com coeficientes fracionários.'
      },
      {
        id: 'm103-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 60,
        q: 'Determine a solução de <strong>' + F('x', 'x − 3') + ' = ' + F('3', 'x − 3') + '</strong> em ℝ.',
        alts: ['S = {3}', 'S = {0}', 'S = {−3}', 'S = ∅'],
        correta: 3,
        res: 'C.E.: x ≠ 3. Igualando os numeradores obtemos x = 3, que viola a C.E.! Logo S = ∅.'
      },
      {
        id: 'm103-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 60,
        q: 'Qual é a <strong>condição de existência</strong> da equação <strong>' + F('1', 'x² − 9') + ' = ' + F('2', 'x + 3') + '</strong>?',
        alts: ['Apenas x ≠ 3.', 'x ≠ 3 e x ≠ −3.', 'Apenas x ≠ −3.', 'x ≠ 9 e x ≠ −9.'],
        correta: 1,
        res: 'Fatorando x² − 9 = (x + 3)(x − 3) ≠ 0, exigimos x ≠ 3 e x ≠ −3.'
      },
      {
        id: 'm103-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 90,
        q: 'Resolva em ℝ: <strong>' + F('2', 'x − 2') + ' − ' + F('1', 'x + 2') + ' = ' + F('7', 'x² − 4') + '</strong>.',
        alts: ['S = {−1}', 'S = {2}', 'S = {1}', 'S = ∅'],
        correta: 2,
        res: 'C.E.: x ≠ ±2. MMC = x² − 4: 2(x + 2) − (x − 2) = 7 ⇒ 2x + 4 − x + 2 = 7 ⇒ x + 6 = 7 ⇒ x = 1 (válido!).'
      },
      {
        id: 'm103-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 103–104', tempo: 90,
        q: 'Na equação <strong>' + F('x² − 4', 'x − 2') + ' = 4</strong>, um aluno cancelou e concluiu <strong>x + 2 = 4 ⇒ x = 2</strong>. O conjunto solução correto é:',
        alts: ['S = {2}', 'S = {−2}', 'S = {2, −2}', 'S = ∅'],
        correta: 3,
        res: 'Antes de simplificar, a C.E. exige x − 2 ≠ 0 ⇒ x ≠ 2. O único candidato x = 2 é proibido, logo S = ∅.'
      }
    ]
  };

  // =========================================================================
  // [54] Livro 6 • Cap. 15 • Módulos 105 e 106
  // Problemas envolvendo equações fracionárias (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-105-106'] = {
    titulo: 'Problemas envolvendo equações fracionárias',
    referencia: 'Livro 6 • Grupo 7 • Módulos 105 e 106',
    moduloAnterior: 'Módulos 103 e 104',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 103 e 104',
      titulo: 'O Essencial: Equações Fracionárias',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 103 e 104: Equações fracionárias',
        'Equações Fracionárias', 'Incógnita no denominador',
        ['1. PASSO ZERO (C.E.)', 'Exclua quem zera o den.', 'Ex.: x − 2 ≠ 0 ⇒ x ≠ 2'],
        ['2. MMC E ELIMINAÇÃO', 'Reduza ao mesmo MMC', 'Iguale os numeradores'],
        ['3. MULTIPLICAR CRUZADO', 'Quando há 1 fração/lado', 'a/b = c/d ⇒ ad = bc'],
        ['4. CONFERIR A RAIZ', 'Respeitou a C.E.?', 'Se violou, descarte (S = ∅)']
      ),
      pontos: [
        'Uma equação é fracionária quando a <strong>incógnita aparece no denominador</strong>; escreva a <strong>C.E.</strong> logo no início.',
        'Use o <strong>MMC</strong> dos denominadores (ou multiplicação cruzada em proporções) para obter uma equação sem frações.',
        'Sempre <strong>valide a solução</strong> na C.E.: raízes que zeram denominadores são descartadas (podendo resultar em <strong>S = ∅</strong>).'
      ]
    },

    abertura: [
      {
        id: 'm105-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Qual é o <strong>passo zero obrigatório</strong> ao resolver uma equação fracionária?',
        alts: [
          'Determinar a condição de existência (denominadores ≠ 0).',
          'Dividir todos os termos por x.',
          'Substituir x por zero.',
          'Trocar o sinal de todos os numeradores.'
        ],
        correta: 0,
        res: 'Anotar a C.E. no início garante que nenhuma raiz estranha será aceita no final.'
      },
      {
        id: 'm105-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'A condição de existência de <strong>' + F('5', 'x + 4') + ' = 1</strong> é:',
        alts: ['x ≠ 4', 'x ≠ −4', 'x ≠ 5', 'x ≠ 1'],
        correta: 1,
        res: 'x + 4 ≠ 0 ⇒ x ≠ −4.'
      },
      {
        id: 'm105-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Resolvendo <strong>' + F('18', 'x') + ' = 6</strong> (x ≠ 0), obtemos:',
        alts: ['x = 12', 'x = 24', 'x = 3', 'x = 108'],
        correta: 2,
        res: '6x = 18 ⇒ x = 3.'
      },
      {
        id: 'm105-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Quando a única solução encontrada viola a C.E., o conjunto solução da equação é:',
        alts: ['S = {0}', 'S = ℝ', 'S = {1}', 'S = ∅'],
        correta: 3,
        res: 'Descartada a raiz estranha, não resta solução válida: S = ∅.'
      },
      {
        id: 'm105-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 30,
        q: 'Em <strong>' + F('1', 'x') + ' = ' + F('1', '6') + '</strong>, o valor de <strong>x</strong> é igual a:',
        alts: ['6', '−6', '1/6', '0'],
        correta: 0,
        res: 'Duas frações de numerador 1 são iguais quando têm o mesmo denominador: x = 6.'
      },
      {
        id: 'm105-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 60,
        q: 'Qual é a solução de <strong>' + F('4', 'x − 1') + ' = ' + F('8', 'x + 3') + '</strong>?',
        alts: ['x = 1', 'x = 5', 'x = 3', 'S = ∅'],
        correta: 1,
        res: 'C.E.: x ≠ 1, −3. 4(x + 3) = 8(x − 1) ⇒ 4x + 12 = 8x − 8 ⇒ 20 = 4x ⇒ x = 5.'
      },
      {
        id: 'm105-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 60,
        q: 'O conjunto solução de <strong>' + F('1', '3') + ' + ' + F('1', '6') + ' = ' + F('1', 't') + '</strong> é:',
        alts: ['t = 9', 't = 4,5', 't = 2', 't = 3'],
        correta: 2,
        res: '1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 = 1/t ⇒ t = 2.'
      },
      {
        id: 'm105-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 103–104', tempo: 60,
        q: 'Na equação <strong>' + F('x', 'x − 5') + ' = ' + F('5', 'x − 5') + '</strong>, por que <strong>S = ∅</strong>?',
        alts: [
          'Porque 5 é número primo.',
          'Porque o MMC não pode ser calculado.',
          'Porque a equação não tem frações.',
          'Porque a única candidata x = 5 zera o denominador.'
        ],
        correta: 3,
        res: 'A C.E. exige x ≠ 5; ao obter x = 5, precisamos descartá-la.'
      }
    ],

    fechamento: [
      {
        id: 'm105-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 30,
        q: 'Se uma torneira enche um tanque sozinha em <strong>a horas</strong>, que fração do tanque ela enche em <strong>1 hora</strong>?',
        alts: [F('a', '1'), F('1', 'a'), 'a²', F('1', '2a')],
        correta: 1,
        res: 'Em regime constante, encher 1 tanque em a horas significa completar 1/a do tanque por hora.'
      },
      {
        id: 'm105-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 30,
        q: 'Duas torneiras levam <strong>a</strong> e <strong>b</strong> horas separadas e <strong>t</strong> horas juntas. Qual equação modela o problema?',
        alts: [
          F('1', 'a') + ' + ' + F('1', 'b') + ' = ' + F('1', 't'),
          'a + b = t',
          F('a', 'b') + ' = t',
          'a · b = t'
        ],
        correta: 0,
        res: 'Somam-se as vazões (frações por hora): 1/a + 1/b = 1/t.'
      },
      {
        id: 'm105-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 30,
        q: 'Em uma viagem de distância <strong>d</strong> com velocidade média <strong>v</strong>, qual expressão representa o <strong>tempo de viagem</strong>?',
        alts: ['d · v', 'v ÷ d', 'd ÷ v', 'd − v'],
        correta: 2,
        res: 'Da relação v = d / t, isolamos o tempo: t = d / v.'
      },
      {
        id: 'm105-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 30,
        q: 'A bomba A enche uma piscina em <strong>4 h</strong> e a bomba B em <strong>12 h</strong>. Juntas, enchem a piscina em:',
        svg: mkTanque('Bomba A leva 4 horas e bomba B leva 12 horas para encher uma piscina', 'Bomba A: 4 h (1/4)', 'Bomba B: 12 h (1/12)', 't = ? h'),
        alts: ['8 horas', '16 horas', '6 horas', '3 horas'],
        correta: 3,
        res: '1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 ⇒ t = 3 horas.'
      },
      {
        id: 'm105-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 30,
        q: 'Uma despesa de <strong>R$ 240,00</strong> será dividida igualmente entre <strong>x</strong> amigos. A cota de cada um é:',
        alts: [F('240', 'x'), '240x', F('x', '240'), '240 − x'],
        correta: 0,
        res: 'Em rateio igualitário, dividimos o total pelo número de participantes: 240/x (com x > 0).'
      },
      {
        id: 'm105-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 30,
        q: 'Uma torneira enche um reservatório em <strong>3 h</strong> e outra em <strong>6 h</strong>. Juntas, quanto tempo levam?',
        alts: ['4,5 h', '2 h', '1,5 h', '9 h'],
        correta: 1,
        res: '1/3 + 1/6 = 3/6 = 1/2 ⇒ t = 2 horas.'
      },
      {
        id: 'm105-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 60,
        q: 'Um estudante somou <strong>3 h + 6 h = 9 h</strong> para duas torneiras trabalhando juntas. Por que esse resultado é <strong>impossível</strong>?',
        alts: [
          'Porque deveria ter multiplicado 3 × 6 = 18 h.',
          'Porque o tempo junto precisa ser exatamente a média (4,5 h).',
          'Porque duas torneiras juntas trabalham mais rápido: o tempo deve ser menor que 3 h.',
          'Porque uma torneira sempre impede a outra.'
        ],
        correta: 2,
        res: 'Com ajuda de outra torneira, o tempo total é obrigatoriamente menor que o tempo da torneira mais rápida (no caso, 2 h < 3 h).'
      },
      {
        id: 'm105-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 60,
        q: 'Uma torneira enche um tanque em <strong>6 h</strong>. Aberta junto com uma segunda torneira, enchem em <strong>4 h</strong>. Em quanto tempo a <strong>segunda torneira</strong> enche sozinha?',
        alts: ['12 h', '10 h', '2 h', '8 h'],
        correta: 0,
        res: '1/6 + 1/b = 1/4 ⇒ 1/b = 1/4 − 1/6 = (3 − 2)/12 = 1/12 ⇒ b = 12 horas.'
      },
      {
        id: 'm105-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 60,
        q: 'Num problema de rateio com <strong>x</strong> pessoas, por que devemos checar se a solução atende a <strong>x > 0</strong> (inteiro)?',
        alts: [
          'Porque equações fracionárias só aceitam números pares.',
          'Porque o contexto real proíbe número negativo, nulo ou fracionário de pessoas.',
          'Porque o zero sempre é solução válida.',
          'Para poder ignorar a C.E.'
        ],
        correta: 1,
        res: 'Além da C.E. algébrica (x ≠ 0), o significado físico/real exige uma quantidade inteira e positiva de pessoas.'
      },
      {
        id: 'm105-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 60,
        q: 'Um ciclista percorre <strong>120 km</strong> em <strong>' + F('120', 'v') + '</strong> horas. Outro percorre os mesmos <strong>120 km</strong> com <strong>10 km/h a mais</strong>. Se o primeiro leva <strong>4 horas</strong>, quanto tempo leva o segundo?',
        alts: ['2 horas', '3,5 horas', '2,5 horas', '3 horas'],
        correta: 3,
        res: '120/v = 4 ⇒ v = 30 km/h. O segundo viaja a 40 km/h: 120 ÷ 40 = 3 horas.'
      },
      {
        id: 'm105-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 90,
        q: 'Uma turma vai dividir <strong>R$ 120,00</strong> por igual. Se entrassem mais <strong>2 alunos</strong>, cada um pagaria <strong>R$ 5,00 a menos</strong>. Qual equação modela o número inicial <strong>x</strong> de alunos?',
        alts: [
          F('120', 'x') + ' + ' + F('120', 'x + 2') + ' = 5',
          F('120', 'x') + ' − 5 = ' + F('120', 'x − 2'),
          F('120', 'x') + ' − ' + F('120', 'x + 2') + ' = 5',
          F('120', 'x + 2') + ' − ' + F('120', 'x') + ' = 5'
        ],
        correta: 2,
        res: 'Cota inicial (120/x) é R$ 5,00 maior que a nova cota (120/(x + 2)): 120/x − 120/(x + 2) = 5 (dá x = 6 alunos: R$ 20 vs R$ 15!).'
      },
      {
        id: 'm105-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 105–106', tempo: 90,
        q: 'Uma torneira enche um tanque em <strong>6 h</strong> e um <strong>ralo</strong> o esvazia em <strong>12 h</strong>. Se ambos abrirem juntos com o tanque vazio, em quanto tempo ele enche?',
        alts: [
          'Nunca enche.',
          '4 horas.',
          '6 horas.',
          '12 horas.'
        ],
        correta: 3,
        res: 'O ralo subtrai vazão: 1/6 − 1/12 = 2/12 − 1/12 = 1/12 ⇒ enche em 12 horas.'
      }
    ]
  };

  // =========================================================================
  // [55] Livro 6 • Cap. 16 • Módulo 107 (OPENER)
  // Equações do 1º grau com duas incógnitas
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-107'] = {
    titulo: 'Equações do 1º grau com duas incógnitas',
    referencia: 'Livro 6 • Grupo 7 • Módulo 107',

    fechamento: [
      {
        id: 'm107-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 30,
        q: 'Quantas soluções em ℝ possui uma equação do 1º grau com duas incógnitas como <strong>x + y = 7</strong>?',
        alts: ['Apenas uma solução.', 'Exatamente duas soluções.', 'Infinitos pares ordenados.', 'Nenhuma solução.'],
        correta: 2,
        res: 'Para cada valor real escolhido para x, existe um y correspondente (y = 7 − x), gerando infinitos pares ordenados.'
      },
      {
        id: 'm107-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 30,
        q: 'No par ordenado <strong>(x, y)</strong>, a ordem dos números importa?',
        alts: [
          'Sim: o 1º número é sempre x e o 2º é sempre y.',
          'Não: (2, 5) e (5, 2) são sempre o mesmo par.',
          'Só importa quando os números são negativos.',
          'Só importa quando x = y.'
        ],
        correta: 0,
        res: 'Par ordenado exige ordem fixa: (x, y) ≠ (y, x) sempre que x ≠ y.'
      },
      {
        id: 'm107-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 30,
        q: 'Qual par ordenado é solução da equação <strong>2x − y = 5</strong>?',
        alts: ['(3, 4)', '(4, 3)', '(2, 1)', '(5, 2)'],
        correta: 1,
        res: 'Testando (4, 3): 2(4) − 3 = 8 − 3 = 5 ✓. Já (3, 4) dá 2(3) − 4 = 2 ≠ 5.'
      },
      {
        id: 'm107-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 30,
        q: 'Na equação <strong>2x + y = 10</strong>, quando <strong>x = 3</strong>, qual é o valor de <strong>y</strong>?',
        alts: ['y = 7', 'y = 5', 'y = 6', 'y = 4'],
        correta: 3,
        res: '2(3) + y = 10 ⇒ 6 + y = 10 ⇒ y = 4, formando o par (3, 4).'
      },
      {
        id: 'm107-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 30,
        q: 'O que significa dizer que <strong>(4, 2)</strong> é solução de <strong>2x + y = 10</strong>?',
        alts: [
          'Ao substituir x = 4 e y = 2, a igualdade fica verdadeira.',
          'Que 4 + 2 = 10.',
          'Que (2, 4) também é obrigatoriamente solução.',
          'Que não existem outras soluções além de (4, 2).'
        ],
        correta: 0,
        res: 'Um par ordenado é solução quando torna a equação uma sentença verdadeira: 2(4) + 2 = 10.'
      },
      {
        id: 'm107-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 30,
        q: 'Qual dos pares abaixo <strong>NÃO</strong> é solução de <strong>x + y = 7</strong>?',
        alts: ['(1, 6)', '(−1, 8)', '(3, 5)', '(7, 0)'],
        correta: 2,
        res: '3 + 5 = 8 ≠ 7; os demais somam exatamente 7.'
      },
      {
        id: 'm107-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 60,
        q: 'Para qual valor de <strong>k</strong> o par <strong>(k, 3)</strong> é solução de <strong>2x + 3y = 17</strong>?',
        alts: ['k = 3', 'k = 4', 'k = 5', 'k = 6'],
        correta: 1,
        res: '2k + 3(3) = 17 ⇒ 2k + 9 = 17 ⇒ 2k = 8 ⇒ k = 4.'
      },
      {
        id: 'm107-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 60,
        q: 'Um par ordenado <strong>(a, b)</strong> pertence à equação <strong>x − y = 0</strong>. Isso significa que:',
        alts: [
          'a = 0 e b = 0 necessariamente.',
          'a e b são opostos (a = −b).',
          'a = b (qualquer par de números iguais).',
          'a > b sempre.'
        ],
        correta: 2,
        res: 'x − y = 0 equivale a x = y; portanto todos os pares (a, a) são soluções.'
      },
      {
        id: 'm107-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 60,
        q: 'Qual equação traduz a frase: <em>"O triplo de x somado ao dobro de y resulta em 18"</em>?',
        alts: ['3x + 2y = 18', '2x + 3y = 18', 'x³ + y² = 18', '3(x + 2y) = 18'],
        correta: 0,
        res: 'Triplo de x é 3x; dobro de y é 2y: 3x + 2y = 18.'
      },
      {
        id: 'm107-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 60,
        q: 'Isolando a incógnita <strong>y</strong> em <strong>4x + 2y = 10</strong>, obtemos:',
        alts: ['y = 10 − 4x', 'y = 2x − 5', 'y = 5 + 2x', 'y = 5 − 2x'],
        correta: 3,
        res: '2y = 10 − 4x ⇒ dividindo tudo por 2: y = 5 − 2x.'
      },
      {
        id: 'm107-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 90,
        q: 'Quantas soluções <strong>em números naturais</strong> (incluindo o zero) possui a equação <strong>x + y = 4</strong>?',
        svg: mkCards('Soluções naturais da equação x + y = 4', 'SOLUÇÕES NATURAIS DE x + y = 4', [
          { t: 'EXEMPLO 1', v: '(0, 4)', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'EXEMPLO 2', v: '(2, 2)', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' },
          { t: 'EXEMPLO 3', v: '(4, 0)', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], 'Conte TODOS os pares (x, y) com x, y ∈ ℕ'),
        alts: ['4 soluções', '5 soluções', 'Infinitas soluções', '3 soluções'],
        correta: 1,
        res: 'Os pares naturais são (0,4), (1,3), (2,2), (3,1) e (4,0): exatamente 5 soluções!'
      },
      {
        id: 'm107-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 107', tempo: 90,
        q: 'A equação <strong>2x + 3y = 12</strong> admite apenas soluções com <strong>x e y inteiros positivos</strong> (maiores que zero). Quantas soluções desse tipo existem?',
        alts: ['Infinitas', 'Duas: (3, 2) e (6, 0)', 'Três: (0, 4), (3, 2) e (6, 0)', 'Apenas uma: (3, 2)'],
        correta: 3,
        res: 'Como x > 0 e y > 0, (0, 4) e (6, 0) são excluídos; resta apenas o par (3, 2), pois 2(3) + 3(2) = 12.'
      }
    ]
  };

  // =========================================================================
  // [56] Livro 6 • Cap. 16 • Módulos 108 e 109
  // Sistema de equações – Método da adição (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-108-109'] = {
    titulo: 'Sistema de equações – Método da adição',
    referencia: 'Livro 6 • Grupo 7 • Módulos 108 e 109',
    moduloAnterior: 'Módulo 107',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 107',
      titulo: 'O Essencial: Equações do 1º Grau com Duas Incógnitas',
      mapaSvg: mkMapa(
        'Mapa mental do Módulo 107: Equações do 1º grau com duas incógnitas',
        'ax + by = c', 'Equação linear (2 incóg.)',
        ['1. PAR ORDENADO', 'Ordem fixa: (x, y)', '(4, 3) ≠ (3, 4)'],
        ['2. INFINITAS SOLUÇÕES', 'Para cada x, um y', 'Em ℝ há ∞ pares'],
        ['3. VERIFICAÇÃO', 'Substitua x e y', 'Igualdade verdadeira ✓'],
        ['4. ISOLAR UMA LETRA', 'Prepara os sistemas', 'y = c − ax']
      ),
      pontos: [
        'Uma equação linear com duas incógnitas (<strong>ax + by = c</strong>) possui <strong>infinitos pares ordenados (x, y)</strong> como solução em ℝ.',
        'A ordem do par importa sempre: o <strong>1º número é x</strong> e o <strong>2º é y</strong>.',
        'Para testar um par, basta substituir <strong>x</strong> e <strong>y</strong> na equação e conferir se a igualdade é verdadeira.'
      ]
    },

    abertura: [
      {
        id: 'm108-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 30,
        q: 'Quantas soluções em ℝ possui a equação <strong>x − y = 4</strong>?',
        alts: ['Uma', 'Duas', 'Infinitas', 'Nenhuma'],
        correta: 2,
        res: 'Uma única equação linear com duas incógnitas possui infinitos pares ordenados solução.'
      },
      {
        id: 'm108-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 30,
        q: 'No par ordenado <strong>(5, 1)</strong>, qual valor corresponde à incógnita <strong>y</strong>?',
        alts: ['1', '5', '6', '4'],
        correta: 0,
        res: 'Por convenção, em (x, y) o segundo valor é y = 1.'
      },
      {
        id: 'm108-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 30,
        q: 'Qual par é solução de <strong>x + y = 10</strong>?',
        alts: ['(3, 6)', '(4, 5)', '(2, 9)', '(7, 3)'],
        correta: 3,
        res: '7 + 3 = 10 ✓.'
      },
      {
        id: 'm108-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 30,
        q: 'Os pares <strong>(2, 5)</strong> e <strong>(5, 2)</strong> representam:',
        alts: [
          'O mesmo par ordenado.',
          'Pares ordenados diferentes.',
          'Apenas uma solução de 2x + y = 9.',
          'Números opostos.'
        ],
        correta: 1,
        res: 'A ordem importa em pares ordenados: (2, 5) tem x = 2, enquanto (5, 2) tem x = 5.'
      },
      {
        id: 'm108-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 30,
        q: 'Para saber se <strong>(3, 2)</strong> é solução de <strong>2x + y = 8</strong>, devemos:',
        alts: [
          'Substituir x = 3 e y = 2 e conferir se 2(3) + 2 = 8.',
          'Somar 3 + 2 e comparar com 8.',
          'Multiplicar 3 × 2 e comparar com 8.',
          'Trocar x e y de lugar.'
        ],
        correta: 0,
        res: 'Substituindo corretamente: 2(3) + 2 = 6 + 2 = 8 ✓.'
      },
      {
        id: 'm108-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 60,
        q: 'Na equação <strong>3x − y = 7</strong>, se <strong>x = 4</strong>, então <strong>y</strong> vale:',
        alts: ['y = 1', 'y = 19', 'y = 5', 'y = −5'],
        correta: 2,
        res: '3(4) − y = 7 ⇒ 12 − y = 7 ⇒ y = 5.'
      },
      {
        id: 'm108-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 60,
        q: 'Ao multiplicar todos os termos de <strong>x + y = 8</strong> por <strong>−2</strong>, a equação equivalente correta é:',
        alts: [
          '−2x + y = −16',
          '−2x − 2y = −16',
          '−2x − 2y = 8',
          '−2x − 2y = −8'
        ],
        correta: 1,
        res: 'Todos os termos devem ser multiplicados por −2, inclusive o segundo membro: −2x − 2y = −16.'
      },
      {
        id: 'm108-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 107', tempo: 60,
        q: 'Qual par satisfaz <strong>ao mesmo tempo</strong> <strong>x + y = 10</strong> e <strong>x − y = 4</strong>?',
        alts: ['(6, 4)', '(8, 2)', '(5, 5)', '(7, 3)'],
        correta: 3,
        res: 'Testando (7, 3): 7 + 3 = 10 ✓ e 7 − 3 = 4 ✓.'
      }
    ],

    fechamento: [
      {
        id: 'm108-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 30,
        q: 'Qual é o objetivo central do <strong>método da adição</strong> ao somar duas equações de um sistema?',
        alts: [
          'Dobrar as duas incógnitas ao mesmo tempo.',
          'Eliminar uma das incógnitas para obter uma equação do 1º grau com apenas uma letra.',
          'Trocar x por y.',
          'Achar apenas o valor do termo independente.'
        ],
        correta: 1,
        res: 'Somando termos opostos (como +y e −y), uma incógnita desaparece e resolvemos facilmente a outra.'
      },
      {
        id: 'm108-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 30,
        q: 'Quando podemos somar as duas equações <strong>diretamente</strong> sem multiplicar nenhuma antes?',
        alts: [
          'Quando uma incógnita aparece com coeficientes opostos (ex.: +y e −y).',
          'Quando as duas equações têm o mesmo resultado.',
          'Quando não existe sinal de menos.',
          'Apenas quando x = 0.'
        ],
        correta: 0,
        res: 'Coeficientes opostos se anulam imediatamente na soma membro a membro.'
      },
      {
        id: 'm108-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 30,
        q: 'Somando as equações <strong>x + y = 12</strong> e <strong>x − y = 4</strong>, obtemos:',
        alts: ['2y = 16', '2x = 8', '2x = 16', 'x + y = 16'],
        correta: 2,
        res: '(x + x) + (y − y) = 12 + 4 ⇒ 2x = 16 ⇒ x = 8 (e y = 4).'
      },
      {
        id: 'm108-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 30,
        q: 'Qual é a solução do sistema <strong>{ 2x + y = 11 ; x − y = 4 }</strong>?',
        alts: ['S = {(4, 3)}', 'S = {(1, 5)}', 'S = {(6, −1)}', 'S = {(5, 1)}'],
        correta: 3,
        res: 'Somando: 3x = 15 ⇒ x = 5. Substituindo em x − y = 4: y = 1 ⇒ S = {(5, 1)}.'
      },
      {
        id: 'm108-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 30,
        q: 'Como deve ser escrita a solução final de um sistema 2×2 com <strong>x = 5</strong> e <strong>y = 1</strong>?',
        alts: ['S = {(5, 1)}', 'S = {5, 1}', 'S = {(1, 5)}', 'S = 6'],
        correta: 0,
        res: 'A solução é um conjunto formado pelo par ordenado (x, y): S = {(5, 1)}.'
      },
      {
        id: 'm108-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 30,
        q: 'No sistema <strong>{ x + y = 9 ; x − y = 3 }</strong>, o par ordenado solução é:',
        alts: ['(3, 6)', '(6, 3)', '(5, 4)', '(7, 2)'],
        correta: 1,
        res: '2x = 12 ⇒ x = 6; logo y = 9 − 6 = 3 ⇒ (6, 3).'
      },
      {
        id: 'm108-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 60,
        q: 'No sistema <strong>{ 3x + 2y = 16 ; x + 2y = 8 }</strong>, qual preparo mais rápido permite eliminar <strong>y</strong> por adição?',
        alts: [
          'Multiplicar a 1ª equação por 2.',
          'Somar diretamente sem multiplicar.',
          'Multiplicar a 2ª equação por −1.',
          'Multiplicar a 2ª equação por 3.'
        ],
        correta: 2,
        res: 'Multiplicando a 2ª por −1 obtemos −x − 2y = −8; somando com 3x + 2y = 16, eliminamos +2y e −2y!'
      },
      {
        id: 'm108-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 60,
        q: 'Resolva o sistema <strong>{ 3x + 2y = 16 ; x + 2y = 8 }</strong>.',
        alts: ['S = {(4, 2)}', 'S = {(2, 4)}', 'S = {(3, 3,5)}', 'S = {(5, 0,5)}'],
        correta: 0,
        res: 'Subtraindo (ou somando após ×(−1)): 2x = 8 ⇒ x = 4. Em x + 2y = 8: 2y = 4 ⇒ y = 2.'
      },
      {
        id: 'm108-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 60,
        q: 'Um aluno precisou multiplicar <strong>x + y = 8</strong> por <strong>−2</strong> e escreveu <strong>−2x − 2y = 8</strong>. Qual erro ele cometeu?',
        alts: [
          'Deveria ter multiplicado por +2.',
          'Esqueceu de multiplicar o segundo membro (8) por −2.',
          'Não poderia multiplicar a letra y.',
          'Esqueceu de inverter a equação.'
        ],
        correta: 1,
        res: 'Para manter a igualdade equivalente, TODOS os termos dos dois membros devem ser multiplicados: −2x − 2y = −16.'
      },
      {
        id: 'm108-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 60,
        q: 'No sistema <strong>{ 2x + y = 13 ; x + 2y = 11 }</strong>, qual é o valor de <strong>x + y</strong>?',
        alts: ['6', '9', '7', '8'],
        correta: 3,
        res: 'Somando as duas equações: 3x + 3y = 24 ⇒ dividindo por 3: x + y = 8!'
      },
      {
        id: 'm108-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 90,
        q: 'Resolva pelo método da adição: <strong>{ 3x + 2y = 12 ; 2x − 3y = −5 }</strong>.',
        alts: ['S = {(3, 2)}', 'S = {(4, 0)}', 'S = {(2, 3)}', 'S = {(1, 4)}'],
        correta: 2,
        res: 'Multiplicando a 1ª por 3 (9x + 6y = 36) e a 2ª por 2 (4x − 6y = −10): 13x = 26 ⇒ x = 2. Logo 6 + 2y = 12 ⇒ y = 3.'
      },
      {
        id: 'm108-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 108–109', tempo: 90,
        q: 'Ao aplicar o método da adição em um sistema, todas as incógnitas se anularam e restou a igualdade falsa <strong>0 = 5</strong>. Isso indica que o sistema:',
        alts: [
          'Tem como solução S = {(0, 5)}.',
          'Tem como solução S = {(5, 0)}.',
          'Possui infinitas soluções.',
          'Não possui solução (sistema impossível, S = ∅).'
        ],
        correta: 3,
        res: 'Chegar a uma contradição falsa (0 = 5) mostra que nenhuma dupla (x, y) satisfaz as duas equações ao mesmo tempo.'
      }
    ]
  };

  // =========================================================================
  // [57] Livro 6 • Cap. 16 • Módulos 110 e 111
  // Sistema de equações – Método da substituição (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-110-111'] = {
    titulo: 'Sistema de equações – Método da substituição',
    referencia: 'Livro 6 • Grupo 7 • Módulos 110 e 111',
    moduloAnterior: 'Módulos 108 e 109',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 108 e 109',
      titulo: 'O Essencial: Sistema de Equações — Método da Adição',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 108 e 109: Método da adição',
        'Método da Adição', 'Eliminar uma incógnita',
        ['1. COEF. OPOSTOS', 'Ex.: +y e −y prontos', 'Some direto membro a membro'],
        ['2. PREPARAR A EQUAÇÃO', 'Multiplique por constante', 'Inclusive o 2º membro!'],
        ['3. RESOLVER A 2ª LETRA', 'Substitua o valor achado', 'Em qualquer equação'],
        ['4. CONJUNTO SOLUÇÃO', 'Par ordenado (x, y)', 'Ex.: S = {(5, 1)}']
      ),
      pontos: [
        'No <strong>método da adição</strong>, somamos as duas equações para <strong>eliminar uma incógnita</strong> com coeficientes opostos.',
        'Quando não há termos opostos, multiplique <strong>todos os termos</strong> de uma (ou das duas) equações por uma constante adequada.',
        'Sempre escreva a resposta como <strong>par ordenado S = {(x, y)}</strong> e faça a prova real nas duas equações.'
      ]
    },

    abertura: [
      {
        id: 'm110-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 30,
        q: 'No método da adição, qual é o sinal ideal dos coeficientes da incógnita que será eliminada?',
        alts: ['Opostos (ex.: +2y e −2y).', 'Ambos positivos.', 'Ambos nulos.', 'Sempre frações.'],
        correta: 0,
        res: 'Coeficientes opostos somam zero e eliminam a incógnita diretamente.'
      },
      {
        id: 'm110-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 30,
        q: 'Resolvendo <strong>{ x + y = 14 ; x − y = 6 }</strong>, encontramos:',
        alts: ['(6, 8)', '(10, 4)', '(8, 6)', '(9, 5)'],
        correta: 1,
        res: '2x = 20 ⇒ x = 10; y = 14 − 10 = 4.'
      },
      {
        id: 'm110-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 30,
        q: 'Ao multiplicar uma equação por <strong>−1</strong> para preparar a adição, devemos trocar o sinal de:',
        alts: [
          'Apenas da incógnita x.',
          'Apenas do primeiro membro.',
          'Todos os termos, nos dois membros.',
          'Apenas do termo independente.'
        ],
        correta: 2,
        res: 'Multiplicar por −1 altera o sinal de cada termo de ambos os membros.'
      },
      {
        id: 'm110-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 30,
        q: 'Como representamos a solução <strong>x = 3, y = 7</strong> de um sistema?',
        alts: ['S = {7, 3}', 'S = 10', 'S = {(7, 3)}', 'S = {(3, 7)}'],
        correta: 3,
        res: 'A ordem é sempre (x, y): S = {(3, 7)}.'
      },
      {
        id: 'm110-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 30,
        q: 'Por que devemos <strong>conferir</strong> o par ordenado nas duas equações ao terminar?',
        alts: [
          'Porque a solução precisa tornar verdadeiras as duas equações simultaneamente.',
          'Porque cada equação tem uma solução diferente.',
          'Apenas para verificar o sinal de y.',
          'Porque o método da adição só vale para números inteiros.'
        ],
        correta: 0,
        res: 'Um par pode satisfazer uma equação e falhar na outra; a prova real confirma o acerto.'
      },
      {
        id: 'm110-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 60,
        q: 'Resolvendo <strong>{ 2x + y = 9 ; x + y = 6 }</strong>, obtemos:',
        alts: ['(2, 4)', '(3, 3)', '(4, 2)', '(1, 5)'],
        correta: 1,
        res: 'Multiplicando a 2ª por −1 e somando: x = 3. Logo y = 6 − 3 = 3.'
      },
      {
        id: 'm110-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 60,
        q: 'No sistema <strong>{ 3x − y = 7 ; x + y = 5 }</strong>, qual é o valor de <strong>x · y</strong>?',
        alts: ['8', '5', '6', '12'],
        correta: 2,
        res: 'Somando: 4x = 12 ⇒ x = 3; y = 5 − 3 = 2. Logo x · y = 3 × 2 = 6.'
      },
      {
        id: 'm110-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 108–109', tempo: 60,
        q: 'Quando uma das equações já traz uma incógnita <strong>isolada</strong> (como <strong>y = 2x</strong>), qual método costuma ser mais direto?',
        alts: [
          'Multiplicar por −10.',
          'Calcular o MMC.',
          'Descartar a equação.',
          'O método da substituição.'
        ],
        correta: 3,
        res: 'Se uma letra já está isolada, basta substituí-la diretamente na outra equação!'
      }
    ],

    fechamento: [
      {
        id: 'm110-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 30,
        q: 'Em qual situação o <strong>método da substituição</strong> costuma ser a escolha mais prática?',
        alts: [
          'Quando uma incógnita já está isolada ou tem coeficiente 1.',
          'Quando todos os coeficientes são frações grandes.',
          'Quando as duas equações são idênticas.',
          'Apenas quando x e y são iguais.'
        ],
        correta: 0,
        res: 'Com coeficiente 1 (ou já isolada), isolar a incógnita evita frações desnecessárias.'
      },
      {
        id: 'm110-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 30,
        q: 'Por que devemos usar <strong>parênteses</strong> ao substituir <strong>y = 3x − 2</strong> na outra equação?',
        alts: [
          'Porque toda equação do 1º grau exige parênteses.',
          'Para evitar erros de sinal ou de distributiva ao multiplicar ou subtrair a expressão inteira.',
          'Apenas para destacar o valor de x.',
          'Para transformar o sistema em adição.'
        ],
        correta: 1,
        res: 'Os parênteses garantem que coeficientes e sinais negativos sejam distribuídos por todos os termos da expressão.'
      },
      {
        id: 'm110-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 30,
        q: 'No sistema <strong>{ y = 2x ; x + y = 15 }</strong>, substituindo <strong>y</strong> na 2ª equação, obtemos:',
        alts: ['x + 2 = 15', '2y = 15', 'x + 2x = 15', 'x − 2x = 15'],
        correta: 2,
        res: 'Trocando y por 2x: x + (2x) = 15 ⇒ 3x = 15 ⇒ x = 5 e y = 10.'
      },
      {
        id: 'm110-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 30,
        q: 'A solução do sistema <strong>{ y = 2x ; x + y = 15 }</strong> é:',
        alts: ['S = {(10, 5)}', 'S = {(3, 12)}', 'S = {(6, 9)}', 'S = {(5, 10)}'],
        correta: 3,
        res: '3x = 15 ⇒ x = 5; y = 2(5) = 10 ⇒ S = {(5, 10)}.'
      },
      {
        id: 'm110-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 30,
        q: 'No roteiro da substituição, após encontrar o valor numérico de <strong>x</strong>, o último passo é:',
        alts: [
          'Voltar à equação isolada para calcular y e escrever S = {(x, y)}.',
          'Parar no valor de x, pois y não faz parte da solução.',
          'Somar as duas equações novamente.',
          'Trocar o sinal de x.'
        ],
        correta: 0,
        res: 'A solução de um sistema 2×2 exige o par completo (x, y).'
      },
      {
        id: 'm110-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 30,
        q: 'Resolva o sistema <strong>{ x = y + 3 ; x + y = 11 }</strong>.',
        alts: ['S = {(4, 7)}', 'S = {(7, 4)}', 'S = {(8, 3)}', 'S = {(6, 5)}'],
        correta: 1,
        res: '(y + 3) + y = 11 ⇒ 2y = 8 ⇒ y = 4; x = 4 + 3 = 7 ⇒ S = {(7, 4)}.'
      },
      {
        id: 'm110-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 60,
        q: 'Resolva pelo método da substituição: <strong>{ y = 3x − 2 ; 2x + y = 13 }</strong>.',
        alts: ['S = {(7, 3)}', 'S = {(4, 5)}', 'S = {(3, 7)}', 'S = {(2, 9)}'],
        correta: 2,
        res: '2x + (3x − 2) = 13 ⇒ 5x = 15 ⇒ x = 3; y = 3(3) − 2 = 7 ⇒ S = {(3, 7)}.'
      },
      {
        id: 'm110-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 60,
        q: 'Os métodos da <strong>adição</strong> e da <strong>substituição</strong> aplicados ao mesmo sistema 2×2:',
        alts: [
          'Produzem sempre a mesma solução.',
          'Dão soluções diferentes.',
          'Só coincidem quando x = y.',
          'Não podem ser usados no mesmo tipo de sistema.'
        ],
        correta: 0,
        res: 'São dois caminhos algébricos equivalentes para encontrar o mesmo par ordenado solução.'
      },
      {
        id: 'm110-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 60,
        q: 'Um aluno isolou <strong>y = 2x + 1</strong> da 1ª equação e substituiu na <strong>própria 1ª equação</strong>. O que vai acontecer?',
        alts: [
          'Vai achar rapidamente o valor de x.',
          'Vai obter uma identidade trivial (como 0 = 0), sem descobrir x nem y.',
          'Vai descobrir que o sistema é impossível.',
          'Vai achar o valor de y primeiro.'
        ],
        correta: 1,
        res: 'É obrigatório substituir na OUTRA equação; voltar na mesma apenas repete a informação já usada.'
      },
      {
        id: 'm110-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 60,
        q: 'No sistema <strong>{ y = 4 − x ; 3x − 2y = 7 }</strong>, ao substituir <strong>y</strong> corretamente, obtemos:',
        alts: ['3x − 8 − 2x = 7', '3x − 4 + x = 7', '3x − 8 + x = 7', '3x − 8 + 2x = 7'],
        correta: 3,
        res: '3x − 2(4 − x) = 7 ⇒ distribuindo −2: 3x − 8 + 2x = 7 (que dá 5x = 15 ⇒ x = 3 e y = 1).'
      },
      {
        id: 'm110-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 90,
        q: 'Resolva o sistema <strong>{ x − 2y = −1 ; 3x + 4y = 17 }</strong> isolando <strong>x</strong> na 1ª equação.',
        alts: ['S = {(4, 1,25)}', 'S = {(2, 3)}', 'S = {(3, 2)}', 'S = {(5, 3)}'],
        correta: 2,
        res: 'x = 2y − 1. Substituindo: 3(2y − 1) + 4y = 17 ⇒ 6y − 3 + 4y = 17 ⇒ 10y = 20 ⇒ y = 2; x = 2(2) − 1 = 3.'
      },
      {
        id: 'm110-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 110–111', tempo: 90,
        q: 'Se no sistema <strong>{ y = kx ; x + y = 12 }</strong> a solução é <strong>(3, 9)</strong>, qual é o valor de <strong>k</strong>?',
        alts: ['k = 2', 'k = 4', 'k = 6', 'k = 3'],
        correta: 3,
        res: 'Substituindo x = 3 e y = 9 em y = kx: 9 = k · 3 ⇒ k = 3.'
      }
    ]
  };

  // =========================================================================
  // [58] Livro 6 • Cap. 16 • Módulos 112 e 113
  // Problemas envolvendo sistema de equações do 1º grau (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-112-113'] = {
    titulo: 'Problemas envolvendo sistema de equações do 1º grau',
    referencia: 'Livro 6 • Grupo 7 • Módulos 112 e 113',
    moduloAnterior: 'Módulos 110 e 111',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 110 e 111',
      titulo: 'O Essencial: Sistema de Equações — Método da Substituição',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 110 e 111: Método da substituição',
        'Substituição', 'Isolar → Substituir → Voltar',
        ['1. QUANDO ESCOLHER', 'Letra já isolada ou coef. 1', 'Ex.: y = 2x + 1'],
        ['2. USO DE PARÊNTESES', 'Na outra equação!', 'Cuidado com sinal de −'],
        ['3. RESOLVA PARA X', 'Equação de 1 incógnita', 'Reduz ao 1º grau simples'],
        ['4. VOLTE E ACHE Y', 'Substitua o valor', 'Monte S = {(x, y)}']
      ),
      pontos: [
        'Prefira a <strong>substituição</strong> quando uma incógnita já está isolada ou tem <strong>coeficiente 1</strong>.',
        'Substitua sempre na <strong>OUTRA equação</strong> usando <strong>parênteses</strong> para não errar distributiva nem sinais.',
        'Ao achar a primeira incógnita, <strong>volte</strong> para descobrir a segunda e confira o par <strong>(x, y)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm112-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Em qual caso a substituição é imediata?',
        alts: ['Quando y = 3x + 1 já está isolado.', 'Quando não há incógnitas.', 'Quando há três equações.', 'Quando x é denominador.'],
        correta: 0,
        res: 'Uma incógnita já isolada permite substituição direta na outra equação.'
      },
      {
        id: 'm112-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Em <strong>{ y = 3x ; x + y = 20 }</strong>, o valor de <strong>x</strong> é:',
        alts: ['x = 15', 'x = 5', 'x = 4', 'x = 10'],
        correta: 1,
        res: 'x + 3x = 20 ⇒ 4x = 20 ⇒ x = 5 (e y = 15).'
      },
      {
        id: 'm112-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Devemos substituir a expressão isolada:',
        alts: ['Na própria equação.', 'Fora do sistema.', 'Na outra equação do sistema.', 'Em qualquer expressão aleatória.'],
        correta: 2,
        res: 'Substituir na outra equação combina as duas informações do problema.'
      },
      {
        id: 'm112-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Para traduzir <em>"a soma de dois números é 18"</em>, escrevemos:',
        alts: ['x − y = 18', 'x · y = 18', '2x = 18', 'x + y = 18'],
        correta: 3,
        res: 'Soma de duas incógnitas x e y igual a 18: x + y = 18.'
      },
      {
        id: 'm112-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 30,
        q: 'Os métodos da adição e substituição levam à:',
        alts: ['Mesma solução para o sistema.', 'Soluções opostas.', 'Soma das soluções.', 'Metade da solução.'],
        correta: 0,
        res: 'Ambos preservam as equações equivalentes e encontram exatamente o mesmo par (x, y).'
      },
      {
        id: 'm112-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 60,
        q: 'Resolva <strong>{ x = 2y − 1 ; x + y = 11 }</strong>.',
        alts: ['S = {(4, 7)}', 'S = {(7, 4)}', 'S = {(6, 5)}', 'S = {(8, 3)}'],
        correta: 1,
        res: '(2y − 1) + y = 11 ⇒ 3y = 12 ⇒ y = 4; x = 2(4) − 1 = 7.'
      },
      {
        id: 'm112-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 60,
        q: 'A tradução de <em>"um carro (4 rodas) e uma moto (2 rodas)"</em> para o total de rodas de <strong>x</strong> carros e <strong>y</strong> motos é:',
        alts: ['x + y', '2x + 4y', '4x + 2y', '4x · 2y'],
        correta: 2,
        res: 'Cada carro contribui com 4 rodas (4x) e cada moto com 2 rodas (2y): 4x + 2y.'
      },
      {
        id: 'm112-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 110–111', tempo: 60,
        q: 'Dois números têm soma <strong>12</strong> e diferença <strong>2</strong>. Quais são eles?',
        alts: ['8 e 4', '9 e 3', '10 e 2', '7 e 5'],
        correta: 3,
        res: 'x + y = 12 e x − y = 2 ⇒ 2x = 14 ⇒ x = 7 e y = 5.'
      }
    ],

    fechamento: [
      {
        id: 'm112-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 30,
        q: 'Qual é o <strong>primeiro passo</strong> ao modelar um problema usando sistema de equações?',
        alts: [
          'Somar todos os números do enunciado.',
          'Definir claramente o que representam as incógnitas x e y.',
          'Chutar valores até acertar.',
          'Escrever apenas uma equação.'
        ],
        correta: 1,
        res: 'Definir o significado de x e y evita inverter a resposta no final (ex.: confundir carros com motos).'
      },
      {
        id: 'm112-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 30,
        q: 'Um estacionamento tem <strong>20 veículos</strong> (carros <strong>x</strong> e motos <strong>y</strong>), somando <strong>64 rodas</strong>. Qual sistema representa a situação?',
        svg: mkFrota('Estacionamento com 20 veículos entre carros de 4 rodas e motos de 2 rodas, totalizando 64 rodas', 'x', 'y', '64'),
        alts: [
          'x + y = 20 e 4x + 2y = 64',
          'x + y = 64 e 4x + 2y = 20',
          'x − y = 20 e 2x + 4y = 64',
          '4x + y = 20 e x + 2y = 64'
        ],
        correta: 0,
        res: 'Contagem de veículos: x + y = 20. Contagem de rodas: 4x + 2y = 64.'
      },
      {
        id: 'm112-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 30,
        q: 'Resolvendo o estacionamento (<strong>20 veículos</strong> e <strong>64 rodas</strong>), quantos carros e quantas motos há?',
        alts: ['10 carros e 10 motos', '14 carros e 6 motos', '12 carros e 8 motos', '8 carros e 12 motos'],
        correta: 2,
        res: 'Multiplicando x + y = 20 por −2 e somando com 4x + 2y = 64: 2x = 24 ⇒ x = 12 carros e y = 8 motos.'
      },
      {
        id: 'm112-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 30,
        q: 'Por que devemos <strong>validar a resposta</strong> no enunciado após resolver o sistema?',
        alts: [
          'Para deixar o cálculo mais longo.',
          'Apenas quando o resultado for maior que 10.',
          'Para transformar o sistema em gráfico.',
          'Para conferir as duas condições do texto e se os valores fazem sentido real.'
        ],
        correta: 3,
        res: 'A prova real no contexto detecta erros de sinal e verifica coerência (ex.: quantidades inteiras positivas).'
      },
      {
        id: 'm112-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 30,
        q: 'A soma de dois números é <strong>30</strong> e um é o <strong>dobro</strong> do outro. Quais são os números?',
        alts: ['10 e 20', '15 e 15', '12 e 18', '5 e 25'],
        correta: 0,
        res: 'y = 2x e x + y = 30 ⇒ 3x = 30 ⇒ x = 10 e y = 20.'
      },
      {
        id: 'm112-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 30,
        q: 'Uma prova de <strong>20 questões</strong> vale +3 por acerto e −1 por erro. Se o aluno fez <strong>44 pontos</strong> respondendo tudo, quantas acertou?',
        alts: ['15', '16', '14', '12'],
        correta: 1,
        res: 'x + y = 20 e 3x − y = 44 ⇒ somando: 4x = 64 ⇒ x = 16 acertos (e 4 erros).'
      },
      {
        id: 'm112-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 60,
        q: 'Um ingresso inteiro custa <strong>R$ 20,00</strong> e a meia custa <strong>R$ 10,00</strong>. Foram vendidos <strong>50 ingressos</strong>, arrecadando <strong>R$ 720,00</strong>. Quantas <strong>meias-entradas</strong> foram vendidas?',
        alts: ['22', '26', '28', '30'],
        correta: 2,
        res: 'x + y = 50 e 20x + 10y = 720 ⇒ 2x + y = 72. Subtraindo: x = 22 inteiras ⇒ y = 50 − 22 = 28 meias!'
      },
      {
        id: 'm112-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 60,
        q: 'Se <strong>x</strong> é o número de cédulas de R$ 5 e <strong>y</strong> de R$ 10, totalizando <strong>15 cédulas</strong> e <strong>R$ 110,00</strong>, por que <strong>S = {(7, 8)}</strong> NÃO é o par correto?',
        alts: [
          'Porque 7(5) + 8(10) = 115 ≠ 110.',
          'Porque 7 + 8 ≠ 15.',
          'Porque não existem cédulas de R$ 5.',
          'Porque o par correto deveria ter números iguais.'
        ],
        correta: 0,
        res: '7×5 + 8×10 = 35 + 80 = 115. O correto é x = 8 cédulas de R$ 5 e y = 7 de R$ 10 (40 + 70 = 110).'
      },
      {
        id: 'm112-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 60,
        q: 'Ao modelar <em>"a idade de Ana hoje é o dobro da de Bia; daqui a 5 anos..."</em>, o que representa a idade de cada uma <strong>daqui a 5 anos</strong>?',
        alts: ['x + 5 e y (só uma envelhece)', 'x + 5 e y + 5', '5x e 5y', 'x − 5 e y − 5'],
        correta: 1,
        res: 'O tempo passa igualmente para ambas as pessoas: somamos +5 nas duas idades.'
      },
      {
        id: 'm112-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 60,
        q: 'Um retângulo tem perímetro <strong>34 cm</strong> e o comprimento mede <strong>3 cm a mais</strong> que a largura. Quais são suas dimensões?',
        alts: ['10 cm e 13 cm', '11 cm e 6 cm', '12 cm e 5 cm', '10 cm e 7 cm'],
        correta: 3,
        res: '2(x + y) = 34 ⇒ x + y = 17 e x − y = 3 ⇒ 2x = 20 ⇒ x = 10 cm e y = 7 cm.'
      },
      {
        id: 'm112-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 90,
        q: 'A soma das idades de pai e filho é <strong>48 anos</strong>. Há <strong>4 anos</strong>, a idade do pai era o <strong>triplo</strong> da idade do filho. Qual é a idade <strong>atual</strong> do filho?',
        alts: ['12 anos', '16 anos', '14 anos', '18 anos'],
        correta: 2,
        res: 'p + f = 48 e p − 4 = 3(f − 4) ⇒ p = 3f − 8. Substituindo: 4f − 8 = 48 ⇒ 4f = 56 ⇒ f = 14 anos (e pai 34 anos; há 4 anos: 30 = 3×10!).'
      },
      {
        id: 'm112-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 112–113', tempo: 90,
        q: 'Um estudante montou um sistema para achar a quantidade de alunos e alunas em uma sala e encontrou <strong>x = 14,5</strong>. O que esse resultado indica?',
        alts: [
          'Que há 14 alunos e meio.',
          'Que o problema tem infinitas soluções.',
          'Que basta arredondar para 15 sempre.',
          'Que há erro no enunciado ou na resolução, pois pessoas devem ser números inteiros.'
        ],
        correta: 3,
        res: 'Quantidades discretas (pessoas, veículos, moedas) não podem ser fracionárias; um valor como 14,5 sinaliza inconsistência a revisar.'
      }
    ]
  };

  // =========================================================================
  // [59] Livro 6 • Cap. 16 • Módulos 114 e 115
  // Equações e plano cartesiano (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-114-115'] = {
    titulo: 'Equações e plano cartesiano',
    referencia: 'Livro 6 • Grupo 7 • Módulos 114 e 115',
    moduloAnterior: 'Módulos 112 e 113',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 112 e 113',
      titulo: 'O Essencial: Problemas com Sistemas de Equações do 1º Grau',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 112 e 113: Problemas com sistemas',
        'Modelagem 2×2', 'Texto → Sistema → Solução',
        ['1. DEFINIR x E Y', 'Nomeie cada grandeza', 'Evita trocar na resposta'],
        ['2. DUAS EQUAÇÕES', 'Contagem: x + y = N', 'Valor/rodas: ax + by = V'],
        ['3. RESOLVER', 'Adição ou substituição', 'Escolha o mais rápido'],
        ['4. VALIDAR NO TEXTO', 'Confira as 2 condições', 'Faz sentido real?']
      ),
      pontos: [
        'Comece sempre <strong>definindo claramente x e y</strong> antes de traduzir cada frase em uma equação.',
        'Em problemas clássicos (veículos/rodas, ingressos, cédulas), uma equação expressa a <strong>contagem</strong> e outra o <strong>total de valor/rodas</strong>.',
        'Ao final, <strong>valide a resposta</strong> no enunciado: quantidades discretas precisam ser inteiras e positivas.'
      ]
    },

    abertura: [
      {
        id: 'm114-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Qual é o primeiro passo para resolver um problema com duas incógnitas usando sistema?',
        alts: [
          'Identificar e nomear o que representam x e y.',
          'Calcular o MMC.',
          'Descartar uma das frases do texto.',
          'Somar todos os dados.'
        ],
        correta: 0,
        res: 'Definir as variáveis com clareza orienta a montagem correta das duas equações.'
      },
      {
        id: 'm114-a02', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'A soma de dois números é <strong>16</strong> e a diferença é <strong>4</strong>. O maior número é:',
        alts: ['8', '10', '12', '6'],
        correta: 1,
        res: 'x + y = 16 e x − y = 4 ⇒ 2x = 20 ⇒ x = 10 (e y = 6).'
      },
      {
        id: 'm114-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Um par ordenado <strong>(x, y)</strong> com <strong>x = 0</strong> fica localizado exatamente sobre qual eixo?',
        alts: ['Eixo x (horizontal).', 'Fora dos eixos.', 'Eixo y (vertical).', 'Apenas no 3º quadrante.'],
        correta: 2,
        res: 'Pontos de abscissa x = 0 têm forma (0, y) e pertencem ao eixo das ordenadas (eixo y).'
      },
      {
        id: 'm114-a04', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Um ingresso adulto vale R$ 15 e infantil R$ 8. O total arrecadado com <strong>a</strong> adultos e <strong>c</strong> crianças é:',
        alts: ['a + c', '8a + 15c', '15a · 8c', '15a + 8c'],
        correta: 3,
        res: 'Multiplicamos cada quantidade pelo seu valor unitário: 15a + 8c.'
      },
      {
        id: 'm114-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 30,
        q: 'Ao validar a solução de um problema, conferimos se os valores:',
        alts: [
          'Atendem às duas condições do texto e fazem sentido no contexto.',
          'São sempre maiores que 100.',
          'Têm sinais opostos.',
          'São sempre múltiplos de 5.'
        ],
        correta: 0,
        res: 'Validar no enunciado confirma que não houve erro de montagem nem de conta.'
      },
      {
        id: 'm114-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 60,
        q: 'Um curral tem <strong>10 animais</strong> entre galinhas (2 pés) e vacas (4 pés), totalizando <strong>28 pés</strong>. Quantas são as <strong>vacas</strong>?',
        alts: ['6', '4', '5', '3'],
        correta: 1,
        res: 'g + v = 10 e 2g + 4v = 28 ⇒ 2v = 8 ⇒ v = 4 vacas (e 6 galinhas).'
      },
      {
        id: 'm114-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 60,
        q: 'Se <strong>x</strong> e <strong>y</strong> representam idades hoje, daqui a <strong>7 anos</strong> a soma das idades aumentará em:',
        alts: ['7 anos', '0 anos', '14 anos', '49 anos'],
        correta: 2,
        res: 'Cada pessoa ganha 7 anos: (x + 7) + (y + 7) = x + y + 14.'
      },
      {
        id: 'm114-a08', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 112–113', tempo: 60,
        q: 'Para a equação <strong>x + y = 4</strong>, quando <strong>y = 0</strong>, o par ordenado obtido é:',
        alts: ['(0, 4)', '(2, 2)', '(−4, 0)', '(4, 0)'],
        correta: 3,
        res: 'x + 0 = 4 ⇒ x = 4, gerando o ponto (4, 0) no eixo x.'
      }
    ],

    fechamento: [
      {
        id: 'm114-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 30,
        q: 'No plano cartesiano, o conjunto de todas as soluções reais de uma equação do 1º grau como <strong>ax + by = c</strong> forma sempre uma:',
        alts: ['Reta', 'Parábola', 'Circunferência', 'Região retangular'],
        correta: 0,
        res: 'Por isso se chama equação linear: todos os pares (x, y) ficam alinhados sobre uma reta.'
      },
      {
        id: 'm114-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 30,
        q: 'Quantos <strong>pontos distintos</strong> no mínimo são necessários para traçar com régua toda a reta de uma equação linear?',
        alts: ['Apenas 1 ponto', '2 pontos', '4 pontos', 'Infinitos pontos'],
        correta: 1,
        res: 'Por dois pontos distintos passa exatamente uma única reta!'
      },
      {
        id: 'm114-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 30,
        q: 'Para descobrir onde a reta corta o <strong>eixo y</strong>, devemos substituir:',
        alts: ['y = 0', 'x = 1', 'x = 0', 'y = 1'],
        correta: 2,
        res: 'Todo ponto sobre o eixo y possui abscissa x = 0.'
      },
      {
        id: 'm114-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 30,
        q: 'Em quais pontos a reta da equação <strong>x + y = 4</strong> cruza os eixos <strong>y</strong> e <strong>x</strong>, respectivamente?',
        alts: ['(4, 0) e (0, 4)', '(2, 2) e (0, 0)', '(0, 2) e (2, 0)', '(0, 4) e (4, 0)'],
        correta: 3,
        res: 'Fazendo x = 0 temos y = 4 → (0, 4). Fazendo y = 0 temos x = 4 → (4, 0).'
      },
      {
        id: 'm114-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 30,
        q: 'Observe o gráfico da reta <strong>y = 2x − 2</strong>. Quais são os seus cruzamentos com os eixos?',
        svg: mkCart('Plano cartesiano com a reta y = 2x − 2 cruzando os eixos em (0, −2) e (1, 0)', {
          xmin: -3, xmax: 4, ymin: -4, ymax: 4, s: 20, ox: 185, oy: 108, tStep: 1,
          tag: 'y = 2x − 2',
          retas: [{ x1: -1, y1: -4, x2: 3, y2: 4, cor: '#2563eb', sw: 2.5 }],
          pts: [
            { x: 0, y: -2, cor: '#dc2626', lbl: 'A', dx: -16, dy: 4, ta: 'end' },
            { x: 1, y: 0, cor: '#059669', lbl: 'B', dx: 8, dy: 14, ta: 'start' }
          ]
        }),
        alts: ['A(0, −2) e B(1, 0)', 'A(−2, 0) e B(0, 1)', 'A(0, 2) e B(1, 0)', 'A(0, −2) e B(−1, 0)'],
        correta: 0,
        res: 'x = 0 ⇒ y = −2 → A(0, −2); y = 0 ⇒ 2x = 2 ⇒ x = 1 → B(1, 0).'
      },
      {
        id: 'm114-f06', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 30,
        q: 'Para encontrar onde a reta corta o <strong>eixo x</strong>, fazemos:',
        alts: ['x = 0', 'y = 0', 'x = y', 'x = −1'],
        correta: 1,
        res: 'Todo ponto sobre o eixo horizontal (eixo x) tem ordenada y = 0.'
      },
      {
        id: 'm114-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 60,
        q: 'Qual dos pontos abaixo <strong>pertence</strong> à reta da equação <strong>y = 3x − 1</strong>?',
        alts: ['(1, 3)', '(0, 1)', '(2, 5)', '(−1, 2)'],
        correta: 2,
        res: 'Testando (2, 5): y = 3(2) − 1 = 6 − 1 = 5 ✓.'
      },
      {
        id: 'm114-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 60,
        q: 'Na equação <strong>y = mx + q</strong>, o valor de <strong>q</strong> indica diretamente:',
        alts: [
          'A altura em que a reta corta o eixo y: ponto (0, q).',
          'O ponto onde a reta corta o eixo x: ponto (q, 0).',
          'A distância da reta até o ponto (1, 1).',
          'O total de quadrantes que a reta evita.'
        ],
        correta: 0,
        res: 'Substituindo x = 0 em y = mx + q obtemos y = q, ou seja, o intercepto vertical (0, q).'
      },
      {
        id: 'm114-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 60,
        q: 'Se uma equação do plano cartesiano tem a forma <strong>y = 3</strong> (para qualquer x), sua reta é:',
        alts: [
          'Vertical, passando por (3, 0).',
          'Horizontal, paralela ao eixo x, passando por (0, 3).',
          'Inclinada, passando pela origem (0, 0).',
          'Inexistente no plano cartesiano.'
        ],
        correta: 1,
        res: 'Todos os pontos têm ordenada fixa y = 3 — por exemplo (0, 3), (2, 3), (−1, 3) — formando uma reta horizontal.'
      },
      {
        id: 'm114-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 60,
        q: 'Qual é o ponto onde a reta <strong>2x − y = 6</strong> corta o <strong>eixo x</strong>?',
        alts: ['(0, −6)', '(0, 3)', '(−3, 0)', '(3, 0)'],
        correta: 3,
        res: 'Fazendo y = 0: 2x = 6 ⇒ x = 3 → ponto (3, 0).'
      },
      {
        id: 'm114-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 90,
        q: 'A reta <strong>2x + y = 8</strong> forma um triângulo com os eixos <strong>x</strong> e <strong>y</strong> no 1º quadrante. Qual é a <strong>área</strong> desse triângulo?',
        alts: ['8', '32', '16', '12'],
        correta: 2,
        res: 'Interceptos: x = 0 ⇒ (0, 8) (altura = 8) e y = 0 ⇒ (4, 0) (base = 4). Área = (4 × 8) ÷ 2 = 16.'
      },
      {
        id: 'm114-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 114–115', tempo: 90,
        q: 'Por que uma reta do tipo <strong>y = mx</strong> (sem termo constante) passa sempre pela <strong>origem (0, 0)</strong>?',
        alts: [
          'Porque m é sempre igual a zero.',
          'Porque a reta é sempre horizontal.',
          'Porque não corta o eixo x.',
          'Porque ao substituir x = 0 obtemos sempre y = m·0 = 0.'
        ],
        correta: 3,
        res: 'O par (0, 0) satisfaz y = mx para qualquer inclinação m.'
      }
    ]
  };

  // =========================================================================
  // [60] Livro 6 • Cap. 16 • Módulos 116 e 117
  // Resolução gráfica de sistema de equações (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-116-117'] = {
    titulo: 'Resolução gráfica de sistema de equações',
    referencia: 'Livro 6 • Grupo 7 • Módulos 116 e 117',
    moduloAnterior: 'Módulos 114 e 115',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 114 e 115',
      titulo: 'O Essencial: Equações e Plano Cartesiano',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 114 e 115: Equações e plano cartesiano',
        'Equação = Reta', 'Geometria no plano',
        ['1. LINEAR = RETA', 'Cada par (x, y) é um ponto', 'Todos ficam alinhados'],
        ['2. BASTAM 2 PONTOS', '2 pontos distintos', 'Definem uma única reta'],
        ['3. CORTE NO EIXO y', 'Faça x = 0', 'Ponto (0, q)'],
        ['4. CORTE NO EIXO x', 'Faça y = 0', 'Ponto (x, 0)']
      ),
      pontos: [
        'As soluções reais de <strong>ax + by = c</strong> formam sempre uma <strong>reta</strong> no plano cartesiano.',
        'Bastam <strong>2 pontos distintos</strong> para traçar toda a reta com precisão.',
        'Os cruzamentos com os eixos são os mais fáceis: <strong>x = 0</strong> (eixo y) e <strong>y = 0</strong> (eixo x).'
      ]
    },

    abertura: [
      {
        id: 'm116-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 30,
        q: 'Qual figura geométrica representa as soluções de <strong>y = x + 1</strong> no plano cartesiano?',
        alts: ['Uma reta.', 'Um círculo.', 'Um quadrado.', 'Apenas dois pontos isolados.'],
        correta: 0,
        res: 'Toda equação do 1º grau com duas incógnitas gera uma reta.'
      },
      {
        id: 'm116-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 30,
        q: 'Quantos pontos distintos bastam para traçar uma reta?',
        alts: ['1', '2', '3', '5'],
        correta: 1,
        res: 'Dois pontos distintos determinam unicamente uma reta.'
      },
      {
        id: 'm116-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 30,
        q: 'Onde a reta <strong>y = x + 1</strong> corta o <strong>eixo y</strong>?',
        alts: ['(1, 0)', '(−1, 0)', '(0, 1)', '(0, −1)'],
        correta: 2,
        res: 'x = 0 ⇒ y = 1 → ponto (0, 1).'
      },
      {
        id: 'm116-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 30,
        q: 'Onde a reta <strong>y = −x + 5</strong> corta o <strong>eixo x</strong>?',
        alts: ['(0, 5)', '(−5, 0)', '(1, 4)', '(5, 0)'],
        correta: 3,
        res: 'y = 0 ⇒ 0 = −x + 5 ⇒ x = 5 → ponto (5, 0).'
      },
      {
        id: 'm116-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 30,
        q: 'O que acontece quando colocamos <strong>duas equações</strong> no mesmo plano cartesiano?',
        alts: [
          'Obtemos duas retas que podem se cruzar, ser paralelas ou coincidir.',
          'Sempre obtemos uma única reta.',
          'As retas nunca podem se cruzar.',
          'Uma delas desaparece.'
        ],
        correta: 0,
        res: 'Duas retas num plano podem ser concorrentes (SPD), paralelas distintas (SI) ou coincidentes (SPI).'
      },
      {
        id: 'm116-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 60,
        q: 'Verifique qual ponto pertence <strong>ao mesmo tempo</strong> a <strong>y = x + 1</strong> e <strong>y = −x + 5</strong>:',
        alts: ['(1, 2)', '(2, 3)', '(3, 2)', '(0, 5)'],
        correta: 1,
        res: 'Em (2, 3): 2 + 1 = 3 ✓ e −2 + 5 = 3 ✓.'
      },
      {
        id: 'm116-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 60,
        q: 'As retas <strong>y = 2x + 1</strong> e <strong>y = 2x + 4</strong> têm a mesma inclinação (m = 2) e cortes diferentes no eixo y. Elas são:',
        alts: ['Concorrentes.', 'Coincidentes.', 'Paralelas distintas.', 'Perpendiculares.'],
        correta: 2,
        res: 'Mesmo coeficiente angular com termos independentes distintos gera retas paralelas que nunca se tocam.'
      },
      {
        id: 'm116-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 114–115', tempo: 60,
        q: 'A equação <strong>2x + 2y = 8</strong> comparada a <strong>x + y = 4</strong> representa:',
        alts: [
          'Uma reta paralela distante.',
          'Uma reta perpendicular.',
          'Um sistema sem solução.',
          'A mesma reta (retas coincidentes).'
        ],
        correta: 3,
        res: 'Dividindo 2x + 2y = 8 por 2 obtemos exatamente x + y = 4.'
      }
    ],

    fechamento: [
      {
        id: 'm116-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 30,
        q: 'Quando as duas retas de um sistema 2×2 são <strong>concorrentes</strong> (cruzam-se em um único ponto), o sistema é classificado como:',
        alts: ['SI (impossível)', 'SPD (possível e determinado)', 'SPI (possível e indeterminado)', 'Incompleto'],
        correta: 1,
        res: 'Um único ponto de interseção significa solução única: Sistema Possível e Determinado (SPD).'
      },
      {
        id: 'm116-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 30,
        q: 'Retas <strong>paralelas distintas</strong> no gráfico representam um sistema:',
        alts: ['SI — sem solução (S = ∅).', 'SPD — solução única.', 'SPI — infinitas soluções.', 'Com exatamente duas soluções.'],
        correta: 0,
        res: 'Como retas paralelas distintas nunca se encontram, não existe par ordenado comum: Sistema Impossível (SI).'
      },
      {
        id: 'm116-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 30,
        q: 'Quando duas retas são <strong>coincidentes</strong> (uma sobreposta à outra), o sistema possui:',
        alts: ['Nenhuma solução.', 'Apenas uma solução.', 'Infinitas soluções (SPI).', 'Duas soluções.'],
        correta: 2,
        res: 'Todos os infinitos pontos da reta pertencem às duas equações: Sistema Possível e Indeterminado (SPI).'
      },
      {
        id: 'm116-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 30,
        q: 'Leia no gráfico o ponto de interseção <strong>P</strong> que resolve o sistema <strong>{ y = x + 1 ; y = −x + 5 }</strong>:',
        svg: mkCart('Plano cartesiano com as retas y = x + 1 e y = −x + 5 se cruzando no ponto P(2, 3)', {
          xmin: -1, xmax: 6, ymin: -1, ymax: 6, s: 22, ox: 150, oy: 162, tStep: 1,
          tag: 'INTERSEÇÃO DE RETAS (SPD)',
          retas: [
            { x1: -1, y1: 0, x2: 4.5, y2: 5.5, cor: '#2563eb', sw: 2.3, lbl: 'y=x+1', lx: 3.6, ly: 5.4, ta: 'start' },
            { x1: 0, y1: 5, x2: 6, y2: -1, cor: '#dc2626', sw: 2.3, lbl: 'y=−x+5', lx: 4.6, ly: 1.0, ta: 'start' }
          ],
          segs: [
            { x1: 2, y1: 0, x2: 2, y2: 3, cor: '#64748b', dash: true },
            { x1: 0, y1: 3, x2: 2, y2: 3, cor: '#64748b', dash: true }
          ],
          pts: [{ x: 2, y: 3, cor: '#059669', r: 5.5, lbl: 'P', dx: 7, dy: -8, ta: 'start' }]
        }),
        alts: ['P(3, 2)', 'P(1, 4)', 'P(2, 2)', 'P(2, 3)'],
        correta: 3,
        res: 'Igualando x + 1 = −x + 5 ⇒ 2x = 4 ⇒ x = 2 e y = 3. O ponto de cruzamento é P(2, 3).'
      },
      {
        id: 'm116-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 30,
        q: 'Geometricamente, o que significa o ponto <strong>P(2, 3)</strong> ser solução de um sistema?',
        alts: [
          'Que P pertence às duas retas ao mesmo tempo.',
          'Que P é sempre o corte no eixo x.',
          'Que as duas retas são paralelas.',
          'Que apenas a 1ª reta passa por P.'
        ],
        correta: 0,
        res: 'A interseção reúne exatamente os pontos que pertencem simultaneamente a ambas as retas.'
      },
      {
        id: 'm116-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 30,
        q: 'Classifique o sistema <strong>{ y = 2x + 1 ; y = 2x − 3 }</strong>.',
        alts: ['SPD', 'SI', 'SPI', 'Não é um sistema'],
        correta: 1,
        res: 'Mesma inclinação (m = 2) e cortes diferentes (+1 ≠ −3): retas paralelas distintas ⇒ SI.'
      },
      {
        id: 'm116-f07', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 60,
        q: 'Classifique o sistema <strong>{ x + y = 3 ; 2x + 2y = 6 }</strong>.',
        alts: ['SPD', 'SI', 'SPI', 'Impossível'],
        correta: 2,
        res: 'A 2ª equação é o dobro exato da 1ª: retas coincidentes ⇒ infinitas soluções (SPI).'
      },
      {
        id: 'm116-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 60,
        q: 'Ao olhar duas retas no plano com <strong>inclinações diferentes</strong> (m₁ ≠ m₂), podemos garantir que o sistema é:',
        alts: [
          'SPD (solução única).',
          'SI (sem solução).',
          'SPI (infinitas soluções).',
          'Sempre com solução na origem (0, 0).'
        ],
        correta: 0,
        res: 'Retas de inclinações distintas no mesmo plano sempre se encontram em um único ponto!'
      },
      {
        id: 'm116-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 60,
        q: 'Determine o ponto de interseção das retas <strong>y = 2x − 1</strong> e <strong>y = x + 2</strong>.',
        alts: ['(2, 3)', '(3, 5)', '(1, 1)', '(4, 7)'],
        correta: 1,
        res: '2x − 1 = x + 2 ⇒ x = 3; y = 3 + 2 = 5 → ponto (3, 5).'
      },
      {
        id: 'm116-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 60,
        q: 'Se um sistema é classificado como <strong>SI</strong>, qual resultado aparece quando tentamos resolvê-lo por adição?',
        alts: [
          'Uma solução única inteira.',
          'Uma identidade verdadeira como 0 = 0.',
          'Uma solução negativa.',
          'Uma igualdade falsa como 0 = 4.'
        ],
        correta: 3,
        res: 'Contradição falsa (0 = 4) corresponde geometricamente a retas paralelas distintas (SI).'
      },
      {
        id: 'm116-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 90,
        q: 'Para qual valor de <strong>k</strong> o sistema <strong>{ y = 3x + 2 ; y = kx − 1 }</strong> é <strong>impossível (SI)</strong>?',
        alts: ['k = 0', 'k = −3', 'k = 3', 'k = 2'],
        correta: 2,
        res: 'Para ser paralelo distinto (SI), as inclinações devem ser iguais (k = 3) e os cortes diferentes (2 ≠ −1).'
      },
      {
        id: 'm116-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 116–117', tempo: 90,
        q: 'Para que o sistema <strong>{ x + 2y = 4 ; 2x + 4y = c }</strong> seja <strong>SPI</strong> (retas coincidentes), o valor de <strong>c</strong> deve ser:',
        alts: ['c = 4', 'c = 2', 'c = 6', 'c = 8'],
        correta: 3,
        res: 'Multiplicando a 1ª equação por 2 obtemos 2x + 4y = 8; logo c = 8 torna as retas coincidentes.'
      }
    ]
  };

  // =========================================================================
  // [61] Livro 6 • Cap. 16 • Módulos 118 a 120
  // Sistema de equações fracionárias (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l06-mod-118-120'] = {
    titulo: 'Sistema de equações fracionárias',
    referencia: 'Livro 6 • Grupo 7 • Módulos 118 a 120',
    moduloAnterior: 'Módulos 116 e 117',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 116 e 117',
      titulo: 'O Essencial: Resolução Gráfica de Sistemas (SPD, SI e SPI)',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 116 e 117: Resolução gráfica',
        'Gráfico de Sistemas', 'Posição de 2 retas',
        ['1. CONCORRENTES (SPD)', 'Cruzam em 1 ponto P(x,y)', 'Solução única'],
        ['2. PARALELAS (SI)', 'Mesma inclinação, ≠ corte', 'Sem solução (S = ∅)'],
        ['3. COINCIDENTES (SPI)', 'Mesma reta sobreposta', 'Infinitas soluções'],
        ['4. ÁLGEBRA ↔ GRÁFICO', '0 = 4 → SI', '0 = 0 → SPI']
      ),
      pontos: [
        'A solução de um sistema 2×2 é o <strong>ponto de interseção</strong> das duas retas (<strong>SPD</strong>).',
        'Retas <strong>paralelas distintas</strong> não se cruzam (<strong>SI</strong>, <strong>S = ∅</strong>); retas <strong>coincidentes</strong> têm <strong>infinitas soluções</strong> (<strong>SPI</strong>).',
        'Na álgebra: contradição (<strong>0 = k ≠ 0</strong>) indica <strong>SI</strong>; identidade (<strong>0 = 0</strong>) indica <strong>SPI</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm118-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 30,
        q: 'Um sistema cujas retas se cruzam em um único ponto é chamado de:',
        alts: ['SPD', 'SI', 'SPI', 'Fracionário'],
        correta: 0,
        res: 'Sistema Possível e Determinado (SPD): solução única.'
      },
      {
        id: 'm118-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 30,
        q: 'Quando duas retas são paralelas distintas, o conjunto solução é:',
        alts: ['{(0, 0)}', '∅', 'ℝ²', '{(1, 1)}'],
        correta: 1,
        res: 'Sem ponto de interseção, o sistema é impossível: S = ∅.'
      },
      {
        id: 'm118-a03', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 30,
        q: 'Retas coincidentes correspondem à sigla:',
        alts: ['SPD', 'SI', 'SPI', 'C.E.'],
        correta: 2,
        res: 'Sistema Possível e Indeterminado (SPI): infinitas soluções.'
      },
      {
        id: 'm118-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 30,
        q: 'As retas <strong>y = x</strong> e <strong>y = 2</strong> se cruzam no ponto:',
        alts: ['(0, 2)', '(2, 0)', '(1, 2)', '(2, 2)'],
        correta: 3,
        res: 'Se y = 2 e y = x, então x = 2: ponto (2, 2).'
      },
      {
        id: 'm118-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 30,
        q: 'Para um sistema com <strong>' + F('1', 'x') + '</strong> e <strong>' + F('1', 'y') + '</strong>, qual é a condição de existência básica?',
        alts: ['x ≠ 0 e y ≠ 0', 'x = y', 'x > y', 'x + y = 0'],
        correta: 0,
        res: 'Nenhum denominador pode se anular: x ≠ 0 e y ≠ 0.'
      },
      {
        id: 'm118-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 60,
        q: 'Se <strong>u = ' + F('1', 'x') + ' = ' + F('1', '5') + '</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['1/5', '5', '−5', '0'],
        correta: 1,
        res: 'Invertendo ambos os lados: x = 5.'
      },
      {
        id: 'm118-a07', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 60,
        q: 'O sistema <strong>{ u + v = 1 ; u − v = 0 }</strong> tem como solução:',
        alts: ['(1, 0)', '(0, 1)', '(1/2, 1/2)', '(2, 2)'],
        correta: 2,
        res: 'Somando: 2u = 1 ⇒ u = 1/2 e v = 1/2.'
      },
      {
        id: 'm118-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 116–117', tempo: 60,
        q: 'O que significa a classificação <strong>SPD</strong>?',
        alts: [
          'Sistema Paralelo Duplo.',
          'Sistema Perfeito e Direto.',
          'Sistema Possível e Indeterminado.',
          'Sistema Possível e Determinado (1 solução).'
        ],
        correta: 3,
        res: 'SPD: Possível (tem solução) e Determinado (única).'
      }
    ],

    fechamento: [
      {
        id: 'm118-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 30,
        q: 'Por que usamos a <strong>mudança de variável u = ' + F('1', 'x') + ' e v = ' + F('1', 'y') + '</strong> em sistemas fracionários?',
        alts: [
          'Para eliminar a condição de existência.',
          'Para transformar o sistema fracionário em um sistema linear comum.',
          'Para evitar inverter no final.',
          'Porque adição não funciona com frações.'
        ],
        correta: 1,
        res: 'Com u = 1/x e v = 1/y, o sistema vira um 2×2 linear simples que resolvemos por adição ou substituição.'
      },
      {
        id: 'm118-f02', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 30,
        q: 'Após resolver um sistema por mudança de variável, obteve-se <strong>u = ' + F('1', '2') + '</strong> e <strong>v = ' + F('1', '5') + '</strong>. Quais são <strong>x</strong> e <strong>y</strong>?',
        svg: mkCards('Mudança de variável u = 1/x = 1/2 e v = 1/y = 1/5', 'INVERTA PARA VOLTAR A (x, y)', [
          { t: 'u = 1/x', v: '1/2', bg: '#eff6ff', bd: '#3b82f6', tc: '#1e3a8a', vc: '#1d4ed8' },
          { t: 'v = 1/y', v: '1/5', bg: '#f5f3ff', bd: '#8b5cf6', tc: '#5b21b6', vc: '#6d28d9' },
          { t: 'SOLUÇÃO (x, y)', v: '(?, ?)', bg: '#ecfdf5', bd: '#10b981', tc: '#065f46', vc: '#047857' }
        ], 'Lembre: se 1/x = u, então x = 1/u!'),
        alts: ['(2, 5)', '(1/2, 1/5)', '(5, 2)', '(−2, −5)'],
        correta: 0,
        res: '1/x = 1/2 ⇒ x = 2 e 1/y = 1/5 ⇒ y = 5.'
      },
      {
        id: 'm118-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 30,
        q: 'Na equação <strong>' + F('x', 'y') + ' = ' + F('2', '3') + '</strong>, qual é a <strong>condição de existência</strong> e a forma linear equivalente?',
        alts: [
          'x ≠ 0 e 2x = 3y',
          'y ≠ 0 e x + y = 5',
          'y ≠ 0 e 3x = 2y',
          'x ≠ y e 3x = 2y'
        ],
        correta: 2,
        res: 'O denominador y não pode zerar (y ≠ 0); multiplicando cruzado: 3x = 2y.'
      },
      {
        id: 'm118-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 30,
        q: 'Ao terminar um sistema fracionário, é <strong>obrigatório</strong> verificar se a solução encontrada:',
        alts: [
          'É sempre positiva.',
          'É sempre formada por números pares.',
          'Tem x > y.',
          'Respeita a C.E. (nenhum denominador se anula).'
        ],
        correta: 3,
        res: 'Qualquer par que zere um denominador na equação original deve ser descartado.'
      },
      {
        id: 'm118-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 30,
        q: 'Usando <strong>u = 1/x</strong> e <strong>v = 1/y</strong> no sistema <strong>{ 1/x + 1/y = 5/6 ; 1/x − 1/y = 1/6 }</strong>, qual é o valor de <strong>u</strong>?',
        alts: [F('1', '2'), F('1', '3'), F('2', '3'), '1'],
        correta: 0,
        res: 'Somando: 2u = 5/6 + 1/6 = 6/6 = 1 ⇒ u = 1/2.'
      },
      {
        id: 'm118-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 30,
        q: 'Completando o sistema anterior (<strong>u = 1/2</strong> e <strong>v = 1/3</strong>), qual é o par ordenado <strong>(x, y)</strong> solução?',
        alts: ['(3, 2)', '(2, 3)', '(1/2, 1/3)', '(6, 1)'],
        correta: 1,
        res: 'Invertendo u e v: x = 2 e y = 3 ⇒ S = {(2, 3)}.'
      },
      {
        id: 'm118-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 60,
        q: 'Um aluno obteve <strong>u = 1/4</strong> e <strong>v = 1/3</strong> e escreveu a resposta final <strong>S = {(1/4, 1/3)}</strong>. Qual foi o erro?',
        alts: [
          'Esqueceu de somar u + v.',
          'Trocou x por y.',
          'Esqueceu de desfazer a mudança de variável (inverter para achar x = 4 e y = 3).',
          'Deveria multiplicar por 12.'
        ],
        correta: 2,
        res: 'A pergunta pede (x, y), não (u, v); é preciso inverter: x = 1/u = 4 e y = 1/v = 3.'
      },
      {
        id: 'm118-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 60,
        q: 'Resolva o sistema <strong>{ x/y = 2/3 ; x + y = 15 }</strong> (y ≠ 0).',
        alts: ['S = {(6, 9)}', 'S = {(9, 6)}', 'S = {(5, 10)}', 'S = {(10, 5)}'],
        correta: 0,
        res: '3x = 2y ⇒ x = 2y/3. Em x + y = 15: 5y/3 = 15 ⇒ y = 9 e x = 6 (9 ≠ 0 ✓).'
      },
      {
        id: 'm118-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 60,
        q: 'No sistema <strong>{ 2/x + 1/y = 5/4 ; 1/x − 1/y = 1/4 }</strong> (x, y ≠ 0), quanto vale <strong>x</strong>?',
        alts: ['x = 4', 'x = 2', 'x = 1', 'x = 1/2'],
        correta: 1,
        res: 'Com u = 1/x e v = 1/y: 2u + v = 5/4 e u − v = 1/4. Somando: 3u = 6/4 = 3/2 ⇒ u = 1/2 ⇒ x = 2 (e v = 1/4 ⇒ y = 4).'
      },
      {
        id: 'm118-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 60,
        q: 'Se ao usar <strong>u = 1/x</strong> e <strong>v = 1/y</strong> encontrarmos <strong>v = 0</strong>, o que concluímos sobre o sistema original?',
        alts: [
          'Que y = 0 é a solução.',
          'Que y = 1.',
          'Que existem infinitas soluções.',
          'Que o sistema é impossível (S = ∅), pois 1/y nunca vale zero.'
        ],
        correta: 3,
        res: 'A equação 1/y = 0 não tem solução real (e y = 0 violaria a C.E.); logo o sistema é impossível!'
      },
      {
        id: 'm118-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 90,
        q: 'Resolva o sistema <strong>{ 1/(x − 1) + 1/y = 1/2 ; 1/(x − 1) − 1/y = 0 }</strong> (x ≠ 1, y ≠ 0).',
        alts: ['S = {(4, 4)}', 'S = {(3, 3)}', 'S = {(5, 4)}', 'S = {(4, 5)}'],
        correta: 2,
        res: 'u = 1/(x−1), v = 1/y ⇒ 2u = 1/2 ⇒ u = 1/4 e v = 1/4. Logo x − 1 = 4 ⇒ x = 5 e y = 4: S = {(5, 4)}.'
      },
      {
        id: 'm118-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 118–120', tempo: 90,
        q: 'Qual é a <strong>condição de existência completa</strong> do sistema <strong>{ 1/(x − 2) + 1/(y + 3) = 1 ; x/y = 2 }</strong>?',
        alts: [
          'Apenas x ≠ 2 e y ≠ −3.',
          'Apenas y ≠ 0.',
          'x ≠ 0 e y ≠ 0.',
          'x ≠ 2, y ≠ −3 e y ≠ 0.'
        ],
        correta: 3,
        res: 'Precisamos garantir todos os denominadores diferentes de zero: x − 2 ≠ 0, y + 3 ≠ 0 e y ≠ 0.'
      }
    ]
  };

  // =========================================================================
  // [62] Livro 7 • Cap. 17 • Módulos 121 e 122 (OPENER)
  // Simetria – Reflexão, translação e rotação
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-121-122'] = {
    titulo: 'Simetria – Reflexão, translação e rotação',
    referencia: 'Livro 7 • Grupo 8 • Módulos 121 e 122',

    fechamento: [
      {
        id: 'm121-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 30,
        q: 'O que toda <strong>transformação isométrica</strong> (reflexão, translação ou rotação) preserva em uma figura plana?',
        alts: [
          'Apenas o número de lados, alterando as medidas.',
          'Medidas de lados, ângulos internos e forma (gera figuras congruentes).',
          'Apenas a posição no plano cartesiano.',
          'Apenas a orientação esquerda-direita.'
        ],
        correta: 1,
        res: 'Isometria significa "mesma medida": preserva distâncias e ângulos, produzindo figuras congruentes.'
      },
      {
        id: 'm121-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 30,
        q: 'Das três isometrias básicas, qual é a <strong>única</strong> que <strong>inverte a orientação</strong> da figura (como um espelho)?',
        alts: ['Reflexão', 'Translação', 'Rotação', 'Nenhuma delas'],
        correta: 0,
        res: 'Apenas a reflexão axial inverte a orientação (a mão direita aparece como esquerda no espelho).'
      },
      {
        id: 'm121-f03', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 30,
        q: 'Ao refletir um ponto <strong>P(x, y)</strong> em relação ao <strong>eixo y</strong>, suas coordenadas passam a ser:',
        alts: ['(x, −y)', '(−x, −y)', '(−x, y)', '(y, x)'],
        correta: 2,
        res: 'O eixo y funciona como espelho vertical: y permanece igual e x troca de sinal → (−x, y).'
      },
      {
        id: 'm121-f04', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 30,
        q: 'Um ponto <strong>P(4, −3)</strong> sofre uma <strong>reflexão em relação ao eixo x</strong>. Sua imagem é:',
        alts: ['(−4, −3)', '(−4, 3)', '(−3, 4)', '(4, 3)'],
        correta: 3,
        res: 'Reflexão no eixo x mantém x e troca o sinal de y: (4, −(−3)) = (4, 3).'
      },
      {
        id: 'm121-f05', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 30,
        q: 'Observe o ponto <strong>A(3, 2)</strong> refletido no eixo y para <strong>A\'</strong> e depois transladado em <strong>(+4, −1)</strong> para <strong>A\'\'</strong>. Quais são as coordenadas de <strong>A\'\'</strong>?',
        svg: mkCart('Plano cartesiano com o ponto A(3, 2), sua reflexão A′(−3, 2) no eixo y e a translação para A″(1, 1)', {
          xmin: -4, xmax: 4, ymin: -1, ymax: 4, s: 24, ox: 210, oy: 152, tStep: 1,
          tag: 'REFLEXÃO + TRANSLAÇÃO',
          retas: [{ x1: 0, y1: -1, x2: 0, y2: 4, cor: '#dc2626', sw: 2.2, dash: true }],
          segs: [
            { x1: 3, y1: 2, x2: -3, y2: 2, cor: '#7c3aed', dash: true, arrow: true },
            { x1: -3, y1: 2, x2: 1, y2: 1, cor: '#059669', dash: false, arrow: true }
          ],
          pts: [
            { x: 3, y: 2, cor: '#1d4ed8', lbl: 'A(3,2)', dx: 6, dy: -8, ta: 'start' },
            { x: -3, y: 2, cor: '#7c3aed', lbl: 'A\'(−3,2)', dx: -6, dy: -8, ta: 'end' },
            { x: 1, y: 1, cor: '#059669', lbl: 'A\'\'(?)', dx: 6, dy: 14, ta: 'start' }
          ]
        }),
        alts: ['(1, 1)', '(−7, 3)', '(1, 3)', '(7, 1)'],
        correta: 0,
        res: 'A(3, 2) → reflexão no eixo y: A\'(−3, 2) → translação (+4, −1): (−3 + 4, 2 − 1) = (1, 1).'
      },
      {
        id: 'm121-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 30,
        q: 'Uma <strong>translação</strong> desloca todos os pontos segundo o vetor <strong>(+5, −2)</strong>. A imagem de <strong>B(−1, 6)</strong> é:',
        alts: ['(−6, 8)', '(4, 4)', '(4, 8)', '(6, 4)'],
        correta: 1,
        res: '(−1 + 5, 6 − 2) = (4, 4).'
      },
      {
        id: 'm121-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 60,
        q: 'Uma <strong>rotação de 180°</strong> em torno da origem <strong>(0, 0)</strong> transforma qualquer ponto <strong>P(x, y)</strong> em:',
        alts: ['(−x, y)', '(x, −y)', '(−x, −y)', '(y, x)'],
        correta: 2,
        res: 'Meia-volta em torno da origem equivale a refletir nos dois eixos: ambos os sinais se invertem → (−x, −y).'
      },
      {
        id: 'm121-f08', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 60,
        q: 'Qual transformação ocorre quando uma peça de papel desliza sobre a mesa em linha reta, <strong>sem girar nem virar</strong>?',
        alts: ['Translação', 'Reflexão', 'Rotação', 'Ampliação'],
        correta: 0,
        res: 'Deslizamento paralelo sem giro nem espelhamento é uma translação.'
      },
      {
        id: 'm121-f09', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 60,
        q: 'Um triângulo tem lados <strong>3 cm, 4 cm e 5 cm</strong>. Após uma rotação de <strong>90°</strong> e uma reflexão no eixo x, qual é o seu <strong>perímetro</strong>?',
        alts: ['24 cm', '12 cm', '6 cm', 'depende do ângulo'],
        correta: 1,
        res: 'Isometrias preservam o comprimento dos lados: o perímetro continua 3 + 4 + 5 = 12 cm.'
      },
      {
        id: 'm121-f10', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 60,
        q: 'Quantos graus tem o giro de um ponteiro que sai das <strong>12h</strong> e chega às <strong>3h</strong> no sentido horário?',
        alts: ['45°', '60°', '180°', '90°'],
        correta: 3,
        res: 'Cada hora equivale a 360° ÷ 12 = 30°; 3 horas = 90° (rotação de um quarto de volta).'
      },
      {
        id: 'm121-f11', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 90,
        q: 'Qual único vetor de translação leva o ponto <strong>M(−2, 5)</strong> diretamente até <strong>N(4, −1)</strong>?',
        alts: ['(2, 4)', '(−6, 6)', '(6, −6)', '(4, −6)'],
        correta: 2,
        res: 'Vetor = N − M = (4 − (−2), −1 − 5) = (6, −6).'
      },
      {
        id: 'm121-f12', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 121–122', tempo: 90,
        q: 'Aplicar uma <strong>reflexão no eixo x</strong> seguida de uma <strong>reflexão no eixo y</strong> equivale a qual transformação única?',
        alts: [
          'Uma translação de (+1, +1).',
          'A identidade (o ponto volta ao lugar).',
          'Uma rotação de 90°.',
          'Uma rotação de 180° em torno da origem.'
        ],
        correta: 3,
        res: '(x, y) → (x, −y) → (−x, −y), que é exatamente a regra da rotação de 180° na origem!'
      }
    ]
  };

  // =========================================================================
  // [63] Livro 7 • Cap. 17 • Módulos 123 e 124
  // Casos de congruência de triângulos (regular)
  // =========================================================================
  window.CMAT_ARENA_BANCO['8ef-l07-mod-123-124'] = {
    titulo: 'Casos de congruência de triângulos',
    referencia: 'Livro 7 • Grupo 8 • Módulos 123 e 124',
    moduloAnterior: 'Módulos 121 e 122',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 121 e 122',
      titulo: 'O Essencial: Simetria — Reflexão, Translação e Rotação',
      mapaSvg: mkMapa(
        'Mapa mental dos Módulos 121 e 122: Simetria e isometrias',
        'Isometrias', 'Figuras congruentes',
        ['1. REFLEXÃO', 'Efeito espelho (inverte)', 'Eixo y: (−x, y) | x: (x, −y)'],
        ['2. TRANSLAÇÃO', 'Deslizamento paralelo', 'Soma vetor: (x+a, y+b)'],
        ['3. ROTAÇÃO', 'Giro em torno de centro', '180° na origem: (−x, −y)'],
        ['4. CONSERVAÇÃO', 'Preserva lados e ângulos', 'Gera Δ congruentes!']
      ),
      pontos: [
        'Reflexão, translação e rotação são <strong>isometrias</strong>: preservam <strong>lados e ângulos</strong>, gerando figuras congruentes.',
        'Apenas a <strong>reflexão</strong> inverte a orientação da figura (efeito espelho).',
        'No plano: eixo y → <strong>(−x, y)</strong>, eixo x → <strong>(x, −y)</strong>, translação → <strong>(x + a, y + b)</strong>, rotação 180° → <strong>(−x, −y)</strong>.'
      ]
    },

    abertura: [
      {
        id: 'm123-a01', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 30,
        q: 'Qual característica é preservada em todas as transformações isométricas?',
        alts: [
          'A forma e as medidas de lados e ângulos.',
          'Apenas a cor da figura.',
          'Apenas a área, alterando os lados.',
          'Apenas o ângulo maior.'
        ],
        correta: 0,
        res: 'Isometrias produzem figuras congruentes, mantendo exatamente todos os lados e ângulos.'
      },
      {
        id: 'm123-a02', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 30,
        q: 'Das isometrias estudadas, qual <strong>inverte a orientação</strong> da figura?',
        alts: ['Translação', 'Reflexão', 'Rotação de 180°', 'Rotação de 90°'],
        correta: 1,
        res: 'A reflexão age como um espelho, invertendo esquerda e direita.'
      },
      {
        id: 'm123-a03', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 30,
        q: 'A imagem do ponto <strong>(2, 5)</strong> por reflexão no <strong>eixo y</strong> é:',
        alts: ['(2, −5)', '(5, 2)', '(−2, 5)', '(−2, −5)'],
        correta: 2,
        res: 'Reflexão no eixo y troca o sinal de x: (−2, 5).'
      },
      {
        id: 'm123-a04', nivel: 'facil', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 30,
        q: 'Um ponto <strong>(1, 3)</strong> transladado por <strong>(+2, −4)</strong> chega em:',
        alts: ['(−1, 7)', '(3, 7)', '(2, −1)', '(3, −1)'],
        correta: 3,
        res: '(1 + 2, 3 − 4) = (3, −1).'
      },
      {
        id: 'm123-a05', nivel: 'facil', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 30,
        q: 'Duas figuras obtidas uma da outra por reflexão, translação ou rotação são chamadas de:',
        alts: ['Congruentes.', 'Inversas.', 'Apenas semelhantes.', 'Desiguais.'],
        correta: 0,
        res: 'Figuras que se sobrepõem perfeitamente por isometrias são congruentes (mesma forma e mesmo tamanho).'
      },
      {
        id: 'm123-a06', nivel: 'media', tipo: 'procedimental', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 60,
        q: 'Qual é a imagem de <strong>(−4, 2)</strong> após uma <strong>rotação de 180°</strong> em torno da origem?',
        alts: ['(4, 2)', '(4, −2)', '(−4, −2)', '(2, −4)'],
        correta: 1,
        res: 'A regra de rotação 180° na origem é (x, y) → (−x, −y): (4, −2).'
      },
      {
        id: 'm123-a07', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 60,
        q: 'Se um triângulo ΔABC é levado em ΔDEF por uma translação, o que podemos afirmar sobre o lado <strong>AB</strong> e o lado <strong>DE</strong>?',
        alts: ['São perpendiculares.', 'Um é o dobro do outro.', 'São congruentes (AB = DE).', 'Não há relação entre eles.'],
        correta: 2,
        res: 'Translação é isometria, portanto preserva todos os lados correspondentes.'
      },
      {
        id: 'm123-a08', nivel: 'media', tipo: 'conceitual', origem: 'revisao_anterior',
        origemLabel: 'Revisão Mód. 121–122', tempo: 60,
        q: 'Quantos elementos (entre lados e ângulos) possui um triângulo no total?',
        alts: ['3 elementos', '4 elementos', '5 elementos', '6 elementos (3 lados e 3 ângulos)'],
        correta: 3,
        res: 'Um triângulo tem 3 lados e 3 ângulos internos; para garantir congruência bastam 3 convenientes!'
      }
    ],

    fechamento: [
      {
        id: 'm123-f01', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 30,
        q: 'Quais são os <strong>4 casos oficiais</strong> que garantem a congruência entre dois triângulos quaisquer?',
        alts: [
          'LLL, LAL, ALA e AAA.',
          'LLL, LAL, ALA e LAAₒ.',
          'AAA, LLA, LAL e ALA.',
          'Apenas LLL e AAA.'
        ],
        correta: 1,
        res: 'Os critérios válidos são LLL, LAL, ALA e LAAₒ (todos exigem ao menos 1 lado!).'
      },
      {
        id: 'm123-f02', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 30,
        q: 'Por que o critério <strong>AAA</strong> (três ângulos iguais) <strong>NÃO</strong> garante congruência de triângulos?',
        alts: [
          'Porque dois triângulos com os mesmos ângulos podem ter tamanhos diferentes (são apenas semelhantes).',
          'Porque a soma dos ângulos mudaria de 180°.',
          'Porque triângulos não têm três ângulos.',
          'Porque AAA só vale para triângulos retângulos.'
        ],
        correta: 0,
        res: 'Ex.: um triângulo equilátero de lado 2 cm e outro de lado 10 cm têm ângulos 60°, 60°, 60° (AAA), mas tamanhos bem diferentes!'
      },
      {
        id: 'm123-f03', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 30,
        q: 'Os triângulos ΔABC e ΔDEF têm <strong>AB = DE = 6 cm</strong>, <strong>BC = EF = 8 cm</strong> e <strong>B̂ = Ê = 50°</strong>. Qual caso garante <strong>ΔABC ≡ ΔDEF</strong>?',
        svg: mkPoli('Dois triângulos congruentes pelo caso LAL com lados 6 e 8 cm e ângulo de 50 graus entre eles', {
          titulo: 'ΔABC ≡ ΔDEF — IDENTIFIQUE O CASO',
          polys: [
            { pts: [[48, 128], [168, 128], [134, 48]], fill: '#dbeafe', stroke: '#1d4ed8' },
            { pts: [[248, 128], [368, 128], [334, 48]], fill: '#dcfce7', stroke: '#047857' }
          ],
          lbls: [
            { x: 40, y: 138, t: 'C' }, { x: 176, y: 138, t: 'B' }, { x: 134, y: 38, t: 'A' },
            { x: 108, y: 143, t: '8 cm', c: '#1d4ed8', fs: 10.5 }, { x: 162, y: 86, t: '6 cm', c: '#1d4ed8', fs: 10.5, ta: 'start' },
            { x: 146, y: 120, t: '50°', c: '#dc2626', fs: 10 },
            { x: 240, y: 138, t: 'F' }, { x: 376, y: 138, t: 'E' }, { x: 334, y: 38, t: 'D' },
            { x: 308, y: 143, t: '8 cm', c: '#047857', fs: 10.5 }, { x: 362, y: 86, t: '6 cm', c: '#047857', fs: 10.5, ta: 'start' },
            { x: 346, y: 120, t: '50°', c: '#dc2626', fs: 10 }
          ]
        }),
        alts: ['LLL', 'ALA', 'LAL', 'LAAₒ'],
        correta: 2,
        res: 'O ângulo B̂ (e Ê) está exatamente compreendido entre os dois lados conhecidos: Lado–Ângulo–Lado (LAL).'
      },
      {
        id: 'm123-f04', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 30,
        q: 'No caso <strong>LAL</strong>, onde precisa estar localizado o ângulo congruente?',
        alts: [
          'Oposto ao menor lado.',
          'Em qualquer vértice.',
          'Sempre fora do triângulo.',
          'Exatamente compreendido (entre) os dois lados congruentes.'
        ],
        correta: 3,
        res: 'Se o ângulo não estiver entre os dois lados (caso LLA), a congruência não é garantida em geral!'
      },
      {
        id: 'm123-f05', nivel: 'facil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 30,
        q: 'Em todo critério válido de congruência de triângulos, é <strong>obrigatório</strong> conhecer pelo menos:',
        alts: ['1 lado correspondente congruente.', '3 ângulos iguais.', 'O perímetro e a área.', 'Dois ângulos retos.'],
        correta: 0,
        res: 'Sem pelo menos um lado conhecido não existe trava de escala/tamanho.'
      },
      {
        id: 'm123-f06', nivel: 'facil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 30,
        q: 'Sabendo que <strong>ΔABC ≡ ΔDEF</strong>, se <strong>AB = 7 cm</strong>, <strong>BC = 9 cm</strong> e <strong>DF = 11 cm</strong>, quanto mede o lado <strong>AC</strong>?',
        alts: ['7 cm', '11 cm', '9 cm', '27 cm'],
        correta: 1,
        res: 'Pela correspondência de vértices A↔D e C↔F, temos AC = DF = 11 cm.'
      },
      {
        id: 'm123-f07', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 60,
        q: 'Dois triângulos têm dois ângulos congruentes (<strong>Â = D̂</strong> e <strong>B̂ = Ê</strong>) e o lado <strong>entre eles</strong> congruente (<strong>AB = DE</strong>). Qual é o caso?',
        alts: ['LAL', 'LLL', 'ALA', 'LAAₒ'],
        correta: 2,
        res: 'Ângulo – Lado compreendido – Ângulo caracteriza exatamente o caso ALA.'
      },
      {
        id: 'm123-f08', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 60,
        q: 'Se <strong>ΔABC ≡ ΔDEF</strong> com <strong>Â = 45°</strong> e <strong>Ê = 75°</strong>, quanto mede o ângulo interno <strong>Ĉ</strong>?',
        alts: ['60°', '45°', '75°', '120°'],
        correta: 0,
        res: 'Como B̂ = Ê = 75° e Â = 45°, temos Ĉ = 180° − (45° + 75°) = 60°.'
      },
      {
        id: 'm123-f09', nivel: 'media', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 60,
        q: 'Uma diagonal <strong>AC</strong> divide um <strong>paralelogramo ABCD</strong> em dois triângulos: <strong>ΔABC</strong> e <strong>ΔCDA</strong>. Como o lado AC é comum e os lados opostos são iguais, qual caso prova <strong>ΔABC ≡ ΔCDA</strong>?',
        alts: ['AAA', 'LLL', 'LLA', 'Apenas por área'],
        correta: 1,
        res: 'AB = CD, BC = DA e AC = CA (lado comum): congruência direta pelo caso LLL!'
      },
      {
        id: 'm123-f10', nivel: 'media', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 60,
        q: 'Se <strong>ΔABC ≡ ΔDEF</strong>, com <strong>AB = 2x + 1</strong>, <strong>DE = 9</strong> e <strong>AC = 12</strong>, quanto vale <strong>x + DF</strong>?',
        alts: ['4', '12', '13', '16'],
        correta: 3,
        res: 'AB = DE ⇒ 2x + 1 = 9 ⇒ x = 4. E DF = AC = 12. Logo x + DF = 4 + 12 = 16.'
      },
      {
        id: 'm123-f11', nivel: 'dificil', tipo: 'conceitual', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 90,
        q: 'Dois triângulos têm <strong>AB = DE</strong>, <strong>B̂ = Ê</strong> e o ângulo <strong>Ĉ = F̂</strong> (oposto ao lado AB e DE). Que caso garante a congruência?',
        alts: ['LLA', 'AAA', 'LAAₒ', 'LAL'],
        correta: 2,
        res: 'Temos um lado (AB), o ângulo adjacente (B̂) e o ângulo oposto (Ĉ) a esse lado: critério LAAₒ!'
      },
      {
        id: 'm123-f12', nivel: 'dificil', tipo: 'procedimental', origem: 'livro_aplicacao',
        origemLabel: 'Aplicação Mód. 123–124', tempo: 90,
        q: 'No triângulo isósceles <strong>ΔABC</strong> (<strong>AB = AC</strong>), o ponto <strong>M</strong> é o ponto médio da base <strong>BC</strong>. Pelo caso <strong>LLL</strong>, ΔABM ≡ ΔACM. Portanto, o ângulo <strong>A M̂ B</strong> mede:',
        alts: ['45°', '60°', '120°', '90°'],
        correta: 3,
        res: 'Os ângulos AMB e AMC são congruentes e suplementares (somam 180°): logo cada um mede 180° ÷ 2 = 90° (AM ⊥ BC).'
      }
    ]
  };
})();
