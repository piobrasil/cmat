/* =========================================================================
   CMAT — Laboratório Interativo: Variações e Gráficos
   Livro 1 • Grupo 1 • Módulos 11 a 18 (inclui Módulo 16 = Variação do cubo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modeloAtivo = 'cubo';
  var quadrantesAtivo = 1;
  var escalaAtiva = 'proporcional';
  var ultimoK = 1;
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

  function normalizarZero(n) {
    return (Math.abs(n) < 1e-9) ? 0 : n;
  }

  function sinalMatematico(txt) {
    return String(txt).replace(/-/g, '−');
  }

  function fmtBr(n, casas) {
    if (!isFinite(n)) return '—';
    n = normalizarZero(n);
    if (window.CMAT && window.CMAT.fmtBr) return sinalMatematico(window.CMAT.fmtBr(n, casas));
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
    return sinalMatematico(fix.replace('.', ','));
  }

  function fmtCoord(n) {
    if (!isFinite(n)) return '—';
    n = normalizarZero(n);
    if (window.CMAT && window.CMAT.fmtCoord) return sinalMatematico(window.CMAT.fmtCoord(n));
    if (Math.abs(n) >= 100) return fmtBr(n, 1);
    var rounded = Math.round(n * 100) / 100;
    var fracPart = Math.abs(rounded - Math.trunc(rounded));
    if (fracPart < 0.001) return sinalMatematico(rounded.toFixed(1).replace('.', ','));
    return sinalMatematico(Number(rounded).toFixed(2).replace(/0$/, '').replace('.', ','));
  }

  function ehInversa(modelo) {
    return modelo === 'inversa' || modelo === 'invquad';
  }

  function calcularF(modelo, k, b, x) {
    if (ehInversa(modelo) && Math.abs(x) < 1e-9) return NaN;
    if (modelo === 'direta') return k * x;
    if (modelo === 'linear') return k * x + b;
    if (modelo === 'quadrado') return k * x * x;
    if (modelo === 'cubo') return k * x * x * x;
    if (modelo === 'inversa') return k / x;
    return k / (x * x);
  }

  /* Escala automática limpa ("passos bonitos") para o eixo Y */
  function calcularPassoLimpo(alvoBruto, minDiv, maxDiv) {
    var alvo = Math.max(4, alvoBruto);
    var passos = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
    var passoEscolhido = 1000;
    for (var i = 0; i < passos.length; i++) {
      var p = passos[i];
      var qtd = Math.ceil(alvo / p);
      if (qtd >= minDiv && qtd <= maxDiv) {
        passoEscolhido = p;
        break;
      }
      if (qtd < minDiv) {
        passoEscolhido = p;
        break;
      }
    }
    return passoEscolhido;
  }

  function calcularEscalaY(alvoBruto) {
    var alvo = Math.max(4, alvoBruto);
    var passoEscolhido = calcularPassoLimpo(alvo, 4, 7);
    var maxY = Math.ceil(alvo / passoEscolhido) * passoEscolhido;
    if (maxY < passoEscolhido * 4) maxY = passoEscolhido * 4;
    return { minY: 0, maxY: maxY, stepY: passoEscolhido };
  }

  function calcularLimitesY4Q(modelo, k, b, x0) {
    var y0 = calcularF(modelo, k, b, x0);
    var absY0 = isFinite(y0) ? Math.abs(y0) : 0;

    if (Math.abs(k) < 1e-9) {
      if (modelo === 'linear' && Math.abs(b) > 0) {
        var stepC = calcularPassoLimpo(Math.max(4, Math.abs(b) * 1.4), 3, 6);
        var maxYC = Math.max(stepC * 2, Math.ceil((Math.abs(b) * 1.3) / stepC) * stepC);
        return { minY: -stepC, maxY: maxYC, stepY: stepC };
      }
      return { minY: -4, maxY: 4, stepY: 1 };
    }

    if (modelo === 'direta' || modelo === 'cubo') {
      var ampSim = Math.max(Math.abs(calcularF(modelo, k, b, 5)), absY0) * 1.1;
      var stepSim = calcularPassoLimpo(ampSim, 2, 4);
      var maxSim = Math.max(stepSim * 2, Math.ceil(ampSim / stepSim) * stepSim);
      return { minY: -maxSim, maxY: maxSim, stepY: stepSim };
    }

    if (modelo === 'inversa') {
      var ampInv = Math.max(Math.abs(k) * 2.1, absY0 * 1.15);
      var stepInv = calcularPassoLimpo(ampInv, 2, 4);
      var maxInv = Math.max(stepInv * 2, Math.ceil(ampInv / stepInv) * stepInv);
      return { minY: -maxInv, maxY: maxInv, stepY: stepInv };
    }

    if (modelo === 'quadrado' || modelo === 'invquad') {
      var ampPar = (modelo === 'quadrado')
        ? Math.max(Math.abs(calcularF(modelo, k, b, 5)), absY0) * 1.1
        : Math.max(Math.abs(k) * 1.6, absY0 * 1.15);
      var stepPar = calcularPassoLimpo(ampPar, 4, 6);
      var magPar = Math.max(stepPar * 3, Math.ceil(ampPar / stepPar) * stepPar);
      var margemOposta = Math.max(stepPar, Math.ceil((magPar * 0.24) / stepPar) * stepPar);
      if (k > 0) {
        return { minY: -margemOposta, maxY: magPar, stepY: stepPar };
      }
      return { minY: -magPar, maxY: margemOposta, stepY: stepPar };
    }

    /* Variação linear em 4 quadrantes */
    var valsLin = [
      calcularF('linear', k, b, -5),
      calcularF('linear', k, b, 5),
      b
    ];
    if (isFinite(y0)) valsLin.push(y0);
    var vMin = Math.min.apply(null, valsLin);
    var vMax = Math.max.apply(null, valsLin);
    var ampLin = Math.max(Math.abs(vMin), Math.abs(vMax)) * 1.1;
    var stepLin = calcularPassoLimpo(Math.max(4, ampLin), 2, 5);
    var maxYLin = Math.max(stepLin, Math.ceil(Math.max(0, vMax * 1.1) / stepLin) * stepLin);
    var minYLin = Math.min(-stepLin, Math.floor(Math.min(0, vMin * 1.1) / stepLin) * stepLin);
    /* Garante leitura confortável quando o lado negativo é muito pequeno */
    if (maxYLin - minYLin < stepLin * 4) {
      maxYLin = Math.max(maxYLin, stepLin * 2);
      minYLin = Math.min(minYLin, -stepLin * 2);
    }
    return { minY: minYLin, maxY: maxYLin, stepY: stepLin };
  }

  function obterEscalaBase1Q(modelo) {
    var cfg = padroesModelo[modelo] || padroesModelo.cubo;
    var alvoY;
    if (modelo === 'inversa') {
      alvoY = cfg.k * 2.1;
    } else if (modelo === 'invquad') {
      alvoY = cfg.k * 1.6;
    } else {
      alvoY = Math.max(0, calcularF(modelo, cfg.k, cfg.b, 5)) * 1.1;
    }
    return calcularEscalaY(alvoY);
  }

  function obterEscalaBase4Q(modelo) {
    var cfg = padroesModelo[modelo] || padroesModelo.cubo;
    return calcularLimitesY4Q(modelo, cfg.k, cfg.b, cfg.x0);
  }

  function ajustarLimitesYComBase4Q(modelo, k, lim4, base4) {
    var minY = lim4.minY;
    var maxY = lim4.maxY;
    var stepY = lim4.stepY;
    var usouBase = false;

    if (modelo === 'direta' || modelo === 'cubo' || modelo === 'inversa') {
      if (maxY < base4.maxY) {
        maxY = base4.maxY;
        minY = -maxY;
        stepY = base4.stepY;
      }
    } else if (modelo === 'quadrado' || modelo === 'invquad') {
      if (k >= 0) {
        if (maxY < base4.maxY) { maxY = base4.maxY; usouBase = true; }
        if (minY > base4.minY) { minY = base4.minY; usouBase = true; }
      } else {
        if (minY > -base4.maxY) { minY = -base4.maxY; usouBase = true; }
        if (maxY < -base4.minY) { maxY = -base4.minY; usouBase = true; }
      }
      if (usouBase && base4.stepY > stepY) stepY = base4.stepY;
    } else {
      if (maxY < base4.maxY) { maxY = base4.maxY; usouBase = true; }
      if (minY > base4.minY) { minY = base4.minY; usouBase = true; }
      if (usouBase && base4.stepY > stepY) stepY = base4.stepY;
    }

    minY = Math.floor(minY / stepY) * stepY;
    maxY = Math.ceil(maxY / stepY) * stepY;
    return { minY: minY, maxY: maxY, stepY: stepY };
  }

  function calcularEscalaX(minY, maxY, baseSpanY, modo4Q) {
    var baseMaxX = 5.5;
    if (escalaAtiva !== 'proporcional' || !isFinite(baseSpanY) || baseSpanY <= 0) {
      return {
        minX: modo4Q ? -baseMaxX : 0,
        maxX: baseMaxX,
        stepX: 1,
        fator: 1
      };
    }

    var spanY = Math.max(baseSpanY, maxY - minY);
    var fator = spanY / baseSpanY;
    var maxX = baseMaxX * fator;
    var minX = modo4Q ? -maxX : 0;
    var stepX;
    if (maxX <= 6.2) {
      stepX = 1;
    } else if (modo4Q) {
      stepX = calcularPassoLimpo(maxX, 2, 5);
    } else {
      stepX = calcularPassoLimpo(maxX, 4, 7);
    }
    return {
      minX: minX,
      maxX: maxX,
      stepX: stepX,
      fator: fator
    };
  }

  function desenharFormulaCanvas(ctx, xCenter, yTop, modelo, kStr, bStr, bVal) {
    ctx.save();
    ctx.font = 'italic 700 15.5px Georgia, "Times New Roman", serif';
    var textoMedida = 'y = ' + kStr + ' · x + ' + bStr;
    var boxW = Math.max(204, Math.ceil(ctx.measureText(textoMedida).width + 44));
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

    if (modelo === 'direta' || (modelo === 'linear' && Math.abs(bVal) < 1e-9)) {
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
      var fracW = Math.max(38, wK + 14);
      var halfBar = Math.max(15, wK / 2 + 5);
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

  function textoConclusaoDobro(modelo, k, b, x0) {
    if (ehInversa(modelo) && Math.abs(x0) < 1e-9) {
      return '<strong>Conclusão:</strong> Em <span class="m-inline"><span class="m-var">x</span><sub>0</sub> = 0</span>, a divisão por zero não é definida — o eixo vertical é uma assíntota da curva.';
    }
    if (Math.abs(k) < 1e-9) {
      var valConst = (modelo === 'linear') ? fmtCoord(b) : '0';
      return '<strong>Conclusão:</strong> Com <span class="m-inline"><span class="m-var">k</span> = 0</span>, a relação é constante (<span class="m-inline"><span class="m-var">y</span> = ' + valConst + '</span>), portanto dobrar <span class="m-var">x</span> não altera <span class="m-var">y</span>.';
    }
    if (Math.abs(x0) < 1e-9) {
      return '<strong>Conclusão:</strong> Em <span class="m-inline"><span class="m-var">x</span><sub>0</sub> = 0</span>, tem-se <span class="m-inline">2·<span class="m-var">x</span><sub>0</sub> = 0</span>; escolha um <span class="m-var">x</span><sub>0</sub> ≠ 0 para observar o fator do Teste do Dobro.';
    }
    if (modelo === 'direta') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, o valor de <span class="m-var">y</span> também <strong>dobra</strong> (multiplicado por <strong>2</strong>)' + (k < 0 ? ', mantendo o sinal negativo (reta decrescente)' : ', característica da proporção direta') + '.';
    }
    if (modelo === 'linear') {
      if (Math.abs(b) < 1e-9) {
        return '<strong>Conclusão:</strong> Com termo inicial <span class="m-inline"><span class="m-var">b</span> = 0</span>, a variação linear coincide com a proporção direta e dobrar <span class="m-var">x</span> dobra <span class="m-var">y</span>.';
      }
      var y0Lin = k * x0 + b;
      if (Math.abs(y0Lin) < 1e-9) {
        return '<strong>Conclusão:</strong> Neste ponto <span class="m-inline"><span class="m-var">y</span>(' + fmtCoord(x0) + ') = 0</span> (raiz da reta), então a razão <span class="m-inline"><span class="m-var">y</span>(2<span class="m-var">x</span><sub>0</sub>)/<span class="m-var">y</span>(<span class="m-var">x</span><sub>0</sub>)</span> não é definida.';
      }
      return '<strong>Conclusão:</strong> Como há um valor inicial fixo (<span class="m-inline"><span class="m-var">b</span> = ' + fmtCoord(b) + '</span>), dobrar <span class="m-var">x</span> <strong>NÃO dobra</strong> <span class="m-var">y</span> — apenas a parcela <span class="m-inline"><span class="m-var">k</span>·<span class="m-var">x</span></span> dobra, enquanto <span class="m-var">b</span> permanece constante.';
    }
    if (modelo === 'quadrado') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é multiplicado por <strong>4</strong> (<strong>2<sup>2</sup> = 4</strong>)' + (k < 0 ? ' — com <span class="m-var">k</span> &lt; 0, os valores ficam negativos (parábola voltada para baixo).' : '.') ;
    }
    if (modelo === 'cubo') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é multiplicado por <strong>8</strong> (<strong>2<sup>3</sup> = 8</strong>)' + (k < 0 ? ' — com <span class="m-var">k</span> &lt; 0, o sinal de <span class="m-var">y</span> é oposto ao de <span class="m-var">x</span>.' : '.');
    }
    if (modelo === 'inversa') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é dividido por <strong>2</strong> (razão <strong>0,5</strong>)' + (k < 0 ? ', com ramos no 2º e 4º quadrantes.' : '.');
    }
    return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é dividido por <strong>4</strong> (razão <strong>0,25</strong>, pois <strong>2<sup>2</sup> = 4</strong>)' + (k < 0 ? ', com ramos no 3º e 4º quadrantes.' : '.');
  }

  function resumoCurtoModelo(modelo, k, b, quadrantes) {
    if (Math.abs(k) < 1e-9) {
      if (modelo === 'linear') return 'Mód. 13–14 • Reta horizontal constante y = ' + fmtCoord(b) + '.';
      return 'Constante k = 0 • Reta horizontal sobre o eixo x (y = 0).';
    }
    if (quadrantes === 4) {
      if (modelo === 'direta') {
        return k > 0
          ? 'Mód. 11–12 • Reta crescente pela origem (1º e 3º quadrantes).'
          : 'Mód. 11–12 • Reta decrescente pela origem (2º e 4º quadrantes).';
      }
      if (modelo === 'linear') {
        return k > 0
          ? 'Mód. 13–14 • Reta crescente cruzando o eixo y em (0 ; ' + fmtCoord(b) + ').'
          : 'Mód. 13–14 • Reta decrescente cruzando o eixo y em (0 ; ' + fmtCoord(b) + ').';
      }
      if (modelo === 'quadrado') {
        return k > 0
          ? 'Mód. 15 • Parábola voltada para cima (1º e 2º quadrantes).'
          : 'Mód. 15 • Parábola voltada para baixo (3º e 4º quadrantes).';
      }
      if (modelo === 'cubo') {
        return k > 0
          ? 'Mód. 16 • Curva cúbica crescente em "S" (3º e 1º quadrantes).'
          : 'Mód. 16 • Curva cúbica decrescente em "S" (2º e 4º quadrantes).';
      }
      if (modelo === 'inversa') {
        return k > 0
          ? 'Mód. 17 • Hipérbole com dois ramos (1º e 3º quadrantes).'
          : 'Mód. 17 • Hipérbole refletida (2º e 4º quadrantes).';
      }
      return k > 0
        ? 'Mód. 18 • Simetria par acima do eixo x (1º e 2º quadrantes).'
        : 'Mód. 18 • Simetria par abaixo do eixo x (3º e 4º quadrantes).';
    }
    var mapas = {
      direta: k > 0 ? 'Mód. 11–12 • Reta passando pela origem (0, 0).' : 'Mód. 11–12 • Com k < 0, a reta ocupa o 2º e 4º quadrantes.',
      linear: k > 0 ? 'Mód. 13–14 • Reta que cruza o eixo vertical em (0, b).' : 'Mód. 13–14 • Reta decrescente cruzando (0 ; ' + fmtCoord(b) + ').',
      quadrado: k > 0 ? 'Mód. 15 • Parábola crescente com vértice na origem.' : 'Mód. 15 • Com k < 0, a parábola fica abaixo do eixo x.',
      cubo: k > 0 ? 'Mód. 16 • Curva cúbica de crescimento acelerado.' : 'Mód. 16 • Com k < 0, a curva para x > 0 fica abaixo do eixo x.',
      inversa: k > 0 ? 'Mód. 17 • Hipérbole no 1º quadrante (produto x·y = k).' : 'Mód. 17 • Com k < 0, os ramos estão no 2º e 4º quadrantes.',
      invquad: k > 0 ? 'Mód. 18 • Decaimento rápido proporcional a 1/x².' : 'Mód. 18 • Com k < 0, a curva fica no 3º e 4º quadrantes.'
    };
    return mapas[modelo] || '';
  }

  function desenharSegmentoCurva(ctx, modelo, k, b, xIni, xFim, toX, toY, padT, padB, H) {
    var iniciou = false;
    var passoBase = Math.max(0.015, (xFim - xIni) / 360);
    var inv = ehInversa(modelo);
    var limiteSup = padT - 300;
    var limiteInf = H - padB + 300;
    ctx.beginPath();
    var cx = xIni;
    while (true) {
      var xClamped = Math.min(cx, xFim);
      var cy = calcularF(modelo, k, b, xClamped);
      if (isFinite(cy)) {
        var cpy = toY(cy);
        if (cpy < limiteSup || cpy > limiteInf) {
          iniciou = false;
        } else if (!iniciou) {
          ctx.moveTo(toX(xClamped), cpy);
          iniciou = true;
        } else {
          ctx.lineTo(toX(xClamped), cpy);
        }
      } else {
        iniciou = false;
      }
      if (xClamped >= xFim - 1e-9) break;
      var passo = (inv && Math.abs(cx) < 2) ? Math.min(passoBase, 0.025) : passoBase;
      cx = xClamped + passo;
    }
    ctx.stroke();
  }

  function desenharCurvaModelo(ctx, modelo, k, b, minX, maxX, toX, toY, padT, padB, H) {
    if (ehInversa(modelo)) {
      if (minX < -0.04) {
        desenharSegmentoCurva(ctx, modelo, k, b, minX, -0.04, toX, toY, padT, padB, H);
      }
      if (maxX > 0.04) {
        desenharSegmentoCurva(ctx, modelo, k, b, 0.04, maxX, toX, toY, padT, padB, H);
      }
    } else {
      desenharSegmentoCurva(ctx, modelo, k, b, minX, maxX, toX, toY, padT, padB, H);
    }
  }

  function desenharRotuloTickComHalo(ctx, texto, x, y, align, baseline, cor) {
    ctx.save();
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    var w = ctx.measureText(texto).width;
    var bx = x;
    if (align === 'center') bx = x - w / 2;
    else if (align === 'right') bx = x - w;
    var by = y;
    if (baseline === 'middle') by = y - 6.5;
    else if (baseline === 'bottom') by = y - 13;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.fillRect(bx - 2, by, w + 4, 13);
    ctx.fillStyle = cor;
    ctx.fillText(texto, x, y);
    ctx.restore();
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
    var razaoDobro = (isFinite(y0) && Math.abs(y0) > 1e-9 && isFinite(y2x0)) ? (y2x0 / y0) : NaN;

    var telCoord = byId('tel-coord');
    var telRes = byId('tel-resumo-modelo');
    if (telCoord) {
      telCoord.textContent = isFinite(y0)
        ? '(' + x0Str + ' ; ' + fmtCoord(y0) + ')'
        : '(' + x0Str + ' ; ∄)';
    }
    if (telRes) telRes.textContent = resumoCurtoModelo(modeloAtivo, k, b, quadrantesAtivo);

    var elMet = byId('tel-dobro-metricas');
    var elConc = byId('tel-dobro-conclusao');
    if (elMet) {
      elMet.innerHTML =
        '<span class="m-inline"><span class="m-var">x</span><sub>0</sub> = <strong>' + x0Str + '</strong> ⇒ <span class="m-var">y</span>(' + x0Str + ') = <strong style="color:var(--red);">' + (isFinite(y0) ? fmtCoord(y0) : '∄') + '</strong></span>' +
        '<span style="color:var(--border-strong);">|</span>' +
        '<span class="m-inline">2·<span class="m-var">x</span><sub>0</sub> = <strong>' + fmtCoord(2 * x0) + '</strong> ⇒ <span class="m-var">y</span>(' + fmtCoord(2 * x0) + ') = <strong style="color:var(--blue);">' + (isFinite(y2x0) ? fmtCoord(y2x0) : '∄') + '</strong></span>' +
        '<span style="color:var(--border-strong);">|</span>' +
        '<span class="m-expr"><span>Razão</span>' +
        '<span class="frac"><span class="num"><span class="m-var">y</span>(2·<span class="m-var">x</span><sub>0</sub>)</span><span class="den"><span class="m-var">y</span>(<span class="m-var">x</span><sub>0</sub>)</span></span>' +
        '<span>= <strong style="color:var(--blue);">' + fmtBr(razaoDobro, 2) + '</strong></span></span>';
    }
    if (elConc) {
      elConc.innerHTML = textoConclusaoDobro(modeloAtivo, k, b, x0);
    }

    var modo4Q = (quadrantesAtivo === 4);
    var minX, maxX, minY, maxY, stepY, stepX, fatorX;

    if (modo4Q) {
      var lim4 = calcularLimitesY4Q(modeloAtivo, k, b, x0);
      var base4 = obterEscalaBase4Q(modeloAtivo);
      if (escalaAtiva === 'proporcional') {
        lim4 = ajustarLimitesYComBase4Q(modeloAtivo, k, lim4, base4);
      }
      minY = lim4.minY;
      maxY = lim4.maxY;
      stepY = lim4.stepY;
      var escX4 = calcularEscalaX(minY, maxY, base4.maxY - base4.minY, true);
      minX = escX4.minX;
      maxX = escX4.maxX;
      stepX = escX4.stepX;
      fatorX = escX4.fator;
    } else {
      var alvoY;
      var absY0 = isFinite(y0) ? Math.abs(y0) : 0;
      if (modeloAtivo === 'inversa') {
        alvoY = Math.max(Math.abs(k) * 2.1, absY0 * 1.15);
      } else if (modeloAtivo === 'invquad') {
        alvoY = Math.max(Math.abs(k) * 1.6, absY0 * 1.15);
      } else {
        var f5 = (k >= 0) ? calcularF(modeloAtivo, k, b, 5) : 0;
        alvoY = Math.max(Math.max(0, f5), (k < 0 && modeloAtivo === 'linear') ? Math.max(0, b) : 0, (isFinite(y0) && y0 > 0) ? y0 : 0) * 1.1;
      }
      var escY = calcularEscalaY(alvoY);
      var base1 = obterEscalaBase1Q(modeloAtivo);
      if (escalaAtiva === 'proporcional' && escY.maxY < base1.maxY) {
        escY = base1;
      }
      minY = 0;
      maxY = escY.maxY;
      stepY = escY.stepY;
      var escX1 = calcularEscalaX(minY, maxY, base1.maxY, false);
      minX = escX1.minX;
      maxX = escX1.maxX;
      stepX = escX1.stepX;
      fatorX = escX1.fator;
    }

    var elEscX = byId('val-escala-x');
    if (elEscX) {
      var limTxtX = fmtBr(maxX, 1);
      var txtFaixaX = (modo4Q ? ('−' + limTxtX) : '0') + ' a ' + limTxtX;
      if (escalaAtiva === 'proporcional' && fatorX > 1.01) {
        txtFaixaX += ' (' + fmtBr(fatorX, 1) + '×)';
      }
      elEscX.textContent = txtFaixaX;
    }

    var padL = modo4Q ? 24 : (maxY >= 1000 ? 58 : (maxY >= 100 ? 50 : 44));
    var padR = 28;
    var padT = 56;
    var padB = modo4Q ? 28 : 42;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    function toX(x) { return padL + ((x - minX) / (maxX - minX)) * plotW; }
    function toY(y) { return padT + ((maxY - y) / (maxY - minY)) * plotH; }

    var originPxX = toX(0);
    var originPxY = toY(0);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    /* 1. Malha quadriculada fina (#f1f5f9) — SEMPRE ATIVA */
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    var subStepX = stepX / 2;
    var startGx = Math.ceil(minX / subStepX - 0.0001) * subStepX;
    for (var gx = startGx; gx <= maxX + 0.0001; gx += subStepX) {
      var gpx = Math.round(toX(gx)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(gpx, padT);
      ctx.lineTo(gpx, H - padB);
      ctx.stroke();
    }
    var subStepY = stepY / 2;
    var startGy = Math.ceil(minY / subStepY - 0.0001) * subStepY;
    for (var gy = startGy; gy <= maxY + 0.0001; gy += subStepY) {
      var gpy = Math.round(toY(gy)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, gpy);
      ctx.lineTo(W - padR, gpy);
      ctx.stroke();
    }

    /* 2. Malha principal (#e2e8f0) — SEMPRE ATIVA */
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    var startMx = Math.ceil(minX / stepX - 0.0001) * stepX;
    for (var mx = startMx; mx <= maxX + 0.0001; mx += stepX) {
      var mpx = Math.round(toX(mx)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(mpx, padT);
      ctx.lineTo(mpx, H - padB);
      ctx.stroke();
    }
    var startMy = Math.ceil(minY / stepY - 0.0001) * stepY;
    for (var my = startMy; my <= maxY + 0.0001; my += stepY) {
      var mpy = Math.round(toY(my)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, mpy);
      ctx.lineTo(W - padR, mpy);
      ctx.stroke();
    }

    /* Rótulos discretos de quadrante no modo 4 Quadrantes */
    if (modo4Q) {
      ctx.save();
      ctx.font = '700 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillStyle = 'rgba(100, 116, 139, 0.55)';
      if (maxY > 0 && originPxY - padT > 26) {
        ctx.textAlign = 'right'; ctx.textBaseline = 'top';
        ctx.fillText('1º Q', W - padR - 6, padT + 6);
        ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText('2º Q', padL + 6, padT + 6);
      }
      if (minY < 0 && (H - padB) - originPxY > 26) {
        ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
        ctx.fillText('3º Q', padL + 6, H - padB - 6);
        ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
        ctx.fillText('4º Q', W - padR - 6, H - padB - 6);
      }
      ctx.restore();
    }

    /* 3. Eixos X e Y com setas direcionais */
    ctx.strokeStyle = '#0f172a';
    ctx.fillStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, originPxY);
    ctx.lineTo(W - padR + 10, originPxY);
    ctx.moveTo(originPxX, H - padB);
    ctx.lineTo(originPxX, padT - 10);
    ctx.stroke();

    // Seta X
    ctx.beginPath();
    ctx.moveTo(W - padR + 15, originPxY);
    ctx.lineTo(W - padR + 6, originPxY - 4.5);
    ctx.lineTo(W - padR + 6, originPxY + 4.5);
    ctx.closePath();
    ctx.fill();

    // Seta Y
    ctx.beginPath();
    ctx.moveTo(originPxX, padT - 15);
    ctx.lineTo(originPxX - 4.5, padT - 6);
    ctx.lineTo(originPxX + 4.5, padT - 6);
    ctx.closePath();
    ctx.fill();

    /* 4. Ticks e rótulos numéricos nos dois eixos — SEMPRE ATIVOS */
    ctx.font = '700 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;

    if (modo4Q) {
      desenharRotuloTickComHalo(ctx, '0', originPxX - 7, originPxY + 7, 'right', 'top', '#475569');
    } else {
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('0', originPxX - 7, originPxY + 6);
    }

    var startTx = Math.ceil(minX / stepX - 0.0001) * stepX;
    var ultimoRotuloPxX = -9999;
    for (var tx = startTx; tx <= maxX + 0.0001; tx += stepX) {
      if (Math.abs(tx) < 1e-6) continue;
      var tpx = toX(tx);
      if (tpx < padL - 2 || tpx > W - padR + 2) continue;
      ctx.beginPath();
      ctx.moveTo(tpx, originPxY - 3.5);
      ctx.lineTo(tpx, originPxY + 4);
      ctx.stroke();
      if (modo4Q && Math.abs(tpx - originPxX) < 18) continue;
      if (tpx - ultimoRotuloPxX < 24) continue;
      ultimoRotuloPxX = tpx;
      var lblTx = fmtBr(tx, 0);
      if (modo4Q) {
        desenharRotuloTickComHalo(ctx, lblTx, tpx, originPxY + 8, 'center', 'top', '#0f172a');
      } else {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(lblTx, tpx, originPxY + 8);
      }
    }

    for (var ty = startMy; ty <= maxY + 0.0001; ty += stepY) {
      if (Math.abs(ty) < 1e-6) continue;
      var tpy = toY(ty);
      if (tpy < padT - 2 || tpy > H - padB + 2) continue;
      ctx.beginPath();
      ctx.moveTo(originPxX - 4, tpy);
      ctx.lineTo(originPxX + 3.5, tpy);
      ctx.stroke();
      if (modo4Q) {
        desenharRotuloTickComHalo(ctx, fmtBr(ty, 0), originPxX - 8, tpy, 'right', 'middle', '#0f172a');
      } else {
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(fmtBr(ty, 0), originPxX - 8, tpy);
      }
    }

    // Nomes dos eixos x e y
    ctx.font = 'italic 700 13px Georgia, serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('x', W - padR + 17, originPxY);
    ctx.textAlign = 'center';
    ctx.fillText('y', originPxX - 15, padT - 12);

    /* 5. Curva matemática precisa em azul (#2563eb, 2.8px) */
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2.8;
    desenharCurvaModelo(ctx, modeloAtivo, k, b, minX, maxX, toX, toY, padT, padB, H);

    // Curva comparativa opcional (tracejada roxa)
    var selComp = byId('sel-var-comp');
    var modComp = selComp ? selComp.value : 'nenhuma';
    if (modComp && modComp !== 'nenhuma' && modComp !== modeloAtivo) {
      ctx.save();
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([6, 4]);
      desenharCurvaModelo(ctx, modComp, k, b, minX, maxX, toX, toY, padT, padB, H);
      ctx.restore();
    }

    ctx.restore();

    /* Aviso discreto caso k < 0 deixe a curva fora do 1º quadrante */
    if (!modo4Q && k < 0 && !(modeloAtivo === 'linear' && b > 0)) {
      ctx.save();
      var msg = 'Para k < 0, a curva está fora do 1º quadrante. Use "4 Quadrantes" para visualizá-la.';
      ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      var mw = ctx.measureText(msg).width + 24;
      var mxBox = padL + (plotW - mw) / 2;
      var myBox = padT + (plotH - 36) / 2;
      ctx.fillStyle = '#fffbeb';
      ctx.strokeStyle = '#fcd34d';
      ctx.lineWidth = 1.2;
      ctx.fillRect(mxBox, myBox, mw, 36);
      ctx.strokeRect(mxBox, myBox, mw, 36);
      ctx.fillStyle = '#92400e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(msg, padL + plotW / 2, myBox + 18);
      ctx.restore();
    }

    /* 6. Tabela de Valores Sincronizada + pontos na curva */
    var xsTab = modo4Q ? [-3, -2, -1, 0, 1, 2, 3] : [1, 2, 3, 4, 5];
    var htmlX = '<th><span class="m-var">x</span></th>';
    var htmlY = '<th><span class="m-var">y</span></th>';

    xsTab.forEach(function (xi) {
      var yi = calcularF(modeloAtivo, k, b, xi);
      var coincide = (Math.abs(xi - x0) < 0.001);
      var cls = coincide ? ' class="col-destaque"' : '';
      htmlX += '<th' + cls + '>' + sinalMatematico(String(xi)) + '</th>';
      if (isFinite(yi)) {
        htmlY += '<td' + cls + ' style="font-family:var(--font-mono); font-weight:700; color:var(--blue);">' + fmtCoord(yi) + '</td>';
      } else {
        htmlY += '<td' + cls + ' title="Indefinido (divisão por zero)" style="font-family:var(--font-mono); font-weight:700; color:var(--text-muted);">∄</td>';
      }

      if (isFinite(yi) && yi >= minY && yi <= maxY) {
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
    if (isFinite(y0) && y0 >= minY && y0 <= maxY) {
      var px0 = toX(x0);
      var py0 = toY(y0);

      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px0, originPxY);
      ctx.lineTo(px0, py0);
      ctx.lineTo(originPxX, py0);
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
      if (lx < padL + 2) lx = padL + 2;
      var ly = py0 - 28;
      if (ly < padT + 2) ly = py0 + 10;
      if (ly + 22 > H - padB) ly = H - padB - 24;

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
    desenharFormulaCanvas(ctx, padL + plotW / 2, 10, modeloAtivo, kStr, bStr, b);

    /* 9. Marca d'água discreta obrigatória */
    ctx.save();
    ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(71, 85, 105, 0.65)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 12, H - 6);
    ctx.restore();
  }

  function definirEscala(modo) {
    escalaAtiva = (modo === 'fixa') ? 'fixa' : 'proporcional';
    document.querySelectorAll('.btn-var-escala').forEach(function (b) {
      var ativo = b.getAttribute('data-escala') === escalaAtiva;
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
    desenharCanvasVariacoes();
  }

  function definirQuadrantes(q, silenciarRedesenho) {
    quadrantesAtivo = (q === 4) ? 4 : 1;
    document.querySelectorAll('.btn-var-quad').forEach(function (b) {
      var ativo = parseInt(b.getAttribute('data-quad'), 10) === quadrantesAtivo;
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });

    var rngX0 = byId('rng-x0');
    if (rngX0) {
      if (quadrantesAtivo === 4) {
        rngX0.min = '-5';
      } else {
        rngX0.min = '0.5';
        if (parseFloat(rngX0.value) < 0.5) rngX0.value = '2';
      }
    }

    if (!silenciarRedesenho) desenharCanvasVariacoes();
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
    ultimoK = cfg.k;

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

    document.querySelectorAll('.btn-var-quad').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = parseInt(btn.getAttribute('data-quad'), 10);
        definirQuadrantes(q);
      });
    });

    document.querySelectorAll('.btn-var-escala').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var e = btn.getAttribute('data-escala');
        definirEscala(e);
      });
    });

    var rngK = byId('rng-k');
    if (rngK) {
      rngK.addEventListener('input', function () {
        var kVal = parseFloat(rngK.value);
        if (ultimoK >= 0 && kVal < 0 && quadrantesAtivo === 1) {
          definirQuadrantes(4, true);
        }
        ultimoK = kVal;
        desenharCanvasVariacoes();
      });
    }

    ['rng-b', 'rng-x0'].forEach(function (id) {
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
