/**
 * CMAT — Ranking TOP 5 + Chave Única Permanente de Passaporte (Google Apps Script)
 *
 * Planilha vinculada (aba "Passaportes" criada automaticamente):
 *   ID: 1E7pArCK3ILKlqq7XeqxO-P3-b_wlGgWjjFvrJx5FHgE
 *
 * Para atualizar a implantação mantendo a MESMA URL (/exec):
 * 1. Abra seu projeto em https://script.google.com/home/projects/1vQK5EhO71arAsO76bx1tqwVAGMQbLxe0ZXkQLKm6JISJgeXs0DIYUa7R/edit
 * 2. Substitua todo o código por este arquivo e salve (Ctrl+S / Cmd+S).
 * 3. Clique em "Implantar" -> "Gerenciar implantações" -> ícone de lápis (Editar).
 * 4. Em "Versão", escolha "Nova versão" e clique em "Implantar".
 *    (Na primeira vez após salvar, autorize o acesso à Planilha Google quando solicitado.)
 */

const SPREADSHEET_ID = '1E7pArCK3ILKlqq7XeqxO-P3-b_wlGgWjjFvrJx5FHgE';

const TITULOS_VALIDOS = [
  'Explorador', 'Piloto', 'Mestre', 'Guardião', 'Estrategista', 'Navegador',
  'Pioneiro', 'Viajante', 'Engenheiro', 'Alquimista', 'Sentinela', 'Cientista'
];

const SOBRENOMES_VALIDOS = [
  'de Pitágoras', 'da Parábola', 'Áureo', 'do Vetor', 'Estelar', 'de Tales',
  'dos Reais', 'da Potência', 'do Radiano', 'do Infinito', 'de Euclides', 'da Órbita'
];

// Turmas ativas em 2027 (7º, 8º e 9º Anos). Para 2028, basta incluir '9º 2' se necessário.
const TURMAS_VALIDAS = ['9º 1', '8º 1', '8º 2', '7º 1', '7º 2'];

const REGEX_CHAVE_PASSAPORTE = /^CMAT-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;

const CHAVES_BACKUP_EXTRAS = [
  'cmat_easter_eggs_v1',
  'cmat_easter_eggs_8ano_v1',
  'cmat_easter_eggs_7ano_v1',
  'cmat_sinal_fantasma_v1',
  'cmat_vila_brisa_v1',
  'cmat_arquivo9_v1',
  'cmat_caderno_erros_7ano_v1',
  'cmat_caderno_erros_8ano_v1',
  'cmat_caderno_erros_9ano_v1'
];

function responderJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function obterPlanilha() {
  if (SPREADSHEET_ID) {
    try {
      return SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (e) {}
  }
  try {
    return SpreadsheetApp.getActiveSpreadsheet();
  } catch (e) {
    return null;
  }
}

function obterAbaPassaportes(ss) {
  if (!ss) return null;
  let aba = ss.getSheetByName('Passaportes');
  if (!aba) {
    aba = ss.insertSheet('Passaportes');
    aba.appendRow(['Chave', 'Codinome', 'Turma', 'Avatar', 'Cor', 'Estrelas', 'AtualizadoEm', 'DadosJSON']);
    aba.setFrozenRows(1);
  }
  return aba;
}

function chaveEhValida(chave) {
  return REGEX_CHAVE_PASSAPORTE.test(String(chave || '').trim().toUpperCase());
}

function gerarHashChave(chave) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(chave || '').trim().toUpperCase());
  let hex = '';
  for (let i = 0; i < 8; i++) {
    const b = (bytes[i] < 0 ? bytes[i] + 256 : bytes[i]).toString(16);
    hex += (b.length === 1 ? '0' : '') + b;
  }
  return 'h_' + hex;
}

function sanitizarParaPublico(lista) {
  return (lista || []).map(item => {
    const copia = Object.assign({}, item);
    delete copia.cid;
    return copia;
  });
}

function codinomeEhValido(nome) {
  const partes = String(nome || '').trim();
  return TITULOS_VALIDOS.some(t =>
    SOBRENOMES_VALIDOS.some(s => (t + ' ' + s) === partes)
  );
}

function contarEstrelas(progresso) {
  if (!progresso || typeof progresso !== 'object') return 0;
  let soma = 0;
  Object.keys(progresso).forEach(k => {
    soma += Number((progresso[k] && progresso[k].estrelas) || 0);
  });
  return soma;
}

