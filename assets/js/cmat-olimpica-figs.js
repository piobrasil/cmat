/* =========================================================================
   CMAT — Área Olímpica • Figuras SVG e Capas Visuais da Videoteca
   100% nativo e offline • Marca d'água obrigatória: Prof. Pedro Ivo Brasil
   ========================================================================= */
(function (global) {
  'use strict';

  function marca(x, y, cor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="end" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" fill="' + (cor || '#94a3b8') + '" opacity="0.88">Prof. Pedro Ivo Brasil</text>';
  }

  function svgWrap(w, h, body, bg, label, corMarca) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + (label || 'Ilustração matemática') + '" style="display:block;border-radius:12px;background:' + (bg || '#f8fafc') + ';">' +
      body +
      marca(w - 10, h - 8, corMarca || '#94a3b8') +
    '</svg>';
  }

  function gradeFina(w, h, passo, cor) {
    var s = '<g stroke="' + (cor || '#e2e8f0') + '" stroke-width="0.75">';
    for (var x = passo; x < w; x += passo) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + h + '"/>';
    for (var y = passo; y < h; y += passo) s += '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '"/>';
    return s + '</g>';
  }

  var FIGURAS = {
    'caixas-trocadas': function () {
      function caixa(x, cor, bg, rot, fruta) {
        return '<g transform="translate(' + x + ',36)">' +
          '<rect x="0" y="16" width="84" height="68" rx="8" fill="' + bg + '" stroke="' + cor + '" stroke-width="2.2"/>' +
          '<rect x="-5" y="6" width="94" height="16" rx="4" fill="' + cor + '"/>' +
          '<rect x="8" y="34" width="68" height="22" rx="5" fill="#fff" stroke="' + cor + '" stroke-width="1.3"/>' +
          '<text x="42" y="49" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + cor + '">' + rot + '</text>' +
          '<text x="42" y="75" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">' + fruta + '</text>' +
        '</g>';
      }
      var b = gradeFina(340, 150, 20, '#eef2f7') +
        caixa(20, '#dc2626', '#fef2f2', 'MAÇÃS', 'etiqueta errada') +
        caixa(128, '#16a34a', '#f0fdf4', 'PERAS', 'etiqueta errada') +
        caixa(236, '#d97706', '#fffbeb', 'MISTAS', 'tirou: maçã!') +
        '<circle cx="278" cy="24" r="10" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>' +
        '<path d="M278 14 Q282 7 286 9" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>';
      return svgWrap(340, 150, b, '#f8fafc', 'Três caixas com etiquetas trocadas');
    },

    'cadeado-senha': function () {
      var b = gradeFina(340, 146, 20, '#eef2f7') +
        '<rect x="52" y="34" width="236" height="72" rx="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>';
      var slots = [
        { x: 76, t: '4 opções', sub: '1ª pos.', c: '#1d4ed8' },
        { x: 146, t: '3 opções', sub: '2ª pos.', c: '#1d4ed8' },
        { x: 216, t: '2 ou 4', sub: 'par (2 op.)', c: '#d97706' }
      ];
      slots.forEach(function (s, i) {
        b += '<rect x="' + s.x + '" y="48" width="56" height="44" rx="8" fill="#fff" stroke="' + s.c + '" stroke-width="2"/>' +
          '<text x="' + (s.x + 28) + '" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="' + s.c + '">' + s.t + '</text>' +
          '<text x="' + (s.x + 28) + '" y="84" text-anchor="middle" font-size="8.5" font-weight="600" fill="#64748b">' + s.sub + '</text>';
        if (i < 2) b += '<text x="' + (s.x + 63) + '" y="75" text-anchor="middle" font-size="15" font-weight="800" fill="#334155">×</text>';
      });
      b += '<text x="170" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Algarismos distintos de {1, 2, 3, 4, 5}</text>';
      b += '<text x="170" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Comece pela restrição (último dígito par)</text>';
      return svgWrap(340, 146, b, '#f8fafc', 'Esquema de senha par de três dígitos');
    },

    'calendario-ciclo': function () {
      var dias = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
      var b = gradeFina(340, 148, 20, '#eef2f7');
      var cx = 170, cy = 72, r = 48;
      b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>';
      for (var i = 0; i < 7; i++) {
        var ang = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
        var px = cx + r * Math.cos(ang), py = cy + r * Math.sin(ang);
        var destaque = i === 1 ? '#1d4ed8' : (i === 3 ? '#d97706' : '#f1f5f9');
        var corTxt = (i === 1 || i === 3) ? '#fff' : '#334155';
        b += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="17" fill="' + destaque + '" stroke="' + ((i === 1 || i === 3) ? destaque : '#cbd5e1') + '" stroke-width="1.6"/>';
        b += '<text x="' + px.toFixed(1) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="middle" font-size="8.5" font-weight="800" fill="' + corTxt + '">' + dias[i] + '</text>';
      }
      b += '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">ciclo 7</text>';
      b += '<text x="' + cx + '" y="' + (cy + 12) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#d97706">+100 dias</text>';
      b += '<text x="20" y="138" font-size="9.5" font-weight="700" fill="#1d4ed8">● Hoje (TER)</text>';
      b += '<text x="110" y="138" font-size="9.5" font-weight="700" fill="#d97706">● +2 dias (QUI)</text>';
      return svgWrap(340, 148, b, '#f8fafc', 'Ciclo de sete dias da semana');
    },

    'meias-pombos': function () {
      var cores = [
        { x: 56, c: '#2563eb', bg: '#dbeafe', rot: '6 azuis' },
        { x: 170, c: '#0f172a', bg: '#e2e8f0', rot: '5 pretas' },
        { x: 284, c: '#64748b', bg: '#ffffff', rot: '4 brancas' }
      ];
      var b = gradeFina(340, 148, 20, '#eef2f7');
      cores.forEach(function (g) {
        b += '<rect x="' + (g.x - 42) + '" y="22" width="84" height="72" rx="10" fill="' + g.bg + '" stroke="' + g.c + '" stroke-width="2"/>' +
          '<text x="' + g.x + '" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">' + g.rot + '</text>' +
          '<path d="M' + (g.x - 8) + ' 40 h14 v24 c0 6 10 5 10 12 c0 6 -6 8 -14 8 h-8 c-4 0 -6 -3 -6 -7 z" fill="' + g.c + '" opacity="0.88"/>';
      });
      b += '<text x="170" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">3 cores → pior caso: 1 de cada → a 4ª garante par!</text>';
      return svgWrap(340, 148, b, '#f8fafc', 'Três grupos de meias: azuis, pretas e brancas');
    },

    'quatro-retangulos': function () {
      var b = gradeFina(340, 160, 20, '#eef2f7') +
        '<g transform="translate(55,18)">' +
        '<rect x="0" y="0" width="92" height="48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<rect x="92" y="0" width="138" height="48" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<rect x="0" y="48" width="92" height="72" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
        '<rect x="92" y="48" width="138" height="72" fill="#f1f5f9" stroke="#334155" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<text x="46" y="29" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">12 cm²</text>' +
        '<text x="161" y="29" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">18 cm²</text>' +
        '<text x="46" y="89" text-anchor="middle" font-size="14" font-weight="800" fill="#14532d">24 cm²</text>' +
        '<text x="161" y="92" text-anchor="middle" font-size="22" font-weight="900" fill="#334155">?</text>' +
        '</g>';
      return svgWrap(340, 160, b, '#f8fafc', 'Retângulo dividido em quatro partes de áreas 12, 18, 24 e interrogação');
    },

    'maquina-inversa': function () {
      var passos = ['× 3', '+ 7', '÷ 2', '− 4'];
      var b = gradeFina(340, 144, 20, '#eef2f7') +
        '<circle cx="28" cy="64" r="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="28" y="69" text-anchor="middle" font-size="15" font-weight="900" fill="#1d4ed8">?</text>';
      passos.forEach(function (p, i) {
        var x = 62 + i * 58;
        b += '<rect x="' + x + '" y="46" width="44" height="36" rx="8" fill="#fff" stroke="#334155" stroke-width="1.8"/>' +
          '<text x="' + (x + 22) + '" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">' + p + '</text>' +
          '<line x1="' + (x - 12) + '" y1="64" x2="' + x + '" y2="64" stroke="#64748b" stroke-width="2"/>';
      });
      b += '<line x1="280" y1="64" x2="294" y2="64" stroke="#64748b" stroke-width="2"/>' +
        '<circle cx="312" cy="64" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
        '<text x="312" y="69" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">10</text>' +
        '<path d="M300 98 L42 98" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>' +
        '<polygon points="42,98 52,93 52,103" fill="#d97706"/>' +
        '<text x="170" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Desfaça na ordem inversa: +4  →  ×2  →  −7  →  ÷3</text>';
      return svgWrap(340, 144, b, '#f8fafc', 'Fluxograma de operações para resolver de trás para frente');
    },

    'relogio-digital': function () {
      var b = gradeFina(340, 140, 20, '#eef2f7') +
        '<rect x="64" y="24" width="212" height="76" rx="14" fill="#0f172a" stroke="#334155" stroke-width="3"/>' +
        '<rect x="78" y="36" width="184" height="52" rx="8" fill="#1e293b"/>' +
        '<text x="170" y="74" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="38" font-weight="800" fill="#38bdf8" letter-spacing="4">12:34</text>' +
        '<text x="170" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Formato 24h • 4 algarismos consecutivos crescentes</text>';
      return svgWrap(340, 140, b, '#f8fafc', 'Relógio digital marcando 12:34');
    },

    'triangulo-quadrado': function () {
      var b = gradeFina(340, 160, 20, '#eef2f7') +
        '<g transform="translate(105,22)">' +
        '<rect x="0" y="0" width="120" height="120" fill="#fff" stroke="#1e293b" stroke-width="2.2"/>' +
        '<polygon points="0,120 120,120 82,0" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<line x1="82" y1="0" x2="82" y2="120" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<rect x="82" y="112" width="8" height="8" fill="none" stroke="#d97706" stroke-width="1.4"/>' +
        '<circle cx="82" cy="0" r="4.5" fill="#d97706"/>' +
        '<text x="82" y="-6" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">P (móvel)</text>' +
        '<text x="-10" y="126" font-size="11" font-weight="800" fill="#0f172a">A</text>' +
        '<text x="125" y="126" font-size="11" font-weight="800" fill="#0f172a">B</text>' +
        '<text x="125" y="6" font-size="11" font-weight="800" fill="#0f172a">C</text>' +
        '<text x="-12" y="6" font-size="11" font-weight="800" fill="#0f172a">D</text>' +
        '<text x="60" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">8 cm</text>' +
        '<text x="90" y="64" font-size="10" font-weight="700" fill="#b45309">h = 8</text>' +
        '</g>';
      return svgWrap(340, 160, b, '#f8fafc', 'Quadrado ABCD de lado 8 com triângulo ABP');
    },

    'grade-3x2': function () {
      var b = gradeFina(340, 158, 20, '#eef2f7') + '<g transform="translate(80,26)">';
      for (var c = 0; c <= 3; c++) b += '<line x1="' + (c * 60) + '" y1="0" x2="' + (c * 60) + '" y2="100" stroke="#334155" stroke-width="1.8"/>';
      for (var r = 0; r <= 2; r++) b += '<line x1="0" y1="' + (r * 50) + '" x2="180" y2="' + (r * 50) + '" stroke="#334155" stroke-width="1.8"/>';
      b += '<polyline points="0,100 60,100 60,50 120,50 120,0 180,0" fill="none" stroke="#1d4ed8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"/>';
      b += '<circle cx="0" cy="100" r="6" fill="#16a34a"/>' +
        '<circle cx="180" cy="0" r="6" fill="#dc2626"/>' +
        '<text x="-12" y="114" font-size="11" font-weight="800" fill="#15803d">A</text>' +
        '<text x="188" y="4" font-size="11" font-weight="800" fill="#b91c1c">B</text>' +
        '<text x="90" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Passos permitidos: direita (→) ou cima (↑)</text>' +
        '</g>';
      return svgWrap(340, 158, b, '#f8fafc', 'Malha 3 por 2 com caminho de A até B');
    },

    'fatoracao-360': function () {
      var b = gradeFina(340, 146, 20, '#eef2f7') +
        '<rect x="115" y="14" width="110" height="32" rx="8" fill="#1d4ed8"/>' +
        '<text x="170" y="35" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">360</text>' +
        '<line x1="145" y1="46" x2="72" y2="74" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="170" y1="46" x2="170" y2="74" stroke="#64748b" stroke-width="2"/>' +
        '<line x1="195" y1="46" x2="268" y2="74" stroke="#64748b" stroke-width="2"/>' +
        '<rect x="34" y="74" width="76" height="44" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="72" y="96" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">2³</text>' +
        '<text x="72" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">4 escolhas</text>' +
        '<rect x="132" y="74" width="76" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<text x="170" y="96" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">3²</text>' +
        '<text x="170" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">3 escolhas</text>' +
        '<rect x="230" y="74" width="76" height="44" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
        '<text x="268" y="96" text-anchor="middle" font-size="15" font-weight="900" fill="#14532d">5¹</text>' +
        '<text x="268" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">2 escolhas</text>';
      return svgWrap(340, 146, b, '#f8fafc', 'Árvore de fatoração prima de 360');
    },

    'tabuleiro-mutilado': function () {
      var b = gradeFina(340, 158, 20, '#eef2f7') + '<g transform="translate(106,12)">';
      var sz = 16;
      for (var r = 0; r < 8; r++) {
        for (var c = 0; c < 8; c++) {
          var rem = (r === 0 && c === 0) || (r === 7 && c === 7);
          var escuro = (r + c) % 2 === 0;
          if (rem) {
            b += '<rect x="' + (c * sz) + '" y="' + (r * sz) + '" width="' + sz + '" height="' + sz + '" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>' +
              '<text x="' + (c * sz + 8) + '" y="' + (r * sz + 11.5) + '" text-anchor="middle" font-size="10" font-weight="900" fill="#dc2626">×</text>';
          } else {
            b += '<rect x="' + (c * sz) + '" y="' + (r * sz) + '" width="' + sz + '" height="' + sz + '" fill="' + (escuro ? '#334155' : '#f8fafc') + '" stroke="#cbd5e1" stroke-width="0.6"/>';
          }
        }
      }
      b += '</g><text x="170" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">32 claras vs. 30 escuras</text>';
      return svgWrap(340, 158, b, '#f8fafc', 'Tabuleiro 8 por 8 com dois cantos opostos removidos');
    },

    'identidade-quadrado': function () {
      var b = gradeFina(340, 148, 20, '#eef2f7') +
        '<g transform="translate(108,16)">' +
        '<rect x="0" y="0" width="74" height="74" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<rect x="74" y="0" width="46" height="74" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<rect x="0" y="74" width="74" height="46" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<rect x="74" y="74" width="46" height="46" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
        '<text x="37" y="42" text-anchor="middle" font-size="15" font-weight="800" fill="#1e3a8a">x²</text>' +
        '<text x="97" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">1</text>' +
        '<text x="37" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">1</text>' +
        '<text x="97" y="101" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">1/x²</text>' +
        '<text x="37" y="-5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">x</text>' +
        '<text x="97" y="-5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">1/x</text>' +
        '</g>';
      return svgWrap(340, 148, b, '#f8fafc', 'Interpretação geométrica de (x + 1/x) ao quadrado');
    },

    'ciclo-7': function () {
      var vals = ['7', '9', '3', '1'];
      var b = gradeFina(340, 144, 20, '#eef2f7');
      var cx = 170, cy = 68, r = 42;
      b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>';
      vals.forEach(function (v, i) {
        var ang = -Math.PI / 2 + i * (Math.PI / 2);
        var px = cx + r * Math.cos(ang), py = cy + r * Math.sin(ang);
        var hi = i === 2;
        b += '<circle cx="' + px + '" cy="' + py + '" r="16" fill="' + (hi ? '#d97706' : '#eff6ff') + '" stroke="' + (hi ? '#b45309' : '#1d4ed8') + '" stroke-width="2"/>' +
          '<text x="' + px + '" y="' + (py + 5) + '" text-anchor="middle" font-size="14" font-weight="900" fill="' + (hi ? '#fff' : '#1e3a8a') + '">' + v + '</text>';
      });
      b += '<text x="170" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">mod 10</text>';
      b += '<text x="170" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Ciclo das unidades de 7ⁿ (período 4)</text>';
      return svgWrap(340, 144, b, '#f8fafc', 'Ciclo das unidades das potências de sete');
    },

    'medianas-area': function () {
      var b = gradeFina(340, 158, 20, '#eef2f7') +
        '<g transform="translate(55,14)">' +
        '<polygon points="115,8 10,122 220,122" fill="#fff" stroke="#1e293b" stroke-width="2.2"/>' +
        '<polygon points="115,8 10,122 115,65" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<line x1="115" y1="8" x2="115" y2="122" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<line x1="10" y1="122" x2="115" y2="65" stroke="#d97706" stroke-width="2"/>' +
        '<circle cx="115" cy="122" r="3.5" fill="#1d4ed8"/>' +
        '<circle cx="115" cy="65" r="4" fill="#d97706"/>' +
        '<text x="115" y="2" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">A</text>' +
        '<text x="-2" y="128" font-size="11" font-weight="800" fill="#0f172a">B</text>' +
        '<text x="224" y="128" font-size="11" font-weight="800" fill="#0f172a">C</text>' +
        '<text x="115" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">D (médio)</text>' +
        '<text x="124" y="68" font-size="10.5" font-weight="800" fill="#b45309">E (médio)</text>' +
        '</g>';
      return svgWrap(340, 158, b, '#f8fafc', 'Triângulo ABC com medianas AD e BE');
    },

    'pares-11': function () {
      var pares = [['1', '10'], ['2', '9'], ['3', '8'], ['4', '7'], ['5', '6']];
      var b = gradeFina(340, 146, 20, '#eef2f7');
      pares.forEach(function (p, i) {
        var x = 22 + i * 62;
        b += '<rect x="' + x + '" y="26" width="52" height="72" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>' +
          '<text x="' + (x + 26) + '" y="52" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + p[0] + '</text>' +
          '<text x="' + (x + 26) + '" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">+</text>' +
          '<text x="' + (x + 26) + '" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + p[1] + '</text>';
      });
      b += '<text x="170" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">5 gaiolas que somam 11 → 6º número fecha o par!</text>';
      return svgWrap(340, 146, b, '#f8fafc', 'Cinco pares de números que somam 11');
    },

    'grafo-apertos': function () {
      var b = gradeFina(340, 148, 20, '#eef2f7');
      var cx = 170, cy = 68, r = 46, pts = [];
      for (var i = 0; i < 6; i++) {
        var a = -Math.PI / 2 + i * (2 * Math.PI / 6);
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      for (var i2 = 0; i2 < 6; i2++) {
        for (var j = i2 + 1; j < 6; j++) {
          b += '<line x1="' + pts[i2][0].toFixed(1) + '" y1="' + pts[i2][1].toFixed(1) + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '" stroke="#93c5fd" stroke-width="1.3"/>';
        }
      }
      pts.forEach(function (p) {
        b += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="6" fill="#1d4ed8" stroke="#fff" stroke-width="1.5"/>';
      });
      b += '<text x="170" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Exemplo com 6 pessoas: 6 × 5 ÷ 2 = 15 apertos</text>';
      return svgWrap(340, 148, b, '#f8fafc', 'Grafo completo ilustrando apertos de mão');
    },

    'quadrado-hexagono': function () {
      var b = gradeFina(340, 160, 20, '#eef2f7') +
        '<g transform="translate(88,20)">' +
        '<rect x="0" y="42" width="60" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<polygon points="60,42 112,12 164,42 164,102 112,132 60,102" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<path d="M60,16 A26,26 0 0,1 82,29" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
        '<path d="M36,42 A24,24 0 0,1 60,18" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
        '<text x="30" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">90°</text>' +
        '<text x="112" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">120°</text>' +
        '<text x="48" y="20" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">θ = ?</text>' +
        '</g>';
      return svgWrap(340, 160, b, '#f8fafc', 'Quadrado e hexágono regular compartilhando um lado');
    },

    'resto-1-mmc': function () {
      var nums = ['÷ 2 → r=1', '÷ 3 → r=1', '÷ 4 → r=1', '÷ 5 → r=1'];
      var b = gradeFina(340, 146, 20, '#eef2f7');
      nums.forEach(function (t, i) {
        var x = 22 + i * 78;
        b += '<rect x="' + x + '" y="22" width="66" height="34" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>' +
          '<text x="' + (x + 33) + '" y="43" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">' + t + '</text>';
      });
      b += '<rect x="65" y="76" width="210" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<text x="170" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">n − 1 é múltiplo de MMC(2,3,4,5) = 60</text>' +
        '<text x="170" y="111" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">e n é múltiplo exato de 7</text>';
      return svgWrap(340, 146, b, '#f8fafc', 'Esquema do resto 1 e MMC de 2, 3, 4 e 5');
    },

    /* ---------- Técnicas ---------- */
    'tec-pombos': function () {
      var b = gradeFina(320, 128, 18, '#eef2f7');
      for (var i = 0; i < 3; i++) {
        var x = 30 + i * 94;
        b += '<rect x="' + x + '" y="22" width="72" height="66" rx="10" fill="#fff" stroke="#1d4ed8" stroke-width="2"/>' +
          '<circle cx="' + (x + 24) + '" cy="55" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>';
      }
      b += '<circle cx="80" cy="55" r="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
        '<text x="160" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">4 objetos em 3 caixas → pelo menos 2 juntos!</text>';
      return svgWrap(320, 128, b, '#f8fafc', 'Quatro objetos distribuídos em três caixas');
    },
    'tec-paridade': function () {
      var b = gradeFina(320, 128, 18, '#eef2f7') + '<g transform="translate(88,16)">';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
        b += '<rect x="' + (c * 32) + '" y="' + (r * 28) + '" width="32" height="28" fill="' + ((r + c) % 2 === 0 ? '#1e293b' : '#f8fafc') + '" stroke="#94a3b8" stroke-width="1"/>';
      }
      b += '<rect x="3" y="3" width="58" height="22" rx="6" fill="none" stroke="#f59e0b" stroke-width="3"/>' +
        '</g><text x="160" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">1 dominó = 1 clara + 1 escura</text>';
      return svgWrap(320, 128, b, '#f8fafc', 'Tabuleiro xadrez com um dominó cobrindo duas casas');
    },
    'tec-restos': function () {
      var b = gradeFina(320, 128, 18, '#eef2f7');
      for (var i = 0; i < 8; i++) {
        var ang = -Math.PI / 2 + i * Math.PI / 4;
        var px = 160 + 38 * Math.cos(ang), py = 58 + 38 * Math.sin(ang);
        b += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="10" fill="' + (i === 2 ? '#d97706' : '#eff6ff') + '" stroke="' + (i === 2 ? '#b45309' : '#1d4ed8') + '" stroke-width="1.6"/>' +
          '<text x="' + px.toFixed(1) + '" y="' + (py + 3.5).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="800" fill="' + (i === 2 ? '#fff' : '#1e3a8a') + '">' + i + '</text>';
      }
      b += '<text x="160" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Restos mod m formam um ciclo fechado</text>';
      return svgWrap(320, 128, b, '#f8fafc', 'Círculo de restos módulo 8');
    },
    'tec-contagem': function () {
      var b = gradeFina(320, 128, 18, '#eef2f7') +
        '<line x1="60" y1="60" x2="145" y2="28" stroke="#1d4ed8" stroke-width="2"/>' +
        '<line x1="60" y1="60" x2="145" y2="60" stroke="#1d4ed8" stroke-width="2"/>' +
        '<line x1="60" y1="60" x2="145" y2="92" stroke="#1d4ed8" stroke-width="2"/>' +
        '<line x1="145" y1="28" x2="235" y2="18" stroke="#d97706" stroke-width="1.8"/>' +
        '<line x1="145" y1="28" x2="235" y2="38" stroke="#d97706" stroke-width="1.8"/>' +
        '<line x1="145" y1="60" x2="235" y2="50" stroke="#d97706" stroke-width="1.8"/>' +
        '<line x1="145" y1="60" x2="235" y2="70" stroke="#d97706" stroke-width="1.8"/>' +
        '<line x1="145" y1="92" x2="235" y2="82" stroke="#d97706" stroke-width="1.8"/>' +
        '<line x1="145" y1="92" x2="235" y2="102" stroke="#d97706" stroke-width="1.8"/>' +
        '<circle cx="60" cy="60" r="8" fill="#1e293b"/>' +
        '<circle cx="145" cy="28" r="6" fill="#1d4ed8"/><circle cx="145" cy="60" r="6" fill="#1d4ed8"/><circle cx="145" cy="92" r="6" fill="#1d4ed8"/>' +
        '<text x="255" y="64" font-size="11" font-weight="800" fill="#b45309">3 × 2 = 6</text>';
      return svgWrap(320, 128, b, '#f8fafc', 'Árvore de possibilidades 3 vezes 2 igual a 6');
    },
    'tec-areas': function () {
      var b = gradeFina(320, 128, 18, '#eef2f7') +
        '<line x1="30" y1="22" x2="290" y2="22" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="30" y1="94" x2="290" y2="94" stroke="#0f172a" stroke-width="2"/>' +
        '<polygon points="65,94 160,94 95,22" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" opacity="0.88"/>' +
        '<polygon points="65,94 160,94 245,22" fill="#fef3c7" stroke="#d97706" stroke-width="2" opacity="0.72"/>' +
        '<text x="160" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Mesma base + mesma altura = mesma área!</text>';
      return svgWrap(320, 128, b, '#f8fafc', 'Dois triângulos de mesma base e mesma altura');
    },
    'tec-inverso': function () {
      var b = gradeFina(320, 128, 18, '#eef2f7') +
        '<rect x="34" y="26" width="60" height="32" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="64" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">Início</text>' +
        '<rect x="226" y="26" width="60" height="32" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
        '<text x="256" y="46" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Fim</text>' +
        '<path d="M98 36 H220" stroke="#1d4ed8" stroke-width="2.2"/><polygon points="222,36 213,31 213,41" fill="#1d4ed8"/>' +
        '<path d="M222 76 H98" stroke="#d97706" stroke-width="2.4"/><polygon points="96,76 105,71 105,81" fill="#d97706"/>' +
        '<text x="160" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">Inverta a ordem e cada operação</text>';
      return svgWrap(320, 128, b, '#f8fafc', 'Diagrama de ida e volta para resolver de trás para frente');
    }
  };

  /* ---------- Capas 16:9 estilo YouTube / TED para a Videoteca ---------- */
  var PALETAS_VIDEO = {
    roda:         ['#0f172a', '#1d4ed8', '#38bdf8'],
    portal:       ['#1e3a8a', '#2563eb', '#60a5fa'],
    pic:          ['#312e81', '#4f46e5', '#a5b4fc'],
    combinatoria: ['#78350f', '#d97706', '#fcd34d'],
    geometria:    ['#134e4a', '#0d9488', '#5eead4'],
    numeros:      ['#1e1b4b', '#6d28d9', '#c4b5fd'],
    medalha:      ['#713f12', '#ca8a04', '#fde047'],
    mundo:        ['#0c4a6e', '#0284c7', '#7dd3fc'],
    provas:       ['#1e293b', '#334155', '#93c5fd'],
    acervo:       ['#3b0764', '#7e22ce', '#d8b4fe']
  };

  function arteTemaVideo(tema, cor3) {
    switch (tema) {
      case 'roda':
        return '<path d="M200 42 A78 78 0 0 1 258 138 A78 78 0 0 1 142 138 A78 78 0 0 1 200 42 Z" fill="none" stroke="' + cor3 + '" stroke-width="5" opacity="0.9"/>' +
          '<circle cx="200" cy="108" r="8" fill="' + cor3 + '"/>' +
          '<line x1="90" y1="42" x2="310" y2="42" stroke="#fff" stroke-width="2" stroke-dasharray="6 5" opacity="0.5"/>' +
          '<line x1="90" y1="158" x2="310" y2="158" stroke="#fff" stroke-width="2" stroke-dasharray="6 5" opacity="0.5"/>';
      case 'combinatoria':
        return '<g transform="translate(132,42)">' +
          '<rect x="0" y="0" width="32" height="32" fill="#fff" opacity="0.16"/><rect x="32" y="0" width="32" height="32" fill="' + cor3 + '" opacity="0.4"/>' +
          '<rect x="64" y="0" width="32" height="32" fill="#fff" opacity="0.16"/><rect x="96" y="0" width="32" height="32" fill="' + cor3 + '" opacity="0.4"/>' +
          '<rect x="0" y="32" width="32" height="32" fill="' + cor3 + '" opacity="0.4"/><rect x="32" y="32" width="32" height="32" fill="#fff" opacity="0.16"/>' +
          '<rect x="64" y="32" width="32" height="32" fill="' + cor3 + '" opacity="0.4"/><rect x="96" y="32" width="32" height="32" fill="#fff" opacity="0.16"/>' +
          '<rect x="0" y="64" width="32" height="32" fill="#fff" opacity="0.16"/><rect x="32" y="64" width="32" height="32" fill="' + cor3 + '" opacity="0.4"/>' +
          '<rect x="64" y="64" width="32" height="32" fill="#fff" opacity="0.16"/><rect x="96" y="64" width="32" height="32" fill="' + cor3 + '" opacity="0.4"/>' +
          '</g>';
      case 'geometria':
        return '<polygon points="200,32 128,150 272,150" fill="none" stroke="' + cor3 + '" stroke-width="4" opacity="0.9"/>' +
          '<circle cx="200" cy="110" r="39" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4" opacity="0.65"/>';
      case 'numeros':
        return '<text x="200" y="106" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="38" font-weight="800" fill="' + cor3 + '" opacity="0.9">7ⁿ mod 10</text>' +
          '<text x="200" y="140" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="16" font-weight="700" fill="#fff" opacity="0.65">2 · 3 · 5 · 7 · 11 · 13 · 17</text>';
      case 'medalha':
        return '<path d="M172 34 L196 86 L204 86 L228 34" fill="none" stroke="#fff" stroke-width="8" opacity="0.45"/>' +
          '<circle cx="200" cy="114" r="34" fill="' + cor3 + '" opacity="0.92"/>' +
          '<polygon points="200,92 206,107 222,107 209,117 214,132 200,123 186,132 191,117 178,107 194,107" fill="#713f12"/>';
      case 'mundo':
        return '<circle cx="200" cy="98" r="56" fill="none" stroke="' + cor3 + '" stroke-width="3.5" opacity="0.85"/>' +
          '<ellipse cx="200" cy="98" rx="28" ry="56" fill="none" stroke="#fff" stroke-width="2" opacity="0.5"/>' +
          '<line x1="144" y1="98" x2="256" y2="98" stroke="#fff" stroke-width="2" opacity="0.5"/>' +
          '<line x1="152" y1="72" x2="248" y2="72" stroke="#fff" stroke-width="1.6" opacity="0.4"/>' +
          '<line x1="152" y1="124" x2="248" y2="124" stroke="#fff" stroke-width="1.6" opacity="0.4"/>';
      case 'pic':
        return '<g fill="none" stroke="' + cor3 + '" stroke-width="2.5" opacity="0.85">' +
          '<circle cx="150" cy="96" r="24"/><circle cx="200" cy="96" r="24"/><circle cx="250" cy="96" r="24"/>' +
          '<circle cx="175" cy="70" r="24" stroke="#fff" opacity="0.5"/><circle cx="225" cy="70" r="24" stroke="#fff" opacity="0.5"/>' +
          '</g>';
      default:
        return '<g stroke="' + cor3 + '" stroke-width="2.6" fill="none" opacity="0.8">' +
          '<path d="M84 142 Q145 36 200 100 T316 56"/>' +
          '<circle cx="148" cy="78" r="6" fill="' + cor3 + '"/>' +
          '<circle cx="256" cy="90" r="6" fill="#fff"/>' +
          '</g>' +
          '<text x="200" y="138" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="13" font-weight="800" fill="#fff" opacity="0.72" letter-spacing="2">OBMEP • IMPA</text>';
    }
  }

  function capaVideo(tema, seloTopo) {
    var p = PALETAS_VIDEO[tema] || PALETAS_VIDEO.portal;
    var gid = 'grad-' + tema + '-' + Math.floor(Math.random() * 100000);
    var body = '<defs><linearGradient id="' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="' + p[0] + '"/><stop offset="100%" stop-color="' + p[1] + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="400" height="225" fill="url(#' + gid + ')"/>' +
      '<g stroke="#fff" stroke-width="0.6" opacity="0.08">' +
      '<line x1="0" y1="56" x2="400" y2="56"/><line x1="0" y1="112" x2="400" y2="112"/><line x1="0" y1="168" x2="400" y2="168"/>' +
      '<line x1="100" y1="0" x2="100" y2="225"/><line x1="200" y1="0" x2="200" y2="225"/><line x1="300" y1="0" x2="300" y2="225"/>' +
      '</g>' +
      arteTemaVideo(tema, p[2]);

    if (seloTopo) {
      body += '<rect x="14" y="14" rx="6" ry="6" width="' + Math.max(72, seloTopo.length * 7.6 + 22) + '" height="24" fill="#0f172a" opacity="0.58"/>' +
        '<text x="25" y="30" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#fff" letter-spacing="0.4">' + seloTopo + '</text>';
    }

    return svgWrap(400, 225, body, p[0], 'Capa visual do vídeo', 'rgba(255,255,255,0.68)');
  }

  global.CMAT_OLIMPICA_FIGS = {
    render: function (chave) {
      var fn = FIGURAS[chave];
      return fn ? fn() : '';
    },
    capaVideo: capaVideo
  };
})(window);
