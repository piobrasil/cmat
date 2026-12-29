/**
 * CMAT — Planilha PRIVADA "De-Para" (Chave ↔ Nome Real)
 * -------------------------------------------------------------------------
 * SEGURANÇA E LGPD:
 *  - Crie uma SEGUNDA Planilha Google SEPARADA no seu Google Drive
 *    (ex.: "CMAT 2027 — De-Para PRIVADO (NÃO COMPARTILHAR)").
 *  - Cole este código em Extensões → Apps Script.
 *  - Implante como App da Web com:
 *      • Executar como: Eu
 *      • Quem tem acesso: SOMENTE EU   <--- OBRIGATÓRIO!
 *
 *  Assim, NENHUM aluno nem a API pública da CMAT jamais têm acesso aos
 *  nomes reais. Somente você, autenticado na sua conta Google, pode abrir
 *  a planilha ou exportar o CSV para cruzar na Central do Professor.
 *
 * Estrutura da aba "DePara":
 *   Chave | Nome | Turma | Status | Observacoes | EmitidaEm
 */

const NOME_ABA_DEPARA = 'DePara';
// Opcional: só preencha se você criou este Apps Script FORA da planilha (via script.google.com).
// Se abriu pela própria Planilha (Extensões → Apps Script), pode deixar vazio ''.
const SPREADSHEET_ID_DEPARA = '';

function obterPlanilhaDePara_() {
  if (SPREADSHEET_ID_DEPARA) {
    return SpreadsheetApp.openById(SPREADSHEET_ID_DEPARA);
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

function obterAbaDePara_() {
  const ss = obterPlanilhaDePara_();
  if (!ss) {
    throw new Error('Planilha não vinculada. Abra sua Planilha privada → Extensões → Apps Script, OU preencha SPREADSHEET_ID_DEPARA com o ID da planilha.');
  }
  let aba = ss.getSheetByName(NOME_ABA_DEPARA);
  if (!aba) {
    aba = ss.insertSheet(NOME_ABA_DEPARA);
    aba.appendRow(['Chave', 'Nome', 'Turma', 'Status', 'Observacoes', 'EmitidaEm']);
    aba.setFrozenRows(1);
  }
  return aba;
}

function responderJsonPrivado_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const aba = obterAbaDePara_();
  const ult = aba.getLastRow();
  const lista = [];
  if (ult >= 2) {
    const rows = aba.getRange(2, 1, ult - 1, 6).getValues();
    rows.forEach(r => {
      const chave = String(r[0] || '').trim().toUpperCase();
      const nome = String(r[1] || '').trim();
      if (!chave || !nome) return;
      lista.push({
        chave: chave,
        nome: nome,
        turma: String(r[2] || '').trim(),
        status: String(r[3] || 'ativa').trim(),
        obs: String(r[4] || '').trim(),
        emitidaEm: String(r[5] || '')
      });
    });
  }
  if (String(params.formato || '').toLowerCase() === 'csv') {
    const csv = ['Chave;Nome;Turma;Status;Observacoes'].concat(
      lista.map(it => [it.chave, it.nome, it.turma, it.status, it.obs].join(';'))
    ).join('\n');
    return ContentService.createTextOutput(csv).setMimeType(ContentService.MimeType.CSV);
  }
  return responderJsonPrivado_({ ok: true, total: lista.length, depara: lista });
}
