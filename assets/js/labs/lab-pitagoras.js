/* =========================================================================
   CMAT — Laboratório Interativo: Teorema de Pitágoras (Mód. 91–92)
   3 Estações: 1) Triângulo Vivo + Áreas + Classificador  2) Prova Animada  3) Desafio
   Livro 5 • Grupo 6 • ODA - Teorema de Pitágoras • Prof. Pedro Ivo Brasil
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
    return Number(n).toFixed(c || 2).replace(/\.?0+$/, '').replace('.', ',');
  }
  function textoSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11.5, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function iniciar() {
    var svg = byId('svg-pitagoras');
    if (!svg) return;

    var gCena = byId('pit-cena');
    var btnsEst = document.querySelectorAll('.btn-pit-estacao');
    var pM1 = byId('pit-painel-m1');
    var pM2 = byId('pit-painel-m2');
    var pM3 = byId('pit-painel-m3');
    var legBox = byId('pit-legenda');

    /* ===================================================================
       ESTAÇÃO 1: TRIÂNGULO VIVO + QUADRADOS DE ÁREA + CLASSIFICADOR ANGULAR
       =================================================================== */
    var m1 = { b: 4, c: 3, ang: 90, arrastando: null };
    var rngB = byId('rng-pit-b');
    var rngC = byId('rng-pit-c');
    var rngAng = byId('rng-pit-ang');
    var valB = byId('val-pit-b');
    var valC = byId('val-pit-c');
    var valAng = byId('val-pit-ang');
    var btnTravar90 = byId('btn-pit-90');
    var outEq = byId('pit-m1-eq');
    var outClass = byId('pit-m1-class');
    var btnsAtalho = document.querySelectorAll('.btn-pit-atalho');

    // Plano cartesiano auxiliar para arrastar vértices B e C
    var cfg = { x0: 44, y0: 26, w: 352, h: 296, xMin: -5, xMax: 13, yMin: -5, yMax: 11 };
    function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
    function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }

    function desenharMalha() {
      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = cfg.xMin; gx <= cfg.xMax; gx++) {
        gCena.appendChild(elSvg('line', {
          x1: px(gx), y1: cfg.y0, x2: px(gx), y2: cfg.y0 + cfg.h,
          stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.4 : 0.85
        }));
      }
      for (var gy = cfg.yMin; gy <= cfg.yMax; gy++) {
        gCena.appendChild(elSvg('line', {
          x1: cfg.x0, y1: py(gy), x2: cfg.x0 + cfg.w, y2: py(gy),
          stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.4 : 0.85
        }));
      }
      var ay = py(0), ax = px(0);
      gCena.appendChild(elSvg('line', { x1: cfg.x0, y1: ay, x2: cfg.x0 + cfg.w, y2: ay, stroke: '#334155', 'stroke-width': 1.5 }));
      gCena.appendChild(elSvg('line', { x1: ax, y1: cfg.y0 + cfg.h, x2: ax, y2: cfg.y0, stroke: '#334155', 'stroke-width': 1.5 }));
      for (var tx = -4; tx <= 12; tx += 2) {
        if (tx === 0) continue;
        gCena.appendChild(elSvg('line', { x1: px(tx), y1: ay - 3, x2: px(tx), y2: ay + 3, stroke: '#475569', 'stroke-width': 1.1 }));
        textoSvg(gCena, px(tx), ay + 13, String(tx).replace('-', '−'), '#475569', 9, 600);
      }
      for (var ty = -4; ty <= 10; ty += 2) {
        if (ty === 0) continue;
        gCena.appendChild(elSvg('line', { x1: ax - 3, y1: py(ty), x2: ax + 3, y2: py(ty), stroke: '#475569', 'stroke-width': 1.1 }));
        textoSvg(gCena, ax - 5, py(ty) + 3, String(ty).replace('-', '−'), '#475569', 9, 600, 'end');
      }
    }

    function quadSobreSegmento(x1, y1, x2, y2, sinal) {
      // Vetor normal unitário vezes comprimento para construir quadrado externo
      var dx = x2 - x1, dy = y2 - y1;
      var nx = sinal * (-dy), ny = sinal * dx;
      return [
        [x1, y1],
        [x2, y2],
        [x2 + nx, y2 + ny],
        [x1 + nx, y1 + ny]
      ];
    }

    function ptsStr(arr) {
      return arr.map(function (p) { return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1); }).join(' ');
    }

    function renderM1() {
      var b = m1.b, c = m1.c, ang = m1.ang;
      if (valB) valB.textContent = fmt(b, 1);
      if (valC) valC.textContent = fmt(c, 1);
      if (valAng) valAng.textContent = ang + '°';
      if (rngB) rngB.value = String(b);
      if (rngC) rngC.value = String(c);
      if (rngAng) rngAng.value = String(ang);

      var rad = (ang * Math.PI) / 180;
      // Vértice A na origem (0,0), C em (b, 0), B em (c*cos(ang), c*sin(ang))
      var Ax = 0, Ay = 0;
      var Cx = b, Cy = 0;
      var Bx = c * Math.cos(rad), By = c * Math.sin(rad);
      var a2 = b * b + c * c - 2 * b * c * Math.cos(rad);
      var a = Math.sqrt(a2);
      var b2 = b * b, c2 = c * c;

      if (outEq) {
        var op = ang === 90 ? '=' : (ang < 90 ? '&lt;' : '&gt;');
        var corOp = ang === 90 ? 'var(--green)' : 'var(--red)';
        outEq.innerHTML =
          '<span style="color:var(--blue);">a² = ' + fmt(a2, 2) + '</span> &nbsp;<strong style="color:' + corOp + ';">' + op + '</strong>&nbsp; ' +
          '<span style="color:var(--green);">b² (' + fmt(b2, 1) + ')</span> + <span style="color:var(--purple);">c² (' + fmt(c2, 1) + ')</span> = <strong>' + fmt(b2 + c2, 1) + '</strong>' +
          '<br/><span style="font-size:0.84rem; color:var(--text-sec);">Lado oposto a = ' + fmt(a, 2) + ' | b = ' + fmt(b, 1) + ' | c = ' + fmt(c, 1) + '</span>';
      }
      if (outClass) {
        if (ang === 90) {
          outClass.className = 'passo conclusao visivel';
          outClass.style.display = 'block';
          outClass.innerHTML = '<strong>Triângulo Retângulo (90°):</strong> a área do quadrado da hipotenusa (<strong>' + fmt(a2, 1) + '</strong>) é exatamente igual à soma das áreas dos quadrados dos catetos (<strong>' + fmt(b2 + c2, 1) + '</strong>).';
        } else if (ang < 90) {
          outClass.className = 'alerta-conceitual';
          outClass.innerHTML = '<strong>Ângulo agudo (' + ang + '°):</strong> como a² &lt; b² + c², o triângulo NÃO é retângulo — Pitágoras só vale com igualdade exata em 90°!';
        } else {
          outClass.className = 'alerta-conceitual';
          outClass.innerHTML = '<strong>Ângulo obtuso (' + ang + '°):</strong> como a² &gt; b² + c², o quadrado maior supera b² + c². Clique em "Travar em 90°" para restaurar o teorema!';
        }
      }

      limpar(gCena);
      desenharMalha();

      var defs = elSvg('defs');
      var clip = elSvg('clipPath', { id: 'pit-clip' });
      clip.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h }));
      defs.appendChild(clip);
      gCena.appendChild(defs);
      var gClip = elSvg('g', { 'clip-path': 'url(#pit-clip)' });

      // Quadrado sobre b (abaixo de AC)
      var qB = quadSobreSegmento(Ax, Ay, Cx, Cy, -1);
      gClip.appendChild(elSvg('polygon', { points: ptsStr(qB), fill: 'rgba(22, 163, 74, 0.18)', stroke: '#16a34a', 'stroke-width': 1.7 }));
      textoSvg(gClip, px((qB[0][0] + qB[2][0]) / 2), py((qB[0][1] + qB[2][1]) / 2) + 4, 'b²=' + fmt(b2, 1), '#15803d', 10.5, 800);

      // Quadrado sobre c (à esquerda de AB)
      var qC = quadSobreSegmento(Ax, Ay, Bx, By, 1);
      gClip.appendChild(elSvg('polygon', { points: ptsStr(qC), fill: 'rgba(124, 58, 237, 0.18)', stroke: '#7c3aed', 'stroke-width': 1.7 }));
      textoSvg(gClip, px((qC[0][0] + qC[2][0]) / 2), py((qC[0][1] + qC[2][1]) / 2) + 4, 'c²=' + fmt(c2, 1), '#6d28d9', 10.5, 800);

      // Quadrado sobre a (fora de BC)
      var qA = quadSobreSegmento(Cx, Cy, Bx, By, 1);
      gClip.appendChild(elSvg('polygon', { points: ptsStr(qA), fill: 'rgba(37, 99, 235, 0.18)', stroke: '#2563eb', 'stroke-width': 1.9 }));
      textoSvg(gClip, px((qA[0][0] + qA[2][0]) / 2), py((qA[0][1] + qA[2][1]) / 2) + 4, 'a²=' + fmt(a2, 1), '#1d4ed8', 11, 800);

      // Triângulo ABC
      gClip.appendChild(elSvg('polygon', {
        points: ptsStr([[Ax, Ay], [Cx, Cy], [Bx, By]]),
        fill: '#ffffff', 'fill-opacity': 0.85, stroke: '#0f172a', 'stroke-width': 2.2
      }));

      // Marcador de ângulo em A
      if (ang === 90) {
        gClip.appendChild(elSvg('rect', { x: px(0), y: py(0.55), width: px(0.55) - px(0), height: py(0) - py(0.55), fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a', 'stroke-width': 1.4 }));
      } else {
        textoSvg(gClip, px(0.55), py(0.35), ang + '°', '#dc2626', 9.5, 800);
      }

      // Alças arrastáveis em B e C (quando ângulo = 90°)
      gClip.appendChild(elSvg('circle', {
        cx: px(Cx), cy: py(Cy), r: 7.5, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 2,
        style: 'cursor:ew-resize;', 'data-vert': 'C'
      }));
      gClip.appendChild(elSvg('circle', {
        cx: px(Bx), cy: py(By), r: 7.5, fill: '#7c3aed', stroke: '#ffffff', 'stroke-width': 2,
        style: 'cursor:pointer;', 'data-vert': 'B'
      }));
      gCena.appendChild(gClip);

      textoSvg(gCena, px(Cx) + 12, py(Cy) - 8, 'C', '#15803d', 11, 800);
      textoSvg(gCena, px(Bx) - 10, py(By) - 10, 'B', '#6d28d9', 11, 800);
      textoSvg(gCena, px(Ax) - 10, py(Ay) - 6, 'A', '#0f172a', 11, 800);
    }

    svg.addEventListener('pointerdown', function (ev) {
      var v = ev.target && ev.target.getAttribute ? ev.target.getAttribute('data-vert') : null;
      if (v === 'B' || v === 'C') {
        m1.arrastando = v;
        if (svg.setPointerCapture) try { svg.setPointerCapture(ev.pointerId); } catch (e) {}
      }
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!m1.arrastando) return;
      var rect = svg.getBoundingClientRect();
      var sx = ((ev.clientX - rect.left) / rect.width) * 420;
      var sy = ((ev.clientY - rect.top) / rect.height) * 348;
      var xVal = cfg.xMin + ((sx - cfg.x0) / cfg.w) * (cfg.xMax - cfg.xMin);
      var yVal = cfg.yMax - ((sy - cfg.y0) / cfg.h) * (cfg.yMax - cfg.yMin);
      if (m1.arrastando === 'C') {
        m1.b = Math.max(2, Math.min(8, Math.round(xVal * 2) / 2));
      } else if (m1.arrastando === 'B') {
        m1.ang = 90;
        m1.c = Math.max(2, Math.min(7, Math.round(yVal * 2) / 2));
      }
      renderM1();
    });
    svg.addEventListener('pointerup', function () { m1.arrastando = null; });

    /* ===================================================================
       ESTAÇÃO 2: PROVA ANIMADA DE BHASKARA / ÁREA (b+c)²
       =================================================================== */
    var m2 = { prog: 0, timer: null };
    var rngProg = byId('rng-pit-prog');
    var valProg = byId('val-pit-prog');
    var btnAnimar = byId('btn-pit-animar');
    var outM2Nota = byId('pit-m2-nota');

    function renderM2() {
      var t = m2.prog / 100;
      if (valProg) valProg.textContent = Math.round(m2.prog) + '%';
      if (rngProg) rngProg.value = String(Math.round(m2.prog));

      if (outM2Nota) {
        if (t < 0.25) outM2Nota.innerHTML = '<strong>Início (0%):</strong> dentro do quadrado de lado <strong>(b + c)</strong>, os 4 triângulos retângulos deixam um quadrado central inclinado de área <strong>a²</strong>.';
        else if (t < 0.85) outM2Nota.innerHTML = '<strong>Deslizando os triângulos (' + Math.round(m2.prog) + '%):</strong> a área ocupada pelos 4 triângulos NÃO muda! Apenas reagrupamos o espaço livre.';
        else outM2Nota.innerHTML = '<strong>Conclusão (100%):</strong> o espaço livre que antes era <strong>a²</strong> agora forma exatamente dois quadrados: <strong>b² + c²</strong> ⇒ <strong>a² = b² + c²</strong>!';
      }

      limpar(gCena);
      var ox = 85, oy = 46, L = 250;
      var bLen = 155, cLen = L - bLen; // b=155, c=95
      gCena.appendChild(elSvg('rect', { x: ox, y: oy, width: L, height: L, fill: '#eff6ff', stroke: '#1e293b', 'stroke-width': 2 }));

      // Quando t = 1, mostramos os quadrados b² (superior esquerdo) e c² (inferior direito)
      if (t > 0.7) {
        var op = Math.min(1, (t - 0.7) / 0.3);
        gCena.appendChild(elSvg('rect', { x: ox, y: oy, width: bLen, height: bLen, fill: 'rgba(22,163,74,' + (0.28 * op) + ')', stroke: '#16a34a', 'stroke-width': 1.5 }));
        gCena.appendChild(elSvg('rect', { x: ox + bLen, y: oy + bLen, width: cLen, height: cLen, fill: 'rgba(124,58,237,' + (0.28 * op) + ')', stroke: '#7c3aed', 'stroke-width': 1.5 }));
        if (op > 0.5) {
          textoSvg(gCena, ox + bLen / 2, oy + bLen / 2 + 5, 'b²', '#15803d', 20, 800);
          textoSvg(gCena, ox + bLen + cLen / 2, oy + bLen + cLen / 2 + 5, 'c²', '#6d28d9', 18, 800);
        }
      }
      if (t < 0.35) {
        var opA = 1 - t / 0.35;
        textoSvg(gCena, ox + L / 2, oy + L / 2 + 6, 'a²', 'rgba(29,78,216,' + opA.toFixed(2) + ')', 24, 800);
      }

      // 4 triângulos retângulos que se agrupam em 2 retângulos b×c
      // T1: canto superior esquerdo -> desliza para direita (+cLen, 0)
      var t1x = ox + t * cLen, t1y = oy;
      gCena.appendChild(elSvg('polygon', { points: t1x + ',' + t1y + ' ' + (t1x + bLen) + ',' + t1y + ' ' + t1x + ',' + (t1y + cLen), fill: '#fcd34d', stroke: '#b45309', 'stroke-width': 1.6 }));

      // T2: canto superior direito -> desliza para baixo (0, +bLen)
      var t2x = ox + bLen, t2y = oy + t * bLen;
      gCena.appendChild(elSvg('polygon', { points: t2x + ',' + t2y + ' ' + (t2x + cLen) + ',' + t2y + ' ' + (t2x + cLen) + ',' + (t2y + bLen), fill: '#fed7aa', stroke: '#c2410c', 'stroke-width': 1.6 }));

      // T3: canto inferior direito -> desliza para esquerda (-bLen, 0)
      var t3x = ox + L - t * bLen, t3y = oy + L;
      gCena.appendChild(elSvg('polygon', { points: t3x + ',' + t3y + ' ' + (t3x - cLen) + ',' + t3y + ' ' + t3x + ',' + (t3y - bLen), fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.6 }));

      // T4: canto inferior esquerdo -> fixo no canto inferior esquerdo!
      gCena.appendChild(elSvg('polygon', { points: ox + ',' + (oy + L) + ' ' + ox + ',' + (oy + cLen) + ' ' + (ox + bLen) + ',' + (oy + L), fill: '#fdba74', stroke: '#c2410c', 'stroke-width': 1.6 }));

      textoSvg(gCena, ox + L / 2, oy - 12, 'Quadrado de lado (b + c) • Área total constante', '#334155', 11.5, 800);
    }

    function animarProva() {
      if (m2.timer) { clearInterval(m2.timer); m2.timer = null; }
      var destino = m2.prog >= 98 ? 0 : 100;
      var passo = destino > m2.prog ? 2.5 : -2.5;
      m2.timer = setInterval(function () {
        m2.prog += passo;
        if ((passo > 0 && m2.prog >= 100) || (passo < 0 && m2.prog <= 0)) {
          m2.prog = destino;
          clearInterval(m2.timer);
          m2.timer = null;
        }
        renderM2();
      }, 24);
    }

    /* ===================================================================
       ESTAÇÃO 3: DESAFIO TERNOS E CATETO OCULTO
       =================================================================== */
    var desafios = [
      { info: 'Hipotenusa = 13 cm, Cateto = 5 cm', perg: 'Quanto mede o outro cateto?', opcoes: ['12 cm', '18 cm', '√194 cm', '8 cm'], certa: 0, dica: 'Cuidado! 13 já é a hipotenusa. Arme 13² = 5² + x².', exp: '169 = 25 + x² ⇒ x² = 144 ⇒ x = 12 cm (terno clássico 5-12-13).' },
      { info: 'Catetos = 6 cm e 8 cm', perg: 'Quanto mede a hipotenusa?', opcoes: ['10 cm', '14 cm', '√28 cm', '48 cm'], certa: 0, dica: 'É o dobro do terno 3-4-5!', exp: 'a² = 6² + 8² = 36 + 64 = 100 ⇒ a = 10 cm.' },
      { info: 'Escada de 10 m apoiada a 6 m da parede', perg: 'Qual altura a escada alcança na parede?', opcoes: ['8 m', '4 m', '11,6 m', '16 m'], certa: 0, dica: 'A escada inclinada é a hipotenusa (10 m).', exp: '10² = 6² + h² ⇒ 100 − 36 = 64 ⇒ h = 8 m.' },
      { info: 'Hipotenusa = 17 m, Cateto = 15 m', perg: 'Quanto mede o outro cateto?', opcoes: ['8 m', '2 m', '12 m', '√514 m'], certa: 0, dica: '17² = 289 e 15² = 225.', exp: '289 − 225 = 64 ⇒ x = 8 m (terno 8-15-17).' },
      { info: 'Triângulo com lados 5 cm, 6 cm e 8 cm', perg: 'Esse triângulo é retângulo?', opcoes: ['Não, é obtusângulo (64 > 61)', 'Sim, 8² = 5² + 6²', 'Não, é acutângulo (64 < 61)', 'Impossível saber'], certa: 0, dica: 'Compare 8² com 5² + 6².', exp: '8² = 64 e 5² + 6² = 25 + 36 = 61. Como 64 > 61, o triângulo é obtusângulo.' },
      { info: 'Retângulo de lados 9 cm e 12 cm', perg: 'Quanto mede sua diagonal?', opcoes: ['15 cm', '21 cm', '√63 cm', '18 cm'], certa: 0, dica: 'A diagonal divide o retângulo em dois triângulos retângulos (múltiplo de 3-4-5).', exp: 'd² = 9² + 12² = 81 + 144 = 225 ⇒ d = 15 cm.' }
    ];

    var dIdx = 0, dAc = 0, dDone = false;
    var elDEq = byId('pit-d-eq'), elDPerg = byId('pit-d-perg'), elDOps = byId('pit-d-opcoes'), elDFeed = byId('pit-d-feed'), elDPlacar = byId('pit-d-placar');
    var btnDDica = byId('btn-pit-dica'), btnDProx = byId('btn-pit-prox');

    function carregarDesafio() {
      var d = desafios[dIdx]; dDone = false;
      if (elDEq) elDEq.textContent = d.info;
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
          b.type = 'button'; b.className = 'btn btn-outline btn-sm'; b.style.textAlign = 'left'; b.textContent = it.t;
          b.addEventListener('click', function () {
            if (dDone) return; dDone = true;
            if (it.ok) {
              dAc++; b.style.background = '#dcfce7'; b.style.borderColor = '#16a34a'; b.style.color = '#14532d';
              if (elDFeed) { elDFeed.className = 'passo conclusao visivel'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Correto!</strong> ' + d.exp; }
            } else {
              b.style.background = '#fee2e2'; b.style.borderColor = '#dc2626'; b.style.color = '#7f1d1d';
              if (elDFeed) { elDFeed.className = 'alerta-conceitual'; elDFeed.style.display = 'block'; elDFeed.innerHTML = '<strong>Atenção à hipotenusa!</strong> ' + d.exp; }
            }
            if (elDPlacar) elDPlacar.textContent = 'Acertos: ' + dAc + ' / ' + desafios.length;
            desenharCenaD(d);
          });
          elDOps.appendChild(b);
        });
      }
      desenharCenaD(d);
    }

    function desenharCenaD(d) {
      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 26, y: 26, width: 368, height: 296, rx: 10, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.2 }));
      textoSvg(gCena, 210, 58, 'DESAFIO PITAGÓRICO • HIPOTENUSA OU CATETO?', '#1d4ed8', 11.5, 800);
      // Triângulo rotacionado ilustrativo
      gCena.appendChild(elSvg('polygon', { points: '120,175 290,175 160,92', fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.2 }));
      textoSvg(gCena, 210, 212, d.info, '#0f172a', 14.5, 800);
      gCena.appendChild(elSvg('rect', { x: 65, y: 238, width: 290, height: 14, rx: 7, fill: '#e2e8f0' }));
      if (dAc > 0) gCena.appendChild(elSvg('rect', { x: 65, y: 238, width: Math.max(14, (290 * dAc) / desafios.length), height: 14, rx: 7, fill: '#16a34a' }));
      textoSvg(gCena, 210, 276, 'Acertos: ' + dAc + ' / ' + desafios.length, '#334155', 12, 700);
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
    if (rngB) rngB.addEventListener('input', function () { m1.b = parseFloat(rngB.value); renderM1(); });
    if (rngC) rngC.addEventListener('input', function () { m1.c = parseFloat(rngC.value); renderM1(); });
    if (rngAng) rngAng.addEventListener('input', function () { m1.ang = parseInt(rngAng.value, 10); renderM1(); });
    if (btnTravar90) btnTravar90.addEventListener('click', function () { m1.ang = 90; renderM1(); });
    btnsAtalho.forEach(function (b) {
      b.addEventListener('click', function () {
        m1.b = parseFloat(b.getAttribute('data-b'));
        m1.c = parseFloat(b.getAttribute('data-c'));
        m1.ang = 90;
        renderM1();
      });
    });

    if (rngProg) rngProg.addEventListener('input', function () {
      if (m2.timer) { clearInterval(m2.timer); m2.timer = null; }
      m2.prog = parseFloat(rngProg.value); renderM2();
    });
    if (btnAnimar) btnAnimar.addEventListener('click', animarProva);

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
