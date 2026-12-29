/* =========================================================================
   CMAT — Seção Colaboradores (Reportar Erros + Lista de Colaboradores)
   Modo Híbrido: envio em segundo plano + pré-análise + aprovação na planilha
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  // URL (/exec) do Apps Script de Colaboradores
  var URL_COLABORADORES = 'https://script.google.com/macros/s/AKfycbyl5-ubc2_Q80hVlqKw7UqXWfED7QMkebfSqqCf16_yqu7SAcb3HgnCDlt2J0YQIQHh/exec';

  var CHAVE_CLIENT_ID = 'cmat_client_id_v1';
  var CHAVE_APROVADAS = 'cmat_colab_aprovadas_v1';
  var CHAVE_CACHE_LISTA = 'cmat_colab_lista_v1';
  var CHAVE_ENVIOS_LOCAIS = 'cmat_colab_envios_v1';
  var PONTOS_POR_COLAB = 1000;

  var TIPOS_ERRO = [
    'Conteúdo dos Módulos',
    'Laboratório',
    'Tarefa',
    'Jogo',
    'Arena CMAT',
    'Caderno de Estudos'
  ];

  var TURMAS_POR_SERIE = (window.CMAT_TURMAS_ATIVAS && window.CMAT_TURMAS_ATIVAS.porSerie) || {
    '9ano': ['9º 1'], // 2028: reativar '9º 2' se necessário -> ['9º 1', '9º 2']
    '8ano': ['8º 1', '8º 2'],
    '7ano': ['7º 1', '7º 2'],
    '6ano': ['6º 1', '6º 2']
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function obterSerieAtual() {
    return (document.body && document.body.getAttribute('data-serie')) || '9ano';
  }

  function rotuloSerie(serie) {
    if (serie === '8ano') return '8º Ano';
    if (serie === '7ano') return '7º Ano';
    if (serie === '6ano') return '6º Ano';
    return '9º Ano';
  }

  function obterContextoPagina() {
    var serie = obterSerieAtual();
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || window.location.pathname || 'index.html';
    var trilhaEl = byId('trilha-topo');
    var trilhaTxt = trilhaEl ? trilhaEl.textContent.replace(/\s+/g, ' ').trim() : rotuloSerie(serie);
    return {
      serie: rotuloSerie(serie),
      serieId: serie,
      pagina: pagina,
      trilha: trilhaTxt
    };
  }

  function obterClientId() {
    try {
      var id = window.localStorage.getItem(CHAVE_CLIENT_ID);
      if (id && id.length >= 8) return id;
      id = 'cmat-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
      window.localStorage.setItem(CHAVE_CLIENT_ID, id);
      return id;
    } catch (e) {
      return 'cmat-offline';
    }
  }

  function obterQtdAprovadas() {
    try {
      var v = parseInt(window.localStorage.getItem(CHAVE_APROVADAS), 10);
      return (!isNaN(v) && v > 0) ? v : 0;
    } catch (e) {
      return 0;
    }
  }

  function obterPontosColaborador() {
    return obterQtdAprovadas() * PONTOS_POR_COLAB;
  }

  function salvarQtdAprovadas(qtd) {
    var n = parseInt(qtd, 10);
    if (isNaN(n) || n < 0) n = 0;
    var anterior = obterQtdAprovadas();
    try {
      window.localStorage.setItem(CHAVE_APROVADAS, String(n));
    } catch (e) {}
    if (n !== anterior) {
      document.dispatchEvent(new CustomEvent('cmat:colaboradores-atualizado', {
        detail: { aprovadas: n, pontos: n * PONTOS_POR_COLAB }
      }));
      if (n > anterior) {
        var ganho = (n - anterior) * PONTOS_POR_COLAB;
        if (window.CMAT && typeof window.CMAT.mostrarAviso === 'function') {
          window.CMAT.mostrarAviso('Colaboração aprovada! +' + ganho + ' pts no seu Passaporte!');
        }
      }
    }
  }

  function lerListaCache() {
    try {
      var raw = window.localStorage.getItem(CHAVE_CACHE_LISTA);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function salvarListaCache(lista) {
    try {
      window.localStorage.setItem(CHAVE_CACHE_LISTA, JSON.stringify(Array.isArray(lista) ? lista : []));
    } catch (e) {}
  }

  function registrarEnvioLocal(payload) {
    try {
      var raw = window.localStorage.getItem(CHAVE_ENVIOS_LOCAIS);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) arr = [];
      arr.unshift({
        data: new Date().toLocaleDateString('pt-BR'),
        tipo_erro: payload.tipo_erro,
        pagina: payload.pagina,
        descricao: payload.descricao
      });
      window.localStorage.setItem(CHAVE_ENVIOS_LOCAIS, JSON.stringify(arr.slice(0, 20)));
    } catch (e) {}
  }

  function sincronizarColaboradores(aoConcluir) {
    if (!URL_COLABORADORES || typeof fetch !== 'function') {
      if (typeof aoConcluir === 'function') aoConcluir(lerListaCache(), false);
      return;
    }
    var sep = URL_COLABORADORES.indexOf('?') === -1 ? '?' : '&';
    var url = URL_COLABORADORES + sep + 'acao=listar&client_id=' + encodeURIComponent(obterClientId()) + '&t=' + Date.now();
    fetch(url)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (dados) {
        if (!dados || !dados.ok) {
          if (typeof aoConcluir === 'function') aoConcluir(lerListaCache(), false);
          return;
        }
        if (typeof dados.pontos_por_colaboracao === 'number' && dados.pontos_por_colaboracao > 0) {
          PONTOS_POR_COLAB = dados.pontos_por_colaboracao;
        }
        if (typeof dados.minhas_aprovadas === 'number') {
          salvarQtdAprovadas(dados.minhas_aprovadas);
        }
        var lista = Array.isArray(dados.colaboradores) ? dados.colaboradores : [];
        salvarListaCache(lista);
        if (typeof aoConcluir === 'function') aoConcluir(lista, true);
      })
      .catch(function () {
        if (typeof aoConcluir === 'function') aoConcluir(lerListaCache(), false);
      });
  }

  function renderizarListaColaboradores(lista, carregando) {
    var cont = byId('colab-lista-corpo');
    if (!cont) return;

    if (carregando) {
      cont.innerHTML = '<div class="colab-vazio">Atualizando Lista de Colaboradores...</div>';
      return;
    }

    if (!Array.isArray(lista) || !lista.length) {
      cont.innerHTML =
        '<div class="colab-vazio">' +
          '<strong>Nenhum colaborador listado ainda.</strong>' +
          '<p style="margin-top:0.35rem; font-size:0.82rem;">Encontrou algum erro de conta, texto, laboratório, jogo ou tarefa? Envie na aba <strong>Reportar Erro</strong> para participar!</p>' +
        '</div>';
      return;
    }

    var html = '<div class="colab-ranking-lista">';
    lista.forEach(function (item, idx) {
      var pos = idx + 1;
      var qtd = item.quantidade || 1;
      var rotQtd = qtd + (qtd === 1 ? ' colaboração' : ' colaborações');
      var datasTxt = Array.isArray(item.datas) && item.datas.length ? item.datas.join(' • ') : '';
      var rotulo = item.rotulo || ((item.nomePublico || 'Aluno') + ', ' + (item.turma || '') + ', ' + (item.ano || ''));
      var medalha = pos === 1 ? '🥇' : (pos === 2 ? '🥈' : (pos === 3 ? '🥉' : ('#' + pos)));
      html +=
        '<div class="colab-item">' +
          '<div class="colab-item-esq">' +
            '<span class="colab-pos">' + medalha + '</span>' +
            '<div>' +
              '<div class="colab-nome">' + escHtml(rotulo) + '</div>' +
              (datasTxt ? '<div class="colab-datas">Datas: ' + escHtml(datasTxt) + '</div>' : '') +
            '</div>' +
          '</div>' +
          '<div class="colab-item-dir">' +
            '<span class="colab-qtd-badge">' + escHtml(rotQtd) + '</span>' +
            '<span class="colab-pts-badge">+' + (qtd * PONTOS_POR_COLAB).toLocaleString('pt-BR') + ' pts</span>' +
          '</div>' +
        '</div>';
    });
    html += '</div>';
    cont.innerHTML = html;
  }

  function selecionarAbaColab(aba) {
    var fundo = byId('modal-colab-fundo');
    if (!fundo) return;
    fundo.querySelectorAll('.colab-tab-btn').forEach(function (b) {
      var ativo = b.getAttribute('data-ctab') === aba;
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-selected', ativo ? 'true' : 'false');
    });
    fundo.querySelectorAll('.colab-tab-painel').forEach(function (p) {
      p.classList.toggle('ativo', p.getAttribute('data-cpanel') === aba);
    });
    if (aba === 'lista') {
      var cache = lerListaCache();
      renderizarListaColaboradores(cache, !cache.length && !!URL_COLABORADORES);
      sincronizarColaboradores(function (lista) {
        renderizarListaColaboradores(lista, false);
      });
    }
  }

  function mostrarErroColab(msg) {
    var el = byId('colab-erro');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
  }

  function limparErroColab() {
    var el = byId('colab-erro');
    if (!el) return;
    el.textContent = '';
    el.style.display = 'none';
  }

  function enviarRelatoEmSegundoPlano(ev) {
    ev.preventDefault();
    limparErroColab();

    var inpNome = byId('colab-nome');
    var selTurma = byId('colab-turma');
    var selTipo = byId('colab-tipo');
    var txtDesc = byId('colab-desc');

    var nome = inpNome ? inpNome.value.trim() : '';
    var turma = selTurma ? selTurma.value.trim() : '';
    var tipo = selTipo ? selTipo.value.trim() : '';
    var desc = txtDesc ? txtDesc.value.trim() : '';

    if (nome.length < 3 || nome.indexOf(' ') === -1) {
      mostrarErroColab('Digite seu nome completo (nome e sobrenome).');
      if (inpNome) inpNome.focus();
      return;
    }
    if (!turma) {
      mostrarErroColab('Selecione a sua turma.');
      if (selTurma) selTurma.focus();
      return;
    }
    if (!tipo) {
      mostrarErroColab('Selecione o tipo de erro encontrado.');
      if (selTipo) selTipo.focus();
      return;
    }
    if (desc.length < 15) {
      mostrarErroColab('Descreva o erro com um pouco mais de detalhe (mínimo de 15 caracteres).');
      if (txtDesc) txtDesc.focus();
      return;
    }

    var ctx = obterContextoPagina();
    var codinome = '';
    try {
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.getCodinome === 'function') {
        codinome = window.CMAT_PERFIL.getCodinome();
      }
    } catch (e) {}

    var payload = {
      acao: 'enviar',
      nome_completo: nome,
      turma: turma,
      tipo_erro: tipo,
      descricao: desc,
      serie: ctx.serie,
      pagina: ctx.pagina,
      codinome: codinome,
      client_id: obterClientId()
    };

    // Libera o aluno imediatamente para continuar navegando enquanto a análise roda em segundo plano
    registrarEnvioLocal(payload);
    if (txtDesc) txtDesc.value = '';
    fecharModalColaboradores();

    if (window.CMAT && typeof window.CMAT.mostrarAviso === 'function') {
      window.CMAT.mostrarAviso('Relato enviado para análise! Você já pode continuar navegando.');
    }

    if (URL_COLABORADORES && typeof fetch === 'function') {
      fetch(URL_COLABORADORES, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () {});
    }
  }

  function garantirModalColaboradores() {
    if (byId('modal-colab-fundo')) return;

    var ctx = obterContextoPagina();
    var turmas = TURMAS_POR_SERIE[ctx.serieId] || TURMAS_POR_SERIE['9ano'];
    var optTurmas = '<option value="">Selecione a turma...</option>' +
      turmas.map(function (t) { return '<option value="' + escHtml(t) + '">' + escHtml(t) + '</option>'; }).join('');
    var optTipos = '<option value="">Selecione o tipo de erro...</option>' +
      TIPOS_ERRO.map(function (t) { return '<option value="' + escHtml(t) + '">' + escHtml(t) + '</option>'; }).join('');

    var fundo = document.createElement('div');
    fundo.id = 'modal-colab-fundo';
    fundo.className = 'modal-fundo';
    fundo.innerHTML =
      '<div id="modal-colab-caixa" class="modal-caixa colab-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-colab">' +
        '<span class="kicker">Comunidade CMAT • Revisão Colaborativa</span>' +
        '<h3 id="titulo-modal-colab" class="card-title" style="font-size:1.18rem;">Colaboradores da CMAT</h3>' +
        '<p class="text-sec" style="margin-top:0.3rem; font-size:0.85rem;">' +
          'Encontrou algum erro no portal? Relate abaixo! Se for procedente após análise, seu nome entra na <strong>Lista de Colaboradores</strong> e você ganha <strong>+' + PONTOS_POR_COLAB.toLocaleString('pt-BR') + ' pontos</strong> no Passaporte.' +
        '</p>' +

        '<div class="colab-tabs" role="tablist">' +
          '<button type="button" class="colab-tab-btn ativo" data-ctab="reportar" role="tab" aria-selected="true">📝 Reportar Erro</button>' +
          '<button type="button" class="colab-tab-btn" data-ctab="lista" role="tab" aria-selected="false">🏆 Lista de Colaboradores</button>' +
        '</div>' +

        '<div class="colab-tab-painel ativo" data-cpanel="reportar">' +
          '<div id="colab-ctx-badge" class="colab-ctx-pill"></div>' +
          '<form id="form-colab-erro" novalidate>' +
            '<div class="colab-grid-2">' +
              '<div class="ordem-form-grupo">' +
                '<label for="colab-nome">Nome completo</label>' +
                '<input id="colab-nome" class="ordem-input" type="text" maxlength="90" placeholder="Ex.: Pedro Ivo Brasil" required />' +
              '</div>' +
              '<div class="ordem-form-grupo">' +
                '<label for="colab-turma">Turma</label>' +
                '<select id="colab-turma" class="ordem-input" required>' + optTurmas + '</select>' +
              '</div>' +
            '</div>' +
            '<div class="ordem-form-grupo">' +
              '<label for="colab-tipo">Tipo de erro encontrado</label>' +
              '<select id="colab-tipo" class="ordem-input" required>' + optTipos + '</select>' +
            '</div>' +
            '<div class="ordem-form-grupo">' +
              '<label for="colab-desc">Descrição detalhada do erro</label>' +
              '<textarea id="colab-desc" class="ordem-input colab-textarea" rows="4" maxlength="1000" placeholder="Explique onde está o erro (ex.: questão, cálculo, botão ou texto) e o que deveria aparecer..." required></textarea>' +
            '</div>' +
            '<div id="colab-erro" class="ordem-erro" role="alert"></div>' +
            '<div class="ordem-acoes">' +
              '<button id="btn-fechar-colab-form" type="button" class="btn btn-outline">Cancelar</button>' +
              '<button id="btn-enviar-colab" type="submit" class="btn btn-green">Enviar para Análise</button>' +
            '</div>' +
          '</form>' +
        '</div>' +

        '<div class="colab-tab-painel" data-cpanel="lista">' +
          '<div id="colab-lista-corpo"></div>' +
          '<div class="ordem-acoes">' +
            '<button id="btn-fechar-colab-lista" type="button" class="btn btn-blue">Fechar</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    var caixa = byId('modal-colab-caixa');
    var form = byId('form-colab-erro');
    var btnCanc = byId('btn-fechar-colab-form');
    var btnFecharLista = byId('btn-fechar-colab-lista');

    fundo.addEventListener('click', fecharModalColaboradores);
    if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (btnCanc) btnCanc.addEventListener('click', fecharModalColaboradores);
    if (btnFecharLista) btnFecharLista.addEventListener('click', fecharModalColaboradores);
    if (form) form.addEventListener('submit', enviarRelatoEmSegundoPlano);

    fundo.querySelectorAll('.colab-tab-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        selecionarAbaColab(b.getAttribute('data-ctab'));
      });
    });
  }

  function abrirModalColaboradores(abaInicial) {
    garantirModalColaboradores();
    limparErroColab();
    var ctx = obterContextoPagina();
    var badge = byId('colab-ctx-badge');
    if (badge) {
      badge.innerHTML = 'Página capturada automaticamente: <strong>' + escHtml(ctx.trilha) + '</strong>';
    }
    var fundo = byId('modal-colab-fundo');
    if (fundo) fundo.classList.add('aberto');
    selecionarAbaColab(abaInicial === 'lista' ? 'lista' : 'reportar');
    if (abaInicial !== 'lista') {
      var inpNome = byId('colab-nome');
      if (inpNome) setTimeout(function () { inpNome.focus(); }, 60);
    }
  }

  function fecharModalColaboradores() {
    var fundo = byId('modal-colab-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function injetarAcessoRodape() {
    var footer = document.querySelector('footer');
    if (!footer || byId('btn-rodape-colaboradores')) return;
    var sep = document.createElement('span');
    sep.textContent = ' • ';
    sep.setAttribute('aria-hidden', 'true');

    var btn = document.createElement('button');
    btn.id = 'btn-rodape-colaboradores';
    btn.type = 'button';
    btn.className = 'btn-link-rodape-colab';
    btn.textContent = 'Colaboradores';
    btn.title = 'Reportar erro ou ver a Lista de Colaboradores da CMAT';
    btn.addEventListener('click', function () {
      abrirModalColaboradores('reportar');
    });

    footer.appendChild(sep);
    footer.appendChild(btn);
  }

  function iniciar() {
    injetarAcessoRodape();
    sincronizarColaboradores();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharModalColaboradores();
  });

  window.CMAT_COLABORADORES = {
    abrirModal: abrirModalColaboradores,
    fecharModal: fecharModalColaboradores,
    sincronizar: sincronizarColaboradores,
    obterQtdAprovadas: obterQtdAprovadas,
    obterPontosColaborador: obterPontosColaborador,
    obterClientId: obterClientId
  };
})();
