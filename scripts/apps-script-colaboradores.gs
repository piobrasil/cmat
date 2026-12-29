/**
 * CMAT — Seção Colaboradores (Modo Híbrido: Pré-análise IA + Aprovação em 1 Clique)
 * Prof. Pedro Ivo Brasil
 *
 * O que este script faz:
 *  1. Recebe relatos de erros enviados pelos alunos no portal CMAT (POST acao="enviar").
 *  2. Roda pré-análise automática por baixo do pano (detecção de duplicata + Gemini API opcional)
 *     e grava na planilha "CMAT — Colaboradores" com status "Pendente".
 *  3. Na planilha, você só muda a coluna "Status" para "Aprovado" (1 clique).
 *  4. Automaticamente:
 *     - O aluno entra na Lista de Colaboradores pública (ex.: "Pedro B., 7º 1, 2026"),
 *       ordenada por quantidade de colaborações e com as datas de cada contribuição.
 *     - O Passaporte do aluno recebe +1.000 pts por colaboração aprovada.
 *  5. Expõe endpoint autenticado (?acao=pendentes_correcao&senha=cmat) para você puxar
 *     os erros aprovados localmente (via scripts/buscar_colaboracoes.py) e aplicar as
 *     correções no site automaticamente, marcando depois como "Corrigido".
 *
 * Como publicar (1 única vez):
 *  1. Acesse https://script.google.com e crie um "Novo projeto" (nome: "CMAT — Colaboradores").
 *  2. Cole todo este arquivo e salve.
 *  3. (Opcional para pré-análise com IA) Em Configurações do Projeto -> Propriedades de Script,
 *     adicione a chave GEMINI_API_KEY com sua chave da API Gemini (https://aistudio.google.com).
 *     Se não configurar, o modo híbrido funciona normalmente com triagem anti-duplicata + sua aprovação.
 *  4. Clique em "Implantar" -> "Nova implantação":
 *     - Tipo: "App da Web"
 *     - Executar como: "Eu"
 *     - Quem pode acessar: "Qualquer pessoa"
 *  5. Copie a URL (/exec) gerada e cole em URL_COLABORADORES no arquivo assets/js/cmat-colaboradores.js.
 */

var SENHA_PROFESSOR = 'cmat';
var PONTOS_POR_COLABORACAO = 1000;
var NOME_PLANILHA_COLAB = 'CMAT — Colaboradores';
var ABA_RELATOS = 'Relatos';
var ID_PLANILHA_COLAB = ''; // Opcional: se vazio, cria automaticamente no seu Drive

var MODELO_GEMINI = 'gemini-2.5-flash';

function responderJson_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function obterPlanilhaColab_() {
  var ativa = SpreadsheetApp.getActiveSpreadsheet();
  if (ativa) return ativa;

  var props = PropertiesService.getScriptProperties();
  var idSalvo = String(ID_PLANILHA_COLAB || props.getProperty('CMAT_COLAB_SHEET_ID') || '').trim();
  if (idSalvo) {
    try {
      return SpreadsheetApp.openById(idSalvo);
    } catch (e) {}
  }

  var criada = SpreadsheetApp.create(NOME_PLANILHA_COLAB);
  props.setProperty('CMAT_COLAB_SHEET_ID', criada.getId());
  Logger.log('Planilha CMAT Colaboradores criada: ' + criada.getUrl());
  return criada;
}

function garantirAbaRelatos_(ss) {
  var aba = ss.getSheetByName(ABA_RELATOS);
  if (!aba) {
    aba = ss.insertSheet(ABA_RELATOS);
  }
  if (aba.getLastRow() === 0) {
    var cab = [
      'ID',
      'Data_Envio',
      'Data_Curta',
      'Ano',
      'Nome_Completo',
      'Nome_Publico',
      'Turma',
      'Serie',
      'Pagina',
      'Tipo_Erro',
      'Descricao',
      'Codinome_Local',
      'Client_Id',
      'Parecer_IA',
      'Status',
      'Pontos',
      'Data_Aprovacao'
    ];
    aba.getRange(1, 1, 1, cab.length).setValues([cab]);
    aba.getRange(1, 1, 1, cab.length)
      .setFontWeight('bold')
      .setBackground('#1e293b')
      .setFontColor('#ffffff');
    aba.setFrozenRows(1);

    // Validação de lista suspensa na coluna Status (col 15 / O)
    var regraStatus = SpreadsheetApp.newDataValidation()
      .requireValueInList(['Pendente', 'Aprovado', 'Corrigido', 'Rejeitado'], true)
      .setAllowInvalid(false)
      .build();
    aba.getRange('O2:O1000').setDataValidation(regraStatus);
  }
  return aba;
}

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('🤝 CMAT • Colaboradores')
      .addItem('Preparar Aba de Relatos', 'prepararAbaRelatos')
      .addToUi();
  } catch (e) {}
}

function prepararAbaRelatos() {
  var ss = obterPlanilhaColab_();
  garantirAbaRelatos_(ss);
}

