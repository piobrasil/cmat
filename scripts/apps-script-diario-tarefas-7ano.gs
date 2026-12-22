/**
 * =========================================================================
 * CMAT — Central de Matemática (7º Ano)
 * DIÁRIO DE TAREFAS + PAINEL DE RESULTADOS CENTRALIZADO (1 SCRIPT PARA 117 MÓDULOS)
 * =========================================================================
 * Arquitetura aprovada (1A + 2A + 3A + 4A):
 *  - 1A: Identificação única pelo E-mail institucional do Google Sala de Aula
 *        (com rotina automática para ativar coleta de e-mail nos 117 Forms +
 *        aba oficial "Alunos" de chamada e fallback seguro por nome/turma).
 *  - 2A: 1 única Planilha-Mestre ("CMAT — Diário de Tarefas 7º Ano") com
 *        1 único Apps Script central servindo todos os 117 módulos da CMAT.
 *  - 3A: Sincronização automática (upsert sem duplicação) toda vez que o
 *        professor abrir o painel em sala + trava de horário por turma
 *        ("Consolidar/Travar Turma") para impedir que envios pós-correção
 *        alterem a nota quando outra turma tiver aula depois.
 *  - 4A: Modelo completo e flexível (registra Entrega E % de Acertos em abas
 *        próprias, com pesos configuráveis na aba Resumo_Notas) considerando
 *        sempre o 1º envio de cada aluno.
 *
 * COMO INSTALAR (1 ÚNICA VEZ):
 *  1. Crie uma Planilha Google chamada "CMAT — Diário de Tarefas 7º Ano".
 *  2. Vá em Extensões → Apps Script, apague o código inicial e cole este arquivo.
 *  3. Ajuste SENHA_PROFESSOR abaixo (deve ser igual à senha usada no painel).
 *  4. Salve, recarregue a planilha e use o menu "📘 CMAT • Diário de Tarefas":
 *       - 1. Preparar Estrutura da Planilha
 *       - 2. Mapear os 117 Formulários do Google Drive
 *       - 3. Ativar Coleta de E-mail Institucional nos 117 Forms
 *  5. Clique em Implantar → Nova implantação → App da Web:
 *       - Executar como: Eu
 *       - Quem tem acesso: Qualquer pessoa
 *     Copie a URL (/exec) e cole em CMAT_RESULTADOS_ENDPOINT_7ANO no
 *     arquivo CMAT_2027/dados/resultados-endpoints.js.
 * =========================================================================
 */

var SENHA_PROFESSOR = 'cmat';
var PREFIXO_TITULO_FORMS = '[CMAT • 7EF]';

// Turmas que devem permanecer na pergunta "Turma" dos Formulários desta série
// (ajuste para ['7º 1', '7º 2'], etc. se usar este script em outra série)
var TURMAS_PERMITIDAS_SERIE = ['7º 1', '7º 2'];

// Opcional: só preencha se criar o script avulso em script.google.com em vez de Extensões -> Apps Script.
// Se deixar vazio em um script avulso, o script cria automaticamente a planilha "CMAT — Diário de Tarefas 7º Ano" no seu Drive!
var ID_PLANILHA_DIARIO = '';
var NOME_PLANILHA_PADRAO = 'CMAT — Diário de Tarefas 7º Ano';

var ABA_RESUMO = 'Resumo_Notas';
var ABA_ENTREGAS = 'Entregas';
var ABA_ACERTOS = 'Acertos_Pct';
var ABA_HISTORICO = 'Historico_Envios';
var ABA_ALUNOS = 'Alunos';
var ABA_MODULOS = 'Config_Modulos';
var ABA_CORTES = 'Cortes_Turmas';

function obterPlanilhaDiario_() {
  var ativa = SpreadsheetApp.getActiveSpreadsheet();
  if (ativa) return ativa;

  var props = PropertiesService.getScriptProperties();
  var idSalvo = String(ID_PLANILHA_DIARIO || props.getProperty('CMAT_DIARIO_SHEET_ID') || '').trim();
  if (idSalvo) {
    try {
      return SpreadsheetApp.openById(idSalvo);
    } catch (e) {}
  }

  // Fallback para script avulso: cria a planilha automaticamente no Drive e guarda o ID
  var criada = SpreadsheetApp.create(NOME_PLANILHA_PADRAO);
  props.setProperty('CMAT_DIARIO_SHEET_ID', criada.getId());
  Logger.log('Planilha criada automaticamente: ' + criada.getUrl());
  return criada;
}

function notificar_(titulo, mensagem) {
  Logger.log('[' + titulo + '] ' + mensagem);
  try {
    SpreadsheetApp.getUi().alert(titulo, mensagem, SpreadsheetApp.getUi().ButtonSet.OK);
  } catch (e) {
    // Executado diretamente no editor do Apps Script (sem janela de planilha ativa)
  }
}

/* =========================================================================
 * 1. MENU DA PLANILHA E CONFIGURAÇÃO INICIAL
 * ========================================================================= */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('📘 CMAT • Diário de Tarefas')
    .addItem('1. Preparar Estrutura da Planilha', 'prepararEstruturaDiario')
    .addItem('2. Mapear os 117 Formulários do Drive', 'mapearFormulariosDoDrive')
    .addItem('3. Ativar Coleta de E-mail nos 117 Forms', 'ativarColetaEmailEmTodosForms')
    .addItem('4. Restringir Opções de Turma nos Forms', 'restringirTurmasEmTodosForms')
    .addSeparator()
    .addItem('🔄 Sincronizar Módulo Selecionado (aba Config_Modulos)', 'sincronizarModuloSelecionado')
    .addItem('🧮 Atualizar Fórmulas do Resumo de Notas', 'reconstruirFormulasResumo')
    .addSeparator()
    .addItem('🧹 Zerar Dados de Teste (Limpar para 2027)', 'zerarDadosDeTeste')
    .addToUi();
}

function colunaParaLetra_(col) {
  var temp;
  var letra = '';
  while (col > 0) {
    temp = (col - 1) % 26;
    letra = String.fromCharCode(temp + 65) + letra;
    col = (col - temp - 1) / 26;
  }
  return letra;
}

function prepararEstruturaDiario() {
  var ss = obterPlanilhaDiario_();

  garantirAbaResumo_(ss);
  garantirAbaMatriz_(ss, ABA_ENTREGAS, 'Entregas no Prazo (1 = Fez, PÓS = Pós-correção)');
  garantirAbaMatriz_(ss, ABA_ACERTOS, 'Aproveitamento (% de Acertos nas Tarefas no Prazo)');
  garantirAbaHistorico_(ss);
  garantirAbaAlunos_(ss);
  garantirAbaModulos_(ss);
  garantirAbaCortes_(ss);

  // Remove aba padrão "Página1" / "Sheet1" apenas se estiver vazia e houver outras abas
  var padroes = ['Página1', 'Sheet1'];
  for (var i = 0; i < padroes.length; i++) {
    var abaPadrao = ss.getSheetByName(padroes[i]);
    if (abaPadrao && ss.getSheets().length > 1 && abaPadrao.getLastRow() === 0) {
      ss.deleteSheet(abaPadrao);
    }
  }

  reconstruirFormulasResumo();

  notificar_(
    'Estrutura pronta!',
    'Planilha: ' + ss.getUrl() + '\n\n' +
    'Todas as abas do Diário de Tarefas foram criadas/verificadas:\n' +
    '• Resumo_Notas (nota automática com pesos ajustáveis)\n' +
    '• Entregas (matriz Aluno × Tarefa)\n' +
    '• Acertos_Pct (matriz de % de acertos)\n' +
    '• Historico_Envios (auditoria detalhada)\n' +
    '• Alunos (cole aqui a lista oficial de chamada com e-mails)\n' +
    '• Config_Modulos (mapa dos 117 Formulários)\n' +
    '• Cortes_Turmas (travas de horário pós-correção)'
  );
}

