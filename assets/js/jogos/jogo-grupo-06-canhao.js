/* =========================================================================
   CMAT — Jogo do Grupo 6: Canhão com Ângulo (2D)
   Livro 5 • Grupo 6 • Capítulos 11 e 12 (Triângulo Retângulo e Trigonometria)
   36 questões (12 Nível 1 + 12 Nível 2 + 12 Nível 3) • Rodadas 3-3-2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-06';
  var HISTORICO = { nivel1: [], nivel2: [], nivel3: [] };

  function opTxt(t) { return { tipo: 'txt', txt: String(t) }; }
  function opFrac(num, den) { return { tipo: 'frac', num: String(num), den: String(den) }; }
  function opRad(val, pre, pos) { return { tipo: 'rad', val: String(val), pre: pre || '', pos: pos || '' }; }
  function opFracRad(valNum, den, pre) { return { tipo: 'fracRad', valNum: String(valNum), den: String(den), pre: pre || '' }; }
  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }

  var BANCO_CANHAO = {
    nivel1: [
      { enunciado: 'Um triângulo retângulo tem catetos <strong>6 cm</strong> e <strong>8 cm</strong>. Quanto mede a hipotenusa?', opcoes: [opTxt('10 cm'), opTxt('14 cm'), opTxt('12 cm')], correta: 0, explicacao: '6<sup>2</sup> + 8<sup>2</sup> = 100 ⇒ 10 cm.' },
      { enunciado: 'Qual é o valor exato de <strong>sen 30°</strong>?', opcoes: [opFrac('1', '2'), opFracRad('2', '2'), opFracRad('3', '2')], correta: 0, explicacao: 'sen 30° = 1/2.' },
      { enunciado: 'Qual é o valor exato de <strong>tg 45°</strong>?', opcoes: [opTxt('1'), opRad('3'), opFrac('1', '2')], correta: 0, explicacao: 'tg 45° = 1.' },
      { enunciado: 'Qual é o valor exato de <strong>cos 60°</strong>?', opcoes: [opFrac('1', '2'), opFracRad('3', '2'), opTxt('1')], correta: 0, explicacao: 'cos 60° = sen 30° = 1/2.' },
      { enunciado: 'A hipotenusa mede <strong>13 cm</strong> e um cateto mede <strong>5 cm</strong>. Quanto mede o outro cateto?', opcoes: [opTxt('12 cm'), opTxt('8 cm'), opTxt('10 cm')], correta: 0, explicacao: '169 − 25 = 144 ⇒ 12 cm.' },
      { enunciado: 'As projeções dos catetos medem <strong>m = 4</strong> e <strong>n = 9</strong>. Quanto mede a altura <strong>h</strong>?', opcoes: [opTxt('6'), opTxt('13'), opTxt('6,5')], correta: 0, explicacao: 'h<sup>2</sup> = 4 · 9 = 36 ⇒ h = 6.' },
      { enunciado: 'Num triângulo retângulo <strong>3–4–5</strong>, qual é o <strong>seno</strong> do ângulo oposto ao cateto 3?', opcoes: [opTxt('0,6'), opTxt('0,8'), opTxt('0,75')], correta: 0, explicacao: 'sen α = 3/5 = 0,6.' },
      { enunciado: 'Qual é o valor exato de <strong>tg 60°</strong>?', opcoes: [opRad('3'), opFracRad('3', '3'), opTxt('1')], correta: 0, explicacao: 'tg 60° = ' + r('3') + '.' },
      { enunciado: 'Uma escada de <strong>5 m</strong> tem base a <strong>3 m</strong> do muro. Qual altura ela atinge no muro?', opcoes: [opTxt('4 m'), opTxt('2 m'), opTxt('4,5 m')], correta: 0, explicacao: '25 − 9 = 16 ⇒ 4 m.' },
      { enunciado: 'Qual é o valor exato de <strong>sen 45°</strong>?', opcoes: [opFracRad('2', '2'), opFrac('1', '2'), opFracRad('3', '2')], correta: 0, explicacao: 'sen 45° = ' + r('2') + '/2.' },
      { enunciado: 'Num triângulo retângulo, <strong>a = 10</strong>, <strong>b = 6</strong> e <strong>c = 8</strong>. Quanto mede a altura <strong>h</strong>?', opcoes: [opTxt('4,8'), opTxt('5,0'), opTxt('4,0')], correta: 0, explicacao: '10h = 48 ⇒ h = 4,8.' },
      { enunciado: 'Se <strong>a = 9</strong> e a projeção <strong>m = 4</strong>, quanto mede o cateto <strong>b</strong>?', opcoes: [opTxt('6'), opTxt('5'), opTxt('13')], correta: 0, explicacao: 'b<sup>2</sup> = 9 · 4 = 36 ⇒ b = 6.' }
    ],
    nivel2: [
      { enunciado: 'Qual é a <strong>diagonal</strong> de um quadrado de lado <strong>6 cm</strong>?', opcoes: [opRad('2', '6', ' cm'), opRad('3', '6', ' cm'), opTxt('12 cm')], correta: 0, explicacao: 'd = L' + r('2') + ' = 6' + r('2') + ' cm.' },
      { enunciado: 'Qual é a <strong>altura</strong> de um triângulo equilátero de lado <strong>8 cm</strong>?', opcoes: [opRad('3', '4', ' cm'), opRad('2', '4', ' cm'), opRad('3', '8', ' cm')], correta: 0, explicacao: 'h = (8' + r('3') + ')/2 = 4' + r('3') + ' cm.' },
      { enunciado: 'Sabendo que <strong>sen α = 0,6</strong> e hipotenusa = <strong>20 cm</strong>, quanto mede o cateto oposto?', opcoes: [opTxt('12 cm'), opTxt('16 cm'), opTxt('10 cm')], correta: 0, explicacao: '20 × 0,6 = 12 cm.' },
      { enunciado: 'Num triângulo retângulo de hipotenusa <strong>12 cm</strong> e ângulo <strong>30°</strong>, quanto mede o cateto oposto a 30°?', opcoes: [opTxt('6 cm'), opRad('3', '6', ' cm'), opRad('2', '6', ' cm')], correta: 0, explicacao: '12 · sen 30° = 6 cm.' },
      { enunciado: 'Num triângulo retângulo, <strong>h = 12</strong> e <strong>m = 9</strong>. Quanto mede a outra projeção <strong>n</strong>?', opcoes: [opTxt('16'), opTxt('15'), opTxt('12')], correta: 0, explicacao: '144 = 9n ⇒ n = 16.' },
      { enunciado: 'Uma árvore projeta sombra de <strong>10 m</strong> quando o sol está a <strong>60°</strong>. Qual é sua altura?', opcoes: [opRad('3', '10', ' m'), opRad('3', '5', ' m'), opTxt('20 m')], correta: 0, explicacao: 'h = 10 · tg 60° = 10' + r('3') + ' m.' },
      { enunciado: 'Use <strong>cos 37° ≈ 0,80</strong>. Um cabo de <strong>40 m</strong> forma 37° com o chão. Qual é sua projeção horizontal?', opcoes: [opTxt('32 m'), opTxt('24 m'), opTxt('50 m')], correta: 0, explicacao: '40 × 0,80 = 32 m.' },
      { enunciado: 'Na tabela trigonométrica, <strong>sen 25°</strong> é exatamente igual a:', opcoes: [opTxt('cos 65°'), opTxt('cos 25°'), opTxt('tg 65°')], correta: 0, explicacao: '25° + 65° = 90° ⇒ sen 25° = cos 65°.' },
      { enunciado: 'Um losango tem diagonais <strong>12 cm</strong> e <strong>16 cm</strong>. Quanto mede cada lado?', opcoes: [opTxt('10 cm'), opTxt('14 cm'), opTxt('8 cm')], correta: 0, explicacao: '6<sup>2</sup> + 8<sup>2</sup> = 100 ⇒ 10 cm.' },
      { enunciado: 'Calcule <strong>2 · sen 30° + tg 45°</strong>:', opcoes: [opTxt('2'), opTxt('1'), opTxt('3')], correta: 0, explicacao: '2 · (1/2) + 1 = 2.' },
      { enunciado: 'Se <strong>cos α = 0,8</strong> e cateto adjacente = <strong>24 m</strong>, quanto mede a hipotenusa?', opcoes: [opTxt('30 m'), opTxt('19,2 m'), opTxt('32 m')], correta: 0, explicacao: '24 ÷ 0,8 = 30 m.' },
      { enunciado: 'Um triângulo retângulo tem catetos <strong>15</strong> e <strong>20</strong>. Quanto mede a altura relativa à hipotenusa?', opcoes: [opTxt('12'), opTxt('10'), opTxt('14')], correta: 0, explicacao: 'a = 25; 25h = 300 ⇒ h = 12.' }
    ],
    nivel3: [
      { enunciado: 'Calcule <strong>tg 30° · tg 60°</strong>:', opcoes: [opTxt('1'), opRad('3'), opTxt('3')], correta: 0, explicacao: '(' + r('3') + '/3) · ' + r('3') + ' = 1.' },
      { enunciado: 'Num triângulo retângulo, <strong>m / n = 1 / 4</strong> e <strong>h = 6</strong>. Quanto mede a hipotenusa?', opcoes: [opTxt('15'), opTxt('12'), opTxt('18')], correta: 0, explicacao: 'm = 3, n = 12 ⇒ a = 15.' },
      { enunciado: 'Qual é a <strong>área</strong> de um triângulo com lados <strong>8 cm</strong> e <strong>10 cm</strong> formando <strong>30°</strong>?', opcoes: [opTxt('20 cm²'), opTxt('40 cm²'), opRad('3', '20', ' cm²')], correta: 0, explicacao: '(1/2)·8·10·sen 30° = 20 cm<sup>2</sup>.' },
      { enunciado: 'Um observador vê uma torre sob <strong>30°</strong>. Aproximando-se <strong>20 m</strong>, vê sob <strong>60°</strong>. Qual é a altura da torre?', opcoes: [opRad('3', '10', ' m'), opRad('3', '20', ' m'), opTxt('10 m')], correta: 0, explicacao: 'h = 20 · sen 60° = 10' + r('3') + ' m.' },
      { enunciado: 'Se <strong>cos α = 5/13</strong> (α agudo), quanto vale <strong>tg α</strong>?', opcoes: [opFrac('12', '5'), opFrac('5', '12'), opFrac('12', '13')], correta: 0, explicacao: 'Triângulo 5–12–13 ⇒ tg α = 12/5.' },
      { enunciado: 'Calcule <strong>4 · cos<sup>2</sup> 30° − 2 · sen<sup>2</sup> 45°</strong>:', opcoes: [opTxt('2'), opTxt('3'), opTxt('1')], correta: 0, explicacao: '4·(3/4) − 2·(1/2) = 3 − 1 = 2.' },
      { enunciado: 'Uma circunferência de raio <strong>10 cm</strong> tem corda de <strong>16 cm</strong>. Qual é a distância da corda ao centro?', opcoes: [opTxt('6 cm'), opTxt('8 cm'), opTxt('4 cm')], correta: 0, explicacao: '10<sup>2</sup> − 8<sup>2</sup> = 36 ⇒ 6 cm.' },
      { enunciado: 'Calcule <strong>sen<sup>2</sup> 20° + sen<sup>2</sup> 70°</strong>:', opcoes: [opTxt('1'), opTxt('0,5'), opTxt('2')], correta: 0, explicacao: 'sen<sup>2</sup> 20° + cos<sup>2</sup> 20° = 1.' },
      { enunciado: 'Num triângulo retângulo, o cateto oposto a <strong>60°</strong> mede <strong>9 cm</strong>. Quanto mede a hipotenusa?', opcoes: [opRad('3', '6', ' cm'), opRad('3', '9', ' cm'), opTxt('18 cm')], correta: 0, explicacao: '18/' + r('3') + ' = 6' + r('3') + ' cm.' },
      { enunciado: 'A diagonal de um quadrado mede <strong>10' + r('2') + ' cm</strong>. Qual é sua <strong>área</strong>?', opcoes: [opTxt('100 cm²'), opTxt('200 cm²'), opTxt('50 cm²')], correta: 0, explicacao: 'L = 10 cm ⇒ Área = 100 cm<sup>2</sup>.' },
      { enunciado: 'Uma escada apoiada na parede forma <strong>60°</strong> com o chão e tem base a <strong>3 m</strong> da parede. Qual é seu comprimento?', opcoes: [opTxt('6 m'), opRad('3', '3', ' m'), opRad('3', '6', ' m')], correta: 0, explicacao: 'cos 60° = 3/L ⇒ L = 6 m.' },
      { enunciado: 'Calcule <strong>(sen 45° + cos 45°)<sup>2</sup></strong>:', opcoes: [opTxt('2'), opTxt('1'), opRad('2')], correta: 0, explicacao: '(' + r('2') + ')<sup>2</sup> = 2.' }
    ]
  };

  var VEL_CONFIG = {
    1: { duracao: 24, mult: 1.0,  rotulo: '1 — Tranquila • Bônus ×1' },
    2: { duracao: 18, mult: 1.25, rotulo: '2 — Calma • Bônus ×1,25' },
    3: { duracao: 13, mult: 1.5,  rotulo: '3 — Média • Bônus ×1,5' },
    4: { duracao: 9.5, mult: 2.0, rotulo: '4 — Rápida • Bônus ×2' },
    5: { duracao: 7.0, mult: 2.5, rotulo: '5 — Turbo • Bônus ×2,5' }
  };

  var ANGULOS_ALVO = [60, 45, 30];
  var CORES_ALVOS = [
    { bg: '#3b0764', borda: '#c084fc' },
    { bg: '#0c4a6e', borda: '#38bdf8' },
    { bg: '#064e3b', borda: '#34d399' }
  ];

  var canvas, ctx, W = 760, H = 400;
  var estado = 'inicio', nivelVel = 2, somAtivo = true, audioCtx = null;
  var rodada = [], idxAtual = 0, vidas = 3, pontos = 0, acertos = 0, combo = 0;
  var alvoSel = 1, angAtual = 45, tempoRestante = 18, tempoMax = 18, animTiro = 0, multEtapa = 1.25;
  var flashCor = null, flashTempo = 0, particulas = [], popups = [], ultimoTs = 0, tempoGlobal = 0;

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
    var usados = HISTORICO[chave] || [], disp = [];
    for (var i = 0; i < total; i++) if (usados.indexOf(i) === -1) disp.push(i);
    var esc = [];
    if (disp.length >= qtd) { esc = embaralhar(disp).slice(0, qtd); HISTORICO[chave] = usados.concat(esc); }
    else {
      esc = embaralhar(disp);
      var novoPool = [];
      for (var k = 0; k < total; k++) if (esc.indexOf(k) === -1) novoPool.push(k);
      var extras = embaralhar(novoPool).slice(0, qtd - esc.length);
      esc = esc.concat(extras);
      HISTORICO[chave] = extras.slice();
    }
    return esc;
  }
  function montarRodada() {
    var i1 = sortearSemRepetir('nivel1', BANCO_CANHAO.nivel1.length, 3);
    var i2 = sortearSemRepetir('nivel2', BANCO_CANHAO.nivel2.length, 3);
    var i3 = sortearSemRepetir('nivel3', BANCO_CANHAO.nivel3.length, 2);
    var lista = [];
    i1.forEach(function (i) { lista.push({ nivel: 1, q: BANCO_CANHAO.nivel1[i] }); });
    i2.forEach(function (i) { lista.push({ nivel: 2, q: BANCO_CANHAO.nivel2[i] }); });
    i3.forEach(function (i) { lista.push({ nivel: 3, q: BANCO_CANHAO.nivel3[i] }); });
    return lista.map(function (entry) {
      var ordem = embaralhar([0, 1, 2]);
      return { nivel: entry.nivel, enunciado: entry.q.enunciado, opcoes: ordem.map(function (idx) { return entry.q.opcoes[idx]; }), correta: ordem.indexOf(entry.q.correta), explicacao: entry.q.explicacao };
    });
  }
  function tocarSom(tipo) {
    if (!somAtivo) return;
    try {
      if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (!audioCtx) return;
      var osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      var t = audioCtx.currentTime;
      if (tipo === 'acerto') { osc.type = 'triangle'; osc.frequency.setValueAtTime(520, t); osc.frequency.exponentialRampToValueAtTime(880, t + 0.16); gain.gain.setValueAtTime(0.14, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24); osc.start(t); osc.stop(t + 0.25); }
      else if (tipo === 'erro') { osc.type = 'sawtooth'; osc.frequency.setValueAtTime(190, t); osc.frequency.linearRampToValueAtTime(110, t + 0.22); gain.gain.setValueAtTime(0.11, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26); osc.start(t); osc.stop(t + 0.27); }
      else { osc.type = 'sine'; osc.frequency.setValueAtTime(420, t); gain.gain.setValueAtTime(0.05, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08); osc.start(t); osc.stop(t + 0.09); }
    } catch (e) {}
  }
  function larguraAlvo() { return Math.min(166, Math.floor(W * 0.34)); }
  function alturaAlvo() { return Math.min(72, Math.max(54, Math.floor((H - 112) / 3))); }
  function posAlvo(idx) {
    var aW = larguraAlvo(), aH = alturaAlvo();
    var yTop = 34 + aH / 2;
    var yBot = H - 60 - aH / 2;
    var y = yTop + idx * ((yBot - yTop) / 2);
    return { x: Math.min(W * 0.74, W - aW / 2 - 12), y: y };
  }
  function selecionarAlvo(idx) {
    alvoSel = Math.max(0, Math.min(2, idx));
    document.querySelectorAll('[data-alvo]').forEach(function (b) { b.classList.toggle('ativa', parseInt(b.getAttribute('data-alvo'), 10) === alvoSel); });
    tocarSom('clique');
  }
  function atualizarHUD() {
    var elEt = byId('jogo-hud-etapa'), elVd = byId('jogo-hud-vidas'), elPt = byId('jogo-hud-pontos');
    if (elEt) elEt.textContent = Math.min(idxAtual + 1, rodada.length || 8) + ' / ' + (rodada.length || 8);
    if (elVd) elVd.textContent = '🎯 ' + vidas + '/3';
    if (elPt) elPt.textContent = pontos + ' pts';
  }
  function atualizarMissao() {
    var el = byId('jogo-missao-texto');
    if (!el) return;
    el.innerHTML = rodada[idxAtual] ? rodada[idxAtual].enunciado : 'Clique em <strong>Iniciar Disparos</strong> para mirar o canhão!';
  }
  function criarParticulas(x, y, cor) {
    for (var i = 0; i < 24; i++) {
      var ang = Math.random() * Math.PI * 2, vel = 55 + Math.random() * 145;
      particulas.push({ x: x, y: y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 30, r: 2.4 + Math.random() * 3.6, cor: cor, vida: 0.75 + Math.random() * 0.35 });
    }
  }
  var modoTreino = false;
  function iniciarPartida() {
    modoTreino = !!(window.CMAT_PERFIL && window.CMAT_PERFIL.obterStatusConsecutivas && window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO).bloqueado);
    rodada = montarRodada(); idxAtual = 0; vidas = 3; pontos = 0; acertos = 0; combo = 0;
    alvoSel = 1; angAtual = 45;
    tempoMax = VEL_CONFIG[nivelVel].duracao; tempoRestante = tempoMax; multEtapa = VEL_CONFIG[nivelVel].mult;
    particulas = []; popups = []; flashCor = null; flashTempo = 0; estado = 'jogando';
    var ov = byId('jogo-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    var btnP = byId('btn-jogo-pausa'); if (btnP) btnP.textContent = 'Pausar';
    selecionarAlvo(1); atualizarHUD(); atualizarMissao();
  }
  function dispararCanhao(porTempo) {
    if (estado !== 'jogando') return;
    var q = rodada[idxAtual]; if (!q) return;
    estado = 'disparando'; animTiro = 0;
    var esgotado = (porTempo === true);
    var acertou = !esgotado && (alvoSel === q.correta), pa = posAlvo(alvoSel);
    var fracT = tempoMax > 0 ? Math.max(0, Math.min(1, tempoRestante / tempoMax)) : 0;
    if (acertou) {
      acertos += 1; combo += 1;
      var base = q.nivel === 1 ? 100 : (q.nivel === 2 ? 140 : 180);
      var bonusReflexo = Math.round(fracT * 120);
      var ganho = Math.round((base + (combo - 1) * 20) * multEtapa) + bonusReflexo;
      pontos += ganho; flashCor = 'rgba(16, 185, 129, 0.22)'; flashTempo = 0.45;
      tocarSom('acerto'); criarParticulas(pa.x, pa.y, '#34d399');
      popups.push({ x: pa.x, y: pa.y - 24, txt: '+' + ganho + ' pts' + (bonusReflexo > 25 ? ' (⚡+' + bonusReflexo + ')' : ''), cor: '#34d399', vida: 1.35 });
    } else {
      vidas -= 1; combo = 0; flashCor = 'rgba(239, 68, 68, 0.25)'; flashTempo = 0.5;
      tocarSom('erro'); criarParticulas(pa.x, pa.y, '#f87171');
      popups.push({ x: pa.x, y: pa.y - 24, txt: esgotado ? 'Tempo esgotado!' : 'Errou o alvo!', cor: '#f87171', vida: 1.35 });
      if (window.CMAT && window.CMAT.mostrarAviso) window.CMAT.mostrarAviso('Dica: ' + q.explicacao.replace(/<sup>2<\/sup>/gi, '²').replace(/<sup>3<\/sup>/gi, '³').replace(/<[^>]+>/g, ''));
    }
    atualizarHUD();
  }
  function avancarEtapa() {
    idxAtual += 1;
    if (vidas <= 0 || idxAtual >= rodada.length) { finalizarPartida(); return; }
    tempoMax = VEL_CONFIG[nivelVel].duracao; tempoRestante = tempoMax; multEtapa = VEL_CONFIG[nivelVel].mult; estado = 'jogando';
    atualizarHUD(); atualizarMissao();
  }
  function finalizarPartida() {
    estado = 'fim';
    var total = rodada.length || 8, pct = Math.round((acertos / total) * 100);
    var estrelas = pct >= 90 ? 3 : (pct >= 65 ? 2 : (pct >= 40 ? 1 : 0));
    var statusCons = { bloqueado: false, minutosRestantes: 0 };
    if (modoTreino) {
      if (window.CMAT_PERFIL && window.CMAT_PERFIL.obterStatusConsecutivas) statusCons = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
    } else {
      if (window.CMAT_PERFIL && window.CMAT_PERFIL.registrarPontuacao) {
        var res = window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, { pontos: pontos, acertos: acertos, total: total });
        if (res && typeof res.estrelas === 'number') estrelas = res.estrelas;
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, { titulo: 'Canhão com Ângulo (Grupo 6)', tema: 'escuro' });
      }
      statusCons = (window.CMAT_PERFIL && window.CMAT_PERFIL.registrarPartidaConsecutiva)
        ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO) : { bloqueado: false, minutosRestantes: 0 };
    }
    var ov = byId('jogo-overlay'), card = byId('jogo-overlay-card');
    if (ov && card) {
      var st = ''; for (var i = 0; i < 3; i++) st += (i < estrelas ? '★' : '☆');
      var minRest = statusCons.minutosRestantes || 30;
      var avisoCons = modoTreino
        ? '<p style="font-size:0.84rem; color:#fde047; font-weight:700; margin:0 0 0.85rem;">Modo Treino Livre! Esta rodada não alterou estrelas nem ranking — volta a valer em ~' + minRest + ' min.</p>'
        : (statusCons.bloqueado ? '<p style="font-size:0.84rem; color:#fde047; font-weight:700; margin:0 0 0.85rem;">Você completou 3 rodadas valendo! As próximas entram em Modo Treino Livre (volta a valer em ~' + minRest + ' min).</p>' : '');
      var btnNovo = '<button id="btn-jogo-novo" type="button" class="btn-arena ciano" style="width:auto; padding:0.68rem 1.25rem;">' + (statusCons.bloqueado ? 'Treinar em Modo Livre!' : 'Nova Rodada!') + '</button>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Missão Concluída</span>' +
        '<h2 style="font-size:1.35rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">' + (vidas > 0 ? 'Artilharia Trigonométrica!' : 'A munição acabou!') + '</h2>' +
        '<div style="font-size:1.6rem; color:#facc15; letter-spacing:0.15rem; margin:0.25rem 0;">' + st + '</div>' +
        '<p style="font-size:0.9rem; color:#cbd5e1; margin-bottom:0.85rem;">Você acertou <strong>' + acertos + ' de ' + total + '</strong> alvos e somou <strong style="color:#34d399;">' + pontos + ' pontos</strong>.</p>' +
        avisoCons +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">' + btnNovo + '<a href="revisao-cap-12.html" class="btn-arena esmeralda" style="width:auto; padding:0.68rem 1.1rem;">Voltar para Jogo, Kahoot &amp; Revisão</a></div>';
      ov.classList.remove('oculto'); ov.style.display = 'flex';
      var btnN = byId('btn-jogo-novo'); if (btnN) btnN.addEventListener('click', iniciarPartida);
    }
  }
  function mostrarTelaInicial() {
    var ov = byId('jogo-overlay'), card = byId('jogo-overlay-card');
    if (!ov || !card) return;
    card.innerHTML =
      '<span class="fase-tag ciano">Jogo do Grupo 6 • 2D</span>' +
      '<h2 style="font-size:1.38rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">Canhão com Ângulo</h2>' +
      '<p style="font-size:0.88rem; color:#cbd5e1; margin-bottom:0.95rem;">Ajuste o ângulo do canhão (<strong>60°, 45° ou 30°</strong>) clicando no alvo ou usando as teclas <strong>1, 2, 3</strong> e dispare na resposta correta de Pitágoras e Trigonometria!</p>' +
      '<button id="btn-jogo-iniciar" type="button" class="btn-arena ciano" style="width:auto; padding:0.75rem 1.5rem;">Iniciar Disparos →</button>';
    ov.classList.remove('oculto'); ov.style.display = 'flex';
    var btnI = byId('btn-jogo-iniciar'); if (btnI) btnI.addEventListener('click', iniciarPartida);
  }
  function desenharRadicalCanvas(c, x, y, val, fontStr) {
    c.font = fontStr;
    var wVal = c.measureText(val).width + 5;
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(x, y + 1); c.lineTo(x + 4, y + 7); c.lineTo(x + 9, y - 9); c.lineTo(x + 9 + wVal, y - 9);
    c.stroke();
    c.textAlign = 'left'; c.fillText(val, x + 11, y + 1);
    return 9 + wVal;
  }
  function desenharExpressaoCanvas(c, xCenter, yCenter, op) {
    c.save(); c.fillStyle = '#ffffff'; c.textBaseline = 'middle';
    if (!op || op.tipo === 'txt') {
      var txt = op ? op.txt : '';
      c.font = '800 ' + (txt.length > 11 ? 14 : 17) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      c.textAlign = 'center'; c.fillText(txt, xCenter, yCenter); c.restore(); return;
    }
    if (op.tipo === 'frac') {
      c.font = '800 15px Georgia, serif';
      var wF = Math.max(c.measureText(op.num).width, c.measureText(op.den).width, 22) + 10;
      c.textAlign = 'center'; c.fillText(op.num, xCenter, yCenter - 10);
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(xCenter - wF / 2 + 2, yCenter); c.lineTo(xCenter + wF / 2 - 2, yCenter); c.stroke();
      c.fillText(op.den, xCenter, yCenter + 11); c.restore(); return;
    }
    if (op.tipo === 'rad') {
      var f = '800 16px Georgia, serif';
      c.font = f;
      var wPre = op.pre ? c.measureText(op.pre).width : 0;
      var wVal = c.measureText(op.val).width + 5;
      var wPos = op.pos ? c.measureText(op.pos).width : 0;
      var x0 = xCenter - (wPre + 9 + wVal + wPos) / 2;
      c.textAlign = 'left';
      if (op.pre) c.fillText(op.pre, x0, yCenter);
      var wR = desenharRadicalCanvas(c, x0 + wPre, yCenter, op.val, f);
      if (op.pos) c.fillText(op.pos, x0 + wPre + wR + 2, yCenter);
      c.restore(); return;
    }
    if (op.tipo === 'fracRad') {
      var frF = '800 14.5px Georgia, serif';
      c.font = frF;
      var wV = c.measureText(op.valNum).width + 5;
      var wF2 = Math.max(9 + wV, c.measureText(op.den).width, 26) + 8;
      desenharRadicalCanvas(c, xCenter - (9 + wV) / 2, yCenter - 11, op.valNum, frF);
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(xCenter - wF2 / 2 + 2, yCenter + 1); c.lineTo(xCenter + wF2 / 2 - 2, yCenter + 1); c.stroke();
      c.textAlign = 'center'; c.fillText(op.den, xCenter, yCenter + 13);
      c.restore();
    }
  }
  function desenharCena(dt) {
    if (!ctx) return;
    var fracT = tempoMax > 0 ? Math.max(0, Math.min(1, tempoRestante / tempoMax)) : 1;
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0b1120'); grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // Barra de tempo no topo
    ctx.fillStyle = '#0f172a'; ctx.fillRect(28, 12, W - 56, 10);
    ctx.fillStyle = fracT > 0.45 ? '#38bdf8' : (fracT > 0.22 ? '#f59e0b' : '#ef4444');
    ctx.fillRect(28, 12, (W - 56) * fracT, 10);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2; ctx.strokeRect(28, 12, W - 56, 10);

    // Base do canhão à esquerda
    var canX = Math.min(110, Math.floor(W * 0.16)), canY = H - 72;
    var aW = larguraAlvo(), aH = alturaAlvo();
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, H - 52, W, 52);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, H - 52); ctx.lineTo(W, H - 52); ctx.stroke();

    // Arco de transferência de ângulo (transferidor visual)
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(canX, canY, 56, -Math.PI / 2, 0); ctx.stroke();
    ctx.restore();

    // Suavização do ângulo do canhão
    angAtual += (ANGULOS_ALVO[alvoSel] - angAtual) * Math.min(1, dt * 12);
    var paSel = posAlvo(alvoSel);

    // Linha de mira tracejada até o alvo selecionado
    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(canX, canY);
    ctx.quadraticCurveTo((canX + paSel.x) / 2, Math.min(canY, paSel.y) - 48, paSel.x - aW / 2 - 2, paSel.y);
    ctx.stroke();
    ctx.restore();

    // Projétil voando durante disparo
    if (estado === 'disparando') {
      var u = Math.min(1, animTiro / 0.45);
      var mx = (canX + paSel.x) / 2, my = Math.min(canY, paSel.y) - 48;
      var px = (1 - u) * (1 - u) * canX + 2 * (1 - u) * u * mx + u * u * (paSel.x - 40);
      var py = (1 - u) * (1 - u) * canY + 2 * (1 - u) * u * my + u * u * paSel.y;
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
    }

    // Cano do canhão
    ctx.save();
    ctx.translate(canX, canY);
    ctx.rotate(-angAtual * Math.PI / 180);
    ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2;
    ctx.fillRect(0, -10, 62, 20); ctx.strokeRect(0, -10, 62, 20);
    ctx.restore();

    // Roda + avatar do aluno no canhão
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(canX, canY, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (window.CMAT_PERFIL && window.CMAT_PERFIL.desenharAvatarCanvas) {
      var p = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, canX, canY, 17, p.skin, p.cor);
    }
    ctx.fillStyle = '#fde047'; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(angAtual) + '°', canX, canY + 38);

    // 3 Alvos flutuantes à direita
    var qAtual = rodada[idxAtual];
    for (var i = 0; i < 3; i++) {
      var pa = posAlvo(i), ativo = (i === alvoSel), cor = CORES_ALVOS[i];
      if (ativo) {
        ctx.save(); ctx.shadowColor = cor.borda; ctx.shadowBlur = 16;
        ctx.strokeStyle = cor.borda; ctx.lineWidth = 2.8;
        ctx.strokeRect(pa.x - aW / 2 - 3, pa.y - aH / 2 - 3, aW + 6, aH + 6);
        ctx.restore();
      }
      ctx.fillStyle = cor.bg; ctx.strokeStyle = ativo ? cor.borda : '#475569'; ctx.lineWidth = ativo ? 2.4 : 1.5;
      ctx.fillRect(pa.x - aW / 2, pa.y - aH / 2, aW, aH); ctx.strokeRect(pa.x - aW / 2, pa.y - aH / 2, aW, aH);
      ctx.fillStyle = ativo ? '#fef08a' : '#cbd5e1'; ctx.font = '800 10.5px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('ALVO ' + ANGULOS_ALVO[i] + '°', pa.x, pa.y - 23);
      if (qAtual && qAtual.opcoes[i]) desenharExpressaoCanvas(ctx, pa.x, pa.y + 8, qAtual.opcoes[i]);
    }

    particulas.forEach(function (pt) {
      ctx.fillStyle = pt.cor; ctx.globalAlpha = Math.max(0, Math.min(1, pt.vida));
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    popups.forEach(function (pp) {
      ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, pp.vida));
      ctx.font = '800 15px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = pp.cor;
      ctx.fillText(pp.txt, pp.x, pp.y); ctx.restore();
    });
    if (flashTempo > 0 && flashCor) { ctx.fillStyle = flashCor; ctx.fillRect(0, 0, W, H); }

    ctx.save(); ctx.font = '600 11px -apple-system, sans-serif'; ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('Prof. Pedro Ivo Brasil', W - 14, H - 10); ctx.restore();
  }
  function loop(ts) {
    if (!ultimoTs) ultimoTs = ts;
    var dt = Math.min(0.05, (ts - ultimoTs) / 1000); ultimoTs = ts;
    if (estado !== 'pausado') tempoGlobal += dt;
    if (estado === 'jogando') {
      tempoRestante -= dt;
      if (tempoRestante <= 0) { tempoRestante = 0; dispararCanhao(true); }
    } else if (estado === 'disparando') {
      animTiro += dt;
      if (animTiro >= 0.55) avancarEtapa();
    }
    if (flashTempo > 0) flashTempo = Math.max(0, flashTempo - dt);
    for (var i = particulas.length - 1; i >= 0; i--) {
      var p = particulas[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 240 * dt; p.vida -= dt;
      if (p.vida <= 0) particulas.splice(i, 1);
    }
    for (var j = popups.length - 1; j >= 0; j--) {
      var pp = popups[j]; pp.y -= 36 * dt; pp.vida -= dt;
      if (pp.vida <= 0) popups.splice(j, 1);
    }
    desenharCena(dt);
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }
  function ajustarCanvas() {
    if (!canvas) return;
    var wrap = canvas.parentElement, cw = wrap ? wrap.clientWidth : 760;
    W = Math.max(320, cw || 760); H = Math.max(320, Math.round(W * (400 / 760)));
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = '100%'; canvas.style.height = 'auto';
    ctx = canvas.getContext('2d'); if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function iniciarJogo() {
    canvas = byId('canvas-canhao-angulo'); if (!canvas) return;
    ajustarCanvas(); mostrarTelaInicial();
    if (window.CMAT_PERFIL) window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, { titulo: 'Canhão com Ângulo (Grupo 6)', tema: 'escuro' });
    var rngVel = byId('rng-jogo-vel'), valVel = byId('val-jogo-vel');
    if (rngVel) rngVel.addEventListener('input', function () { nivelVel = parseInt(rngVel.value, 10) || 2; if (valVel && VEL_CONFIG[nivelVel]) valVel.textContent = VEL_CONFIG[nivelVel].rotulo; });
    var btnSom = byId('btn-jogo-som');
    if (btnSom) btnSom.addEventListener('click', function () { somAtivo = !somAtivo; btnSom.textContent = somAtivo ? 'Som: ON' : 'Som: OFF'; });
    var btnPausa = byId('btn-jogo-pausa');
    if (btnPausa) btnPausa.addEventListener('click', function () { if (estado === 'jogando') { estado = 'pausado'; btnPausa.textContent = 'Retomar'; } else if (estado === 'pausado') { estado = 'jogando'; btnPausa.textContent = 'Pausar'; } });
    document.querySelectorAll('[data-alvo]').forEach(function (btn) { btn.addEventListener('click', function () { selecionarAlvo(parseInt(btn.getAttribute('data-alvo'), 10)); }); });
    var btnDisp = byId('btn-jogo-disparar'); if (btnDisp) btnDisp.addEventListener('click', function () { dispararCanhao(false); });
    canvas.addEventListener('click', function (ev) {
      if (estado !== 'jogando') return;
      var rect = canvas.getBoundingClientRect(), y = (ev.clientY - rect.top) * (H / (rect.height || H)), melhor = 0, dMin = Infinity;
      for (var i = 0; i < 3; i++) { var d = Math.abs(y - posAlvo(i).y); if (d < dMin) { dMin = d; melhor = i; } }
      if (melhor === alvoSel) dispararCanhao(false); else selecionarAlvo(melhor);
    });
    document.addEventListener('keydown', function (ev) {
      if (estado !== 'jogando') return;
      if (ev.key === '1') selecionarAlvo(0); else if (ev.key === '2') selecionarAlvo(1); else if (ev.key === '3') selecionarAlvo(2);
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); selecionarAlvo(alvoSel - 1); }
      else if (ev.key === 'ArrowDown') { ev.preventDefault(); selecionarAlvo(alvoSel + 1); }
      else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dispararCanhao(); }
    });
    window.addEventListener('resize', ajustarCanvas);
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }
  document.addEventListener('DOMContentLoaded', iniciarJogo);
  window.CMAT_JOGO_G6 = { BANCO_CANHAO: BANCO_CANHAO, VEL_CONFIG: VEL_CONFIG, montarRodada: montarRodada };
})();
