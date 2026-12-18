/**
 * ============================================================================
 * CMAT — Central de Matemática • Gerador Oficial de Formulários do 7º Ano
 * Prof. Pedro Ivo Brasil — Versão 2027 (100% Múltipla Escolha + Gabarito)
 * ============================================================================
 *
 * O que este script faz:
 * 1. Cria automaticamente TODOS os 36 Google Forms dos Livros 1 e 2 completos
 *    do 7º Ano (Coleção Infinito 2027 — Matemática Caps. 1 a 9 + Geometria Caps. 1 e 2), organizados nas pastas:
 *    CMAT — Central de Matemática (Repositório Oficial) / 7º Ano (EF) / Livro 01..02
 * 2. Transpõe todos os Exercícios Propostos em formato 100% Múltipla Escolha
 *    (4 ou 5 alternativas, subitens desmembrados e gabarito oficial verificado
 *    do Livro do Professor marcado com 1 ponto por questão), sem citar páginas:
 *    - Captação de e-mail idêntica ao 8º Ano: setCollectEmail(false) + trava de
 *      1 resposta por conta Google + ativação automática do modo "Verificado"
 *      (emailCollectionType = "VERIFIED") via Google Forms API se habilitada
 *    - Campo obrigatório "Nome completo"
 *    - Campo obrigatório "Turma" restrito APENAS a ["7º 1", "7º 2"]
 *    - Modo Teste (Quiz) com resumo/notas ocultos até liberação manual em sala
 * 3. Grava automaticamente os links públicos (/viewform) na aba "7º Ano" da
 *    planilha "CMAT — Planilha-Mestre de Links".
 *
 * Cobertura atual (PDFs recebidos em livros-aluno/alunos-7ano/):
 * - Livro 1 • Matemática Cap. 1 (Mód. 1–2, 3–4, 5) + Geometria Cap. 1 (Mód. 1–5) = 8 Forms
 * - Livro 2 • Matemática Cap. 6 (Mód. 26–27, 28–29, 30) + Geometria Cap. 2 (Mód. 6–9) = 7 Forms
 * Total: 15 Forms • 50 questões 100% Múltipla Escolha com gabarito verificado.
 * (Quando os PDFs de Mat. Caps. 2–5 e Caps. 7–9 forem adicionados, basta acrescentar ao catálogo.)
 */

var CONFIG_7ANO = {
  ID_PASTA_REFERENCIA_8ANO: '1cTt_5ldSvZhNiSs4ca5UNeonI323T9KI',
  NOME_PASTA_7ANO: '7º Ano (EF)',
  ID_PLANILHA_LINKS: '1WP09BhvCxYhJg6ykdAa0E69s1FOBz2KmNM4X5FY0jbI',
  ABA_LINKS: '7º Ano',
  TURMAS_PERMITIDAS: ['7º 1', '7º 2'],
  TAMANHO_LOTE_PADRAO: 15,
  LIMITE_TEMPO_MS: 255000,
  PROP_EMAIL_JOB: 'CMAT_EMAIL_VERIFICADO_7ANO_ESTADO'
};

function onOpen() {
  try {
    var ui = SpreadsheetApp.getUi();
    ui.createMenu('📗 CMAT 7º Ano • Gerador de Forms')
      .addItem('⚡ Gerar Todos os Forms (Livros 1 e 2)', 'gerarTodosForms7Ano')
      .addItem('📚 Gerar apenas Livro 01 (20 Forms)', 'gerarLivro1_7Ano')
      .addItem('📚 Gerar apenas Livro 02 (16 Forms)', 'gerarLivro2_7Ano')
      .addSeparator()
      .addItem('📊 Ver Progresso dos Forms (7º Ano)', 'mostrarProgresso7Ano')
      .addItem('🔒 Restringir Turmas (7º 1 e 7º 2) nos Forms existentes', 'restringirTurmas7Ano')
      .addSeparator()
      .addItem('✅ Ativar E-mail Verificado (7º Ano — 1 clique)', 'ativarEmailVerificadoTotal7Ano')
      .addToUi();
  } catch (e) {
    Logger.log('Menu disponível ao abrir a planilha: ' + e.message);
  }
}

function gerarTodosForms7Ano() { executarGeracao7Ano_(null, 999); }
function gerarLivro1_7Ano() { executarGeracao7Ano_(1, 999); }
function gerarLivro2_7Ano() { executarGeracao7Ano_(2, 999); }

function obterOuCriarPastaRaiz7Ano_() {
  var pasta8 = DriveApp.getFolderById(CONFIG_7ANO.ID_PASTA_REFERENCIA_8ANO);
  var pais = pasta8.getParents();
  var pastaRepo = pais.hasNext() ? pais.next() : DriveApp.getRootFolder();
  var busca = pastaRepo.getFoldersByName(CONFIG_7ANO.NOME_PASTA_7ANO);
  if (busca.hasNext()) return busca.next();
  return pastaRepo.createFolder(CONFIG_7ANO.NOME_PASTA_7ANO);
}

function obterOuCriarPastaLivro7Ano_(pastaRaiz, numeroLivro) {
  var nome = 'Livro ' + (numeroLivro < 10 ? '0' + numeroLivro : String(numeroLivro));
  var it = pastaRaiz.getFoldersByName(nome);
  if (it.hasNext()) return it.next();
  return pastaRaiz.createFolder(nome);
}

function buscarArquivoExatoNaPasta7Ano_(pasta, nomeExato) {
  var it = pasta.getFilesByName(nomeExato);
  while (it.hasNext()) {
    var f = it.next();
    if (!f.isTrashed()) return f;
  }
  return null;
}

function obterOuCriarAbaLinks7Ano_() {
  var ss = SpreadsheetApp.openById(CONFIG_7ANO.ID_PLANILHA_LINKS);
  var sheet = ss.getSheetByName(CONFIG_7ANO.ABA_LINKS);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG_7ANO.ABA_LINKS);
    sheet.appendRow(['Código', 'Livro', 'Componente', 'Capítulo', 'Módulos', 'Título', 'URL Pública (viewform)', 'Status']);
    sheet.getRange(1, 1, 1, 8).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function mapearPlanilha7AnoPorCodigo_(sheet) {
  var mapa = {};
  var dados = sheet.getDataRange().getValues();
  for (var r = 1; r < dados.length; r++) {
    var cod = String(dados[r][0] || '').trim();
    if (cod) {
      mapa[cod] = { linha: r + 1, url: String(dados[r][6] || '').trim() };
    }
  }
  return mapa;
}

function gravarOuAtualizarLinhaPlanilha7Ano_(sheet, mapa, item, urlPublica, status) {
  var reg = mapa[item.codigo];
  var valores = [item.codigo, 'Livro ' + item.livro, item.componente, item.capitulo, item.modulos, item.tituloBloco, urlPublica, status];
  if (reg && reg.linha) {
    sheet.getRange(reg.linha, 1, 1, 8).setValues([valores]);
    reg.url = urlPublica;
  } else {
    sheet.appendRow(valores);
    mapa[item.codigo] = { linha: sheet.getLastRow(), url: urlPublica };
  }
}

