/* =========================================================================
   CMAT — Painel de Resultados do Professor (Modal Grande + Top 3 Erros)
   Compatível com uso offline (file:// via window.CMAT_RESULTADOS_DEMO) e
   com endpoint ao vivo do Google Apps Script (data-endpoint).
   ========================================================================= */
(function () {
  'use strict';

  var SENHA_CODIFICADA = 'Y21hdA==';
  var estado = {
    autenticado: false,
    senhaUsada: '',
    btnAtivo: null,
    atividadeAtiva: '',
    endpointAtivo: '',
    dados: null,
    carregando: false,
    avisoAcao: '',
    turmaSelecionada: 'Todas',
    revelarGabarito: false,
    mostrarParticipantes: false,
    ordenacao: 'ordem',
    questaoSelecionada: null,
    cortesDemo: {}
  };

  function escHtml(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatarDecimalBR(num) {
    return Number(num || 0).toFixed(1).replace('.', ',');
  }

  function rotuloQuestao(q) {
    return (q && q.referencia) ? q.referencia : (q ? q.id : '');
  }

  function validarSenha(texto) {
    var limpa = String(texto || '').trim().toLowerCase();
    try {
      return limpa === window.atob(SENHA_CODIFICADA);
    } catch (e) {
      return limpa === 'cmat';
    }
  }

  function garantirModaisNoDOM() {
    if (!document.getElementById('res-senha-fundo')) {
      var senhaEl = document.createElement('div');
      senhaEl.id = 'res-senha-fundo';
      senhaEl.className = 'modal-fundo';
      senhaEl.innerHTML =
        '<div class="modal-caixa escuro" role="dialog" aria-modal="true" aria-labelledby="res-senha-titulo">' +
          '<span class="kicker" style="color:#fbbf24;">Acesso Restrito • Professor</span>' +
          '<h3 id="res-senha-titulo" class="card-title" style="font-size:1.15rem; margin-top:0.2rem;">Painel de Resultados da Turma</h3>' +
          '<form id="res-senha-form" autocomplete="off" style="margin-top:0.75rem;">' +
            '<label for="res-senha-input" style="font-size:0.78rem; font-weight:700; color:#cbd5e1;">Senha de acesso</label>' +
            '<input id="res-senha-input" type="password" class="input-senha" placeholder="Digite a senha..." autocomplete="off" />' +
            '<div id="res-senha-erro" class="msg-erro">Senha incorreta. Tente novamente.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:0.55rem; margin-top:1rem;">' +
              '<button id="res-senha-cancelar" type="button" class="btn btn-outline" style="color:#e2e8f0; border-color:#475569; background:transparent;">Cancelar</button>' +
              '<button type="submit" class="btn btn-amber">Desbloquear Painel</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(senhaEl);
    }

    if (!document.getElementById('res-modal-fundo')) {
      var painelEl = document.createElement('div');
      painelEl.id = 'res-modal-fundo';
      painelEl.className = 'modal-fundo res-modal-fundo';
      painelEl.innerHTML =
        '<div id="res-modal-caixa" class="res-modal-grande" role="dialog" aria-modal="true" aria-labelledby="res-modal-titulo">' +
        '</div>';
      document.body.appendChild(painelEl);
    }
  }

  function abrirModalSenha() {
    garantirModaisNoDOM();
    var fundo = document.getElementById('res-senha-fundo');
    var input = document.getElementById('res-senha-input');
    var erro = document.getElementById('res-senha-erro');
    if (erro) erro.style.display = 'none';
    if (input) {
      input.value = '';
    }
    fundo.classList.add('aberto');
    window.setTimeout(function () {
      if (input) input.focus();
    }, 30);
  }

  function fecharModalSenha() {
    var fundo = document.getElementById('res-senha-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function fecharModalResultados() {
    var fundo = document.getElementById('res-modal-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function ehPagina8Ano(atividade) {
    if (String(atividade || '').indexOf('8ef-') === 0) return true;
    var serie = document.body ? String(document.body.getAttribute('data-serie') || '') : '';
    return serie === '8ano';
  }

  function obterEndpointAtividade(btn, atividade) {
    if (String(atividade || '').indexOf('exemplo-') === 0) {
      return '';
    }
    var endpointMap = window.CMAT_RESULTADOS_ENDPOINTS || {};
    var eh8 = ehPagina8Ano(atividade);
    var central = eh8
      ? String(window.CMAT_RESULTADOS_ENDPOINT_8ANO || '').trim()
      : String(window.CMAT_RESULTADOS_ENDPOINT_CENTRAL || '').trim();
    return (btn.getAttribute('data-endpoint') || endpointMap[atividade] || central || '').trim();
  }

  function renderizarCarregando(tituloPagina, mensagem) {
    var caixa = document.getElementById('res-modal-caixa');
    if (!caixa) return;
    caixa.innerHTML =
      '<header class="res-topo">' +
        '<div class="res-topo-esq">' +
          '<div class="res-topo-badges">' +
            '<span class="res-kicker">Painel do Professor • Resultados da Tarefa</span>' +
            '<span class="res-badge-modo live">Conectando...</span>' +
          '</div>' +
          '<h3 id="res-modal-titulo" class="res-titulo">' + escHtml(tituloPagina || 'Resultados da Atividade') + '</h3>' +
          '<p class="res-fonte">Sincronizando respostas e Diário de Tarefas...</p>' +
        '</div>' +
        '<button id="res-fechar-x" type="button" class="res-btn-fechar-x" aria-label="Fechar painel de resultados">✕</button>' +
      '</header>' +
      '<div class="res-corpo">' +
        '<section class="res-painel" style="text-align:center; padding:2.2rem 1.2rem;">' +
          '<p style="margin:0; font-size:0.95rem; font-weight:700; color:var(--text-main);">⏳ ' + escHtml(mensagem || 'Consultando Google Forms e atualizando o Diário de Tarefas...') + '</p>' +
          '<p style="margin:0.45rem 0 0; font-size:0.82rem; color:var(--text-sec);">Aguarde alguns instantes.</p>' +
        '</section>' +
      '</div>';
  }

  function renderizarErroConexao(atividade, tituloPagina, mensagemErro) {
    var caixa = document.getElementById('res-modal-caixa');
    if (!caixa) return;
    caixa.innerHTML =
      '<header class="res-topo">' +
        '<div class="res-topo-esq">' +
          '<div class="res-topo-badges">' +
            '<span class="res-kicker">Painel do Professor • Resultados da Tarefa</span>' +
            '<span class="res-badge-modo simulado">Erro de Conexão</span>' +
          '</div>' +
          '<h3 id="res-modal-titulo" class="res-titulo">' + escHtml(tituloPagina || 'Resultados da Atividade') + '</h3>' +
          '<p class="res-fonte">Código da atividade: <code>' + escHtml(atividade) + '</code></p>' +
        '</div>' +
        '<button id="res-fechar-x" type="button" class="res-btn-fechar-x" aria-label="Fechar painel de resultados">✕</button>' +
      '</header>' +
      '<div class="res-corpo">' +
        '<section class="res-painel">' +
          '<h4 class="res-painel-titulo">Não foi possível consultar o Diário de Tarefas</h4>' +
          '<p class="res-painel-sub" style="margin-top:0.35rem;">' + escHtml(mensagemErro || 'Verifique a conexão com a internet e se a URL do App da Web está publicada corretamente.') + '</p>' +
          '<div style="margin-top:0.9rem; display:flex; gap:0.5rem;">' +
            '<button id="res-btn-atualizar" type="button" class="res-toggle-btn ativo">🔄 Tentar novamente</button>' +
          '</div>' +
        '</section>' +
      '</div>' +
      '<footer class="res-rodape">' +
        '<span class="res-assinatura">CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong></span>' +
        '<button id="res-btn-fechar-rodape" type="button" class="btn btn-outline">Fechar Painel</button>' +
      '</footer>';
  }

  function chamarEndpointAtividade(endpoint, atividade, acao, turma, callback) {
    var sep = endpoint.indexOf('?') === -1 ? '?' : '&';
    var url = endpoint + sep +
      'acao=' + encodeURIComponent(acao || 'consultar') +
      '&atividade=' + encodeURIComponent(atividade) +
      '&senha=' + encodeURIComponent(estado.senhaUsada || '');
    if (turma && turma !== 'Todas') {
      url += '&turma=' + encodeURIComponent(turma);
    }

    window.fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (json) {
        if (json && json.ok && Array.isArray(json.questoes) && Array.isArray(json.entregas)) {
          callback(null, json);
        } else {
          callback(new Error((json && json.erro) ? json.erro : 'Resposta inválida do Apps Script.'), null);
        }
      })
      .catch(function (err) {
        callback(err || new Error('Falha de rede ao consultar o endpoint.'), null);
      });
  }

  function carregarDadosAtividade(btn, callback) {
    var atividade = btn.getAttribute('data-atividade') || '';
    var endpoint = obterEndpointAtividade(btn, atividade);
    var demoMap = window.CMAT_RESULTADOS_DEMO || {};
    var dadosLocais = demoMap[atividade] || null;

    estado.atividadeAtiva = atividade;
    estado.endpointAtivo = endpoint;

    if (endpoint) {
      chamarEndpointAtividade(endpoint, atividade, 'consultar', '', function (err, json) {
        if (!err && json) {
          callback(null, json);
        } else if (dadosLocais) {
          callback(null, dadosLocais);
        } else {
          callback(err || new Error('Falha ao conectar.'), null);
        }
      });
      return;
    }

    callback(null, dadosLocais);
  }

  function calcularEstatisticas(dados, turmaSelecionada) {
    var todasEntregas = Array.isArray(dados.entregas) ? dados.entregas : [];
    var questoes = Array.isArray(dados.questoes) ? dados.questoes : [];

    var contagemPorTurma = {};
    var ordemTurmas = [];
    todasEntregas.forEach(function (ent) {
      var t = ent.turma || 'Sem turma';
      if (!Object.prototype.hasOwnProperty.call(contagemPorTurma, t)) {
        contagemPorTurma[t] = 0;
        ordemTurmas.push(t);
      }
      contagemPorTurma[t] += 1;
    });
    ordemTurmas.sort();

    var entregasFiltradasTodas = turmaSelecionada === 'Todas'
      ? todasEntregas
      : todasEntregas.filter(function (ent) {
          return (ent.turma || 'Sem turma') === turmaSelecionada;
        });

    var entregasNoPrazo = entregasFiltradasTodas.filter(function (ent) {
      return !ent.posCorrecao;
    });
    var totalPosCorrecao = entregasFiltradasTodas.length - entregasNoPrazo.length;
    var entregasFiltradas = entregasNoPrazo;

    var totalParticipantes = entregasFiltradas.length;

    var statsQuestoes = questoes.map(function (q, idx) {
      var opcoes = Array.isArray(q.opcoes) ? q.opcoes.slice() : [];
      var mapaOpcoes = {};
      opcoes.forEach(function (op) {
        mapaOpcoes[op] = 0;
      });

      var acertos = 0;
      var erros = 0;
      var respondidas = 0;

      entregasFiltradas.forEach(function (ent) {
        var resp = ent.respostas ? ent.respostas[q.id] : '';
        if (!resp) return;
        respondidas += 1;
        if (!Object.prototype.hasOwnProperty.call(mapaOpcoes, resp)) {
          mapaOpcoes[resp] = 0;
          opcoes.push(resp);
        }
        mapaOpcoes[resp] += 1;
        if (resp === q.gabarito) {
          acertos += 1;
        } else {
          erros += 1;
        }
      });

      var base = respondidas || 0;
      var pctAcerto = base ? Math.round((acertos / base) * 100) : 0;
      var pctErro = base ? (100 - pctAcerto) : 0;

      var distratorComum = null;
      opcoes.forEach(function (op) {
        if (op === q.gabarito) return;
        var qtd = mapaOpcoes[op] || 0;
        if (qtd > 0 && (!distratorComum || qtd > distratorComum.qtd)) {
          distratorComum = {
            opcao: op,
            qtd: qtd,
            pct: base ? Math.round((qtd / base) * 100) : 0
          };
        }
      });

      var listaOpcoes = opcoes.map(function (op) {
        var qtd = mapaOpcoes[op] || 0;
        return {
          texto: op,
          qtd: qtd,
          pct: base ? Math.round((qtd / base) * 100) : 0,
          correta: op === q.gabarito
        };
      });

      return {
        ordem: idx,
        id: q.id,
        referencia: q.referencia || '',
        tema: q.tema,
        gabarito: q.gabarito,
        acertos: acertos,
        erros: erros,
        respondidas: base,
        pctAcerto: pctAcerto,
        pctErro: pctErro,
        distratorComum: distratorComum,
        opcoes: listaOpcoes
      };
    });

    var somaAcertosAlunos = 0;
    var entregasComNota = entregasFiltradasTodas.map(function (ent) {
      var acertosAluno = 0;
      questoes.forEach(function (q) {
        if (ent.respostas && ent.respostas[q.id] === q.gabarito) {
          acertosAluno += 1;
        }
      });
      if (!ent.posCorrecao) {
        somaAcertosAlunos += acertosAluno;
      }
      var totalQ = questoes.length || 1;
      return {
        carimbo: ent.carimbo || '—',
        turma: ent.turma || '—',
        aluno: ent.aluno || 'Aluno',
        email: ent.email || '',
        totalEnvios: Number(ent.totalEnvios || 1),
        posCorrecao: Boolean(ent.posCorrecao),
        acertos: acertosAluno,
        total: questoes.length,
        pct: Math.round((acertosAluno / totalQ) * 100)
      };
    });

    var totalQuestoes = questoes.length || 1;
    var mediaQuestoes = totalParticipantes ? (somaAcertosAlunos / totalParticipantes) : 0;
    var mediaAcertoPct = totalParticipantes ? Math.round((mediaQuestoes / totalQuestoes) * 100) : 0;

    var porErroDesc = statsQuestoes.slice().sort(function (a, b) {
      if (b.pctErro !== a.pctErro) return b.pctErro - a.pctErro;
      return a.ordem - b.ordem;
    });

    var porAcertoDesc = statsQuestoes.slice().sort(function (a, b) {
      if (b.pctAcerto !== a.pctAcerto) return b.pctAcerto - a.pctAcerto;
      return a.ordem - b.ordem;
    });

    return {
      totalGeral: todasEntregas.length,
      totalParticipantes: totalParticipantes,
      totalPosCorrecao: totalPosCorrecao,
      totalQuestoes: questoes.length,
      ordemTurmas: ordemTurmas,
      contagemPorTurma: contagemPorTurma,
      mediaQuestoes: mediaQuestoes,
      mediaAcertoPct: mediaAcertoPct,
      maiorAcerto: porAcertoDesc[0] || null,
      maiorDificuldade: porErroDesc[0] || null,
      top3: porErroDesc.slice(0, 3),
      statsQuestoes: statsQuestoes,
      porErroDesc: porErroDesc,
      entregasComNota: entregasComNota
    };
  }

  function renderizarModalResultados() {
    var dados = estado.dados;
    var caixa = document.getElementById('res-modal-caixa');
    if (!dados || !caixa) return;

    var calc = calcularEstatisticas(dados, estado.turmaSelecionada);
    // Contexto 2 (Mascote Lobo): celebração coletiva quando a turma atinge desempenho de destaque
    estado.loboCelebrado = estado.loboCelebrado || {};
    var chaveCelLobo = String(estado.atividadeAtiva || '') + '|' + String(estado.turmaSelecionada || 'Todas');
    if (calc.totalParticipantes >= 5 && calc.mediaAcertoPct >= 75 && !estado.loboCelebrado[chaveCelLobo]) {
      estado.loboCelebrado[chaveCelLobo] = true;
      if (window.CMAT_CELEBRACOES && typeof window.CMAT_CELEBRACOES.dispararFaixaTela === 'function') {
        var nomeTurmaCel = estado.turmaSelecionada === 'Todas' ? 'Turma em destaque' : (estado.turmaSelecionada + ' em destaque');
        setTimeout(function () {
          window.CMAT_CELEBRACOES.dispararFaixaTela({
            quem: 'lobo',
            anim: 'confetes',
            cor: '#0d9488',
            duracao: 3.6,
            permitirNoProjetor: true,
            banner: '🐺 ' + nomeTurmaCel + '! Média de ' + calc.mediaAcertoPct + '% de acertos!'
          });
        }, 450);
      }
    }
    var listaGrafico = estado.ordenacao === 'erro' ? calc.porErroDesc : calc.statsQuestoes;

    if (!estado.questaoSelecionada || !calc.statsQuestoes.some(function (q) { return q.id === estado.questaoSelecionada; })) {
      estado.questaoSelecionada = calc.top3[0] ? calc.top3[0].id : (calc.statsQuestoes[0] ? calc.statsQuestoes[0].id : null);
    }

    var qSelecionada = calc.statsQuestoes.filter(function (q) {
      return q.id === estado.questaoSelecionada;
    })[0] || calc.statsQuestoes[0];

    var resumoTurmas = calc.ordemTurmas.map(function (t) {
      return t + ': ' + calc.contagemPorTurma[t];
    }).join(' • ');

    var badgeModo = dados.simulado
      ? '<span class="res-badge-modo simulado">Modo Simulação • Planilha Fictícia</span>'
      : '<span class="res-badge-modo live">Dados ao Vivo • Google Forms</span>';

    var infoDiario = dados.diario || null;
    var cortesAtuais = dados.simulado
      ? (estado.cortesDemo[estado.atividadeAtiva] || {})
      : ((infoDiario && infoDiario.cortes) ? infoDiario.cortes : {});

    var badgeDiario = '';
    if (!dados.simulado && infoDiario && infoDiario.sincronizado) {
      badgeDiario = '<span class="res-badge-modo diario">✓ Diário atualizado' +
        (infoDiario.sincronizadoEm ? (' • ' + escHtml(infoDiario.sincronizadoEm)) : '') +
        '</span>';
    } else if (dados.simulado) {
      badgeDiario = '<span class="res-badge-modo diario">✓ Diário de Tarefas (Simulação)</span>';
    }

    var linkPlanilhaHtml = (!dados.simulado && infoDiario && infoDiario.planilhaUrl)
      ? ' <a href="' + escHtml(infoDiario.planilhaUrl) + '" target="_blank" rel="noopener noreferrer" class="res-link-diario">📊 Abrir Diário</a>'
      : '';

    var htmlPills = '<button type="button" class="res-pill ' + (estado.turmaSelecionada === 'Todas' ? 'ativo' : '') + '" data-res-turma="Todas">Todas (' + calc.totalGeral + ')</button>';
    calc.ordemTurmas.forEach(function (turma) {
      var ativo = estado.turmaSelecionada === turma ? ' ativo' : '';
      var estaTravada = Boolean(cortesAtuais[turma] && cortesAtuais[turma].travada);
      var iconeTrava = estaTravada ? '🔒 ' : '';
      htmlPills += '<button type="button" class="res-pill' + ativo + (estaTravada ? ' travada' : '') + '" data-res-turma="' + escHtml(turma) + '">' + iconeTrava + escHtml(turma) + ' (' + calc.contagemPorTurma[turma] + ')</button>';
    });

    var corteTurmaSel = estado.turmaSelecionada !== 'Todas' ? cortesAtuais[estado.turmaSelecionada] : null;
    var turmaSelTravada = Boolean(corteTurmaSel && corteTurmaSel.travada);
    var btnTravarHtml = '';
    if (estado.turmaSelecionada === 'Todas') {
      btnTravarHtml = '<button id="res-btn-travar" type="button" class="res-toggle-btn res-btn-trava" title="Selecione uma turma específica para consolidar e travar envios pós-correção">📌 Travar Turma</button>';
    } else if (turmaSelTravada) {
      btnTravarHtml = '<button id="res-btn-travar" type="button" class="res-toggle-btn res-btn-trava travada" title="Turma travada após correção. Clique para destravar.">🔒 ' + escHtml(estado.turmaSelecionada) + ' travada' + (corteTurmaSel.corteEm ? (' (' + escHtml(corteTurmaSel.corteEm.slice(-5)) + ')') : '') + '</button>';
    } else {
      btnTravarHtml = '<button id="res-btn-travar" type="button" class="res-toggle-btn res-btn-trava" title="Consolida as notas desta turma e marca envios futuros como pós-correção">📌 Travar ' + escHtml(estado.turmaSelecionada) + '</button>';
    }

    var btnAtualizarHtml = estado.endpointAtivo
      ? '<button id="res-btn-atualizar" type="button" class="res-toggle-btn" title="Buscar novas respostas e sincronizar o Diário">🔄 Atualizar</button>'
      : '';

    var htmlTop3 = calc.top3.map(function (q, i) {
      var ativa = qSelecionada && q.id === qSelecionada.id ? ' ativa' : '';
      var refQ = rotuloQuestao(q);
      var tagForm = q.referencia && q.referencia !== q.id ? ' <span class="res-q-form-tag">Form ' + escHtml(q.id) + '</span>' : '';
      var distratorTexto = q.distratorComum
        ? 'Erro mais comum: <strong>' + escHtml(q.distratorComum.opcao) + '</strong> (' + q.distratorComum.pct + '%)'
        : 'Sem erros registrados';
      return (
        '<button type="button" class="res-top3-card' + ativa + '" data-res-qid="' + escHtml(q.id) + '">' +
          '<div class="res-top3-head">' +
            '<span class="res-top3-rank">#' + (i + 1) + ' PRIORIDADE</span>' +
            '<span class="res-top3-erro">' + q.pctErro + '% erro</span>' +
          '</div>' +
          '<div class="res-top3-titulo">' + escHtml(refQ) + tagForm + '</div>' +
          '<div class="res-top3-meta">' +
            '<span class="res-ok-tag">' + q.pctAcerto + '% acerto</span>' +
            '<span>' + escHtml(q.tema) + '</span>' +
          '</div>' +
          '<div class="res-top3-distrator">' + distratorTexto + '</div>' +
        '</button>'
      );
    }).join('');

    var htmlBarras = listaGrafico.map(function (q) {
      var ativa = qSelecionada && q.id === qSelecionada.id ? ' ativa' : '';
      var refQ = rotuloQuestao(q);
      var tagForm = q.referencia && q.referencia !== q.id ? '<span class="res-q-form-tag">Form ' + escHtml(q.id) + '</span>' : '';
      return (
        '<button type="button" class="res-q-row' + ativa + '" data-res-qid="' + escHtml(q.id) + '">' +
          '<div class="res-q-topo">' +
            '<span class="res-q-id">' + escHtml(refQ) + '</span>' +
            tagForm +
            '<span class="res-q-tema">' + escHtml(q.tema) + '</span>' +
            '<span class="res-q-nums"><strong class="txt-verde">' + q.pctAcerto + '%</strong> acerto • <strong class="txt-vermelho">' + q.pctErro + '%</strong> erro</span>' +
          '</div>' +
          '<div class="res-barra-trilha" aria-hidden="true">' +
            '<div class="res-barra-acerto" style="width:' + q.pctAcerto + '%;"></div>' +
            '<div class="res-barra-erro" style="width:' + q.pctErro + '%;"></div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var htmlRaioX = '';
    if (qSelecionada) {
      var opcoesHtml = qSelecionada.opcoes.map(function (op) {
        var classeBarra = 'neutra';
        var classeLinha = '';
        var selo = '';
        if (estado.revelarGabarito) {
          if (op.correta) {
            classeBarra = 'correta';
            classeLinha = ' correta';
            selo = '<span class="res-op-selo">✓ Gabarito</span>';
          } else {
            classeBarra = op.qtd > 0 ? 'errada' : 'neutra';
          }
        }
        return (
          '<div class="res-op-item' + classeLinha + '">' +
            '<div class="res-op-head">' +
              '<span class="res-op-texto">' + escHtml(op.texto) + ' ' + selo + '</span>' +
              '<span class="res-op-num">' + op.pct + '% <small>(' + op.qtd + ')</small></span>' +
            '</div>' +
            '<div class="res-op-trilha">' +
              '<div class="res-op-barra ' + classeBarra + '" style="width:' + op.pct + '%;"></div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      var avisoGabarito = estado.revelarGabarito
        ? '<div class="res-raiox-aviso revelado">Gabarito oficial destacado em verde: <strong>' + escHtml(qSelecionada.gabarito) + '</strong></div>'
        : '<div class="res-raiox-aviso">Gabarito oculto para projeção em sala — clique em <strong>Revelar Gabarito</strong> acima quando quiser exibir a correta.</div>';

      var refSel = rotuloQuestao(qSelecionada);
      var infoFormSel = qSelecionada.referencia && qSelecionada.referencia !== qSelecionada.id
        ? ('Form ' + qSelecionada.id + ' • ')
        : '';

      htmlRaioX =
        '<div class="res-raiox-cabecalho">' +
          '<span class="res-q-badge">' + escHtml(refSel) + '</span>' +
          '<div>' +
            '<div class="res-raiox-tema">' + escHtml(qSelecionada.tema) + '</div>' +
            '<div class="res-raiox-resumo">' + escHtml(infoFormSel) + qSelecionada.acertos + ' acertos • ' + qSelecionada.erros + ' erros (de ' + qSelecionada.respondidas + ' entregas)</div>' +
          '</div>' +
        '</div>' +
        '<div class="res-opcoes-lista">' + opcoesHtml + '</div>' +
        avisoGabarito;
    }

    var htmlParticipantes = '';
    if (estado.mostrarParticipantes) {
      var linhasAlunos = calc.entregasComNota.slice().sort(function (a, b) {
        if (a.turma !== b.turma) return a.turma.localeCompare(b.turma);
        return a.aluno.localeCompare(b.aluno);
      }).map(function (al) {
        var corPct = al.pct >= 75 ? 'txt-verde' : (al.pct < 50 ? 'txt-vermelho' : '');
        var badgeStatus = al.posCorrecao
          ? '<span class="res-status-tag pos">Pós-correção</span>'
          : '<span class="res-status-tag ok">No prazo</span>';
        var extraEnvios = al.totalEnvios > 1
          ? '<div class="res-sub-envio">' + al.totalEnvios + ' envios • 1º considerado</div>'
          : '';
        return (
          '<tr' + (al.posCorrecao ? ' class="res-row-pos"' : '') + '>' +
            '<td><strong>' + escHtml(al.aluno) + '</strong>' + (al.email ? '<div class="res-sub-envio">' + escHtml(al.email) + '</div>' : '') + '</td>' +
            '<td>' + escHtml(al.turma) + '</td>' +
            '<td>' + escHtml(al.carimbo) + extraEnvios + '</td>' +
            '<td>' + badgeStatus + '</td>' +
            '<td>' + al.acertos + ' / ' + al.total + '</td>' +
            '<td class="' + corPct + '"><strong>' + al.pct + '%</strong></td>' +
          '</tr>'
        );
      }).join('');

      htmlParticipantes =
        '<section class="res-painel res-alunos-sec">' +
          '<div class="res-painel-topo">' +
            '<div>' +
              '<h4 class="res-painel-titulo">Lista Individual de Participantes (' + calc.entregasComNota.length + ')</h4>' +
              '<p class="res-painel-sub">Oculta por padrão para preservar a privacidade durante a projeção em sala. Considera sempre o 1º envio do estudante.</p>' +
            '</div>' +
          '</div>' +
          '<div class="res-tabela-wrap">' +
            '<table class="res-tabela">' +
              '<thead><tr><th>Estudante</th><th>Turma</th><th>1º Envio</th><th>Status</th><th>Acertos</th><th>Aproveitamento</th></tr></thead>' +
              '<tbody>' + linhasAlunos + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>';
    }

    var maiorAcertoTxt = calc.maiorAcerto ? (rotuloQuestao(calc.maiorAcerto) + ' — ' + calc.maiorAcerto.pctAcerto + '%') : '—';
    var maiorAcertoSub = calc.maiorAcerto ? calc.maiorAcerto.tema : '';
    var maiorDifTxt = calc.maiorDificuldade ? (rotuloQuestao(calc.maiorDificuldade) + ' — ' + calc.maiorDificuldade.pctErro + '% erro') : '—';
    var maiorDifSub = calc.maiorDificuldade ? calc.maiorDificuldade.tema : '';

    var avisoTopoHtml = estado.avisoAcao
      ? '<div class="res-aviso-acao">' + escHtml(estado.avisoAcao) + '</div>'
      : '';

    var notaPosCorrecaoHtml = calc.totalPosCorrecao > 0
      ? ' • ' + calc.totalPosCorrecao + ' pós-correção'
      : '';

    caixa.innerHTML =
      '<header class="res-topo">' +
        '<div class="res-topo-esq">' +
          '<div class="res-topo-badges">' +
            '<span class="res-kicker">Painel do Professor • Resultados da Tarefa</span>' +
            badgeModo +
            badgeDiario +
          '</div>' +
          '<h3 id="res-modal-titulo" class="res-titulo">' + escHtml(dados.titulo || 'Resultados da Atividade') + '</h3>' +
          '<p class="res-fonte">' + escHtml(dados.fonte || '') + linkPlanilhaHtml + '</p>' +
        '</div>' +
        '<button id="res-fechar-x" type="button" class="res-btn-fechar-x" aria-label="Fechar painel de resultados">✕</button>' +
      '</header>' +

      '<div class="res-controles">' +
        '<div class="res-turmas-grupo" role="group" aria-label="Filtrar por turma">' +
          '<span class="res-ctrl-label">Turma:</span>' +
          htmlPills +
        '</div>' +
        '<div class="res-acoes-grupo">' +
          btnAtualizarHtml +
          btnTravarHtml +
          '<button id="res-btn-gabarito" type="button" class="res-toggle-btn' + (estado.revelarGabarito ? ' ativo' : '') + '">' +
            (estado.revelarGabarito ? '🙈 Ocultar Gabarito' : '👁 Revelar Gabarito') +
          '</button>' +
          '<button id="res-btn-participantes" type="button" class="res-toggle-btn' + (estado.mostrarParticipantes ? ' ativo' : '') + '">' +
            '👥 Participantes (' + calc.totalParticipantes + ')' +
          '</button>' +
        '</div>' +
      '</div>' +

      avisoTopoHtml +

      '<div class="res-corpo">' +
        '<div class="res-kpis-grid">' +
          '<div class="res-kpi">' +
            '<span class="res-kpi-label">Participantes (No Prazo)</span>' +
            '<strong class="res-kpi-val">' + calc.totalParticipantes + ' <small>entregas</small></strong>' +
            '<span class="res-kpi-sub">' + escHtml((estado.turmaSelecionada === 'Todas' ? (resumoTurmas || 'Turma única') : ('Filtro ativo: ' + estado.turmaSelecionada)) + notaPosCorrecaoHtml) + '</span>' +
          '</div>' +
          '<div class="res-kpi azul">' +
            '<span class="res-kpi-label">Média Geral de Acerto</span>' +
            '<strong class="res-kpi-val">' + calc.mediaAcertoPct + '%</strong>' +
            '<span class="res-kpi-sub">' + formatarDecimalBR(calc.mediaQuestoes) + ' de ' + calc.totalQuestoes + ' questões</span>' +
          '</div>' +
          '<div class="res-kpi verde">' +
            '<span class="res-kpi-label">Maior Acerto</span>' +
            '<strong class="res-kpi-val">' + escHtml(maiorAcertoTxt) + '</strong>' +
            '<span class="res-kpi-sub">' + escHtml(maiorAcertoSub) + '</span>' +
          '</div>' +
          '<div class="res-kpi vermelho">' +
            '<span class="res-kpi-label">Maior Dificuldade</span>' +
            '<strong class="res-kpi-val">' + escHtml(maiorDifTxt) + '</strong>' +
            '<span class="res-kpi-sub">' + escHtml(maiorDifSub) + '</span>' +
          '</div>' +
        '</div>' +

        '<section class="res-top3-sec">' +
          '<div class="res-sec-cabecalho">' +
            '<div>' +
              '<h4 class="res-sec-titulo">🔥 Top 3 Questões para Corrigir em Sala</h4>' +
              '<p class="res-sec-sub">Ordenadas pelo maior índice de erro — clique em um card para abrir o Raio-X das alternativas.</p>' +
            '</div>' +
          '</div>' +
          '<div class="res-top3-grid">' + htmlTop3 + '</div>' +
        '</section>' +

        '<div class="res-main-split">' +
          '<section class="res-painel">' +
            '<div class="res-painel-topo">' +
              '<div>' +
                '<h4 class="res-painel-titulo">Desempenho por Exercício (' + calc.totalQuestoes + ' itens)</h4>' +
                '<p class="res-painel-sub">Verde: acertos • Vermelho: erros. Clique para abrir o Raio-X.</p>' +
              '</div>' +
              '<div class="res-ordem-grupo" role="group" aria-label="Ordenar questões">' +
                '<button type="button" class="res-ordem-btn' + (estado.ordenacao === 'ordem' ? ' ativo' : '') + '" data-res-ordem="ordem">Ordem da Tarefa</button>' +
                '<button type="button" class="res-ordem-btn' + (estado.ordenacao === 'erro' ? ' ativo' : '') + '" data-res-ordem="erro">Maior erro</button>' +
              '</div>' +
            '</div>' +
            '<div class="res-barras-lista">' + htmlBarras + '</div>' +
          '</section>' +

          '<section class="res-painel res-raiox-painel">' +
            '<div class="res-painel-topo">' +
              '<div>' +
                '<h4 class="res-painel-titulo">Raio-X da Questão Selecionada</h4>' +
                '<p class="res-painel-sub">Distribuição exata das marcações dos alunos por alternativa.</p>' +
              '</div>' +
            '</div>' +
            htmlRaioX +
          '</section>' +
        '</div>' +

        htmlParticipantes +
      '</div>' +

      '<footer class="res-rodape">' +
        '<span class="res-assinatura">CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong></span>' +
        '<button id="res-btn-fechar-rodape" type="button" class="btn btn-outline">Fechar Painel</button>' +
      '</footer>';
  }

  function obterTituloPagina() {
    var btnTarefa = document.getElementById('btn-registrar-tarefa');
    var cardTarefa = btnTarefa && btnTarefa.closest ? btnTarefa.closest('.card') : null;
    var box = cardTarefa ? cardTarefa.querySelector('.formula-box strong') : null;
    if (box && box.textContent) return box.textContent.trim();
    var h1 = document.querySelector('h1');
    if (h1 && h1.textContent) return h1.textContent.trim();
    return document.title || 'Resultados da Atividade';
  }

  function renderizarModalSemPlanilha(atividade, tituloPagina) {
    var caixa = document.getElementById('res-modal-caixa');
    if (!caixa) return;
    var cod = atividade || 'atividade-nao-informada';
    var eh8 = ehPagina8Ano(cod);
    var nomePlanilha = eh8 ? 'CMAT — Diário de Tarefas 8º Ano' : 'CMAT — Diário de Tarefas 9º Ano';
    var arquivoScript = eh8 ? 'scripts/apps-script-diario-tarefas-8ano.gs' : 'scripts/apps-script-diario-tarefas.gs';
    var qtdModulos = eh8 ? '94' : '93';
    var varEndpoint = eh8 ? 'CMAT_RESULTADOS_ENDPOINT_8ANO' : 'CMAT_RESULTADOS_ENDPOINT_CENTRAL';

    caixa.innerHTML =
      '<header class="res-topo">' +
        '<div class="res-topo-esq">' +
          '<div class="res-topo-badges">' +
            '<span class="res-kicker">Painel do Professor • Resultados da Tarefa</span>' +
            '<span class="res-badge-modo simulado">Aguardando Conexão</span>' +
          '</div>' +
          '<h3 id="res-modal-titulo" class="res-titulo">' + escHtml(tituloPagina) + '</h3>' +
          '<p class="res-fonte">Código da atividade: <code>' + escHtml(cod) + '</code></p>' +
        '</div>' +
        '<button id="res-fechar-x" type="button" class="res-btn-fechar-x" aria-label="Fechar painel de resultados">✕</button>' +
      '</header>' +

      '<div class="res-corpo">' +
        '<section class="res-painel">' +
          '<div class="res-painel-topo">' +
            '<div>' +
              '<h4 class="res-painel-titulo">Nenhuma planilha vinculada a este módulo ainda</h4>' +
              '<p class="res-painel-sub">O painel está pronto e protegido por senha. Assim que quiser acompanhar as entregas reais desta atividade em sala, conecte a planilha do Formulário Google correspondente:</p>' +
            '</div>' +
          '</div>' +
          '<ol style="margin:0.35rem 0 0.85rem 1.25rem; display:flex; flex-direction:column; gap:0.5rem; font-size:0.86rem; color:var(--text-main); line-height:1.45;">' +
            '<li>Crie uma única Planilha Google <strong>' + nomePlanilha + '</strong> e clique em <strong>Extensões → Apps Script</strong>.</li>' +
            '<li>Cole o código de <code>' + arquivoScript + '</code>, execute o menu <strong>📘 CMAT • Diário de Tarefas</strong> (Preparar Estrutura → Mapear os ' + qtdModulos + ' Formulários → Ativar Coleta de E-mail) e implante 1 única vez como <strong>App da Web</strong>.</li>' +
            '<li>Cole a URL gerada (<code>/exec</code>) em <code>' + varEndpoint + '</code> no arquivo <code>dados/resultados-endpoints.js</code> — todos os ' + qtdModulos + ' módulos passam a funcionar e alimentar o Diário automaticamente.</li>' +
          '</ol>' +
          '<div class="res-raiox-aviso">' +
            '<strong>Quer ver uma demonstração completa com turma simulada?</strong> Acesse o botão amarelo <strong>EXEMPLO</strong> nos <strong>Módulos 1 e 2 (Razão)</strong> para visualizar os indicadores, Top 3 para corrigir em sala, gráficos por questão e Raio-X das alternativas.' +
          '</div>' +
        '</section>' +
      '</div>' +

      '<footer class="res-rodape">' +
        '<span class="res-assinatura">CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong></span>' +
        '<button id="res-btn-fechar-rodape" type="button" class="btn btn-outline">Fechar Painel</button>' +
      '</footer>';
  }

  function abrirModalResultados(btn) {
    garantirModaisNoDOM();
    var atividade = btn.getAttribute('data-atividade') || '';
    var endpoint = obterEndpointAtividade(btn, atividade);
    var tituloPagina = obterTituloPagina();
    var fundo = document.getElementById('res-modal-fundo');

    estado.avisoAcao = '';
    if (endpoint) {
      renderizarCarregando(tituloPagina, 'Consultando Google Forms e sincronizando o Diário de Tarefas...');
      fundo.classList.add('aberto');
    }

    carregarDadosAtividade(btn, function (err, dados) {
      if (err && !dados) {
        renderizarErroConexao(atividade, tituloPagina, err.message);
        fundo.classList.add('aberto');
        return;
      }
      if (!dados) {
        renderizarModalSemPlanilha(atividade, tituloPagina);
        fundo.classList.add('aberto');
        return;
      }
      estado.dados = dados;
      estado.turmaSelecionada = 'Todas';
      estado.revelarGabarito = false;
      estado.mostrarParticipantes = false;
      estado.ordenacao = 'ordem';
      estado.questaoSelecionada = null;

      renderizarModalResultados();
      fundo.classList.add('aberto');
    });
  }

  function executarAcaoRemota(acao, turma, mensagemEspera) {
    if (!estado.endpointAtivo || !estado.atividadeAtiva) return;
    var tituloAtual = (estado.dados && estado.dados.titulo) ? estado.dados.titulo : obterTituloPagina();
    renderizarCarregando(tituloAtual, mensagemEspera);
    chamarEndpointAtividade(estado.endpointAtivo, estado.atividadeAtiva, acao, turma, function (err, json) {
      if (err || !json) {
        estado.avisoAcao = 'Não foi possível concluir a ação: ' + (err ? err.message : 'erro desconhecido.');
        if (estado.dados) {
          renderizarModalResultados();
        } else {
          renderizarErroConexao(estado.atividadeAtiva, tituloAtual, err ? err.message : '');
        }
        return;
      }
      estado.dados = json;
      if (acao === 'travar') {
        estado.avisoAcao = 'Turma ' + turma + ' consolidada e travada no Diário de Tarefas. Envios futuros desta turma serão marcados como pós-correção.';
      } else if (acao === 'destravar') {
        estado.avisoAcao = 'Turma ' + turma + ' destravada no Diário de Tarefas.';
      } else {
        estado.avisoAcao = 'Respostas recarregadas e Diário de Tarefas sincronizado com sucesso.';
      }
      renderizarModalResultados();
    });
  }

  function alternarTravaTurma() {
    var turma = estado.turmaSelecionada;
    if (!turma || turma === 'Todas') {
      estado.avisoAcao = 'Selecione primeiro uma turma específica (ex.: 9º1 ou 9º2) nos botões acima para consolidar e travar o horário de envio.';
      renderizarModalResultados();
      return;
    }

    if (estado.dados && estado.dados.simulado) {
      if (!estado.cortesDemo[estado.atividadeAtiva]) {
        estado.cortesDemo[estado.atividadeAtiva] = {};
      }
      var atual = estado.cortesDemo[estado.atividadeAtiva][turma];
      var agora = new Date();
      var hh = ('0' + agora.getHours()).slice(-2);
      var mm = ('0' + agora.getMinutes()).slice(-2);
      if (atual && atual.travada) {
        estado.cortesDemo[estado.atividadeAtiva][turma] = { travada: false, corteEm: '' };
        estado.avisoAcao = '[Simulação] Turma ' + turma + ' destravada.';
      } else {
        estado.cortesDemo[estado.atividadeAtiva][turma] = { travada: true, corteEm: hh + ':' + mm };
        estado.avisoAcao = '[Simulação] Turma ' + turma + ' consolidada e travada às ' + hh + ':' + mm + '. No modo ao vivo, envios posteriores desta turma entram como "Pós-correção" no Diário.';
      }
      renderizarModalResultados();
      return;
    }

    var cortes = (estado.dados && estado.dados.diario && estado.dados.diario.cortes) ? estado.dados.diario.cortes : {};
    var jaTravada = Boolean(cortes[turma] && cortes[turma].travada);

    if (jaTravada) {
      if (!window.confirm('Destravar a turma ' + turma + ' no Diário de Tarefas?')) return;
      executarAcaoRemota('destravar', turma, 'Destravando turma ' + turma + ' e reprocessando Diário...');
    } else {
      if (!window.confirm('Consolidar e travar a turma ' + turma + ' agora?\n\nAs notas atuais desta turma ficarão garantidas no Diário de Tarefas, e envios feitos depois deste horário serão marcados como "Pós-correção" (outras turmas continuam abertas normalmente).')) return;
      executarAcaoRemota('travar', turma, 'Consolidando e travando turma ' + turma + ' no Diário de Tarefas...');
    }
  }

  function registrarEventosGlobais(botoesResultados) {
    garantirModaisNoDOM();

    var senhaFundo = document.getElementById('res-senha-fundo');
    var senhaForm = document.getElementById('res-senha-form');
    var senhaInput = document.getElementById('res-senha-input');
    var senhaErro = document.getElementById('res-senha-erro');
    var senhaCancelar = document.getElementById('res-senha-cancelar');
    var modalFundo = document.getElementById('res-modal-fundo');

    botoesResultados.forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.btnAtivo = btn;
        if (estado.autenticado) {
          abrirModalResultados(btn);
        } else {
          abrirModalSenha();
        }
      });
    });

    if (senhaForm) {
      senhaForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var digitada = senhaInput ? senhaInput.value : '';
        if (validarSenha(digitada)) {
          estado.autenticado = true;
          estado.senhaUsada = String(digitada || '').trim();
          fecharModalSenha();
          if (estado.btnAtivo) {
            abrirModalResultados(estado.btnAtivo);
          }
        } else {
          if (senhaErro) senhaErro.style.display = 'block';
          if (senhaInput) {
            senhaInput.select();
            senhaInput.focus();
          }
        }
      });
    }

    if (senhaCancelar) {
      senhaCancelar.addEventListener('click', fecharModalSenha);
    }

    if (senhaFundo) {
      senhaFundo.addEventListener('click', function (ev) {
        if (ev.target === senhaFundo) fecharModalSenha();
      });
    }

    if (modalFundo) {
      modalFundo.addEventListener('click', function (ev) {
        if (ev.target === modalFundo) {
          fecharModalResultados();
          return;
        }
        var target = ev.target;
        if (target.closest('#res-fechar-x') || target.closest('#res-btn-fechar-rodape')) {
          fecharModalResultados();
          return;
        }
        var turmaBtn = target.closest('[data-res-turma]');
        if (turmaBtn) {
          estado.turmaSelecionada = turmaBtn.getAttribute('data-res-turma') || 'Todas';
          estado.avisoAcao = '';
          renderizarModalResultados();
          return;
        }
        if (target.closest('#res-btn-atualizar')) {
          executarAcaoRemota('consultar', '', 'Atualizando respostas e sincronizando o Diário de Tarefas...');
          return;
        }
        if (target.closest('#res-btn-travar')) {
          alternarTravaTurma();
          return;
        }
        var qBtn = target.closest('[data-res-qid]');
        if (qBtn) {
          estado.questaoSelecionada = qBtn.getAttribute('data-res-qid');
          renderizarModalResultados();
          return;
        }
        var ordBtn = target.closest('[data-res-ordem]');
        if (ordBtn) {
          estado.ordenacao = ordBtn.getAttribute('data-res-ordem') || 'ordem';
          renderizarModalResultados();
          return;
        }
        if (target.closest('#res-btn-gabarito')) {
          estado.revelarGabarito = !estado.revelarGabarito;
          renderizarModalResultados();
          return;
        }
        if (target.closest('#res-btn-participantes')) {
          estado.mostrarParticipantes = !estado.mostrarParticipantes;
          renderizarModalResultados();
        }
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (senhaFundo && senhaFundo.classList.contains('aberto')) {
        fecharModalSenha();
      } else if (modalFundo && modalFundo.classList.contains('aberto')) {
        fecharModalResultados();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var lista = document.querySelectorAll('#btn-resultados-tarefa, [data-resultados-btn]');
    if (!lista || !lista.length) return;
    registrarEventosGlobais(Array.prototype.slice.call(lista));
  });
})();
