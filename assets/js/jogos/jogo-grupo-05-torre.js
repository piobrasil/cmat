/* =========================================================================
   CMAT — Jogo do Grupo 5: Defesa da Torre (2D)
   Livro 5 • Grupo 5 • Capítulos 9 e 10 (Eq. 2º Grau e Redutíveis)
   36 questões (12 Nível 1 + 12 Nível 2 + 12 Nível 3) • Rodadas 3-3-2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-05';
  var HISTORICO = { nivel1: [], nivel2: [], nivel3: [] };

  function opTxt(t) { return { tipo: 'txt', txt: String(t) }; }
  function opFrac(num, den, pre) { return { tipo: 'frac', num: String(num), den: String(den), pre: pre || '' }; }
  function opRad(val, pre) { return { tipo: 'rad', val: String(val), pre: pre || '' }; }
  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }

  var BANCO_TORRE = {
    nivel1: [
      { enunciado: 'Calcule Δ de <strong><span class="m-var">x</span><sup>2</sup> − 6<span class="m-var">x</span> + 5 = 0</strong>:', opcoes: [opTxt('16'), opTxt('56'), opTxt('36')], correta: 0, explicacao: 'Δ = 36 − 20 = 16.' },
      { enunciado: 'Quais são as raízes de <strong><span class="m-var">x</span><sup>2</sup> − 5<span class="m-var">x</span> + 6 = 0</strong>?', opcoes: [opTxt('2 e 3'), opTxt('−2 e −3'), opTxt('1 e 6')], correta: 0, explicacao: 'S = 5 e P = 6 ⇒ 2 e 3.' },
      { enunciado: 'Quais são as raízes de <strong><span class="m-var">x</span><sup>2</sup> − 49 = 0</strong>?', opcoes: [opTxt('−7 e 7'), opTxt('7 apenas'), opTxt('0 e 49')], correta: 0, explicacao: 'x<sup>2</sup> = 49 ⇒ x = ±7.' },
      { enunciado: 'Quais são as raízes de <strong><span class="m-var">x</span><sup>2</sup> − 8<span class="m-var">x</span> = 0</strong>?', opcoes: [opTxt('0 e 8'), opTxt('−8 e 8'), opTxt('1 e 8')], correta: 0, explicacao: 'x(x − 8) = 0 ⇒ 0 e 8.' },
      { enunciado: 'Quando <strong>Δ = 0</strong>, a equação do 2º grau possui:', opcoes: [opTxt('Raiz dupla'), opTxt('Sem raiz real'), opTxt('3 raízes')], correta: 0, explicacao: 'Δ = 0 gera duas raízes reais iguais (raiz dupla).' },
      { enunciado: 'Em <strong><span class="m-var">x</span><sup>2</sup> − 9<span class="m-var">x</span> + 20 = 0</strong>, qual é a soma das raízes?', opcoes: [opTxt('9'), opTxt('−9'), opTxt('20')], correta: 0, explicacao: 'S = −b/a = 9.' },
      { enunciado: 'Resolva a equação irracional <strong>' + r('<span class="m-var">x</span>') + ' = 6</strong>:', opcoes: [opTxt('x = 36'), opTxt('x = 12'), opTxt('x = ±36')], correta: 0, explicacao: 'x = 6<sup>2</sup> = 36.' },
      { enunciado: 'Qual é a solução de <strong>' + r('<span class="m-var">x</span>') + ' = −4</strong> em ℝ?', opcoes: [opTxt('S = ∅'), opTxt('x = 16'), opTxt('x = −16')], correta: 0, explicacao: 'Raiz quadrada real nunca é negativa.' },
      { enunciado: 'Quais são as raízes reais de <strong><span class="m-var">x</span><sup>4</sup> − 16 = 0</strong>?', opcoes: [opTxt('−2 e 2'), opTxt('−4 e 4'), opTxt('2 apenas')], correta: 0, explicacao: 'x<sup>2</sup> = 4 ⇒ x = ±2.' },
      { enunciado: 'Quais dois números têm <strong>soma 7</strong> e <strong>produto 12</strong>?', opcoes: [opTxt('3 e 4'), opTxt('2 e 6'), opTxt('2 e 5')], correta: 0, explicacao: '3 + 4 = 7 e 3 · 4 = 12.' },
      { enunciado: 'Em <strong><span class="m-var">x</span><sup>2</sup> − 7<span class="m-var">x</span> + 10 = 0</strong>, as raízes são:', opcoes: [opTxt('2 e 5'), opTxt('−2 e −5'), opTxt('1 e 10')], correta: 0, explicacao: '2 + 5 = 7 e 2 · 5 = 10.' },
      { enunciado: 'Resolva <strong>' + r('<span class="m-var">x</span> + 4') + ' = 3</strong>:', opcoes: [opTxt('x = 5'), opTxt('x = 13'), opTxt('x = 1')], correta: 0, explicacao: 'x + 4 = 9 ⇒ x = 5.' }
    ],
    nivel2: [
      { enunciado: 'Resolva <strong>2<span class="m-var">x</span><sup>2</sup> − 7<span class="m-var">x</span> + 3 = 0</strong>:', opcoes: [opTxt('3 e 0,5'), opTxt('3 e 2'), opTxt('−3 e 0,5')], correta: 0, explicacao: 'Δ = 25; x = (7 ± 5)/4 ⇒ 3 e 0,5.' },
      { enunciado: 'Em <strong><span class="m-var">x</span><sup>2</sup> − 6<span class="m-var">x</span> + <span class="m-var">k</span> = 0</strong>, qual <span class="m-var">k</span> faz <strong>Δ = 0</strong>?', opcoes: [opTxt('k = 9'), opTxt('k = 6'), opTxt('k = 12')], correta: 0, explicacao: '36 − 4k = 0 ⇒ k = 9.' },
      { enunciado: 'Quais são as raízes reais de <strong><span class="m-var">x</span><sup>4</sup> − 5<span class="m-var">x</span><sup>2</sup> + 4 = 0</strong>?', opcoes: [opTxt('±1 e ±2'), opTxt('1 e 4'), opTxt('±1 e ±4')], correta: 0, explicacao: 'y = 1 ou y = 4 ⇒ x = ±1 ou ±2.' },
      { enunciado: 'Resolva e verifique: <strong>' + r('<span class="m-var">x</span> + 6') + ' = <span class="m-var">x</span></strong>:', opcoes: [opTxt('x = 3'), opTxt('3 e −2'), opTxt('x = −2')], correta: 0, explicacao: '−2 é raiz estranha; apenas x = 3 satisfaz.' },
      { enunciado: 'Em <strong>2<span class="m-var">x</span><sup>2</sup> − 10<span class="m-var">x</span> + 12 = 0</strong>, quanto vale o produto das raízes?', opcoes: [opTxt('6'), opTxt('12'), opTxt('5')], correta: 0, explicacao: 'P = 12/2 = 6.' },
      { enunciado: 'Resolva o sistema <strong><span class="m-var">x</span> + <span class="m-var">y</span> = 5</strong> e <strong><span class="m-var">x</span><sup>2</sup> + <span class="m-var">y</span><sup>2</sup> = 13</strong>:', opcoes: [opTxt('(2,3) e (3,2)'), opTxt('(1,4) e (4,1)'), opTxt('(2,5) e (5,2)')], correta: 0, explicacao: '2<sup>2</sup> + 3<sup>2</sup> = 13 e 2 + 3 = 5.' },
      { enunciado: 'Quantas raízes reais possui <strong><span class="m-var">x</span><sup>4</sup> − 9<span class="m-var">x</span><sup>2</sup> = 0</strong>?', opcoes: [opTxt('3 raízes'), opTxt('2 raízes'), opTxt('4 raízes')], correta: 0, explicacao: 'x = 0, x = 3 e x = −3.' },
      { enunciado: 'Qual é a maior raiz de <strong><span class="m-var">x</span><sup>2</sup> − 3<span class="m-var">x</span> − 10 = 0</strong>?', opcoes: [opTxt('5'), opTxt('2'), opTxt('10')], correta: 0, explicacao: 'Raízes 5 e −2 ⇒ maior = 5.' },
      { enunciado: 'Resolva <strong>' + r('4<span class="m-var">x</span> − 3') + ' = ' + r('<span class="m-var">x</span> + 9') + '</strong>:', opcoes: [opTxt('x = 4'), opTxt('x = 3'), opTxt('x = 6')], correta: 0, explicacao: '3x = 12 ⇒ x = 4.' },
      { enunciado: 'Um retângulo tem perímetro <strong>20 m</strong> e área <strong>24 m<sup>2</sup></strong>. Quais são seus lados?', opcoes: [opTxt('4 m e 6 m'), opTxt('3 m e 8 m'), opTxt('2 m e 12 m')], correta: 0, explicacao: 'x + y = 10 e xy = 24 ⇒ 4 e 6.' },
      { enunciado: 'Qual equação tem raízes <strong>−2 e 5</strong>?', opcoes: [opTxt('x² − 3x − 10 = 0'), opTxt('x² + 3x − 10 = 0'), opTxt('x² − 3x + 10 = 0')], correta: 0, explicacao: 'S = 3 e P = −10 ⇒ x<sup>2</sup> − 3x − 10 = 0.' },
      { enunciado: 'Quantas raízes reais tem <strong><span class="m-var">x</span><sup>4</sup> + 5<span class="m-var">x</span><sup>2</sup> + 4 = 0</strong>?', opcoes: [opTxt('Nenhuma'), opTxt('2 raízes'), opTxt('4 raízes')], correta: 0, explicacao: 'y = −1 ou −4 (ambos negativos) ⇒ S = ∅.' }
    ],
    nivel3: [
      { enunciado: 'Sendo x₁ e x₂ raízes de <strong><span class="m-var">x</span><sup>2</sup> − 6<span class="m-var">x</span> + 5 = 0</strong>, quanto vale <strong>1/x₁ + 1/x₂</strong>?', opcoes: [opFrac('6', '5'), opFrac('5', '6'), opTxt('6')], correta: 0, explicacao: 'S/P = 6/5.' },
      { enunciado: 'Sendo x₁ e x₂ raízes de <strong><span class="m-var">x</span><sup>2</sup> − 7<span class="m-var">x</span> + 10 = 0</strong>, quanto vale <strong>x₁<sup>2</sup> + x₂<sup>2</sup></strong>?', opcoes: [opTxt('29'), opTxt('49'), opTxt('39')], correta: 0, explicacao: 'S<sup>2</sup> − 2P = 49 − 20 = 29.' },
      { enunciado: 'Resolva <strong><span class="m-var">x</span><sup>2</sup> − 4<span class="m-var">x</span> + 1 = 0</strong>:', opcoes: [opRad('3', '2 ± '), opRad('5', '2 ± '), opRad('3', '4 ± ')], correta: 0, explicacao: '(4 ± 2' + r('3') + ')/2 = 2 ± ' + r('3') + '.' },
      { enunciado: 'Resolva <strong>' + r('<span class="m-var">x</span> + 7') + ' − ' + r('<span class="m-var">x</span>') + ' = 1</strong>:', opcoes: [opTxt('x = 9'), opTxt('x = 16'), opTxt('x = 4')], correta: 0, explicacao: 'x + 7 = 1 + 2' + r('x') + ' + x ⇒ x = 9.' },
      { enunciado: 'Qual <span class="m-var">k</span> faz <strong><span class="m-var">y</span> = 2<span class="m-var">x</span> + <span class="m-var">k</span></strong> tangenciar <strong><span class="m-var">y</span> = <span class="m-var">x</span><sup>2</sup></strong>?', opcoes: [opTxt('k = −1'), opTxt('k = 1'), opTxt('k = −4')], correta: 0, explicacao: 'Δ = 4 + 4k = 0 ⇒ k = −1.' },
      { enunciado: 'Em <strong><span class="m-var">x</span><sup>2</sup> − 12<span class="m-var">x</span> + <span class="m-var">k</span> = 0</strong>, uma raiz é o <strong>dobro</strong> da outra. Quanto vale <span class="m-var">k</span>?', opcoes: [opTxt('32'), opTxt('24'), opTxt('36')], correta: 0, explicacao: 'Raízes 4 e 8 ⇒ k = 32.' },
      { enunciado: 'Qual é o produto das 4 raízes reais de <strong><span class="m-var">x</span><sup>4</sup> − 13<span class="m-var">x</span><sup>2</sup> + 36 = 0</strong>?', opcoes: [opTxt('36'), opTxt('−36'), opTxt('13')], correta: 0, explicacao: '(−3)(−2)(2)(3) = 36.' },
      { enunciado: 'Resolva e verifique: <strong>' + r('<span class="m-var">x</span> + 2') + ' = <span class="m-var">x</span> − 4</strong>:', opcoes: [opTxt('x = 7'), opTxt('7 e 2'), opTxt('x = 2')], correta: 0, explicacao: '2 é estranha (2 − 4 = −2); só x = 7.' },
      { enunciado: 'Resolva <strong><span class="m-var">x</span> + <span class="m-var">y</span> = 7</strong> e <strong><span class="m-var">x</span><sup>2</sup> + <span class="m-var">y</span><sup>2</sup> = 25</strong>:', opcoes: [opTxt('(3,4) e (4,3)'), opTxt('(2,5) e (5,2)'), opTxt('(1,6) e (6,1)')], correta: 0, explicacao: '3<sup>2</sup> + 4<sup>2</sup> = 25 e 3 + 4 = 7.' },
      { enunciado: 'Para quais <span class="m-var">m</span> a equação <strong><span class="m-var">x</span><sup>2</sup> − 4<span class="m-var">x</span> + <span class="m-var">m</span> = 0</strong> tem 2 raízes reais distintas?', opcoes: [opTxt('m < 4'), opTxt('m > 4'), opTxt('m = 4')], correta: 0, explicacao: '16 − 4m > 0 ⇒ m < 4.' },
      { enunciado: 'Resolva <strong>' + r('6 + ' + r('<span class="m-var">x</span>')) + ' = 3</strong>:', opcoes: [opTxt('x = 9'), opTxt('x = 3'), opTxt('x = 81')], correta: 0, explicacao: '6 + ' + r('x') + ' = 9 ⇒ ' + r('x') + ' = 3 ⇒ x = 9.' },
      { enunciado: 'A maior raiz real de <strong><span class="m-var">x</span><sup>4</sup> − 29<span class="m-var">x</span><sup>2</sup> + 100 = 0</strong> é:', opcoes: [opTxt('5'), opTxt('2'), opTxt('25')], correta: 0, explicacao: 'y = 4 ou 25 ⇒ raízes ±2 e ±5 ⇒ maior = 5.' }
    ]
  };

  var VEL_CONFIG = {
    1: { duracao: 24, mult: 1.0,  rotulo: '1 — Tranquila • Bônus ×1' },
    2: { duracao: 18, mult: 1.25, rotulo: '2 — Calma • Bônus ×1,25' },
    3: { duracao: 13, mult: 1.5,  rotulo: '3 — Média • Bônus ×1,5' },
    4: { duracao: 9.5, mult: 2.0, rotulo: '4 — Rápida • Bônus ×2' },
    5: { duracao: 7.0, mult: 2.5, rotulo: '5 — Turbo • Bônus ×2,5' }
  };

  var CORES_DRONES = [
    { bg: '#3b0764', borda: '#c084fc' },
    { bg: '#0c4a6e', borda: '#38bdf8' },
    { bg: '#064e3b', borda: '#34d399' }
  ];

  var canvas, ctx, W = 760, H = 400;
  var estado = 'inicio', nivelVel = 2, somAtivo = true, audioCtx = null;
  var rodada = [], idxAtual = 0, vidas = 3, pontos = 0, acertos = 0, combo = 0;
  var rotaSel = 1, torreX = 0, tempoRestante = 18, tempoMax = 18, animLaser = 0, multEtapa = 1.25;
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
    var i1 = sortearSemRepetir('nivel1', BANCO_TORRE.nivel1.length, 3);
    var i2 = sortearSemRepetir('nivel2', BANCO_TORRE.nivel2.length, 3);
    var i3 = sortearSemRepetir('nivel3', BANCO_TORRE.nivel3.length, 2);
    var lista = [];
    i1.forEach(function (i) { lista.push({ nivel: 1, q: BANCO_TORRE.nivel1[i] }); });
    i2.forEach(function (i) { lista.push({ nivel: 2, q: BANCO_TORRE.nivel2[i] }); });
    i3.forEach(function (i) { lista.push({ nivel: 3, q: BANCO_TORRE.nivel3[i] }); });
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
      if (tipo === 'acerto') { osc.type = 'triangle'; osc.frequency.setValueAtTime(560, t); osc.frequency.exponentialRampToValueAtTime(920, t + 0.16); gain.gain.setValueAtTime(0.14, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24); osc.start(t); osc.stop(t + 0.25); }
      else if (tipo === 'erro') { osc.type = 'sawtooth'; osc.frequency.setValueAtTime(200, t); osc.frequency.linearRampToValueAtTime(115, t + 0.22); gain.gain.setValueAtTime(0.11, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26); osc.start(t); osc.stop(t + 0.27); }
      else { osc.type = 'sine'; osc.frequency.setValueAtTime(420, t); gain.gain.setValueAtTime(0.05, t); gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08); osc.start(t); osc.stop(t + 0.09); }
    } catch (e) {}
  }
  function centroRotaX(idx) { return W * (0.22 + idx * 0.28); }
  function selecionarRota(idx) {
    rotaSel = Math.max(0, Math.min(2, idx));
    document.querySelectorAll('[data-rota]').forEach(function (b) { b.classList.toggle('ativa', parseInt(b.getAttribute('data-rota'), 10) === rotaSel); });
    tocarSom('clique');
  }
  function atualizarHUD() {
    var elEt = byId('jogo-hud-etapa'), elVd = byId('jogo-hud-vidas'), elPt = byId('jogo-hud-pontos');
    if (elEt) elEt.textContent = Math.min(idxAtual + 1, rodada.length || 8) + ' / ' + (rodada.length || 8);
    if (elVd) elVd.textContent = '🏰 ' + vidas + '/3';
    if (elPt) elPt.textContent = pontos + ' pts';
  }
  function atualizarMissao() {
    var el = byId('jogo-missao-texto');
    if (!el) return;
    el.innerHTML = rodada[idxAtual] ? rodada[idxAtual].enunciado : 'Clique em <strong>Iniciar Defesa</strong> para proteger a torre!';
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
    rotaSel = 1; torreX = centroRotaX(1);
    tempoMax = VEL_CONFIG[nivelVel].duracao; tempoRestante = tempoMax; multEtapa = VEL_CONFIG[nivelVel].mult;
    particulas = []; popups = []; flashCor = null; flashTempo = 0; estado = 'jogando';
    var ov = byId('jogo-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    var btnP = byId('btn-jogo-pausa'); if (btnP) btnP.textContent = 'Pausar';
    selecionarRota(1); atualizarHUD(); atualizarMissao();
  }
  function dispararLaser(porTempo) {
    if (estado !== 'jogando') return;
    var q = rodada[idxAtual]; if (!q) return;
    estado = 'disparando'; animLaser = 0;
    var esgotado = (porTempo === true);
    var acertou = !esgotado && (rotaSel === q.correta), fx = centroRotaX(rotaSel);
    var fracT = tempoMax > 0 ? Math.max(0, Math.min(1, tempoRestante / tempoMax)) : 0;
    var droneY = 58 + (1 - fracT) * (H - 210);
    if (acertou) {
      acertos += 1; combo += 1;
      var base = q.nivel === 1 ? 100 : (q.nivel === 2 ? 140 : 180);
      var bonusReflexo = Math.round(fracT * 120);
      var ganho = Math.round((base + (combo - 1) * 20) * multEtapa) + bonusReflexo;
      pontos += ganho; flashCor = 'rgba(16, 185, 129, 0.22)'; flashTempo = 0.45;
      tocarSom('acerto'); criarParticulas(fx, droneY, '#34d399');
      popups.push({ x: fx, y: droneY - 20, txt: '+' + ganho + ' pts' + (bonusReflexo > 25 ? ' (⚡+' + bonusReflexo + ')' : ''), cor: '#34d399', vida: 1.35 });
    } else {
      vidas -= 1; combo = 0; flashCor = 'rgba(239, 68, 68, 0.25)'; flashTempo = 0.5;
      tocarSom('erro'); criarParticulas(fx, H - 85, '#f87171');
      popups.push({ x: fx, y: H - 115, txt: esgotado ? 'Tempo esgotado!' : 'Torre atingida!', cor: '#f87171', vida: 1.35 });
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
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, { titulo: 'Defesa da Torre (Grupo 5)', tema: 'escuro' });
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
        '<span class="fase-tag esmeralda">Batalha Encerrada</span>' +
        '<h2 style="font-size:1.35rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">' + (vidas > 0 ? 'Torre Protegida!' : 'Os escudos caíram!') + '</h2>' +
        '<div style="font-size:1.6rem; color:#facc15; letter-spacing:0.15rem; margin:0.25rem 0;">' + st + '</div>' +
        '<p style="font-size:0.9rem; color:#cbd5e1; margin-bottom:0.85rem;">Você interceptou <strong>' + acertos + ' de ' + total + '</strong> ondas e somou <strong style="color:#34d399;">' + pontos + ' pontos</strong>.</p>' +
        avisoCons +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">' + btnNovo + '<a href="revisao-cap-10.html" class="btn-arena esmeralda" style="width:auto; padding:0.68rem 1.1rem;">Voltar para Jogo, Kahoot &amp; Revisão</a></div>';
      ov.classList.remove('oculto'); ov.style.display = 'flex';
      var btnN = byId('btn-jogo-novo'); if (btnN) btnN.addEventListener('click', iniciarPartida);
    }
  }
  function mostrarTelaInicial() {
    var ov = byId('jogo-overlay'), card = byId('jogo-overlay-card');
    if (!ov || !card) return;
    card.innerHTML =
      '<span class="fase-tag ciano">Jogo do Grupo 5 • 2D</span>' +
      '<h2 style="font-size:1.38rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">Defesa da Torre</h2>' +
      '<p style="font-size:0.88rem; color:#cbd5e1; margin-bottom:0.95rem;">Resolva a equação no painel superior, mire na <strong>Rota correta (1, 2 ou 3)</strong> e dispare o raio antes que as naves cheguem à sua torre!</p>' +
      '<button id="btn-jogo-iniciar" type="button" class="btn-arena ciano" style="width:auto; padding:0.75rem 1.5rem;">Iniciar Defesa →</button>';
    ov.classList.remove('oculto'); ov.style.display = 'flex';
    var btnI = byId('btn-jogo-iniciar'); if (btnI) btnI.addEventListener('click', iniciarPartida);
  }
  function desenharExpressaoCanvas(c, xCenter, yCenter, op) {
    c.save(); c.fillStyle = '#ffffff'; c.textBaseline = 'middle';
    if (!op || op.tipo === 'txt') {
      var txt = op ? op.txt : '';
      c.font = '800 ' + (txt.length > 13 ? 13 : (txt.length > 9 ? 15 : 17.5)) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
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
      c.font = '800 16px Georgia, serif';
      var wPre = op.pre ? c.measureText(op.pre).width : 0;
      var wVal = c.measureText(op.val).width + 6;
      var wRad = 13 + wVal;
      var x0 = xCenter - (wPre + wRad) / 2;
      c.textAlign = 'left';
      if (op.pre) c.fillText(op.pre, x0, yCenter);
      var rx = x0 + wPre;
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.9;
      c.beginPath();
      c.moveTo(rx, yCenter + 1); c.lineTo(rx + 4, yCenter + 7); c.lineTo(rx + 10, yCenter - 10); c.lineTo(rx + 10 + wVal, yCenter - 10);
      c.stroke();
      c.fillText(op.val, rx + 12, yCenter + 1); c.restore();
    }
  }
  function desenharCena(dt) {
    if (!ctx) return;
    var fracT = tempoMax > 0 ? Math.max(0, Math.min(1, tempoRestante / tempoMax)) : 1;
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#090d1a'); grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // 3 rotas verticais de descida
    for (var rIdx = 0; rIdx < 3; rIdx++) {
      var rx = centroRotaX(rIdx);
      ctx.strokeStyle = (rIdx === rotaSel) ? 'rgba(56, 189, 248, 0.32)' : 'rgba(148, 163, 184, 0.1)';
      ctx.lineWidth = (rIdx === rotaSel) ? 2 : 1;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(rx, 24); ctx.lineTo(rx, H - 76); ctx.stroke();
    }
    ctx.setLineDash([]);

    // Drones descendo conforme tempo passa
    var qAtual = rodada[idxAtual];
    var droneY = 58 + (1 - fracT) * (H - 210);
    var dW = Math.min(152, Math.floor(W * 0.25)), dH = 66;
    for (var i = 0; i < 3; i++) {
      var cx = centroRotaX(i), ativo = (i === rotaSel), cor = CORES_DRONES[i];
      if (ativo) {
        ctx.save(); ctx.shadowColor = cor.borda; ctx.shadowBlur = 16;
        ctx.strokeStyle = cor.borda; ctx.lineWidth = 2.8;
        ctx.strokeRect(cx - dW / 2 - 3, droneY - dH / 2 - 3, dW + 6, dH + 6);
        ctx.restore();
      }
      ctx.fillStyle = cor.bg; ctx.strokeStyle = ativo ? cor.borda : '#475569'; ctx.lineWidth = ativo ? 2.4 : 1.5;
      ctx.fillRect(cx - dW / 2, droneY - dH / 2, dW, dH); ctx.strokeRect(cx - dW / 2, droneY - dH / 2, dW, dH);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '800 10px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('ROTA ' + (i + 1), cx, droneY - 20);
      if (qAtual && qAtual.opcoes[i]) desenharExpressaoCanvas(ctx, cx, droneY + 8, qAtual.opcoes[i]);
    }

    // Muralha da Torre na base
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, H - 64, W, 64);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, H - 64); ctx.lineTo(W, H - 64); ctx.stroke();

    // Torre móvel com avatar do aluno
    torreX += (centroRotaX(rotaSel) - torreX) * Math.min(1, dt * 13);
    if (estado === 'disparando') {
      ctx.save(); ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(torreX, H - 82); ctx.lineTo(torreX, droneY + dH / 2); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
    ctx.fillRect(torreX - 36, H - 88, 72, 42); ctx.strokeRect(torreX - 36, H - 88, 72, 42);
    if (window.CMAT_PERFIL && window.CMAT_PERFIL.desenharAvatarCanvas) {
      var p = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, torreX, H - 67, 16, p.skin, p.cor);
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
      if (tempoRestante <= 0) { tempoRestante = 0; dispararLaser(true); }
    } else if (estado === 'disparando') {
      animLaser += dt;
      if (animLaser >= 0.55) avancarEtapa();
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
    if (torreX === 0) torreX = centroRotaX(rotaSel);
  }
  function iniciarJogo() {
    canvas = byId('canvas-defesa-torre'); if (!canvas) return;
    ajustarCanvas(); mostrarTelaInicial();
    if (window.CMAT_PERFIL) window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, { titulo: 'Defesa da Torre (Grupo 5)', tema: 'escuro' });
    var rngVel = byId('rng-jogo-vel'), valVel = byId('val-jogo-vel');
    if (rngVel) rngVel.addEventListener('input', function () { nivelVel = parseInt(rngVel.value, 10) || 2; if (valVel && VEL_CONFIG[nivelVel]) valVel.textContent = VEL_CONFIG[nivelVel].rotulo; });
    var btnSom = byId('btn-jogo-som');
    if (btnSom) btnSom.addEventListener('click', function () { somAtivo = !somAtivo; btnSom.textContent = somAtivo ? 'Som: ON' : 'Som: OFF'; });
    var btnPausa = byId('btn-jogo-pausa');
    if (btnPausa) btnPausa.addEventListener('click', function () { if (estado === 'jogando') { estado = 'pausado'; btnPausa.textContent = 'Retomar'; } else if (estado === 'pausado') { estado = 'jogando'; btnPausa.textContent = 'Pausar'; } });
    document.querySelectorAll('[data-rota]').forEach(function (btn) { btn.addEventListener('click', function () { selecionarRota(parseInt(btn.getAttribute('data-rota'), 10)); }); });
    var btnDisp = byId('btn-jogo-disparar'); if (btnDisp) btnDisp.addEventListener('click', function () { dispararLaser(false); });
    canvas.addEventListener('click', function (ev) {
      if (estado !== 'jogando') return;
      var rect = canvas.getBoundingClientRect(), x = (ev.clientX - rect.left) * (W / (rect.width || W)), melhor = 0, dMin = Infinity;
      for (var i = 0; i < 3; i++) { var d = Math.abs(x - centroRotaX(i)); if (d < dMin) { dMin = d; melhor = i; } }
      if (melhor === rotaSel) dispararLaser(false); else selecionarRota(melhor);
    });
    document.addEventListener('keydown', function (ev) {
      if (estado !== 'jogando') return;
      if (ev.key === '1') selecionarRota(0); else if (ev.key === '2') selecionarRota(1); else if (ev.key === '3') selecionarRota(2);
      else if (ev.key === 'ArrowLeft') selecionarRota(rotaSel - 1); else if (ev.key === 'ArrowRight') selecionarRota(rotaSel + 1);
      else if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); dispararLaser(); }
    });
    window.addEventListener('resize', ajustarCanvas);
    if (window.requestAnimationFrame) window.requestAnimationFrame(loop);
  }
  document.addEventListener('DOMContentLoaded', iniciarJogo);
  window.CMAT_JOGO_G5 = { BANCO_TORRE: BANCO_TORRE, VEL_CONFIG: VEL_CONFIG, montarRodada: montarRodada };
})();
