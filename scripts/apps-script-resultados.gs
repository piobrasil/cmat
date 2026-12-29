/**
 * =========================================================================
 * CMAT — Modelo de Google Apps Script para Leitura das Respostas do Forms
 * =========================================================================
 * COMO USAR QUANDO CONECTAR A PLANILHA REAL DO GOOGLE SALA DE AULA:
 * 1. Abra a Planilha Google vinculada ao Formulário da tarefa.
 * 2. Vá em Extensões → Apps Script e cole este código.
 * 3. Ajuste abaixo o GABARITO_MAP com os textos exatos das alternativas do Forms.
 * 4. Clique em Implantar → Nova implantação → App da Web:
 *    - Executar como: Eu
 *    - Quem tem acesso: Qualquer pessoa
 *    Copie a URL gerada e coloque no atributo data-endpoint="..." do botão
 *    #btn-resultados-tarefa na página do módulo correspondente.
 *
 * OBS.: O script lê automaticamente a linha de cabeçalho da planilha:
 * - Identifica as colunas "Nome completo" e "Turma" mesmo se mudarem de ordem;
 * - Extrai a referência da apostila entre colchetes (ex.: [Ex. Proposto 9d])
 *   para que o painel aponte sempre para o exercício exato da apostila,
 *   mesmo quando o Formulário pular ou reordenar questões.
 * =========================================================================
 */

var SENHA_PROFESSOR = 'cmat';
var NOME_ABA = 'Respostas ao formulário 1';

// Padrão observado no Formulário real dos Módulos 22 e 23:
var COL_CARIMBO_PADRAO = 0;           // Coluna A: Carimbo de data/hora
var COL_ALUNO_PADRAO = 1;             // Coluna B: Nome completo
var COL_TURMA_PADRAO = 2;             // Coluna C: Turma (ex.: "9º 1", "8º 1", "7º 1")
var COL_PRIMEIRA_QUESTAO_PADRAO = 3;  // Coluna D em diante: questões do Forms

// Configurado exatamente conforme o Formulário Google real:
// [CMAT • 9EF] L02 • C02 • M22-23 — Tarefa: Notação científica
var GABARITO_MAP = [
  {
    id: 'Q1',
    referencia: 'Ex. Proposto 9a',
    tema: '(6,1 · 10⁸) + (1,75 · 10⁸)',
    gabarito: '7,85 · 10⁸',
    opcoes: ['7,85 · 10⁸', '7,85 · 10¹⁶', '78,5 · 10⁸', '4,35 · 10⁸', '7,85 · 10⁷']
  },
  {
    id: 'Q2',
    referencia: 'Ex. Proposto 9b',
    tema: '(9,3 · 10⁻⁹) – (6,9 · 10⁻⁹)',
    gabarito: '2,4 · 10⁻⁹',
    opcoes: ['2,4 · 10⁻⁹', '2,4 · 10⁻¹⁸', '2,4 · 10⁰', '3,4 · 10⁻⁹', '2,4 · 10⁻⁸']
  },
  {
    id: 'Q3',
    referencia: 'Ex. Proposto 9c',
    tema: '(2,9 · 10⁹) · (3 · 10⁻⁵)',
    gabarito: '8,7 · 10⁴',
    opcoes: ['8,7 · 10⁴', '8,7 · 10¹⁴', '8,7 · 10⁻⁴⁵', '5,9 · 10⁴', '8,7 · 10⁻⁴']
  },
  {
    id: 'Q4',
    referencia: 'Ex. Proposto 9d',
    tema: '(6,39 · 10⁻⁵) ÷ (3 · 10⁻⁴)',
    gabarito: '2,13 · 10⁻¹',
    opcoes: ['2,13 · 10⁻¹', '2,13 · 10⁻⁹', '2,13 · 10¹', '3,39 · 10⁻¹', '2,13 · 10⁻²']
  },
  {
    id: 'Q5',
    referencia: 'Ex. Proposto 10',
    tema: 'Distância de 6 bilhões de km (Voyager 1)',
    gabarito: '6 · 10⁹ km',
    opcoes: ['6 · 10⁶ km', '6 · 10⁹ km', '6 · 10⁻⁹ km', '2,43 · 10⁸ km', '2,43 · 10¹¹ km']
  }
];