function ordenarRanking(lista) {
  const mapa = {};
  (lista || []).forEach(item => {
    const chave = item.cid ? ('cid|' + item.cid) : (item.nome + '|' + item.turma);
    const prev = mapa[chave];
    if (!prev || item.pontos > prev.pontos || (item.pontos === prev.pontos && item.acertos > prev.acertos)) {
      mapa[chave] = item;
    } else if (prev && item.cid && item.ts >= prev.ts) {
      // Mantém melhor pontuação, mas atualiza nome/turma/avatar/cor se mais recente
      prev.nome = item.nome;
      prev.turma = item.turma;
      prev.skin = item.skin;
      prev.cor = item.cor;
    }
  });
  return Object.keys(mapa)
    .map(k => mapa[k])
    .sort((a, b) => (b.pontos - a.pontos) || (b.acertos - a.acertos) || (b.ts - a.ts))
    .slice(0, 100);
}

function atualizarPerfilNosRankings(cid, novoNome, novaTurma, novaSkin, novaCor) {
  if (!cid || !codinomeEhValido(novoNome)) return 0;
  const props = PropertiesService.getScriptProperties();
  const allProps = props.getProperties();
  let atualizados = 0;

  Object.keys(allProps).forEach(propKey => {
    if (propKey.indexOf('TOP5_') !== 0) return;
    let lista;
    try {
      lista = JSON.parse(allProps[propKey]);
    } catch (e) {
      return;
    }
    if (!Array.isArray(lista)) return;

    let mudou = false;
    lista.forEach(item => {
      if (item && item.cid === cid) {
        if (item.nome !== novoNome || item.turma !== novaTurma || item.skin !== novaSkin || item.cor !== novaCor) {
          item.nome = novoNome;
          item.turma = novaTurma;
          item.skin = novaSkin;
          item.cor = novaCor;
          mudou = true;
          atualizados++;
        }
      }
    });

    if (mudou) {
      const ranking = ordenarRanking(lista);
      props.setProperty(propKey, JSON.stringify(ranking));
    }
  });

  return atualizados;
}

function buscarPassaporte(chaveBruta) {
  const chave = String(chaveBruta || '').trim().toUpperCase();
  if (!chaveEhValida(chave)) {
    return responderJson({ ok: false, erro: 'Formato de chave inválido. Use o padrão CMAT-XXXX-XXXX.' });
  }
  const ss = obterPlanilha();
  const aba = obterAbaPassaportes(ss);
  if (!aba) {
    return responderJson({ ok: false, erro: 'Planilha de Passaportes não disponível.' });
  }
  const ultimaLinha = aba.getLastRow();
  if (ultimaLinha < 2) {
    return responderJson({ ok: false, erro: 'Chave não encontrada. Confira se digitou corretamente.' });
  }
  const valores = aba.getRange(2, 1, ultimaLinha - 1, 8).getValues();
  for (let i = 0; i < valores.length; i++) {
    if (String(valores[i][0] || '').trim().toUpperCase() === chave) {
      let dados = {};
      try { dados = JSON.parse(String(valores[i][7] || '{}')); } catch (e) {}
      return responderJson({
        ok: true,
        chave: chave,
        atualizadoEm: String(valores[i][6] || ''),
        dados: dados
      });
    }
  }
  return responderJson({ ok: false, erro: 'Chave não encontrada. Confira se digitou corretamente.' });
}

function limitePontosAtividade(atividadeId) {
  const id = String(atividadeId || '').trim();
  if (id === 'jogo-grupo-02') return 9000;
  if (/^jogo-grupo-0[13456]$/.test(id)) return 5100;
  if (/^jogo-grupo-(0[789]|1[012])$/.test(id)) return 3600;
  return 1850;
}

function calcularMaxEstrelas(acertos, total) {
  if (total <= 0) return 0;
  if (acertos >= total) return 3;
  if (acertos >= Math.ceil(total * 0.75)) return 2;
  if (acertos >= Math.ceil(total * 0.5)) return 1;
  return 0;
}

function sanitizarItemProgresso(atividadeId, item) {
  if (!item || typeof item !== 'object') return null;
  const total = Math.max(1, Math.min(20, Math.round(Number(item.total || 8))));
  const melhorAcertos = Math.max(0, Math.min(total, Math.round(Number(item.melhorAcertos || 0))));
  const maxEst = calcularMaxEstrelas(melhorAcertos, total);
  const estrelas = Math.max(0, Math.min(maxEst, Math.round(Number(item.estrelas || 0))));
  const melhorPts = Math.max(0, Math.min(limitePontosAtividade(atividadeId), Math.round(Number(item.melhorPts || 0))));
  return {
    estrelas: estrelas,
    melhorPts: melhorPts,
    melhorAcertos: melhorAcertos,
    total: total
  };
}

