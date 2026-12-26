/* =========================================================================
   CMAT — Jogo do Grupo 4: Memória Algébrica (Produtos Notáveis & Fatoração)
   Livro 4 • Grupo 4 • Capítulos 7 e 8
   27 pares (9 Nível 1 + 9 Nível 2 + 9 Nível 3) • Rodadas 3-3-2 = 8 pares (16 cartas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-04';
  var HISTORICO = { nivel1: [], nivel2: [], nivel3: [] };

  var BANCO_PARES = {
    nivel1: [
      { id: 'n1_1', a: '(x + 3)<sup>2</sup>', b: 'x<sup>2</sup> + 6x + 9' },
      { id: 'n1_2', a: '(x − 5)<sup>2</sup>', b: 'x<sup>2</sup> − 10x + 25' },
      { id: 'n1_3', a: '(x + 4)(x − 4)', b: 'x<sup>2</sup> − 16' },
      { id: 'n1_4', a: '(x + 1)<sup>2</sup>', b: 'x<sup>2</sup> + 2x + 1' },
      { id: 'n1_5', a: '(x + 6)(x − 6)', b: 'x<sup>2</sup> − 36' },
      { id: 'n1_6', a: '5(3x + 5y)', b: '15x + 25y' },
      { id: 'n1_7', a: '4a(2a − 3)', b: '8a<sup>2</sup> − 12a' },
      { id: 'n1_8', a: '(x + 2)(x + 3)', b: 'x<sup>2</sup> + 5x + 6' },
      { id: 'n1_9', a: '(x − 2)<sup>2</sup>', b: 'x<sup>2</sup> − 4x + 4' }
    ],
    nivel2: [
      { id: 'n2_1', a: '(2x + 3)<sup>2</sup>', b: '4x<sup>2</sup> + 12x + 9' },
      { id: 'n2_2', a: '(3x − 2)<sup>2</sup>', b: '9x<sup>2</sup> − 12x + 4' },
      { id: 'n2_3', a: '(2a + 3b)(2a − 3b)', b: '4a<sup>2</sup> − 9b<sup>2</sup>' },
      { id: 'n2_4', a: '(x + 3)(x − 5)', b: 'x<sup>2</sup> − 2x − 15' },
      { id: 'n2_5', a: '(x + 7)(x − 2)', b: 'x<sup>2</sup> + 5x − 14' },
      { id: 'n2_6', a: '(x − 4)(x + 3)', b: 'x<sup>2</sup> − x − 12' },
      { id: 'n2_7', a: '6x(2x<sup>2</sup> − 3x + 1)', b: '12x<sup>3</sup> − 18x<sup>2</sup> + 6x' },
      { id: 'n2_8', a: '(x + y)(a + b)', b: 'ax + ay + bx + by' },
      { id: 'n2_9', a: '(5x + 4)(5x − 4)', b: '25x<sup>2</sup> − 16' }
    ],
    nivel3: [
      { id: 'n3_1', a: '(x − 3)(2a − b)', b: '2ax − 6a − bx + 3b' },
      { id: 'n3_2', a: '(x + 1)(x<sup>2</sup> + 1)', b: 'x<sup>3</sup> + x<sup>2</sup> + x + 1' },
      { id: 'n3_3', a: '3(x + 3)(x − 3)', b: '3x<sup>2</sup> − 27' },
      { id: 'n3_4', a: '2(x + 2)(x + 3)', b: '2x<sup>2</sup> + 10x + 12' },
      { id: 'n3_5', a: '(x − 2)(x<sup>2</sup> + 5)', b: 'x<sup>3</sup> − 2x<sup>2</sup> + 5x − 10' },
      { id: 'n3_6', a: '(x<sup>2</sup> + 4)(x<sup>2</sup> − 4)', b: 'x<sup>4</sup> − 16' },
      { id: 'n3_7', a: '(2b + 3)(2a − 1)', b: '4ab + 6a − 2b − 3' },
      { id: 'n3_8', a: 'x(x + 6)(x − 2)', b: 'x<sup>3</sup> + 4x<sup>2</sup> − 12x' },
      { id: 'n3_9', a: '7x<sup>2</sup>y<sup>2</sup>(2y + 3x)', b: '14x<sup>2</sup>y<sup>3</sup> + 21x<sup>3</sup>y<sup>2</sup>' }
    ]
  };

  var VEL_CONFIG = {
    1: { tempo: 180, mult: 1.0,  rotulo: '1 — Tranquilo • Bônus ×1' },
    2: { tempo: 135, mult: 1.25, rotulo: '2 — Calmo • Bônus ×1,25' },
    3: { tempo: 100, mult: 1.5,  rotulo: '3 — Médio • Bônus ×1,5' },
    4: { tempo: 75,  mult: 2.0,  rotulo: '4 — Rápido • Bônus ×2' },
    5: { tempo: 55,  mult: 2.5,  rotulo: '5 — Turbo • Bônus ×2,5' }
  };

  var estado = 'inicio'; // inicio | jogando | pausado | fim
  var nivelVel = 2;
  var somAtivo = true;
  var audioCtx = null;

  var cartas = [];
  var selecionadas = [];
  var travado = false;
  var paresAchados = 0;
  var tentativas = 0;
  var combo = 0;
  var pontos = 0;
  var tempoRestante = 135;
  var tempoTotal = 135;
  var timerId = null;
  var erroTimeoutId = null;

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

  function montarCartas() {
    var i1 = sortearSemRepetir('nivel1', BANCO_PARES.nivel1.length, 3);
    var i2 = sortearSemRepetir('nivel2', BANCO_PARES.nivel2.length, 3);
    var i3 = sortearSemRepetir('nivel3', BANCO_PARES.nivel3.length, 2);
    var pares = [];
    i1.forEach(function (i) { pares.push({ nivel: 1, p: BANCO_PARES.nivel1[i] }); });
    i2.forEach(function (i) { pares.push({ nivel: 2, p: BANCO_PARES.nivel2[i] }); });
    i3.forEach(function (i) { pares.push({ nivel: 3, p: BANCO_PARES.nivel3[i] }); });

    var baralho = [];
    pares.forEach(function (entry) {
      baralho.push({ parId: entry.p.id, lado: 'a', nivel: entry.nivel, html: entry.p.a, outra: entry.p.b, virada: false, casada: false, erro: false });
      baralho.push({ parId: entry.p.id, lado: 'b', nivel: entry.nivel, html: entry.p.b, outra: entry.p.a, virada: false, casada: false, erro: false });
    });
    return embaralhar(baralho);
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
        osc.frequency.setValueAtTime(520, agora);
        osc.frequency.exponentialRampToValueAtTime(880, agora + 0.16);
        gain.gain.setValueAtTime(0.14, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.24);
        osc.start(agora); osc.stop(agora + 0.25);
      } else if (tipo === 'erro') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, agora);
        osc.frequency.linearRampToValueAtTime(140, agora + 0.2);
        gain.gain.setValueAtTime(0.09, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.22);
        osc.start(agora); osc.stop(agora + 0.23);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, agora);
        gain.gain.setValueAtTime(0.05, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.07);
        osc.start(agora); osc.stop(agora + 0.08);
      }
    } catch (e) {}
  }

  function atualizarHUD() {
    var elP = byId('jogo-hud-pares');
    var elT = byId('jogo-hud-tempo');
    var elPt = byId('jogo-hud-pontos');
    if (elP) elP.textContent = paresAchados + ' / 8 pares';
    if (elT) elT.textContent = '⏱ ' + Math.max(0, Math.ceil(tempoRestante)) + 's';
    if (elPt) elPt.textContent = pontos + ' pts';
  }

  function renderGrid() {
    var grid = byId('mem-grid');
    if (!grid) return;
    var html = '';
    cartas.forEach(function (c, idx) {
      var cls = 'mem-card';
      if (c.casada) cls += ' casada';
      else if (c.erro) cls += ' erro';
      else if (c.virada) cls += ' virada lado-' + c.lado;
      var conteudo = (c.virada || c.casada || c.erro)
        ? ('<span class="mem-card-tag">' + (c.lado === 'a' ? 'Fatorada' : 'Desenvolvida') + '</span><span>' + c.html + '</span>')
        : '<span class="mem-card-verso">?</span>';
      html += '<button type="button" class="' + cls + '" data-cidx="' + idx + '"' + (c.casada ? ' disabled' : '') + '>' + conteudo + '</button>';
    });
    grid.innerHTML = html;
    grid.querySelectorAll('[data-cidx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clicarCarta(parseInt(btn.getAttribute('data-cidx'), 10));
      });
    });
  }

  function clicarCarta(idx) {
    if (estado !== 'jogando' || travado) return;
    var c = cartas[idx];
    if (!c || c.virada || c.casada) return;

    c.virada = true;
    selecionadas.push(idx);
    tocarSom('clique');
    renderGrid();

    if (selecionadas.length === 2) {
      tentativas += 1;
      var c1 = cartas[selecionadas[0]];
      var c2 = cartas[selecionadas[1]];
      var elM = byId('jogo-missao-texto');

      if (c1.parId === c2.parId && c1.lado !== c2.lado) {
        c1.casada = true;
        c2.casada = true;
        paresAchados += 1;
        combo += 1;
        var base = c1.nivel === 1 ? 100 : (c1.nivel === 2 ? 140 : 180);
        var mult = VEL_CONFIG[nivelVel].mult;
        var ganho = Math.round((base + (combo - 1) * 25) * mult);
        pontos += ganho;
        selecionadas = [];
        tocarSom('acerto');
        if (elM) {
          var fA = c1.lado === 'a' ? c1.html : c2.html;
          var fB = c1.lado === 'b' ? c1.html : c2.html;
          elM.innerHTML = '<span style="color:#34d399;">✓ Par encontrado (+' + ganho + ' pts):</span> <strong>' + fA + ' = ' + fB + '</strong>';
        }
        atualizarHUD();
        renderGrid();
        if (paresAchados >= 8) {
          // Bônus de tempo restante
          var bonusTempo = Math.round(tempoRestante * 3 * mult);
          pontos += bonusTempo;
          atualizarHUD();
          finalizarPartida();
        }
      } else {
        combo = 0;
        c1.erro = true;
        c2.erro = true;
        travado = true;
        tocarSom('erro');
        if (elM) elM.innerHTML = '<span style="color:#f87171;">Não formam par equivalente.</span> Memorize as posições e tente novamente!';
        renderGrid();
        erroTimeoutId = setTimeout(function () {
          erroTimeoutId = null;
          c1.virada = false; c1.erro = false;
          c2.virada = false; c2.erro = false;
          selecionadas = [];
          travado = false;
          if (estado === 'jogando' || estado === 'pausado') renderGrid();
        }, 780);
      }
    }
  }

  function pararTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (erroTimeoutId) {
      clearTimeout(erroTimeoutId);
      erroTimeoutId = null;
    }
  }

  var modoTreino = false;
  function iniciarPartida() {
    modoTreino = !!(window.CMAT_PERFIL && typeof window.CMAT_PERFIL.obterStatusConsecutivas === 'function' && window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO).bloqueado);
    pararTimer();
    cartas = montarCartas();
    selecionadas = [];
    travado = false;
    paresAchados = 0;
    tentativas = 0;
    combo = 0;
    pontos = 0;
    tempoTotal = VEL_CONFIG[nivelVel].tempo;
    tempoRestante = tempoTotal;
    estado = 'jogando';

    var ov = byId('jogo-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    var btnP = byId('btn-jogo-pausa');
    if (btnP) btnP.textContent = 'Pausar';
    var elM = byId('jogo-missao-texto');
    if (elM) elM.innerHTML = 'Vire duas cartas para formar pares equivalentes (<strong>Fatorada = Desenvolvida</strong>)!';

    atualizarHUD();
    renderGrid();

    timerId = setInterval(function () {
      if (estado !== 'jogando') return;
      tempoRestante -= 1;
      atualizarHUD();
      if (tempoRestante <= 0) {
        tempoRestante = 0;
        finalizarPartida();
      }
    }, 1000);
  }

  function finalizarPartida() {
    pararTimer();
    estado = 'fim';
    var total = 8;
    var pct = Math.round((paresAchados / total) * 100);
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
          acertos: paresAchados,
          total: total
        });
        if (res && typeof res.estrelas === 'number') estrelas = res.estrelas;
        window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, {
          titulo: 'Memória Algébrica (Grupo 4)',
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
        '<span class="fase-tag esmeralda">Partida Concluída</span>' +
        '<h2 style="font-size:1.35rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">' + (paresAchados === 8 ? 'Álgebra Dominada!' : 'Tempo Esgotado!') + '</h2>' +
        '<div style="font-size:1.6rem; color:#facc15; letter-spacing:0.15rem; margin:0.25rem 0;">' + st + '</div>' +
        '<p style="font-size:0.9rem; color:#cbd5e1; margin-bottom:0.85rem;">Você formou <strong>' + paresAchados + ' de 8 pares</strong> em ' + tentativas + ' jogadas e somou <strong style="color:#34d399;">' + pontos + ' pontos</strong>.</p>' +
        avisoCons +
        '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem;">' +
          btnNovoHtml +
          '<a href="revisao-cap-08.html" class="btn-arena esmeralda" style="width:auto; padding:0.68rem 1.1rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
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
      '<span class="fase-tag ciano">Jogo do Grupo 4</span>' +
      '<h2 style="font-size:1.38rem; font-weight:800; color:#f8fafc; margin:0.35rem 0;">Memória Algébrica</h2>' +
      '<p style="font-size:0.88rem; color:#cbd5e1; margin-bottom:0.95rem;">Encontre os <strong>8 pares equivalentes</strong> no tabuleiro 4×4 ligando cada forma fatorada ao seu produto notável ou polinômio desenvolvido. Quanto mais rápido o ritmo, maior o bônus!</p>' +
      '<button id="btn-jogo-iniciar" type="button" class="btn-arena ciano" style="width:auto; padding:0.75rem 1.5rem;">Iniciar Partida →</button>';
    ov.classList.remove('oculto');
    ov.style.display = 'flex';
    var btnI = byId('btn-jogo-iniciar');
    if (btnI) btnI.addEventListener('click', iniciarPartida);
  }

  function iniciarJogo() {
    if (!byId('mem-grid')) return;
    cartas = montarCartas();
    renderGrid();
    mostrarTelaInicial();

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('jogo-top5-box', ID_JOGO, {
        titulo: 'Memória Algébrica (Grupo 4)',
        tema: 'escuro'
      });
    }

    var rngVel = byId('rng-jogo-vel');
    var valVel = byId('val-jogo-vel');
    if (rngVel) {
      rngVel.addEventListener('input', function () {
        nivelVel = parseInt(rngVel.value, 10) || 2;
        if (valVel && VEL_CONFIG[nivelVel]) valVel.textContent = VEL_CONFIG[nivelVel].rotulo;
        if (estado === 'inicio' && VEL_CONFIG[nivelVel]) {
          tempoTotal = VEL_CONFIG[nivelVel].tempo;
          tempoRestante = tempoTotal;
          atualizarHUD();
        }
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
  }

  document.addEventListener('DOMContentLoaded', iniciarJogo);

  window.CMAT_JOGO_G4 = {
    BANCO_PARES: BANCO_PARES,
    VEL_CONFIG: VEL_CONFIG,
    montarCartas: montarCartas
  };
})();
