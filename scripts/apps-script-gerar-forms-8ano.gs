/**
 * ============================================================================
 * CMAT — Central de Matemática • Gerador Oficial de Formulários do 8º Ano
 * Prof. Pedro Ivo Brasil
 * ============================================================================
 *
 * O que este script faz:
 * 1. Cria automaticamente os 94 Google Forms dos Livros 1 a 9 do 8º Ano
 *    ([CMAT • 8EF] L01 a L09), já organizados dentro das pastas:
 *    CMAT — Central de Matemática (Repositório Oficial) / 8º Ano (EF) / Livro 01..09
 * 2. Transpõe os Exercícios Propostos reais de cada bloco de módulos (sem citar
 *    números de página do livro físico), configurando:
 *    - Coleta de e-mail institucional
 *    - Campo obrigatório "Nome completo"
 *    - Campo obrigatório "Turma" restrito APENAS a ["8º 1", "8º 2"]
 *    - Modo Teste (Quiz) com resumo/notas ocultos até liberação manual em sala
 * 3. Grava automaticamente os links públicos (/viewform) na aba "8º Ano" da
 *    planilha "CMAT — Planilha-Mestre de Links".
 * 4. É 100% idempotente: se um formulário já existir na pasta do livro, ele
 *    NÃO cria duplicata — apenas reaproveita e garante o link na planilha.
 *
 * Como instalar e executar:
 * 1. Abra sua planilha "CMAT — Planilha-Mestre de Links" no Google Sheets
 *    (conta pedro.brasil87@gmail.com).
 * 2. Vá em Extensões > Apps Script.
 * 3. Crie um novo arquivo de script (ex.: GeradorForms8Ano.gs), cole TODO
 *    este código e salve (Ctrl+S / Cmd+S).
 * 4. Recarregue a planilha. Surgirá o menu:
 *    "📘 CMAT 8º Ano • Gerador de Forms"
 * 5. Clique em "⚡ Gerar Próximo Lote (até 15 Forms)" ou gere livro por livro
 *    no submenu "📚 Gerar por Livro" (respeita o limite de 6 min do Google).
 *
 * Observação sobre o Livro 7 • Capítulo 19 (Módulos 133 a 144):
 * O arquivo local "8º ano Livro-07.pdf" continha apenas os Capítulos 17 e 18
 * (Módulos 121 a 132). Os 6 Forms do Capítulo 19 foram incluídos com estrutura
 * de registro de respostas do livro físico (marcados com pendentePdf: true)
 * para atualização assim que o PDF completo do Capítulo 19 estiver disponível.
 */

var CONFIG_8ANO = {
  ID_PASTA_8ANO: '1cTt_5ldSvZhNiSs4ca5UNeonI323T9KI',
  ID_PLANILHA_LINKS: '1WP09BhvCxYhJg6ykdAa0E69s1FOBz2KmNM4X5FY0jbI',
  ABA_LINKS: '8º Ano',
  TURMAS_PERMITIDAS: ['8º 1', '8º 2'],
  TAMANHO_LOTE_PADRAO: 15,
  LIMITE_TEMPO_MS: 255000 // 4 min 15 s (margem segura abaixo dos 6 min)
};

function onOpen() {
  try {
    var ui = SpreadsheetApp.getUi();
    var subLivros = ui.createMenu('📚 Gerar por Livro');
    for (var lv = 1; lv <= 9; lv++) {
      subLivros.addItem('Livro ' + (lv < 10 ? '0' + lv : lv), 'gerarLivro' + lv);
    }
    ui.createMenu('📘 CMAT 8º Ano • Gerador de Forms')
      .addItem('⚡ Gerar Próximo Lote (até 15 Forms)', 'gerarProximoLote8Ano')
      .addSubMenu(subLivros)
      .addSeparator()
      .addItem('📊 Ver Progresso dos 94 Forms', 'mostrarProgresso8Ano')
      .addItem('🔒 Restringir Turmas (8º 1 e 8º 2) nos Forms existentes', 'restringirTurmas8Ano')
      .addToUi();
  } catch (e) {
    Logger.log('Menu disponível ao abrir a planilha: ' + e.message);
  }
}

// Atalhos por livro (podem ser executados pelo menu ou direto no editor)
function gerarLivro1() { executarGeracaoFiltrada8Ano(1); }
function gerarLivro2() { executarGeracaoFiltrada8Ano(2); }
function gerarLivro3() { executarGeracaoFiltrada8Ano(3); }
function gerarLivro4() { executarGeracaoFiltrada8Ano(4); }
function gerarLivro5() { executarGeracaoFiltrada8Ano(5); }
function gerarLivro6() { executarGeracaoFiltrada8Ano(6); }
function gerarLivro7() { executarGeracaoFiltrada8Ano(7); }
function gerarLivro8() { executarGeracaoFiltrada8Ano(8); }
function gerarLivro9() { executarGeracaoFiltrada8Ano(9); }

/**
 * Gera automaticamente os próximos formulários pendentes (até 15 por execução)
 * parando com segurança antes do limite de tempo do Apps Script.
 */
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

  var pastasLivros = {};
  var criados = 0;
  var reaproveitados = 0;
  var jaNaPlanilha = 0;
  var erros = [];
  var parouPorLimite = false;

  for (var i = 0; i < CATALOGO_FORMS_8ANO.length; i++) {
    var item = CATALOGO_FORMS_8ANO[i];
    if (filtroLivro && item.livro !== filtroLivro) continue;

    // Se já está com link ativo na planilha, pula rapidamente
    var existente = mapaPlanilha[item.codigo];
    if (existente && existente.url && existente.url.indexOf('http') === 0) {
      jaNaPlanilha++;
      continue;
    }

    // Controle de tempo e tamanho de lote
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

      // Idempotência: verifica se o Form já existe na pasta do livro
      var arquivoExistente = buscarArquivoExatoNaPasta_(pastaLivro, item.tituloForm);
      var urlPublica = '';

      if (arquivoExistente) {
        var formExistente = FormApp.openById(arquivoExistente.getId());
        urlPublica = formExistente.getPublishedUrl();
        reaproveitados++;
      } else {
        var formCriado = criarFormularioCMAT8Ano_(item, pastaLivro);
        urlPublica = formCriado.getPublishedUrl();
        criados++;
      }

      var statusTexto = item.pendentePdf ? 'Ativo (Aguardando PDF Cap. 19)' : 'Ativo';
      gravarOuAtualizarLinhaPlanilha_(sheet, mapaPlanilha, item, urlPublica, statusTexto);
    } catch (err) {
      erros.push(item.codigo + ': ' + err.message);
      Logger.log('Erro em ' + item.codigo + ': ' + err.stack);
    }
  }

  SpreadsheetApp.flush();

  // Contagem total restante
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
    '• Novos Forms criados agora: ' + criados,
    '• Forms já existentes reaproveitados: ' + reaproveitados,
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
 * Cria um Google Form completo no padrão oficial CMAT • 8º Ano
 */
function criarFormularioCMAT8Ano_(item, pastaDestino) {
  var form = FormApp.create(item.tituloForm);
  var arquivo = DriveApp.getFileById(form.getId());
  arquivo.moveTo(pastaDestino);

  var descricao = [
    'CMAT — Central de Matemática • Prof. Pedro Ivo Brasil',
    'Referência: ' + item.referencia + ' — ' + item.tituloBloco,
    '',
    'Orientações para a tarefa:',
    '• Preencha seu nome completo e selecione sua turma (8º 1 ou 8º 2).',
    '• Resolva os Exercícios Propostos com atenção no caderno e registre suas respostas aqui.',
    '• Nas questões que mencionam figuras, tabelas ou gráficos, consulte o livro didático físico.',
    '• A correção e as notas ficam reservadas para a correção coletiva em sala de aula.'
  ].join('\n');

  form.setTitle(item.tituloForm);
  form.setDescription(descricao);
  form.setCollectEmail(true);
  form.setIsQuiz(true);
  form.setLimitOneResponsePerUser(true);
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

  // Seção de questões
  form.addPageBreakItem()
    .setTitle('Exercícios Propostos — ' + item.referencia)
    .setHelpText('Registre suas respostas com clareza. Quando houver cálculo ou justificativa, apresente o raciocínio de forma organizada.');

  for (var q = 0; q < item.questoes.length; q++) {
    var questao = item.questoes[q];
    var prefixo = (q + 1) + '. [Ex. Proposto ' + questao.num + '] ';
    var enunciado = prefixo + questao.texto;
    var ajuda = questao.refVisual
      ? 'Consulte a figura, tabela ou esquema correspondente no livro didático físico para responder.'
      : '';

    // Google Forms recomenda títulos objetivos; se o enunciado for muito longo, quebra no helpText
    var tituloItem = enunciado;
    if (tituloItem.length > 750) {
      var corte = tituloItem.lastIndexOf(' ', 700);
      if (corte < 400) corte = 700;
      var resto = tituloItem.substring(corte).trim();
      tituloItem = tituloItem.substring(0, corte).trim() + '...';
      ajuda = (ajuda ? ajuda + '\n\n' : '') + 'Continuação do enunciado: ' + resto;
    }

    if (questao.tipo === 'mc' && questao.opcoes && questao.opcoes.length >= 2) {
      var mc = form.addMultipleChoiceItem();
      mc.setTitle(tituloItem).setRequired(true);
      if (ajuda) mc.setHelpText(ajuda);
      var choices = [];
      for (var c = 0; c < questao.opcoes.length; c++) {
        choices.push(mc.createChoice(questao.opcoes[c]));
      }
      mc.setChoices(choices);
    } else {
      var par = form.addParagraphTextItem();
      par.setTitle(tituloItem).setRequired(true);
      if (ajuda) par.setHelpText(ajuda);
    }
  }

  return form;
}

/**
 * Garante que todos os Forms existentes nas pastas do 8º Ano tenham
 * exclusivamente as opções ["8º 1", "8º 2"] no campo Turma.
 */
