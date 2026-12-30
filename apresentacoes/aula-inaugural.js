/* =========================================================================
   CMAT — Motor Interativo da Aula Inaugural 2027 (100% Offline)
   Suporta: Cartas Flip • Enquete & Roleta • Horário Editável (7º 1 / 7º 2)
            Mapa dos 6 Eixos + Sinal Fantasma • Simulador de Notas (AT)
            Contrato Ao Vivo + Impressão A4 • Gincana (2 Modos + Placar + Gabarito)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search || '');
  var serieReq = params.get('serie') || '7ano';
  var BANCO = window.CMAT_AULA_INAUGURAL || {};
  var DADOS = BANCO[serieReq] || BANCO['7ano'];
  if (!DADOS) return;

  // Aplica identidade visual e textos específicos da série (7º / 8º / 9º Ano)
  document.body.setAttribute('data-serie', DADOS.serieId);
  document.title = 'CMAT — Aula Inaugural ' + DADOS.ano + ' (' + DADOS.serieLabel + ')';
  var favEl = document.getElementById('ai-favicon');
  if (favEl && DADOS.favicon) favEl.setAttribute('href', DADOS.favicon);

  var serieEmoji = DADOS.serieId === '8ano' ? '💚' : (DADOS.serieId === '9ano' ? '💙' : '💜');
  var setTxt = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
  var setHtml = function (id, h) { var el = document.getElementById(id); if (el) el.innerHTML = h; };
  var setAttr = function (id, a, v) { var el = document.getElementById(id); if (el) el.setAttribute(a, v); };

  setTxt('ai-header-pill', DADOS.serieLabel + ' • ' + DADOS.ano);
  setTxt('ai-capa-serie-pill', serieEmoji + ' ' + DADOS.serieLabel + ' • Ensino Fundamental');
  setAttr('ai-capa-mapa', 'src', DADOS.campanha.mapaImg);
  setTxt('ai-capa-legenda', 'Prof. Pedro Ivo Brasil • CMAT ' + DADOS.serieLabel);
  setTxt('ai-material-badge', 'Bloco 4 • ' + DADOS.colecao);
  setHtml('ai-material-sub', DADOS.materialSub);
  setHtml('ai-nota-material', DADOS.notaMaterial);
  setTxt('ai-guia-titulo', '💻 Papel + Digital: CMAT ' + DADOS.serieLabel);
  setHtml('ai-guia-desc', 'O <strong>livro físico e o caderno</strong> continuam no centro! A CMAT complementa com laboratórios, <strong>Mesa Geométrica</strong> (régua, compasso, transferidor e 5 desafios por série), Mapas Mentais, Arena CMAT e a campanha <strong>' + esc(DADOS.campanha.nome) + '</strong>.');
  setAttr('ai-guia-link', 'href', DADOS.guiaUrl);
  setHtml('ai-crono-titulo', DADOS.cronoTitulo);
  setHtml('ai-crono-sub', DADOS.cronoSub);
  setHtml('ai-fim-meta', 'Prof. Pedro Ivo de Oliveira Brasil • ' + (DADOS.divisaoUnificada ? 'Matemática' : 'Matemática &amp; Geometria') + ' • <strong>' + esc(DADOS.serieLabel) + '</strong>');
  setTxt('ai-fim-portal', 'Abrir CMAT • ' + DADOS.serieLabel + ' →');
  setAttr('ai-fim-portal', 'href', DADOS.portalUrl);
  setAttr('ai-fim-guia', 'href', DADOS.guiaUrl);
  setAttr('ai-fim-bg', 'src', DADOS.campanha.capaFundoFim || DADOS.campanha.mapaImg);
  setTxt('ai-print-sub', (DADOS.divisaoUnificada ? 'Matemática' : 'Matemática & Geometria') + ' • ' + DADOS.serieLabel + ' • ' + DADOS.ano + ' • Prof. Pedro Ivo Brasil');

  if (DADOS.divisaoUnificada) {
    setHtml('ai-barra-wrap', '<div class="ai-barra-unificada">Matemática Unificada • 180 módulos no ano</div>');
    setHtml('ai-horario-legenda', '<span style="color:var(--ai-cor);">● Matemática</span>');
  }

  var STORAGE_KEY = 'cmat_aula_inaugural_' + DADOS.serieId + '_2027_v1';
  var LETRAS = ['a', 'b', 'c', 'd'];

  function byId(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function lerEstado() {
    try {
      var raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  function salvarEstado(st) {
    try {
      if (window.localStorage) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  var estado = lerEstado();
  if (!estado.horarios) estado.horarios = {};
  if (!estado.extrasProf) estado.extrasProf = [];
  if (!estado.extrasAlunos) estado.extrasAlunos = [];
  if (!estado.equipes || !estado.equipes.length) {
    estado.equipes = [
      { nome: 'Equipe Alfa', pts: 0 },
      { nome: 'Equipe Beta', pts: 0 },
      { nome: 'Equipe Gama', pts: 0 },
      { nome: 'Equipe Delta', pts: 0 }
    ];
  }

  /* ==================== ÁUDIO OFFLINE (WEB AUDIO API) ==================== */
  var audioCtx = null;
  var masterGain = null;
  var somAtivo = true;

  function garantirAudio() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) {
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.85;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  // Desbloqueia áudio no primeiro gesto do usuário (necessário no Chrome/Safari)
  function desbloquearAudio() {
    garantirAudio();
    document.removeEventListener('pointerdown', desbloquearAudio, true);
    document.removeEventListener('keydown', desbloquearAudio, true);
  }
  document.addEventListener('pointerdown', desbloquearAudio, true);
  document.addEventListener('keydown', desbloquearAudio, true);

  function tocarTom(freq, dur, tipo, vol, atraso) {
    if (!somAtivo) return;
    var ctx = garantirAudio();
    if (!ctx || !masterGain) return;
    try {
      var t0 = ctx.currentTime + (atraso || 0);
      var d = dur || 0.18;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = tipo || 'triangle';
      osc.frequency.setValueAtTime(freq || 440, t0);
      var v = Math.min(0.45, Math.max(0.08, (vol || 0.18) * 2.1));
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(v, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + d);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + d + 0.02);
    } catch (e) {}
  }
  function somAcerto() {
    tocarTom(523.25, 0.16, 'triangle', 0.22, 0);
    tocarTom(659.25, 0.16, 'triangle', 0.22, 0.09);
    tocarTom(783.99, 0.28, 'triangle', 0.24, 0.18);
    tocarTom(1046.5, 0.34, 'sine', 0.16, 0.26);
  }
  function somFimTempo() {
    tocarTom(440, 0.18, 'square', 0.14, 0);
    tocarTom(349.23, 0.2, 'square', 0.14, 0.18);
    tocarTom(261.63, 0.42, 'sawtooth', 0.16, 0.36);
  }
  function somTick() {
    tocarTom(980, 0.075, 'triangle', 0.18, 0);
  }

  /* ==================== SLIDE 2: PISTAS DO PROFESSOR ==================== */
  function renderPistasProf() {
    var box = byId('ai-pistas-prof');
    if (!box) return;
    box.innerHTML = DADOS.pistasProfessor.map(function (p) {
      return '<button type="button" class="ai-flip-card alta" aria-pressed="false">' +
        '<div class="ai-flip-inner">' +
          '<div class="ai-flip-face ai-flip-front">' +
            '<span class="ico">' + p.icone + '</span>' +
            '<span class="tit">' + esc(p.titulo) + '</span>' +
            '<span style="font-size:0.86rem;color:#cbd5e1;font-weight:700;">' + esc(p.frente) + '</span>' +
            '<span class="dica">Clique para revelar</span>' +
          '</div>' +
          '<div class="ai-flip-face ai-flip-back">' +
            '<span class="tit-b">' + esc(p.titulo) + '</span>' +
            '<p>' + esc(p.verso) + '</p>' +
          '</div>' +
        '</div>' +
      '</button>';
    }).join('');
    box.querySelectorAll('.ai-flip-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var v = card.classList.toggle('virada');
        card.setAttribute('aria-pressed', v ? 'true' : 'false');
        tocarTom(v ? 520 : 380, 0.07, 'sine', 0.04);
      });
    });
  }

  /* ==================== SLIDE 3: SOBRE VOCÊS ==================== */
  var itensCont = [
    { id: 'novos', label: '🆕 Aluno(a) novo(a)', val: 0 },
    { id: 'games', label: '🎮 Curte games', val: 0 },
    { id: 'esportes', label: '⚽ Curte esportes', val: 0 },
    { id: 'musica', label: '🎵 Música / arte', val: 0 },
    { id: 'leitura', label: '📚 Séries / leitura', val: 0 },
    { id: 'pet', label: '🐶 Tem pet em casa', val: 0 }
  ];
  var termoVotos = [0, 0, 0, 0, 0];
  var termoLabels = ['Socorro', 'Dá frio', 'Neutro', 'Curto', 'Amo!'];

  function renderContadores() {
    var box = byId('ai-contadores-turma');
    if (!box) return;
    box.innerHTML = itensCont.map(function (it, idx) {
      return '<div class="ai-counter-card">' +
        '<span class="lbl">' + it.label + '</span>' +
        '<div class="ai-counter-ctrl">' +
          '<button type="button" class="ai-counter-btn" data-c-dec="' + idx + '" aria-label="Diminuir">−</button>' +
          '<input type="number" min="0" max="99" class="ai-counter-val-inp" id="c-val-' + idx + '" data-c-inp="' + idx + '" value="' + it.val + '" aria-label="' + esc(it.label) + '" />' +
          '<button type="button" class="ai-counter-btn" data-c-inc="' + idx + '" aria-label="Aumentar">+</button>' +
        '</div>' +
      '</div>';
    }).join('');
    box.querySelectorAll('[data-c-inc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(b.getAttribute('data-c-inc'));
        itensCont[i].val = Math.min(99, itensCont[i].val + 1);
        byId('c-val-' + i).value = itensCont[i].val;
      });
    });
    box.querySelectorAll('[data-c-dec]').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = Number(b.getAttribute('data-c-dec'));
        itensCont[i].val = Math.max(0, itensCont[i].val - 1);
        byId('c-val-' + i).value = itensCont[i].val;
      });
    });
    box.querySelectorAll('[data-c-inp]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var i = Number(inp.getAttribute('data-c-inp'));
        var n = parseInt(inp.value, 10);
        itensCont[i].val = isNaN(n) ? 0 : Math.max(0, Math.min(99, n));
      });
    });
  }

  function atualizarBarrasTermometro() {
    var maxV = Math.max(1, Math.max.apply(null, termoVotos));
    termoVotos.forEach(function (v, idx) {
      var bar = byId('t-bar-' + idx);
      if (bar) {
        var pct = v === 0 ? 8 : Math.max(18, Math.round((v / maxV) * 100));
        bar.style.height = pct + '%';
      }
    });
  }

  function renderTermometro() {
    var box = byId('ai-termometro');
    if (!box) return;
    box.innerHTML = termoVotos.map(function (v, idx) {
      return '<div class="ai-termo-col">' +
        '<input type="number" min="0" max="99" class="ai-termo-inp" id="t-inp-' + idx + '" data-t-inp="' + idx + '" value="' + v + '" aria-label="Votos nível ' + (idx + 1) + '" />' +
        '<div class="ai-termo-barra-wrap" data-t-idx="' + idx + '" title="Clique na barra para somar +1 voto"><div class="ai-termo-barra" id="t-bar-' + idx + '"></div></div>' +
        '<span class="ai-termo-lbl">' + (idx + 1) + ' • ' + termoLabels[idx] + '</span>' +
      '</div>';
    }).join('');
    atualizarBarrasTermometro();
    box.querySelectorAll('[data-t-idx]').forEach(function (barWrap) {
      barWrap.addEventListener('click', function () {
        var i = Number(barWrap.getAttribute('data-t-idx'));
        termoVotos[i] = Math.min(99, termoVotos[i] + 1);
        var inp = byId('t-inp-' + i);
        if (inp) inp.value = termoVotos[i];
        tocarTom(360 + i * 75, 0.09, 'triangle', 0.14);
        atualizarBarrasTermometro();
      });
    });
    box.querySelectorAll('[data-t-inp]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var i = Number(inp.getAttribute('data-t-inp'));
        var n = parseInt(inp.value, 10);
        termoVotos[i] = isNaN(n) ? 0 : Math.max(0, Math.min(99, n));
        atualizarBarrasTermometro();
      });
    });
  }

  if (byId('btn-zerar-enquete')) {
    byId('btn-zerar-enquete').addEventListener('click', function () {
      itensCont.forEach(function (it) { it.val = 0; });
      termoVotos = [0, 0, 0, 0, 0];
      renderContadores();
      renderTermometro();
    });
  }

  var roletaTimer = null;
  var ultimaPergunta = -1;
  if (byId('btn-sortear-roleta')) {
    byId('btn-sortear-roleta').addEventListener('click', function () {
      var display = byId('ai-roleta-texto');
      if (!display) return;
      clearInterval(roletaTimer);
      var passos = 0;
      roletaTimer = setInterval(function () {
        var r = Math.floor(Math.random() * DADOS.perguntasRoleta.length);
        display.textContent = DADOS.perguntasRoleta[r];
        tocarTom(420 + (passos % 4) * 55, 0.04, 'sine', 0.03);
        passos++;
        if (passos >= 9) {
          clearInterval(roletaTimer);
          var finalIdx = Math.floor(Math.random() * DADOS.perguntasRoleta.length);
          if (finalIdx === ultimaPergunta && DADOS.perguntasRoleta.length > 1) {
            finalIdx = (finalIdx + 1) % DADOS.perguntasRoleta.length;
          }
          ultimaPergunta = finalIdx;
          display.textContent = '🎤 ' + DADOS.perguntasRoleta[finalIdx];
          tocarTom(660, 0.16, 'triangle', 0.07);
        }
      }, 85);
    });
  }

  /* ==================== SLIDE 4: HORÁRIO EDITÁVEL ==================== */
  var DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
  var AULAS = ['1ª Aula', '2ª Aula', '3ª Aula', '4ª Aula', '5ª Aula', '6ª Aula', '7ª Aula'];
  var turmaAtual = DADOS.turmas[0];

  function renderTurmaTabs() {
    var box = byId('ai-turma-tabs');
    if (!box) return;
    var html = '';
    if (DADOS.turmas.length > 1) {
      html = DADOS.turmas.map(function (t) {
        return '<button type="button" class="ai-btn' + (t === turmaAtual ? ' ativo' : '') + '" data-turma-btn="' + esc(t) + '">' + esc(t) + '</button>';
      }).join('');
    } else {
      html = '<span class="ai-badge" style="padding:6px 12px;">Turma ' + esc(DADOS.turmas[0]) + '</span>';
    }
    html += '<button type="button" class="ai-btn mini" id="btn-limpar-horario" title="Limpar grade da turma atual">Limpar</button>';
    box.innerHTML = html;
    box.querySelectorAll('[data-turma-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        turmaAtual = btn.getAttribute('data-turma-btn');
        renderTurmaTabs();
        renderHorario();
      });
    });
    var btnLimpar = byId('btn-limpar-horario');
    if (btnLimpar) {
      btnLimpar.addEventListener('click', function () {
        estado.horarios[turmaAtual] = {};
        salvarEstado(estado);
        renderHorario();
      });
    }
  }

  function renderHorario() {
    var tab = byId('ai-tabela-horario');
    if (!tab) return;
    if (!estado.horarios[turmaAtual]) estado.horarios[turmaAtual] = {};
    var mapa = estado.horarios[turmaAtual];

    var html = '<thead><tr><th>Aula</th>' + DIAS.map(function (d) { return '<th>' + d + '</th>'; }).join('') + '</tr></thead><tbody>';
    var countMat = 0, countGeo = 0;
    AULAS.forEach(function (a, ai) {
      html += '<tr><td class="aula-num">' + a + '</td>';
      DIAS.forEach(function (d, di) {
        var chave = ai + '-' + di;
        var val = mapa[chave] || '';
        if (DADOS.divisaoUnificada && val === 'geo') val = 'mat';
        if (val === 'mat') countMat++;
        if (val === 'geo') countGeo++;
        var txt = val === 'mat' ? 'Matemática' : (val === 'geo' ? 'Geometria' : '—');
        html += '<td><button type="button" class="ai-slot-btn ' + val + '" data-slot="' + chave + '">' + txt + '</button></td>';
      });
      html += '</tr>';
    });
    html += '</tbody>';
    tab.innerHTML = html;

    var resumo = byId('ai-horario-resumo');
    if (resumo) {
      resumo.textContent = DADOS.divisaoUnificada
        ? (turmaAtual + ': ' + countMat + ' aulas de Matemática marcadas • ' + DADOS.horarioResumoPadrao)
        : (turmaAtual + ': ' + countMat + ' Matemática + ' + countGeo + ' Geometria marcadas (meta: 5 MAT + 1 GEO = 6/sem)');
    }

    tab.querySelectorAll('[data-slot]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-slot');
        var cur = mapa[k] || '';
        var prox = DADOS.divisaoUnificada
          ? (cur === '' ? 'mat' : '')
          : (cur === '' ? 'mat' : (cur === 'mat' ? 'geo' : ''));
        if (prox) mapa[k] = prox;
        else delete mapa[k];
        salvarEstado(estado);
        tocarTom(prox === 'mat' ? 480 : (prox === 'geo' ? 600 : 320), 0.08, 'sine', 0.1);
        renderHorario();
      });
    });
  }

  /* ==================== SLIDE 5: MATERIAL 2027 ==================== */
  function renderStatsMaterial() {
    var box = byId('ai-stats-material');
    if (!box) return;
    var cards = (DADOS.resumoMaterial && DADOS.resumoMaterial.cards) || [];
    box.innerHTML = cards.map(function (c) {
      return '<div class="ai-stat-card' + (c.d ? ' destaque' : '') + '">' +
        '<div class="ai-stat-num">' + c.n + '</div>' +
        '<div class="ai-stat-lbl">' + c.l + '</div>' +
        '<div class="ai-stat-sub">' + c.s + '</div>' +
      '</div>';
    }).join('');
  }
  var matSim = 0, matNao = 0;
  if (byId('btn-mat-sim')) byId('btn-mat-sim').addEventListener('click', function () { matSim++; byId('mat-sim-n').textContent = matSim; });
  if (byId('btn-mat-nao')) byId('btn-mat-nao').addEventListener('click', function () { matNao++; byId('mat-nao-n').textContent = matNao; });

  /* ==================== SLIDE 6: MAPA DOS 6 LIVROS ==================== */
  var livroAtivo = 0;
  var verRestaurado = false;

  function renderLivros() {
    var tabs = byId('ai-livros-tabs');
    var det = byId('ai-livro-detalhe');
    if (!tabs || !det) return;
    tabs.classList.toggle('cols-9', DADOS.livros.length > 6);

    tabs.innerHTML = DADOS.livros.map(function (lv, i) {
      return '<button type="button" class="ai-livro-tab' + (i === livroAtivo ? ' ativo' : '') + '" data-lv="' + i + '">' +
        '<span class="lnum">Livro ' + lv.numero + '</span>' +
        '<span class="leixo">' + esc(lv.eixo) + '</span>' +
      '</button>';
    }).join('');

    tabs.querySelectorAll('[data-lv]').forEach(function (b) {
      b.addEventListener('click', function () {
        livroAtivo = Number(b.getAttribute('data-lv'));
        verRestaurado = false;
        renderLivros();
      });
    });

    var lv = DADOS.livros[livroAtivo];
    var matHtml = lv.mat.map(function (c) {
      var chipTxt = DADOS.divisaoUnificada ? esc(c.cap) : ('MAT • ' + esc(c.cap));
      return '<div class="ai-cap-item"><span class="ai-cap-chip">' + chipTxt + '</span><span><strong>' + esc(c.titulo) + '</strong> <small style="color:var(--text-muted);">(' + esc(c.mod) + ')</small></span></div>';
    }).join('');
    var geoHtml = (lv.geo || []).map(function (c) {
      return '<div class="ai-cap-item geo"><span class="ai-cap-chip">GEO • ' + esc(c.cap) + '</span><span><strong>' + esc(c.titulo) + '</strong> <small style="color:#155e75;">(' + esc(c.mod) + ')</small></span></div>';
    }).join('');

    var temAntesDepois = lv.cenarioAntes && lv.cenarioDepois && lv.cenarioAntes !== lv.cenarioDepois;
    var imgCen = (temAntesDepois && verRestaurado) ? lv.cenarioDepois : lv.cenarioAntes;
    det.innerHTML =
      '<div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="ai-badge" style="padding:3px 10px;">Livro ' + lv.numero + '</span>' +
          '<h3 style="font-size:1.25rem;font-weight:900;">' + esc(lv.eixo) + '</h3>' +
        '</div>' +
        '<div class="ai-caps-lista">' + matHtml + geoHtml + '</div>' +
      '</div>' +
      '<div class="ai-cenario-box">' +
        '<img class="ai-cenario-img" src="' + imgCen + '" alt="' + esc(lv.fase) + '" />' +
        '<div class="ai-cenario-grad"></div>' +
        '<span class="ai-cenario-wm">Prof. Pedro Ivo Brasil</span>' +
        ((temAntesDepois && verRestaurado) ? '' : '<img class="ai-cenario-vilao" src="' + lv.vilaoImg + '" alt="' + esc(lv.vilao) + '" />') +
        '<div class="ai-cenario-info">' +
          '<span style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:#fde047;">' + esc(DADOS.campanha.nome) + (temAntesDepois ? (' • ' + (verRestaurado ? 'Região Restaurada!' : 'Região Interditada')) : ' • Campanha Oficial') + '</span>' +
          '<strong style="font-size:1.05rem;">' + esc(lv.fase) + '</strong>' +
          '<span style="font-size:0.82rem;color:#e2e8f0;">' + ((temAntesDepois && verRestaurado) ? 'A turma venceu com Matemática!' : 'Vilão: ' + esc(lv.vilao)) + '</span>' +
          (temAntesDepois
            ? '<div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:4px;"><button type="button" class="ai-btn mini escuro" id="btn-toggle-cenario">' + (verRestaurado ? 'Ver interditado' : '✨ Ver restaurado') + '</button></div>'
            : '') +
        '</div>' +
      '</div>';

    var bt = byId('btn-toggle-cenario');
    if (bt) {
      bt.addEventListener('click', function () {
        verRestaurado = !verRestaurado;
        if (verRestaurado) somAcerto();
        renderLivros();
      });
    }
  }

  /* ==================== SLIDE 7: SIMULADOR DE NOTAS (AT) ==================== */
  function fmtNota(n) {
    return Number(n).toFixed(1).replace('.', ',');
  }
  function atualizarMedia() {
    var p1 = parseFloat(byId('sl-p1').value);
    var p2 = parseFloat(byId('sl-p2').value);
    var an = parseFloat(byId('sl-an').value);
    var at = parseFloat(byId('sl-at').value);
    byId('val-p1').textContent = fmtNota(p1);
    byId('val-p2').textContent = fmtNota(p2);
    byId('val-an').textContent = fmtNota(an);
    byId('val-at').textContent = fmtNota(at);
    var m = (p1 + p2 + an + at) / 4;
    byId('ai-media-val').textContent = fmtNota(m);
    var st = byId('ai-media-status');
    if (m >= 8) {
      st.textContent = '🚀 Destaque! Acima da média!';
      st.style.background = 'rgba(16,185,129,0.28)';
      st.style.color = '#6ee7b7';
    } else if (m >= 6) {
      st.textContent = '✅ Na média — manter o ritmo!';
      st.style.background = 'rgba(56,189,248,0.25)';
      st.style.color = '#7dd3fc';
    } else {
      st.textContent = '⚠️ Atenção! Hora de reforçar o AT e as revisões!';
      st.style.background = 'rgba(244,63,94,0.28)';
      st.style.color = '#fda4af';
    }
  }
  ['sl-p1', 'sl-p2', 'sl-an', 'sl-at'].forEach(function (id) {
    var el = byId(id);
    if (el) el.addEventListener('input', atualizarMedia);
  });
  if (byId('btn-sim-equilibrado')) {
    byId('btn-sim-equilibrado').addEventListener('click', function () {
      byId('sl-at').value = 9.5;
      atualizarMedia();
    });
  }
  if (byId('btn-sim-sem-at')) {
    byId('btn-sim-sem-at').addEventListener('click', function () {
      byId('sl-at').value = 3.0;
      atualizarMedia();
    });
  }

  /* ==================== SLIDES 8 & 9: CONDUTAS FLIP ==================== */
  function renderCartasCondutas(boxId, base, extras, classeBack) {
    var box = byId(boxId);
    if (!box) return;
    var todos = base.concat(extras.map(function (t) {
      return { icone: '🌟', titulo: 'Sugestão da Turma', texto: t };
    }));
    box.innerHTML = todos.map(function (c) {
      return '<button type="button" class="ai-flip-card" aria-pressed="false">' +
        '<div class="ai-flip-inner">' +
          '<div class="ai-flip-face ai-flip-front">' +
            '<span class="ico">' + c.icone + '</span>' +
            '<span class="tit">' + esc(c.titulo) + '</span>' +
            '<span class="dica">Clique para ver</span>' +
          '</div>' +
          '<div class="ai-flip-face ai-flip-back ' + (classeBack || '') + '">' +
            '<span class="tit-b">' + esc(c.titulo) + '</span>' +
            '<p>' + esc(c.texto) + '</p>' +
          '</div>' +
        '</div>' +
      '</button>';
    }).join('');
    box.querySelectorAll('.ai-flip-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var v = card.classList.toggle('virada');
        card.setAttribute('aria-pressed', v ? 'true' : 'false');
        tocarTom(v ? 520 : 390, 0.06, 'sine', 0.04);
      });
    });
  }

  function configurarVirarTodas(btnId, boxId) {
    var btn = byId(btnId);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var cards = document.querySelectorAll('#' + boxId + ' .ai-flip-card');
      var algumaFechada = false;
      cards.forEach(function (c) { if (!c.classList.contains('virada')) algumaFechada = true; });
      cards.forEach(function (c) {
        c.classList.toggle('virada', algumaFechada);
        c.setAttribute('aria-pressed', algumaFechada ? 'true' : 'false');
      });
      btn.textContent = algumaFechada ? 'Desvirar todas' : 'Virar todas';
    });
  }

  if (byId('btn-add-cond-prof')) {
    byId('btn-add-cond-prof').addEventListener('click', function () {
      var inp = byId('inp-cond-prof');
      var val = (inp.value || '').trim();
      if (!val) return;
      estado.extrasProf.push(val);
      salvarEstado(estado);
      inp.value = '';
      renderCartasCondutas('ai-grid-cond-prof', DADOS.condutasProfessor, estado.extrasProf, '');
    });
  }
  if (byId('btn-add-cond-alunos')) {
    byId('btn-add-cond-alunos').addEventListener('click', function () {
      var inp = byId('inp-cond-alunos');
      var val = (inp.value || '').trim();
      if (!val) return;
      estado.extrasAlunos.push(val);
      salvarEstado(estado);
      inp.value = '';
      renderCartasCondutas('ai-grid-cond-alunos', DADOS.condutasEstudantes, estado.extrasAlunos, 'estudante');
      renderContrato();
    });
  }

  /* ==================== SLIDE 10: CONTRATO + IMPRESSÃO A4 ==================== */
  var aprovados = {};
  function renderContrato() {
    var box = byId('ai-contrato-lista');
    var pLista = byId('ai-print-lista');
    if (!box) return;
    var todos = DADOS.contratoBase.map(function (t) { return { texto: t, extra: false }; })
      .concat(estado.extrasAlunos.map(function (t) { return { texto: t, extra: true }; }));

    box.innerHTML = todos.map(function (it, idx) {
      var ok = !!aprovados[idx];
      return '<label class="ai-contrato-item' + (it.extra ? ' extra' : '') + (ok ? ' aprovado' : '') + '">' +
        '<input type="checkbox" data-ct="' + idx + '"' + (ok ? ' checked' : '') + ' />' +
        '<span>' + esc(it.texto) + (it.extra ? ' <small style="color:var(--ai-cor);">(turma)</small>' : '') + '</span>' +
      '</label>';
    }).join('');

    if (pLista) {
      pLista.innerHTML = todos.map(function (it) { return '<li>' + esc(it.texto) + '</li>'; }).join('');
    }

    function atualizarContagem() {
      var total = todos.length;
      var n = 0;
      for (var i = 0; i < total; i++) if (aprovados[i]) n++;
      byId('ai-contrato-status').textContent = n + ' de ' + total + ' compromissos aprovados';
    }
    atualizarContagem();

    box.querySelectorAll('[data-ct]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var i = Number(chk.getAttribute('data-ct'));
        aprovados[i] = chk.checked;
        chk.parentElement.classList.toggle('aprovado', chk.checked);
        atualizarContagem();
      });
    });
  }
  if (byId('btn-marcar-todos-contrato')) {
    byId('btn-marcar-todos-contrato').addEventListener('click', function () {
      var total = DADOS.contratoBase.length + estado.extrasAlunos.length;
      for (var i = 0; i < total; i++) aprovados[i] = true;
      renderContrato();
    });
  }
  if (byId('btn-imprimir-contrato')) {
    byId('btn-imprimir-contrato').addEventListener('click', function () { window.print(); });
  }
  if (byId('btn-fechar-pacto')) {
    byId('btn-fechar-pacto').addEventListener('click', function () {
      somAcerto();
      if (window.CMAT_PITCH && window.CMAT_PITCH.confetes) window.CMAT_PITCH.confetes(110);
    });
  }

  /* ==================== SLIDE 11: GINCANA DO CONHECIMENTO ==================== */
  var gModo = 'arena'; // 'arena' | 'folha' | 'gab'
  var gPool = DADOS.gincana.slice();
  var gIdx = 0;
  var gRevelada = false;
  var gMarcada = -1;
  var gVistas = {};
  var gGabVisivel = false;
  var gTempoTotal = 30;
  var gTempoRest = 30;
  var gTimerInt = null;
  var gTimerRodando = false;

  function embaralhar(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function aplicarFiltro(val) {
    pararTimerG();
    if (val === 'todas') {
      gPool = DADOS.gincana.slice();
    } else if (val === 'exp10') {
      gPool = embaralhar(DADOS.gincana).slice(0, 10);
    } else if (val === 'exp15') {
      gPool = embaralhar(DADOS.gincana).slice(0, 15);
    } else if (val === 'exp20') {
      gPool = embaralhar(DADOS.gincana).slice(0, 20);
    } else if (val.indexOf('cat:') === 0) {
      var cat = val.slice(4);
      gPool = DADOS.gincana.filter(function (q) { return q.cat === cat; });
    }
    if (!gPool.length) gPool = DADOS.gincana.slice();
    gIdx = 0;
    gVistas = {};
    resetarTimerG();
    renderQuestao();
  }

  function atualizarTimerUI() {
    var elV = byId('g-timer-val');
    var elF = byId('g-timer-fill');
    var elT = byId('g-timer-toggle');
    if (gTempoTotal === 0) {
      elV.textContent = 'Livre';
      elV.classList.remove('alerta');
      elF.style.width = '100%';
      elT.disabled = true;
      elT.textContent = '—';
      return;
    }
    elT.disabled = false;
    elV.textContent = gTempoRest + 's';
    elV.classList.toggle('alerta', gTempoRest <= 5);
    elF.style.width = Math.max(0, Math.round((gTempoRest / gTempoTotal) * 100)) + '%';
    elT.textContent = gTimerRodando ? '⏸ Pausar' : '▶ Iniciar';
  }
  function pararTimerG() {
    clearInterval(gTimerInt);
    gTimerRodando = false;
    atualizarTimerUI();
  }
  function resetarTimerG() {
    pararTimerG();
    gTempoRest = gTempoTotal;
    atualizarTimerUI();
  }
  function alternarTimerG() {
    if (gTempoTotal === 0) return;
    if (gTimerRodando) {
      pararTimerG();
    } else {
      if (gTempoRest <= 0) gTempoRest = gTempoTotal;
      gTimerRodando = true;
      atualizarTimerUI();
      gTimerInt = setInterval(function () {
        gTempoRest--;
        if (gTempoRest <= 5 && gTempoRest > 0) somTick();
        if (gTempoRest <= 0) {
          gTempoRest = 0;
          pararTimerG();
          somFimTempo();
        }
        atualizarTimerUI();
      }, 1000);
    }
  }

  function renderQuestao() {
    var q = gPool[gIdx];
    if (!q) return;
    gRevelada = false;
    gMarcada = -1;
    resetarTimerG();

    byId('g-q-num').textContent = 'Questão #' + q.n + ' (' + (gIdx + 1) + ' / ' + gPool.length + ')';
    byId('g-q-cat').textContent = q.cat;
    byId('g-q-texto').innerHTML = q.qHtml || esc(q.q);

    var opsEl = byId('g-ops-grid');
    opsEl.innerHTML = q.ops.map(function (op, idx) {
      return '<button type="button" class="ai-op-btn" data-op="' + idx + '">' +
        '<span class="ai-op-letra">' + LETRAS[idx] + '</span>' +
        '<span>' + esc(op) + '</span>' +
      '</button>';
    }).join('');
    opsEl.querySelectorAll('[data-op]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (gRevelada) return;
        gMarcada = Number(btn.getAttribute('data-op'));
        revelarResposta();
      });
    });

    byId('g-q-nota').style.display = 'none';
    byId('g-q-nota-imgs').style.display = 'none';
    byId('g-q-nota-imgs').innerHTML = '';

    // Mini mapa de questões
    var strip = byId('g-mapa-strip');
    strip.innerHTML = gPool.map(function (item, idx) {
      var cls = 'ai-mq-dot' + (idx === gIdx ? ' atual' : (gVistas[item.n] ? ' vista' : ''));
      return '<button type="button" class="' + cls + '" data-goto="' + idx + '">' + item.n + '</button>';
    }).join('');
    strip.querySelectorAll('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () {
        gIdx = Number(b.getAttribute('data-goto'));
        renderQuestao();
      });
    });
  }

  function revelarResposta() {
    var q = gPool[gIdx];
    if (!q || gRevelada) return;
    gRevelada = true;
    gVistas[q.n] = true;
    pararTimerG();

    var btns = byId('g-ops-grid').querySelectorAll('.ai-op-btn');
    btns.forEach(function (b, i) {
      if (i === q.correta) b.classList.add('correta');
      else if (i === gMarcada) b.classList.add('errada-marcada');
    });

    var nota = byId('g-q-nota');
    byId('g-q-nota-texto').innerHTML = '✅ <strong>Resposta: ' + LETRAS[q.correta].toUpperCase() + ')</strong> ' + esc(q.ops[q.correta]) +
      (q.nota ? '<br /><span style="font-weight:600;color:#ecfdf5;">' + esc(q.nota) + '</span>' : '');
    nota.style.display = 'flex';

    var imgBox = byId('g-q-nota-imgs');
    if (q.imagensResposta && q.imagensResposta.length) {
      imgBox.innerHTML = q.imagensResposta.map(function (im, i) {
        return '<img class="dog-' + (i + 1) + '" src="' + im.src + '" alt="' + esc(im.alt) + '" />';
      }).join('');
      imgBox.style.display = 'flex';
    } else {
      imgBox.style.display = 'none';
    }

    if (gMarcada === -1 || gMarcada === q.correta) somAcerto();
    else tocarTom(260, 0.22, 'sawtooth', 0.05);

    // Atualiza cor na tira de questões
    var dot = byId('g-mapa-strip').querySelector('[data-goto="' + gIdx + '"]');
    if (dot) dot.classList.add('vista');
  }

  function renderGabarito() {
    var grid = byId('g-gabarito-grid');
    if (!grid) return;
    grid.innerHTML = DADOS.gincana.map(function (q, idx) {
      return '<button type="button" class="ai-gab-cel' + (gGabVisivel ? '' : ' oculto') + '" data-gab-q="' + idx + '">' +
        '<span class="n">#' + q.n + '</span>' +
        '<span class="r">' + (gGabVisivel ? LETRAS[q.correta] : '?') + '</span>' +
      '</button>';
    }).join('');
    grid.querySelectorAll('[data-gab-q]').forEach(function (b) {
      b.addEventListener('click', function () {
        var origIdx = Number(b.getAttribute('data-gab-q'));
        gPool = DADOS.gincana.slice();
        byId('g-filtro').value = 'todas';
        gIdx = origIdx;
        trocarModoGincana('folha');
        renderQuestao();
        revelarResposta();
      });
    });
  }

  function trocarModoGincana(modo) {
    gModo = modo;
    byId('g-modo-arena').classList.toggle('ativo', modo === 'arena');
    byId('g-modo-folha').classList.toggle('ativo', modo === 'folha');
    byId('g-modo-gab').classList.toggle('ativo', modo === 'gab');

    var areaQ = byId('g-area-questao');
    var areaG = byId('g-area-gabarito');
    var placar = byId('g-placar-box');

    if (modo === 'gab') {
      pararTimerG();
      areaQ.style.display = 'none';
      areaG.style.display = 'flex';
      renderGabarito();
    } else {
      areaG.style.display = 'none';
      areaQ.style.display = 'grid';
      areaQ.classList.toggle('sem-placar', modo === 'folha');
      placar.style.display = modo === 'arena' ? 'flex' : 'none';
    }
  }

  function renderPlacar() {
    var lista = byId('g-placar-lista');
    if (!lista) return;
    lista.innerHTML = estado.equipes.map(function (eq, idx) {
      return '<div class="ai-equipe-card">' +
        '<div class="ai-equipe-topo">' +
          '<input type="text" class="ai-equipe-nome" data-eq-nome="' + idx + '" value="' + esc(eq.nome) + '" maxlength="20" />' +
          '<span class="ai-equipe-pts" id="eq-pts-' + idx + '">' + eq.pts + '</span>' +
        '</div>' +
        '<div class="ai-equipe-btns">' +
          '<button type="button" class="ai-pts-btn p100" data-eq-idx="' + idx + '" data-delta="100">+100</button>' +
          '<button type="button" class="ai-pts-btn" data-eq-idx="' + idx + '" data-delta="50">+50</button>' +
          '<button type="button" class="ai-pts-btn menos" data-eq-idx="' + idx + '" data-delta="-50">−50</button>' +
        '</div>' +
      '</div>';
    }).join('');

    lista.querySelectorAll('[data-eq-nome]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var i = Number(inp.getAttribute('data-eq-nome'));
        estado.equipes[i].nome = inp.value.trim() || ('Equipe ' + (i + 1));
        salvarEstado(estado);
      });
    });
    lista.querySelectorAll('[data-delta]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-eq-idx'));
        var d = Number(btn.getAttribute('data-delta'));
        estado.equipes[i].pts += d;
        byId('eq-pts-' + i).textContent = estado.equipes[i].pts;
        salvarEstado(estado);
        tocarTom(d > 0 ? 587 : 260, 0.09, 'triangle', 0.06);
      });
    });
  }

  function sortearProxima() {
    var naoVistas = [];
    gPool.forEach(function (q, i) { if (!gVistas[q.n] && i !== gIdx) naoVistas.push(i); });
    if (naoVistas.length) {
      gIdx = naoVistas[Math.floor(Math.random() * naoVistas.length)];
    } else {
      gIdx = Math.floor(Math.random() * gPool.length);
    }
    renderQuestao();
  }

  byId('g-modo-arena').addEventListener('click', function () { trocarModoGincana('arena'); });
  byId('g-modo-folha').addEventListener('click', function () { trocarModoGincana('folha'); });
  byId('g-modo-gab').addEventListener('click', function () { trocarModoGincana('gab'); });
  byId('g-filtro').addEventListener('change', function (e) { aplicarFiltro(e.target.value); });
  byId('g-tempo-sel').addEventListener('change', function (e) {
    gTempoTotal = Number(e.target.value);
    resetarTimerG();
  });
  byId('g-btn-som').addEventListener('click', function () {
    somAtivo = !somAtivo;
    byId('g-btn-som').textContent = somAtivo ? '🔊 Som' : '🔇 Mudo';
    if (somAtivo) tocarTom(660, 0.14, 'triangle', 0.22);
  });
  byId('g-timer-toggle').addEventListener('click', alternarTimerG);
  byId('g-timer-reset').addEventListener('click', resetarTimerG);
  byId('g-btn-ant').addEventListener('click', function () {
    if (gIdx > 0) { gIdx--; renderQuestao(); }
  });
  byId('g-btn-prox').addEventListener('click', function () {
    if (gIdx < gPool.length - 1) { gIdx++; renderQuestao(); }
  });
  byId('g-btn-sortear').addEventListener('click', sortearProxima);
  byId('g-btn-revelar').addEventListener('click', revelarResposta);
  byId('g-gab-mostrar-tudo').addEventListener('click', function () { gGabVisivel = true; renderGabarito(); });
  byId('g-gab-ocultar-tudo').addEventListener('click', function () { gGabVisivel = false; renderGabarito(); });

  byId('g-eq-add').addEventListener('click', function () {
    if (estado.equipes.length >= 6) return;
    var nomes = ['Alfa', 'Beta', 'Gama', 'Delta', 'Épsilon', 'Zeta'];
    estado.equipes.push({ nome: 'Equipe ' + (nomes[estado.equipes.length] || (estado.equipes.length + 1)), pts: 0 });
    salvarEstado(estado);
    renderPlacar();
  });
  byId('g-eq-rem').addEventListener('click', function () {
    if (estado.equipes.length <= 2) return;
    estado.equipes.pop();
    salvarEstado(estado);
    renderPlacar();
  });
  byId('g-btn-zerar-placar').addEventListener('click', function () {
    estado.equipes.forEach(function (eq) { eq.pts = 0; });
    salvarEstado(estado);
    renderPlacar();
  });

  // Modal Pódio
  byId('g-btn-podio').addEventListener('click', function () {
    var ord = estado.equipes.slice().sort(function (a, b) { return b.pts - a.pts; });
    var medalhas = ['🥇', '🥈', '🥉', '4º', '5º', '6º'];
    byId('ai-podio-lista').innerHTML = ord.map(function (eq, i) {
      return '<div class="ai-podio-item' + (i === 0 ? ' primeiro' : '') + '">' +
        '<span>' + medalhas[i] + ' ' + esc(eq.nome) + '</span>' +
        '<span>' + eq.pts + ' pts</span>' +
      '</div>';
    }).join('');
    byId('ai-modal-podio').classList.add('aberto');
    somAcerto();
    if (window.CMAT_PITCH && window.CMAT_PITCH.confetes) window.CMAT_PITCH.confetes(120);
  });
  byId('btn-podio-fechar').addEventListener('click', function () { byId('ai-modal-podio').classList.remove('aberto'); });
  byId('btn-podio-confete').addEventListener('click', function () {
    if (window.CMAT_PITCH && window.CMAT_PITCH.confetes) window.CMAT_PITCH.confetes(120);
  });
  byId('btn-mais-confetes').addEventListener('click', function () {
    somAcerto();
    if (window.CMAT_PITCH && window.CMAT_PITCH.confetes) window.CMAT_PITCH.confetes(120);
  });

  // Atalhos internos da Gincana em fase de captura (Espaço = próxima questão!)
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    var slideG = byId('slide-gincana');
    if (!slideG || !slideG.classList.contains('ativa')) return;
    if (e.key === ' ' && gModo !== 'gab') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (gIdx < gPool.length - 1) {
        gIdx++;
        renderQuestao();
        tocarTom(520, 0.08, 'triangle', 0.14);
      } else {
        tocarTom(780, 0.14, 'triangle', 0.16);
      }
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      e.stopImmediatePropagation();
      revelarResposta();
    } else if (e.key === 'c' || e.key === 'C') {
      e.preventDefault();
      e.stopImmediatePropagation();
      alternarTimerG();
    } else if (e.key === 's' || e.key === 'S') {
      e.preventDefault();
      e.stopImmediatePropagation();
      sortearProxima();
    }
  }, true);

  /* ==================== INICIALIZAÇÃO ==================== */
  renderPistasProf();
  renderContadores();
  renderTermometro();
  renderTurmaTabs();
  renderHorario();
  renderStatsMaterial();
  renderLivros();
  atualizarMedia();
  renderCartasCondutas('ai-grid-cond-prof', DADOS.condutasProfessor, estado.extrasProf, '');
  renderCartasCondutas('ai-grid-cond-alunos', DADOS.condutasEstudantes, estado.extrasAlunos, 'estudante');
  configurarVirarTodas('btn-virar-prof', 'ai-grid-cond-prof');
  configurarVirarTodas('btn-virar-alunos', 'ai-grid-cond-alunos');
  renderContrato();
  renderPlacar();
  renderQuestao();
  renderGabarito();
})();
