/* =========================================================================
   CMAT — Motor Universal de Desafios (3 Nível 1 + 3 Nível 2 + 2 Nível 3 = 8)
   Sorteio sem repetição imediata na sessão • Embaralhamento de alternativas
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var historicoSessao = {}; // { idAtividade: { n1: [], n2: [], n3: [] } }
  var MAX_CADERNO_ERROS = 40;

  function serieAtual() {
    return (document.body && document.body.getAttribute('data-serie')) || '9ano';
  }

  function chaveCadernoErros() {
    return 'cmat_caderno_erros_' + serieAtual() + '_v1';
  }

  function chaveErroUnico(enunciado) {
    return String(enunciado || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 180);
  }

  function lerCadernoErros() {
    try {
      var raw = window.localStorage.getItem(chaveCadernoErros());
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function salvarCadernoErros(lista) {
    try {
      window.localStorage.setItem(chaveCadernoErros(), JSON.stringify(lista.slice(0, MAX_CADERNO_ERROS)));
      document.dispatchEvent(new CustomEvent('cmat:caderno-erros', { detail: { total: Math.min(lista.length, MAX_CADERNO_ERROS) } }));
    } catch (e) {}
  }

  function registrarErroPersistente(idAtiv, tituloAtiv, q) {
    if (!q || !q.enunciado || !Array.isArray(q.opcoes) || q.opcoes.length < 2) return;
    var chave = chaveErroUnico(q.enunciado);
    if (!chave) return;
    var lista = lerCadernoErros();
    var idx = -1;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].chave === chave) { idx = i; break; }
    }
    var item = {
      chave: chave,
      atividadeId: idAtiv || '',
      titulo: tituloAtiv || idAtiv || 'Desafio',
      nivel: q.nivel || 1,
      enunciado: q.enunciado,
      opcoes: q.opcoes.slice(),
      correta: q.correta,
      explicacao: q.explicacao || '',
      erros: idx >= 0 ? ((lista[idx].erros || 1) + 1) : 1,
      ts: Date.now()
    };
    if (idx >= 0) {
      lista.splice(idx, 1);
    }
    lista.unshift(item);
    salvarCadernoErros(lista);
  }

  function removerErroPersistente(enunciado) {
    var chave = chaveErroUnico(enunciado);
    if (!chave) return;
    var lista = lerCadernoErros();
    var filtrada = lista.filter(function (it) { return it.chave !== chave; });
    if (filtrada.length !== lista.length) {
      salvarCadernoErros(filtrada);
    }
  }

  function limparCadernoErros() {
    salvarCadernoErros([]);
  }

  function abrirModalCadernoErros() {
    var antigo = document.getElementById('cmat-erros-modal-fundo');
    if (antigo && antigo.parentNode) antigo.parentNode.removeChild(antigo);

    var fundo = document.createElement('div');
    fundo.id = 'cmat-erros-modal-fundo';
    fundo.className = 'cmat-erros-modal-fundo';
    fundo.innerHTML =
      '<div class="cmat-erros-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="cmat-erros-modal-titulo">' +
        '<div class="cmat-erros-modal-topo">' +
          '<div>' +
            '<span class="kicker">Revisão Espaçada • Local</span>' +
            '<h2 id="cmat-erros-modal-titulo" class="card-title" style="margin:0; font-size:1.18rem;">📓 Caderno de Erros</h2>' +
          '</div>' +
          '<button type="button" id="cmat-erros-fechar" class="btn-fechar" aria-label="Fechar Caderno de Erros">✕</button>' +
        '</div>' +
        '<div id="cmat-erros-modal-corpo"></div>' +
      '</div>';
    document.body.appendChild(fundo);

    function fechar() {
      if (fundo && fundo.parentNode) fundo.parentNode.removeChild(fundo);
      document.removeEventListener('keydown', onEsc);
    }
    function onEsc(e) {
      if (e.key === 'Escape') fechar();
    }
    document.addEventListener('keydown', onEsc);
    fundo.addEventListener('click', fechar);
    fundo.querySelector('.cmat-erros-modal-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('cmat-erros-fechar').addEventListener('click', fechar);

    var corpo = document.getElementById('cmat-erros-modal-corpo');
    var sessao = { lista: [], idx: 0, acertos: 0, respondida: false };

    function renderLista() {
      var lista = lerCadernoErros();
      if (!lista.length) {
        corpo.innerHTML =
          '<div class="exemplo-box" style="margin:0; text-align:center; padding:1.2rem;">' +
            '<strong>Tudo limpo por aqui!</strong>' +
            '<p class="text-sec" style="margin:0.35rem 0 0; font-size:0.86rem;">Quando você errar uma questão em qualquer desafio desta série, ela aparece automaticamente neste caderno para você revisar antes da prova.</p>' +
          '</div>';
        return;
      }
      var preview = lista.slice(0, 6).map(function (it) {
        var limpo = String(it.enunciado || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (limpo.length > 96) limpo = limpo.slice(0, 96) + '…';
        return '<li style="padding:0.45rem 0; border-bottom:1px solid #e2e8f0; font-size:0.84rem;">' +
          '<strong style="color:#0f172a;">' + (it.titulo || 'Desafio') + '</strong>' +
          '<span style="color:#64748b; font-size:0.75rem;"> • ' + (it.erros || 1) + '×</span>' +
          '<div style="color:#334155; margin-top:0.15rem;">' + limpo + '</div>' +
        '</li>';
      }).join('');
      var extra = lista.length > 6 ? '<div style="font-size:0.78rem; color:#64748b; margin-top:0.45rem;">+ ' + (lista.length - 6) + ' questão(ões) aguardando revisão.</div>' : '';

      corpo.innerHTML =
        '<p class="text-sec" style="margin:0 0 0.7rem; font-size:0.86rem;">Você tem <strong>' + lista.length + '</strong> questão(ões) salva(s) de desafios anteriores. Cada questão acertada aqui é marcada como dominada e sai do caderno.</p>' +
        '<ul style="list-style:none; margin:0 0 0.9rem; padding:0;">' + preview + '</ul>' + extra +
        '<div style="display:flex; flex-wrap:wrap; gap:0.5rem; justify-content:space-between; margin-top:0.9rem;">' +
          '<button type="button" id="cmat-erros-limpar" class="btn btn-outline btn-sm">Limpar caderno</button>' +
          '<button type="button" id="cmat-erros-praticar" class="btn btn-blue btn-sm">Revisar agora (' + Math.min(lista.length, 8) + ')</button>' +
        '</div>';

      document.getElementById('cmat-erros-limpar').addEventListener('click', function () {
        limparCadernoErros();
        renderLista();
      });
      document.getElementById('cmat-erros-praticar').addEventListener('click', function () {
        sessao.lista = embaralhar(lista).slice(0, 8).map(function (entry) {
          var ordem = embaralhar([0, 1, 2, 3]);
          return {
            titulo: entry.titulo,
            enunciado: entry.enunciado,
            opcoes: ordem.map(function (i) { return entry.opcoes[i]; }),
            correta: ordem.indexOf(entry.correta),
            explicacao: entry.explicacao
          };
        });
        sessao.idx = 0;
        sessao.acertos = 0;
        renderQuestaoCaderno();
      });
    }

    function renderQuestaoCaderno() {
      if (sessao.idx >= sessao.lista.length) {
        corpo.innerHTML =
          '<div class="exemplo-box" style="margin:0 0 0.9rem; text-align:center;">' +
            '<strong style="font-size:1.05rem;">Sessão concluída: ' + sessao.acertos + ' / ' + sessao.lista.length + ' dominadas!</strong>' +
            '<p class="text-sec" style="margin:0.35rem 0 0; font-size:0.84rem;">As questões que você acertou saíram do seu Caderno de Erros. Restam <strong>' + lerCadernoErros().length + '</strong> pendente(s).</p>' +
          '</div>' +
          '<div style="display:flex; justify-content:flex-end; gap:0.5rem;">' +
            '<button type="button" id="cmat-erros-voltar" class="btn btn-blue btn-sm">Voltar ao caderno</button>' +
          '</div>';
        document.getElementById('cmat-erros-voltar').addEventListener('click', renderLista);
        return;
      }
      var q = sessao.lista[sessao.idx];
      var letras = ['A', 'B', 'C', 'D'];
      var pct = (sessao.idx / sessao.lista.length) * 100;
      var opHtml = q.opcoes.map(function (op, i) {
        return '<button type="button" class="desafio-op-btn" data-idx="' + i + '">' +
          '<span class="desafio-op-letra">' + letras[i] + '</span>' +
          '<span>' + op + '</span>' +
        '</button>';
      }).join('');
      corpo.innerHTML =
        '<div class="desafio-wrap" style="padding:0; border:0; background:transparent;">' +
          '<div class="desafio-topo">' +
            '<span class="kicker" style="margin:0;">' + (q.titulo || 'Revisão') + ' • ' + (sessao.idx + 1) + ' de ' + sessao.lista.length + '</span>' +
          '</div>' +
          '<div class="desafio-progresso-bar"><div class="desafio-progresso-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="desafio-enunciado">' + q.enunciado + '</div>' +
          '<div class="desafio-opcoes">' + opHtml + '</div>' +
          '<div id="cmat-erros-fb" class="desafio-feedback"></div>' +
          '<div style="display:flex; justify-content:space-between; gap:0.5rem; margin-top:0.5rem;">' +
            '<button type="button" id="cmat-erros-sair" class="btn btn-outline btn-sm">Voltar</button>' +
            '<button type="button" id="cmat-erros-prox" class="btn btn-blue btn-sm" style="display:none;">' +
              (sessao.idx + 1 < sessao.lista.length ? 'Próxima →' : 'Concluir revisão') +
            '</button>' +
          '</div>' +
        '</div>';

      sessao.respondida = false;
      var botoes = corpo.querySelectorAll('.desafio-op-btn');
      var fb = document.getElementById('cmat-erros-fb');
      var btnProx = document.getElementById('cmat-erros-prox');
      document.getElementById('cmat-erros-sair').addEventListener('click', renderLista);
      botoes.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (sessao.respondida) return;
          sessao.respondida = true;
          var esc = parseInt(btn.getAttribute('data-idx'), 10);
          var ok = esc === q.correta;
          botoes.forEach(function (b, bi) {
            b.disabled = true;
            if (bi === q.correta) b.classList.add('correta');
            else if (bi === esc && !ok) b.classList.add('errada');
          });
          if (ok) {
            sessao.acertos += 1;
            removerErroPersistente(q.enunciado);
            fb.className = 'desafio-feedback ok';
            fb.innerHTML = '<strong>Dominada! Removida do caderno.</strong> ' + (q.explicacao || '');
          } else {
            fb.className = 'desafio-feedback erro';
            fb.innerHTML = '<strong>Continua no caderno para você revisar depois.</strong> ' + (q.explicacao || '');
          }
          if (btnProx) btnProx.style.display = 'inline-flex';
        });
      });
      if (btnProx) {
        btnProx.addEventListener('click', function () {
          sessao.idx += 1;
          renderQuestaoCaderno();
        });
      }
    }

    renderLista();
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

  function sortearIndices(idAtiv, chaveNivel, totalItens, qtd) {
    if (!historicoSessao[idAtiv]) {
      historicoSessao[idAtiv] = { nivel1: [], nivel2: [], nivel3: [] };
    }
    var usados = historicoSessao[idAtiv][chaveNivel] || [];
    var disponiveis = [];
    for (var i = 0; i < totalItens; i++) {
      if (usados.indexOf(i) === -1) disponiveis.push(i);
    }

    var escolhidos = [];
    if (disponiveis.length >= qtd) {
      escolhidos = embaralhar(disponiveis).slice(0, qtd);
      historicoSessao[idAtiv][chaveNivel] = usados.concat(escolhidos);
    } else {
      // Usa todos os restantes e reinicia o ciclo sem repetir na mesma rodada
      escolhidos = embaralhar(disponiveis);
      var faltam = qtd - escolhidos.length;
      var poolNovo = [];
      for (var k = 0; k < totalItens; k++) {
        if (escolhidos.indexOf(k) === -1) poolNovo.push(k);
      }
      var extras = embaralhar(poolNovo).slice(0, faltam);
      escolhidos = escolhidos.concat(extras);
      historicoSessao[idAtiv][chaveNivel] = extras.slice();
    }
    return escolhidos;
  }

  function montarRodada(idAtiv, banco) {
    var n1Idx = sortearIndices(idAtiv, 'nivel1', banco.nivel1.length, 3);
    var n2Idx = sortearIndices(idAtiv, 'nivel2', banco.nivel2.length, 3);
    var n3Idx = sortearIndices(idAtiv, 'nivel3', banco.nivel3.length, 2);

    var lista = [];
    n1Idx.forEach(function (i) { lista.push({ nivel: 1, item: banco.nivel1[i] }); });
    n2Idx.forEach(function (i) { lista.push({ nivel: 2, item: banco.nivel2[i] }); });
    n3Idx.forEach(function (i) { lista.push({ nivel: 3, item: banco.nivel3[i] }); });

    return lista.map(function (entry) {
      var q = entry.item;
      var ordem = embaralhar([0, 1, 2, 3]);
      var novasOpcoes = ordem.map(function (idx) { return q.opcoes[idx]; });
      var novaCorreta = ordem.indexOf(q.correta);
      return {
        nivel: entry.nivel,
        enunciado: q.enunciado,
        opcoes: novasOpcoes,
        correta: novaCorreta,
        explicacao: q.explicacao,
        visual: q.visual || null
      };
    });
  }

  function rotuloNivel(n) {
    if (n === 1) return { pts: 100 };
    if (n === 2) return { pts: 150 };
    return { pts: 200 };
  }

  function montar(cfg) {
    var container = typeof cfg.containerId === 'string' ? document.getElementById(cfg.containerId) : cfg.containerId;
    if (!container || !cfg.banco) return null;

    var idAtiv = cfg.idAtividade || cfg.jogoId;
    var top5Id = cfg.top5ContainerId || cfg.top5Id;

    function lerStatusTreino() {
      if (window.CMAT_PERFIL && idAtiv && typeof window.CMAT_PERFIL.obterStatusConsecutivas === 'function') {
        return window.CMAT_PERFIL.obterStatusConsecutivas(idAtiv);
      }
      return { jogadas: 0, limite: 3, restantes: 3, bloqueado: false, minutosRestantes: 0 };
    }

    var statusInit = lerStatusTreino();
    var state = {
      rodada: montarRodada(idAtiv, cfg.banco),
      indice: 0,
      pontos: 0,
      acertos: 0,
      combo: 0,
      erros: [],
      porNivel: { n1: [0, 0], n2: [0, 0], n3: [0, 0] },
      modoRevisaoErros: false,
      respondida: false,
      animFim: null,
      treino: !!statusInit.bloqueado,
      minutosTreino: statusInit.minutosRestantes || 0
    };

    function pararAnimFim() {
      if (state.animFim && typeof state.animFim.parar === 'function') {
        state.animFim.parar();
      }
      state.animFim = null;
    }

    function atualizarTop5() {
      if (top5Id && idAtiv && window.CMAT_PERFIL) {
        window.CMAT_PERFIL.renderizarTop5(top5Id, idAtiv, {
          titulo: cfg.tituloTop5 || cfg.titulo,
          tema: cfg.tema || 'claro'
        });
      }
    }

    function renderQuestao() {
      var q = state.rodada[state.indice];
      var infoNiv = rotuloNivel(q.nivel);
      var pct = ((state.indice) / state.rodada.length) * 100;
      var letras = ['A', 'B', 'C', 'D'];

      if (typeof cfg.onQuestao === 'function') {
        cfg.onQuestao(q, state.indice);
      }

      var opHtml = q.opcoes.map(function (op, idx) {
        return '<button type="button" class="desafio-op-btn" data-idx="' + idx + '">' +
          '<span class="desafio-op-letra">' + letras[idx] + '</span>' +
          '<span>' + op + '</span>' +
        '</button>';
      }).join('');

      var rotuloTopo = state.modoRevisaoErros ? 'Revisão de Erros' : (state.treino ? 'Treino Livre' : 'Desafio');
      var emModoTreinoChave = (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.ehModoTreino === 'function')
        ? window.CMAT_PERFIL.ehModoTreino()
        : false;
      var avisoTreino = state.modoRevisaoErros
        ? '<div class="exemplo-box" style="margin:0 0 0.65rem; padding:0.45rem 0.7rem; font-size:0.78rem; text-align:left; border-color:#2563eb; background:#eff6ff; color:#1e40af;"><strong>Revisão dos seus erros:</strong> pratique apenas as questões que você errou — esta rodada é só estudo e não altera ranking nem estrelas.</div>'
        : (emModoTreinoChave
            ? '<div class="exemplo-box" style="margin:0 0 0.65rem; padding:0.45rem 0.7rem; font-size:0.78rem; text-align:left; border-color:#f59e0b; background:#fffbeb; color:#92400e;"><strong>Modo Treino:</strong> nenhuma pontuação, estrela ou evolução será salva no seu usuário até vincular sua Chave Oficial CMAT.</div>'
            : (state.treino
                ? '<div class="exemplo-box" style="margin:0 0 0.65rem; padding:0.45rem 0.7rem; font-size:0.78rem; text-align:left; border-color:#f59e0b; background:#fffbeb; color:#92400e;"><strong>Modo Treino Livre:</strong> você já fez 3 rodadas valendo neste desafio recentemente. Continue praticando à vontade — estrelas e ranking voltam a valer em cerca de ' + (state.minutosTreino || 30) + ' min!</div>'
                : ''));

      container.innerHTML =
        '<div class="desafio-wrap">' +
          '<div class="desafio-topo">' +
            '<span class="kicker" style="margin:0;">' + rotuloTopo + ' • Questão ' + (state.indice + 1) + ' de ' + state.rodada.length + '</span>' +
            '<span style="font-size:0.78rem; font-weight:800; color:var(--text-sec);">' + state.pontos + ' pts' + (state.combo >= 2 ? ' • 🔥 ' + state.combo + 'x' : '') + '</span>' +
          '</div>' +
          avisoTreino +
          '<div class="desafio-progresso-bar"><div class="desafio-progresso-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="desafio-enunciado">' + q.enunciado + '</div>' +
          '<div class="desafio-opcoes">' + opHtml + '</div>' +
          '<div id="cmat-des-fb" class="desafio-feedback"></div>' +
          '<div style="display:flex; justify-content:flex-end;">' +
            '<button id="cmat-des-prox" type="button" class="btn btn-blue btn-sm" style="display:none;">' +
              (state.indice + 1 < state.rodada.length ? 'Próxima Questão →' : 'Ver Resultado e Ranking →') +
            '</button>' +
          '</div>' +
        '</div>';

      state.respondida = false;
      var botoes = container.querySelectorAll('.desafio-op-btn');
      var fb = document.getElementById('cmat-des-fb');
      var btnProx = document.getElementById('cmat-des-prox');

      botoes.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.respondida) return;
          state.respondida = true;
          var esc = parseInt(btn.getAttribute('data-idx'), 10);
          var acertou = (esc === q.correta);

          botoes.forEach(function (b, bi) {
            b.disabled = true;
            if (bi === q.correta) b.classList.add('correta');
            else if (bi === esc && !acertou) b.classList.add('errada');
          });

          var nivKey = (q.nivel === 2) ? 'n2' : ((q.nivel === 3) ? 'n3' : 'n1');
          if (!state.porNivel) state.porNivel = { n1: [0, 0], n2: [0, 0], n3: [0, 0] };
          state.porNivel[nivKey][1] += 1;

          if (acertou) {
            state.porNivel[nivKey][0] += 1;
            state.acertos += 1;
            state.combo += 1;
            var ganho = infoNiv.pts + 25 * (state.combo - 1);
            state.pontos += ganho;
            if (state.modoRevisaoErros) {
              removerErroPersistente(q.enunciado);
            }
            fb.className = 'desafio-feedback ok';
            fb.innerHTML = '<strong>Correto! (+' + ganho + ' pts)</strong> ' + q.explicacao;
            if ((state.combo === 4 || state.combo === 6) && window.CMAT_CELEBRACOES && typeof window.CMAT_CELEBRACOES.dispararFaixaTela === 'function') {
              window.CMAT_CELEBRACOES.dispararFaixaTela({
                quem: 'aluno',
                anim: 'corrida',
                banner: '🔥 Combo ' + state.combo + '×! Sequência incrível!'
              });
            }
          } else {
            state.combo = 0;
            if (!state.modoRevisaoErros) {
              state.erros.push({
                nivel: q.nivel,
                enunciado: q.enunciado,
                opcoes: q.opcoes.slice(),
                correta: q.correta,
                explicacao: q.explicacao,
                visual: q.visual || null
              });
              registrarErroPersistente(idAtiv, cfg.tituloTop5 || cfg.titulo || idAtiv, q);
            }
            fb.className = 'desafio-feedback erro';
            fb.innerHTML = '<strong>Quase!</strong> ' + q.explicacao;
          }
          if (btnProx) btnProx.style.display = 'inline-flex';
        });
      });

      if (btnProx) {
        btnProx.addEventListener('click', function () {
          state.indice += 1;
          if (state.indice < state.rodada.length) renderQuestao();
          else renderFim();
        });
      }
    }

    function renderFim() {
      pararAnimFim();
      var resPerfil = { estrelas: 0, desbloqueios: [] };
      var notaRodada = '';
      if (state.modoRevisaoErros) {
        if (state.rodada.length > 0 && state.acertos >= state.rodada.length) resPerfil.estrelas = 3;
        else if (state.rodada.length > 0 && state.acertos >= Math.ceil(state.rodada.length * 0.5)) resPerfil.estrelas = 1;
        notaRodada = '<div class="exemplo-box" style="margin:0; text-align:left; border-color:#2563eb; background:#eff6ff; color:#1e40af;"><strong>Revisão de erros concluída!</strong> Você acertou <strong>' + state.acertos + ' de ' + state.rodada.length + '</strong> questões que havia errado.</div>';
      } else if (state.treino) {
        if (state.rodada.length > 0) {
          if (state.acertos >= state.rodada.length) resPerfil.estrelas = 3;
          else if (state.acertos >= Math.ceil(state.rodada.length * 0.75)) resPerfil.estrelas = 2;
          else if (state.acertos >= Math.ceil(state.rodada.length * 0.5)) resPerfil.estrelas = 1;
        }
        var stNow = lerStatusTreino();
        var minRest = stNow.minutosRestantes || state.minutosTreino || 30;
        notaRodada = '<div class="exemplo-box" style="margin:0; text-align:left; border-color:#f59e0b; background:#fffbeb; color:#92400e;"><strong>Modo Treino Livre concluído!</strong> Esta rodada não alterou suas estrelas nem o ranking. O modo valendo volta em cerca de ' + minRest + ' min — experimente outro módulo enquanto isso!</div>';
      } else if (window.CMAT_PERFIL && idAtiv) {
        try {
          var pagAtual = (document.body && document.body.getAttribute('data-pagina')) || '';
          if (pagAtual) {
            var rawMapa = window.localStorage.getItem('cmat_atividades_mapa_v1');
            var mapaAtiv = rawMapa ? JSON.parse(rawMapa) : {};
            mapaAtiv[idAtiv] = pagAtual;
            window.localStorage.setItem('cmat_atividades_mapa_v1', JSON.stringify(mapaAtiv));
          }
        } catch (e) {}
        resPerfil = window.CMAT_PERFIL.registrarPontuacao(idAtiv, {
          acertos: state.acertos,
          total: state.rodada.length,
          pontos: state.pontos,
          porNivel: state.porNivel || null,
          silenciarOverlay: true
        });
        if (resPerfil && resPerfil.modoTreino) {
          notaRodada = '<div class="exemplo-box" style="margin:0; text-align:left; border-color:#f59e0b; background:#fffbeb; color:#92400e;"><strong>Modo Treino ativo:</strong> nenhuma pontuação, estrela ou evolução foi salva no seu usuário. <button type="button" id="btn-vincular-chave-fim" class="btn btn-sm" style="margin-left:0.3rem; margin-top:0.25rem; background:#d97706; color:#fff; border:none;">Vincular minha chave</button></div>';
        } else if (resPerfil && resPerfil.ignoradoRanking) {
          notaRodada = '<div class="exemplo-box" style="margin:0; text-align:left; border-color:#60a5fa; background:#eff6ff; color:#1e40af;"><strong>Passaporte de Teste do Professor:</strong> salvo na nuvem, mas mantido fora do ranking e das médias da turma.</div>';
        } else if (typeof window.CMAT_PERFIL.registrarPartidaConsecutiva === 'function') {
          var stApos = window.CMAT_PERFIL.registrarPartidaConsecutiva(idAtiv);
          if (stApos.bloqueado) {
            notaRodada = '<div class="exemplo-box" style="margin:0; text-align:left; font-size:0.78rem;">Você completou as ' + stApos.limite + ' rodadas valendo nesta janela. As próximas rodadas agora funcionam em <strong>Modo Treino Livre</strong> (volta a valer em ~' + stApos.minutosRestantes + ' min).</div>';
          } else {
            notaRodada = '<div style="font-size:0.76rem; color:var(--text-sec);">Restam <strong>' + stApos.restantes + ' de ' + stApos.limite + '</strong> rodadas valendo estrelas e ranking nesta janela.</div>';
          }
        }
      }

      var estHtml = '';
      for (var i = 0; i < 3; i++) {
        estHtml += i < resPerfil.estrelas ? '⭐' : '☆';
      }

      var perfil = window.CMAT_PERFIL ? window.CMAT_PERFIL.carregarPerfil() : null;
      var codinome = window.CMAT_PERFIL ? window.CMAT_PERFIL.getCodinome(perfil) : 'Aluno';
      var avHtml = window.CMAT_PERFIL ? window.CMAT_PERFIL.svgAvatar(perfil.skin, perfil.cor, 36) : '';
      var desbHtml = (resPerfil.desbloqueios && resPerfil.desbloqueios.length)
        ? '<div class="exemplo-box" style="margin:0; text-align:left;"><strong>Nova skin desbloqueada:</strong> ' + resPerfil.desbloqueios.join(', ') + '! Confira no seu perfil no topo.</div>'
        : '';
      var lembChaveHtml = (window.CMAT_PERFIL && !state.modoRevisaoErros && perfil && perfil.chave &&
        state.rodada.length >= 8 && state.acertos >= state.rodada.length &&
        typeof window.CMAT_PERFIL.chaveFoiConfirmada === 'function' && !window.CMAT_PERFIL.chaveFoiConfirmada())
        ? '<div id="cmat-lemb-chave-box" class="exemplo-box" style="margin:0; text-align:left; border-color:#0d9488; background:#f0fdfa; color:#115e59;">' +
            '<strong>🔑 Parabéns pelo seu 8/8! Guarde sua chave única:</strong> <code style="font-weight:800; letter-spacing:0.05em;">' + perfil.chave + '</code>' +
            '<div style="font-size:0.76rem; margin-top:0.2rem;">Salve no e-mail ou notas para nunca perder suas estrelas se trocar de aparelho ou limpar o navegador.</div>' +
            '<div style="display:flex; gap:0.45rem; flex-wrap:wrap; margin-top:0.45rem;">' +
              '<button id="cmat-lemb-copiar" type="button" class="btn btn-blue btn-sm">Copiar chave</button>' +
              '<button id="cmat-lemb-ok" type="button" class="btn btn-outline btn-sm">Já salvei</button>' +
            '</div>' +
          '</div>'
        : '';
      var qtdErros = (!state.modoRevisaoErros && Array.isArray(state.erros)) ? state.erros.length : 0;
      var btnErrosHtml = qtdErros > 0
        ? '<button id="cmat-des-refazer-erros" type="button" class="btn btn-outline btn-sm">Refazer só as que errei (' + qtdErros + ')</button>'
        : '';

      var totalCaderno = lerCadernoErros().length;
      var btnCadernoHtml = totalCaderno > 0
        ? '<button id="cmat-des-caderno" type="button" class="btn btn-outline btn-sm">📓 Caderno de Erros (' + totalCaderno + ')</button>'
        : '';

      container.innerHTML =
        '<div class="desafio-wrap">' +
          '<div class="desafio-resumo">' +
            '<div style="display:flex; align-items:center; justify-content:center; gap:0.55rem;">' +
              '<span class="btn-perfil-avatar" style="width:38px; height:38px;">' + avHtml + '</span>' +
              '<strong style="font-size:0.96rem;">' + codinome + '</strong>' +
            '</div>' +
            '<div class="desafio-estrelas-row">' + estHtml + '</div>' +
            (resPerfil.estrelas >= 1 ? '<div id="cmat-des-celebracao" style="width:100%; max-width:340px; height:156px; margin:0.2rem auto;"></div>' : '') +
            '<div style="font-size:1.18rem; font-weight:900; color:var(--blue);">' + state.acertos + ' / ' + state.rodada.length + ' acertos • ' + state.pontos + ' pontos</div>' +
            desbHtml +
            lembChaveHtml +
            notaRodada +
            '<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.55rem; margin-top:0.25rem;">' +
              '<button id="cmat-des-nova" type="button" class="btn btn-blue btn-sm">Nova Rodada!</button>' +
              btnErrosHtml +
              btnCadernoHtml +
              '<button id="cmat-des-perfil" type="button" class="btn btn-outline btn-sm">Personalizar Perfil</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      atualizarTop5();

      if (resPerfil.estrelas >= 1 && window.CMAT_CELEBRACOES && typeof window.CMAT_CELEBRACOES.celebrarEmContainer === 'function') {
        var boxCel = document.getElementById('cmat-des-celebracao');
        var temaCel = (cfg.tema === 'escuro') ? 'escuro' : 'claro';
        if (resPerfil.estrelas === 3) {
          var animsEpicas = ['aura', 'confetes', 'moonwalk'];
          var animEsc = animsEpicas[Math.floor(Math.random() * animsEpicas.length)];
          if (boxCel) state.animFim = window.CMAT_CELEBRACOES.celebrarEmContainer(boxCel, { quem: 'trio', anim: animEsc, tema: temaCel });
          if (typeof window.CMAT_CELEBRACOES.dispararFaixaTela === 'function') {
            window.CMAT_CELEBRACOES.dispararFaixaTela({
              quem: 'pedro',
              anim: 'confetes',
              banner: '🏆 Gabarito perfeito! 3 estrelas!'
            });
          }
        } else if (resPerfil.estrelas === 2) {
          if (boxCel) state.animFim = window.CMAT_CELEBRACOES.celebrarEmContainer(boxCel, { quem: 'aluno', anim: 'confetes', tema: temaCel });
        } else {
          if (boxCel) state.animFim = window.CMAT_CELEBRACOES.celebrarEmContainer(boxCel, { quem: 'aluno', anim: 'pulo', tema: temaCel });
        }
      }

      var btnNova = document.getElementById('cmat-des-nova');
      var btnErros = document.getElementById('cmat-des-refazer-erros');
      var btnCaderno = document.getElementById('cmat-des-caderno');
      var btnPerf = document.getElementById('cmat-des-perfil');
      var btnVincularFim = document.getElementById('btn-vincular-chave-fim');
      if (btnVincularFim) {
        btnVincularFim.addEventListener('click', function () {
          if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.abrirModalPerfil === 'function') {
            window.CMAT_PERFIL.abrirModalPerfil('chave');
          }
        });
      }
      if (btnCaderno) {
        btnCaderno.addEventListener('click', abrirModalCadernoErros);
      }
      var btnLCopiar = document.getElementById('cmat-lemb-copiar');
      var btnLOk = document.getElementById('cmat-lemb-ok');
      var boxLemb = document.getElementById('cmat-lemb-chave-box');
      if (btnLCopiar && perfil && perfil.chave) {
        btnLCopiar.addEventListener('click', function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(perfil.chave).catch(function () {});
          }
          if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.marcarChaveConfirmada === 'function') {
            window.CMAT_PERFIL.marcarChaveConfirmada();
          }
          if (boxLemb) boxLemb.innerHTML = '<strong>✓ Chave copiada:</strong> <code>' + perfil.chave + '</code>. Guarde em local seguro!';
        });
      }
      if (btnLOk) {
        btnLOk.addEventListener('click', function () {
          if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.marcarChaveConfirmada === 'function') {
            window.CMAT_PERFIL.marcarChaveConfirmada();
          }
          if (boxLemb) boxLemb.style.display = 'none';
        });
      }
      if (btnErros) {
        btnErros.addEventListener('click', function () {
          pararAnimFim();
          var listaErros = state.erros.map(function (entry) {
            var ordem = embaralhar([0, 1, 2, 3]);
            return {
              nivel: entry.nivel,
              enunciado: entry.enunciado,
              opcoes: ordem.map(function (idx) { return entry.opcoes[idx]; }),
              correta: ordem.indexOf(entry.correta),
              explicacao: entry.explicacao,
              visual: entry.visual || null
            };
          });
          state.rodada = listaErros;
          state.indice = 0;
          state.pontos = 0;
          state.acertos = 0;
          state.combo = 0;
          state.modoRevisaoErros = true;
          renderQuestao();
        });
      }
      if (btnNova) {
        btnNova.addEventListener('click', function () {
          pararAnimFim();
          var stProx = lerStatusTreino();
          state.rodada = montarRodada(idAtiv, cfg.banco);
          state.indice = 0;
          state.pontos = 0;
          state.acertos = 0;
          state.combo = 0;
          state.erros = [];
          state.porNivel = { n1: [0, 0], n2: [0, 0], n3: [0, 0] };
          state.modoRevisaoErros = false;
          state.treino = !!stProx.bloqueado;
          state.minutosTreino = stProx.minutosRestantes || 0;
          renderQuestao();
        });
      }
      if (btnPerf && window.CMAT_PERFIL) {
        btnPerf.addEventListener('click', window.CMAT_PERFIL.abrirModalPerfil);
      }
    }

    atualizarTop5();
    renderQuestao();

    return {
      reiniciar: function () {
        pararAnimFim();
        var stProx = lerStatusTreino();
        state.rodada = montarRodada(idAtiv, cfg.banco);
        state.indice = 0;
        state.pontos = 0;
        state.acertos = 0;
        state.combo = 0;
        state.erros = [];
        state.modoRevisaoErros = false;
        state.treino = !!stProx.bloqueado;
        state.minutosTreino = stProx.minutosRestantes || 0;
        renderQuestao();
      }
    };
  }

  window.CMAT_DESAFIO = {
    montarRodada: montarRodada,
    montar: montar,
    obterCadernoErros: lerCadernoErros,
    removerErro: removerErroPersistente,
    limparCadernoErros: limparCadernoErros,
    abrirModalCadernoErros: abrirModalCadernoErros
  };
})();
