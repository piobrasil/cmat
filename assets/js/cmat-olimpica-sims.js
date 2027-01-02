/* =========================================================================
   CMAT — Área Olímpica • 4 Simulações Interativas (Arte Vetorial + Play)
   - Botão "Guia detalhado" logo ao lado do título de cada simulação
   - 2 exemplos animados com ▶ Play por simulação
   - Guias completos com Ideia central, prova, verificação, armadilha e figura SVG
   ========================================================================= */
(function (global) {
  'use strict';

  var ICO_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>';
  var ICO_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';

  function corSerie() {
    var s = document.body.getAttribute('data-serie') || '9ano';
    if (s === '8ano') return { main: '#059669', soft: '#ecfdf5', borda: '#a7f3d0', dark: '#065f46' };
    if (s === '7ano') return { main: '#7c3aed', soft: '#f5f3ff', borda: '#ddd6fe', dark: '#5b21b6' };
    return { main: '#1d4ed8', soft: '#eff6ff', borda: '#bfdbfe', dark: '#1e3a8a' };
  }

  function marca(ctx, w, h, cor) {
    ctx.save();
    ctx.font = '600 10px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = cor || '#94a3b8';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', w - 12, h - 8);
    ctx.restore();
  }

  function prepararCanvas(canvas, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else { ctx.rect(x, y, w, h); }
  }

  /* ==================== GUIAS DETALHADOS (MESMO PADRÃO DOS PROBLEMAS) ==================== */
  var GUIAS = {
    pombos: {
      kicker: 'Lógica & Contagem • Guia Detalhado',
      titulo: 'Princípio da Casa dos Pombos (Dirichlet)',
      fig: 'sol-pombos',
      html:
        '<div class="olim-sol-ideia"><strong>Ideia central:</strong> sempre que você distribuir mais objetos (<em>pombos</em>) do que grupos (<em>gaiolas</em>), pelo menos um grupo recebe <strong>2 ou mais</strong> objetos — não importa a estratégia usada.</div>' +
        '<div class="olim-guia-bloco"><h4>Demonstração guiada (por absurdo)</h4><ol><li>Imagine que existam <strong>k</strong> gaiolas e <strong>k + 1</strong> pombos.</li><li>Suponha que <em>nenhuma</em> gaiola tivesse 2 pombos — isto é, cada uma abrigasse no máximo <strong>1 pombo</strong>.</li><li>Somando as capacidades máximas, caberiam apenas <strong>k · 1 = k</strong> pombos.</li><li>Mas temos <strong>k + 1</strong> pombos — contradição! Logo, ao menos uma gaiola tem <strong>≥ 2 pombos</strong>.</li><li>Forma geral: com <strong>n</strong> pombos em <strong>k</strong> gaiolas, alguma gaiola recebe ao menos <strong>⌈n/k⌉</strong> pombos.</li></ol></div>' +
        '<div class="olim-sol-meta"><strong>Exemplos animados acima:</strong> clique em <em>Play: Pior caso</em> (ocupa 1 por gaiola até a colisão inevitável) ou em <em>Play: 8 em 7 dias</em> (garante duas pessoas nascidas no mesmo dia da semana!).</div>' +
        '<div class="olim-sol-armadilha"><strong>Armadilha comum:</strong> confundir “probabilidade alta” com “certeza absoluta”. Na OBMEP, <em>garantir</em> exige vencer até o pior cenário possível.</div>'
    },
    paridade: {
      kicker: 'Invariantes & Coloração • Guia Detalhado',
      titulo: 'Tabuleiro Mutilado & Dominós (Paridade)',
      fig: 'sol-tabuleiro',
      html:
        '<div class="olim-sol-ideia"><strong>Ideia central:</strong> colorir o tabuleiro como xadrez transforma uma contagem impossível (milhões de arranjos!) em uma comparação imediata entre duas quantidades.</div>' +
        '<div class="olim-guia-bloco"><h4>Demonstração guiada</h4><ol><li>O tabuleiro 8×8 possui exatamente <strong>32 casas claras</strong> e <strong>32 casas escuras</strong>.</li><li>Cada dominó 2×1 cobre duas casas vizinhas — obrigatoriamente <strong>1 clara + 1 escura</strong>.</li><li>Portanto, qualquer região coberta por <em>d</em> dominós deve conter exatamente <strong>d claras e d escuras</strong> (invariante 1:1).</li><li>Dois cantos <em>opostos</em> têm sempre a <strong>mesma cor</strong>. Removê-los deixa <strong>32 claras e 30 escuras</strong> — violando o invariante!</li><li>Logo, é <strong>impossível</strong> cobrir as 62 casas restantes.</li></ol></div>' +
        '<div class="olim-sol-meta"><strong>Exemplos animados acima:</strong> clique em <em>Play: Travamento (opostos)</em> para ver os dominós preenchendo até sobrarem 2 casas da mesma cor isoladas, e depois teste <em>Play: Cantos vizinhos</em> (paridade 31 = 31!).</div>' +
        '<div class="olim-sol-armadilha"><strong>Armadilha comum:</strong> olhar apenas se o total de casas (62) é par. O total ser par é <em>necessário</em>, mas não <em>suficiente</em>.</div>'
    },
    caminhos: {
      kicker: 'Contagem & Plano Cartesiano • Guia Detalhado',
      titulo: 'Caminhos em Grade & Triângulo de Pascal',
      fig: 'sol-grade',
      html:
        '<div class="olim-sol-ideia"><strong>Ideia central:</strong> conte um vértice de cada vez somando apenas quem chega pela <strong>esquerda</strong> e por <strong>baixo</strong>.</div>' +
        '<div class="olim-guia-bloco"><h4>Demonstração guiada</h4><ol><li>Como só valem passos para a direita (→) e para cima (↑), há exatamente duas entradas para qualquer vértice interno <strong>(x, y)</strong>: vindo de <strong>(x−1, y)</strong> ou de <strong>(x, y−1)</strong>.</li><li>Esses dois grupos nunca se repetem (têm últimos passos diferentes!).</li><li>Logo: <code>N(x, y) = N(x−1, y) + N(x, y−1)</code> — exatamente a regra do <strong>Triângulo de Pascal</strong>.</li><li>Se houver um obstáculo em um vértice, simplesmente fixamos <code>N = 0</code> nele e continuamos somando!</li></ol></div>' +
        '<div class="olim-sol-meta"><strong>Exemplos animados acima:</strong> use <em>Play: Preencher Pascal</em> para ver cada soma aparecer diagonal por diagonal, e <em>Play: Caminhada A → B</em> para acompanhar um trajeto completo.</div>' +
        '<div class="olim-sol-armadilha"><strong>Armadilha comum:</strong> contar o número de quadradinhos da grade em vez do número de vértices e passos.</div>'
    },
    relogio: {
      kicker: 'Aritmética Modular • Guia Detalhado',
      titulo: 'Relógio Modular & Arte das Cordas',
      fig: 'sol-ciclo-7',
      html:
        '<div class="olim-sol-ideia"><strong>Ideia central:</strong> na divisão euclidiana <code>n = q · m + r</code>, o quociente <strong>q</strong> conta voltas completas e só o resto <strong>r</strong> define a posição final.</div>' +
        '<div class="olim-guia-bloco"><h4>Demonstração guiada</h4><ol><li>Em um ciclo de tamanho <strong>m</strong>, somar <strong>m</strong> devolve você ao mesmo ponto — por isso <code>100 ≡ 2 (mod 7)</code>.</li><li>Para potências grandes como <code>7<sup>2027</sup></code>, calculamos o ciclo dos restos: <strong>(7, 9, 3, 1)</strong> tem período <strong>4</strong>.</li><li>Dividindo o expoente por 4: <code>2027 = 506 × 4 + 3</code> → resto 3 → 3º termo = <strong>3</strong>!</li><li>No modo <strong>Arte Modular</strong>, ligamos cada ponto <code>i</code> ao ponto <code>(k · i) mod m</code> — revelando cardioides (k=2) e nefroides (k=3)!</li></ol></div>' +
        '<div class="olim-sol-meta"><strong>Exemplos animados acima:</strong> clique em <em>Play: 100 dias (mod 7)</em> para ver o ponteiro girando até o resto 2, ou em <em>Play: Evoluir k (2→6)</em> na Arte Modular!</div>' +
        '<div class="olim-sol-armadilha"><strong>Armadilha comum:</strong> quando o resto dá 0 em ciclos de potências (ex.: <code>7<sup>4</sup></code>), lembre que é a <strong>última posição</strong> do ciclo (1), não a posição 0!</div>'
    }
  };

  function abrirGuia(id) {
    var g = GUIAS[id]
      || (global.CMAT_OLIMPICA_SIMS_B && global.CMAT_OLIMPICA_SIMS_B.guias[id])
      || (global.CMAT_OLIMPICA_SIMS_C && global.CMAT_OLIMPICA_SIMS_C.guias[id])
      || (global.CMAT_OLIMPICA_SIMS_D && global.CMAT_OLIMPICA_SIMS_D.guias[id]);
    var fundo = document.getElementById('olim-guia-fundo');
    if (!g || !fundo) return;
    document.getElementById('olim-guia-kicker').textContent = g.kicker;
    document.getElementById('olim-guia-titulo').textContent = g.titulo;
    var figHtml = (g.fig && global.CMAT_OLIMPICA_FIGS) ? '<div class="olim-sol-fig" style="margin-bottom:0.75rem;">' + global.CMAT_OLIMPICA_FIGS.render(g.fig) + '</div>' : '';
    document.getElementById('olim-guia-corpo').innerHTML = figHtml + g.html;
    fundo.classList.add('aberto');
    document.body.style.overflow = 'hidden';
  }

  function fecharGuia() {
    var fundo = document.getElementById('olim-guia-fundo');
    if (fundo) fundo.classList.remove('aberto');
    document.body.style.overflow = '';
  }

  function cabecalhoSim(pill, titulo, guiaId, desc) {
    return '<div class="olim-sim-head">' +
      '<span class="olim-pill serie">' + pill + '</span>' +
      '<div class="olim-sim-tit-row">' +
        '<h3 class="olim-card-titulo">' + titulo + '</h3>' +
        '<button type="button" class="olim-btn retorno" data-guia="' + guiaId + '">' + ICO_BOOK + '<span>Guia detalhado</span></button>' +
      '</div>' +
      '<p class="olim-card-enunciado" style="margin-top:0.22rem;">' + desc + '</p>' +
    '</div>';
  }

  /* ==================== SIM 1: CASA DOS POMBOS ==================== */
  function desenharPombo(ctx, x, y, destaque, escala) {
    var s = escala || 1;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)'; ctx.beginPath(); ctx.ellipse(0, 10, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = destaque ? '#b45309' : '#1e40af'; ctx.beginPath(); ctx.moveTo(-6, 2); ctx.lineTo(-15, -3); ctx.lineTo(-13, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = destaque ? '#f59e0b' : '#3b82f6'; ctx.beginPath(); ctx.ellipse(0, 2, 10, 7.5, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = destaque ? '#fcd34d' : '#93c5fd'; ctx.beginPath(); ctx.ellipse(-1.5, 3, 5.5, 3.6, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = destaque ? '#d97706' : '#2563eb'; ctx.beginPath(); ctx.arc(7, -4.5, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.moveTo(11.5, -5.5); ctx.lineTo(16.5, -3.5); ctx.lineTo(11.5, -1.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(8.6, -5.4, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(9.0, -5.4, 0.75, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function montarSimPombos(host) {
    var cs = corSerie(), timer = null;
    var card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-pombos'; card.setAttribute('data-sim-tema', 'Lógica');
    card.innerHTML =
      cabecalhoSim('Lógica & Contagem', '1. Casa dos Pombos Interativa', 'pombos', 'Solte aves nos pombais ou rode uma animação guiada para ver a repetição virar certeza.') +
      '<div class="olim-sim-controles">' +
        '<label>Pombais (k): <input type="range" min="2" max="7" value="4" class="p-k" /> <strong class="p-k-val">4</strong></label>' +
        '<button type="button" class="olim-btn primario p-add">+1 pombo</button>' +
        '<button type="button" class="olim-btn play p-play1">' + ICO_PLAY + '<span>Play: Pior caso</span></button>' +
        '<button type="button" class="olim-btn play p-play2">' + ICO_PLAY + '<span>Play: 8 em 7 dias</span></button>' +
        '<button type="button" class="olim-btn discreto p-reset">Limpar</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="p-canvas"></canvas></div>' +
      '<div class="olim-sim-status p-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.p-canvas'), slK = card.querySelector('.p-k'), lblK = card.querySelector('.p-k-val'), status = card.querySelector('.p-status');
    var W = 760, H = 264, k = 4, caixas = [0, 0, 0, 0], nomesDias = null;

    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function reset(nk, dias) { parar(); k = nk; slK.value = k; lblK.textContent = String(k); nomesDias = dias || null; caixas = []; for (var i = 0; i < k; i++) caixas.push(0); desenhar(); }

    function desenhar() {
      var ctx = prepararCanvas(canvas, W, H);
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f8fafc'); bg.addColorStop(1, '#eef2f7');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, H - 30, W, 30);

      var pad = 26, gap = 12, bw = (W - pad * 2 - gap * (k - 1)) / k, bh = 146, by = 66, maxBox = 0, total = 0;
      caixas.forEach(function (v) { if (v > maxBox) maxBox = v; total += v; });

      for (var i = 0; i < k; i++) {
        var bx = pad + i * (bw + gap), qtd = caixas[i], col = qtd >= 2;
        ctx.fillStyle = 'rgba(15,23,42,0.06)'; rrect(ctx, bx + 4, by + 6, bw, bh, 12); ctx.fill();
        ctx.fillStyle = col ? '#fffbeb' : '#ffffff'; ctx.strokeStyle = col ? '#d97706' : '#cbd5e1'; ctx.lineWidth = col ? 2.4 : 1.5;
        rrect(ctx, bx, by, bw, bh, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col ? '#d97706' : cs.main;
        ctx.beginPath(); ctx.moveTo(bx - 5, by + 4); ctx.lineTo(bx + bw / 2, by - 28); ctx.lineTo(bx + bw + 5, by + 4); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '800 10.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(nomesDias ? nomesDias[i] : String(i + 1), bx + bw / 2, by - 7);
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
        [18, 62, 104].forEach(function (dy) { ctx.beginPath(); ctx.moveTo(bx + 10, by + bh - dy); ctx.lineTo(bx + bw - 10, by + bh - dy); ctx.stroke(); });
        var porL = bw > 105 ? 2 : 1;
        for (var j = 0; j < qtd; j++) {
          var row = Math.floor(j / porL), cc = j % porL;
          if (row > 2) continue;
          desenharPombo(ctx, porL === 1 ? bx + bw / 2 : bx + bw * (cc === 0 ? 0.34 : 0.66), by + bh - 30 - row * 42, j >= 1, bw < 92 ? 0.8 : 0.94);
        }
        ctx.fillStyle = col ? '#fef3c7' : '#f1f5f9'; rrect(ctx, bx + bw / 2 - 21, by + bh + 6, 42, 18, 9); ctx.fill();
        ctx.fillStyle = col ? '#b45309' : '#334155'; ctx.font = '800 10px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(qtd + (qtd === 1 ? ' ave' : ' aves'), bx + bw / 2, by + bh + 18);
      }

      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Total: ' + total + ' pombo(s)  •  ' + k + ' pombais', 26, 24);

      var min = total === 0 ? 0 : Math.ceil(total / k);
      if (maxBox >= 2) {
        status.className = 'olim-sim-status alerta';
        status.innerHTML = '<strong>Colisão garantida!</strong> Com <strong>' + total + '</strong> em <strong>' + k + '</strong>, algum pombal tem pelo menos <strong>⌈' + total + '/' + k + '⌉ = ' + min + '</strong>.';
      } else {
        status.className = 'olim-sim-status';
        status.innerHTML = 'Sem repetição ainda (máximo: <strong>' + maxBox + '</strong>). Faltam <strong>' + Math.max(0, k + 1 - total) + '</strong> para garantir colisão.';
      }
      marca(ctx, W, H, '#64748b');
    }

    function animarPiorCaso(nk, dias) {
      reset(nk, dias);
      var passo = 0;
      timer = setInterval(function () {
        if (passo < k) caixas[passo]++;
        else { caixas[Math.floor(Math.random() * k)]++; parar(); }
        desenhar();
        passo++;
      }, 480);
    }

    slK.addEventListener('input', function () { reset(parseInt(slK.value, 10)); });
    card.querySelector('.p-add').addEventListener('click', function () { parar(); caixas[Math.floor(Math.random() * k)]++; desenhar(); });
    card.querySelector('.p-play1').addEventListener('click', function () { animarPiorCaso(k, null); });
    card.querySelector('.p-play2').addEventListener('click', function () { animarPiorCaso(7, ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM']); });
    card.querySelector('.p-reset').addEventListener('click', function () { reset(k); });
    reset(4);
  }

  /* ==================== SIM 2: TABULEIRO DE PARIDADE ==================== */
  function montarSimParidade(host) {
    var cs = corSerie(), timer = null;
    var card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-paridade'; card.setAttribute('data-sim-tema', 'Lógica');
    card.innerHTML =
      cabecalhoSim('Invariantes & Coloração', '2. Tabuleiro Mutilado & Dominós', 'paridade', 'Encaixe dominós 2×1 manualmente ou dê Play para ver o invariante travar o tabuleiro.') +
      '<div class="olim-sim-controles">' +
        '<button type="button" class="olim-btn primario t-modo-dom">Dominó 2×1</button>' +
        '<button type="button" class="olim-btn t-modo-rem">Remover casa</button>' +
        '<button type="button" class="olim-btn play t-play-op">' + ICO_PLAY + '<span>Play: Cantos opostos</span></button>' +
        '<button type="button" class="olim-btn play t-play-viz">' + ICO_PLAY + '<span>Play: Cantos vizinhos</span></button>' +
        '<button type="button" class="olim-btn discreto t-reset">Restaurar</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="t-canvas" style="cursor:pointer;"></canvas></div>' +
      '<div class="olim-sim-status t-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.t-canvas'), status = card.querySelector('.t-status');
    var btnDom = card.querySelector('.t-modo-dom'), btnRem = card.querySelector('.t-modo-rem');
    var N = 8, sz = 36, W = 760, H = N * sz + 64, modo = 'domino', removidas = {}, dominos = [], sel = null;

    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function key(r, c) { return r + ',' + c; }
    function ocupado(r, c) { return dominos.some(function (d) { return (d[0] === r && d[1] === c) || (d[2] === r && d[3] === c); }); }
    function atualizarBotoes() { btnDom.classList.toggle('primario', modo === 'domino'); btnRem.classList.toggle('primario', modo === 'remover'); }

    function desenhar() {
      var ctx = prepararCanvas(canvas, W, H);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var bx = 56, by = 26, bw = N * sz;
      ctx.fillStyle = 'rgba(15,23,42,0.1)'; rrect(ctx, bx - 6, by - 2, bw + 18, bw + 18, 14); ctx.fill();
      ctx.fillStyle = '#1e293b'; rrect(ctx, bx - 8, by - 8, bw + 16, bw + 16, 12); ctx.fill();

      var claras = 0, escuras = 0;
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
        var x = bx + c * sz, y = by + r * sz, escura = (r + c) % 2 === 0;
        if (removidas[key(r, c)]) {
          ctx.fillStyle = '#fef2f2'; ctx.fillRect(x, y, sz, sz);
          ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(x + 9, y + 9); ctx.lineTo(x + sz - 9, y + sz - 9); ctx.moveTo(x + sz - 9, y + 9); ctx.lineTo(x + 9, y + sz - 9); ctx.stroke();
        } else {
          if (escura) escuras++; else claras++;
          ctx.fillStyle = escura ? '#334155' : '#ffffff'; ctx.fillRect(x, y, sz, sz);
        }
        if (sel && sel[0] === r && sel[1] === c) { ctx.strokeStyle = cs.main; ctx.lineWidth = 3; ctx.strokeRect(x + 2, y + 2, sz - 4, sz - 4); }
      }

      dominos.forEach(function (d) {
        var r1 = d[0], c1 = d[1], r2 = d[2], c2 = d[3];
        var x = bx + Math.min(c1, c2) * sz + 3, y = by + Math.min(r1, r2) * sz + 3;
        var dw = (c1 === c2 ? sz : sz * 2) - 6, dh = (r1 === r2 ? sz : sz * 2) - 6;
        ctx.fillStyle = cs.main; rrect(ctx, x, y, dw, dh, 8); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx + c1 * sz + sz / 2, by + r1 * sz + sz / 2, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.arc(bx + c2 * sz + sz / 2, by + r2 * sz + sz / 2, 3, 0, Math.PI * 2); ctx.fill();
      });

      var px = bx + bw + 40, pw = W - px - 28;
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2; rrect(ctx, px, 24, pw, bw, 14); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText('Balanço de Paridade', px + 22, 56);
      var maxC = Math.max(claras, escuras, 1), barW = pw - 44;
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = '#334155'; ctx.fillText('Casas claras', px + 22, 92); ctx.textAlign = 'right'; ctx.fillText(String(claras), px + pw - 22, 92);
      ctx.fillStyle = '#e2e8f0'; rrect(ctx, px + 22, 100, barW, 12, 6); ctx.fill(); ctx.fillStyle = '#94a3b8'; rrect(ctx, px + 22, 100, barW * (claras / maxC), 12, 6); ctx.fill();
      ctx.textAlign = 'left'; ctx.fillStyle = '#334155'; ctx.fillText('Casas escuras', px + 22, 142); ctx.textAlign = 'right'; ctx.fillText(String(escuras), px + pw - 22, 142);
      ctx.fillStyle = '#e2e8f0'; rrect(ctx, px + 22, 150, barW, 12, 6); ctx.fill(); ctx.fillStyle = '#334155'; rrect(ctx, px + 22, 150, barW * (escuras / maxC), 12, 6); ctx.fill();

      var ok = claras === escuras;
      ctx.fillStyle = ok ? '#f0fdf4' : '#fef2f2'; ctx.strokeStyle = ok ? '#86efac' : '#fca5a5'; rrect(ctx, px + 22, 186, barW, 50, 10); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = ok ? '#15803d' : '#b91c1c'; ctx.font = '800 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(ok ? 'Paridade equilibrada ✓' : 'Cobertura impossível ✕', px + pw / 2, 208);
      ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(ok ? (claras + ' claras = ' + escuras + ' escuras') : ('Diferença de ' + Math.abs(claras - escuras) + ' casa(s)'), px + pw / 2, 224);
      ctx.textAlign = 'left'; ctx.fillStyle = '#64748b'; ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Dominós: ' + dominos.length + '  •  Livres: ' + (claras + escuras - dominos.length * 2), px + 22, 266);

      status.className = ok ? 'olim-sim-status' : 'olim-sim-status alerta';
      status.innerHTML = ok
        ? 'Paridade equilibrada (<strong>' + claras + ' claras = ' + escuras + ' escuras</strong>). ' + (dominos.length === 31 ? '<strong>Cobertura completa alcançada!</strong>' : 'Tente preencher as casas livres!')
        : '<strong>Invariante violado!</strong> Restam <strong>' + claras + ' claras</strong> e <strong>' + escuras + ' escuras</strong> — é impossível cobrir tudo com dominós 2×1.';
      marca(ctx, W, H, '#64748b');
    }

    function animarPreenchimento(remObj, seq) {
      parar(); removidas = remObj; dominos = []; sel = null; desenhar();
      var idx = 0;
      timer = setInterval(function () {
        if (idx >= seq.length) { parar(); return; }
        dominos.push(seq[idx++]);
        desenhar();
      }, 120);
    }

    function seqOpostos() {
      var s = [];
      for (var r = 0; r < 8; r++) {
        var cStart = r === 0 ? 1 : 0;
        var cEnd = r === 7 ? 7 : 8;
        for (var c = cStart; c + 1 < cEnd; c += 2) s.push([r, c, r, c + 1]);
      }
      return s;
    }
    function seqVizinhos() {
      var s = [];
      for (var c = 1; c < 7; c += 2) s.push([0, c, 0, c + 1]);
      for (var r = 1; r < 8; r++) for (var c2 = 0; c2 < 8; c2 += 2) s.push([r, c2, r, c2 + 1]);
      return s;
    }

    canvas.addEventListener('click', function (ev) {
      parar();
      var rect = canvas.getBoundingClientRect();
      var c = Math.floor(((ev.clientX - rect.left) * (W / rect.width) - 56) / sz);
      var r = Math.floor(((ev.clientY - rect.top) * (H / rect.height) - 26) / sz);
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      if (modo === 'remover') {
        sel = null; if (ocupado(r, c)) return;
        var k = key(r, c); if (removidas[k]) delete removidas[k]; else removidas[k] = true;
      } else {
        if (removidas[key(r, c)] || ocupado(r, c)) { sel = null; desenhar(); return; }
        if (!sel) sel = [r, c];
        else { if (Math.abs(sel[0] - r) + Math.abs(sel[1] - c) === 1) dominos.push([sel[0], sel[1], r, c]); sel = null; }
      }
      desenhar();
    });

    btnDom.addEventListener('click', function () { modo = 'domino'; sel = null; atualizarBotoes(); });
    btnRem.addEventListener('click', function () { modo = 'remover'; sel = null; atualizarBotoes(); });
    card.querySelector('.t-play-op').addEventListener('click', function () { animarPreenchimento({ '0,0': true, '7,7': true }, seqOpostos()); });
    card.querySelector('.t-play-viz').addEventListener('click', function () { animarPreenchimento({ '0,0': true, '0,7': true }, seqVizinhos()); });
    card.querySelector('.t-reset').addEventListener('click', function () { parar(); dominos = []; sel = null; removidas = {}; desenhar(); });
    desenhar();
  }

  /* ==================== SIM 3: CAMINHOS EM GRADE ==================== */
  function montarSimCaminhos(host) {
    var cs = corSerie(), timer = null;
    var card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-caminhos'; card.setAttribute('data-sim-tema', 'Contagem');
    card.innerHTML =
      cabecalhoSim('Contagem • Plano Cartesiano', '3. Caminhos em Grade (Triângulo de Pascal)', 'caminhos', 'Bloqueie vértices clicando neles ou dê Play para ver Pascal se preencher passo a passo.') +
      '<div class="olim-sim-controles">' +
        '<label>Colunas: <input type="range" min="2" max="6" value="4" class="c-cols" /> <strong class="c-cols-v">4</strong></label>' +
        '<label>Linhas: <input type="range" min="2" max="5" value="3" class="c-rows" /> <strong class="c-rows-v">3</strong></label>' +
        '<button type="button" class="olim-btn play c-play-pascal">' + ICO_PLAY + '<span>Play: Preencher Pascal</span></button>' +
        '<button type="button" class="olim-btn play c-play-path">' + ICO_PLAY + '<span>Play: Trajeto A → B</span></button>' +
        '<button type="button" class="olim-btn discreto c-clear">Limpar</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="c-canvas" style="cursor:pointer;"></canvas></div>' +
      '<div class="olim-sim-status c-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.c-canvas'), slC = card.querySelector('.c-cols'), slR = card.querySelector('.c-rows');
    var lbC = card.querySelector('.c-cols-v'), lbR = card.querySelector('.c-rows-v'), status = card.querySelector('.c-status');
    var W = 760, H = 316, cols = 4, rows = 3, obs = {}, trajeto = [], visLimite = 999;

    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function coords(x, y) {
      var padL = 68, padB = 46, padT = 30, padR = 56;
      return { px: padL + (x / cols) * (W - padL - padR), py: H - padB - (y / rows) * (H - padT - padB), padL: padL, padB: padB, padT: padT, padR: padR };
    }
    function calcular() {
      var dp = [];
      for (var y = 0; y <= rows; y++) {
        dp[y] = [];
        for (var x = 0; x <= cols; x++) {
          if (obs[x + ',' + y]) dp[y][x] = 0;
          else dp[y][x] = (x === 0 && y === 0) ? 1 : (x > 0 ? dp[y][x - 1] : 0) + (y > 0 ? dp[y - 1][x] : 0);
        }
      }
      return dp;
    }

    function desenhar() {
      var ctx = prepararCanvas(canvas, W, H);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      var o = coords(0, 0);
      ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1;
      for (var gx = o.padL; gx <= W - o.padR; gx += 18) { ctx.beginPath(); ctx.moveTo(gx, o.padT); ctx.lineTo(gx, H - o.padB); ctx.stroke(); }
      for (var gy = o.padT; gy <= H - o.padB; gy += 18) { ctx.beginPath(); ctx.moveTo(o.padL, gy); ctx.lineTo(W - o.padR, gy); ctx.stroke(); }
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
      for (var x = 0; x <= cols; x++) { var px = coords(x, 0).px; ctx.beginPath(); ctx.moveTo(px, o.padT); ctx.lineTo(px, H - o.padB); ctx.stroke(); }
      for (var y = 0; y <= rows; y++) { var py = coords(0, y).py; ctx.beginPath(); ctx.moveTo(o.padL, py); ctx.lineTo(W - o.padR, py); ctx.stroke(); }
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(o.padL, o.padT - 10); ctx.lineTo(o.padL, H - o.padB); ctx.lineTo(W - o.padR + 12, H - o.padB); ctx.stroke();
      ctx.font = '700 10.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillStyle = '#475569';
      for (var tx = 0; tx <= cols; tx++) { var ptx = coords(tx, 0); ctx.textAlign = 'center'; ctx.fillText(String(tx), ptx.px, H - o.padB + 18); }
      for (var ty = 0; ty <= rows; ty++) { var pty = coords(0, ty); ctx.textAlign = 'right'; ctx.fillText(String(ty), o.padL - 11, pty.py + 3.5); }

      if (trajeto.length > 1) {
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        trajeto.forEach(function (pt, i) { var c = coords(pt[0], pt[1]); if (i === 0) ctx.moveTo(c.px, c.py); else ctx.lineTo(c.px, c.py); });
        ctx.stroke();
      }

      var dp = calcular();
      for (var yy = 0; yy <= rows; yy++) for (var xx = 0; xx <= cols; xx++) {
        var p = coords(xx, yy), isA = xx === 0 && yy === 0, isB = xx === cols && yy === rows, bloq = !!obs[xx + ',' + yy];
        var vis = (xx + yy) <= visLimite;
        ctx.fillStyle = 'rgba(15,23,42,0.08)'; ctx.beginPath(); ctx.arc(p.px, p.py + 2.5, 16, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(p.px, p.py, 15.5, 0, Math.PI * 2);
        ctx.fillStyle = bloq ? '#fee2e2' : (isA ? '#dcfce7' : (isB ? '#fef3c7' : (vis ? '#ffffff' : '#f1f5f9'))); ctx.fill();
        ctx.strokeStyle = bloq ? '#dc2626' : (isA ? '#15803d' : (isB ? '#d97706' : cs.main)); ctx.lineWidth = isA || isB ? 2.5 : 1.6; ctx.stroke();
        ctx.fillStyle = bloq ? '#b91c1c' : '#0f172a'; ctx.font = '800 11.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(bloq ? '✕' : (vis ? String(dp[yy][xx]) : '·'), p.px, p.py);
      }

      var total = dp[rows][cols];
      status.innerHTML = 'De <strong>A(0, 0)</strong> até <strong>B(' + cols + ', ' + rows + ')</strong>: <strong>' + total + '</strong> caminho(s) • ' + (Object.keys(obs).length ? 'com obstáculos.' : 'equivale a <strong>C(' + (cols + rows) + ', ' + rows + ')</strong>.');
      marca(ctx, W, H);
    }

    card.querySelector('.c-play-pascal').addEventListener('click', function () {
      parar(); trajeto = []; visLimite = 0; desenhar();
      timer = setInterval(function () {
        visLimite++; desenhar();
        if (visLimite >= cols + rows) { visLimite = 999; parar(); }
      }, 420);
    });

    card.querySelector('.c-play-path').addEventListener('click', function () {
      parar(); visLimite = 999;
      var dp = calcular(); if (!dp[rows][cols]) { trajeto = []; desenhar(); return; }
      var seq = [[cols, rows]], x = cols, y = rows, g = 0;
      while ((x > 0 || y > 0) && g++ < 40) {
        var esq = x > 0 ? dp[y][x - 1] : 0, bai = y > 0 ? dp[y - 1][x] : 0;
        if (esq > 0 && bai > 0) { if (Math.random() < 0.5) x--; else y--; }
        else if (esq > 0) x--; else y--;
        seq.push([x, y]);
      }
      seq.reverse(); trajeto = [seq[0]]; var i = 1; desenhar();
      timer = setInterval(function () {
        if (i >= seq.length) { parar(); return; }
        trajeto.push(seq[i++]); desenhar();
      }, 280);
    });

    canvas.addEventListener('click', function (ev) {
      parar();
      var rect = canvas.getBoundingClientRect(), mx = (ev.clientX - rect.left) * (W / rect.width), my = (ev.clientY - rect.top) * (H / rect.height);
      for (var y = 0; y <= rows; y++) for (var x = 0; x <= cols; x++) {
        if ((x === 0 && y === 0) || (x === cols && y === rows)) continue;
        var p = coords(x, y);
        if (Math.hypot(mx - p.px, my - p.py) <= 18) { var k = x + ',' + y; if (obs[k]) delete obs[k]; else obs[k] = true; trajeto = []; visLimite = 999; desenhar(); return; }
      }
    });
    slC.addEventListener('input', function () { parar(); cols = parseInt(slC.value, 10); lbC.textContent = cols; obs = {}; trajeto = []; visLimite = 999; desenhar(); });
    slR.addEventListener('input', function () { parar(); rows = parseInt(slR.value, 10); lbR.textContent = rows; obs = {}; trajeto = []; visLimite = 999; desenhar(); });
    card.querySelector('.c-clear').addEventListener('click', function () { parar(); obs = {}; trajeto = []; visLimite = 999; desenhar(); });
    desenhar();
  }

  /* ==================== SIM 4: RELÓGIO MODULAR ==================== */
  function montarSimRelogio(host) {
    var cs = corSerie(), timer = null;
    var card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-relogio'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML =
      cabecalhoSim('Aritmética Modular', '4. Relógio Modular & Arte das Cordas', 'relogio', 'Veja voltas e restos ao vivo ou anime os padrões geométricos gerados pela tabuada modular.') +
      '<div class="olim-sim-controles">' +
        '<label>m: <input type="range" min="3" max="48" value="7" class="r-m" /> <strong class="r-m-v">7</strong></label>' +
        '<label class="r-lbl-n">n: <input type="range" min="0" max="120" value="100" class="r-n" /> <strong class="r-n-v">100</strong></label>' +
        '<label class="r-lbl-k" style="display:none;">k: <input type="range" min="2" max="8" value="2" class="r-k" /> <strong class="r-k-v">2</strong></label>' +
        '<button type="button" class="olim-btn play r-play-dias">' + ICO_PLAY + '<span>Play: 100 dias (mod 7)</span></button>' +
        '<button type="button" class="olim-btn play r-play-arte">' + ICO_PLAY + '<span>Play: Evoluir k (2→6)</span></button>' +
        '<button type="button" class="olim-btn discreto r-arte">Modo Arte Modular</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="r-canvas"></canvas></div>' +
      '<div class="olim-sim-status r-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.r-canvas'), slM = card.querySelector('.r-m'), slN = card.querySelector('.r-n'), slK = card.querySelector('.r-k');
    var lbM = card.querySelector('.r-m-v'), lbN = card.querySelector('.r-n-v'), lbK = card.querySelector('.r-k-v');
    var lblN = card.querySelector('.r-lbl-n'), lblK = card.querySelector('.r-lbl-k'), btnArte = card.querySelector('.r-arte'), status = card.querySelector('.r-status');
    var W = 760, H = 290, modoArte = false;

    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function setModo(arte) {
      modoArte = arte;
      lblN.style.display = arte ? 'none' : 'inline-flex';
      lblK.style.display = arte ? 'inline-flex' : 'none';
      btnArte.textContent = arte ? 'Voltar ao Relógio' : 'Modo Arte Modular';
    }

    function desenhar() {
      var m = parseInt(slM.value, 10), n = parseInt(slN.value, 10), kk = parseInt(slK.value, 10);
      lbM.textContent = m; lbN.textContent = n; lbK.textContent = kk;
      var ctx = prepararCanvas(canvas, W, H);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var cx = 200, cy = 145, R = 104;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, R + 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      if (modoArte) {
        ctx.strokeStyle = cs.main; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4;
        for (var a = 0; a < m; a++) {
          var b = (a * kk) % m;
          var angA = -Math.PI / 2 + (a * 2 * Math.PI) / m, angB = -Math.PI / 2 + (b * 2 * Math.PI) / m;
          ctx.beginPath(); ctx.moveTo(cx + R * Math.cos(angA), cy + R * Math.sin(angA)); ctx.lineTo(cx + R * Math.cos(angB), cy + R * Math.sin(angB)); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (var i = 0; i < m; i++) { var ang = -Math.PI / 2 + (i * 2 * Math.PI) / m; ctx.fillStyle = cs.main; ctx.beginPath(); ctx.arc(cx + R * Math.cos(ang), cy + R * Math.sin(ang), m > 24 ? 2.5 : 4, 0, Math.PI * 2); ctx.fill(); }
      } else {
        var r = n % m, angR = -Math.PI / 2 + (r * 2 * Math.PI) / m;
        if (r > 0) { ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 8; ctx.globalAlpha = 0.28; ctx.beginPath(); ctx.arc(cx, cy, R - 20, -Math.PI / 2, angR); ctx.stroke(); ctx.globalAlpha = 1; }
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (R - 22) * Math.cos(angR), cy + (R - 22) * Math.sin(angR)); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); ctx.fill();
        var passo = m <= 16 ? 1 : Math.ceil(m / 12);
        for (var j = 0; j < m; j++) {
          var aj = -Math.PI / 2 + (j * 2 * Math.PI) / m, px = cx + R * Math.cos(aj), py = cy + R * Math.sin(aj);
          if (j === r || j === 0 || j % passo === 0) {
            ctx.beginPath(); ctx.arc(px, py, j === r ? 14 : 11, 0, Math.PI * 2);
            ctx.fillStyle = j === r ? '#d97706' : (j === 0 ? cs.soft : '#fff'); ctx.fill();
            ctx.strokeStyle = j === r ? '#b45309' : cs.main; ctx.lineWidth = j === r ? 2.2 : 1.3; ctx.stroke();
            ctx.fillStyle = j === r ? '#fff' : '#0f172a'; ctx.font = '800 10px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(String(j), px, py);
          } else { ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill(); }
        }
      }

      var tx = 365, pw = W - tx - 28;
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2; rrect(ctx, tx, 28, pw, 232, 14); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left';
      if (modoArte) {
        ctx.fillStyle = cs.main; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText('TABUADA MODULAR VISUAL', tx + 24, 62);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText('i → (' + kk + ' · i) mod ' + m, tx + 24, 102);
        ctx.fillStyle = '#475569'; ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('k = 2 gera uma cardioide • k = 3, nefroide!', tx + 24, 144);
        status.innerHTML = '<strong>Arte Modular:</strong> cada ponto <strong>i</strong> liga a <strong>(' + kk + ' · i) mod ' + m + '</strong>.';
      } else {
        var q = Math.floor(n / m), rr = n % m;
        ctx.fillStyle = cs.main; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText('DIVISÃO EUCLIDIANA', tx + 24, 62);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText(n + ' = ' + q + ' × ' + m + ' + ' + rr, tx + 24, 106);
        ctx.fillStyle = '#b45309'; ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText(n + ' ≡ ' + rr + '  (mod ' + m + ')', tx + 24, 142);
        ctx.fillStyle = '#475569'; ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Voltas completas: ' + q + '  •  Posição final: ' + rr, tx + 24, 184);
        status.innerHTML = 'Avançar <strong>' + n + '</strong> em ciclo de <strong>' + m + '</strong> dá <strong>' + q + '</strong> volta(s) e para no resto <strong>' + rr + '</strong>.';
      }
      marca(ctx, W, H, '#64748b');
    }

    card.querySelector('.r-play-dias').addEventListener('click', function () {
      parar(); setModo(false); slM.value = 7; slN.value = 86; desenhar();
      timer = setInterval(function () {
        var cur = parseInt(slN.value, 10) + 1;
        slN.value = cur; desenhar();
        if (cur >= 100) parar();
      }, 150);
    });
    card.querySelector('.r-play-arte').addEventListener('click', function () {
      parar(); setModo(true); slM.value = 48; slK.value = 2; desenhar();
      timer = setInterval(function () {
        var cur = parseInt(slK.value, 10) + 1;
        if (cur > 6) { parar(); return; }
        slK.value = cur; desenhar();
      }, 1100);
    });
    btnArte.addEventListener('click', function () { parar(); setModo(!modoArte); if (modoArte && parseInt(slM.value, 10) < 24) slM.value = 48; desenhar(); });
    slM.addEventListener('input', function () { parar(); desenhar(); });
    slN.addEventListener('input', function () { parar(); desenhar(); });
    slK.addEventListener('input', function () { parar(); desenhar(); });
    desenhar();
  }

  function montarPontes(host, serie) {
    var wrap = document.createElement('div');
    wrap.className = 'olim-pontes';
    wrap.innerHTML =
      '<a class="olim-ponte-card" href="mesa-geometrica.html?serie=' + serie + '">' +
        '<div><span class="olim-pill serie">Ferramenta CMAT</span><h3 class="olim-card-titulo" style="margin-top:0.35rem;">Construções na Mesa Geométrica</h3><p class="olim-card-enunciado" style="font-size:0.83rem;">Régua, esquadro, compasso e transferidor virtuais.</p></div>' +
        '<span style="font-size:1.25rem;font-weight:800;color:var(--serie-cor);">→</span>' +
      '</a>' +
      '<a class="olim-ponte-card" href="lab-grafico.html">' +
        '<div><span class="olim-pill serie">Ferramenta CMAT</span><h3 class="olim-card-titulo" style="margin-top:0.35rem;">Investigar no Lab Gráfico</h3><p class="olim-card-enunciado" style="font-size:0.83rem;">Explore sequências, polígonos e funções em 2D e 3D.</p></div>' +
        '<span style="font-size:1.25rem;font-weight:800;color:var(--serie-cor);">→</span>' +
      '</a>';
    host.appendChild(wrap);
  }

  global.CMAT_OLIMPICA_SIMS = {
    iniciar: function (host, serie) {
      if (!host) return;
      host.innerHTML = '';
      montarSimPombos(host);
      montarSimParidade(host);
      montarSimCaminhos(host);
      montarSimRelogio(host);
      if (global.CMAT_OLIMPICA_SIMS_B) global.CMAT_OLIMPICA_SIMS_B.iniciar(host);
      if (global.CMAT_OLIMPICA_SIMS_C) global.CMAT_OLIMPICA_SIMS_C.iniciar(host);
      if (global.CMAT_OLIMPICA_SIMS_D) global.CMAT_OLIMPICA_SIMS_D.iniciar(host);
      montarPontes(host, serie || '9ano');
      host.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-guia]');
        if (btn) abrirGuia(btn.getAttribute('data-guia'));
      });
      var fg = document.getElementById('olim-guia-fechar'), bg = document.getElementById('olim-guia-fundo');
      if (fg && !fg._ligado) { fg._ligado = true; fg.addEventListener('click', fecharGuia); }
      if (bg && !bg._ligado) { bg._ligado = true; bg.addEventListener('click', function (ev) { if (ev.target.id === 'olim-guia-fundo') fecharGuia(); }); }
    },
    fecharGuia: fecharGuia
  };
})(window);
