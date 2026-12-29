/* =========================================================================
   CMAT — Mapa Central de Endpoints (Google Apps Script) do Painel de Resultados
   -------------------------------------------------------------------------
   MODO RECOMENDADO (1 único App da Web para todos os 93 módulos):
   1. Crie a planilha "CMAT — Diário de Tarefas 9º Ano" no Google Drive.
   2. Cole scripts/apps-script-diario-tarefas.gs em Extensões → Apps Script.
   3. Implante uma única vez como App da Web e cole a URL (/exec) abaixo em
      CMAT_RESULTADOS_ENDPOINT_CENTRAL.

   Todas as páginas de módulos usarão essa URL automaticamente, exibindo os
   resultados em sala e atualizando o Diário de Tarefas sem duplicação.
   ========================================================================= */
// 9º Ano (93 módulos) — já ativo:
window.CMAT_RESULTADOS_ENDPOINT_CENTRAL = window.CMAT_RESULTADOS_ENDPOINT_CENTRAL || 'https://script.google.com/macros/s/AKfycbxRprDJ0ClsAqe44AZeR3vToiVPCvaf5vH44PmgUimZuxYOPZ48Uz0iIW11l-zI4tV7KA/exec';

// 8º Ano (94 módulos) — já ativo:
window.CMAT_RESULTADOS_ENDPOINT_8ANO = window.CMAT_RESULTADOS_ENDPOINT_8ANO || 'https://script.google.com/macros/s/AKfycbyvh4zIzf9RrupI0pObSammhDqpMRjBirFVhSLUj3ZlNKDxiK-HmExo00ONYUagxoLaxw/exec';

// 7º Ano (117 módulos) — já ativo:
window.CMAT_RESULTADOS_ENDPOINT_7ANO = window.CMAT_RESULTADOS_ENDPOINT_7ANO || 'https://script.google.com/macros/s/AKfycbzIWzgyM2F-2XMtnOgReKiDs8OnsC5RzSSCD2xlTtI2VrJhrleI6MAWN_7pT6VOnDVLUA/exec';

// Ranking / Passaportes / Painel de Engajamento do Professor — já ativo:
window.CMAT_RANKING_ENDPOINT = window.CMAT_RANKING_ENDPOINT || 'https://script.google.com/macros/s/AKfycbxJOrE-nq3MlUR53eNN93Fpk2Ugcx4wOF9qla-U-RlNLtGdeqTitemiie6L9mbw30lzkw/exec';

// Ordem e trava remota de livros (multi-série) — já ativo:
window.CMAT_ORDEM_LIVROS_ENDPOINT = window.CMAT_ORDEM_LIVROS_ENDPOINT || 'https://script.google.com/macros/s/AKfycbwkgXE0Lu3_aCRxc7FkpYK4uhUHhMoL6ajIne5OPW-vanrlTZ6RJW1MXkX-fRB2g4SGRg/exec';

// Turmas ativas em 2027 (fonte única compartilhada por perfil, colaboradores e painel)
// Para 2028, basta ajustar '9ano' (ex.: incluir '9º 2') neste único arquivo.
window.CMAT_TURMAS_ATIVAS = window.CMAT_TURMAS_ATIVAS || {
  porSerie: {
    '9ano': ['9º 1'],
    '8ano': ['8º 1', '8º 2'],
    '7ano': ['7º 1', '7º 2'],
    '6ano': ['6º 1', '6º 2']
  },
  todas: ['7º 1', '7º 2', '8º 1', '8º 2', '9º 1']
};

// Opcional: sobrescreva a URL de um módulo específico se algum dia precisar:
window.CMAT_RESULTADOS_ENDPOINTS = window.CMAT_RESULTADOS_ENDPOINTS || {
  // Exemplo de override individual:
  // "9ef-l02-mod-22-23": "https://script.google.com/macros/s/OUTRO_ID/exec",
};

