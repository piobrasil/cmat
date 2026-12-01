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
  var SENHA_PROF_B64 = 'Q01BVDIwMjc=';             // CMAT2027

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

    estrutura.livros.forEach(function (livro) {
      var contemAtual = false;
      livro.capitulos.forEach(function (cap) {
        if (cap.revisao && cap.revisao.arquivo === paginaAtual) contemAtual = true;
        cap.blocos.forEach(function (b) {
          if (b.arquivo === paginaAtual) contemAtual = true;
        });
      });

      var abertoAttr = (contemAtual || (paginaAtual === 'index.html' && livro.numero === 1)) ? ' open' : '';

      html +=
        '<details class="gaveta-grupo"' + abertoAttr + '>' +
          '<summary>' +
            '<span>Livro ' + livro.numero + ' • Grupo ' + livro.grupo_numero + '</span>' +
          '</summary>' +
          '<div class="gaveta-grupo-corpo">';

      livro.capitulos.forEach(function (cap) {
        html += '<div class="gaveta-cap-titulo">Cap. ' + cap.numero + ' — ' + cap.titulo + '</div>';

        cap.blocos.forEach(function (bloco) {
          var isAtivo = (bloco.arquivo === paginaAtual);
          var statusTag = (bloco.status === 'pronto')
            ? '<span class="nav-item-status pronto">Pronto</span>'
            : '<span class="nav-item-status esqueleto">Em preparo</span>';
          var sub = bloco.conteudo_digital
            ? 'Inclui ' + bloco.conteudo_digital
            : (bloco.subtitulo_curto || ('Livro ' + livro.numero + ' • Grupo ' + livro.grupo_numero));

          html +=
            '<a class="nav-item' + (isAtivo ? ' ativo' : '') + '" href="' + base + bloco.arquivo + '">' +
              '<span class="nav-item-top">' + bloco.rotulo_modulos + ' • ' + bloco.titulo + statusTag + '</span>' +
              '<span class="nav-item-sub">' + sub + '</span>' +
            '</a>';
        });

        if (cap.revisao) {
          var isRevAtivo = (cap.revisao.arquivo === paginaAtual);
          var revTag = (cap.revisao.status === 'pronto')
            ? '<span class="nav-item-status pronto">Pronto</span>'
            : '<span class="nav-item-status esqueleto">Em preparo</span>';

          html +=
            '<a class="nav-item' + (isRevAtivo ? ' ativo' : '') + '" href="' + base + cap.revisao.arquivo + '">' +
              '<span class="nav-item-top">★ Revisão &amp; Desafios • Cap. ' + cap.numero + revTag + '</span>' +
              '<span class="nav-item-sub">Arena Kahoot! (45 q.), Estudo Guiado e Jornada</span>' +
            '</a>';
        }
      });

      html += '</div></details>';
    });

    container.innerHTML = html;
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
            rotulo: '★ Revisão & Desafios • Cap. ' + cap.numero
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
  function alternarModoProjetor() {
    var ativo = document.body.classList.toggle('modo-projetor');
    var btn = byId('btn-projetor');
    var lbl = byId('lbl-projetor');
    if (ativo) {
      if (btn) btn.classList.add('ativo');
      if (lbl) lbl.textContent = 'Sair Projetor';
      try {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {});
        }
      } catch (e) {}
      mostrarAviso('Modo Projetor ativado (tipografia ampliada para projeção).');
    } else {
      if (btn) btn.classList.remove('ativo');
      if (lbl) lbl.textContent = 'Modo Projetor';
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent('cmat:projetor', { detail: { ativo: ativo } }));
  }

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
    var link = byId('link-contingencia-kahoot');
    var fundo = byId('modal-senha-fundo');
    if (campo) campo.value = '';
    if (erro) erro.style.display = 'none';
    if (sucesso) sucesso.style.display = 'none';
    if (link) link.setAttribute('href', '#');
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
      senhaEsperada = 'CMAT2027';
      urlDestino = 'https://kahoot.it/';
    }

    if (link) {
      var hrefCustom = (link.getAttribute('href') || '').trim();
      if (hrefCustom.indexOf('http') === 0) {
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
    fecharModalSenha: fecharModalSenha
  };

  document.addEventListener('DOMContentLoaded', function () {
    carregarEstruturaMenu();
    iniciarAbas();
    iniciarPassos();
    iniciarEventosComuns();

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
      }
    });
  });
})();
