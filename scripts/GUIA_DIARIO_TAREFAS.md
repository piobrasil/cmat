# Guia Rápido — Diário de Tarefas Centralizado (CMAT • 9º Ano)

Este guia configura **1 única Planilha-Mestre** e **1 único Apps Script** para:
- Conectar todos os **93 módulos** do Painel **Resultados da Turma** na CMAT;
- Identificar cada aluno de forma única pelo **e-mail institucional do Google Sala de Aula**;
- Atualizar automaticamente (sem duplicar linhas ou colunas) o **Diário de Tarefas** toda vez que você abrir o painel em sala;
- Permitir **travar o horário de cada turma** após a correção em sala (evitando envios pós-gabarito);
- Calcular automaticamente a **Nota de Tarefas** com pesos ajustáveis (**Entrega + % de Acertos**), considerando sempre o **1º envio** do aluno.

---

## Passo 1 — Criar a Planilha-Mestre (1 única vez)
1. No seu Google Drive (na mesma conta Google dona dos 93 Formulários), crie uma nova **Planilha Google** chamada:
   > **`CMAT — Diário de Tarefas 9º Ano`**
2. Abra o menu **Extensões → Apps Script**.
3. Apague o conteúdo inicial e cole todo o código do arquivo `scripts/apps-script-diario-tarefas.gs`.
4. Na linha `var SENHA_PROFESSOR = 'cmat';`, mantenha ou ajuste a senha do professor (deve coincidir com a senha usada no painel da CMAT).
5. Clique em **Salvar** (ícone de disquete) e recarregue a janela da Planilha Google.

---

## Passo 2 — Rodar os 3 comandos do menu automático
Após recarregar a planilha, aparecerá o menu **`📘 CMAT • Diário de Tarefas`** na barra superior. Execute na ordem:

1. **`1. Preparar Estrutura da Planilha`**
   Cria automaticamente as 7 abas (`Resumo_Notas`, `Entregas`, `Acertos_Pct`, `Historico_Envios`, `Alunos`, `Config_Modulos` e `Cortes_Turmas`).
2. **`2. Mapear os 93 Formulários do Drive`**
   Localiza automaticamente todos os seus formulários cujo título contém `[CMAT • 9EF]` e preenche a aba `Config_Modulos` em ordem de Livro e Módulo.
3. **`3. Ativar Coleta de E-mail nos 93 Forms`**
   Ativa a coleta automática do **e-mail institucional** em todos os 93 formulários de uma só vez.
   *(Caso o script pause antes dos 6 minutos por limite do Google, basta clicar novamente no mesmo item — ele pula os que já foram configurados e conclui o restante.)*

---

## Passo 3 — (Recomendado) Colar a Lista Oficial de Chamada
Na aba **`Alunos`**, cole os alunos das suas turmas (ex.: `9º1`, `9º2`) com:
- **Coluna A:** E-mail institucional do aluno (o mesmo do Google Sala de Aula)
- **Coluna B:** Nome Oficial da chamada
- **Coluna C:** Turma (ex.: `9º1`)
- **Coluna D:** Nº da chamada (opcional)

> Mesmo se algum aluno novo entrar depois e responder um formulário antes de ser cadastrado na aba `Alunos`, o script o adiciona automaticamente sem perder o envio.

---

## Passo 4 — Publicar o App da Web (1 única vez)
1. No editor do Apps Script, clique em **Implantar → Nova implantação**.
2. Em **Selecionar tipo**, escolha **App da Web**.
3. Configure:
   - **Executar como:** `Eu`
   - **Quem tem acesso:** `Qualquer pessoa`
4. Clique em **Implantar**, autorize as permissões e copie a URL gerada (termina em `/exec`).
5. Cole essa URL no arquivo `dados/resultados-endpoints.js`, na variável:
   ```js
   window.CMAT_RESULTADOS_ENDPOINT_CENTRAL = 'https://script.google.com/macros/s/SUA_URL_AQUI/exec';
   ```
6. Pronto! Todos os **93 módulos** já estão conectados ao vivo e alimentando o Diário de Tarefas.

---

## Como usar no dia a dia em sala
1. **Na aula do `9º1`:** abra **🔒 RESULTADOS DA TURMA** no módulo do dia. O painel busca as respostas, mostra o Top 3 de erros e **já sincroniza o Diário de Tarefas** (`✓ Diário atualizado`).
2. Filtre a turma **`9º1`**, corrija os exercícios e revele o gabarito.
3. Ao terminar a correção do `9º1`, clique em **`📌 Travar 9º1`**.
   - As notas do `9º1` ficam consolidadas no Diário.
   - Se um aluno do `9º1` responder depois desse horário, o envio fica marcado como **`Pós-correção`** (não soma nota indevida).
4. **Na aula do `9º2` (mais tarde):** abra o mesmo painel! O `9º2` continua aberto normalmente, atualiza todas as entregas do `9º2` no Diário sem duplicar nada, e ao final você clica em **`📌 Travar 9º2`**.
5. **No fim do bimestre/trimestre:** abra a aba **`Resumo_Notas`** da planilha e ajuste as células amarelas no topo (`Peso Entrega`, `Peso Acertos` e `Nota Máxima`) para obter a Nota de Tarefas final de todos os alunos.
