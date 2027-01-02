/* =========================================================================
   CMAT — Área Olímpica • Simulações 5–10 (Lógica & Teoria dos Números)
   Hanói • Crivo de Eratóstenes • Euclides • Espiral de Ulam • Collatz • Legendre
   ========================================================================= */
(function (global) {
  'use strict';

  var ICO_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>';
  var ICO_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';

  function cs() {
    var s = document.body.getAttribute('data-serie') || '9ano';
    if (s === '8ano') return { main: '#059669', soft: '#ecfdf5', borda: '#a7f3d0', dark: '#065f46' };
    if (s === '7ano') return { main: '#7c3aed', soft: '#f5f3ff', borda: '#ddd6fe', dark: '#5b21b6' };
    return { main: '#1d4ed8', soft: '#eff6ff', borda: '#bfdbfe', dark: '#1e3a8a' };
  }
  function marca(ctx, w, h) {
    ctx.save(); ctx.font = '600 10px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', w - 12, h - 8); ctx.restore();
  }
  function prep(canvas, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return ctx;
  }
  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
  }
  function head(cat, tit, gid, desc) {
    return '<div class="olim-sim-head"><span class="olim-pill serie">' + cat + '</span>' +
      '<div class="olim-sim-tit-row"><h3 class="olim-card-titulo">' + tit + '</h3>' +
      '<button type="button" class="olim-btn retorno" data-guia="' + gid + '">' + ICO_BOOK + '<span>Guia detalhado</span></button></div>' +
      '<p class="olim-card-enunciado" style="margin-top:0.2rem;">' + desc + '</p></div>';
  }
  function primo(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (var i = 3; i * i <= n; i += 2) if (n % i === 0) return false;
    return true;
  }

  var GUIAS_B = {
    hanoi: { kicker: 'Princípio do Extremo • Guia Detalhado', titulo: 'Torre de Hanói (2ⁿ − 1)', fig: 'sol-hanoi',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> para mover o disco maior de A para C, os <em>n − 1</em> discos menores precisam primeiro sair de cima dele (indo para B).</div>' +
            '<div class="olim-guia-bloco"><h4>Demonstração guiada</h4><ol><li>Seja <code>T(n)</code> o mínimo de movimentos para <em>n</em> discos.</li><li>Para n = 1, basta <strong>1 movimento</strong>.</li><li>Para n > 1: mova n−1 discos para B (<code>T(n−1)</code>), mova o maior para C (<strong>+1</strong>) e volte os n−1 discos para C (<code>T(n−1)</code>).</li><li>Logo: <code>T(n) = 2·T(n−1) + 1 = 2ⁿ − 1</code>!</li></ol></div>' +
            '<div class="olim-sol-armadilha"><strong>Armadilha comum:</strong> com 64 discos, seriam <code>2⁶⁴ − 1</code> movimentos — mais de 580 bilhões de anos a 1 movimento por segundo!</div>' },
    crivo: { kicker: 'Teoria dos Números • Guia Detalhado', titulo: 'Crivo de Eratóstenes', fig: 'tec-crivo',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> para encontrar todos os primos até 100, basta riscar os múltiplos dos primos menores ou iguais a <strong>√100 = 10</strong> (isto é: 2, 3, 5 e 7!).</div>' +
            '<div class="olim-guia-bloco"><h4>Por que parar em √n?</h4><ol><li>Se um número <code>m ≤ 100</code> não é primo, ele se escreve como <code>a × b</code>.</li><li>Não podem ser ambos maiores que 10 (senão <code>a·b &gt; 100</code>).</li><li>Logo, pelo menos um fator primo é ≤ 10 — e já foi riscado!</li></ol></div>' +
            '<div class="olim-sol-meta"><strong>Resultado:</strong> restam exatamente <strong>25 números primos</strong> entre 1 e 100.</div>' },
    euclides: { kicker: 'MDC Geométrico • Guia Detalhado', titulo: 'Algoritmo de Euclides', fig: 'sol-euclides',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> fatiar um retângulo <em>a × b</em> em quadrados os maiores possíveis equivale exatamente às divisões sucessivas de Euclides!</div>' +
            '<div class="olim-guia-bloco"><h4>Passo a passo</h4><ol><li>O lado do maior quadrado que cabe é o menor lado do retângulo.</li><li>Ao retirar todos esses quadrados, sobra um retângulo menor de lado <code>a mod b</code>.</li><li>Repita até preencher exato — o lado do <strong>último quadrado</strong> é o <strong>MDC(a, b)</strong>!</li></ol></div>' +
            '<div class="olim-sol-armadilha"><strong>Armadilha comum:</strong> confundir o último <em>quociente</em> (quantos quadrados couberam) com o <em>divisor</em> (tamanho do quadrado = MDC).</div>' },
    ulam: { kicker: 'Padrões em Primos • Guia Detalhado', titulo: 'Espiral de Ulam', fig: 'tec-crivo',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> quando escrevemos 1, 2, 3, ... em espiral e destacamos os números primos, misteriosas <strong>diagonais</strong> surgem automaticamente!</div>' +
            '<div class="olim-guia-bloco"><h4>Por que aparecem diagonais?</h4><ol><li>As diagonais de uma espiral quadrada correspondem a polinômios quadráticos como <code>n² + n + 41</code> (polinômio de Euler!).</li><li>Esse polinômio gera <strong>40 primos seguidos</strong> para n = 0 até 39!</li></ol></div>' },
    collatz: { kicker: 'Problema em Aberto • Guia Detalhado', titulo: 'Conjectura de Collatz (3n + 1)', fig: 'sol-ciclo-7',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> se <em>n</em> for par, divida por 2; se for ímpar, faça <code>3n + 1</code>. Todos os números testados chegam ao ciclo <code>4 → 2 → 1</code> — mas ninguém conseguiu provar até hoje!</div>' +
            '<div class="olim-guia-bloco"><h4>Por que o 27 é famoso?</h4><p>Apesar de pequeno, o número <strong>27</strong> leva <strong>111 passos</strong> para cair em 1 e atinge o pico impressionante de <strong>9.232</strong> antes de despencar!</p></div>' },
    legendre: { kicker: 'Fatoriais • Guia Detalhado', titulo: 'Fórmula de Legendre (Zeros em n!)', fig: 'sol-zeros',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> cada zero à direita de <code>n!</code> nasce de um par <code>2 × 5 = 10</code>. Como há muito mais pares (fatores 2) do que múltiplos de 5, basta contar quantos fatores 5 existem!</div>' +
            '<div class="olim-guia-bloco"><h4>Passo a passo</h4><ol><li>Conte múltiplos de 5: <code>⌊n/5⌋</code>.</li><li>Múltiplos de 25 entregam um <strong>2º fator 5</strong>: <code>+⌊n/25⌋</code>.</li><li>Múltiplos de 125 entregam um <strong>3º fator 5</strong>: <code>+⌊n/125⌋</code>.</li></ol></div>' }
  };

  /* ---- 5. Torre de Hanói ---- */
  function simHanoi(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-hanoi'; card.setAttribute('data-sim-tema', 'Lógica');
    card.innerHTML = head('Lógica & Extremo', '5. Torre de Hanói', 'hanoi', 'Transfira todos os discos para a haste 3 sem colocar um maior sobre um menor. Clique em uma haste para pegar/soltar.') +
      '<div class="olim-sim-controles"><label>Discos: <input type="range" min="3" max="5" value="3" class="h-n"/> <strong class="h-nv">3</strong></label>' +
      '<button type="button" class="olim-btn play h-play">' + ICO_PLAY + '<span>Play: Solução ótima</span></button>' +
      '<button type="button" class="olim-btn discreto h-rst">Reiniciar</button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="h-cv" style="cursor:pointer;"></canvas></div>' +
      '<div class="olim-sim-status h-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.h-cv'), sl = card.querySelector('.h-n'), lb = card.querySelector('.h-nv'), st = card.querySelector('.h-st');
    var W = 760, H = 240, n = 3, pegs = [[], [], []], sel = -1, moves = 0;
    var cores = ['#1d4ed8', '#2563eb', '#0ea5e9', '#10b981', '#f59e0b'];

    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function reset(nn) {
      parar(); n = nn; lb.textContent = nn; sel = -1; moves = 0; pegs = [[], [], []];
      for (var d = nn; d >= 1; d--) pegs[0].push(d);
      draw();
    }
    function draw() {
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#cbd5e1'; rrect(ctx, 40, H - 40, W - 80, 12, 6); ctx.fill();
      var xs = [160, 380, 600];
      for (var p = 0; p < 3; p++) {
        ctx.fillStyle = sel === p ? c.main : '#64748b'; rrect(ctx, xs[p] - 5, 58, 10, H - 98, 5); ctx.fill();
        ctx.fillStyle = sel === p ? c.main : '#475569'; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Haste ' + (p + 1), xs[p], H - 14);
        pegs[p].forEach(function (d, idx) {
          var dw = 38 + d * 24, dy = H - 62 - idx * 24;
          if (sel === p && idx === pegs[p].length - 1) dy -= 18;
          ctx.fillStyle = cores[(d - 1) % cores.length];
          rrect(ctx, xs[p] - dw / 2, dy, dw, 21, 7); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = '800 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(String(d), xs[p], dy + 14);
        });
      }
      var opt = Math.pow(2, n) - 1;
      var ok = pegs[2].length === n;
      st.className = ok ? 'olim-sim-status alerta' : 'olim-sim-status';
      st.innerHTML = ok
        ? '<strong>Concluído!</strong> Você resolveu com <strong>' + moves + '</strong> movimentos (mínimo teórico: <strong>2<sup>' + n + '</sup> − 1 = ' + opt + '</strong>).'
        : 'Movimentos: <strong>' + moves + '</strong> • Mínimo possível para ' + n + ' discos: <strong>2<sup>' + n + '</sup> − 1 = ' + opt + '</strong>.';
      marca(ctx, W, H);
    }
    function resolver(k, a, b, c2, out) {
      if (k === 0) return; resolver(k - 1, a, c2, b, out); out.push([a, c2]); resolver(k - 1, b, a, c2, out);
    }
    cv.addEventListener('click', function (ev) {
      parar(); var rect = cv.getBoundingClientRect(), mx = (ev.clientX - rect.left) * (W / rect.width);
      var p = mx < 270 ? 0 : (mx < 490 ? 1 : 2);
      if (sel === -1) { if (pegs[p].length) sel = p; }
      else if (sel === p) sel = -1;
      else {
        var topS = pegs[sel][pegs[sel].length - 1], topD = pegs[p][pegs[p].length - 1];
        if (!topD || topS < topD) { pegs[p].push(pegs[sel].pop()); moves++; }
        sel = -1;
      }
      draw();
    });
    sl.addEventListener('input', function () { reset(parseInt(sl.value, 10)); });
    card.querySelector('.h-rst').addEventListener('click', function () { reset(n); });
    card.querySelector('.h-play').addEventListener('click', function () {
      reset(n); var seq = []; resolver(n, 0, 1, 2, seq); var i = 0;
      timer = setInterval(function () {
        if (i >= seq.length) { parar(); return; }
        var mv = seq[i++]; pegs[mv[1]].push(pegs[mv[0]].pop()); moves++; draw();
      }, n >= 5 ? 240 : 420);
    });
    reset(3);
  }

  /* ---- 6. Crivo de Eratóstenes ---- */
  function simCrivo(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-crivo'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML = head('Aritmética • Primos', '6. Crivo de Eratóstenes (1 a 100)', 'crivo', 'Elimine os múltiplos de cada primo e veja exatamente os 25 números primos até 100 sobreviverem.') +
      '<div class="olim-sim-controles">' +
        '<button type="button" class="olim-btn primario cr-p" data-p="2">Riscar ×2</button>' +
        '<button type="button" class="olim-btn cr-p" data-p="3">×3</button>' +
        '<button type="button" class="olim-btn cr-p" data-p="5">×5</button>' +
        '<button type="button" class="olim-btn cr-p" data-p="7">×7</button>' +
        '<button type="button" class="olim-btn play cr-play">' + ICO_PLAY + '<span>Play: Crivo completo</span></button>' +
        '<button type="button" class="olim-btn discreto cr-rst">Limpar</button>' +
      '</div><div class="olim-sim-canvas-wrap"><canvas class="cr-cv"></canvas></div><div class="olim-sim-status cr-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.cr-cv'), st = card.querySelector('.cr-st'), W = 760, H = 290, riscados = {};
    var coresP = { 2: '#bfdbfe', 3: '#fde68a', 5: '#bbf7d0', 7: '#ddd6fe' };
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function riscar(p) { for (var m = p * 2; m <= 100; m += p) if (!riscados[m]) riscados[m] = p; draw(); }
    function draw() {
      var ctx = prep(cv, W, H); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      var cw = 42, ch = 24, ox = 36, oy = 18;
      var vivos = 0;
      for (var n = 1; n <= 100; n++) {
        var r = Math.floor((n - 1) / 10), col = (n - 1) % 10, x = ox + col * (cw + 4), y = oy + r * (ch + 2);
        var rp = riscados[n];
        if (n >= 2 && !rp) vivos++;
        ctx.fillStyle = n === 1 ? '#e2e8f0' : (rp ? coresP[rp] : c.soft);
        rrect(ctx, x, y, cw, ch, 5); ctx.fill();
        ctx.strokeStyle = (!rp && n >= 2) ? c.main : 'transparent'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = n === 1 ? '#94a3b8' : (rp ? '#475569' : c.dark);
        ctx.font = '800 11px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(n), x + cw / 2, y + ch / 2 + 0.5);
      }
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Legenda do Crivo', 525, 42);
      [[2, '#bfdbfe'], [3, '#fde68a'], [5, '#bbf7d0'], [7, '#ddd6fe']].forEach(function (it, idx) {
        ctx.fillStyle = it[1]; rrect(ctx, 525, 60 + idx * 30, 22, 18, 4); ctx.fill();
        ctx.fillStyle = '#334155'; ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Múltiplos de ' + it[0], 556, 73 + idx * 30);
      });
      ctx.fillStyle = c.main; ctx.font = '800 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Sobreviventes ≥ 2: ' + vivos, 525, 206);
      st.innerHTML = vivos === 25
        ? '<strong>Crivo concluído!</strong> Restaram exatamente os <strong>25 números primos</strong> entre 1 e 100.'
        : 'Ainda há <strong>' + vivos + '</strong> candidatos ≥ 2. Basta riscar múltiplos de 2, 3, 5 e 7 (pois √100 = 10)!';
      marca(ctx, W, H);
    }
    card.querySelectorAll('.cr-p').forEach(function (b) { b.addEventListener('click', function () { parar(); riscar(parseInt(b.getAttribute('data-p'), 10)); }); });
    card.querySelector('.cr-play').addEventListener('click', function () {
      parar(); riscados = {}; draw(); var ps = [2, 3, 5, 7], idx = 0;
      timer = setInterval(function () { if (idx >= ps.length) { parar(); return; } riscar(ps[idx++]); }, 650);
    });
    card.querySelector('.cr-rst').addEventListener('click', function () { parar(); riscados = {}; draw(); });
    draw();
  }

  /* ---- 7. Algoritmo de Euclides (MDC Geométrico) ---- */
  function simEuclides(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-euclides'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML = head('Aritmética • MDC', '7. Algoritmo de Euclides Geométrico', 'euclides', 'Fatie um retângulo a × b em quadrados perfeitos: o lado do último quadrado é exatamente o MDC(a, b)!') +
      '<div class="olim-sim-controles"><label>a: <input type="range" min="12" max="84" value="48" class="e-a"/> <strong class="e-av">48</strong></label>' +
      '<label>b: <input type="range" min="6" max="54" value="18" class="e-b"/> <strong class="e-bv">18</strong></label>' +
      '<button type="button" class="olim-btn play e-play">' + ICO_PLAY + '<span>Play: Fatiar</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="e-cv"></canvas></div><div class="olim-sim-status e-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.e-cv'), sa = card.querySelector('.e-a'), sb = card.querySelector('.e-b');
    var la = card.querySelector('.e-av'), lb = card.querySelector('.e-bv'), st = card.querySelector('.e-st');
    var W = 760, H = 260, lim = 999;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function mdc(x, y) { while (y) { var t = x % y; x = y; y = t; } return x; }
    function draw() {
      var a = parseInt(sa.value, 10), b = parseInt(sb.value, 10); la.textContent = a; lb.textContent = b;
      var rw = Math.max(a, b), rh = Math.min(a, b);
      var esc = Math.min(480 / rw, 190 / rh), ox = 36, oy = 32;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.strokeRect(ox, oy, rw * esc, rh * esc);
      var x = 0, y = 0, remW = rw, remH = rh, cols = ['#dbeafe', '#fef3c7', '#dcfce7', '#ede9fe', '#fee2e2'];
      var passos = [], cnt = 0;
      while (remW > 0 && remH > 0 && cnt < lim && cnt < 40) {
        var sq = Math.min(remW, remH);
        ctx.fillStyle = cols[cnt % cols.length]; ctx.fillRect(ox + x * esc, oy + y * esc, sq * esc, sq * esc);
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4; ctx.strokeRect(ox + x * esc, oy + y * esc, sq * esc, sq * esc);
        if (sq * esc > 22) {
          ctx.fillStyle = '#0f172a'; ctx.font = '800 10.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(sq + '×' + sq, ox + (x + sq / 2) * esc, oy + (y + sq / 2) * esc);
        }
        passos.push(sq);
        if (remW >= remH) { x += sq; remW -= sq; } else { y += sq; remH -= sq; }
        cnt++;
      }
      var g = mdc(a, b);
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('MDC(' + a + ', ' + b + ') = ' + g, 548, 62);
      ctx.fillStyle = '#475569'; ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Quadrados desenhados: ' + cnt, 548, 92);
      ctx.fillText('Último quadrado: ' + (passos.length ? passos[passos.length - 1] : '—'), 548, 114);
      st.innerHTML = 'O retângulo <strong>' + rw + ' × ' + rh + '</strong> se divide exatamente em quadrados de lado <strong>' + g + ' × ' + g + '</strong> — portanto <strong>MDC(' + a + ', ' + b + ') = ' + g + '</strong>.';
      marca(ctx, W, H);
    }
    sa.addEventListener('input', function () { parar(); lim = 999; draw(); });
    sb.addEventListener('input', function () { parar(); lim = 999; draw(); });
    card.querySelector('.e-play').addEventListener('click', function () {
      parar(); lim = 0; draw();
      timer = setInterval(function () { lim++; draw(); if (lim > 22) { lim = 999; parar(); } }, 350);
    });
    draw();
  }

  /* ---- 8. Espiral de Ulam ---- */
  function simUlam(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-ulam'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML = head('Aritmética • Primos', '8. Espiral de Ulam (Diagonais de Primos)', 'ulam', 'Ao dispor os naturais em espiral e destacar os primos, surgem diagonais surpreendentes!') +
      '<div class="olim-sim-controles"><label>Tamanho: <input type="range" min="11" max="31" step="2" value="21" class="u-s"/> <strong class="u-sv">21×21</strong></label>' +
      '<button type="button" class="olim-btn play u-play">' + ICO_PLAY + '<span>Play: Construir espiral</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="u-cv"></canvas></div><div class="olim-sim-status u-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.u-cv'), sl = card.querySelector('.u-s'), lb = card.querySelector('.u-sv'), st = card.querySelector('.u-st');
    var W = 760, H = 300, maxShow = 9999;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var N = parseInt(sl.value, 10); lb.textContent = N + '×' + N;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var sz = Math.floor(260 / N), ox = 250, oy = (H - sz * N) / 2;
      var x = Math.floor(N / 2), y = Math.floor(N / 2), dx = 1, dy = 0, nP = 0, cur = 1;
      var len = 1, taken = 0, turns = 0;
      while (cur <= N * N && cur <= maxShow) {
        var isP2 = primo(cur); if (isP2) nP++;
        ctx.fillStyle = cur === 1 ? '#f59e0b' : (isP2 ? c.main : '#cbd5e1');
        ctx.beginPath(); ctx.arc(ox + x * sz + sz / 2, oy + y * sz + sz / 2, isP2 || cur === 1 ? Math.max(2.2, sz * 0.4) : Math.max(1, sz * 0.13), 0, Math.PI * 2); ctx.fill();
        x += dx; y += dy; cur++; taken++;
        if (taken === len) { taken = 0; var t = dx; dx = -dy; dy = t; turns++; if (turns % 2 === 0) len++; }
      }
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Primos visíveis: ' + nP, 32, 68);
      ctx.fillStyle = '#f59e0b'; ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText('● Centro = 1', 32, 98);
      ctx.fillStyle = c.main; ctx.fillText('● Número primo', 32, 120);
      st.innerHTML = 'Grade <strong>' + N + '×' + N + '</strong> (até <strong>' + (N * N) + '</strong>): <strong>' + nP + '</strong> números primos se alinham em diagonais!';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); maxShow = 9999; draw(); });
    card.querySelector('.u-play').addEventListener('click', function () {
      parar(); var N = parseInt(sl.value, 10), tot = N * N; maxShow = 1;
      timer = setInterval(function () { maxShow += Math.ceil(tot / 36); draw(); if (maxShow >= tot) { maxShow = 9999; parar(); } }, 50);
    });
    draw();
  }

  /* ---- 9. Conjectura de Collatz (3n + 1) ---- */
  function simCollatz(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-collatz'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML = head('Aritmética • Mistério Aberto', '9. Conjectura de Collatz (3n + 1)', 'collatz', 'Par divide por 2; ímpar faz 3n + 1. Observe a trajetória cartesiana até o ciclo 4 → 2 → 1!') +
      '<div class="olim-sim-controles"><label>Início (n): <input type="range" min="3" max="50" value="19" class="co-n"/> <strong class="co-nv">19</strong></label>' +
      '<button type="button" class="olim-btn play co-p27">' + ICO_PLAY + '<span>Play: Famoso 27</span></button>' +
      '<button type="button" class="olim-btn play co-p">' + ICO_PLAY + '<span>Play: Trajetória</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="co-cv"></canvas></div><div class="olim-sim-status co-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.co-cv'), sl = card.querySelector('.co-n'), lb = card.querySelector('.co-nv'), st = card.querySelector('.co-st');
    var W = 760, H = 260, lim = 999;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function seqCollatz(n) { var s = [n]; while (n !== 1 && s.length < 250) { n = (n % 2 === 0) ? (n / 2) : (3 * n + 1); s.push(n); } return s; }
    function draw() {
      var n = parseInt(sl.value, 10); lb.textContent = n;
      var s = seqCollatz(n), pico = Math.max.apply(null, s), padL = 62, padB = 38, padT = 24, padR = 32;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      // Malha quadriculada + ticks
      ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1;
      for (var gx = padL; gx <= W - padR; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, H - padB); ctx.stroke(); }
      for (var gy = padT; gy <= H - padB; gy += 32) { ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W - padR, gy); ctx.stroke(); }
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();
      ctx.fillStyle = '#475569'; ctx.font = '700 10px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(String(pico), padL - 8, padT + 4); ctx.fillText(String(Math.round(pico / 2)), padL - 8, (padT + H - padB) / 2); ctx.fillText('0', padL - 8, H - padB);
      ctx.textAlign = 'center'; ctx.fillText('0', padL, H - padB + 16); ctx.fillText(String(s.length - 1) + ' passos', W - padR - 22, H - padB + 16);

      var upto = Math.min(s.length, lim);
      ctx.strokeStyle = c.main; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var i = 0; i < upto; i++) {
        var px = padL + (i / Math.max(1, s.length - 1)) * (W - padL - padR);
        var py = H - padB - (s[i] / Math.max(1, pico)) * (H - padT - padB);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      st.innerHTML = 'Começando em <strong>' + n + '</strong>: <strong>' + (s.length - 1) + ' passos</strong> até chegar em 1 • Pico máximo: <strong>' + pico + '</strong>.';
      marca(ctx, W, H);
    }
    function animar(v) { parar(); sl.value = v; lim = 1; var tot = seqCollatz(v).length; timer = setInterval(function () { lim += 2; draw(); if (lim >= tot) { lim = 999; parar(); } }, 35); }
    sl.addEventListener('input', function () { parar(); lim = 999; draw(); });
    card.querySelector('.co-p27').addEventListener('click', function () { animar(27); });
    card.querySelector('.co-p').addEventListener('click', function () { animar(parseInt(sl.value, 10)); });
    draw();
  }

  /* ---- 10. Zeros de n! (Legendre) ---- */
  function simLegendre(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-legendre'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML = head('Aritmética • Fatoriais', '10. Zeros no Final de n! (Legendre)', 'legendre', 'Veja cada potência de 5 (5, 25 e 125) somando novos zeros à direita de n!.') +
      '<div class="olim-sim-controles"><label>n: <input type="range" min="5" max="150" value="50" class="lg-n"/> <strong class="lg-nv">50!</strong></label>' +
      '<button type="button" class="olim-btn play lg-play">' + ICO_PLAY + '<span>Play: 5! → 150!</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="lg-cv"></canvas></div><div class="olim-sim-status lg-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.lg-cv'), sl = card.querySelector('.lg-n'), lb = card.querySelector('.lg-nv'), st = card.querySelector('.lg-st');
    var W = 760, H = 220;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var n = parseInt(sl.value, 10); lb.textContent = n + '!';
      var z5 = Math.floor(n / 5), z25 = Math.floor(n / 25), z125 = Math.floor(n / 125), tot = z5 + z25 + z125;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var rows = [['⌊n / 5⌋', z5, c.main], ['⌊n / 25⌋', z25, '#f59e0b'], ['⌊n / 125⌋', z125, '#059669']];
      rows.forEach(function (rw, i) {
        var y = 38 + i * 52;
        ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(rw[0], 36, y + 18);
        ctx.fillStyle = '#e2e8f0'; rrect(ctx, 130, y, 470, 26, 8); ctx.fill();
        ctx.fillStyle = rw[2]; rrect(ctx, 130, y, Math.max(rw[1] ? 8 : 0, (rw[1] / 30) * 470), 26, 8); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('+' + rw[1], 618, y + 18);
      });
      ctx.fillStyle = c.dark; ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText('Total: ' + tot + ' zeros', W - 28, 30);
      st.innerHTML = 'O fatorial <strong>' + n + '!</strong> termina exatamente com <strong>' + tot + ' zeros</strong> (⌊' + n + '/5⌋=' + z5 + ' + ⌊' + n + '/25⌋=' + z25 + ' + ⌊' + n + '/125⌋=' + z125 + ').';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); draw(); });
    card.querySelector('.lg-play').addEventListener('click', function () {
      parar(); sl.value = 5;
      timer = setInterval(function () { var v = parseInt(sl.value, 10) + 5; if (v > 150) { parar(); return; } sl.value = v; draw(); }, 100);
    });
    draw();
  }

  global.CMAT_OLIMPICA_SIMS_B = {
    guias: GUIAS_B,
    iniciar: function (host) { simHanoi(host); simCrivo(host); simEuclides(host); simUlam(host); simCollatz(host); simLegendre(host); }
  };
})(window);
