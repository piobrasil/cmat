/**
 * CMAT — Configuração Permanente dos Livros (Google Apps Script)
 * Controla globalmente:
 *  - A ordem circular dos livros (livro_inicial: 1 a 9)
 *  - Quais livros (2 a 9) estão liberados/abertos para os alunos (livros_liberados)
 *
 * Como publicar (1ª vez) ou atualizar uma implantação existente:
 * 1. Acesse https://script.google.com e abra o projeto da CMAT (ou crie um "Novo projeto").
 * 2. Apague o conteúdo anterior e cole todo este arquivo.
 * 3. Verifique SENHA_PROFESSOR abaixo (padrão do portal: 'cmat').
 * 4. Para publicar:
 *    - 1ª vez: "Implantar" -> "Nova implantação" -> App da Web -> Executar como "Eu" -> Acesso "Qualquer pessoa".
 *    - Atualização (mantendo a mesma URL): "Implantar" -> "Gerenciar implantações" -> ícone de lápis (Editar) -> Versão: "Nova versão" -> "Implantar".
 * 5. Se for uma implantação nova, copie a URL (/exec) e cole em URL_CONFIG_ORDEM no arquivo assets/js/cmat-core.js.
 */

const SENHA_PROFESSOR = 'cmat';
const CHAVE_LIVRO = 'CMAT_LIVRO_INICIAL';
const CHAVE_LIBERADOS = 'CMAT_LIVROS_LIBERADOS';

function responderJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizarLiberados_(entrada) {
  if (!Array.isArray(entrada)) return [];
  const limpos = [];
  for (let i = 0; i < entrada.length; i++) {
    const n = parseInt(entrada[i], 10);
    if (!isNaN(n) && n >= 2 && n <= 9 && limpos.indexOf(n) === -1) {
      limpos.push(n);
    }
  }
  limpos.sort(function (a, b) { return a - b; });
  return limpos;
}

function lerEstadoAtual_(props) {
  const salvoLivro = parseInt(props.getProperty(CHAVE_LIVRO) || '1', 10);
  const livroInicial = (!isNaN(salvoLivro) && salvoLivro >= 1 && salvoLivro <= 9) ? salvoLivro : 1;

  let livrosLiberados = [];
  try {
    const raw = props.getProperty(CHAVE_LIBERADOS);
    if (raw) {
      livrosLiberados = normalizarLiberados_(JSON.parse(raw));
    }
  } catch (e) {
    livrosLiberados = [];
  }

  return {
    livro_inicial: livroInicial,
    livros_liberados: livrosLiberados
  };
}

function doGet() {
  const props = PropertiesService.getScriptProperties();
  const estado = lerEstadoAtual_(props);

  return responderJson({
    ok: true,
    livro_inicial: estado.livro_inicial,
    livros_liberados: estado.livros_liberados
  });
}

function doPost(e) {
  try {
    const corpo = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    const senha = String(corpo.senha || '').trim().toLowerCase();
    const senhaEsperada = String(SENHA_PROFESSOR || '').trim().toLowerCase();

    if (!senha || senha !== senhaEsperada) {
      return responderJson({ ok: false, erro: 'Senha incorreta.' });
    }

    const temLivroInicial = corpo.livro_inicial !== undefined && corpo.livro_inicial !== null && corpo.livro_inicial !== '';
    const temLivrosLiberados = Array.isArray(corpo.livros_liberados);

    if (!temLivroInicial && !temLivrosLiberados) {
      return responderJson({ ok: false, erro: 'Nenhuma alteração informada.' });
    }

    const props = PropertiesService.getScriptProperties();

    if (temLivroInicial) {
      const livro = parseInt(corpo.livro_inicial, 10);
      if (isNaN(livro) || livro < 1 || livro > 9) {
        return responderJson({ ok: false, erro: 'Informe um número inteiro de 1 a 9.' });
      }
      props.setProperty(CHAVE_LIVRO, String(livro));
    }

    if (temLivrosLiberados) {
      const liberados = normalizarLiberados_(corpo.livros_liberados);
      props.setProperty(CHAVE_LIBERADOS, JSON.stringify(liberados));
    }

    const estado = lerEstadoAtual_(props);
    return responderJson({
      ok: true,
      livro_inicial: estado.livro_inicial,
      livros_liberados: estado.livros_liberados
    });
  } catch (err) {
    return responderJson({ ok: false, erro: 'Erro ao processar solicitação.' });
  }
}
