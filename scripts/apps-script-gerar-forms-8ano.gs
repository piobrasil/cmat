/**
 * ============================================================================
 * CMAT — Central de Matemática • Gerador Oficial de Formulários do 8º Ano
 * Prof. Pedro Ivo Brasil — Versão 2.0 (100% Múltipla Escolha + Gabarito)
 * ============================================================================
 *
 * O que este script faz:
 * 1. Cria automaticamente todos os 94 Google Forms dos Livros 1 a 9 do 8º Ano
 *    ([CMAT • 8EF] L01 a L09), organizados nas pastas:
 *    CMAT — Central de Matemática (Repositório Oficial) / 8º Ano (EF) / Livro 01..09
 * 2. Transpõe todos os Exercícios Propostos em formato 100% Múltipla Escolha
 *    (4 ou 5 alternativas, subitens desmembrados e gabarito oficial marcado com
 *    1 ponto por questão), no mesmo padrão do 9º Ano, sem citar números de página:
 *    - Coleta de e-mail institucional
 *    - Campo obrigatório "Nome completo"
 *    - Campo obrigatório "Turma" restrito APENAS a ["8º 1", "8º 2"]
 *    - Modo Teste (Quiz) com resumo/notas ocultos até liberação manual em sala
 * 3. Grava automaticamente os links públicos (/viewform) na aba "8º Ano" da
 *    planilha "CMAT — Planilha-Mestre de Links".
 * 4. Permite atualizar no lugar (preservando os mesmos links!) qualquer Form
 *    que você já tenha criado na versão anterior.
 *
 * Cobertura: 100% completa — 94 Forms, 450 questões de múltipla escolha
 * com gabarito matemático verificado (Livros 1 a 9, Capítulos 1 a 22, Módulos 1 a 180).
 */

var CONFIG_8ANO = {
  ID_PASTA_8ANO: '1cTt_5ldSvZhNiSs4ca5UNeonI323T9KI',
  ID_PASTA_9ANO: '1iJ9lB8V6CVtyfaM-yMNc6Vl446oVvs5k',
  ID_PLANILHA_LINKS: '1WP09BhvCxYhJg6ykdAa0E69s1FOBz2KmNM4X5FY0jbI',
  ABA_LINKS: '8º Ano',
  TURMAS_PERMITIDAS: ['8º 1', '8º 2'],
  TAMANHO_LOTE_PADRAO: 15,
  LIMITE_TEMPO_MS: 255000, // 4 min 15 s (margem segura abaixo dos 6 min)
  PROP_ATUALIZADOS_V2: 'CMAT_8ANO_ATUALIZADOS_MC_V2',
  PROP_EMAIL_JOB: 'CMAT_REMOVER_EMAIL_8E9_ESTADO'
};

function onOpen() {
  try {
    var ui = SpreadsheetApp.getUi();
    var subLivros = ui.createMenu('📚 Gerar por Livro');
    for (var lv = 1; lv <= 9; lv++) {
      subLivros.addItem('Livro ' + (lv < 10 ? '0' + lv : lv), 'gerarLivro' + lv);
    }
    ui.createMenu('📘 CMAT 8º Ano • Gerador de Forms')
      .addItem('⚡ Gerar Próximo Lote (até 15 Forms novos)', 'gerarProximoLote8Ano')
      .addSubMenu(subLivros)
      .addSeparator()
      .addItem('🔄 Atualizar Forms já criados para Múltipla Escolha (lote)', 'atualizarFormsExistentesEmLote8Ano')
      .addItem('📊 Ver Progresso dos 94 Forms', 'mostrarProgresso8Ano')
      .addItem('🔒 Restringir Turmas (8º 1 e 8º 2) nos Forms existentes', 'restringirTurmas8Ano')
      .addSeparator()
      .addItem('✅ Ativar E-mail Verificado (8º e 9º Ano — 1 clique)', 'ativarEmailVerificadoTotal8e9Ano')
      .addItem('📋 Ver Status do E-mail Verificado (8º e 9º Ano)', 'verStatusEmailVerificado8e9Ano')
      .addToUi();
  } catch (e) {
    Logger.log('Menu disponível ao abrir a planilha: ' + e.message);
  }
}

// Atalhos por livro
function gerarLivro1() { executarGeracaoFiltrada8Ano(1); }
function gerarLivro2() { executarGeracaoFiltrada8Ano(2); }
function gerarLivro3() { executarGeracaoFiltrada8Ano(3); }
function gerarLivro4() { executarGeracaoFiltrada8Ano(4); }
function gerarLivro5() { executarGeracaoFiltrada8Ano(5); }
function gerarLivro6() { executarGeracaoFiltrada8Ano(6); }
function gerarLivro7() { executarGeracaoFiltrada8Ano(7); }
function gerarLivro8() { executarGeracaoFiltrada8Ano(8); }
function gerarLivro9() { executarGeracaoFiltrada8Ano(9); }

function gerarProximoLote8Ano() {
  executarGeracao8Ano_(null, CONFIG_8ANO.TAMANHO_LOTE_PADRAO);
}

function executarGeracaoFiltrada8Ano(numeroLivro) {
  executarGeracao8Ano_(numeroLivro, 999);
}

function executarGeracao8Ano_(filtroLivro, limiteNovos) {
  var inicio = new Date().getTime();
  var pastaRaiz = DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_8ANO);
  var sheet = obterOuCriarAbaLinks8Ano_();
  var mapaPlanilha = mapearPlanilhaPorCodigo_(sheet);
  var atualizadosV2 = carregarMapaAtualizadosV2_();

  var pastasLivros = {};
  var criados = 0;
  var reaproveitados = 0;
  var jaNaPlanilha = 0;
  var erros = [];
  var parouPorLimite = false;

  for (var i = 0; i < CATALOGO_FORMS_8ANO.length; i++) {
    var item = CATALOGO_FORMS_8ANO[i];
    if (filtroLivro && item.livro !== filtroLivro) continue;

    var existente = mapaPlanilha[item.codigo];
    if (existente && existente.url && existente.url.indexOf('http') === 0) {
      jaNaPlanilha++;
      continue;
    }

    var decorrido = new Date().getTime() - inicio;
    if (criados >= limiteNovos || decorrido >= CONFIG_8ANO.LIMITE_TEMPO_MS) {
      parouPorLimite = true;
      break;
    }

    try {
      if (!pastasLivros[item.livro]) {
        pastasLivros[item.livro] = obterOuCriarPastaLivro_(pastaRaiz, item.livro);
      }
      var pastaLivro = pastasLivros[item.livro];
      var arquivoExistente = buscarArquivoExatoNaPasta_(pastaLivro, item.tituloForm);
      var urlPublica = '';

      if (arquivoExistente) {
        var formExistente = FormApp.openById(arquivoExistente.getId());
        urlPublica = formExistente.getPublishedUrl();
        reaproveitados++;
      } else {
        var formCriado = criarFormularioCMAT8Ano_(item, pastaLivro);
        urlPublica = formCriado.getPublishedUrl();
        atualizadosV2[item.codigo] = true;
        criados++;
      }

      gravarOuAtualizarLinhaPlanilha_(sheet, mapaPlanilha, item, urlPublica, 'Ativo');
    } catch (err) {
      erros.push(item.codigo + ': ' + err.message);
      Logger.log('Erro em ' + item.codigo + ': ' + err.stack);
    }
  }

  salvarMapaAtualizadosV2_(atualizadosV2);
  SpreadsheetApp.flush();

  var mapaAtual = mapearPlanilhaPorCodigo_(sheet);
  var totalAtivos = 0;
  for (var k = 0; k < CATALOGO_FORMS_8ANO.length; k++) {
    var c = CATALOGO_FORMS_8ANO[k].codigo;
    if (mapaAtual[c] && mapaAtual[c].url && mapaAtual[c].url.indexOf('http') === 0) {
      totalAtivos++;
    }
  }
  var restantes = CATALOGO_FORMS_8ANO.length - totalAtivos;

  var resumo = [
    filtroLivro ? ('📚 Livro ' + (filtroLivro < 10 ? '0' + filtroLivro : filtroLivro) + ' processado!') : '⚡ Lote processado!',
    '',
    '• Novos Forms criados agora (100% Múltipla Escolha): ' + criados,
    '• Forms já existentes vinculados: ' + reaproveitados,
    '• Já registrados anteriormente: ' + jaNaPlanilha,
    '• Progresso geral do 8º Ano: ' + totalAtivos + ' / ' + CATALOGO_FORMS_8ANO.length + ' Forms ativos',
    restantes > 0 ? ('• Faltam ' + restantes + ' Forms. Execute novamente para continuar.') : '✅ Todos os 94 Forms do 8º Ano estão criados e vinculados!'
  ];

  if (parouPorLimite && restantes > 0) {
    resumo.push('⏱️ Pausa automática de segurança para respeitar o limite de tempo do Google.');
  }
  if (erros.length > 0) {
    resumo.push('', '⚠️ Erros (' + erros.length + '): ' + erros.slice(0, 5).join(' | '));
  }

  notificarUsuario_('CMAT 8º Ano — Gerador de Forms', resumo.join('\n'));
}

/**
 * Atualiza no lugar (preservando os links já gerados!) quaisquer Forms do 8º Ano
 * que tenham sido criados antes da versão 100% Múltipla Escolha.
 * Roda em lotes seguros (pausa antes de 4 min 15 s) e lembra onde parou.
 */
function atualizarFormsExistentesEmLote8Ano() {
  var inicio = new Date().getTime();
  var pastaRaiz = DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_8ANO);
  var sheet = obterOuCriarAbaLinks8Ano_();
  var mapaPlanilha = mapearPlanilhaPorCodigo_(sheet);
  var atualizadosV2 = carregarMapaAtualizadosV2_();

  var pastasLivros = {};
  var atualizadosAgora = 0;
  var jaNaV2 = 0;
  var naoCriadosAinda = 0;
  var erros = [];
  var parouPorTempo = false;

  for (var i = 0; i < CATALOGO_FORMS_8ANO.length; i++) {
    var item = CATALOGO_FORMS_8ANO[i];
    if (atualizadosV2[item.codigo]) {
      jaNaV2++;
      continue;
    }

    if (new Date().getTime() - inicio >= CONFIG_8ANO.LIMITE_TEMPO_MS) {
      parouPorTempo = true;
      break;
    }

    try {
      if (!pastasLivros[item.livro]) {
        pastasLivros[item.livro] = obterOuCriarPastaLivro_(pastaRaiz, item.livro);
      }
      var arq = buscarArquivoExatoNaPasta_(pastasLivros[item.livro], item.tituloForm);
      if (!arq) {
        naoCriadosAinda++;
        continue;
      }

      var form = FormApp.openById(arq.getId());
      var itensAntigos = form.getItems();
      for (var j = itensAntigos.length - 1; j >= 0; j--) {
        form.deleteItem(itensAntigos[j]);
      }
      preencherEstruturaFormularioCMAT8Ano_(form, item);
      gravarOuAtualizarLinhaPlanilha_(sheet, mapaPlanilha, item, form.getPublishedUrl(), 'Ativo');
      atualizadosV2[item.codigo] = true;
      atualizadosAgora++;
    } catch (err) {
      erros.push(item.codigo + ': ' + err.message);
      Logger.log('Erro ao atualizar ' + item.codigo + ': ' + err.stack);
    }
  }

  salvarMapaAtualizadosV2_(atualizadosV2);
  SpreadsheetApp.flush();

  var linhas = [
    '🔄 Atualização para 100% Múltipla Escolha concluída neste lote!',
    '',
    '• Forms atualizados no lugar (mesmo link): ' + atualizadosAgora,
    '• Já estavam na versão Múltipla Escolha: ' + jaNaV2,
    '• Ainda não criados no Drive: ' + naoCriadosAinda
  ];
  if (parouPorTempo) {
    linhas.push('', '⏱️ Pausa automática de segurança. Execute novamente para atualizar os Forms restantes.');
  } else {
    linhas.push('', '✅ Todos os Forms já existentes no Drive estão atualizados com Múltipla Escolha e gabarito!');
  }
  if (erros.length > 0) {
    linhas.push('', '⚠️ Erros (' + erros.length + '): ' + erros.slice(0, 5).join(' | '));
  }
  notificarUsuario_('CMAT 8º Ano — Atualização Múltipla Escolha', linhas.join('\n'));
}

/**
 * Cria um Google Form completo no padrão oficial CMAT • 8º Ano (100% Múltipla Escolha)
 */
function criarFormularioCMAT8Ano_(item, pastaDestino) {
  var form = FormApp.create(item.tituloForm);
  var arquivo = DriveApp.getFileById(form.getId());
  arquivo.moveTo(pastaDestino);
  preencherEstruturaFormularioCMAT8Ano_(form, item);
  return form;
}

function preencherEstruturaFormularioCMAT8Ano_(form, item) {
  var descricao = [
    'CMAT — Central de Matemática • Prof. Pedro Ivo Brasil',
    'Referência: ' + item.referencia + ' — ' + item.tituloBloco,
    '',
    'Orientações para a tarefa:',
    '• Preencha seu nome completo e selecione sua turma (8º 1 ou 8º 2).',
    '• Resolva os Exercícios Propostos com atenção no caderno e marque a alternativa correspondente.',
    '• Nas questões que mencionam figuras, tabelas ou gráficos, consulte o livro didático físico.',
    '• A correção e as notas ficam reservadas para a correção coletiva em sala de aula.'
  ].join('\n');

  form.setTitle(item.tituloForm);
  form.setDescription(descricao);
  form.setCollectEmail(false);
  form.setIsQuiz(true);
  form.setLimitOneResponsePerUser(true);
  // Ativa coleta de e-mail no modo "Verificado" (1 clique sem digitar) via Forms API, se habilitada
  try { ativarEmailVerificadoPorId_(form.getId()); } catch (e) {}
  form.setAllowResponseEdits(false);
  form.setPublishingSummary(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true);
  form.setConfirmationMessage(
    '✅ Respostas registradas com sucesso na CMAT — Central de Matemática!\n' +
    'O gabarito e as notas serão liberados pelo Prof. Pedro Ivo Brasil após a correção coletiva em sala.'
  );

  // Identificação obrigatória
  form.addTextItem()
    .setTitle('Nome completo')
    .setHelpText('Escreva seu nome e sobrenome completos.')
    .setRequired(true);

  var itemTurma = form.addMultipleChoiceItem();
  itemTurma.setTitle('Turma').setRequired(true);
  var opcoesTurma = [];
  for (var t = 0; t < CONFIG_8ANO.TURMAS_PERMITIDAS.length; t++) {
    opcoesTurma.push(itemTurma.createChoice(CONFIG_8ANO.TURMAS_PERMITIDAS[t]));
  }
  itemTurma.setChoices(opcoesTurma);

  // Seção de questões (100% Múltipla Escolha + Gabarito oficial)
  form.addPageBreakItem()
    .setTitle('Exercícios Propostos — ' + item.referencia)
    .setHelpText('Marque a alternativa correta para cada item após resolver no caderno.');

  for (var q = 0; q < item.questoes.length; q++) {
    var questao = item.questoes[q];
    var prefixo = (q + 1) + '. [' + questao.tag + '] ';
    var enunciado = prefixo + questao.texto;
    var ajuda = questao.refVisual
      ? 'Consulte a figura, tabela ou gráfico correspondente no livro didático físico para responder.'
      : '';

    var tituloItem = enunciado;
    if (tituloItem.length > 750) {
      var corte = tituloItem.lastIndexOf(' ', 700);
      if (corte < 400) corte = 700;
      var resto = tituloItem.substring(corte).trim();
      tituloItem = tituloItem.substring(0, corte).trim() + '...';
      ajuda = (ajuda ? ajuda + '\n\n' : '') + 'Continuação do enunciado: ' + resto;
    }

    var mc = form.addMultipleChoiceItem();
    mc.setTitle(tituloItem).setRequired(true).setPoints(1);
    if (ajuda) mc.setHelpText(ajuda);

    var choices = [];
    for (var c = 0; c < questao.opcoes.length; c++) {
      choices.push(mc.createChoice(questao.opcoes[c], c === questao.correta));
    }
    mc.setChoices(choices);
  }
}

function restringirTurmas8Ano() {
  var inicio = new Date().getTime();
  var pastaRaiz = DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_8ANO);
  var subpastas = pastaRaiz.getFolders();
  var atualizados = 0;
  var jaCorretos = 0;
  var inspecionados = 0;
  var pausou = false;

  while (subpastas.hasNext() && !pausou) {
    var pasta = subpastas.next();
    var arquivos = pasta.getFilesByType(MimeType.GOOGLE_FORMS);
    while (arquivos.hasNext()) {
      if (new Date().getTime() - inicio >= CONFIG_8ANO.LIMITE_TEMPO_MS) {
        pausou = true;
        break;
      }
      var arq = arquivos.next();
      inspecionados++;
      try {
        var form = FormApp.openById(arq.getId());
        var itens = form.getItems();
        for (var i = 0; i < itens.length; i++) {
          if (itens[i].getTitle().toLowerCase().indexOf('turma') !== -1) {
            var tipo = itens[i].getType();
            var campo = null;
            if (tipo === FormApp.ItemType.MULTIPLE_CHOICE) campo = itens[i].asMultipleChoiceItem();
            else if (tipo === FormApp.ItemType.LIST) campo = itens[i].asListItem();
            if (!campo) continue;

            var atuais = campo.getChoices().map(function(c) { return String(c.getValue() || '').trim(); });
            if (atuais.join('|') === CONFIG_8ANO.TURMAS_PERMITIDAS.join('|')) {
              jaCorretos++;
            } else {
              campo.setChoiceValues(CONFIG_8ANO.TURMAS_PERMITIDAS);
              atualizados++;
            }
          }
        }
      } catch (e) {
        Logger.log('Erro ao restringir turmas em ' + arq.getName() + ': ' + e.message);
      }
    }
  }

  notificarUsuario_(
    'CMAT 8º Ano — Turmas',
    'Inspecionados: ' + inspecionados +
    '\nAtualizados para [8º 1, 8º 2]: ' + atualizados +
    '\nJá estavam corretos: ' + jaCorretos +
    (pausou ? '\n⏱️ Pausado por segurança. Execute novamente para continuar.' : '')
  );
}

/**
 * 1 CLIQUE AUTOMÁTICO TOTAL (8º e 9º Ano) — MODO "VERIFICADO":
 * Configura emailCollectionType = "VERIFIED" via Google Forms API v1 em TODOS
 * os Forms das pastas do 8º Ano e do 9º Ano (grava o e-mail da conta logada
 * com 1 clique na caixinha, sem o aluno precisar digitar o endereço).
 * Se passar de 4 min 15 s, agenda continuação automática em 5 s no background.
 */
function ativarEmailVerificadoTotal8e9Ano() {
  limparGatilhosEmailVerificado_();

  var ids = [];
  var vistos = {};
  coletarIdsFormsRecursivo_(DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_8ANO), ids, vistos);
  coletarIdsFormsRecursivo_(DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_9ANO), ids, vistos);

  if (ids.length === 0) {
    notificarUsuario_('CMAT — E-mail Verificado', 'Nenhum formulário encontrado nas pastas do 8º e 9º Ano.');
    return;
  }

  // Teste rápido no 1º Form para validar se a Google Forms API está habilitada
  var teste = ativarEmailVerificadoPorId_(ids[0]);
  if (!teste.ok && (teste.code === 401 || teste.code === 403)) {
    notificarUsuario_(
      'CMAT — Habilite a Google Forms API (1 vez)',
      'A Google Forms API retornou erro ' + teste.code + ':\n' + teste.erro + '\n\n' +
      'Para ativar o modo "Verificado" em lote:\n' +
      '1. No Google Cloud Console, habilite a "Google Forms API" em um projeto padrão.\n' +
      '2. No editor Apps Script (ícone de engrenagem ⚙️), vincule o Número desse projeto GCP.\n' +
      '3. Ative o arquivo "appsscript.json" e inclua o escopo "https://www.googleapis.com/auth/forms.body".\n' +
      '4. Salve e clique novamente em "✅ Ativar E-mail Verificado".'
    );
    return;
  }

  var estado = {
    ids: ids,
    indice: 1,
    alterados: teste.ok ? 1 : 0,
    erros: teste.ok ? 0 : 1,
    concluido: false,
    iniciadoEm: new Date().toISOString()
  };
  PropertiesService.getScriptProperties().setProperty(CONFIG_8ANO.PROP_EMAIL_JOB, JSON.stringify(estado));

  var resultado = processarFilaEmailVerificado_(true);
  if (resultado.concluido) {
    notificarUsuario_(
      'CMAT — E-mail Verificado Concluído (8º e 9º Ano)',
      '✅ Concluído em uma única etapa!\n\n' +
      '• Total de Forms processados: ' + resultado.ids.length + '\n' +
      '• Atualizados para modo "Verificado": ' + resultado.alterados + '\n' +
      '• Erros: ' + resultado.erros
    );
  } else {
    notificarUsuario_(
      'CMAT — E-mail Verificado em Andamento',
      '⚡ Primeira etapa concluída (' + resultado.indice + ' / ' + resultado.ids.length + ' Forms)!\n\n' +
      '• Atualizados até agora: ' + resultado.alterados + '\n\n' +
      '✅ O restante continuará AUTOMATICAMENTE em segundo plano até completar 100%.\n' +
      'Você receberá um e-mail de confirmação ao finalizar.'
    );
  }
}

function continuarEmailVerificadoCMAT_() {
  processarFilaEmailVerificado_(false);
}

function processarFilaEmailVerificado_(chamadaInterativa) {
  var inicio = new Date().getTime();
  var props = PropertiesService.getScriptProperties();
  var raw = props.getProperty(CONFIG_8ANO.PROP_EMAIL_JOB);
  if (!raw) return { concluido: true, ids: [], indice: 0, alterados: 0, erros: 0 };

  var estado = JSON.parse(raw);
  limparGatilhosEmailVerificado_();

  while (estado.indice < estado.ids.length) {
    if (new Date().getTime() - inicio >= CONFIG_8ANO.LIMITE_TEMPO_MS) {
      props.setProperty(CONFIG_8ANO.PROP_EMAIL_JOB, JSON.stringify(estado));
      ScriptApp.newTrigger('continuarEmailVerificadoCMAT_')
        .timeBased()
        .after(5000)
        .create();
      return estado;
    }

    var res = ativarEmailVerificadoPorId_(estado.ids[estado.indice]);
    if (res.ok) {
      estado.alterados++;
    } else {
      estado.erros++;
      Logger.log('Erro Forms API em ' + estado.ids[estado.indice] + ' (' + res.code + '): ' + res.erro);
    }
    estado.indice++;
  }

  estado.concluido = true;
  estado.concluidoEm = new Date().toISOString();
  props.setProperty(CONFIG_8ANO.PROP_EMAIL_JOB, JSON.stringify(estado));
  limparGatilhosEmailVerificado_();

  if (!chamadaInterativa) {
    try {
      var destinatario = Session.getActiveUser().getEmail() || 'pedro.brasil87@gmail.com';
      MailApp.sendEmail(
        destinatario,
        '✅ CMAT: Modo "E-mail Verificado" ativado em todos os Forms (8º e 9º Ano)',
        'Processo automático finalizado!\n\n' +
        '• Total de Forms processados: ' + estado.ids.length + '\n' +
        '• Atualizados para modo "Verificado": ' + estado.alterados + '\n' +
        '• Erros: ' + estado.erros + '\n\n' +
        'CMAT — Central de Matemática • Prof. Pedro Ivo Brasil'
      );
    } catch (e) {
      Logger.log('Aviso ao enviar e-mail de conclusão: ' + e.message);
    }
  }
  return estado;
}

function ativarEmailVerificadoPorId_(formId) {
  var url = 'https://forms.googleapis.com/v1/forms/' + encodeURIComponent(formId) + ':batchUpdate';
  var payload = {
    requests: [
      {
        updateSettings: {
          settings: { emailCollectionType: 'VERIFIED' },
          updateMask: 'emailCollectionType'
        }
      }
    ]
  };
  var resp = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  var code = resp.getResponseCode();
  if (code >= 200 && code < 300) {
    return { ok: true, code: code };
  }
  return { ok: false, code: code, erro: resp.getContentText().slice(0, 300) };
}

function verStatusEmailVerificado8e9Ano() {
  var raw = PropertiesService.getScriptProperties().getProperty(CONFIG_8ANO.PROP_EMAIL_JOB);
  if (!raw) {
    notificarUsuario_('Status — E-mail Verificado', 'Nenhuma execução registrada ainda.');
    return;
  }
  var st = JSON.parse(raw);
  notificarUsuario_(
    'Status — E-mail Verificado (8º e 9º Ano)',
    (st.concluido ? '✅ CONCLUÍDO!' : '⏳ Em andamento automático em segundo plano...') + '\n\n' +
    '• Progresso: ' + st.indice + ' / ' + st.ids.length + ' Forms\n' +
    '• Atualizados para modo "Verificado": ' + st.alterados + '\n' +
    '• Erros: ' + st.erros
  );
}

function limparGatilhosEmailVerificado_() {
  var gatilhos = ScriptApp.getProjectTriggers();
  for (var i = 0; i < gatilhos.length; i++) {
    var fn = gatilhos[i].getHandlerFunction();
    if (fn === 'continuarEmailVerificadoCMAT_' || fn === 'continuarRemocaoEmailCMAT_') {
      ScriptApp.deleteTrigger(gatilhos[i]);
    }
  }
}

/**
 * 1 CLIQUE AUTOMÁTICO TOTAL (8º e 9º Ano):
 * Remove o campo de digitar e-mail (setCollectEmail(false)) mantendo a trava
 * de 1 envio por conta Google (setLimitOneResponsePerUser(true)) em TODOS os
 * Forms das pastas do 8º Ano e do 9º Ano.
 * Se passar de 4 min 15 s, agenda automaticamente a continuação 5 s depois
 * em segundo plano até concluir 100% — sem precisar clicar novamente!
 */
function iniciarRemocaoEmailTotal8e9Ano() {
  limparGatilhosRemocaoEmail_();

  var ids = [];
  var vistos = {};
  coletarIdsFormsRecursivo_(DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_8ANO), ids, vistos);
  coletarIdsFormsRecursivo_(DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_9ANO), ids, vistos);

  var estado = {
    ids: ids,
    indice: 0,
    alterados: 0,
    jaSemEmail: 0,
    erros: 0,
    concluido: false,
    iniciadoEm: new Date().toISOString()
  };
  PropertiesService.getScriptProperties().setProperty(CONFIG_8ANO.PROP_EMAIL_JOB, JSON.stringify(estado));

  var resultado = processarFilaRemocaoEmail_(true);
  if (resultado.concluido) {
    notificarUsuario_(
      'CMAT — Remoção de E-mail Concluída (8º e 9º Ano)',
      '✅ Concluído em uma única etapa!\n\n' +
      '• Total de Forms verificados: ' + resultado.ids.length + '\n' +
      '• Campo de e-mail removido agora: ' + resultado.alterados + '\n' +
      '• Já estavam sem campo de e-mail: ' + resultado.jaSemEmail + '\n' +
      '• Erros: ' + resultado.erros
    );
  } else {
    notificarUsuario_(
      'CMAT — Remoção Automática em Andamento',
      '⚡ Primeira etapa concluída (' + resultado.indice + ' / ' + resultado.ids.length + ' Forms)!\n\n' +
      '• Removidos até agora: ' + resultado.alterados + '\n' +
      '• Já estavam sem e-mail: ' + resultado.jaSemEmail + '\n\n' +
      '✅ O restante continuará AUTOMATICAMENTE em segundo plano a cada poucos segundos até completar 100% — você NÃO precisa clicar em mais nada!\n' +
      'Você receberá um e-mail de confirmação ao finalizar (ou pode acompanhar em "📋 Ver Status da Remoção de E-mail").'
    );
  }
}

/**
 * Função chamada automaticamente pelo gatilho de continuação (background).
 */
function continuarRemocaoEmailCMAT_() {
  processarFilaRemocaoEmail_(false);
}

