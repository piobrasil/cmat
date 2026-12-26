/* =========================================================================
   CMAT — Jogo do Grupo 1: Laboratório de Misturas (2D)
   Livro 1 • Grupo 1 • Capítulo 1 (Módulos 1 a 18)
   36 questões (12 Nível 1 + 12 Nível 2 + 12 Nível 3) • Rodadas 3-3-2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-01';
  var HISTORICO = { nivel1: [], nivel2: [], nivel3: [] };

  function opTxt(t) {
    return { tipo: 'txt', txt: String(t) };
  }
  function opFrac(num, den, pre, pos) {
    return { tipo: 'frac', num: String(num), den: String(den), pre: pre || '', pos: pos || '' };
  }
  function opPow(base, exp, pre, pos) {
    return { tipo: 'pow', base: String(base), exp: String(exp), pre: pre || '', pos: pos || '' };
  }

  function fr(n, d) {
    return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>';
  }

  // 36 questões do Capítulo 1 (Razão, Escala, Proporção, Regra de Três, Porcentagem e Variações)
  var BANCO_MISTURAS = {
    nivel1: [
      {
        enunciado: 'Uma mistura leva <strong>200 mL de suco</strong> e <strong>600 mL de água</strong>. Qual é a razão irredutível suco : água?',
        opcoes: [opTxt('1 : 3'), opTxt('1 : 4'), opTxt('2 : 3')],
        correta: 0,
        explicacao: 'Dividindo 200 e 600 pelo MDC = 200, obtemos 1 : 3.'
      },
      {
        enunciado: 'Em uma proporção ' + fr('3', '4') + ' = ' + fr('<span class="m-var">x</span>', '20') + ', qual é o valor de <span class="m-var">x</span>?',
        opcoes: [opTxt('15'), opTxt('12'), opTxt('16')],
        correta: 0,
        explicacao: '4x = 60 ⇒ x = 15.'
      },
      {
        enunciado: 'Um carro percorre <strong>180 km</strong> em <strong>3 horas</strong>. Qual é a velocidade média?',
        opcoes: [opTxt('60 km/h'), opTxt('54 km/h'), opTxt('90 km/h')],
        correta: 0,
        explicacao: '180 ÷ 3 = 60 km/h.'
      },
      {
        enunciado: 'Qual é o fator multiplicativo de um <strong>aumento de 15%</strong>?',
        opcoes: [opTxt('1,15'), opTxt('0,85'), opTxt('0,15')],
        correta: 0,
        explicacao: 'Aumento de 15% equivale a multiplicar por 1 + 0,15 = 1,15.'
      },
      {
        enunciado: 'Qual é o fator multiplicativo de um <strong>desconto de 20%</strong>?',
        opcoes: [opTxt('0,80'), opTxt('1,20'), opTxt('0,20')],
        correta: 0,
        explicacao: 'Desconto de 20% equivale a multiplicar por 1 − 0,20 = 0,80.'
      },
      {
        enunciado: 'Na lei <strong><span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>2</sup></strong>, ao dobrar <span class="m-var">x</span>, o valor de <span class="m-var">y</span> fica multiplicado por:',
        opcoes: [opTxt('4'), opTxt('2'), opTxt('8')],
        correta: 0,
        explicacao: 'Como 2<sup>2</sup> = 4, dobrar x multiplica y por 4.'
      },
      {
        enunciado: 'Se <strong>2 torneiras</strong> iguais enchem um tanque em <strong>8 h</strong>, em quantas horas <strong>4 torneiras</strong> enchem?',
        opcoes: [opTxt('4 h'), opTxt('16 h'), opTxt('6 h')],
        correta: 0,
        explicacao: 'Grandezas inversamente proporcionais: dobrando as torneiras, o tempo cai pela metade (4 h).'
      },
      {
        enunciado: 'Quanto vale <strong>25% de R$ 160,00</strong>?',
        opcoes: [opTxt('R$ 40,00'), opTxt('R$ 32,00'), opTxt('R$ 45,00')],
        correta: 0,
        explicacao: '25% é um quarto: 160 ÷ 4 = R$ 40,00.'
      },
      {
        enunciado: 'Qual é a forma simplificada da razão entre <strong>30 cm</strong> e <strong>1 m</strong>?',
        opcoes: [opTxt('3 : 10'), opTxt('30 : 1'), opTxt('3 : 100')],
        correta: 0,
        explicacao: '1 m = 100 cm; logo, 30 / 100 = 3 : 10.'
      },
      {
        enunciado: 'Na proporção ' + fr('5', '<span class="m-var">x</span>') + ' = ' + fr('15', '24') + ', qual é o valor de <span class="m-var">x</span>?',
        opcoes: [opTxt('8'), opTxt('12'), opTxt('6')],
        correta: 0,
        explicacao: '15x = 120 ⇒ x = 8.'
      },
      {
        enunciado: 'Na lei <strong><span class="m-var">y</span> = <span class="m-var">k</span> · <span class="m-var">x</span><sup>3</sup></strong>, ao dobrar <span class="m-var">x</span>, o valor de <span class="m-var">y</span> fica multiplicado por:',
        opcoes: [opTxt('8'), opTxt('6'), opTxt('4')],
        correta: 0,
        explicacao: 'Como 2<sup>3</sup> = 8, dobrar x multiplica y por 8.'
      },
      {
        enunciado: 'Se <strong>3 cadernos</strong> custam <strong>R$ 42,00</strong>, quanto custam <strong>5 cadernos</strong> iguais?',
        opcoes: [opTxt('R$ 70,00'), opTxt('R$ 60,00'), opTxt('R$ 75,00')],
        correta: 0,
        explicacao: 'Cada caderno custa R$ 14,00; 5 × 14 = R$ 70,00.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Um mapa tem escala <strong>1 : 250 000</strong>. Dois pontos distam <strong>4 cm</strong> no mapa. Qual é a distância real?',
        opcoes: [opTxt('10 km'), opTxt('1 km'), opTxt('100 km')],
        correta: 0,
        explicacao: '4 × 250 000 cm = 1 000 000 cm = 10 km.'
      },
      {
        enunciado: 'Um produto sofre <strong>+20%</strong> e depois <strong>−20%</strong>. Qual é a variação acumulada real?',
        opcoes: [opTxt('−4%'), opTxt('0%'), opTxt('+4%')],
        correta: 0,
        explicacao: '1,20 · 0,80 = 0,96 ⇒ redução real de 4%.'
      },
      {
        enunciado: 'Se <strong>6 operários</strong> fazem uma obra em <strong>12 dias</strong>, em quantos dias <strong>9 operários</strong> concluem?',
        opcoes: [opTxt('8 dias'), opTxt('18 dias'), opTxt('9 dias')],
        correta: 0,
        explicacao: 'Inversamente proporcionais: 6 × 12 = 9 × x ⇒ x = 8 dias.'
      },
      {
        enunciado: 'Uma mistura de <strong>700 mL</strong> tem razão <strong>2 : 5</strong> (suco : água). Qual é o volume de <strong>suco</strong>?',
        opcoes: [opTxt('200 mL'), opTxt('250 mL'), opTxt('350 mL')],
        correta: 0,
        explicacao: '2 + 5 = 7 partes; cada parte = 100 mL ⇒ suco = 200 mL.'
      },
      {
        enunciado: 'Dois <strong>aumentos sucessivos de 10%</strong> equivalem a um aumento único de:',
        opcoes: [opTxt('21%'), opTxt('20%'), opTxt('22%')],
        correta: 0,
        explicacao: '1,10 · 1,10 = 1,21 ⇒ aumento único de 21%.'
      },
      {
        enunciado: 'A <strong>80 km/h</strong> um ônibus faz um trajeto em <strong>6 h</strong>. A <strong>100 km/h</strong>, quanto tempo levará?',
        opcoes: [opTxt('4,8 h'), opTxt('7,5 h'), opTxt('5,0 h')],
        correta: 0,
        explicacao: '80 × 6 = 100 × x ⇒ x = 480 ÷ 100 = 4,8 h.'
      },
      {
        enunciado: 'Qual lei corresponde à <strong>variação com o inverso do quadrado</strong>?',
        opcoes: [opFrac('k', 'x²', 'y = '), opPow('x', '2', 'y = k · '), opFrac('k', 'x', 'y = ')],
        correta: 0,
        explicacao: 'No inverso do quadrado, y = k / x<sup>2</sup>.'
      },
      {
        enunciado: 'Após um <strong>desconto de 20%</strong>, uma jaqueta custou <strong>R$ 160,00</strong>. Qual era o preço original?',
        opcoes: [opTxt('R$ 200,00'), opTxt('R$ 192,00'), opTxt('R$ 180,00')],
        correta: 0,
        explicacao: '160 ÷ 0,80 = R$ 200,00.'
      },
      {
        enunciado: 'Resolva a proporção ' + fr('<span class="m-var">x</span> + 2', '6') + ' = ' + fr('5', '3') + ':',
        opcoes: [opTxt('x = 8'), opTxt('x = 10'), opTxt('x = 6')],
        correta: 0,
        explicacao: '3(x + 2) = 30 ⇒ x + 2 = 10 ⇒ x = 8.'
      },
      {
        enunciado: 'Um cubo de aresta <strong>2 m</strong> comporta <strong>8 000 L</strong>. Dobrando a aresta para <strong>4 m</strong>, qual será a capacidade?',
        opcoes: [opTxt('64 000 L'), opTxt('16 000 L'), opTxt('32 000 L')],
        correta: 0,
        explicacao: 'Variação do cubo: dobrar a aresta multiplica o volume por 2<sup>3</sup> = 8 ⇒ 64 000 L.'
      },
      {
        enunciado: 'Dois <strong>descontos sucessivos de 20% e 10%</strong> equivalem a um desconto único de:',
        opcoes: [opTxt('28%'), opTxt('30%'), opTxt('32%')],
        correta: 0,
        explicacao: '0,80 · 0,90 = 0,72 ⇒ desconto único de 28%.'
      },
      {
        enunciado: 'Na proporção inversa <strong><span class="m-var">x</span> · <span class="m-var">y</span> = 36</strong>, quando <span class="m-var">x</span> = 9, quanto vale <span class="m-var">y</span>?',
        opcoes: [opTxt('4'), opTxt('6'), opTxt('3')],
        correta: 0,
        explicacao: 'y = 36 ÷ 9 = 4.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Um produto subiu <strong>25%</strong>. Qual desconto sobre o novo preço faz voltar exatamente ao valor inicial?',
        opcoes: [opTxt('20%'), opTxt('25%'), opTxt('18%')],
        correta: 0,
        explicacao: '1,25 · 0,80 = 1 ⇒ desconto de 20%.'
      },
      {
        enunciado: '<strong>Composta:</strong> 4 máquinas em 6 h/dia produzem <strong>240 peças</strong>. Quantas peças fazem <strong>6 máquinas</strong> em <strong>5 h/dia</strong>?',
        opcoes: [opTxt('300 peças'), opTxt('360 peças'), opTxt('280 peças')],
        correta: 0,
        explicacao: '240 ÷ (4×6) = 10 peças por máquina-hora ⇒ 6 × 5 × 10 = 300 peças.'
      },
      {
        enunciado: 'A intensidade luminosa varia com ' + fr('1', '<span class="m-var">d</span><sup>2</sup>') + '. A <strong>2 m</strong> vale <strong>25 W/m<sup>2</sup></strong>. Quanto vale a <strong>5 m</strong>?',
        opcoes: [opTxt('4 W/m²'), opTxt('10 W/m²'), opTxt('5 W/m²')],
        correta: 0,
        explicacao: 'k = 25 · 2<sup>2</sup> = 100. A 5 m: 100 ÷ 5<sup>2</sup> = 4 W/m<sup>2</sup>.'
      },
      {
        enunciado: 'Um prêmio de <strong>R$ 1 200</strong> será dividido proporcionalmente a <strong>2, 3 e 5</strong>. Quanto recebe a maior parte?',
        opcoes: [opTxt('R$ 600'), opTxt('R$ 500'), opTxt('R$ 480')],
        correta: 0,
        explicacao: 'Total = 10 partes (R$ 120 cada); maior parte = 5 × 120 = R$ 600.'
      },
      {
        enunciado: 'Um quadrado teve cada lado aumentado em <strong>10%</strong>. Em quantos por cento aumentou sua <strong>área</strong>?',
        opcoes: [opTxt('21%'), opTxt('10%'), opTxt('20%')],
        correta: 0,
        explicacao: '(1,10)<sup>2</sup> = 1,21 ⇒ aumento de 21%.'
      },
      {
        enunciado: 'Qual lei descreve a tabela <strong>(1 ; 3)</strong>, <strong>(2 ; 12)</strong> e <strong>(3 ; 27)</strong>?',
        opcoes: [opPow('x', '2', 'y = 3 · '), opPow('x', '3', 'y = 3 · '), opTxt('y = 3 · x')],
        correta: 0,
        explicacao: '3·1<sup>2</sup> = 3, 3·2<sup>2</sup> = 12 e 3·3<sup>2</sup> = 27.'
      },
      {
        enunciado: 'Na planta em escala <strong>1 : 100</strong>, uma sala mede <strong>4 cm × 6 cm</strong>. Qual é a <strong>área real</strong>?',
        opcoes: [opPow('m', '2', '24 '), opPow('m', '2', '240 '), opPow('m', '2', '2 400 ')],
        correta: 0,
        explicacao: 'Na escala 1 : 100, 1 cm = 1 m ⇒ 4 m × 6 m = 24 m<sup>2</sup>.'
      },
      {
        enunciado: 'Resolva a proporção ' + fr('<span class="m-var">x</span> + 3', '<span class="m-var">x</span> − 1') + ' = ' + fr('5', '3') + ':',
        opcoes: [opTxt('x = 7'), opTxt('x = 5'), opTxt('x = 9')],
        correta: 0,
        explicacao: '3(x + 3) = 5(x − 1) ⇒ 3x + 9 = 5x − 5 ⇒ 2x = 14 ⇒ x = 7.'
      },
      {
        enunciado: 'Um carro faz <strong>120 km</strong> a <strong>60 km/h</strong> e volta <strong>120 km</strong> a <strong>40 km/h</strong>. Qual é a velocidade média total?',
        opcoes: [opTxt('48 km/h'), opTxt('50 km/h'), opTxt('45 km/h')],
        correta: 0,
        explicacao: 'Tempos: 2 h + 3 h = 5 h. Distância total = 240 km. Média = 240 ÷ 5 = 48 km/h.'
      },
      {
        enunciado: '<strong>Composta:</strong> 3 impressoras imprimem <strong>900 pág</strong> em <strong>2 h</strong>. Em quantas horas <strong>5 impressoras</strong> imprimem <strong>3 000 pág</strong>?',
        opcoes: [opTxt('4 horas'), opTxt('3 horas'), opTxt('5 horas')],
        correta: 0,
        explicacao: '150 pág/h por impressora ⇒ 5 impressoras fazem 750 pág/h ⇒ 3 000 ÷ 750 = 4 h.'
      },
      {
        enunciado: 'Uma mistura de <strong>600 mL</strong> (razão <strong>1 : 2</strong> suco : água) recebe mais <strong>200 mL de água</strong>. Qual é a nova razão?',
        opcoes: [opTxt('1 : 3'), opTxt('1 : 4'), opTxt('2 : 5')],
        correta: 0,
        explicacao: 'Inicial: 200 mL suco e 400 mL água. Com +200 mL de água: 200 : 600 = 1 : 3.'
      },
      {
        enunciado: 'Um retângulo teve a base aumentada em <strong>20%</strong> e a altura reduzida em <strong>10%</strong>. O que ocorreu com sua área?',
        opcoes: [opTxt('Aumentou 8%'), opTxt('Aumentou 10%'), opTxt('Diminuiu 8%')],
        correta: 0,
        explicacao: '1,20 · 0,90 = 1,08 ⇒ aumento de 8%.'
      }
    ]
  };

  var VEL_CONFIG = {
    1: { duracao: 24, mult: 1.0,  rotulo: '1 — Tranquila • Bônus ×1' },
    2: { duracao: 18, mult: 1.25, rotulo: '2 — Calma • Bônus ×1,25' },
    3: { duracao: 13, mult: 1.5,  rotulo: '3 — Média • Bônus ×1,5' },
    4: { duracao: 9.5, mult: 2.0, rotulo: '4 — Rápida • Bônus ×2' },
    5: { duracao: 7.0, mult: 2.5, rotulo: '5 — Turbo • Bônus ×2,5' }
  };

  var CORES_FRASCOS = [
    { liq: '#7c3aed', liqClaro: '#a78bfa', borda: '#c4b5fd', glow: 'rgba(124, 58, 237, 0.35)' },
    { liq: '#0284c7', liqClaro: '#38bdf8', borda: '#7dd3fc', glow: 'rgba(2, 132, 199, 0.35)' },
    { liq: '#059669', liqClaro: '#34d399', borda: '#6ee7b7', glow: 'rgba(5, 150, 105, 0.35)' }
  ];

  var canvas, ctx, W = 820, H = 400;
  var estado = 'inicio'; // inicio | jogando | despejando | pausado | fim
  var nivelVel = 2;
  var somAtivo = true;
  var audioCtx = null;

  var rodada = [];
  var idxAtual = 0;
  var vidas = 3;
  var pontos = 0;
  var acertos = 0;
  var combo = 0;
  var frascoSel = 1; // 0, 1, 2
  var carrinhoX = 0;
  var tempoRestante = 18;
  var tempoMax = 18;
  var multEtapa = 1.25;
  var animDespejo = 0;
  var despejoResultado = null; // 'acerto' | 'erro'
  var flashCor = null;
  var flashTempo = 0;
  var particulas = [];
  var bolhas = [];
  var popups = [];
  var ultimoTs = 0;
  var tempoGlobal = 0;

  function byId(id) { return document.getElementById(id); }

  function embaralhar(arr) {
    var c = arr.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = c[i]; c[i] = c[j]; c[j] = t;
    }
    return c;
  }

  function sortearSemRepetir(chave, total, qtd) {
    var usados = HISTORICO[chave] || [];
    var disp = [];
    for (var i = 0; i < total; i++) {
      if (usados.indexOf(i) === -1) disp.push(i);
    }
    var esc = [];
    if (disp.length >= qtd) {
      esc = embaralhar(disp).slice(0, qtd);
      HISTORICO[chave] = usados.concat(esc);
    } else {
      esc = embaralhar(disp);
      var faltam = qtd - esc.length;
      var novoPool = [];
      for (var k = 0; k < total; k++) {
        if (esc.indexOf(k) === -1) novoPool.push(k);
      }
      var extras = embaralhar(novoPool).slice(0, faltam);
      esc = esc.concat(extras);
      HISTORICO[chave] = extras.slice();
    }
    return esc;
  }

  function montarRodada() {
    var i1 = sortearSemRepetir('nivel1', BANCO_MISTURAS.nivel1.length, 3);
    var i2 = sortearSemRepetir('nivel2', BANCO_MISTURAS.nivel2.length, 3);
    var i3 = sortearSemRepetir('nivel3', BANCO_MISTURAS.nivel3.length, 2);
    var lista = [];
    i1.forEach(function (i) { lista.push({ nivel: 1, q: BANCO_MISTURAS.nivel1[i] }); });
    i2.forEach(function (i) { lista.push({ nivel: 2, q: BANCO_MISTURAS.nivel2[i] }); });
    i3.forEach(function (i) { lista.push({ nivel: 3, q: BANCO_MISTURAS.nivel3[i] }); });

    return lista.map(function (entry) {
      var ordem = embaralhar([0, 1, 2]);
      return {
        nivel: entry.nivel,
        enunciado: entry.q.enunciado,
        opcoes: ordem.map(function (idx) { return entry.q.opcoes[idx]; }),
        correta: ordem.indexOf(entry.q.correta),
        explicacao: entry.q.explicacao
      };
    });
  }

  function tocarSom(tipo) {
    if (!somAtivo) return;
    try {
      if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (!audioCtx) return;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      var agora = audioCtx.currentTime;
      if (tipo === 'acerto') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, agora);
        osc.frequency.exponentialRampToValueAtTime(880, agora + 0.16);
        gain.gain.setValueAtTime(0.14, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.24);
        osc.start(agora); osc.stop(agora + 0.25);
      } else if (tipo === 'erro') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, agora);
        osc.frequency.linearRampToValueAtTime(130, agora + 0.22);
        gain.gain.setValueAtTime(0.11, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.26);
        osc.start(agora); osc.stop(agora + 0.27);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, agora);
        gain.gain.setValueAtTime(0.06, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.08);
        osc.start(agora); osc.stop(agora + 0.09);
      }
    } catch (e) {}
  }

  function centroFrascoX(idx) {
    return W * (0.22 + idx * 0.28);
  }

  function atualizarBotoesFrasco() {
    document.querySelectorAll('[data-frasco]').forEach(function (b) {
      b.classList.toggle('ativa', parseInt(b.getAttribute('data-frasco'), 10) === frascoSel);
    });
  }

  function selecionarFrasco(idx) {
    frascoSel = Math.max(0, Math.min(2, idx));
    atualizarBotoesFrasco();
    tocarSom('clique');
  }

  function atualizarHUD() {
    var elEt = byId('jogo-hud-etapa');
    var elVd = byId('jogo-hud-vidas');
    var elPt = byId('jogo-hud-pontos');
    if (elEt) elEt.textContent = Math.min(idxAtual + 1, rodada.length || 8) + ' / ' + (rodada.length || 8);
    if (elVd) elVd.textContent = '🧪 ' + vidas + '/3';
    if (elPt) elPt.textContent = pontos + ' pts';
  }

  function atualizarMissao() {
    var el = byId('jogo-missao-texto');
    if (!el) return;
    if (rodada[idxAtual]) {
      el.innerHTML = rodada[idxAtual].enunciado;
    } else {
      el.innerHTML = 'Prepare os frascos e clique em <strong>Iniciar Experimento</strong>!';
    }
  }

  function criarBolhas() {
    bolhas = [];
    for (var f = 0; f < 3; f++) {
      for (var i = 0; i < 6; i++) {
        bolhas.push({
          frasco: f,
          rx: (Math.random() - 0.5) * 68,
          y: Math.random(),
          r: 2.2 + Math.random() * 3.2,
          v: 0.22 + Math.random() * 0.32
        });
      }
    }
  }

  function criarParticulas(x, y, cor) {
    for (var i = 0; i < 24; i++) {
      var ang = Math.random() * Math.PI * 2;
      var vel = 55 + Math.random() * 140;
      particulas.push({
        x: x, y: y,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel - 40,
        r: 2.5 + Math.random() * 4,
        cor: cor,
        vida: 0.75 + Math.random() * 0.35
      });
    }
  }

  var modoTreino = false;
  function iniciarPartida() {
    modoTreino = !!(window.CMAT_PERFIL && typeof window.CMAT_PERFIL.obterStatusConsecutivas === 'function' && window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO).bloqueado);
    rodada = montarRodada();
    idxAtual = 0;
    vidas = 3;
    pontos = 0;
    acertos = 0;
    combo = 0;
    frascoSel = 1;
    carrinhoX = centroFrascoX(1);
    tempoMax = VEL_CONFIG[nivelVel].duracao;
    multEtapa = VEL_CONFIG[nivelVel].mult;
    tempoRestante = tempoMax;
    particulas = [];
    popups = [];
    flashCor = null;
    flashTempo = 0;
    estado = 'jogando';
    var ov = byId('jogo-overlay');
    if (ov) {
      ov.classList.add('oculto');
      ov.style.display = 'none';
    }
    var btnP = byId('btn-jogo-pausa');
    if (btnP) btnP.textContent = 'Pausar';
    atualizarBotoesFrasco();
    atualizarHUD();
    atualizarMissao();
  }

  function acionarDespejo(porTempo) {
    if (estado !== 'jogando') return;
    var q = rodada[idxAtual];
    if (!q) return;

    estado = 'despejando';
    animDespejo = 0;
    var acertou = !porTempo && (frascoSel === q.correta);
    despejoResultado = acertou ? 'acerto' : 'erro';

    var fx = centroFrascoX(frascoSel);
    if (acertou) {
      acertos += 1;
      combo += 1;
      var base = q.nivel === 1 ? 100 : (q.nivel === 2 ? 140 : 180);
      var fracTempo = Math.max(0, Math.min(1, tempoRestante / tempoMax));
      var bonusReflexo = Math.round(fracTempo * 120);
      var bonusCombo = Math.max(0, (combo - 1) * 20);
      var ganho = Math.round((base + bonusCombo) * multEtapa) + bonusReflexo;
      pontos += ganho;
      flashCor = 'rgba(16, 185, 129, 0.22)';
      flashTempo = 0.45;
      tocarSom('acerto');
      criarParticulas(fx, H - 72, '#34d399');
      popups.push({
        x: fx, y: H - 105,
        txt: '+' + ganho + ' pts' + (bonusReflexo > 25 ? ' (⚡+' + bonusReflexo + ')' : ''),
        cor: '#34d399', vida: 1.35
      });
    } else {
      vidas -= 1;
      combo = 0;
      flashCor = 'rgba(239, 68, 68, 0.25)';
      flashTempo = 0.5;
      tocarSom('erro');
      criarParticulas(fx, H - 72, '#f87171');
      popups.push({
        x: fx, y: H - 105,
        txt: porTempo ? 'Tempo esgotado!' : 'Mistura incorreta!',
        cor: '#f87171', vida: 1.35
      });
      if (window.CMAT && window.CMAT.mostrarAviso) {
        window.CMAT.mostrarAviso('Dica: ' + q.explicacao.replace(/<[^>]+>/g, ''));
      }
    }
    atualizarHUD();
  }

  function avancarEtapa() {
    idxAtual += 1;
    if (vidas <= 0 || idxAtual >= rodada.length) {
      finalizarPartida();
      return;
    }
    tempoMax = VEL_CONFIG[nivelVel].duracao;
    multEtapa = VEL_CONFIG[nivelVel].mult;
    tempoRestante = tempoMax;
    estado = 'jogando';
    atualizarHUD();
    atualizarMissao();
  }

  function finalizarPartida() {
    estado = 'fim';
    var total = rodada.length || 8;
    var pct = Math.round((acertos / total) * 100);
    var estrelas = pct >= 90 ? 3 : (pct >= 65 ? 2 : (pct >= 40 ? 1 : 0));

    var statusCons = { jogadas: 1, limite: 3, restantes: 2, bloqueado: false, minutosRestantes: 0 };
    if (modoTreino) {
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.obterStatusConsecutivas === 'function') {
        statusCons = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      }
    } else {
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.registrarPontuacao === 'function') {
        var res = window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, {
          pontos: pontos,
          acertos: acertos,
          total: total
        });
        if (res && typeof res.estrelas === 'number') estrelas = res.estrelas;
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, {
          titulo: 'Laboratório de Misturas (Grupo 1)',
          tema: 'escuro'
        });
      }
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.registrarPartidaConsecutiva === 'function') {
        statusCons = window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO);
      }
    }

    var ov = byId('jogo-overlay');
    var card = byId('jogo-overlay-card');
    if (ov && card) {
      var st = '';
      for (var i = 0; i < 3; i++) st += (i < estrelas ? '★' : '☆');
      var minRest = statusCons.minutosRestantes || 30;
      var avisoCons = modoTreino
        ? '<p style="font-size:0.84rem; color:#fde047; font-weight:700; margin:0 0 0.85rem;">Modo Treino Livre! Esta rodada não alterou estrelas nem ranking — volta a valer em ~' + minRest + ' min.</p>'
        : (statusCons.bloqueado
            ? '<p style="font-size:0.84rem; color:#fde047; font-weight:700; margin:0 0 0.85rem;">Você completou 3 rodadas valendo! As próximas entram em Modo Treino Livre (volta a valer em ~' + minRest + ' min).</p>'
            : '');
      var btnNovoHtml = '<button id="btn-jogo-novo" type="button" class="btn-arena ciano" style="width:auto; padding:0.68rem 1.25rem;">' + (statusCons.bloqueado ? 'Treinar em Modo Livre!' : 'Nova Rodada!') + '</button>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Experimento Concluído</span>' +
        '<h2 style="font-size:1.35rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">' + (vidas > 0 ? 'Fórmulas Dominadas!' : 'Os frascos acabaram!') + '</h2>' +
        '<div style="font-size:1.6rem; color:#facc15; letter-spacing:0.15rem; margin:0.25rem 0;">' + st + '</div>' +
        '<p style="font-size:0.9rem; color:#cbd5e1; margin-bottom:0.85rem;">Você acertou <strong>' + acertos + ' de ' + total + '</strong> misturas e somou <strong style="color:#34d399;">' + pontos + ' pontos</strong>.</p>' +
        avisoCons +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">' +
          btnNovoHtml +
          '<a href="revisao-cap-01.html" class="btn-arena esmeralda" style="width:auto; padding:0.68rem 1.1rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
        '</div>';
      ov.classList.remove('oculto');
      ov.style.display = 'flex';
      var btnN = byId('btn-jogo-novo');
      if (btnN) btnN.addEventListener('click', iniciarPartida);
    }
  }

  function mostrarTelaInicial() {
    var ov = byId('jogo-overlay');
    var card = byId('jogo-overlay-card');
    if (!ov || !card) return;
    card.innerHTML =
      '<span class="fase-tag ciano">Jogo do Grupo 1 • 2D</span>' +
      '<h2 style="font-size:1.38rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">Laboratório de Misturas</h2>' +
      '<p style="font-size:0.88rem; color:#cbd5e1; margin-bottom:0.95rem;">Leia a fórmula na bancada acima, escolha o <strong>Frasco correto (1, 2 ou 3)</strong> clicando no frasco ou usando as teclas <strong>1, 2, 3</strong> e clique em <strong>Despejar Frasco</strong> para ganhar bônus de velocidade e reflexo!</p>' +
      '<button id="btn-jogo-iniciar" type="button" class="btn-arena ciano" style="width:auto; padding:0.75rem 1.5rem;">Iniciar Experimento →</button>';
    ov.classList.remove('oculto');
    ov.style.display = 'flex';
    var btnI = byId('btn-jogo-iniciar');
    if (btnI) btnI.addEventListener('click', iniciarPartida);
  }

  /* ==================== RENDERIZADOR MATEMÁTICO NO CANVAS ==================== */
  function desenharExpressaoCanvas(c, xCenter, yCenter, op) {
    c.save();
    c.fillStyle = '#ffffff';
    c.textBaseline = 'middle';

    if (!op || op.tipo === 'txt') {
      var txt = op ? op.txt : '';
      var tam = txt.length > 12 ? 15 : (txt.length > 8 ? 17 : 19);
      c.font = '800 ' + tam + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      c.textAlign = 'center';
      c.fillText(txt, xCenter, yCenter);
      c.restore();
      return;
    }

    if (op.tipo === 'pow') {
      var fBase = '800 17px Georgia, "Times New Roman", serif';
      var fExp = '800 11.5px Georgia, "Times New Roman", serif';
      c.textAlign = 'left';
      c.font = fBase;
      var wPre = op.pre ? c.measureText(op.pre).width : 0;
      var wBase = c.measureText(op.base).width;
      c.font = fExp;
      var wExp = c.measureText(op.exp).width;
      c.font = fBase;
      var wPos = op.pos ? c.measureText(op.pos).width : 0;
      var x0 = xCenter - (wPre + wBase + wExp + wPos) / 2;
      if (op.pre) c.fillText(op.pre, x0, yCenter);
      c.fillText(op.base, x0 + wPre, yCenter);
      c.font = fExp;
      c.fillText(op.exp, x0 + wPre + wBase + 1, yCenter - 7);
      if (op.pos) {
        c.font = fBase;
        c.fillText(op.pos, x0 + wPre + wBase + wExp + 2, yCenter);
      }
      c.restore();
      return;
    }

    if (op.tipo === 'frac') {
      var fPre = '800 16px Georgia, "Times New Roman", serif';
      var fNum = '800 15px Georgia, "Times New Roman", serif';
      c.font = fPre;
      var wP = op.pre ? c.measureText(op.pre).width : 0;
      var wS = op.pos ? c.measureText(op.pos).width : 0;
      c.font = fNum;
      var wF = Math.max(c.measureText(op.num).width, c.measureText(op.den).width, 22) + 8;
      var sx = xCenter - (wP + wF + wS) / 2;
      c.textAlign = 'left';
      if (op.pre) {
        c.font = fPre;
        c.fillText(op.pre, sx, yCenter);
      }
      var fcx = sx + wP + wF / 2;
      c.font = fNum;
      c.textAlign = 'center';
      c.fillText(op.num, fcx, yCenter - 10);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(fcx - wF / 2 + 2, yCenter);
      c.lineTo(fcx + wF / 2 - 2, yCenter);
      c.stroke();
      c.fillText(op.den, fcx, yCenter + 11);
      if (op.pos) {
        c.font = fPre;
        c.textAlign = 'left';
        c.fillText(op.pos, sx + wP + wF + 2, yCenter);
      }
      c.restore();
    }
  }

  function desenharCena(dt) {
    if (!ctx) return;

    // Fundo da bancada
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Malha sutil de laboratório
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (var gx = 40; gx < W; gx += 40) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    for (var gy = 40; gy < H; gy += 40) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    // Barra de tempo/pressão no topo
    var fracT = tempoMax > 0 ? Math.max(0, Math.min(1, tempoRestante / tempoMax)) : 1;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(28, 16, W - 56, 12);
    ctx.fillStyle = fracT > 0.45 ? '#22d3ee' : (fracT > 0.22 ? '#f59e0b' : '#ef4444');
    ctx.fillRect(28, 16, (W - 56) * fracT, 12);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(28, 16, W - 56, 12);

    // Tubulação superior
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(centroFrascoX(0), 46);
    ctx.lineTo(centroFrascoX(2), 46);
    ctx.stroke();

    // 3 Frascos Reagentes
    var qAtual = rodada[idxAtual];
    var fW = Math.min(148, Math.floor(W * 0.25)), fH = 144, fY = 66;

    for (var i = 0; i < 3; i++) {
      var cx = centroFrascoX(i);
      var fx = cx - fW / 2;
      var ativo = (i === frascoSel);
      var cor = CORES_FRASCOS[i];

      // Conexão com tubo superior
      ctx.strokeStyle = ativo ? cor.borda : '#475569';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, 46);
      ctx.lineTo(cx, fY - 6);
      ctx.stroke();

      // Brilho de seleção
      if (ativo) {
        ctx.save();
        ctx.shadowColor = cor.liqClaro;
        ctx.shadowBlur = 18;
        ctx.strokeStyle = cor.borda;
        ctx.lineWidth = 3;
        ctx.strokeRect(fx - 4, fY - 4, fW + 8, fH + 8);
        ctx.restore();
      }

      // Corpo de vidro do frasco
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.strokeStyle = ativo ? cor.borda : '#475569';
      ctx.lineWidth = ativo ? 2.5 : 1.6;
      ctx.beginPath();
      ctx.rect(fx, fY, fW, fH);
      ctx.fill();
      ctx.stroke();

      // Líquido animado com onda suave
      var liqH = 88;
      var liqTop = fY + fH - liqH;
      ctx.save();
      ctx.beginPath();
      ctx.rect(fx + 2, fY + 2, fW - 4, fH - 4);
      ctx.clip();

      ctx.fillStyle = cor.liq;
      ctx.beginPath();
      ctx.moveTo(fx, fY + fH);
      for (var wx = 0; wx <= fW; wx += 8) {
        var wy = liqTop + Math.sin(tempoGlobal * 3.4 + wx * 0.06 + i * 2) * 4;
        ctx.lineTo(fx + wx, wy);
      }
      ctx.lineTo(fx + fW, fY + fH);
      ctx.closePath();
      ctx.fill();

      // Bolhas subindo
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      bolhas.forEach(function (b) {
        if (b.frasco !== i) return;
        var by = fY + fH - 6 - b.y * (liqH - 14);
        ctx.beginPath();
        ctx.arc(cx + b.rx, by, b.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Etiqueta superior do frasco
      ctx.fillStyle = ativo ? '#ecfdf5' : '#cbd5e1';
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('FRASCO ' + (i + 1), cx, fY + 18);

      // Expressão matemática da opção
      if (qAtual && qAtual.opcoes[i]) {
        desenharExpressaoCanvas(ctx, cx, fY + fH - 42, qAtual.opcoes[i]);
      }

      // Bico de despejo inferior
      ctx.fillStyle = ativo ? cor.liqClaro : '#64748b';
      ctx.fillRect(cx - 8, fY + fH, 16, 12);
    }

    // Jato de líquido durante animação de despejo
    if (estado === 'despejando') {
      var jx = centroFrascoX(frascoSel);
      var corJ = CORES_FRASCOS[frascoSel].liqClaro;
      ctx.fillStyle = corJ;
      var jH = Math.min(1, animDespejo * 3.5) * (H - 95 - (fY + fH + 12));
      ctx.fillRect(jx - 6, fY + fH + 12, 12, jH);
    }

    // Trilho da esteira inferior
    ctx.fillStyle = '#334155';
    ctx.fillRect(28, H - 46, W - 56, 10);

    // Carrinho / Caldeirão de Mistura que desliza até o frasco selecionado
    var alvoX = centroFrascoX(frascoSel);
    carrinhoX += (alvoX - carrinhoX) * Math.min(1, dt * 12);

    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.rect(carrinhoX - 54, H - 102, 108, 56);
    ctx.fill();
    ctx.stroke();

    // Avatar do aluno no carrinho
    if (window.CMAT_PERFIL && window.CMAT_PERFIL.desenharAvatarCanvas) {
      var perfilAtual = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, carrinhoX, H - 74, 18, perfilAtual.skin, perfilAtual.cor);
    } else {
      ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🧪', carrinhoX, H - 74);
    }

    // Rodinhas
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.arc(carrinhoX - 32, H - 41, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(carrinhoX + 32, H - 41, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Partículas
    particulas.forEach(function (p) {
      ctx.fillStyle = p.cor;
      ctx.globalAlpha = Math.max(0, Math.min(1, p.vida));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Popups de pontuação
    popups.forEach(function (pp) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pp.vida));
      ctx.font = '800 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = pp.cor;
      ctx.fillText(pp.txt, pp.x, pp.y);
      ctx.restore();
    });

    // Flash de feedback
    if (flashTempo > 0 && flashCor) {
      ctx.fillStyle = flashCor;
      ctx.fillRect(0, 0, W, H);
    }

    // Marca d'água obrigatória
    ctx.save();
    ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 14, H - 10);
    ctx.restore();
  }

  function loop(ts) {
    if (!ultimoTs) ultimoTs = ts;
    var dt = Math.min(0.05, (ts - ultimoTs) / 1000);
    ultimoTs = ts;

    if (estado !== 'pausado') {
      tempoGlobal += dt;
      bolhas.forEach(function (b) {
        b.y += b.v * dt;
        if (b.y > 1) b.y = 0;
      });
    }

    if (estado === 'jogando') {
      tempoRestante -= dt;
      if (tempoRestante <= 0) {
        tempoRestante = 0;
        acionarDespejo(true);
      }
    } else if (estado === 'despejando') {
      animDespejo += dt;
      if (animDespejo >= 0.65) {
        avancarEtapa();
      }
    }

    if (flashTempo > 0) flashTempo = Math.max(0, flashTempo - dt);

    for (var i = particulas.length - 1; i >= 0; i--) {
      var p = particulas[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
      p.vida -= dt;
      if (p.vida <= 0) particulas.splice(i, 1);
    }
    for (var j = popups.length - 1; j >= 0; j--) {
      var pp = popups[j];
      pp.y -= 36 * dt;
      pp.vida -= dt;
      if (pp.vida <= 0) popups.splice(j, 1);
    }

    desenharCena(dt);
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(loop);
    }
  }

  function ajustarCanvas() {
    if (!canvas) return;
    var wrap = canvas.parentElement;
    var cw = wrap ? wrap.clientWidth : 760;
    W = Math.max(320, cw || 760);
    H = Math.max(320, Math.round(W * (400 / 760)));
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (carrinhoX === 0) carrinhoX = centroFrascoX(frascoSel);
  }

  function iniciarJogo() {
    canvas = byId('canvas-lab-misturas');
    if (!canvas) return;

    criarBolhas();
    ajustarCanvas();
    mostrarTelaInicial();

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, {
        titulo: 'Laboratório de Misturas (Grupo 1)',
        tema: 'escuro'
      });
    }

    var rngVel = byId('rng-jogo-vel');
    var valVel = byId('val-jogo-vel');
    if (rngVel) {
      rngVel.addEventListener('input', function () {
        nivelVel = parseInt(rngVel.value, 10) || 2;
        if (valVel && VEL_CONFIG[nivelVel]) valVel.textContent = VEL_CONFIG[nivelVel].rotulo;
      });
    }

    var btnSom = byId('btn-jogo-som');
    if (btnSom) {
      btnSom.addEventListener('click', function () {
        somAtivo = !somAtivo;
        btnSom.textContent = somAtivo ? 'Som: ON' : 'Som: OFF';
      });
    }

    var btnPausa = byId('btn-jogo-pausa');
    if (btnPausa) {
      btnPausa.addEventListener('click', function () {
        if (estado === 'jogando') {
          estado = 'pausado';
          btnPausa.textContent = 'Retomar';
        } else if (estado === 'pausado') {
          estado = 'jogando';
          btnPausa.textContent = 'Pausar';
        }
      });
    }

    document.querySelectorAll('[data-frasco]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-frasco'), 10);
        selecionarFrasco(idx);
      });
    });

    var btnDesp = byId('btn-jogo-despejar');
    if (btnDesp) btnDesp.addEventListener('click', function () { acionarDespejo(false); });

    canvas.addEventListener('click', function (ev) {
      if (estado !== 'jogando') return;
      var rect = canvas.getBoundingClientRect();
      var x = (ev.clientX - rect.left) * (W / (rect.width || W));
      var melhor = 0, distMin = Infinity;
      for (var i = 0; i < 3; i++) {
        var d = Math.abs(x - centroFrascoX(i));
        if (d < distMin) { distMin = d; melhor = i; }
      }
      if (melhor === frascoSel) {
        acionarDespejo(false);
      } else {
        selecionarFrasco(melhor);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (estado !== 'jogando') return;
      if (ev.key === '1') selecionarFrasco(0);
      else if (ev.key === '2') selecionarFrasco(1);
      else if (ev.key === '3') selecionarFrasco(2);
      else if (ev.key === 'ArrowLeft') selecionarFrasco(frascoSel - 1);
      else if (ev.key === 'ArrowRight') selecionarFrasco(frascoSel + 1);
      else if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        acionarDespejo();
      }
    });

    window.addEventListener('resize', ajustarCanvas);
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }

  document.addEventListener('DOMContentLoaded', iniciarJogo);

  window.CMAT_JOGO_G1 = {
    BANCO_MISTURAS: BANCO_MISTURAS,
    VEL_CONFIG: VEL_CONFIG,
    montarRodada: montarRodada
  };
})();
