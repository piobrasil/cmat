/* =========================================================================
   CMAT — Área Olímpica • Figuras SVG das 14 Novas Técnicas e Soluções
   100% offline • Marca d'água obrigatória: Prof. Pedro Ivo Brasil
   ========================================================================= */
(function (global) {
  'use strict';

  function marca(x, y) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="end" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" fill="#94a3b8" opacity="0.88">Prof. Pedro Ivo Brasil</text>';
  }
  function wrap(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + (label || 'Diagrama olímpico') + '" style="display:block;border-radius:12px;background:#f8fafc;">' + body + marca(w - 10, h - 8) + '</svg>';
  }
  function grade(w, h, p) {
    var s = '<g stroke="#eef2f7" stroke-width="0.8">';
    for (var x = p; x < w; x += p) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + h + '"/>';
    for (var y = p; y < h; y += p) s += '<line x1="0" y1="' + y + '" x2="' + w + '" y2="' + y + '"/>';
    return s + '</g>';
  }

  var V2 = {
    'tec-extremo': function () {
      var b = grade(320, 128, 18) +
        '<line x1="40" y1="96" x2="280" y2="96" stroke="#334155" stroke-width="3"/>' +
        '<line x1="88" y1="30" x2="88" y2="96" stroke="#64748b" stroke-width="3"/><line x1="160" y1="30" x2="160" y2="96" stroke="#64748b" stroke-width="3"/><line x1="232" y1="30" x2="232" y2="96" stroke="#64748b" stroke-width="3"/>' +
        '<rect x="52" y="78" width="72" height="16" rx="5" fill="#1d4ed8"/><rect x="64" y="60" width="48" height="16" rx="5" fill="#3b82f6"/><rect x="74" y="42" width="28" height="16" rx="5" fill="#93c5fd"/>' +
        '<text x="160" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Foque no maior disco: T(n) = 2ⁿ − 1</text>';
      return wrap(320, 128, b, 'Torre de Hanói com três discos');
    },
    'tec-invariante': function () {
      var b = grade(320, 128, 18);
      for (var i = 0; i < 4; i++) {
        var x = 36 + i * 68;
        b += '<rect x="' + x + '" y="30" width="52" height="46" rx="9" fill="' + (i === 0 || i === 3 ? '#fef3c7' : '#eff6ff') + '" stroke="' + (i === 0 || i === 3 ? '#d97706' : '#1d4ed8') + '" stroke-width="2"/>' +
          '<text x="' + (x + 26) + '" y="58" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">' + (i * 4) + '</text>';
      }
      b += '<text x="160" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">No Nim (1–3), múltiplos de 4 são perdedores!</text>';
      return wrap(320, 128, b, 'Posições múltiplas de 4 no jogo de Nim');
    },
    'tec-gauss': function () {
      var b = grade(320, 128, 18) +
        '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">1 + 2 + 3 + … + 98 + 99 + 100</text>' +
        '<path d="M40 50 Q160 98 280 50" fill="none" stroke="#d97706" stroke-width="2.2"/>' +
        '<text x="160" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">50 pares × 101 = 5050</text>';
      return wrap(320, 128, b, 'Pareamento de Gauss até 100');
    },
    'tec-impares': function () {
      var b = grade(320, 128, 18) + '<g transform="translate(106,12)">';
      var cores = ['#1d4ed8', '#3b82f6', '#f59e0b', '#059669'];
      for (var n = 4; n >= 1; n--) b += '<rect x="0" y="' + ((4 - n) * 22) + '" width="' + (n * 22) + '" height="' + (n * 22) + '" fill="' + cores[n - 1] + '" stroke="#fff" stroke-width="1.5"/>';
      b += '</g><text x="236" y="48" font-size="11" font-weight="800" fill="#0f172a">1+3+5+7</text><text x="236" y="68" font-size="13" font-weight="900" fill="#059669">= 4² = 16</text>';
      return wrap(320, 128, b, 'Camadas em L mostrando soma dos ímpares igual a n ao quadrado');
    },
    'tec-pitagoras': function () {
      var b = grade(320, 128, 18) +
        '<g transform="translate(92,16)">' +
        '<polygon points="0,86 128,86 0,0" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<rect x="0" y="75" width="11" height="11" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>' +
        '<line x1="0" y1="86" x2="38" y2="26" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>' +
        '<text x="-10" y="48" text-anchor="end" font-size="10.5" font-weight="800" fill="#0f172a">b</text>' +
        '<text x="64" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">c</text>' +
        '<text x="74" y="34" font-size="10.5" font-weight="800" fill="#1d4ed8">a</text>' +
        '<text x="24" y="62" font-size="10.5" font-weight="800" fill="#b45309">h</text>' +
        '</g>';
      return wrap(320, 128, b, 'Triângulo retângulo com altura relativa à hipotenusa');
    },
    'tec-pick': function () {
      var b = grade(320, 128, 22) +
        '<polygon points="66,22 220,22 198,88 88,88" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<circle cx="110" cy="44" r="4" fill="#d97706"/><circle cx="154" cy="44" r="4" fill="#d97706"/><circle cx="132" cy="66" r="4" fill="#d97706"/><circle cx="176" cy="66" r="4" fill="#d97706"/>' +
        '<circle cx="66" cy="22" r="4" fill="#1d4ed8"/><circle cx="220" cy="22" r="4" fill="#1d4ed8"/><circle cx="198" cy="88" r="4" fill="#1d4ed8"/><circle cx="88" cy="88" r="4" fill="#1d4ed8"/>' +
        '<text x="160" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">A = I + B/2 − 1</text>';
      return wrap(320, 128, b, 'Polígono sobre malha ilustrando pontos internos e da borda');
    },
    'tec-euclides': function () {
      var b = grade(320, 128, 18) +
        '<g transform="translate(64,20)">' +
        '<rect x="0" y="0" width="72" height="72" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<rect x="72" y="0" width="72" height="72" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<rect x="144" y="0" width="48" height="48" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
        '<rect x="144" y="48" width="24" height="24" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>' +
        '<rect x="168" y="48" width="24" height="24" fill="#a7f3d0" stroke="#059669" stroke-width="1.8"/>' +
        '</g><text x="160" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">48 × 18 → último quadrado = MDC = 6</text>';
      return wrap(320, 128, b, 'Fatiamento geométrico do algoritmo de Euclides');
    },
    'tec-crivo': function () {
      var b = grade(320, 128, 18);
      var nums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
      nums.forEach(function (n, i) {
        var r = Math.floor(i / 6), c = i % 6, x = 36 + c * 42, y = 20 + r * 38;
        var primo = [2, 3, 5, 7, 11, 13].indexOf(n) !== -1;
        b += '<rect x="' + x + '" y="' + y + '" width="34" height="30" rx="7" fill="' + (primo ? '#1d4ed8' : '#e2e8f0') + '"/>' +
          '<text x="' + (x + 17) + '" y="' + (y + 19.5) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + (primo ? '#fff' : '#94a3b8') + '">' + n + '</text>';
      });
      b += '<text x="160" y="108" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">Elimine múltiplos → sobram os primos!</text>';
      return wrap(320, 128, b, 'Crivo de Eratóstenes destacando números primos');
    },
    'tec-legendre': function () {
      var b = grade(320, 128, 18) +
        '<rect x="34" y="24" width="252" height="58" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<text x="160" y="49" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …</text>' +
        '<text x="160" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Cada par 2 × 5 cria um zero à direita de n!</text>';
      return wrap(320, 128, b, 'Fórmula de Legendre para contagem de zeros');
    },
    'tec-poligonos': function () {
      var b = grade(320, 128, 18), cx = 160, cy = 58, r = 40, pts = [];
      for (var i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      b += '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>';
      for (var k = 2; k <= 4; k++) b += '<line x1="' + pts[0][0].toFixed(1) + '" y1="' + pts[0][1].toFixed(1) + '" x2="' + pts[k][0].toFixed(1) + '" y2="' + pts[k][1].toFixed(1) + '" stroke="#d97706" stroke-width="1.6" stroke-dasharray="3 2"/>';
      b += '<text x="160" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">n − 2 triângulos  •  Sᵢ = (n−2)·180°</text>';
      return wrap(320, 128, b, 'Hexágono triangulado em quatro triângulos');
    },
    'tec-prod': function () {
      var b = grade(320, 128, 18) +
        '<g transform="translate(106,12)">' +
        '<rect x="0" y="0" width="60" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/><rect x="60" y="0" width="34" height="60" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>' +
        '<rect x="0" y="60" width="60" height="34" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="60" y="60" width="34" height="34" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>' +
        '<text x="30" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">a²</text><text x="77" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">ab</text>' +
        '<text x="30" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">ab</text><text x="77" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">b²</text></g>';
      return wrap(320, 128, b, 'Interpretação geométrica de (a + b) ao quadrado');
    },
    'tec-comp': function () {
      var b = grade(320, 128, 18) +
        '<rect x="44" y="22" width="232" height="64" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<rect x="176" y="32" width="90" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>' +
        '<text x="110" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">Desejados</text>' +
        '<text x="221" y="59" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">Proibidos</text>' +
        '<text x="160" y="108" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Desejados = Total − Proibidos</text>';
      return wrap(320, 128, b, 'Contagem complementar');
    },
    'tec-prob': function () {
      var b = grade(320, 128, 18);
      for (var i = 0; i < 3; i++) {
        var x = 58 + i * 74;
        b += '<rect x="' + x + '" y="22" width="54" height="68" rx="8" fill="' + (i === 1 ? '#fef3c7' : '#eff6ff') + '" stroke="' + (i === 1 ? '#d97706' : '#1d4ed8') + '" stroke-width="2"/>' +
          '<text x="' + (x + 27) + '" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">' + (i + 1) + '</text>';
      }
      b += '<text x="160" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Monty Hall: trocar = 2/3  •  manter = 1/3</text>';
      return wrap(320, 128, b, 'Três portas do problema de Monty Hall');
    },
    'tec-casos': function () {
      var b = grade(320, 128, 18) +
        '<rect x="34" y="34" width="68" height="36" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/><text x="68" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">Caso 1</text>' +
        '<rect x="126" y="34" width="68" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="160" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">Caso 2</text>' +
        '<rect x="218" y="34" width="68" height="36" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/><text x="252" y="56" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Caso 3</text>' +
        '<text x="160" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Disjuntos + completos → some tudo!</text>';
      return wrap(320, 128, b, 'Separação em casos disjuntos');
    },
    /* Novas figuras de solução */
    'sol-hanoi': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">T(n) = 2ⁿ − 1</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">n=3→7  •  n=4→15  •  n=5→31 movimentos</text>', 'Fórmula da Torre de Hanói'); },
    'sol-nim': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">Deixe sempre múltiplo de 4!</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">12 → 8 → 4 → 0 (vitória garantida)</text>', 'Estratégia vencedora no jogo de Nim'); },
    'sol-impares': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">1 + 3 + 5 + … + (2n−1) = n²</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">n = 7 termos ímpares → 7² = 49</text>', 'Soma dos primeiros n ímpares'); },
    'sol-pick': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="44" text-anchor="middle" font-size="15" font-weight="900" fill="#1d4ed8">A = I + B/2 − 1</text><text x="160" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">I = pontos internos  •  B = pontos na borda</text>', 'Fórmula do Teorema de Pick'); },
    'sol-euclides': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">MDC(a, b) = MDC(b, a mod b)</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">Último divisor não nulo = MDC!</text>', 'Regra de Euclides para MDC'); },
    'sol-comp': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">Desejados = Total − Proibidos</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Pelo menos um = Total − Nenhum</text>', 'Regra da contagem complementar'); },
    'sol-monty': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">Trocar: 2/3 (≈ 66,7%)</text><text x="160" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">Manter: 1/3 (≈ 33,3%)</text>', 'Probabilidades do problema de Monty Hall'); },
    'sol-fib': function () { return wrap(320, 108, grade(320, 108, 18) + '<text x="160" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">1, 2, 3, 5, 8, 13, 21…</text><text x="160" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Cada termo = soma dos dois anteriores</text>', 'Sequência de Fibonacci para degraus'); }
  };

  if (global.CMAT_OLIMPICA_FIGS && typeof global.CMAT_OLIMPICA_FIGS.render === 'function') {
    var prev = global.CMAT_OLIMPICA_FIGS.render;
    global.CMAT_OLIMPICA_FIGS.render = function (k) {
      return V2[k] ? V2[k]() : prev(k);
    };
  }
})(window);