function extrairReferenciaCabecalho_(cabecalho, fallback) {
  var texto = String(cabecalho || '');
  var match = texto.match(/\[([^\]]+)\]/);
  if (match && match[1]) {
    return match[1].split('—')[0].trim();
  }
  return fallback;
}

function detectarColunas_(cabecalho) {
  var colCarimbo = COL_CARIMBO_PADRAO;
  var colAluno = COL_ALUNO_PADRAO;
  var colTurma = COL_TURMA_PADRAO;
  var colsQuestoes = [];

  for (var c = 0; c < cabecalho.length; c++) {
    var h = String(cabecalho[c] || '').trim();
    var lower = h.toLowerCase();
    if (lower.indexOf('carimbo') !== -1 || lower.indexOf('timestamp') !== -1) {
      colCarimbo = c;
    } else if (lower.indexOf('nome') !== -1) {
      colAluno = c;
    } else if (lower.indexOf('turma') !== -1) {
      colTurma = c;
    } else if (h) {
      colsQuestoes.push(c);
    }
  }

  return {
    carimbo: colCarimbo,
    aluno: colAluno,
    turma: colTurma,
    questoes: colsQuestoes
  };
}

function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var senhaInformada = String(params.senha || '').trim().toLowerCase();

  if (senhaInformada !== SENHA_PROFESSOR) {
    return responderJson_({ ok: false, erro: 'Senha inválida' });
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var aba = ss.getSheetByName(NOME_ABA) || ss.getSheets()[0];
  var linhas = aba.getDataRange().getValues();
  var cabecalho = linhas.length > 0 ? linhas[0] : [];
  var cols = detectarColunas_(cabecalho);

  var questoesSaida = [];
  for (var q = 0; q < GABARITO_MAP.length; q++) {
    var item = GABARITO_MAP[q];
    var colIdx = q < cols.questoes.length ? cols.questoes[q] : (COL_PRIMEIRA_QUESTAO_PADRAO + q);
    var refCabecalho = extrairReferenciaCabecalho_(cabecalho[colIdx], item.referencia || item.id);
    questoesSaida.push({
      id: item.id,
      referencia: refCabecalho,
      tema: item.tema,
      gabarito: item.gabarito,
      opcoes: item.opcoes
    });
  }

  var entregas = [];
  for (var i = 1; i < linhas.length; i++) {
    var row = linhas[i];
    var aluno = String(row[cols.aluno] || '').trim();
    if (!aluno) continue;

    var carimboBruto = row[cols.carimbo];
    var carimboStr = carimboBruto instanceof Date
      ? Utilities.formatDate(carimboBruto, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss')
      : String(carimboBruto || '');

    var respostas = {};
    for (var qIdx = 0; qIdx < questoesSaida.length; qIdx++) {
      var qInfo = questoesSaida[qIdx];
      var cIdx = qIdx < cols.questoes.length ? cols.questoes[qIdx] : (COL_PRIMEIRA_QUESTAO_PADRAO + qIdx);
      respostas[qInfo.id] = String(row[cIdx] || '').trim();
    }

    entregas.push({
      carimbo: carimboStr,
      turma: String(row[cols.turma] || '').trim(),
      aluno: aluno,
      respostas: respostas
    });
  }

  return responderJson_({
    ok: true,
    simulado: false,
    atividade: String(params.atividade || '9ef-l02-mod-22-23'),
    titulo: ss.getName(),
    fonte: 'Google Planilhas (ao vivo)',
    questoes: questoesSaida,
    entregas: entregas
  });
}

function responderJson_(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}
