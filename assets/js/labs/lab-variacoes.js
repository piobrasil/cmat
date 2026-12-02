/* =========================================================================
   CMAT — Laboratório Interativo: Variações e Gráficos
   Livro 1 • Grupo 1 • Módulos 11 a 18 (inclui Módulo 16 = Variação do cubo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modeloAtivo = 'cubo';
  var canvasResizeObs = null;
  var desafioMontado = false;

  function fr(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  var BANCO_VARIACOES = {
    nivel1: [
      {
        enunciado: 'Qual lei algébrica representa uma <strong>proporção direta</strong> cujo gráfico é uma semirreta passando pela origem (0, 0)?',
        opcoes: ['<span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span>', '<span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span> + <span class="m-var">b</span> (<span class="m-var">b</span> ≠ 0)', '<span class="m-var">y</span> = ' + fr('<span class="m-var">k</span>', '<span class="m-var">x</span>'), '<span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>2</sup>'],
        correta: 0,
        explicacao: 'Na proporção direta, y = k · x e o gráfico parte da origem (0, 0).'
      },
      {
        enunciado: 'Na lei <strong><span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>2</sup></strong> (variação do quadrado), o que acontece com <span class="m-var">y</span> quando <strong>dobramos <span class="m-var">x</span></strong>?',
        opcoes: ['Multiplica por 4', 'Multiplica por 2', 'Multiplica por 8', 'Cai pela metade'],
        correta: 0,
        explicacao: 'Como 2<sup>2</sup> = 4, dobrar x multiplica y por 4.'
      },
      {
        enunciado: 'Na lei <strong><span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>3</sup></strong> (variação do cubo), o que acontece com <span class="m-var">y</span> quando <strong>dobramos <span class="m-var">x</span></strong>?',
        opcoes: ['Multiplica por 8', 'Multiplica por 6', 'Multiplica por 4', 'Divide por 8'],
        correta: 0,
        explicacao: 'Como 2<sup>3</sup> = 8, dobrar x multiplica y por 8.'
      },
      {
        enunciado: 'Qual é o formato do gráfico de uma <strong>proporção inversa</strong> (<span class="m-var">y</span> = ' + fr('<span class="m-var">k</span>', '<span class="m-var">x</span>') + ', <span class="m-var">x</span> &gt; 0)?',
        opcoes: ['Ramo de hipérbole (não toca os eixos)', 'Semirreta passando pela origem', 'Parábola crescente', 'Reta horizontal'],
        correta: 0,
        explicacao: 'Na proporção inversa, x · y = k (constante) gera um ramo de hipérbole no 1º quadrante.'
      },
      {
        enunciado: 'Na <strong>proporção inversa</strong>, ao <strong>dobrar <span class="m-var">x</span></strong>, o valor de <span class="m-var">y</span>:',
        opcoes: ['Cai pela metade (divide por 2)', 'Dobra', 'Divide por 4', 'Permanece igual'],
        correta: 0,
        explicacao: 'Como x · y = k, dobrar x exige dividir y por 2.'
      },
      {
        enunciado: 'Na <strong>variação linear</strong> <span class="m-var">y</span> = 3<span class="m-var">x</span> + 5, qual é o ponto em que a reta corta o eixo vertical (<span class="m-var">x</span> = 0)?',
        opcoes: ['(0 ; 5)', '(0 ; 3)', '(5 ; 0)', '(0 ; 0)'],
        correta: 0,
        explicacao: 'Substituindo x = 0: y = 3(0) + 5 = 5 ⇒ ponto (0 ; 5).'
      },
      {
        enunciado: 'Na variação com o <strong>inverso do quadrado</strong> (<span class="m-var">y</span> = ' + fr('<span class="m-var">k</span>', '<span class="m-var">x</span><sup>2</sup>') + '), ao dobrar <span class="m-var">x</span>, o valor de <span class="m-var">y</span>:',
        opcoes: ['É dividido por 4 (cai para um quarto)', 'Cai pela metade', 'Multiplica por 4', 'É dividido por 8'],
        correta: 0,
        explicacao: 'Como 2<sup>2</sup> = 4 está no denominador, y é dividido por 4.'
      },
      {
        enunciado: 'Se <strong><span class="m-var">y</span> = 2 · <span class="m-var">x</span><sup>2</sup></strong>, qual é o valor de <span class="m-var">y</span> quando <strong><span class="m-var">x</span> = 3</strong>?',
        opcoes: ['18', '12', '36', '9'],
        correta: 0,
        explicacao: 'y = 2 · 3<sup>2</sup> = 2 · 9 = 18.'
      },
      {
        enunciado: 'Se <strong><span class="m-var">y</span> = ' + fr('24', '<span class="m-var">x</span>') + '</strong>, qual é o valor de <span class="m-var">y</span> quando <strong><span class="m-var">x</span> = 6</strong>?',
        opcoes: ['4', '6', '144', '3'],
        correta: 0,
        explicacao: 'y = 24 ÷ 6 = 4.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Na variação linear <strong><span class="m-var">y</span> = 2<span class="m-var">x</span> + 4</strong>, ao dobrar <span class="m-var">x</span> de 2 para 4, o valor de <span class="m-var">y</span> passa de 8 para 12. Por que <span class="m-var">y</span> não dobrou?',
        opcoes: ['Porque há o termo inicial fixo b = 4 ≠ 0', 'Porque k = 2 é pequeno', 'Porque é uma proporção inversa', 'Porque o gráfico é uma parábola'],
        correta: 0,
        explicacao: 'Apenas a parcela k·x dobra; o termo fixo b = 4 permanece constante, então y não dobra.'
      },
      {
        enunciado: 'Um reservatório cúbico de aresta <strong>2 m</strong> comporta <strong>8 000 L</strong>. Se a aresta dobrar para <strong>4 m</strong>, qual será a nova capacidade?',
        opcoes: ['64 000 L', '16 000 L', '32 000 L', '24 000 L'],
        correta: 0,
        explicacao: 'O volume varia com o cubo da aresta: dobrar a aresta multiplica o volume por 2<sup>3</sup> = 8 ⇒ 8 000 × 8 = 64 000 L.'
      },
      {
        enunciado: 'A intensidade luminosa varia com o <strong>inverso do quadrado</strong> da distância. Se a <strong>1 m</strong> vale <strong>36 unidades</strong>, quanto vale a <strong>3 m</strong>?',
        opcoes: ['4 unidades', '12 unidades', '9 unidades', '6 unidades'],
        correta: 0,
        explicacao: 'Triplicando a distância, divide-se por 3<sup>2</sup> = 9: 36 ÷ 9 = 4 unidades.'
      },
      {
        enunciado: 'Em uma tabela de <strong>proporção inversa</strong>, quando <span class="m-var">x</span> = 3 temos <span class="m-var">y</span> = 12. Qual é o valor de <span class="m-var">y</span> quando <span class="m-var">x</span> = 9?',
        opcoes: ['4', '36', '6', '3'],
        correta: 0,
        explicacao: 'Constante k = x · y = 3 · 12 = 36. Para x = 9: y = 36 ÷ 9 = 4.'
      },
      {
        enunciado: 'Uma corrida de táxi cobra <strong>R$ 6,00 fixos</strong> mais <strong>R$ 3,50 por km</strong>. Essa relação corresponde a qual modelo?',
        opcoes: ['Variação linear (y = 3,5x + 6)', 'Proporção direta (y = 9,5x)', 'Proporção inversa (y = 6/x)', 'Variação do quadrado'],
        correta: 0,
        explicacao: 'Há taxa fixa b = 6 (não passa pela origem) e taxa constante k = 3,5 por km: variação linear.'
      },
      {
        enunciado: 'A área de um círculo varia com o <strong>quadrado do raio</strong> (<span class="m-var">A</span> = π · <span class="m-var">r</span><sup>2</sup>). Se o raio for <strong>triplicado</strong>, a área fica multiplicada por:',
        opcoes: ['9', '3', '6', '27'],
        correta: 0,
        explicacao: '3<sup>2</sup> = 9.'
      },
      {
        enunciado: 'Para a lei <strong><span class="m-var">y</span> = 0,5 · <span class="m-var">x</span><sup>3</sup></strong>, qual é o valor de <span class="m-var">y</span> quando <span class="m-var">x</span> = 4?',
        opcoes: ['32', '64', '16', '8'],
        correta: 0,
        explicacao: 'y = 0,5 · 4<sup>3</sup> = 0,5 · 64 = 32.'
      },
      {
        enunciado: 'Qual tabela representa uma <strong>proporção direta</strong>?',
        opcoes: ['(1; 4), (2; 8), (3; 12)', '(1; 5), (2; 7), (3; 9)', '(1; 12), (2; 6), (3; 4)', '(1; 2), (2; 8), (3; 18)'],
        correta: 0,
        explicacao: 'Em (1;4), (2;8), (3;12), a razão y/x é sempre constante igual a 4.'
      },
      {
        enunciado: 'Se <strong><span class="m-var">y</span> = ' + fr('48', '<span class="m-var">x</span><sup>2</sup>') + '</strong>, qual é o valor de <span class="m-var">y</span> quando <span class="m-var">x</span> = 4?',
        opcoes: ['3', '12', '6', '4'],
        correta: 0,
        explicacao: 'y = 48 ÷ 4<sup>2</sup> = 48 ÷ 16 = 3.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Uma tabela mostra os pares <strong>(1 ; 3)</strong>, <strong>(2 ; 12)</strong> e <strong>(3 ; 27)</strong>. Qual lei descreve essa variação?',
        opcoes: ['<span class="m-var">y</span> = 3 · <span class="m-var">x</span><sup>2</sup>', '<span class="m-var">y</span> = 3 · <span class="m-var">x</span><sup>3</sup>', '<span class="m-var">y</span> = 3 · <span class="m-var">x</span>', '<span class="m-var">y</span> = 6 · <span class="m-var">x</span> − 3'],
        correta: 0,
        explicacao: 'Testando y = 3x<sup>2</sup>: 3(1) = 3, 3(4) = 12, 3(9) = 27.'
      },
      {
        enunciado: 'Uma esfera de raio <strong>2 cm</strong> tem massa de <strong>40 g</strong>. Outra esfera do mesmo material com raio <strong>6 cm</strong> (triplo) terá qual massa?',
        opcoes: ['1 080 g', '360 g', '120 g', '320 g'],
        correta: 0,
        explicacao: 'A massa é proporcional ao volume (cubo do raio): 3<sup>3</sup> = 27 ⇒ 40 × 27 = 1 080 g.'
      },
      {
        enunciado: 'A intensidade de um sinal varia com o inverso do quadrado da distância. Se a <strong>2 m</strong> ela vale <strong>25 W/m<sup>2</sup></strong>, quanto vale a <strong>5 m</strong>?',
        opcoes: ['4 W/m<sup>2</sup>', '10 W/m<sup>2</sup>', '5 W/m<sup>2</sup>', '2 W/m<sup>2</sup>'],
        correta: 0,
        explicacao: 'k = y · x<sup>2</sup> = 25 · 4 = 100. A 5 m: y = 100 ÷ 25 = 4 W/m<sup>2</sup>.'
      },
      {
        enunciado: 'Na tabela <strong>(2 ; 16)</strong>, <strong>(3 ; 54)</strong>, <strong>(4 ; 128)</strong>, qual é o valor da constante <span class="m-var">k</span> em <span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>3</sup>?',
        opcoes: ['<span class="m-var">k</span> = 2', '<span class="m-var">k</span> = 4', '<span class="m-var">k</span> = 8', '<span class="m-var">k</span> = 3'],
        correta: 0,
        explicacao: 'Para x = 2: 16 = k · 2<sup>3</sup> = 8k ⇒ k = 2 (confere: 2·27 = 54 e 2·64 = 128).'
      },
      {
        enunciado: 'Na lei <strong><span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>2</sup></strong>, se o valor de <span class="m-var">x</span> for reduzido à <strong>metade</strong>, o valor de <span class="m-var">y</span>:',
        opcoes: ['Cai para um quarto (divide por 4)', 'Cai pela metade', 'Multiplica por 4', 'Cai para um oitavo'],
        correta: 0,
        explicacao: '(x/2)<sup>2</sup> = x<sup>2</sup> / 4 ⇒ y cai para 1/4 do valor original.'
      },
      {
        enunciado: 'Um gráfico no 1º quadrante passa por <strong>(2 ; 10)</strong> e <strong>(4 ; 16)</strong> em linha reta. Qual é a lei dessa variação linear?',
        opcoes: ['<span class="m-var">y</span> = 3<span class="m-var">x</span> + 4', '<span class="m-var">y</span> = 4<span class="m-var">x</span> + 2', '<span class="m-var">y</span> = 5<span class="m-var">x</span>', '<span class="m-var">y</span> = 2<span class="m-var">x</span> + 6'],
        correta: 0,
        explicacao: 'Taxa k = (16 − 10) ÷ (4 − 2) = 3. Com (2;10): 10 = 3(2) + b ⇒ b = 4. Lei: y = 3x + 4.'
      },
      {
        enunciado: 'Em <span class="m-var">y</span> = ' + fr('<span class="m-var">k</span>', '<span class="m-var">x</span><sup>2</sup>') + ', se <span class="m-var">x</span> for reduzido à <strong>metade</strong>, o valor de <span class="m-var">y</span>:',
        opcoes: ['É multiplicado por 4', 'Cai para um quarto', 'É multiplicado por 2', 'Cai pela metade'],
        correta: 0,
        explicacao: 'k / (x/2)<sup>2</sup> = 4 · (k / x<sup>2</sup>) ⇒ y fica 4 vezes maior.'
      },
      {
        enunciado: 'A distância de frenagem de um veículo varia com o <strong>quadrado da velocidade</strong>. Se a 40 km/h precisa de <strong>12 m</strong>, quanto precisará a <strong>80 km/h</strong>?',
        opcoes: ['48 m', '24 m', '36 m', '96 m'],
        correta: 0,
        explicacao: 'Dobrando a velocidade, a distância de frenagem multiplica por 2<sup>2</sup> = 4 ⇒ 12 × 4 = 48 m.'
      },
      {
        enunciado: 'Qual par de curvas <strong>NUNCA</strong> toca os eixos coordenados (<span class="m-var">x</span> &gt; 0, <span class="m-var">k</span> &gt; 0)?',
        opcoes: ['Proporção inversa e Inverso do quadrado', 'Proporção direta e Variação linear', 'Variação do quadrado e do cubo', 'Variação linear e Proporção inversa'],
        correta: 0,
        explicacao: 'Em y = k/x e y = k/x<sup>2</sup>, x não pode ser zero e y nunca se anula para k &gt; 0.'
      }
    ]
  };

  var padroesModelo = {
    direta:   { k: 2,  b: 3, x0: 2 },
    linear:   { k: 2,  b: 3, x0: 2 },
    quadrado: { k: 2,  b: 3, x0: 2 },
    cubo:     { k: 1,  b: 3, x0: 2 },
    inversa:  { k: 8,  b: 3, x0: 2 },
    invquad:  { k: 12, b: 3, x0: 2 }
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

  function fmtCoord(n) {
    if (window.CMAT && window.CMAT.fmtCoord) return window.CMAT.fmtCoord(n);
    if (!isFinite(n)) return '—';
    if (Math.abs(n) >= 100) return fmtBr(n, 1);
    var rounded = Math.round(n * 100) / 100;
    var fracPart = Math.abs(rounded - Math.trunc(rounded));
    if (fracPart < 0.001) return rounded.toFixed(1).replace('.', ',');
    return Number(rounded).toFixed(2).replace(/0$/, '').replace('.', ',');
  }

  function calcularF(modelo, k, b, x) {
    if (modelo === 'direta') return k * x;
    if (modelo === 'linear') return k * x + b;
    if (modelo === 'quadrado') return k * x * x;
    if (modelo === 'cubo') return k * x * x * x;
    if (modelo === 'inversa') return k / x;
    return k / (x * x);
  }

  /* Escala automática limpa ("passos bonitos") para o eixo Y */
  function calcularEscalaY(alvoBruto) {
    var alvo = Math.max(4, alvoBruto);
    var passos = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500];
    var passoEscolhido = 500;
    for (var i = 0; i < passos.length; i++) {
      var p = passos[i];
      var qtd = Math.ceil(alvo / p);
      if (qtd >= 4 && qtd <= 7) {
        passoEscolhido = p;
        break;
      }
      if (qtd < 4) {
        passoEscolhido = p;
        break;
      }
    }
    var maxY = Math.ceil(alvo / passoEscolhido) * passoEscolhido;
    if (maxY < passoEscolhido * 4) maxY = passoEscolhido * 4;
    return { maxY: maxY, stepY: passoEscolhido };
  }

  function desenharFormulaCanvas(ctx, xCenter, yTop, modelo, kStr, bStr) {
    ctx.save();
    var boxW = 204;
    var boxH = 36;
    var bx = xCenter - boxW / 2;
    var by = yTop;

    ctx.fillStyle = '#eff6ff';
    ctx.strokeStyle = '#bfdbfe';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.rect(bx, by, boxW, boxH);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    var baseY = by + boxH / 2 + 1;
    var fontBase = 'italic 700 15.5px Georgia, "Times New Roman", serif';
    var fontNorm = '700 15px Georgia, "Times New Roman", serif';
    var fontSup = '700 10.5px Georgia, "Times New Roman", serif';

    if (modelo === 'direta') {
      ctx.font = fontBase;
      ctx.textAlign = 'center';
      ctx.fillText('y = ' + kStr + ' · x', xCenter, baseY);
    } else if (modelo === 'linear') {
      ctx.font = fontBase;
      ctx.textAlign = 'center';
      ctx.fillText('y = ' + kStr + ' · x + ' + bStr, xCenter, baseY);
    } else if (modelo === 'quadrado' || modelo === 'cubo') {
      var exp = (modelo === 'quadrado') ? '2' : '3';
      var pre = 'y = ' + kStr + ' · x';
      ctx.font = fontBase;
      var wPre = ctx.measureText(pre).width;
      ctx.font = fontSup;
      var wExp = ctx.measureText(exp).width;
      var startX = xCenter - (wPre + wExp) / 2;
      ctx.font = fontBase;
      ctx.fillText(pre, startX, baseY);
      ctx.font = fontSup;
      ctx.fillText(exp, startX + wPre + 1.5, baseY - 7);
    } else {
      var preInv = 'y = ';
      ctx.font = fontBase;
      var wPreInv = ctx.measureText(preInv).width;
      ctx.font = fontNorm;
      var wK = ctx.measureText(kStr).width;
      var fracW = Math.max(38, wK + 12);
      var halfBar = Math.max(15, wK / 2 + 4);
      var startXInv = xCenter - (wPreInv + fracW) / 2;
      ctx.font = fontBase;
      ctx.fillText(preInv, startXInv, baseY);

      var fx = startXInv + wPreInv + fracW / 2;
      ctx.font = fontNorm;
      ctx.textAlign = 'center';
      ctx.fillText(kStr, fx, baseY - 8);

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fx - halfBar, baseY);
      ctx.lineTo(fx + halfBar, baseY);
      ctx.stroke();

      if (modelo === 'inversa') {
        ctx.font = fontBase;
        ctx.fillText('x', fx, baseY + 8.5);
      } else {
        ctx.font = fontBase;
        ctx.textAlign = 'left';
        var wx = ctx.measureText('x').width;
        ctx.fillText('x', fx - 6.5, baseY + 9);
        ctx.font = fontSup;
        ctx.fillText('2', fx - 6.5 + wx + 1, baseY + 3.5);
      }
    }
    ctx.restore();
  }

  function textoConclusaoDobro(modelo, k, b) {
    if (modelo === 'direta') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, o valor de <span class="m-var">y</span> também <strong>dobra</strong> (multiplicado por <strong>2</strong>), característica da proporção direta.';
    }
    if (modelo === 'linear') {
      if (b === 0) {
        return '<strong>Conclusão:</strong> Com termo inicial <span class="m-inline"><span class="m-var">b</span> = 0</span>, a variação linear coincide com a proporção direta e dobrar <span class="m-var">x</span> dobra <span class="m-var">y</span>.';
      }
      return '<strong>Conclusão:</strong> Como há um valor inicial fixo (<span class="m-inline"><span class="m-var">b</span> = ' + fmtCoord(b) + ' &gt; 0</span>), dobrar <span class="m-var">x</span> <strong>NÃO dobra</strong> <span class="m-var">y</span> — apenas a parcela <span class="m-inline"><span class="m-var">k</span>·<span class="m-var">x</span></span> dobra, enquanto <span class="m-var">b</span> permanece constante.';
    }
    if (modelo === 'quadrado') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é multiplicado por <strong>4</strong> (<strong>2<sup>2</sup> = 4</strong>).';
    }
    if (modelo === 'cubo') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é multiplicado por <strong>8</strong> (<strong>2<sup>3</sup> = 8</strong>).';
    }
    if (modelo === 'inversa') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> cai pela <strong>metade</strong> (razão <strong>0,5</strong>, ou seja, dividido por <strong>2</strong>).';
    }
    return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é dividido por <strong>4</strong> (razão <strong>0,25</strong>, pois <strong>2<sup>2</sup> = 4</strong>).';
  }

  function resumoCurtoModelo(modelo) {
    var mapas = {
      direta: 'Mód. 11–12 • Reta passando pela origem (0, 0).',
      linear: 'Mód. 13–14 • Reta que cruza o eixo vertical em (0, b).',
      quadrado: 'Mód. 15 • Parábola crescente com vértice na origem.',
      cubo: 'Mód. 16 • Curva cúbica de crescimento acelerado.',
      inversa: 'Mód. 17 • Hipérbole no 1º quadrante (produto x·y = k).',
      invquad: 'Mód. 18 • Decaimento rápido proporcional a 1/x².'
    };
    return mapas[modelo] || '';
  }

  function desenharCanvasVariacoes() {
    var canvas = byId('canvas-variacoes');
    var rngK = byId('rng-k');
    var rngB = byId('rng-b');
    var rngX0 = byId('rng-x0');
    if (!canvas || !rngK || !rngB || !rngX0) return;

    var rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    var W = rect.width;
    var H = rect.height;

    var k = parseFloat(rngK.value);
    var b = parseFloat(rngB.value);
    var x0 = parseFloat(rngX0.value);

    var kStr = fmtCoord(k);
    var bStr = fmtCoord(b);
    var x0Str = fmtCoord(x0);

    var elK = byId('val-param-k');
    var elB = byId('val-param-b');
    var elX0 = byId('val-x0');
    if (elK) elK.textContent = kStr;
    if (elB) elB.textContent = bStr;
    if (elX0) elX0.textContent = x0Str;

    var y0 = calcularF(modeloAtivo, k, b, x0);
    var y2x0 = calcularF(modeloAtivo, k, b, 2 * x0);
    var razaoDobro = (y0 !== 0) ? (y2x0 / y0) : NaN;

    var telCoord = byId('tel-coord');
    var telRes = byId('tel-resumo-modelo');
    if (telCoord) telCoord.textContent = '(' + x0Str + ' ; ' + fmtCoord(y0) + ')';
    if (telRes) telRes.textContent = resumoCurtoModelo(modeloAtivo);

    var elMet = byId('tel-dobro-metricas');
    var elConc = byId('tel-dobro-conclusao');
    if (elMet) {
      elMet.innerHTML =
        '<span class="m-inline"><span class="m-var">x</span><sub>0</sub> = <strong>' + x0Str + '</strong> ⇒ <span class="m-var">y</span>(' + x0Str + ') = <strong style="color:var(--red);">' + fmtCoord(y0) + '</strong></span>' +
        '<span style="color:var(--border-strong);">|</span>' +
        '<span class="m-inline">2·<span class="m-var">x</span><sub>0</sub> = <strong>' + fmtCoord(2 * x0) + '</strong> ⇒ <span class="m-var">y</span>(' + fmtCoord(2 * x0) + ') = <strong style="color:var(--blue);">' + fmtCoord(y2x0) + '</strong></span>' +
        '<span style="color:var(--border-strong);">|</span>' +
        '<span class="m-expr"><span>Razão</span>' +
        '<span class="frac"><span class="num"><span class="m-var">y</span>(2·<span class="m-var">x</span><sub>0</sub>)</span><span class="den"><span class="m-var">y</span>(<span class="m-var">x</span><sub>0</sub>)</span></span>' +
        '<span>= <strong style="color:var(--blue);">' + fmtBr(razaoDobro, 2) + '</strong></span></span>';
    }
    if (elConc) {
      elConc.innerHTML = textoConclusaoDobro(modeloAtivo, k, b);
    }

    /* Escala dinâmica limpa para o eixo Y */
    var alvoY;
    if (modeloAtivo === 'inversa') {
      alvoY = Math.max(k * 2.1, y0 * 1.15);
    } else if (modeloAtivo === 'invquad') {
      alvoY = Math.max(k * 1.6, y0 * 1.15);
    } else {
      alvoY = Math.max(calcularF(modeloAtivo, k, b, 5), y0) * 1.1;
    }
    var escY = calcularEscalaY(alvoY);
    var maxX = 5.5;
    var maxY = escY.maxY;
    var stepY = escY.stepY;

    var padL = (maxY >= 1000) ? 58 : (maxY >= 100 ? 50 : 44);
    var padR = 28;
    var padT = 56;
    var padB = 42;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    function toX(x) { return padL + (x / maxX) * plotW; }
    function toY(y) { return H - padB - (y / maxY) * plotH; }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    /* 1. Malha quadriculada fina (#f1f5f9) — SEMPRE ATIVA */
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (var gx = 0.5; gx <= maxX; gx += 0.5) {
      var gpx = Math.round(toX(gx)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(gpx, padT);
      ctx.lineTo(gpx, H - padB);
      ctx.stroke();
    }
    var subStepY = stepY / 2;
    for (var gy = subStepY; gy <= maxY + 0.0001; gy += subStepY) {
      var gpy = Math.round(toY(gy)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, gpy);
      ctx.lineTo(W - padR, gpy);
      ctx.stroke();
    }

    /* 2. Malha principal (#e2e8f0) — SEMPRE ATIVA */
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (var mx = 1; mx <= 5; mx++) {
      var mpx = Math.round(toX(mx)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(mpx, padT);
      ctx.lineTo(mpx, H - padB);
      ctx.stroke();
    }
    for (var my = stepY; my <= maxY + 0.0001; my += stepY) {
      var mpy = Math.round(toY(my)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, mpy);
      ctx.lineTo(W - padR, mpy);
      ctx.stroke();
    }

    /* 3. Eixos X e Y com setas direcionais */
    ctx.strokeStyle = '#0f172a';
    ctx.fillStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, H - padB);
    ctx.lineTo(W - padR + 10, H - padB);
    ctx.moveTo(padL, H - padB);
    ctx.lineTo(padL, padT - 10);
    ctx.stroke();

    // Seta X
    ctx.beginPath();
    ctx.moveTo(W - padR + 15, H - padB);
    ctx.lineTo(W - padR + 6, H - padB - 4.5);
    ctx.lineTo(W - padR + 6, H - padB + 4.5);
    ctx.closePath();
    ctx.fill();

    // Seta Y
    ctx.beginPath();
    ctx.moveTo(padL, padT - 15);
    ctx.lineTo(padL - 4.5, padT - 6);
    ctx.lineTo(padL + 4.5, padT - 6);
    ctx.closePath();
    ctx.fill();

    /* 4. Ticks e rótulos numéricos nos dois eixos — SEMPRE ATIVOS */
    ctx.font = '700 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;

    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('0', padL - 7, H - padB + 6);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var tx = 1; tx <= 5; tx++) {
      var tpx = toX(tx);
      ctx.beginPath();
      ctx.moveTo(tpx, H - padB - 3.5);
      ctx.lineTo(tpx, H - padB + 4);
      ctx.stroke();
      ctx.fillText(String(tx), tpx, H - padB + 8);
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (var ty = stepY; ty <= maxY + 0.0001; ty += stepY) {
      var tpy = toY(ty);
      ctx.beginPath();
      ctx.moveTo(padL - 4, tpy);
      ctx.lineTo(padL + 3.5, tpy);
      ctx.stroke();
      ctx.fillText(fmtBr(ty, 0), padL - 8, tpy);
    }

    // Nomes dos eixos x e y
    ctx.font = 'italic 700 13px Georgia, serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('x', W - padR + 17, H - padB);
    ctx.textAlign = 'center';
    ctx.fillText('y', padL - 15, padT - 12);

    /* 5. Curva matemática precisa em azul (#2563eb, 2.8px) */
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    var iniciou = false;
    var xIni = (modeloAtivo === 'inversa' || modeloAtivo === 'invquad') ? 0.04 : 0;
    for (var cx = xIni; cx <= maxX; cx += 0.02) {
      var cy = calcularF(modeloAtivo, k, b, cx);
      if (isFinite(cy)) {
        var cpy = toY(cy);
        if (cpy < padT - 300) {
          iniciou = false;
          continue;
        }
        if (!iniciou) {
          ctx.moveTo(toX(cx), cpy);
          iniciou = true;
        } else {
          ctx.lineTo(toX(cx), cpy);
        }
      }
    }
    ctx.stroke();

    // Curva comparativa opcional (tracejada roxa)
    var selComp = byId('sel-var-comp');
    var modComp = selComp ? selComp.value : 'nenhuma';
    if (modComp && modComp !== 'nenhuma' && modComp !== modeloAtivo) {
      ctx.save();
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      var iniC = false;
      var xIniC = (modComp === 'inversa' || modComp === 'invquad') ? 0.04 : 0;
      for (var cx2 = xIniC; cx2 <= maxX; cx2 += 0.02) {
        var cy2 = calcularF(modComp, k, b, cx2);
        if (isFinite(cy2)) {
          var cpy2 = toY(cy2);
          if (cpy2 < padT - 300) { iniC = false; continue; }
          if (!iniC) { ctx.moveTo(toX(cx2), cpy2); iniC = true; }
          else { ctx.lineTo(toX(cx2), cpy2); }
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    /* 6. Tabela de Valores Sincronizada (x = 1, 2, 3, 4, 5) + pontos na curva */
    var xsInt = [1, 2, 3, 4, 5];
    var htmlX = '<th><span class="m-var">x</span></th>';
    var htmlY = '<th><span class="m-var">y</span></th>';

    xsInt.forEach(function (xi) {
      var yi = calcularF(modeloAtivo, k, b, xi);
      var coincide = (Math.abs(xi - x0) < 0.001);
      var cls = coincide ? ' class="col-destaque"' : '';
      htmlX += '<th' + cls + '>' + xi + '</th>';
      htmlY += '<td' + cls + ' style="font-family:var(--font-mono); font-weight:700; color:var(--blue);">' + fmtCoord(yi) + '</td>';

      if (yi >= 0 && yi <= maxY) {
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.arc(toX(xi), toY(yi), 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    });

    var tabX = byId('tab-var-x');
    var tabY = byId('tab-var-y');
    if (tabX) tabX.innerHTML = htmlX;
    if (tabY) tabY.innerHTML = htmlY;

    /* 7. Ponto de inspeção (x0, y0) em vermelho + projeções tracejadas SEMPRE ATIVAS */
    if (y0 >= 0 && y0 <= maxY) {
      var px0 = toX(x0);
      var py0 = toY(y0);

      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px0, H - padB);
      ctx.lineTo(px0, py0);
      ctx.lineTo(padL, py0);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(px0, py0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      var lbl = '(' + x0Str + ' ; ' + fmtCoord(y0) + ')';
      ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      var tw = ctx.measureText(lbl).width + 12;
      var lx = px0 + 10;
      if (lx + tw > W - padR) lx = px0 - tw - 10;
      var ly = py0 - 28;
      if (ly < padT + 2) ly = py0 + 10;

      ctx.fillStyle = '#fef2f2';
      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.rect(lx, ly, tw, 22);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, lx + 6, ly + 11);
    }

    /* 8. Etiqueta matemática no topo interno do gráfico */
    desenharFormulaCanvas(ctx, padL + plotW / 2, 10, modeloAtivo, kStr, bStr);

    /* 9. Marca d'água discreta obrigatória */
    ctx.save();
    ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(71, 85, 105, 0.65)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 12, H - 8);
    ctx.restore();
  }

  function selecionarModelo(modelo) {
    modeloAtivo = modelo;
    document.querySelectorAll('.model-btn').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-mod') === modelo);
    });

    var wrapB = byId('wrap-param-b');
    var rngK = byId('rng-k');
    var rngB = byId('rng-b');
    var rngX0 = byId('rng-x0');
    var cfg = padroesModelo[modelo] || padroesModelo.cubo;

    if (wrapB) wrapB.style.display = (modelo === 'linear') ? 'block' : 'none';
    if (rngK) rngK.value = String(cfg.k);
    if (rngB) rngB.value = String(cfg.b);
    if (rngX0) rngX0.value = String(cfg.x0);

    desenharCanvasVariacoes();
  }

  function iniciarLabVariacoes() {
    if (!byId('canvas-variacoes')) return;

    document.querySelectorAll('.btn-var-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-var-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-var-explorar');
        var pDes = byId('painel-var-desafio');
        if (pExp) pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'explorar') {
          setTimeout(desenharCanvasVariacoes, 30);
        } else if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'var-desafio-box',
            top5ContainerId: 'var-top5-box',
            idAtividade: 'lab-mod-11-18-variacoes',
            titulo: 'Desafio: Variações e Gráficos',
            tituloTop5: 'Desafio de Variações (Mód. 11–18)',
            banco: BANCO_VARIACOES,
            tema: 'claro'
          });
        }
      });
    });

    document.querySelectorAll('.model-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-mod');
        if (m) selecionarModelo(m);
      });
    });

    ['rng-k', 'rng-b', 'rng-x0'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', desenharCanvasVariacoes);
    });

    var selComp = byId('sel-var-comp');
    if (selComp) selComp.addEventListener('change', desenharCanvasVariacoes);

    var btnRedef = byId('btn-redefinir-var');
    if (btnRedef) {
      btnRedef.addEventListener('click', function () {
        selecionarModelo(modeloAtivo);
      });
    }

    var wrap = byId('canvas-wrap');
    if (wrap && typeof ResizeObserver !== 'undefined') {
      canvasResizeObs = new ResizeObserver(function () {
        desenharCanvasVariacoes();
      });
      canvasResizeObs.observe(wrap);
    }

    window.addEventListener('resize', desenharCanvasVariacoes);
    document.addEventListener('cmat:tabchange', function (ev) {
      if (ev.detail && ev.detail.aba === 'lab') {
        setTimeout(desenharCanvasVariacoes, 40);
      }
    });
    document.addEventListener('cmat:projetor', function () {
      setTimeout(desenharCanvasVariacoes, 120);
    });

    selecionarModelo(modeloAtivo);
  }

  document.addEventListener('DOMContentLoaded', iniciarLabVariacoes);

  window.CMAT_LAB_VARIACOES = {
    BANCO_VARIACOES: BANCO_VARIACOES
  };
})();
