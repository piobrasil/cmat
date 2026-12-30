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
// Modo Whitelist: quando true (padrão), apenas chaves pré-emitidas na aba "Passaportes"
// (ou chaves de professor) podem salvar na nuvem e entrar no ranking.
// Para desativar temporariamente, crie a Propriedade do Script MODO_WHITELIST = false.
const MODO_WHITELIST_PADRAO = true;
// Chave especial do professor (mantida somente no servidor, fora do ranking e dos KPIs).
// Chaves adicionais podem ser informadas em Propriedades do Script → CHAVES_PROFESSOR (separadas por vírgula).
const CHAVES_PROFESSOR_PADRAO = ['CMAT-PROF-1987'];

function obterChavesProfessor_() {
  const mapa = {};
  CHAVES_PROFESSOR_PADRAO.forEach(c => {
    const k = String(c || '').trim().toUpperCase();
    if (k) mapa[k] = true;
  });
  try {
    const extra = String(PropertiesService.getScriptProperties().getProperty('CHAVES_PROFESSOR') || '');
    extra.split(',').forEach(c => {
      const k = String(c || '').trim().toUpperCase();
      if (k) mapa[k] = true;
    });
  } catch (e) {}
  return mapa;
}

function ehChaveProfessor_(chave) {
  const k = String(chave || '').trim().toUpperCase();
  return !!(k && obterChavesProfessor_()[k]);
}

function modoWhitelistAtivo_() {
  try {
    const val = PropertiesService.getScriptProperties().getProperty('MODO_WHITELIST');
    if (val !== null && val !== '') return String(val).trim().toLowerCase() !== 'false';
  } catch (e) {}
  return MODO_WHITELIST_PADRAO;
}

function obterAbaPassaportesCols_() {
  return ['Chave', 'Codinome', 'Turma', 'Avatar', 'Cor', 'Estrelas', 'AtualizadoEm', 'DadosJSON', 'Papel', 'Status'];
}

const CHAVES_BACKUP_EXTRAS = [
  'cmat_easter_eggs_v1',
  'cmat_easter_eggs_8ano_v1',
  'cmat_easter_eggs_7ano_v1',
  'cmat_sinal_fantasma_v1',
  'cmat_vila_brisa_v1',
  'cmat_arquivo9_v1',
  'cmat_caderno_erros_7ano_v1',
  'cmat_caderno_erros_8ano_v1',
  'cmat_caderno_erros_9ano_v1',
  'cmat_arena_historico_v1',
  'cmat_diagnosticos_v1'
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
  const cabecalho = obterAbaPassaportesCols_();
  if (!aba) {
    aba = ss.insertSheet('Passaportes');
    aba.appendRow(cabecalho);
    aba.setFrozenRows(1);
  } else if (aba.getLastColumn() < cabecalho.length) {
    // Migração suave de planilhas antigas (8 colunas → 10 colunas com Papel e Status)
    const atual = aba.getRange(1, 1, 1, Math.max(1, aba.getLastColumn())).getValues()[0];
    if (String(atual[8] || '').trim() !== 'Papel') {
      aba.getRange(1, 9).setValue('Papel');
    }
    if (String(atual[9] || '').trim() !== 'Status') {
      aba.getRange(1, 10).setValue('Status');
    }
  }
  return aba;
}

function lerLinhaPassaporte_(aba, numLinha) {
  const vals = aba.getRange(numLinha, 1, 1, 10).getValues()[0];
  return vals;
}

function buscarLinhaChave_(aba, chave) {
  const ultimaLinha = aba.getLastRow();
  if (ultimaLinha < 2) return -1;
  const col = aba.getRange(2, 1, ultimaLinha - 1, 1).getValues();
  for (let i = 0; i < col.length; i++) {
    if (String(col[i][0] || '').trim().toUpperCase() === chave) return i + 2;
  }
  return -1;
}

function chaveEhValida(chave) {
  const limpa = String(chave || '').trim().toUpperCase();
  return REGEX_CHAVE_PASSAPORTE.test(limpa) || ehChaveProfessor_(limpa);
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
  const isProf = ehChaveProfessor_(chave);
  const ss = obterPlanilha();
  const aba = obterAbaPassaportes(ss);
  if (!aba) {
    return responderJson({ ok: false, erro: 'Planilha de Passaportes não disponível.' });
  }
  const linhaAlvo = buscarLinhaChave_(aba, chave);
  if (linhaAlvo === -1) {
    if (isProf) {
      return responderJson({
        ok: true,
        chave: chave,
        papel: 'professor',
        status: 'ativa',
        atualizadoEm: '',
        dados: {}
      });
    }
    return responderJson({
      ok: false,
      codigo: 'NAO_EMITIDA',
      erro: modoWhitelistAtivo_()
        ? 'Chave não encontrada na lista oficial. Confira seu cartão CMAT ou procure o Prof. Pedro.'
        : 'Chave não encontrada. Confira se digitou corretamente.'
    });
  }
  const row = lerLinhaPassaporte_(aba, linhaAlvo);
  const status = String(row[9] || 'ativa').trim().toLowerCase() || 'ativa';
  if (!isProf && status === 'bloqueada') {
    return responderJson({ ok: false, codigo: 'BLOQUEADA', erro: 'Esta chave foi bloqueada. Procure o Prof. Pedro.' });
  }
  const papel = isProf ? 'professor' : (String(row[8] || 'aluno').trim().toLowerCase() || 'aluno');
  let dados = {};
  try { dados = JSON.parse(String(row[7] || '{}')); } catch (e) {}
  return responderJson({
    ok: true,
    chave: chave,
    papel: papel,
    status: status,
    atualizadoEm: String(row[6] || ''),
    dados: dados
  });
}

function limitePontosAtividade(atividadeId) {
  const id = String(atividadeId || '').trim();
  if (id === 'jogo-grupo-02') return 9000;
  if (/^jogo-grupo-0[13456]$/.test(id)) return 5100;
  if (/^jogo-grupo-(0[789]|1[012])$/.test(id)) return 3600;
  return 1850;
}

function ehArenaCapitulo_(atividadeId) {
  return String(atividadeId || '').trim().indexOf('arena-') === 0;
}

function calcularMaxEstrelas(acertos, total, atividadeId) {
  if (total <= 0) return 0;
  if (ehArenaCapitulo_(atividadeId)) {
    const pct = (acertos / total) * 100;
    if (pct >= 80) return 3;
    if (pct >= 60) return 2;
    return 1;
  }
  if (acertos >= total) return 3;
  if (acertos >= Math.ceil(total * 0.75)) return 2;
  if (acertos >= Math.ceil(total * 0.5)) return 1;
  return 0;
}

function sanitizarParNivel_(par) {
  if (!Array.isArray(par) || par.length < 2) return null;
  const tot = Math.max(0, Math.min(20, Math.round(Number(par[1] || 0))));
  if (tot <= 0) return null;
  const ac = Math.max(0, Math.min(tot, Math.round(Number(par[0] || 0))));
  return [ac, tot];
}

function sanitizarTimestampSeg_(ts) {
  const n = Number(ts || 0);
  if (!isFinite(n) || n <= 0) return 0;
  // Converte milissegundos para segundos se necessário
  const seg = n > 1e12 ? Math.floor(n / 1000) : Math.floor(n);
  return seg > 1577836800 && seg < 4102444800 ? seg : 0; // 2020..2100
}

