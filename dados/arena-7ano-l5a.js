/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 5 • Entre redes e relações • Matemática • Capítulos 14, 15 e 16 (Parte A)
   Módulos incluídos (índices 0..14 de L5):
     Cap. 14: 86–87, 88–89, 90, 91–92, 93–94, 95
     Cap. 15: 96–97, 98–99, 100, 101–102, 103–104, 105
     Cap. 16: 106–107, 108–109, 110
   ATENÇÃO: PDFs do Livro 5 ainda não chegaram — TODAS as questões estão
   marcadas com origem: 'provisoria_sem_pdf'.
   Metadados: id, nivel ('facil'|'media'|'dificil'), tipo ('conceitual'|'procedimental'),
              origem ('provisoria_sem_pdf'), origemLabel, tempo (30|60|90),
              q, svg (opcional), alts[4], correta, res
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var FONT = '-apple-system,Segoe UI,sans-serif';
  var MONO = 'ui-monospace,monospace';
  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="' + FONT + '" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  function wrapQSvg(aria, inner) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      inner + WM_Q + '</svg>';
  }

  // Mapa mental padronizado (860x278) com 4 ramos limpos e nó central
  function svgMapa(aria, centralTitulo, centralSub, r1, r2, r3, r4) {
    function box(x, y, h, bg, bd, cTit, r) {
      return '<rect x="' + x + '" y="' + y + '" width="212" height="' + h + '" rx="12" fill="' + bg + '" stroke="' + bd + '" stroke-width="2"/>' +
        '<text x="' + (x + 106) + '" y="' + (y + 25) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="' + cTit + '">' + r[0] + '</text>' +
        '<text x="' + (x + 106) + '" y="' + (y + 48) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="600" fill="#1e293b">' + r[1] + '</text>' +
        '<text x="' + (x + 106) + '" y="' + (y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + cTit + '">' + r[2] + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + aria + '">' +
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="#2563EB"/>' +
        '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="#7C3AED"/>' +
        '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="#059669"/>' +
        '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="#D97706"/>' +
      '</g>' +
      '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="16" font-weight="900" fill="#FFFFFF">' + centralTitulo + '</text>' +
      '<text x="430" y="156" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="700" fill="#DBEAFE">' + centralSub + '</text>' +
      box(26, 24, 84, '#EFF6FF', '#3B82F6', '#1D4ED8', r1) +
      box(26, 168, 86, '#F5F3FF', '#8B5CF6', '#6D28D9', r2) +
      box(622, 24, 84, '#ECFDF5', '#10B981', '#047857', r3) +
      box(622, 168, 86, '#FFFBEB', '#F59E0B', '#B45309', r4) +
      WM_MAPA + '</svg>';
  }

  // Cartões de comparação (ex.: razão, grandezas, saldos)
  function svgCards(aria, titulo, items) {
    var n = items.length;
    var gap = 12;
    var w = Math.floor((376 - gap * (n - 1)) / n);
    var out = '<text x="210" y="25" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    for (var i = 0; i < n; i++) {
      var x = 22 + i * (w + gap);
      var it = items[i];
      out += '<rect x="' + x + '" y="38" width="' + w + '" height="78" rx="9" fill="' + it.bg + '" stroke="' + it.bd + '" stroke-width="1.5"/>' +
        '<text x="' + (x + w / 2) + '" y="62" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + it.cor + '">' + it.rotulo + '</text>' +
        '<text x="' + (x + w / 2) + '" y="95" text-anchor="middle" font-family="' + MONO + '" font-size="' + (it.fs || 20) + '" font-weight="900" fill="' + it.cor + '">' + it.valor + '</text>';
    }
    return wrapQSvg(aria, out);
  }

  // Barra fracionária / grade de blocos (razão e porcentagem)
  function svgBarraFracao(aria, titulo, total, cheios, corCheio, legenda) {
    var bw = 340;
    var step = bw / total;
    var out = '<text x="210" y="28" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>';
    for (var i = 0; i < total; i++) {
      var fill = i < cheios ? corCheio : '#e2e8f0';
      out += '<rect x="' + (40 + i * step) + '" y="46" width="' + (step - 2) + '" height="44" rx="4" fill="' + fill + '" stroke="#ffffff" stroke-width="1.5"/>';
    }
    out += '<text x="210" y="114" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#334155">' + legenda + '</text>';
    return wrapQSvg(aria, out);
  }

  // Barra de porcentagem (0% a 100%)
  function svgBarraPct(aria, titulo, pct, cor, legenda) {
    var fillW = Math.max(0, Math.min(100, pct)) * 3.4;
    var out = '<text x="210" y="28" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="40" y="48" width="340" height="32" rx="8" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.2"/>' +
      '<rect x="40" y="48" width="' + fillW + '" height="32" rx="8" fill="' + cor + '"/>' +
      '<g font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">' +
        '<text x="40" y="96">0%</text><text x="125" y="96">25%</text><text x="210" y="96">50%</text><text x="295" y="96">75%</text><text x="380" y="96">100%</text>' +
      '</g>' +
      '<text x="210" y="118" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="' + cor + '">' + legenda + '</text>';
    return wrapQSvg(aria, out);
  }

  // Segmento de escala cartográfica / planta baixa
  function svgEscala(aria, titulo, medDesenho, medReal, nota) {
    var out = '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="34" y="44" width="140" height="58" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>' +
      '<text x="104" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#1e40af">NO DESENHO</text>' +
      '<text x="104" y="90" text-anchor="middle" font-family="' + MONO + '" font-size="18" font-weight="900" fill="#1d4ed8">' + medDesenho + '</text>' +
      '<line x1="176" y1="73" x2="244" y2="73" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 3"/>' +
      '<polygon points="246,73 236,67 236,79" fill="#64748b"/>' +
      '<rect x="246" y="44" width="140" height="58" rx="9" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>' +
      '<text x="316" y="65" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#065f46">NA REALIDADE</text>' +
      '<text x="316" y="90" text-anchor="middle" font-family="' + MONO + '" font-size="18" font-weight="900" fill="#047857">' + medReal + '</text>' +
      '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#475569">' + nota + '</text>';
    return wrapQSvg(aria, out);
  }

  // Percurso para velocidade / consumo
  function svgPercurso(aria, titulo, orig, dest, dado1, dado2) {
    var out = '<text x="210" y="26" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<line x1="68" y1="72" x2="348" y2="72" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>' +
      '<polygon points="354,72 342,65 342,79" fill="#2563eb"/>' +
      '<circle cx="64" cy="72" r="9" fill="#1d4ed8" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="356" cy="72" r="9" fill="#059669" stroke="#fff" stroke-width="2"/>' +
      '<text x="64" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#1e3a8a">' + orig + '</text>' +
      '<text x="356" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#065f46">' + dest + '</text>' +
      '<rect x="135" y="42" width="150" height="22" rx="11" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>' +
      '<text x="210" y="57" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#1d4ed8">' + dado1 + '</text>' +
      '<rect x="135" y="88" width="150" height="24" rx="11" fill="#fff7ed" stroke="#f59e0b" stroke-width="1.4"/>' +
      '<text x="210" y="104" text-anchor="middle" font-family="' + MONO + '" font-size="12.5" font-weight="900" fill="#b45309">' + dado2 + '</text>';
    return wrapQSvg(aria, out);
  }

  // Igualdade de duas razões (a/b = c/d)
  function svgProporcao(aria, titulo, a, b, c, d, nota) {
    var out = '<text x="210" y="24" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="76" y="34" width="268" height="72" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<text x="148" y="61" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#1d4ed8">' + a + '</text>' +
      '<line x1="120" y1="70" x2="176" y2="70" stroke="#0f172a" stroke-width="2.6"/>' +
      '<text x="148" y="95" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#1d4ed8">' + b + '</text>' +
      '<text x="210" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="26" font-weight="900" fill="#64748b">=</text>' +
      '<text x="272" y="61" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#7c3aed">' + c + '</text>' +
      '<line x1="244" y1="70" x2="300" y2="70" stroke="#0f172a" stroke-width="2.6"/>' +
      '<text x="272" y="95" text-anchor="middle" font-family="' + MONO + '" font-size="22" font-weight="900" fill="#7c3aed">' + d + '</text>' +
      '<text x="210" y="124" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#475569">' + nota + '</text>';
    return wrapQSvg(aria, out);
  }

  // Dois retângulos para proporção/semelhança
  function svgRetangulos(aria, titulo, w1, h1, l1a, l1b, w2, h2, l2a, l2b) {
    var x1 = 44;
    var y1 = Math.round(74 - h1 / 2);
    var x2 = 224;
    var y2 = Math.round(74 - h2 / 2);
    var out = '<text x="210" y="22" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="' + x1 + '" y="' + y1 + '" width="' + w1 + '" height="' + h1 + '" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="' + (x1 + w1 / 2) + '" y="' + (y1 + h1 + 15) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="800" fill="#1e40af">' + l1a + '</text>' +
      '<text x="' + (x1 - 7) + '" y="' + (y1 + h1 / 2 + 4) + '" text-anchor="end" font-family="' + MONO + '" font-size="11" font-weight="800" fill="#1e40af">' + l1b + '</text>' +
      '<rect x="' + x2 + '" y="' + y2 + '" width="' + w2 + '" height="' + h2 + '" rx="4" fill="#dcfce7" stroke="#059669" stroke-width="2.2"/>' +
      '<text x="' + (x2 + w2 / 2) + '" y="' + (y2 + h2 + 15) + '" text-anchor="middle" font-family="' + MONO + '" font-size="11" font-weight="800" fill="#065f46">' + l2a + '</text>' +
      '<text x="' + (x2 + w2 + 7) + '" y="' + (y2 + h2 / 2 + 4) + '" text-anchor="start" font-family="' + MONO + '" font-size="11" font-weight="800" fill="#065f46">' + l2b + '</text>';
    return wrapQSvg(aria, out);
  }

  // Mini tabela horizontal de duas grandezas / sequências
  function svgTabela(aria, titulo, rot1, rot2, cols) {
    var cw = Math.floor(252 / cols.length);
    var out = '<text x="210" y="25" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      '<rect x="36" y="38" width="348" height="74" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<rect x="36" y="38" width="96" height="37" rx="8" fill="#eff6ff"/>' +
      '<rect x="36" y="64" width="96" height="11" fill="#eff6ff"/>' +
      '<rect x="36" y="75" width="96" height="37" rx="8" fill="#f5f3ff"/>' +
      '<rect x="36" y="75" width="96" height="11" fill="#f5f3ff"/>' +
      '<line x1="36" y1="75" x2="384" y2="75" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="132" y1="38" x2="132" y2="112" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<text x="84" y="61" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e40af">' + rot1 + '</text>' +
      '<text x="84" y="98" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#6d28d9">' + rot2 + '</text>';
    for (var i = 0; i < cols.length; i++) {
      var x = 132 + i * cw;
      if (i > 0) out += '<line x1="' + x + '" y1="38" x2="' + x + '" y2="112" stroke="#e2e8f0" stroke-width="1.2"/>';
      out += '<text x="' + (x + cw / 2) + '" y="62" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="800" fill="#0f172a">' + cols[i][0] + '</text>' +
        '<text x="' + (x + cw / 2) + '" y="99" text-anchor="middle" font-family="' + MONO + '" font-size="13.5" font-weight="800" fill="#0f172a">' + cols[i][1] + '</text>';
    }
    return wrapQSvg(aria, out);
  }

  // Gráfico cartesiano (1º quadrante): reta pela origem ou hipérbole
  function svgGrafico(aria, tipo, titulo, xLbl, yLbl, nota) {
    var out = '<text x="278" y="34" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#0f172a">' + titulo + '</text>' +
      // Grid leve
      '<g stroke="#e2e8f0" stroke-width="1">' +
        '<line x1="78" y1="36" x2="210" y2="36"/><line x1="78" y1="62" x2="210" y2="62"/><line x1="78" y1="88" x2="210" y2="88"/>' +
        '<line x1="111" y1="22" x2="111" y2="114"/><line x1="144" y1="22" x2="144" y2="114"/><line x1="177" y1="22" x2="177" y2="114"/>' +
      '</g>' +
      // Eixos
      '<line x1="78" y1="114" x2="220" y2="114" stroke="#0f172a" stroke-width="2.2"/>' +
      '<line x1="78" y1="114" x2="78" y2="18" stroke="#0f172a" stroke-width="2.2"/>' +
      '<text x="224" y="118" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#334155">' + xLbl + '</text>' +
      '<text x="72" y="18" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="#334155">' + yLbl + '</text>' +
      '<text x="71" y="125" text-anchor="end" font-family="' + FONT + '" font-size="10" font-weight="700" fill="#64748b">0</text>';
    if (tipo === 'reta') {
      out += '<line x1="78" y1="114" x2="204" y2="26" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="78" cy="114" r="4" fill="#1d4ed8"/><circle cx="111" cy="91" r="4" fill="#1d4ed8"/><circle cx="144" cy="68" r="4" fill="#1d4ed8"/><circle cx="177" cy="45" r="4" fill="#1d4ed8"/>';
    } else if (tipo === 'hiperbole') {
      out += '<path d="M 90 26 Q 108 82 204 104" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="96" cy="44" r="4" fill="#6d28d9"/><circle cx="118" cy="72" r="4" fill="#6d28d9"/><circle cx="152" cy="91" r="4" fill="#6d28d9"/><circle cx="192" cy="101" r="4" fill="#6d28d9"/>';
    } else {
      // reta que não passa pela origem
      out += '<line x1="78" y1="78" x2="204" y2="28" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="78" cy="78" r="4" fill="#b91c1c"/><circle cx="120" cy="61" r="4" fill="#b91c1c"/><circle cx="162" cy="45" r="4" fill="#b91c1c"/>';
    }
    out += '<rect x="234" y="48" width="166" height="58" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>' +
      '<text x="317" y="74" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#1e293b">' + nota[0] + '</text>' +
      '<text x="317" y="93" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="' + (tipo === 'hiperbole' ? '#6d28d9' : (tipo === 'reta' ? '#1d4ed8' : '#b91c1c')) + '">' + nota[1] + '</text>';
    return wrapQSvg(aria, out);
  }

  var ORIG = 'provisoria_sem_pdf';
  var LBL_REV = 'Provisória s/ PDF • Revisão';
  var LBL_RES = 'Provisória s/ PDF • Resgate';
  var LBL_FEC = 'Provisória s/ PDF';

  // =========================================================================
  // [0] CAP. 14 — MÓDULOS 86 E 87 (OPENER): Razão entre dois números
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-86-87'] = {
    titulo: 'Razão entre dois números',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 86 e 87',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na razão <strong>a / b</strong> (ou <strong>a : b</strong>), qual condição o consequente <strong>b</strong> deve sempre satisfazer?',
        alts: [
          'b deve ser maior do que a.',
          'b deve ser diferente de zero (b ≠ 0).',
          'b deve ser sempre igual a 100.',
          'b deve ser um número ímpar.'
        ],
        correta: 1,
        res: 'Como a razão representa o quociente entre a e b, não existe divisão por zero; por isso, b ≠ 0.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na razão de <strong>7 para 9</strong>, como são chamados, nessa ordem, os termos <strong>7</strong> e <strong>9</strong>?',
        alts: [
          'Antecedente e consequente.',
          'Consequente e antecedente.',
          'Fator e quociente.',
          'Base e expoente.'
        ],
        correta: 0,
        res: 'O primeiro termo (numerador) é o antecedente e o segundo termo (denominador) é o consequente.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Em uma razão, trocar a ordem dos termos (passar de <strong>2/3</strong> para <strong>3/2</strong>):',
        alts: [
          'não altera o significado da comparação.',
          'sempre mantém o mesmo valor decimal.',
          'gera a razão inversa, com outro significado.',
          'transforma a razão em porcentagem.'
        ],
        correta: 2,
        res: 'Na razão a ordem importa: 2/3 ≈ 0,67 é diferente de 3/2 = 1,5 (sua razão inversa).'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'A forma irredutível (simplificada) da razão de <strong>12 para 18</strong> é:',
        svg: svgBarraFracao('Barra com 12 de 18 partes destacadas', 'RAZÃO: 12 PARA 18', 18, 12, '#2563eb', 'Divida antecedente e consequente pelo MDC'),
        alts: ['3/2', '6/12', '4/9', '2/3'],
        correta: 3,
        res: 'Dividindo 12 e 18 por 6 (MDC), obtemos 12 ÷ 6 = 2 e 18 ÷ 6 = 3, ou seja, 2/3.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Como se lê corretamente a razão <strong>5/8</strong>?',
        alts: [
          'Oito está para cinco.',
          'Cinco está para oito.',
          'Cinco mais oito.',
          'Cinco vezes oito.'
        ],
        correta: 1,
        res: 'Uma razão a/b lê-se “a está para b”. Assim, 5/8 lê-se “cinco está para oito”.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um jogador acertou <strong>14 arremessos</strong> em <strong>20 tentativas</strong>. Qual é a razão simplificada entre acertos e tentativas?',
        alts: ['7/10', '10/7', '7/20', '3/10'],
        correta: 0,
        res: 'A razão é 14/20. Simplificando numerador e denominador por 2, encontramos 7/10.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Em uma turma há <strong>18 meninas</strong> e <strong>12 meninos</strong>. Qual razão compara <strong>meninas em relação ao total</strong> da turma?',
        svg: svgCards('Cartões: 18 meninas e 12 meninos', 'COMPOSIÇÃO DA TURMA', [
          { rotulo: 'MENINAS', valor: '18', bg: '#eff6ff', bd: '#93c5fd', cor: '#1d4ed8' },
          { rotulo: 'MENINOS', valor: '12', bg: '#ecfdf5', bd: '#6ee7b7', cor: '#047857' },
          { rotulo: 'TOTAL', valor: '30', bg: '#f5f3ff', bd: '#c4b5fd', cor: '#6d28d9' }
        ]),
        alts: ['18/12 (3/2)', '12/30 (2/5)', '18/30 (3/5)', '12/18 (2/3)'],
        correta: 2,
        res: 'O total é 18 + 12 = 30. Meninas em relação ao total: 18/30 = 3/5.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Qual alternativa apresenta uma razão <strong>equivalente</strong> a <strong>6/8</strong>?',
        alts: ['12/14', '9/12', '8/6', '3/5'],
        correta: 1,
        res: 'Simplificando 6/8 por 2 obtemos 3/4. Multiplicando 3/4 por 3, temos 9/12.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Qual é o valor decimal da razão de <strong>15 para 25</strong>?',
        alts: ['0,4', '0,5', '0,75', '0,6'],
        correta: 3,
        res: 'Simplificando 15/25 por 5 obtemos 3/5 = 0,6.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Se a razão entre dois números positivos é <strong>igual a 1</strong>, podemos concluir que:',
        alts: [
          'os dois números são iguais.',
          'o antecedente é o dobro do consequente.',
          'o consequente é igual a zero.',
          'o antecedente é menor que o consequente.'
        ],
        correta: 0,
        res: 'Se a/b = 1 (com b ≠ 0), então a = b.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Em uma caixa com <strong>42 bolas</strong>, a razão entre bolas azuis e vermelhas é <strong>2 : 5</strong>. Quantas bolas <strong>vermelhas a mais</strong> que azuis há na caixa?',
        alts: ['12 bolas', '15 bolas', '18 bolas', '24 bolas'],
        correta: 2,
        res: 'Há 2 + 5 = 7 partes iguais. Cada parte vale 42 ÷ 7 = 6 bolas. Azuis: 2 × 6 = 12; vermelhas: 5 × 6 = 30. Diferença: 30 − 12 = 18.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'A razão entre os números <strong>x</strong> e <strong>y</strong> é <strong>3/4</strong>. Sabendo que <strong>y = 20</strong>, qual é o valor de <strong>x + y</strong>?',
        alts: ['27', '32', '40', '35'],
        correta: 3,
        res: 'Se y = 20 = 4 × 5, então x = 3 × 5 = 15. Logo, x + y = 15 + 20 = 35.'
      }
    ]
  };

  // =========================================================================
  // [1] CAP. 14 — MÓDULOS 88 E 89: Razão entre grandezas de mesma espécie
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-88-89'] = {
    titulo: 'Razão entre grandezas de mesma espécie',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 88 e 89',
    moduloAnterior: 'Razão entre dois números',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 86 e 87',
      titulo: 'O Essencial: Razão entre Dois Números',
      mapaSvg: svgMapa(
        'Mapa mental: Razão entre dois números',
        'Razão a / b',
        'Comparação por divisão',
        ['1. DEFINIÇÃO', 'Quociente entre a e b', 'b sempre ≠ 0'],
        ['2. TERMOS E ORDEM', 'a = antecedente', 'b = consequente (ordem importa)'],
        ['3. SIMPLIFICAÇÃO', 'Dividir a e b pelo MDC', 'Ex.: 12/18 = 2/3'],
        ['4. LEITURA E FORMAS', '“a está para b”', 'Fração, a:b ou decimal']
      ),
      pontos: [
        'A razão <strong>a/b</strong> compara dois números por divisão e exige <strong>b ≠ 0</strong>.',
        'A <strong>ordem importa</strong>: a razão de 2 para 3 (2/3) é diferente de 3 para 2 (3/2).',
        'Simplificar antecedente e consequente pelo mesmo divisor gera <strong>razões equivalentes</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na razão <strong>a/b</strong>, o termo escrito no denominador recebe o nome de:',
        alts: ['antecedente.', 'consequente.', 'dividendo.', 'constante.'],
        correta: 1,
        res: 'O primeiro termo (numerador) é o antecedente e o segundo (denominador) é o consequente.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual das expressões abaixo <strong>não</strong> pode representar uma razão?',
        alts: ['0/7', '4/9', '1/1', '7/0'],
        correta: 3,
        res: 'Não é possível dividir por zero; portanto, o consequente nunca pode ser 0.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Simplificando a razão <strong>16/24</strong> até a forma irredutível, obtemos:',
        alts: ['2/3', '3/4', '4/8', '3/2'],
        correta: 0,
        res: 'Dividindo 16 e 24 por 8, encontramos 2/3.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'A razão <strong>inversa</strong> de <strong>4/7</strong> é:',
        alts: ['−4/7', '4/11', '7/4', '11/4'],
        correta: 2,
        res: 'A razão inversa é obtida trocando antecedente e consequente: 7/4.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Para comparar <strong>30 cm</strong> e <strong>2 m</strong> por meio de uma razão, qual deve ser o <strong>primeiro passo</strong>?',
        alts: [
          'Somar 30 e 2.',
          'Converter ambas para a mesma unidade.',
          'Multiplicar 30 por 2.',
          'Arredondar 30 para 3.'
        ],
        correta: 1,
        res: 'Grandezas de mesma espécie só podem ser comparadas diretamente quando estão na mesma unidade de medida.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Se em uma caixa há <strong>3 bolas verdes</strong> para cada <strong>5 amarelas</strong>, a razão entre bolas verdes e o <strong>total</strong> é:',
        alts: ['3/5', '5/3', '5/8', '3/8'],
        correta: 3,
        res: 'O total de partes é 3 + 5 = 8; logo, verdes sobre o total corresponde a 3/8.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Qual razão é equivalente a <strong>10/15</strong> e tem consequente igual a <strong>9</strong>?',
        alts: ['6/9', '5/9', '7/9', '4/9'],
        correta: 0,
        res: 'Simplificando 10/15 por 5 temos 2/3. Multiplicando ambos os termos por 3, obtemos 6/9.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Sabendo que <strong>1 m = 100 cm</strong>, a medida real de <strong>4 m</strong> corresponde a quantos centímetros?',
        alts: ['40 cm', '4000 cm', '400 cm', '104 cm'],
        correta: 2,
        res: '4 × 100 = 400 cm.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'A <strong>escala cartográfica</strong> é definida como a razão entre:',
        alts: [
          'a medida real e a medida no desenho.',
          'a soma das medidas e o perímetro.',
          'a medida no desenho e a medida real (mesma unidade).',
          'a área do mapa e o número de cidades.'
        ],
        correta: 2,
        res: 'Escala = medida no desenho ÷ medida real, ambas expressas na mesma unidade.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Quando dividimos duas grandezas de <strong>mesma espécie</strong> na mesma unidade (ex.: cm / cm), o resultado:',
        alts: [
          'é um número puro (sem unidade).',
          'fica em cm².',
          'fica em metros por segundo.',
          'é sempre maior que 1.'
        ],
        correta: 0,
        res: 'As unidades iguais se cancelam na divisão, gerando uma razão adimensional (sem unidade).'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'A escala <strong>1 : 100</strong> em uma planta baixa significa que:',
        alts: [
          '1 m na planta equivale a 1 cm real.',
          '1 cm na planta equivale a 100 cm (1 m) na realidade.',
          'o desenho é 100 vezes maior que a casa.',
          'a planta só pode ter 100 cm de largura.'
        ],
        correta: 1,
        res: 'Em 1 : 100, cada 1 unidade no desenho representa 100 dessas mesmas unidades na realidade.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para calcular a razão entre <strong>40 cm</strong> e <strong>2 m</strong>, por que a conta <strong>40 ÷ 2 = 20</strong> está incorreta?',
        alts: [
          'Porque deveríamos somar 40 + 2.',
          'Porque só se divide números ímpares.',
          'Porque o resultado deveria ficar em m².',
          'Porque as medidas não foram convertidas para a mesma unidade.'
        ],
        correta: 3,
        res: 'Convertendo 2 m = 200 cm, a razão correta é 40/200 = 1/5 (e não 20).'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Em um desenho de escala <strong>1 : 500</strong>, um segmento de <strong>4 cm</strong> representa qual comprimento real?',
        svg: svgEscala('Escala 1:500 com 4 cm no desenho', 'PLANTA EM ESCALA 1 : 500', '4 cm', '?', '1 cm no desenho = 500 cm reais'),
        alts: ['20 m', '200 m', '2 m', '125 m'],
        correta: 0,
        res: '4 × 500 cm = 2 000 cm = 20 m.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma escala de ampliação (como <strong>5 : 1</strong> para desenhar um inseto) ocorre quando:',
        alts: [
          'o desenho é menor que o objeto real.',
          'o desenho tem o mesmo tamanho do objeto real.',
          'o desenho é maior que o objeto real.',
          'as unidades não podem ser convertidas.'
        ],
        correta: 2,
        res: 'Quando o antecedente é maior que o consequente (5 > 1), a representação é ampliada.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma parede real de <strong>12 m</strong> foi representada em uma planta por <strong>3 cm</strong>. Qual é a escala dessa planta?',
        alts: ['1 : 4', '1 : 400', '1 : 40', '1 : 3 600'],
        correta: 1,
        res: '12 m = 1 200 cm. Escala = 3 / 1 200 = 1 / 400, ou seja, 1 : 400.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Qual é a razão simplificada entre <strong>300 g</strong> e <strong>1,5 kg</strong>?',
        alts: ['1/3', '2/5', '3/5', '1/5'],
        correta: 3,
        res: '1,5 kg = 1 500 g. Assim, 300/1 500 = 1/5.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Entre dois mapas da mesma cidade, um na escala <strong>1 : 10 000</strong> e outro em <strong>1 : 100 000</strong>, qual mostra <strong>mais detalhes</strong>?',
        alts: [
          'O mapa 1 : 10 000, pois reduz menos a realidade.',
          'O mapa 1 : 100 000, pois tem um número maior.',
          'Ambos mostram exatamente o mesmo detalhe.',
          'Nenhum deles mostra ruas ou bairros.'
        ],
        correta: 0,
        res: 'Como 1/10 000 > 1/100 000, é uma escala maior: representa a cidade maior e com mais detalhes.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'A razão entre <strong>20 minutos</strong> e <strong>1 hora</strong>, na forma simplificada, é:',
        alts: ['20/1', '1/2', '1/3', '2/3'],
        correta: 2,
        res: '1 hora = 60 minutos. Logo, 20/60 = 1/3.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Em uma planta na escala <strong>1 : 50</strong>, uma sala retangular mede <strong>10 cm por 8 cm</strong>. Qual é a <strong>área real</strong> dessa sala?',
        svg: svgRetangulos('Sala na planta 10 cm por 8 cm', 'PLANTA DA SALA — ESCALA 1 : 50', 110, 80, '10 cm', '8 cm', 76, 56, '5 m?', '4 m?'),
        alts: ['80 m²', '20 m²', '40 m²', '18 m²'],
        correta: 1,
        res: 'Comprimento real: 10 × 50 cm = 500 cm = 5 m. Largura real: 8 × 50 cm = 400 cm = 4 m. Área = 5 × 4 = 20 m².'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Em um mapa de escala <strong>1 : 50 000</strong>, duas cidades distam <strong>8 cm</strong>. Em outro mapa de escala <strong>1 : 25 000</strong>, qual será essa distância?',
        alts: ['4 cm', '8 cm', '12 cm', '16 cm'],
        correta: 3,
        res: 'Distância real: 8 × 50 000 = 400 000 cm. No mapa 1 : 25 000: 400 000 ÷ 25 000 = 16 cm.'
      }
    ]
  };

  // =========================================================================
  // [2] CAP. 14 — MÓDULO 90: Razão entre grandezas de espécies diferentes
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-90'] = {
    titulo: 'Razão entre grandezas de espécies diferentes',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 90',
    moduloAnterior: 'Razão entre grandezas de mesma espécie',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 88 e 89',
      titulo: 'O Essencial: Grandezas de Mesma Espécie e Escalas',
      mapaSvg: svgMapa(
        'Mapa mental: Razão entre grandezas de mesma espécie',
        'Mesma Espécie',
        'Escalas e comparações',
        ['1. UNIDADE IGUAL', 'Converta antes de dividir', 'Ex.: 2 m = 200 cm'],
        ['2. SEM UNIDADE', 'Unidades iguais se cancelam', 'Gera um número puro'],
        ['3. ESCALA', 'Desenho ÷ Realidade', 'Ex.: 1 : 100 (1 cm = 1 m)'],
        ['4. TIPOS DE ESCALA', 'Redução (1 : 500)', 'Ampliação (5 : 1)']
      ),
      pontos: [
        'Antes de dividir grandezas de mesma espécie, coloque ambas na <strong>mesma unidade</strong>.',
        '<strong>Escala = medida no desenho / medida real</strong> (quanto menor o denominador, mais detalhes).',
        'Como as unidades são iguais, a razão final <strong>não carrega unidade</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na fórmula da escala cartográfica, o numerador sempre corresponde à medida:',
        alts: ['real do terreno.', 'no desenho ou mapa.', 'da área em km².', 'da população local.'],
        correta: 1,
        res: 'Escala é a razão entre a medida no desenho (numerador) e a medida real (denominador).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Por que a escala <strong>1 : 200</strong> não traz nenhuma unidade escrita?',
        alts: [
          'Porque só vale para quilômetros.',
          'Porque é uma porcentagem disfarçada.',
          'Porque ambas as medidas foram divididas na mesma unidade.',
          'Porque o numerador é 1.'
        ],
        correta: 2,
        res: 'Ao dividir medidas de mesma unidade, as unidades se cancelam e a escala fica adimensional.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Em uma escala <strong>1 : 1 000</strong>, <strong>3 cm</strong> no mapa representam quantos metros reais?',
        alts: ['30 m', '3 m', '300 m', '1 000 m'],
        correta: 0,
        res: '3 × 1 000 cm = 3 000 cm = 30 m.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Quando dividimos <strong>distância (km)</strong> por <strong>tempo (h)</strong>, obtemos uma razão com qual característica?',
        alts: [
          'Não possui unidade.',
          'Fica apenas em horas.',
          'Fica apenas em quilômetros.',
          'Carrega uma unidade composta: km/h.'
        ],
        correta: 3,
        res: 'Ao dividir grandezas de espécies diferentes, a unidade final preserva as duas grandezas (km/h).'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Qual grandeza é expressa normalmente em <strong>hab/km²</strong>?',
        alts: ['Velocidade média.', 'Densidade demográfica.', 'Consumo de combustível.', 'Escala cartográfica.'],
        correta: 1,
        res: 'Densidade demográfica = número de habitantes ÷ área (em hab/km²).'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'A razão simplificada entre <strong>25 cm</strong> e <strong>1 m</strong> é:',
        alts: ['1/2', '2/5', '1/5', '1/4'],
        correta: 3,
        res: '1 m = 100 cm; 25/100 = 1/4.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Uma escala <strong>2 : 1</strong> em um projeto técnico indica uma:',
        alts: ['ampliação (dobro do tamanho real).', 'redução pela metade.', 'imagem em tamanho real.', 'escala inválida.'],
        correta: 0,
        res: 'Como 2 > 1, cada medida no desenho tem o dobro da medida real.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Se <strong>150 km</strong> são percorridos em <strong>2 horas</strong>, quantos quilômetros são percorridos em <strong>1 hora</strong> nesse ritmo?',
        alts: ['65 km', '70 km', '75 km', '80 km'],
        correta: 2,
        res: '150 ÷ 2 = 75 km por hora.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'A <strong>velocidade média</strong> de um móvel é a razão entre:',
        alts: [
          'o tempo gasto e a distância.',
          'a distância percorrida e o tempo gasto.',
          'o combustível gasto e o tempo.',
          'o número de paradas e a distância.'
        ],
        correta: 1,
        res: 'v = distância ÷ tempo.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'O <strong>consumo médio</strong> de um carro em <strong>km/L</strong> indica:',
        alts: [
          'quantos litros são gastos por quilômetro.',
          'quantos quilômetros o carro anda por litro de combustível.',
          'o preço de cada litro de gasolina.',
          'a velocidade máxima do veículo.'
        ],
        correta: 1,
        res: 'km/L = distância (km) ÷ combustível consumido (L).'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Diferentemente das escalas, a razão entre grandezas de <strong>espécies diferentes</strong>:',
        alts: [
          'é sempre um número puro sem unidade.',
          'exige converter km em horas.',
          'mantém uma unidade composta (ex.: km/h, hab/km²).',
          'só pode ser escrita como porcentagem.'
        ],
        correta: 2,
        res: 'Como as unidades são diferentes, não se cancelam e formam uma unidade composta.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um ônibus percorreu <strong>180 km</strong> em <strong>3 horas</strong>. Qual foi sua velocidade média?',
        svg: svgPercurso('Percurso de 180 km em 3 horas', 'VIAGEM DE ÔNIBUS', 'A', 'B', '180 km', '3 horas'),
        alts: ['60 km/h', '50 km/h', '70 km/h', '90 km/h'],
        correta: 0,
        res: 'v = 180 ÷ 3 = 60 km/h.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um município tem <strong>40 000 habitantes</strong> em uma área de <strong>80 km²</strong>. Qual é sua densidade demográfica?',
        alts: ['400 hab/km²', '800 hab/km²', '50 hab/km²', '500 hab/km²'],
        correta: 3,
        res: 'd = 40 000 ÷ 80 = 500 hab/km².'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'O que significa dizer que um município tem densidade demográfica de <strong>500 hab/km²</strong>?',
        alts: [
          'O município tem exatamente 500 habitantes no total.',
          'A área do município é de 500 km².',
          'Há, em média, 500 habitantes para cada 1 km² de área.',
          'Os habitantes moram todos no mesmo quilômetro quadrado.'
        ],
        correta: 2,
        res: 'Densidade demográfica expressa a média de habitantes por quilômetro quadrado (População ÷ Área).'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Entre dois automóveis, o Carro X faz <strong>14 km/L</strong> e o Carro Y faz <strong>10 km/L</strong>. Qual é mais econômico?',
        alts: [
          'Carro X, pois percorre mais quilômetros com 1 litro.',
          'Carro Y, pois o número é menor.',
          'Ambos têm o mesmo consumo.',
          'Depende apenas da cor do veículo.'
        ],
        correta: 0,
        res: 'Quanto maior o valor em km/L, mais distância é percorrida com cada litro.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um atleta corre <strong>100 m</strong> em <strong>20 segundos</strong>. Sua velocidade média é:',
        alts: ['4 m/s', '6 m/s', '20 m/s', '5 m/s'],
        correta: 3,
        res: 'v = 100 m ÷ 20 s = 5 m/s.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma cidade A tem <strong>mais habitantes</strong> que uma cidade B. Podemos garantir que A tem maior densidade demográfica?',
        alts: [
          'Sim, sempre.',
          'Não, pois a densidade também depende da área de cada cidade.',
          'Sim, se A for capital.',
          'Não, pois densidade não usa população.'
        ],
        correta: 1,
        res: 'Uma cidade muito populosa pode ter baixa densidade se sua área territorial for enorme.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um carro percorre <strong>280 km</strong> com <strong>20 L</strong> de etanol. Quantos quilômetros percorreria com <strong>5 L</strong> no mesmo ritmo?',
        alts: ['60 km', '65 km', '70 km', '75 km'],
        correta: 2,
        res: 'Consumo: 280 ÷ 20 = 14 km/L. Em 5 L: 5 × 14 = 70 km.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um trem viajou <strong>135 km</strong> em <strong>1 h 30 min</strong> (ou seja, 1,5 h). Qual foi sua velocidade média em km/h?',
        svg: svgPercurso('Trem: 135 km em 1 h 30 min', 'PERCURSO DO TREM', 'Estação 1', 'Estação 2', '135 km', '1 h 30 min'),
        alts: ['80 km/h', '85 km/h', '95 km/h', '90 km/h'],
        correta: 3,
        res: '1 h 30 min = 1,5 h. Logo, v = 135 ÷ 1,5 = 90 km/h.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'A Região A tem <strong>60 000 hab</strong> em <strong>120 km²</strong>; a Região B tem <strong>48 000 hab</strong> em <strong>80 km²</strong>. Qual é a diferença entre as densidades demográficas?',
        alts: ['100 hab/km² (B maior)', '100 hab/km² (A maior)', '120 hab/km² (B maior)', '50 hab/km² (A maior)'],
        correta: 0,
        res: 'd(A) = 60 000 ÷ 120 = 500 hab/km². d(B) = 48 000 ÷ 80 = 600 hab/km². Diferença: 100 hab/km² com B maior.'
      }
    ]
  };

  // =========================================================================
  // [3] CAP. 14 — MÓDULOS 91 E 92: Razão na forma percentual
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-91-92'] = {
    titulo: 'Razão na forma percentual',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 91 e 92',
    moduloAnterior: 'Razão entre grandezas de espécies diferentes',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 90',
      titulo: 'O Essencial: Espécies Diferentes',
      mapaSvg: svgMapa(
        'Mapa mental: Razão entre grandezas de espécies diferentes',
        'Espécies Diferentes',
        'Taxas com unidade',
        ['1. VELOCIDADE MÉDIA', 'v = Distância ÷ Tempo', 'Ex.: km/h ou m/s'],
        ['2. DENSIDADE', 'd = População ÷ Área', 'Ex.: hab/km²'],
        ['3. CONSUMO MÉDIO', 'Distância ÷ Volume', 'Ex.: km/L (maior = melhor)'],
        ['4. UNIDADE COMPOSTA', 'Não se cancela na divisão', 'Une numerador e denominador']
      ),
      pontos: [
        'Dividir grandezas diferentes gera uma <strong>unidade composta</strong> (km/h, hab/km², km/L).',
        'Na <strong>velocidade média</strong>, converta o tempo para horas quando quiser a resposta em km/h.',
        'Densidade demográfica depende da <strong>população e da área</strong> juntas.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual fórmula define a <strong>densidade demográfica</strong> de uma região?',
        alts: ['Área ÷ População', 'População ÷ Área', 'População × Área', 'População − Área'],
        correta: 1,
        res: 'A densidade demográfica indica quantos habitantes vivem, em média, por km²: População ÷ Área.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'A unidade <strong>km/L</strong> é mais usada para expressar:',
        alts: ['consumo médio de combustível.', 'velocidade de um atleta.', 'densidade de um bairro.', 'escala de um mapa.'],
        correta: 0,
        res: 'km/L mede quantos quilômetros o veículo percorre por litro.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Um ciclista percorre <strong>60 km</strong> em <strong>3 horas</strong>. Sua velocidade média é:',
        alts: ['15 km/h', '18 km/h', '25 km/h', '20 km/h'],
        correta: 3,
        res: 'v = 60 ÷ 3 = 20 km/h.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Uma <strong>porcentagem (p%)</strong> é uma razão especial cujo denominador é sempre:',
        alts: ['10.', '1 000.', '100.', '1.'],
        correta: 2,
        res: '“Por cento” significa “por cem”: p% = p/100.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Na forma fracionária, <strong>50%</strong> equivale a qual fração irredutível?',
        alts: ['1/4', '1/5', '1/2', '3/4'],
        correta: 2,
        res: '50% = 50/100 = 1/2 (a metade).'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Se um carro faz <strong>16 km/L</strong> e outro faz <strong>12 km/L</strong>, qual consome <strong>menos</strong> combustível na mesma viagem?',
        alts: [
          'O de 12 km/L.',
          'O de 16 km/L.',
          'Ambos consomem igual.',
          'Não é possível comparar.'
        ],
        correta: 1,
        res: 'Quem percorre mais km por litro precisa de menos litros para a mesma distância.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Uma vila com <strong>1 500 habitantes</strong> ocupa <strong>5 km²</strong>. Sua densidade demográfica é:',
        alts: ['150 hab/km²', '200 hab/km²', '250 hab/km²', '300 hab/km²'],
        correta: 3,
        res: '1 500 ÷ 5 = 300 hab/km².'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Por que <strong>100%</strong> representa um inteiro completo?',
        alts: ['Porque 100/100 = 1.', 'Porque 100 é par.', 'Porque 100 × 100 = 10 000.', 'Porque toda fração é menor que 100.'],
        correta: 0,
        res: '100% = 100/100 = 1 unidade inteira (todo o conjunto).'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual representação é equivalente à razão <strong>3/4</strong>?',
        svg: svgBarraPct('Barra mostrando 75% preenchido', '3/4 EM PORCENTAGEM', 75, '#2563eb', '3 ÷ 4 = 0,75 = ?'),
        alts: ['0,34 e 34%', '0,75 e 75%', '0,43 e 43%', '0,25 e 25%'],
        correta: 1,
        res: '3/4 = 75/100 = 0,75 = 75%.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para converter um número <strong>decimal</strong> em porcentagem, basta:',
        alts: [
          'dividir por 100.',
          'multiplicar por 10.',
          'multiplicar por 100 e colocar o símbolo %.',
          'somar 100 ao número.'
        ],
        correta: 2,
        res: 'Ao multiplicar por 100 (deslocar a vírgula duas casas à direita), encontramos a taxa percentual.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'A fração <strong>1/5</strong> corresponde a qual porcentagem?',
        alts: ['20%', '5%', '25%', '15%'],
        correta: 0,
        res: '1/5 = 20/100 = 20%.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'O número decimal <strong>0,08</strong> na forma percentual é:',
        alts: ['80%', '0,8%', '800%', '8%'],
        correta: 3,
        res: '0,08 × 100 = 8%.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um estudante escreveu que <strong>0,5 = 5%</strong>. Qual é o erro nessa igualdade?',
        alts: [
          '0,5 deveria ser dividido por 100.',
          '0,5 × 100 = 50%, pois 5% equivale a 0,05.',
          'Números decimais não podem virar porcentagem.',
          'Não há erro: 0,5 é realmente 5%.'
        ],
        correta: 1,
        res: 'Multiplicando 0,5 por 100 obtemos 50%. Já 5% = 5/100 = 0,05.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'O que significa uma porcentagem <strong>maior que 100%</strong>, como <strong>120%</strong>?',
        alts: [
          'Um erro de cálculo.',
          'A metade do total.',
          'Um valor maior que o inteiro (ex.: 1,2).',
          'Sempre um desconto.'
        ],
        correta: 2,
        res: '120% = 120/100 = 1,2, representando mais de 1 inteiro.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'A razão <strong>7/20</strong> escrita na forma percentual equivale a:',
        alts: ['35%', '7%', '28%', '70%'],
        correta: 0,
        res: 'Multiplicando numerador e denominador por 5: 7/20 = 35/100 = 35%.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'A razão <strong>9/25</strong> na forma percentual é:',
        alts: ['9%', '25%', '45%', '36%'],
        correta: 3,
        res: 'Multiplicando por 4: 9/25 = 36/100 = 36%.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Na tabela abaixo, qual número representa a <strong>menor</strong> porcentagem?',
        svg: svgCards('Cartões: 3/5, 0,58, 14/25 e 55%', 'COMPARE AS REPRESENTAÇÕES', [
          { rotulo: 'A', valor: '3/5', bg: '#eff6ff', bd: '#93c5fd', cor: '#1d4ed8', fs: 18 },
          { rotulo: 'B', valor: '0,58', bg: '#f5f3ff', bd: '#c4b5fd', cor: '#6d28d9', fs: 18 },
          { rotulo: 'C', valor: '14/25', bg: '#ecfdf5', bd: '#6ee7b7', cor: '#047857', fs: 17 },
          { rotulo: 'D', valor: '55%', bg: '#fffbeb', bd: '#fcd34d', cor: '#b45309', fs: 18 }
        ]),
        alts: ['3/5', '0,58', '55%', '14/25'],
        correta: 2,
        res: 'Convertendo tudo para %: 3/5 = 60%, 0,58 = 58%, 14/25 = 56% e 55%. A menor é 55%.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Qual é a forma decimal correspondente a <strong>37,5%</strong>?',
        alts: ['0,375', '3,75', '0,0375', '37,5'],
        correta: 0,
        res: '37,5% = 37,5 ÷ 100 = 0,375.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um estudante acertou <strong>18 questões</strong> de uma prova com <strong>40 questões</strong>. Qual foi seu percentual de acertos?',
        alts: ['40%', '48%', '52%', '45%'],
        correta: 3,
        res: '18/40 = 9/20 = 45/100 = 45%.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'A fração <strong>5/8</strong> corresponde a qual porcentagem exata?',
        alts: ['60%', '62,5%', '65%', '58%'],
        correta: 1,
        res: '5 ÷ 8 = 0,625. Multiplicando por 100, obtemos 62,5%.'
      }
    ]
  };

  // =========================================================================
  // [4] CAP. 14 — MÓDULOS 93 E 94: Cálculo de porcentagem
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-93-94'] = {
    titulo: 'Cálculo de porcentagem',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 93 e 94',
    moduloAnterior: 'Razão na forma percentual',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 91 e 92',
      titulo: 'O Essencial: Razão na Forma Percentual',
      mapaSvg: svgMapa(
        'Mapa mental: Razão na forma percentual',
        'Porcentagem',
        'Razão de base 100',
        ['1. DEFINIÇÃO', 'p% = p / 100', 'Ex.: 25% = 25/100'],
        ['2. FRAÇÃO ↔ %', 'Escreva com base 100', 'Ex.: 3/4 = 75/100 = 75%'],
        ['3. DECIMAL ↔ %', '×100 para virar %', 'Ex.: 0,08 = 8%'],
        ['4. EQUIVALÊNCIAS-CHAVE', '1/2 = 50% • 1/4 = 25%', '1/5 = 20% • 1 = 100%']
      ),
      pontos: [
        'Toda porcentagem <strong>p%</strong> é uma fração de denominador 100: <strong>p/100</strong>.',
        'De <strong>decimal para %</strong>: multiplique por 100. De <strong>% para decimal</strong>: divida por 100.',
        'Memorizar <strong>1/2 = 50%</strong>, <strong>1/4 = 25%</strong> e <strong>1/5 = 20%</strong> acelera o cálculo mental.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual fração irredutível equivale a <strong>75%</strong>?',
        alts: ['1/4', '3/4', '3/5', '7/10'],
        correta: 1,
        res: '75% = 75/100 = 3/4.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na forma decimal, <strong>45%</strong> é escrito como:',
        alts: ['4,5', '0,045', '450', '0,45'],
        correta: 3,
        res: '45 ÷ 100 = 0,45.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'A fração <strong>2/5</strong> corresponde a:',
        alts: ['40%', '20%', '25%', '50%'],
        correta: 0,
        res: '2/5 = 40/100 = 40%.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Qual atalho mental calcula rapidamente <strong>10%</strong> de qualquer valor?',
        alts: ['Dividir por 2.', 'Multiplicar por 10.', 'Dividir por 10.', 'Dividir por 4.'],
        correta: 2,
        res: '10% = 10/100 = 1/10, portanto basta dividir o valor por 10.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Um desconto de <strong>20%</strong> significa que você pagará qual porcentagem do preço original?',
        alts: ['20%', '80%', '120%', '100%'],
        correta: 1,
        res: '100% − 20% = 80% do valor original.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Qual é o <strong>fator multiplicativo</strong> associado a um aumento de <strong>15%</strong>?',
        alts: ['0,15', '0,85', '15', '1,15'],
        correta: 3,
        res: '100% + 15% = 115% = 1,15.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'A razão <strong>13/50</strong> escrita como porcentagem é:',
        alts: ['26%', '13%', '39%', '65%'],
        correta: 0,
        res: 'Multiplicando por 2: 13/50 = 26/100 = 26%.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Calcular <strong>25%</strong> de um valor equivale a:',
        alts: ['multiplicar por 4.', 'dividir por 2.', 'dividir por 4.', 'dividir por 25.'],
        correta: 2,
        res: '25% = 1/4, portanto basta dividir o valor por 4.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual atalho mental calcula diretamente <strong>50%</strong> de qualquer valor?',
        alts: ['Dividir o valor por 2.', 'Dividir o valor por 5.', 'Multiplicar o valor por 5.', 'Dividir o valor por 50.'],
        correta: 0,
        res: '50% = 50/100 = 1/2, ou seja, exatamente a metade do valor.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Quanto é <strong>25% de 160</strong>?',
        svg: svgBarraPct('Barra mostrando 25% de 160', 'CALCULE 25% DE 160', 25, '#059669', '25% = 1/4 do total (160)'),
        alts: ['25', '80', '40', '20'],
        correta: 2,
        res: '25% = ÷4, então 160 ÷ 4 = 40.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para calcular o novo preço após um <strong>desconto de 15%</strong>, multiplicamos o preço original por:',
        alts: ['0,85', '0,15', '1,15', '15'],
        correta: 0,
        res: '100% − 15% = 85% = 0,85.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual expressão calcula corretamente <strong>p% de um valor V</strong>?',
        alts: ['(p ÷ V) · 100', 'p · V', 'V ÷ (p · 100)', '(p / 100) · V'],
        correta: 3,
        res: 'Por definição, p% de V = (p/100) · V.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Quanto é <strong>20% de 150</strong>?',
        alts: ['20', '30', '25', '15'],
        correta: 1,
        res: '10% de 150 é 15; logo, 20% é o dobro: 30.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um preço foi multiplicado por <strong>1,20</strong>. Isso significa que ele sofreu um:',
        alts: ['desconto de 20%.', 'aumento de 120%.', 'aumento de 20%.', 'desconto de 80%.'],
        correta: 2,
        res: '1,20 = 1,00 + 0,20 = 100% + 20%, ou seja, aumento de 20%.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um tênis de <strong>R$ 200,00</strong> está com <strong>15% de desconto</strong>. Qual é o valor final a pagar?',
        alts: ['R$ 170,00', 'R$ 185,00', 'R$ 160,00', 'R$ 175,00'],
        correta: 0,
        res: '15% de 200 = 30. Preço final = 200 − 30 = R$ 170,00 (ou 200 × 0,85 = 170).'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma mensalidade de <strong>R$ 150,00</strong> recebeu <strong>aumento de 20%</strong>. Qual é o novo valor?',
        alts: ['R$ 170,00', 'R$ 165,00', 'R$ 190,00', 'R$ 180,00'],
        correta: 3,
        res: '20% de 150 = 30. Novo valor = 150 + 30 = R$ 180,00 (ou 150 × 1,20 = 180).'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'De <strong>120 alunos</strong> de uma escola, <strong>30 alunos</strong> praticam xadrez. Qual taxa percentual eles representam?',
        svg: svgBarraPct('Barra representando 30 de 120 alunos', 'TAXA PERCENTUAL: 30 EM 120', 25, '#7c3aed', '30 ÷ 120 = ?'),
        alts: ['20%', '25%', '30%', '40%'],
        correta: 1,
        res: '30/120 = 1/4 = 0,25 = 25%.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Aplicar um aumento de <strong>10%</strong> e depois um desconto de <strong>10%</strong> deixa o preço:',
        alts: [
          'exatamente igual ao inicial.',
          'maior que o inicial.',
          'menor que o inicial.',
          'igual a zero.'
        ],
        correta: 2,
        res: 'O desconto de 10% incide sobre um valor maior: 1,10 × 0,90 = 0,99 (1% abaixo do inicial).'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Uma camisa custa <strong>R$ 120,00</strong>. Sofre aumento de <strong>10%</strong> e, em seguida, desconto de <strong>10%</strong>. Qual é o preço final?',
        alts: ['R$ 120,00', 'R$ 118,80', 'R$ 119,00', 'R$ 121,20'],
        correta: 1,
        res: 'Após +10%: 120 × 1,10 = R$ 132,00. Após −10%: 132 × 0,90 = R$ 118,80.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Sabe-se que <strong>24% de um número</strong> é igual a <strong>48</strong>. Que número é esse?',
        alts: ['120', '150', '240', '200'],
        correta: 3,
        res: 'Se 24% = 48, então 1% = 48 ÷ 24 = 2. Logo, 100% = 2 × 100 = 200.'
      }
    ]
  };

  // =========================================================================
  // [5] CAP. 14 — MÓDULO 95: Exercícios sobre razão
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-95'] = {
    titulo: 'Exercícios sobre razão',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 95',
    moduloAnterior: 'Cálculo de porcentagem',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 93 e 94',
      titulo: 'O Essencial: Cálculo de Porcentagem',
      mapaSvg: svgMapa(
        'Mapa mental: Cálculo de porcentagem',
        'Cálculo de %',
        'Partes, fatores e taxas',
        ['1. p% DE UM VALOR', 'p% de V = (p/100) · V', 'Ex.: 15% de 200 = 30'],
        ['2. ATALHOS MENTAIS', '10% = ÷10 • 25% = ÷4', '50% = ÷2 • 1% = ÷100'],
        ['3. FATOR MULTIPLICATIVO', 'Aumento p%: ×(1 + p/100)', 'Desconto p%: ×(1 − p/100)'],
        ['4. TAXA PERCENTUAL', 'Parte ÷ Total × 100', 'Ex.: 30/120 = 25%']
      ),
      pontos: [
        'Use atalhos rápidos: <strong>10% = ÷10</strong>, <strong>25% = ÷4</strong> e <strong>50% = ÷2</strong>.',
        'Aumento de 20% multiplica por <strong>1,20</strong>; desconto de 15% multiplica por <strong>0,85</strong>.',
        'Aumentos e descontos sucessivos <strong>não se somam</strong>: multiplique os fatores.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual fator multiplicativo representa um <strong>desconto de 25%</strong>?',
        alts: ['0,25', '1,25', '0,75', '0,85'],
        correta: 2,
        res: '100% − 25% = 75% = 0,75.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Quanto é <strong>50% de 86</strong>?',
        alts: ['43', '42', '44', '40'],
        correta: 0,
        res: '50% = metade: 86 ÷ 2 = 43.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Quanto é <strong>10% de 350</strong>?',
        alts: ['3,5', '35', '70', '350'],
        correta: 1,
        res: '350 ÷ 10 = 35.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Em uma consolidação de problemas de razão, qual cuidado vem <strong>antes</strong> de dividir duas medidas de mesma espécie?',
        alts: [
          'Multiplicar por 100.',
          'Somar os denominadores.',
          'Ignorar a ordem dos dados.',
          'Verificar se estão na mesma unidade.'
        ],
        correta: 3,
        res: 'Escalas e razões de mesma espécie exigem medidas na mesma unidade.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Qual das razões abaixo gera uma <strong>unidade composta</strong>?',
        alts: ['Distância ÷ Tempo', 'Comprimento ÷ Largura', 'Desenho ÷ Realidade', 'Acertos ÷ Total'],
        correta: 0,
        res: 'Distância (km) e tempo (h) são grandezas de espécies diferentes: km/h.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Se <strong>30%</strong> de um valor equivalem a <strong>18</strong>, como encontrar <strong>100%</strong> mentalmente?',
        alts: [
          'Somar 70 ao 18.',
          'Multiplicar 18 por 3.',
          'Achar 10% (18 ÷ 3 = 6) e multiplicar por 10 (= 60).',
          'Dividir 30 por 18.'
        ],
        correta: 2,
        res: '10% = 6, logo 100% = 6 × 10 = 60.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Um produto de <strong>R$ 80,00</strong> teve desconto de <strong>10%</strong>. Ele passou a custar:',
        alts: ['R$ 70,00', 'R$ 72,00', 'R$ 76,00', 'R$ 74,00'],
        correta: 1,
        res: '10% de 80 = 8; 80 − 8 = R$ 72,00.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Qual trio representa a <strong>mesma</strong> razão em formas diferentes?',
        alts: ['1/4 = 0,4 = 40%', '3/5 = 0,35 = 35%', '1/2 = 0,2 = 20%', '2/5 = 0,4 = 40%'],
        correta: 3,
        res: '2 ÷ 5 = 0,4 = 40%.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na razão de <strong>9 para 12</strong>, a forma irredutível é:',
        alts: ['3/4', '4/3', '1/3', '9/21'],
        correta: 0,
        res: 'Dividindo 9 e 12 por 3, obtemos 3/4.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Em qual situação o resultado <strong>não</strong> possui unidade de medida?',
        alts: [
          'Velocidade média.',
          'Escala cartográfica.',
          'Densidade demográfica.',
          'Consumo médio.'
        ],
        correta: 1,
        res: 'A escala compara duas medidas de comprimento na mesma unidade, gerando um número puro.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um mapa tem escala <strong>1 : 200 000</strong>. A distância de <strong>5 cm</strong> no mapa equivale a quantos quilômetros reais?',
        alts: ['1 km', '5 km', '100 km', '10 km'],
        correta: 3,
        res: '5 × 200 000 cm = 1 000 000 cm = 10 000 m = 10 km.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um carro percorreu <strong>240 km</strong> em <strong>4 horas</strong>. Qual foi a velocidade média?',
        alts: ['50 km/h', '70 km/h', '60 km/h', '80 km/h'],
        correta: 2,
        res: '240 ÷ 4 = 60 km/h.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual é a relação entre a razão <strong>a/b</strong> e a constante <strong>k</strong>?',
        alts: [
          'k = a ÷ b indica quantas vezes a contém b.',
          'k = a + b é sempre a soma.',
          'k só existe se b = 0.',
          'k é sempre igual a 100.'
        ],
        correta: 0,
        res: 'A constante de razão k = a/b expressa o quociente (taxa) entre os dois termos.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para comparar com justiça o desempenho de dois atletas que disputaram <strong>números diferentes de jogos</strong>, o ideal é usar:',
        alts: [
          'apenas a soma de vitórias.',
          'a diferença entre jogos e derrotas.',
          'o número de empates.',
          'a razão (ou porcentagem) de vitórias sobre o total de jogos.'
        ],
        correta: 3,
        res: 'Razões e porcentagens permitem comparar desempenhos em totais diferentes na mesma base.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Qual é a razão simplificada entre <strong>600 m</strong> e <strong>1,5 km</strong>?',
        alts: ['1/3', '2/5', '3/5', '2/3'],
        correta: 1,
        res: '1,5 km = 1 500 m. Razão: 600/1 500 = 6/15 = 2/5.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Dois times tiveram: Time X (<strong>12 vitórias em 20 jogos</strong>) e Time Y (<strong>15 vitórias em 25 jogos</strong>). Quem teve melhor aproveitamento?',
        svg: svgCards('Aproveitamento: Time X 12/20 e Time Y 15/25', 'COMPARE AS RAZÕES DE VITÓRIAS', [
          { rotulo: 'TIME X', valor: '12/20', bg: '#eff6ff', bd: '#93c5fd', cor: '#1d4ed8' },
          { rotulo: 'TIME Y', valor: '15/25', bg: '#ecfdf5', bd: '#6ee7b7', cor: '#047857' }
        ]),
        alts: [
          'Time X (65% contra 60%).',
          'Time Y (65% contra 60%).',
          'Os dois tiveram exatamente o mesmo aproveitamento (60%).',
          'Time X (12 é menor que 15).'
        ],
        correta: 2,
        res: '12/20 = 3/5 = 60% e 15/25 = 3/5 = 60%. Os aproveitamentos são iguais.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma cidade com <strong>120 000 habitantes</strong> e área de <strong>400 km²</strong> tem densidade demográfica igual a:',
        alts: ['250 hab/km²', '400 hab/km²', '300 hab/km²', '350 hab/km²'],
        correta: 2,
        res: '120 000 ÷ 400 = 300 hab/km².'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um livro teve o preço reduzido de <strong>R$ 50,00</strong> para <strong>R$ 40,00</strong>. A razão do desconto em relação ao preço inicial foi de:',
        alts: ['10%', '15%', '25%', '20%'],
        correta: 3,
        res: 'Desconto = R$ 10,00. Razão: 10/50 = 1/5 = 20%.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um veículo consome <strong>12 km/L</strong>. Para uma viagem de <strong>420 km</strong> com combustível a <strong>R$ 6,00/L</strong>, quanto será gasto?',
        alts: ['R$ 180,00', 'R$ 210,00', 'R$ 240,00', 'R$ 200,00'],
        correta: 1,
        res: 'Litros necessários: 420 ÷ 12 = 35 L. Custo: 35 × 6 = R$ 210,00.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Em uma mistura de suco e água na razão <strong>2 : 3</strong>, há <strong>1,5 L</strong> no total. Se forem adicionados mais <strong>0,5 L de água</strong>, qual será o novo percentual de suco?',
        alts: ['30%', '40%', '35%', '25%'],
        correta: 0,
        res: 'Inicial: 2+3=5 partes; cada parte = 0,3 L. Suco = 0,6 L e água = 0,9 L. Novo total = 2,0 L. Suco = 0,6/2,0 = 0,3 = 30%.'
      }
    ]
  };

  // =========================================================================
  // [6] CAP. 15 — MÓDULOS 96 E 97 (OPENER): Proporção
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-96-97'] = {
    titulo: 'Proporção',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 96 e 97',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma <strong>proporção</strong> é definida matematicamente como:',
        alts: [
          'a soma de duas frações quaisquer.',
          'a igualdade entre duas razões.',
          'a diferença entre dois números inteiros.',
          'o produto de dois denominadores.'
        ],
        correta: 1,
        res: 'Proporção é a igualdade entre duas razões: a/b = c/d (com b ≠ 0 e d ≠ 0).'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na proporção <strong>a/b = c/d</strong>, o que afirma a <strong>Propriedade Fundamental</strong>?',
        svg: svgProporcao('Proporção a/b = c/d', 'PROPRIEDADE FUNDAMENTAL', 'a', 'b', 'c', 'd', 'Extremos: a e d  •  Meios: b e c'),
        alts: [
          'O produto dos extremos é igual ao produto dos meios (a · d = b · c).',
          'A soma dos numeradores é igual à soma dos denominadores.',
          'a sempre deve ser igual a c.',
          'a · b = c · d.'
        ],
        correta: 0,
        res: 'Em toda proporção a/b = c/d, vale a · d = b · c (multiplicação cruzada).'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na proporção <strong>2/5 = 6/15</strong>, os termos chamados de <strong>extremos</strong> são:',
        alts: ['5 e 6.', '2 e 6.', '2 e 15.', '5 e 15.'],
        correta: 2,
        res: 'Na leitura “2 está para 5 assim como 6 está para 15”, os extremos são 2 e 15 (primeiro e último).'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual par de razões forma uma <strong>proporção verdadeira</strong>?',
        alts: ['2/3 e 4/9', '3/4 e 6/10', '5/6 e 10/18', '2/5 e 6/15'],
        correta: 3,
        res: '2 × 15 = 30 e 5 × 6 = 30. Os produtos cruzados são iguais.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na proporção <strong>3/4 = x/20</strong>, o valor de <strong>x</strong> é:',
        alts: ['15', '12', '16', '18'],
        correta: 0,
        res: '4 · x = 3 · 20 ⇒ 4x = 60 ⇒ x = 15.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Como lemos corretamente a proporção <strong>3/5 = 9/15</strong>?',
        alts: [
          'Três mais cinco é igual a nove mais quinze.',
          'Três está para nove assim como cinco está para quinze, mas sempre somando.',
          'Três está para cinco assim como nove está para quinze.',
          'Cinco dividido por três é igual a nove dividido por quinze.'
        ],
        correta: 2,
        res: 'Uma proporção a/b = c/d lê-se “a está para b assim como c está para d”.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Determine o valor de <strong>x</strong> na proporção <strong>5/x = 10/18</strong>.',
        alts: ['9', '8', '10', '12'],
        correta: 0,
        res: '10 · x = 5 · 18 ⇒ 10x = 90 ⇒ x = 9.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Na proporção <strong>x/6 = 14/21</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['3', '5', '6', '4'],
        correta: 3,
        res: 'Simplificando 14/21 por 7 temos 2/3. Assim, x/6 = 2/3 ⇒ x = 4.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Se <strong>a/b = c/d</strong> é uma proporção, qual das trocas abaixo <strong>continua</strong> sendo verdadeira?',
        alts: ['a/b = d/c', 'a/c = b/d', 'a·b = c·d', 'a + b = c + d'],
        correta: 1,
        res: 'Trocando os meios de lugar (a/c = b/d), o produto cruzado continua sendo a · d = b · c.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Para saber se <strong>4/7</strong> e <strong>12/21</strong> formam uma proporção, podemos checar se:',
        alts: [
          '4 + 21 = 7 + 12.',
          '4 × 7 = 12 × 21.',
          '4 × 21 = 7 × 12.',
          '21 − 7 = 12 − 4.'
        ],
        correta: 2,
        res: 'Pela Propriedade Fundamental: 4 × 21 = 84 e 7 × 12 = 84.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Qual é o valor de <strong>x</strong> que satisfaz a proporção <strong>(x + 2) / 5 = 6 / 3</strong>?',
        svg: svgProporcao('Proporção (x + 2)/5 = 6/3', 'ENCONTRE O VALOR DE x', 'x + 2', '5', '6', '3', 'Aplique a multiplicação cruzada'),
        alts: ['6', '8', '10', '4'],
        correta: 1,
        res: '6/3 = 2, então (x + 2)/5 = 2 ⇒ x + 2 = 10 ⇒ x = 8.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Qual é o número positivo <strong>x</strong> que torna verdadeira a proporção <strong>4/x = x/16</strong>?',
        alts: ['6', '10', '12', '8'],
        correta: 3,
        res: 'x · x = 4 · 16 ⇒ x² = 64 ⇒ x = 8 (número positivo).'
      }
    ]
  };

  // =========================================================================
  // [7] CAP. 15 — MÓDULOS 98 E 99: Propriedades das proporções (I)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-98-99'] = {
    titulo: 'Propriedades das proporções (I)',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 98 e 99',
    moduloAnterior: 'Proporção',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 96 e 97',
      titulo: 'O Essencial: Proporção e Propriedade Fundamental',
      mapaSvg: svgMapa(
        'Mapa mental: Proporção',
        'Proporção',
        'a / b = c / d',
        ['1. DEFINIÇÃO', 'Igualdade entre duas razões', '“a está para b assim como c…”'],
        ['2. MEIOS E EXTREMOS', 'Extremos: a e d', 'Meios: b e c'],
        ['3. REGRA FUNDAMENTAL', 'Produto dos extremos =', 'Produto dos meios (ad = bc)'],
        ['4. USO PRÁTICO', 'Multiplicação cruzada', 'Encontra o termo desconhecido']
      ),
      pontos: [
        'Uma <strong>proporção</strong> é a igualdade entre duas razões equivalentes: <strong>a/b = c/d</strong>.',
        '<strong>Propriedade Fundamental:</strong> em toda proporção, <strong>a · d = b · c</strong>.',
        'Trocar os meios (<strong>a/c = b/d</strong>) mantém a proporção verdadeira.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na proporção <strong>a/b = c/d</strong>, quais são os <strong>meios</strong>?',
        alts: ['a e d.', 'b e c.', 'a e c.', 'b e d.'],
        correta: 1,
        res: 'Em a : b = c : d, os termos internos b e c são os meios.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Se <strong>2/3 = x/12</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['6', '9', '10', '8'],
        correta: 3,
        res: '3x = 24 ⇒ x = 8.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual verificação confirma que <strong>3/5 = 12/20</strong> é uma proporção?',
        alts: ['3 × 20 = 5 × 12 = 60.', '3 + 12 = 5 + 20.', '5 × 20 = 3 × 12.', '20 − 5 = 12 − 3.'],
        correta: 0,
        res: 'Pela Propriedade Fundamental, os produtos cruzados devem ser iguais: 60 = 60.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Em um problema em que sabemos a razão <strong>x/y = 2/3</strong> e a <strong>soma x + y</strong>, qual propriedade ajuda?',
        alts: [
          'Multiplicar x por y.',
          'Somar 100 ao numerador.',
          'Usar a soma dos termos: (x + y)/y = (2 + 3)/3.',
          'Inverter apenas a segunda fração.'
        ],
        correta: 2,
        res: 'A propriedade da soma permite substituir x + y diretamente pelo total conhecido.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Se <strong>x/y = 3/5</strong>, então a soma <strong>x + y</strong> corresponde a quantas “partes iguais”?',
        alts: ['2 partes.', '8 partes.', '15 partes.', '3 partes.'],
        correta: 1,
        res: '3 partes de x mais 5 partes de y totalizam 8 partes iguais.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Em <strong>x/4 = y/6</strong>, se <strong>x = 10</strong>, o valor de <strong>y</strong> será:',
        alts: ['12', '14', '18', '15'],
        correta: 3,
        res: '10/4 = 2,5 ⇒ y = 6 × 2,5 = 15 (ou 4y = 60 ⇒ y = 15).'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Qual das opções <strong>não</strong> forma uma proporção com <strong>4/6</strong>?',
        alts: ['6/8', '2/3', '8/12', '10/15'],
        correta: 0,
        res: '4/6 = 2/3. Em 6/8 temos 3/4 ≠ 2/3.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Na razão <strong>a/b = c/d</strong>, somar antecedente com antecedente e consequente com consequente gera:',
        alts: [
          'uma razão igual a zero.',
          'o dobro da razão original.',
          'uma razão igual às originais: (a + c)/(b + d) = a/b.',
          'o inverso da razão original.'
        ],
        correta: 2,
        res: 'Desde que b + d ≠ 0, vale (a + c)/(b + d) = a/b = c/d.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Pela propriedade da soma em <strong>a/b = c/d</strong>, qual igualdade é sempre verdadeira?',
        alts: [
          '(a + b)/b = (c + d)/d',
          '(a + b)/d = (c + d)/b',
          '(a + d)/b = (b + c)/d',
          '(a + b)/a = c/d'
        ],
        correta: 0,
        res: 'Somando cada denominador ao seu numerador, a igualdade se preserva: (a + b)/b = (c + d)/d.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Se <strong>a/b = c/d</strong> (com b + d ≠ 0), então <strong>(a + c)/(b + d)</strong> é igual a:',
        alts: ['a · c', 'a/b', 'b/a', 'a + b'],
        correta: 1,
        res: 'A razão entre a soma dos antecedentes e a soma dos consequentes mantém a mesma constante k = a/b = c/d.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Quando um exercício fornece <strong>x/y = 5/2</strong> e a <strong>diferença x − y</strong>, usamos:',
        alts: [
          'a soma dos extremos.',
          'o produto cruzado apenas de 5 e 2.',
          'uma fração com denominador 100.',
          'a propriedade da diferença: (x − y)/y = (5 − 2)/2.'
        ],
        correta: 3,
        res: 'Subtraindo os termos correspondentes, isolamos a diferença x − y diretamente na proporção.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Sabendo que <strong>x/y = 2/3</strong> e <strong>x + y = 35</strong>, qual é o valor de <strong>y</strong>?',
        svg: svgProporcao('x/y = 2/3 com x + y = 35', 'PROPRIEDADE DA SOMA', 'x + y', 'y', '2 + 3', '3', 'Substitua x + y por 35'),
        alts: ['14', '20', '21', '15'],
        correta: 2,
        res: '35/y = 5/3 ⇒ 5y = 105 ⇒ y = 21.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'No exercício anterior, com <strong>y = 21</strong> e <strong>x + y = 35</strong>, quanto vale <strong>x</strong>?',
        alts: ['14', '12', '16', '18'],
        correta: 0,
        res: 'x = 35 − 21 = 14. Conferindo: 14/21 = 2/3.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Se <strong>x/4 = y/6</strong> e <strong>x + y = 50</strong>, quanto vale a constante <strong>(x + y)/(4 + 6)</strong>?',
        alts: ['2', '4', '5', '6'],
        correta: 2,
        res: '(x + y)/(4 + 6) = 50/10 = 5.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Dado <strong>x/y = 5/2</strong> e <strong>x − y = 18</strong>, encontre o valor de <strong>x</strong>.',
        alts: ['24', '30', '36', '12'],
        correta: 1,
        res: '(x − y)/y = (5 − 2)/2 ⇒ 18/y = 3/2 ⇒ y = 12. Logo, x = 12 + 18 = 30.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Na igualdade <strong>a/2 = b/5 = (a + b)/7</strong>, qual valor completa o denominador corretamente se fosse <strong>(b − a)</strong>?',
        alts: ['7', '2', '3', '10'],
        correta: 2,
        res: 'Subtraindo os numeradores (b − a), devemos subtrair os denominadores correspondentes: 5 − 2 = 3.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'A soma das idades de dois irmãos é <strong>36 anos</strong>, e a razão entre elas é <strong>4/5</strong>. Qual é a idade do mais novo?',
        alts: ['16 anos', '18 anos', '20 anos', '15 anos'],
        correta: 0,
        res: '4 + 5 = 9 partes. Cada parte vale 36 ÷ 9 = 4. O mais novo tem 4 × 4 = 16 anos.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Por que a propriedade <strong>(a + c)/(b + d) = a/b</strong> exige a restrição <strong>b + d ≠ 0</strong>?',
        alts: [
          'Porque só vale para números pares.',
          'Porque b e d precisam ser iguais.',
          'Porque o numerador nunca pode ser zero.',
          'Porque não existe divisão por zero.'
        ],
        correta: 3,
        res: 'Se b + d fosse 0, teríamos uma fração de denominador nulo, que não é definida.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Dois números estão na razão <strong>7 : 4</strong> e a diferença entre eles é <strong>21</strong>. Qual é a <strong>soma</strong> desses dois números?',
        alts: ['63', '77', '84', '70'],
        correta: 1,
        res: '7 − 4 = 3 partes equivalem a 21 ⇒ k = 7. Soma: (7 + 4) × 7 = 11 × 7 = 77.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Sabendo que <strong>x/y = 3/5</strong> e <strong>x + y = 64</strong>, qual é a <strong>diferença</strong> entre o maior e o menor número?',
        alts: ['12', '24', '20', '16'],
        correta: 3,
        res: 'k = 64 ÷ (3 + 5) = 8. x = 24 e y = 40. Diferença: 40 − 24 = 16.'
      }
    ]
  };

  // =========================================================================
  // [8] CAP. 15 — MÓDULO 100: Propriedades das proporções (II)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-100'] = {
    titulo: 'Propriedades das proporções (II)',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 100',
    moduloAnterior: 'Propriedades das proporções (I)',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 98 e 99',
      titulo: 'O Essencial: Propriedades das Proporções (I)',
      mapaSvg: svgMapa(
        'Mapa mental: Propriedades das proporções (I)',
        'Propriedades (I)',
        'Soma e diferença',
        ['1. SOMA DOS TERMOS', '(a + b)/b = (c + d)/d', 'Útil quando se conhece a soma'],
        ['2. DIFERENÇA', '(a − b)/b = (c − d)/d', 'Útil quando se conhece a diferença'],
        ['3. SOMA DE RAZÕES', '(a + c)/(b + d) = a/b', 'Exige b + d ≠ 0'],
        ['4. CONSTANTE k', 'k = Total ÷ soma das partes', 'Multiplique cada parte por k']
      ),
      pontos: [
        'Se sabemos <strong>x + y</strong> e a razão <strong>x/y</strong>, usamos a <strong>propriedade da soma</strong>.',
        'Se sabemos <strong>x − y</strong> e a razão <strong>x/y</strong>, usamos a <strong>propriedade da diferença</strong>.',
        'Vale sempre: <strong>(a + c)/(b + d) = a/b</strong> (desde que <strong>b + d ≠ 0</strong>).'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na proporção <strong>x/2 = y/3</strong>, qual fração também é igual a essas duas razões?',
        alts: ['(x + y)/6', '(x + y)/5', '(x · y)/5', '(x + 2)/(y + 3)'],
        correta: 1,
        res: 'Somando antecedentes e consequentes: (x + y)/(2 + 3) = (x + y)/5.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Se <strong>x/2 = y/3 = (x + y)/5</strong> e <strong>x + y = 50</strong>, qual é o valor da constante <strong>k</strong>?',
        alts: ['5', '25', '15', '10'],
        correta: 3,
        res: 'k = 50 ÷ 5 = 10.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Pela propriedade da diferença, se <strong>x/y = 4/1</strong>, então <strong>(x − y)/y</strong> vale:',
        alts: ['3/1', '5/1', '4/3', '1/3'],
        correta: 0,
        res: '(4 − 1)/1 = 3/1.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Na partilha de um prêmio em partes proporcionais a <strong>2, 3 e 5</strong>, quem recebe a <strong>maior</strong> parte?',
        alts: [
          'Quem tem índice 2.',
          'Quem tem índice 3.',
          'Quem tem índice 5.',
          'Todos recebem igual.'
        ],
        correta: 2,
        res: 'Em partilha proporcional direta, quanto maior o índice, maior a parte recebida.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Qual é o primeiro passo para dividir um total <strong>T</strong> em partes proporcionais a <strong>a, b e c</strong>?',
        alts: [
          'Multiplicar T por a · b · c.',
          'Encontrar k = T ÷ (a + b + c).',
          'Dividir T apenas por 3.',
          'Subtrair a + b + c de T.'
        ],
        correta: 1,
        res: 'Calculamos o valor de uma parte (k) dividindo o total pela soma dos índices.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Se <strong>x/3 = y/7</strong> e <strong>x + y = 40</strong>, qual é o valor de <strong>x</strong>?',
        alts: ['10', '16', '28', '12'],
        correta: 3,
        res: 'k = 40 ÷ (3 + 7) = 4. Logo, x = 3 × 4 = 12.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Uma partilha com 3 pessoas pode ser escrita como uma cadeia de igualdades: <strong>x/a = y/b = z/c = k</strong>. O que representa <strong>k</strong>?',
        alts: [
          'O valor de cada parte unitária.',
          'A soma total T.',
          'O produto dos índices.',
          'O maior valor distribuído.'
        ],
        correta: 0,
        res: 'Cada parte é igual ao seu índice multiplicado por k (x = ak, y = bk, z = ck).'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Ao conferir uma partilha proporcional, o teste rápido mais seguro é verificar se:',
        alts: [
          'todas as partes são ímpares.',
          'as partes são todas iguais.',
          'a soma das partes é igual ao total inicial e mantém a razão.',
          'a maior parte é sempre o dobro do total.'
        ],
        correta: 2,
        res: 'As partes devem somar exatamente o total T e satisfazer x/a = y/b = z/c.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Dividindo <strong>R$ 200,00</strong> em partes proporcionais a <strong>2 e 3</strong>, a parte menor será:',
        svg: svgCards('Partilha de R$ 200 em 2 e 3', 'DIVISÃO PROPORCIONAL: R$ 200', [
          { rotulo: 'PARTE x (2)', valor: '2k', bg: '#eff6ff', bd: '#93c5fd', cor: '#1d4ed8' },
          { rotulo: 'PARTE y (3)', valor: '3k', bg: '#f5f3ff', bd: '#c4b5fd', cor: '#6d28d9' },
          { rotulo: 'TOTAL (5k)', valor: 'R$ 200', bg: '#ecfdf5', bd: '#6ee7b7', cor: '#047857', fs: 17 }
        ]),
        alts: ['R$ 80,00', 'R$ 60,00', 'R$ 100,00', 'R$ 120,00'],
        correta: 0,
        res: 'k = 200 ÷ (2 + 3) = 40. Parte menor: 2 × 40 = R$ 80,00.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Em <strong>x/2 = y/3 = z/5 = k</strong>, como expressamos <strong>z</strong> em função de <strong>k</strong>?',
        alts: ['z = k/5', 'z = 5k', 'z = k + 5', 'z = k − 5'],
        correta: 1,
        res: 'Multiplicando ambos os lados de z/5 = k por 5, obtemos z = 5k.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Dividir <strong>300</strong> em partes proporcionais a <strong>2, 3 e 5</strong> equivale a dividir em quantas partes iguais?',
        alts: ['3 partes.', '6 partes.', '30 partes.', '10 partes.'],
        correta: 3,
        res: '2 + 3 + 5 = 10 partes iguais.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Dividindo <strong>90 balas</strong> entre três irmãos proporcionalmente a <strong>1, 2 e 3</strong>, quantas balas recebe o irmão do meio?',
        alts: ['15 balas', '45 balas', '30 balas', '20 balas'],
        correta: 2,
        res: 'k = 90 ÷ (1 + 2 + 3) = 15. Irmão do meio: 2 × 15 = 30 balas.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Dois sócios investiram na razão <strong>3 : 4</strong>. É justo dividir o lucro em partes iguais?',
        alts: [
          'Sim, sempre.',
          'Sim, se os valores forem pares.',
          'Não, pois quem investiu mais deve receber uma fração maior do lucro.',
          'Não, pois quem investiu menos deve ficar com tudo.'
        ],
        correta: 2,
        res: 'A divisão proporcional ao investimento garante a mesma taxa de retorno para ambos os sócios.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Em uma divisão proporcional a <strong>3 e 4</strong>, se o prêmio total <strong>dobrar</strong>, o que acontece com a constante <strong>k</strong>?',
        alts: ['Reduz à metade.', 'Permanece igual.', 'Aumenta em 2 reais.', 'Também dobra.'],
        correta: 3,
        res: 'Como k = Total ÷ (3 + 4), dobrando o total o valor de cada parte unitária k também dobra.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Em uma escola, <strong>300 estudantes</strong> foram distribuídos em 3 oficinas na proporção <strong>2 : 3 : 5</strong>. Quantos foram para a maior oficina?',
        alts: ['90 estudantes', '120 estudantes', '150 estudantes', '100 estudantes'],
        correta: 2,
        res: 'k = 300 ÷ 10 = 30. Maior oficina: 5 × 30 = 150 estudantes.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Se <strong>a/3 = b/5 = c/7</strong>, qual expressão é sempre igual à mesma constante <strong>k</strong>?',
        alts: ['(a + b + c)/3', '(a + b + c)/15', '(a · b · c)/15', '(a + b)/15'],
        correta: 1,
        res: '3 + 5 + 7 = 15, logo (a + b + c)/15 = k.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma liga metálica mistura cobre e zinco na proporção <strong>5 : 2</strong>. Em <strong>350 g</strong> dessa liga, quantos gramas são de zinco?',
        alts: ['100 g', '150 g', '50 g', '250 g'],
        correta: 0,
        res: 'k = 350 ÷ (5 + 2) = 50 g. Zinco = 2 × 50 = 100 g.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Em uma divisão proporcional a <strong>2, 4 e 6</strong>, simplificar os índices para <strong>1, 2 e 3</strong>:',
        alts: [
          'altera completamente as partes finais.',
          'reduz as partes pela metade.',
          'dobra as partes finais.',
          'mantém exatamente as mesmas partes finais.'
        ],
        correta: 3,
        res: 'Dividir todos os índices pelo mesmo fator positivo mantém a mesma proporção e o mesmo resultado.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um prêmio de <strong>R$ 540,00</strong> é dividido em partes proporcionais a <strong>2, 3 e 4</strong>. Qual é a diferença entre a maior e a menor parte?',
        alts: ['R$ 60,00', 'R$ 120,00', 'R$ 180,00', 'R$ 240,00'],
        correta: 1,
        res: 'k = 540 ÷ (2+3+4) = 60. Maior: 4 × 60 = 240; menor: 2 × 60 = 120. Diferença: R$ 120,00.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Sabendo que <strong>a/3 = b/5 = c/7</strong> e que <strong>b + c = 72</strong>, qual é o valor de <strong>a</strong>?',
        alts: ['18', '15', '24', '12'],
        correta: 0,
        res: 'k = (b + c)/(5 + 7) = 72/12 = 6. Logo, a = 3 × 6 = 18.'
      }
    ]
  };

  // =========================================================================
  // [9] CAP. 15 — MÓDULOS 101 E 102: Proporção nos retângulos
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-101-102'] = {
    titulo: 'Proporção nos retângulos',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 101 e 102',
    moduloAnterior: 'Propriedades das proporções (II)',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 100',
      titulo: 'O Essencial: Propriedades das Proporções (II)',
      mapaSvg: svgMapa(
        'Mapa mental: Propriedades das proporções (II)',
        'Partilhas',
        'x/a = y/b = z/c = k',
        ['1. CONSTANTE k', 'k = Total ÷ (a + b + c)', 'Valor de 1 parte unitária'],
        ['2. CADA PARTE', 'x = a·k, y = b·k, z = c·k', 'Maior índice → maior parte'],
        ['3. SIMPLIFICAÇÃO', '2 : 4 : 6 equivale a 1 : 2 : 3', 'Mesma partilha final'],
        ['4. CONFERÊNCIA', 'Some x + y + z = Total', 'Cheque as razões obtidas']
      ),
      pontos: [
        'Em partilhas proporcionais, <strong>k = Total ÷ soma dos índices</strong>.',
        'Simplificar os índices por um divisor comum <strong>não altera</strong> as partes recebidas.',
        'Também podemos usar subconjuntos: <strong>(b + c)/(indices de b e c) = k</strong>.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na divisão de <strong>R$ 150,00</strong> em partes proporcionais a <strong>1 e 2</strong>, cada parte unitária <strong>k</strong> vale:',
        alts: ['R$ 30,00', 'R$ 75,00', 'R$ 50,00', 'R$ 100,00'],
        correta: 2,
        res: 'k = 150 ÷ (1 + 2) = 50.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Dividir um valor proporcionalmente a <strong>4 e 6</strong> produz o mesmo resultado que dividir proporcionalmente a:',
        alts: ['2 e 3.', '1 e 2.', '3 e 5.', '4 e 10.'],
        correta: 0,
        res: 'Simplificando 4 e 6 por 2, obtemos 2 e 3.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Se <strong>a/2 = b/5 = c/3 = 4</strong>, qual é o valor de <strong>b</strong>?',
        alts: ['12', '20', '8', '16'],
        correta: 1,
        res: 'b = 5 × 4 = 20.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Dois retângulos são <strong>semelhantes</strong> quando:',
        alts: [
          'têm o mesmo perímetro, mesmo com formatos diferentes.',
          'têm apenas a mesma base.',
          'têm apenas a mesma altura.',
          'mantêm a mesma razão entre base e altura (lados proporcionais).'
        ],
        correta: 3,
        res: 'Retângulos semelhantes preservam ângulos de 90° e têm b₁/h₁ = b₂/h₂.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'O que indica a especificação <strong>16 : 9</strong> em uma televisão ou tela de computador?',
        alts: [
          'A razão entre largura e altura da tela.',
          'O tamanho em polegadas.',
          'O peso em quilogramas.',
          'A diferença entre base e altura.'
        ],
        correta: 0,
        res: '16 : 9 é a razão de aspecto: a cada 16 unidades de largura, há 9 de altura.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Em uma foto <strong>10 cm × 15 cm</strong>, se dobrarmos apenas a largura (e não a altura), a foto ficará:',
        alts: [
          'semelhante à original.',
          'exatamente igual.',
          'distorcida (esticada horizontalmente).',
          'com a mesma razão de aspecto.'
        ],
        correta: 2,
        res: 'Para ampliar sem distorcer, base e altura precisam ser multiplicadas pelo mesmo fator.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Um segmento de <strong>6 cm</strong> é ampliado pelo fator <strong>2,5</strong>. Qual será seu novo comprimento?',
        alts: ['12 cm', '15 cm', '18 cm', '8,5 cm'],
        correta: 1,
        res: '6 × 2,5 = 15 cm.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Qual das duplas de retângulos mantém a <strong>mesma</strong> razão largura/altura?',
        alts: ['4×2 e 6×4', '8×6 e 10×7', '3×2 e 5×3', '6×4 e 9×6'],
        correta: 3,
        res: '6/4 = 1,5 e 9/6 = 1,5.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para dois retângulos de dimensões <strong>(b₁, h₁)</strong> e <strong>(b₂, h₂)</strong> serem semelhantes, deve valer:',
        alts: ['b₁ + h₁ = b₂ + h₂', 'b₁/h₁ = b₂/h₂', 'b₁ − h₁ = b₂ − h₂', 'b₁ · h₁ = b₂ · h₂'],
        correta: 1,
        res: 'Retângulos semelhantes possuem a mesma razão de aspecto: b₁/h₁ = b₂/h₂.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Ao ampliar uma imagem <strong>sem distorção</strong>, o que acontece com os <strong>ângulos internos</strong> dos retângulos?',
        alts: [
          'Diminuem.',
          'Dobrariam junto com os lados.',
          'Permanecem todos iguais a 90°.',
          'Passam a ser de 180°.'
        ],
        correta: 2,
        res: 'A semelhança preserva todos os ângulos e multiplica os lados pelo mesmo fator.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma foto de <strong>10 cm × 15 cm</strong> será ampliada mantendo a proporção. Se a base passar para <strong>20 cm</strong>, a nova altura será:',
        svg: svgRetangulos('Foto 10x15 ampliada para 20x?', 'AMPLIAÇÃO PROPORCIONAL', 64, 96, '10 cm', '15 cm', 84, 102, '20 cm', 'h = ?'),
        alts: ['30 cm', '25 cm', '35 cm', '40 cm'],
        correta: 0,
        res: 'A base dobrou (10 → 20), então a altura também dobra: 15 × 2 = 30 cm.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Entre as proporções de tela <strong>4 : 3</strong> e <strong>16 : 9</strong>, qual tela é proporcionalmente mais “larga” (widescreen)?',
        alts: [
          '4 : 3, pois 4/3 ≈ 1,33.',
          'Ambas têm exatamente o mesmo formato.',
          'Nenhuma delas é retangular.',
          '16 : 9, pois 16/9 ≈ 1,78 > 1,33.'
        ],
        correta: 3,
        res: 'Quanto maior a razão largura/altura, mais alongada na horizontal é a tela.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma tela no formato <strong>16 : 9</strong> tem largura de <strong>64 cm</strong>. Qual é a sua altura?',
        alts: ['36 cm', '32 cm', '40 cm', '48 cm'],
        correta: 0,
        res: '16/9 = 64/h ⇒ 64 = 16 × 4 ⇒ h = 9 × 4 = 36 cm.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual retângulo é semelhante a um retângulo de lados <strong>6 cm × 4 cm</strong>?',
        alts: ['8 cm × 6 cm', '12 cm × 6 cm', '9 cm × 6 cm', '10 cm × 5 cm'],
        correta: 2,
        res: '6/4 = 3/2 = 1,5. Em 9 × 6 temos 9/6 = 3/2 = 1,5.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma tela antiga no formato <strong>4 : 3</strong> tem altura de <strong>30 cm</strong>. Qual é a sua largura?',
        alts: ['40 cm', '35 cm', '45 cm', '36 cm'],
        correta: 0,
        res: '4/3 = b/30 ⇒ b = 4 × 10 = 40 cm.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Se <strong>todos os lados</strong> de um retângulo forem multiplicados por <strong>2</strong>, o que acontece com a sua <strong>área</strong>?',
        alts: [
          'Também multiplica por 2.',
          'Permanece a mesma.',
          'Multiplica por 8.',
          'Multiplica por 4 (2²).'
        ],
        correta: 3,
        res: 'Área nova = (2b) · (2h) = 4 · (b · h). A área quadruplica.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Dois <strong>quadrados</strong> de tamanhos diferentes são sempre semelhantes?',
        alts: [
          'Não, pois têm áreas diferentes.',
          'Sim, pois todos têm ângulos de 90° e razão base/altura = 1.',
          'Apenas se o lado for número par.',
          'Apenas se o lado for maior que 10 cm.'
        ],
        correta: 1,
        res: 'Em qualquer quadrado, b/h = L/L = 1; portanto, todos os quadrados são semelhantes entre si.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um cartaz retangular tem lados <strong>24 cm × 18 cm</strong>. Na forma irredutível, a razão entre o maior e o menor lado é:',
        alts: ['3 : 2', '6 : 5', '4 : 3', '5 : 4'],
        correta: 2,
        res: 'Dividindo 24 e 18 por 6, encontramos 4 : 3.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um retângulo de <strong>6 cm × 4 cm</strong> é ampliado proporcionalmente até que seu <strong>perímetro dobre</strong> (de 20 cm para 40 cm). Qual será a <strong>área</strong> do novo retângulo?',
        alts: ['48 cm²', '96 cm²', '60 cm²', '72 cm²'],
        correta: 1,
        res: 'Dobrando o perímetro proporcionalmente, os lados dobram: 12 cm × 8 cm. Nova área = 12 × 8 = 96 cm².'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'O retângulo A mede <strong>12 cm × 8 cm</strong> e é semelhante ao retângulo B, cujo <strong>menor lado mede 10 cm</strong>. Qual é o maior lado de B?',
        alts: ['14 cm', '16 cm', '18 cm', '15 cm'],
        correta: 3,
        res: 'Fator de escala: 10/8 = 1,25. Maior lado de B: 12 × 1,25 = 15 cm.'
      }
    ]
  };

  // =========================================================================
  // [10] CAP. 15 — MÓDULOS 103 E 104: Números diretamente proporcionais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-103-104'] = {
    titulo: 'Números diretamente proporcionais',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 103 e 104',
    moduloAnterior: 'Proporção nos retângulos',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 101 e 102',
      titulo: 'O Essencial: Proporção nos Retângulos',
      mapaSvg: svgMapa(
        'Mapa mental: Proporção nos retângulos',
        'Retângulos',
        'Semelhança e formato',
        ['1. SEMELHANÇA', 'Mesma razão de aspecto', 'b₁/h₁ = b₂/h₂'],
        ['2. ÂNGULOS', 'Todos permanecem 90°', 'Sem distorção na imagem'],
        ['3. TELAS FAMOSAS', '16 : 9 (mais larga)', '4 : 3 (mais quadrada)'],
        ['4. ESCALA E ÁREA', 'Lado × k → Perímetro × k', 'Área × k² (ex.: 2² = 4)']
      ),
      pontos: [
        'Dois retângulos são <strong>semelhantes</strong> quando <strong>b₁/h₁ = b₂/h₂</strong>.',
        'Ampliar multiplicando todos os lados por <strong>k</strong> multiplica a área por <strong>k²</strong>.',
        'Todos os <strong>quadrados</strong> são semelhantes entre si (razão base/altura = 1).'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual retângulo é semelhante a um de lados <strong>4 cm × 3 cm</strong>?',
        alts: ['6 cm × 4 cm', '5 cm × 4 cm', '8 cm × 6 cm', '10 cm × 6 cm'],
        correta: 2,
        res: 'Multiplicando ambos os lados por 2, temos 8 cm × 6 cm.'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Um quadrado de lado <strong>5 cm</strong> teve seu lado triplicado (<strong>15 cm</strong>). Sua área ficou quantas vezes maior?',
        alts: ['3 vezes.', '6 vezes.', '12 vezes.', '9 vezes.'],
        correta: 3,
        res: 'k = 3 ⇒ área multiplica por k² = 3² = 9 (de 25 cm² para 225 cm²).'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Na razão de aspecto <strong>16 : 9</strong>, o número <strong>16</strong> representa normalmente:',
        alts: ['a largura (base).', 'a altura.', 'o perímetro.', 'a diagonal.'],
        correta: 0,
        res: 'Por convenção, o primeiro termo indica a largura e o segundo a altura.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Duas sequências numéricas são <strong>diretamente proporcionais</strong> quando:',
        alts: [
          'a soma dos pares é sempre igual.',
          'o quociente (divisão) entre termos correspondentes é constante.',
          'a diferença dos pares é sempre igual.',
          'o produto entre termos correspondentes é constante.'
        ],
        correta: 1,
        res: 'Sequências diretamente proporcionais satisfazem x/a = y/b = z/c = k.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Se os termos de uma sequência <strong>dobram</strong>, os termos correspondentes de uma sequência diretamente proporcional:',
        alts: ['reduzem à metade.', 'também dobram.', 'ficam iguais.', 'aumentam em 2.'],
        correta: 1,
        res: 'A razão constante exige que ambas cresçam ou diminuam no mesmo fator multiplicativo.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Observe os pares <strong>(2, 6)</strong>, <strong>(3, 9)</strong> e <strong>(5, 15)</strong>. Qual é a constante de proporcionalidade <strong>y / x</strong>?',
        alts: ['2', '4', '5', '3'],
        correta: 3,
        res: '6/2 = 9/3 = 15/5 = 3.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'As sequências <strong>(1, 2, 3)</strong> e <strong>(3, 4, 5)</strong> são diretamente proporcionais?',
        alts: [
          'Não, pois 3/1 ≠ 4/2 ≠ 5/3.',
          'Sim, pois ambas aumentam de 1 em 1.',
          'Sim, pois somar 2 mantém a proporção.',
          'Sim, pois são números positivos.'
        ],
        correta: 0,
        res: 'Somar uma constante não preserva o quociente: 3/1 = 3, 4/2 = 2 e 5/3 ≈ 1,67.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Na divisão em partes diretamente proporcionais, quanto <strong>maior</strong> o índice, a parte recebida é:',
        alts: ['menor.', 'sempre igual.', 'maior.', 'igual a zero.'],
        correta: 2,
        res: 'Como x = a · k (com k > 0), índices maiores recebem partes maiores.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual fórmula caracteriza duas sequências <strong>(x, y)</strong> e <strong>(a, b)</strong> diretamente proporcionais?',
        alts: ['x · a = y · b = k', 'x/a = y/b = k', 'x + a = y + b = k', 'x − a = y − b = k'],
        correta: 1,
        res: 'O quociente entre os elementos correspondentes permanece constante: k.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'As sequências <strong>(4, 6, 10)</strong> e <strong>(2, 3, 5)</strong> são diretamente proporcionais com constante <strong>k = x/a</strong> igual a:',
        svg: svgTabela('Tabela com (4, 6, 10) e (2, 3, 5)', 'DIRETAMENTE PROPORCIONAIS', 'Seq. x', 'Seq. a', [['4', '2'], ['6', '3'], ['10', '5']]),
        alts: ['3', '1/2', '2', '4'],
        correta: 2,
        res: '4/2 = 6/3 = 10/5 = 2.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Se <strong>x/a = y/b = k</strong>, então podemos escrever:',
        alts: ['x = a·k e y = b·k', 'x = a/k e y = b/k', 'x = a + k e y = b + k', 'x = k/a e y = k/b'],
        correta: 0,
        res: 'Isolando x e y na razão constante k, obtemos x = ak e y = bk.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para que <strong>(6, 9, 12)</strong> e <strong>(2, 3, x)</strong> sejam diretamente proporcionais, <strong>x</strong> deve valer:',
        alts: ['5', '6', '3', '4'],
        correta: 3,
        res: 'k = 6/2 = 9/3 = 3. Assim, 12/x = 3 ⇒ x = 4.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Em uma sequência diretamente proporcional, se um índice é o <strong>triplo</strong> do outro, sua parte será:',
        alts: ['o triplo da outra.', 'um terço da outra.', '3 unidades maior.', 'igual à outra.'],
        correta: 0,
        res: 'Como a parte é a · k, se o índice triplica (3a), a parte também triplica (3ak).'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual par de sequências <strong>não</strong> é diretamente proporcional?',
        alts: ['(2, 4) e (6, 12)', '(3, 5) e (9, 15)', '(2, 5) e (4, 7)', '(1, 4) e (5, 20)'],
        correta: 2,
        res: 'Em (2, 5) e (4, 7): 4/2 = 2, mas 7/5 = 1,4 ≠ 2.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Divida <strong>120</strong> em partes diretamente proporcionais a <strong>2, 3 e 5</strong>. Qual é a maior parte?',
        alts: ['60', '36', '48', '72'],
        correta: 0,
        res: 'k = 120 ÷ (2 + 3 + 5) = 12. Maior parte: 5 × 12 = 60.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um vendedor ganha comissão proporcional às vendas. Em janeiro vendeu <strong>R$ 2 000</strong> e em fevereiro <strong>R$ 6 000</strong>. A comissão de fevereiro foi:',
        alts: ['R$ 4 000 a mais.', 'igual à de janeiro.', 'o dobro da de janeiro.', 'o triplo da de janeiro.'],
        correta: 3,
        res: '6 000 / 2 000 = 3; logo, a comissão triplica.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Três amigos dividem a conta de <strong>R$ 96,00</strong> em partes proporcionais ao que cada um pediu: índices <strong>1, 2 e 5</strong>. Quanto paga quem tem índice 2?',
        alts: ['R$ 12,00', 'R$ 24,00', 'R$ 36,00', 'R$ 60,00'],
        correta: 1,
        res: 'k = 96 ÷ (1 + 2 + 5) = 12. Índice 2: 2 × 12 = R$ 24,00.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Na tabela de uma receita diretamente proporcional, se <strong>2 ovos</strong> rendem <strong>10 bolinhos</strong>, dobrar a receita exige:',
        alts: ['2 ovos e 20 bolinhos.', '4 ovos e 12 bolinhos.', '4 ovos e 20 bolinhos.', '3 ovos e 15 bolinhos.'],
        correta: 2,
        res: 'Dobrando o número de ovos (2 → 4), dobra-se também o rendimento (10 → 20).'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Sabendo que <strong>(x, 12, y)</strong> e <strong>(2, 3, 7)</strong> são diretamente proporcionais, qual é o valor de <strong>x + y</strong>?',
        svg: svgTabela('Sequências (x, 12, y) e (2, 3, 7)', 'ENCONTRE x + y', 'Seq. 1', 'Seq. 2', [['x', '2'], ['12', '3'], ['y', '7']]),
        alts: ['32', '36', '40', '28'],
        correta: 1,
        res: 'k = 12/3 = 4. Então x = 2 × 4 = 8 e y = 7 × 4 = 28. Logo, x + y = 36.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um prêmio de <strong>R$ 600,00</strong> foi dividido diretamente proporcional aos pontos <strong>4, 6 e 10</strong>. Quanto recebeu o 1º colocado <strong>a mais</strong> que o 3º?',
        alts: ['R$ 120,00', 'R$ 150,00', 'R$ 200,00', 'R$ 180,00'],
        correta: 3,
        res: 'k = 600 ÷ (4+6+10) = 30. 1º: 10×30 = 300; 3º: 4×30 = 120. Diferença: R$ 180,00.'
      }
    ]
  };

  // =========================================================================
  // [11] CAP. 15 — MÓDULO 105: Números inversamente proporcionais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-105'] = {
    titulo: 'Números inversamente proporcionais',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 105',
    moduloAnterior: 'Números diretamente proporcionais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 103 e 104',
      titulo: 'O Essencial: Números Diretamente Proporcionais',
      mapaSvg: svgMapa(
        'Mapa mental: Números diretamente proporcionais',
        'Diretamente',
        'x / a = y / b = k',
        ['1. QUOCIENTE CONSTANTE', 'Divida pares correspondentes', 'k = x/a = y/b'],
        ['2. FÓRMULAS', 'x = a·k, y = b·k', 'k = Total ÷ soma dos índices'],
        ['3. COMPORTAMENTO', 'Dobra a → dobra x', 'Maior índice → maior parte'],
        ['4. CUIDADO', 'Somar constante ≠ proporção', 'Ex.: (1,2,3) e (3,4,5) NÃO']
      ),
      pontos: [
        'Em sequências <strong>diretamente proporcionais</strong>, o <strong>quociente</strong> x/a é constante (= k).',
        'Cada termo é obtido multiplicando o índice por k: <strong>x = a·k</strong>.',
        'Cuidado: <strong>somar o mesmo valor</strong> a todos os termos não gera proporcionalidade.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Em sequências <strong>diretamente</strong> proporcionais, a operação que gera a constante <strong>k</strong> é:',
        alts: ['adição.', 'subtração.', 'divisão (quociente).', 'multiplicação (produto).'],
        correta: 2,
        res: 'Diretamente proporcionais têm quociente constante (x/a = k).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Se <strong>(x, 10)</strong> e <strong>(3, 5)</strong> são diretamente proporcionais, <strong>x</strong> vale:',
        alts: ['6', '5', '8', '4'],
        correta: 0,
        res: 'k = 10/5 = 2 ⇒ x = 3 × 2 = 6.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Dividindo <strong>R$ 80,00</strong> diretamente proporcional a <strong>1 e 3</strong>, a maior parte é:',
        alts: ['R$ 40,00', 'R$ 60,00', 'R$ 50,00', 'R$ 20,00'],
        correta: 1,
        res: 'k = 80 ÷ 4 = 20. Maior parte: 3 × 20 = R$ 60,00.'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Em sequências <strong>inversamente</strong> proporcionais, o que permanece constante entre os termos correspondentes?',
        alts: [
          'A soma.',
          'A diferença.',
          'O quociente.',
          'O produto (multiplicação).'
        ],
        correta: 3,
        res: 'Números inversamente proporcionais satisfazem a · x = b · y = c · z = k.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Na divisão em partes <strong>inversamente</strong> proporcionais, quem tem o <strong>maior</strong> índice recebe:',
        alts: ['a menor parte.', 'a maior parte.', 'a metade do total.', 'sempre zero.'],
        correta: 0,
        res: 'Como x = k/a, dividir por um índice maior produz uma parte menor.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Dividir um valor em partes inversamente proporcionais a <strong>2 e 3</strong> equivale a dividir diretamente proporcional a:',
        alts: ['2 e 3.', '−2 e −3.', '1/2 e 1/3.', '4 e 9.'],
        correta: 2,
        res: 'Inversamente proporcional aos índices significa diretamente proporcional aos seus inversos (1/2 e 1/3).'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'O par <strong>(3, 8)</strong> tem produto igual a <strong>24</strong>. Qual número forma par com <strong>6</strong> mantendo o mesmo produto?',
        alts: ['3', '4', '5', '18'],
        correta: 1,
        res: '6 × x = 24 ⇒ x = 4.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Em uma sequência inversamente proporcional, se um índice <strong>dobra</strong>, a parte correspondente:',
        alts: ['também dobra.', 'fica 4 vezes maior.', 'diminui 2 unidades.', 'reduz à metade.'],
        correta: 3,
        res: 'Para manter o produto constante, se um fator multiplica por 2, o outro divide por 2.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual fórmula define sequências <strong>(x, y)</strong> inversamente proporcionais a <strong>(a, b)</strong>?',
        alts: ['x/a = y/b = k', 'a·x = b·y = k', 'x + a = y + b = k', 'a − x = b − y = k'],
        correta: 1,
        res: 'Em proporcionalidade inversa, o produto a · x = b · y = k é constante.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'As sequências <strong>(2, 3, 6)</strong> e <strong>(6, 4, 2)</strong> são inversamente proporcionais com constante <strong>k</strong> igual a:',
        svg: svgTabela('Tabela (2, 3, 6) e (6, 4, 2)', 'INVERSAMENTE PROPORCIONAIS', 'Seq. a', 'Seq. x', [['2', '6'], ['3', '4'], ['6', '2']]),
        alts: ['8', '6', '12', '24'],
        correta: 2,
        res: '2 × 6 = 12, 3 × 4 = 12 e 6 × 2 = 12. Logo, k = 12.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Se <strong>a · x = b · y = k</strong>, como isolamos <strong>x</strong> em função de <strong>k</strong> e <strong>a</strong>?',
        alts: ['x = k / a', 'x = k · a', 'x = a / k', 'x = k − a'],
        correta: 0,
        res: 'Dividindo os dois lados por a (com a ≠ 0), temos x = k/a.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Sabendo que <strong>(4, 6)</strong> e <strong>(9, x)</strong> são inversamente proporcionais, o valor de <strong>x</strong> é:',
        alts: ['4', '9', '12', '6'],
        correta: 3,
        res: '4 × 9 = 36 = 6 × x ⇒ x = 6.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma recompensa será dividida <strong>inversamente</strong> ao número de faltas. Se Ana teve <strong>1 falta</strong> e Beto teve <strong>3 faltas</strong>:',
        alts: [
          'Ana recebe 3 vezes mais que Beto.',
          'Beto recebe 3 vezes mais que Ana.',
          'Os dois recebem a mesma quantia.',
          'Ana não recebe nada.'
        ],
        correta: 0,
        res: 'Como a divisão é inversa às faltas, menos faltas significa prêmio maior na proporção 3 : 1.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para checar rapidamente se duas sequências são inversamente proporcionais, devemos:',
        alts: [
          'somar os termos de cada coluna.',
          'dividir os termos de cada coluna.',
          'multiplicar os termos correspondentes e ver se o produto é igual.',
          'verificar se os números são todos primos.'
        ],
        correta: 2,
        res: 'O teste é o produto constante: a₁x₁ = a₂x₂ = a₃x₃.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Divida <strong>60</strong> em partes inversamente proporcionais a <strong>2 e 3</strong>. Qual é a <strong>maior</strong> parte?',
        alts: ['36', '24', '30', '40'],
        correta: 0,
        res: 'Inversos: 1/2 e 1/3 = 3/6 e 2/6 (proporção 3 : 2). k = 60 ÷ 5 = 12. Maior: 3 × 12 = 36 (e 2 × 36 = 3 × 24 = 72).'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Por que <strong>não</strong> é possível dividir um prêmio inversamente proporcional ao índice <strong>0 (zero)</strong>?',
        alts: [
          'Porque zero é número par.',
          'Porque zero deixaria o prêmio muito pequeno.',
          'Porque a soma ficaria negativa.',
          'Porque o inverso 1/0 não existe (divisão por zero).'
        ],
        correta: 3,
        res: 'Na proporcionalidade inversa usamos x = k/a, que exige a ≠ 0.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Qual número completa o par para que <strong>(2, 5, 10)</strong> e <strong>(25, 10, x)</strong> sejam inversamente proporcionais?',
        alts: ['4', '5', '2', '10'],
        correta: 1,
        res: 'Produto constante: 2 × 25 = 50 e 5 × 10 = 50. Logo, 10 · x = 50 ⇒ x = 5.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'As partes inversamente proporcionais a <strong>1/2, 1/3 e 1/4</strong> são diretamente proporcionais a:',
        alts: ['4, 3 e 2.', '1, 2 e 3.', '2, 3 e 4.', '6, 4 e 3.'],
        correta: 2,
        res: 'O inverso de 1/2 é 2, de 1/3 é 3 e de 1/4 é 4.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Divida <strong>150</strong> em partes inversamente proporcionais a <strong>2, 3 e 6</strong>. Quais são as três partes, da maior para a menor?',
        alts: ['60, 50 e 40', '75, 50 e 25', '90, 40 e 20', '80, 45 e 25'],
        correta: 1,
        res: 'k/2 + k/3 + k/6 = 150 ⇒ (3+2+1)k/6 = 150 ⇒ k = 150. Partes: 150/2 = 75, 150/3 = 50 e 150/6 = 25.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Uma bonificação de <strong>R$ 260,00</strong> é dividida inversamente proporcional aos atrasos <strong>2, 3 e 4</strong>. Quanto recebe quem teve <strong>2 atrasos</strong>?',
        alts: ['R$ 60,00', 'R$ 80,00', 'R$ 100,00', 'R$ 120,00'],
        correta: 3,
        res: 'MMC(2,3,4) = 12 → pesos proporcionais a 6, 4 e 3 (soma 13). 260 ÷ 13 = 20. Para 2 atrasos: 6 × 20 = R$ 120,00.'
      }
    ]
  };

  // =========================================================================
  // [12] CAP. 16 — MÓDULOS 106 E 107 (OPENER): Grandezas diretamente proporcionais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-106-107'] = {
    titulo: 'Grandezas diretamente proporcionais',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 106 e 107',
    moduloAnterior: null,

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual é o formato do <strong>gráfico</strong> de duas grandezas diretamente proporcionais (<strong>y = k · x</strong>)?',
        svg: svgGrafico('Gráfico linear passando pela origem (0,0)', 'reta', 'y = k · x', 'x', 'y', ['Semirreta saindo', 'da origem (0, 0)']),
        alts: [
          'Uma curva em forma de hipérbole.',
          'Uma semirreta que passa pela origem (0, 0).',
          'Uma reta que nunca toca a origem.',
          'Um círculo.'
        ],
        correta: 1,
        res: 'Em grandezas diretamente proporcionais, x = 0 implica y = 0 e a razão y/x é constante, formando uma reta pela origem.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Duas grandezas são diretamente proporcionais quando, ao <strong>dobrar</strong> uma delas, a outra:',
        alts: ['também dobra.', 'reduz à metade.', 'permanece igual.', 'aumenta em 2 unidades.'],
        correta: 0,
        res: 'Na proporcionalidade direta, ambas variam pelo mesmo fator multiplicativo.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual par de grandezas é <strong>diretamente proporcional</strong>?',
        alts: [
          'Velocidade média e tempo para a mesma viagem.',
          'Idade de uma pessoa e sua altura.',
          'Quantidade de cadernos idênticos e valor total pago (sem desconto).',
          'Número de operários e tempo para concluir uma obra.'
        ],
        correta: 2,
        res: 'Comprando o dobro de cadernos idênticos, paga-se o dobro do valor.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma grandeza obedece à lei <strong>y = 4 · x</strong>. Quando <strong>x = 6</strong>, qual é o valor de <strong>y</strong>?',
        alts: ['10', '16', '20', '24'],
        correta: 3,
        res: 'y = 4 × 6 = 24.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na lei <strong>y = k · x</strong>, a constante <strong>k</strong> é encontrada dividindo:',
        alts: ['y ÷ x (com x ≠ 0).', 'y + x.', 'y · x.', 'y − x.'],
        correta: 0,
        res: 'Dividindo ambos os lados por x, obtemos k = y/x.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Se <strong>3 kg</strong> de maçãs custam <strong>R$ 18,00</strong>, quanto custarão <strong>5 kg</strong> (proporção direta)?',
        alts: ['R$ 24,00', 'R$ 28,00', 'R$ 30,00', 'R$ 36,00'],
        correta: 2,
        res: 'Preço por kg: 18 ÷ 3 = R$ 6,00. Para 5 kg: 5 × 6 = R$ 30,00.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Observe o gráfico de uma corrida de táxi com <strong>taxa fixa (bandeirada)</strong>. Essa relação é diretamente proporcional?',
        svg: svgGrafico('Reta que corta o eixo y acima do zero', 'nao_origem', 'Custo com taxa fixa', 'km', 'R$', ['Reta NÃO passa', 'pela origem (0, 0)']),
        alts: [
          'Não, porque a reta não passa pela origem (0, 0).',
          'Sim, porque é uma linha reta.',
          'Sim, porque o preço aumenta.',
          'Não, porque deveria ser uma hipérbole.'
        ],
        correta: 0,
        res: 'Com taxa fixa (y = kx + b, b ≠ 0), dobrar os km não dobra o preço total e o ponto (0, 0) não pertence ao gráfico.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Na tabela de duas grandezas diretamente proporcionais, qual valor substitui a interrogação?',
        svg: svgTabela('Tabela x: 2, 5, 8 e y: 14, ?, 56', 'GRANDEZAS DIRETAS (y = k·x)', 'x', 'y', [['2', '14'], ['5', '?'], ['8', '56']]),
        alts: ['28', '30', '42', '35'],
        correta: 3,
        res: 'k = 14 ÷ 2 = 7 (e 56 ÷ 8 = 7). Para x = 5: y = 5 × 7 = 35.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'O <strong>perímetro</strong> de um quadrado e a medida de seu <strong>lado</strong> são grandezas diretamente proporcionais porque:',
        alts: [
          'P = L², sempre quadrático.',
          'P = 4 · L, razão constante k = 4.',
          'P = L + 4, soma constante.',
          'o lado diminui quando o perímetro aumenta.'
        ],
        correta: 1,
        res: 'Como P = 4 · L, a razão P/L é sempre 4 (constante).'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um carro em velocidade constante percorre <strong>140 km</strong> em <strong>2 h</strong>. Qual é a constante <strong>k</strong> em <strong>d = k · t</strong>?',
        alts: ['60 km/h', '280 km/h', '70 km/h', '142 km/h'],
        correta: 2,
        res: 'k = d ÷ t = 140 ÷ 2 = 70 km/h.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Uma máquina produz <strong>180 garrafas</strong> em <strong>3 horas</strong>, mantendo ritmo constante. Quantas garrafas produzirá em <strong>7 horas</strong>?',
        alts: ['360 garrafas', '420 garrafas', '450 garrafas', '480 garrafas'],
        correta: 1,
        res: 'k = 180 ÷ 3 = 60 garrafas/h. Em 7 h: 7 × 60 = 420 garrafas.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Duas grandezas positivas <strong>x</strong> e <strong>y</strong> crescem juntas: quando x = 2, y = 4; quando x = 4, y = 16. Elas são diretamente proporcionais?',
        alts: [
          'Sim, pois ambas aumentam.',
          'Sim, pois x dobrou.',
          'Sim, pois y é sempre par.',
          'Não, pois a razão y/x mudou (2 ≠ 4).'
        ],
        correta: 3,
        res: 'Para x = 2: y/x = 4/2 = 2. Para x = 4: y/x = 16/4 = 4. A razão não é constante (aqui y = x²).'
      }
    ]
  };

  // =========================================================================
  // [13] CAP. 16 — MÓDULOS 108 E 109: Grandezas inversamente proporcionais
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-108-109'] = {
    titulo: 'Grandezas inversamente proporcionais',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 108 e 109',
    moduloAnterior: 'Grandezas diretamente proporcionais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 106 e 107',
      titulo: 'O Essencial: Grandezas Diretamente Proporcionais',
      mapaSvg: svgMapa(
        'Mapa mental: Grandezas diretamente proporcionais',
        'Grandezas Diretas',
        'y = k · x',
        ['1. VARIAÇÃO', 'Dobra x → dobra y', 'Mesmo fator multiplicativo'],
        ['2. CONSTANTE k', 'Quociente y/x = k', 'Sempre igual (x ≠ 0)'],
        ['3. GRÁFICO', 'Semirreta pela origem', 'O ponto (0, 0) é obrigatório'],
        ['4. EXEMPLO E ARMADILHA', 'Cadernos × preço (SIM)', 'Taxa fixa (y = kx + b): NÃO']
      ),
      pontos: [
        'Grandezas <strong>diretamente proporcionais</strong> seguem <strong>y = k · x</strong> (quociente constante).',
        'O gráfico é sempre uma <strong>reta que passa pela origem (0, 0)</strong>.',
        'Crescer junto não basta: confirme sempre se a <strong>razão y/x</strong> é constante.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual ponto deve <strong>obrigatoriamente</strong> pertencer ao gráfico de duas grandezas diretamente proporcionais?',
        alts: ['(1, 1)', '(0, 1)', '(0, 0)', '(1, 0)'],
        correta: 2,
        res: 'Em y = k · x, quando x = 0 temos y = 0; portanto, a reta passa pela origem (0, 0).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Em <strong>y = 6 · x</strong>, se <strong>x = 4</strong>, então <strong>y</strong> é igual a:',
        alts: ['24', '10', '18', '30'],
        correta: 0,
        res: 'y = 6 × 4 = 24.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Se <strong>2 L</strong> de tinta pintam <strong>16 m²</strong>, quantos metros quadrados pintam <strong>3 L</strong> da mesma tinta?',
        alts: ['20 m²', '24 m²', '18 m²', '32 m²'],
        correta: 1,
        res: 'k = 16 ÷ 2 = 8 m²/L. Em 3 L: 3 × 8 = 24 m².'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Quando o número de operários <strong>dobra</strong> em uma mesma obra, o tempo necessário para terminá-la:',
        alts: ['também dobra.', 'permanece o mesmo.', 'quadruplica.', 'reduz à metade.'],
        correta: 3,
        res: 'Mais pessoas no mesmo serviço reduzem o tempo na mesma razão inversa.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Em grandezas <strong>inversamente</strong> proporcionais, qual operação entre <strong>x</strong> e <strong>y</strong> é constante?',
        alts: ['Multiplicação (x · y = k).', 'Divisão (y ÷ x = k).', 'Adição (x + y = k).', 'Subtração (y − x = k).'],
        correta: 0,
        res: 'Grandezas inversamente proporcionais obedecem a x · y = k (produto constante).'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'Uma reta que começa em <strong>(0, 5)</strong> e sobe representa grandezas diretamente proporcionais?',
        alts: [
          'Sim, pois é crescente.',
          'Sim, pois é uma reta.',
          'Não, pois não passa por (0, 0).',
          'Não, pois é uma hipérbole.'
        ],
        correta: 2,
        res: 'Sem passar por (0, 0), não há proporcionalidade direta.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Se <strong>x · y = 36</strong> e <strong>x = 9</strong>, qual é o valor de <strong>y</strong>?',
        alts: ['3', '4', '6', '27'],
        correta: 1,
        res: 'y = 36 ÷ 9 = 4.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Qual formato tem o gráfico de duas grandezas inversamente proporcionais (<strong>x · y = k</strong>)?',
        alts: [
          'Reta vertical.',
          'Reta passando por (0, 0).',
          'Reta horizontal.',
          'Curva decrescente chamada hipérbole.'
        ],
        correta: 3,
        res: 'Como x e y não podem ser zero (com k > 0), os pontos formam uma curva chamada hipérbole.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Observe o gráfico abaixo. Que tipo de relação entre <strong>x</strong> e <strong>y</strong> ele representa?',
        svg: svgGrafico('Curva hipérbole no 1º quadrante', 'hiperbole', 'x · y = k', 'x', 'y', ['Curva hipérbole', 'produto constante']),
        alts: [
          'Grandezas diretamente proporcionais.',
          'Grandezas inversamente proporcionais.',
          'Relação constante sem variação.',
          'Taxa fixa sem proporcionalidade.'
        ],
        correta: 1,
        res: 'A curva decrescente que se aproxima dos eixos sem tocá-los é uma hipérbole, típica de x · y = k.'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na proporcionalidade inversa, se uma grandeza for multiplicada por <strong>3</strong>, a outra será:',
        alts: ['dividida por 3.', 'multiplicada por 3.', 'subtraída de 3.', 'mantida igual.'],
        correta: 0,
        res: 'Para manter x · y = k, multiplicar x por 3 exige dividir y por 3.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Qual par de grandezas é <strong>inversamente proporcional</strong>?',
        alts: [
          'Quantidade de pães e valor a pagar.',
          'Lado do quadrado e seu perímetro.',
          'Velocidade média e tempo para percorrer a mesma distância.',
          'Horas trabalhadas e salário (por hora).'
        ],
        correta: 2,
        res: 'Velocidade × tempo = distância (constante).'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Uma equipe de <strong>4 operários</strong> constrói um muro em <strong>12 dias</strong>. Em quantos dias <strong>6 operários</strong> construiriam o mesmo muro?',
        alts: ['18 dias', '10 dias', '6 dias', '8 dias'],
        correta: 3,
        res: 'k = 4 × 12 = 48 operários·dia. Para 6 operários: 48 ÷ 6 = 8 dias.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Sabendo que <strong>x</strong> e <strong>y</strong> são inversamente proporcionais com <strong>k = 24</strong>, se <strong>x = 3</strong> então <strong>y</strong> vale:',
        alts: ['8', '6', '12', '72'],
        correta: 0,
        res: '3 · y = 24 ⇒ y = 8.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Por que a curva da hipérbole (<strong>x · y = 24</strong>) <strong>nunca</strong> toca os eixos x e y?',
        alts: [
          'Porque x e y só podem ser ímpares.',
          'Porque os eixos são negativos.',
          'Porque, se x = 0 ou y = 0, o produto seria 0 (e não 24).',
          'Porque o gráfico não cabe na folha.'
        ],
        correta: 2,
        res: 'Um produto diferente de zero exige que ambos os fatores sejam diferentes de zero.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Complete o valor ausente na tabela de grandezas <strong>inversamente proporcionais</strong>:',
        svg: svgTabela('Tabela x: 2, 4, 8 e y: 20, ?, 5', 'GRANDEZAS INVERSAS (x·y = k)', 'x', 'y', [['2', '20'], ['4', '?'], ['8', '5']]),
        alts: ['10', '15', '12', '8'],
        correta: 0,
        res: 'k = 2 × 20 = 40 (e 8 × 5 = 40). Logo, para x = 4: y = 40 ÷ 4 = 10.'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um tanque tem <strong>2 torneiras idênticas</strong> abertas. Se abrirmos <strong>4 torneiras</strong> idênticas às primeiras, o tempo para encher o tanque:',
        alts: [
          'dobra.',
          'diminui em 2 minutos.',
          'fica 4 vezes menor.',
          'cai pela metade.'
        ],
        correta: 3,
        res: 'O número de torneiras dobrou (2 → 4); portanto, o tempo cai pela metade.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um retângulo tem área fixa de <strong>36 cm²</strong>. Se aumentarmos a base, o que acontece com a altura?',
        alts: [
          'Também aumenta.',
          'Diminui de forma inversamente proporcional (base × altura = 36).',
          'Permanece constante.',
          'Passa a ser maior que 36 cm.'
        ],
        correta: 1,
        res: 'Com área fixa (b · h = 36), base e altura são grandezas inversamente proporcionais.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Para embalar certa quantidade de livros, <strong>5 pessoas</strong> levam <strong>6 horas</strong>. Em quanto tempo <strong>10 pessoas</strong> fazem o mesmo trabalho?',
        alts: ['12 horas', '4 horas', '3 horas', '2 horas'],
        correta: 2,
        res: '5 × 6 = 30. Com 10 pessoas: 30 ÷ 10 = 3 horas.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um carro a <strong>60 km/h</strong> faz uma viagem em <strong>4 horas</strong>. Quanto ele precisa <strong>aumentar</strong> na velocidade para fazer a mesma viagem em <strong>3 horas</strong>?',
        alts: ['10 km/h', '20 km/h', '30 km/h', '80 km/h'],
        correta: 1,
        res: 'Distância = 60 × 4 = 240 km. Para 3 h: v = 240 ÷ 3 = 80 km/h. Aumento necessário: 80 − 60 = 20 km/h.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: '<strong>Duas</strong> torneiras iguais enchem um reservatório em <strong>6 horas</strong>. Em quantas horas <strong>três</strong> dessas torneiras encheriam o mesmo reservatório?',
        alts: ['2 horas', '3 horas', '5 horas', '4 horas'],
        correta: 3,
        res: 'k = 2 × 6 = 12 torneiras·hora. Com 3 torneiras: 12 ÷ 3 = 4 horas.'
      }
    ]
  };

  // =========================================================================
  // [14] CAP. 16 — MÓDULO 110: Situações-problema sobre proporção
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-110'] = {
    titulo: 'Situações-problema sobre proporção',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 110',
    moduloAnterior: 'Grandezas inversamente proporcionais',

    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 108 e 109',
      titulo: 'O Essencial: Grandezas Inversamente Proporcionais',
      mapaSvg: svgMapa(
        'Mapa mental: Grandezas inversamente proporcionais',
        'Grandezas Inversas',
        'x · y = k',
        ['1. VARIAÇÃO', 'Dobra x → metade de y', 'Fatores inversos'],
        ['2. CONSTANTE k', 'Produto x · y = k', 'Sempre igual na tabela'],
        ['3. GRÁFICO', 'Curva hipérbole', 'Não toca os eixos (x, y ≠ 0)'],
        ['4. EXEMPLOS CLÁSSICOS', 'Velocidade × tempo', 'Operários × dias de obra']
      ),
      pontos: [
        'Grandezas <strong>inversamente proporcionais</strong> têm <strong>produto constante</strong>: <strong>x · y = k</strong>.',
        'Seu gráfico é uma <strong>hipérbole</strong> decrescente no 1º quadrante.',
        'Velocidade × tempo (mesma distância) e operários × dias (mesma obra) são exemplos clássicos.'
      ]
    },

    abertura: [
      {
        id: 'ab-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Qual fórmula diferencia grandezas <strong>inversas</strong> de grandezas <strong>diretas</strong>?',
        alts: ['Inversa: x · y = k', 'Inversa: y = k · x', 'Inversa: y = x + k', 'Inversa: x/y = k'],
        correta: 0,
        res: 'Diretas têm quociente constante (y/x = k); inversas têm produto constante (x · y = k).'
      },
      {
        id: 'ab-02', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'Se <strong>3 torneiras</strong> enchem um tanque em <strong>8 horas</strong>, em quanto tempo <strong>6 torneiras</strong> iguais enchem o mesmo tanque?',
        alts: ['16 horas', '6 horas', '4 horas', '2 horas'],
        correta: 2,
        res: 'Dobrando o número de torneiras, o tempo cai pela metade: 4 horas.'
      },
      {
        id: 'ab-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_REV, tempo: 30,
        q: 'O gráfico em forma de <strong>hipérbole</strong> indica qual tipo de proporcionalidade?',
        alts: ['Direta.', 'Inversa.', 'Não proporcional.', 'Constante.'],
        correta: 1,
        res: 'A hipérbole representa x · y = k (proporcionalidade inversa).'
      },
      {
        id: 'ab-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Antes de resolver uma situação-problema com regra de três, qual é a <strong>primeira pergunta</strong> obrigatória?',
        alts: [
          'Qual é a média dos números?',
          'O resultado é par?',
          'Qual é o MMC dos dados?',
          'As grandezas são diretas, inversas ou não proporcionais?'
        ],
        correta: 3,
        res: 'Nunca aplique regra de três sem antes diagnosticar se existe proporcionalidade e de qual tipo.'
      },
      {
        id: 'ab-05', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 30,
        q: 'Na convenção das setas, grandezas <strong>diretamente</strong> proporcionais têm setas:',
        alts: ['no mesmo sentido.', 'em sentidos opostos.', 'sempre na horizontal.', 'inexistentes.'],
        correta: 0,
        res: 'Direta: setas iguais (ambas sobem ou ambas descem). Inversa: setas opostas.'
      },
      {
        id: 'ab-06', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Se duas grandezas <strong>não</strong> são proporcionais (como idade e altura), o uso da regra de três:',
        alts: [
          'dá sempre a resposta exata.',
          'só falha para idades maiores que 50.',
          'gera resultados falsos e não deve ser aplicado.',
          'funciona se invertermos as setas.'
        ],
        correta: 2,
        res: 'A regra de três só vale quando existe proporcionalidade direta ou inversa.'
      },
      {
        id: 'ab-07', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_REV, tempo: 60,
        q: 'A <strong>80 km/h</strong> uma viagem dura <strong>3 h</strong>. A <strong>60 km/h</strong>, ela duraria:',
        alts: ['2 h 15 min', '4 h', '3 h 30 min', '5 h'],
        correta: 1,
        res: 'Distância = 80 × 3 = 240 km. A 60 km/h: 240 ÷ 60 = 4 h.'
      },
      {
        id: 'ab-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_RES, tempo: 60,
        q: 'Qual situação abaixo é um exemplo de grandezas <strong>NÃO</strong> proporcionais?',
        alts: [
          'Distância e tempo a velocidade constante.',
          'Massa de frutas e preço sem desconto.',
          'Velocidade e tempo em um mesmo trajeto.',
          'Tempo de estudo e nota obtida em uma prova.'
        ],
        correta: 3,
        res: 'Estudar o dobro do tempo não garante exatamente o dobro da nota.'
      }
    ],

    fechamento: [
      {
        id: 'fe-01', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Classifique a relação: <strong>“Número de fotocópias e valor total pago (preço unitário fixo)”</strong>.',
        alts: ['Inversamente proporcional.', 'Diretamente proporcional.', 'Não proporcional.', 'Impossível classificar.'],
        correta: 1,
        res: 'Dobrando o número de fotocópias, dobra o valor pago (semirreta pela origem).'
      },
      {
        id: 'fe-02', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Classifique a relação: <strong>“Número de gols de um time e minutos jogados”</strong>.',
        alts: ['Não proporcional.', 'Diretamente proporcional.', 'Inversamente proporcional.', 'Sempre constante.'],
        correta: 0,
        res: 'Os gols não acontecem em taxa constante ao longo da partida.'
      },
      {
        id: 'fe-03', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Classifique a relação: <strong>“Número de animais e dias que a mesma ração dura”</strong>.',
        alts: ['Diretamente proporcional.', 'Não proporcional.', 'Inversamente proporcional.', 'Sempre igual a 10.'],
        correta: 2,
        res: 'Dobrando o número de animais, a mesma quantidade de ração dura metade dos dias.'
      },
      {
        id: 'fe-04', nivel: 'facil', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Na convenção de diagnóstico rápido, grandezas <strong>inversamente proporcionais</strong> recebem setas:',
        alts: ['no mesmo sentido.', 'paralelas e iguais.', 'nulas.', 'em sentidos opostos.'],
        correta: 3,
        res: 'Enquanto uma grandeza cresce (↑), a outra decresce (↓) na razão inversa.'
      },
      {
        id: 'fe-05', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Um atleta mantém ritmo constante e percorre <strong>6 km</strong> em <strong>30 minutos</strong>. Em <strong>45 minutos</strong> percorrerá:',
        alts: ['9 km', '8 km', '10 km', '12 km'],
        correta: 0,
        res: 'Grandezas diretas: 6 km / 30 min = 0,2 km/min. Em 45 min: 45 × 0,2 = 9 km.'
      },
      {
        id: 'fe-06', nivel: 'facil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 30,
        q: 'Para ler um livro, <strong>20 folhas por dia</strong> levam <strong>12 dias</strong>. Lendo <strong>30 folhas por dia</strong>, levará:',
        alts: ['18 dias', '10 dias', '8 dias', '6 dias'],
        correta: 2,
        res: 'Grandezas inversas: k = 20 × 12 = 240 folhas. A 30 folhas por dia: 240 ÷ 30 = 8 dias.'
      },
      {
        id: 'fe-07', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Observe a tabela do lado e da área de um quadrado. Essa relação é diretamente proporcional?',
        svg: svgTabela('Lado (1, 2, 3) e Área (1, 4, 9)', 'LADO × ÁREA DO QUADRADO', 'Lado (cm)', 'Área (cm²)', [['1', '1'], ['2', '4'], ['3', '9']]),
        alts: [
          'Não, pois a razão Área/Lado muda (1, 2, 3).',
          'Sim, pois ambas crescem juntas.',
          'Sim, pois é um quadrado.',
          'É inversamente proporcional.'
        ],
        correta: 0,
        res: 'Dobrando o lado, a área quadruplica (1→4). A razão Área/Lado não é constante (A = L²).'
      },
      {
        id: 'fe-08', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Classifique: <strong>“Valor da conta de energia elétrica = taxa mínima fixa + consumo em kWh”</strong>.',
        alts: [
          'Diretamente proporcional.',
          'Inversamente proporcional.',
          'Sempre constante.',
          'Não proporcional (por causa da taxa fixa).'
        ],
        correta: 3,
        res: 'A presença de uma parcela fixa faz com que dobrar o consumo não dobre a conta.'
      },
      {
        id: 'fe-09', nivel: 'media', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Uma receita para <strong>4 pessoas</strong> pede <strong>300 g</strong> de farinha. Para <strong>6 pessoas</strong>, quantos gramas são necessários?',
        alts: ['400 g', '450 g', '500 g', '600 g'],
        correta: 1,
        res: 'Grandezas diretas: 300 ÷ 4 = 75 g por pessoa. Para 6 pessoas: 6 × 75 = 450 g.'
      },
      {
        id: 'fe-10', nivel: 'media', tipo: 'conceitual', origem: ORIG, origemLabel: LBL_FEC, tempo: 60,
        q: 'Um aluno afirmou: <em>“Se 1 pintor pinta uma parede em 6 h, então 2 pintores pintam em 12 h”</em>. Qual foi o erro dele?',
        alts: [
          'Não houve erro algum.',
          'Ele deveria somar 6 + 2 = 8.',
          'Ele tratou como direta uma situação inversamente proporcional (o certo é 3 h).',
          'Ele esqueceu de multiplicar por 100.'
        ],
        correta: 2,
        res: 'Mais pintores reduzem o tempo na mesma razão: 6 ÷ 2 = 3 h.'
      },
      {
        id: 'fe-11', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: 'Um estacionamento cobra <strong>R$ 5,00</strong> de entrada mais <strong>R$ 4,00 por hora</strong>. Um carro ficou <strong>2 h</strong> (pagou R$ 13,00). Se ficasse <strong>4 h</strong> (o dobro do tempo), pagaria quanto?',
        alts: ['R$ 26,00 (dobro)', 'R$ 21,00 (não é o dobro)', 'R$ 20,00', 'R$ 18,00'],
        correta: 1,
        res: 'Para 4 h: 5 + 4 × 4 = R$ 21,00. Como 21 ≠ 26, a relação não é proporcional devido à taxa fixa.'
      },
      {
        id: 'fe-12', nivel: 'dificil', tipo: 'procedimental', origem: ORIG, origemLabel: LBL_FEC, tempo: 90,
        q: '<strong>6 pintores</strong> pintam <strong>1 parede</strong> em <strong>4 dias</strong>. Se apenas <strong>3 pintores</strong> trabalharem para pintar <strong>2 paredes</strong> idênticas, em quantos dias terminarão?',
        alts: ['4 dias', '8 dias', '12 dias', '16 dias'],
        correta: 3,
        res: 'Metade dos pintores (6 → 3) dobra o tempo para 1 parede (4 → 8 dias, inversa). Dobro de paredes (1 → 2) dobra novamente o tempo (8 → 16 dias, direta).'
      }
    ]
  };
})();
