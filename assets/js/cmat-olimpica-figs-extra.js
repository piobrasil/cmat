/* =========================================================================
   CMAT — Área Olímpica • Figuras Extras (18 novos problemas + soluções)
   100% offline • Marca d'água obrigatória: Prof. Pedro Ivo Brasil
   ========================================================================= */
(function (global) {
  'use strict';

  function marca(x, y) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="end" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" fill="#94a3b8" opacity="0.88">Prof. Pedro Ivo Brasil</text>';
  }
  function wrap(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + (label || 'Diagrama matemático') + '" style="display:block;border-radius:12px;background:#f8fafc;">' + body + marca(w - 10, h - 8) + '</svg>';
  }
  function grade(w, h, p) {
    var s = '<g stroke="#eef2f7" stroke-width="0.8">';
    for (var x = p; x < w; x += p) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + h + '"/>';
    for (var y = p; y < h; y += p) s += '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '"/>';
    return s + '</g>';
  }

  var EXTRAS = {
    /* --- Novos enunciados (N1-10..N1-18 e N2-10..N2-18) --- */
    'camisas-logica': function () {
      var b = grade(340, 140, 20) +
        '<g transform="translate(26,24)">' +
        '<rect x="0" y="0" width="84" height="84" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/><text x="42" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Ana</text><text x="42" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">≠ Azul</text>' +
        '<rect x="102" y="0" width="84" height="84" rx="12" fill="#dcfce7" stroke="#059669" stroke-width="2"/><text x="144" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Beto</text><text x="144" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">= Verde</text>' +
        '<rect x="204" y="0" width="84" height="84" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/><text x="246" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Caio</text><text x="246" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">?</text>' +
        '</g>';
      return wrap(340, 140, b, 'Eliminação lógica das camisas de Ana, Beto e Caio');
    },
    'torneio-6': function () {
      var b = grade(340, 146, 20), cx = 170, cy = 68, r = 46, pts = [];
      for (var i = 0; i < 6; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 3;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      for (var i2 = 0; i2 < 6; i2++) for (var j = i2 + 1; j < 6; j++)
        b += '<line x1="' + pts[i2][0].toFixed(1) + '" y1="' + pts[i2][1].toFixed(1) + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '" stroke="#93c5fd" stroke-width="1.4"/>';
      pts.forEach(function (p, k) {
        b += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="10" fill="#1d4ed8"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 3.5).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">' + (k + 1) + '</text>';
      });
      return wrap(340, 146, b, 'Seis jogadores conectados entre si');
    },
    'gauss-40': function () {
      var b = grade(340, 136, 20) +
        '<text x="170" y="64" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">1 + 2 + 3 + … + 38 + 39 + 40</text>' +
        '<path d="M52 72 Q170 116 288 72" fill="none" stroke="#d97706" stroke-width="2.2"/>' +
        '<path d="M84 72 Q170 100 256 72" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="170" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">Cada par soma 41!</text>';
      return wrap(340, 136, b, 'Pareamento dos extremos de Gauss até 40');
    },
    'quadrado-cresce': function () {
      var b = grade(340, 148, 20) +
        '<g transform="translate(88,18)">' +
        '<rect x="0" y="0" width="110" height="110" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<rect x="0" y="34" width="76" height="76" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<text x="38" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">7×7</text>' +
        '<text x="93" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">+3</text>' +
        '<text x="55" y="-5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">Novo lado: 10 cm</text>' +
        '</g>';
      return wrap(340, 148, b, 'Quadrado de lado 7 aumentado em 3 cm');
    },
    'consecutivos-72': function () {
      var b = grade(340, 132, 20);
      ['n − 1', 'n', 'n + 1'].forEach(function (t, i) {
        var x = 44 + i * 90;
        b += '<rect x="' + x + '" y="36" width="74" height="44" rx="10" fill="' + (i === 1 ? '#dbeafe' : '#ffffff') + '" stroke="' + (i === 1 ? '#1d4ed8' : '#94a3b8') + '" stroke-width="2"/>' +
          '<text x="' + (x + 37) + '" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">' + t + '</text>';
      });
      b += '<text x="170" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Soma total = 3n = 72</text>';
      return wrap(340, 132, b, 'Três números inteiros consecutivos somando 72');
    },
    'lesma-muro': function () {
      var b = grade(340, 150, 20) +
        '<rect x="78" y="16" width="32" height="114" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>' +
        '<line x1="68" y1="16" x2="180" y2="16" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3"/>' +
        '<text x="188" y="20" font-size="11" font-weight="800" fill="#15803d">Topo (10 m)</text>' +
        '<path d="M138 122 V52" stroke="#1d4ed8" stroke-width="3"/><polygon points="138,48 132,59 144,59" fill="#1d4ed8"/>' +
        '<text x="148" y="88" font-size="10.5" font-weight="800" fill="#1d4ed8">+3 m (dia)</text>' +
        '<path d="M230 58 V100" stroke="#dc2626" stroke-width="2.6"/><polygon points="230,104 224,93 236,93" fill="#dc2626"/>' +
        '<text x="240" y="84" font-size="10.5" font-weight="800" fill="#b91c1c">−2 m (noite)</text>';
      return wrap(340, 150, b, 'Subida da lesma em muro de 10 metros');
    },
    'balas-mmc': function () {
      var b = grade(340, 136, 20);
      ['÷ 2 → r = 1', '÷ 3 → r = 1', '÷ 5 → r = 1'].forEach(function (t, i) {
        var x = 28 + i * 100;
        b += '<rect x="' + x + '" y="30" width="84" height="40" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="' + (x + 42) + '" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">' + t + '</text>';
      });
      b += '<text x="170" y="102" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">B − 1 é múltiplo de MMC(2, 3, 5)</text>';
      return wrap(340, 136, b, 'Resto 1 na divisão por 2, 3 e 5');
    },
    'moldura-area': function () {
      var b = grade(340, 152, 20) +
        '<g transform="translate(80,22)">' +
        '<rect x="0" y="0" width="180" height="108" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<rect x="54" y="27" width="72" height="54" fill="#ffffff" stroke="#334155" stroke-width="2"/>' +
        '<text x="90" y="-6" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">10 cm</text>' +
        '<text x="-10" y="58" text-anchor="end" font-size="11" font-weight="800" fill="#1e3a8a">6 cm</text>' +
        '<text x="90" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">4 × 3</text>' +
        '</g>';
      return wrap(340, 152, b, 'Retângulo 10 por 6 com recorte branco 4 por 3');
    },
    'digitos-zero': function () {
      var b = grade(340, 136, 20) +
        '<rect x="74" y="34" width="84" height="52" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<rect x="182" y="34" width="84" height="52" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
        '<text x="116" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">{1, 2, 3}</text><text x="116" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">sem zero</text>' +
        '<text x="224" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">3 op.</text><text x="224" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">com zero!</text>' +
        '<text x="170" y="65" text-anchor="middle" font-size="16" font-weight="900" fill="#334155">×</text>';
      return wrap(340, 136, b, 'Algarismos distintos com o zero na dezena proibido');
    },
    'fatorial-zeros': function () {
      var b = grade(340, 136, 20) +
        '<text x="170" y="52" text-anchor="middle" font-size="18" font-weight="900" fill="#0f172a">25! = 1 × 2 × 3 × … × 25</text>' +
        '<text x="170" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Múltiplos de 5: 5, 10, 15, 20, <tspan fill="#d97706">25 (= 5×5)</tspan></text>' +
        '<text x="170" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">Cada par 2 × 5 cria um zero à direita</text>';
      return wrap(340, 136, b, 'Contagem de fatores 5 em 25 fatorial');
    },
    'poligono-1260': function () {
      var b = grade(340, 150, 20), cx = 170, cy = 72, r = 48, pts = [];
      for (var i = 0; i < 9; i++) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / 9;
        pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
      }
      b += '<polygon points="' + pts.join(' ') + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<text x="170" y="76" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">Σ = 1260°</text>';
      return wrap(340, 150, b, 'Polígono convexo com soma interna 1260 graus');
    },
    'ab-quadrados': function () {
      var b = grade(340, 136, 20) +
        '<rect x="44" y="28" width="110" height="44" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/><text x="99" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">a − b = 4</text>' +
        '<rect x="186" y="28" width="110" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="241" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">a · b = 12</text>' +
        '<text x="170" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Encontre  a² + b² = ?</text>';
      return wrap(340, 136, b, 'Dados algébricos a − b = 4 e ab = 12');
    },
    'anagrama-lobo': function () {
      var b = grade(340, 136, 20);
      ['L', 'O', 'B', 'O'].forEach(function (ch, i) {
        var x = 58 + i * 58, rep = ch === 'O';
        b += '<rect x="' + x + '" y="34" width="46" height="50" rx="10" fill="' + (rep ? '#fef3c7' : '#dbeafe') + '" stroke="' + (rep ? '#d97706' : '#1d4ed8') + '" stroke-width="2"/>' +
          '<text x="' + (x + 23) + '" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="' + (rep ? '#92400e' : '#1e3a8a') + '">' + ch + '</text>';
      });
      b += '<text x="170" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Letra O repetida 2 vezes → dividir por 2!</text>';
      return wrap(340, 136, b, 'Letras da palavra LOBO com O repetido');
    },
    'altura-hipotenusa': function () {
      var b = grade(340, 152, 20) +
        '<g transform="translate(80,22)">' +
        '<polygon points="0,104 180,104 0,0" fill="#eff6ff" stroke="#1e293b" stroke-width="2.2"/>' +
        '<rect x="0" y="92" width="12" height="12" fill="none" stroke="#1e293b" stroke-width="1.6"/>' +
        '<line x1="0" y1="104" x2="45" y2="26" stroke="#d97706" stroke-width="2.4" stroke-dasharray="4 3"/>' +
        '<text x="-10" y="56" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">6 cm</text>' +
        '<text x="90" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">8 cm</text>' +
        '<text x="106" y="42" font-size="11" font-weight="800" fill="#1d4ed8">c = 10</text>' +
        '<text x="28" y="72" font-size="11" font-weight="800" fill="#b45309">h = ?</text>' +
        '</g>';
      return wrap(340, 152, b, 'Triângulo retângulo 6, 8 e 10 com altura relativa à hipotenusa');
    },
    'ciclo-3': function () {
      var vals = ['3', '9', '7', '1'], b = grade(340, 142, 20), cx = 170, cy = 66, r = 42;
      b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>';
      vals.forEach(function (v, i) {
        var ang = -Math.PI / 2 + i * Math.PI / 2;
        var px = cx + r * Math.cos(ang), py = cy + r * Math.sin(ang);
        b += '<circle cx="' + px + '" cy="' + py + '" r="15" fill="' + (i === 2 ? '#d97706' : '#eff6ff') + '" stroke="' + (i === 2 ? '#b45309' : '#1d4ed8') + '" stroke-width="2"/>' +
          '<text x="' + px + '" y="' + (py + 5) + '" text-anchor="middle" font-size="14" font-weight="900" fill="' + (i === 2 ? '#fff' : '#1e3a8a') + '">' + v + '</text>';
      });
      b += '<text x="170" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">3ⁿ mod 10</text>';
      return wrap(340, 142, b, 'Ciclo das unidades das potências de três');
    },
    'porcentagem-100': function () {
      var b = grade(340, 138, 20) +
        '<rect x="24" y="42" width="76" height="44" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="62" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">R$ 100</text>' +
        '<rect x="132" y="42" width="76" height="44" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="170" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">R$ 120</text>' +
        '<rect x="240" y="42" width="76" height="44" rx="10" fill="#dcfce7" stroke="#059669" stroke-width="2"/><text x="278" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">R$ 96</text>' +
        '<text x="116" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">+20%</text>' +
        '<text x="224" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#059669">−20%</text>';
      return wrap(340, 138, b, 'Evolução do preço de 100 para 120 e 96 reais');
    },
    'octogono-diag': function () {
      var b = grade(340, 152, 20), cx = 170, cy = 72, r = 48, pts = [];
      for (var i = 0; i < 8; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 4;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      b += '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>';
      for (var k = 2; k <= 6; k++) b += '<line x1="' + pts[0][0].toFixed(1) + '" y1="' + pts[0][1].toFixed(1) + '" x2="' + pts[k][0].toFixed(1) + '" y2="' + pts[k][1].toFixed(1) + '" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="3 2"/>';
      pts.forEach(function (p, i) { b += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i === 0 ? 5.5 : 3.5) + '" fill="' + (i === 0 ? '#d97706' : '#1d4ed8') + '"/>'; });
      return wrap(340, 152, b, 'Octógono com 5 diagonais partindo de um vértice');
    },
    'circulo-quadrado': function () {
      var b = grade(340, 152, 20) +
        '<g transform="translate(116,18)">' +
        '<rect x="0" y="0" width="108" height="108" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<circle cx="54" cy="54" r="54" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>' +
        '<line x1="54" y1="54" x2="108" y2="54" stroke="#d97706" stroke-width="2.2"/>' +
        '<text x="81" y="47" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">r = 6</text>' +
        '<text x="54" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">lado = 12 cm</text>' +
        '</g>';
      return wrap(340, 152, b, 'Círculo de raio 6 inscrito em quadrado de lado 12');
    },

    /* --- Figuras dedicadas da RESOLUÇÃO guiada --- */
    'sol-caixas': function () {
      var b = grade(320, 118, 18) +
        '<g transform="translate(18,22)">' +
        '<rect x="0" y="0" width="88" height="58" rx="9" fill="#f0fdf4" stroke="#059669" stroke-width="2"/><text x="44" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Etiq: MAÇÃS</text><text x="44" y="44" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065f46">→ PERAS</text>' +
        '<rect x="98" y="0" width="88" height="58" rx="9" fill="#fffbeb" stroke="#d97706" stroke-width="2.4"/><text x="142" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Etiq: PERAS</text><text x="142" y="44" text-anchor="middle" font-size="11.5" font-weight="900" fill="#92400e">→ MISTA ✓</text>' +
        '<rect x="196" y="0" width="88" height="58" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/><text x="240" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Etiq: MISTAS</text><text x="240" y="44" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1e3a8a">→ MAÇÃS</text>' +
        '</g>';
      return wrap(320, 118, b, 'Mapeamento correto das três caixas');
    },
    'sol-cadeado': function () {
      var b = grade(320, 108, 18) +
        '<text x="160" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">Etapa restrita primeiro → Multiplique escolhas restantes</text>' +
        '<text x="160" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Nunca deixe a restrição para o final!</text>';
      return wrap(320, 108, b, 'Ordem de preenchimento nas casas de contagem');
    },
    'sol-ciclo-7': function () {
      var b = grade(320, 104, 18) +
        '<rect x="24" y="26" width="272" height="44" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
        '<text x="160" y="53" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Divida pelo período → Use apenas o resto!</text>';
      return wrap(320, 104, b, 'Regra do resto no ciclo');
    },
    'sol-pombos': function () {
      var b = grade(320, 112, 18);
      for (var i = 0; i < 4; i++) b += '<rect x="' + (28 + i * 68) + '" y="22" width="54" height="48" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><circle cx="' + (55 + i * 68) + '" cy="46" r="8" fill="#2563eb"/>';
      b += '<circle cx="64" cy="46" r="8" fill="#f59e0b" stroke="#fff" stroke-width="1.5"/>' +
        '<text x="160" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">Pior caso + 1 = Certeza matemática</text>';
      return wrap(320, 112, b, 'Solução visual do Princípio da Casa dos Pombos');
    },
    'sol-retangulos': function () {
      var b = grade(320, 120, 18) +
        '<text x="160" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">12 × 36 = 432   e   18 × 24 = 432</text>' +
        '<line x1="78" y1="50" x2="242" y2="88" stroke="#d97706" stroke-width="2.4" stroke-dasharray="4 3"/>' +
        '<line x1="242" y1="50" x2="78" y2="88" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="4 3"/>' +
        '<text x="160" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Produtos diagonais iguais!</text>';
      return wrap(320, 120, b, 'Verificação por produtos diagonais iguais');
    },
    'sol-inverso': function () {
      var b = grade(320, 108, 18) +
        '<text x="160" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">10  →(+4)  14  →(×2)  28  →(−7)  21  →(÷3)  7</text>' +
        '<text x="160" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">Prova real: (3×7 + 7) ÷ 2 − 4 = 10 ✓</text>';
      return wrap(320, 108, b, 'Reversão passo a passo da máquina misteriosa');
    },
    'sol-relogio': function () {
      var b = grade(320, 108, 18) +
        '<text x="160" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">01:23  →  12:34  →  23:45</text>' +
        '<text x="160" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">23h45 − 12h34 = 11h11 = 671 min</text>';
      return wrap(320, 108, b, 'Todos os horários consecutivos válidos no relógio 24h');
    },
    'sol-triangulo': function () {
      var b = grade(320, 114, 18) +
        '<rect x="70" y="18" width="180" height="72" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>' +
        '<polygon points="70,90 250,90 120,18" fill="#bfdbfe" opacity="0.65" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<polygon points="70,90 250,90 220,18" fill="#fde68a" opacity="0.6" stroke="#d97706" stroke-width="1.8"/>' +
        '<text x="160" y="104" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">Mesma base + paralelas = mesma área (32 cm²)</text>';
      return wrap(320, 114, b, 'Dois triângulos equivalentes sobre paralelas');
    },
    'sol-grade': function () {
      var b = grade(320, 128, 18) + '<g transform="translate(80,22)">';
      var vals = [[1, 3, 6, 10], [1, 2, 3, 4], [1, 1, 1, 1]];
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
        var x = c * 52, y = r * 38;
        if (c < 3) b += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 52) + '" y2="' + y + '" stroke="#94a3b8" stroke-width="1.5"/>';
        if (r < 2) b += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 38) + '" stroke="#94a3b8" stroke-width="1.5"/>';
        var hi = r === 0 && c === 3;
        b += '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + (hi ? '#d97706' : '#ffffff') + '" stroke="' + (hi ? '#b45309' : '#1d4ed8') + '" stroke-width="1.8"/>' +
          '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (hi ? '#fff' : '#0f172a') + '">' + vals[r][c] + '</text>';
      }
      return wrap(320, 128, b + '</g>', 'Grade 3 por 2 preenchida com números de Pascal');
    },
    'sol-360': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">360 = 2³ × 3² × 5¹</text><text x="160" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">(3+1) × (2+1) × (1+1) = 4 × 3 × 2 = 24</text>', 'Fórmula da quantidade de divisores de 360');
    },
    'sol-tabuleiro': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<rect x="30" y="24" width="120" height="44" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/><text x="90" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">32 claras</text><rect x="170" y="24" width="120" height="44" rx="8" fill="#334155"/><text x="230" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">30 escuras</text><text x="160" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">32 ≠ 30 → Cobertura impossível!</text>', 'Comparação entre casas claras e escuras');
    },
    'sol-x2': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">(a ± b)² = a² ± 2ab + b²</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">Isole a² + b² sem precisar descobrir a e b!</text>', 'Produto notável para soma de quadrados');
    },
    'sol-medianas': function () {
      return wrap(320, 114, grade(320, 114, 18) + '<polygon points="160,14 60,96 260,96" fill="#fff" stroke="#0f172a" stroke-width="2"/><polygon points="160,14 60,96 160,55" fill="#bfdbfe" stroke="#1d4ed8"/><line x1="160" y1="14" x2="160" y2="96" stroke="#1d4ed8" stroke-dasharray="3 2"/><text x="122" y="62" font-size="11" font-weight="800" fill="#1e3a8a">12</text><text x="135" y="88" font-size="11" font-weight="800" fill="#475569">12</text><text x="196" y="76" font-size="12" font-weight="800" fill="#475569">24</text>', 'Divisão de área 12, 12 e 24 pelas medianas');
    },
    'sol-pares-11': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">{1,10} {2,9} {3,8} {4,7} {5,6}</text><text x="160" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">5 gaiolas → o 6º número fecha soma 11!</text>', 'Cinco pares que somam 11');
    },
    'sol-apertos': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">Pares = n × (n − 1) ÷ 2</text><text x="160" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Dividir por 2 elimina a contagem dupla!</text>', 'Fórmula dos pares sem ordem');
    },
    'sol-quad-hex': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="44" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">90° + 120° + 150° = 360°</text><text x="160" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Volta completa em torno do vértice</text>', 'Soma dos ângulos ao redor de um ponto');
    },
    'sol-mmc-7': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">n = MMC · k + resto</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">Teste k = 1, 2, 3... até bater a condição extra</text>', 'Estratégia do MMC com resto comum');
    },
    'sol-camisas': function () {
      return wrap(320, 104, grade(320, 104, 18) + '<text x="160" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Beto: Verde  •  Ana: Amarela  •  Caio: Azul</text><text x="160" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">Todas as restrições atendidas ✓</text>', 'Resposta final das camisas');
    },
    'sol-gauss': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">20 pares × 41 = 820</text><text x="160" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Fórmula: n(n + 1) ÷ 2</text>', 'Resultado do pareamento de Gauss');
    },
    'sol-quad-cresce': function () {
      return wrap(320, 114, grade(320, 114, 18) + '<g transform="translate(105,12)"><rect x="0" y="0" width="84" height="84" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="0" y="24" width="60" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/><text x="30" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">49</text><text x="72" y="58" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">21</text><text x="30" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">21</text><text x="72" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">9</text></g>', 'Decomposição 49 + 21 + 21 + 9 = 100');
    },
    'sol-consecutivos': function () {
      return wrap(320, 104, grade(320, 104, 18) + '<text x="160" y="44" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">23  +  24  +  25  =  72</text><text x="160" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Média = termo central (24) • Maior = 25</text>', 'Três inteiros consecutivos 23, 24 e 25');
    },
    'sol-lesma': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">7 ciclos completos → 7 m</text><text x="160" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">8º dia: 7 + 3 = 10 m (TOPO ✓)</text>', 'Salto final da lesma no oitavo dia');
    },
    'sol-moldura': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">Área Total − Parte Branca</text><text x="160" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">Subtrair o furo evita dividir em pedaços!</text>', 'Estratégia da diferença de áreas');
    },
    'sol-zeros': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6</text><text x="160" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">O 25 vale dois fatores 5!</text>', 'Fórmula de Legendre para zeros em 25!');
    },
    'sol-altura-hip': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">6 × 8 = 10 × h</text><text x="160" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">h = 48 ÷ 10 = 4,8 cm</text>', 'Relação métrica a vezes h igual a b vezes c');
    },
    'sol-porcentagem': function () {
      return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">1,20 × 0,80 = 0,96</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Redução final de 4% sobre o original</text>', 'Fator multiplicativo de aumento e desconto');
    }
  };

  if (global.CMAT_OLIMPICA_FIGS && typeof global.CMAT_OLIMPICA_FIGS.render === 'function') {
    var origRender = global.CMAT_OLIMPICA_FIGS.render;
    global.CMAT_OLIMPICA_FIGS.render = function (chave) {
      if (EXTRAS[chave]) return EXTRAS[chave]();
      return origRender(chave);
    };
  }
})(window);
