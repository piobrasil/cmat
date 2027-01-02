/* =========================================================================
   CMAT 8º Ano — Vila Brisa: Motor Principal da Campanha Híbrida
   Galeria de Protagonistas • Mapa Vivo por Região • Palco Visual Novel • Duelo
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var SVG_LOCK8 = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
  var SVG_ZAP8 = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>';

  var STORAGE_KEY = 'cmat_vila_brisa_v1';
  var D = window.CMAT_VB_DADOS;
  var E = window.CMAT_VB_ENIGMAS;
  if (!D) return;

  function estadoPadrao() {
    return {
      criado: false,
      nome: 'Cauã',
      papel: 'estrategista',
      heroiId: 'heroi-01',
      insignia: 'bussola',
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
      if (!D.PROTAGONISTAS.some(function (h) { return h.id === parsed.heroiId; })) {
        parsed.heroiId = 'heroi-01';
      }
      if (!D.INSIGNIAS.some(function (i) { return i.id === parsed.insignia; })) {
        parsed.insignia = 'bussola';
      }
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

  function livroDaRegiao(reg) {
    if (!reg) return 1;
    if (typeof reg.livro === 'number') return reg.livro;
    var m = String(reg.ref || '').match(/Livro\s+(\d+)/i);
    return m ? parseInt(m[1], 10) : 1;
  }

  function livroLiberado(numLivro) {
    var n = parseInt(numLivro, 10);
    if (isNaN(n) || n <= 1) return true;
    if (window.CMAT && typeof window.CMAT.livroEstaLiberado === 'function') {
      return window.CMAT.livroEstaLiberado(n);
    }
    return false;
  }

  function regiaoLiberada(reg) {
    return !!(reg && reg.jogavel && livroLiberado(livroDaRegiao(reg)));
  }

  function amigosResolvidos() {
    var nomeHero = (state.nome || '').trim().toLowerCase();
    return D.AMIGOS_BASE.map(function (a) {
      var colide = (a.nome.toLowerCase() === nomeHero);
      return Object.assign({}, a, { nomeFinal: colide ? a.alt : a.nome });
    });
  }

  function formatarTexto(txt) {
    var am = amigosResolvidos();
    return txt
      .replace(/\{HERO\}/g, state.nome || 'Cauã')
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

  /* Retrato ilustrado do protagonista em PNG transparente */
  function renderRetratoHeroi(heroi, size) {
    var s = size || 92;
    var h = Math.round(s * 1.15);
    return '<div style="width:' + s + 'px; height:' + h + 'px; margin:0 auto; border-radius:14px; background:radial-gradient(circle at 50% 35%, ' + heroi.corFundo + '44 0%, #0f172a 85%); border:2px solid ' + heroi.corDestaque + '; overflow:hidden; display:flex; align-items:flex-end; justify-content:center; padding-top:4px; box-shadow:0 6px 14px rgba(0,0,0,0.38);">' +
      '<img src="' + heroi.img + '" alt="' + heroi.rotulo + '" style="width:100%; height:100%; object-fit:contain; object-position:bottom; filter:drop-shadow(0 4px 8px rgba(0,0,0,0.45)); display:block;" />' +
    '</div>';
  }

  function renderApp() {
    var root = document.getElementById('vb-app');
    if (!root) return;

    if (!state.criado) {
      renderCriador(root);
    } else {
      renderHubMapa(root);
    }
  }

  function renderCriador(root) {
    var papelAtual = D.PAPEIS.find(function (p) { return p.id === state.papel; }) || D.PAPEIS[0];
    var heroiAtual = getHeroiAtual();

    root.innerHTML =
      '<div class="vb-card-escuro">' +
        '<span class="fase-tag ciano">Vila Brisa: O Verão que Tentaram Cancelar • 8º Ano</span>' +
        '<h2 style="font-size:1.45rem; color:#f8fafc; margin:0.3rem 0 0.5rem;">Escolha seu Protagonista para Salvar Vila Brisa</h2>' +
        '<p style="color:#cbd5e1; font-size:0.9rem; margin-bottom:1.1rem;">A Corporação Cinza-Chumbo, liderada pelo excêntrico <strong>Mr. PIB</strong>, está acinzentando os 12 pontos favoritos da cidade. Escolha seu personagem, sua insígnia e seu papel para liderar Tainá, Breno e Malu!</p>' +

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
                  var ativo = h.id === state.heroiId;
                  return '<button type="button" class="vb-heroi-card ' + (ativo ? 'ativo' : '') + '" data-heroi="' + h.id + '">' +
                    renderRetratoHeroi(h, 78) +
                    '<div class="vb-heroi-rotulo">' + h.rotulo + '</div>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +

            '<div style="background:#0f172a; padding:0.85rem; border-radius:14px; border:1px solid #334155;">' +
              '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#94a3b8; margin-bottom:0.55rem;">Insígnia da Turma</div>' +
              '<div style="display:flex; flex-wrap:wrap; gap:0.45rem;">' +
                D.INSIGNIAS.map(function (ins) {
                  var at = ins.id === state.insignia;
                  return '<button type="button" class="vb-ins-btn" data-ins="' + ins.id + '" style="padding:0.42rem 0.72rem; border-radius:999px; border:2px solid ' + (at ? ins.cor : '#334155') + '; background:' + (at ? 'rgba(56,189,248,0.14)' : '#1e293b') + '; color:#f8fafc; font-size:0.78rem; font-weight:700; cursor:pointer;">' +
                    ins.icone + ' ' + ins.nome +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex; flex-direction:column; gap:0.75rem;">' +
            '<div style="font-size:0.76rem; font-weight:800; text-transform:uppercase; color:#94a3b8;">Escolha seu Papel na Turma</div>' +
            D.PAPEIS.map(function (p) {
              var ativo = p.id === state.papel;
              return '<button type="button" class="vb-papel-btn" data-papel="' + p.id + '" style="text-align:left; padding:0.8rem 0.95rem; border-radius:12px; border:2px solid ' + (ativo ? '#38bdf8' : '#334155') + '; background:' + (ativo ? 'rgba(56,189,248,0.14)' : '#0f172a') + '; color:#f8fafc; cursor:pointer;">' +
                '<div style="font-weight:800; font-size:0.94rem;">' + p.nome + '</div>' +
                '<div style="font-size:0.81rem; color:#cbd5e1; margin-top:0.15rem;">' + p.desc + '</div>' +
              '</button>';
            }).join('') +
            '<button id="vb-btn-comecar" type="button" class="btn-arena esmeralda" style="margin-top:0.45rem; font-size:0.98rem; padding:0.75rem 1.1rem;">Iniciar Aventura em Vila Brisa →</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var inp = document.getElementById('vb-inp-nome');
    inp.addEventListener('input', function () { state.nome = inp.value.trim() || 'Cauã'; });

    document.getElementById('vb-btn-sortear').addEventListener('click', function () {
      var h = getHeroiAtual();
      var lista = h.genero === 'f' ? (D.NOMES_SORTEIO_F || D.NOMES_SORTEIO) : (D.NOMES_SORTEIO_M || D.NOMES_SORTEIO);
      var opcoes = lista.length > 1 ? lista.filter(function (n) { return n !== state.nome; }) : lista;
      var pick = opcoes[Math.floor(Math.random() * opcoes.length)];
      state.nome = pick;
      inp.value = pick;
    });

    root.querySelectorAll('.vb-heroi-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.heroiId = btn.getAttribute('data-heroi');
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

    root.querySelectorAll('.vb-ins-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.insignia = btn.getAttribute('data-ins');
        renderCriador(root);
      });
    });

    root.querySelectorAll('.vb-papel-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.papel = btn.getAttribute('data-papel');
        var p = D.PAPEIS.find(function (x) { return x.id === state.papel; });
        if (p) state.atributos = Object.assign({}, p.bonus);
        renderCriador(root);
      });
    });

    document.getElementById('vb-btn-comecar').addEventListener('click', function () {
      state.nome = (inp.value || '').trim() || 'Cauã';
      var p = D.PAPEIS.find(function (x) { return x.id === state.papel; }) || papelAtual;
      state.atributos = Object.assign({}, p.bonus);
      state.criado = true;
      salvar(state);
      renderHubMapa(root);
    });
  }

  /* Renderiza o Mapa Vivo com restauração de cor bairro por bairro */
  function renderMapaVivoSvg() {
    var circulosRestaurados = D.REGIOES.filter(function (reg) {
      return state.fasesConcluidas.indexOf(reg.fase) !== -1;
    }).map(function (reg) {
      var cx = (reg.x / 100) * 1600;
      var cy = (reg.y / 100) * 900;
      var r = (reg.raio || 15) * 16;
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#vbMaskGrad)" />';
    }).join('');

    /* Pequeno halo de esperança em torno da Fase 1 enquanto disponível */
    var f1Reg = D.REGIOES[0];
    var haloF1 = state.fasesConcluidas.indexOf(1) === -1
      ? '<circle cx="' + ((f1Reg.x / 100) * 1600) + '" cy="' + ((f1Reg.y / 100) * 900) + '" r="120" fill="url(#vbMaskSoft)" />'
      : '';

    return '<svg class="vb-mapa-svg" viewBox="0 0 1600 900" role="img" aria-label="Mapa Vivo ilustrado de Vila Brisa com 12 regiões">' +
      '<defs>' +
        '<filter id="vbGrayscale">' +
          '<feColorMatrix type="saturate" values="0.16" />' +
          '<feComponentTransfer>' +
            '<feFuncR type="linear" slope="0.78" intercept="0.02"/>' +
            '<feFuncG type="linear" slope="0.80" intercept="0.03"/>' +
            '<feFuncB type="linear" slope="0.86" intercept="0.05"/>' +
          '</feComponentTransfer>' +
        '</filter>' +
        '<radialGradient id="vbMaskGrad">' +
          '<stop offset="0%" stop-color="white" stop-opacity="1" />' +
          '<stop offset="62%" stop-color="white" stop-opacity="0.95" />' +
          '<stop offset="100%" stop-color="white" stop-opacity="0" />' +
        '</radialGradient>' +
        '<radialGradient id="vbMaskSoft">' +
          '<stop offset="0%" stop-color="white" stop-opacity="0.65" />' +
          '<stop offset="100%" stop-color="white" stop-opacity="0" />' +
        '</radialGradient>' +
        '<mask id="vbRestauracaoMask">' +
          '<rect x="0" y="0" width="1600" height="900" fill="black" />' +
          haloF1 +
          circulosRestaurados +
        '</mask>' +
      '</defs>' +
      '<image href="../assets/img/jogo-8ano/mapa-vila-brisa.jpg" x="0" y="0" width="1600" height="900" filter="url(#vbGrayscale)" preserveAspectRatio="xMidYMid slice" />' +
      '<image href="../assets/img/jogo-8ano/mapa-vila-brisa.jpg" x="0" y="0" width="1600" height="900" mask="url(#vbRestauracaoMask)" preserveAspectRatio="xMidYMid slice" />' +
    '</svg>';
  }

  function renderHubMapa(root) {
    faseAtiva = null;
    var f1Feita = state.fasesConcluidas.indexOf(1) !== -1;
    var am = amigosResolvidos();
    var heroiAtual = getHeroiAtual();
    var insigniaAtual = getInsigniaAtual();
    var regioesLiberadas = D.REGIOES.filter(regiaoLiberada);

    var pinosHtml = D.REGIOES.map(function (reg) {
      var concluida = state.fasesConcluidas.indexOf(reg.fase) !== -1;
      var liberada = regiaoLiberada(reg);
      var livroNum = livroDaRegiao(reg);
      var cls = !liberada ? 'futura' : (concluida ? 'concluida' : 'disponivel');
      var titulo = 'Fase ' + reg.fase + ' — ' + reg.nome + (liberada ? '' : ' (aguarda Livro ' + livroNum + ')');
      var label = reg.nome + (liberada ? '' : ' • Livro ' + livroNum);
      return '<button type="button" class="vb-pino ' + cls + '" data-fase="' + reg.fase + '" style="left:' + reg.x + '%; top:' + reg.y + '%;" title="' + titulo + '">' +
        '<span>' + (!liberada ? SVG_LOCK8 : (concluida ? '★' : reg.fase)) + '</span>' +
        '<span class="vb-pino-label">' + label + '</span>' +
      '</button>';
    }).join('');

    root.innerHTML =
      '<div class="vb-hub-grid">' +
        '<div class="vb-card-escuro">' +
          '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.85rem;">' +
            '<div>' +
              '<span class="fase-tag ciano">Mapa Vivo de Vila Brisa • ' + state.fasesConcluidas.length + ' / 12 Regiões Restauradas</span>' +
              '<h2 style="font-size:1.32rem; color:#f8fafc; margin-top:0.2rem;">Escolha seu Destino na Cidade</h2>' +
            '</div>' +
            '<div style="display:flex; gap:0.5rem; flex-wrap:wrap;">' +
              regioesLiberadas.map(function (r) {
                var feita = state.fasesConcluidas.indexOf(r.fase) !== -1;
                var corCls = feita ? 'esmeralda' : (r.fase % 2 === 0 ? 'ouro' : 'ciano');
                return '<button type="button" class="btn-arena ' + corCls + ' vb-btn-jogar-fase" data-fase-go="' + r.fase + '" style="width:auto; padding:0.45rem 0.78rem; font-size:0.82rem;">' + (feita ? '★ Fase ' + r.fase : 'Fase ' + r.fase + ' →') + '</button>';
              }).join('') +
              '<button id="vb-btn-editar-heroi" type="button" class="btn-arena ciano" style="width:auto; padding:0.45rem 0.78rem; font-size:0.82rem;">Protagonista</button>' +
            '</div>' +
          '</div>' +

          '<div class="vb-mapa-wrap">' +
            renderMapaVivoSvg() +
            pinosHtml +
            '<span class="vb-watermark">Prof. Pedro Ivo Brasil</span>' +
          '</div>' +
          '<div id="vb-mapa-info" style="margin-top:0.75rem; padding:0.78rem 1rem; border-radius:10px; background:#0f172a; border:1px solid #334155; font-size:0.86rem; color:#cbd5e1;">' +
            'Cada região restaurada devolve as cores reais daquele bairro no mapa. As fases acompanham os livros liberados pelo professor (<strong>' + regioesLiberadas.length + '/12</strong> disponíveis).' +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div class="vb-card-escuro">' +
            '<div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:0.85rem;">' +
              renderRetratoHeroi(heroiAtual, 68) +
              '<div>' +
                '<div style="font-size:1.08rem; font-weight:800; color:#f8fafc;">' + state.nome + '</div>' +
                '<div style="font-size:0.8rem; color:#38bdf8; font-weight:700;">' + insigniaAtual.icone + ' ' + insigniaAtual.nome + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="vb-attrs-grid">' +
              '<div class="vb-attr"><span>Olho Vivo</span><strong>Nível ' + state.atributos.olho + '</strong></div>' +
              '<div class="vb-attr"><span>Mente Rápida</span><strong>Nível ' + state.atributos.mente + '</strong></div>' +
              '<div class="vb-attr"><span>Jogo de Cintura</span><strong>Nível ' + state.atributos.cintura + '</strong></div>' +
              '<div class="vb-attr"><span>Sintonia</span><strong>Nível ' + state.atributos.sintonia + '</strong></div>' +
            '</div>' +
            '<div style="margin-top:0.75rem; font-size:0.82rem; color:#a7f3d0;">' +
              '<strong>Habilidades conquistadas:</strong> ' + (state.habilidades.length ? state.habilidades.join(' • ') : 'Conclua a Fase 1 para desbloquear Atalho Diagonal!') +
            '</div>' +
          '</div>' +

          '<div class="vb-card-escuro">' +
            '<span class="fase-tag ouro">Sua Turma em Vila Brisa</span>' +
            '<div class="vb-turma-grid">' +
              am.map(function (a) {
                return '<div class="vb-turma-card" style="border-color:' + a.cor + '55;">' +
                  '<img src="' + a.img + '" alt="' + a.nomeFinal + '" class="vb-turma-sprite" />' +
                  '<div style="font-size:0.86rem; font-weight:800; color:#f8fafc;">' + a.nomeFinal + '</div>' +
                  '<div style="font-size:0.72rem; color:#94a3b8;">' + a.papel + '</div>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    root.querySelectorAll('.vb-btn-jogar-fase').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nf = parseInt(btn.getAttribute('data-fase-go'), 10);
        iniciarFase(root, nf);
      });
    });
    document.getElementById('vb-btn-editar-heroi').addEventListener('click', function () {
      state.criado = false;
      renderCriador(root);
    });

    root.querySelectorAll('.vb-pino').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var fNum = parseInt(btn.getAttribute('data-fase'), 10);
        var reg = D.REGIOES.find(function (r) { return r.fase === fNum; });
        var box = document.getElementById('vb-mapa-info');
        if (!reg || !box) return;
        var livroNum = livroDaRegiao(reg);
        if (!reg.jogavel) {
          box.innerHTML = '<strong>Fase ' + reg.fase + ' — ' + reg.nome + '</strong> (' + reg.ref + '). <em>Zona avançada em preparação para os próximos livros do 8º Ano!</em>';
        } else if (!livroLiberado(livroNum)) {
          box.innerHTML = '<strong>Fase ' + reg.fase + ' — ' + reg.nome + '</strong> (' + reg.ref + '). <em>' + SVG_LOCK8 + ' Bloqueada: será liberada junto ao Livro ' + livroNum + '!</em>';
        } else {
          var aviso3c = (fNum === 2 && state.fasesConcluidas.indexOf(1) === -1)
            ? '<div style="color:#fbbf24; margin-top:0.35rem;">Zona avançada: envolve conteúdos do Grupo 2. Você pode encarar agora ou concluir a Fase 1 antes!</div>'
            : '';
          box.innerHTML = '<strong>Fase ' + reg.fase + ' — ' + reg.nome + '</strong> (' + reg.ref + '). <button id="vb-btn-ir-reg" type="button" class="btn-arena esmeralda" style="width:auto; padding:0.35rem 0.78rem; margin-left:0.5rem;">Entrar na Fase →</button>' + aviso3c;
          document.getElementById('vb-btn-ir-reg').addEventListener('click', function () { iniciarFase(root, fNum); });
        }
      });
    });
  }

  function embaralhar(arr) {
    var copia = arr.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  function prepararDueloEmbaralhado(lista) {
    var ultimaPos = -1;
    return lista.map(function (q) {
      var indices = q.opcoes.map(function (_, idx) { return idx; });
      var ordem = embaralhar(indices);
      // Evita repetir a mesma posição correta em duas questões seguidas
      var tentativas = 0;
      while (ordem.indexOf(q.correta) === ultimaPos && tentativas < 6) {
        ordem = embaralhar(indices);
        tentativas++;
      }
      var novaCorreta = ordem.indexOf(q.correta);
      ultimaPos = novaCorreta;
      return Object.assign({}, q, {
        opcoes: ordem.map(function (idx) { return q.opcoes[idx]; }),
        correta: novaCorreta
      });
    });
  }

  function iniciarFase(root, numFase) {
    var regFase = D.REGIOES.find(function (r) { return r.fase === numFase; });
    if (!regiaoLiberada(regFase)) {
      var livroNum = livroDaRegiao(regFase);
      if (window.CMAT && window.CMAT.mostrarAviso) {
        window.CMAT.mostrarAviso('A Fase ' + numFase + ' será liberada junto ao Livro ' + livroNum + '!');
      }
      renderHubMapa(root);
      return;
    }
    faseAtiva = numFase;
    var f1 = (D.FASES && D.FASES[numFase]) ? D.FASES[numFase] : D.FASE_1;
    var dueloAtual = prepararDueloEmbaralhado(f1.duelo);
    var am = amigosResolvidos();
    var etapa = 'intro'; // intro -> enigma -> duelo -> pos -> vitoria
    var idxCena = 0;

    // Estado do duelo
    var energiaTurmaMax = 80 + state.atributos.cintura * 10;
    var energiaTurma = energiaTurmaMax;
    var energiaVilao = f1.vilao.energiaMax;
    var cargaGrupo = 0;
    var idxPerg = 0;
    var bloqueada = false;
    var eliminadas = [];
    var vilaoAtingido = false;

    function infoFalante(id) {
      if (id === 'taina') return { nome: am[0].nomeFinal + ' • Observadora', img: am[0].img, cor: am[0].cor };
      if (id === 'breno') return { nome: am[1].nomeFinal + ' • Improvisador', img: am[1].img, cor: am[1].cor };
      if (id === 'malu') return { nome: am[2].nomeFinal + ' • Coração da Turma', img: am[2].img, cor: am[2].cor };
      if (id === 'vilao') return { nome: f1.vilao.nome + ' • ' + f1.vilao.titulo, img: f1.vilao.img, cor: '#ef4444' };
      if (id === 'mrpib') return { nome: f1.mrPib.nome + ' • ' + f1.mrPib.titulo, img: f1.mrPib.img, cor: '#a855f7' };
      return { nome: state.nome, img: '', cor: '#38bdf8' };
    }

    function renderPalco() {
      var topo =
        '<div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.6rem; margin-bottom:0.85rem;">' +
          '<div>' +
            '<span class="fase-tag ciano">' + f1.referencia + '</span>' +
            '<h2 style="font-size:1.25rem; color:#f8fafc; margin-top:0.2rem;">' + f1.titulo + '</h2>' +
          '</div>' +
          '<button id="vb-btn-voltar-mapa" type="button" class="btn-arena ciano" style="width:auto; padding:0.45rem 0.85rem;">← Voltar ao Mapa</button>' +
        '</div>';

      if (etapa === 'intro' || etapa === 'pos') {
        var lista = etapa === 'intro' ? f1.cenasIntro : f1.cenasPos;
        var cena = lista[idxCena];
        var fal = infoFalante(cena.falante);
        var lado = cena.lado || (cena.falante === 'vilao' || cena.falante === 'mrpib' ? 'dir' : 'esq');
        var bgSrc = (etapa === 'pos' || cena.restaurado) ? f1.cenarioRestaurado : f1.cenarioInterditado;

        root.innerHTML =
          '<div class="vb-card-escuro">' + topo +
            '<div class="vb-palco-vn">' +
              '<div class="vb-palco-visual">' +
                '<img src="' + bgSrc + '" alt="Cenário Beco do Sinal Fraco" class="vb-palco-bg" />' +
                '<div class="vb-palco-grad"></div>' +
                (fal.img
                  ? '<div class="vb-sprite-wrap ' + lado + '"><img src="' + fal.img + '" alt="' + fal.nome + '" class="vb-sprite-img" /></div>'
                  : '') +
                '<span class="vb-watermark" style="bottom:auto; top:10px; right:12px;">Prof. Pedro Ivo Brasil</span>' +
              '</div>' +
              '<div class="vb-dialogo-overlay" style="border-color:' + fal.cor + ';">' +
                '<span class="vb-falante-pill" style="background:' + fal.cor + ';">' + fal.nome + '</span>' +
                '<p style="color:#f8fafc; font-size:0.98rem; margin:0.1rem 0 0.8rem; line-height:1.55;">' + formatarTexto(cena.texto) + '</p>' +
                '<div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">' +
                  '<span style="font-size:0.74rem; color:#94a3b8;">Cena ' + (idxCena + 1) + ' de ' + lista.length + (etapa === 'pos' ? ' • Pracinha Restaurada!' : '') + '</span>' +
                  '<button id="vb-btn-prox-cena" type="button" class="btn-arena esmeralda" style="width:auto; padding:0.52rem 1.15rem;">' +
                    (idxCena < lista.length - 1 ? 'Continuar →' : (etapa === 'intro' ? 'Ir para o Enigma Visual →' : 'Receber Recompensa →')) +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';

        document.getElementById('vb-btn-voltar-mapa').addEventListener('click', function () { renderHubMapa(root); });
        document.getElementById('vb-btn-prox-cena').addEventListener('click', function () {
          if (idxCena < lista.length - 1) {
            idxCena++;
            renderPalco();
          } else if (etapa === 'intro') {
            etapa = 'enigma';
            renderPalco();
          } else {
            etapa = 'vitoria';
            concluirFase1();
            renderPalco();
          }
        });
      } else if (etapa === 'enigma') {
        root.innerHTML = '<div class="vb-card-escuro">' + topo + '<div id="vb-enigma-slot"></div></div>';
        document.getElementById('vb-btn-voltar-mapa').addEventListener('click', function () { renderHubMapa(root); });
        var fnEnigma = (E && typeof E['montarFase' + f1.numero] === 'function') ? E['montarFase' + f1.numero] : E.montarFase1;
        fnEnigma(document.getElementById('vb-enigma-slot'), {
          olhoVivo: state.atributos.olho,
          onConcluir: function () {
            etapa = 'duelo';
            renderPalco();
          }
        });
      } else if (etapa === 'duelo') {
        var q = dueloAtual[idxPerg];
        var pctT = Math.max(0, Math.round((energiaTurma / energiaTurmaMax) * 100));
        var pctV = Math.max(0, Math.round((energiaVilao / f1.vilao.energiaMax) * 100));
        var golpePronto = cargaGrupo >= 100;
        var amigoAtivo = am[idxPerg % am.length];

        root.innerHTML =
          '<div class="vb-card-escuro">' + topo +
            '<div class="vb-arena-duelo">' +
              '<img src="' + f1.cenarioInterditado + '" alt="Arena Beco do Sinal Fraco" class="vb-palco-bg" />' +
              '<div class="vb-palco-grad"></div>' +

              '<div class="grid-2" style="position:relative; z-index:4; gap:0.75rem; margin-bottom:0.5rem;">' +
                '<div class="vb-barra-card">' +
                  '<div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:800; color:#34d399;"><span>Turma de ' + state.nome + '</span><span>Energia: ' + energiaTurma + '/' + energiaTurmaMax + '</span></div>' +
                  '<div class="vb-barra-trilha"><div class="vb-barra-fill verde" style="width:' + pctT + '%;"></div></div>' +
                  '<div style="display:flex; justify-content:space-between; font-size:0.76rem; color:#38bdf8; margin-top:0.4rem;"><span>Golpe em Grupo (Sintonia)</span><span>' + Math.min(100, cargaGrupo) + '%</span></div>' +
                  '<div class="vb-barra-trilha"><div class="vb-barra-fill ciano" style="width:' + Math.min(100, cargaGrupo) + '%;"></div></div>' +
                '</div>' +

                '<div class="vb-barra-card">' +
                  '<div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:800; color:#fda4af;"><span>' + f1.vilao.nome + ' (' + f1.vilao.titulo + ')</span><span>' + energiaVilao + '/' + f1.vilao.energiaMax + '</span></div>' +
                  '<div class="vb-barra-trilha"><div class="vb-barra-fill vermelho" style="width:' + pctV + '%;"></div></div>' +
                  '<div style="font-size:0.75rem; color:#cbd5e1; margin-top:0.35rem;">Desafio ' + (idxPerg + 1) + ' de ' + f1.duelo.length + ' • ' + q.tema + '</div>' +
                '</div>' +
              '</div>' +

              '<div class="vb-duelo-sprites">' +
                '<div class="vb-duelo-lado">' +
                  '<img src="' + getHeroiAtual().img + '" alt="' + state.nome + '" class="vb-duelo-sprite" />' +
                  '<img src="' + amigoAtivo.img + '" alt="' + amigoAtivo.nomeFinal + '" class="vb-duelo-sprite vb-duelo-sprite-amigo" />' +
                '</div>' +
                '<div class="vb-duelo-lado">' +
                  '<img id="vb-sprite-vilao" src="' + f1.vilao.img + '" alt="' + f1.vilao.nome + '" class="vb-duelo-sprite ' + (vilaoAtingido ? 'dano' : '') + '" />' +
                '</div>' +
              '</div>' +
              '<span class="vb-watermark" style="bottom:6px; right:10px;">Prof. Pedro Ivo Brasil</span>' +
            '</div>' +

            '<div class="vb-fala-vilao-balao"><strong>' + f1.vilao.nome + ':</strong> ' + q.falaVilao + '</div>' +

            '<div style="background:#0f172a; padding:1rem 1.15rem; border-radius:14px; border:1px solid #334155;">' +
              '<span class="fase-tag ouro">Duelo Tático • ' + q.tema + ' (' + (idxPerg + 1) + '/' + f1.duelo.length + ')</span>' +
              '<p style="color:#f8fafc; font-size:1.02rem; margin:0.5rem 0 0.9rem;">' + q.enunciado + '</p>' +
              '<div class="grid-2" style="gap:0.6rem;">' +
                q.opcoes.map(function (op, i) {
                  var riscada = eliminadas.indexOf(i) !== -1;
                  return '<button type="button" class="btn-arena ciano vb-duelo-opt" data-idx="' + i + '" ' + (riscada ? 'disabled style="opacity:0.32; text-decoration:line-through;"' : '') + '>' + op + '</button>';
                }).join('') +
              '</div>' +
              '<div style="display:flex; flex-wrap:wrap; gap:0.55rem; margin-top:0.85rem; align-items:center; justify-content:space-between;">' +
                '<button id="vb-btn-golpe" type="button" class="btn-arena ouro" ' + (golpePronto ? 'style="width:auto; padding:0.48rem 0.9rem;"' : 'disabled style="width:auto; padding:0.48rem 0.9rem; opacity:0.45;"') + '>' + SVG_ZAP8 + 'Usar Golpe em Grupo (' + am[0].nomeFinal + ': elimina 1 errada + recupera Energia)</button>' +
                '<div id="vb-duelo-fb" style="font-size:0.88rem; font-weight:700;"></div>' +
              '</div>' +
            '</div>' +
          '</div>';

        vilaoAtingido = false;
        document.getElementById('vb-btn-voltar-mapa').addEventListener('click', function () { renderHubMapa(root); });

        var btnGolpe = document.getElementById('vb-btn-golpe');
        if (btnGolpe && golpePronto) {
          btnGolpe.addEventListener('click', function () {
            cargaGrupo = 0;
            energiaTurma = Math.min(energiaTurmaMax, energiaTurma + 20);
            for (var k = 0; k < q.opcoes.length; k++) {
              if (k !== q.correta && eliminadas.indexOf(k) === -1) {
                eliminadas.push(k);
                break;
              }
            }
            renderPalco();
          });
        }

        root.querySelectorAll('.vb-duelo-opt').forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (bloqueada) return;
            var escolha = parseInt(btn.getAttribute('data-idx'), 10);
            var fb = document.getElementById('vb-duelo-fb');
            if (escolha === q.correta) {
              bloqueada = true;
              var dano = 20 + state.atributos.mente * 2;
              energiaVilao = Math.max(0, energiaVilao - dano);
              cargaGrupo = Math.min(100, cargaGrupo + 35 + state.atributos.sintonia * 5);
              vilaoAtingido = true;
              var spV = document.getElementById('vb-sprite-vilao');
              if (spV) spV.classList.add('dano');
              fb.style.color = '#34d399';
              fb.textContent = '✓ Acertou! Golpe de −' + dano + ' no bloqueio de ' + f1.vilao.nome + '!';
              setTimeout(function () {
                bloqueada = false;
                eliminadas = [];
                if (energiaVilao <= 0 || idxPerg >= dueloAtual.length - 1) {
                  etapa = 'pos';
                  idxCena = 0;
                } else {
                  idxPerg++;
                }
                renderPalco();
              }, 950);
            } else {
              energiaTurma = Math.max(10, energiaTurma - 18);
              fb.style.color = '#fbbf24';
              fb.textContent = 'Quase! Dica: ' + q.dica;
            }
          });
        });
      } else {
        // Vitória da Fase com cenário restaurado em destaque
        var MAPA_REV = {
          1: ['livro-1/revisao-cap-04.html', 'Voltar à Revisão do Capítulo 4'],
          2: ['livro-2/revisao-cap-06.html', 'Voltar à Revisão do Capítulo 6'],
          3: ['livro-3/revisao-cap-08.html', 'Voltar à Revisão do Capítulo 8'],
          4: ['livro-4/revisao-cap-11.html', 'Voltar à Revisão do Capítulo 11'],
          5: ['livro-5/revisao-cap-13.html', 'Voltar à Revisão do Capítulo 13'],
          6: ['livro-5/revisao-cap-14.html', 'Voltar à Revisão do Capítulo 14'],
          7: ['livro-6/revisao-cap-16.html', 'Voltar à Revisão do Capítulo 16'],
          8: ['livro-7/revisao-cap-18.html', 'Voltar à Revisão do Capítulo 18'],
          9: ['livro-7/revisao-cap-19.html', 'Voltar à Revisão do Capítulo 19'],
          10: ['livro-8/revisao-cap-20.html', 'Voltar à Revisão do Capítulo 20'],
          11: ['livro-8/revisao-cap-21.html', 'Voltar à Revisão do Capítulo 21'],
          12: ['livro-9/revisao-cap-22.html', 'Voltar à Revisão do Capítulo 22']
        };
        var revInfo = MAPA_REV[f1.numero] || MAPA_REV[1];
        var linkRev = revInfo[0];
        var txtRev = revInfo[1];
        root.innerHTML =
          '<div class="vb-card-escuro" style="text-align:center;">' +
            '<div style="position:relative; border-radius:14px; overflow:hidden; border:2px solid #10b981; margin-bottom:1.1rem; max-height:260px;">' +
              '<img src="' + f1.cenarioRestaurado + '" alt="' + f1.titulo + ' Restaurado" style="width:100%; height:240px; object-fit:cover; display:block;" />' +
              '<span class="vb-watermark">Prof. Pedro Ivo Brasil</span>' +
            '</div>' +
            '<span class="fase-tag esmeralda">Região ' + f1.numero + '/12 Restaurada!</span>' +
            '<h2 style="font-size:1.55rem; color:#f8fafc; margin:0.4rem 0;">' + f1.titulo + ' Liberada!</h2>' +
            '<p style="color:#cbd5e1; max-width:620px; margin:0 auto 1rem;">Parabéns, <strong>' + state.nome + '</strong>! A turma venceu <strong>' + f1.vilao.nome + '</strong> e devolveu as cores de mais um bairro de Vila Brisa!</p>' +
            '<div style="display:inline-flex; flex-wrap:wrap; gap:0.75rem; justify-content:center; margin-bottom:1.15rem;">' +
              '<span class="fase-tag esmeralda">Habilidade: ' + f1.recompensa.habilidade + '</span>' +
            '</div>' +
            '<div style="display:flex; justify-content:center; gap:0.75rem; flex-wrap:wrap;">' +
              '<button id="vb-btn-ver-mapa" type="button" class="btn-arena esmeralda" style="width:auto; padding:0.65rem 1.25rem;">Ver Mapa Restaurado de Vila Brisa →</button>' +
              '<a href="' + linkRev + '" class="btn-arena ciano" style="width:auto; padding:0.65rem 1.15rem;">' + txtRev + '</a>' +
            '</div>' +
          '</div>';

        document.getElementById('vb-btn-ver-mapa').addEventListener('click', function () {
          renderHubMapa(root);
        });
      }
    }

    function concluirFase1() {
      if (state.fasesConcluidas.indexOf(f1.numero) === -1) {
        state.fasesConcluidas.push(f1.numero);
        Object.keys(f1.recompensa.atributos).forEach(function (k) {
          state.atributos[k] = Math.min(10, (state.atributos[k] || 2) + f1.recompensa.atributos[k]);
        });
      }
      if (state.habilidades.indexOf(f1.recompensa.habilidade) === -1) {
        state.habilidades.push(f1.recompensa.habilidade);
      }
      salvar(state);
    }

    renderPalco();
  }

  document.addEventListener('cmat:livros-acesso', function () {
    var root = document.getElementById('vb-app');
    if (!root || !state.criado) return;
    if (faseAtiva !== null) {
      var reg = D.REGIOES.find(function (r) { return r.fase === faseAtiva; });
      if (!regiaoLiberada(reg)) {
        if (window.CMAT && window.CMAT.mostrarAviso) {
          window.CMAT.mostrarAviso('O Livro ' + livroDaRegiao(reg) + ' foi fechado. Voltando ao Mapa de Vila Brisa.');
        }
        renderHubMapa(root);
      }
      return;
    }
    renderHubMapa(root);
  });

  document.addEventListener('DOMContentLoaded', function () {
    renderApp();
    var params = null;
    try { params = new URLSearchParams(window.location.search); } catch (e) {}
    var f = params ? parseInt(params.get('fase'), 10) : NaN;
    var regParam = f ? D.REGIOES.find(function (r) { return r.fase === f; }) : null;
    if (f && regParam && regiaoLiberada(regParam) && state.criado) {
      iniciarFase(document.getElementById('vb-app'), f);
    }
  });
})();
