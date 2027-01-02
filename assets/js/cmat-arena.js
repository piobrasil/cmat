/* =========================================================================
   CMAT — Arena ao Vivo (Host Projetor: Celular + Mão Levantada)
   • Dois momentos: 'abertura' (5q padrão / 8q expandido) e 'fechamento' (8q / 12q)
   • Duas modalidades: 'celular' (PIN + QR offline + Passaporte) e 'mao' (CFIS)
   • Trava por senha docente (cliente + validação no Apps Script para sala ao vivo)
   • 5 s de leitura obrigatória + 30/60/90 s (+ botão +30 s sempre disponível)
   • Pontuação 80% acerto + 20% rapidez (separada do ranking geral ★ CMAT)
   • Pódio fiel ao Kahoot! com sprites *_festa.png + halo na cor do Passaporte
   • "PARABÉNS TURMA!" com Prof. Pedro Ivo quando 100% da turma acerta
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SHAPES = ['▲', '◆', '●', '■'];
  var LETRAS = ['A', 'B', 'C', 'D'];
  var LEITURA_MS = 5000;
  var TEMPO_NIVEL = { facil: 30, media: 60, dificil: 90 };
  var SKINS_PNG = {
    astro: 'astro_festa.png',
    robo: 'robo_festa.png',
    coruja: 'coruja_festa.png',
    raposa: 'raposa_festa.png',
    gato: 'gato_festa.png',
    lince: 'lince_festa.png',
    dragao: 'dragao_festa.png',
    coroa: 'coroa_festa.png',
    fenix: 'fenix_festa.png',
    nave: 'nave_festa.png',
    lobo: 'lobo_festa.png'
  };
  var POSES_PEDRO = ['pedro_confetes.png', 'pedro_pulo.png', 'pedro_aura.png', 'pedro_moonwalk.png', 'pedro_corrida.png'];
  var idxPosePedro = 0;
  var BASE_PUBLICA = 'https://piobrasil.github.io/cmat/';

  function getBasePath() {
    var b = (document.body && document.body.getAttribute('data-base')) || './';
    return b.endsWith('/') ? b : (b + '/');
  }

  function getEndpoint() {
    return String(window.CMAT_RANKING_ENDPOINT || '').trim();
  }

  function spriteUrl(skin) {
    var arq = SKINS_PNG[skin] || SKINS_PNG.astro;
    return getBasePath() + 'assets/img/celebracoes/' + arq;
  }

  function pedroUrl() {
    var arq = POSES_PEDRO[idxPosePedro % POSES_PEDRO.length];
    idxPosePedro++;
    return getBasePath() + 'assets/img/celebracoes/' + arq;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fmtPin(pin) {
    var s = String(pin || '');
    return s.length === 6 ? s.slice(0, 3) + ' ' + s.slice(3) : s;
  }

  function montarUrlAluno(pin) {
    var base = BASE_PUBLICA;
    if (window.location && /^https?:/i.test(window.location.origin) && window.location.hostname.indexOf('github.io') >= 0) {
      try { base = new URL(getBasePath(), window.location.href).href; } catch (e) {}
    }
    return base + 'arena.html?pin=' + encodeURIComponent(pin);
  }

  function movimentoReduzido() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }

  function baixarCsv(nome, linhas) {
    var csv = linhas.map(function (r) {
      return r.map(function (c) { return '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"'; }).join(';');
    }).join('\r\n');
    var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); if (a.parentNode) a.parentNode.removeChild(a); }, 400);
  }

  /* ==================== WEB AUDIO: 4 TRILHAS DISTINTAS + SFX (100% OFFLINE) ==================== */
  var audioCtx = null;
  var somAtivo = true;
  var trilhaHandle = null;
  var trilhaIdAtual = '';
  var trilhaPasso = 0;

  var NOTA = {
    R: 0,
    A2: 110.00, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
  };

  // 4 trilhas sonoras exclusivas:
  // 1) abertura_celular  — Brisa Matinal (marimba F maior, leve e dinâmica)
  // 2) abertura_mao      — Pulso Leve (pizzicato G maior, serena para falar por cima)
  // 3) fechamento_celular — Arena Show (synth Ré menor estilo Kahoot!, energética)
  // 4) fechamento_mao    — Desafio em Sala (groove Dó maior / Lá menor, animada e clara)
  var TRILHAS = {
    abertura_celular: {
      stepMs: 168,
      melTipo: 'triangle', melVol: 0.055,
      basTipo: 'sine', basVol: 0.068,
      kickVol: 0.06,
      mel: [NOTA.F4,NOTA.R,NOTA.A4,NOTA.C5,NOTA.R,NOTA.A4,NOTA.G4,NOTA.R, NOTA.D4,NOTA.R,NOTA.F4,NOTA.A4,NOTA.R,NOTA.G4,NOTA.F4,NOTA.R,
            NOTA.G4,NOTA.R,NOTA.Bb4,NOTA.D5,NOTA.R,NOTA.C5,NOTA.Bb4,NOTA.R, NOTA.C5,NOTA.R,NOTA.A4,NOTA.G4,NOTA.F4,NOTA.R,NOTA.C4,NOTA.R],
      bas: [NOTA.F3,NOTA.R,NOTA.R,NOTA.C3,NOTA.F3,NOTA.R,NOTA.R,NOTA.C3, NOTA.D3,NOTA.R,NOTA.R,NOTA.A3,NOTA.D3,NOTA.R,NOTA.R,NOTA.A3,
            NOTA.G3,NOTA.R,NOTA.R,NOTA.D3,NOTA.G3,NOTA.R,NOTA.R,NOTA.D3, NOTA.C3,NOTA.R,NOTA.E3,NOTA.R,NOTA.G3,NOTA.R,NOTA.C3,NOTA.R]
    },
    abertura_mao: {
      stepMs: 228,
      melTipo: 'sine', melVol: 0.048,
      basTipo: 'triangle', basVol: 0.045,
      kickVol: 0.03,
      mel: [NOTA.G4,NOTA.R,NOTA.B4,NOTA.R,NOTA.D5,NOTA.R,NOTA.B4,NOTA.R, NOTA.E4,NOTA.R,NOTA.G4,NOTA.R,NOTA.B4,NOTA.R,NOTA.A4,NOTA.R,
            NOTA.C4,NOTA.R,NOTA.E4,NOTA.R,NOTA.G4,NOTA.R,NOTA.E4,NOTA.R, NOTA.D4,NOTA.R,NOTA.G4,NOTA.R,NOTA.A4,NOTA.R,NOTA.G4,NOTA.R],
      bas: [NOTA.G3,NOTA.R,NOTA.R,NOTA.R,NOTA.D3,NOTA.R,NOTA.R,NOTA.R, NOTA.E3,NOTA.R,NOTA.R,NOTA.R,NOTA.B3,NOTA.R,NOTA.R,NOTA.R,
            NOTA.C3,NOTA.R,NOTA.R,NOTA.R,NOTA.G3,NOTA.R,NOTA.R,NOTA.R, NOTA.D3,NOTA.R,NOTA.R,NOTA.R,NOTA.G3,NOTA.R,NOTA.R,NOTA.R]
    },
    fechamento_celular: {
      stepMs: 138,
      melTipo: 'square', melVol: 0.036,
      basTipo: 'triangle', basVol: 0.085,
      kickVol: 0.11,
      mel: [NOTA.D5,NOTA.R,NOTA.F5,NOTA.R,NOTA.D5,NOTA.C5,NOTA.D5,NOTA.R, NOTA.A4,NOTA.R,NOTA.C5,NOTA.R,NOTA.Bb4,NOTA.A4,NOTA.G4,NOTA.R,
            NOTA.F4,NOTA.R,NOTA.A4,NOTA.R,NOTA.D5,NOTA.R,NOTA.C5,NOTA.Bb4, NOTA.A4,NOTA.G4,NOTA.A4,NOTA.R,NOTA.E4,NOTA.R,NOTA.G4,NOTA.R],
      bas: [NOTA.D3,NOTA.R,NOTA.D3,NOTA.R,NOTA.A3,NOTA.R,NOTA.D3,NOTA.R, NOTA.C3,NOTA.R,NOTA.C3,NOTA.R,NOTA.G3,NOTA.R,NOTA.C3,NOTA.R,
            NOTA.Bb3,NOTA.R,NOTA.Bb3,NOTA.R,NOTA.F3,NOTA.R,NOTA.Bb3,NOTA.R, NOTA.A3,NOTA.R,NOTA.A3,NOTA.R,NOTA.A3,NOTA.G3,NOTA.F3,NOTA.E3]
    },
    fechamento_mao: {
      stepMs: 182,
      melTipo: 'triangle', melVol: 0.052,
      basTipo: 'triangle', basVol: 0.06,
      kickVol: 0.065,
      mel: [NOTA.C5,NOTA.R,NOTA.G4,NOTA.E4,NOTA.A4,NOTA.R,NOTA.E4,NOTA.R, NOTA.F4,NOTA.R,NOTA.A4,NOTA.C5,NOTA.G4,NOTA.R,NOTA.B4,NOTA.R,
            NOTA.E5,NOTA.R,NOTA.C5,NOTA.A4,NOTA.D5,NOTA.R,NOTA.A4,NOTA.F4, NOTA.G4,NOTA.R,NOTA.B4,NOTA.D5,NOTA.C5,NOTA.R,NOTA.R,NOTA.R],
      bas: [NOTA.C3,NOTA.R,NOTA.R,NOTA.G3,NOTA.A2,NOTA.R,NOTA.R,NOTA.E3, NOTA.F3,NOTA.R,NOTA.R,NOTA.C3,NOTA.G3,NOTA.R,NOTA.R,NOTA.D3,
            NOTA.A2,NOTA.R,NOTA.R,NOTA.E3,NOTA.D3,NOTA.R,NOTA.R,NOTA.A3, NOTA.G3,NOTA.R,NOTA.D3,NOTA.R,NOTA.C3,NOTA.R,NOTA.R,NOTA.R]
    }
  };

  function ctxAudio() {
    if (!somAtivo) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }

  function kick(vol) {
    var ctx = ctxAudio(); if (!ctx) return;
    try {
      var t0 = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(140, t0);
      o.frequency.exponentialRampToValueAtTime(42, t0 + 0.1);
      g.gain.setValueAtTime(vol || 0.08, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + 0.14);
    } catch (e) {}
  }

  function tom(freq, dur, type, vol, delay) {
    var ctx = ctxAudio(); if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.13, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) {}
  }

  function chaveTrilhaAtual() {
    return (host.modo === 'abertura' ? 'abertura' : 'fechamento') + '_' + (host.modalidade === 'mao' ? 'mao' : 'celular');
  }

  function pararTrilha() {
    if (trilhaHandle) { clearInterval(trilhaHandle); trilhaHandle = null; }
    trilhaIdAtual = '';
  }

  function iniciarTrilha(forcarUrgente) {
    if (!somAtivo) { pararTrilha(); return; }
    if (!host.overlay || !host.overlay.classList.contains('aberto')) { pararTrilha(); return; }
    var id = chaveTrilhaAtual() + (forcarUrgente ? '_urg' : '');
    if (trilhaIdAtual === id && trilhaHandle) return;
    pararTrilha();
    var cfg = TRILHAS[chaveTrilhaAtual()] || TRILHAS.fechamento_celular;
    trilhaIdAtual = id;
    trilhaPasso = 0;
    var step = forcarUrgente ? Math.max(95, Math.round(cfg.stepMs * 0.78)) : cfg.stepMs;

    function bater() {
      if (!somAtivo || !host.overlay || !host.overlay.classList.contains('aberto')) { pararTrilha(); return; }
      var i = trilhaPasso % cfg.mel.length;
      if (cfg.mel[i]) tom(cfg.mel[i], step * 0.00145, cfg.melTipo, cfg.melVol, 0);
      if (cfg.bas[i]) tom(cfg.bas[i], step * 0.0018, cfg.basTipo, cfg.basVol, 0);
      if (i % 4 === 0 && cfg.kickVol > 0) kick(forcarUrgente ? cfg.kickVol * 1.25 : cfg.kickVol);
      trilhaPasso++;
    }
    ctxAudio();
    bater();
    trilhaHandle = setInterval(bater, step);
  }

  function somVotoMao(subiu) { tom(subiu ? 587.33 : 392.00, 0.06, 'sine', 0.08, 0); }
  function somLiberar() { tom(523.25, 0.12, 'triangle', 0.12, 0); tom(783.99, 0.22, 'triangle', 0.14, 0.08); }
  function somTick(urg) { tom(urg ? 880 : 620, 0.07, 'sine', urg ? 0.1 : 0.06, 0); }
  function somRevelar() { pararTrilha(); tom(523.25, 0.14, 'triangle', 0.13, 0); tom(659.25, 0.14, 'triangle', 0.13, 0.09); tom(783.99, 0.28, 'triangle', 0.14, 0.18); }
  function somParabens() {
    pararTrilha();
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
      tom(f, i === 4 ? 0.55 : 0.16, 'triangle', 0.15, i * 0.09);
    });
  }
  function somTamborPodio(pos) {
    pararTrilha();
    if (pos === 3) { tom(392, 0.18, 'triangle', 0.13, 0); tom(493.88, 0.24, 'triangle', 0.14, 0.15); }
    else if (pos === 2) { tom(440, 0.18, 'triangle', 0.14, 0); tom(554.37, 0.26, 'triangle', 0.15, 0.15); }
    else { [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach(function (f, i) { tom(f, i === 5 ? 0.65 : 0.16, 'triangle', 0.16, i * 0.11); }); }
  }

  /* ==================== CONFETES EM CANVAS ==================== */
  var confHandle = null;
  var confCanvas = null;

  function pararConfetes() {
    if (confHandle) { cancelAnimationFrame(confHandle); confHandle = null; }
    if (confCanvas && confCanvas.parentNode) confCanvas.parentNode.removeChild(confCanvas);
    confCanvas = null;
  }

  function dispararConfetes(durMs) {
    if (movimentoReduzido()) return;
    pararConfetes();
    var cv = document.createElement('canvas');
    cv.className = 'arena-canvas-confetti';
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    var paiConf = host.overlay && host.overlay.classList.contains('aberto') ? host.overlay : document.body;
    paiConf.appendChild(cv);
    confCanvas = cv;
    var ctx = cv.getContext('2d');
    var cores = ['#22d3ee', '#34d399', '#a78bfa', '#fbbf24', '#fb7185', '#3b82f6', '#fde047'];
    var pecas = [];
    for (var i = 0; i < 130; i++) {
      pecas.push({
        x: Math.random() * cv.width,
        y: -20 - Math.random() * cv.height * 0.4,
        w: 7 + Math.random() * 8,
        h: 5 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 4.2,
        vy: 2.8 + Math.random() * 4.4,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.16,
        c: cores[i % cores.length]
      });
    }
    var fim = Date.now() + (durMs || 4200);
    function step() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      var alive = false;
      pecas.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y < cv.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (Date.now() < fim && alive) confHandle = requestAnimationFrame(step);
      else pararConfetes();
    }
    confHandle = requestAnimationFrame(step);
  }

  /* ==================== SORTEIO INTELIGENTE POR REGRA ==================== */
  function sortearQuestoes(pool, modo, qtd) {
    if (modo === 'diagnostico') {
      // Diagnóstica: mantém todas as questões na ordem oficial com metadados pedagógicos
      return (pool || []).slice(0, qtd || pool.length).map(function (q, idx) {
        return {
          id: q.id,
          ordem: q.ordem || (idx + 1),
          nivel: q.nivel || 'media',
          tipo: q.tipo || q.dimensao || 'conceitual',
          anoOrigem: q.anoOrigem || '',
          eixo: q.eixo || '',
          habilidade: q.habilidade || '',
          dimensao: q.dimensao || '',
          distratores: Array.isArray(q.distratores) ? q.distratores.slice(0, 4) : [],
          origemLabel: q.origemLabel || '',
          tempo: q.tempo || TEMPO_NIVEL[q.nivel] || 60,
          q: q.q,
          svg: q.svg || '',
          alts: (q.alts || []).slice(0, 4),
          correta: q.correta,
          res: q.res || ''
        };
      });
    }
    var faceis = shuffle(pool.filter(function (q) { return q.nivel === 'facil'; }));
    var medias = shuffle(pool.filter(function (q) { return q.nivel === 'media'; }));
    var dificeis = shuffle(pool.filter(function (q) { return q.nivel === 'dificil'; }));
    var alvo = modo === 'abertura'
      ? (qtd === 8 ? { f: 5, m: 3, d: 0 } : { f: 3, m: 2, d: 0 })
      : (qtd === 12 ? { f: 6, m: 4, d: 2 } : { f: 4, m: 3, d: 1 });
    var minConc = modo === 'abertura' ? 3 : 4;

    function montarTentativa() {
      var fs = shuffle(faceis), ms = shuffle(medias), ds = shuffle(dificeis);
      var chosen = []
        .concat(fs.slice(0, alvo.f))
        .concat(ms.slice(0, alvo.m))
        .concat(ds.slice(0, alvo.d));
      // Se faltar em alguma faixa, completa do restante
      if (chosen.length < qtd) {
        var ids = {};
        chosen.forEach(function (q) { ids[q.id] = true; });
        shuffle(pool).forEach(function (q) {
          if (chosen.length < qtd && !ids[q.id]) { chosen.push(q); ids[q.id] = true; }
        });
      }
      return chosen;
    }

    var melhor = montarTentativa();
    for (var tent = 0; tent < 25; tent++) {
      var c = montarTentativa();
      var nConc = c.filter(function (q) { return q.tipo === 'conceitual'; }).length;
      if (nConc >= minConc) { melhor = c; break; }
      if (nConc > melhor.filter(function (q) { return q.tipo === 'conceitual'; }).length) melhor = c;
    }

    // Ordena progressivamente sem mostrar rótulo de dificuldade ao aluno
    var ord = { facil: 1, media: 2, dificil: 3 };
    melhor.sort(function (a, b) { return (ord[a.nivel] || 1) - (ord[b.nivel] || 1); });
    return melhor.map(function (q) {
      return {
        id: q.id,
        nivel: q.nivel,
        tipo: q.tipo,
        origemLabel: q.origemLabel || '',
        tempo: q.tempo || TEMPO_NIVEL[q.nivel] || 30,
        q: q.q,
        svg: q.svg || '',
        alts: q.alts.slice(0, 4),
        correta: q.correta,
        res: q.res || ''
      };
    });
  }

  /* ==================== ESTADO DO HOST ==================== */
  var host = {
    overlay: null,
    topbar: null,
    stage: null,
    moduloId: '',
    dadosMod: null,
    modo: 'abertura',     // 'abertura' | 'fechamento'
    modalidade: 'celular', // 'celular' | 'mao'
    qtd: 5,
    senhaProf: '',
    questoes: [],
    qIdx: 0,
    fase: 'config',       // 'config'|'lobby'|'pergunta'|'revelado'|'ranking'|'fim'|'mao'
    pin: '',
    hostKey: '',
    jogadores: [],
    dist: [0, 0, 0, 0],
    totalResp: 0,
    totalJog: 0,
    acertosQ: 0,
    todosAcertaram: false,
    estatisticas: [],
    votosMao: {},         // { qIdx: [a,b,c,d] }
    reveladoMao: {},      // { qIdx: true }
    peerAtivo: false,
    peerTimer: null,
    poll: null,
    tickTimer: null,
    leituraFimMs: 0,
    restFimMs: 0,
    leituraLiberadaTocada: false,
    ultimoSegUrg: -1,
    podiumTimers: [],
    podiumSkip: false,
    ultimoPollErro: ''
  };

  function limparTimers() {
    if (host.poll) { clearInterval(host.poll); host.poll = null; }
    if (host.tickTimer) { clearInterval(host.tickTimer); host.tickTimer = null; }
    if (host.peerTimer) { clearInterval(host.peerTimer); host.peerTimer = null; }
    host.podiumTimers.forEach(function (t) { clearTimeout(t); });
    host.podiumTimers = [];
  }

  var SVG_SOM_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
  var SVG_SOM_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
  var SVG_FS_ENTER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';
  var SVG_FS_EXIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';
  var SVG_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
  var SVG_HAND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v4"></path><path d="M14 10V4a2 2 0 0 0-4 0v6"></path><path d="M10 10.5V6a2 2 0 0 0-4 0v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path></svg>';

  function emTelaCheiaArena() {
    var fs = document.fullscreenElement || document.webkitFullscreenElement;
    return !!(fs && host.overlay && fs === host.overlay);
  }

  function atualizarBotaoFs() {
    if (!host.overlay) return;
    var btn = host.overlay.querySelector('#ar-btn-fs');
    if (!btn) return;
    var ativo = emTelaCheiaArena();
    btn.innerHTML = ativo ? SVG_FS_EXIT : SVG_FS_ENTER;
    btn.title = ativo ? 'Sair da tela cheia' : 'Tela cheia';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-pressed', ativo ? 'true' : 'false');
  }

  function atualizarBotaoSom() {
    if (!host.overlay) return;
    var btn = host.overlay.querySelector('#ar-btn-som');
    if (!btn) return;
    btn.innerHTML = somAtivo ? SVG_SOM_ON : SVG_SOM_OFF;
    btn.title = somAtivo ? 'Silenciar trilha e efeitos' : 'Ativar som';
    btn.setAttribute('aria-label', btn.title);
    btn.classList.toggle('ativo-mudo', !somAtivo);
    btn.setAttribute('aria-pressed', somAtivo ? 'true' : 'false');
  }

  function alternarTelaCheiaArena() {
    if (!host.overlay) return;
    try {
      if (emTelaCheiaArena()) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } else {
        if (host.overlay.requestFullscreen) host.overlay.requestFullscreen();
        else if (host.overlay.webkitRequestFullscreen) host.overlay.webkitRequestFullscreen();
      }
    } catch (e) {}
  }

  var arenaZoom = 1;
  var ARENA_ZOOM_MIN = 0.7;
  var ARENA_ZOOM_MAX = 2.2;

  function aplicarZoomArena(novo) {
    var z = Math.max(ARENA_ZOOM_MIN, Math.min(ARENA_ZOOM_MAX, Math.round(novo * 100) / 100));
    arenaZoom = z;
    if (host.stage) {
      host.stage.style.zoom = z === 1 ? '' : String(z);
    }
    if (host.overlay) {
      var lbl = host.overlay.querySelector('#ar-zoom-lbl');
      if (lbl) lbl.textContent = Math.round(z * 100) + '%';
    }
  }

  function ligarGestosZoom(el, getZoom, setZoom, ativoFn) {
    if (!el) return;
    // Desktop: Ctrl/Cmd + roda do mouse (e pinça no trackpad do Mac!)
    el.addEventListener('wheel', function (ev) {
      if (!ativoFn()) return;
      if (!(ev.ctrlKey || ev.metaKey)) return;
      ev.preventDefault();
      var delta = ev.deltaY < 0 ? 0.1 : -0.1;
      setZoom(getZoom() + delta);
    }, { passive: false });

    // Celular/tablet: gesto de pinça com 2 dedos
    var distIni = 0;
    var zoomIni = 1;
    function dist2(t) {
      var dx = t[0].clientX - t[1].clientX;
      var dy = t[0].clientY - t[1].clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }
    el.addEventListener('touchstart', function (ev) {
      if (!ativoFn() || ev.touches.length !== 2) return;
      distIni = dist2(ev.touches);
      zoomIni = getZoom();
    }, { passive: true });
    el.addEventListener('touchmove', function (ev) {
      if (!ativoFn() || ev.touches.length !== 2 || !distIni) return;
      var d = dist2(ev.touches);
      if (d > 0) {
        ev.preventDefault();
        setZoom(zoomIni * (d / distIni));
      }
    }, { passive: false });
    el.addEventListener('touchend', function (ev) {
      if (ev.touches.length < 2) distIni = 0;
    }, { passive: true });
  }

  function garantirOverlay() {
    if (host.overlay) return;
    var ov = document.createElement('div');
    ov.className = 'arena-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML =
      '<div class="arena-topbar">' +
        '<div class="arena-topbar-brand">' +
          '<span id="ar-top-tit" class="arena-brand-inline"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"></circle><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"></polygon></svg><span>Arena CMAT</span></span>' +
          '<span id="ar-top-pin" class="arena-pin-chip" style="display:none;"></span>' +
        '</div>' +
        '<div class="arena-topbar-actions">' +
          '<button type="button" class="arena-top-btn btn-fallback" id="ar-btn-fallback" style="display:none;" title="Troca instantaneamente para o modo Mão Levantada na questão atual">' + SVG_HAND + '<span>Trocar p/ Mão</span></button>' +
          '<div class="arena-zoom-group" role="group" aria-label="Zoom">' +
            '<button type="button" class="arena-zoom-btn" id="ar-zoom-out" title="Reduzir zoom (−)" aria-label="Reduzir zoom">−</button>' +
            '<button type="button" class="arena-zoom-lbl" id="ar-zoom-lbl" title="Resetar zoom (100%)" aria-label="Resetar zoom para 100%">100%</button>' +
            '<button type="button" class="arena-zoom-btn" id="ar-zoom-in" title="Aumentar zoom (+)" aria-label="Aumentar zoom">+</button>' +
          '</div>' +
          '<button type="button" class="arena-top-btn arena-top-icon" id="ar-btn-som" title="Silenciar trilha e efeitos" aria-label="Silenciar trilha e efeitos">' + SVG_SOM_ON + '</button>' +
          '<button type="button" class="arena-top-btn arena-top-icon" id="ar-btn-fs" title="Tela cheia" aria-label="Tela cheia">' + SVG_FS_ENTER + '</button>' +
          '<button type="button" class="arena-top-btn arena-top-icon btn-fechar" id="ar-btn-fechar" title="Fechar Arena" aria-label="Fechar Arena">' + SVG_CLOSE + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="arena-stage" id="ar-stage-scroll"><div class="arena-zoom-layer" id="ar-stage"></div></div>';
    document.body.appendChild(ov);
    host.overlay = ov;
    host.scrollWrap = ov.querySelector('#ar-stage-scroll');
    host.stage = ov.querySelector('#ar-stage');
    ov.querySelector('#ar-zoom-out').addEventListener('click', function () { aplicarZoomArena(arenaZoom - 0.15); });
    ov.querySelector('#ar-zoom-in').addEventListener('click', function () { aplicarZoomArena(arenaZoom + 0.15); });
    ov.querySelector('#ar-zoom-lbl').addEventListener('click', function () { aplicarZoomArena(1); });
    ligarGestosZoom(
      host.scrollWrap,
      function () { return arenaZoom; },
      aplicarZoomArena,
      function () { return !!(host.overlay && host.overlay.classList.contains('aberto')); }
    );
    ov.querySelector('#ar-btn-som').addEventListener('click', function () {
      somAtivo = !somAtivo;
      atualizarBotaoSom();
      if (!somAtivo) {
        pararTrilha();
      } else if (host.fase === 'lobby' || host.fase === 'pergunta' || (host.fase === 'mao' && !host.reveladoMao[host.qIdx])) {
        iniciarTrilha(false);
      }
    });
    ov.querySelector('#ar-btn-fs').addEventListener('click', alternarTelaCheiaArena);
    ov.querySelector('#ar-btn-fechar').addEventListener('click', fecharArena);
    ov.querySelector('#ar-btn-fallback').addEventListener('click', function () {
      if (!confirm('Trocar agora para o modo Mão Levantada mantendo a questão atual?')) return;
      trocarParaMaoNoMeio();
    });
    document.addEventListener('fullscreenchange', atualizarBotaoFs);
    document.addEventListener('webkitfullscreenchange', atualizarBotaoFs);
    document.addEventListener('keydown', function (ev) {
      if (!host.overlay || !host.overlay.classList.contains('aberto')) return;
      var k = ev.key;
      if (ev.ctrlKey || ev.metaKey) {
        if (k === '+' || k === '=') { ev.preventDefault(); aplicarZoomArena(arenaZoom + 0.15); return; }
        if (k === '-' || k === '_') { ev.preventDefault(); aplicarZoomArena(arenaZoom - 0.15); return; }
        if (k === '0') { ev.preventDefault(); aplicarZoomArena(1); return; }
      }
      var avanca = (k === 'Enter' || k === ' ' || k === 'Spacebar' || k === 'ArrowRight');
      if (!avanca) return;
      var parabens = document.getElementById('ar-parabens-ov');
      if (parabens) {
        ev.preventDefault();
        removerParabens();
        return;
      }
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable)) return;

      if (host.fase === 'revelado') {
        var btnNextCel = host.stage.querySelector('#ar-btn-next-q');
        if (btnNextCel) { ev.preventDefault(); btnNextCel.click(); }
      } else if (host.fase === 'mao' && host.reveladoMao[host.qIdx]) {
        var btnNextMao = host.stage.querySelector('#ar-mao-next');
        if (btnNextMao) { ev.preventDefault(); btnNextMao.click(); }
      }
    });
  }

  function atualizarTopbar() {
    if (!host.overlay) return;
    var tit = host.overlay.querySelector('#ar-top-tit');
    var pinEl = host.overlay.querySelector('#ar-top-pin');
    var fb = host.overlay.querySelector('#ar-btn-fallback');
    atualizarBotaoSom();
    atualizarBotaoFs();
    if (tit) {
      tit.textContent = host.modo === 'diagnostico'
        ? '🧭 Diagnóstica — ' + (host.dadosMod ? host.dadosMod.titulo : '')
        : (host.modo === 'abertura'
          ? '⚡ Revisão da Aula Passada'
          : '🏆 Revisão da Aula — ' + (host.dadosMod ? host.dadosMod.titulo : ''));
    }
    if (pinEl) {
      if (host.modalidade === 'celular' && host.pin) {
        pinEl.style.display = '';
        pinEl.textContent = 'PIN: ' + fmtPin(host.pin);
      } else {
        pinEl.style.display = 'none';
      }
    }
    if (fb) {
      fb.style.display = (host.modalidade === 'celular' && (host.fase === 'pergunta' || host.fase === 'revelado' || host.fase === 'lobby')) ? '' : 'none';
    }
    host.overlay.classList.toggle('tema-show', host.modalidade === 'celular' && host.modo === 'fechamento' && (host.fase === 'fim' || host.fase === 'ranking'));
  }

  function fecharArena() {
    if (host.modalidade === 'celular' && host.pin && host.hostKey && host.fase !== 'fim') {
      if (!confirm('Encerrar esta sala ao vivo agora?')) return;
      apiPost({ acao: 'arena_encerrar', pin: host.pin, hostKey: host.hostKey }).catch(function () {});
    }
    if (emTelaCheiaArena()) {
      try {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch (e) {}
    }
    limparTimers();
    pararTrilha();
    pararConfetes();
    removerParabens();
    aplicarZoomArena(1);
    if (host.overlay) host.overlay.classList.remove('aberto');
    document.body.style.overflow = '';
  }

  var parabensTimer = null;

  function removerParabens() {
    if (parabensTimer) { clearTimeout(parabensTimer); parabensTimer = null; }
    var old = document.getElementById('ar-parabens-ov');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  /* ==================== API CALLS (APPS SCRIPT) ==================== */
  function apiPost(payload) {
    var url = getEndpoint();
    if (!url) return Promise.reject(new Error('Endpoint da CMAT não configurado.'));
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); });
  }

  function apiGetEstado() {
    var url = getEndpoint();
    var q = '?acao=arena_estado&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey) + '&_=' + Date.now();
    return fetch(url + q).then(function (r) { return r.json(); });
  }

  /* ==================== 1) SENHA DO PROFESSOR ==================== */
  function verificarSenhaCliente(digitada) {
    if (window.CMAT && typeof window.CMAT.validarSenhaProfessor === 'function') {
      return window.CMAT.validarSenhaProfessor(digitada);
    }
    return String(digitada || '').trim().length > 0;
  }

  function icoSvg(nome, sz, cor) {
    var s = sz || 16;
    var st = 'display:inline-block;vertical-align:-0.18em;flex-shrink:0;';
    var p = {
      lock: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
      compass: '<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>',
      zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
      trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>',
      check: '<circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path>',
      bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path>',
      target: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
      phone: '<rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line>',
      hand: '<path d="M18 11V6a2 2 0 0 0-4 0v4"></path><path d="M14 10V4a2 2 0 0 0-4 0v2"></path><path d="M10 10.5V6a2 2 0 0 0-4 0v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>',
      chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
      clock: '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
      crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"></path>'
    };
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + (cor || 'currentColor') + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="' + st + '" aria-hidden="true">' + (p[nome] || '') + '</svg>';
  }

  function abrirModalSenha(moduloId, modo) {
    var dados = (window.CMAT_ARENA_BANCO || {})[moduloId];
    if (!dados) { alert('Banco de questões não encontrado para este módulo.'); return; }
    host.moduloId = moduloId;
    host.dadosMod = dados;
    host.modo = modo === 'abertura' ? 'abertura' : 'fechamento';
    host.qtd = host.modo === 'abertura' ? 5 : 8;
    host.votosMao = {};
    host.reveladoMao = {};
    host.podiumSkip = false;
    limparTimers();
    pararTrilha();
    pararConfetes();
    removerParabens();
    garantirOverlay();
    host.overlay.classList.add('aberto');
    document.body.style.overflow = 'hidden';
    atualizarTopbar();

    host.stage.innerHTML =
      '<form class="arena-panel-card dark" id="ar-form-senha">' +
        '<span style="font-size:0.75rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#60A5FA;display:inline-flex;align-items:center;gap:0.35rem;">' + icoSvg('lock', 13, '#60A5FA') + '<span>Acesso Restrito ao Professor</span></span>' +
        '<h2 style="margin:0;font-size:1.35rem;color:#F8FAFC;">' +
          (host.modo === 'abertura' ? 'Revisão da Aula Passada' : 'Revisão da Aula (pós Ex.’s de Aplicação)') +
        '</h2>' +
        '<p style="margin:0;font-size:0.88rem;color:#CBD5E1;line-height:1.42;">Digite a senha docente para liberar as opções de aplicação em sala.</p>' +
        '<input id="ar-inp-senha" type="password" autocomplete="off" placeholder="Senha do professor" style="padding:0.75rem 0.9rem;border-radius:10px;border:1.5px solid #475569;background:#1E293B;color:#FFFFFF;font-size:1rem;" required />' +
        '<div id="ar-erro-senha" style="display:none;color:#FCA5A5;font-size:0.85rem;font-weight:700;"></div>' +
        '<div style="display:flex;justify-content:flex-end;gap:0.6rem;">' +
          '<button type="button" class="cmat-arena-btn-ghost" id="ar-cancel-senha">Cancelar</button>' +
          '<button type="submit" class="cmat-arena-btn-blue">Desbloquear →</button>' +
        '</div>' +
      '</form>';

    var inp = host.stage.querySelector('#ar-inp-senha');
    var err = host.stage.querySelector('#ar-erro-senha');
    setTimeout(function () { if (inp) inp.focus(); }, 60);
    host.stage.querySelector('#ar-cancel-senha').addEventListener('click', fecharArena);
    host.stage.querySelector('#ar-form-senha').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var val = inp.value.trim();
      if (!verificarSenhaCliente(val)) {
        err.style.display = 'block';
        err.textContent = 'Senha do professor incorreta. Tente novamente.';
        inp.value = '';
        inp.focus();
        return;
      }
      // Para o modo Mão Levantada, checa contra o b64 global do cmat-core se existir;
      // para o modo Celular, o servidor (Apps Script) valida SENHA_PROF_ARENA oficialmente.
      host.senhaProf = val;
      renderConfigModalidade();
    });
  }

  /* ==================== 2) ESCOLHA DE MODALIDADE & TAMANHO ==================== */
  function renderConfigModalidade() {
    host.fase = 'config';
    atualizarTopbar();
    var ehDiag = host.modo === 'diagnostico';
    var poolPadrao = (ehDiag ? (host.dadosMod.questoes || host.dadosMod.fechamento) : (host.modo === 'abertura' ? host.dadosMod.abertura : host.dadosMod.fechamento)) || [];
    var opcoesQtd = Array.isArray(host.dadosMod.opcoesQtd) && host.dadosMod.opcoesQtd.length
      ? host.dadosMod.opcoesQtd
      : null;
    var qPadrao = ehDiag ? poolPadrao.length : (opcoesQtd ? opcoesQtd[opcoesQtd.length - 1] : (host.modo === 'abertura' ? 5 : 8));
    var qExp = host.modo === 'abertura' ? 8 : 12;
    if (ehDiag) host.qtd = poolPadrao.length;
    else if (opcoesQtd && opcoesQtd.indexOf(host.qtd) === -1) host.qtd = qPadrao;
    var subInfo = host.dadosMod.subtituloConfig
      ? esc(host.dadosMod.subtituloConfig)
      : (ehDiag
        ? 'Sem pódio, sem bônus de velocidade e sem gabarito durante a aplicação. As respostas vão para a matriz privada do professor.'
        : (host.modo === 'abertura'
          ? 'Revisão rápida de ' + esc(host.dadosMod.moduloAnterior || 'aula passada') + ' + resgate conceitual • foco em % e quem gabaritar.'
          : 'Questões baseadas nos Exercícios de Aplicação • celebração coletiva + pódio de corpo inteiro.'));
    var botoesQtdHtml = opcoesQtd
      ? opcoesQtd.map(function (n, idx) {
          var lbl = idx === opcoesQtd.length - 1 ? (n + ' questões (completa)') : (n + ' questões (rápida)');
          return '<button type="button" class="arena-qty-pill' + (host.qtd === n ? ' ativo' : '') + '" data-qtd="' + n + '">' + lbl + '</button>';
        }).join('')
      : ('<button type="button" class="arena-qty-pill' + (host.qtd === qPadrao ? ' ativo' : '') + '" data-qtd="' + qPadrao + '">' + qPadrao + ' questões (padrão)</button>' +
         '<button type="button" class="arena-qty-pill' + (host.qtd === qExp ? ' ativo' : '') + '" data-qtd="' + qExp + '">' + qExp + ' questões (expandido)</button>');

    host.stage.innerHTML =
      '<div class="arena-panel-card">' +
        '<div>' +
          '<span class="arena-pill-origem">' + esc(host.dadosMod.referencia || '') + '</span>' +
          '<h2 style="margin:0.55rem 0 0.25rem;font-size:1.4rem;display:flex;align-items:center;gap:0.45rem;">' +
            (ehDiag ? icoSvg('compass', 22, '#2563EB') + '<span>Avaliação Diagnóstica</span>' : (host.modo === 'abertura' ? icoSvg('zap', 22, '#D97706') + '<span>Revisão da Aula Passada</span>' : icoSvg('trophy', 22, '#2563EB') + '<span>Revisão da Aula</span>')) +
          '</h2>' +
          '<p style="margin:0;color:#475569;font-size:0.9rem;">' + subInfo + '</p>' +
        '</div>' +

        '<div class="arena-mode-grid">' +
          '<button type="button" class="arena-mode-card" id="ar-pick-cel">' +
            '<strong style="color:#1D4ED8;display:inline-flex;align-items:center;gap:0.38rem;">' + icoSvg('phone', 16, '#1D4ED8') + '<span>Ao vivo no celular</span></strong>' +
            '<span>Sala com PIN + QR Code offline. Cada aluno entra com seu Passaporte (<code>CMAT-XXXX-XXXX</code>), sem opção de troca. ' +
              (ehDiag ? 'Oculta acerto/erro até o fim e salva matriz completa aluno × questão.' : (host.modo === 'abertura' ? 'Mostra % acertos/erros e quem gabaritar.' : 'Inclui pódio fiel ao Kahoot! e salva histórico separado das ★.')) +
            '</span>' +
          '</button>' +
          '<button type="button" class="arena-mode-card" id="ar-pick-mao">' +
            '<strong style="color:#15803D;display:inline-flex;align-items:center;gap:0.38rem;">' + icoSvg('hand', 16, '#15803D') + '<span>Mão levantada (projetor)</span></strong>' +
            '<span>Sem celular e sem pontos individuais! Contagem rápida de mãos (estilo Bancada CFIS), discussão em dupla e Meta da Turma.</span>' +
          '</button>' +
        '</div>' +

        (ehDiag
          ? '<div style="font-size:0.82rem;color:#475569;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:0.65rem 0.85rem;">' +
              '<strong>Bloco completo:</strong> ' + poolPadrao.length + ' questões na ordem oficial (45 s / 75 s / 120 s após 5 s de leitura, com <strong>+30 s</strong> e <strong>Encerrar questão</strong> sempre disponíveis).' +
            '</div>'
          : '<details class="arena-details-expand">' +
              '<summary>Aula dupla / Revisão (ajustar quantidade — padrão: ' + qPadrao + ' questões)</summary>' +
              '<div class="arena-qty-row">' + botoesQtdHtml + '</div>' +
              '<div style="font-size:0.78rem;color:#64748B;margin-top:0.5rem;">Tempo após 5 s de leitura: 30 s / 60 s / 90 s (sempre com botão <strong>+30 s</strong> disponível).</div>' +
            '</details>') +

        '<div id="ar-cfg-erro" style="display:none;color:#B91C1C;font-weight:700;font-size:0.88rem;background:#FEF2F2;border:1px solid #FECACA;padding:0.65rem 0.85rem;border-radius:10px;"></div>' +
      '</div>';

    host.stage.querySelectorAll('[data-qtd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        host.qtd = parseInt(btn.getAttribute('data-qtd'), 10);
        host.stage.querySelectorAll('[data-qtd]').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
      });
    });
    host.stage.querySelector('#ar-pick-cel').addEventListener('click', iniciarOnlineCelular);
    host.stage.querySelector('#ar-pick-mao').addEventListener('click', iniciarModoMao);
  }

  /* ==================== 3) MODO CELULAR (AO VIVO) ==================== */
  function iniciarOnlineCelular() {
    var pool = host.modo === 'diagnostico'
      ? (host.dadosMod.questoes || host.dadosMod.fechamento || [])
      : (host.modo === 'abertura' ? host.dadosMod.abertura : host.dadosMod.fechamento);
    host.modalidade = 'celular';
    host.questoes = sortearQuestoes(pool, host.modo, host.qtd);
    var errEl = host.stage.querySelector('#ar-cfg-erro');
    host.stage.innerHTML = '<div class="arena-panel-card" style="text-align:center;"><h3>Criando sala ao vivo…</h3><p style="color:#64748B;">Validando credencial do professor e gerando PIN + QR Code offline.</p></div>';

    var senhaEnviar = host.senhaServidor || host.senhaProf;
    apiPost({
      acao: 'arena_criar',
      senha: senhaEnviar,
      modulo: host.moduloId,
      titulo: host.dadosMod.titulo,
      modo: host.modo,
      turma: host.dadosMod.turma || '',
      serie: host.dadosMod.serie || '',
      bloco: host.dadosMod.bloco || 0,
      questoes: host.questoes
    }).then(function (d) {
      if (!d || !d.ok) {
        if (d && d.authErro) {
          pedirSenhaServidor(d.erro);
          return;
        }
        renderConfigModalidade();
        var e2 = host.stage.querySelector('#ar-cfg-erro');
        if (e2) { e2.style.display = 'block'; e2.textContent = (d && d.erro) || 'Não foi possível criar a sala ao vivo.'; }
        return;
      }
      host.pin = d.pin;
      host.hostKey = d.hostKey;
      host.jogadores = [];
      host.fase = 'lobby';
      renderLobby();
      iniciarPollingHost();
    }).catch(function () {
      renderConfigModalidade();
      var e3 = host.stage.querySelector('#ar-cfg-erro');
      if (e3) { e3.style.display = 'block'; e3.textContent = 'Sem conexão com o servidor. Use o modo "Mão levantada" agora!'; }
    });
    if (errEl) errEl.style.display = 'none';
  }

  function pedirSenhaServidor(msgErro) {
    host.stage.innerHTML =
      '<form class="arena-panel-card dark" id="ar-form-senha-srv">' +
        '<span style="font-size:0.75rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#60A5FA;">🔐 Confirmação do Servidor (1× por sessão)</span>' +
        '<h2 style="margin:0;font-size:1.25rem;color:#F8FAFC;">Senha da Sala ao Vivo</h2>' +
        '<p style="margin:0;font-size:0.86rem;color:#CBD5E1;line-height:1.42;">Digite a senha configurada em <code>SENHA_PROF_ARENA</code> no Google Apps Script para criar a sala com PIN e QR Code. Ela fica guardada apenas nesta aba até fechar.</p>' +
        (msgErro && host.senhaServidor ? '<div style="color:#FCA5A5;font-size:0.84rem;font-weight:700;">' + esc(msgErro) + '</div>' : '') +
        '<input id="ar-inp-senha-srv" type="password" autocomplete="off" placeholder="Senha da sala ao vivo" style="padding:0.75rem 0.9rem;border-radius:10px;border:1.5px solid #475569;background:#1E293B;color:#FFFFFF;font-size:1rem;" required />' +
        '<div style="display:flex;justify-content:flex-end;gap:0.6rem;">' +
          '<button type="button" class="cmat-arena-btn-ghost" id="ar-cancel-srv">Voltar</button>' +
          '<button type="submit" class="cmat-arena-btn-blue">Criar Sala →</button>' +
        '</div>' +
      '</form>';
    var inp = host.stage.querySelector('#ar-inp-senha-srv');
    setTimeout(function () { if (inp) inp.focus(); }, 60);
    host.stage.querySelector('#ar-cancel-srv').addEventListener('click', renderConfigModalidade);
    host.stage.querySelector('#ar-form-senha-srv').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = (inp.value || '').trim();
      if (!v) return;
      host.senhaServidor = v;
      iniciarOnlineCelular();
    });
  }

  function iniciarPollingHost() {
    if (host.poll) clearInterval(host.poll);
    host.poll = setInterval(function () {
      if (host.modalidade !== 'celular' || !host.pin) return;
      apiGetEstado().then(function (d) {
        if (!d || !d.ok) {
          if (d && d.naoEncontrada) {
            if (host.poll) { clearInterval(host.poll); host.poll = null; }
            alert('A sala ao vivo expirou ou foi encerrada no servidor. Você pode continuar no modo Mão levantada.');
          }
          return;
        }
        host.totalJog = d.totalJog || 0;
        host.totalResp = d.totalResp || 0;
        host.jogadores = d.jogadores || [];
        if (Array.isArray(d.dist)) host.dist = d.dist;
        if (typeof d.acertosQ === 'number') host.acertosQ = d.acertosQ;
        host.todosAcertaram = !!d.todosAcertaram;
        if (Array.isArray(d.estatisticas)) host.estatisticas = d.estatisticas;

        if (host.fase === 'lobby') atualizarListaLobby();
        else if (host.fase === 'pergunta') {
          var rc = host.stage.querySelector('#ar-resp-count');
          if (rc) rc.textContent = host.totalResp + ' / ' + host.totalJog + ' resp.';
          if (host.totalJog > 0 && host.totalResp >= host.totalJog && Date.now() >= host.leituraFimMs) {
            revelarQuestaoOnline();
          }
        }
      }).catch(function () {});
    }, 1800 + Math.floor(Math.random() * 500));
  }

  function renderLobby() {
    atualizarTopbar();
    iniciarTrilha(false);
    var urlAluno = montarUrlAluno(host.pin);
    host.stage.innerHTML =
      '<div class="arena-lobby-grid">' +
        '<div class="arena-qr-card">' +
          '<span class="arena-pill-origem">Entre pelo celular com seu Passaporte</span>' +
          '<div class="arena-pin-mega">' + fmtPin(host.pin) + '</div>' +
          '<div class="arena-qr-box"><canvas id="ar-qr-cv" width="196" height="196"></canvas></div>' +
          '<div style="font-size:0.78rem;color:#475569;word-break:break-all;">' + esc(urlAluno.replace(/^https?:\/\//, '')) + '</div>' +
          '<div style="font-size:0.76rem;color:#64748B;">Quem ainda não abriu a CMAT no celular usará a chave <strong>CMAT-XXXX-XXXX</strong>.</div>' +
        '</div>' +
        '<div class="arena-players-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.7rem;">' +
            '<div>' +
              '<h3 style="margin:0;font-size:1.35rem;">Sala de Espera</h3>' +
              '<div id="ar-lobby-count" style="font-size:0.9rem;color:#475569;font-weight:700;">0 alunos conectados</div>' +
            '</div>' +
            '<button type="button" class="cmat-arena-btn-blue" id="ar-btn-start-q" style="font-size:1.05rem;padding:0.8rem 1.65rem;">Iniciar Quiz ▶</button>' +
          '</div>' +
          '<div class="arena-players-wall" id="ar-lobby-wall">' +
            '<span style="color:#64748B;">Aguardando alunos escanearem o QR Code…</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (window.CFIS_QR && typeof window.CFIS_QR.renderCanvas === 'function') {
      try { window.CFIS_QR.renderCanvas(host.stage.querySelector('#ar-qr-cv'), urlAluno, 196); } catch (e) {}
    }
    var btnStartQ = host.stage.querySelector('#ar-btn-start-q');
    btnStartQ.addEventListener('click', function () {
      ctxAudio();
      btnStartQ.disabled = true;
      apiPost({ acao: 'arena_avancar', pin: host.pin, hostKey: host.hostKey, sub: 'iniciar' }).then(function (d) {
        if (d && d.ok) {
          host.qIdx = 0;
          abrirQuestaoOnline(d.tempoLim || host.questoes[0].tempo);
        } else {
          btnStartQ.disabled = false;
          alert((d && d.erro) || 'Não foi possível iniciar o quiz. Tente novamente.');
        }
      }).catch(function () {
        btnStartQ.disabled = false;
        alert('Falha de conexão ao iniciar o quiz. Verifique o Wi-Fi ou troque para Mão levantada.');
      });
    });
  }

  function atualizarListaLobby() {
    var cnt = host.stage.querySelector('#ar-lobby-count');
    var wall = host.stage.querySelector('#ar-lobby-wall');
    if (cnt) cnt.textContent = host.jogadores.length + (host.jogadores.length === 1 ? ' aluno conectado' : ' alunos conectados');
    if (!wall) return;
    if (!host.jogadores.length) {
      wall.innerHTML = '<span style="color:#64748B;">Aguardando alunos escanearem o QR Code…</span>';
      return;
    }
    var mapaNomes = {};
    host.jogadores.forEach(function (j) { mapaNomes[j.nome] = (mapaNomes[j.nome] || 0) + 1; });
    wall.innerHTML = host.jogadores.map(function (j) {
      var tagHtml = mapaNomes[j.nome] > 1 ? '<span class="arena-tag-mini">' + esc(j.tag) + '</span>' : '';
      return '<span class="arena-player-chip" style="--chip-cor:' + esc(j.cor || '#3B76F6') + ';">' +
        '<img src="' + esc(spriteUrl(j.skin)) + '" alt="" />' +
        '<span>' + esc(j.nome) + tagHtml + '</span>' +
      '</span>';
    }).join('');
  }

  function abrirQuestaoOnline(tempoLim) {
    host.fase = 'pergunta';
    host.dist = [0, 0, 0, 0];
    host.totalResp = 0;
    host.acertosQ = 0;
    host.todosAcertaram = false;
    host.leituraLiberadaTocada = false;
    host.ultimoSegUrg = -1;
    var agora = Date.now();
    host.leituraFimMs = agora + LEITURA_MS;
    host.restFimMs = host.leituraFimMs + (tempoLim || 30) * 1000;
    atualizarTopbar();
    iniciarTrilha(false);

    var q = host.questoes[host.qIdx];
    host.stage.innerHTML =
      '<div class="arena-q-shell">' +
        '<div class="arena-q-hud">' +
          '<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
            '<span class="arena-pill-count">Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + '</span>' +
            (q.origemLabel ? '<span class="arena-pill-origem">' + esc(q.origemLabel) + '</span>' : '') +
            '<span class="arena-pill-count" id="ar-resp-count">' + host.totalResp + ' / ' + host.totalJog + ' resp.</span>' +
          '</div>' +
          '<div class="arena-timer-wrap">' +
            '<button type="button" class="arena-btn-plus30" id="ar-btn-plus30">+30 s</button>' +
            '<div class="arena-timer-circle leitura" id="ar-timer-num">5</div>' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-btn-encerrar-q">' + (host.modo === 'diagnostico' ? 'Encerrar questão' : 'Revelar agora') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="arena-leitura-banner" id="ar-leitura-ban">👀 Tempo de leitura — botões liberam em <strong id="ar-leit-s">5</strong> s</div>' +
        '<div class="arena-q-card">' +
          '<div class="arena-q-text">' + q.q + '</div>' +
          (q.svg ? '<div class="arena-q-svg">' + q.svg + '</div>' : '') +
        '</div>' +
        '<div class="arena-alts-grid">' +
          q.alts.map(function (a, i) {
            return '<div class="arena-alt-tile c' + i + '"><span class="arena-alt-shape">' + SHAPES[i] + '</span><span>' + a + '</span></div>';
          }).join('') +
        '</div>' +
      '</div>';

    host.stage.querySelector('#ar-btn-plus30').addEventListener('click', function () {
      host.restFimMs += 30000;
      apiPost({ acao: 'arena_avancar', pin: host.pin, hostKey: host.hostKey, sub: 'mais_tempo', extra: 30 }).catch(function () {});
    });
    host.stage.querySelector('#ar-btn-encerrar-q').addEventListener('click', revelarQuestaoOnline);

    if (host.tickTimer) clearInterval(host.tickTimer);
    host.tickTimer = setInterval(function () {
      var now = Date.now();
      var num = host.stage.querySelector('#ar-timer-num');
      var ban = host.stage.querySelector('#ar-leitura-ban');
      var ls = host.stage.querySelector('#ar-leit-s');
      if (now < host.leituraFimMs) {
        var sl = Math.ceil((host.leituraFimMs - now) / 1000);
        if (num) { num.textContent = sl; num.className = 'arena-timer-circle leitura'; }
        if (ls) ls.textContent = sl;
      } else {
        if (!host.leituraLiberadaTocada) { host.leituraLiberadaTocada = true; somLiberar(); }
        if (ban) ban.style.display = 'none';
        var sr = Math.max(0, Math.ceil((host.restFimMs - now) / 1000));
        if (num) {
          num.textContent = sr;
          num.className = sr <= 5 ? 'arena-timer-circle urgente' : 'arena-timer-circle';
        }
        if (sr <= 5 && sr > 0 && sr !== host.ultimoSegUrg) { host.ultimoSegUrg = sr; somTick(true); iniciarTrilha(true); }
        if (sr === 0) revelarQuestaoOnline();
      }
    }, 200);
  }

  function revelarQuestaoOnline() {
    if (host.fase !== 'pergunta') return;
    if (host.tickTimer) { clearInterval(host.tickTimer); host.tickTimer = null; }
    host.fase = 'revelado';
    atualizarTopbar();
    apiPost({ acao: 'arena_avancar', pin: host.pin, hostKey: host.hostKey, sub: 'revelar' }).then(function () {
      return apiGetEstado();
    }).then(function (d) {
      if (d && d.ok) {
        host.dist = d.dist || host.dist;
        host.totalResp = d.totalResp || 0;
        host.totalJog = d.totalJog || 0;
        host.acertosQ = d.acertosQ || 0;
        host.todosAcertaram = !!d.todosAcertaram;
        host.jogadores = d.jogadores || host.jogadores;
      }
      renderReveladoOnline();
    }).catch(function () {
      renderReveladoOnline();
    });
  }

  function renderReveladoOnline() {
    var q = host.questoes[host.qIdx];
    var tot = host.totalResp;
    var ac = host.acertosQ;
    var er = Math.max(0, tot - ac);
    var pctAc = tot > 0 ? Math.round((ac / tot) * 100) : 0;
    var pctEr = tot > 0 ? (100 - pctAc) : 0;
    var ehUltima = (host.qIdx + 1 >= host.questoes.length);
    var ehDiag = (host.modo === 'diagnostico');

    if (ehDiag) {
      somLiberar();
      host.stage.innerHTML =
        '<div class="arena-q-shell">' +
          '<div class="arena-q-hud">' +
            '<span class="arena-pill-count">Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + ' • Registrada</span>' +
            '<button type="button" class="cmat-arena-btn-blue" id="ar-btn-next-q">' +
              (ehUltima ? 'Encerrar e ver diagnóstico →' : 'Próxima questão →') +
            '</button>' +
          '</div>' +
          '<div class="arena-panel-card" style="text-align:center;max-width:720px;margin:0 auto;">' +
            '<div style="display:flex;justify-content:center;">' + icoSvg('check', 40, '#16A34A') + '</div>' +
            '<h2 style="margin:0;">Respostas registradas!</h2>' +
            '<p style="margin:0;color:#475569;"><strong>' + tot + ' de ' + host.totalJog + '</strong> alunos responderam. O gabarito permanece oculto durante a Avaliação Diagnóstica para não influenciar as próximas rodadas.</p>' +
          '</div>' +
        '</div>';
    } else {
      somRevelar();
      host.stage.innerHTML =
        '<div class="arena-q-shell">' +
          '<div class="arena-q-hud">' +
            '<span class="arena-pill-count">Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + ' • Gabarito</span>' +
            '<button type="button" class="cmat-arena-btn-blue" id="ar-btn-next-q">' +
              (ehUltima ? 'Ver resultado final →' : (host.modo === 'fechamento' ? 'Próxima (ou Placar) →' : 'Próxima questão →')) +
            '</button>' +
          '</div>' +
          '<div class="arena-stat-banner">' +
            '<div class="arena-stat-nums">' +
              '<span style="color:#15803D;">✓ ' + pctAc + '% acertos (' + ac + ')</span>' +
              '<span style="color:#475569;">' + tot + ' de ' + host.totalJog + ' responderam</span>' +
              '<span style="color:#B91C1C;">✕ ' + pctEr + '% erros (' + er + ')</span>' +
            '</div>' +
            '<div class="arena-stat-track">' +
              '<div class="arena-stat-ok" style="width:' + pctAc + '%;"></div>' +
              '<div class="arena-stat-err" style="width:' + pctEr + '%;"></div>' +
            '</div>' +
          '</div>' +
          '<div class="arena-q-card">' +
            '<div class="arena-q-text">' + q.q + '</div>' +
            (q.svg ? '<div class="arena-q-svg">' + q.svg + '</div>' : '') +
          '</div>' +
          '<div class="arena-alts-grid">' +
            q.alts.map(function (a, i) {
              var cls = i === q.correta ? 'vencedora' : 'esmaecida';
              return '<div class="arena-alt-tile c' + i + ' ' + cls + '">' +
                '<span class="arena-alt-shape">' + SHAPES[i] + '</span>' +
                '<span>' + a + '</span>' +
                '<span class="arena-alt-count">' + (host.dist[i] || 0) + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
          (q.res ? '<div class="arena-feedback-box">' + icoSvg('bulb', 16, '#2563EB') + ' <strong>Por quê?</strong> ' + q.res + '</div>' : '') +
        '</div>';
    }

    if (host.modo === 'fechamento' && host.todosAcertaram) {
      mostrarParabensTurma();
    }

    var btnNextQ = host.stage.querySelector('#ar-btn-next-q');
    btnNextQ.addEventListener('click', function () {
      btnNextQ.disabled = true;
      if (ehUltima) {
        apiPost({ acao: 'arena_avancar', pin: host.pin, hostKey: host.hostKey, sub: 'fim' }).then(function () {
          return apiGetEstado();
        }).then(function (d) {
          if (d && d.ok) {
            host.jogadores = d.jogadores || host.jogadores;
            host.estatisticas = d.estatisticas || [];
            if (Array.isArray(d.matrizRespostas)) host.matrizRespostas = d.matrizRespostas;
          }
          host.fase = 'fim';
          salvarResumoNoServidor();
          if (ehDiag) renderResumoDiagnostico();
          else if (host.modo === 'abertura') renderResumoAbertura();
          else renderPodioKahoot();
        }).catch(function () {
          btnNextQ.disabled = false;
          alert('Falha de conexão ao finalizar. Tente novamente.');
        });
      } else {
        apiPost({ acao: 'arena_avancar', pin: host.pin, hostKey: host.hostKey, sub: 'proxima' }).then(function (d) {
          if (d && d.ok) {
            host.qIdx = d.qIdx;
            abrirQuestaoOnline(d.tempoLim || host.questoes[host.qIdx].tempo);
          } else {
            btnNextQ.disabled = false;
            alert((d && d.erro) || 'Não foi possível avançar para a próxima questão.');
          }
        }).catch(function () {
          btnNextQ.disabled = false;
          alert('Falha de conexão ao avançar. Tente novamente ou troque para Mão levantada.');
        });
      }
    });
  }

  function mostrarParabensTurma() {
    removerParabens();
    somParabens();
    dispararConfetes(4400);
    var ov = document.createElement('div');
    ov.id = 'ar-parabens-ov';
    ov.className = 'arena-parabens-overlay';
    ov.innerHTML =
      '<img class="arena-parabens-img" src="' + esc(pedroUrl()) + '" alt="Prof. Pedro Ivo comemorando" />' +
      '<div class="arena-parabens-txt">PARABÉNS TURMA!</div>' +
      '<div style="color:#F8FAFC;font-size:1.15rem;font-weight:800;">100% da sala acertou esta questão! 🎉</div>' +
      '<button type="button" class="cmat-arena-btn-blue" id="ar-fechar-parabens">Continuar →</button>';
    // Anexa dentro de host.overlay para aparecer TAMBÉM em Tela Cheia (Fullscreen API)!
    var pai = (host.overlay && host.overlay.classList.contains('aberto')) ? host.overlay : document.body;
    pai.appendChild(ov);
    ov.addEventListener('click', function (ev) { if (ev.target === ov) removerParabens(); });
    ov.querySelector('#ar-fechar-parabens').addEventListener('click', removerParabens);
    parabensTimer = setTimeout(removerParabens, 6500);
  }

  function salvarResumoNoServidor() {
    if (!host.pin || !host.hostKey) return;
    apiPost({ acao: 'arena_salvar_resumo', pin: host.pin, hostKey: host.hostKey }).catch(function () {});
  }

  /* ==================== 4) RESUMO DA ABERTURA (SIMPLES & DIRETO) ==================== */
  function renderResumoAbertura() {
    atualizarTopbar();
    var gab = host.jogadores.filter(function (j) { return j.acertos === host.questoes.length && host.questoes.length > 0; });
    var mapaNomes = {};
    host.jogadores.forEach(function (j) { mapaNomes[j.nome] = (mapaNomes[j.nome] || 0) + 1; });

    var maisErradas = (host.estatisticas || []).map(function (s, idx) {
      return Object.assign({}, s, { qNum: s.qNum || (idx + 1) });
    }).sort(function (a, b) { return a.pctAcertos - b.pctAcertos; });
    host.stage.innerHTML =
      '<div class="arena-panel-card" style="max-width:860px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.7rem;">' +
          '<h2 style="margin:0;display:flex;align-items:center;gap:0.42rem;">' + icoSvg('zap', 22, '#D97706') + '<span>Resumo da Revisão Inicial</span></h2>' +
          '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-ab-erradas">Rever mais erradas</button>' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-ab-csv">Exportar CSV</button>' +
            '<button type="button" class="cmat-arena-btn-blue" id="ar-ab-fechar">Concluir</button>' +
          '</div>' +
        '</div>' +
        '<div class="arena-gab-card">' +
          (gab.length
            ? '<div style="font-size:1.05rem;font-weight:900;margin-bottom:0.45rem;display:flex;align-items:center;gap:0.4rem;">' + icoSvg('star', 18, '#D97706') + '<span>' + gab.length + (gab.length === 1 ? ' aluno gabaritou!' : ' alunos gabaritaram!') + '</span></div>' +
              gab.map(function (j) {
                var t = mapaNomes[j.nome] > 1 ? ' ' + j.tag : '';
                return '<span class="arena-gab-chip">' + esc(j.nome + t) + '</span>';
              }).join('')
            : '<div style="font-weight:800;">Ninguém gabaritou desta vez — ótimo termômetro para reforçarmos em sala!</div>') +
        '</div>' +
        '<div class="arena-summary-list">' +
          maisErradas.map(function (s, i) {
            return '<div class="arena-summary-row">' +
              '<strong>Q' + (s.qNum || (i + 1)) + '</strong>' +
              '<span class="arena-pill-origem" style="font-size:0.72rem;">' + esc(s.origemLabel || '') + '</span>' +
              '<span style="flex:1;">' + s.q.replace(/<[^>]+>/g, '').slice(0, 72) + '…</span>' +
              '<strong style="color:' + (s.pctAcertos >= 70 ? '#15803D' : '#B91C1C') + ';">' + s.pctAcertos + '% ✓</strong>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div style="font-size:0.78rem;color:#64748B;">Nota: o resultado da Arena fica salvo em seção separada no Passaporte, sem alterar estrelas nem o ranking geral da CMAT.</div>' +
      '</div>';

    host.stage.querySelector('#ar-ab-fechar').addEventListener('click', fecharArena);
    host.stage.querySelector('#ar-ab-csv').addEventListener('click', function () {
      var rows = [['Aluno', 'Tag', 'Turma', 'Acertos', 'Total']];
      host.jogadores.forEach(function (j) { rows.push([j.nome, j.tag, j.turma, j.acertos, host.questoes.length]); });
      baixarCsv('cmat-revisao-' + host.moduloId + '.csv', rows);
    });
    host.stage.querySelector('#ar-ab-erradas').addEventListener('click', function () { renderModalErradas(maisErradas); });
  }

  /* ==================== 4B) RESUMO DA AVALIAÇÃO DIAGNÓSTICA ==================== */
  function renderResumoDiagnostico() {
    atualizarTopbar();
    var totAlunos = (host.jogadores || []).length;
    var totalQ = host.questoes.length || 1;
    var somaPct = 0;
    (host.jogadores || []).forEach(function (j) { somaPct += ((j.acertos || 0) / totalQ) * 100; });
    var mediaTurma = totAlunos > 0 ? Math.round(somaPct / totAlunos) : 0;

    // Dispara callback opcional para a página Avaliações Diagnósticas persistir/exibir imediatamente
    if (host.dadosMod && typeof host.dadosMod.aoFinalizarDiag === 'function') {
      try {
        host.dadosMod.aoFinalizarDiag({
          pin: host.pin,
          turma: host.dadosMod.turma || '',
          serie: host.dadosMod.serie || '',
          bloco: host.dadosMod.bloco || 0,
          estatisticas: host.estatisticas || [],
          jogadores: host.jogadores || [],
          matrizRespostas: host.matrizRespostas || []
        });
      } catch (e) {}
    }

    host.stage.innerHTML =
      '<div class="arena-panel-card" style="max-width:860px;text-align:center;">' +
        '<div style="display:flex;justify-content:center;">' + icoSvg('compass', 40, '#2563EB') + '</div>' +
        '<h2 style="margin:0;">Bloco Diagnóstico Concluído!</h2>' +
        '<p style="margin:0;color:#475569;"><strong>' + totAlunos + '</strong> alunos registrados • Média da turma neste bloco: <strong>' + mediaTurma + '%</strong> (sem exibir notas individuais nem pódio no projetor).</p>' +
        '<div style="font-size:0.84rem;color:#334155;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:0.75rem 0.9rem;text-align:left;">' +
          '<strong>Matriz aluno × questão gravada:</strong> as respostas individuais, habilidades, dimensões e distratores foram enviados para a aba privada <code>DiagnosticoRespostas</code> no Google Sheets.' +
          '<br/>Para visualizar o diagnóstico completo (mapa de calor, lacunas e destaques) com segurança, feche esta projeção e abra o relatório na página <strong>Avaliações Diagnósticas</strong>.' +
        '</div>' +
        '<div style="display:flex;gap:0.65rem;justify-content:center;flex-wrap:wrap;margin-top:0.35rem;">' +
          '<button type="button" class="cmat-arena-btn-sec" id="ar-diag-csv">Exportar CSV (docente)</button>' +
          '<button type="button" class="cmat-arena-btn-blue" id="ar-diag-fechar">Concluir e ver relatório →</button>' +
        '</div>' +
      '</div>';

    host.stage.querySelector('#ar-diag-csv').addEventListener('click', function () {
      var rows = [['Turma', 'Serie', 'Bloco', 'ChaveHash', 'Codinome', 'QuestaoId', 'Ordem', 'AnoOrigem', 'Eixo', 'Habilidade', 'Dimensao', 'AltIdx', 'CorretaIdx', 'Acertou', 'TempoMs', 'Distrator']];
      (host.matrizRespostas || []).forEach(function (m) {
        rows.push([m.turma, host.dadosMod.serie || '', host.dadosMod.bloco || '', m.chaveHash, m.nome, m.qId, m.ordem, m.anoOrigem, m.eixo, m.habilidade, m.dimensao, m.altIdx, m.corretaIdx, m.ok ? 1 : 0, m.ms, m.distrator]);
      });
      baixarCsv('cmat-diagnostico-' + host.moduloId + '-' + (host.pin || 'sessao') + '.csv', rows);
    });
    host.stage.querySelector('#ar-diag-fechar').addEventListener('click', fecharArena);
  }

  /* ==================== 5) PÓDIO FIEL AO KAHOOT! ==================== */
  function renderPodioKahoot() {
    atualizarTopbar();
    var ranking = host.jogadores || [];
    var p1 = ranking[0] || null;
    var p2 = ranking[1] || null;
    var p3 = ranking[2] || null;
    var resto = ranking.slice(3);
    var mapaNomes = {};
    ranking.forEach(function (j) { mapaNomes[j.nome] = (mapaNomes[j.nome] || 0) + 1; });

    function colHtml(j, pos, medal) {
      if (!j) return '<div class="arena-podium-col p' + pos + '"></div>';
      var tag = mapaNomes[j.nome] > 1 ? ' <span class="arena-tag-mini">' + esc(j.tag) + '</span>' : '';
      return '<div class="arena-podium-col p' + pos + '" id="ar-pod-' + pos + '" style="--av-cor:' + esc(j.cor || '#22d3ee') + ';">' +
        (pos === 1 ? '<div class="arena-podium-crown">' + icoSvg('crown', 28, '#F59E0B') + '</div>' : '') +
        '<div class="arena-podium-avatar-wrap">' +
          '<div class="arena-podium-halo"></div>' +
          '<img class="arena-podium-sprite" src="' + esc(spriteUrl(j.skin)) + '" alt="' + esc(j.nome) + '" />' +
        '</div>' +
        '<div class="arena-podium-name">' + esc(j.nome) + tag + '</div>' +
        '<div class="arena-podium-step">' +
          '<div class="arena-podium-medal">' + medal + '</div>' +
          '<div class="arena-podium-pts">' + Number(j.pts || 0).toLocaleString('pt-BR') + ' pts</div>' +
          '<div class="arena-podium-acc">' + (j.acertos || 0) + '/' + host.questoes.length + ' acertos</div>' +
        '</div>' +
      '</div>';
    }

    host.stage.innerHTML =
      '<div class="arena-podium-wrap">' +
        '<div class="arena-podium-head">' +
          '<div class="arena-podium-title" style="display:inline-flex;align-items:center;justify-content:center;gap:0.45rem;">' + icoSvg('trophy', 26, '#F59E0B') + '<span>Pódio Final</span></div>' +
          '<div class="arena-podium-sub">' + esc(host.dadosMod.titulo || '') + ' • Pontos da Arena salvos separadamente no Passaporte</div>' +
        '</div>' +
        '<div class="arena-podium-stage">' +
          colHtml(p2, 2, '2º') +
          colHtml(p1, 1, '1º') +
          colHtml(p3, 3, '3º') +
        '</div>' +
        (resto.length
          ? '<div class="arena-crowd">' +
              resto.map(function (j, idx) {
                var tag = mapaNomes[j.nome] > 1 ? ' ' + j.tag : '';
                return '<div class="arena-crowd-item" style="--av-cor:' + esc(j.cor || '#22d3ee') + ';--d:' + ((idx % 5) * 0.14).toFixed(2) + 's;">' +
                  '<img src="' + esc(spriteUrl(j.skin)) + '" alt="" />' +
                  '<div class="arena-crowd-nome">' + esc(j.nome + tag) + '</div>' +
                  '<div class="arena-crowd-pts">' + (idx + 4) + 'º • ' + Number(j.pts || 0).toLocaleString('pt-BR') + '</div>' +
                '</div>';
              }).join('') +
            '</div>'
          : '') +
        '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;justify-content:center;margin-top:0.5rem;">' +
          '<button type="button" class="cmat-arena-btn-ghost" id="ar-pod-skip">Pular animação →</button>' +
          '<button type="button" class="cmat-arena-btn-sec" id="ar-pod-erradas">Rever mais erradas</button>' +
          '<button type="button" class="cmat-arena-btn-sec" id="ar-pod-csv">Exportar CSV</button>' +
          '<button type="button" class="cmat-arena-btn-blue" id="ar-pod-fechar">Concluir</button>' +
        '</div>' +
      '</div>';

    function revelarTodosAgora() {
      host.podiumTimers.forEach(function (t) { clearTimeout(t); });
      host.podiumTimers = [];
      ['ar-pod-3', 'ar-pod-2', 'ar-pod-1'].forEach(function (id) {
        var el = host.stage.querySelector('#' + id);
        if (el) el.classList.add('visivel');
      });
      var sk = host.stage.querySelector('#ar-pod-skip');
      if (sk) sk.style.display = 'none';
    }

    if (movimentoReduzido()) {
      revelarTodosAgora();
    } else {
      host.podiumTimers.push(setTimeout(function () {
        var c3 = host.stage.querySelector('#ar-pod-3');
        if (c3) { c3.classList.add('visivel'); somTamborPodio(3); }
      }, 600));
      host.podiumTimers.push(setTimeout(function () {
        var c2 = host.stage.querySelector('#ar-pod-2');
        if (c2) { c2.classList.add('visivel'); somTamborPodio(2); }
      }, 1900));
      host.podiumTimers.push(setTimeout(function () {
        var c1 = host.stage.querySelector('#ar-pod-1');
        if (c1) { c1.classList.add('visivel'); somTamborPodio(1); dispararConfetes(5200); }
        var sk = host.stage.querySelector('#ar-pod-skip');
        if (sk) sk.style.display = 'none';
      }, 3400));
    }

    host.stage.querySelector('#ar-pod-skip').addEventListener('click', revelarTodosAgora);
    host.stage.querySelector('#ar-pod-fechar').addEventListener('click', fecharArena);
    host.stage.querySelector('#ar-pod-erradas').addEventListener('click', function () {
      var list = (host.estatisticas || []).map(function (s, idx) {
        return Object.assign({}, s, { qNum: s.qNum || (idx + 1) });
      }).sort(function (a, b) { return a.pctAcertos - b.pctAcertos; });
      renderModalErradas(list);
    });
    host.stage.querySelector('#ar-pod-csv').addEventListener('click', function () {
      var rows = [['Pos', 'Aluno', 'Tag', 'Turma', 'Pontos Arena', 'Acertos', 'Total']];
      ranking.forEach(function (j, i) { rows.push([i + 1, j.nome, j.tag, j.turma, j.pts, j.acertos, host.questoes.length]); });
      baixarCsv('cmat-podio-' + host.moduloId + '.csv', rows);
    });
  }

  function renderModalErradas(lista) {
    var top = (lista || []).filter(function (s) { return s.pctAcertos < 75; }).slice(0, 4);
    var corpo = top.length ? top : (lista || []).slice(0, 3);
    host.stage.innerHTML =
      '<div class="arena-panel-card" style="max-width:860px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.7rem;">' +
          '<h2 style="margin:0;">🔎 Questões para reforçar</h2>' +
          '<button type="button" class="cmat-arena-btn-blue" id="ar-err-voltar">← Voltar ao resumo</button>' +
        '</div>' +
        corpo.map(function (s, idx) {
          return '<div style="border:1.5px solid #CBD5E1;border-radius:12px;padding:0.9rem 1rem;background:#F8FAFC;">' +
            '<div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;">' +
              '<strong>Questão ' + (s.qNum || (idx + 1)) + '</strong>' +
              '<span style="color:#B91C1C;font-weight:900;">' + s.pctAcertos + '% acertaram</span>' +
            '</div>' +
            '<div style="font-weight:700;margin-bottom:0.35rem;">' + s.q + '</div>' +
            (s.res ? '<div style="font-size:0.88rem;color:#14532D;background:#ECFDF5;padding:0.45rem 0.65rem;border-radius:8px;display:flex;align-items:flex-start;gap:0.4rem;">' + icoSvg('bulb', 15, '#15803D') + '<span>' + s.res + '</span></div>' : '') +
          '</div>';
        }).join('') +
      '</div>';
    host.stage.querySelector('#ar-err-voltar').addEventListener('click', function () {
      if (host.modalidade === 'mao') renderResumoMao();
      else if (host.modo === 'abertura') renderResumoAbertura();
      else renderPodioKahoot();
    });
  }

  /* ==================== 6) MODO MÃO LEVANTADA (ESTILO CFIS) ==================== */
  function iniciarModoMao() {
    var pool = host.modo === 'abertura' ? host.dadosMod.abertura : host.dadosMod.fechamento;
    host.modalidade = 'mao';
    host.questoes = sortearQuestoes(pool, host.modo, host.qtd);
    host.qIdx = 0;
    host.votosMao = {};
    host.reveladoMao = {};
    host.maoAutoFoco = true;
    host.fase = 'mao';
    ctxAudio();
    renderQuestaoMao();
  }

  function trocarParaMaoNoMeio() {
    if (host.poll) { clearInterval(host.poll); host.poll = null; }
    if (host.tickTimer) { clearInterval(host.tickTimer); host.tickTimer = null; }
    host.modalidade = 'mao';
    host.fase = 'mao';
    host.votosMao[host.qIdx] = [0, 0, 0, 0];
    host.reveladoMao[host.qIdx] = false;
    host.maoAutoFoco = true;
    renderQuestaoMao();
  }

  function revelarGabaritoMao() {
    host.reveladoMao[host.qIdx] = !host.reveladoMao[host.qIdx];
    host.maoAutoFoco = false;
    if (host.reveladoMao[host.qIdx]) {
      somRevelar();
      var stNow = calcStatsMao(host.qIdx);
      if (stNow.tot > 0 && stNow.ac === stNow.tot && host.modo === 'fechamento') mostrarParabensTurma();
    }
    renderQuestaoMao();
  }

  function atualizarVisuaisMaoAoVivo() {
    var st = calcStatsMao(host.qIdx);
    var media = calcMediaTurmaMao();
    var metaPct = 80;
    for (var i = 0; i < 4; i++) {
      var v = st.v[i] || 0;
      var pct = st.tot > 0 ? Math.round((v / st.tot) * 100) : 0;
      var bar = host.stage.querySelector('[data-mbar="' + i + '"]');
      var pctEl = host.stage.querySelector('[data-mpct="' + i + '"]');
      if (bar) bar.style.width = pct + '%';
      if (pctEl) pctEl.textContent = st.tot > 0 ? pct + '%' : '';
    }
    var totEl = host.stage.querySelector('#ar-mao-tot-lbl');
    if (totEl) totEl.textContent = String(st.tot);
    var metaLbl = host.stage.querySelector('#ar-meta-lbl');
    var metaFill = host.stage.querySelector('#ar-meta-fill');
    var metaSt = host.stage.querySelector('#ar-meta-status');
    if (metaLbl) metaLbl.innerHTML = icoSvg('target', 14, '#1D4ED8') + ' Meta da Turma (coletiva): ' + media.pct + '% de acerto acumulado';
    if (metaFill) {
      metaFill.style.width = Math.min(100, media.pct) + '%';
      metaFill.style.background = media.pct >= metaPct ? '#16A34A' : '#3B76F6';
    }
    if (metaSt) metaSt.style.color = (media.pct >= metaPct && media.tot > 0) ? '#15803D' : '#1D4ED8';
  }

  function calcStatsMao(qIdx) {
    var q = host.questoes[qIdx];
    var v = host.votosMao[qIdx] || [0, 0, 0, 0];
    var tot = v[0] + v[1] + v[2] + v[3];
    var ac = v[q.correta] || 0;
    var pct = tot > 0 ? Math.round((ac / tot) * 100) : 0;
    var sorted = v.slice().sort(function (a, b) { return b - a; });
    var dividida = tot >= 6 && sorted[0] > 0 && (sorted[1] / sorted[0]) >= 0.55;
    return { v: v, tot: tot, ac: ac, pct: pct, dividida: dividida };
  }

  function calcMediaTurmaMao() {
    var somaTot = 0, somaAc = 0;
    host.questoes.forEach(function (q, qi) {
      var st = calcStatsMao(qi);
      somaTot += st.tot;
      somaAc += st.ac;
    });
    return { tot: somaTot, ac: somaAc, pct: somaTot > 0 ? Math.round((somaAc / somaTot) * 100) : 0 };
  }

  function renderQuestaoMao() {
    atualizarTopbar();
    var q = host.questoes[host.qIdx];
    var st = calcStatsMao(host.qIdx);
    var rev = !!host.reveladoMao[host.qIdx];
    if (!rev) iniciarTrilha(false);
    else pararTrilha();
    var media = calcMediaTurmaMao();
    var metaPct = 80;

    host.stage.innerHTML =
      '<div class="arena-q-shell">' +
        '<div class="arena-q-hud">' +
          '<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
            '<span class="arena-pill-count" style="display:inline-flex;align-items:center;gap:0.35rem;">' + icoSvg('hand', 14, 'currentColor') + '<span>Mão Levantada • Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + '</span></span>' +
            (q.origemLabel ? '<span class="arena-pill-origem">' + esc(q.origemLabel) + '</span>' : '') +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-mao-prev"' + (host.qIdx === 0 ? ' disabled' : '') + '>← Anterior</button>' +
            '<button type="button" class="cmat-arena-btn-blue" id="ar-mao-rev">' + (rev ? 'Ocultar gabarito' : 'Revelar gabarito ✓') + '</button>' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-mao-next">' + (host.qIdx + 1 >= host.questoes.length ? 'Ver resumo →' : 'Próxima →') + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="arena-meta-bar">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;">' +
            '<span id="ar-meta-lbl" style="display:inline-flex;align-items:center;gap:0.35rem;">' + icoSvg('target', 14, '#1D4ED8') + ' Meta da Turma (coletiva): ' + media.pct + '% de acerto acumulado</span>' +
            '<span id="ar-meta-status" style="color:' + (media.pct >= metaPct && media.tot > 0 ? '#15803D' : '#1D4ED8') + ';">Meta: ' + metaPct + '%</span>' +
          '</div>' +
          '<div class="arena-stat-track" style="height:11px;">' +
            '<div class="arena-stat-ok" id="ar-meta-fill" style="width:' + Math.min(100, media.pct) + '%;background:' + (media.pct >= metaPct ? '#16A34A' : '#3B76F6') + ';"></div>' +
          '</div>' +
        '</div>' +

        (st.dividida && !rev
          ? '<div class="arena-peer-banner">' +
              '<span style="display:inline-flex;align-items:center;gap:0.4rem;">' + icoSvg('chat', 15, '#1D4ED8') + '<span>A turma dividiu! Ótimo momento para discutir em dupla e votar de novo.</span></span>' +
              '<button type="button" class="cmat-arena-btn-sec" id="ar-peer-btn" style="display:inline-flex;align-items:center;gap:0.35rem;">' + icoSvg('clock', 14, 'currentColor') + '<span>Discussão 30 s</span></button>' +
            '</div>'
          : '') +

        '<div class="arena-q-card">' +
          '<div class="arena-q-text">' + q.q + '</div>' +
          (q.svg ? '<div class="arena-q-svg">' + q.svg + '</div>' : '') +
        '</div>' +

        '<div style="display:flex;flex-direction:column;gap:0.6rem;">' +
          q.alts.map(function (a, i) {
            var v = st.v[i] || 0;
            var pct = st.tot > 0 ? Math.round((v / st.tot) * 100) : 0;
            var cls = 'arena-hand-opt';
            if (rev && i === q.correta) cls += ' correta';
            else if (rev && i !== q.correta && v > 0) cls += ' errada';
            return '<div class="' + cls + '">' +
              '<div class="arena-hand-bar" data-mbar="' + i + '" style="width:' + pct + '%;"></div>' +
              '<div class="arena-hand-content">' +
                '<span class="arena-hand-letter">' + LETRAS[i] + '</span>' +
                '<span class="arena-hand-text">' + a + '</span>' +
                '<span class="arena-hand-votes">' +
                  '<span class="arena-vote-pct" data-mpct="' + i + '">' + (st.tot > 0 ? pct + '%' : '') + '</span>' +
                  '<button type="button" class="arena-vote-btn" data-mdec="' + i + '" tabindex="-1">−</button>' +
                  '<input type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" class="arena-vote-input" data-minp="' + i + '" value="' + v + '" aria-label="Votos em ' + LETRAS[i] + '" />' +
                  '<button type="button" class="arena-vote-btn plus" data-minc="' + i + '" tabindex="-1">+</button>' +
                '</span>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +

        (rev && q.res ? '<div class="arena-feedback-box">' + icoSvg('bulb', 16, '#2563EB') + ' <strong>Por quê?</strong> ' + q.res + '</div>' : '') +
        '<div style="font-size:0.78rem;color:#64748B;text-align:center;">Total de mãos nesta questão: <strong id="ar-mao-tot-lbl">' + st.tot + '</strong> • Digite o número e pressione <strong>Enter</strong>, <strong>Tab</strong> ou <strong>Espaço</strong> para avançar (na última, revela o gabarito).</div>' +
      '</div>';

    if (!host.votosMao[host.qIdx]) host.votosMao[host.qIdx] = [0, 0, 0, 0];
    host.stage.querySelectorAll('[data-minc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-minc'), 10);
        host.votosMao[host.qIdx][i] = (host.votosMao[host.qIdx][i] || 0) + 1;
        host.maoAutoFoco = false;
        somVotoMao(true);
        renderQuestaoMao();
      });
    });
    host.stage.querySelectorAll('[data-mdec]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-mdec'), 10);
        host.votosMao[host.qIdx][i] = Math.max(0, (host.votosMao[host.qIdx][i] || 0) - 1);
        host.maoAutoFoco = false;
        somVotoMao(false);
        renderQuestaoMao();
      });
    });

    function selecionarCelula(inp) {
      if (!inp) return;
      try {
        inp.focus({ preventScroll: true });
      } catch (e) {
        try { inp.focus(); } catch (e2) {}
      }
      try { inp.select(); } catch (e) {}
      try { inp.setSelectionRange(0, String(inp.value || '').length); } catch (e) {}
    }

    var inputsMao = Array.prototype.slice.call(host.stage.querySelectorAll('[data-minp]'));
    inputsMao.forEach(function (inp) {
      var i = parseInt(inp.getAttribute('data-minp'), 10);
      inp.addEventListener('focus', function () {
        setTimeout(function () {
          try { inp.select(); inp.setSelectionRange(0, String(inp.value || '').length); } catch (e) {}
        }, 0);
      });
      inp.addEventListener('input', function () {
        var limpo = String(inp.value || '').replace(/\D+/g, '');
        if (inp.value !== limpo) inp.value = limpo;
        host.votosMao[host.qIdx][i] = Math.max(0, parseInt(limpo, 10) || 0);
        atualizarVisuaisMaoAoVivo();
      });
      inp.addEventListener('keydown', function (ev) {
        var k = ev.key;
        var avanca = (k === 'Enter' || k === ' ' || k === 'Spacebar' || (k === 'Tab' && !ev.shiftKey));
        var volta = (k === 'Tab' && ev.shiftKey);
        if (avanca) {
          ev.preventDefault();
          host.votosMao[host.qIdx][i] = Math.max(0, parseInt(inp.value, 10) || 0);
          if (inp.value === '') inp.value = '0';
          atualizarVisuaisMaoAoVivo();
          if (i < inputsMao.length - 1) {
            selecionarCelula(inputsMao[i + 1]);
          } else {
            if (!host.reveladoMao[host.qIdx]) revelarGabaritoMao();
            else {
              var btnNext = host.stage.querySelector('#ar-mao-next');
              if (btnNext) btnNext.focus();
            }
          }
        } else if (volta && i > 0) {
          ev.preventDefault();
          host.votosMao[host.qIdx][i] = Math.max(0, parseInt(inp.value, 10) || 0);
          if (inp.value === '') inp.value = '0';
          atualizarVisuaisMaoAoVivo();
          selecionarCelula(inputsMao[i - 1]);
        }
      });
      inp.addEventListener('change', function () {
        host.votosMao[host.qIdx][i] = Math.max(0, parseInt(inp.value, 10) || 0);
        if (inp.value === '') inp.value = '0';
        atualizarVisuaisMaoAoVivo();
      });
    });

    if (!rev && host.maoAutoFoco && inputsMao[0]) {
      selecionarCelula(inputsMao[0]);
      setTimeout(function () {
        if (host.fase === 'mao' && !host.reveladoMao[host.qIdx]) selecionarCelula(inputsMao[0]);
      }, 45);
    }

    host.stage.querySelector('#ar-mao-prev').addEventListener('click', function () {
      if (host.qIdx > 0) { host.qIdx--; host.maoAutoFoco = true; renderQuestaoMao(); }
    });
    host.stage.querySelector('#ar-mao-rev').addEventListener('click', revelarGabaritoMao);
    host.stage.querySelector('#ar-mao-next').addEventListener('click', function () {
      if (host.qIdx + 1 >= host.questoes.length) renderResumoMao();
      else { host.qIdx++; host.maoAutoFoco = true; renderQuestaoMao(); }
    });
    var peerBtn = host.stage.querySelector('#ar-peer-btn');
    if (peerBtn) {
      peerBtn.addEventListener('click', function () {
        var seg = 30;
        peerBtn.disabled = true;
        peerBtn.textContent = '⏱ ' + seg + ' s…';
        if (host.peerTimer) clearInterval(host.peerTimer);
        host.peerTimer = setInterval(function () {
          seg--;
          if (seg <= 0) {
            clearInterval(host.peerTimer);
            host.peerTimer = null;
            somLiberar();
            peerBtn.disabled = false;
            peerBtn.textContent = '✓ Revotar!';
          } else {
            peerBtn.textContent = '⏱ ' + seg + ' s…';
          }
        }, 1000);
      });
    }
  }

  function renderResumoMao() {
    pararTrilha();
    var media = calcMediaTurmaMao();
    var lista = host.questoes.map(function (q, qi) {
      var st = calcStatsMao(qi);
      return { id: q.id, qNum: qi + 1, origemLabel: q.origemLabel, q: q.q, res: q.res, total: st.tot, acertos: st.ac, pctAcertos: st.pct };
    });
    host.estatisticas = lista;
    if (media.tot > 0 && media.pct >= 80) {
      mostrarParabensTurma();
    }
    host.stage.innerHTML =
      '<div class="arena-panel-card" style="max-width:860px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.7rem;">' +
          '<h2 style="margin:0;">✋ Resumo — Mão Levantada</h2>' +
          '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-m-erradas">Rever mais erradas</button>' +
            '<button type="button" class="cmat-arena-btn-sec" id="ar-m-csv">Exportar CSV</button>' +
            '<button type="button" class="cmat-arena-btn-blue" id="ar-m-fechar">Concluir</button>' +
          '</div>' +
        '</div>' +
        '<div class="arena-gab-card" style="background:' + (media.pct >= 80 ? '#ECFDF5' : '#EFF6FF') + ';border-color:' + (media.pct >= 80 ? '#86EFAC' : '#93C5FD') + ';color:#0F172A;">' +
          '<div style="font-size:1.3rem;font-weight:900;">Acerto médio da turma: ' + media.pct + '%</div>' +
          '<div style="font-size:0.9rem;margin-top:0.2rem;display:inline-flex;align-items:center;gap:0.35rem;">' + (media.pct >= 80 ? icoSvg('target', 15, '#15803D') + '<span>Meta da Turma (80%) batida! Parabéns!</span>' : 'Ótimo diagnóstico coletivo para ajustarmos o foco em sala.') + '</div>' +
        '</div>' +
        '<div class="arena-summary-list">' +
          lista.map(function (s, i) {
            return '<div class="arena-summary-row">' +
              '<strong>Q' + (i + 1) + '</strong>' +
              '<span style="flex:1;">' + s.q.replace(/<[^>]+>/g, '').slice(0, 74) + '…</span>' +
              '<strong style="color:' + (s.pctAcertos >= 70 ? '#15803D' : '#B91C1C') + ';">' + s.pctAcertos + '% (' + s.acertos + '/' + s.total + ')</strong>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    host.stage.querySelector('#ar-m-fechar').addEventListener('click', fecharArena);
    host.stage.querySelector('#ar-m-erradas').addEventListener('click', function () { renderModalErradas(lista.slice().sort(function (a, b) { return a.pctAcertos - b.pctAcertos; })); });
    host.stage.querySelector('#ar-m-csv').addEventListener('click', function () {
      var rows = [['Q', 'Origem', 'Total Votos', 'Acertos', '% Acerto']];
      lista.forEach(function (s, i) { rows.push(['Q' + (i + 1), s.origemLabel, s.total, s.acertos, s.pctAcertos + '%']); });
      baixarCsv('cmat-mao-' + host.moduloId + '.csv', rows);
    });
  }

  /* ==================== 7) MONTAGEM NOS SLOTS DA PÁGINA ==================== */
  function montarSlots() {
    var slots = document.querySelectorAll('[data-arena-slot]');
    if (!slots.length) return;
    slots.forEach(function (slot) {
      if (slot.getAttribute('data-arena-pronto') === '1') return;
      var modId = slot.getAttribute('data-arena-modulo');
      var modo = slot.getAttribute('data-arena-modo') || 'fechamento';
      var dados = (window.CMAT_ARENA_BANCO || {})[modId];
      if (!dados) return;
      slot.setAttribute('data-arena-pronto', '1');
      var ehAb = modo === 'abertura';
      var compacto = slot.getAttribute('data-arena-compact') === '1';
      if (compacto) {
        slot.innerHTML =
          '<button type="button" class="cmat-arena-btn-blue" data-arena-abrir="' + esc(modId) + '" data-arena-modo="' + esc(modo) + '" style="padding:0.72rem 1.35rem;font-size:0.98rem;display:inline-flex;align-items:center;gap:0.4rem;">' +
            (ehAb ? icoSvg('lock', 15, '#fff') + '<span>Iniciar Revisão</span>' : icoSvg('lock', 15, '#fff') + '<span>Iniciar Revisão da Aula</span>') +
          '</button>';
      } else {
        slot.innerHTML =
          '<div class="cmat-arena-launch-bar' + (ehAb ? ' abertura' : '') + '">' +
            '<div class="cmat-arena-launch-info">' +
              '<span class="cmat-arena-launch-kicker">' + (ehAb ? 'Slide Inicial Extra • Revisão Rápida' : 'Revisão da Aula • Pós Ex.’s de Aplicação') + '</span>' +
              '<strong class="cmat-arena-launch-title">' + (ehAb ? 'Quiz da Aula Passada (' + esc(dados.moduloAnterior || 'Revisão') + ')' : 'Quiz de Revisão da Aula') + '</strong>' +
              '<span class="cmat-arena-launch-sub">' +
                (ehAb ? '5 questões rápidas (ou 8 no modo expandido) • Celular ou Mão levantada • Sem perder tempo de aula.' : '8 questões baseadas nos Exercícios de Aplicação (ou 12 no modo expandido) • Celular ou Mão levantada.') +
              '</span>' +
            '</div>' +
            '<button type="button" class="cmat-arena-btn-blue" data-arena-abrir="' + esc(modId) + '" data-arena-modo="' + esc(modo) + '" style="display:inline-flex;align-items:center;gap:0.4rem;">' +
              (ehAb ? icoSvg('lock', 14, '#fff') + '<span>Iniciar Revisão</span>' : icoSvg('lock', 14, '#fff') + '<span>Iniciar Revisão da Aula</span>') +
            '</button>' +
          '</div>';
      }
      slot.querySelector('[data-arena-abrir]').addEventListener('click', function () {
        abrirModalSenha(modId, modo);
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarSlots);
  else montarSlots();

  function abrirComBanco(moduloId, modo, bancoObj, senhaPreAut) {
    if (!bancoObj) return;
    window.CMAT_ARENA_BANCO = window.CMAT_ARENA_BANCO || {};
    window.CMAT_ARENA_BANCO[moduloId] = bancoObj;
    if (!senhaPreAut) {
      abrirModalSenha(moduloId, modo || 'fechamento');
      return;
    }
    host.moduloId = moduloId;
    host.dadosMod = bancoObj;
    host.modo = modo === 'diagnostico' ? 'diagnostico' : (modo === 'abertura' ? 'abertura' : 'fechamento');
    host.qtd = host.modo === 'diagnostico'
      ? ((bancoObj.questoes || bancoObj.fechamento || []).length || 15)
      : ((Array.isArray(bancoObj.opcoesQtd) && bancoObj.opcoesQtd.length)
        ? bancoObj.opcoesQtd[bancoObj.opcoesQtd.length - 1]
        : ((bancoObj.fechamento || []).length || 10));
    host.senhaProf = senhaPreAut;
    host.matrizRespostas = [];
    host.votosMao = {};
    host.reveladoMao = {};
    host.podiumSkip = false;
    limparTimers();
    pararTrilha();
    pararConfetes();
    removerParabens();
    garantirOverlay();
    host.overlay.classList.add('aberto');
    document.body.style.overflow = 'hidden';
    atualizarTopbar();
    renderConfigModalidade();
  }

  window.CMAT_ARENA = {
    abrir: abrirModalSenha,
    abrirComBanco: abrirComBanco,
    montarSlots: montarSlots
  };
})();
