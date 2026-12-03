/* =========================================================================
   CMAT — Jogo do Grupo 7: Lançamento Parabólico (2D)
   Livro 6 • Capítulos 13 e 14 (Funções do 1º e 2º Grau)
   Banco com 36 questões (12/12/12) • Rodadas 3-3-2 (8 lançamentos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-07';
  var TOTAL_LANCAMENTOS = 8;
  var VIDAS_MAX = 3;

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }

  var BANCO = {
    nivel1: [
      { q: 'Em qual quadrante está localizado o ponto <strong>P(−4; 5)</strong>?', opts: ['2º quadrante', '1º quadrante', '3º quadrante', '4º quadrante'], ok: 0, exp: 'Com x < 0 e y > 0, o ponto está no 2º quadrante.' },
      { q: 'Em qual ponto a reta <strong>y = 3x − 7</strong> corta o <strong>eixo y</strong>?', opts: ['(0; −7)', '(−7; 0)', '(0; 3)', '(3; −7)'], ok: 0, exp: 'O corte no eixo y é sempre (0; b) = (0; −7).' },
      { q: 'Qual é o <strong>zero (raiz)</strong> da função <strong>f(x) = 4x − 12</strong>?', opts: ['3', '−3', '12', '4'], ok: 0, exp: '4x − 12 = 0 ⇒ x = 3.' },
      { q: 'A função <strong>f(x) = −5x + 2</strong> é:', opts: ['Decrescente', 'Crescente', 'Constante', 'Quadrática'], ok: 0, exp: 'Coeficiente angular a = −5 < 0 ⇒ função decrescente.' },
      { q: 'Na parábola <strong>y = −2x<sup>2</sup> + 6x − 1</strong>, a concavidade é voltada para:', opts: ['Baixo (ponto de máximo)', 'Cima (ponto de mínimo)', 'A direita', 'A esquerda'], ok: 0, exp: 'Como a = −2 < 0, a concavidade é para baixo.' },
      { q: 'Quando <strong>Δ = 0</strong>, a parábola tem quantos pontos em comum com o <strong>eixo x</strong>?', opts: ['1 ponto (tangência)', '2 pontos distintos', 'Nenhum ponto', '3 pontos'], ok: 0, exp: 'Com Δ = 0, a raiz é dupla e a parábola tangencia o eixo x.' },
      { q: 'Quais são os zeros de <strong>f(x) = x<sup>2</sup> − 16</strong>?', opts: ['−4 e 4', '0 e 16', 'Apenas 4', '−16 e 16'], ok: 0, exp: 'x<sup>2</sup> = 16 ⇒ x = ±4.' },
      { q: 'Qual é o valor de <strong>f(3)</strong> para <strong>f(x) = 2x + 5</strong>?', opts: ['11', '10', '13', '8'], ok: 0, exp: 'f(3) = 2·3 + 5 = 11.' },
      { q: 'Em qual ponto a parábola <strong>y = x<sup>2</sup> − 3x + 8</strong> corta o <strong>eixo y</strong>?', opts: ['(0; 8)', '(8; 0)', '(0; −3)', '(0; 1)'], ok: 0, exp: 'Em x = 0, y = c = 8 ⇒ (0; 8).' },
      { q: 'Qual é o <strong>vértice</strong> da parábola <strong>y = x<sup>2</sup> − 5</strong>?', opts: ['(0; −5)', '(−5; 0)', '(0; 5)', '(5; 0)'], ok: 0, exp: 'xᵥ = 0 e yᵥ = −5 ⇒ V(0; −5).' },
      { q: 'Qual é a abscissa do vértice <strong>x<sub>v</sub></strong> de <strong>y = x<sup>2</sup> − 8x + 12</strong>?', opts: ['4', '−4', '8', '12'], ok: 0, exp: 'xᵥ = −(−8)/(2·1) = 4.' },
      { q: 'Quais são os zeros de <strong>f(x) = x<sup>2</sup> − 7x</strong>?', opts: ['0 e 7', '−7 e 7', '1 e 7', '0 e −7'], ok: 0, exp: 'x(x − 7) = 0 ⇒ x = 0 ou x = 7.' }
    ],
    nivel2: [
      { q: 'Qual é a lei da reta que passa por <strong>(0; 3)</strong> e <strong>(2; 11)</strong>?', opts: ['y = 4x + 3', 'y = 3x + 4', 'y = 8x + 3', 'y = 4x + 2'], ok: 0, exp: 'b = 3 e a = (11 − 3)/2 = 4 ⇒ y = 4x + 3.' },
      { q: 'Quais são os zeros de <strong>f(x) = x<sup>2</sup> − 6x + 8</strong>?', opts: ['2 e 4', '−2 e −4', '1 e 8', '−2 e 4'], ok: 0, exp: 'S = 6 e P = 8 ⇒ zeros 2 e 4.' },
      { q: 'Quais são as coordenadas do vértice de <strong>y = x<sup>2</sup> − 6x + 5</strong>?', opts: ['(3; −4)', '(3; 4)', '(−3; −4)', '(6; 5)'], ok: 0, exp: 'xᵥ = 3; yᵥ = 9 − 18 + 5 = −4 ⇒ V(3; −4).' },
      { q: 'Uma bola sobe com altura <strong>h(t) = −t<sup>2</sup> + 8t</strong> (m). Qual é a <strong>altura máxima</strong>?', opts: ['16 m', '4 m', '8 m', '32 m'], ok: 0, exp: 'tᵥ = 4 s; h(4) = −16 + 32 = 16 m.' },
      { q: 'Para quais valores de <strong>x</strong> temos <strong>f(x) = 3x − 9 &gt; 0</strong>?', opts: ['x &gt; 3', 'x &lt; 3', 'x &gt; −3', 'x &gt; 9'], ok: 0, exp: '3x > 9 ⇒ x > 3.' },
      { q: 'Qual é o ponto de intersecção das retas <strong>y = 2x + 1</strong> e <strong>y = x + 5</strong>?', opts: ['(4; 9)', '(5; 11)', '(3; 7)', '(4; 8)'], ok: 0, exp: '2x + 1 = x + 5 ⇒ x = 4; y = 9.' },
      { q: 'Com <strong>20 m</strong> de cerca para os 4 lados de um retângulo, qual é a <strong>área máxima</strong>?', opts: ['25 m<sup>2</sup>', '20 m<sup>2</sup>', '50 m<sup>2</sup>', '16 m<sup>2</sup>'], ok: 0, exp: 'Semiperímetro 10 ⇒ quadrado 5 × 5 ⇒ 25 m<sup>2</sup>.' },
      { q: 'Qual é o <strong>conjunto imagem</strong> de <strong>y = x<sup>2</sup> − 2x + 6</strong>?', opts: ['y ≥ 5', 'y ≤ 5', 'y ≥ 6', 'y ≥ 1'], ok: 0, exp: 'xᵥ = 1; yᵥ = 1 − 2 + 6 = 5; a > 0 ⇒ y ≥ 5.' },
      { q: 'Qual é o <strong>vértice</strong> da parábola <strong>y = −x<sup>2</sup> + 4x + 5</strong>?', opts: ['(2; 9)', '(2; 5)', '(−2; 9)', '(4; 5)'], ok: 0, exp: 'xᵥ = 2; yᵥ = −4 + 8 + 5 = 9 ⇒ V(2; 9).' },
      { q: 'Para qual valor de <strong>c</strong> a parábola <strong>y = x<sup>2</sup> − 10x + c</strong> tangencia o eixo x?', opts: ['25', '10', '50', '5'], ok: 0, exp: 'Δ = 100 − 4c = 0 ⇒ c = 25.' },
      { q: 'Um foguete segue <strong>h(t) = −5t<sup>2</sup> + 20t</strong>. Em qual instante ele retorna ao solo?', opts: ['4 s', '2 s', '5 s', '20 s'], ok: 0, exp: '−5t(t − 4) = 0 ⇒ t = 4 s.' },
      { q: 'Qual é o ponto médio entre <strong>A(−2; 3)</strong> e <strong>B(6; 9)</strong>?', opts: ['(2; 6)', '(4; 6)', '(2; 3)', '(4; 12)'], ok: 0, exp: 'M = ((−2 + 6)/2; (3 + 9)/2) = (2; 6).' }
    ],
    nivel3: [
      { q: 'Qual é o <strong>custo mínimo</strong> dado por <strong>C(x) = x<sup>2</sup> − 12x + 50</strong>?', opts: ['14', '6', '50', '36'], ok: 0, exp: 'xᵥ = 6; C(6) = 36 − 72 + 50 = 14.' },
      { q: 'Um projétil segue <strong>y = −0,5x<sup>2</sup> + 4x</strong> (em metros). Qual é o <strong>alcance horizontal</strong> e a <strong>altura máxima</strong>?', opts: ['Alcance 8 m e altura 8 m', 'Alcance 4 m e altura 8 m', 'Alcance 8 m e altura 4 m', 'Alcance 16 m e altura 8 m'], ok: 0, exp: 'Zeros em 0 e 8 (alcance 8 m); xᵥ = 4 ⇒ y(4) = −8 + 16 = 8 m.' },
      { q: 'Para quais valores de <strong>k</strong> a função <strong>f(x) = x<sup>2</sup> − 4x + k</strong> <strong>não corta</strong> o eixo x?', opts: ['k &gt; 4', 'k &lt; 4', 'k = 4', 'k &gt; 16'], ok: 0, exp: 'Δ = 16 − 4k < 0 ⇒ k > 4.' },
      { q: 'Uma parábola tem zeros <strong>1</strong> e <strong>5</strong> e passa por <strong>(0; 10)</strong>. Qual é o valor de <strong>a</strong>?', opts: ['2', '−2', '1', '5'], ok: 0, exp: 'y = a(x − 1)(x − 5) ⇒ 5a = 10 ⇒ a = 2.' },
      { q: 'Qual é a <strong>área do triângulo</strong> formado por <strong>y = −3x + 12</strong> com os eixos coordenados?', opts: ['24 u.a.', '48 u.a.', '12 u.a.', '18 u.a.'], ok: 0, exp: 'Cortes em (4; 0) e (0; 12) ⇒ (4 · 12)/2 = 24 u.a.' },
      { q: 'Com <strong>30 m</strong> de tela aproveitando um muro pronto (3 lados), qual é a <strong>área máxima</strong> do canteiro?', opts: ['112,5 m<sup>2</sup>', '56,25 m<sup>2</sup>', '225 m<sup>2</sup>', '100 m<sup>2</sup>'], ok: 0, exp: 'A(x) = x(30 − 2x); xᵥ = 7,5 m ⇒ 7,5 · 15 = 112,5 m<sup>2</sup>.' },
      { q: 'Se o valor <strong>mínimo</strong> de <strong>y = x<sup>2</sup> − 8x + m</strong> é <strong>3</strong>, quanto vale <strong>m</strong>?', opts: ['19', '16', '13', '11'], ok: 0, exp: 'xᵥ = 4; 16 − 32 + m = 3 ⇒ m = 19.' },
      { q: 'Uma reta passa por <strong>(2; 5)</strong> e <strong>(6; 13)</strong>. Qual é o valor de <strong>f(10)</strong>?', opts: ['21', '19', '20', '25'], ok: 0, exp: 'a = 2, b = 1 ⇒ f(x) = 2x + 1 ⇒ f(10) = 21.' },
      { q: 'Em <strong>f(x) = −x<sup>2</sup> + 6x − 8</strong>, para quais valores de <strong>x</strong> temos <strong>f(x) &gt; 0</strong>?', opts: ['2 &lt; x &lt; 4', 'x &lt; 2 ou x &gt; 4', '−4 &lt; x &lt; −2', 'x &gt; 4'], ok: 0, exp: 'Zeros 2 e 4; com a < 0, f(x) > 0 entre as raízes: 2 < x < 4.' },
      { q: 'Qual é a distância do vértice de <strong>y = x<sup>2</sup> − 6x + 13</strong> até o eixo x?', opts: ['4', '3', '13', '5'], ok: 0, exp: 'xᵥ = 3; yᵥ = 9 − 18 + 13 = 4 ⇒ distância 4.' },
      { q: 'O lucro de uma loja é <strong>L(x) = −x<sup>2</sup> + 20x − 64</strong>. Qual é o <strong>lucro máximo</strong>?', opts: ['36', '10', '64', '100'], ok: 0, exp: 'xᵥ = 10; L(10) = −100 + 200 − 64 = 36.' },
      { q: 'Os pontos <strong>(−1; 5)</strong> e <strong>(7; 5)</strong> pertencem a uma parábola. Qual é o seu <strong>eixo de simetria</strong>?', opts: ['x = 3', 'x = 4', 'x = 6', 'x = 5'], ok: 0, exp: 'xᵥ = (−1 + 7)/2 = 3 ⇒ eixo x = 3.' }
    ]
  };

  var VEL_TEMPO = { calmo: 36, normal: 25, turbo: 16 };
  var estado = {
    rodando: false,
    bloqueado: false,
    velocidade: 'normal',
    som: true,
    fila: [],
    idx: 0,
    pontos: 0,
    acertos: 0,
    streak: 0,
    vidas: VIDAS_MAX,
    tempoRest: 25,
    timerId: null,
    explTimeoutId: null,
    proxTimeoutId: null,
    rafId: null,
    // Animação parabólica
    projAtivo: false,
    projT: 0,
    projAcertou: true,
    projAlvoX: 730,
    projPicoY: 75,
    particulas: [],
    estrelas: [],
    alvoPulso: 0
  };

  for (var s = 0; s < 42; s++) {
    estado.estrelas.push({
      x: (s * 97) % 900,
      y: 18 + ((s * 53) % 210),
      r: (s % 3 === 0) ? 1.8 : 1.1,
      a: 0.35 + ((s % 5) * 0.12)
    });
  }

  var audioCtx = null;
  function tocarSom(tipo) {
    if (!estado.som) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.connect(g);
      g.connect(audioCtx.destination);
      var t = audioCtx.currentTime;
      if (tipo === 'ok') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(880, t + 0.14);
        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.start(t); osc.stop(t + 0.25);
      } else if (tipo === 'erro') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.exponentialRampToValueAtTime(120, t + 0.2);
        g.gain.setValueAtTime(0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.start(t); osc.stop(t + 0.25);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, t);
        osc.frequency.exponentialRampToValueAtTime(660, t + 0.12);
        g.gain.setValueAtTime(0.1, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.start(t); osc.stop(t + 0.19);
      }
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

  var historicoRecente = [];
  function sortearNivel(lista, qtd) {
    var frescas = lista.filter(function (q) { return historicoRecente.indexOf(q.q) === -1; });
    var pool = frescas.length >= qtd ? frescas : lista;
    return embaralhar(pool).slice(0, qtd);
  }

  function montarFila() {
    var f = []
      .concat(sortearNivel(BANCO.nivel1, 3))
      .concat(sortearNivel(BANCO.nivel2, 3))
      .concat(sortearNivel(BANCO.nivel3, 2));
    historicoRecente = f.map(function (x) { return x.q; });
    return f;
  }

  function atualizarHUD() {
    var elPts = document.getElementById('hud-pts');
    var elRod = document.getElementById('hud-rodada');
    var elStr = document.getElementById('hud-streak');
    var elVid = document.getElementById('hud-vidas');
    var elTmp = document.getElementById('hud-tempo');
    if (elPts) elPts.textContent = estado.pontos;
    if (elRod) elRod.textContent = Math.min(estado.idx + 1, TOTAL_LANCAMENTOS) + ' / ' + TOTAL_LANCAMENTOS;
    if (elStr) elStr.textContent = estado.streak;
    if (elVid) {
      var coracoes = '';
      for (var i = 0; i < VIDAS_MAX; i++) coracoes += (i < estado.vidas ? '❤️' : '🖤');
      elVid.textContent = coracoes;
    }
    if (elTmp) elTmp.textContent = estado.rodando ? (estado.tempoRest + ' s') : '-- s';
  }

  function pararTimer() {
    if (estado.timerId) {
      clearInterval(estado.timerId);
      estado.timerId = null;
    }
    if (estado.explTimeoutId) {
      clearTimeout(estado.explTimeoutId);
      estado.explTimeoutId = null;
    }
    if (estado.proxTimeoutId) {
      clearTimeout(estado.proxTimeoutId);
      estado.proxTimeoutId = null;
    }
  }

  function desenharPalco() {
    var cv = document.getElementById('canvas-g7');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;

    // Céu noturno com gradiente
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(0.72, '#13203d');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Malha cartesiana sutil
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 1;
    for (var gx = 60; gx < W; gx += 50) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H - 52); ctx.stroke();
    }
    for (var gy = 40; gy < H - 52; gy += 50) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    // Estrelas
    for (var i = 0; i < estado.estrelas.length; i++) {
      var st = estado.estrelas[i];
      ctx.fillStyle = 'rgba(226, 232, 240, ' + st.a + ')';
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
    }

    // Solo / eixo x
    var soloY = H - 52;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, soloY, W, 52);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(40, soloY); ctx.lineTo(W - 25, soloY); ctx.stroke();
    // Eixo y
    ctx.beginPath(); ctx.moveTo(95, soloY); ctx.lineTo(95, 22); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.fillText('y (altura)', 104, 34);
    ctx.fillText('x (alcance)', W - 95, soloY - 8);

    // Base de lançamento + Avatar
    var baseX = 95, baseY = soloY;
    ctx.fillStyle = '#334155';
    ctx.fillRect(baseX - 28, baseY - 12, 56, 12);
    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.desenharAvatarCanvas === 'function') {
      var pf = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, baseX, baseY - 34, 22, pf.skin, pf.cor);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(baseX, baseY - 32, 18, 0, Math.PI * 2); ctx.fill();
    }

    // Alvo luminoso
    var alvoX = estado.projAlvoX;
    var alvoY = soloY - 14;
    estado.alvoPulso += 0.06;
    var rPulso = 24 + Math.sin(estado.alvoPulso) * 3.5;
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(alvoX, alvoY, rPulso, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(alvoX, alvoY, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(alvoX, alvoY, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(alvoX, alvoY, 5.5, 0, Math.PI * 2); ctx.fill();

    // Arco guia pontilhado até o alvo
    var meioX = (baseX + alvoX) / 2;
    var picoY = estado.projPicoY;
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var k = 0; k <= 40; k++) {
      var u = k / 40;
      var px = baseX + (alvoX - baseX) * u;
      var py = soloY - 20 - 4 * (soloY - 20 - picoY) * u * (1 - u);
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Marcador do vértice V(xv, yv)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
    ctx.beginPath(); ctx.arc(meioX, picoY, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('V(xᵥ; yᵥ)', meioX - 24, picoY - 10);

    // Projétil animado
    if (estado.projAtivo) {
      var destinoX = estado.projAcertou ? alvoX : (alvoX - 185);
      var picoAnimY = estado.projAcertou ? picoY : (picoY + 85);
      var tMax = Math.min(estado.projT, 1);

      ctx.strokeStyle = estado.projAcertou ? '#34d399' : '#fb7185';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (var m = 0; m <= 36; m++) {
        var u2 = (m / 36) * tMax;
        var x2 = baseX + (destinoX - baseX) * u2;
        var y2 = soloY - 20 - 4 * (soloY - 20 - picoAnimY) * u2 * (1 - u2);
        if (m === 0) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2);
      }
      ctx.stroke();

      var cx = baseX + (destinoX - baseX) * tMax;
      var cy = soloY - 20 - 4 * (soloY - 20 - picoAnimY) * tMax * (1 - tMax);
      ctx.fillStyle = estado.projAcertou ? '#fde047' : '#f43f5e';
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
    }

    // Partículas de impacto
    for (var p = estado.particulas.length - 1; p >= 0; p--) {
      var pt = estado.particulas[p];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.18;
      pt.vida -= 0.025;
      if (pt.vida <= 0) {
        estado.particulas.splice(p, 1);
      } else {
        ctx.fillStyle = pt.cor;
        ctx.globalAlpha = Math.max(0, pt.vida);
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Marca d'água obrigatória
    ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 14, H - 12);
    ctx.textAlign = 'left';
  }

  function loopAnimacao() {
    if (estado.projAtivo) {
      estado.projT += 0.045;
      if (estado.projT >= 1) {
        estado.projT = 1;
      }
    }
    desenharPalco();
    estado.rafId = window.requestAnimationFrame ? window.requestAnimationFrame(loopAnimacao) : null;
  }

  function criarExplosao(x, y, acertou) {
    var cores = acertou ? ['#fde047', '#34d399', '#38bdf8', '#f8fafc'] : ['#fb7185', '#f97316', '#94a3b8'];
    for (var i = 0; i < 24; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 1.6 + Math.random() * 4.2;
      estado.particulas.push({
        x: x, y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        r: 2.5 + Math.random() * 3,
        cor: cores[i % cores.length],
        vida: 1
      });
    }
  }

  function mostrarQuestaoAtual() {
    if (estado.idx >= TOTAL_LANCAMENTOS || estado.vidas <= 0) {
      encerrarPartida();
      return;
    }

    estado.bloqueado = false;
    estado.projAtivo = false;
    estado.projT = 0;
    estado.projAlvoX = 560 + ((estado.idx * 53) % 240);
    estado.projPicoY = 62 + ((estado.idx * 29) % 75);
    estado.tempoRest = VEL_TEMPO[estado.velocidade] || 25;

    var item = estado.fila[estado.idx];
    var elEnunc = document.getElementById('g7-enunciado');
    var elOpts = document.getElementById('g7-opcoes');
    var elFb = document.getElementById('g7-feedback');

    if (elEnunc) elEnunc.innerHTML = item.q;
    if (elFb) { elFb.innerHTML = ''; elFb.className = 'jogo-feedback'; }

    // Embaralhar alternativas preservando correta
    var pares = item.opts.map(function (txt, i) { return { txt: txt, certa: i === item.ok }; });
    pares = embaralhar(pares);

    if (elOpts) {
      elOpts.innerHTML = '';
      pares.forEach(function (par) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jogo-opt-btn';
        btn.innerHTML = par.txt;
        btn.addEventListener('click', function () { responder(par.certa, btn, pares, item.exp); });
        elOpts.appendChild(btn);
      });
    }

    atualizarHUD();
    pararTimer();
    estado.timerId = setInterval(function () {
      if (!estado.rodando || estado.bloqueado) return;
      estado.tempoRest--;
      atualizarHUD();
      if (estado.tempoRest <= 0) {
        responder(false, null, pares, 'Tempo esgotado! ' + item.exp);
      }
    }, 1000);
  }

  function responder(acertou, btnClicado, pares, explicacao) {
    if (estado.bloqueado || !estado.rodando) return;
    estado.bloqueado = true;
    pararTimer();

    var botoes = document.querySelectorAll('#g7-opcoes .jogo-opt-btn');
    for (var i = 0; i < botoes.length; i++) {
      botoes[i].disabled = true;
      if (pares[i] && pares[i].certa) botoes[i].classList.add('certa');
    }

    var elFb = document.getElementById('g7-feedback');
    estado.projAtivo = true;
    estado.projT = 0;
    estado.projAcertou = acertou;

    if (acertou) {
      estado.acertos++;
      estado.streak++;
      var bonus = estado.streak * 20 + estado.tempoRest * 4;
      estado.pontos += 100 + bonus;
      tocarSom('ok');
      estado.explTimeoutId = setTimeout(function () { estado.explTimeoutId = null; criarExplosao(estado.projAlvoX, 324, true); }, 340);
      if (elFb) {
        elFb.className = 'jogo-feedback ok';
        elFb.innerHTML = '<strong>Alvo atingido!</strong> ' + explicacao;
      }
    } else {
      if (btnClicado) btnClicado.classList.add('errada');
      estado.streak = 0;
      estado.vidas = Math.max(0, estado.vidas - 1);
      tocarSom('erro');
      estado.explTimeoutId = setTimeout(function () { estado.explTimeoutId = null; criarExplosao(estado.projAlvoX - 185, 324, false); }, 340);
      if (elFb) {
        elFb.className = 'jogo-feedback erro';
        elFb.innerHTML = '<strong>Trajetória desviada!</strong> ' + explicacao;
      }
    }

    atualizarHUD();
    estado.proxTimeoutId = setTimeout(function () {
      estado.proxTimeoutId = null;
      estado.idx++;
      mostrarQuestaoAtual();
    }, 1450);
  }

  function renderizarTop5() {
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('g7-top5', ID_JOGO, {
        titulo: 'Lançamento Parabólico (Grupo 7)',
        tema: 'escuro'
      });
    }
  }

  function encerrarPartida() {
    estado.rodando = false;
    pararTimer();
    atualizarHUD();

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, {
        pontos: estado.pontos,
        acertos: estado.acertos,
        total: TOTAL_LANCAMENTOS
      });
    }
    var statusLim = window.CMAT_PERFIL
      ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO)
      : { bloqueado: false };

    renderizarTop5();

    var ov = document.getElementById('g7-overlay');
    var card = document.getElementById('g7-overlay-card');
    if (card) {
      var tituloFim = estado.vidas <= 0 ? 'Energia Esgotada!' : 'Missão Parabólica Concluída!';
      var htmlAcoes = statusLim.bloqueado
        ? '<p style="color:#fde047; font-weight:700; margin-top:0.65rem;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
          '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<a href="revisao-cap-14.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a>' +
          '</div>'
        : '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<button type="button" id="btn-nova-rodada-g7" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.45rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-14.html" class="btn-arena escuro" style="width:auto; padding:0.78rem 1.15rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
          '</div>';

      card.innerHTML =
        '<span class="fase-tag esmeralda">Resultado da Rodada</span>' +
        '<h2>' + tituloFim + '</h2>' +
        '<p style="font-size:1.02rem;"><strong>' + estado.pontos + ' pts</strong> • ' + estado.acertos + '/' + TOTAL_LANCAMENTOS + ' alvos atingidos</p>' +
        htmlAcoes;

      var btnNova = document.getElementById('btn-nova-rodada-g7');
      if (btnNova) btnNova.addEventListener('click', iniciarPartida);
    }
    if (ov) {
      ov.classList.remove('oculto');
      ov.style.display = 'flex';
    }
  }

  function iniciarPartida() {
    if (window.CMAT_PERFIL) {
      var st = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      if (st && st.bloqueado) {
        var card = document.getElementById('g7-overlay-card');
        if (card) {
          card.innerHTML =
            '<span class="fase-tag ouro">Pausa de Navegação</span>' +
            '<h2>Hora de explorar o site!</h2>' +
            '<p style="color:#fde047; font-weight:700;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
            '<div style="display:flex; justify-content:center; margin-top:1rem;">' +
              '<a href="revisao-cap-14.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a>' +
            '</div>';
        }
        return;
      }
    }

    pararTimer();
    tocarSom('inicio');
    estado.rodando = true;
    estado.bloqueado = false;
    estado.fila = montarFila();
    estado.idx = 0;
    estado.pontos = 0;
    estado.acertos = 0;
    estado.streak = 0;
    estado.vidas = VIDAS_MAX;
    estado.particulas = [];

    var ov = document.getElementById('g7-overlay');
    if (ov) {
      ov.classList.add('oculto');
      ov.style.display = 'none';
    }

    mostrarQuestaoAtual();
  }

  function inicializar() {
    var btnIniciar = document.getElementById('btn-iniciar-g7');
    if (btnIniciar) btnIniciar.addEventListener('click', iniciarPartida);

    var btnSom = document.getElementById('btn-som-g7');
    if (btnSom) {
      btnSom.addEventListener('click', function () {
        estado.som = !estado.som;
        btnSom.textContent = estado.som ? '🔊 Som: Ligado' : '🔇 Som: Mudo';
      });
    }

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
    if (window.requestAnimationFrame) loopAnimacao();
    document.addEventListener('cmat:perfil-atualizado', renderizarTop5);
  }

  document.addEventListener('DOMContentLoaded', inicializar);
  window.CMAT_JOGO_G7 = { iniciar: iniciarPartida, banco: BANCO };
})();
