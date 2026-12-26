/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Notação Científica, Raízes e Expressões em ℚ
   notacao (Mód. 41–42) • raizq (Mód. 43–44) • exprq (Mód. 45)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function f(n, d) {
    var s = String(n);
    var sinal = '';
    if (s.charAt(0) === '−' || s.charAt(0) === '-' || s.charAt(0) === '+') {
      sinal = s.charAt(0) === '-' ? '−' : s.charAt(0);
      s = s.slice(1);
    }
    return sinal + '<span class="frac"><span class="num">' + s + '</span><span class="den">' + d + '</span></span>';
  }

  function rad(inner) {
    return '<span class="rad"><span class="rad-val">' + inner + '</span></span>';
  }

  function svgFrac(cx, cy, num, den, opts) {
    opts = opts || {};
    var fs = opts.size || 14;
    var cor = opts.color || '#1e3a8a';
    var nStr = String(num), dStr = String(den);
    var w = Math.max(nStr.length, dStr.length) * (fs * 0.62) + 8;
    var out = '';
    out += '<text x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + nStr + '</text>';
    out += '<line x1="' + (cx - w / 2) + '" y1="' + cy + '" x2="' + (cx + w / 2) + '" y2="' + cy + '" stroke="' + cor + '" stroke-width="1.5"/>';
    out += '<text x="' + cx + '" y="' + (cy + fs * 0.92) + '" text-anchor="middle" font-family="Georgia,serif" font-size="' + fs + '" font-weight="700" fill="' + cor + '">' + dStr + '</text>';
    return out;
  }

  function svgRadFrac(cx, cy, num, den, opts) {
    opts = opts || {};
    var fs = opts.size || 13.5;
    var cor = opts.color || '#1e3a8a';
    var w = Math.max(String(num).length, String(den).length) * (fs * 0.62) + 10;
    var left = cx - w / 2 - 4;
    var right = cx + w / 2 + 4;
    var top = cy - fs - 4;
    var bot = cy + fs + 1;
    var out = '';
    out += '<polyline points="' + (left - 12) + ',' + (cy + 1) + ' ' + (left - 8) + ',' + (cy - 1) + ' ' + (left - 4) + ',' + bot + ' ' + left + ',' + top + ' ' + right + ',' + top + '" fill="none" stroke="' + cor + '" stroke-width="1.8" stroke-linejoin="round"/>';
    out += svgFrac(cx, cy, num, den, { size: fs, color: cor });
    return out;
  }

  var BANCOS_POR_MODO = {
    notacao: {
      nivel1: [
        { enunciado: 'Escreva <strong>45 000</strong> em notação científica:', opcoes: ['4,5 · 10<sup>4</sup>', '45 · 10<sup>3</sup>', '0,45 · 10<sup>5</sup>', '4,5 · 10<sup>−4</sup>'], correta: 0, explicacao: 'A mantissa deve satisfazer 1 ≤ a &lt; 10: deslocando 4 casas para a esquerda obtemos 4,5 · 10<sup>4</sup>.' },
        { enunciado: 'Escreva <strong>0,0032</strong> em notação científica:', opcoes: ['32 · 10<sup>−4</sup>', '3,2 · 10<sup>−3</sup>', '3,2 · 10<sup>3</sup>', '0,32 · 10<sup>−2</sup>'], correta: 1, explicacao: 'A vírgula desloca 3 casas à direita: 3,2 · 10<sup>−3</sup>.' },
        { enunciado: 'Qual valor decimal corresponde à potência <strong>10<sup>−2</sup></strong>?', opcoes: ['0,1', '−100', '0,01', '−20'], correta: 2, explicacao: '10<sup>−2</sup> = ' + f(1, 100) + ' = 0,01.' },
        { enunciado: 'Na notação científica <strong>a · 10<sup>n</sup></strong>, a mantissa <strong>a</strong> deve satisfazer:', opcoes: ['0 &lt; a &lt; 1', '10 ≤ a &lt; 100', 'a ≥ 10', '1 ≤ a &lt; 10'], correta: 3, explicacao: 'Por definição, o coeficiente a fica sempre no intervalo 1 ≤ a &lt; 10.' },
        { enunciado: 'Escreva <strong>6 000 000</strong> em notação científica:', opcoes: ['6 · 10<sup>6</sup>', '60 · 10<sup>5</sup>', '6 · 10<sup>−6</sup>', '0,6 · 10<sup>7</sup>'], correta: 0, explicacao: 'A vírgula desloca 6 casas à esquerda: 6 · 10<sup>6</sup>.' }
      ],
      nivel2: [
        { enunciado: 'Qual número decimal corresponde a <strong>7,1 · 10<sup>−4</sup></strong>?', opcoes: ['0,0071', '0,00071', '71 000', '0,000071'], correta: 1, explicacao: 'Deslocando a vírgula 4 casas à esquerda: 0,00071.' },
        { enunciado: 'A distância Terra–Sol é cerca de <strong>150 000 000 km</strong>. Em notação científica:', opcoes: ['15 · 10<sup>7</sup> km', '1,5 · 10<sup>7</sup> km', '1,5 · 10<sup>8</sup> km', '1,5 · 10<sup>9</sup> km'], correta: 2, explicacao: 'Deslocando 8 casas à esquerda: 1,5 · 10<sup>8</sup> km.' },
        { enunciado: 'Qual é a forma decimal de <strong>3,8 · 10<sup>5</sup></strong>?', opcoes: ['38 000', '3 800 000', '0,000038', '380 000'], correta: 3, explicacao: 'Deslocando a vírgula 5 casas para a direita: 380 000.' },
        { enunciado: 'Um vírus mede cerca de <strong>0,00000009 m</strong>. Em notação científica, essa medida é:', opcoes: ['9 · 10<sup>−8</sup> m', '9 · 10<sup>−7</sup> m', '9 · 10<sup>−9</sup> m', '0,9 · 10<sup>−7</sup> m'], correta: 0, explicacao: 'São 8 casas decimais até o algarismo 9: 9 · 10<sup>−8</sup> m.' },
        { enunciado: 'Reescreva <strong>42 · 10<sup>3</sup></strong> corretamente em notação científica:', opcoes: ['4,2 · 10<sup>2</sup>', '4,2 · 10<sup>4</sup>', '42 · 10<sup>3</sup>', '0,42 · 10<sup>5</sup>'], correta: 1, explicacao: '42 = 4,2 · 10<sup>1</sup> ⇒ 4,2 · 10<sup>1</sup> · 10<sup>3</sup> = 4,2 · 10<sup>4</sup>.' }
      ],
      nivel3: [
        { enunciado: 'Multiplique em notação científica: <strong>(2 · 10<sup>5</sup>) · (4 · 10<sup>−2</sup>)</strong>:', opcoes: ['8 · 10<sup>−7</sup>', '6 · 10<sup>3</sup>', '8 · 10<sup>3</sup>', '8 · 10<sup>7</sup>'], correta: 2, explicacao: '(2 · 4) · 10<sup>5 + (−2)</sup> = 8 · 10<sup>3</sup>.' },
        { enunciado: 'Efetue a divisão em notação científica: <strong>(9 · 10<sup>6</sup>) ÷ (3 · 10<sup>−2</sup>)</strong>:', opcoes: ['3 · 10<sup>4</sup>', '6 · 10<sup>8</sup>', '3 · 10<sup>−8</sup>', '3 · 10<sup>8</sup>'], correta: 3, explicacao: '(9 ÷ 3) · 10<sup>6 − (−2)</sup> = 3 · 10<sup>6 + 2</sup> = 3 · 10<sup>8</sup>.' },
        { enunciado: 'Multiplique e ajuste para notação científica: <strong>(5 · 10<sup>4</sup>) · (4 · 10<sup>3</sup>)</strong>:', opcoes: ['2 · 10<sup>8</sup>', '20 · 10<sup>7</sup>', '2 · 10<sup>7</sup>', '9 · 10<sup>7</sup>'], correta: 0, explicacao: '20 · 10<sup>7</sup> = (2 · 10<sup>1</sup>) · 10<sup>7</sup> = 2 · 10<sup>8</sup>.' },
        { enunciado: 'Qual é a soma <strong>3 · 10<sup>4</sup> + 5 · 10<sup>3</sup></strong> escrita em notação científica?', opcoes: ['8 · 10<sup>7</sup>', '3,5 · 10<sup>4</sup>', '8 · 10<sup>4</sup>', '3,5 · 10<sup>3</sup>'], correta: 1, explicacao: '30 000 + 5 000 = 35 000 = 3,5 · 10<sup>4</sup>.' }
      ]
    },
    raizq: {
      nivel1: [
        { enunciado: 'Calcule <strong>' + rad(f(9, 25)) + '</strong>:', opcoes: [f(3, 5), f(9, 5), f(3, 25), f(1, 5)], correta: 0, explicacao: f(rad(9), rad(25)) + ' = ' + f(3, 5) + '.' },
        { enunciado: 'Quanto vale <strong>' + rad('0,16') + '</strong>?', opcoes: ['0,04', '0,4', '0,8', '4'], correta: 1, explicacao: rad(f(16, 100)) + ' = ' + f(4, 10) + ' = 0,4.' },
        { enunciado: 'Calcule <strong>' + rad(f(16, 49)) + '</strong>:', opcoes: [f(8, 7), f(4, 49), f(4, 7), f(16, 7)], correta: 2, explicacao: f(rad(16), rad(49)) + ' = ' + f(4, 7) + '.' },
        { enunciado: 'Quanto vale <strong>' + rad('0,81') + '</strong>?', opcoes: ['0,09', '0,81', '9', '0,9'], correta: 3, explicacao: rad(f(81, 100)) + ' = ' + f(9, 10) + ' = 0,9.' },
        { enunciado: 'Calcule <strong>' + rad(f(1, 36)) + '</strong>:', opcoes: [f(1, 6), f(1, 18), f(1, 36), f(6, 1)], correta: 0, explicacao: f(rad(1), rad(36)) + ' = ' + f(1, 6) + '.' }
      ],
      nivel2: [
        { enunciado: 'Calcule <strong>' + rad(f(49, 64)) + ' − ' + f(1, 8) + '</strong>:', opcoes: [f(5, 8), f(3, 4), '1', f(1, 2)], correta: 1, explicacao: f(7, 8) + ' − ' + f(1, 8) + ' = ' + f(6, 8) + ' = ' + f(3, 4) + '.' },
        { enunciado: 'Calcule <strong>' + rad('0,0081') + '</strong>:', opcoes: ['0,9', '0,009', '0,09', '0,81'], correta: 2, explicacao: rad(f(81, 10000)) + ' = ' + f(9, 100) + ' = 0,09.' },
        { enunciado: 'Um quadrado tem área de <strong>' + f(25, 16) + ' m²</strong>. Qual é a medida do seu lado?', opcoes: [f(25, 4) + ' m', f(5, 8) + ' m', f(4, 5) + ' m', f(5, 4) + ' m'], correta: 3, explicacao: 'Lado = ' + rad(f(25, 16)) + ' = ' + f(5, 4) + ' m.' },
        { enunciado: 'Quanto vale <strong>' + rad('1,44') + '</strong>?', opcoes: ['1,2', '0,12', '12', '0,72'], correta: 0, explicacao: rad(f(144, 100)) + ' = ' + f(12, 10) + ' = 1,2.' },
        { enunciado: 'Qual das expressões abaixo <strong>não</strong> representa um número racional (nem real)?', opcoes: ['−' + rad('0,25'), rad('−0,25'), rad('0,04'), rad(f(1, 9))], correta: 1, explicacao: 'Não existe número real cujo quadrado seja negativo; logo ' + rad('−0,25') + ' não está definida em ℚ.' }
      ],
      nivel3: [
        { enunciado: 'Calcule <strong>' + rad(f(36, 100)) + ' + ' + rad('0,16') + '</strong> na forma decimal:', opcoes: ['0,52', '0,76', '1', '1,2'], correta: 2, explicacao: rad(f(36, 100)) + ' = 0,6 e ' + rad('0,16') + ' = 0,4. Logo 0,6 + 0,4 = 1.' },
        { enunciado: 'Um terreno quadrado tem área de <strong>0,0121 km²</strong>. Qual é o perímetro desse terreno?', opcoes: ['0,11 km', '0,22 km', '4,4 km', '0,44 km'], correta: 3, explicacao: 'Lado = ' + rad('0,0121') + ' = 0,11 km. Perímetro = 4 · 0,11 = 0,44 km.' },
        { enunciado: 'Calcule <strong>' + rad(f(81, 16)) + ' ÷ ' + rad(f(9, 4)) + '</strong>:', opcoes: [f(3, 2), f(9, 8), f(2, 3), f(3, 4)], correta: 0, explicacao: f(9, 4) + ' ÷ ' + f(3, 2) + ' = ' + f(9, 4) + ' · ' + f(2, 3) + ' = ' + f(18, 12) + ' = ' + f(3, 2) + '.' },
        { enunciado: 'Sabendo que <strong>x &gt; 0</strong> e <strong>x² = ' + f(121, 144) + '</strong>, quanto vale <strong>x</strong>?', opcoes: [f(12, 11), f(11, 12), f(11, 72), f(11, 24)], correta: 1, explicacao: 'x = ' + rad(f(121, 144)) + ' = ' + f(11, 12) + '.' }
      ]
    },
    exprq: {
      nivel1: [
        { enunciado: 'Em uma expressão numérica em ℚ (sem parênteses), quais operações devem ser feitas <strong>primeiro</strong>?', opcoes: ['Potenciações e radiciações', 'Adições e subtrações', 'Apenas da esquerda para a direita', 'Sempre a última operação'], correta: 0, explicacao: 'Hierarquia das operações: 1º potências e raízes; 2º multiplicações e divisões; 3º adições e subtrações.' },
        { enunciado: 'Quanto vale <strong>(' + f(1, 3) + ')<sup>−1</sup></strong>?', opcoes: [f('−1', 3), '3', '−3', f(1, 9)], correta: 1, explicacao: 'O expoente −1 inverte a fração: (' + f(1, 3) + ')<sup>−1</sup> = ' + f(3, 1) + ' = 3.' },
        { enunciado: 'Calcule <strong>' + f(1, 2) + ' + ' + f(1, 2) + ' · 3</strong>:', opcoes: ['3', '1', '2', f(5, 2)], correta: 2, explicacao: 'Primeiro a multiplicação: ' + f(1, 2) + ' + ' + f(3, 2) + ' = ' + f(4, 2) + ' = 2.' },
        { enunciado: 'Quanto vale <strong>(' + f(2, 5) + ')<sup>0</sup></strong>?', opcoes: ['0', f(2, 5), f(5, 2), '1'], correta: 3, explicacao: 'Todo número racional não nulo elevado a zero é igual a 1.' },
        { enunciado: 'Calcule <strong>(' + f('−1', 2) + ')<sup>2</sup></strong>:', opcoes: [f(1, 4), f('−1', 4), f('−1', 2), '−1'], correta: 0, explicacao: 'Base negativa com expoente par resulta em positivo: (' + f('−1', 2) + ') · (' + f('−1', 2) + ') = ' + f(1, 4) + '.' }
      ],
      nivel2: [
        { enunciado: 'Calcule <strong>(' + f(1, 4) + ')<sup>−1</sup> + ' + rad(f(1, 16)) + ' − ' + f(1, 4) + '</strong>:', opcoes: [f(17, 4), '4', f(15, 4), '2'], correta: 1, explicacao: '4 + ' + f(1, 4) + ' − ' + f(1, 4) + ' = 4 (os termos opostos se anulam).' },
        { enunciado: 'Calcule <strong>(' + f(2, 3) + ')<sup>−2</sup></strong>:', opcoes: [f(4, 9), f('−4', 9), f(9, 4), f('−9', 4)], correta: 2, explicacao: 'Inverte-se a base e troca-se o sinal do expoente: (' + f(3, 2) + ')<sup>2</sup> = ' + f(9, 4) + '.' },
        { enunciado: 'Calcule <strong>0,5 · (' + f(4, 5) + ' − ' + f(2, 5) + ')</strong>:', opcoes: [f(2, 5), f(3, 5), f(1, 10), f(1, 5)], correta: 3, explicacao: '0,5 · ' + f(2, 5) + ' = ' + f(1, 2) + ' · ' + f(2, 5) + ' = ' + f(1, 5) + '.' },
        { enunciado: 'Calcule <strong>2<sup>−1</sup> + 4<sup>−1</sup></strong>:', opcoes: [f(3, 4), f(1, 6), f(1, 8), '−6'], correta: 0, explicacao: f(1, 2) + ' + ' + f(1, 4) + ' = ' + f(2, 4) + ' + ' + f(1, 4) + ' = ' + f(3, 4) + '.' },
        { enunciado: 'Calcule <strong>(' + f('−1', 2) + ')<sup>3</sup> + ' + f(5, 8) + '</strong>:', opcoes: [f(3, 4), f(1, 2), f('−1', 2), f(1, 4)], correta: 1, explicacao: f('−1', 8) + ' + ' + f(5, 8) + ' = ' + f(4, 8) + ' = ' + f(1, 2) + '.' }
      ],
      nivel3: [
        { enunciado: 'Calcule <strong>(' + f(1, 2) + ')<sup>2</sup> + ' + rad(f(9, 16)) + ' − 2<sup>−1</sup></strong>:', opcoes: ['1', f(3, 4), f(1, 2), f(1, 4)], correta: 2, explicacao: f(1, 4) + ' + ' + f(3, 4) + ' − ' + f(1, 2) + ' = 1 − ' + f(1, 2) + ' = ' + f(1, 2) + '.' },
        { enunciado: 'Calcule <strong>' + rad('0,25') + ' + (' + f(1, 2) + ')<sup>−1</sup> − ' + rad(f(1, 4)) + '</strong>:', opcoes: ['1', f(3, 2), f(5, 2), '2'], correta: 3, explicacao: '0,5 + 2 − 0,5 = 2.' },
        { enunciado: 'Calcule <strong>(' + f(3, 5) + ')<sup>−1</sup> · ' + f(3, 5) + ' − (' + f(1, 2) + ')<sup>2</sup></strong>:', opcoes: [f(3, 4), f(1, 4), f(5, 4), '0'], correta: 0, explicacao: '(' + f(5, 3) + ' · ' + f(3, 5) + ') − ' + f(1, 4) + ' = 1 − ' + f(1, 4) + ' = ' + f(3, 4) + '.' },
        { enunciado: 'Calcule <strong>[' + rad('0,81') + ' + (' + f(1, 5) + ')<sup>−1</sup>] ÷ 0,1</strong>:', opcoes: ['5,9', '59', '0,59', '50,9'], correta: 1, explicacao: '[0,9 + 5] ÷ 0,1 = 5,9 ÷ 0,1 = 59.' }
      ]
    }
  };
  var TITULOS_POR_MODO = {
    notacao: 'Desafio: Notação Científica e Potências de 10',
    raizq: 'Desafio: Raiz Quadrada de Racionais',
    exprq: 'Desafio: Expressões Numéricas em ℚ'
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var modoCena = svg.getAttribute('data-op-inicial') || 'notacao';
    var bancoAtivo = BANCOS_POR_MODO[modoCena] || BANCOS_POR_MODO['notacao'];
    var tituloAtivo = TITULOS_POR_MODO[modoCena] || TITULOS_POR_MODO['notacao'];
    var rngM = document.getElementById('rng-nc-m');
    var rngE = document.getElementById('rng-nc-e');
    var valM = document.getElementById('val-nc-m');
    var valE = document.getElementById('val-nc-e');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    if (modoCena === 'raizq') {
      rngM.min = '1'; rngM.max = '9'; rngM.step = '1'; rngM.value = '3';
      rngE.min = '2'; rngE.max = '10'; rngE.step = '1'; rngE.value = '5';
    }

    function desenhar() {
      var m = parseFloat(rngM.value);
      var e = parseInt(rngE.value, 10);
      var h = '';

      if (modoCena === 'raizq') {
        var a = Math.max(1, Math.min(9, Math.round(m)));
        var b = Math.max(a + 1, Math.min(10, Math.abs(e) || 5));
        valM.textContent = String(a);
        valE.textContent = String(b);

        elTel1.innerHTML = '<strong>Raiz da fração:</strong> ' + rad(f(a * a, b * b)) + ' = <strong style="color:#16a34a;">' + f(a, b) + '</strong>';
        elTel2.innerHTML = '<strong>Verificação:</strong> (' + f(a, b) + ')<sup>2</sup> = ' + f(a * a, b * b);
        elTel3.innerHTML = '<strong>Raiz decimal equivalente:</strong> ' + rad(((a * a) / (b * b)).toFixed(4).replace('.', ',')) + ' ≈ ' + (a / b).toFixed(3).replace('.', ',');

        h += '<text x="150" y="34" text-anchor="end" font-size="11" font-weight="800" fill="#1e3a8a">QUADRADO FRACIONÁRIO:</text>';
        h += svgRadFrac(198, 30, a * a, b * b, { size: 13, color: '#1e3a8a' });
        h += '<text x="238" y="35" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">=</text>';
        h += svgFrac(268, 30, a, b, { size: 13.5, color: '#15803d' });

        var side = 166, sx = 137, sy = 58;
        var cell = side / b;
        for (var r = 0; r < b; r++) {
          for (var c = 0; c < b; c++) {
            var inSq = (r < a && c < a);
            h += '<rect x="' + (sx + c * cell) + '" y="' + (sy + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (inSq ? '#22c55e' : '#f1f5f9') + '" stroke="#475569" stroke-width="1"/>';
          }
        }
        h += '<text x="148" y="255" text-anchor="end" font-size="11.5" font-weight="800" fill="#15803d">Área verde =</text>';
        h += svgFrac(176, 250, a * a, b * b, { size: 12, color: '#15803d' });
        h += '<text x="242" y="255" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">• Lado =</text>';
        h += svgFrac(292, 250, a, b, { size: 12, color: '#15803d' });
      } else if (modoCena === 'exprq') {
        var k = Math.max(2, Math.min(6, Math.round(m)));
        valM.textContent = String(k);
        valE.innerHTML = f(1, k);
        var inv = k;
        elTel1.innerHTML = '<strong>Expressão:</strong> (' + f(1, k) + ')<sup>−1</sup> + ' + rad(f(1, k * k)) + ' − ' + f(1, k);
        elTel2.innerHTML = '<strong>1º Potência negativa e Raiz:</strong> ' + inv + ' + ' + f(1, k) + ' − ' + f(1, k);
        elTel3.innerHTML = '<strong>2º Cancelamento:</strong> <strong style="color:#16a34a;">= ' + inv + '</strong>';

        // Passo 1
        h += '<rect x="24" y="16" width="392" height="58" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>';
        h += '<text x="38" y="30" font-size="8.5" font-weight="800" fill="#1e3a8a">EXPRESSÃO INICIAL</text>';
        h += '<text x="112" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#1e3a8a">(</text>';
        h += svgFrac(128, 46, 1, k, { size: 12, color: '#1e3a8a' });
        h += '<text x="144" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#1e3a8a">)</text>';
        h += '<text x="152" y="38" font-family="Georgia,serif" font-size="10.5" font-weight="800" fill="#1e3a8a">−1</text>';
        h += '<text x="180" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">+</text>';
        h += svgRadFrac(224, 46, 1, k * k, { size: 12, color: '#1e3a8a' });
        h += '<text x="266" y="51" text-anchor="middle" font-size="16" font-weight="800" fill="#1e3a8a">−</text>';
        h += svgFrac(296, 46, 1, k, { size: 12, color: '#1e3a8a' });

        // Passo 2
        h += '<rect x="24" y="82" width="392" height="58" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.6"/>';
        h += '<text x="38" y="96" font-size="8.5" font-weight="800" fill="#5b21b6">1º EXPOENTE NEGATIVO (INVERTE)</text>';
        h += '<text x="146" y="119" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="800" fill="#5b21b6">' + k + '</text>';
        h += '<text x="174" y="118" text-anchor="middle" font-size="16" font-weight="800" fill="#5b21b6">+</text>';
        h += svgRadFrac(218, 113, 1, k * k, { size: 12, color: '#5b21b6' });
        h += '<text x="260" y="118" text-anchor="middle" font-size="16" font-weight="800" fill="#5b21b6">−</text>';
        h += svgFrac(290, 113, 1, k, { size: 12, color: '#5b21b6' });

        // Passo 3
        h += '<rect x="24" y="148" width="392" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>';
        h += '<text x="38" y="162" font-size="8.5" font-weight="800" fill="#92400e">2º RADICIAÇÃO</text>';
        h += '<text x="154" y="184" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="800" fill="#92400e">' + k + '</text>';
        h += '<text x="182" y="183" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">+</text>';
        h += svgFrac(214, 179, 1, k, { size: 12, color: '#92400e' });
        h += '<text x="246" y="183" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">−</text>';
        h += svgFrac(278, 179, 1, k, { size: 12, color: '#92400e' });

        // Passo 4
        h += '<rect x="24" y="214" width="392" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>';
        h += '<text x="38" y="229" font-size="8.5" font-weight="800" fill="#15803d">3º RESULTADO FINAL (OPOSTOS SE ANULAM)</text>';
        h += '<text x="220" y="252" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="800" fill="#15803d">= ' + inv + '</text>';
      } else {
        var mStr = m.toFixed(1).replace('.', ',');
        var eStr = String(e).replace('-', '−');
        valM.textContent = mStr;
        valE.textContent = eStr;
        var val = m * Math.pow(10, e);
        var decStr = e >= 0 ? Math.round(val).toLocaleString('pt-BR') : val.toFixed(Math.abs(e) + 1).replace('.', ',');

        elTel1.innerHTML = '<strong>Notação científica:</strong> <strong style="color:#1d4ed8;">' + mStr + ' · 10<sup>' + eStr + '</sup></strong>';
        elTel2.innerHTML = '<strong>Forma decimal usual:</strong> <strong style="color:#16a34a;">' + decStr + '</strong>';
        elTel3.innerHTML = '<strong>Deslocamento da vírgula:</strong> ' + (e === 0 ? '0 casas' : (e > 0 ? (e + ' casas para a direita') : (Math.abs(e) + ' casas para a esquerda')));

        h += '<rect x="34" y="30" width="372" height="84" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="220" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">NOTAÇÃO CIENTÍFICA (1 ≤ a &lt; 10)</text>';
        h += '<text x="220" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="800" fill="#0f172a">' + mStr + ' · 10<tspan dy="-11" font-size="17">' + eStr + '</tspan></text>';
        h += '<rect x="34" y="138" width="372" height="108" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="220" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">ESCRITA DECIMAL EQUIVALENTE</text>';
        h += '<text x="220" y="206" text-anchor="middle" font-size="22" font-weight="800" fill="#15803d">' + decStr + '</text>';
        h += '<text x="220" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">' + (e >= 0 ? 'Escala macroscópica (número grande)' : 'Escala microscópica (número muito pequeno)') + '</text>';
      }

      camada.innerHTML = h;
    }

    rngM.addEventListener('input', desenhar);
    rngE.addEventListener('input', desenhar);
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
          window.CMAT_DESAFIO.montar({ containerId: 'lab-desafio-box', top5Id: 'lab-top5-box', jogoId: 'lab-7ano-racionais4-' + modoCena, titulo: tituloAtivo, banco: bancoAtivo });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
