/* =========================================================================
   CMAT — Motor de Easter Eggs (9º Ano • 100 Segredos: 53/37/10)
   Pílulas de conhecimento + mini-desafios + coleção de relíquias
   100% offline (localStorage) + gancho opcional para Google Apps Script
   Desativado automaticamente no Modo Projetor.
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SERIE_ATUAL = (typeof document !== 'undefined' && document.body && document.body.getAttribute('data-serie')) || '9ano';
  var CHAVE_STORAGE = SERIE_ATUAL === '8ano'
    ? 'cmat_easter_eggs_8ano_v1'
    : (SERIE_ATUAL === '7ano' ? 'cmat_easter_eggs_7ano_v1' : 'cmat_easter_eggs_v1');
  var URL_TELEMETRIA_EGGS = window.CMAT_RANKING_ENDPOINT || 'https://script.google.com/macros/s/AKfycbxJOrE-nq3MlUR53eNN93Fpk2Ugcx4wOF9qla-U-RlNLtGdeqTitemiie6L9mbw30lzkw/exec';
  var animModalAtual = null;

  function pararAnimModal() {
    if (animModalAtual && typeof animModalAtual.parar === 'function') {
      animModalAtual.parar();
    }
    animModalAtual = null;
  }

  var ROTULO_CLASSE = {
    gatilho: 'Gatilho Secreto',
    laboratorio: 'Descoberta de Laboratório',
    visual: 'Relíquia Escondida',
    mescla: 'Relíquia & Desafio'
  };

  var ICONES_SVG = {
    pi: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7v11"/><path d="M15 7v9a2 2 0 0 0 2 2h1"/></svg>',
    phi: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 3v18"/></svg>',
    triangulo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16L4 5v14z"/><path d="M4 15h4v4"/></svg>',
    piramide: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4L3 19h18L12 4z"/><path d="M12 4l3 15"/></svg>',
    ovo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-4 0-7 6.2-7 11a7 7 0 0 0 14 0c0-4.8-3-11-7-11z"/><circle cx="12" cy="13.5" r="2.2"/><path d="M12 9.5v8"/></svg>',
    infinito: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>',
    raiz: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13l3 6 5-14h10"/></svg>',
    cubo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5"/><path d="M12 12v9"/><path d="M12 12L4 7.5"/></svg>',
    compasso: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M11 7L5 20"/><path d="M13 7l6 13"/><path d="M7 15h10"/></svg>',
    estrela: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 14.9 9 21.5 9.8 16.6 14.3 17.9 20.8 12 17.5 6.1 20.8 7.4 14.3 2.5 9.8 9.1 9 12 3"/></svg>'
  };

  function modoProjetorAtivo() {
    return !!(document.body && document.body.classList.contains('modo-projetor'));
  }

  function paginaAtual() {
    return (document.body && document.body.getAttribute('data-pagina')) || '';
  }

  function obterCatalogo() {
    if (window.CMAT_EASTER_EGGS && Array.isArray(window.CMAT_EASTER_EGGS.eggs)) {
      return window.CMAT_EASTER_EGGS.eggs;
    }
    return [];
  }

  function buscarEgg(id) {
    var eggs = obterCatalogo();
    for (var i = 0; i < eggs.length; i++) {
      if (eggs[i].id === id) return eggs[i];
    }
    return null;
  }

  function lerEstado() {
    try {
      var raw = window.localStorage ? window.localStorage.getItem(CHAVE_STORAGE) : null;
      if (!raw) return { descobertos: {} };
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.descobertos) return parsed;
    } catch (e) {}
    return { descobertos: {} };
  }

  function salvarEstado(estado) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado));
      }
    } catch (e) {}
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('cmat:easter-egg-atualizado', { detail: estado }));
    }
  }

  function resumoColecao(estado) {
    var eggs = obterCatalogo();
    var total = eggs.length;
    var encontrados = 0;
    var pontos = 0;
    Object.keys(estado.descobertos || {}).forEach(function (id) {
      if (buscarEgg(id)) {
        encontrados++;
        pontos += Number((estado.descobertos[id] && estado.descobertos[id].pontos) || 0);
      }
    });
    var pct = total > 0 ? Math.round((encontrados / total) * 100) : 0;
    return { encontrados: encontrados, total: total, pct: pct, pontos: pontos };
  }

  function obterIdentidadeAluno() {
    try {
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.carregarPerfil === 'function') {
        var p = window.CMAT_PERFIL.carregarPerfil();
        var nome = typeof window.CMAT_PERFIL.getCodinome === 'function'
          ? window.CMAT_PERFIL.getCodinome(p)
          : 'Explorador';
        return { codinome: nome, turma: (p && p.turma) || '9º 1' };
      }
    } catch (e) {}
    return { codinome: 'Visitante', turma: '9º Ano' };
  }

  function enviarTelemetria(egg, acertouBonus, pontosTotais) {
    if (!URL_TELEMETRIA_EGGS || typeof fetch !== 'function') return;
    var aluno = obterIdentidadeAluno();
    var payload = {
      tipo: 'easter_egg',
      egg_id: egg.id,
      classe: egg.classe,
      pagina: egg.pagina,
      codinome: aluno.codinome,
      turma: aluno.turma,
      acertou_bonus: !!acertouBonus,
      pontos: pontosTotais,
      ts: Date.now()
    };
    try {
      fetch(URL_TELEMETRIA_EGGS, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      }).catch(function () {});
    } catch (e) {}
  }

  function garantirModal() {
    var fundo = document.getElementById('ee-modal-fundo');
    if (fundo) return fundo;

    fundo = document.createElement('div');
    fundo.id = 'ee-modal-fundo';
    fundo.className = 'ee-modal-fundo';
    fundo.innerHTML =
      '<div id="ee-modal-caixa" class="ee-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="ee-modal-titulo">' +
        '<div class="ee-modal-topo">' +
          '<span id="ee-modal-selo" class="ee-selo">Segredo Descoberto</span>' +
          '<button id="ee-btn-fechar" type="button" class="ee-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<div class="ee-modal-cabecalho">' +
          '<span id="ee-modal-icone" class="ee-icone-grande" aria-hidden="true"></span>' +
          '<div>' +
            '<h3 id="ee-modal-titulo" class="ee-titulo"></h3>' +
            '<p id="ee-modal-pontos" class="ee-subpontos"></p>' +
          '</div>' +
        '</div>' +
        '<div id="ee-modal-celebracao" class="ee-celebracao-box" style="display:none; width:100%; height:136px; margin-bottom:0.55rem;"></div>' +
        '<div class="ee-pilula">' +
          '<div id="ee-pilula-titulo" class="ee-pilula-titulo"></div>' +
          '<p id="ee-pilula-texto" class="ee-pilula-texto"></p>' +
        '</div>' +
        '<div id="ee-desafio-box" class="ee-desafio-box"></div>' +
        '<div id="ee-progresso" class="ee-progresso"></div>' +
        '<div class="cmat-assinatura-modal">CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong></div>' +
      '</div>';

    document.body.appendChild(fundo);

    var caixa = document.getElementById('ee-modal-caixa');
    var btnFechar = document.getElementById('ee-btn-fechar');
    fundo.addEventListener('click', fecharModal);
    if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (btnFechar) btnFechar.addEventListener('click', fecharModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fecharModal();
    });

    return fundo;
  }

  function fecharModal() {
    pararAnimModal();
    var fundo = document.getElementById('ee-modal-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function atualizarBarraProgresso() {
    var el = document.getElementById('ee-progresso');
    if (!el) return;
    var r = resumoColecao(lerEstado());
    var aluno = obterIdentidadeAluno();
    el.innerHTML =
      '<span><strong>' + aluno.codinome + '</strong> (' + aluno.turma + ') • Relíquias: <strong>' + r.encontrados + ' / ' + r.total + ' (' + r.pct + '%)</strong></span>' +
      '<span class="ee-progresso-pts">+' + r.pontos + ' pts</span>';
  }

  function abrirModalEgg(egg, primeiraVez) {
    if (modoProjetorAtivo()) return;
    var fundo = garantirModal();
    var estado = lerEstado();
    var reg = estado.descobertos[egg.id];

    var selo = document.getElementById('ee-modal-selo');
    var icone = document.getElementById('ee-modal-icone');
    var titulo = document.getElementById('ee-modal-titulo');
    var subpontos = document.getElementById('ee-modal-pontos');
    var pTit = document.getElementById('ee-pilula-titulo');
    var pTxt = document.getElementById('ee-pilula-texto');
    var dBox = document.getElementById('ee-desafio-box');

    if (selo) selo.textContent = (primeiraVez ? '★ Novo Segredo • ' : '✓ Relíquia • ') + (ROTULO_CLASSE[egg.classe] || 'Segredo');
    if (icone) icone.innerHTML = ICONES_SVG[egg.icone] || ICONES_SVG.pi;
    if (titulo) titulo.textContent = egg.titulo;
    if (subpontos) {
      subpontos.textContent = primeiraVez
        ? ('+' + egg.pontos_descoberta + ' pts pela descoberta!')
        : ('Já registrado na sua coleção (' + (reg ? reg.pontos : egg.pontos_descoberta) + ' pts)');
    }
    if (pTit) pTit.textContent = egg.pilula_titulo;
    if (pTxt) pTxt.textContent = egg.pilula_texto;

    pararAnimModal();
    var boxCel = document.getElementById('ee-modal-celebracao');
    if (boxCel) {
      if (primeiraVez && window.CMAT_CELEBRACOES && typeof window.CMAT_CELEBRACOES.celebrarEmContainer === 'function') {
        boxCel.style.display = 'block';
        if (egg.classe === 'laboratorio') {
          animModalAtual = window.CMAT_CELEBRACOES.celebrarEmContainer(boxCel, { quem: 'dupla', anim: 'pulo', tema: 'claro' });
        } else {
          animModalAtual = window.CMAT_CELEBRACOES.celebrarEmContainer(boxCel, { quem: 'aluno', anim: 'moonwalk', tema: 'claro' });
        }
      } else {
        boxCel.style.display = 'none';
        boxCel.innerHTML = '';
      }
    }

    if (dBox && egg.desafio) {
      var jaAcertou = !!(reg && reg.bonusOk);
      var html =
        '<div class="ee-desafio-tag">Mini-desafio bônus (+' + egg.pontos_bonus + ' pts)</div>' +
        '<p class="ee-desafio-pergunta">' + egg.desafio.pergunta + '</p>' +
        '<div class="ee-desafio-opcoes">';

      egg.desafio.opcoes.forEach(function (op, idx) {
        var cls = 'ee-opcao';
        if (jaAcertou && idx === egg.desafio.correta) cls += ' correta';
        html += '<button type="button" class="' + cls + '" data-idx="' + idx + '"' + (jaAcertou ? ' disabled' : '') + '>' + op + '</button>';
      });

      html += '</div><div id="ee-desafio-fb" class="ee-desafio-fb">' +
        (jaAcertou ? ('✓ Bônus conquistado! ' + egg.desafio.explicacao) : '') +
        '</div>';
      dBox.innerHTML = html;

      if (!jaAcertou) {
        var botoes = dBox.querySelectorAll('.ee-opcao');
        var fb = document.getElementById('ee-desafio-fb');
        botoes.forEach(function (btn) {
          btn.addEventListener('click', function () {
            var idx = parseInt(btn.getAttribute('data-idx'), 10);
            if (idx === egg.desafio.correta) {
              btn.classList.add('correta');
              botoes.forEach(function (b) { b.disabled = true; });
              var est = lerEstado();
              var prev = est.descobertos[egg.id] || { ts: Date.now(), bonusOk: false, pontos: egg.pontos_descoberta };
              if (!prev.bonusOk) {
                prev.bonusOk = true;
                prev.pontos = egg.pontos_descoberta + egg.pontos_bonus;
                est.descobertos[egg.id] = prev;
                salvarEstado(est);
                enviarTelemetria(egg, true, prev.pontos);
              }
              if (fb) {
                fb.className = 'ee-desafio-fb ok';
                fb.textContent = '✓ Perfeito! +' + egg.pontos_bonus + ' pts bônus! ' + egg.desafio.explicacao;
              }
              if (subpontos) subpontos.textContent = 'Total neste segredo: +' + prev.pontos + ' pts!';
              atualizarBarraProgresso();
              if (window.CMAT_CELEBRACOES) {
                pararAnimModal();
                var boxCelBonus = document.getElementById('ee-modal-celebracao');
                if (boxCelBonus && typeof window.CMAT_CELEBRACOES.celebrarEmContainer === 'function') {
                  boxCelBonus.style.display = 'block';
                  animModalAtual = window.CMAT_CELEBRACOES.celebrarEmContainer(boxCelBonus, { quem: 'trio', anim: 'aura', tema: 'claro' });
                }
                if (typeof window.CMAT_CELEBRACOES.dispararFaixaTela === 'function') {
                  window.CMAT_CELEBRACOES.dispararFaixaTela({
                    quem: 'pedro',
                    anim: 'confetes',
                    banner: '★ Bônus do Segredo! +' + egg.pontos_bonus + ' pts!'
                  });
                }
              }
            } else {
              btn.classList.add('errada');
              btn.disabled = true;
              if (fb) {
                fb.className = 'ee-desafio-fb erro';
                fb.textContent = 'Quase! Tente outra alternativa.';
              }
            }
          });
        });
      }
    }

    atualizarBarraProgresso();
    fundo.classList.add('aberto');
  }

  function registrarEAbrir(id, apenasSeNovo) {
    if (modoProjetorAtivo()) return false;
    var egg = buscarEgg(id);
    if (!egg) return false;

    var estado = lerEstado();
    var jaExiste = !!estado.descobertos[id];
    if (apenasSeNovo && jaExiste) return false;

    if (!jaExiste) {
      estado.descobertos[id] = {
        ts: Date.now(),
        bonusOk: false,
        pontos: egg.pontos_descoberta
      };
      salvarEstado(estado);
      enviarTelemetria(egg, false, egg.pontos_descoberta);
      marcarTriggerEncontrado(id);
      if (egg.classe === 'laboratorio' || egg.classe === 'gatilho') {
        injetarIconeRodape(egg);
      }
    }

    abrirModalEgg(egg, !jaExiste);
    return true;
  }

  function marcarTriggerEncontrado(id) {
    var btn = document.querySelector('.ee-trigger[data-egg-id="' + id + '"]');
    if (btn) btn.classList.add('encontrado');
  }

  function hashId(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) {
      h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    }
    return Math.abs(h);
  }

  function escolherAlvoVisual(egg) {
    var slot = hashId(egg.id) % 5;
    var header = document.querySelector('.tela-header, .arena-header-limpo, .hero-inicio');
    var secoesArena = document.querySelectorAll('.arena-secao-titulo');
    var cards = document.querySelectorAll('[data-panel="sintese"] .card, main .card');
    var footer = document.querySelector('footer');

    if (slot === 0 && header) {
      return { el: header, modo: 'canto' };
    }
    if (slot === 1) {
      if (secoesArena.length >= 1) return { el: secoesArena[0], modo: 'inline' };
      if (cards.length >= 1) return { el: cards[0], modo: 'canto' };
    }
    if (slot === 2) {
      if (secoesArena.length >= 2) return { el: secoesArena[1], modo: 'inline' };
      if (cards.length >= 2) return { el: cards[1], modo: 'canto' };
    }
    if (slot === 3) {
      if (secoesArena.length >= 3) return { el: secoesArena[2], modo: 'inline' };
      if (cards.length >= 3) return { el: cards[2], modo: 'canto' };
      if (cards.length >= 1) return { el: cards[cards.length - 1], modo: 'canto' };
    }
    return { el: footer, modo: 'inline' };
  }

  function injetarIconeDiscreto(egg, forcarRodape) {
    if (document.querySelector('.ee-trigger[data-egg-id="' + egg.id + '"]')) return;
    var alvo = forcarRodape ? { el: document.querySelector('footer'), modo: 'inline' } : escolherAlvoVisual(egg);
    if (!alvo || !alvo.el) alvo = { el: document.querySelector('footer'), modo: 'inline' };
    if (!alvo.el) return;

    var estado = lerEstado();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ee-trigger ee-classe-' + egg.classe + (alvo.modo === 'canto' ? ' ee-pos-canto' : '') + (estado.descobertos[egg.id] ? ' encontrado' : '');
    btn.setAttribute('data-egg-id', egg.id);
    btn.setAttribute('aria-label', 'Segredo matemático');
    btn.title = estado.descobertos[egg.id] ? ('Relíquia: ' + egg.titulo) : '•';
    btn.innerHTML = ICONES_SVG[egg.icone] || ICONES_SVG.pi;
    btn.addEventListener('click', function () {
      registrarEAbrir(egg.id, false);
    });

    if (alvo.modo === 'canto') {
      var posAtual = window.getComputedStyle ? window.getComputedStyle(alvo.el).position : '';
      if (!posAtual || posAtual === 'static') {
        alvo.el.style.position = 'relative';
      }
    }
    alvo.el.appendChild(btn);
  }

  function injetarIconeRodape(egg) {
    injetarIconeDiscreto(egg, true);
  }

  function injetarIconeRodapeSeDescoberto(egg, estado) {
    if (estado && estado.descobertos && estado.descobertos[egg.id]) {
      injetarIconeDiscreto(egg, true);
    }
  }

  /* ---------- Gatilhos Declarativos de Laboratório (53 labs) ---------- */
  function iniciarGatilhoLab(egg) {
    var regra = egg.gatilho_lab;
    if (!regra) return;

    if (regra.tipo === 'cliques_lab') {
      var painel = document.querySelector('[data-panel="lab"]');
      if (!painel) return;
      var cliques = 0;
      painel.addEventListener('click', function (e) {
        if (modoProjetorAtivo()) return;
        if (!e.target || !e.target.closest('button')) return;
        cliques++;
        if (cliques >= (regra.minimo || 4)) {
          registrarEAbrir(egg.id, true);
        }
      });
      return;
    }

    if (regra.tipo === 'inputs' && Array.isArray(regra.pares)) {
      var idsUnicos = {};
      regra.pares.forEach(function (par) {
        par.forEach(function (c) { idsUnicos[c.id] = true; });
      });

      function verificarPares() {
        if (modoProjetorAtivo()) return;
        for (var i = 0; i < regra.pares.length; i++) {
          var par = regra.pares[i];
          var bateu = true;
          for (var j = 0; j < par.length; j++) {
            var cond = par[j];
            var el = document.getElementById(cond.id);
            if (!el) { bateu = false; break; }
            if (typeof cond.checked === 'boolean') {
              if (!!el.checked !== cond.checked) { bateu = false; break; }
            } else {
              var num = parseFloat(el.value);
              if (!isFinite(num) || Math.abs(num - Number(cond.v)) > 0.015) {
                bateu = false;
                break;
              }
            }
          }
          if (bateu) {
            registrarEAbrir(egg.id, true);
            return;
          }
        }
      }

      Object.keys(idsUnicos).forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', verificarPares);
        el.addEventListener('change', verificarPares);
      });

      // Também verifica após cliques em botões de atalho dentro do painel do lab
      var painelLab = document.querySelector('[data-panel="lab"]');
      if (painelLab) {
        painelLab.addEventListener('click', function (e) {
          if (e.target && e.target.closest('button')) {
            setTimeout(verificarPares, 40);
          }
        });
      }
    }
  }

  /* ---------- Gatilhos Secretos (10 gatilhos: logo/título ou código) ---------- */
  function iniciarGatilhoSecreto(egg) {
    var regra = egg.gatilho_secreto || {};
    var alvoSel = regra.tipo === 'logo_ou_codigo' ? '.brand-link' : '.tela-titulo';
    var cliquesNecessarios = regra.cliques || 5;
    var cliques = 0;
    var ultimoClique = 0;

    var alvo = document.querySelector(alvoSel);
    if (alvo) {
      alvo.addEventListener('click', function (e) {
        if (modoProjetorAtivo()) return;
        // Nunca bloquear o clique no logotipo/CMAT para voltar à página inicial
        var pagAtual = (document.body && document.body.getAttribute('data-pagina')) || '';
        var naInicial = pagAtual === 'index.html' || /\/index\.html$/.test(pagAtual);
        if (regra.tipo === 'logo_ou_codigo' && !naInicial) return;
        var agora = Date.now();
        if (agora - ultimoClique > 2500) cliques = 0;
        ultimoClique = agora;
        cliques++;
        if (cliques >= cliquesNecessarios) {
          e.preventDefault();
          cliques = 0;
          registrarEAbrir(egg.id, false);
        }
      });
    }

    if (regra.codigo) {
      var cod = String(regra.codigo).toLowerCase();
      var buffer = '';
      document.addEventListener('keydown', function (e) {
        if (modoProjetorAtivo()) return;
        var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        if (!e.key || e.key.length !== 1) return;
        buffer = (buffer + e.key.toLowerCase()).slice(-cod.length);
        if (buffer === cod) {
          buffer = '';
          registrarEAbrir(egg.id, false);
        }
      });
    }
  }

  function iniciar() {
    var pag = paginaAtual();
    var eggs = obterCatalogo();
    var estado = lerEstado();

    eggs.forEach(function (egg) {
      if (egg.pagina !== pag) return;
      if (egg.classe === 'visual' || egg.classe === 'mescla') {
        injetarIconeDiscreto(egg, false);
      } else if (egg.classe === 'gatilho') {
        injetarIconeRodapeSeDescoberto(egg, estado);
        iniciarGatilhoSecreto(egg);
      } else if (egg.classe === 'laboratorio') {
        injetarIconeRodapeSeDescoberto(egg, estado);
        iniciarGatilhoLab(egg);
      }
    });
  }

  window.CMAT_EGGS = {
    disparar: function (id) { return registrarEAbrir(id, true); },
    abrir: function (id) { return registrarEAbrir(id, false); },
    obterProgresso: function () { return resumoColecao(lerEstado()); },
    listarCatalogo: obterCatalogo
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
