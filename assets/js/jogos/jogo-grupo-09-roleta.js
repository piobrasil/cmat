/* =========================================================================
   CMAT — Jogo do Grupo 9: Roleta da Circunferência (2D)
   Livro 7 • Capítulo 17 (Polígonos Inscritos, Círculo, Ângulos e Cordas)
   Banco com 36 questões (12/12/12) • Rodadas 3-3-2 (8 giros)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-09';
  var TOTAL_GIROS = 8;
  var VIDAS_MAX = 3;

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }

  var BANCO = {
    nivel1: [
      { q: 'Em uma circunferência de raio <strong>R = 9 cm</strong>, quanto mede o lado do <strong>hexágono regular inscrito</strong>?', opts: ['9 cm', '18 cm', '9' + r('2') + ' cm', '9' + r('3') + ' cm'], ok: 0, exp: 'ℓ₆ = R = 9 cm.', setor: 0 },
      { q: 'Qual é o <strong>comprimento</strong> de uma circunferência de raio <strong>r = 7 cm</strong>?', opts: ['14π cm', '49π cm', '7π cm', '28π cm'], ok: 0, exp: 'C = 2πr = 14π cm.', setor: 1 },
      { q: 'Qual é a <strong>área</strong> de um círculo de raio <strong>r = 5 cm</strong>?', opts: ['25π cm<sup>2</sup>', '10π cm<sup>2</sup>', '50π cm<sup>2</sup>', '5π cm<sup>2</sup>'], ok: 0, exp: 'A = πr<sup>2</sup> = 25π cm<sup>2</sup>.', setor: 2 },
      { q: 'Se um arco mede <strong>120°</strong>, quanto mede o <strong>ângulo inscrito</strong> correspondente?', opts: ['60°', '120°', '240°', '30°'], ok: 0, exp: 'Ângulo inscrito = 120° / 2 = 60°.', setor: 3 },
      { q: 'Todo ângulo inscrito em uma <strong>semicircunferência</strong> mede:', opts: ['90°', '180°', '60°', '45°'], ok: 0, exp: 'Metade de 180° = 90°.', setor: 4 },
      { q: 'Duas cordas se cruzam em P com <strong>PA = 3</strong>, <strong>PB = 8</strong> e <strong>PC = 4</strong>. Quanto mede <strong>PD</strong>?', opts: ['6', '9', '12', '5'], ok: 0, exp: '3 · 8 = 4 · PD ⇒ PD = 6.', setor: 5 },
      { q: 'Qual é o <strong>lado</strong> do quadrado inscrito em uma circunferência de raio <strong>R = 6 cm</strong>?', opts: ['6' + r('2') + ' cm', '6 cm', '12 cm', '6' + r('3') + ' cm'], ok: 0, exp: 'ℓ₄ = R' + r('2') + ' = 6' + r('2') + ' cm.', setor: 6 },
      { q: 'Qual é o <strong>apótema</strong> do triângulo equilátero inscrito em circunferência de raio <strong>R = 14 cm</strong>?', opts: ['7 cm', '7' + r('3') + ' cm', '14 cm', '28 cm'], ok: 0, exp: 'a₃ = R/2 = 7 cm.', setor: 7 },
      { q: 'Uma tangente PT mede <strong>10</strong> e a parte externa da secante mede <strong>5</strong>. Quanto mede o total <strong>PB</strong>?', opts: ['20', '15', '25', '10'], ok: 0, exp: '10<sup>2</sup> = 5 · PB ⇒ PB = 20.', setor: 5 },
      { q: 'Um ângulo inscrito mede <strong>42°</strong>. Quanto mede o <strong>ângulo central</strong> do mesmo arco?', opts: ['84°', '42°', '21°', '138°'], ok: 0, exp: 'Central = 2 · 42° = 84°.', setor: 3 },
      { q: 'Qual é o <strong>ângulo central</strong> de um <strong>pentágono regular</strong> inscrito?', opts: ['72°', '60°', '90°', '108°'], ok: 0, exp: '360° / 5 = 72°.', setor: 0 },
      { q: 'Um raio forma sempre que ângulo com a <strong>reta tangente</strong> no ponto de tangência?', opts: ['90°', '60°', '45°', '180°'], ok: 0, exp: 'A tangente é perpendicular ao raio no ponto de contato (90°).', setor: 4 }
    ],
    nivel2: [
      { q: 'Qual é a <strong>área</strong> de um setor circular de raio <strong>6 cm</strong> e ângulo central <strong>90°</strong>?', opts: ['9π cm<sup>2</sup>', '36π cm<sup>2</sup>', '18π cm<sup>2</sup>', '6π cm<sup>2</sup>'], ok: 0, exp: '(1/4) · 36π = 9π cm<sup>2</sup>.', setor: 2 },
      { q: 'Qual é a <strong>área da coroa circular</strong> de raios <strong>R = 7 cm</strong> e <strong>r = 5 cm</strong>?', opts: ['24π cm<sup>2</sup>', '4π cm<sup>2</sup>', '12π cm<sup>2</sup>', '74π cm<sup>2</sup>'], ok: 0, exp: 'π(49 − 25) = 24π cm<sup>2</sup>.', setor: 1 },
      { q: 'Duas cordas se cruzam no interior formando arcos de <strong>60°</strong> e <strong>100°</strong>. Quanto mede o ângulo <strong>excêntrico interior</strong>?', opts: ['80°', '20°', '160°', '40°'], ok: 0, exp: '(60° + 100°)/2 = 80°.', setor: 3 },
      { q: 'Duas secantes partem de P determinando arcos de <strong>130°</strong> e <strong>50°</strong>. Quanto mede o ângulo em <strong>P</strong>?', opts: ['40°', '90°', '80°', '65°'], ok: 0, exp: '(130° − 50°)/2 = 40°.', setor: 4 },
      { q: 'Em um quadrilátero inscrito ABCD, <strong>Â = 82°</strong>. Quanto mede o ângulo oposto <strong>Ĉ</strong>?', opts: ['98°', '82°', '164°', '8°'], ok: 0, exp: '180° − 82° = 98°.', setor: 6 },
      { q: 'Uma secante tem parte externa <strong>PA = 3</strong> e corda interna <strong>AB = 9</strong>. Quanto mede a <strong>tangente PT</strong>?', opts: ['6', '3' + r('3'), '12', '9'], ok: 0, exp: 'PB = 12 ⇒ PT<sup>2</sup> = 3 · 12 = 36 ⇒ PT = 6.', setor: 5 },
      { q: 'Qual é o <strong>apótema</strong> de um hexágono regular inscrito de raio <strong>R = 12 cm</strong>?', opts: ['6' + r('3') + ' cm', '6 cm', '6' + r('2') + ' cm', '12' + r('3') + ' cm'], ok: 0, exp: 'a₆ = R' + r('3') + '/2 = 6' + r('3') + ' cm.', setor: 0 },
      { q: 'Qual é o <strong>comprimento de um arco</strong> de <strong>60°</strong> em circunferência de raio <strong>12 cm</strong>?', opts: ['4π cm', '24π cm', '6π cm', '2π cm'], ok: 0, exp: '(1/6) · 24π = 4π cm.', setor: 1 },
      { q: 'Um círculo tem área <strong>64π cm<sup>2</sup></strong>. Qual é o seu <strong>comprimento</strong>?', opts: ['16π cm', '8π cm', '32π cm', '64π cm'], ok: 0, exp: 'r = 8 cm ⇒ C = 16π cm.', setor: 2 },
      { q: 'Um ponto exterior P dista <strong>10 cm</strong> do centro de uma circunferência de raio <strong>8 cm</strong>. Quanto mede a tangente <strong>PT</strong>?', opts: ['6 cm', '2 cm', '12 cm', '8 cm'], ok: 0, exp: 'PT = ' + r('100 − 64') + ' = 6 cm.', setor: 5 },
      { q: 'Qual é o <strong>lado</strong> de um triângulo equilátero inscrito em circunferência de diâmetro <strong>16 cm</strong>?', opts: ['8' + r('3') + ' cm', '16' + r('3') + ' cm', '8' + r('2') + ' cm', '8 cm'], ok: 0, exp: 'R = 8 cm ⇒ ℓ₃ = 8' + r('3') + ' cm.', setor: 7 },
      { q: 'Um quadrado inscrito tem área <strong>50 cm<sup>2</sup></strong>. Qual é o <strong>raio R</strong> da circunferência?', opts: ['5 cm', '5' + r('2') + ' cm', '10 cm', '25 cm'], ok: 0, exp: '2R<sup>2</sup> = 50 ⇒ R<sup>2</sup> = 25 ⇒ R = 5 cm.', setor: 6 }
    ],
    nivel3: [
      { q: 'Um setor circular tem arco <strong>ℓ = 6π cm</strong> e raio <strong>r = 5 cm</strong>. Qual é a sua <strong>área</strong>?', opts: ['15π cm<sup>2</sup>', '30π cm<sup>2</sup>', '25π cm<sup>2</sup>', '11π cm<sup>2</sup>'], ok: 0, exp: 'A = (ℓ · r)/2 = (6π · 5)/2 = 15π cm<sup>2</sup>.', setor: 2 },
      { q: 'Na mesma circunferência, qual é a razão entre a <strong>área do quadrado circunscrito</strong> e a do <strong>quadrado inscrito</strong>?', opts: ['2', r('2'), '4', '1,5'], ok: 0, exp: '(2R)<sup>2</sup> / (R' + r('2') + ')<sup>2</sup> = 4R<sup>2</sup> / (2R<sup>2</sup>) = 2.', setor: 6 },
      { q: 'Um arco circular tem vão (corda) de <strong>12 m</strong> e flecha de <strong>2 m</strong>. Qual é o <strong>raio R</strong> do arco?', opts: ['10 m', '8 m', '12 m', '6 m'], ok: 0, exp: '6·6 = 2(2R − 2) ⇒ 36 = 4R − 4 ⇒ R = 10 m.', setor: 5 },
      { q: 'Um ângulo inscrito e o ângulo central do mesmo arco somam <strong>150°</strong>. Quanto mede o <strong>ângulo central</strong>?', opts: ['100°', '50°', '75°', '120°'], ok: 0, exp: 'α + 2α = 150° ⇒ α = 50° ⇒ central = 100°.', setor: 3 },
      { q: 'Qual é a área de um <strong>segmento circular de 90°</strong> em círculo de raio <strong>6 cm</strong>?', opts: ['9π − 18 cm<sup>2</sup>', '9π − 36 cm<sup>2</sup>', '36π − 18 cm<sup>2</sup>', '18π − 18 cm<sup>2</sup>'], ok: 0, exp: 'Setor = 9π; triângulo = (6·6)/2 = 18 ⇒ 9π − 18 cm<sup>2</sup>.', setor: 2 },
      { q: 'Uma tangente mede <strong>PT = 8</strong> e a parte externa de uma secante mede <strong>PA = 4</strong>. Quanto mede a <strong>corda interna AB</strong>?', opts: ['12', '16', '8', '10'], ok: 0, exp: 'PB = 64/4 = 16 ⇒ AB = 16 − 4 = 12.', setor: 5 },
      { q: 'Qual é a <strong>área</strong> de um hexágono regular inscrito em circunferência de raio <strong>R = 6 cm</strong>?', opts: ['54' + r('3') + ' cm<sup>2</sup>', '36' + r('3') + ' cm<sup>2</sup>', '27' + r('3') + ' cm<sup>2</sup>', '108' + r('3') + ' cm<sup>2</sup>'], ok: 0, exp: '6 · (36' + r('3') + '/4) = 54' + r('3') + ' cm<sup>2</sup>.', setor: 0 },
      { q: 'Um quadrado de lado <strong>10 cm</strong> tem um círculo inscrito. Qual é a área <strong>fora do círculo e dentro do quadrado</strong>?', opts: ['100 − 25π cm<sup>2</sup>', '100 − 100π cm<sup>2</sup>', '100 − 50π cm<sup>2</sup>', '25 − 25π cm<sup>2</sup>'], ok: 0, exp: 'A_quad = 100; r = 5 ⇒ A_circ = 25π ⇒ 100 − 25π.', setor: 1 },
      { q: 'Em um quadrilátero inscrito ABCD, <strong>Â = 2x + 15°</strong> e <strong>Ĉ = 3x + 15°</strong>. Quanto mede <strong>Ĉ</strong>?', opts: ['105°', '75°', '30°', '90°'], ok: 0, exp: '5x + 30° = 180° ⇒ x = 30° ⇒ Ĉ = 105°.', setor: 4 },
      { q: 'Um setor circular de raio <strong>12 cm</strong> tem área <strong>24π cm<sup>2</sup></strong>. Qual é o seu <strong>ângulo central</strong>?', opts: ['60°', '90°', '45°', '120°'], ok: 0, exp: 'Círculo = 144π; 24π/144π = 1/6 ⇒ 360°/6 = 60°.', setor: 1 },
      { q: 'Um ponto P está no interior de uma circunferência de raio <strong>R = 10</strong>, a distância <strong>d = 8</strong> do centro. Qual é o produto <strong>PA · PB</strong> de qualquer corda por P?', opts: ['36', '64', '100', '18'], ok: 0, exp: '(R − d)(R + d) = R<sup>2</sup> − d<sup>2</sup> = 100 − 64 = 36.', setor: 5 },
      { q: 'Os vértices A, B, C dividem a circunferência em arcos proporcionais a <strong>1, 2 e 3</strong>. O triângulo ABC é:', opts: ['Retângulo (maior ângulo = 90°)', 'Equilátero', 'Obtusângulo', 'Isósceles'], ok: 0, exp: 'Arcos 60°, 120° e 180° ⇒ ângulos inscritos 30°, 60° e 90°.', setor: 7 }
    ]
  };

  var SETORES = [
    { nome: 'Polígonos', cor: '#0284c7' },
    { nome: 'Arcos', cor: '#0d9488' },
    { nome: 'Setores', cor: '#2563eb' },
    { nome: 'Inscritos', cor: '#7c3aed' },
    { nome: 'Tangentes', cor: '#d97706' },
    { nome: 'Cordas', cor: '#e11d48' },
    { nome: 'Quadrados', cor: '#059669' },
    { nome: 'Apótemas', cor: '#4f46e5' }
  ];

  var VEL_TEMPO = { calmo: 36, normal: 25, turbo: 16 };
  var estado = {
    rodando: false, bloqueado: false, velocidade: 'normal', som: true,
    fila: [], idx: 0, pontos: 0, acertos: 0, streak: 0, vidas: VIDAS_MAX,
    tempoRest: 25, timerId: null, proxTimeoutId: null, rafId: null,
    anguloAtual: 0, anguloAlvo: 0, setorAtivo: 0, flashCor: null, flashTimer: 0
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
      osc.frequency.setValueAtTime(tipo === 'erro' ? 210 : (tipo === 'giro' ? 380 : 560), t);
      osc.frequency.exponentialRampToValueAtTime(tipo === 'erro' ? 110 : (tipo === 'giro' ? 620 : 900), t + 0.16);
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

  function desenharPalco() {
    var cv = document.getElementById('canvas-g9');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;

    var grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Animação suave da roleta
    estado.anguloAtual += (estado.anguloAlvo - estado.anguloAtual) * 0.09;
    if (estado.flashTimer > 0) estado.flashTimer--;

    var cx = W / 2, cy = H / 2 + 6, R = 152;
    var passo = (Math.PI * 2) / SETORES.length;

    // Aro externo brilhante
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R + 12, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = estado.flashTimer > 0 ? estado.flashCor : '#38bdf8';
    ctx.stroke();

    // Setores da roleta
    ctx.translate(cx, cy);
    ctx.rotate(estado.anguloAtual);
    for (var i = 0; i < SETORES.length; i++) {
      var a0 = i * passo;
      var a1 = a0 + passo;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R, a0, a1);
      ctx.closePath();
      ctx.fillStyle = SETORES[i].cor;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
      ctx.stroke();

      // Rótulo do setor
      ctx.save();
      ctx.rotate(a0 + passo / 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(SETORES[i].nome, R - 18, 5);
      ctx.restore();
    }
    ctx.restore();

    // Centro com avatar do jogador
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fde047';
    ctx.stroke();

    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.desenharAvatarCanvas === 'function') {
      var pf = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, cx, cy, 26, pf.skin, pf.cor);
    }

    // Ponteiro fixo no topo (12h)
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(cx, cy - R + 6);
    ctx.lineTo(cx - 14, cy - R - 20);
    ctx.lineTo(cx + 14, cy - R - 20);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Painel lateral esquerdo — Tema sorteado
    var sAtual = SETORES[estado.setorAtivo] || SETORES[0];
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(28, 34, 210, 82);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 34, 210, 82);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('SETOR ATIVO', 44, 58);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 19px -apple-system, sans-serif';
    ctx.fillText(sAtual.nome, 44, 88);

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
    if (elRod) elRod.textContent = Math.min(estado.idx + 1, TOTAL_GIROS) + ' / ' + TOTAL_GIROS;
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
    if (estado.idx >= TOTAL_GIROS || estado.vidas <= 0) {
      encerrarPartida();
      return;
    }
    estado.bloqueado = false;
    estado.tempoRest = VEL_TEMPO[estado.velocidade] || 25;

    var item = estado.fila[estado.idx];
    estado.setorAtivo = item.setor || 0;
    // Girar roleta 2 voltas + alinhar setor sob o ponteiro superior (-PI/2)
    var passo = (Math.PI * 2) / SETORES.length;
    var centroSetor = estado.setorAtivo * passo + passo / 2;
    estado.anguloAlvo = Math.ceil(estado.anguloAtual / (Math.PI * 2)) * (Math.PI * 2) + (Math.PI * 4) - Math.PI / 2 - centroSetor;
    tocarSom('giro');

    var elEnunc = document.getElementById('g9-enunciado');
    var elOpts = document.getElementById('g9-opcoes');
    var elFb = document.getElementById('g9-feedback');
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

    var btns = document.querySelectorAll('#g9-opcoes .jogo-opt-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (pares[i] && pares[i].certa) btns[i].classList.add('certa');
    }

    estado.flashCor = acertou ? '#34d399' : '#fb7185';
    estado.flashTimer = 45;
    var elFb = document.getElementById('g9-feedback');

    if (acertou) {
      estado.acertos++;
      estado.streak++;
      estado.pontos += 100 + estado.streak * 20 + estado.tempoRest * 4;
      tocarSom('ok');
      if (elFb) { elFb.className = 'jogo-feedback ok'; elFb.innerHTML = '<strong>Setor conquistado!</strong> ' + item.exp; }
    } else {
      if (btnClicado) btnClicado.classList.add('errada');
      estado.streak = 0;
      estado.vidas = Math.max(0, estado.vidas - 1);
      tocarSom('erro');
      if (elFb) {
        elFb.className = 'jogo-feedback erro';
        elFb.innerHTML = '<strong>' + (esgotou ? 'Tempo esgotado!' : 'Quase lá!') + '</strong> ' + item.exp;
      }
    }

    atualizarHUD();
    estado.proxTimeoutId = setTimeout(function () { estado.proxTimeoutId = null; estado.idx++; mostrarQuestao(); }, 1450);
  }

  function renderizarTop5() {
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('g9-top5', ID_JOGO, { titulo: 'Roleta da Circunferência (Grupo 9)', tema: 'escuro' });
    }
  }

  function encerrarPartida() {
    estado.rodando = false;
    pararTimer();
    atualizarHUD();

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, { pontos: estado.pontos, acertos: estado.acertos, total: TOTAL_GIROS });
    }
    var statusLim = window.CMAT_PERFIL ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO) : { bloqueado: false };
    renderizarTop5();

    var ov = document.getElementById('g9-overlay');
    var card = document.getElementById('g9-overlay-card');
    if (card) {
      var tituloFim = estado.vidas <= 0 ? 'Chances Esgotadas!' : 'Roleta Concluída!';
      var htmlAcoes = statusLim.bloqueado
        ? '<p style="color:#fde047; font-weight:700; margin-top:0.65rem;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
          '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-17.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>'
        : '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<button type="button" id="btn-nova-rodada-g9" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.45rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-17.html" class="btn-arena escuro" style="width:auto; padding:0.78rem 1.15rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
          '</div>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Resultado da Rodada</span>' +
        '<h2>' + tituloFim + '</h2>' +
        '<p style="font-size:1.02rem;"><strong>' + estado.pontos + ' pts</strong> • ' + estado.acertos + '/' + TOTAL_GIROS + ' setores conquistados</p>' +
        htmlAcoes;
      var btnNova = document.getElementById('btn-nova-rodada-g9');
      if (btnNova) btnNova.addEventListener('click', iniciarPartida);
    }
    if (ov) { ov.classList.remove('oculto'); ov.style.display = 'flex'; }
  }

  function iniciarPartida() {
    if (window.CMAT_PERFIL) {
      var st = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      if (st && st.bloqueado) {
        var card = document.getElementById('g9-overlay-card');
        if (card) {
          card.innerHTML =
            '<span class="fase-tag ouro">Pausa de Navegação</span><h2>Hora de explorar o site!</h2>' +
            '<p style="color:#fde047; font-weight:700;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
            '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-17.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>';
        }
        return;
      }
    }
    pararTimer();
    estado.rodando = true; estado.bloqueado = false;
    estado.fila = montarFila(); estado.idx = 0;
    estado.pontos = 0; estado.acertos = 0; estado.streak = 0; estado.vidas = VIDAS_MAX;
    var ov = document.getElementById('g9-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    mostrarQuestao();
  }

  function inicializar() {
    var btnIniciar = document.getElementById('btn-iniciar-g9');
    if (btnIniciar) btnIniciar.addEventListener('click', iniciarPartida);
    var btnSom = document.getElementById('btn-som-g9');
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
  window.CMAT_JOGO_G9 = { iniciar: iniciarPartida, banco: BANCO };
})();
