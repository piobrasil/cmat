/* =========================================================================
   CMAT — Área Olímpica • 4 Simulações Interativas (Arte Vetorial Canvas HD)
   + Modal de Guia Detalhado para cada simulação
   Rigores CMAT: malha/ticks onde cartesiano + assinatura Prof. Pedro Ivo Brasil
   ========================================================================= */
(function (global) {
  'use strict';

  var ICO_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>';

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
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }

  /* ==================== GUIAS DETALHADOS ==================== */
  var GUIAS = {
    pombos: {
      kicker: 'Lógica & Contagem • Guia Detalhado',
      titulo: 'Princípio da Casa dos Pombos (Dirichlet)',
      html:
        '<div class="olim-guia-bloco"><h4>O que esta simulação demonstra</h4><p>Ela mostra visualmente por que não precisamos depender de sorte para garantir uma repetição. Sempre que o número de objetos (<strong>pombos</strong>) ultrapassa o número de grupos (<strong>gaiolas</strong>), pelo menos um grupo recebe dois ou mais objetos.</p></div>' +
        '<div class="olim-guia-bloco"><h4>Como explorar passo a passo</h4><ol><li>Escolha o número de gaiolas <strong>k</strong> (por exemplo, 4).</li><li>Clique em <strong>+1 pombo</strong> várias vezes e observe como a distribuição pode ser desigual.</li><li>Agora clique em <strong>Pior caso (k + 1)</strong>: o simulador coloca exatamente 1 pombo em cada gaiola e solta mais 1 — mostrando que nenhuma estratégia evita a colisão!</li><li>Continue adicionando pombos e acompanhe o limite matemático <strong>⌈n/k⌉</strong> (menor inteiro maior ou igual a n ÷ k).</li></ol></div>' +
        '<div class="olim-guia-bloco"><h4>Por que funciona? (Ideia da prova)</h4><p>Suponha, por absurdo, que toda gaiola tivesse no máximo <strong>1 pombo</strong>. Como há <strong>k</strong> gaiolas, o total seria no máximo <strong>k</strong> pombos. Mas se temos <strong>k + 1</strong> pombos, isso é impossível! Logo, ao menos uma gaiola contém <strong>2 ou mais</strong>.</p></div>' +
        '<div class="olim-guia-bloco"><h4>Desafios rápidos para testar</h4><ul><li>Em uma sala com <strong>13 pessoas</strong>, pelo menos duas nasceram no mesmo mês? (k = 12 meses).</li><li>Quantas meias tirar no escuro para garantir um par entre <strong>5 cores</strong>? (k = 5).</li></ul></div>'
    },
    paridade: {
      kicker: 'Invariantes & Combinatória • Guia Detalhado',
      titulo: 'Tabuleiro Mutilado & Dominós (Paridade)',
      html:
        '<div class="olim-guia-bloco"><h4>O que esta simulação demonstra</h4><p>Em matemática olímpica, muitas vezes é impossível testar todas as configurações possíveis (no tabuleiro 8×8 há milhões de jeitos!). Um <strong>invariante de cor</strong> resolve o problema em segundos.</p></div>' +
        '<div class="olim-guia-bloco"><h4>Como explorar passo a passo</h4><ol><li>Clique em <strong>Remover 2 cantos opostos</strong> e olhe a barra de equilíbrio entre casas claras e escuras.</li><li>Tente encaixar dominós 2×1 clicando em duas casas vizinhas no modo <strong>Dominó 2×1</strong>.</li><li>Depois clique em <strong>Limpar 8×8</strong> e remova <strong>1 casa clara e 1 escura</strong> — compare o que acontece!</li></ol></div>' +
        '<div class="olim-guia-bloco"><h4>Por que funciona? (Ideia da prova)</h4><p>Todo dominó 2×1 colocado na horizontal ou na vertical cobre <strong>obrigatoriamente 1 casa clara e 1 casa escura</strong>. Portanto, qualquer região coberta exatamente por <em>d</em> dominós precisa ter exatamente <strong>d claras e d escuras</strong>. Ao retirar dois cantos opostos (da mesma cor), restam <strong>32 claras e 30 escuras</strong> — logo, a cobertura é matematicamente impossível.</p></div>' +
        '<div class="olim-guia-bloco"><h4>Desafio extra</h4><p>Se retirarmos um canto superior esquerdo e o canto superior <em>direito</em> (mesma linha), a paridade ainda impede a cobertura? Teste no tabuleiro!</p></div>'
    },
    caminhos: {
      kicker: 'Contagem & Plano Cartesiano • Guia Detalhado',
      titulo: 'Caminhos em Grade & Triângulo de Pascal',
      html:
        '<div class="olim-guia-bloco"><h4>O que esta simulação demonstra</h4><p>Transforma um problema aparentemente difícil (listar todos os trajetos de <strong>A</strong> até <strong>B</strong>) em uma regra local simples: cada vértice recebe a soma dos caminhos que chegam pela esquerda e por baixo.</p></div>' +
        '<div class="olim-guia-bloco"><h4>Como explorar passo a passo</h4><ol><li>Ajuste colunas e linhas (comece em 3×2 para conferir o problema da formiga).</li><li>Clique em <strong>Destacar trajeto</strong> para ver um caminho válido animado de A até B.</li><li>Clique em qualquer vértice intermediário para criar uma <strong>esquina interditada</strong> (obstáculo) e veja como todos os números à direita e acima se recalculam imediatamente!</li></ol></div>' +
        '<div class="olim-guia-bloco"><h4>Por que funciona?</h4><p>Como só podemos andar para a direita (→) ou para cima (↑), só existem duas maneiras de chegar ao vértice <strong>(x, y)</strong>: vindo de <strong>(x−1, y)</strong> ou de <strong>(x, y−1)</strong>. Por isso, <code>N(x, y) = N(x−1, y) + N(x, y−1)</code> — exatamente a regra de formação do <strong>Triângulo de Pascal</strong>. Sem obstáculos, isso coincide com a combinação <code>C(colunas + linhas, linhas)</code>.</p></div>'
    },
    relogio: {
      kicker: 'Aritmética Modular • Guia Detalhado',
      titulo: 'Relógio Modular & Padrões Geométricos',
      html:
        '<div class="olim-guia-bloco"><h4>O que esta simulação demonstra</h4><p>Mostra que a divisão euclidiana <code>n = q · m + r</code> equivale a dar <strong>q voltas completas</strong> em um relógio de <strong>m</strong> marcas e parar exatamente na posição <strong>r</strong> (o resto).</p></div>' +
        '<div class="olim-guia-bloco"><h4>Como explorar passo a passo</h4><ol><li>Clique em <strong>100 dias (mod 7)</strong> para ver visualmente por que 100 dias depois de terça cai numa quinta (resto 2).</li><li>Clique em <strong>Último dígito de 7ⁿ</strong> para entender o ciclo de período 4 das potências de 7.</li><li>Ative <strong>Modo Arte Modular</strong> e varie o multiplicador <strong>k</strong>: cada ponto <code>i</code> se liga a <code>(k · i) mod m</code>, formando estrelas e cardioides matemáticos!</li></ol></div>' +
        '<div class="olim-guia-bloco"><h4>Por que funciona?</h4><p>Em somas, multiplicações e potências, o resto da divisão por <em>m</em> depende apenas dos restos anteriores. Isso permite descobrir o último algarismo de <code>7<sup>2027</sup></code> em segundos, sem nunca expandir um número com milhares de dígitos.</p></div>'
    }
  };

  function abrirGuia(id) {
    var g = GUIAS[id];
    var fundo = document.getElementById('olim-guia-fundo');
    if (!g || !fundo) return;
    document.getElementById('olim-guia-kicker').textContent = g.kicker;
    document.getElementById('olim-guia-titulo').textContent = g.titulo;
    document.getElementById('olim-guia-corpo').innerHTML = g.html;
    fundo.classList.add('aberto');
    document.body.style.overflow = 'hidden';
  }

  function fecharGuia() {
    var fundo = document.getElementById('olim-guia-fundo');
    if (fundo) fundo.classList.remove('aberto');
    document.body.style.overflow = '';
  }

  /* ==================== SIM 1: CASA DOS POMBOS (ILUSTRADA) ==================== */
  function desenharPombo(ctx, x, y, destaque, escala) {
    var s = escala || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // Sombra suave
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.beginPath(); ctx.ellipse(0, 10, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
    // Cauda
    ctx.fillStyle = destaque ? '#b45309' : '#1e40af';
    ctx.beginPath(); ctx.moveTo(-6, 2); ctx.lineTo(-15, -3); ctx.lineTo(-13, 6); ctx.closePath(); ctx.fill();
    // Corpo
    ctx.fillStyle = destaque ? '#f59e0b' : '#3b82f6';
    ctx.beginPath(); ctx.ellipse(0, 2, 10, 7.5, -0.1, 0, Math.PI * 2); ctx.fill();
    // Asa
    ctx.fillStyle = destaque ? '#fcd34d' : '#93c5fd';
    ctx.beginPath(); ctx.ellipse(-1.5, 3, 5.5, 3.6, -0.35, 0, Math.PI * 2); ctx.fill();
    // Cabeça
    ctx.fillStyle = destaque ? '#d97706' : '#2563eb';
    ctx.beginPath(); ctx.arc(7, -4.5, 5.2, 0, Math.PI * 2); ctx.fill();
    // Bico
    ctx.fillStyle = '#fb923c';
    ctx.beginPath(); ctx.moveTo(11.5, -5.5); ctx.lineTo(16.5, -3.5); ctx.lineTo(11.5, -1.8); ctx.closePath(); ctx.fill();
    // Olho
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(8.6, -5.4, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(9.0, -5.4, 0.75, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function montarSimPombos(host) {
    var cs = corSerie();
    var card = document.createElement('article');
    card.className = 'olim-sim-card';
    card.id = 'sim-pombos';
    card.innerHTML =
      '<div class="olim-sim-head">' +
        '<div>' +
          '<span class="olim-pill serie">Lógica &amp; Contagem</span>' +
          '<h3 class="olim-card-titulo" style="margin-top:0.35rem;">1. Casa dos Pombos Interativa</h3>' +
          '<p class="olim-card-enunciado" style="margin-top:0.18rem;">Distribua aves nos pombais e observe o exato instante em que a repetição se torna inevitável.</p>' +
        '</div>' +
        '<button type="button" class="olim-btn retorno" data-guia="pombos">' + ICO_BOOK + '<span>Guia detalhado</span></button>' +
      '</div>' +
      '<div class="olim-sim-controles">' +
        '<label>Pombais (k): <input type="range" min="2" max="7" value="4" class="p-k" /> <strong class="p-k-val">4</strong></label>' +
        '<button type="button" class="olim-btn primario p-add">+1 pombo</button>' +
        '<button type="button" class="olim-btn p-pior">Pior caso (k + 1)</button>' +
        '<button type="button" class="olim-btn discreto p-reset">Limpar</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="p-canvas"></canvas></div>' +
      '<div class="olim-sim-status p-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.p-canvas');
    var slK = card.querySelector('.p-k'), lblK = card.querySelector('.p-k-val');
    var status = card.querySelector('.p-status');
    var W = 760, H = 264;
    var k = 4, caixas = [0, 0, 0, 0];

    function reset(nk) {
      k = nk; caixas = [];
      for (var i = 0; i < k; i++) caixas.push(0);
      lblK.textContent = String(k);
      desenhar();
    }

    function desenhar() {
      var ctx = prepararCanvas(canvas, W, H);
      // Fundo suave tipo céu editorial
      var bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#f8fafc'); bg.addColorStop(1, '#eef2f7');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Gramado discreto / base
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, H - 30, W, 30);

      var pad = 28, gap = 14;
      var bw = (W - pad * 2 - gap * (k - 1)) / k;
      var bh = 146, by = 66;
      var maxBox = 0, total = 0;
      caixas.forEach(function (v) { if (v > maxBox) maxBox = v; total += v; });

      for (var i = 0; i < k; i++) {
        var bx = pad + i * (bw + gap);
        var qtd = caixas[i];
        var colisao = qtd >= 2;

        // Sombra do pombal
        ctx.fillStyle = 'rgba(15, 23, 42, 0.06)';
        rrect(ctx, bx + 4, by + 6, bw, bh, 12); ctx.fill();

        // Corpo do pombal
        ctx.fillStyle = colisao ? '#fffbeb' : '#ffffff';
        ctx.strokeStyle = colisao ? '#d97706' : '#cbd5e1';
        ctx.lineWidth = colisao ? 2.4 : 1.5;
        rrect(ctx, bx, by, bw, bh, 10); ctx.fill(); ctx.stroke();

        // Telhado triangular estilizado
        ctx.fillStyle = colisao ? '#d97706' : cs.main;
        ctx.beginPath();
        ctx.moveTo(bx - 6, by + 4);
        ctx.lineTo(bx + bw / 2, by - 30);
        ctx.lineTo(bx + bw + 6, by + 4);
        ctx.closePath();
        ctx.fill();

        // Etiqueta numérica no telhado
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(i + 1), bx + bw / 2, by - 7);

        // Poleiros horizontais
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(bx + 12, by + bh - 18); ctx.lineTo(bx + bw - 12, by + bh - 18); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + 12, by + bh - 62); ctx.lineTo(bx + bw - 12, by + bh - 62); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + 12, by + bh - 104); ctx.lineTo(bx + bw - 12, by + bh - 104); ctx.stroke();

        // Badge contador no rodapé
        ctx.fillStyle = colisao ? '#fef3c7' : '#f1f5f9';
        rrect(ctx, bx + bw / 2 - 22, by + bh + 6, 44, 18, 9); ctx.fill();
        ctx.fillStyle = colisao ? '#b45309' : '#334155';
        ctx.font = '800 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(qtd + (qtd === 1 ? ' ave' : ' aves'), bx + bw / 2, by + bh + 18.5);

        // Pombos desenhados
        var porLinha = bw > 105 ? 2 : 1;
        for (var j = 0; j < qtd; j++) {
          var row = Math.floor(j / porLinha);
          var col = j % porLinha;
          if (row > 2) continue;
          var px = porLinha === 1 ? bx + bw / 2 : bx + bw * (col === 0 ? 0.34 : 0.66);
          var py = by + bh - 30 - row * 42;
          desenharPombo(ctx, px, py, j >= 1, bw < 92 ? 0.85 : 0.96);
        }
      }

      // Selo resumo no topo
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Total: ' + total + ' pombo(s)  •  ' + k + ' pombais', 28, 24);

      var minimo = total === 0 ? 0 : Math.ceil(total / k);
      if (maxBox >= 2) {
        status.className = 'olim-sim-status alerta';
        status.innerHTML = '<strong>Colisão garantida!</strong> Com <strong>' + total + '</strong> aves em <strong>' + k + '</strong> pombais, algum pombal abriga pelo menos <strong>⌈' + total + '/' + k + '⌉ = ' + minimo + '</strong> aves.';
      } else {
        status.className = 'olim-sim-status';
        status.innerHTML = 'Ainda sem repetição (máximo atual: <strong>' + maxBox + '</strong> por pombal). Faltam <strong>' + Math.max(0, k + 1 - total) + '</strong> ave(s) para o limite inevitável de <strong>k + 1 = ' + (k + 1) + '</strong>.';
      }
      marca(ctx, W, H, '#64748b');
    }

    slK.addEventListener('input', function () { reset(parseInt(slK.value, 10)); });
    card.querySelector('.p-add').addEventListener('click', function () { caixas[Math.floor(Math.random() * k)]++; desenhar(); });
    card.querySelector('.p-pior').addEventListener('click', function () {
      caixas = []; for (var i = 0; i < k; i++) caixas.push(1);
      caixas[Math.floor(Math.random() * k)] = 2; desenhar();
    });
    card.querySelector('.p-reset').addEventListener('click', function () { reset(k); });
    reset(4);
  }

  /* ==================== SIM 2: TABULEIRO DE PARIDADE ==================== */
  function montarSimParidade(host) {
    var cs = corSerie();
    var card = document.createElement('article');
    card.className = 'olim-sim-card';
    card.id = 'sim-paridade';
    card.innerHTML =
      '<div class="olim-sim-head">' +
        '<div>' +
          '<span class="olim-pill serie">Invariantes &amp; Coloração</span>' +
          '<h3 class="olim-card-titulo" style="margin-top:0.35rem;">2. Tabuleiro Mutilado &amp; Dominós</h3>' +
          '<p class="olim-card-enunciado" style="margin-top:0.18rem;">Encaixe peças 2×1 clicando em duas casas vizinhas ou remova casas para testar o invariante de paridade.</p>' +
        '</div>' +
        '<button type="button" class="olim-btn retorno" data-guia="paridade">' + ICO_BOOK + '<span>Guia detalhado</span></button>' +
      '</div>' +
      '<div class="olim-sim-controles">' +
        '<button type="button" class="olim-btn primario t-modo-dom">Modo: Dominó 2×1</button>' +
        '<button type="button" class="olim-btn t-modo-rem">Modo: Remover casa</button>' +
        '<button type="button" class="olim-btn t-cantos">Remover 2 cantos opostos</button>' +
        '<button type="button" class="olim-btn discreto t-reset">Restaurar 8×8</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="t-canvas" style="cursor:pointer;"></canvas></div>' +
      '<div class="olim-sim-status t-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.t-canvas');
    var status = card.querySelector('.t-status');
    var btnDom = card.querySelector('.t-modo-dom');
    var btnRem = card.querySelector('.t-modo-rem');
    var N = 8, sz = 36, pad = 28, W = 760, H = N * sz + pad * 2 + 8;
    var modo = 'domino', removidas = {}, dominos = [], sel = null;

    function key(r, c) { return r + ',' + c; }
    function ocupado(r, c) {
      return dominos.some(function (d) { return (d[0] === r && d[1] === c) || (d[2] === r && d[3] === c); });
    }
    function atualizarBotoes() {
      btnDom.classList.toggle('primario', modo === 'domino');
      btnRem.classList.toggle('primario', modo === 'remover');
    }

    function desenhar() {
      var ctx = prepararCanvas(canvas, W, H);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);

      var boardX = 56, boardY = 26, bw = N * sz;
      // Moldura elegante em madeira/ardósia
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      rrect(ctx, boardX - 6, boardY - 2, bw + 18, bw + 18, 14); ctx.fill();
      ctx.fillStyle = '#1e293b';
      rrect(ctx, boardX - 8, boardY - 8, bw + 16, bw + 16, 12); ctx.fill();

      var claras = 0, escuras = 0;
      for (var r = 0; r < N; r++) {
        for (var c = 0; c < N; c++) {
          var x = boardX + c * sz, y = boardY + r * sz;
          var escura = (r + c) % 2 === 0;
          if (removidas[key(r, c)]) {
            ctx.fillStyle = '#fef2f2'; ctx.fillRect(x, y, sz, sz);
            // Hachura diagonal elegante
            ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(x + 4, y + sz - 4); ctx.lineTo(x + sz - 4, y + 4);
            ctx.moveTo(x + 4, y + sz * 0.5); ctx.lineTo(x + sz * 0.5, y + 4);
            ctx.moveTo(x + sz * 0.5, y + sz - 4); ctx.lineTo(x + sz - 4, y + sz * 0.5);
            ctx.stroke();
            ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(x + 11, y + 11); ctx.lineTo(x + sz - 11, y + sz - 11);
            ctx.moveTo(x + sz - 11, y + 11); ctx.lineTo(x + 11, y + sz - 11); ctx.stroke();
          } else {
            if (escura) escuras++; else claras++;
            ctx.fillStyle = escura ? '#334155' : '#f8fafc';
            ctx.fillRect(x, y, sz, sz);
          }
          if (sel && sel[0] === r && sel[1] === c) {
            ctx.strokeStyle = cs.main; ctx.lineWidth = 3;
            ctx.strokeRect(x + 2, y + 2, sz - 4, sz - 4);
          }
        }
      }

      // Dominós chanfrados com divisória e pontos
      dominos.forEach(function (d) {
        var r1 = d[0], c1 = d[1], r2 = d[2], c2 = d[3];
        var x = boardX + Math.min(c1, c2) * sz + 3;
        var y = boardY + Math.min(r1, r2) * sz + 3;
        var dw = (c1 === c2 ? sz : sz * 2) - 6;
        var dh = (r1 === r2 ? sz : sz * 2) - 6;
        ctx.fillStyle = cs.main;
        rrect(ctx, x, y, dw, dh, 8); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();
        // Divisória central
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (r1 === r2) { ctx.moveTo(x + dw / 2, y + 5); ctx.lineTo(x + dw / 2, y + dh - 5); }
        else { ctx.moveTo(x + 5, y + dh / 2); ctx.lineTo(x + dw - 5, y + dh / 2); }
        ctx.stroke();
        // Dois pinos (claro / escuro)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(boardX + c1 * sz + sz / 2, boardY + r1 * sz + sz / 2, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath(); ctx.arc(boardX + c2 * sz + sz / 2, boardY + r2 * sz + sz / 2, 3.2, 0, Math.PI * 2); ctx.fill();
      });

      // Painel analítico à direita
      var px = boardX + bw + 40, pw = W - px - 28;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2;
      rrect(ctx, px, 24, pw, bw, 14); ctx.fill(); ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f172a'; ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Balanço de Paridade', px + 22, 56);

      // Barras visuais Claras vs Escuras
      var maxC = Math.max(claras, escuras, 1);
      var barW = pw - 44;
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = '#334155'; ctx.fillText('Casas claras', px + 22, 92);
      ctx.textAlign = 'right'; ctx.fillText(String(claras), px + pw - 22, 92);
      ctx.fillStyle = '#e2e8f0'; rrect(ctx, px + 22, 100, barW, 12, 6); ctx.fill();
      ctx.fillStyle = '#94a3b8'; rrect(ctx, px + 22, 100, barW * (claras / maxC), 12, 6); ctx.fill();

      ctx.textAlign = 'left'; ctx.fillStyle = '#334155'; ctx.fillText('Casas escuras', px + 22, 142);
      ctx.textAlign = 'right'; ctx.fillText(String(escuras), px + pw - 22, 142);
      ctx.fillStyle = '#e2e8f0'; rrect(ctx, px + 22, 150, barW, 12, 6); ctx.fill();
      ctx.fillStyle = '#334155'; rrect(ctx, px + 22, 150, barW * (escuras / maxC), 12, 6); ctx.fill();

      // Veredito
      var ok = claras === escuras;
      ctx.fillStyle = ok ? '#f0fdf4' : '#fef2f2';
      ctx.strokeStyle = ok ? '#86efac' : '#fca5a5';
      rrect(ctx, px + 22, 186, barW, 50, 10); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = ok ? '#15803d' : '#b91c1c';
      ctx.font = '800 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(ok ? 'Paridade equilibrada ✓' : 'Cobertura impossível ✕', px + pw / 2, 208);
      ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(ok ? (claras + ' claras = ' + escuras + ' escuras') : ('Diferença de ' + Math.abs(claras - escuras) + ' casa(s)'), px + pw / 2, 224);

      ctx.textAlign = 'left'; ctx.fillStyle = '#64748b'; ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Dominós encaixados: ' + dominos.length + '  •  Livres: ' + (claras + escuras - dominos.length * 2), px + 22, 266);

      if (!ok) {
        status.className = 'olim-sim-status alerta';
        status.innerHTML = '<strong>Invariante violado!</strong> Restam <strong>' + claras + '</strong> claras e <strong>' + escuras + '</strong> escuras. Como todo dominó ocupa 1 de cada cor, é impossível fechar o tabuleiro.';
      } else {
        status.className = 'olim-sim-status';
        status.innerHTML = 'Equilíbrio mantido (<strong>' + claras + ' claras</strong> e <strong>' + escuras + ' escuras</strong>). Clique em duas casas adjacentes para encaixar um dominó.';
      }
      marca(ctx, W, H, '#64748b');
    }

    canvas.addEventListener('click', function (ev) {
      var rect = canvas.getBoundingClientRect();
      var mx = (ev.clientX - rect.left) * (W / rect.width);
      var my = (ev.clientY - rect.top) * (H / rect.height);
      var c = Math.floor((mx - 56) / sz), r = Math.floor((my - 26) / sz);
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      if (modo === 'remover') {
        sel = null; if (ocupado(r, c)) return;
        var k = key(r, c); if (removidas[k]) delete removidas[k]; else removidas[k] = true;
      } else {
        if (removidas[key(r, c)] || ocupado(r, c)) { sel = null; desenhar(); return; }
        if (!sel) sel = [r, c];
        else {
          if (Math.abs(sel[0] - r) + Math.abs(sel[1] - c) === 1) dominos.push([sel[0], sel[1], r, c]);
          sel = null;
        }
      }
      desenhar();
    });

    btnDom.addEventListener('click', function () { modo = 'domino'; sel = null; atualizarBotoes(); });
    btnRem.addEventListener('click', function () { modo = 'remover'; sel = null; atualizarBotoes(); });
    card.querySelector('.t-cantos').addEventListener('click', function () { dominos = []; sel = null; removidas = { '0,0': true, '7,7': true }; desenhar(); });
    card.querySelector('.t-reset').addEventListener('click', function () { dominos = []; sel = null; removidas = {}; desenhar(); });
    desenhar();
  }

  /* ==================== SIM 3: CAMINHOS EM GRADE ==================== */
  function montarSimCaminhos(host) {
    var cs = corSerie();
    var card = document.createElement('article');
    card.className = 'olim-sim-card';
    card.id = 'sim-caminhos';
    card.innerHTML =
      '<div class="olim-sim-head">' +
        '<div>' +
          '<span class="olim-pill serie">Contagem • Plano Cartesiano</span>' +
          '<h3 class="olim-card-titulo" style="margin-top:0.35rem;">3. Caminhos em Grade (Método da Soma)</h3>' +
          '<p class="olim-card-enunciado" style="margin-top:0.18rem;">Clique nos vértices para interditar esquinas e veja os caminhos de <strong>A</strong> até <strong>B</strong> se recalcularem.</p>' +
        '</div>' +
        '<button type="button" class="olim-btn retorno" data-guia="caminhos">' + ICO_BOOK + '<span>Guia detalhado</span></button>' +
      '</div>' +
      '<div class="olim-sim-controles">' +
        '<label>Colunas: <input type="range" min="2" max="6" value="4" class="c-cols" /> <strong class="c-cols-v">4</strong></label>' +
        '<label>Linhas: <input type="range" min="2" max="5" value="3" class="c-rows" /> <strong class="c-rows-v">3</strong></label>' +
        '<button type="button" class="olim-btn primario c-trajeto">Destacar trajeto</button>' +
        '<button type="button" class="olim-btn discreto c-clear">Limpar obstáculos</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="c-canvas" style="cursor:pointer;"></canvas></div>' +
      '<div class="olim-sim-status c-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.c-canvas');
    var slC = card.querySelector('.c-cols'), slR = card.querySelector('.c-rows');
    var lbC = card.querySelector('.c-cols-v'), lbR = card.querySelector('.c-rows-v');
    var status = card.querySelector('.c-status');
    var W = 760, H = 316;
    var cols = 4, rows = 3, obs = {}, trajeto = [];

    function coords(x, y) {
      var padL = 68, padB = 46, padT = 30, padR = 56;
      return {
        px: padL + (x / cols) * (W - padL - padR),
        py: H - padB - (y / rows) * (H - padT - padB),
        padL: padL, padB: padB, padT: padT, padR: padR
      };
    }

    function calcular() {
      var dp = [];
      for (var y = 0; y <= rows; y++) {
        dp[y] = [];
        for (var x = 0; x <= cols; x++) {
          if (obs[x + ',' + y]) { dp[y][x] = 0; continue; }
          dp[y][x] = (x === 0 && y === 0) ? 1 : (x > 0 ? dp[y][x - 1] : 0) + (y > 0 ? dp[y - 1][x] : 0);
        }
      }
      return dp;
    }

    function gerarTrajeto() {
      var dp = calcular();
      if (dp[rows][cols] === 0) { trajeto = []; return; }
      var seq = [], x = cols, y = rows;
      seq.push([x, y]);
      var guarda = 0;
      while ((x > 0 || y > 0) && guarda++ < 40) {
        var esq = x > 0 ? dp[y][x - 1] : 0;
        var bai = y > 0 ? dp[y - 1][x] : 0;
        if (esq > 0 && bai > 0) {
          if (Math.random() < 0.5) x--; else y--;
        } else if (esq > 0) x--;
        else y--;
        seq.push([x, y]);
      }
      trajeto = seq.reverse();
    }

    function desenhar() {
      var ctx = prepararCanvas(canvas, W, H);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);

      var o = coords(0, 0);
      // Malha quadriculada fina obrigatória
      ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 1;
      for (var gx = o.padL; gx <= W - o.padR; gx += 18) { ctx.beginPath(); ctx.moveTo(gx, o.padT); ctx.lineTo(gx, H - o.padB); ctx.stroke(); }
      for (var gy = o.padT; gy <= H - o.padB; gy += 18) { ctx.beginPath(); ctx.moveTo(o.padL, gy); ctx.lineTo(W - o.padR, gy); ctx.stroke(); }

      // Linhas principais da grade
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
      for (var x = 0; x <= cols; x++) {
        var px = coords(x, 0).px;
        ctx.beginPath(); ctx.moveTo(px, o.padT); ctx.lineTo(px, H - o.padB); ctx.stroke();
      }
      for (var y = 0; y <= rows; y++) {
        var py = coords(0, y).py;
        ctx.beginPath(); ctx.moveTo(o.padL, py); ctx.lineTo(W - o.padR, py); ctx.stroke();
      }

      // Eixos cartesianos com ticks e rótulos
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(o.padL, o.padT - 10); ctx.lineTo(o.padL, H - o.padB); ctx.lineTo(W - o.padR + 12, H - o.padB); ctx.stroke();
      ctx.font = '700 10.5px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillStyle = '#475569';
      for (var tx = 0; tx <= cols; tx++) {
        var ptx = coords(tx, 0);
        ctx.beginPath(); ctx.moveTo(ptx.px, H - o.padB); ctx.lineTo(ptx.px, H - o.padB + 5); ctx.stroke();
        ctx.textAlign = 'center'; ctx.fillText(String(tx), ptx.px, H - o.padB + 18);
      }
      for (var ty = 0; ty <= rows; ty++) {
        var pty = coords(0, ty);
        ctx.beginPath(); ctx.moveTo(o.padL - 5, pty.py); ctx.lineTo(o.padL, pty.py); ctx.stroke();
        ctx.textAlign = 'right'; ctx.fillText(String(ty), o.padL - 11, pty.py + 3.5);
      }

      // Trajeto destacado
      if (trajeto.length > 1) {
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        trajeto.forEach(function (pt, i) {
          var c = coords(pt[0], pt[1]);
          if (i === 0) ctx.moveTo(c.px, c.py); else ctx.lineTo(c.px, c.py);
        });
        ctx.stroke();
      }

      var dp = calcular();
      for (var yy = 0; yy <= rows; yy++) {
        for (var xx = 0; xx <= cols; xx++) {
          var p = coords(xx, yy);
          var isA = xx === 0 && yy === 0, isB = xx === cols && yy === rows;
          var bloq = !!obs[xx + ',' + yy];
          // Sombra do nó
          ctx.fillStyle = 'rgba(15,23,42,0.08)';
          ctx.beginPath(); ctx.arc(p.px, p.py + 2.5, 16, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(p.px, p.py, 15.5, 0, Math.PI * 2);
          ctx.fillStyle = bloq ? '#fee2e2' : (isA ? '#dcfce7' : (isB ? '#fef3c7' : '#ffffff'));
          ctx.fill();
          ctx.strokeStyle = bloq ? '#dc2626' : (isA ? '#15803d' : (isB ? '#d97706' : cs.main));
          ctx.lineWidth = isA || isB ? 2.5 : 1.7; ctx.stroke();
          ctx.fillStyle = bloq ? '#b91c1c' : '#0f172a';
          ctx.font = '800 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(bloq ? '✕' : String(dp[yy][xx]), p.px, p.py);
        }
      }

      var total = dp[rows][cols], nObs = Object.keys(obs).length;
      status.innerHTML = 'De <strong>A(0, 0)</strong> até <strong>B(' + cols + ', ' + rows + ')</strong>: <strong>' + total + '</strong> caminho(s)' +
        (nObs ? ' com ' + nObs + ' obstáculo(s).' : ' • sem obstáculos, equivale a <strong>C(' + (cols + rows) + ', ' + rows + ') = ' + total + '</strong>.');
      marca(ctx, W, H);
    }

    canvas.addEventListener('click', function (ev) {
      var rect = canvas.getBoundingClientRect();
      var mx = (ev.clientX - rect.left) * (W / rect.width);
      var my = (ev.clientY - rect.top) * (H / rect.height);
      for (var y = 0; y <= rows; y++) {
        for (var x = 0; x <= cols; x++) {
          if ((x === 0 && y === 0) || (x === cols && y === rows)) continue;
          var p = coords(x, y);
          if (Math.hypot(mx - p.px, my - p.py) <= 18) {
            var k = x + ',' + y; if (obs[k]) delete obs[k]; else obs[k] = true;
            trajeto = []; desenhar(); return;
          }
        }
      }
    });

    slC.addEventListener('input', function () { cols = parseInt(slC.value, 10); lbC.textContent = cols; obs = {}; trajeto = []; desenhar(); });
    slR.addEventListener('input', function () { rows = parseInt(slR.value, 10); lbR.textContent = rows; obs = {}; trajeto = []; desenhar(); });
    card.querySelector('.c-trajeto').addEventListener('click', function () { gerarTrajeto(); desenhar(); });
    card.querySelector('.c-clear').addEventListener('click', function () { obs = {}; trajeto = []; desenhar(); });
    desenhar();
  }

  /* ==================== SIM 4: RELÓGIO MODULAR + ARTE MODULAR ==================== */
  function montarSimRelogio(host) {
    var cs = corSerie();
    var card = document.createElement('article');
    card.className = 'olim-sim-card';
    card.id = 'sim-relogio';
    card.innerHTML =
      '<div class="olim-sim-head">' +
        '<div>' +
          '<span class="olim-pill serie">Aritmética Modular</span>' +
          '<h3 class="olim-card-titulo" style="margin-top:0.35rem;">4. Relógio Modular &amp; Arte das Cordas</h3>' +
          '<p class="olim-card-enunciado" style="margin-top:0.18rem;">Visualize restos de divisão em um mostrador de precisão ou ative o <strong>Modo Arte Modular</strong> para ver padrões <code>k · i mod m</code>.</p>' +
        '</div>' +
        '<button type="button" class="olim-btn retorno" data-guia="relogio">' + ICO_BOOK + '<span>Guia detalhado</span></button>' +
      '</div>' +
      '<div class="olim-sim-controles">' +
        '<label>Módulo (m): <input type="range" min="3" max="48" value="7" class="r-m" /> <strong class="r-m-v">7</strong></label>' +
        '<label class="r-lbl-n">Número (n): <input type="range" min="0" max="120" value="100" class="r-n" /> <strong class="r-n-v">100</strong></label>' +
        '<label class="r-lbl-k" style="display:none;">Fator (k): <input type="range" min="2" max="9" value="2" class="r-k" /> <strong class="r-k-v">2</strong></label>' +
        '<button type="button" class="olim-btn primario r-arte">Modo Arte Modular</button>' +
        '<button type="button" class="olim-btn r-semana">100 dias (mod 7)</button>' +
        '<button type="button" class="olim-btn r-pot">7²⁰²⁷ (mod 4)</button>' +
      '</div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="r-canvas"></canvas></div>' +
      '<div class="olim-sim-status r-status"></div>';
    host.appendChild(card);

    var canvas = card.querySelector('.r-canvas');
    var slM = card.querySelector('.r-m'), slN = card.querySelector('.r-n'), slK = card.querySelector('.r-k');
    var lbM = card.querySelector('.r-m-v'), lbN = card.querySelector('.r-n-v'), lbK = card.querySelector('.r-k-v');
    var lblN = card.querySelector('.r-lbl-n'), lblK = card.querySelector('.r-lbl-k');
    var btnArte = card.querySelector('.r-arte'), status = card.querySelector('.r-status');
    var W = 760, H = 290, modoArte = false;

    function desenhar() {
      var m = parseInt(slM.value, 10), n = parseInt(slN.value, 10), kk = parseInt(slK.value, 10);
      lbM.textContent = m; lbN.textContent = n; lbK.textContent = kk;
      var ctx = prepararCanvas(canvas, W, H);
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);

      var cx = 200, cy = 145, R = 104;
      // Mostrador duplo
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(cx, cy, R + 16, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.stroke();

      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      if (modoArte) {
        // Cordas geométricas k * i mod m
        ctx.strokeStyle = cs.main; ctx.globalAlpha = 0.52; ctx.lineWidth = 1.4;
        for (var a = 0; a < m; a++) {
          var b = (a * kk) % m;
          var angA = -Math.PI / 2 + (a * 2 * Math.PI) / m;
          var angB = -Math.PI / 2 + (b * 2 * Math.PI) / m;
          ctx.beginPath();
          ctx.moveTo(cx + R * Math.cos(angA), cy + R * Math.sin(angA));
          ctx.lineTo(cx + R * Math.cos(angB), cy + R * Math.sin(angB));
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (var i = 0; i < m; i++) {
          var ang = -Math.PI / 2 + (i * 2 * Math.PI) / m;
          ctx.fillStyle = cs.main;
          ctx.beginPath(); ctx.arc(cx + R * Math.cos(ang), cy + R * Math.sin(ang), m > 24 ? 2.5 : 4, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        var q = Math.floor(n / m), r = n % m;
        // Arco angular do resto
        var angR = -Math.PI / 2 + (r * 2 * Math.PI) / m;
        if (r > 0) {
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 8; ctx.globalAlpha = 0.28;
          ctx.beginPath(); ctx.arc(cx, cy, R - 20, -Math.PI / 2, angR); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        // Ponteiro elegante
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (R - 22) * Math.cos(angR), cy + (R - 22) * Math.sin(angR)); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, Math.PI * 2); ctx.fill();

        var passo = m <= 16 ? 1 : Math.ceil(m / 12);
        for (var j = 0; j < m; j++) {
          var aj = -Math.PI / 2 + (j * 2 * Math.PI) / m;
          var px = cx + R * Math.cos(aj), py = cy + R * Math.sin(aj);
          if (j === r || j === 0 || j % passo === 0) {
            ctx.beginPath(); ctx.arc(px, py, j === r ? 14 : 11, 0, Math.PI * 2);
            ctx.fillStyle = j === r ? '#d97706' : (j === 0 ? cs.soft : '#ffffff');
            ctx.fill();
            ctx.strokeStyle = j === r ? '#b45309' : cs.main; ctx.lineWidth = j === r ? 2.2 : 1.3; ctx.stroke();
            ctx.fillStyle = j === r ? '#ffffff' : '#0f172a';
            ctx.font = '800 10px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(String(j), px, py);
          } else {
            ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Painel explicativo à direita
      var tx = 365, pw = W - tx - 28;
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2;
      rrect(ctx, tx, 28, pw, 232, 14); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left';

      if (modoArte) {
        ctx.fillStyle = cs.main; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('TABUADA MODULAR VISUAL', tx + 24, 62);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('i → (' + kk + ' · i) mod ' + m, tx + 24, 102);
        ctx.fillStyle = '#475569'; ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Cada um dos ' + m + ' pontos se conecta ao resto', tx + 24, 140);
        ctx.fillText('de sua multiplicação por ' + kk + '.', tx + 24, 160);
        ctx.fillText('Experimente m = 48, k = 2 (cardioide!)', tx + 24, 198);
        status.innerHTML = '<strong>Arte Modular:</strong> conectando cada ponto <strong>i</strong> a <strong>(' + kk + ' · i) mod ' + m + '</strong>. Com <strong>k = 2</strong> e <strong>m</strong> grande surge uma <em>cardioide</em>; com <strong>k = 3</strong>, uma <em>nefroide</em>!';
      } else {
        var q2 = Math.floor(n / m), r2 = n % m;
        ctx.fillStyle = cs.main; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('DIVISÃO EUCLIDIANA', tx + 24, 62);
        ctx.fillStyle = '#0f172a'; ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(n + ' = ' + q2 + ' × ' + m + ' + ' + r2, tx + 24, 106);
        ctx.fillStyle = '#b45309'; ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(n + ' ≡ ' + r2 + '  (mod ' + m + ')', tx + 24, 142);
        ctx.fillStyle = '#475569'; ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Voltas completas no mostrador: ' + q2, tx + 24, 182);
        ctx.fillText('Posição exata do ponteiro: ' + r2, tx + 24, 206);
        status.innerHTML = 'Em um ciclo de tamanho <strong>' + m + '</strong>, avançar <strong>' + n + '</strong> passos equivale a dar <strong>' + q2 + '</strong> volta(s) completa(s) e parar na marca <strong>' + r2 + '</strong>.';
      }

      marca(ctx, W, H, '#64748b');
    }

    btnArte.addEventListener('click', function () {
      modoArte = !modoArte;
      lblN.style.display = modoArte ? 'none' : 'inline-flex';
      lblK.style.display = modoArte ? 'inline-flex' : 'none';
      btnArte.textContent = modoArte ? 'Voltar ao Relógio' : 'Modo Arte Modular';
      if (modoArte && parseInt(slM.value, 10) < 24) slM.value = 48;
      desenhar();
    });
    slM.addEventListener('input', desenhar);
    slN.addEventListener('input', desenhar);
    slK.addEventListener('input', desenhar);
    card.querySelector('.r-semana').addEventListener('click', function () { modoArte = false; lblN.style.display = 'inline-flex'; lblK.style.display = 'none'; btnArte.textContent = 'Modo Arte Modular'; slM.value = 7; slN.value = 100; desenhar(); });
    card.querySelector('.r-pot').addEventListener('click', function () { modoArte = false; lblN.style.display = 'inline-flex'; lblK.style.display = 'none'; btnArte.textContent = 'Modo Arte Modular'; slM.value = 4; slN.value = 27; desenhar(); });
    desenhar();
  }

  function montarPontes(host, serie) {
    var wrap = document.createElement('div');
    wrap.className = 'olim-pontes';
    wrap.innerHTML =
      '<a class="olim-ponte-card" href="mesa-geometrica.html?serie=' + serie + '">' +
        '<div><span class="olim-pill serie">Ferramenta CMAT</span><h3 class="olim-card-titulo" style="margin-top:0.35rem;">Construções na Mesa Geométrica</h3><p class="olim-card-enunciado" style="font-size:0.83rem;">Régua, esquadro, compasso e transferidor virtuais com precisão matemática.</p></div>' +
        '<span style="font-size:1.25rem;font-weight:800;color:var(--serie-cor);">→</span>' +
      '</a>' +
      '<a class="olim-ponte-card" href="lab-grafico.html">' +
        '<div><span class="olim-pill serie">Ferramenta CMAT</span><h3 class="olim-card-titulo" style="margin-top:0.35rem;">Investigar no Lab Gráfico</h3><p class="olim-card-enunciado" style="font-size:0.83rem;">Explore sequências, polígonos, funções e geometria em 2D e 3D.</p></div>' +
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
      montarPontes(host, serie || '9ano');

      host.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-guia]');
        if (btn) abrirGuia(btn.getAttribute('data-guia'));
      });
      var fg = document.getElementById('olim-guia-fechar');
      var bg = document.getElementById('olim-guia-fundo');
      if (fg && !fg._ligado) { fg._ligado = true; fg.addEventListener('click', fecharGuia); }
      if (bg && !bg._ligado) { bg._ligado = true; bg.addEventListener('click', function (ev) { if (ev.target.id === 'olim-guia-fundo') fecharGuia(); }); }
    },
    fecharGuia: fecharGuia
  };
})(window);
