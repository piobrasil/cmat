/* =========================================================================
   CMAT — Jogo do Grupo 12: Construtor 3D Isométrico
   Livro 9 • Capítulos 22 e 23 (Áreas, Volumes e Projeções Ortogonais)
   Banco com 36 questões (12/12/12) • Rodadas 3-3-2 (8 blocos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-12';
  var TOTAL_BLOCOS = 8;
  var VIDAS_MAX = 3;

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }

  var BANCO = {
    nivel1: [
      { q: 'Qual é a área de um <strong>retângulo</strong> de base <strong>9 cm</strong> e altura <strong>4 cm</strong>?', opts: ['36 cm<sup>2</sup>', '26 cm<sup>2</sup>', '18 cm<sup>2</sup>', '13 cm<sup>2</sup>'], ok: 0, exp: '9 × 4 = 36 cm<sup>2</sup>.' },
      { q: 'Qual é a área de um <strong>triângulo</strong> de base <strong>12 cm</strong> e altura <strong>5 cm</strong>?', opts: ['30 cm<sup>2</sup>', '60 cm<sup>2</sup>', '17 cm<sup>2</sup>', '24 cm<sup>2</sup>'], ok: 0, exp: '(12 × 5) / 2 = 30 cm<sup>2</sup>.' },
      { q: 'Qual é a área de um <strong>losango</strong> de diagonais <strong>8 cm</strong> e <strong>6 cm</strong>?', opts: ['24 cm<sup>2</sup>', '48 cm<sup>2</sup>', '14 cm<sup>2</sup>', '12 cm<sup>2</sup>'], ok: 0, exp: '(8 × 6) / 2 = 24 cm<sup>2</sup>.' },
      { q: 'Qual é a área de um <strong>trapézio</strong> de bases <strong>12 cm</strong> e <strong>8 cm</strong> e altura <strong>5 cm</strong>?', opts: ['50 cm<sup>2</sup>', '100 cm<sup>2</sup>', '40 cm<sup>2</sup>', '60 cm<sup>2</sup>'], ok: 0, exp: '((12 + 8) × 5) / 2 = 50 cm<sup>2</sup>.' },
      { q: 'Qual é a área de um <strong>círculo</strong> de raio <strong>7 cm</strong>?', opts: ['49π cm<sup>2</sup>', '14π cm<sup>2</sup>', '28π cm<sup>2</sup>', '98π cm<sup>2</sup>'], ok: 0, exp: 'π · 7<sup>2</sup> = 49π cm<sup>2</sup>.' },
      { q: 'Qual é o <strong>volume</strong> de um <strong>cubo</strong> de aresta <strong>5 cm</strong>?', opts: ['125 cm<sup>3</sup>', '25 cm<sup>3</sup>', '150 cm<sup>3</sup>', '75 cm<sup>3</sup>'], ok: 0, exp: '5<sup>3</sup> = 125 cm<sup>3</sup>.' },
      { q: 'Qual é o <strong>volume</strong> de um paralelepípedo de <strong>6 cm × 4 cm × 3 cm</strong>?', opts: ['72 cm<sup>3</sup>', '36 cm<sup>3</sup>', '108 cm<sup>3</sup>', '13 cm<sup>3</sup>'], ok: 0, exp: '6 × 4 × 3 = 72 cm<sup>3</sup>.' },
      { q: 'Quantos <strong>litros</strong> correspondem exatamente a <strong>1 m<sup>3</sup></strong>?', opts: ['1.000 L', '100 L', '10 L', '10.000 L'], ok: 0, exp: '1 m<sup>3</sup> = 1.000 dm<sup>3</sup> = 1.000 L.' },
      { q: 'Calcule o volume de um <strong>cilindro</strong> de raio <strong>4 cm</strong> e altura <strong>5 cm</strong>:', opts: ['80π cm<sup>3</sup>', '20π cm<sup>3</sup>', '40π cm<sup>3</sup>', '160π cm<sup>3</sup>'], ok: 0, exp: 'π · 16 · 5 = 80π cm<sup>3</sup>.' },
      { q: 'Qual é a <strong>vista superior</strong> de um <strong>cilindro reto</strong> em pé?', opts: ['Um círculo', 'Um retângulo', 'Um triângulo', 'Um quadrado'], ok: 0, exp: 'Olhando de cima vê-se a base circular.' },
      { q: 'Qual é a <strong>vista frontal</strong> de um <strong>cone reto</strong> apoiado sobre sua base?', opts: ['Um triângulo isósceles', 'Um círculo', 'Um retângulo', 'Um quadrado'], ok: 0, exp: 'A projeção frontal do cone reto é um triângulo.' },
      { q: 'Um polígono regular tem <strong>perímetro 30 cm</strong> e <strong>apótema 4 cm</strong>. Qual é a sua <strong>área</strong>?', opts: ['60 cm<sup>2</sup>', '120 cm<sup>2</sup>', '34 cm<sup>2</sup>', '30 cm<sup>2</sup>'], ok: 0, exp: 'p · a = 15 × 4 = 60 cm<sup>2</sup>.' }
    ],
    nivel2: [
      { q: 'Qual é a área de um <strong>triângulo equilátero</strong> de lado <strong>6 cm</strong>?', opts: ['9' + r('3') + ' cm<sup>2</sup>', '18' + r('3') + ' cm<sup>2</sup>', '36' + r('3') + ' cm<sup>2</sup>', '6' + r('3') + ' cm<sup>2</sup>'], ok: 0, exp: '(36' + r('3') + ')/4 = 9' + r('3') + ' cm<sup>2</sup>.' },
      { q: 'Qual é a área de um <strong>hexágono regular</strong> de lado <strong>4 cm</strong>?', opts: ['24' + r('3') + ' cm<sup>2</sup>', '16' + r('3') + ' cm<sup>2</sup>', '48' + r('3') + ' cm<sup>2</sup>', '12' + r('3') + ' cm<sup>2</sup>'], ok: 0, exp: '6 · 4' + r('3') + ' = 24' + r('3') + ' cm<sup>2</sup>.' },
      { q: 'Qual é a área de uma <strong>coroa circular</strong> de raios <strong>R = 7 cm</strong> e <strong>r = 5 cm</strong>?', opts: ['24π cm<sup>2</sup>', '4π cm<sup>2</sup>', '12π cm<sup>2</sup>', '74π cm<sup>2</sup>'], ok: 0, exp: 'π(49 − 25) = 24π cm<sup>2</sup>.' },
      { q: 'Um aquário mede <strong>50 cm × 40 cm × 30 cm</strong>. Quantos <strong>litros</strong> ele comporta?', opts: ['60 L', '6 L', '600 L', '120 L'], ok: 0, exp: '60.000 cm<sup>3</sup> = 60 L.' },
      { q: 'Um cubo tem <strong>área total de 54 cm<sup>2</sup></strong>. Qual é o seu <strong>volume</strong>?', opts: ['27 cm<sup>3</sup>', '54 cm<sup>3</sup>', '9 cm<sup>3</sup>', '81 cm<sup>3</sup>'], ok: 0, exp: '6a<sup>2</sup> = 54 ⇒ a = 3 ⇒ V = 27 cm<sup>3</sup>.' },
      { q: 'Um cilindro tem volume <strong>100π cm<sup>3</sup></strong> e altura <strong>4 cm</strong>. Qual é o seu <strong>raio</strong>?', opts: ['5 cm', '25 cm', '10 cm', '4 cm'], ok: 0, exp: 'r<sup>2</sup> · 4 = 100 ⇒ r = 5 cm.' },
      { q: 'Qual é a área de um triângulo com lados <strong>8 cm</strong> e <strong>10 cm</strong> formando ângulo de <strong>30°</strong>?', opts: ['20 cm<sup>2</sup>', '40 cm<sup>2</sup>', '80 cm<sup>2</sup>', '20' + r('3') + ' cm<sup>2</sup>'], ok: 0, exp: '(1/2)·8·10·(1/2) = 20 cm<sup>2</sup>.' },
      { q: 'Na <strong>projeção isométrica</strong>, os três eixos espaciais formam entre si ângulos de:', opts: ['120°', '90°', '60°', '45°'], ok: 0, exp: '360° / 3 = 120° entre cada par de eixos.' },
      { q: 'Se dobrarmos o <strong>raio</strong> de um cilindro (mantendo a altura), seu volume fica multiplicado por:', opts: ['4', '2', '8', '6'], ok: 0, exp: 'π(2r)<sup>2</sup>h = 4πr<sup>2</sup>h.' },
      { q: 'Se dobrarmos todas as arestas de um cubo, seu <strong>volume</strong> fica multiplicado por:', opts: ['8', '4', '2', '6'], ok: 0, exp: '(2a)<sup>3</sup> = 8a<sup>3</sup>.' },
      { q: 'Um prisma reto tem base triangular de catetos <strong>6 cm</strong> e <strong>8 cm</strong>, e altura <strong>5 cm</strong>. Qual é o volume?', opts: ['120 cm<sup>3</sup>', '240 cm<sup>3</sup>', '60 cm<sup>3</sup>', '140 cm<sup>3</sup>'], ok: 0, exp: 'A_b = 24 ⇒ 24 × 5 = 120 cm<sup>3</sup>.' },
      { q: 'Qual é a área de um <strong>setor circular de 120°</strong> e raio <strong>6 cm</strong>?', opts: ['12π cm<sup>2</sup>', '36π cm<sup>2</sup>', '6π cm<sup>2</sup>', '18π cm<sup>2</sup>'], ok: 0, exp: '(1/3) · 36π = 12π cm<sup>2</sup>.' }
    ],
    nivel3: [
      { q: 'Um tanque de base <strong>40 cm × 25 cm</strong> recebe uma pedra que faz a água subir <strong>4 cm</strong>. Qual o volume da pedra?', opts: ['4.000 cm<sup>3</sup> (4 L)', '1.000 cm<sup>3</sup>', '400 cm<sup>3</sup>', '2.000 cm<sup>3</sup>'], ok: 0, exp: '40 × 25 × 4 = 4.000 cm<sup>3</sup> = 4 L.' },
      { q: 'Um cilindro está <strong>inscrito</strong> em um cubo de aresta <strong>6 cm</strong>. Qual é o volume do cilindro?', opts: ['54π cm<sup>3</sup>', '216π cm<sup>3</sup>', '36π cm<sup>3</sup>', '108π cm<sup>3</sup>'], ok: 0, exp: 'r = 3, h = 6 ⇒ π · 9 · 6 = 54π cm<sup>3</sup>.' },
      { q: 'Um tubo cilíndrico oco tem raios <strong>5 cm</strong> e <strong>3 cm</strong> e comprimento <strong>10 cm</strong>. Qual o volume do material?', opts: ['160π cm<sup>3</sup>', '40π cm<sup>3</sup>', '250π cm<sup>3</sup>', '90π cm<sup>3</sup>'], ok: 0, exp: 'π(25 − 9) · 10 = 160π cm<sup>3</sup>.' },
      { q: 'Qual é a área de um <strong>segmento circular de 90°</strong> em círculo de raio <strong>6 cm</strong>?', opts: ['9π − 18 cm<sup>2</sup>', '9π − 36 cm<sup>2</sup>', '36π − 18 cm<sup>2</sup>', '18π − 18 cm<sup>2</sup>'], ok: 0, exp: 'Setor 9π menos triângulo 18 = 9π − 18 cm<sup>2</sup>.' },
      { q: 'Use Heron para a área do triângulo de lados <strong>13, 14 e 15</strong>:', opts: ['84', '91', '70', '105'], ok: 0, exp: 'p = 21 ⇒ ' + r('21·8·7·6') + ' = 84.' },
      { q: 'Um <strong>dodecágono regular</strong> (12 lados) inscrito em círculo de raio <strong>R = 4 cm</strong> tem área exata:', opts: ['48 cm<sup>2</sup>', '96 cm<sup>2</sup>', '24 cm<sup>2</sup>', '48' + r('3') + ' cm<sup>2</sup>'], ok: 0, exp: '12 × (1/2)·16·sen 30° = 48 cm<sup>2</sup>.' },
      { q: 'A projeção ortogonal de um segmento mede <strong>6 cm</strong> no chão e <strong>8 cm</strong> na parede perpendicular. Qual o comprimento real do segmento?', opts: ['10 cm', '14 cm', '7 cm', '12 cm'], ok: 0, exp: r('36 + 64') + ' = 10 cm.' },
      { q: 'Dois prismas semelhantes têm alturas na razão <strong>2 : 3</strong>. Se o menor tem volume <strong>16 cm<sup>3</sup></strong>, qual o volume do maior?', opts: ['54 cm<sup>3</sup>', '36 cm<sup>3</sup>', '24 cm<sup>3</sup>', '48 cm<sup>3</sup>'], ok: 0, exp: '16 × (3/2)<sup>3</sup> = 16 × 27/8 = 54 cm<sup>3</sup>.' },
      { q: 'Um retângulo tem base aumentada em <strong>20%</strong> e altura reduzida em <strong>10%</strong>. Sua área:', opts: ['Aumenta 8%', 'Aumenta 10%', 'Diminui 8%', 'Permanece igual'], ok: 0, exp: '1,20 × 0,90 = 1,08 ⇒ +8%.' },
      { q: 'Um recipiente cilíndrico de raio <strong>10 cm</strong> recebe um sólido de volume <strong>300π cm<sup>3</sup></strong>. Quanto o nível da água sobe?', opts: ['3 cm', '30 cm', '1,5 cm', '6 cm'], ok: 0, exp: '100π · Δh = 300π ⇒ Δh = 3 cm.' },
      { q: 'Um prisma hexagonal regular tem aresta da base <strong>4 cm</strong> e altura <strong>5 cm</strong>. Qual é o seu volume?', opts: ['120' + r('3') + ' cm<sup>3</sup>', '60' + r('3') + ' cm<sup>3</sup>', '240' + r('3') + ' cm<sup>3</sup>', '80' + r('3') + ' cm<sup>3</sup>'], ok: 0, exp: '24' + r('3') + ' × 5 = 120' + r('3') + ' cm<sup>3</sup>.' },
      { q: 'Uma espiral sobe ao redor de um <strong>cilindro vertical</strong>. Qual figura sua <strong>projeção ortogonal no chão</strong> desenha?', opts: ['Uma circunferência', 'Uma reta', 'Uma parábola', 'Um ponto'], ok: 0, exp: 'Todos os pontos mantêm distância constante R do eixo central.' }
    ]
  };

  // Coordenadas isométricas (gx, gy, gz) dos 8 blocos que formam a torre 3D
  var BLOCOS_TORRE = [
    { gx: 0, gy: 0, gz: 0, cor: ['#38bdf8', '#0284c7', '#0369a1'] },
    { gx: 1, gy: 0, gz: 0, cor: ['#34d399', '#059669', '#047857'] },
    { gx: 0, gy: 1, gz: 0, cor: ['#a78bfa', '#7c3aed', '#6d28d9'] },
    { gx: 1, gy: 1, gz: 0, cor: ['#38bdf8', '#0284c7', '#0369a1'] },
    { gx: 0, gy: 0, gz: 1, cor: ['#fbbf24', '#d97706', '#b45309'] },
    { gx: 1, gy: 0, gz: 1, cor: ['#34d399', '#059669', '#047857'] },
    { gx: 0, gy: 1, gz: 1, cor: ['#38bdf8', '#0284c7', '#0369a1'] },
    { gx: 0.5, gy: 0.5, gz: 2, cor: ['#fde047', '#f59e0b', '#d97706'] }
  ];

  var VEL_TEMPO = { calmo: 36, normal: 25, turbo: 16 };
  var estado = {
    rodando: false, bloqueado: false, velocidade: 'normal', som: true,
    fila: [], idx: 0, pontos: 0, acertos: 0, streak: 0, vidas: VIDAS_MAX,
    tempoRest: 25, timerId: null, proxTimeoutId: null, rafId: null,
    blocosConstruidos: 0, flutuar: 0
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
      osc.frequency.setValueAtTime(tipo === 'erro' ? 210 : 520, t);
      osc.frequency.exponentialRampToValueAtTime(tipo === 'erro' ? 110 : 900, t + 0.16);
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

  function isoProj(gx, gy, gz, ox, oy, tam) {
    var dx = (gx - gy) * tam * 0.866;
    var dy = (gx + gy) * tam * 0.5 - gz * tam * 0.92;
    return { x: ox + dx, y: oy + dy };
  }

  function desenharCuboIso(ctx, gx, gy, gz, ox, oy, tam, cores, alpha) {
    var p = isoProj(gx, gy, gz, ox, oy, tam);
    var w = tam * 0.866, h = tam * 0.5, z = tam * 0.92;
    ctx.save();
    ctx.globalAlpha = alpha;

    // Face superior
    ctx.fillStyle = cores[0];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - z);
    ctx.lineTo(p.x + w, p.y - z + h);
    ctx.lineTo(p.x, p.y - z + 2 * h);
    ctx.lineTo(p.x - w, p.y - z + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Face esquerda
    ctx.fillStyle = cores[1];
    ctx.beginPath();
    ctx.moveTo(p.x - w, p.y - z + h);
    ctx.lineTo(p.x, p.y - z + 2 * h);
    ctx.lineTo(p.x, p.y + 2 * h);
    ctx.lineTo(p.x - w, p.y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Face direita
    ctx.fillStyle = cores[2];
    ctx.beginPath();
    ctx.moveTo(p.x + w, p.y - z + h);
    ctx.lineTo(p.x, p.y - z + 2 * h);
    ctx.lineTo(p.x, p.y + 2 * h);
    ctx.lineTo(p.x + w, p.y + h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function desenharPalco() {
    var cv = document.getElementById('canvas-g12');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;

    var grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    var ox = W / 2, oy = 250, tam = 58;

    // Plataforma isométrica base
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 1.2;
    for (var i = -1; i <= 3; i++) {
      var a1 = isoProj(i, -1, 0, ox, oy + 52, tam);
      var a2 = isoProj(i, 3, 0, ox, oy + 52, tam);
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
      var b1 = isoProj(-1, i, 0, ox, oy + 52, tam);
      var b2 = isoProj(3, i, 0, ox, oy + 52, tam);
      ctx.beginPath(); ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
    }

    // Fantasma dos blocos ainda não construídos + blocos sólidos já erguidos
    for (var k = 0; k < BLOCOS_TORRE.length; k++) {
      var bl = BLOCOS_TORRE[k];
      if (k < estado.blocosConstruidos) {
        desenharCuboIso(ctx, bl.gx, bl.gy, bl.gz, ox, oy, tam, bl.cor, 1);
      } else {
        desenharCuboIso(ctx, bl.gx, bl.gy, bl.gz, ox, oy, tam, ['#334155', '#1e293b', '#0f172a'], 0.22);
      }
    }

    // Avatar flutuando no topo da torre
    estado.flutuar += 0.06;
    var topo = estado.blocosConstruidos > 0
      ? isoProj(BLOCOS_TORRE[estado.blocosConstruidos - 1].gx, BLOCOS_TORRE[estado.blocosConstruidos - 1].gy, BLOCOS_TORRE[estado.blocosConstruidos - 1].gz + 1, ox, oy, tam)
      : { x: ox, y: oy - 35 };
    var avY = topo.y - 10 + Math.sin(estado.flutuar) * 5;
    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.desenharAvatarCanvas === 'function') {
      var pf = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, topo.x, avY, 22, pf.skin, pf.cor);
    }

    // Painel de status à esquerda
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.fillRect(28, 30, 210, 86);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(28, 30, 210, 86);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('OBRA 3D ISOMÉTRICA', 44, 54);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px -apple-system, sans-serif';
    ctx.fillText(estado.blocosConstruidos + ' / ' + TOTAL_BLOCOS + ' blocos', 44, 86);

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
    if (elRod) elRod.textContent = Math.min(estado.idx + 1, TOTAL_BLOCOS) + ' / ' + TOTAL_BLOCOS;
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
    if (estado.idx >= TOTAL_BLOCOS || estado.vidas <= 0) { encerrarPartida(); return; }
    estado.bloqueado = false;
    estado.tempoRest = VEL_TEMPO[estado.velocidade] || 25;

    var item = estado.fila[estado.idx];
    var elEnunc = document.getElementById('g12-enunciado');
    var elOpts = document.getElementById('g12-opcoes');
    var elFb = document.getElementById('g12-feedback');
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

    var btns = document.querySelectorAll('#g12-opcoes .jogo-opt-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (pares[i] && pares[i].certa) btns[i].classList.add('certa');
    }

    var elFb = document.getElementById('g12-feedback');
    if (acertou) {
      estado.acertos++;
      estado.streak++;
      estado.blocosConstruidos = Math.min(TOTAL_BLOCOS, estado.blocosConstruidos + 1);
      estado.pontos += 100 + estado.streak * 20 + estado.tempoRest * 4;
      tocarSom('ok');
      if (elFb) { elFb.className = 'jogo-feedback ok'; elFb.innerHTML = '<strong>Bloco 3D encaixado!</strong> ' + item.exp; }
    } else {
      if (btnClicado) btnClicado.classList.add('errada');
      estado.streak = 0;
      estado.vidas = Math.max(0, estado.vidas - 1);
      tocarSom('erro');
      if (elFb) { elFb.className = 'jogo-feedback erro'; elFb.innerHTML = '<strong>' + (esgotou ? 'Tempo esgotado!' : 'Medida fora da planta!') + '</strong> ' + item.exp; }
    }

    atualizarHUD();
    estado.proxTimeoutId = setTimeout(function () { estado.proxTimeoutId = null; estado.idx++; mostrarQuestao(); }, 1450);
  }

  function renderizarTop5() {
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('g12-top5', ID_JOGO, { titulo: 'Construtor 3D Isométrico (Grupo 12)', tema: 'escuro' });
    }
  }

  function encerrarPartida() {
    estado.rodando = false;
    pararTimer();
    atualizarHUD();
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, { pontos: estado.pontos, acertos: estado.acertos, total: TOTAL_BLOCOS });
    }
    var statusLim = window.CMAT_PERFIL ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO) : { bloqueado: false };
    renderizarTop5();

    var ov = document.getElementById('g12-overlay');
    var card = document.getElementById('g12-overlay-card');
    if (card) {
      var tituloFim = estado.vidas <= 0 ? 'Estrutura Interrompida!' : 'Obra 3D Isométrica Concluída!';
      var htmlAcoes = statusLim.bloqueado
        ? '<p style="color:#fde047; font-weight:700; margin-top:0.65rem;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
          '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-23.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>'
        : '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<button type="button" id="btn-nova-rodada-g12" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.45rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-23.html" class="btn-arena escuro" style="width:auto; padding:0.78rem 1.15rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
          '</div>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Resultado da Rodada</span>' +
        '<h2>' + tituloFim + '</h2>' +
        '<p style="font-size:1.02rem;"><strong>' + estado.pontos + ' pts</strong> • ' + estado.acertos + '/' + TOTAL_BLOCOS + ' blocos 3D encaixados</p>' +
        htmlAcoes;
      var btnNova = document.getElementById('btn-nova-rodada-g12');
      if (btnNova) btnNova.addEventListener('click', iniciarPartida);
    }
    if (ov) { ov.classList.remove('oculto'); ov.style.display = 'flex'; }
  }

  function iniciarPartida() {
    if (window.CMAT_PERFIL) {
      var st = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      if (st && st.bloqueado) {
        var card = document.getElementById('g12-overlay-card');
        if (card) {
          card.innerHTML =
            '<span class="fase-tag ouro">Pausa de Navegação</span><h2>Hora de explorar o site!</h2>' +
            '<p style="color:#fde047; font-weight:700;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
            '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-23.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>';
        }
        return;
      }
    }
    pararTimer();
    tocarSom('ok');
    estado.rodando = true; estado.bloqueado = false;
    estado.fila = montarFila(); estado.idx = 0; estado.blocosConstruidos = 0;
    estado.pontos = 0; estado.acertos = 0; estado.streak = 0; estado.vidas = VIDAS_MAX;
    var ov = document.getElementById('g12-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    mostrarQuestao();
  }

  function inicializar() {
    var btnIniciar = document.getElementById('btn-iniciar-g12');
    if (btnIniciar) btnIniciar.addEventListener('click', iniciarPartida);
    var btnSom = document.getElementById('btn-som-g12');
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
  window.CMAT_JOGO_G12 = { iniciar: iniciarPartida, banco: BANCO };
})();