/**
 * Converte "Pedro Ivo Brasil" -> "Pedro B."
 */
function formatarNomePublico_(nomeCompleto) {
  var partes = String(nomeCompleto || '')
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .filter(function (p) { return p.length > 0; });

  if (!partes.length) return 'Aluno';
  var primeiro = partes[0];
  if (partes.length === 1) return primeiro;

  var ultimo = partes[partes.length - 1];
  var inicial = ultimo.charAt(0).toUpperCase();
  return primeiro + ' ' + inicial + '.';
}

function formatarDataCurta_(d) {
  var tz = Session.getScriptTimeZone() || 'America/Sao_Paulo';
  return Utilities.formatDate(d, tz, 'dd/MM/yyyy');
}

function normalizarTxt_(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * Pré-análise híbrida: detecta duplicata e, se GEMINI_API_KEY estiver configurada
 * nas Propriedades de Script, solicita parecer curto ao Gemini.
 */
function analisarRelatoHibrido_(aba, dados) {
  var linhas = aba.getDataRange().getValues();
  var pagNorm = normalizarTxt_(dados.pagina);
  var tipoNorm = normalizarTxt_(dados.tipoErro);
  var descNorm = normalizarTxt_(dados.descricao);

  for (var i = 1; i < linhas.length; i++) {
    var st = String(linhas[i][14] || '').trim();
    if (st === 'Rejeitado') continue;
    var pExist = normalizarTxt_(linhas[i][8]);
    var tExist = normalizarTxt_(linhas[i][9]);
    var dExist = normalizarTxt_(linhas[i][10]);
    if (pExist === pagNorm && tExist === tipoNorm && dExist === descNorm) {
      return 'Possível duplicata (já relatado em ' + linhas[i][2] + ')';
    }
  }

  var apiKey = String(PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY') || '').trim();
  if (!apiKey) {
    return 'Aguardando revisão do professor';
  }

  try {
    var prompt =
      'Você é revisor técnico de um portal escolar de Matemática (CMAT, 6º ao 9º ano).\n' +
      'Um aluno reportou o seguinte possível erro:\n' +
      '- Série: ' + dados.serie + '\n' +
      '- Página: ' + dados.pagina + '\n' +
      '- Tipo: ' + dados.tipoErro + '\n' +
      '- Descrição: ' + dados.descricao + '\n\n' +
      'Classifique em UMA única frase curta (máximo 140 caracteres) iniciando exatamente com ' +
      '"Provavelmente procedente:", "Requer revisão:" ou "Provavelmente improcedente:". ' +
      'Seja rigoroso contra relatos vazios, genéricos ou brincadeiras.';

    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
      encodeURIComponent(MODELO_GEMINI) + ':generateContent?key=' + encodeURIComponent(apiKey);

    var resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      muteHttpExceptions: true,
      payload: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 120 }
      })
    });

    if (resp.getResponseCode() === 200) {
      var json = JSON.parse(resp.getContentText());
      var texto = json &&
        json.candidates &&
        json.candidates[0] &&
        json.candidates[0].content &&
        json.candidates[0].content.parts &&
        json.candidates[0].content.parts[0] &&
        json.candidates[0].content.parts[0].text;
      if (texto) {
        return String(texto).replace(/\s+/g, ' ').trim().slice(0, 220);
      }
    }
  } catch (err) {
    Logger.log('Aviso pré-análise Gemini: ' + err);
  }

  return 'Aguardando revisão do professor';
}

function montarListaPublica_(aba, clientId) {
  var linhas = aba.getDataRange().getValues();
  var mapa = {};
  var minhasAprovadas = 0;

  for (var i = 1; i < linhas.length; i++) {
    var status = String(linhas[i][14] || '').trim();
    if (status !== 'Aprovado' && status !== 'Corrigido') continue;

    var dataCurta = String(linhas[i][2] || '').trim();
    var ano = String(linhas[i][3] || '').trim();
    var nomePub = String(linhas[i][5] || '').trim() || formatarNomePublico_(linhas[i][4]);
    var turma = String(linhas[i][6] || '').trim();
    var cid = String(linhas[i][12] || '').trim();

    if (clientId && cid && cid === clientId) {
      minhasAprovadas += 1;
    }

    var chave = normalizarTxt_(nomePub + '|' + turma + '|' + ano);
    if (!mapa[chave]) {
      mapa[chave] = {
        nomePublico: nomePub,
        turma: turma,
        ano: ano,
        rotulo: nomePub + ', ' + turma + ', ' + ano,
        quantidade: 0,
        datas: [],
        ultimoTs: 0
      };
    }

    mapa[chave].quantidade += 1;
    if (dataCurta && mapa[chave].datas.indexOf(dataCurta) === -1) {
      mapa[chave].datas.push(dataCurta);
    }
    var dt = linhas[i][1] instanceof Date ? linhas[i][1].getTime() : i;
    if (dt > mapa[chave].ultimoTs) mapa[chave].ultimoTs = dt;
  }

  var lista = Object.keys(mapa).map(function (k) {
    return mapa[k];
  });

  lista.sort(function (a, b) {
    if (b.quantidade !== a.quantidade) return b.quantidade - a.quantidade;
    return b.ultimoTs - a.ultimoTs;
  });

  return {
    colaboradores: lista,
    minhas_aprovadas: minhasAprovadas,
    pontos_por_colaboracao: PONTOS_POR_COLABORACAO
  };
}