function mesclarProgresso(antigo, novo) {
  const out = {};
  const a = (antigo && typeof antigo === 'object') ? antigo : {};
  const n = (novo && typeof novo === 'object') ? novo : {};
  Object.keys(a).concat(Object.keys(n)).forEach(id => {
    if (!id || id === 'undefined' || id === 'null' || out[id]) return;
    const ra = sanitizarItemProgresso(id, a[id]);
    const rn = sanitizarItemProgresso(id, n[id]);
    if (ra && !rn) { out[id] = ra; return; }
    if (!ra && rn) { out[id] = rn; return; }
    if (!ra && !rn) return;
    const total = Math.max(ra.total, rn.total);
    const melhorAcertos = Math.min(total, Math.max(ra.melhorAcertos, rn.melhorAcertos));
    const maxEst = calcularMaxEstrelas(melhorAcertos, total);
    out[id] = {
      estrelas: Math.min(maxEst, Math.max(ra.estrelas, rn.estrelas)),
      melhorPts: Math.min(limitePontosAtividade(id), Math.max(ra.melhorPts, rn.melhorPts)),
      melhorAcertos: melhorAcertos,
      total: total
    };
  });
  return out;
}

function unirArraysSemDuplicar(arrA, arrB) {
  const vistos = {};
  const res = [];
  (Array.isArray(arrA) ? arrA : []).concat(Array.isArray(arrB) ? arrB : []).forEach(v => {
    const chave = typeof v === 'object' ? JSON.stringify(v) : String(v);
    if (!vistos[chave]) {
      vistos[chave] = true;
      res.push(v);
    }
  });
  return res;
}

function mesclarObjGenerico(antigo, novo) {
  const a = (antigo && typeof antigo === 'object') ? antigo : {};
  const n = (novo && typeof novo === 'object') ? novo : {};
  const out = Object.assign({}, a);
  Object.keys(n).forEach(k => {
    const va = a[k];
    const vn = n[k];
    if (va === undefined || va === null) {
      out[k] = vn;
    } else if (Array.isArray(va) && Array.isArray(vn)) {
      out[k] = unirArraysSemDuplicar(va, vn);
    } else if (typeof va === 'number' && typeof vn === 'number') {
      out[k] = Math.max(va, vn);
    } else if (typeof va === 'boolean' && typeof vn === 'boolean') {
      out[k] = va || vn;
    } else if (typeof va === 'object' && typeof vn === 'object' && !Array.isArray(va) && !Array.isArray(vn)) {
      out[k] = mesclarObjGenerico(va, vn);
    } else {
      out[k] = vn;
    }
  });
  return out;
}

function mesclarExtras(antigos, novos) {
  const a = (antigos && typeof antigos === 'object') ? antigos : {};
  const n = (novos && typeof novos === 'object') ? novos : {};
  const out = {};
  CHAVES_BACKUP_EXTRAS.forEach(k => {
    const oa = (a[k] && typeof a[k] === 'object') ? a[k] : null;
    const on = (n[k] && typeof n[k] === 'object') ? n[k] : null;
    if (oa && on) {
      out[k] = mesclarObjGenerico(oa, on);
    } else if (oa) {
      out[k] = oa;
    } else if (on) {
      out[k] = on;
    }
  });
  return out;
}

