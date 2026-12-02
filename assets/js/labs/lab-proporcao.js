/* =========================================================================
   CMAT — Laboratório Interativo: Explorador de Proporções + Desafio Encontre x
   Livro 1 • Grupo 1 • Módulos 3 e 4
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modoAtual = 'explorar';
  var dIdealRevelado = false;
  var desafioAtual = null;
  var desafioResolvido = false;
  var desafioQuizMontado = false;

  function fr(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  var BANCO_PROPORCAO = {
    nivel1: [
      {
        enunciado: 'Qual par de razões forma uma <strong>proporção verdadeira</strong>?',
        opcoes: [fr('3', '4') + ' e ' + fr('9', '12'), fr('2', '5') + ' e ' + fr('6', '10'), fr('4', '7') + ' e ' + fr('8', '21'), fr('5', '6') + ' e ' + fr('15', '24')],
        correta: 0,
        explicacao: '3 · 12 = 36 e 4 · 9 = 36. Como o produto dos extremos é igual ao dos meios, formam proporção.'
      },
      {
        enunciado: 'Determine o valor de <span class="m-var">x</span> na proporção <strong>' + fr('2', '5') + ' = ' + fr('<span class="m-var">x</span>', '20') + '</strong>:',
        opcoes: ['8', '10', '4', '12'],
        correta: 0,
        explicacao: '5 · x = 2 · 20 ⇒ 5x = 40 ⇒ x = 8.'
      },
      {
        enunciado: 'Determine o valor de <span class="m-var">x</span> na proporção <strong>' + fr('3', '<span class="m-var">x</span>') + ' = ' + fr('9', '15') + '</strong>:',
        opcoes: ['5', '6', '4', '9'],
        correta: 0,
        explicacao: '9 · x = 3 · 15 ⇒ 9x = 45 ⇒ x = 5.'
      },
      {
        enunciado: 'Na proporção <strong>' + fr('4', '6') + ' = ' + fr('10', '15') + '</strong>, quanto vale o produto dos extremos?',
        opcoes: ['60', '40', '90', '24'],
        correta: 0,
        explicacao: 'Os extremos são 4 e 15; 4 · 15 = 60 (igual ao produto dos meios: 6 · 10 = 60).'
      },
      {
        enunciado: 'Qual valor de <span class="m-var">x</span> torna verdadeira a proporção <strong>' + fr('<span class="m-var">x</span>', '7') + ' = ' + fr('12', '21') + '</strong>?',
        opcoes: ['4', '3', '6', '5'],
        correta: 0,
        explicacao: '21x = 84 ⇒ x = 4.'
      },
      {
        enunciado: 'Se <strong>' + fr('5', '8') + ' = ' + fr('15', '<span class="m-var">x</span>') + '</strong>, então <span class="m-var">x</span> vale:',
        opcoes: ['24', '20', '32', '18'],
        correta: 0,
        explicacao: '5x = 8 · 15 = 120 ⇒ x = 24.'
      },
      {
        enunciado: 'Os números <strong>6, 9, 8 e 12</strong>, nessa ordem, formam uma proporção?',
        opcoes: ['Sim, pois 6 · 12 = 9 · 8 = 72', 'Não, pois 6 + 12 ≠ 9 + 8', 'Não, pois 6 · 8 ≠ 9 · 12', 'Sim, pois 12 − 8 = 9 − 6'],
        correta: 0,
        explicacao: 'Na ordem dada, extremos: 6 · 12 = 72; meios: 9 · 8 = 72. Logo, formam proporção.'
      },
      {
        enunciado: 'Qual é a quarta proporcional de <strong>2, 3 e 10</strong>, nessa ordem?',
        opcoes: ['15', '12', '20', '6'],
        correta: 0,
        explicacao: '2/3 = 10/x ⇒ 2x = 30 ⇒ x = 15.'
      },
      {
        enunciado: 'Em <strong>' + fr('14', '21') + ' = ' + fr('<span class="m-var">x</span>', '3') + '</strong>, o valor de <span class="m-var">x</span> é:',
        opcoes: ['2', '3', '4', '7'],
        correta: 0,
        explicacao: 'Simplificando 14/21 por 7, obtemos 2/3. Logo, x = 2.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Para diluir uma tinta, usam-se <strong>5 partes de tinta</strong> para <strong>2 partes de água</strong>. Para <strong>18 L</strong> de tinta, quantos litros de água são necessários?',
        opcoes: ['7,2 L', '6,5 L', '9,0 L', '4,5 L'],
        correta: 0,
        explicacao: '5/2 = 18/x ⇒ 5x = 36 ⇒ x = 7,2 L.'
      },
      {
        enunciado: 'Resolva a proporção <strong>' + fr('<span class="m-var">x</span> + 2', '6') + ' = ' + fr('5', '3') + '</strong>:',
        opcoes: ['<span class="m-var">x</span> = 8', '<span class="m-var">x</span> = 10', '<span class="m-var">x</span> = 6', '<span class="m-var">x</span> = 12'],
        correta: 0,
        explicacao: '3(x + 2) = 30 ⇒ x + 2 = 10 ⇒ x = 8.'
      },
      {
        enunciado: 'Dois números estão na razão <strong>4 : 7</strong> e sua soma é <strong>55</strong>. Qual é o <strong>maior</strong> deles?',
        opcoes: ['35', '20', '28', '42'],
        correta: 0,
        explicacao: '4k + 7k = 55 ⇒ 11k = 55 ⇒ k = 5. Maior número = 7 · 5 = 35.'
      },
      {
        enunciado: 'Em uma proporção contínua <strong>' + fr('4', '<span class="m-var">x</span>') + ' = ' + fr('<span class="m-var">x</span>', '9') + '</strong> (com <span class="m-var">x</span> &gt; 0), qual é o valor de <span class="m-var">x</span>?',
        opcoes: ['6', '6,5', '13', '18'],
        correta: 0,
        explicacao: 'x<sup>2</sup> = 4 · 9 = 36 ⇒ x = 6 (média geométrica positiva).'
      },
      {
        enunciado: 'Uma foto de <strong>10 cm × 15 cm</strong> será ampliada proporcionalmente de modo que o lado menor passe a medir <strong>24 cm</strong>. Quanto medirá o lado maior?',
        opcoes: ['36 cm', '29 cm', '30 cm', '40 cm'],
        correta: 0,
        explicacao: '10/15 = 24/x ⇒ 10x = 360 ⇒ x = 36 cm.'
      },
      {
        enunciado: 'Resolva a proporção <strong>' + fr('2<span class="m-var">x</span> − 1', '5') + ' = ' + fr('3', '1') + '</strong>:',
        opcoes: ['<span class="m-var">x</span> = 8', '<span class="m-var">x</span> = 7', '<span class="m-var">x</span> = 9', '<span class="m-var">x</span> = 6'],
        correta: 0,
        explicacao: '2x − 1 = 15 ⇒ 2x = 16 ⇒ x = 8.'
      },
      {
        enunciado: 'Se <strong>' + fr('<span class="m-var">a</span>', '3') + ' = ' + fr('<span class="m-var">b</span>', '5') + '</strong> e <strong><span class="m-var">b</span> − <span class="m-var">a</span> = 14</strong>, qual é o valor de <span class="m-var">a</span>?',
        opcoes: ['21', '35', '15', '28'],
        correta: 0,
        explicacao: '5k − 3k = 14 ⇒ 2k = 14 ⇒ k = 7. Logo, a = 3 · 7 = 21.'
      },
      {
        enunciado: 'Uma receita para <strong>6 pessoas</strong> usa <strong>450 g</strong> de massa. Quantos gramas serão usados para <strong>10 pessoas</strong>?',
        opcoes: ['750 g', '600 g', '900 g', '700 g'],
        correta: 0,
        explicacao: '6/450 = 10/x ⇒ 6x = 4 500 ⇒ x = 750 g.'
      },
      {
        enunciado: 'Determine <span class="m-var">x</span> em <strong>' + fr('1,5', '4') + ' = ' + fr('6', '<span class="m-var">x</span>') + '</strong>:',
        opcoes: ['16', '12', '18', '24'],
        correta: 0,
        explicacao: '1,5x = 24 ⇒ x = 24 ÷ 1,5 = 16.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Um prêmio de <strong>R$ 1 200,00</strong> será dividido de forma diretamente proporcional a <strong>2, 3 e 5</strong>. Quanto receberá a maior parte?',
        opcoes: ['R$ 600,00', 'R$ 360,00', 'R$ 500,00', 'R$ 480,00'],
        correta: 0,
        explicacao: 'Soma das partes: 2 + 3 + 5 = 10. Cada parte = 1 200 ÷ 10 = R$ 120,00. Maior parte = 5 × 120 = R$ 600,00.'
      },
      {
        enunciado: 'Resolva a proporção <strong>' + fr('<span class="m-var">x</span> + 3', '<span class="m-var">x</span> − 1') + ' = ' + fr('5', '3') + '</strong>:',
        opcoes: ['<span class="m-var">x</span> = 7', '<span class="m-var">x</span> = 5', '<span class="m-var">x</span> = 9', '<span class="m-var">x</span> = 4'],
        correta: 0,
        explicacao: '3(x + 3) = 5(x − 1) ⇒ 3x + 9 = 5x − 5 ⇒ 14 = 2x ⇒ x = 7.'
      },
      {
        enunciado: 'Sabendo que <strong>' + fr('<span class="m-var">x</span>', '2') + ' = ' + fr('<span class="m-var">y</span>', '3') + ' = ' + fr('<span class="m-var">z</span>', '4') + '</strong> e <strong><span class="m-var">x</span> + <span class="m-var">y</span> + <span class="m-var">z</span> = 45</strong>, quanto vale <span class="m-var">y</span>?',
        opcoes: ['15', '10', '20', '18'],
        correta: 0,
        explicacao: '2k + 3k + 4k = 45 ⇒ 9k = 45 ⇒ k = 5. Logo, y = 3 · 5 = 15.'
      },
      {
        enunciado: 'Dois sócios investiram <strong>R$ 8 000</strong> e <strong>R$ 12 000</strong> e obtiveram lucro de <strong>R$ 5 000</strong>. Quanto cabe ao sócio que investiu menos?',
        opcoes: ['R$ 2 000', 'R$ 2 500', 'R$ 3 000', 'R$ 1 800'],
        correta: 0,
        explicacao: 'Razão dos investimentos: 8 : 12 = 2 : 3 (total 5 partes). Menor parte = (2/5) × 5 000 = R$ 2 000.'
      },
      {
        enunciado: 'Os ângulos internos de um triângulo são proporcionais a <strong>2, 3 e 4</strong>. Quanto mede o <strong>maior ângulo</strong>?',
        opcoes: ['80°', '60°', '90°', '100°'],
        correta: 0,
        explicacao: '2k + 3k + 4k = 180° ⇒ 9k = 180° ⇒ k = 20°. Maior ângulo = 4 × 20° = 80°.'
      },
      {
        enunciado: 'Determine <span class="m-var">x</span> &gt; 0 na proporção <strong>' + fr('<span class="m-var">x</span>', '8') + ' = ' + fr('18', '<span class="m-var">x</span>') + '</strong>:',
        opcoes: ['12', '13', '14', '16'],
        correta: 0,
        explicacao: 'x<sup>2</sup> = 8 · 18 = 144 ⇒ x = 12.'
      },
      {
        enunciado: 'Se <strong>' + fr('3<span class="m-var">x</span> − 2', '4') + ' = ' + fr('2<span class="m-var">x</span> + 1', '3') + '</strong>, qual é o valor de <span class="m-var">x</span>?',
        opcoes: ['10', '8', '6', '12'],
        correta: 0,
        explicacao: '3(3x − 2) = 4(2x + 1) ⇒ 9x − 6 = 8x + 4 ⇒ x = 10.'
      },
      {
        enunciado: 'Um valor de <strong>R$ 260,00</strong> será dividido de forma <strong>inversamente proporcional</strong> a <strong>2 e 3</strong>. Quanto recebe quem corresponde ao número 2?',
        opcoes: ['R$ 156,00', 'R$ 104,00', 'R$ 130,00', 'R$ 180,00'],
        correta: 0,
        explicacao: 'Inversamente proporcional a 2 e 3 equivale a diretamente proporcional a 1/2 e 1/3, ou seja, 3 : 2. (3/5) × 260 = R$ 156,00.'
      },
      {
        enunciado: 'Se <strong>' + fr('<span class="m-var">a</span>', '<span class="m-var">b</span>') + ' = ' + fr('3', '4') + '</strong>, qual é o valor da razão <strong>' + fr('<span class="m-var">a</span> + <span class="m-var">b</span>', '<span class="m-var">b</span>') + '</strong>?',
        opcoes: [fr('7', '4'), fr('7', '3'), fr('4', '7'), fr('3', '7')],
        correta: 0,
        explicacao: 'Pela propriedade das proporções, (a + b)/b = (3 + 4)/4 = 7/4.'
      }
    ]
  };

  var BANCO_DESAFIOS = [
    { a: 3, b: 4, c: 9, d: 12, oculto: 'd' },
    { a: 5, b: 2, c: 15, d: 6, oculto: 'c' },
    { a: 4, b: 7, c: 12, d: 21, oculto: 'b' },
    { a: 6, b: 9, c: 10, d: 15, oculto: 'a' },
    { a: 8, b: 5, c: 24, d: 15, oculto: 'd' },
    { a: 5, b: 2, c: 18, d: 7.2, oculto: 'd' },
    { a: 12, b: 16, c: 9, d: 12, oculto: 'c' },
    { a: 7, b: 3, c: 14, d: 6, oculto: 'b' },
    { a: 9, b: 12, c: 15, d: 20, oculto: 'a' }
  ];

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

  function mdc(a, b) {
    if (window.CMAT && window.CMAT.mdc) return window.CMAT.mdc(a, b);
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function renderizarExplorar() {
    var rA = byId('rng-prop-a');
    var rB = byId('rng-prop-b');
    var rC = byId('rng-prop-c');
    var rD = byId('rng-prop-d');
    if (!rA || !rB || !rC || !rD) return;

    var a = parseInt(rA.value, 10);
    var b = parseInt(rB.value, 10);
    var c = parseInt(rC.value, 10);
    var d = parseInt(rD.value, 10);

    byId('val-prop-a').textContent = String(a);
    byId('val-prop-b').textContent = String(b);
    byId('val-prop-c').textContent = String(c);
    byId('val-prop-d').textContent = String(d);

    var prodExt = a * d;
    var prodMei = b * c;
    var ehProp = (prodExt === prodMei);

    var r1 = a / b;
    var r2 = c / d;
    var g1 = mdc(a, b);
    var g2 = mdc(c, d);
    var dIdeal = (b * c) / a;

    var elEq = byId('prop-equacao');
    var simb = ehProp ? '=' : '≠';
    var corSimb = ehProp ? 'var(--green)' : 'var(--red)';
    elEq.innerHTML =
      '<span class="frac"><span class="num">' + a + '</span><span class="den">' + b + '</span></span>' +
      '<span style="color:' + corSimb + '; font-weight:800; font-size:1.3rem;">' + simb + '</span>' +
      '<span class="frac"><span class="num">' + c + '</span><span class="den">' + d + '</span></span>';

    byId('prop-produtos').innerHTML =
      '<span>Extremos (<span class="m-var">a</span>·<span class="m-var">d</span>): <strong>' + a + ' · ' + d + ' = ' + prodExt + '</strong></span>' +
      '<span style="color:var(--border-strong); margin:0 0.45rem;">|</span>' +
      '<span>Meios (<span class="m-var">b</span>·<span class="m-var">c</span>): <strong>' + b + ' · ' + c + ' = ' + prodMei + '</strong></span>';

    var elStatus = byId('prop-status');
    if (ehProp) {
      elStatus.style.background = 'var(--green-soft)';
      elStatus.style.borderColor = 'var(--green-border)';
      elStatus.style.color = '#14532d';
      elStatus.innerHTML =
        '<strong>É uma proporção!</strong> Ambas as razões simplificam para <strong>' +
        (a / g1) + ' / ' + (b / g1) + '</strong> (' + fmtBr(r1, 3) + ') e o produto dos extremos coincide com o produto dos meios (' + prodExt + ').';
    } else {
      elStatus.style.background = 'var(--red-soft)';
      elStatus.style.borderColor = 'var(--red-border)';
      elStatus.style.color = '#7f1d1d';
      if (dIdealRevelado) {
        elStatus.innerHTML =
          '<strong>Não forma proporção:</strong> ' + a + '·' + d + ' = ' + prodExt + ' ≠ ' + b + '·' + c + ' = ' + prodMei +
          '. Mantendo <span class="m-var">a</span>, <span class="m-var">b</span> e <span class="m-var">c</span>, o valor exato seria <span class="m-inline"><span class="m-var">d</span> = ' + fmtBr(dIdeal, 2) + '</span>.';
      } else {
        elStatus.innerHTML =
          '<strong>Não forma proporção:</strong> ' + a + '·' + d + ' = ' + prodExt + ' ≠ ' + b + '·' + c + ' = ' + prodMei +
          '. Tente ajustar o controle de <span class="m-var">d</span> para equilibrar os dois produtos (ou clique em <em>Revelar d ideal</em>).';
      }
    }

    var maxBar = 370;
    var maxVal = Math.max(r1, r2, 1.2);
    var w1 = Math.max(6, Math.min(maxBar, (r1 / maxVal) * maxBar));
    var w2 = Math.max(6, Math.min(maxBar, (r2 / maxVal) * maxBar));

    byId('svg-prop-bar1').setAttribute('width', w1.toFixed(1));
    byId('svg-prop-bar2').setAttribute('width', w2.toFixed(1));
    byId('svg-prop-bar2').setAttribute('fill', ehProp ? '#16a34a' : '#7c3aed');
    byId('svg-prop-txt1').textContent = a + ' / ' + b + ' = ' + fmtBr(r1, 2) + ' (' + (a / g1) + ':' + (b / g1) + ')';
    byId('svg-prop-txt2').textContent = c + ' / ' + d + ' = ' + fmtBr(r2, 2) + ' (' + (c / g2) + ':' + (d / g2) + ')';
    byId('svg-prop-ext').textContent = a + ' · ' + d + ' = ' + prodExt;
    byId('svg-prop-mei').textContent = b + ' · ' + c + ' = ' + prodMei;

    byId('svg-prop-badge').setAttribute('fill', ehProp ? '#f0fdf4' : '#fef2f2');
    byId('svg-prop-badge').setAttribute('stroke', ehProp ? '#86efac' : '#fecaca');
    byId('svg-prop-badge-txt').setAttribute('fill', ehProp ? '#15803d' : '#dc2626');
    byId('svg-prop-badge-txt').textContent = ehProp ? 'PROPORÇÃO VÁLIDA (a · d = b · c)' : 'RAZÕES DIFERENTES (a · d ≠ b · c)';
  }

  function sortearDesafio() {
    var prox = desafioAtual;
    while (prox === desafioAtual) {
      prox = BANCO_DESAFIOS[Math.floor(Math.random() * BANCO_DESAFIOS.length)];
    }
    desafioAtual = prox;
    desafioResolvido = false;
    var inp = byId('inp-prop-x');
    if (inp) inp.value = '';
    byId('prop-desafio-fb').textContent = '';
    renderizarDesafio();
  }

  function renderizarDesafio() {
    if (!desafioAtual) sortearDesafio();
    var d = desafioAtual;
    var va = (d.oculto === 'a' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.a, 2);
    var vb = (d.oculto === 'b' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.b, 2);
    var vc = (d.oculto === 'c' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.c, 2);
    var vd = (d.oculto === 'd' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.d, 2);

    byId('prop-equacao').innerHTML =
      '<span class="frac"><span class="num">' + va + '</span><span class="den">' + vb + '</span></span>' +
      '<span style="color:var(--blue); font-weight:800; font-size:1.3rem;">=</span>' +
      '<span class="frac"><span class="num">' + vc + '</span><span class="den">' + vd + '</span></span>';

    var prod = d.a * d.d;
    var tA = (d.oculto === 'a' && !desafioResolvido) ? 'x' : fmtBr(d.a, 2);
    var tB = (d.oculto === 'b' && !desafioResolvido) ? 'x' : fmtBr(d.b, 2);
    var tC = (d.oculto === 'c' && !desafioResolvido) ? 'x' : fmtBr(d.c, 2);
    var tD = (d.oculto === 'd' && !desafioResolvido) ? 'x' : fmtBr(d.d, 2);

    byId('prop-produtos').innerHTML = desafioResolvido
      ? ('Extremos: <strong>' + fmtBr(d.a, 2) + ' · ' + fmtBr(d.d, 2) + ' = ' + fmtBr(prod, 2) + '</strong> | Meios: <strong>' + fmtBr(d.b, 2) + ' · ' + fmtBr(d.c, 2) + ' = ' + fmtBr(prod, 2) + '</strong>')
      : ('Equação cruzada: <strong>' + tA + ' · ' + tD + ' = ' + tB + ' · ' + tC + '</strong>');

    var elStatus = byId('prop-status');
    if (desafioResolvido) {
      elStatus.style.background = 'var(--green-soft)';
      elStatus.style.borderColor = 'var(--green-border)';
      elStatus.style.color = '#14532d';
      elStatus.innerHTML = '<strong>Proporção resolvida!</strong> O termo desconhecido vale <strong>x = ' + fmtBr(d[d.oculto], 2) + '</strong>.';
    } else {
      elStatus.style.background = '#eff6ff';
      elStatus.style.borderColor = '#bfdbfe';
      elStatus.style.color = '#1e3a8a';
      elStatus.innerHTML = '<strong>Modo Desafio:</strong> determine <strong>x</strong> aplicando a propriedade fundamental e digite sua resposta acima.';
    }

    var r1 = d.a / d.b;
    var w = Math.max(24, Math.min(370, (r1 / Math.max(r1, 1.5)) * 340));
    byId('svg-prop-badge').setAttribute('fill', desafioResolvido ? '#f0fdf4' : '#eff6ff');
    byId('svg-prop-badge').setAttribute('stroke', desafioResolvido ? '#86efac' : '#bfdbfe');
    byId('svg-prop-badge-txt').setAttribute('fill', desafioResolvido ? '#15803d' : '#1d4ed8');
    byId('svg-prop-badge-txt').textContent = desafioResolvido ? 'DESAFIO CONCLUÍDO (x = ' + fmtBr(d[d.oculto], 2) + ')' : 'DESAFIO ATIVO — ENCONTRE O TERMO x';

    if (desafioResolvido) {
      byId('svg-prop-bar1').setAttribute('width', w.toFixed(1));
      byId('svg-prop-bar2').setAttribute('width', w.toFixed(1));
      byId('svg-prop-bar2').setAttribute('fill', '#16a34a');
      byId('svg-prop-txt1').textContent = fmtBr(d.a, 2) + ' / ' + fmtBr(d.b, 2) + ' = ' + fmtBr(r1, 2);
      byId('svg-prop-txt2').textContent = fmtBr(d.c, 2) + ' / ' + fmtBr(d.d, 2) + ' = ' + fmtBr(r1, 2);
      byId('svg-prop-ext').textContent = fmtBr(d.a, 2) + ' · ' + fmtBr(d.d, 2) + ' = ' + fmtBr(prod, 2);
      byId('svg-prop-mei').textContent = fmtBr(d.b, 2) + ' · ' + fmtBr(d.c, 2) + ' = ' + fmtBr(prod, 2);
    } else {
      var conhece1 = (d.oculto === 'c' || d.oculto === 'd');
      byId('svg-prop-bar1').setAttribute('width', conhece1 ? w.toFixed(1) : '60');
      byId('svg-prop-bar2').setAttribute('width', conhece1 ? '60' : w.toFixed(1));
      byId('svg-prop-bar2').setAttribute('fill', '#7c3aed');
      byId('svg-prop-txt1').textContent = conhece1 ? (fmtBr(d.a, 2) + ' / ' + fmtBr(d.b, 2) + ' = ' + fmtBr(r1, 2)) : (tA + ' / ' + tB + ' = ?');
      byId('svg-prop-txt2').textContent = conhece1 ? (tC + ' / ' + tD + ' = ?') : (fmtBr(d.c, 2) + ' / ' + fmtBr(d.d, 2) + ' = ' + fmtBr(r1, 2));
      byId('svg-prop-ext').textContent = tA + ' · ' + tD;
      byId('svg-prop-mei').textContent = tB + ' · ' + tC;
    }
  }

  function conferirDesafio() {
    if (!desafioAtual) return;
    var bruto = byId('inp-prop-x').value.trim().replace(',', '.');
    var val = Number(bruto);
    var fb = byId('prop-desafio-fb');
    if (!bruto || !isFinite(val)) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Digite um valor numérico para x.';
      return;
    }
    var gabarito = desafioAtual[desafioAtual.oculto];
    if (Math.abs(val - gabarito) < 0.015) {
      desafioResolvido = true;
      fb.style.color = 'var(--green)';
      fb.textContent = 'Correto! x = ' + fmtBr(gabarito, 2) + ' equilibra o produto dos extremos e dos meios.';
      renderizarDesafio();
    } else {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Ainda não! Confira a multiplicação cruzada (extremos = meios) e tente novamente.';
    }
  }

  function atualizarModo() {
    var pExp = byId('painel-prop-explorar');
    var pEnc = byId('painel-prop-encontrex');
    var pTel = byId('painel-prop-telemetria');
    var pDes = byId('painel-prop-desafio');
    if (pExp) pExp.style.display = (modoAtual === 'explorar') ? 'block' : 'none';
    if (pEnc) pEnc.style.display = (modoAtual === 'encontrex') ? 'block' : 'none';
    if (pTel) pTel.style.display = (modoAtual === 'desafio') ? 'none' : 'block';
    if (pDes) pDes.style.display = (modoAtual === 'desafio') ? 'block' : 'none';
    if (modoAtual === 'explorar') {
      renderizarExplorar();
    } else if (modoAtual === 'encontrex') {
      if (!desafioAtual) sortearDesafio();
      else renderizarDesafio();
    } else if (modoAtual === 'desafio' && !desafioQuizMontado && window.CMAT_DESAFIO) {
      desafioQuizMontado = true;
      window.CMAT_DESAFIO.montar({
        containerId: 'prop-desafio-box',
        top5ContainerId: 'prop-top5-box',
        idAtividade: 'lab-mod-03-04-proporcao',
        titulo: 'Desafio: Propriedade Fundamental das Proporções',
        tituloTop5: 'Desafio de Proporção (Mód. 3–4)',
        banco: BANCO_PROPORCAO,
        tema: 'claro'
      });
    }
  }

  function iniciarLabProporcao() {
    if (!byId('rng-prop-a')) return;

    document.querySelectorAll('.btn-prop-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-prop-modo').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizarModo();
      });
    });

    ['rng-prop-a', 'rng-prop-b', 'rng-prop-c', 'rng-prop-d'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', function () {
        dIdealRevelado = false;
        document.querySelectorAll('.btn-atalho-prop').forEach(function (b) { b.classList.remove('ativo'); });
        renderizarExplorar();
      });
    });

    document.querySelectorAll('.btn-atalho-prop').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dIdealRevelado = false;
        document.querySelectorAll('.btn-atalho-prop').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('rng-prop-a').value = btn.getAttribute('data-a');
        byId('rng-prop-b').value = btn.getAttribute('data-b');
        byId('rng-prop-c').value = btn.getAttribute('data-c');
        byId('rng-prop-d').value = btn.getAttribute('data-d');
        renderizarExplorar();
      });
    });

    var btnRevD = byId('btn-revelar-d');
    if (btnRevD) {
      btnRevD.addEventListener('click', function () {
        dIdealRevelado = true;
        renderizarExplorar();
      });
    }

    var btnAjustar = byId('btn-ajustar-d');
    if (btnAjustar) {
      btnAjustar.addEventListener('click', function () {
        var a = parseInt(byId('rng-prop-a').value, 10);
        var b = parseInt(byId('rng-prop-b').value, 10);
        var c = parseInt(byId('rng-prop-c').value, 10);
        var dCalc = Math.round((b * c) / a);
        if (dCalc >= 1 && dCalc <= 40 && (b * c) % a === 0) {
          byId('rng-prop-d').value = String(dCalc);
          dIdealRevelado = false;
          renderizarExplorar();
          if (window.CMAT) window.CMAT.mostrarAviso('Valor de d ajustado para ' + dCalc + ', formando proporção exata.');
        } else {
          dIdealRevelado = true;
          renderizarExplorar();
          if (window.CMAT) window.CMAT.mostrarAviso('Para esses valores, d = ' + fmtBr((b * c) / a, 2) + ' (não inteiro ou fora da faixa 1–40).');
        }
      });
    }

    byId('btn-prop-sortear').addEventListener('click', sortearDesafio);
    byId('btn-prop-conferir').addEventListener('click', conferirDesafio);
    byId('inp-prop-x').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); conferirDesafio(); }
    });
    byId('btn-prop-revelar-x').addEventListener('click', function () {
      if (!desafioAtual) return;
      desafioResolvido = true;
      byId('prop-desafio-fb').style.color = 'var(--blue)';
      byId('prop-desafio-fb').textContent = 'Resolução revelada: x = ' + fmtBr(desafioAtual[desafioAtual.oculto], 2) + '.';
      renderizarDesafio();
    });

    atualizarModo();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabProporcao);

  window.CMAT_LAB_PROPORCAO = {
    BANCO_PROPORCAO: BANCO_PROPORCAO
  };
})();
