/* =========================================================================
   CMAT — Área Olímpica • Simulações 16–20 (Jogos, Probabilidade & Álgebra)
   Nim • Monty Hall • Gauss • (a+b)² • Curva de Reuleaux
   ========================================================================= */
(function (global) {
  'use strict';

  var ICO_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>';
  var ICO_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';

  function cs() {
    var s = document.body.getAttribute('data-serie') || '9ano';
    if (s === '8ano') return { main: '#059669', soft: '#ecfdf5', borda: '#a7f3d0', dark: '#065f46' };
    if (s === '7ano') return { main: '#7c3aed', soft: '#f5f3ff', borda: '#ddd6fe', dark: '#5b21b6' };
    return { main: '#1d4ed8', soft: '#eff6ff', borda: '#bfdbfe', dark: '#1e3a8a' };
  }
  function marca(ctx, w, h) {
    ctx.save(); ctx.font = '600 10px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', w - 12, h - 8); ctx.restore();
  }
  function prep(canvas, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return ctx;
  }
  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
  }
  function head(cat, tit, gid, desc) {
    return '<div class="olim-sim-head"><span class="olim-pill serie">' + cat + '</span>' +
      '<div class="olim-sim-tit-row"><h3 class="olim-card-titulo">' + tit + '</h3>' +
      '<button type="button" class="olim-btn retorno" data-guia="' + gid + '">' + ICO_BOOK + '<span>Guia detalhado</span></button></div>' +
      '<p class="olim-card-enunciado" style="margin-top:0.2rem;">' + desc + '</p></div>';
  }

  var GUIAS_D = {
    nim: { kicker: 'Estratégia & Jogos • Guia Detalhado', titulo: 'Jogo de Nim (Invariante mod 4)', fig: 'sol-nim',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> sempre que você devolver um <strong>múltiplo de 4</strong> (12, 8, 4, 0) para o adversário, não importa se ele tira 1, 2 ou 3 — você sempre completa 4 na sua vez!</div>' },
    monty: { kicker: 'Probabilidade • Guia Detalhado', titulo: 'Paradoxo de Monty Hall', fig: 'sol-monty',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> na 1ª escolha você acerta em <strong>1/3</strong> das vezes e erra em <strong>2/3</strong>. Como o apresentador sempre abre uma porta vazia, trocar vence todas as vezes que você começou errando (<strong>2/3 ≈ 66,7%</strong>)!</div>' },
    gauss: { kicker: 'Aritmética • Guia Detalhado', titulo: 'Escada de Gauss', fig: 'sol-gauss',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> juntando uma escada de altura <em>n</em> com ela mesma invertida nasce um retângulo perfeito de área <code>n × (n + 1)</code> — logo, cada escada tem área <code>n(n + 1) / 2</code>!</div>' },
    prodnot: { kicker: 'Álgebra Visual • Guia Detalhado', titulo: 'Produto Notável (a + b)²', fig: 'sol-x2',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> um quadrado de lado <code>a + b</code> se parte em 4 regiões: <code>a²</code>, dois retângulos <code>ab</code> e <code>b²</code>. Logo: <strong><code>(a + b)² = a² + 2ab + b²</code></strong>!</div>' },
    reuleaux: { kicker: 'Geometria • Guia Detalhado', titulo: 'Triângulo de Reuleaux', fig: 'tec-casos',
      html: '<div class="olim-sol-ideia"><strong>Ideia central:</strong> construído com três arcos de circunferência centrados nos vértices de um triângulo equilátero, o triângulo de Reuleaux possui a <strong>mesma largura em qualquer direção</strong> — exatamente como um círculo!</div>' }
  };

  /* ---- 16. Jogo de Nim ---- */
  function simNim(host) {
    var c = cs(), card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-nim'; card.setAttribute('data-sim-tema', 'Lógica');
    card.innerHTML = head('Jogos & Invariantes', '16. Jogo de Nim (Tire 1, 2 ou 3 moedas)', 'nim', 'Vence quem pegar a última moeda! Deixe sempre múltiplos de 4 para derrotar o adversário.') +
      '<div class="olim-sim-controles">' +
        '<button type="button" class="olim-btn primario nm-t" data-t="1">Tirar 1</button>' +
        '<button type="button" class="olim-btn primario nm-t" data-t="2">Tirar 2</button>' +
        '<button type="button" class="olim-btn primario nm-t" data-t="3">Tirar 3</button>' +
        '<button type="button" class="olim-btn discreto nm-rst">Novo jogo (14)</button>' +
      '</div><div class="olim-sim-canvas-wrap"><canvas class="nm-cv"></canvas></div><div class="olim-sim-status nm-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.nm-cv'), st = card.querySelector('.nm-st'), W = 760, H = 190, moedas = 14, msg = 'Sua vez! Dica: deixe um múltiplo de 4.';
    function draw() {
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < moedas; i++) {
        var col = i % 4, row = Math.floor(i / 4);
        var x = 150 + row * 125 + (col % 2) * 32, y = 66 + Math.floor(col / 2) * 32;
        ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Restam ' + moedas + ' moeda(s)  •  ' + moedas + ' mod 4 = ' + (moedas % 4), W / 2, 152);
      st.className = moedas === 0 ? 'olim-sim-status alerta' : 'olim-sim-status';
      st.innerHTML = msg;
      marca(ctx, W, H);
    }
    card.querySelectorAll('.nm-t').forEach(function (b) {
      b.addEventListener('click', function () {
        if (moedas === 0) return;
        var t = Math.min(parseInt(b.getAttribute('data-t'), 10), moedas); moedas -= t;
        if (moedas === 0) { msg = '<strong>Você venceu!</strong> Você pegou a última moeda!'; draw(); return; }
        var cpu = moedas % 4 || (1 + Math.floor(Math.random() * Math.min(3, moedas)));
        cpu = Math.min(cpu, moedas); moedas -= cpu;
        if (moedas === 0) msg = 'Você tirou ' + t + '. O oponente tirou ' + cpu + ' e <strong>venceu</strong>! Tente deixar múltiplos de 4.';
        else msg = 'Você tirou <strong>' + t + '</strong>; o oponente tirou <strong>' + cpu + '</strong>. Restam <strong>' + moedas + '</strong>.';
        draw();
      });
    });
    card.querySelector('.nm-rst').addEventListener('click', function () { moedas = 14; msg = 'Novo jogo com 14 moedas! Sua vez.'; draw(); });
    draw();
  }

  /* ---- 17. Monty Hall ---- */
  function simMonty(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-monty'; card.setAttribute('data-sim-tema', 'Probabilidade');
    card.innerHTML = head('Probabilidade • Paradoxo', '17. Monty Hall (Trocar vs. Manter)', 'monty', 'Rode 200 simulações reais e comprove por que trocar de porta ganha cerca de 2/3 das vezes!') +
      '<div class="olim-sim-controles">' +
        '<button type="button" class="olim-btn play mh-play">' + ICO_PLAY + '<span>Play: Simular 200 rodadas</span></button>' +
        '<button type="button" class="olim-btn discreto mh-rst">Zerar</button>' +
      '</div><div class="olim-sim-canvas-wrap"><canvas class="mh-cv"></canvas></div><div class="olim-sim-status mh-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.mh-cv'), st = card.querySelector('.mh-st'), W = 760, H = 220;
    var tot = 0, wTrocar = 0, wManter = 0;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var pT = tot ? (wTrocar / tot) : 0, pM = tot ? (wManter / tot) : 0;
      [[60, 'Trocar de porta (teoria: 66,7%)', wTrocar, pT, c.main], [130, 'Manter a porta (teoria: 33,3%)', wManter, pM, '#64748b']].forEach(function (it) {
        ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 13px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText(it[1], 40, it[0] - 8);
        ctx.fillStyle = '#e2e8f0'; rrect(ctx, 40, it[0], 540, 28, 9); ctx.fill();
        ctx.fillStyle = it[4]; rrect(ctx, 40, it[0], Math.max(it[3] ? 10 : 0, it[3] * 540), 28, 9); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.fillText((it[3] * 100).toFixed(1) + '% (' + it[2] + ')', 596, it[0] + 19);
      });
      st.innerHTML = tot
        ? 'Após <strong>' + tot + ' rodadas</strong>: <strong>Trocar</strong> venceu <strong>' + (pT * 100).toFixed(1) + '%</strong> • <strong>Manter</strong> venceu <strong>' + (pM * 100).toFixed(1) + '%</strong>.'
        : 'Clique em <strong>Play: Simular 200 rodadas</strong> para ver a lei dos grandes números confirmar os 2/3!';
      marca(ctx, W, H);
    }
    card.querySelector('.mh-play').addEventListener('click', function () {
      parar(); var alvo = tot + 200;
      timer = setInterval(function () {
        for (var i = 0; i < 8 && tot < alvo; i++) {
          var premio = Math.floor(Math.random() * 3), esc = Math.floor(Math.random() * 3);
          tot++; if (esc === premio) wManter++; else wTrocar++;
        }
        draw(); if (tot >= alvo) parar();
      }, 40);
    });
    card.querySelector('.mh-rst').addEventListener('click', function () { parar(); tot = 0; wTrocar = 0; wManter = 0; draw(); });
    draw();
  }

  /* ---- 18. Escada de Gauss ---- */
  function simGauss(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-gauss'; card.setAttribute('data-sim-tema', 'Aritmética');
    card.innerHTML = head('Aritmética • Somas', '18. Escada de Gauss (n(n + 1) ÷ 2)', 'gauss', 'Duplique a escada invertida para formar um retângulo perfeito n × (n + 1)!') +
      '<div class="olim-sim-controles"><label>n: <input type="range" min="3" max="10" value="6" class="gs-n"/> <strong class="gs-nv">6</strong></label>' +
      '<button type="button" class="olim-btn play gs-play">' + ICO_PLAY + '<span>Play: Espelhar escada</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="gs-cv"></canvas></div><div class="olim-sim-status gs-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.gs-cv'), sl = card.querySelector('.gs-n'), lb = card.querySelector('.gs-nv'), st = card.querySelector('.gs-st');
    var W = 760, H = 240, show2 = false;
    function parar() { if (timer) { clearTimeout(timer); timer = null; } }
    function draw() {
      var n = parseInt(sl.value, 10); lb.textContent = n;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var sz = Math.min(24, Math.floor(200 / (n + 1))), ox = 90, oy = (H - n * sz) / 2;
      for (var r = 0; r < n; r++) {
        for (var col = 0; col <= r; col++) {
          ctx.fillStyle = c.main; ctx.fillRect(ox + col * sz, oy + r * sz, sz - 2, sz - 2);
        }
        if (show2) {
          for (var col2 = r + 1; col2 <= n; col2++) {
            ctx.fillStyle = '#f59e0b'; ctx.fillRect(ox + col2 * sz, oy + r * sz, sz - 2, sz - 2);
          }
        }
      }
      ctx.textAlign = 'left'; ctx.fillStyle = '#0f172a'; ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Retângulo: ' + n + ' × ' + (n + 1) + ' = ' + (n * (n + 1)), 390, 96);
      ctx.fillStyle = c.main; ctx.font = '900 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('1 + 2 + … + ' + n + ' = ' + (n * (n + 1) / 2), 390, 138);
      st.innerHTML = 'Duas escadas iguais formam <strong>' + n + ' × ' + (n + 1) + ' = ' + (n * (n + 1)) + '</strong> ⇒ uma escada tem exatamente <strong>' + (n * (n + 1) / 2) + '</strong> blocos!';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', draw);
    card.querySelector('.gs-play').addEventListener('click', function () {
      parar(); show2 = false; draw();
      timer = setTimeout(function () { show2 = true; draw(); }, 500);
    });
    draw();
  }

  /* ---- 19. Produto Notável (a + b)² ---- */
  function simProdNot(host) {
    var c = cs(), card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-prodnot'; card.setAttribute('data-sim-tema', 'Álgebra');
    card.innerHTML = head('Álgebra Visual', '19. Produto Notável (a + b)²', 'prodnot', 'Altere a e b para ver as 4 áreas (a², ab, ab, b²) mudarem proporcionalmente em tempo real!') +
      '<div class="olim-sim-controles"><label>a: <input type="range" min="2" max="8" value="5" class="pn-a"/> <strong class="pn-av">5</strong></label>' +
      '<label>b: <input type="range" min="1" max="5" value="2" class="pn-b"/> <strong class="pn-bv">2</strong></label></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="pn-cv"></canvas></div><div class="olim-sim-status pn-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.pn-cv'), sa = card.querySelector('.pn-a'), sb = card.querySelector('.pn-b');
    var la = card.querySelector('.pn-av'), lb = card.querySelector('.pn-bv'), st = card.querySelector('.pn-st'), W = 760, H = 240;
    function draw() {
      var a = parseInt(sa.value, 10), b = parseInt(sb.value, 10); la.textContent = a; lb.textContent = b;
      var esc = Math.min(180 / (a + b), 24), wa = a * esc, wb = b * esc, ox = 110, oy = 30;
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#dbeafe'; ctx.fillRect(ox, oy, wa, wa);
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(ox + wa, oy, wb, wa); ctx.fillRect(ox, oy + wa, wa, wb);
      ctx.fillStyle = '#dcfce7'; ctx.fillRect(ox + wa, oy + wa, wb, wb);
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.6;
      ctx.strokeRect(ox, oy, wa, wa); ctx.strokeRect(ox + wa, oy, wb, wa); ctx.strokeRect(ox, oy + wa, wa, wb); ctx.strokeRect(ox + wa, oy + wa, wb, wb);
      ctx.fillStyle = '#0f172a'; ctx.font = '800 12px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('a²=' + (a * a), ox + wa / 2, oy + wa / 2);
      ctx.fillText(String(a * b), ox + wa + wb / 2, oy + wa / 2);
      ctx.fillText(String(a * b), ox + wa / 2, oy + wa + wb / 2);
      ctx.fillText(String(b * b), ox + wa + wb / 2, oy + wa + wb / 2);
      ctx.textAlign = 'left'; ctx.fillStyle = c.main; ctx.font = '900 18px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('(' + a + ' + ' + b + ')² = ' + (a + b) * (a + b), 370, 96);
      ctx.fillStyle = '#334155'; ctx.font = '700 14px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('= ' + (a * a) + ' + 2·(' + (a * b) + ') + ' + (b * b), 370, 130);
      st.innerHTML = 'O termo do meio <strong>2ab = ' + (2 * a * b) + '</strong> aparece nos dois retângulos amarelos!';
      marca(ctx, W, H);
    }
    sa.addEventListener('input', draw); sb.addEventListener('input', draw); draw();
  }

  /* ---- 20. Triângulo de Reuleaux (Largura Constante) ---- */
  function simReuleaux(host) {
    var c = cs(), timer = null, card = document.createElement('article');
    card.className = 'olim-sim-card'; card.id = 'sim-reuleaux'; card.setAttribute('data-sim-tema', 'Geometria');
    card.innerHTML = head('Geometria • Curiosidade', '20. Triângulo de Reuleaux (Largura Constante)', 'reuleaux', 'Gire o triângulo de Reuleaux entre duas retas paralelas e comprove que a altura nunca varia — igual a uma roda!') +
      '<div class="olim-sim-controles"><label>Rotação: <input type="range" min="0" max="360" value="0" class="rx-a"/> <strong class="rx-av">0°</strong></label>' +
      '<button type="button" class="olim-btn play rx-play">' + ICO_PLAY + '<span>Play: Girar</span></button></div>' +
      '<div class="olim-sim-canvas-wrap"><canvas class="rx-cv"></canvas></div><div class="olim-sim-status rx-st"></div>';
    host.appendChild(card);
    var cv = card.querySelector('.rx-cv'), sl = card.querySelector('.rx-a'), lb = card.querySelector('.rx-av'), st = card.querySelector('.rx-st');
    var W = 760, H = 240;
    function parar() { if (timer) { clearInterval(timer); timer = null; } }
    function draw() {
      var deg = parseInt(sl.value, 10), rad = deg * Math.PI / 180; lb.textContent = deg + '°';
      var ctx = prep(cv, W, H); ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, W, H);
      var R = 110, pts = [], cx = 380, cy = 120;
      for (var i = 0; i < 3; i++) {
        var ang = rad - Math.PI / 2 + i * 2 * Math.PI / 3;
        pts.push([cx + (R / Math.sqrt(3)) * Math.cos(ang), cy + (R / Math.sqrt(3)) * Math.sin(ang)]);
      }
      // Amostra de pontos na borda para apoiar as duas retas paralelas exatas
      var minY = 999, maxY = -999, borda = [];
      for (var k = 0; k < 3; k++) {
        var p0 = pts[k], p1 = pts[(k + 1) % 3], p2 = pts[(k + 2) % 3];
        var a1 = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
        var a2 = Math.atan2(p2[1] - p0[1], p2[0] - p0[0]);
        var diff = a2 - a1; while (diff > Math.PI) diff -= 2 * Math.PI; while (diff < -Math.PI) diff += 2 * Math.PI;
        for (var s = 0; s <= 24; s++) {
          var aa = a1 + diff * (s / 24), px = p0[0] + R * Math.cos(aa), py = p0[1] + R * Math.sin(aa);
          borda.push([px, py]); if (py < minY) minY = py; if (py > maxY) maxY = py;
        }
      }
      ctx.fillStyle = c.soft; ctx.beginPath(); borda.forEach(function (b, i) { if (i === 0) ctx.moveTo(b[0], b[1]); else ctx.lineTo(b[0], b[1]); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = c.main; ctx.lineWidth = 3; ctx.stroke();
      // Retas paralelas de suporte
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(140, minY); ctx.lineTo(620, minY); ctx.moveTo(140, maxY); ctx.lineTo(620, maxY); ctx.stroke();
      st.innerHTML = 'Ângulo: <strong>' + deg + '°</strong> • Largura medida entre as retas paralelas: <strong>' + Math.round(maxY - minY) + ' px (constante = ' + R + ' px!)</strong>.';
      marca(ctx, W, H);
    }
    sl.addEventListener('input', function () { parar(); draw(); });
    card.querySelector('.rx-play').addEventListener('click', function () {
      if (timer) { parar(); return; }
      timer = setInterval(function () { sl.value = (parseInt(sl.value, 10) + 4) % 360; draw(); }, 40);
    });
    draw();
  }

  global.CMAT_OLIMPICA_SIMS_D = {
    guias: GUIAS_D,
    iniciar: function (host) { simNim(host); simMonty(host); simGauss(host); simProdNot(host); simReuleaux(host); }
  };
})(window);
