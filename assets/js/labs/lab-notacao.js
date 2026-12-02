/* =========================================================================
   CMAT — Laboratório Interativo: Conversor e Explorador de Notação Científica
   Livro 2 • Grupo 2 • Módulos 22 e 23
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modoNot = 'explorar';
  var opNot = 'mul';
  var mantissaAtual = 4.3;
  var expoenteAtual = 5;
  var sinalAtual = '';
  var ehZeroAtual = false;
  var contextoAtual = 'Exemplo do livro: 430 000';
  var desafioNotInstancia = null;

  /* Banco de 27 questões inéditas (9 Nível 1 + 10 Nível 2 + 8 Nível 3) */
  var BANCO_NOTACAO = {
    nivel1: [
      {
        enunciado: 'Qual dos números abaixo está escrito corretamente na forma padrão da notação científica (1 ≤ <span class="m-var">a</span> &lt; 10)?',
        opcoes: ['3,4 · 10<sup>5</sup>', '34 · 10<sup>4</sup>', '0,34 · 10<sup>6</sup>', '10 · 10<sup>3</sup>'],
        correta: 0,
        explicacao: 'Em 3,4 · 10<sup>5</sup>, a mantissa 3,4 satisfaz 1 ≤ 3,4 &lt; 10. As demais opções têm mantissa 34, 0,34 ou 10 (fora do intervalo).',
        visual: { a: 3.4, n: 5, ctx: 'Forma padrão: 3,4 · 10⁵' }
      },
      {
        enunciado: 'Como escrevemos o número 430 000 em notação científica?',
        opcoes: ['4,3 · 10<sup>5</sup>', '43 · 10<sup>4</sup>', '4,3 · 10<sup>4</sup>', '0,43 · 10<sup>6</sup>'],
        correta: 0,
        explicacao: 'Deslocando a vírgula 5 casas para a esquerda em 430 000, obtemos 4,3 · 10<sup>5</sup>.',
        visual: { a: 4.3, n: 5, ctx: 'Conversão: 430 000' }
      },
      {
        enunciado: 'A distância média da Terra ao Sol é de cerca de 150 000 000 km. Em notação científica, isso equivale a:',
        opcoes: ['1,5 · 10<sup>8</sup> km', '15 · 10<sup>7</sup> km', '1,5 · 10<sup>7</sup> km', '1,5 · 10<sup>9</sup> km'],
        correta: 0,
        explicacao: 'A vírgula desloca-se 8 casas para a esquerda até ficar após o algarismo 1: 1,5 · 10<sup>8</sup> km.',
        visual: { a: 1.5, n: 8, ctx: 'Distância Terra–Sol (km)' }
      },
      {
        enunciado: 'Qual número decimal corresponde à notação científica 6,2 · 10<sup>4</sup>?',
        opcoes: ['62 000', '6 200', '620 000', '0,00062'],
        correta: 0,
        explicacao: 'Expoente positivo +4 desloca a vírgula 4 casas para a direita: 6,2 → 62 000.',
        visual: { a: 6.2, n: 4, ctx: '6,2 · 10⁴ = 62 000' }
      },
      {
        enunciado: 'Qual potência de base 10 representa o número 1 000 000 (um milhão)?',
        opcoes: ['1 · 10<sup>6</sup>', '1 · 10<sup>5</sup>', '1 · 10<sup>7</sup>', '10 · 10<sup>6</sup>'],
        correta: 0,
        explicacao: 'Um milhão possui 6 zeros após o 1, logo 1 000 000 = 1 · 10<sup>6</sup>.',
        visual: { a: 1, n: 6, ctx: 'Um milhão = 10⁶' }
      },
      {
        enunciado: 'A velocidade da luz no vácuo é aproximadamente 300 000 000 m/s. Em notação científica, escrevemos:',
        opcoes: ['3 · 10<sup>8</sup> m/s', '3 · 10<sup>7</sup> m/s', '30 · 10<sup>7</sup> m/s', '0,3 · 10<sup>9</sup> m/s'],
        correta: 0,
        explicacao: 'São 8 zeros após o 3, portanto 300 000 000 = 3 · 10<sup>8</sup> m/s.',
        visual: { a: 3, n: 8, ctx: 'Velocidade da luz (m/s)' }
      },
      {
        enunciado: 'Qual opção mostra o número 7 050 em notação científica?',
        opcoes: ['7,05 · 10<sup>3</sup>', '7,5 · 10<sup>3</sup>', '70,5 · 10<sup>2</sup>', '7,05 · 10<sup>4</sup>'],
        correta: 0,
        explicacao: 'Mantemos o algarismo zero intermediário: 7 050 = 7,05 · 10<sup>3</sup>.',
        visual: { a: 7.05, n: 3, ctx: '7 050 = 7,05 · 10³' }
      },
      {
        enunciado: 'O número 8,9 · 10<sup>0</sup> tem qual valor na forma decimal?',
        opcoes: ['8,9', '0,89', '89', '1'],
        correta: 0,
        explicacao: 'Como 10<sup>0</sup> = 1, temos 8,9 · 1 = 8,9.',
        visual: { a: 8.9, n: 0, ctx: '10⁰ = 1' }
      },
      {
        enunciado: 'Em 5,6 · 10<sup>7</sup>, qual é a mantissa e qual é o expoente?',
        opcoes: ['Mantissa 5,6 e expoente 7', 'Mantissa 7 e expoente 5,6', 'Mantissa 56 e expoente 6', 'Mantissa 10 e expoente 7'],
        correta: 0,
        explicacao: 'Na escrita <span class="m-var">a</span> · 10<sup><span class="m-var">n</span></sup>, o fator multiplicador <span class="m-var">a</span> = 5,6 é a mantissa e <span class="m-var">n</span> = 7 é o expoente.',
        visual: { a: 5.6, n: 7, ctx: 'Mantissa 5,6 • Expoente 7' }
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é a escrita em notação científica do número 0,000 045?',
        opcoes: ['4,5 · 10<sup>−5</sup>', '4,5 · 10<sup>−4</sup>', '45 · 10<sup>−6</sup>', '4,5 · 10<sup>5</sup>'],
        correta: 0,
        explicacao: 'Deslocamos a vírgula 5 casas para a direita até ficar após o 4: 4,5 · 10<sup>−5</sup>.',
        visual: { a: 4.5, n: -5, ctx: 'Conversão: 0,000 045' }
      },
      {
        enunciado: 'Um nanômetro (1 nm) equivale a 0,000 000 001 m. Em notação científica, 1 nm vale:',
        opcoes: ['1 · 10<sup>−9</sup> m', '1 · 10<sup>−6</sup> m', '1 · 10<sup>−8</sup> m', '1 · 10<sup>−10</sup> m'],
        correta: 0,
        explicacao: 'Há 9 casas decimais até o algarismo 1, logo 1 nm = 1 · 10<sup>−9</sup> m.',
        visual: { a: 1, n: -9, ctx: '1 nanômetro (10⁻⁹ m)' }
      },
      {
        enunciado: 'Qual é a forma decimal correspondente a 3,05 · 10<sup>−4</sup>?',
        opcoes: ['0,000 305', '0,003 05', '0,000 0305', '30 500'],
        correta: 0,
        explicacao: 'Expoente −4 desloca a vírgula 4 casas para a esquerda: 3,05 → 0,000 305.',
        visual: { a: 3.05, n: -4, ctx: '3,05 · 10⁻⁴ = 0,000 305' }
      },
      {
        enunciado: 'Qual dos números abaixo é o MAIOR?',
        opcoes: ['2,1 · 10<sup>−3</sup>', '9,8 · 10<sup>−5</sup>', '7,5 · 10<sup>−4</sup>', '9,9 · 10<sup>−6</sup>'],
        correta: 0,
        explicacao: 'Entre números positivos em notação científica, vence o de maior expoente: −3 &gt; −4 &gt; −5 &gt; −6.',
        visual: { a: 2.1, n: -3, ctx: 'Maior expoente: 10⁻³' }
      },
      {
        enunciado: 'Um micrômetro (1 µm) mede 1 · 10<sup>−6</sup> m. Um fio de cabelo de 70 µm mede em metros:',
        opcoes: ['7 · 10<sup>−5</sup> m', '7 · 10<sup>−6</sup> m', '7 · 10<sup>−7</sup> m', '7 · 10<sup>−8</sup> m'],
        correta: 0,
        explicacao: '70 · 10<sup>−6</sup> = (7 · 10<sup>1</sup>) · 10<sup>−6</sup> = 7 · 10<sup>−5</sup> m.',
        visual: { a: 7, n: -5, ctx: '70 µm = 7 · 10⁻⁵ m' }
      },
      {
        enunciado: 'Convertendo 0,001 2 para notação científica, obtemos:',
        opcoes: ['1,2 · 10<sup>−3</sup>', '1,2 · 10<sup>−4</sup>', '12 · 10<sup>−4</sup>', '1,2 · 10<sup>−2</sup>'],
        correta: 0,
        explicacao: 'A vírgula anda 3 casas para a direita: 0,001 2 = 1,2 · 10<sup>−3</sup>.',
        visual: { a: 1.2, n: -3, ctx: '0,001 2 = 1,2 · 10⁻³' }
      },
      {
        enunciado: 'Quantas vezes 4 · 10<sup>6</sup> é maior do que 4 · 10<sup>3</sup>?',
        opcoes: ['1 000 vezes (10<sup>3</sup>)', '2 vezes', '100 vezes (10<sup>2</sup>)', '3 vezes'],
        correta: 0,
        explicacao: 'Dividindo (4 · 10<sup>6</sup>) ÷ (4 · 10<sup>3</sup>) = 1 · 10<sup>6 − 3</sup> = 10<sup>3</sup> = 1 000 vezes.',
        visual: { a: 1, n: 3, ctx: 'Razão: 10³ = 1 000×' }
      },
      {
        enunciado: 'A bactéria Escherichia coli mede cerca de 0,000 002 m. Em notação científica, isso é:',
        opcoes: ['2 · 10<sup>−6</sup> m', '2 · 10<sup>−5</sup> m', '2 · 10<sup>−7</sup> m', '0,2 · 10<sup>−5</sup> m'],
        correta: 0,
        explicacao: 'São 6 casas decimais após a vírgula até o 2: 2 · 10<sup>−6</sup> m.',
        visual: { a: 2, n: -6, ctx: 'Bactéria: 2 · 10⁻⁶ m' }
      },
      {
        enunciado: 'Qual opção representa corretamente a metade de 8 · 10<sup>−10</sup>?',
        opcoes: ['4 · 10<sup>−10</sup>', '4 · 10<sup>−5</sup>', '8 · 10<sup>−5</sup>', '4 · 10<sup>−11</sup>'],
        correta: 0,
        explicacao: 'Metade de 8 · 10<sup>−10</sup> é (8 ÷ 2) · 10<sup>−10</sup> = 4 · 10<sup>−10</sup> (o expoente não divide por 2!).',
        visual: { a: 4, n: -10, ctx: '(8 · 10⁻¹⁰) ÷ 2' }
      },
      {
        enunciado: 'Coloque em ordem CRESCENTE: I) 5 · 10<sup>−4</sup> &nbsp; II) 2 · 10<sup>−2</sup> &nbsp; III) 9 · 10<sup>−5</sup>',
        opcoes: ['III &lt; I &lt; II', 'I &lt; II &lt; III', 'II &lt; I &lt; III', 'III &lt; II &lt; I'],
        correta: 0,
        explicacao: 'Comparando os expoentes: −5 &lt; −4 &lt; −2, portanto 9 · 10<sup>−5</sup> &lt; 5 · 10<sup>−4</sup> &lt; 2 · 10<sup>−2</sup>.',
        visual: { a: 9, n: -5, ctx: 'Menor: 9 · 10⁻⁵' }
      }
    ],
    nivel3: [
      {
        enunciado: 'Efetuando (4 · 10<sup>5</sup>) × (5 · 10<sup>−2</sup>) e ajustando para a forma padrão, obtemos:',
        opcoes: ['2 · 10<sup>4</sup>', '20 · 10<sup>3</sup>', '2 · 10<sup>3</sup>', '9 · 10<sup>3</sup>'],
        correta: 0,
        explicacao: '4 · 5 = 20 e 10<sup>5 − 2</sup> = 10<sup>3</sup> ⇒ 20 · 10<sup>3</sup>. Ajustando a mantissa: 2,0 · 10<sup>4</sup>.',
        visual: { a: 2, n: 4, ctx: '(4·10⁵) × (5·10⁻²) = 2·10⁴' }
      },
      {
        enunciado: 'Qual é o resultado padronizado da divisão (8 · 10<sup>7</sup>) ÷ (2 · 10<sup>−3</sup>)?',
        opcoes: ['4 · 10<sup>10</sup>', '4 · 10<sup>4</sup>', '6 · 10<sup>10</sup>', '4 · 10<sup>−4</sup>'],
        correta: 0,
        explicacao: '8 ÷ 2 = 4 e 10<sup>7 − (−3)</sup> = 10<sup>7 + 3</sup> = 10<sup>10</sup> ⇒ 4 · 10<sup>10</sup>.',
        visual: { a: 4, n: 10, ctx: '(8·10⁷) ÷ (2·10⁻³) = 4·10¹⁰' }
      },
      {
        enunciado: 'Somando 6 · 10<sup>5</sup> + 7 · 10<sup>5</sup> e ajustando à forma padrão, encontramos:',
        opcoes: ['1,3 · 10<sup>6</sup>', '13 · 10<sup>5</sup>', '1,3 · 10<sup>10</sup>', '4,2 · 10<sup>5</sup>'],
        correta: 0,
        explicacao: '(6 + 7) · 10<sup>5</sup> = 13 · 10<sup>5</sup>. Como 13 ≥ 10, ajustamos para 1,3 · 10<sup>6</sup>.',
        visual: { a: 1.3, n: 6, ctx: '6·10⁵ + 7·10⁵ = 1,3·10⁶' }
      },
      {
        enunciado: 'Qual é o resultado da adição 3 · 10<sup>4</sup> + 5 · 10<sup>3</sup> em notação científica?',
        opcoes: ['3,5 · 10<sup>4</sup>', '8 · 10<sup>7</sup>', '8 · 10<sup>4</sup>', '3,5 · 10<sup>3</sup>'],
        correta: 0,
        explicacao: 'Igualando expoentes: 5 · 10<sup>3</sup> = 0,5 · 10<sup>4</sup>. Então (3 + 0,5) · 10<sup>4</sup> = 3,5 · 10<sup>4</sup>.',
        visual: { a: 3.5, n: 4, ctx: '3·10⁴ + 0,5·10⁴ = 3,5·10⁴' }
      },
      {
        enunciado: 'Quanto vale (1,5 · 10<sup>−4</sup>) ÷ (3 · 10<sup>−6</sup>) em notação científica?',
        opcoes: ['5 · 10<sup>1</sup>', '0,5 · 10<sup>2</sup>', '5 · 10<sup>2</sup>', '5 · 10<sup>−10</sup>'],
        correta: 0,
        explicacao: '1,5 ÷ 3 = 0,5 e 10<sup>−4 − (−6)</sup> = 10<sup>2</sup>. Ajustando 0,5 · 10<sup>2</sup> para 1 ≤ <span class="m-var">a</span> &lt; 10: 5 · 10<sup>1</sup>.',
        visual: { a: 5, n: 1, ctx: '(1,5·10⁻⁴) ÷ (3·10⁻⁶) = 5·10¹' }
      },
      {
        enunciado: 'Se <span class="m-var">A</span> = 2 · 10<sup>−5</sup>, quanto vale <span class="m-var">A</span><sup>2</sup> em notação científica?',
        opcoes: ['4 · 10<sup>−10</sup>', '4 · 10<sup>−25</sup>', '2 · 10<sup>−10</sup>', '4 · 10<sup>−7</sup>'],
        correta: 0,
        explicacao: '(2 · 10<sup>−5</sup>)<sup>2</sup> = 2<sup>2</sup> · (10<sup>−5</sup>)<sup>2</sup> = 4 · 10<sup>−10</sup>.',
        visual: { a: 4, n: -10, ctx: '(2 · 10⁻⁵)² = 4 · 10⁻¹⁰' }
      },
      {
        enunciado: 'Uma amostra tem 4,5 · 10<sup>5</sup> células por mL. Quantas células há em 20 mL (2 · 10<sup>1</sup> mL)?',
        opcoes: ['9 · 10<sup>6</sup>', '9 · 10<sup>5</sup>', '90 · 10<sup>6</sup>', '6,5 · 10<sup>6</sup>'],
        correta: 0,
        explicacao: '(4,5 · 10<sup>5</sup>) · (2 · 10<sup>1</sup>) = (4,5 · 2) · 10<sup>5 + 1</sup> = 9 · 10<sup>6</sup> células.',
        visual: { a: 9, n: 6, ctx: '4,5·10⁵ × 20 = 9·10⁶' }
      },
      {
        enunciado: 'Subtraindo 8 · 10<sup>−2</sup> − 7,5 · 10<sup>−2</sup> e ajustando para a forma padrão, obtemos:',
        opcoes: ['5 · 10<sup>−3</sup>', '0,5 · 10<sup>−2</sup>', '5 · 10<sup>−2</sup>', '5 · 10<sup>−1</sup>'],
        correta: 0,
        explicacao: '(8 − 7,5) · 10<sup>−2</sup> = 0,5 · 10<sup>−2</sup>. Como 0,5 &lt; 1, deslocamos 1 casa: 5 · 10<sup>−3</sup>.',
        visual: { a: 5, n: -3, ctx: '0,5·10⁻² = 5·10⁻³' }
      }
    ]
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
    return fix.replace('.', ',');
  }

  function paraSobrescrito(num) {
    var mapa = {
      '-': '⁻',
      '0': '⁰',
      '1': '¹',
      '2': '²',
      '3': '³',
      '4': '⁴',
      '5': '⁵',
      '6': '⁶',
      '7': '⁷',
      '8': '⁸',
      '9': '⁹'
    };
    return String(num).split('').map(function (ch) {
      return mapa[ch] || ch;
    }).join('');
  }

  function agruparMilhares(digitos) {
    return digitos.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /* Converte a * 10^n para forma decimal exata em PT-BR usando aritmética de dígitos */
  function expandirDecimal(a, n) {
    var fix = Number(a).toFixed(4).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
    var partes = fix.split('.');
    var inteiro = partes[0];
    var frac = partes[1] || '';
    var digitos = inteiro + frac;
    var posPonto = inteiro.length + n;

    if (posPonto >= digitos.length) {
      var zerosDir = posPonto - digitos.length;
      var fullInt = digitos + (zerosDir > 0 ? new Array(zerosDir + 1).join('0') : '');
      fullInt = fullInt.replace(/^0+(?=\d)/, '');
      return agruparMilhares(fullInt);
    }

    if (posPonto <= 0) {
      var zerosEsq = -posPonto;
      var fracTotal = (zerosEsq > 0 ? new Array(zerosEsq + 1).join('0') : '') + digitos;
      fracTotal = fracTotal.replace(/0+$/, '');
      if (!fracTotal) return '0';
      return '0,' + fracTotal;
    }

    var pInt = digitos.slice(0, posPonto).replace(/^0+(?=\d)/, '') || '0';
    var pFrac = digitos.slice(posPonto).replace(/0+$/, '');
    if (!pFrac) return agruparMilhares(pInt);
    return agruparMilhares(pInt) + ',' + pFrac;
  }

  function desenharMalhaEscala() {
    var gMalha = byId('svg-not-malha');
    var gTicks = byId('svg-not-ticks');
    if (!gMalha || !gTicks) return;

    var xMin = 36;
    var xMax = 424;
    var yTop = 64;
    var yBot = 192;
    var span = xMax - xMin;

    function expParaX(e) {
      return xMin + ((e + 12) / 24) * span;
    }

    var htmlMalha = '';
    // Linhas horizontais da malha fina
    for (var y = yTop; y <= yBot; y += 22) {
      htmlMalha += '<line x1="' + xMin + '" y1="' + y + '" x2="' + xMax + '" y2="' + y + '" stroke="#f1f5f9" stroke-width="1"></line>';
    }
    // Linhas verticais (a cada unidade de expoente de -12 a +12)
    for (var e = -12; e <= 12; e += 1) {
      var x = expParaX(e);
      var principal = (e % 3 === 0);
      htmlMalha += '<line x1="' + x.toFixed(1) + '" y1="' + yTop + '" x2="' + x.toFixed(1) + '" y2="' + yBot + '" stroke="' + (principal ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (principal ? '1.1' : '0.8') + '"></line>';
    }
    gMalha.innerHTML = htmlMalha;

    var htmlTicks = '';
    for (var t = -12; t <= 12; t += 1) {
      var xt = expParaX(t);
      var isPrin = (t % 3 === 0);
      var hTick = isPrin ? 7 : 3.5;
      htmlTicks += '<line x1="' + xt.toFixed(1) + '" y1="' + (150 - hTick) + '" x2="' + xt.toFixed(1) + '" y2="' + (150 + hTick) + '" stroke="' + (t === 0 ? '#0f172a' : (isPrin ? '#334155' : '#94a3b8')) + '" stroke-width="' + (t === 0 ? '2.4' : (isPrin ? '1.6' : '1')) + '"></line>';
      if (isPrin) {
        htmlTicks += '<text x="' + xt.toFixed(1) + '" y="173" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.2" font-weight="' + (t === 0 ? '800' : '700') + '" fill="' + (t === 0 ? '#0f172a' : '#475569') + '">10' + paraSobrescrito(t) + '</text>';
      }
    }
    gTicks.innerHTML = htmlTicks;
  }

  function atualizarLabNotacao() {
    var a = mantissaAtual;
    var n = expoenteAtual;
    var marc = byId('svg-not-marcador');

    var elValA = byId('val-not-a');
    var elValN = byId('val-not-n');
    if (elValA) elValA.textContent = fmtBr(a, 2);
    if (elValN) elValN.textContent = (n < 0 ? '−' + Math.abs(n) : String(n));

    if (ehZeroAtual) {
      if (byId('not-forma-cientifica')) byId('not-forma-cientifica').innerHTML = '<span>0</span>';
      if (byId('not-contexto')) byId('not-contexto').textContent = contextoAtual ? ('Referência: ' + contextoAtual) : 'Valor nulo';
      if (byId('not-forma-decimal')) byId('not-forma-decimal').innerHTML = '<strong>Forma decimal:</strong> 0';
      if (byId('not-deslocamento')) byId('not-deslocamento').innerHTML = '<strong>Observação:</strong> O número 0 não possui escrita em notação científica (1 ≤ a &lt; 10).';
      if (byId('not-condicao')) byId('not-condicao').textContent = 'Escala logarítmica indisponível para 0 (log₁₀(0) não existe).';
      if (byId('svg-not-regra-1')) byId('svg-not-regra-1').textContent = 'Resultado nulo (0): as duas parcelas se cancelaram.';
      if (byId('svg-not-regra-2')) byId('svg-not-regra-2').textContent = 'O zero não pode ser escrito na forma a · 10ⁿ com 1 ≤ a < 10.';
      if (byId('svg-not-regra-3')) byId('svg-not-regra-3').textContent = 'Altere um dos valores para visualizar o resultado na escala.';
      if (marc) marc.style.display = 'none';
      return;
    }
    if (marc) marc.style.display = 'block';

    var aStr = fmtBr(a, 3);
    var nStr = (n < 0 ? '−' + Math.abs(n) : String(n));
    var decimalExp = sinalAtual + expandirDecimal(a, n);

    var elCient = byId('not-forma-cientifica');
    if (elCient) {
      elCient.innerHTML = '<span>' + sinalAtual + aStr + ' · 10<sup>' + nStr + '</sup></span>';
    }

    var elCtx = byId('not-contexto');
    if (elCtx) {
      elCtx.textContent = contextoAtual ? ('Referência: ' + contextoAtual) : 'Exploração livre';
    }

    var elDec = byId('not-forma-decimal');
    if (elDec) {
      elDec.innerHTML = '<strong>Forma decimal:</strong> ' + decimalExp;
    }

    var elDesl = byId('not-deslocamento');
    var textoDesl1 = '';
    var textoDesl2 = '';
    var textoDesl3 = '';
    if (n > 0) {
      textoDesl1 = 'Número grande (|x| ≥ 10): expoente positivo (+' + n + ').';
      textoDesl2 = 'Decimal → científica: vírgula anda ' + n + (n === 1 ? ' casa' : ' casas') + ' para a esquerda.';
      textoDesl3 = 'Científica → decimal: × 10' + paraSobrescrito(n) + ' (vírgula ' + n + (n === 1 ? ' casa' : ' casas') + ' à direita).';
    } else if (n < 0) {
      var absN = Math.abs(n);
      textoDesl1 = 'Número pequeno (0 < |x| < 1): expoente negativo (−' + absN + ').';
      textoDesl2 = 'Decimal → científica: vírgula anda ' + absN + (absN === 1 ? ' casa' : ' casas') + ' para a direita.';
      textoDesl3 = 'Científica → decimal: ÷ 10' + paraSobrescrito(absN) + ' (vírgula ' + absN + (absN === 1 ? ' casa' : ' casas') + ' à esquerda).';
    } else {
      textoDesl1 = 'Expoente nulo (n = 0): 10⁰ = 1.';
      textoDesl2 = 'A vírgula não se desloca: 1 ≤ |a| < 10.';
      textoDesl3 = 'Forma científica e forma decimal coincidem (' + sinalAtual + aStr + ').';
    }

    if (elDesl) {
      elDesl.innerHTML = '<strong>Deslocamento da vírgula:</strong> ' + textoDesl2;
    }

    var elCond = byId('not-condicao');
    if (elCond) {
      elCond.textContent = 'Condição satisfeita: 1 ≤ ' + aStr + ' < 10 e n = ' + nStr + ' ∈ ℤ.';
    }

    // Atualizar painel SVG da regra
    var r1 = byId('svg-not-regra-1');
    var r2 = byId('svg-not-regra-2');
    var r3 = byId('svg-not-regra-3');
    if (r1) r1.textContent = textoDesl1;
    if (r2) r2.textContent = textoDesl2;
    if (r3) r3.textContent = textoDesl3;

    // Atualizar marcador na escala log10 (janela -12 a +12)
    var logVal = Math.log10(a) + n;
    var foraEsq = logVal < -12;
    var foraDir = logVal > 12;
    var logClamp = Math.max(-12, Math.min(12, logVal));
    var xMin = 36;
    var xMax = 424;
    var px = xMin + ((logClamp + 12) / 24) * (xMax - xMin);

    var haste = byId('svg-not-haste');
    var ponto = byId('svg-not-ponto');
    var pill = byId('svg-not-pill');
    var pillTxt = byId('svg-not-pill-txt');

    var cor = n > 0 ? '#2563eb' : (n < 0 ? '#7c3aed' : '#16a34a');
    var pillFill = n > 0 ? '#eff6ff' : (n < 0 ? '#f5f3ff' : '#ecfdf5');
    var pillStroke = n > 0 ? '#93c5fd' : (n < 0 ? '#c4b5fd' : '#86efac');

    if (haste) {
      haste.setAttribute('x1', px.toFixed(1));
      haste.setAttribute('x2', px.toFixed(1));
      haste.setAttribute('stroke', cor);
    }
    if (ponto) {
      ponto.setAttribute('cx', px.toFixed(1));
      ponto.setAttribute('fill', cor);
    }

    var pillW = (foraEsq || foraDir) ? 186 : 152;
    var pillX = Math.max(24, Math.min(436 - pillW, px - pillW / 2));
    if (pill) {
      pill.setAttribute('x', pillX.toFixed(1));
      pill.setAttribute('width', pillW);
      pill.setAttribute('fill', pillFill);
      pill.setAttribute('stroke', pillStroke);
    }
    if (pillTxt) {
      pillTxt.setAttribute('x', (pillX + pillW / 2).toFixed(1));
      pillTxt.setAttribute('fill', cor);
      var rotulo = sinalAtual + aStr + ' · 10' + paraSobrescrito(n);
      if (foraEsq) rotulo = '← ' + rotulo + ' (< 10⁻¹²)';
      if (foraDir) rotulo = rotulo + ' (> 10¹²) →';
      pillTxt.textContent = rotulo;
    }
  }

  function converterEntradaDecimal() {
    var inp = byId('inp-not-decimal');
    var elErro = byId('msg-not-erro');
    if (!inp) return;

    var bruto = inp.value.trim().replace(/\s+/g, '').replace(',', '.');
    if (!bruto) {
      if (elErro) {
        elErro.textContent = 'Digite um número decimal positivo (ex.: 430000 ou 0,000045).';
        elErro.style.display = 'block';
      }
      return;
    }

    var num = Number(bruto);
    if (!isFinite(num) || num <= 0) {
      if (elErro) {
        elErro.textContent = 'Informe um número real estritamente positivo.';
        elErro.style.display = 'block';
      }
      return;
    }

    if (elErro) elErro.style.display = 'none';

    var exp = Math.floor(Math.log10(num));
    var mant = num / Math.pow(10, exp);
    // Correção de borda por arredondamento binário (ex.: 9.999999999999998 ou 10)
    if (mant >= 10) {
      mant = mant / 10;
      exp += 1;
    } else if (mant < 1) {
      mant = mant * 10;
      exp -= 1;
    }

    mantissaAtual = Math.round(mant * 1000) / 1000;
    if (mantissaAtual >= 10) {
      mantissaAtual = mantissaAtual / 10;
      exp += 1;
    }
    expoenteAtual = exp;
    sinalAtual = '';
    ehZeroAtual = false;
    contextoAtual = 'Conversão digitada pelo aluno';

    var rngA = byId('rng-not-a');
    var rngN = byId('rng-not-n');
    if (rngA) rngA.value = Math.min(9.99, Math.max(1, mantissaAtual)).toFixed(2);
    if (rngN) rngN.value = Math.max(-12, Math.min(12, expoenteAtual));

    atualizarLabNotacao();
  }

  function calcularOperacao() {
    var a1 = parseFloat(byId('rng-op-a1').value);
    var n1 = parseInt(byId('rng-op-n1').value, 10);
    var a2 = parseFloat(byId('rng-op-a2').value);
    var n2 = parseInt(byId('rng-op-n2').value, 10);

    byId('val-op-a1').textContent = fmtBr(a1, 1);
    byId('val-op-n1').textContent = (n1 < 0 ? '−' + Math.abs(n1) : String(n1));
    byId('val-op-a2').textContent = fmtBr(a2, 1);
    byId('val-op-n2').textContent = (n2 < 0 ? '−' + Math.abs(n2) : String(n2));

    var s1 = fmtBr(a1, 1) + ' · 10<sup>' + (n1 < 0 ? '−' + Math.abs(n1) : n1) + '</sup>';
    var s2 = fmtBr(a2, 1) + ' · 10<sup>' + (n2 < 0 ? '−' + Math.abs(n2) : n2) + '</sup>';
    var brutoA = 0, brutoN = 0, passos = '';

    if (opNot === 'mul') {
      brutoA = a1 * a2;
      brutoN = n1 + n2;
      passos = '<strong>1) Expressão:</strong> (' + s1 + ') × (' + s2 + ')<br/>' +
        '<strong>2) Multiplica mantissas e soma expoentes:</strong> (' + fmtBr(a1, 1) + ' · ' + fmtBr(a2, 1) + ') · 10<sup>' + n1 + ' + (' + n2 + ')</sup> = <strong>' + fmtBr(brutoA, 2) + ' · 10<sup>' + brutoN + '</sup></strong>';
    } else if (opNot === 'div') {
      brutoA = a1 / a2;
      brutoN = n1 - n2;
      passos = '<strong>1) Expressão:</strong> (' + s1 + ') ÷ (' + s2 + ')<br/>' +
        '<strong>2) Divide mantissas e subtrai expoentes:</strong> (' + fmtBr(a1, 1) + ' ÷ ' + fmtBr(a2, 1) + ') · 10<sup>' + n1 + ' − (' + n2 + ')</sup> = <strong>' + fmtBr(brutoA, 3) + ' · 10<sup>' + brutoN + '</sup></strong>';
    } else {
      var nMax = Math.max(n1, n2);
      var m1 = a1 * Math.pow(10, n1 - nMax);
      var m2 = a2 * Math.pow(10, n2 - nMax);
      brutoA = (opNot === 'add') ? (m1 + m2) : (m1 - m2);
      brutoN = nMax;
      var simb = (opNot === 'add') ? '+' : '−';
      passos = '<strong>1) Igualar ao maior expoente (10<sup>' + nMax + '</sup>):</strong> (' + fmtBr(m1, 3) + ' ' + simb + ' ' + fmtBr(m2, 3) + ') · 10<sup>' + nMax + '</sup><br/>' +
        '<strong>2) Resultado bruto:</strong> <strong>' + fmtBr(brutoA, 3) + ' · 10<sup>' + brutoN + '</sup></strong>';
    }

    // Normalizar para 1 <= a < 10
    if (Math.abs(brutoA) < 1e-12) {
      byId('not-op-passos').innerHTML = passos + '<br/><strong style="color:var(--green);">Resultado exato: 0</strong>';
      ehZeroAtual = true;
      sinalAtual = '';
      contextoAtual = 'Resultado igual a zero';
      atualizarLabNotacao();
      return;
    }

    var sinal = brutoA < 0 ? '−' : '';
    var absA = Math.abs(brutoA);
    var shift = Math.floor(Math.log10(absA));
    var normA = absA / Math.pow(10, shift);
    var normN = brutoN + shift;
    if (normA >= 10) { normA /= 10; normN += 1; }
    if (normA < 1) { normA *= 10; normN -= 1; }
    normA = Math.round(normA * 1000) / 1000;
    if (normA >= 10) { normA /= 10; normN += 1; }

    var ajusteTxt = (normN !== brutoN)
      ? ('<br/><strong style="color:var(--green);">3) Ajuste da mantissa (1 ≤ a &lt; 10):</strong> ' + sinal + fmtBr(normA, 3) + ' · 10<sup>' + (normN < 0 ? '−' + Math.abs(normN) : normN) + '</sup>')
      : ('<br/><strong style="color:var(--green);">3) Já está na forma padrão:</strong> ' + sinal + fmtBr(normA, 3) + ' · 10<sup>' + (normN < 0 ? '−' + Math.abs(normN) : normN) + '</sup>');

    byId('not-op-passos').innerHTML = passos + ajusteTxt;

    mantissaAtual = normA;
    expoenteAtual = normN;
    sinalAtual = sinal;
    ehZeroAtual = false;
    contextoAtual = 'Resultado da operação (' + (sinal ? 'valor negativo — módulo na escala' : 'forma padrão') + ')';
    atualizarLabNotacao();
  }

  function iniciarLabNotacao() {
    var rngA = byId('rng-not-a');
    var rngN = byId('rng-not-n');
    if (!rngA || !rngN) return;

    desenharMalhaEscala();

    document.querySelectorAll('.btn-not-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoNot = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-not-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('painel-not-explorar').style.display = (modoNot === 'explorar') ? 'block' : 'none';
        byId('painel-not-operacoes').style.display = (modoNot === 'operacoes') ? 'block' : 'none';
        var painelDes = byId('painel-not-desafio');
        var teleCard = byId('not-telemetria-card');
        if (painelDes) painelDes.style.display = (modoNot === 'desafio') ? 'block' : 'none';
        if (teleCard) teleCard.style.display = (modoNot === 'desafio') ? 'none' : 'flex';

        if (modoNot === 'operacoes') {
          calcularOperacao();
        } else if (modoNot === 'desafio') {
          if (!desafioNotInstancia && window.CMAT_DESAFIO) {
            desafioNotInstancia = window.CMAT_DESAFIO.montar({
              idAtividade: 'lab-notacao',
              titulo: 'Desafio de Notação Científica',
              tituloTop5: 'Notação Científica',
              containerId: 'not-desafio-box',
              top5ContainerId: 'not-top5-box',
              tema: 'claro',
              banco: BANCO_NOTACAO,
              onQuestao: function (q) {
                if (q && q.visual) {
                  mantissaAtual = q.visual.a;
                  expoenteAtual = q.visual.n;
                  sinalAtual = '';
                  ehZeroAtual = false;
                  contextoAtual = q.visual.ctx || 'Referência da questão';
                  atualizarLabNotacao();
                }
              }
            });
          } else if (window.CMAT_PERFIL) {
            window.CMAT_PERFIL.renderizarTop5('not-top5-box', 'lab-notacao', {
              titulo: 'Notação Científica',
              tema: 'claro'
            });
          }
        } else {
          mantissaAtual = parseFloat(rngA.value);
          expoenteAtual = parseInt(rngN.value, 10);
          sinalAtual = '';
          ehZeroAtual = false;
          contextoAtual = '';
          atualizarLabNotacao();
        }
      });
    });

    document.querySelectorAll('.btn-not-op').forEach(function (btn) {
      btn.addEventListener('click', function () {
        opNot = btn.getAttribute('data-op');
        document.querySelectorAll('.btn-not-op').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        calcularOperacao();
      });
    });

    ['rng-op-a1', 'rng-op-n1', 'rng-op-a2', 'rng-op-n2'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', calcularOperacao);
    });

    rngA.addEventListener('input', function () {
      mantissaAtual = parseFloat(rngA.value);
      sinalAtual = '';
      ehZeroAtual = false;
      contextoAtual = '';
      atualizarLabNotacao();
    });

    rngN.addEventListener('input', function () {
      expoenteAtual = parseInt(rngN.value, 10);
      sinalAtual = '';
      ehZeroAtual = false;
      contextoAtual = '';
      atualizarLabNotacao();
    });

    document.querySelectorAll('.btn-atalho-notacao').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var a = parseFloat(btn.getAttribute('data-a'));
        var n = parseInt(btn.getAttribute('data-n'), 10);
        var nome = btn.getAttribute('data-nome') || '';
        if (isFinite(a) && isFinite(n)) {
          mantissaAtual = a;
          expoenteAtual = n;
          sinalAtual = '';
          ehZeroAtual = false;
          contextoAtual = nome;
          rngA.value = Math.min(9.99, Math.max(1, a)).toFixed(2);
          rngN.value = Math.max(-12, Math.min(12, n));
          var elErro = byId('msg-not-erro');
          if (elErro) elErro.style.display = 'none';
          atualizarLabNotacao();
        }
      });
    });

    var btnConv = byId('btn-converter-decimal');
    var inpDec = byId('inp-not-decimal');
    if (btnConv) btnConv.addEventListener('click', converterEntradaDecimal);
    if (inpDec) {
      inpDec.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          converterEntradaDecimal();
        }
      });
    }

    atualizarLabNotacao();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabNotacao);
})();
