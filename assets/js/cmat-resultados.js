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
    dados: null,
    turmaSelecionada: 'Todas',
    revelarGabarito: false,
    mostrarParticipantes: false,
    ordenacao: 'ordem',
    questaoSelecionada: null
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

  function carregarDadosAtividade(btn, callback) {
    var atividade = btn.getAttribute('data-atividade') || '';
    var endpointMap = window.CMAT_RESULTADOS_ENDPOINTS || {};
    var endpoint = (btn.getAttribute('data-endpoint') || endpointMap[atividade] || '').trim();
    var demoMap = window.CMAT_RESULTADOS_DEMO || {};
    var dadosLocais = demoMap[atividade] || null;

    if (endpoint) {
      var sep = endpoint.indexOf('?') === -1 ? '?' : '&';
      var url = endpoint + sep + 'atividade=' + encodeURIComponent(atividade) + '&senha=' + encodeURIComponent(estado.senhaUsada || '');
      window.fetch(url)
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (json) {
          if (json && json.ok && Array.isArray(json.questoes) && Array.isArray(json.entregas)) {
            callback(json);
          } else {
            callback(dadosLocais);
          }
        })
        .catch(function () {
          callback(dadosLocais);
        });
      return;
    }

    callback(dadosLocais);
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

    var entregasFiltradas = turmaSelecionada === 'Todas'
      ? todasEntregas
      : todasEntregas.filter(function (ent) {
          return (ent.turma || 'Sem turma') === turmaSelecionada;
        });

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
    var entregasComNota = entregasFiltradas.map(function (ent) {
      var acertosAluno = 0;
      questoes.forEach(function (q) {
        if (ent.respostas && ent.respostas[q.id] === q.gabarito) {
          acertosAluno += 1;
        }
      });
      somaAcertosAlunos += acertosAluno;
      var totalQ = questoes.length || 1;
      return {
        carimbo: ent.carimbo || '—',
        turma: ent.turma || '—',
        aluno: ent.aluno || 'Aluno',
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
      : '<span class="res-badge-modo live">Dados ao Vivo • Google Planilhas</span>';

    var htmlPills = '<button type="button" class="res-pill ' + (estado.turmaSelecionada === 'Todas' ? 'ativo' : '') + '" data-res-turma="Todas">Todas (' + calc.totalGeral + ')</button>';
    calc.ordemTurmas.forEach(function (turma) {
      var ativo = estado.turmaSelecionada === turma ? ' ativo' : '';
      htmlPills += '<button type="button" class="res-pill' + ativo + '" data-res-turma="' + escHtml(turma) + '">' + escHtml(turma) + ' (' + calc.contagemPorTurma[turma] + ')</button>';
    });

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
        return (
          '<tr>' +
            '<td><strong>' + escHtml(al.aluno) + '</strong></td>' +
            '<td>' + escHtml(al.turma) + '</td>' +
            '<td>' + escHtml(al.carimbo) + '</td>' +
            '<td>' + al.acertos + ' / ' + al.total + '</td>' +
            '<td class="' + corPct + '"><strong>' + al.pct + '%</strong></td>' +
          '</tr>'
        );
      }).join('');

      htmlParticipantes =
        '<section class="res-painel res-alunos-sec">' +
          '<div class="res-painel-topo">' +
            '<div>' +
              '<h4 class="res-painel-titulo">Lista Individual de Participantes (' + calc.totalParticipantes + ')</h4>' +
              '<p class="res-painel-sub">Oculta por padrão para preservar a privacidade durante a projeção em sala.</p>' +
            '</div>' +
          '</div>' +
          '<div class="res-tabela-wrap">' +
            '<table class="res-tabela">' +
              '<thead><tr><th>Estudante</th><th>Turma</th><th>Envio</th><th>Acertos</th><th>Aproveitamento</th></tr></thead>' +
              '<tbody>' + linhasAlunos + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>';
    }

    var maiorAcertoTxt = calc.maiorAcerto ? (rotuloQuestao(calc.maiorAcerto) + ' — ' + calc.maiorAcerto.pctAcerto + '%') : '—';
    var maiorAcertoSub = calc.maiorAcerto ? calc.maiorAcerto.tema : '';
    var maiorDifTxt = calc.maiorDificuldade ? (rotuloQuestao(calc.maiorDificuldade) + ' — ' + calc.maiorDificuldade.pctErro + '% erro') : '—';
    var maiorDifSub = calc.maiorDificuldade ? calc.maiorDificuldade.tema : '';

    caixa.innerHTML =
      '<header class="res-topo">' +
        '<div class="res-topo-esq">' +
          '<div class="res-topo-badges">' +
            '<span class="res-kicker">Painel do Professor • Resultados da Tarefa</span>' +
            badgeModo +
          '</div>' +
          '<h3 id="res-modal-titulo" class="res-titulo">' + escHtml(dados.titulo || 'Resultados da Atividade') + '</h3>' +
          '<p class="res-fonte">' + escHtml(dados.fonte || '') + '</p>' +
        '</div>' +
        '<button id="res-fechar-x" type="button" class="res-btn-fechar-x" aria-label="Fechar painel de resultados">✕</button>' +
      '</header>' +

      '<div class="res-controles">' +
        '<div class="res-turmas-grupo" role="group" aria-label="Filtrar por turma">' +
          '<span class="res-ctrl-label">Turma:</span>' +
          htmlPills +
        '</div>' +
        '<div class="res-acoes-grupo">' +
          '<button id="res-btn-gabarito" type="button" class="res-toggle-btn' + (estado.revelarGabarito ? ' ativo' : '') + '">' +
            (estado.revelarGabarito ? '🙈 Ocultar Gabarito' : '👁 Revelar Gabarito') +
          '</button>' +
          '<button id="res-btn-participantes" type="button" class="res-toggle-btn' + (estado.mostrarParticipantes ? ' ativo' : '') + '">' +
            '👥 Participantes (' + calc.totalParticipantes + ')' +
          '</button>' +
        '</div>' +
      '</div>' +

      '<div class="res-corpo">' +
        '<div class="res-kpis-grid">' +
          '<div class="res-kpi">' +
            '<span class="res-kpi-label">Participantes</span>' +
            '<strong class="res-kpi-val">' + calc.totalParticipantes + ' <small>entregas</small></strong>' +
            '<span class="res-kpi-sub">' + escHtml(estado.turmaSelecionada === 'Todas' ? (resumoTurmas || 'Turma única') : ('Filtro ativo: ' + estado.turmaSelecionada)) + '</span>' +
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
            '<li>Abra a Planilha Google gerada pelo Formulário desta tarefa e clique em <strong>Extensões → Apps Script</strong>.</li>' +
            '<li>Cole o modelo <code>scripts/apps-script-resultados.gs</code>, ajuste o gabarito das questões e clique em <strong>Implantar → App da Web</strong>.</li>' +
            '<li>Cadastre a URL gerada no arquivo <code>dados/resultados-endpoints.js</code> usando a chave <code>"' + escHtml(cod) + '"</code>.</li>' +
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
    var fundo = document.getElementById('res-modal-fundo');
    carregarDadosAtividade(btn, function (dados) {
      if (!dados) {
        renderizarModalSemPlanilha(atividade, obterTituloPagina());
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
          renderizarModalResultados();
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
