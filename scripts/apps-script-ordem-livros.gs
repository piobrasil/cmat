/**
 * CMAT — Configuração Permanente dos Livros (Google Apps Script • Multi-série)
 * Controla globalmente por série (6ano, 7ano, 8ano, 9ano):
 *  - A ordem circular dos livros (livro_inicial: 1 a 9)
 *  - Quais livros (2 a 9) estão liberados/abertos para os alunos (livros_liberados)
 *
 * Compatível com implantações antigas do 9º Ano: sem parâmetro "serie",
 * usa exatamente as chaves originais CMAT_LIVRO_INICIAL e CMAT_LIVROS_LIBERADOS.
 *
 * Como publicar (1ª vez) ou atualizar uma implantação existente:
 * 1. Acesse https://script.google.com e abra o projeto da CMAT (ou crie um "Novo projeto").
 * 2. Apague o conteúdo anterior e cole todo este arquivo.
 * 3. Verifique SENHA_PROFESSOR abaixo (padrão do portal: 'cmat').
 * 4. Para publicar:
 *    - 1ª vez: "Implantar" -> "Nova implantação" -> App da Web -> Executar como "Eu" -> Acesso "Qualquer pessoa".
 *    - Atualização (mantendo a mesma URL): "Implantar" -> "Gerenciar implantações" -> ícone de lápis (Editar) -> Versão: "Nova versão" -> "Implantar".
 * 5. Se for uma implantação nova, copie a URL (/exec) e cole em CMAT_ORDEM_LIVROS_ENDPOINT (dados/resultados-endpoints.js) e URL_CONFIG_ORDEM (assets/js/cmat-core.js).
 */

const SENHA_PROFESSOR = 'cmat';
const CHAVE_LIVRO = 'CMAT_LIVRO_INICIAL';
const CHAVE_LIBERADOS = 'CMAT_LIVROS_LIBERADOS';
const SERIES_VALIDAS = ['6ano', '7ano', '8ano', '9ano'];

function responderJson(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizarSerie_(serie) {
  const s = String(serie || '9ano').trim().toLowerCase();
  return SERIES_VALIDAS.indexOf(s) !== -1 ? s : '9ano';
}

function chavesPorSerie_(serie) {
  const s = normalizarSerie_(serie);
  if (s === '9ano') {
    return {
      serie: s,
      livro: CHAVE_LIVRO,
      liberados: CHAVE_LIBERADOS
    };
  }
  const sufixo = '_' + s.toUpperCase();
  return {
    serie: s,
    livro: CHAVE_LIVRO + sufixo,
    liberados: CHAVE_LIBERADOS + sufixo
  };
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

function lerEstadoAtual_(props, serie) {
  const chaves = chavesPorSerie_(serie);
  const salvoLivro = parseInt(props.getProperty(chaves.livro) || '1', 10);
  const livroInicial = (!isNaN(salvoLivro) && salvoLivro >= 1 && salvoLivro <= 9) ? salvoLivro : 1;

  let livrosLiberados = [];
  try {
    const raw = props.getProperty(chaves.liberados);
    if (raw) {
      livrosLiberados = normalizarLiberados_(JSON.parse(raw));
    }
  } catch (e) {
    livrosLiberados = [];
  }

  return {
    serie: chaves.serie,
    livro_inicial: livroInicial,
    livros_liberados: livrosLiberados
  };
}

function doGet(e) {
  const props = PropertiesService.getScriptProperties();
  const serie = normalizarSerie_(e && e.parameter && e.parameter.serie);
  const estado = lerEstadoAtual_(props, serie);

  return responderJson({
    ok: true,
    serie: estado.serie,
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

    const serie = normalizarSerie_(corpo.serie);
    const chaves = chavesPorSerie_(serie);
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
      props.setProperty(chaves.livro, String(livro));
    }

    if (temLivrosLiberados) {
      const liberados = normalizarLiberados_(corpo.livros_liberados);
      props.setProperty(chaves.liberados, JSON.stringify(liberados));
    }

    const estado = lerEstadoAtual_(props, serie);
    return responderJson({
      ok: true,
      serie: estado.serie,
      livro_inicial: estado.livro_inicial,
      livros_liberados: estado.livros_liberados
    });
  } catch (err) {
    return responderJson({ ok: false, erro: 'Erro ao processar solicitação.' });
  }
}
