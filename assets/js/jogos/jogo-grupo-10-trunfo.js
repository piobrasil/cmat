/* =========================================================================
   CMAT — Jogo do Grupo 10: Super Trunfo Financeiro & Estatístico (2D)
   Livro 8 • Capítulos 18 e 19 (Estatística e Matemática Financeira)
   Banco com 36 questões (12/12/12) • Rodadas 3-3-2 (8 duelos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ID_JOGO = 'jogo-grupo-10';
  var TOTAL_DUELOS = 8;
  var VIDAS_MAX = 3;

  var BANCO = {
    nivel1: [
      { q: 'Em uma turma de <strong>40 alunos</strong>, <strong>12</strong> usam óculos. Qual é a frequência relativa percentual?', opts: ['30%', '12%', '25%', '40%'], ok: 0, exp: '12 / 40 = 0,30 = 30%.', carta: 'A1 • Censo', poder: 82 },
      { q: 'Em um gráfico de setores, uma categoria de <strong>25%</strong> ocupa qual ângulo central?', opts: ['90°', '45°', '25°', '180°'], ok: 0, exp: '25% de 360° = 90°.', carta: 'A2 • Pizza 360°', poder: 85 },
      { q: 'Um produto de <strong>R$ 200</strong> recebeu <strong>10% de desconto</strong>. Qual é o novo preço?', opts: ['R$ 180', 'R$ 190', 'R$ 170', 'R$ 220'], ok: 0, exp: '200 × 0,90 = R$ 180.', carta: 'B1 • Desconto', poder: 80 },
      { q: 'Qual é o rendimento de <strong>R$ 1.000</strong> a juros simples de <strong>3% ao mês</strong> em <strong>4 meses</strong>?', opts: ['R$ 120', 'R$ 30', 'R$ 100', 'R$ 160'], ok: 0, exp: 'J = 1000 × 0,03 × 4 = R$ 120.', carta: 'B2 • Juros Simples', poder: 84 },
      { q: 'Calcule o montante de <strong>R$ 1.000</strong> a juros compostos de <strong>10% ao mês</strong> por <strong>2 meses</strong>:', opts: ['R$ 1.210', 'R$ 1.200', 'R$ 1.100', 'R$ 1.220'], ok: 0, exp: '1000 × 1,1<sup>2</sup> = R$ 1.210.', carta: 'C1 • Exponencial', poder: 92 },
      { q: 'Qual gráfico usa <strong>barras coladas sem espaço</strong> para representar classes contínuas?', opts: ['Histograma', 'Gráfico de setores', 'Pictograma', 'Gráfico de linhas'], ok: 0, exp: 'O histograma representa intervalos contínuos com retângulos justapostos.', carta: 'A3 • Histograma', poder: 81 },
      { q: 'Qual é a <strong>amplitude total</strong> dos dados <strong>{12; 18; 25; 30; 47}</strong>?', opts: ['35', '47', '12', '30'], ok: 0, exp: '47 − 12 = 35.', carta: 'A4 • Rol', poder: 78 },
      { q: 'Um produto comprado por <strong>R$ 50</strong> foi vendido por <strong>R$ 65</strong>. Qual foi o lucro percentual sobre o custo?', opts: ['30%', '15%', '25%', '20%'], ok: 0, exp: '15 / 50 = 30%.', carta: 'B3 • Margem', poder: 83 },
      { q: 'No regime simples, <strong>1,5% ao mês</strong> corresponde a qual taxa anual?', opts: ['18% ao ano', '15% ao ano', '12% ao ano', '24% ao ano'], ok: 0, exp: '1,5% × 12 = 18% a.a.', carta: 'B4 • Taxa Anual', poder: 79 },
      { q: 'Qual é o <strong>fator multiplicativo</strong> de um <strong>acréscimo de 22%</strong>?', opts: ['1,22', '0,22', '0,78', '2,20'], ok: 0, exp: '1 + 0,22 = 1,22.', carta: 'C2 • Fator', poder: 86 },
      { q: 'A variável <strong>“peso de uma mochila em kg”</strong> é classificada como:', opts: ['Quantitativa contínua', 'Quantitativa discreta', 'Qualitativa nominal', 'Qualitativa ordinal'], ok: 0, exp: 'Peso resulta de medição contínua.', carta: 'A5 • Variável', poder: 80 },
      { q: 'Para <strong>t = 1 período</strong>, os juros compostos em relação aos juros simples (mesmo C e i) são:', opts: ['Exatamente iguais', 'Sempre maiores', 'Sempre menores', 'O dobro'], ok: 0, exp: 'No 1º período ambos rendem C·i.', carta: 'C3 • 1º Ciclo', poder: 87 }
    ],
    nivel2: [
      { q: 'Dois descontos sucessivos de <strong>10%</strong> equivalem a um desconto único de:', opts: ['19%', '20%', '21%', '18%'], ok: 0, exp: '0,90 × 0,90 = 0,81 ⇒ desconto de 19%.', carta: 'D1 • Combo 10%', poder: 89 },
      { q: 'Em um gráfico de setores, uma fatia de <strong>72°</strong> representa qual porcentagem?', opts: ['20%', '25%', '15%', '30%'], ok: 0, exp: '72° / 360° = 20%.', carta: 'D2 • Setor 72°', poder: 86 },
      { q: 'Após um <strong>desconto de 20%</strong>, um fone custou <strong>R$ 160</strong>. Qual era o preço original?', opts: ['R$ 200', 'R$ 192', 'R$ 180', 'R$ 220'], ok: 0, exp: '160 / 0,80 = R$ 200.', carta: 'D3 • Preço Base', poder: 90 },
      { q: 'Em quanto tempo um capital <strong>dobra</strong> a juros simples de <strong>4% ao mês</strong>?', opts: ['25 meses', '20 meses', '50 meses', '12 meses'], ok: 0, exp: '0,04 · t = 1 ⇒ t = 25 meses.', carta: 'E1 • Dobrar', poder: 91 },
      { q: 'Qual é o montante de <strong>R$ 2.000</strong> a juros compostos de <strong>10% a.m.</strong> em <strong>3 meses</strong>?', opts: ['R$ 2.662', 'R$ 2.600', 'R$ 2.420', 'R$ 2.700'], ok: 0, exp: '2000 × 1,331 = R$ 2.662.', carta: 'E2 • Super Trunfo', poder: 98 },
      { q: 'Numa pesquisa com <strong>80 pessoas</strong>, <strong>35%</strong> responderam SIM. Quantas pessoas responderam SIM?', opts: ['28', '35', '32', '24'], ok: 0, exp: '0,35 × 80 = 28.', carta: 'D4 • Amostra 80', poder: 85 },
      { q: 'Um produto subiu <strong>25%</strong> e depois caiu <strong>20%</strong>. Em relação ao valor inicial, o preço final:', opts: ['Voltou exatamente ao valor inicial (0%)', 'Ficou 5% maior', 'Ficou 5% menor', 'Ficou 4% menor'], ok: 0, exp: '1,25 × 0,80 = 1,00.', carta: 'E3 • Equilíbrio', poder: 93 },
      { q: 'Qual <strong>capital</strong> a juros simples de <strong>2% a.m.</strong> por <strong>5 meses</strong> rende <strong>R$ 150</strong>?', opts: ['R$ 1.500', 'R$ 1.200', 'R$ 1.800', 'R$ 2.000'], ok: 0, exp: '0,10 · C = 150 ⇒ C = R$ 1.500.', carta: 'E4 • Capital', poder: 88 },
      { q: 'Um capital de <strong>R$ 1.000</strong> virou <strong>R$ 1.440</strong> em <strong>2 anos</strong> (compostos). Qual foi a taxa anual?', opts: ['20% ao ano', '22% ao ano', '12% ao ano', '44% ao ano'], ok: 0, exp: '(1 + i)<sup>2</sup> = 1,44 ⇒ i = 20% a.a.', carta: 'F1 • Taxa Composta', poder: 94 },
      { q: 'Qual é o <strong>ponto médio</strong> da classe <strong>30 ⊢ 44</strong>?', opts: ['37', '36', '38', '14'], ok: 0, exp: '(30 + 44) / 2 = 37.', carta: 'D5 • Classe', poder: 84 },
      { q: 'Qual é o ângulo central correspondente a <strong>15%</strong> em um gráfico de setores?', opts: ['54°', '45°', '60°', '36°'], ok: 0, exp: '0,15 × 360° = 54°.', carta: 'D6 • Ângulo 54°', poder: 87 },
      { q: 'Um capital de <strong>R$ 600</strong> aplicado a <strong>24% ao ano</strong> (simples) por <strong>5 meses</strong> rende:', opts: ['R$ 60', 'R$ 120', 'R$ 72', 'R$ 48'], ok: 0, exp: '2% a.m. × 5 = 10% de 600 = R$ 60.', carta: 'E5 • Rendimento', poder: 89 }
    ],
    nivel3: [
      { q: 'Qual é a <strong>diferença</strong> entre juros compostos e simples para <strong>R$ 1.000</strong> a <strong>10% a.m.</strong> por <strong>3 meses</strong>?', opts: ['R$ 31', 'R$ 10', 'R$ 30', 'R$ 331'], ok: 0, exp: '1331 − 1300 = R$ 31.', carta: 'S1 • Diferencial', poder: 97 },
      { q: 'Um produto sofreu <strong>desconto de 20%</strong>. Qual aumento percentual o devolve ao preço original?', opts: ['25%', '20%', '30%', '16%'], ok: 0, exp: '1 / 0,80 = 1,25 ⇒ +25%.', carta: 'S2 • Reversão', poder: 96 },
      { q: 'Num gráfico de setores, um setor de <strong>126°</strong> representa <strong>70 alunos</strong>. Qual é o total de entrevistados?', opts: ['200', '180', '250', '140'], ok: 0, exp: '126/360 = 0,35; 70 / 0,35 = 200.', carta: 'S3 • Totalizador', poder: 95 },
      { q: 'Um livro de custo <strong>R$ 40</strong> é vendido com lucro de <strong>20% sobre a venda</strong>. Qual é o preço de venda?', opts: ['R$ 50', 'R$ 48', 'R$ 52', 'R$ 60'], ok: 0, exp: '0,80 · V = 40 ⇒ V = R$ 50.', carta: 'S4 • Venda Pura', poder: 96 },
      { q: 'Qual taxa semestral composta equivale a <strong>44% ao ano</strong> no regime composto?', opts: ['20% ao semestre', '22% ao semestre', '12% ao semestre', '24% ao semestre'], ok: 0, exp: '(1 + i)<sup>2</sup> = 1,44 ⇒ i = 20% a.s.', carta: 'S5 • Equivalência', poder: 99 },
      { q: 'Em quantos meses um capital <strong>triplica</strong> a juros simples de <strong>5% ao mês</strong>?', opts: ['40 meses', '20 meses', '60 meses', '30 meses'], ok: 0, exp: 'J = 2C ⇒ 0,05t = 2 ⇒ t = 40 meses.', carta: 'S6 • Triplicar', poder: 95 },
      { q: 'Um capital de <strong>R$ 5.000</strong> a <strong>10% a.m.</strong> (compostos) rende, <strong>isoladamente no 2º mês</strong>:', opts: ['R$ 550', 'R$ 500', 'R$ 1.050', 'R$ 605'], ok: 0, exp: '10% sobre o saldo de 5.500 = R$ 550.', carta: 'S7 • 2º Mês', poder: 97 },
      { q: 'A frequência acumulada até a nota 7 numa turma de <strong>200 alunos</strong> é <strong>130</strong>. Qual % tirou <strong>acima de 7</strong>?', opts: ['35%', '65%', '30%', '70%'], ok: 0, exp: '70 / 200 = 35%.', carta: 'S8 • Acumulada', poder: 94 },
      { q: 'Um produto de <strong>R$ 400</strong> tem desconto de <strong>10%</strong> e depois mais <strong>15%</strong>. Quanto custa ao final?', opts: ['R$ 306', 'R$ 300', 'R$ 310', 'R$ 296'], ok: 0, exp: '400 × 0,90 × 0,85 = R$ 306.', carta: 'S9 • Duplo Corte', poder: 96 },
      { q: 'Um celular de <strong>R$ 1.000 à vista</strong> sai por <strong>R$ 400 de entrada + R$ 660 em 1 mês</strong>. Qual a taxa mensal de juros?', opts: ['10% ao mês', '6% ao mês', '15% ao mês', '8% ao mês'], ok: 0, exp: 'Juros de 60 sobre saldo de 600 = 10% a.m.', carta: 'S10 • Financiamento', poder: 98 },
      { q: 'Qual aumento único equivale a <strong>+30%</strong> seguido de <strong>+20%</strong>?', opts: ['56%', '50%', '54%', '60%'], ok: 0, exp: '1,30 × 1,20 = 1,56 ⇒ +56%.', carta: 'S11 • Composto', poder: 95 },
      { q: 'Se um capital dobra a cada ano (+100% a.a.), em quantos anos <strong>R$ 500</strong> viram <strong>R$ 4.000</strong>?', opts: ['3 anos', '4 anos', '8 anos', '2 anos'], ok: 0, exp: '500 × 2<sup>t</sup> = 4000 ⇒ 2<sup>t</sup> = 8 ⇒ t = 3 anos.', carta: 'S12 • Trunfo Máximo', poder: 100 }
    ]
  };

  var VEL_TEMPO = { calmo: 36, normal: 25, turbo: 16 };
  var estado = {
    rodando: false, bloqueado: false, velocidade: 'normal', som: true,
    fila: [], idx: 0, pontos: 0, acertos: 0, streak: 0, vidas: VIDAS_MAX,
    tempoRest: 25, timerId: null, proxTimeoutId: null, rafId: null,
    resultadoDuelo: null, animT: 0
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

  function desenharCarta(ctx, x, y, w, h, titulo, poder, corBorda, ehJogador) {
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = corBorda;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, 14) : ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();

    // Cabeçalho da carta
    ctx.fillStyle = ehJogador ? '#0284c7' : '#be123c';
    ctx.fillRect(x + 10, y + 12, w - 20, 34);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(titulo, x + w / 2, y + 34);

    // Avatar ou emblema rival
    if (ehJogador && window.CMAT_PERFIL && typeof window.CMAT_PERFIL.desenharAvatarCanvas === 'function') {
      var pf = window.CMAT_PERFIL.carregarPerfil();
      window.CMAT_PERFIL.desenharAvatarCanvas(ctx, x + w / 2, y + 108, 36, pf.skin, pf.cor);
    } else {
      ctx.fillStyle = ehJogador ? '#38bdf8' : '#fb7185';
      ctx.beginPath(); ctx.arc(x + w / 2, y + 108, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 26px -apple-system, sans-serif';
      ctx.fillText(ehJogador ? '★' : '⚡', x + w / 2, y + 117);
    }

    // Barra de poder
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 11px -apple-system, sans-serif';
    ctx.fillText('PODER DA CARTA', x + w / 2, y + 178);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 34px -apple-system, sans-serif';
    ctx.fillText(String(poder), x + w / 2, y + 216);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 22, y + 232, w - 44, 10);
    var pctPoder = typeof poder === 'number' ? Math.max(0, Math.min(100, poder)) : 0;
    ctx.fillStyle = corBorda;
    ctx.fillRect(x + 22, y + 232, ((w - 44) * pctPoder) / 100, 10);
    ctx.restore();
  }

  function desenharPalco() {
    var cv = document.getElementById('canvas-g10');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height;

    var grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0b1120');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    var item = estado.fila[estado.idx] || { carta: 'Super Trunfo', poder: 90 };
    var poderJog = estado.resultadoDuelo === 'ok' ? item.poder : (estado.resultadoDuelo === 'erro' ? item.poder - 18 : item.poder);
    var poderRival = Math.max(60, item.poder - 8);
    if (estado.resultadoDuelo === 'erro') poderRival = Math.min(99, item.poder + 4);

    var bordaJog = estado.resultadoDuelo === 'ok' ? '#34d399' : (estado.resultadoDuelo === 'erro' ? '#fb7185' : '#38bdf8');
    var bordaRiv = estado.resultadoDuelo === 'erro' ? '#fde047' : '#f43f5e';

    desenharCarta(ctx, 130, 48, 220, 270, item.carta || 'Sua Carta', poderJog, bordaJog, true);
    desenharCarta(ctx, 550, 48, 220, 270, 'Carta Rival', estado.resultadoDuelo ? poderRival : '??', bordaRiv, false);

    // Badge VS no centro
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(W / 2, H / 2, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 24px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VS', W / 2, H / 2 + 8);

    // Marca d'água obrigatória
    ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 14, H - 12);
    ctx.textAlign = 'left';
  }

  function atualizarHUD() {
    var elPts = document.getElementById('hud-pts');
    var elRod = document.getElementById('hud-rodada');
    var elStr = document.getElementById('hud-streak');
    var elVid = document.getElementById('hud-vidas');
    var elTmp = document.getElementById('hud-tempo');
    if (elPts) elPts.textContent = estado.pontos;
    if (elRod) elRod.textContent = Math.min(estado.idx + 1, TOTAL_DUELOS) + ' / ' + TOTAL_DUELOS;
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
    if (estado.idx >= TOTAL_DUELOS || estado.vidas <= 0) { encerrarPartida(); return; }
    estado.bloqueado = false;
    estado.resultadoDuelo = null;
    estado.tempoRest = VEL_TEMPO[estado.velocidade] || 25;

    var item = estado.fila[estado.idx];
    var elEnunc = document.getElementById('g10-enunciado');
    var elOpts = document.getElementById('g10-opcoes');
    var elFb = document.getElementById('g10-feedback');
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

    desenharPalco();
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

    var btns = document.querySelectorAll('#g10-opcoes .jogo-opt-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (pares[i] && pares[i].certa) btns[i].classList.add('certa');
    }

    estado.resultadoDuelo = acertou ? 'ok' : 'erro';
    var elFb = document.getElementById('g10-feedback');
    if (acertou) {
      estado.acertos++;
      estado.streak++;
      estado.pontos += 100 + estado.streak * 20 + estado.tempoRest * 4;
      tocarSom('ok');
      if (elFb) { elFb.className = 'jogo-feedback ok'; elFb.innerHTML = '<strong>Duelo vencido!</strong> ' + item.exp; }
    } else {
      if (btnClicado) btnClicado.classList.add('errada');
      estado.streak = 0;
      estado.vidas = Math.max(0, estado.vidas - 1);
      tocarSom('erro');
      if (elFb) { elFb.className = 'jogo-feedback erro'; elFb.innerHTML = '<strong>' + (esgotou ? 'Tempo esgotado!' : 'Carta rival venceu!') + '</strong> ' + item.exp; }
    }

    desenharPalco();
    atualizarHUD();
    estado.proxTimeoutId = setTimeout(function () { estado.proxTimeoutId = null; estado.idx++; mostrarQuestao(); }, 1450);
  }

  function renderizarTop5() {
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.renderizarTop5('g10-top5', ID_JOGO, { titulo: 'Super Trunfo (Grupo 10)', tema: 'escuro' });
    }
  }

  function encerrarPartida() {
    estado.rodando = false;
    pararTimer();
    atualizarHUD();
    if (window.CMAT_PERFIL) {
      window.CMAT_PERFIL.registrarPontuacao(ID_JOGO, { pontos: estado.pontos, acertos: estado.acertos, total: TOTAL_DUELOS });
    }
    var statusLim = window.CMAT_PERFIL ? window.CMAT_PERFIL.registrarPartidaConsecutiva(ID_JOGO) : { bloqueado: false };
    renderizarTop5();

    var ov = document.getElementById('g10-overlay');
    var card = document.getElementById('g10-overlay-card');
    if (card) {
      var tituloFim = estado.vidas <= 0 ? 'Baralho Esgotado!' : 'Torneio Super Trunfo Concluído!';
      var htmlAcoes = statusLim.bloqueado
        ? '<p style="color:#fde047; font-weight:700; margin-top:0.65rem;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
          '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-19.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>'
        : '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:1rem;">' +
            '<button type="button" id="btn-nova-rodada-g10" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.45rem;">Nova Rodada!</button>' +
            '<a href="revisao-cap-19.html" class="btn-arena escuro" style="width:auto; padding:0.78rem 1.15rem;">Voltar para Jogo, Kahoot &amp; Revisão</a>' +
          '</div>';
      card.innerHTML =
        '<span class="fase-tag esmeralda">Resultado da Rodada</span>' +
        '<h2>' + tituloFim + '</h2>' +
        '<p style="font-size:1.02rem;"><strong>' + estado.pontos + ' pts</strong> • ' + estado.acertos + '/' + TOTAL_DUELOS + ' duelos vencidos</p>' +
        htmlAcoes;
      var btnNova = document.getElementById('btn-nova-rodada-g10');
      if (btnNova) btnNova.addEventListener('click', iniciarPartida);
    }
    if (ov) { ov.classList.remove('oculto'); ov.style.display = 'flex'; }
  }

  function iniciarPartida() {
    if (window.CMAT_PERFIL) {
      var st = window.CMAT_PERFIL.obterStatusConsecutivas(ID_JOGO);
      if (st && st.bloqueado) {
        var card = document.getElementById('g10-overlay-card');
        if (card) {
          card.innerHTML =
            '<span class="fase-tag ouro">Pausa de Navegação</span><h2>Hora de explorar o site!</h2>' +
            '<p style="color:#fde047; font-weight:700;">Você concluiu sua sequência de partidas neste jogo. Volte à página de revisão para explorar outras atividades ou retorne em outro momento!</p>' +
            '<div style="display:flex; justify-content:center; margin-top:1rem;"><a href="revisao-cap-19.html" class="btn-arena ciano" style="width:auto; padding:0.78rem 1.4rem;">Voltar para Jogo, Kahoot &amp; Revisão →</a></div>';
        }
        return;
      }
    }
    pararTimer();
    tocarSom('ok');
    estado.rodando = true; estado.bloqueado = false;
    estado.fila = montarFila(); estado.idx = 0;
    estado.pontos = 0; estado.acertos = 0; estado.streak = 0; estado.vidas = VIDAS_MAX;
    var ov = document.getElementById('g10-overlay');
    if (ov) { ov.classList.add('oculto'); ov.style.display = 'none'; }
    mostrarQuestao();
  }

  function inicializar() {
    var btnIniciar = document.getElementById('btn-iniciar-g10');
    if (btnIniciar) btnIniciar.addEventListener('click', iniciarPartida);
    var btnSom = document.getElementById('btn-som-g10');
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
    document.addEventListener('cmat:perfil-atualizado', renderizarTop5);
  }

  document.addEventListener('DOMContentLoaded', inicializar);
  window.CMAT_JOGO_G10 = { iniciar: iniciarPartida, banco: BANCO };
})();
