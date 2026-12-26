/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: MMC e MDC (3 Modos Visuais Distintos)
   ciclos (Mód. 21–22) • decomp (Mód. 23–24) • ladrilho (Mód. 25)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCOS_POR_MODO = {
    ciclos: {
      nivel1: [
        { enunciado: 'Dois ônibus partem juntos às 8h. Um sai a cada <strong>15 min</strong> e o outro a cada <strong>20 min</strong>. Quando sairão juntos novamente?', opcoes: ['9h (após 60 min)', '8h35 (após 35 min)', '9h30 (após 90 min)', '8h45 (após 45 min)'], correta: 0, explicacao: 'Encontros periódicos usam MMC: MMC(15, 20) = 60 min = 1 hora ⇒ 9h.' },
        { enunciado: 'Uma luz pisca a cada <strong>4 s</strong> e outra a cada <strong>6 s</strong>. Se piscaram juntas agora, em quantos segundos piscarão juntas novamente?', opcoes: ['10 s', '12 s', '24 s', '2 s'], correta: 1, explicacao: 'Múltiplos de 4: 4, 8, 12… Múltiplos de 6: 6, 12… Logo MMC(4, 6) = 12 s.' },
        { enunciado: 'Um corredor completa uma volta em <strong>3 min</strong> e outro em <strong>5 min</strong>. Partindo juntos, após quantos minutos passarão juntos pela largada?', opcoes: ['8 min', '30 min', '15 min', '10 min'], correta: 2, explicacao: 'Como 3 e 5 são primos entre si, MMC(3, 5) = 3 · 5 = 15 min.' },
        { enunciado: 'Um paciente toma um remédio a cada <strong>6 h</strong> e outro a cada <strong>8 h</strong>. Se tomou ambos juntos, em quantas horas os tomará juntos outra vez?', opcoes: ['14 h', '48 h', '12 h', '24 h'], correta: 3, explicacao: 'Múltiplos de 6: 6, 12, 18, 24… Múltiplos de 8: 8, 16, 24… Logo MMC(6, 8) = 24 h.' },
        { enunciado: 'Em problemas que perguntam quando eventos periódicos vão <strong>coincidir novamente</strong>, devemos calcular o:', opcoes: ['MMC (mínimo múltiplo comum)', 'MDC (máximo divisor comum)', 'Quociente entre os períodos', 'Produto menos a soma'], correta: 0, explicacao: 'Coincidências e ciclos simultâneos correspondem ao primeiro múltiplo comum positivo: o MMC.' }
      ],
      nivel2: [
        { enunciado: 'Um alarme toca a cada <strong>12 min</strong> e outro a cada <strong>18 min</strong>. Se tocaram juntos às 10h, qual será o próximo horário em que tocarão juntos?', opcoes: ['10h30', '10h36', '11h12', '10h24'], correta: 1, explicacao: 'MMC(12, 18) = 36 min. Somando às 10h, tocarão juntos às 10h36.' },
        { enunciado: 'Dois trens partem da estação juntos: um a cada <strong>10 min</strong> e outro a cada <strong>14 min</strong>. Depois de quantos minutos coincidirão novamente?', opcoes: ['140 min', '24 min', '70 min', '35 min'], correta: 2, explicacao: '10 = 2 · 5 e 14 = 2 · 7 ⇒ MMC(10, 14) = 2 · 5 · 7 = 70 min.' },
        { enunciado: 'Um jardineiro rega as rosas a cada <strong>4 dias</strong> e as orquídeas a cada <strong>10 dias</strong>. Se regou ambas hoje, em quantos dias regará ambas novamente?', opcoes: ['40 dias', '14 dias', '12 dias', '20 dias'], correta: 3, explicacao: '4 = 2² e 10 = 2 · 5 ⇒ MMC(4, 10) = 2² · 5 = 20 dias.' },
        { enunciado: 'Três sinais luminosos piscam a cada <strong>4 s, 6 s e 8 s</strong>. Após piscarem juntos, em quantos segundos coincidirão de novo?', opcoes: ['24 s', '12 s', '48 s', '18 s'], correta: 0, explicacao: '4 = 2², 6 = 2 · 3, 8 = 2³ ⇒ MMC = 2³ · 3 = 24 s.' },
        { enunciado: 'O ônibus A sai a cada <strong>20 min</strong> e o ônibus B a cada <strong>30 min</strong>. Se ambos saem às 7h, quantas vezes saem juntos das 7h às 10h (inclusive)?', opcoes: ['3 vezes', '4 vezes', '6 vezes', '2 vezes'], correta: 1, explicacao: 'MMC(20, 30) = 60 min (1 h). Partem juntos às 7h, 8h, 9h e 10h: 4 vezes.' }
      ],
      nivel3: [
        { enunciado: 'Três faróis piscam a cada <strong>6 s, 9 s e 15 s</strong>. Se piscaram juntos agora, em quantos segundos piscarão juntos novamente?', opcoes: ['45 s', '180 s', '90 s', '30 s'], correta: 2, explicacao: '6 = 2 · 3, 9 = 3², 15 = 3 · 5 ⇒ MMC(6, 9, 15) = 2 · 3² · 5 = 90 s.' },
        { enunciado: 'Qual é o menor número natural maior que <strong>1</strong> que, dividido por <strong>4</strong>, por <strong>6</strong> e por <strong>10</strong>, deixa sempre resto <strong>3</strong>?', opcoes: ['60', '57', '123', '63'], correta: 3, explicacao: 'MMC(4, 6, 10) = 60. Somando o resto 3: 60 + 3 = 63.' },
        { enunciado: 'Duas engrenagens têm <strong>18</strong> e <strong>24</strong> dentes. Com dois dentes marcados alinhados agora, quantas voltas a engrenagem <strong>menor</strong> dará até alinharem de novo?', opcoes: ['4 voltas', '3 voltas', '6 voltas', '12 voltas'], correta: 0, explicacao: 'MMC(18, 24) = 72 dentes. Para a menor (18 dentes): 72 ÷ 18 = 4 voltas.' },
        { enunciado: 'Três navios partem do porto juntos: o 1º a cada <strong>12 dias</strong>, o 2º a cada <strong>15 dias</strong> e o 3º a cada <strong>20 dias</strong>. Em quantos dias partirão juntos novamente?', opcoes: ['120 dias', '60 dias', '30 dias', '45 dias'], correta: 1, explicacao: '12 = 2²·3, 15 = 3·5, 20 = 2²·5 ⇒ MMC = 2² · 3 · 5 = 60 dias.' }
      ]
    },
    decomp: {
      nivel1: [
        { enunciado: 'Qual é o <strong>MMC(12, 18)</strong>?', opcoes: ['36', '6', '72', '24'], correta: 0, explicacao: 'Múltiplos de 12: 12, 24, 36… Múltiplos de 18: 18, 36… Logo MMC(12, 18) = 36.' },
        { enunciado: 'Qual é o <strong>MDC(12, 18)</strong>?', opcoes: ['3', '6', '12', '36'], correta: 1, explicacao: 'Divisores comuns de 12 e 18: {1, 2, 3, 6}. O maior é 6.' },
        { enunciado: 'Dois números cujo <strong>MDC é igual a 1</strong> (como 8 e 15) são chamados de:', opcoes: ['Números pares', 'Quadrados perfeitos', 'Primos entre si', 'Múltiplos comuns'], correta: 2, explicacao: 'Quando MDC(a, b) = 1, dizemos que a e b são primos entre si.' },
        { enunciado: 'Qual é o <strong>MMC(6, 9)</strong>?', opcoes: ['3', '54', '12', '18'], correta: 3, explicacao: 'Múltiplos de 6: 6, 12, 18… Múltiplos de 9: 9, 18… Logo MMC(6, 9) = 18.' },
        { enunciado: 'Na decomposição em fatores primos, o número <strong>36</strong> escreve-se como:', opcoes: ['2² · 3²', '2³ · 3', '2 · 3³', '4 · 9'], correta: 0, explicacao: '36 ÷ 2 = 18; 18 ÷ 2 = 9; 9 ÷ 3 = 3; 3 ÷ 3 = 1 ⇒ 36 = 2² · 3².' }
      ],
      nivel2: [
        { enunciado: 'Calcule o <strong>MMC(8, 12, 20)</strong>:', opcoes: ['60', '120', '240', '40'], correta: 1, explicacao: '8 = 2³, 12 = 2²·3, 20 = 2²·5 ⇒ MMC = 2³ · 3 · 5 = 120.' },
        { enunciado: 'Qual é o produto <strong>MMC(a, b) · MDC(a, b)</strong> quando <strong>a = 10</strong> e <strong>b = 15</strong>?', opcoes: ['30', '5', '150', '25'], correta: 2, explicacao: 'Propriedade fundamental: MMC(a, b) · MDC(a, b) = a · b = 10 · 15 = 150.' },
        { enunciado: 'Calcule o <strong>MDC(42, 70)</strong>:', opcoes: ['7', '21', '28', '14'], correta: 3, explicacao: '42 = 2 · 3 · 7 e 70 = 2 · 5 · 7 ⇒ MDC = 2 · 7 = 14.' },
        { enunciado: 'Na decomposição simultânea de <strong>18</strong> e <strong>30</strong>, quais fatores primos dividem ambos ao mesmo tempo?', opcoes: ['2 e 3', '2, 3 e 5', '3 e 5', '2 e 5'], correta: 0, explicacao: '18 = 2 · 3² e 30 = 2 · 3 · 5. Apenas os fatores 2 e 3 são comuns aos dois números.' },
        { enunciado: 'Sabendo que <strong>a = 2³ · 3²</strong> e <strong>b = 2² · 3³ · 5</strong>, qual é o <strong>MDC(a, b)</strong>?', opcoes: ['2³ · 3³ · 5 = 1 080', '2² · 3² = 36', '2 · 3 = 6', '2³ · 3² = 72'], correta: 1, explicacao: 'O MDC toma apenas os fatores comuns com o menor expoente: 2² · 3² = 4 · 9 = 36.' }
      ],
      nivel3: [
        { enunciado: 'O <strong>MDC</strong> de dois números é <strong>6</strong> e o <strong>MMC</strong> deles é <strong>180</strong>. Se um dos números é <strong>30</strong>, qual é o outro?', opcoes: ['24', '42', '36', '48'], correta: 2, explicacao: 'a · b = MMC · MDC ⇒ 30 · b = 180 · 6 = 1 080 ⇒ b = 1 080 ÷ 30 = 36.' },
        { enunciado: 'Sabendo que <strong>x = 2² · 3 · 5</strong> e <strong>y = 2 · 3² · 7</strong>, qual é o <strong>MMC(x, y)</strong>?', opcoes: ['630', '2 520', '420', '1 260'], correta: 3, explicacao: 'O MMC toma todos os fatores primos com o maior expoente: 2² · 3² · 5 · 7 = 4 · 9 · 35 = 1 260.' },
        { enunciado: 'Como <strong>12</strong> e <strong>25</strong> são primos entre si, qual é o <strong>MMC(12, 25)</strong>?', opcoes: ['300', '150', '600', '75'], correta: 0, explicacao: 'Quando MDC(a, b) = 1, vale MMC(a, b) = a · b = 12 · 25 = 300.' },
        { enunciado: 'Se <strong>A = 2<sup>n</sup> · 3</strong> e <strong>B = 2² · 3²</strong> têm <strong>MMC(A, B) = 72</strong>, qual é o valor de <strong>n</strong>?', opcoes: ['2', '3', '1', '4'], correta: 1, explicacao: 'Como 72 = 2³ · 3², o maior expoente de 2 deve ser 3. Logo n = 3.' }
      ]
    },
    ladrilho: {
      nivel1: [
        { enunciado: 'Queremos dividir <strong>12 balas</strong> e <strong>18 pirulitos</strong> no maior número possível de saquinhos iguais, sem sobra. Quantos saquinhos faremos?', opcoes: ['6 saquinhos', '3 saquinhos', '36 saquinhos', '12 saquinhos'], correta: 0, explicacao: 'Partilha máxima em grupos iguais usa MDC: MDC(12, 18) = 6 saquinhos.' },
        { enunciado: 'Em problemas de <strong>cortar em pedaços iguais do maior tamanho possível</strong> ou <strong>ladrilhar sem cortes</strong>, usamos o:', opcoes: ['MMC (mínimo múltiplo comum)', 'MDC (máximo divisor comum)', 'Dobro da soma', 'Menor fator primo'], correta: 1, explicacao: 'O maior divisor comum garante peças de tamanho máximo sem deixar sobras.' },
        { enunciado: 'Um painel retangular de <strong>8 m × 12 m</strong> será dividido em quadrados iguais de maior lado possível. Qual é o lado de cada quadrado?', opcoes: ['2 m', '6 m', '4 m', '24 m'], correta: 2, explicacao: 'MDC(8, 12) = 4 m.' },
        { enunciado: 'Duas fitas de <strong>16 cm</strong> e <strong>24 cm</strong> serão cortadas em tiras iguais, do maior tamanho possível e sem sobras. Qual é o tamanho de cada tira?', opcoes: ['4 cm', '6 cm', '12 cm', '8 cm'], correta: 3, explicacao: 'MDC(16, 24) = 8 cm (resultando em 2 + 3 = 5 tiras).' },
        { enunciado: 'Um retângulo de <strong>6 × 9</strong> é revestido com ladrilhos quadrados de lado <strong>MDC(6, 9) = 3</strong>. Quantos ladrilhos serão usados?', opcoes: ['6 ladrilhos', '3 ladrilhos', '9 ladrilhos', '18 ladrilhos'], correta: 0, explicacao: '(6 ÷ 3) · (9 ÷ 3) = 2 · 3 = 6 ladrilhos.' }
      ],
      nivel2: [
        { enunciado: 'Queremos dividir <strong>24 lápis</strong> e <strong>36 borrachas</strong> no maior número possível de kits idênticos sem sobra. Quantos kits faremos?', opcoes: ['6 kits', '12 kits', '72 kits', '8 kits'], correta: 1, explicacao: 'Partilha máxima em grupos iguais usa MDC: MDC(24, 36) = 12 kits.' },
        { enunciado: 'Três cordas medem <strong>18 m, 24 m e 30 m</strong>. Queremos cortá-las em pedaços iguais, do maior tamanho possível e sem sobras. Qual é o comprimento de cada pedaço?', opcoes: ['3 m', '12 m', '6 m', '9 m'], correta: 2, explicacao: 'MDC(18, 24, 30) = 6 m (resultando em 3 + 4 + 5 = 12 pedaços).' },
        { enunciado: 'Um muro retangular de <strong>40 dm × 28 dm</strong> será revestido com azulejos quadrados iguais de maior lado possível. Qual é o lado de cada azulejo?', opcoes: ['2 dm', '8 dm', '7 dm', '4 dm'], correta: 3, explicacao: '40 = 2³ · 5 e 28 = 2² · 7 ⇒ MDC(40, 28) = 2² = 4 dm.' },
        { enunciado: 'Uma livraria tem <strong>48 livros</strong> de aventura e <strong>32</strong> de ciências e quer montar o maior número possível de caixas idênticas. Quantas caixas serão feitas?', opcoes: ['16 caixas', '8 caixas', '12 caixas', '24 caixas'], correta: 0, explicacao: 'MDC(48, 32) = 16 caixas (com 3 livros de aventura e 2 de ciências em cada).' },
        { enunciado: 'Uma sala retangular de <strong>60 dm × 45 dm</strong> recebe ladrilhos quadrados de lado <strong>15 dm</strong>. Quantos ladrilhos cobrirão todo o piso?', opcoes: ['7 ladrilhos', '12 ladrilhos', '15 ladrilhos', '16 ladrilhos'], correta: 1, explicacao: '(60 ÷ 15) · (45 ÷ 15) = 4 · 3 = 12 ladrilhos.' }
      ],
      nivel3: [
        { enunciado: 'Um piso retangular de <strong>180 cm × 120 cm</strong> será revestido com ladrilhos quadrados iguais, do maior tamanho possível, sem cortes. Qual é o lado de cada ladrilho?', opcoes: ['30 cm', '40 cm', '60 cm', '90 cm'], correta: 2, explicacao: 'MDC(180, 120) = 60 cm (usando 3 × 2 = 6 ladrilhos).' },
        { enunciado: 'Um terreno retangular de <strong>96 m × 72 m</strong> será dividido em lotes quadrados iguais, de maior área possível, sem sobras. Quantos lotes serão formados?', opcoes: ['24 lotes', '16 lotes', '8 lotes', '12 lotes'], correta: 3, explicacao: 'MDC(96, 72) = 24 m. Assim, teremos (96 ÷ 24) · (72 ÷ 24) = 4 · 3 = 12 lotes.' },
        { enunciado: 'Três barras medem <strong>84 cm, 126 cm e 168 cm</strong>. Cortadas em pedaços iguais de maior comprimento possível, quantos pedaços serão obtidos no total?', opcoes: ['9 pedaços', '42 pedaços', '12 pedaços', '6 pedaços'], correta: 0, explicacao: 'MDC(84, 126, 168) = 42 cm. Número de pedaços: 84÷42 + 126÷42 + 168÷42 = 2 + 3 + 4 = 9.' },
        { enunciado: 'Um salão de <strong>240 cm × 180 cm</strong> será revestido com ladrilhos quadrados iguais de maior lado possível. Quantos ladrilhos serão necessários?', opcoes: ['60 ladrilhos', '12 ladrilhos', '20 ladrilhos', '6 ladrilhos'], correta: 1, explicacao: 'MDC(240, 180) = 60 cm. Total de ladrilhos: (240 ÷ 60) · (180 ÷ 60) = 4 · 3 = 12.' }
      ]
    }
  };
  var TITULOS_POR_MODO = {
    ciclos: 'Desafio: MMC e Ciclos Simultâneos',
    decomp: 'Desafio: Decomposição, MMC e MDC',
    ladrilho: 'Desafio: MDC e Divisões Máximas'
  };

  function mdc(a, b) { return b === 0 ? a : mdc(b, a % b); }

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'decomp';
    var bancoAtivo = BANCOS_POR_MODO[modoCena] || BANCOS_POR_MODO['decomp'];
    var tituloAtivo = TITULOS_POR_MODO[modoCena] || TITULOS_POR_MODO['decomp'];
    var rngA = document.getElementById('rng-mm-a');
    var rngB = document.getElementById('rng-mm-b');
    var valA = document.getElementById('val-mm-a');
    var valB = document.getElementById('val-mm-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    if (modoCena === 'ciclos') {
      rngA.min = '2'; rngA.max = '12'; rngA.value = '4';
      rngB.min = '2'; rngB.max = '12'; rngB.value = '6';
    }

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      valA.textContent = String(a);
      valB.textContent = String(b);

      var g = mdc(a, b);
      var m = (a * b) / g;
      var h = '';

      elTel1.innerHTML = '<strong>MMC(' + a + ', ' + b + ') =</strong> <strong style="color:#2563eb;">' + m + '</strong>';
      elTel2.innerHTML = '<strong>MDC(' + a + ', ' + b + ') =</strong> <strong style="color:#16a34a;">' + g + '</strong>';
      elTel3.innerHTML = '<strong>Propriedade:</strong> MMC · MDC = ' + (m * g) + ' = ' + a + ' · ' + b;

      if (modoCena === 'ciclos') {
        // Linha do tempo de ciclos periódicos (Mód. 21-22)
        h += '<rect x="16" y="18" width="408" height="258" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="220" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">LINHA DO TEMPO DE CICLOS • 1º ENCONTRO = MMC(' + a + ', ' + b + ') = ' + m + '</text>';

        var maxT = Math.max(m, 12);
        var xL = 56, xR = 398, span = xR - xL;
        // Faixa A
        h += '<text x="24" y="102" font-size="11" font-weight="800" fill="#2563eb">A (' + a + 's)</text>';
        h += '<line x1="' + xL + '" y1="98" x2="' + xR + '" y2="98" stroke="#93c5fd" stroke-width="3"/>';
        for (var ta = 0; ta <= maxT; ta += a) {
          var pxa = xL + (ta / maxT) * span;
          h += '<circle cx="' + pxa + '" cy="98" r="' + (ta === m ? 8 : 5) + '" fill="' + (ta === m ? '#16a34a' : '#2563eb') + '"/>';
          if (ta <= m) h += '<text x="' + pxa + '" y="82" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">' + ta + '</text>';
        }
        // Faixa B
        h += '<text x="24" y="178" font-size="11" font-weight="800" fill="#7c3aed">B (' + b + 's)</text>';
        h += '<line x1="' + xL + '" y1="174" x2="' + xR + '" y2="174" stroke="#d8b4fe" stroke-width="3"/>';
        for (var tb = 0; tb <= maxT; tb += b) {
          var pxb = xL + (tb / maxT) * span;
          h += '<circle cx="' + pxb + '" cy="174" r="' + (tb === m ? 8 : 5) + '" fill="' + (tb === m ? '#16a34a' : '#7c3aed') + '"/>';
          if (tb <= m) h += '<text x="' + pxb + '" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">' + tb + '</text>';
        }
        // Linha vertical de encontro no MMC
        var xm = xL + (m / maxT) * span;
        h += '<line x1="' + xm + '" y1="68" x2="' + xm + '" y2="215" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5 3"/>';
        h += '<rect x="108" y="226" width="224" height="34" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>';
        h += '<text x="220" y="248" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">Encontro simultâneo em ' + m + ' s!</text>';
      } else if (modoCena === 'ladrilho') {
        // Ladrilhamento retangular A x B com quadrados MDC x MDC (Mód. 25)
        var cols = a / g, rows = b / g;
        var maxW = 290, maxH = 168;
        var sq = Math.min(maxW / cols, maxH / rows);
        var rw = sq * cols, rh = sq * rows;
        var sx = 220 - rw / 2, sy = 148 - rh / 2;

        h += '<text x="220" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">LADRILHAMENTO MÁXIMO SEM CORTES (' + a + ' × ' + b + ')</text>';
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            h += '<rect x="' + (sx + c * sq) + '" y="' + (sy + r * sq) + '" width="' + sq + '" height="' + sq + '" fill="' + ((r + c) % 2 === 0 ? '#bbf7d0' : '#dcfce7') + '" stroke="#15803d" stroke-width="1.4"/>';
          }
        }
        h += '<text x="220" y="' + (sy + rh + 24) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">Lado do ladrilho = MDC(' + a + ', ' + b + ') = ' + g + ' • Total: ' + (cols * rows) + ' ladrilhos (' + cols + '×' + rows + ')</text>';
      } else {
        // Decomposição simultânea (Mód. 23-24)
        var ca = a, cb = b, d = 2, linhas = [];
        while (ca > 1 || cb > 1) {
          if (ca % d === 0 || cb % d === 0) {
            linhas.push([ca, cb, d, (ca % d === 0 && cb % d === 0)]);
            if (ca % d === 0) ca = ca / d;
            if (cb % d === 0) cb = cb / d;
          } else d++;
        }
        h += '<rect x="24" y="22" width="190" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
        h += '<text x="119" y="44" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">DECOMPOSIÇÃO SIMULTÂNEA</text>';
        h += '<line x1="146" y1="54" x2="146" y2="254" stroke="#0f172a" stroke-width="2.2"/>';
        var rowY = 72, dy = Math.min(26, Math.floor(170 / Math.max(1, linhas.length + 1)));
        linhas.forEach(function (ln) {
          h += '<text x="134" y="' + rowY + '" text-anchor="end" font-size="13.5" font-weight="700" fill="#1e293b">' + ln[0] + ', ' + ln[1] + '</text>';
          h += '<text x="160" y="' + rowY + '" text-anchor="start" font-size="14" font-weight="800" fill="' + (ln[3] ? '#16a34a' : '#2563eb') + '">' + ln[2] + (ln[3] ? ' ★' : '') + '</text>';
          rowY += dy;
        });
        h += '<text x="134" y="' + rowY + '" text-anchor="end" font-size="13.5" font-weight="800" fill="#16a34a">1, 1</text>';

        h += '<rect x="230" y="22" width="188" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="324" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">MÍNIMO MÚLTIPLO COMUM</text>';
        h += '<text x="324" y="88" text-anchor="middle" font-size="28" font-weight="800" fill="#1d4ed8">' + m + '</text>';
        h += '<rect x="230" y="152" width="188" height="118" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="324" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">MÁXIMO DIVISOR COMUM</text>';
        h += '<text x="324" y="218" text-anchor="middle" font-size="28" font-weight="800" fill="#15803d">' + g + '</text>';
        h += '<text x="324" y="246" text-anchor="middle" font-size="10.5" font-weight="600" fill="#166534">' + (g === 1 ? 'Primos entre si!' : '★ Fatores comuns em verde') + '</text>';
      }

      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (modo === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? '' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-mmc-mdc-' + modoCena, titulo: tituloAtivo, banco: bancoAtivo });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
