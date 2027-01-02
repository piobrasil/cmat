/* =========================================================================
   CMAT — Área Olímpica • Controlador Principal (Novo Padrão CMAT 2027)
   - Pré-filtro automático por série (7º → Nível 1 • 8º/9º → Nível 2)
   - Retorno bidirecional Problema ↔ Técnica
   - Pistas em destaque principal • Ver solução discreto
   - Videoteca 100% reproduzível dentro da CMAT (10 vídeos + 4 playlists)
   - Zero emojis (ícones SVG monocromáticos minimalistas)
   ========================================================================= */
(function () {
  'use strict';

  var CHAVE_FEITOS = 'cmat_olimpica_feitos_v1';
  var DADOS = window.__CMAT_OLIMPICA_DATA__ || { problemas: [], tecnicas: [], videos: [], mundoAfora: {} };
  var FIGS = window.CMAT_OLIMPICA_FIGS || { render: function () { return ''; }, capaVideo: function () { return ''; } };
  var SIMS = window.CMAT_OLIMPICA_SIMS || { iniciar: function () {}, fecharGuia: function () {} };

  var params = new URLSearchParams(window.location.search || '');
  var serie = params.get('serie') || '9ano';
  if (['7ano', '8ano', '9ano'].indexOf(serie) === -1) serie = '9ano';
  var rotuloSerie = serie === '7ano' ? '7º Ano' : (serie === '8ano' ? '8º Ano' : '9º Ano');
  var nivelInicial = serie === '7ano' ? '1' : '2';

  var feitos = lerFeitos();
  var simsIniciadas = false;
  var ultimoProblemaOrigem = null;

  /* Ícones SVG monocromáticos minimalistas */
  function ico(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }
  var ICO_BULB = ico('<path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"></path>');
  var ICO_EYE = ico('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>');
  var ICO_BOOK = ico('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>');
  var ICO_SLIDERS = ico('<line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>');
  var ICO_GLOBE = ico('<circle cx="12" cy="12" r="9.5"></circle><line x1="2.5" y1="12" x2="21.5" y2="12"></line><path d="M12 2.5a15 15 0 0 1 0 19"></path><path d="M12 2.5a15 15 0 0 0 0 19"></path>');
  var ICO_AWARD = ico('<circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>');
  var ICO_BUILD = ico('<path d="M3 21h18"></path><path d="M5 21V7l7-4 7 4v14"></path><path d="M9 12h6"></path>');
  var ICO_BACK = ico('<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>');
  var ICO_CHECK = ico('<polyline points="20 6 9 17 4 12"></polyline>');

  function lerFeitos() {
    try {
      var raw = localStorage.getItem(CHAVE_FEITOS);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }

  function salvarFeito(id) {
    feitos[id] = true;
    try { localStorage.setItem(CHAVE_FEITOS, JSON.stringify(feitos)); } catch (e) {}
    atualizarStats();
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function configurarIdentidadeSerie() {
    var tr = document.getElementById('olim-trilha-serie');
    if (tr) tr.textContent = rotuloSerie;
    var gt = document.getElementById('olim-gaveta-titulo');
    if (gt) gt.textContent = 'CMAT • ' + rotuloSerie;
    var bh = document.getElementById('olim-brand-home');
    if (bh) bh.href = serie === '9ano' ? 'index.html' : (serie + '/index.html');
    var hk = document.getElementById('olim-hero-kicker');
    if (hk) hk.textContent = 'Treinamento Livre • ' + rotuloSerie + ' • OBMEP Nível ' + nivelInicial;
    var selN = document.getElementById('olim-filtro-nivel');
    if (selN) selN.value = nivelInicial;
    var dica = document.getElementById('olim-dica-serie');
    if (dica) {
      dica.textContent = 'Pré-filtrado para o ' + rotuloSerie + ' (Nível ' + nivelInicial + ' OBMEP). Você pode alternar para todos os níveis quando quiser.';
    }
  }

  function atualizarStats() {
    var doNivel = DADOS.problemas.filter(function (p) { return String(p.nivel) === nivelInicial; });
    var feitosNivel = doNivel.filter(function (p) { return !!feitos[p.id]; }).length;
    var pct = doNivel.length ? Math.round((feitosNivel / doNivel.length) * 100) : 0;

    var el = document.getElementById('olim-stat-feitos');
    if (el) el.textContent = feitosNivel + '/' + doNivel.length;
    var lbl = document.getElementById('olim-stat-feitos-lbl');
    if (lbl) lbl.textContent = 'Feitos no Nível ' + nivelInicial + ' (' + rotuloSerie + ')';
    var bar = document.getElementById('olim-stat-bar');
    if (bar) bar.style.width = pct + '%';

    var st = document.getElementById('olim-stat-tec');
    if (st) st.textContent = String(DADOS.tecnicas.length);
    var sv = document.getElementById('olim-stat-vids');
    if (sv) sv.textContent = String(DADOS.videos.length);
    var cva = document.getElementById('olim-cont-vid-aba');
    if (cva) cva.textContent = String(DADOS.videos.length);
  }

  /* ==================== ABAS ==================== */
  function ativarAba(nome, focoSimId) {
    document.querySelectorAll('.olim-aba-btn').forEach(function (btn) {
      var ativo = btn.getAttribute('data-aba') === nome;
      btn.classList.toggle('ativo', ativo);
      btn.setAttribute('aria-selected', ativo ? 'true' : 'false');
    });
    document.querySelectorAll('.olim-painel').forEach(function (p) {
      p.classList.toggle('ativo', p.id === 'painel-' + nome);
    });
    if (nome === 'simulacoes' && !simsIniciadas) {
      simsIniciadas = true;
      SIMS.iniciar(document.getElementById('olim-lista-simulacoes'), serie);
    }
    if (focoSimId) {
      setTimeout(function () {
        var alvo = document.getElementById('sim-' + focoSimId);
        if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  /* ==================== ABA 1: PROBLEMAS ==================== */
  function popularFiltroTemas() {
    var sel = document.getElementById('olim-filtro-tema');
    if (!sel) return;
    var vistos = {};
    DADOS.problemas.forEach(function (p) {
      if (!vistos[p.tema]) {
        vistos[p.tema] = true;
        var opt = document.createElement('option');
        opt.value = p.tema; opt.textContent = p.tema;
        sel.appendChild(opt);
      }
    });
  }

  function renderizarProblemas() {
    var host = document.getElementById('olim-lista-problemas');
    var fNivel = (document.getElementById('olim-filtro-nivel') || {}).value || nivelInicial;
    var fTema = (document.getElementById('olim-filtro-tema') || {}).value || 'todos';
    var fFmt = (document.getElementById('olim-filtro-formato') || {}).value || 'todos';
    var fBusca = norm((document.getElementById('olim-filtro-busca') || {}).value || '');

    var filtrados = DADOS.problemas.filter(function (p) {
      if (fNivel !== 'todos' && String(p.nivel) !== fNivel) return false;
      if (fTema !== 'todos' && p.tema !== fTema) return false;
      if (fFmt !== 'todos' && p.formato !== fFmt) return false;
      if (fBusca) {
        var hay = norm(p.codigo + ' ' + p.titulo + ' ' + p.tema + ' ' + p.enunciado);
        if (hay.indexOf(fBusca) === -1) return false;
      }
      return true;
    });

    var cont = document.getElementById('olim-contagem-prob');
    if (cont) cont.textContent = filtrados.length + (filtrados.length === 1 ? ' problema' : ' problemas');
    var contAba = document.getElementById('olim-cont-prob-aba');
    if (contAba) contAba.textContent = String(filtrados.length);

    if (!filtrados.length) {
      host.innerHTML = '<div class="olim-card" style="grid-column:1/-1;text-align:center;color:#64748b;">Nenhum problema encontrado com esses filtros.</div>';
      return;
    }

    var letras = ['A', 'B', 'C', 'D', 'E'];
    host.innerHTML = filtrados.map(function (p) {
      var resolvido = !!feitos[p.id];
      var altsHtml = '';
      if (p.formato === 'multipla' && Array.isArray(p.alternativas)) {
        altsHtml = '<div class="olim-alts">' + p.alternativas.map(function (alt, idx) {
          return '<button type="button" class="olim-alt" data-prob="' + esc(p.id) + '" data-idx="' + idx + '">' +
            '<span class="olim-alt-letra">' + letras[idx] + '</span>' +
            '<span>' + esc(alt) + '</span>' +
          '</button>';
        }).join('') + '</div><div class="olim-feedback" id="fb-' + esc(p.id) + '"></div>';
      } else {
        altsHtml = '<div class="olim-tec-ex"><strong>Questão discursiva:</strong> registre sua justificativa no caderno usando as pistas antes de conferir a solução.</div>';
      }

      var fig = p.figura ? '<div class="olim-fig">' + FIGS.render(p.figura) + '</div>' : '';
      return '<article class="olim-card' + (resolvido ? ' resolvido' : '') + '" id="card-' + esc(p.id) + '">' +
        '<div class="olim-card-head">' +
          '<span class="olim-pill ' + (p.nivel === 1 ? 'n1' : 'n2') + '">Nível ' + p.nivel + ' • ' + (p.nivel === 1 ? '6º–7º' : '8º–9º') + '</span>' +
          '<span class="olim-pill">' + esc(p.tema) + '</span>' +
          (p.formato === 'discursiva' ? '<span class="olim-pill fmt">Discursiva</span>' : '') +
          (resolvido ? '<span class="olim-pill ok">' + ICO_CHECK + ' Feito</span>' : '<span class="olim-card-codigo">' + esc(p.codigo) + '</span>') +
        '</div>' +
        '<h3 class="olim-card-titulo">' + esc(p.titulo) + '</h3>' +
        '<p class="olim-card-enunciado">' + p.enunciado + '</p>' +
        fig + altsHtml +
        '<div class="olim-box-apoio pista" id="pista-' + esc(p.id) + '"></div>' +
        '<div class="olim-box-apoio sol" id="sol-' + esc(p.id) + '"></div>' +
        '<div class="olim-card-acoes">' +
          '<button type="button" class="olim-btn primario" data-acao="pista" data-prob="' + esc(p.id) + '" data-step="0">' + ICO_BULB + '<span>Pista 1</span></button>' +
          (p.tecnicaId ? '<button type="button" class="olim-btn" data-acao="tec" data-tec="' + esc(p.tecnicaId) + '" data-from="' + esc(p.id) + '">' + ICO_BOOK + '<span>Técnica</span></button>' : '') +
          (p.simulacaoId ? '<button type="button" class="olim-btn" data-acao="sim" data-sim="' + esc(p.simulacaoId) + '">' + ICO_SLIDERS + '<span>Simulação</span></button>' : '') +
          '<button type="button" class="olim-btn discreto" data-acao="sol" data-prob="' + esc(p.id) + '" style="margin-left:auto;">' + ICO_EYE + '<span>Ver solução</span></button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function acharProb(id) {
    for (var i = 0; i < DADOS.problemas.length; i++) if (DADOS.problemas[i].id === id) return DADOS.problemas[i];
    return null;
  }

  /* ==================== ABA 2: TÉCNICAS + RETORNO AO PROBLEMA ==================== */
  function atualizarBannerRetorno() {
    var box = document.getElementById('olim-banner-retorno');
    if (!box) return;
    if (!ultimoProblemaOrigem) { box.innerHTML = ''; return; }
    var p = acharProb(ultimoProblemaOrigem);
    if (!p) { box.innerHTML = ''; return; }
    box.innerHTML =
      '<div class="olim-banner-retorno">' +
        '<span>Você veio do problema <strong>“' + esc(p.titulo) + '”</strong> (' + esc(p.codigo) + ').</span>' +
        '<button type="button" class="olim-btn retorno" id="olim-btn-voltar-prob">' + ICO_BACK + '<span>Voltar ao problema</span></button>' +
      '</div>';
    var btn = document.getElementById('olim-btn-voltar-prob');
    if (btn) {
      btn.addEventListener('click', function () {
        voltarAoProblema(p.id);
      });
    }
  }

  function voltarAoProblema(probId) {
    var p = acharProb(probId);
    if (!p) return;
    // Garante que o problema está visível nos filtros
    var selN = document.getElementById('olim-filtro-nivel');
    if (selN && selN.value !== 'todos' && selN.value !== String(p.nivel)) selN.value = String(p.nivel);
    document.getElementById('olim-filtro-tema').value = 'todos';
    document.getElementById('olim-filtro-formato').value = 'todos';
    document.getElementById('olim-filtro-busca').value = '';
    renderizarProblemas();
    ativarAba('problemas');
    setTimeout(function () {
      var card = document.getElementById('card-' + p.id);
      if (card) {
        card.classList.add('destaque-foco');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { card.classList.remove('destaque-foco'); }, 2200);
      }
    }, 60);
  }

  function renderizarTecnicas() {
    var host = document.getElementById('olim-lista-tecnicas');
    host.innerHTML = DADOS.tecnicas.map(function (t) {
      return '<article class="olim-card" id="tec-' + esc(t.id) + '">' +
        '<div class="olim-card-head"><span class="olim-pill serie">' + esc(t.tema) + '</span></div>' +
        '<h3 class="olim-card-titulo">' + esc(t.titulo) + '</h3>' +
        '<p class="olim-card-enunciado" style="color:#64748b;margin-top:-0.35rem;">' + esc(t.subtitulo) + '</p>' +
        '<div class="olim-fig">' + FIGS.render(t.figura) + '</div>' +
        '<p class="olim-card-enunciado">' + esc(t.resumo) + '</p>' +
        '<div class="olim-tec-ideia">' + t.ideiaChave + '</div>' +
        '<ol class="olim-passos">' + t.passos.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
        '<div class="olim-tec-ex"><strong>Exemplo rápido:</strong> ' + t.exemplo + '</div>' +
        '<div class="olim-card-acoes">' +
          '<button type="button" class="olim-btn primario" data-ver-prob-tec="' + esc(t.id) + '">Problemas relacionados</button>' +
          (t.simulacaoId ? '<button type="button" class="olim-btn" data-acao="sim" data-sim="' + esc(t.simulacaoId) + '">' + ICO_SLIDERS + '<span>Simulação</span></button>' : '') +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ==================== ABA 4: VIDEOTECA + SEGUNDA TELA ==================== */
  function parseYoutubeInput(input) {
    var s = String(input || '').trim();
    if (!s) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return { tipo: 'video', youtubeId: s, playlistId: '' };
    var mp = s.match(/[?&]list=([a-zA-Z0-9_-]{12,})/);
    var mv = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (mv) return { tipo: 'video', youtubeId: mv[1], playlistId: mp ? mp[1] : '' };
    if (mp) return { tipo: 'playlist', youtubeId: '', playlistId: mp[1] };
    return null;
  }

  function popularFiltroVideos() {
    var sel = document.getElementById('olim-vid-filtro-cat');
    if (!sel) return;
    var vistos = {};
    DADOS.videos.forEach(function (v) {
      if (!vistos[v.categoria]) {
        vistos[v.categoria] = true;
        var opt = document.createElement('option');
        opt.value = v.categoria; opt.textContent = v.categoria;
        sel.appendChild(opt);
      }
    });
  }

  function renderizarVideos() {
    var host = document.getElementById('olim-lista-videos');
    var fCat = (document.getElementById('olim-vid-filtro-cat') || {}).value || 'todas';
    var fTipo = (document.getElementById('olim-vid-filtro-tipo') || {}).value || 'todos';
    var fBusca = norm((document.getElementById('olim-vid-filtro-busca') || {}).value || '');

    var lista = DADOS.videos.filter(function (v) {
      if (fCat !== 'todas' && v.categoria !== fCat) return false;
      if (fTipo !== 'todos' && v.tipo !== fTipo) return false;
      if (fBusca) {
        var hay = norm(v.titulo + ' ' + v.canal + ' ' + v.resumo + ' ' + (v.topicos || []).join(' '));
        if (hay.indexOf(fBusca) === -1) return false;
      }
      return true;
    });

    var cont = document.getElementById('olim-contagem-vids');
    if (cont) cont.textContent = lista.length + (lista.length === 1 ? ' item' : ' itens');

    if (!lista.length) {
      host.innerHTML = '<div class="olim-card" style="grid-column:1/-1;text-align:center;color:#64748b;">Nenhum vídeo encontrado com esses filtros.</div>';
      return;
    }

    host.innerHTML = lista.map(function (v) {
      return '<button type="button" class="olim-vid-card" data-vid-id="' + esc(v.id) + '">' +
        '<div class="olim-vid-thumb">' +
          FIGS.capaVideo(v.temaArte, v.tipo === 'playlist' ? 'Playlist' : v.categoria) +
          '<div class="olim-vid-play"><span class="olim-vid-play-circle" aria-hidden="true">▶</span></div>' +
          '<span class="olim-vid-duracao">' + esc(v.duracao) + '</span>' +
        '</div>' +
        '<div class="olim-vid-corpo">' +
          '<div class="olim-vid-meta"><span>' + esc(v.canal) + '</span><span>' + esc(v.nivel) + '</span></div>' +
          '<h3 class="olim-vid-titulo">' + esc(v.titulo) + '</h3>' +
          '<p class="olim-vid-resumo">' + esc(v.resumo) + '</p>' +
          '<div class="olim-vid-tags">' + (v.topicos || []).map(function (t) {
            return '<span class="olim-pill">' + esc(t) + '</span>';
          }).join('') + '</div>' +
        '</div>' +
      '</button>';
    }).join('');
  }

  function montarEmbedUrl(item) {
    if (item.youtubeId) {
      var u = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(item.youtubeId) + '?rel=0&modestbranding=1&autoplay=1';
      if (item.playlistId) u += '&list=' + encodeURIComponent(item.playlistId);
      return u;
    }
    if (item.playlistId) {
      return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(item.playlistId) + '&rel=0&modestbranding=1';
    }
    return '';
  }

  function abrirCinema(item) {
    var fundo = document.getElementById('olim-cinema-fundo');
    var palco = document.getElementById('olim-cinema-palco');
    document.getElementById('olim-cinema-canal').textContent = item.canal + (item.autor ? ' • ' + item.autor : '');
    document.getElementById('olim-cinema-titulo').textContent = item.titulo;
    document.getElementById('olim-cinema-desc').textContent = item.resumo;
    document.getElementById('olim-cinema-tags').innerHTML = (item.topicos || []).map(function (t) {
      return '<span class="olim-pill" style="background:#1e293b;color:#e2e8f0;border-color:#475569;">' + esc(t) + '</span>';
    }).join('');

    var ehFile = location.protocol === 'file:';
    var online = navigator.onLine !== false;
    var embedUrl = montarEmbedUrl(item);

    var lateral = document.getElementById('olim-cinema-lateral');
    var avisoHtml = '';
    if (embedUrl && !online) {
      avisoHtml = '<div class="olim-cinema-aviso">Você está offline. Conecte-se à internet para reproduzir este vídeo.</div>';
    } else if (embedUrl && ehFile) {
      avisoHtml = '<div class="olim-cinema-aviso">Aberto em arquivo local (<code>file://</code>). No site publicado (HTTPS) a reprodução embutida inicia automaticamente.</div>';
    }

    lateral.innerHTML =
      '<div><strong>Tipo:</strong> ' + (item.tipo === 'playlist' ? 'Playlist completa' : 'Vídeo individual') + '</div>' +
      '<div><strong>Nível:</strong> ' + esc(item.nivel || 'Geral') + '</div>' +
      '<div><strong>Duração:</strong> ' + esc(item.duracao || '—') + '</div>' +
      avisoHtml +
      '<a class="olim-cinema-link-ext" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">Abrir no YouTube (backup) ↗</a>' +
      '<span style="font-size:0.75rem;color:#94a3b8;">Os problemas, técnicas e simulações funcionam 100% offline.</span>';

    if (embedUrl && online && !ehFile) {
      palco.innerHTML = '<iframe src="' + embedUrl + '" title="' + esc(item.titulo) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    } else if (embedUrl) {
      palco.innerHTML =
        '<div class="olim-cinema-capa-bg">' + FIGS.capaVideo(item.temaArte || 'portal', item.tipo === 'playlist' ? 'Playlist' : 'Vídeo') + '</div>' +
        '<div class="olim-cinema-overlay">' +
          '<div style="font-size:1.06rem;font-weight:800;">' + (online ? 'Player interno pronto para HTTPS' : 'Sem conexão no momento') + '</div>' +
          '<p style="max-width:460px;font-size:0.86rem;color:#cbd5e1;margin:0;">' + (online ? 'Use o botão abaixo para tentar carregar o player aqui ou abra no YouTube caso o navegador restrinja embeds em <code>file://</code>.' : 'Conecte-se à internet para carregar a aula sem sair da CMAT.') + '</p>' +
          '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;justify-content:center;">' +
            (online ? '<button type="button" class="olim-btn primario" id="olim-forcar-embed">Carregar player aqui</button>' : '') +
            '<a class="olim-cinema-link-ext" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">Abrir no YouTube ↗</a>' +
          '</div>' +
        '</div>';
      var bf = document.getElementById('olim-forcar-embed');
      if (bf) bf.addEventListener('click', function () {
        palco.innerHTML = '<iframe src="' + embedUrl + '" title="' + esc(item.titulo) + '" allowfullscreen></iframe>';
      });
    }

    // Fila lateral/inferior para trocar de vídeo sem sair da CMAT
    var fila = document.getElementById('olim-cinema-fila-lista');
    fila.innerHTML = DADOS.videos.map(function (v) {
      return '<button type="button" class="olim-cinema-mini' + (v.id === item.id ? ' ativo' : '') + '" data-fila-id="' + esc(v.id) + '">' +
        '<strong>' + esc(v.titulo) + '</strong>' +
        '<span>' + esc(v.canal) + ' • ' + esc(v.duracao) + '</span>' +
      '</button>';
    }).join('');
    fila.querySelectorAll('[data-fila-id]').forEach(function (b) {
      b.addEventListener('click', function () {
        var alvo = DADOS.videos.filter(function (v) { return v.id === b.getAttribute('data-fila-id'); })[0];
        if (alvo) abrirCinema(alvo);
      });
    });

    fundo.classList.add('aberto');
    document.body.style.overflow = 'hidden';
  }

  function fecharCinema() {
    var fundo = document.getElementById('olim-cinema-fundo');
    var palco = document.getElementById('olim-cinema-palco');
    if (fundo) fundo.classList.remove('aberto');
    if (palco) palco.innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ==================== ABA 5: MUNDO AFORA (NOVO PADRÃO CMAT) ==================== */
  function renderizarMundoAfora() {
    var host = document.getElementById('olim-lista-mundo');
    var ma = DADOS.mundoAfora || {};

    function bloco(kicker, titulo, desc, lista, campoMeta, iconSvg) {
      if (!Array.isArray(lista) || !lista.length) return '';
      return '<section class="olim-sec">' +
        '<div class="olim-sec-head"><div>' +
          '<span class="kicker">' + kicker + '</span>' +
          '<h2>' + titulo + '</h2>' +
          '<p class="olim-sec-desc">' + desc + '</p>' +
        '</div></div>' +
        '<div class="olim-links-grid">' + lista.map(function (it) {
          return '<a class="olim-link-card" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<div class="olim-link-topo">' +
              '<span class="olim-link-ico">' + iconSvg + '</span>' +
              '<span class="olim-link-meta">' + esc(it[campoMeta] || 'Link oficial') + '</span>' +
            '</div>' +
            '<h3 class="olim-card-titulo">' + esc(it.nome) + '</h3>' +
            (it.escopo ? '<div style="font-size:0.75rem;font-weight:700;color:#64748b;">' + esc(it.escopo) + '</div>' : '') +
            '<p class="olim-vid-resumo">' + esc(it.descricao) + '</p>' +
            '<div class="olim-link-rodape"><span>Acessar portal</span><span>↗</span></div>' +
          '</a>';
        }).join('') + '</div>' +
      '</section>';
    }

    var guiaObmep =
      '<section class="olim-sec">' +
        '<div class="olim-sec-head"><div>' +
          '<span class="kicker">Como funciona a competição</span>' +
          '<h2>Estrutura da OBMEP (Níveis 1 e 2)</h2>' +
          '<p class="olim-sec-desc">Entenda o formato das duas fases e planeje sua preparação ao longo do ano.</p>' +
        '</div></div>' +
        '<div class="olim-guia-fases">' +
          '<div class="olim-fase-card">' +
            '<span class="kicker">1ª Fase</span>' +
            '<h3>Prova objetiva (20 questões)</h3>' +
            '<p>Questões de múltipla escolha que valorizam leitura atenta, lógica, estimativa e organização do pensamento — sem exigir fórmulas decoradas.</p>' +
          '</div>' +
          '<div class="olim-fase-card">' +
            '<span class="kicker">2ª Fase</span>' +
            '<h3>Prova discursiva (6 questões)</h3>' +
            '<p>Aqui vale mostrar <strong>como</strong> você pensou! Justifique cada passo com clareza, desenhos e argumentos matemáticos rigorosos para conquistar a pontuação máxima.</p>' +
          '</div>' +
        '</div>' +
      '</section>';

    host.innerHTML =
      guiaObmep +
      bloco('Curadoria Internacional', 'Matemática Mundo Afora', 'Portais de investigação, divulgação científica e bancos de problemas inspirados na curadoria oficial da OBMEP.', ma.portais, 'idioma', ICO_GLOBE) +
      bloco('Calendário & Desafios', 'Olimpíadas & Competições', 'Principais competições nacionais e internacionais para os Anos Finais e Ensino Médio.', ma.competicoes, 'sigla', ICO_AWARD) +
      bloco('Referências Oficiais', 'Instituições & Diretórios', 'Entidades científicas que realizam a OBMEP, a OBM e apoiam a educação matemática no país.', ma.instituicoes, 'sigla', ICO_BUILD);
  }

  /* ==================== EVENTOS ==================== */
  function ligarEventos() {
    document.querySelectorAll('.olim-aba-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { ativarAba(btn.getAttribute('data-aba')); });
    });
    var heroCta = document.getElementById('olim-hero-cta');
    if (heroCta) heroCta.addEventListener('click', function () { ativarAba('simulacoes'); });

    ['olim-filtro-nivel', 'olim-filtro-tema', 'olim-filtro-formato'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', renderizarProblemas);
    });
    var fb = document.getElementById('olim-filtro-busca');
    if (fb) fb.addEventListener('input', renderizarProblemas);

    ['olim-vid-filtro-cat', 'olim-vid-filtro-tipo'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', renderizarVideos);
    });
    var fvb = document.getElementById('olim-vid-filtro-busca');
    if (fvb) fvb.addEventListener('input', renderizarVideos);

    document.addEventListener('click', function (ev) {
      var altBtn = ev.target.closest('.olim-alt');
      if (altBtn) {
        var p = acharProb(altBtn.getAttribute('data-prob'));
        if (!p) return;
        var idx = parseInt(altBtn.getAttribute('data-idx'), 10);
        var card = document.getElementById('card-' + p.id);
        card.querySelectorAll('.olim-alt').forEach(function (b) { b.classList.remove('errada', 'correta'); });
        var fbEl = document.getElementById('fb-' + p.id);
        if (idx === p.correta) {
          altBtn.classList.add('correta');
          fbEl.className = 'olim-feedback show ok';
          fbEl.textContent = 'Excelente raciocínio! Confira a solução completa se quiser comparar o argumento.';
          card.classList.add('resolvido');
          salvarFeito(p.id);
        } else {
          altBtn.classList.add('errada');
          fbEl.className = 'olim-feedback show erro';
          fbEl.textContent = 'Ainda não. Abra a Pista 1 para destravar uma nova ideia antes de tentar de novo.';
        }
        return;
      }

      var acaoBtn = ev.target.closest('[data-acao]');
      if (acaoBtn) {
        var acao = acaoBtn.getAttribute('data-acao');
        if (acao === 'sim') {
          ativarAba('simulacoes', acaoBtn.getAttribute('data-sim'));
          return;
        }
        if (acao === 'tec') {
          ultimoProblemaOrigem = acaoBtn.getAttribute('data-from') || null;
          atualizarBannerRetorno();
          ativarAba('tecnicas');
          var tecEl = document.getElementById('tec-' + acaoBtn.getAttribute('data-tec'));
          if (tecEl) {
            setTimeout(function () {
              tecEl.classList.add('destaque-foco');
              tecEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              setTimeout(function () { tecEl.classList.remove('destaque-foco'); }, 2200);
            }, 60);
          }
          return;
        }
        var prob = acharProb(acaoBtn.getAttribute('data-prob'));
        if (!prob) return;
        if (acao === 'pista') {
          var step = parseInt(acaoBtn.getAttribute('data-step') || '0', 10);
          var box = document.getElementById('pista-' + prob.id);
          var maxS = (prob.pistas || []).length;
          if (!maxS) return;
          var mostrar = Math.min(step + 1, maxS);
          box.innerHTML = (prob.pistas || []).slice(0, mostrar).map(function (t, i) {
            return '<div><strong>Pista ' + (i + 1) + ':</strong> ' + t + '</div>';
          }).join('');
          box.classList.add('show');
          acaoBtn.setAttribute('data-step', String(mostrar));
          acaoBtn.innerHTML = ICO_BULB + '<span>' + (mostrar < maxS ? ('Pista ' + (mostrar + 1)) : 'Pistas abertas') + '</span>';
          if (mostrar >= maxS) acaoBtn.classList.remove('primario');
        } else if (acao === 'sol') {
          var solBox = document.getElementById('sol-' + prob.id);
          var resp = prob.respostaCurta ? ('<div style="margin-top:0.42rem;"><strong>Resposta:</strong> ' + esc(prob.respostaCurta) + '</div>') : '';
          solBox.innerHTML = '<strong>Solução passo a passo</strong>' + prob.solucao + resp;
          solBox.classList.toggle('show');
          if (prob.formato === 'discursiva') {
            salvarFeito(prob.id);
            document.getElementById('card-' + prob.id).classList.add('resolvido');
          }
        }
        return;
      }

      var verProbTec = ev.target.closest('[data-ver-prob-tec]');
      if (verProbTec) {
        var tecId = verProbTec.getAttribute('data-ver-prob-tec');
        var alvo = DADOS.problemas.filter(function (pr) { return pr.tecnicaId === tecId; })[0];
        document.getElementById('olim-filtro-nivel').value = 'todos';
        document.getElementById('olim-filtro-tema').value = 'todos';
        document.getElementById('olim-filtro-formato').value = 'todos';
        document.getElementById('olim-filtro-busca').value = alvo ? alvo.tema : '';
        renderizarProblemas();
        ativarAba('problemas');
        return;
      }

      var vidCard = ev.target.closest('[data-vid-id]');
      if (vidCard) {
        var vid = DADOS.videos.filter(function (v) { return v.id === vidCard.getAttribute('data-vid-id'); })[0];
        if (vid) abrirCinema(vid);
      }
    });

    var btnUrl = document.getElementById('olim-vid-url-btn');
    if (btnUrl) {
      btnUrl.addEventListener('click', function () {
        var inp = document.getElementById('olim-vid-url-input');
        var parsed = parseYoutubeInput(inp.value);
        if (!parsed) {
          inp.focus();
          inp.placeholder = 'Cole um link válido de vídeo ou playlist do YouTube...';
          return;
        }
        abrirCinema({
          id: 'custom-' + (parsed.youtubeId || parsed.playlistId),
          titulo: parsed.tipo === 'playlist' ? 'Playlist selecionada na CMAT' : 'Vídeo selecionado na CMAT',
          canal: 'YouTube • Segunda Tela',
          autor: 'Reprodução sob demanda',
          categoria: 'Externo',
          nivel: 'Livre',
          duracao: parsed.tipo === 'playlist' ? 'Playlist' : 'Vídeo',
          tipo: parsed.tipo,
          youtubeId: parsed.youtubeId,
          playlistId: parsed.playlistId,
          url: parsed.youtubeId
            ? ('https://www.youtube.com/watch?v=' + parsed.youtubeId)
            : ('https://www.youtube.com/playlist?list=' + parsed.playlistId),
          temaArte: 'portal',
          resumo: 'Conteúdo reproduzido diretamente dentro da segunda tela da CMAT.',
          topicos: ['Reprodução interna']
        });
      });
    }

    document.getElementById('olim-cinema-fechar').addEventListener('click', fecharCinema);
    document.getElementById('olim-cinema-fundo').addEventListener('click', function (ev) {
      if (ev.target.id === 'olim-cinema-fundo') fecharCinema();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        fecharCinema();
        if (SIMS.fecharGuia) SIMS.fecharGuia();
      }
    });
  }

  configurarIdentidadeSerie();
  popularFiltroTemas();
  popularFiltroVideos();
  renderizarProblemas();
  renderizarTecnicas();
  renderizarVideos();
  renderizarMundoAfora();
  atualizarStats();
  ligarEventos();
})();