function processarFilaRemocaoEmail_(chamadaInterativa) {
  var inicio = new Date().getTime();
  var props = PropertiesService.getScriptProperties();
  var raw = props.getProperty(CONFIG_8ANO.PROP_EMAIL_JOB);
  if (!raw) return { concluido: true, ids: [], indice: 0, alterados: 0, jaSemEmail: 0, erros: 0 };

  var estado = JSON.parse(raw);
  limparGatilhosRemocaoEmail_();

  while (estado.indice < estado.ids.length) {
    if (new Date().getTime() - inicio >= CONFIG_8ANO.LIMITE_TEMPO_MS) {
      props.setProperty(CONFIG_8ANO.PROP_EMAIL_JOB, JSON.stringify(estado));
      ScriptApp.newTrigger('continuarRemocaoEmailCMAT_')
        .timeBased()
        .after(5000)
        .create();
      return estado;
    }

    var formId = estado.ids[estado.indice];
    try {
      var form = FormApp.openById(formId);
      if (form.collectsEmail()) {
        form.setCollectEmail(false);
        form.setLimitOneResponsePerUser(true);
        estado.alterados++;
      } else {
        if (!form.hasLimitOneResponsePerUser()) {
          form.setLimitOneResponsePerUser(true);
        }
        estado.jaSemEmail++;
      }
    } catch (e) {
      estado.erros++;
      Logger.log('Erro ao remover e-mail do Form ' + formId + ': ' + e.message);
    }
    estado.indice++;
  }

  estado.concluido = true;
  estado.concluidoEm = new Date().toISOString();
  props.setProperty(CONFIG_8ANO.PROP_EMAIL_JOB, JSON.stringify(estado));
  limparGatilhosRemocaoEmail_();

  // Envia e-mail de aviso se terminou em segundo plano
  if (!chamadaInterativa) {
    try {
      var destinatario = Session.getActiveUser().getEmail() || 'pedro.brasil87@gmail.com';
      MailApp.sendEmail(
        destinatario,
        '✅ CMAT: Campo de e-mail removido em todos os Forms (8º e 9º Ano)',
        'Processo automático finalizado!\n\n' +
        '• Total de Forms processados: ' + estado.ids.length + '\n' +
        '• Campo de e-mail removido: ' + estado.alterados + '\n' +
        '• Já estavam sem campo de e-mail: ' + estado.jaSemEmail + '\n' +
        '• Erros: ' + estado.erros + '\n\n' +
        'CMAT — Central de Matemática • Prof. Pedro Ivo Brasil'
      );
    } catch (e) {
      Logger.log('Aviso: não foi possível enviar e-mail de conclusão: ' + e.message);
    }
  }
  return estado;
}

function verStatusRemocaoEmail8e9Ano() {
  var raw = PropertiesService.getScriptProperties().getProperty(CONFIG_8ANO.PROP_EMAIL_JOB);
  if (!raw) {
    notificarUsuario_('Status — Remoção de E-mail', 'Nenhuma execução registrada ainda. Clique em "🚫 Remover E-mail (8º e 9º Ano — 1 clique automático)" para iniciar.');
    return;
  }
  var st = JSON.parse(raw);
  notificarUsuario_(
    'Status — Remoção de E-mail (8º e 9º Ano)',
    (st.concluido ? '✅ CONCLUÍDO!' : '⏳ Em andamento automático em segundo plano...') + '\n\n' +
    '• Progresso: ' + st.indice + ' / ' + st.ids.length + ' Forms\n' +
    '• Campo de e-mail removido: ' + st.alterados + '\n' +
    '• Já estavam sem campo de e-mail: ' + st.jaSemEmail + '\n' +
    '• Erros: ' + st.erros
  );
}

function coletarIdsFormsRecursivo_(pasta, listaIds, vistos) {
  var arqs = pasta.getFilesByType(MimeType.GOOGLE_FORMS);
  while (arqs.hasNext()) {
    var f = arqs.next();
    if (!f.isTrashed()) {
      var id = f.getId();
      if (!vistos[id]) {
        vistos[id] = true;
        listaIds.push(id);
      }
    }
  }
  var subs = pasta.getFolders();
  while (subs.hasNext()) {
    coletarIdsFormsRecursivo_(subs.next(), listaIds, vistos);
  }
}

function limparGatilhosRemocaoEmail_() {
  var gatilhos = ScriptApp.getProjectTriggers();
  for (var i = 0; i < gatilhos.length; i++) {
    if (gatilhos[i].getHandlerFunction() === 'continuarRemocaoEmailCMAT_') {
      ScriptApp.deleteTrigger(gatilhos[i]);
    }
  }
}

function mostrarProgresso8Ano() {
  var sheet = obterOuCriarAbaLinks8Ano_();
  var mapa = mapearPlanilhaPorCodigo_(sheet);
  var porLivro = {};
  var totalAtivos = 0;

  for (var i = 0; i < CATALOGO_FORMS_8ANO.length; i++) {
    var it = CATALOGO_FORMS_8ANO[i];
    if (!porLivro[it.livro]) porLivro[it.livro] = { feitos: 0, total: 0 };
    porLivro[it.livro].total++;
    if (mapa[it.codigo] && mapa[it.codigo].url && mapa[it.codigo].url.indexOf('http') === 0) {
      porLivro[it.livro].feitos++;
      totalAtivos++;
    }
  }

  var linhas = ['📊 Progresso dos Formulários do 8º Ano: ' + totalAtivos + ' / ' + CATALOGO_FORMS_8ANO.length, ''];
  for (var lv = 1; lv <= 9; lv++) {
    var p = porLivro[lv];
    var icone = p.feitos === p.total ? '✅' : (p.feitos > 0 ? '🟡' : '⬜');
    linhas.push(icone + ' Livro ' + (lv < 10 ? '0' + lv : lv) + ': ' + p.feitos + ' / ' + p.total);
  }
  notificarUsuario_('Progresso — 8º Ano', linhas.join('\n'));
}

// ======================= FUNÇÕES AUXILIARES =======================

