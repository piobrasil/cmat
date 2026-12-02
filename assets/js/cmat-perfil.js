/* =========================================================================
   CMAT — Sistema de Perfil, Codinome Seguro, Skins, Passaporte e Ranking TOP 5
   100% Offline (localStorage) + gancho opcional para sincronização remota
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CHAVE_PERFIL = 'cmat_perfil_v1';
  var CHAVE_RANKINGS = 'cmat_rankings_v1';
  var URL_RANKING_REMOTO = ''; // Opcional: URL /exec de scripts/apps-script-ranking.gs

  var TITULOS = [
    'Explorador', 'Piloto', 'Mestre', 'Guardião', 'Estrategista', 'Navegador',
    'Pioneiro', 'Viajante', 'Engenheiro', 'Alquimista', 'Sentinela', 'Cientista'
  ];

  var SOBRENOMES = [
    'de Pitágoras', 'da Parábola', 'Áureo', 'do Vetor', 'Estelar', 'de Tales',
    'dos Reais', 'da Potência', 'do Radiano', 'do Infinito', 'de Euclides', 'da Órbita'
  ];

  var TURMAS = ['9º 1', '9º 2'];

  var CORES = [
    { id: 'ciano', nome: 'Ciano', hex: '#22d3ee' },
    { id: 'esmeralda', nome: 'Esmeralda', hex: '#34d399' },
    { id: 'violeta', nome: 'Violeta', hex: '#a78bfa' },
    { id: 'ouro', nome: 'Ouro', hex: '#fbbf24' },
    { id: 'coral', nome: 'Coral', hex: '#fb7185' }
  ];

  var SKINS = [
    { id: 'robo', nome: 'Robô Geo', requisito: null },
    { id: 'astro', nome: 'Astronauta Pi', requisito: null },
    { id: 'coruja', nome: 'Coruja Lógica', requisito: null },
    { id: 'raposa', nome: 'Raposa Áurea', requisito: null },
    { id: 'nave', nome: 'Nave Vetor', requisito: null },
    { id: 'gato', nome: 'Gato Cartesiano', requisito: null },
    { id: 'dragao', nome: 'Dragão Fractal', requisito: '3 estrelas acumuladas' },
    { id: 'fenix', nome: 'Fênix Quântica', requisito: '8/8 ou 2 atividades' }
  ];

  function perfilPadrao() {
    return {
      t: 0,
      s: 6,
      turma: '9º 1',
      skin: 'astro',
      cor: '#22d3ee',
      progresso: {} // { atividadeId: { estrelas, melhorPts, melhorAcertos, total } }
    };
  }

  function lerJSON(chave, fallback) {
    try {
      var raw = window.localStorage ? window.localStorage.getItem(chave) : null;
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function salvarJSON(chave, valor) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(chave, JSON.stringify(valor));
      }
    } catch (e) {}
  }

  function sanitizarPerfil(p) {
    var base = perfilPadrao();
    if (!p || typeof p !== 'object') return base;
    var t = parseInt(p.t, 10);
    var s = parseInt(p.s, 10);
    base.t = (!isNaN(t) && t >= 0 && t < TITULOS.length) ? t : 0;
    base.s = (!isNaN(s) && s >= 0 && s < SOBRENOMES.length) ? s : 0;
    base.turma = TURMAS.indexOf(p.turma) !== -1 ? p.turma : '9º 1';
    base.cor = CORES.some(function (c) { return c.hex === p.cor; }) ? p.cor : '#22d3ee';
    base.progresso = (p.progresso && typeof p.progresso === 'object') ? p.progresso : {};
    var skinValida = SKINS.some(function (sk) { return sk.id === p.skin; });
    base.skin = skinValida ? p.skin : 'astro';
    if (!skinDesbloqueada(base.skin, base)) {
      base.skin = 'astro';
    }
    return base;
  }

  function carregarPerfil() {
    return sanitizarPerfil(lerJSON(CHAVE_PERFIL, null));
  }

  function salvarPerfil(p) {
    var limpo = sanitizarPerfil(p);
    salvarJSON(CHAVE_PERFIL, limpo);
    atualizarBotaoTopo(limpo);
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('cmat:perfil-atualizado', { detail: limpo }));
    }
    return limpo;
  }

  function getCodinome(p) {
    var perfil = p || carregarPerfil();
    return TITULOS[perfil.t] + ' ' + SOBRENOMES[perfil.s];
  }

  function totalEstrelas(p) {
    var perfil = p || carregarPerfil();
    var soma = 0;
    Object.keys(perfil.progresso || {}).forEach(function (k) {
      soma += Number((perfil.progresso[k] && perfil.progresso[k].estrelas) || 0);
    });
    return soma;
  }

  function skinDesbloqueada(skinId, p) {
    var perfil = p || carregarPerfil();
    if (skinId === 'dragao') {
      return totalEstrelas(perfil) >= 3;
    }
    if (skinId === 'fenix') {
      var chaves = Object.keys(perfil.progresso || {});
      if (chaves.length >= 2) return true;
      return chaves.some(function (k) {
        var pr = perfil.progresso[k];
        return pr && pr.total && pr.melhorAcertos >= pr.total;
      });
    }
    return true;
  }

  /* ---------- Desenho de Avatar em SVG ---------- */
  function svgAvatar(skinId, corHex, tamanho) {
    var sz = tamanho || 24;
    var c = corHex || '#22d3ee';
    var corpo = '';
    if (skinId === 'robo') {
      corpo =
        '<rect x="7" y="9" width="18" height="16" rx="4" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<line x1="16" y1="4" x2="16" y2="9" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="16" cy="4" r="2" fill="' + c + '"/>' +
        '<circle cx="12" cy="16" r="2" fill="' + c + '"/>' +
        '<circle cx="20" cy="16" r="2" fill="' + c + '"/>' +
        '<rect x="11" y="20" width="10" height="2" rx="1" fill="#e2e8f0"/>';
    } else if (skinId === 'coruja') {
      corpo =
        '<circle cx="16" cy="17" r="10" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<polygon points="8,10 11,5 13,10" fill="' + c + '"/>' +
        '<polygon points="24,10 21,5 19,10" fill="' + c + '"/>' +
        '<circle cx="12" cy="16" r="2.6" fill="#ffffff"/><circle cx="12" cy="16" r="1.2" fill="#0f172a"/>' +
        '<circle cx="20" cy="16" r="2.6" fill="#ffffff"/><circle cx="20" cy="16" r="1.2" fill="#0f172a"/>' +
        '<polygon points="16,18 14,21 18,21" fill="#fbbf24"/>';
    } else if (skinId === 'raposa') {
      corpo =
        '<polygon points="7,7 13,12 9,16" fill="' + c + '"/>' +
        '<polygon points="25,7 19,12 23,16" fill="' + c + '"/>' +
        '<polygon points="7,14 25,14 16,26" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="13" cy="17" r="1.5" fill="#ffffff"/><circle cx="19" cy="17" r="1.5" fill="#ffffff"/>' +
        '<circle cx="16" cy="23" r="1.8" fill="' + c + '"/>';
    } else if (skinId === 'nave') {
      corpo =
        '<polygon points="16,4 26,22 16,18 6,22" fill="#1e293b" stroke="' + c + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="16" cy="13" r="2.6" fill="' + c + '"/>' +
        '<polygon points="13,22 16,28 19,22" fill="#fbbf24"/>';
    } else if (skinId === 'gato') {
      corpo =
        '<polygon points="8,14 9,6 14,11" fill="#1e293b" stroke="' + c + '" stroke-width="1.8"/>' +
        '<polygon points="24,14 23,6 18,11" fill="#1e293b" stroke="' + c + '" stroke-width="1.8"/>' +
        '<circle cx="16" cy="18" r="9" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="12.5" cy="17" r="1.7" fill="' + c + '"/><circle cx="19.5" cy="17" r="1.7" fill="' + c + '"/>' +
        '<path d="M14 21 Q16 23 18 21" fill="none" stroke="#f8fafc" stroke-width="1.6"/>';
    } else if (skinId === 'dragao') {
      corpo =
        '<polygon points="6,11 12,15 9,20" fill="#fbbf24"/>' +
        '<polygon points="26,11 20,15 23,20" fill="#fbbf24"/>' +
        '<polygon points="16,5 25,15 21,26 11,26 7,15" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<circle cx="12.5" cy="16" r="1.8" fill="#fbbf24"/><circle cx="19.5" cy="16" r="1.8" fill="#fbbf24"/>' +
        '<path d="M12 22 L16 20 L20 22" fill="none" stroke="' + c + '" stroke-width="1.8"/>';
    } else if (skinId === 'fenix') {
      corpo =
        '<path d="M6 16 Q10 6 16 11 Q22 6 26 16 Q21 25 16 27 Q11 25 6 16 Z" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<polygon points="16,4 19,10 13,10" fill="#fbbf24"/>' +
        '<circle cx="13" cy="15" r="1.6" fill="' + c + '"/><circle cx="19" cy="15" r="1.6" fill="' + c + '"/>' +
        '<polygon points="16,17 14,20 18,20" fill="#fbbf24"/>';
    } else {
      // astro (padrão)
      corpo =
        '<circle cx="16" cy="16" r="11" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<rect x="9" y="11" width="14" height="9" rx="4" fill="' + c + '" opacity="0.9"/>' +
        '<circle cx="13" cy="15.5" r="1.3" fill="#0f172a"/><circle cx="19" cy="15.5" r="1.3" fill="#0f172a"/>' +
        '<path d="M12 23 L20 23" stroke="#e2e8f0" stroke-width="1.6" stroke-linecap="round"/>';
    }
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 32 32" aria-hidden="true">' + corpo + '</svg>';
  }

  /* ---------- Desenho de Avatar no Canvas 2D ---------- */
  function desenharAvatarCanvas(ctx, x, y, r, skinId, corHex) {
    var c = corHex || '#22d3ee';
    ctx.save();
    ctx.translate(x, y);

    // Aura luminosa
    ctx.beginPath();
    ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.20;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Corpo circular base
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = c;
    ctx.stroke();

    if (skinId === 'nave') {
      ctx.beginPath();
      ctx.moveTo(r * 0.72, 0);
      ctx.lineTo(-r * 0.55, -r * 0.56);
      ctx.lineTo(-r * 0.28, 0);
      ctx.lineTo(-r * 0.55, r * 0.56);
      ctx.closePath();
      ctx.fillStyle = c;
      ctx.fill();
    } else if (skinId === 'robo') {
      ctx.fillStyle = c;
      ctx.fillRect(-r * 0.45, -r * 0.25, r * 0.32, r * 0.28);
      ctx.fillRect(r * 0.12, -r * 0.25, r * 0.32, r * 0.28);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.35, r * 0.32);
      ctx.lineTo(r * 0.35, r * 0.32);
      ctx.stroke();
    } else if (skinId === 'dragao' || skinId === 'fenix') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.78);
      ctx.lineTo(r * 0.26, -r * 0.34);
      ctx.lineTo(-r * 0.26, -r * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(-r * 0.26, -r * 0.04, 3.2, 0, Math.PI * 2);
      ctx.arc(r * 0.26, -r * 0.04, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Visor expressivo (astro / coruja / raposa / gato)
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(-r * 0.54, -r * 0.3, r * 1.08, r * 0.54, 6) : ctx.fillRect(-r * 0.54, -r * 0.3, r * 1.08, r * 0.54);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-r * 0.22, -r * 0.03, 2.5, 0, Math.PI * 2);
      ctx.arc(r * 0.22, -r * 0.03, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- Passaporte CMAT Offline ---------- */
  function paraBase64Url(str) {
    var utf8 = unescape(encodeURIComponent(str));
    return btoa(utf8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function deBase64Url(b64) {
    var pad = b64.replace(/-/g, '+').replace(/_/g, '/');
    while (pad.length % 4) pad += '=';
    return decodeURIComponent(escape(atob(pad)));
  }

  function exportarPassaporte(p) {
    var perfil = p || carregarPerfil();
    var payload = {
      t: perfil.t,
      s: perfil.s,
      u: perfil.turma,
      k: perfil.skin,
      c: perfil.cor,
      p: perfil.progresso
    };
    return 'CMAT-' + paraBase64Url(JSON.stringify(payload));
  }

  function importarPassaporte(codigo) {
    var limpo = String(codigo || '').trim();
    if (!limpo.indexOf('CMAT-') === 0) {
      return { ok: false, erro: 'Código inválido: deve começar com CMAT-.' };
    }
    try {
      var jsonStr = deBase64Url(limpo.slice(5));
      var dados = JSON.parse(jsonStr);
      var novo = salvarPerfil({
        t: dados.t,
        s: dados.s,
        turma: dados.u,
        skin: dados.k,
        cor: dados.c,
        progresso: dados.p
      });
      return { ok: true, perfil: novo };
    } catch (e) {
      return { ok: false, erro: 'Não foi possível ler o código do Passaporte CMAT.' };
    }
  }

  /* ---------- Ranking TOP 5 ---------- */
  function lerRankings() {
    return lerJSON(CHAVE_RANKINGS, {});
  }

  function ordenarRegistros(lista) {
    return (lista || []).slice().sort(function (a, b) {
      if ((b.pontos || 0) !== (a.pontos || 0)) return (b.pontos || 0) - (a.pontos || 0);
      if ((b.acertos || 0) !== (a.acertos || 0)) return (b.acertos || 0) - (a.acertos || 0);
      if ((b.estrelas || 0) !== (a.estrelas || 0)) return (b.estrelas || 0) - (a.estrelas || 0);
      return (b.ts || 0) - (a.ts || 0);
    });
  }

  function registrarPontuacao(atividadeId, dados) {
    var perfil = carregarPerfil();
    var acertos = Number(dados.acertos || 0);
    var total = Number(dados.total || 8);
    var pontos = Math.max(0, Math.round(Number(dados.pontos || 0)));

    var estrelas = 0;
    if (acertos >= total && total > 0) estrelas = 3;
    else if (acertos >= Math.ceil(total * 0.75)) estrelas = 2;
    else if (acertos >= Math.ceil(total * 0.5)) estrelas = 1;

    var antesDragao = skinDesbloqueada('dragao', perfil);
    var antesFenix = skinDesbloqueada('fenix', perfil);

    var atual = perfil.progresso[atividadeId] || { estrelas: 0, melhorPts: 0, melhorAcertos: 0, total: total };
    perfil.progresso[atividadeId] = {
      estrelas: Math.max(atual.estrelas || 0, estrelas),
      melhorPts: Math.max(atual.melhorPts || 0, pontos),
      melhorAcertos: Math.max(atual.melhorAcertos || 0, acertos),
      total: total
    };
    perfil = salvarPerfil(perfil);

    var desbloqueios = [];
    if (!antesDragao && skinDesbloqueada('dragao', perfil)) desbloqueios.push('Dragão Fractal');
    if (!antesFenix && skinDesbloqueada('fenix', perfil)) desbloqueios.push('Fênix Quântica');

    var rankings = lerRankings();
    var lista = Array.isArray(rankings[atividadeId]) ? rankings[atividadeId] : [];
    var meuNome = getCodinome(perfil);
    var registro = {
      nome: meuNome,
      turma: perfil.turma,
      skin: perfil.skin,
      cor: perfil.cor,
      pontos: pontos,
      acertos: acertos,
      total: total,
      estrelas: estrelas,
      ts: Date.now()
    };

    // Deduplicação: mantém apenas o melhor registro de cada aluno (nome + turma)
    var idxExistente = -1;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].nome === meuNome && lista[i].turma === perfil.turma) {
        idxExistente = i;
        break;
      }
    }
    if (idxExistente !== -1) {
      var prev = lista[idxExistente];
      var melhor = {
        nome: meuNome,
        turma: perfil.turma,
        skin: perfil.skin,
        cor: perfil.cor,
        pontos: Math.max(prev.pontos || 0, pontos),
        acertos: Math.max(prev.acertos || 0, acertos),
        total: total,
        estrelas: Math.max(prev.estrelas || 0, estrelas),
        ts: Date.now()
      };
      lista[idxExistente] = melhor;
      registro = melhor;
    } else {
      lista.push(registro);
    }

    rankings[atividadeId] = ordenarRegistros(lista).slice(0, 5);
    salvarJSON(CHAVE_RANKINGS, rankings);

    if (URL_RANKING_REMOTO && typeof fetch === 'function') {
      fetch(URL_RANKING_REMOTO, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ acao: 'registrar', atividade: atividadeId, registro: registro })
      }).catch(function () {});
    }

    return {
      estrelas: estrelas,
      desbloqueios: desbloqueios,
      top5: rankings[atividadeId],
      perfil: perfil
    };
  }

  function obterTop5(atividadeId) {
    var rankings = lerRankings();
    return ordenarRegistros(rankings[atividadeId] || []).slice(0, 5);
  }

  function renderizarTop5(containerEl, atividadeId, opcoes) {
    var el = typeof containerEl === 'string' ? document.getElementById(containerEl) : containerEl;
    if (!el) return;
    var opts = opcoes || {};
    var escuro = opts.tema === 'escuro';
    var lista = obterTop5(atividadeId);
    var perfil = carregarPerfil();
    var meuNome = getCodinome(perfil);

    var medalhas = ['🥇', '🥈', '🥉', '4º', '5º'];
    var itensHtml = '';
    if (!lista.length) {
      itensHtml = '<div style="font-size:0.8rem; opacity:0.78; padding:0.35rem 0;">Nenhum placar registrado ainda. Complete a rodada para inaugurar o pódio!</div>';
    } else {
      lista.forEach(function (item, idx) {
        var ehEu = item.nome === meuNome && item.turma === perfil.turma;
        var estItem = typeof item.estrelas === 'number' ? (' • ' + item.estrelas + '★') : '';
        itensHtml +=
          '<div class="top5-item' + (ehEu ? ' eu' : '') + '">' +
            '<div class="top5-esq">' +
              '<span class="top5-pos">' + medalhas[idx] + '</span>' +
              '<span class="btn-perfil-avatar" style="width:22px; height:22px;">' + svgAvatar(item.skin, item.cor, 20) + '</span>' +
              '<div style="min-width:0;">' +
                '<div class="top5-nome">' + item.nome + '</div>' +
                '<div class="top5-turma">' + item.turma + ' • ' + item.acertos + '/' + item.total + ' acertos' + estItem + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="top5-pts">' + item.pontos + ' pts</div>' +
          '</div>';
      });
    }

    el.innerHTML =
      '<div class="top5-card' + (escuro ? ' escuro' : '') + '">' +
        '<div class="top5-header">' +
          '<span class="top5-titulo">🏆 TOP 5 — ' + (opts.titulo || 'Ranking Local') + '</span>' +
          '<span style="font-size:0.72rem; opacity:0.75;">' + totalEstrelas(perfil) + ' ★ no perfil</span>' +
        '</div>' +
        '<div class="top5-lista">' + itensHtml + '</div>' +
      '</div>';
  }

  /* ---------- UI da Topbar + Modal de Perfil ---------- */
  function atualizarBotaoTopo(p) {
    var btn = document.getElementById('btn-perfil-cmat');
    if (!btn) return;
    var perfil = p || carregarPerfil();
    btn.innerHTML =
      '<span class="btn-perfil-avatar">' + svgAvatar(perfil.skin, perfil.cor, 22) + '</span>' +
      '<span class="btn-perfil-nome">' + getCodinome(perfil) + '</span>' +
      '<span class="btn-perfil-estrelas">' + totalEstrelas(perfil) + ' ★</span>';
  }

  function abrirModalPerfil() {
    var fundo = document.getElementById('modal-perfil-fundo');
    if (!fundo) {
      criarModalPerfil();
      fundo = document.getElementById('modal-perfil-fundo');
    }
    preencherModalPerfil();
    fundo.classList.add('aberto');
  }

  function fecharModalPerfil() {
    var fundo = document.getElementById('modal-perfil-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function preencherModalPerfil() {
    var p = carregarPerfil();
    var selT = document.getElementById('cmat-perfil-t');
    var selS = document.getElementById('cmat-perfil-s');
    var selU = document.getElementById('cmat-perfil-turma');
    var prevAv = document.getElementById('cmat-perfil-preview-av');
    var prevNome = document.getElementById('cmat-perfil-preview-nome');
    var prevSub = document.getElementById('cmat-perfil-preview-sub');

    if (selT) selT.value = String(p.t);
    if (selS) selS.value = String(p.s);
    if (selU) selU.value = p.turma;
    if (prevAv) prevAv.innerHTML = svgAvatar(p.skin, p.cor, 50);
    if (prevNome) prevNome.textContent = getCodinome(p);
    if (prevSub) prevSub.textContent = p.turma + ' • ' + totalEstrelas(p) + ' ★ acumuladas na CMAT';

    document.querySelectorAll('.perfil-skin-btn').forEach(function (btn) {
      var sid = btn.getAttribute('data-skin');
      var lib = skinDesbloqueada(sid, p);
      btn.disabled = !lib;
      btn.classList.toggle('bloqueada', !lib);
      btn.classList.toggle('ativo', p.skin === sid);
      var iconeWrap = btn.querySelector('.skin-svg-wrap');
      if (iconeWrap) iconeWrap.innerHTML = svgAvatar(sid, p.cor, 30);
    });

    document.querySelectorAll('.perfil-cor-btn').forEach(function (btn) {
      btn.classList.toggle('ativo', btn.getAttribute('data-cor') === p.cor);
    });
  }

  function criarModalPerfil() {
    if (document.getElementById('modal-perfil-fundo')) return;
    var fundo = document.createElement('div');
    fundo.id = 'modal-perfil-fundo';
    fundo.className = 'modal-fundo';

    var optT = TITULOS.map(function (t, i) { return '<option value="' + i + '">' + t + '</option>'; }).join('');
    var optS = SOBRENOMES.map(function (s, i) { return '<option value="' + i + '">' + s + '</option>'; }).join('');
    var optU = TURMAS.map(function (u) { return '<option value="' + u + '">' + u + '</option>'; }).join('');
    var skinsHtml = SKINS.map(function (sk) {
      return '<button type="button" class="perfil-skin-btn" data-skin="' + sk.id + '">' +
        '<span class="skin-svg-wrap"></span>' +
        '<span>' + sk.nome + '</span>' +
        (sk.requisito ? '<span style="font-size:0.64rem; color:#b45309;">🔒 ' + sk.requisito + '</span>' : '') +
      '</button>';
    }).join('');
    var coresHtml = CORES.map(function (c) {
      return '<button type="button" class="perfil-cor-btn" data-cor="' + c.hex + '" style="background-color:' + c.hex + ';" title="' + c.nome + '" aria-label="Cor ' + c.nome + '"></button>';
    }).join('');

    fundo.innerHTML =
      '<div id="modal-perfil-caixa" class="modal-caixa perfil-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-perfil">' +
        '<span class="kicker">Identidade do Aluno • CMAT</span>' +
        '<h3 id="titulo-modal-perfil" class="card-title" style="font-size:1.15rem;">Seu Perfil &amp; Evolução</h3>' +
        '<div class="perfil-preview-box">' +
          '<div id="cmat-perfil-preview-av" class="perfil-preview-avatar"></div>' +
          '<div>' +
            '<div id="cmat-perfil-preview-nome" style="font-size:1.05rem; font-weight:800;"></div>' +
            '<div id="cmat-perfil-preview-sub" style="font-size:0.8rem; color:#cbd5e1; margin-top:0.15rem;"></div>' +
          '</div>' +
        '</div>' +
        '<div class="perfil-grid-2">' +
          '<div><label for="cmat-perfil-t" style="font-size:0.78rem; font-weight:700;">Título</label><select id="cmat-perfil-t" class="perfil-select">' + optT + '</select></div>' +
          '<div><label for="cmat-perfil-s" style="font-size:0.78rem; font-weight:700;">Complemento</label><select id="cmat-perfil-s" class="perfil-select">' + optS + '</select></div>' +
        '</div>' +
        '<div style="margin-top:0.65rem;">' +
          '<label for="cmat-perfil-turma" style="font-size:0.78rem; font-weight:700;">Turma</label>' +
          '<select id="cmat-perfil-turma" class="perfil-select">' + optU + '</select>' +
        '</div>' +
        '<div style="margin-top:0.85rem;">' +
          '<div style="font-size:0.78rem; font-weight:700;">Personagem (Skin)</div>' +
          '<div class="perfil-skins-grid">' + skinsHtml + '</div>' +
        '</div>' +
        '<div style="margin-top:0.85rem;">' +
          '<div style="font-size:0.78rem; font-weight:700;">Cor de Destaque</div>' +
          '<div class="perfil-cores-row">' + coresHtml + '</div>' +
        '</div>' +
        '<div class="passaporte-nota">' +
          '<strong>Salvamento automático:</strong> seu codinome, suas estrelas e os personagens desbloqueados ficam gravados neste navegador e são recuperados automaticamente nos próximos acessos.' +
        '</div>' +
        '<div style="display:flex; justify-content:flex-end; margin-top:1rem;">' +
          '<button id="btn-fechar-perfil" type="button" class="btn btn-blue">Concluir</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    fundo.addEventListener('click', fecharModalPerfil);
    document.getElementById('modal-perfil-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-perfil').addEventListener('click', fecharModalPerfil);

    function aplicarSelecoes() {
      var p = carregarPerfil();
      p.t = parseInt(document.getElementById('cmat-perfil-t').value, 10);
      p.s = parseInt(document.getElementById('cmat-perfil-s').value, 10);
      p.turma = document.getElementById('cmat-perfil-turma').value;
      salvarPerfil(p);
      preencherModalPerfil();
    }

    document.getElementById('cmat-perfil-t').addEventListener('change', aplicarSelecoes);
    document.getElementById('cmat-perfil-s').addEventListener('change', aplicarSelecoes);
    document.getElementById('cmat-perfil-turma').addEventListener('change', aplicarSelecoes);

    fundo.querySelectorAll('.perfil-skin-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sid = btn.getAttribute('data-skin');
        var p = carregarPerfil();
        if (!skinDesbloqueada(sid, p)) return;
        p.skin = sid;
        salvarPerfil(p);
        preencherModalPerfil();
      });
    });

    fundo.querySelectorAll('.perfil-cor-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = carregarPerfil();
        p.cor = btn.getAttribute('data-cor');
        salvarPerfil(p);
        preencherModalPerfil();
      });
    });
  }

  function injetarBotaoTopo() {
    var topbar = document.querySelector('.topbar');
    var btnProj = document.getElementById('btn-projetor');
    if (!topbar || document.getElementById('btn-perfil-cmat')) return;
    var btn = document.createElement('button');
    btn.id = 'btn-perfil-cmat';
    btn.type = 'button';
    btn.className = 'btn-perfil-topo';
    btn.title = 'Personalizar codinome, personagem e ver evolução na CMAT';
    btn.addEventListener('click', abrirModalPerfil);
    if (btnProj && btnProj.parentNode === topbar) {
      topbar.insertBefore(btn, btnProj);
    } else {
      topbar.appendChild(btn);
    }
    atualizarBotaoTopo();
  }

  document.addEventListener('DOMContentLoaded', injetarBotaoTopo);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharModalPerfil();
  });

  window.CMAT_PERFIL = {
    TITULOS: TITULOS,
    SOBRENOMES: SOBRENOMES,
    TURMAS: TURMAS,
    CORES: CORES,
    SKINS: SKINS,
    carregarPerfil: carregarPerfil,
    salvarPerfil: salvarPerfil,
    getCodinome: getCodinome,
    totalEstrelas: totalEstrelas,
    skinDesbloqueada: skinDesbloqueada,
    svgAvatar: svgAvatar,
    desenharAvatarCanvas: desenharAvatarCanvas,
    exportarPassaporte: exportarPassaporte,
    importarPassaporte: importarPassaporte,
    registrarPontuacao: registrarPontuacao,
    obterTop5: obterTop5,
    renderizarTop5: renderizarTop5,
    abrirModalPerfil: abrirModalPerfil,
    fecharModalPerfil: fecharModalPerfil
  };
})();
