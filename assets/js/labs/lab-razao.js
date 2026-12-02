/* =========================================================================
   CMAT — Laboratório Interativo: Misturador de Razão e Diluição
   Livro 1 • Grupo 1 • Módulos 1 e 2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var labJarraIniciado = false;
  var desafioMontado = false;

  function fr(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  var BANCO_RAZAO = {
    nivel1: [
      {
        enunciado: 'Uma jarra contém <strong>200 mL</strong> de suco concentrado e <strong>600 mL</strong> de água. Qual é a razão irredutível entre suco e água?',
        opcoes: ['1 : 3', '1 : 4', '2 : 3', '3 : 1'],
        correta: 0,
        explicacao: 'Dividindo 200 e 600 pelo MDC = 200, obtemos 1 : 3.'
      },
      {
        enunciado: 'Em uma turma de 9º ano há <strong>18 meninas</strong> e <strong>12 meninos</strong>. Qual é a razão simplificada entre o número de meninas e o de meninos?',
        opcoes: ['3 : 2', '2 : 3', '3 : 5', '9 : 4'],
        correta: 0,
        explicacao: '18 / 12 simplificado por 6 resulta em 3 : 2.'
      },
      {
        enunciado: 'Um ciclista percorre <strong>90 km</strong> em <strong>3 horas</strong>. Qual é sua velocidade média?',
        opcoes: ['30 km/h', '27 km/h', '45 km/h', '270 km/h'],
        correta: 0,
        explicacao: 'Velocidade média = distância ÷ tempo = 90 ÷ 3 = 30 km/h.'
      },
      {
        enunciado: 'Qual é a forma decimal da razão <strong>3 : 4</strong>?',
        opcoes: ['0,75', '0,34', '1,33', '0,25'],
        correta: 0,
        explicacao: '3 ÷ 4 = 0,75.'
      },
      {
        enunciado: 'Em uma caixa há <strong>5 bolas azuis</strong> e <strong>15 bolas brancas</strong>. Qual é a razão entre o número de bolas azuis e o <strong>total</strong> de bolas?',
        opcoes: ['1 : 4', '1 : 3', '3 : 4', '1 : 5'],
        correta: 0,
        explicacao: 'O total é 5 + 15 = 20 bolas; logo, 5 : 20 = 1 : 4.'
      },
      {
        enunciado: 'Qual é a razão simplificada de <strong>24 para 36</strong>?',
        opcoes: ['2 : 3', '3 : 4', '4 : 9', '3 : 2'],
        correta: 0,
        explicacao: 'Dividindo ambos os termos pelo MDC = 12, temos 24 ÷ 12 = 2 e 36 ÷ 12 = 3.'
      },
      {
        enunciado: 'Um carro consumiu <strong>10 litros</strong> de combustível para percorrer <strong>140 km</strong>. Qual foi o consumo médio (rendimento)?',
        opcoes: ['14 km/L', '10 km/L', '140 km/L', '7 km/L'],
        correta: 0,
        explicacao: '140 km ÷ 10 L = 14 km/L.'
      },
      {
        enunciado: 'A razão entre o comprimento de um lápis (<strong>15 cm</strong>) e o de uma régua (<strong>30 cm</strong>) é:',
        opcoes: ['1 : 2', '2 : 1', '1 : 3', '3 : 5'],
        correta: 0,
        explicacao: '15 cm / 30 cm = 1 : 2.'
      },
      {
        enunciado: 'Na razão ' + fr('7', '5') + ', o número <strong>7</strong> e o número <strong>5</strong> são chamados, respectivamente, de:',
        opcoes: ['Antecedente e consequente', 'Consequente e antecedente', 'Extremo e produto', 'Divisor e quociente'],
        correta: 0,
        explicacao: 'Em uma razão a : b, o primeiro termo (a) é o antecedente e o segundo (b) é o consequente.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é a razão entre <strong>40 cm</strong> e <strong>2 m</strong> (na mesma unidade)?',
        opcoes: ['1 : 5', '20 : 1', '1 : 4', '2 : 5'],
        correta: 0,
        explicacao: 'Convertendo 2 m = 200 cm, temos 40 / 200 = 1 : 5.'
      },
      {
        enunciado: 'Um mapa está na escala <strong>1 : 500 000</strong>. Dois pontos distam <strong>4 cm</strong> no mapa. Qual é a distância real entre eles?',
        opcoes: ['20 km', '2 km', '200 km', '50 km'],
        correta: 0,
        explicacao: '4 × 500 000 cm = 2 000 000 cm = 20 km (dividindo por 100 000).'
      },
      {
        enunciado: 'Uma cidade possui <strong>45 000 habitantes</strong> em uma área de <strong>150 km<sup>2</sup></strong>. Qual é sua densidade demográfica?',
        opcoes: ['300 hab/km<sup>2</sup>', '30 hab/km<sup>2</sup>', '3 000 hab/km<sup>2</sup>', '150 hab/km<sup>2</sup>'],
        correta: 0,
        explicacao: 'Densidade demográfica = 45 000 ÷ 150 = 300 hab/km<sup>2</sup>.'
      },
      {
        enunciado: 'Em uma mistura de <strong>300 mL</strong> de concentrado com <strong>700 mL</strong> de água, qual é a <strong>porcentagem de concentrado</strong> no volume total?',
        opcoes: ['30%', '42,9%', '70%', '25%'],
        correta: 0,
        explicacao: 'Volume total = 300 + 700 = 1 000 mL; 300 / 1 000 = 30%.'
      },
      {
        enunciado: 'Um objeto de massa <strong>540 g</strong> ocupa volume de <strong>200 cm<sup>3</sup></strong>. Qual é sua densidade?',
        opcoes: ['2,7 g/cm<sup>3</sup>', '0,37 g/cm<sup>3</sup>', '27 g/cm<sup>3</sup>', '3,4 g/cm<sup>3</sup>'],
        correta: 0,
        explicacao: 'Densidade = massa ÷ volume = 540 ÷ 200 = 2,7 g/cm<sup>3</sup>.'
      },
      {
        enunciado: 'A distância real entre duas cidades é <strong>30 km</strong> e no mapa aparece com <strong>6 cm</strong>. Qual é a escala do mapa?',
        opcoes: ['1 : 500 000', '1 : 50 000', '1 : 5 000 000', '1 : 180 000'],
        correta: 0,
        explicacao: '30 km = 3 000 000 cm. Escala = 6 : 3 000 000 = 1 : 500 000.'
      },
      {
        enunciado: 'Um trem percorre <strong>150 km</strong> em <strong>2 h 30 min</strong>. Qual é sua velocidade média?',
        opcoes: ['60 km/h', '65 km/h', '75 km/h', '50 km/h'],
        correta: 0,
        explicacao: '2 h 30 min = 2,5 h. Velocidade média = 150 ÷ 2,5 = 60 km/h.'
      },
      {
        enunciado: 'A razão entre o preço de um caderno e o de uma caneta é <strong>5 : 2</strong>. Se a caneta custa <strong>R$ 6,00</strong>, quanto custa o caderno?',
        opcoes: ['R$ 15,00', 'R$ 12,00', 'R$ 18,00', 'R$ 10,00'],
        correta: 0,
        explicacao: 'Como 2 partes valem R$ 6,00, cada parte vale R$ 3,00; logo 5 partes = R$ 15,00.'
      },
      {
        enunciado: 'Qual é a razão entre <strong>15 minutos</strong> e <strong>1 hora</strong>?',
        opcoes: ['1 : 4', '1 : 6', '15 : 1', '1 : 3'],
        correta: 0,
        explicacao: '1 hora = 60 minutos; 15 / 60 = 1 : 4.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Para preparar <strong>700 mL</strong> de refresco na razão <strong>2 : 5</strong> (suco : água), quantos mL de suco concentrado são necessários?',
        opcoes: ['200 mL', '250 mL', '350 mL', '140 mL'],
        correta: 0,
        explicacao: 'Total de partes = 2 + 5 = 7. Cada parte vale 700 ÷ 7 = 100 mL; logo, suco = 2 × 100 = 200 mL.'
      },
      {
        enunciado: 'Na planta de uma casa na escala <strong>1 : 100</strong>, uma sala retangular mede <strong>4 cm por 6 cm</strong>. Qual é a <strong>área real</strong> dessa sala em m<sup>2</sup>?',
        opcoes: ['24 m<sup>2</sup>', '240 m<sup>2</sup>', '2 400 m<sup>2</sup>', '2,4 m<sup>2</sup>'],
        correta: 0,
        explicacao: 'Na escala 1 : 100, 1 cm = 1 m. As dimensões reais são 4 m e 6 m, logo Área = 4 × 6 = 24 m<sup>2</sup>.'
      },
      {
        enunciado: 'Um motorista percorreu <strong>120 km</strong> a <strong>60 km/h</strong> e depois <strong>120 km</strong> a <strong>40 km/h</strong>. Qual foi a velocidade média na viagem toda?',
        opcoes: ['48 km/h', '50 km/h', '52 km/h', '45 km/h'],
        correta: 0,
        explicacao: 'Tempos: 120 ÷ 60 = 2 h e 120 ÷ 40 = 3 h (total 5 h). Distância total = 240 km. Média = 240 ÷ 5 = 48 km/h.'
      },
      {
        enunciado: 'A razão entre as idades de Ana e Bia é <strong>3 : 5</strong>, e a soma das duas idades é <strong>32 anos</strong>. Qual é a idade de Bia?',
        opcoes: ['20 anos', '12 anos', '18 anos', '24 anos'],
        correta: 0,
        explicacao: '3 + 5 = 8 partes; cada parte vale 32 ÷ 8 = 4 anos. Bia tem 5 × 4 = 20 anos.'
      },
      {
        enunciado: 'A razão entre o comprimento e a largura de um terreno retangular é <strong>5 : 3</strong>. Sabendo que o perímetro mede <strong>64 m</strong>, qual é o comprimento?',
        opcoes: ['20 m', '12 m', '24 m', '40 m'],
        correta: 0,
        explicacao: 'Semiperímetro = 32 m = 5k + 3k = 8k ⇒ k = 4 m. Comprimento = 5 × 4 = 20 m.'
      },
      {
        enunciado: 'Uma maquete foi feita na escala <strong>1 : 50</strong>. Se a altura real de um prédio é <strong>18 m</strong>, qual é sua altura na maquete?',
        opcoes: ['36 cm', '18 cm', '90 cm', '3,6 cm'],
        correta: 0,
        explicacao: '18 m = 1 800 cm. Dividindo por 50: 1 800 ÷ 50 = 36 cm.'
      },
      {
        enunciado: 'Uma mistura de <strong>600 mL</strong> tem suco e água na razão <strong>1 : 2</strong>. Se acrescentarmos mais <strong>200 mL de água</strong>, qual será a nova razão suco : água?',
        opcoes: ['1 : 3', '1 : 4', '2 : 5', '1 : 2'],
        correta: 0,
        explicacao: 'Inicialmente há 200 mL de suco e 400 mL de água. Com +200 mL de água, temos 200 : 600 = 1 : 3.'
      },
      {
        enunciado: 'A razão entre as áreas de dois quadrados é <strong>9 : 16</strong>. Qual é a razão entre seus lados?',
        opcoes: ['3 : 4', '9 : 16', '3 : 8', '4 : 3'],
        correta: 0,
        explicacao: 'A razão entre as áreas é o quadrado da razão entre os lados: 3<sup>2</sup> : 4<sup>2</sup> = 9 : 16 ⇒ lados na razão 3 : 4.'
      },
      {
        enunciado: 'Um reservatório recebe água por uma torneira a <strong>12 L/min</strong> e esvazia por um ralo a <strong>4 L/min</strong>. Em quanto tempo o volume aumenta em <strong>240 L</strong>?',
        opcoes: ['30 min', '20 min', '15 min', '60 min'],
        correta: 0,
        explicacao: 'Vazão líquida = 12 − 4 = 8 L/min. Tempo = 240 ÷ 8 = 30 min.'
      }
    ]
  };

  function byId(id) {
    return document.getElementById(id);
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

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
    return fix.replace('.', ',');
  }

  function atualizarLabJarra() {
    var rngSuco = byId('rng-suco');
    var rngAgua = byId('rng-agua');
    if (!rngSuco || !rngAgua) return;

    var suco = parseInt(rngSuco.value, 10);
    var agua = parseInt(rngAgua.value, 10);
    var total = suco + agua;
    var d = mdc(suco, agua);
    var sIrr = suco / d;
    var aIrr = agua / d;
    var decimal = suco / agua;
    var pct = (total > 0) ? (suco / total) * 100 : 0;

    var elValSuco = byId('val-suco');
    var elValAgua = byId('val-agua');
    if (elValSuco) elValSuco.textContent = suco + ' mL';
    if (elValAgua) elValAgua.textContent = agua + ' mL';

    var elFrac = byId('jarra-fracao');
    if (elFrac) {
      elFrac.innerHTML =
        '<span class="frac"><span class="num">' + suco + ' mL</span><span class="den">' + agua + ' mL</span></span>' +
        '<span>=</span>' +
        '<span class="frac" style="color:var(--blue); font-weight:800;"><span class="num">' + sIrr + '</span><span class="den">' + aIrr + '</span></span>';
    }

    var elMdc = byId('jarra-mdc');
    if (elMdc) elMdc.innerHTML = 'Razão irredutível (MDC = <strong>' + d + '</strong>): <strong>' + sIrr + ' : ' + aIrr + '</strong>';
    var elDec = byId('jarra-decimal');
    if (elDec) elDec.innerHTML = 'Valor decimal aproximado (concentrado ÷ água): <strong>' + fmtBr(decimal, 2) + '</strong>';
    var elPct = byId('jarra-pct');
    if (elPct) elPct.textContent = 'Porcentagem de concentrado no volume total: ' + pct.toFixed(1).replace('.', ',') + '%';
    var elLeit = byId('jarra-leitura');
    if (elLeit) elLeit.textContent = 'Para cada ' + sIrr + ' parte(s) de concentrado, há ' + aIrr + ' parte(s) de água.';

    if (labJarraIniciado && ((sIrr === 8 && aIrr === 5) || (sIrr === 5 && aIrr === 8))) {
      if (window.CMAT_EGGS && typeof window.CMAT_EGGS.disparar === 'function') {
        window.CMAT_EGGS.disparar('ee-lab-razao-aurea');
      }
    }

    var hSuco = suco * 0.26;
    var hAgua = agua * 0.26;
    var ySuco = 290 - hSuco;
    var yTotal = 290 - (hSuco + hAgua);

    var cSuco = byId('camada-suco');
    var cAgua = byId('camada-agua');
    var lDiv = byId('linha-div-camadas');
    var tSuco = byId('txt-interno-suco');
    var tAgua = byId('txt-interno-agua');

    if (cSuco) {
      cSuco.setAttribute('y', ySuco.toFixed(1));
      cSuco.setAttribute('height', hSuco.toFixed(1));
    }
    if (cAgua) {
      cAgua.setAttribute('y', yTotal.toFixed(1));
      cAgua.setAttribute('height', hAgua.toFixed(1));
    }
    if (lDiv) {
      lDiv.setAttribute('y1', ySuco.toFixed(1));
      lDiv.setAttribute('y2', ySuco.toFixed(1));
    }
    if (tSuco) {
      tSuco.setAttribute('y', (ySuco + hSuco / 2).toFixed(1));
      tSuco.style.display = hSuco >= 18 ? 'block' : 'none';
    }
    if (tAgua) {
      tAgua.setAttribute('y', (yTotal + hAgua / 2).toFixed(1));
      tAgua.style.display = hAgua >= 18 ? 'block' : 'none';
    }

    // Proteção matemática contra sobreposição vertical dos marcadores à direita
    var yBoxTotal = yTotal;
    var yBoxSuco = ySuco;
    if (yBoxSuco - yBoxTotal < 34) {
      var meio = (yBoxTotal + yBoxSuco) / 2;
      yBoxTotal = Math.max(26, meio - 17);
      yBoxSuco = Math.min(290, yBoxTotal + 34);
    }

    var lTot = byId('linha-total');
    var bTot = byId('box-total');
    var txtTot = byId('txt-marc-total');
    if (lTot) {
      lTot.setAttribute('y1', yTotal.toFixed(1));
      lTot.setAttribute('y2', yBoxTotal.toFixed(1));
    }
    if (bTot) bTot.setAttribute('y', (yBoxTotal - 14).toFixed(1));
    if (txtTot) {
      txtTot.setAttribute('y', yBoxTotal.toFixed(1));
      txtTot.textContent = 'Volume Total: ' + total + ' mL';
    }

    var lSuc = byId('linha-suco');
    var bSuc = byId('box-suco');
    var txtSuc = byId('txt-marc-suco');
    if (lSuc) {
      lSuc.setAttribute('y1', ySuco.toFixed(1));
      lSuc.setAttribute('y2', yBoxSuco.toFixed(1));
    }
    if (bSuc) bSuc.setAttribute('y', (yBoxSuco - 14).toFixed(1));
    if (txtSuc) {
      txtSuc.setAttribute('y', yBoxSuco.toFixed(1));
      txtSuc.textContent = 'Concentrado: ' + suco + ' mL';
    }
  }

  function iniciarLabJarra() {
    var g = byId('escala-jarra');
    if (!g) return;

    var svgEscala = '';
    for (var ml = 0; ml <= 1000; ml += 50) {
      var y = 290 - ml * 0.26;
      var is100 = (ml % 100 === 0);
      var x1 = is100 ? 90 : 97;
      var stroke = is100 ? '#0f172a' : '#94a3b8';
      var sw = is100 ? 1.6 : 1;
      svgEscala += '<line x1="' + x1 + '" y1="' + y.toFixed(1) + '" x2="105" y2="' + y.toFixed(1) + '" stroke="' + stroke + '" stroke-width="' + sw + '"></line>';
      if (is100) {
        var lblMl = (ml === 1000) ? '1 000 mL' : (ml + ' mL');
        svgEscala += '<text x="84" y="' + y.toFixed(1) + '" text-anchor="end" dominant-baseline="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.2" font-weight="700" fill="#0f172a">' + lblMl + '</text>';
      }
    }
    g.innerHTML = svgEscala;

    var rngSuco = byId('rng-suco');
    var rngAgua = byId('rng-agua');
    function sincronizarAtalhosJarra() {
      var sAtual = rngSuco ? rngSuco.value : '';
      var aAtual = rngAgua ? rngAgua.value : '';
      document.querySelectorAll('.btn-atalho-jarra').forEach(function (b) {
        if (b.getAttribute('data-reset')) {
          b.classList.remove('ativo');
          return;
        }
        b.classList.toggle('ativo', b.getAttribute('data-s') === sAtual && b.getAttribute('data-a') === aAtual);
      });
    }

    if (rngSuco) rngSuco.addEventListener('input', function () { atualizarLabJarra(); sincronizarAtalhosJarra(); });
    if (rngAgua) rngAgua.addEventListener('input', function () { atualizarLabJarra(); sincronizarAtalhosJarra(); });

    document.querySelectorAll('.btn-atalho-jarra').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var s = btn.getAttribute('data-s');
        var a = btn.getAttribute('data-a');
        if (rngSuco && s !== null) rngSuco.value = s;
        if (rngAgua && a !== null) rngAgua.value = a;
        atualizarLabJarra();
        sincronizarAtalhosJarra();
      });
    });

    // Modo Alvo de Mistura
    var METAS_JARRA = [
      { rS: 1, rA: 3, total: 600 },
      { rS: 2, rA: 5, total: 700 },
      { rS: 2, rA: 3, total: 500 },
      { rS: 1, rA: 2, total: 450 },
      { rS: 3, rA: 2, total: 500 },
      { rS: 1, rA: 1, total: 800 },
      { rS: 3, rA: 4, total: 700 }
    ];
    var metaAtual = null;

    function sortearMetaJarra() {
      var prox = metaAtual;
      while (prox === metaAtual) {
        prox = METAS_JARRA[Math.floor(Math.random() * METAS_JARRA.length)];
      }
      metaAtual = prox;
      var elMeta = byId('jarra-desafio-meta');
      if (elMeta) {
        elMeta.innerHTML = 'Monte uma mistura na razão <strong>' + metaAtual.rS + ' : ' + metaAtual.rA + '</strong> (suco : água) com <strong>Volume Total = ' + metaAtual.total + ' mL</strong>.';
      }
      var elFb = byId('jarra-desafio-fb');
      if (elFb) elFb.textContent = '';
    }

    document.querySelectorAll('.btn-jarra-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-jarra-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pCtrl = byId('painel-jarra-controles');
        var pAlvo = byId('painel-jarra-alvo');
        var pDes = byId('painel-jarra-desafio');
        var wAt = byId('wrap-atalhos-jarra');
        if (pCtrl) pCtrl.style.display = (modo === 'desafio') ? 'none' : 'block';
        if (pAlvo) pAlvo.style.display = (modo === 'alvo') ? 'block' : 'none';
        if (wAt) wAt.style.display = (modo === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'alvo' && !metaAtual) sortearMetaJarra();
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'razao-desafio-box',
            top5ContainerId: 'razao-top5-box',
            idAtividade: 'lab-mod-01-02-razao',
            titulo: 'Desafio: Razão, Escala & Diluição',
            tituloTop5: 'Desafio de Razão (Mód. 1–2)',
            banco: BANCO_RAZAO,
            tema: 'claro'
          });
        }
      });
    });

    var btnSort = byId('btn-jarra-sortear');
    if (btnSort) btnSort.addEventListener('click', sortearMetaJarra);

    var btnConf = byId('btn-jarra-conferir');
    if (btnConf) {
      btnConf.addEventListener('click', function () {
        if (!metaAtual) return;
        var s = parseInt(rngSuco.value, 10);
        var a = parseInt(rngAgua.value, 10);
        var tot = s + a;
        var d = mdc(s, a);
        var sIrr = s / d;
        var aIrr = a / d;
        var elFb = byId('jarra-desafio-fb');
        if (sIrr === metaAtual.rS && aIrr === metaAtual.rA && tot === metaAtual.total) {
          elFb.style.color = 'var(--green)';
          elFb.textContent = 'Perfeito! ' + s + ' mL de suco + ' + a + ' mL de água = ' + tot + ' mL na razão exata ' + metaAtual.rS + ' : ' + metaAtual.rA + '.';
        } else if (sIrr === metaAtual.rS && aIrr === metaAtual.rA) {
          elFb.style.color = 'var(--blue)';
          elFb.textContent = 'A razão ' + metaAtual.rS + ' : ' + metaAtual.rA + ' está certa, mas o volume total atual é ' + tot + ' mL (meta: ' + metaAtual.total + ' mL).';
        } else if (tot === metaAtual.total) {
          elFb.style.color = 'var(--purple)';
          elFb.textContent = 'O volume total (' + tot + ' mL) está certo, mas a razão atual é ' + sIrr + ' : ' + aIrr + ' (meta: ' + metaAtual.rS + ' : ' + metaAtual.rA + ').';
        } else {
          elFb.style.color = 'var(--red)';
          elFb.textContent = 'Ainda não: atual = ' + sIrr + ' : ' + aIrr + ' (' + tot + ' mL). Ajuste suco e água para atingir ' + metaAtual.rS + ' : ' + metaAtual.rA + ' com ' + metaAtual.total + ' mL.';
        }
      });
    }

    atualizarLabJarra();
    sincronizarAtalhosJarra();
    labJarraIniciado = true;
  }

  document.addEventListener('DOMContentLoaded', iniciarLabJarra);

  window.CMAT_LAB_RAZAO = {
    BANCO_RAZAO: BANCO_RAZAO
  };
})();
