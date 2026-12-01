/**
 * CMAT — Configuração Permanente da Ordem dos Livros (Google Apps Script)
 *
 * Como publicar (1 única vez):
 * 1. Acesse https://script.google.com e crie um "Novo projeto".
 * 2. Apague o conteúdo inicial e cole todo este arquivo.
 * 3. Altere SENHA_PROFESSOR abaixo para a senha que você desejar.
 * 4. Clique em "Implantar" -> "Nova implantação".
 *    - Tipo: "App da Web"
 *    - Executar como: "Eu"
 *    - Quem pode acessar: "Qualquer pessoa"
 * 5. Autorize o script na sua conta Google e copie a URL gerada (termina em /exec).
 * 6. Cole essa URL em URL_CONFIG_ORDEM no arquivo assets/js/cmat-core.js.
 */

const SENHA_PROFESSOR = 'TROQUE_PELA_SUA_SENHA';
const CHAVE_LIVRO = 'CMAT_LIVRO_INICIAL';

function responderJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const props = PropertiesService.getScriptProperties();
  const salvo = parseInt(props.getProperty(CHAVE_LIVRO) || '1', 10);
  const livroInicial = (!isNaN(salvo) && salvo >= 1 && salvo <= 9) ? salvo : 1;

  return responderJson({
    ok: true,
    livro_inicial: livroInicial
  });
}

function doPost(e) {
  try {
    const corpo = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    const senha = String(corpo.senha || '').trim();
    const livro = parseInt(corpo.livro_inicial, 10);

    if (senha !== SENHA_PROFESSOR) {
      return responderJson({ ok: false, erro: 'Senha incorreta.' });
    }

    if (isNaN(livro) || livro < 1 || livro > 9) {
      return responderJson({ ok: false, erro: 'Informe um número inteiro de 1 a 9.' });
    }

    PropertiesService.getScriptProperties().setProperty(CHAVE_LIVRO, String(livro));

    return responderJson({
      ok: true,
      livro_inicial: livro
    });
  } catch (err) {
    return responderJson({ ok: false, erro: 'Erro ao processar solicitação.' });
  }
}