function sanitizarItemProgresso(atividadeId, item) {
  if (!item || typeof item !== 'object') return null;
  const maxTotal = ehArenaCapitulo_(atividadeId) ? 60 : 20;
  const total = Math.max(1, Math.min(maxTotal, Math.round(Number(item.total || 8))));
  const melhorAcertos = Math.max(0, Math.min(total, Math.round(Number(item.melhorAcertos || 0))));
  const maxEst = calcularMaxEstrelas(melhorAcertos, total, atividadeId);
  const estrelas = Math.max(0, Math.min(maxEst, Math.round(Number(item.estrelas || 0))));
  const melhorPts = Math.max(0, Math.min(limitePontosAtividade(atividadeId), Math.round(Number(item.melhorPts || 0))));
  const out = {
    estrelas: estrelas,
    melhorPts: melhorPts,
    melhorAcertos: melhorAcertos,
    total: total
  };
  // Campos v2 compactos (telemetria de domínio estilo Khan)
  if (item.tent !== undefined) {
    out.tent = Math.max(1, Math.min(999, Math.round(Number(item.tent || 1))));
  }
  if (item.prim !== undefined) {
    out.prim = Math.max(0, Math.min(total, Math.round(Number(item.prim || 0))));
  }
  if (item.ult !== undefined) {
    out.ult = Math.max(0, Math.min(total, Math.round(Number(item.ult || 0))));
  }
  const tsPrim = sanitizarTimestampSeg_(item.tsPrim);
  const tsUlt = sanitizarTimestampSeg_(item.tsUlt);
  if (tsPrim > 0) out.tsPrim = tsPrim;
  if (tsUlt > 0) out.tsUlt = tsUlt;
  ['n1', 'n2', 'n3'].forEach(nk => {
    const par = sanitizarParNivel_(item[nk]);
    if (par) out[nk] = par;
  });
  return out;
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
    const maxEst = calcularMaxEstrelas(melhorAcertos, total, id);
    const merged = {
      estrelas: Math.min(maxEst, Math.max(ra.estrelas, rn.estrelas)),
      melhorPts: Math.min(limitePontosAtividade(id), Math.max(ra.melhorPts, rn.melhorPts)),
      melhorAcertos: melhorAcertos,
      total: total
    };
    // Tentativas: mantém o maior contador
    const tentA = ra.tent || 0;
    const tentN = rn.tent || 0;
    if (tentA > 0 || tentN > 0) merged.tent = Math.max(tentA, tentN);

    // 1ª tentativa (imutável: preserva sempre o registro cronologicamente anterior)
    const taP = ra.tsPrim || 0;
    const tnP = rn.tsPrim || 0;
    if (ra.prim !== undefined && rn.prim !== undefined) {
      if (taP > 0 && tnP > 0) {
        merged.prim = taP <= tnP ? Math.min(total, ra.prim) : Math.min(total, rn.prim);
        merged.tsPrim = Math.min(taP, tnP);
      } else {
        merged.prim = Math.min(total, ra.prim);
        if (taP > 0 || tnP > 0) merged.tsPrim = taP || tnP;
      }
    } else if (ra.prim !== undefined) {
      merged.prim = Math.min(total, ra.prim);
      if (taP > 0) merged.tsPrim = taP;
    } else if (rn.prim !== undefined) {
      merged.prim = Math.min(total, rn.prim);
      if (tnP > 0) merged.tsPrim = tnP;
    }

    // Última tentativa e quebra por nível (usa sempre o tsUlt mais recente)
    const taU = ra.tsUlt || 0;
    const tnU = rn.tsUlt || 0;
    const novoEhMaisRecente = tnU >= taU;
    const fonteRecente = novoEhMaisRecente ? rn : ra;
    const fonteAntiga = novoEhMaisRecente ? ra : rn;
    if (fonteRecente.ult !== undefined) merged.ult = Math.min(total, fonteRecente.ult);
    else if (fonteAntiga.ult !== undefined) merged.ult = Math.min(total, fonteAntiga.ult);
    if (taU > 0 || tnU > 0) merged.tsUlt = Math.max(taU, tnU);
    ['n1', 'n2', 'n3'].forEach(nk => {
      if (fonteRecente[nk]) merged[nk] = fonteRecente[nk];
      else if (fonteAntiga[nk]) merged[nk] = fonteAntiga[nk];
    });

    out[id] = merged;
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
  const isProf = ehChaveProfessor_(chave);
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
    const linhaAlvo = buscarLinhaChave_(aba, chave);
    let antigoJson = {};
    let statusAtual = 'emitida';

    if (linhaAlvo === -1) {
      if (!isProf && modoWhitelistAtivo_()) {
        return responderJson({
          ok: false,
          codigo: 'NAO_EMITIDA',
          erro: 'Chave não reconhecida na lista oficial. Você está em Modo Treino até vincular sua chave CMAT.'
        });
      }
    } else {
      const row = lerLinhaPassaporte_(aba, linhaAlvo);
      statusAtual = String(row[9] || 'ativa').trim().toLowerCase() || 'ativa';
      if (!isProf && statusAtual === 'bloqueada') {
        return responderJson({ ok: false, codigo: 'BLOQUEADA', erro: 'Esta chave foi bloqueada. Procure o Prof. Pedro.' });
      }
      try {
        antigoJson = JSON.parse(String(row[7] || '{}'));
      } catch (e) {
        antigoJson = {};
      }
    }

    // Mescla automática: preserva estrelas, 1ª tentativa, Easter Eggs e fases entre aparelhos!
    const progressoFinal = mesclarProgresso(antigoJson.p, progressoNovo);
    const extrasFinais = mesclarExtras(antigoJson.e, extrasNovos);
    const estrelas = contarEstrelas(progressoFinal);
    const papel = isProf ? 'professor' : 'aluno';
    const statusFinal = 'ativa';

    const pacote = {
      v: 3,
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

    const registroLinha = [chave, codinome, turma, skin, cor, estrelas, agora, jsonStr, papel, statusFinal];
    if (linhaAlvo !== -1) {
      aba.getRange(linhaAlvo, 1, 1, 10).setValues([registroLinha]);
    } else {
      aba.appendRow(registroLinha);
    }

    // Professor nunca entra nem altera os Rankings TOP 5 públicos
    let rankingsAtualizados = 0;
    if (!isProf) {
      const cid = gerarHashChave(chave);
      rankingsAtualizados = atualizarPerfilNosRankings(cid, codinome, turma, skin, cor);
      invalidarCacheRankingSeries();
    }

    return responderJson({
      ok: true,
      tipo: 'salvar_passaporte',
      chave: chave,
      papel: papel,
      status: statusFinal,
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
    // 1. Limpar abas da planilha (preservando cabeçalho da linha 1, chaves de professor e chaves pré-emitidas ainda sem uso)
    const ss = obterPlanilha();
    if (ss) {
      const abaPass = ss.getSheetByName('Passaportes');
      if (abaPass && abaPass.getLastRow() >= 2) {
        const cols = Math.max(10, abaPass.getLastColumn());
        const linhas = abaPass.getRange(2, 1, abaPass.getLastRow() - 1, cols).getValues();
        const preservar = [];
        let apagadas = 0;
        linhas.forEach(row => {
          const ch = String(row[0] || '').trim().toUpperCase();
          const papel = ehChaveProfessor_(ch) ? 'professor' : String(row[8] || '').trim().toLowerCase();
          const status = String(row[9] || '').trim().toLowerCase();
          if (ch && (papel === 'professor' || status === 'emitida')) {
            preservar.push(row);
          } else if (ch) {
            apagadas++;
          }
        });
        abaPass.getRange(2, 1, linhas.length, cols).clearContent();
        if (preservar.length > 0) {
          abaPass.getRange(2, 1, preservar.length, cols).setValues(preservar);
        }
        resumo.abaPassaportesApagadas = apagadas;
        resumo.abaPassaportesPreservadas = preservar.length;
      }

      const abaEe = ss.getSheetByName('EasterEggs');
      if (abaEe && abaEe.getLastRow() >= 2) {
        const qtd = abaEe.getLastRow() - 1;
        abaEe.getRange(2, 1, qtd, Math.max(1, abaEe.getMaxColumns())).clearContent();
        resumo.abaEasterEggsApagadas = qtd;
      }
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
  const senhaConfigurada = String(props.getProperty('SENHA_PAINEL') || '').trim();
  const senhaEsperada = (senhaConfigurada || 'cmat').toLowerCase();
  const recebido = String(token || '').trim().toLowerCase();
  if (!recebido || recebido !== senhaEsperada) {
    return responderJson({ ok: false, erro: 'Senha do painel inválida.' });
  }

  const ss = obterPlanilha();
  const aba = obterAbaPassaportes(ss);
  const alunos = [];
  const porAtividadeGeral = {};
  const porAtividadePorTurma = {};

  function somarAtividade_(mapa, ativ, it) {
    if (!mapa[ativ]) {
      mapa[ativ] = { id: ativ, tentativas: 0, somaPct: 0, somaPrimPct: 0, qtdPrim: 0, perfeitos: 0 };
    }
    const pctUlt = it.total > 0 ? (((it.ult !== undefined ? it.ult : it.melhorAcertos) / it.total) * 100) : 0;
    mapa[ativ].tentativas++;
    mapa[ativ].somaPct += pctUlt;
    if (it.prim !== undefined && it.total > 0) {
      mapa[ativ].somaPrimPct += (it.prim / it.total) * 100;
      mapa[ativ].qtdPrim++;
    }
    if (it.total >= 8 && it.melhorAcertos >= it.total) mapa[ativ].perfeitos++;
  }

  function formatarListaAtiv_(mapa) {
    return Object.keys(mapa)
      .map(k => {
        const a = mapa[k];
        return {
          id: a.id,
          alunos: a.tentativas,
          mediaPct: a.tentativas > 0 ? Math.round(a.somaPct / a.tentativas) : 0,
          mediaPrimPct: a.qtdPrim > 0 ? Math.round(a.somaPrimPct / a.qtdPrim) : null,
          perfeitos: a.perfeitos
        };
      })
      .sort((a, b) => {
        const refA = a.mediaPrimPct !== null ? a.mediaPrimPct : a.mediaPct;
        const refB = b.mediaPrimPct !== null ? b.mediaPrimPct : b.mediaPct;
        return (refA - refB) || (b.alunos - a.alunos);
      });
  }

  if (aba && aba.getLastRow() >= 2) {
    const numCols = Math.max(8, Math.min(10, aba.getLastColumn()));
    const linhas = aba.getRange(2, 1, aba.getLastRow() - 1, numCols).getValues();
    linhas.forEach(row => {
      const chaveRaw = String(row[0] || '').trim().toUpperCase();
      const papel = ehChaveProfessor_(chaveRaw) ? 'professor' : String(row[8] || 'aluno').trim().toLowerCase();
      if (papel === 'professor') return; // Exclui conta de testes do professor das métricas da turma

      const status = String(row[9] || 'ativa').trim().toLowerCase() || 'ativa';
      const codinome = String(row[1] || 'Aluno');
      const turma = String(row[2] || '9º 1');
      let dados = {};
      try { dados = JSON.parse(String(row[7] || '{}')); } catch (e) {}
      const prog = (dados && dados.p && typeof dados.p === 'object') ? dados.p : {};
      const chavesProg = Object.keys(prog);
      const progLimpo = {};
      let estrelas = 0;
      let perfeitos = 0;
      let tentativasTotal = 0;
      let somaPrim = 0;
      let qtdPrim = 0;
      let somaUlt = 0;
      let qtdUlt = 0;

      if (!porAtividadePorTurma[turma]) porAtividadePorTurma[turma] = {};

      chavesProg.forEach(ativ => {
        if (!ativ || ativ === 'undefined' || ativ === 'null') return;
        const it = sanitizarItemProgresso(ativ, prog[ativ]);
        if (!it) return;
        progLimpo[ativ] = it;
        estrelas += it.estrelas;
        tentativasTotal += (it.tent || 1);
        if (it.total >= 8 && it.melhorAcertos >= it.total) perfeitos++;
        if (it.prim !== undefined && it.total > 0) {
          somaPrim += (it.prim / it.total) * 100;
          qtdPrim++;
        }
        if (it.total > 0) {
          somaUlt += ((it.ult !== undefined ? it.ult : it.melhorAcertos) / it.total) * 100;
          qtdUlt++;
        }
        somarAtividade_(porAtividadeGeral, ativ, it);
        somarAtividade_(porAtividadePorTurma[turma], ativ, it);
      });

      let reliquias = 0;
      const extras = (dados && dados.e && typeof dados.e === 'object') ? dados.e : {};
      ['cmat_easter_eggs_v1', 'cmat_easter_eggs_8ano_v1', 'cmat_easter_eggs_7ano_v1'].forEach(k => {
        if (extras[k] && extras[k].descobertos && typeof extras[k].descobertos === 'object') {
          reliquias += Object.keys(extras[k].descobertos).length;
        }
      });

      alunos.push({
        chave: chaveRaw,
        nome: codinome,
        turma: turma,
        status: status,
        estrelas: estrelas,
        perfeitos: perfeitos,
        atividades: Object.keys(progLimpo).length,
        tentativas: tentativasTotal,
        mediaPrimPct: qtdPrim > 0 ? Math.round(somaPrim / qtdPrim) : null,
        mediaUltPct: qtdUlt > 0 ? Math.round(somaUlt / qtdUlt) : null,
        reliquias: reliquias,
        atualizadoEm: String(row[6] || ''),
        progresso: progLimpo
      });
    });
  }

  alunos.sort((a, b) => (b.estrelas - a.estrelas) || (b.perfeitos - a.perfeitos) || (b.reliquias - a.reliquias));
  const atividades = formatarListaAtiv_(porAtividadeGeral);
  const atividadesPorTurma = { TODAS: atividades };
  Object.keys(porAtividadePorTurma).forEach(t => {
    atividadesPorTurma[t] = formatarListaAtiv_(porAtividadePorTurma[t]);
  });

  return responderJson({
    ok: true,
    tipo: 'engajamento',
    modoWhitelist: modoWhitelistAtivo_(),
    senhaPadrao: !senhaConfigurada,
    geradoEm: new Date().toISOString(),
    alunos: alunos,
    atividades: atividades,
    atividadesPorTurma: atividadesPorTurma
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
    const numCols = Math.max(8, Math.min(10, aba.getLastColumn()));
    const linhas = aba.getRange(2, 1, aba.getLastRow() - 1, numCols).getValues();
    linhas.forEach(row => {
      const chaveRaw = String(row[0] || '').trim().toUpperCase();
      const papel = ehChaveProfessor_(chaveRaw) ? 'professor' : String(row[8] || 'aluno').trim().toLowerCase();
      const status = String(row[9] || 'ativa').trim().toLowerCase();
      if (papel === 'professor' || status === 'bloqueada') return;

      const turma = String(row[2] || '').trim();
      if (serieDaTurma(turma) !== serie) return;
      const codinome = String(row[1] || '').trim();
      if (!codinomeEhValido(codinome)) return;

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
  const param = (e && e.parameter) || {};
  const tipo = String(param.tipo || '').trim();
  const acao = String(param.acao || '').trim();
  const props = PropertiesService.getScriptProperties();

  if (acao.indexOf('diag_') === 0 || tipo.indexOf('diag_') === 0) {
    return tratarDiagnosticoCMAT(acao || tipo, param);
  }
  if (acao.indexOf('arena_') === 0 || tipo.indexOf('arena_') === 0) {
    return tratarArenaCMAT(acao || tipo, param);
  }

  if (tipo === 'ranking_serie') {
    return obterRankingSerie(param.serie, param.chave);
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

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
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
  } finally {
    lock.releaseLock();
  }
}

function validarSenhaPainel_(token) {
  const props = PropertiesService.getScriptProperties();
  const senhaConfigurada = String(props.getProperty('SENHA_PAINEL') || '').trim();
  const senhaEsperada = (senhaConfigurada || 'cmat').toLowerCase();
  const recebido = String(token || '').trim().toLowerCase();
  return !!(recebido && recebido === senhaEsperada);
}

function emitirLoteChaves_(corpo) {
  if (!validarSenhaPainel_(corpo.senha)) {
    return responderJson({ ok: false, erro: 'Senha do painel inválida.' });
  }
  const itens = Array.isArray(corpo.chaves) ? corpo.chaves : [];
  if (!itens.length || itens.length > 400) {
    return responderJson({ ok: false, erro: 'Envie entre 1 e 400 chaves por lote.' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha();
    const aba = obterAbaPassaportes(ss);
    if (!aba) return responderJson({ ok: false, erro: 'Planilha de Passaportes não disponível.' });

    const existentes = {};
    if (aba.getLastRow() >= 2) {
      aba.getRange(2, 1, aba.getLastRow() - 1, 1).getValues().forEach(r => {
        const k = String(r[0] || '').trim().toUpperCase();
        if (k) existentes[k] = true;
      });
    }

    const agora = new Date().toISOString();
    const novasLinhas = [];
    let ignoradas = 0;

    itens.forEach(it => {
      const ch = String((typeof it === 'string' ? it : it.chave) || '').trim().toUpperCase();
      if (!REGEX_CHAVE_PASSAPORTE.test(ch) || existentes[ch] || ehChaveProfessor_(ch)) {
        ignoradas++;
        return;
      }
      const turmaRaw = typeof it === 'object' ? String(it.turma || '9º 1').trim() : '9º 1';
      const turma = TURMAS_VALIDAS.indexOf(turmaRaw) !== -1 ? turmaRaw : '9º 1';
      const codinome = 'Explorador de Tales';
      const pacote = JSON.stringify({ v: 3, t: 0, s: 5, u: turma, k: 'astro', c: '#22d3ee', p: {}, e: {} });
      novasLinhas.push([ch, codinome, turma, 'astro', '#22d3ee', 0, agora, pacote, 'aluno', 'emitida']);
      existentes[ch] = true;
    });

    if (novasLinhas.length > 0) {
      const linhaInicio = aba.getLastRow() + 1;
      aba.getRange(linhaInicio, 1, novasLinhas.length, 10).setValues(novasLinhas);
    }

    return responderJson({ ok: true, emitidas: novasLinhas.length, ignoradas: ignoradas });
  } finally {
    lock.releaseLock();
  }
}

function alterarStatusChave_(corpo) {
  if (!validarSenhaPainel_(corpo.senha)) {
    return responderJson({ ok: false, erro: 'Senha do painel inválida.' });
  }
  const chave = String(corpo.chave || '').trim().toUpperCase();
  const status = String(corpo.status || '').trim().toLowerCase();
  if (!REGEX_CHAVE_PASSAPORTE.test(chave)) {
    return responderJson({ ok: false, erro: 'Chave inválida.' });
  }
  if (['emitida', 'ativa', 'bloqueada'].indexOf(status) === -1) {
    return responderJson({ ok: false, erro: 'Status inválido. Use emitida, ativa ou bloqueada.' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = obterPlanilha();
    const aba = obterAbaPassaportes(ss);
    if (!aba) return responderJson({ ok: false, erro: 'Planilha não disponível.' });
    const linha = buscarLinhaChave_(aba, chave);
    if (linha === -1) return responderJson({ ok: false, erro: 'Chave não encontrada.' });
    aba.getRange(linha, 10).setValue(status);
    invalidarCacheRankingSeries();
    return responderJson({ ok: true, chave: chave, status: status });
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  try {
    const corpo = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    const acaoArena = String(corpo.acao || corpo.tipo || '').trim();
    if (acaoArena.indexOf('diag_') === 0) {
      return tratarDiagnosticoCMAT(acaoArena, corpo);
    }
    if (acaoArena.indexOf('arena_') === 0) {
      return tratarArenaCMAT(acaoArena, corpo);
    }
    if (corpo.tipo === 'emitir_lote') {
      return emitirLoteChaves_(corpo);
    }
    if (corpo.tipo === 'alterar_status_chave') {
      return alterarStatusChave_(corpo);
    }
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
    const chaveRaw = String(reg.chave || '').trim().toUpperCase();
    if (ehChaveProfessor_(chaveRaw)) {
      const propsP = PropertiesService.getScriptProperties();
      const brutoP = propsP.getProperty('TOP5_' + atividade);
      const listaP = brutoP ? JSON.parse(brutoP) : [];
      const pubP = sanitizarParaPublico(listaP);
      return responderJson({ ok: true, ignoradoRanking: true, atividade: atividade, top5: pubP.slice(0, 5), geral: pubP });
    }
    if (modoWhitelistAtivo_()) {
      const ssW = obterPlanilha();
      const abaW = obterAbaPassaportes(ssW);
      const lW = abaW ? buscarLinhaChave_(abaW, chaveRaw) : -1;
      if (lW === -1) {
        return responderJson({ ok: false, codigo: 'NAO_EMITIDA', erro: 'Vincule sua Chave Oficial CMAT para entrar no ranking.' });
      }
      const stW = String(abaW.getRange(lW, 10).getValue() || 'ativa').trim().toLowerCase();
      if (stW === 'bloqueada') {
        return responderJson({ ok: false, codigo: 'BLOQUEADA', erro: 'Esta chave foi bloqueada.' });
      }
    }

    const cid = chaveEhValida(chaveRaw) ? gerarHashChave(chaveRaw) : '';

    const lockRank = LockService.getScriptLock();
    lockRank.waitLock(10000);
    try {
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
    } finally {
      lockRank.releaseLock();
    }
  } catch (err) {
    return responderJson({ ok: false, erro: 'Erro ao registrar pontuação.' });
  }
}

/* =========================================================================
   CMAT — Arena ao Vivo (Quiz em sala com Passaporte • 100% separado das ★)
   Configure a senha do professor em:
     Configurações do projeto → Propriedades do script → SENHA_PROF_ARENA
   ========================================================================= */

const LEITURA_ARENA_MS = 5000;
const TEMPO_ARENA_POR_NIVEL = { facil: 30, media: 60, dificil: 90 };

function validarSenhaArena_(senhaDigitada) {
  const props = PropertiesService.getScriptProperties();
  const esperada = String(props.getProperty('SENHA_PROF_ARENA') || '').trim();
  if (!esperada) {
    // Enquanto o professor não definir SENHA_PROF_ARENA nas Propriedades do Script,
    // avisa de forma clara para evitar salas abertas sem proteção.
    return { ok: false, erro: 'Configure SENHA_PROF_ARENA em Propriedades do Script no Apps Script.' };
  }
  if (String(senhaDigitada || '').trim() !== esperada) {
    return { ok: false, erro: 'Senha do professor incorreta.' };
  }
  return { ok: true };
}

function gerarPinArena_(cache) {
  for (let i = 0; i < 20; i++) {
    const pin = String(100000 + Math.floor(Math.random() * 900000));
    if (!cache.get('QZ_CMAT_' + pin)) return pin;
  }
  return String(Date.now()).slice(-6);
}

function tagCurtaChave_(chave) {
  const h = gerarHashChave(chave).replace(/^h_/, '').toUpperCase();
  return '#' + h.slice(0, 2);
}

function chaveAceitaArena_(chaveBruta) {
  const chave = String(chaveBruta || '').trim().toUpperCase();
  return chaveEhValida(chave) || (typeof ehChaveProfessor_ === 'function' && ehChaveProfessor_(chave));
}

function buscarDadosPassaporteServidor_(chaveBruta) {
  const chave = String(chaveBruta || '').trim().toUpperCase();
  const ehProf = (typeof ehChaveProfessor_ === 'function' && ehChaveProfessor_(chave));
  if (!chaveAceitaArena_(chave)) {
    return { ok: false, erro: 'Chave inválida. Use o formato CMAT-XXXX-XXXX.' };
  }
  const ss = obterPlanilha();
  const aba = obterAbaPassaportes(ss);
  if (!aba) {
    if (ehProf) {
      return { ok: true, chave: chave, cid: gerarHashChave(chave), tag: '#PR', nome: 'Prof. Pedro Ivo', turma: 'Prof', skin: 'coroa', cor: '#fbbf24', linha: -1 };
    }
    return { ok: false, erro: 'Planilha de Passaportes indisponível.' };
  }
  const ultimaLinha = aba.getLastRow();
  if (ultimaLinha >= 2) {
    const numCols = Math.max(8, Math.min(10, aba.getLastColumn()));
    const valores = aba.getRange(2, 1, ultimaLinha - 1, numCols).getValues();
    for (let i = 0; i < valores.length; i++) {
      if (String(valores[i][0] || '').trim().toUpperCase() === chave) {
        const statusChave = numCols >= 10 ? String(valores[i][9] || 'ativa').trim().toLowerCase() : 'ativa';
        if (!ehProf && statusChave === 'bloqueada') {
          return { ok: false, erro: 'Esta chave foi bloqueada. Procure o Prof. Pedro.' };
        }
        let dados = {};
        try { dados = JSON.parse(String(valores[i][7] || '{}')); } catch (e) {}
        const idxT = Number.isInteger(Number(dados.t)) ? Number(dados.t) : 0;
        const idxS = Number.isInteger(Number(dados.s)) ? Number(dados.s) : 6;
        const nome = ehProf ? 'Prof. Pedro Ivo' : ((TITULOS_VALIDOS[idxT] || TITULOS_VALIDOS[0]) + ' ' + (SOBRENOMES_VALIDOS[idxS] || SOBRENOMES_VALIDOS[0]));
        const turma = ehProf ? 'Prof' : (TURMAS_VALIDAS.indexOf(dados.u) !== -1 ? dados.u : String(valores[i][2] || '7º 1'));
        const skin = String(dados.k || valores[i][3] || (ehProf ? 'coroa' : 'astro')).slice(0, 30);
        const cor = /^#[0-9a-f]{6}$/i.test(String(dados.c || '')) ? String(dados.c) : String(valores[i][4] || (ehProf ? '#fbbf24' : '#22d3ee'));
        return {
          ok: true,
          chave: chave,
          cid: gerarHashChave(chave),
          tag: ehProf ? '#PR' : tagCurtaChave_(chave),
          nome: nome,
          turma: turma,
          skin: skin,
          cor: cor,
          linha: i + 2
        };
      }
    }
  }
  if (ehProf) {
    return { ok: true, chave: chave, cid: gerarHashChave(chave), tag: '#PR', nome: 'Prof. Pedro Ivo', turma: 'Prof', skin: 'coroa', cor: '#fbbf24', linha: -1 };
  }
  return { ok: false, erro: 'Chave não encontrada na planilha de Passaportes. Confira os caracteres no seu botão Passaporte.' };
}

function ordenarRankingArena_(jogadoresObj) {
  const lista = Object.keys(jogadoresObj || {}).map(tk => {
    const j = jogadoresObj[tk];
    return {
      cid: tk,
      tag: j.tag || '',
      nome: j.nome,
      turma: j.turma || '',
      skin: j.skin || 'astro',
      cor: j.cor || '#22d3ee',
      pts: j.pts || 0,
      acertos: j.acertos || 0,
      streak: j.streak || 0,
      ultPts: j.ultPts || 0,
      ultOk: j.ultOk === true ? true : (j.ultOk === false ? false : null)
    };
  });
  lista.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.acertos !== a.acertos) return b.acertos - a.acertos;
    return String(a.nome).localeCompare(String(b.nome));
  });
  return lista;
}

function obterAbaArenaAlertas_(ss) {
  if (!ss) return null;
  let aba = ss.getSheetByName('ArenaAlertas');
  if (!aba) {
    aba = ss.insertSheet('ArenaAlertas');
    aba.appendRow(['DataHora', 'Modulo', 'Modo', 'QuestaoId', 'AcertoPct', 'Respostas', 'EnunciadoResumo']);
    aba.setFrozenRows(1);
  }
  return aba;
}

function obterAbaArenaK1_(ss) {
  if (!ss) return null;
  let aba = ss.getSheetByName('ArenaK1');
  if (!aba) {
    aba = ss.insertSheet('ArenaK1');
    aba.appendRow([
      'chave_cap', 'serie', 'livro', 'cap', 'componente', 'titulo',
      'q_id', 'ordem', 'nivel', 'tempo', 'modulo', 'ramo',
      'pergunta', 'alt_a', 'alt_b', 'alt_c', 'alt_d', 'correta_idx', 'res'
    ]);
    aba.setFrozenRows(1);
  }
  return aba;
}

function calcularEstrelasArenaK1_(acertos, total) {
  if (!total || total <= 0) return 0;
  const pct = (acertos / total) * 100;
  if (pct >= 80) return 3;
  if (pct >= 60) return 2;
  return 1; // 1 ★ por participação na Sala K1 (sem fator velocidade)
}

function tratarArenaCMAT(acao, params) {
  const cache = CacheService.getScriptCache();
  const agora = Date.now();
  const TTL = 21600; // 6 horas

  // Busca privada das questões K1 (somente com senha docente no servidor!)
  if (acao === 'arena_buscar_k1') {
    const auth = validarSenhaArena_(params.senha);
    if (!auth.ok) return responderJson({ ok: false, authErro: true, erro: auth.erro });

    const chaveCap = String(params.chave || '').trim().toLowerCase();
    if (!chaveCap) {
      return responderJson({ ok: false, erro: 'Informe a chave do capítulo (ex.: 7ano-l01-cap-01).' });
    }
    const ss = obterPlanilha();
    const abaK1 = obterAbaArenaK1_(ss);
    const ult = abaK1 ? abaK1.getLastRow() : 0;
    if (!abaK1 || ult < 2) {
      return responderJson({
        ok: false,
        vazia: true,
        erro: 'A aba privada ArenaK1 está vazia. Importe o arquivo k1-importar-sheets.tsv na aba ArenaK1 da planilha.'
      });
    }
    const rows = abaK1.getRange(2, 1, ult - 1, 19).getValues();
    let tituloCap = '';
    const questoes = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (String(r[0] || '').trim().toLowerCase() !== chaveCap) continue;
      if (!tituloCap) tituloCap = String(r[5] || '').trim();
      const tempoP = parseInt(r[9], 10);
      questoes.push({
        id: String(r[6] || ('k1-q' + (questoes.length + 1))),
        ordem: parseInt(r[7], 10) || (questoes.length + 1),
        nivel: String(r[8] || 'media').toLowerCase(),
        tempo: (isFinite(tempoP) && tempoP >= 10) ? Math.min(300, tempoP) : 45,
        modulo: String(r[10] || '').trim(),
        ramo: String(r[11] || '').trim(),
        q: String(r[12] || ''),
        alts: [String(r[13] || ''), String(r[14] || ''), String(r[15] || ''), String(r[16] || '')],
        correta: Math.max(0, Math.min(3, parseInt(r[17], 10) || 0)),
        res: String(r[18] || ''),
        origemLabel: 'K1 • Em Sala'
      });
    }
    questoes.sort((a, b) => a.ordem - b.ordem);
    if (!questoes.length) {
      return responderJson({ ok: false, erro: 'Capítulo "' + chaveCap + '" não encontrado na aba ArenaK1.' });
    }
    return responderJson({
      ok: true,
      chave: chaveCap,
      titulo: tituloCap || ('Arena CMAT K1 — ' + chaveCap),
      total: questoes.length,
      questoes: questoes
    });
  }

  if (acao === 'arena_criar') {
    const auth = validarSenhaArena_(params.senha);
    if (!auth.ok) return responderJson({ ok: false, authErro: true, erro: auth.erro });

    let qs = params.questoes;
    if (typeof qs === 'string') {
      try { qs = JSON.parse(qs); } catch (e) { qs = []; }
    }
    if (!Array.isArray(qs) || !qs.length) {
      return responderJson({ ok: false, erro: 'Nenhuma questão recebida para a Arena CMAT.' });
    }

    const modo = params.modo === 'diagnostico'
      ? 'diagnostico'
      : (params.modo === 'abertura' ? 'abertura' : 'fechamento');
    const svgs = {};
    const limpas = qs.slice(0, 30).map((item, idx) => {
      const nivRaw = String(item.nivel || 'facil').toLowerCase();
      const nivel = TEMPO_ARENA_POR_NIVEL[nivRaw] ? nivRaw : 'facil';
      const tempoP = parseInt(item.tempo, 10);
      const tempo = (isFinite(tempoP) && tempoP >= 10) ? Math.min(300, tempoP) : TEMPO_ARENA_POR_NIVEL[nivel];
      const temSvg = typeof item.svg === 'string' && item.svg.trim().length > 0 && item.svg.length <= 12000;
      if (temSvg) svgs[String(idx)] = item.svg;
      const baseQ = {
        id: String(item.id || ('q' + idx)).slice(0, 48),
        ordem: parseInt(item.ordem, 10) || (idx + 1),
        nivel: nivel,
        tipo: String(item.tipo || 'conceitual').slice(0, 20),
        origemLabel: String(item.origemLabel || '').slice(0, 60),
        tempo: tempo,
        q: String(item.q || '').slice(0, 600),
        temSvg: temSvg,
        alts: (Array.isArray(item.alts) ? item.alts : []).slice(0, 4).map(a => String(a || '').slice(0, 220)),
        correta: Math.max(0, Math.min(3, parseInt(item.correta, 10) || 0)),
        res: String(item.res || '').slice(0, 450)
      };
      if (modo === 'diagnostico') {
        baseQ.anoOrigem = String(item.anoOrigem || '').slice(0, 12);
        baseQ.eixo = String(item.eixo || '').slice(0, 40);
        baseQ.habilidade = String(item.habilidade || '').slice(0, 60);
        baseQ.dimensao = String(item.dimensao || '').slice(0, 24);
        baseQ.distratores = (Array.isArray(item.distratores) ? item.distratores : []).slice(0, 4).map(d => String(d || '').slice(0, 180));
      }
      return baseQ;
    });

    const pin = gerarPinArena_(cache);
    const hostKey = 'h_' + Math.random().toString(36).slice(2, 10) + agora.toString(36).slice(-4);
    const sessao = {
      pin: pin,
      hostKey: hostKey,
      modulo: String(params.modulo || '').slice(0, 48),
      titulo: String(params.titulo || 'Arena CMAT').slice(0, 120),
      modo: modo,
      turma: String(params.turma || '').slice(0, 20),
      serie: String(params.serie || '').slice(0, 12),
      bloco: parseInt(params.bloco, 10) || 0,
      tempoLim: limpas[0].tempo,
      leituraMs: LEITURA_ARENA_MS,
      fase: 'lobby', // lobby | pergunta | revelado | ranking | fim
      qIdx: -1,
      qInicioMs: 0, // fim da leitura (5 s após abrir a questão)
      questoes: limpas,
      jogadores: {},
      respostas: {},
      resumoSalvo: false,
      criadaEm: agora
    };
    const json = JSON.stringify(sessao);
    if (json.length > 95000) {
      return responderJson({ ok: false, erro: 'Pacote de questões excede o limite de memória do servidor.' });
    }
    cache.put('QZ_CMAT_' + pin, json, TTL);
    if (Object.keys(svgs).length > 0) {
      const svgsJson = JSON.stringify(svgs);
      if (svgsJson.length < 95000) cache.put('QZ_CMAT_SVG_' + pin, svgsJson, TTL);
    }
    return responderJson({ ok: true, pin: pin, hostKey: hostKey, modo: modo, total: limpas.length, tempoLim: sessao.tempoLim });
  }

  const pinReq = String(params.pin || '').replace(/\D+/g, '').slice(0, 6);
  if (!pinReq || pinReq.length !== 6) {
    return responderJson({ ok: false, erro: 'Informe um PIN válido de 6 dígitos.' });
  }
  const chaveCache = 'QZ_CMAT_' + pinReq;

  if (acao === 'arena_estado') {
    const raw = cache.get(chaveCache);
    if (!raw) return responderJson({ ok: false, naoEncontrada: true, erro: 'Sala não encontrada ou expirada.' });
    const s = JSON.parse(raw);
    const ehHost = Boolean(params.hostKey && params.hostKey === s.hostKey);
    const cidReq = chaveAceitaArena_(params.chave) ? gerarHashChave(params.chave) : String(params.cid || '').trim().slice(0, 40);
    const qAtual = (s.qIdx >= 0 && s.qIdx < s.questoes.length) ? s.questoes[s.qIdx] : null;
    const respQ = (s.respostas && s.respostas[String(s.qIdx)]) || {};
    const dist = [0, 0, 0, 0];
    let totalResp = 0;
    let acertosQ = 0;
    Object.keys(respQ).forEach(tk => {
      const ri = respQ[tk].idx;
      if (ri >= 0 && ri < 4) dist[ri]++;
      if (respQ[tk].ok) acertosQ++;
      totalResp++;
    });

    const rankingFull = ordenarRankingArena_(s.jogadores);
    const totalJog = rankingFull.length;
    const leituraMs = s.fase === 'pergunta' ? Math.max(0, s.qInicioMs - agora) : 0;
    const restMs = s.fase === 'pergunta'
      ? Math.max(0, (s.qInicioMs + s.tempoLim * 1000) - agora)
      : 0;
    const todosAcertaram = (s.fase === 'revelado' && totalJog > 0 && totalResp === totalJog && acertosQ === totalResp);

    const saida = {
      ok: true,
      pin: s.pin,
      modulo: s.modulo,
      titulo: s.titulo,
      modo: s.modo,
      fase: s.fase,
      qIdx: s.qIdx,
      total: s.questoes.length,
      tempoLim: s.tempoLim,
      leituraMs: leituraMs,
      restMs: restMs,
      totalJog: totalJog,
      totalResp: totalResp,
      servidorMs: agora
    };

    const ehDiag = (s.modo === 'diagnostico');
    if (qAtual) {
      let svgAtual = '';
      if (qAtual.temSvg) {
        try {
          const svgMap = JSON.parse(cache.get('QZ_CMAT_SVG_' + pinReq) || '{}');
          svgAtual = svgMap[String(s.qIdx)] || '';
        } catch (e) {}
      }
      saida.pergunta = {
        id: qAtual.id,
        origemLabel: qAtual.origemLabel,
        tempo: qAtual.tempo || s.tempoLim,
        q: qAtual.q,
        svg: svgAtual,
        alts: qAtual.alts
      };
      if (ehHost || (!ehDiag && (s.fase === 'revelado' || s.fase === 'ranking' || s.fase === 'fim'))) {
        saida.pergunta.correta = qAtual.correta;
        saida.pergunta.res = qAtual.res;
        saida.dist = dist;
        saida.acertosQ = acertosQ;
        saida.todosAcertaram = todosAcertaram;
      }
    }

    if (ehHost) {
      saida.jogadores = rankingFull.map((j, pos) => Object.assign({}, j, { pos: pos + 1 }));
      saida.ranking = saida.jogadores.slice(0, 10);
      saida.resumoSalvo = !!s.resumoSalvo;
      if (s.fase === 'fim') {
        saida.estatisticas = s.questoes.map((q, qi) => {
          const rq = (s.respostas && s.respostas[String(qi)]) || {};
          let tot = 0, ac = 0;
          const distQ = [0, 0, 0, 0];
          Object.keys(rq).forEach(tk => {
            tot++;
            if (rq[tk].ok) ac++;
            if (rq[tk].idx >= 0 && rq[tk].idx < 4) distQ[rq[tk].idx]++;
          });
          return {
            id: q.id,
            ordem: q.ordem || (qi + 1),
            origemLabel: q.origemLabel,
            anoOrigem: q.anoOrigem || '',
            eixo: q.eixo || '',
            habilidade: q.habilidade || '',
            dimensao: q.dimensao || '',
            distratores: q.distratores || [],
            dist: distQ,
            q: q.q,
            correta: q.correta,
            res: q.res,
            total: tot,
            acertos: ac,
            pctAcertos: tot > 0 ? Math.round((ac / tot) * 100) : 0,
            pctErros: tot > 0 ? (100 - Math.round((ac / tot) * 100)) : 0
          };
        });
        if (ehDiag) {
          const matriz = [];
          s.questoes.forEach((q, qi) => {
            const rq = (s.respostas && s.respostas[String(qi)]) || {};
            Object.keys(rq).forEach(cidK => {
              const r = rq[cidK];
              const jogM = s.jogadores[cidK] || {};
              const distTxt = (!r.ok && Array.isArray(q.distratores)) ? String(q.distratores[r.idx] || '') : '';
              matriz.push({
                chaveHash: cidK,
                chaveAluno: jogM.chave || '',
                nome: jogM.nome || '',
                turma: s.turma || jogM.turma || '',
                qId: q.id,
                ordem: q.ordem || (qi + 1),
                anoOrigem: q.anoOrigem || '',
                eixo: q.eixo || '',
                habilidade: q.habilidade || '',
                dimensao: q.dimensao || '',
                altIdx: r.idx,
                corretaIdx: q.correta,
                ok: !!r.ok,
                ms: r.ms || 0,
                distrator: distTxt
              });
            });
          });
          saida.matrizRespostas = matriz;
          saida.turma = s.turma || '';
          saida.serie = s.serie || '';
          saida.bloco = s.bloco || 0;
        }
      }
    } else {
      if (cidReq && s.jogadores && s.jogadores[cidReq]) {
        let posEu = -1;
        for (let pi = 0; pi < rankingFull.length; pi++) {
          if (rankingFull[pi].cid === cidReq) { posEu = pi + 1; break; }
        }
        const me = s.jogadores[cidReq];
        const minhaR = respQ[cidReq] || null;
        saida.eu = ehDiag
          ? {
              nome: me.nome,
              tag: me.tag,
              turma: me.turma,
              skin: me.skin,
              cor: me.cor,
              jaRespondeu: !!minhaR,
              minhaResp: minhaR ? minhaR.idx : null,
              diagnostico: true
            }
          : {
              nome: me.nome,
              tag: me.tag,
              turma: me.turma,
              skin: me.skin,
              cor: me.cor,
              pts: me.pts || 0,
              streak: me.streak || 0,
              acertos: me.acertos || 0,
              pos: posEu,
              jaRespondeu: !!minhaR,
              minhaResp: minhaR ? minhaR.idx : null,
              ultPts: minhaR ? minhaR.pts : (me.ultQ === s.qIdx ? me.ultPts : 0),
              ultOk: minhaR ? minhaR.ok : null
            };
      }
      if (!ehDiag && (s.fase === 'ranking' || s.fase === 'fim')) {
        saida.top3 = rankingFull.slice(0, 3).map((j, pos) => ({
          nome: j.nome, tag: j.tag, skin: j.skin, cor: j.cor, pts: j.pts, acertos: j.acertos, pos: pos + 1
        }));
      }
    }
    return responderJson(saida);
  }

  // Operações de escrita protegidas por LockService
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const curRaw = cache.get(chaveCache);
    if (!curRaw) return responderJson({ ok: false, naoEncontrada: true, erro: 'Sala não encontrada ou expirada.' });
    const st = JSON.parse(curRaw);

    if (acao === 'arena_entrar') {
      const pInfo = buscarDadosPassaporteServidor_(params.chave);
      if (!pInfo.ok) {
        pInfo.chaveNaoReconhecida = true;
        return responderJson(pInfo);
      }
      if (!st.jogadores[pInfo.cid]) {
        if (Object.keys(st.jogadores).length >= 120) {
          return responderJson({ ok: false, erro: 'Sala lotada (máx. 120 alunos).' });
        }
        st.jogadores[pInfo.cid] = {
          chave: pInfo.chave,
          nome: pInfo.nome,
          tag: pInfo.tag,
          turma: pInfo.turma,
          skin: pInfo.skin,
          cor: pInfo.cor,
          pts: 0,
          streak: 0,
          acertos: 0,
          ultPts: 0,
          ultOk: null,
          ultQ: -1,
          em: agora
        };
      } else {
        // Sincroniza visual do passaporte, sem permitir troca arbitrária
        st.jogadores[pInfo.cid].nome = pInfo.nome;
        st.jogadores[pInfo.cid].turma = pInfo.turma;
        st.jogadores[pInfo.cid].skin = pInfo.skin;
        st.jogadores[pInfo.cid].cor = pInfo.cor;
      }
      cache.put(chaveCache, JSON.stringify(st), TTL);
      const j = st.jogadores[pInfo.cid];
      return responderJson({
        ok: true,
        pin: st.pin,
        modulo: st.modulo,
        titulo: st.titulo,
        modo: st.modo,
        cid: pInfo.cid,
        nome: j.nome,
        tag: j.tag,
        turma: j.turma,
        skin: j.skin,
        cor: j.cor,
        fase: st.fase,
        totalJog: Object.keys(st.jogadores).length
      });
    }

    if (acao === 'arena_responder') {
      const cidR = chaveAceitaArena_(params.chave) ? gerarHashChave(params.chave) : '';
      const qIdxR = parseInt(params.qIdx, 10);
      const altIdx = parseInt(params.idx, 10);
      if (!cidR || !st.jogadores[cidR]) {
        return responderJson({ ok: false, erro: 'Aluno não está inscrito nesta sala.' });
      }
      if (st.fase !== 'pergunta' || qIdxR !== st.qIdx) {
        return responderJson({ ok: false, erro: 'Tempo encerrado para esta questão.' });
      }
      if (agora < st.qInicioMs - 250) {
        return responderJson({ ok: false, leituraAtiva: true, erro: 'Aguarde o tempo de leitura (5 s).' });
      }
      if (!isFinite(altIdx) || altIdx < 0 || altIdx > 3) {
        return responderJson({ ok: false, erro: 'Alternativa inválida.' });
      }
      const qKey = String(st.qIdx);
      if (!st.respostas[qKey]) st.respostas[qKey] = {};
      if (st.respostas[qKey][cidR]) {
        return responderJson({ ok: true, jaRespondeu: true });
      }
      const elapsed = Math.max(0, agora - st.qInicioMs);
      const limiteMs = st.tempoLim * 1000;
      if (elapsed > limiteMs + 3000) {
        return responderJson({ ok: false, erro: 'Tempo esgotado!' });
      }
      const qObj = st.questoes[st.qIdx];
      const acertou = (altIdx === qObj.correta);
      const jog = st.jogadores[cidR];
      let ganho = 0;
      if (acertou) {
        jog.streak = (jog.streak || 0) + 1;
        jog.acertos = (jog.acertos || 0) + 1;
        if (st.modo === 'diagnostico') {
          ganho = 0; // Avaliação Diagnóstica: zero pontos competitivos / zero fator velocidade
        } else if (st.modo === 'abertura') {
          ganho = 1; // Abertura foca em % e gabaritar (sem corrida por pontos)
        } else {
          // 80% precisão (800 fixo) + 20% rapidez (até 200)
          const fracRest = Math.max(0, 1 - Math.min(elapsed, limiteMs) / limiteMs);
          ganho = 800 + Math.round(200 * fracRest);
        }
        jog.pts = (jog.pts || 0) + ganho;
      } else {
        jog.streak = 0;
      }
      jog.ultPts = ganho;
      jog.ultOk = acertou;
      jog.ultQ = st.qIdx;
      st.respostas[qKey][cidR] = { idx: altIdx, ok: acertou, pts: ganho, ms: Math.min(elapsed, limiteMs) };
      cache.put(chaveCache, JSON.stringify(st), TTL);
      return responderJson({ ok: true, registrada: true, idx: altIdx });
    }

    // Ações exclusivas do Host
    if (!params.hostKey || params.hostKey !== st.hostKey) {
      return responderJson({ ok: false, erro: 'Chave do apresentador inválida.' });
    }

    if (acao === 'arena_avancar') {
      const sub = String(params.sub || '').trim();
      if (sub === 'iniciar') {
        st.qIdx = 0;
        st.fase = 'pergunta';
        st.tempoLim = (st.questoes[0] && st.questoes[0].tempo) || 30;
        st.qInicioMs = agora + LEITURA_ARENA_MS;
      } else if (sub === 'revelar') {
        st.fase = 'revelado';
        const rq = st.respostas[String(st.qIdx)] || {};
        Object.keys(st.jogadores).forEach(tk => {
          if (!rq[tk]) {
            st.jogadores[tk].streak = 0;
            st.jogadores[tk].ultPts = 0;
            st.jogadores[tk].ultOk = false;
            st.jogadores[tk].ultQ = st.qIdx;
          }
        });
      } else if (sub === 'ranking') {
        st.fase = 'ranking';
      } else if (sub === 'proxima') {
        if (st.qIdx + 1 < st.questoes.length) {
          st.qIdx += 1;
          st.fase = 'pergunta';
          st.tempoLim = (st.questoes[st.qIdx] && st.questoes[st.qIdx].tempo) || 30;
          st.qInicioMs = agora + LEITURA_ARENA_MS;
        } else {
          st.fase = 'fim';
        }
      } else if (sub === 'mais_tempo') {
        if (st.fase === 'pergunta') {
          const extra = Math.max(5, Math.min(180, parseInt(params.extra, 10) || 30));
          st.tempoLim = Math.min(360, (st.tempoLim || 30) + extra);
        }
      } else if (sub === 'fim') {
        st.fase = 'fim';
      } else {
        return responderJson({ ok: false, erro: 'Transição inválida.' });
      }
      cache.put(chaveCache, JSON.stringify(st), TTL);
      return responderJson({ ok: true, fase: st.fase, qIdx: st.qIdx, tempoLim: st.tempoLim });
    }

    if (acao === 'arena_salvar_resumo') {
      if (st.resumoSalvo) return responderJson({ ok: true, jaSalvo: true });
      const ss = obterPlanilha();
      const abaP = obterAbaPassaportes(ss);
      const rankingFull = ordenarRankingArena_(st.jogadores);
      let salvos = 0;

      // Fluxo exclusivo da Avaliação Diagnóstica: grava matriz completa aluno × questão
      // em DiagnosticoRespostas e marca apenas participação neutra no Passaporte (sem estrelas/ranking)
      if (st.modo === 'diagnostico') {
        const sessaoId = st.pin + ':' + (st.modulo || '');
        let linhasGravadas = 0;
        try {
          const abaDiag = obterAbaDiagnosticoRespostas_(ss);
          if (abaDiag) {
            let jaExiste = false;
            const ultD = abaDiag.getLastRow();
            if (ultD >= 2) {
              const sIds = abaDiag.getRange(2, 2, ultD - 1, 1).getValues();
              for (let di = 0; di < sIds.length; di++) {
                if (String(sIds[di][0] || '') === sessaoId) { jaExiste = true; break; }
              }
            }
            if (!jaExiste) {
              const rowsBatch = [];
              const isoNow = new Date(agora).toISOString();
              st.questoes.forEach((q, qi) => {
                const rq = (st.respostas && st.respostas[String(qi)]) || {};
                Object.keys(rq).forEach(cidK => {
                  const r = rq[cidK];
                  const jogM = st.jogadores[cidK] || {};
                  const distTxt = (!r.ok && Array.isArray(q.distratores)) ? String(q.distratores[r.idx] || '') : '';
                  rowsBatch.push([
                    isoNow, sessaoId, st.pin, st.turma || jogM.turma || '', st.serie || '',
                    st.bloco || 0, cidK, jogM.chave || '', jogM.nome || '',
                    q.id, q.ordem || (qi + 1), q.anoOrigem || '', q.eixo || '', q.habilidade || '', q.dimensao || '',
                    r.idx, q.correta, r.ok ? 1 : 0, r.ms || 0, distTxt
                  ]);
                });
              });
              if (rowsBatch.length) {
                abaDiag.getRange(abaDiag.getLastRow() + 1, 1, rowsBatch.length, 20).setValues(rowsBatch);
                linhasGravadas = rowsBatch.length;
              }
            }
          }
        } catch (errDiag) {}

        if (abaP && abaP.getLastRow() >= 2 && rankingFull.length) {
          const valoresD = abaP.getRange(2, 1, abaP.getLastRow() - 1, 8).getValues();
          const mapaLinhaD = {};
          for (let i = 0; i < valoresD.length; i++) {
            mapaLinhaD[String(valoresD[i][0] || '').trim().toUpperCase()] = { linha: i + 2, json: String(valoresD[i][7] || '{}') };
          }
          rankingFull.forEach(j => {
            const reg = st.jogadores[j.cid];
            const chaveAl = reg && reg.chave ? String(reg.chave).toUpperCase() : '';
            const hit = mapaLinhaD[chaveAl];
            if (!hit) return;
            let pacote = {};
            try { pacote = JSON.parse(hit.json); } catch (e) { pacote = {}; }
            if (!pacote.e || typeof pacote.e !== 'object') pacote.e = {};
            if (!pacote.e.cmat_diagnosticos_v1 || typeof pacote.e.cmat_diagnosticos_v1 !== 'object') {
              pacote.e.cmat_diagnosticos_v1 = { blocos: {} };
            }
            const kBloco = String(st.serie && st.bloco ? (st.serie + '-b' + st.bloco) : st.modulo);
            pacote.e.cmat_diagnosticos_v1.blocos[kBloco] = { concluido: true, ts: agora };
            const novoJson = JSON.stringify(pacote);
            if (novoJson.length <= 48000) {
              abaP.getRange(hit.linha, 8).setValue(novoJson);
              salvos++;
            }
          });
        }
        st.resumoSalvo = true;
        cache.put(chaveCache, JSON.stringify(st), TTL);
        return responderJson({ ok: true, diagnostico: true, linhasGravadas: linhasGravadas, salvos: salvos });
      }

      if (abaP && abaP.getLastRow() >= 2 && rankingFull.length) {
        const valores = abaP.getRange(2, 1, abaP.getLastRow() - 1, 8).getValues();
        const mapaLinha = {};
        for (let i = 0; i < valores.length; i++) {
          mapaLinha[String(valores[i][0] || '').trim().toUpperCase()] = { idx: i, linha: i + 2, json: String(valores[i][7] || '{}') };
        }
        rankingFull.forEach((j, pos) => {
          const reg = st.jogadores[j.cid];
          const chaveAl = reg && reg.chave ? String(reg.chave).toUpperCase() : '';
          const hit = mapaLinha[chaveAl];
          if (!hit) return;
          let pacote = {};
          try { pacote = JSON.parse(hit.json); } catch (e) { pacote = {}; }
          if (!pacote.e || typeof pacote.e !== 'object') pacote.e = {};
          if (!pacote.e.cmat_arena_historico_v1 || typeof pacote.e.cmat_arena_historico_v1 !== 'object') {
            pacote.e.cmat_arena_historico_v1 = { partidas: 0, podios: 0, acertos: 0, questoes: 0, melhorPts: 0, registros: {} };
          }
          const ah = pacote.e.cmat_arena_historico_v1;
          if (!ah.selos || typeof ah.selos !== 'object') ah.selos = {};
          const sid = st.modulo + ':' + st.modo + ':' + st.pin;
          if (!ah.registros[sid]) {
            ah.partidas = (ah.partidas || 0) + 1;
            ah.selos.presenca = (ah.selos.presenca || 0) + 1;
            if (st.modo === 'fechamento' && pos < 3 && j.pts > 0) {
              ah.podios = (ah.podios || 0) + 1;
              ah.selos.podio = (ah.selos.podio || 0) + 1;
            }
            const totalQ = st.questoes.length;
            const acertosJ = j.acertos || 0;
            ah.acertos = (ah.acertos || 0) + acertosJ;
            ah.questoes = (ah.questoes || 0) + totalQ;
            if (totalQ > 0 && (acertosJ / totalQ) >= 0.8) {
              ah.selos.mestre_cap = (ah.selos.mestre_cap || 0) + 1;
            }
            if (st.modo === 'fechamento' && j.pts > (ah.melhorPts || 0)) ah.melhorPts = j.pts;
            ah.registros[sid] = { ts: agora, modo: st.modo, pos: pos + 1, acertos: acertosJ, total: totalQ, pts: st.modo === 'fechamento' ? j.pts : 0 };

            // Regra B (K1 Sala): concede 1–3 ★ fixas SEM fator velocidade (teto 3 ★ por capítulo)
            if (String(st.modulo || '').indexOf('arena-k1-') === 0 && totalQ > 0) {
              if (!pacote.p || typeof pacote.p !== 'object') pacote.p = {};
              const estK1 = calcularEstrelasArenaK1_(acertosJ, totalQ);
              const atualP = pacote.p[st.modulo] || { estrelas: 0, melhorPts: 0, melhorAcertos: 0, total: totalQ };
              const agoraSeg = Math.floor(agora / 1000);
              pacote.p[st.modulo] = {
                estrelas: Math.max(Number(atualP.estrelas || 0), estK1),
                melhorPts: 0, // sem distorção de velocidade na soma de recordes
                melhorAcertos: Math.max(Number(atualP.melhorAcertos || 0), acertosJ),
                total: totalQ,
                tent: Math.max(0, Number(atualP.tent || 0)) + 1,
                prim: atualP.prim !== undefined ? atualP.prim : acertosJ,
                ult: acertosJ,
                tsPrim: Number(atualP.tsPrim || 0) > 0 ? Number(atualP.tsPrim) : agoraSeg,
                tsUlt: agoraSeg
              };
            }

            const novoJson = JSON.stringify(pacote);
            if (novoJson.length <= 48000) {
              const estrelasAtualizadas = contarEstrelas(pacote.p);
              const agoraIso = new Date(agora).toISOString();
              abaP.getRange(hit.linha, 6, 1, 3).setValues([[estrelasAtualizadas, agoraIso, novoJson]]);
              salvos++;
            }
          }
        });
        if (salvos > 0) invalidarCacheRankingSeries();
      }

      // Registra alertas (< 50% de acerto) para o painel do professor
      try {
        const abaA = obterAbaArenaAlertas_(ss);
        if (abaA) {
          st.questoes.forEach((q, qi) => {
            const rq = (st.respostas && st.respostas[String(qi)]) || {};
            let tot = 0, ac = 0;
            Object.keys(rq).forEach(tk => { tot++; if (rq[tk].ok) ac++; });
            const pct = tot > 0 ? Math.round((ac / tot) * 100) : 100;
            if (tot > 0 && pct < 50) {
              const resumoQ = String(q.q || '').replace(/<[^>]+>/g, '').slice(0, 140);
              abaA.appendRow([new Date(), st.modulo, st.modo, q.id, pct, tot, resumoQ]);
            }
          });
        }
      } catch (errA) {}

      st.resumoSalvo = true;
      cache.put(chaveCache, JSON.stringify(st), TTL);
      return responderJson({ ok: true, salvos: salvos });
    }

    if (acao === 'arena_encerrar') {
      cache.remove(chaveCache);
      cache.remove('QZ_CMAT_SVG_' + pinReq);
      return responderJson({ ok: true, encerrada: true });
    }

    return responderJson({ ok: false, erro: 'Ação de Arena inválida.' });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

/* =========================================================================
   AVALIAÇÕES DIAGNÓSTICAS CMAT — Banco Privado & Matriz Aluno × Questão
   Abas privadas: DiagnosticoBanco (21 cols) e DiagnosticoRespostas (20 cols)
   ========================================================================= */
function obterAbaDiagnosticoBanco_(ss) {
  if (!ss) return null;
  let aba = ss.getSheetByName('DiagnosticoBanco');
  if (!aba) {
    aba = ss.insertSheet('DiagnosticoBanco');
    aba.appendRow([
      'chave_bloco', 'serie', 'bloco', 'titulo_bloco',
      'q_id', 'ordem', 'ano_origem', 'eixo', 'habilidade', 'dimensao', 'nivel', 'tempo',
      'pergunta', 'svg', 'alt_a', 'alt_b', 'alt_c', 'alt_d', 'correta_idx', 'distratores_json', 'res'
    ]);
    aba.setFrozenRows(1);
  }
  return aba;
}

function obterAbaDiagnosticoRespostas_(ss) {
  if (!ss) return null;
  let aba = ss.getSheetByName('DiagnosticoRespostas');
  if (!aba) {
    aba = ss.insertSheet('DiagnosticoRespostas');
    aba.appendRow([
      'DataHora', 'SessaoId', 'Pin', 'Turma', 'Serie', 'Bloco',
      'ChaveHash', 'ChaveAluno', 'Codinome',
      'QuestaoId', 'Ordem', 'AnoOrigem', 'Eixo', 'Habilidade', 'Dimensao',
      'AltIdx', 'CorretaIdx', 'Acertou', 'TempoMs', 'Distrator'
    ]);
    aba.setFrozenRows(1);
  }
  return aba;
}

function validarSenhaDiag_(senhaDigitada) {
  const authA = validarSenhaArena_(senhaDigitada);
  if (authA.ok) return authA;
  if (validarSenhaPainel_(senhaDigitada)) return { ok: true };
  return authA;
}

function tratarDiagnosticoCMAT(acao, params) {
  const auth = validarSenhaDiag_(params.senha || params.token);
  if (!auth.ok) return responderJson({ ok: false, authErro: true, erro: auth.erro });

  const ss = obterPlanilha();

  if (acao === 'diag_buscar_bloco') {
    const chaveBloco = String(params.chaveBloco || params.chave || '').trim().toLowerCase();
    if (!chaveBloco) return responderJson({ ok: false, erro: 'Informe chaveBloco (ex.: 7ano-b1).' });
    const aba = obterAbaDiagnosticoBanco_(ss);
    const ult = aba ? aba.getLastRow() : 0;
    if (!aba || ult < 2) {
      return responderJson({
        ok: false,
        vazia: true,
        erro: 'A aba privada DiagnosticoBanco está vazia. Importe o arquivo diagnostico-importar-sheets.tsv.'
      });
    }
    const rows = aba.getRange(2, 1, ult - 1, 21).getValues();
    let titulo = '', serie = '', bloco = 0;
    const questoes = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (String(r[0] || '').trim().toLowerCase() !== chaveBloco) continue;
      if (!titulo) {
        serie = String(r[1] || '').trim();
        bloco = parseInt(r[2], 10) || 0;
        titulo = String(r[3] || '').trim();
      }
      let dist = [];
      try { dist = JSON.parse(String(r[19] || '[]')); } catch (e) { dist = []; }
      const tempoP = parseInt(r[11], 10);
      questoes.push({
        id: String(r[4] || ('diag-q' + (questoes.length + 1))),
        ordem: parseInt(r[5], 10) || (questoes.length + 1),
        anoOrigem: String(r[6] || '').trim(),
        eixo: String(r[7] || '').trim(),
        habilidade: String(r[8] || '').trim(),
        dimensao: String(r[9] || 'conceitual').trim(),
        nivel: String(r[10] || 'media').toLowerCase(),
        tempo: (isFinite(tempoP) && tempoP >= 10) ? Math.min(300, tempoP) : 60,
        q: String(r[12] || ''),
        svg: String(r[13] || ''),
        alts: [String(r[14] || ''), String(r[15] || ''), String(r[16] || ''), String(r[17] || '')],
        correta: Math.max(0, Math.min(3, parseInt(r[18], 10) || 0)),
        distratores: Array.isArray(dist) ? dist.slice(0, 4) : [],
        res: String(r[20] || ''),
        origemLabel: 'Bloco ' + (bloco || 1)
      });
    }
    questoes.sort((a, b) => a.ordem - b.ordem);
    if (!questoes.length) {
      return responderJson({ ok: false, erro: 'Bloco "' + chaveBloco + '" não encontrado em DiagnosticoBanco.' });
    }
    return responderJson({
      ok: true,
      chave: chaveBloco,
      serie: serie,
      bloco: bloco,
      titulo: titulo || ('Avaliação Diagnóstica — ' + chaveBloco),
      total: questoes.length,
      questoes: questoes
    });
  }

  if (acao === 'diag_listar_relatorio') {
    const turmaF = String(params.turma || '').trim();
    const serieF = String(params.serie || '').trim();
    const blocoF = parseInt(params.bloco, 10) || 0;
    const aba = obterAbaDiagnosticoRespostas_(ss);
    const ult = aba ? aba.getLastRow() : 0;
    if (!aba || ult < 2) {
      return responderJson({ ok: true, registros: [], totalLinhas: 0 });
    }
    const rows = aba.getRange(2, 1, ult - 1, 20).getValues();
    const out = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const turma = String(r[3] || '').trim();
      const serie = String(r[4] || '').trim();
      const bloco = parseInt(r[5], 10) || 0;
      if (turmaF && turmaF !== 'TODAS' && turma !== turmaF) continue;
      if (serieF && serie !== serieF) continue;
      if (blocoF > 0 && bloco !== blocoF) continue;
      out.push({
        dataHora: r[0] ? new Date(r[0]).toISOString() : '',
        sessaoId: String(r[1] || ''),
        pin: String(r[2] || ''),
        turma: turma,
        serie: serie,
        bloco: bloco,
        chaveHash: String(r[6] || ''),
        chaveAluno: String(r[7] || ''),
        nome: String(r[8] || ''),
        qId: String(r[9] || ''),
        ordem: parseInt(r[10], 10) || 0,
        anoOrigem: String(r[11] || ''),
        eixo: String(r[12] || ''),
        habilidade: String(r[13] || ''),
        dimensao: String(r[14] || ''),
        altIdx: parseInt(r[15], 10),
        corretaIdx: parseInt(r[16], 10),
        ok: Number(r[17]) === 1,
        ms: parseInt(r[18], 10) || 0,
        distrator: String(r[19] || '')
      });
    }
    return responderJson({ ok: true, registros: out, totalLinhas: out.length });
  }

  if (acao === 'diag_liberar_devolutiva') {
    const turmaT = String(params.turma || '').trim();
    const serieT = String(params.serie || '').trim();
    if (!turmaT || !serieT) {
      return responderJson({ ok: false, erro: 'Informe turma e serie para liberar a devolutiva.' });
    }
    if (['7ano', '8ano', '9ano'].indexOf(serieT) === -1) {
      return responderJson({ ok: false, erro: 'Série inválida.' });
    }
    const abaBanco = obterAbaDiagnosticoBanco_(ss);
    const abaResp = obterAbaDiagnosticoRespostas_(ss);
    const abaP = obterAbaPassaportes(ss);
    if (!abaBanco || abaBanco.getLastRow() < 2 || !abaResp || abaResp.getLastRow() < 2 || !abaP || abaP.getLastRow() < 2) {
      return responderJson({ ok: false, erro: 'Dados insuficientes em DiagnosticoBanco, DiagnosticoRespostas ou Passaportes.' });
    }

    const qMapa = {};
    const bRows = abaBanco.getRange(2, 1, abaBanco.getLastRow() - 1, 21).getValues();
    for (let i = 0; i < bRows.length; i++) {
      const r = bRows[i];
      if (String(r[1] || '').trim() !== serieT) continue;
      const qid = String(r[4] || '').trim();
      if (!qid) continue;
      const nivRaw = String(r[10] || 'media').toLowerCase();
      qMapa[qid] = {
        id: qid,
        bloco: parseInt(r[2], 10) || 1,
        tituloBloco: String(r[3] || '').trim(),
        habilidade: String(r[8] || '').trim(),
        nivel: nivRaw === 'dificil' ? 3 : (nivRaw === 'facil' ? 1 : 2),
        enunciado: String(r[12] || ''),
        opcoes: [String(r[14] || ''), String(r[15] || ''), String(r[16] || ''), String(r[17] || '')],
        correta: Math.max(0, Math.min(3, parseInt(r[18], 10) || 0)),
        explicacao: String(r[20] || '')
      };
    }

    const porAluno = {};
    const rRows = abaResp.getRange(2, 1, abaResp.getLastRow() - 1, 20).getValues();
    for (let i = 0; i < rRows.length; i++) {
      const r = rRows[i];
      if (String(r[3] || '').trim() !== turmaT) continue;
      const chAl = String(r[7] || '').trim().toUpperCase();
      const qid = String(r[9] || '').trim();
      const hab = String(r[13] || '').trim();
      const ok = Number(r[17]) === 1;
      if (!chAl || !qid) continue;
      if (!porAluno[chAl]) porAluno[chAl] = { erros: {}, habStats: {}, blocos: {} };
      const stA = porAluno[chAl];
      stA.blocos[String(parseInt(r[5], 10) || 0)] = true;
      if (hab) {
        if (!stA.habStats[hab]) stA.habStats[hab] = { ok: 0, tot: 0 };
        stA.habStats[hab].tot += 1;
        if (ok) stA.habStats[hab].ok += 1;
      }
      if (!ok && qMapa[qid]) stA.erros[qid] = qMapa[qid];
    }

    const chavesAl = Object.keys(porAluno);
    if (!chavesAl.length) {
      return responderJson({ ok: false, erro: 'Nenhuma resposta encontrada para a turma ' + turmaT + '.' });
    }

    const lock = LockService.getScriptLock();
    let alunosAtualizados = 0;
    let questoesEnviadas = 0;
    try {
      lock.waitLock(12000);
      const pVals = abaP.getRange(2, 1, abaP.getLastRow() - 1, 8).getValues();
      const mapaLinhaP = {};
      for (let i = 0; i < pVals.length; i++) {
        mapaLinhaP[String(pVals[i][0] || '').trim().toUpperCase()] = { linha: i + 2, json: String(pVals[i][7] || '{}') };
      }
      const chaveCaderno = 'cmat_caderno_erros_' + serieT + '_v1';
      const agoraMs = Date.now();

      chavesAl.forEach(chAl => {
        const hit = mapaLinhaP[chAl];
        if (!hit) return;
        let pacote = {};
        try { pacote = JSON.parse(hit.json); } catch (e) { pacote = {}; }
        if (!pacote.e || typeof pacote.e !== 'object') pacote.e = {};
        const listaAtual = Array.isArray(pacote.e[chaveCaderno]) ? pacote.e[chaveCaderno].slice() : [];
        const porChave = {};
        listaAtual.forEach(it => { if (it && it.chave) porChave[it.chave] = true; });

        const infoA = porAluno[chAl];
        Object.keys(infoA.erros).forEach(qid => {
          const q = infoA.erros[qid];
          const chaveItem = String(q.enunciado).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 180);
          if (!chaveItem || porChave[chaveItem]) return;
          listaAtual.unshift({
            chave: chaveItem,
            atividadeId: 'diag-' + serieT + '-b' + q.bloco,
            titulo: 'Diagnóstica • Bloco ' + q.bloco,
            nivel: q.nivel,
            enunciado: q.enunciado,
            opcoes: q.opcoes.slice(),
            correta: q.correta,
            explicacao: q.explicacao,
            habilidade: q.habilidade,
            origem: 'diagnostica',
            erros: 1,
            ts: agoraMs
          });
          porChave[chaveItem] = true;
          questoesEnviadas++;
        });
        pacote.e[chaveCaderno] = listaAtual.slice(0, 45);

        const prio = [];
        Object.keys(infoA.habStats).forEach(h => {
          const stH = infoA.habStats[h];
          if (stH.tot > 0 && (stH.ok / stH.tot) < 0.5) prio.push(h);
        });
        if (!pacote.e.cmat_diagnosticos_v1 || typeof pacote.e.cmat_diagnosticos_v1 !== 'object') {
          pacote.e.cmat_diagnosticos_v1 = { blocos: {} };
        }
        pacote.e.cmat_diagnosticos_v1.devolutivaLiberada = true;
        pacote.e.cmat_diagnosticos_v1.tsDevolutiva = agoraMs;
        pacote.e.cmat_diagnosticos_v1.habilidadesPrioritarias = prio;

        const novoJson = JSON.stringify(pacote);
        if (novoJson.length <= 48000) {
          abaP.getRange(hit.linha, 8).setValue(novoJson);
          alunosAtualizados++;
        }
      });
    } finally {
      try { lock.releaseLock(); } catch (e) {}
    }

    return responderJson({
      ok: true,
      turma: turmaT,
      serie: serieT,
      alunosAtualizados: alunosAtualizados,
      questoesEnviadas: questoesEnviadas
    });
  }

  return responderJson({ ok: false, erro: 'Ação diagnóstica inválida.' });
}