function restringirTurmas8Ano() {
  var pastaRaiz = DriveApp.getFolderById(CONFIG_8ANO.ID_PASTA_8ANO);
  var subpastas = pastaRaiz.getFolders();
  var atualizados = 0;
  var inspecionados = 0;

  while (subpastas.hasNext()) {
    var pasta = subpastas.next();
    var arquivos = pasta.getFilesByType(MimeType.GOOGLE_FORMS);
    while (arquivos.hasNext()) {
      var arq = arquivos.next();
      inspecionados++;
      try {
        var form = FormApp.openById(arq.getId());
        var itens = form.getItems();
        for (var i = 0; i < itens.length; i++) {
          if (itens[i].getTitle().toLowerCase().indexOf('turma') !== -1) {
            var tipo = itens[i].getType();
            if (tipo === FormApp.ItemType.MULTIPLE_CHOICE) {
              var mc = itens[i].asMultipleChoiceItem();
              mc.setChoices(CONFIG_8ANO.TURMAS_PERMITIDAS.map(function(t) { return mc.createChoice(t); }));
              atualizados++;
            } else if (tipo === FormApp.ItemType.LIST) {
              var ls = itens[i].asListItem();
              ls.setChoices(CONFIG_8ANO.TURMAS_PERMITIDAS.map(function(t) { return ls.createChoice(t); }));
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
    'Inspecionados: ' + inspecionados + ' formulários\nAtualizados para [8º 1, 8º 2]: ' + atualizados
  );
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
    // Executado fora da UI da planilha (ex.: editor Apps Script)
  }
}

// ======================= CATÁLOGO COMPLETO (94 FORMS • LIVROS 1 A 9) =======================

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
        "num": 8,
        "texto": "A figura a seguir representa um cubo. Determine a posição relativa ocupada pelos pares de retas. t r s\na. r e s:\nb. r e t:\nc. t e s:",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Os pontos P, Q e R não são colineares. Use régua e trace todas as linhas retas que conseguir, passando por dois desses pontos. Depois, responda ao que se pede. P R Q Qual figura plana foi construída?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "Na figura seguinte determine os pares de retas que são: t r\na. paralelas;\nb. concorrentes. s u",
        "tipo": "text",
        "opcoes": [],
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
        "num": 4,
        "texto": "Reflita sobre cada afirmação a seguir, assinalando-a como verdadeira V ou falsa F. Justifique cada resposta, indicando um exemplo.\na. Todo número natural é um número racional.\nb. Todo número racional é um número inteiro.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 5,
        "texto": "Escreva cada número racional na forma de fração irredutível.",
        "tipo": "mc",
        "opcoes": [
          "a) 0,4 =",
          "b) 0,06 =",
          "c) 1,5 =",
          "d) –1,22 ="
        ],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Um estudante transformou a escrita de um número fracionário para a forma de fração. Parte de seu cálculo, entretanto, ficou borrado. Veja. = 0,75 Qual deve ser o número borrado no numerador?",
        "tipo": "mc",
        "opcoes": [
          "a) 6",
          "b) 8",
          "c) 9",
          "d) 16",
          "e) 90"
        ],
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
        "num": 6,
        "texto": "Se a = 0,6060... e b = 1,4545..., qual é o valor de a + b em sua forma fracionária?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional A fração geratriz do número 0,454545... é",
        "tipo": "mc",
        "opcoes": [
          "a) 25",
          "b) 5",
          "c) 7",
          "d) 9",
          "e) 4"
        ],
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
        "num": 4,
        "texto": "Complete corretamente cada igualdade.",
        "tipo": "mc",
        "opcoes": [
          "a) – =",
          "b) + 0,3 =",
          "c) – 0,57 =",
          "d) + 3 ="
        ],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "O inverso do valor absoluto do número –6 é",
        "tipo": "mc",
        "opcoes": [
          "a) 1",
          "b) 1,6",
          "c) –6",
          "d) +6",
          "e) –"
        ],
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
        "num": 6,
        "texto": "Descubra a lei de formação de cada sequência, escrevendo quais são os dois próximos números.\na. (1, 8, 27, 64, ...)\nb. (1, 1, 2, 3, 5, 8, 13, ...)",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Uma sequência numérica é formada a partir do número 0,5 e aumenta de cinco em cinco centésimos. Então, o terceiro número dessa sequência será",
        "tipo": "mc",
        "opcoes": [
          "a) 0,6",
          "b) 1,5",
          "c) 0,06",
          "d) 0,51",
          "e) 0,55"
        ],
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
        "num": 5,
        "texto": "Admitindo π = 3,14, calcule o comprimento de uma circunferência\na. cujo raio meça 30 m;\nb. cujo diâmetro meça 8 m.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "A pista de treinamento de um atleta tem a forma de um círculo de comprimento igual a 800 m e, bem no meio desse círculo, há um bebedouro. Qual a menor distância que o atleta deve percorrer para alcançar o bebedouro? Adote: π = 3,14.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Cite dois profissionais que podem realizar cálculos envolvendo o valor de π em seu trabalho.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Jorge tem uma bicicleta, e o pneu dela tem um diâmetro total de 70 cm. Ele instalou um mecanismo que conta o número de voltas que o pneu dá após um deslocamento. Nesse caso, considerando-se π =~ 3,14, quantos metros a bicicleta terá percorrido após exatamente 10 giros do pneu?",
        "tipo": "mc",
        "opcoes": [
          "a) 21,98 m",
          "b) 43,96 m",
          "c) 2,198 m",
          "d) 2 198 m",
          "e) 4,396 m"
        ],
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
        "num": 4,
        "texto": "A figura representada é composta de quadrados cujas áreas estão indicadas na legenda. Calcule o perímetro total da figura. Legenda 9 m2 36 m2 81 m2 225 m2",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 5,
        "texto": "Um terreno quadrado será cercado com uma cerca de arame. Serão, ao todo, 5 fios de arame, e a cerca fechará todo o terreno. Se a área da região a ser cercada é de 484 m², quantos metros de arame, no mínimo, serão necessários?",
        "tipo": "mc",
        "opcoes": [
          "a) 88 m",
          "b) 110 m",
          "c) 440 m",
          "d) 605 m",
          "e) 1 210 m"
        ],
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
        "num": 7,
        "texto": "Faça uso da decomposição e simplifique cada radical dado.",
        "tipo": "mc",
        "opcoes": [
          "a) 216",
          "b) 2 700",
          "c) 1 140 5",
          "d) 375"
        ],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Rafael sabia que o volume de um grande reservatório de água em forma de cubo era de 3 000 m³ . Para determinar a medida de cada uma das arestas desse cubo, ele decidiu calcular 3 . Consi- 3 000 derando que 3 3 , a medida de cada aresta é de aproximadamente",
        "tipo": "mc",
        "opcoes": [
          "a) 7,2 m",
          "b) 144 m",
          "c) 2,88 m",
          "d) 14,4 m",
          "e) 10,08 m ."
        ],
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
        "num": 1,
        "texto": "Calcule a medida da diagonal d em cada retângulo a seguir.\na. 5 m d 3 m\nb. d 9 m 20 m C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "Na figura, determine a área do quadrado A, sabendo que a área de B é igual a 1 296 m² e a de C é igual a 729 m² . A B C A área A é a soma das áreas B e C. Logo, a área de A é 2 025 m² (1 296 + 729).",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Avaliação Nacional Uma torre usada para antena de rádio será instalada em uma área rural. Para auxiliar em sua sustentação, serão usados cabos de aço. A altura da torre, que é perpendicular ao solo, a distância entre a sua base e o ponto B de fixação do cabo ao solo estão mostrados na figura ao lado. Nesse caso, o comprimento x do cabo que une os pontos A e B deverá ser de",
        "tipo": "mc",
        "opcoes": [
          "a) 7 2 m",
          "b) 49 m",
          "c) 35 m",
          "d) 25 m",
          "e) 7 m A 28 m x 21 m B"
        ],
        "refVisual": true
      },
      {
        "num": 12,
        "texto": "Qual é a medida aproximada da hipotenusa de um triângulo retângulo em que os catetos medem 5 cm e 9 cm?",
        "tipo": "text",
        "opcoes": [],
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
        "num": 5,
        "texto": "Indique qual propriedade é dada como exemplo em cada item.\na. 3 + (– 3) = (– 3) + 3 = 0\nb. –5 – + 0,5 + 1 = –5 – 1 + + 0,5\nc. 2 · (5 · 17) = (2 · 5) · 17",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Escreva o que diz a propriedade comutativa da\na. adição;\nb. multiplicação.",
        "tipo": "text",
        "opcoes": [],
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
        "num": 8,
        "texto": "Calcule a expressão indicada em cada item.\na. 2–3 + 3–2 1\nb. 2 · 2",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "Um cientista desenvolvia um cálculo e chegou à seguinte potência 2 valor de",
        "tipo": "mc",
        "opcoes": [
          "a) 14 3",
          "b) 49",
          "c) 2 2 3",
          "d) 4 2 3 . Seu valor é equivalente ao",
          "e) 4 4"
        ],
        "refVisual": true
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
        "num": 6,
        "texto": "Escreva, em notação científica, a distância, em km, que a luz percorre em 10 minutos, sabendo que • 1 minuto = 60 segundos; • 10 minutos = 600 segundos; • velocidade da luz = 300 000 km/s. Portanto, percorre 1,8 · 108 km.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Existe uma diversidade de unidades de medida em virtude de se usar unidades mais adequadas a cada situação. Por exemplo, é mais conveniente dizer que a distância entre as cidades de São Paulo e Brasília é de aproximadamente 1 000 km do que dizer que é de 1 000 000 000 mm, embora sejam duas medidas equivalentes. Pensando nessa ideia, um estudante verificou que o comprimento de certa bactéria é de 2 µm (dois micrômetros), sendo 1 µm = 0,000 001 m. Tentando escrever esse mesmo comprimento em quilômetros, ele chegou à medida de 0,000 000 002 km, que, em notação científica, deve ser escrita como",
        "tipo": "mc",
        "opcoes": [
          "a) 2 · 108 km",
          "b) 2 · 10-9 km",
          "c) 2 · 10-8 km",
          "d) 2 · 10-9 km",
          "e) 2 · 10-10 km"
        ],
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
        "num": 9,
        "texto": "Um jardineiro está fazendo um jardim com canteiros de formato geométrico. Para cada metro quadrado, é usado 0,5 kg de adubo, e cada quadradinho do esquema a seguir equivale a 2 m² do formato real. Quantos quilogramas de adubo o jardineiro usará para plantar nos canteiros destacados a seguir? P",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "OBMEP Juliana desenhou, em uma folha de papel, um retângulo de 12 cm de comprimento e 10 cm de largura. Ela escolheu um ponto P no interior do retângulo e recortou os triângulos sombreados como na figura. Com esses triângulos, ela montou o quadrilátero da direita. Qual é a área do quadrilátero? 10 cm 12 cm",
        "tipo": "mc",
        "opcoes": [
          "a) 58 cm²",
          "b) 60 cm²",
          "c) 64 cm²",
          "d) 66 cm²",
          "e) 70 cm²"
        ],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Descreva uma situação-problema em que seja necessário calcular a área de um terreno. Ele deve apresentar a forma de alguma das figuras estudadas neste módulo. Depois, troque de livro com um colega, para que cada um resolva a situação descrita pelo outro. Finalmente, destroquem os livros e corrija o seu exercício, com o auxílio do professor.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "Quantos pisos quadrados com 50 cm de lado são necessários para cobrir uma região quadrada com 1 m² de área?",
        "tipo": "text",
        "opcoes": [],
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
        "num": 8,
        "texto": "Certo dia, um garoto estava ansioso esperando encher uma piscina em sua casa. Seu pai usou uma mangueira de água, imaginando que, se usasse um balde, poderia enchê-la mais rapidamente. Ele sabe que as dimensões internas da piscina são 3 m de largura, 4 m de comprimento e 1 m de profundidade. Se a capacidade do balde é de 10 litros, quantas vezes ele deveria despejar água na piscina com seu balde cheio, estando ela inicialmente vazia?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "Avaliação nacional Para a realização de um trabalho de terraplanagem, será necessário retirar um volume de terra que corresponde ao prisma de base triangular mostrado na figura a seguir. 20 m 50 m 60 m O volume de terra retirado, de acordo com as medidas dadas, é de",
        "tipo": "mc",
        "opcoes": [
          "a) 60 000 m³ .",
          "b) 30 000 m³ .",
          "c) 3 000 m³ .",
          "d) 1 500 m³ .",
          "e) 65 m³ ."
        ],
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
        "num": 11,
        "texto": "Escreva na forma de um binômio cada situação dada a seguir.\na. O custo total de x ingressos de teatro custando 25 reais cada um e y ingressos custando 20 reais cada um.\nb. A soma da área de um quadrado com lado de medida x e um retângulo com comprimento de medida y e largura de medida z.\nc. A diferença, nesta ordem, entre a área de um retângulo de medidas a e b e um paralelogramo com base medindo x e altura medindo y.\nd. De um total de 60 laranjas, retirar dois pacotes contendo x laranjas cada um.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 12,
        "texto": "Simplifique os polinômios dados em cada item a seguir.",
        "tipo": "mc",
        "opcoes": [
          "a) 3x + 8y − x + 7y",
          "b) −5x² + 4x − 6x + 9x²",
          "c) −x²y + 5xy² + 9xy² − 3x²y",
          "d) 3ab + 7a + 8b + 9ab − 11a − 5b"
        ],
        "refVisual": true
      },
      {
        "num": 13,
        "texto": "A figura mostra um retângulo do qual será retirada uma região quadrada. a y x A região que sobra, destacada em verde, terá área dada pelo polinômio",
        "tipo": "mc",
        "opcoes": [
          "a) xy − a",
          "b) xy − a²",
          "c) xy − 4a",
          "d) x + y − a²",
          "e) 2x + 2y − 4a 1. 100"
        ],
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
        "num": 4,
        "texto": "Considere os seguintes polinômios: A = 4a³ + a² + 2a + 4 B = 6a³ − 2a² + 3a − 8 C = −7a³ + 3a² − 5a − 7 Determine a soma em cada adição a seguir.\na. A + B\nb. A + C\nc. B + C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 5,
        "texto": "Avalição Nacional Um terreno na forma irregular será cercado. Considere a figura a seguir, que representa esse terreno. x + a x + 2a 3x 2a 2x + a O total de cerca que será utilizado é igual ao perímetro da figura dada. O perímetro é dado pelo polinômio",
        "tipo": "mc",
        "opcoes": [
          "a) 13x",
          "b) 13a",
          "c) 7x + 5a",
          "d) 6x + 7a",
          "e) 7x + 6a"
        ],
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
        "num": 5,
        "texto": "Calcule a diferença entre os polinômios dados em cada item a seguir.",
        "tipo": "mc",
        "opcoes": [
          "a) (a³ + ab + b²) − (2a³ − 4ab + 3b²)",
          "b) 2 a + 0,5b − 20 − a − 1,7b",
          "c) (a4 + 8a³ + a²) − (a4 − a³ − a²)",
          "d) 1,5a³ − ab − b− 3b − ab + a³"
        ],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Considerando A = 4x² − 6x + 2, B = 7x² ficada, equivalente à expressão A – (B – C). − 5x − 3 e C = x² − 3x, calcule o polinômio, em sua forma simpli-",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Ao calcular a diferença P – Q entre os polinômios P e Q, um estudante encontrou como diferença o − 6x + 2. Se P = 3x² + 5x − 1, e o cálculo do estudante está correto, então Q deve ser polinômio T = 2x²",
        "tipo": "mc",
        "opcoes": [
          "a) x² − x + 1",
          "b) 5x² − x + 1",
          "c) x² + 11x + 1",
          "d) x² + 11x − 3",
          "e) 5x² − 11x − 1"
        ],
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
        "num": 4,
        "texto": "Determine o polinômio que representa o volume dos paralelepípedos.\na. b. 3x 2x x + 6 3x 2x + 8 2x\nc. d. x + 13 x + 1 6x 4x 2x 5x",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Avaliação Nacional Um arquiteto está desenvolvendo um projeto de reservatório de água em forma de bloco retangular. De acordo com seus estudos, dada uma medida x qualquer, as medidas de suas três dimensões devem seguir as características dadas no esboço seguinte: 3x 4x – 1 x2 Considerando que essas sejam as dimensões internas, o volume desse reservatório será dado pela expressão",
        "tipo": "mc",
        "opcoes": [
          "a) 8x4 − 1",
          "b) 8x³ − 1",
          "c) 8x³ − 2x³",
          "d) 8x4 − 2x³",
          "e) x² + 6x − 1"
        ],
        "refVisual": true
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
        "num": 4,
        "texto": "Desenvolva os cálculos a seguir com polinômios.\na. (x − y) · (x + 2) + (x + y) · (x − 2)\nb. (a + b) · (a + 2) − (a − b) · (a − 2)",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 5,
        "texto": "Avaliação Nacional No estudo das medidas de um bloco retangular, adotou-se uma medida x como padrão. Com base nessa medida, considerou-se que o comprimento desse bloco mede o triplo de x, a altura mede 2 unidades a menos que x e a largura mede 2 unidades a mais que o dobro da medida x. Com isso, obtém-se a figura dada no rascunho a seguir. x – 2 2x + 2 3x O polinômio que representa o volume desse sólido é dado por",
        "tipo": "mc",
        "opcoes": [
          "a) 6x³ + 6x² − 12x",
          "b) 6x³ − 6x² − 12x",
          "c) x³ − x² − 12x",
          "d) −9x² − 12x",
          "e) −9x² − 6x"
        ],
        "refVisual": true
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
        "num": 6,
        "texto": "Considere os seguintes polinômios: A = 18x5 − 27x4 B = 3x³ C = −9x Com base nesses polinômios, calcule e simplifique o que se pede em cada item.\na. A ÷ B − C\nb. B + A ÷ C\nc. A ÷ C ÷ B",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional O volume de um aquário em forma de um paralelepípedo retângulo é a²bc + ab²c + abc², e ab e c são o comprimento e a largura, respectivamente, como mostra a figura ao lado. A medida da altura do aquário é",
        "tipo": "mc",
        "opcoes": [
          "a) a.",
          "b) b.",
          "c) c.",
          "d) a + b + c. e. abc. c ab"
        ],
        "refVisual": true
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
        "num": 3,
        "texto": "Considere os seguintes polinômios: A = x² + 5x − 6 B = x − 1 C = x + 4 Com base nesses polinômios, calcule o quociente e o resto na divisão pedida em cada item.\na. A ÷ B\nb. A ÷ C DIVISÃO DIVISÃO Quociente: Resto: Quociente: Resto:",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 4,
        "texto": "Avaliação Nacional O volume do paralelepípedo reto retângulo é representado pelo polinômio V = 4x³ − 12x² + 19x − 15, e sua altura é representada pelo polinômio h = 2x – 3. h = 2x – 3 Portanto, o polinômio que representa a área da base é",
        "tipo": "mc",
        "opcoes": [
          "a) 4x² − 6x + 10",
          "b) 2x² − 3x + 5",
          "c) 4x² + 6x + 10",
          "d) 2x² + 3x − 5",
          "e) 8x4 − 36x + 70x² − 87x + 45"
        ],
        "refVisual": true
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
        "num": 4,
        "texto": "Use régua e compasso para construir um ângulo de 30°.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Avaliação Nacional Um professor de Educação Física realizou uma pesquisa com seus alunos sobre preferência por tipo de esporte. Com isso, pretendia iniciar um projeto de formação de times no colégio. Três esportes foram citados, conforme o resultado da tabela a seguir. ESPORTE PORCENTAGEM DE VOTOS EM RELAÇÃO AO TOTAL Futebol 40% Basquete 25% Vôlei 35% Agora, ele pretende construir um gráfico de setores com base nas informações dessa tabela. Nesse caso, o setor referente ao basquete deverá apresentar um ângulo central com medida de",
        "tipo": "mc",
        "opcoes": [
          "a) 25°",
          "b) 35°",
          "c) 90°",
          "d) 126°",
          "e) 144°"
        ],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Silvana tentou desenhar um ângulo de 60° dividindo uma circunferência em seis partes congruentes. Depois, traçou um hexágono regular unindo os pontos obtidos na circunferência e, finalmente, traçou as diagonais do polígono. Vendo que o desenho estava bonito, aproveitou e coloriu-o. Observe. Agora é com você! Inspire-se na figura anterior e crie um desenho, partindo da divisão de um círculo em seis setores iguais.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 7,
        "texto": "Há muitas formas alternativas de desenhar um polígono regular, como o hexágono, sendo algumas mais simples e diretas, outras com mais passos. É possível usar apenas régua e compasso, como mostramos anteriormente, mas pode-se também associar outros instrumentos, como o esquadro de 60°. A seguir, há um esquema mostrando os passos para a construção de um hexágono regular usando compasso, régua e esquadro de 60°. Acompanhe com atenção os passos e, depois, faça o que se pede. 2 3 5 6\na. Escreva, para cada passo, qual foi a construção realizada. 1. 2. 3 e 4. 5 e 6. 7.\nb. Refaça essa construção em uma folha separada ou em seu caderno.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 7,
        "texto": "Um policial rodoviário pretende verificar qual é a velocidade de um carro em certo trecho da estrada. Para isso, ele fez duas marcações no asfalto em uma longa descida. As duas marcações estão distantes 200 m entre si. Observando um veículo que passava pelo local, ele verificou que o carro percorreu o trecho de 200 m em 5 segundos. Qual era a velocidade média desse veículo em km/h?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Um grupo de atletas participou de uma prova de triátlon. Nessa prova, eles participaram, de forma ininterrupta, de três modalidades esportivas: natação, ciclismo e corrida. Veja os tempos obtidos pelos atletas Ricardo e Breno em cada uma das três modalidades. JACOBLUND/ISTOCK RICARDO BRENO Natação 25min49s 26min19s Ciclismo 1h18min43s 1h16min51s Corrida 48min12s 50min7s Qual foi a diferença no tempo total entre os atletas Ricardo e Breno após a conclusão das três modalidades esportivas?",
        "tipo": "mc",
        "opcoes": [
          "a) 1min3s",
          "b) 2min47s",
          "c) 33 s",
          "d) 3 s",
          "e) 57 s"
        ],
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
        "num": 1,
        "texto": "Na figura, os pontos A, C e B são colineares, ou seja, pertencem a uma mesma reta. 10y 5y – 30º A C B Nessas condições, em cada um dos dois ângulos, y deve medir",
        "tipo": "mc",
        "opcoes": [
          "a) 6°",
          "b) 10°",
          "c) 14°",
          "d) 40°",
          "e) 140°"
        ],
        "refVisual": true
      },
      {
        "num": 8,
        "texto": "A figura mostra três retas concorrentes, duas a duas. Determine as medidas dos ângulos â, ˆ b e ˆc. 130o ˆ b 40o ˆc â",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Em cada figura, determine o valor de x, y e z. Para isso, não use o transferidor.\na. b. s r s x r 47o x y 3z + 1o y + 62o t 72o 110o 3y z t",
        "tipo": "text",
        "opcoes": [],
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
        "num": 9,
        "texto": "Com base nas informações apresentadas na figura, determine a medida de x. 30º r 80º r // s x s 160º",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "Sem usar o transferidor, determine o valor de x na figura, em que a//b. 50º a x b 30º",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Avaliação Nacional Um marceneiro está desenvolvendo um novo modelo de estante. Ela deverá apresentar prateleiras na horizontal, porém as tábuas que darão suporte não serão colocadas na vertical, mas, sim, de forma inclinada. Veja o esboço. x y",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "As prateleiras são paralelas entre si. Nesse caso, considerando que cada tábua representa uma reta, assinale a única alternativa que pode representar uma realidade sobre os ângulos x e y.",
        "tipo": "mc",
        "opcoes": [
          "a) Os ângulos x e y são alternos internos e, caso x = 132°, teremos y = 58°.",
          "b) Os ângulos x e y são correspondentes e, caso x = 114°, teremos y = 56°.",
          "c) Os ângulos x e y são colaterais internos e, caso x = 121°, teremos y = 59°.",
          "d) Os ângulos x e y são correspondentes e, caso x = 138°, teremos y = 52°.",
          "e) Os ângulos x e y são colaterais internos e, caso x = 137°, teremos y = 53°. Certo ângulo obtido no cruzamento de duas retas paralelas cortadas por uma transversal mede 43°. Em relação a ele, um segundo ângulo de medida x é colateral externo. Qual é a medida de x?"
        ],
        "refVisual": false
      },
      {
        "num": 13,
        "texto": "Considerando que r//s e a//b, determine a medida de x na figura a seguir. a r x 70º s b",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 14,
        "texto": "Determine a medida dos ângulos assinalados na figura. x - 10º r//s 3x + 30º s",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 15,
        "texto": "Quando duas retas paralelas foram interceptadas por uma reta transversal, formaram-se dois ângulos colaterais internos. Um deles tem medida x, e o outro mede 10° a mais que o quádruplo de x. Qual é a medida de cada um desses ângulos?",
        "tipo": "text",
        "opcoes": [],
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
        "num": 16,
        "texto": "Para se desenhar um triângulo retângulo com um de seus ângulos internos medindo 30°, é necessário que o outro ângulo agudo meça quantos graus?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 17,
        "texto": "Se as três medidas dos ângulos internos de um triângulo forem números primos, então uma delas certamente será 2°. Explique sua resposta e dê um exemplo.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 18,
        "texto": "19. 20. Em um triângulo TEU, dois ângulos internos dos vértices T e E medem: ˆt = 4x + 10°, ê = x + 5°. Se o ângulo externo do vértice U mede 95°, quanto medem os ângulos ˆt e ê? Determine a medida de x no triângulo ABC. 84º C 120º x A B Determine a medida do ângulo x indicado na figura. x r r//s s 150º",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 21,
        "texto": "OBMEP Na figura, quanto vale x?",
        "tipo": "mc",
        "opcoes": [
          "a) 6°",
          "b) 12°",
          "c) 18°",
          "d) 20°",
          "e) 24° 5x 3x 2x 6x 4x"
        ],
        "refVisual": true
      },
      {
        "num": 22,
        "texto": "Avaliação Nacional O esboço seguinte mostra o início do projeto de um telhado realizado por um engenheiro. x 45º 60º De acordo com as medidas dadas, será correto concluir que a medida x é de",
        "tipo": "mc",
        "opcoes": [
          "a) 75°",
          "b) 105°",
          "c) 135°",
          "d) 150°",
          "e) 195°"
        ],
        "refVisual": true
      },
      {
        "num": 23,
        "texto": "Avaliação Nacional A vista frontal do telhado de uma casa que está sendo projetada tem os contornos do madeiramento com base na figura seguinte. x 31º Do exposto na figura, a medida x deve ser de",
        "tipo": "mc",
        "opcoes": [
          "a) 21°",
          "b) 31°",
          "c) 45°",
          "d) 59°",
          "e) 69°"
        ],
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
        "num": 8,
        "texto": "Construa, com o auxílio de régua e transferidor, um triângulo TUV no qual VU = 6,5 cm, VT = 5 cm e Vˆ = 40°.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Construa, com o auxílio de régua e transferidor, um triângulo FGH no qual HG = 8 cm, Hˆ = 25º e Gˆ = 35º.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "Use régua e compasso e construa um triângulo com as medidas a, b e c dos segmentos dados. Não os meça com régua. a b c",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 7,
        "texto": "É possível existir um triângulo que tenha seus lados medindo 2,3 cm, 17 mm e 6,5 cm? Justifique sua resposta.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Em uma extensa área, três antenas de comunicação serão instaladas. Na figura, os pontos D, E e F representam os pontos de instalação das antenas, sendo apenas um esboço. Definiu-se que FE = 12 km e FD = 15 km. Para que as antenas continuem associadas aos vértices de uma região triangular, a distância entre os pontos D e E deve variar em qual intervalo de medida? F E D",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Para cada caso a seguir, verifique se é possível construir um triângulo com as medidas dos lados indicadas. Justifique sua resposta.\na. 45 cm, 18 cm, 23 cm\nb. 69 cm, 33 cm, 36 cm\nc. 31 cm, 32 cm, 33 cm",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 7,
        "texto": "Complete as tabelas seguintes de acordo com as informações pedidas. ADICIONE 4 PENSE EM UM NÚMERO MULTIPLIQUE A SOMA POR 6\na. x PENSE EM UM NÚMERO MULTIPLIQUE POR 7 ADICIONE 4 AO PRODUTO\nb. a PENSE EM UM NÚMERO DIVIDA POR 2 SUBTRAIA 3 DO RESULTADO\nc. n PENSE EM UM NÚMERO SUBTRAIA 5 MULTIPLIQUE A DIFERENÇA POR 3\nd. y PENSE EM UM NÚMERO SOME-O COM SEU TRIPLO MULTIPLIQUE A SOMA POR 5\ne. z PENSE EM UM NÚMERO ELEVE-O À TERCEIRA POTÊNCIA ADICIONE 2 AO RESULTADO\nf. b PENSE EM UM NÚMERO ADICIONE 1 ELEVE A SOMA AO QUADRADO\ng. n",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Invente uma brincadeira de adivinhação. Você deve criar uma sequência de cálculos que possibilitará descobrir qual será o número pensado por um colega de classe. Depois, em aula, peça a esse colega que escreva a expressão algébrica correspondente a seu cálculo.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "OBMEP A figura representa parte de uma régua graduada de meio em meio centímetro, onde estão marcados alguns pontos. Qual deles melhor representa o número 2x + 1? x S R T U V 0 5",
        "tipo": "mc",
        "opcoes": [
          "a) R",
          "b) S",
          "c) T",
          "d) U",
          "e) V"
        ],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "A fórmula a seguir possibilita calcular a área de um trapézio com bases de medida B e b, além de uma altura de medida\nh. A = (B + b) ∙ h Pense em um conjunto de possíveis valores para as medidas das bases e da altura para que a área seja 20 m². Depois, em aula, verifique com os demais colegas se eles encontraram outras possibilidades para essas variáveis.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 7,
        "texto": "Avaliação Nacional Um representante comercial vende determinado produto em caixas de apenas um tipo. Para um de seus clientes, ele informou que o preço de cada caixa é R$ 48,00 e que é preciso pagar pelo frete, no valor de R$ 250,00, independentemente da quantidade de caixas pedidas. Para facilitar seus relatórios, o representante idealizou uma fórmula para fornecer o valor a ser pago pelo cliente, sabendo a quantidade de caixas pedidas. Se ele indicou por P o preço a ser pago pelo cliente e por n a quantidade de caixas contratadas, uma fórmula possível e que fornece corretamente aquilo de que o representante precisa é",
        "tipo": "mc",
        "opcoes": [
          "a) P = 48 · n",
          "b) P = 48",
          "c) P = 48 · n + 250",
          "d) P = 250 · n",
          "e) P = 250"
        ],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Uma caixa de leite com o formato de um bloco retangular tem em sua base um quadrado de lado x e aresta lateral medindo y, como mostra a figura. A planificação dessa caixa pode ser representada por: × × × × × y × × × × y y × × × × × × Como a caixa é pintada somente por fora, é necessário saber a área total da superfície externa, pois, assim, conseguiremos estimar melhor a quantidade de tinta gasta para pintar essa superfície. A área total da superfície externa da caixa pode ser expressa por\na. x² + 2xy\nc. y² + 2xy\ne. 2y² + 2x² + 2xy\nb. 2x² + 4xy\nd. 2y² + 4xy",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Um reservatório tem 2 000 litros de água e recebe 150 litros de água a cada minuto, sem que seja retirada qualquer quantidade. Escreva uma fórmula que indique o volume V de água nesse tanque após x minutos.",
        "tipo": "text",
        "opcoes": [],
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
        "num": 9,
        "texto": "Crie uma situação-problema que faça uso de uma das fórmulas estudadas neste capítulo e que envolva grandezas que sejam direta ou inversamente proporcionais. Pode-se, também, pesquisar outras fórmulas, já estudadas anteriormente. Na próxima aula, seguindo a orientação do professor, troque de livro com um colega para ler e resolver a situação criada por ele.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 10,
        "texto": "OBMEP Na sequência 9, 16, 13, 10, 7..., cada termo, a partir do segundo, é a soma de 7 com o algarismo das unidades do termo anterior. Qual é o 2 009o termo da sequência?",
        "tipo": "mc",
        "opcoes": [
          "a) 9",
          "b) 10",
          "c) 11",
          "d) 13",
          "e) 15"
        ],
        "refVisual": false
      },
      {
        "num": 11,
        "texto": "Uma grande fábrica tem uma esteira por onde são transportadas algumas peças. A velocidade de uma peça na esteira é de 12 m/min, e ela percorre uma distância total de 90 metros. Nessas condições, qual deve ser o tempo para que a peça percorra essa distância na esteira?",
        "tipo": "mc",
        "opcoes": [
          "a) 7min5s",
          "b) 7min30s",
          "c) 7min50s",
          "d) 8min30s",
          "e) 8min36s"
        ],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "Reescreva a fórmula que indica a densidade de um corpo, isolando a variável m (massa). Depois, usando essa fórmula, dê a massa de 800 cm³ de uma substância que tem densidade de 1,5 g/cm³ .",
        "tipo": "text",
        "opcoes": [],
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
        "num": 8,
        "texto": "Se um polígono de 6 lados tem 9 diagonais, será correto concluir que um polígono de 12 lados terá 18 diagonais, ou seja, duplicando-se o número de lados, o número de diagonais também se duplica?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional Gabriela achou interessante a relação que seu professor fez entre o número de apertos de mãos de um grupo de pessoas e a quantidade de lados e diagonais em um polígono convexo. Para fazer um teste sobre o que havia aprendido, desenhou o polígono ao lado. Nele, cada vértice representa uma pessoa de um grupo de sete. Além disso, cada um dos lados do polígono e cada uma de suas diagonais indicam um aperto de mãos dado entre as pessoas desse grupo, sendo que cada uma cumprimenta todas as outras com um único aperto de mãos entre cada par de pessoas. Assim, na figura, temos a representação de um total de nove apertos de mãos, apenas para ilustrar a ideia. Nesse caso, o número total de aperto de mãos que deverá ser dado nesse grupo será",
        "tipo": "mc",
        "opcoes": [
          "a) 12",
          "b) 14",
          "c) 21",
          "d) 35",
          "e) 42"
        ],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Determine o número de diagonais de um polígono convexo de:\na. 50 lados;",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 10,
        "texto": "Quando Paula estava estudando as diagonais de um polígono, ela traçou as diagonais de um octógono regular e, vendo que havia criado um desenho interessante, decidiu pintá-lo. Veja como ficou. Agora é com você! Usando régua, trace as diagonais do octógono a seguir e pinte-o como preferir.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Avaliação Nacional Um artista deseja criar um desenho com base em elementos da Geometria. Ele traçará, em uma parede, um polígono convexo de 12 lados e, depois, riscará todas as suas diagonais. Antes, contudo, deseja saber se serão muitas ou poucas diagonais. Se calcular corretamente, ele deverá descobrir que esse polígono tem um total de",
        "tipo": "mc",
        "opcoes": [
          "a) 108 diagonais.",
          "b) 60 diagonais.",
          "c) 54 diagonais.",
          "d) 40 diagonais.",
          "e) 36 diagonais."
        ],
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
        "num": 7,
        "texto": "Determine a soma das medidas dos ângulos internos de um:\na. octógono;\nb. eneágono;",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Se a soma dos ângulos internos de um pentágono (5 lados) é 540°, podemos afirmar que a soma dos ângulos internos de um decágono (10 lados) será 1 080°? Em outras palavras, dobrando-se o número de lados de um polígono, a soma de seus ângulos internos também dobra? Explique.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Certo polígono tem 3 600° como soma das medidas de seus ângulos internos. Determine quantos lados tem esse polígono.\nd. icoságono.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Sabendo que um polígono de 30 lados tem 5 040° de soma dos ângulos internos, determine, por meio de uma única operação, a soma dos ângulos internos de um polígono de 31 lados.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "Determine qual é o número de lados de um polígono cuja soma dos ângulos internos seja:",
        "tipo": "mc",
        "opcoes": [
          "a) 2 520°",
          "b) 4 320°",
          "c) 5 400°",
          "d) 7 380°"
        ],
        "refVisual": false
      },
      {
        "num": 10,
        "texto": "Felipe desenhou com o auxílio de régua um heptágono convexo. Depois, usando um transferidor, procurou determinar a medida dos ângulos externos desse polígono, comparando a soma dessas medidas com a soma indicada na aula de Matemática. Se suas medidas estiverem corretas, a soma que ele deverá encontrar é",
        "tipo": "mc",
        "opcoes": [
          "a) 180°",
          "b) 360°",
          "c) 540°",
          "d) 720°",
          "e) 900°"
        ],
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
        "num": 11,
        "texto": "Certo polígono regular tem cada um de seus ângulos externos medindo 45°. Calcule o número de diagonais desse polígono.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "Determine as medidas dos ângulos internos do losango destacado no mosaico, formado por pentágonos regulares e losango.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 13,
        "texto": "Determine a medida do ângulo interno de um polígono regular de:\na. 12 lados;\nb. 40 lados;\nc. 45 lados;\nd. 60 lados.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 14,
        "texto": "Avaliação Nacional Uma empresa especializada em móveis planejados foi contratada para montar o projeto de uma mesa de reuniões que será usada na área administrativa de uma indústria. A ideia é que o tampo da mesa seja na forma de um decágono regular, conforme mostra a figura. Assim, cada pessoa ocupará um dos lados da mesa, em um total de 10 pessoas acomodadas. Para executar o projeto, será necessário conhecer a medida de cada ângulo interno dessa\na. 144°\nc. 126°\ne. 36°\nb. 140°\nd. 108°",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 15,
        "texto": "Construa em uma folha separada, com o auxílio de régua e transferidor, um polígono regular cuja ângulo externo mede 30°. Sugerimos indicar uma medida de 2 cm para cada lado.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 4,
        "texto": "Multiplique os polinômios, indicando o produto em sua forma mais simples.\na. (x² + 2x) ∙ (3x² − x)\nb. (6x³ − 2x²) ∙ (x – 1)",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Avaliação Nacional Em um jogo disputado entre alunos de uma turma de 8o ano, um competidor retirava um cartão de um monte que indicava um produto de polinômios. Observe um dos cartões sorteados: (3x² − 2) ∙ (x² − x + 1) O competidor deveria, então, indicar o resultado dessa multiplicação de polinômios em sua forma simplificada no menor tempo possível. Considerando o cartão mostrado, o resultado esperado para essa multiplicação será",
        "tipo": "mc",
        "opcoes": [
          "a) 3x4 − 2x² + 2x − 2",
          "b) −3x³ + 4x² − 2x − 2",
          "c) −3x³ + 4x² + 2x − 2",
          "d) 3x4 − 3x³ + x² − 2x − 2",
          "e) 3x4 − 3x³ + x² + 2x − 2"
        ],
        "refVisual": true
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
        "num": 4,
        "texto": "Faça uso do caso de produto notável sobre o quadrado da soma de dois termos e escreva o trinômio equivalente a cada quadrado.",
        "tipo": "mc",
        "opcoes": [
          "a) (8 + y)²",
          "b) (4xy + 9)² ² ²",
          "c) 5x² + y",
          "d) x +"
        ],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Determine a área de cada quadrado. Escreva a expressão na forma de potência e na forma de um trinômio correspondente.\na. b. a 3b 3y 3b 4m a 4m 3y",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Avaliação Nacional A figura mostra um retângulo de a metros de comprimento e b metros de largura. Se (a + b)² = 121 e a² + b² = 85, a área desse retângulo, em m², é b",
        "tipo": "mc",
        "opcoes": [
          "a) 36",
          "b) 18",
          "c) 9",
          "d) 8",
          "e) 4 a"
        ],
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
        "num": 5,
        "texto": "Determine o trinômio obtido no desenvolvimento do quadrado da diferença de dois termos em cada item seguinte.",
        "tipo": "mc",
        "opcoes": [
          "a) (4 − m)²",
          "b) (3ab − 2)² ² ²",
          "c) 3x³ − y",
          "d) x −"
        ],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Aplicando os casos de produtos notáveis, desenvolva e simplifique cada expressão.\na. (x + 3)² + (x − 2)²\nb. (ab − 1)² + 2 · (ab − 1)²",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional Calculando corretamente o quadrado da diferença dado por",
        "tipo": "mc",
        "opcoes": [
          "a) 12x² − 3xy + y²",
          "b) 36x² − 3xy + y²",
          "c) 36x² − 3xy− y²",
          "d) 6x² −3xy + y²",
          "e) 36x² − y² ² 6x − y , deve-se obter o polinômio"
        ],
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
        "num": 5,
        "texto": "Desenvolva os produtos dados.",
        "tipo": "mc",
        "opcoes": [
          "a) (9 − m) · (9 + m)",
          "b) (ab − 3c) · (ab +3c)",
          "c) (x³ + 2)·(x³ − 2)",
          "d) (x² + 0,5) · (x² − 0,5)",
          "e) (x4 + 10) · (x4 − 10) f. (0,01+ x²) · (0,01− x²)"
        ],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Há uma forma curiosa de resolver certas multiplicações numéricas fazendo uso do produto da soma pela diferença. Veja um exemplo. 21 · 19 = (20 + 1) · (20 – 1) = 20² – 1² = 400 – 1 = 399 Faça como no exemplo e resolva cada produto.",
        "tipo": "mc",
        "opcoes": [
          "a) 18 · 22 =",
          "b) 31 · 29 =",
          "c) 41 · 39 =",
          "d) 49 · 51 =",
          "e) 101 · 99 ="
        ],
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
        "num": 4,
        "texto": "Considere um quadrado que tenha seus lados medindo x metros. Esse quadrado teve a base aumentada em y metros e a altura aumentada em z metros, sendo y e z naturais. Veja na figura. x x y x x z Com isso, a nova área será dada pela expressão (x² + 9x + 20)m². Com base na expressão que fornece a área da nova figura, descubra o valor de y e de z.",
        "tipo": "text",
        "opcoes": [],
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
        "num": 8,
        "texto": "Muitas embalagens de papelão utilizadas para transporte de mercadorias têm a forma de um paralelepípedo reto-retângulo. Essas caixas, depois de vazias, podem ser desmontadas e levadas para reciclagem. Uma dessas caixas está representada na figura 1. A figura 2 mostra essa caixa após ser desmontada. x 2x Figura 1 Figura 2 A expressão algébrica, na forma fatorada, que representa a área total da figura 2 é",
        "tipo": "mc",
        "opcoes": [
          "a) 4x(x + 60)",
          "b) 2x(x + 15)",
          "c) 4x(x + 15)",
          "d) 2x(x + 10)",
          "e) 2x(x + 5)"
        ],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Escreva cada expressão algébrica em sua forma fatorada.",
        "tipo": "mc",
        "opcoes": [
          "a) 8x² + 5xy − 10x³",
          "b) 15a²b4 − 25a³b²",
          "c) 18x³y4 − 24x²y³",
          "d) 11abc + 22a²b²c² − 33a³b³c³",
          "e) 26x²y²z − 39x³y²z − 52x²y³z f. 18a³b4c − 9a²b²c"
        ],
        "refVisual": false
      },
      {
        "num": 10,
        "texto": "Avaliação Nacional Em uma gincana escolar, um professor mostrava para integrantes das equipes um cartão contendo uma expressão algébrica. Observe o cartão. 6X3y + 18x4y3 A equipe que apresentasse primeiro uma forma fatorada correta dessa expressão ganharia 20 pon- A equipe que apresentasse primeiro uma forma fatorada correta dessa expressão ganharia 20 pontos. Nesse caso, ganhará essa pontuação a equipe que primeiro apresentar qual expressão?",
        "tipo": "mc",
        "opcoes": [
          "a) 6x³y(1 + 4xy³)",
          "b) 6x³y(1 + 4xy²)",
          "c) 6x³y(y + 3xy³)",
          "d) 6x³y(1 + 3xy²)",
          "e) 6x³y(1 + 3xy³)"
        ],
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
        "num": 7,
        "texto": "Fatore os polinômios. Faça uso da fatoração por agrupamento.",
        "tipo": "mc",
        "opcoes": [
          "a) 11x + 11y + ax + ay",
          "b) 6x + 6y + 6z + mx + my + mz",
          "c) 7y − 7 + 9y² − 9y + by − b",
          "d) x³ + x² + a + ax",
          "e) 6xy + 18y + 11x + 33 f. 15 + 3ab − 5x − xab"
        ],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Faça uso da fatoração por agrupamento e resolva as expressões numéricas.\na. 14 · 7 + 14 · 3 − 4 · 3 − 4 · 7\nb. 32 · 21 + 32 · 9 − 2 · 21 − 2 · 9",
        "tipo": "text",
        "opcoes": [],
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
        "num": 4,
        "texto": "Fatore os polinômios, simplificando cada fator obtido.",
        "tipo": "mc",
        "opcoes": [
          "a) (x – 7)² – 25",
          "b) (3a + 1)² – a²",
          "c) a² – (b + 2)²",
          "d) (10x + 2)² – 9x²",
          "e) (x + 1)² – 64 f. 16x² – (x – 1)²"
        ],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Fazendo uso de casos de fatoração, calcule o valor numérico de cada expressão.",
        "tipo": "mc",
        "opcoes": [
          "a) 45² – 41²",
          "b) 101² – 99²",
          "c) 25² – 22²",
          "d) 205² – 200²"
        ],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Avaliação Nacional Desenvolvendo um estudo sobre a área de duas figuras planas, um estudante de arquitetura chegou à seguinte diferença de quadrados: 16 – (x –2)². Ele pretende fatorar essa expressão e, se calcular corretamente, chegará ao produto",
        "tipo": "mc",
        "opcoes": [
          "a) (2 + x) · (2 – x)",
          "b) (2 + x) · (6 – x)",
          "c) (6 + x) · (6 – x)",
          "d) (6 + x) · (10 – x)",
          "e) (14 + x) · (18 – x)"
        ],
        "refVisual": true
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
        "num": 6,
        "texto": "Verifique se o trinômio dado em cada item é classificado como trinômio quadrado perfeito, escrevendo sua forma fatorada caso seja assim classificado.",
        "tipo": "mc",
        "opcoes": [
          "a) x² – 26x + 169",
          "b) 4x² – 8x + 1",
          "c) 9x² + 30x + 25",
          "d) 16x² + 8x + 1",
          "e) x² + x + f. x² – x + 16 g. x² – x + 64 h. 4x² – x +"
        ],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional O trinômio x² − 8x + 16 indica a área que um quadrado deve apresentar. A medida do lado dessa figura pode ser obtida fatorando-se esse trinômio quadrado perfeito, em que a base da potência obtida indicará a expressão que identifica a medida do lado dessa figura. A forma fatorada desse trinômio é dada por",
        "tipo": "mc",
        "opcoes": [
          "a) (x – 4)²",
          "b) (x – 8)²",
          "c) (x + 4)²",
          "d) (x – 4) · (x + 4)",
          "e) (x – 8) · (x + 8)"
        ],
        "refVisual": true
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
        "num": 5,
        "texto": "Escreva cada trinômio do segundo grau em sua forma fatorada.",
        "tipo": "mc",
        "opcoes": [
          "a) y² – 13y + 30",
          "b) m² – 2m – 63",
          "c) a² + 3a – 28",
          "d) y² + y – 56"
        ],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "O trinômio do segundo grau representado por x² + x – 20 pode ser fatorado como um produto de dois binômios, sendo um dos fatores dado por",
        "tipo": "mc",
        "opcoes": [
          "a) (x – 1)",
          "b) (x – 2)",
          "c) (x + 2)",
          "d) (x – 4)",
          "e) (x + 10)"
        ],
        "refVisual": true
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
        "num": 7,
        "texto": "Usando a fatoração, resolva cada equação dada. Observe que há equações com a presença de um trinômio do segundo grau que pode também ser fatorado.",
        "tipo": "mc",
        "opcoes": [
          "a) 4x² – 4x +1 = 0",
          "b) 6x4 – 9x³ = 0",
          "c) x² + 5x + 6 = 0",
          "d) x² – 7x + 12 = 0",
          "e) 3x² – 7x = 0 f. 4x² + 12x = 0"
        ],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional A equação 4x² – 20x = 0 foi proposta por um professor de Matemática aos alunos. Para sua resolução, ele sugeriu que fizessem uso de fatoração e observassem com atenção o produto obtido após fatorar. Nesse caso, é possível resolvê-la, concluindo-se que há mais de um valor de x que torna essa igualdade verdadeira. Qual é o maior desses valores?",
        "tipo": "mc",
        "opcoes": [
          "a) 20",
          "b) 4",
          "c) 5",
          "d) 0",
          "e) –5"
        ],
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
        "num": 4,
        "texto": "Faça uso de casos de fatoração e escreva na forma fatorada cada polinômio dado. Certifique-se, ao final, de que não é possível fatorar novamente a expressão obtida.",
        "tipo": "mc",
        "opcoes": [
          "a) 72 – 2x²",
          "b) 8a + 8ax + 2ax²",
          "c) 7x4 – 28x²y²",
          "d) 7x² – 7 + 7ax² – 7a",
          "e) 9x³y – 81xy f. axy² – 4ax + ay² – 4a"
        ],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Considere o seguinte polinômio: x a² + 2 x b² c² + 2 x a² – 5 x b²c² Simplificando-o e, depois, fatorando ao máximo, deve-se chegar a uma forma fatorada em que um dos fatores seja",
        "tipo": "mc",
        "opcoes": [
          "a) x²",
          "b) 6x",
          "c) (a + bc)",
          "d) (a² + bc)",
          "e) (a – b²c²)"
        ],
        "refVisual": true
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
        "num": 6,
        "texto": "Aplique casos de fatoração nos termos de cada fração e, depois, simplifique-as ao máximo.",
        "tipo": "mc",
        "opcoes": [
          "a) xy − 3x y² − 6y + 9",
          "b) (x + 3)(x + 4) x² + 8x + 16",
          "c) 3x² − 6x + 3 2x − 2",
          "d) 11x² x² − 22x − 4x + 4"
        ],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Simplifique a fração algébrica e indique sua condição de existência, sendo x um número real. Dica: considere a fatoração de trinômio de segundo grau e analise a condição de existência em relação ao trinômio fatorado. x² − 5x + 6 x² − 7x + 12",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Tentando calcular a razão entre a área da face de um cubo e o volume dessa mesma figura, um estudante chegou à fração 4x² 8x³ . Ao simplificar corretamente essa fração algébrica, chega-se à fração",
        "tipo": "mc",
        "opcoes": [
          "a) 2x",
          "b) 1 4x",
          "c) x 2x",
          "d) x5 2",
          "e) x5"
        ],
        "refVisual": true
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
        "num": 7,
        "texto": "Efetue as operações com frações algébricas.",
        "tipo": "mc",
        "opcoes": [
          "a) 1 x + 3 + 1 x² − 9",
          "b) b a + a b− a² + b² 2ab",
          "c) b 3− b x− b 9x",
          "d) x x + y x − x − y"
        ],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Deseja-se adicionar o inverso do sucessor de um número x com o inverso do antecessor desse mesmo número x. Nesse caso, podemos traduzir o cálculo por meio da seguinte adição de frações algébricas: 1 + x + 1 x − 1 . O cálculo correto dessa adição indicará como resultado a fração\na. b. 2 x − 1\nc. 2 x² − 1\nd. 2x x² − 1 x\ne. 2x + 2 x² − 1",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 5,
        "texto": "Expressões envolvendo frações algébricas são resolvidas da forma convencional, como se faz com expressões apenas numéricas. Lembre-se de que há uma sequência correta de resolução das operações. Pensando nisso, resolva as expressões.\na. 5 x + 6y x x1 − x2·\nb. x x2 − − ÷ x2 4 − x+2",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Resolva as expressões.\na. x+5 x2 +2x+1 bx + 5b ÷ 3x + 3\nb. y2 + 3y ÷ 3y + 9 y2 64 − − y8",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Resolvendo um cálculo algébrico, um estudante chegou à seguinte multiplicação: 7x3 x4− Para terminar seu cálculo, ele precisa determinar o produto nessa operação, que deverá ser",
        "tipo": "mc",
        "opcoes": [
          "a) 14x2 x2 1− 6 14x4 · 2x x 4.",
          "b) x2 8 − 14x4",
          "c) x2 16 −",
          "d) 14x4 (x+ 4)2 14x4",
          "e) (x 4)2 −"
        ],
        "refVisual": true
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
        "num": 10,
        "texto": "Considere um quadrilátero que possui dois ângulos congruentes de medida 63° 55’ e um terceiro ângulo de 112° 40’. Com base nessas informações, quanto deverá medir o quarto ângulo dessa figura?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Um quadrilátero tem dois pares de lados congruentes. Sabe-se que dois lados medem 100 cm cada um, e que o perímetro dessa figura é de 516 cm. Portanto, qual deve ser a medida de cada um dos outros dois lados?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 12,
        "texto": "A imagem ao lado representa uma arte baseada no abstracionismo geométrico, com relações também no movimento denominado Cubismo. Em uma folha em branco, crie uma figura inspirada nesse modelo. Observe, contudo, que as formas predominantes serão quadriláteros, como ocorre no exemplo. MOORSKY/ISTOCK",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 9,
        "texto": "Cada figura a seguir é um paralelogramo. Determine os valores numéricos de x e y. Depois, calcule o perímetro de cada figura, admitindo que as medidas sejam dadas em metros.\na. 5x + 10 3y 5y – 30 6x – 4\nb. 9y – 3 7x 9x – 10 8y + 4",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "Determine as medidas dos ângulos indicados pelas letras x e y em cada paralelogramo a seguir.\na. 67° 5y + 13° x + 10° 6y – 7°\nb. 30° 6x 4x + 50° 4y + 2°",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Certo cartão que será confeccionado em uma gráfica deverá ter a forma de um paralelogramo. Além disso, as medidas têm como referência certo valor numérico x, de tal forma que sejam dadas pelas expressões mostradas na figura. 2x 3x – 15 Cada valor numérico dessas expressões indica uma medida em centímetros. Então, nessas condições, sendo o perímetro de 210 cm, o valor numérico de x deverá ser\na. 18\nd. 48\nb. 24\ne. 57\nc. 45",
        "tipo": "text",
        "opcoes": [],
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
        "num": 14,
        "texto": "Avaliação Nacional Um arquiteto está fazendo um projeto de uma área que deverá ser loteada. Nele, ele pretende inserir uma praça no formato de um quadrilátero ABCD, onde deverá existir um caminho retilíneo, que liga as esquinas A e C (diagonal AC), e outro caminho retilíneo, que liga as esquinas B e D (diagonal BD). Esses dois caminhos terão o mesmo comprimento caso, necessariamente,",
        "tipo": "mc",
        "opcoes": [
          "a) o quadrilátero ABCD seja um retângulo, não um quadrado.",
          "b) o quadrilátero ABCD seja um paralelogramo qualquer.",
          "c) o quadrilátero ABCD seja um losango, não um quadrado.",
          "d) o quadrilátero ABCD tenha a forma apenas de um quadrado.",
          "e) o quadrilátero ABCD seja um retângulo."
        ],
        "refVisual": false
      },
      {
        "num": 15,
        "texto": "Um dos ângulos internos agudos de um losango tem sua medida indicada pela expressão 5x + 18°. Outro ângulo interno, obtuso, desse mesmo losango, tem sua medida indicada pela expressão 6x + 19°. Quanto mede cada ângulo interno desse losango?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 16,
        "texto": "OBM O número de quadrados que podem ser construídos com vértices nos pontos da figura a seguir é",
        "tipo": "mc",
        "opcoes": [
          "a) 18",
          "b) 14",
          "c) 9",
          "d) 20",
          "e) 10"
        ],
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
        "num": 8,
        "texto": "Usando uma régua, um par de esquadros e um transferidor construa um trapézio isósceles que tenha uma base de 4 cm e os ângulos formados nessa base medindo 45° cada um. Compare sua construção com a dos colegas e verifique o que se pode afirmar sobre a medida da outra base.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Avaliação Nacional Um projeto de arquitetura deverá ser desenvolvido tendo como base um terreno na forma de trapézio com dois ângulos internos medindo 36° cada um, conforme mostra a figura. x x 36° 36° Nessas condições, cada um dos ângulos de medida x deverá medir",
        "tipo": "mc",
        "opcoes": [
          "a) 108°",
          "b) 144°",
          "c) 149°",
          "d) 156°",
          "e) 288°"
        ],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "Use uma régua e um par de esquadros e construa um trapézio retângulo em que a medida do lado perpendicular às bases seja 4 cm e as medidas de suas bases sejam 5 cm e 9 cm.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 11,
        "texto": "Use uma régua, um transferidor e um par de esquadros e construa um trapézio retângulo ABCD, em ˆ ˆ que D CB = 45°, A DC =90°, DC = 3 cm e DA = 2 cm.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 12,
        "texto": "Com poucas linhas e aplicação de cores, é possível criar desenhos curiosos. Um exemplo simples pode ser visto na figura seguinte. Repare que, partindo de linhas horizontais e traçando outras linhas em movimento de zigue-zague, obtemos uma série de trapézios. Inspirado nesse tipo de construção, produza, em folha separada, um desenho formado por um conjunto de trapézios. Use cores de tal forma que dê uma sensação de movimento ou tridimensionalidade ao desenho plano, como ocorre na ilustração anterior.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 5,
        "texto": "Determine a condição de existência para a seguinte equação fracionária, sendo a incógnita um número racional. y = y2 – 25 y – 5",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Resolva cada equação fracionária dada, lembrando-se de verificar a condição de existência. + 1 = 3x\nb. 2 – 2 = 1 3x – 1 3x 2x\na. 5 2x\nd. –\nc. 1 + = – + = x x 2x 5x",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional Fábio desenvolvia um estudo na área de Matemática e queria verificar se existe um número inteiro cujo inverso de seu sucessor seja igual ao dobro do inverso desse número. Para isso, sendo x o número procurado, ele escreveu a seguinte equação fracionária: = 2 · 1 x . . x + 1 Resolvendo–a corretamente, ele deverá concluir que o número inteiro procurado",
        "tipo": "mc",
        "opcoes": [
          "a) não existe, sendo x = 1",
          "b) não existe, sendo x = 2",
          "c) existe, sendo x = –1.",
          "d) existe, sendo x = –2.",
          "e) existe, sendo x = 2."
        ],
        "refVisual": true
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
        "num": 5,
        "texto": "Observe a seguinte equação fracionária, com x 0: x + 1 = + 1 x x Sobre essa equação, faça o que se pede.\na. Mostre que, sendo x um número inteiro diferente de zero, qualquer número inteiro desse conjunto não nulo pode ser raiz dessa equação.\nb. Qual é a razão para que x 0?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "x – 1 Carolina quer saber se existe certo número inteiro x que satisfaça a seguinte igualdade: x = . x – 1 x + 1 Observe que a razão entre um número x e seu antecessor deve ser igual à razão entre o antecessor e o sucessor desse mesmo número x. Esse número existe? Caso exista, qual é?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 7,
        "texto": "Obmep Na expressão a b + c d = , as letras a, b, c e d representam números inteiros de 1 a 9. Qual é o valor de a + b + c + d?",
        "tipo": "mc",
        "opcoes": [
          "a) 14",
          "b) 16",
          "c) 19",
          "d) 21",
          "e) 23"
        ],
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
        "num": 5,
        "texto": "Cada par ordenado indicado nas alternativas seguintes é solução da equação – 3x + 2y = 10. Sabendo dessa informação, calcule o valor numérico da incógnita em cada par.",
        "tipo": "mc",
        "opcoes": [
          "a) (a, 2)",
          "b) (–8, b)",
          "c) (c, –4)",
          "d) (–2, d)"
        ],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Avaliação Nacional Ao copiar da lousa a resolução de um exercício, Rebeca anotou que um dos pares ordenados como solução da equação –5x – 2y = –18 é dado por (m, –3). A letra m foi anotada posteriormente, quando percebeu que não havia copiado esse valor. Entretanto, com base nas informações dadas, ela poderá concluir, de forma correta, que o valor de m será\na. 3\nb. 12\nc. 24\ne. –\nd. 33",
        "tipo": "text",
        "opcoes": [],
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
        "num": 6,
        "texto": "Resolva os dois sistemas seguintes aplicando o método da adição.\na. x – 2y = 4 3x – 5y = 6\nb. 2x + 3y = –2 3x + 2y = 2",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Avaliação Nacional Bianca participou de uma avaliação com 30 testes. A cada teste que acertava, ela ganhava 3 pontos, mas, a cada teste com resposta incorreta, ela perdia 2 pontos. No total, após a correção, ela ficou com 30 pontos. Chamando de x e de y a quantidade de testes com respostas corretas e incorretas, respectivamente, podemos escrever o seguinte sistema de equações: x + y = 30 3x – 2y = 30 Após resolver de forma correta esse sistema, será certo concluir que a diferença entre a quantidade de testes corretos e a quantidade de testes incorretos será, nessa ordem\na. 2\nb. 6\nd. 12\ne. 18\nc. 8",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 7,
        "texto": "Avaliação Nacional O par ordenado que representa a solução do seguinte sistema 3x + 4y = 1 5x – 3y = 21 é",
        "tipo": "mc",
        "opcoes": [
          "a) (3, 2)",
          "b) (3, –2)",
          "c) (–2, 3)",
          "d) (–3, 4)",
          "e) (2, –1)"
        ],
        "refVisual": true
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
        "num": 5,
        "texto": "Sem resolver o sistema verifique se o par 13 ; 2 é sua solução. 3x – 7y = 2 –x + 3y = 1",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Faça uso do método da substituição e resolva cada sistema dado.\na. 3x – y = –1 11x – 3y = 1\nb. –4x – 5y = 2 x + 2y = 1",
        "tipo": "text",
        "opcoes": [],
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
        "num": 7,
        "texto": "O perímetro de um retângulo com comprimento de medida x e largura de medida y é 28 metros. Sabe-se que o triplo do comprimento corresponde à medida da largura, acrescida de 10 metros. Determine a área dessa figura.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 8,
        "texto": "Pedro e Paula têm idades cuja diferença é de 5 anos, sendo Pedro mais velho. Sabe-se que, daqui exatos 6 anos, a soma de suas idades será de 41 anos. Então, qual deve ser a idade de cada um deles?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "Avaliação Nacional Em determinada papelaria, Jorge comprou duas canetas e três borrachas por um preço total de 6 reais. Sua amiga Bruna foi à mesma papelaria e comprou 4 canetas e uma borracha pagando, no total, 8 reais. Sabendo que os preços individuais de cada item foram os mesmos nas duas compras, a diferença de preço entre uma caneta e uma borracha será de",
        "tipo": "mc",
        "opcoes": [
          "a) R$ 2,00",
          "b) R$ 1,00",
          "c) R$ 0,80",
          "d) R$ 1,50",
          "e) R$ 2,20"
        ],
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
        "num": 6,
        "texto": "Em relação à equação y – x =1, complete o quadro com os valores e coordenadas que faltam, representando apenas os pontos do quadro no plano cartesiano. y x y –3 (x; y) –1 –3 2–1 0 1 3–2 –1 –2 –3",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 7,
        "texto": "Construa, com auxílio de régua, um hexágono ABCDEFA considerando as coordenadas dadas para cada um dos vértices. y A (0; 3) B (2; 2) C (3; –1) D (–1; –2) E (–3; 0) F (–2; 2) –3 2–1 0 1 3–2 x –1 –2 –3",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Uma mosca está em um plano cartesiano. Ela passa pelos seguintes pontos: (1, 1), (2, 2), (3, –4), (–3, –4) e (–3, 5). Dos pontos destacados anteriormente, situado(s) no terceiro quadrante temos",
        "tipo": "mc",
        "opcoes": [
          "a) 1 ponto.",
          "b) 2 pontos.",
          "c) 3 pontos.",
          "d) 4 pontos.",
          "e) 5 pontos. x"
        ],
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
        "num": 5,
        "texto": "Dado o sistema –2x + y = 2 –2x + y = –1 , responda ao que se pede em cada item. a. Represente, graficamente, as equações dadas no sistema. Para isso, complete as tabelas que representam as coordenadas de alguns pontos da reta. y Reta r: –2x + y = 2 x y –1 (x; y) Reta r: –2x + y = –1 x y 0 (x; y) –2 –1 1 2 3 –1 –2 b. Resolva, algebricamente, o sistema. c. Classifique o sistema em indeterminado ou impossível. d. Considerando apenas a representação gráfica no item a, como seria possível chegar à conclusão no item c? 6 Sobre o sistema 2x + 3y = –4 3x– 2y = –6 , caso seja feita a representação geométrica, deve-se concluir que",
        "tipo": "mc",
        "opcoes": [
          "a) as retas serão paralelas.",
          "b) as retas serão coincidentes.",
          "c) as retas serão concorrentes no ponto (–2; 0).",
          "d) as retas serão concorrentes no ponto (2; 0).",
          "e) as retas serão concorrentes no ponto (0; –2). x"
        ],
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
        "num": 1,
        "texto": "x – y + 1 = 2",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Simplifique o sistema e faça uso do método da substituição para resolvê-lo. y 4 + y = 0 x",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Resolva, no conjunto dos reais, cada sistema de equações fracionárias.\na. y – x = 1 = – + x y x\nb. + = x y xy = 2 x + y",
        "tipo": "text",
        "opcoes": [],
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
        "num": 8,
        "texto": "Na figura, temos a vista superior de uma mesa em forma de octógono regular, com um tampo circular giratório no centro. Com isso, as panelas e travessas colocadas sobre o tampo giratório podem ser deslocadas apenas girando esse tampo. Observe que há uma panela em frente à pessoa identificada com a letra A. Qual deve ser a menor medida de ângulo que se deve girar esse tampo para que a panela fique posicionada em frente à pessoa identificada com a letra B? A",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Avaliação Nacional Um artista está desenvolvendo um logotipo para uma empresa. O início de seu desenho é composto por duas letras L unidas por um ponto P, como mostra a figura. Nesse caso, considerando o ponto P e a figura como um todo, é correto afirmar que temos a presença de uma simetria de",
        "tipo": "mc",
        "opcoes": [
          "a) reflexão em relação ao ponto P.",
          "b) translação em relação ao ponto P.",
          "c) rotação de 90° em relação ao ponto P.",
          "d) rotação de 180° em relação ao ponto P.",
          "e) rotação de 360° em relação ao ponto P."
        ],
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
        "num": 5,
        "texto": "Os triângulos mostrados são congruentes. Com base nessa informação e nas informações das figuras, determine as medidas x, y e z. z 45o 3y 72o 2x + 2o 45o 6 cm",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Conhecendo as medidas de dois ângulos correspondentes em dois triângulos, qual é o terceiro elemento que podemos conhecer para garantir que os triângulos sejam ou não congruentes? Dica: há duas opções, indique-as.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Em cada item, apenas dois triângulos são congruentes. Identifique-os e escreva qual é o caso de congruência.\na. A H D 7,5 cm 3,4 cm 3,4 cm 50o 50o I C G 7,5 cm B 7,5 cm 3,4 cm 50o F E\nb. E F A 25o I 85o 7,5 cm 25o 85o 7,5 cm 25o B 7,5 cm 85o D C G",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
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
        "num": 7,
        "texto": "Em relação ao triângulo isósceles dado, faça o que se pede. 2x + 2 7y + 6o 5x – 13 8y – 2o\na. As medidas dos lados são dadas em uma mesma unidade. Determine o valor numérico de x.\nb. Calcule a medida de cada ângulo interno desse triângulo.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "O triângulo a seguir é isósceles, com medidas dos lados dados em certa unidade. Determine o valor numérico de x e a medida de y. 2y 3x + 8 110o 5x – 14",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Avaliação Nacional Resolvendo uma situação-problema sobre medidas de ângulo em um triângulo, um arquiteto precisava traçar uma semirreta que divide um dos ângulos internos em dois de mesma medida. Essa semirreta que ele deve traçar é chamada de",
        "tipo": "mc",
        "opcoes": [
          "a) altura.",
          "b) bissetriz.",
          "c) mediana.",
          "d) incentro.",
          "e) mediatriz."
        ],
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
        "num": 7,
        "texto": "No texto teórico, comentamos o fato de que o baricentro é, também, o centro de gravidade do triângulo, inclusive com descrição sobre o significado prático desse centro. Usando régua e compasso, siga os passos seguintes. Encarte livro didático I. Determine o baricentro em cada um dos triângulos dados no encarte. Atenção! Faça os traços da forma mais exata possível, com capricho, e antes de recortar as figuras. Qualquer erro, por menor que seja, pode alterar o centro de gravidade. II. Após recortar os triângulos, também com bastante capricho, seguindo exatamente a linha que define cada lado, faça um pequeno furo no baricentro definido anteriormente. Esse furo pode ser feito com a ponta seca do compasso ou com uma agulha fina de costura. III. Passe uma linha fina, de costura, por esse furo, fazendo um nó na ponta, para que não escape. Não prenda a linha com fita adesiva, pois a fita pode alterar a distribuição da massa no recorte de papel. IV. Finalmente, segure a linha, deixando o recorte triangular de papel suspenso por essa linha. Verifique se cada um dos recortes ficará suspenso de forma equilibrada, isto é, paralelamente ao chão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Construa um triângulo cujos lados sejam dados pelos segmentos de medidas a, b e\nc. Depois, determine o centro de gravidade desse triângulo.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Um arquiteto está projetando uma praça em forma triangular. Haverá uma calçada em forma circular inscrita na forma triangular da praça. No início de seu projeto, ele pretende definir o incentro do triângulo, que poderá ser obtido traçando\na. as medianas do triângulo.\nb. apenas uma mediana do triângulo.\nc. as bissetrizes internas do triângulo.\ne. apenas uma bissetriz interna e uma mediana do triângulo.",
        "tipo": "text",
        "opcoes": [],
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
        "num": 6,
        "texto": "Fátima é artista plástica e está fazendo um trabalho com círculos e circunferências. Para isso, ela pegou um pequeno prato, apoiou-o sobre uma cartolina e traçou uma circunferência. No entanto, para o que pretende fazer, é necessário que ela conheça o centro dessa circunferência. Com o conhecimento que você possui sobre circuncentro, explique como Fátima pode fazer para identificar o centro da circunferência que ela traçou.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Faça a experiência relatada no exercício anterior. Escolha um objeto circular, como um prato, utilize- -o como molde para traçar uma circunferência em um papel e, depois, localize o centro dessa circunferência. Por fim, faça uso de um compasso para verificar se o ponto localizado por você é, de fato, o centro da circunferência.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Determine o ponto notável pedido em cada item.\na. Ortocentro H\nb. Circuncentro I A A B B C C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "Avaliação Nacional Na figura, os pontos A, B e C representam três cidades. Pretende-se instalar uma antena de rádio que seja equidistante das três cidades, ou seja, que será instalada no ponto O, centro da circunferência circunscrita ao triângulo ABC. Nessa figura, o ponto O é o circuncentro do triângulo e pode ser obtido traçando-se",
        "tipo": "mc",
        "opcoes": [
          "a) as alturas do triângulo.",
          "b) as medianas do triângulo.",
          "c) as mediatrizes do triângulo.",
          "d) as bissetrizes internas do triângulo.",
          "e) uma altura e uma mediatriz do triângulo. A O C B"
        ],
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
        "num": 5,
        "texto": "Trace uma reta r e marque um ponto Q fora da reta. Depois, usando régua e compasso, trace uma reta s perpendicular à reta r passando pelo ponto Q.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Trace uma reta r e marque um ponto R fora da reta. Depois, usando régua e compasso, trace uma reta s paralela à reta r passando pelo ponto R.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 6,
        "texto": "Obmep ângulo DFC? Na figura, ABCD é um quadrado, a medida do ângulo ABE é 20° e EC = BC. Qual é a medida do A D E F 20o B C",
        "tipo": "mc",
        "opcoes": [
          "a) 80°",
          "b) 85°",
          "c) 90°",
          "d) 95°",
          "e) 100°"
        ],
        "refVisual": true
      },
      {
        "num": 7,
        "texto": "Em um bairro, um poste estava caindo. Para resolver o problema, a prefeitura da cidade esticou dois cabos de aço, colocando o poste perpendicular ao chão novamente. Os triângulos ABC e DEF estão no mesmo plano, os segmentos BC e DF medem 50 cm e o cabo FE mede 130 cm. O ângulo ABC é congruente ao ângulo DFE, de medida 67°. A 23o F 130 cm 50 cm 67o 67o 23o B C 50 cm D E Assim, a medida do cabo AB na figura vale",
        "tipo": "mc",
        "opcoes": [
          "a) 110 cm",
          "b) 120 cm",
          "c) 130 cm",
          "d) 140 cm",
          "e) 150 cm"
        ],
        "refVisual": true
      },
      {
        "num": 8,
        "texto": "Avaliação Nacional Certa ilha tem o formato de um triângulo. Cada um dos três lados dessa ilha é formado por uma praia. Um casal decide construir uma casa nessa ilha de modo que ela fique à mesma distância de cada uma dessas três praias. Para atender ao desejo do casal, a casa deve ser construída exatamente no",
        "tipo": "mc",
        "opcoes": [
          "a) vértice do triângulo.",
          "b) baricentro do triângulo.",
          "c) circuncentro do triângulo.",
          "d) incentro do triângulo.",
          "e) ortocentro do triângulo."
        ],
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
    "pendentePdf": true,
    "questoes": [
      {
        "num": 1,
        "texto": "Resolva no caderno os Exercícios Propostos de Livro 7 • Grupo 9 • Módulo 133 (Iniciação à Estatística) presentes no livro didático físico e registre aqui suas respostas finais organizadas pelo número de cada questão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 2,
        "texto": "Em qual questão desta lista você sentiu mais dúvida ou gostaria de revisão na correção coletiva em sala?",
        "tipo": "text",
        "opcoes": [],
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
    "pendentePdf": true,
    "questoes": [
      {
        "num": 1,
        "texto": "Resolva no caderno os Exercícios Propostos de Livro 7 • Grupo 9 • Módulos 134 a 136 (Tabelas, gráficos e porcentagens) presentes no livro didático físico e registre aqui suas respostas finais organizadas pelo número de cada questão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 2,
        "texto": "Em qual questão desta lista você sentiu mais dúvida ou gostaria de revisão na correção coletiva em sala?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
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
    "pendentePdf": true,
    "questoes": [
      {
        "num": 1,
        "texto": "Resolva no caderno os Exercícios Propostos de Livro 7 • Grupo 9 • Módulos 137 a 139 (Tipos de média) presentes no livro didático físico e registre aqui suas respostas finais organizadas pelo número de cada questão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 2,
        "texto": "Em qual questão desta lista você sentiu mais dúvida ou gostaria de revisão na correção coletiva em sala?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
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
    "pendentePdf": true,
    "questoes": [
      {
        "num": 1,
        "texto": "Resolva no caderno os Exercícios Propostos de Livro 7 • Grupo 9 • Módulos 140 e 141 (Calculando média em uma tabela de frequência) presentes no livro didático físico e registre aqui suas respostas finais organizadas pelo número de cada questão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 2,
        "texto": "Em qual questão desta lista você sentiu mais dúvida ou gostaria de revisão na correção coletiva em sala?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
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
    "pendentePdf": true,
    "questoes": [
      {
        "num": 1,
        "texto": "Resolva no caderno os Exercícios Propostos de Livro 7 • Grupo 9 • Módulo 142 (Moda e mediana) presentes no livro didático físico e registre aqui suas respostas finais organizadas pelo número de cada questão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 2,
        "texto": "Em qual questão desta lista você sentiu mais dúvida ou gostaria de revisão na correção coletiva em sala?",
        "tipo": "text",
        "opcoes": [],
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
    "pendentePdf": true,
    "questoes": [
      {
        "num": 1,
        "texto": "Resolva no caderno os Exercícios Propostos de Livro 7 • Grupo 9 • Módulos 143 e 144 (Problemas de Estatística) presentes no livro didático físico e registre aqui suas respostas finais organizadas pelo número de cada questão.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 2,
        "texto": "Em qual questão desta lista você sentiu mais dúvida ou gostaria de revisão na correção coletiva em sala?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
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
        "num": 11,
        "texto": "Considerando o conjunto dos números reais, resolva cada uma das inequações do 1o grau.",
        "tipo": "mc",
        "opcoes": [
          "a) ( )32x–1>27",
          "b) ( ) 3x –2 x–1<40+2x",
          "c) ( ) 1–2x+3 +x≤ 9 43x–2–10x ≥ 2+3 x+1",
          "d) ( ) ( )"
        ],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "Avaliação Nacional A inequação ( ) ( ) 2x–1 ≥ 3 x+1 foi escrita por um estudante quando procurava números em que o dobro de seu antecessor era maior ou igual ao triplo de seu sucessor. Agora, caso ele resolva essa inequação de forma correta, considerando os números reais, o conjunto solução S será dado por",
        "tipo": "mc",
        "opcoes": [
          "a) ∈ S={x |x≤– 5}",
          "b) ∈ S={x |x≥– 5}",
          "c) ∈ S={x |x≤– 2}",
          "d) S={x |x≥ 1} ∈",
          "e) S={x |x≤ 5} ∈"
        ],
        "refVisual": false
      },
      {
        "num": 13,
        "texto": "Resolva as inequações considerando U=.\na. 5–x >3–x\nb. 6–7x 5x –2 > x+1\nc. ( ) –x + ≤ –x–2\ne. ( ) 3x –2 2x +1 ≤ x–4\nd. ( ) ( )⋅ ––1–x+2x <4–21–3x+2x\nf. 2x – 1–x ≥ 1+ 4x",
        "tipo": "text",
        "opcoes": [],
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
        "num": 9,
        "texto": "80 Em uma escola, o critério de avaliação para a aprovação ou a reprovação dos alunos é feito por meio do cálculo da média ponderada das notas dos quatro bimestres. Caso o aluno obtenha média igual ou maior que 5, ele será aprovado. Se ele obtiver média menor que 5, será reprovado. As notas de Matemática de Felipe nos três primeiros bimestres, com seus respectivos pesos, são apresentadas na tabela. BIMESTRE 1o 2o 3o 4o PESO 1 2 3 4 NOTAS 7 6 5 ? Felipe quer saber qual a menor nota que ele deve obter no último bimestre para ser aprovado. Sua nota deverá ser, no mínimo,",
        "tipo": "mc",
        "opcoes": [
          "a) 4",
          "b) 4,5",
          "c) 5",
          "d) 5,5",
          "e) 6"
        ],
        "refVisual": true
      },
      {
        "num": 10,
        "texto": "O quádruplo do antecessor de um número natural x deve ser maior ou igual ao triplo do sucessor desse mesmo número x. Sobre essa situação, faça o que se pede.\na. Escreva uma inequação que traduza essa situação.\nb. Resolva a inequação obtida no item anterior, determinando seu conjunto solução.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 11,
        "texto": "Em uma prova de gincana, com base em Conhecimentos Gerais, foi proposta a resolução da seguinte inequação: 3x –5x–1>–3 2x +8 –14 ( ) ( ) Qual deve ser seu conjunto solução?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 12,
        "texto": "Avaliação Nacional Ao começar uma aula, um professor disse aos alunos: “Para o assunto que começaremos neste momento, preciso de certo número natural x, tal que a diferença entre o dobro desse número e cinco seja maior que nove.” É correto concluir que o número de que esse professor precisa é dado no conjunto",
        "tipo": "mc",
        "opcoes": [
          "a) S= x |x>7{ }∈",
          "b) S= x |x<7{ }∈",
          "c) S= x |x>8{ }∈",
          "d) S= x |x>9{ }∈",
          "e) S= x |x>12{ }∈"
        ],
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
        "num": 7,
        "texto": "Considerando o conjunto dos números reais ao lado, determine o conjunto solução da inequação. 7+2x ≤ x +3≤ 4x+33",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Considerando o conjunto dos números reais, determine o conjunto solução da inequação.      8+ x x–1 >x x+1 ≤",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 9,
        "texto": "Avaliação Nacional Quando Edson nasceu, seu irmão João ficou muito enciumado. Anos depois, a história repetiu-se com Edson, pois ele sentiu o mesmo quando nasceu a “maninha” Marisa. Hoje, os três irmãos são muito amigos e companheiros. Marisa está com 12 anos e João, com 18 anos. Qual das alternativas pode expressar a idade atual I de Edson por meio de desigualdades?",
        "tipo": "mc",
        "opcoes": [
          "a) I < 12",
          "b) I > 18",
          "c) 12 < I < 18",
          "d) 0 < I < 12",
          "e) 0 < I < 8"
        ],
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
        "num": 5,
        "texto": "Considerando U= , leia e traduza as informações seguintes, que devem apresentar um conjunto solução comum: • a soma de 5x com 8 é maior ou igual ao triplo de x • o dobro do sucessor de um número x é maior que a soma de 5 com o triplo de x",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Avaliação Nacional Um professor de Matemática lançou o seguinte desafio aos alunos: “Preciso de um número inteiro que tenha as duas características seguintes: • o sucessor desse número é menor ou igual a 4; • o seu antecessor é menor que seu dobro.” Raquel, sempre atenta às aulas, rapidamente escreveu o seguinte sistema de inequações, em que x é o número procurado:      x +1≤ 4 x–1<2x Resolvendo corretamente esse sistema de inequações, deve-se concluir que o número procurado pelo professor pertence ao conjunto S dado por",
        "tipo": "mc",
        "opcoes": [
          "a) S = {–1, 0, 1, 2, 3}",
          "b) S = {–1, 0, 1, 2}",
          "c) S = {..., 1, 2, 3}",
          "d) S = {0, 1, 2, 3}",
          "e) S = {2, 3}"
        ],
        "refVisual": true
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
        "num": 5,
        "texto": "Um atleta que está treinando corrida em uma quadra quer se deslocar de um vértice do retângulo o qual delimita a quadra até o vértice oposto. Como é chamado o segmento de reta que indica a menor distância a qual ele poderá percorrer entre esses dois vértices?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Em uma circunferência de raio medindo 10 cm, qual é a maior distância medida em centímetros por um número inteiro em que um ponto pode ser assinalado, na região interna, em relação ao centro dessa circunferência?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Considere que um navio saia de um porto e navegue até uma ilha distante dele 500 km. Essa trajetória percorrida pelo navio em alto-mar poderá ser feita em linha reta? Explique sua resposta.",
        "tipo": "text",
        "opcoes": [],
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
        "num": 7,
        "texto": "A figura mostra um esboço da vista superior de uma praça circular. Há uma calçada no contorno, passando pelos pontos A, B, C e D. Além disso, há uma calçada no diâmetro AC. Uma pessoa sai do ponto A em direção ao ponto C, passando por B. Depois, cruza a praça novamente até o ponto A e volta ao ponto C, mas passando por D. Se OC = 50 m, quantos metros essa pessoa terá andado? Considere π =3,14.",
        "tipo": "mc",
        "opcoes": [
          "a) 207 m",
          "b) 257 m",
          "c) 314 m",
          "d) 414 m",
          "e) 514 m A O C D"
        ],
        "refVisual": true
      },
      {
        "num": 8,
        "texto": "O raio do pneu de certo modelo de bicicleta mede 30 cm. Sendo π =3,14, calcule que distância a bicicleta percorrerá após um giro completo desse pneu.",
        "tipo": "text",
        "opcoes": [],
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
        "num": 4,
        "texto": "Em um parque de diversões, uma grande estrutura cilíndrica será usada para construir um túnel para um pequeno trem que se movimenta sobre trilhos. Parte dela será enterrada no chão, e a figura mostra a vista frontal desse túnel, sendo a região colorida de marrom a parte enterrada, e o segmento AB, a base onde o trilho será instalado. Sobre a figura mostrada, responda ao que se pede.\na. Que nome se dá ao segmento AB traçado na circunferência?\nb. Que nome se dá à região colorida de marrom?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 5,
        "texto": "Felipe quis desenhar uma zona circular e fez a figura mostrada ao lado. Ele conseguiu o que queria? Explique sua resposta. A 5 m 60o C 5 m A O B B",
        "tipo": "text",
        "opcoes": [],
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
        "num": 6,
        "texto": "Considere uma circunferência com raio medindo 8 cm. Escreva um exemplo de distância, em centímetros, que uma reta r pode ter, ao centro da circunferência, para que sua posição em relação à circunferência seja\na. tangente;\nb. externa;\nc. secante.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 7,
        "texto": "Considere uma reta e uma circunferência contidas em um plano e indique, justificando, qual é a quantidade máxima de pontos que a reta e a circunferência podem ter em comum.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Se o diâmetro de uma circunferência mede 17 cm, a que distância do centro passará uma reta tangente a essa circunferência?",
        "tipo": "text",
        "opcoes": [],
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
        "num": 5,
        "texto": "Usando régua e compasso, determine, fazendo um esboço, quantas tangentes comuns diferentes podem ser traçadas em duas circunferências que sejam:\na. secantes;\nc. tangentes exteriores;\nb. exteriores;\nd. tangentes interiores.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Obmep Maria desenhou duas circunferências e duas retas, determinando 11 pontos de intersecção, como mostra a figura. Se ela desenhar mais três retas distintas entre si e as demais, qual será, no total, o maior número possível de pontos de intersecção?",
        "tipo": "mc",
        "opcoes": [
          "a) 17",
          "b) 24",
          "c) 32",
          "d) 40",
          "e) 54"
        ],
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
        "num": 5,
        "texto": "O perímetro do triângulo ABC é de 129,4 cm. Os pontos T, U e V são pontos de tangência da circunferência com o triângulo. De acordo com as informações dadas, faça o que se pede.\na. Calcule a medida x.\nb. Calcule a medida y. A A y x V O B C 8 cm P 20 cm T B O U 44,7 cm C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "Nas figuras a seguir, temos, em cada item, uma circunferência inscrita em um triângulo. Determine o valor de x, sabendo que A, B e C são pontos de tangência.\na. b. R x Q C R C 12 cm 9 cm B B 10 cm T O A A x 6 cm P P",
        "tipo": "text",
        "opcoes": [],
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
        "num": 5,
        "texto": "Certo trapézio retângulo apresenta os lados paralelos medindo (6x) cm e (3x) cm. Os lados não paralelos medem (2x + 3) cm e (5x) cm. Indique qual é o número decimal correspondente ao valor de x nessa situação.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 6,
        "texto": "A figura mostra um esquema da vista superior de um objeto cilíndrico que está guardado dentro de uma caixa com forma de prisma. A base do prisma é um trapézio isósceles com bases medindo 198 mm e 116 mm. Nessas condições, qual deve ser a medida de cada um dos lados não paralelos do trapézio?",
        "tipo": "mc",
        "opcoes": [
          "a) 107 mm",
          "b) 152 mm",
          "c) 154 mm",
          "d) 157 mm",
          "e) 159 mm 198 mm O 116 mm"
        ],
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
        "num": 5,
        "texto": "A figura mostra circunferências concêntricas, com BÂC medindo 54o. Qual deve ser a medida, em graus, dos arcos ⌢ BDCeIJ? I D A F",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Determine o valor de x na figura ao lado, sendo O o centro da circunferência. 300o O 6x B C B J C",
        "tipo": "text",
        "opcoes": [],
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
        "num": 7,
        "texto": "Determine a medida, em graus, de cada ângulo em destaque nas figuras seguintes.\na. b. B B 4x + 20o 6x O O A A 3x – 15o 4x – 9o C C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "Determine a medida do ângulo de segmento α, considerando as informações da figura. O 50o A α B",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 9,
        "texto": "Em certa circunferência, a medida de um ângulo central é dada por 5x – 15o. Em contrapartida, a medida de um ângulo inscrito correspondente é de 3x – 25o. Qual é a soma das medidas desses dois ângulos?",
        "tipo": "mc",
        "opcoes": [
          "a) 20o",
          "b) 80o",
          "c) 120o",
          "d) 160o",
          "e) 240o"
        ],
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
        "num": 4,
        "texto": "Determine a medida do diâmetro da circunferência a seguir, sabendo que AB = 40 mm, BC = 30 mm e que A e C são extremidades de um diâmetro. B A O C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 5,
        "texto": "Calcule a medida, em graus, do arco AFD, sabendo que medCGB = 128° ( ) e tendo como referência a medida do ângulo dada na figura. C G",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 6,
        "texto": "Calcule a medida, em graus, do arco DEC, sabendo que medAFB = 141° ( ) e tendo como referência a medida do ângulo dada na figura. D E 41o P",
        "tipo": "text",
        "opcoes": [],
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
        "num": 4,
        "texto": "Determine a medida de α no quadrilátero ABCD inscrito. B A α α D C",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 5,
        "texto": "Considere um quadrilátero inscritível ABCD. Determine a medida de α em cada item a seguir que mostra dois ângulos opostos. A= +15eC=4–5o o α α\na. b. α α A=84 –eC=4–12o o",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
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
        "num": 10,
        "texto": "Raquel quer vestir uma blusa, uma saia e um par de sapatos. Das peças que tem disponível em seu guarda-roupa, ela está em dúvida sobre nove blusas, sete saias e, ainda, cinco pares de sapatos. Para auxiliá-la em sua escolha, em um próximo momento, ela decidiu vestir cada combinação de roupa, considerando as três peças de vestuário com as respectivas quantidades indicadas. Para cada combinação feita, ela fará um registro por meio de foto, montando um arquivo em seu smartphone com todas as combinações possíveis. Além disso, ela fez uma estimativa de tempo de 30 segundos para fazer cada troca de peça e registro fotográfico. Nessas condições, responda ao que se pede.\na. Quantas fotografias ela deverá tirar?\nb. Quantas horas, minutos e segundos serão necessários para concluir essa tarefa, sem interrupção?\nc. Se incluirmos dois modelos diferentes de cinto para escolher nas combinações calculadas no item a, quantas serão as combinações incluindo esse acessório? MILENKO BOKAN/ISTOCK",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 11,
        "texto": "Paulo e alguns amigos reuniram-se em casa para confraternizar. A música estava animada e resolveram dançar. Estavam presentes 12 homens e 15 mulheres. No entanto, todos estavam um pouco envergonhados, e um casal deveria começar a dança. De quantas maneiras diferentes um casal formado por um homem e uma mulher pode ser formado para iniciar a dança? BLANARU/ISTOCK",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "Leandro vai jogar uma moeda três vezes e anotará cada um dos resultados, sendo eles cara ou coroa. Respeitando a ordem de lançamento, quantos são os resultados possíveis para os três lançamentos?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 13,
        "texto": "Em uma aula de Arte, a professora sugeriu aos alunos que criassem uma bandeira com três listras verticais e um círculo no centro. Além disso, cada uma das listras deveria ter uma cor diferente das demais, o mesmo ocorrendo com o círculo central. Serão, portanto, quatro cores diferentes. Consultando os alunos, foram sugeridas nove cores para escolher. A figura mostra um dos modelos de bandeira. De acordo com essas informações, quantas bandeiras diferentes, no total, serão feitas de acordo com a combinação de cores?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 14,
        "texto": "Uma senha será formada por uma vogal seguida de um algarismo e, depois, mais uma vogal. Nesse caso, uma das senhas pode ser A5E. Quantas dessas senhas não terá repetição de letra?",
        "tipo": "mc",
        "opcoes": [
          "a) 13",
          "b) 14",
          "c) 225",
          "d) 200",
          "e) 250"
        ],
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
        "num": 14,
        "texto": "Escreva todos os anagramas das palavras indicadas em cada item.\na. BOI\nb. REI\nc. PAZ",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 15,
        "texto": "Um casal pretende ter três filhos. Considerando que, para cada nascimento, as probabilidades de que seja menino ou menina são iguais (50%), qual é a probabilidade de que os três filhos sejam meninos?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 16,
        "texto": "Um jogo de “par ou ímpar” foi criado por um estudante. Nele, cada um dos dois jogadores deve mostrar um ou dois dedos. De acordo com a soma das unidades (dedos) mostrada, verifica-se se o número é par ou ímpar, indicando o ganhador de acordo com o tipo de número escolhido previamente. Existe probabilidade maior de se chegar a uma soma par? Explique sua resposta.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": true
      },
      {
        "num": 17,
        "texto": "Um dado honesto em forma de icosaedro, numerado de 1 a 20, será lançado. Qual deve ser a probabilidade de que o número sorteado seja um divisor de 60 e, ao mesmo tempo, múltiplo de 3?",
        "tipo": "mc",
        "opcoes": [
          "a) 4%",
          "b) 5%",
          "c) 15%",
          "d) 20%",
          "e) 25% ALEXLMX/ISTOCK"
        ],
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
        "num": 7,
        "texto": "Um estudante pretende escrever os anagramas da palavra BOLA. Cada um será escrito em um pedaço de papel para, posteriormente, ser sorteado um anagrama que comece e termine com uma vogal. Com base nessa situação, determine\na. o número de elementos do espaço amostral;\nb. o número de elementos do evento indicado;\nc. a probabilidade de ocorrer o evento indicado.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 8,
        "texto": "No lançamento de um dado em forma de octaedro, com faces numeradas de 1 a 8, temos que, para determinado evento, n(E) = 2. Assim, é possível que esse evento seja relativo à escolha de",
        "tipo": "mc",
        "opcoes": [
          "a) múltiplos de 1.",
          "b) divisores de 12.",
          "c) números primos.",
          "d) números pares maiores que 2.",
          "e) números do dado maiores que 6. BRAZZO/ISTOCK"
        ],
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
        "num": 10,
        "texto": "Tiago tem uma caixa com 36 canetas de cores diferentes. No entanto, três já não têm mais tinta, sendo uma vermelha, outra azul e a terceira marrom. Se ele pegar uma caneta dessa caixa, sem olhar, indique qual deve ser a probabilidade de retirar\na. uma caneta sem tinta;\nb. uma caneta vermelha sem tinta.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 11,
        "texto": "Uma senha é formada com uma sequência de algarismos (A) e letras (L), na forma ALAL, como 9M3T, podendo-se repetir. Quantas senhas diferentes com esse formato podemos criar ao todo?",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 12,
        "texto": "Jogando dois dados cúbicos numerados de 1 a 6 e adicionando os números sorteados, pode-se obter somas que variam de 2 a 12. A probabilidade será a mesma para cada uma dessas somas possíveis? Explique sua resposta, exemplificando-a.",
        "tipo": "text",
        "opcoes": [],
        "refVisual": false
      },
      {
        "num": 13,
        "texto": "Em uma sorveteria, há cinco sabores de sorvete de massa, sendo morango um deles, e cinco tipos diferentes de cobertura, sendo chocolate uma delas. Cada cliente, ao comprar um sorvete, escolhe um sabor de massa associado a um tipo de cobertura. Em uma ação promocional, o cliente pode comprar o sorvete sorteando um cartão com a fotografia do sorvete pronto, isto é, da massa com a cobertura. Na caixa, há tantos cartões quantas são as combinações possíveis. Qual é a probabilidade de sortear um cartão com a foto do sorvete de morango com cobertura de chocolate?",
        "tipo": "mc",
        "opcoes": [
          "a) 4%",
          "b) 5%",
          "c) 10%",
          "d) 20%",
          "e) 25%"
        ],
        "refVisual": false
      }
    ]
  }
];