function garantirAbaResumo_(ss) {
  var aba = ss.getSheetByName(ABA_RESUMO);
  if (!aba) {
    aba = ss.insertSheet(ABA_RESUMO, 0);
  }

  if (aba.getLastRow() < 4) {
    aba.getRange('A1:H1').merge().setValue('CMAT — DIÁRIO DE TAREFAS (7º ANO) • PAINEL DE NOTAS')
      .setBackground('#0f172a').setFontColor('#ffffff').setFontWeight('bold').setFontSize(12);

    aba.getRange('A2').setValue('Peso Entrega:').setFontWeight('bold').setHorizontalAlignment('right');
    aba.getRange('B2').setValue(0.5).setNumberFormat('0%').setBackground('#fef3c7').setFontWeight('bold');

    aba.getRange('C2').setValue('Peso Acertos:').setFontWeight('bold').setHorizontalAlignment('right');
    aba.getRange('D2').setValue(0.5).setNumberFormat('0%').setBackground('#fef3c7').setFontWeight('bold');

    aba.getRange('E2').setValue('Nota Máxima:').setFontWeight('bold').setHorizontalAlignment('right');
    aba.getRange('F2').setValue(10).setNumberFormat('0.0').setBackground('#fef3c7').setFontWeight('bold');

    aba.getRange('G2').setValue('Tarefas Registradas:').setFontWeight('bold').setHorizontalAlignment('right');
    aba.getRange('H2').setValue(0)
      .setNumberFormat('0').setBackground('#e0f2fe').setFontWeight('bold');

    aba.getRange('A3:H3').merge()
      .setValue('Ajuste os pesos nas células amarelas (B2, D2 e F2) a qualquer momento — todas as notas são recalculadas automaticamente.')
      .setFontStyle('italic').setFontColor('#475569').setFontSize(9);

    var cabecalho = [[
      'Chave (E-mail Institucional)',
      'Nome Oficial',
      'Turma',
      'Tarefas Entregues',
      'Total de Tarefas',
      '% Entrega',
      '% Médio Acertos',
      'Nota de Tarefas'
    ]];
    aba.getRange(4, 1, 1, 8).setValues(cabecalho)
      .setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold');
    aba.setFrozenRows(4);
    aba.setColumnWidth(1, 250);
    aba.setColumnWidth(2, 230);
    aba.setColumnWidth(3, 120);
    aba.setColumnWidth(4, 135);
    aba.setColumnWidth(5, 135);
    aba.setColumnWidth(6, 120);
    aba.setColumnWidth(7, 160);
    aba.setColumnWidth(8, 135);
  }
  return aba;
}

function garantirAbaMatriz_(ss, nomeAba, notaTopo) {
  var aba = ss.getSheetByName(nomeAba);
  if (!aba) {
    aba = ss.insertSheet(nomeAba);
  }
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, 3).setValues([['Chave (E-mail)', 'Nome Oficial', 'Turma']])
      .setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold');
    aba.getRange('A1').setNote(notaTopo || '');
    aba.setFrozenRows(1);
    aba.setFrozenColumns(3);
    aba.setColumnWidths(1, 1, 240);
    aba.setColumnWidths(2, 1, 220);
    aba.setColumnWidths(3, 1, 80);
  }
  return aba;
}

function garantirAbaHistorico_(ss) {
  var aba = ss.getSheetByName(ABA_HISTORICO);
  if (!aba) {
    aba = ss.insertSheet(ABA_HISTORICO);
  }
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, 11).setValues([[
      'Chave Única (Atividade|Aluno)',
      'Código Atividade',
      'Turma',
      'Chave Aluno (E-mail)',
      'Nome',
      'Data/Hora 1º Envio',
      'Qtd Envios',
      'Acertos',
      'Total Questões',
      '% Acerto',
      'Status'
    ]]).setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold');
    aba.setFrozenRows(1);
  }
  return aba;
}

function garantirAbaAlunos_(ss) {
  var aba = ss.getSheetByName(ABA_ALUNOS);
  if (!aba) {
    aba = ss.insertSheet(ABA_ALUNOS);
  }
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, 5).setValues([[
      'E-mail Institucional',
      'Nome Oficial',
      'Turma',
      'Nº Chamada',
      'Origem'
    ]]).setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold');
    aba.setFrozenRows(1);
    aba.setColumnWidths(1, 1, 250);
    aba.setColumnWidths(2, 1, 240);
    aba.setColumnWidths(3, 1, 85);
    aba.setColumnWidths(4, 2, 110);
  }
  return aba;
}

function garantirAbaModulos_(ss) {
  var aba = ss.getSheetByName(ABA_MODULOS);
  if (!aba) {
    aba = ss.insertSheet(ABA_MODULOS);
  }
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, 7).setValues([[
      'Código Atividade',
      'Rótulo Coluna',
      'Título do Formulário',
      'Form ID',
      'Planilha Respostas ID (Opcional)',
      'Gabarito JSON (Manual/Override)',
      'Última Sincronização'
    ]]).setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold');
    aba.setFrozenRows(1);
    aba.setColumnWidths(1, 1, 175);
    aba.setColumnWidths(2, 1, 115);
    aba.setColumnWidths(3, 1, 340);
    aba.setColumnWidths(4, 2, 220);
    aba.setColumnWidths(6, 1, 240);
    aba.setColumnWidths(7, 1, 155);
  }
  return aba;
}

function garantirAbaCortes_(ss) {
  var aba = ss.getSheetByName(ABA_CORTES);
  if (!aba) {
    aba = ss.insertSheet(ABA_CORTES);
  }
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, 5).setValues([[
      'Código Atividade',
      'Turma',
      'Status',
      'Timestamp Corte (ms)',
      'Data/Hora do Corte'
    ]]).setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold');
    aba.setFrozenRows(1);
  }
  return aba;
}

/* =========================================================================
 * 2. MAPEAMENTO AUTOMÁTICO DOS 94 FORMULÁRIOS E COLETA DE E-MAIL
 * ========================================================================= */

