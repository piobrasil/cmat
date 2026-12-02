/* =========================================================================
   CMAT — Laboratório Interativo: Soma, Produto e Roleta das Raízes (Mód. 81)
   3 Estações: 1) Arraste as Raízes na Parábola  2) Roleta das Raízes  3) Desafio
   Livro 5 • Grupo 5 • ODA - Roleta das raízes • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  function byId(id) { return document.getElementById(id); }

  function elSvg(tag, attrs, texto) {
    var el = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    if (typeof texto === 'string') el.textContent = texto;
    return el;
  }

  function limpar(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }

  function fmt(n, c) {
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') return window.CMAT.fmtBr(n, c);
    return Number(n).toFixed(c || 2).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function fmtS(n, c) {
    var v = Math.abs(n) < 1e-9 ? 0 : n;
    return (v < 0 ? '−' : '') + fmt(Math.abs(v), c);
  }

  function textoSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11.5, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function polyHtml(a, b, c) {
    var s = [];
    if (a === 1) s.push('<span class="m-var">x</span><sup>2</sup>');
    else if (a === -1) s.push('−<span class="m-var">x</span><sup>2</sup>');
    else s.push((a < 0 ? '−' : '') + Math.abs(a) + '<span class="m-var">x</span><sup>2</sup>');

    if (Math.abs(b) > 1e-9) {
      var ab = Math.abs(b);
      s.push((b < 0 ? ' − ' : ' + ') + (Math.abs(ab - 1) < 1e-9 ? '' : fmt(ab, 2)) + '<span class="m-var">x</span>');
    }
    if (Math.abs(c) > 1e-9) {
      s.push((c < 0 ? ' − ' : ' + ') + fmt(Math.abs(c), 2));
    }
    return s.join('') + ' = 0';
  }

  function iniciar() {
    var svg = byId('svg-soma-produto');
    if (!svg) return;

    var gCena = byId('sp-cena');
    var btnsEst = document.querySelectorAll('.btn-sp-estacao');
    var pM1 = byId('sp-painel-m1');
    var pM2 = byId('sp-painel-m2');
    var pM3 = byId('sp-painel-m3');
    var legBox = byId('sp-legenda');

    /* ===================================================================
       ESTAÇÃO 1: ARRASTE DIRETO DAS RAÍZES NO PLANO CARTESIANO
       =================================================================== */
    var m1 = { a: 1, x1: -2, x2: 3, arrastando: null };
    var btnsA = document.querySelectorAll('.btn-sp-a');
    var rngX1 = byId('rng-sp-x1');
    var rngX2 = byId('rng-sp-x2');
    var valX1 = byId('val-sp-x1');
    var valX2 = byId('val-sp-x2');
    var outEq = byId('sp-m1-eq');
    var outSP = byId('sp-m1-sp');
    var outFator = byId('sp-m1-fator');

    var cfg = { x0: 42, y0: 28, w: 356, h: 300, xMin: -6, xMax: 6, yMin: -12, yMax: 12 };
    function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
    function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }

    function clientToSvgX(ev) {
      var rect = svg.getBoundingClientRect();
      var sx = ((ev.clientX - rect.left) / rect.width) * 420;
      var xVal = cfg.xMin + ((sx - cfg.x0) / cfg.w) * (cfg.xMax - cfg.xMin);
      xVal = Math.max(-5, Math.min(5, Math.round(xVal * 2) / 2));
      return xVal;
    }

    function desenharGrade() {
      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = -6; gx <= 6; gx++) {
        gCena.appendChild(elSvg('line', {
          x1: px(gx), y1: cfg.y0, x2: px(gx), y2: cfg.y0 + cfg.h,
          stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.5 : 0.9
        }));
      }
      for (var gy = -12; gy <= 12; gy += 2) {
        gCena.appendChild(elSvg('line', {
          x1: cfg.x0, y1: py(gy), x2: cfg.x0 + cfg.w, y2: py(gy),
          stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.5 : 0.9
        }));
      }
      var ay = py(0), ax = px(0);
      gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: ay, x2: cfg.x0 + cfg.w, y2: ay, stroke: '#334155', 'stroke-width': 1.7 }));
      gCena.appendChild(elSvg('line', { x1: ax, y1: cfg.y0 + cfg.h, x2: ax, y2: cfg.y0, stroke: '#334155', 'stroke-width': 1.7 }));
      textoSvg(gCena, cfg.x0 + cfg.w - 8, ay - 8, 'x', '#334155', 12, 800, 'end');
      textoSvg(gCena, ax + 10, cfg.y0 + 12, 'y', '#334155', 12, 800, 'start');

      for (var tx = -5; tx <= 5; tx++) {
        if (tx === 0) continue;
        gCena.appendChild(elSvg('line', { x1: px(tx), y1: ay - 3, x2: px(tx), y2: ay + 3, stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, px(tx), ay + 14, String(tx).replace('-', '−'), '#475569', 9.5, 600);
      }
      for (var ty = -10; ty <= 10; ty += 4) {
        if (ty === 0) continue;
        gCena.appendChild(elSvg('line', { x1: ax - 3, y1: py(ty), x2: ax + 3, y2: py(ty), stroke: '#475569', 'stroke-width': 1.2 }));
        textoSvg(gCena, ax - 6, py(ty) + 3.5, String(ty).replace('-', '−'), '#475569', 9.5, 600, 'end');
      }
    }

    function renderM1() {
      var a = m1.a, x1 = m1.x1, x2 = m1.x2;
      var S = x1 + x2;
      var P = x1 * x2;
      var b = -a * S;
      var c = a * P;

      if (valX1) valX1.textContent = fmtS(x1, 1);
      if (valX2) valX2.textContent = fmtS(x2, 1);
      if (rngX1) rngX1.value = String(x1);
      if (rngX2) rngX2.value = String(x2);
      btnsA.forEach(function (btn) { btn.classList.toggle('ativo', parseInt(btn.getAttribute('data-a'), 10) === a); });

      if (outEq) outEq.innerHTML = polyHtml(a, b, c);
      if (outSP) {
        outSP.innerHTML =
          '<strong>Soma (S):</strong> ' + fmtS(x1, 1) + ' + (' + fmtS(x2, 1) + ') = <strong style="color:var(--blue);">' + fmtS(S, 2) +
          '</strong> = −<span class="m-var">b</span>/<span class="m-var">a</span>' +
          '<br/><strong>Produto (P):</strong> (' + fmtS(x1, 1) + ') · (' + fmtS(x2, 1) + ') = <strong style="color:var(--purple);">' + fmtS(P, 2) +
          '</strong> = <span class="m-var">c</span>/<span class="m-var">a</span>';
      }
      if (outFator) {
        var f1 = '(<span class="m-var">x</span> ' + (x1 >= 0 ? '− ' + fmt(x1, 1) : '+ ' + fmt(Math.abs(x1), 1)) + ')';
        var f2 = '(<span class="m-var">x</span> ' + (x2 >= 0 ? '− ' + fmt(x2, 1) : '+ ' + fmt(Math.abs(x2), 1)) + ')';
        var pref = a === 1 ? '' : (a === -1 ? '−' : String(a));
        outFator.innerHTML =
          '<strong>Forma Fatorada:</strong> ' + pref + f1 + f2 + ' = 0' +
          '<br/><strong>Mônica:</strong> <span class="m-var">x</span><sup>2</sup> ' +
          (Math.abs(S) < 1e-9 ? '' : (S > 0 ? '− ' + (Math.abs(S - 1) < 1e-9 ? '' : fmt(S, 1)) : '+ ' + (Math.abs(S + 1) < 1e-9 ? '' : fmt(Math.abs(S), 1))) + '<span class="m-var">x</span> ') +
          (Math.abs(P) < 1e-9 ? '' : (P > 0 ? '+ ' + fmt(P, 2) : '− ' + fmt(Math.abs(P), 2))) + ' = 0';
      }

      limpar(gCena);
      desenharGrade();

      var defs = elSvg('defs');
      var clip = elSvg('clipPath', { id: 'sp-clip' });
      clip.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h }));
      defs.appendChild(clip);
      gCena.appendChild(defs);

      var gClip = elSvg('g', { 'clip-path': 'url(#sp-clip)' });
      var pts = [];
      for (var i = 0; i <= 180; i++) {
        var xv = cfg.xMin + (i / 180) * (cfg.xMax - cfg.xMin);
        var yv = a * (xv - x1) * (xv - x2);
        pts.push(px(xv).toFixed(1) + ',' + py(yv).toFixed(1));
      }
      gClip.appendChild(elSvg('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));
      gCena.appendChild(gClip);

      // Pontos arrastáveis x1 e x2 no eixo x
      var p1 = elSvg('circle', {
        cx: px(x1), cy: py(0), r: 8.5, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor:ew-resize;', 'data-root': 'x1'
      });
      var p2 = elSvg('circle', {
        cx: px(x2), cy: py(0), r: 8.5, fill: '#7c3aed', stroke: '#ffffff', 'stroke-width': 2.2,
        style: 'cursor:ew-resize;', 'data-root': 'x2'
      });
      gCena.appendChild(p1);
      gCena.appendChild(p2);

      var offY1 = Math.abs(x1 - x2) < 0.8 ? -26 : -14;
      textoSvg(gCena, px(x1), py(0) + offY1, 'x₁=' + fmtS(x1, 1), '#15803d', 10.5, 800);
      textoSvg(gCena, px(x2), py(0) - 14, 'x₂=' + fmtS(x2, 1), '#6d28d9', 10.5, 800);

      gCena.appendChild(elSvg('rect', { x: 48, y: 34, width: 222, height: 22, rx: 6, fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': 0.9 }));
      textoSvg(gCena, 159, 49, 'Arraste x₁ ou x₂ diretamente no eixo x!', '#1d4ed8', 10.2, 700);
    }

    svg.addEventListener('pointerdown', function (ev) {
      var target = ev.target;
      var root = target && target.getAttribute ? target.getAttribute('data-root') : null;
      if (root === 'x1' || root === 'x2') {
        m1.arrastando = root;
        if (svg.setPointerCapture) try { svg.setPointerCapture(ev.pointerId); } catch (e) {}
      }
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!m1.arrastando) return;
      var nv = clientToSvgX(ev);
      m1[m1.arrastando] = nv;
      renderM1();
    });
    svg.addEventListener('pointerup', function () { m1.arrastando = null; });
    svg.addEventListener('pointercancel', function () { m1.arrastando = null; });

    /* ===================================================================
       ESTAÇÃO 2: ROLETA DAS RAÍZES (ODA • CÁLCULO MENTAL)
       =================================================================== */
    var m2 = { r1: 2, r2: 5, ang: 0, animId: null, pontos: 0, tentativas: 0, resolvido: false };
    var btnGirar = byId('btn-sp-girar');
    var btnConferir = byId('btn-sp-conferir');
    var inpR1 = byId('inp-sp-r1');
    var inpR2 = byId('inp-sp-r2');
    var outM2Eq = byId('sp-m2-eq');
    var outM2Bussola = byId('sp-m2-bussola');
    var outM2Feed = byId('sp-m2-feed');

    function animarRoleta(angIni, angFim) {
      if (m2.animId) { cancelAnimationFrame(m2.animId); m2.animId = null; }
      var dur = 680;
      var t0 = performance.now();
      function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        var cur = angIni + (angFim - angIni) * ease;
        var gW = byId('sp-roleta-wheel');
        if (gW) gW.setAttribute('transform', 'rotate(' + cur.toFixed(1) + ' 210 186)');
        if (p < 1) m2.animId = requestAnimationFrame(step);
        else { m2.animId = null; }
      }
      m2.animId = requestAnimationFrame(step);
    }

    function sortearRoleta() {
      var pool = [-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8];
      var a = pool[Math.floor(Math.random() * pool.length)];
      var b = pool[Math.floor(Math.random() * pool.length)];
      var angAnterior = m2.ang;
      m2.r1 = a; m2.r2 = b;
      m2.ang += 360 + Math.floor(Math.random() * 240);
      m2.resolvido = false;
      if (inpR1) inpR1.value = '';
      if (inpR2) inpR2.value = '';
      if (outM2Feed) { outM2Feed.style.display = 'none'; outM2Feed.innerHTML = ''; }
      renderM2(angAnterior);
      animarRoleta(angAnterior, m2.ang);
      if (inpR1) inpR1.focus();
    }

    function renderM2(angInicial) {
      var S = m2.r1 + m2.r2;
      var P = m2.r1 * m2.r2;
      if (outM2Eq) outM2Eq.innerHTML = polyHtml(1, -S, P);
      if (outM2Bussola) {
        var diagSinal = P > 0
          ? (S >= 0 ? 'Produto <strong>P &gt; 0</strong> e Soma <strong>S &gt; 0</strong> → duas raízes <strong>positivas</strong>.' : 'Produto <strong>P &gt; 0</strong> e Soma <strong>S &lt; 0</strong> → duas raízes <strong>negativas</strong>.')
          : (S === 0
            ? 'Produto <strong>P &lt; 0</strong> e Soma <strong>S = 0</strong> → raízes opostas com o <strong>mesmo módulo</strong> (+r e −r).'
            : 'Produto <strong>P &lt; 0</strong> → sinais <strong>opostos</strong> (+ e −), e a de maior módulo tem o sinal de <strong>S = ' + fmtS(S, 0) + '</strong>.');
        outM2Bussola.innerHTML =
          '<strong>Bússola Mental:</strong> S = <strong style="color:var(--blue);">' + fmtS(S, 0) + '</strong> &nbsp;|&nbsp; P = <strong style="color:var(--purple);">' + fmtS(P, 0) + '</strong><br/>' + diagSinal;
      }

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 24, width: 372, height: 306, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 50, 'ROLETA DAS RAÍZES • SOMA E PRODUTO', '#1d4ed8', 12, 800);

      var cx = 210, cy = 186, rad = 104;
      var angRender = (typeof angInicial === 'number') ? angInicial : m2.ang;
      var gWheel = elSvg('g', {
        id: 'sp-roleta-wheel',
        transform: 'rotate(' + angRender + ' ' + cx + ' ' + cy + ')'
      });

      var cores = ['#dbeafe', '#ede9fe', '#dcfce7', '#fef3c7', '#e0f2fe', '#fce7f3', '#f1f5f9', '#dcfce7'];
      var nFatias = 8;
      for (var i = 0; i < nFatias; i++) {
        var a1 = (i * 2 * Math.PI) / nFatias - Math.PI / 2;
        var a2 = ((i + 1) * 2 * Math.PI) / nFatias - Math.PI / 2;
        var xA = cx + rad * Math.cos(a1), yA = cy + rad * Math.sin(a1);
        var xB = cx + rad * Math.cos(a2), yB = cy + rad * Math.sin(a2);
        var path = 'M ' + cx + ' ' + cy + ' L ' + xA.toFixed(1) + ' ' + yA.toFixed(1) + ' A ' + rad + ' ' + rad + ' 0 0 1 ' + xB.toFixed(1) + ' ' + yB.toFixed(1) + ' Z';
        gWheel.appendChild(elSvg('path', { d: path, fill: cores[i], stroke: '#94a3b8', 'stroke-width': 1.2 }));
        var am = (a1 + a2) / 2;
        var tx = cx + rad * 0.68 * Math.cos(am), ty = cy + rad * 0.68 * Math.sin(am);
        var lbls = ['S = −b/a', 'P = c/a', 'x₁ + x₂', 'x₁ · x₂', 'P > 0', 'P < 0', 'x²−Sx+P', 'Raízes!'];
        textoSvg(gWheel, tx, ty + 4, lbls[i], '#334155', 10, 800);
      }
      gWheel.appendChild(elSvg('circle', { cx: cx, cy: cy, r: 28, fill: '#0f172a', stroke: '#ffffff', 'stroke-width': 2.5 }));
      textoSvg(gWheel, cx, cy + 4, 'S & P', '#f8fafc', 11, 800);
      gCena.appendChild(gWheel);

      // Ponteiro fixo no topo
      gCena.appendChild(elSvg('polygon', { points: (cx - 10) + ',' + (cy - rad - 10) + ' ' + (cx + 10) + ',' + (cy - rad - 10) + ' ' + cx + ',' + (cy - rad + 8), fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 1.4 }));
      textoSvg(gCena, 210, 314, 'Placar da Roleta: ' + m2.pontos + ' acerto(s) em ' + m2.tentativas + ' rodada(s)', '#334155', 11.5, 700);
    }

    function conferirRoleta() {
      if (m2.resolvido) return;
      var v1 = parseInt(inpR1 ? inpR1.value.trim() : '', 10);
      var v2 = parseInt(inpR2 ? inpR2.value.trim() : '', 10);
      if (isNaN(v1) || isNaN(v2)) {
        if (outM2Feed) {
          outM2Feed.className = 'alerta-conceitual';
          outM2Feed.style.display = 'block';
          outM2Feed.innerHTML = 'Digite dois números inteiros para x₁ e x₂ antes de conferir.';
        }
        return;
      }
      m2.tentativas++;
      m2.resolvido = true;
      var ok = (v1 === m2.r1 && v2 === m2.r2) || (v1 === m2.r2 && v2 === m2.r1);
      if (ok) {
        m2.pontos++;
        if (outM2Feed) {
          outM2Feed.className = 'passo conclusao visivel';
          outM2Feed.style.display = 'block';
          outM2Feed.innerHTML = '<strong>Perfeito!</strong> (' + fmtS(m2.r1, 0) + ') + (' + fmtS(m2.r2, 0) + ') = ' + fmtS(m2.r1 + m2.r2, 0) + ' e (' + fmtS(m2.r1, 0) + ')·(' + fmtS(m2.r2, 0) + ') = ' + fmtS(m2.r1 * m2.r2, 0) + '.';
        }
      } else {
        if (outM2Feed) {
          outM2Feed.className = 'alerta-conceitual';
          outM2Feed.style.display = 'block';
          outM2Feed.innerHTML = '<strong>Não bateu!</strong> Com suas raízes a soma seria ' + (v1 + v2) + ' e o produto ' + (v1 * v2) + '. As raízes corretas eram <strong>' + fmtS(m2.r1, 0) + '</strong> e <strong>' + fmtS(m2.r2, 0) + '</strong>.';
        }
      }
      renderM2();
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO ENGENHEIRO DE COEFICIENTES
       =================================================================== */
    var desafios = [
      { eq: 'x² − kx + 18 = 0', perg: 'Sabendo que uma das raízes é 3, qual é a outra raiz e quanto vale k?', opcoes: ['Outra raiz = 6 e k = 9', 'Outra raiz = 6 e k = −9', 'Outra raiz = −6 e k = −3', 'Outra raiz = 15 e k = 18'], certa: 0, dica: 'Use P = x₁ · x₂ = 18 para achar a 2ª raiz primeiro, depois S = −b/a = k.', exp: '3 · x₂ = 18 ⇒ x₂ = 6. A soma vale S = 3 + 6 = 9 = −(−k)/1 ⇒ k = 9.' },
      { eq: 'Raízes: −4 e +7', perg: 'Qual equação do 2º grau tem exatamente essas raízes?', opcoes: ['x² − 3x − 28 = 0', 'x² + 3x − 28 = 0', 'x² − 3x + 28 = 0', 'x² + 11x − 28 = 0'], certa: 0, dica: 'Calcule S = −4 + 7 e P = (−4)·7 e substitua em x² − Sx + P = 0.', exp: 'S = +3 e P = −28 ⇒ x² − 3x − 28 = 0.' },
      { eq: '2x² − 10x + 4 = 0', perg: 'Sem calcular Δ, quanto valem a Soma S e o Produto P das raízes?', opcoes: ['S = 5 e P = 2', 'S = −10 e P = 4', 'S = 10 e P = 4', 'S = −5 e P = 2'], certa: 0, dica: 'Lembre de dividir b e c por a = 2! S = −b/a e P = c/a.', exp: 'S = −(−10)/2 = 5 e P = 4/2 = 2.' },
      { eq: 'x² − 7x + 10 = 0', perg: 'Quanto vale (1/x₁) + (1/x₂) sem resolver a equação?', opcoes: ['7/10', '10/7', '−7/10', '3/10'], certa: 0, dica: 'Some as frações algebricamente: 1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁ · x₂) = S/P.', exp: 'Aqui S = 7 e P = 10, logo 1/x₁ + 1/x₂ = S/P = 7/10.' },
      { eq: 'x² − 5x + 3 = 0', perg: 'Quanto vale x₁² + x₂² usando apenas S e P?', opcoes: ['19', '25', '22', '31'], certa: 0, dica: 'Parta do produto notável (x₁ + x₂)² = x₁² + 2x₁x₂ + x₂² ⇒ x₁² + x₂² = S² − 2P.', exp: 'S = 5 e P = 3 ⇒ 5² − 2·3 = 25 − 6 = 19.' },
      { eq: '3x² + 6x − 24 = 0', perg: 'Se uma raiz é −4, qual é a outra raiz?', opcoes: ['+2', '−2', '+6', '−6'], certa: 0, dica: 'Produto P = c/a = −24/3 = −8.', exp: '(−4)·x₂ = −8 ⇒ x₂ = +2 (conferindo a soma: −4 + 2 = −2 = −6/3).' },
      { eq: 'x² − (m − 1)x + 12 = 0', perg: 'Se as raízes são 3 e 4, qual é o valor de m?', opcoes: ['m = 8', 'm = 7', 'm = 6', 'm = −6'], certa: 0, dica: 'A soma das raízes é 3 + 4 = 7, e na equação S = −b/a = m − 1.', exp: 'm − 1 = 7 ⇒ m = 8.' },
      { eq: 'x² − 8x + k = 0', perg: 'Sabendo que uma raiz é o triplo da outra (x₂ = 3x₁), quanto vale k?', opcoes: ['k = 12', 'k = 16', 'k = 6', 'k = 24'], certa: 0, dica: 'Use a soma: x₁ + 3x₁ = 8 ⇒ 4x₁ = 8.', exp: 'x₁ = 2 e x₂ = 6 ⇒ P = k = 2 · 6 = 12.' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('sp-d-eq');
    var elDPerg = byId('sp-d-perg');
    var elDOps = byId('sp-d-opcoes');
    var elDFeed = byId('sp-d-feed');
    var elDPlacar = byId('sp-d-placar');
    var btnDDica = byId('btn-sp-dica');
    var btnDProx = byId('btn-sp-prox');

    function carregarDesafio() {
      var d = desafios[dIdx];
      dDone = false;
      if (elDEq) elDEq.textContent = d.eq;
      if (elDPerg) elDPerg.textContent = 'Desafio ' + (dIdx + 1) + '/' + desafios.length + ': ' + d.perg;
      if (elDFeed) { elDFeed.style.display = 'none'; elDFeed.innerHTML = ''; }
      if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAc + ' / ' + desafios.length;

      var itens = d.opcoes.map(function (t, i) { return { t: t, ok: i === d.certa }; });
      for (var i = itens.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = itens[i]; itens[i] = itens[j]; itens[j] = tmp;
      }
      if (elDOps) {
        elDOps.innerHTML = '';
        itens.forEach(function (it) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn btn-outline btn-sm';
          b.style.textAlign = 'left';
          b.textContent = it.t;
          b.addEventListener('click', function () {
            if (dDone) return;
            dDone = true;
            if (it.ok) {
              dAc++;
              b.style.background = '#dcfce7'; b.style.borderColor = '#16a34a'; b.style.color = '#14532d';
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Excelente!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Atenção:</strong> ' + d.exp; }
            }
            if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAc + ' / ' + desafios.length;
            desenharCenaDesafio(d);
          });
          elDOps.appendChild(b);
        });
      }
      desenharCenaDesafio(d);
    }

    function desenharCenaDesafio(d) {
      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 26, y: 28, width: 368, height: 300, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 62, 'ENGENHARIA DE COEFICIENTES • GIRARD', '#6d28d9', 12, 800);
      gCena.appendChild(elSvg('rect', { x: 48, y: 84, width: 324, height: 74, rx: 10, fill: '#ffffff', stroke: '#c4b5fd', 'stroke-width': 1.6 }));
      textoSvg(gCena, 210, 129, d.eq, '#0f172a', 20, 800);
      textoSvg(gCena, 210, 194, 'S = x₁ + x₂ = −b/a   |   P = x₁ · x₂ = c/a', '#475569', 12.5, 700);
      gCena.appendChild(elSvg('rect', { x: 65, y: 232, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 232, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 268, 'Pontuação: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
    }

    function trocarEstacao(est) {
      btnsEst.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-estacao') === est); });
      if (pM1) pM1.style.display = est === 'm1' ? 'block' : 'none';
      if (pM2) pM2.style.display = est === 'm2' ? 'block' : 'none';
      if (pM3) pM3.style.display = est === 'm3' ? 'block' : 'none';
      if (legBox) legBox.style.display = est === 'm1' ? 'flex' : 'none';
      if (est === 'm1') renderM1();
      else if (est === 'm2') renderM2();
      else carregarDesafio();
    }

    btnsEst.forEach(function (b) { b.addEventListener('click', function () { trocarEstacao(b.getAttribute('data-estacao')); }); });
    btnsA.forEach(function (b) { b.addEventListener('click', function () { m1.a = parseInt(b.getAttribute('data-a'), 10); renderM1(); }); });
    if (rngX1) rngX1.addEventListener('input', function () { m1.x1 = parseFloat(rngX1.value); renderM1(); });
    if (rngX2) rngX2.addEventListener('input', function () { m1.x2 = parseFloat(rngX2.value); renderM1(); });
    if (btnGirar) btnGirar.addEventListener('click', sortearRoleta);
    if (btnConferir) btnConferir.addEventListener('click', conferirRoleta);
    if (btnDDica) btnDDica.addEventListener('click', function () {
      if (elDFeed) { elDFeed.className = 'exemplo-box'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Dica:</strong> ' + desafios[dIdx].dica; }
    });
    if (btnDProx) btnDProx.addEventListener('click', function () {
      dIdx = (dIdx + 1) % desafios.length; if (dIdx === 0) dAc = 0; carregarDesafio();
    });

    trocarEstacao('m1');
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
