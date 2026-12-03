/* =========================================================================
   CMAT — Jogo do Grupo 8: Caça-Intervalos na Reta Real (2D)
   Livro 7 • Capítulos 15 e 16 (Inequações 1º/2º Grau, Lei dos Senos e Cossenos)
   Banco com 36 questões (12/12/12) • Rodadas 3-3-2 (8 missões)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-08';
  var TOTAL_MISSOES = 8;
  var VIDAS_MAX = 3;

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }
  function r(val) { return '<span class="rad"><span class="rad-val">' + val + '</span></span>'; }

  var BANCO = {
    nivel1: [
      { q: 'Resolva em ℝ: <strong>3x − 12 &gt; 0</strong>', opts: ['x &gt; 4', 'x &lt; 4', 'x ≥ 4', 'x &gt; −4'], ok: 0, exp: '3x > 12 ⇒ x > 4.', seg: [4, 10, false, true] },
      { q: 'Resolva em ℝ: <strong>−2x ≤ 10</strong>', opts: ['x ≥ −5', 'x ≤ −5', 'x ≥ 5', 'x ≤ 5'], ok: 0, exp: 'Dividindo por −2 (inverte): x ≥ −5.', seg: [-5, 10, true, true] },
      { q: 'Resolva em ℝ: <strong>x + 7 &lt; 5</strong>', opts: ['x &lt; −2', 'x &gt; −2', 'x &lt; 2', 'x ≤ −2'], ok: 0, exp: 'x < 5 − 7 ⇒ x < −2.', seg: [-10, -2, true, false] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> − 9 &lt; 0</strong>', opts: ['−3 &lt; x &lt; 3', 'x &lt; −3 ou x &gt; 3', '−3 ≤ x ≤ 3', 'x &lt; 3'], ok: 0, exp: 'Raízes −3 e 3; a > 0 ⇒ negativa entre as raízes: −3 < x < 3.', seg: [-3, 3, false, false] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> − 4 ≥ 0</strong>', opts: ['x ≤ −2 ou x ≥ 2', '−2 ≤ x ≤ 2', 'x &lt; −2 ou x &gt; 2', 'x ≥ 2'], ok: 0, exp: 'Positiva ou nula fora do intervalo das raízes: x ≤ −2 ou x ≥ 2.', seg: [2, 10, true, true], seg2: [-10, -2, true, true] },
      { q: 'Quanto vale <strong>cos 120°</strong>?', opts: ['−' + fr('1', '2'), fr('1', '2'), '−' + fr(r('3'), '2'), fr(r('3'), '2')], ok: 0, exp: 'cos 120° = −cos 60° = −1/2.', seg: [-1, 0, true, true] },
      { q: 'Quanto vale <strong>sen 150°</strong>?', opts: [fr('1', '2'), '−' + fr('1', '2'), fr(r('3'), '2'), fr(r('2'), '2')], ok: 0, exp: 'sen 150° = sen 30° = 1/2.', seg: [0, 1, true, true] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> + 8 &gt; 0</strong>', opts: ['S = ℝ (todo x real)', 'S = ∅', 'x &gt; 8', 'x &gt; −8'], ok: 0, exp: 'x<sup>2</sup> + 8 ≥ 8 > 0 para todo x real.', seg: [-10, 10, true, true] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> − 5x ≤ 0</strong>', opts: ['0 ≤ x ≤ 5', 'x ≤ 0 ou x ≥ 5', '0 &lt; x &lt; 5', '−5 ≤ x ≤ 0'], ok: 0, exp: 'Raízes 0 e 5; a > 0 ⇒ 0 ≤ x ≤ 5.', seg: [0, 5, true, true] },
      { q: 'Qual é o <strong>menor número inteiro</strong> que satisfaz <strong>x &gt; −3,4</strong>?', opts: ['−3', '−4', '−2', '0'], ok: 0, exp: 'O primeiro inteiro maior que −3,4 é −3.', seg: [-3, 10, true, true] },
      { q: 'Na Lei dos Senos, a razão <strong>a / sen Â</strong> é sempre igual a:', opts: ['2R (diâmetro circunscrito)', 'R (raio circunscrito)', 'πR', 'R<sup>2</sup>'], ok: 0, exp: 'a / sen Â = b / sen B̂ = c / sen Ĉ = 2R.', seg: [0, 6, true, true] },
      { q: 'Resolva em ℝ: <strong>5x − 3 ≤ 2x + 9</strong>', opts: ['x ≤ 4', 'x ≥ 4', 'x ≤ 2', 'x ≤ 6'], ok: 0, exp: '3x ≤ 12 ⇒ x ≤ 4.', seg: [-10, 4, true, true] }
    ],
    nivel2: [
      { q: 'Resolva a inequação simultânea <strong>1 &lt; 2x − 3 ≤ 7</strong>:', opts: ['2 &lt; x ≤ 5', '2 ≤ x &lt; 5', '1 &lt; x ≤ 5', '−1 &lt; x ≤ 2'], ok: 0, exp: '4 < 2x ≤ 10 ⇒ 2 < x ≤ 5.', seg: [2, 5, false, true] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> − 5x + 6 &lt; 0</strong>', opts: ['2 &lt; x &lt; 3', 'x &lt; 2 ou x &gt; 3', '2 ≤ x ≤ 3', '−3 &lt; x &lt; −2'], ok: 0, exp: 'Raízes 2 e 3 ⇒ 2 < x < 3.', seg: [2, 3, false, false] },
      { q: 'Resolva em ℝ: <strong>−x<sup>2</sup> + 6x − 5 ≥ 0</strong>', opts: ['1 ≤ x ≤ 5', 'x ≤ 1 ou x ≥ 5', '−5 ≤ x ≤ −1', '1 &lt; x &lt; 5'], ok: 0, exp: 'Raízes 1 e 5; a < 0 ⇒ ≥ 0 entre as raízes: 1 ≤ x ≤ 5.', seg: [1, 5, true, true] },
      { q: 'Em um triângulo com lados <strong>5</strong> e <strong>8</strong> formando <strong>60°</strong>, quanto mede o <strong>3º lado</strong>?', opts: ['7', '8', '6', r('89')], ok: 0, exp: 'a<sup>2</sup> = 25 + 64 − 40 = 49 ⇒ a = 7.', seg: [0, 7, true, true] },
      { q: 'Em um triângulo com lados <strong>3</strong> e <strong>5</strong> formando <strong>120°</strong>, quanto mede o <strong>3º lado</strong>?', opts: ['7', '8', r('19'), '6'], ok: 0, exp: 'a<sup>2</sup> = 9 + 25 + 15 = 49 ⇒ a = 7.', seg: [0, 7, true, true] },
      { q: 'Um triângulo tem <strong>Â = 30°</strong>, <strong>B̂ = 45°</strong> e <strong>a = 8</strong>. Quanto mede <strong>b</strong>?', opts: ['8' + r('2'), '8' + r('3'), '16', '4' + r('2')], ok: 0, exp: '8/(1/2) = 16 = b/(' + r('2') + '/2) ⇒ b = 8' + r('2') + '.', seg: [0, 8, true, true] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> − 6x + 9 ≤ 0</strong>', opts: ['S = {3}', 'S = ∅', 'S = ℝ', 'x ≤ 3'], ok: 0, exp: '(x − 3)<sup>2</sup> ≤ 0 vale apenas para x = 3.', seg: [3, 3, true, true] },
      { q: 'Resolva em ℝ: <strong>x<sup>2</sup> + 2x − 8 ≤ 0</strong>', opts: ['−4 ≤ x ≤ 2', '−2 ≤ x ≤ 4', 'x ≤ −4 ou x ≥ 2', '−4 &lt; x &lt; 2'], ok: 0, exp: 'Raízes −4 e 2 ⇒ −4 ≤ x ≤ 2.', seg: [-4, 2, true, true] },
      { q: 'Classifique o triângulo de lados <strong>4</strong>, <strong>5</strong> e <strong>7</strong> quanto aos ângulos:', opts: ['Obtusângulo', 'Acutângulo', 'Retângulo', 'Equilátero'], ok: 0, exp: '49 > 16 + 25 = 41 ⇒ obtusângulo.', seg: [4, 7, true, true] },
      { q: 'Num triângulo, o lado de <strong>12 cm</strong> está oposto a <strong>30°</strong>. Qual é o <strong>raio R</strong> da circunferência circunscrita?', opts: ['12 cm', '24 cm', '6 cm', '12' + r('3') + ' cm'], ok: 0, exp: '2R = 12 / (1/2) = 24 ⇒ R = 12 cm.', seg: [0, 8, true, true] },
      { q: 'Quantos números <strong>inteiros</strong> satisfazem <strong>−3 ≤ x &lt; 4</strong>?', opts: ['7', '6', '8', '5'], ok: 0, exp: '−3, −2, −1, 0, 1, 2, 3 (7 inteiros).', seg: [-3, 4, true, false] },
      { q: 'Resolva em ℝ: <strong>(x − 1)(x − 6) &lt; 0</strong>', opts: ['1 &lt; x &lt; 6', 'x &lt; 1 ou x &gt; 6', '1 ≤ x ≤ 6', '−6 &lt; x &lt; −1'], ok: 0, exp: 'Produto negativo entre as raízes: 1 < x < 6.', seg: [1, 6, false, false] }
    ],
    nivel3: [
      { q: 'Resolva a inequação quociente <strong>' + fr('x + 3', 'x − 2') + ' ≤ 0</strong>:', opts: ['−3 ≤ x &lt; 2', '−3 ≤ x ≤ 2', '−3 &lt; x &lt; 2', 'x ≤ −3 ou x &gt; 2'], ok: 0, exp: 'x ≠ 2 (denominador) ⇒ −3 ≤ x < 2.', seg: [-3, 2, true, false] },
      { q: 'Determine o domínio real de <strong>f(x) = ' + r('16 − x<sup>2</sup>') + '</strong>:', opts: ['−4 ≤ x ≤ 4', 'x ≤ −4 ou x ≥ 4', '−4 &lt; x &lt; 4', 'x ≤ 4'], ok: 0, exp: '16 − x<sup>2</sup> ≥ 0 ⇒ −4 ≤ x ≤ 4.', seg: [-4, 4, true, true] },
      { q: 'Para quais valores de <strong>k</strong> a expressão <strong>x<sup>2</sup> − 4x + k</strong> é positiva para <strong>todo x ∈ ℝ</strong>?', opts: ['k &gt; 4', 'k ≥ 4', 'k &lt; 4', 'k &gt; 16'], ok: 0, exp: 'Δ = 16 − 4k < 0 ⇒ k > 4.', seg: [4, 10, false, true] },
      { q: 'No triângulo de lados <strong>3</strong>, <strong>5</strong> e <strong>7</strong>, qual é o <strong>maior ângulo</strong>?', opts: ['120°', '135°', '150°', '90°'], ok: 0, exp: 'cos α = (9 + 25 − 49)/30 = −1/2 ⇒ α = 120°.', seg: [3, 7, true, true] },
      { q: 'Um paralelogramo tem lados <strong>6</strong> e <strong>10</strong> com ângulo agudo de <strong>60°</strong>. Quanto mede a <strong>diagonal maior</strong>?', opts: ['14', '2' + r('19'), '16', '12'], ok: 0, exp: 'Oposta a 120°: D<sup>2</sup> = 36 + 100 + 60 = 196 ⇒ D = 14.', seg: [-7, 7, true, true] },
      { q: 'Num triângulo, <strong>Â = 30°</strong>, <strong>B̂ = 105°</strong> e <strong>c = 10' + r('2') + '</strong>. Quanto mede o lado <strong>a</strong>?', opts: ['10', '20', '10' + r('2'), '5'], ok: 0, exp: 'Ĉ = 45°; 2R = 10' + r('2') + '/(' + r('2') + '/2) = 20 ⇒ a = 20·(1/2) = 10.', seg: [0, 10, true, true] },
      { q: 'Resolva em ℝ: <strong>−2 ≤ 4 − 2x &lt; 8</strong>', opts: ['−2 &lt; x ≤ 3', '−2 ≤ x &lt; 3', '−3 ≤ x &lt; 2', '1 ≤ x &lt; 6'], ok: 0, exp: '−6 ≤ −2x < 4 ⇒ −2 < x ≤ 3.', seg: [-2, 3, false, true] },
      { q: 'Um foguete tem altura <strong>h(t) = −t<sup>2</sup> + 8t − 7</strong>. Durante quantos segundos fica <strong>acima do solo</strong>?', opts: ['6 s', '7 s', '8 s', '5 s'], ok: 0, exp: 'Raízes 1 e 7 ⇒ 7 − 1 = 6 s.', seg: [1, 7, false, false] },
      { q: 'Num triângulo inscrito em círculo de raio <strong>R = 6</strong>, quanto mede a corda oposta a um ângulo de <strong>150°</strong>?', opts: ['6', '12', '6' + r('3'), '3'], ok: 0, exp: 'a = 2R·sen 150° = 12·(1/2) = 6.', seg: [0, 6, true, true] },
      { q: 'Resolva em ℝ: <strong>2x<sup>2</sup> − 7x + 3 ≤ 0</strong>', opts: [fr('1', '2') + ' ≤ x ≤ 3', 'x ≤ ' + fr('1', '2') + ' ou x ≥ 3', '−3 ≤ x ≤ ' + fr('1', '2'), '1 ≤ x ≤ 3'], ok: 0, exp: 'Raízes 1/2 e 3 ⇒ 1/2 ≤ x ≤ 3.', seg: [0.5, 3, true, true] },
      { q: 'Qual é a soma dos <strong>inteiros</strong> que satisfazem <strong>x<sup>2</sup> − 3x − 4 &lt; 0</strong>?', opts: ['6', '5', '10', '3'], ok: 0, exp: '−1 < x < 4 ⇒ inteiros 0, 1, 2, 3 ⇒ soma = 6.', seg: [-1, 4, false, false] },
      { q: 'Em um triângulo, <strong>sen Â = 0,5</strong>, <strong>sen B̂ = 0,8</strong> e <strong>a = 10</strong>. Quanto mede <strong>b</strong>?', opts: ['16', '20', '12', '15'], ok: 0, exp: '10/0,5 = 20 ⇒ b = 20 · 0,8 = 16.', seg: [-8, 8, true, true] }
    ]
  };

  var VEL_TEMPO = { calmo: 36, normal: 25, turbo: 16 };
  var estado = {
    rodando: false, bloqueado: false, velocidade: 'normal', som: true,
    fila: [], idx: 0, pontos: 0, acertos: 0, streak: 0, vidas: VIDAS_MAX,
    tempoRest: 25, timerId: null, proxTimeoutId: null, rafId: null,
    scannerX: 450, scannerAlvoX: 450,
    destaqueSegs: null, destaqueCor: '#34d399', pulso: 0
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
      osc.frequency.setValueAtTime(tipo === 'erro' ? 220 : 540, t);
      osc.frequency.exponentialRampToValueAtTime(tipo === 'erro' ? 115 : 860, t + 0.16);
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

  function valParaX(v) { return 70 + ((v + 10) / 20) * 760; }

  function desenharPalco() {
    var cv = document.getElementById('canvas-g8');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;

    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Grade radar
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (var gx = 70; gx <= 830; gx += 38) {
      ctx.beginPath(); ctx.moveTo(gx, 25); ctx.lineTo(gx, H - 35); ctx.stroke();
    }

    var retaY = 215;

    // Eixo real
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(45, retaY); ctx.lineTo(855, retaY); ctx.stroke();
    // Setas
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.moveTo(862, retaY); ctx.lineTo(848, retaY - 7); ctx.lineTo(848, retaY + 7); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(38, retaY); ctx.lineTo(52, retaY - 7); ctx.lineTo(52, retaY + 7); ctx.closePath(); ctx.fill();

    // Marcações de -10 a +10
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    for (var n = -10; n <= 10; n++) {
      var x = valParaX(n);
      var maior = (n % 2 === 0);
      ctx.strokeStyle = n === 0 ? '#38bdf8' : '#94a3b8';
      ctx.lineWidth = n === 0 ? 2.5 : 1.5;
      ctx.beginPath(); ctx.moveTo(x, retaY - (maior ? 11 : 6)); ctx.lineTo(x, retaY + (maior ? 11 : 6)); ctx.stroke();
      if (maior) {
        ctx.fillStyle = n === 0 ? '#38bdf8' : '#cbd5e1';
        ctx.fillText(String(n), x, retaY + 28);
      }
    }

    // Intervalo(s) destacado(s)
    if (estado.destaqueSegs && estado.destaqueSegs.length) {
      for (var s = 0; s < estado.destaqueSegs.length; s++) {
        var seg = estado.destaqueSegs[s];
        var x1 = valParaX(seg[0]);
        var x2 = valParaX(seg[1]);
        var f1 = seg[2], f2 = seg[3];

        ctx.fillStyle = estado.destaqueCor === '#34d399' ? 'rgba(52, 211, 153, 0.22)' : 'rgba(251, 113, 133, 0.22)';
        ctx.fillRect(x1, retaY - 22, Math.max(4, x2 - x1), 44);

        ctx.strokeStyle = estado.destaqueCor;
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(x1, retaY); ctx.lineTo(x2, retaY); ctx.stroke();

        // Bolinhas nos extremos (se não estiver no infinito ±10)
        if (seg[0] > -10) {
          ctx.beginPath(); ctx.arc(x1, retaY, 8, 0, Math.PI * 2);
          ctx.fillStyle = f1 ? estado.destaqueCor : '#0f172a';
          ctx.fill();
          ctx.lineWidth = 3; ctx.strokeStyle = estado.destaqueCor; ctx.stroke();
        }
        if (seg[1] < 10) {
          ctx.beginPath(); ctx.arc(x2, retaY, 8, 0, Math.PI * 2);
          ctx.fillStyle = f2 ? estado.destaqueCor : '#0f172a';
          ctx.fill();
          ctx.lineWidth = 3; ctx.strokeStyle = estado.destaqueCor; ctx.stroke();
        }
      }
    }

    // Scanner + Avatar
    estado.scannerX += (estado.scannerAlvoX - estado.scannerX) * 0.12;
    estado.pulso += 0.08;
    var sx = estado.scannerX;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(sx, 118); ctx.lineTo(sx, retaY - 12); ctx.stroke();
    ctx.setLineDash([]);

    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.desenharAvatarCanvas === 'function') {
      var pf = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, sx, 92, 24, pf.skin, pf.cor);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(sx, 92, 20, 0, Math.PI * 2); ctx.fill();
    }

    // Legenda superior
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 12px -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('RETA REAL ℝ  •  ○ Aberto (< , >)   ● Fechado (≤ , ≥)', 46, 36);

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
    if (elRod) elRod.textContent = Math.min(estado.idx + 1, TOTAL_MISSOES) + ' / ' + TOTAL_MISSOES;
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
    if (estado.idx >= TOTAL_MISSOES || estado.vidas <= 0) {
      encerrarPartida();
      return;
    }
    estado.bloqueado = false;
    estado.destaqueSegs = null;
    estado.tempoRest = VEL_TEMPO[estado.velocidade] || 25;

    var item = estado.fila[estado.idx];
    var meio = (item.seg[0] + item.seg[1]) / 2;
    estado.scannerAlvoX = valParaX(Math.max(-8, Math.min(8, meio)));

    var elEnunc = document.getElementById('g8-enunciado');
    var elOpts = document.getElementById('g8-opcoes');
    var elFb = document.getElementById('g8-feedback');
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

    var btns = document.querySelectorAll('#g8-opcoes .jogo-opt-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (pares[i] && pares[i].certa) btns[i].classList.add('certa');
    }

    estado.destaqueSegs = item.seg2 ? [item.seg2, item.seg] : [item.seg];
    estado.destaqueCor = acertou ? '#34d399' : '#fb7185';
    var elFb = document.getElementById('g8-feedback');

    if (acertou) {
      estado.acertos++;
      estado.streak++;
      estado.pontos += 100 + estado.streak * 20 + estado.tempoRest * 4;
      tocarSom('ok');
      if (elFb) { elFb.className = 'jogo-feedback ok'; elFb.innerHTML = '<strong>Intervalo capturado!</strong> ' + item.exp; }
    } else {
      if (btnClicado) btnClicado.classList.add('errada');
      estado.streak = 0;
      estado.vidas = Math.max(0, estado.vidas - 1);
      tocarSom('erro');
      if (elFb) {
        elFb.className = 'jogo-feedback erro';
        elFb.innerHTML = '<strong>' + (esgotou ? 'Tempo esgotado!' : 'Sinal fora do alvo!') + '</strong> ' + item.exp;
      }
    }

    atualizarHUD();
    estado.proxTimeoutId = setTimeout(function () { estado.proxTimeoutId = null; estado.idx++; mostrarQuestao(); }, 1450);
  }

  function renderizarTop5() {
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('g8-top5', ID_JOGO, { titulo: 'Caça-Intervalos (Grupo 8)', tema: 'escuro' });
    }
  }

  function encerrarPartida() {
    estado.rodando = false;
    pararTimer();
    atualizarHUD();

    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, { pontos: estado.pontos, acertos: estado.acertos, total: TOTAL_MISSOES });
    }
    var statusLim = window.CMAT_PERFIL ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO) : { bloqueado: false };
    renderizarTop5();

    var ov = document.getElementById('g8-overlay');
    var card = document.getElementById('g8-overlay-card');
    if (card) {
      var tituloFim = estado.vidas <= 0 ? 'Escudos Esgotados!' : 'Caçada na Reta Concluída!';
      var htmlAcoes = statusLim.bloqueado
        ? '<p style="color:#fde047; font-weight:700; margin-top:0.65rem;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
          '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-16.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>'
        : '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<button type="button" id="btn-nova-rodada-g8" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.45rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-16.html" class="btn-arena escuro" style="width:auto; padding:0.78rem 1.15rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
          '</div>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Resultado da Rodada</span>' +
        '<h2>' + tituloFim + '</h2>' +
        '<p style="font-size:1.02rem;"><strong>' + estado.pontos + ' pts</strong> • ' + estado.acertos + '/' + TOTAL_MISSOES + ' missões concluídas</p>' +
        htmlAcoes;
      var btnNova = document.getElementById('btn-nova-rodada-g8');
      if (btnNova) btnNova.addEventListener('click', iniciarPartida);
    }
    if (ov) { ov.classList.remove('oculto'); ov.style.display = 'flex'; }
  }

  function iniciarPartida() {
    if (window.CMAT_PERFIL) {
      var st = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      if (st && st.bloqueado) {
        var card = document.getElementById('g8-overlay-card');
        if (card) {
          card.innerHTML =
            '<span class="fase-tag ouro">Pausa de Navegação</span><h2>Hora de explorar o site!</h2>' +
            '<p style="color:#fde047; font-weight:700;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
            '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-16.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>';
        }
        return;
      }
    }
    pararTimer();
    tocarSom('ok');
    estado.rodando = true; estado.bloqueado = false;
    estado.fila = montarFila(); estado.idx = 0;
    estado.pontos = 0; estado.acertos = 0; estado.streak = 0; estado.vidas = VIDAS_MAX;
    var ov = document.getElementById('g8-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    mostrarQuestao();
  }

  function inicializar() {
    var btnIniciar = document.getElementById('btn-iniciar-g8');
    if (btnIniciar) btnIniciar.addEventListener('click', iniciarPartida);
    var btnSom = document.getElementById('btn-som-g8');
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
  window.CMAT_JOGO_G8 = { iniciar: iniciarPartida, banco: BANCO };
})();