function executarGeracao7Ano_(filtroLivro, limiteNovos) {
  var inicio = new Date().getTime();
  var pastaRaiz = obterOuCriarPastaRaiz7Ano_();
  var sheet = obterOuCriarAbaLinks7Ano_();
  var mapaPlanilha = mapearPlanilha7AnoPorCodigo_(sheet);

  var pastasLivros = {};
  var criados = 0;
  var reaproveitados = 0;
  var jaNaPlanilha = 0;
  var erros = [];

  for (var i = 0; i < CATALOGO_FORMS_7ANO.length; i++) {
    var item = CATALOGO_FORMS_7ANO[i];
    if (filtroLivro && item.livro !== filtroLivro) continue;

    var existente = mapaPlanilha[item.codigo];
    if (existente && existente.url && existente.url.indexOf('http') === 0) {
      jaNaPlanilha++;
      continue;
    }

    if (criados >= limiteNovos || (new Date().getTime() - inicio) >= CONFIG_7ANO.LIMITE_TEMPO_MS) break;

    try {
      if (!pastasLivros[item.livro]) {
        pastasLivros[item.livro] = obterOuCriarPastaLivro7Ano_(pastaRaiz, item.livro);
      }
      var pastaLivro = pastasLivros[item.livro];
      var arqExistente = buscarArquivoExatoNaPasta7Ano_(pastaLivro, item.tituloForm);
      var urlPublica = '';

      if (arqExistente) {
        var formExistente = FormApp.openById(arqExistente.getId());
        urlPublica = formExistente.getPublishedUrl();
        reaproveitados++;
      } else {
        var formCriado = criarFormularioCMAT7Ano_(item, pastaLivro);
        urlPublica = formCriado.getPublishedUrl();
        criados++;
      }

      gravarOuAtualizarLinhaPlanilha7Ano_(sheet, mapaPlanilha, item, urlPublica, 'Ativo');
    } catch (err) {
      erros.push(item.codigo + ': ' + err.message);
      Logger.log('Erro em ' + item.codigo + ': ' + err.stack);
    }
  }

  SpreadsheetApp.flush();
  var resumo = [
    '📗 CMAT 7º Ano — Processamento concluído!',
    '',
    '• Novos Forms criados (100% Múltipla Escolha): ' + criados,
    '• Forms já existentes vinculados: ' + reaproveitados,
    '• Já registrados anteriormente: ' + jaNaPlanilha,
    '• Total no catálogo completo (Livros 1 e 2 — Mat. Caps. 1–9 + Geo Caps. 1–2): ' + CATALOGO_FORMS_7ANO.length
  ];
  if (erros.length > 0) resumo.push('', '⚠️ Erros: ' + erros.join(' | '));
  notificar7Ano_('CMAT 7º Ano — Gerador de Forms', resumo.join('\n'));
}

function criarFormularioCMAT7Ano_(item, pastaDestino) {
  var form = FormApp.create(item.tituloForm);
  var arquivo = DriveApp.getFileById(form.getId());
  arquivo.moveTo(pastaDestino);
  preencherEstruturaFormularioCMAT7Ano_(form, item);
  return form;
}

function preencherEstruturaFormularioCMAT7Ano_(form, item) {
  var descricao = [
    'CMAT — Central de Matemática • Prof. Pedro Ivo Brasil',
    'Referência: ' + item.referencia + ' — ' + item.tituloBloco,
    '',
    'Orientações para a tarefa:',
    '• Preencha seu nome completo e selecione sua turma (7º 1 ou 7º 2).',
    '• Resolva os Exercícios Propostos com atenção no livro físico/caderno e marque a alternativa correspondente.',
    '• Nas questões que mencionam figuras, tabelas ou gráficos, consulte o livro didático físico.',
    '• A correção e as notas ficam reservadas para a correção coletiva em sala de aula.'
  ].join('\n');

  form.setTitle(item.tituloForm);
  form.setDescription(descricao);
  form.setCollectEmail(false);
  form.setIsQuiz(true);
  form.setLimitOneResponsePerUser(true);
  // Mesmo padrão do 8º Ano: tenta ativar coleta de e-mail "Verificado" via Google Forms API
  try { ativarEmailVerificadoPorId7Ano_(form.getId()); } catch (e) {}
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
  for (var t = 0; t < CONFIG_7ANO.TURMAS_PERMITIDAS.length; t++) {
    opcoesTurma.push(itemTurma.createChoice(CONFIG_7ANO.TURMAS_PERMITIDAS[t]));
  }
  itemTurma.setChoices(opcoesTurma);

  // Seção de questões (100% Múltipla Escolha + Gabarito oficial)
  form.addPageBreakItem()
    .setTitle('Exercícios Propostos — ' + item.referencia)
    .setHelpText('Marque a alternativa correta para cada item após resolver no livro físico.');

  for (var q = 0; q < item.questoes.length; q++) {
    var questao = item.questoes[q];
    var enunciado = (q + 1) + '. [' + questao.tag + '] ' + questao.texto;
    var ajuda = questao.refVisual
      ? 'Consulte a figura, malha, tabela ou gráfico correspondente no livro didático físico para responder.'
      : '';

    var mc = form.addMultipleChoiceItem();
    mc.setTitle(enunciado).setRequired(true).setPoints(1);
    if (ajuda) mc.setHelpText(ajuda);

    var choices = [];
    for (var c = 0; c < questao.opcoes.length; c++) {
      choices.push(mc.createChoice(questao.opcoes[c], c === questao.correta));
    }
    mc.setChoices(choices);
  }
}

function ativarEmailVerificadoPorId7Ano_(formId) {
  var url = 'https://forms.googleapis.com/v1/forms/' + encodeURIComponent(formId) + ':batchUpdate';
  var payload = {
    requests: [{
      updateSettings: {
        settings: { emailCollectionType: 'VERIFIED' },
        updateMask: 'emailCollectionType'
      }
    }]
  };
  var resp = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  var code = resp.getResponseCode();
  return code >= 200 && code < 300 ? { ok: true, code: code } : { ok: false, code: code, erro: resp.getContentText().slice(0, 300) };
}

function ativarEmailVerificadoTotal7Ano() {
  var pastaRaiz = obterOuCriarPastaRaiz7Ano_();
  var ids = [];
  coletarIdsFormsRecursivo7Ano_(pastaRaiz, ids);
  if (ids.length === 0) {
    notificar7Ano_('CMAT 7º Ano — E-mail Verificado', 'Nenhum formulário encontrado na pasta 7º Ano (EF).');
    return;
  }
  var ok = 0, erros = 0;
  for (var i = 0; i < ids.length; i++) {
    var r = ativarEmailVerificadoPorId7Ano_(ids[i]);
    if (r.ok) ok++; else erros++;
  }
  notificar7Ano_('CMAT 7º Ano — E-mail Verificado', 'Processados: ' + ids.length + '\nAtualizados para "Verificado": ' + ok + '\nErros: ' + erros);
}

function coletarIdsFormsRecursivo7Ano_(pasta, lista) {
  var arqs = pasta.getFilesByType(MimeType.GOOGLE_FORMS);
  while (arqs.hasNext()) {
    var a = arqs.next();
    if (!a.isTrashed()) lista.push(a.getId());
  }
  var subs = pasta.getFolders();
  while (subs.hasNext()) coletarIdsFormsRecursivo7Ano_(subs.next(), lista);
}

function restringirTurmas7Ano() {
  var pastaRaiz = obterOuCriarPastaRaiz7Ano_();
  var ids = [];
  coletarIdsFormsRecursivo7Ano_(pastaRaiz, ids);
  var alt = 0;
  for (var i = 0; i < ids.length; i++) {
    var form = FormApp.openById(ids[i]);
    var itens = form.getItems();
    for (var j = 0; j < itens.length; j++) {
      if (itens[j].getTitle().toLowerCase().indexOf('turma') !== -1 && itens[j].getType() === FormApp.ItemType.MULTIPLE_CHOICE) {
        itens[j].asMultipleChoiceItem().setChoiceValues(CONFIG_7ANO.TURMAS_PERMITIDAS);
        alt++;
      }
    }
  }
  notificar7Ano_('CMAT 7º Ano — Turmas', 'Forms verificados: ' + ids.length + '\nAtualizados para [7º 1, 7º 2]: ' + alt);
}

function mostrarProgresso7Ano() {
  var sheet = obterOuCriarAbaLinks7Ano_();
  var mapa = mapearPlanilha7AnoPorCodigo_(sheet);
  var ativos = 0;
  for (var i = 0; i < CATALOGO_FORMS_7ANO.length; i++) {
    var r = mapa[CATALOGO_FORMS_7ANO[i].codigo];
    if (r && r.url && r.url.indexOf('http') === 0) ativos++;
  }
  notificar7Ano_('Progresso — CMAT 7º Ano', 'Forms ativos na planilha: ' + ativos + ' / ' + CATALOGO_FORMS_7ANO.length);
}

function notificar7Ano_(titulo, msg) {
  try { SpreadsheetApp.getUi().alert(titulo, msg, SpreadsheetApp.getUi().ButtonSet.OK); }
  catch (e) { Logger.log(titulo + '\n' + msg); }
}

/* ============================================================================
 * CATÁLOGO OFICIAL DE EXERCÍCIOS PROPOSTOS — 7º ANO (LIVROS 1 E 2 • 2027)
 * 100% Múltipla Escolha • Gabarito conferido nos PDFs do Professor
 * ============================================================================ */
