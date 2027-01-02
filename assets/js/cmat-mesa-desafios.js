/* =========================================================================
   CMAT — Mesa de Desenho Geométrico (Painel de Construções & Desafios)
   Opção A de pontuação: 1 atividade por série (mesa-6ano .. mesa-9ano)
   - 5 desafios por série (3/5 = 1★ • 4/5 = 2★ • 5/5 = 3★ • teto 1.850 pts)
   - Apenas o modo "Desafio" (sem guia) pontua no Passaporte CMAT
   ========================================================================= */
(function (global) {
  'use strict';

  var PROG_KEY = 'cmat_mesa_desafios_v1';
  var panel, btnToggle;
  var filtroSerie = 'todas';
  var desafioAtivo = null;
  var modoAtivo = null; // 'guiado' | 'desafio'
  var passoIdx = 0;
  var mostrarGuia = true;
  var ultimoFeedback = null; // { ok, msg, pontosTxt }

  function carregarProgresso() {
    try {
      var raw = global.localStorage.getItem(PROG_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function salvarConclusao(id, modo) {
    var prog = carregarProgresso();
    var item = prog[id] || { guiado: false, desafio: false, vezes: 0 };
    if (modo === 'desafio') {
      item.desafio = true;
      item.concluido = true;
    } else {
      item.guiado = true;
    }
    item.vezes = (item.vezes || 0) + 1;
    item.ts = Date.now();
    prog[id] = item;
    try {
      global.localStorage.setItem(PROG_KEY, JSON.stringify(prog));
    } catch (_) {}
    return prog;
  }

  function getCatalogo() {
    return Array.isArray(global.CMAT_MESA_DESAFIOS_DATA) ? global.CMAT_MESA_DESAFIOS_DATA : [];
  }

  function resumoSerie(serie, prog) {
    var lista = getCatalogo().filter(function (c) { return c.serie === serie; });
    var total = lista.length;
    var feitosDesafio = 0;
    for (var i = 0; i < lista.length; i++) {
      if (prog[lista[i].id] && prog[lista[i].id].desafio) feitosDesafio++;
    }
    var estrelas = total > 0
      ? (feitosDesafio >= total ? 3 : (feitosDesafio >= Math.ceil(total * 0.75) ? 2 : (feitosDesafio >= Math.ceil(total * 0.5) ? 1 : 0)))
      : 0;
    var ptsPorDesafio = total > 0 ? Math.floor(1600 / total) : 228;
    var pontos = feitosDesafio * ptsPorDesafio + (total > 0 && feitosDesafio >= total ? (1850 - total * ptsPorDesafio) : 0);
    if (pontos > 1850) pontos = 1850;
    return { total: total, feitos: feitosDesafio, estrelas: estrelas, pontos: pontos };
  }

  /* Registra no Passaporte CMAT apenas quando concluído no modo Desafio (Opção A) */
  function registrarNoPassaporte(serie, prog) {
    if (!global.CMAT_PERFIL || typeof global.CMAT_PERFIL.registrarPontuacao !== 'function') {
      return null;
    }
    var r = resumoSerie(serie, prog);
    var atividadeId = 'mesa-' + serie;
    var res = global.CMAT_PERFIL.registrarPontuacao(atividadeId, {
      total: r.total || 5,
      acertos: r.feitos,
      pontos: r.pontos,
      silenciarOverlay: true
    });
    return { resumo: r, registro: res };
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function serieLabel(s) {
    return s === '6ano' ? '6º Ano' : s === '7ano' ? '7º Ano' : s === '8ano' ? '8º Ano' : '9º Ano';
  }

  function aplicarGuiaNaMesa() {
    var app = global.CMAT_MESA_APP;
    if (!app || !app.setGuideObjects) return;
    if (desafioAtivo && modoAtivo === 'guiado' && mostrarGuia) {
      app.setGuideObjects(desafioAtivo.guideObjects || []);
    } else {
      app.setGuideObjects([]);
    }
  }

  function abrirDesafio(id, modo) {
    var app = global.CMAT_MESA_APP;
    var lista = getCatalogo();
    var found = null;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) { found = lista[i]; break; }
    }
    if (!found || !app) return;

    desafioAtivo = found;
    modoAtivo = modo === 'guiado' ? 'guiado' : 'desafio';
    passoIdx = 0;
    mostrarGuia = modoAtivo === 'guiado';
    ultimoFeedback = null;

    app.loadScene({
      paper: found.paper || 'quadriculado',
      snapGrid: found.paper !== 'branco',
      hideAux: false,
      fadeAux: false,
      objects: JSON.parse(JSON.stringify(found.scene || [])),
      instruments: {
        active: null,
        ruler: { visible: false },
        compass: { visible: false },
        protractor: { visible: false }
      }
    });
    if (app.centerView) app.centerView();

    if (modoAtivo === 'guiado' && found.instrumentosSugeridos && found.instrumentosSugeridos[0]) {
      app.showInstrument(found.instrumentosSugeridos[0], true);
    }

    aplicarGuiaNaMesa();
    render();
  }

  function fecharDesafioAtivo() {
    desafioAtivo = null;
    modoAtivo = null;
    ultimoFeedback = null;
    aplicarGuiaNaMesa();
    render();
  }

  function verificarAtual() {
    if (!desafioAtivo || !global.CMAT_MESA_APP || !global.CMAT_MESA_GEOM) return;
    var objs = global.CMAT_MESA_APP.getObjects();
    var res = desafioAtivo.verificar(objs, global.CMAT_MESA_GEOM);
    var progAntes = carregarProgresso();
    var jaContava = !!(progAntes[desafioAtivo.id] && progAntes[desafioAtivo.id].desafio);

    if (res && res.ok) {
      var progDepois = salvarConclusao(desafioAtivo.id, modoAtivo);
      if (modoAtivo === 'desafio') {
        var pass = registrarNoPassaporte(desafioAtivo.serie, progDepois);
        if (pass && pass.resumo) {
          var est = pass.resumo.estrelas;
          var extra = jaContava
            ? 'Desafio já contabilizado (' + pass.resumo.feitos + '/' + pass.resumo.total + ' • ' + est + ' ★).'
            : 'Progresso no Passaporte: ' + pass.resumo.feitos + '/' + pass.resumo.total +
              ' • ' + pass.resumo.pontos + ' pts' + (est > 0 ? ' • ' + est + ' ★!' : ' (faltam ' + Math.max(0, 3 - pass.resumo.feitos) + ' para 1 ★).');
          ultimoFeedback = { ok: true, msg: res.msg, pontosTxt: extra };
        } else {
          ultimoFeedback = { ok: true, msg: res.msg };
        }
      } else {
        ultimoFeedback = { ok: true, msg: res.msg, pontosTxt: 'Modo Passo a passo concluído! Para valer estrelas no Passaporte, faça no Modo desafio.' };
      }

      try {
        document.dispatchEvent(new CustomEvent('cmat-mesa:desafio-concluido', {
          detail: { id: desafioAtivo.id, serie: desafioAtivo.serie, modo: modoAtivo, resultado: res }
        }));
      } catch (_) {}
    } else {
      ultimoFeedback = res;
    }
    render();
  }

  function render() {
    if (!panel) return;
    var body = panel.querySelector('#mesa-dp-corpo');
    if (!body) return;

    var prog = carregarProgresso();

    if (desafioAtivo) {
      var d = desafioAtivo;
      var status = prog[d.id] || {};
      var html = '';
      html += '<button type="button" class="mesa-dp-voltar" data-dp-acao="voltar">← Todas as construções</button>';
      html += '<div class="mesa-dp-head-ativo">';
      html += '<span class="mesa-dp-serie">' + serieLabel(d.serie) + '</span>';
      html += '<span class="mesa-dp-modo-tag ' + modoAtivo + '">' + (modoAtivo === 'guiado' ? 'Passo a passo' : 'Desafio') + '</span>';
      if (status.desafio) html += '<span class="mesa-dp-ok-tag">✓ Valendo</span>';
      html += '</div>';
      html += '<h4 class="mesa-dp-tit-ativo">' + esc(d.titulo) + '</h4>';
      html += '<p class="mesa-dp-tema">' + esc(d.tema) + '</p>';
      html += '<p class="mesa-dp-enunciado">' + esc(d.enunciado) + '</p>';

      if (modoAtivo === 'guiado') {
        var totalP = d.passos.length;
        html += '<div class="mesa-dp-passo-box">';
        html += '<div class="mesa-dp-passo-num">Passo ' + (passoIdx + 1) + ' de ' + totalP + '</div>';
        html += '<p class="mesa-dp-passo-txt">' + esc(d.passos[passoIdx]) + '</p>';
        html += '<div class="mesa-dp-passo-nav">';
        html += '<button type="button" class="mesa-dp-mini" data-dp-acao="prev"' + (passoIdx <= 0 ? ' disabled' : '') + '>← Anterior</button>';
        html += '<button type="button" class="mesa-dp-mini" data-dp-acao="next"' + (passoIdx >= totalP - 1 ? ' disabled' : '') + '>Próximo →</button>';
        html += '</div>';
        html += '</div>';

        html += '<label class="mesa-dp-guia-toggle">';
        html += '<input type="checkbox" id="mesa-dp-check-guia"' + (mostrarGuia ? ' checked' : '') + ' />';
        html += '<span>Mostrar guia pontilhado na folha</span>';
        html += '</label>';
      }

      html += '<div class="mesa-dp-acoes-ativo">';
      html += '<button type="button" class="mesa-dp-btn-prim" data-dp-acao="verificar">Verificar construção</button>';
      html += '<div class="mesa-dp-acoes-sec">';
      html += '<button type="button" class="mesa-dp-mini" data-dp-acao="reiniciar">Reiniciar</button>';
      if (modoAtivo === 'desafio') {
        html += '<button type="button" class="mesa-dp-mini" data-dp-acao="ver-guiado">Ver passo a passo</button>';
      } else {
        html += '<button type="button" class="mesa-dp-mini prim" data-dp-acao="ir-desafio">Fazer desafio</button>';
      }
      html += '</div>';
      html += '</div>';

      if (ultimoFeedback) {
        html += '<div class="mesa-dp-feedback ' + (ultimoFeedback.ok ? 'ok' : 'ajuste') + '">';
        html += '<strong>' + (ultimoFeedback.ok ? 'Muito bem!' : 'Quase lá') + '</strong>';
        html += '<p>' + esc(ultimoFeedback.msg) + '</p>';
        if (ultimoFeedback.pontosTxt) {
          html += '<p style="margin-top:0.35rem;font-weight:700;">' + esc(ultimoFeedback.pontosTxt) + '</p>';
        }
        html += '</div>';
      }

      body.innerHTML = html;
      return;
    }

    var series = [
      { id: 'todas', label: 'Todas' },
      { id: '6ano', label: '6º' },
      { id: '7ano', label: '7º' },
      { id: '8ano', label: '8º' },
      { id: '9ano', label: '9º' }
    ];
    var out = '<div class="mesa-dp-filtros">';
    for (var s = 0; s < series.length; s++) {
      out += '<button type="button" class="mesa-dp-filtro' + (filtroSerie === series[s].id ? ' ativo' : '') + '" data-dp-filtro="' + series[s].id + '">' + series[s].label + '</button>';
    }
    out += '</div>';

    // Resumo de pontuação da série selecionada (Opção A)
    if (filtroSerie !== 'todas') {
      var rs = resumoSerie(filtroSerie, prog);
      var m1 = Math.ceil(rs.total * 0.5);
      var m2 = Math.ceil(rs.total * 0.75);
      out += '<div class="mesa-dp-resumo">' +
        '<strong>' + serieLabel(filtroSerie) + ':</strong> ' + rs.feitos + '/' + rs.total + ' desafios • ' +
        '<strong>' + rs.estrelas + '/3 ★</strong> • ' + rs.pontos + ' pts' +
        '<div style="font-size:0.69rem;margin-top:0.15rem;color:#64748b;">Só o modo Desafio pontua (' + m1 + '/' + rs.total + ' = 1★ • ' + m2 + '/' + rs.total + ' = 2★ • ' + rs.total + '/' + rs.total + ' = 3★)</div>' +
      '</div>';
    } else {
      var todos = getCatalogo();
      var feitosTot = 0;
      for (var c = 0; c < todos.length; c++) {
        if (prog[todos[c].id] && prog[todos[c].id].desafio) feitosTot++;
      }
      out += '<div class="mesa-dp-resumo">Desafios concluídos: <strong>' + feitosTot + '/' + todos.length + '</strong> • Até <strong>3 ★</strong> por série</div>';
    }

    var lista = getCatalogo().filter(function (item) {
      return filtroSerie === 'todas' || item.serie === filtroSerie;
    });

    out += '<div class="mesa-dp-lista">';
    for (var i = 0; i < lista.length; i++) {
      var it = lista[i];
      var st = prog[it.id] || {};
      var okDes = !!st.desafio;
      var okGui = !!st.guiado;
      out += '<article class="mesa-dp-card' + (okDes ? ' feito' : '') + '">';
      out += '<div class="mesa-dp-card-topo">';
      out += '<span class="mesa-dp-serie">' + serieLabel(it.serie) + '</span>';
      if (okDes) out += '<span class="mesa-dp-ok-tag">✓ Desafio</span>';
      else if (okGui) out += '<span class="mesa-dp-modo-tag guiado" style="margin-left:auto;">Guiado ok</span>';
      out += '</div>';
      out += '<h5>' + esc(it.titulo) + '</h5>';
      out += '<p>' + esc(it.tema) + '</p>';
      out += '<div class="mesa-dp-card-btns">';
      out += '<button type="button" class="mesa-dp-mini" data-dp-open="' + it.id + '" data-dp-mode="guiado">Passo a passo</button>';
      out += '<button type="button" class="mesa-dp-mini prim" data-dp-open="' + it.id + '" data-dp-mode="desafio">Desafio</button>';
      out += '</div>';
      out += '</article>';
    }
    out += '</div>';

    body.innerHTML = out;
  }

  function togglePainel(forcar) {
    if (!panel) return;
    var abrir = typeof forcar === 'boolean' ? forcar : !panel.classList.contains('aberto');
    panel.classList.toggle('aberto', abrir);
    if (btnToggle) btnToggle.classList.toggle('ativo', abrir);
    if (abrir) render();
  }

  function init() {
    panel = document.getElementById('mesa-desafios-painel');
    btnToggle = document.getElementById('mesa-btn-desafios');
    if (!panel || !btnToggle) return;

    var serieUrl = global.__CMAT_SERIE_MESA;
    if (serieUrl === '7ano' || serieUrl === '8ano' || serieUrl === '9ano') {
      filtroSerie = serieUrl;
    }

    btnToggle.addEventListener('click', function () {
      togglePainel();
    });

    panel.querySelector('#mesa-dp-fechar').addEventListener('click', function () {
      togglePainel(false);
    });

    panel.addEventListener('click', function (e) {
      var btnF = e.target.closest('[data-dp-filtro]');
      if (btnF) {
        filtroSerie = btnF.getAttribute('data-dp-filtro');
        render();
        return;
      }
      var btnOpen = e.target.closest('[data-dp-open]');
      if (btnOpen) {
        abrirDesafio(btnOpen.getAttribute('data-dp-open'), btnOpen.getAttribute('data-dp-mode'));
        return;
      }
      var btnA = e.target.closest('[data-dp-acao]');
      if (!btnA) return;
      var acao = btnA.getAttribute('data-dp-acao');
      if (acao === 'voltar') fecharDesafioAtivo();
      else if (acao === 'prev' && passoIdx > 0) { passoIdx--; render(); }
      else if (acao === 'next' && desafioAtivo && passoIdx < desafioAtivo.passos.length - 1) { passoIdx++; render(); }
      else if (acao === 'verificar') verificarAtual();
      else if (acao === 'reiniciar' && desafioAtivo) abrirDesafio(desafioAtivo.id, modoAtivo);
      else if (acao === 'ver-guiado' && desafioAtivo) {
        modoAtivo = 'guiado';
        mostrarGuia = true;
        passoIdx = 0;
        aplicarGuiaNaMesa();
        render();
      } else if (acao === 'ir-desafio' && desafioAtivo) {
        abrirDesafio(desafioAtivo.id, 'desafio');
      }
    });

    panel.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'mesa-dp-check-guia') {
        mostrarGuia = !!e.target.checked;
        aplicarGuiaNaMesa();
      }
    });
  }

  global.CMAT_MESA_DESAFIOS = {
    open: function () { togglePainel(true); },
    close: function () { togglePainel(false); },
    openChallenge: abrirDesafio,
    verify: verificarAtual,
    isChallengeActive: function () { return !!(desafioAtivo && modoAtivo === 'desafio'); },
    resumoSerie: function (serie) { return resumoSerie(serie, carregarProgresso()); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
