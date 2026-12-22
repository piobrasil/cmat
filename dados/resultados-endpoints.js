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
window.CMAT_RESULTADOS_ENDPOINT_8ANO = window.CMAT_RESULTADOS_ENDPOINT_8ANO || 'https://script.google.com/macros/s/AKfycbyQ4zMSPz4PR9HWs6VhrBaS1Ka89fGeZqtkruAliejLTo1FQHAk6EG5CL_sp0th1nAo/exec';

// 7º Ano (117 módulos) — já ativo:
window.CMAT_RESULTADOS_ENDPOINT_7ANO = window.CMAT_RESULTADOS_ENDPOINT_7ANO || 'https://script.google.com/macros/s/AKfycbzIWzgyM2F-2XMtnOgReKiDs8OnsC5RzSSCD2xlTtI2VrJhrleI6MAWN_7pT6VOnDVLUA/exec';

// Opcional: sobrescreva a URL de um módulo específico se algum dia precisar:
window.CMAT_RESULTADOS_ENDPOINTS = window.CMAT_RESULTADOS_ENDPOINTS || {
  // Exemplo de override individual:
  // "9ef-l02-mod-22-23": "https://script.google.com/macros/s/OUTRO_ID/exec",
};