function extrairCodigoDoTitulo_(titulo) {
  var texto = String(titulo || '');
  // Formato 7º Ano: "[CMAT • 7EF] L01 • Mat Cap. 1 • Mód. 1 e 2 — ..." ou "Geo Cap. 1 • Mód. 1 — ..."
  var match7 = texto.match(/L(\d+)\s*[•·-]\s*(Mat|Geo)\s+Cap\.\s*\d+\s*[•·-]\s*M[óo]d\.\s*(\d+)(?:\s*(?:e|-|–)\s*(\d+))?/i);
  if (match7) {
    var livro = ('0' + parseInt(match7[1], 10)).slice(-2);
    var isGeo = match7[2].toLowerCase() === 'geo';
    var m1 = ('0' + parseInt(match7[3], 10)).slice(-2);
    var modNorm = match7[4] ? (m1 + '-' + ('0' + parseInt(match7[4], 10)).slice(-2)) : m1;
    var prefixoComp = isGeo ? 'geo-mod-' : 'mod-';
    return {
      atividade: '7ef-l' + livro + '-' + prefixoComp + modNorm,
      rotulo: 'L' + livro + (isGeo ? '•G' : '•M') + modNorm,
      ordemLivro: parseInt(match7[1], 10),
      ordemMod: (isGeo ? 500 : 0) + parseInt(match7[3], 10)
    };
  }
  // Fallback legado: L01 • C01 • M01-02
  var match = texto.match(/L(\d+)[^\d]+(?:C\d+[^\d]+)?M(\d+(?:-\d+)?)/i);
  if (!match) return null;
  var livroF = ('0' + parseInt(match[1], 10)).slice(-2);
  var modPartes = match[2].split('-').map(function (n) {
    return ('0' + parseInt(n, 10)).slice(-2);
  });
  var modNormF = modPartes.join('-');
  return {
    atividade: '7ef-l' + livroF + '-mod-' + modNormF,
    rotulo: 'L' + livroF + '•M' + modNormF,
    ordemLivro: parseInt(match[1], 10),
    ordemMod: parseInt(modPartes[0], 10)
  };
}

