/* =========================================================================
   CMAT — Laboratório Interativo: Feixe de Paralelas (Teorema de Tales)
   Inclui Transversais Cruzadas (X), Razão Parte/Todo e Desafio Calcule x
   Livro 3 • Grupo 3 • Módulos 51 a 53
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var Y_A = 50;
  var Y_C = 290;
  var PX_UNIT = 24;

  var modoAtual = 'explorar'; // 'explorar' | 'calculex' | 'desafio'
  var dispAtual = 'separadas'; // 'separadas' | 'cruzadas'
  var desafioAtual = null;
  var desafioResolvido = false;
  var desafioQuizMontado = false;

  function fr(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  var BANCO_TALES = {
    nivel1: [
      {
        enunciado: 'Um feixe de três retas paralelas é cortado por duas transversais, formando segmentos <strong>4 e 6</strong> numa transversal e <strong>6 e <span class="m-var">x</span></strong> na outra. Quanto vale <span class="m-var">x</span>?',
        opcoes: ['9', '8', '10', '4'],
        correta: 0,
        explicacao: '4/6 = 6/x ⇒ 4x = 36 ⇒ x = 9.'
      },
      {
        enunciado: 'Segundo o <strong>Teorema de Tales</strong>, um feixe de retas paralelas determina sobre quaisquer duas transversais segmentos:',
        opcoes: ['Proporcionais', 'Sempre congruentes', 'Perpendiculares', 'De soma constante'],
        correta: 0,
        explicacao: 'Retas paralelas cortadas por transversais determinam segmentos correspondentes proporcionais.'
      },
      {
        enunciado: 'Em um feixe de paralelas, <strong>AB = 3</strong>, <strong>BC = 6</strong> e <strong>DE = 5</strong>. Quanto mede <strong>EF</strong>?',
        opcoes: ['10', '8', '12', '7,5'],
        correta: 0,
        explicacao: '3/6 = 5/EF ⇒ EF = 10.'
      },
      {
        enunciado: 'Em um triângulo ABC, uma reta paralela à base BC corta AB em D e AC em E. Se <strong>AD = 4</strong>, <strong>DB = 2</strong> e <strong>AE = 6</strong>, quanto mede <strong>EC</strong>?',
        opcoes: ['3', '4', '2', '8'],
        correta: 0,
        explicacao: '4/2 = 6/EC ⇒ 4·EC = 12 ⇒ EC = 3.'
      },
      {
        enunciado: 'Num feixe de paralelas, <strong>AB = 5</strong>, <strong>BC = 5</strong> e <strong>DE = 8</strong>. Quanto mede <strong>EF</strong>?',
        opcoes: ['8', '5', '10', '4'],
        correta: 0,
        explicacao: 'Como AB = BC (razão 1 : 1), então DE = EF = 8.'
      },
      {
        enunciado: 'Se <strong>AB = 2</strong>, <strong>BC = 8</strong> e <strong>EF = 12</strong> em um feixe de paralelas, quanto mede <strong>DE</strong>?',
        opcoes: ['3', '4', '6', '2'],
        correta: 0,
        explicacao: '2/8 = DE/12 ⇒ 8·DE = 24 ⇒ DE = 3.'
      },
      {
        enunciado: 'Uma paralela à base de um triângulo divide um lado em partes de <strong>6 cm e 9 cm</strong>. Na outra lateral, a parte correspondente a 6 cm mede <strong>4 cm</strong>. Quanto mede a outra parte?',
        opcoes: ['6 cm', '7 cm', '5 cm', '8 cm'],
        correta: 0,
        explicacao: '6/9 = 4/x ⇒ 6x = 36 ⇒ x = 6 cm.'
      },
      {
        enunciado: 'Se alterarmos apenas a <strong>inclinação</strong> de uma transversal num feixe de paralelas, a razão ' + fr('AB', 'BC') + ':',
        opcoes: ['Permanece exatamente a mesma', 'Aumenta', 'Diminui', 'Passa a valer 1'],
        correta: 0,
        explicacao: 'Os comprimentos AB e BC mudam, mas sua razão AB/BC depende apenas da distância entre as paralelas.'
      },
      {
        enunciado: 'Num feixe de paralelas, <strong>AB = 10</strong>, <strong>BC = 15</strong> e <strong>DE = 6</strong>. Qual é o valor de <strong>EF</strong>?',
        opcoes: ['9', '10', '8', '12'],
        correta: 0,
        explicacao: '10/15 = 6/EF ⇒ 10·EF = 90 ⇒ EF = 9.'
      }
    ],
    nivel2: [
      {
        enunciado: '<strong>Parte / Todo:</strong> Num feixe de paralelas, <strong>AB = 4</strong>, <strong>BC = 6</strong> e o segmento total <strong>DF = 25</strong>. Quanto mede <strong>DE</strong>?',
        opcoes: ['10', '15', '12', '8'],
        correta: 0,
        explicacao: 'AC = 4 + 6 = 10. Pela relação parte/todo: 4/10 = DE/25 ⇒ DE = 10.'
      },
      {
        enunciado: 'Duas transversais se <strong>cruzam em X</strong> entre paralelas, formando segmentos <strong>3 e 4,5</strong> numa e <strong>4 e <span class="m-var">x</span></strong> na outra. Quanto vale <span class="m-var">x</span>?',
        opcoes: ['6', '5', '7,5', '8'],
        correta: 0,
        explicacao: 'Mesmo cruzadas, o Teorema de Tales vale: 3/4,5 = 4/x ⇒ 3x = 18 ⇒ x = 6.'
      },
      {
        enunciado: 'Um poste projeta sombra de <strong>6 m</strong> no mesmo instante em que uma vara de <strong>1,5 m</strong> projeta sombra de <strong>0,9 m</strong>. Qual é a altura do poste?',
        opcoes: ['10 m', '9 m', '12 m', '8,5 m'],
        correta: 0,
        explicacao: 'h/6 = 1,5/0,9 ⇒ 0,9h = 9 ⇒ h = 10 m.'
      },
      {
        enunciado: 'Num feixe de paralelas, os segmentos de uma transversal medem <strong><span class="m-var">x</span></strong> e <strong><span class="m-var">x</span> + 2</strong>, e os correspondentes na outra medem <strong>4</strong> e <strong>6</strong>. Quanto vale <span class="m-var">x</span>?',
        opcoes: ['4', '3', '5', '6'],
        correta: 0,
        explicacao: 'x/(x + 2) = 4/6 ⇒ 6x = 4x + 8 ⇒ 2x = 8 ⇒ x = 4.'
      },
      {
        enunciado: 'Em um triângulo ABC, DE // BC, com <strong>AD = 6</strong>, <strong>DB = 4</strong> e <strong>BC = 15</strong>. Quanto mede a base menor <strong>DE</strong>?',
        opcoes: ['9', '10', '6', '7,5'],
        correta: 0,
        explicacao: 'Triângulos ADE e ABC são semelhantes: AD/AB = DE/BC ⇒ 6/10 = DE/15 ⇒ DE = 9.'
      },
      {
        enunciado: 'Três terrenos paralelos têm frentes para a Rua A medindo <strong>12 m, 18 m e 30 m</strong>. Se a frente total para a Rua B mede <strong>90 m</strong>, quanto mede a frente do menor terreno na Rua B?',
        opcoes: ['18 m', '24 m', '15 m', '20 m'],
        correta: 0,
        explicacao: 'Total Rua A = 60 m. 12/60 = x/90 ⇒ x = 18 m.'
      },
      {
        enunciado: 'Em um feixe de paralelas, <strong>AB = 8</strong>, <strong>AC = 20</strong> e <strong>DE = 10</strong>. Quanto mede <strong>EF</strong>?',
        opcoes: ['15', '25', '12', '18'],
        correta: 0,
        explicacao: 'BC = 20 − 8 = 12. Então 8/12 = 10/EF ⇒ 8·EF = 120 ⇒ EF = 15.'
      },
      {
        enunciado: 'Um prédio projeta sombra de <strong>18 m</strong> enquanto uma pessoa de <strong>1,60 m</strong> projeta sombra de <strong>1,20 m</strong>. Qual é a altura do prédio?',
        opcoes: ['24 m', '22 m', '27 m', '20 m'],
        correta: 0,
        explicacao: 'h/18 = 1,6/1,2 = 4/3 ⇒ h = 24 m.'
      },
      {
        enunciado: 'Num triângulo, a paralela à base divide um lado em <strong>5 cm</strong> e <strong>15 cm</strong>. Se a base do triângulo mede <strong>24 cm</strong>, quanto mede o segmento paralelo?',
        opcoes: ['6 cm', '8 cm', '10 cm', '12 cm'],
        correta: 0,
        explicacao: 'Razão parte/todo = 5 / (5 + 15) = 5/20 = 1/4. Segmento paralelo = 24 ÷ 4 = 6 cm.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Num feixe de paralelas, os segmentos de uma transversal são <strong>2<span class="m-var">x</span> − 2</strong> e <strong><span class="m-var">x</span> + 4</strong>, e os correspondentes na outra são <strong>4</strong> e <strong>6</strong>. Qual é o valor de <span class="m-var">x</span>?',
        opcoes: ['<span class="m-var">x</span> = 3,5', '<span class="m-var">x</span> = 4', '<span class="m-var">x</span> = 5', '<span class="m-var">x</span> = 2,5'],
        correta: 0,
        explicacao: '6(2x − 2) = 4(x + 4) ⇒ 12x − 12 = 4x + 16 ⇒ 8x = 28 ⇒ x = 3,5.'
      },
      {
        enunciado: '<strong>Teorema da Bissetriz Interna:</strong> No triângulo ABC, a bissetriz interna de A corta BC em D. Se <strong>AB = 8</strong>, <strong>AC = 12</strong> e <strong>BD = 6</strong>, quanto mede <strong>DC</strong>?',
        opcoes: ['9', '8', '10', '4'],
        correta: 0,
        explicacao: 'AB/BD = AC/DC ⇒ 8/6 = 12/DC ⇒ 8·DC = 72 ⇒ DC = 9.'
      },
      {
        enunciado: 'No triângulo ABC, a bissetriz interna de A divide o lado oposto BC (de medida <strong>15 cm</strong>) em BD e DC. Se <strong>AB = 10 cm</strong> e <strong>AC = 20 cm</strong>, quanto mede <strong>BD</strong>?',
        opcoes: ['5 cm', '7,5 cm', '10 cm', '6 cm'],
        correta: 0,
        explicacao: 'BD/10 = DC/20 ⇒ DC = 2·BD. Como BD + DC = 15, temos 3·BD = 15 ⇒ BD = 5 cm.'
      },
      {
        enunciado: 'Num feixe de paralelas, <strong>AB = <span class="m-var">x</span></strong>, <strong>BC = 9</strong>, <strong>DE = 4</strong> e <strong>EF = <span class="m-var">x</span></strong> (com <span class="m-var">x</span> &gt; 0). Qual é o valor de <span class="m-var">x</span>?',
        opcoes: ['6', '6,5', '5', '12'],
        correta: 0,
        explicacao: 'x/9 = 4/x ⇒ x<sup>2</sup> = 36 ⇒ x = 6.'
      },
      {
        enunciado: 'Em um triângulo ABC de área <strong>100 cm<sup>2</sup></strong>, traça-se DE // BC com <strong>AD / AB = 3 / 5</strong>. Qual é a área do triângulo menor <strong>ADE</strong>?',
        opcoes: ['36 cm<sup>2</sup>', '60 cm<sup>2</sup>', '40 cm<sup>2</sup>', '64 cm<sup>2</sup>'],
        correta: 0,
        explicacao: 'A razão das áreas é (3/5)<sup>2</sup> = 9/25 ⇒ Área(ADE) = (9/25) × 100 = 36 cm<sup>2</sup>.'
      },
      {
        enunciado: 'Em uma ponte em forma de X (ampulheta) entre duas margens paralelas, os trechos de uma diagonal medem <strong>6 m e 9 m</strong>. Se a base menor mede <strong>8 m</strong>, quanto mede a base maior?',
        opcoes: ['12 m', '11 m', '14 m', '15 m'],
        correta: 0,
        explicacao: 'Triângulos semelhantes: 6/9 = 8/B ⇒ 6B = 72 ⇒ B = 12 m.'
      },
      {
        enunciado: 'Um segmento de <strong>28 cm</strong> foi dividido internamente na razão <strong>3 : 4</strong> por um feixe de paralelas. Qual é a diferença entre as duas partes?',
        opcoes: ['4 cm', '6 cm', '7 cm', '8 cm'],
        correta: 0,
        explicacao: '3k + 4k = 28 ⇒ k = 4. Partes: 12 cm e 16 cm; diferença = 16 − 12 = 4 cm.'
      },
      {
        enunciado: 'Num feixe de 4 paralelas, uma transversal tem segmentos <strong>3, 5 e 7</strong>. Na outra transversal, o segmento do meio mede <strong>15</strong>. Qual é o comprimento <strong>total</strong> nessa 2ª transversal?',
        opcoes: ['45', '35', '50', '40'],
        correta: 0,
        explicacao: 'Fator de escala = 15 ÷ 5 = 3. Total da 1ª = 3 + 5 + 7 = 15 ⇒ Total da 2ª = 15 × 3 = 45.'
      },
      {
        enunciado: 'Dois triângulos são semelhantes com razão de semelhança <strong>2 : 5</strong>. Se o menor tem área <strong>16 cm<sup>2</sup></strong>, qual é a área do maior?',
        opcoes: ['100 cm<sup>2</sup>', '40 cm<sup>2</sup>', '80 cm<sup>2</sup>', '64 cm<sup>2</sup>'],
        correta: 0,
        explicacao: 'Razão das áreas = (5/2)<sup>2</sup> = 25/4 ⇒ 16 × (25/4) = 100 cm<sup>2</sup>.'
      }
    ]
  };

  var BANCO_DESAFIOS = [
    { disp: 'separadas', posB: 4, angT: 14, angU: -22, ab: 4, bc: 6, de: 6, ef: 9, oculto: 'ef' },
    { disp: 'cruzadas',  posB: 4, angT: 26, angU: -26, ab: 3, bc: 4.5, de: 4, ef: 6, oculto: 'de' },
    { disp: 'separadas', posB: 3, angT: -16, angU: 20, ab: 3, bc: 7, de: 4.5, ef: 10.5, oculto: 'bc' },
    { disp: 'cruzadas',  posB: 6, angT: 24, angU: -24, ab: 9, bc: 6, de: 12, ef: 8, oculto: 'ef' },
    { disp: 'separadas', posB: 5, angT: 10, angU: -28, ab: 5, bc: 5, de: 8, ef: 8, oculto: 'ab' },
    { disp: 'cruzadas',  posB: 7, angT: 25, angU: -22, ab: 14, bc: 6, de: 21, ef: 9, oculto: 'ab' }
  ];

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtBr(n, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(n).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function desenharMalha() {
    var g = byId('tales-malha');
    if (!g) return;
    var html = '';
    for (var u = 0; u <= 10; u++) {
      var y = Y_A + u * PX_UNIT;
      var prin = (u % 2 === 0);
      html += '<line x1="48" y1="' + y + '" x2="432" y2="' + y + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.8') + '"></line>';
      if (prin) {
        html += '<text x="40" y="' + (y + 3.5) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">' + u + '</text>';
      }
    }
    for (var x = 60; x <= 420; x += 24) {
      html += '<line x1="' + x + '" y1="30" x2="' + x + '" y2="310" stroke="#f1f5f9" stroke-width="0.9"></line>';
    }
    html += '<line x1="48" y1="36" x2="48" y2="306" stroke="#94a3b8" stroke-width="1.2"></line>';
    g.innerHTML = html;
  }

  function desenharFeixe(posB, angT, angU, disp, rotulosSeg) {
    var yA = Y_A;
    var yB = Y_A + posB * PX_UNIT;
    var yC = Y_C;

    var pHtml = '';
    pHtml += '<line x1="54" y1="' + yA + '" x2="424" y2="' + yA + '" stroke="#2563eb" stroke-width="2.2"></line>';
    pHtml += '<line x1="54" y1="' + yB.toFixed(1) + '" x2="424" y2="' + yB.toFixed(1) + '" stroke="#2563eb" stroke-width="2.5"></line>';
    pHtml += '<line x1="54" y1="' + yC + '" x2="424" y2="' + yC + '" stroke="#2563eb" stroke-width="2.2"></line>';
    pHtml += '<text x="430" y="' + (yA + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">a</text>';
    pHtml += '<text x="430" y="' + (yB + 4).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">b</text>';
    pHtml += '<text x="430" y="' + (yC + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">c</text>';
    byId('tales-paralelas').innerHTML = pHtml;

    // Se cruzadas, ambas passam pelo ponto central (240, yB) formando um X sobre a paralela b
    var xCentroT = (disp === 'cruzadas') ? 240 : 160;
    var xCentroU = (disp === 'cruzadas') ? 240 : 310;
    var yRef = (disp === 'cruzadas') ? yB : 170;

    var radT = (angT * Math.PI) / 180;
    var radU = (angU * Math.PI) / 180;
    var tanT = Math.tan(radT);
    var tanU = Math.tan(radU);

    function xNaLinha(xc, tanAng, y) {
      return xc + (y - yRef) * tanAng;
    }

    var tTopX = xNaLinha(xCentroT, tanT, 28);
    var tBotX = xNaLinha(xCentroT, tanT, 312);
    var uTopX = xNaLinha(xCentroU, tanU, 28);
    var uBotX = xNaLinha(xCentroU, tanU, 312);

    var trHtml = '';
    trHtml += '<line x1="' + tTopX.toFixed(1) + '" y1="28" x2="' + tBotX.toFixed(1) + '" y2="312" stroke="#7c3aed" stroke-width="2.3"></line>';
    trHtml += '<line x1="' + uTopX.toFixed(1) + '" y1="28" x2="' + uBotX.toFixed(1) + '" y2="312" stroke="#16a34a" stroke-width="2.3"></line>';
    var tTopLblDx = (tTopX <= uTopX) ? -12 : 12;
    var uTopLblDx = (uTopX >= tTopX) ? 12 : -12;
    trHtml += '<text x="' + (tTopX + tTopLblDx).toFixed(1) + '" y="36" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="12" font-weight="800" fill="#6d28d9">t</text>';
    trHtml += '<text x="' + (uTopX + uTopLblDx).toFixed(1) + '" y="36" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="12" font-weight="800" fill="#15803d">u</text>';
    byId('tales-transversais').innerHTML = trHtml;

    var xA = xNaLinha(xCentroT, tanT, yA), xB = xNaLinha(xCentroT, tanT, yB), xC = xNaLinha(xCentroT, tanT, yC);
    var xD = xNaLinha(xCentroU, tanU, yA), xE = xNaLinha(xCentroU, tanU, yB), xF = xNaLinha(xCentroU, tanU, yC);
    var pts = [
      { nome: 'A', x: xA, y: yA, cor: '#7c3aed', dx: (xA <= xD) ? -14 : 14 },
      { nome: 'B', x: xB, y: yB, cor: '#7c3aed', dx: -16 },
      { nome: 'C', x: xC, y: yC, cor: '#7c3aed', dx: (xC <= xF) ? -14 : 14 },
      { nome: 'D', x: xD, y: yA, cor: '#16a34a', dx: (xD >= xA) ? 14 : -14 },
      { nome: 'E', x: xE, y: yB, cor: '#16a34a', dx: 16 },
      { nome: 'F', x: xF, y: yC, cor: '#16a34a', dx: (xF >= xC) ? 14 : -14 }
    ];

    var ptHtml = '';
    pts.forEach(function (p) {
      ptHtml += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + p.cor + '" stroke="#ffffff" stroke-width="1.5"></circle>';
      ptHtml += '<text x="' + (p.x + p.dx).toFixed(1) + '" y="' + (p.y - 6).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="' + p.cor + '">' + p.nome + '</text>';
    });

    // Posiciona rótulos sempre pelo lado externo de cada transversal (inclusive abaixo do X)
    var midABx = (pts[0].x + pts[1].x) / 2;
    var midDEx = (pts[3].x + pts[4].x) / 2;
    var midBCx = (pts[1].x + pts[2].x) / 2;
    var midEFx = (pts[4].x + pts[5].x) / 2;

    var mABx = midABx + (midABx <= midDEx ? -24 : 24);
    var mABy = (pts[0].y + pts[1].y) / 2 + 4;
    var mBCx = midBCx + (midBCx <= midEFx ? -24 : 24);
    var mBCy = (pts[1].y + pts[2].y) / 2 + 4;
    var mDEx = midDEx + (midDEx >= midABx ? 24 : -24);
    var mDEy = (pts[3].y + pts[4].y) / 2 + 4;
    var mEFx = midEFx + (midEFx >= midBCx ? 24 : -24);
    var mEFy = (pts[4].y + pts[5].y) / 2 + 4;

    function desenharRotulo(x, y, txt, cor) {
      var ehX = (txt === 'x');
      if (ehX) {
        return '<rect x="' + (x - 13).toFixed(1) + '" y="' + (y - 12).toFixed(1) + '" width="26" height="18" rx="5" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"></rect>' +
          '<text x="' + x.toFixed(1) + '" y="' + (y + 1).toFixed(1) + '" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="800" fill="#dc2626">x</text>';
      }
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="' + cor + '">' + txt + '</text>';
    }

    ptHtml += desenharRotulo(mABx, mABy, rotulosSeg.ab, '#6d28d9');
    ptHtml += desenharRotulo(mBCx, mBCy, rotulosSeg.bc, '#6d28d9');
    ptHtml += desenharRotulo(mDEx, mDEy, rotulosSeg.de, '#15803d');
    ptHtml += desenharRotulo(mEFx, mEFy, rotulosSeg.ef, '#15803d');

    byId('tales-pontos').innerHTML = ptHtml;
    return { radT: radT, radU: radU };
  }

  function renderizarExplorar() {
    var rB = byId('rng-tales-b');
    var rT = byId('rng-tales-t');
    var rU = byId('rng-tales-u');
    var posB = parseFloat(rB.value);
    var angT = parseFloat(rT.value);
    var angU = parseFloat(rU.value);

    // No modo cruzadas, manter separação angular mínima sincronizada com os próprios sliders
    if (dispAtual === 'cruzadas' && Math.abs(angT - angU) < 12) {
      angU = (angT >= 0) ? Math.max(-32, angT - 16) : Math.min(32, angT + 16);
      rU.value = String(angU);
    }

    byId('val-tales-b').textContent = fmtBr(posB, 1);
    byId('val-tales-t').textContent = (angT < 0 ? '−' + Math.abs(angT) : String(angT)) + '°';
    byId('val-tales-u').textContent = (angU < 0 ? '−' + Math.abs(angU) : String(angU)) + '°';

    var h1 = posB;
    var h2 = 10 - posB;
    var lenAB = h1 / Math.cos((angT * Math.PI) / 180);
    var lenBC = h2 / Math.cos((angT * Math.PI) / 180);
    var lenDE = h1 / Math.cos((angU * Math.PI) / 180);
    var lenEF = h2 / Math.cos((angU * Math.PI) / 180);
    var lenAC = lenAB + lenBC;
    var lenDF = lenDE + lenEF;

    desenharFeixe(posB, angT, angU, dispAtual, {
      ab: fmtBr(lenAB, 2),
      bc: fmtBr(lenBC, 2),
      de: fmtBr(lenDE, 2),
      ef: fmtBr(lenEF, 2)
    });

    var razaoPP = lenAB / lenBC;
    var razaoPT = lenAB / lenAC;

    byId('tales-proporcao').innerHTML =
      '<span class="frac"><span class="num">AB</span><span class="den">BC</span></span>' +
      '<span>=</span>' +
      '<span class="frac" style="color:var(--purple);"><span class="num">' + fmtBr(lenAB, 2) + '</span><span class="den">' + fmtBr(lenBC, 2) + '</span></span>' +
      '<span>=</span>' +
      '<strong style="color:var(--blue);">' + fmtBr(razaoPP, 2) + '</strong>' +
      '<span>=</span>' +
      '<span class="frac" style="color:var(--green);"><span class="num">' + fmtBr(lenDE, 2) + '</span><span class="den">' + fmtBr(lenEF, 2) + '</span></span>' +
      '<span>=</span>' +
      '<span class="frac"><span class="num">DE</span><span class="den">EF</span></span>';

    byId('tales-parte-todo').textContent = 'Razão parte / todo: AB / AC = DE / DF = ' + fmtBr(h1, 1) + ' / 10 = ' + fmtBr(razaoPT, 2) + ' (AC = ' + fmtBr(lenAC, 2) + ' u • DF = ' + fmtBr(lenDF, 2) + ' u)';
    byId('tales-medidas-t').textContent = 'Transversal t (roxa): AB = ' + fmtBr(lenAB, 2) + ' u • BC = ' + fmtBr(lenBC, 2) + ' u';
    byId('tales-medidas-u').textContent = 'Transversal u (verde): DE = ' + fmtBr(lenDE, 2) + ' u • EF = ' + fmtBr(lenEF, 2) + ' u';
    byId('tales-conclusao').textContent = dispAtual === 'cruzadas'
      ? 'Transversais cruzadas (X): siga sempre a mesma reta transversal (A–B–C na roxa; D–E–F na verde) para não trocar a correspondência!'
      : 'Invariância confirmada: mudar a inclinação altera os comprimentos, mas preserva as razões AB/BC = DE/EF e AB/AC = DE/DF.';
  }

  function sortearDesafio() {
    var prox = desafioAtual;
    while (prox === desafioAtual) {
      prox = BANCO_DESAFIOS[Math.floor(Math.random() * BANCO_DESAFIOS.length)];
    }
    desafioAtual = prox;
    desafioResolvido = false;
    byId('inp-tales-x').value = '';
    byId('tales-desafio-fb').textContent = '';
    renderizarDesafio();
  }

  function renderizarDesafio() {
    if (!desafioAtual) sortearDesafio();
    var d = desafioAtual;
    var rAB = (d.oculto === 'ab' && !desafioResolvido) ? 'x' : fmtBr(d.ab, 2);
    var rBC = (d.oculto === 'bc' && !desafioResolvido) ? 'x' : fmtBr(d.bc, 2);
    var rDE = (d.oculto === 'de' && !desafioResolvido) ? 'x' : fmtBr(d.de, 2);
    var rEF = (d.oculto === 'ef' && !desafioResolvido) ? 'x' : fmtBr(d.ef, 2);

    desenharFeixe(d.posB, d.angT, d.angU, d.disp, { ab: rAB, bc: rBC, de: rDE, ef: rEF });

    byId('tales-desafio-texto').innerHTML =
      'Sendo <strong>a // b // c</strong> (' + (d.disp === 'cruzadas' ? '<strong>transversais cruzadas em X</strong>' : 'transversais separadas') +
      '), observe os segmentos na transversal <strong>t</strong> (roxa) e na transversal <strong>u</strong> (verde) e calcule <strong>x</strong>:';

    byId('tales-proporcao').innerHTML =
      '<span class="frac" style="color:var(--purple);"><span class="num">' + rAB + '</span><span class="den">' + rBC + '</span></span>' +
      '<span>=</span>' +
      '<span class="frac" style="color:var(--green);"><span class="num">' + rDE + '</span><span class="den">' + rEF + '</span></span>' +
      (desafioResolvido ? ('<span style="margin-left:0.45rem; color:var(--green); font-weight:800;">⇒ x = ' + fmtBr(d[d.oculto], 2) + '</span>') : '');

    byId('tales-parte-todo').textContent = desafioResolvido
      ? ('Conferência parte / todo: AB / AC = ' + fmtBr(d.ab / (d.ab + d.bc), 2) + ' = DE / DF')
      : 'Monte a proporção seguindo cada transversal (AB / BC = DE / EF) e calcule x.';
    byId('tales-medidas-t').textContent = 'Transversal t (roxa): AB = ' + rAB + ' • BC = ' + rBC;
    byId('tales-medidas-u').textContent = 'Transversal u (verde): DE = ' + rDE + ' • EF = ' + rEF;
    byId('tales-conclusao').textContent = desafioResolvido ? 'Desafio concluído! Clique em "Sortear Novo" para praticar outro caso.' : '';
  }

  function conferirDesafio() {
    if (!desafioAtual) return;
    var bruto = byId('inp-tales-x').value.trim().replace(',', '.');
    var val = Number(bruto);
    var fb = byId('tales-desafio-fb');
    if (!bruto || !isFinite(val)) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Digite um valor numérico para x.';
      return;
    }
    var gab = desafioAtual[desafioAtual.oculto];
    if (Math.abs(val - gab) < 0.02) {
      desafioResolvido = true;
      fb.style.color = 'var(--green)';
      fb.textContent = 'Correto! Aplicando o Teorema de Tales, encontramos x = ' + fmtBr(gab, 2) + '.';
      renderizarDesafio();
    } else {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Ainda não! Confira a correspondência entre a transversal roxa (AB/BC) e a verde (DE/EF) e tente novamente.';
    }
  }

  function atualizarModo() {
    var pExp = byId('painel-tales-explorar');
    var pCalc = byId('painel-tales-calculex');
    var pTel = byId('painel-tales-telemetria');
    var pDes = byId('painel-tales-desafio');
    if (pExp) pExp.style.display = (modoAtual === 'explorar') ? 'block' : 'none';
    if (pCalc) pCalc.style.display = (modoAtual === 'calculex') ? 'block' : 'none';
    if (pTel) pTel.style.display = (modoAtual === 'desafio') ? 'none' : 'block';
    if (pDes) pDes.style.display = (modoAtual === 'desafio') ? 'block' : 'none';
    if (modoAtual === 'explorar') {
      renderizarExplorar();
    } else if (modoAtual === 'calculex') {
      if (!desafioAtual) sortearDesafio();
      else renderizarDesafio();
    } else if (modoAtual === 'desafio' && !desafioQuizMontado && window.CMAT_DESAFIO) {
      desafioQuizMontado = true;
      window.CMAT_DESAFIO.montar({
        containerId: 'tales-desafio-box',
        top5ContainerId: 'tales-top5-box',
        idAtividade: 'lab-mod-51-53-tales',
        titulo: 'Desafio: Teorema de Tales & Semelhança',
        tituloTop5: 'Desafio de Tales (Mód. 51–53)',
        banco: BANCO_TALES,
        tema: 'claro'
      });
    }
  }

  function iniciarLabTales() {
    if (!byId('svg-tales')) return;
    desenharMalha();

    document.querySelectorAll('.btn-tales-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-tales-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarModo();
      });
    });

    document.querySelectorAll('.btn-tales-disp').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dispAtual = btn.getAttribute('data-disp');
        document.querySelectorAll('.btn-tales-disp').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (dispAtual === 'cruzadas') {
          var tVal = parseFloat(byId('rng-tales-t').value);
          var uVal = parseFloat(byId('rng-tales-u').value);
          if (Math.abs(tVal - uVal) < 16) {
            byId('rng-tales-t').value = '26';
            byId('rng-tales-u').value = '-26';
          }
        }
        renderizarExplorar();
      });
    });

    ['rng-tales-b', 'rng-tales-t', 'rng-tales-u'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', function () {
        document.querySelectorAll('.btn-tales-preset').forEach(function (b) { b.classList.remove('ativo'); });
        renderizarExplorar();
      });
    });

    document.querySelectorAll('.btn-tales-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-tales-preset').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('rng-tales-b').value = btn.getAttribute('data-b');
        byId('rng-tales-t').value = btn.getAttribute('data-t');
        byId('rng-tales-u').value = btn.getAttribute('data-u');
        renderizarExplorar();
      });
    });

    byId('btn-tales-sortear').addEventListener('click', sortearDesafio);
    byId('btn-tales-conferir').addEventListener('click', conferirDesafio);
    byId('inp-tales-x').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); conferirDesafio(); }
    });
    byId('btn-tales-revelar').addEventListener('click', function () {
      if (!desafioAtual) return;
      desafioResolvido = true;
      byId('tales-desafio-fb').style.color = 'var(--blue)';
      byId('tales-desafio-fb').textContent = 'Resolução revelada: x = ' + fmtBr(desafioAtual[desafioAtual.oculto], 2) + '.';
      renderizarDesafio();
    });

    atualizarModo();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabTales);

  window.CMAT_LAB_TALES = {
    BANCO_TALES: BANCO_TALES
  };
})();
