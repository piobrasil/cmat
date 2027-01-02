/* =========================================================================
   CMAT 9º Ano — Arquivo 9: O Algoritmo da Escola (Motor da Campanha)
   Estado persistido em localStorage (cmat_arquivo9_v1)
   Telas: Hub/Mapa -> Briefing -> Enigma Visual -> Duelo Tático -> Vitória
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var SVG_LOCK9 = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
  var SVG_UNLOCK9 = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>';
  var SVG_FOLDER9 = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path></svg>';

  var STORAGE_KEY = 'cmat_arquivo9_v1';
  var D = window.ARQUIVO9_DADOS;
  var E = window.ARQUIVO9_ENIGMAS;
  if (!D || !E) return;

  var app = document.getElementById('a9-app');
  if (!app) return;

  var estadoPadrao = {
    nome: 'Operador(a)',
    avatarId: 'op-01',
    perfilId: 'analista',
    modoLivre: false,
    concluidas: [], // números 1..12
    itens: [],      // números 1..12
    xp: 0
  };

  var save = carregarSave();
  var ui = {
    tela: 'hub', // 'hub' | 'intro' | 'enigma' | 'duelo' | 'vitoria' | 'dossie' | 'final'
    faseNum: 1,
    cenaIdx: 0,
    enigmaOk: false,
    enigmaFeedback: '',
    enigmaSliderVal: null,
    dueloIdx: 0,
    dueloOpcoes: [], // [{texto, originalIdx}]
    dueloEliminadas: [],
    dueloRespondida: false,
    dueloAcertou: false,
    dueloDicaVisivel: false,
    dueloFeedback: '',
    hpHeroi: 100,
    hpVilao: 100,
    sintonia: 40,
    shakeVilao: false,
    shakeHeroi: false,
    bonusEnigma: false,
    aliadosUsados: {}
  };

  function carregarSave() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return Object.assign({}, estadoPadrao, parsed);
      }
    } catch (e) {}
    return Object.assign({}, estadoPadrao);
  }

  function gravarSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (e) {}
    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.sincronizarPassaporteAgora === 'function') {
      try { window.CMAT_PERFIL.sincronizarPassaporteAgora(); } catch (e) {}
    }
  }

  function aviso(msg) {
    if (window.CMAT && typeof window.CMAT.mostrarAviso === 'function') {
      window.CMAT.mostrarAviso(msg);
      return;
    }
    var el = document.getElementById('aviso-flutuante');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visivel');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('visivel'); }, 2600);
  }

  function obterFase(num) {
    return D.fases.find(function (x) { return x.numero === num; }) || D.fases[0];
  }

  function obterAvatar(id) {
    return D.protagonistas.find(function (x) { return x.id === id; }) || D.protagonistas[0];
  }

  function obterPerfil(id) {
    return D.perfis.find(function (x) { return x.id === id; }) || D.perfis[0];
  }

  function obterAliado(id) {
    return D.aliados.find(function (x) { return x.id === id; }) || D.aliados[0];
  }

  function livroDaFase(fase) {
    if (!fase) return 1;
    var mRef = String(fase.ref || '').match(/Livro\s+(\d+)/i);
    if (mRef) return parseInt(mRef[1], 10);
    var mUrl = String(fase.jogoUrl || '').match(/livro-(\d+)/i);
    return mUrl ? parseInt(mUrl[1], 10) : 1;
  }

  function livroLiberado(numLivro) {
    var n = parseInt(numLivro, 10);
    if (isNaN(n) || n <= 1) return true;
    if (window.CMAT && typeof window.CMAT.livroEstaLiberado === 'function') {
      return window.CMAT.livroEstaLiberado(n);
    }
    return false;
  }

  function faseDesbloqueada(num) {
    var fase = obterFase(num);
    if (!livroLiberado(livroDaFase(fase))) return false;
    if (save.modoLivre) return true;
    if (num === 1) return true;
    return save.concluidas.indexOf(num - 1) !== -1 || save.concluidas.indexOf(num) !== -1;
  }

  function interpolar(texto) {
    return String(texto || '').replace(/\{HERO\}/g, save.nome || 'Operador(a)');
  }

  function embaralhar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function svgRetrato(sigla, cor, fundo, ehVilao, imgUrl) {
    var forma = ehVilao
      ? '<polygon points="48,12 84,32 84,68 48,88 12,68 12,32" fill="rgba(15,23,42,0.85)" stroke="' + cor + '" stroke-width="3"/>'
      : '<circle cx="48" cy="50" r="38" fill="' + (fundo || 'rgba(15,23,42,0.9)') + '" stroke="' + cor + '" stroke-width="3"/>';
    var detalhe = ehVilao
      ? '<line x1="20" y1="50" x2="76" y2="50" stroke="' + cor + '" stroke-width="1" opacity="0.35"/><circle cx="48" cy="50" r="24" fill="none" stroke="' + cor + '" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.6"/>'
      : '<path d="M22 82 Q48 64 74 82" fill="none" stroke="' + cor + '" stroke-width="2" opacity="0.45"/>';
    var svg =
      '<svg viewBox="0 0 96 100" class="a9-portrait-svg" aria-hidden="true">' +
        forma + detalhe +
        '<text x="48" y="57" fill="#f8fafc" font-size="24" font-weight="800" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" text-anchor="middle">' + sigla + '</text>' +
      '</svg>';
    if (!imgUrl) return svg;
    return (
      '<img src="' + imgUrl + '" alt="' + sigla + '" class="a9-portrait-svg" style="object-fit:contain;" ' +
        'onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'block\';" />' +
      '<div style="display:none;width:100%;height:100%;">' + svg + '</div>'
    );
  }

  function svgMapaRede() {
    var linhas = '';
    for (var i = 0; i < D.fases.length - 1; i++) {
      var a = D.fases[i], b = D.fases[i + 1];
      var feita = save.concluidas.indexOf(a.numero) !== -1;
      linhas += '<line x1="' + (a.x * 10) + '" y1="' + (a.y * 5) + '" x2="' + (b.x * 10) + '" y2="' + (b.y * 5) + '" stroke="' + (feita ? '#10b981' : '#334155') + '" stroke-width="' + (feita ? '3.5' : '2.2') + '" stroke-dasharray="' + (feita ? 'none' : '8,6') + '" opacity="0.85"/>';
    }
    var grade = '';
    for (var gx = 0; gx <= 1000; gx += 50) {
      grade += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="500" stroke="#1e293b" stroke-width="1"/>';
    }
    for (var gy = 0; gy <= 500; gy += 50) {
      grade += '<line x1="0" y1="' + gy + '" x2="1000" y2="' + gy + '" stroke="#1e293b" stroke-width="1"/>';
    }
    var svg =
      '<svg viewBox="0 0 1000 500" class="a9-mapa-svg" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="a9CoreGlow" cx="50%" cy="12%" r="48%">' +
            '<stop offset="0%" stop-color="rgba(244,63,94,0.34)"/>' +
            '<stop offset="100%" stop-color="rgba(15,23,42,0)"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="1000" height="500" fill="#070d19"/>' +
        grade +
        '<rect width="1000" height="500" fill="url(#a9CoreGlow)"/>' +
        '<text x="20" y="30" fill="#475569" font-size="13" font-family="ui-monospace,monospace" font-weight="700">SYS://ARQUIVO_9/MAPA_DE_REDE</text>' +
        '<text x="980" y="30" fill="#f43f5e" font-size="13" font-family="ui-monospace,monospace" font-weight="700" text-anchor="end">AMEAÇA: VÉRTICE-9</text>' +
        linhas +
      '</svg>';
    if (!D.mapaImg) return svg;
    return (
      '<img src="' + D.mapaImg + '" alt="Mapa da Rede VÉRTICE-9" class="a9-mapa-svg" ' +
        'onerror="this.style.display=\'none\';if(this.nextElementSibling)this.nextElementSibling.style.display=\'block\';" />' +
      '<div style="display:none;">' + svg + '</div>'
    );
  }

  function prepararQuestaoDuelo() {
    var fase = obterFase(ui.faseNum);
    var q = fase.duelo[ui.dueloIdx];
    if (!q) return;
    ui.dueloOpcoes = embaralhar(q.opcoes.map(function (t, i) { return { texto: t, originalIdx: i }; }));
    ui.dueloEliminadas = [];
    ui.dueloRespondida = false;
    ui.dueloAcertou = false;
    ui.dueloDicaVisivel = false;
    ui.dueloFeedback = '';
  }

  function abrirFase(num) {
    var fase = obterFase(num);
    var livroNum = livroDaFase(fase);
    if (!livroLiberado(livroNum)) {
      aviso('O Setor ' + String(num).padStart(2, '0') + ' (' + fase.local + ') será liberado junto ao Livro ' + livroNum + '.');
      return;
    }
    if (!faseDesbloqueada(num)) {
      aviso('Conclua o Setor ' + String(num - 1).padStart(2, '0') + ' ou ative o Modo Sala (nos livros liberados).');
      return;
    }
    var enigma = E.obter(num);
    ui.faseNum = num;
    ui.tela = 'intro';
    ui.cenaIdx = 0;
    ui.enigmaOk = false;
    ui.enigmaFeedback = '';
    ui.enigmaSliderVal = enigma.tipo === 'slider' ? enigma.inicial : null;
    ui.dueloIdx = 0;
    ui.hpHeroi = 100;
    ui.hpVilao = 100;
    ui.sintonia = 40;
    ui.bonusEnigma = false;
    ui.aliadosUsados = {};
    ui.shakeVilao = false;
    ui.shakeHeroi = false;
    prepararQuestaoDuelo();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function iniciarDuelo(comBonus) {
    ui.bonusEnigma = !!comBonus;
    ui.hpVilao = comBonus ? 85 : 100;
    ui.sintonia = comBonus ? 65 : 40;
    ui.dueloIdx = 0;
    ui.tela = 'duelo';
    prepararQuestaoDuelo();
    render();
  }

  function concluirFase() {
    var fase = obterFase(ui.faseNum);
    var primeiraVez = save.concluidas.indexOf(fase.numero) === -1;
    if (primeiraVez) {
      save.concluidas.push(fase.numero);
      save.xp += 150;
    }
    if (save.itens.indexOf(fase.numero) === -1) {
      save.itens.push(fase.numero);
    }
    gravarSave();
    ui.tela = 'vitoria';
    ui.cenaIdx = 0;
    render();
    if (save.concluidas.length === 12 && primeiraVez) {
      setTimeout(function () {
        aviso('Todos os 12 setores restaurados! Relatório Final liberado.');
      }, 300);
    }
  }

  function renderHub() {
    var av = obterAvatar(save.avatarId);
    var pf = obterPerfil(save.perfilId);
    var concl = save.concluidas.length;
    var pct = Math.round((concl / 12) * 100);

    var pinosHtml = D.fases.map(function (f) {
      var done = save.concluidas.indexOf(f.numero) !== -1;
      var livroNum = livroDaFase(f);
      var livroOk = livroLiberado(livroNum);
      var unlocked = faseDesbloqueada(f.numero);
      var cls = !livroOk ? 'futura' : (done ? 'concluida' : (unlocked ? 'disponivel' : 'futura'));
      var title = f.titulo + (livroOk ? '' : ' (aguarda Livro ' + livroNum + ')');
      var label = f.local + (livroOk ? '' : ' • Livro ' + livroNum);
      return (
        '<button type="button" class="a9-pino ' + cls + '" data-abrir-fase="' + f.numero + '" ' +
          'style="left:' + f.x + '%;top:' + f.y + '%;" title="' + title + '">' +
          (!livroOk ? SVG_LOCK9 : (done ? '✓' : String(f.numero).padStart(2, '0'))) +
          '<span class="a9-pino-label">' + label + '</span>' +
        '</button>'
      );
    }).join('');

    var avataresHtml = D.protagonistas.map(function (p) {
      var ativo = p.id === save.avatarId;
      return (
        '<button type="button" class="a9-avatar-card ' + (ativo ? 'ativo' : '') + '" data-avatar="' + p.id + '">' +
          svgRetrato(p.sigla, p.cor, 'rgba(15,23,42,0.9)', false, p.img) +
          '<div class="a9-avatar-nome">' + p.rotulo + '</div>' +
        '</button>'
      );
    }).join('');

    var perfisHtml = D.perfis.map(function (p) {
      var ativo = p.id === save.perfilId;
      return (
        '<button type="button" class="a9-perfil-btn ' + (ativo ? 'ativo' : '') + '" data-perfil="' + p.id + '">' +
          '<strong>' + p.nome + '</strong>' +
          '<span>' + p.desc + '</span>' +
        '</button>'
      );
    }).join('');

    var listaSetores = D.fases.map(function (f) {
      var done = save.concluidas.indexOf(f.numero) !== -1;
      var livroNum = livroDaFase(f);
      var livroOk = livroLiberado(livroNum);
      var unlocked = faseDesbloqueada(f.numero);
      var linkJogo = livroOk
        ? '<a href="' + f.jogoUrl + '" class="a9-btn a9-btn-ghost" title="Abrir minigame completo do grupo">🎮 ' + f.jogoNome + '</a>'
        : '<span class="a9-btn a9-btn-lock" aria-disabled="true" title="Será liberado junto ao Livro ' + livroNum + '">' + SVG_LOCK9 + ' ' + f.jogoNome + '</span>';
      var rotuloAcao = !livroOk ? ('Livro ' + livroNum) : (done ? 'Revisar' : (unlocked ? 'Invadir' : 'Bloqueado'));
      return (
        '<div class="a9-setor-row ' + (done ? 'done' : '') + '">' +
          '<div class="a9-setor-info">' +
            '<span class="a9-badge-cod">' + f.codigo + '</span>' +
            '<div>' +
              '<strong>' + f.local + '</strong>' +
              '<div class="a9-sub">' + f.ref + ' • Vilão: ' + (livroOk ? f.vilao.nome : 'Arquivo bloqueado') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="a9-setor-acoes">' +
            linkJogo +
            '<button type="button" class="a9-btn ' + (done && livroOk ? 'a9-btn-ok' : (unlocked ? 'a9-btn-cyan' : 'a9-btn-lock')) + '" data-abrir-fase="' + f.numero + '">' +
              rotuloAcao +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    app.innerHTML =
      '<div class="a9-shell">' +
        '<section class="a9-hero">' +
          '<div>' +
            '<div class="a9-kicker">SYS://CMAT_9ANO • CAMPANHA OFICIAL</div>' +
            '<h1 class="a9-title">Arquivo 9 <span class="a9-accent">— O Algoritmo da Escola</span></h1>' +
            '<p class="a9-lead">O sistema <strong>VÉRTICE-9</strong> assumiu 12 setores da rede escolar. Derrube cada sub-rotina com matemática real, recupere os <strong>12 itens de conceito</strong> e destrave os simuladores completos de cada grupo.</p>' +
          '</div>' +
          '<div class="a9-stats">' +
            '<div class="a9-stat"><strong>' + concl + '/12</strong><span>Setores</span></div>' +
            '<div class="a9-stat"><strong>' + save.itens.length + '/12</strong><span>Itens</span></div>' +
            '<div class="a9-stat"><strong>' + save.xp + '</strong><span>XP</span></div>' +
          '</div>' +
        '</section>' +

        '<div class="a9-progress-bar"><div class="a9-progress-fill" style="width:' + pct + '%;"></div></div>' +

        '<div class="a9-toolbar">' +
          '<button type="button" class="a9-btn a9-btn-cyan" data-acao="dossie">' + SVG_FOLDER9 + ' Dossiê de Itens (' + save.itens.length + '/12)</button>' +
          '<button type="button" class="a9-btn ' + (save.modoLivre ? 'a9-btn-amber' : 'a9-btn-ghost') + '" data-acao="modo-livre">' +
            (save.modoLivre ? (SVG_UNLOCK9 + ' Modo Sala ATIVO (livros liberados)') : (SVG_LOCK9 + ' Acesso Sequencial (clique p/ Modo Sala)')) +
          '</button>' +
          (concl === 12 ? '<button type="button" class="a9-btn a9-btn-ok" data-acao="final">🏁 Relatório Descriptografado</button>' : '') +
          '<button type="button" class="a9-btn a9-btn-ghost" data-acao="reset" style="margin-left:auto;">Resetar progresso</button>' +
        '</div>' +

        '<section class="a9-card">' +
          '<div class="a9-card-head">' +
            '<h2>Mapa da Rede VÉRTICE-9</h2>' +
            '<span class="a9-sub">Clique em qualquer nó liberado para iniciar o setor</span>' +
          '</div>' +
          '<div class="a9-mapa-wrap">' + svgMapaRede() + pinosHtml + '<div class="a9-watermark">Prof. Pedro Ivo Brasil</div></div>' +
        '</section>' +

        '<div class="a9-grid-2">' +
          '<section class="a9-card">' +
            '<div class="a9-card-head"><h2>Seu Operador</h2><span class="a9-sub">' + pf.nome + '</span></div>' +
            '<div class="a9-nome-row">' +
              '<div class="a9-mini-portrait">' + svgRetrato(av.sigla, av.cor, 'rgba(15,23,42,0.9)', false, av.img) + '</div>' +
              '<div style="flex:1;min-width:0;">' +
                '<label class="a9-sub" for="a9-input-nome">Codinome na equipe ARQ-9</label>' +
                '<div style="display:flex;gap:0.45rem;margin-top:0.25rem;">' +
                  '<input id="a9-input-nome" class="a9-input" type="text" maxlength="20" value="' + save.nome.replace(/"/g, '&quot;') + '" />' +
                  '<button type="button" class="a9-btn a9-btn-ghost" data-acao="sortear-nome">Sortear</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="a9-avatares-grid">' + avataresHtml + '</div>' +
          '</section>' +

          '<section class="a9-card">' +
            '<div class="a9-card-head"><h2>Perfil Tático &amp; Equipe</h2><span class="a9-sub">Golpes especiais nos duelos</span></div>' +
            '<div class="a9-perfis-grid">' + perfisHtml + '</div>' +
            '<div class="a9-aliados-row">' +
              D.aliados.map(function (al) {
                return (
                  '<div class="a9-aliado-chip">' +
                    '<strong style="color:' + al.cor + ';">' + al.nome + '</strong>' +
                    '<span>' + al.golpe + '</span>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</section>' +
        '</div>' +

        '<section class="a9-card">' +
          '<div class="a9-card-head"><h2>Setores &amp; Simuladores de Grupo</h2><span class="a9-sub">Todos os 12 minigames existentes integrados</span></div>' +
          '<div class="a9-setores-lista">' + listaSetores + '</div>' +
        '</section>' +
      '</div>';
  }

  function renderIntro() {
    var fase = obterFase(ui.faseNum);
    var av = obterAvatar(save.avatarId);
    var cena = fase.cenasIntro[ui.cenaIdx] || fase.cenasIntro[0];
    var ehVilao = cena.falante === 'vilao';
    var falanteNome = ehVilao ? fase.vilao.nome : obterAliado(cena.falante).nome;
    var falanteCor = ehVilao ? fase.vilao.cor : obterAliado(cena.falante).cor;
    var ehUltima = ui.cenaIdx >= fase.cenasIntro.length - 1;

    var leftSvg = !ehVilao
      ? svgRetrato(obterAliado(cena.falante).sigla, falanteCor, 'rgba(15,23,42,0.9)', false, obterAliado(cena.falante).img)
      : svgRetrato(av.sigla, av.cor, 'rgba(15,23,42,0.9)', false, av.img);
    var rightSvg = svgRetrato(fase.vilao.sigla, fase.vilao.cor, 'rgba(15,23,42,0.9)', true, fase.vilao.img);

    app.innerHTML =
      '<div class="a9-shell">' +
        '<div class="a9-topbar-local">' +
          '<button type="button" class="a9-btn a9-btn-ghost" data-acao="hub">← Mapa</button>' +
          '<span class="a9-badge-cod">' + fase.codigo + '</span>' +
          '<span class="a9-sub">' + fase.ref + '</span>' +
        '</div>' +
        '<section class="a9-palco">' +
          '<div class="a9-palco-header">' +
            '<h2>' + fase.titulo + '</h2>' +
            '<span class="a9-sub">Briefing ' + (ui.cenaIdx + 1) + '/' + fase.cenasIntro.length + '</span>' +
          '</div>' +
          '<div class="a9-sprites">' +
            '<div class="a9-sprite ' + (!ehVilao ? 'ativo' : 'apagado') + '">' + leftSvg + '</div>' +
            '<div class="a9-vs">VS</div>' +
            '<div class="a9-sprite ' + (ehVilao ? 'ativo' : 'apagado') + '">' + rightSvg + '</div>' +
          '</div>' +
          '<div class="a9-dialogo" style="border-color:' + falanteCor + ';">' +
            '<span class="a9-pill" style="background:' + falanteCor + ';">' + falanteNome + '</span>' +
            '<p>' + interpolar(cena.texto) + '</p>' +
            '<div class="a9-dialogo-acoes">' +
              '<button type="button" class="a9-btn a9-btn-ghost" data-acao="pular-enigma">Pular p/ Duelo</button>' +
              '<button type="button" class="a9-btn a9-btn-cyan" data-acao="prox-cena">' + (ehUltima ? 'Quebrar Firewall (Enigma) →' : 'Próximo →') + '</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function renderEnigma() {
    var fase = obterFase(ui.faseNum);
    var en = E.obter(ui.faseNum);
    var ctrlHtml = '';

    if (en.tipo === 'slider') {
      var val = ui.enigmaSliderVal !== null ? ui.enigmaSliderVal : en.inicial;
      ctrlHtml =
        '<div class="a9-slider-box">' +
          '<div class="a9-slider-val">' + (en.unidade === 'R$' ? 'R$ ' + val : val + (en.unidade ? ' ' + en.unidade : '')) + '</div>' +
          '<input id="a9-enigma-slider" type="range" min="' + en.min + '" max="' + en.max + '" step="' + en.step + '" value="' + val + '" class="a9-slider"/>' +
          '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;justify-content:center;">' +
            '<button type="button" class="a9-btn a9-btn-cyan" data-acao="checar-slider">Validar Calibração</button>' +
            '<button type="button" class="a9-btn a9-btn-ghost" data-acao="pular-enigma">Ir direto ao Duelo</button>' +
          '</div>' +
        '</div>';
    } else {
      ctrlHtml =
        (en.svg || '') +
        '<div class="a9-opcoes-grid">' +
          en.opcoes.map(function (op, i) {
            return '<button type="button" class="a9-opt-btn" data-enigma-opt="' + i + '">' + op + '</button>';
          }).join('') +
        '</div>' +
        '<div style="text-align:center;margin-top:0.5rem;">' +
          '<button type="button" class="a9-btn a9-btn-ghost" data-acao="pular-enigma">Ir direto ao Duelo</button>' +
        '</div>';
    }

    app.innerHTML =
      '<div class="a9-shell">' +
        '<div class="a9-topbar-local">' +
          '<button type="button" class="a9-btn a9-btn-ghost" data-acao="hub">← Mapa</button>' +
          '<span class="a9-badge-cod">' + fase.codigo + ' • FIREWALL</span>' +
        '</div>' +
        '<section class="a9-card a9-enigma-card">' +
          '<div class="a9-kicker">ENIGMA DE ACESSO • BÔNUS −15 HP NO INÍCIO DO DUELO</div>' +
          '<h2>' + en.titulo + '</h2>' +
          '<p class="a9-lead">' + en.desc + '</p>' +
          ctrlHtml +
          (ui.enigmaFeedback ? '<div class="a9-feedback ' + (ui.enigmaOk ? 'ok' : 'err') + '">' + ui.enigmaFeedback + '</div>' : '') +
          (ui.enigmaOk ? '<div style="text-align:right;margin-top:0.75rem;"><button type="button" class="a9-btn a9-btn-ok" data-acao="entrar-duelo-bonus">Iniciar Duelo com Bônus →</button></div>' : '') +
        '</section>' +
      '</div>';
  }

  function renderDuelo() {
    var fase = obterFase(ui.faseNum);
    var av = obterAvatar(save.avatarId);
    var q = fase.duelo[ui.dueloIdx];
    if (!q) { concluirFase(); return; }

    var optsHtml = ui.dueloOpcoes.map(function (op, idx) {
      var eliminada = ui.dueloEliminadas.indexOf(idx) !== -1;
      var cls = 'a9-opt-btn';
      if (eliminada) cls += ' eliminada';
      if (ui.dueloRespondida) {
        if (op.originalIdx === q.correta) cls += ' correta';
        else if (ui.dueloEscolha === idx && !ui.dueloAcertou) cls += ' errada';
      }
      return (
        '<button type="button" class="' + cls + '" data-duelo-opt="' + idx + '" ' +
          ((ui.dueloRespondida || eliminada) ? 'disabled' : '') + '>' +
          '<span class="a9-opt-key">' + ['A', 'B', 'C', 'D'][idx] + '</span>' +
          '<span>' + op.texto + '</span>' +
        '</button>'
      );
    }).join('');

    var aliadosHtml = D.aliados.map(function (al) {
      var usado = !!ui.aliadosUsados[al.id];
      var pode = !usado && ui.sintonia >= 35 && !ui.dueloRespondida;
      return (
        '<button type="button" class="a9-aliado-btn ' + (usado ? 'usado' : '') + '" data-aliado="' + al.id + '" ' + (pode ? '' : 'disabled') + ' title="' + al.descGolpe + '">' +
          '<strong style="color:' + al.cor + ';">' + al.nome + '</strong>' +
          '<span>' + (usado ? 'Usado' : al.golpe + ' (35% Sintonia)') + '</span>' +
        '</button>'
      );
    }).join('');

    app.innerHTML =
      '<div class="a9-shell">' +
        '<div class="a9-topbar-local">' +
          '<button type="button" class="a9-btn a9-btn-ghost" data-acao="hub">← Mapa</button>' +
          '<span class="a9-badge-cod">' + fase.codigo + ' • DUELO ' + (ui.dueloIdx + 1) + '/' + fase.duelo.length + '</span>' +
          '<a href="' + fase.jogoUrl + '" class="a9-btn a9-btn-ghost" style="margin-left:auto;">🎮 Abrir ' + fase.jogoNome + '</a>' +
        '</div>' +

        '<section class="a9-arena">' +
          '<div class="a9-hp-row">' +
            '<div class="a9-hp-box">' +
              '<div class="a9-hp-head"><strong>' + save.nome + '</strong><span>' + ui.hpHeroi + '%</span></div>' +
              '<div class="a9-bar"><div class="a9-bar-fill verde" style="width:' + ui.hpHeroi + '%;"></div></div>' +
              '<div class="a9-hp-head" style="margin-top:0.35rem;"><span style="color:#22d3ee;">Sintonia ARQ-9</span><span>' + ui.sintonia + '%</span></div>' +
              '<div class="a9-bar thin"><div class="a9-bar-fill ciano" style="width:' + ui.sintonia + '%;"></div></div>' +
            '</div>' +
            '<div class="a9-hp-box">' +
              '<div class="a9-hp-head"><strong style="color:' + fase.vilao.cor + ';">' + fase.vilao.nome + '</strong><span>' + ui.hpVilao + '%</span></div>' +
              '<div class="a9-bar"><div class="a9-bar-fill vermelho" style="width:' + ui.hpVilao + '%;"></div></div>' +
              '<div class="a9-sub" style="margin-top:0.35rem;">' + fase.vilao.titulo + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="a9-duelo-sprites">' +
            '<div class="a9-sprite ' + (ui.shakeHeroi ? 'shake' : '') + '">' + svgRetrato(av.sigla, av.cor, 'rgba(15,23,42,0.9)', false, av.img) + '</div>' +
            '<div class="a9-balao-vilao">' + q.falaVilao + '</div>' +
            '<div class="a9-sprite ' + (ui.shakeVilao ? 'shake' : '') + '">' + svgRetrato(fase.vilao.sigla, fase.vilao.cor, 'rgba(15,23,42,0.9)', true, fase.vilao.img) + '</div>' +
          '</div>' +
        '</section>' +

        '<section class="a9-card">' +
          '<div class="a9-kicker">' + q.tema + '</div>' +
          '<div class="a9-enunciado">' + q.enunciado + '</div>' +
          '<div class="a9-opcoes-grid">' + optsHtml + '</div>' +

          '<div class="a9-aliados-bar">' + aliadosHtml + '</div>' +

          '<div class="a9-duelo-rodape">' +
            '<button type="button" class="a9-btn a9-btn-ghost" data-acao="dica">💡 Dica</button>' +
            (ui.dueloRespondida
              ? '<button type="button" class="a9-btn a9-btn-cyan" data-acao="prox-duelo">' +
                  ((ui.dueloIdx >= fase.duelo.length - 1 || ui.hpVilao <= 0) ? 'Finalizar Setor →' : 'Próximo Desafio →') +
                '</button>'
              : '') +
          '</div>' +

          (ui.dueloDicaVisivel ? '<div class="a9-feedback dica"><strong>Dica:</strong> ' + q.dica + '</div>' : '') +
          (ui.dueloFeedback ? '<div class="a9-feedback ' + (ui.dueloAcertou ? 'ok' : 'err') + '">' + ui.dueloFeedback + '</div>' : '') +
        '</section>' +
      '</div>';
  }

  function renderVitoria() {
    var fase = obterFase(ui.faseNum);
    var prox = ui.faseNum < 12 ? ui.faseNum + 1 : null;
    app.innerHTML =
      '<div class="a9-shell">' +
        '<section class="a9-card a9-vitoria-card">' +
          '<div class="a9-kicker" style="color:#10b981;">✓ SETOR RESTAURADO • ' + fase.codigo + '</div>' +
          '<h2>' + fase.local + ' liberado!</h2>' +
          '<div class="a9-vitoria-logs">' +
            fase.cenasVitoria.map(function (c) {
              var ehV = c.falante === 'vilao';
              var nome = ehV ? fase.vilao.nome : obterAliado(c.falante).nome;
              return '<div class="a9-log-line"><strong>' + nome + ':</strong> ' + interpolar(c.texto) + '</div>';
            }).join('') +
          '</div>' +
          '<div class="a9-item-unlock">' +
            '<span class="a9-item-icon">' + fase.item.icone + '</span>' +
            '<div>' +
              '<div class="a9-kicker">ITEM / CONCEITO ADICIONADO AO DOSSIÊ</div>' +
              '<strong>' + fase.item.nome + '</strong>' +
              '<p>' + fase.item.resumo + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="a9-vitoria-acoes">' +
            '<a href="' + fase.jogoUrl + '" class="a9-btn a9-btn-amber">🎮 Abrir Simulador: ' + fase.jogoNome + '</a>' +
            '<button type="button" class="a9-btn a9-btn-ghost" data-acao="hub">Voltar ao Mapa</button>' +
            (prox ? (function () {
              var faseProx = obterFase(prox);
              var livroProx = livroDaFase(faseProx);
              var codProx = String(prox).padStart(2, '0');
              return livroLiberado(livroProx)
                ? '<button type="button" class="a9-btn a9-btn-cyan" data-abrir-fase="' + prox + '">Próximo Setor (' + codProx + ') →</button>'
                : '<button type="button" class="a9-btn a9-btn-lock" data-abrir-fase="' + prox + '">' + SVG_LOCK9 + ' Setor ' + codProx + ' (aguarda Livro ' + livroProx + ')</button>';
            })() : '<button type="button" class="a9-btn a9-btn-ok" data-acao="final">Ver Relatório Final →</button>') +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function renderDossie() {
    var cards = D.fases.map(function (f) {
      var livroNum = livroDaFase(f);
      var livroOk = livroLiberado(livroNum);
      var tem = livroOk && (save.itens.indexOf(f.numero) !== -1 || save.modoLivre);
      var msgBloq = livroOk
        ? 'Conclua o setor correspondente para descriptografar este resumo de conceito.'
        : 'Este arquivo será liberado junto ao Livro ' + livroNum + '.';
      return (
        '<div class="a9-dossie-card ' + (tem ? '' : 'locked') + '">' +
          '<div class="a9-dossie-head">' +
            '<span>' + (tem ? f.item.icone : SVG_LOCK9) + '</span>' +
            '<div><strong>' + (tem ? f.item.nome : 'Arquivo Bloqueado') + '</strong><div class="a9-sub">' + f.codigo + ' • ' + f.ref + '</div></div>' +
          '</div>' +
          '<p>' + (tem ? f.item.resumo : msgBloq) + '</p>' +
        '</div>'
      );
    }).join('');
    app.innerHTML =
      '<div class="a9-shell">' +
        '<div class="a9-topbar-local">' +
          '<button type="button" class="a9-btn a9-btn-ghost" data-acao="hub">← Voltar ao Mapa</button>' +
          '<span class="a9-badge-cod">DOSSIÊ DE CONCEITOS • ' + save.itens.length + '/12</span>' +
        '</div>' +
        '<section class="a9-card">' +
          '<h2>Itens &amp; Conceitos do 9º Ano</h2>' +
          '<p class="a9-sub" style="margin-bottom:1rem;">Cola rápida desbloqueada ao concluir cada setor do Arquivo 9.</p>' +
          '<div class="a9-dossie-grid">' + cards + '</div>' +
        '</section>' +
      '</div>';
  }

  function renderFinal() {
    app.innerHTML =
      '<div class="a9-shell">' +
        '<section class="a9-card a9-vitoria-card">' +
          '<div class="a9-kicker" style="color:#22d3ee;">SYS://ARQUIVO_9 // DESCRIPTOGRAFADO</div>' +
          '<h2>VÉRTICE-9 Desativado — Campanha Concluída!</h2>' +
          '<p class="a9-lead">Parabéns, <strong>' + save.nome + '</strong>! Você concluiu os <strong>12 setores</strong>, acumulou <strong>' + save.xp + ' XP</strong> e reuniu todo o dossiê de Matemática do 9º Ano.</p>' +
          '<div class="a9-item-unlock">' +
            '<span class="a9-item-icon">' + SVG_FOLDER9 + '</span>' +
            '<div>' +
              '<div class="a9-kicker">LOG OCULTO RECUPERADO</div>' +
              '<strong>Conexão CMAT Detectada</strong>' +
              '<p>Os módulos antigos <em>“Sinal Fantasma”</em> (7º Ano) e <em>“Vila Brisa”</em> (8º Ano) foram arquivados com sucesso. O controle agora pertence à turma rumo ao Ensino Médio.</p>' +
            '</div>' +
          '</div>' +
          '<div class="a9-vitoria-acoes">' +
            '<button type="button" class="a9-btn a9-btn-cyan" data-acao="dossie">Abrir Dossiê Completo</button>' +
            '<button type="button" class="a9-btn a9-btn-ghost" data-acao="hub">Voltar ao Mapa</button>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function render() {
    if (ui.tela === 'hub') renderHub();
    else if (ui.tela === 'intro') renderIntro();
    else if (ui.tela === 'enigma') renderEnigma();
    else if (ui.tela === 'duelo') renderDuelo();
    else if (ui.tela === 'vitoria') renderVitoria();
    else if (ui.tela === 'dossie') renderDossie();
    else if (ui.tela === 'final') renderFinal();
    bind();
  }

  function bind() {
    app.querySelectorAll('[data-abrir-fase]').forEach(function (el) {
      el.addEventListener('click', function () {
        abrirFase(parseInt(el.getAttribute('data-abrir-fase'), 10));
      });
    });
    app.querySelectorAll('[data-avatar]').forEach(function (el) {
      el.addEventListener('click', function () {
        save.avatarId = el.getAttribute('data-avatar');
        var av = obterAvatar(save.avatarId);
        var listaAlvo = av.genero === 'f' ? (D.nomesSorteioF || []) : (D.nomesSorteioM || []);
        var listaOposta = av.genero === 'f' ? (D.nomesSorteioM || []) : (D.nomesSorteioF || []);
        var atual = (save.nome || '').trim();
        if (listaAlvo.length && (!atual || atual === 'Operador(a)' || listaOposta.indexOf(atual) !== -1)) {
          save.nome = listaAlvo[Math.floor(Math.random() * listaAlvo.length)];
        }
        gravarSave();
        render();
      });
    });
    app.querySelectorAll('[data-perfil]').forEach(function (el) {
      el.addEventListener('click', function () {
        save.perfilId = el.getAttribute('data-perfil');
        gravarSave();
        render();
      });
    });
    var inp = document.getElementById('a9-input-nome');
    if (inp) {
      inp.addEventListener('input', function () {
        save.nome = inp.value.trim() || 'Operador(a)';
      });
      inp.addEventListener('change', function () {
        save.nome = inp.value.trim() || 'Operador(a)';
        gravarSave();
      });
    }
    var slider = document.getElementById('a9-enigma-slider');
    if (slider) {
      slider.addEventListener('input', function () {
        ui.enigmaSliderVal = parseFloat(slider.value);
        var en = E.obter(ui.faseNum);
        var disp = app.querySelector('.a9-slider-val');
        if (disp) disp.textContent = en.unidade === 'R$' ? 'R$ ' + ui.enigmaSliderVal : ui.enigmaSliderVal + (en.unidade ? ' ' + en.unidade : '');
      });
    }
    app.querySelectorAll('[data-enigma-opt]').forEach(function (el) {
      el.addEventListener('click', function () {
        var en = E.obter(ui.faseNum);
        var idx = parseInt(el.getAttribute('data-enigma-opt'), 10);
        if (idx === en.correta) {
          ui.enigmaOk = true;
          ui.enigmaFeedback = '✓ Firewall exposto! A sub-rotina começa o duelo com −15 HP e sua equipe com +25% de Sintonia.';
        } else {
          ui.enigmaOk = false;
          ui.enigmaFeedback = '✗ Ainda não. Dica: ' + en.dica;
        }
        render();
      });
    });
    app.querySelectorAll('[data-duelo-opt]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (ui.dueloRespondida) return;
        var fase = obterFase(ui.faseNum);
        var q = fase.duelo[ui.dueloIdx];
        var idx = parseInt(el.getAttribute('data-duelo-opt'), 10);
        ui.dueloEscolha = idx;
        ui.dueloRespondida = true;
        var escolhida = ui.dueloOpcoes[idx];
        if (escolhida && escolhida.originalIdx === q.correta) {
          ui.dueloAcertou = true;
          ui.hpVilao = Math.max(0, ui.hpVilao - 28);
          ui.sintonia = Math.min(100, ui.sintonia + 20);
          ui.shakeVilao = true;
          ui.dueloFeedback = '✓ Acerto! ' + q.dica;
        } else {
          ui.dueloAcertou = false;
          ui.hpHeroi = Math.max(10, ui.hpHeroi - 18);
          ui.shakeHeroi = true;
          ui.dueloFeedback = '✗ Bloqueado pela sub-rotina. ' + q.dica;
        }
        render();
        setTimeout(function () { ui.shakeVilao = false; ui.shakeHeroi = false; }, 450);
      });
    });
    app.querySelectorAll('[data-aliado]').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-aliado');
        if (ui.aliadosUsados[id] || ui.sintonia < 35 || ui.dueloRespondida) return;
        var fase = obterFase(ui.faseNum);
        var q = fase.duelo[ui.dueloIdx];
        ui.aliadosUsados[id] = true;
        ui.sintonia = Math.max(0, ui.sintonia - 35);
        if (id === 'iris') {
          var erradas = [];
          ui.dueloOpcoes.forEach(function (op, i) {
            if (op.originalIdx !== q.correta && ui.dueloEliminadas.indexOf(i) === -1) erradas.push(i);
          });
          if (erradas.length) ui.dueloEliminadas.push(erradas[0]);
          aviso('Íris usou Scan de Sintaxe: 1 alternativa incorreta eliminada.');
        } else if (id === 'caio') {
          ui.hpVilao = Math.max(0, ui.hpVilao - 25);
          ui.shakeVilao = true;
          aviso('Caio usou Overclock: −25 HP na sub-rotina!');
        } else if (id === 'bela') {
          ui.hpHeroi = Math.min(100, ui.hpHeroi + 25);
          aviso('Bela usou Protocolo Estável: +25% de Integridade!');
        }
        render();
      });
    });
    app.querySelectorAll('[data-acao]').forEach(function (el) {
      el.addEventListener('click', function () {
        var acao = el.getAttribute('data-acao');
        if (acao === 'hub') { ui.tela = 'hub'; render(); }
        else if (acao === 'dossie') { ui.tela = 'dossie'; render(); }
        else if (acao === 'final') { ui.tela = 'final'; render(); }
        else if (acao === 'modo-livre') {
          save.modoLivre = !save.modoLivre;
          gravarSave();
          render();
        } else if (acao === 'reset') {
          if (confirm('Resetar todo o progresso salvo do Arquivo 9 neste navegador?')) {
            save = Object.assign({}, estadoPadrao);
            gravarSave();
            render();
          }
        } else if (acao === 'sortear-nome') {
          var av = obterAvatar(save.avatarId);
          var lista = av.genero === 'f' ? (D.nomesSorteioF || D.nomesSorteio) : (D.nomesSorteioM || D.nomesSorteio);
          var opcoes = lista.length > 1 ? lista.filter(function (n) { return n !== save.nome; }) : lista;
          save.nome = opcoes[Math.floor(Math.random() * opcoes.length)];
          gravarSave();
          render();
        } else if (acao === 'prox-cena') {
          var fase = obterFase(ui.faseNum);
          if (ui.cenaIdx < fase.cenasIntro.length - 1) { ui.cenaIdx++; render(); }
          else { ui.tela = 'enigma'; render(); }
        } else if (acao === 'pular-enigma') {
          iniciarDuelo(false);
        } else if (acao === 'entrar-duelo-bonus') {
          iniciarDuelo(true);
        } else if (acao === 'checar-slider') {
          var en = E.obter(ui.faseNum);
          var v = ui.enigmaSliderVal !== null ? ui.enigmaSliderVal : en.inicial;
          if (Math.abs(v - en.alvo) < 0.001) {
            ui.enigmaOk = true;
            ui.enigmaFeedback = '✓ Calibração exata! Firewall quebrado (−15 HP inicial na sub-rotina).';
          } else {
            ui.enigmaOk = false;
            ui.enigmaFeedback = '✗ Valor incorreto (' + v + '). Dica: ' + en.dica;
          }
          render();
        } else if (acao === 'dica') {
          ui.dueloDicaVisivel = !ui.dueloDicaVisivel;
          render();
        } else if (acao === 'prox-duelo') {
          var f = obterFase(ui.faseNum);
          if (ui.dueloIdx >= f.duelo.length - 1 || ui.hpVilao <= 0) {
            concluirFase();
          } else {
            ui.dueloIdx++;
            prepararQuestaoDuelo();
            render();
          }
        }
      });
    });
  }

  document.addEventListener('cmat:livros-acesso', function () {
    var emFase = ui.tela === 'intro' || ui.tela === 'enigma' || ui.tela === 'duelo' || ui.tela === 'vitoria';
    if (emFase) {
      var fase = obterFase(ui.faseNum);
      var livroNum = livroDaFase(fase);
      if (!livroLiberado(livroNum)) {
        aviso('O Livro ' + livroNum + ' foi fechado. Voltando ao Mapa da Rede.');
        ui.tela = 'hub';
      } else {
        return;
      }
    }
    render();
  });

  var params = null;
  try { params = new URLSearchParams(window.location.search); } catch (e) {}
  var faseInicial = params ? parseInt(params.get('fase'), 10) : NaN;
  if (faseInicial >= 1 && faseInicial <= 12 && faseDesbloqueada(faseInicial)) {
    abrirFase(faseInicial);
  } else {
    render();
  }
})();
