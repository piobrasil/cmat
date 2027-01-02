/* =========================================================================
   CMAT — Sistema de Perfil, Codinome Seguro, Skins, Passaporte e Ranking TOP 5
   100% Offline (localStorage) + gancho opcional para sincronização remota
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function icoPerfil(nome, sz, cor) {
    var s = sz || 15;
    var st = 'display:inline-block;vertical-align:-0.18em;flex-shrink:0;';
    var p = {
      lock: '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
      key: '<circle cx="7.5" cy="15.5" r="4.5"></circle><path d="m21 2-9.6 9.6"></path><path d="m15.5 7.5 3 3L22 7l-3-3"></path>',
      trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>',
      medal: '<circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>',
      palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>',
      search: '<circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.5" y2="16.5"></line>',
      flask: '<path d="M10 2v7.31"></path><path d="M14 9.3V1.99"></path><path d="M8.5 2h7"></path><path d="M14 9.3a6.5 6.5 0 1 1-4 0"></path>',
      target: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
      compass: '<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>',
      crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"></path>',
      chart: '<path d="M3 3v18h18"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path>'
    };
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="' + (cor || 'currentColor') + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="' + st + '" aria-hidden="true">' + (p[nome] || '') + '</svg>';
  }

  var CHAVE_PERFIL = 'cmat_perfil_v1';
  var CHAVE_RANKINGS = 'cmat_rankings_v1';
  var URL_RANKING_REMOTO = window.CMAT_RANKING_ENDPOINT || 'https://script.google.com/macros/s/AKfycbxJOrE-nq3MlUR53eNN93Fpk2Ugcx4wOF9qla-U-RlNLtGdeqTitemiie6L9mbw30lzkw/exec';
  var cacheSyncRemoto = {}; // { atividadeId: timestampUltimoFetch }

  var TITULOS = [
    'Explorador', 'Piloto', 'Mestre', 'Guardião', 'Estrategista', 'Navegador',
    'Pioneiro', 'Viajante', 'Engenheiro', 'Alquimista', 'Sentinela', 'Cientista'
  ];

  var SOBRENOMES = [
    'de Pitágoras', 'da Parábola', 'Áureo', 'do Vetor', 'Estelar', 'de Tales',
    'dos Reais', 'da Potência', 'do Radiano', 'do Infinito', 'de Euclides', 'da Órbita'
  ];

  // Turmas ativas por série (2027) — lê fonte única window.CMAT_TURMAS_ATIVAS quando disponível.
  var TURMAS_POR_SERIE = (window.CMAT_TURMAS_ATIVAS && window.CMAT_TURMAS_ATIVAS.porSerie) || {
    '9ano': ['9º 1'],
    '8ano': ['8º 1', '8º 2'],
    '7ano': ['7º 1', '7º 2']
  };
  var TODAS_TURMAS_VALIDAS = (window.CMAT_TURMAS_ATIVAS && window.CMAT_TURMAS_ATIVAS.todas) || ['7º 1', '7º 2', '8º 1', '8º 2', '9º 1'];
  var seriePagina = (typeof document !== 'undefined' && document.body && document.body.getAttribute('data-serie')) || '9ano';
  var TURMAS = TURMAS_POR_SERIE[seriePagina] || TURMAS_POR_SERIE['9ano'];
  var TURMA_PADRAO = TURMAS[0];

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
    { id: 'lince', nome: 'Lince Geométrico', requisito: '12 ★ e 2× 8/8', minEstrelas: 12, minPerfeitos: 2 },
    { id: 'dragao', nome: 'Dragão Fractal', requisito: '30 ★ e 6× 8/8', minEstrelas: 30, minPerfeitos: 6 },
    { id: 'coroa', nome: 'Coroa de Euler', requisito: '60 ★ e 12× 8/8', minEstrelas: 60, minPerfeitos: 12 },
    { id: 'fenix', nome: 'Fênix Quântica', requisito: '90 ★ e 20× 8/8', minEstrelas: 90, minPerfeitos: 20 }
  ];

  var REGEX_CHAVE_UNICA = /^CMAT-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
  // Formato amplo para envio ao servidor (permite chaves especiais validadas só no backend)
  var REGEX_CHAVE_ENVIO = /^CMAT-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
  var ALFABETO_CHAVE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var timerSyncPassaporte = null;
  var ultimoStatusSync = 'Modo Treino ativo — vincule sua Chave Oficial CMAT para salvar.';

  /* ---------- Adaptador de Backend (CMAT_BACKEND — pronto p/ sandbox ou Supabase) ---------- */
  var CMAT_BACKEND = {
    endpoint: function () {
      return window.CMAT_RANKING_ENDPOINT || URL_RANKING_REMOTO || '';
    },
    buscarPassaporte: function (chave) {
      var url = this.endpoint();
      if (!url || typeof fetch !== 'function') return Promise.reject(new Error('offline'));
      return fetch(url + '?tipo=passaporte&chave=' + encodeURIComponent(chave)).then(function (r) { return r.json(); });
    },
    salvarPassaporte: function (chave, dados) {
      var url = this.endpoint();
      if (!url || typeof fetch !== 'function') return Promise.reject(new Error('offline'));
      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ tipo: 'salvar_passaporte', chave: chave, dados: dados })
      }).then(function (r) { return r.json(); });
    },
    registrarRanking: function (atividadeId, registro) {
      var url = this.endpoint();
      if (!url || typeof fetch !== 'function') return Promise.reject(new Error('offline'));
      return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ acao: 'registrar', atividade: atividadeId, registro: registro })
      }).then(function (r) { return r.json(); });
    }
  };

  function chaveUnicaValida(ch) {
    return REGEX_CHAVE_ENVIO.test(String(ch || '').trim().toUpperCase());
  }

  function perfilPadrao() {
    return {
      chave: '',
      papel: 'treino', // 'treino' | 'aluno' | 'professor'
      vinculada: false,
      t: 0,
      s: 6,
      turma: TURMA_PADRAO,
      skin: 'astro',
      cor: '#22d3ee',
      progresso: {} // { atividadeId: { estrelas, melhorPts, melhorAcertos, total, tent, prim, ult, tsPrim, tsUlt, n1, n2, n3 } }
    };
  }

  function ehModoTreino(p) {
    var perfil = p || carregarPerfil();
    return !perfil.vinculada || !perfil.chave || perfil.papel === 'treino';
  }

  function ehProfessorPassaporte(p) {
    var perfil = p || carregarPerfil();
    return !!perfil.vinculada && perfil.papel === 'professor';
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
    var chaveLimpa = String(p.chave || '').trim().toUpperCase();
    var vinculada = (p.vinculada === true) && chaveUnicaValida(chaveLimpa);
    base.chave = vinculada ? chaveLimpa : '';
    base.vinculada = vinculada;
    if (vinculada) {
      base.papel = (p.papel === 'professor') ? 'professor' : 'aluno';
    } else {
      base.papel = 'treino';
    }
    var t = parseInt(p.t, 10);
    var s = parseInt(p.s, 10);
    base.t = (!isNaN(t) && t >= 0 && t < TITULOS.length) ? t : 0;
    base.s = (!isNaN(s) && s >= 0 && s < SOBRENOMES.length) ? s : 0;
    base.turma = TODAS_TURMAS_VALIDAS.indexOf(p.turma) !== -1 ? p.turma : TURMA_PADRAO;
    base.cor = CORES.some(function (c) { return c.hex === p.cor; }) ? p.cor : '#22d3ee';
    base.progresso = (p.progresso && typeof p.progresso === 'object') ? p.progresso : {};
    delete base.progresso['undefined'];
    delete base.progresso['null'];
    delete base.progresso[''];
    var skinValida = SKINS.some(function (sk) { return sk.id === p.skin; });
    base.skin = skinValida ? p.skin : 'astro';
    if (!skinDesbloqueada(base.skin, base)) {
      base.skin = 'astro';
    }
    return base;
  }

  function carregarPerfil() {
    var raw = lerJSON(CHAVE_PERFIL, null);
    var limpo = sanitizarPerfil(raw);
    if (!raw || (raw.chave && !limpo.vinculada)) {
      salvarJSON(CHAVE_PERFIL, limpo);
    }
    return limpo;
  }

  function salvarPerfil(p, opcoes) {
    var limpo = sanitizarPerfil(p);
    salvarJSON(CHAVE_PERFIL, limpo);
    atualizarBotaoTopo(limpo);
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('cmat:perfil-atualizado', { detail: limpo }));
    }
    if ((!opcoes || !opcoes.semSync) && limpo.vinculada && limpo.chave) {
      agendarSyncPassaporte(900);
    }
    return limpo;
  }

  function getCodinome(p) {
    var perfil = p || carregarPerfil();
    return TITULOS[perfil.t] + ' ' + SOBRENOMES[perfil.s];
  }

  function chaveProgressoValida(k) {
    return !!k && k !== 'undefined' && k !== 'null';
  }

  function totalEstrelas(p) {
    var perfil = p || carregarPerfil();
    var soma = 0;
    Object.keys(perfil.progresso || {}).forEach(function (k) {
      if (!chaveProgressoValida(k)) return;
      soma += Number((perfil.progresso[k] && perfil.progresso[k].estrelas) || 0);
    });
    return soma;
  }

  function totalDesafiosPerfeitos(p) {
    var perfil = p || carregarPerfil();
    var count = 0;
    Object.keys(perfil.progresso || {}).forEach(function (k) {
      if (!chaveProgressoValida(k)) return;
      var pr = perfil.progresso[k];
      if (pr && Number(pr.total) >= 8 && Number(pr.melhorAcertos) >= Number(pr.total)) {
        count += 1;
      }
    });
    return count;
  }

  function limitePontosAtividade(atividadeId) {
    var id = String(atividadeId || '').trim();
    if (id === 'jogo-grupo-02') return 9000;
    if (/^jogo-grupo-0[13456]$/.test(id)) return 5100;
    if (/^jogo-grupo-(0[789]|1[012])$/.test(id)) return 3600;
    return 1850;
  }

  function calcularEstrelas(acertos, total) {
    if (total <= 0) return 0;
    if (acertos >= total) return 3;
    if (acertos >= Math.ceil(total * 0.75)) return 2;
    if (acertos >= Math.ceil(total * 0.5)) return 1;
    return 0;
  }

  function skinDesbloqueada(skinId, p) {
    var perfil = p || carregarPerfil();
    if (skinId === 'lince') {
      return totalEstrelas(perfil) >= 12 && totalDesafiosPerfeitos(perfil) >= 2;
    }
    if (skinId === 'dragao') {
      return totalEstrelas(perfil) >= 30 && totalDesafiosPerfeitos(perfil) >= 6;
    }
    if (skinId === 'coroa') {
      return totalEstrelas(perfil) >= 60 && totalDesafiosPerfeitos(perfil) >= 12;
    }
    if (skinId === 'fenix') {
      return totalEstrelas(perfil) >= 90 && totalDesafiosPerfeitos(perfil) >= 20;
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
    } else if (skinId === 'lince') {
      corpo =
        '<polygon points="7,12 10,4 14,10" fill="' + c + '"/>' +
        '<polygon points="25,12 22,4 18,10" fill="' + c + '"/>' +
        '<polygon points="16,9 26,16 21,26 11,26 6,16" fill="#1e293b" stroke="' + c + '" stroke-width="2"/>' +
        '<polygon points="10,16 14,15 13,18" fill="#fbbf24"/>' +
        '<polygon points="22,16 18,15 19,18" fill="#fbbf24"/>' +
        '<polygon points="16,19 14,22 18,22" fill="' + c + '"/>';
    } else if (skinId === 'coroa') {
      corpo =
        '<polygon points="6,23 7,10 12,15 16,6 20,15 25,10 26,23" fill="#1e293b" stroke="#fbbf24" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="16" cy="6" r="2" fill="' + c + '"/>' +
        '<circle cx="12" cy="19" r="1.6" fill="' + c + '"/><circle cx="20" cy="19" r="1.6" fill="' + c + '"/>' +
        '<rect x="7" y="23" width="18" height="3" rx="1.5" fill="#fbbf24"/>';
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
    } else if (skinId === 'dragao' || skinId === 'fenix' || skinId === 'lince' || skinId === 'coroa') {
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

  /* ---------- Passaporte CMAT Offline (v2: Perfil + Atividades + Easter Eggs + Campanhas + Caderno de Erros) ---------- */
  var CHAVES_BACKUP_EXTRAS = [
    'cmat_easter_eggs_v1',
    'cmat_easter_eggs_8ano_v1',
    'cmat_easter_eggs_7ano_v1',
    'cmat_sinal_fantasma_v1',
    'cmat_vila_brisa_v1',
    'cmat_arquivo9_v1',
    'cmat_caderno_erros_7ano_v1',
    'cmat_caderno_erros_8ano_v1',
    'cmat_caderno_erros_9ano_v1',
    'cmat_arena_historico_v1'
  ];

  function paraBase64Url(str) {
    var utf8 = unescape(encodeURIComponent(str));
    return btoa(utf8).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function deBase64Url(b64) {
    var pad = b64.replace(/-/g, '+').replace(/_/g, '/');
    while (pad.length % 4) pad += '=';
    return decodeURIComponent(escape(atob(pad)));
  }

  function lerExtrasBackup() {
    var extras = {};
    try {
      if (!window.localStorage) return extras;
      CHAVES_BACKUP_EXTRAS.forEach(function (chave) {
        var raw = window.localStorage.getItem(chave);
        if (raw) {
          extras[chave] = JSON.parse(raw);
        }
      });
    } catch (e) {}
    return extras;
  }

  function atualizarLabelSyncNuvem(msg, tipo) {
    ultimoStatusSync = msg;
    var el = typeof document !== 'undefined' ? document.getElementById('cmat-passaporte-status') : null;
    if (el) {
      el.textContent = msg;
      el.className = 'passaporte-status ' + (tipo || '');
    }
  }

  function montarPacotePassaporte(p) {
    var perfil = p || carregarPerfil();
    return {
      v: 2,
      t: perfil.t,
      s: perfil.s,
      u: perfil.turma,
      k: perfil.skin,
      c: perfil.cor,
      p: perfil.progresso,
      e: lerExtrasBackup()
    };
  }

  function sincronizarPassaporteNuvem(cb) {
    var perfil = carregarPerfil();
    if (ehModoTreino(perfil)) {
      atualizarLabelSyncNuvem('Modo Treino: nada foi salvo na nuvem. Vincule sua Chave Oficial CMAT.', 'aviso');
      if (cb) cb({ ok: false, modoTreino: true, erro: 'Modo Treino ativo.' });
      return;
    }
    if (!CMAT_BACKEND.endpoint() || typeof fetch !== 'function') {
      atualizarLabelSyncNuvem('Salvo neste aparelho (offline).', '');
      if (cb) cb({ ok: false, erro: 'Sem conexão.' });
      return;
    }
    var pacote = montarPacotePassaporte(perfil);
    atualizarLabelSyncNuvem('Sincronizando com a nuvem…', '');
    CMAT_BACKEND.salvarPassaporte(perfil.chave, pacote)
      .then(function (res) {
        if (res && res.ok) {
          if (res.papel && res.papel !== perfil.papel) {
            perfil.papel = res.papel === 'professor' ? 'professor' : 'aluno';
            salvarJSON(CHAVE_PERFIL, perfil);
            atualizarBotaoTopo(perfil);
          }
          var msg = res.papel === 'professor'
            ? '✓ Passaporte do Professor sincronizado (fora do ranking dos alunos).'
            : '✓ Sincronizado na nuvem! Use sempre esta mesma chave.';
          atualizarLabelSyncNuvem(msg, 'ok');
          if (cb) cb(res);
        } else if (res && (res.codigo === 'NAO_EMITIDA' || res.codigo === 'BLOQUEADA')) {
          atualizarLabelSyncNuvem(res.erro || 'Chave não autorizada na nuvem.', 'erro');
          if (cb) cb(res);
        } else {
          atualizarLabelSyncNuvem('Salvo neste aparelho — sincronizará depois.', '');
          if (cb) cb(res || { ok: false });
        }
      })
      .catch(function () {
        atualizarLabelSyncNuvem('Salvo neste aparelho (sem conexão no momento).', '');
        if (cb) cb({ ok: false, erro: 'Sem conexão.' });
      });
  }

  function agendarSyncPassaporte(atrasoMs) {
    var perfil = carregarPerfil();
    if (ehModoTreino(perfil)) return;
    if (timerSyncPassaporte) clearTimeout(timerSyncPassaporte);
    timerSyncPassaporte = setTimeout(function () {
      timerSyncPassaporte = null;
      sincronizarPassaporteNuvem();
    }, atrasoMs || 1200);
  }

  function mesclarProgressoLocalComNuvem(nuvemP, localP) {
    var out = {};
    var a = (nuvemP && typeof nuvemP === 'object') ? nuvemP : {};
    var b = (localP && typeof localP === 'object') ? localP : {};
    Object.keys(a).concat(Object.keys(b)).forEach(function (id) {
      if (!chaveProgressoValida(id) || out[id]) return;
      var ra = a[id];
      var rb = b[id];
      if (ra && !rb) { out[id] = ra; return; }
      if (!ra && rb) { out[id] = rb; return; }
      var total = Math.max(Number(ra.total || 8), Number(rb.total || 8));
      var melhorAcertos = Math.min(total, Math.max(Number(ra.melhorAcertos || 0), Number(rb.melhorAcertos || 0)));
      var item = {
        estrelas: Math.max(Number(ra.estrelas || 0), Number(rb.estrelas || 0)),
        melhorPts: Math.max(Number(ra.melhorPts || 0), Number(rb.melhorPts || 0)),
        melhorAcertos: melhorAcertos,
        total: total
      };
      var tentA = Number(ra.tent || 0), tentB = Number(rb.tent || 0);
      if (tentA || tentB) item.tent = Math.max(tentA, tentB);
      var taP = Number(ra.tsPrim || 0), tbP = Number(rb.tsPrim || 0);
      if (ra.prim !== undefined && rb.prim !== undefined) {
        item.prim = (taP && tbP && tbP < taP) ? rb.prim : ra.prim;
        if (taP || tbP) item.tsPrim = (taP && tbP) ? Math.min(taP, tbP) : (taP || tbP);
      } else if (ra.prim !== undefined) {
        item.prim = ra.prim; if (taP) item.tsPrim = taP;
      } else if (rb.prim !== undefined) {
        item.prim = rb.prim; if (tbP) item.tsPrim = tbP;
      }
      var taU = Number(ra.tsUlt || 0), tbU = Number(rb.tsUlt || 0);
      var rec = tbU >= taU ? rb : ra;
      var ant = tbU >= taU ? ra : rb;
      if (rec.ult !== undefined) item.ult = rec.ult; else if (ant.ult !== undefined) item.ult = ant.ult;
      if (taU || tbU) item.tsUlt = Math.max(taU, tbU);
      ['n1', 'n2', 'n3'].forEach(function (nk) {
        if (Array.isArray(rec[nk])) item[nk] = rec[nk];
        else if (Array.isArray(ant[nk])) item[nk] = ant[nk];
      });
      out[id] = item;
    });
    return out;
  }

  function aplicarDadosPassaporte(chave, papel, d, opcoes) {
    var atual = carregarPerfil();
    var aproveitarLocal = !!(opcoes && opcoes.aproveitarSessaoLocal);
    var progressoFinal = aproveitarLocal
      ? mesclarProgressoLocalComNuvem(d.p, atual.progresso)
      : ((d && d.p && typeof d.p === 'object') ? d.p : {});
    var novo = salvarPerfil({
      chave: chave,
      vinculada: true,
      papel: papel === 'professor' ? 'professor' : 'aluno',
      t: d.t !== undefined ? d.t : atual.t,
      s: d.s !== undefined ? d.s : atual.s,
      turma: d.u || atual.turma,
      skin: d.k || atual.skin,
      cor: d.c || atual.cor,
      progresso: progressoFinal
    }, { semSync: !aproveitarLocal });
    if (d && d.e && typeof d.e === 'object' && window.localStorage) {
      CHAVES_BACKUP_EXTRAS.forEach(function (k) {
        if (d.e[k] && typeof d.e[k] === 'object') {
          if (!aproveitarLocal || !window.localStorage.getItem(k)) {
            try { window.localStorage.setItem(k, JSON.stringify(d.e[k])); } catch (err) {}
          } else {
            try {
              var localExtra = JSON.parse(window.localStorage.getItem(k) || 'null');
              var cloudExtra = d.e[k];
              if (Array.isArray(localExtra) && Array.isArray(cloudExtra)) {
                var vistos = {};
                var uniao = [];
                localExtra.concat(cloudExtra).forEach(function (it) {
                  var sig = (it && it.chave) ? ('c|' + it.chave) : JSON.stringify(it);
                  if (!vistos[sig]) { vistos[sig] = true; uniao.push(it); }
                });
                window.localStorage.setItem(k, JSON.stringify(uniao.slice(0, 40)));
              } else if (localExtra && typeof localExtra === 'object' && !Array.isArray(cloudExtra)) {
                var mesclado = Object.assign({}, cloudExtra, localExtra);
                if (cloudExtra.descobertos && localExtra.descobertos) {
                  mesclado.descobertos = Object.assign({}, cloudExtra.descobertos, localExtra.descobertos);
                }
                if (cloudExtra.treinos && localExtra.treinos) {
                  mesclado.treinos = Object.assign({}, cloudExtra.treinos, localExtra.treinos);
                }
                if (cloudExtra.registros && localExtra.registros) {
                  mesclado.registros = Object.assign({}, cloudExtra.registros, localExtra.registros);
                }
                window.localStorage.setItem(k, JSON.stringify(mesclado));
              }
            } catch (err) {}
          }
        }
      });
    }
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('cmat:easter-egg-atualizado', { detail: { restaurado: true } }));
    }
    return novo;
  }

  function desvincularPassaporte() {
    var limpo = perfilPadrao();
    salvarJSON(CHAVE_PERFIL, limpo);
    atualizarBotaoTopo(limpo);
    atualizarLabelSyncNuvem('Modo Treino ativo — vincule sua Chave Oficial CMAT para salvar.', 'aviso');
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('cmat:perfil-atualizado', { detail: limpo }));
    }
    return limpo;
  }

  function recuperarPassaportePorChave(chaveBruta, cb, opcoes) {
    var chave = String(chaveBruta || '').trim().toUpperCase();
    if (!chaveUnicaValida(chave)) {
      if (cb) cb({ ok: false, erro: 'Formato inválido. Use o padrão CMAT-XXXX-XXXX.' });
      return;
    }
    if (!CMAT_BACKEND.endpoint() || typeof fetch !== 'function') {
      if (cb) cb({ ok: false, erro: 'Sem conexão para validar sua chave agora.' });
      return;
    }
    CMAT_BACKEND.buscarPassaporte(chave)
      .then(function (res) {
        if (!res || !res.ok) {
          if (cb) cb({ ok: false, erro: (res && res.erro) || 'Chave não encontrada.' });
          return;
        }
        var d = res.dados || {};
        var papel = res.papel === 'professor' ? 'professor' : 'aluno';
        var atual = carregarPerfil();
        var qtdLocal = Object.keys(atual.progresso || {}).length;
        // Se estava em Modo Treino com progresso local e o chamador pediu confirmação, devolve pendência
        if (opcoes && opcoes.pedirConfirmacao && ehModoTreino(atual) && qtdLocal > 0) {
          if (cb) {
            cb({
              ok: true,
              precisaConfirmar: true,
              qtdLocal: qtdLocal,
              chave: chave,
              papel: papel,
              dados: d
            });
          }
          return;
        }
        var novo = aplicarDadosPassaporte(chave, papel, d, opcoes);
        if (cb) cb({ ok: true, perfil: novo, papel: papel });
      })
      .catch(function () {
        if (cb) cb({ ok: false, erro: 'Não foi possível conectar. Tente novamente com internet.' });
      });
  }

  function calcularDominioAtividade(item) {
    if (!item || typeof item !== 'object') return 'nao_iniciado';
    var total = Math.max(1, Number(item.total || 8));
    var tent = Number(item.tent || 1);
    var prim = item.prim !== undefined ? Number(item.prim) : Number(item.melhorAcertos || 0);
    var ult = item.ult !== undefined ? Number(item.ult) : Number(item.melhorAcertos || 0);
    var pctPrim = prim / total;
    var pctUlt = ult / total;
    var tsUlt = Number(item.tsUlt || 0);
    var diasSem = tsUlt > 0 ? Math.floor((Math.floor(Date.now() / 1000) - tsUlt) / 86400) : 0;

    if (diasSem > 21 && (pctUlt >= 0.75 || pctPrim >= 0.75)) return 'revisar';
    if (pctPrim >= 0.875 && diasSem <= 21) return 'dominado';
    if (pctUlt >= 0.75 && tent >= 2 && pctPrim >= 0.5) return 'consolidado';
    if (tent >= 2 && (pctPrim < 0.5 || pctUlt < 0.5)) return 'apoio';
    if (pctUlt >= 0.5) return 'praticando';
    return 'apoio';
  }

  function exportarPassaporte(p) {
    return 'CMAT-' + paraBase64Url(JSON.stringify(montarPacotePassaporte(p)));
  }

  function importarPassaporte(codigo) {
    var limpo = String(codigo || '').trim();
    if (limpo.indexOf('CMAT-') !== 0) {
      return { ok: false, erro: 'Código inválido: deve começar com CMAT-.' };
    }
    try {
      var jsonStr = deBase64Url(limpo.slice(5));
      var dados = JSON.parse(jsonStr);
      if (!dados || typeof dados !== 'object') {
        return { ok: false, erro: 'Código do Passaporte CMAT vazio ou corrompido.' };
      }
      var novo = salvarPerfil({
        t: dados.t,
        s: dados.s,
        turma: dados.u,
        skin: dados.k,
        cor: dados.c,
        progresso: dados.p
      });
      var extrasRestaurados = 0;
      if (dados.e && typeof dados.e === 'object' && window.localStorage) {
        CHAVES_BACKUP_EXTRAS.forEach(function (chave) {
          if (dados.e[chave] && typeof dados.e[chave] === 'object') {
            try {
              window.localStorage.setItem(chave, JSON.stringify(dados.e[chave]));
              extrasRestaurados++;
            } catch (err) {}
          }
        });
      }
      if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
        document.dispatchEvent(new CustomEvent('cmat:easter-egg-atualizado', { detail: { restaurado: true } }));
      }
      return { ok: true, perfil: novo, extrasRestaurados: extrasRestaurados };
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
    if (!chaveProgressoValida(atividadeId)) {
      return { estrelas: 0, desbloqueios: [], top5: [], perfil: carregarPerfil() };
    }
    var perfil = carregarPerfil();
    var maxTotalPermitido = String(atividadeId).indexOf('arena-') === 0 ? 60 : 20;
    var total = Math.max(1, Math.min(maxTotalPermitido, Math.round(Number(dados.total || 8))));
    var acertos = Math.max(0, Math.min(total, Math.round(Number(dados.acertos || 0))));
    var pontos = Math.max(0, Math.min(limitePontosAtividade(atividadeId), Math.round(Number(dados.pontos || 0))));

    var estrelas = calcularEstrelas(acertos, total);

    var antesLince = skinDesbloqueada('lince', perfil);
    var antesDragao = skinDesbloqueada('dragao', perfil);
    var antesCoroa = skinDesbloqueada('coroa', perfil);
    var antesFenix = skinDesbloqueada('fenix', perfil);

    var atual = perfil.progresso[atividadeId] || { estrelas: 0, melhorPts: 0, melhorAcertos: 0, total: total };
    var novoRecorde = pontos > (atual.melhorPts || 0) && pontos > 0;
    var agoraSeg = Math.floor(Date.now() / 1000);
    var novoItem = {
      estrelas: Math.max(atual.estrelas || 0, estrelas),
      melhorPts: Math.max(atual.melhorPts || 0, pontos),
      melhorAcertos: Math.max(atual.melhorAcertos || 0, acertos),
      total: total,
      tent: Math.max(0, Number(atual.tent || 0)) + 1,
      prim: atual.prim !== undefined ? atual.prim : acertos,
      ult: acertos,
      tsPrim: Number(atual.tsPrim || 0) > 0 ? Number(atual.tsPrim) : agoraSeg,
      tsUlt: agoraSeg
    };
    if (dados && dados.porNivel && typeof dados.porNivel === 'object') {
      ['n1', 'n2', 'n3'].forEach(function (nk) {
        var par = dados.porNivel[nk];
        if (Array.isArray(par) && par.length >= 2 && Number(par[1]) > 0) {
          novoItem[nk] = [Math.min(Number(par[1]), Math.max(0, Number(par[0]))), Number(par[1])];
        } else if (Array.isArray(atual[nk])) {
          novoItem[nk] = atual[nk];
        }
      });
    } else {
      ['n1', 'n2', 'n3'].forEach(function (nk) {
        if (Array.isArray(atual[nk])) novoItem[nk] = atual[nk];
      });
    }
    perfil.progresso[atividadeId] = novoItem;
    var emTreino = ehModoTreino(perfil);
    var ehProf = ehProfessorPassaporte(perfil);
    perfil = salvarPerfil(perfil);

    var desbloqueios = [];
    if (!antesLince && skinDesbloqueada('lince', perfil)) desbloqueios.push('Lince Geométrico');
    if (!antesDragao && skinDesbloqueada('dragao', perfil)) desbloqueios.push('Dragão Fractal');
    if (!antesCoroa && skinDesbloqueada('coroa', perfil)) desbloqueios.push('Coroa de Euler');
    if (!antesFenix && skinDesbloqueada('fenix', perfil)) desbloqueios.push('Fênix Quântica');

    var rankings = lerRankings();
    var lista = Array.isArray(rankings[atividadeId]) ? rankings[atividadeId] : [];
    var meuNome = getCodinome(perfil);
    var minhaChave = perfil.chave || 'TREINO';

    // Em Modo Treino ou Passaporte do Professor, NÃO grava no ranking local nem remoto
    if (!emTreino && !ehProf) {
      var registro = {
        chaveLocal: minhaChave,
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

      // Deduplicação local por chave única (com fallback por nome + turma para registros antigos)
      var idxExistente = -1;
      for (var i = 0; i < lista.length; i++) {
        if ((lista[i].chaveLocal && lista[i].chaveLocal === minhaChave) ||
            (!lista[i].chaveLocal && lista[i].nome === meuNome && lista[i].turma === perfil.turma)) {
          idxExistente = i;
          break;
        }
      }
      if (idxExistente !== -1) {
        var prev = lista[idxExistente];
        var melhor = {
          chaveLocal: minhaChave,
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

      // Mantém lista geral deduplicada (até 100 alunos) para calcular posição fora do TOP 5
      rankings[atividadeId] = ordenarRegistros(lista).slice(0, 100);
      salvarJSON(CHAVE_RANKINGS, rankings);

      // Salva também nas 5 melhores marcas pessoais deste jogador (por chave única) nesta atividade
      var CHAVE_PESSOAL = 'cmat_meus_top5_v1';
      var pessoais = lerJSON(CHAVE_PESSOAL, {});
      var chaveP = minhaChave + '|' + atividadeId;
      var listaP = Array.isArray(pessoais[chaveP]) ? pessoais[chaveP] : [];
      listaP.push({
        nome: meuNome,
        turma: perfil.turma,
        skin: perfil.skin,
        cor: perfil.cor,
        pontos: pontos,
        acertos: acertos,
        total: total,
        estrelas: estrelas,
        ts: Date.now()
      });
      pessoais[chaveP] = ordenarRegistros(listaP).slice(0, 5);
      salvarJSON(CHAVE_PESSOAL, pessoais);

      if (CMAT_BACKEND.endpoint() && typeof fetch === 'function') {
        var registroRemoto = {
          nome: registro.nome,
          turma: registro.turma,
          skin: registro.skin,
          cor: registro.cor,
          pontos: registro.pontos,
          acertos: registro.acertos,
          total: registro.total,
          chave: perfil.chave
        };
        CMAT_BACKEND.registrarRanking(atividadeId, registroRemoto)
          .then(function (dadosRes) {
            if (dadosRes && dadosRes.ok) {
              mesclarRankingRemoto(atividadeId, dadosRes.geral || dadosRes.top5);
            }
          })
          .catch(function () {});
      }
    }

    if (window.CMAT_CELEBRACOES && typeof window.CMAT_CELEBRACOES.dispararFaixaTela === 'function') {
      if (desbloqueios.length > 0) {
        window.CMAT_CELEBRACOES.dispararFaixaTela({
          quem: 'dupla',
          anim: 'aura',
          banner: '✨ Nova skin desbloqueada: ' + desbloqueios.join(', ') + '!'
        });
      } else if (!dados.silenciarOverlay && estrelas >= 1) {
        if (estrelas === 3) {
          var anims3 = ['aura', 'moonwalk', 'confetes'];
          window.CMAT_CELEBRACOES.dispararFaixaTela({
            quem: 'dupla',
            anim: anims3[Math.floor(Math.random() * anims3.length)],
            banner: '🏆 3 Estrelas! Pontuação lendária: ' + pontos + ' pts!'
          });
        } else if (estrelas === 2 || novoRecorde) {
          window.CMAT_CELEBRACOES.dispararFaixaTela({
            quem: 'aluno',
            anim: novoRecorde ? 'corrida' : 'confetes',
            banner: '🎉 ' + (novoRecorde ? 'Novo recorde! ' : 'Ótima rodada! ') + pontos + ' pts!'
          });
        } else {
          window.CMAT_CELEBRACOES.dispararFaixaTela({
            quem: 'aluno',
            anim: 'pulo',
            banner: '👏 Mandou bem! +' + pontos + ' pts!'
          });
        }
      }
    }

    return {
      estrelas: estrelas,
      desbloqueios: desbloqueios,
      modoTreino: emTreino,
      ignoradoRanking: ehProf,
      top5: (rankings[atividadeId] || []).slice(0, 5),
      perfil: perfil
    };
  }

  function mesclarRankingRemoto(atividadeId, listaRemota) {
    if (!Array.isArray(listaRemota) || !listaRemota.length) return false;
    var rankings = lerRankings();
    var local = Array.isArray(rankings[atividadeId]) ? rankings[atividadeId] : [];
    var mapa = {};
    local.concat(listaRemota).forEach(function (item) {
      if (!item || !item.nome) return;
      var chave = item.nome + '|' + (item.turma || '');
      var prev = mapa[chave];
      if (!prev || (item.pontos || 0) > (prev.pontos || 0) ||
          ((item.pontos || 0) === (prev.pontos || 0) && (item.acertos || 0) > (prev.acertos || 0))) {
        mapa[chave] = item;
      }
    });
    var mesclada = ordenarRegistros(Object.keys(mapa).map(function (k) { return mapa[k]; })).slice(0, 100);
    rankings[atividadeId] = mesclada;
    salvarJSON(CHAVE_RANKINGS, rankings);
    return true;
  }

  function sincronizarRankingRemoto(atividadeId, aoAtualizar) {
    if (!URL_RANKING_REMOTO || typeof fetch !== 'function' || !atividadeId) return;
    var agora = Date.now();
    if (cacheSyncRemoto[atividadeId] && (agora - cacheSyncRemoto[atividadeId]) < 15000) return;
    cacheSyncRemoto[atividadeId] = agora;
    fetch(URL_RANKING_REMOTO + '?atividade=' + encodeURIComponent(atividadeId))
      .then(function (r) { return r.json(); })
      .then(function (dados) {
        if (dados && dados.ok && mesclarRankingRemoto(atividadeId, dados.geral || dados.top5)) {
          if (typeof aoAtualizar === 'function') aoAtualizar();
        }
      })
      .catch(function () {});
  }

  function obterRankingGeral(atividadeId) {
    var rankings = lerRankings();
    return ordenarRegistros(rankings[atividadeId] || []);
  }

  function obterTop5(atividadeId) {
    return obterRankingGeral(atividadeId).slice(0, 5);
  }

  function ehRegistroMeu(item, perfil, meuNome) {
    if (!item) return false;
    if (item.chaveLocal && perfil && perfil.chave) return item.chaveLocal === perfil.chave;
    return item.nome === meuNome && item.turma === perfil.turma;
  }

  function obterMinhasMarcas(atividadeId) {
    var perfil = carregarPerfil();
    var meuNome = getCodinome(perfil);
    var pessoais = lerJSON('cmat_meus_top5_v1', {});
    var chaveP = perfil.chave + '|' + atividadeId;
    var chavePAntiga = meuNome + '|' + perfil.turma + '|' + atividadeId;
    var lista = Array.isArray(pessoais[chaveP])
      ? pessoais[chaveP]
      : (Array.isArray(pessoais[chavePAntiga]) ? pessoais[chavePAntiga] : []);
    // Compatibilidade: se houver registro no ranking geral anterior à atualização, aproveita como 1ª marca pessoal
    if (!lista.length) {
      var geral = obterRankingGeral(atividadeId);
      for (var i = 0; i < geral.length; i++) {
        if (ehRegistroMeu(geral[i], perfil, meuNome)) {
          lista = [geral[i]];
          break;
        }
      }
    }
    return ordenarRegistros(lista).slice(0, 5);
  }

  var modoVisaoTop5 = {};

  function formatarDataCurta(ts) {
    if (!ts) return '';
    try {
      var d = new Date(ts);
      var dd = String(d.getDate()).padStart(2, '0');
      var mm = String(d.getMonth() + 1).padStart(2, '0');
      return dd + '/' + mm;
    } catch (e) {
      return '';
    }
  }

  function renderizarTop5(containerEl, atividadeId, opcoes) {
    var el = typeof containerEl === 'string' ? document.getElementById(containerEl) : containerEl;
    if (!el) return;
    var opts = opcoes || {};
    var escuro = opts.tema === 'escuro';
    var perfil = carregarPerfil();
    var meuNome = getCodinome(perfil);
    var modo = modoVisaoTop5[atividadeId] || 'geral';

    var medalhas = ['🥇', '🥈', '🥉', '4º', '5º'];
    var itensHtml = '';

    function montarLinha(item, posTxt, ehEu, mostrarData) {
      var estItem = typeof item.estrelas === 'number' ? (' • ' + item.estrelas + '★') : '';
      var dataTxt = mostrarData ? (formatarDataCurta(item.ts) ? (' • ' + formatarDataCurta(item.ts)) : '') : '';
      var tagEu = (ehEu && modo === 'geral') ? '<span class="top5-tag-eu">Você</span>' : '';
      return '<div class="top5-item' + (ehEu ? ' eu' : '') + '">' +
        '<div class="top5-esq">' +
          '<span class="top5-pos">' + posTxt + '</span>' +
          '<span class="btn-perfil-avatar" style="width:22px; height:22px;">' + svgAvatar(item.skin, item.cor, 20) + '</span>' +
          '<div style="min-width:0;">' +
            '<div class="top5-nome">' + escHtmlPerfil(item.nome) + tagEu + '</div>' +
            '<div class="top5-turma">' + escHtmlPerfil(item.turma) + ' • ' + item.acertos + '/' + item.total + ' acertos' + estItem + dataTxt + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="top5-pts">' + item.pontos + ' pts</div>' +
      '</div>';
    }

    if (modo === 'pessoal') {
      var minhas = obterMinhasMarcas(atividadeId);
      if (!minhas.length) {
        itensHtml = '<div style="font-size:0.8rem; opacity:0.78; padding:0.35rem 0;">Você ainda não registrou marcas nesta atividade. Complete uma rodada para começar!</div>';
      } else {
        minhas.forEach(function (item, idx) {
          itensHtml += montarLinha(item, medalhas[idx], true, true);
        });
      }
    } else {
      var listaGeral = obterRankingGeral(atividadeId);
      var top5 = listaGeral.slice(0, 5);
      if (!top5.length) {
        itensHtml = '<div style="font-size:0.8rem; opacity:0.78; padding:0.35rem 0;">Nenhum placar registrado ainda. Complete a rodada para inaugurar o pódio!</div>';
      } else {
        var estouNoTop5 = false;
        top5.forEach(function (item, idx) {
          var ehEu = ehRegistroMeu(item, perfil, meuNome);
          if (ehEu) estouNoTop5 = true;
          itensHtml += montarLinha(item, medalhas[idx], ehEu, false);
        });

        // Se o aluno não está no TOP 5, exibe uma 6ª linha com a posição real dele em dourado
        if (!estouNoTop5) {
          for (var j = 5; j < listaGeral.length; j++) {
            if (ehRegistroMeu(listaGeral[j], perfil, meuNome)) {
              itensHtml += '<div class="top5-sep">• • •</div>';
              itensHtml += montarLinha(listaGeral[j], (j + 1) + 'º', true, false);
              break;
            }
          }
        }
      }
    }

    el.innerHTML =
      '<div class="top5-card' + (escuro ? ' escuro' : '') + '">' +
        '<div class="top5-header">' +
          '<span class="top5-titulo" style="display:inline-flex;align-items:center;gap:0.35rem;">' + icoPerfil('trophy', 14, '#f59e0b') + '<span>TOP 5 — ' + escHtmlPerfil(opts.titulo || 'Ranking') + '</span></span>' +
          '<span style="font-size:0.72rem; opacity:0.75;">' + totalEstrelas(perfil) + ' ★ no perfil</span>' +
        '</div>' +
        '<div class="top5-tabs" role="tablist" aria-label="Modo de visualização do ranking">' +
          '<button type="button" class="top5-tab' + (modo === 'geral' ? ' ativo' : '') + '" data-top5-modo="geral">Geral</button>' +
          '<button type="button" class="top5-tab' + (modo === 'pessoal' ? ' ativo' : '') + '" data-top5-modo="pessoal">Minhas Marcas</button>' +
        '</div>' +
        '<div class="top5-lista">' + itensHtml + '</div>' +
      '</div>';

    if (el.querySelectorAll) {
      el.querySelectorAll('.top5-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          modoVisaoTop5[atividadeId] = btn.getAttribute('data-top5-modo') || 'geral';
          renderizarTop5(el, atividadeId, opts);
        });
      });
    }

    if (!opts._semSync && modo === 'geral') {
      sincronizarRankingRemoto(atividadeId, function () {
        var optsRe = {};
        Object.keys(opts).forEach(function (k) { optsRe[k] = opts[k]; });
        optsRe._semSync = true;
        renderizarTop5(el, atividadeId, optsRe);
      });
    }
  }

  /* ---------- Integração com Easter Eggs & Insígnias da Jornada ---------- */
  function serieAtualPerfil() {
    return (typeof document !== 'undefined' && document.body && document.body.getAttribute('data-serie')) || '9ano';
  }

  function chaveEggsSerie() {
    var s = serieAtualPerfil();
    if (s === '8ano') return 'cmat_easter_eggs_8ano_v1';
    if (s === '7ano') return 'cmat_easter_eggs_7ano_v1';
    return 'cmat_easter_eggs_v1';
  }

  var filtroReliquiasAtual = 'todos';
  var ROTULO_CLASSE_EE = {
    gatilho: 'Gatilho Secreto',
    laboratorio: 'Descoberta em Laboratório',
    visual: 'Símbolo Escondido',
    mescla: 'Relíquia & Desafio'
  };

  function pistaDaPagina(pagina) {
    var s = serieAtualPerfil();
    var rotSerie = s === '7ano' ? '7º Ano' : (s === '8ano' ? '8º Ano' : (s === '6ano' ? '6º Ano' : '9º Ano'));
    if (!pagina || pagina === 'index.html' || pagina.slice(-11) === '/index.html') return 'Página Inicial';
    var mLiv = pagina.match(/livro-(\d+)/);
    var mGeoRev = pagina.match(/revisao-geo-cap-(\d+)/);
    var mRev = pagina.match(/revisao-cap-(\d+)/);
    var mGeoMod = pagina.match(/geo-mod-(\d+(?:-\d+)?)/);
    var mMod = pagina.match(/mod-(\d+(?:-\d+)?)/);
    var pref = mLiv ? ('Livro ' + parseInt(mLiv[1], 10)) : rotSerie;
    if (mGeoRev) return pref + ' • Revisão Geo Cap. ' + parseInt(mGeoRev[1], 10);
    if (mRev) return pref + ' • Revisão Cap. ' + parseInt(mRev[1], 10);
    if (mGeoMod) return pref + ' • Geo Mód. ' + mGeoMod[1].replace('-', '–');
    if (mMod) return pref + ' • Mód. ' + mMod[1].replace('-', '–');
    return pref;
  }

  function lerDadosEggs() {
    var est = lerJSON(chaveEggsSerie(), { descobertos: {} });
    var desc = (est && est.descobertos && typeof est.descobertos === 'object') ? est.descobertos : {};
    var cat = (window.CMAT_EASTER_EGGS && Array.isArray(window.CMAT_EASTER_EGGS.eggs)) ? window.CMAT_EASTER_EGGS.eggs : [];
    var encontrados = 0;
    var pontos = 0;
    var qtdLab = 0;
    var totalLab = 0;
    var qtdBonus = 0;
    cat.forEach(function (egg) {
      if (egg.classe === 'laboratorio') totalLab++;
      var r = desc[egg.id];
      if (r) {
        encontrados++;
        pontos += Number(r.pontos || 0);
        if (egg.classe === 'laboratorio') qtdLab++;
        if (r.bonusOk) qtdBonus++;
      }
    });
    if (!cat.length) {
      Object.keys(desc).forEach(function (id) {
        encontrados++;
        pontos += Number((desc[id] && desc[id].pontos) || 0);
        if (desc[id] && desc[id].bonusOk) qtdBonus++;
      });
    }
    var total = cat.length || 100;
    if (!totalLab) totalLab = 53;
    var pct = total > 0 ? Math.round((encontrados / total) * 100) : 0;
    return {
      catalogo: cat,
      descobertos: desc,
      encontrados: encontrados,
      total: total,
      pct: pct,
      pontos: pontos,
      qtdLab: qtdLab,
      totalLab: totalLab,
      qtdBonus: qtdBonus
    };
  }

  function calcularInsignias(p, ee) {
    var estrelas = totalEstrelas(p);
    var numAtiv = Object.keys(p.progresso || {}).length;
    var qtdColab = (window.CMAT_COLABORADORES && typeof window.CMAT_COLABORADORES.obterQtdAprovadas === 'function')
      ? window.CMAT_COLABORADORES.obterQtdAprovadas()
      : 0;
    var meta25 = Math.ceil(ee.total * 0.25);
    var meta50 = Math.ceil(ee.total * 0.50);
    return [
      {
        ico: '🌱',
        nome: 'Primeiro Passo (' + (numAtiv + ee.encontrados) + '/1)',
        desc: 'Completou uma atividade ou encontrou seu primeiro segredo.',
        ok: (numAtiv >= 1 || ee.encontrados >= 1)
      },
      {
        ico: icoPerfil('search', 18, '#2563eb'),
        nome: 'Caçador de Segredos (' + ee.encontrados + '/' + ee.total + ')',
        desc: 'Descobriu pelo menos 12 Easter Eggs na CMAT.',
        ok: ee.encontrados >= 12
      },
      {
        ico: icoPerfil('flask', 18, '#7c3aed'),
        nome: 'Cientista de Laboratório (' + ee.qtdLab + '/' + ee.totalLab + ')',
        desc: 'Encontrou ao menos 5 descobertas secretas em laboratórios.',
        ok: ee.qtdLab >= 5
      },
      {
        ico: icoPerfil('target', 18, '#dc2626'),
        nome: 'Mente Afiada (' + ee.qtdBonus + '/' + ee.total + ')',
        desc: 'Acertou ao menos 7 mini-desafios bônus de relíquias.',
        ok: ee.qtdBonus >= 7
      },
      {
        ico: icoPerfil('star', 18, '#d97706'),
        nome: 'Colecionador de Estrelas (' + estrelas + '/10)',
        desc: 'Acumulou 10 ou mais estrelas nos desafios e jogos.',
        ok: estrelas >= 10
      },
      {
        ico: icoPerfil('compass', 18, '#0891b2'),
        nome: 'Explorador 25% (' + ee.encontrados + '/' + meta25 + ')',
        desc: 'Descobriu pelo menos 25% das relíquias da série.',
        ok: ee.pct >= 25
      },
      {
        ico: icoPerfil('trophy', 18, '#d97706'),
        nome: 'Lenda 50% (' + ee.encontrados + '/' + meta50 + ')',
        desc: 'Alcançou metade (50%) de todos os Easter Eggs!',
        ok: ee.pct >= 50
      },
      {
        ico: icoPerfil('crown', 18, '#d97706'),
        nome: 'Mestre das Relíquias (' + ee.encontrados + '/' + ee.total + ')',
        desc: 'Descobriu 100% dos segredos da série!',
        ok: (ee.total > 0 && ee.encontrados >= ee.total)
      },
      {
        ico: '🤝',
        nome: 'Colaborador CMAT' + (qtdColab > 0 ? (' (' + qtdColab + ')') : ''),
        desc: 'Teve ao menos 1 relato de erro aprovado na Lista de Colaboradores (+1.000 pts cada).',
        ok: qtdColab >= 1
      }
    ];
  }

  /* ---------- UI da Topbar + Modal de Perfil & Conquistas ---------- */
  function atualizarBotaoTopo(p) {
    var btn = document.getElementById('btn-perfil-cmat');
    if (!btn) return;
    var perfil = p || carregarPerfil();
    var ee = lerDadosEggs();
    var estrelas = totalEstrelas(perfil);
    var emTreino = ehModoTreino(perfil);
    var ehProf = ehProfessorPassaporte(perfil);
    var selo = emTreino
      ? '<span class="btn-perfil-estrelas" style="background:#fef3c7;color:#92400e;border-color:#f59e0b;">TREINO</span>'
      : (ehProf
        ? '<span class="btn-perfil-estrelas" style="background:#dbeafe;color:#1e40af;border-color:#60a5fa;">PROF</span>'
        : '<span class="btn-perfil-estrelas">' + estrelas + ' ★</span>');
    btn.title = getCodinome(perfil) + ' (' + perfil.turma + ') • ' +
      (emTreino ? 'MODO TREINO — vincule sua Chave Oficial para salvar' : (ehProf ? 'Passaporte de Teste do Professor' : (estrelas + ' ★ • ' + ee.encontrados + '/' + ee.total + ' relíquias'))) +
      ' • Clique para abrir Conquistas & Perfil';
    btn.innerHTML =
      '<span class="btn-perfil-avatar">' + svgAvatar(perfil.skin, perfil.cor, 22) + '</span>' +
      '<span class="btn-perfil-nome">' + getCodinome(perfil) + '</span>' +
      selo;
  }

  function selecionarAbaPerfil(aba) {
    document.querySelectorAll('.perfil-tab-btn').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-ptab') === aba);
    });
    document.querySelectorAll('.perfil-tab-painel').forEach(function (p) {
      p.classList.toggle('ativo', p.getAttribute('data-ppanel') === aba);
    });
  }

  function abrirModalPerfil(abaInicial) {
    var fundo = document.getElementById('modal-perfil-fundo');
    if (!fundo) {
      criarModalPerfil();
      fundo = document.getElementById('modal-perfil-fundo');
    }
    preencherModalPerfil();
    selecionarAbaPerfil(typeof abaInicial === 'string' ? abaInicial : 'perfil');
    fundo.classList.add('aberto');
  }

  function fecharModalPerfil() {
    var fundo = document.getElementById('modal-perfil-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function preencherModalPerfil() {
    var p = carregarPerfil();
    var ee = lerDadosEggs();
    var estrelas = totalEstrelas(p);

    var selT = document.getElementById('cmat-perfil-t');
    var selS = document.getElementById('cmat-perfil-s');
    var selU = document.getElementById('cmat-perfil-turma');
    var prevAv = document.getElementById('cmat-perfil-preview-av');
    var prevNome = document.getElementById('cmat-perfil-preview-nome');
    var prevSub = document.getElementById('cmat-perfil-preview-sub');

    if (selT) selT.value = String(p.t);
    if (selS) selS.value = String(p.s);
    if (selU) {
      if (p.turma && !Array.prototype.some.call(selU.options, function (o) { return o.value === p.turma; })) {
        var optExtra = document.createElement('option');
        optExtra.value = p.turma;
        optExtra.textContent = p.turma;
        selU.appendChild(optExtra);
      }
      selU.value = p.turma;
    }
    var campoChave = document.getElementById('cmat-chave-unica-input');
    var boxAtiva = document.getElementById('cmat-chave-vinculada-box');
    var boxTreino = document.getElementById('cmat-chave-treino-box');
    var seloPapel = document.getElementById('cmat-chave-selo-estado');
    if (campoChave) campoChave.value = p.vinculada ? p.chave : '';
    if (boxAtiva) boxAtiva.style.display = p.vinculada ? 'flex' : 'none';
    if (boxTreino) boxTreino.style.display = p.vinculada ? 'none' : 'block';
    if (seloPapel) {
      if (ehModoTreino(p)) {
        seloPapel.innerHTML = '<div class="passaporte-nota" style="margin-top:0; background:#fffbeb; border-color:#f59e0b; color:#92400e;"><strong>Modo Treino ativo:</strong> você pode explorar e jogar tudo normalmente, mas <strong>nenhuma pontuação, estrela ou evolução será salva no seu usuário</strong> até vincular sua Chave Oficial CMAT.</div>';
      } else if (ehProfessorPassaporte(p)) {
        seloPapel.innerHTML = '<div class="passaporte-nota" style="margin-top:0; background:#eff6ff; border-color:#60a5fa; color:#1e40af;"><strong>Passaporte de Teste do Professor:</strong> seu progresso é salvo na nuvem e fica automaticamente <strong>fora do ranking e das médias das turmas</strong>.</div>';
      } else {
        seloPapel.innerHTML = '<div class="passaporte-nota" style="margin-top:0; background:#ecfdf5; border-color:#34d399; color:#065f46;"><strong>Passaporte Oficial vinculado:</strong> sua evolução, estrelas, domínio e conquistas são salvos automaticamente na nuvem.</div>';
      }
    }
    if (prevAv) prevAv.innerHTML = svgAvatar(p.skin, p.cor, 50);
    if (prevNome) prevNome.textContent = getCodinome(p);
    if (prevSub) {
      var ptsColab = (window.CMAT_COLABORADORES && typeof window.CMAT_COLABORADORES.obterPontosColaborador === 'function')
        ? window.CMAT_COLABORADORES.obterPontosColaborador()
        : 0;
      var trechoColab = ptsColab > 0 ? (' • +' + ptsColab.toLocaleString('pt-BR') + ' pts Colaborador') : '';
      prevSub.textContent = p.turma + ' • ' + estrelas + ' ★ • ' + ee.encontrados + '/' + ee.total + ' relíquias (' + ee.pct + '%) • +' + ee.pontos + ' pts Explorador' + trechoColab;
    }

    // Aba 1: Insígnias + Relíquias (Easter Eggs)
    var elMed = document.getElementById('cmat-perfil-medalhas');
    var elMedCont = document.getElementById('cmat-perfil-medalhas-cont');
    if (elMed) {
      var ins = calcularInsignias(p, ee);
      var qtdOk = ins.filter(function (i) { return i.ok; }).length;
      if (elMedCont) elMedCont.textContent = qtdOk + ' / ' + ins.length;
      elMed.innerHTML = ins.map(function (m) {
        return '<div class="perfil-medalha' + (m.ok ? '' : ' bloqueada') + '">' +
          '<span class="perfil-medalha-ico" aria-hidden="true">' + (m.ok ? m.ico : icoPerfil('lock', 16, '#94a3b8')) + '</span>' +
          '<div>' +
            '<div class="perfil-medalha-nome">' + m.nome + '</div>' +
            '<div class="perfil-medalha-desc">' + m.desc + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    var elRel = document.getElementById('cmat-perfil-reliquias');
    var elRelCont = document.getElementById('cmat-perfil-reliquias-cont');
    var elRelBar = document.getElementById('cmat-perfil-rel-bar');
    if (elRel) {
      if (elRelCont) elRelCont.textContent = ee.encontrados + ' / ' + ee.total + ' (' + ee.pct + '%) • +' + ee.pontos + ' pts';
      if (elRelBar) elRelBar.style.width = ee.pct + '%';
      document.querySelectorAll('.perfil-filtro-btn').forEach(function (fb) {
        fb.classList.toggle('ativo', fb.getAttribute('data-rel-filtro') === filtroReliquiasAtual);
      });
      if (!ee.catalogo.length) {
        elRel.innerHTML = '<div style="font-size:0.82rem; color:var(--text-sec);">Explore as páginas e laboratórios da CMAT para encontrar segredos escondidos!</div>';
      } else {
        var filtrados = ee.catalogo.filter(function (egg) {
          var tem = !!ee.descobertos[egg.id];
          if (filtroReliquiasAtual === 'descobertos') return tem;
          if (filtroReliquiasAtual === 'faltando') return !tem;
          return true;
        });
        if (!filtrados.length) {
          elRel.innerHTML = '<div style="font-size:0.82rem; color:var(--text-sec); padding:0.4rem 0;">Nenhum item neste filtro ainda.</div>';
        } else {
          elRel.innerHTML = filtrados.map(function (egg) {
            var reg = ee.descobertos[egg.id];
            if (reg) {
              return '<div class="perfil-reliquia-item">' +
                '<div class="perfil-reliquia-info">' +
                  '<div class="perfil-reliquia-tit">✓ ' + egg.titulo + '</div>' +
                  '<div class="perfil-reliquia-sub">' + pistaDaPagina(egg.pagina) + ' • ' + (ROTULO_CLASSE_EE[egg.classe] || egg.classe) + ' • +' + reg.pontos + ' pts' + (reg.bonusOk ? ' (bônus ok!)' : '') + '</div>' +
                '</div>' +
                '<button type="button" class="perfil-reliquia-btn" data-ver-egg="' + egg.id + '">Ver pílula</button>' +
              '</div>';
            }
            return '<div class="perfil-reliquia-item bloqueada">' +
              '<div class="perfil-reliquia-info">' +
                '<div class="perfil-reliquia-tit" style="display:flex;align-items:center;gap:0.35rem;">' + icoPerfil('lock', 13, '#64748b') + '<span>Segredo não descoberto (???)</span></div>' +
                '<div class="perfil-reliquia-sub">Pista: ' + pistaDaPagina(egg.pagina) + ' • ' + (ROTULO_CLASSE_EE[egg.classe] || egg.classe) + '</div>' +
              '</div>' +
            '</div>';
          }).join('');

          elRel.querySelectorAll('[data-ver-egg]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              var id = btn.getAttribute('data-ver-egg');
              fecharModalPerfil();
              if (window.CMAT_EGGS && typeof window.CMAT_EGGS.abrir === 'function') {
                window.CMAT_EGGS.abrir(id);
              }
            });
          });
        }
      }
    }

    // Aba 2: Atividades & Pontuação
    var elAtiv = document.getElementById('cmat-perfil-atividades');
    if (elAtiv) {
      var chaves = Object.keys(p.progresso || {});
      var somaRecordes = 0;
      chaves.forEach(function (k) {
        somaRecordes += Number((p.progresso[k] && p.progresso[k].melhorPts) || 0);
      });
      var perfeitosResumo = totalDesafiosPerfeitos(p);
      var arenaHist = lerJSON('cmat_arena_historico_v1', {});
      var arenaPartidas = Number(arenaHist.partidas || 0);
      var arenaPodios = Number(arenaHist.podios || 0);
      var arenaAcertos = Number(arenaHist.acertos || 0);
      var arenaQuestoes = Number(arenaHist.questoes || 0);
      var arenaMelhor = Number(arenaHist.melhorPts || 0);
      var htmlAtiv =
        '<div class="perfil-ativ-item" style="background:#f8fafc; border-color:#cbd5e1;">' +
          '<div><strong style="display:inline-flex;align-items:center;gap:0.38rem;">' + icoPerfil('chart', 15, '#334155') + '<span>Resumo da Jornada</span></strong><div style="font-size:0.74rem; color:var(--text-sec);">' +
            chaves.length + (chaves.length === 1 ? ' atividade concluída' : ' atividades concluídas') +
            ' • ' + perfeitosResumo + '× 8/8' +
            ' • Soma dos recordes: ' + somaRecordes.toLocaleString('pt-BR') + ' pts' +
          '</div></div>' +
          '<span class="btn-perfil-estrelas">' + estrelas + ' ★</span>' +
        '</div>' +
        '<div class="perfil-ativ-item" style="background:#eff6ff; border-color:#bfdbfe;">' +
          '<div><strong style="display:inline-flex;align-items:center;gap:0.38rem;">' + icoPerfil('search', 15, '#2563eb') + '<span>Pontos de Explorador (Easter Eggs)</span></strong><div style="font-size:0.74rem; color:var(--text-sec);">' + ee.encontrados + ' de ' + ee.total + ' relíquias descobertas</div></div>' +
          '<strong style="color:var(--blue);">+' + ee.pontos + ' pts</strong>' +
        '</div>' +
        '<div class="perfil-ativ-item" style="background:#f0f9ff; border-color:#bae6fd;">' +
          '<div><strong style="display:inline-flex;align-items:center;gap:0.38rem;">' + icoPerfil('trophy', 15, '#0369a1') + '<span>Arena ao Vivo (separada do ranking geral ★)</span></strong><div style="font-size:0.74rem; color:var(--text-sec);">' +
            arenaPartidas + (arenaPartidas === 1 ? ' participação' : ' participações') +
            ' • ' + arenaPodios + (arenaPodios === 1 ? ' pódio' : ' pódios') +
            ' • ' + arenaAcertos + '/' + arenaQuestoes + ' acertos' +
          '</div></div>' +
          '<strong style="color:#0369a1;">' + (arenaMelhor > 0 ? (arenaMelhor.toLocaleString('pt-BR') + ' pts (recorde)') : '—') + '</strong>' +
        '</div>';

      if (!chaves.length) {
        htmlAtiv += '<div style="font-size:0.82rem; color:var(--text-sec); padding:0.4rem 0.2rem;">Nenhuma rodada de jogo ou desafio concluída ainda. Complete os desafios dos capítulos para acumular estrelas ★!</div>';
      } else {
        chaves.forEach(function (k) {
          var item = p.progresso[k] || {};
          var mMesa = /^mesa-(\d)ano$/.exec(k);
          var label = mMesa
            ? ('Mesa Geométrica • ' + mMesa[1] + 'º Ano')
            : escHtmlPerfil(k.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }));
          htmlAtiv +=
            '<div class="perfil-ativ-item">' +
              '<div><strong>' + label + '</strong><div style="font-size:0.74rem; color:var(--text-sec);">Melhor marca: ' + (item.melhorAcertos || 0) + '/' + (item.total || 8) + ' acertos • ' + (item.melhorPts || 0) + ' pts</div></div>' +
              '<span class="btn-perfil-estrelas">' + (item.estrelas || 0) + ' ★</span>' +
            '</div>';
        });
      }
      elAtiv.innerHTML = htmlAtiv;
    }

    // Aba 3: Skins & Cores
    var perfeitos = totalDesafiosPerfeitos(p);
    document.querySelectorAll('.perfil-skin-btn').forEach(function (btn) {
      var sid = btn.getAttribute('data-skin');
      var lib = skinDesbloqueada(sid, p);
      btn.disabled = !lib;
      btn.classList.toggle('bloqueada', !lib);
      btn.classList.toggle('ativo', p.skin === sid);
      var iconeWrap = btn.querySelector('.skin-svg-wrap');
      if (iconeWrap) iconeWrap.innerHTML = svgAvatar(sid, p.cor, 30);
      var reqEl = btn.querySelector('.skin-req-label');
      if (reqEl) {
        var skObj = SKINS.find(function (s) { return s.id === sid; });
        if (lib) {
          reqEl.style.display = 'none';
        } else if (skObj && skObj.minEstrelas && skObj.minPerfeitos) {
          reqEl.style.display = '';
          reqEl.textContent = skObj.requisito + ' (' + estrelas + '/' + skObj.minEstrelas + ' ★ • ' + perfeitos + '/' + skObj.minPerfeitos + ')';
        }
      }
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
        (sk.requisito ? '<span class="skin-req-label" style="font-size:0.64rem; color:#b45309;">' + sk.requisito + '</span>' : '') +
      '</button>';
    }).join('');
    var coresHtml = CORES.map(function (c) {
      return '<button type="button" class="perfil-cor-btn" data-cor="' + c.hex + '" style="background-color:' + c.hex + ';" title="' + c.nome + '" aria-label="Cor ' + c.nome + '"></button>';
    }).join('');

    fundo.innerHTML =
      '<div id="modal-perfil-caixa" class="modal-caixa perfil-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-perfil">' +
        '<div class="perfil-modal-topo">' +
          '<div class="perfil-modal-topo-txt">' +
            '<span class="kicker">Passaporte do Aluno • CMAT</span>' +
            '<h3 id="titulo-modal-perfil" class="card-title" style="font-size:1.15rem;">Conquistas, Relíquias &amp; Perfil</h3>' +
          '</div>' +
          '<button id="btn-fechar-perfil-x" type="button" class="perfil-btn-fechar-x" aria-label="Fechar" title="Fechar (Esc)">' +
            '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">' +
              '<line x1="3.5" y1="3.5" x2="12.5" y2="12.5"></line>' +
              '<line x1="12.5" y1="3.5" x2="3.5" y2="12.5"></line>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div class="perfil-preview-box">' +
          '<div id="cmat-perfil-preview-av" class="perfil-preview-avatar" role="button" tabindex="0" title="Toque para ver seu avatar comemorando!" style="cursor:pointer;"></div>' +
          '<div style="flex:1;min-width:0;">' +
            '<div id="cmat-perfil-preview-nome" style="font-size:1.05rem; font-weight:800;"></div>' +
            '<div id="cmat-perfil-preview-sub" style="font-size:0.8rem; color:#cbd5e1; margin-top:0.15rem;"></div>' +
          '</div>' +
          '<button type="button" id="btn-lobo-mascote" title="Mascote Lobo da CMAT — clique para uma saudação!" aria-label="Saudação do Mascote Lobo" style="background:rgba(13,148,136,0.18);border:1px solid rgba(45,212,191,0.45);border-radius:12px;padding:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform 0.15s;">' +
            '<img src="' + ((document.body && document.body.getAttribute('data-base')) || './') + 'assets/img/celebracoes/lobo_selo.png" alt="Mascote Lobo da CMAT" style="width:46px;height:46px;object-fit:contain;display:block;" onerror="this.parentNode.style.display=\'none\';" />' +
          '</button>' +
        '</div>' +

        '<div class="perfil-tabs" role="tablist">' +
          '<button type="button" class="perfil-tab-btn ativo" data-ptab="perfil" style="display:inline-flex;align-items:center;gap:0.32rem;">' + icoPerfil('palette', 14, 'currentColor') + '<span>Perfil &amp; Skins</span></button>' +
          '<button type="button" class="perfil-tab-btn" data-ptab="conquistas" style="display:inline-flex;align-items:center;gap:0.32rem;">' + icoPerfil('medal', 14, 'currentColor') + '<span>Conquistas &amp; Relíquias</span></button>' +
          '<button type="button" class="perfil-tab-btn" data-ptab="atividades" style="display:inline-flex;align-items:center;gap:0.32rem;">' + icoPerfil('trophy', 14, 'currentColor') + '<span>Desafios &amp; Pontos</span></button>' +
          '<button type="button" class="perfil-tab-btn" data-ptab="chave" style="display:inline-flex;align-items:center;gap:0.32rem;">' + icoPerfil('key', 14, 'currentColor') + '<span>Chave</span></button>' +
        '</div>' +

        '<div class="perfil-tab-painel" data-ppanel="conquistas">' +
          '<div class="perfil-sec-titulo">' +
            '<span class="perfil-sec-esq">Insígnias da Jornada <button type="button" class="perfil-saiba-btn" data-saiba-alvo="saiba-conquistas" aria-expanded="false">Saiba mais</button></span>' +
            '<span id="cmat-perfil-medalhas-cont"></span>' +
          '</div>' +
          '<div id="saiba-conquistas" class="perfil-saiba-box">' +
            'Reúne suas insígnias da jornada e os segredos (Easter Eggs) escondidos pela CMAT. Para evoluir aqui, explore os laboratórios interativos, teste casos matemáticos curiosos e fique atento a detalhes discretos nas páginas — cada segredo libera uma pílula de conhecimento e um mini-desafio bônus.' +
          '</div>' +
          '<div id="cmat-perfil-medalhas" class="perfil-medalhas-grid"></div>' +
          '<div class="perfil-sec-titulo"><span>Easter Eggs (Relíquias)</span><span id="cmat-perfil-reliquias-cont"></span></div>' +
          '<div class="perfil-prog-track"><div id="cmat-perfil-rel-bar" class="perfil-prog-fill" style="width:0%;"></div></div>' +
          '<div class="perfil-filtros-row">' +
            '<button type="button" class="perfil-filtro-btn ativo" data-rel-filtro="todos">Todos</button>' +
            '<button type="button" class="perfil-filtro-btn" data-rel-filtro="descobertos">Descobertos</button>' +
            '<button type="button" class="perfil-filtro-btn" data-rel-filtro="faltando">Faltando</button>' +
          '</div>' +
          '<div id="cmat-perfil-reliquias" class="perfil-reliquias-lista"></div>' +
        '</div>' +

        '<div class="perfil-tab-painel" data-ppanel="atividades">' +
          '<div class="perfil-sec-titulo">' +
            '<span class="perfil-sec-esq">Resumo de Atividades <button type="button" class="perfil-saiba-btn" data-saiba-alvo="saiba-atividades" aria-expanded="false">Saiba mais</button></span>' +
          '</div>' +
          '<div id="saiba-atividades" class="perfil-saiba-box">' +
            'Mostra suas estrelas (★) e melhores marcas nos jogos e desafios dos capítulos, além dos pontos de Explorador. Para aumentar suas estrelas e pontuação, complete as atividades nos módulos e páginas de revisão buscando o máximo de acertos.' +
          '</div>' +
          '<div id="cmat-perfil-atividades" class="perfil-ativ-lista"></div>' +
        '</div>' +

        '<div class="perfil-tab-painel ativo" data-ppanel="perfil">' +
          '<div class="perfil-saiba-box aberto" style="margin-bottom:0.8rem;">' +
            'Personalize sua identidade na CMAT escolhendo um codinome seguro, turma, cor de destaque e personagem. Skins especiais (como Dragão Fractal e Fênix Quântica) são desbloqueadas automaticamente conforme você acumula estrelas e conclui atividades.' +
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
        '</div>' +

        '<div class="perfil-tab-painel" data-ppanel="chave">' +
          '<div id="cmat-chave-selo-estado"></div>' +
          '<div class="passaporte-backup-box">' +
            '<div class="passaporte-backup-titulo" style="display:inline-flex;align-items:center;gap:0.4rem;">' + icoPerfil('key', 15, '#2563eb') + '<span>Passaporte Oficial CMAT</span></div>' +
            '<div id="cmat-chave-treino-box">' +
              '<p class="passaporte-backup-desc">Digite a <strong>Chave Oficial</strong> entregue pelo Prof. Pedro (ex.: <code>CMAT-K7P2-9X4M</code>) para salvar sua evolução e participar do ranking. Somente o seu professor consegue vincular sua chave para acompanhar seu desenvolvimento — no site público aparece apenas seu codinome.</p>' +
              '<div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">' +
                '<input type="text" id="cmat-recuperar-chave-input" class="passaporte-campo" placeholder="Digite sua chave (ex.: CMAT-K7P2-9X4M)" style="flex:1; min-width:190px; font-size:0.86rem; text-transform:uppercase; font-weight:700; letter-spacing:0.04em;" />' +
                '<button type="button" id="btn-recuperar-chave" class="btn btn-blue" style="padding:0.5rem 0.9rem; font-size:0.82rem;">Vincular chave</button>' +
              '</div>' +
              '<div id="cmat-chave-confirmar-mescla" style="display:none; margin-top:0.7rem; padding:0.75rem; border-radius:10px; border:1px solid #f59e0b; background:#fffbeb; color:#92400e; font-size:0.8rem;">' +
                '<div id="cmat-chave-confirmar-txt" style="margin-bottom:0.55rem; font-weight:700;"></div>' +
                '<div style="display:flex; gap:0.45rem; flex-wrap:wrap;">' +
                  '<button type="button" id="btn-mescla-so-nuvem" class="btn btn-blue btn-sm">Só carregar minha chave</button>' +
                  '<button type="button" id="btn-mescla-aproveitar" class="btn btn-outline btn-sm">Aproveitar sessão atual</button>' +
                  '<button type="button" id="btn-mescla-cancelar" class="btn btn-outline btn-sm">Cancelar</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div id="cmat-chave-vinculada-box" style="display:none; flex-direction:column; gap:0.55rem;">' +
              '<p class="passaporte-backup-desc" style="margin:0;">Esta é a sua chave vinculada neste navegador. Em computadores compartilhados, lembre-se de clicar em <strong>Sair desta chave</strong> ao terminar.</p>' +
              '<div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">' +
                '<input type="text" id="cmat-chave-unica-input" class="passaporte-campo" readonly style="flex:1; min-width:170px; font-weight:800; font-size:0.9rem; text-align:center; letter-spacing:0.06em;" />' +
                '<button type="button" id="btn-copiar-chave-unica" class="btn btn-blue" style="padding:0.5rem 0.85rem; font-size:0.82rem;">📋 Copiar</button>' +
                '<button type="button" id="btn-desvincular-chave" class="btn btn-outline" style="padding:0.5rem 0.85rem; font-size:0.82rem;">Sair desta chave</button>' +
              '</div>' +
            '</div>' +
            '<div id="cmat-passaporte-status" class="passaporte-status" aria-live="polite"></div>' +
          '</div>' +
        '</div>' +

        '<div class="perfil-modal-rodape">' +
          '<span class="cmat-assinatura-modal">CMAT — Central de Matemática • <strong>Prof. Pedro Ivo Brasil</strong></span>' +
          '<button id="btn-fechar-perfil" type="button" class="btn btn-blue">Fechar</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    fundo.addEventListener('click', fecharModalPerfil);
    document.getElementById('modal-perfil-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-perfil').addEventListener('click', fecharModalPerfil);
    document.getElementById('btn-fechar-perfil-x').addEventListener('click', fecharModalPerfil);
    var btnLoboMasc = document.getElementById('btn-lobo-mascote');
    if (btnLoboMasc) {
      btnLoboMasc.addEventListener('click', function () {
        if (window.CMAT_CELEBRACOES && typeof window.CMAT_CELEBRACOES.dispararFaixaTela === 'function') {
          window.CMAT_CELEBRACOES.dispararFaixaTela({
            quem: 'lobo',
            anim: 'corrida',
            cor: '#0d9488',
            duracao: 3.2,
            banner: '🐺 A matilha da Matemática está com você!'
          });
        }
      });
    }

    fundo.querySelectorAll('.perfil-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selecionarAbaPerfil(btn.getAttribute('data-ptab'));
      });
    });

    fundo.querySelectorAll('.perfil-saiba-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var alvoId = btn.getAttribute('data-saiba-alvo');
        var box = alvoId ? document.getElementById(alvoId) : null;
        if (!box) return;
        var aberto = box.classList.toggle('aberto');
        btn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
        btn.textContent = aberto ? 'Ocultar' : 'Saiba mais';
      });
    });

    fundo.querySelectorAll('.perfil-filtro-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filtroReliquiasAtual = btn.getAttribute('data-rel-filtro') || 'todos';
        preencherModalPerfil();
      });
    });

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

    var prevAv = document.getElementById('cmat-perfil-preview-av');
    function comemorarAvatarEscolhido(perfilAtual) {
      if (!window.CMAT_CELEBRACOES || typeof window.CMAT_CELEBRACOES.dispararFaixaTela !== 'function') return;
      var sk = SKINS.find(function (s) { return s.id === perfilAtual.skin; });
      var nomeSk = sk ? sk.nome : 'Seu Avatar';
      var anims = ['pulo', 'confetes', 'corrida', 'moonwalk', 'aura'];
      var animEsc = anims[Math.floor(Math.random() * anims.length)];
      window.CMAT_CELEBRACOES.dispararFaixaTela({
        quem: 'aluno',
        skin: perfilAtual.skin,
        cor: perfilAtual.cor,
        anim: animEsc,
        duracao: 3.0,
        banner: '✨ ' + nomeSk + ' pronto(a) para os desafios!'
      });
    }
    if (prevAv) {
      prevAv.addEventListener('click', function () {
        comemorarAvatarEscolhido(carregarPerfil());
      });
    }

    fundo.querySelectorAll('.perfil-skin-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sid = btn.getAttribute('data-skin');
        var p = carregarPerfil();
        if (!skinDesbloqueada(sid, p)) return;
        p.skin = sid;
        var salvo = salvarPerfil(p);
        preencherModalPerfil();
        comemorarAvatarEscolhido(salvo);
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

    var campoChaveUnica = document.getElementById('cmat-chave-unica-input');
    var btnCopiarChave = document.getElementById('btn-copiar-chave-unica');
    var btnDesvincular = document.getElementById('btn-desvincular-chave');
    var campoRecuperar = document.getElementById('cmat-recuperar-chave-input');
    var btnRecuperar = document.getElementById('btn-recuperar-chave');
    var statusPass = document.getElementById('cmat-passaporte-status');
    var boxConfirmar = document.getElementById('cmat-chave-confirmar-mescla');
    var txtConfirmar = document.getElementById('cmat-chave-confirmar-txt');
    var pendenciaVinculo = null;

    if (campoChaveUnica) {
      var pIni = carregarPerfil();
      campoChaveUnica.value = pIni.vinculada ? pIni.chave : '';
    }
    if (statusPass) {
      statusPass.textContent = ultimoStatusSync;
    }

    function mostrarStatusPass(msg, tipo) {
      atualizarLabelSyncNuvem(msg, tipo);
    }

    function finalizarVinculo(aproveitar) {
      if (!pendenciaVinculo) return;
      var info = pendenciaVinculo;
      pendenciaVinculo = null;
      if (boxConfirmar) boxConfirmar.style.display = 'none';
      aplicarDadosPassaporte(info.chave, info.papel, info.dados, { aproveitarSessaoLocal: aproveitar });
      if (campoRecuperar) campoRecuperar.value = '';
      if (aproveitar) {
        sincronizarPassaporteNuvem();
      }
      preencherModalPerfil();
      mostrarStatusPass(
        aproveitar
          ? '✓ Chave vinculada e sessão atual mesclada com seu progresso!'
          : '✓ Chave vinculada! Progresso oficial carregado da nuvem.',
        'ok'
      );
    }

    var btnSoNuvem = document.getElementById('btn-mescla-so-nuvem');
    var btnAproveitar = document.getElementById('btn-mescla-aproveitar');
    var btnCancelarMescla = document.getElementById('btn-mescla-cancelar');
    if (btnSoNuvem) btnSoNuvem.addEventListener('click', function () { finalizarVinculo(false); });
    if (btnAproveitar) btnAproveitar.addEventListener('click', function () { finalizarVinculo(true); });
    if (btnCancelarMescla) btnCancelarMescla.addEventListener('click', function () {
      pendenciaVinculo = null;
      if (boxConfirmar) boxConfirmar.style.display = 'none';
      mostrarStatusPass('Vínculo cancelado. Você segue em Modo Treino.', '');
    });

    if (btnCopiarChave && campoChaveUnica) {
      btnCopiarChave.addEventListener('click', function () {
        var ch = carregarPerfil().chave;
        if (!ch) return;
        campoChaveUnica.value = ch;
        campoChaveUnica.focus();
        campoChaveUnica.select();
        marcarChaveConfirmada();
        sincronizarPassaporteNuvem();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(ch).then(function () {
            mostrarStatusPass('✓ Chave ' + ch + ' copiada!', 'ok');
          }).catch(function () {
            mostrarStatusPass('Chave pronta acima! Copie manualmente.', 'ok');
          });
        } else {
          mostrarStatusPass('Chave pronta acima! Copie manualmente.', 'ok');
        }
      });
    }

    if (btnDesvincular) {
      btnDesvincular.addEventListener('click', function () {
        desvincularPassaporte();
        pendenciaVinculo = null;
        if (boxConfirmar) boxConfirmar.style.display = 'none';
        preencherModalPerfil();
      });
    }

    if (btnRecuperar && campoRecuperar) {
      var executarVinculo = function () {
        var ch = (campoRecuperar.value || '').trim().toUpperCase();
        if (!ch) {
          mostrarStatusPass('Digite sua chave oficial no formato CMAT-XXXX-XXXX.', 'erro');
          campoRecuperar.focus();
          return;
        }
        mostrarStatusPass('Validando sua chave na nuvem…', '');
        recuperarPassaportePorChave(ch, function (res) {
          if (res && res.ok && res.precisaConfirmar) {
            pendenciaVinculo = res;
            if (txtConfirmar) {
              txtConfirmar.textContent = 'Você jogou ' + res.qtdLocal + ' atividade(s) nesta sessão de Modo Treino. Deseja aproveitar esses dados na chave ' + res.chave + '?';
            }
            if (boxConfirmar) boxConfirmar.style.display = 'block';
            mostrarStatusPass('Escolha abaixo como deseja concluir o vínculo.', '');
            return;
          }
          if (res && res.ok) {
            if (campoChaveUnica) campoChaveUnica.value = carregarPerfil().chave;
            campoRecuperar.value = '';
            preencherModalPerfil();
            mostrarStatusPass(
              res.papel === 'professor'
                ? '✓ Passaporte do Professor ativado (fora do ranking das turmas).'
                : '✓ Passaporte vinculado! Perfil, estrelas, domínio e conquistas restaurados.',
              'ok'
            );
          } else {
            mostrarStatusPass((res && res.erro) || 'Chave não encontrada.', 'erro');
          }
        }, { pedirConfirmacao: true });
      };
      btnRecuperar.addEventListener('click', executarVinculo);
      campoRecuperar.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') executarVinculo();
      });
    }

    // Reage a Easter Eggs encontrados sincronizando na nuvem automaticamente
    if (typeof document !== 'undefined') {
      document.addEventListener('cmat:easter-egg-atualizado', function (e) {
        if (e && e.detail && (e.detail.restaurado || e.detail.zerado)) return;
        agendarSyncPassaporte(1500);
      });
    }
  }

  function zerarProgresso() {
    var p = carregarPerfil();
    p.progresso = {};
    try {
      if (window.localStorage) {
        window.localStorage.removeItem(chaveEggsSerie());
        window.localStorage.removeItem('cmat_meus_top5_v1');
        window.localStorage.removeItem(CHAVE_RANKINGS);
      }
    } catch (e) {}
    salvarPerfil(p);
    if (typeof document !== 'undefined' && typeof CustomEvent === 'function') {
      document.dispatchEvent(new CustomEvent('cmat:easter-egg-atualizado', { detail: { zerado: true } }));
    }
    return carregarPerfil();
  }

  /* ---------- Ranking Geral Top 10 da Série (Modal do Pódio) ---------- */
  var cacheRankingSerie = {}; // { serie: { ts, dados } }
  var filtroTurmaRankingSerie = 'GERAL';
  var CACHE_RANKING_CLIENTE_MS = 60000;

  function escHtmlPerfil(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function rotuloSerieRanking(s) {
    if (s === '7ano') return '7º Ano';
    if (s === '8ano') return '8º Ano';
    return '9º Ano';
  }

  function svgIconePodio(tamanho) {
    var sz = tamanho || 20;
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="5" width="6" height="15" rx="1" fill="currentColor" fill-opacity="0.22"></rect>' +
      '<rect x="3" y="10" width="6" height="10" rx="1" fill="currentColor" fill-opacity="0.12"></rect>' +
      '<rect x="15" y="12" width="6" height="8" rx="1" fill="currentColor" fill-opacity="0.12"></rect>' +
      '<path d="M12 2.5l.6 1.2 1.3.2-.95.9.22 1.3-1.17-.6-1.17.6.22-1.3-.95-.9 1.3-.2z" fill="currentColor" stroke="none"></path>' +
    '</svg>';
  }

  function buscarRankingSerie(forcar, cb) {
    var serie = serieAtualPerfil();
    if (serie !== '7ano' && serie !== '8ano' && serie !== '9ano') serie = '9ano';
    var agora = Date.now();
    var cached = cacheRankingSerie[serie];
    if (!forcar && cached && (agora - cached.ts) < CACHE_RANKING_CLIENTE_MS && cached.dados) {
      if (cb) cb({ ok: true, dados: cached.dados, doCache: true });
      return;
    }
    if (!URL_RANKING_REMOTO || typeof fetch !== 'function') {
      if (cb) cb({ ok: false, erro: 'Sem conexão para consultar o ranking da série agora.' });
      return;
    }
    var perfil = carregarPerfil();
    var url = URL_RANKING_REMOTO +
      '?tipo=ranking_serie&serie=' + encodeURIComponent(serie) +
      (perfil && perfil.chave ? ('&chave=' + encodeURIComponent(perfil.chave)) : '');

    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) {
          if (cb) cb({ ok: false, erro: (res && res.erro) || 'Não foi possível carregar o ranking agora.' });
          return;
        }
        cacheRankingSerie[serie] = { ts: Date.now(), dados: res };
        if (cb) cb({ ok: true, dados: res, doCache: false });
      })
      .catch(function () {
        if (cb) cb({ ok: false, erro: 'Sem conexão no momento. Tente novamente quando estiver online.' });
      });
  }

  function montarLinhaRankingSerie(item, posNum, ehEu) {
    var medalhas = ['🥇', '🥈', '🥉'];
    var posTxt = posNum >= 1 && posNum <= 3 ? medalhas[posNum - 1] : (posNum + 'º');
    var partesSub = [escHtmlPerfil(item.turma)];
    if (item.perfeitos > 0) partesSub.push(item.perfeitos + '× 8/8');
    if (item.reliquias > 0) partesSub.push(item.reliquias + (item.reliquias === 1 ? ' relíquia' : ' relíquias'));
    var ptsFmt = Number(item.pontos || 0).toLocaleString('pt-BR');
    var clsPos = posNum >= 1 && posNum <= 3 ? (' podio-' + posNum) : '';
    var tagEu = ehEu ? '<span class="ranking-serie-tag-eu">Você</span>' : '';

    return '<div class="ranking-serie-item' + clsPos + (ehEu ? ' eu' : '') + '">' +
      '<div class="ranking-serie-esq">' +
        '<span class="ranking-serie-pos">' + posTxt + '</span>' +
        '<span class="btn-perfil-avatar" style="width:28px; height:28px;">' + svgAvatar(item.skin, item.cor, 26) + '</span>' +
        '<div class="ranking-serie-info">' +
          '<div class="ranking-serie-nome">' + escHtmlPerfil(item.nome) + tagEu + '</div>' +
          '<div class="ranking-serie-sub">' + partesSub.join(' • ') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ranking-serie-dir">' +
        '<div class="ranking-serie-est">' + Number(item.estrelas || 0) + ' ★</div>' +
        '<div class="ranking-serie-pts">' + ptsFmt + ' pts</div>' +
      '</div>' +
    '</div>';
  }

  function renderizarConteudoRankingSerie(dados) {
    var tabsEl = document.getElementById('ranking-serie-tabs');
    var listaEl = document.getElementById('ranking-serie-lista');
    var metaEl = document.getElementById('ranking-serie-meta');
    if (!listaEl) return;

    var turmas = (dados && Array.isArray(dados.turmas) && dados.turmas.length) ? dados.turmas : TURMAS;
    if (filtroTurmaRankingSerie !== 'GERAL' && turmas.indexOf(filtroTurmaRankingSerie) === -1) {
      filtroTurmaRankingSerie = 'GERAL';
    }

    if (tabsEl) {
      if (turmas.length > 1) {
        tabsEl.style.display = 'flex';
        var htmlTabs = '<button type="button" class="perfil-tab-btn ranking-serie-tab' + (filtroTurmaRankingSerie === 'GERAL' ? ' ativo' : '') + '" data-rk-turma="GERAL">Geral (' + turmas.join(' + ') + ')</button>';
        turmas.forEach(function (t) {
          htmlTabs += '<button type="button" class="perfil-tab-btn ranking-serie-tab' + (filtroTurmaRankingSerie === t ? ' ativo' : '') + '" data-rk-turma="' + escHtmlPerfil(t) + '">' + escHtmlPerfil(t) + '</button>';
        });
        tabsEl.innerHTML = htmlTabs;
        tabsEl.querySelectorAll('.ranking-serie-tab').forEach(function (btn) {
          btn.addEventListener('click', function () {
            filtroTurmaRankingSerie = btn.getAttribute('data-rk-turma') || 'GERAL';
            renderizarConteudoRankingSerie(dados);
          });
        });
      } else {
        tabsEl.style.display = 'none';
        tabsEl.innerHTML = '';
      }
    }

    var lista = [];
    var minhaPos = null;
    if (filtroTurmaRankingSerie === 'GERAL') {
      lista = (dados && Array.isArray(dados.top10)) ? dados.top10 : [];
      minhaPos = (dados && dados.minhaPosicao && dados.minhaPosicao.geral) || null;
    } else {
      lista = (dados && dados.porTurma && Array.isArray(dados.porTurma[filtroTurmaRankingSerie]))
        ? dados.porTurma[filtroTurmaRankingSerie]
        : [];
      minhaPos = (dados && dados.minhaPosicao && dados.minhaPosicao.turmas && dados.minhaPosicao.turmas[filtroTurmaRankingSerie]) || null;
    }

    if (metaEl) {
      var total = Number((dados && dados.totalAlunos) || 0);
      var horaTxt = '';
      if (dados && dados.geradoEm) {
        try {
          horaTxt = ' • atualizado às ' + new Date(dados.geradoEm).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        } catch (e) {}
      }
      metaEl.textContent = total + (total === 1 ? ' aluno pontuado na série' : ' alunos pontuados na série') + horaTxt + ' (cache ~2 min)';
    }

    if (!lista.length) {
      listaEl.innerHTML = '<div class="ranking-serie-vazio">Nenhum placar registrado ' +
        (filtroTurmaRankingSerie === 'GERAL' ? 'nesta série' : ('na turma ' + escHtmlPerfil(filtroTurmaRankingSerie))) +
        ' ainda. Complete uma atividade para inaugurar o pódio!</div>';
      return;
    }

    var html = '';
    var estouNoTop10 = false;
    var meuNomePos = (minhaPos && minhaPos.item) ? minhaPos.item.nome : null;
    var minhaTurmaPos = (minhaPos && minhaPos.item) ? minhaPos.item.turma : null;

    lista.forEach(function (item, idx) {
      var posNum = idx + 1;
      var ehEu = !!(minhaPos && minhaPos.pos === posNum && item.nome === meuNomePos && item.turma === minhaTurmaPos);
      if (ehEu) estouNoTop10 = true;
      html += montarLinhaRankingSerie(item, posNum, ehEu);
    });

    if (minhaPos && !estouNoTop10 && minhaPos.pos > lista.length && minhaPos.item) {
      html += '<div class="ranking-serie-sep">• • •</div>';
      html += montarLinhaRankingSerie(minhaPos.item, minhaPos.pos, true);
    }

    if (!minhaPos) {
      html += '<div class="ranking-serie-dica">Ainda não apareceu aqui? Conclua um desafio ou jogo conectado à internet para sincronizar seu Passaporte.</div>';
    }

    listaEl.innerHTML = html;
  }

  function criarModalRankingSerie() {
    if (document.getElementById('modal-ranking-serie-fundo')) return;
    var serie = serieAtualPerfil();
    var rotSerie = rotuloSerieRanking(serie);
    var fundo = document.createElement('div');
    fundo.id = 'modal-ranking-serie-fundo';
    fundo.className = 'modal-fundo';

    var baseArena = (document.body && document.body.getAttribute('data-base')) || './';
    if (!baseArena.endsWith('/')) baseArena += '/';
    fundo.innerHTML =
      '<div id="modal-ranking-serie-caixa" class="modal-caixa ranking-serie-modal-caixa" role="dialog" aria-modal="true" aria-labelledby="titulo-modal-ranking-serie">' +
        '<div class="ranking-serie-cab">' +
          '<div class="ranking-serie-cab-txt">' +
            '<span class="kicker">Classificação Geral • CMAT</span>' +
            '<h3 id="titulo-modal-ranking-serie" class="card-title ranking-serie-titulo" style="display:inline-flex;align-items:center;gap:0.42rem;">' + icoPerfil('trophy', 18, '#d97706') + '<span>Top 10 do ' + escHtmlPerfil(rotSerie) + '</span></h3>' +
          '</div>' +
          '<button type="button" id="btn-atualizar-ranking-serie" class="btn-ranking-refresh" title="Atualizar classificação" aria-label="Atualizar classificação">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"></path><polyline points="21 3 21 9 15 9"></polyline></svg>' +
          '</button>' +
        '</div>' +
        '<p class="ranking-serie-criterio">Critério: <strong>Estrelas (★)</strong> → desempate por <strong>soma de recordes (pts)</strong> → <strong>gabaritos 8/8</strong>.</p>' +
        '<a href="' + baseArena + 'arena.html" style="display:flex;align-items:center;justify-content:space-between;gap:0.65rem;padding:0.6rem 0.9rem;margin:0.2rem 0 0.75rem;border-radius:11px;background:#eff6ff;border:1.5px solid #93c5fd;color:#1d4ed8;text-decoration:none;font-size:0.86rem;font-weight:800;">' +
          '<span style="display:inline-flex;align-items:center;gap:0.45rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"></circle><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"></polygon></svg><span>Jogar ao Vivo (Entrar com PIN)</span></span>' +
          '<span style="font-size:0.75rem;font-weight:600;color:#475569;">PIN liberado pelo professor →</span>' +
        '</a>' +
        '<div id="ranking-serie-tabs" class="perfil-tabs" role="tablist" aria-label="Filtrar ranking por turma" style="display:none;"></div>' +
        '<div id="ranking-serie-meta" class="ranking-serie-meta" aria-live="polite"></div>' +
        '<div id="ranking-serie-lista" class="ranking-serie-lista"></div>' +
        '<div class="perfil-modal-rodape">' +
          '<span class="cmat-assinatura-modal">Apenas codinomes • <strong>Prof. Pedro Ivo Brasil</strong></span>' +
          '<button id="btn-fechar-ranking-serie" type="button" class="btn btn-blue">Fechar</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    fundo.addEventListener('click', fecharModalRankingSerie);
    document.getElementById('modal-ranking-serie-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-ranking-serie').addEventListener('click', fecharModalRankingSerie);
    document.getElementById('btn-atualizar-ranking-serie').addEventListener('click', function () {
      carregarExibirRankingSerie(true);
    });
  }

  function carregarExibirRankingSerie(forcar) {
    var listaEl = document.getElementById('ranking-serie-lista');
    var metaEl = document.getElementById('ranking-serie-meta');
    var btnRef = document.getElementById('btn-atualizar-ranking-serie');
    if (btnRef) btnRef.disabled = true;
    if (listaEl && (forcar || !listaEl.innerHTML)) {
      listaEl.innerHTML = '<div class="ranking-serie-vazio">Carregando classificação da série…</div>';
    }
    if (metaEl && forcar) metaEl.textContent = 'Consultando a nuvem…';

    buscarRankingSerie(forcar, function (res) {
      if (btnRef) btnRef.disabled = false;
      if (!res || !res.ok) {
        if (listaEl) {
          listaEl.innerHTML = '<div class="ranking-serie-vazio erro">' + escHtmlPerfil((res && res.erro) || 'Não foi possível carregar o ranking agora.') + '</div>';
        }
        if (metaEl) metaEl.textContent = '';
        return;
      }
      renderizarConteudoRankingSerie(res.dados);
    });
  }

  function abrirModalRankingSerie() {
    var fundo = document.getElementById('modal-ranking-serie-fundo');
    if (!fundo) {
      criarModalRankingSerie();
      fundo = document.getElementById('modal-ranking-serie-fundo');
    }
    filtroTurmaRankingSerie = 'GERAL';
    fundo.classList.add('aberto');
    carregarExibirRankingSerie(false);
  }

  function fecharModalRankingSerie() {
    var fundo = document.getElementById('modal-ranking-serie-fundo');
    if (fundo) fundo.classList.remove('aberto');
  }

  function injetarBotaoTopo() {
    var topbar = document.querySelector('.topbar');
    var btnProj = document.getElementById('btn-projetor');
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || '';
    if (!topbar || document.getElementById('btn-perfil-cmat')) return;

    var btn = document.createElement('button');
    btn.id = 'btn-perfil-cmat';
    btn.type = 'button';
    btn.className = 'btn-perfil-topo';
    btn.addEventListener('click', function () { abrirModalPerfil('perfil'); });

    var btnRank = null;
    if (pagina !== 'painel-professor.html') {
      btnRank = document.createElement('button');
      btnRank.id = 'btn-ranking-serie';
      btnRank.type = 'button';
      btnRank.className = 'btn-ranking-topo';
      var rotSerie = rotuloSerieRanking(serieAtualPerfil());
      btnRank.title = 'Ranking Top 10 — ' + rotSerie;
      btnRank.setAttribute('aria-label', 'Abrir ranking Top 10 do ' + rotSerie);
      btnRank.innerHTML = svgIconePodio(19);
      btnRank.addEventListener('click', abrirModalRankingSerie);
    }

    var refAntes = document.getElementById('btn-lupa-topo') || btnProj;
    if (refAntes && refAntes.parentNode === topbar) {
      topbar.insertBefore(btn, refAntes);
      if (btnRank) topbar.insertBefore(btnRank, refAntes);
    } else {
      topbar.appendChild(btn);
      if (btnRank) topbar.appendChild(btnRank);
    }
    atualizarBotaoTopo();
  }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        injetarBotaoTopo();
        verificarPopupModoTreino();
      });
    } else {
      injetarBotaoTopo();
      verificarPopupModoTreino();
    }
  document.addEventListener('cmat:easter-egg-atualizado', function () {
    atualizarBotaoTopo();
    var fundo = document.getElementById('modal-perfil-fundo');
    if (fundo && fundo.classList.contains('aberto')) {
      preencherModalPerfil();
    }
  });
  document.addEventListener('cmat:colaboradores-atualizado', function () {
    atualizarBotaoTopo();
    var fundo = document.getElementById('modal-perfil-fundo');
    if (fundo && fundo.classList.contains('aberto')) {
      preencherModalPerfil();
    }
  });
  var CHAVE_AVISO_TREINO_SESSAO = 'cmat_aviso_treino_dispensado_v1';

  function fecharPopupModoTreino() {
    var m = document.getElementById('cmat-treino-banner');
    if (m) m.classList.remove('aberto');
  }

  function dispensarPopupModoTreino() {
    try {
      if (window.sessionStorage) window.sessionStorage.setItem(CHAVE_AVISO_TREINO_SESSAO, '1');
    } catch (e) {}
    fecharPopupModoTreino();
  }

  function verificarPopupModoTreino() {
    if (typeof document === 'undefined' || !document.body) return;
    var pagina = String(document.body.getAttribute('data-pagina') || '');
    var caminho = String((window.location && window.location.pathname) || '');
    if (pagina === 'painel-professor.html' || pagina === 'arena.html' || caminho.indexOf('/apresentacoes/') !== -1) return;
    if (document.body.classList.contains('modo-projetor')) return;
    if (!ehModoTreino()) return;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(CHAVE_AVISO_TREINO_SESSAO) === '1') return;
    } catch (e) {}

    if (!document.getElementById('cmat-treino-banner')) {
      var banner = document.createElement('div');
      banner.id = 'cmat-treino-banner';
      banner.className = 'cmat-treino-banner';
      banner.setAttribute('role', 'status');
      banner.setAttribute('aria-live', 'polite');
      banner.innerHTML =
        '<span class="cmat-treino-banner-ico" aria-hidden="true">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
            '<circle cx="7.5" cy="15.5" r="4.5"></circle>' +
            '<path d="m21 2-9.6 9.6"></path>' +
            '<path d="m15.5 7.5 3 3L22 7l-3-3"></path>' +
          '</svg>' +
        '</span>' +
        '<span class="cmat-treino-banner-txt"><strong>Modo Treino</strong><span class="cmat-treino-banner-sep"> · </span><span class="cmat-treino-banner-sub">progresso não salvo sem chave</span></span>' +
        '<button id="cmat-treino-banner-btn" type="button" class="cmat-treino-banner-btn">Vincular chave</button>' +
        '<button id="cmat-treino-banner-fechar" type="button" class="cmat-treino-banner-fechar" aria-label="Dispensar aviso" title="Dispensar">×</button>';
      document.body.appendChild(banner);

      document.getElementById('cmat-treino-banner-btn').addEventListener('click', function () {
        fecharPopupModoTreino();
        abrirModalPerfil('chave');
      });
      document.getElementById('cmat-treino-banner-fechar').addEventListener('click', dispensarPopupModoTreino);
    }

    setTimeout(function () {
      var m = document.getElementById('cmat-treino-banner');
      if (m && ehModoTreino()) {
        m.classList.add('aberto');
      }
    }, 320);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      fecharModalPerfil();
      fecharModalRankingSerie();
      fecharPopupModoTreino();
    }
  });

  var LIMITE_CONSECUTIVAS = 3;
  var JANELA_CONSECUTIVAS_MS = 30 * 60 * 1000;
  var CHAVE_CONSECUTIVAS = 'cmat_consecutivas_v1';

  function chaveConsecutiva(idJogo) {
    var p = carregarPerfil();
    return String(p.chave || getCodinome(p)) + '|' + String(idJogo || 'jogo');
  }

  function lerConsecutivas() {
    var mapa = lerJSON(CHAVE_CONSECUTIVAS, {});
    return (mapa && typeof mapa === 'object') ? mapa : {};
  }

  function obterStatusConsecutivas(idJogo) {
    var chave = chaveConsecutiva(idJogo);
    var mapa = lerConsecutivas();
    var entry = mapa[chave];
    var agora = Date.now();
    var jogadas = 0;
    var minutosRestantes = 0;
    if (entry && typeof entry === 'object') {
      var ts = Number(entry.ts || 0);
      var decorrido = agora - ts;
      if (ts > 0 && decorrido >= 0 && decorrido < JANELA_CONSECUTIVAS_MS) {
        jogadas = Math.max(0, parseInt(entry.n, 10) || 0);
        if (jogadas >= LIMITE_CONSECUTIVAS) {
          minutosRestantes = Math.max(1, Math.ceil((JANELA_CONSECUTIVAS_MS - decorrido) / 60000));
        }
      }
    }
    return {
      jogadas: jogadas,
      limite: LIMITE_CONSECUTIVAS,
      restantes: Math.max(0, LIMITE_CONSECUTIVAS - jogadas),
      bloqueado: jogadas >= LIMITE_CONSECUTIVAS,
      minutosRestantes: minutosRestantes
    };
  }

  function registrarPartidaConsecutiva(idJogo) {
    var chave = chaveConsecutiva(idJogo);
    var mapa = lerConsecutivas();
    var statusAtual = obterStatusConsecutivas(idJogo);
    var agora = Date.now();
    mapa[chave] = {
      n: statusAtual.jogadas + 1,
      ts: agora
    };
    salvarJSON(CHAVE_CONSECUTIVAS, mapa);
    return obterStatusConsecutivas(idJogo);
  }

  var CHAVE_CONFIRMADA = 'cmat_chave_salva_v1';

  function chaveFoiConfirmada() {
    try {
      return !!(window.localStorage && window.localStorage.getItem(CHAVE_CONFIRMADA) === '1');
    } catch (e) {
      return false;
    }
  }

  function marcarChaveConfirmada() {
    try {
      if (window.localStorage) window.localStorage.setItem(CHAVE_CONFIRMADA, '1');
    } catch (e) {}
  }

  window.CMAT_PERFIL = {
    TITULOS: TITULOS,
    SOBRENOMES: SOBRENOMES,
    TURMAS: TURMAS,
    CORES: CORES,
    SKINS: SKINS,
    LIMITE_CONSECUTIVAS: LIMITE_CONSECUTIVAS,
    limitePontosAtividade: limitePontosAtividade,
    chaveFoiConfirmada: chaveFoiConfirmada,
    marcarChaveConfirmada: marcarChaveConfirmada,
    ehModoTreino: ehModoTreino,
    ehProfessorPassaporte: ehProfessorPassaporte,
    calcularDominioAtividade: calcularDominioAtividade,
    desvincularPassaporte: desvincularPassaporte,
    carregarPerfil: carregarPerfil,
    salvarPerfil: salvarPerfil,
    getCodinome: getCodinome,
    totalEstrelas: totalEstrelas,
    totalDesafiosPerfeitos: totalDesafiosPerfeitos,
    skinDesbloqueada: skinDesbloqueada,
    svgAvatar: svgAvatar,
    desenharAvatarCanvas: desenharAvatarCanvas,
    exportarPassaporte: exportarPassaporte,
    importarPassaporte: importarPassaporte,
    sincronizarPassaporteAgora: sincronizarPassaporteNuvem,
    recuperarPassaportePorChave: recuperarPassaportePorChave,
    registrarPontuacao: registrarPontuacao,
    obterStatusConsecutivas: obterStatusConsecutivas,
    registrarPartidaConsecutiva: registrarPartidaConsecutiva,
    obterRankingGeral: obterRankingGeral,
    obterTop5: obterTop5,
    obterMinhasMarcas: obterMinhasMarcas,
    renderizarTop5: renderizarTop5,
    abrirModalPerfil: abrirModalPerfil,
    fecharModalPerfil: fecharModalPerfil,
    abrirModalRankingSerie: abrirModalRankingSerie,
    fecharModalRankingSerie: fecharModalRankingSerie,
    zerarProgresso: zerarProgresso
  };
})();
