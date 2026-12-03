/* =========================================================================
   CMAT — Central de Matemática (9º Ano)
   Núcleo Compartilhado (100% Offline • HTML5 + JS Nativo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var timerAviso = null;
  var passoAtual = 0;

  var URL_KAHOOT_B64 = 'aHR0cHM6Ly9rYWhvb3QuaXQv'; // https://kahoot.it/
  var SENHA_PROF_B64 = 'Y21hdA==';                 // cmat
  var URL_CONFIG_ORDEM = 'https://script.google.com/macros/s/AKfycbwkgXE0Lu3_aCRxc7FkpYK4uhUHhMoL6ajIne5OPW-vanrlTZ6RJW1MXkX-fRB2g4SGRg/exec';
  var CHAVE_CACHE_ORDEM = 'cmat_livro_inicial_v1';
  var livroInicialAtual = lerLivroInicialCache();

  function lerLivroInicialCache() {
    try {
      var salvo = parseInt(window.localStorage.getItem(CHAVE_CACHE_ORDEM), 10);
      if (!isNaN(salvo) && salvo >= 1 && salvo <= 9) return salvo;
    } catch (e) {}
    return 1;
  }

  function salvarLivroInicialCache(n) {
    try {
      window.localStorage.setItem(CHAVE_CACHE_ORDEM, String(n));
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
    if (!URL_CONFIG_ORDEM || typeof fetch !== 'function') return;
    var sep = URL_CONFIG_ORDEM.indexOf('?') === -1 ? '?' : '&';
    fetch(URL_CONFIG_ORDEM + sep + 't=' + Date.now())
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (dados) {
        if (!dados) return;
        var n = parseInt(dados.livro_inicial, 10);
        if (!isNaN(n) && n >= 1 && n <= 9 && n !== livroInicialAtual) {
          aplicarNovoLivroInicial(n, true);
        }
      })
      .catch(function () {});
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
    if (f) f.classList.add('aberta');
    if (g) g.classList.add('aberta');
  }

  function fecharGaveta() {
    var f = byId('gaveta-fundo');
    var g = byId('gaveta');
    if (f) f.classList.remove('aberta');
    if (g) g.classList.remove('aberta');
  }

  function normalizarBase(base) {
    if (!base) return './';
    return base.endsWith('/') ? base : (base + '/');
  }

  function renderizarMenuLateral(estrutura) {
    var container = byId('gaveta-lista');
    if (!container || !estrutura || !estrutura.livros) return;

    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var paginaAtual = document.body.getAttribute('data-pagina') || '';

    var html = '';

    // Link rápido para a Página Inicial
    var ativoInicio = (paginaAtual === 'index.html') ? ' ativo' : '';
    html +=
      '<a class="nav-item' + ativoInicio + '" href="' + base + 'index.html">' +
        '<span class="nav-item-top">Início • Livros e Capítulos (9º Ano)</span>' +
        '<span class="nav-item-sub">Visão geral dos capítulos e módulos do 9º Ano</span>' +
      '</a>' +
      '<div class="gaveta-separador"></div>';

    var livrosOrdenados = ordenarLivros(estrutura.livros, livroInicialAtual);

    livrosOrdenados.forEach(function (livro, idxLivro) {
      var contemAtual = false;
      var temPronto = false;
      livro.capitulos.forEach(function (cap) {
        if (cap.revisao) {
          if (cap.revisao.arquivo === paginaAtual) contemAtual = true;
          if (cap.revisao.status === 'pronto') temPronto = true;
        }
        cap.blocos.forEach(function (b) {
          if (b.arquivo === paginaAtual) contemAtual = true;
          if (b.status === 'pronto') temPronto = true;
        });
      });

      var abertoAttr = (contemAtual || (paginaAtual === 'index.html' && idxLivro === 0 && temPronto)) ? ' open' : '';
      var rotuloGrupo = livro.rotulo_grupos || ('Grupo ' + livro.grupo_numero);

      html +=
        '<details class="gaveta-grupo' + (temPronto ? '' : ' indisponivel') + '"' + abertoAttr + '>' +
          '<summary>' +
            '<span>Livro ' + livro.numero + ' • ' + rotuloGrupo + '</span>' +
          '</summary>' +
          '<div class="gaveta-grupo-corpo">';

      livro.capitulos.forEach(function (cap) {
        html += '<div class="gaveta-cap-titulo">Cap. ' + cap.numero + ' — ' + cap.titulo + '</div>';

        cap.blocos.forEach(function (bloco) {
          var isAtivo = (bloco.arquivo === paginaAtual);
          var sub = bloco.conteudo_digital
            ? 'Inclui ' + bloco.conteudo_digital
            : (bloco.subtitulo_curto || ('Livro ' + livro.numero + ' • ' + rotuloGrupo));

          if (bloco.status === 'pronto' && bloco.arquivo) {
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

        if (cap.revisao) {
          var isRevAtivo = (cap.revisao.arquivo === paginaAtual);
          var temJogo = !!cap.revisao.tem_jogo;
          var tituloRevHtml = (temJogo ? '★ Jogo, Kahoot &amp; Revisão • Cap. ' : '★ Kahoot &amp; Revisão • Cap. ') + cap.numero;
          var subRevHtml = temJogo ? 'Jogo do Grupo, Kahoot!, Estudo Guiado e Jornada' : 'Arena Kahoot!, Estudo Guiado e Jornada';
          if (cap.revisao.status === 'pronto' && cap.revisao.arquivo) {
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
    var gaveta = byId('gaveta');
    if (gaveta && !gaveta.querySelector('.gaveta-assinatura')) {
      var ass = document.createElement('div');
      ass.className = 'gaveta-assinatura';
      ass.innerHTML = 'CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong>';
      gaveta.appendChild(ass);
    }
    renderizarNavegacaoSequencial(estrutura);
  }

  function renderizarNavegacaoSequencial(estrutura) {
    var trilha = byId('trilha-topo');
    if (!trilha || !estrutura || !estrutura.livros) return;
    if (byId('nav-seq-topo')) return;

    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var paginaAtual = document.body.getAttribute('data-pagina') || '';
    if (!paginaAtual || paginaAtual === 'index.html') return;

    var sequencia = [];
    estrutura.livros.forEach(function (livro) {
      livro.capitulos.forEach(function (cap) {
        cap.blocos.forEach(function (bloco) {
          sequencia.push({
            arquivo: bloco.arquivo,
            rotulo: bloco.rotulo_modulos + ' • ' + bloco.titulo
          });
        });
        if (cap.revisao) {
          sequencia.push({
            arquivo: cap.revisao.arquivo,
            rotulo: (cap.revisao.tem_jogo ? '★ Jogo, Kahoot & Revisão • Cap. ' : '★ Kahoot & Revisão • Cap. ') + cap.numero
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
    if (anterior) {
      elAnt = document.createElement('a');
      elAnt.href = base + anterior.arquivo;
      elAnt.className = 'btn-nav-seq';
      elAnt.title = 'Anterior: ' + anterior.rotulo;
      elAnt.setAttribute('aria-label', 'Anterior: ' + anterior.rotulo);
    } else {
      elAnt = document.createElement('span');
      elAnt.className = 'btn-nav-seq desabilitado';
      elAnt.setAttribute('aria-disabled', 'true');
      elAnt.title = 'Início da sequência';
    }
    elAnt.textContent = '<';

    var elProx;
    if (proximo) {
      elProx = document.createElement('a');
      elProx.href = base + proximo.arquivo;
      elProx.className = 'btn-nav-seq';
      elProx.title = 'Próximo: ' + proximo.rotulo;
      elProx.setAttribute('aria-label', 'Próximo: ' + proximo.rotulo);
    } else {
      elProx = document.createElement('span');
      elProx.className = 'btn-nav-seq desabilitado';
      elProx.setAttribute('aria-disabled', 'true');
      elProx.title = 'Fim da sequência';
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
    if (typeof fetch === 'function') {
      fetch(base + 'dados/estrutura-9ano.json')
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
     MODAIS (INFORMATIVO E ACESSO RESTRITO AO PROFESSOR NO KAHOOT!)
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

  function abrirModalSenha() {
    var campo = byId('campo-senha-kahoot');
    var erro = byId('erro-senha');
    var sucesso = byId('sucesso-senha');
    var fundo = byId('modal-senha-fundo');
    if (campo) campo.value = '';
    if (erro) erro.style.display = 'none';
    if (sucesso) sucesso.style.display = 'none';
    if (fundo) fundo.classList.add('aberto');
    if (campo) setTimeout(function () { campo.focus(); }, 60);
  }

  function fecharModalSenha() {
    var campo = byId('campo-senha-kahoot');
    var fundo = byId('modal-senha-fundo');
    if (campo) campo.value = '';
    if (fundo) fundo.classList.remove('aberto');
  }

  function validarSenhaKahoot(ev) {
    ev.preventDefault();
    var campo = byId('campo-senha-kahoot');
    var erro = byId('erro-senha');
    var sucesso = byId('sucesso-senha');
    var link = byId('link-contingencia-kahoot');
    if (!campo) return;

    var digitada = campo.value.trim();
    campo.value = '';

    var senhaEsperada = '';
    var urlDestino = '';
    try {
      senhaEsperada = atob(SENHA_PROF_B64);
      urlDestino = atob(URL_KAHOOT_B64);
    } catch (e) {
      senhaEsperada = 'cmat';
      urlDestino = 'https://kahoot.it/';
    }

    if (link) {
      var urlData = (link.getAttribute('data-url') || '').trim();
      var hrefCustom = (link.getAttribute('href') || '').trim();
      if (urlData.indexOf('http') === 0) {
        urlDestino = urlData;
      } else if (hrefCustom.indexOf('http') === 0) {
        urlDestino = hrefCustom;
      }
    }

    if (digitada === senhaEsperada) {
      if (erro) erro.style.display = 'none';
      if (link) link.setAttribute('href', urlDestino);
      if (sucesso) sucesso.style.display = 'block';
      try {
        window.open(urlDestino, '_blank', 'noopener,noreferrer');
      } catch (e) {}
    } else {
      if (sucesso) sucesso.style.display = 'none';
      if (erro) erro.style.display = 'block';
      campo.focus();
    }
  }

  /* =======================================================================
     EVENTOS DE TAREFA E REVISÃO (KAHOOT!, ESTUDO GUIADO, ROTEIROS)
     ======================================================================= */
  function iniciarEventosComuns() {
    var btnTar = byId('btn-registrar-tarefa');
    if (btnTar && btnTar.tagName !== 'A') {
      btnTar.addEventListener('click', function () {
        mostrarAviso('Na versão publicada, este botão abre a atividade exata no Google Sala de Aula.');
      });
    }

    var btnK = byId('btn-kahoot-sala');
    if (btnK) {
      btnK.addEventListener('click', abrirModalSenha);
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

    if (URL_CONFIG_ORDEM && typeof fetch === 'function') {
      if (btnSalvar) {
        btnSalvar.disabled = true;
        btnSalvar.textContent = 'Salvando...';
      }
      fetch(URL_CONFIG_ORDEM, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ senha: senha, livro_inicial: numero })
      })
        .then(function (r) { return r.json(); })
        .then(function (resp) {
          if (resp && resp.ok) {
            aplicarNovoLivroInicial(resp.livro_inicial || numero, true);
            fecharModalOrdem();
            mostrarAviso('Ordem salva permanentemente: iniciando pelo Livro ' + (resp.livro_inicial || numero) + '.');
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

  function iniciarControleOrdemLivros() {
    var trilha = byId('trilha-topo');
    if (trilha && trilha.parentNode && !byId('btn-ordem-livros')) {
      var btn = document.createElement('button');
      btn.id = 'btn-ordem-livros';
      btn.type = 'button';
      btn.className = 'btn-ordem-livros';
      btn.title = 'Reorganizar ordem dos livros (a partir do livro em andamento)';
      btn.setAttribute('aria-label', 'Reorganizar ordem dos livros');
      btn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>' +
          '<path d="M3 3v5h5"></path>' +
          '<path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>' +
          '<path d="M16 16h5v5"></path>' +
        '</svg>';
      btn.addEventListener('click', abrirModalOrdem);
      if (trilha.nextSibling) {
        trilha.parentNode.insertBefore(btn, trilha.nextSibling);
      } else {
        trilha.parentNode.appendChild(btn);
      }
    }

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
    fecharModalOrdem: fecharModalOrdem
  };

  function carregarPerfilGlobal() {
    if (!document.body || window.CMAT_PERFIL) return;
    var base = normalizarBase(document.body.getAttribute('data-base') || './');
    var sc = document.createElement('script');
    sc.src = base + 'assets/js/cmat-perfil.js';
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
    carregarScript(base + 'dados/easter-eggs-9ano.js', function () {
      if (!window.CMAT_EGGS) carregarScript(base + 'assets/js/cmat-easter-eggs.js');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    carregarEstruturaMenu();
    iniciarControleOrdemLivros();
    sincronizarOrdemRemota();
    iniciarAbas();
    iniciarPassos();
    iniciarEventosComuns();
    carregarPerfilGlobal();
    carregarEasterEggs();

    var btnAbrirInd = byId('btn-abrir-indice');
    var btnFecharInd = byId('btn-fechar-indice');
    var gavetaFundo = byId('gaveta-fundo');
    var btnProj = byId('btn-projetor');

    if (btnAbrirInd) btnAbrirInd.addEventListener('click', abrirGaveta);
    if (btnFecharInd) btnFecharInd.addEventListener('click', fecharGaveta);
    if (gavetaFundo) gavetaFundo.addEventListener('click', fecharGaveta);
    if (btnProj) btnProj.addEventListener('click', alternarModoProjetor);

    var mSenhaFundo = byId('modal-senha-fundo');
    var mSenhaCaixa = byId('modal-senha-caixa');
    var formSenha = byId('form-senha-kahoot');
    var btnCancSenha = byId('btn-cancelar-senha');
    if (mSenhaFundo) mSenhaFundo.addEventListener('click', fecharModalSenha);
    if (mSenhaCaixa) mSenhaCaixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (formSenha) formSenha.addEventListener('submit', validarSenhaKahoot);
    if (btnCancSenha) btnCancSenha.addEventListener('click', fecharModalSenha);

    var mInfoFundo = byId('modal-info-fundo');
    var mInfoCaixa = byId('modal-info-caixa');
    var btnFecharInfo = byId('btn-fechar-info');
    if (mInfoFundo) mInfoFundo.addEventListener('click', fecharModalInfo);
    if (mInfoCaixa) mInfoCaixa.addEventListener('click', function (e) { e.stopPropagation(); });
    if (btnFecharInfo) btnFecharInfo.addEventListener('click', fecharModalInfo);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        fecharGaveta();
        fecharModalSenha();
        fecharModalInfo();
        fecharModalOrdem();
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

    var cards = Array.prototype.slice.call(painel.querySelectorAll('.card'));
    if (!cards.length) return;

    var indiceAtual = 0;
    var pausadoManual = false;
    var barra = null;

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
          '<span class="slide-assinatura">CMAT • Prof. Pedro Ivo Brasil</span>' +
          '<button type="button" id="btn-slide-sair-modo" class="btn btn-outline btn-sm" title="Ver todos os cartões contínuos sem sair do Modo Projetor">Página contínua</button>' +
        '</div>';

      document.body.appendChild(barra);

      byId('btn-slide-ant').addEventListener('click', function () { irParaSlide(indiceAtual - 1); });
      byId('btn-slide-prox').addEventListener('click', function () { irParaSlide(indiceAtual + 1); });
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
        cards.forEach(function (c) { c.classList.remove('slide-ativo'); });
      }
    }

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
      if (!document.body.classList.contains('modo-slides-sintese')) return;
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        irParaSlide(indiceAtual + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        irParaSlide(indiceAtual - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        irParaSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        irParaSlide(cards.length - 1);
      }
    });
  }
})();
