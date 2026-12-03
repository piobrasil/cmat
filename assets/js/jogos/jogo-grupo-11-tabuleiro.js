/* =========================================================================
   CMAT — Jogo do Grupo 11: Tabuleiro com Dados (2D)
   Livro 8 • Capítulos 20 e 21 (Tendência Central, Contagem e Probabilidade)
   Banco com 36 questões (12/12/12) • Rodadas 3-3-2 (8 jogadas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-11';
  var TOTAL_JOGADAS = 8;
  var VIDAS_MAX = 3;

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var BANCO = {
    nivel1: [
      { q: 'Qual é a <strong>média aritmética</strong> de <strong>5, 7 e 12</strong>?', opts: ['8', '7', '9', '10'], ok: 0, exp: '(5 + 7 + 12) / 3 = 8.' },
      { q: 'Qual é a <strong>moda</strong> do conjunto <strong>{4; 6; 6; 8; 9; 6; 10}</strong>?', opts: ['6', '7', '8', '4'], ok: 0, exp: 'O número 6 é o que mais aparece (3 vezes).' },
      { q: 'Qual é a <strong>mediana</strong> do conjunto ordenado <strong>{3; 5; 9; 11; 14}</strong>?', opts: ['9', '8,4', '5', '11'], ok: 0, exp: 'Termo central (3º de 5) = 9.' },
      { q: 'Uma lanchonete tem <strong>4 lanches</strong> e <strong>3 bebidas</strong>. Quantos combos (1 lanche + 1 bebida) existem?', opts: ['12', '7', '16', '9'], ok: 0, exp: '4 × 3 = 12 combos.' },
      { q: 'Ao lançar um <strong>dado comum</strong>, qual é a probabilidade de sair o número <strong>6</strong>?', opts: [fr('1', '6'), fr('1', '2'), fr('5', '6'), fr('1', '3')], ok: 0, exp: '1 face favorável em 6 possíveis: 1/6.' },
      { q: 'Ao lançar um dado comum, qual é a probabilidade de sair um número <strong>ímpar</strong>?', opts: ['50%', '33%', '25%', '60%'], ok: 0, exp: '{1, 3, 5} = 3/6 = 50%.' },
      { q: 'A média de <strong>5 números</strong> é <strong>10</strong>. Qual é a <strong>soma</strong> desses 5 números?', opts: ['50', '2', '15', '40'], ok: 0, exp: '5 × 10 = 50.' },
      { q: 'Ao lançar <strong>2 dados</strong> comuns, quantos pares de resultados possíveis existem?', opts: ['36', '12', '18', '24'], ok: 0, exp: '6 × 6 = 36 resultados.' },
      { q: 'Se a probabilidade de ganhar um sorteio é <strong>20%</strong>, qual é a probabilidade de <strong>não ganhar</strong>?', opts: ['80%', '20%', '50%', '75%'], ok: 0, exp: '100% − 20% = 80%.' },
      { q: 'Qual é a <strong>mediana</strong> de <strong>{4; 8; 10; 16}</strong>?', opts: ['9', '8', '10', '9,5'], ok: 0, exp: '(8 + 10) / 2 = 9.' },
      { q: 'De quantas maneiras <strong>3 pessoas</strong> podem formar uma fila?', opts: ['6', '3', '9', '12'], ok: 0, exp: '3! = 3 × 2 × 1 = 6.' },
      { q: 'Uma urna tem <strong>2 bolas verdes</strong> e <strong>8 amarelas</strong>. Qual a probabilidade de sortear uma bola <strong>verde</strong>?', opts: ['20%', '25%', '80%', '10%'], ok: 0, exp: '2 / 10 = 20%.' }
    ],
    nivel2: [
      { q: 'Um aluno tirou <strong>6</strong> (peso 1) e <strong>9</strong> (peso 2). Qual foi sua <strong>média ponderada</strong>?', opts: ['8', '7,5', '7', '8,5'], ok: 0, exp: '(6 + 18) / 3 = 8.' },
      { q: 'Quantos números de <strong>3 algarismos distintos</strong> podem ser formados com <strong>{1; 2; 3; 4}</strong>?', opts: ['24', '64', '12', '16'], ok: 0, exp: '4 × 3 × 2 = 24.' },
      { q: 'Ao lançar <strong>2 dados</strong>, qual é a probabilidade de a soma ser igual a <strong>7</strong>?', opts: [fr('1', '6'), fr('1', '12'), fr('7', '36'), fr('1', '9')], ok: 0, exp: '6 pares somam 7 em 36 possíveis: 6/36 = 1/6.' },
      { q: 'Qual é a <strong>mediana</strong> de <strong>{15; 4; 9; 20; 11; 6}</strong>?', opts: ['10', '9', '11', '10,5'], ok: 0, exp: 'Rol: {4; 6; 9; 11; 15; 20} ⇒ (9 + 11)/2 = 10.' },
      { q: 'As notas de 3 provas foram <strong>6, 7 e 8</strong>. Quanto precisa tirar na 4ª prova para ter média <strong>7,5</strong>?', opts: ['9', '8,5', '8', '9,5'], ok: 0, exp: 'Soma = 30; 30 − 21 = 9.' },
      { q: 'Ao lançar <strong>2 moedas</strong>, qual é a probabilidade de saírem <strong>duas caras</strong>?', opts: ['25%', '50%', '75%', '12,5%'], ok: 0, exp: '1 em 4 resultados possíveis = 25%.' },
      { q: 'Quantos <strong>anagramas</strong> tem a palavra <strong>CASA</strong>? (Atenção: 2 letras A)', opts: ['12', '24', '6', '16'], ok: 0, exp: '4! / 2! = 24 / 2 = 12.' },
      { q: 'Em uma corrida de <strong>5 atletas</strong>, quantos pódios (1º, 2º e 3º) são possíveis?', opts: ['60', '125', '15', '120'], ok: 0, exp: '5 × 4 × 3 = 60.' },
      { q: 'De <strong>1 a 20</strong>, qual é a probabilidade de sortear um <strong>múltiplo de 5</strong>?', opts: ['20%', '25%', '15%', '30%'], ok: 0, exp: '{5, 10, 15, 20} = 4/20 = 20%.' },
      { q: 'A média das idades de <strong>4 amigos</strong> é <strong>15 anos</strong>. Um 5º amigo de <strong>20 anos</strong> entra. Qual é a nova média?', opts: ['16 anos', '17,5 anos', '17 anos', '15,5 anos'], ok: 0, exp: '(60 + 20) / 5 = 16 anos.' },
      { q: 'De um baralho de <strong>52 cartas</strong>, qual a probabilidade de retirar um <strong>Rei</strong>?', opts: [fr('1', '13'), fr('1', '52'), fr('1', '4'), fr('4', '13')], ok: 0, exp: '4 / 52 = 1/13.' },
      { q: 'Quantos <strong>gabaritos</strong> existem numa prova de <strong>5 questões de V ou F</strong>?', opts: ['32', '10', '25', '16'], ok: 0, exp: '2<sup>5</sup> = 32.' }
    ],
    nivel3: [
      { q: 'Ao lançar <strong>3 moedas</strong>, qual é a probabilidade de sair <strong>pelo menos 1 cara</strong>?', opts: [fr('7', '8'), fr('1', '8'), fr('3', '4'), fr('1', '2')], ok: 0, exp: '1 − P(nenhuma cara) = 1 − 1/8 = 7/8.' },
      { q: 'Uma urna tem <strong>4 bolas azuis</strong> e <strong>6 vermelhas</strong>. Retiram-se <strong>2 sem reposição</strong>. Qual a probabilidade de ambas serem <strong>azuis</strong>?', opts: [fr('2', '15'), fr('4', '25'), fr('1', '5'), fr('1', '10')], ok: 0, exp: '(4/10) × (3/9) = 12/90 = 2/15.' },
      { q: 'Quantos números de <strong>3 algarismos distintos</strong> podemos formar com <strong>{0; 1; 2; 3; 4}</strong>?', opts: ['48', '60', '100', '36'], ok: 0, exp: '4 × 4 × 3 = 48.' },
      { q: 'No rol <strong>{3; 6; 8; x; 14; 18}</strong>, a <strong>mediana é 10</strong>. Quanto vale <strong>x</strong>?', opts: ['12', '10', '11', '13'], ok: 0, exp: '(8 + x)/2 = 10 ⇒ x = 12.' },
      { q: 'Ao lançar <strong>2 dados</strong>, qual é a probabilidade de a soma ser <strong>≥ 10</strong>?', opts: [fr('1', '6'), fr('1', '9'), fr('1', '12'), fr('5', '36')], ok: 0, exp: '6 casos em 36 = 1/6.' },
      { q: 'Quantos números <strong>ímpares</strong> de <strong>3 algarismos distintos</strong> existem com <strong>{1; 2; 3; 4; 5}</strong>?', opts: ['36', '60', '24', '48'], ok: 0, exp: '3 ímpares na unidade × 4 × 3 = 36.' },
      { q: 'Em uma turma de <strong>30 alunos</strong>, 18 meninas tiveram média <strong>8,5</strong> e 12 meninos tiveram média <strong>7,5</strong>. Qual é a média geral?', opts: ['8,1', '8,0', '8,2', '7,9'], ok: 0, exp: '(153 + 90) / 30 = 243 / 30 = 8,1.' },
      { q: 'De <strong>1 a 30</strong>, qual a probabilidade de sortear um <strong>múltiplo de 3 ou de 5</strong>?', opts: [fr('7', '15'), fr('8', '15'), fr('1', '2'), fr('2', '5')], ok: 0, exp: '(10 + 6 − 2)/30 = 14/30 = 7/15.' },
      { q: 'Um dado e uma moeda são lançados juntos. Qual a probabilidade de sair <strong>coroa E número maior que 4</strong>?', opts: [fr('1', '6'), fr('1', '3'), fr('1', '4'), fr('1', '12')], ok: 0, exp: '(1/2) × (2/6) = 1/6.' },
      { q: 'A média de <strong>6 números</strong> é <strong>15</strong>. Retirando o número <strong>25</strong>, qual a média dos <strong>5 restantes</strong>?', opts: ['13', '14', '12', '12,5'], ok: 0, exp: '(90 − 25) / 5 = 13.' },
      { q: 'Quantos <strong>anagramas</strong> de <strong>MATO</strong> começam por vogal (A ou O)?', opts: ['12', '24', '6', '16'], ok: 0, exp: '2 opções de vogal × 3! = 12.' },
      { q: 'Um jogador acerta um lance livre com probabilidade <strong>0,7</strong>. Qual a probabilidade de <strong>errar dois lances independentes seguidos</strong>?', opts: ['9%', '30%', '49%', '15%'], ok: 0, exp: '0,3 × 0,3 = 0,09 = 9%.' }
    ]
  };

  var CASAS = [
    { x: 95, y: 290 }, { x: 190, y: 290 }, { x: 285, y: 290 }, { x: 380, y: 290 }, { x: 475, y: 290 },
    { x: 570, y: 245 }, { x: 645, y: 175 }, { x: 570, y: 105 }, { x: 475, y: 80 }, { x: 380, y: 80 },
    { x: 285, y: 80 }, { x: 190, y: 115 }, { x: 140, y: 185 }, { x: 245, y: 185 }, { x: 365, y: 185 },
    { x: 485, y: 185 }
  ];

  var VEL_TEMPO = { calmo: 36, normal: 25, turbo: 16 };
  var estado = {
    rodando: false, bloqueado: false, velocidade: 'normal', som: true,
    fila: [], idx: 0, pontos: 0, acertos: 0, streak: 0, vidas: VIDAS_MAX,
    tempoRest: 25, timerId: null, proxTimeoutId: null, rafId: null,
    casaAtual: 0, dadoFace: 6, dadoFinal: 2, dadoAnim: 0
  };

  var audioCtx = null;
  function tocarSom(tipo) {
    if (!estado.som) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.connect(g); g.connect(audioCtx.destination);
      var t = audioCtx.currentTime;
      osc.type = tipo === 'erro' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(tipo === 'erro' ? 210 : 540, t);
      osc.frequency.exponentialRampToValueAtTime(tipo === 'erro' ? 110 : 880, t + 0.16);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.start(t); osc.stop(t + 0.23);
    } catch (e) {}
  }

  function embaralhar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  var historico = [];
  function sortear(lista, qtd) {
    var frescas = lista.filter(function (q) { return historico.indexOf(q.q) === -1; });
    var pool = frescas.length >= qtd ? frescas : lista;
    return embaralhar(pool).slice(0, qtd);
  }

  function montarFila() {
    var f = [].concat(sortear(BANCO.nivel1, 3)).concat(sortear(BANCO.nivel2, 3)).concat(sortear(BANCO.nivel3, 2));
    historico = f.map(function (x) { return x.q; });
    return f;
  }

  function desenharDado(ctx, cx, cy, face) {
    var s = 76;
    ctx.save();
    ctx.translate(cx, cy);
    if (estado.dadoAnim > 0) ctx.rotate((estado.dadoAnim * 0.45) % (Math.PI * 2));
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.strokeRect(-s / 2, -s / 2, s, s);

    var pts = {
      1: [[0, 0]],
      2: [[-18, -18], [18, 18]],
      3: [[-18, -18], [0, 0], [18, 18]],
      4: [[-18, -18], [18, -18], [-18, 18], [18, 18]],
      5: [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]],
      6: [[-18, -20], [18, -20], [-18, 0], [18, 0], [-18, 20], [18, 20]]
    };
    ctx.fillStyle = '#0f172a';
    (pts[face] || pts[6]).forEach(function (p) {
      ctx.beginPath(); ctx.arc(p[0], p[1], 6.5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function desenharPalco() {
    var cv = document.getElementById('canvas-g11');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;

    var grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Trilha conectando as casas
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (var i = 0; i < CASAS.length; i++) {
      if (i === 0) ctx.moveTo(CASAS[i].x, CASAS[i].y);
      else ctx.lineTo(CASAS[i].x, CASAS[i].y);
    }
    ctx.stroke();

    // Casas do tabuleiro
    for (var c = 0; c < CASAS.length; c++) {
      var cs = CASAS[c];
      var concluida = c < estado.casaAtual;
      var atual = c === estado.casaAtual;
      var fim = c === CASAS.length - 1;
      ctx.beginPath();
      ctx.arc(cs.x, cs.y, fim ? 24 : 19, 0, Math.PI * 2);
      ctx.fillStyle = fim ? '#f59e0b' : (concluida ? '#10b981' : (atual ? '#0284c7' : '#334155'));
      ctx.fill();
      ctx.lineWidth = atual ? 3.5 : 2;
      ctx.strokeStyle = atual ? '#fde047' : '#94a3b8';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fim ? '★' : String(c + 1), cs.x, cs.y + 4);
    }

    // Avatar na casa atual
    var pos = CASAS[Math.min(estado.casaAtual, CASAS.length - 1)];
    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.desenharAvatarCanvas === 'function') {
      var pf = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, pos.x, pos.y - 32, 20, pf.skin, pf.cor);
    }

    // Painel do dado à direita
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(715, 72, 155, 205);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(715, 72, 155, 205);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DADO DA RODADA', 792, 102);

    if (estado.dadoAnim > 0) {
      estado.dadoAnim--;
      estado.dadoFace = estado.dadoAnim === 0 ? estado.dadoFinal : (1 + (estado.dadoAnim % 6));
    }
    desenharDado(ctx, 792, 175, estado.dadoFace);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 13px -apple-system, sans-serif';
    ctx.fillText('Casa ' + (estado.casaAtual + 1) + ' de ' + CASAS.length, 792, 250);

    // Marca d'água obrigatória
    ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 14, H - 12);
    ctx.textAlign = 'left';
  }

  function loopAnim() {
    desenharPalco();
    estado.rafId = window.requestAnimationFrame ? window.requestAnimationFrame(loopAnim) : null;
  }

  function atualizarHUD() {
    var elPts = document.getElementById('hud-pts');
    var elRod = document.getElementById('hud-rodada');
    var elStr = document.getElementById('hud-streak');
    var elVid = document.getElementById('hud-vidas');
    var elTmp = document.getElementById('hud-tempo');
    if (elPts) elPts.textContent = estado.pontos;
    if (elRod) elRod.textContent = Math.min(estado.idx + 1, TOTAL_JOGADAS) + ' / ' + TOTAL_JOGADAS;
    if (elStr) elStr.textContent = estado.streak;
    if (elVid) {
      var h = '';
      for (var i = 0; i < VIDAS_MAX; i++) h += (i < estado.vidas ? '❤️' : '🖤');
      elVid.textContent = h;
    }
    if (elTmp) elTmp.textContent = estado.rodando ? (estado.tempoRest + ' s') : '-- s';
  }

  function pararTimer() {
    if (estado.timerId) { clearInterval(estado.timerId); estado.timerId = null; }
    if (estado.proxTimeoutId) { clearTimeout(estado.proxTimeoutId); estado.proxTimeoutId = null; }
  }

  function mostrarQuestao() {
    if (estado.idx >= TOTAL_JOGADAS || estado.vidas <= 0) { encerrarPartida(); return; }
    estado.bloqueado = false;
    estado.tempoRest = VEL_TEMPO[estado.velocidade] || 25;

    var item = estado.fila[estado.idx];
    var elEnunc = document.getElementById('g11-enunciado');
    var elOpts = document.getElementById('g11-opcoes');
    var elFb = document.getElementById('g11-feedback');
    if (elEnunc) elEnunc.innerHTML = item.q;
    if (elFb) { elFb.innerHTML = ''; elFb.className = 'jogo-feedback'; }

    var pares = embaralhar(item.opts.map(function (txt, i) { return { txt: txt, certa: i === item.ok }; }));
    if (elOpts) {
      elOpts.innerHTML = '';
      pares.forEach(function (par) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jogo-opt-btn';
        btn.innerHTML = par.txt;
        btn.addEventListener('click', function () { responder(par.certa, btn, pares, item); });
        elOpts.appendChild(btn);
      });
    }

    atualizarHUD();
    pararTimer();
    estado.timerId = setInterval(function () {
      if (!estado.rodando || estado.bloqueado) return;
      estado.tempoRest--;
      atualizarHUD();
      if (estado.tempoRest <= 0) responder(false, null, pares, item, true);
    }, 1000);
  }

  function responder(acertou, btnClicado, pares, item, esgotou) {
    if (estado.bloqueado || !estado.rodando) return;
    estado.bloqueado = true;
    pararTimer();

    var btns = document.querySelectorAll('#g11-opcoes .jogo-opt-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (pares[i] && pares[i].certa) btns[i].classList.add('certa');
    }

    var elFb = document.getElementById('g11-feedback');
    if (acertou) {
      estado.acertos++;
      estado.streak++;
      estado.pontos += 100 + estado.streak * 20 + estado.tempoRest * 4;
      estado.dadoAnim = 20;
      var avanco = 2;
      estado.dadoFinal = avanco;
      estado.casaAtual = Math.min(CASAS.length - 1, estado.casaAtual + avanco);
      tocarSom('ok');
      if (elFb) { elFb.className = 'jogo-feedback ok'; elFb.innerHTML = '<strong>Dado rolado! Avançou no tabuleiro!</strong> ' + item.exp; }
    } else {
      if (btnClicado) btnClicado.classList.add('errada');
      estado.streak = 0;
      estado.vidas = Math.max(0, estado.vidas - 1);
      tocarSom('erro');
      if (elFb) { elFb.className = 'jogo-feedback erro'; elFb.innerHTML = '<strong>' + (esgotou ? 'Tempo esgotado!' : 'Peão parou nesta casa!') + '</strong> ' + item.exp; }
    }

    atualizarHUD();
    estado.proxTimeoutId = setTimeout(function () { estado.proxTimeoutId = null; estado.idx++; mostrarQuestao(); }, 1450);
  }

  function renderizarTop5() {
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('g11-top5', ID_JOGO, { titulo: 'Tabuleiro com Dados (Grupo 11)', tema: 'escuro' });
    }
  }

  function encerrarPartida() {
    estado.rodando = false;
    pararTimer();
    atualizarHUD();
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, { pontos: estado.pontos, acertos: estado.acertos, total: TOTAL_JOGADAS });
    }
    var statusLim = window.CMAT_PERFIL ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO) : { bloqueado: false };
    renderizarTop5();

    var ov = document.getElementById('g11-overlay');
    var card = document.getElementById('g11-overlay-card');
    if (card) {
      var tituloFim = estado.vidas <= 0 ? 'Fim da Trilha!' : 'Tabuleiro Concluído!';
      var htmlAcoes = statusLim.bloqueado
        ? '<p style="color:#fde047; font-weight:700; margin-top:0.65rem;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
          '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-21.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>'
        : '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<button type="button" id="btn-nova-rodada-g11" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.45rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-21.html" class="btn-arena escuro" style="width:auto; padding:0.78rem 1.15rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
          '</div>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Resultado da Rodada</span>' +
        '<h2>' + tituloFim + '</h2>' +
        '<p style="font-size:1.02rem;"><strong>' + estado.pontos + ' pts</strong> • ' + estado.acertos + '/' + TOTAL_JOGADAS + ' jogadas corretas</p>' +
        htmlAcoes;
      var btnNova = document.getElementById('btn-nova-rodada-g11');
      if (btnNova) btnNova.addEventListener('click', iniciarPartida);
    }
    if (ov) { ov.classList.remove('oculto'); ov.style.display = 'flex'; }
  }

  function iniciarPartida() {
    if (window.CMAT_PERFIL) {
      var st = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      if (st && st.bloqueado) {
        var card = document.getElementById('g11-overlay-card');
        if (card) {
          card.innerHTML =
            '<span class="fase-tag ouro">Pausa de Navegação</span><h2>Hora de explorar o site!</h2>' +
            '<p style="color:#fde047; font-weight:700;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
            '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-21.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>';
        }
        return;
      }
    }
    pararTimer();
    tocarSom('ok');
    estado.rodando = true; estado.bloqueado = false;
    estado.fila = montarFila(); estado.idx = 0; estado.casaAtual = 0;
    estado.pontos = 0; estado.acertos = 0; estado.streak = 0; estado.vidas = VIDAS_MAX;
    var ov = document.getElementById('g11-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    mostrarQuestao();
  }

  function inicializar() {
    var btnIniciar = document.getElementById('btn-iniciar-g11');
    if (btnIniciar) btnIniciar.addEventListener('click', iniciarPartida);
    var btnSom = document.getElementById('btn-som-g11');
    if (btnSom) btnSom.addEventListener('click', function () {
      estado.som = !estado.som;
      btnSom.textContent = estado.som ? '🔊 Som: Ligado' : '🔇 Som: Mudo';
    });
    var btnsVel = document.querySelectorAll('.jogo-vel-btn');
    for (var i = 0; i < btnsVel.length; i++) {
      (function (b) {
        b.addEventListener('click', function () {
          estado.velocidade = b.getAttribute('data-vel') || 'normal';
          for (var j = 0; j < btnsVel.length; j++) btnsVel[j].classList.remove('ativo');
          b.classList.add('ativo');
        });
      })(btnsVel[i]);
    }
    renderizarTop5();
    desenharPalco();
    if (window.requestAnimationFrame) loopAnim();
    document.addEventListener('cmat:perfil-atualizado', renderizarTop5);
  }

  document.addEventListener('DOMContentLoaded', inicializar);
  window.CMAT_JOGO_G11 = { iniciar: iniciarPartida, banco: BANCO };
})();
