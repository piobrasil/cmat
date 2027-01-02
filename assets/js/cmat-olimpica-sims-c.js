/* =========================================================================
   CMAT — Área Olímpica • Simulações 11–15 (Geometria & Provas Visuais)
   Cavalieri • Pitágoras • Soma dos Ímpares • Pick • Polígonos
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
  function head(cat, tit, gid, desc) {
    return '<div class="olim-sim-head"><span class="olim-pill serie">' + cat + '</span>' +
      '<div class="olim-sim-tit-row"><h3 class="olim-card-titulo">' + tit + '</h3>' +
      '<button type="button" class="olim-btn retorno" data-guia="' + gid + '">' + ICO_BOOK + '<span>Guia detalhado</span></button></div>' +
      '<p class="olim-card-enunciado" style="margin-top:0.2rem;">' + desc + '</p></div>';
  }

  var GUIAS_C = {
    cavalieri: { kicker: 'Geometria • Guia Detalhado', titulo: 'Triângulo Móvel sobre Paralelas', fig: 'sol-triangulo',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> deslizar o vértice P paralelamente à base AB nunca altera a altura h — logo, a <strong>área permanece idêntica</strong>!</div>' +
            '<div class="olim-guia-bloco"><h4>Demonstração</h4><ol><li>Fixe a base <code>b = 8</code>.</li><li>Como a reta superior é paralela à base, a distância perpendicular <code>h = 6</code> não muda para nenhum P.</li><li>Assim <code>Área = b · h / 2 = 24</code> em <em>todas</em> as posições!</li></ol></div>' },
    pitagoras: { kicker: 'Geometria • Guia Detalhado', titulo: 'Prova Visual de Pitágoras', fig: 'tec-pitagoras',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> os mesmos 4 triângulos retângulos dentro de um quadrado de lado <code>a + b</code> deixam livre ora <code>a² + b²</code>, ora <code>c²</code>!</div>' +
            '<div class="olim-guia-bloco"><h4>Por que isso prova o teorema?</h4><p>A área total do quadrado externo <code>(a + b)²</code> é fixa, e a área dos 4 triângulos coloridos não muda quando os deslizamos. Logo, a área em branco precisa ser exatamente igual: <strong><code>a² + b² = c²</code></strong>.</p></div>' },
    impares: { kicker: 'Provas Visuais • Guia Detalhado', titulo: 'Soma dos Primeiros Ímpares', fig: 'sol-impares',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> cada camada em forma de “L” adiciona exatamente o próximo número ímpar (<code>2k − 1</code>) e transforma o quadrado <code>(k−1)×(k−1)</code> em <code>k×k</code>!</div>' +
            '<div class="olim-sol-meta"><strong>Fórmula:</strong> <code>1 + 3 + 5 + … + (2n − 1) = n²</code>.</div>' },
    pick: { kicker: 'Geometria em Malha • Guia Detalhado', titulo: 'Teorema de Pick', fig: 'sol-pick',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> para qualquer polígono simples com vértices nos cruzamentos da malha, basta contar pontos internos (<strong>I</strong>) e da borda (<strong>B</strong>).</div>' +
            '<div class="olim-guia-bloco"><h4>Fórmula exata</h4><p><code>A = I + B/2 − 1</code>. Clique nos botões de polígono para comparar a contagem de pontos com a área geométrica real!</p></div>' },
    poligonos: { kicker: 'Polígonos • Guia Detalhado', titulo: 'Triangulação & Ângulos Internos', fig: 'sol-quad-hex',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> partindo de um único vértice, todo polígono convexo de <strong>n lados</strong> se divide em <strong>n − 2 triângulos</strong>.</div>' +
            '<div class="olim-guia-bloco"><h4>Fórmulas essenciais</h4><ul><li>Soma interna: <code>Sᵢ = (n − 2) · 180°</code></li><li>Ângulo interno regular: <code>180° − 360°/n</code></li><li>Diagonais: <code>n(n − 3) / 2</code></li></ul></div>' }
  };

  /* ---- 11. Cavalieri / Triângulo Móvel ---- */
  function simCavalieri(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-cavalieri'; card.setAttribute('data-sim-tema', 'Geometria');
    card.innerHTML = head('Geometria • Áreas', '11. Triângulo Móvel sobre Paralelas', 'cavalieri', 'Deslize o vértice P sobre a reta paralela e veja o formato mudar enquanto a área permanece cravada em 24!') +
      '<div class="olim-sim-controles"><label>Posição de P: <input type="range" min="40" max="700" value="340" class="cv-x"/></label>' +
      '<button type="button" class="olim-btn play cv-play">' + ICO_PLAY + '<span>Play: Varrer P</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="cv-cv"></canvas></div><div class="olim-sim-status cv-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.cv-cv'), sl = card.querySelector('.cv-x'), st = card.querySelector('.cv-st');
    var W = 760, H = 240, dir = 1;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var px = parseInt(sl.value, 10), ctx = prep(cv, W, H);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1;
      for (var gx = 20; gx < W; gx += 20) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (var gy = 20; gy < H; gy += 20) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(20, 56); ctx.lineTo(W - 20, 56); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, 176); ctx.lineTo(W - 20, 176); ctx.stroke();
      // Triângulo ABP (A=260, B=500 -> base = 8 unidades, h = 6 unidades)
      ctx.fillStyle = c.soft; ctx.beginPath(); ctx.moveTo(260, 176); ctx.lineTo(500, 176); ctx.lineTo(px, 56); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = c.main; ctx.lineWidth = 2.6; ctx.stroke();
      // Altura perpendicular
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(px, 56); ctx.lineTo(px, 176); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#d97706'; ctx.strokeRect(px, 166, 10, 10);
      ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(px, 56, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('P (móvel)', px, 40); ctx.fillText('A', 260, 196); ctx.fillText('B', 500, 196); ctx.fillText('base = 8', 380, 196);
      ctx.fillStyle = '#b45309'; ctx.fillText('h = 6', px + 26, 118);
      st.innerHTML = 'Base = <strong>8</strong> • Altura = <strong>6</strong> • Área = <strong>(8 × 6) ÷ 2 = 24</strong> — independente da posição de P!';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); draw(); });
    card.querySelector('.cv-play').addEventListener('click', function () {
      if (timer) { parar(); return; }
      timer = setInterval(function () {
        var v = parseInt(sl.value, 10) + dir * 14;
        if (v >= 690) dir = -1; if (v <= 50) dir = 1;
        sl.value = v; draw();
      }, 45);
    });
    draw();
  }

  /* ---- 12. Prova Visual de Pitágoras ---- */
  function simPitagoras(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-pitagoras'; card.setAttribute('data-sim-tema', 'Geometria');
    card.innerHTML = head('Geometria • Teorema', '12. Prova Visual de Pitágoras (a² + b² = c²)', 'pitagoras', 'Deslize para reorganizar os 4 triângulos retângulos dentro do quadrado (a + b)² e enxergar c² = a² + b²!') +
      '<div class="olim-sim-controles"><label>Rearranjo: <input type="range" min="0" max="100" value="0" class="pt-t"/> <strong class="pt-tv">a² + b²</strong></label>' +
      '<button type="button" class="olim-btn play pt-play">' + ICO_PLAY + '<span>Play: Demonstrar</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="pt-cv"></canvas></div><div class="olim-sim-status pt-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.pt-cv'), sl = card.querySelector('.pt-t'), lb = card.querySelector('.pt-tv'), st = card.querySelector('.pt-st');
    var W = 760, H = 260;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var t = parseInt(sl.value, 10) / 100, ctx = prep(cv, W, H);
      lb.textContent = t < 0.5 ? 'a² + b²' : 'c²';
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var a = 68, b = 120, S = a + b, ox1 = 110, ox2 = 460, oy = 36;
      // Esquerda: quadrado com a^2 + b^2
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.fillRect(ox1, oy, S, S); ctx.strokeRect(ox1, oy, S, S);
      ctx.fillStyle = '#dbeafe'; ctx.fillRect(ox1, oy, a, a);
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(ox1 + a, oy + a, b, b);
      // 4 triângulos formando 2 retângulos
      ctx.fillStyle = c.main; ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.moveTo(ox1 + a, oy); ctx.lineTo(ox1 + S, oy); ctx.lineTo(ox1 + a, oy + a); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ox1 + S, oy); ctx.lineTo(ox1 + S, oy + a); ctx.lineTo(ox1 + a, oy + a); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ox1, oy + a); ctx.lineTo(ox1 + a, oy + a); ctx.lineTo(ox1, oy + S); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ox1 + a, oy + a); ctx.lineTo(ox1 + a, oy + S); ctx.lineTo(ox1, oy + S); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('a²', ox1 + a / 2, oy + a / 2 + 4); ctx.fillText('b²', ox1 + a + b / 2, oy + a + b / 2 + 4);

      // Direita: quadrado com c^2 (fade/escala suave com t)
      ctx.globalAlpha = 0.25 + 0.75 * t;
      ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.fillRect(ox2, oy, S, S); ctx.strokeRect(ox2, oy, S, S);
      ctx.fillStyle = c.main; ctx.globalAlpha = (0.25 + 0.75 * t) * 0.72;
      ctx.beginPath(); ctx.moveTo(ox2, oy); ctx.lineTo(ox2 + b, oy); ctx.lineTo(ox2, oy + a); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ox2 + b, oy); ctx.lineTo(ox2 + S, oy); ctx.lineTo(ox2 + S, oy + b); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ox2 + S, oy + b); ctx.lineTo(ox2 + S, oy + S); ctx.lineTo(ox2 + a, oy + S); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(ox2 + a, oy + S); ctx.lineTo(ox2, oy + S); ctx.lineTo(ox2, oy + a); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.25 + 0.75 * t;
      ctx.fillStyle = '#065f46'; ctx.font = '900 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('c²', ox2 + S / 2, oy + S / 2 + 6);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0f172a'; ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText('=', 378, oy + S / 2 + 8);
      st.innerHTML = 'Os mesmos <strong>4 triângulos retângulos</strong> nos dois quadrados de lado (a + b) provam visualmente: <strong>a² + b² = c²</strong>!';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); draw(); });
    card.querySelector('.pt-play').addEventListener('click', function () {
      parar(); sl.value = 0; draw();
      timer = setInterval(function () { var v = parseInt(sl.value, 10) + 4; if (v >= 100) { sl.value = 100; draw(); parar(); return; } sl.value = v; draw(); }, 45);
    });
    draw();
  }

  /* ---- 13. Soma dos Ímpares ---- */
  function simImpares(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-impares'; card.setAttribute('data-sim-tema', 'Geometria');
    card.innerHTML = head('Prova Visual • Álgebra', '13. Soma dos Ímpares (1 + 3 + 5 + … = n²)', 'impares', 'Empilhe camadas em formato de “L” e observe cada nova soma formar exatamente um quadrado perfeito!') +
      '<div class="olim-sim-controles"><label>Camadas (n): <input type="range" min="1" max="8" value="5" class="im-n"/> <strong class="im-nv">5</strong></label>' +
      '<button type="button" class="olim-btn play im-play">' + ICO_PLAY + '<span>Play: Empilhar</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="im-cv"></canvas></div><div class="olim-sim-status im-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.im-cv'), sl = card.querySelector('.im-n'), lb = card.querySelector('.im-nv'), st = card.querySelector('.im-st');
    var W = 760, H = 246, cols = ['#1d4ed8', '#3b82f6', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#0f172a'];
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var n = parseInt(sl.value, 10); lb.textContent = n;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var sz = 24, ox = 86, oy = H - 28 - n * sz;
      for (var k = n; k >= 1; k--) {
        ctx.fillStyle = cols[(k - 1) % cols.length];
        ctx.fillRect(ox, oy + (n - k) * sz, k * sz, k * sz);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6;
        for (var r = 0; r < k; r++) for (var col = 0; col < k; col++) {
          ctx.strokeRect(ox + col * sz, oy + (n - k) * sz + r * sz, sz, sz);
        }
      }
      var terms = []; for (var j = 1; j <= n; j++) terms.push(2 * j - 1);
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(terms.join(' + '), 330, 102);
      ctx.fillStyle = c.main; ctx.font = '900 22px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('= ' + n + '² = ' + (n * n), 330, 144);
      st.innerHTML = 'Com <strong>' + n + '</strong> números ímpares (até ' + (2 * n - 1) + '), formamos exatamente um quadrado <strong>' + n + ' × ' + n + ' = ' + (n * n) + '</strong>!';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); draw(); });
    card.querySelector('.im-play').addEventListener('click', function () {
      parar(); sl.value = 1; draw();
      timer = setInterval(function () { var v = parseInt(sl.value, 10) + 1; if (v > 8) { parar(); return; } sl.value = v; draw(); }, 500);
    });
    draw();
  }

  /* ---- 14. Teorema de Pick ---- */
  function simPick(host) {
    var c = cs(), card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-pick'; card.setAttribute('data-sim-tema', 'Geometria');
    card.innerHTML = head('Geometria • Malha', '14. Teorema de Pick (A = I + B/2 − 1)', 'pick', 'Compare 3 polígonos sobre malha quadriculada e veja a fórmula de Pick acertar a área sem fórmulas de altura!') +
      '<div class="olim-sim-controles">' +
        '<button type="button" class="olim-btn primario pk-btn" data-pk="quad">Quadrado 3×3</button>' +
        '<button type="button" class="olim-btn pk-btn" data-pk="tri">Triângulo</button>' +
        '<button type="button" class="olim-btn pk-btn" data-pk="seta">Polígono em L</button>' +
      '</div><div class="olim-sim-canvas-wrap"><canvas class="pk-cv"></canvas></div><div class="olim-sim-status pk-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.pk-cv'), st = card.querySelector('.pk-st'), W = 760, H = 250;
    var SHAPES = {
      quad: { nome: 'Quadrado 3×3', pts: [[1, 1], [4, 1], [4, 4], [1, 4]], I: 4, B: 12 },
      tri:  { nome: 'Triângulo reto 4×3', pts: [[1, 1], [5, 1], [1, 4]], I: 3, B: 8 },
      seta: { nome: 'Polígono em L', pts: [[1, 1], [5, 1], [5, 2], [3, 2], [3, 4], [1, 4]], I: 2, B: 14 }
    };
    var atual = 'quad';
    function draw() {
      var sh = SHAPES[atual], ctx = prep(cv, W, H);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      var sz = 38, ox = 80, oy = 32;
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1;
      for (var gx = 0; gx <= 7; gx++) { ctx.beginPath(); ctx.moveTo(ox + gx * sz, oy); ctx.lineTo(ox + gx * sz, oy + 5 * sz); ctx.stroke(); }
      for (var gy = 0; gy <= 5; gy++) { ctx.beginPath(); ctx.moveTo(ox, oy + gy * sz); ctx.lineTo(ox + 7 * sz, oy + gy * sz); ctx.stroke(); }
      ctx.fillStyle = c.soft; ctx.beginPath();
      sh.pts.forEach(function (pt, i) { var px = ox + pt[0] * sz, py = oy + (5 - pt[1]) * sz; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = c.main; ctx.lineWidth = 2.6; ctx.stroke();
      for (var gx2 = 0; gx2 <= 7; gx2++) for (var gy2 = 0; gy2 <= 5; gy2++) {
        ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(ox + gx2 * sz, oy + gy2 * sz, 2.5, 0, Math.PI * 2); ctx.fill();
      }
      var A = sh.I + sh.B / 2 - 1;
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(sh.nome, 410, 62);
      ctx.font = '700 13.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillStyle = '#334155';
      ctx.fillText('Internos (I) = ' + sh.I, 410, 102);
      ctx.fillText('Borda (B) = ' + sh.B, 410, 128);
      ctx.fillStyle = c.main; ctx.font = '900 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('A = ' + sh.I + ' + ' + sh.B + '/2 − 1 = ' + A, 410, 168);
      st.innerHTML = '<strong>' + sh.nome + ':</strong> I = <strong>' + sh.I + '</strong>, B = <strong>' + sh.B + '</strong> ⇒ Área exata = <strong>' + A + ' quadradinhos</strong>!';
      marca(ctx, W, H);
    }
    card.querySelectorAll('.pk-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        card.querySelectorAll('.pk-btn').forEach(function (x) { x.classList.remove('primario'); });
        b.classList.add('primario'); atual = b.getAttribute('data-pk'); draw();
      });
    });
    draw();
  }

  /* ---- 15. Ângulos em Polígonos Regulares ---- */
  function simPoligonos(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-poligonos'; card.setAttribute('data-sim-tema', 'Geometria');
    card.innerHTML = head('Geometria • Polígonos', '15. Triangulação & Ângulos Regulares', 'poligonos', 'Veja todo polígono de n lados ser fatiado em n − 2 triângulos e descubra ângulo interno, externo e diagonais!') +
      '<div class="olim-sim-controles"><label>Lados (n): <input type="range" min="3" max="12" value="6" class="po-n"/> <strong class="po-nv">6</strong></label>' +
      '<button type="button" class="olim-btn play po-play">' + ICO_PLAY + '<span>Play: 3 → 12 lados</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="po-cv"></canvas></div><div class="olim-sim-status po-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.po-cv'), sl = card.querySelector('.po-n'), lb = card.querySelector('.po-nv'), st = card.querySelector('.po-st');
    var W = 760, H = 250;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var n = parseInt(sl.value, 10); lb.textContent = n;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var cx = 200, cy = 125, R = 90, pts = [];
      for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (i * 2 * Math.PI) / n; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      ctx.fillStyle = c.soft; ctx.beginPath();
      pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = c.main; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 3]);
      for (var k = 2; k < n - 1; k++) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[k][0], pts[k][1]); ctx.stroke(); }
      ctx.setLineDash([]);
      var si = (n - 2) * 180, ai = si / n, ae = 360 / n, dg = (n * (n - 3)) / 2;
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Polígono regular de ' + n + ' lados', 360, 62);
      ctx.font = '700 13px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillStyle = '#334155';
      ctx.fillText('Triângulos (n − 2): ' + (n - 2), 360, 96);
      ctx.fillText('Soma interna: ' + si + '°', 360, 122);
      ctx.fillText('Ângulo interno: ' + ai.toFixed(1).replace('.0', '') + '°', 360, 148);
      ctx.fillText('Ângulo externo: ' + ae.toFixed(1).replace('.0', '') + '°', 360, 174);
      ctx.fillText('Diagonais: ' + dg, 360, 200);
      st.innerHTML = 'Fatiado em <strong>' + (n - 2) + ' triângulos</strong> ⇒ soma interna <strong>' + si + '°</strong> e <strong>' + dg + ' diagonais</strong>.';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); draw(); });
    card.querySelector('.po-play').addEventListener('click', function () {
      parar(); sl.value = 3; draw();
      timer = setInterval(function () { var v = parseInt(sl.value, 10) + 1; if (v > 12) { parar(); return; } sl.value = v; draw(); }, 550);
    });
    draw();
  }

  global.CMAT_OLIMPICA_SIMS_C = {
    guias: GUIAS_C,
    iniciar: function (host) { simCavalieri(host); simPitagoras(host); simImpares(host); simPick(host); simPoligonos(host); }
  };
})(window);
