/* =========================================================================
   CMAT — Banco Dedicado da Arena ao Vivo (7º Ano • Coleção Infinito 2027)
   Livro 5 • Entre redes e relações • Parte B (índices 15..28 do catálogo L5)
   Módulos incluídos (14):
     Cap. 16 (Mat): 111–112, 113–114, 115
     Cap. 17 (Mat): 116–117 (opener), 118–119, 120
     Cap. 18 (Mat): 121–122 (opener), 123–124, 125
     Cap. 5  (Geo): geo-18 (opener), geo-19
     Cap. 6  (Geo): geo-22 (opener), geo-23, geo-24
   NOTA: PDFs do Livro 5 ainda não disponíveis — TODAS as questões possuem
         origem: 'provisoria_sem_pdf'. Baseadas nos títulos, subtítulos e
         estruturas reais das páginas HTML em 7ano/livro-5/.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};

(function () {
  'use strict';

  var FONT = '-apple-system,Segoe UI,sans-serif';
  var WM_Q = '<text x="412" y="138" text-anchor="end" font-family="' + FONT + '" font-size="9.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';
  var WM_MAPA = '<text x="846" y="268" text-anchor="end" font-family="' + FONT + '" font-size="10.5" font-weight="600" fill="#64748b" opacity="0.72">Prof. Pedro Ivo Brasil</text>';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function svgWrap(aria, body) {
    return '<svg viewBox="0 0 420 144" width="420" height="144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' +
      '<rect x="0" y="0" width="420" height="144" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>' +
      body + WM_Q + '</svg>';
  }

  // Mapa mental 860x278 (4 ramos + nó central + marca d'água)
  function svgMapa(aria, c1, c2, ramos) {
    var cores = [
      { l: '#2563EB', bg: '#EFF6FF', bd: '#3B82F6', t: '#1D4ED8', s: '#1E40AF' },
      { l: '#7C3AED', bg: '#F5F3FF', bd: '#8B5CF6', t: '#6D28D9', s: '#5B21B6' },
      { l: '#059669', bg: '#ECFDF5', bd: '#10B981', t: '#047857', s: '#065F46' },
      { l: '#D97706', bg: '#FFFBEB', bd: '#F59E0B', t: '#B45309', s: '#92400E' }
    ];
    var caixas = [
      { x: 26, y: 24, cx: 132 },
      { x: 26, y: 168, cx: 132 },
      { x: 622, y: 24, cx: 728 },
      { x: 622, y: 168, cx: 728 }
    ];
    var paths =
      '<path d="M 355 126 C 285 110, 268 72, 238 66" stroke="' + cores[0].l + '"/>' +
      '<path d="M 355 152 C 285 168, 268 205, 238 212" stroke="' + cores[1].l + '"/>' +
      '<path d="M 505 126 C 575 110, 592 72, 622 66" stroke="' + cores[2].l + '"/>' +
      '<path d="M 505 152 C 575 168, 592 205, 622 212" stroke="' + cores[3].l + '"/>';
    var nodes = '';
    for (var i = 0; i < 4; i++) {
      var r = ramos[i];
      var b = caixas[i];
      var k = cores[i];
      nodes +=
        '<rect x="' + b.x + '" y="' + b.y + '" width="212" height="84" rx="12" fill="' + k.bg + '" stroke="' + k.bd + '" stroke-width="2"/>' +
        '<text x="' + b.cx + '" y="' + (b.y + 25) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="900" fill="' + k.t + '">' + esc(r[0]) + '</text>' +
        '<text x="' + b.cx + '" y="' + (b.y + 47) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="600" fill="#1E293B">' + esc(r[1]) + '</text>' +
        '<text x="' + b.cx + '" y="' + (b.y + 68) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="' + k.s + '">' + esc(r[2]) + '</text>';
    }
    return '<svg viewBox="0 0 860 278" width="860" height="278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(aria) + '">' +
      '<rect x="0" y="0" width="860" height="278" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>' +
      '<g fill="none" stroke-width="3" stroke-linecap="round">' + paths + '</g>' +
      '<rect x="330" y="96" width="200" height="86" rx="18" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="2.5"/>' +
      '<text x="430" y="131" text-anchor="middle" font-family="' + FONT + '" font-size="17" font-weight="900" fill="#FFFFFF">' + esc(c1) + '</text>' +
      '<text x="430" y="157" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="700" fill="#DBEAFE">' + esc(c2) + '</text>' +
      nodes + WM_MAPA + '</svg>';
  }

  // Tabela para grandezas / regra de três
  function svgTabela(aria, titulo, cols, r1, r2, cor) {
    var n = cols.length;
    var w = Math.floor(356 / n);
    var x0 = Math.floor((420 - w * n) / 2);
    var body = '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#1e293b">' + esc(titulo) + '</text>';
    body += '<rect x="' + x0 + '" y="30" width="' + (w * n) + '" height="28" rx="6" fill="' + (cor || '#1d4ed8') + '"/>';
    body += '<rect x="' + x0 + '" y="58" width="' + (w * n) + '" height="30" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>';
    body += '<rect x="' + x0 + '" y="88" width="' + (w * n) + '" height="30" rx="0" fill="#eff6ff" stroke="#cbd5e1" stroke-width="1.2"/>';
    for (var i = 0; i < n; i++) {
      var cx = x0 + w * i + w / 2;
      if (i > 0) {
        body += '<line x1="' + (x0 + w * i) + '" y1="30" x2="' + (x0 + w * i) + '" y2="118" stroke="#cbd5e1" stroke-width="1.2"/>';
      }
      body += '<text x="' + cx + '" y="49" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#ffffff">' + esc(cols[i]) + '</text>';
      body += '<text x="' + cx + '" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="700" fill="#0f172a">' + esc(r1[i]) + '</text>';
      var isX = String(r2[i]).indexOf('x') !== -1 || String(r2[i]).indexOf('?') !== -1;
      body += '<text x="' + cx + '" y="108" text-anchor="middle" font-family="' + FONT + '" font-size="13.5" font-weight="800" fill="' + (isX ? '#b45309' : '#1e3a8a') + '">' + esc(r2[i]) + '</text>';
    }
    return svgWrap(aria, body);
  }

  // Cartão de fórmula ou relação central
  function svgCard(aria, kicker, mainTxt, subTxt, bg, bd, tx) {
    return svgWrap(aria,
      '<rect x="34" y="20" width="352" height="100" rx="12" fill="' + (bg || '#eff6ff') + '" stroke="' + (bd || '#3b82f6') + '" stroke-width="2"/>' +
      '<text x="210" y="42" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="800" fill="' + (tx || '#1d4ed8') + '">' + esc(kicker) + '</text>' +
      '<text x="210" y="76" text-anchor="middle" font-family="' + FONT + '" font-size="23" font-weight="900" fill="#0f172a">' + esc(mainTxt) + '</text>' +
      '<text x="210" y="104" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="700" fill="#334155">' + esc(subTxt) + '</text>'
    );
  }

  // Gráfico de barras simples (2 ou 3 barras)
  function svgBarras(aria, titulo, itens) {
    var n = itens.length;
    var maxV = 1;
    for (var i = 0; i < n; i++) { if (itens[i].v > maxV) maxV = itens[i].v; }
    var gap = Math.floor(320 / n);
    var body = '<text x="210" y="20" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e293b">' + esc(titulo) + '</text>';
    body += '<line x1="40" y1="108" x2="380" y2="108" stroke="#64748b" stroke-width="1.8"/>';
    for (var j = 0; j < n; j++) {
      var it = itens[j];
      var bh = Math.max(12, Math.round((it.v / maxV) * 62));
      var bx = 50 + j * gap + Math.floor((gap - 64) / 2);
      var by = 108 - bh;
      body += '<rect x="' + bx + '" y="' + by + '" width="64" height="' + bh + '" rx="5" fill="' + it.cor + '"/>';
      body += '<text x="' + (bx + 32) + '" y="' + (by - 5) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#0f172a">' + esc(it.valLabel) + '</text>';
      body += '<text x="' + (bx + 32) + '" y="123" text-anchor="middle" font-family="' + FONT + '" font-size="10.5" font-weight="700" fill="#334155">' + esc(it.lbl) + '</text>';
    }
    return svgWrap(aria, body);
  }

  // Retângulo ou quadrado
  function svgRetangulo(aria, bLabel, hLabel, centro, w, h, cor) {
    var rw = w || 180;
    var rh = h || 78;
    var x = Math.floor((420 - rw) / 2);
    var y = Math.floor((124 - rh) / 2) + 4;
    return svgWrap(aria,
      '<rect x="' + x + '" y="' + y + '" width="' + rw + '" height="' + rh + '" fill="' + (cor || '#dbeafe') + '" stroke="#1d4ed8" stroke-width="2.6"/>' +
      '<rect x="' + x + '" y="' + (y + rh - 12) + '" width="12" height="12" fill="none" stroke="#1e3a8a" stroke-width="1.6"/>' +
      '<text x="210" y="' + (y + rh + 18) + '" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="800" fill="#1e3a8a">' + esc(bLabel) + '</text>' +
      '<text x="' + (x - 10) + '" y="' + (y + rh / 2 + 4) + '" text-anchor="end" font-family="' + FONT + '" font-size="12.5" font-weight="800" fill="#1e3a8a">' + esc(hLabel) + '</text>' +
      '<text x="210" y="' + (y + rh / 2 + 5) + '" text-anchor="middle" font-family="' + FONT + '" font-size="13" font-weight="800" fill="#0f172a">' + esc(centro || '') + '</text>'
    );
  }

  // Paralelogramo com altura tracejada
  function svgParalelogramo(aria, bLabel, hLabel, ladoLabel) {
    return svgWrap(aria,
      '<polygon points="120,28 310,28 270,104 80,104" fill="#dcfce7" stroke="#059669" stroke-width="2.6"/>' +
      '<line x1="120" y1="28" x2="120" y2="104" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="120" y="92" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
      '<text x="175" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="800" fill="#065f46">' + esc(bLabel) + '</text>' +
      '<text x="127" y="70" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#b91c1c">' + esc(hLabel) + '</text>' +
      (ladoLabel ? '<text x="303" y="70" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#334155">' + esc(ladoLabel) + '</text>' : '')
    );
  }

  // Trapézio com bases B, b e altura h
  function svgTrapezio(aria, bMaior, bMenor, hLabel) {
    return svgWrap(aria,
      '<polygon points="145,28 275,28 325,104 95,104" fill="#fef3c7" stroke="#d97706" stroke-width="2.6"/>' +
      '<line x1="145" y1="28" x2="145" y2="104" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="145" y="92" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
      '<text x="210" y="21" text-anchor="middle" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#92400e">' + esc(bMenor) + '</text>' +
      '<text x="210" y="122" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="800" fill="#92400e">' + esc(bMaior) + '</text>' +
      '<text x="152" y="70" font-family="' + FONT + '" font-size="12" font-weight="800" fill="#b91c1c">' + esc(hLabel) + '</text>'
    );
  }

  // Losango com diagonais D e d
  function svgLosango(aria, dMaior, dMenor) {
    return svgWrap(aria,
      '<polygon points="210,18 310,70 210,122 110,70" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.6"/>' +
      '<line x1="110" y1="70" x2="310" y2="70" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="210" y1="18" x2="210" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<text x="260" y="63" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#1e40af">' + esc(dMaior) + '</text>' +
      '<text x="218" y="45" font-family="' + FONT + '" font-size="11.5" font-weight="800" fill="#b91c1c">' + esc(dMenor) + '</text>'
    );
  }

  // Triângulo genérico (com opção de altura e rótulos)
  function svgTriangulo(aria, pts, fill, stroke, labels, extra) {
    var body = '<polygon points="' + pts + '" fill="' + (fill || '#dbeafe') + '" stroke="' + (stroke || '#1d4ed8') + '" stroke-width="2.6" stroke-linejoin="round"/>';
    if (extra) body += extra;
    for (var i = 0; i < labels.length; i++) {
      var l = labels[i];
      body += '<text x="' + l.x + '" y="' + l.y + '" text-anchor="' + (l.a || 'middle') + '" font-family="' + FONT + '" font-size="' + (l.sz || 12) + '" font-weight="800" fill="' + (l.c || '#0f172a') + '">' + esc(l.t) + '</text>';
    }
    return svgWrap(aria, body);
  }

  // Relógio analógico + digital
  function svgRelogio(aria, hora, min, rotulo) {
    var cx = 135, cy = 72, r = 46;
    var hAng = ((hora % 12) + min / 60) * 30 - 90;
    var mAng = min * 6 - 90;
    var hx = (cx + Math.cos(hAng * Math.PI / 180) * 24).toFixed(1);
    var hy = (cy + Math.sin(hAng * Math.PI / 180) * 24).toFixed(1);
    var mx = (cx + Math.cos(mAng * Math.PI / 180) * 35).toFixed(1);
    var my = (cy + Math.sin(mAng * Math.PI / 180) * 35).toFixed(1);
    var ticks = '';
    for (var t = 0; t < 12; t++) {
      var a = t * 30 * Math.PI / 180;
      ticks += '<line x1="' + (cx + Math.cos(a) * 38).toFixed(1) + '" y1="' + (cy + Math.sin(a) * 38).toFixed(1) +
        '" x2="' + (cx + Math.cos(a) * 44).toFixed(1) + '" y2="' + (cy + Math.sin(a) * 44).toFixed(1) +
        '" stroke="#475569" stroke-width="' + (t % 3 === 0 ? '2.4' : '1.2') + '"/>';
    }
    var hh = (hora < 10 ? '0' : '') + hora;
    var mm = (min < 10 ? '0' : '') + min;
    return svgWrap(aria,
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>' +
      ticks +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + hx + '" y2="' + hy + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx + '" y2="' + my + '" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#dc2626"/>' +
      '<rect x="216" y="42" width="166" height="58" rx="10" fill="#0f172a"/>' +
      '<text x="299" y="76" text-anchor="middle" font-family="ui-monospace,monospace" font-size="24" font-weight="800" fill="#38bdf8">' + hh + ':' + mm + '</text>' +
      '<text x="299" y="116" text-anchor="middle" font-family="' + FONT + '" font-size="11.5" font-weight="700" fill="#334155">' + esc(rotulo) + '</text>'
    );
  }

  // =========================================================================
  // 1) MÓDULOS 111 E 112 — Regra de três simples (Cap. 16 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-111-112'] = {
    titulo: 'Regra de três simples',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 111 e 112',
    moduloAnterior: 'Situações-problema sobre proporção',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulo 110',
      titulo: 'O Essencial: Diagnóstico de Proporcionalidade',
      mapaSvg: svgMapa(
        'Mapa mental do Módulo 110: Situações-problema sobre proporção',
        'Proporções',
        'Direta, inversa ou não?',
        [
          ['1. DIRETAS', 'Mesmo sentido (↑↑ ou ↓↓)', 'Dobrou x, dobra y'],
          ['2. INVERSAS', 'Sentidos opostos (↑↓)', 'Dobrou x, cai à metade'],
          ['3. NÃO PROPORCIONAIS', 'Taxa fixa ou idade/altura', 'Regra de três não vale!'],
          ['4. DIAGNÓSTICO', 'Cheque antes de calcular', 'Tabela + setas + lógica']
        ]
      ),
      pontos: [
        '<strong>Diretamente proporcionais:</strong> se uma grandeza multiplica por k, a outra também multiplica por k.',
        '<strong>Inversamente proporcionais:</strong> se uma multiplica por k, a outra divide por k (produto constante).',
        '<strong>Atenção à armadilha:</strong> tarifas com valor fixo e idades <strong>não</strong> formam proporção simples.'
      ]
    },
    abertura: [
      {
        id: 'm111-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 30,
        q: 'Duas grandezas são <strong>diretamente proporcionais</strong> quando:',
        alts: [
          'Ao dobrar uma, a outra reduz à metade.',
          'Ao multiplicar uma por 3, a outra também fica multiplicada por 3.',
          'A soma entre as duas nunca muda.',
          'Uma delas permanece fixa em qualquer situação.'
        ],
        correta: 1,
        res: 'Em grandezas diretamente proporcionais, a razão é constante: multiplicar uma por k multiplica a outra por k.'
      },
      {
        id: 'm111-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 30,
        q: 'No diagnóstico com setas, setas em <strong>sentidos opostos (↑ e ↓)</strong> indicam grandezas:',
        alts: [
          'Inversamente proporcionais.',
          'Diretamente proporcionais.',
          'Sem nenhuma relação matemática.',
          'Que devem ser apenas somadas.'
        ],
        correta: 0,
        res: 'Quando o aumento de uma grandeza provoca a redução proporcional da outra, elas são inversamente proporcionais.'
      },
      {
        id: 'm111-ab-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 30,
        q: 'Qual dos pares abaixo <strong>NÃO</strong> é proporcional?',
        alts: [
          'Quantidade de kg de arroz e preço total (sem desconto).',
          'Número de operários iguais e tempo para fazer um muro.',
          'Idade de uma criança e sua altura em centímetros.',
          'Distância percorrida e tempo gasto em velocidade constante.'
        ],
        correta: 2,
        res: 'O crescimento humano não ocorre em razão constante: dobrar a idade não dobra a altura.'
      },
      {
        id: 'm111-ab-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 30,
        q: 'Se <strong>2 cadernos iguais</strong> custam <strong>R$ 18,00</strong>, quanto custarão <strong>6 cadernos</strong>?',
        svg: svgTabela('Tabela de cadernos e preço', 'Compra de cadernos (direta)', ['Cadernos', 'Preço (R$)'], ['2', '18'], ['6', 'x']),
        alts: ['R$ 36,00', 'R$ 48,00', 'R$ 54,00', 'R$ 60,00'],
        correta: 2,
        res: 'A quantidade triplicou (de 2 para 6); como é direta, o preço também triplica: 18 × 3 = R$ 54,00.'
      },
      {
        id: 'm111-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 30,
        q: 'Para um mesmo percurso fixo, o que ocorre com o <strong>tempo de viagem</strong> quando a <strong>velocidade média dobra</strong>?',
        alts: ['Dobra.', 'Triplica.', 'Fica igual.', 'Cai pela metade.'],
        correta: 3,
        res: 'Velocidade e tempo são inversamente proporcionais em distância fixa: dobrar a velocidade reduz o tempo à metade.'
      },
      {
        id: 'm111-ab-06', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 60,
        q: 'Um aplicativo cobra <strong>R$ 5,00 fixos</strong> mais <strong>R$ 3,00 por km</strong>. O valor total é diretamente proporcional aos quilômetros?',
        alts: [
          'Não, pois existe uma parcela fixa que quebra a proporcionalidade.',
          'Sim, pois o valor sempre aumenta quando a distância aumenta.',
          'Sim, pois 2 km custam o dobro de 1 km.',
          'Não, pois o valor diminui conforme a distância cresce.'
        ],
        correta: 0,
        res: 'Para 2 km paga-se R$ 11,00 e para 4 km paga-se R$ 17,00 (não é o dobro). A taxa fixa impede a proporcionalidade.'
      },
      {
        id: 'm111-ab-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 60,
        q: '<strong>4 torneiras iguais</strong> enchem um tanque em <strong>6 horas</strong>. Em quanto tempo <strong>8 dessas torneiras</strong> enchem o mesmo tanque?',
        alts: ['12 horas', '4 horas', '2 horas', '3 horas'],
        correta: 3,
        res: 'São inversamente proporcionais: dobrando as torneiras (4 → 8), o tempo cai pela metade: 6 ÷ 2 = 3 horas.'
      },
      {
        id: 'm111-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 110', tempo: 60,
        q: 'A <strong>60 km/h</strong>, um ônibus faz um trajeto em <strong>2 horas</strong>. A <strong>40 km/h</strong>, quanto tempo levará no mesmo trajeto?',
        alts: ['1 h 20 min', '3 horas', '2 h 30 min', '4 horas'],
        correta: 1,
        res: 'A distância é 60 × 2 = 120 km. A 40 km/h, o tempo será 120 ÷ 40 = 3 horas.'
      }
    ],
    fechamento: [
      {
        id: 'm111-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 30,
        q: 'Qual é a <strong>sequência correta</strong> para resolver uma regra de três simples?',
        alts: [
          'Multiplicar cruzado direto, sem olhar o contexto.',
          'Organizar a tabela, checar as setas e montar a proporção.',
          'Somar os números dados e dividir por 3.',
          'Trocar todas as unidades para porcentagem.'
        ],
        correta: 1,
        res: 'A ordem segura é: montar a tabela com unidades compatíveis, analisar as setas (direta/inversa) e resolver a proporção.'
      },
      {
        id: 'm111-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 30,
        q: 'Na regra de três simples, quando as grandezas são <strong>inversamente proporcionais</strong>, devemos:',
        alts: [
          'Somar as duas colunas.',
          'Descartar a incógnita x.',
          'Inverter uma das razões antes de multiplicar cruzado.',
          'Multiplicar por zero.'
        ],
        correta: 2,
        res: 'Inverter uma das razões transforma a relação inversa em uma proporção equivalente pronta para multiplicar cruzado.'
      },
      {
        id: 'm111-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 30,
        q: 'Se <strong>3 kg de maçã</strong> custam <strong>R$ 24,00</strong>, quanto custam <strong>5 kg</strong>?',
        svg: svgTabela('Regra de três simples para maçãs', 'Tabela: Massa × Preço (↑↑)', ['Massa (kg)', 'Preço (R$)'], ['3', '24'], ['5', 'x']),
        alts: ['R$ 30,00', 'R$ 36,00', 'R$ 42,00', 'R$ 40,00'],
        correta: 3,
        res: 'Cada kg custa 24 ÷ 3 = R$ 8,00. Para 5 kg: 5 × 8 = R$ 40,00 (ou 3x = 120 ⇒ x = 40).'
      },
      {
        id: 'm111-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 30,
        q: 'Contratar <strong>mais pedreiros</strong> com o mesmo ritmo para levantar o mesmo muro faz o tempo total:',
        alts: [
          'Diminuir (grandezas inversas).',
          'Aumentar (grandezas diretas).',
          'Ficar igual sempre.',
          'Crescer ao quadrado.'
        ],
        correta: 0,
        res: 'Mais trabalhadores dividindo o mesmo trabalho reduzem o tempo necessário: relação inversamente proporcional.'
      },
      {
        id: 'm111-fe-05', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 30,
        q: 'Uma máquina embala <strong>120 caixas em 4 horas</strong>. Mantendo o ritmo, quantas caixas embala em <strong>7 horas</strong>?',
        alts: ['180 caixas', '210 caixas', '240 caixas', '200 caixas'],
        correta: 1,
        res: 'Grandezas diretas: 120 ÷ 4 = 30 caixas/h. Em 7 h: 30 × 7 = 210 caixas.'
      },
      {
        id: 'm111-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 30,
        q: 'Antes de montar a proporção na tabela, é indispensável garantir que os valores de cada coluna estejam:',
        alts: [
          'Todos negativos.',
          'Em ordem decrescente.',
          'Na mesma unidade de medida.',
          'Arredondados para dezenas.'
        ],
        correta: 2,
        res: 'Não se compara horas com minutos ou metros com centímetros diretamente: cada coluna exige uma única unidade.'
      },
      {
        id: 'm111-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 60,
        q: '<strong>6 operários</strong> concluem um serviço em <strong>10 dias</strong>. Quantos dias levariam <strong>15 operários</strong> iguais?',
        svg: svgTabela('Operários e dias', 'Relação Inversa (↑↓)', ['Operários', 'Dias'], ['6', '10'], ['15', 'x'], '#7c3aed'),
        alts: ['4 dias', '5 dias', '6 dias', '25 dias'],
        correta: 0,
        res: 'Inversa: 15 · x = 6 · 10 ⇒ 15x = 60 ⇒ x = 4 dias.'
      },
      {
        id: 'm111-fe-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 60,
        q: 'Um aluno dobrou a receita de um bolo e também <strong>dobrou o tempo de forno</strong> usando regra de três. O raciocínio está correto?',
        alts: [
          'Sim, porque toda situação de cozinha é direta.',
          'Sim, porque o forno é inversamente proporcional à massa.',
          'Não, pois o tempo de assar não dobra proporcionalmente ao dobrar a receita.',
          'Não, pois o tempo de forno deveria cair pela metade.'
        ],
        correta: 2,
        res: 'Ingredientes crescem proporcionalmente, mas o tempo de forno não segue a mesma proporção direta.'
      },
      {
        id: 'm111-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 60,
        q: 'Um automóvel percorre <strong>14 km com 1 litro</strong> de combustível. Para percorrer <strong>350 km</strong>, quantos litros serão necessários?',
        alts: ['20 L', '24 L', '28 L', '25 L'],
        correta: 3,
        res: 'Grandezas diretas: x = 350 ÷ 14 = 25 litros.'
      },
      {
        id: 'm111-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 60,
        q: 'Qual alternativa mostra uma proporção <strong>correta</strong> após montar a tabela direta com 4 → 12 e x → 18?',
        alts: ['4/x = 18/12', '4/x = 12/18', '4 · x = 12 · 18', 'x/12 = 18/4'],
        correta: 1,
        res: 'Em grandezas diretas, mantemos a ordem nas duas razões: 4/x = 12/18 (resultando em x = 6).'
      },
      {
        id: 'm111-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 90,
        q: 'Uma torneira com vazão de <strong>12 L/min</strong> enche uma caixa-d’água em <strong>25 minutos</strong>. Se a vazão cair para <strong>10 L/min</strong>, em quanto tempo encherá?',
        alts: ['30 minutos', '21 minutos', '28 minutos', '35 minutos'],
        correta: 0,
        res: 'Inversa: 10 · x = 12 · 25 ⇒ 10x = 300 ⇒ x = 30 minutos.'
      },
      {
        id: 'm111-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 111–112', tempo: 90,
        q: 'Uma gráfica imprime um lote em <strong>8 horas</strong> usando <strong>9 impressoras</strong>. Para terminar em <strong>6 horas</strong>, quantas impressoras <strong>a mais</strong> precisará?',
        alts: ['12 impressoras', '2 impressoras', '4 impressoras', '3 impressoras'],
        correta: 3,
        res: 'Inversa: 6 · x = 9 · 8 ⇒ x = 12 impressoras no total. Como já há 9, faltam 12 − 9 = 3 impressoras a mais.'
      }
    ]
  };

  // =========================================================================
  // 2) MÓDULOS 113 E 114 — Regra de três composta (Cap. 16 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-113-114'] = {
    titulo: 'Regra de três composta',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 113 e 114',
    moduloAnterior: 'Regra de três simples',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 111 e 112',
      titulo: 'O Essencial: Regra de Três Simples',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 111 e 112: Regra de três simples',
        'Regra de 3',
        'Duas grandezas',
        [
          ['1. TABELA', 'Uma coluna por grandeza', 'Mesma unidade sempre'],
          ['2. SETAS', 'Compare com a coluna do x', 'Direta (↑↑) ou inversa (↑↓)'],
          ['3. EQUAÇÃO', 'Inversa: inverta a razão', 'Depois multiplique cruzado'],
          ['4. VALIDAÇÃO', 'Faz sentido no contexto?', 'Mais gente ⇒ menos dias']
        ]
      ),
      pontos: [
        'Monte sempre a <strong>tabela organizada</strong> com unidades compatíveis em cada coluna.',
        'Grandezas <strong>diretas</strong> mantêm a razão; grandezas <strong>inversas</strong> exigem inverter uma razão.',
        'Sempre confira se a resposta <strong>aumentou ou diminuiu</strong> conforme o esperado no problema.'
      ]
    },
    abertura: [
      {
        id: 'm113-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 30,
        q: 'Na regra de três simples, quantas grandezas são relacionadas entre si?',
        alts: ['Exatamente duas.', 'Apenas uma.', 'Pelo menos três.', 'No mínimo quatro.'],
        correta: 0,
        res: 'A regra de três simples relaciona duas grandezas proporcionais (com três valores conhecidos e um desconhecido).'
      },
      {
        id: 'm113-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 30,
        q: 'Ao montar uma tabela com <strong>dias</strong> e <strong>número de pintores</strong>, devemos inverter a razão dos pintores porque:',
        alts: [
          'Dias são sempre maiores.',
          'Mais pintores levam mais dias.',
          'Pintores e dias são inversamente proporcionais.',
          'É obrigatório inverter toda razão.'
        ],
        correta: 2,
        res: 'Com o mesmo serviço, aumentar os pintores reduz o número de dias: são inversamente proporcionais.'
      },
      {
        id: 'm113-ab-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 30,
        q: 'Um ciclista mantém ritmo constante e percorre <strong>45 km em 3 horas</strong>. Em <strong>5 horas</strong> percorrerá:',
        alts: ['60 km', '75 km', '80 km', '90 km'],
        correta: 1,
        res: 'Ritmo: 45 ÷ 3 = 15 km/h. Em 5 h: 15 × 5 = 75 km.'
      },
      {
        id: 'm113-ab-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 30,
        q: 'Qual checagem final evita erros absurdos em problemas de regra de três?',
        alts: [
          'Somar todos os dados do enunciado.',
          'Arredondar x sempre para cima.',
          'Trocar o sinal da resposta.',
          'Conferir se o resultado aumentou ou diminuiu como previsto.'
        ],
        correta: 3,
        res: 'Testar o sentido lógico (por exemplo, mais operários não pode dar mais dias) detecta inversões erradas.'
      },
      {
        id: 'm113-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 30,
        q: 'Quando passamos a envolver <strong>três ou mais grandezas</strong> simultaneamente, usamos:',
        alts: ['Regra de três composta.', 'Média simples.', 'Juros simples.', 'Perímetro.'],
        correta: 0,
        res: 'A regra de três composta trata três ou mais grandezas comparadas individualmente com a coluna da incógnita.'
      },
      {
        id: 'm113-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 60,
        q: 'Um tanque esvazia em <strong>12 horas</strong> com <strong>2 bombas</strong> iguais. Com <strong>3 bombas</strong> iguais, esvaziará em:',
        alts: ['18 horas', '6 horas', '8 horas', '9 horas'],
        correta: 2,
        res: 'Inversa: 3 · x = 2 · 12 ⇒ x = 24 ÷ 3 = 8 horas.'
      },
      {
        id: 'm113-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 60,
        q: 'Em uma tabela com <strong>tempo em horas</strong> e <strong>tempo em minutos</strong>, o primeiro passo correto é:',
        alts: [
          'Ignorar as unidades.',
          'Converter os valores para uma única unidade.',
          'Multiplicar horas por minutos.',
          'Subtraí-los antes de calcular.'
        ],
        correta: 1,
        res: 'Unidades compatíveis em cada coluna são pré-requisito para qualquer proporção correta.'
      },
      {
        id: 'm113-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 111–112', tempo: 60,
        q: 'Uma receita para <strong>4 pessoas</strong> usa <strong>300 g</strong> de farinha. Para <strong>10 pessoas</strong>, quantos gramas serão usados?',
        alts: ['600 g', '700 g', '800 g', '750 g'],
        correta: 3,
        res: 'Por pessoa: 300 ÷ 4 = 75 g. Para 10 pessoas: 75 × 10 = 750 g.'
      }
    ],
    fechamento: [
      {
        id: 'm113-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 30,
        q: 'Na regra de três composta, cada grandeza conhecida deve ser comparada:',
        alts: [
          'Apenas com a primeira coluna da tabela.',
          'Individualmente com a grandeza que contém a incógnita x.',
          'Com todas as outras ao mesmo tempo, sem fixar nada.',
          'Somente com a maior medida do problema.'
        ],
        correta: 1,
        res: 'Cada grandeza é analisada separadamente em relação ao x, imaginando todas as demais constantes.'
      },
      {
        id: 'm113-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 30,
        q: 'Na fórmula <strong>x / x₀ = produto das razões</strong>, o que fazemos com uma grandeza <strong>inversa</strong> ao x?',
        alts: [
          'Invertemos a sua razão antes de multiplicar.',
          'Retiramos essa grandeza do cálculo.',
          'Somamos 1 ao numerador.',
          'Elevamos a razão ao quadrado.'
        ],
        correta: 0,
        res: 'As razões diretas mantêm a orientação e as inversas são invertidas no produto.'
      },
      {
        id: 'm113-fe-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 30,
        q: 'Em uma fábrica, com o <strong>número de máquinas fixo</strong>, mais horas trabalhadas geram mais peças. Máquinas e horas são comparadas como ao <strong>número de peças</strong>?',
        alts: [
          'Ambas inversas às peças.',
          'Máquinas direta e horas inversa.',
          'Ambas diretas às peças.',
          'Não proporcionais.'
        ],
        correta: 2,
        res: 'Tanto aumentar máquinas quanto aumentar horas elevam proporcionalmente a produção de peças.'
      },
      {
        id: 'm113-fe-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 30,
        q: '<strong>2 impressoras</strong> funcionando por <strong>3 h</strong> imprimem <strong>600 folhas</strong>. E <strong>4 impressoras</strong> por <strong>5 h</strong>?',
        svg: svgTabela('Regra de três composta: impressoras', 'Impressoras × Horas × Folhas', ['Impressoras', 'Horas', 'Folhas'], ['2', '3', '600'], ['4', '5', 'x']),
        alts: ['1 200 folhas', '1 500 folhas', '1 800 folhas', '2 000 folhas'],
        correta: 3,
        res: 'Ambas diretas às folhas: x = 600 × (4/2) × (5/3) = 600 × 2 × 5/3 = 2 000 folhas.'
      },
      {
        id: 'm113-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 30,
        q: 'Para um mesmo serviço fixo, comparar <strong>dias gastos</strong> com <strong>operários</strong> e <strong>horas por dia</strong> resulta em duas relações:',
        alts: [
          'Inversas aos dias.',
          'Diretas aos dias.',
          'Uma direta e uma inversa.',
          'Independentes dos dias.'
        ],
        correta: 0,
        res: 'Mais operários reduzem os dias; mais horas por dia também reduzem os dias. Ambas são inversas aos dias.'
      },
      {
        id: 'm113-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 30,
        q: 'O uso de uma <strong>tabela com colunas nomeadas</strong> na regra de três composta serve principalmente para:',
        alts: [
          'Evitar usar frações.',
          'Organizar cada grandeza, suas setas e suas unidades sem confundir razões.',
          'Substituir a multiplicação por soma.',
          'Eliminar a necessidade de simplificação.'
        ],
        correta: 1,
        res: 'Com 3 ou mais grandezas, a organização visual evita trocar numerador e denominador.'
      },
      {
        id: 'm113-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 60,
        q: '<strong>6 máquinas</strong> em <strong>4 dias</strong> fabricam <strong>480 peças</strong>. Quantas peças fabricam <strong>3 máquinas</strong> em <strong>10 dias</strong>?',
        alts: ['500 peças', '540 peças', '600 peças', '720 peças'],
        correta: 2,
        res: 'Diretas às peças: x = 480 × (3/6) × (10/4) = 240 × 2,5 = 600 peças.'
      },
      {
        id: 'm113-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 60,
        q: '<strong>5 pedreiros</strong>, trabalhando <strong>8 h/dia</strong>, erguem um galpão em <strong>12 dias</strong>. Em quantos dias <strong>10 pedreiros</strong> a <strong>6 h/dia</strong> fazem o mesmo galpão?',
        alts: ['6 dias', '8 dias', '9 dias', '10 dias'],
        correta: 1,
        res: 'Ambas inversas aos dias: x = 12 × (5/10) × (8/6) = 6 × 8/6 = 8 dias.'
      },
      {
        id: 'm113-fe-09', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 60,
        q: 'Ao montar <strong>x / 10 = (4/8) · (6/3)</strong>, simplificar as frações antes de multiplicar é recomendado porque:',
        alts: [
          'Muda o valor final para um número maior.',
          'Elimina todas as grandezas inversas.',
          'Dispensa a conferência final.',
          'Deixa os cálculos menores e reduz a chance de erro.'
        ],
        correta: 3,
        res: '(4/8)·(6/3) = (1/2)·2 = 1. Simplificar cedo evita multiplicações grandes desnecessárias.'
      },
      {
        id: 'm113-fe-10', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 60,
        q: '<strong>3 costureiras</strong> fazem <strong>120 camisas em 4 dias</strong>. Quantas camisas fazem <strong>6 costureiras em 5 dias</strong>?',
        alts: ['300 camisas', '240 camisas', '280 camisas', '360 camisas'],
        correta: 0,
        res: 'Diretas às camisas: x = 120 × (6/3) × (5/4) = 120 × 2 × 5/4 = 300 camisas.'
      },
      {
        id: 'm113-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 90,
        q: '<strong>4 bombas</strong> iguais enchem <strong>2 400 L em 3 horas</strong>. Quantas horas <strong>6 bombas</strong> levam para encher <strong>4 800 L</strong>?',
        alts: ['3 horas', '6 horas', '5 horas', '4 horas'],
        correta: 3,
        res: 'Volume é direto e bombas é inversa às horas: x = 3 × (4 800/2 400) × (4/6) = 3 × 2 × 2/3 = 4 horas.'
      },
      {
        id: 'm113-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 113–114', tempo: 90,
        q: '<strong>8 digitadores</strong>, trabalhando <strong>6 h/dia</strong>, digitam um livro em <strong>5 dias</strong>. Para digitar o mesmo livro em <strong>4 dias</strong>, com <strong>5 h/dia</strong>, quantos digitadores são necessários?',
        alts: ['10 digitadores', '11 digitadores', '12 digitadores', '14 digitadores'],
        correta: 2,
        res: 'Inversas aos digitadores: x = 8 × (5/4) × (6/5) = 8 × 6/4 = 12 digitadores.'
      }
    ]
  };

  // =========================================================================
  // 3) MÓDULO 115 — Problemas envolvendo proporções (Cap. 16 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-115'] = {
    titulo: 'Problemas envolvendo proporções',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 115',
    moduloAnterior: 'Regra de três composta',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 113 e 114',
      titulo: 'O Essencial: Regra de Três Composta',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 113 e 114: Regra de três composta',
        'Composta',
        '3 ou mais grandezas',
        [
          ['1. ISOLAMENTO', 'Coluna com x em destaque', 'Fixe as demais ao comparar'],
          ['2. DIRETA', 'Mesmo sentido do x', 'Mantenha a razão original'],
          ['3. INVERSA', 'Sentido oposto ao x', 'Inverta antes de multiplicar'],
          ['4. SIMPLIFICAÇÃO', 'Cancele fatores comuns', 'x / x₀ = produto das razões']
        ]
      ),
      pontos: [
        'Compare <strong>cada grandeza separadamente</strong> com a coluna da incógnita x.',
        'Multiplique as razões <strong>diretas</strong> como estão e <strong>inverta</strong> as razões inversas.',
        'Simplificar frações antes de multiplicar agiliza e evita erros de conta.'
      ]
    },
    abertura: [
      {
        id: 'm115-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 30,
        q: 'Qual é o erro mais comum na regra de três composta?',
        alts: [
          'Organizar a tabela em colunas.',
          'Simplificar frações equivalentes.',
          'Comparar uma grandeza com outra que não é a coluna do x.',
          'Conferir a unidade final.'
        ],
        correta: 2,
        res: 'Todas as comparações devem ser feitas diretamente com a grandeza que contém o x.'
      },
      {
        id: 'm115-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 30,
        q: 'Em <strong>x / 8 = (6/4) · (10/5)</strong>, se ambas as grandezas são diretas, o valor de x é:',
        alts: ['Maior que 8.', 'Igual a 8.', 'Menor que 8.', 'Negativo.'],
        correta: 0,
        res: 'Os dois fatores são maiores que 1 (1,5 e 2), logo x = 8 × 1,5 × 2 = 24 > 8.'
      },
      {
        id: 'm115-ab-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 30,
        q: 'Mais pessoas na equipe, trabalhando por mais dias, conseguem produzir uma quantidade de itens:',
        alts: ['Menor.', 'Maior.', 'Sempre constante.', 'Nula.'],
        correta: 1,
        res: 'Equipe e dias atuam juntos aumentando diretamente a produção.'
      },
      {
        id: 'm115-ab-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 30,
        q: 'Qual o valor de <strong>(6/3) × (8/4)</strong>?',
        alts: ['2', '3', '5', '4'],
        correta: 3,
        res: '6 ÷ 3 = 2 e 8 ÷ 4 = 2; portanto 2 × 2 = 4.'
      },
      {
        id: 'm115-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 30,
        q: 'Em uma situação com <strong>apenas 2 grandezas</strong>, qual estratégia basta?',
        alts: ['Regra de três simples.', 'Regra de três composta com 4 razões.', 'Apenas média.', 'Estimativa livre.'],
        correta: 0,
        res: 'Sempre identifique quantas grandezas realmente variam: com duas, basta a regra de três simples.'
      },
      {
        id: 'm115-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 60,
        q: '<strong>4 pintores</strong> em <strong>6 h/dia</strong> pintam um prédio em <strong>9 dias</strong>. Com <strong>6 pintores</strong> em <strong>6 h/dia</strong>, quantos dias?',
        alts: ['4 dias', '6 dias', '7 dias', '12 dias'],
        correta: 1,
        res: 'As horas/dia não variaram (6 = 6), então basta regra simples inversa: x = 9 × (4/6) = 6 dias.'
      },
      {
        id: 'm115-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 60,
        q: 'Quando uma grandeza aparece com o <strong>mesmo valor</strong> nas duas linhas da tabela, ela:',
        alts: [
          'Zera o produto inteiro.',
          'Exige inversão obrigatória.',
          'Tem razão igual a 1 e pode ser simplificada fora do cálculo.',
          'Deve ser somada à incógnita.'
        ],
        correta: 2,
        res: 'a/a = 1, elemento neutro da multiplicação — ela não altera o valor de x.'
      },
      {
        id: 'm115-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 113–114', tempo: 60,
        q: 'Uma equipe consome <strong>20 L de água em 2 dias</strong>. Em <strong>5 dias</strong>, com a mesma equipe, consumirá:',
        alts: ['40 L', '45 L', '60 L', '50 L'],
        correta: 3,
        res: 'Consumo por dia: 20 ÷ 2 = 10 L/dia. Em 5 dias: 50 L.'
      }
    ],
    fechamento: [
      {
        id: 'm115-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 30,
        q: 'Ao ler um problema do cotidiano, como saber se usar regra de três <strong>simples</strong> ou <strong>composta</strong>?',
        alts: [
          'Contando quantas grandezas variam efetivamente no enunciado.',
          'Pelo tamanho do texto.',
          'Pela quantidade de vírgulas na frase.',
          'Usando sempre composta.'
        ],
        correta: 0,
        res: 'Duas grandezas variáveis → simples; três ou mais grandezas variáveis → composta.'
      },
      {
        id: 'm115-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 30,
        q: 'Uma escala de mapa <strong>1 : 500</strong> indica que:',
        alts: [
          '1 metro no mapa equivale a 500 cm reais.',
          'Cada medida no desenho corresponde a 500 vezes essa medida na realidade.',
          'O mapa é 500 vezes maior que o objeto real.',
          'A área real é exatamente 500 m².'
        ],
        correta: 1,
        res: 'Escala é a razão entre medida no desenho e medida real: 1 cm no mapa representa 500 cm (5 m) reais.'
      },
      {
        id: 'm115-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 30,
        q: 'Em uma planta na escala <strong>1 : 500</strong>, uma parede mede <strong>4 cm</strong>. Qual é o comprimento real em metros?',
        svg: svgCard('Escala 1:500', 'ESCALA DE PLANTA', '1 : 500', '4 cm no papel → quantos metros reais?', '#ecfdf5', '#10b981', '#047857'),
        alts: ['2 m', '12 m', '20 m', '200 m'],
        correta: 2,
        res: '4 × 500 = 2 000 cm. Como 1 m = 100 cm, 2 000 ÷ 100 = 20 m.'
      },
      {
        id: 'm115-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 30,
        q: 'Em problemas de <strong>rendimento e produção</strong>, o que significa trabalhar com “mesmo rendimento”?',
        alts: [
          'Cada trabalhador produz na mesma taxa por unidade de tempo.',
          'Todos recebem salários diferentes.',
          'Metade da equipe fica parada.',
          'Não há relação proporcional.'
        ],
        correta: 0,
        res: 'Mesmo rendimento garante que a produção seja proporcional ao número de trabalhadores e ao tempo.'
      },
      {
        id: 'm115-fe-05', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 30,
        q: 'Uma receita pede suco e água na razão <strong>2 : 3</strong>. Para <strong>600 mL de suco</strong>, quantos mL de água são necessários?',
        alts: ['400 mL', '700 mL', '800 mL', '900 mL'],
        correta: 3,
        res: '2/3 = 600/x ⇒ 2x = 1 800 ⇒ x = 900 mL de água.'
      },
      {
        id: 'm115-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 30,
        q: 'Na divisão de <strong>R$ 100</strong> em partes proporcionais a <strong>2</strong> e <strong>3</strong>, quem fica com a parte 3 recebe:',
        alts: ['R$ 40', 'R$ 60', 'R$ 50', 'R$ 75'],
        correta: 1,
        res: 'Total de partes: 2 + 3 = 5. Cada parte vale 100 ÷ 5 = R$ 20. Logo 3 partes = R$ 60.'
      },
      {
        id: 'm115-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 60,
        q: '<strong>12 cães</strong> consomem <strong>18 kg</strong> de ração em <strong>5 dias</strong>. Quantos kg consomem <strong>8 cães em 10 dias</strong>?',
        svg: svgTabela('Consumo de ração', 'Cães × Dias × Ração (kg)', ['Cães', 'Dias', 'Ração (kg)'], ['12', '5', '18'], ['8', '10', 'x'], '#059669'),
        alts: ['24 kg', '20 kg', '28 kg', '36 kg'],
        correta: 0,
        res: 'Diretas à ração: x = 18 × (8/12) × (10/5) = 18 × (2/3) × 2 = 24 kg.'
      },
      {
        id: 'm115-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 60,
        q: '<strong>5 bombas</strong> iguais transferem <strong>3 000 L em 6 horas</strong>. Em <strong>4 horas</strong>, <strong>8 bombas</strong> transferem:',
        alts: ['2 800 L', '3 000 L', '3 200 L', '3 600 L'],
        correta: 2,
        res: 'Diretas ao volume: x = 3 000 × (8/5) × (4/6) = 3 000 × 32/30 = 3 200 L.'
      },
      {
        id: 'm115-fe-09', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 60,
        q: 'Em um problema de viagem, dobramos a distância <strong>e</strong> dobramos a velocidade média. O que ocorre com o tempo?',
        alts: [
          'Dobra.',
          'Quadruplica.',
          'Cai pela metade.',
          'Permanece exatamente igual.'
        ],
        correta: 3,
        res: 'Fator distância = ×2 e fator velocidade (inversa) = ×1/2. Como 2 × (1/2) = 1, o tempo não muda!'
      },
      {
        id: 'm115-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 60,
        q: 'Ao dividir um prêmio de forma proporcional às horas trabalhadas por dois sócios, a razão entre os valores recebidos será igual à razão entre:',
        alts: [
          'A diferença entre as horas.',
          'As idades dos sócios.',
          'As horas trabalhadas por cada um.',
          'O produto das horas.'
        ],
        correta: 2,
        res: 'Dividir proporcionalmente significa manter a mesma razão entre prêmio recebido e participação.'
      },
      {
        id: 'm115-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 90,
        q: '<strong>6 técnicos</strong> revisam equipamentos em <strong>8 dias</strong> trabalhando <strong>4 h/dia</strong>. Com <strong>8 técnicos</strong> a <strong>6 h/dia</strong>, em quantos dias terminam?',
        alts: ['3 dias', '4 dias', '5 dias', '6 dias'],
        correta: 1,
        res: 'Ambas inversas aos dias: x = 8 × (6/8) × (4/6) = 4 dias.'
      },
      {
        id: 'm115-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 115', tempo: 90,
        q: 'Um tanque de <strong>2 000 L</strong> enche em <strong>4 h</strong> com <strong>1</strong> torneira. Para encher um tanque de <strong>3 500 L</strong> em <strong>5 h</strong> com torneiras iguais, quantas torneiras são necessárias?',
        alts: ['1 torneira', '4 torneiras', '3 torneiras', '2 torneiras'],
        correta: 3,
        res: 'x = 1 × (3 500/2 000) × (4/5) = (7/4) × (4/5) = 7/5 = 1,4 torneira ⇒ precisa-se de 2 torneiras inteiras para cumprir no máximo em 5 h.'
      }
    ]
  };

  // =========================================================================
  // 4) MÓDULOS 116 E 117 — Porcentagem e juros simples (Cap. 17 • OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-116-117'] = {
    titulo: 'Porcentagem e juros simples',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 116 e 117',
    moduloAnterior: null,
    fechamento: [
      {
        id: 'm116-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 30,
        q: 'Na fórmula de juros simples <strong>J = C · i · t</strong>, o que representa a letra <strong>C</strong>?',
        svg: svgCard('Fórmulas de Juros Simples', 'JUROS SIMPLES', 'J = C · i · t   •   M = C + J', 'Taxa i e tempo t sempre na mesma unidade', '#eff6ff', '#2563eb', '#1d4ed8'),
        alts: [
          'Capital inicial aplicado ou emprestado.',
          'Cotação do dólar.',
          'Crescimento percentual.',
          'Custo do boleto.'
        ],
        correta: 0,
        res: 'C é o capital inicial, i é a taxa de juros (em decimal ou fração), t é o tempo e J é o juro produzido.'
      },
      {
        id: 'm116-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 30,
        q: 'Qual é a relação correta entre <strong>montante (M)</strong>, <strong>capital (C)</strong> e <strong>juros (J)</strong>?',
        alts: ['M = C − J', 'M = C · J', 'M = C + J', 'M = J / C'],
        correta: 2,
        res: 'O montante é a soma do capital inicial com os juros acumulados no período: M = C + J.'
      },
      {
        id: 'm116-fe-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 30,
        q: 'Em juros simples, qual regra é <strong>obrigatória</strong> para a taxa <strong>i</strong> e o tempo <strong>t</strong>?',
        alts: [
          'i deve ser sempre maior que t.',
          'Ambos precisam estar na mesma unidade de tempo.',
          't deve ser sempre em anos.',
          'i deve ser escrita sem o sinal de porcentagem.'
        ],
        correta: 1,
        res: 'Se a taxa está ao mês (a.m.), o tempo deve estar em meses; se está ao ano (a.a.), o tempo deve estar em anos.'
      },
      {
        id: 'm116-fe-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 30,
        q: 'Quanto é <strong>25% de 240</strong>?',
        alts: ['48', '50', '80', '60'],
        correta: 3,
        res: '25% corresponde a 1/4: 240 ÷ 4 = 60.'
      },
      {
        id: 'm116-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 30,
        q: 'Como escrevemos a taxa de <strong>4%</strong> em forma decimal para usar em <strong>J = C · i · t</strong>?',
        alts: ['0,04', '0,4', '4,0', '0,004'],
        correta: 0,
        res: '4% = 4/100 = 0,04.'
      },
      {
        id: 'm116-fe-06', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 30,
        q: 'Um capital de <strong>R$ 1 000,00</strong> rende juros simples de <strong>2% ao mês</strong> durante <strong>5 meses</strong>. Qual o juro?',
        alts: ['R$ 20,00', 'R$ 50,00', 'R$ 100,00', 'R$ 120,00'],
        correta: 2,
        res: 'J = 1 000 × 0,02 × 5 = R$ 100,00.'
      },
      {
        id: 'm116-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 60,
        q: 'Qual será o <strong>montante</strong> de <strong>R$ 800,00</strong> aplicados a juros simples de <strong>5% ao mês</strong> por <strong>3 meses</strong>?',
        svg: svgBarras('Capital e montante em juros simples', 'Evolução: R$ 800 a 5% a.m. por 3 meses', [
          { lbl: 'Capital (C)', v: 800, valLabel: 'R$ 800', cor: '#64748b' },
          { lbl: 'Juros (J)', v: 120, valLabel: 'R$ 120', cor: '#f59e0b' },
          { lbl: 'Montante (M)', v: 920, valLabel: '?', cor: '#2563eb' }
        ]),
        alts: ['R$ 900,00', 'R$ 920,00', 'R$ 950,00', 'R$ 840,00'],
        correta: 1,
        res: 'J = 800 × 0,05 × 3 = R$ 120,00. Logo M = 800 + 120 = R$ 920,00.'
      },
      {
        id: 'm116-fe-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 60,
        q: 'No regime de juros simples, por que o valor do juro é <strong>igual em todos os meses</strong>?',
        alts: [
          'Porque incide sempre apenas sobre o capital inicial C.',
          'Porque o tempo não interfere.',
          'Porque a taxa zera a cada mês.',
          'Porque o montante diminui.'
        ],
        correta: 0,
        res: 'Nos juros simples não há juros sobre juros: todo mês calcula-se i% apenas sobre o capital inicial.'
      },
      {
        id: 'm116-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 60,
        q: 'Em juros simples, uma taxa de <strong>24% ao ano</strong> equivale a qual taxa <strong>mensal</strong>?',
        alts: ['1% ao mês', '3% ao mês', '4% ao mês', '2% ao mês'],
        correta: 3,
        res: 'Em juros simples, as taxas são proporcionais ao tempo: 24% ÷ 12 meses = 2% ao mês.'
      },
      {
        id: 'm116-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 60,
        q: 'Um capital de <strong>R$ 500,00</strong> a <strong>12% ao ano</strong> ficou aplicado por <strong>6 meses</strong>. Qual tempo deve entrar na fórmula?',
        alts: ['t = 6', 't = 12', 't = 0,5 ano', 't = 2 anos'],
        correta: 2,
        res: 'Como a taxa é anual (a.a.), convertemos 6 meses em 6/12 = 0,5 ano (gerando J = R$ 30,00).'
      },
      {
        id: 'm116-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 90,
        q: 'Um empréstimo de <strong>R$ 1 000,00</strong> virou montante de <strong>R$ 1 200,00</strong> após <strong>5 meses</strong> em juros simples. Qual foi a taxa mensal?',
        alts: ['2% ao mês', '3% ao mês', '5% ao mês', '4% ao mês'],
        correta: 3,
        res: 'J = 1 200 − 1 000 = R$ 200. Então 200 = 1 000 · i · 5 ⇒ i = 200/5 000 = 0,04 = 4% a.m.'
      },
      {
        id: 'm116-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 116–117', tempo: 90,
        q: 'Aplicando <strong>R$ 2 000,00</strong> a <strong>1,5% ao mês</strong> em juros simples por <strong>1 ano</strong>, qual será o montante final?',
        alts: ['R$ 2 180,00', 'R$ 2 360,00', 'R$ 2 300,00', 'R$ 2 030,00'],
        correta: 1,
        res: '1 ano = 12 meses. J = 2 000 × 0,015 × 12 = R$ 360,00. Montante: M = 2 000 + 360 = R$ 2 360,00.'
      }
    ]
  };

  // =========================================================================
  // 5) MÓDULOS 118 E 119 — Juros compostos (Cap. 17 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-118-119'] = {
    titulo: 'Juros compostos',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 118 e 119',
    moduloAnterior: 'Porcentagem e juros simples',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 116 e 117',
      titulo: 'O Essencial: Porcentagem e Juros Simples',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 116 e 117: Porcentagem e juros simples',
        'Juros Simples',
        'Crescimento linear',
        [
          ['1. FÓRMULA DO JURO', 'J = C · i · t', 'Sempre sobre o capital C'],
          ['2. MONTANTE', 'M = C + J', 'Capital inicial + juros'],
          ['3. UNIDADES', 'Taxa i e tempo t iguais', 'Ex.: ambos ao mês (a.m.)'],
          ['4. TAXA DECIMAL', 'Divida por 100', 'Ex.: 5% = 0,05']
        ]
      ),
      pontos: [
        'Em juros simples, <strong>J = C · i · t</strong> e <strong>M = C + J</strong>.',
        '<strong>Taxa e tempo</strong> precisam estar sempre na mesma unidade (ex.: a.m. e meses).',
        'O rendimento mensal é <strong>fixo</strong>, pois só o capital inicial rende juros.'
      ]
    },
    abertura: [
      {
        id: 'm118-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 30,
        q: 'Qual fórmula calcula diretamente os <strong>juros simples</strong>?',
        alts: ['J = C · i · t', 'J = C + i + t', 'J = C / (i · t)', 'J = (C + i) · t'],
        correta: 0,
        res: 'J = C · i · t (capital vezes taxa decimal vezes tempo).'
      },
      {
        id: 'm118-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 30,
        q: 'Se uma aplicação tem <strong>C = R$ 500</strong> e rendeu <strong>J = R$ 75</strong>, qual é o montante <strong>M</strong>?',
        alts: ['R$ 425', 'R$ 550', 'R$ 575', 'R$ 600'],
        correta: 2,
        res: 'M = C + J = 500 + 75 = R$ 575,00.'
      },
      {
        id: 'm118-ab-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 30,
        q: 'Como expressar <strong>10%</strong> na forma decimal?',
        alts: ['0,01', '0,1', '1,0', '10,0'],
        correta: 1,
        res: '10% = 10/100 = 0,10 = 0,1.'
      },
      {
        id: 'm118-ab-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 30,
        q: 'Em juros simples, <strong>R$ 400</strong> a <strong>5% a.m.</strong> durante <strong>2 meses</strong> rendem:',
        alts: ['R$ 20', 'R$ 30', 'R$ 44', 'R$ 40'],
        correta: 3,
        res: 'J = 400 × 0,05 × 2 = R$ 40,00.'
      },
      {
        id: 'm118-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 30,
        q: 'Nos juros simples, o valor ganho no 2º mês é:',
        alts: [
          'Maior que o ganho no 1º mês.',
          'Menor que o ganho no 1º mês.',
          'Igual ao ganho no 1º mês.',
          'Sempre igual ao capital.'
        ],
        correta: 2,
        res: 'Nos juros simples, a base de cálculo nunca muda — é sempre o capital inicial.'
      },
      {
        id: 'm118-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 60,
        q: 'Aplica-se <strong>R$ 1 000</strong> a <strong>10% a.m.</strong> por <strong>3 meses</strong> em juros simples. O montante é:',
        alts: ['R$ 1 300', 'R$ 1 331', 'R$ 1 200', 'R$ 1 100'],
        correta: 0,
        res: 'Em juros simples: J = 1 000 × 0,10 × 3 = 300 ⇒ M = R$ 1 300 (R$ 1 331 seria em compostos!).'
      },
      {
        id: 'm118-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 60,
        q: 'Para calcular <strong>1 ano e meio</strong> com taxa mensal, devemos usar:',
        alts: ['t = 1,5', 't = 18 meses', 't = 12 meses', 't = 15 meses'],
        correta: 1,
        res: '1 ano e meio equivale a 12 + 6 = 18 meses.'
      },
      {
        id: 'm118-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 116–117', tempo: 60,
        q: 'Um produto de <strong>R$ 120</strong> subiu <strong>10%</strong>. Qual o novo preço?',
        alts: ['R$ 121', 'R$ 130', 'R$ 136', 'R$ 132'],
        correta: 3,
        res: '10% de 120 = 12. Novo preço: 120 + 12 = R$ 132,00.'
      }
    ],
    fechamento: [
      {
        id: 'm118-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 30,
        q: 'O que caracteriza o regime de <strong>juros compostos</strong>?',
        svg: svgCard('Fórmula de Juros Compostos', 'JUROS SOBRE JUROS', 'M = C · (1 + i)ᵗ', 'A base de cálculo cresce a cada período', '#f5f3ff', '#7c3aed', '#6d28d9'),
        alts: [
          'Os juros são calculados apenas sobre o capital inicial.',
          'O juro de cada período soma-se ao saldo e rende novos juros.',
          'A taxa é sempre dividida pelo tempo.',
          'O montante nunca ultrapassa o dobro do capital.'
        ],
        correta: 1,
        res: 'Nos juros compostos, ocorre o efeito “juros sobre juros”, produzindo crescimento exponencial.'
      },
      {
        id: 'm118-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 30,
        q: 'Na fórmula <strong>M = C · (1 + i)ᵗ</strong>, o expoente <strong>t</strong> representa:',
        alts: [
          'O número de períodos de capitalização.',
          'O total de reais ganhos.',
          'A taxa em forma de porcentagem.',
          'O desconto inicial.'
        ],
        correta: 0,
        res: 't indica quantas vezes o fator (1 + i) é multiplicado ao capital — sempre na mesma unidade de i.'
      },
      {
        id: 'm118-fe-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 30,
        q: 'Com mesmo capital e mesma taxa positiva, após <strong>exatamente 1 mês</strong>, qual regime rende mais?',
        alts: [
          'Sempre juros simples.',
          'Sempre juros compostos.',
          'Os dois rendem exatamente o mesmo valor.',
          'Nenhum rende juros no 1º mês.'
        ],
        correta: 2,
        res: 'No 1º período ainda não há juros anteriores acumulados: C·(1+i)¹ = C + C·i·1.'
      },
      {
        id: 'm118-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 30,
        q: 'A partir do <strong>2º mês</strong> (com taxa positiva), o montante dos juros compostos em relação aos simples é:',
        alts: ['Menor.', 'Igual.', 'Zero.', 'Maior.'],
        correta: 3,
        res: 'A partir do 2º período os juros passam a render novos juros, superando o regime simples.'
      },
      {
        id: 'm118-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 30,
        q: 'Se a taxa é de <strong>10% ao mês</strong>, quanto vale o fator <strong>(1 + i)</strong>?',
        alts: ['1,10', '1,01', '0,90', '11'],
        correta: 0,
        res: '1 + 0,10 = 1,10.'
      },
      {
        id: 'm118-fe-06', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 30,
        q: 'Qual é o montante de <strong>R$ 1 000</strong> a <strong>10% a.m.</strong> em juros compostos após <strong>2 meses</strong>?',
        alts: ['R$ 1 200', 'R$ 1 210', 'R$ 1 110', 'R$ 1 220'],
        correta: 1,
        res: '1º mês: 1 000 × 1,1 = 1 100. 2º mês: 1 100 × 1,1 = R$ 1 210 (ou 1 000 × 1,1² = 1 210).'
      },
      {
        id: 'm118-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 60,
        q: 'Um capital de <strong>R$ 1 000</strong> é aplicado por <strong>3 meses</strong> a <strong>10% a.m.</strong> em juros compostos. Quanto gera de <strong>juros</strong>?',
        svg: svgBarras('Comparação Simples vs Compostos', 'R$ 1 000 a 10% a.m. por 3 meses', [
          { lbl: 'Capital', v: 1000, valLabel: 'R$ 1 000', cor: '#64748b' },
          { lbl: 'Simples (M)', v: 1300, valLabel: 'R$ 1 300', cor: '#059669' },
          { lbl: 'Composto (M)', v: 1331, valLabel: 'R$ 1 331', cor: '#7c3aed' }
        ]),
        alts: ['R$ 300', 'R$ 321', 'R$ 331', 'R$ 363'],
        correta: 2,
        res: 'M = 1 000 × 1,1³ = 1 331. Os juros são J = M − C = 1 331 − 1 000 = R$ 331.'
      },
      {
        id: 'm118-fe-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 60,
        q: 'Por que o crescimento de uma dívida em juros compostos é chamado de <strong>exponencial</strong>?',
        alts: [
          'Porque o tempo t aparece no expoente da potência (1 + i)ᵗ.',
          'Porque o saldo aumenta sempre no mesmo valor em reais.',
          'Porque a dívida é dividida igualmente entre os meses.',
          'Porque só existe em bancos digitais.'
        ],
        correta: 0,
        res: 'Com o tempo no expoente, o montante multiplica pelo mesmo fator a cada período, acelerando rapidamente.'
      },
      {
        id: 'm118-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 60,
        q: 'Calcule o montante de <strong>R$ 500,00</strong> aplicados a <strong>20% a.m.</strong> em juros compostos por <strong>2 meses</strong>.',
        alts: ['R$ 700,00', 'R$ 740,00', 'R$ 620,00', 'R$ 720,00'],
        correta: 3,
        res: 'M = 500 × 1,2² = 500 × 1,44 = R$ 720,00.'
      },
      {
        id: 'm118-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 60,
        q: 'A fórmula de juros compostos encontra diretamente o <strong>montante M</strong>. Para obter apenas o juro <strong>J</strong>, fazemos:',
        alts: ['J = M + C', 'J = M − C', 'J = M · C', 'J = M ÷ C'],
        correta: 1,
        res: 'Subtraímos o capital inicial do montante final: J = M − C.'
      },
      {
        id: 'm118-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 90,
        q: 'Em <strong>R$ 2 000</strong> aplicados a <strong>10% a.m.</strong> por <strong>2 meses</strong>, qual é a <strong>diferença</strong> entre o montante composto e o simples?',
        alts: ['R$ 10,00', 'R$ 40,00', 'R$ 20,00', 'R$ 200,00'],
        correta: 2,
        res: 'Simples: 2 000 + 400 = R$ 2 400. Composto: 2 000 × 1,21 = R$ 2 420. Diferença: R$ 20,00.'
      },
      {
        id: 'm118-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 118–119', tempo: 90,
        q: 'Qual será o valor aproximado de <strong>(1,1)⁴</strong> (útil para 4 meses a 10% a.m. em juros compostos)?',
        alts: ['1,4000', '1,4400', '1,4841', '1,4641'],
        correta: 3,
        res: '1,1² = 1,21; 1,1³ = 1,331; 1,1⁴ = 1,331 × 1,1 = 1,4641 (46,41% de aumento total!).'
      }
    ]
  };

  // =========================================================================
  // 6) MÓDULO 120 — Acréscimos e decréscimos percentuais (Cap. 17 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-120'] = {
    titulo: 'Acréscimos e decréscimos percentuais',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 120',
    moduloAnterior: 'Juros compostos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 118 e 119',
      titulo: 'O Essencial: Juros Compostos',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 118 e 119: Juros compostos',
        'Juros Compostos',
        'M = C · (1 + i)ᵗ',
        [
          ['1. CONCEITO', 'Juros sobre juros', 'Base aumenta a cada mês'],
          ['2. FATOR', '(1 + i) multiplica', 'Ex.: 10% ⇒ ×1,10'],
          ['3. JUROS PUROS', 'J = M − C', 'Fórmula dá o montante M'],
          ['4. VS SIMPLES', '1º mês: iguais', 'Do 2º em diante: composto >']
        ]
      ),
      pontos: [
        'Nos juros compostos, o juro de cada período passa a render <strong>novos juros</strong>.',
        'Use <strong>M = C · (1 + i)ᵗ</strong> e depois <strong>J = M − C</strong> se quiser apenas os juros.',
        'Multiplicar por <strong>(1 + i)</strong> prepara diretamente os fatores de acréscimo percentual!'
      ]
    },
    abertura: [
      {
        id: 'm120-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 30,
        q: 'Qual fórmula representa o montante nos <strong>juros compostos</strong>?',
        alts: ['M = C · i · t', 'M = C · (1 + i)ᵗ', 'M = C + i · t', 'M = C / (1 + i)ᵗ'],
        correta: 1,
        res: 'M = C · (1 + i)ᵗ aplica o fator multiplicativo (1 + i) repetidamente t vezes.'
      },
      {
        id: 'm120-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 30,
        q: 'Se uma aplicação a juros compostos teve <strong>C = R$ 600</strong> e <strong>M = R$ 726</strong>, quanto foram os juros?',
        alts: ['R$ 126', 'R$ 120', 'R$ 66', 'R$ 132'],
        correta: 0,
        res: 'J = M − C = 726 − 600 = R$ 126.'
      },
      {
        id: 'm120-ab-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 30,
        q: 'Em juros compostos, multiplicar um valor por <strong>1,10</strong> significa:',
        alts: ['Dar desconto de 10%.', 'Somar 10 reais.', 'Aumentar em 10%.', 'Dividir por 10.'],
        correta: 2,
        res: '1,10 = 1 + 0,10 = 100% + 10% (acréscimo de 10%).'
      },
      {
        id: 'm120-ab-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 30,
        q: 'Entre juros simples e compostos (mesmo capital e taxa > 0), após <strong>4 meses</strong> qual gera maior montante?',
        alts: ['Simples.', 'São iguais.', 'Depende do dia da semana.', 'Compostos.'],
        correta: 3,
        res: 'Com t > 1 e taxa positiva, juros compostos sempre superam juros simples.'
      },
      {
        id: 'm120-ab-05', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 30,
        q: 'Qual o valor de <strong>(1,2)²</strong>?',
        alts: ['1,24', '1,44', '1,40', '2,40'],
        correta: 1,
        res: '1,2 × 1,2 = 1,44.'
      },
      {
        id: 'm120-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 60,
        q: 'R$ 100 aplicados a <strong>10% a.m.</strong> em juros compostos após <strong>2 meses</strong> totalizam:',
        alts: ['R$ 121', 'R$ 120', 'R$ 110', 'R$ 131'],
        correta: 0,
        res: '100 × 1,1² = 100 × 1,21 = R$ 121.'
      },
      {
        id: 'm120-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 60,
        q: 'Qual é o fator multiplicativo para uma taxa de <strong>5%</strong> em <strong>(1 + i)</strong>?',
        alts: ['1,5', '0,95', '1,05', '1,005'],
        correta: 2,
        res: '5% = 0,05 ⇒ 1 + 0,05 = 1,05.'
      },
      {
        id: 'm120-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 118–119', tempo: 60,
        q: 'A diferença entre <strong>100 × 1,1³</strong> e <strong>100 × 1,30</strong> é:',
        alts: ['1,00', '1,30', '2,10', '3,10'],
        correta: 3,
        res: '100 × 1,331 = 133,1 e 100 × 1,30 = 130. Diferença: 3,10.'
      }
    ],
    fechamento: [
      {
        id: 'm120-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 30,
        q: 'Qual fator multiplicativo corresponde a um <strong>aumento de 20%</strong>?',
        svg: svgCard('Fatores Multiplicativos', 'ACRÉSCIMO E DECRÉSCIMO', '× (1 + i)   •   × (1 − i)', 'Ex.: +20% ⇒ ×1,20   |   −15% ⇒ ×0,85', '#fff7ed', '#ea580c', '#c2410c'),
        alts: ['0,20', '0,80', '1,20', '2,00'],
        correta: 2,
        res: '1 + 0,20 = 1,20.'
      },
      {
        id: 'm120-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 30,
        q: 'Para aplicar um <strong>desconto de 15%</strong> de uma só vez, multiplicamos o preço por:',
        alts: ['0,85', '0,15', '1,15', '0,75'],
        correta: 0,
        res: '1 − 0,15 = 0,85 (paga-se 85% do valor original).'
      },
      {
        id: 'm120-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 30,
        q: 'Um tênis de <strong>R$ 200,00</strong> sofreu aumento de <strong>15%</strong>. Qual é o novo preço?',
        alts: ['R$ 215,00', 'R$ 230,00', 'R$ 225,00', 'R$ 240,00'],
        correta: 1,
        res: '200 × 1,15 = R$ 230,00.'
      },
      {
        id: 'm120-fe-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 30,
        q: 'Uma mochila de <strong>R$ 250,00</strong> está com <strong>20% de desconto</strong>. Qual o preço promocional?',
        alts: ['R$ 230,00', 'R$ 210,00', 'R$ 190,00', 'R$ 200,00'],
        correta: 3,
        res: '250 × 0,80 = R$ 200,00.'
      },
      {
        id: 'm120-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 30,
        q: 'Subir <strong>10%</strong> e depois cair <strong>10%</strong> faz o preço voltar ao valor original?',
        alts: [
          'Não, fica 1% menor que o original.',
          'Sim, sempre volta ao valor exato.',
          'Não, fica 1% maior que o original.',
          'Não, fica 10% menor.'
        ],
        correta: 0,
        res: '1,10 × 0,90 = 0,99 = 99% do valor original — queda líquida de 1%!'
      },
      {
        id: 'm120-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 30,
        q: 'O fator multiplicativo <strong>0,72</strong> representa qual variação percentual?',
        alts: ['Aumento de 72%.', 'Desconto de 72%.', 'Desconto de 28%.', 'Aumento de 28%.'],
        correta: 2,
        res: '1 − 0,72 = 0,28 = 28% de redução.'
      },
      {
        id: 'm120-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 60,
        q: 'Um produto teve <strong>aumento de 20%</strong> e, no mês seguinte, novo <strong>aumento de 10%</strong>. Qual foi o aumento acumulado?',
        alts: ['30%', '32%', '28%', '35%'],
        correta: 1,
        res: '1,20 × 1,10 = 1,32 ⇒ aumento total de 32% (e não 30%!).'
      },
      {
        id: 'm120-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 60,
        q: 'Uma loja deu <strong>20% de desconto</strong> e depois mais <strong>10% de desconto</strong> sobre o novo preço. Qual o desconto total?',
        svg: svgBarras('Descontos sucessivos de 20% e 10%', 'Evolução de um item de R$ 100', [
          { lbl: 'Original', v: 100, valLabel: 'R$ 100', cor: '#64748b' },
          { lbl: 'Após −20%', v: 80, valLabel: 'R$ 80', cor: '#f59e0b' },
          { lbl: 'Após −10%', v: 72, valLabel: 'R$ 72', cor: '#dc2626' }
        ]),
        alts: ['30%', '25%', '22%', '28%'],
        correta: 3,
        res: '0,80 × 0,90 = 0,72 ⇒ paga-se 72%, logo o desconto acumulado é 100% − 72% = 28%.'
      },
      {
        id: 'm120-fe-09', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 60,
        q: 'Em variações percentuais sucessivas, por que <strong>não</strong> podemos simplesmente somar as porcentagens?',
        alts: [
          'Porque cada nova porcentagem incide sobre o valor atualizado, e não sobre o inicial.',
          'Porque porcentagens não podem ser escritas em decimal.',
          'Porque só existe um desconto por compra.',
          'Porque o resultado seria sempre negativo.'
        ],
        correta: 0,
        res: 'A base de cálculo muda a cada etapa; por isso multiplicamos os fatores.'
      },
      {
        id: 'm120-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 60,
        q: 'Um desconto de 10% seguido de aumento de 20% dá o mesmo preço final que aumentar 20% e depois descontar 10%?',
        alts: [
          'Não, o primeiro dá um valor bem maior.',
          'Não, o segundo dá um valor bem maior.',
          'Sim, pois a multiplicação dos fatores é comutativa.',
          'Só se o preço for par.'
        ],
        correta: 2,
        res: '0,9 × 1,2 = 1,2 × 0,9 = 1,08 (+8% em qualquer ordem!).'
      },
      {
        id: 'm120-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 90,
        q: 'Após um <strong>aumento de 20%</strong>, um ingresso passou a custar <strong>R$ 180,00</strong>. Qual era o preço original?',
        alts: ['R$ 144,00', 'R$ 150,00', 'R$ 160,00', 'R$ 156,00'],
        correta: 1,
        res: 'Original × 1,20 = 180 ⇒ Original = 180 ÷ 1,20 = R$ 150,00.'
      },
      {
        id: 'm120-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 120', tempo: 90,
        q: 'Um produto subiu <strong>25%</strong>. Qual <strong>desconto percentual</strong> deve ser aplicado ao novo preço para voltar exatamente ao valor inicial?',
        alts: ['25%', '22%', '15%', '20%'],
        correta: 3,
        res: 'Precisamos que 1,25 × f = 1 ⇒ f = 1 ÷ 1,25 = 0,80 ⇒ desconto de 20%!'
      }
    ]
  };

  // =========================================================================
  // 7) MÓDULOS 121 E 122 — Perímetro e área de um retângulo (Cap. 18 • OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-121-122'] = {
    titulo: 'Perímetro e área de um retângulo',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 121 e 122',
    moduloAnterior: null,
    fechamento: [
      {
        id: 'm121-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 30,
        q: 'Qual é a diferença conceitual entre <strong>perímetro</strong> e <strong>área</strong>?',
        alts: [
          'Perímetro mede o contorno (em u) e área mede a superfície (em u²).',
          'Perímetro é medido em m² e área em m.',
          'Ambos medem o volume de um sólido.',
          'São apenas nomes diferentes para a mesma medida.'
        ],
        correta: 0,
        res: 'Perímetro é a soma dos comprimentos dos lados (unidade linear); área mede o preenchimento plano (unidade quadrada).'
      },
      {
        id: 'm121-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 30,
        q: 'Quais fórmulas expressam o perímetro <strong>P</strong> e a área <strong>A</strong> de um retângulo de base <strong>b</strong> e altura <strong>h</strong>?',
        alts: [
          'P = b · h e A = 2(b + h)',
          'P = b + h e A = b · h',
          'P = 2(b + h) e A = b · h',
          'P = 4b e A = b²'
        ],
        correta: 2,
        res: 'O retângulo tem dois pares de lados iguais (P = 2b + 2h = 2(b + h)) e área A = b · h.'
      },
      {
        id: 'm121-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 30,
        q: 'Calcule o <strong>perímetro</strong> de um retângulo de <strong>8 m</strong> por <strong>5 m</strong>.',
        svg: svgRetangulo('Retângulo 8 m por 5 m', 'b = 8 m', 'h = 5 m', 'P = ?'),
        alts: ['13 m', '26 m', '40 m', '21 m'],
        correta: 1,
        res: 'P = 2 × (8 + 5) = 2 × 13 = 26 m.'
      },
      {
        id: 'm121-fe-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 30,
        q: 'Qual é a <strong>área</strong> do mesmo retângulo de <strong>8 m</strong> por <strong>5 m</strong>?',
        alts: ['13 m²', '26 m²', '35 m²', '40 m²'],
        correta: 3,
        res: 'A = b × h = 8 × 5 = 40 m².'
      },
      {
        id: 'm121-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 30,
        q: 'Em um <strong>quadrado de lado L</strong>, quais fórmulas estão corretas?',
        alts: ['P = 4L e A = L²', 'P = 2L e A = 4L', 'P = L² e A = 4L', 'P = 4L e A = 2L'],
        correta: 0,
        res: 'Todos os 4 lados medem L: perímetro P = 4L e área A = L × L = L².'
      },
      {
        id: 'm121-fe-06', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 30,
        q: 'Um quadrado tem lado <strong>7 cm</strong>. Seu perímetro e sua área são, respectivamente:',
        alts: ['14 cm e 49 cm²', '28 cm e 14 cm²', '28 cm e 49 cm²', '49 cm e 28 cm²'],
        correta: 2,
        res: 'P = 4 × 7 = 28 cm e A = 7² = 49 cm².'
      },
      {
        id: 'm121-fe-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 60,
        q: 'Para saber quantos metros de <strong>rodapé</strong> comprar para uma sala e quantas <strong>caixas de piso</strong> usar, calculamos respectivamente:',
        alts: [
          'Área e perímetro.',
          'Perímetro e área.',
          'Duas áreas.',
          'Dois perímetros.'
        ],
        correta: 1,
        res: 'Rodapé acompanha o contorno (perímetro); pisos cobrem a superfície (área).'
      },
      {
        id: 'm121-fe-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 60,
        q: 'Se <strong>dobrarmos</strong> a medida do lado de um quadrado, o que acontece com o perímetro e a área?',
        alts: [
          'Ambos dobram.',
          'O perímetro quadruplica e a área dobra.',
          'Ambos quadruplicam.',
          'O perímetro dobra e a área quadruplica.'
        ],
        correta: 3,
        res: 'P novo = 4(2L) = 2(4L) (dobra). A nova = (2L)² = 4L² (quadruplica).'
      },
      {
        id: 'm121-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 60,
        q: 'Um retângulo tem área <strong>60 m²</strong> e base <strong>12 m</strong>. Qual é o seu <strong>perímetro</strong>?',
        svg: svgRetangulo('Retângulo com área 60 m² e base 12 m', 'b = 12 m', 'h = ?', 'A = 60 m²', 196, 70, '#dcfce7'),
        alts: ['34 m', '30 m', '17 m', '48 m'],
        correta: 0,
        res: 'Altura h = 60 ÷ 12 = 5 m. Perímetro: P = 2 × (12 + 5) = 34 m.'
      },
      {
        id: 'm121-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 60,
        q: 'Dois retângulos diferentes podem ter o <strong>mesmo perímetro</strong> e <strong>áreas diferentes</strong>?',
        alts: [
          'Não, perímetro igual força área igual.',
          'Só se ambos forem quadrados.',
          'Sim — por exemplo, 6×2 e 5×3 têm P = 16, mas áreas 12 e 15.',
          'Não, retângulos de área diferente têm lados negativos.'
        ],
        correta: 2,
        res: 'Perímetro 16 cm permite 6×2 (A = 12), 5×3 (A = 15) e 4×4 (A = 16).'
      },
      {
        id: 'm121-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 90,
        q: 'Um retângulo possui perímetro <strong>30 cm</strong> e base <strong>9 cm</strong>. Qual é a sua <strong>área</strong>?',
        alts: ['45 cm²', '54 cm²', '60 cm²', '189 cm²'],
        correta: 1,
        res: 'Semip. b + h = 15 ⇒ h = 15 − 9 = 6 cm. Área: A = 9 × 6 = 54 cm².'
      },
      {
        id: 'm121-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 121–122', tempo: 90,
        q: 'Um terreno retangular de <strong>20 m × 15 m</strong> será cercado com <strong>3 voltas de arame</strong>. Quantos metros de arame serão usados?',
        alts: ['70 m', '140 m', '300 m', '210 m'],
        correta: 3,
        res: 'Perímetro: P = 2 × (20 + 15) = 70 m. Com 3 voltas: 3 × 70 = 210 m.'
      }
    ]
  };

  // =========================================================================
  // 8) MÓDULOS 123 E 124 — Área do paralelogramo e do trapézio (Cap. 18)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-123-124'] = {
    titulo: 'Área do paralelogramo e do trapézio',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulos 123 e 124',
    moduloAnterior: 'Perímetro e área de um retângulo',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 121 e 122',
      titulo: 'O Essencial: Perímetro e Área do Retângulo',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 121 e 122: Perímetro e área de um retângulo',
        'Retângulo',
        'Contorno vs. superfície',
        [
          ['1. PERÍMETRO (u)', 'Soma dos 4 lados', 'P = 2(b + h)'],
          ['2. ÁREA (u²)', 'Mede a superfície', 'A = b · h'],
          ['3. QUADRADO (L)', '4 lados congruentes', 'P = 4L e A = L²'],
          ['4. ESCALA', 'Dobrar o lado L', 'P × 2   |   A × 4']
        ]
      ),
      pontos: [
        '<strong>Perímetro</strong> mede o contorno (em m, cm...); <strong>área</strong> mede a superfície (em m², cm²...).',
        'Retângulo: <strong>P = 2(b + h)</strong> e <strong>A = b · h</strong>. Quadrado: <strong>P = 4L</strong> e <strong>A = L²</strong>.',
        'Recortar e recompor figuras preserva a área — base para o paralelogramo e o trapézio!'
      ]
    },
    abertura: [
      {
        id: 'm123-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 30,
        q: 'Qual unidade é adequada para expressar a <strong>área</strong> de uma sala de aula?',
        alts: ['m', 'm²', 'cm', 'kg'],
        correta: 1,
        res: 'Área mede superfície plana e usa unidades ao quadrado, como m² ou cm².'
      },
      {
        id: 'm123-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 30,
        q: 'Qual é a fórmula da <strong>área de um retângulo</strong> de base b e altura h?',
        alts: ['A = b · h', 'A = 2(b + h)', 'A = b + h', 'A = 4b'],
        correta: 0,
        res: 'A área do retângulo é o produto da base pela altura: A = b · h.'
      },
      {
        id: 'm123-ab-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 30,
        q: 'Um quadrado de lado <strong>6 cm</strong> tem perímetro igual a:',
        alts: ['12 cm', '18 cm', '24 cm', '36 cm'],
        correta: 2,
        res: 'P = 4 × 6 = 24 cm.'
      },
      {
        id: 'm123-ab-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 30,
        q: 'Qual a área de um retângulo de <strong>10 cm × 4 cm</strong>?',
        alts: ['14 cm²', '28 cm²', '44 cm²', '40 cm²'],
        correta: 3,
        res: 'A = 10 × 4 = 40 cm².'
      },
      {
        id: 'm123-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 30,
        q: 'Ao recortar um triângulo de um lado de uma figura e encaixá-lo no outro lado sem sobrepor, a área total:',
        alts: ['Permanece igual.', 'Dobra.', 'Diminui à metade.', 'Fica zero.'],
        correta: 0,
        res: 'Decomposição e recomposição preservam a superfície — princípio usado na área do paralelogramo.'
      },
      {
        id: 'm123-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 60,
        q: 'Um quadrado possui área de <strong>64 m²</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['16 m', '32 m', '24 m', '64 m'],
        correta: 1,
        res: 'L = √64 = 8 m. Perímetro: P = 4 × 8 = 32 m.'
      },
      {
        id: 'm123-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 60,
        q: 'Se a base de um retângulo <strong>triplica</strong> e a altura não muda, a área fica:',
        alts: ['Igual.', '6 vezes maior.', '3 vezes maior.', '9 vezes maior.'],
        correta: 2,
        res: 'A nova = (3b)·h = 3·(b·h): triplica.'
      },
      {
        id: 'm123-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 121–122', tempo: 60,
        q: 'Uma parede de <strong>5 m × 3 m</strong> tem uma janela de <strong>2 m × 1 m</strong>. Qual a área a ser pintada?',
        alts: ['15 m²', '14 m²', '12 m²', '13 m²'],
        correta: 3,
        res: 'Área da parede = 15 m²; janela = 2 m². A pintar: 15 − 2 = 13 m².'
      }
    ],
    fechamento: [
      {
        id: 'm123-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 30,
        q: 'No cálculo da área do paralelogramo <strong>A = b · h</strong>, qual medida é a <strong>altura h</strong>?',
        svg: svgParalelogramo('Paralelogramo com base b, altura h perpendicular e lado inclinado', 'base b = 10 cm', 'h = 6 cm', 'lado = 7 cm'),
        alts: [
          'O segmento perpendicular (90°) entre as duas bases paralelas.',
          'Sempre o lado inclinado do paralelogramo.',
          'A soma da base com o lado inclinado.',
          'A metade da base maior.'
        ],
        correta: 0,
        res: 'A altura h forma ângulo reto (90°) com a base; nunca deve ser confundida com o lado inclinado.'
      },
      {
        id: 'm123-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 30,
        q: 'Qual fórmula calcula a área de um <strong>trapézio</strong> de base maior <strong>B</strong>, base menor <strong>b</strong> e altura <strong>h</strong>?',
        alts: [
          'A = B · b · h',
          'A = (B − b) · h / 2',
          'A = (B + b) · h / 2',
          'A = (B + b) · h'
        ],
        correta: 2,
        res: 'Dois trapézios iguais encaixados formam um paralelogramo de base (B + b) e altura h; um só é a metade: (B + b)·h / 2.'
      },
      {
        id: 'm123-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 30,
        q: 'Um paralelogramo tem base <strong>10 cm</strong>, altura <strong>6 cm</strong> e lado inclinado <strong>7 cm</strong>. Qual é a sua <strong>área</strong>?',
        alts: ['70 cm²', '60 cm²', '42 cm²', '34 cm²'],
        correta: 1,
        res: 'Usamos a altura perpendicular: A = b · h = 10 × 6 = 60 cm² (7 cm só entra no perímetro!).'
      },
      {
        id: 'm123-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 30,
        q: 'Um paralelogramo tem base <strong>10 cm</strong>, altura <strong>6 cm</strong> e lado inclinado <strong>7 cm</strong>. Qual é o seu <strong>perímetro</strong>?',
        alts: ['17 cm', '60 cm', '24 cm', '34 cm'],
        correta: 3,
        res: 'Perímetro usa os lados externos: P = 2 × (10 + 7) = 34 cm.'
      },
      {
        id: 'm123-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 30,
        q: 'Um paralelogramo e um retângulo têm a <strong>mesma base</strong> e a <strong>mesma altura</strong>. Sobre suas áreas:',
        alts: [
          'Elas são exatamente iguais.',
          'A do retângulo é sempre maior.',
          'A do paralelogramo é o dobro.',
          'Não é possível comparar.'
        ],
        correta: 0,
        res: 'Ambos têm área b · h: cortar o triângulo da ponta do paralelogramo e mover para o outro lado forma o retângulo.'
      },
      {
        id: 'm123-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 30,
        q: 'O que define um <strong>trapézio</strong> entre os quadriláteros?',
        alts: [
          'Ter os 4 lados obrigatoriamente iguais.',
          'Ter 4 ângulos de 90°.',
          'Possuir exatamente um par de lados paralelos (chamados bases).',
          'Não possuir lados paralelos.'
        ],
        correta: 2,
        res: 'O trapézio possui um par de lados paralelos: a base maior (B) e a base menor (b).'
      },
      {
        id: 'm123-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 60,
        q: 'Calcule a área de um trapézio com <strong>B = 12 m</strong>, <strong>b = 8 m</strong> e altura <strong>h = 5 m</strong>.',
        svg: svgTrapezio('Trapézio com B=12 m, b=8 m e h=5 m', 'B = 12 m', 'b = 8 m', 'h = 5 m'),
        alts: ['40 m²', '50 m²', '60 m²', '100 m²'],
        correta: 1,
        res: 'A = (12 + 8) × 5 ÷ 2 = 20 × 5 ÷ 2 = 50 m².'
      },
      {
        id: 'm123-fe-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 60,
        q: 'Na fórmula do trapézio <strong>A = (B + b) · h / 2</strong>, por que dividimos por 2?',
        alts: [
          'Porque todo trapézio tem 2 lados inclinados.',
          'Porque o trapézio nunca tem base maior.',
          'Para converter cm em m.',
          'Porque juntar dois trapézios congruentes forma um paralelogramo de área (B + b) · h.'
        ],
        correta: 3,
        res: 'Um trapézio corresponde exatamente à metade desse paralelogramo duplo.'
      },
      {
        id: 'm123-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 60,
        q: 'Um paralelogramo tem área <strong>72 cm²</strong> e base <strong>9 cm</strong>. Qual é a medida da altura <strong>h</strong>?',
        alts: ['8 cm', '9 cm', '6 cm', '12 cm'],
        correta: 0,
        res: 'h = A ÷ b = 72 ÷ 9 = 8 cm.'
      },
      {
        id: 'm123-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 60,
        q: 'Se <strong>inclinarmos</strong> mais um paralelogramo mantendo os comprimentos dos lados fixos, a área:',
        alts: [
          'Permanece a mesma.',
          'Aumenta.',
          'Diminui, pois a altura perpendicular fica menor.',
          'Fica igual ao perímetro.'
        ],
        correta: 2,
        res: 'Inclinar reduz a distância perpendicular h entre as bases, diminuindo A = b · h.'
      },
      {
        id: 'm123-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 90,
        q: 'Um trapézio tem área <strong>45 cm²</strong>, base maior <strong>10 cm</strong> e base menor <strong>8 cm</strong>. Qual é sua <strong>altura h</strong>?',
        alts: ['4 cm', '5 cm', '6 cm', '2,5 cm'],
        correta: 1,
        res: '45 = (10 + 8)·h / 2 ⇒ 90 = 18h ⇒ h = 5 cm.'
      },
      {
        id: 'm123-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 123–124', tempo: 90,
        q: 'Um jardim em forma de trapézio tem bases <strong>14 m</strong> e <strong>6 m</strong> e altura <strong>7 m</strong>. Se cada caixa de grama cobre <strong>10 m²</strong>, quantas caixas cobrem todo o jardim?',
        alts: ['5 caixas', '6 caixas', '8 caixas', '7 caixas'],
        correta: 3,
        res: 'A = (14 + 6) × 7 ÷ 2 = 20 × 7 ÷ 2 = 70 m². Caixas: 70 ÷ 10 = 7 caixas.'
      }
    ]
  };

  // =========================================================================
  // 9) MÓDULO 125 — Área do triângulo e do losango (Cap. 18 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-mod-125'] = {
    titulo: 'Área do triângulo e do losango',
    referencia: 'Livro 5 • Entre redes e relações • Matemática • Módulo 125',
    moduloAnterior: 'Área do paralelogramo e do trapézio',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Módulos 123 e 124',
      titulo: 'O Essencial: Paralelogramo e Trapézio',
      mapaSvg: svgMapa(
        'Mapa mental dos Módulos 123 e 124: Área do paralelogramo e do trapézio',
        'Áreas Planas',
        'Paralelogramo & Trapézio',
        [
          ['1. PARALELOGRAMO', 'Equivalente ao retângulo', 'A = b · h'],
          ['2. ALTURA h', 'Sempre perpendicular (90°)', 'Não use o lado inclinado'],
          ['3. TRAPÉZIO', 'Duas bases paralelas', 'A = (B + b) · h / 2'],
          ['4. PERÍMETRO', 'Soma dos lados externos', 'Altura interna não entra']
        ]
      ),
      pontos: [
        '<strong>Paralelogramo:</strong> <strong>A = b · h</strong>, com altura h sempre perpendicular à base.',
        '<strong>Trapézio:</strong> <strong>A = (B + b) · h / 2</strong> (metade de um paralelogramo de base B + b).',
        'Perímetro usa apenas os <strong>lados do contorno</strong>, nunca a altura interna.'
      ]
    },
    abertura: [
      {
        id: 'm125-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 30,
        q: 'Qual fórmula dá a área do <strong>paralelogramo</strong>?',
        alts: ['A = b · h', 'A = b · h / 2', 'A = (B + b) · h', 'A = 2(b + h)'],
        correta: 0,
        res: 'A área do paralelogramo é base vezes altura perpendicular: A = b · h.'
      },
      {
        id: 'm125-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 30,
        q: 'Na fórmula do trapézio, as letras <strong>B</strong> e <strong>b</strong> representam:',
        alts: [
          'As duas alturas.',
          'Os dois lados inclinados.',
          'A base maior e a base menor (lados paralelos).',
          'As diagonais.'
        ],
        correta: 2,
        res: 'B e b são os comprimentos dos lados paralelos do trapézio.'
      },
      {
        id: 'm125-ab-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 30,
        q: 'Qual a área de um paralelogramo com <strong>b = 8 m</strong> e <strong>h = 4 m</strong>?',
        alts: ['12 m²', '32 m²', '16 m²', '24 m²'],
        correta: 1,
        res: 'A = 8 × 4 = 32 m².'
      },
      {
        id: 'm125-ab-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 30,
        q: 'A altura de um polígono sempre forma com a base um ângulo de:',
        alts: ['45°', '60°', '180°', '90° (reto)'],
        correta: 3,
        res: 'A altura é a menor distância entre a base e o lado/vértice oposto: sempre perpendicular (90°).'
      },
      {
        id: 'm125-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 30,
        q: 'Se traçarmos uma diagonal em um paralelogramo, obtemos:',
        alts: [
          'Dois triângulos congruentes (de mesma área).',
          'Dois quadrados.',
          'Três trapézios.',
          'Dois círculos.'
        ],
        correta: 0,
        res: 'Por isso a área do triângulo é exatamente a metade da área do paralelogramo: b · h / 2!'
      },
      {
        id: 'm125-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 60,
        q: 'Um trapézio tem <strong>B = 10 cm</strong>, <strong>b = 4 cm</strong> e <strong>h = 6 cm</strong>. Sua área é:',
        alts: ['28 cm²', '42 cm²', '84 cm²', '36 cm²'],
        correta: 1,
        res: 'A = (10 + 4) × 6 ÷ 2 = 14 × 3 = 42 cm².'
      },
      {
        id: 'm125-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 60,
        q: 'Ao transformar um trapézio cuja base menor <strong>b</strong> diminui até virar zero (um ponto), obtemos um:',
        alts: ['Retângulo.', 'Losango.', 'Triângulo.', 'Quadrado.'],
        correta: 2,
        res: 'Com b = 0, a fórmula (B + 0)·h/2 vira exatamente B·h/2 — a área do triângulo!'
      },
      {
        id: 'm125-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Mód. 123–124', tempo: 60,
        q: 'Um paralelogramo tem lados <strong>9 cm</strong> e <strong>5 cm</strong> e altura <strong>4 cm</strong> relativa à base 9 cm. Qual sua área?',
        alts: ['45 cm²', '28 cm²', '20 cm²', '36 cm²'],
        correta: 3,
        res: 'A = base × altura relativa = 9 × 4 = 36 cm².'
      }
    ],
    fechamento: [
      {
        id: 'm125-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 30,
        q: 'Por que a fórmula da área do <strong>triângulo</strong> é <strong>A = (b · h) / 2</strong>?',
        svg: svgTriangulo('Triângulo com base b e altura perpendicular h', '110,108 310,108 190,26', '#dbeafe', '#1d4ed8', [
          { x: 210, y: 125, t: 'base b = 12 cm', c: '#1e3a8a' },
          { x: 200, y: 70, t: 'h = 7 cm', a: 'start', c: '#b91c1c' }
        ], '<line x1="190" y1="26" x2="190" y2="108" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/><rect x="190" y="96" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.5"/>'),
        alts: [
          'Porque todo triângulo é a metade de um paralelogramo de mesma base e altura.',
          'Porque o triângulo tem 2 lados.',
          'Porque a altura é sempre o dobro da base.',
          'Para calcular o perímetro.'
        ],
        correta: 0,
        res: 'Dois triângulos idênticos encaixados formam um paralelogramo de área b · h; logo um só tem área b · h / 2.'
      },
      {
        id: 'm125-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 30,
        q: 'Qual fórmula calcula a área de um <strong>losango</strong> a partir de suas diagonais <strong>D</strong> e <strong>d</strong>?',
        svg: svgLosango('Losango com diagonais D e d perpendiculares', 'D (diagonal maior)', 'd'),
        alts: ['A = D · d', 'A = D + d', 'A = (D · d) / 2', 'A = 4 · D'],
        correta: 2,
        res: 'O losango ocupa exatamente metade do retângulo circunscrito de lados D e d: A = (D · d) / 2.'
      },
      {
        id: 'm125-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 30,
        q: 'Calcule a área de um triângulo com base <strong>12 cm</strong> e altura <strong>7 cm</strong>.',
        alts: ['84 cm²', '42 cm²', '19 cm²', '38 cm²'],
        correta: 1,
        res: 'A = (12 × 7) ÷ 2 = 84 ÷ 2 = 42 cm².'
      },
      {
        id: 'm125-fe-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 30,
        q: 'Um losango tem diagonais <strong>D = 10 cm</strong> e <strong>d = 6 cm</strong>. Qual é a sua área?',
        alts: ['60 cm²', '16 cm²', '32 cm²', '30 cm²'],
        correta: 3,
        res: 'A = (10 × 6) ÷ 2 = 60 ÷ 2 = 30 cm².'
      },
      {
        id: 'm125-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 30,
        q: 'Em um <strong>triângulo retângulo</strong>, quais lados podem ser usados diretamente como base e altura?',
        alts: [
          'Os dois lados que formam o ângulo de 90° (catetos).',
          'Apenas o maior lado (hipotenusa).',
          'Qualquer par de vértices.',
          'Apenas a soma dos lados.'
        ],
        correta: 0,
        res: 'Como os catetos já são perpendiculares entre si, um serve de base e o outro de altura.'
      },
      {
        id: 'm125-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 30,
        q: 'As diagonais de um losango sempre se cruzam formando ângulos de:',
        alts: ['45°', '60°', '90° (perpendiculares)', '120°'],
        correta: 2,
        res: 'As diagonais do losango são perpendiculares e se cortam ao meio, dividindo-o em 4 triângulos retângulos iguais.'
      },
      {
        id: 'm125-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 60,
        q: 'Um triângulo retângulo tem lados perpendiculares medindo <strong>6 cm</strong> e <strong>8 cm</strong>. Sua área é:',
        alts: ['48 cm²', '24 cm²', '14 cm²', '28 cm²'],
        correta: 1,
        res: 'A = (6 × 8) ÷ 2 = 24 cm².'
      },
      {
        id: 'm125-fe-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 60,
        q: 'Dois triângulos diferentes têm a mesma base <strong>b</strong> e a mesma altura <strong>h</strong>. Suas áreas são:',
        alts: [
          'Sempre diferentes se um for obtusângulo.',
          'Impossíveis de calcular sem os ângulos.',
          'Proporcionais ao perímetro.',
          'Exatamente iguais.'
        ],
        correta: 3,
        res: 'A área depende apenas de b e h: mudar a inclinação mantendo o vértice na mesma paralela à base conserva a área.'
      },
      {
        id: 'm125-fe-09', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 60,
        q: 'Comparando um <strong>triângulo (b = 8, h = 6)</strong> com um <strong>losango (D = 8, d = 6)</strong>, concluímos que:',
        alts: [
          'Ambos têm a mesma área (24 u²).',
          'O losango tem o dobro da área.',
          'O triângulo tem metade da área do losango.',
          'O losango tem área 48 u².'
        ],
        correta: 0,
        res: 'Triângulo: (8×6)/2 = 24. Losango: (8×6)/2 = 24. Áreas iguais!'
      },
      {
        id: 'm125-fe-10', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 60,
        q: 'Uma bandeirinha triangular de base <strong>20 cm</strong> e altura <strong>15 cm</strong> tem área de:',
        alts: ['300 cm²', '70 cm²', '150 cm²', '175 cm²'],
        correta: 2,
        res: 'A = (20 × 15) ÷ 2 = 300 ÷ 2 = 150 cm².'
      },
      {
        id: 'm125-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 90,
        q: 'Um losango tem área <strong>48 cm²</strong> e diagonal maior <strong>D = 12 cm</strong>. Quanto mede a diagonal menor <strong>d</strong>?',
        alts: ['4 cm', '8 cm', '6 cm', '12 cm'],
        correta: 1,
        res: '48 = (12 · d) / 2 ⇒ 96 = 12d ⇒ d = 8 cm.'
      },
      {
        id: 'm125-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Mód. 125', tempo: 90,
        q: 'Um triângulo tem área <strong>36 m²</strong> e base <strong>9 m</strong>. Qual é a medida da altura <strong>h</strong>?',
        alts: ['4 m', '6 m', '9 m', '8 m'],
        correta: 3,
        res: '36 = (9 · h) / 2 ⇒ 72 = 9h ⇒ h = 8 m.'
      }
    ]
  };

  // =========================================================================
  // 10) GEO MÓDULO 18 — Adição e subtração de ângulos (Cap. 5 • OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-geo-mod-18'] = {
    titulo: 'Adição e subtração de ângulos',
    referencia: 'Livro 5 • Entre redes e relações • Geometria • Módulo 18',
    moduloAnterior: null,
    fechamento: [
      {
        id: 'g18-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 30,
        q: 'No sistema sexagesimal (base 60) de medidas de ângulos, <strong>1 grau (1°)</strong> equivale a:',
        svg: svgCard('Sistema sexagesimal de ângulos', 'BASE 60 (GRAUS, MINUTOS, SEGUNDOS)', '1° = 60′   •   1′ = 60″', '1° = 3 600″  |  Reagrupe a cada 60!', '#eff6ff', '#2563eb', '#1d4ed8'),
        alts: ['60 minutos (60′).', '100 minutos (100′).', '10 minutos (10′).', '30 minutos (30′).'],
        correta: 0,
        res: 'Na base 60, cada grau divide-se em 60 minutos (60′) e cada minuto em 60 segundos (60″).'
      },
      {
        id: 'g18-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 30,
        q: 'Em uma soma de ângulos, obtemos <strong>18° 75′</strong>. Como escrever na forma simplificada correta?',
        alts: ['18° 75′', '19° 25′', '19° 15′', '20° 15′'],
        correta: 2,
        res: '75′ = 60′ + 15′ = 1° + 15′. Somando ao 18°: 19° 15′.'
      },
      {
        id: 'g18-fe-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 30,
        q: 'Ao subtrair ângulos, quando o minuto do minuendo é menor que o do subtraendo, devemos:',
        alts: [
          'Emprestar 1° e somar 100′ aos minutos.',
          'Emprestar 1° e somar 60′ aos minutos.',
          'Inverter a subtração.',
          'Ignorar os minutos.'
        ],
        correta: 1,
        res: 'Cada grau emprestado vale exatamente 60 minutos (base 60), e não 100!'
      },
      {
        id: 'g18-fe-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 30,
        q: 'Quanto é <strong>25° 20′ + 14° 35′</strong>?',
        alts: ['39° 15′', '40° 55′', '38° 55′', '39° 55′'],
        correta: 3,
        res: 'Graus: 25° + 14° = 39°. Minutos: 20′ + 35′ = 55′ (já menor que 60′). Resultado: 39° 55′.'
      },
      {
        id: 'g18-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 30,
        q: 'Quantos <strong>segundos (″)</strong> existem em <strong>1 minuto (1′)</strong> de ângulo?',
        alts: ['60″', '100″', '360″', '10″'],
        correta: 0,
        res: 'Assim como no relógio, 1′ = 60″.'
      },
      {
        id: 'g18-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 30,
        q: 'Na forma simplificada de um ângulo em graus, minutos e segundos, minutos e segundos devem ser:',
        alts: [
          'Maiores ou iguais a 60.',
          'Sempre múltiplos de 10.',
          'Menores que 60.',
          'Sempre iguais a zero.'
        ],
        correta: 2,
        res: 'Sempre que atingir 60′ ou 60″, reagrupamos 60 para a unidade imediatamente maior.'
      },
      {
        id: 'g18-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 60,
        q: 'Calcule <strong>12° 40′ + 15° 35′</strong> na forma simplificada.',
        alts: ['27° 15′', '28° 15′', '28° 25′', '27° 75′'],
        correta: 1,
        res: '12° + 15° = 27° e 40′ + 35′ = 75′ = 1° 15′. Total: 28° 15′.'
      },
      {
        id: 'g18-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 60,
        q: 'Qual é o resultado de <strong>40° 15′ − 18° 40′</strong>?',
        alts: ['22° 25′', '22° 35′', '21° 25′', '21° 35′'],
        correta: 3,
        res: 'Emprestamos 1°: 39° 75′ − 18° 40′ = 21° 35′.'
      },
      {
        id: 'g18-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 60,
        q: 'Qual é o <strong>complemento</strong> (o que falta para 90°) de <strong>37° 25′</strong>?',
        svg: svgCard('Complemento de 37° 25′', 'EMPRÉSTIMO DE 90°', '90° = 89° 60′', '89° 60′ − 37° 25′ = ?', '#fef3c7', '#d97706', '#92400e'),
        alts: ['52° 35′', '53° 35′', '52° 75′', '53° 25′'],
        correta: 0,
        res: '90° = 89° 60′. Subtraindo 37° 25′: (89 − 37)° (60 − 25)′ = 52° 35′.'
      },
      {
        id: 'g18-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 60,
        q: 'Por que somar <strong>45′ + 45′ = 90′</strong> e deixar assim está incompleto?',
        alts: [
          'Porque 90′ não existe em ângulos.',
          'Porque a soma está errada.',
          'Porque 90′ contém 1 grau inteiro e deve ser escrito como 1° 30′.',
          'Porque devemos subtrair 100.'
        ],
        correta: 2,
        res: '90′ = 60′ + 30′ = 1° 30′ na forma padronizada.'
      },
      {
        id: 'g18-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 90,
        q: 'Calcule <strong>23° 45′ 50″ + 10° 20′ 30″</strong> na forma simplificada.',
        alts: ['33° 06′ 20″', '34° 06′ 20″', '34° 05′ 20″', '34° 16′ 20″'],
        correta: 1,
        res: '33° 65′ 80″ → 80″ = 1′ 20″ → 33° 66′ 20″ → 66′ = 1° 06′ → 34° 06′ 20″.'
      },
      {
        id: 'g18-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 18', tempo: 90,
        q: 'Qual é o <strong>suplemento</strong> (o que falta para 180°) de <strong>112° 18′ 40″</strong>?',
        alts: ['68° 41′ 20″', '67° 42′ 20″', '67° 41′ 60″', '67° 41′ 20″'],
        correta: 3,
        res: '180° = 179° 59′ 60″. Subtraindo 112° 18′ 40″: 67° 41′ 20″.'
      }
    ]
  };

  // =========================================================================
  // 11) GEO MÓDULO 19 — Multiplicação e divisão de ângulos (Cap. 5)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-geo-mod-19'] = {
    titulo: 'Multiplicação e divisão de ângulos',
    referencia: 'Livro 5 • Entre redes e relações • Geometria • Módulo 19',
    moduloAnterior: 'Adição e subtração de ângulos',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geometria Módulo 18',
      titulo: 'O Essencial: Adição e Subtração de Ângulos',
      mapaSvg: svgMapa(
        'Mapa mental de Geometria Módulo 18: Adição e subtração de ângulos',
        'Base 60',
        'Adição e Subtração',
        [
          ['1. EQUIVALÊNCIAS', 'Sistema sexagesimal', '1° = 60′  |  1′ = 60″'],
          ['2. ADIÇÃO', 'Some coluna por coluna', '60′ → +1°  |  60″ → +1′'],
          ['3. SUBTRAÇÃO', 'Faltou minuto/segundo?', 'Empreste 1° = 60′'],
          ['4. REESCRITAS', '90° = 89° 60′', '180° = 179° 59′ 60″']
        ]
      ),
      pontos: [
        'Em ângulos usamos a <strong>base 60</strong>: <strong>1° = 60′</strong> e <strong>1′ = 60″</strong>.',
        'Na adição, sempre que minutos ou segundos atingirem 60, reagrupamos para a unidade maior.',
        'Na subtração, emprestamos <strong>1° = 60′</strong> (ou 1′ = 60″) — nunca 100!'
      ]
    },
    abertura: [
      {
        id: 'g19-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 30,
        q: 'Como reescrever <strong>90°</strong> para subtrair <strong>24° 15′</strong> com facilidade?',
        alts: ['90° 60′', '89° 60′', '89° 100′', '80° 60′'],
        correta: 1,
        res: 'Retiramos 1° de 90° e o convertemos em 60′: 89° 60′.'
      },
      {
        id: 'g19-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 30,
        q: 'Simplificando <strong>80′</strong> (80 minutos de ângulo), obtemos:',
        alts: ['1° 20′', '1° 30′', '2° 20′', '0° 80′'],
        correta: 0,
        res: '80′ = 60′ + 20′ = 1° 20′.'
      },
      {
        id: 'g19-ab-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 30,
        q: 'Calcule <strong>10° 40′ + 5° 30′</strong>.',
        alts: ['15° 10′', '15° 70′', '16° 10′', '16° 20′'],
        correta: 2,
        res: '15° 70′ = 16° 10′.'
      },
      {
        id: 'g19-ab-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 30,
        q: 'Quantos minutos equivalem a <strong>2°</strong>?',
        alts: ['60′', '100′', '200′', '120′'],
        correta: 3,
        res: '2 × 60′ = 120′.'
      },
      {
        id: 'g19-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 30,
        q: 'Na expressão <strong>180° = 179° 59′ 60″</strong>, os valores somados realmente totalizam 180°?',
        alts: [
          'Sim, pois 60″ = 1′ e 59′ + 1′ = 60′ = 1°.',
          'Não, falta 1 segundo.',
          'Não, passa de 180°.',
          'Só vale para triângulos.'
        ],
        correta: 0,
        res: 'Reagrupando de trás para frente: 60″ → 1′ → 60′ → 1° → 180° exatos.'
      },
      {
        id: 'g19-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 60,
        q: 'Quanto é <strong>50° 10′ − 20° 25′</strong>?',
        alts: ['30° 15′', '29° 45′', '29° 85′', '30° 45′'],
        correta: 1,
        res: '49° 70′ − 20° 25′ = 29° 45′.'
      },
      {
        id: 'g19-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 60,
        q: 'Na soma de 3 ângulos de <strong>14° 25′</strong>, também podemos pensar como:',
        alts: [
          'Subtração sucessiva.',
          'Divisão por 3.',
          'Multiplicação 3 · (14° 25′) com reagrupamento na base 60.',
          'Potenciação.'
        ],
        correta: 2,
        res: 'Multiplicar um ângulo por um natural n equivale a somá-lo n vezes e simplificar na base 60.'
      },
      {
        id: 'g19-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 18', tempo: 60,
        q: 'Quanto é <strong>1° + 60′ + 60″</strong>?',
        alts: ['1° 61′', '2° 00′ 60″', '2° 02′', '2° 01′'],
        correta: 3,
        res: '60′ = 1° e 60″ = 1′. Logo 1° + 1° + 1′ = 2° 01′.'
      }
    ],
    fechamento: [
      {
        id: 'g19-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 30,
        q: 'Ao multiplicar um ângulo em graus, minutos e segundos por um número natural <strong>n</strong>, devemos:',
        alts: [
          'Multiplicar apenas os graus.',
          'Multiplicar graus, minutos e segundos por n e depois simplificar na base 60.',
          'Somar n a cada unidade.',
          'Dividir os minutos por 60 antes de multiplicar.'
        ],
        correta: 1,
        res: 'Multiplica-se cada coluna separadamente e reagrupa-se de trás para frente (segundos → minutos → graus).'
      },
      {
        id: 'g19-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 30,
        q: 'Na <strong>divisão</strong> de um ângulo por um natural, o que fazemos quando <strong>sobra resto nos graus</strong>?',
        svg: svgCard('Divisão na base 60', 'RESTO EM GRAUS', '1° de resto → +60′ nos minutos', 'Ex.: (35° 20′) ÷ 2 → 1° = 60′ ⇒ 80′ ÷ 2', '#f5f3ff', '#7c3aed', '#6d28d9'),
        alts: [
          'Multiplicamos o resto por 60 e somamos aos minutos.',
          'Descartamos o resto.',
          'Somamos 100 aos minutos.',
          'Paramos a conta imediatamente.'
        ],
        correta: 0,
        res: 'Cada 1° de resto equivale a 60′, que são somados aos minutos antes de continuar a divisão.'
      },
      {
        id: 'g19-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 30,
        q: 'Calcule <strong>3 · (14° 25′)</strong> na forma simplificada.',
        alts: ['42° 75′', '43° 25′', '43° 15′', '44° 15′'],
        correta: 2,
        res: '3 × 14° = 42° e 3 × 25′ = 75′ = 1° 15′. Resultado: 43° 15′.'
      },
      {
        id: 'g19-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 30,
        q: 'Um aluno calculou <strong>2 · (27° 35′) = 54° 70′</strong> e parou por aí. O que falta fazer para padronizar o resultado?',
        alts: [
          'Nada, pois 54° 70′ já está simplificado.',
          'Subtrair 100′ e somar 1°.',
          'Dividir 70′ por 2.',
          'Converter 60′ em 1°, obtendo 55° 10′.'
        ],
        correta: 3,
        res: 'Na forma simplificada os minutos devem ser menores que 60: 70′ = 1° 10′, logo 54° + 1° 10′ = 55° 10′.'
      },
      {
        id: 'g19-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 30,
        q: 'A <strong>bissetriz</strong> de um ângulo realiza qual operação sobre sua medida?',
        alts: ['Divisão por 2.', 'Multiplicação por 2.', 'Subtração de 90°.', 'Soma de 180°.'],
        correta: 0,
        res: 'A bissetriz divide o ângulo em dois ângulos congruentes (metade cada um).'
      },
      {
        id: 'g19-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 30,
        q: 'Se sobram <strong>2° de resto</strong> em uma divisão de ângulo, quantos minutos devemos somar à coluna dos minutos?',
        alts: ['20′', '60′', '120′', '200′'],
        correta: 2,
        res: '2° × 60 = 120′.'
      },
      {
        id: 'g19-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 60,
        q: 'Calcule <strong>(35° 20′) ÷ 2</strong>.',
        alts: ['17° 10′', '17° 40′', '18° 40′', '17° 30′'],
        correta: 1,
        res: '35° ÷ 2 = 17° e resto 1° (= 60′). Somando: 80′ ÷ 2 = 40′. Resultado: 17° 40′.'
      },
      {
        id: 'g19-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 60,
        q: 'Quanto é <strong>(43° 30′) ÷ 3</strong>?',
        alts: ['14° 10′', '14° 20′', '15° 30′', '14° 30′'],
        correta: 3,
        res: '43° ÷ 3 = 14° e resto 1° (= 60′). Somando: 90′ ÷ 3 = 30′. Resultado: 14° 30′.'
      },
      {
        id: 'g19-fe-09', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 60,
        q: 'Por que começamos a <strong>simplificação da multiplicação</strong> pelos segundos e a <strong>divisão</strong> pelos graus?',
        alts: [
          'Porque na multiplicação o excesso sobe (″→′→°) e na divisão o resto desce (°→′→″).',
          'Por mera preferência estética.',
          'Porque graus não podem ser divididos.',
          'Porque segundos não existem na divisão.'
        ],
        correta: 0,
        res: 'Carregar excesso sobe na base 60; converter resto desce na base 60!'
      },
      {
        id: 'g19-fe-10', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 60,
        q: 'A bissetriz de um ângulo de <strong>67° 40′</strong> gera dois ângulos iguais de:',
        alts: ['33° 20′', '34° 50′', '33° 50′', '33° 40′'],
        correta: 2,
        res: '67° ÷ 2 = 33° resto 1° (= 60′). (60′ + 40′) ÷ 2 = 100′ ÷ 2 = 50′. Resultado: 33° 50′.'
      },
      {
        id: 'g19-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 90,
        q: 'Calcule <strong>4 · (12° 18′ 20″)</strong> na forma simplificada.',
        alts: ['48° 13′ 20″', '49° 13′ 20″', '49° 12′ 20″', '49° 13′ 80″'],
        correta: 1,
        res: '48° 72′ 80″ → 80″ = 1′ 20″ → 48° 73′ 20″ → 73′ = 1° 13′ → 49° 13′ 20″.'
      },
      {
        id: 'g19-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 19', tempo: 90,
        q: 'Calcule <strong>(29° 15′) ÷ 2</strong> com segundos.',
        alts: ['14° 37′ 15″', '14° 37′ 60″', '14° 36′ 30″', '14° 37′ 30″'],
        correta: 3,
        res: '29° ÷ 2 = 14° resto 1° (= 60′). 75′ ÷ 2 = 37′ resto 1′ (= 60″). 60″ ÷ 2 = 30″ ⇒ 14° 37′ 30″.'
      }
    ]
  };

  // =========================================================================
  // 12) GEO MÓDULO 22 — Triângulos — introdução (Cap. 6 • OPENER)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-geo-mod-22'] = {
    titulo: 'Triângulos — introdução',
    referencia: 'Livro 5 • Entre redes e relações • Geometria • Módulo 22',
    moduloAnterior: null,
    fechamento: [
      {
        id: 'g22-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 30,
        q: 'Quantos <strong>lados, vértices e ângulos internos</strong> possui todo triângulo?',
        alts: ['3 de cada.', '4 lados e 3 vértices.', '3 lados e 4 ângulos.', 'Depende do tipo.'],
        correta: 0,
        res: 'O triângulo é o polígono com menor número de lados: 3 lados, 3 vértices e 3 ângulos internos.'
      },
      {
        id: 'g22-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 30,
        q: 'Um triângulo que possui os <strong>3 lados com medidas diferentes</strong> chama-se:',
        alts: ['Equilátero.', 'Isósceles.', 'Escaleno.', 'Retângulo.'],
        correta: 2,
        res: 'Escaleno: 3 lados distintos. Isósceles: 2 lados congruentes (pelo menos). Equilátero: 3 lados congruentes.'
      },
      {
        id: 'g22-fe-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 30,
        q: 'Qual nome recebe o triângulo que possui os <strong>3 lados congruentes</strong>?',
        svg: svgTriangulo('Triângulo equilátero com três lados iguais', '150,110 270,110 210,18', '#dcfce7', '#059669', [
          { x: 210, y: 126, t: 'a = 6 cm', c: '#065f46' },
          { x: 162, y: 62, t: '6 cm', a: 'end', c: '#065f46' },
          { x: 258, y: 62, t: '6 cm', a: 'start', c: '#065f46' }
        ], '<line x1="205" y1="104" x2="215" y2="116" stroke="#065f46" stroke-width="2"/><line x1="173" y1="68" x2="185" y2="62" stroke="#065f46" stroke-width="2"/><line x1="235" y1="62" x2="247" y2="68" stroke="#065f46" stroke-width="2"/>'),
        alts: ['Escaleno.', 'Equilátero.', 'Isósceles apenas.', 'Obtusângulo.'],
        correta: 1,
        res: 'Equilátero significa “lados iguais” (e seus 3 ângulos também medem 60° cada).'
      },
      {
        id: 'g22-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 30,
        q: 'Quanto aos <strong>ângulos</strong>, um triângulo com <strong>um ângulo de 90°</strong> é classificado como:',
        alts: ['Acutângulo.', 'Obtusângulo.', 'Equilátero.', 'Retângulo.'],
        correta: 3,
        res: 'Triângulo retângulo possui exatamente um ângulo reto (90°).'
      },
      {
        id: 'g22-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 30,
        q: 'Um triângulo é chamado de <strong>acutângulo</strong> quando:',
        alts: [
          'Os 3 ângulos internos são agudos (menores que 90°).',
          'Possui um ângulo maior que 90°.',
          'Possui dois ângulos retos.',
          'Tem 3 lados diferentes.'
        ],
        correta: 0,
        res: 'Acutângulo: todos os três ângulos são menores que 90°.'
      },
      {
        id: 'g22-fe-06', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 30,
        q: 'Um triângulo tem lados <strong>7 cm, 7 cm e 4 cm</strong>. Qual é sua classificação quanto aos lados e seu perímetro?',
        alts: [
          'Escaleno; P = 18 cm.',
          'Equilátero; P = 21 cm.',
          'Isósceles; P = 18 cm.',
          'Isósceles; P = 14 cm.'
        ],
        correta: 2,
        res: 'Dois lados iguais (7 cm) ⇒ isósceles. Perímetro: 7 + 7 + 4 = 18 cm.'
      },
      {
        id: 'g22-fe-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 60,
        q: 'Um triângulo possui um ângulo interno de <strong>115°</strong>. Ele é classificado como:',
        alts: ['Acutângulo.', 'Obtusângulo.', 'Retângulo.', 'Equilátero.'],
        correta: 1,
        res: 'Como 115° > 90°, trata-se de um ângulo obtuso — logo o triângulo é obtusângulo.'
      },
      {
        id: 'g22-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 60,
        q: 'Um triângulo <strong>equilátero</strong> tem perímetro <strong>27 cm</strong>. Quanto mede cada lado?',
        alts: ['6 cm', '7 cm', '8 cm', '9 cm'],
        correta: 3,
        res: 'Como os 3 lados são congruentes: 27 ÷ 3 = 9 cm cada.'
      },
      {
        id: 'g22-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 60,
        q: 'Observe o triângulo com ângulos <strong>90°, 45° e 45°</strong>. Sua dupla classificação correta é:',
        svg: svgTriangulo('Triângulo retângulo isósceles 90, 45, 45 graus', '130,112 270,112 130,26', '#eff6ff', '#1d4ed8', [
          { x: 152, y: 58, t: '45°', c: '#1d4ed8', sz: 11 },
          { x: 230, y: 105, t: '45°', c: '#1d4ed8', sz: 11 },
          { x: 200, y: 127, t: 'L', c: '#0f172a' },
          { x: 118, y: 72, t: 'L', a: 'end', c: '#0f172a' }
        ], '<rect x="130" y="98" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>'),
        alts: [
          'Retângulo e isósceles.',
          'Retângulo e equilátero.',
          'Obtusângulo e escaleno.',
          'Acutângulo e isósceles.'
        ],
        correta: 0,
        res: 'Tem um ângulo de 90° (retângulo) e dois ângulos/lados iguais (isósceles).'
      },
      {
        id: 'g22-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 60,
        q: 'Qual combinação de classificação é <strong>IMPOSSÍVEL</strong> em um triângulo plano?',
        alts: [
          'Retângulo e escaleno.',
          'Obtusângulo e isósceles.',
          'Equilátero e retângulo.',
          'Acutângulo e escaleno.'
        ],
        correta: 2,
        res: 'Todo triângulo equilátero tem ângulos de 60° (acutângulo) — nunca pode ter um ângulo de 90°.'
      },
      {
        id: 'g22-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 90,
        q: 'Um triângulo <strong>isósceles</strong> tem base medindo <strong>8 cm</strong> e perímetro <strong>26 cm</strong>. Quanto mede cada um dos dois lados iguais?',
        alts: ['8 cm', '9 cm', '10 cm', '18 cm'],
        correta: 1,
        res: '2L + 8 = 26 ⇒ 2L = 18 ⇒ L = 9 cm cada lado congruente.'
      },
      {
        id: 'g22-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 22', tempo: 90,
        q: 'Um marceneiro cortou um suporte triangular cujos ângulos internos medem <strong>x</strong>, <strong>x</strong> e <strong>x + 30°</strong>. Qual é a sua classificação quanto aos <strong>ângulos</strong> e aos <strong>lados</strong>?',
        alts: ['Retângulo e escaleno.', 'Obtusângulo e isósceles.', 'Equilátero e acutângulo.', 'Acutângulo e isósceles.'],
        correta: 3,
        res: 'x + x + x + 30° = 180° ⇒ 3x = 150° ⇒ x = 50°. Os ângulos são 50°, 50° e 80° (todos < 90° ⇒ acutângulo; dois iguais ⇒ isósceles).'
      }
    ]
  };

  // =========================================================================
  // 13) GEO MÓDULO 23 — Unidades de medida de tempo (Cap. 6 • non-opener)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-geo-mod-23'] = {
    titulo: 'Unidades de medida de tempo',
    referencia: 'Livro 5 • Entre redes e relações • Geometria • Módulo 23',
    moduloAnterior: 'Triângulos — introdução',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geometria Módulo 22',
      titulo: 'O Essencial: Triângulos — Introdução',
      mapaSvg: svgMapa(
        'Mapa mental de Geometria Módulo 22: Triângulos — introdução',
        'Triângulos',
        'Lados e Ângulos',
        [
          ['1. ELEMENTOS', '3 vértices e 3 lados', '3 ângulos internos'],
          ['2. PELOS LADOS', 'Equilátero (3 iguais)', 'Isósceles (2) | Escaleno (0)'],
          ['3. PELOS ÂNGULOS', 'Acutângulo (3 < 90°)', 'Retângulo (90°) | Obtus. (>90°)'],
          ['4. ATENÇÃO', 'Equilátero = sempre', 'acutângulo (60°, 60°, 60°)']
        ]
      ),
      pontos: [
        'Quanto aos <strong>lados:</strong> equilátero (3 iguais), isósceles (2 iguais) ou escaleno (todos diferentes).',
        'Quanto aos <strong>ângulos:</strong> acutângulo (3 < 90°), retângulo (1 = 90°) ou obtusângulo (1 > 90°).',
        'Um triângulo pode combinar classificações (ex.: <strong>retângulo isósceles</strong>), mas nunca equilátero retângulo.'
      ]
    },
    abertura: [
      {
        id: 'g23-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 30,
        q: 'Um triângulo com lados <strong>5 cm, 5 cm e 5 cm</strong> é chamado de:',
        alts: ['Equilátero.', 'Isósceles apenas.', 'Escaleno.', 'Obtusângulo.'],
        correta: 0,
        res: 'Todos os três lados são congruentes: triângulo equilátero.'
      },
      {
        id: 'g23-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 30,
        q: 'Qual é o triângulo que possui <strong>um ângulo obtuso</strong> (maior que 90°)?',
        alts: ['Acutângulo.', 'Retângulo.', 'Obtusângulo.', 'Escaleno.'],
        correta: 2,
        res: 'Obtusângulo possui um ângulo maior que 90° e dois agudos.'
      },
      {
        id: 'g23-ab-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 30,
        q: 'Um triângulo com lados <strong>4 cm, 6 cm e 8 cm</strong> é:',
        alts: ['Equilátero.', 'Escaleno.', 'Isósceles.', 'Retângulo.'],
        correta: 1,
        res: 'Três lados diferentes entre si: triângulo escaleno.'
      },
      {
        id: 'g23-ab-04', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 30,
        q: 'O perímetro de um triângulo equilátero de lado <strong>8 cm</strong> é:',
        alts: ['16 cm', '20 cm', '32 cm', '24 cm'],
        correta: 3,
        res: 'P = 3 × 8 = 24 cm.'
      },
      {
        id: 'g23-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 30,
        q: 'Quantos ângulos <strong>retos (90°)</strong> pode ter um único triângulo?',
        alts: ['No máximo 1.', 'Até 2.', 'Sempre 3.', 'Nenhum.'],
        correta: 0,
        res: 'A soma dos ângulos é 180°; dois ângulos de 90° já somariam 180°, sobrando 0° para o terceiro.'
      },
      {
        id: 'g23-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 60,
        q: 'Um triângulo isósceles tem lados iguais de <strong>6 cm</strong> e perímetro <strong>17 cm</strong>. A base mede:',
        alts: ['4 cm', '5 cm', '6 cm', '7 cm'],
        correta: 1,
        res: 'Base = 17 − (6 + 6) = 17 − 12 = 5 cm.'
      },
      {
        id: 'g23-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 60,
        q: 'No triângulo retângulo, os ângulos que não são retos são necessariamente:',
        alts: ['Obtusos.', 'Retos.', 'Agudos (< 90°).', 'Maiores que 100°.'],
        correta: 2,
        res: 'Os outros dois juntos somam 90°, então cada um é obrigatoriamente menor que 90°.'
      },
      {
        id: 'g23-ab-08', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 22', tempo: 60,
        q: 'Qual ligação o módulo de <strong>unidades de tempo</strong> tem com ângulos?',
        alts: [
          'Nenhuma ligação.',
          'Ambos usam base 100.',
          'Ambos são medidos em metros.',
          'Ambos usam a base sexagesimal (base 60): 1 h = 60 min e 1° = 60′.'
        ],
        correta: 3,
        res: 'A estrutura de conversão e reagrupamento da base 60 é exatamente a mesma no relógio e nos ângulos!'
      }
    ],
    fechamento: [
      {
        id: 'g23-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 30,
        q: 'Quantos <strong>segundos</strong> existem em <strong>1 hora</strong>?',
        svg: svgCard('Relações de tempo (base 60)', 'UNIDADES DE TEMPO', '1 h = 60 min   •   1 min = 60 s', '1 h = 60 × 60 = 3 600 s', '#ecfdf5', '#10b981', '#047857'),
        alts: ['3 600 s', '600 s', '1 200 s', '360 s'],
        correta: 0,
        res: '1 h = 60 min × 60 s = 3 600 segundos.'
      },
      {
        id: 'g23-fe-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 30,
        q: 'A medida decimal <strong>1,5 hora</strong> equivale a:',
        alts: ['1 h 50 min', '1 h 05 min', '1 h 30 min', '1 h 45 min'],
        correta: 2,
        res: '0,5 hora é metade de 60 minutos = 30 min. Logo 1,5 h = 1 h 30 min (90 min)!'
      },
      {
        id: 'g23-fe-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 30,
        q: 'Converta <strong>2 h 35 min</strong> para <strong>minutos</strong>.',
        alts: ['135 min', '155 min', '235 min', '145 min'],
        correta: 1,
        res: '2 × 60 + 35 = 120 + 35 = 155 minutos.'
      },
      {
        id: 'g23-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 30,
        q: 'Por que a afirmação <strong>“1,30 h = 1 h 30 min”</strong> está <strong>incorreta</strong>?',
        alts: [
          'Porque 1 h tem apenas 30 min.',
          'Porque deveríamos somar 100 min.',
          'Porque a parte decimal não pode ser usada com tempo.',
          'Porque 0,30 h equivale a 0,30 × 60 = 18 min, e não 30 min.'
        ],
        correta: 3,
        res: 'O relógio funciona na base 60: 0,30 h = 18 min (1 h 18 min). Já 1 h 30 min corresponde a 1,5 h.'
      },
      {
        id: 'g23-fe-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 30,
        q: 'Para converter <strong>minutos em horas</strong>, devemos:',
        alts: ['Dividir por 60.', 'Multiplicar por 60.', 'Dividir por 100.', 'Multiplicar por 24.'],
        correta: 0,
        res: 'Passando de uma unidade menor (min) para uma maior (h), dividimos por 60.'
      },
      {
        id: 'g23-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 30,
        q: 'Qual fração de hora corresponde a <strong>15 minutos</strong>?',
        alts: ['1/2 hora', '1/3 hora', '1/4 hora', '1/5 hora'],
        correta: 2,
        res: '15 / 60 = 1/4 = 0,25 hora.'
      },
      {
        id: 'g23-fe-07', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 60,
        q: 'Converta <strong>195 minutos</strong> para horas e minutos.',
        alts: ['2 h 55 min', '3 h 15 min', '3 h 25 min', '3 h 05 min'],
        correta: 1,
        res: '195 ÷ 60 = 3 e resto 15 ⇒ 3 h 15 min.'
      },
      {
        id: 'g23-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 60,
        q: 'Qual é a soma <strong>2 h 40 min + 1 h 35 min</strong>?',
        alts: ['3 h 75 min', '4 h 05 min', '4 h 25 min', '4 h 15 min'],
        correta: 3,
        res: '3 h 75 min = 3 h + 1 h 15 min = 4 h 15 min.'
      },
      {
        id: 'g23-fe-09', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 60,
        q: 'Uma aula começou às <strong>08:45</strong> e um evento terminou às <strong>11:20</strong>. Quanto tempo se passou?',
        svg: svgRelogio('Relógio marcando 08:45', 8, 45, 'Início 08:45 → Término 11:20'),
        alts: ['2 h 35 min', '3 h 25 min', '2 h 25 min', '2 h 45 min'],
        correta: 0,
        res: 'De 08:45 a 10:45 são 2 h; de 10:45 a 11:20 são 35 min. Total: 2 h 35 min.'
      },
      {
        id: 'g23-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 60,
        q: 'Por que <strong>2,25 h</strong> é igual a <strong>2 h 15 min</strong> e não 2 h 25 min?',
        alts: [
          'Porque o relógio tem 25 horas.',
          'Porque cada hora tem 100 minutos.',
          'Porque 0,25 = 1/4 e um quarto de 60 min é 15 min.',
          'Porque subtraímos 10 de qualquer número decimal.'
        ],
        correta: 2,
        res: 'A parte decimal multiplica 60 min: 0,25 × 60 = 15 minutos.'
      },
      {
        id: 'g23-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 90,
        q: 'Um filme de <strong>118 minutos</strong> começou às <strong>14:30</strong>. A que horas terminou?',
        alts: ['16:18', '16:28', '16:38', '15:88'],
        correta: 1,
        res: '118 min = 1 h 58 min. 14:30 + 1 h 58 min = 15:88 = 16:28.'
      },
      {
        id: 'g23-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 23', tempo: 90,
        q: 'Uma prova de <strong>3 horas</strong> será dividida em <strong>4 partes iguais</strong>. Qual será a duração de cada parte?',
        alts: ['30 min', '40 min', '50 min', '45 min'],
        correta: 3,
        res: '3 h = 180 min. Dividindo por 4: 180 ÷ 4 = 45 minutos (0,75 h) cada parte.'
      }
    ]
  };

  // =========================================================================
  // 14) GEO MÓDULO 24 — Ângulos internos e condição de existência (Cap. 6)
  // =========================================================================
  window.CMAT_ARENA_BANCO['7ef-l05-geo-mod-24'] = {
    titulo: 'Ângulos internos e condição de existência',
    referencia: 'Livro 5 • Entre redes e relações • Geometria • Módulo 24',
    moduloAnterior: 'Unidades de medida de tempo',
    revisaoSlide: {
      kicker: 'REVISÃO • Aula Passada • Geometria Módulo 23',
      titulo: 'O Essencial: Unidades de Medida de Tempo',
      mapaSvg: svgMapa(
        'Mapa mental de Geometria Módulo 23: Unidades de medida de tempo',
        'Tempo',
        'Base sexagesimal (60)',
        [
          ['1. CONVERSÕES', '1 h = 60 min', '1 min = 60 s | 1 h = 3 600 s'],
          ['2. DECIMAL × HORA', 'Multiplique por 60', '1,5 h = 1 h 30 min'],
          ['3. REAGRUPAMENTO', 'Igual aos ângulos', '75 min → 1 h 15 min'],
          ['4. INTERVALOS', 'Conte até a hora cheia', 'Some o trecho restante']
        ]
      ),
      pontos: [
        '<strong>1 h = 60 min</strong>, <strong>1 min = 60 s</strong> e <strong>1 h = 3 600 s</strong> (mesma base 60 dos ângulos).',
        'Atenção: <strong>1,5 h ≠ 1 h 50 min</strong> — o correto é <strong>1 h 30 min</strong> (0,5 × 60 = 30).',
        'Para somar ou subtrair intervalos, reagrupe ou empreste sempre de <strong>60 em 60</strong>.'
      ]
    },
    abertura: [
      {
        id: 'g24-ab-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 30,
        q: 'Quantos minutos há em <strong>2 horas</strong>?',
        alts: ['100 min', '120 min', '60 min', '200 min'],
        correta: 1,
        res: '2 × 60 = 120 minutos.'
      },
      {
        id: 'g24-ab-02', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 30,
        q: 'Quanto vale <strong>0,5 hora</strong> em minutos?',
        alts: ['30 min', '50 min', '5 min', '45 min'],
        correta: 0,
        res: '0,5 × 60 = 30 minutos.'
      },
      {
        id: 'g24-ab-03', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 30,
        q: 'Simplificando <strong>1 h 80 min</strong>, obtemos:',
        alts: ['1 h 20 min', '2 h 10 min', '2 h 20 min', '3 h 20 min'],
        correta: 2,
        res: '80 min = 1 h 20 min ⇒ 2 h 20 min.'
      },
      {
        id: 'g24-ab-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 30,
        q: 'Para passar de <strong>segundos</strong> para <strong>minutos</strong>, dividimos por:',
        alts: ['10', '24', '100', '60'],
        correta: 3,
        res: '1 min = 60 s ⇒ dividimos por 60.'
      },
      {
        id: 'g24-ab-05', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 30,
        q: 'Qual é o valor de <strong>1 h</strong> em segundos?',
        alts: ['3 600 s', '600 s', '1 800 s', '60 s'],
        correta: 0,
        res: '60 × 60 = 3 600 segundos.'
      },
      {
        id: 'g24-ab-06', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 60,
        q: 'De <strong>13:50</strong> até <strong>15:10</strong> passaram-se:',
        alts: ['1 h 40 min', '1 h 20 min', '2 h 20 min', '1 h 10 min'],
        correta: 1,
        res: '10 min até 14:00 + 1 h 10 min até 15:10 = 1 h 20 min.'
      },
      {
        id: 'g24-ab-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 60,
        q: 'Qual medida equivale a <strong>3/4 de hora</strong>?',
        alts: ['30 min', '40 min', '45 min', '50 min'],
        correta: 2,
        res: '(3 × 60) ÷ 4 = 180 ÷ 4 = 45 minutos.'
      },
      {
        id: 'g24-ab-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Rev. Geo Mód. 23', tempo: 60,
        q: 'Quanto é <strong>2 h 15 min − 45 min</strong>?',
        alts: ['1 h 70 min', '1 h 15 min', '1 h 45 min', '1 h 30 min'],
        correta: 3,
        res: '1 h 75 min − 45 min = 1 h 30 min.'
      }
    ],
    fechamento: [
      {
        id: 'g24-fe-01', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 30,
        q: 'Qual é a <strong>soma dos ângulos internos</strong> de qualquer triângulo no plano?',
        svg: svgTriangulo('Triângulo com ângulos internos alfa, beta e gama', '100,112 320,112 200,22', '#fef3c7', '#d97706', [
          { x: 138, y: 103, t: '55°', c: '#92400e' },
          { x: 274, y: 103, t: '75°', c: '#92400e' },
          { x: 200, y: 50, t: 'x', c: '#b91c1c', sz: 14 }
        ]),
        alts: ['180°', '90°', '270°', '360°'],
        correta: 0,
        res: 'Em todo triângulo plano, α + β + γ = 180°.'
      },
      {
        id: 'g24-fe-02', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 30,
        q: 'Em um triângulo, dois ângulos internos medem <strong>55°</strong> e <strong>75°</strong>. Quanto mede o terceiro ângulo <strong>x</strong>?',
        svg: svgTriangulo('Triângulo com ângulos 55, 75 e x', '100,112 320,112 200,22', '#eff6ff', '#1d4ed8', [
          { x: 138, y: 103, t: '55°', c: '#1e3a8a' },
          { x: 274, y: 103, t: '75°', c: '#1e3a8a' },
          { x: 200, y: 50, t: 'x = ?', c: '#b91c1c', sz: 13 }
        ]),
        alts: ['40°', '60°', '50°', '70°'],
        correta: 2,
        res: '55° + 75° = 130°. Logo x = 180° − 130° = 50°.'
      },
      {
        id: 'g24-fe-03', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 30,
        q: 'Para que 3 segmentos formem um triângulo (<strong>condição de existência</strong>), basta verificar se:',
        alts: [
          'Os 3 lados são pares.',
          'O maior lado é estritamente menor que a soma dos outros dois.',
          'O maior lado é igual à soma dos outros dois.',
          'O menor lado é maior que 10.'
        ],
        correta: 1,
        res: 'Desigualdade triangular: a < b + c (e na prática basta checar se o MAIOR lado < soma dos outros dois).'
      },
      {
        id: 'g24-fe-04', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 30,
        q: 'Cada ângulo interno de um triângulo <strong>equilátero</strong> mede:',
        alts: ['45°', '90°', '30°', '60°'],
        correta: 3,
        res: 'Os 3 ângulos são iguais: 180° ÷ 3 = 60°.'
      },
      {
        id: 'g24-fe-05', nivel: 'facil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 30,
        q: 'Em um <strong>triângulo retângulo</strong>, um dos ângulos agudos mede <strong>32°</strong>. Quanto mede o outro?',
        alts: ['58°', '68°', '48°', '148°'],
        correta: 0,
        res: '180° − 90° − 32° = 58° (os dois ângulos agudos são complementares: somam 90°).'
      },
      {
        id: 'g24-fe-06', nivel: 'facil', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 30,
        q: 'Qual das triplas de medidas abaixo <strong>PERMITE</strong> construir um triângulo?',
        alts: ['2 cm, 5 cm, 9 cm', '3 cm, 4 cm, 7 cm', '4 cm, 5 cm, 8 cm', '1 cm, 2 cm, 4 cm'],
        correta: 2,
        res: 'Em (4, 5, 8): maior lado 8 < 4 + 5 = 9 ✓. Nas outras: 9 > 7, 7 = 7 e 4 > 3 (não fecham triângulo!).'
      },
      {
        id: 'g24-fe-07', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 60,
        q: 'O que acontece quando tentamos montar um triângulo com varetas de <strong>3 cm, 4 cm e 7 cm</strong>?',
        svg: svgCard('Desigualdade triangular limite', 'CASO 3 + 4 = 7', '3 cm + 4 cm = 7 cm', 'Não fecha triângulo — ficam alinhadas!', '#fef2f2', '#dc2626', '#b91c1c'),
        alts: [
          'Forma um triângulo retângulo.',
          'Os segmentos ficam colineares (achatados sobre uma reta), não formando triângulo.',
          'Forma um triângulo equilátero.',
          'Forma um triângulo obtusângulo.'
        ],
        correta: 1,
        res: 'Como 7 = 3 + 4 (não é estritamente menor), as varetas deitam exatamente em cima da maior.'
      },
      {
        id: 'g24-fe-08', nivel: 'media', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 60,
        q: 'Em um triângulo <strong>isósceles</strong>, o ângulo entre os dois lados iguais mede <strong>40°</strong>. Quanto mede cada ângulo da base?',
        alts: ['40°', '50°', '60°', '70°'],
        correta: 3,
        res: 'Restam 180° − 40° = 140° para os dois ângulos congruentes da base: 140° ÷ 2 = 70° cada.'
      },
      {
        id: 'g24-fe-09', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 60,
        q: 'Um triângulo pode ter ângulos internos de <strong>100°, 60° e 30°</strong>?',
        alts: [
          'Não, pois a soma é 190° e todo triângulo plano soma exatamente 180°.',
          'Sim, pois 100° é obtuso.',
          'Sim, basta desenhar bem pequeno.',
          'Não, pois 30° é muito pequeno.'
        ],
        correta: 0,
        res: '100° + 60° + 30° = 190° ≠ 180° — logo é impossível existir esse triângulo plano.'
      },
      {
        id: 'g24-fe-10', nivel: 'media', tipo: 'conceitual',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 60,
        q: 'Se dois lados de um triângulo medem <strong>5 cm e 8 cm</strong>, a medida <strong>c</strong> do terceiro lado deve satisfazer:',
        alts: [
          '0 < c < 13',
          '5 < c < 8',
          '3 < c < 13',
          'c = 13'
        ],
        correta: 2,
        res: 'O terceiro lado fica entre a diferença (8 − 5 = 3) e a soma (8 + 5 = 13): 3 < c < 13.'
      },
      {
        id: 'g24-fe-11', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 90,
        q: 'Dois lados de um triângulo medem <strong>5 cm e 8 cm</strong>. Qual é o <strong>maior valor inteiro</strong> possível para o terceiro lado?',
        alts: ['13 cm', '12 cm', '11 cm', '14 cm'],
        correta: 1,
        res: 'Como 3 < c < 13, o maior inteiro estritamente menor que 13 é c = 12 cm.'
      },
      {
        id: 'g24-fe-12', nivel: 'dificil', tipo: 'procedimental',
        origem: 'provisoria_sem_pdf', origemLabel: 'Provisória • Geo Mód. 24', tempo: 90,
        q: 'Os ângulos internos de um triângulo medem <strong>x</strong>, <strong>2x</strong> e <strong>3x</strong>. Quais são essas medidas e como ele se classifica?',
        alts: [
          '20°, 40° e 60° (acutângulo).',
          '30°, 60° e 90° (equilátero).',
          '40°, 60° e 80° (acutângulo).',
          '30°, 60° e 90° (retângulo escaleno).'
        ],
        correta: 3,
        res: 'x + 2x + 3x = 180° ⇒ 6x = 180° ⇒ x = 30°. Ângulos: 30°, 60° e 90° (retângulo e escaleno).'
      }
    ]
  };
})();
