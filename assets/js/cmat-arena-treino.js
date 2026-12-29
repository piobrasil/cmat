/* =========================================================================
   CMAT — Arena CMAT por Capítulo (K1 Sala blindado + K2/K3 Treino & Sala)
   • K1 (Sala): busca privada no Apps Script (arena_buscar_k1) + pré-carregamento
                docente em sessionStorage/localStorage para resiliência offline.
   • K2 / K3: Treino Individual aberto + Sala ao Vivo (senha docente via CMAT_ARENA).
   • Tela Final do Treino:
       - Desempenho geral + tempo médio + comparação com recorde + 1–3 ★ (sem velocidade)
       - Desempenho por módulo (ou ramo do Mapa Mental quando há 1 módulo)
       - Plano de Reforço dinâmico puxando teoria/exemplos/pegadinhas de CMAT_MAPA_DADOS
         e links diretos para mod-*.html (Simulador & Desafio) e mapa-*.html
       - Revisão só das erradas com resolução (res) + "Refazer só as que errei"
       - Gravação automática dos erros no Caderno de Erros persistente
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SHAPES = ['▲', '◆', '●', '■'];
  var LETRAS = ['A', 'B', 'C', 'D'];
  var CORES_ALT = ['#e21b3c', '#1368ce', '#d89e00', '#26890c'];
  var MAX_CADERNO_ERROS = 40;
  var CHAVE_ARENA_HIST = 'cmat_arena_historico_v1';

  function basePath() {
    var b = (document.body && document.body.getAttribute('data-base')) || '../../';
    return b.endsWith('/') ? b : (b + '/');
  }

  function serieAtual() {
    return (document.body && document.body.getAttribute('data-serie')) || '9ano';
  }

  function endpointRanking() {
    return String(window.CMAT_RANKING_ENDPOINT || '').trim();
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function lerJson(chave, fallback) {
    try {
      var raw = window.localStorage.getItem(chave);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }

  function salvarJson(chave, valor) {
    try {
      window.localStorage.setItem(chave, JSON.stringify(valor));
      return true;
    } catch (e) { return false; }
  }

  function chaveCacheK1(chaveCap) {
    return 'cmat_k1_cache_' + chaveCap;
  }

  function lerCacheK1(chaveCap) {
    try {
      var raw = window.sessionStorage.getItem(chaveCacheK1(chaveCap)) || window.localStorage.getItem(chaveCacheK1(chaveCap));
      if (!raw) return null;
      var obj = JSON.parse(raw);
      return (obj && Array.isArray(obj.questoes) && obj.questoes.length) ? obj : null;
    } catch (e) { return null; }
  }

  function salvarCacheK1(chaveCap, obj, persistente) {
    try {
      var str = JSON.stringify(obj);
      window.sessionStorage.setItem(chaveCacheK1(chaveCap), str);
      if (persistente) window.localStorage.setItem(chaveCacheK1(chaveCap), str);
    } catch (e) {}
  }

  function limparCacheK1(chaveCap) {
    try {
      window.sessionStorage.removeItem(chaveCacheK1(chaveCap));
      window.localStorage.removeItem(chaveCacheK1(chaveCap));
    } catch (e) {}
  }

  /* ==================== CADERNO DE ERROS COMPATÍVEL ==================== */
  function registrarNoCadernoErros(ativId, tituloAtiv, q) {
    if (!q || !q.q || !Array.isArray(q.alts) || q.alts.length < 2) return;
    var chave = String(q.q).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 180);
    if (!chave) return;
    var storeKey = 'cmat_caderno_erros_' + serieAtual() + '_v1';
    var lista = lerJson(storeKey, []);
    if (!Array.isArray(lista)) lista = [];
    var idx = -1;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].chave === chave) { idx = i; break; }
    }
    var item = {
      chave: chave,
      atividadeId: ativId,
      titulo: tituloAtiv,
      nivel: q.nivel === 'dificil' ? 3 : (q.nivel === 'media' ? 2 : 1),
      enunciado: q.q,
      opcoes: q.alts.slice(),
      correta: q.correta,
      explicacao: q.res || '',
      erros: idx >= 0 ? ((lista[idx].erros || 1) + 1) : 1,
      ts: Date.now()
    };
    if (idx >= 0) lista.splice(idx, 1);
    lista.unshift(item);
    salvarJson(storeKey, lista.slice(0, MAX_CADERNO_ERROS));
    try {
      document.dispatchEvent(new CustomEvent('cmat:caderno-erros', { detail: { total: Math.min(lista.length, MAX_CADERNO_ERROS) } }));
    } catch (e) {}
  }

  /* ==================== ESTRELAS E HISTÓRICO (REGRA A + B) ==================== */
  function calcularEstrelasSemVelocidade(acertos, total) {
    if (!total || total <= 0) return 0;
    var pct = (acertos / total) * 100;
    if (pct >= 80) return 3;
    if (pct >= 60) return 2;
    return 1;
  }

  function obterRegistroTreino(chaveCap, faseCod) {
    var hist = lerJson(CHAVE_ARENA_HIST, {});
    var tr = (hist && hist.treinos) || {};
    return tr[chaveCap + ':' + faseCod] || null;
  }

  function salvarResultadoTreino(chaveCap, faseCod, acertos, total, tempoMedioSeg, ehRefazerErros) {
    var pct = total > 0 ? Math.round((acertos / total) * 100) : 0;
    var est = ehRefazerErros ? 0 : calcularEstrelasSemVelocidade(acertos, total);
    var hist = lerJson(CHAVE_ARENA_HIST, { partidas: 0, podios: 0, acertos: 0, questoes: 0, melhorPts: 0, registros: {}, treinos: {}, selos: {} });
    if (!hist.treinos || typeof hist.treinos !== 'object') hist.treinos = {};
    if (!hist.selos || typeof hist.selos !== 'object') hist.selos = {};
    var regKey = chaveCap + ':' + faseCod;
    var prev = hist.treinos[regKey] || null;

    if (!ehRefazerErros) {
      var novo = {
        tentativas: ((prev && prev.tentativas) || 0) + 1,
        melhorPct: Math.max((prev && prev.melhorPct) || 0, pct),
        ultimoPct: pct,
        melhorAcertos: Math.max((prev && prev.melhorAcertos) || 0, acertos),
        total: total,
        estrelas: Math.max((prev && prev.estrelas) || 0, est),
        tempoMedio: tempoMedioSeg,
        ts: Date.now()
      };
      hist.treinos[regKey] = novo;
      if (pct >= 80) hist.selos.mestre_cap = (hist.selos.mestre_cap || 0) + 1;
      salvarJson(CHAVE_ARENA_HIST, hist);

      // Regra B: concede 1–3 ★ fixas (sem velocidade, melhorPts=0) no Passaporte
      if (window.CMAT_PERFIL && typeof window.CMAT_PERFIL.carregarPerfil === 'function' && typeof window.CMAT_PERFIL.salvarPerfil === 'function') {
        try {
          var p = window.CMAT_PERFIL.carregarPerfil();
          var pid = 'arena-' + faseCod.toLowerCase() + '-' + chaveCap;
          var atualP = (p.progresso && p.progresso[pid]) || { estrelas: 0, melhorPts: 0, melhorAcertos: 0, total: total };
          var agoraSeg = Math.floor(Date.now() / 1000);
          p.progresso = p.progresso || {};
          p.progresso[pid] = {
            estrelas: Math.max(Number(atualP.estrelas || 0), est),
            melhorPts: 0,
            melhorAcertos: Math.max(Number(atualP.melhorAcertos || 0), acertos),
            total: total,
            tent: Math.max(0, Number(atualP.tent || 0)) + 1,
            prim: atualP.prim !== undefined ? atualP.prim : acertos,
            ult: acertos,
            tsPrim: Number(atualP.tsPrim || 0) > 0 ? Number(atualP.tsPrim) : agoraSeg,
            tsUlt: agoraSeg
          };
          window.CMAT_PERFIL.salvarPerfil(p);
        } catch (e) {}
      }
      return { prev: prev, novo: novo, estrelas: est, pct: pct };
    }
    return { prev: prev, novo: prev, estrelas: 0, pct: pct };
  }

  /* ==================== RESOLUÇÃO DE MÓDULOS & MAPA MENTAL ==================== */
  function obterInfoModulos(capObj) {
    var mapa = {};
    var est = window.CMAT_ESTRUTURA;
    if (est && Array.isArray(est.livros)) {
      var livroObj = null;
      for (var i = 0; i < est.livros.length; i++) {
        if (est.livros[i].numero === capObj.livro) { livroObj = est.livros[i]; break; }
      }
      if (livroObj && Array.isArray(livroObj.capitulos)) {
        for (var j = 0; j < livroObj.capitulos.length; j++) {
          var c = livroObj.capitulos[j];
          var ehGeo = String(c.componente || '').toLowerCase().indexOf('geo') >= 0;
          if (c.numero === capObj.cap && ((capObj.componente === 'Geometria') === ehGeo)) {
            (c.blocos || []).forEach(function (b) {
              mapa[b.id] = {
                id: b.id,
                titulo: b.titulo || b.id,
                rotulo: b.rotulo_modulos || b.trilha_modulos || b.id,
                subtitulo: b.subtitulo_curto || '',
                arquivo: b.arquivo || ''
              };
            });
            break;
          }
        }
      }
    }
    return mapa;
  }

  function obterMapaRamos(chaveCap) {
    var d = window.CMAT_MAPA_DADOS;
    var porId = {};
    var lista = [];
    if (d && d.id === chaveCap && Array.isArray(d.ramos)) {
      d.ramos.forEach(function (r) {
        porId[r.id] = r;
        lista.push(r);
      });
    }
    return { dados: (d && d.id === chaveCap) ? d : null, porId: porId, lista: lista };
  }

  function buscarRamoParaModulo(mapaInfo, modId, modTitulo) {
    if (!mapaInfo || !mapaInfo.lista.length) return null;
    for (var i = 0; i < mapaInfo.lista.length; i++) {
      var r = mapaInfo.lista[i];
      var linkArq = (r.moduloLink && r.moduloLink.arquivo) || '';
      if (modId && linkArq && linkArq.indexOf(modId + '.html') >= 0) return r;
    }
    var low = String(modTitulo || '').toLowerCase();
    for (var j = 0; j < mapaInfo.lista.length; j++) {
      var r2 = mapaInfo.lista[j];
      if (low && String(r2.tituloTexto || r2.tituloHtml || '').toLowerCase().indexOf(low.slice(0, 8)) >= 0) return r2;
    }
    return null;
  }

  function converterParaBancoSala(capObj, tituloFase, questoes, refExtra) {
    var n = questoes.length;
    var opcoesQtd = n >= 20 ? [10, n] : (n > 12 ? [10, n] : [n]);
    return {
      titulo: capObj.titulo + ' — ' + tituloFase,
      referencia: refExtra || ('Livro ' + capObj.livro + ' • Cap. ' + capObj.cap + ' • ' + tituloFase),
      subtituloConfig: 'Escolha Celular (PIN + QR Code offline com Passaporte) ou Mão levantada (100% offline no projetor).',
      opcoesQtd: opcoesQtd,
      abertura: questoes,
      fechamento: questoes
    };
  }

  /* ==================== OVERLAY DO MODO TREINO ==================== */
  var ov = null;
  var tr = {
    capObj: null,
    faseCod: '',
    faseRotulo: '',
    questoes: [],
    idx: 0,
    respostas: [], // { q, escolhida, correta, ok, tempoMs }
    comTempo: true,
    embaralhar: true,
    ehRefazer: false,
    timerId: null,
    restante: 0,
    tempoTotal: 45,
    qInicioMs: 0,
    respondida: false,
    chaveCap: ''
  };

  function garantirOverlayTreino() {
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'cmat-treino-overlay';
    ov.className = 'cmat-treino-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML =
      '<div class="cmat-tr-top">' +
        '<div class="cmat-tr-brand" id="tr-brand">🎯 Arena CMAT — Treino</div>' +
        '<div class="cmat-tr-top-right">' +
          '<span id="tr-prog-chip" class="cmat-tr-chip"></span>' +
          '<button type="button" class="cmat-arena-btn-ghost" id="tr-fechar-x">✕ Sair</button>' +
        '</div>' +
      '</div>' +
      '<div class="cmat-tr-body" id="tr-stage"></div>';
    document.body.appendChild(ov);
    ov.querySelector('#tr-fechar-x').addEventListener('click', fecharTreino);
    return ov;
  }

  function limparTimerTreino() {
    if (tr.timerId) { clearInterval(tr.timerId); tr.timerId = null; }
  }

  function fecharTreino() {
    limparTimerTreino();
    if (ov) ov.classList.remove('aberto');
    document.body.style.overflow = '';
    montarTodosSlots();
  }

  function abrirTreinoConfig(chaveCap, faseCod) {
    var capObj = (window.CMAT_ARENA_K || {})[chaveCap];
    var fase = capObj && capObj.fases && capObj.fases[faseCod];
    if (!capObj || !fase || !Array.isArray(fase.questoes) || !fase.questoes.length) {
      alert('Banco de questões desta fase ainda não está carregado.');
      return;
    }
    tr.chaveCap = chaveCap;
    tr.capObj = capObj;
    tr.faseCod = faseCod;
    tr.faseRotulo = faseCod + ' • ' + fase.rotulo;
    tr.ehRefazer = false;
    garantirOverlayTreino();
    ov.classList.add('aberto');
    document.body.style.overflow = 'hidden';

    var reg = obterRegistroTreino(chaveCap, faseCod);
    ov.querySelector('#tr-brand').textContent = '🎯 Arena CMAT • ' + capObj.titulo;
    ov.querySelector('#tr-prog-chip').textContent = fase.questoes.length + ' questões';

    var stage = ov.querySelector('#tr-stage');
    stage.innerHTML =
      '<div class="cmat-tr-card">' +
        '<span class="fase-tag ciano">' + esc(tr.faseRotulo) + '</span>' +
        '<h2 class="cmat-tr-h2">' + esc(capObj.titulo) + '</h2>' +
        '<p class="cmat-tr-sub">Ao final você recebe um diagnóstico completo por conteúdo, revisão das questões erradas, registro no <strong>Caderno de Erros</strong> e um <strong>Plano de Reforço</strong> com teoria, exemplos e atalhos para os simuladores e desafios!</p>' +
        (reg ? '<div class="cmat-tr-prev">Seu melhor nesta fase: <strong>' + reg.melhorPct + '%</strong> (' + reg.melhorAcertos + '/' + reg.total + ') • <strong>' + (reg.estrelas || 1) + ' ★</strong> • ' + reg.tentativas + (reg.tentativas === 1 ? ' tentativa' : ' tentativas') + '</div>' : '') +
        '<div class="cmat-tr-opts">' +
          '<label class="cmat-tr-opt"><input type="checkbox" id="tr-opt-tempo" /> <span><strong>Usar cronômetro por questão (30–90 s)</strong><small>Ótimo para treinar ritmo de prova. Desmarcado = modo estudo sem pressa.</small></span></label>' +
          '<label class="cmat-tr-opt"><input type="checkbox" id="tr-opt-shuf" checked /> <span><strong>Embaralhar ordem das questões</strong><small>Evita decorar a sequência em novas tentativas.</small></span></label>' +
        '</div>' +
        '<div class="cmat-tr-stars-info">Pontuação fixa sem fator velocidade: <strong>1 ★</strong> concluir • <strong>2 ★</strong> ≥ 60% • <strong>3 ★</strong> ≥ 80% (teto de 3 ★ por fase).</div>' +
        '<div class="cmat-tr-actions">' +
          '<button type="button" class="cmat-arena-btn-ghost" id="tr-cfg-cancel">Cancelar</button>' +
          '<button type="button" class="cmat-arena-btn-blue" id="tr-cfg-start">Começar Treino (' + fase.questoes.length + 'q) ▶</button>' +
        '</div>' +
      '</div>';

    stage.querySelector('#tr-cfg-cancel').addEventListener('click', fecharTreino);
    stage.querySelector('#tr-cfg-start').addEventListener('click', function () {
      tr.comTempo = !!stage.querySelector('#tr-opt-tempo').checked;
      tr.embaralhar = !!stage.querySelector('#tr-opt-shuf').checked;
      var lista = fase.questoes.slice();
      if (tr.embaralhar) lista = shuffle(lista);
      iniciarRodadaTreino(lista, false);
    });
  }

  function iniciarRodadaTreino(listaQuestoes, ehRefazer) {
    tr.questoes = listaQuestoes;
    tr.idx = 0;
    tr.respostas = [];
    tr.ehRefazer = !!ehRefazer;
    renderQuestaoTreino();
  }

  function renderQuestaoTreino() {
    limparTimerTreino();
    var q = tr.questoes[tr.idx];
    if (!q) { renderFinalTreino(); return; }
    tr.respondida = false;
    tr.qInicioMs = Date.now();
    tr.tempoTotal = Math.max(20, Math.min(180, Number(q.tempo) || 45));
    tr.restante = tr.tempoTotal;

    var total = tr.questoes.length;
    var pctProg = Math.round(((tr.idx) / total) * 100);
    ov.querySelector('#tr-prog-chip').textContent = (tr.ehRefazer ? 'Refazer erros • ' : '') + 'Q' + (tr.idx + 1) + ' / ' + total;

    var stage = ov.querySelector('#tr-stage');
    stage.innerHTML =
      '<div class="cmat-tr-card cmat-tr-qcard">' +
        '<div class="cmat-tr-progress"><span style="width:' + pctProg + '%;"></span></div>' +
        '<div class="cmat-tr-qmeta">' +
          '<span class="cmat-tr-qnum">Questão ' + (tr.idx + 1) + ' de ' + total + '</span>' +
          (tr.comTempo ? '<span class="cmat-tr-timer" id="tr-timer">⏱ ' + tr.restante + ' s</span>' : '<span class="cmat-tr-timer calm">Modo estudo</span>') +
        '</div>' +
        '<h2 class="cmat-tr-pergunta">' + esc(q.q) + '</h2>' +
        (q.svg ? '<div class="cmat-tr-svg">' + q.svg + '</div>' : '') +
        '<div class="cmat-tr-alts" id="tr-alts">' +
          q.alts.map(function (alt, i) {
            return '<button type="button" class="cmat-tr-alt" data-i="' + i + '" style="--alt-cor:' + CORES_ALT[i] + ';">' +
              '<span class="cmat-tr-shape">' + SHAPES[i] + '</span>' +
              '<span class="cmat-tr-txt">' + esc(alt) + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div id="tr-feedback" class="cmat-tr-feedback" style="display:none;"></div>' +
      '</div>';

    stage.querySelectorAll('.cmat-tr-alt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (tr.respondida) return;
        responderQuestaoTreino(parseInt(btn.getAttribute('data-i'), 10));
      });
    });

    if (tr.comTempo) {
      tr.timerId = setInterval(function () {
        tr.restante--;
        var el = stage.querySelector('#tr-timer');
        if (el) {
          el.textContent = '⏱ ' + Math.max(0, tr.restante) + ' s';
          el.classList.toggle('urgente', tr.restante <= 10);
        }
        if (tr.restante <= 0) {
          limparTimerTreino();
          if (!tr.respondida) responderQuestaoTreino(-1);
        }
      }, 1000);
    }
  }

  function responderQuestaoTreino(escolhida) {
    limparTimerTreino();
    tr.respondida = true;
    var q = tr.questoes[tr.idx];
    var tempoMs = Date.now() - tr.qInicioMs;
    var ok = escolhida === q.correta;
    tr.respostas.push({ q: q, escolhida: escolhida, correta: q.correta, ok: ok, tempoMs: tempoMs });

    if (!ok) {
      registrarNoCadernoErros('arena-' + tr.faseCod.toLowerCase() + '-' + tr.chaveCap, tr.capObj.titulo + ' (' + tr.faseCod + ')', q);
    }

    var stage = ov.querySelector('#tr-stage');
    stage.querySelectorAll('.cmat-tr-alt').forEach(function (btn) {
      var i = parseInt(btn.getAttribute('data-i'), 10);
      btn.disabled = true;
      if (i === q.correta) btn.classList.add('correta');
      else if (i === escolhida && !ok) btn.classList.add('errada');
      else btn.classList.add('apagada');
    });

    var fb = stage.querySelector('#tr-feedback');
    if (fb) {
      fb.style.display = 'block';
      fb.className = 'cmat-tr-feedback ' + (ok ? 'ok' : 'erro');
      fb.innerHTML =
        '<div class="cmat-tr-fb-head">' +
          '<strong>' + (ok ? '✓ Resposta correta!' : (escolhida === -1 ? '⏱ Tempo esgotado!' : '✕ Não foi dessa vez')) + '</strong>' +
          (!ok ? '<span>Gabarito: <strong>' + LETRAS[q.correta] + ' — ' + esc(q.alts[q.correta]) + '</strong></span>' : '') +
        '</div>' +
        (q.res ? '<p class="cmat-tr-fb-res">' + esc(q.res) + '</p>' : '') +
        (!ok ? '<div class="cmat-tr-fb-nota">Salva automaticamente no seu <strong>Caderno de Erros</strong> para revisão depois.</div>' : '') +
        '<div style="display:flex;justify-content:flex-end;margin-top:0.75rem;">' +
          '<button type="button" class="cmat-arena-btn-blue" id="tr-btn-next">' +
            (tr.idx + 1 >= tr.questoes.length ? 'Ver Diagnóstico &amp; Reforço →' : 'Próxima questão →') +
          '</button>' +
        '</div>';
      var nextBtn = fb.querySelector('#tr-btn-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          tr.idx++;
          renderQuestaoTreino();
        });
        setTimeout(function () { try { nextBtn.focus(); } catch (e) {} }, 40);
      }
    }
  }

  /* ==================== TELA FINAL + PLANO DE REFORÇO ==================== */
  function renderFinalTreino() {
    limparTimerTreino();
    var total = tr.respostas.length;
    var acertos = tr.respostas.filter(function (r) { return r.ok; }).length;
    var erradas = tr.respostas.filter(function (r) { return !r.ok; });
    var somaMs = tr.respostas.reduce(function (s, r) { return s + (r.tempoMs || 0); }, 0);
    var tempoMedioSeg = total > 0 ? Math.round((somaMs / total) / 100) / 10 : 0;

    var salvo = salvarResultadoTreino(tr.chaveCap, tr.faseCod, acertos, total, tempoMedioSeg, tr.ehRefazer);
    var pct = salvo.pct;

    ov.querySelector('#tr-prog-chip').textContent = 'Diagnóstico Final';

    var infoModulos = obterInfoModulos(tr.capObj);
    var mapaInfo = obterMapaRamos(tr.chaveCap);
    var idsModulosDistintos = Object.keys(infoModulos);
    var usarRamosComoEixo = idsModulosDistintos.length <= 1 && mapaInfo.lista.length > 1;

    // Agrupa desempenho por módulo (ou por ramo do Mapa quando o cap tem 1 único módulo)
    var grupos = {};
    tr.respostas.forEach(function (r) {
      var q = r.q;
      var chaveG = usarRamosComoEixo ? (q.ramo || q.modulo || 'geral') : (q.modulo || q.ramo || 'geral');
      if (!grupos[chaveG]) {
        var modInfo = infoModulos[q.modulo] || null;
        var ramoObj = (q.ramo && mapaInfo.porId[q.ramo]) ? mapaInfo.porId[q.ramo] : buscarRamoParaModulo(mapaInfo, q.modulo, modInfo && modInfo.titulo);
        var label = usarRamosComoEixo
          ? ((ramoObj && (ramoObj.tituloTexto || ramoObj.rotuloCurto)) || chaveG)
          : (modInfo ? (modInfo.rotulo + ' — ' + modInfo.titulo) : ((ramoObj && (ramoObj.tituloTexto || ramoObj.rotuloCurto)) || chaveG));
        var linkMod = (modInfo && modInfo.arquivo) || (ramoObj && ramoObj.moduloLink && ramoObj.moduloLink.arquivo) || '';
        grupos[chaveG] = {
          chave: chaveG,
          label: label,
          acertos: 0,
          total: 0,
          modInfo: modInfo,
          ramo: ramoObj,
          linkMod: linkMod
        };
      }
      grupos[chaveG].total++;
      if (r.ok) grupos[chaveG].acertos++;
    });

    var listaGrupos = Object.keys(grupos).map(function (k) {
      var g = grupos[k];
      g.pct = g.total > 0 ? Math.round((g.acertos / g.total) * 100) : 0;
      return g;
    }).sort(function (a, b) { return a.pct - b.pct; });

    var fracos = listaGrupos.filter(function (g) { return g.pct < 70; });
    var estrelasHtml = '';
    if (!tr.ehRefazer) {
      for (var s = 1; s <= 3; s++) {
        estrelasHtml += '<span class="' + (s <= salvo.estrelas ? 'on' : 'off') + '">★</span>';
      }
    }

    var msgGeral = pct >= 90
      ? 'Domínio excelente! Você mandou muito bem neste capítulo.'
      : (pct >= 75
        ? 'Ótimo desempenho! Vale revisar os poucos erros abaixo para cravar 100%.'
        : (pct >= 50
          ? 'Bom caminho! Foque no Plano de Reforço abaixo para virar o jogo rapidamente.'
          : 'Momento ótimo de revisar a base antes da prova! Use o Plano de Reforço abaixo módulo por módulo.'));

    var compPrev = '';
    if (!tr.ehRefazer && salvo.prev) {
      var diff = pct - salvo.prev.melhorPct;
      compPrev = diff > 0
        ? '<span class="cmat-tr-delta up">▲ +' + diff + ' p.p. acima do seu recorde anterior!</span>'
        : '<span class="cmat-tr-delta">Seu recorde continua em <strong>' + salvo.prev.melhorPct + '%</strong></span>';
    }

    var base = basePath();
    var htmlBarras = listaGrupos.map(function (g) {
      var cls = g.pct >= 80 ? 'bom' : (g.pct >= 50 ? 'med' : 'baixo');
      return '<div class="cmat-tr-bar-row">' +
        '<div class="cmat-tr-bar-top"><span>' + esc(g.label) + '</span><strong class="' + cls + '">' + g.acertos + '/' + g.total + ' (' + g.pct + '%)</strong></div>' +
        '<div class="cmat-tr-bar-track"><span class="cmat-tr-bar-fill ' + cls + '" style="width:' + g.pct + '%;"></span></div>' +
      '</div>';
    }).join('');

    var htmlReforco = '';
    if (fracos.length) {
      htmlReforco = fracos.map(function (g) {
        var r = g.ramo;
        var linkModFull = g.linkMod ? (base + g.linkMod) : '';
        var linkMapaFull = tr.capObj.mapaHtml ? (base + tr.capObj.mapaHtml) : '';
        return '<div class="cmat-tr-reforco-card">' +
          '<div class="cmat-tr-reforco-head">' +
            '<div>' +
              '<span class="cmat-tr-reforco-tag">Reforço prioritário • ' + g.pct + '% de acerto</span>' +
              '<h4>' + esc(g.label) + '</h4>' +
            '</div>' +
          '</div>' +
          (r ? (
            '<div class="cmat-tr-reforco-teoria">' +
              (r.descricaoHtml ? '<p>' + r.descricaoHtml + '</p>' : '') +
              (r.formulaHtml ? '<div class="cmat-tr-formula">' + r.formulaHtml + '</div>' : '') +
              (r.exemploHtml ? '<div class="cmat-tr-ex"><strong>Exemplo:</strong> ' + r.exemploHtml + '</div>' : '') +
              (r.atencaoHtml ? '<div class="cmat-tr-atencao"><strong>Atenção:</strong> ' + r.atencaoHtml + '</div>' : '') +
            '</div>'
          ) : '') +
          '<div class="cmat-tr-reforco-links">' +
            (linkModFull ? '<a href="' + esc(linkModFull) + '" class="btn-arena ciano" style="width:auto;padding:0.55rem 0.9rem;font-size:0.86rem;">Abrir módulo • Simulador &amp; Desafio →</a>' : '') +
            (linkMapaFull ? '<a href="' + esc(linkMapaFull) + '" class="btn-arena esmeralda" style="width:auto;padding:0.55rem 0.9rem;font-size:0.86rem;">Ver Mapa Mental completo ↗</a>' : '') +
          '</div>' +
        '</div>';
      }).join('');
    } else {
      htmlReforco =
        '<div class="cmat-tr-parabens-box">' +
          '<strong>🎉 Nenhum ponto crítico abaixo de 70%!</strong>' +
          '<p>Que tal consolidar ainda mais explorando o Mapa Mental completo ou os desafios dos laboratórios do capítulo?</p>' +
          (tr.capObj.mapaHtml ? '<a href="' + esc(base + tr.capObj.mapaHtml) + '" class="btn-arena esmeralda" style="width:auto;padding:0.55rem 1rem;margin-top:0.35rem;">Revisar Mapa Mental ↗</a>' : '') +
        '</div>';
    }

    var htmlErradas = erradas.length
      ? erradas.map(function (r, idx) {
          var q = r.q;
          return '<div class="cmat-tr-erro-item">' +
            '<div class="cmat-tr-erro-q"><strong>Erro ' + (idx + 1) + ':</strong> ' + esc(q.q) + '</div>' +
            '<div class="cmat-tr-erro-cmp">' +
              '<span class="bad">Você marcou: ' + (r.escolhida >= 0 ? (LETRAS[r.escolhida] + ' — ' + esc(q.alts[r.escolhida])) : 'Tempo esgotado') + '</span>' +
              '<span class="good">Correta: ' + LETRAS[q.correta] + ' — ' + esc(q.alts[q.correta]) + '</span>' +
            '</div>' +
            (q.res ? '<div class="cmat-tr-erro-res"><strong>Explicação:</strong> ' + esc(q.res) + '</div>' : '') +
          '</div>';
        }).join('')
      : '<div class="cmat-tr-parabens-box"><strong>✨ Gabarito perfeito!</strong> Você acertou todas as questões desta rodada.</div>';

    var stage = ov.querySelector('#tr-stage');
    stage.innerHTML =
      '<div class="cmat-tr-card cmat-tr-resumo">' +
        '<div class="cmat-tr-resumo-hero">' +
          '<div>' +
            '<span class="fase-tag ciano">' + esc(tr.ehRefazer ? 'Revisão de Erros' : tr.faseRotulo) + '</span>' +
            '<h2 class="cmat-tr-h2">' + pct + '% de acerto (' + acertos + '/' + total + ')</h2>' +
            '<p class="cmat-tr-sub">' + esc(msgGeral) + '</p>' +
            compPrev +
          '</div>' +
          '<div class="cmat-tr-kpis">' +
            (!tr.ehRefazer ? '<div class="cmat-tr-stars">' + estrelasHtml + '</div>' : '') +
            '<div class="cmat-tr-kpi-line">Tempo médio: <strong>' + String(tempoMedioSeg).replace('.', ',') + ' s</strong>/questão</div>' +
          '</div>' +
        '</div>' +

        '<section class="cmat-tr-sec">' +
          '<h3>📊 Desempenho por conteúdo</h3>' +
          '<div class="cmat-tr-bars">' + htmlBarras + '</div>' +
        '</section>' +

        '<section class="cmat-tr-sec">' +
          '<h3>🧭 Seu Plano de Reforço</h3>' +
          htmlReforco +
        '</section>' +

        '<section class="cmat-tr-sec">' +
          '<h3>🔍 Revisão das questões que você errou (' + erradas.length + ')</h3>' +
          htmlErradas +
        '</section>' +

        '<div class="cmat-tr-actions" style="margin-top:0.5rem;">' +
          (erradas.length ? '<button type="button" class="btn-arena ouro" id="tr-btn-refazer-erros" style="width:auto;padding:0.7rem 1.2rem;">↻ Refazer só as que errei (' + erradas.length + ')</button>' : '') +
          '<button type="button" class="btn-arena ciano" id="tr-btn-novo" style="width:auto;padding:0.7rem 1.2rem;">↻ Novo treino completo</button>' +
          '<button type="button" class="cmat-arena-btn-ghost" id="tr-btn-fim">Fechar</button>' +
        '</div>' +
      '</div>';

    var bRef = stage.querySelector('#tr-btn-refazer-erros');
    if (bRef) bRef.addEventListener('click', function () {
      iniciarRodadaTreino(erradas.map(function (r) { return r.q; }), true);
    });
    stage.querySelector('#tr-btn-novo').addEventListener('click', function () {
      abrirTreinoConfig(tr.chaveCap, tr.faseCod);
    });
    stage.querySelector('#tr-btn-fim').addEventListener('click', fecharTreino);
    ov.scrollTop = 0;
  }

  /* ==================== MODAL K1 (BUSCA PRIVADA NO APPS SCRIPT) ==================== */
  function abrirModalK1(chaveCap, tituloCap, modoAcao) {
    // modoAcao: 'iniciar' | 'precarregar'
    var fundo = document.getElementById('cmat-k1-modal-fundo');
    if (!fundo) {
      fundo = document.createElement('div');
      fundo.id = 'cmat-k1-modal-fundo';
      fundo.className = 'modal-fundo';
      fundo.innerHTML =
        '<div class="modal-caixa escuro" role="dialog" aria-modal="true">' +
          '<span class="fase-tag ouro">🔒 Acesso Exclusivo do Professor</span>' +
          '<h3 class="card-title" id="cmat-k1-modal-titulo" style="font-size:1.15rem;margin-top:0.25rem;">Arena CMAT K1 — Em Sala</h3>' +
          '<p class="text-sec" id="cmat-k1-modal-desc" style="font-size:0.88rem;margin-bottom:0.85rem;">As questões do K1 ficam protegidas no servidor do professor e só são liberadas mediante senha docente.</p>' +
          '<form id="cmat-k1-form">' +
            '<label for="cmat-k1-senha" style="font-size:0.82rem;font-weight:700;color:#e2e8f0;">Senha do professor:</label>' +
            '<input id="cmat-k1-senha" type="password" class="input-senha" placeholder="Digite a senha reservada..." autocomplete="off" required />' +
            '<label style="display:flex;align-items:center;gap:0.45rem;font-size:0.8rem;color:#cbd5e1;margin-top:0.65rem;cursor:pointer;">' +
              '<input id="cmat-k1-salvar-offline" type="checkbox" /> Manter em cache neste navegador (para usar se o Wi-Fi da sala cair)' +
            '</label>' +
            '<div id="cmat-k1-erro" class="msg-erro" style="margin-top:0.65rem;"></div>' +
            '<div id="cmat-k1-ok" class="msg-sucesso" style="margin-top:0.65rem;"></div>' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:0.55rem;margin-top:1.1rem;">' +
              '<button type="button" id="cmat-k1-limpar" class="btn btn-outline" style="background:#0f172a;color:#94a3b8;border-color:#334155;display:none;">Limpar cache K1</button>' +
              '<button type="button" id="cmat-k1-cancel" class="btn btn-outline" style="background:#1e293b;color:#f8fafc;border-color:#334155;">Cancelar</button>' +
              '<button type="submit" id="cmat-k1-submit" class="btn-arena ouro" style="width:auto;padding:0.65rem 1.15rem;">Validar e Abrir K1</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(fundo);
      fundo.addEventListener('click', function (ev) { if (ev.target === fundo) fundo.classList.remove('aberto'); });
    }

    var inp = fundo.querySelector('#cmat-k1-senha');
    var chk = fundo.querySelector('#cmat-k1-salvar-offline');
    var err = fundo.querySelector('#cmat-k1-erro');
    var ok = fundo.querySelector('#cmat-k1-ok');
    var btnSub = fundo.querySelector('#cmat-k1-submit');
    var btnLimpar = fundo.querySelector('#cmat-k1-limpar');
    var btnCancel = fundo.querySelector('#cmat-k1-cancel');
    var cacheAtual = lerCacheK1(chaveCap);

    fundo.querySelector('#cmat-k1-modal-titulo').textContent = 'K1 — Em Sala • ' + tituloCap;
    err.style.display = 'none'; err.textContent = '';
    ok.style.display = 'none'; ok.textContent = '';
    inp.value = '';
    chk.checked = modoAcao === 'precarregar' || !!cacheAtual;
    btnSub.disabled = false;
    btnSub.textContent = modoAcao === 'precarregar' ? 'Baixar e Guardar K1' : 'Validar e Abrir K1';
    btnLimpar.style.display = cacheAtual ? 'inline-flex' : 'none';

    btnCancel.onclick = function () { fundo.classList.remove('aberto'); };
    btnLimpar.onclick = function () {
      limparCacheK1(chaveCap);
      btnLimpar.style.display = 'none';
      ok.style.display = 'block';
      ok.textContent = 'Cache local do K1 removido deste navegador.';
      montarTodosSlots();
    };

    var form = fundo.querySelector('#cmat-k1-form');
    form.onsubmit = function (ev) {
      ev.preventDefault();
      var senha = inp.value.trim();
      if (!senha) return;
      err.style.display = 'none';
      ok.style.display = 'none';
      btnSub.disabled = true;
      btnSub.textContent = 'Validando no servidor…';

      function abrirSalaComK1(dadosK1) {
        fundo.classList.remove('aberto');
        var capObj = (window.CMAT_ARENA_K || {})[chaveCap] || { livro: 1, cap: 1, titulo: tituloCap };
        var banco = converterParaBancoSala(
          capObj,
          'K1 • Em Sala',
          dadosK1.questoes,
          'Livro ' + capObj.livro + ' • Cap. ' + capObj.cap + ' • K1 Em Sala (A+B: selos + 1–3 ★ sem velocidade)'
        );
        if (window.CMAT_ARENA && typeof window.CMAT_ARENA.abrirComBanco === 'function') {
          window.CMAT_ARENA.abrirComBanco('arena-k1-' + chaveCap, 'fechamento', banco, senha);
        } else {
          alert('Motor da Arena ao Vivo (cmat-arena.js) não carregado.');
        }
      }

      var url = endpointRanking();
      if (!url) {
        var cLocal = lerCacheK1(chaveCap);
        if (cLocal && window.CMAT && window.CMAT.verificarSenhaProfessor && window.CMAT.verificarSenhaProfessor(senha)) {
          abrirSalaComK1(cLocal);
          return;
        }
        err.style.display = 'block';
        err.textContent = 'Endpoint do Apps Script não configurado.';
        btnSub.disabled = false; btnSub.textContent = 'Validar e Abrir K1';
        return;
      }

      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ acao: 'arena_buscar_k1', senha: senha, chave: chaveCap })
      }).then(function (res) { return res.json(); }).then(function (d) {
        if (!d || !d.ok) {
          err.style.display = 'block';
          err.textContent = (d && d.erro) || 'Não foi possível validar o K1 no servidor.';
          btnSub.disabled = false;
          btnSub.textContent = modoAcao === 'precarregar' ? 'Baixar e Guardar K1' : 'Validar e Abrir K1';
          return;
        }
        salvarCacheK1(chaveCap, d, chk.checked);
        montarTodosSlots();
        if (modoAcao === 'precarregar') {
          ok.style.display = 'block';
          ok.innerHTML = '<strong>K1 pré-carregado com sucesso!</strong> (' + d.questoes.length + ' questões guardadas neste navegador para uso offline.)';
          btnSub.disabled = false; btnSub.textContent = 'Atualizar Cache K1';
          btnLimpar.style.display = 'inline-flex';
          return;
        }
        abrirSalaComK1(d);
      }).catch(function () {
        var cOffline = lerCacheK1(chaveCap);
        if (cOffline && window.CMAT && window.CMAT.verificarSenhaProfessor && window.CMAT.verificarSenhaProfessor(senha)) {
          abrirSalaComK1(cOffline);
          return;
        }
        err.style.display = 'block';
        err.textContent = 'Sem conexão com o servidor e sem cache offline do K1 neste navegador. Conecte-se ao Wi-Fi e use "Pré-carregar K1".';
        btnSub.disabled = false;
        btnSub.textContent = modoAcao === 'precarregar' ? 'Baixar e Guardar K1' : 'Validar e Abrir K1';
      });
    };

    fundo.classList.add('aberto');
    setTimeout(function () { inp.focus(); }, 60);
  }

  /* ==================== PAINEL CONSOLIDADO DO MODO PROFESSOR (LAYOUT LIMPO) ==================== */
  function abrirModalModoProfessor(chaveCap, capObj) {
    var fundo = document.getElementById('cmat-prof-arena-fundo');
    if (!fundo) {
      fundo = document.createElement('div');
      fundo.id = 'cmat-prof-arena-fundo';
      fundo.className = 'modal-fundo';
      fundo.innerHTML =
        '<div class="modal-caixa escuro" role="dialog" aria-modal="true" style="max-width:480px;">' +
          '<span class="fase-tag ouro">🔒 Modo Professor • Arena CMAT</span>' +
          '<h3 class="card-title" id="cmat-pa-tit" style="font-size:1.15rem;margin-top:0.25rem;">Controles da Sala</h3>' +
          '<div id="cmat-pa-body"></div>' +
          '<div style="display:flex;justify-content:flex-end;margin-top:1rem;">' +
            '<button type="button" id="cmat-pa-fechar" class="btn btn-outline" style="background:#1e293b;color:#f8fafc;border-color:#334155;">Fechar</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(fundo);
      fundo.addEventListener('click', function (ev) { if (ev.target === fundo) fundo.classList.remove('aberto'); });
      fundo.querySelector('#cmat-pa-fechar').addEventListener('click', function () { fundo.classList.remove('aberto'); });
    }

    var k1Cache = lerCacheK1(chaveCap);
    var fasesPub = Object.keys(capObj.fases || {}).sort();
    fundo.querySelector('#cmat-pa-tit').textContent = capObj.titulo;
    var body = fundo.querySelector('#cmat-pa-body');

    var htmlFasesSala = fasesPub.map(function (fk) {
      var fv = capObj.fases[fk];
      return '<button type="button" class="arena-prof-panel-btn" data-pa-sala="' + esc(fk) + '">' +
        '<span>🎯 Abrir ' + esc(fk + ' (' + fv.rotulo + ')') + ' como Sala ao Vivo<small>' + fv.total + ' questões • Celular (PIN/QR) ou Mão levantada</small></span>' +
        '<span>→</span>' +
      '</button>';
    }).join('');

    body.innerHTML =
      '<p style="font-size:0.84rem;color:#cbd5e1;margin:0.35rem 0 0;">Escolha como deseja conduzir a atividade com a turma (a senha docente será validada ao abrir):</p>' +
      '<div class="arena-prof-panel-list">' +
        '<button type="button" class="arena-prof-panel-btn ouro" data-pa-k1="iniciar">' +
          '<span>🔒 Iniciar K1 — Em Sala (10 questões)<small>Questões protegidas no servidor • rende selos + 1–3 ★ sem velocidade</small></span>' +
          '<span>▶</span>' +
        '</button>' +
        htmlFasesSala +
        '<button type="button" class="arena-prof-panel-btn" data-pa-k1="precarregar">' +
          '<span>📥 ' + (k1Cache ? 'Atualizar / Limpar cache offline do K1' : 'Pré-carregar K1 para uso offline') +
          '<small>' + (k1Cache ? '✓ Já guardado neste navegador' : 'Recomendado antes da aula caso o Wi-Fi da sala oscile') + '</small></span>' +
          '<span>' + (k1Cache ? '✓' : '↓') + '</span>' +
        '</button>' +
      '</div>';

    body.querySelectorAll('[data-pa-k1]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ac = btn.getAttribute('data-pa-k1');
        fundo.classList.remove('aberto');
        abrirModalK1(chaveCap, capObj.titulo, ac);
      });
    });
    body.querySelectorAll('[data-pa-sala]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var fk = btn.getAttribute('data-pa-sala');
        var fv = capObj.fases[fk];
        fundo.classList.remove('aberto');
        var banco = converterParaBancoSala(capObj, fk + ' • ' + fv.rotulo, fv.questoes);
        if (window.CMAT_ARENA && typeof window.CMAT_ARENA.abrirComBanco === 'function') {
          window.CMAT_ARENA.abrirComBanco('arena-' + fk.toLowerCase() + '-' + chaveCap, 'fechamento', banco);
        }
      });
    });

    fundo.classList.add('aberto');
  }

  /* ==================== MONTAGEM DO BLOCO ARENA CMAT NO CAPÍTULO ==================== */
  function montarSlot(slot) {
    var chaveCap = slot.getAttribute('data-arena-cap-slot');
    if (!chaveCap) return;
    var capObj = (window.CMAT_ARENA_K || {})[chaveCap];
    if (!capObj) return;

    var fasesPub = Object.keys(capObj.fases || {}).sort(); // ['K2'] ou ['K2','K3']
    var layoutLimpo = slot.getAttribute('data-arena-layout') === 'limpo';

    if (layoutLimpo) {
      var cardsLimpos = fasesPub.map(function (fk, idx) {
        var fv = capObj.fases[fk];
        var cor = idx === 0 ? 'ciano' : 'esmeralda';
        var reg = obterRegistroTreino(chaveCap, fk);
        var tituloLimpo = fk === 'K3' ? 'Desafio Completo' : (fasesPub.length > 1 ? 'Treino do Capítulo' : 'Revisão Completa');
        var descLimpa = fk === 'K3'
          ? 'Questões extras para consolidar tudo e mandar bem nas avaliações.'
          : 'Pratique no seu ritmo e veja onde reforçar ao final.';
        var rotuloBtn = fk === 'K3' ? ('▶ Desafio (' + fv.total + 'q)') : ('▶ Treinar agora (' + fv.total + 'q)');
        return '<div class="arena-clean-card ' + cor + '">' +
          '<div>' +
            '<div class="arena-clean-card-top">' +
              '<span class="fase-tag ' + cor + '">' + esc(fk) + '</span>' +
              (reg ? '<span class="cmat-k-badge-ok" style="margin-top:0;">Melhor: ' + reg.melhorPct + '% • ' + (reg.estrelas || 1) + ' ★</span>' : '') +
            '</div>' +
            '<h3>' + esc(tituloLimpo) + '</h3>' +
            '<p>' + esc(descLimpa) + '</p>' +
          '</div>' +
          '<button type="button" class="btn-arena ' + cor + '" data-tr-abrir="' + esc(fk) + '">' + rotuloBtn + '</button>' +
        '</div>';
      }).join('');

      slot.innerHTML =
        '<div class="arena-clean-sec-head">' +
          '<div class="arena-clean-sec-title">' +
            '<span class="arena-step-pill praticar">Praticar</span>' +
            '<h2>Arena CMAT</h2>' +
          '</div>' +
          '<button type="button" class="arena-btn-prof-mini" data-modo-prof="1">🔒 Modo Professor</button>' +
        '</div>' +
        '<div class="arena-clean-grid">' + cardsLimpos + '</div>' +
        '<div class="arena-clean-k1-strip">' +
          '<div><strong>🔒 K1 • Em Sala (10 questões)</strong> — <span>aguardando o professor iniciar na projeção.</span></div>' +
        '</div>';

      slot.querySelector('[data-modo-prof]').addEventListener('click', function () {
        abrirModalModoProfessor(chaveCap, capObj);
      });
      slot.querySelectorAll('[data-tr-abrir]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          abrirTreinoConfig(chaveCap, btn.getAttribute('data-tr-abrir'));
        });
      });
      return;
    }

    var totalQ = 10;
    fasesPub.forEach(function (fk) { totalQ += capObj.fases[fk].total; });
    var qtdFases = 1 + fasesPub.length;
    var k1Cache = lerCacheK1(chaveCap);

    var cardsHtml =
      '<div class="fase-card ouro">' +
        '<div>' +
          '<span class="fase-tag ouro">Fase 1 • K1 Em Sala</span>' +
          '<h3 class="fase-titulo">Em Sala (10 questões)</h3>' +
          '<p class="fase-desc">Fechamento coletivo de <strong>' + esc(capObj.titulo) + '</strong>. Protegido no servidor do professor; rende selos da Arena + <strong>1–3 ★</strong> fixas sem fator velocidade.</p>' +
          (k1Cache ? '<div class="cmat-k-badge-ok">✓ K1 pré-carregado neste navegador</div>' : '') +
        '</div>' +
        '<div class="cmat-k-btns">' +
          '<button type="button" class="btn-arena ouro" data-k1-abrir="' + esc(chaveCap) + '">🔒 Iniciar Sala K1 (Professor)</button>' +
          '<button type="button" class="cmat-k-link-discreto" data-k1-cache="' + esc(chaveCap) + '">' + (k1Cache ? 'Gerenciar cache offline do K1' : '📥 Pré-carregar K1 p/ uso offline') + '</button>' +
        '</div>' +
      '</div>';

    fasesPub.forEach(function (fk, idx) {
      var fv = capObj.fases[fk];
      var cor = idx === 0 ? 'ciano' : 'esmeralda';
      var reg = obterRegistroTreino(chaveCap, fk);
      cardsHtml +=
        '<div class="fase-card ' + cor + '">' +
          '<div>' +
            '<span class="fase-tag ' + cor + '">Fase ' + (idx + 2) + ' • ' + esc(fk + ' ' + fv.rotulo) + '</span>' +
            '<h3 class="fase-titulo">' + esc(fv.rotulo) + ' (' + fv.total + ' questões)</h3>' +
            '<p class="fase-desc">' +
              (fk === 'K3'
                ? 'Aprofundamento completo com feedback por tópico, revisão dos erros e Plano de Reforço para provas e Avaliações Nacionais.'
                : 'Pratique em casa no seu ritmo! Ao final você vê seu desempenho por conteúdo, explicação dos erros e links para reforço.') +
            '</p>' +
            (reg ? '<div class="cmat-k-badge-ok">Melhor: ' + reg.melhorPct + '% • ' + (reg.estrelas || 1) + ' ★</div>' : '') +
          '</div>' +
          '<div class="cmat-k-btns">' +
            '<button type="button" class="btn-arena ' + cor + '" data-tr-abrir="' + esc(fk) + '">▶ Treino Individual (' + fv.total + 'q)</button>' +
            '<button type="button" class="cmat-k-btn-sala" data-sala-abrir="' + esc(fk) + '">🔒 Abrir como Sala ao Vivo (Professor)</button>' +
          '</div>' +
        '</div>';
    });

    slot.innerHTML =
      '<div class="arena-secao-titulo">' +
        '<h2>Arena CMAT</h2>' +
        '<span class="arena-selo">' + qtdFases + ' Fases • ' + totalQ + ' questões • 100% no site</span>' +
      '</div>' +
      '<div class="' + (qtdFases >= 3 ? 'grid-3' : 'grid-2') + '">' + cardsHtml + '</div>';

    slot.querySelector('[data-k1-abrir]').addEventListener('click', function () {
      abrirModalK1(chaveCap, capObj.titulo, 'iniciar');
    });
    slot.querySelector('[data-k1-cache]').addEventListener('click', function () {
      abrirModalK1(chaveCap, capObj.titulo, 'precarregar');
    });
    slot.querySelectorAll('[data-tr-abrir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        abrirTreinoConfig(chaveCap, btn.getAttribute('data-tr-abrir'));
      });
    });
    slot.querySelectorAll('[data-sala-abrir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var fk = btn.getAttribute('data-sala-abrir');
        var fv = capObj.fases[fk];
        var banco = converterParaBancoSala(capObj, fk + ' • ' + fv.rotulo, fv.questoes);
        if (window.CMAT_ARENA && typeof window.CMAT_ARENA.abrirComBanco === 'function') {
          window.CMAT_ARENA.abrirComBanco('arena-' + fk.toLowerCase() + '-' + chaveCap, 'fechamento', banco);
        }
      });
    });
  }

  function montarTodosSlots() {
    document.querySelectorAll('[data-arena-cap-slot]').forEach(montarSlot);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarTodosSlots);
  else montarTodosSlots();

  window.CMAT_ARENA_TREINO = {
    montar: montarTodosSlots,
    abrirTreino: abrirTreinoConfig,
    abrirK1: abrirModalK1
  };
})();
