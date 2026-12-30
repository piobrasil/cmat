/* =========================================================================
   CMAT — Motor Reutilizável de Mapas Mentais Interativos (100% Offline)
   Suporta:
     - Layouts: 'radial' | 'arvore' | 'fluxo' (configurável por capítulo)
     - Divulgação progressiva: expandir/recolher por ramo e global
     - Modo Auto-teste: oculta fórmulas/dicas para revisão ativa
     - Painel de detalhe contextual com mini-SVG, exemplo e erro comum
     - Versão responsiva (acordeão vertical em telas <= 780px)
     - Impressão limpa em A4 paisagem (mapa + folha-resumo de fórmulas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var PALETA_HEX = {
    azul:     { cor: '#2563eb', suave: '#eff6ff', borda: '#93c5fd', texto: '#1e40af', glow: 'rgba(37, 99, 235, 0.24)' },
    verde:    { cor: '#059669', suave: '#ecfdf5', borda: '#6ee7b7', texto: '#065f46', glow: 'rgba(5, 150, 105, 0.24)' },
    roxo:     { cor: '#7c3aed', suave: '#f5f3ff', borda: '#c4b5fd', texto: '#5b21b6', glow: 'rgba(124, 58, 237, 0.24)' },
    ambar:    { cor: '#d97706', suave: '#fffbeb', borda: '#fcd34d', texto: '#92400e', glow: 'rgba(217, 119, 6, 0.24)' },
    ciano:    { cor: '#0891b2', suave: '#ecfeff', borda: '#67e8f9', texto: '#155e75', glow: 'rgba(8, 145, 178, 0.24)' },
    rosa:     { cor: '#e11d48', suave: '#fff1f2', borda: '#fda4af', texto: '#9f1239', glow: 'rgba(225, 29, 72, 0.24)' }
  };

  function paleta(nome) {
    return PALETA_HEX[nome] || PALETA_HEX.azul;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function criarSvg(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function estiloCor(pal) {
    return (
      '--cor-ramo:' + pal.cor + ';' +
      '--cor-suave:' + pal.suave + ';' +
      '--cor-borda:' + pal.borda + ';' +
      '--cor-texto:' + pal.texto + ';' +
      '--cor-borda-suave:' + pal.glow + ';'
    );
  }

  function iniciarMapa() {
    var dados = window.CMAT_MAPA_DADOS;
    var root = document.getElementById('cmat-mapa-root');
    if (!dados || !root) return;

    var base = (document.body && document.body.getAttribute('data-base')) || '../../';
    var estado = {
      layout: 'radial',
      expandidos: {},
      selecionado: { tipo: 'central', id: 'central' },
      autoTeste: false,
      revelados: {},
      zoom: 1
    };

    var totalNosTeste = 0;
    (dados.ramos || []).forEach(function (r) {
      estado.expandidos[r.id] = (r.expandidoInicial === true);
      totalNosTeste += (r.subnos || []).length;
    });

    function buscarRamo(id) {
      for (var i = 0; i < (dados.ramos || []).length; i++) {
        if (dados.ramos[i].id === id) return dados.ramos[i];
      }
      return null;
    }

    function buscarSub(id) {
      var ramos = dados.ramos || [];
      for (var i = 0; i < ramos.length; i++) {
        var subs = ramos[i].subnos || [];
        for (var j = 0; j < subs.length; j++) {
          if (subs[j].id === id) return { ramo: ramos[i], sub: subs[j] };
        }
      }
      return null;
    }

    function contarRevelados() {
      var n = 0;
      Object.keys(estado.revelados).forEach(function (k) {
        if (estado.revelados[k]) n += 1;
      });
      return n;
    }

    function estaMascarado(subId) {
      return estado.autoTeste && !estado.revelados[subId];
    }

    /* ---------------- MONTAGEM DO ESQUELETO DA PÁGINA ---------------- */
    var html =
      '<div class="mapa-barra-ferramentas" role="toolbar" aria-label="Controles do Mapa Mental">' +
        '<div class="mapa-grupo-controles mapa-ctrl-desktop">' +
          '<span class="mapa-lbl-ctrl">Visual:</span>' +
          '<div class="mapa-seg-group" role="group" aria-label="Escolher estilo do mapa">' +
            '<button type="button" class="mapa-seg-btn" data-layout="radial">Radial</button>' +
            '<button type="button" class="mapa-seg-btn" data-layout="arvore">Árvore</button>' +
            '<button type="button" class="mapa-seg-btn" data-layout="fluxo">Blocos</button>' +
          '</div>' +
        '</div>' +
        '<div class="mapa-grupo-controles">' +
          '<button type="button" class="mapa-btn-tool" id="mapa-btn-recolher">Recolher tudo</button>' +
          '<button type="button" class="mapa-btn-tool" id="mapa-btn-expandir">Expandir tudo</button>' +
          '<button type="button" class="mapa-btn-tool" id="mapa-btn-autoteste" aria-pressed="false">Auto-teste</button>' +
          '<button type="button" class="mapa-btn-tool mapa-ctrl-desktop" id="mapa-btn-imprimir">Imprimir / PDF</button>' +
        '</div>' +
        '<div class="mapa-grupo-controles mapa-ctrl-desktop" id="mapa-grupo-zoom">' +
          '<span class="mapa-lbl-ctrl">Zoom:</span>' +
          '<button type="button" class="mapa-btn-tool btn-zoom" id="mapa-zoom-menos" aria-label="Diminuir zoom">−</button>' +
          '<button type="button" class="mapa-zoom-chip" id="mapa-zoom-val" title="Clique para voltar a 100%">100%</button>' +
          '<button type="button" class="mapa-btn-tool btn-zoom" id="mapa-zoom-mais" aria-label="Aumentar zoom">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="mapa-autoteste-banner" id="mapa-autoteste-banner">' +
        '<div><strong>Modo Auto-teste ativo:</strong> tente lembrar cada fórmula antes de clicar nos cartões para revelar.</div>' +
        '<div style="display:flex;align-items:center;gap:0.5rem;">' +
          '<span class="mapa-autoteste-progresso" id="mapa-autoteste-progresso">0/' + totalNosTeste + ' revelados</span>' +
          '<button type="button" class="mapa-btn-tool" id="mapa-btn-reset-teste" style="padding:0.26rem 0.58rem;font-size:0.74rem;">Ocultar tudo</button>' +
        '</div>' +
      '</div>' +
      '<div class="mapa-workspace">' +
        '<div class="mapa-palco-card">' +
          '<div class="mapa-palco-scroll" id="mapa-palco-scroll">' +
            '<div class="mapa-zoom-wrap" id="mapa-zoom-wrap"></div>' +
          '</div>' +
          '<div class="mapa-dica-bar">' +
            '<span><strong>Dica:</strong> clique em qualquer conceito para ver fórmula, exemplo e pegadinha clássica • use <strong>+ / −</strong> para revelar ramo por ramo na aula.</span>' +
            '<span>' + esc(dados.referenciaOficial || '') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="mapa-mobile-lista" id="mapa-mobile-lista"></div>' +
        '<div class="mapa-detalhe-card" id="mapa-detalhe-card" aria-live="polite"></div>' +
      '</div>' +
      '<div class="mapa-print-resumo" id="mapa-print-resumo"></div>';

    if (dados.proximoPasso && dados.proximoPasso.arquivo) {
      html +=
        '<div class="mapa-proximo-card">' +
          '<div>' +
            '<div class="mapa-proximo-kicker">Próximo Passo do Capítulo</div>' +
            '<div class="mapa-proximo-titulo">' + esc(dados.proximoPasso.titulo || 'Ir para Revisão & Desafios') + '</div>' +
            '<div class="mapa-proximo-desc">' + esc(dados.proximoPasso.descricao || 'Agora pratique com a Arena CMAT, Estudo Guiado e Jornada COC.') + '</div>' +
          '</div>' +
          '<a class="mapa-btn-avancar" href="' + esc(base + dados.proximoPasso.arquivo) + '">' +
            esc(dados.proximoPasso.rotuloBotao || 'Revisão & Desafios →') +
          '</a>' +
        '</div>';
    }

    root.innerHTML = html;

    var zoomWrap = document.getElementById('mapa-zoom-wrap');
    var mobileLista = document.getElementById('mapa-mobile-lista');
    var detalheCard = document.getElementById('mapa-detalhe-card');
    var printResumo = document.getElementById('mapa-print-resumo');
    var bannerTeste = document.getElementById('mapa-autoteste-banner');
    var progTeste = document.getElementById('mapa-autoteste-progresso');

    /* ---------------- RENDERIZAÇÃO DO CONTEÚDO DOS NÓS ---------------- */
    function htmlNoCentral(extraStyle) {
      var sel = estado.selecionado.tipo === 'central' ? ' selecionado' : '';
      return (
        '<button type="button" class="mapa-no mapa-no-central' + sel + '" data-sel-tipo="central" data-sel-id="central"' + (extraStyle ? ' style="' + extraStyle + '"' : '') + '>' +
          '<span class="mapa-central-tag">' + esc(dados.central.tag || 'Mapa Mental') + '</span>' +
          '<div class="mapa-central-titulo">' + dados.central.tituloHtml + '</div>' +
          (dados.central.expressaoHtml ? '<div class="mapa-central-expr">' + dados.central.expressaoHtml + '</div>' : '') +
        '</button>'
      );
    }

    function htmlNoRamo(r, idx, posStyle) {
      var pal = paleta(r.cor);
      var exp = !!estado.expandidos[r.id];
      var sel = (estado.selecionado.tipo === 'ramo' && estado.selecionado.id === r.id) ? ' selecionado' : '';
      var qtd = (r.subnos || []).length;
      return (
        '<div class="mapa-no mapa-no-ramo' + sel + '" role="button" tabindex="0" data-sel-tipo="ramo" data-sel-id="' + esc(r.id) + '" style="' + estiloCor(pal) + (posStyle || '') + '">' +
          '<div class="mapa-ramo-topo">' +
            '<span class="mapa-ramo-num">' + (idx + 1) + '. ' + esc(r.rotuloCurto || 'Conceito') + '</span>' +
            (qtd > 0
              ? '<button type="button" class="mapa-ramo-toggle" data-toggle-ramo="' + esc(r.id) + '" aria-label="' + (exp ? 'Recolher' : 'Expandir') + ' ramo ' + esc((r.tituloTexto || r.tituloHtml || r.rotuloCurto || '').replace(/<[^>]+>/g, '')) + '" title="' + (exp ? 'Recolher ramo' : 'Expandir ramo') + '">' + (exp ? '−' : '+') + '</button>'
              : '') +
          '</div>' +
          '<div class="mapa-ramo-titulo">' + r.tituloHtml + '</div>' +
          (r.resumoCurtoHtml
            ? '<div class="mapa-ramo-resumo">' + r.resumoCurtoHtml + '</div>'
            : (r.resumoCurto ? '<div class="mapa-ramo-resumo">' + esc(r.resumoCurto) + '</div>' : '')) +
        '</div>'
      );
    }

    function htmlNoSub(r, s, posStyle) {
      var pal = paleta(r.cor);
      var sel = (estado.selecionado.tipo === 'sub' && estado.selecionado.id === s.id) ? ' selecionado' : '';
      var masc = estaMascarado(s.id);
      var chip = masc
        ? '<span class="mapa-sub-chip mascarado">? clique para revelar</span>'
        : (s.chipHtml ? '<span class="mapa-sub-chip">' + s.chipHtml + '</span>' : '');
      return (
        '<button type="button" class="mapa-no mapa-no-sub' + sel + '" data-sel-tipo="sub" data-sel-id="' + esc(s.id) + '" style="' + estiloCor(pal) + (posStyle || '') + '">' +
          '<div class="mapa-sub-titulo">' + s.tituloHtml + '</div>' +
          chip +
        '</button>'
      );
    }

    /* ---------------- LAYOUT 1: RADIAL (ESQUERDA ↔ CENTRO ↔ DIREITA) ---------------- */
    function renderRadial() {
      var ramos = dados.ramos || [];
      var esq = [];
      var dir = [];
      ramos.forEach(function (r, idx) {
        if (r.lado === 'esquerda') esq.push({ r: r, idx: idx });
        else if (r.lado === 'direita') dir.push({ r: r, idx: idx });
        else if (idx < Math.ceil(ramos.length / 2)) esq.push({ r: r, idx: idx });
        else dir.push({ r: r, idx: idx });
      });

      var wSub = 172;
      var wCentro = 186;
      var gapCol = 24;
      var padX = 12;
      var padY = 22;
      var subGap = 14;
      var ramoGap = 24;

      var temSubEsq = esq.some(function (o) { return estado.expandidos[o.r.id] && (o.r.subnos || []).length; });
      var temSubDir = dir.some(function (o) { return estado.expandidos[o.r.id] && (o.r.subnos || []).length; });

      var canvas = document.createElement('div');
      canvas.className = 'mapa-canvas';
      canvas.style.width = '1200px';
      canvas.style.height = '400px';

      var nosHtml = htmlNoCentral('left:0px;top:0px;');
      var allItems = esq.concat(dir);
      allItems.forEach(function (o) {
        nosHtml += htmlNoRamo(o.r, o.idx, 'left:0px;top:0px;');
        if (estado.expandidos[o.r.id] && o.r.subnos) {
          o.r.subnos.forEach(function (s) {
            nosHtml += htmlNoSub(o.r, s, 'left:0px;top:0px;');
          });
        }
      });

      canvas.innerHTML = nosHtml;
      zoomWrap.innerHTML = '';
      zoomWrap.appendChild(canvas);

      // Medir alturas E larguras reais (permite box alargar para nenhuma fórmula quebrar!)
      var elCentro = canvas.querySelector('.mapa-no-central');
      var hCentro = elCentro ? elCentro.offsetHeight : 108;

      function medirLado(lista) {
        var maxWRamo = 224;
        var blocos = lista.map(function (o) {
          var elRamo = canvas.querySelector('.mapa-no-ramo[data-sel-id="' + o.r.id + '"]');
          var hRamo = elRamo ? elRamo.offsetHeight : 90;
          var wRamo = elRamo ? Math.ceil(elRamo.offsetWidth) : 224;
          if (wRamo > maxWRamo) maxWRamo = wRamo;
          var subs = (estado.expandidos[o.r.id] && o.r.subnos) ? o.r.subnos : [];
          var subInfos = subs.map(function (s) {
            var elS = canvas.querySelector('.mapa-no-sub[data-sel-id="' + s.id + '"]');
            return { s: s, el: elS, h: elS ? elS.offsetHeight : 54 };
          });
          var hSubs = 0;
          subInfos.forEach(function (si, i) { hSubs += si.h + (i > 0 ? subGap : 0); });
          return { r: o.r, elRamo: elRamo, hRamo: hRamo, wRamo: wRamo, subInfos: subInfos, hSubs: hSubs, hBloco: Math.max(hRamo, hSubs) };
        });
        var totalH = 0;
        blocos.forEach(function (b, i) { totalH += b.hBloco + (i > 0 ? ramoGap : 0); });
        return { blocos: blocos, totalH: totalH, maxWRamo: maxWRamo };
      }

      var calcEsq = medirLado(esq);
      var calcDir = medirLado(dir);

      // Recalcula colunas com larguras reais (mantendo centro simétrico e sem sobreposição)
      var xSubEsq = padX;
      var xRamoEsqEdge = temSubEsq ? (xSubEsq + wSub + gapCol + calcEsq.maxWRamo) : (padX + calcEsq.maxWRamo);
      var xCentro = xRamoEsqEdge + gapCol + 6;
      var xRamoDirStart = xCentro + wCentro + gapCol + 6;
      var xSubDir = xRamoDirStart + calcDir.maxWRamo + gapCol;
      var larguraTotal = temSubDir ? (xSubDir + wSub + padX) : (xRamoDirStart + calcDir.maxWRamo + padX);

      var alturaTotal = Math.max(calcEsq.totalH, calcDir.totalH, hCentro, 220) + padY * 2 + 24;
      var cyCentro = (alturaTotal - 20) / 2;
      canvas.style.width = larguraTotal + 'px';
      canvas.style.height = alturaTotal + 'px';
      if (elCentro) {
        elCentro.style.left = xCentro + 'px';
        elCentro.style.top = (cyCentro - hCentro / 2) + 'px';
      }

      var svg = criarSvg('svg', {
        'class': 'mapa-svg-linhas',
        viewBox: '0 0 ' + larguraTotal + ' ' + alturaTotal,
        width: larguraTotal,
        height: alturaTotal,
        'aria-hidden': 'true'
      });

      function posicionarLado(calc, ehEsquerda) {
        var yCursor = (alturaTotal - 20 - calc.totalH) / 2;

        calc.blocos.forEach(function (b) {
          var pal = paleta(b.r.cor);
          var cyRamo = yCursor + b.hBloco / 2;
          // Lado esquerdo: alinha borda direita próxima ao centro (alarga p/ fora se precisar)
          // Lado direito: alinha borda esquerda próxima ao centro (alarga p/ direita se precisar)
          var xRamoLeft = ehEsquerda ? (xRamoEsqEdge - b.wRamo) : xRamoDirStart;
          var xRamoRight = xRamoLeft + b.wRamo;
          if (b.elRamo) {
            b.elRamo.style.left = xRamoLeft + 'px';
            b.elRamo.style.top = (cyRamo - b.hRamo / 2) + 'px';
          }

          var p0x = ehEsquerda ? xCentro : (xCentro + wCentro);
          var p3x = ehEsquerda ? xRamoRight : xRamoLeft;
          var cpx = (p0x + p3x) / 2;
          svg.appendChild(criarSvg('path', {
            d: 'M ' + p0x + ' ' + cyCentro + ' C ' + cpx + ' ' + cyCentro + ', ' + cpx + ' ' + cyRamo + ', ' + p3x + ' ' + cyRamo,
            fill: 'none',
            stroke: pal.cor,
            'stroke-width': 3.2,
            'stroke-linecap': 'round'
          }));

          if (b.subInfos.length > 0) {
            var ySub = cyRamo - b.hSubs / 2;
            var xSubLeft = ehEsquerda ? xSubEsq : xSubDir;
            b.subInfos.forEach(function (si) {
              var cySub = ySub + si.h / 2;
              if (si.el) {
                si.el.style.left = xSubLeft + 'px';
                si.el.style.top = ySub + 'px';
              }

              var s0x = ehEsquerda ? xRamoLeft : xRamoRight;
              var s3x = ehEsquerda ? (xSubLeft + wSub) : xSubLeft;
              var scpx = (s0x + s3x) / 2;
              svg.appendChild(criarSvg('path', {
                d: 'M ' + s0x + ' ' + cyRamo + ' C ' + scpx + ' ' + cyRamo + ', ' + scpx + ' ' + cySub + ', ' + s3x + ' ' + cySub,
                fill: 'none',
                stroke: pal.borda,
                'stroke-width': 2.2,
                'stroke-linecap': 'round'
              }));

              ySub += si.h + subGap;
            });
          }

          yCursor += b.hBloco + ramoGap;
        });
      }

      posicionarLado(calcEsq, true);
      posicionarLado(calcDir, false);
      canvas.insertBefore(svg, canvas.firstChild);

      var wm = document.createElement('div');
      wm.className = 'mapa-watermark';
      wm.textContent = 'Prof. Pedro Ivo Brasil';
      canvas.appendChild(wm);
    }

    /* ---------------- LAYOUT 2: ÁRVORE (ESQUERDA → DIREITA) ---------------- */
    function renderArvore() {
      var ramos = dados.ramos || [];
      var padX = 24;
      var padY = 22;
      var wCentro = 210;
      var wSub = 250;
      var gapCol = 46;
      var subGap = 14;
      var ramoGap = 22;

      var temSubs = ramos.some(function (r) { return estado.expandidos[r.id] && (r.subnos || []).length; });
      var xCentro = padX;
      var xRamo = xCentro + wCentro + gapCol;

      var canvas = document.createElement('div');
      canvas.className = 'mapa-canvas';
      canvas.style.width = '1100px';
      canvas.style.height = '400px';

      var nosHtml = htmlNoCentral('left:' + xCentro + 'px;top:0px;width:' + wCentro + 'px;');
      ramos.forEach(function (r, idx) {
        nosHtml += htmlNoRamo(r, idx, 'left:' + xRamo + 'px;top:0px;');
        if (estado.expandidos[r.id] && r.subnos) {
          r.subnos.forEach(function (s) {
            nosHtml += htmlNoSub(r, s, 'left:0px;top:0px;width:' + wSub + 'px;');
          });
        }
      });

      canvas.innerHTML = nosHtml;
      zoomWrap.innerHTML = '';
      zoomWrap.appendChild(canvas);

      var elCentro = canvas.querySelector('.mapa-no-central');
      var hCentro = elCentro ? elCentro.offsetHeight : 108;

      var maxWRamo = 224;
      var blocos = ramos.map(function (r) {
        var elRamo = canvas.querySelector('.mapa-no-ramo[data-sel-id="' + r.id + '"]');
        var hRamo = elRamo ? elRamo.offsetHeight : 90;
        var wRamo = elRamo ? Math.ceil(elRamo.offsetWidth) : 224;
        if (wRamo > maxWRamo) maxWRamo = wRamo;
        var subs = (estado.expandidos[r.id] && r.subnos) ? r.subnos : [];
        var subInfos = subs.map(function (s) {
          var elS = canvas.querySelector('.mapa-no-sub[data-sel-id="' + s.id + '"]');
          return { s: s, el: elS, h: elS ? elS.offsetHeight : 54 };
        });
        var hSubs = 0;
        subInfos.forEach(function (si, i) { hSubs += si.h + (i > 0 ? subGap : 0); });
        return { r: r, elRamo: elRamo, hRamo: hRamo, wRamo: wRamo, subInfos: subInfos, hSubs: hSubs, hBloco: Math.max(hRamo, hSubs) };
      });

      var xSub = xRamo + maxWRamo + gapCol;
      var larguraTotal = temSubs ? (xSub + wSub + padX) : (xRamo + maxWRamo + padX);

      var totalH = 0;
      blocos.forEach(function (b, i) { totalH += b.hBloco + (i > 0 ? ramoGap : 0); });
      var alturaTotal = Math.max(totalH, hCentro, 260) + padY * 2 + 24;
      var cyCentro = (alturaTotal - 20) / 2;
      canvas.style.width = larguraTotal + 'px';
      canvas.style.height = alturaTotal + 'px';
      if (elCentro) elCentro.style.top = (cyCentro - hCentro / 2) + 'px';

      var svg = criarSvg('svg', {
        'class': 'mapa-svg-linhas',
        viewBox: '0 0 ' + larguraTotal + ' ' + alturaTotal,
        width: larguraTotal,
        height: alturaTotal,
        'aria-hidden': 'true'
      });

      var yCursor = (alturaTotal - 20 - totalH) / 2;
      blocos.forEach(function (b) {
        var pal = paleta(b.r.cor);
        var cyRamo = yCursor + b.hBloco / 2;
        if (b.elRamo) b.elRamo.style.top = (cyRamo - b.hRamo / 2) + 'px';

        var p0x = xCentro + wCentro;
        var p3x = xRamo;
        var cpx = (p0x + p3x) / 2;
        svg.appendChild(criarSvg('path', {
          d: 'M ' + p0x + ' ' + cyCentro + ' C ' + cpx + ' ' + cyCentro + ', ' + cpx + ' ' + cyRamo + ', ' + p3x + ' ' + cyRamo,
          fill: 'none',
          stroke: pal.cor,
          'stroke-width': 3,
          'stroke-linecap': 'round'
        }));

        if (b.subInfos.length > 0) {
          var ySub = cyRamo - b.hSubs / 2;
          b.subInfos.forEach(function (si) {
            var cySub = ySub + si.h / 2;
            if (si.el) {
              si.el.style.left = xSub + 'px';
              si.el.style.top = ySub + 'px';
            }

            var s0x = xRamo + b.wRamo;
            var s3x = xSub;
            var scpx = (s0x + s3x) / 2;
            svg.appendChild(criarSvg('path', {
              d: 'M ' + s0x + ' ' + cyRamo + ' C ' + scpx + ' ' + cyRamo + ', ' + scpx + ' ' + cySub + ', ' + s3x + ' ' + cySub,
              fill: 'none',
              stroke: pal.borda,
              'stroke-width': 2.2,
              'stroke-linecap': 'round'
            }));

            ySub += si.h + subGap;
          });
        }

        yCursor += b.hBloco + ramoGap;
      });

      canvas.insertBefore(svg, canvas.firstChild);

      var wm = document.createElement('div');
      wm.className = 'mapa-watermark';
      wm.textContent = 'Prof. Pedro Ivo Brasil';
      canvas.appendChild(wm);
    }

    /* ---------------- LAYOUT 3: BLOCOS CONECTADOS (FLUXO) ---------------- */
    function renderFluxo() {
      var ramos = dados.ramos || [];
      var wrap = document.createElement('div');
      wrap.className = 'mapa-fluxo-grade';

      var colHtml = ramos.map(function (r, idx) {
        var pal = paleta(r.cor);
        var exp = !!estado.expandidos[r.id];
        var selRamo = (estado.selecionado.tipo === 'ramo' && estado.selecionado.id === r.id) ? ' box-shadow:0 0 0 3px ' + pal.glow + ';' : '';
        var subsHtml = '';
        if (exp) {
          subsHtml = (r.subnos || []).map(function (s) {
            var selSub = (estado.selecionado.tipo === 'sub' && estado.selecionado.id === s.id) ? ' selecionado' : '';
            var masc = estaMascarado(s.id);
            var chip = masc
              ? '<span class="mapa-sub-chip mascarado">? clique para revelar</span>'
              : (s.chipHtml ? '<div class="mapa-sub-chip">' + s.chipHtml + '</div>' : '');
            return (
              '<button type="button" class="mapa-fluxo-sub-btn' + selSub + '" data-sel-tipo="sub" data-sel-id="' + esc(s.id) + '" style="' + estiloCor(pal) + '">' +
                '<div class="mapa-sub-titulo">' + s.tituloHtml + '</div>' +
                chip +
              '</button>'
            );
          }).join('');
        }
        return (
          '<div class="mapa-fluxo-coluna" style="' + estiloCor(pal) + selRamo + '">' +
            '<div class="mapa-fluxo-coluna-head" role="button" tabindex="0" data-sel-tipo="ramo" data-sel-id="' + esc(r.id) + '">' +
              '<div>' +
                '<span class="mapa-ramo-num">' + (idx + 1) + '. ' + esc(r.rotuloCurto || 'Conceito') + '</span>' +
                '<div class="mapa-ramo-titulo">' + r.tituloHtml + '</div>' +
              '</div>' +
              '<button type="button" class="mapa-ramo-toggle" data-toggle-ramo="' + esc(r.id) + '" aria-label="' + (exp ? 'Recolher' : 'Expandir') + '">' + (exp ? '−' : '+') + '</button>' +
            '</div>' +
            (r.resumoCurtoHtml
              ? '<div class="mapa-ramo-resumo">' + r.resumoCurtoHtml + '</div>'
              : (r.resumoCurto ? '<div class="mapa-ramo-resumo">' + esc(r.resumoCurto) + '</div>' : '')) +
            subsHtml +
          '</div>'
        );
      }).join('');

      wrap.innerHTML =
        '<div class="mapa-fluxo-topo">' + htmlNoCentral('position:relative;') + '</div>' +
        '<div class="mapa-fluxo-seta">↓ &nbsp; Principais ideias conectadas do capítulo &nbsp; ↓</div>' +
        '<div class="mapa-fluxo-colunas">' + colHtml + '</div>' +
        '<div class="mapa-watermark">Prof. Pedro Ivo Brasil</div>';

      zoomWrap.innerHTML = '';
      zoomWrap.appendChild(wrap);
    }

    /* ---------------- VERSÃO MÓVEL (ACORDEÃO VERTICAL) ---------------- */
    function renderMobile() {
      var ramos = dados.ramos || [];
      var out =
        '<button type="button" class="mapa-mob-central" data-sel-tipo="central" data-sel-id="central" style="border:none;width:100%;cursor:pointer;">' +
          '<span class="mapa-central-tag">' + esc(dados.central.tag || 'Mapa Mental') + '</span>' +
          '<div class="mapa-central-titulo">' + dados.central.tituloHtml + '</div>' +
          (dados.central.expressaoHtml ? '<div class="mapa-central-expr">' + dados.central.expressaoHtml + '</div>' : '') +
        '</button>';

      ramos.forEach(function (r, idx) {
        var pal = paleta(r.cor);
        var exp = !!estado.expandidos[r.id];
        var subs = r.subnos || [];
        out +=
          '<div class="mapa-mob-ramo" style="' + estiloCor(pal) + '">' +
            '<div class="mapa-mob-ramo-btn" role="button" tabindex="0" data-sel-tipo="ramo" data-sel-id="' + esc(r.id) + '">' +
              '<div>' +
                '<span class="mapa-ramo-num">' + (idx + 1) + '. ' + esc(r.rotuloCurto || 'Conceito') + '</span>' +
                '<div class="mapa-ramo-titulo">' + r.tituloHtml + '</div>' +
                (r.resumoCurtoHtml
                  ? '<div class="mapa-ramo-resumo">' + r.resumoCurtoHtml + '</div>'
                  : (r.resumoCurto ? '<div class="mapa-ramo-resumo">' + esc(r.resumoCurto) + '</div>' : '')) +
              '</div>' +
              '<button type="button" class="mapa-ramo-toggle" data-toggle-ramo="' + esc(r.id) + '" aria-label="' + (exp ? 'Recolher' : 'Expandir') + '">' + (exp ? '−' : '+') + '</button>' +
            '</div>' +
            (exp && subs.length
              ? '<div class="mapa-mob-subs">' +
                  subs.map(function (s) {
                    var masc = estaMascarado(s.id);
                    return (
                      '<button type="button" class="mapa-mob-sub-btn" data-sel-tipo="sub" data-sel-id="' + esc(s.id) + '">' +
                        '<div class="mapa-sub-titulo">' + s.tituloHtml + '</div>' +
                        (masc
                          ? '<span class="mapa-sub-chip mascarado">? toque para revelar</span>'
                          : (s.chipHtml ? '<div class="mapa-sub-chip">' + s.chipHtml + '</div>' : '')) +
                      '</button>'
                    );
                  }).join('') +
                '</div>'
              : '') +
          '</div>';
      });

      mobileLista.innerHTML = out;
    }

    /* ---------------- PAINEL CONTEXTUAL DE DETALHE ---------------- */
    function renderDetalhe() {
      var tipo = estado.selecionado.tipo;
      var id = estado.selecionado.id;
      var cor = '#2563eb';
      var kicker = 'Visão Geral do Capítulo';
      var titulo = dados.central.tituloHtml;
      var resumo = dados.central.descricaoHtml || '';
      var formulaHtml = dados.central.expressaoHtml || '';
      var exemploHtml = dados.central.exemploHtml || '';
      var atencaoHtml = dados.central.atencaoHtml || '';
      var svgMini = dados.central.svgMini || '';
      var modLink = null;
      var mascarado = false;

      if (tipo === 'ramo') {
        var r = buscarRamo(id);
        if (r) {
          cor = paleta(r.cor).cor;
          kicker = r.rotuloCurto || 'Ramo';
          titulo = r.tituloHtml;
          resumo = r.descricaoHtml || r.resumoCurto || '';
          formulaHtml = r.formulaHtml || '';
          exemploHtml = r.exemploHtml || '';
          atencaoHtml = r.atencaoHtml || '';
          svgMini = r.svgMini || (dados.central && dados.central.svgMini) || '';
          modLink = r.moduloLink || null;
        }
      } else if (tipo === 'sub') {
        var achado = buscarSub(id);
        if (achado) {
          var rr = achado.ramo;
          var ss = achado.sub;
          cor = paleta(rr.cor).cor;
          kicker = (rr.tituloTexto || rr.rotuloCurto || 'Conceito') + (ss.rotuloModulo ? ' • ' + ss.rotuloModulo : '');
          titulo = ss.tituloHtml;
          resumo = ss.resumoHtml || '';
          formulaHtml = ss.formulaHtml || ss.chipHtml || '';
          exemploHtml = ss.exemploHtml || '';
          atencaoHtml = ss.atencaoHtml || '';
          svgMini = ss.svgMini || rr.svgMini || (dados.central && dados.central.svgMini) || '';
          modLink = ss.moduloLink || rr.moduloLink || null;
          mascarado = estaMascarado(ss.id);
        }
      }

      detalheCard.style.setProperty('--det-cor', cor);

      var boxes = '';
      if (formulaHtml) {
        boxes +=
          '<div class="mapa-det-box formula">' +
            '<span class="mapa-det-rotulo">Fórmula / Regra-Chave</span>' +
            (mascarado
              ? '<button type="button" class="mapa-det-mascara" data-revelar-id="' + esc(id) + '">? Clique para revelar a regra</button>'
              : '<div>' + formulaHtml + '</div>') +
          '</div>';
      }
      if (exemploHtml) {
        boxes +=
          '<div class="mapa-det-box exemplo">' +
            '<span class="mapa-det-rotulo">Micro-exemplo</span>' +
            (mascarado
              ? '<button type="button" class="mapa-det-mascara" data-revelar-id="' + esc(id) + '">? Clique para revelar o exemplo</button>'
              : '<div>' + exemploHtml + '</div>') +
          '</div>';
      }
      if (atencaoHtml) {
        boxes +=
          '<div class="mapa-det-box atencao">' +
            '<span class="mapa-det-rotulo">Atenção / Erro Comum</span>' +
            '<div>' + atencaoHtml + '</div>' +
          '</div>';
      }

      var acoesHtml = '<span style="font-size:0.78rem;color:var(--text-muted);">Clique em outros nós do mapa para explorar cada conceito.</span>';
      if (modLink && modLink.arquivo) {
        acoesHtml =
          '<span style="font-size:0.78rem;color:var(--text-muted);">Quer rever a aula completa e o laboratório?</span>' +
          '<a class="btn btn-outline btn-sm" href="' + esc(base + modLink.arquivo) + '">' + esc(modLink.rotulo || 'Abrir módulo') + ' →</a>';
      }

      detalheCard.innerHTML =
        '<div class="mapa-detalhe-topo">' +
          '<div>' +
            '<div class="mapa-detalhe-kicker">' + esc(kicker) + '</div>' +
            '<h2 class="mapa-detalhe-titulo">' + titulo + '</h2>' +
            (resumo ? '<p class="text-sec" style="font-size:0.92rem;margin-top:0.25rem;max-width:860px;">' + resumo + '</p>' : '') +
          '</div>' +
        '</div>' +
        (svgMini ? '<div class="mapa-det-svg-wrap">' + svgMini + '</div>' : '') +
        (boxes ? '<div class="mapa-detalhe-grid">' + boxes + '</div>' : '') +
        '<div class="mapa-det-acoes">' + acoesHtml + '</div>';
    }

    /* ---------------- FOLHA-RESUMO AUTOMÁTICA PARA IMPRESSÃO ---------------- */
    function renderPrintResumo() {
      var ramos = dados.ramos || [];
      var cards = ramos.map(function (r, idx) {
        var pal = paleta(r.cor);
        var itens = (r.subnos || []).map(function (s) {
          return (
            '<div class="mapa-print-item">' +
              '<strong>' + s.tituloHtml + ':</strong> ' +
              (s.formulaHtml ? '<span>' + s.formulaHtml + '</span> — ' : '') +
              (s.atencaoHtml ? '<em>Atenção:</em> ' + s.atencaoHtml : (s.resumoHtml || '')) +
            '</div>'
          );
        }).join('');
        return (
          '<div class="mapa-print-card" style="' + estiloCor(pal) + '">' +
            '<h3>' + (idx + 1) + '. ' + r.tituloHtml + '</h3>' +
            itens +
          '</div>'
        );
      }).join('');

      var heroPrintSvg = (dados.central && dados.central.svgMini)
        ? '<div class="mapa-print-svg">' + dados.central.svgMini + '</div>'
        : '';
      printResumo.innerHTML =
        '<h2>Folha-Resumo — ' + esc(dados.tituloPagina || 'Mapa Mental') + ' (' + esc(dados.referenciaOficial || '') + ')</h2>' +
        heroPrintSvg +
        '<div class="mapa-print-grid">' + cards + '</div>';
    }

    /* ---------------- RENDER GERAL E CONTROLES ---------------- */
    function atualizarToolbar() {
      root.querySelectorAll('.mapa-seg-btn[data-layout]').forEach(function (btn) {
        btn.classList.toggle('ativo', btn.getAttribute('data-layout') === estado.layout);
      });
      // Destaca Expandir tudo / Recolher tudo conforme o estado real dos ramos
      var ramosArr = dados.ramos || [];
      var comSubs = ramosArr.filter(function (r) { return (r.subnos || []).length > 0; });
      var todosExp = comSubs.length > 0 && comSubs.every(function (r) { return !!estado.expandidos[r.id]; });
      var todosRec = comSubs.length > 0 && comSubs.every(function (r) { return !estado.expandidos[r.id]; });
      var btnExp = document.getElementById('mapa-btn-expandir');
      var btnRec = document.getElementById('mapa-btn-recolher');
      if (btnExp) {
        btnExp.classList.toggle('ativo-serie', todosExp);
        btnExp.setAttribute('aria-pressed', todosExp ? 'true' : 'false');
      }
      if (btnRec) {
        btnRec.classList.toggle('ativo-serie', todosRec);
        btnRec.setAttribute('aria-pressed', todosRec ? 'true' : 'false');
      }
      var btnTeste = document.getElementById('mapa-btn-autoteste');
      if (btnTeste) {
        btnTeste.classList.toggle('ativo', estado.autoTeste);
        btnTeste.setAttribute('aria-pressed', estado.autoTeste ? 'true' : 'false');
        btnTeste.textContent = estado.autoTeste ? 'Sair do Auto-teste' : 'Auto-teste';
      }
      if (bannerTeste) bannerTeste.classList.toggle('visivel', estado.autoTeste);
      if (progTeste) progTeste.textContent = contarRevelados() + '/' + totalNosTeste + ' revelados';

      var grupoZoom = document.getElementById('mapa-grupo-zoom');
      if (grupoZoom) {
        grupoZoom.style.visibility = estado.layout === 'fluxo' ? 'hidden' : 'visible';
      }
      var zoomVal = document.getElementById('mapa-zoom-val');
      if (zoomVal) zoomVal.textContent = Math.round(estado.zoom * 100) + '%';

      var ehFluxo = (estado.layout === 'fluxo');
      zoomWrap.classList.toggle('fluxo-ativo', ehFluxo);
      if (ehFluxo) {
        zoomWrap.style.width = '100%';
        zoomWrap.style.height = 'auto';
        zoomWrap.style.transform = 'none';
      } else {
        var canvasEl = zoomWrap.querySelector('.mapa-canvas');
        var scrollEl = document.getElementById('mapa-palco-scroll');
        var wNat = canvasEl ? (parseFloat(canvasEl.style.width) || 960) : 960;
        var hNat = canvasEl ? (parseFloat(canvasEl.style.height) || 500) : 500;
        var wDisp = scrollEl ? Math.max(320, scrollEl.clientWidth - 28) : wNat;
        var fit = Math.min(1, wDisp / wNat);
        var escala = Math.round(fit * estado.zoom * 100) / 100;
        zoomWrap.style.width = wNat + 'px';
        zoomWrap.style.transformOrigin = 'top left';
        zoomWrap.style.transform = escala === 1 ? 'none' : ('scale(' + escala + ')');
        if (escala < 1) {
          zoomWrap.style.height = Math.ceil(hNat * escala) + 'px';
          zoomWrap.style.marginLeft = Math.max(0, Math.floor((wDisp - wNat * escala) / 2)) + 'px';
        } else {
          zoomWrap.style.height = hNat + 'px';
          zoomWrap.style.marginLeft = (wNat * escala < wDisp) ? (Math.floor((wDisp - wNat * escala) / 2) + 'px') : '0';
        }
      }
    }

    function renderTudo() {
      if (estado.layout === 'arvore') renderArvore();
      else if (estado.layout === 'fluxo') renderFluxo();
      else renderRadial();

      renderMobile();
      renderDetalhe();
      atualizarToolbar();
    }

    function selecionarNo(tipo, id) {
      estado.selecionado = { tipo: tipo, id: id };
      if (tipo === 'sub' && estado.autoTeste) {
        estado.revelados[id] = true;
      }
      renderTudo();
    }

    function alternarRamo(ramoId) {
      estado.expandidos[ramoId] = !estado.expandidos[ramoId];
      renderTudo();
    }

    /* ---------------- DELEGAÇÃO DE EVENTOS ---------------- */
    root.addEventListener('click', function (ev) {
      var btnToggle = ev.target.closest('[data-toggle-ramo]');
      if (btnToggle) {
        ev.stopPropagation();
        alternarRamo(btnToggle.getAttribute('data-toggle-ramo'));
        return;
      }

      var btnRev = ev.target.closest('[data-revelar-id]');
      if (btnRev) {
        var rid = btnRev.getAttribute('data-revelar-id');
        estado.revelados[rid] = true;
        renderTudo();
        return;
      }

      var no = ev.target.closest('[data-sel-tipo]');
      if (no) {
        selecionarNo(no.getAttribute('data-sel-tipo'), no.getAttribute('data-sel-id'));
        return;
      }

      var btnLayout = ev.target.closest('.mapa-seg-btn[data-layout]');
      if (btnLayout) {
        estado.layout = btnLayout.getAttribute('data-layout');
        renderTudo();
        return;
      }
    });

    root.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var no = ev.target.closest('[role="button"][data-sel-tipo]');
      if (no && ev.target === no) {
        ev.preventDefault();
        selecionarNo(no.getAttribute('data-sel-tipo'), no.getAttribute('data-sel-id'));
      }
    });

    document.getElementById('mapa-btn-expandir').addEventListener('click', function () {
      (dados.ramos || []).forEach(function (r) { estado.expandidos[r.id] = true; });
      renderTudo();
    });

    document.getElementById('mapa-btn-recolher').addEventListener('click', function () {
      (dados.ramos || []).forEach(function (r) { estado.expandidos[r.id] = false; });
      estado.selecionado = { tipo: 'central', id: 'central' };
      renderTudo();
    });

    document.getElementById('mapa-btn-autoteste').addEventListener('click', function () {
      estado.autoTeste = !estado.autoTeste;
      if (estado.autoTeste) {
        estado.revelados = {};
        (dados.ramos || []).forEach(function (r) { estado.expandidos[r.id] = true; });
      }
      renderTudo();
    });

    document.getElementById('mapa-btn-reset-teste').addEventListener('click', function () {
      estado.revelados = {};
      renderTudo();
    });

    document.getElementById('mapa-btn-imprimir').addEventListener('click', function () {
      var prevExp = JSON.parse(JSON.stringify(estado.expandidos));
      var prevTeste = estado.autoTeste;
      estado.autoTeste = false;
      (dados.ramos || []).forEach(function (r) { estado.expandidos[r.id] = true; });
      renderTudo();
      window.setTimeout(function () {
        window.print();
        estado.expandidos = prevExp;
        estado.autoTeste = prevTeste;
        renderTudo();
      }, 120);
    });

    document.getElementById('mapa-zoom-menos').addEventListener('click', function () {
      estado.zoom = Math.max(0.7, Math.round((estado.zoom - 0.1) * 10) / 10);
      atualizarToolbar();
    });

    document.getElementById('mapa-zoom-mais').addEventListener('click', function () {
      estado.zoom = Math.min(1.3, Math.round((estado.zoom + 0.1) * 10) / 10);
      atualizarToolbar();
    });

    document.getElementById('mapa-zoom-val').addEventListener('click', function () {
      estado.zoom = 1;
      atualizarToolbar();
    });

    // Reajusta centralização se o usuário ativar/desativar o Modo Projetor ou redimensionar a janela
    var btnProj = document.getElementById('btn-projetor');
    if (btnProj) {
      btnProj.addEventListener('click', function () {
        window.setTimeout(renderTudo, 80);
      });
    }
    var timerResize = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(timerResize);
      timerResize = window.setTimeout(atualizarToolbar, 120);
    });

    renderPrintResumo();
    renderTudo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarMapa);
  } else {
    iniciarMapa();
  }
})();