function salvarPassaporte(corpo) {
  const chave = String(corpo.chave || '').trim().toUpperCase();
  if (!chaveEhValida(chave)) {
    return responderJson({ ok: false, erro: 'Chave de Passaporte inválida.' });
  }
  const dados = corpo.dados && typeof corpo.dados === 'object' ? corpo.dados : {};
  const t = parseInt(dados.t, 10);
  const s = parseInt(dados.s, 10);
  const idxT = (!isNaN(t) && t >= 0 && t < TITULOS_VALIDOS.length) ? t : 0;
  const idxS = (!isNaN(s) && s >= 0 && s < SOBRENOMES_VALIDOS.length) ? s : 0;
  const codinome = TITULOS_VALIDOS[idxT] + ' ' + SOBRENOMES_VALIDOS[idxS];
  const turma = TURMAS_VALIDAS.indexOf(dados.u) !== -1 ? dados.u : '9º 1';
  const skin = String(dados.k || 'astro').slice(0, 30);
  const cor = /^#[0-9a-f]{6}$/i.test(String(dados.c || '')) ? String(dados.c) : '#22d3ee';
  const progressoNovo = (dados.p && typeof dados.p === 'object') ? dados.p : {};

  const extrasNovos = {};
  if (dados.e && typeof dados.e === 'object') {
    CHAVES_BACKUP_EXTRAS.forEach(k => {
      if (dados.e[k] && typeof dados.e[k] === 'object') {
        extrasNovos[k] = dados.e[k];
      }
    });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = obterPlanilha();
    const aba = obterAbaPassaportes(ss);
    if (!aba) {
      return responderJson({ ok: false, erro: 'Planilha de Passaportes não disponível.' });
    }
    const agora = new Date().toISOString();
    const ultimaLinha = aba.getLastRow();
    let linhaAlvo = -1;
    let antigoJson = {};
    if (ultimaLinha >= 2) {
      const chavesCol = aba.getRange(2, 1, ultimaLinha - 1, 1).getValues();
      for (let i = 0; i < chavesCol.length; i++) {
        if (String(chavesCol[i][0] || '').trim().toUpperCase() === chave) {
          linhaAlvo = i + 2;
          break;
        }
      }
      if (linhaAlvo !== -1) {
        try {
          const brutoAntigo = String(aba.getRange(linhaAlvo, 8).getValue() || '{}');
          antigoJson = JSON.parse(brutoAntigo);
        } catch (e) {
          antigoJson = {};
        }
      }
    }

    // Mescla automática: nunca perde estrelas, Easter Eggs nem fases concluídas entre aparelhos!
    const progressoFinal = mesclarProgresso(antigoJson.p, progressoNovo);
    const extrasFinais = mesclarExtras(antigoJson.e, extrasNovos);
    const estrelas = contarEstrelas(progressoFinal);

    const pacote = {
      v: 2,
      t: idxT,
      s: idxS,
      u: turma,
      k: skin,
      c: cor,
      p: progressoFinal,
      e: extrasFinais
    };
    const jsonStr = JSON.stringify(pacote);
    if (jsonStr.length > 48000) {
      return responderJson({ ok: false, erro: 'Dados do Passaporte excederam o limite permitido.' });
    }

    const registroLinha = [chave, codinome, turma, skin, cor, estrelas, agora, jsonStr];
    if (linhaAlvo !== -1) {
      aba.getRange(linhaAlvo, 1, 1, 8).setValues([registroLinha]);
    } else {
      aba.appendRow(registroLinha);
    }

    // Atualiza automaticamente nome/turma/avatar/cor nos Rankings TOP 5 para esta chave!
    const cid = gerarHashChave(chave);
    const rankingsAtualizados = atualizarPerfilNosRankings(cid, codinome, turma, skin, cor);

    return responderJson({
      ok: true,
      tipo: 'salvar_passaporte',
      chave: chave,
      atualizadoEm: agora,
      rankingsAtualizados: rankingsAtualizados
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Remove registros de teste antigos (0 pts e 0 acertos de "Explorador dos Reais")
 * de TOP5_jogo-grupo-07. Execute manualmente 1 vez pelo editor do Apps Script.
 */
function limparTestesZeroPontos() {
  const props = PropertiesService.getScriptProperties();
  const chave = 'TOP5_jogo-grupo-07';
  const bruto = props.getProperty(chave);
  if (!bruto) {
    Logger.log('Nenhum registro em ' + chave + '.');
    return 0;
  }
  const lista = JSON.parse(bruto);
  const filtrada = lista.filter(item =>
    !(item && item.nome === 'Explorador dos Reais' && Number(item.pontos || 0) === 0 && Number(item.acertos || 0) === 0)
  );
  const removidos = lista.length - filtrada.length;
  props.setProperty(chave, JSON.stringify(filtrada));
  Logger.log('Registros de teste removidos de ' + chave + ': ' + removidos);
  return removidos;
}

/**
 * ZERA TODOS os dados de uso na nuvem (Planilha + Rankings TOP 5 + Easter Eggs):
 *  - Limpa linhas de dados (2..fim) das abas "Passaportes" e "EasterEggs" (preserva cabeçalho linha 1)
 *  - Remove todas as ScriptProperties que começam com "TOP5_" e a chave "EE_CONTADORES"
 *  - Preserva SENHA_PAINEL e demais configurações (NÃO mexe em ordem/trava de livros, Diários nem Colaboradores)
 *
 * Execute manualmente no editor do Apps Script OU agende para 24/01/2027 via agendarZeragem24Janeiro().
 */
function zerarTudoCmat() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  const resumo = {
    abaPassaportesApagadas: 0,
    abaEasterEggsApagadas: 0,
    rankingsApagados: 0,
    easterEggContadoresApagado: false,
    executadoEm: new Date().toISOString()
  };

  try {
    // 1. Limpar abas da planilha (preservando cabeçalho da linha 1)
    const ss = obterPlanilha();
    if (ss) {
      ['Passaportes', 'EasterEggs'].forEach(nomeAba => {
        const aba = ss.getSheetByName(nomeAba);
        if (!aba) return;
        const ultimaLinha = aba.getLastRow();
        if (ultimaLinha >= 2) {
          const qtd = ultimaLinha - 1;
          aba.getRange(2, 1, qtd, Math.max(1, aba.getMaxColumns())).clearContent();
          if (nomeAba === 'Passaportes') resumo.abaPassaportesApagadas = qtd;
          if (nomeAba === 'EasterEggs') resumo.abaEasterEggsApagadas = qtd;
        }
      });
    }

    // 2. Limpar rankings TOP5_* e contadores EE_CONTADORES (preserva SENHA_PAINEL e outras configs)
    const props = PropertiesService.getScriptProperties();
    const todas = props.getProperties();
    Object.keys(todas).forEach(chave => {
      if (chave.indexOf('TOP5_') === 0) {
        props.deleteProperty(chave);
        resumo.rankingsApagados += 1;
      } else if (chave === 'EE_CONTADORES') {
        props.deleteProperty(chave);
        resumo.easterEggContadoresApagado = true;
      }
    });

    // 3. Limpa caches de ranking por série
    invalidarCacheRankingSeries();

    // 4. Remove o gatilho de uso único após rodar (se existir)
    if (typeof ScriptApp !== 'undefined' && ScriptApp.getProjectTriggers) {
      ScriptApp.getProjectTriggers().forEach(tr => {
        if (tr.getHandlerFunction && tr.getHandlerFunction() === 'zerarTudoCmat') {
          ScriptApp.deleteTrigger(tr);
        }
      });
    }

    Logger.log('CMAT zerada com sucesso: ' + JSON.stringify(resumo));
    return resumo;
  } finally {
    lock.releaseLock();
  }
}

/**
 * Agenda a execução automática de zerarTudoCmat() na noite de 24/01/2027 às 23:00 (horário de Brasília).
 * Remove qualquer agendamento anterior duplicado antes de criar o novo.
 * Execute 1 única vez pelo editor do Apps Script (selecione a função no topo e clique em "Executar").
 */
function agendarZeragem24Janeiro() {
  cancelarZeragemAgendada();
  const dataAlvo = new Date('2027-01-24T23:00:00-03:00');
  if (dataAlvo.getTime() <= Date.now()) {
    throw new Error('A data 24/01/2027 23:00 BRT já passou. Ajuste a data antes de agendar.');
  }
  const trigger = ScriptApp.newTrigger('zerarTudoCmat')
    .timeBased()
    .at(dataAlvo)
    .create();
  Logger.log('Zeragem agendada para ' + dataAlvo.toISOString() + ' (24/01/2027 23:00 BRT) • ID: ' + trigger.getUniqueId());
  return { ok: true, agendadoPara: dataAlvo.toISOString(), triggerId: trigger.getUniqueId() };
}

/**
 * Cancela qualquer agendamento pendente de zerarTudoCmat().
 */
function cancelarZeragemAgendada() {
  let removidos = 0;
  ScriptApp.getProjectTriggers().forEach(tr => {
    if (tr.getHandlerFunction && tr.getHandlerFunction() === 'zerarTudoCmat') {
      ScriptApp.deleteTrigger(tr);
      removidos += 1;
    }
  });
  Logger.log('Agendamentos de zerarTudoCmat removidos: ' + removidos);
  return removidos;
}

function obterEngajamentoPainel(token) {
  const props = PropertiesService.getScriptProperties();
  const senhaEsperada = String(props.getProperty('SENHA_PAINEL') || 'cmat').trim().toLowerCase();
  const recebido = String(token || '').trim().toLowerCase();
  if (!recebido || recebido !== senhaEsperada) {
    return responderJson({ ok: false, erro: 'Senha do painel inválida.' });
  }

  const ss = obterPlanilha();
  const aba = obterAbaPassaportes(ss);
  const alunos = [];
  const porAtividade = {};

  if (aba && aba.getLastRow() >= 2) {
    const linhas = aba.getRange(2, 1, aba.getLastRow() - 1, 8).getValues();
    linhas.forEach(row => {
      const codinome = String(row[1] || 'Aluno');
      const turma = String(row[2] || '9º 1');
      let dados = {};
      try { dados = JSON.parse(String(row[7] || '{}')); } catch (e) {}
      const prog = (dados && dados.p && typeof dados.p === 'object') ? dados.p : {};
      const chavesProg = Object.keys(prog);
      let estrelas = 0;
      let perfeitos = 0;
      chavesProg.forEach(ativ => {
        const it = sanitizarItemProgresso(ativ, prog[ativ]);
        if (!it) return;
        estrelas += it.estrelas;
        if (it.total >= 8 && it.melhorAcertos >= it.total) perfeitos++;
        if (!porAtividade[ativ]) porAtividade[ativ] = { id: ativ, tentativas: 0, somaPct: 0, perfeitos: 0 };
        porAtividade[ativ].tentativas++;
        porAtividade[ativ].somaPct += (it.total > 0 ? (it.melhorAcertos / it.total) * 100 : 0);
        if (it.total >= 8 && it.melhorAcertos >= it.total) porAtividade[ativ].perfeitos++;
      });

      let reliquias = 0;
      const extras = (dados && dados.e && typeof dados.e === 'object') ? dados.e : {};
      ['cmat_easter_eggs_v1', 'cmat_easter_eggs_8ano_v1', 'cmat_easter_eggs_7ano_v1'].forEach(k => {
        if (extras[k] && extras[k].descobertos && typeof extras[k].descobertos === 'object') {
          reliquias += Object.keys(extras[k].descobertos).length;
        }
      });

      alunos.push({
        nome: codinome,
        turma: turma,
        estrelas: estrelas,
        perfeitos: perfeitos,
        atividades: chavesProg.length,
        reliquias: reliquias,
        atualizadoEm: String(row[6] || '')
      });
    });
  }

  alunos.sort((a, b) => (b.estrelas - a.estrelas) || (b.perfeitos - a.perfeitos) || (b.reliquias - a.reliquias));
  const atividades = Object.keys(porAtividade)
    .map(k => {
      const a = porAtividade[k];
      return {
        id: a.id,
        alunos: a.tentativas,
        mediaPct: a.tentativas > 0 ? Math.round(a.somaPct / a.tentativas) : 0,
        perfeitos: a.perfeitos
      };
    })
    .sort((a, b) => (a.mediaPct - b.mediaPct) || (b.alunos - a.alunos));

  return responderJson({
    ok: true,
    tipo: 'engajamento',
    geradoEm: new Date().toISOString(),
    alunos: alunos,
    atividades: atividades
  });
}

const SERIES_VALIDAS = ['7ano', '8ano', '9ano'];
const CACHE_RANKING_SERIE_SEG = 120; // 2 minutos de cache por série para proteger cota da planilha

function serieDaTurma(turma) {
  const t = String(turma || '').trim();
  if (t.indexOf('7º') === 0) return '7ano';
  if (t.indexOf('8º') === 0) return '8ano';
  if (t.indexOf('9º') === 0) return '9ano';
  return '';
}

function chaveEggsDaSerie(serie) {
  if (serie === '7ano') return 'cmat_easter_eggs_7ano_v1';
  if (serie === '8ano') return 'cmat_easter_eggs_8ano_v1';
  return 'cmat_easter_eggs_v1';
}

function sanitizarItemSeriePublico(item) {
  if (!item) return null;
  return {
    nome: String(item.nome || 'Aluno'),
    turma: String(item.turma || ''),
    skin: String(item.skin || 'astro'),
    cor: String(item.cor || '#22d3ee'),
    estrelas: Number(item.estrelas || 0),
    pontos: Number(item.pontos || 0),
    perfeitos: Number(item.perfeitos || 0),
    atividades: Number(item.atividades || 0),
    reliquias: Number(item.reliquias || 0)
  };
}

function invalidarCacheRankingSeries() {
  try {
    const cache = CacheService.getScriptCache();
    if (!cache) return;
    cache.removeAll(SERIES_VALIDAS.map(s => 'RANKING_SERIE_' + s));
  } catch (e) {}
}

function carregarRankingSerieCacheado(serie) {
  const cacheKey = 'RANKING_SERIE_' + serie;
  let cache = null;
  try {
    cache = CacheService.getScriptCache();
    const hit = cache ? cache.get(cacheKey) : null;
    if (hit) {
      const parsed = JSON.parse(hit);
      if (parsed && Array.isArray(parsed.lista)) return parsed;
    }
  } catch (e) {}

  const ss = obterPlanilha();
  const aba = obterAbaPassaportes(ss);
  const lista = [];
  const mapaTurmas = {};
  TURMAS_VALIDAS.forEach(t => {
    if (serieDaTurma(t) === serie) mapaTurmas[t] = true;
  });

  const eggKey = chaveEggsDaSerie(serie);
  if (aba && aba.getLastRow() >= 2) {
    const linhas = aba.getRange(2, 1, aba.getLastRow() - 1, 8).getValues();
    linhas.forEach(row => {
      const turma = String(row[2] || '').trim();
      if (serieDaTurma(turma) !== serie) return;
      const codinome = String(row[1] || '').trim();
      if (!codinomeEhValido(codinome)) return;

      const chaveRaw = String(row[0] || '').trim().toUpperCase();
      const cid = chaveEhValida(chaveRaw) ? gerarHashChave(chaveRaw) : '';
      const skin = String(row[3] || 'astro').slice(0, 30);
      const cor = /^#[0-9a-f]{6}$/i.test(String(row[4] || '')) ? String(row[4]) : '#22d3ee';

      let dados = {};
      try { dados = JSON.parse(String(row[7] || '{}')); } catch (e) {}
      const prog = (dados && dados.p && typeof dados.p === 'object') ? dados.p : {};
      let estrelas = 0;
      let pontos = 0;
      let perfeitos = 0;
      let atividades = 0;

      Object.keys(prog).forEach(ativ => {
        if (!ativ || ativ === 'undefined' || ativ === 'null') return;
        const it = sanitizarItemProgresso(ativ, prog[ativ]);
        if (!it) return;
        estrelas += it.estrelas;
        pontos += it.melhorPts;
        if (it.total >= 8 && it.melhorAcertos >= it.total) perfeitos += 1;
        atividades += 1;
      });

      let reliquias = 0;
      const extras = (dados && dados.e && typeof dados.e === 'object') ? dados.e : {};
      if (extras[eggKey] && extras[eggKey].descobertos && typeof extras[eggKey].descobertos === 'object') {
        reliquias = Object.keys(extras[eggKey].descobertos).length;
      }

      if (estrelas === 0 && pontos === 0 && atividades === 0 && reliquias === 0) return;

      mapaTurmas[turma] = true;
      lista.push({
        cid: cid,
        nome: codinome,
        turma: turma,
        skin: skin,
        cor: cor,
        estrelas: estrelas,
        pontos: pontos,
        perfeitos: perfeitos,
        atividades: atividades,
        reliquias: reliquias
      });
    });
  }

  lista.sort((a, b) =>
    (b.estrelas - a.estrelas) ||
    (b.pontos - a.pontos) ||
    (b.perfeitos - a.perfeitos) ||
    (b.reliquias - a.reliquias) ||
    a.nome.localeCompare(b.nome, 'pt-BR')
  );

  const turmas = Object.keys(mapaTurmas).sort();
  const payload = {
    geradoEm: new Date().toISOString(),
    turmas: turmas,
    lista: lista
  };

  try {
    if (cache) {
      const json = JSON.stringify(payload);
      if (json.length < 95000) {
        cache.put(cacheKey, json, CACHE_RANKING_SERIE_SEG);
      }
    }
  } catch (e) {}

  return payload;
}

function obterRankingSerie(serieBruta, chaveBruta) {
  const serie = String(serieBruta || '').trim().toLowerCase();
  if (SERIES_VALIDAS.indexOf(serie) === -1) {
    return responderJson({ ok: false, erro: 'Parâmetro serie inválido. Use 7ano, 8ano ou 9ano.' });
  }

  const dados = carregarRankingSerieCacheado(serie);
  const lista = dados.lista || [];
  const turmas = dados.turmas || [];
  const meuCid = chaveEhValida(chaveBruta) ? gerarHashChave(chaveBruta) : '';

  const top10 = lista.slice(0, 10).map(sanitizarItemSeriePublico);
  const porTurma = {};
  const minhaTurmaPos = {};
  let minhaGeralPos = null;

  if (meuCid) {
    for (let i = 0; i < lista.length; i++) {
      if (lista[i].cid && lista[i].cid === meuCid) {
        minhaGeralPos = { pos: i + 1, item: sanitizarItemSeriePublico(lista[i]) };
        break;
      }
    }
  }

  turmas.forEach(t => {
    const filtrada = lista.filter(it => it.turma === t);
    porTurma[t] = filtrada.slice(0, 10).map(sanitizarItemSeriePublico);
    if (meuCid) {
      for (let i = 0; i < filtrada.length; i++) {
        if (filtrada[i].cid && filtrada[i].cid === meuCid) {
          minhaTurmaPos[t] = { pos: i + 1, item: sanitizarItemSeriePublico(filtrada[i]) };
          break;
        }
      }
    }
  });

  return responderJson({
    ok: true,
    tipo: 'ranking_serie',
    serie: serie,
    turmas: turmas,
    totalAlunos: lista.length,
    cacheSegundos: CACHE_RANKING_SERIE_SEG,
    geradoEm: dados.geradoEm,
    top10: top10,
    porTurma: porTurma,
    minhaPosicao: meuCid ? { geral: minhaGeralPos, turmas: minhaTurmaPos } : null
  });
}

function doGet(e) {
  const tipo = String((e && e.parameter && e.parameter.tipo) || '').trim();
  const props = PropertiesService.getScriptProperties();

  if (tipo === 'ranking_serie') {
    return obterRankingSerie(e && e.parameter && e.parameter.serie, e && e.parameter && e.parameter.chave);
  }

  if (tipo === 'easter_eggs') {
    const bruto = props.getProperty('EE_CONTADORES');
    const contadores = bruto ? JSON.parse(bruto) : {};
    return responderJson({ ok: true, tipo: 'easter_eggs', contadores: contadores });
  }

  if (tipo === 'engajamento') {
    return obterEngajamentoPainel(e && e.parameter && e.parameter.chave);
  }

  if (tipo === 'passaporte') {
    return buscarPassaporte(e && e.parameter && e.parameter.chave);
  }

  const atividade = String((e && e.parameter && e.parameter.atividade) || '').trim();
  if (!atividade) {
    return responderJson({ ok: false, erro: 'Parâmetro atividade obrigatório.' });
  }
  const bruto = props.getProperty('TOP5_' + atividade);
  const lista = bruto ? JSON.parse(bruto) : [];
  return responderJson({ ok: true, atividade: atividade, top5: sanitizarParaPublico(lista) });
}

function registrarEasterEgg(corpo) {
  const eggId = String(corpo.egg_id || '').trim();
  if (!eggId || !/^[a-z0-9\-]+$/i.test(eggId)) {
    return responderJson({ ok: false, erro: 'Identificador de easter egg inválido.' });
  }
  const classe = String(corpo.classe || '').slice(0, 30);
  const pagina = String(corpo.pagina || '').slice(0, 120);
  const codinome = String(corpo.codinome || 'Visitante').slice(0, 60);
  const turma = String(corpo.turma || '9º Ano').slice(0, 20);
  const acertouBonus = Boolean(corpo.acertou_bonus);
  const pontos = Math.max(0, Math.min(200, Math.round(Number(corpo.pontos || 0))));

  const props = PropertiesService.getScriptProperties();
  const bruto = props.getProperty('EE_CONTADORES');
  const contadores = bruto ? JSON.parse(bruto) : {};
  if (!contadores[eggId]) {
    contadores[eggId] = { descobertas: 0, bonus: 0 };
  }
  if (acertouBonus) {
    contadores[eggId].bonus += 1;
  } else {
    contadores[eggId].descobertas += 1;
  }
  props.setProperty('EE_CONTADORES', JSON.stringify(contadores));

  // Registra também na aba "EasterEggs" da planilha vinculada
  try {
    const ss = obterPlanilha();
    if (ss) {
      let aba = ss.getSheetByName('EasterEggs');
      if (!aba) {
        aba = ss.insertSheet('EasterEggs');
        aba.appendRow(['Data/Hora', 'Egg ID', 'Classe', 'Página', 'Codinome', 'Turma', 'Acertou Bônus', 'Pontos']);
      }
      aba.appendRow([new Date(), eggId, classe, pagina, codinome, turma, acertouBonus ? 'Sim' : 'Não', pontos]);
    }
  } catch (errSheet) {}

  return responderJson({ ok: true, tipo: 'easter_egg', egg_id: eggId, contadores: contadores[eggId] });
}

function doPost(e) {
  try {
    const corpo = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    if (corpo.tipo === 'easter_egg') {
      return registrarEasterEgg(corpo);
    }
    if (corpo.tipo === 'salvar_passaporte') {
      return salvarPassaporte(corpo);
    }

    const atividade = String(corpo.atividade || '').trim();
    const reg = corpo.registro || {};

    if (!atividade || !/^[a-z0-9\-]+$/i.test(atividade)) {
      return responderJson({ ok: false, erro: 'Identificador de atividade inválido.' });
    }
    if (!codinomeEhValido(reg.nome)) {
      return responderJson({ ok: false, erro: 'Codinome fora das listas oficiais.' });
    }
    const turma = TURMAS_VALIDAS.indexOf(reg.turma) !== -1 ? reg.turma : '9º 1';
    const total = Math.max(1, Math.min(20, Math.round(Number(reg.total || 8))));
    const acertos = Math.max(0, Math.min(total, Math.round(Number(reg.acertos || 0))));
    const pontos = Math.max(0, Math.min(limitePontosAtividade(atividade), Math.round(Number(reg.pontos || 0))));
    const cid = chaveEhValida(reg.chave) ? gerarHashChave(reg.chave) : '';

    const props = PropertiesService.getScriptProperties();
    const chave = 'TOP5_' + atividade;
    const bruto = props.getProperty(chave);
    const lista = bruto ? JSON.parse(bruto) : [];

    const entrada = {
      nome: reg.nome,
      turma: turma,
      skin: String(reg.skin || 'astro'),
      cor: String(reg.cor || '#22d3ee'),
      pontos: pontos,
      acertos: acertos,
      total: total,
      ts: Date.now()
    };
    if (cid) entrada.cid = cid;
    lista.push(entrada);

    const ranking = ordenarRanking(lista);
    props.setProperty(chave, JSON.stringify(ranking));

    const rankingPub = sanitizarParaPublico(ranking);
    return responderJson({ ok: true, atividade: atividade, top5: rankingPub.slice(0, 5), geral: rankingPub });
  } catch (err) {
    return responderJson({ ok: false, erro: 'Erro ao registrar pontuação.' });
  }
}