function mapearFormulariosDoDrive() {
  var ss = obterPlanilhaDiario_();
  var abaMod = garantirAbaModulos_(ss);

  // Preserva gabaritos manuais e última sincronização já cadastrados
  var existentes = {};
  var dadosAtuais = abaMod.getDataRange().getValues();
  for (var i = 1; i < dadosAtuais.length; i++) {
    var codExist = String(dadosAtuais[i][0] || '').trim();
    if (!codExist) continue;
    existentes[codExist] = {
      sheetId: String(dadosAtuais[i][4] || '').trim(),
      gabaritoManual: String(dadosAtuais[i][5] || '').trim(),
      ultimaSync: String(dadosAtuais[i][6] || '').trim()
    };
  }

  // Agrupa candidatos por atividade para resolver eventuais duplicatas no Drive
  // priorizando sempre o formulário 100% múltipla escolha (sem questões dissertativas)
  var candidatosPorAtividade = {};
  var query = "mimeType = 'application/vnd.google-apps.form' and trashed = false and title contains '" +
    PREFIXO_TITULO_FORMS.replace(/'/g, "\\'") + "'";
  var arquivos = DriveApp.searchFiles(query);

  while (arquivos.hasNext()) {
    var arq = arquivos.next();
    var titulo = arq.getName();
    var info = extrairCodigoDoTitulo_(titulo);
    if (!info) continue;
    if (!candidatosPorAtividade[info.atividade]) {
      candidatosPorAtividade[info.atividade] = [];
    }
    candidatosPorAtividade[info.atividade].push({
      arq: arq,
      titulo: titulo,
      info: info,
      updatedMs: arq.getLastUpdated() ? arq.getLastUpdated().getTime() : 0
    });
  }

  function formularioEhMultiplaEscolhaPura_(formObj) {
    try {
      var itens = formObj.getItems();
      for (var k = 0; k < itens.length; k++) {
        if (itens[k].getType() === FormApp.ItemType.PARAGRAPH_TEXT) {
          return false;
        }
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  var encontrados = [];
  var codigos = Object.keys(candidatosPorAtividade);
  for (var c = 0; c < codigos.length; c++) {
    var lista = candidatosPorAtividade[codigos[c]];
    var escolhido = lista[0];
    var formAberto = null;

    if (lista.length > 1) {
      // Ordena do mais recente para o mais antigo e escolhe o primeiro 100% múltipla escolha
      lista.sort(function (a, b) { return b.updatedMs - a.updatedMs; });
      escolhido = lista[0];
      for (var j = 0; j < lista.length; j++) {
        try {
          var candForm = FormApp.openById(lista[j].arq.getId());
          if (formularioEhMultiplaEscolhaPura_(candForm)) {
            escolhido = lista[j];
            formAberto = candForm;
            break;
          }
        } catch (e) {}
      }
    }

    var info = escolhido.info;
    var formId = escolhido.arq.getId();
    var prev = existentes[info.atividade] || {};
    var sheetId = prev.sheetId || '';
    if (!sheetId) {
      try {
        var form = formAberto || FormApp.openById(formId);
        sheetId = form.getDestinationId() || '';
      } catch (e) {}
    }

    encontrados.push({
      atividade: info.atividade,
      rotulo: info.rotulo,
      titulo: escolhido.titulo,
      formId: formId,
      sheetId: sheetId,
      gabaritoManual: prev.gabaritoManual || '',
      ultimaSync: prev.ultimaSync || '',
      ordemLivro: info.ordemLivro,
      ordemMod: info.ordemMod
    });
  }

  encontrados.sort(function (a, b) {
    if (a.ordemLivro !== b.ordemLivro) return a.ordemLivro - b.ordemLivro;
    if (a.ordemMod !== b.ordemMod) return a.ordemMod - b.ordemMod;
    return a.atividade.localeCompare(b.atividade);
  });

  if (abaMod.getLastRow() > 1) {
    abaMod.getRange(2, 1, abaMod.getLastRow() - 1, 7).clearContent();
  }

  if (encontrados.length > 0) {
    var linhas = encontrados.map(function (item) {
      return [
        item.atividade,
        item.rotulo,
        item.titulo,
        item.formId,
        item.sheetId,
        item.gabaritoManual,
        item.ultimaSync
      ];
    });
    abaMod.getRange(2, 1, linhas.length, 7).setValues(linhas);
  }

  notificar_(
    'Mapeamento concluído!',
    'Foram encontrados e mapeados ' + encontrados.length + ' formulários com o prefixo "' + PREFIXO_TITULO_FORMS + '".\n\n' +
    'Planilha: ' + ss.getUrl() + '\n' +
    'Próximo passo: execute "ativarColetaEmailEmTodosForms" (ou o item 3 do menu).'
  );
}

function ativarColetaEmailEmTodosForms() {
  try {
    var ui = SpreadsheetApp.getUi();
    var resp = ui.alert(
      'Ativar Coleta de E-mail Institucional nos 117 Formulários',
      'Esta ação ativará "Coletar endereços de e-mail" em todos os formulários listados na aba Config_Modulos ' +
      '(e, quando disponível no domínio escolar, exigirá login na conta da escola).\n\n' +
      'Formulários que já coletam e-mail serão ignorados rapidamente.\nDeseja continuar?',
      ui.ButtonSet.YES_NO
    );
    if (resp !== ui.Button.YES) return;
  } catch (e) {
    // Executado diretamente no editor do Apps Script
  }

  var ss = obterPlanilhaDiario_();
  var abaMod = garantirAbaModulos_(ss);
  var linhas = abaMod.getDataRange().getValues();

  var inicio = Date.now();
  var atualizados = 0;
  var jaConfigurados = 0;
  var erros = 0;
  var pausadoPorTempo = false;

  for (var i = 1; i < linhas.length; i++) {
    // Evita atingir o limite de 6 minutos do Apps Script
    if (Date.now() - inicio > 270000) {
      pausadoPorTempo = true;
      break;
    }

    var formId = String(linhas[i][3] || '').trim();
    if (!formId) continue;

    try {
      var form = FormApp.openById(formId);
      if (form.collectsEmail()) {
        jaConfigurados += 1;
        continue;
      }
      form.setCollectEmail(true);
      // Em contas Google Workspace da escola, restringe ao domínio escolar
      try {
        form.setRequireLogin(true);
      } catch (errDomain) {}
      atualizados += 1;
    } catch (err) {
      erros += 1;
    }
  }

  var msg = 'Atualizados agora: ' + atualizados +
    '\nJá coletavam e-mail: ' + jaConfigurados +
    '\nErros/sem permissão: ' + erros;
  if (pausadoPorTempo) {
    msg += '\n\nO script pausou antes do limite de tempo do Google. Basta executar este mesmo item novamente para concluir os formulários restantes.';
  }

  notificar_('Coleta de E-mail Institucional', msg);
}

function restringirTurmasEmTodosForms() {
  var turmasAlvo = (Array.isArray(TURMAS_PERMITIDAS_SERIE) ? TURMAS_PERMITIDAS_SERIE : [])
    .map(function (t) { return String(t || '').trim(); })
    .filter(function (t) { return t.length > 0; });

  if (!turmasAlvo.length) {
    notificar_('Configuração pendente', 'Preencha TURMAS_PERMITIDAS_SERIE no topo do script antes de executar.');
    return;
  }

  try {
    var ui = SpreadsheetApp.getUi();
    var resp = ui.alert(
      'Restringir Opções de Turma nos Formulários',
      'Esta ação atualizará a pergunta de "Turma" em todos os formulários listados na aba Config_Modulos ' +
      'para exibir APENAS as opções:\n\n• ' + turmasAlvo.join('\n• ') + '\n\n' +
      'Formulários que já estiverem com essas exatas opções serão ignorados rapidamente.\nDeseja continuar?',
      ui.ButtonSet.YES_NO
    );
    if (resp !== ui.Button.YES) return;
  } catch (e) {
    // Executado diretamente no editor do Apps Script
  }

  var ss = obterPlanilhaDiario_();
  var abaMod = garantirAbaModulos_(ss);
  var linhas = abaMod.getDataRange().getValues();

  var inicio = Date.now();
  var atualizados = 0;
  var jaConfigurados = 0;
  var semCampoTurma = 0;
  var erros = 0;
  var pausadoPorTempo = false;

  for (var i = 1; i < linhas.length; i++) {
    if (Date.now() - inicio > 270000) {
      pausadoPorTempo = true;
      break;
    }

    var formId = String(linhas[i][3] || '').trim();
    if (!formId) continue;

    try {
      var form = FormApp.openById(formId);
      var itens = form.getItems();
      var encontrouCampo = false;
      var alterouEsteForm = false;

      for (var j = 0; j < itens.length; j++) {
        var item = itens[j];
        var tituloNorm = normalizarTexto_(item.getTitle());
        if (tituloNorm.indexOf('turma') === -1) continue;

        var tipo = item.getType();
        var campo = null;
        if (tipo === FormApp.ItemType.MULTIPLE_CHOICE) {
          campo = item.asMultipleChoiceItem();
        } else if (tipo === FormApp.ItemType.LIST) {
          campo = item.asListItem();
        } else {
          continue;
        }

        encontrouCampo = true;
        var atuais = campo.getChoices().map(function (c) {
          return String(c.getValue() || '').trim();
        });

        var igual = (atuais.length === turmasAlvo.length);
        if (igual) {
          for (var k = 0; k < atuais.length; k++) {
            if (atuais[k] !== turmasAlvo[k]) {
              igual = false;
              break;
            }
          }
        }

        if (!igual) {
          campo.setChoiceValues(turmasAlvo);
          alterouEsteForm = true;
        }
      }

      if (!encontrouCampo) {
        semCampoTurma += 1;
      } else if (alterouEsteForm) {
        atualizados += 1;
      } else {
        jaConfigurados += 1;
      }
    } catch (err) {
      erros += 1;
    }
  }

  var msg = 'Turmas aplicadas: ' + turmasAlvo.join(', ') +
    '\n\nAtualizados agora: ' + atualizados +
    '\nJá estavam corretos: ' + jaConfigurados +
    '\nSem campo de Turma (lista/múltipla escolha): ' + semCampoTurma +
    '\nErros/sem permissão: ' + erros;
  if (pausadoPorTempo) {
    msg += '\n\nO script pausou antes do limite de tempo do Google. Execute o item 4 novamente para concluir os formulários restantes.';
  }

  notificar_('Restrição de Turmas nos Formulários', msg);
}

/* =========================================================================
 * 3. NORMALIZAÇÃO, IDENTIFICAÇÃO DE ALUNOS E LEITURA DO FORMULÁRIO
 * ========================================================================= */

function normalizarTexto_(txt) {
  return String(txt || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function normalizarEmail_(email) {
  return String(email || '').trim().toLowerCase();
}

function gerarChaveAluno_(email, nome, turma) {
  var em = normalizarEmail_(email);
  if (em) return em;
  return 'nome:' + normalizarTexto_(nome) + '|' + normalizarTexto_(turma);
}

function extrairReferenciaCabecalho_(cabecalho, fallback) {
  var texto = String(cabecalho || '');
  var match = texto.match(/\[([^\]]+)\]/);
  if (match && match[1]) {
    return match[1].split('—')[0].trim();
  }
  return fallback;
}

function limparTemaCabecalho_(cabecalho) {
  var texto = String(cabecalho || '').trim();
  texto = texto.replace(/^\d+\.\s*/, '');
  texto = texto.replace(/^\[[^\]]+\]\s*/, '');
  return texto.trim() || String(cabecalho || '').trim();
}

function ehCampoNome_(titulo) {
  var t = normalizarTexto_(titulo);
  return t.indexOf('nome') !== -1;
}

function ehCampoTurma_(titulo) {
  var t = normalizarTexto_(titulo);
  return t.indexOf('turma') !== -1 || t.indexOf('sala') !== -1;
}

function carregarMapaAlunos_(ss) {
  var aba = garantirAbaAlunos_(ss);
  var linhas = aba.getDataRange().getValues();
  var porChave = {};
  var lista = [];

  for (var i = 1; i < linhas.length; i++) {
    var email = normalizarEmail_(linhas[i][0]);
    var nome = String(linhas[i][1] || '').trim();
    var turma = String(linhas[i][2] || '').trim();
    if (!email && !nome) continue;

    var chave = gerarChaveAluno_(email, nome, turma);
    var reg = {
      chave: chave,
      email: email,
      nome: nome || email,
      turma: turma || 'Sem turma'
    };
    porChave[chave] = reg;
    lista.push(reg);
  }
  return { porChave: porChave, lista: lista, aba: aba };
}

function registrarNovosAlunosSeNecessario_(mapaAlunos, entregasFinais) {
  var novos = [];
  for (var i = 0; i < entregasFinais.length; i++) {
    var ent = entregasFinais[i];
    if (!mapaAlunos.porChave[ent.chave]) {
      var reg = {
        chave: ent.chave,
        email: ent.email,
        nome: ent.aluno,
        turma: ent.turma || 'Sem turma'
      };
      mapaAlunos.porChave[ent.chave] = reg;
      mapaAlunos.lista.push(reg);
      novos.push([ent.email || ent.chave, ent.aluno, ent.turma || 'Sem turma', '', 'Automático (Forms)']);
    }
  }
  if (novos.length > 0) {
    var proxLinha = Math.max(2, mapaAlunos.aba.getLastRow() + 1);
    mapaAlunos.aba.getRange(proxLinha, 1, novos.length, 5).setValues(novos);
  }
}

function buscarConfigModulo_(ss, atividade) {
  var abaMod = garantirAbaModulos_(ss);
  var linhas = abaMod.getDataRange().getValues();
  var alvo = String(atividade || '').trim().toLowerCase();

  for (var i = 1; i < linhas.length; i++) {
    var cod = String(linhas[i][0] || '').trim().toLowerCase();
    if (cod === alvo) {
      return {
        rowIndex: i + 1,
        atividade: String(linhas[i][0] || '').trim(),
        rotulo: String(linhas[i][1] || '').trim() || String(linhas[i][0] || '').trim(),
        titulo: String(linhas[i][2] || '').trim(),
        formId: String(linhas[i][3] || '').trim(),
        sheetId: String(linhas[i][4] || '').trim(),
        gabaritoManual: String(linhas[i][5] || '').trim()
      };
    }
  }
  return null;
}

function carregarCortesAtividade_(ss, atividade) {
  var aba = garantirAbaCortes_(ss);
  var linhas = aba.getDataRange().getValues();
  var cortes = {};

  for (var i = 1; i < linhas.length; i++) {
    if (String(linhas[i][0] || '').trim() !== atividade) continue;
    var turma = String(linhas[i][1] || '').trim();
    var status = String(linhas[i][2] || '').trim().toUpperCase();
    var tsMs = Number(linhas[i][3] || 0);
    var dataTxt = String(linhas[i][4] || '').trim();
    cortes[turma] = {
      rowIndex: i + 1,
      turma: turma,
      travada: status === 'TRAVADA' && tsMs > 0,
      corteMs: tsMs,
      corteEm: dataTxt
    };
  }
  return cortes;
}

function salvarCorteTurma_(ss, atividade, turma, travar) {
  var aba = garantirAbaCortes_(ss);
  var cortes = carregarCortesAtividade_(ss, atividade);
  var agora = new Date();
  var tsMs = travar ? agora.getTime() : 0;
  var dataTxt = travar
    ? Utilities.formatDate(agora, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm')
    : '';
  var status = travar ? 'TRAVADA' : 'ABERTA';

  if (cortes[turma]) {
    aba.getRange(cortes[turma].rowIndex, 3, 1, 3).setValues([[status, tsMs, dataTxt]]);
  } else {
    aba.appendRow([atividade, turma, status, tsMs, dataTxt]);
  }
}

function extrairQuestoesDoFormulario_(form, gabaritoManualJson) {
  var manualMap = null;
  if (gabaritoManualJson) {
    try {
      var parsed = JSON.parse(gabaritoManualJson);
      if (Array.isArray(parsed)) manualMap = parsed;
    } catch (e) {}
  }

  var itens = form.getItems();
  var questoes = [];
  var qNum = 0;

  for (var i = 0; i < itens.length; i++) {
    var item = itens[i];
    var tipo = item.getType();
    if (
      tipo === FormApp.ItemType.SECTION_HEADER ||
      tipo === FormApp.ItemType.PAGE_BREAK ||
      tipo === FormApp.ItemType.IMAGE ||
      tipo === FormApp.ItemType.VIDEO
    ) {
      continue;
    }

    var titulo = String(item.getTitle() || '').trim();
    if (!titulo || ehCampoNome_(titulo) || ehCampoTurma_(titulo)) {
      continue;
    }

    qNum += 1;
    var qId = 'Q' + qNum;
    var opcoes = [];
    var gabarito = '';

    if (tipo === FormApp.ItemType.MULTIPLE_CHOICE) {
      var mcChoices = item.asMultipleChoiceItem().getChoices();
      for (var c = 0; c < mcChoices.length; c++) {
        var val = String(mcChoices[c].getValue() || '').trim();
        opcoes.push(val);
        if (mcChoices[c].isCorrectAnswer && mcChoices[c].isCorrectAnswer()) {
          gabarito = val;
        }
      }
    } else if (tipo === FormApp.ItemType.LIST) {
      var listChoices = item.asListItem().getChoices();
      for (var l = 0; l < listChoices.length; l++) {
        var lVal = String(listChoices[l].getValue() || '').trim();
        opcoes.push(lVal);
        if (listChoices[l].isCorrectAnswer && listChoices[l].isCorrectAnswer()) {
          gabarito = lVal;
        }
      }
    } else if (tipo === FormApp.ItemType.CHECKBOX) {
      var cbChoices = item.asCheckboxItem().getChoices();
      var corretas = [];
      for (var b = 0; b < cbChoices.length; b++) {
        var bVal = String(cbChoices[b].getValue() || '').trim();
        opcoes.push(bVal);
        if (cbChoices[b].isCorrectAnswer && cbChoices[b].isCorrectAnswer()) {
          corretas.push(bVal);
        }
      }
      gabarito = corretas.join(', ');
    }

    // Override manual opcional (caso o formulário não esteja com gabarito marcado no Modo Teste)
    if (manualMap && manualMap[qNum - 1]) {
      var ov = manualMap[qNum - 1];
      if (ov.gabarito) gabarito = String(ov.gabarito).trim();
      if (Array.isArray(ov.opcoes) && ov.opcoes.length > 0) opcoes = ov.opcoes;
    }

    questoes.push({
      id: qId,
      itemId: item.getId(),
      referencia: extrairReferenciaCabecalho_(titulo, qId),
      tema: limparTemaCabecalho_(titulo),
      gabarito: gabarito,
      opcoes: opcoes
    });
  }

  return questoes;
}

function lerEntregasDoFormulario_(form, questoes, mapaAlunos, cortes) {
  var respostasBrutas = form.getResponses();

  // Ordena cronologicamente para garantir a regra 4A (1º envio do aluno)
  respostasBrutas.sort(function (a, b) {
    return a.getTimestamp().getTime() - b.getTimestamp().getTime();
  });

  var mapaQuestaoPorItemId = {};
  for (var q = 0; q < questoes.length; q++) {
    mapaQuestaoPorItemId[questoes[q].itemId] = questoes[q];
  }

  var porAluno = {};
  var ordemChaves = [];
  var tz = Session.getScriptTimeZone();

  for (var i = 0; i < respostasBrutas.length; i++) {
    var resp = respostasBrutas[i];
    var tsDate = resp.getTimestamp();
    var tsMs = tsDate.getTime();
    var email = normalizarEmail_(resp.getRespondentEmail());
    var nomeForm = '';
    var turmaForm = '';
    var mapaRespostas = {};

    var itemResps = resp.getItemResponses();
    for (var j = 0; j < itemResps.length; j++) {
      var ir = itemResps[j];
      var item = ir.getItem();
      var titulo = String(item.getTitle() || '').trim();
      var valorBruto = ir.getResponse();
      var valorTexto = Array.isArray(valorBruto)
        ? valorBruto.map(function (v) { return String(v || '').trim(); }).join(', ')
        : String(valorBruto == null ? '' : valorBruto).trim();

      if (ehCampoNome_(titulo)) {
        nomeForm = valorTexto;
      } else if (ehCampoTurma_(titulo)) {
        turmaForm = valorTexto;
      } else {
        var qObj = mapaQuestaoPorItemId[item.getId()];
        if (qObj) {
          mapaRespostas[qObj.id] = valorTexto;
        }
      }
    }

    var chave = gerarChaveAluno_(email, nomeForm, turmaForm);
    var cadastroOficial = mapaAlunos.porChave[chave];
    var nomeFinal = (cadastroOficial && cadastroOficial.nome) || nomeForm || email || 'Aluno sem identificação';
    var turmaFinal = (cadastroOficial && cadastroOficial.turma) || turmaForm || 'Sem turma';

    if (porAluno[chave]) {
      // Regra 4A: mantém sempre o 1º envio e apenas contabiliza tentativas extras
      porAluno[chave].totalEnvios += 1;
      continue;
    }

    var acertos = 0;
    for (var k = 0; k < questoes.length; k++) {
      var qInfo = questoes[k];
      if (qInfo.gabarito && mapaRespostas[qInfo.id] === qInfo.gabarito) {
        acertos += 1;
      }
    }
    var totalQ = questoes.length;
    var pctFracao = totalQ > 0 ? (acertos / totalQ) : 0;

    var corteTurma = cortes[turmaFinal];
    var posCorrecao = Boolean(corteTurma && corteTurma.travada && tsMs > corteTurma.corteMs);

    var entrega = {
      chave: chave,
      email: email,
      aluno: nomeFinal,
      turma: turmaFinal,
      carimbo: Utilities.formatDate(tsDate, tz, 'dd/MM/yyyy HH:mm:ss'),
      tsMs: tsMs,
      totalEnvios: 1,
      acertos: acertos,
      totalQuestoes: totalQ,
      pctFracao: pctFracao,
      posCorrecao: posCorrecao,
      respostas: mapaRespostas
    };

    porAluno[chave] = entrega;
    ordemChaves.push(chave);
  }

  return ordemChaves.map(function (c) { return porAluno[c]; });
}

/* =========================================================================
 * 4. UPSERT IDEMPOTENTE NO DIÁRIO DE TAREFAS (ENTREGAS + ACERTOS + RESUMO)
 * ========================================================================= */

function garantirColunaTarefa_(aba, rotuloColuna) {
  var ultimaCol = Math.max(3, aba.getLastColumn());
  var cab = aba.getRange(1, 1, 1, ultimaCol).getValues()[0];
  for (var c = 3; c < cab.length; c++) {
    if (String(cab[c] || '').trim() === rotuloColuna) {
      return c + 1; // 1-based
    }
  }
  var novaCol = ultimaCol + 1;
  aba.getRange(1, novaCol).setValue(rotuloColuna)
    .setBackground('#1e293b').setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
  aba.setColumnWidth(novaCol, 96);
  return novaCol;
}

function sincronizarLinhasBaseMatriz_(aba, listaAlunos) {
  var lastRow = aba.getLastRow();
  var existentes = {};
  if (lastRow > 1) {
    var chaves = aba.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < chaves.length; i++) {
      var ch = String(chaves[i][0] || '').trim();
      if (ch) existentes[ch] = i + 2;
    }
  }

  var novos = [];
  for (var j = 0; j < listaAlunos.length; j++) {
    var al = listaAlunos[j];
    if (!existentes[al.chave]) {
      novos.push([al.chave, al.nome, al.turma]);
      existentes[al.chave] = lastRow + novos.length;
    }
  }

  if (novos.length > 0) {
    var linhaInicio = Math.max(2, lastRow + 1);
    aba.getRange(linhaInicio, 1, novos.length, 3).setValues(novos);
  }
  return existentes;
}

function atualizarHistoricoEnvios_(ss, atividade, entregas) {
  var aba = garantirAbaHistorico_(ss);
  var lastRow = aba.getLastRow();
  var mapaLinhas = {};

  if (lastRow > 1) {
    var chaves = aba.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < chaves.length; i++) {
      var ch = String(chaves[i][0] || '').trim();
      if (ch) mapaLinhas[ch] = i + 2;
    }
  }

  var novasLinhas = [];
  for (var j = 0; j < entregas.length; j++) {
    var ent = entregas[j];
    var chaveUnica = atividade + '|' + ent.chave;
    var rowData = [
      chaveUnica,
      atividade,
      ent.turma,
      ent.email || ent.chave,
      ent.aluno,
      ent.carimbo,
      ent.totalEnvios,
      ent.acertos,
      ent.totalQuestoes,
      ent.pctFracao,
      ent.posCorrecao ? 'Pós-correção' : 'No prazo'
    ];

    if (mapaLinhas[chaveUnica]) {
      var r = mapaLinhas[chaveUnica];
      aba.getRange(r, 1, 1, 11).setValues([rowData]);
      aba.getRange(r, 10).setNumberFormat('0%');
    } else {
      novasLinhas.push(rowData);
    }
  }

  if (novasLinhas.length > 0) {
    var inicio = Math.max(2, lastRow + 1);
    aba.getRange(inicio, 1, novasLinhas.length, 11).setValues(novasLinhas);
    aba.getRange(inicio, 10, novasLinhas.length, 1).setNumberFormat('0%');
  }
}

function reconstruirFormulasResumo() {
  var ss = obterPlanilhaDiario_();
  var abaResumo = garantirAbaResumo_(ss);
  var abaEnt = garantirAbaMatriz_(ss, ABA_ENTREGAS, '');
  var abaAc = garantirAbaMatriz_(ss, ABA_ACERTOS, '');
  var mapaAlunos = carregarMapaAlunos_(ss);

  sincronizarLinhasBaseMatriz_(abaEnt, mapaAlunos.lista);
  sincronizarLinhasBaseMatriz_(abaAc, mapaAlunos.lista);

  // Ajusta larguras para evitar recorte nos rótulos do topo
  abaResumo.setColumnWidth(3, 120);
  abaResumo.setColumnWidth(7, 160);

  var ultimaColTarefas = Math.max(abaEnt.getLastColumn(), abaAc.getLastColumn());
  var temTarefas = ultimaColTarefas >= 4;
  var letraFim = temTarefas ? colunaParaLetra_(ultimaColTarefas) : 'D';

  if (temTarefas) {
    abaResumo.getRange('H2').setFormula('=COUNTA(' + ABA_ENTREGAS + '!D1:' + letraFim + '1)');
  } else {
    abaResumo.getRange('H2').setValue(0);
  }

  var lastEnt = abaEnt.getLastRow();
  if (lastEnt < 2) {
    if (abaResumo.getLastRow() > 4) {
      abaResumo.getRange(5, 1, abaResumo.getLastRow() - 4, 8).clearContent();
    }
    return;
  }

  var baseAlunos = abaEnt.getRange(2, 1, lastEnt - 1, 3).getValues();
  var dadosBase = [];
  var formulasResumo = [];

  var locale = String(ss.getSpreadsheetLocale() || 'pt_BR').toLowerCase();
  var sep = (locale.indexOf('en') === 0 || locale.indexOf('ja') === 0 || locale.indexOf('zh') === 0 || locale.indexOf('ko') === 0)
    ? ','
    : ';';

  for (var i = 0; i < baseAlunos.length; i++) {
    var linhaMatriz = i + 2;
    var linhaResumo = i + 5;
    var formulaEntregues = temTarefas
      ? '=COUNTIF(' + ABA_ENTREGAS + '!D' + linhaMatriz + ':' + letraFim + linhaMatriz + sep + ' 1)'
      : '=0';
    var formulaMediaAc = temTarefas
      ? '=IFERROR(AVERAGE(' + ABA_ACERTOS + '!D' + linhaMatriz + ':' + letraFim + linhaMatriz + ')' + sep + ' 0)'
      : '=0';

    dadosBase.push([
      baseAlunos[i][0],
      baseAlunos[i][1],
      baseAlunos[i][2]
    ]);
    formulasResumo.push([
      formulaEntregues,
      '=$H$2',
      '=IF(E' + linhaResumo + '>0' + sep + ' D' + linhaResumo + '/E' + linhaResumo + sep + ' 0)',
      formulaMediaAc,
      '=ROUND((F' + linhaResumo + '*$B$2 + G' + linhaResumo + '*$D$2) * $F$2' + sep + ' 2)'
    ]);
  }

  if (abaResumo.getLastRow() > 4) {
    abaResumo.getRange(5, 1, abaResumo.getLastRow() - 4, 8).clearContent();
  }

  abaResumo.getRange(5, 1, dadosBase.length, 3).setValues(dadosBase);
  abaResumo.getRange(5, 4, formulasResumo.length, 5).setFormulas(formulasResumo);
  abaResumo.getRange(5, 4, formulasResumo.length, 2).setNumberFormat('0');
  abaResumo.getRange(5, 6, formulasResumo.length, 2).setNumberFormat('0.0%');
  abaResumo.getRange(5, 8, formulasResumo.length, 1).setNumberFormat('0.00').setFontWeight('bold');
}

function zerarDadosDeTeste() {
  try {
    var ui = SpreadsheetApp.getUi();
    var resp = ui.alert(
      'Zerar Dados de Teste (Preparar para 2027)',
      'Esta ação vai limpar:\n' +
      '• As respostas de teste dentro dos Formulários que foram sincronizados;\n' +
      '• Todas as colunas/linhas de teste em Entregas, Acertos_Pct, Historico_Envios, Cortes_Turmas e Resumo_Notas;\n' +
      '• Alunos adicionados automaticamente durante os testes.\n\n' +
      'O mapeamento dos 94 formulários em Config_Modulos será MANTIDO intacto.\nDeseja continuar?',
      ui.ButtonSet.YES_NO
    );
    if (resp !== ui.Button.YES) return;
  } catch (e) {}

  var ss = obterPlanilhaDiario_();
  var abaEnt = garantirAbaMatriz_(ss, ABA_ENTREGAS, '');
  var abaAc = garantirAbaMatriz_(ss, ABA_ACERTOS, '');
  var abaHist = garantirAbaHistorico_(ss);
  var abaCortes = garantirAbaCortes_(ss);
  var abaAlunos = garantirAbaAlunos_(ss);
  var abaMod = garantirAbaModulos_(ss);

  // 1. Apaga respostas de teste apenas nos formulários que tiveram sincronização registrada
  var formsLimpos = 0;
  var linhasMod = abaMod.getDataRange().getValues();
  for (var i = 1; i < linhasMod.length; i++) {
    var formId = String(linhasMod[i][3] || '').trim();
    var ultimaSync = String(linhasMod[i][6] || '').trim();
    if (formId && ultimaSync) {
      try {
        FormApp.openById(formId).deleteAllResponses();
        formsLimpos += 1;
      } catch (err) {}
      abaMod.getRange(i + 1, 7).clearContent();
    }
  }

  // 2. Limpa colunas de tarefas e linhas em Entregas e Acertos_Pct
  [abaEnt, abaAc].forEach(function (aba) {
    if (aba.getLastRow() > 1) {
      aba.getRange(2, 1, aba.getLastRow() - 1, Math.max(3, aba.getLastColumn())).clearContent();
    }
    if (aba.getLastColumn() > 3) {
      aba.deleteColumns(4, aba.getLastColumn() - 3);
    }
  });

  // 3. Limpa Historico_Envios e Cortes_Turmas
  if (abaHist.getLastRow() > 1) {
    abaHist.getRange(2, 1, abaHist.getLastRow() - 1, 11).clearContent();
  }
  if (abaCortes.getLastRow() > 1) {
    abaCortes.getRange(2, 1, abaCortes.getLastRow() - 1, 5).clearContent();
  }

  // 4. Remove apenas alunos inseridos automaticamente nos testes (preserva chamada oficial manual)
  if (abaAlunos.getLastRow() > 1) {
    var dadosAl = abaAlunos.getRange(2, 1, abaAlunos.getLastRow() - 1, 5).getValues();
    var mantidos = dadosAl.filter(function (row) {
      var temDado = String(row[0] || '').trim() || String(row[1] || '').trim();
      var origem = String(row[4] || '').trim();
      return temDado && origem !== 'Automático (Forms)';
    });
    abaAlunos.getRange(2, 1, abaAlunos.getLastRow() - 1, 5).clearContent();
    if (mantidos.length > 0) {
      abaAlunos.getRange(2, 1, mantidos.length, 5).setValues(mantidos);
    }
  }

  reconstruirFormulasResumo();

  notificar_(
    'Planilha zerada com sucesso!',
    'Formulários limpos: ' + formsLimpos + '\n' +
    'Abas Entregas, Acertos_Pct, Historico_Envios, Cortes_Turmas e Resumo_Notas zeradas.\n' +
    'Os 94 formulários em Config_Modulos foram mantidos intactos.'
  );
}

function gravarNoDiario_(ss, configMod, entregas, mapaAlunos) {
  var abaEnt = garantirAbaMatriz_(ss, ABA_ENTREGAS, '');
  var abaAc = garantirAbaMatriz_(ss, ABA_ACERTOS, '');

  registrarNovosAlunosSeNecessario_(mapaAlunos, entregas);

  var colEnt = garantirColunaTarefa_(abaEnt, configMod.rotulo);
  var colAc = garantirColunaTarefa_(abaAc, configMod.rotulo);

  var mapaLinhasEnt = sincronizarLinhasBaseMatriz_(abaEnt, mapaAlunos.lista);
  var mapaLinhasAc = sincronizarLinhasBaseMatriz_(abaAc, mapaAlunos.lista);

  var totalLinhas = Math.max(abaEnt.getLastRow() - 1, 0);
  if (totalLinhas > 0) {
    var valoresEnt = abaEnt.getRange(2, colEnt, totalLinhas, 1).getValues();
    var valoresAc = abaAc.getRange(2, colAc, totalLinhas, 1).getValues();

    for (var i = 0; i < entregas.length; i++) {
      var ent = entregas[i];
      var rEnt = mapaLinhasEnt[ent.chave];
      var rAc = mapaLinhasAc[ent.chave];

      if (rEnt && (rEnt - 2) < valoresEnt.length) {
        valoresEnt[rEnt - 2][0] = ent.posCorrecao ? 'PÓS' : 1;
      }
      if (rAc && (rAc - 2) < valoresAc.length) {
        valoresAc[rAc - 2][0] = ent.posCorrecao ? '' : ent.pctFracao;
      }
    }

    abaEnt.getRange(2, colEnt, totalLinhas, 1).setValues(valoresEnt).setHorizontalAlignment('center');
    abaAc.getRange(2, colAc, totalLinhas, 1).setValues(valoresAc).setNumberFormat('0%').setHorizontalAlignment('center');
  }

  atualizarHistoricoEnvios_(ss, configMod.atividade, entregas);
  reconstruirFormulasResumo();

  var agoraTxt = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm');
  var abaMod = garantirAbaModulos_(ss);
  abaMod.getRange(configMod.rowIndex, 7).setValue(agoraTxt);

  return {
    sincronizado: true,
    sincronizadoEm: agoraTxt,
    totalAtualizados: entregas.length,
    rotuloColuna: configMod.rotulo,
    planilhaUrl: ss.getUrl()
  };
}

function sincronizarModuloSelecionado() {
  var ss = obterPlanilhaDiario_();
  var abaAtiva = ss.getActiveSheet();
  if (abaAtiva.getName() !== ABA_MODULOS) {
    notificar_('Atenção', 'Abra a aba "' + ABA_MODULOS + '" e clique na linha do módulo que deseja sincronizar.');
    return;
  }
  var row = abaAtiva.getActiveCell().getRow();
  if (row < 2) {
    notificar_('Atenção', 'Selecione uma linha de módulo (linha 2 em diante).');
    return;
  }
  var atividade = String(abaAtiva.getRange(row, 1).getValue() || '').trim();
  if (!atividade) return;

  var res = processarConsultaAtividade_(ss, atividade, true);
  if (!res.ok) {
    notificar_('Erro', res.erro || 'Não foi possível sincronizar.');
    return;
  }
  notificar_(
    'Módulo sincronizado!',
    res.titulo + '\nEntregas processadas (1º envio): ' + res.entregas.length
  );
}

/* =========================================================================
 * 5. ENDPOINT WEB APP (doGet / doPost) CONSUMIDO PELA CMAT
 * ========================================================================= */

function processarConsultaAtividade_(ss, atividade, gravarDiario) {
  var configMod = buscarConfigModulo_(ss, atividade);
  if (!configMod || !configMod.formId) {
    return {
      ok: false,
      erro: 'Módulo "' + atividade + '" não encontrado em Config_Modulos. Execute "Mapear os 117 Formulários do Drive".'
    };
  }

  var form = FormApp.openById(configMod.formId);
  var questoes = extrairQuestoesDoFormulario_(form, configMod.gabaritoManual);
  var mapaAlunos = carregarMapaAlunos_(ss);
  var cortes = carregarCortesAtividade_(ss, configMod.atividade);
  var entregas = lerEntregasDoFormulario_(form, questoes, mapaAlunos, cortes);

  var infoDiario = null;
  if (gravarDiario) {
    infoDiario = gravarNoDiario_(ss, configMod, entregas, mapaAlunos);
  }

  // Serializa cortes de forma limpa para o painel
  var cortesSaida = {};
  Object.keys(cortes).forEach(function (t) {
    cortesSaida[t] = {
      travada: cortes[t].travada,
      corteEm: cortes[t].corteEm
    };
  });

  if (infoDiario) {
    infoDiario.cortes = cortesSaida;
  }

  var questoesPublicas = questoes.map(function (q) {
    return {
      id: q.id,
      referencia: q.referencia,
      tema: q.tema,
      gabarito: q.gabarito,
      opcoes: q.opcoes
    };
  });

  var entregasPublicas = entregas.map(function (e) {
    return {
      carimbo: e.carimbo,
      turma: e.turma,
      aluno: e.aluno,
      email: e.email,
      totalEnvios: e.totalEnvios,
      posCorrecao: e.posCorrecao,
      respostas: e.respostas
    };
  });

  return {
    ok: true,
    simulado: false,
    atividade: configMod.atividade,
    titulo: configMod.titulo || form.getTitle(),
    fonte: 'Google Forms + Diário de Tarefas (ao vivo)',
    questoes: questoesPublicas,
    entregas: entregasPublicas,
    diario: infoDiario || {
      sincronizado: false,
      cortes: cortesSaida,
      planilhaUrl: ss.getUrl()
    }
  };
}

function executarRequisicao_(params) {
  var senhaInformada = String(params.senha || '').trim().toLowerCase();
  if (senhaInformada !== String(SENHA_PROFESSOR || '').trim().toLowerCase()) {
    return { ok: false, erro: 'Senha inválida' };
  }

  var atividade = String(params.atividade || '').trim();
  if (!atividade) {
    return { ok: false, erro: 'Parâmetro "atividade" obrigatório.' };
  }

  var acao = String(params.acao || 'consultar').trim().toLowerCase();
  var turma = String(params.turma || '').trim();

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var ss = obterPlanilhaDiario_();

    if (acao === 'travar' && turma && turma !== 'Todas') {
      salvarCorteTurma_(ss, atividade, turma, true);
    } else if (acao === 'destravar' && turma && turma !== 'Todas') {
      salvarCorteTurma_(ss, atividade, turma, false);
    }

    return processarConsultaAtividade_(ss, atividade, true);
  } catch (err) {
    return { ok: false, erro: 'Erro interno no Diário de Tarefas: ' + String(err && err.message ? err.message : err) };
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  return responderJson_(executarRequisicao_(params));
}

function doPost(e) {
  var params = {};
  try {
    if (e && e.postData && e.postData.contents) {
      params = JSON.parse(e.postData.contents);
    }
  } catch (err) {
    params = (e && e.parameter) ? e.parameter : {};
  }
  return responderJson_(executarRequisicao_(params));
}

function responderJson_(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}
