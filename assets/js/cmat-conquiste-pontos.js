/* =========================================================================
   CMAT — Estrelas e Pontos ("Conquiste Pontos")
   Cada série (7ano, 8ano, 9ano) tem sua própria página isolada.
   Respeita liberação/bloqueio de livros (window.CMAT.livroEstaLiberado)
   e exibe itens não liberados em cinza com cadeado trancado na frente.
   ========================================================================= */
(function () {
  'use strict';

  var serie = (document.body && document.body.getAttribute('data-serie')) || '9ano';
  var baseRaw = (document.body && document.body.getAttribute('data-base')) || '../';
  var base = baseRaw.endsWith('/') ? baseRaw : (baseRaw + '/');
  var rotSerie = serie === '7ano' ? '7º Ano' : (serie === '8ano' ? '8º Ano' : '9º Ano');

  var estado = {
    aba: 'tudo',          // tudo | labs | jogos | arena
    status: 'todos',      // todos | pendente | melhorar | perfeito
    livro: 'todos',
    busca: ''
  };

  var SVG_TRIANGULO =
    '<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' +
      '<polygon points="4,2 14,8 4,14"></polygon>' +
    '</svg>';

  var SVG_CADEADO =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>' +
      '<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' +
    '</svg>';

  function el(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString('pt-BR');
  }

  function hrefRaiz(rel) {
    if (!rel) return '#';
    return base + String(rel).replace(/^\/+/, '');
  }

  function livroLiberado(numLivro) {
    var n = Number(numLivro || 1);
    if (window.CMAT && typeof window.CMAT.livroEstaLiberado === 'function') {
      return !!window.CMAT.livroEstaLiberado(n);
    }
    return n === 1;
  }

  function estrelasHtml(qtd, max) {
    var m = max || 3;
    var n = Math.max(0, Math.min(m, Number(qtd || 0)));
    var out = '';
    for (var i = 0; i < m; i++) {
      out += i < n ? '<span class="on">★</span>' : '<span>★</span>';
    }
    return '<span class="cp-estrelas" aria-label="' + n + ' de ' + m + ' estrelas">' + out + '</span>';
  }

  function statusPorEstrelas(est) {
    var n = Number(est || 0);
    if (n >= 3) return 'perfeito';
    if (n >= 1) return 'melhorar';
    return 'pendente';
  }

  function lerJsonLocal(chave) {
    try {
      var raw = window.localStorage.getItem(chave);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function obterProgressoCampanha(camp) {
    if (!camp) return { feitas: 0, total: 0, xp: 0 };
    var st = lerJsonLocal(camp.storageKey);
    var lista = st && Array.isArray(st[camp.campoConcluidas]) ? st[camp.campoConcluidas] : [];
    return {
      feitas: Math.min(camp.totalFases, lista.length),
      total: camp.totalFases,
      xp: st && st.xp ? Number(st.xp) : 0
    };
  }

  function ordenarLivros(livros) {
    if (window.CMAT && typeof window.CMAT.ordenarLivros === 'function') {
      return window.CMAT.ordenarLivros(livros, window.CMAT.getLivroInicial ? window.CMAT.getLivroInicial() : 1);
    }
    return livros.slice();
  }

  function montarDadosSerie() {
    var est = window.CMAT_ESTRUTURA || { livros: [] };
    var cat = (window.CMAT_CATALOGO_DESAFIOS && window.CMAT_CATALOGO_DESAFIOS.series && window.CMAT_CATALOGO_DESAFIOS.series[serie]) || {};
    var modMap = cat.modulos || {};
    var revisoes = cat.revisoes || [];
    var jogosGrupo = cat.jogosGrupo || [];
    var campanha = cat.campanha || null;
    var mesaId = cat.mesaId || ('mesa-' + serie);
    var mesaMaxPts = cat.mesaMaxPts || 1850;

    var livros = ordenarLivros(est.livros || []).map(function (liv) {
      var lib = livroLiberado(liv.numero);
      var itens = [];
      (liv.capitulos || []).forEach(function (cap) {
        (cap.blocos || []).forEach(function (b) {
          var meta = modMap[b.arquivo] || { id: '', maxPts: 1850 };
          var itemLib = lib && (b.status === 'pronto');
          itens.push({
            livroNumero: liv.numero,
            livroTitulo: liv.titulo || ('Livro ' + liv.numero),
            capNumero: cap.numero,
            capTitulo: cap.titulo || ('Capítulo ' + cap.numero),
            rotulo: b.rotulo_modulos || b.trilha_modulos || b.id,
            titulo: b.titulo,
            subtitulo: b.subtitulo_curto || '',
            arquivo: b.arquivo,
            href: hrefRaiz(b.arquivo + '#lab'),
            id: meta.id,
            maxPts: meta.maxPts || 1850,
            compartilhado: meta.compartilhado || 0,
            liberado: itemLib,
            busca: norm([liv.titulo, cap.titulo, b.rotulo_modulos, b.titulo, b.subtitulo_curto, (b.assuntos || []).join(' ')].join(' '))
          });
        });
      });
      return {
        numero: liv.numero,
        titulo: liv.titulo || ('Livro ' + liv.numero),
        liberado: lib,
        itens: itens
      };
    });

    return {
      livros: livros,
      revisoes: revisoes.map(function (rv) {
        return Object.assign({}, rv, { liberado: livroLiberado(rv.livroNumero) });
      }),
      jogosGrupo: jogosGrupo.map(function (j) {
        return Object.assign({}, j, { liberado: livroLiberado(j.livroNumero) });
      }),
      campanha: campanha,
      mesaId: mesaId,
      mesaMaxPts: mesaMaxPts
    };
  }

  function calcularResumo(dados, prog) {
    var idsUnicos = {};
    var estrelasLabs = 0, maxEstrelasLabs = 0, concluidosLabs = 0, perfeitosLabs = 0, ptsLabs = 0;
    var proximoLab = null;

    dados.livros.forEach(function (liv) {
      liv.itens.forEach(function (it) {
        var r = it.id ? prog[it.id] : null;
        var est = r ? Number(r.estrelas || 0) : 0;
        var pts = r ? Number(r.melhorPts || 0) : 0;
        if (!proximoLab && it.liberado && est === 0) proximoLab = it;
        if (it.id && !idsUnicos[it.id]) {
          idsUnicos[it.id] = true;
          maxEstrelasLabs += 3;
          estrelasLabs += Math.min(3, est);
          ptsLabs += pts;
          if (est >= 1) concluidosLabs++;
          if (est >= 3) perfeitosLabs++;
        }
      });
    });

    var rMesa = prog[dados.mesaId] || null;
    var estMesa = rMesa ? Math.min(3, Number(rMesa.estrelas || 0)) : 0;
    var ptsMesa = rMesa ? Number(rMesa.melhorPts || 0) : 0;
    var feitosMesa = rMesa ? Number(rMesa.melhorAcertos || 0) : 0;

    var estJogos = 0, maxEstJogos = dados.jogosGrupo.length * 3, ptsJogos = 0, concluidosJogos = 0, perfeitosJogos = 0;
    var proximoJogo = null;
    dados.jogosGrupo.forEach(function (j) {
      var r = prog[j.id] || null;
      var est = r ? Math.min(3, Number(r.estrelas || 0)) : 0;
      var pts = r ? Number(r.melhorPts || 0) : 0;
      estJogos += est;
      ptsJogos += pts;
      if (est >= 1) concluidosJogos++;
      if (est >= 3) perfeitosJogos++;
      if (!proximoJogo && j.liberado && est === 0) proximoJogo = j;
    });

    var estArena = 0, maxEstArena = dados.revisoes.length * 6;
    var concluidosArena = 0, perfeitosArena = 0;
    dados.revisoes.forEach(function (rv) {
      var k2 = rv.slot ? (prog['arena-k2-' + rv.slot] || null) : null;
      var k3 = rv.slot ? (prog['arena-k3-' + rv.slot] || null) : null;
      var e2 = k2 ? Math.min(3, Number(k2.estrelas || 0)) : 0;
      var e3 = k3 ? Math.min(3, Number(k3.estrelas || 0)) : 0;
      estArena += e2 + e3;
      if (e2 >= 1) concluidosArena++;
      if (e3 >= 1) concluidosArena++;
      if (e2 >= 3) perfeitosArena++;
      if (e3 >= 3) perfeitosArena++;
    });

    var totalUnicosLabs = Object.keys(idsUnicos).length;
    var totalAtivs = totalUnicosLabs + 1 + dados.jogosGrupo.length + (dados.revisoes.length * 2);
    var totalEstrelas = estrelasLabs + estMesa + estJogos + estArena;
    var maxEstrelas = maxEstrelasLabs + 3 + maxEstJogos + maxEstArena;
    var totalPts = ptsLabs + ptsMesa + ptsJogos;
    var totalConcluidos = concluidosLabs + (estMesa >= 1 ? 1 : 0) + concluidosJogos + concluidosArena;
    var totalPerfeitos = perfeitosLabs + (estMesa >= 3 ? 1 : 0) + perfeitosJogos + perfeitosArena;

    return {
      totalUnicosLabs: totalUnicosLabs,
      estMesa: estMesa,
      ptsMesa: ptsMesa,
      feitosMesa: feitosMesa,
      estJogos: estJogos,
      maxEstJogos: maxEstJogos,
      ptsJogos: ptsJogos,
      totalAtivs: totalAtivs,
      totalConcluidos: totalConcluidos,
      totalPerfeitos: totalPerfeitos,
      totalEstrelas: totalEstrelas,
      maxEstrelas: maxEstrelas,
      totalPts: totalPts,
      proximoHref: proximoLab ? proximoLab.href : (proximoJogo ? hrefRaiz(proximoJogo.arquivo) : hrefRaiz('mesa-geometrica.html?serie=' + serie)),
      proximoLabel: proximoLab ? ('Próximo lab: ' + proximoLab.rotulo + ' →') : (proximoJogo ? ('Próximo jogo: ' + proximoJogo.titulo + ' →') : 'Abrir Mesa Geométrica →')
    };
  }

  function renderizarDestaques(dados, res, prog) {
    var sec = el('cp-sec-jogos');
    if (!sec) return;
    var mostrar = (estado.aba === 'tudo' || estado.aba === 'jogos');
    sec.style.display = mostrar ? 'block' : 'none';
    if (!mostrar) return;

    var camp = dados.campanha;
    var campProg = obterProgressoCampanha(camp);

    var mesaCard =
      '<a class="cp-dest-card" href="' + esc(hrefRaiz('mesa-geometrica.html?serie=' + serie)) + '">' +
        '<span class="cp-dest-ico" aria-hidden="true">' +
          '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"></path><path d="m14.5 12.5 2-2"></path><path d="m11.5 9.5 2-2"></path><path d="m8.5 6.5 2-2"></path><path d="m17.5 15.5 2-2"></path></svg>' +
        '</span>' +
        '<div class="cp-dest-corpo">' +
          '<span class="cp-dest-kicker">Construções Geométricas • 7 desafios</span>' +
          '<div class="cp-dest-tit">Mesa Geométrica</div>' +
          '<div class="cp-dest-sub">Régua, compasso e transferidor • Pontua no modo Desafio</div>' +
          '<div class="cp-dest-meta">' +
            estrelasHtml(res.estMesa, 3) +
            '<span>' + fmtNum(res.ptsMesa) + ' / ' + fmtNum(dados.mesaMaxPts) + ' pts</span>' +
            (res.feitosMesa > 0 ? '<span>• ' + res.feitosMesa + '/7 feitas</span>' : '') +
          '</div>' +
        '</div>' +
      '</a>';

    var campCard = '';
    if (camp) {
      var iconeCamp = camp.capa
        ? '<img class="cp-dest-capa" src="' + esc(hrefRaiz(camp.capa)) + '" alt="" loading="lazy" />'
        : '<span class="cp-dest-ico terminal" aria-hidden="true">&gt;_</span>';
      campCard =
        '<a class="cp-dest-card' + (serie === '9ano' ? ' campanha-9ano' : '') + '" href="' + esc(hrefRaiz(camp.arquivo)) + '">' +
          iconeCamp +
          '<div class="cp-dest-corpo">' +
            '<span class="cp-dest-kicker">Campanha • ' + rotSerie + '</span>' +
            '<div class="cp-dest-tit">' + esc(camp.titulo) + '</div>' +
            '<div class="cp-dest-sub">' + esc(camp.subtitulo) + '</div>' +
            '<div class="cp-dest-meta">' +
              '<span>' + campProg.feitas + '/' + campProg.total + (serie === '9ano' ? ' setores' : ' fases') + '</span>' +
              (campProg.xp > 0 ? '<span>• ' + fmtNum(campProg.xp) + ' XP</span>' : '') +
            '</div>' +
          '</div>' +
        '</a>';
    }

    var jogosHtml = '';
    if (dados.jogosGrupo.length > 0) {
      jogosHtml =
        '<div style="margin-top:1.1rem;">' +
          '<div class="cp-sec-head" style="margin-bottom:0.55rem;">' +
            '<div>' +
              '<span class="kicker">Maior pontuação do ' + rotSerie + '</span>' +
              '<h3 style="margin:0.1rem 0 0; font-size:1rem; font-weight:800; color:#0f172a;">Jogos de Grupo (' + dados.jogosGrupo.length + ')</h3>' +
            '</div>' +
            '<span style="font-size:0.78rem; font-weight:800; color:#475569;">' + res.estJogos + '/' + res.maxEstJogos + ' ★ • ' + fmtNum(res.ptsJogos) + ' pts</span>' +
          '</div>' +
          '<div class="cp-jogos-grid">' +
            dados.jogosGrupo.map(function (j) {
              var r = prog[j.id] || null;
              var est = r ? Math.min(3, Number(r.estrelas || 0)) : 0;
              var pts = r ? Number(r.melhorPts || 0) : 0;

              if (!j.liberado) {
                return '<div class="cp-jogo-card bloqueado" aria-disabled="true" title="Livro ' + j.livroNumero + ' ainda não liberado pelo professor">' +
                  '<div>' +
                    '<div class="cp-jogo-grupo">' + esc(j.grupo) + ' • Livro ' + j.livroNumero + '</div>' +
                    '<div class="cp-jogo-tit"><span class="cp-cadeado-ico">' + SVG_CADEADO + '</span><span>' + esc(j.titulo) + '</span></div>' +
                  '</div>' +
                  '<div class="cp-jogo-foot">' +
                    '<span>Não liberado</span>' +
                    '<span class="cp-jogo-pts">até ' + fmtNum(j.maxPts) + ' pts</span>' +
                  '</div>' +
                '</div>';
              }

              var cls = est >= 3 ? ' perfeito' : (est >= 1 ? ' feito' : '');
              return '<a class="cp-jogo-card' + cls + '" href="' + esc(hrefRaiz(j.arquivo)) + '">' +
                '<div>' +
                  '<div class="cp-jogo-grupo">' + esc(j.grupo) + '</div>' +
                  '<div class="cp-jogo-tit"><span>' + esc(j.titulo) + '</span></div>' +
                '</div>' +
                '<div class="cp-jogo-foot">' +
                  estrelasHtml(est, 3) +
                  '<span class="cp-jogo-pts">' + (pts > 0 ? (fmtNum(pts) + ' / ' + fmtNum(j.maxPts) + ' pts') : ('até ' + fmtNum(j.maxPts) + ' pts')) + '</span>' +
                '</div>' +
              '</a>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    el('cp-jogos-corpo').innerHTML =
      '<div class="cp-destaques-grid">' + mesaCard + campCard + '</div>' +
      jogosHtml;
  }

  function preencherSelectLivros(dados) {
    var sel = el('cp-filtro-livro');
    if (!sel) return;
    var valAtual = estado.livro;
    sel.innerHTML = '<option value="todos">Todos os livros</option>' +
      dados.livros.map(function (liv) {
        return '<option value="' + liv.numero + '">Livro ' + liv.numero + ' — ' + esc(liv.titulo) + (liv.liberado ? '' : ' (bloqueado)') + '</option>';
      }).join('');
    sel.value = valAtual;
    if (sel.value !== valAtual) {
      estado.livro = 'todos';
      sel.value = 'todos';
    }
  }

  function renderizarLabs(dados, prog) {
    var sec = el('cp-sec-labs');
    if (!sec) return;
    var mostrar = (estado.aba === 'tudo' || estado.aba === 'labs');
    sec.style.display = mostrar ? 'block' : 'none';
    if (!mostrar) return;

    var q = norm(estado.busca);
    var filtrando = !!(q || estado.status !== 'todos' || estado.livro !== 'todos');
    var primeiroIncompleto = null;
    var blocos = [];
    var totalExibidos = 0;

    dados.livros.forEach(function (liv) {
      if (estado.livro !== 'todos' && String(liv.numero) !== String(estado.livro)) return;

      var estLivro = 0, maxEstLivro = 0;
      var idsLiv = {};
      var filtrados = [];

      liv.itens.forEach(function (it) {
        var r = it.id ? prog[it.id] : null;
        var est = r ? Math.min(3, Number(r.estrelas || 0)) : 0;
        var pts = r ? Number(r.melhorPts || 0) : 0;
        var st = statusPorEstrelas(est);

        if (it.id && !idsLiv[it.id]) {
          idsLiv[it.id] = true;
          estLivro += est;
          maxEstLivro += 3;
        }

        if (estado.status !== 'todos' && st !== estado.status) return;
        if (q && it.busca.indexOf(q) === -1) return;

        filtrados.push({ it: it, est: est, pts: pts, st: st });
      });

      if (filtrados.length === 0) return;
      totalExibidos += filtrados.length;
      if (primeiroIncompleto === null && liv.liberado && estLivro < maxEstLivro) primeiroIncompleto = liv.numero;

      var pct = maxEstLivro > 0 ? Math.round((estLivro / maxEstLivro) * 100) : 0;
      var abrir = filtrando ? liv.liberado : (liv.numero === primeiroIncompleto);
      var clsLiv = liv.liberado ? '' : ' bloqueado';
      var iconeCadLiv = liv.liberado ? '' : ('<span class="cp-cadeado-ico">' + SVG_CADEADO + '</span>');
      var resumoDir = liv.liberado
        ? ('<span>' + filtrados.length + ' mód.</span>' +
           '<span class="cp-mini-bar" aria-hidden="true"><span style="width:' + pct + '%;"></span></span>' +
           '<span>' + estLivro + '/' + maxEstLivro + ' ★</span>')
        : ('<span class="cp-tag lock">' + SVG_CADEADO + '<span>Não liberado</span></span>' +
           '<span>' + filtrados.length + ' mód.</span>');

      blocos.push(
        '<details class="cp-livro' + clsLiv + '"' + (abrir ? ' open' : '') + '>' +
          '<summary class="cp-livro-sum">' +
            '<div class="cp-livro-esq">' +
              '<span class="cp-livro-seta" aria-hidden="true">' + SVG_TRIANGULO + '</span>' +
              '<span class="cp-livro-tit">' + iconeCadLiv + '<span>Livro ' + liv.numero + ' — ' + esc(liv.titulo) + '</span></span>' +
            '</div>' +
            '<div class="cp-livro-dir">' + resumoDir + '</div>' +
          '</summary>' +
          '<div class="cp-livro-corpo">' +
            filtrados.map(function (row) {
              var it = row.it;
              var badgeComp = it.compartilhado > 1
                ? '<span class="cp-tag comp" title="Este desafio é compartilhado com ' + it.compartilhado + ' módulos vizinhos e conta uma vez no Passaporte.">Compartilhado</span>'
                : '';

              if (!it.liberado) {
                return '<div class="cp-item bloqueado" aria-disabled="true">' +
                  '<div class="cp-item-info">' +
                    '<div class="cp-item-tags">' +
                      '<span class="cp-tag">' + esc(it.rotulo) + '</span>' +
                      '<span class="cp-tag">Cap. ' + it.capNumero + '</span>' +
                      badgeComp +
                    '</div>' +
                    '<div class="cp-item-tit"><span class="cp-cadeado-ico">' + SVG_CADEADO + '</span><span>' + esc(it.titulo) + '</span></div>' +
                    (it.subtitulo ? '<div class="cp-item-sub">' + esc(it.subtitulo) + '</div>' : '') +
                  '</div>' +
                  '<div class="cp-item-dir">' +
                    '<span class="cp-btn-lock">' + SVG_CADEADO + '<span>Bloqueado</span></span>' +
                  '</div>' +
                '</div>';
              }

              var clsSt = row.st === 'perfeito' ? ' status-perfeito' : (row.st === 'melhorar' ? ' status-melhorar' : '');
              return '<div class="cp-item' + clsSt + '">' +
                '<div class="cp-item-info">' +
                  '<div class="cp-item-tags">' +
                    '<span class="cp-tag mod">' + esc(it.rotulo) + '</span>' +
                    '<span class="cp-tag">Cap. ' + it.capNumero + '</span>' +
                    badgeComp +
                  '</div>' +
                  '<div class="cp-item-tit"><span>' + esc(it.titulo) + '</span></div>' +
                  (it.subtitulo ? '<div class="cp-item-sub">' + esc(it.subtitulo) + '</div>' : '') +
                '</div>' +
                '<div class="cp-item-dir">' +
                  '<div class="cp-placar">' +
                    estrelasHtml(row.est, 3) +
                    '<span class="cp-pts' + (row.pts > 0 ? ' tem' : '') + '">' + (row.pts > 0 ? (fmtNum(row.pts) + ' pts') : ('até ' + fmtNum(it.maxPts) + ' pts')) + '</span>' +
                  '</div>' +
                  '<a class="cp-btn-ir" href="' + esc(it.href) + '">' + (row.st === 'pendente' ? 'Abrir Lab →' : 'Melhorar →') + '</a>' +
                '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</details>'
      );
    });

    if (el('cp-labs-cont-txt')) {
      el('cp-labs-cont-txt').textContent = totalExibidos + (totalExibidos === 1 ? ' módulo exibido' : ' módulos exibidos');
    }

    el('cp-labs-lista').innerHTML = blocos.length > 0
      ? blocos.join('')
      : '<div class="cp-vazio">Nenhum laboratório ou desafio corresponde aos filtros atuais. Tente limpar a busca ou mudar o status.</div>';
  }

  function renderizarArena(dados, prog) {
    var sec = el('cp-sec-arena');
    if (!sec) return;
    var mostrar = (estado.aba === 'tudo' || estado.aba === 'arena');
    sec.style.display = mostrar ? 'block' : 'none';
    if (!mostrar) return;

    var q = norm(estado.busca);
    var filtrando = !!(q || estado.status !== 'todos' || estado.livro !== 'todos');
    var ordemMap = {};
    dados.livros.forEach(function (l, i) { ordemMap[l.numero] = i; });
    var porLivro = {};

    dados.revisoes.forEach(function (rv) {
      if (estado.livro !== 'todos' && String(rv.livroNumero) !== String(estado.livro)) return;
      var k2 = rv.slot ? (prog['arena-k2-' + rv.slot] || null) : null;
      var k3 = rv.slot ? (prog['arena-k3-' + rv.slot] || null) : null;
      var e2 = k2 ? Math.min(3, Number(k2.estrelas || 0)) : 0;
      var e3 = k3 ? Math.min(3, Number(k3.estrelas || 0)) : 0;
      var st = (e2 >= 3 && e3 >= 3) ? 'perfeito' : ((e2 >= 1 || e3 >= 1) ? 'melhorar' : 'pendente');

      if (estado.status !== 'todos' && st !== estado.status) return;
      if (q && norm(rv.livroTitulo + ' ' + rv.capTitulo + ' ' + rv.rotulo).indexOf(q) === -1) return;

      if (!porLivro[rv.livroNumero]) {
        porLivro[rv.livroNumero] = {
          numero: rv.livroNumero,
          titulo: rv.livroTitulo,
          liberado: rv.liberado,
          itens: []
        };
      }
      porLivro[rv.livroNumero].itens.push({ rv: rv, e2: e2, e3: e3, st: st });
    });

    var chaves = Object.keys(porLivro).sort(function (a, b) {
      var ia = ordemMap[a] !== undefined ? ordemMap[a] : Number(a);
      var ib = ordemMap[b] !== undefined ? ordemMap[b] : Number(b);
      return ia - ib;
    });

    if (chaves.length === 0) {
      el('cp-arena-lista').innerHTML = '<div class="cp-vazio">Nenhuma revisão da Arena corresponde aos filtros atuais.</div>';
      return;
    }

    var primeiroLiberadoIdx = chaves.findIndex(function (k) { return porLivro[k].liberado; });

    el('cp-arena-lista').innerHTML = chaves.map(function (k, idx) {
      var grp = porLivro[k];
      var estGrp = 0, maxGrp = grp.itens.length * 6;
      grp.itens.forEach(function (r) { estGrp += r.e2 + r.e3; });
      var abrir = filtrando ? grp.liberado : (estado.aba === 'arena' && idx === primeiroLiberadoIdx);
      var clsLiv = grp.liberado ? '' : ' bloqueado';
      var iconeCadLiv = grp.liberado ? '' : ('<span class="cp-cadeado-ico">' + SVG_CADEADO + '</span>');
      var resumoDir = grp.liberado
        ? ('<span>' + grp.itens.length + (grp.itens.length === 1 ? ' revisão' : ' revisões') + '</span><span>' + estGrp + '/' + maxGrp + ' ★</span>')
        : ('<span class="cp-tag lock">' + SVG_CADEADO + '<span>Não liberado</span></span><span>' + grp.itens.length + (grp.itens.length === 1 ? ' revisão' : ' revisões') + '</span>');

      return '<details class="cp-livro' + clsLiv + '"' + (abrir ? ' open' : '') + '>' +
        '<summary class="cp-livro-sum">' +
          '<div class="cp-livro-esq">' +
            '<span class="cp-livro-seta" aria-hidden="true">' + SVG_TRIANGULO + '</span>' +
            '<span class="cp-livro-tit">' + iconeCadLiv + '<span>Livro ' + grp.numero + ' — ' + esc(grp.titulo) + '</span></span>' +
          '</div>' +
          '<div class="cp-livro-dir">' + resumoDir + '</div>' +
        '</summary>' +
        '<div class="cp-livro-corpo">' +
          grp.itens.map(function (row) {
            var rv = row.rv;
            if (!grp.liberado) {
              return '<div class="cp-item bloqueado" aria-disabled="true">' +
                '<div class="cp-item-info">' +
                  '<div class="cp-item-tags">' +
                    '<span class="cp-tag">Arena CMAT</span>' +
                    '<span class="cp-tag">Cap. ' + rv.capNumero + '</span>' +
                  '</div>' +
                  '<div class="cp-item-tit"><span class="cp-cadeado-ico">' + SVG_CADEADO + '</span><span>' + esc(rv.capTitulo) + '</span></div>' +
                  '<div class="cp-item-sub">Treino Individual (K2) e Desafio (K3) • 1–3 ★ fixas (sem velocidade)</div>' +
                '</div>' +
                '<div class="cp-item-dir">' +
                  '<span class="cp-btn-lock">' + SVG_CADEADO + '<span>Bloqueado</span></span>' +
                '</div>' +
              '</div>';
            }

            var clsSt = row.st === 'perfeito' ? ' status-perfeito' : (row.st === 'melhorar' ? ' status-melhorar' : '');
            return '<div class="cp-item' + clsSt + '">' +
              '<div class="cp-item-info">' +
                '<div class="cp-item-tags">' +
                  '<span class="cp-tag arena">Arena CMAT</span>' +
                  '<span class="cp-tag">Cap. ' + rv.capNumero + '</span>' +
                '</div>' +
                '<div class="cp-item-tit"><span>' + esc(rv.capTitulo) + '</span></div>' +
                '<div class="cp-item-sub">Treino Individual (K2) e Desafio (K3) • 1–3 ★ fixas (sem velocidade)</div>' +
              '</div>' +
              '<div class="cp-item-dir">' +
                '<div class="cp-arena-badges">' +
                  '<span class="cp-arena-pill' + (row.e2 > 0 ? ' ok' : '') + '">K2: ' + row.e2 + '/3 ★</span>' +
                  '<span class="cp-arena-pill' + (row.e3 > 0 ? ' ok' : '') + '">K3: ' + row.e3 + '/3 ★</span>' +
                '</div>' +
                '<a class="cp-btn-ir" href="' + esc(hrefRaiz(rv.arquivo)) + '">Revisar →</a>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</details>';
    }).join('');
  }

  function renderizar() {
    var perfApi = window.CMAT_PERFIL;
    var perfil = perfApi ? perfApi.carregarPerfil() : { progresso: {} };
    var prog = (perfil && perfil.progresso) || {};
    var emTreino = perfApi && perfApi.ehModoTreino ? perfApi.ehModoTreino(perfil) : false;

    var avisoT = el('cp-aviso-treino');
    if (avisoT) avisoT.style.display = emTreino ? 'flex' : 'none';
    var btnVinc = el('cp-btn-vincular');
    if (btnVinc && perfApi) btnVinc.onclick = function () { perfApi.abrirModalPerfil('chave'); };

    var dados = montarDadosSerie();
    preencherSelectLivros(dados);
    var res = calcularResumo(dados, prog);

    var pctEst = res.maxEstrelas > 0 ? Math.round((res.totalEstrelas / res.maxEstrelas) * 100) : 0;
    if (el('cp-kpis')) {
      el('cp-kpis').innerHTML =
        '<div class="cp-kpi">' +
          '<span class="cp-kpi-val serie">' + fmtNum(res.totalEstrelas) + ' / ' + fmtNum(res.maxEstrelas) + ' ★</span>' +
          '<span class="cp-kpi-lbl">Estrelas conquistadas (' + pctEst + '%)</span>' +
          '<div class="cp-kpi-bar" aria-hidden="true"><span style="width:' + pctEst + '%;"></span></div>' +
        '</div>' +
        '<div class="cp-kpi">' +
          '<span class="cp-kpi-val">' + fmtNum(res.totalPts) + ' pts</span>' +
          '<span class="cp-kpi-lbl">Soma dos seus melhores recordes</span>' +
        '</div>' +
        '<div class="cp-kpi">' +
          '<span class="cp-kpi-val serie">' + res.totalConcluidos + ' / ' + res.totalAtivs + '</span>' +
          '<span class="cp-kpi-lbl">Atividades com pelo menos 1 ★</span>' +
        '</div>' +
        '<div class="cp-kpi">' +
          '<span class="cp-kpi-val">' + res.totalPerfeitos + '</span>' +
          '<span class="cp-kpi-lbl">Concluídas com 3 ★</span>' +
        '</div>';
    }

    var proxBtn = el('cp-prox-btn');
    if (proxBtn) {
      proxBtn.href = res.proximoHref;
      proxBtn.textContent = res.proximoLabel;
    }

    if (el('cp-cont-tudo')) el('cp-cont-tudo').textContent = res.totalAtivs;
    if (el('cp-cont-labs')) el('cp-cont-labs').textContent = res.totalUnicosLabs;
    if (el('cp-cont-jogos')) el('cp-cont-jogos').textContent = (1 + (dados.campanha ? 1 : 0) + dados.jogosGrupo.length);
    if (el('cp-cont-arena')) el('cp-cont-arena').textContent = dados.revisoes.length;

    var filtrosEl = document.querySelector('.cp-filtros');
    if (filtrosEl) filtrosEl.style.display = (estado.aba === 'jogos') ? 'none' : 'flex';

    renderizarDestaques(dados, res, prog);
    renderizarLabs(dados, prog);
    renderizarArena(dados, prog);
  }

  function ligarControles() {
    var abaBtns = document.querySelectorAll('.cp-aba-btn[data-aba]');
    abaBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.aba = btn.getAttribute('data-aba') || 'tudo';
        abaBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('ativo', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderizar();
      });
    });

    var statusBtns = document.querySelectorAll('.cp-chip[data-status]');
    statusBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.status = btn.getAttribute('data-status') || 'todos';
        statusBtns.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        renderizar();
      });
    });

    var selLivro = el('cp-filtro-livro');
    if (selLivro) {
      selLivro.addEventListener('change', function () {
        estado.livro = selLivro.value || 'todos';
        renderizar();
      });
    }

    var inpBusca = el('cp-busca');
    if (inpBusca) {
      inpBusca.addEventListener('input', function () {
        estado.busca = inpBusca.value || '';
        renderizar();
      });
    }
  }

  function iniciar() {
    ligarControles();
    renderizar();

    document.addEventListener('cmat:livros-acesso', renderizar);
    document.addEventListener('cmat:ordem-livros', renderizar);

    var tentativas = 0;
    var timer = setInterval(function () {
      tentativas++;
      if (window.CMAT_PERFIL) {
        clearInterval(timer);
        renderizar();
        document.addEventListener('cmat:perfil-atualizado', renderizar);
      } else if (tentativas > 40) {
        clearInterval(timer);
      }
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