function listarPendentesCorrecao_(aba) {
  var linhas = aba.getDataRange().getValues();
  var itens = [];
  for (var i = 1; i < linhas.length; i++) {
    var status = String(linhas[i][14] || '').trim();
    if (status !== 'Aprovado') continue;
    itens.push({
      id: String(linhas[i][0] || ''),
      data: String(linhas[i][2] || ''),
      nome_publico: String(linhas[i][5] || ''),
      turma: String(linhas[i][6] || ''),
      serie: String(linhas[i][7] || ''),
      pagina: String(linhas[i][8] || ''),
      tipo_erro: String(linhas[i][9] || ''),
      descricao: String(linhas[i][10] || ''),
      parecer_ia: String(linhas[i][13] || '')
    });
  }
  return itens;
}

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};
    var acao = String(params.acao || 'listar').trim();
    var ss = obterPlanilhaColab_();
    var aba = garantirAbaRelatos_(ss);

    if (acao === 'pendentes_correcao') {
      var senha = String(params.senha || '').trim().toLowerCase();
      if (!senha || senha !== String(SENHA_PROFESSOR).trim().toLowerCase()) {
        return responderJson_({ ok: false, erro: 'Senha incorreta.' });
      }
      return responderJson_({
        ok: true,
        pendentes: listarPendentesCorrecao_(aba)
      });
    }

    var clientId = String(params.client_id || '').trim();
    var res = montarListaPublica_(aba, clientId);
    return responderJson_({
      ok: true,
      colaboradores: res.colaboradores,
      minhas_aprovadas: res.minhas_aprovadas,
      pontos_por_colaboracao: res.pontos_por_colaboracao
    });
  } catch (err) {
    return responderJson_({ ok: false, erro: 'Falha ao consultar colaboradores.' });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var corpo = (e && e.postData && e.postData.contents) ? JSON.parse(e.postData.contents) : {};
    var acao = String(corpo.acao || 'enviar').trim();
    var ss = obterPlanilhaColab_();
    var aba = garantirAbaRelatos_(ss);

    if (acao === 'marcar_corrigido') {
      var senha = String(corpo.senha || '').trim().toLowerCase();
      if (!senha || senha !== String(SENHA_PROFESSOR).trim().toLowerCase()) {
        return responderJson_({ ok: false, erro: 'Senha incorreta.' });
      }
      var alvoId = String(corpo.id || '').trim();
      var linhas = aba.getDataRange().getValues();
      for (var i = 1; i < linhas.length; i++) {
        if (String(linhas[i][0] || '').trim() === alvoId) {
          aba.getRange(i + 1, 15).setValue('Corrigido');
          return responderJson_({ ok: true, id: alvoId, status: 'Corrigido' });
        }
      }
      return responderJson_({ ok: false, erro: 'Relato não encontrado.' });
    }

    var nomeCompleto = String(corpo.nome_completo || '').trim();
    var turma = String(corpo.turma || '').trim();
    var tipoErro = String(corpo.tipo_erro || '').trim();
    var descricao = String(corpo.descricao || '').trim();
    var serie = String(corpo.serie || '').trim();
    var pagina = String(corpo.pagina || '').trim();
    var codinome = String(corpo.codinome || '').trim();
    var clientId = String(corpo.client_id || '').trim();

    if (nomeCompleto.length < 3 || !turma || !tipoErro || descricao.length < 10) {
      return responderJson_({ ok: false, erro: 'Preencha todos os campos com uma descrição clara do erro.' });
    }

    var agora = new Date();
    var dataCurta = formatarDataCurta_(agora);
    var ano = String(agora.getFullYear());
    var nomePublico = formatarNomePublico_(nomeCompleto);
    var id = 'COL-' + Utilities.formatDate(agora, 'GMT-3', 'yyyyMMdd-HHmmss') + '-' + Math.floor(100 + Math.random() * 900);

    var parecer = analisarRelatoHibrido_(aba, {
      serie: serie,
      pagina: pagina,
      tipoErro: tipoErro,
      descricao: descricao
    });

    aba.appendRow([
      id,
      agora,
      dataCurta,
      ano,
      nomeCompleto,
      nomePublico,
      turma,
      serie,
      pagina,
      tipoErro,
      descricao,
      codinome,
      clientId,
      parecer,
      'Pendente',
      PONTOS_POR_COLABORACAO,
      ''
    ]);

    return responderJson_({
      ok: true,
      id: id,
      status: 'Pendente',
      parecer: parecer,
      nome_publico: nomePublico + ', ' + turma + ', ' + ano
    });
  } catch (err) {
    return responderJson_({ ok: false, erro: 'Erro ao registrar relato.' });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}