function carregarMapaAtualizadosV2_() {
  try {
    var raw = PropertiesService.getScriptProperties().getProperty(CONFIG_8ANO.PROP_ATUALIZADOS_V2);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function salvarMapaAtualizadosV2_(mapa) {
  try {
    PropertiesService.getScriptProperties().setProperty(CONFIG_8ANO.PROP_ATUALIZADOS_V2, JSON.stringify(mapa));
  } catch (e) {
    Logger.log('Aviso ao salvar checkpoint V2: ' + e.message);
  }
}

function obterOuCriarPastaLivro_(pastaRaiz, numeroLivro) {
  var nome = 'Livro ' + (numeroLivro < 10 ? '0' + numeroLivro : String(numeroLivro));
  var it = pastaRaiz.getFoldersByName(nome);
  if (it.hasNext()) return it.next();
  return pastaRaiz.createFolder(nome);
}

function buscarArquivoExatoNaPasta_(pasta, nomeArquivo) {
  var it = pasta.getFilesByName(nomeArquivo);
  while (it.hasNext()) {
    var f = it.next();
    if (!f.isTrashed()) return f;
  }
  return null;
}

function obterOuCriarAbaLinks8Ano_() {
  var ss = SpreadsheetApp.openById(CONFIG_8ANO.ID_PLANILHA_LINKS);
  var sheet = ss.getSheetByName(CONFIG_8ANO.ABA_LINKS);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG_8ANO.ABA_LINKS);
    sheet.appendRow(['Código', 'Tipo', 'Título na Plataforma', 'URL Pública / Atividade', 'Status']);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Código', 'Tipo', 'Título na Plataforma', 'URL Pública / Atividade', 'Status']);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function mapearPlanilhaPorCodigo_(sheet) {
  var mapa = {};
  var ultimaLinha = sheet.getLastRow();
  if (ultimaLinha < 2) return mapa;
  var dados = sheet.getRange(2, 1, ultimaLinha - 1, 5).getValues();
  for (var r = 0; r < dados.length; r++) {
    var cod = String(dados[r][0] || '').trim();
    if (cod) {
      mapa[cod] = {
        linha: r + 2,
        url: String(dados[r][3] || '').trim(),
        status: String(dados[r][4] || '').trim()
      };
    }
  }
  return mapa;
}

function gravarOuAtualizarLinhaPlanilha_(sheet, mapa, item, urlPublica, statusTexto) {
  var linhaValores = [item.codigo, 'FORMS', item.tituloForm, urlPublica, statusTexto];
  if (mapa[item.codigo]) {
    sheet.getRange(mapa[item.codigo].linha, 1, 1, 5).setValues([linhaValores]);
    mapa[item.codigo].url = urlPublica;
    mapa[item.codigo].status = statusTexto;
  } else {
    sheet.appendRow(linhaValores);
    mapa[item.codigo] = {
      linha: sheet.getLastRow(),
      url: urlPublica,
      status: statusTexto
    };
  }
}

function notificarUsuario_(titulo, mensagem) {
  Logger.log(titulo + '\n' + mensagem);
  try {
    SpreadsheetApp.getUi().alert(titulo, mensagem, SpreadsheetApp.getUi().ButtonSet.OK);
  } catch (e) {
    // Executado fora da UI da planilha
  }
}

// ======================= CATÁLOGO COMPLETO (94 FORMS • 100% MÚLTIPLA ESCOLHA) =======================

var CATALOGO_FORMS_8ANO = [
  {
    "codigo": "L01-C01-M01-02",
    "livro": 1,
    "capitulo": 1,
    "referencia": "Livro 1 • Grupo 1 • Módulos 1 e 2",
    "tituloBloco": "Construções geométricas",
    "tituloForm": "[CMAT • 8EF] L01 • C01 • M01-02 — Tarefa: Construções geométricas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8a",
        "texto": "A figura do exercício no livro didático representa um cubo com as retas r, s e t traçadas sobre suas arestas. Qual é a posição relativa ocupada pelo par de retas r e s?",
        "opcoes": [
          "Paralelas",
          "Concorrentes (perpendiculares)",
          "Coincidentes",
          "Reversas"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8b",
        "texto": "Observando a figura do cubo no livro didático com as retas r, s e t, qual é a posição relativa ocupada pelo par de retas r e t?",
        "opcoes": [
          "Paralelas",
          "Concorrentes (perpendiculares)",
          "Coincidentes",
          "Reversas"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8c",
        "texto": "Observando a figura do cubo no livro didático com as retas r, s e t, qual é a posição relativa ocupada pelo par de retas t e s?",
        "opcoes": [
          "Paralelas",
          "Reversas",
          "Concorrentes (perpendiculares)",
          "Coincidentes"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9",
        "texto": "Os pontos P, Q e R não são colineares. Ao traçar todas as retas possíveis passando por dois desses pontos, qual figura plana fechada é determinada pelos segmentos entre eles?",
        "opcoes": [
          "Quadrado",
          "Retângulo",
          "Losango",
          "Triângulo"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10a",
        "texto": "Na figura do exercício no livro didático, que apresenta as retas r, s, t e u, qual par de retas representa retas paralelas?",
        "opcoes": [
          "r e t",
          "r e s",
          "t e u",
          "s e u"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10b",
        "texto": "Na mesma figura do exercício no livro didático, com as retas r, s, t e u, quais são todos os pares de retas concorrentes?",
        "opcoes": [
          "r e s; r e t; s e u",
          "r e t; r e u; s e t; s e u",
          "r e t; r e u; s e t; s e u; t e u",
          "r e s; t e u"
        ],
        "correta": 2,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L01-C02-M03",
    "livro": 1,
    "capitulo": 2,
    "referencia": "Livro 1 • Grupo 1 • Módulo 3",
    "tituloBloco": "Introdução aos números racionais",
    "tituloForm": "[CMAT • 8EF] L01 • C02 • M03 — Tarefa: Introdução aos números racionais",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Analise a afirmação: \"Todo número natural é um número racional.\" Ela é verdadeira ou falsa, e qual justificativa está correta?",
        "opcoes": [
          "Verdadeira, pois todo número natural pode ser escrito como fração com denominador 1 (por exemplo, 5 = 5/1).",
          "Falsa, pois números naturais não podem ser escritos na forma de fração.",
          "Falsa, pois o zero é natural, mas não pertence ao conjunto dos racionais.",
          "Verdadeira, pois todo número racional é obrigatoriamente positivo."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Analise a afirmação: \"Todo número racional é um número inteiro.\" Ela é verdadeira ou falsa, e qual justificativa está correta?",
        "opcoes": [
          "Verdadeira, pois toda fração equivale a um número inteiro.",
          "Verdadeira, pois o conjunto dos inteiros contém todos os números decimais.",
          "Falsa, pois números negativos não fazem parte dos números racionais.",
          "Falsa, pois existem números racionais não inteiros, como 1/2 (ou 0,5)."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Qual é a forma de fração irredutível do número racional 0,4?",
        "opcoes": [
          "4/10",
          "2/5",
          "1/4",
          "4/9"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Qual é a forma de fração irredutível do número racional 0,06?",
        "opcoes": [
          "3/5",
          "6/100",
          "3/50",
          "1/6"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Qual é a forma de fração irredutível do número racional 1,5?",
        "opcoes": [
          "3/2",
          "15/10",
          "2/3",
          "5/2"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Qual é a forma de fração irredutível do número racional –1,22?",
        "opcoes": [
          "–122/100",
          "–61/100",
          "–11/9",
          "–61/50"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Um estudante transformou um número decimal para a forma de fração com denominador 12, escrevendo ?/12 = 0,75, mas o numerador ficou borrado. Qual deve ser o número borrado no numerador?",
        "opcoes": [
          "6",
          "8",
          "9",
          "16",
          "90"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C02-M04-05",
    "livro": 1,
    "capitulo": 2,
    "referencia": "Livro 1 • Grupo 1 • Módulos 4 e 5",
    "tituloBloco": "Geratriz da dízima",
    "tituloForm": "[CMAT • 8EF] L01 • C02 • M04-05 — Tarefa: Geratriz da dízima",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6",
        "texto": "Se a = 0,6060... e b = 1,4545..., qual é o valor de a + b em sua forma fracionária irredutível?",
        "opcoes": [
          "205/99",
          "68/33",
          "67/33",
          "206/100"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "A fração geratriz do número 0,454545... é:",
        "opcoes": [
          "25/99",
          "5/11",
          "7/33",
          "9/20",
          "4/9"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C02-M06",
    "livro": 1,
    "capitulo": 2,
    "referencia": "Livro 1 • Grupo 1 • Módulo 6",
    "tituloBloco": "Representação geométrica dos números racionais",
    "tituloForm": "[CMAT • 8EF] L01 • C02 • M06 — Tarefa: Representação geométrica dos números racionais",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Qual número completa corretamente a igualdade |–2/5| = ?",
        "opcoes": [
          "2/5",
          "–2/5",
          "5/2",
          "–5/2"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Qual número completa corretamente a igualdade |+0,3| = ?",
        "opcoes": [
          "–0,3",
          "3",
          "0,3",
          "0,03"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4c",
        "texto": "Qual número completa corretamente a igualdade |–0,5757...| = ?",
        "opcoes": [
          "–0,5757...",
          "0,57",
          "–0,57",
          "0,5757..."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4d",
        "texto": "Qual número completa corretamente a igualdade |+3/7| = ?",
        "opcoes": [
          "–3/7",
          "3/7",
          "7/3",
          "–7/3"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5",
        "texto": "O inverso do valor absoluto do número –6 é:",
        "opcoes": [
          "1/6",
          "1,6",
          "–6",
          "+6",
          "–1/6"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C02-M07",
    "livro": 1,
    "capitulo": 2,
    "referencia": "Livro 1 • Grupo 1 • Módulo 7",
    "tituloBloco": "Sequências numéricas ou de figuras",
    "tituloForm": "[CMAT • 8EF] L01 • C02 • M07 — Tarefa: Sequências numéricas ou de figuras",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Descubra a lei de formação da sequência (1, 8, 27, 64, ...). Quais são os dois próximos números?",
        "opcoes": [
          "125 e 216",
          "81 e 100",
          "100 e 144",
          "128 e 256"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Descubra a lei de formação da sequência (1, 1, 2, 3, 5, 8, 13, ...). Quais são os dois próximos números?",
        "opcoes": [
          "18 e 26",
          "20 e 33",
          "21 e 34",
          "21 e 35"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Uma sequência numérica é formada a partir do número 0,5 e aumenta de cinco em cinco centésimos. Então, o terceiro número dessa sequência será:",
        "opcoes": [
          "0,6",
          "1,5",
          "0,06",
          "0,51",
          "0,55"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C03-M08-09",
    "livro": 1,
    "capitulo": 3,
    "referencia": "Livro 1 • Grupo 1 • Módulos 8 e 9",
    "tituloBloco": "π e o perímetro da circunferência",
    "tituloForm": "[CMAT • 8EF] L01 • C03 • M08-09 — Tarefa: π e o perímetro da circunferência",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Admitindo π = 3,14, qual é o comprimento de uma circunferência cujo raio mede 30 m?",
        "opcoes": [
          "94,2 m",
          "188,4 m",
          "376,8 m",
          "2 826 m"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Admitindo π = 3,14, qual é o comprimento de uma circunferência cujo diâmetro mede 8 m?",
        "opcoes": [
          "12,56 m",
          "50,24 m",
          "200,96 m",
          "25,12 m"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "A pista de treinamento de um atleta tem a forma de um círculo de comprimento igual a 800 m e, bem no meio desse círculo, há um bebedouro. Qual é a menor distância aproximada que o atleta deve percorrer, a partir da pista, para alcançar o bebedouro? (Adote π = 3,14.)",
        "opcoes": [
          "127,39 m",
          "254,78 m",
          "400,00 m",
          "63,69 m"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Qual das alternativas apresenta dois profissionais que utilizam cálculos envolvendo o valor de π em seu trabalho?",
        "opcoes": [
          "Revisor ortográfico e tradutor de textos literários",
          "Historiador de documentos antigos e bibliotecário",
          "Engenheiro civil (cálculo de tubulações e estruturas circulares) e arquiteto (projetos com arcos e cúpulas)",
          "Psicólogo clínico e fonoaudiólogo"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Jorge tem uma bicicleta, e o pneu dela tem um diâmetro total de 70 cm. Ele instalou um mecanismo que conta o número de voltas que o pneu dá após um deslocamento. Nesse caso, considerando-se π ≈ 3,14, quantos metros a bicicleta terá percorrido após exatamente 10 giros do pneu?",
        "opcoes": [
          "21,98 m",
          "43,96 m",
          "2,198 m",
          "2 198 m",
          "4,396 m"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C03-M10",
    "livro": 1,
    "capitulo": 3,
    "referencia": "Livro 1 • Grupo 1 • Módulo 10",
    "tituloBloco": "Raiz quadrada",
    "tituloForm": "[CMAT • 8EF] L01 • C03 • M10 — Tarefa: Raiz quadrada",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4",
        "texto": "A figura representada no livro didático é composta de cinco quadrados justapostos cujas áreas estão indicadas na legenda (9 m², 36 m², dois de 81 m² e 225 m²). Qual é o perímetro total da figura?",
        "opcoes": [
          "168 m",
          "141 m",
          "96 m",
          "114 m"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5",
        "texto": "Um terreno quadrado será cercado com uma cerca de arame. Serão, ao todo, 5 fios de arame, e a cerca fechará todo o terreno. Se a área da região a ser cercada é de 484 m², quantos metros de arame, no mínimo, serão necessários?",
        "opcoes": [
          "88 m",
          "110 m",
          "440 m",
          "605 m",
          "1 210 m"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C03-M11-12",
    "livro": 1,
    "capitulo": 3,
    "referencia": "Livro 1 • Grupo 1 • Módulos 11 e 12",
    "tituloBloco": "Extraindo raízes",
    "tituloForm": "[CMAT • 8EF] L01 • C03 • M11-12 — Tarefa: Extraindo raízes",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Faça uso da decomposição em fatores primos e simplifique o radical √216. Qual resultado se obtém?",
        "opcoes": [
          "6√6",
          "3√6",
          "6√3",
          "36√6"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Faça uso da decomposição em fatores primos e simplifique o radical ∛2 700. Qual resultado se obtém?",
        "opcoes": [
          "30∛3",
          "3∛100",
          "9∛10",
          "10∛27"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Faça uso da decomposição em fatores primos para analisar o radical ⁵√1 140. Qual das afirmações a seguir está correta?",
        "opcoes": [
          "Pode ser simplificado para 2⁵√45.",
          "Pode ser simplificado para 3⁵√20.",
          "Como 1 140 = 2² · 3 · 5 · 19 e nenhum fator tem expoente maior ou igual a 5, o radical já está na forma mais simples (⁵√1 140).",
          "Pode ser simplificado para 5⁵√19."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7d",
        "texto": "Faça uso da decomposição em fatores primos e simplifique o radical √375. Qual resultado se obtém?",
        "opcoes": [
          "15√5",
          "25√15",
          "3√25",
          "5√15"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Rafael sabia que o volume de um grande reservatório de água em forma de cubo era de 3 000 m³. Para determinar a medida de cada uma das arestas desse cubo, ele decidiu calcular ∛3 000. Considerando que ∛3 ≈ 1,44, a medida de cada aresta é de aproximadamente:",
        "opcoes": [
          "7,2 m",
          "144 m",
          "2,88 m",
          "14,4 m",
          "10,08 m"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C03-M13-15",
    "livro": 1,
    "capitulo": 3,
    "referencia": "Livro 1 • Grupo 1 • Módulos 13 a 15",
    "tituloBloco": "Teorema de Pitágoras",
    "tituloForm": "[CMAT • 8EF] L01 • C03 • M13-15 — Tarefa: Teorema de Pitágoras",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Calcule a medida da diagonal d de um retângulo cujos lados medem 5 m e 3 m.",
        "opcoes": [
          "√34 m",
          "8 m",
          "4 m",
          "√15 m"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Calcule a medida da diagonal d de um retângulo cujos lados medem 20 m e 9 m.",
        "opcoes": [
          "29 m",
          "√481 m",
          "√319 m",
          "√180 m"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "Na figura do exercício no livro didático, os quadrados B e C estão construídos sobre os catetos de um triângulo retângulo e o quadrado A está construído sobre a hipotenusa. Sabendo que a área de B é igual a 1 296 m² e a de C é igual a 729 m², qual é a área do quadrado A?",
        "opcoes": [
          "567 m²",
          "1 925 m²",
          "2 025 m²",
          "2 125 m²"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 11 — Avaliação Nacional",
        "texto": "Uma torre usada para antena de rádio será instalada em uma área rural. Para auxiliar em sua sustentação, serão usados cabos de aço. A altura da torre, que é perpendicular ao solo, mede 28 m, e a distância entre a sua base e o ponto B de fixação do cabo ao solo mede 21 m, conforme mostrado na figura do livro. Nesse caso, o comprimento x do cabo que une os pontos A e B deverá ser de:",
        "opcoes": [
          "7√2 m",
          "49 m",
          "35 m",
          "25 m",
          "7 m"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Qual é a medida aproximada da hipotenusa de um triângulo retângulo em que os catetos medem 5 cm e 9 cm?",
        "opcoes": [
          "14,0 cm",
          "7,5 cm",
          "11,6 cm",
          "10,3 cm"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C04-M16",
    "livro": 1,
    "capitulo": 4,
    "referencia": "Livro 1 • Grupo 1 • Módulo 16",
    "tituloBloco": "Propriedades das operações ℝ",
    "tituloForm": "[CMAT • 8EF] L01 • C04 • M16 — Tarefa: Propriedades das operações ℝ",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Qual propriedade das operações em ℝ está exemplificada na igualdade √3 + (–√3) = (–√3) + √3 = 0?",
        "opcoes": [
          "Existência do elemento oposto (ou simétrico) da adição",
          "Propriedade distributiva da multiplicação",
          "Existência do elemento neutro da multiplicação",
          "Propriedade associativa da adição"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Qual propriedade das operações em ℝ está exemplificada na igualdade –5 – 1/7 + 0,5 + 1/7 = –5 – 1/7 + 1/7 + 0,5?",
        "opcoes": [
          "Propriedade associativa da multiplicação",
          "Propriedade comutativa da adição",
          "Existência do elemento neutro da adição",
          "Propriedade distributiva"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Qual propriedade das operações em ℝ está exemplificada na igualdade 2 · (5 · 17) = (2 · 5) · 17?",
        "opcoes": [
          "Propriedade comutativa da multiplicação",
          "Propriedade distributiva da multiplicação",
          "Propriedade associativa da multiplicação",
          "Existência do elemento inverso da multiplicação"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "O que afirma a propriedade comutativa da adição em ℝ?",
        "opcoes": [
          "Somar zero a qualquer número real não altera seu valor.",
          "O modo de agrupar três parcelas altera a soma.",
          "Todo número real somado ao seu oposto resulta em 1.",
          "A ordem das parcelas não altera a soma (a + b = b + a)."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "O que afirma a propriedade comutativa da multiplicação em ℝ?",
        "opcoes": [
          "A ordem dos fatores não altera o produto (a · b = b · a).",
          "Multiplicar qualquer número real por zero resulta no próprio número.",
          "A multiplicação sempre resulta em um número maior que os fatores.",
          "A ordem dos fatores inverte o sinal do produto."
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C04-M17",
    "livro": 1,
    "capitulo": 4,
    "referencia": "Livro 1 • Grupo 1 • Módulo 17",
    "tituloBloco": "Potenciação: expoente negativo e fracionário",
    "tituloForm": "[CMAT • 8EF] L01 • C04 • M17 — Tarefa: Potenciação: expoente negativo e fracionário",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8a",
        "texto": "Calcule o valor da expressão 2⁻³ + 3⁻².",
        "opcoes": [
          "1/17",
          "17/72",
          "–17",
          "5/36"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8b",
        "texto": "Calcule o valor da expressão 2^(1/2) · 2^(5/2).",
        "opcoes": [
          "4",
          "6",
          "8",
          "16"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9",
        "texto": "Um cientista desenvolvia um cálculo e chegou à potência 2^(7/3). Seu valor é equivalente ao valor de:",
        "opcoes": [
          "∛14",
          "∛49",
          "2∛2",
          "4∛2",
          "4∛4"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L01-C04-M18",
    "livro": 1,
    "capitulo": 4,
    "referencia": "Livro 1 • Grupo 1 • Módulo 18",
    "tituloBloco": "Notação científica",
    "tituloForm": "[CMAT • 8EF] L01 • C04 • M18 — Tarefa: Notação científica",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6",
        "texto": "Qual é, em notação científica, a distância, em km, que a luz percorre em 10 minutos, sabendo que 1 minuto = 60 segundos, 10 minutos = 600 segundos e a velocidade da luz é 300 000 km/s?",
        "opcoes": [
          "1,8 · 10⁶ km",
          "1,8 · 10⁷ km",
          "18 · 10⁷ km",
          "1,8 · 10⁸ km"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Existe uma diversidade de unidades de medida em virtude de se usar unidades mais adequadas a cada situação. Por exemplo, é mais conveniente dizer que a distância entre as cidades de São Paulo e Brasília é de aproximadamente 1 000 km do que dizer que é de 1 000 000 000 mm, embora sejam duas medidas equivalentes. Pensando nessa ideia, um estudante verificou que o comprimento de certa bactéria é de 2 µm (dois micrômetros), sendo 1 µm = 0,000 001 m. Tentando escrever esse mesmo comprimento em quilômetros, ele chegou à medida de 0,000 000 002 km, que, em notação científica, deve ser escrita como:",
        "opcoes": [
          "2 · 10⁸ km",
          "2 · 10⁹ km",
          "2 · 10⁻⁸ km",
          "2 · 10⁻⁹ km",
          "2 · 10⁻¹⁰ km"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L02-C05-M19-20",
    "livro": 2,
    "capitulo": 5,
    "referencia": "Livro 2 • Grupo 2 • Módulos 19 e 20",
    "tituloBloco": "Área de figuras planas",
    "tituloForm": "[CMAT • 8EF] L02 • C05 • M19-20 — Tarefa: Área de figuras planas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 9",
        "texto": "Um jardineiro está fazendo um jardim com canteiros de formato geométrico. Para cada metro quadrado, é usado 0,5 kg de adubo, e cada quadradinho do esquema apresentado no livro equivale a 2 m² do formato real. Quantos quilogramas de adubo o jardineiro usará para plantar nos canteiros destacados na figura?",
        "opcoes": [
          "18 kg",
          "27 kg",
          "36 kg",
          "54 kg"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10 — OBMEP",
        "texto": "Juliana desenhou, em uma folha de papel, um retângulo de 12 cm de comprimento e 10 cm de largura. Ela escolheu um ponto P no interior do retângulo e recortou os triângulos sombreados, conforme a figura do livro. Com esses triângulos, ela montou o quadrilátero da direita. Qual é a área do quadrilátero?",
        "opcoes": [
          "58 cm²",
          "60 cm²",
          "64 cm²",
          "66 cm²",
          "70 cm²"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Um terreno tem a forma de um trapézio cujas bases medem 18 m e 12 m, e a altura mede 10 m. Qual é a área total desse terreno?",
        "opcoes": [
          "120 m²",
          "135 m²",
          "150 m²",
          "300 m²"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Quantos pisos quadrados com 50 cm de lado são necessários para cobrir uma região quadrada com 1 m² de área?",
        "opcoes": [
          "4 pisos",
          "2 pisos",
          "8 pisos",
          "20 pisos"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L02-C05-M21-22",
    "livro": 2,
    "capitulo": 5,
    "referencia": "Livro 2 • Grupo 2 • Módulos 21 e 22",
    "tituloBloco": "Volume e capacidade",
    "tituloForm": "[CMAT • 8EF] L02 • C05 • M21-22 — Tarefa: Volume e capacidade",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8",
        "texto": "Certo dia, um garoto estava ansioso esperando encher uma piscina em sua casa. Seu pai usou uma mangueira de água, enquanto o garoto imaginou que, se usasse um balde, poderia enchê-la mais rapidamente. Ele sabe que as dimensões internas da piscina são 3 m de largura, 4 m de comprimento e 1 m de profundidade. Se a capacidade do balde é de 10 litros, quantas vezes ele deveria despejar água na piscina com seu balde cheio, estando ela inicialmente vazia?",
        "opcoes": [
          "120 vezes",
          "600 vezes",
          "1 200 vezes",
          "12 000 vezes"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Para a realização de um trabalho de terraplanagem, será necessário retirar um volume de terra que corresponde ao prisma de base triangular retangular mostrado na figura do livro, com catetos medindo 20 m e 60 m e comprimento de 50 m. O volume de terra retirado, de acordo com as medidas dadas, é de:",
        "opcoes": [
          "60 000 m³",
          "30 000 m³",
          "3 000 m³",
          "1 500 m³",
          "65 m³"
        ],
        "correta": 1,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L02-C06-M23-24",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 23 e 24",
    "tituloBloco": "Polinômios",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M23-24 — Tarefa: Polinômios",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 11a",
        "texto": "Qual binômio representa o custo total de x ingressos de teatro custando 25 reais cada um e y ingressos custando 20 reais cada um?",
        "opcoes": [
          "20x + 25y",
          "45xy",
          "25x − 20y",
          "25x + 20y"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11b",
        "texto": "Qual binômio representa a soma da área de um quadrado com lado de medida x e um retângulo com comprimento de medida y e largura de medida z?",
        "opcoes": [
          "x² + yz",
          "2x + yz",
          "x² + y + z",
          "4x + 2yz"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11c",
        "texto": "Qual binômio representa a diferença, nesta ordem, entre a área de um retângulo de medidas a e b e um paralelogramo com base medindo x e altura medindo y?",
        "opcoes": [
          "xy − ab",
          "ab − xy",
          "ab + xy",
          "2ab − xy"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11d",
        "texto": "Qual binômio representa a quantidade restante ao se retirar, de um total de 60 laranjas, dois pacotes contendo x laranjas cada um?",
        "opcoes": [
          "60 − x",
          "2x − 60",
          "60 − 2x",
          "60 + 2x"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12a",
        "texto": "Simplifique o polinômio: 3x + 8y − x + 7y.",
        "opcoes": [
          "4x + 15y",
          "2x + y",
          "3x + 15y",
          "2x + 15y"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12b",
        "texto": "Simplifique o polinômio: −5x² + 4x − 6x + 9x².",
        "opcoes": [
          "4x² − 2x",
          "14x² − 2x",
          "4x² + 10x",
          "−4x² − 2x"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12c",
        "texto": "Simplifique o polinômio: −x²y + 5xy² + 9xy² − 3x²y.",
        "opcoes": [
          "−4x²y + 4xy²",
          "−4x²y + 14xy²",
          "−2x²y + 14xy²",
          "4x²y − 14xy²"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12d",
        "texto": "Simplifique o polinômio: 3ab + 7a + 8b + 9ab − 11a − 5b.",
        "opcoes": [
          "12ab + 4a + 3b",
          "12ab − 4a − 3b",
          "12ab − 4a + 3b",
          "6ab − 4a + 3b"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13",
        "texto": "A figura do livro mostra um retângulo de lados x e y do qual será retirada uma região quadrada de lado a. A região que sobra, destacada em verde, terá área dada pelo polinômio:",
        "opcoes": [
          "xy − a",
          "xy − a²",
          "xy − 4a",
          "x + y − a²",
          "2x + 2y − 4a"
        ],
        "correta": 1,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L02-C06-M25-26",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 25 e 26",
    "tituloBloco": "Adição de polinômios",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M25-26 — Tarefa: Adição de polinômios",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Considere os polinômios A = 4a³ + a² + 2a + 4 e B = 6a³ − 2a² + 3a − 8. Qual é o resultado da adição A + B?",
        "opcoes": [
          "10a³ + a² + 5a − 4",
          "10a³ − a² + 5a + 12",
          "2a³ − a² + 5a − 4",
          "10a³ − a² + 5a − 4"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Considere os polinômios A = 4a³ + a² + 2a + 4 e C = −7a³ + 3a² − 5a − 7. Qual é o resultado da adição A + C?",
        "opcoes": [
          "−3a³ + 4a² − 3a − 3",
          "−3a³ + 4a² + 3a − 3",
          "11a³ + 4a² − 3a − 3",
          "−3a³ − 2a² − 3a − 11"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4c",
        "texto": "Considere os polinômios B = 6a³ − 2a² + 3a − 8 e C = −7a³ + 3a² − 5a − 7. Qual é o resultado da adição B + C?",
        "opcoes": [
          "−a³ − a² − 2a − 15",
          "−a³ + a² − 2a − 15",
          "a³ + a² − 2a − 1",
          "−a³ + a² + 8a − 15"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5 — Avaliação Nacional",
        "texto": "Um terreno na forma irregular será cercado, conforme a figura apresentada no livro, cujos lados medem 3x, (x + a), (x + 2a), 2a e (2x + a). O total de cerca que será utilizado é igual ao perímetro da figura dada. O perímetro é dado pelo polinômio:",
        "opcoes": [
          "13x",
          "13a",
          "7x + 5a",
          "6x + 7a",
          "7x + 6a"
        ],
        "correta": 4,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L02-C06-M27-28",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 27 e 28",
    "tituloBloco": "Subtração de polinômios",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M27-28 — Tarefa: Subtração de polinômios",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Calcule a diferença entre os polinômios: (a³ + ab + b²) − (2a³ − 4ab + 3b²).",
        "opcoes": [
          "−a³ − 3ab − 2b²",
          "3a³ + 5ab − 2b²",
          "−a³ + 5ab − 2b²",
          "−a³ + 5ab + 4b²"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Calcule a diferença entre os polinômios: (2/3 a + 0,5b) − (20 − 3/2 a − 1,7b).",
        "opcoes": [
          "−(5/6)a + 2,2b − 20",
          "(13/6)a − 1,2b − 20",
          "(13/6)a + 2,2b + 20",
          "(13/6)a + 2,2b − 20"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Calcule a diferença entre os polinômios: (a⁴ + 8a³ + a²) − (a⁴ − a³ − a²).",
        "opcoes": [
          "9a³ + 2a²",
          "7a³",
          "2a⁴ + 9a³ + 2a²",
          "9a³ − 2a²"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Calcule a diferença entre os polinômios: (1,5a³ − 1/5 ab − b) − (3b − 1/2 ab + a³).",
        "opcoes": [
          "0,5a³ − 0,7ab − 4b",
          "0,5a³ + 0,3ab − 4b",
          "2,5a³ + 0,3ab − 4b",
          "0,5a³ + 0,3ab + 2b"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Considerando A = 4x² − 6x + 2, B = 7x² − 5x − 3 e C = x² − 3x, qual é o polinômio, em sua forma simplificada, equivalente à expressão A − (B − C)?",
        "opcoes": [
          "−2x² − 4x − 1",
          "2x² − 4x + 5",
          "−2x² − 4x + 5",
          "−2x² + 4x + 5"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Ao calcular a diferença P − Q entre os polinômios P e Q, um estudante encontrou como diferença o polinômio T = 2x² − 6x + 2. Se P = 3x² + 5x − 1, e o cálculo do estudante está correto, então Q deve ser:",
        "opcoes": [
          "x² − x + 1",
          "5x² − x + 1",
          "x² + 11x + 1",
          "x² + 11x − 3",
          "5x² − 11x − 1"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L02-C06-M29-30",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 29 e 30",
    "tituloBloco": "Multiplicação de monômio por polinômio",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M29-30 — Tarefa: Multiplicação de monômio por polinômio",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Determine o polinômio que representa o volume do paralelepípedo reto-retângulo cujas dimensões são (x + 6), 3x e 3x.",
        "opcoes": [
          "9x³ + 54x",
          "6x³ + 36x²",
          "9x² + 54x",
          "9x³ + 54x²"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Determine o polinômio que representa o volume do paralelepípedo reto-retângulo cujas dimensões são (2x + 8), 2x e 2x.",
        "opcoes": [
          "8x³ + 32x²",
          "8x³ + 8x²",
          "4x³ + 32x²",
          "8x³ + 16x²"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4c",
        "texto": "Determine o polinômio que representa o volume do paralelepípedo reto-retângulo cujas dimensões são 5x, 2x e (x + 13).",
        "opcoes": [
          "7x³ + 91x²",
          "10x³ + 130x²",
          "10x³ + 13x²",
          "10x² + 130x"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4d",
        "texto": "Determine o polinômio que representa o volume do paralelepípedo reto-retângulo cujas dimensões são 6x, 4x e (x + 1).",
        "opcoes": [
          "10x³ + 10x²",
          "24x³ + 1",
          "24x³ + 24x²",
          "24x² + 24x"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5 — Avaliação Nacional",
        "texto": "Um arquiteto está desenvolvendo um projeto de reservatório de água em forma de bloco retangular. De acordo com seus estudos, dada uma medida x qualquer, as três dimensões internas do reservatório são dadas por (4x − 1), x² e 2x. O volume desse reservatório será dado pela expressão:",
        "opcoes": [
          "8x⁴ − 1",
          "8x³ − 1",
          "8x³ − 2x³",
          "8x⁴ − 2x³",
          "x² + 6x − 1"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L02-C06-M31-32",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 31 e 32",
    "tituloBloco": "Multiplicação de polinômio por polinômio",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M31-32 — Tarefa: Multiplicação de polinômio por polinômio",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Desenvolva e simplifique a expressão com polinômios: (x − y) · (x + 2) + (x + y) · (x − 2).",
        "opcoes": [
          "2x² + 4y",
          "2x² − 2xy − 4y",
          "2x² − 4x",
          "2x² − 4y"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Desenvolva e simplifique a expressão com polinômios: (a + b) · (a + 2) − (a − b) · (a − 2).",
        "opcoes": [
          "4a + 2ab",
          "2a² + 4a + 2ab",
          "4a + 4b",
          "2a + 2ab"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5 — Avaliação Nacional",
        "texto": "No estudo das medidas de um bloco retangular, adotou-se uma medida x como padrão. Com base nessa medida, considerou-se que o comprimento desse bloco mede o triplo de x, a altura mede 2 unidades a menos que x e a largura mede 2 unidades a mais que o dobro da medida x. O polinômio que representa o volume desse sólido é dado por:",
        "opcoes": [
          "6x³ + 6x² − 12x",
          "6x³ − 6x² − 12x",
          "x³ − x² − 12x",
          "−9x² − 12x",
          "−9x² − 6x"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L02-C06-M33-34",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 33 e 34",
    "tituloBloco": "Divisão de polinômio por monômio",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M33-34 — Tarefa: Divisão de polinômio por monômio",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Considere os polinômios A = 18x⁵ − 27x⁴, B = 3x³ e C = −9x. Calcule e simplifique a expressão A ÷ B − C.",
        "opcoes": [
          "6x² − 18x",
          "6x²",
          "6x² + 18x",
          "6x³"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Considere os polinômios A = 18x⁵ − 27x⁴, B = 3x³ e C = −9x. Calcule e simplifique a expressão B + A ÷ C.",
        "opcoes": [
          "2x⁴ + 6x³",
          "−2x⁴",
          "−2x⁴ + 6x³",
          "−2x⁴ − 6x³"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Considere os polinômios A = 18x⁵ − 27x⁴, B = 3x³ e C = −9x. Calcule e simplifique a expressão A ÷ C ÷ B.",
        "opcoes": [
          "(2/3)x − 1",
          "−(2/3)x − 1",
          "−2x + 3",
          "−(2/3)x + 1"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "O volume de um aquário em forma de um paralelepípedo retângulo é a²bc + ab²c + abc², e ab e c são o comprimento e a largura, respectivamente. A medida da altura do aquário é:",
        "opcoes": [
          "a",
          "b",
          "c",
          "a + b + c",
          "abc"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L02-C06-M35-36",
    "livro": 2,
    "capitulo": 6,
    "referencia": "Livro 2 • Grupo 2 • Módulos 35 e 36",
    "tituloBloco": "Divisão de polinômio por polinômio",
    "tituloForm": "[CMAT • 8EF] L02 • C06 • M35-36 — Tarefa: Divisão de polinômio por polinômio",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 3a",
        "texto": "Considere os polinômios A = x² + 5x − 6 e B = x − 1. Qual é o quociente e o resto na divisão A ÷ B?",
        "opcoes": [
          "Quociente: x + 6 e Resto: 0",
          "Quociente: x − 6 e Resto: 0",
          "Quociente: x + 4 e Resto: −2",
          "Quociente: x + 6 e Resto: −12"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 3b",
        "texto": "Considere os polinômios A = x² + 5x − 6 e C = x + 4. Qual é o quociente e o resto na divisão A ÷ C?",
        "opcoes": [
          "Quociente: x + 1 e Resto: −2",
          "Quociente: x + 1 e Resto: −10",
          "Quociente: x + 9 e Resto: −42",
          "Quociente: x − 1 e Resto: −10"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4 — Avaliação Nacional",
        "texto": "O volume de um paralelepípedo reto-retângulo é representado pelo polinômio V = 4x³ − 12x² + 19x − 15, e sua altura é representada pelo polinômio h = 2x − 3. Portanto, o polinômio que representa a área da base é:",
        "opcoes": [
          "4x² − 6x + 10",
          "2x² − 3x + 5",
          "4x² + 6x + 10",
          "2x² + 3x − 5",
          "8x⁴ − 36x + 70x² − 87x + 45"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L03-C07-M37-38",
    "livro": 3,
    "capitulo": 7,
    "referencia": "Livro 3 • Grupo 3 • Módulos 37 e 38",
    "tituloBloco": "Construção de ângulos e polígonos",
    "tituloForm": "[CMAT • 8EF] L03 • C07 • M37-38 — Tarefa: Construção de ângulos e polígonos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4",
        "texto": "Para construir um ângulo de 30° utilizando apenas régua e compasso, qual é o procedimento geométrico correto?",
        "opcoes": [
          "Construir primeiro um ângulo de 60° (com arcos de mesma abertura) e, em seguida, traçar sua bissetriz.",
          "Construir um ângulo de 90° e dividi-lo ao meio com a bissetriz.",
          "Construir um ângulo de 45° e subtrair um ângulo de 15° com o transferidor.",
          "Traçar uma circunferência e dividi-la em 6 partes iguais, obtendo diretamente ângulos de 30°."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5 — Avaliação Nacional",
        "texto": "Um professor de Educação Física realizou uma pesquisa com seus alunos sobre preferência por tipo de esporte, obtendo os seguintes percentuais em relação ao total de votos: Futebol (40%), Basquete (25%) e Vôlei (35%). Ele pretende construir um gráfico de setores com base nessas informações. Nesse caso, o setor referente ao basquete deverá apresentar um ângulo central com medida de:",
        "opcoes": [
          "25°",
          "35°",
          "90°",
          "126°",
          "144°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Silvana dividiu uma circunferência em seis setores congruentes e uniu consecutivamente os seis pontos obtidos sobre ela para formar um hexágono regular. Nessa construção, cada ângulo central e cada ângulo interno do hexágono regular medem, respectivamente:",
        "opcoes": [
          "30° e 150°",
          "60° e 120°",
          "45° e 135°",
          "72° e 108°"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Observe, no livro didático, o esquema de 7 passos para a construção de um hexágono regular usando compasso, régua e esquadro de 60°. Qual alternativa descreve corretamente a sequência das construções realizadas?",
        "opcoes": [
          "Traçar um quadrado inscrito, marcar seus pontos médios com o esquadro e unir os seis vértices.",
          "Traçar a circunferência, desenhar três cordas paralelas com a régua e unir suas extremidades.",
          "Traçar a circunferência de centro O (1), traçar um diâmetro (2), usar o esquadro de 60° apoiado no diâmetro para traçar outros dois diâmetros passando por O (3 a 6) e unir os 6 pontos obtidos na circunferência (7).",
          "Traçar a circunferência de centro O (1), traçar dois diâmetros perpendiculares (2 a 4), dividir apenas um quadrante com o esquadro (5 e 6) e ligar os pontos (7)."
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Na construção do hexágono regular com compasso, régua e esquadro de 60°, por que o traçado de três diâmetros formando ângulos de 60° entre si no centro O garante a obtenção de um polígono regular?",
        "opcoes": [
          "Porque a soma dos ângulos internos de qualquer polígono é igual a 360°.",
          "Porque o esquadro de 60° garante que todos os lados do hexágono tenham medida igual ao diâmetro.",
          "Porque cada diâmetro divide a circunferência em três arcos iguais de 120°.",
          "Porque os três diâmetros dividem os 360° da volta completa em 6 ângulos centrais congruentes de 60°, gerando 6 lados e 6 ângulos internos congruentes."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L03-C07-M39-40",
    "livro": 3,
    "capitulo": 7,
    "referencia": "Livro 3 • Grupo 3 • Módulos 39 e 40",
    "tituloBloco": "Tempo e grau – A base 60",
    "tituloForm": "[CMAT • 8EF] L03 • C07 • M39-40 — Tarefa: Tempo e grau – A base 60",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7",
        "texto": "Um policial rodoviário pretende verificar qual é a velocidade de um carro em certo trecho da estrada. Para isso, ele fez duas marcações no asfalto distantes 200 m entre si e verificou que o carro percorreu esse trecho em 5 segundos. Qual era a velocidade média desse veículo em km/h?",
        "opcoes": [
          "40 km/h",
          "72 km/h",
          "120 km/h",
          "144 km/h"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Um grupo de atletas participou de uma prova de triátlon composta por três modalidades ininterruptas: natação, ciclismo e corrida. Ricardo registrou 25min49s na natação, 1h18min43s no ciclismo e 48min12s na corrida; Breno registrou 26min19s na natação, 1h16min51s no ciclismo e 50min7s na corrida. Qual foi a diferença no tempo total entre os atletas Ricardo e Breno após a conclusão das três modalidades?",
        "opcoes": [
          "1min3s",
          "2min47s",
          "33 s",
          "3 s",
          "57 s"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L03-C07-M41-42",
    "livro": 3,
    "capitulo": 7,
    "referencia": "Livro 3 • Grupo 3 • Módulos 41 e 42",
    "tituloBloco": "Ângulos formados pelo cruzamento de retas",
    "tituloForm": "[CMAT • 8EF] L03 • C07 • M41-42 — Tarefa: Ângulos formados pelo cruzamento de retas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 1",
        "texto": "Na figura do livro didático, os pontos A, C e B são colineares, ou seja, pertencem a uma mesma reta, e os dois ângulos adjacentes com vértice em C medem 10y e 5y – 30°. Nessas condições, y deve medir:",
        "opcoes": [
          "6°",
          "10°",
          "14°",
          "40°",
          "140°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "A figura do livro didático mostra três retas concorrentes, duas a duas, com ângulos indicados de 40°, 130° e um ângulo reto. Quais são as medidas dos ângulos â, b̂ e ĉ, respectivamente?",
        "opcoes": [
          "â = 90°, b̂ = 40° e ĉ = 50°",
          "â = 90°, b̂ = 50° e ĉ = 40°",
          "â = 80°, b̂ = 40° e ĉ = 50°",
          "â = 90°, b̂ = 40° e ĉ = 130°"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Na figura do item (a) do livro didático, sem usar o transferidor, quais são os valores de x, y e z, respectivamente?",
        "opcoes": [
          "x = 47°, y = 133° e z = 72°",
          "x = 133°, y = 47° e z = 108°",
          "x = 133°, y = 47° e z = 72°",
          "x = 143°, y = 47° e z = 108°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Na figura do item (b) do livro didático, sem usar o transferidor, quais são os valores de x, y e z, respectivamente?",
        "opcoes": [
          "x = 87°, y = 31° e z = 23°",
          "x = 261°, y = 62° e z = 23°",
          "x = 261°, y = 31° e z = 23°",
          "x = 279°, y = 31° e z = 36°"
        ],
        "correta": 2,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L03-C07-M43-45",
    "livro": 3,
    "capitulo": 7,
    "referencia": "Livro 3 • Grupo 3 • Módulos 43 a 45",
    "tituloBloco": "Retas paralelas interceptadas por uma transversal",
    "tituloForm": "[CMAT • 8EF] L03 • C07 • M43-45 — Tarefa: Retas paralelas interceptadas por uma transversal",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 9",
        "texto": "Com base nas informações apresentadas na figura do livro didático, em que r // s, qual é a medida do ângulo x?",
        "opcoes": [
          "50°",
          "60°",
          "70°",
          "90°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "Sem usar o transferidor, determine o valor de x na figura do livro didático, sabendo que a // b.",
        "opcoes": [
          "20°",
          "60°",
          "100°",
          "80°"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 11 — Avaliação Nacional",
        "texto": "Um marceneiro está desenvolvendo um novo modelo de estante com prateleiras horizontais paralelas entre si e tábuas de suporte inclinadas, conforme o esboço no livro didático. Considerando que cada tábua representa uma reta, assinale a única alternativa que pode representar uma realidade sobre os ângulos x e y.",
        "opcoes": [
          "Os ângulos x e y são alternos internos e, caso x = 132°, teremos y = 58°.",
          "Os ângulos x e y são correspondentes e, caso x = 114°, teremos y = 56°.",
          "Os ângulos x e y são colaterais internos e, caso x = 121°, teremos y = 59°.",
          "Os ângulos x e y são correspondentes e, caso x = 138°, teremos y = 52°.",
          "Os ângulos x e y são colaterais internos e, caso x = 137°, teremos y = 53°."
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Certo ângulo obtido no cruzamento de duas retas paralelas cortadas por uma transversal mede 43°. Em relação a ele, um segundo ângulo de medida x é colateral externo. Qual é a medida de x?",
        "opcoes": [
          "137°",
          "43°",
          "47°",
          "147°"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13",
        "texto": "Considerando que r // s e a // b na figura do livro didático, qual é a medida do ângulo x?",
        "opcoes": [
          "20°",
          "70°",
          "110°",
          "140°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 14",
        "texto": "Na figura do livro didático, com r // s, dois ângulos colaterais internos medem x – 10° e 3x + 30°. Quais são as medidas desses dois ângulos assinalados?",
        "opcoes": [
          "40° e 140°",
          "20° e 160°",
          "30° e 150°",
          "50° e 130°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 15",
        "texto": "Quando duas retas paralelas foram interceptadas por uma reta transversal, formaram-se dois ângulos colaterais internos. Um deles tem medida x, e o outro mede 10° a mais que o quádruplo de x. Qual é a medida de cada um desses ângulos?",
        "opcoes": [
          "36° e 144°",
          "32° e 148°",
          "38° e 142°",
          "34° e 146°"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L03-C08-M46-49",
    "livro": 3,
    "capitulo": 8,
    "referencia": "Livro 3 • Grupo 3 • Módulos 46 a 49",
    "tituloBloco": "Triângulos e propriedades",
    "tituloForm": "[CMAT • 8EF] L03 • C08 • M46-49 — Tarefa: Triângulos e propriedades",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 16",
        "texto": "Para se desenhar um triângulo retângulo com um de seus ângulos internos medindo 30°, quanto deve medir o outro ângulo agudo?",
        "opcoes": [
          "60°",
          "30°",
          "45°",
          "90°"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 17",
        "texto": "Se as medidas dos três ângulos internos de um triângulo forem números primos (em graus), então uma delas certamente será 2°. Qual justificativa explica corretamente essa afirmação e apresenta um exemplo válido?",
        "opcoes": [
          "Porque 2 é o menor número natural; exemplo: 2°, 88° e 90°.",
          "Porque a soma dos ângulos internos é 180° (par) e a soma de três números ímpares é sempre ímpar, exigindo o único primo par (2); exemplo: 2°, 5° e 173°.",
          "Porque todo triângulo possui pelo menos um ângulo par; exemplo: 2°, 4° e 174°.",
          "Porque a soma dos ângulos internos é divisível por 3; exemplo: 2°, 3° e 175°."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 18",
        "texto": "Em um triângulo TEU, dois ângulos internos dos vértices T e E medem t̂ = 4x + 10° e ê = x + 5°. Se o ângulo externo do vértice U mede 95°, quanto medem os ângulos t̂ e ê, respectivamente?",
        "opcoes": [
          "64° e 31°",
          "70° e 25°",
          "74° e 21°",
          "80° e 15°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 19",
        "texto": "Determine a medida do ângulo x no triângulo ABC representado na figura do livro didático.",
        "opcoes": [
          "24°",
          "30°",
          "44°",
          "36°"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 20",
        "texto": "Determine a medida do ângulo x indicado na figura do livro didático, sabendo que r // s.",
        "opcoes": [
          "120°",
          "30°",
          "60°",
          "150°"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 21 — OBMEP",
        "texto": "Na figura do livro didático, quanto vale x?",
        "opcoes": [
          "6°",
          "12°",
          "18°",
          "20°",
          "24°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 22 — Avaliação Nacional",
        "texto": "O esboço presente no livro didático mostra o início do projeto de um telhado realizado por um engenheiro. De acordo com as medidas dadas na figura, será correto concluir que a medida x é de:",
        "opcoes": [
          "75°",
          "105°",
          "135°",
          "150°",
          "195°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 23 — Avaliação Nacional",
        "texto": "A vista frontal do telhado de uma casa que está sendo projetada tem os contornos do madeiramento com base na figura do livro didático. Do exposto na figura, a medida x deve ser de:",
        "opcoes": [
          "21°",
          "31°",
          "45°",
          "59°",
          "69°"
        ],
        "correta": 1,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L03-C08-M50-52",
    "livro": 3,
    "capitulo": 8,
    "referencia": "Livro 3 • Grupo 3 • Módulos 50 a 52",
    "tituloBloco": "Construção de triângulos",
    "tituloForm": "[CMAT • 8EF] L03 • C08 • M50-52 — Tarefa: Construção de triângulos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8",
        "texto": "Para construir, com régua e transferidor, um triângulo TUV no qual VU = 6,5 cm, VT = 5 cm e V̂ = 40°, qual sequência de passos é geometricamente correta?",
        "opcoes": [
          "Traçar VU = 6,5 cm, marcar o ângulo de 40° no vértice U, marcar UT = 5 cm e ligar T a V.",
          "Traçar VU = 6,5 cm, posicionar o transferidor em V para marcar um ângulo de 40°, traçar o segmento VT = 5 cm sobre o lado do ângulo e unir T a U.",
          "Traçar VU = 6,5 cm e VT = 5 cm colineares e depois girar VT em 40° em torno de U.",
          "Traçar TU = 5 cm, marcar 40° no ponto médio de TU e traçar VU = 6,5 cm."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9",
        "texto": "Ao construir com régua e transferidor um triângulo FGH no qual HG = 8 cm, Ĥ = 25° e Ĝ = 35°, qual será a medida do terceiro ângulo F̂ e a classificação desse triângulo quanto aos ângulos?",
        "opcoes": [
          "F̂ = 60°; triângulo acutângulo.",
          "F̂ = 90°; triângulo retângulo.",
          "F̂ = 120°; triângulo obtusângulo.",
          "F̂ = 130°; triângulo obtusângulo."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "Para construir um triângulo com régua e compasso a partir de três segmentos dados de medidas a, b e c — sem medi-los com a régua —, como se determina a posição do terceiro vértice após transportar o segmento de medida a para uma reta?",
        "opcoes": [
          "Marcando o ponto médio do segmento a e levantando uma perpendicular de comprimento b.",
          "Traçando duas retas paralelas ao segmento a com distâncias b e c.",
          "Usando a régua para estimar um ângulo de 60° em cada extremidade do segmento a.",
          "Traçando, com o compasso, um arco de raio b centrado em uma extremidade de a e um arco de raio c centrado na outra extremidade; o ponto de interseção dos arcos é o terceiro vértice."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L03-C08-M53-54",
    "livro": 3,
    "capitulo": 8,
    "referencia": "Livro 3 • Grupo 3 • Módulos 53 e 54",
    "tituloBloco": "Existência de um triângulo",
    "tituloForm": "[CMAT • 8EF] L03 • C08 • M53-54 — Tarefa: Existência de um triângulo",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7",
        "texto": "É possível existir um triângulo que tenha seus lados medindo 2,3 cm, 17 mm e 6,5 cm?",
        "opcoes": [
          "Não, pois 17 mm = 1,7 cm e a soma dos dois lados menores (2,3 cm + 1,7 cm = 4,0 cm) é menor que o maior lado (6,5 cm).",
          "Sim, pois 2,3 + 17 = 19,3, que é maior que 6,5.",
          "Sim, pois todos os três valores são positivos e diferentes entre si.",
          "Não, pois não é possível converter milímetros para centímetros em problemas de triângulos."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Em uma extensa área, três antenas de comunicação serão instaladas nos pontos D, E e F, formando os vértices de uma região triangular. Definiu-se que FE = 12 km e FD = 15 km. Para que as antenas continuem associadas aos vértices de um triângulo, a distância entre os pontos D e E deve variar em qual intervalo de medida?",
        "opcoes": [
          "Entre 0 km e 27 km (0 km < DE < 27 km).",
          "Entre 3 km e 27 km (3 km < DE < 27 km).",
          "Entre 3 km e 15 km (3 km < DE < 15 km).",
          "Entre 12 km e 27 km (12 km < DE < 27 km)."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Verifique se é possível construir um triângulo cujos lados meçam 45 cm, 18 cm e 23 cm.",
        "opcoes": [
          "Sim, pois 45 + 18 = 63 cm é maior que 23 cm.",
          "Sim, pois a diferença 45 – 18 = 27 cm é maior que 23 cm.",
          "Não, pois a soma dos dois lados menores (18 cm + 23 cm = 41 cm) é menor que o maior lado (45 cm).",
          "Não, pois o triângulo só existe quando os três lados têm medidas pares."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Verifique se é possível construir um triângulo cujos lados meçam 69 cm, 33 cm e 36 cm.",
        "opcoes": [
          "Sim, pois 33 cm + 36 cm = 69 cm satisfaz exatamente a condição de existência.",
          "Sim, pois 69 cm + 33 cm > 36 cm e 69 cm + 36 cm > 33 cm.",
          "Não, pois 33 cm + 36 cm = 67 cm, que é menor que 69 cm.",
          "Não, pois 33 cm + 36 cm = 69 cm é igual ao maior lado, e para existir triângulo a soma dos dois lados menores deve ser estritamente maior que o terceiro."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9c",
        "texto": "Verifique se é possível construir um triângulo cujos lados meçam 31 cm, 32 cm e 33 cm.",
        "opcoes": [
          "Sim, pois a soma das medidas dos dois lados menores (31 cm + 32 cm = 63 cm) é maior que a medida do maior lado (33 cm).",
          "Não, pois três números consecutivos nunca podem formar os lados de um triângulo.",
          "Não, pois a diferença entre os lados é muito pequena (apenas 1 cm).",
          "Sim, mas somente se o triângulo for retângulo."
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C09-M55-56",
    "livro": 4,
    "capitulo": 9,
    "referencia": "Livro 4 • Grupo 4 • Módulos 55 e 56",
    "tituloBloco": "Generalizações – A variável",
    "tituloForm": "[CMAT • 8EF] L04 • C09 • M55-56 — Tarefa: Generalizações – A variável",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Considere a seguinte sequência de operações com um número x: adicione 4 e multiplique a soma por 6. Qual expressão algébrica representa o resultado final?",
        "opcoes": [
          "6 · (x + 4)",
          "6x + 4",
          "4 · (x + 6)",
          "x + 24"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Considere a seguinte sequência de operações com um número a: multiplique por 7 e adicione 4 ao produto. Qual expressão algébrica representa o resultado final?",
        "opcoes": [
          "7 · (a + 4)",
          "7a + 4",
          "4a + 7",
          "11a"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Considere a seguinte sequência de operações com um número n: divida por 2 e subtraia 3 do resultado. Qual expressão algébrica representa o resultado final?",
        "opcoes": [
          "(n − 3)/2",
          "2n − 3",
          "n/2 − 3",
          "n/3 − 2"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7d",
        "texto": "Considere a seguinte sequência de operações com um número y: subtraia 5 e multiplique a diferença por 3. Qual expressão algébrica representa o resultado final?",
        "opcoes": [
          "3y − 5",
          "5 · (y − 3)",
          "y − 15",
          "3 · (y − 5)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7e",
        "texto": "Considere a seguinte sequência de operações com um número z: some-o com seu triplo e multiplique a soma por 5. Qual expressão algébrica, na forma simplificada, representa o resultado final?",
        "opcoes": [
          "20z",
          "15z",
          "8z",
          "5z + 3"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7f",
        "texto": "Considere a seguinte sequência de operações com um número b: eleve-o à terceira potência e adicione 2 ao resultado. Qual expressão algébrica representa o resultado final?",
        "opcoes": [
          "(b + 2)³",
          "b³ + 2",
          "3b + 2",
          "b² + 3"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7g",
        "texto": "Considere a seguinte sequência de operações com um número n: adicione 1 e eleve a soma ao quadrado. Qual expressão algébrica representa o resultado final?",
        "opcoes": [
          "n² + 1",
          "2 · (n + 1)",
          "(n + 1)²",
          "n² + 2"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Em uma brincadeira de adivinhação matemática, propõe-se a seguinte sequência: 'Pense em um número x, multiplique-o por 2, adicione 10 ao produto, divida a soma por 2 e, por fim, subtraia o número pensado inicialmente'. Qual é o resultado final simplificado dessa expressão algébrica?",
        "opcoes": [
          "x + 5",
          "10",
          "2x + 5",
          "5"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9 — OBMEP",
        "texto": "A figura do livro representa parte de uma régua graduada de meio em meio centímetro, onde estão marcados o ponto x e os pontos R, S, T, U e V. Qual deles melhor representa o número 2x + 1?",
        "opcoes": [
          "R",
          "S",
          "T",
          "U",
          "V"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "A fórmula A = [(B + b) · h] / 2 possibilita calcular a área de um trapézio com bases de medidas B e b e altura de medida h. Qual dos conjuntos de medidas a seguir resulta em um trapézio cuja área é 20 m²?",
        "opcoes": [
          "B = 6 m, b = 4 m e h = 4 m",
          "B = 6 m, b = 4 m e h = 2 m",
          "B = 8 m, b = 2 m e h = 8 m",
          "B = 5 m, b = 3 m e h = 4 m"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C09-M57-58",
    "livro": 4,
    "capitulo": 9,
    "referencia": "Livro 4 • Grupo 4 • Módulos 57 e 58",
    "tituloBloco": "Deduzindo fórmulas",
    "tituloForm": "[CMAT • 8EF] L04 • C09 • M57-58 — Tarefa: Deduzindo fórmulas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "Um representante comercial vende determinado produto em caixas de apenas um tipo. Para um de seus clientes, ele informou que o preço de cada caixa é R$ 48,00 e que é preciso pagar pelo frete, no valor de R$ 250,00, independentemente da quantidade de caixas pedidas. Para facilitar seus relatórios, o representante idealizou uma fórmula para fornecer o valor a ser pago pelo cliente, sabendo a quantidade de caixas pedidas. Se ele indicou por P o preço a ser pago pelo cliente e por n a quantidade de caixas contratadas, uma fórmula possível e que fornece corretamente aquilo de que o representante precisa é:",
        "opcoes": [
          "P = 48 · n",
          "P = 48",
          "P = 48 · n + 250",
          "P = 250 · n",
          "P = 250"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Uma caixa de leite com o formato de um bloco retangular tem em sua base um quadrado de lado x e aresta lateral medindo y, conforme a figura e a planificação no livro. Como a caixa é pintada somente por fora, a área total da superfície externa da caixa pode ser expressa por:",
        "opcoes": [
          "x² + 2xy",
          "2x² + 4xy",
          "y² + 2xy",
          "2y² + 4xy",
          "2y² + 2x² + 2xy"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9",
        "texto": "Um reservatório tem 2 000 litros de água e recebe 150 litros de água a cada minuto, sem que seja retirada qualquer quantidade. Qual fórmula indica o volume V de água, em litros, nesse tanque após x minutos?",
        "opcoes": [
          "V = 2 000x + 150",
          "V = 2 000 + 150x",
          "V = 2 000 − 150x",
          "V = 2 150x"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C09-M59-60",
    "livro": 4,
    "capitulo": 9,
    "referencia": "Livro 4 • Grupo 4 • Módulos 59 e 60",
    "tituloBloco": "Propriedades e regularidades, grandezas e medidas",
    "tituloForm": "[CMAT • 8EF] L04 • C09 • M59-60 — Tarefa: Propriedades e regularidades, grandezas e medidas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 9",
        "texto": "Na fórmula da velocidade média v = d / t, considerando uma distância fixa d = 120 km, como se relacionam a velocidade média (v) e o tempo de viagem (t)?",
        "opcoes": [
          "São grandezas diretamente proporcionais: dobrando-se a velocidade, o tempo também dobra.",
          "Não há relação de proporcionalidade entre velocidade e tempo para uma distância fixa.",
          "São grandezas inversamente proporcionais: dobrando-se a velocidade, o tempo se reduz à metade.",
          "São grandezas inversamente proporcionais: dobrando-se a velocidade, o tempo aumenta em 2 horas."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10 — OBMEP",
        "texto": "Na sequência 9, 16, 13, 10, 7, ..., cada termo, a partir do segundo, é a soma de 7 com o algarismo das unidades do termo anterior. Qual é o 2 009º termo da sequência?",
        "opcoes": [
          "9",
          "10",
          "11",
          "13",
          "15"
        ],
        "correta": 4,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Uma grande fábrica tem uma esteira por onde são transportadas algumas peças. A velocidade de uma peça na esteira é de 12 m/min, e ela percorre uma distância total de 90 metros. Nessas condições, qual deve ser o tempo para que a peça percorra essa distância na esteira?",
        "opcoes": [
          "7min5s",
          "7min30s",
          "7min50s",
          "8min30s",
          "8min36s"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "A fórmula da densidade de um corpo é d = m / V. Reescrevendo-a para isolar a variável m (massa), qual é a fórmula obtida e qual é a massa de 800 cm³ de uma substância que tem densidade de 1,5 g/cm³?",
        "opcoes": [
          "m = d / V; massa igual a 1 200 g",
          "m = V / d; massa igual a 533,3 g",
          "m = d · V; massa igual a 801,5 g",
          "m = d · V; massa igual a 1 200 g"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C10-M61-62",
    "livro": 4,
    "capitulo": 10,
    "referencia": "Livro 4 • Grupo 4 • Módulos 61 e 62",
    "tituloBloco": "Diagonais dos polígonos",
    "tituloForm": "[CMAT • 8EF] L04 • C10 • M61-62 — Tarefa: Diagonais dos polígonos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "Gabriela achou interessante a relação que seu professor fez entre o número de apertos de mãos de um grupo de pessoas e a quantidade de lados e diagonais em um polígono convexo. Para fazer um teste sobre o que havia aprendido, desenhou o polígono mostrado no livro. Nele, cada vértice representa uma pessoa de um grupo de sete. Além disso, cada um dos lados do polígono e cada uma de suas diagonais indicam um aperto de mãos dado entre as pessoas desse grupo, sendo que cada uma cumprimenta todas as outras com um único aperto de mãos entre cada par de pessoas. Assim, na figura, temos a representação de um total de nove apertos de mãos, apenas para ilustrar a ideia. Nesse caso, o número total de apertos de mãos que deverá ser dado nesse grupo será:",
        "opcoes": [
          "12",
          "14",
          "21",
          "35",
          "42"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Se um polígono de 6 lados tem 9 diagonais, é correto concluir que um polígono de 12 lados terá 18 diagonais, ou seja, duplicando-se o número de lados, o número de diagonais também se duplica?",
        "opcoes": [
          "Não, pois um polígono de 12 lados possui 54 diagonais, e não 18.",
          "Sim, pois o número de diagonais é diretamente proporcional ao número de lados.",
          "Não, pois um polígono de 12 lados possui 36 diagonais, e não 18.",
          "Não, pois um polígono de 12 lados possui 108 diagonais, e não 18."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Determine o número de diagonais de um polígono convexo de 50 lados.",
        "opcoes": [
          "2 350 diagonais",
          "1 175 diagonais",
          "1 225 diagonais",
          "1 150 diagonais"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Determine o número de diagonais de um polígono convexo de 63 lados.",
        "opcoes": [
          "3 780 diagonais",
          "1 953 diagonais",
          "1 890 diagonais",
          "1 860 diagonais"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "Paula traçou todas as diagonais de um octógono regular (polígono de 8 lados) para criar um desenho geométrico. Quantas diagonais foram traçadas no total?",
        "opcoes": [
          "16 diagonais",
          "24 diagonais",
          "40 diagonais",
          "20 diagonais"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11 — Avaliação Nacional",
        "texto": "Um artista deseja criar um desenho com base em elementos da Geometria. Ele traçará, em uma parede, um polígono convexo de 12 lados e, depois, riscará todas as suas diagonais. Antes, contudo, deseja saber se serão muitas ou poucas diagonais. Se calcular corretamente, ele deverá descobrir que esse polígono tem um total de:",
        "opcoes": [
          "108 diagonais.",
          "60 diagonais.",
          "54 diagonais.",
          "40 diagonais.",
          "36 diagonais."
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C10-M63-64",
    "livro": 4,
    "capitulo": 10,
    "referencia": "Livro 4 • Grupo 4 • Módulos 63 e 64",
    "tituloBloco": "Soma dos ângulos de um polígono",
    "tituloForm": "[CMAT • 8EF] L04 • C10 • M63-64 — Tarefa: Soma dos ângulos de um polígono",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Se a soma dos ângulos internos de um pentágono (5 lados) é 540°, podemos afirmar que a soma dos ângulos internos de um decágono (10 lados) será 1 080°, ou seja, dobrando-se o número de lados de um polígono, a soma de seus ângulos internos também dobra?",
        "opcoes": [
          "Não, pois a soma dos ângulos internos de um decágono é 1 440°, e não 1 080°.",
          "Sim, pois a soma dos ângulos internos é diretamente proporcional ao número de lados.",
          "Não, pois a soma dos ângulos internos de um decágono é 1 800°, e não 1 080°.",
          "Não, pois a soma dos ângulos internos de um decágono é 1 260°, e não 1 080°."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Certo polígono convexo tem 3 600° como soma das medidas de seus ângulos internos. Quantos lados tem esse polígono?",
        "opcoes": [
          "20 lados",
          "22 lados",
          "18 lados",
          "24 lados"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Determine a soma das medidas dos ângulos internos de um octógono (8 lados).",
        "opcoes": [
          "900°",
          "1 440°",
          "1 080°",
          "1 260°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Determine a soma das medidas dos ângulos internos de um eneágono (9 lados).",
        "opcoes": [
          "1 080°",
          "1 440°",
          "1 620°",
          "1 260°"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Determine a soma das medidas dos ângulos internos de um pentadecágono (15 lados).",
        "opcoes": [
          "2 340°",
          "2 700°",
          "2 160°",
          "2 520°"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7d",
        "texto": "Determine a soma das medidas dos ângulos internos de um icoságono (20 lados).",
        "opcoes": [
          "3 600°",
          "3 240°",
          "3 060°",
          "3 420°"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Sabendo que um polígono de 30 lados tem 5 040° de soma dos ângulos internos, determine, por meio de uma única operação, a soma dos ângulos internos de um polígono de 31 lados.",
        "opcoes": [
          "5 400°",
          "5 140°",
          "5 220°",
          "5 320°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Determine o número de lados de um polígono convexo cuja soma dos ângulos internos seja 2 520°.",
        "opcoes": [
          "14 lados",
          "15 lados",
          "18 lados",
          "16 lados"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Determine o número de lados de um polígono convexo cuja soma dos ângulos internos seja 4 320°.",
        "opcoes": [
          "26 lados",
          "24 lados",
          "25 lados",
          "28 lados"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9c",
        "texto": "Determine o número de lados de um polígono convexo cuja soma dos ângulos internos seja 5 400°.",
        "opcoes": [
          "30 lados",
          "32 lados",
          "28 lados",
          "34 lados"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9d",
        "texto": "Determine o número de lados de um polígono convexo cuja soma dos ângulos internos seja 7 380°.",
        "opcoes": [
          "41 lados",
          "42 lados",
          "43 lados",
          "45 lados"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "Felipe desenhou com o auxílio de régua um heptágono convexo. Depois, usando um transferidor, procurou determinar a medida dos ângulos externos desse polígono, comparando a soma dessas medidas com a soma indicada na aula de Matemática. Se suas medidas estiverem corretas, a soma que ele deverá encontrar é:",
        "opcoes": [
          "180°",
          "360°",
          "540°",
          "720°",
          "900°"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C10-M65-67",
    "livro": 4,
    "capitulo": 10,
    "referencia": "Livro 4 • Grupo 4 • Módulos 65 a 67",
    "tituloBloco": "Ângulos internos e externos dos polígonos regulares",
    "tituloForm": "[CMAT • 8EF] L04 • C10 • M65-67 — Tarefa: Ângulos internos e externos dos polígonos regulares",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 11",
        "texto": "Certo polígono regular tem cada um de seus ângulos externos medindo 45°. Qual é o número de diagonais desse polígono?",
        "opcoes": [
          "8 diagonais",
          "16 diagonais",
          "24 diagonais",
          "20 diagonais"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Observe o mosaico no livro, formado por pentágonos regulares e um losango destacado. Quais são as medidas dos ângulos internos desse losango?",
        "opcoes": [
          "144°, 144°, 36° e 36°",
          "108°, 108°, 72° e 72°",
          "120°, 120°, 60° e 60°",
          "135°, 135°, 45° e 45°"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 13a",
        "texto": "Determine a medida de cada ângulo interno de um polígono regular de 12 lados.",
        "opcoes": [
          "144°",
          "150°",
          "135°",
          "160°"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13b",
        "texto": "Determine a medida de cada ângulo interno de um polígono regular de 40 lados.",
        "opcoes": [
          "170°",
          "162°",
          "171°",
          "172°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13c",
        "texto": "Determine a medida de cada ângulo interno de um polígono regular de 45 lados.",
        "opcoes": [
          "170°",
          "171°",
          "174°",
          "172°"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13d",
        "texto": "Determine a medida de cada ângulo interno de um polígono regular de 60 lados.",
        "opcoes": [
          "174°",
          "172°",
          "175°",
          "176°"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 14 — Avaliação Nacional",
        "texto": "Uma empresa especializada em móveis planejados foi contratada para montar o projeto de uma mesa de reuniões que será usada na área administrativa de uma indústria. A ideia é que o tampo da mesa seja na forma de um decágono regular, conforme mostra a figura do livro. Assim, cada pessoa ocupará um dos lados da mesa, em um total de 10 pessoas acomodadas. Para executar o projeto, será necessário conhecer a medida de cada ângulo interno dessa figura, que é de:",
        "opcoes": [
          "144°",
          "140°",
          "126°",
          "108°",
          "36°"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 15",
        "texto": "Um polígono regular tem cada ângulo externo medindo 30° e cada lado medindo 2 cm. Quantos lados tem esse polígono e qual é o seu perímetro?",
        "opcoes": [
          "10 lados e perímetro de 20 cm",
          "12 lados e perímetro de 24 cm",
          "15 lados e perímetro de 30 cm",
          "6 lados e perímetro de 12 cm"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C11-M68",
    "livro": 4,
    "capitulo": 11,
    "referencia": "Livro 4 • Grupo 4 • Módulo 68",
    "tituloBloco": "Cálculo algébrico",
    "tituloForm": "[CMAT • 8EF] L04 • C11 • M68 — Tarefa: Cálculo algébrico",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Multiplique os polinômios (x² + 2x) · (3x² − x), indicando o produto em sua forma mais simples.",
        "opcoes": [
          "3x⁴ + 7x³ − 2x²",
          "3x⁴ − 5x³ − 2x²",
          "3x⁴ + 5x³ − 2x²",
          "3x⁴ + 5x³ + 2x²"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Multiplique os polinômios (6x³ − 2x²) · (x − 1), indicando o produto em sua forma mais simples.",
        "opcoes": [
          "6x⁴ − 4x³ + 2x²",
          "6x⁴ − 8x³ − 2x²",
          "6x⁴ + 8x³ + 2x²",
          "6x⁴ − 8x³ + 2x²"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5 — Avaliação Nacional",
        "texto": "Em um jogo disputado entre alunos de uma turma de 8º ano, um competidor retirava um cartão de um monte que indicava um produto de polinômios. Um dos cartões sorteados mostrava: (3x² − 2) · (x² − x + 1). O competidor deveria, então, indicar o resultado dessa multiplicação de polinômios em sua forma simplificada no menor tempo possível. Considerando o cartão mostrado, o resultado esperado para essa multiplicação será:",
        "opcoes": [
          "3x⁴ − 2x² + 2x − 2",
          "−3x³ + 4x² − 2x − 2",
          "−3x³ + 4x² + 2x − 2",
          "3x⁴ − 3x³ + x² − 2x − 2",
          "3x⁴ − 3x³ + x² + 2x − 2"
        ],
        "correta": 4,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C11-M69",
    "livro": 4,
    "capitulo": 11,
    "referencia": "Livro 4 • Grupo 4 • Módulo 69",
    "tituloBloco": "Quadrado da soma de dois termos",
    "tituloForm": "[CMAT • 8EF] L04 • C11 • M69 — Tarefa: Quadrado da soma de dois termos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Faça uso do quadrado da soma de dois termos e indique o trinômio equivalente a (8 + y)².",
        "opcoes": [
          "64 + 16y + y²",
          "64 + 8y + y²",
          "16 + 16y + y²",
          "64 + y²"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Faça uso do quadrado da soma de dois termos e indique o trinômio equivalente a (4xy + 9)².",
        "opcoes": [
          "16x²y² + 36xy + 81",
          "16x²y² + 72xy + 81",
          "8x²y² + 72xy + 81",
          "16x²y² + 72xy + 18"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4c",
        "texto": "Faça uso do quadrado da soma de dois termos e indique o trinômio equivalente a (5x² + y/3)².",
        "opcoes": [
          "25x⁴ + 5x²y/3 + y²/9",
          "10x⁴ + 10x²y/3 + y²/9",
          "25x⁴ + 10x²y/3 + y²/9",
          "25x⁴ + 10x²y/3 + y²/6"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4d",
        "texto": "Faça uso do quadrado da soma de dois termos e indique o trinômio equivalente a (x/2 + 1/5)².",
        "opcoes": [
          "x²/4 + x/10 + 1/25",
          "x²/2 + x/5 + 1/25",
          "x²/4 + 2x/5 + 1/25",
          "x²/4 + x/5 + 1/25"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Observe o primeiro quadrado da figura no livro, cujo lado mede (a + 3b). Qual opção apresenta a área desse quadrado na forma de potência e na forma de trinômio?",
        "opcoes": [
          "(a + 3b)² = a² + 6ab + 9b²",
          "(a + 3b)² = a² + 3ab + 9b²",
          "(a + 3b)² = a² + 6ab + 3b²",
          "(a + 3b)² = a² + 9b²"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Observe o segundo quadrado da figura no livro, cujo lado mede (4m + 3y). Qual opção apresenta a área desse quadrado na forma de potência e na forma de trinômio?",
        "opcoes": [
          "(4m + 3y)² = 16m² + 12my + 9y²",
          "(4m + 3y)² = 16m² + 24my + 9y²",
          "(4m + 3y)² = 8m² + 24my + 6y²",
          "(4m + 3y)² = 16m² + 9y²"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6 — Avaliação Nacional",
        "texto": "A figura no livro mostra um retângulo de a metros de comprimento e b metros de largura. Se (a + b)² = 121 e a² + b² = 85, a área desse retângulo, em m², é:",
        "opcoes": [
          "36",
          "18",
          "9",
          "8",
          "4"
        ],
        "correta": 1,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L04-C11-M70",
    "livro": 4,
    "capitulo": 11,
    "referencia": "Livro 4 • Grupo 4 • Módulo 70",
    "tituloBloco": "Quadrado da diferença de dois termos",
    "tituloForm": "[CMAT • 8EF] L04 • C11 • M70 — Tarefa: Quadrado da diferença de dois termos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Determine o trinômio obtido no desenvolvimento do quadrado da diferença (4 − m)².",
        "opcoes": [
          "16 − 4m + m²",
          "16 − 8m − m²",
          "16 − 8m + m²",
          "8 − 8m + m²"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Determine o trinômio obtido no desenvolvimento do quadrado da diferença (3ab − 2)².",
        "opcoes": [
          "9a²b² − 6ab + 4",
          "9a²b² − 12ab − 4",
          "6a²b² − 12ab + 4",
          "9a²b² − 12ab + 4"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Determine o trinômio obtido no desenvolvimento do quadrado da diferença (3x³ − y/4)².",
        "opcoes": [
          "9x⁶ − 3x³y/2 + y²/16",
          "9x⁶ − 3x³y/4 + y²/16",
          "9x⁶ − 3x³y/2 − y²/16",
          "6x⁶ − 3x³y/2 + y²/8"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Determine o trinômio obtido no desenvolvimento do quadrado da diferença (x/4 − 1/3)².",
        "opcoes": [
          "x²/16 − x/12 + 1/9",
          "x²/16 − x/6 + 1/9",
          "x²/16 − x/6 − 1/9",
          "x²/8 − x/6 + 1/6"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Aplicando os casos de produtos notáveis, desenvolva e simplifique a expressão (x + 3)² + (x − 2)².",
        "opcoes": [
          "2x² + 10x + 13",
          "2x² + 2x + 5",
          "2x² + 2x + 13",
          "2x² − 2x + 13"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Aplicando os casos de produtos notáveis, desenvolva e simplifique a expressão (ab − 1)² + 2 · (ab − 1)².",
        "opcoes": [
          "3a²b² − 2ab + 3",
          "3a²b² − 6ab − 3",
          "2a²b² − 4ab + 2",
          "3a²b² − 6ab + 3"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "Calculando corretamente o quadrado da diferença dado por (6x − y/4)², deve-se obter o polinômio:",
        "opcoes": [
          "12x² − 3xy + y²/8",
          "36x² − 3xy + y²/16",
          "36x² − 3xy − y²/16",
          "6x² − 3xy + y²/4",
          "36x² − y²/16"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C11-M71",
    "livro": 4,
    "capitulo": 11,
    "referencia": "Livro 4 • Grupo 4 • Módulo 71",
    "tituloBloco": "Produto da soma pela diferença de dois termos",
    "tituloForm": "[CMAT • 8EF] L04 • C11 • M71 — Tarefa: Produto da soma pela diferença de dois termos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Desenvolva o produto (9 − m) · (9 + m).",
        "opcoes": [
          "81 − m²",
          "81 + m²",
          "18 − m²",
          "81 − 18m + m²"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Desenvolva o produto (ab − 3c) · (ab + 3c).",
        "opcoes": [
          "a²b² − 6c²",
          "a²b² − 9c²",
          "a²b² + 9c²",
          "a²b² − 6abc + 9c²"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Desenvolva o produto (x³ + 2) · (x³ − 2).",
        "opcoes": [
          "x⁹ − 4",
          "x⁶ + 4",
          "x⁶ − 4",
          "x⁵ − 4"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Desenvolva o produto (x² + 0,5) · (x² − 0,5).",
        "opcoes": [
          "x⁴ − 2,5",
          "x⁴ + 0,25",
          "x⁴ − 0,5",
          "x⁴ − 0,25"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5e",
        "texto": "Desenvolva o produto (x⁴ + 10) · (x⁴ − 10).",
        "opcoes": [
          "x⁸ − 100",
          "x¹⁶ − 100",
          "x⁸ − 20",
          "x⁸ + 100"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5f",
        "texto": "Desenvolva o produto (0,01 + x²) · (0,01 − x²).",
        "opcoes": [
          "0,001 − x⁴",
          "0,0001 − x⁴",
          "0,02 − x⁴",
          "0,0001 + x⁴"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Utilizando o produto da soma pela diferença de dois termos (como em 21 · 19 = (20 + 1) · (20 − 1) = 400 − 1 = 399), calcule o produto 18 · 22.",
        "opcoes": [
          "398",
          "404",
          "396",
          "392"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Utilizando o produto da soma pela diferença de dois termos, calcule o produto 31 · 29.",
        "opcoes": [
          "901",
          "891",
          "889",
          "899"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Utilizando o produto da soma pela diferença de dois termos, calcule o produto 41 · 39.",
        "opcoes": [
          "1 599",
          "1 601",
          "1 589",
          "1 499"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6d",
        "texto": "Utilizando o produto da soma pela diferença de dois termos, calcule o produto 49 · 51.",
        "opcoes": [
          "2 501",
          "2 499",
          "2 489",
          "2 399"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6e",
        "texto": "Utilizando o produto da soma pela diferença de dois termos, calcule o produto 101 · 99.",
        "opcoes": [
          "9 909",
          "10 001",
          "9 999",
          "9 991"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L04-C11-M72",
    "livro": 4,
    "capitulo": 11,
    "referencia": "Livro 4 • Grupo 4 • Módulo 72",
    "tituloBloco": "Produto da forma (x + a)·(x + b)",
    "tituloForm": "[CMAT • 8EF] L04 • C11 • M72 — Tarefa: Produto da forma (x + a)·(x + b)",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4",
        "texto": "Considere um quadrado que tenha seus lados medindo x metros. Esse quadrado teve a base aumentada em y metros e a altura aumentada em z metros, sendo y e z números naturais, conforme mostra a figura do livro. Com isso, a nova área será dada pela expressão (x² + 9x + 20) m². Com base nessa expressão, quais são os valores de y e z?",
        "opcoes": [
          "2 m e 10 m (ou 10 m e 2 m)",
          "3 m e 6 m (ou 6 m e 3 m)",
          "1 m e 20 m (ou 20 m e 1 m)",
          "5 m e 4 m (ou 4 m e 5 m)"
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L05-C12-M73-74",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulos 73 e 74",
    "tituloBloco": "Fatoração",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M73-74 — Tarefa: Fatoração",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8",
        "texto": "Muitas embalagens de papelão utilizadas para transporte de mercadorias têm a forma de um paralelepípedo reto-retângulo. Essas caixas, depois de vazias, podem ser desmontadas e levadas para reciclagem. Uma dessas caixas, com dimensões 10, 2x e x, está representada na figura 1 do livro, e a figura 2 mostra essa caixa após ser desmontada. A expressão algébrica, na forma fatorada, que representa a área total da figura 2 é:",
        "opcoes": [
          "4x(x + 60)",
          "2x(x + 15)",
          "4x(x + 15)",
          "2x(x + 10)",
          "2x(x + 5)"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Escreva a expressão algébrica 8x² + 5xy − 10x³ em sua forma fatorada, colocando o fator comum em evidência.",
        "opcoes": [
          "x(8x + 5y − 10x²)",
          "x²(8 + 5y − 10x)",
          "2x(4x + 5y − 5x²)",
          "x(8x² + 5y − 10x)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Escreva a expressão algébrica 15a²b⁴ − 25a³b² em sua forma fatorada, colocando o fator comum em evidência.",
        "opcoes": [
          "5ab²(3b² − 5a²)",
          "5a²b²(3b² − 5a)",
          "5a²b²(3b − 5a)",
          "15a²b²(b² − 5a)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9c",
        "texto": "Escreva a expressão algébrica 18x³y⁴ − 24x²y³ em sua forma fatorada, colocando o fator comum em evidência.",
        "opcoes": [
          "6xy³(3x²y − 4x)",
          "6x²y³(3xy − 6)",
          "6x²y³(3xy − 4)",
          "3x²y³(6xy − 4)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9d",
        "texto": "Escreva a expressão algébrica 11abc + 22a²b²c² − 33a³b³c³ em sua forma fatorada, colocando o fator comum em evidência.",
        "opcoes": [
          "11abc(2abc − 3a²b²c²)",
          "11abc(1 + 2abc − 3a³b³c³)",
          "11a²b²c²(1 + 2 − 3abc)",
          "11abc(1 + 2abc − 3a²b²c²)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9e",
        "texto": "Escreva a expressão algébrica 26x²y²z − 39x³y²z − 52x²y³z em sua forma fatorada, colocando o fator comum em evidência.",
        "opcoes": [
          "13x²y²z(2 − 3x − 4y)",
          "13x²y²z(2 − 3x + 4y)",
          "13xyz(2x − 3x² − 4y²)",
          "13x²y²z(2x − 3x − 4y)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9f",
        "texto": "Escreva a expressão algébrica 18a³b⁴c − 9a²b²c em sua forma fatorada, colocando o fator comum em evidência.",
        "opcoes": [
          "9a²b²c(2ab²)",
          "9a²b²c(2ab² − 1)",
          "9a²b²c(2a²b² − 1)",
          "9abc(2a²b³ − 1)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10 — Avaliação Nacional",
        "texto": "Em uma gincana escolar, um professor mostrava para integrantes das equipes um cartão contendo a expressão algébrica 6x³y + 18x⁴y³. A equipe que apresentasse primeiro uma forma fatorada correta dessa expressão ganharia 20 pontos. Nesse caso, ganhará essa pontuação a equipe que primeiro apresentar qual expressão?",
        "opcoes": [
          "6x³y(1 + 4xy³)",
          "6x³y(1 + 4xy²)",
          "6x³y(y + 3xy³)",
          "6x³y(1 + 3xy²)",
          "6x³y(1 + 3xy³)"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C12-M75",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulo 75",
    "tituloBloco": "Fatoração por agrupamento",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M75 — Tarefa: Fatoração por agrupamento",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Fatore o polinômio 11x + 11y + ax + ay fazendo uso da fatoração por agrupamento.",
        "opcoes": [
          "(x + a)(11 + y)",
          "(x − y)(11 + a)",
          "(x + y)(11 + a)",
          "11a(x + y)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Fatore o polinômio 6x + 6y + 6z + mx + my + mz fazendo uso da fatoração por agrupamento.",
        "opcoes": [
          "6m(x + y + z)",
          "(x + y + z)(6 − m)",
          "(x + y + m)(6 + z)",
          "(x + y + z)(6 + m)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Fatore o polinômio 7y − 7 + 9y² − 9y + by − b fazendo uso da fatoração por agrupamento.",
        "opcoes": [
          "(y − 1)(7 + 9y + b)",
          "(y + 1)(7 + 9y + b)",
          "(y − 1)(7 − 9y + b)",
          "(y − 1)(7 + 9y² + b)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7d",
        "texto": "Fatore o polinômio x³ + x² + a + ax fazendo uso da fatoração por agrupamento.",
        "opcoes": [
          "(x + a)(x² + 1)",
          "(x + 1)(x² + a)",
          "(x − 1)(x² + a)",
          "(x² + 1)(x + a)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7e",
        "texto": "Fatore o polinômio 6xy + 18y + 11x + 33 fazendo uso da fatoração por agrupamento.",
        "opcoes": [
          "(x + 11)(6y + 3)",
          "(x − 3)(6y + 11)",
          "(x + 3)(6y + 11)",
          "(x + 3)(6y − 11)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7f",
        "texto": "Fatore o polinômio 15 + 3ab − 5x − xab fazendo uso da fatoração por agrupamento.",
        "opcoes": [
          "(5 − ab)(3 − x)",
          "(5 + ab)(3 + x)",
          "(3 + ab)(5 − x)",
          "(5 + ab)(3 − x)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8a",
        "texto": "Faça uso da fatoração por agrupamento e resolva a expressão numérica 14 · 7 + 14 · 3 − 4 · 3 − 4 · 7.",
        "opcoes": [
          "100",
          "140",
          "180",
          "70"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8b",
        "texto": "Faça uso da fatoração por agrupamento e resolva a expressão numérica 32 · 21 + 32 · 9 − 2 · 21 − 2 · 9.",
        "opcoes": [
          "600",
          "900",
          "960",
          "1 020"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C12-M76",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulo 76",
    "tituloBloco": "Diferença entre dois quadrados",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M76 — Tarefa: Diferença entre dois quadrados",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Fatore o polinômio (x − 7)² − 25 usando a diferença entre dois quadrados e simplifique cada fator obtido.",
        "opcoes": [
          "(x + 2)(x − 12)",
          "(x − 2)(x + 12)",
          "(x − 2)(x − 12)",
          "(x − 12)(x − 12)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Fatore o polinômio (3a + 1)² − a² usando a diferença entre dois quadrados e simplifique cada fator obtido.",
        "opcoes": [
          "(4a + 1)(2a − 1)",
          "(3a + 1)(2a + 1)",
          "(4a − 1)(2a + 1)",
          "(4a + 1)(2a + 1)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4c",
        "texto": "Fatore o polinômio a² − (b + 2)² usando a diferença entre dois quadrados e simplifique cada fator obtido.",
        "opcoes": [
          "(a + b + 2)(a − b − 2)",
          "(a + b + 2)(a − b + 2)",
          "(a + b − 2)(a − b − 2)",
          "(a − b + 2)(a − b − 2)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4d",
        "texto": "Fatore o polinômio (10x + 2)² − 9x² usando a diferença entre dois quadrados e simplifique cada fator obtido.",
        "opcoes": [
          "(19x + 2)(x + 2)",
          "(13x + 2)(7x + 2)",
          "(13x + 2)(7x − 2)",
          "(13x − 2)(7x + 2)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4e",
        "texto": "Fatore o polinômio (x + 1)² − 64 usando a diferença entre dois quadrados e simplifique cada fator obtido.",
        "opcoes": [
          "(x + 7)(x − 9)",
          "(x + 65)(x − 63)",
          "(x + 9)(x − 7)",
          "(x − 9)(x − 7)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4f",
        "texto": "Fatore o polinômio 16x² − (x − 1)² usando a diferença entre dois quadrados e simplifique cada fator obtido.",
        "opcoes": [
          "(5x + 1)(3x − 1)",
          "(5x − 1)(3x − 1)",
          "(17x − 1)(15x + 1)",
          "(5x − 1)(3x + 1)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Fazendo uso da fatoração da diferença entre dois quadrados, calcule o valor numérico de 45² − 41².",
        "opcoes": [
          "344",
          "172",
          "364",
          "16"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Fazendo uso da fatoração da diferença entre dois quadrados, calcule o valor numérico de 101² − 99².",
        "opcoes": [
          "200",
          "400",
          "404",
          "202"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Fazendo uso da fatoração da diferença entre dois quadrados, calcule o valor numérico de 25² − 22².",
        "opcoes": [
          "94",
          "135",
          "141",
          "151"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Fazendo uso da fatoração da diferença entre dois quadrados, calcule o valor numérico de 205² − 200².",
        "opcoes": [
          "1 025",
          "2 005",
          "2 500",
          "2 025"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6 — Avaliação Nacional",
        "texto": "Desenvolvendo um estudo sobre a área de duas figuras planas, um estudante de arquitetura chegou à seguinte diferença de quadrados: 16 − (x − 2)². Ele pretende fatorar essa expressão e, se calcular corretamente, chegará ao produto:",
        "opcoes": [
          "(2 + x) · (2 − x)",
          "(2 + x) · (6 − x)",
          "(6 + x) · (6 − x)",
          "(6 + x) · (10 − x)",
          "(14 + x) · (18 − x)"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C12-M77-78",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulos 77 e 78",
    "tituloBloco": "Trinômio quadrado perfeito",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M77-78 — Tarefa: Trinômio quadrado perfeito",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Verifique se o trinômio x² − 26x + 169 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x − 13)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x + 13)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x − 13)(x + 13).",
          "Não é um trinômio quadrado perfeito."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Verifique se o trinômio 4x² − 8x + 1 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "É um trinômio quadrado perfeito, e sua forma fatorada é (2x − 1)².",
          "Não é um trinômio quadrado perfeito.",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (4x − 1)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (2x + 1)²."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Verifique se o trinômio 9x² + 30x + 25 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "Não é um trinômio quadrado perfeito.",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (3x − 5)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (3x + 5)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (9x + 5)²."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6d",
        "texto": "Verifique se o trinômio 16x² + 8x + 1 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "Não é um trinômio quadrado perfeito.",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (4x − 1)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (8x + 1)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (4x + 1)²."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6e",
        "texto": "Verifique se o trinômio x² + (4/3)x + 4/9 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x + 2/3)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x + 4/3)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x − 2/3)².",
          "Não é um trinômio quadrado perfeito."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6f",
        "texto": "Verifique se o trinômio x²/9 − (4/3)x + 16 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x/3 − 4)².",
          "Não é um trinômio quadrado perfeito.",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x/3 + 4)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x/9 − 4)²."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6g",
        "texto": "Verifique se o trinômio x²/25 − (16/5)x + 64 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "Não é um trinômio quadrado perfeito.",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x/5 + 8)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x/5 − 8)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (x/25 − 8)²."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6h",
        "texto": "Verifique se o trinômio 4x²/49 − (2/7)x + 1/4 é um trinômio quadrado perfeito e assinale a alternativa correta.",
        "opcoes": [
          "Não é um trinômio quadrado perfeito.",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (2x/7 + 1/2)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (4x/7 − 1/2)².",
          "É um trinômio quadrado perfeito, e sua forma fatorada é (2x/7 − 1/2)²."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "O trinômio x² − 8x + 16 indica a área que um quadrado deve apresentar. A medida do lado dessa figura pode ser obtida fatorando-se esse trinômio quadrado perfeito, em que a base da potência obtida indicará a expressão que identifica a medida do lado dessa figura. A forma fatorada desse trinômio é dada por:",
        "opcoes": [
          "(x − 4)²",
          "(x − 8)²",
          "(x + 4)²",
          "(x − 4) · (x + 4)",
          "(x − 8) · (x + 8)"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C12-M79",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulo 79",
    "tituloBloco": "Trinômio do segundo grau",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M79 — Tarefa: Trinômio do segundo grau",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Escreva o trinômio do segundo grau y² − 13y + 30 em sua forma fatorada.",
        "opcoes": [
          "(y − 3)(y − 10)",
          "(y + 3)(y + 10)",
          "(y − 5)(y − 6)",
          "(y − 15)(y + 2)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Escreva o trinômio do segundo grau m² − 2m − 63 em sua forma fatorada.",
        "opcoes": [
          "(m + 9)(m − 7)",
          "(m − 9)(m + 7)",
          "(m − 9)(m − 7)",
          "(m − 21)(m + 3)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Escreva o trinômio do segundo grau a² + 3a − 28 em sua forma fatorada.",
        "opcoes": [
          "(a − 7)(a + 4)",
          "(a + 14)(a − 2)",
          "(a + 7)(a − 4)",
          "(a + 7)(a + 4)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Escreva o trinômio do segundo grau y² + y − 56 em sua forma fatorada.",
        "opcoes": [
          "(y − 8)(y + 7)",
          "(y + 14)(y − 4)",
          "(y + 8)(y + 7)",
          "(y + 8)(y − 7)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "O trinômio do segundo grau representado por x² + x − 20 pode ser fatorado como um produto de dois binômios, sendo um dos fatores dado por:",
        "opcoes": [
          "(x − 1)",
          "(x − 2)",
          "(x + 2)",
          "(x − 4)",
          "(x + 10)"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C12-M80-81",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulos 80 e 81",
    "tituloBloco": "Fatoração e equações",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M80-81 — Tarefa: Fatoração e equações",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Usando a fatoração, resolva a equação 4x² − 4x + 1 = 0 e assinale seu conjunto solução.",
        "opcoes": [
          "S = {1/2}",
          "S = {−1/2, 1/2}",
          "S = {−1/2}",
          "S = {1/4}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Usando a fatoração, resolva a equação 6x⁴ − 9x³ = 0 e assinale seu conjunto solução.",
        "opcoes": [
          "S = {0, 2/3}",
          "S = {0, 3/2}",
          "S = {−3/2, 0}",
          "S = {3/2}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Usando a fatoração, resolva a equação x² + 5x + 6 = 0 e assinale seu conjunto solução.",
        "opcoes": [
          "S = {2, 3}",
          "S = {−6, 1}",
          "S = {−3, −2}",
          "S = {−2, 3}"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7d",
        "texto": "Usando a fatoração, resolva a equação x² − 7x + 12 = 0 e assinale seu conjunto solução.",
        "opcoes": [
          "S = {−4, −3}",
          "S = {2, 6}",
          "S = {−3, 4}",
          "S = {3, 4}"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7e",
        "texto": "Usando a fatoração, resolva a equação 3x² − 7x = 0 e assinale seu conjunto solução.",
        "opcoes": [
          "S = {0, 7/3}",
          "S = {0, 3/7}",
          "S = {−7/3, 0}",
          "S = {7/3}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7f",
        "texto": "Usando a fatoração, resolva a equação 4x² + 12x = 0 e assinale seu conjunto solução.",
        "opcoes": [
          "S = {0, 3}",
          "S = {−3, 0}",
          "S = {−4, 0}",
          "S = {−3, 3}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "A equação 4x² − 20x = 0 foi proposta por um professor de Matemática aos alunos. Para sua resolução, ele sugeriu que fizessem uso de fatoração e observassem com atenção o produto obtido após fatorar. Nesse caso, é possível resolvê-la, concluindo-se que há mais de um valor de x que torna essa igualdade verdadeira. Qual é o maior desses valores?",
        "opcoes": [
          "20",
          "4",
          "5",
          "0",
          "−5"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C12-M82-83",
    "livro": 5,
    "capitulo": 12,
    "referencia": "Livro 5 • Grupo 5 • Módulos 82 e 83",
    "tituloBloco": "Fatoração combinada",
    "tituloForm": "[CMAT • 8EF] L05 • C12 • M82-83 — Tarefa: Fatoração combinada",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Faça uso de casos de fatoração e escreva o polinômio 72 − 2x² em sua forma completamente fatorada.",
        "opcoes": [
          "2(6 − x)²",
          "2(36 − x²)",
          "2(6 + x)(6 − x)",
          "(12 + 2x)(6 − x)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Faça uso de casos de fatoração e escreva o polinômio 8a + 8ax + 2ax² em sua forma completamente fatorada.",
        "opcoes": [
          "2a(4 + 4x + x²)",
          "2a(2 − x)²",
          "2a(2 + x)(2 − x)",
          "2a(2 + x)²"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4c",
        "texto": "Faça uso de casos de fatoração e escreva o polinômio 7x⁴ − 28x²y² em sua forma completamente fatorada.",
        "opcoes": [
          "7x²(x + 2y)(x − 2y)",
          "7x²(x² − 4y²)",
          "7x²(x − 2y)²",
          "7x(x + 2y)(x − 2y)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4d",
        "texto": "Faça uso de casos de fatoração e escreva o polinômio 7x² − 7 + 7ax² − 7a em sua forma completamente fatorada.",
        "opcoes": [
          "7(x² − 1)(1 + a)",
          "7(x + 1)(x − 1)(1 + a)",
          "7(x − 1)²(1 + a)",
          "7(x + 1)(x − 1)(1 − a)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4e",
        "texto": "Faça uso de casos de fatoração e escreva o polinômio 9x³y − 81xy em sua forma completamente fatorada.",
        "opcoes": [
          "9xy(x² − 9)",
          "9xy(x − 3)²",
          "9xy(x + 3)(x − 3)",
          "9x(x + 3)(x − 3)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 4f",
        "texto": "Faça uso de casos de fatoração e escreva o polinômio axy² − 4ax + ay² − 4a em sua forma completamente fatorada.",
        "opcoes": [
          "a(y² − 4)(x + 1)",
          "a(y − 2)²(x + 1)",
          "a(y + 2)(y − 2)(x − 1)",
          "a(y + 2)(y − 2)(x + 1)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5",
        "texto": "Considere o polinômio xa² + 2xb²c² + 2xa² − 5xb²c². Simplificando-o e, depois, fatorando ao máximo, deve-se chegar a uma forma fatorada em que um dos fatores seja:",
        "opcoes": [
          "x²",
          "6x",
          "(a + bc)",
          "(a² + bc)",
          "(a − b²c²)"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C13-M84-85",
    "livro": 5,
    "capitulo": 13,
    "referencia": "Livro 5 • Grupo 5 • Módulos 84 e 85",
    "tituloBloco": "Frações algébricas – Simplificação de fração algébrica",
    "tituloForm": "[CMAT • 8EF] L05 • C13 • M84-85 — Tarefa: Frações algébricas – Simplificação de fração algébrica",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Aplique casos de fatoração nos termos da fração algébrica (xy − 3x) / (y² − 6y + 9) e simplifique-a ao máximo (para y ≠ 3).",
        "opcoes": [
          "x / (y − 3)",
          "x / (y + 3)",
          "(y − 3) / x",
          "x / (y − 3)²"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Aplique casos de fatoração nos termos da fração algébrica [(x + 3)(x + 4)] / (x² + 8x + 16) e simplifique-a ao máximo (para x ≠ −4).",
        "opcoes": [
          "(x + 3) / (x − 4)",
          "(x + 3) / (x + 4)",
          "(x + 4) / (x + 3)",
          "(x + 3) / (x + 8)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Aplique casos de fatoração nos termos da fração algébrica (3x² − 6x + 3) / (2x − 2) e simplifique-a ao máximo (para x ≠ 1).",
        "opcoes": [
          "3(x + 1) / 2",
          "2 / [3(x − 1)]",
          "3(x − 1) / 2",
          "3(x − 1)² / 2"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6d",
        "texto": "Aplique casos de fatoração nos termos da fração algébrica (11x² − 22x) / (x² − 4x + 4) e simplifique-a ao máximo (para x ≠ 2).",
        "opcoes": [
          "11x / (x + 2)",
          "11 / (x − 2)",
          "11x / (x − 2)²",
          "11x / (x − 2)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Simplifique a fração algébrica (x² − 5x + 6) / (x² − 7x + 12) e indique sua condição de existência, sendo x um número real.",
        "opcoes": [
          "(x − 2) / (x − 4), com x ≠ 3 e x ≠ 4",
          "(x − 2) / (x − 4), com x ≠ 4 apenas",
          "(x + 2) / (x + 4), com x ≠ −3 e x ≠ −4",
          "(x − 3) / (x − 4), com x ≠ 2 e x ≠ 4"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Tentando calcular a razão entre a área da face de um cubo e o volume dessa mesma figura, um estudante chegou à fração 4x² / (8x³). Ao simplificar corretamente essa fração algébrica, chega-se à fração:",
        "opcoes": [
          "1 / (2x)",
          "1 / (4x)",
          "x / (2x)",
          "x⁵ / 2",
          "x⁵ / 4"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C13-M86-88",
    "livro": 5,
    "capitulo": 13,
    "referencia": "Livro 5 • Grupo 5 • Módulos 86 a 88",
    "tituloBloco": "Mínimo múltiplo comum de polinômios – Adição e subtração de frações algébricas",
    "tituloForm": "[CMAT • 8EF] L05 • C13 • M86-88 — Tarefa: Mínimo múltiplo comum de polinômios – Adição e subtração de frações algébricas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Efetue a operação com frações algébricas 1/(x + 3) + 1/(x² − 9) e assinale o resultado simplificado.",
        "opcoes": [
          "(x + 4) / (x² − 9)",
          "(x − 2) / (x² − 9)",
          "2 / (x² − 9)",
          "(x − 4) / (x² − 9)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Efetue a operação com frações algébricas b/a + a/b − (a² + b²)/(2ab) e assinale o resultado simplificado.",
        "opcoes": [
          "(a² − b²) / (2ab)",
          "(a² + b²) / (ab)",
          "(a² + b²) / (2ab)",
          "3(a² + b²) / (2ab)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Efetue a operação com frações algébricas b/3 − b/x − b/(9x) e assinale o resultado simplificado.",
        "opcoes": [
          "(3bx − 8b) / (9x)",
          "(bx − 10b) / (9x)",
          "(3bx + 10b) / (9x)",
          "(3bx − 10b) / (9x)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7d",
        "texto": "Efetue a operação com frações algébricas x/(x + y) − x/(x − y) e assinale o resultado simplificado.",
        "opcoes": [
          "−2xy / (x² − y²)",
          "2xy / (x² − y²)",
          "2x² / (x² − y²)",
          "−2x² / (x² − y²)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Deseja-se adicionar o inverso do sucessor de um número x com o inverso do antecessor desse mesmo número x. Nesse caso, podemos traduzir o cálculo por meio da adição de frações algébricas 1/(x + 1) + 1/(x − 1). O cálculo correto dessa adição indicará como resultado a fração:",
        "opcoes": [
          "1 / x",
          "2 / (x − 1)",
          "2 / (x² − 1)",
          "2x / (x² − 1)",
          "(2x + 2) / (x² − 1)"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C13-M89-90",
    "livro": 5,
    "capitulo": 13,
    "referencia": "Livro 5 • Grupo 5 • Módulos 89 e 90",
    "tituloBloco": "Multiplicação e divisão de frações algébricas",
    "tituloForm": "[CMAT • 8EF] L05 • C13 • M89-90 — Tarefa: Multiplicação e divisão de frações algébricas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Respeitando a ordem correta das operações, resolva a expressão 5/x + (6y/x²) · (x/5) e assinale o resultado simplificado.",
        "opcoes": [
          "(5 + 6y) / (5x)",
          "(25 + 6y) / (5x)",
          "(25 + 6y) / (5x²)",
          "(5x + 6y) / (5x)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Respeitando a ordem correta das operações, resolva a expressão x/(x − 2) − [1/(x² − 4)] ÷ [(x − 1)/(x + 2)] e assinale o resultado simplificado.",
        "opcoes": [
          "(x² − x + 1) / [(x − 2)(x − 1)]",
          "(x − 1) / (x − 2)",
          "(x² − x − 1) / [(x − 2)(x − 1)]",
          "(x² + x − 1) / [(x − 2)(x − 1)]"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Resolva a divisão de frações algébricas [(x + 5)/(x² + 2x + 1)] ÷ [(bx + 5b)/(3x + 3)] e assinale o resultado simplificado.",
        "opcoes": [
          "3 / [b(x + 1)²]",
          "b / [3(x + 1)]",
          "3(x + 1) / b",
          "3 / [b(x + 1)]"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Resolva a divisão de frações algébricas [(y² + 3y)/(y² − 64)] ÷ [(3y + 9)/(y − 8)] e assinale o resultado simplificado.",
        "opcoes": [
          "y / [3(y + 8)]",
          "y / [3(y − 8)]",
          "3y / (y + 8)",
          "y / (y + 8)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Resolvendo um cálculo algébrico, um estudante chegou à seguinte multiplicação: [7x³ / (x − 4)] · [2x / (x + 4)]. Para terminar seu cálculo, ele precisa determinar o produto nessa operação, que deverá ser:",
        "opcoes": [
          "14x² / (x² − 16)",
          "14x⁴ / (x² − 8)",
          "14x⁴ / (x² − 16)",
          "14x⁴ / (x + 4)²",
          "14x⁴ / (x − 4)²"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C14-M91-93",
    "livro": 5,
    "capitulo": 14,
    "referencia": "Livro 5 • Grupo 6 • Módulos 91 a 93",
    "tituloBloco": "Quadriláteros e seus elementos",
    "tituloForm": "[CMAT • 8EF] L05 • C14 • M91-93 — Tarefa: Quadriláteros e seus elementos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 10",
        "texto": "Considere um quadrilátero que possui dois ângulos congruentes de medida 63° 55' e um terceiro ângulo de 112° 40'. Com base nessas informações, quanto deverá medir o quarto ângulo dessa figura?",
        "opcoes": [
          "120° 30'",
          "119° 30'",
          "119° 25'",
          "183° 25'"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Um quadrilátero tem dois pares de lados congruentes. Sabe-se que dois lados medem 100 cm cada um, e que o perímetro dessa figura é de 516 cm. Portanto, qual deve ser a medida de cada um dos outros dois lados?",
        "opcoes": [
          "208 cm",
          "316 cm",
          "158 cm",
          "129 cm"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Em uma composição baseada no abstracionismo geométrico, foram utilizados apenas quadriláteros convexos. Qual das afirmações a seguir é sempre verdadeira para qualquer quadrilátero convexo?",
        "opcoes": [
          "Todos os seus lados possuem a mesma medida e suas diagonais são perpendiculares.",
          "Possui 4 lados, 4 diagonais e a soma de seus ângulos internos é igual a 180°.",
          "Possui pelo menos um par de lados paralelos e 2 diagonais sempre congruentes.",
          "Possui 4 lados, 2 diagonais e a soma de seus ângulos internos é igual a 360°."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L05-C14-M94-96",
    "livro": 5,
    "capitulo": 14,
    "referencia": "Livro 5 • Grupo 6 • Módulos 94 a 96",
    "tituloBloco": "Paralelogramos",
    "tituloForm": "[CMAT • 8EF] L05 • C14 • M94-96 — Tarefa: Paralelogramos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Observe o paralelogramo do item a no livro, em que um par de lados opostos mede (5x + 10) e (6x − 4) e o outro par de lados opostos mede 3y e (5y − 30), em metros. Quais são os valores de x, de y e o perímetro dessa figura?",
        "opcoes": [
          "x = 14, y = 15 e perímetro igual a 250 m",
          "x = 14, y = 15 e perímetro igual a 125 m",
          "x = 6, y = 15 e perímetro igual a 170 m",
          "x = 14, y = 10 e perímetro igual a 220 m"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Observe o paralelogramo do item b no livro, em que um par de lados opostos mede (9y − 3) e (8y + 4) e o outro par de lados opostos mede 7x e (9x − 10), em metros. Quais são os valores de x, de y e o perímetro dessa figura?",
        "opcoes": [
          "x = 5, y = 7 e perímetro igual a 95 m",
          "x = 5, y = 7 e perímetro igual a 190 m",
          "x = 7, y = 5 e perímetro igual a 190 m",
          "x = 5, y = 1 e perímetro igual a 94 m"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10a",
        "texto": "Observe o paralelogramo do item a no livro, com um par de ângulos opostos medindo (x + 10°) e 67°, e o outro par de ângulos opostos medindo (5y + 13°) e (6y − 7°). Quais são as medidas de x e y?",
        "opcoes": [
          "x = 77° e y = 20°",
          "x = 57° e y = 6°",
          "x = 57° e y = 20°",
          "x = 103° e y = 20°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10b",
        "texto": "Observe o paralelogramo do item b no livro, com um par de ângulos opostos medindo 30° e (4y + 2°), e o outro par de ângulos opostos medindo 6x e (4x + 50°). Quais são as medidas de x e y?",
        "opcoes": [
          "x = 25° e y = 8°",
          "x = 13° e y = 7°",
          "x = 50° e y = 7°",
          "x = 25° e y = 7°"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Certo cartão que será confeccionado em uma gráfica deverá ter a forma de um paralelogramo. Além disso, as medidas de dois lados consecutivos têm como referência certo valor numérico x, de tal forma que sejam dadas pelas expressões 2x e 3x − 15, conforme mostrado na figura do livro. Cada valor numérico dessas expressões indica uma medida em centímetros. Então, nessas condições, sendo o perímetro de 210 cm, o valor numérico de x deverá ser:",
        "opcoes": [
          "18",
          "24",
          "45",
          "48",
          "57"
        ],
        "correta": 1,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L05-C14-M97-99",
    "livro": 5,
    "capitulo": 14,
    "referencia": "Livro 5 • Grupo 6 • Módulos 97 a 99",
    "tituloBloco": "Retângulo, losango e quadrado",
    "tituloForm": "[CMAT • 8EF] L05 • C14 • M97-99 — Tarefa: Retângulo, losango e quadrado",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 14 — Avaliação Nacional",
        "texto": "Um arquiteto está fazendo um projeto de uma área que deverá ser loteada. Nele, ele pretende inserir uma praça no formato de um quadrilátero ABCD, onde deverá existir um caminho retilíneo, que liga as esquinas A e C (diagonal AC), e outro caminho retilíneo, que liga as esquinas B e D (diagonal BD). Esses dois caminhos terão o mesmo comprimento caso, necessariamente,",
        "opcoes": [
          "o quadrilátero ABCD seja um retângulo, não um quadrado.",
          "o quadrilátero ABCD seja um paralelogramo qualquer.",
          "o quadrilátero ABCD seja um losango, não um quadrado.",
          "o quadrilátero ABCD tenha a forma apenas de um quadrado.",
          "o quadrilátero ABCD seja um retângulo."
        ],
        "correta": 4,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 15",
        "texto": "Um dos ângulos internos agudos de um losango tem sua medida indicada pela expressão 5x + 18°. Outro ângulo interno, obtuso, desse mesmo losango, tem sua medida indicada pela expressão 6x + 19°. Quanto mede cada ângulo interno desse losango?",
        "opcoes": [
          "83°, 83°, 97° e 97°",
          "73°, 73°, 107° e 107°",
          "65°, 65°, 115° e 115°",
          "88°, 88°, 92° e 92°"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 16 — OBM",
        "texto": "O número de quadrados que podem ser construídos com vértices nos pontos da malha 4×4 da figura apresentada no livro é:",
        "opcoes": [
          "18",
          "14",
          "9",
          "20",
          "10"
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L05-C14-M100-102",
    "livro": 5,
    "capitulo": 14,
    "referencia": "Livro 5 • Grupo 6 • Módulos 100 a 102",
    "tituloBloco": "Trapézios",
    "tituloForm": "[CMAT • 8EF] L05 • C14 • M100-102 — Tarefa: Trapézios",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8",
        "texto": "Ao construir um trapézio isósceles com uma base medindo 4 cm e os dois ângulos formados nessa base medindo 45° cada um, o que se pode afirmar sobre a medida da outra base e sobre os outros dois ângulos internos?",
        "opcoes": [
          "A outra base mede necessariamente 4 cm, e os outros dois ângulos medem 45° cada um.",
          "A outra base é menor que 4 cm (variando conforme a altura escolhida), e os outros dois ângulos medem 135° cada um.",
          "A outra base é maior que 4 cm, e os outros dois ângulos medem 135° cada um.",
          "A outra base mede necessariamente 2 cm, e os outros dois ângulos medem 90° cada um."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Um projeto de arquitetura deverá ser desenvolvido tendo como base um terreno na forma de trapézio com dois ângulos internos medindo 36° cada um na base maior e dois ângulos medindo x na base menor, conforme mostra a figura do livro. Nessas condições, cada um dos ângulos de medida x deverá medir:",
        "opcoes": [
          "108°",
          "144°",
          "149°",
          "156°",
          "288°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 10",
        "texto": "Considere um trapézio retângulo cujo lado perpendicular às bases (altura) mede 4 cm e cujas bases medem 5 cm e 9 cm. Quais são as medidas dos quatro ângulos internos desse trapézio?",
        "opcoes": [
          "90°, 90°, 30° e 150°",
          "90°, 90°, 60° e 120°",
          "90°, 90°, 45° e 135°",
          "90°, 90°, 50° e 130°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Considere um trapézio retângulo ABCD, em que ∠DCB = 45°, ∠ADC = 90°, a base maior DC mede 3 cm e a altura DA mede 2 cm. Nessas condições, quais são as medidas do ângulo interno ∠CBA e da base menor AB?",
        "opcoes": [
          "∠CBA = 135° e AB = 2 cm",
          "∠CBA = 125° e AB = 1 cm",
          "∠CBA = 45° e AB = 1 cm",
          "∠CBA = 135° e AB = 1 cm"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Em uma composição artística criada a partir de linhas horizontais paralelas cortadas por segmentos em zigue-zague, obtém-se uma sequência de trapézios. Qual propriedade geométrica caracteriza todo trapézio e garante que os dois ângulos internos adjacentes a um mesmo lado não paralelo sejam suplementares?",
        "opcoes": [
          "Todo trapézio possui pelo menos um par de lados paralelos (as bases), tornando colaterais internos os ângulos adjacentes a um mesmo lado não paralelo, cuja soma é 180°.",
          "Todo trapézio possui os quatro lados congruentes e dois pares de lados paralelos.",
          "Todo trapézio possui duas diagonais perpendiculares entre si e ângulos opostos sempre congruentes.",
          "Todo trapézio possui obrigatoriamente dois ângulos retos e lados não paralelos congruentes."
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C15-M103-104",
    "livro": 6,
    "capitulo": 15,
    "referencia": "Livro 6 • Grupo 7 • Módulos 103 e 104",
    "tituloBloco": "Equações fracionárias",
    "tituloForm": "[CMAT • 8EF] L06 • C15 • M103-104 — Tarefa: Equações fracionárias",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Determine a condição de existência para a equação fracionária y/(y² – 25) = 2/(y – 5), sendo a incógnita y um número racional.",
        "opcoes": [
          "y ≠ 5 e y ≠ –5",
          "y ≠ 5",
          "y ≠ 25 e y ≠ 5",
          "y ≠ 0 e y ≠ 5"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Resolva a equação fracionária 5/(2x) + 1 = 3x/(3x – 1), considerando a condição de existência (x ≠ 0 e x ≠ 1/3). Qual é a solução da equação?",
        "opcoes": [
          "x = 5/11",
          "x = 5/13",
          "x = –5/13",
          "x = 13/5"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Resolva a equação fracionária 2/(3x) – 2 = 1/(2x), considerando a condição de existência (x ≠ 0). Qual é a solução da equação?",
        "opcoes": [
          "x = 1/6",
          "x = –1/12",
          "x = 1/12",
          "x = 12"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Resolva a equação fracionária 1/x + 1/2 = 5/x – 1/3, considerando a condição de existência (x ≠ 0). Qual é a solução da equação?",
        "opcoes": [
          "x = 5/24",
          "x = 12/5",
          "x = 6/5",
          "x = 24/5"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6d",
        "texto": "Resolva a equação fracionária –2/5 + 7/(2x) = 2/(5x), considerando a condição de existência (x ≠ 0). Qual é a solução da equação?",
        "opcoes": [
          "x = 31/4",
          "x = 4/31",
          "x = 39/4",
          "x = 31/2"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "Fábio desenvolvia um estudo na área de Matemática e queria verificar se existe um número inteiro cujo inverso de seu sucessor seja igual ao dobro do inverso desse número. Para isso, sendo x o número procurado, ele escreveu a seguinte equação fracionária: 1/(x + 1) = 2 · (1/x). Resolvendo-a corretamente, ele deverá concluir que o número inteiro procurado",
        "opcoes": [
          "não existe, sendo x = 1/3.",
          "não existe, sendo x = 2/3.",
          "existe, sendo x = –1.",
          "existe, sendo x = –2.",
          "existe, sendo x = 2."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C15-M105-106",
    "livro": 6,
    "capitulo": 15,
    "referencia": "Livro 6 • Grupo 7 • Módulos 105 e 106",
    "tituloBloco": "Problemas envolvendo equações fracionárias",
    "tituloForm": "[CMAT • 8EF] L06 • C15 • M105-106 — Tarefa: Problemas envolvendo equações fracionárias",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Observe a equação fracionária (x + 1)/x = 1/x + 1, com x ≠ 0. Por que qualquer número inteiro diferente de zero é raiz dessa equação?",
        "opcoes": [
          "Porque, ao multiplicar os dois membros por x, obtém-se x + 1 = 0, válida para todo x inteiro.",
          "Porque, ao separar a fração (x + 1)/x em x/x + 1/x, obtém-se 1 + 1/x = 1/x + 1, uma identidade verdadeira para todo x ≠ 0.",
          "Porque o denominador x se anula em ambos os membros, eliminando a incógnita.",
          "Porque apenas os números inteiros positivos e negativos satisfazem a condição x = 1."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Na equação fracionária (x + 1)/x = 1/x + 1, qual é a razão para a condição de existência x ≠ 0?",
        "opcoes": [
          "Porque zero não pertence ao conjunto dos números inteiros.",
          "Porque substituir x = 0 torna os numeradores nulos.",
          "Porque não existe divisão por zero, logo o denominador x não pode assumir o valor 0.",
          "Porque x = 0 transformaria a equação em uma equação do 2º grau."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Carolina quer saber se existe certo número inteiro x que satisfaça a igualdade x/(x – 1) = (x – 1)/(x + 1), ou seja, a razão entre um número x e seu antecessor igual à razão entre o antecessor e o sucessor desse mesmo número. Esse número inteiro existe? Caso exista, qual é?",
        "opcoes": [
          "Sim, o número inteiro é x = 3.",
          "Sim, o número inteiro é x = 1.",
          "Sim, o número inteiro é x = –1.",
          "Não existe número inteiro que satisfaça a igualdade, pois a única solução da equação é x = 1/3."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Obmep",
        "texto": "Na expressão a/b + c/d = 29/30, as letras a, b, c e d representam números inteiros de 1 a 9. Qual é o valor de a + b + c + d?",
        "opcoes": [
          "14",
          "16",
          "19",
          "21",
          "23"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M107",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulo 107",
    "tituloBloco": "Equações do 1º grau com duas incógnitas",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M107 — Tarefa: Equações do 1º grau com duas incógnitas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Sabendo que o par ordenado (a, 2) é solução da equação –3x + 2y = 10, qual é o valor numérico de a?",
        "opcoes": [
          "–2",
          "2",
          "–14/3",
          "4"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Sabendo que o par ordenado (–8, b) é solução da equação –3x + 2y = 10, qual é o valor numérico de b?",
        "opcoes": [
          "7",
          "–7",
          "17",
          "–17"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Sabendo que o par ordenado (c, –4) é solução da equação –3x + 2y = 10, qual é o valor numérico de c?",
        "opcoes": [
          "6",
          "–2/3",
          "–6",
          "–4"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Sabendo que o par ordenado (–2, d) é solução da equação –3x + 2y = 10, qual é o valor numérico de d?",
        "opcoes": [
          "–2",
          "8",
          "4",
          "2"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6 — Avaliação Nacional",
        "texto": "Ao copiar da lousa a resolução de um exercício, Rebeca anotou que um dos pares ordenados como solução da equação –5x – 2y = –18 é dado por (m, –3). A letra m foi anotada posteriormente, quando percebeu que não havia copiado esse valor. Entretanto, com base nas informações dadas, ela poderá concluir, de forma correta, que o valor de m será",
        "opcoes": [
          "3/2",
          "12/5",
          "24/5",
          "33/2",
          "–24/5"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M108-109",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulos 108 e 109",
    "tituloBloco": "Sistema de equações – Método da adição",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M108-109 — Tarefa: Sistema de equações – Método da adição",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Aplicação 5 — Avaliação Nacional",
        "texto": "Bianca participou de uma avaliação com 30 testes. A cada teste que acertava, ela ganhava 3 pontos, mas, a cada teste com resposta incorreta, ela perdia 2 pontos. No total, após a correção, ela ficou com 30 pontos. Chamando de x e de y a quantidade de testes com respostas corretas e incorretas, respectivamente, podemos escrever o sistema de equações: { x + y = 30 ; 3x – 2y = 30 }. Após resolver de forma correta esse sistema, será certo concluir que a diferença entre a quantidade de testes corretos e a quantidade de testes incorretos será, nessa ordem",
        "opcoes": [
          "2",
          "6",
          "8",
          "12",
          "18"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Resolva o sistema de equações { x – 2y = 4 ; 3x – 5y = 6 } aplicando o método da adição. Qual é o par ordenado (x, y) solução desse sistema?",
        "opcoes": [
          "(–8, –6)",
          "(8, 2)",
          "(–6, –8)",
          "(–8, 6)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Resolva o sistema de equações { 2x + 3y = –2 ; 3x + 2y = 2 } aplicando o método da adição. Qual é o par ordenado (x, y) solução desse sistema?",
        "opcoes": [
          "(–2, 2)",
          "(2, –2)",
          "(2, 2)",
          "(1, –1)"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "O par ordenado que representa a solução do seguinte sistema { 3x + 4y = 1 ; 5x – 3y = 21 } é",
        "opcoes": [
          "(3, 2)",
          "(3, –2)",
          "(–2, 3)",
          "(–3, 4)",
          "(2, –1)"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M110-111",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulos 110 e 111",
    "tituloBloco": "Sistema de equações – Método da substituição",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M110-111 — Tarefa: Sistema de equações – Método da substituição",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Sem resolver o sistema { 3x – 7y = 2 ; –x + 3y = 1 }, verifique se o par ordenado (13/2; 5/2) é sua solução. Qual conclusão é correta?",
        "opcoes": [
          "Não é solução, pois satisfaz apenas a primeira equação.",
          "Não é solução, pois satisfaz apenas a segunda equação.",
          "Sim, é solução, pois ao substituir x = 13/2 e y = 5/2 obtêm-se 39/2 – 35/2 = 2 e –13/2 + 15/2 = 1.",
          "Não é solução, pois não satisfaz nenhuma das duas equações."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Faça uso do método da substituição e resolva o sistema { 3x – y = –1 ; 11x – 3y = 1 }. Qual é o par ordenado (x, y) solução desse sistema?",
        "opcoes": [
          "(7, 2)",
          "(–2, –5)",
          "(1, 4)",
          "(2, 7)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Faça uso do método da substituição e resolva o sistema { –4x – 5y = 2 ; x + 2y = 1 }. Qual é o par ordenado (x, y) solução desse sistema?",
        "opcoes": [
          "(–3, 2)",
          "(3, –1)",
          "(2, –3)",
          "(–1, 1)"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M112-113",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulos 112 e 113",
    "tituloBloco": "Problemas envolvendo sistema de equações do 1º grau",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M112-113 — Tarefa: Problemas envolvendo sistema de equações do 1º grau",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7",
        "texto": "O perímetro de um retângulo com comprimento de medida x e largura de medida y é 28 metros. Sabe-se que o triplo do comprimento corresponde à medida da largura, acrescida de 10 metros. Qual é a área dessa figura?",
        "opcoes": [
          "36 m²",
          "48 m²",
          "40 m²",
          "56 m²"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Pedro e Paula têm idades cuja diferença é de 5 anos, sendo Pedro mais velho. Sabe-se que, daqui exatos 6 anos, a soma de suas idades será de 41 anos. Qual é a idade atual de cada um deles?",
        "opcoes": [
          "Pedro tem 20 anos e Paula tem 15 anos.",
          "Pedro tem 18 anos e Paula tem 13 anos.",
          "Pedro tem 17 anos e Paula tem 12 anos.",
          "Pedro tem 23 anos e Paula tem 18 anos."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Em determinada papelaria, Jorge comprou duas canetas e três borrachas por um preço total de 6 reais. Sua amiga Bruna foi à mesma papelaria e comprou 4 canetas e uma borracha pagando, no total, 8 reais. Sabendo que os preços individuais de cada item foram os mesmos nas duas compras, a diferença de preço entre uma caneta e uma borracha será de",
        "opcoes": [
          "R$ 2,00",
          "R$ 1,00",
          "R$ 0,80",
          "R$ 1,50",
          "R$ 2,20"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M114-115",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulos 114 e 115",
    "tituloBloco": "Equações e plano cartesiano",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M114-115 — Tarefa: Equações e plano cartesiano",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6",
        "texto": "Em relação à equação y – x = 1, ao completar o quadro de soluções para x = –3, y = –1, y = 0, x = 0, y = 2 e x = 2, nessa ordem, quais são os seis pares ordenados (x; y) obtidos?",
        "opcoes": [
          "(–3; –4), (0; –1), (1; 0), (0; –1), (3; 2) e (2; 1)",
          "(–3; 2), (–2; –1), (1; 0), (0; 1), (1; 2) e (2; 1)",
          "(–3; –2), (0; –1), (–1; 0), (0; 1), (3; 2) e (2; 3)",
          "(–3; –2), (–2; –1), (–1; 0), (0; 1), (1; 2) e (2; 3)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Considere o hexágono ABCDEFA construído no plano cartesiano com vértices A(0; 3), B(2; 2), C(3; –1), D(–1; –2), E(–3; 0) e F(–2; 2). Sobre a localização desses vértices nos quadrantes e eixos coordenados, qual afirmação é correta?",
        "opcoes": [
          "A está sobre o eixo y, E está sobre o eixo x, e os vértices B, F, D e C pertencem, respectivamente, ao 1º, 2º, 3º e 4º quadrantes.",
          "A está sobre o eixo x, E está sobre o eixo y, e os vértices B, C, D e F pertencem, respectivamente, ao 1º, 2º, 3º e 4º quadrantes.",
          "Apenas o vértice A pertence a um eixo coordenado, enquanto E pertence ao 3º quadrante.",
          "Os vértices C e F pertencem ambos ao 2º quadrante, e D pertence ao 4º quadrante."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Uma mosca está em um plano cartesiano. Ela passa pelos seguintes pontos: (1, 1), (2, 2), (3, –4), (–3, –4) e (–3, 5). Dos pontos destacados anteriormente, situado(s) no terceiro quadrante temos",
        "opcoes": [
          "1 ponto.",
          "2 pontos.",
          "3 pontos.",
          "4 pontos.",
          "5 pontos."
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M116-117",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulos 116 e 117",
    "tituloBloco": "Resolução gráfica de sistema de equações",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M116-117 — Tarefa: Resolução gráfica de sistema de equações",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Dado o sistema { –2x + y = 2 ; –2x + y = –1 }, para representar graficamente cada equação, completamos as tabelas com x = –1 e x = 0 para a reta –2x + y = 2, e com x = 0 e x = 1 para a reta –2x + y = –1. Quais são os pares ordenados (x; y) obtidos para cada reta?",
        "opcoes": [
          "Reta –2x + y = 2: (–1; 4) e (0; 2); reta –2x + y = –1: (0; –1) e (1; –3).",
          "Reta –2x + y = 2: (–1; 0) e (0; 2); reta –2x + y = –1: (0; –1) e (1; 1).",
          "Reta –2x + y = 2: (–1; 0) e (0; –2); reta –2x + y = –1: (0; 1) e (1; 1).",
          "Reta –2x + y = 2: (–1; 2) e (0; 0); reta –2x + y = –1: (0; –1) e (1; 3)."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Ao resolver algebricamente o sistema { –2x + y = 2 ; –2x + y = –1 }, qual é o resultado obtido?",
        "opcoes": [
          "S = {(0; 2)}, pois há apenas um ponto de interseção.",
          "Infinitas soluções, pois obtém-se a igualdade verdadeira 0 = 0.",
          "Não possui solução (S = ∅), pois obtém-se uma igualdade falsa (como 0 = 3).",
          "S = {(1; 1)}, pois x = 1 e y = 1 satisfazem ambas as equações."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Como se classifica o sistema { –2x + y = 2 ; –2x + y = –1 }?",
        "opcoes": [
          "Sistema possível e determinado (SPD).",
          "Sistema possível e indeterminado (SPI).",
          "Sistema homogêneo.",
          "Sistema impossível (SI)."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Considerando apenas a representação gráfica das retas do sistema { –2x + y = 2 ; –2x + y = –1 }, como é possível concluir que ele é impossível?",
        "opcoes": [
          "Porque as duas retas são paralelas distintas, não se interceptando em nenhum ponto do plano cartesiano.",
          "Porque as duas retas são coincidentes, possuindo infinitos pontos em comum.",
          "Porque as duas retas são concorrentes e se cruzam na origem (0; 0).",
          "Porque as duas retas são perpendiculares entre si."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Sobre o sistema { 2x + 3y = –4 ; 3x – 2y = –6 }, caso seja feita a representação geométrica, deve-se concluir que",
        "opcoes": [
          "as retas serão paralelas.",
          "as retas serão coincidentes.",
          "as retas serão concorrentes no ponto (–2; 0).",
          "as retas serão concorrentes no ponto (2; 0).",
          "as retas serão concorrentes no ponto (0; –2)."
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L06-C16-M118-120",
    "livro": 6,
    "capitulo": 16,
    "referencia": "Livro 6 • Grupo 7 • Módulos 118 a 120",
    "tituloBloco": "Sistema de equações fracionárias",
    "tituloForm": "[CMAT • 8EF] L06 • C16 • M118-120 — Tarefa: Sistema de equações fracionárias",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Simplifique o sistema de equações fracionárias { (x – y)/y + 1 = 2/3 ; 4 + y/x = 0 } e aplique o método da substituição, verificando a condição de existência (x ≠ 0 e y ≠ 0). Qual é a conclusão sobre o conjunto solução?",
        "opcoes": [
          "S = {(0; 0)}",
          "Não possui solução (S = ∅), pois o único par obtido (0; 0) viola a condição de existência x ≠ 0 e y ≠ 0.",
          "S = {(2; 3)}",
          "S = {(–1; 4)}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Resolva, no conjunto dos números reais, o sistema de equações fracionárias { (y – x)/3 = 1 ; 1/x + 5/y = –9/x }, considerando x ≠ 0 e y ≠ 0. Qual é o par ordenado (x; y) solução desse sistema?",
        "opcoes": [
          "(2; 5)",
          "(1; –2)",
          "(–2; 1)",
          "(–1; 2)"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Resolva, no conjunto dos números reais, o sistema de equações fracionárias { 1/x + 2/y = 1/(xy) ; 12/(x + y) = 2 }, considerando x ≠ 0, y ≠ 0 e x + y ≠ 0. Qual é o par ordenado (x; y) solução desse sistema?",
        "opcoes": [
          "(5; 1)",
          "(11; –5)",
          "(–5; 1)",
          "(–5; 11)"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C17-M121-122",
    "livro": 7,
    "capitulo": 17,
    "referencia": "Livro 7 • Grupo 8 • Módulos 121 e 122",
    "tituloBloco": "Simetria – Reflexão, translação e rotação",
    "tituloForm": "[CMAT • 8EF] L07 • C17 • M121-122 — Tarefa: Simetria – Reflexão, translação e rotação",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8",
        "texto": "Na figura apresentada no livro didático, temos a vista superior de uma mesa em forma de octógono regular, com um tampo circular giratório no centro. Observe que há uma panela em frente à pessoa identificada com a letra A. Qual deve ser a menor medida de ângulo que se deve girar esse tampo para que a panela fique posicionada em frente à pessoa identificada com a letra B?",
        "opcoes": [
          "90°",
          "135°",
          "180°",
          "225°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Um artista está desenvolvendo um logotipo para uma empresa. O início de seu desenho é composto por duas letras L unidas por um ponto P, como mostra a figura no livro didático. Nesse caso, considerando o ponto P e a figura como um todo, é correto afirmar que temos a presença de uma simetria de",
        "opcoes": [
          "reflexão em relação ao ponto P.",
          "translação em relação ao ponto P.",
          "rotação de 90° em relação ao ponto P.",
          "rotação de 180° em relação ao ponto P.",
          "rotação de 360° em relação ao ponto P."
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L07-C17-M123-124",
    "livro": 7,
    "capitulo": 17,
    "referencia": "Livro 7 • Grupo 8 • Módulos 123 e 124",
    "tituloBloco": "Casos de congruência de triângulos",
    "tituloForm": "[CMAT • 8EF] L07 • C17 • M123-124 — Tarefa: Casos de congruência de triângulos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Os dois triângulos mostrados no livro didático são congruentes. Com base nessa informação e nas medidas indicadas nas figuras, quais são os valores de x, y e z, respectivamente?",
        "opcoes": [
          "x = 35°, y = 21° e z = 6 cm",
          "x = 36°, y = 21° e z = 6 cm",
          "x = 35°, y = 24° e z = 6 cm",
          "x = 70°, y = 63° e z = 6 cm"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Conhecendo as medidas de dois ângulos correspondentes em dois triângulos, qual par de opções indica o terceiro elemento que podemos conhecer para garantir se os triângulos são ou não congruentes?",
        "opcoes": [
          "O terceiro ângulo correspondente ou o perímetro dos triângulos.",
          "Apenas o terceiro ângulo correspondente, pois três ângulos iguais garantem congruência.",
          "O lado compreendido entre esses dois ângulos (caso ALA) ou o lado oposto a um desses ângulos (caso LAAo).",
          "Qualquer altura relativa a um lado ou a medida de uma mediana."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7a",
        "texto": "No item a do exercício no livro didático, entre os três triângulos apresentados (ABC, GHI e DEF), apenas dois são congruentes. Quais são esses dois triângulos e qual é o caso de congruência?",
        "opcoes": [
          "Triângulos ABC e GHI, pelo caso LAL.",
          "Triângulos GHI e DEF, pelo caso LLL.",
          "Triângulos ABC e DEF, pelo caso ALA.",
          "Triângulos ABC e DEF, pelo caso LAL."
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "No item b do exercício no livro didático, entre os três triângulos apresentados (DEF, ABC e GHI), apenas dois são congruentes. Quais são esses dois triângulos e qual é o caso de congruência?",
        "opcoes": [
          "Triângulos ABC e GHI, pelo caso ALA.",
          "Triângulos DEF e ABC, pelo caso ALA.",
          "Triângulos DEF e GHI, pelo caso LAAo.",
          "Triângulos ABC e GHI, pelo caso LAL."
        ],
        "correta": 0,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L07-C17-M125-126",
    "livro": 7,
    "capitulo": 17,
    "referencia": "Livro 7 • Grupo 8 • Módulos 125 e 126",
    "tituloBloco": "Cevianas e propriedades do triângulo isósceles",
    "tituloForm": "[CMAT • 8EF] L07 • C17 • M125-126 — Tarefa: Cevianas e propriedades do triângulo isósceles",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Em relação ao triângulo isósceles apresentado no livro didático, cujos lados congruentes medem 2x + 2 e 5x – 13 em uma mesma unidade, qual é o valor numérico de x?",
        "opcoes": [
          "3",
          "5",
          "7",
          "15"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Ainda em relação ao triângulo isósceles do livro didático, sabendo que seus ângulos da base medem 7y + 6° e 8y – 2°, quais são as medidas dos três ângulos internos desse triângulo?",
        "opcoes": [
          "50°, 65° e 65°",
          "60°, 60° e 60°",
          "56°, 62° e 62°",
          "52°, 64° e 64°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "O triângulo mostrado no livro didático é isósceles, com lados congruentes medindo 3x + 8 e 5x – 14, ângulo entre esses lados medindo 110° e um dos ângulos da base medindo 2y. Quais são, respectivamente, o valor numérico de x e a medida de y?",
        "opcoes": [
          "x = 11 e y = 35°",
          "x = 3 e y = 17,5°",
          "x = 22 e y = 35°",
          "x = 11 e y = 17,5°"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Resolvendo uma situação-problema sobre medidas de ângulo em um triângulo, um arquiteto precisava traçar uma semirreta que divide um dos ângulos internos em dois de mesma medida. Essa semirreta que ele deve traçar é chamada de",
        "opcoes": [
          "altura.",
          "bissetriz.",
          "mediana.",
          "incentro.",
          "mediatriz."
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C18-M127-128",
    "livro": 7,
    "capitulo": 18,
    "referencia": "Livro 7 • Grupo 8 • Módulos 127 e 128",
    "tituloBloco": "Baricentro e incentro",
    "tituloForm": "[CMAT • 8EF] L07 • C18 • M127-128 — Tarefa: Baricentro e incentro",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7",
        "texto": "Na atividade prática proposta com recortes triangulares de papel, ao perfurar um triângulo exatamente em seu baricentro e suspendê-lo por uma linha fina, o recorte permanece equilibrado paralelamente ao chão. Esse fenômeno ocorre porque o baricentro corresponde ao",
        "opcoes": [
          "centro de gravidade do triângulo, obtido pelo encontro de suas três medianas.",
          "centro da circunferência inscrita no triângulo, obtido pelo encontro das bissetrizes.",
          "centro da circunferência circunscrita ao triângulo, obtido pelo encontro das mediatrizes.",
          "ponto de encontro das três alturas do triângulo, que pode ficar fora da figura."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Após construir um triângulo cujos lados têm medidas dadas a, b e c, qual procedimento geométrico permite determinar corretamente o seu centro de gravidade (baricentro)?",
        "opcoes": [
          "Traçar as três alturas do triângulo e marcar o ponto de encontro entre elas.",
          "Encontrar o ponto médio de cada lado, ligar cada ponto médio ao vértice oposto e marcar o ponto de interseção dessas medianas.",
          "Traçar as bissetrizes dos três ângulos internos e marcar o ponto em que se cruzam.",
          "Traçar as retas perpendiculares pelos pontos médios de cada lado e marcar o encontro delas."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9",
        "texto": "Um arquiteto está projetando uma praça em forma triangular. Haverá uma calçada em forma circular inscrita na forma triangular da praça. No início de seu projeto, ele pretende definir o incentro do triângulo, que poderá ser obtido traçando",
        "opcoes": [
          "as medianas do triângulo.",
          "apenas uma mediana do triângulo.",
          "as bissetrizes internas do triângulo.",
          "apenas uma bissetriz interna do triângulo.",
          "apenas uma bissetriz interna e uma mediana do triângulo."
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C18-M129-130",
    "livro": 7,
    "capitulo": 18,
    "referencia": "Livro 7 • Grupo 8 • Módulos 129 e 130",
    "tituloBloco": "Circuncentro e ortocentro",
    "tituloForm": "[CMAT • 8EF] L07 • C18 • M129-130 — Tarefa: Circuncentro e ortocentro",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6",
        "texto": "Fátima apoiou um pequeno prato sobre uma cartolina e traçou uma circunferência, mas precisa localizar o centro exato dela usando seus conhecimentos sobre circuncentro. Qual procedimento ela deve seguir?",
        "opcoes": [
          "Marcar três pontos sobre a circunferência formando um triângulo e traçar suas alturas.",
          "Marcar três pontos sobre a circunferência formando um triângulo e traçar suas bissetrizes internas.",
          "Marcar três pontos sobre a circunferência formando um triângulo e traçar as mediatrizes de pelo menos dois lados; o ponto de encontro será o centro.",
          "Marcar três pontos sobre a circunferência formando um triângulo e traçar suas medianas."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Ao localizar o centro de uma circunferência traçada a partir de um molde circular e conferi-lo com um compasso, qual propriedade geométrica do circuncentro confirma que o ponto encontrado é, de fato, o centro da circunferência?",
        "opcoes": [
          "Ele está à mesma distância dos três lados do triângulo inscrito.",
          "Ele divide cada mediana do triângulo inscrito na razão de 2 para 1.",
          "Ele sempre coincide com o ponto médio do maior lado do triângulo inscrito.",
          "Ele é equidistante dos três vértices do triângulo inscrito, sendo essa distância igual ao raio da circunferência."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8a",
        "texto": "Observe o triângulo acutângulo ABC apresentado no item a do exercício no livro didático. Como se determina o ortocentro H desse triângulo e em qual região ele se localiza?",
        "opcoes": [
          "Pelo encontro das alturas, localizado no interior do triângulo.",
          "Pelo encontro das mediatrizes, localizado no exterior do triângulo.",
          "Pelo encontro das alturas, localizado sobre um dos vértices do triângulo.",
          "Pelo encontro das medianas, localizado no interior do triângulo."
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8b",
        "texto": "Observe o triângulo acutângulo ABC apresentado no item b do exercício no livro didático. Como se determina o circuncentro I desse triângulo e em qual região ele se localiza?",
        "opcoes": [
          "Pelo encontro das bissetrizes internas, localizado no exterior do triângulo.",
          "Pelo encontro das mediatrizes dos lados, localizado no interior do triângulo.",
          "Pelo encontro das alturas, localizado no interior do triângulo.",
          "Pelo encontro das mediatrizes dos lados, localizado no ponto médio de um dos lados."
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Na figura apresentada no livro didático, os pontos A, B e C representam três cidades. Pretende-se instalar uma antena de rádio que seja equidistante das três cidades, ou seja, que será instalada no ponto O, centro da circunferência circunscrita ao triângulo ABC. Nessa figura, o ponto O é o circuncentro do triângulo e pode ser obtido traçando-se",
        "opcoes": [
          "as alturas do triângulo.",
          "as medianas do triângulo.",
          "as mediatrizes do triângulo.",
          "as bissetrizes internas do triângulo.",
          "uma altura e uma mediatriz do triângulo."
        ],
        "correta": 2,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L07-C18-M131",
    "livro": 7,
    "capitulo": 18,
    "referencia": "Livro 7 • Grupo 8 • Módulo 131",
    "tituloBloco": "Construções geométricas",
    "tituloForm": "[CMAT • 8EF] L07 • C18 • M131 — Tarefa: Construções geométricas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Dada uma reta r e um ponto Q fora dela, qual sequência de passos com régua e compasso permite traçar uma reta s perpendicular à reta r passando por Q?",
        "opcoes": [
          "Ligar Q a qualquer ponto de r e traçar a bissetriz do ângulo formado.",
          "Marcar dois pontos quaisquer em r e traçar uma circunferência passando por eles.",
          "Com a ponta seca do compasso em Q, traçar um arco que corte a reta r em dois pontos A e B; depois, traçar a mediatriz do segmento AB, que passa por Q e é perpendicular a r.",
          "Com a ponta seca em qualquer ponto de r, abrir o compasso até Q e traçar uma circunferência tangente a r."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Dada uma reta r e um ponto R fora dela, qual procedimento com régua e compasso garante a construção de uma reta s paralela à reta r passando pelo ponto R?",
        "opcoes": [
          "Traçar apenas uma reta perpendicular a r passando por R.",
          "Traçar a bissetriz entre a reta r e qualquer segmento que passe por R.",
          "Marcar o ponto médio de um segmento qualquer em r e ligá-lo ao ponto R.",
          "Traçar uma reta auxiliar t perpendicular a r passando por R e, em seguida, traçar a reta s perpendicular a t passando por R."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C18-M132",
    "livro": 7,
    "capitulo": 18,
    "referencia": "Livro 7 • Grupo 8 • Módulo 132",
    "tituloBloco": "Problemas e exercícios sobre triângulos",
    "tituloForm": "[CMAT • 8EF] L07 • C18 • M132 — Tarefa: Problemas e exercícios sobre triângulos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6 — OBMEP",
        "texto": "Na figura apresentada no livro didático, ABCD é um quadrado, a medida do ângulo A B̂ E é 20° e EC = BC. Qual é a medida do ângulo D F̂ C?",
        "opcoes": [
          "80°",
          "85°",
          "90°",
          "95°",
          "100°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Em um bairro, um poste estava caindo. Para resolver o problema, a prefeitura da cidade esticou dois cabos de aço, colocando o poste perpendicular ao chão novamente, conforme a figura do livro didático. Os triângulos ABC e DEF estão no mesmo plano, os segmentos BC e DF medem 50 cm e o cabo FE mede 130 cm. O ângulo A B̂ C é congruente ao ângulo D F̂ E, de medida 67°. Assim, a medida do cabo AB na figura vale",
        "opcoes": [
          "110 cm",
          "120 cm",
          "130 cm",
          "140 cm",
          "150 cm"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Certa ilha tem o formato de um triângulo. Cada um dos três lados dessa ilha é formado por uma praia. Um casal decide construir uma casa nessa ilha de modo que ela fique à mesma distância de cada uma dessas três praias. Para atender ao desejo do casal, a casa deve ser construída exatamente no",
        "opcoes": [
          "vértice do triângulo.",
          "baricentro do triângulo.",
          "circuncentro do triângulo.",
          "incentro do triângulo.",
          "ortocentro do triângulo."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C19-M133",
    "livro": 7,
    "capitulo": 19,
    "referencia": "Livro 7 • Grupo 9 • Módulo 133",
    "tituloBloco": "Iniciação à Estatística",
    "tituloForm": "[CMAT • 8EF] L07 • C19 • M133 — Tarefa: Iniciação à Estatística",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Em uma pesquisa estatística sobre intenção de votos para a Presidência do Brasil, para que a amostra não seja tendenciosa, qual faixa etária da população deve ser considerada para responder à pesquisa?",
        "opcoes": [
          "Pessoas com idade legal para votar (a partir de 16 anos).",
          "Apenas pessoas entre 18 e 30 anos.",
          "Todas as pessoas do país, incluindo crianças menores de 10 anos.",
          "Apenas pessoas com mais de 60 anos."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Ainda sobre uma pesquisa de intenção de votos para a Presidência de um país, caso sejam entrevistadas apenas pessoas de um único estado ou região, qual cuidado se deve ter ao analisar e interpretar os dados dessa amostra?",
        "opcoes": [
          "Pode-se generalizar o resultado para o país inteiro sem restrições.",
          "Deve-se reconhecer que a amostra não representa a população nacional e que os resultados refletem apenas aquele estado ou região.",
          "Basta multiplicar os resultados pelo número de estados do país para corrigir a pesquisa.",
          "Não é necessário nenhum cuidado, pois todos os estados possuem exatamente o mesmo perfil de eleitores."
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Na seleção da amostra para uma pesquisa eleitoral presidencial, em relação ao sexo dos entrevistados, qual é o procedimento estatístico adequado?",
        "opcoes": [
          "Escolher apenas homens, por simplicidade na coleta.",
          "Escolher apenas mulheres, para evitar variações.",
          "Escolher eleitores de ambos os sexos, de maneira proporcional à população eleitoral.",
          "Descartar a informação sobre sexo, entrevistando apenas pessoas de uma mesma família."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "O Brasil possui um instituto oficial responsável por diversas pesquisas estatísticas, conhecido pela sigla IBGE. Qual alternativa apresenta corretamente o significado dessa sigla e suas principais atividades?",
        "opcoes": [
          "Instituto Brasileiro de Gestão Econômica; responsável apenas pela emissão de moeda.",
          "Instituto Brasileiro de Geração de Empregos; responsável exclusivamente por carteiras de trabalho.",
          "Instituto Brasileiro de Geologia e Energia; responsável pela exploração de petróleo e minérios.",
          "Instituto Brasileiro de Geografia e Estatística; responsável pelos censos demográficos, pesquisas socioeconômicas e mapeamento geográfico do país."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C19-M134-136",
    "livro": 7,
    "capitulo": 19,
    "referencia": "Livro 7 • Grupo 9 • Módulos 134 a 136",
    "tituloBloco": "Tabelas, gráficos e porcentagens",
    "tituloForm": "[CMAT • 8EF] L07 • C19 • M134-136 — Tarefa: Tabelas, gráficos e porcentagens",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5 — Avaliação Nacional",
        "texto": "Depois de realizada uma pesquisa sobre preferência por marca de sabão em pó com consumidores diversos, chegou-se ao resultado apresentado na tabela do livro didático. Pretende-se construir um gráfico de setores com os dados apresentados na tabela. Nesse caso, o setor referente ao sabão da marca A terá ângulo central de",
        "opcoes": [
          "144°",
          "72°",
          "62°",
          "40°",
          "20°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Com relação aos gráficos de setores, qual deve ser a medida do ângulo central relativo à porcentagem de 15%?",
        "opcoes": [
          "54°",
          "45°",
          "60°",
          "15°"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Com relação aos gráficos de setores, qual deve ser a medida do ângulo central relativo à porcentagem de 70%?",
        "opcoes": [
          "210°",
          "252°",
          "270°",
          "240°"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Com relação aos gráficos de setores, qual deve ser a medida do ângulo central relativo à porcentagem de 55%?",
        "opcoes": [
          "180°",
          "190°",
          "198°",
          "205°"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6d",
        "texto": "Com relação aos gráficos de setores, qual deve ser a medida do ângulo central relativo à porcentagem de 90%?",
        "opcoes": [
          "270°",
          "300°",
          "315°",
          "324°"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Qual alternativa associa corretamente cada tipo de gráfico estatístico (colunas, segmentos e setores) à sua principal finalidade de representação?",
        "opcoes": [
          "Colunas: comparar quantidades entre categorias; segmentos: mostrar a evolução de um fenômeno ao longo do tempo; setores: representar a proporção ou porcentagem de cada parte em relação ao todo.",
          "Colunas: mostrar apenas porcentagens de um todo; segmentos: comparar categorias sem relação temporal; setores: registrar variações diárias de temperatura.",
          "Colunas: calcular médias ponderadas; segmentos: substituir tabelas de frequência; setores: exibir exclusivamente valores negativos.",
          "Colunas, segmentos e setores têm exatamente a mesma função e nunca diferem na interpretação dos dados."
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "De um total de 300 pessoas entrevistadas, 195 afirmaram ler cinco livros por ano. Na construção de um gráfico de setores, qual deve ser a medida do ângulo central do setor que representa esse grupo de pessoas?",
        "opcoes": [
          "195°",
          "234°",
          "216°",
          "240°"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9 — OBMEP",
        "texto": "A turma de Carlos organizou uma rifa. O gráfico apresentado no livro didático mostra quantos alunos compraram um mesmo número de bilhetes; por exemplo, sete alunos compraram três bilhetes cada um. Quantos bilhetes foram comprados?",
        "opcoes": [
          "56",
          "68",
          "71",
          "89",
          "100"
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L07-C19-M137-139",
    "livro": 7,
    "capitulo": 19,
    "referencia": "Livro 7 • Grupo 9 • Módulos 137 a 139",
    "tituloBloco": "Tipos de média",
    "tituloForm": "[CMAT • 8EF] L07 • C19 • M137-139 — Tarefa: Tipos de média",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 8",
        "texto": "Se a média de altura de três pessoas é 1,78 m, é correto afirmar que pelo menos uma das três pessoas tem exatamente 1,78 m de altura?",
        "opcoes": [
          "Sim, pois a média aritmética sempre coincide com um dos valores do conjunto.",
          "Sim, pois com três pessoas a média é sempre igual ao valor central.",
          "Não, pois a média é um valor representativo do conjunto; por exemplo, alturas de 1,70 m, 1,80 m e 1,84 m têm média 1,78 m sem que nenhuma delas seja 1,78 m.",
          "Não, pois a média aritmética nunca pode ser igual a nenhum dos valores do conjunto."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9a",
        "texto": "Se a média de altura entre duas pessoas é 1,86 m, qual deverá ser a altura de uma delas se a outra tiver 1,78 m de altura?",
        "opcoes": [
          "1,82 m",
          "1,90 m",
          "1,92 m",
          "1,94 m"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9b",
        "texto": "Se a média de altura entre duas pessoas é 1,86 m, qual deverá ser a altura de uma delas se a outra tiver 2,06 m de altura?",
        "opcoes": [
          "1,66 m",
          "1,76 m",
          "1,96 m",
          "1,60 m"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10 — Avaliação Nacional",
        "texto": "Em certo concurso de dança, um candidato participa de três apresentações. Devido ao grau de dificuldade, cada apresentação tem um peso atribuído à respectiva nota. A tabela apresentada no livro didático mostra a nota que certo candidato recebeu em cada apresentação, bem como o respectivo peso. A nota final desse candidato será dada pela média ponderada das notas de acordo com os pesos. Então, de acordo com os valores da tabela, a nota final desse candidato deverá ser",
        "opcoes": [
          "9,0",
          "8,6",
          "8,0",
          "7,6",
          "7,5"
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L07-C19-M140-141",
    "livro": 7,
    "capitulo": 19,
    "referencia": "Livro 7 • Grupo 9 • Módulos 140 e 141",
    "tituloBloco": "Calculando média em uma tabela de frequência",
    "tituloForm": "[CMAT • 8EF] L07 • C19 • M140-141 — Tarefa: Calculando média em uma tabela de frequência",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4",
        "texto": "Uma máquina usada em uma indústria tem capacidade para encher garrafas de suco de 500 mL, mas apresentou um problema em um lote. Um funcionário recolheu uma amostra com várias garrafas desse lote e organizou os volumes na tabela de classes apresentada no livro didático. Com base nessa tabela, qual é a quantidade média de suco nas garrafas da amostra?",
        "opcoes": [
          "425,0 mL",
          "433,0 mL",
          "441,5 mL",
          "450,0 mL"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5",
        "texto": "Uma amostra de 60 sacos de açúcar de certa marca foi recolhida de um supermercado para avaliar a massa. A tabela apresentada no livro didático mostra a frequência de massa associada a cada intervalo indicado. Qual é a massa média de açúcar nos sacos recolhidos?",
        "opcoes": [
          "2,75 kg",
          "2,90 kg",
          "2,80 kg",
          "3,00 kg"
        ],
        "correta": 2,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L07-C19-M142",
    "livro": 7,
    "capitulo": 19,
    "referencia": "Livro 7 • Grupo 9 • Módulo 142",
    "tituloBloco": "Moda e mediana",
    "tituloForm": "[CMAT • 8EF] L07 • C19 • M142 — Tarefa: Moda e mediana",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Procurando organizar e analisar as notas obtidas por seus alunos, um professor de História registrou, na tabela apresentada no livro didático, a quantidade de alunos que obteve cada nota. Qual é a mediana das notas registradas nessa tabela?",
        "opcoes": [
          "5",
          "5,5",
          "7",
          "6"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Ainda com base na tabela de notas do professor de História apresentada no livro didático, qual é a moda das notas dos alunos?",
        "opcoes": [
          "6",
          "5",
          "7",
          "8"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7 — Avaliação Nacional",
        "texto": "Um pesquisador realizava uma pesquisa sobre o número de pessoas que moravam em cada domicílio de uma rua. À medida que perguntava, anotava as quantidades em um papel. Veja seu registro após realizar a pesquisa em 15 domicílios: 2, 3, 6, 9, 10, 2, 7, 6, 2, 1, 1, 5, 2, 3, 1. O número de pessoas que mora em cada um desses quinze domicílios formou uma série numérica. A mediana desses valores será",
        "opcoes": [
          "2",
          "3",
          "4",
          "5",
          "6"
        ],
        "correta": 1,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L07-C19-M143-144",
    "livro": 7,
    "capitulo": 19,
    "referencia": "Livro 7 • Grupo 9 • Módulos 143 e 144",
    "tituloBloco": "Problemas de Estatística",
    "tituloForm": "[CMAT • 8EF] L07 • C19 • M143-144 — Tarefa: Problemas de Estatística",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "O gráfico apresentado no livro didático mostra como variou o volume de água em um reservatório ao longo das horas inteiras de 12 h a 19 h. Considerando apenas horas inteiras, qual foi o volume médio de água nesse reservatório durante o período indicado?",
        "opcoes": [
          "5 500,0 L",
          "5 537,5 L",
          "5 550,0 L",
          "5 600,0 L"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Ainda com base no gráfico do reservatório (12 h a 19 h) apresentado no livro didático, em quais horas inteiras o volume de água ficou acima da média e em quais ficou abaixo da média, respectivamente?",
        "opcoes": [
          "Acima: 13 h, 15 h e 19 h; abaixo: 12 h, 14 h, 16 h, 17 h e 18 h.",
          "Acima: 13 h, 15 h, 16 h, 18 h e 19 h; abaixo: 12 h, 14 h e 17 h.",
          "Acima: 13 h, 15 h, 18 h e 19 h; abaixo: 12 h, 14 h, 16 h e 17 h.",
          "Acima: 12 h, 14 h, 16 h e 17 h; abaixo: 13 h, 15 h, 18 h e 19 h."
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "De acordo com o gráfico do volume de água no reservatório apresentado no livro didático, em qual horário inteiro o volume esteve mais próximo da média calculada?",
        "opcoes": [
          "13 h",
          "15 h",
          "18 h",
          "16 h"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6d",
        "texto": "Considerando que a oscilação do volume de água ocorreu exatamente como indicam os segmentos do gráfico no livro didático, entre horas inteiras consecutivas, em quantos momentos o volume de água foi exatamente igual à média calculada?",
        "opcoes": [
          "5 momentos",
          "3 momentos",
          "4 momentos",
          "6 momentos"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Um funcionário anotou a quantidade de passageiros em 14 viagens de ônibus durante uma semana: 32, 37, 30, 40, 36, 32, 35, 30, 32, 35, 28, 42, 30, 32. Qual alternativa apresenta essa série de dados corretamente organizada em ordem crescente?",
        "opcoes": [
          "28, 30, 30, 32, 32, 32, 32, 35, 35, 36, 37, 40, 42",
          "28, 30, 30, 30, 32, 32, 32, 32, 35, 35, 36, 37, 40, 42",
          "28, 30, 30, 30, 32, 32, 32, 35, 35, 35, 36, 37, 40, 42",
          "28, 30, 30, 32, 32, 32, 35, 35, 36, 36, 37, 40, 42, 42"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Com base na série de passageiros registrada nas 14 viagens (32, 37, 30, 40, 36, 32, 35, 30, 32, 35, 28, 42, 30, 32), quais são, respectivamente, a moda e a mediana dessa série numérica?",
        "opcoes": [
          "Moda = 30 e mediana = 32",
          "Moda = 32 e mediana = 33,5",
          "Moda = 32 e mediana = 32",
          "Moda = 32 e mediana = 35"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Qual é a média aritmética simples aproximada (com uma casa decimal) do número de passageiros por viagem na série 32, 37, 30, 40, 36, 32, 35, 30, 32, 35, 28, 42, 30, 32?",
        "opcoes": [
          "32,0 passageiros",
          "34,5 passageiros",
          "35,2 passageiros",
          "33,6 passageiros"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8 — Avaliação Nacional",
        "texto": "Um professor de Educação Física mediu a altura de 10 alunos que participariam de uma equipe esportiva. Ele verificou algumas coincidências de alturas, com repetições. O gráfico apresentado no livro didático mostra a distribuição das alturas em relação à quantidade de alunos. Nesse caso, a média de altura dos jogadores é de",
        "opcoes": [
          "1,46 m",
          "1,56 m",
          "1,66 m",
          "1,69 m",
          "2,50 m"
        ],
        "correta": 2,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C20-M145-147",
    "livro": 8,
    "capitulo": 20,
    "referencia": "Livro 8 • Grupo 10 • Módulos 145 a 147",
    "tituloBloco": "Inequações do 1º grau",
    "tituloForm": "[CMAT • 8EF] L08 • C20 • M145-147 — Tarefa: Inequações do 1º grau",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 11a",
        "texto": "Considerando o conjunto dos números reais (U = ℝ), qual é o conjunto solução da inequação do 1º grau 3(2x – 1) > 27?",
        "opcoes": [
          "S = {x ∈ ℝ | x > 4}",
          "S = {x ∈ ℝ | x > 5}",
          "S = {x ∈ ℝ | x < 5}",
          "S = {x ∈ ℝ | x ≥ 5}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11b",
        "texto": "Considerando o conjunto dos números reais (U = ℝ), qual é o conjunto solução da inequação do 1º grau 3x – 2(x – 1) < 40 + 2x?",
        "opcoes": [
          "S = {x ∈ ℝ | x < –38}",
          "S = {x ∈ ℝ | x > 38}",
          "S = {x ∈ ℝ | x > –38}",
          "S = {x ∈ ℝ | x < 42}"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11c",
        "texto": "Considerando o conjunto dos números reais (U = ℝ), qual é o conjunto solução da inequação do 1º grau 1 – 2(x + 3) + x ≤ 9?",
        "opcoes": [
          "S = {x ∈ ℝ | x ≤ –14}",
          "S = {x ∈ ℝ | x ≥ 14}",
          "S = {x ∈ ℝ | x ≤ 14}",
          "S = {x ∈ ℝ | x ≥ –14}"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11d",
        "texto": "Considerando o conjunto dos números reais (U = ℝ), qual é o conjunto solução da inequação do 1º grau 4(3x – 2) – 10x ≥ 2 + 3(x + 1)?",
        "opcoes": [
          "S = {x ∈ ℝ | x ≤ –13}",
          "S = {x ∈ ℝ | x ≥ –13}",
          "S = {x ∈ ℝ | x ≤ 13}",
          "S = {x ∈ ℝ | x ≥ –3}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12 — Avaliação Nacional",
        "texto": "A inequação 2(x – 1) ≥ 3(x + 1) foi escrita por um estudante quando procurava números em que o dobro de seu antecessor era maior ou igual ao triplo de seu sucessor. Agora, caso ele resolva essa inequação de forma correta, considerando os números reais, o conjunto solução S será dado por:",
        "opcoes": [
          "S = {x ∈ ℝ | x ≤ –5}",
          "S = {x ∈ ℝ | x ≥ –5}",
          "S = {x ∈ ℝ | x ≤ –2}",
          "S = {x ∈ ℝ | x ≥ 1}",
          "S = {x ∈ ℝ | x ≤ 5}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13a",
        "texto": "Considerando U = ℝ, qual é o conjunto solução da inequação (5 – x)/4 > 3 – x?",
        "opcoes": [
          "S = {x ∈ ℝ | x < 7/3}",
          "S = {x ∈ ℝ | x > 7/3}",
          "S = {x ∈ ℝ | x > 7/5}",
          "S = {x ∈ ℝ | x > –7/3}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13b",
        "texto": "Considerando U = ℝ, qual é o conjunto solução da inequação (6 – 7x)/2 > (5x – 2)/3?",
        "opcoes": [
          "S = {x ∈ ℝ | x > 22/31}",
          "S = {x ∈ ℝ | x < 14/31}",
          "S = {x ∈ ℝ | x < 22/31}",
          "S = {x ∈ ℝ | x < 22/11}"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13c",
        "texto": "Considerando U = ℝ, qual é o conjunto solução da inequação –x + (x + 1)/5 ≤ 1/3 – (x – 2)?",
        "opcoes": [
          "S = {x ∈ ℝ | x ≥ 32/3}",
          "S = {x ∈ ℝ | x ≤ 28/3}",
          "S = {x ∈ ℝ | x ≤ –32/3}",
          "S = {x ∈ ℝ | x ≤ 32/3}"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13d",
        "texto": "Considerando U = ℝ, qual é o conjunto solução da inequação –(–1 – x) + 2x < 4 – 2 · (1 – 3x) + 2x?",
        "opcoes": [
          "S = {x ∈ ℝ | x > –1/5}",
          "S = {x ∈ ℝ | x < –1/5}",
          "S = {x ∈ ℝ | x > 1/5}",
          "S = {x ∈ ℝ | x > –3/5}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13e",
        "texto": "Considerando U = ℝ, qual é o conjunto solução da inequação 3x – 2(2x + 1) ≤ (x – 4)/5?",
        "opcoes": [
          "S = {x ∈ ℝ | x ≤ –1}",
          "S = {x ∈ ℝ | x ≥ –1}",
          "S = {x ∈ ℝ | x ≥ 1}",
          "S = {x ∈ ℝ | x ≥ –7/3}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13f",
        "texto": "Considerando U = ℝ, qual é o conjunto solução da inequação 2x – (1 – x)/3 ≥ 1 + 4x/9?",
        "opcoes": [
          "S = {x ∈ ℝ | x ≤ 12/17}",
          "S = {x ∈ ℝ | x ≥ 6/17}",
          "S = {x ∈ ℝ | x ≥ 12/17}",
          "S = {x ∈ ℝ | x ≥ 12/11}"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C20-M148-150",
    "livro": 8,
    "capitulo": 20,
    "referencia": "Livro 8 • Grupo 10 • Módulos 148 a 150",
    "tituloBloco": "Situações-problema envolvendo inequaões do 1º grau",
    "tituloForm": "[CMAT • 8EF] L08 • C20 • M148-150 — Tarefa: Situações-problema envolvendo inequaões do 1º grau",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 9",
        "texto": "Em uma escola, o critério de avaliação para a aprovação ou a reprovação dos alunos é feito por meio do cálculo da média ponderada das notas dos quatro bimestres. Caso o aluno obtenha média igual ou maior que 5, ele será aprovado. Se ele obtiver média menor que 5, será reprovado. As notas de Matemática de Felipe nos três primeiros bimestres, com seus respectivos pesos, são: 1º bimestre (peso 1, nota 7), 2º bimestre (peso 2, nota 6), 3º bimestre (peso 3, nota 5) e 4º bimestre (peso 4, nota desconhecida). Felipe quer saber qual a menor nota que ele deve obter no último bimestre para ser aprovado. Sua nota deverá ser, no mínimo:",
        "opcoes": [
          "4",
          "4,5",
          "5",
          "5,5",
          "6"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10a",
        "texto": "O quádruplo do antecessor de um número natural x deve ser maior ou igual ao triplo do sucessor desse mesmo número x. Qual inequação traduz corretamente essa situação?",
        "opcoes": [
          "4x – 1 ≥ 3x + 1",
          "4(x + 1) ≥ 3(x – 1)",
          "4(x – 1) > 3(x + 1)",
          "4(x – 1) ≥ 3(x + 1)"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10b",
        "texto": "Considerando que o quádruplo do antecessor de um número natural x deve ser maior ou igual ao triplo do sucessor desse mesmo número x, qual é o conjunto solução dessa inequação em U = ℕ?",
        "opcoes": [
          "S = {x ∈ ℕ | x ≥ 7}",
          "S = {x ∈ ℕ | x > 7}",
          "S = {x ∈ ℕ | x ≤ 7}",
          "S = {x ∈ ℕ | x ≥ 1}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Em uma prova de gincana, com base em Conhecimentos Gerais, foi proposta a resolução da seguinte inequação no conjunto dos números reais (U = ℝ): 3x – (5x – 1) > –3(2x + 8) – 14. Qual deve ser seu conjunto solução?",
        "opcoes": [
          "S = {x ∈ ℝ | x < –39/4}",
          "S = {x ∈ ℝ | x > –39/4}",
          "S = {x ∈ ℝ | x > 39/4}",
          "S = {x ∈ ℝ | x > –37/4}"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12 — Avaliação Nacional",
        "texto": "Ao começar uma aula, um professor disse aos alunos: “Para o assunto que começaremos neste momento, preciso de certo número natural x, tal que a diferença entre o dobro desse número e cinco seja maior que nove.” É correto concluir que o número de que esse professor precisa é dado no conjunto:",
        "opcoes": [
          "S = {x ∈ ℕ | x > 7}",
          "S = {x ∈ ℕ | x < 7}",
          "S = {x ∈ ℕ | x > 8}",
          "S = {x ∈ ℕ | x > 9}",
          "S = {x ∈ ℕ | x > 12}"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C20-M151-153",
    "livro": 8,
    "capitulo": 20,
    "referencia": "Livro 8 • Grupo 10 • Módulos 151 a 153",
    "tituloBloco": "Sistema de inequações do 1º grau",
    "tituloForm": "[CMAT • 8EF] L08 • C20 • M151-153 — Tarefa: Sistema de inequações do 1º grau",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7",
        "texto": "Considerando o conjunto dos números reais (U = ℝ), qual é o conjunto solução da inequação simultânea 7 + 2x ≤ x + 3 ≤ 4x + 33?",
        "opcoes": [
          "S = {x ∈ ℝ | –10 < x < –4}",
          "S = {x ∈ ℝ | –4 ≤ x ≤ 10}",
          "S = {x ∈ ℝ | –10 ≤ x ≤ –4}",
          "S = {x ∈ ℝ | 4 ≤ x ≤ 10}"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Considerando o conjunto dos números reais (U = ℝ), qual é o conjunto solução do sistema de inequações formado por 8 + x/3 > x e (x – 1)/4 ≤ (x + 1)/5?",
        "opcoes": [
          "S = {x ∈ ℝ | 9 ≤ x < 12}",
          "S = {x ∈ ℝ | x < 12}",
          "S = {x ∈ ℝ | x ≥ 9}",
          "S = {x ∈ ℝ | x ≤ 9}"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 9 — Avaliação Nacional",
        "texto": "Quando Edson nasceu, seu irmão João ficou muito enciumado. Anos depois, a história repetiu-se com Edson, pois ele sentiu o mesmo quando nasceu a “maninha” Marisa. Hoje, os três irmãos são muito amigos e companheiros. Marisa está com 12 anos e João, com 18 anos. Qual das alternativas pode expressar a idade atual I de Edson por meio de desigualdades?",
        "opcoes": [
          "I < 12",
          "I > 18",
          "12 < I < 18",
          "0 < I < 12",
          "0 < I < 8"
        ],
        "correta": 2,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C20-M154-156",
    "livro": 8,
    "capitulo": 20,
    "referencia": "Livro 8 • Grupo 10 • Módulos 154 a 156",
    "tituloBloco": "Situações-problema envolvendo sistema de inequações do 1º grau",
    "tituloForm": "[CMAT • 8EF] L08 • C20 • M154-156 — Tarefa: Situações-problema envolvendo sistema de inequações do 1º grau",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Considerando U = ℝ, traduza para a linguagem algébrica e resolva o sistema formado pelas seguintes condições: (I) a soma de 5x com 8 é maior ou igual ao triplo de x; (II) o dobro do sucessor de um número x é maior que a soma de 5 com o triplo de x. Qual é o conjunto solução comum?",
        "opcoes": [
          "S = {x ∈ ℝ | –4 ≤ x < –3}",
          "S = {x ∈ ℝ | –4 < x ≤ –3}",
          "S = {x ∈ ℝ | –3 < x ≤ 4}",
          "S = {x ∈ ℝ | x ≥ –4}"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6 — Avaliação Nacional",
        "texto": "Um professor de Matemática lançou o seguinte desafio aos alunos: “Preciso de um número inteiro que tenha as duas características seguintes: o sucessor desse número é menor ou igual a 4; o seu antecessor é menor que seu dobro.” Raquel, sempre atenta às aulas, rapidamente escreveu o sistema de inequações x + 1 ≤ 4 e x – 1 < 2x, em que x é o número procurado. Resolvendo corretamente esse sistema de inequações, deve-se concluir que o número procurado pelo professor pertence ao conjunto S dado por:",
        "opcoes": [
          "S = {–1, 0, 1, 2, 3}",
          "S = {–1, 0, 1, 2}",
          "S = {..., 1, 2, 3}",
          "S = {0, 1, 2, 3}",
          "S = {2, 3}"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C21-M157",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 157",
    "tituloBloco": "Distância entre dois pontos",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M157 — Tarefa: Distância entre dois pontos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Um atleta que está treinando corrida em uma quadra quer se deslocar de um vértice do retângulo o qual delimita a quadra até o vértice oposto. Como é chamado o segmento de reta que indica a menor distância a qual ele poderá percorrer entre esses dois vértices?",
        "opcoes": [
          "Perímetro",
          "Diagonal",
          "Altura",
          "Mediana"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Em uma circunferência de raio medindo 10 cm, qual é a maior distância, medida em centímetros por um número inteiro, em que um ponto pode ser assinalado na região interna em relação ao centro dessa circunferência?",
        "opcoes": [
          "10 cm",
          "11 cm",
          "9 cm",
          "8 cm"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Considere que um navio saia de um porto e navegue até uma ilha distante dele 500 km. Essa trajetória percorrida pelo navio em alto-mar poderá ser feita em linha reta?",
        "opcoes": [
          "Sim, pois a menor distância sobre a superfície do mar é sempre um segmento de reta.",
          "Sim, desde que o navio mantenha velocidade constante e não desvie de obstáculos.",
          "Não, pois a distância de 500 km impede qualquer navegação em direção fixa.",
          "Não, pois a superfície da Terra é esférica e a trajetória sobre o mar acompanha essa curvatura, formando uma linha curva."
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C21-M158",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 158",
    "tituloBloco": "Circunferência, corda e diâmetro",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M158 — Tarefa: Circunferência, corda e diâmetro",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7",
        "texto": "A figura mostra um esboço da vista superior de uma praça circular. Há uma calçada no contorno, passando pelos pontos A, B, C e D. Além disso, há uma calçada no diâmetro AC. Uma pessoa sai do ponto A em direção ao ponto C, passando por B. Depois, cruza a praça novamente até o ponto A e volta ao ponto C, mas passando por D. Se OC = 50 m, quantos metros essa pessoa terá andado? Considere π = 3,14.",
        "opcoes": [
          "207 m",
          "257 m",
          "314 m",
          "414 m",
          "514 m"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "O raio do pneu de certo modelo de bicicleta mede 30 cm. Sendo π = 3,14, que distância a bicicleta percorrerá após um giro completo desse pneu?",
        "opcoes": [
          "188,4 cm",
          "94,2 cm",
          "376,8 cm",
          "157,0 cm"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C21-M159",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 159",
    "tituloBloco": "Partes do círculo",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M159 — Tarefa: Partes do círculo",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4a",
        "texto": "Em um parque de diversões, uma grande estrutura cilíndrica será usada para construir um túnel para um pequeno trem que se movimenta sobre trilhos. Parte dela será enterrada no chão, e a figura mostra a vista frontal desse túnel, sendo a região colorida de marrom a parte enterrada, e o segmento AB, a base onde o trilho será instalado. Que nome se dá ao segmento AB traçado na circunferência?",
        "opcoes": [
          "Raio",
          "Corda",
          "Diâmetro",
          "Arco"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 4b",
        "texto": "Na vista frontal do túnel mostrada na figura do exercício 4, em que o segmento AB representa a base do trilho e a região colorida de marrom representa a parte enterrada do círculo, que nome se dá à região colorida de marrom?",
        "opcoes": [
          "Setor circular",
          "Coroa circular",
          "Segmento circular",
          "Zona circular"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5",
        "texto": "Felipe quis desenhar uma zona circular e fez a figura mostrada no livro. Ele conseguiu o que queria?",
        "opcoes": [
          "Sim, pois a região destacada está contida no interior do círculo entre duas cordas quaisquer.",
          "Sim, pois a região destacada não passa pelo centro O do círculo.",
          "Não, pois uma zona circular deve obrigatoriamente conter o centro O do círculo.",
          "Não, pois uma zona circular deve ser delimitada por duas cordas paralelas, e as cordas traçadas por Felipe não são paralelas."
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C21-M160",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 160",
    "tituloBloco": "Posição relativa de reta e circunferência",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M160 — Tarefa: Posição relativa de reta e circunferência",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Considere uma circunferência com raio medindo 8 cm. Qual deve ser a distância, em centímetros, de uma reta r ao centro dessa circunferência para que ela seja tangente à circunferência?",
        "opcoes": [
          "8 cm",
          "4 cm",
          "16 cm",
          "9 cm"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Considere uma circunferência com raio medindo 8 cm. Qual das distâncias a seguir pode ser a distância de uma reta r ao centro dessa circunferência para que ela seja externa à circunferência?",
        "opcoes": [
          "6 cm",
          "10 cm",
          "8 cm",
          "7,5 cm"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6c",
        "texto": "Considere uma circunferência com raio medindo 8 cm. Qual das distâncias a seguir pode ser a distância de uma reta r ao centro dessa circunferência para que ela seja secante à circunferência?",
        "opcoes": [
          "8 cm",
          "9 cm",
          "5 cm",
          "12 cm"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7",
        "texto": "Considere uma reta e uma circunferência contidas em um mesmo plano. Qual é a quantidade máxima de pontos que a reta e a circunferência podem ter em comum?",
        "opcoes": [
          "1 ponto, quando a reta é tangente à circunferência.",
          "3 pontos, quando a reta passa pelo centro da circunferência.",
          "Infinitos pontos, quando a reta é interna à circunferência.",
          "2 pontos, quando a reta é secante à circunferência."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Se o diâmetro de uma circunferência mede 17 cm, a que distância do centro passará uma reta tangente a essa circunferência?",
        "opcoes": [
          "8,5 cm",
          "17 cm",
          "34 cm",
          "7,5 cm"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C21-M161",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 161",
    "tituloBloco": "Posição relativa de duas circunferências",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M161 — Tarefa: Posição relativa de duas circunferências",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Quantas retas tangentes comuns diferentes podem ser traçadas em duas circunferências que sejam secantes?",
        "opcoes": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Quantas retas tangentes comuns diferentes podem ser traçadas em duas circunferências que sejam exteriores?",
        "opcoes": [
          "2",
          "3",
          "4",
          "1"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5c",
        "texto": "Quantas retas tangentes comuns diferentes podem ser traçadas em duas circunferências que sejam tangentes exteriores?",
        "opcoes": [
          "1",
          "2",
          "4",
          "3"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5d",
        "texto": "Quantas retas tangentes comuns diferentes podem ser traçadas em duas circunferências que sejam tangentes interiores?",
        "opcoes": [
          "1",
          "0",
          "2",
          "3"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6 — OBMEP",
        "texto": "Maria desenhou duas circunferências e duas retas, determinando 11 pontos de intersecção, como mostra a figura. Se ela desenhar mais três retas distintas entre si e as demais, qual será, no total, o maior número possível de pontos de intersecção?",
        "opcoes": [
          "17",
          "24",
          "32",
          "40",
          "54"
        ],
        "correta": 2,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C21-M162",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 162",
    "tituloBloco": "Segmentos tangentes",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M162 — Tarefa: Segmentos tangentes",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5a",
        "texto": "O perímetro do triângulo ABC representado na figura é de 129,4 cm, e os pontos T, U e V são pontos de tangência da circunferência inscrita com o triângulo. De acordo com as informações dadas na figura, qual é a medida x?",
        "opcoes": [
          "20 cm",
          "24,7 cm",
          "44,7 cm",
          "64,7 cm"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Ainda sobre o triângulo ABC de perímetro 129,4 cm com circunferência inscrita tangente nos pontos T, U e V, de acordo com as informações da figura, qual é a medida y?",
        "opcoes": [
          "24,7 cm",
          "40 cm",
          "20 cm",
          "14,7 cm"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6a",
        "texto": "Na figura do item a, temos uma circunferência inscrita no triângulo PQR, sendo A, B e C os pontos de tangência. De acordo com as medidas indicadas na figura, qual é o valor de x?",
        "opcoes": [
          "6 cm",
          "9 cm",
          "15 cm",
          "3 cm"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6b",
        "texto": "Na figura do item b, temos uma circunferência inscrita no triângulo PRT, sendo A, B e C os pontos de tangência. De acordo com as medidas indicadas na figura, qual é o valor de x?",
        "opcoes": [
          "22 cm",
          "12 cm",
          "10 cm",
          "2 cm"
        ],
        "correta": 0,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C21-M163",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 163",
    "tituloBloco": "Quadriláteros circunscritíveis",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M163 — Tarefa: Quadriláteros circunscritíveis",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "Certo trapézio retângulo circunscritível a uma circunferência apresenta os lados paralelos medindo (6x) cm e (3x) cm, e os lados não paralelos medindo (2x + 3) cm e (5x) cm. Qual é o número decimal correspondente ao valor de x nessa situação?",
        "opcoes": [
          "0,75",
          "1,5",
          "2,5",
          "3,0"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "A figura mostra um esquema da vista superior de um objeto cilíndrico que está guardado dentro de uma caixa com forma de prisma. A base do prisma é um trapézio isósceles com bases medindo 198 mm e 116 mm. Nessas condições, qual deve ser a medida de cada um dos lados não paralelos do trapézio?",
        "opcoes": [
          "107 mm",
          "152 mm",
          "154 mm",
          "157 mm",
          "159 mm"
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C21-M164",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 164",
    "tituloBloco": "Arcos e circunferências",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M164 — Tarefa: Arcos e circunferências",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 5",
        "texto": "A figura mostra circunferências concêntricas de centro A, com o ângulo BÂC medindo 54°. Quais devem ser as medidas, em graus, dos arcos BDC e IJ, respectivamente?",
        "opcoes": [
          "54° e 306°",
          "54° e 54°",
          "306° e 54°",
          "306° e 27°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Determine o valor de x na figura, sendo O o centro da circunferência.",
        "opcoes": [
          "50°",
          "60°",
          "12°",
          "10°"
        ],
        "correta": 3,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C21-M165-166",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulos 165 e 166",
    "tituloBloco": "Ângulos inscritos na circunferência e ângulo de segmento",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M165-166 — Tarefa: Ângulos inscritos na circunferência e ângulo de segmento",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Na figura do item a, O é o centro da circunferência, o ângulo central mede 4x + 20° e o ângulo inscrito correspondente mede 3x – 15°. Quais são as medidas, em graus, do ângulo central e do ângulo inscrito em destaque, respectivamente?",
        "opcoes": [
          "120° e 60°",
          "100° e 50°",
          "60° e 120°",
          "140° e 70°"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Na figura do item b, O é o centro da circunferência, o ângulo central mede 6x e o ângulo inscrito correspondente mede 4x – 9°. Quais são as medidas, em graus, do ângulo central e do ângulo inscrito em destaque, respectivamente?",
        "opcoes": [
          "27° e 54°",
          "54° e 27°",
          "36° e 18°",
          "72° e 36°"
        ],
        "correta": 1,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "Determine a medida do ângulo de segmento α, considerando as informações da figura.",
        "opcoes": [
          "25°",
          "50°",
          "40°",
          "80°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 9",
        "texto": "Em certa circunferência, a medida de um ângulo central é dada por 5x – 15°. Em contrapartida, a medida de um ângulo inscrito correspondente é de 3x – 25°. Qual é a soma das medidas desses dois ângulos?",
        "opcoes": [
          "20°",
          "80°",
          "120°",
          "160°",
          "240°"
        ],
        "correta": 4,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L08-C21-M167",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 167",
    "tituloBloco": "Ângulos inscritos na semicircunferência e excêntricos",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M167 — Tarefa: Ângulos inscritos na semicircunferência e excêntricos",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4",
        "texto": "Determine a medida do diâmetro da circunferência representada na figura, sabendo que AB = 40 mm, BC = 30 mm e que A e C são extremidades de um diâmetro.",
        "opcoes": [
          "70 mm",
          "35 mm",
          "25 mm",
          "50 mm"
        ],
        "correta": 3,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5",
        "texto": "Calcule a medida, em graus, do arco AFD, sabendo que med(CGB) = 128° e tendo como referência a medida do ângulo dada na figura.",
        "opcoes": [
          "114°",
          "124,5°",
          "135°",
          "107°"
        ],
        "correta": 0,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 6",
        "texto": "Calcule a medida, em graus, do arco DEC, sabendo que med(AFB) = 141° e tendo como referência a medida do ângulo dada na figura.",
        "opcoes": [
          "100°",
          "59°",
          "50°",
          "82°"
        ],
        "correta": 1,
        "refVisual": true
      }
    ]
  },
  {
    "codigo": "L08-C21-M168",
    "livro": 8,
    "capitulo": 21,
    "referencia": "Livro 8 • Grupo 11 • Módulo 168",
    "tituloBloco": "Quadriláteros inscritíveis",
    "tituloForm": "[CMAT • 8EF] L08 • C21 • M168 — Tarefa: Quadriláteros inscritíveis",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 4",
        "texto": "Determine a medida de α no quadrilátero ABCD inscrito na circunferência representada na figura.",
        "opcoes": [
          "30°",
          "60°",
          "45°",
          "90°"
        ],
        "correta": 2,
        "refVisual": true
      },
      {
        "tag": "Ex. Proposto 5a",
        "texto": "Considere um quadrilátero inscritível ABCD cujos ângulos opostos medem Â = α + 15° e Ĉ = 4α – 5°. Qual é a medida de α?",
        "opcoes": [
          "38°",
          "32°",
          "36°",
          "34°"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 5b",
        "texto": "Considere um quadrilátero inscritível ABCD cujos ângulos opostos medem Â = 84° – α e Ĉ = 4α – 12°. Qual é a medida de α?",
        "opcoes": [
          "36°",
          "24°",
          "32°",
          "42°"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L09-C22-M169-171",
    "livro": 9,
    "capitulo": 22,
    "referencia": "Livro 9 • Grupo 12 • Módulos 169 a 171",
    "tituloBloco": "Problemas de contagem",
    "tituloForm": "[CMAT • 8EF] L09 • C22 • M169-171 — Tarefa: Problemas de contagem",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 10a",
        "texto": "Raquel quer vestir uma blusa, uma saia e um par de sapatos, escolhendo entre 9 blusas, 7 saias e 5 pares de sapatos disponíveis em seu guarda-roupa. Ela decidiu vestir cada combinação possível e registrar cada uma com uma fotografia em seu smartphone. Quantas fotografias ela deverá tirar?",
        "opcoes": [
          "21",
          "105",
          "315",
          "630"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10b",
        "texto": "Na situação de Raquel (9 blusas, 7 saias e 5 pares de sapatos, formando todas as combinações possíveis), ela estimou 30 segundos para fazer cada troca de peça e o respectivo registro fotográfico. Quantas horas, minutos e segundos serão necessários para concluir essa tarefa, sem interrupção?",
        "opcoes": [
          "2 horas, 37 minutos e 30 segundos",
          "2 horas, 15 minutos e 30 segundos",
          "3 horas, 17 minutos e 30 segundos",
          "1 hora, 57 minutos e 30 segundos"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10c",
        "texto": "Ainda considerando as combinações de roupa de Raquel (9 blusas, 7 saias e 5 pares de sapatos), se incluirmos 2 modelos diferentes de cinto para escolher em cada combinação, quantas serão as combinações possíveis incluindo esse acessório?",
        "opcoes": [
          "317",
          "630",
          "945",
          "1 260"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Paulo e alguns amigos reuniram-se em casa para confraternizar e resolveram dançar. Estavam presentes 12 homens e 15 mulheres, e um casal formado por um homem e uma mulher deveria começar a dança. De quantas maneiras diferentes esse casal pode ser formado para iniciar a dança?",
        "opcoes": [
          "27",
          "90",
          "150",
          "180"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Leandro vai jogar uma moeda três vezes e anotará cada um dos resultados, sendo eles cara ou coroa. Respeitando a ordem de lançamento, quantos são os resultados possíveis para os três lançamentos?",
        "opcoes": [
          "6",
          "8",
          "9",
          "12"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13",
        "texto": "Em uma aula de Arte, a professora sugeriu aos alunos que criassem uma bandeira com três listras verticais e um círculo no centro. Além disso, cada uma das listras deve ter uma cor diferente das demais, o mesmo ocorrendo com o círculo central — serão, portanto, quatro cores diferentes. Se foram sugeridas nove cores para escolher, quantas bandeiras diferentes, no total, podem ser feitas de acordo com a combinação de cores?",
        "opcoes": [
          "3 024",
          "6 561",
          "504",
          "1 512"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 14",
        "texto": "Uma senha será formada por uma vogal seguida de um algarismo e, depois, mais uma vogal. Nesse caso, uma das senhas pode ser A5E. Quantas dessas senhas não terão repetição de letra?",
        "opcoes": [
          "13",
          "14",
          "225",
          "200",
          "250"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L09-C22-M172-175",
    "livro": 9,
    "capitulo": 22,
    "referencia": "Livro 9 • Grupo 12 • Módulos 172 a 175",
    "tituloBloco": "Possibilidades e probabilidades",
    "tituloForm": "[CMAT • 8EF] L09 • C22 • M172-175 — Tarefa: Possibilidades e probabilidades",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 14a",
        "texto": "Qual alternativa apresenta corretamente todos os anagramas da palavra BOI?",
        "opcoes": [
          "BOI, BIO, OBI e IBO",
          "BOI, BIO, OBI, OIB, IBO, IOB e OOI",
          "BOI, BIO, OBI, OIB, IBO e IOB",
          "BOI, OIB e IBO"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 14b",
        "texto": "Qual alternativa apresenta corretamente todos os anagramas da palavra REI?",
        "opcoes": [
          "REI, RIE, ERI e IRE",
          "REI, RIE, ERI, EIR, IRE e REE",
          "REI, ERI e IRE",
          "REI, RIE, ERI, EIR, IRE e IER"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 14c",
        "texto": "Qual alternativa apresenta corretamente todos os anagramas da palavra PAZ?",
        "opcoes": [
          "PAZ, PZA, APZ e ZAP",
          "PAZ, PZA, APZ, AZP, ZAP e ZPA",
          "PAZ, PZA, APZ, AZP, ZAP e ZAA",
          "PAZ, APZ e ZPA"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 15",
        "texto": "Um casal pretende ter três filhos. Considerando que, para cada nascimento, as probabilidades de que seja menino ou menina são iguais (50%), qual é a probabilidade de que os três filhos sejam meninos?",
        "opcoes": [
          "1/8 (ou 12,5%)",
          "1/6 (ou cerca de 16,7%)",
          "1/4 (ou 25%)",
          "3/8 (ou 37,5%)"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 16",
        "texto": "Um jogo de “par ou ímpar” foi criado por um estudante. Nele, cada um dos dois jogadores deve mostrar um ou dois dedos. De acordo com a soma das unidades (dedos) mostrada, verifica-se se o número é par ou ímpar, indicando o ganhador conforme o tipo de número escolhido previamente. Existe probabilidade maior de se chegar a uma soma par?",
        "opcoes": [
          "Sim, pois existem duas somas pares diferentes (2 e 4) contra apenas uma soma ímpar (3), dando 2/3 de chance para par.",
          "Não, pois a soma ímpar é mais provável, ocorrendo em 3 dos 4 casos possíveis (75%).",
          "Não, pois há 4 resultados igualmente prováveis — (1, 1), (1, 2), (2, 1) e (2, 2) —, sendo 2 somas pares e 2 somas ímpares (50% para cada).",
          "Sim, pois como os dois jogadores podem mostrar 2 dedos, os resultados pares ocorrem em 75% das jogadas."
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 17",
        "texto": "Um dado honesto em forma de icosaedro, numerado de 1 a 20, será lançado. Qual deve ser a probabilidade de que o número sorteado seja um divisor de 60 e, ao mesmo tempo, múltiplo de 3?",
        "opcoes": [
          "4%",
          "5%",
          "15%",
          "20%",
          "25%"
        ],
        "correta": 3,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L09-C22-M176-177",
    "livro": 9,
    "capitulo": 22,
    "referencia": "Livro 9 • Grupo 12 • Módulos 176 e 177",
    "tituloBloco": "Amostras",
    "tituloForm": "[CMAT • 8EF] L09 • C22 • M176-177 — Tarefa: Amostras",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 7a",
        "texto": "Um estudante pretende escrever todos os anagramas da palavra BOLA, cada um em um pedaço de papel, para sortear um anagrama que comece e termine com uma vogal. Qual é o número de elementos do espaço amostral dessa situação?",
        "opcoes": [
          "12",
          "16",
          "24",
          "48"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7b",
        "texto": "Na situação dos anagramas da palavra BOLA escritos em pedaços de papel para sorteio, qual é o número de elementos do evento “sortear um anagrama que comece e termine com uma vogal”?",
        "opcoes": [
          "2",
          "4",
          "6",
          "8"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 7c",
        "texto": "Na situação dos anagramas da palavra BOLA escritos em pedaços de papel para sorteio, qual é a probabilidade de ocorrer o evento “sortear um anagrama que comece e termine com uma vogal”?",
        "opcoes": [
          "1/12",
          "1/8",
          "1/4",
          "1/6"
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 8",
        "texto": "No lançamento de um dado em forma de octaedro, com faces numeradas de 1 a 8, temos que, para determinado evento, n(E) = 2. Assim, é possível que esse evento seja relativo à escolha de",
        "opcoes": [
          "múltiplos de 1.",
          "divisores de 12.",
          "números primos.",
          "números pares maiores que 2.",
          "números do dado maiores que 6."
        ],
        "correta": 4,
        "refVisual": false
      }
    ]
  },
  {
    "codigo": "L09-C22-M178-180",
    "livro": 9,
    "capitulo": 22,
    "referencia": "Livro 9 • Grupo 12 • Módulos 178 a 180",
    "tituloBloco": "Resolução de problemas",
    "tituloForm": "[CMAT • 8EF] L09 • C22 • M178-180 — Tarefa: Resolução de problemas",
    "pendentePdf": false,
    "questoes": [
      {
        "tag": "Ex. Proposto 10a",
        "texto": "Tiago tem uma caixa com 36 canetas de cores diferentes. No entanto, três já não têm mais tinta, sendo uma vermelha, outra azul e a terceira marrom. Se ele pegar uma caneta dessa caixa, sem olhar, qual é a probabilidade de retirar uma caneta sem tinta?",
        "opcoes": [
          "1/12",
          "1/36",
          "1/9",
          "1/3"
        ],
        "correta": 0,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 10b",
        "texto": "Tiago tem uma caixa com 36 canetas de cores diferentes, das quais três já não têm mais tinta (uma vermelha, uma azul e uma marrom). Se ele pegar uma caneta dessa caixa, sem olhar, qual é a probabilidade de retirar uma caneta vermelha sem tinta?",
        "opcoes": [
          "1/12",
          "1/18",
          "1/36",
          "1/3"
        ],
        "correta": 2,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 11",
        "texto": "Uma senha é formada por uma sequência de algarismos (A) e letras (L), na forma ALAL, como 9M3T, podendo-se repetir. Considerando os 10 algarismos (de 0 a 9) e as 26 letras do alfabeto, quantas senhas diferentes com esse formato podemos criar ao todo?",
        "opcoes": [
          "6 760",
          "67 600",
          "58 500",
          "26 000"
        ],
        "correta": 1,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 12",
        "texto": "Jogando dois dados cúbicos honestos numerados de 1 a 6 e adicionando os números sorteados, podem-se obter somas que variam de 2 a 12. A probabilidade será a mesma para cada uma dessas somas possíveis?",
        "opcoes": [
          "Sim, pois como existem 11 somas possíveis (de 2 a 12), cada uma tem probabilidade igual a 1/11.",
          "Sim, pois ambos os dados são honestos e todas as faces têm a mesma chance de sair, tornando todas as somas equiprováveis.",
          "Não, pois apenas as somas pares são mais prováveis que as ímpares, sendo a soma 12 a de maior probabilidade.",
          "Não, pois cada soma ocorre de quantidades diferentes de maneiras; por exemplo, a soma 2 ocorre de 1 maneira (1/36), enquanto a soma 7 ocorre de 6 maneiras (6/36 = 1/6)."
        ],
        "correta": 3,
        "refVisual": false
      },
      {
        "tag": "Ex. Proposto 13",
        "texto": "Em uma sorveteria, há cinco sabores de sorvete de massa, sendo morango um deles, e cinco tipos diferentes de cobertura, sendo chocolate uma delas. Cada cliente, ao comprar um sorvete, escolhe um sabor de massa associado a um tipo de cobertura. Em uma ação promocional, o cliente pode comprar o sorvete sorteando um cartão com a fotografia do sorvete pronto, isto é, da massa com a cobertura. Na caixa, há tantos cartões quantas são as combinações possíveis. Qual é a probabilidade de sortear um cartão com a foto do sorvete de morango com cobertura de chocolate?",
        "opcoes": [
          "4%",
          "5%",
          "10%",
          "20%",
          "25%"
        ],
        "correta": 0,
        "refVisual": false
      }
    ]
  }
];
