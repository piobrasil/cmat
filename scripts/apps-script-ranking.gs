/**
 * CMAT — Ranking TOP 5 Compartilhado entre Dispositivos (Google Apps Script - Opcional)
 *
 * Por padrão, a CMAT opera 100% offline usando localStorage no navegador do aluno.
 * Caso deseje compartilhar o TOP 5 entre vários dispositivos
 * conectados à internet, publique este script seguindo os passos abaixo:
 *
 * 1. Acesse https://script.google.com e crie um "Novo projeto".
 * 2. Cole todo este arquivo e salve.
 * 3. Clique em "Implantar" -> "Nova implantação":
 *    - Tipo: "App da Web"
 *    - Executar como: "Eu"
 *    - Quem pode acessar: "Qualquer pessoa"
 * 4. Copie a URL gerada (/exec) e cole em URL_RANKING_REMOTO no arquivo
 *    assets/js/cmat-perfil.js.
 */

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

function responderJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function codinomeEhValido(nome) {
  const partes = String(nome || '').trim();
  return TITULOS_VALIDOS.some(t =>
    SOBRENOMES_VALIDOS.some(s => (t + ' ' + s) === partes)
  );
}

function ordenarRanking(lista) {
  const mapa = {};
  (lista || []).forEach(item => {
    const chave = item.nome + '|' + item.turma;
    const prev = mapa[chave];
    if (!prev || item.pontos > prev.pontos || (item.pontos === prev.pontos && item.acertos > prev.acertos)) {
      mapa[chave] = item;
    }
  });
  return Object.keys(mapa)
    .map(k => mapa[k])
    .sort((a, b) => (b.pontos - a.pontos) || (b.acertos - a.acertos) || (b.ts - a.ts))
    .slice(0, 100);
}

function doGet(e) {
  const tipo = String((e && e.parameter && e.parameter.tipo) || '').trim();
  const props = PropertiesService.getScriptProperties();

  if (tipo === 'easter_eggs') {
    const bruto = props.getProperty('EE_CONTADORES');
    const contadores = bruto ? JSON.parse(bruto) : {};
    return responderJson({ ok: true, tipo: 'easter_eggs', contadores: contadores });
  }

  const atividade = String((e && e.parameter && e.parameter.atividade) || '').trim();
  if (!atividade) {
    return responderJson({ ok: false, erro: 'Parâmetro atividade obrigatório.' });
  }
  const bruto = props.getProperty('TOP5_' + atividade);
  const lista = bruto ? JSON.parse(bruto) : [];
  return responderJson({ ok: true, atividade: atividade, top5: lista });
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

  // Se o script estiver vinculado a uma Planilha Google, registra também na aba "EasterEggs"
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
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
    const atividade = String(corpo.atividade || '').trim();
    const reg = corpo.registro || {};

    if (!atividade || !/^[a-z0-9\-]+$/i.test(atividade)) {
      return responderJson({ ok: false, erro: 'Identificador de atividade inválido.' });
    }
    if (!codinomeEhValido(reg.nome)) {
      return responderJson({ ok: false, erro: 'Codinome fora das listas oficiais.' });
    }
    const turma = TURMAS_VALIDAS.indexOf(reg.turma) !== -1 ? reg.turma : '9º 1';
    const pontos = Math.max(0, Math.min(10000, Math.round(Number(reg.pontos || 0))));
    const acertos = Math.max(0, Math.min(20, Math.round(Number(reg.acertos || 0))));
    const total = Math.max(1, Math.min(20, Math.round(Number(reg.total || 8))));

    const props = PropertiesService.getScriptProperties();
    const chave = 'TOP5_' + atividade;
    const bruto = props.getProperty(chave);
    const lista = bruto ? JSON.parse(bruto) : [];

    lista.push({
      nome: reg.nome,
      turma: turma,
      skin: String(reg.skin || 'astro'),
      cor: String(reg.cor || '#22d3ee'),
      pontos: pontos,
      acertos: acertos,
      total: total,
      ts: Date.now()
    });

    const ranking = ordenarRanking(lista);
    props.setProperty(chave, JSON.stringify(ranking));

    return responderJson({ ok: true, atividade: atividade, top5: ranking.slice(0, 5), geral: ranking });
  } catch (err) {
    return responderJson({ ok: false, erro: 'Erro ao registrar pontuação.' });
  }
}
