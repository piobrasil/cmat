/* =========================================================================
   CMAT 7º Ano — Sinal Fantasma: Motor Principal da Campanha Híbrida
   Galeria de Protagonistas • Mapa Vivo (6 Fendas) • Visual Novel • Enigma • Duelo
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  var SVG_EYE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
  var SVG_MIND = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"></path></svg>';
  var SVG_ZAP = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>';
  var SVG_SYNC = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>';
  var SVG_LOCK7 = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
  'use strict';

  var STORAGE_KEY = 'cmat_sinal_fantasma_v1';
  var D = window.CMAT_SF_DADOS;
  var E = window.CMAT_SF_ENIGMAS;
  if (!D) return;

  function estadoPadrao() {
    return {
      criado: false,
      nome: 'Lucas',
      papel: 'estrategista',
      heroiId: 'heroi-01',
      insignia: 'prisma',
      atributos: { olho: 4, mente: 3, cintura: 2, sintonia: 3 },
      fasesConcluidas: [],
      habilidades: []
    };
  }

  function carregar() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return estadoPadrao();
      var parsed = Object.assign(estadoPadrao(), JSON.parse(raw));
      if (!D.PROTAGONISTAS.some(function (h) { return h.id === parsed.heroiId; })) parsed.heroiId = 'heroi-01';
      return parsed;
    } catch (e) {
      return estadoPadrao();
    }
  }

  function salvar(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
    if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.sincronizarPassaporteAgora === 'function') {
      try { window.CMAT_PERFIL.sincronizarPassaporteAgora(); } catch (e) {}
    }
  }

  var state = carregar();
  var faseAtiva = null;

  function livroLiberado(numLivro) {
    var n = parseInt(numLivro, 10);
    if (isNaN(n) || n <= 1) return true;
    if (window.CMAT && typeof window.CMAT.livroEstaLiberado === 'function') {
      return window.CMAT.livroEstaLiberado(n);
    }
    return false;
  }

  function regiaoLiberada(reg) {
    return !!(reg && reg.jogavel && D.FASES[reg.fase] && livroLiberado(reg.livro));
  }

  function amigosResolvidos() {
    var nomeHero = (state.nome || '').trim().toLowerCase();
    return D.AMIGOS_BASE.map(function (a) {
      return Object.assign({}, a, { nomeFinal: (a.nome.toLowerCase() === nomeHero) ? a.alt : a.nome });
    });
  }

  function formatarTexto(txt) {
    var am = amigosResolvidos();
    return txt
      .replace(/\{HERO\}/g, state.nome || 'Lucas')
      .replace(/\{TAINA\}/g, am[0].nomeFinal)
      .replace(/\{BRENO\}/g, am[1].nomeFinal)
      .replace(/\{MALU\}/g, am[2].nomeFinal);
  }

  function getHeroiAtual() {
    return D.PROTAGONISTAS.find(function (h) { return h.id === state.heroiId; }) || D.PROTAGONISTAS[0];
  }

  function getInsigniaAtual() {
    return D.INSIGNIAS.find(function (i) { return i.id === state.insignia; }) || D.INSIGNIAS[0];
  }

  function renderRetratoHeroi(heroi, size) {
    var s = size || 88;
    var h = Math.round(s * 1.15);
    return '<div style="width:' + s + 'px; height:' + h + 'px; margin:0 auto; border-radius:14px; background:radial-gradient(circle at 50% 35%, ' + heroi.corFundo + '44 0%, #0f172a 85%); border:2px solid ' + heroi.corDestaque + '; overflow:hidden; display:flex; align-items:flex-end; justify-content:center; padding-top:4px; box-shadow:0 6px 14px rgba(0,0,0,0.38);">' +
      '<img src="' + heroi.img + '" alt="' + heroi.rotulo + '" style="width:100%; height:100%; object-fit:contain; object-position:bottom; filter:drop-shadow(0 4px 8px rgba(0,0,0,0.45)); display:block;" />' +
    '</div>';
  }

  function renderApp() {
    var root = document.getElementById('vb-app');
    if (!root) return;
    faseAtiva = null;
    if (!state.criado) renderCriador(root);
    else renderHubMapa(root);
  }

  function renderCriador(root) {
    var papelAtual = D.PAPEIS.find(function (p) { return p.id === state.papel; }) || D.PAPEIS[0];
    var heroiAtual = getHeroiAtual();

    root.innerHTML =
      '<div class="vb-card-escuro">' +
        '<span class="fase-tag ciano">Sinal Fantasma • Campanha Oficial do 7º Ano</span>' +
        '<h2 style="font-size:1.45rem; color:#f8fafc; margin:0.3rem 0 0.5rem;">Escolha seu Protagonista para Fechar as Fendas</h2>' +
        '<p style="color:#cbd5e1; font-size:0.9rem; margin-bottom:1.1rem;">Um apagão misterioso abriu <strong>6 Fendas de Distorção</strong> pela cidade, comandadas pela excêntrica <strong>Liga dos Trapaceiros</strong>. Escolha seu personagem e sua função para liderar a turma!</p>' +

        '<div class="grid-2" style="align-items:start;">' +
          '<div style="display:flex; flex-direction:column; gap:0.85rem;">' +
            '<div class="vb-nome-card">' +
              '<div>' + renderRetratoHeroi(heroiAtual, 84) + '</div>' +
              '<div style="flex:1; min-width:0;">' +
                '<label for="vb-inp-nome" style="font-size:0.78rem; font-weight:700; color:#94a3b8; display:block; margin-bottom:0.25rem;">Seu nome na história</label>' +
                '<div class="vb-nome-row">' +
                  '<input id="vb-inp-nome" type="text" maxlength="18" value="' + state.nome + '" class="vb-nome-input" />' +
                  '<button id="vb-btn-sortear" type="button" class="btn-arena ciano" style="width:auto; padding:0.5rem 0.85rem; flex-shrink:0;">Sortear</button>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div style="background:#0f172a; padding:0.9rem; border-radius:14px; border:1px solid #334155;">' +
              '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#94a3b8; margin-bottom:0.65rem;">Galeria de Protagonistas</div>' +
              '<div class="vb-herois-grid">' +
                D.PROTAGONISTAS.map(function (h) {
                  return '<button type="button" class="vb-heroi-card' + (h.id === state.heroiId ? ' ativo' : '') + '" data-heroi="' + h.id + '">' +
                    renderRetratoHeroi(h, 66) +
                    '<div class="vb-heroi-rotulo">' + h.rotulo + '</div>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex; flex-direction:column; gap:0.85rem;">' +
            '<div style="background:#0f172a; padding:0.9rem; border-radius:14px; border:1px solid #334155;">' +
              '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#94a3b8; margin-bottom:0.55rem;">Papel na Equipe</div>' +
              '<div style="display:flex; flex-direction:column; gap:0.45rem;">' +
                D.PAPEIS.map(function (p) {
                  var at = p.id === state.papel;
                  return '<button type="button" data-papel="' + p.id + '" style="text-align:left; padding:0.65rem 0.8rem; border-radius:10px; border:2px solid ' + (at ? '#38bdf8' : '#334155') + '; background:' + (at ? 'rgba(56,189,248,0.14)' : '#111827') + '; color:#f8fafc; cursor:pointer;">' +
                    '<div style="font-weight:800; font-size:0.88rem;">' + p.nome + '</div>' +
                    '<div style="font-size:0.78rem; color:#cbd5e1; margin-top:0.15rem;">' + p.desc + '</div>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div style="background:#0f172a; padding:0.9rem; border-radius:14px; border:1px solid #334155;">' +
              '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#94a3b8; margin-bottom:0.5rem;">Atributos Iniciais (' + papelAtual.nome + ')</div>' +
              '<div class="vb-attrs-grid">' +
                '<div class="vb-attr"><span>' + SVG_EYE + 'Olho Vivo</span><strong>Nív. ' + papelAtual.bonus.olho + '</strong></div>' +
                '<div class="vb-attr"><span>' + SVG_MIND + 'Mente Rápida</span><strong>Nív. ' + papelAtual.bonus.mente + '</strong></div>' +
                '<div class="vb-attr"><span>' + SVG_ZAP + 'Jogo de Cintura</span><strong>Nív. ' + papelAtual.bonus.cintura + '</strong></div>' +
                '<div class="vb-attr"><span>' + SVG_SYNC + 'Sintonia</span><strong>Nív. ' + papelAtual.bonus.sintonia + '</strong></div>' +
              '</div>' +
            '</div>' +

            '<button id="vb-btn-iniciar" type="button" class="btn-arena esmeralda" style="padding:0.85rem; font-size:0.96rem;">Confirmar Personagem e Abrir Mapa das Fendas →</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var inp = document.getElementById('vb-inp-nome');
    inp.addEventListener('input', function () { state.nome = inp.value.trim() || 'Lucas'; });
    document.getElementById('vb-btn-sortear').addEventListener('click', function () {
      var h = getHeroiAtual();
      var lista = h.genero === 'f' ? (D.NOMES_SORTEIO_F || D.NOMES_SORTEIO) : (D.NOMES_SORTEIO_M || D.NOMES_SORTEIO);
      var opcoes = lista.length > 1 ? lista.filter(function (n) { return n !== state.nome; }) : lista;
      state.nome = opcoes[Math.floor(Math.random() * opcoes.length)];
      inp.value = state.nome;
    });
    root.querySelectorAll('[data-heroi]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.heroiId = b.getAttribute('data-heroi');
        var h = getHeroiAtual();
        var listaAlvo = h.genero === 'f' ? (D.NOMES_SORTEIO_F || []) : (D.NOMES_SORTEIO_M || []);
        var listaOposta = h.genero === 'f' ? (D.NOMES_SORTEIO_M || []) : (D.NOMES_SORTEIO_F || []);
        var atual = (state.nome || '').trim();
        if (listaAlvo.length && (!atual || listaOposta.indexOf(atual) !== -1)) {
          state.nome = listaAlvo[Math.floor(Math.random() * listaAlvo.length)];
        }
        renderCriador(root);
      });
    });
    root.querySelectorAll('[data-papel]').forEach(function (b) {
      b.addEventListener('click', function () { state.papel = b.getAttribute('data-papel'); renderCriador(root); });
    });
    document.getElementById('vb-btn-iniciar').addEventListener('click', function () {
      var p = D.PAPEIS.find(function (x) { return x.id === state.papel; }) || D.PAPEIS[0];
      state.criado = true;
      state.atributos = Object.assign({}, p.bonus);
      salvar(state);
      renderApp();
    });
  }

  function renderHubMapa(root) {
    var heroi = getHeroiAtual();
    var ins = getInsigniaAtual();
    var concl = state.fasesConcluidas || [];
    var am = amigosResolvidos();

    var circulosMascara = D.REGIOES.map(function (r) {
      if (concl.indexOf(r.fase) === -1) return '';
      return '<circle cx="' + (r.x * 16) + '" cy="' + (r.y * 9) + '" r="' + (r.raio * 16) + '" fill="url(#sfGradRest)" />';
    }).join('');

    var pinosHtml = D.REGIOES.map(function (r) {
      var feita = concl.indexOf(r.fase) !== -1;
      var liberada = regiaoLiberada(r);
      var cls = !liberada ? 'futura' : (feita ? 'concluida' : 'disponivel');
      var titulo = 'Fase ' + r.fase + ' — ' + r.nome + (liberada ? '' : ' (aguarda Livro ' + r.livro + ')');
      var label = 'F' + r.fase + ': ' + r.nome + (liberada ? '' : ' • Livro ' + r.livro);
      return '<button type="button" class="vb-pino ' + cls + '" data-fase="' + r.fase + '" style="left:' + r.x + '%; top:' + r.y + '%;" title="' + titulo + '">' +
        (!liberada ? SVG_LOCK7 : (feita ? '✓' : r.fase)) +
        '<span class="vb-pino-label">' + label + '</span>' +
      '</button>';
    }).join('');

    root.innerHTML =
      '<div class="vb-hub-grid">' +
        '<div class="vb-card-escuro">' +
          '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.8rem; margin-bottom:0.85rem;">' +
            '<div>' +
              '<span class="fase-tag ciano">Mapa Vivo das Fendas • ' + concl.length + '/6 Fendas Fechadas</span>' +
              '<h2 style="font-size:1.35rem; color:#f8fafc; margin:0.2rem 0 0;">Sinal Fantasma — Cidade em Distorção</h2>' +
            '</div>' +
            '<div style="display:flex; gap:0.5rem; flex-wrap:wrap;">' +
              '<button id="sf-btn-editar-heroi" type="button" class="btn btn-outline btn-sm" style="background:#1e293b; color:#f8fafc; border-color:#475569;">Trocar Protagonista</button>' +
            '</div>' +
          '</div>' +

          '<div class="vb-mapa-wrap">' +
            '<svg class="vb-mapa-svg" viewBox="0 0 1600 900" role="img" aria-label="Mapa Vivo de Sinal Fantasma com 6 Fendas">' +
              '<defs>' +
                '<filter id="sfDist"><feColorMatrix type="saturate" values="0.18"/></filter>' +
                '<radialGradient id="sfGradRest"><stop offset="55%" stop-color="white" stop-opacity="1"/><stop offset="100%" stop-color="white" stop-opacity="0"/></radialGradient>' +
                '<mask id="sfMascara"><rect width="1600" height="900" fill="black"/>' + circulosMascara + '</mask>' +
              '</defs>' +
              '<image href="../assets/img/jogo-7ano/mapa-sinal-fantasma.jpg" width="1600" height="900" filter="url(#sfDist)" />' +
              '<image href="../assets/img/jogo-7ano/mapa-sinal-fantasma.jpg" width="1600" height="900" mask="url(#sfMascara)" />' +
            '</svg>' +
            pinosHtml +
            '<div class="vb-watermark">Prof. Pedro Ivo Brasil</div>' +
          '</div>' +
          '<div class="vb-aviso-tela">Clique em uma fenda roxa pulsante (liberada conforme os livros abertos) para iniciar.</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div class="vb-card-escuro">' +
            '<div style="display:flex; align-items:center; gap:0.9rem; margin-bottom:0.85rem;">' +
              renderRetratoHeroi(heroi, 72) +
              '<div>' +
                '<span class="fase-tag esmeralda">' + ins.icone + ' ' + ins.nome + '</span>' +
                '<h3 style="margin:0.25rem 0 0.1rem; font-size:1.15rem;">' + state.nome + '</h3>' +
                '<div style="font-size:0.8rem; color:#94a3b8;">Habilidades: ' + (state.habilidades.length ? state.habilidades.join(' • ') : 'Nenhuma ainda — feche a Fenda 1!') + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="vb-attrs-grid">' +
              '<div class="vb-attr"><span>' + SVG_EYE + 'Olho Vivo</span><strong>Nív. ' + state.atributos.olho + '</strong></div>' +
              '<div class="vb-attr"><span>' + SVG_MIND + 'Mente Rápida</span><strong>Nív. ' + state.atributos.mente + '</strong></div>' +
              '<div class="vb-attr"><span>' + SVG_ZAP + 'Jogo de Cintura</span><strong>Nív. ' + state.atributos.cintura + '</strong></div>' +
              '<div class="vb-attr"><span>' + SVG_SYNC + 'Sintonia</span><strong>Nív. ' + state.atributos.sintonia + '</strong></div>' +
            '</div>' +
          '</div>' +

          '<div class="vb-card-escuro">' +
            '<span class="fase-tag ouro">Sua Turma na Missão</span>' +
            '<div class="vb-turma-grid">' +
              am.map(function (a) {
                return '<div class="vb-turma-card">' +
                  '<img src="' + a.img + '" alt="' + a.nomeFinal + '" class="vb-turma-sprite" />' +
                  '<strong style="font-size:0.85rem; color:' + a.cor + ';">' + a.nomeFinal + '</strong>' +
                  '<span style="font-size:0.72rem; color:#94a3b8;">' + a.papel + '</span>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('sf-btn-editar-heroi').addEventListener('click', function () {
      state.criado = false;
      renderApp();
    });
    root.querySelectorAll('.vb-pino').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = parseInt(btn.getAttribute('data-fase'), 10);
        var reg = D.REGIOES.find(function (r) { return r.fase === f; });
        if (!reg) return;
        if (!reg.jogavel || !D.FASES[f] || !livroLiberado(reg.livro)) {
          if (window.CMAT && window.CMAT.mostrarAviso) {
            window.CMAT.mostrarAviso('A Fase ' + f + ' (' + reg.nome + ') será liberada junto ao Livro ' + reg.livro + '!');
          }
          return;
        }
        iniciarFase(root, D.FASES[f]);
      });
    });
  }

  function iniciarFase(root, fase) {
    var regFase = D.REGIOES.find(function (r) { return r.fase === fase.numero; });
    if (!regiaoLiberada(regFase)) {
      if (window.CMAT && window.CMAT.mostrarAviso) {
        window.CMAT.mostrarAviso('A Fase ' + fase.numero + ' será liberada quando o Livro ' + (regFase ? regFase.livro : '') + ' for aberto!');
      }
      renderApp();
      return;
    }
    faseAtiva = fase.numero;
    var idxCena = 0;
    var am = amigosResolvidos();
    var heroi = getHeroiAtual();

    function spriteDe(falante) {
      if (falante === 'vilao') return { nome: fase.vilao.nome, cor: '#f87171', img: fase.vilao.img };
      if (falante === 'taina') return { nome: am[0].nomeFinal, cor: am[0].cor, img: am[0].img };
      if (falante === 'breno') return { nome: am[1].nomeFinal, cor: am[1].cor, img: am[1].img };
      if (falante === 'malu') return { nome: am[2].nomeFinal, cor: am[2].cor, img: am[2].img };
      return { nome: state.nome, cor: '#38bdf8', img: heroi.img };
    }

    function renderDialogo(lista, cenarioImg, onFim) {
      var cena = lista[idxCena];
      var sp = spriteDe(cena.falante);
      root.innerHTML =
        '<div class="vb-card-escuro">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.75rem; flex-wrap:wrap;">' +
            '<div><span class="fase-tag ciano">' + fase.titulo + '</span></div>' +
            '<button id="sf-voltar-mapa" type="button" class="btn btn-outline btn-sm" style="background:#1e293b; color:#f8fafc; border-color:#475569;">← Mapa das Fendas</button>' +
          '</div>' +
          '<div class="vb-palco-vn">' +
            '<div class="vb-palco-visual">' +
              '<img src="' + cenarioImg + '" alt="' + fase.titulo + '" class="vb-palco-bg" />' +
              '<div class="vb-palco-grad"></div>' +
              '<div class="vb-sprite-wrap ' + (cena.lado || 'esq') + '">' +
                '<img src="' + sp.img + '" alt="' + sp.nome + '" class="vb-sprite-img" />' +
              '</div>' +
              '<div class="vb-watermark">Prof. Pedro Ivo Brasil</div>' +
            '</div>' +
            '<div class="vb-dialogo-overlay">' +
              '<span class="vb-falante-pill" style="background:' + sp.cor + ';">' + sp.nome + '</span>' +
              '<p style="margin:0 0 0.85rem; color:#f8fafc; font-size:0.95rem; line-height:1.5;">' + formatarTexto(cena.texto) + '</p>' +
              '<div style="display:flex; justify-content:flex-end;">' +
                '<button id="sf-prox-cena" type="button" class="btn-arena ciano" style="width:auto; padding:0.55rem 1.2rem;">' + (idxCena < lista.length - 1 ? 'Continuar →' : 'Avançar para a Ação →') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.getElementById('sf-voltar-mapa').addEventListener('click', function () { renderApp(); });
      document.getElementById('sf-prox-cena').addEventListener('click', function () {
        idxCena++;
        if (idxCena < lista.length) renderDialogo(lista, cenarioImg, onFim);
        else onFim();
      });
    }

    function iniciarEnigma() {
      root.innerHTML =
        '<div class="vb-card-escuro">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">' +
            '<span class="fase-tag ciano">' + fase.titulo + ' • Ato 2: Enigma Geométrico</span>' +
            '<button id="sf-voltar-mapa" type="button" class="btn btn-outline btn-sm" style="background:#1e293b; color:#f8fafc; border-color:#475569;">← Mapa</button>' +
          '</div>' +
          '<div id="sf-enigma-host"></div>' +
        '</div>';
      document.getElementById('sf-voltar-mapa').addEventListener('click', function () { renderApp(); });
      E.montar(fase.numero, document.getElementById('sf-enigma-host'), iniciarDuelo);
    }

    function iniciarDuelo() {
      var hpHeroi = 100, hpVilao = fase.vilao.energiaMax, qIdx = 0;

      function renderQuestao() {
        var q = fase.duelo[qIdx];
        var opts = q.opcoes.map(function (o, i) { return { texto: o, correta: i === q.correta }; });
        opts.sort(function () { return Math.random() - 0.5; });

        root.innerHTML =
          '<div class="vb-card-escuro">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.7rem; flex-wrap:wrap; gap:0.5rem;">' +
              '<span class="fase-tag ouro">Duelo Tático ' + (qIdx + 1) + '/' + fase.duelo.length + ' • ' + q.tema + '</span>' +
              '<button id="sf-voltar-mapa" type="button" class="btn btn-outline btn-sm" style="background:#1e293b; color:#f8fafc; border-color:#475569;">← Mapa</button>' +
            '</div>' +

            '<div class="vb-arena-duelo">' +
              '<img src="' + fase.cenarioInterditado + '" alt="" class="vb-palco-bg" style="opacity:0.45;" />' +
              '<div class="grid-2" style="position:relative; z-index:4; margin-bottom:0.5rem;">' +
                '<div class="vb-barra-card">' +
                  '<div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800;"><span>' + state.nome + ' &amp; Turma</span><span>' + hpHeroi + '%</span></div>' +
                  '<div class="vb-barra-trilha"><div class="vb-barra-fill verde" style="width:' + hpHeroi + '%;"></div></div>' +
                '</div>' +
                '<div class="vb-barra-card">' +
                  '<div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800;"><span>' + fase.vilao.nome + '</span><span>' + hpVilao + '%</span></div>' +
                  '<div class="vb-barra-trilha"><div class="vb-barra-fill vermelho" style="width:' + hpVilao + '%;"></div></div>' +
                '</div>' +
              '</div>' +
              '<div class="vb-duelo-sprites">' +
                '<div class="vb-duelo-lado"><img id="sf-sp-h" src="' + heroi.img + '" alt="" class="vb-duelo-sprite" /></div>' +
                '<div class="vb-duelo-lado"><img id="sf-sp-v" src="' + fase.vilao.img + '" alt="" class="vb-duelo-sprite" /></div>' +
              '</div>' +
              '<div class="vb-fala-vilao-balao"><strong>' + fase.vilao.nome + ':</strong> ' + q.falaVilao + '</div>' +
            '</div>' +

            '<div style="background:#0f172a; border:1px solid #334155; border-radius:12px; padding:1rem;">' +
              '<p style="margin:0 0 0.8rem; font-size:0.96rem; color:#f8fafc;">' + q.enunciado + '</p>' +
              '<div class="grid-2" style="gap:0.55rem;">' +
                opts.map(function (o, i) {
                  return '<button type="button" class="btn-arena ciano sf-opt-duelo" data-ok="' + (o.correta ? '1' : '0') + '">' + o.texto + '</button>';
                }).join('') +
              '</div>' +
              '<div id="sf-duelo-fb" style="margin-top:0.75rem; font-size:0.86rem;"></div>' +
            '</div>' +
          '</div>';

        document.getElementById('sf-voltar-mapa').addEventListener('click', function () { renderApp(); });
        root.querySelectorAll('.sf-opt-duelo').forEach(function (b) {
          b.addEventListener('click', function () {
            var ok = b.getAttribute('data-ok') === '1';
            var fb = document.getElementById('sf-duelo-fb');
            if (ok) {
              hpVilao = Math.max(0, hpVilao - 20);
              var sv = document.getElementById('sf-sp-v');
              if (sv) sv.classList.add('dano');
              fb.innerHTML = '<strong style="color:#34d399;">✓ Golpe certeiro! ' + q.dica + '</strong>';
              root.querySelectorAll('.sf-opt-duelo').forEach(function (x) { x.disabled = true; });
              setTimeout(function () {
                qIdx++;
                if (qIdx < fase.duelo.length) renderQuestao();
                else concluirFase();
              }, 950);
            } else {
              hpHeroi = Math.max(15, hpHeroi - 15);
              var sh = document.getElementById('sf-sp-h');
              if (sh) sh.classList.add('dano');
              b.disabled = true;
              b.style.opacity = '0.4';
              fb.innerHTML = '<strong style="color:#fbbf24;">Ops! Dica da ' + am[0].nomeFinal + ': ' + q.dica + '</strong>';
            }
          });
        });
      }

      renderQuestao();
    }

    function concluirFase() {
      if (state.fasesConcluidas.indexOf(fase.numero) === -1) {
        state.fasesConcluidas.push(fase.numero);
        if (state.habilidades.indexOf(fase.recompensa.habilidade) === -1) {
          state.habilidades.push(fase.recompensa.habilidade);
        }
        Object.keys(fase.recompensa.bonus).forEach(function (k) {
          state.atributos[k] = Math.min(10, (state.atributos[k] || 1) + fase.recompensa.bonus[k]);
        });
        salvar(state);
      }
      idxCena = 0;
      renderDialogo(fase.cenasVitoria, fase.cenarioRestaurado, function () {
        var MAPA_REV_7 = {
          1: ['livro-1/revisao-geo-cap-01.html', 'Voltar à Revisão do Capítulo 1'],
          2: ['livro-2/revisao-geo-cap-02.html', 'Voltar à Revisão do Capítulo 2'],
          3: ['livro-3/revisao-geo-cap-03.html', 'Voltar à Revisão do Capítulo 3'],
          4: ['livro-4/revisao-geo-cap-04.html', 'Voltar à Revisão do Capítulo 4'],
          5: ['livro-5/revisao-geo-cap-06.html', 'Voltar à Revisão do Capítulo 6'],
          6: ['livro-6/revisao-geo-cap-07.html', 'Voltar à Revisão do Capítulo 7']
        };
        var revInfo = MAPA_REV_7[fase.numero] || MAPA_REV_7[1];
        root.innerHTML =
          '<div class="vb-card-escuro" style="text-align:center;">' +
            '<div style="position:relative; border-radius:14px; overflow:hidden; border:2px solid #10b981; margin-bottom:1.1rem; max-height:260px;">' +
              '<img src="' + fase.cenarioRestaurado + '" alt="' + fase.titulo + ' Restaurado" style="width:100%; height:240px; object-fit:cover; display:block;" />' +
              '<span class="vb-watermark">Prof. Pedro Ivo Brasil</span>' +
            '</div>' +
            '<span class="fase-tag esmeralda">Fenda ' + fase.numero + '/6 Fechada!</span>' +
            '<h2 style="font-size:1.5rem; color:#f8fafc; margin:0.4rem 0;">' + fase.titulo + ' Restaurada!</h2>' +
            '<p style="color:#cbd5e1; max-width:620px; margin:0 auto 1rem;">Parabéns, <strong>' + state.nome + '</strong>! A turma venceu <strong>' + fase.vilao.nome + '</strong> e fechou mais uma fenda do Sinal Fantasma!</p>' +
            '<div style="display:inline-flex; flex-wrap:wrap; gap:0.75rem; justify-content:center; margin-bottom:1.15rem;">' +
              '<span class="fase-tag esmeralda">Habilidade: ' + fase.recompensa.habilidade + '</span>' +
            '</div>' +
            '<div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">' +
              '<button id="sf-btn-ver-mapa" type="button" class="btn-arena esmeralda" style="width:auto; padding:0.65rem 1.25rem;">Ver Mapa Restaurado →</button>' +
              '<a href="' + revInfo[0] + '" class="btn-arena ciano" style="width:auto; padding:0.65rem 1.15rem;">' + revInfo[1] + '</a>' +
            '</div>' +
          '</div>';
        document.getElementById('sf-btn-ver-mapa').addEventListener('click', function () { renderApp(); });
      });
    }

    renderDialogo(fase.cenasIntro, fase.cenarioInterditado, iniciarEnigma);
  }

  document.addEventListener('cmat:livros-acesso', function () {
    if (faseAtiva !== null) {
      var reg = D.REGIOES.find(function (r) { return r.fase === faseAtiva; });
      if (!regiaoLiberada(reg)) {
        if (window.CMAT && window.CMAT.mostrarAviso) {
          window.CMAT.mostrarAviso('O Livro ' + (reg ? reg.livro : '') + ' foi fechado. Voltando ao Mapa das Fendas.');
        }
        renderApp();
      }
      return;
    }
    if (state.criado) {
      renderApp();
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    renderApp();
    var params = new URLSearchParams(window.location.search);
    var f = parseInt(params.get('fase'), 10);
    var regParam = D.REGIOES.find(function (r) { return r.fase === f; });
    if (f && regiaoLiberada(regParam) && state.criado) {
      iniciarFase(document.getElementById('vb-app'), D.FASES[f]);
    }
  });
})();
