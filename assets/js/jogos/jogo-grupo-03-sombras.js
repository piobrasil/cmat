/* =========================================================================
   CMAT — Jogo do Grupo 3: Sombras e Escalas (2D)
   Livro 3 • Grupo 3 • Capítulos 4, 5 e 6 (Isometrias, Semelhança e Tales)
   36 questões (12 Nível 1 + 12 Nível 2 + 12 Nível 3) • Rodadas 3-3-2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-03';
  var HISTORICO = { nivel1: [], nivel2: [], nivel3: [] };

  function opTxt(t) { return { tipo: 'txt', txt: String(t) }; }
  function opPow(base, exp, pre, pos) { return { tipo: 'pow', base: String(base), exp: String(exp), pre: pre || '', pos: pos || '' }; }
  function opFrac(num, den, pre, pos) { return { tipo: 'frac', num: String(num), den: String(den), pre: pre || '', pos: pos || '' }; }

  // 36 questões do Grupo 3 (Caps. 4, 5 e 6)
  var BANCO_SOMBRAS = {
    nivel1: [
      {
        enunciado: 'Um poste projeta sombra de <strong>8 m</strong> enquanto uma vara de <strong>2 m</strong> projeta sombra de <strong>1 m</strong>. Qual é a altura do poste?',
        opcoes: [opTxt('16 m'), opTxt('12 m'), opTxt('4 m')],
        correta: 0,
        explicacao: 'h/8 = 2/1 ⇒ h = 16 m.'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>P(4, 3)</strong> após uma <strong>reflexão no eixo y</strong>?',
        opcoes: [opTxt('P\'(−4, 3)'), opTxt('P\'(4, −3)'), opTxt('P\'(−4, −3)')],
        correta: 0,
        explicacao: 'Na reflexão pelo eixo y, troca-se apenas o sinal de x: (4, 3) → (−4, 3).'
      },
      {
        enunciado: 'Com centro em <strong>O(0, 0)</strong> e homotetia <strong><span class="m-var">k</span> = 3</strong>, qual é a imagem do ponto <strong>A(2, 5)</strong>?',
        opcoes: [opTxt('A\'(6, 15)'), opTxt('A\'(5, 8)'), opTxt('A\'(6, 5)')],
        correta: 0,
        explicacao: 'Multiplicando as coordenadas por k = 3: (6, 15).'
      },
      {
        enunciado: 'Em um feixe de paralelas, <strong>AB = 4</strong>, <strong>BC = 6</strong> e <strong>DE = 6</strong>. Quanto mede <strong>EF</strong>?',
        opcoes: [opTxt('9'), opTxt('8'), opTxt('10')],
        correta: 0,
        explicacao: '4/6 = 6/EF ⇒ 4·EF = 36 ⇒ EF = 9.'
      },
      {
        enunciado: 'Dois triângulos têm ângulos internos iguais a <strong>50°, 60° e 70°</strong>. Pelo critério <strong>AA</strong>, eles são sempre:',
        opcoes: [opTxt('Semelhantes'), opTxt('Congruentes'), opTxt('Retângulos')],
        correta: 0,
        explicacao: 'Ângulos correspondentes congruentes garantem semelhança (critério AA).'
      },
      {
        enunciado: 'O ponto <strong>B(1, 4)</strong> sofre translação <strong>(+3, −2)</strong>. Quais são as coordenadas de B\'?',
        opcoes: [opTxt('B\'(4, 2)'), opTxt('B\'(−2, 6)'), opTxt('B\'(4, 6)')],
        correta: 0,
        explicacao: '(1 + 3, 4 − 2) = (4, 2).'
      },
      {
        enunciado: 'Uma árvore projeta sombra de <strong>10 m</strong> no instante em que uma pessoa de <strong>1,8 m</strong> projeta sombra de <strong>1,5 m</strong>. Qual é a altura da árvore?',
        opcoes: [opTxt('12 m'), opTxt('15 m'), opTxt('9 m')],
        correta: 0,
        explicacao: 'h/10 = 1,8/1,5 = 1,2 ⇒ h = 12 m.'
      },
      {
        enunciado: 'Em um triângulo ABC, DE // BC, com <strong>AD = 3</strong>, <strong>DB = 6</strong> e <strong>AE = 4</strong>. Quanto mede <strong>EC</strong>?',
        opcoes: [opTxt('8'), opTxt('6'), opTxt('12')],
        correta: 0,
        explicacao: '3/6 = 4/EC ⇒ EC = 8.'
      },
      {
        enunciado: 'Na homotetia de razão <strong><span class="m-var">k</span> = 0,5</strong>, um segmento de <strong>14 cm</strong> passa a medir:',
        opcoes: [opTxt('7 cm'), opTxt('28 cm'), opTxt('3,5 cm')],
        correta: 0,
        explicacao: '14 × 0,5 = 7 cm.'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>C(2, −5)</strong> após <strong>rotação de 180°</strong> em torno de O(0, 0)?',
        opcoes: [opTxt('C\'(−2, 5)'), opTxt('C\'(−2, −5)'), opTxt('C\'(2, 5)')],
        correta: 0,
        explicacao: 'Rotação de 180° em torno da origem troca os dois sinais: (−2, 5).'
      },
      {
        enunciado: 'Dois triângulos semelhantes têm razão de semelhança <strong><span class="m-var">k</span> = 2</strong>. Se o perímetro do menor é <strong>18 cm</strong>, qual é o perímetro do maior?',
        opcoes: [opTxt('36 cm'), opTxt('72 cm'), opTxt('24 cm')],
        correta: 0,
        explicacao: 'O perímetro multiplica por k = 2: 18 × 2 = 36 cm.'
      },
      {
        enunciado: 'Qual transformação geométrica <strong>preserva distâncias e ângulos</strong> (gera figuras congruentes)?',
        opcoes: [opTxt('Isometria'), opTxt('Ampliação k = 2'), opTxt('Redução k = 0,5')],
        correta: 0,
        explicacao: 'Translação, reflexão e rotação são isometrias e preservam todas as medidas.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Um prédio projeta sombra de <strong>18 m</strong> enquanto uma pessoa de <strong>1,60 m</strong> projeta sombra de <strong>1,20 m</strong>. Qual é a altura do prédio?',
        opcoes: [opTxt('24 m'), opTxt('21 m'), opTxt('27 m')],
        correta: 0,
        explicacao: 'h/18 = 1,6/1,2 = 4/3 ⇒ h = 24 m.'
      },
      {
        enunciado: 'Um triângulo tem <strong>área de 12 cm<sup>2</sup></strong>. Sob homotetia de razão <strong><span class="m-var">k</span> = 3</strong>, qual é a nova área?',
        opcoes: [opPow('cm', '2', '108 '), opPow('cm', '2', '36 '), opPow('cm', '2', '72 ')],
        correta: 0,
        explicacao: 'A área multiplica por k<sup>2</sup> = 3<sup>2</sup> = 9 ⇒ 12 × 9 = 108 cm<sup>2</sup>.'
      },
      {
        enunciado: 'Qual é a imagem do ponto <strong>P(5, 2)</strong> após rotação de <strong>90° anti-horário</strong> em torno de O(0, 0)?',
        opcoes: [opTxt('P\'(−2, 5)'), opTxt('P\'(2, −5)'), opTxt('P\'(−5, −2)')],
        correta: 0,
        explicacao: 'Regra de +90°: (x, y) → (−y, x) ⇒ (−2, 5).'
      },
      {
        enunciado: '<strong>Parte / Todo:</strong> Num feixe de paralelas, <strong>AB = 4</strong>, <strong>BC = 6</strong> e o total <strong>DF = 25</strong>. Quanto mede <strong>DE</strong>?',
        opcoes: [opTxt('10'), opTxt('15'), opTxt('12')],
        correta: 0,
        explicacao: '4/(4 + 6) = DE/25 ⇒ 4/10 = DE/25 ⇒ DE = 10.'
      },
      {
        enunciado: 'No triângulo ABC, DE // BC com <strong>AD = 6</strong>, <strong>DB = 4</strong> e <strong>BC = 15</strong>. Quanto mede a base menor <strong>DE</strong>?',
        opcoes: [opTxt('9'), opTxt('10'), opTxt('6')],
        correta: 0,
        explicacao: 'AD/AB = DE/BC ⇒ 6/10 = DE/15 ⇒ DE = 9.'
      },
      {
        enunciado: 'Um retângulo de área <strong>60 cm<sup>2</sup></strong> sofre homotetia de razão <strong><span class="m-var">k</span> = −0,5</strong>. Qual é a nova área?',
        opcoes: [opPow('cm', '2', '15 '), opPow('cm', '2', '30 '), opPow('cm', '2', '20 ')],
        correta: 0,
        explicacao: 'k<sup>2</sup> = (−0,5)<sup>2</sup> = 0,25 ⇒ 60 × 0,25 = 15 cm<sup>2</sup>.'
      },
      {
        enunciado: 'Transversais cruzadas em X entre paralelas determinam <strong>3 e 4,5</strong> numa e <strong>4 e <span class="m-var">x</span></strong> na outra. Quanto vale <span class="m-var">x</span>?',
        opcoes: [opTxt('6'), opTxt('5'), opTxt('7,5')],
        correta: 0,
        explicacao: '3/4,5 = 4/x ⇒ 3x = 18 ⇒ x = 6.'
      },
      {
        enunciado: 'Duas retas paralelas são cortadas por uma transversal. Se um ângulo mede <strong>65°</strong>, quanto mede seu <strong>colateral interno</strong>?',
        opcoes: [opTxt('115°'), opTxt('65°'), opTxt('125°')],
        correta: 0,
        explicacao: 'Ângulos colaterais internos são suplementares: 180° − 65° = 115°.'
      },
      {
        enunciado: 'Um triângulo tem lados <strong>4, 6 e 8</strong>. Um triângulo semelhante tem o menor lado igual a <strong>10</strong>. Quanto mede o maior lado?',
        opcoes: [opTxt('20'), opTxt('16'), opTxt('18')],
        correta: 0,
        explicacao: 'Razão k = 10/4 = 2,5 ⇒ maior lado = 8 × 2,5 = 20.'
      },
      {
        enunciado: 'O ponto <strong>A(2, 5)</strong> é refletido na reta vertical <strong>x = 4</strong>. Quais são as coordenadas de A\'?',
        opcoes: [opTxt('A\'(6, 5)'), opTxt('A\'(−2, 5)'), opTxt('A\'(8, 5)')],
        correta: 0,
        explicacao: 'Distância até x = 4 é 2 ⇒ x\' = 4 + 2 = 6 ⇒ (6, 5).'
      },
      {
        enunciado: 'A área de um polígono passou de <strong>9 cm<sup>2</sup></strong> para <strong>36 cm<sup>2</sup></strong> numa homotetia direta. Qual foi a razão <span class="m-var">k</span>?',
        opcoes: [opTxt('k = 2'), opTxt('k = 4'), opTxt('k = 3')],
        correta: 0,
        explicacao: 'k<sup>2</sup> = 36 ÷ 9 = 4 ⇒ k = 2.'
      },
      {
        enunciado: 'Num feixe de paralelas, <strong>AB = <span class="m-var">x</span></strong>, <strong>BC = <span class="m-var">x</span> + 2</strong>, <strong>DE = 4</strong> e <strong>EF = 6</strong>. Qual é o valor de <span class="m-var">x</span>?',
        opcoes: [opTxt('4'), opTxt('3'), opTxt('6')],
        correta: 0,
        explicacao: '6x = 4(x + 2) ⇒ 2x = 8 ⇒ x = 4.'
      }
    ],
    nivel3: [
      {
        enunciado: 'No triângulo ABC de área <strong>100 cm<sup>2</sup></strong>, DE // BC com <strong>AD / AB = 3 / 5</strong>. Qual é a área de <strong>ADE</strong>?',
        opcoes: [opPow('cm', '2', '36 '), opPow('cm', '2', '60 '), opPow('cm', '2', '64 ')],
        correta: 0,
        explicacao: 'Razão das áreas = (3/5)<sup>2</sup> = 9/25 ⇒ (9/25) × 100 = 36 cm<sup>2</sup>.'
      },
      {
        enunciado: '<strong>Bissetriz interna:</strong> Em ABC, a bissetriz de A corta BC em D. Se <strong>AB = 8</strong>, <strong>AC = 12</strong> e <strong>BD = 6</strong>, quanto mede <strong>DC</strong>?',
        opcoes: [opTxt('9'), opTxt('8'), opTxt('10')],
        correta: 0,
        explicacao: 'AB/BD = AC/DC ⇒ 8/6 = 12/DC ⇒ DC = 9.'
      },
      {
        enunciado: 'Com centro em <strong>O(1, 1)</strong> e homotetia <strong><span class="m-var">k</span> = 2</strong>, qual é a imagem de <strong>B(4, 3)</strong>?',
        opcoes: [opTxt('B\'(7, 5)'), opTxt('B\'(8, 6)'), opTxt('B\'(6, 4)')],
        correta: 0,
        explicacao: 'OB = (3, 2) ⇒ 2·OB = (6, 4) ⇒ O + (6, 4) = (7, 5).'
      },
      {
        enunciado: 'Num feixe de paralelas, <strong>AB = <span class="m-var">x</span></strong>, <strong>BC = 9</strong>, <strong>DE = 4</strong> e <strong>EF = <span class="m-var">x</span></strong> (<span class="m-var">x</span> &gt; 0). Quanto vale <span class="m-var">x</span>?',
        opcoes: [opTxt('6'), opTxt('6,5'), opTxt('12')],
        correta: 0,
        explicacao: 'x/9 = 4/x ⇒ x<sup>2</sup> = 36 ⇒ x = 6.'
      },
      {
        enunciado: 'Dois triângulos semelhantes têm áreas <strong>16 cm<sup>2</sup></strong> e <strong>100 cm<sup>2</sup></strong>. Qual é a razão entre seus <strong>perímetros</strong>?',
        opcoes: [opFrac('2', '5'), opFrac('4', '25'), opFrac('1', '5')],
        correta: 0,
        explicacao: 'k<sup>2</sup> = 16/100 = 4/25 ⇒ k = 2/5.'
      },
      {
        enunciado: 'Um poste de <strong>6 m</strong> projeta sombra de <strong>4 m</strong>. Um muro de <strong>2,4 m</strong> ao lado projeta sombra de:',
        opcoes: [opTxt('1,6 m'), opTxt('1,8 m'), opTxt('2,0 m')],
        correta: 0,
        explicacao: '6/4 = 2,4/s ⇒ 6s = 9,6 ⇒ s = 1,6 m.'
      },
      {
        enunciado: 'Em um triângulo ABC, a bissetriz de A divide BC = <strong>15 cm</strong> em BD e DC. Se <strong>AB = 10</strong> e <strong>AC = 20</strong>, quanto mede <strong>BD</strong>?',
        opcoes: [opTxt('5 cm'), opTxt('7,5 cm'), opTxt('6 cm')],
        correta: 0,
        explicacao: 'DC = 2·BD ⇒ 3·BD = 15 ⇒ BD = 5 cm.'
      },
      {
        enunciado: 'Duas reflexões sucessivas nas retas paralelas <strong>x = 0</strong> e <strong>x = 3</strong> equivalem a qual única isometria?',
        opcoes: [opTxt('Translação +6'), opTxt('Translação +3'), opTxt('Rotação 180°')],
        correta: 0,
        explicacao: 'Duas reflexões em paralelas separadas por d = 3 geram translação de 2d = +6.'
      },
      {
        enunciado: 'Numa ponte em X entre margens paralelas, uma diagonal divide-se em <strong>6 m e 9 m</strong>. Se a base menor mede <strong>8 m</strong>, quanto mede a maior?',
        opcoes: [opTxt('12 m'), opTxt('14 m'), opTxt('11 m')],
        correta: 0,
        explicacao: '6/9 = 8/B ⇒ B = 12 m.'
      },
      {
        enunciado: 'Três terrenos paralelos têm frentes <strong>12 m, 18 m e 30 m</strong> na Rua A. Se o total na Rua B é <strong>90 m</strong>, qual é a maior frente na Rua B?',
        opcoes: [opTxt('45 m'), opTxt('40 m'), opTxt('50 m')],
        correta: 0,
        explicacao: '30/60 = 1/2 do total ⇒ metade de 90 m = 45 m.'
      },
      {
        enunciado: 'Um sólido tem volume <strong>15 cm<sup>3</sup></strong>. Ampliando todas as dimensões por <strong><span class="m-var">k</span> = 2</strong>, qual será o novo volume?',
        opcoes: [opPow('cm', '3', '120 '), opPow('cm', '3', '60 '), opPow('cm', '3', '30 ')],
        correta: 0,
        explicacao: 'Volume multiplica por k<sup>3</sup> = 2<sup>3</sup> = 8 ⇒ 15 × 8 = 120 cm<sup>3</sup>.'
      },
      {
        enunciado: 'Uma rampa sobe <strong>1,5 m</strong> ao percorrer <strong>6 m</strong> na horizontal. A <strong>10 m</strong> na horizontal, qual será sua altura?',
        opcoes: [opTxt('2,5 m'), opTxt('3,0 m'), opTxt('2,0 m')],
        correta: 0,
        explicacao: 'Triângulos semelhantes: 1,5/6 = h/10 ⇒ h = 2,5 m.'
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

  var CORES_ALVOS = [
    { bg: '#1e1b4b', borda: '#a78bfa', destaque: '#7c3aed' },
    { bg: '#0c4a6e', borda: '#38bdf8', destaque: '#0284c7' },
    { bg: '#064e3b', borda: '#34d399', destaque: '#059669' }
  ];

  var canvas, ctx, W = 760, H = 400;
  var estado = 'inicio'; // inicio | jogando | medindo | pausado | fim
  var nivelVel = 2;
  var somAtivo = true;
  var audioCtx = null;

  var rodada = [];
  var idxAtual = 0;
  var vidas = 3;
  var pontos = 0;
  var acertos = 0;
  var combo = 0;
  var alvoSel = 1;
  var miraX = 0;
  var tempoRestante = 18;
  var tempoMax = 18;
  var multEtapa = 1.25;
  var animMedir = 0;
  var flashCor = null;
  var flashTempo = 0;
  var particulas = [];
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
    var i1 = sortearSemRepetir('nivel1', BANCO_SOMBRAS.nivel1.length, 3);
    var i2 = sortearSemRepetir('nivel2', BANCO_SOMBRAS.nivel2.length, 3);
    var i3 = sortearSemRepetir('nivel3', BANCO_SOMBRAS.nivel3.length, 2);
    var lista = [];
    i1.forEach(function (i) { lista.push({ nivel: 1, q: BANCO_SOMBRAS.nivel1[i] }); });
    i2.forEach(function (i) { lista.push({ nivel: 2, q: BANCO_SOMBRAS.nivel2[i] }); });
    i3.forEach(function (i) { lista.push({ nivel: 3, q: BANCO_SOMBRAS.nivel3[i] }); });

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
      osc.connect(gain); gain.connect(audioCtx.destination);
      var agora = audioCtx.currentTime;
      if (tipo === 'acerto') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(540, agora);
        osc.frequency.exponentialRampToValueAtTime(900, agora + 0.16);
        gain.gain.setValueAtTime(0.14, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.24);
        osc.start(agora); osc.stop(agora + 0.25);
      } else if (tipo === 'erro') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, agora);
        osc.frequency.linearRampToValueAtTime(125, agora + 0.22);
        gain.gain.setValueAtTime(0.11, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.26);
        osc.start(agora); osc.stop(agora + 0.27);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(430, agora);
        gain.gain.setValueAtTime(0.06, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.08);
        osc.start(agora); osc.stop(agora + 0.09);
      }
    } catch (e) {}
  }

  function centroAlvoX(idx) {
    return W * (0.22 + idx * 0.28);
  }

  function atualizarBotoesAlvo() {
    document.querySelectorAll('[data-alvo]').forEach(function (b) {
      b.classList.toggle('ativa', parseInt(b.getAttribute('data-alvo'), 10) === alvoSel);
    });
  }

  function selecionarAlvo(idx) {
    alvoSel = Math.max(0, Math.min(2, idx));
    atualizarBotoesAlvo();
    tocarSom('clique');
  }

  function atualizarHUD() {
    var elEt = byId('jogo-hud-etapa');
    var elVd = byId('jogo-hud-vidas');
    var elPt = byId('jogo-hud-pontos');
    if (elEt) elEt.textContent = Math.min(idxAtual + 1, rodada.length || 8) + ' / ' + (rodada.length || 8);
    if (elVd) elVd.textContent = '📐 ' + vidas + '/3';
    if (elPt) elPt.textContent = pontos + ' pts';
  }

  function atualizarMissao() {
    var el = byId('jogo-missao-texto');
    if (!el) return;
    if (rodada[idxAtual]) el.innerHTML = rodada[idxAtual].enunciado;
    else el.innerHTML = 'Clique em <strong>Iniciar Medição</strong> para projetar os raios de sol!';
  }

  function criarParticulas(x, y, cor) {
    for (var i = 0; i < 24; i++) {
      var ang = Math.random() * Math.PI * 2;
      var vel = 55 + Math.random() * 140;
      particulas.push({
        x: x, y: y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 45,
        r: 2.5 + Math.random() * 3.8, cor: cor, vida: 0.75 + Math.random() * 0.35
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
    alvoSel = 1;
    miraX = centroAlvoX(1);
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
    atualizarBotoesAlvo();
    atualizarHUD();
    atualizarMissao();
  }

  function confirmarMedicao(porTempo) {
    if (estado !== 'jogando') return;
    var q = rodada[idxAtual];
    if (!q) return;

    estado = 'medindo';
    animMedir = 0;
    var acertou = !porTempo && (alvoSel === q.correta);
    var fx = centroAlvoX(alvoSel);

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
      criarParticulas(fx, H - 110, '#34d399');
      popups.push({
        x: fx, y: H - 140,
        txt: '+' + ganho + ' pts' + (bonusReflexo > 25 ? ' (⚡+' + bonusReflexo + ')' : ''),
        cor: '#34d399', vida: 1.35
      });
    } else {
      vidas -= 1;
      combo = 0;
      flashCor = 'rgba(239, 68, 68, 0.25)';
      flashTempo = 0.5;
      tocarSom('erro');
      criarParticulas(fx, H - 110, '#f87171');
      popups.push({ x: fx, y: H - 140, txt: porTempo ? 'Tempo esgotado!' : 'Escala incorreta!', cor: '#f87171', vida: 1.35 });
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

    var statusCons = { jogadas: 1, limite: 3, bloqueado: false, minutosRestantes: 0 };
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
          titulo: 'Sombras e Escalas (Grupo 3)',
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
        '<span class="fase-tag esmeralda">Medição Concluída</span>' +
        '<h2 style="font-size:1.35rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">' + (vidas > 0 ? 'Escalas Dominadas!' : 'Os esquadros acabaram!') + '</h2>' +
        '<div style="font-size:1.6rem; color:#facc15; letter-spacing:0.15rem; margin:0.25rem 0;">' + st + '</div>' +
        '<p style="font-size:0.9rem; color:#cbd5e1; margin-bottom:0.85rem;">Você acertou <strong>' + acertos + ' de ' + total + '</strong> medições e somou <strong style="color:#34d399;">' + pontos + ' pontos</strong>.</p>' +
        avisoCons +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">' +
          btnNovoHtml +
          '<a href="revisao-cap-06.html" class="btn-arena esmeralda" style="width:auto; padding:0.68rem 1.1rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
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
      '<span class="fase-tag ciano">Jogo do Grupo 3 • 2D</span>' +
      '<h2 style="font-size:1.38rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">Sombras e Escalas</h2>' +
      '<p style="font-size:0.88rem; color:#cbd5e1; margin-bottom:0.95rem;">Use os raios solares paralelos, isometrias, homotetia e o Teorema de Tales para escolher o <strong>Alvo correto (1, 2 ou 3)</strong> antes que o sol se ponha!</p>' +
      '<button id="btn-jogo-iniciar" type="button" class="btn-arena ciano" style="width:auto; padding:0.75rem 1.5rem;">Iniciar Medição →</button>';
    ov.classList.remove('oculto');
    ov.style.display = 'flex';
    var btnI = byId('btn-jogo-iniciar');
    if (btnI) btnI.addEventListener('click', iniciarPartida);
  }

  function desenharExpressaoCanvas(c, xCenter, yCenter, op) {
    c.save();
    c.fillStyle = '#ffffff';
    c.textBaseline = 'middle';
    if (!op || op.tipo === 'txt') {
      var txt = op ? op.txt : '';
      var tam = txt.length > 13 ? 14 : (txt.length > 9 ? 16 : 18);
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
      if (op.pos) { c.font = fBase; c.fillText(op.pos, x0 + wPre + wBase + wExp + 2, yCenter); }
      c.restore();
      return;
    }
    if (op.tipo === 'frac') {
      var fNum = '800 15.5px Georgia, "Times New Roman", serif';
      c.font = fNum;
      var wF = Math.max(c.measureText(op.num).width, c.measureText(op.den).width, 24) + 10;
      c.textAlign = 'center';
      c.fillText(op.num, xCenter, yCenter - 10);
      c.strokeStyle = '#ffffff';
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(xCenter - wF / 2 + 2, yCenter);
      c.lineTo(xCenter + wF / 2 - 2, yCenter);
      c.stroke();
      c.fillText(op.den, xCenter, yCenter + 11);
      c.restore();
    }
  }

  function desenharCena(dt) {
    if (!ctx) return;
    var fracT = tempoMax > 0 ? Math.max(0, Math.min(1, tempoRestante / tempoMax)) : 1;

    // Céu que transita do azul crepuscular ao anoitecer conforme o tempo passa
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.68, '#1e293b');
    grad.addColorStop(1, '#0b1120');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Sol descendo suavemente com o tempo
    var sunX = 72 + (1 - fracT) * 90;
    var sunY = 58 + (1 - fracT) * 52;
    ctx.save();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.14)';
    ctx.beginPath(); ctx.arc(sunX, sunY, 34 + Math.sin(tempoGlobal * 2.5) * 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.arc(sunX, sunY, 17, 0, Math.PI * 2); ctx.fill();

    // Raios solares paralelos (Teorema de Tales visual!)
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 6]);
    for (var r = 0; r < 5; r++) {
      var rx0 = 110 + r * 145;
      ctx.beginPath();
      ctx.moveTo(rx0, 24);
      ctx.lineTo(rx0 + 130, H - 56);
      ctx.stroke();
    }
    ctx.restore();

    // Barra de tempo no topo
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(28, 14, W - 56, 10);
    ctx.fillStyle = fracT > 0.45 ? '#facc15' : (fracT > 0.22 ? '#f97316' : '#ef4444');
    ctx.fillRect(28, 14, (W - 56) * fracT, 10);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(28, 14, W - 56, 10);

    // Linha do solo / escala métrica
    var soloY = H - 62;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, soloY, W, H - soloY);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(20, soloY); ctx.lineTo(W - 20, soloY); ctx.stroke();

    // Ticks métricos no solo
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1;
    for (var tx = 40; tx <= W - 40; tx += 30) {
      ctx.beginPath(); ctx.moveTo(tx, soloY); ctx.lineTo(tx, soloY + 8); ctx.stroke();
    }

    // 3 Torres / Painéis de Medição com sombras projetadas
    var qAtual = rodada[idxAtual];
    var bW = Math.min(156, Math.floor(W * 0.25)), bH = 104, bY = 128;

    for (var i = 0; i < 3; i++) {
      var cx = centroAlvoX(i);
      var bx = cx - bW / 2;
      var ativo = (i === alvoSel);
      var cor = CORES_ALVOS[i];

      // Sombra projetada no solo
      ctx.fillStyle = ativo ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 6, 23, 0.55)';
      ctx.beginPath();
      ctx.moveTo(cx - 28, soloY);
      ctx.lineTo(cx + 68, soloY);
      ctx.lineTo(cx + 88, soloY + 14);
      ctx.lineTo(cx - 12, soloY + 14);
      ctx.closePath();
      ctx.fill();

      // Haste vertical da placa até o solo
      ctx.strokeStyle = ativo ? cor.borda : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, bY + bH);
      ctx.lineTo(cx, soloY);
      ctx.stroke();

      // Painel do Alvo
      if (ativo) {
        ctx.save();
        ctx.shadowColor = cor.borda;
        ctx.shadowBlur = 18;
        ctx.strokeStyle = cor.borda;
        ctx.lineWidth = 3;
        ctx.strokeRect(bx - 3, bY - 3, bW + 6, bH + 6);
        ctx.restore();
      }
      ctx.fillStyle = cor.bg;
      ctx.strokeStyle = ativo ? cor.borda : '#475569';
      ctx.lineWidth = ativo ? 2.4 : 1.5;
      ctx.fillRect(bx, bY, bW, bH);
      ctx.strokeRect(bx, bY, bW, bH);

      // Rótulo ALVO 1/2/3
      ctx.fillStyle = ativo ? '#fef08a' : '#cbd5e1';
      ctx.font = '800 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ALVO ' + (i + 1), cx, bY + 20);

      // Expressão matemática
      if (qAtual && qAtual.opcoes[i]) {
        desenharExpressaoCanvas(ctx, cx, bY + 62, qAtual.opcoes[i]);
      }
    }

    // Mira / Teodolito com avatar do aluno deslizando no solo
    var alvoX = centroAlvoX(alvoSel);
    miraX += (alvoX - miraX) * Math.min(1, dt * 12);

    // Feixe de medição durante confirmação
    if (estado === 'medindo') {
      ctx.save();
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(miraX, soloY - 22);
      ctx.lineTo(miraX, bY + bH);
      ctx.stroke();
      ctx.restore();
    }

    // Avatar do aluno
    if (window.CMAT_PERFIL && window.CMAT_PERFIL.desenharAvatarCanvas) {
      var p = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, miraX, soloY - 22, 18, p.skin, p.cor);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(miraX, soloY - 22, 16, 0, Math.PI * 2); ctx.fill();
    }

    // Partículas
    particulas.forEach(function (pt) {
      ctx.fillStyle = pt.cor;
      ctx.globalAlpha = Math.max(0, Math.min(1, pt.vida));
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Popups
    popups.forEach(function (pp) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pp.vida));
      ctx.font = '800 15px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = pp.cor;
      ctx.fillText(pp.txt, pp.x, pp.y);
      ctx.restore();
    });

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
    if (estado !== 'pausado') tempoGlobal += dt;

    if (estado === 'jogando') {
      tempoRestante -= dt;
      if (tempoRestante <= 0) {
        tempoRestante = 0;
        confirmarMedicao(true);
      }
    } else if (estado === 'medindo') {
      animMedir += dt;
      if (animMedir >= 0.65) avancarEtapa();
    }

    if (flashTempo > 0) flashTempo = Math.max(0, flashTempo - dt);

    for (var i = particulas.length - 1; i >= 0; i--) {
      var p = particulas[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.vida -= dt;
      if (p.vida <= 0) particulas.splice(i, 1);
    }
    for (var j = popups.length - 1; j >= 0; j--) {
      var pp = popups[j];
      pp.y -= 36 * dt; pp.vida -= dt;
      if (pp.vida <= 0) popups.splice(j, 1);
    }

    desenharCena(dt);
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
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
    if (miraX === 0) miraX = centroAlvoX(alvoSel);
  }

  function iniciarJogo() {
    canvas = byId('canvas-sombras-escalas');
    if (!canvas) return;

    ajustarCanvas();
    mostrarTelaInicial();

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, {
        titulo: 'Sombras e Escalas (Grupo 3)',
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
        if (estado === 'jogando') { estado = 'pausado'; btnPausa.textContent = 'Retomar'; }
        else if (estado === 'pausado') { estado = 'jogando'; btnPausa.textContent = 'Pausar'; }
      });
    }

    document.querySelectorAll('[data-alvo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selecionarAlvo(parseInt(btn.getAttribute('data-alvo'), 10));
      });
    });

    var btnMedir = byId('btn-jogo-medir');
    if (btnMedir) btnMedir.addEventListener('click', function () { confirmarMedicao(false); });

    canvas.addEventListener('click', function (ev) {
      if (estado !== 'jogando') return;
      var rect = canvas.getBoundingClientRect();
      var x = (ev.clientX - rect.left) * (W / (rect.width || W));
      var melhor = 0, distMin = Infinity;
      for (var i = 0; i < 3; i++) {
        var d = Math.abs(x - centroAlvoX(i));
        if (d < distMin) { distMin = d; melhor = i; }
      }
      if (melhor === alvoSel) confirmarMedicao(false);
      else selecionarAlvo(melhor);
    });

    document.addEventListener('keydown', function (ev) {
      if (estado !== 'jogando') return;
      if (ev.key === '1') selecionarAlvo(0);
      else if (ev.key === '2') selecionarAlvo(1);
      else if (ev.key === '3') selecionarAlvo(2);
      else if (ev.key === 'ArrowLeft') selecionarAlvo(alvoSel - 1);
      else if (ev.key === 'ArrowRight') selecionarAlvo(alvoSel + 1);
      else if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        confirmarMedicao();
      }
    });

    window.addEventListener('resize', ajustarCanvas);
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }

  document.addEventListener('DOMContentLoaded', iniciarJogo);

  window.CMAT_JOGO_G3 = {
    BANCO_SOMBRAS: BANCO_SOMBRAS,
    VEL_CONFIG: VEL_CONFIG,
    montarRodada: montarRodada
  };
})();