var CATALOGO_FORMS_7ANO = [
  // ================= LIVRO 1 • MATEMÁTICA CAP. 1 =================
  {
    codigo: '7L01-C01-MOD-01-02',
    livro: 1,
    componente: 'Matemática',
    capitulo: 'Cap. 1 — Números inteiros',
    modulos: 'Módulos 1 e 2',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 1 e 2',
    tituloBloco: 'Conjunto dos números inteiros',
    tituloForm: '[CMAT • 7EF] L01 • Mat Cap. 1 • Mód. 1 e 2 — Conjunto dos números inteiros',
    questoes: [
      {
        tag: 'Ex. 7 (item −3)',
        texto: 'Na tabela de antecessor e sucessor, quais são respectivamente o antecessor e o sucessor do número inteiro −3?',
        refVisual: true,
        opcoes: ['−4 e −2', '−2 e −4', '−4 e −1', '−2 e 0'],
        correta: 0
      },
      {
        tag: 'Ex. 7 (item −19)',
        texto: 'Na tabela de antecessor e sucessor, quais são respectivamente o antecessor e o sucessor do número inteiro −19?',
        refVisual: true,
        opcoes: ['−20 e −18', '−18 e −20', '−20 e −17', '−18 e −17'],
        correta: 0
      },
      {
        tag: 'Ex. 7 (item −200)',
        texto: 'Na tabela de antecessor e sucessor, quais são respectivamente o antecessor e o sucessor do número inteiro −200?',
        refVisual: true,
        opcoes: ['−201 e −199', '−199 e −201', '−202 e −198', '−199 e −198'],
        correta: 0
      },
      {
        tag: 'Ex. 8',
        texto: 'Uma professora pediu a seus estudantes que anotassem no caderno um conjunto numérico formado por todos os números inteiros não negativos que variam entre −11 e +9. Quantos números esse conjunto deverá ter?',
        refVisual: false,
        opcoes: ['8', '9', '10', '17', '18'],
        correta: 1
      },
      {
        tag: 'Ex. 9',
        texto: 'O número zero (0) é um número inteiro positivo?',
        refVisual: false,
        opcoes: [
          'Não, pois o zero não é positivo nem negativo — é um número inteiro neutro (origem da reta).',
          'Sim, pois zero é maior que todos os números negativos.',
          'Não, pois zero não pertence ao conjunto dos números inteiros.',
          'Sim, pois todo número natural é positivo.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L01-C01-MOD-03-04',
    livro: 1,
    componente: 'Matemática',
    capitulo: 'Cap. 1 — Números inteiros',
    modulos: 'Módulos 3 e 4',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulos 3 e 4',
    tituloBloco: 'Números opostos e valor absoluto',
    tituloForm: '[CMAT • 7EF] L01 • Mat Cap. 1 • Mód. 3 e 4 — Números opostos e valor absoluto',
    questoes: [
      {
        tag: 'Ex. 7',
        texto: 'Um estudante esqueceu qual número inteiro estava escrito entre as barras de módulo em | ___ | = 8. Quais números inteiros poderiam estar entre as barras para que a igualdade seja verdadeira?',
        refVisual: true,
        opcoes: ['Apenas +8', 'Apenas −8', '−8 ou +8', '0 ou +8'],
        correta: 2
      },
      {
        tag: 'Ex. 8',
        texto: 'Amanda pensou em um número inteiro, encontrou seu oposto e depois calculou o módulo desse oposto. É certeza que ela voltou para o número inicial?',
        refVisual: false,
        opcoes: [
          'Não é certeza: se o número inicial for negativo (como −3), o oposto é +3 e o módulo é 3, diferente de −3.',
          'Sim, pois o módulo sempre devolve o número original com o mesmo sinal.',
          'Sim, pois o oposto do oposto sempre retorna ao número inicial.',
          'Não, pois isso só funciona se o número inicial for igual a zero.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L01-C01-MOD-05',
    livro: 1,
    componente: 'Matemática',
    capitulo: 'Cap. 1 — Números inteiros',
    modulos: 'Módulo 5',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática • Módulo 5',
    tituloBloco: 'Comparação entre números inteiros',
    tituloForm: '[CMAT • 7EF] L01 • Mat Cap. 1 • Mód. 5 — Comparação entre números inteiros',
    questoes: [
      {
        tag: 'Ex. 6 (itens a, b, c, d)',
        texto: 'Com os pontos A(+4), B(0), C(−1), D(−5), E(+2), F(+3), G(−2) e H(−3) marcados na reta numérica, qual sequência completa corretamente (a) A _ B, (b) C _ G, (c) H _ D e (d) E _ F?',
        refVisual: true,
        opcoes: ['>, >, >, <', '>, <, >, <', '<, >, >, <', '>, >, <, <'],
        correta: 0
      },
      {
        tag: 'Ex. 6 (itens e, f, g, h)',
        texto: 'Com os mesmos pontos A(+4), B(0), C(−1), D(−5), E(+2), F(+3), G(−2) e H(−3), qual sequência completa corretamente (e) H _ F, (f) D _ G, (g) F _ C e (h) B _ F?',
        refVisual: true,
        opcoes: ['<, <, >, <', '<, >, >, <', '>, <, >, <', '<, <, <, >'],
        correta: 0
      },
      {
        tag: 'Ex. 7',
        texto: 'Alice escolheu três números diferentes do conjunto {−5, −3, −1, 2, 4, 6} e multiplicou-os para obter o menor resultado possível (o número mais negativo). Qual foi esse resultado?',
        refVisual: false,
        opcoes: ['−15', '−24', '−72', '−90', '−120'],
        correta: 4
      }
    ]
  },

  // ================= LIVRO 1 • GEOMETRIA CAP. 1 =================
  {
    codigo: '7L01-G01-GEO-MOD-01',
    livro: 1,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 1 — Simetria e movimento',
    modulos: 'Módulo 1',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 1',
    tituloBloco: 'Eixos de simetria',
    tituloForm: '[CMAT • 7EF] L01 • Geo Cap. 1 • Mód. 1 — Eixos de simetria',
    questoes: [
      {
        tag: 'Ex. 4',
        texto: 'Ao traçar todos os eixos de simetria de uma figura simétrica no livro didático, o que deve acontecer ao dobrarmos a figura sobre qualquer eixo traçado?',
        refVisual: true,
        opcoes: [
          'As duas metades coincidem exatamente ponto a ponto.',
          'As duas metades têm a mesma área, mas não precisam coincidir.',
          'Apenas os contornos externos se tocam, sem importar o interior.',
          'A figura gira 90° em torno do eixo.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 5',
        texto: 'Ao completar a metade simétrica de uma figura colorida em relação ao eixo r, como devem ser distribuídas as cores para preservar a simetria?',
        refVisual: true,
        opcoes: [
          'As mesmas cores devem aparecer nas posições espelhadas à mesma distância do eixo r.',
          'Podemos usar cores diferentes, pois simetria depende apenas do contorno.',
          'As cores devem ser invertidas na ordem diagonal.',
          'Devemos pintar toda a metade nova de uma única cor.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L01-G01-GEO-MOD-02',
    livro: 1,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 1 — Simetria e movimento',
    modulos: 'Módulo 2',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 2',
    tituloBloco: 'Plano cartesiano e simetria na origem',
    tituloForm: '[CMAT • 7EF] L01 • Geo Cap. 1 • Mód. 2 — Plano cartesiano e simetria na origem',
    questoes: [
      {
        tag: 'Ex. 3',
        texto: 'O ponto P = (−5, 6) foi marcado no plano cartesiano. Quais devem ser as coordenadas do ponto P\', simétrico a P em relação à origem?',
        refVisual: false,
        opcoes: ['(5, −6)', '(−5, −6)', '(5, 6)', '(6, −5)'],
        correta: 0
      },
      {
        tag: 'Ex. 4a',
        texto: 'No plano cartesiano do Exercício 4, quais são as coordenadas corretas dos pontos A, B, C e D?',
        refVisual: true,
        opcoes: [
          'A = (−4, 1), B = (2, 0), C = (−7, 3) e D = (3, −2)',
          'A = (1, −4), B = (0, 2), C = (3, −7) e D = (−2, 3)',
          'A = (−4, −1), B = (2, 0), C = (−7, −3) e D = (3, 2)',
          'A = (4, 1), B = (−2, 0), C = (7, 3) e D = (−3, −2)'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 4b',
        texto: 'Ainda no Exercício 4, sendo E = (−5, −2) e F = (4, 2), o ponto F é simétrico a E em relação à origem?',
        refVisual: true,
        opcoes: [
          'Não; as coordenadas do simétrico a E em relação à origem são (5, 2).',
          'Sim, pois ambos têm sinais opostos.',
          'Não; o simétrico a E em relação à origem é (−5, 2).',
          'Não; o simétrico a E em relação à origem é (5, −2).'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 5',
        texto: 'Os pontos A = (−2, 2) e B = (−2, −2) são vértices de um quadrado com lado AB. Desenhando os dois quadrados possíveis, é correto afirmar que em um deles há dois pares de vértices simétricos em relação à origem?',
        refVisual: true,
        opcoes: [
          'Sim — o quadrado de vértices (−2, 2), (−2, −2), (2, −2) e (2, 2) tem dois pares simétricos na origem.',
          'Não, pois nenhum quadrado com lado em x = −2 passa pela origem.',
          'Sim, mas apenas um par de vértices é simétrico.',
          'Não, pois os vértices ficam todos no 2º quadrante.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L01-G01-GEO-MOD-03',
    livro: 1,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 1 — Simetria e movimento',
    modulos: 'Módulo 3',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 3',
    tituloBloco: 'Simetria em relação aos eixos',
    tituloForm: '[CMAT • 7EF] L01 • Geo Cap. 1 • Mód. 3 — Simetria em relação aos eixos',
    questoes: [
      {
        tag: 'Ex. 4',
        texto: 'Ao construir o polígono simétrico a um polígono dado em relação ao eixo das abscissas (eixo x), o que acontece com as coordenadas (x, y) de cada vértice?',
        refVisual: true,
        opcoes: [
          'Mantém-se a abscissa x e troca-se o sinal da ordenada y: (x, −y).',
          'Troca-se o sinal da abscissa x e mantém-se a ordenada y: (−x, y).',
          'Trocam-se os sinais de ambas as coordenadas: (−x, −y).',
          'Invertem-se as posições de x e y: (y, x).'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 5',
        texto: 'Amanda marcou A(2, 3), depois marcou B simétrico a A em relação ao eixo x e, por fim, marcou C simétrico a B em relação ao eixo y. Quais são as coordenadas de B e C, e C é simétrico a A em relação à origem?',
        refVisual: false,
        opcoes: [
          'B(2, −3) e C(−2, −3) — Sim, C é simétrico a A em relação à origem.',
          'B(−2, 3) e C(−2, −3) — Não, C não é simétrico a A na origem.',
          'B(2, −3) e C(2, 3) — Não, volta para o ponto A.',
          'B(−2, −3) e C(2, −3) — Sim, mas apenas no eixo y.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L01-G01-GEO-MOD-04',
    livro: 1,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 1 — Simetria e movimento',
    modulos: 'Módulo 4',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 4',
    tituloBloco: 'Ampliação e redução no plano',
    tituloForm: '[CMAT • 7EF] L01 • Geo Cap. 1 • Mód. 4 — Ampliação e redução no plano',
    questoes: [
      {
        tag: 'Ex. Proposto (Triângulo reduzido)',
        texto: 'Um triângulo ABC tem vértices A(−15, −24), B(12, 27) e C(−6, 18). Deseja-se traçar uma redução de ABC com cada lado medindo a terça parte do original. Quais devem ser as coordenadas de A\', B\' e C\'?',
        refVisual: true,
        opcoes: [
          'A\' = (−5, −8), B\' = (4, 9) e C\' = (−2, 6)',
          'A\' = (−45, −72), B\' = (36, 81) e C\' = (−18, 54)',
          'A\' = (−5, −6), B\' = (4, 9) e C\' = (−3, 6)',
          'A\' = (5, 8), B\' = (−4, −9) e C\' = (2, −6)'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L01-G01-GEO-MOD-05',
    livro: 1,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 1 — Simetria e movimento',
    modulos: 'Módulo 5',
    referencia: 'Livro 1 • O ser humano e o mundo • Geometria • Módulo 5',
    tituloBloco: 'Combinação de simetrias',
    tituloForm: '[CMAT • 7EF] L01 • Geo Cap. 1 • Mód. 5 — Combinação de simetrias',
    questoes: [
      {
        tag: 'Ex. 4 (tabela)',
        texto: 'Para o ponto P(3, −4), aplicando primeiro simetria em relação ao eixo y (obtendo P\') e depois simetria de P\' em relação ao eixo x (obtendo P"), quais são respectivamente P\' e P"?',
        refVisual: true,
        opcoes: [
          'P\'(−3, −4) e P"(−3, 4)',
          'P\'(3, 4) e P"(−3, 4)',
          'P\'(−3, 4) e P"(3, 4)',
          'P\'(−3, −4) e P"(3, −4)'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 6a',
        texto: 'Uma estudante afirmou que multiplicar as coordenadas de um ponto P(x, y) por 2 produz uma simetria. Essa afirmação está correta?',
        refVisual: false,
        opcoes: [
          'Não; multiplicar por 2 leva (x, y) em (2x, 2y), o que caracteriza uma ampliação, não uma simetria.',
          'Sim, pois dobra a distância em relação ao eixo x.',
          'Sim, pois todo múltiplo positivo gera simetria axial.',
          'Não; multiplicar por 2 gera uma rotação de 90°.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 6b',
        texto: 'Sem desenhar, qual transformação única equivale à aplicação sucessiva de simetria em relação ao eixo y seguida de simetria em relação ao eixo x?',
        refVisual: false,
        opcoes: [
          'Simetria em relação à origem: (x, y) → (−x, −y).',
          'Ampliação de fator 2.',
          'Identidade (o ponto volta ao lugar inicial).',
          'Translação horizontal.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 6c',
        texto: 'Um estudante aplicou simetria em relação ao eixo das abscissas (eixo x) no ponto (3, −4) e obteve (−3, −4). Qual é o ponto correto?',
        refVisual: false,
        opcoes: ['(3, 4)', '(−3, 4)', '(−4, 3)', '(3, −4)'],
        correta: 0
      },
      {
        tag: 'Ex. 7 (OBMEP)',
        texto: '(OBMEP) José dobrou e depois cortou uma folha de papel quadrada conforme mostrado no livro. Ao desdobrar a folha, qual alternativa representa o resultado correto?',
        refVisual: true,
        opcoes: ['Alternativa a', 'Alternativa b', 'Alternativa c', 'Alternativa d', 'Alternativa e'],
        correta: 4
      }
    ]
  },

  // ================= LIVRO 2 • MATEMÁTICA CAP. 6 =================
  {
    codigo: '7L02-C06-MOD-26-27',
    livro: 2,
    componente: 'Matemática',
    capitulo: 'Cap. 6 — Números racionais (I)',
    modulos: 'Módulos 26 e 27',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 26 e 27',
    tituloBloco: 'Introdução aos números racionais',
    tituloForm: '[CMAT • 7EF] L02 • Mat Cap. 6 • Mód. 26 e 27 — Introdução aos números racionais',
    questoes: [
      {
        tag: 'Ex. 9 (OBMEP)',
        texto: '(OBMEP) Em uma escola, 1/3 das meninas usa um único brinco; das meninas restantes, metade usa dois brincos e a outra metade não usa brincos. O número de brincos usados pelas meninas é:',
        refVisual: false,
        opcoes: [
          'igual ao número de meninas.',
          'o dobro do número de meninas.',
          'a metade do número de meninas.',
          'dois terços do número de meninas.',
          'um terço do número de meninas.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 10',
        texto: 'Ao associar uma fração à operação de divisão, qual ordem devemos seguir e qual das frações abaixo é equivalente ao número inteiro 7?',
        refVisual: false,
        opcoes: [
          'Dividir o numerador pelo denominador; exemplo: 14/2 = 7.',
          'Dividir o denominador pelo numerador; exemplo: 2/14 = 7.',
          'Dividir o numerador pelo denominador; exemplo: 7/7 = 7.',
          'Somar numerador e denominador; exemplo: 3/4 = 7.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L02-C06-MOD-28-29',
    livro: 2,
    componente: 'Matemática',
    capitulo: 'Cap. 6 — Números racionais (I)',
    modulos: 'Módulos 28 e 29',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulos 28 e 29',
    tituloBloco: 'Adição e subtração de números racionais',
    tituloForm: '[CMAT • 7EF] L02 • Mat Cap. 6 • Mód. 28 e 29 — Adição e subtração de racionais',
    questoes: [
      {
        tag: 'Ex. 6a',
        texto: 'Resolva a expressão (−3/8) + (−1/3) + (+2/5) e escreva o resultado na forma de fração irredutível:',
        refVisual: false,
        opcoes: ['−37/120', '+37/120', '−133/120', '−2/16'],
        correta: 0
      },
      {
        tag: 'Ex. 6b',
        texto: 'Resolva a expressão (−1/4) − (−1/6) − (+3/8) e escreva o resultado na forma de fração irredutível:',
        refVisual: false,
        opcoes: ['−11/24', '−19/24', '+11/24', '−5/24'],
        correta: 0
      },
      {
        tag: 'Ex. 6c',
        texto: 'Resolva a expressão (+2/9) − (−1/6) + (+1/2) e escreva o resultado na forma de fração irredutível:',
        refVisual: false,
        opcoes: ['8/9', '5/9', '10/18', '7/9'],
        correta: 0
      },
      {
        tag: 'Ex. 6d',
        texto: 'Resolva a expressão (−5/8) − (−5/6) − (−1/9) e escreva o resultado na forma de fração irredutível:',
        refVisual: false,
        opcoes: ['23/72', '−23/72', '7/72', '31/72'],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L02-C06-MOD-30',
    livro: 2,
    componente: 'Matemática',
    capitulo: 'Cap. 6 — Números racionais (I)',
    modulos: 'Módulo 30',
    referencia: 'Livro 2 • Diversidade em foco • Matemática • Módulo 30',
    tituloBloco: 'Situações-problema com racionais (I)',
    tituloForm: '[CMAT • 7EF] L02 • Mat Cap. 6 • Mód. 30 — Situações-problema com racionais (I)',
    questoes: [
      {
        tag: 'Ex. 4',
        texto: 'Em uma linha de produção, um rolo X estava 1/5 m acima da medida padrão e um rolo Y estava 1/10 m abaixo da medida padrão. Que fração do metro indica a diferença de comprimento entre os dois rolos?',
        refVisual: false,
        opcoes: ['3/10 m', '1/10 m', '2/15 m', '1/5 m'],
        correta: 0
      },
      {
        tag: 'Ex. 5',
        texto: 'Carlos e Marina pediram uma pizza gigante para dividir. Carlos comeu 1/4 da pizza e Marina também comeu 1/4 da mesma pizza. Quem comeu a maior quantidade?',
        refVisual: false,
        opcoes: [
          'Nenhum dos dois — Carlos e Marina comeram exatamente a mesma quantidade de pizza.',
          'Carlos comeu mais, pois começou antes.',
          'Marina comeu mais, pois 1/4 do restante é maior.',
          'Não é possível comparar sem saber o diâmetro da pizza.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 6 (Avaliação Nacional)',
        texto: '(Avaliação Nacional) Uma cozinheira usou 1/2 de um saco de farinha em uma receita e depois 1/3 de toda a quantidade inicial em outra receita. Qual fração do total inicial de farinha ainda sobrou no saco?',
        refVisual: false,
        opcoes: ['1/6', '5/6', '2/5', '3/5', '4/6'],
        correta: 0
      }
    ]
  },

  // ================= LIVRO 2 • GEOMETRIA CAP. 2 =================
  {
    codigo: '7L02-G02-GEO-MOD-06',
    livro: 2,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 2 — Simetria e transformações',
    modulos: 'Módulo 6',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 6',
    tituloBloco: 'Simetria de translação',
    tituloForm: '[CMAT • 7EF] L02 • Geo Cap. 2 • Mód. 6 — Simetria de translação',
    questoes: [
      {
        tag: 'Ex. 5',
        texto: 'Qual é a sequência lógica correta no fluxograma para construir a translação de um polígono usando régua, esquadro e compasso (já definidas direção e distância)?',
        refVisual: true,
        opcoes: [
          'Traçar paralelas pelos vértices → Transferir a distância com compasso → Marcar novos pontos → Unir os pontos.',
          'Girar o polígono 90° → Medir ângulos → Espelhar no eixo → Unir os pontos.',
          'Multiplicar os lados por 2 → Traçar diagonais → Unir os pontos.',
          'Traçar bissetrizes → Medir o perímetro → Desenhar circunferências.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 6 e 7',
        texto: 'Ao criar um padrão geométrico repetido com carimbo em uma malha quadriculada usando apenas translação, o que devemos garantir em cada marcação?',
        refVisual: true,
        opcoes: [
          'Manter a mesma direção, o mesmo sentido e a mesma distância, sem girar nem inverter o carimbo.',
          'Girar o carimbo 90° a cada passo.',
          'Aumentar o tamanho do desenho a cada quadrinho.',
          'Espelhar o carimbo alternadamente.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L02-G02-GEO-MOD-07',
    livro: 2,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 2 — Simetria e transformações',
    modulos: 'Módulo 7',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 7',
    tituloBloco: 'Simetria de rotação',
    tituloForm: '[CMAT • 7EF] L02 • Geo Cap. 2 • Mód. 7 — Simetria de rotação',
    questoes: [
      {
        tag: 'Ex. 4',
        texto: 'No revestimento do piso do espaço cultural mostrado no livro (com 3 pontas idênticas distribuídas uniformemente em torno do centro), qual é o ângulo mínimo de rotação para que a figura mantenha exatamente a aparência inicial?',
        refVisual: true,
        opcoes: ['120° (pois 360° ÷ 3 = 120°)', '90°', '60°', '180°'],
        correta: 0
      },
      {
        tag: 'Ex. 5',
        texto: 'No modelo simplificado de relógio apresentado no livro, o ponteiro das horas sai da marca de 3 horas para a marca de 2 horas. É correto concluir que houve um ajuste de:',
        refVisual: true,
        opcoes: [
          '1 hora para mais, com rotação de 30° do ponteiro das horas.',
          '5 horas para mais, com rotação de 45° do ponteiro das horas.',
          '1 hora para menos, com rotação de 30° do ponteiro das horas.',
          '1 hora para menos, com rotação de 45° do ponteiro das horas.',
          '5 horas para menos, com rotação de 30° do ponteiro das horas.'
        ],
        correta: 2
      }
    ]
  },
  {
    codigo: '7L02-G02-GEO-MOD-08',
    livro: 2,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 2 — Simetria e transformações',
    modulos: 'Módulo 8',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 8',
    tituloBloco: 'Simetria de reflexão',
    tituloForm: '[CMAT • 7EF] L02 • Geo Cap. 2 • Mód. 8 — Simetria de reflexão',
    questoes: [
      {
        tag: 'Ex. 4',
        texto: 'Na composição inspirada no reflexo em espelho d\'água (Condado de Albany), qual propriedade geométrica garante que o reflexo de um prédio está corretamente posicionado em relação ao eixo de simetria (linha da água)?',
        refVisual: true,
        opcoes: [
          'Cada ponto do prédio e seu reflexo estão sobre uma perpendicular ao eixo e à mesma distância dele.',
          'O reflexo tem metade da altura do prédio original.',
          'O reflexo é obtido apenas transladando o prédio para baixo sem inverter.',
          'O reflexo sofre uma rotação de 90° em relação à linha da água.'
        ],
        correta: 0
      }
    ]
  },
  {
    codigo: '7L02-G02-GEO-MOD-09',
    livro: 2,
    componente: 'Geometria',
    capitulo: 'Geo Cap. 2 — Simetria e transformações',
    modulos: 'Módulo 9',
    referencia: 'Livro 2 • Diversidade em foco • Geometria • Módulo 9',
    tituloBloco: 'Combinação de transformações',
    tituloForm: '[CMAT • 7EF] L02 • Geo Cap. 2 • Mód. 9 — Combinação de transformações',
    questoes: [
      {
        tag: 'Ex. 6 (1ª ordem)',
        texto: 'Partindo do ponto A(1, 2), aplique primeiro uma rotação de 180° com centro na origem e depois uma reflexão em relação ao eixo y. Qual é o ponto final obtido?',
        refVisual: false,
        opcoes: ['(1, −2)', '(−1, −2)', '(−1, 2)', '(2, −1)'],
        correta: 0
      },
      {
        tag: 'Ex. 6 (ordem invertida)',
        texto: 'Invertendo a ordem em A(1, 2) — fazendo primeiro reflexão no eixo y e depois rotação de 180° na origem — qual é o resultado e o que concluímos?',
        refVisual: false,
        opcoes: [
          'Obtém-se (1, −2) novamente — os resultados são iguais nesse caso específico.',
          'Obtém-se (−1, 2) — os resultados são sempre diferentes.',
          'Obtém-se (1, 2) — as transformações se anulam.',
          'Obtém-se (−1, −2) — muda apenas a abscissa.'
        ],
        correta: 0
      },
      {
        tag: 'Ex. 7 (OBMEP)',
        texto: '(OBMEP) Joãozinho fez duas dobras em uma folha de papel quadrada passando pelo centro (Figuras 1 e 2) e depois fez um furo na folha dobrada (Figura 3). Consultando as figuras no livro, qual alternativa representa a folha desdobrada?',
        refVisual: true,
        opcoes: ['Alternativa a', 'Alternativa b', 'Alternativa c', 'Alternativa d', 'Alternativa e'],
        correta: 0
      }
    ]
  }
,
  {
    "codigo": "7L01-C02-MOD-06-07",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 2 — Operações com números inteiros (I)",
    "modulos": "Módulos 6 e 7",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 6 e 7",
    "tituloBloco": "Adição de números inteiros",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 2 • Mód. 6 e 7 — Adição de números inteiros",
    "questoes": [
      {
        "tag": "Ex. 6a",
        "texto": "João tinha saldo bancário de R$ −560,00. Como ficará o saldo caso ele deposite R$ 230,00?",
        "refVisual": false,
        "opcoes": [
          "R$ −330,00",
          "R$ +330,00",
          "R$ −790,00",
          "R$ −230,00"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 6b e 6c",
        "texto": "Partindo do saldo de R$ −560,00, quais serão os saldos respectivos caso João deposite (b) R$ 560,00 ou (c) R$ 790,00?",
        "refVisual": false,
        "opcoes": [
          "R$ 0,00 e R$ +230,00",
          "R$ 0,00 e R$ −230,00",
          "R$ +560,00 e R$ +230,00",
          "R$ −1 120,00 e R$ +230,00"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7",
        "texto": "Adicionando-se o oposto de 10 com o simétrico de 15, qual será a soma?",
        "refVisual": false,
        "opcoes": [
          "−25",
          "+25",
          "−5",
          "+5"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8 (a, b, c)",
        "texto": "Usando a propriedade associativa, quais são respectivamente os resultados de (a) (−6)+(+8)+(+2), (b) (−7)+(−3)+(−9)+(−1) e (c) (+4)+(+6)+(−10)?",
        "refVisual": false,
        "opcoes": [
          "+4, −20 e 0",
          "−4, −20 e 0",
          "+4, +20 e 0",
          "+16, −20 e +20"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C02-MOD-08-09",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 2 — Operações com números inteiros (I)",
    "modulos": "Módulos 8 e 9",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 8 e 9",
    "tituloBloco": "Subtração de números inteiros",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 2 • Mód. 8 e 9 — Subtração de números inteiros",
    "questoes": [
      {
        "tag": "Ex. 7a e 7b",
        "texto": "No extrato bancário de Renato (créditos: 550, 350, 90; débitos: −890, −150, −80), quais foram respectivamente o total de créditos e o total de débitos?",
        "refVisual": true,
        "opcoes": [
          "R$ 990,00 e R$ 1 120,00",
          "R$ 900,00 e R$ 1 040,00",
          "R$ 990,00 e R$ 1 020,00",
          "R$ 890,00 e R$ 1 120,00"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7c e 7d",
        "texto": "Considerando todos os lançamentos do extrato de Renato, qual ficou sendo o saldo após o saque de 21/03?",
        "refVisual": true,
        "opcoes": [
          "−R$ 130,00",
          "+R$ 130,00",
          "−R$ 210,00",
          "−R$ 80,00"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7e",
        "texto": "Em relação ao saldo de −R$ 130,00 no dia 21/03, quantos reais Renato deverá depositar para que o saldo fique em R$ 250,00 positivos?",
        "refVisual": true,
        "opcoes": [
          "R$ 380,00",
          "R$ 120,00",
          "R$ 250,00",
          "R$ 350,00"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8 (a, b, c)",
        "texto": "Quais são respectivamente os resultados das subtrações (a) (+12) − (+61), (b) (+95) − (−15) e (c) −25 − 34?",
        "refVisual": false,
        "opcoes": [
          "−49, +110 e −59",
          "+49, +80 e −59",
          "−49, +80 e −9",
          "−73, +110 e −59"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C02-MOD-10",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 2 — Operações com números inteiros (I)",
    "modulos": "Módulo 10",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulo 10",
    "tituloBloco": "Multiplicação de números inteiros",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 2 • Mód. 10 — Multiplicação de números inteiros",
    "questoes": [
      {
        "tag": "Ex. 6",
        "texto": "Quais são todos os pares de números inteiros (sem importar a ordem) cujo produto é igual a +6?",
        "refVisual": false,
        "opcoes": [
          "(1 e 6), (2 e 3), (−1 e −6) e (−2 e −3)",
          "Apenas (1 e 6) e (2 e 3)",
          "(1 e 6), (2 e 3), (−1 e 6) e (−2 e 3)",
          "Apenas (−1 e −6) e (−2 e −3)"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7",
        "texto": "Qual é o resultado da expressão (−7) · [(+3) + (−8)]?",
        "refVisual": false,
        "opcoes": [
          "+35",
          "−35",
          "+77",
          "−77"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8 (OBMEP)",
        "texto": "(OBMEP) Calcule o valor de 1997 + 2004 + 2996 + 4003:",
        "refVisual": false,
        "opcoes": [
          "10 000",
          "11 000",
          "10 900",
          "12 000",
          "13 000"
        ],
        "correta": 1
      }
    ]
  },
  {
    "codigo": "7L01-C03-MOD-11-12",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 3 — Operações com números inteiros (II)",
    "modulos": "Módulos 11 e 12",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 11 e 12",
    "tituloBloco": "Divisão de números inteiros",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 3 • Mód. 11 e 12 — Divisão de números inteiros",
    "questoes": [
      {
        "tag": "Ex. 4a",
        "texto": "Em uma divisão exata, o quociente é −15. Qual será o divisor caso o dividendo seja +450?",
        "refVisual": false,
        "opcoes": [
          "−30",
          "+30",
          "−45",
          "+45"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 4b",
        "texto": "Em uma divisão exata com quociente −15, qual será o dividendo caso o divisor seja −18?",
        "refVisual": false,
        "opcoes": [
          "+270",
          "−270",
          "+180",
          "−180"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 5a e 5b",
        "texto": "Quais números completam corretamente (a) ___ ÷ (−5) = −19 e (b) (−145) ÷ ___ = +29?",
        "refVisual": false,
        "opcoes": [
          "+95 e −5",
          "−95 e +5",
          "+95 e +5",
          "−95 e −5"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C03-MOD-13-14",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 3 — Operações com números inteiros (II)",
    "modulos": "Módulos 13 e 14",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 13 e 14",
    "tituloBloco": "Potenciação de números inteiros",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 3 • Mód. 13 e 14 — Potenciação de números inteiros",
    "questoes": [
      {
        "tag": "Ex. 7a e 7b",
        "texto": "Calcule respectivamente (a) o quadrado de menos cinco e (b) o cubo de menos quatro:",
        "refVisual": false,
        "opcoes": [
          "+25 e −64",
          "−25 e −64",
          "+25 e +64",
          "−10 e −12"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8",
        "texto": "Entre as igualdades (a) 5³=+125, (b) −5²=−25, (c) (−3)⁴=−81, (d) (+3)³=−27, (e) −4²=+16 e (f) (−6)³=−216, quais são os TRÊS itens incorretos?",
        "refVisual": false,
        "opcoes": [
          "c, d e e",
          "a, b e e",
          "b, c e e",
          "c, d e f"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C03-MOD-15",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 3 — Operações com números inteiros (II)",
    "modulos": "Módulo 15",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulo 15",
    "tituloBloco": "Raiz quadrada de um número inteiro",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 3 • Mód. 15 — Raiz quadrada de um número inteiro",
    "questoes": [
      {
        "tag": "Ex. 4 (a, b, c, d)",
        "texto": "Sobre (a) √81, (b) √(−81), (c) √324 e (d) √(−324) no conjunto ℤ, qual sequência está correta?",
        "refVisual": false,
        "opcoes": [
          "9, ∉ ℤ, 18 e ∉ ℤ",
          "9, −9, 18 e −18",
          "9, ∉ ℤ, 16 e ∉ ℤ",
          "8, ∉ ℤ, 18 e −18"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 5 (OBMEP)",
        "texto": "(OBMEP) Quanto vale 2⁶ + 2⁶ + 2⁶ + 2⁶ − 4⁴?",
        "refVisual": false,
        "opcoes": [
          "0",
          "2",
          "4",
          "4²",
          "4⁴"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C04-MOD-16-17",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 4 — Expressões, múltiplos e divisores",
    "modulos": "Módulos 16 e 17",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 16 e 17",
    "tituloBloco": "Expressões numéricas em ℤ",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 4 • Mód. 16 e 17 — Expressões numéricas em ℤ",
    "questoes": [
      {
        "tag": "Ex. 4",
        "texto": "Às 6h um frigorífico marcava −4 °C. Das 7h às 12h as variações foram: +2 °C, −6 °C, +2 °C, −8 °C, −3 °C e +9 °C. Qual era a temperatura às 12 horas?",
        "refVisual": true,
        "opcoes": [
          "−8 °C",
          "−4 °C",
          "+8 °C",
          "−12 °C"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C04-MOD-18-19",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 4 — Expressões, múltiplos e divisores",
    "modulos": "Módulos 18 e 19",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 18 e 19",
    "tituloBloco": "Múltiplos e divisores",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 4 • Mód. 18 e 19 — Múltiplos e divisores",
    "questoes": [
      {
        "tag": "Ex. 7",
        "texto": "Quantos são os múltiplos inteiros de 6 que variam estritamente no intervalo entre −30 e +30?",
        "refVisual": false,
        "opcoes": [
          "9 múltiplos",
          "8 múltiplos",
          "10 múltiplos",
          "11 múltiplos"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8",
        "texto": "Quais são os seis primeiros múltiplos comuns naturais de 2 e de 3?",
        "refVisual": false,
        "opcoes": [
          "0, 6, 12, 18, 24 e 30",
          "6, 12, 18, 24, 30 e 36",
          "0, 2, 3, 6, 12 e 18",
          "1, 6, 12, 18, 24 e 30"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 9",
        "texto": "Um estudante descobriu que 16 tem 5 divisores naturais e concluiu que 16 tem 10 divisores inteiros no total. Ele está correto?",
        "refVisual": false,
        "opcoes": [
          "Sim, pois além dos 5 positivos {1,2,4,8,16} entram os 5 negativos {−1,−2,−4,−8,−16}.",
          "Não, pois números negativos não podem ser divisores.",
          "Não, pois o zero também é divisor de 16.",
          "Sim, mas apenas 8 deles são pares."
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C04-MOD-20",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 4 — Expressões, múltiplos e divisores",
    "modulos": "Módulo 20",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulo 20",
    "tituloBloco": "Números primos e decomposição",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 4 • Mód. 20 — Números primos e decomposição",
    "questoes": [
      {
        "tag": "Ex. 5",
        "texto": "É correto afirmar que todo número primo tem quatro divisores inteiros diferentes entre si?",
        "refVisual": false,
        "opcoes": [
          "Sim: em ℤ, um primo p tem os divisores {−p, −1, +1, +p}.",
          "Não: todo primo tem apenas 2 divisores em qualquer conjunto.",
          "Não: primos têm infinitos divisores inteiros.",
          "Sim, mas apenas para o número 2."
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 6",
        "texto": "Sem decompor o número 1 786 540, quais dois fatores primos certamente aparecerão em sua fatoração?",
        "refVisual": false,
        "opcoes": [
          "2 e 5 (pois termina em 0, sendo divisível por 10)",
          "3 e 7",
          "5 e 11",
          "3 e 13"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7 (OBMEP)",
        "texto": "(OBMEP) Colocando um par de parênteses na expressão 20 ÷ 2 + 3 × 6, qual é o MAIOR valor que se pode obter?",
        "refVisual": false,
        "opcoes": [
          "24",
          "28",
          "30",
          "78",
          "138"
        ],
        "correta": 3
      }
    ]
  },
  {
    "codigo": "7L01-C05-MOD-21-22",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 5 — MMC e MDC",
    "modulos": "Módulos 21 e 22",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 21 e 22",
    "tituloBloco": "Mínimo Múltiplo Comum (MMC)",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 5 • Mód. 21 e 22 — Mínimo Múltiplo Comum (MMC)",
    "questoes": [
      {
        "tag": "Ex. 5",
        "texto": "Qual é o MMC entre o maior número natural de 1 algarismo (9) e o maior número de 2 algarismos distintos (98)?",
        "refVisual": false,
        "opcoes": [
          "882",
          "891",
          "98",
          "441"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 6",
        "texto": "Se x e y são dois números primos diferentes entre si, o MMC(x, y) é sempre igual ao produto x · y?",
        "refVisual": false,
        "opcoes": [
          "Sim, pois primos distintos não compartilham fatores primos comuns além de 1.",
          "Não, pois o MMC é sempre a soma x + y.",
          "Só quando ambos são ímpares.",
          "Não, depende de qual é maior."
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7",
        "texto": "Qual é o resultado de MMC(6, 48)?",
        "refVisual": false,
        "opcoes": [
          "48",
          "6",
          "96",
          "288"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C05-MOD-23-24",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 5 — MMC e MDC",
    "modulos": "Módulos 23 e 24",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulos 23 e 24",
    "tituloBloco": "Máximo Divisor Comum (MDC)",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 5 • Mód. 23 e 24 — Máximo Divisor Comum (MDC)",
    "questoes": [
      {
        "tag": "Ex. 6",
        "texto": "Sendo A a maior potência de base 5 com dois algarismos (25) e B o maior múltiplo de 5 com dois algarismos (95), qual é o MDC(A, B)?",
        "refVisual": false,
        "opcoes": [
          "5",
          "15",
          "25",
          "1"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7",
        "texto": "Qual é o resultado de MDC(12, 24)?",
        "refVisual": false,
        "opcoes": [
          "12",
          "24",
          "6",
          "4"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L01-C05-MOD-25",
    "livro": 1,
    "componente": "Matemática",
    "capitulo": "Cap. 5 — MMC e MDC",
    "modulos": "Módulo 25",
    "referencia": "Livro 1 • O ser humano e o mundo • Matemática • Módulo 25",
    "tituloBloco": "Situações-problema com MMC e MDC",
    "tituloForm": "[CMAT • 7EF] L01 • Mat Cap. 5 • Mód. 25 — Situações-problema com MMC e MDC",
    "questoes": [
      {
        "tag": "Ex. 4",
        "texto": "Uma doceira fez 270 brigadeiros, 180 cajuzinhos e 216 beijinhos e quer embalá-los em caixas idênticas, sem sobra e sem misturar sabores, com a maior quantidade possível por caixa. Quantos doces vão em cada embalagem?",
        "refVisual": false,
        "opcoes": [
          "18 doces (15, 10 e 12 caixas respectivamente)",
          "9 doces",
          "36 doces",
          "12 doces"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 5",
        "texto": "As duas engrenagens da figura do livro possuem 14 dentes (esquerda) e 12 dentes (direita). Quantas voltas completas, no mínimo, cada uma deve dar para o ponto vermelho se encontrar novamente?",
        "refVisual": true,
        "opcoes": [
          "6 voltas (14 dentes) e 7 voltas (12 dentes)",
          "7 voltas e 6 voltas",
          "12 voltas e 14 voltas",
          "3 voltas e 4 voltas"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 6 (CANGURU)",
        "texto": "(CANGURU) Quatro cestas contêm 1, 4, 6 e 9 maçãs. Pelo menos quantas maçãs devem ser transferidas entre as cestas para que todas fiquem com a mesma quantidade?",
        "refVisual": false,
        "opcoes": [
          "3",
          "4",
          "5",
          "6",
          "7"
        ],
        "correta": 2
      }
    ]
  },
  {
    "codigo": "7L02-C07-MOD-31-32",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 7 — Números racionais (II)",
    "modulos": "Módulos 31 e 32",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulos 31 e 32",
    "tituloBloco": "Multiplicação de números racionais",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 7 • Mód. 31 e 32 — Multiplicação de números racionais",
    "questoes": [
      {
        "tag": "Ex. 7",
        "texto": "Determine o inverso do oposto de 3/8:",
        "refVisual": false,
        "opcoes": [
          "−8/3",
          "+8/3",
          "−3/8",
          "+3/8"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8",
        "texto": "Determine o oposto do inverso de −2/5:",
        "refVisual": false,
        "opcoes": [
          "+5/2",
          "−5/2",
          "+2/5",
          "−2/5"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L02-C07-MOD-33-34",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 7 — Números racionais (II)",
    "modulos": "Módulos 33 e 34",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulos 33 e 34",
    "tituloBloco": "Divisão de números racionais",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 7 • Mód. 33 e 34 — Divisão de números racionais",
    "questoes": [
      {
        "tag": "Ex. 6",
        "texto": "Qual é a fração irredutível que, multiplicada por 2/5, resulta em 6/7?",
        "refVisual": false,
        "opcoes": [
          "15/7",
          "12/35",
          "7/15",
          "30/7"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 7",
        "texto": "Qual é a fração irredutível que, dividida por 5/14, resulta em 21/25?",
        "refVisual": false,
        "opcoes": [
          "3/10",
          "10/3",
          "105/350 sem simplificar",
          "7/5"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L02-C07-MOD-35",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 7 — Números racionais (II)",
    "modulos": "Módulo 35",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulo 35",
    "tituloBloco": "Situações-problema com racionais (II)",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 7 • Mód. 35 — Situações-problema com racionais (II)",
    "questoes": [
      {
        "tag": "Ex. 4",
        "texto": "Um copo medidor indicava 2/3 de litro de óleo. Um cientista precisava utilizar a quarta parte dessa quantidade. Que fração de litro ele deve utilizar?",
        "refVisual": false,
        "opcoes": [
          "1/6",
          "1/4",
          "8/3",
          "3/7",
          "11/12"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 6 (OBMEP)",
        "texto": "(OBMEP) Marcos tem R$ 4,30 em moedas de 10 e 25 centavos. Dez dessas moedas são de 25 centavos. Quantas moedas de 10 centavos Marcos tem?",
        "refVisual": false,
        "opcoes": [
          "16",
          "18",
          "19",
          "20",
          "22"
        ],
        "correta": 1
      }
    ]
  },
  {
    "codigo": "7L02-C08-MOD-36-37",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 8 — Números racionais (III)",
    "modulos": "Módulos 36 e 37",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulos 36 e 37",
    "tituloBloco": "Fração de uma quantidade",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 8 • Mód. 36 e 37 — Fração de uma quantidade",
    "questoes": [
      {
        "tag": "Ex. 8a",
        "texto": "Quanto vale 5/8 de 56 kg?",
        "refVisual": false,
        "opcoes": [
          "35 kg",
          "40 kg",
          "28 kg",
          "21 kg"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8b",
        "texto": "Quanto vale 3/7 de 63 L?",
        "refVisual": false,
        "opcoes": [
          "27 L",
          "21 L",
          "36 L",
          "18 L"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8c",
        "texto": "Quanto vale 2/5 de 35 pessoas?",
        "refVisual": false,
        "opcoes": [
          "14 pessoas",
          "10 pessoas",
          "21 pessoas",
          "7 pessoas"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L02-C08-MOD-38-39",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 8 — Números racionais (III)",
    "modulos": "Módulos 38 e 39",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulos 38 e 39",
    "tituloBloco": "Potenciação de números racionais",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 8 • Mód. 38 e 39 — Potenciação de números racionais",
    "questoes": [
      {
        "tag": "Ex. 8a",
        "texto": "Calcule o valor de [(−1/5) · (+2/3)]²:",
        "refVisual": false,
        "opcoes": [
          "+4/225",
          "−4/225",
          "+2/15",
          "+4/15"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 8b",
        "texto": "Calcule o valor de [(−3/4) ÷ (−1/2)]²:",
        "refVisual": false,
        "opcoes": [
          "+9/4",
          "−9/4",
          "+9/64",
          "+3/2"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 9",
        "texto": "A expressão [(−1/2)³]² tem como número racional equivalente:",
        "refVisual": false,
        "opcoes": [
          "−1/12",
          "−1/64",
          "+1/64",
          "+1/512",
          "−1/512"
        ],
        "correta": 2
      }
    ]
  },
  {
    "codigo": "7L02-C08-MOD-40",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 8 — Números racionais (III)",
    "modulos": "Módulo 40",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulo 40",
    "tituloBloco": "Potência com expoente inteiro negativo",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 8 • Mód. 40 — Potência com expoente inteiro negativo",
    "questoes": [
      {
        "tag": "Ex. 4a",
        "texto": "Aplicando propriedades de potenciação, calcule (−2/5)⁻⁷ · (−2/5)⁵:",
        "refVisual": false,
        "opcoes": [
          "+25/4",
          "−25/4",
          "+4/25",
          "−4/25"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 4b",
        "texto": "Calcule [(−1/2)⁻²]²:",
        "refVisual": false,
        "opcoes": [
          "+16",
          "−16",
          "+1/16",
          "+8"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 4c",
        "texto": "Calcule (−3/7)⁹ ÷ (−3/7)¹¹:",
        "refVisual": false,
        "opcoes": [
          "+49/9",
          "−49/9",
          "+9/49",
          "−9/49"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 5",
        "texto": "Calculando corretamente a potência (−3/4)⁻³, obtém-se:",
        "refVisual": false,
        "opcoes": [
          "−12/9",
          "+9/12",
          "+64/27",
          "−27/64",
          "−64/27"
        ],
        "correta": 4
      }
    ]
  },
  {
    "codigo": "7L02-C09-MOD-41-42",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 9 — Números racionais (IV)",
    "modulos": "Módulos 41 e 42",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulos 41 e 42",
    "tituloBloco": "Notação científica",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 9 • Mód. 41 e 42 — Notação científica",
    "questoes": [
      {
        "tag": "Ex. 5",
        "texto": "Entre os números (a) 2,5·10¹², (b) 89·10⁸, (c) 0,02·10⁻¹⁶, (d) 1,23·10⁹ e (e) 5·10⁻⁵, quais estão corretamente escritos em notação científica?",
        "refVisual": false,
        "opcoes": [
          "Apenas a, d e e",
          "Apenas a e d",
          "Todos os cinco",
          "Apenas b e c"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L02-C09-MOD-43-44",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 9 — Números racionais (IV)",
    "modulos": "Módulos 43 e 44",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulos 43 e 44",
    "tituloBloco": "Radiciação de números racionais",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 9 • Mód. 43 e 44 — Radiciação de números racionais",
    "questoes": [
      {
        "tag": "Ex. 9a",
        "texto": "Um quadrado tem área igual a 36/49 cm². Qual é a medida do seu lado?",
        "refVisual": true,
        "opcoes": [
          "6/7 cm",
          "18/49 cm",
          "6/49 cm",
          "7/6 cm"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 9b",
        "texto": "Um quadrado tem área igual a 1/144 m². Qual é a medida do seu lado?",
        "refVisual": true,
        "opcoes": [
          "1/12 m",
          "1/72 m",
          "1/14 m",
          "12 m"
        ],
        "correta": 0
      }
    ]
  },
  {
    "codigo": "7L02-C09-MOD-45",
    "livro": 2,
    "componente": "Matemática",
    "capitulo": "Cap. 9 — Números racionais (IV)",
    "modulos": "Módulo 45",
    "referencia": "Livro 2 • Diversidade em foco • Matemática • Módulo 45",
    "tituloBloco": "Expressões numéricas com racionais",
    "tituloForm": "[CMAT • 7EF] L02 • Mat Cap. 9 • Mód. 45 — Expressões numéricas com racionais",
    "questoes": [
      {
        "tag": "Ex. 4",
        "texto": "Calcule o valor da expressão (−1/3)⁵ · (−1/3)⁻³ + (−1/3)⁷ ÷ (−1/3)⁹:",
        "refVisual": false,
        "opcoes": [
          "82/9",
          "80/9",
          "−82/9",
          "10/9"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 5",
        "texto": "Calcule o valor da expressão 4 − { 1/2 + (1/2)⁻¹ · [ 1/3 + (−1/3 − √(1/9)) ] }:",
        "refVisual": false,
        "opcoes": [
          "25/6",
          "23/6",
          "19/6",
          "5/6"
        ],
        "correta": 0
      },
      {
        "tag": "Ex. 6 (OBMEP)",
        "texto": "(OBMEP) Qual das expressões abaixo tem valor DIFERENTE de 15/4?",
        "refVisual": false,
        "opcoes": [
          "15 · (1/4)",
          "(15+15+15)/(4+4+4)",
          "3/4 + 3",
          "10/2 + 5/2",
          "(3/2) · (5/2)"
        ],
        "correta": 3
      }
    ]
  }
];
