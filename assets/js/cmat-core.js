/* =========================================================================
   CMAT — Central de Matemática (9º Ano)
   Núcleo Compartilhado (100% Offline • HTML5 + JS Nativo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var timerAviso = null;
  var passoAtual = 0;

  var SENHA_PROF_B64 = 'Y21hdA==';                 // cmat
  var URL_CONFIG_ORDEM = 'https://script.google.com/macros/s/AKfycbwkgXE0Lu3_aCRxc7FkpYK4uhUHhMoL6ajIne5OPW-vanrlTZ6RJW1MXkX-fRB2g4SGRg/exec';
  var CHAVE_CACHE_ORDEM = 'cmat_livro_inicial_v1';
  var CHAVE_LIVROS_LIBERADOS = 'cmat_livros_liberados_v1';
  var livroInicialAtual = lerLivroInicialCache();
  var livrosLiberadosAtuais = lerLivrosLiberadosCache();

  function getSerieAtual() {
    return (document.body && document.body.getAttribute('data-serie')) || '9ano';
  }

  function chaveLivrosLiberados() {
    var s = getSerieAtual();
    return s === '9ano' ? CHAVE_LIVROS_LIBERADOS : ('cmat_livros_liberados_' + s + '_v1');
  }

  function lerLivrosLiberadosCache() {
    try {
      var raw = window.localStorage.getItem(chaveLivrosLiberados());
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      var limpos = [];
      arr.forEach(function (v) {
        var n = parseInt(v, 10);
        if (!isNaN(n) && n >= 2 && n <= 9 && limpos.indexOf(n) === -1) {
          limpos.push(n);
        }
      });
      limpos.sort(function (a, b) { return a - b; });
      return limpos;
    } catch (e) {}
    return [];
  }

  function salvarLivrosLiberadosCache(lista) {
    try {
      window.localStorage.setItem(chaveLivrosLiberados(), JSON.stringify(lista));
    } catch (e) {}
  }

  function livroEstaLiberado(numero) {
    var n = parseInt(numero, 10);
    if (isNaN(n) || n <= 1) return true;
    return livrosLiberadosAtuais.indexOf(n) !== -1;
  }

  function getLivrosLiberados() {
    return livrosLiberadosAtuais.slice();
  }

  function validarSenhaProfessor(digitada) {
    var limpa = String(digitada || '').trim().toLowerCase();
    var esperada = '';
    try {
      esperada = atob(SENHA_PROF_B64).trim().toLowerCase();
    } catch (e) {
      esperada = 'cmat';
    }
    return limpa.length > 0 && limpa === esperada;
  }

  function normalizarLivrosLiberados(lista) {
    if (!Array.isArray(lista)) return [];
    var limpos = [];
    lista.forEach(function (v) {
      var n = parseInt(v, 10);
      if (!isNaN(n) && n >= 2 && n <= 9 && limpos.indexOf(n) === -1) {
        limpos.push(n);
      }
    });
    limpos.sort(function (a, b) { return a - b; });
    return limpos;
  }

  function calcularLivrosLiberados(numero, liberar, todosEmDiante) {
    var n = parseInt(numero, 10);
    if (isNaN(n) || n < 2 || n > 9) return livrosLiberadosAtuais.slice();

    var maxLivro = 9;
    if (window.CMAT_ESTRUTURA && Array.isArray(window.CMAT_ESTRUTURA.livros)) {
      window.CMAT_ESTRUTURA.livros.forEach(function (lv) {
        if (lv && typeof lv.numero === 'number' && lv.numero > maxLivro) {
          maxLivro = lv.numero;
        }
      });
    }

    var alvos = [];
    if (todosEmDiante) {
      for (var i = n; i <= maxLivro; i++) alvos.push(i);
    } else {
      alvos.push(n);
    }

    var novaLista = livrosLiberadosAtuais.slice();
    alvos.forEach(function (num) {
      var pos = novaLista.indexOf(num);
      if (liberar && pos === -1) {
        novaLista.push(num);
      } else if (!liberar && pos !== -1) {
        novaLista.splice(pos, 1);
      }
    });
    return normalizarLivrosLiberados(novaLista);
  }

  function aplicarLivrosLiberados(novaLista, salvarCache, meta) {
    var normalizada = normalizarLivrosLiberados(novaLista);
    var mudou = JSON.stringify(normalizada) !== JSON.stringify(livrosLiberadosAtuais);
    livrosLiberadosAtuais = normalizada;
    if (salvarCache !== false) {
      salvarLivrosLiberadosCache(livrosLiberadosAtuais);
    }
    if (!mudou && !meta) return;

    if (window.CMAT_ESTRUTURA) {
      renderizarMenuLateral(window.CMAT_ESTRUTURA);
    }
    document.dispatchEvent(new CustomEvent('cmat:livros-acesso', {
      detail: {
        liberados: getLivrosLiberados(),
        livro: meta ? meta.livro : null,
        liberado: meta ? !!meta.liberado : null,
        todos: meta ? !!meta.todos : null
      }
    }));
  }

  function definirAcessoLivros(numero, liberar, todosEmDiante) {
    var n = parseInt(numero, 10);
    if (isNaN(n) || n < 2 || n > 9) return;
    var novaLista = calcularLivrosLiberados(n, liberar, todosEmDiante);
    aplicarLivrosLiberados(novaLista, true, {
      livro: n,
      liberado: !!liberar,
      todos: !!todosEmDiante
    });
  }

  function chaveLivroInicial() {
    var s = getSerieAtual();
    return s === '9ano' ? CHAVE_CACHE_ORDEM : ('cmat_livro_inicial_' + s + '_v1');
  }

  function chaveUltimoAcesso() {
    return 'cmat_ultimo_acesso_' + getSerieAtual() + '_v1';
  }

  function lerLivroInicialCache() {
    try {
      var salvo = parseInt(window.localStorage.getItem(chaveLivroInicial()), 10);
      if (!isNaN(salvo) && salvo >= 1 && salvo <= 9) return salvo;
    } catch (e) {}
    return 1;
  }

  function salvarLivroInicialCache(n) {
    try {
      window.localStorage.setItem(chaveLivroInicial(), String(n));
    } catch (e) {}
  }

  function ordenarLivros(livros, livroInicial) {
    if (!Array.isArray(livros) || !livros.length) return [];
    var inicio = parseInt(typeof livroInicial === 'number' ? livroInicial : livroInicialAtual, 10);
    if (isNaN(inicio) || inicio < 1 || inicio > 9) inicio = 1;

    var ordenados = livros.slice().sort(function (a, b) {
      return (a.numero || 0) - (b.numero || 0);
    });

    var aPartir = [];
    var antes = [];
    ordenados.forEach(function (livro) {
      if ((livro.numero || 0) >= inicio) {
        aPartir.push(livro);
      } else {
        antes.push(livro);
      }
    });
    return aPartir.concat(antes);
  }

  function aplicarNovoLivroInicial(novoInicio, salvarCache) {
    var n = parseInt(novoInicio, 10);
    if (isNaN(n) || n < 1 || n > 9) return;
    livroInicialAtual = n;
    if (salvarCache !== false) {
      salvarLivroInicialCache(n);
    }
    if (window.CMAT_ESTRUTURA) {
      renderizarMenuLateral(window.CMAT_ESTRUTURA);
    }
    document.dispatchEvent(new CustomEvent('cmat:ordem-livros', { detail: { livroInicial: n } }));
  }

  function sincronizarOrdemRemota() {
    var serie = getSerieAtual();
    var endpoint = window.CMAT_ORDEM_LIVROS_ENDPOINT || URL_CONFIG_ORDEM;
    if (!endpoint || typeof fetch !== 'function') return;
    var sep = endpoint.indexOf('?') === -1 ? '?' : '&';
    fetch(endpoint + sep + 'serie=' + encodeURIComponent(serie) + '&t=' + Date.now())
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (dados) {
        if (!dados) return;
        // Garante compatibilidade caso o Apps Script remoto ainda não retorne "serie" (legado = 9ano)
        var serieResp = dados.serie ? String(dados.serie).toLowerCase() : '9ano';
        if (serieResp !== serie) return;
        var n = parseInt(dados.livro_inicial, 10);
        if (!isNaN(n) && n >= 1 && n <= 9 && n !== livroInicialAtual) {
          aplicarNovoLivroInicial(n, true);
        }
        if (Array.isArray(dados.livros_liberados)) {
          aplicarLivrosLiberados(dados.livros_liberados, true);
        }
      })
      .catch(function () {});
  }

  function normalizarBusca(txt) {
    var s = String(txt || '').toLowerCase();
    try {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (e) {}
    return s;
  }

  function registrarUltimoAcesso(estrutura) {
    if (!estrutura || !estrutura.livros) return;
    var paginaAtual = document.body ? (document.body.getAttribute('data-pagina') || '') : '';
    var serie = getSerieAtual();
    var paginaInicio = (serie && serie !== '9ano') ? (serie + '/index.html') : 'index.html';
    if (!paginaAtual || paginaAtual === paginaInicio || paginaAtual === 'painel-professor.html' || paginaAtual === 'avaliacoes-diagnosticas.html') return;

    var encontrado = null;
    estrutura.livros.forEach(function (livro) {
      livro.capitulos.forEach(function (cap) {
        cap.blocos.forEach(function (b) {
          if (b.arquivo === paginaAtual) {
            encontrado = {
              arquivo: b.arquivo,
              titulo: b.rotulo_modulos + ' • ' + b.titulo,
              contexto: 'Livro ' + livro.numero + ' • Cap. ' + cap.numero + ' — ' + cap.titulo,
              livroNumero: livro.numero,
              ts: Date.now()
            };
          }
        });
        if (cap.mapa && cap.mapa.arquivo === paginaAtual) {
          encontrado = {
            arquivo: cap.mapa.arquivo,
            titulo: 'Mapa Mental • Cap. ' + cap.numero,
            contexto: 'Livro ' + livro.numero + ' • ' + cap.titulo,
            livroNumero: livro.numero,
            ts: Date.now()
          };
        }
        if (cap.revisao && cap.revisao.arquivo === paginaAtual) {
          encontrado = {
            arquivo: cap.revisao.arquivo,
            titulo: (cap.revisao.tem_jogo ? 'Arena CMAT & Jogo • Cap. ' : 'Arena CMAT • Cap. ') + cap.numero,
            contexto: 'Livro ' + livro.numero + ' • ' + cap.titulo,
            livroNumero: livro.numero,
            ts: Date.now()
          };
        }
      });
    });

    if (encontrado) {
      try {
        window.localStorage.setItem(chaveUltimoAcesso(), JSON.stringify(encontrado));
      } catch (e) {}
    }
  }

  function obterUltimoAcesso() {
    try {
      var raw = window.localStorage.getItem(chaveUltimoAcesso());
      if (!raw) return null;
      var obj = JSON.parse(raw);
      return (obj && obj.arquivo && obj.titulo) ? obj : null;
    } catch (e) {
      return null;
    }
  }

  function primeiroModuloDisponivel(estrutura) {
    if (!estrutura || !Array.isArray(estrutura.livros)) return null;
    var ordenados = ordenarLivros(estrutura.livros, livroInicialAtual);
    for (var i = 0; i < ordenados.length; i++) {
      var livro = ordenados[i];
      if (!livroEstaLiberado(livro.numero)) continue;
      var caps = livro.capitulos || [];
      for (var c = 0; c < caps.length; c++) {
        var cap = caps[c];
        var blocos = cap.blocos || [];
        for (var b = 0; b < blocos.length; b++) {
          var bl = blocos[b];
          if (bl.status === 'pronto' && bl.arquivo) {
            return {
              arquivo: bl.arquivo,
              titulo: bl.rotulo_modulos + ' • ' + bl.titulo,
              contexto: 'Livro ' + livro.numero + ' • Cap. ' + cap.numero + ' — ' + cap.titulo,
              livroNumero: livro.numero
            };
          }
        }
      }
    }
    return null;
  }

  function renderizarSlotContinuar(estrutura) {
    var slot = byId('cmat-slot-continuar');
    if (!slot) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var ult = obterUltimoAcesso();
    var ehRetomada = true;

    if (!ult || (ult.livroNumero && !livroEstaLiberado(ult.livroNumero))) {
      ult = primeiroModuloDisponivel(estrutura);
      ehRetomada = false;
    }

    if (!ult) {
      slot.className = 'cmat-faixa-card cmat-faixa-continuar vazio';
      slot.removeAttribute('href');
      slot.innerHTML =
        '<span class="cmat-faixa-kicker">Último acesso</span>' +
        '<strong class="cmat-faixa-titulo">Escolha um livro abaixo</strong>' +
        '<span class="cmat-faixa-sub">Seu progresso aparece aqui</span>';
      return;
    }

    slot.className = 'cmat-faixa-card cmat-faixa-continuar';
    slot.href = base + ult.arquivo;
    slot.innerHTML =
      '<span class="cmat-faixa-ico continuar" aria-hidden="true">' +
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>' +
      '</span>' +
      '<div class="cmat-faixa-continuar-corpo">' +
        '<span class="cmat-faixa-kicker">' + (ehRetomada ? 'Continuar de onde parei' : 'Comece por aqui') + '</span>' +
        '<strong class="cmat-faixa-titulo"></strong>' +
        '<span class="cmat-faixa-sub"></span>' +
      '</div>' +
      '<span class="cmat-faixa-seta" aria-hidden="true">→</span>';
    slot.querySelector('.cmat-faixa-titulo').textContent = ult.titulo;
    slot.querySelector('.cmat-faixa-sub').textContent = ult.contexto || '';
    try {
      var rawProg = window.localStorage && window.localStorage.getItem('cmat_perfil_v1');
      if (rawProg) {
        var pf = JSON.parse(rawProg);
        var progKeys = pf && pf.progresso && typeof pf.progresso === 'object' ? Object.keys(pf.progresso) : [];
        var concluidas = progKeys.filter(function (k) { return (pf.progresso[k] && pf.progresso[k].estrelas > 0); }).length;
        if (concluidas > 0) {
          var metaProg = Math.max(12, Math.ceil(concluidas / 6) * 6);
          var pct = Math.min(100, Math.round((concluidas / metaProg) * 100));
          var bar = document.createElement('span');
          bar.className = 'cmat-faixa-prog';
          bar.title = concluidas + (concluidas === 1 ? ' desafio concluído' : ' desafios concluídos');
          bar.innerHTML = '<span style="width:' + pct + '%;"></span>';
          slot.appendChild(bar);
        }
      }
    } catch (e) {}
  }

  var deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', function (ev) {
    ev.preventDefault();
    deferredInstallPrompt = ev;
  });

  var STOPWORDS_AJUDA = {
    a: 1, o: 1, as: 1, os: 1, de: 1, do: 1, da: 1, dos: 1, das: 1,
    e: 1, em: 1, no: 1, na: 1, nos: 1, nas: 1, um: 1, uma: 1, uns: 1, umas: 1,
    por: 1, para: 1, pra: 1, com: 1, sem: 1, que: 1, qual: 1, quais: 1, quem: 1,
    como: 1, onde: 1, quando: 1, porque: 1, pq: 1, eu: 1, meu: 1, minha: 1, meus: 1, minhas: 1,
    voce: 1, vcs: 1, seu: 1, sua: 1, seus: 1, suas: 1, nosso: 1, nossa: 1, dele: 1, dela: 1,
    se: 1, ou: 1, ao: 1, aos: 1, ja: 1, nao: 1, sim: 1, mais: 1, menos: 1,
    fazer: 1, faz: 1, posso: 1, pode: 1, podem: 1, quero: 1, uso: 1, usar: 1, fica: 1, ficou: 1,
    ver: 1, vejo: 1, tem: 1, tenho: 1, esta: 1, estou: 1, estao: 1, foi: 1, vai: 1, vou: 1, deu: 1,
    esse: 1, essa: 1, isso: 1, isto: 1, aquilo: 1, aqui: 1, la: 1, ainda: 1, depois: 1, antes: 1,
    mesmo: 1, muito: 1, muita: 1, todo: 1, toda: 1, todos: 1, todas: 1, outro: 1, outra: 1,
    consigo: 1, conseguir: 1, preciso: 1, precisa: 1, devo: 1, tentei: 1, aparece: 1, apareceu: 1,
    entendi: 1, entender: 1, significa: 1, saber: 1, serve: 1, explicar: 1, explica: 1,
    achar: 1, achando: 1, encontro: 1, encontrar: 1, entrar: 1, acontece: 1, aconteceu: 1,
    sera: 1, algum: 1, alguma: 1, tudo: 1, nada: 1, bem: 1, bom: 1, tipo: 1, coisa: 1,
    ola: 1, oi: 1, favor: 1, obrigado: 1, cmat: 1, site: 1, pagina: 1, sobre: 1,
    funciona: 1, funcionar: 1, ajuda: 1, duvida: 1, duvidas: 1
  };

  function tokenizarAjuda(txtNorm) {
    return txtNorm.split(/[^a-z0-9]+/).filter(function (t) {
      return t.length >= 2 && !STOPWORDS_AJUDA[t];
    });
  }

  function bateuBuscaTexto(textoNorm, qNorm, tokens) {
    if (!qNorm) return true;
    if (textoNorm.indexOf(qNorm) !== -1) return true;
    if (tokens && tokens.length >= 2) {
      for (var i = 0; i < tokens.length; i++) {
        if (textoNorm.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }
    return false;
  }

  function montarGuiaAjuda() {
    var serie = getSerieAtual();
    var campanha = serie === '7ano'
      ? { nome: 'Sinal Fantasma (7º Ano)', url: '7ano/sinal-fantasma.html', desc: '6 grandes fases (uma por livro) com enigmas de Geometria e duelos táticos.' }
      : (serie === '8ano'
        ? { nome: 'Vila Brisa (8º Ano)', url: '8ano/vila-brisa.html', desc: '12 fases (uma por grupo) com enigmas visuais e restauração do mapa da cidade.' }
        : { nome: 'Arquivo 9 (9º Ano)', url: '9ano/arquivo-9.html', desc: '12 setores (um por grupo) com firewall visual, duelos e os 12 simuladores integrados.' });
    var arenaDesc = serie === '9ano'
      ? 'No 9º Ano são <strong>45 questões por capítulo</strong> em 3 fases (K1 em sala, K2 treino e K3 desafio).'
      : 'São <strong>35 questões por capítulo</strong> em 2 fases: <strong>K1 — Em Sala</strong> (10q, iniciada pelo professor) e <strong>K2 — Revisão Completa</strong> (25q, treino aberto + sala ao vivo).';

    return [
      {
        id: 'instalar-android',
        kicker: 'Instalar • Android',
        titulo: 'Instalar a CMAT no Android (Chrome)',
        texto: 'Abra o link da CMAT no Chrome → toque em <strong>⋮ (menu)</strong> → <strong>Instalar aplicativo</strong> (ou <em>Adicionar à tela inicial</em>). Depois funciona até sem internet.',
        chaves: ['android', 'chrome celular', 'instalar android', 'baixar android', 'app android', 'play store'],
        frases: ['instalar no android', 'baixar no android', 'android chrome'],
        acoes: [
          { tipo: 'instalar', label: 'Instalar agora' },
          { tipo: 'link', label: 'Ver guia visual', href: 'apresentacoes/pitch-primeiros-passos.html?serie=' + serie + '#instalar-app', sec: true }
        ]
      },
      {
        id: 'instalar-iphone',
        kicker: 'Instalar • iPhone / iPad',
        titulo: 'Instalar a CMAT no iPhone ou iPad (Safari)',
        texto: 'Abra pelo <strong>Safari</strong> → toque em <strong>Compartilhar (↑)</strong> → <strong>Adicionar à Tela de Início</strong> → <strong>Adicionar</strong>.',
        chaves: ['iphone', 'ipad', 'ios', 'safari celular', 'apple', 'app store', 'tela de inicio'],
        frases: ['instalar no iphone', 'baixar no iphone', 'instalar no ipad', 'adicionar a tela de inicio'],
        acoes: [
          { tipo: 'link', label: 'Ver guia visual', href: 'apresentacoes/pitch-primeiros-passos.html?serie=' + serie + '#instalar-app' }
        ]
      },
      {
        id: 'instalar-mac',
        kicker: 'Instalar • Mac',
        titulo: 'Colocar a CMAT no Dock do Mac',
        texto: 'No <strong>Safari</strong>: menu superior <strong>Arquivo → Adicionar ao Dock…</strong>. No <strong>Chrome/Edge</strong>: clique no ícone <strong>Instalar</strong> na barra de endereço.',
        chaves: ['mac', 'macbook', 'dock', 'macos', 'safari'],
        frases: ['adicionar ao dock', 'instalar no mac', 'baixar no mac'],
        acoes: [
          { tipo: 'instalar', label: 'Instalar agora' },
          { tipo: 'link', label: 'Ver guia visual', href: 'apresentacoes/pitch-primeiros-passos.html?serie=' + serie + '#instalar-app', sec: true }
        ]
      },
      {
        id: 'instalar-geral',
        kicker: 'Instalar & Offline',
        titulo: 'Como baixar/instalar a CMAT e usar offline',
        texto: 'Não precisa de loja de apps: no <strong>Android</strong> use ⋮ → <em>Instalar aplicativo</em>; no <strong>iPhone/iPad</strong> use Safari → <em>Compartilhar (↑) → Adicionar à Tela de Início</em>; no <strong>PC/Edge/Chrome</strong> clique no ícone <em>Instalar</em> na barra de endereço; no <strong>Mac (Safari)</strong> use <em>Arquivo → Adicionar ao Dock</em>. Módulos abertos, labs, desafios, campanhas e Caderno de Erros funcionam offline.',
        chaves: ['instalar', 'instalacao', 'baixar', 'download', 'aplicativo', 'app', 'pwa', 'offline', 'internet', 'wifi', 'atalho', 'favorito', 'favoritos', 'favoritar', 'icone', 'windows', 'linux', 'edge', 'pc', 'computador', 'notebook'],
        frases: ['sem internet', 'sem wifi', 'sem sinal', 'sinal fraco', 'modo offline', 'funciona sem internet', 'como instalar', 'como baixar', 'tela inicial', 'salvar offline', 'nao tem na loja'],
        acoes: [
          { tipo: 'instalar', label: 'Instalar agora' },
          { tipo: 'link', label: 'Passo a passo por aparelho', href: 'apresentacoes/pitch-primeiros-passos.html?serie=' + serie + '#instalar-app', sec: true }
        ]
      },
      {
        id: 'chave',
        kicker: 'Passaporte • Chave Única',
        titulo: 'Salvar ou recuperar seu progresso (Chave)',
        texto: 'Abra seu perfil no topo e entre na aba <strong>Chave</strong>. Copie sua chave <strong>CMAT-XXXX-XXXX</strong> uma única vez — ela recupera estrelas, Easter Eggs, perfil e campanhas se você trocar de aparelho ou limpar o navegador. Se esquecer a chave, peça ao Prof. Pedro Ivo em sala.',
        chaves: ['chave', 'passaporte', 'backup', 'recuperar', 'reaver', 'perdi', 'salvar', 'progresso', 'zerou', 'apagou', 'trocar', 'troquei', 'aparelho', 'anonima', 'sincronizar', 'sincronizou', 'nuvem', 'convidado', 'formatar'],
        frases: ['perdi meu progresso', 'perdi minhas estrelas', 'esqueci minha chave', 'trocar de aparelho', 'trocar de celular', 'mudar de celular', 'limpei o navegador', 'recuperar conta', 'salvar progresso', 'onde fica a chave', 'nao salvou', 'sem chave', 'codigo cmat', 'modo treino'],
        acoes: [
          { tipo: 'perfil', aba: 'chave', label: 'Abrir aba Chave' }
        ]
      },
      {
        id: 'perfil-skins',
        kicker: 'Perfil & Avatares',
        titulo: 'Codinome seguro, turma, avatar e skins',
        texto: 'No botão do seu perfil no topo, a 1ª aba é <strong>🎨 Perfil &amp; Skins</strong>: escolha codinome seguro, turma, cor e personagem. Skins especiais desbloqueiam com estrelas e rodadas <strong>8/8</strong>.',
        chaves: ['perfil', 'skin', 'skins', 'avatar', 'avatares', 'personagem', 'codinome', 'apelido', 'nickname', 'foto', 'nome', 'turma', 'cor'],
        frases: ['mudar nome', 'trocar nome', 'trocar cor', 'cor do perfil', 'trocar avatar', 'trocar personagem', 'trocar turma'],
        acoes: [
          { tipo: 'perfil', aba: 'perfil', label: 'Abrir 🎨 Perfil & Skins' }
        ]
      },
      {
        id: 'skins-desbloqueio',
        kicker: 'Avatares Especiais',
        titulo: 'Como desbloquear Lince, Dragão, Coroa e Fênix',
        texto: 'Requisitos acumulativos: <strong>Lince Geométrico</strong> (12 ★ e 2× 8/8), <strong>Dragão Fractal</strong> (30 ★ e 6× 8/8), <strong>Coroa de Euler</strong> (60 ★ e 12× 8/8) e <strong>Fênix Quântica</strong> (90 ★ e 20× 8/8). Cada <strong>8/8</strong> conta uma única vez por desafio (mínimo de 8 questões).',
        chaves: ['desbloquear', 'liberar', 'lince', 'dragao', 'fractal', 'coroa', 'euler', 'fenix', 'quantica', '8/8', 'gabaritar', 'perfeito', 'especial', 'especiais', 'skin', 'skins', 'avatar'],
        frases: ['como liberar skin', 'desbloquear avatar', 'desbloquear skin', 'liberar lince', 'liberar dragao', 'liberar coroa', 'liberar fenix', 'quantas estrelas', 'como funciona 8/8'],
        acoes: [
          { tipo: 'perfil', aba: 'perfil', label: 'Ver skins no Perfil' }
        ]
      },
      {
        id: 'easter-eggs',
        kicker: 'Conquistas & Relíquias',
        titulo: 'Easter Eggs (segredos ocultos) e insígnias',
        texto: 'Explore os laboratórios e fique atento a detalhes discretos nas páginas para descobrir relíquias e ganhar pontos de Explorador e insígnias. No <em>Modo Projetor</em> os segredos ficam ocultos.',
        chaves: ['egg', 'eggs', 'easter', 'segredo', 'segredos', 'reliquia', 'reliquias', 'insignia', 'insignias', 'medalha', 'medalhas', 'conquista', 'conquistas', 'explorador'],
        frases: ['easter egg', 'onde estao os segredos', 'minhas conquistas', 'sumiu easter egg', 'sumiram os segredos'],
        acoes: [
          { tipo: 'perfil', aba: 'conquistas', label: 'Ver 🏅 Conquistas' }
        ]
      },
      {
        id: 'ranking-estrelas',
        kicker: 'Desafios & Ranking',
        titulo: 'Estrelas, TOP 5 e Modo Treino Livre',
        texto: 'Cada desafio vale até <strong>3 ★</strong> (sem soma entre repetições) — <strong>errar não tira estrelas nem pontos</strong>, pois o ranking guarda sempre sua melhor marca. Após <strong>3 rodadas valendo</strong> na mesma atividade em 30 min, o jogo segue em <strong>Modo Treino Livre</strong> sem alterar estrelas ou ranking.',
        chaves: ['ranking', 'top', 'pontos', 'pontuacao', 'estrela', 'estrelas', 'placar', 'podio', 'treino', 'livre', 'limite', 'recorde', 'desafio', 'rodada', 'rodadas', 'minutos'],
        frases: ['treino livre', 'nao somou pontos', 'nao atualizou', 'nao contou', 'perdi pontos', 'errar tira ponto', 'errar tira nota', '3 rodadas', '30 minutos', 'meia hora', 'melhor nota', 'top 5', 'como ganhar estrelas'],
        acoes: [
          { tipo: 'perfil', aba: 'atividades', label: 'Ver Desafios & Pontos' }
        ]
      },
      {
        id: 'plano-estudos',
        kicker: 'Estudo Personalizado',
        titulo: 'Meu Plano de Estudos (o que revisar agora)',
        texto: 'No <strong>☰ Índice</strong>, abra <strong>Meu Plano de Estudos</strong>. Ele organiza suas prioridades automaticamente: 1º) <em>Caderno de Erros</em>; 2º) temas <em>Em apoio</em> e pré-requisitos de base; 3º) conteúdos dominados há mais de <strong>21 dias</strong>; 4º) temas <em>Praticando</em> (50%–74%).',
        chaves: ['plano', 'rota', 'recomendada', 'recomendado', 'recomendacoes', 'trilha', 'prioridade', 'revisao espacada', '21 dias', 'pre-requisito', 'prerequisito', 'prova', 'estudar'],
        frases: ['plano de estudos', 'meu plano', 'o que estudar', 'o que revisar', 'como estudar para a prova', 'revisao espacada', 'pre requisito'],
        acoes: [
          { tipo: 'link', label: 'Abrir Meu Plano de Estudos', href: 'rota-recomendada.html?serie=' + serie }
        ]
      },
      {
        id: 'status-dominio',
        kicker: 'Diagnóstico do Plano',
        titulo: 'O que significam Dominado, Consolidado, Praticando, Revisar e Em apoio?',
        texto: '<strong>Dominado:</strong> ≥ 87,5% já na 1ª tentativa (últimos 21 dias). <strong>Consolidado:</strong> ≥ 75% após praticar. <strong>Praticando:</strong> 50% a 74%. <strong>Revisar:</strong> dominado há mais de 21 dias (hora de reforçar). <strong>Em apoio:</strong> merece calma no passo a passo e nos pré-requisitos.',
        chaves: ['dominado', 'consolidado', 'praticando', 'revisar', 'apoio', 'tentativa', 'primeira', 'status', 'cor', 'cores', 'semaforo', 'nivel'],
        frases: ['em apoio', '1a tentativa', 'primeira tentativa', 'o que significa dominado', 'o que significa consolidado', 'por que apareceu revisar'],
        acoes: [
          { tipo: 'link', label: 'Ver Meu Plano & FAQ', href: 'rota-recomendada.html?serie=' + serie + '#faq' }
        ]
      },
      {
        id: 'caderno-erros',
        kicker: 'Estudo Direcionado',
        titulo: 'Caderno de Erros automático',
        texto: 'Questões que você erra nos desafios ficam salvas no <strong>Caderno de Erros</strong> (também acessível pelo <strong>☰ Índice</strong>) para você revisar e refazer depois quando quiser.',
        chaves: ['caderno', 'errei', 'erros', 'erradas', 'refazer', 'revisar', 'badge', 'contador'],
        frases: ['caderno de erros', 'refazer erros', 'so as que errei', 'questoes erradas', 'onde ficam meus erros', 'onde ver o que errei'],
        acoes: [
          { tipo: 'caderno', label: 'Abrir Caderno de Erros' }
        ]
      },
      {
        id: 'mesa-geometrica',
        kicker: 'Desenho & Desafios',
        titulo: 'Mesa de Desenho Geométrico (régua, compasso e transferidor)',
        texto: 'Bancada 100% offline com <strong>régua</strong> (imã em 2 pontos e pivô), <strong>esquadro</strong> (45° e 30°–60°), <strong>compasso</strong> (raio exato, trava e <code>360°</code>) e <strong>transferidor</strong> (carimbo de <code>90°</code>), além de 5 papéis, camadas <em>Final/Auxiliar</em>, salvar/abrir <code>.json</code> e exportar PNG. <strong>3 modos:</strong> <em>Folha livre</em>, <em>Passo a passo</em> (com guia pontilhado) e <em>Desafio</em> (<strong>7 por série</strong> valendo no Passaporte: <code>4/7 = 1 ★</code>, <code>6/7 = 2 ★</code>, <code>7/7 = 3 ★</code>, até <code>1.850 pts</code>).',
        chaves: ['mesa', 'geometrica', 'desenho', 'regua', 'esquadro', 'esquadros', 'compasso', 'transferidor', 'construcao', 'construcoes', 'mediatriz', 'bissetriz', 'perpendicular', 'paralela', 'tales', 'trapezio', 'retangulo', 'tangente', 'hexagono', 'circuncentro', 'circunferencia', 'isosceles', 'equilatero', 'simetria', 'reflexao', 'transporte', 'inscrito', 'json', 'png', 'papel', 'cartesiano', 'isometrico', 'pontilhado'],
        frases: ['mesa geometrica', 'mesa de desenho', 'desenho geometrico', 'como usar a mesa', 'usar compasso', 'usar regua', 'usar transferidor', 'como pontua na mesa', 'desafios de geometria', 'construcao passo a passo', 'salvar desenho', 'exportar png'],
        acoes: [
          { tipo: 'link', label: 'Abrir Mesa Geométrica', href: 'mesa-geometrica.html?serie=' + serie }
        ]
      },
      {
        id: 'mapa-mental',
        kicker: 'Síntese Visual',
        titulo: 'Mapas Mentais por capítulo',
        texto: 'Cada capítulo conta com um <strong>Mapa Mental</strong> visual reunindo conceitos-chave, fórmulas e exemplos. Ele aparece no <strong>☰ Índice</strong> dentro de cada capítulo e também alimenta o <em>Plano de Reforço</em> da Arena CMAT.',
        chaves: ['mapa', 'mental', 'mentais', 'esquema', 'sintese', 'visual', 'resumo', 'formula', 'formulas', 'diagrama'],
        frases: ['mapa mental', 'mapas mentais', 'onde fica o mapa mental', 'resumo visual', 'esquema do capitulo'],
        acoes: []
      },
      {
        id: 'continuar-progresso',
        kicker: 'Navegação',
        titulo: 'Continuar de onde parei e barra de progresso',
        texto: 'Na capa da série, o cartão <strong>Continuar de onde parei</strong> leva direto ao último módulo, mapa ou revisão acessado. Cada cartão de livro também mostra uma barra discreta com seu progresso local.',
        chaves: ['continuar', 'parei', 'ultimo', 'acesso', 'barra', 'progresso', 'porcentagem', 'historico', 'retomar'],
        frases: ['onde parei', 'continuar de onde parei', 'barra de progresso', 'ultimo acesso', 'retomar aula'],
        acoes: []
      },
      {
        id: 'tarefas',
        kicker: 'Em Sala & Tarefa',
        titulo: 'Tarefas, Formulário Google, nota e gabarito',
        texto: 'Resolva os <strong>Exercícios Propostos</strong> no livro físico e registre as respostas no <strong>Formulário Google</strong> pelo Google Sala de Aula. <strong>Nota e gabarito ficam ocultos</strong> até a correção coletiva na aula seguinte.',
        chaves: ['tarefa', 'tarefas', 'casa', 'licao', 'dever', 'formulario', 'forms', 'google', 'classroom', 'gabarito', 'nota', 'correcao', 'prazo', 'propostos', 'exercicios', 'atividades', 'entregar', 'enviar', 'enviei', 'mandar'],
        frases: ['onde esta o gabarito', 'nao apareceu a nota', 'nao aparece nota', 'quando sai a nota', 'quando sai o gabarito', 'nao tem gabarito', 'onde envio a tarefa', 'onde entregar', 'sala de aula'],
        acoes: []
      },
      {
        id: 'arena-cmat',
        kicker: 'Arena CMAT',
        titulo: 'Como funciona a Arena CMAT',
        texto: 'Fica na página de <strong>Revisão</strong> de cada capítulo. ' + arenaDesc + ' Nas estrelas da Arena não há fator velocidade: <strong>1 ★ participação</strong>, <strong>2 ★ ≥ 60%</strong> e <strong>3 ★ ≥ 80%</strong>. Em <em>Treino Individual</em> você recebe diagnóstico por módulo e <em>Plano de Reforço</em>.',
        chaves: ['arena', 'quiz', 'pin', 'sala', 'fase', 'k1', 'k2', 'k3', 'velocidade', 'tempo', 'demorei', 'reforco', 'diagnostico', 'kahoot'],
        frases: ['como jogar arena', 'arena cmat', 'fase 1 arena', 'treino individual', 'sala ao vivo', 'codigo da sala', 'codigo arena', 'pin da sala', 'como jogar kahoot', 'errei na arena'],
        acoes: []
      },
      {
        id: 'estudo-guiado',
        kicker: 'Caderno de Revisão',
        titulo: 'Estudo Guiado (resumo por capítulo)',
        texto: 'Na página de <strong>Revisão &amp; Desafios</strong> de cada capítulo há o botão para o <strong>Estudo Guiado</strong> (<em>Caderno de Revisão — Capítulo N</em>) para reforçar a teoria e exemplos.',
        chaves: ['guiado', 'resumo', 'apostila', 'teoria', 'notebook', 'notebooklm', 'estudo', 'pdf', 'material', 'reler'],
        frases: ['estudo guiado', 'caderno de revisao', 'material de apoio', 'estudar para prova'],
        acoes: []
      },
      {
        id: 'jornada-coc',
        kicker: 'Material Externo',
        titulo: 'Jornada COC',
        texto: 'Nas páginas de <strong>Revisão &amp; Desafios</strong> de cada capítulo há o atalho direto para a <strong>Jornada COC</strong>, onde ficam os recursos oficiais complementares do sistema de ensino.',
        chaves: ['jornada', 'coc', 'portal', 'externo', 'plataforma'],
        frases: ['jornada coc', 'link da jornada', 'onde fica o jornada'],
        acoes: []
      },
      {
        id: 'colaboradores',
        kicker: 'Colaboradores CMAT',
        titulo: 'Encontrou um erro de conta, sinal ou botão?',
        texto: 'Anote o <strong>Livro • Módulo • Questão</strong> (ou tire print) e avise pelo canal de <strong>Colaboradores</strong> no <strong>☰ Índice</strong> ou ao Prof. Pedro Ivo em sala. Relatos aprovados rendem insígnia e <strong>+1.000 pts</strong>!',
        chaves: ['erro', 'bug', 'bugou', 'quebrado', 'errado', 'digitacao', 'colaborador', 'colaboradores', 'reportar', 'avisar', 'contato', 'problema', 'trava', 'travando', 'imagem', '1000'],
        frases: ['achei um erro', 'encontrei um erro', 'reportar erro', 'botao quebrado', 'nao abre', 'nao carrega', 'nao funciona', 'sinal trocado', 'alternativa errada', 'gabarito errado', 'conta errada', 'imagem quebrada', 'falar com professor'],
        acoes: [
          { tipo: 'colaboradores', label: 'Reportar erro' }
        ]
      },
      {
        id: 'livro-bloqueado',
        kicker: 'Acesso aos Livros',
        titulo: 'Por que um livro ou fase está com cadeado?',
        texto: 'Os livros abrem conforme o avanço da turma em sala. Quando o professor libera o livro, todos os módulos, revisões e fases da campanha ligadas a ele são destravados automaticamente.',
        chaves: ['cadeado', 'bloqueado', 'fechado', 'trancado', 'travado', 'senha', 'liberar', 'liberado', 'destravar', 'professor', 'livro 2', 'livro 3', 'livro 4'],
        frases: ['livro bloqueado', 'fase bloqueada', 'por que esta bloqueado', 'qual a senha', 'esqueci a senha', 'quando libera', 'proximo livro', 'outro livro', 'abrir livro', 'cadeado fechado'],
        acoes: []
      },
      {
        id: 'projetor',
        kicker: 'Apresentação em Sala',
        titulo: 'Modo Projetor',
        texto: 'O botão <strong>Modo Projetor</strong> no canto superior direito amplia a leitura para tela grande e oculta automaticamente os segredos (Easter Eggs) durante a aula.',
        chaves: ['projetor', 'datashow', 'lousa', 'projetar', 'apresentar', 'zoom'],
        frases: ['modo projetor', 'tela cheia', 'aumentar letra', 'aumentar fonte', 'letra grande'],
        acoes: [
          { tipo: 'projetor', label: 'Alternar Modo Projetor' }
        ]
      },
      {
        id: 'campanha',
        kicker: 'Campanha da Série',
        titulo: 'Jogo de Campanha — ' + campanha.nome,
        texto: campanha.desc + ' Ao trocar de personagem, o nome sorteado já acompanha o gênero do desenho.',
        chaves: ['campanha', 'historia', 'rpg', 'fantasma', 'vila', 'brisa', 'arquivo', 'vertice', 'vilao', 'heroi', 'boss', 'chefe', 'chefes', 'fase', 'fases', 'duelo', 'enigma', 'enigmas', 'jogo'],
        frases: ['sinal fantasma', 'vila brisa', 'arquivo 9', 'jogo da serie', 'abrir jogo', 'jogo final', 'nome do personagem'],
        acoes: [
          { tipo: 'link', label: 'Abrir ' + campanha.nome, href: campanha.url }
        ]
      },
      {
        id: 'privacidade-codinome',
        kicker: 'Privacidade & Segurança',
        titulo: 'Preciso criar conta ou colocar meu nome real?',
        texto: '<strong>Não.</strong> Na CMAT não há cadastro com e-mail nem senha de aluno: você usa um <strong>codinome seguro</strong> (sem nome completo) e uma chave <strong>CMAT-XXXX-XXXX</strong> para salvar seu progresso. As tarefas oficiais são enviadas pelo Google Sala de Aula.',
        chaves: ['privacidade', 'seguranca', 'lgpd', 'dados', 'conta', 'login', 'cadastro', 'email', 'e-mail', 'real', 'sobrenome', 'anonimo', 'pais', 'familia'],
        frases: ['preciso criar conta', 'nome real', 'meus dados', 'fazer login', 'e seguro', 'usar email'],
        acoes: [
          { tipo: 'link', label: 'Ver guia para famílias', href: 'apresentacoes/pitch-pais.html?serie=' + serie }
        ]
      },
      {
        id: 'primeiros-passos',
        kicker: 'Guia Rápido',
        titulo: 'Primeiros passos na CMAT',
        texto: 'Quer ver rapidamente como funcionam os módulos, laboratórios, desafios, campanhas e a instalação no seu aparelho? Abra o guia interativo de <strong>Primeiros Passos</strong>.',
        chaves: ['comecar', 'inicio', 'iniciar', 'tutorial', 'manual', 'guia', 'apresentacao', 'novo', 'nova', 'novato', 'pais', 'responsaveis'],
        frases: ['primeiros passos', 'como comecar', 'como usar', 'guia de uso', 'para pais'],
        acoes: [
          { tipo: 'link', label: 'Abrir Primeiros Passos', href: 'apresentacoes/pitch-primeiros-passos.html?serie=' + serie },
          { tipo: 'link', label: 'Apresentação para famílias', href: 'apresentacoes/pitch-pais.html?serie=' + serie, sec: true }
        ]
      },
      {
        id: 'trocar-serie',
        kicker: 'Séries (7º • 8º • 9º)',
        titulo: 'Abri a série errada — como mudar?',
        texto: 'Cada turma recebe o link direto da sua série (<strong>7º</strong>, <strong>8º</strong> ou <strong>9º Ano</strong>); o endereço principal abre o 9º Ano. Se você caiu em outra série, use o link da sua turma no Google Sala de Aula ou peça ao Prof. Pedro Ivo.',
        chaves: ['serie', 'series', 'ano', '7ano', '8ano', '9ano', '6ano', 'errada', 'errado', 'mudar', 'trocar'],
        frases: ['trocar de serie', 'mudar de serie', 'serie errada', 'outro ano', '7 ano', '8 ano', '9 ano', '6 ano'],
        acoes: []
      },
      {
        id: 'melhor-tela',
        kicker: 'Dispositivos',
        titulo: 'Celular, tablet ou computador?',
        texto: 'A CMAT funciona em todas as telas — mas em <strong>computador ou tablet</strong> os laboratórios interativos e os jogos ficam bem mais confortáveis para manipular e enxergar detalhes. No celular, girar a tela para a horizontal costuma ajudar.',
        chaves: ['tablet', 'tela', 'pequena', 'layout', 'mobile', 'celular', 'horizontal', 'paisagem', 'girar', 'cortando'],
        frases: ['funciona no celular', 'melhor tela', 'computador ou celular', 'tela cortando', 'deitar o celular'],
        acoes: []
      }
    ];
  }

  function buscarRespostasAjuda(qRaw) {
    var q = normalizarBusca(String(qRaw || '').trim());
    if (!q || q.length < 2) return [];
    var tokens = tokenizarAjuda(q);
    var lista = montarGuiaAjuda();
    var resultados = [];

    lista.forEach(function (item) {
      var score = 0;
      (item.frases || []).forEach(function (fr) {
        var fNorm = normalizarBusca(fr);
        if (q.indexOf(fNorm) !== -1) score += 10;
        else if (q.length >= 4 && fNorm.indexOf(q) !== -1) score += 5;
      });
      var chavesNorm = (item.chaves || []).map(normalizarBusca);
      chavesNorm.forEach(function (ch) {
        if (ch.indexOf(' ') !== -1) {
          if (q.indexOf(ch) !== -1) score += 6;
          else {
            var partes = ch.split(' ');
            tokens.forEach(function (tok) {
              if (tok.length >= 3 && partes.indexOf(tok) !== -1) score += 2;
            });
          }
        }
      });
      tokens.forEach(function (tok) {
        chavesNorm.forEach(function (ch) {
          if (ch.indexOf(' ') !== -1) return;
          if (ch === tok) score += 5;
          else if (tok.length >= 4 && (ch.indexOf(tok) === 0 || (tok.indexOf(ch) === 0 && ch.length >= 4))) score += 3;
        });
      });
      // Fallback para consulta curta de 1 palavra direta
      if (!tokens.length && q.length >= 3) {
        chavesNorm.forEach(function (ch) {
          if (ch === q || ch.indexOf(q) === 0) score += 5;
        });
      }
      if (score >= 5) {
        resultados.push({ item: item, score: score });
      }
    });

    resultados.sort(function (a, b) { return b.score - a.score; });
    return resultados.slice(0, 2).map(function (r) { return r.item; });
  }

  function renderizarCardsAjudaHtml(respostas, base, semBorda) {
    if (!respostas || !respostas.length) return '';
    return '<div class="cmat-ajuda-lista' + (semBorda ? ' sem-borda' : '') + '">' +
      respostas.map(function (it) {
        var acoesHtml = (it.acoes || []).map(function (ac) {
          var cls = 'cmat-ajuda-btn' + (ac.sec ? ' sec' : '');
          if (ac.tipo === 'instalar' && !deferredInstallPrompt) return '';
          if (ac.tipo === 'link') {
            return '<a class="' + cls + '" href="' + base + ac.href + '">' + ac.label + '</a>';
          }
          return '<button type="button" class="' + cls + '" data-ajuda-acao="' + ac.tipo + '"' +
            (ac.aba ? ' data-ajuda-aba="' + ac.aba + '"' : '') + '>' + ac.label + '</button>';
        }).join('');
        return '<div class="cmat-ajuda-card" role="region" aria-label="' + it.titulo.replace(/"/g, '&quot;') + '">' +
          '<span class="cmat-ajuda-kicker">' + it.kicker + '</span>' +
          '<div class="cmat-ajuda-tit">' + it.titulo + '</div>' +
          '<div class="cmat-ajuda-txt">' + it.texto + '</div>' +
          (acoesHtml ? '<div class="cmat-ajuda-acoes">' + acoesHtml + '</div>' : '') +
        '</div>';
      }).join('') +
    '</div>';
  }

  function vincularAcoesAjuda(container, aoExecutar, base) {
    if (!container) return;
    var baseUrl = base || normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
    container.querySelectorAll('[data-ajuda-acao]').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var tipo = btn.getAttribute('data-ajuda-acao');
        if (typeof aoExecutar === 'function') aoExecutar();
        if (tipo === 'perfil') {
          var aba = btn.getAttribute('data-ajuda-aba') || 'perfil';
          if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.abrirModalPerfil === 'function') {
            window.CMAT_PERFIL.abrirModalPerfil(aba);
          }
        } else if (tipo === 'caderno') {
          if (window.CMAT_DESAFIO && typeof window.CMAT_DESAFIO.abrirModalCadernoErros === 'function') {
            window.CMAT_DESAFIO.abrirModalCadernoErros();
          } else {
            var scCad = document.createElement('script');
            scCad.src = baseUrl + 'assets/js/cmat-desafio-engine.js';
            scCad.async = false;
            scCad.onload = function () {
              if (window.CMAT_DESAFIO && typeof window.CMAT_DESAFIO.abrirModalCadernoErros === 'function') {
                window.CMAT_DESAFIO.abrirModalCadernoErros();
              } else {
                window.location.href = baseUrl + 'rota-recomendada.html?serie=' + getSerieAtual();
              }
            };
            scCad.onerror = function () {
              window.location.href = baseUrl + 'rota-recomendada.html?serie=' + getSerieAtual();
            };
            document.body.appendChild(scCad);
          }
        } else if (tipo === 'colaboradores') {
          if (window.CMAT_COLABORADORES && typeof window.CMAT_COLABORADORES.abrirModal === 'function') {
            window.CMAT_COLABORADORES.abrirModal('reportar');
          }
        } else if (tipo === 'projetor') {
          var btnProj = byId('btn-projetor');
          if (btnProj) btnProj.click();
        } else if (tipo === 'instalar' && deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          deferredInstallPrompt.userChoice.finally(function () {
            deferredInstallPrompt = null;
          });
        }
      });
    });
  }

  function iniciarBuscaInicio(estrutura) {
    var input = byId('cmat-busca-inicio');
    var drop = byId('cmat-busca-inicio-drop');
    if (!input || !drop || input.getAttribute('data-bound') === '1') return;
    input.setAttribute('data-bound', '1');

    var base = normalizarBase(document.body.getAttribute('data-base') || './');

    function coletarItens() {
      var lista = [];
      var serieAtualBusca = getSerieAtual();
      lista.push({
        titulo: 'Conquiste Pontos — Estrelas e Pontos',
        sub: 'Laboratórios com desafio, Mesa Geométrica, jogos, campanha e revisões da Arena',
        busca: normalizarBusca('conquiste pontos ganhe pontos estrelas e pontos central de pontos ranking desafios laboratorios jogos campanha arena revisoes passaporte recordes'),
        arquivo: base + serieAtualBusca + '/conquiste-pontos.html',
        liberado: true,
        livroNumero: 0
      });
      lista.push({
        titulo: 'Área Olímpica (OBMEP & Desafios)',
        sub: 'Problemas Níveis 1 e 2, técnicas visuais, simulações interativas e videoteca',
        busca: normalizarBusca('area olimpica obmep obm canguru olimpíada desafios pombos paridade combinatoria contagem aritmetica modular restos videoteca pic poti'),
        arquivo: base + 'area-olimpica.html?serie=' + serieAtualBusca,
        liberado: true,
        livroNumero: 0
      });
      lista.push({
        titulo: 'Mesa de Desenho Geométrico',
        sub: 'Régua, esquadro, compasso e transferidor • Folha livre, passo a passo e 7 desafios por série',
        busca: normalizarBusca('mesa de desenho geometrico regua esquadro esquadros 45 30 60 compasso transferidor construcoes geometricas mediatriz bissetriz perpendicular paralela tales trapezio retangulo tangente hexagono quadrado triangulo equilatero isosceles circunferencia circuncentro simetria reflexao transporte de segmento angulo reto 60 90 120 inscrito papel quadriculado pontilhado isometrico plano cartesiano json png offline desafios'),
        arquivo: base + 'mesa-geometrica.html?serie=' + serieAtualBusca,
        liberado: true,
        livroNumero: 0
      });
      if (!estrutura || !Array.isArray(estrutura.livros)) return lista;
      var ordenados = ordenarLivros(estrutura.livros, livroInicialAtual);
      ordenados.forEach(function (livro) {
        var liberado = livroEstaLiberado(livro.numero);
        var rotGrupo = livro.rotulo_grupos || ('Grupo ' + livro.grupo_numero);
        (livro.capitulos || []).forEach(function (cap) {
          var prefixo = (cap.componente ? cap.componente + ' • ' : '') + 'Livro ' + livro.numero + ' • Cap. ' + cap.numero;
          (cap.blocos || []).forEach(function (bl) {
            lista.push({
              titulo: bl.rotulo_modulos + ' • ' + bl.titulo,
              sub: prefixo + ' — ' + cap.titulo,
              busca: normalizarBusca([bl.rotulo_modulos, bl.titulo, bl.subtitulo_curto, bl.conteudo_digital, cap.titulo, cap.componente, rotGrupo, 'livro ' + livro.numero, 'cap ' + cap.numero].join(' ')),
              arquivo: (liberado && bl.status === 'pronto') ? (base + bl.arquivo) : '',
              liberado: liberado && bl.status === 'pronto',
              livroNumero: livro.numero
            });
          });
          if (cap.mapa) {
            var mapaTit = 'Mapa Mental • Cap. ' + cap.numero;
            lista.push({
              titulo: mapaTit,
              sub: prefixo + ' — ' + cap.titulo,
              busca: normalizarBusca([mapaTit, 'mapa mental resumo sintese visual esquema revisao', cap.titulo, cap.componente, rotGrupo, 'livro ' + livro.numero, 'cap ' + cap.numero].join(' ')),
              arquivo: (liberado && cap.mapa.status === 'pronto') ? (base + cap.mapa.arquivo) : '',
              liberado: liberado && cap.mapa.status === 'pronto',
              livroNumero: livro.numero
            });
          }
          if (cap.revisao) {
            var revTit = (cap.revisao.tem_jogo ? '★ Arena CMAT & Jogo • Cap. ' : '★ Arena CMAT • Cap. ') + cap.numero;
            lista.push({
              titulo: revTit,
              sub: prefixo + ' — ' + cap.titulo,
              busca: normalizarBusca([revTit, 'revisao kahoot estudo guiado jornada desafio jogo', cap.titulo, cap.componente, rotGrupo, 'livro ' + livro.numero, 'cap ' + cap.numero].join(' ')),
              arquivo: (liberado && cap.revisao.status === 'pronto') ? (base + cap.revisao.arquivo) : '',
              liberado: liberado && cap.revisao.status === 'pronto',
              livroNumero: livro.numero
            });
          }
        });
      });
      return lista;
    }

    function fecharDrop() {
      drop.style.display = 'none';
      input.setAttribute('aria-expanded', 'false');
    }

    function atualizar() {
      var qRaw = input.value.trim();
      var q = normalizarBusca(qRaw);
      if (!q) {
        fecharDrop();
        drop.innerHTML = '';
        return;
      }
      var tokens = tokenizarAjuda(q);
      var respostas = buscarRespostasAjuda(qRaw);
      var itens = coletarItens().filter(function (it) { return bateuBuscaTexto(it.busca, q, tokens); });
      if (!itens.length && !respostas.length) {
        drop.innerHTML = '<div class="cmat-busca-vazio">Nenhum resultado para “' + qRaw.replace(/[<>&"]/g, '') + '”. Tente termos como <em>mesa geométrica</em>, <em>compasso</em>, <em>arena</em>, <em>plano de estudos</em>, <em>tarefa</em> ou <em>mapa mental</em> — ou avise em <strong>Colaboradores</strong> no ☰ Índice.</div>';
        drop.style.display = 'block';
        input.setAttribute('aria-expanded', 'true');
        return;
      }

      var maxExib = 8;
      var html = renderizarCardsAjudaHtml(respostas, base, !itens.length);
      html += itens.slice(0, maxExib).map(function (it) {
        var titEsc = it.titulo.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        var subEsc = it.sub.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        if (it.liberado && it.arquivo) {
          return '<a class="cmat-busca-item" href="' + it.arquivo + '">' +
            '<span class="cmat-busca-item-tit">' + titEsc + '</span>' +
            '<span class="cmat-busca-item-sub">' + subEsc + '</span>' +
          '</a>';
        }
        return '<div class="cmat-busca-item bloqueado" aria-disabled="true">' +
          '<span class="cmat-busca-item-tit" style="display:inline-flex;align-items:center;gap:0.35rem;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg><span>' + titEsc + '</span></span>' +
          '<span class="cmat-busca-item-sub">' + subEsc + ' • Livro ainda fechado</span>' +
        '</div>';
      }).join('');

      if (itens.length > maxExib) {
        html += '<div class="cmat-busca-mais">+ ' + (itens.length - maxExib) + ' resultado(s) — refine a busca ou use o ☰ Índice.</div>';
      }
      drop.innerHTML = html;
      vincularAcoesAjuda(drop, fecharDrop, base);
      drop.style.display = 'block';
      input.setAttribute('aria-expanded', 'true');
    }

    input.addEventListener('input', atualizar);
    input.addEventListener('focus', function () {
      if (input.value.trim()) atualizar();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        fecharDrop();
        input.blur();
      } else if (e.key === 'Enter') {
        var primeiro = drop.querySelector('a.cmat-busca-item');
        if (primeiro) {
          e.preventDefault();
          window.location.href = primeiro.getAttribute('href');
        }
      }
    });

    document.addEventListener('click', function (ev) {
      var wrap = byId('cmat-slot-busca');
      if (wrap && !wrap.contains(ev.target)) {
        fecharDrop();
      }
    });
  }

  function renderizarProgressoLivros(estrutura) {
    var grade = byId('grade-livros');
    if (!grade || !estrutura || !Array.isArray(estrutura.livros)) return;

    var perfil = null;
    var mapaAtiv = {};
    try {
      var rawP = window.localStorage.getItem('cmat_perfil_v1');
      perfil = rawP ? JSON.parse(rawP) : null;
      var rawM = window.localStorage.getItem('cmat_atividades_mapa_v1');
      mapaAtiv = rawM ? JSON.parse(rawM) : {};
    } catch (e) {}

    var prog = (perfil && perfil.progresso && typeof perfil.progresso === 'object') ? perfil.progresso : {};
    var serie = getSerieAtual();
    var livrosOrdenados = ordenarLivros(estrutura.livros, livroInicialAtual);
    var cards = grade.querySelectorAll('article.card');
    if (!cards.length) return;

    function atividadePertenceAoLivro(idAtiv, livro) {
      var pag = mapaAtiv[idAtiv];
      if (pag) {
        var prefSerie = serie === '9ano' ? '9ano/' : (serie + '/');
        if (pag.indexOf(prefSerie + 'livro-' + livro.numero + '/') === 0) return true;
        return false;
      }
      var lPad = livro.numero < 10 ? ('0' + livro.numero) : String(livro.numero);
      if (serie === '7ano') {
        return idAtiv.indexOf('lab-7ef-l' + lPad + '-') === 0 || idAtiv.indexOf('7ano-l' + lPad + '-') !== -1;
      }
      if (serie === '8ano') {
        return idAtiv.indexOf('lab-8ef-l' + lPad + '-') === 0 || idAtiv.indexOf('8ano-l' + lPad + '-') !== -1;
      }
      if (serie === '9ano') {
        var grupos = Array.isArray(livro.grupos) ? livro.grupos : (livro.grupo_numero ? [livro.grupo_numero] : []);
        for (var g = 0; g < grupos.length; g++) {
          var gp = grupos[g] < 10 ? ('0' + grupos[g]) : String(grupos[g]);
          if (idAtiv === 'jogo-grupo-' + gp) return true;
        }
        var mMod = idAtiv.match(/mod-(\d+)/);
        if (mMod) {
          var modNum = parseInt(mMod[1], 10);
          var caps = livro.capitulos || [];
          for (var c = 0; c < caps.length; c++) {
            var blocos = caps[c].blocos || [];
            for (var b = 0; b < blocos.length; b++) {
              if (Array.isArray(blocos[b].modulos) && blocos[b].modulos.indexOf(modNum) !== -1) return true;
            }
          }
        }
      }
      return false;
    }

    livrosOrdenados.forEach(function (livro, idx) {
      var card = cards[idx];
      if (!card) return;
      var antigo = card.querySelector('.livro-prog-wrap');
      if (antigo && antigo.parentNode) antigo.parentNode.removeChild(antigo);

      var estrelas = 0;
      var feitas = 0;
      Object.keys(prog).forEach(function (idAtiv) {
        var item = prog[idAtiv];
        if (!item || !atividadePertenceAoLivro(idAtiv, livro)) return;
        feitas++;
        estrelas += Number(item.estrelas || 0);
      });

      if (feitas <= 0 && estrelas <= 0) return;

      var totalRef = 0;
      (livro.capitulos || []).forEach(function (cap) {
        totalRef += (cap.blocos || []).length;
        if (cap.revisao && cap.revisao.tem_jogo) totalRef += 1;
      });
      var pct = totalRef > 0 ? Math.min(100, Math.round((feitas / totalRef) * 100)) : 0;

      var wrap = document.createElement('div');
      wrap.className = 'livro-prog-wrap';
      wrap.innerHTML =
        '<div class="livro-prog-meta">' +
          '<span>' + feitas + (totalRef ? '/' + totalRef : '') + ' desafio(s)</span>' +
          '<strong>' + estrelas + ' ★</strong>' +
        '</div>' +
        '<div class="livro-prog-trilha"><div class="livro-prog-fill" style="width:' + pct + '%;"></div></div>';
      card.appendChild(wrap);
    });
  }

  function renderizarCardContinuar(estrutura) {
    var est = estrutura || window.CMAT_ESTRUTURA;
    renderizarSlotContinuar(est);
    iniciarBuscaInicio(est);
    setTimeout(function () { renderizarProgressoLivros(est); }, 0);
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function mostrarAviso(msg) {
    var el = byId('aviso-flutuante');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visivel');
    if (timerAviso) clearTimeout(timerAviso);
    timerAviso = setTimeout(function () {
      el.classList.remove('visivel');
    }, 2800);
  }

  function mdc(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function fmtBr(n, casas) {
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) {
      fix = fix.replace(/\.?0+$/, '');
    }
    return fix.replace('.', ',');
  }

  function fmtCoord(n) {
    if (!isFinite(n)) return '—';
    if (Math.abs(n) >= 100) return fmtBr(n, 1);
    var rounded = Math.round(n * 100) / 100;
    var fracPart = Math.abs(rounded - Math.trunc(rounded));
    if (fracPart < 0.001) return rounded.toFixed(1).replace('.', ',');
    return Number(rounded).toFixed(2).replace(/0$/, '').replace('.', ',');
  }

  /* =======================================================================
     GAVETA LATERAL RETRÁTIL (☰ ÍNDICE) ALIMENTADA PELO JSON / ESTRUTURA
     ======================================================================= */
  function abrirGaveta() {
    var f = byId('gaveta-fundo');
    var g = byId('gaveta');
    var btn = byId('btn-abrir-indice');
    if (f) f.classList.add('aberta');
    if (g) g.classList.add('aberta');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    var busca = byId('gaveta-busca');
    var ehTouch = false;
    try {
      ehTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth <= 768;
    } catch (e) {}
    // Evita abrir teclado/gerenciador de senhas automaticamente ao tocar no ☰ no celular.
    if (busca && !ehTouch) {
      setTimeout(function () { busca.focus(); }, 60);
    }
  }

  function fecharGaveta() {
    var f = byId('gaveta-fundo');
    var g = byId('gaveta');
    var btn = byId('btn-abrir-indice');
    var boxSenha = byId('gaveta-prof-senha-box');
    var inpSenha = byId('gaveta-prof-senha-input');
    if (boxSenha) boxSenha.style.display = 'none';
    if (inpSenha) {
      inpSenha.value = '';
      inpSenha.type = 'text';
      inpSenha.disabled = true;
    }
    var estavaAberta = !!(g && g.classList.contains('aberta'));
    if (f) f.classList.remove('aberta');
    if (g) g.classList.remove('aberta');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      if (estavaAberta) btn.focus();
    }
  }

  function normalizarBase(base) {
    if (!base) return './';
    return base.endsWith('/') ? base : (base + '/');
  }

  function ativarLinkTopoGaveta() {
    var topo = document.querySelector('#gaveta .gaveta-topo');
    if (!topo || topo.querySelector('.gaveta-topo-link')) return;

    var blocoTexto = null;
    for (var i = 0; i < topo.children.length; i++) {
      if (topo.children[i].tagName === 'DIV') {
        blocoTexto = topo.children[i];
        break;
      }
    }
    if (!blocoTexto) return;

    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var paginaAtual = document.body.getAttribute('data-pagina') || '';
    var serie = getSerieAtual();
    var paginaInicio = (serie && serie !== '9ano') ? (serie + '/index.html') : 'index.html';
    var rotuloAno = serie === '8ano' ? '8º Ano' : (serie === '7ano' ? '7º Ano' : (serie === '6ano' ? '6º Ano' : '9º Ano'));
    var estaNoInicio = (paginaAtual === paginaInicio);

    var link = document.createElement('a');
    link.className = 'gaveta-topo-link' + (estaNoInicio ? ' em-inicio' : '');
    link.href = base + paginaInicio;
    link.title = 'Ir para a página inicial — CMAT ' + rotuloAno;
    link.setAttribute('aria-label', 'Ir para a página inicial da CMAT — ' + rotuloAno);
    if (estaNoInicio) {
      link.setAttribute('aria-current', 'page');
    }

    var ico = document.createElement('span');
    ico.className = 'gaveta-topo-ico';
    ico.setAttribute('aria-hidden', 'true');
    ico.innerHTML =
      '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="5.4" r="1.85" fill="currentColor" stroke="none"></circle>' +
        '<path d="M9.8 8.9L4.2 18.8M14.2 8.9L19.8 18.8" stroke-width="2.35"></path>' +
        '<path d="M7.3 14.3a7.9 7.9 0 0 0 9.4 0" stroke-width="1.85"></path>' +
      '</svg>';

    var textos = document.createElement('span');
    textos.className = 'gaveta-topo-textos';
    while (blocoTexto.firstChild) {
      textos.appendChild(blocoTexto.firstChild);
    }

    var tituloTopo = textos.querySelector ? textos.querySelector('strong') : null;
    if (!tituloTopo) {
      for (var j = 0; j < textos.children.length; j++) {
        if (textos.children[j].tagName === 'STRONG') {
          tituloTopo = textos.children[j];
          break;
        }
      }
    }
    if (tituloTopo) {
      var txtTitulo = (tituloTopo.textContent || '').trim();
      if (txtTitulo && !/^CMAT\b/i.test(txtTitulo)) {
        tituloTopo.textContent = 'CMAT • ' + txtTitulo;
      }
    }

    if (!estaNoInicio) {
      var acao = document.createElement('span');
      acao.className = 'gaveta-topo-acao';
      acao.textContent = '← Página inicial';
      textos.appendChild(acao);
    }

    link.appendChild(ico);
    link.appendChild(textos);
    topo.replaceChild(link, blocoTexto);
  }

  function renderizarMenuLateral(estrutura) {
    var container = byId('gaveta-lista');
    if (!container || !estrutura || !estrutura.livros) return;

    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var paginaAtual = document.body.getAttribute('data-pagina') || '';
    var serie = document.body.getAttribute('data-serie') || '9ano';
    var paginaInicio = (serie && serie !== '9ano') ? (serie + '/index.html') : 'index.html';
    var rotuloAno = estrutura.ano || (serie === '8ano' ? '8º Ano' : (serie === '7ano' ? '7º Ano' : (serie === '6ano' ? '6º Ano' : '9º Ano')));

    var html = '';

    // Ícones SVG minimalistas (monocromáticos na cor da série)
    function icoNav(d) {
      return '<svg class="gaveta-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
    }
    var ICO_CONHECA = icoNav('<circle cx="12" cy="12" r="9"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path>');
    var ICO_PLANO = icoNav('<circle cx="12" cy="12" r="9"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>');
    var ICO_LOCK = icoNav('<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>');
    var ICO_UNLOCK = icoNav('<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 7.6-1.7"></path>');
    var ICO_USERS = icoNav('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>');
    var ICO_CHART = icoNav('<line x1="6" y1="20" x2="6" y2="14"></line><line x1="12" y1="20" x2="12" y2="6"></line><line x1="18" y1="20" x2="18" y2="10"></line>');
    var ICO_SEARCH = icoNav('<circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line>');
    var ICO_CARD = icoNav('<rect x="3" y="5" width="18" height="14" rx="2"></rect><line x1="7" y1="10" x2="11" y2="10"></line><line x1="7" y1="14" x2="17" y2="14"></line>');
    var ICO_ORDER = icoNav('<path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path><path d="M3 21v-5h5"></path>');
    var ICO_SLIDES = icoNav('<rect x="3" y="4" width="18" height="12" rx="2"></rect><polygon points="10 8 15 10 10 12 10 8"></polygon><line x1="8" y1="20" x2="16" y2="20"></line>');
    var ICO_LAYERS = icoNav('<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline>');
    var ICO_CLIPBOARD = icoNav('<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1"></rect><line x1="8" y1="12" x2="16" y2="12"></line><line x1="8" y1="16" x2="13" y2="16"></line>');
    var ICO_SPARK = icoNav('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"></path>');
    var ICO_BOOK = icoNav('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>');
    var ICO_PLAY_LIVE = icoNav('<circle cx="12" cy="12" r="9.5"></circle><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"></polygon>');
    var ICO_COMPASS = icoNav('<circle cx="12" cy="5" r="2"></circle><path d="M10.8 6.8L5 20"></path><path d="M13.2 6.8L19 20"></path><path d="M7.5 14.5a7 7 0 0 0 9 0"></path>');
    var ICO_GRAPH = icoNav('<path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path>');
    var ICO_STAR = icoNav('<polygon points="12 3.2 14.7 8.8 20.8 9.6 16.3 13.8 17.4 19.9 12 16.9 6.6 19.9 7.7 13.8 3.2 9.6 9.3 8.8 12 3.2"></polygon>');
    var ICO_TROPHY = '<svg class="gaveta-ico" width="21" height="14" viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="5.5"></circle><circle cx="20" cy="8.5" r="5.5"></circle><circle cx="31" cy="8.5" r="5.5"></circle><circle cx="14.5" cy="14.8" r="5.5"></circle><circle cx="25.5" cy="14.8" r="5.5"></circle></svg>';
    var ICO_LOGOUT = icoNav('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>');

    // Atalho fixo "Conheça a CMAT" (campanha fica acessível na página inicial e na Arena CMAT)

    // Itens da Central do Professor no menu lateral (ordem fácil de reorganizar aqui)
    var ITENS_CENTRAL_PROF = [
      { id: 'turma', ico: ICO_CHART, label: 'Painel & Semáforo da Turma', href: base + 'painel-professor.html?serie=' + serie + '&aba=turma' },
      { id: 'recursos', ico: ICO_CLIPBOARD, label: 'Diários & Recursos', href: base + 'painel-professor.html?serie=' + serie + '&aba=recursos' },
      { id: 'busca', ico: ICO_SEARCH, label: 'Buscar Aluno / Passaporte', href: base + 'painel-professor.html?serie=' + serie + '&aba=busca' },
      { id: 'passaportes', ico: ICO_CARD, label: 'Passaportes & Impressão', href: base + 'painel-professor.html?serie=' + serie + '&aba=passaportes' },
      { id: 'pitches', ico: ICO_SLIDES, label: 'Apresentações & Pitches', href: base + 'apresentacoes/index.html' },
      { id: 'diagnosticas', ico: ICO_PLANO, label: 'Avaliações Diagnósticas', href: base + 'avaliacoes-diagnosticas.html?serie=' + serie },
      { id: 'inaugural', ico: ICO_SPARK, label: 'Aula Inaugural (' + (serie === '7ano' ? '7º Ano' : (serie === '8ano' ? '8º Ano' : '9º Ano')) + ')', href: base + 'apresentacoes/aula-inaugural.html?serie=' + serie },
      { id: 'serie', ico: ICO_LAYERS, label: 'Trocar série (7º / 8º / 9º)', acao: 'serie' },
      { id: 'ordem', ico: ICO_ORDER, label: 'Reorganizar ordem dos livros', acao: 'ordem' },
      { id: 'guia', ico: ICO_BOOK, label: 'Guia de Uso da Central', href: base + 'guia-professor.html?serie=' + serie }
    ];
    var centralProfAberta = false;
    try {
      centralProfAberta = !!(window.sessionStorage && window.sessionStorage.getItem('cmat_central_prof_aberta_v1') === '1');
    } catch (e) {}

    var blocoCentralProfHtml =
      '<div id="gaveta-central-prof" class="gaveta-prof-box' + (centralProfAberta ? ' aberto' : '') + '">' +
        '<button type="button" id="btn-gaveta-central-prof" class="gaveta-prof-toggle" aria-expanded="' + (centralProfAberta ? 'true' : 'false') + '">' +
          '<span class="nav-item-top gaveta-linha-ico" id="gaveta-prof-titulo">' + (centralProfAberta ? ICO_UNLOCK : ICO_LOCK) + '<span>Central do Professor</span></span>' +
          '<span class="nav-item-sub">Acesso restrito</span>' +
        '</button>' +
        '<div id="gaveta-prof-senha-box" class="gaveta-prof-senha" style="display:none;">' +
          '<input type="text" id="gaveta-prof-senha-input" class="gaveta-prof-input" placeholder="Senha do professor" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" disabled />' +
          '<div class="gaveta-prof-senha-acoes">' +
            '<button type="button" id="gaveta-prof-entrar" class="gaveta-prof-btn-mini">Entrar</button>' +
            '<button type="button" id="gaveta-prof-cancelar" class="gaveta-prof-btn-mini sec">Cancelar</button>' +
          '</div>' +
          '<div id="gaveta-prof-erro" class="gaveta-prof-erro" role="alert"></div>' +
        '</div>' +
        '<div id="gaveta-prof-lista" class="gaveta-prof-lista" style="display:' + (centralProfAberta ? 'flex' : 'none') + ';">' +
          ITENS_CENTRAL_PROF.map(function (it) {
            var interno = '<span class="gaveta-linha-ico">' + it.ico + '<span>' + it.label + '</span></span>';
            if (it.acao) {
              return '<button type="button" class="gaveta-prof-item" data-prof-acao="' + it.acao + '">' + interno + '</button>';
            }
            return '<a class="gaveta-prof-item" href="' + it.href + '">' + interno + '</a>';
          }).join('') +
          '<button type="button" id="btn-gaveta-prof-sair" class="gaveta-prof-item gaveta-prof-sair"><span class="gaveta-linha-ico">' + ICO_LOGOUT + '<span>Bloquear Central</span></span></button>' +
        '</div>' +
      '</div>';

    var linkRotaRecomendada =
      '<a class="nav-item gaveta-plano-btn' + (paginaAtual === 'rota-recomendada.html' ? ' ativo' : '') + '" href="' + base + 'rota-recomendada.html?serie=' + serie + '">' +
        '<span class="nav-item-top cmat-caderno-btn-gaveta"><span class="gaveta-linha-ico">' + ICO_PLANO + '<span>Meu Plano de Estudos</span></span><span id="cmat-caderno-badge" class="cmat-caderno-badge" style="display:none;" title="Questões pendentes no Caderno de Erros">0</span></span>' +
        '<span class="nav-item-sub">Revisões, Caderno de Erros e FAQ</span>' +
      '</a>';

    var linkJogarAoVivo =
      '<a class="nav-item' + (paginaAtual === 'arena.html' ? ' ativo' : '') + '" href="' + base + 'arena.html">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_PLAY_LIVE + '<span>Jogar ao Vivo</span></span>' +
        '<span class="nav-item-sub">PIN liberado pelo professor</span>' +
      '</a>';

    var linkConquistePontos =
      '<a class="nav-item' + (paginaAtual === 'conquiste-pontos.html' ? ' ativo' : '') + '" href="' + base + serie + '/conquiste-pontos.html">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_STAR + '<span>Conquiste Pontos</span></span>' +
        '<span class="nav-item-sub">Estrelas e pontos • Labs, jogos e Arena</span>' +
      '</a>';

    var linkMesaGeometrica =
      '<a class="nav-item' + (paginaAtual === 'mesa-geometrica.html' ? ' ativo' : '') + '" href="' + base + 'mesa-geometrica.html?serie=' + serie + '">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_COMPASS + '<span>Mesa Geométrica</span></span>' +
        '<span class="nav-item-sub">Régua, compasso e transferidor</span>' +
      '</a>';

    var linkLabGrafico =
      '<a class="nav-item' + (paginaAtual === 'lab-grafico.html' ? ' ativo' : '') + '" href="' + base + 'lab-grafico.html">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_GRAPH + '<span>Lab Gráfico</span></span>' +
        '<span class="nav-item-sub">Funções, gráficos e controles deslizantes</span>' +
      '</a>';

    var linkAreaOlimpica =
      '<a class="nav-item' + (paginaAtual === 'area-olimpica.html' ? ' ativo' : '') + '" href="' + base + 'area-olimpica.html?serie=' + serie + '">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_TROPHY + '<span>Área Olímpica</span></span>' +
        '<span class="nav-item-sub">OBMEP, simulações e videoteca</span>' +
      '</a>';

    html +=
      '<div id="gaveta-fixos" class="gaveta-fixos">' +
      '<button type="button" id="btn-gaveta-conheca" class="nav-item">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_CONHECA + '<span>Conheça a CMAT</span></span>' +
      '</button>' +
      linkRotaRecomendada +
      linkConquistePontos +
      linkMesaGeometrica +
      linkLabGrafico +
      linkAreaOlimpica +
      linkJogarAoVivo +
      '<button type="button" id="btn-gaveta-colaboradores" class="nav-item gaveta-colab-btn">' +
        '<span class="nav-item-top gaveta-linha-ico">' + ICO_USERS + '<span>Colaboradores CMAT</span></span>' +
        '<span class="nav-item-sub">Reportar erro ou ver Lista de Colaboradores</span>' +
      '</button>' +
      blocoCentralProfHtml +
      '<div class="gaveta-separador"></div>' +
      '</div>';

    var livrosOrdenados = ordenarLivros(estrutura.livros, livroInicialAtual);

    livrosOrdenados.forEach(function (livro, idxLivro) {
      var contemAtual = false;
      var temPronto = false;
      livro.capitulos.forEach(function (cap) {
        if (cap.mapa) {
          if (cap.mapa.arquivo === paginaAtual) contemAtual = true;
          if (cap.mapa.status === 'pronto') temPronto = true;
        }
        if (cap.revisao) {
          if (cap.revisao.arquivo === paginaAtual) contemAtual = true;
          if (cap.revisao.status === 'pronto') temPronto = true;
        }
        cap.blocos.forEach(function (b) {
          if (b.arquivo === paginaAtual) contemAtual = true;
          if (b.status === 'pronto') temPronto = true;
        });
      });

      var liberado = livroEstaLiberado(livro.numero);
      var disponivel = temPronto && liberado;
      var abertoAttr = (contemAtual || (paginaAtual === paginaInicio && idxLivro === 0 && disponivel)) ? ' open' : '';
      var rotuloGrupo = livro.rotulo_grupos || ('Grupo ' + livro.grupo_numero);
      var iconeCadeadoGaveta = !liberado
        ? '<svg class="gaveta-cadeado-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>'
        : '';

      html +=
        '<details class="gaveta-grupo' + (disponivel ? '' : ' indisponivel') + '"' + abertoAttr + '>' +
          '<summary>' +
            '<span class="gaveta-livro-rotulo">' + iconeCadeadoGaveta + 'Livro ' + livro.numero + ' • ' + rotuloGrupo + '</span>' +
          '</summary>' +
          '<div class="gaveta-grupo-corpo">';

      livro.capitulos.forEach(function (cap) {
        var tagComp = cap.componente
          ? ('<span style="display:inline-block;margin-right:0.35rem;padding:0.08rem 0.42rem;border-radius:999px;font-size:0.65rem;font-weight:800;vertical-align:middle;' +
              (cap.componente === 'Geometria'
                ? 'background:#f3e8ff;color:#6d28d9;border:1px solid #d8b4fe;'
                : 'background:#dbeafe;color:#1d4ed8;border:1px solid #93c5fd;') +
            '">' + cap.componente + '</span>')
          : '';
        html += '<div class="gaveta-cap-titulo">' + tagComp + 'Cap. ' + cap.numero + ' — ' + cap.titulo + '</div>';

        cap.blocos.forEach(function (bloco) {
          var isAtivo = (bloco.arquivo === paginaAtual);
          var sub = bloco.conteudo_digital
            ? 'Inclui ' + bloco.conteudo_digital
            : (bloco.subtitulo_curto || ('Livro ' + livro.numero + ' • ' + rotuloGrupo));

          if (liberado && bloco.status === 'pronto' && bloco.arquivo) {
            html +=
              '<a class="nav-item' + (isAtivo ? ' ativo' : '') + '" href="' + base + bloco.arquivo + '">' +
                '<span class="nav-item-top">' + bloco.rotulo_modulos + ' • ' + bloco.titulo + '</span>' +
                '<span class="nav-item-sub">' + sub + '</span>' +
              '</a>';
          } else {
            html +=
              '<div class="nav-item indisponivel" aria-disabled="true">' +
                '<span class="nav-item-top">' + bloco.rotulo_modulos + ' • ' + bloco.titulo + '</span>' +
                '<span class="nav-item-sub">' + sub + '</span>' +
              '</div>';
          }
        });

        if (cap.mapa) {
          var isMapaAtivo = (cap.mapa.arquivo === paginaAtual);
          var tituloMapaHtml = '◎ Mapa Mental • Cap. ' + cap.numero;
          var subMapaHtml = 'Síntese visual interativa, auto-teste e impressão';
          if (liberado && cap.mapa.status === 'pronto' && cap.mapa.arquivo) {
            html +=
              '<a class="nav-item' + (isMapaAtivo ? ' ativo' : '') + '" href="' + base + cap.mapa.arquivo + '">' +
                '<span class="nav-item-top">' + tituloMapaHtml + '</span>' +
                '<span class="nav-item-sub">' + subMapaHtml + '</span>' +
              '</a>';
          } else {
            html +=
              '<div class="nav-item indisponivel" aria-disabled="true">' +
                '<span class="nav-item-top">' + tituloMapaHtml + '</span>' +
                '<span class="nav-item-sub">' + subMapaHtml + '</span>' +
              '</div>';
          }
        }

        if (cap.revisao) {
          var isRevAtivo = (cap.revisao.arquivo === paginaAtual);
          var temJogo = !!cap.revisao.tem_jogo;
          var tituloRevHtml = (temJogo ? '★ Arena CMAT &amp; Jogo • Cap. ' : '★ Arena CMAT • Cap. ') + cap.numero;
          var subRevHtml = temJogo ? 'Jogo do Grupo, Arena CMAT, Estudo Guiado e Jornada' : 'Arena CMAT, Estudo Guiado e Jornada';
          if (liberado && cap.revisao.status === 'pronto' && cap.revisao.arquivo) {
            html +=
              '<a class="nav-item' + (isRevAtivo ? ' ativo' : '') + '" href="' + base + cap.revisao.arquivo + '">' +
                '<span class="nav-item-top">' + tituloRevHtml + '</span>' +
                '<span class="nav-item-sub">' + subRevHtml + '</span>' +
              '</a>';
          } else {
            html +=
              '<div class="nav-item indisponivel" aria-disabled="true">' +
                '<span class="nav-item-top">' + tituloRevHtml + '</span>' +
                '<span class="nav-item-sub">' + subRevHtml + '</span>' +
              '</div>';
          }
        }
      });

      html += '</div></details>';
    });

    container.innerHTML = html;

    function fecharModalConheca() {
      var m = byId('modal-conheca-cmat-fundo');
      if (m) m.classList.remove('aberto');
    }

    function abrirModalConheca() {
      var fundo = byId('modal-conheca-cmat-fundo');
      var paramSerie = (serie === '7ano' || serie === '8ano' || serie === '9ano') ? ('?serie=' + serie) : '';
      var urlAlunos = base + 'apresentacoes/pitch-primeiros-passos.html' + paramSerie;
      var urlPais = base + 'apresentacoes/pitch-pais.html' + paramSerie;
      var urlInstalar = base + 'apresentacoes/pitch-primeiros-passos.html' + paramSerie + '#instalar-app';

      if (!fundo) {
        fundo = document.createElement('div');
        fundo.id = 'modal-conheca-cmat-fundo';
        fundo.className = 'modal-fundo';
        fundo.innerHTML =
          '<div id="modal-conheca-cmat-caixa" class="modal-caixa conheca-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-conheca">' +
            '<div class="conheca-topo">' +
              '<div>' +
                '<span class="kicker">CMAT • Apresentações Oficiais</span>' +
                '<h3 id="titulo-modal-conheca" class="card-title" style="font-size:1.2rem; margin-top:0.15rem;">Conheça a Central de Matemática (CMAT)</h3>' +
              '</div>' +
              '<button type="button" id="btn-fechar-conheca-x" class="btn-fechar" aria-label="Fechar">✕</button>' +
            '</div>' +
            '<p class="text-sec" style="font-size:0.86rem; margin:0 0 0.9rem;">Escolha o guia ideal para conhecer como a plataforma funciona no dia a dia:</p>' +
            '<div class="conheca-cards-grid">' +
              '<a class="conheca-card alunos" href="' + urlAlunos + '">' +
                '<span class="conheca-card-kicker">🎒 Alunos</span>' +
                '<strong class="conheca-card-tit">Primeiros Passos</strong>' +
                '<span class="conheca-card-desc">Laboratórios, <strong>Mesa Geométrica</strong>, campanha, perfil, chave única, tarefas, <strong>Arena CMAT</strong>, instalação do app e checklist.</span>' +
                '<span class="conheca-card-cta">Abrir guia dos Alunos →</span>' +
              '</a>' +
              '<a class="conheca-card pais" href="' + urlPais + '">' +
                '<span class="conheca-card-kicker">Pais e Responsáveis</span>' +
                '<strong class="conheca-card-tit">Visão para Famílias</strong>' +
                '<span class="conheca-card-desc">Papel + digital, método de tarefas, privacidade com codinomes, como apoiar em casa e instalação rápida.</span>' +
                '<span class="conheca-card-cta">Abrir guia dos Pais →</span>' +
              '</a>' +
            '</div>' +
            '<div class="conheca-rodape">' +
              '<a class="conheca-instalar-link" href="' + urlInstalar + '">📲 Como instalar a CMAT como app</a>' +
              '<button type="button" id="btn-fechar-conheca" class="btn btn-outline btn-sm">Fechar</button>' +
            '</div>' +
          '</div>';
        document.body.appendChild(fundo);

        fundo.addEventListener('click', fecharModalConheca);
        var caixaC = byId('modal-conheca-cmat-caixa');
        if (caixaC) caixaC.addEventListener('click', function (ev) { ev.stopPropagation(); });
        var bx = byId('btn-fechar-conheca-x');
        if (bx) bx.addEventListener('click', fecharModalConheca);
        var bf = byId('btn-fechar-conheca');
        if (bf) bf.addEventListener('click', fecharModalConheca);
        document.addEventListener('keydown', function (ev) {
          if (ev.key === 'Escape') fecharModalConheca();
        });
      }
      fundo.classList.add('aberto');
    }

    var btnConhecaGav = byId('btn-gaveta-conheca');
    if (btnConhecaGav) {
      btnConhecaGav.addEventListener('click', function () {
        fecharGaveta();
        abrirModalConheca();
      });
    }

    // Central do Professor no menu lateral (fundo --serie-cor, sessão temporária)
    var boxProfGav = byId('gaveta-central-prof');
    var btnProfToggle = byId('btn-gaveta-central-prof');
    var boxProfSenha = byId('gaveta-prof-senha-box');
    var inpProfSenha = byId('gaveta-prof-senha-input');
    var btnProfEntrar = byId('gaveta-prof-entrar');
    var btnProfCancelar = byId('gaveta-prof-cancelar');
    var errProfGav = byId('gaveta-prof-erro');
    var listaProfGav = byId('gaveta-prof-lista');
    var titProfGav = byId('gaveta-prof-titulo');
    var btnProfSair = byId('btn-gaveta-prof-sair');

    function definirEstadoCentralProf(aberta) {
      if (boxProfGav) boxProfGav.classList.toggle('aberto', aberta);
      if (btnProfToggle) btnProfToggle.setAttribute('aria-expanded', aberta ? 'true' : 'false');
      if (listaProfGav) listaProfGav.style.display = aberta ? 'flex' : 'none';
      if (boxProfSenha) boxProfSenha.style.display = 'none';
      if (titProfGav) titProfGav.innerHTML = (aberta ? ICO_UNLOCK : ICO_LOCK) + '<span>Central do Professor</span>';
      if (errProfGav) errProfGav.textContent = '';
      if (inpProfSenha) {
        inpProfSenha.value = '';
        inpProfSenha.type = 'text';
        inpProfSenha.disabled = true;
      }
      try {
        if (window.sessionStorage) {
          if (aberta) window.sessionStorage.setItem('cmat_central_prof_aberta_v1', '1');
          else window.sessionStorage.removeItem('cmat_central_prof_aberta_v1');
        }
      } catch (e) {}
    }

    if (btnProfToggle) {
      btnProfToggle.addEventListener('click', function () {
        var jaAberta = boxProfGav && boxProfGav.classList.contains('aberto');
        if (jaAberta) {
          if (listaProfGav) {
            var vis = listaProfGav.style.display !== 'none';
            listaProfGav.style.display = vis ? 'none' : 'flex';
            btnProfToggle.setAttribute('aria-expanded', vis ? 'false' : 'true');
          }
          return;
        }
        if (boxProfSenha) {
          var mostrar = boxProfSenha.style.display === 'none';
          boxProfSenha.style.display = mostrar ? 'flex' : 'none';
          if (errProfGav) errProfGav.textContent = '';
          if (inpProfSenha) {
            if (mostrar) {
              inpProfSenha.disabled = false;
              inpProfSenha.type = 'password';
              setTimeout(function () { inpProfSenha.focus(); }, 30);
            } else {
              inpProfSenha.value = '';
              inpProfSenha.type = 'text';
              inpProfSenha.disabled = true;
            }
          }
        }
      });
    }
    if (btnProfCancelar) {
      btnProfCancelar.addEventListener('click', function () {
        if (boxProfSenha) boxProfSenha.style.display = 'none';
        if (errProfGav) errProfGav.textContent = '';
        if (inpProfSenha) {
        inpProfSenha.value = '';
        inpProfSenha.type = 'text';
        inpProfSenha.disabled = true;
      }
      });
    }
    if (btnProfEntrar && inpProfSenha) {
      var tentarEntrarProf = function () {
        var s = (inpProfSenha.value || '').trim();
        if (!s) {
          if (errProfGav) errProfGav.textContent = 'Digite a senha.';
          inpProfSenha.focus();
          return;
        }
        if (validarSenhaProfessor(s)) {
          definirEstadoCentralProf(true);
        } else {
          if (errProfGav) errProfGav.textContent = 'Senha incorreta.';
          inpProfSenha.select();
        }
      };
      btnProfEntrar.addEventListener('click', tentarEntrarProf);
      inpProfSenha.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') tentarEntrarProf();
      });
    }
    if (btnProfSair) {
      btnProfSair.addEventListener('click', function () {
        definirEstadoCentralProf(false);
      });
    }
    if (listaProfGav) {
      listaProfGav.querySelectorAll('[data-prof-acao]').forEach(function (btnAcao) {
        btnAcao.addEventListener('click', function () {
          var acao = btnAcao.getAttribute('data-prof-acao');
          fecharGaveta();
          if (acao === 'ordem') abrirModalOrdem();
          else if (acao === 'serie') abrirModalSerie();
        });
      });
    }

    var btnColabGav = byId('btn-gaveta-colaboradores');
    if (btnColabGav) {
      btnColabGav.addEventListener('click', function () {
        fecharGaveta();
        if (window.CMAT_COLABORADORES && typeof window.CMAT_COLABORADORES.abrirModal === 'function') {
          window.CMAT_COLABORADORES.abrirModal('reportar');
        }
      });
    }

    function atualizarBadgeCadernoErros() {
      var badge = byId('cmat-caderno-badge');
      if (!badge) return;
      var total = 0;
      try {
        var raw = window.localStorage.getItem('cmat_caderno_erros_' + getSerieAtual() + '_v1');
        var arr = raw ? JSON.parse(raw) : [];
        total = Array.isArray(arr) ? arr.length : 0;
      } catch (e) {}
      badge.textContent = String(total);
      badge.style.display = total > 0 ? 'inline-flex' : 'none';
    }
    atualizarBadgeCadernoErros();
    document.addEventListener('cmat:caderno-erros', atualizarBadgeCadernoErros);

    var btnCadernoGav = byId('btn-gaveta-caderno-erros');
    if (btnCadernoGav) {
      btnCadernoGav.addEventListener('click', function () {
        fecharGaveta();
        if (window.CMAT_DESAFIO && typeof window.CMAT_DESAFIO.abrirModalCadernoErros === 'function') {
          window.CMAT_DESAFIO.abrirModalCadernoErros();
          return;
        }
        var sc = document.createElement('script');
        sc.src = base + 'assets/js/cmat-desafio-engine.js';
        sc.async = false;
        sc.onload = function () {
          if (window.CMAT_DESAFIO && typeof window.CMAT_DESAFIO.abrirModalCadernoErros === 'function') {
            window.CMAT_DESAFIO.abrirModalCadernoErros();
          }
        };
        document.body.appendChild(sc);
      });
    }

    // Busca rápida no índice (filtra livros, capítulos, módulos e revisões sem acento)
    var gavetaEl = byId('gaveta');
    if (gavetaEl && !byId('gaveta-busca-wrap')) {
      var wrapBusca = document.createElement('div');
      wrapBusca.id = 'gaveta-busca-wrap';
      wrapBusca.className = 'gaveta-busca-wrap';
      wrapBusca.innerHTML =
        '<label for="gaveta-busca" class="sr-only">Buscar módulo, tema ou dúvida</label>' +
        '<input id="gaveta-busca" type="search" name="cmat-busca-indice" class="gaveta-busca-input" placeholder="Buscar módulo, tema ou dúvida..." autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" />' +
        '<div id="gaveta-ajuda-box" class="gaveta-ajuda-box" style="display:none;"></div>' +
        '<div id="gaveta-busca-vazio" class="gaveta-busca-vazio" style="display:none;">Nenhum módulo ou dica encontrado. Tente <em>instalar</em>, <em>chave</em>, <em>arena</em>, <em>plano</em> ou o nome do capítulo.</div>';
      container.parentNode.insertBefore(wrapBusca, container);

      var inputBusca = byId('gaveta-busca');
      if (inputBusca) {
        inputBusca.addEventListener('input', function () {
          var qRaw = inputBusca.value.trim();
          var q = normalizarBusca(qRaw);
          var tokensGav = tokenizarAjuda(q);
          var respostasGav = buscarRespostasAjuda(qRaw);
          var ajudaBox = byId('gaveta-ajuda-box');
          if (ajudaBox) {
            if (respostasGav.length) {
              ajudaBox.innerHTML = renderizarCardsAjudaHtml(respostasGav, base, true);
              vincularAcoesAjuda(ajudaBox, fecharGaveta, base);
              ajudaBox.style.display = 'flex';
            } else {
              ajudaBox.innerHTML = '';
              ajudaBox.style.display = 'none';
            }
          }
          var fixos = byId('gaveta-fixos');
          if (fixos) fixos.style.display = q ? 'none' : '';
          var grupos = container.querySelectorAll('details.gaveta-grupo');
          var encontrouAlgo = false;

          grupos.forEach(function (det) {
            if (!q) {
              det.style.display = '';
              det.querySelectorAll('.nav-item, .gaveta-cap-titulo').forEach(function (el) { el.style.display = ''; });
              encontrouAlgo = true;
              return;
            }
            var sumTxt = normalizarBusca((det.querySelector('summary') || {}).textContent || '');
            var bateuLivro = bateuBuscaTexto(sumTxt, q, tokensGav);
            var corpoGrupo = det.querySelector('.gaveta-grupo-corpo');
            var bateuGrupo = false;

            if (corpoGrupo) {
              var filhos = Array.prototype.slice.call(corpoGrupo.children);
              var capAtualEl = null;
              var capAtualBateu = false;
              var capTeveItem = false;

              function fecharCapAnterior() {
                if (capAtualEl) {
                  capAtualEl.style.display = (capTeveItem || capAtualBateu) ? '' : 'none';
                }
              }

              filhos.forEach(function (el) {
                if (el.classList.contains('gaveta-cap-titulo')) {
                  fecharCapAnterior();
                  capAtualEl = el;
                  capAtualBateu = bateuBuscaTexto(normalizarBusca(el.textContent || ''), q, tokensGav);
                  capTeveItem = false;
                  el.style.display = 'none';
                } else if (el.classList.contains('nav-item')) {
                  var txt = normalizarBusca((el.textContent || '') + ' ' + sumTxt + ' ' + (capAtualEl ? (capAtualEl.textContent || '') : ''));
                  var bateu = bateuLivro || capAtualBateu || bateuBuscaTexto(txt, q, tokensGav);
                  el.style.display = bateu ? '' : 'none';
                  if (bateu) {
                    capTeveItem = true;
                    bateuGrupo = true;
                  }
                }
              });
              fecharCapAnterior();
            }

            det.style.display = bateuGrupo ? '' : 'none';
            if (bateuGrupo) {
              det.open = true;
              encontrouAlgo = true;
            }
          });

          var msgVazio = byId('gaveta-busca-vazio');
          if (msgVazio) msgVazio.style.display = (!q || encontrouAlgo || respostasGav.length) ? 'none' : 'block';
        });
      }
    }

    if (gavetaEl && !gavetaEl.querySelector('.gaveta-assinatura')) {
      var ass = document.createElement('div');
      ass.className = 'gaveta-assinatura';
      ass.innerHTML = 'CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong>';
      gavetaEl.appendChild(ass);
    }
    registrarUltimoAcesso(estrutura);
    renderizarCardContinuar(estrutura);
    renderizarNavegacaoSequencial(estrutura);

    // Se a gaveta já tinha filtro digitado (ex.: re-render após sincronizar ordem remota), reaplica
    var buscaAtualEl = byId('gaveta-busca');
    if (buscaAtualEl && buscaAtualEl.value.trim()) {
      buscaAtualEl.dispatchEvent(new Event('input'));
    }
  }

  function renderizarNavegacaoSequencial(estrutura) {
    var trilha = byId('trilha-topo');
    if (!trilha || !estrutura || !estrutura.livros) return;
    var existente = byId('nav-seq-topo');
    if (existente && existente.parentNode) {
      existente.parentNode.removeChild(existente);
    }

    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var paginaAtual = document.body.getAttribute('data-pagina') || '';
    if (!paginaAtual || paginaAtual === 'index.html' || paginaAtual.slice(-11) === '/index.html') return;

    var sequencia = [];
    estrutura.livros.forEach(function (livro) {
      livro.capitulos.forEach(function (cap) {
        cap.blocos.forEach(function (bloco) {
          sequencia.push({
            arquivo: bloco.arquivo,
            rotulo: bloco.rotulo_modulos + ' • ' + bloco.titulo,
            livroNumero: livro.numero,
            pronto: (bloco.status === 'pronto')
          });
        });
        if (cap.mapa) {
          sequencia.push({
            arquivo: cap.mapa.arquivo,
            rotulo: '◎ Mapa Mental • Cap. ' + cap.numero,
            livroNumero: livro.numero,
            pronto: (cap.mapa.status === 'pronto')
          });
        }
        if (cap.revisao) {
          sequencia.push({
            arquivo: cap.revisao.arquivo,
            rotulo: (cap.revisao.tem_jogo ? '★ Arena CMAT & Jogo • Cap. ' : '★ Arena CMAT • Cap. ') + cap.numero,
            livroNumero: livro.numero,
            pronto: (cap.revisao.status === 'pronto')
          });
        }
      });
    });

    var idx = -1;
    for (var i = 0; i < sequencia.length; i++) {
      if (sequencia[i].arquivo === paginaAtual) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return;

    var anterior = idx > 0 ? sequencia[idx - 1] : null;
    var proximo = idx < sequencia.length - 1 ? sequencia[idx + 1] : null;

    var grupo = document.createElement('span');
    grupo.id = 'nav-seq-topo';
    grupo.className = 'nav-seq-group';
    grupo.setAttribute('aria-label', 'Navegação sequencial entre módulos');

    var elAnt;
    if (anterior && anterior.pronto && livroEstaLiberado(anterior.livroNumero)) {
      elAnt = document.createElement('a');
      elAnt.href = base + anterior.arquivo;
      elAnt.className = 'btn-nav-seq';
      elAnt.title = 'Anterior: ' + anterior.rotulo;
      elAnt.setAttribute('aria-label', 'Anterior: ' + anterior.rotulo);
    } else {
      elAnt = document.createElement('span');
      elAnt.className = 'btn-nav-seq desabilitado';
      elAnt.setAttribute('aria-disabled', 'true');
      elAnt.title = anterior ? ('Livro ' + anterior.livroNumero + ' em construção ou bloqueado') : 'Início da sequência';
    }
    elAnt.textContent = '<';

    var elProx;
    if (proximo && proximo.pronto && livroEstaLiberado(proximo.livroNumero)) {
      elProx = document.createElement('a');
      elProx.href = base + proximo.arquivo;
      elProx.className = 'btn-nav-seq';
      elProx.title = 'Próximo: ' + proximo.rotulo;
      elProx.setAttribute('aria-label', 'Próximo: ' + proximo.rotulo);
    } else {
      elProx = document.createElement('span');
      elProx.className = 'btn-nav-seq desabilitado';
      elProx.setAttribute('aria-disabled', 'true');
      elProx.title = proximo ? ('Livro ' + proximo.livroNumero + ' em construção ou bloqueado') : 'Fim da sequência';
    }
    elProx.textContent = '>';

    grupo.appendChild(elAnt);
    grupo.appendChild(elProx);

    if (trilha.parentNode) {
      trilha.parentNode.insertBefore(grupo, trilha);
    }
  }

  function carregarEstruturaMenu() {
    if (window.CMAT_ESTRUTURA) {
      renderizarMenuLateral(window.CMAT_ESTRUTURA);
      return;
    }
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var serie = document.body.getAttribute('data-serie') || '9ano';
    if (typeof fetch === 'function') {
      fetch(base + 'dados/estrutura-' + serie + '.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (dados) {
          if (dados) {
            window.CMAT_ESTRUTURA = dados;
            renderizarMenuLateral(dados);
          }
        })
        .catch(function () {});
    }
  }

  /* =======================================================================
     MODO PROJETOR
     ======================================================================= */
  var estavaEmFullscreen = false;

  function alternarModoProjetor(forcarEstado) {
    var ativo;
    if (typeof forcarEstado === 'boolean') {
      document.body.classList.toggle('modo-projetor', forcarEstado);
      ativo = forcarEstado;
    } else {
      ativo = document.body.classList.toggle('modo-projetor');
    }
    var btn = byId('btn-projetor');
    var lbl = byId('lbl-projetor');
    if (ativo) {
      if (btn) {
        btn.classList.add('ativo');
        btn.title = 'Sair do Modo Projetor';
        btn.setAttribute('aria-label', 'Sair do Modo Projetor');
      }
      if (lbl) lbl.textContent = 'Sair Projetor';
      try {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {});
        }
      } catch (e) {}
      mostrarAviso('Modo Projetor ativado (tipografia ampliada para projeção).');
    } else {
      estavaEmFullscreen = false;
      if (btn) {
        btn.classList.remove('ativo');
        btn.title = 'Amplia a tipografia e ativa tela cheia para projeção em sala';
        btn.setAttribute('aria-label', 'Modo Projetor');
      }
      if (lbl) lbl.textContent = 'Modo Projetor';
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent('cmat:projetor', { detail: { ativo: ativo } }));
  }

  function aoMudarFullscreen() {
    var emFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    if (emFs) {
      estavaEmFullscreen = true;
    } else if (estavaEmFullscreen) {
      estavaEmFullscreen = false;
      if (document.body && document.body.classList.contains('modo-projetor')) {
        alternarModoProjetor(false);
      }
    }
  }
  document.addEventListener('fullscreenchange', aoMudarFullscreen);
  document.addEventListener('webkitfullscreenchange', aoMudarFullscreen);

  /* =======================================================================
     ABAS DO MÓDULO (SÍNTESE • LABORATÓRIO • EM SALA & TAREFA)
     ======================================================================= */
  function selecionarAba(nomeAba) {
    var botoes = document.querySelectorAll('.tab-btn[data-tab]');
    var paineis = document.querySelectorAll('.tab-panel[data-panel]');
    if (!botoes.length || !paineis.length) return;

    botoes.forEach(function (btn) {
      var ativo = (btn.getAttribute('data-tab') === nomeAba);
      btn.classList.toggle('ativo', ativo);
      btn.setAttribute('aria-selected', ativo ? 'true' : 'false');
    });

    paineis.forEach(function (panel) {
      var ativo = (panel.getAttribute('data-panel') === nomeAba);
      panel.classList.toggle('ativo', ativo);
    });

    document.dispatchEvent(new CustomEvent('cmat:tabchange', { detail: { aba: nomeAba } }));
  }

  function iniciarAbas() {
    var botoes = document.querySelectorAll('.tab-btn[data-tab]');
    if (!botoes.length) return;

    botoes.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var alvo = btn.getAttribute('data-tab');
        if (alvo) selecionarAba(alvo);
      });
    });

    var hash = (window.location.hash || '').replace('#', '');
    var abaPadrao = document.body.getAttribute('data-aba-inicial') || 'sintese';
    var inicial = (hash && document.querySelector('.tab-btn[data-tab="' + hash + '"]')) ? hash : abaPadrao;
    selecionarAba(inicial);

    // Botão verde centralizado ao final da Síntese Teórica em todos os módulos com Laboratório Interativo
    var btnAbaLab = document.querySelector('.tab-btn[data-tab="lab"]');
    var painelSintese = document.querySelector('.tab-panel[data-panel="sintese"]');
    if (btnAbaLab && painelSintese && !byId('btn-cta-lab-fim')) {
      var wrap = document.createElement('div');
      wrap.className = 'cta-lab-fim';

      var btnCta = document.createElement('button');
      btnCta.id = 'btn-cta-lab-fim';
      btnCta.type = 'button';
      btnCta.className = 'btn btn-green';
      btnCta.textContent = 'Explorar Laboratório Interativo!';
      btnCta.addEventListener('click', function () {
        selecionarAba('lab');
        try {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (e) {
          window.scrollTo(0, 0);
        }
      });

      wrap.appendChild(btnCta);
      painelSintese.appendChild(wrap);
    }
  }

  /* =======================================================================
     EXERCÍCIO GUIADO PASSO A PASSO
     ======================================================================= */
  function iniciarPassos() {
    var passos = document.querySelectorAll('.passo');
    if (!passos.length) return;
    var total = passos.length;
    passoAtual = 0;

    var btnRev = byId('btn-revelar-passo');
    var btnRei = byId('btn-reiniciar-passos');

    if (btnRev) {
      btnRev.addEventListener('click', function () {
        if (passoAtual < total) {
          passoAtual++;
          var el = byId('passo-' + passoAtual);
          if (el) el.classList.add('visivel');
        } else {
          mostrarAviso('Todos os passos deste exercício já foram revelados.');
        }
      });
    }

    if (btnRei) {
      btnRei.addEventListener('click', function () {
        passoAtual = 0;
        for (var i = 1; i <= total; i++) {
          var el = byId('passo-' + i);
          if (el) el.classList.remove('visivel');
        }
      });
    }
  }

  /* =======================================================================
     MODAIS (INFORMATIVO) — antigo modal Kahoot! substituído pela Arena CMAT
     ======================================================================= */
  function abrirModalInfo(kicker, titulo, htmlCorpo) {
    var k = byId('modal-info-kicker');
    var t = byId('modal-info-titulo');
    var c = byId('modal-info-corpo');
    var f = byId('modal-info-fundo');
    if (k) k.textContent = kicker;
    if (t) t.textContent = titulo;
    if (c) c.innerHTML = htmlCorpo;
    if (f) f.classList.add('aberto');
  }

  function fecharModalInfo() {
    var f = byId('modal-info-fundo');
    if (f) f.classList.remove('aberto');
  }

  // Stubs de compatibilidade (Arena CMAT agora gerencia senha e sala ao vivo)
  function abrirModalSenha() {}
  function fecharModalSenha() {}

  /* =======================================================================
     EVENTOS DE TAREFA E REVISÃO (ESTUDO GUIADO, ROTEIROS)
     ======================================================================= */
  function iniciarEventosComuns() {
    var btnTar = byId('btn-registrar-tarefa');
    if (btnTar && btnTar.tagName !== 'A') {
      btnTar.addEventListener('click', function () {
        mostrarAviso('Na versão publicada, este botão abre a atividade exata no Google Sala de Aula.');
      });
    }

    var btnEG = byId('btn-estudo-guiado');
    if (btnEG) {
      btnEG.addEventListener('click', function () {
        var capTitulo = btnEG.getAttribute('data-capitulo') || 'Capítulo';
        var refLivro = btnEG.getAttribute('data-referencia') || 'Livro • Grupo';
        abrirModalInfo(
          'Estudo Guiado',
          'Caderno de Estudo Guiado — ' + capTitulo,
          '<p>Na versão publicada da CMAT, este botão abre diretamente o caderno de <strong>Estudo Guiado</strong> preparado com os resumos autorais de <strong>' + refLivro + '</strong>.</p>' +
          '<p>Copie qualquer uma das perguntas-chave listadas para revisar os conceitos essenciais antes das avaliações.</p>'
        );
      });
    }

    document.querySelectorAll('.btn-copiar-roteiro').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var texto = btn.getAttribute('data-texto') || '';
        if (!texto) {
          var pai = btn.parentElement;
          var span = pai ? pai.querySelector('span') : null;
          if (span) texto = span.textContent.replace(/^[“"]|[”"]$/g, '');
        }
        var ta = document.createElement('textarea');
        ta.value = texto;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          btn.textContent = 'Copiado!';
          btn.classList.add('copiado');
          setTimeout(function () {
            btn.textContent = 'Copiar';
            btn.classList.remove('copiado');
          }, 2000);
          mostrarAviso('Pergunta-chave copiada para a área de transferência.');
        } catch (e) {
          mostrarAviso('Não foi possível copiar automaticamente.');
        }
        document.body.removeChild(ta);
      });
    });
  }

  /* =======================================================================
     REORGANIZAÇÃO CIRCULAR DOS LIVROS (BOTÃO NO TOPO + MODAL COM SENHA)
     ======================================================================= */
  function textoPreviaOrdem(inicio) {
    var n = parseInt(inicio, 10);
    if (isNaN(n) || n < 1 || n > 9) return 'Informe um número inteiro de 1 a 9.';
    var seq = [];
    for (var i = n; i <= 9; i++) seq.push(i);
    for (var j = 1; j < n; j++) seq.push(j);
    return 'Ordem dos livros: ' + seq.join(', ');
  }

  function abrirModalOrdem() {
    var fundo = byId('modal-ordem-fundo');
    var inputNum = byId('campo-livro-inicial');
    var inputSenha = byId('campo-senha-ordem');
    var erro = byId('erro-ordem-livros');
    var previa = byId('previa-ordem-livros');
    var btnSalvar = byId('btn-salvar-ordem');
    if (inputNum) inputNum.value = String(livroInicialAtual);
    if (inputSenha) inputSenha.value = '';
    if (erro) {
      erro.textContent = '';
      erro.style.display = 'none';
    }
    if (previa) previa.textContent = textoPreviaOrdem(livroInicialAtual);
    if (btnSalvar) {
      btnSalvar.disabled = false;
      btnSalvar.textContent = 'Aplicar ordem';
    }
    if (fundo) fundo.classList.add('aberto');
    if (inputNum) {
      setTimeout(function () {
        inputNum.focus();
        inputNum.select();
      }, 60);
    }
  }

  function fecharModalOrdem() {
    var fundo = byId('modal-ordem-fundo');
    var inputSenha = byId('campo-senha-ordem');
    if (inputSenha) inputSenha.value = '';
    if (fundo) fundo.classList.remove('aberto');
  }

  function mostrarErroOrdem(msg) {
    var erro = byId('erro-ordem-livros');
    if (!erro) return;
    erro.textContent = msg;
    erro.style.display = 'block';
  }

  function enviarAlteracaoOrdem(ev) {
    ev.preventDefault();
    var inputNum = byId('campo-livro-inicial');
    var inputSenha = byId('campo-senha-ordem');
    var erro = byId('erro-ordem-livros');
    var btnSalvar = byId('btn-salvar-ordem');
    if (!inputNum || !inputSenha) return;

    var numero = parseInt(inputNum.value, 10);
    var senha = inputSenha.value.trim();

    if (isNaN(numero) || numero < 1 || numero > 9) {
      mostrarErroOrdem('Digite um número inteiro entre 1 e 9.');
      inputNum.focus();
      return;
    }

    if (!senha) {
      mostrarErroOrdem('Digite a senha do professor para confirmar.');
      inputSenha.focus();
      return;
    }

    if (erro) erro.style.display = 'none';

    var endpointOrdem = window.CMAT_ORDEM_LIVROS_ENDPOINT || URL_CONFIG_ORDEM;
    var serieOrdem = getSerieAtual();
    if (endpointOrdem && typeof fetch === 'function') {
      if (btnSalvar) {
        btnSalvar.disabled = true;
        btnSalvar.textContent = 'Salvando...';
      }
      fetch(endpointOrdem, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ senha: senha, serie: serieOrdem, livro_inicial: numero })
      })
        .then(function (r) { return r.json(); })
        .then(function (resp) {
          if (resp && resp.ok && (serieOrdem === '9ano' || resp.serie === serieOrdem)) {
            aplicarNovoLivroInicial(resp.livro_inicial || numero, true);
            fecharModalOrdem();
            fecharModalCadeado();
            fecharModalSerie();
            mostrarAviso('Ordem salva permanentemente: iniciando pelo Livro ' + (resp.livro_inicial || numero) + '.');
          } else if (resp && resp.ok && serieOrdem !== '9ano') {
            aplicarNovoLivroInicial(numero, true);
            fecharModalOrdem();
            fecharModalCadeado();
            fecharModalSerie();
            mostrarAviso('Ordem aplicada neste navegador. Atualize o Apps Script para sincronizar esta série globalmente.');
          } else {
            mostrarErroOrdem((resp && resp.erro) ? resp.erro : 'Senha incorreta ou falha ao salvar.');
            inputSenha.value = '';
            inputSenha.focus();
          }
        })
        .catch(function () {
          mostrarErroOrdem('Não foi possível conectar ao servidor de configuração. Verifique sua internet.');
        })
        .finally(function () {
          if (btnSalvar) {
            btnSalvar.disabled = false;
            btnSalvar.textContent = 'Aplicar ordem';
          }
        });
      return;
    }

    // Fallback local enquanto a URL do Google Apps Script não for configurada
    var senhaEsperada = '';
    try {
      senhaEsperada = atob(SENHA_PROF_B64);
    } catch (e) {
      senhaEsperada = 'cmat';
    }

    if (senha === senhaEsperada) {
      aplicarNovoLivroInicial(numero, true);
      fecharModalOrdem();
      mostrarAviso('Ordem salva neste navegador: iniciando pelo Livro ' + numero + '.');
    } else {
      mostrarErroOrdem('Senha incorreta.');
      inputSenha.value = '';
      inputSenha.focus();
    }
  }

  // Favicon SVG dinâmico na cor da série (compasso 60° F1)
  function aplicarFaviconSerie() {
    var serie = getSerieAtual();
    var base = normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
    var arq = (serie === '7ano' || serie === '8ano' || serie === '6ano')
      ? ('favicon-' + serie + '.svg?v=3')
      : 'favicon.svg?v=3';
    var cor = serie === '7ano' ? '#7c3aed' : (serie === '8ano' ? '#059669' : (serie === '6ano' ? '#d97706' : '#2563eb'));
    var linkSvg = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
    if (linkSvg) {
      linkSvg.setAttribute('href', base + arq);
    }
    var metaCor = document.querySelector('meta[name="theme-color"]');
    if (metaCor) {
      metaCor.setAttribute('content', cor);
    }
  }

  // Giro axial 3D no "A" do wordmark CMAT (pivô fixo e redondo; projeção suave)
  function iniciarAnimacaoWordmarkCMAT(svgEl, brandLink) {
    if (!svgEl) return;
    var legL = svgEl.querySelector('.cmat-a-leg-l');
    var legR = svgEl.querySelector('.cmat-a-leg-r');
    var arc = svgEl.querySelector('.cmat-a-arc');
    if (!legL || !legR || !arc) return;

    var CX = 132, CY = 13.2, CAM_D = 115;
    var DUR_MS = 1000;
    var GRAUS = 180;
    var L1 = { x: 127.2, y: 20.9 }, L2 = { x: 114, y: 44 };
    var R1 = { x: 136.8, y: 20.9 }, R2 = { x: 150, y: 44 };
    var AL = { x: 121.2, y: 33.4 }, AR = { x: 142.8, y: 33.4 };
    var AM = { x: 132, y: 37.13 };
    var animando = false;

    function projY(pt, rad) {
      var dx = pt.x - CX;
      var dy = pt.y - CY;
      var rx = dx * Math.cos(rad);
      var rz = dx * Math.sin(rad);
      var s = CAM_D / (CAM_D - rz);
      return { x: CX + rx * s, y: CY + dy * s, z: rz };
    }

    function render(deg) {
      var rad = deg * Math.PI / 180;
      var pL1 = projY(L1, rad), pL2 = projY(L2, rad);
      var pR1 = projY(R1, rad), pR2 = projY(R2, rad);
      var pAL = projY(AL, rad), pAR = projY(AR, rad);
      var pAM = projY(AM, rad);

      legL.setAttribute('d', 'M' + pL1.x.toFixed(2) + ' ' + pL1.y.toFixed(2) + ' L' + pL2.x.toFixed(2) + ' ' + pL2.y.toFixed(2));
      legR.setAttribute('d', 'M' + pR1.x.toFixed(2) + ' ' + pR1.y.toFixed(2) + ' L' + pR2.x.toFixed(2) + ' ' + pR2.y.toFixed(2));

      var ctrlY = 2 * pAM.y - 0.5 * (pAL.y + pAR.y);
      arc.setAttribute('d', 'M' + pAL.x.toFixed(2) + ' ' + pAL.y.toFixed(2) + ' Q' + pAM.x.toFixed(2) + ' ' + ctrlY.toFixed(2) + ' ' + pAR.x.toFixed(2) + ' ' + pAR.y.toFixed(2));

      var sL = CAM_D / (CAM_D - pL2.z);
      var sR = CAM_D / (CAM_D - pR2.z);
      legL.setAttribute('stroke-width', (5.3 * (0.88 + 0.12 * sL)).toFixed(2));
      legR.setAttribute('stroke-width', (5.3 * (0.88 + 0.12 * sR)).toFixed(2));
    }

    function restaurar() {
      legL.setAttribute('d', 'M127.2 20.9 L114 44');
      legR.setAttribute('d', 'M136.8 20.9 L150 44');
      arc.setAttribute('d', 'M121.2 33.4 A17.5 17.5 0 0 0 142.8 33.4');
      legL.setAttribute('stroke-width', '5.3');
      legR.setAttribute('stroke-width', '5.3');
    }

    function disparar() {
      if (animando) return;
      if (document.body && document.body.classList.contains('modo-projetor')) return;
      if (!window.requestAnimationFrame) return;

      animando = true;
      var t0 = null;
      function step(now) {
        if (document.body && document.body.classList.contains('modo-projetor')) {
          restaurar();
          animando = false;
          return;
        }
        if (t0 === null) t0 = now;
        var t = Math.max(0, Math.min(1, (now - t0) / DUR_MS));
        var ease = 0.5 - 0.5 * Math.cos(Math.PI * t);
        render(GRAUS * ease);
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          restaurar();
          animando = false;
        }
      }
      requestAnimationFrame(step);
    }

    function agendarEntrada() {
      var disparado = false;
      function ir() {
        if (disparado) return;
        disparado = true;
        setTimeout(function () {
          if (document.visibilityState === 'hidden') return;
          disparar();
        }, 350);
      }
      if (document.readyState === 'complete') {
        ir();
      } else {
        window.addEventListener('load', ir, { once: true });
        setTimeout(ir, 1200);
      }
    }

    function normPathLogo(p) {
      return (p || '').replace(/\/index\.html$/i, '/').replace(/\/+$/, '/');
    }

    function ehMesmaPaginaLogo(el) {
      if (!el || el.tagName !== 'A' || !el.getAttribute('href')) return false;
      try {
        var dest = new URL(el.getAttribute('href'), window.location.href);
        return dest.protocol === window.location.protocol &&
          dest.host === window.location.host &&
          normPathLogo(dest.pathname) === normPathLogo(window.location.pathname) &&
          dest.search === window.location.search;
      } catch (err) {
        return false;
      }
    }

    // Hover (desktop) e clique/toque (celular e desktop)
    if (brandLink && !brandLink.getAttribute('data-giro-bind')) {
      brandLink.setAttribute('data-giro-bind', '1');
      if (window.PointerEvent) {
        brandLink.addEventListener('pointerenter', function (e) {
          if (e.pointerType === 'mouse') disparar();
        });
      } else {
        brandLink.addEventListener('mouseenter', disparar);
      }
      brandLink.addEventListener('touchstart', function () {
        disparar();
      }, { passive: true });
      brandLink.addEventListener('click', function (e) {
        if (ehMesmaPaginaLogo(brandLink)) {
          e.preventDefault();
          disparar();
        } else {
          try { sessionStorage.setItem('cmat_logo_giro_proximo_v1', '1'); } catch (err) {}
          disparar();
        }
      });
    }

    // Entrada: 1ª visita na sessão, troca de série, recarga manual ou clique no logo vindo de outra página
    var chaveSessao = 'cmat_logo_giro_serie_v1';
    var chaveProximo = 'cmat_logo_giro_proximo_v1';
    var serieAtual = getSerieAtual();
    var deveAnimarEntrada = false;
    var ehReload = false;
    try {
      var navEntries = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation');
      if (navEntries && navEntries.length && navEntries[0].type === 'reload') {
        ehReload = true;
      } else if (window.performance && performance.navigation && performance.navigation.type === 1) {
        ehReload = true;
      }
    } catch (err) {}

    try {
      var pedidoAnterior = sessionStorage.getItem(chaveProximo) === '1';
      if (pedidoAnterior) sessionStorage.removeItem(chaveProximo);
      var ultimaSerie = sessionStorage.getItem(chaveSessao);
      if (ultimaSerie !== serieAtual || ehReload || pedidoAnterior) {
        sessionStorage.setItem(chaveSessao, serieAtual);
        deveAnimarEntrada = true;
      }
    } catch (err) {
      deveAnimarEntrada = true;
    }

    if (deveAnimarEntrada) {
      agendarEntrada();
    }
  }

  // Wordmark oficial CMAT — B1 (Compasso + Pivô fixo no A, T sólido escuro), cor dinâmica por série
  function aplicarWordmarkCMAT() {
    var links = document.querySelectorAll('.brand-link');
    if (!links || !links.length) return;
    var svg =
      '<svg class="cmat-wordmark-svg" viewBox="13 7 188 43" fill="none" role="img" aria-label="CMAT">' +
        '<path d="M46 16 A16 16 0 1 0 46 40" stroke="var(--text-main, #0f172a)" stroke-width="5.3" stroke-linecap="round"/>' +
        '<path d="M62 44 V13 L80 32 L98 13 V44" stroke="var(--text-main, #0f172a)" stroke-width="5.3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path class="cmat-a-leg-l" d="M127.2 20.9 L114 44" stroke="var(--text-main, #0f172a)" stroke-width="5.3" stroke-linecap="round"/>' +
        '<path class="cmat-a-leg-r" d="M136.8 20.9 L150 44" stroke="var(--text-main, #0f172a)" stroke-width="5.3" stroke-linecap="round"/>' +
        '<path class="cmat-a-arc" d="M121.2 33.4 A17.5 17.5 0 0 0 142.8 33.4" stroke="var(--serie-cor, #2563eb)" stroke-width="4.0" stroke-linecap="round"/>' +
        '<circle cx="132" cy="13.2" r="3.9" fill="var(--serie-cor, #2563eb)"/>' +
        '<path d="M154 13.5 H194 M174 13.5 V44" stroke="var(--text-main, #0f172a)" stroke-width="5.3" stroke-linecap="round"/>' +
      '</svg>';
    links.forEach(function (a) {
      if (a.getAttribute('data-wordmark') === 'b1') return;
      a.setAttribute('data-wordmark', 'b1');
      a.innerHTML = svg;
    });
    var primeiroLink = links[0];
    iniciarAnimacaoWordmarkCMAT(primeiroLink.querySelector('.cmat-wordmark-svg'), primeiroLink);
  }

  function iniciarControleOrdemLivros() {
    // O botão "Reorganizar ordem dos livros" foi movido para a Central do Professor no menu lateral.
    if (!byId('modal-ordem-fundo')) {
      var fundo = document.createElement('div');
      fundo.id = 'modal-ordem-fundo';
      fundo.className = 'modal-fundo';
      fundo.innerHTML =
        '<div id="modal-ordem-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-ordem-titulo">' +
          '<span class="kicker">Organização dos Livros</span>' +
          '<h3 class="card-title" id="modal-ordem-titulo" style="font-size: 1.15rem;">Definir livro inicial</h3>' +
          '<p class="text-sec" style="margin-top: 0.45rem; font-size: 0.88rem;">' +
            'Escolha o número do livro em andamento (1 a 9) para reorganizar a exibição na página inicial e no menu <strong>☰ Índice</strong> sem alterar a numeração.' +
          '</p>' +
          '<form id="form-ordem-livros" novalidate>' +
            '<div class="ordem-form-grupo">' +
              '<label for="campo-livro-inicial">Livro inicial (1 a 9)</label>' +
              '<input id="campo-livro-inicial" class="ordem-input" type="number" min="1" max="9" step="1" required />' +
            '</div>' +
            '<div id="previa-ordem-livros" class="ordem-previa"></div>' +
            '<div class="ordem-form-grupo">' +
              '<label for="campo-senha-ordem">Senha do professor</label>' +
              '<input id="campo-senha-ordem" class="ordem-input" type="password" autocomplete="off" placeholder="Digite a senha" required />' +
            '</div>' +
            '<div id="erro-ordem-livros" class="ordem-erro" role="alert"></div>' +
            '<div class="ordem-acoes">' +
              '<button id="btn-cancelar-ordem" type="button" class="btn btn-outline">Cancelar</button>' +
              '<button id="btn-salvar-ordem" type="submit" class="btn btn-blue">Aplicar ordem</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(fundo);

      var caixa = byId('modal-ordem-caixa');
      var form = byId('form-ordem-livros');
      var btnCanc = byId('btn-cancelar-ordem');
      var inputNum = byId('campo-livro-inicial');
      var previa = byId('previa-ordem-livros');

      fundo.addEventListener('click', fecharModalOrdem);
      if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
      if (btnCanc) btnCanc.addEventListener('click', fecharModalOrdem);
      if (form) form.addEventListener('submit', enviarAlteracaoOrdem);
      if (inputNum && previa) {
        inputNum.addEventListener('input', function () {
          previa.textContent = textoPreviaOrdem(inputNum.value);
        });
      }
    }
  }

  /* =======================================================================
     CONTROLE DE ACESSO DOS LIVROS (CADEADO COM SENHA — LIVROS 2 A 9)
     ======================================================================= */
  var cadeadoAlvo = { numero: 2, liberado: false };

  function garantirModalCadeado() {
    if (byId('modal-cadeado-fundo')) return;
    var fundo = document.createElement('div');
    fundo.id = 'modal-cadeado-fundo';
    fundo.className = 'modal-fundo';
    fundo.innerHTML =
      '<div id="modal-cadeado-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-cadeado-titulo">' +
        '<span class="kicker" id="modal-cadeado-kicker">Controle de Acesso</span>' +
        '<h3 class="card-title" id="modal-cadeado-titulo" style="font-size: 1.15rem;">Liberar Livro</h3>' +
        '<p id="modal-cadeado-desc" class="text-sec" style="margin-top: 0.45rem; font-size: 0.88rem;"></p>' +
        '<form id="form-cadeado-livro" novalidate>' +
          '<div class="ordem-form-grupo">' +
            '<label for="campo-senha-cadeado">Senha do professor</label>' +
            '<input id="campo-senha-cadeado" class="ordem-input" type="password" autocomplete="off" placeholder="Digite a senha" required />' +
          '</div>' +
          '<div id="erro-cadeado-livro" class="ordem-erro" role="alert"></div>' +
          '<div class="cadeado-acoes">' +
            '<button id="btn-cancelar-cadeado" type="button" class="btn btn-outline">Cancelar</button>' +
            '<div class="cadeado-acoes-principais">' +
              '<button id="btn-cadeado-um" type="submit" class="btn btn-blue">Abrir Livro</button>' +
              '<button id="btn-cadeado-todos" type="button" class="btn btn-green">Abrir Todos os Livros</button>' +
            '</div>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(fundo);

    var caixa = byId('modal-cadeado-caixa');
    var form = byId('form-cadeado-livro');
    var btnCanc = byId('btn-cancelar-cadeado');
    var btnTodos = byId('btn-cadeado-todos');

    fundo.addEventListener('click', fecharModalCadeado);
    if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (btnCanc) btnCanc.addEventListener('click', fecharModalCadeado);
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        executarAcaoCadeado(false);
      });
    }
    if (btnTodos) {
      btnTodos.addEventListener('click', function () {
        executarAcaoCadeado(true);
      });
    }
  }

  function mostrarErroCadeado(msg) {
    var erro = byId('erro-cadeado-livro');
    if (!erro) return;
    erro.textContent = msg;
    erro.style.display = 'block';
  }

  function abrirModalCadeado(numeroLivro) {
    var n = parseInt(numeroLivro, 10);
    if (isNaN(n) || n < 2 || n > 9) return;
    garantirModalCadeado();

    var jaLiberado = livroEstaLiberado(n);
    cadeadoAlvo = { numero: n, liberado: jaLiberado };

    var kicker = byId('modal-cadeado-kicker');
    var titulo = byId('modal-cadeado-titulo');
    var desc = byId('modal-cadeado-desc');
    var inputSenha = byId('campo-senha-cadeado');
    var erro = byId('erro-cadeado-livro');
    var btnUm = byId('btn-cadeado-um');
    var btnTodos = byId('btn-cadeado-todos');
    var fundo = byId('modal-cadeado-fundo');

    if (!jaLiberado) {
      if (kicker) kicker.textContent = 'Acesso Restrito • Livro ' + n;
      if (titulo) titulo.textContent = 'Liberar Livro ' + n;
      if (desc) {
        desc.innerHTML = (n < 9)
          ? 'Digite a senha do professor para abrir apenas o <strong>Livro ' + n + '</strong> ou liberar todos do <strong>Livro ' + n + ' ao Livro 9</strong>.'
          : 'Digite a senha do professor para liberar o acesso ao <strong>Livro ' + n + '</strong>.';
      }
      if (btnUm) {
        btnUm.textContent = 'Abrir Livro';
        btnUm.className = 'btn btn-blue';
      }
      if (btnTodos) {
        btnTodos.textContent = 'Abrir Todos os Livros';
        btnTodos.className = 'btn btn-green';
      }
    } else {
      if (kicker) kicker.textContent = 'Controle de Acesso • Livro ' + n;
      if (titulo) titulo.textContent = 'Fechar Livro ' + n;
      if (desc) {
        desc.innerHTML = (n < 9)
          ? 'Digite a senha do professor para fechar apenas o <strong>Livro ' + n + '</strong> ou fechar todos do <strong>Livro ' + n + ' ao Livro 9</strong>.'
          : 'Digite a senha do professor para fechar o acesso ao <strong>Livro ' + n + '</strong>.';
      }
      if (btnUm) {
        btnUm.textContent = 'Fechar Livro';
        btnUm.className = 'btn btn-amber';
      }
      if (btnTodos) {
        btnTodos.textContent = 'Fechar Todos os Livros';
        btnTodos.className = 'btn btn-red';
      }
    }

    if (inputSenha) inputSenha.value = '';
    if (erro) {
      erro.textContent = '';
      erro.style.display = 'none';
    }
    if (fundo) fundo.classList.add('aberto');
    if (inputSenha) {
      setTimeout(function () { inputSenha.focus(); }, 60);
    }
  }

  function fecharModalCadeado() {
    var fundo = byId('modal-cadeado-fundo');
    var inputSenha = byId('campo-senha-cadeado');
    if (inputSenha) inputSenha.value = '';
    if (fundo) fundo.classList.remove('aberto');
  }

  function definirEstadoBotoesCadeado(salvando) {
    var btnUm = byId('btn-cadeado-um');
    var btnTodos = byId('btn-cadeado-todos');
    if (btnUm) btnUm.disabled = !!salvando;
    if (btnTodos) btnTodos.disabled = !!salvando;
    if (salvando) {
      if (btnUm) btnUm.setAttribute('data-label-orig', btnUm.textContent);
      if (btnTodos) btnTodos.setAttribute('data-label-orig', btnTodos.textContent);
      if (btnUm) btnUm.textContent = 'Salvando...';
    } else {
      if (btnUm && btnUm.getAttribute('data-label-orig')) {
        btnUm.textContent = btnUm.getAttribute('data-label-orig');
      }
      if (btnTodos && btnTodos.getAttribute('data-label-orig')) {
        btnTodos.textContent = btnTodos.getAttribute('data-label-orig');
      }
    }
  }

  function textoAvisoCadeado(n, liberar, todosEmDiante, sufixo) {
    var base;
    if (liberar) {
      base = (todosEmDiante && n < 9)
        ? ('Livros ' + n + ' a 9 liberados')
        : ('Livro ' + n + ' liberado');
    } else {
      base = (todosEmDiante && n < 9)
        ? ('Livros ' + n + ' a 9 fechados')
        : ('Livro ' + n + ' fechado');
    }
    return sufixo ? (base + ' ' + sufixo) : (base + '.');
  }

  function executarAcaoCadeado(todosEmDiante) {
    var inputSenha = byId('campo-senha-cadeado');
    var erro = byId('erro-cadeado-livro');
    if (!inputSenha) return;

    var senha = inputSenha.value.trim();
    if (!senha) {
      mostrarErroCadeado('Digite a senha do professor para confirmar.');
      inputSenha.focus();
      return;
    }

    if (erro) erro.style.display = 'none';

    var n = cadeadoAlvo.numero;
    var liberar = !cadeadoAlvo.liberado;
    var novaLista = calcularLivrosLiberados(n, liberar, !!todosEmDiante);

    var endpointCadeado = window.CMAT_ORDEM_LIVROS_ENDPOINT || URL_CONFIG_ORDEM;
    var serieCadeado = getSerieAtual();
    if (endpointCadeado && typeof fetch === 'function') {
      definirEstadoBotoesCadeado(true);
      fetch(endpointCadeado, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ senha: senha, serie: serieCadeado, livros_liberados: novaLista })
      })
        .then(function (r) { return r.json(); })
        .then(function (resp) {
          if (resp && resp.ok && Array.isArray(resp.livros_liberados) && (serieCadeado === '9ano' || resp.serie === serieCadeado)) {
            aplicarLivrosLiberados(resp.livros_liberados, true, {
              livro: n,
              liberado: liberar,
              todos: !!todosEmDiante
            });
            fecharModalCadeado();
            mostrarAviso(textoAvisoCadeado(n, liberar, !!todosEmDiante, 'permanentemente.'));
          } else if (resp && resp.ok && serieCadeado !== '9ano') {
            // Apps Script remoto ainda está na versão antiga (sem multi-série)
            aplicarLivrosLiberados(novaLista, true, {
              livro: n,
              liberado: liberar,
              todos: !!todosEmDiante
            });
            fecharModalCadeado();
            mostrarAviso(textoAvisoCadeado(n, liberar, !!todosEmDiante, 'neste navegador. Atualize o Apps Script para sincronizar esta série globalmente.'));
          } else if (resp && !resp.ok && resp.erro && resp.erro.indexOf('1 a 9') !== -1 && validarSenhaProfessor(senha)) {
            // Apps Script remoto ainda está na versão antiga (sem livros_liberados)
            aplicarLivrosLiberados(novaLista, true, {
              livro: n,
              liberado: liberar,
              todos: !!todosEmDiante
            });
            fecharModalCadeado();
            mostrarAviso(textoAvisoCadeado(n, liberar, !!todosEmDiante, 'neste navegador. Atualize o Apps Script para sincronizar globalmente.'));
          } else {
            mostrarErroCadeado((resp && resp.erro) ? resp.erro : 'Senha incorreta ou falha ao salvar.');
            inputSenha.value = '';
            inputSenha.focus();
          }
        })
        .catch(function () {
          // Fallback offline para uso em sala sem internet
          if (validarSenhaProfessor(senha)) {
            aplicarLivrosLiberados(novaLista, true, {
              livro: n,
              liberado: liberar,
              todos: !!todosEmDiante
            });
            fecharModalCadeado();
            mostrarAviso(textoAvisoCadeado(n, liberar, !!todosEmDiante, '(salvo localmente — sem conexão).'));
          } else {
            mostrarErroCadeado('Senha incorreta.');
            inputSenha.value = '';
            inputSenha.focus();
          }
        })
        .finally(function () {
          definirEstadoBotoesCadeado(false);
        });
      return;
    }

    // Fallback local quando URL_CONFIG_ORDEM não está configurada
    if (!validarSenhaProfessor(senha)) {
      mostrarErroCadeado('Senha incorreta.');
      inputSenha.value = '';
      inputSenha.focus();
      return;
    }

    aplicarLivrosLiberados(novaLista, true, {
      livro: n,
      liberado: liberar,
      todos: !!todosEmDiante
    });
    fecharModalCadeado();
    mostrarAviso(textoAvisoCadeado(n, liberar, !!todosEmDiante, 'com sucesso.'));
  }

  /* =======================================================================
     TROCA DE SÉRIE RESTRITA AO PROFESSOR (BOTÃO DISCRETO NO TOPO + SENHA)
     ======================================================================= */
  var SERIES_CMAT = [
    { id: '9ano', rotulo: '9º Ano', destino: 'index.html', disponivel: true },
    { id: '8ano', rotulo: '8º Ano', destino: '8ano/index.html', disponivel: true },
    { id: '7ano', rotulo: '7º Ano', destino: '7ano/index.html', disponivel: true },
    { id: '6ano', rotulo: '6º Ano', destino: '6ano/index.html', disponivel: false }
  ];

  var serieSelecionadaModal = '9ano';

  function abrirModalSerie() {
    var fundo = byId('modal-serie-fundo');
    var inputSenha = byId('campo-senha-serie');
    var erro = byId('erro-serie-prof');
    var serieAtual = (document.body && document.body.getAttribute('data-serie')) || '9ano';
    serieSelecionadaModal = serieAtual;

    if (fundo) {
      var botoes = fundo.querySelectorAll('.serie-opcao-btn');
      botoes.forEach(function (b) {
        var sid = b.getAttribute('data-serie-id');
        b.classList.toggle('ativo', sid === serieSelecionadaModal);
        b.setAttribute('aria-pressed', sid === serieSelecionadaModal ? 'true' : 'false');
      });
    }
    if (inputSenha) inputSenha.value = '';
    if (erro) {
      erro.textContent = '';
      erro.style.display = 'none';
    }
    if (fundo) fundo.classList.add('aberto');
    if (inputSenha) {
      setTimeout(function () { inputSenha.focus(); }, 60);
    }
  }

  function fecharModalSerie() {
    var fundo = byId('modal-serie-fundo');
    var inputSenha = byId('campo-senha-serie');
    if (inputSenha) inputSenha.value = '';
    if (fundo) fundo.classList.remove('aberto');
  }

  function mostrarErroSerie(msg) {
    var erro = byId('erro-serie-prof');
    if (!erro) return;
    erro.textContent = msg;
    erro.style.display = 'block';
  }

  function enviarTrocaSerie(ev) {
    ev.preventDefault();
    var inputSenha = byId('campo-senha-serie');
    if (!inputSenha) return;

    var senha = inputSenha.value.trim();
    if (!senha) {
      mostrarErroSerie('Digite a senha do professor para continuar.');
      inputSenha.focus();
      return;
    }

    if (!validarSenhaProfessor(senha)) {
      mostrarErroSerie('Senha incorreta.');
      inputSenha.value = '';
      inputSenha.focus();
      return;
    }

    var escolhida = null;
    for (var i = 0; i < SERIES_CMAT.length; i++) {
      if (SERIES_CMAT[i].id === serieSelecionadaModal) {
        escolhida = SERIES_CMAT[i];
        break;
      }
    }

    if (!escolhida || !escolhida.disponivel) {
      mostrarErroSerie('Esta série ainda está em construção (Coleção 2027).');
      return;
    }

    var base = normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
    fecharModalSerie();
    window.location.href = base + escolhida.destino;
  }

  function iniciarControleTrocaSerie() {
    var trilha = byId('trilha-topo');
    var btnOrdem = byId('btn-ordem-livros');
    var ancora = btnOrdem || trilha;

    if (ancora && ancora.parentNode && !byId('btn-trocar-serie')) {
      var btn = document.createElement('button');
      btn.id = 'btn-trocar-serie';
      btn.type = 'button';
      btn.className = 'btn-ordem-livros';
      btn.title = 'Alternar série da CMAT (acesso do professor)';
      btn.setAttribute('aria-label', 'Alternar série da CMAT');
      btn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>' +
          '<polyline points="2 17 12 22 22 17"></polyline>' +
          '<polyline points="2 12 12 17 22 12"></polyline>' +
        '</svg>';
      btn.addEventListener('click', abrirModalSerie);
      if (ancora.nextSibling) {
        ancora.parentNode.insertBefore(btn, ancora.nextSibling);
      } else {
        ancora.parentNode.appendChild(btn);
      }
    }

    if (!byId('modal-serie-fundo')) {
      var botoesHtml = SERIES_CMAT.map(function (s) {
        var extra = s.disponivel ? '' : ' disabled title="Coleção 2027 — em breve"';
        var tag = s.disponivel ? '' : ' <small>(em breve)</small>';
        return '<button type="button" class="serie-opcao-btn" data-serie-id="' + s.id + '"' + extra + '>' + s.rotulo + tag + '</button>';
      }).join('');

      var fundo = document.createElement('div');
      fundo.id = 'modal-serie-fundo';
      fundo.className = 'modal-fundo';
      fundo.innerHTML =
        '<div id="modal-serie-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-serie-titulo">' +
          '<span class="kicker">Acesso do Professor</span>' +
          '<h3 class="card-title" id="modal-serie-titulo" style="font-size: 1.15rem;">Alternar série da CMAT</h3>' +
          '<p class="text-sec" style="margin-top: 0.45rem; font-size: 0.88rem;">' +
            'Selecione a série desejada e confirme com a senha do professor para abrir a respectiva central.' +
          '</p>' +
          '<form id="form-trocar-serie" novalidate>' +
            '<div class="serie-opcoes-grid">' + botoesHtml + '</div>' +
            '<div class="ordem-form-grupo">' +
              '<label for="campo-senha-serie">Senha do professor</label>' +
              '<input id="campo-senha-serie" class="ordem-input" type="password" autocomplete="off" placeholder="Digite a senha" required />' +
            '</div>' +
            '<div id="erro-serie-prof" class="ordem-erro" role="alert"></div>' +
            '<div class="ordem-acoes">' +
              '<button id="btn-cancelar-serie" type="button" class="btn btn-outline">Cancelar</button>' +
              '<button id="btn-confirmar-serie" type="submit" class="btn btn-blue">Abrir série</button>' +
            '</div>' +
            '<div style="margin-top:0.85rem; padding-top:0.65rem; border-top:1px dashed #cbd5e1; text-align:center;">' +
              '<a href="' + normalizarBase(document.body.getAttribute('data-base') || './') + 'painel-professor.html" class="link-painel-discreto">Painel de Engajamento do Professor →</a>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(fundo);

      var caixa = byId('modal-serie-caixa');
      var form = byId('form-trocar-serie');
      var btnCanc = byId('btn-cancelar-serie');

      fundo.addEventListener('click', fecharModalSerie);
      if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
      if (btnCanc) btnCanc.addEventListener('click', fecharModalSerie);
      if (form) form.addEventListener('submit', enviarTrocaSerie);

      fundo.querySelectorAll('.serie-opcao-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          serieSelecionadaModal = b.getAttribute('data-serie-id') || '9ano';
          fundo.querySelectorAll('.serie-opcao-btn').forEach(function (outro) {
            var ativo = outro === b;
            outro.classList.toggle('ativo', ativo);
            outro.setAttribute('aria-pressed', ativo ? 'true' : 'false');
          });
          var inputSenha = byId('campo-senha-serie');
          if (inputSenha) inputSenha.focus();
        });
      });
    }
  }

  /* =======================================================================
     API PÚBLICA E INICIALIZAÇÃO GLOBAL
     ======================================================================= */
  window.CMAT = {
    byId: byId,
    mostrarAviso: mostrarAviso,
    mdc: mdc,
    fmtBr: fmtBr,
    fmtCoord: fmtCoord,
    abrirGaveta: abrirGaveta,
    fecharGaveta: fecharGaveta,
    selecionarAba: selecionarAba,
    abrirModalInfo: abrirModalInfo,
    fecharModalInfo: fecharModalInfo,
    abrirModalSenha: abrirModalSenha,
    fecharModalSenha: fecharModalSenha,
    ordenarLivros: ordenarLivros,
    getLivroInicial: function () { return livroInicialAtual; },
    abrirModalOrdem: abrirModalOrdem,
    fecharModalOrdem: fecharModalOrdem,
    livroEstaLiberado: livroEstaLiberado,
    getLivrosLiberados: getLivrosLiberados,
    abrirModalCadeado: abrirModalCadeado,
    fecharModalCadeado: fecharModalCadeado,
    validarSenhaProfessor: validarSenhaProfessor,
    abrirModalSerie: abrirModalSerie,
    fecharModalSerie: fecharModalSerie
  };

  function carregarPerfilGlobal() {
    if (!document.body || window.CMAT_PERFIL) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var sc = document.createElement('script');
    sc.src = base + 'assets/js/cmat-perfil.js';
    sc.async = false;
    document.body.appendChild(sc);
  }

  function carregarCelebracoes() {
    if (!document.body || window.CMAT_CELEBRACOES) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var sc = document.createElement('script');
    sc.src = base + 'assets/js/cmat-celebracoes.js';
    sc.async = false;
    document.body.appendChild(sc);
  }

  function carregarEasterEggs() {
    if (!document.body) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    function carregarScript(src, onLoad) {
      var sc = document.createElement('script');
      sc.src = src;
      sc.async = false;
      if (typeof onLoad === 'function') sc.onload = onLoad;
      document.body.appendChild(sc);
    }
    if (window.CMAT_EASTER_EGGS) {
      if (!window.CMAT_EGGS) carregarScript(base + 'assets/js/cmat-easter-eggs.js');
      return;
    }
    var serieEggs = document.body.getAttribute('data-serie') || '9ano';
    if (serieEggs !== '9ano' && serieEggs !== '8ano' && serieEggs !== '7ano') return;
    var arqEggs = serieEggs === '8ano'
      ? 'dados/easter-eggs-8ano.js'
      : (serieEggs === '7ano' ? 'dados/easter-eggs-7ano.js' : 'dados/easter-eggs-9ano.js');
    carregarScript(base + arqEggs, function () {
      if (!window.CMAT_EGGS) carregarScript(base + 'assets/js/cmat-easter-eggs.js');
    });
  }

  function carregarColaboradores() {
    if (!document.body || window.CMAT_COLABORADORES) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var sc = document.createElement('script');
    sc.src = base + 'assets/js/cmat-colaboradores.js';
    sc.async = false;
    document.body.appendChild(sc);
  }

  function carregarSaibaMaisJogos() {
    if (!document.body || window.CMAT_JOGO_SAIBA_MAIS) return;
    if (!document.querySelector('main section a[href*="sinal-fantasma.html"], main section a[href*="vila-brisa.html"], main section a[href*="arquivo-9.html"]')) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var sc = document.createElement('script');
    sc.src = base + 'assets/js/cmat-jogo-saiba-mais.js';
    sc.async = false;
    document.body.appendChild(sc);
  }

  function iniciarPWA() {
    if (!document.body || !document.head) return;
    var proto = window.location ? window.location.protocol : '';
    var host = window.location ? window.location.hostname : '';
    var seguro = proto === 'https:' || host === '127.0.0.1' || host === 'localhost';
    if (!seguro) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    if (!document.querySelector('link[rel="manifest"]')) {
      var lk = document.createElement('link');
      lk.rel = 'manifest';
      lk.href = base + 'manifest.webmanifest';
      document.head.appendChild(lk);
    }
    if ('serviceWorker' in navigator && typeof navigator.serviceWorker.register === 'function') {
      navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {});
    }
  }

  /* =======================================================================
     TRAVA DE PÁGINA INTEIRA PARA LIVROS BLOQUEADOS (LIVROS 2 A 9)
     ======================================================================= */
  function detectarNumeroLivroPagina() {
    var pag = (document.body && document.body.getAttribute('data-pagina')) || '';
    var path = (window.location && window.location.pathname) || '';
    var m = String(pag).match(/(?:^|\/)livro-([2-9])(?:\/|$)/i)
         || String(path).match(/(?:^|\/)livro-([2-9])(?:\/|$)/i);
    return m ? parseInt(m[1], 10) : null;
  }

  function urlInicioSerie() {
    var base = normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
    var serie = getSerieAtual();
    if (serie === '7ano') return base + '7ano/index.html';
    if (serie === '8ano') return base + '8ano/index.html';
    return base + 'index.html';
  }

  function aplicarTravaPaginaLivro() {
    if (!document.body) return;
    var numLivro = detectarNumeroLivroPagina();
    var overlay = byId('cmat-bloqueio-livro');
    var mainEl = document.querySelector('main');

    if (!numLivro || livroEstaLiberado(numLivro)) {
      if (overlay) overlay.remove();
      document.documentElement.style.overflow = '';
      if (mainEl && mainEl.getAttribute('data-cmat-oculto') === '1') {
        mainEl.style.visibility = '';
        mainEl.removeAttribute('aria-hidden');
        mainEl.removeAttribute('data-cmat-oculto');
        if ('inert' in mainEl) mainEl.inert = false;
      }
      document.body.removeAttribute('data-cmat-bloqueado');
      return;
    }

    document.body.setAttribute('data-cmat-bloqueado', '1');
    document.documentElement.style.overflow = 'hidden';
    if (mainEl) {
      mainEl.style.visibility = 'hidden';
      mainEl.setAttribute('aria-hidden', 'true');
      mainEl.setAttribute('data-cmat-oculto', '1');
      if ('inert' in mainEl) mainEl.inert = true;
    }

    if (overlay) return;

    var urlInicio = urlInicioSerie();
    overlay = document.createElement('div');
    overlay.id = 'cmat-bloqueio-livro';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'cmat-bloqueio-titulo');
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;' +
      'padding:1.25rem;background:rgba(15,23,42,0.97);backdrop-filter:blur(8px);';
    overlay.innerHTML =
      '<div style="width:100%;max-width:460px;background:var(--bg-card,#ffffff);color:var(--text-main,#0f172a);' +
        'border:1px solid var(--border,#cbd5e1);border-radius:18px;padding:1.75rem 1.5rem;text-align:center;' +
        'box-shadow:0 24px 60px rgba(2,6,23,0.45);">' +
        '<div style="width:52px;height:52px;margin:0 auto 0.9rem;border-radius:14px;' +
          'display:flex;align-items:center;justify-content:center;background:#fee2e2;color:#b91c1c;">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>' +
            '<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' +
          '</svg>' +
        '</div>' +
        '<span class="kicker" style="display:block;margin-bottom:0.35rem;">Conteúdo bloqueado</span>' +
        '<h2 id="cmat-bloqueio-titulo" class="card-title" style="font-size:1.3rem;margin:0 0 0.5rem;">' +
          'Livro ' + numLivro + ' ainda não liberado' +
        '</h2>' +
        '<p class="text-sec" style="font-size:0.94rem;line-height:1.5;margin:0 0 1.35rem;">' +
          'Este módulo, revisão ou jogo será liberado quando o professor abrir o cadeado do <strong>Livro ' + numLivro + '</strong>.' +
        '</p>' +
        '<div style="display:flex;flex-direction:column;gap:0.6rem;align-items:stretch;">' +
          '<a href="' + urlInicio + '" class="btn btn-blue" style="justify-content:center;text-decoration:none;">' +
            '← Voltar ao Início' +
          '</a>' +
          '<button type="button" id="cmat-bloqueio-btn-prof" class="btn btn-outline btn-sm" style="justify-content:center;">' +
            'Sou professor — Liberar Livro ' + numLivro +
          '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    var btnProf = byId('cmat-bloqueio-btn-prof');
    if (btnProf) {
      btnProf.addEventListener('click', function () {
        abrirModalCadeado(numLivro);
      });
    }
  }

  document.addEventListener('cmat:livros-acesso', aplicarTravaPaginaLivro);

  document.addEventListener('DOMContentLoaded', function () {
    aplicarTravaPaginaLivro();
    ativarLinkTopoGaveta();
    carregarEstruturaMenu();
    aplicarWordmarkCMAT();
    aplicarFaviconSerie();
    iniciarControleOrdemLivros();
    iniciarControleTrocaSerie();
    sincronizarOrdemRemota();
    iniciarAbas();
    iniciarPassos();
    iniciarEventosComuns();
    carregarPerfilGlobal();
    carregarEasterEggs();
    carregarCelebracoes();
    carregarColaboradores();
    carregarSaibaMaisJogos();
    iniciarPWA();

    var btnAbrirInd = byId('btn-abrir-indice');
    var btnFecharInd = byId('btn-fechar-indice');
    var gavetaFundo = byId('gaveta-fundo');
    var btnProj = byId('btn-projetor');

    // Modal sobreposto de busca rápida (lupa na barra superior)
    function fecharModalBusca() {
      var fundo = byId('modal-busca-fundo');
      if (fundo) fundo.classList.remove('aberto');
    }

    function garantirModalBusca() {
      var fundo = byId('modal-busca-fundo');
      if (fundo) return fundo;
      fundo = document.createElement('div');
      fundo.id = 'modal-busca-fundo';
      fundo.className = 'modal-fundo modal-busca-fundo';
      fundo.innerHTML =
        '<div id="modal-busca-caixa" class="modal-caixa modal-busca-caixa" role="dialog" aria-modal="true" aria-label="Busca rápida da CMAT">' +
          '<div class="modal-busca-topo">' +
            '<span class="modal-busca-ico" aria-hidden="true">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
            '</span>' +
            '<label for="modal-busca-input" class="sr-only">Buscar módulo, tema ou dúvida</label>' +
            '<input id="modal-busca-input" type="search" class="modal-busca-input" placeholder="Buscar módulo, tema ou dúvida..." autocomplete="off" />' +
            '<button type="button" id="btn-fechar-busca" class="modal-busca-fechar" title="Fechar busca (Esc)" aria-label="Fechar busca">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
            '</button>' +
          '</div>' +
          '<div class="modal-busca-corpo">' +
            '<div id="modal-busca-dicas" class="modal-busca-dicas">' +
              '<div class="modal-busca-dicas-tit">Dicas rápidas de busca</div>' +
              '<div class="modal-busca-chips">' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="revisão">Revisão</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="mesa geométrica">Mesa Geométrica</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="arena cmat">Arena CMAT</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="mapa mental">Mapa mental</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="plano de estudos">Plano de Estudos</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="passaporte">Passaporte</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="tarefa">Tarefa / Forms</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="caderno de erros">Caderno de Erros</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="livro bloqueado">Livro bloqueado</button>' +
                '<button type="button" class="modal-busca-chip" data-busca-dica="instalar">Instalar / Offline</button>' +
              '</div>' +
            '</div>' +
            '<div id="modal-busca-ajuda" class="gaveta-ajuda-box" style="display:none;"></div>' +
            '<div id="modal-busca-resultados" class="modal-busca-resultados"></div>' +
            '<div id="modal-busca-vazio" class="gaveta-busca-vazio" style="display:none;">Nenhum módulo ou dica encontrado. Tente <em>mesa geométrica</em>, <em>compasso</em>, <em>arena</em>, <em>plano de estudos</em>, <em>tarefa</em> ou <em>mapa mental</em> — ou reporte em <strong>Colaboradores</strong> no ☰ Índice.</div>' +
          '</div>' +
          '<div class="modal-busca-rodape">Pressione <strong>Esc</strong> ou clique fora para fechar</div>' +
        '</div>';
      document.body.appendChild(fundo);

      var caixa = byId('modal-busca-caixa');
      var inp = byId('modal-busca-input');
      var btnFechar = byId('btn-fechar-busca');

      fundo.addEventListener('click', fecharModalBusca);
      if (caixa) caixa.addEventListener('click', function (e) { e.stopPropagation(); });
      if (btnFechar) btnFechar.addEventListener('click', fecharModalBusca);

      function renderizarResultadosBusca() {
        var qRaw = (inp.value || '').trim();
        var q = normalizarBusca(qRaw);
        var tokens = tokenizarAjuda(q);
        var base = normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
        var dicasEl = byId('modal-busca-dicas');
        var ajudaEl = byId('modal-busca-ajuda');
        var resEl = byId('modal-busca-resultados');
        var vazioEl = byId('modal-busca-vazio');

        if (!q) {
          if (dicasEl) dicasEl.style.display = '';
          if (ajudaEl) { ajudaEl.innerHTML = ''; ajudaEl.style.display = 'none'; }
          if (resEl) resEl.innerHTML = '';
          if (vazioEl) vazioEl.style.display = 'none';
          return;
        }
        if (dicasEl) dicasEl.style.display = 'none';

        // 1) Dicas / respostas rápidas (mesmo motor da barra lateral)
        var respostas = buscarRespostasAjuda(qRaw);
        if (ajudaEl) {
          if (respostas.length) {
            ajudaEl.innerHTML = renderizarCardsAjudaHtml(respostas, base, true);
            vincularAcoesAjuda(ajudaEl, fecharModalBusca, base);
            ajudaEl.style.display = 'flex';
          } else {
            ajudaEl.innerHTML = '';
            ajudaEl.style.display = 'none';
          }
        }

        // 2) Módulos, mapas mentais e revisões da gaveta carregada
        var lista = byId('gaveta-lista');
        var achados = [];
        if (lista) {
          var grupos = lista.querySelectorAll('details.gaveta-grupo');
          grupos.forEach(function (det) {
            var sumEl = det.querySelector('summary');
            var livroNome = sumEl ? (sumEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
            var bateuLivro = bateuBuscaTexto(normalizarBusca(livroNome), q, tokens);
            var capAtual = '';
            var corpo = det.querySelector('.gaveta-grupo-corpo');
            if (!corpo) return;
            Array.prototype.forEach.call(corpo.children, function (el) {
              if (el.classList.contains('gaveta-cap-titulo')) {
                capAtual = (el.textContent || '').replace(/\s+/g, ' ').trim();
              } else if (el.classList.contains('nav-item') && el.tagName === 'A') {
                var txt = normalizarBusca((el.textContent || '') + ' ' + livroNome + ' ' + capAtual);
                if (bateuLivro || bateuBuscaTexto(txt, q, tokens)) {
                  var topEl = el.querySelector('.nav-item-top');
                  var subEl = el.querySelector('.nav-item-sub');
                  achados.push({
                    href: el.getAttribute('href') || '#',
                    livro: livroNome,
                    cap: capAtual,
                    titulo: topEl ? (topEl.textContent || '').trim() : (el.textContent || '').trim(),
                    sub: subEl ? (subEl.textContent || '').trim() : ''
                  });
                }
              }
            });
          });
        }

        if (resEl) {
          if (achados.length) {
            var limite = achados.slice(0, 24);
            resEl.innerHTML =
              '<div class="modal-busca-sec-tit">Módulos e páginas (' + achados.length + ')</div>' +
              limite.map(function (it) {
                var meta = [it.livro, it.cap].filter(Boolean).join(' • ');
                var esc = function (s) {
                  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
                };
                return '<a class="modal-busca-item" href="' + esc(it.href) + '">' +
                  (meta ? '<span class="modal-busca-meta">' + esc(meta) + '</span>' : '') +
                  '<strong class="modal-busca-item-tit">' + esc(it.titulo) + '</strong>' +
                  (it.sub ? '<span class="modal-busca-item-sub">' + esc(it.sub) + '</span>' : '') +
                '</a>';
              }).join('');
            resEl.querySelectorAll('a.modal-busca-item').forEach(function (a) {
              a.addEventListener('click', fecharModalBusca);
            });
          } else {
            resEl.innerHTML = '';
          }
        }
        if (vazioEl) vazioEl.style.display = (!achados.length && !respostas.length) ? 'block' : 'none';
      }

      if (inp) inp.addEventListener('input', renderizarResultadosBusca);
      fundo.querySelectorAll('[data-busca-dica]').forEach(function (chip) {
        chip.addEventListener('click', function () {
          if (!inp) return;
          inp.value = chip.getAttribute('data-busca-dica') || '';
          renderizarResultadosBusca();
          inp.focus();
        });
      });

      return fundo;
    }

    function abrirModalBusca() {
      var fundo = garantirModalBusca();
      fundo.classList.add('aberto');
      var inp = byId('modal-busca-input');
      if (inp) {
        setTimeout(function () {
          try { inp.focus(); inp.select(); } catch (e) {}
        }, 30);
      }
    }

    // Botão fixo de lupa na barra superior (entre Ranking e Tela Cheia)
    var topbar = document.querySelector('.topbar');
    if (topbar && !byId('btn-lupa-topo')) {
      var btnLupa = document.createElement('button');
      btnLupa.id = 'btn-lupa-topo';
      btnLupa.type = 'button';
      btnLupa.className = 'btn-lupa-topo';
      btnLupa.title = 'Buscar módulo, tema ou dúvida';
      btnLupa.setAttribute('aria-label', 'Buscar módulo, tema ou dúvida');
      btnLupa.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>';
      btnLupa.addEventListener('click', abrirModalBusca);
      if (btnProj && btnProj.parentNode === topbar) {
        topbar.insertBefore(btnLupa, btnProj);
      } else {
        topbar.appendChild(btnLupa);
      }
    }

    if (btnAbrirInd) {
      btnAbrirInd.setAttribute('aria-expanded', 'false');
      btnAbrirInd.setAttribute('aria-controls', 'gaveta');
      btnAbrirInd.addEventListener('click', abrirGaveta);
    }
    if (btnFecharInd) btnFecharInd.addEventListener('click', fecharGaveta);
    if (gavetaFundo) gavetaFundo.addEventListener('click', fecharGaveta);
    if (btnProj) btnProj.addEventListener('click', alternarModoProjetor);

    var mInfoFundo = byId('modal-info-fundo');
    var mInfoCaixa = byId('modal-info-caixa');
    var btnFecharInfo = byId('btn-fechar-info');
    if (mInfoFundo) mInfoFundo.addEventListener('click', fecharModalInfo);
    if (mInfoCaixa) mInfoCaixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (btnFecharInfo) btnFecharInfo.addEventListener('click', fecharModalInfo);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        fecharModalBusca();
        fecharGaveta();
        fecharModalSenha();
        fecharModalInfo();
        fecharModalOrdem();
        fecharModalCadeado();
        fecharModalSerie();
        if (document.body.classList.contains('modo-slides-sintese')) {
          alternarModoProjetor(false);
        }
      }
    });

    iniciarSlidesSintese();
  });

  /* =======================================================================
     MODO SLIDES PARA A ABA "1. SÍNTESE TEÓRICA" NO MODO PROJETOR (PILOTO)
     ======================================================================= */
  var SLIDES_PILOTO_GLOBAL = true;
  var SLIDES_PILOTO_PAGINAS = ['9ano/livro-1/mod-01-02.html'];

  /**
   * Converte os cartões (.card) da aba Síntese Teórica em slides focados
   * quando o Modo Projetor está ativo, sem mover nem clonar elementos do DOM.
   */
  function iniciarSlidesSintese() {
    var pag = (document.body && document.body.getAttribute('data-pagina')) || '';
    if (!SLIDES_PILOTO_GLOBAL && SLIDES_PILOTO_PAGINAS.indexOf(pag) === -1) return;

    var painel = document.querySelector('.tab-panel[data-panel="sintese"]');
    if (!painel) return;

    var cards = Array.prototype.slice.call(painel.querySelectorAll('.card, [data-slide]'));
    if (!cards.length) return;

    var indiceAtual = 0;
    var pausadoManual = false;
    var barra = null;
    var slideZoom = 1;

    function aplicarSlideZoom(novo) {
      var z = Math.max(0.7, Math.min(2.2, Math.round(novo * 1000) / 1000));
      slideZoom = z;
      painel.style.zoom = Math.abs(z - 1) < 0.005 ? '' : String(z);
      var lbl = byId('btn-slide-zoom-reset');
      if (lbl) lbl.textContent = Math.round(z * 100) + '%';
    }

    function garantirBarra() {
      if (barra) return barra;
      barra = document.createElement('div');
      barra.id = 'barra-slides-sintese';
      barra.className = 'barra-slides-sintese';
      barra.setAttribute('role', 'region');
      barra.setAttribute('aria-label', 'Navegação de slides da Síntese Teórica');

      var dotsHtml = cards.map(function (_, i) {
        return '<button type="button" class="slide-dot" data-slide-idx="' + i + '" aria-label="Ir para slide ' + (i + 1) + '"></button>';
      }).join('');

      barra.innerHTML =
        '<div class="barra-slides-esq">' +
          '<button type="button" id="btn-slide-ant" class="btn btn-outline btn-sm">← Anterior</button>' +
          '<span id="lbl-slide-cont" class="slide-contador">Slide 1 / ' + cards.length + '</span>' +
          '<div class="slide-dots">' + dotsHtml + '</div>' +
          '<button type="button" id="btn-slide-prox" class="btn btn-blue btn-sm">Próximo →</button>' +
        '</div>' +
        '<div class="barra-slides-dir">' +
          '<div role="group" aria-label="Zoom do slide" style="display:inline-flex;align-items:center;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;background:#ffffff;height:30px;">' +
            '<button type="button" id="btn-slide-zoom-out" title="Reduzir zoom (−)" style="border:none;background:transparent;width:28px;height:100%;font-weight:900;font-size:1rem;cursor:pointer;color:#0f172a;">−</button>' +
            '<button type="button" id="btn-slide-zoom-reset" title="Resetar zoom (100%)" style="border:none;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;background:transparent;min-width:44px;height:100%;font-weight:800;font-size:0.74rem;cursor:pointer;color:#1e293b;padding:0 4px;">100%</button>' +
            '<button type="button" id="btn-slide-zoom-in" title="Aumentar zoom (+)" style="border:none;background:transparent;width:28px;height:100%;font-weight:900;font-size:1rem;cursor:pointer;color:#0f172a;">+</button>' +
          '</div>' +
          '<span class="slide-assinatura">CMAT • Prof. Pedro Ivo Brasil</span>' +
          '<button type="button" id="btn-slide-sair-modo" class="btn btn-outline btn-sm" title="Ver todos os cartões contínuos sem sair do Modo Projetor">Página contínua</button>' +
        '</div>';

      document.body.appendChild(barra);

      byId('btn-slide-ant').addEventListener('click', function () { irParaSlide(indiceAtual - 1); });
      byId('btn-slide-prox').addEventListener('click', function () { irParaSlide(indiceAtual + 1); });
      byId('btn-slide-zoom-out').addEventListener('click', function () { aplicarSlideZoom(slideZoom - 0.15); });
      byId('btn-slide-zoom-in').addEventListener('click', function () { aplicarSlideZoom(slideZoom + 0.15); });
      byId('btn-slide-zoom-reset').addEventListener('click', function () { aplicarSlideZoom(1); });
      byId('btn-slide-sair-modo').addEventListener('click', function () {
        pausadoManual = true;
        sincronizarSlides();
        mostrarAviso('Exibição contínua restaurada (clique no ícone de Projetor para alternar novamente).');
      });
      barra.querySelectorAll('.slide-dot').forEach(function (d) {
        d.addEventListener('click', function () {
          irParaSlide(parseInt(d.getAttribute('data-slide-idx'), 10));
        });
      });

      return barra;
    }

    function irParaSlide(novo) {
      if (novo < 0) novo = 0;
      if (novo >= cards.length) novo = cards.length - 1;
      indiceAtual = novo;

      cards.forEach(function (c, i) {
        c.classList.toggle('slide-ativo', i === indiceAtual);
      });
      document.body.classList.toggle('slides-ultimo', indiceAtual === cards.length - 1);

      var lbl = byId('lbl-slide-cont');
      if (lbl) lbl.textContent = 'Slide ' + (indiceAtual + 1) + ' / ' + cards.length;

      var bAnt = byId('btn-slide-ant');
      var bProx = byId('btn-slide-prox');
      if (bAnt) bAnt.disabled = (indiceAtual === 0);
      if (bProx) bProx.disabled = (indiceAtual === cards.length - 1);

      if (barra) {
        barra.querySelectorAll('.slide-dot').forEach(function (d, i) {
          d.classList.toggle('ativo', i === indiceAtual);
        });
      }

      if (window.scrollTo) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function sincronizarSlides() {
      var projAtivo = document.body.classList.contains('modo-projetor');
      var sinteseAtiva = painel.classList.contains('ativo');
      var ligar = projAtivo && sinteseAtiva && !pausadoManual;

      document.body.classList.toggle('modo-slides-sintese', ligar);
      if (ligar) {
        garantirBarra();
        irParaSlide(indiceAtual);
      } else {
        document.body.classList.remove('slides-ultimo');
        aplicarSlideZoom(1);
        cards.forEach(function (c) { c.classList.remove('slide-ativo'); });
      }
    }

    // Gestos de zoom em tela cheia / Modo Slides (Ctrl/Cmd+roda, pinça trackpad e 2 dedos no celular)
    (function ligarZoomSlides() {
      function zoomAtivo() {
        var emSlides = document.body.classList.contains('modo-slides-sintese');
        var emFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
        return (emSlides || (emFs && painel.classList.contains('ativo'))) && !document.querySelector('.arena-overlay.aberto');
      }
      document.addEventListener('wheel', function (ev) {
        if (!zoomAtivo() || !(ev.ctrlKey || ev.metaKey)) return;
        ev.preventDefault();
        // Pinça no trackpad dispara muitos eventos wheel com deltaY pequeno;
        // escalar proporcionalmente (com limite por evento) evita saltos bruscos.
        var dy = ev.deltaY;
        if (ev.deltaMode === 1) dy *= 24;
        else if (ev.deltaMode === 2) dy *= 100;
        var passo = Math.max(-0.06, Math.min(0.06, -dy * 0.0035));
        if (Math.abs(passo) < 0.001) return;
        aplicarSlideZoom(slideZoom * (1 + passo));
      }, { passive: false });

      var distIni = 0;
      var zoomIni = 1;
      function dist2(t) {
        var dx = t[0].clientX - t[1].clientX;
        var dy = t[0].clientY - t[1].clientY;
        return Math.sqrt(dx * dx + dy * dy);
      }
      painel.addEventListener('touchstart', function (ev) {
        if (!zoomAtivo() || ev.touches.length !== 2) return;
        distIni = dist2(ev.touches);
        zoomIni = slideZoom;
      }, { passive: true });
      painel.addEventListener('touchmove', function (ev) {
        if (!zoomAtivo() || ev.touches.length !== 2 || !distIni) return;
        var d = dist2(ev.touches);
        if (Math.abs(d - distIni) < 8) return; // zona morta contra tremor
        if (d > 0) {
          ev.preventDefault();
          var fator = 1 + ((d / distIni) - 1) * 0.55; // amortecimento suave
          aplicarSlideZoom(zoomIni * fator);
        }
      }, { passive: false });
      painel.addEventListener('touchend', function (ev) {
        if (ev.touches.length < 2) distIni = 0;
      }, { passive: true });
    })();

    document.addEventListener('cmat:projetor', function (ev) {
      if (ev && ev.detail && ev.detail.ativo) {
        pausadoManual = false;
        if (painel.classList.contains('ativo')) {
          mostrarAviso('Modo Slides ativado! Use as setas ← → do teclado ou os botões abaixo.');
        }
      }
      sincronizarSlides();
    });

    document.addEventListener('cmat:tabchange', function () {
      sincronizarSlides();
    });

    document.addEventListener('keydown', function (e) {
      var emSlides = document.body.classList.contains('modo-slides-sintese');
      var emFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
      var sinteseAtiva = painel.classList.contains('ativo');
      if (!emSlides && !(emFs && sinteseAtiva)) return;
      if (document.querySelector('.arena-overlay.aberto, .modal-fundo.aberto')) return;

      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;

      var k = e.key;
      if (e.ctrlKey || e.metaKey) {
        if (k === '+' || k === '=') { e.preventDefault(); aplicarSlideZoom(slideZoom + 0.15); return; }
        if (k === '-' || k === '_') { e.preventDefault(); aplicarSlideZoom(slideZoom - 0.15); return; }
        if (k === '0') { e.preventDefault(); aplicarSlideZoom(1); return; }
      }
      var teclaPasso = (k === 'ArrowRight' || k === 'Enter' || k === ' ' || k === 'Spacebar' || (k === 'Tab' && !e.shiftKey));
      if (teclaPasso) {
        var cardAtual = emSlides ? cards[indiceAtual] : null;
        var btnRev = cardAtual ? cardAtual.querySelector('#btn-revelar-passo') : painel.querySelector('#btn-revelar-passo');
        if (btnRev && !btnRev.disabled) {
          var escopoPassos = cardAtual || btnRev.closest('.card') || painel;
          var proximoOculto = escopoPassos.querySelector('.passo:not(.visivel)');
          if (proximoOculto) {
            e.preventDefault();
            btnRev.click();
            return;
          }
        }
      }

      if (!emSlides) return;
      if (k === 'ArrowRight' || k === 'PageDown') {
        e.preventDefault();
        irParaSlide(indiceAtual + 1);
      } else if (k === 'ArrowLeft' || k === 'PageUp') {
        e.preventDefault();
        irParaSlide(indiceAtual - 1);
      } else if (k === 'Home') {
        e.preventDefault();
        irParaSlide(0);
      } else if (k === 'End') {
        e.preventDefault();
        irParaSlide(cards.length - 1);
      }
    });
  }
})();
