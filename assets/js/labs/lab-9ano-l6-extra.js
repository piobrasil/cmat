/* =========================================================================
   CMAT — Laboratórios Interativos do 9º Ano • Livro 6 (Lote 2B)
   Detecta automaticamente qual módulo está aberto pelo ID do <svg>:
     - svg-l6-funcao-intro  (mod-103-104: Noções elementares & Diagrama)
     - svg-l6-funcao-1grau  (mod-106-107: Função polinomial do 1º grau)
     - svg-l6-funcao-quad   (mod-110-111: Função quadrática aplicada)
     - svg-l6-graf-quad     (mod-112-113: Gráfico por tabela de pontos)
     - svg-l6-concavidade   (mod-114: Concavidade e abertura)
     - svg-l6-revisao-quad  (mod-119-120: Os 5 pilares da parábola)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  function byId(id) { return document.getElementById(id); }
  function el(tag, attrs, texto) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
    if (typeof texto === 'string' || typeof texto === 'number') n.textContent = String(texto);
    return n;
  }
  function limpar(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function fmt(n, c) {
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') return window.CMAT.fmtBr(n, c);
    return Number(n).toFixed(c === undefined ? 2 : c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }
  function txt(g, x, y, t, cor, tam, peso, anc) {
    g.appendChild(el('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, t));
  }
  function pts(arr) { return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function desenharEixos(g, xMin, xMax, yMin, yMax) {
    var x0 = 42, y0 = 24, w = 380, h = 258;
    function px(x) { return x0 + ((x - xMin) / (xMax - xMin)) * w; }
    function py(y) { return y0 + h - ((y - yMin) / (yMax - yMin)) * h; }
    g.appendChild(el('rect', { x: x0, y: y0, width: w, height: h, rx: 6, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
    for (var gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      g.appendChild(el('line', { x1: px(gx), y1: y0, x2: px(gx), y2: y0 + h, stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.7 : 0.9 }));
      if (gx !== 0 && gx % 2 === 0 && yMin < 0 && yMax > 0) txt(g, px(gx), py(0) + 12, String(gx), '#64748b', 8.8, 600);
    }
    for (var gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
      g.appendChild(el('line', { x1: x0, y1: py(gy), x2: x0 + w, y2: py(gy), stroke: gy === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.7 : 0.9 }));
      if (gy !== 0 && gy % 2 === 0 && xMin < 0 && xMax > 0) txt(g, px(0) - 6, py(gy) + 3, String(gy), '#64748b', 8.8, 600, 'end');
    }
    if (yMin < 0 && yMax > 0) txt(g, x0 + w - 7, py(0) - 5, 'x', '#334155', 10, 800, 'end');
    if (xMin < 0 && xMax > 0) txt(g, px(0) + 6, y0 + 12, 'y', '#334155', 10, 800, 'start');
    return { px: px, py: py, x0: x0, y0: y0, w: w, h: h };
  }

  /* 1. mod-103-104: Diagrama de Flechas & Máquina de Função */
  function initFuncaoIntro() {
    var svg = byId('svg-l6-funcao-intro');
    if (!svg) return;
    var g = byId('l6fi-cena');
    var lei = '2x+1';
    var rngX = byId('rng-l6fi-x'), valX = byId('val-l6fi-x');
    var outEq = byId('l6fi-eq'), outDet = byId('l6fi-det');

    function render() {
      var xSel = Number(rngX.value);
      valX.textContent = 'x = ' + xSel;
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var dom = [-2, -1, 0, 1, 2];
      var codom, pares;
      if (lei === '2x+1') {
        codom = [-3, -1, 1, 3, 5];
        pares = dom.map(function (x) { return [x, 2 * x + 1]; });
      } else if (lei === 'x2') {
        codom = [0, 1, 2, 4, 5];
        pares = dom.map(function (x) { return [x, x * x]; });
      } else if (lei === '3x-2') {
        codom = [-8, -5, -2, 1, 4];
        pares = dom.map(function (x) { return [x, 3 * x - 2]; });
      } else {
        codom = [-1, 0, 1, 2, 4];
        pares = [[-2, 4], [-1, 1], [0, 0], [1, 1], [1, 2], [2, 4]];
      }

      // Conjuntos A e B
      g.appendChild(el('ellipse', { cx: 120, cy: 158, rx: 56, ry: 106, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2.2 }));
      g.appendChild(el('ellipse', { cx: 340, cy: 158, rx: 56, ry: 106, fill: '#f3e8ff', stroke: '#7c3aed', 'stroke-width': 2.2 }));
      txt(g, 120, 42, 'A (Domínio)', '#1d4ed8', 11.5, 800);
      txt(g, 340, 42, 'B (Contradomínio)', '#6d28d9', 11.5, 800);

      var posA = {}, posB = {};
      dom.forEach(function (v, i) {
        var y = 84 + i * 37;
        posA[v] = [120, y];
        g.appendChild(el('circle', { cx: 120, cy: y, r: v === xSel ? 12 : 9, fill: v === xSel ? '#2563eb' : '#ffffff', stroke: '#2563eb', 'stroke-width': 1.8 }));
        txt(g, 120, y + 4, String(v), v === xSel ? '#fff' : '#1e3a8a', 10.5, 800);
      });
      codom.forEach(function (v, i) {
        var y = 84 + i * 37;
        posB[v] = [340, y];
        var imgHit = pares.some(function (p) { return p[1] === v; });
        var selHit = pares.some(function (p) { return p[0] === xSel && p[1] === v; });
        g.appendChild(el('circle', {
          cx: 340, cy: y, r: selHit ? 12 : 9,
          fill: selHit ? '#16a34a' : (imgHit ? '#ede9fe' : '#ffffff'),
          stroke: selHit ? '#15803d' : '#7c3aed', 'stroke-width': imgHit ? 2 : 1.3
        }));
        txt(g, 340, y + 4, String(v), selHit ? '#fff' : '#5b21b6', 10.5, 800);
      });

      pares.forEach(function (p) {
        var a = posA[p[0]], b = posB[p[1]];
        var ativo = p[0] === xSel;
        g.appendChild(el('line', {
          x1: a[0] + 13, y1: a[1], x2: b[0] - 13, y2: b[1],
          stroke: ativo ? (lei === 'nao' ? '#dc2626' : '#16a34a') : '#94a3b8',
          'stroke-width': ativo ? 2.8 : 1.2, opacity: ativo ? 1 : 0.65
        }));
      });

      var imgsUnicas = [];
      pares.forEach(function (p) { if (imgsUnicas.indexOf(p[1]) === -1) imgsUnicas.push(p[1]); });
      imgsUnicas.sort(function (a, b) { return a - b; });
      var saidasSel = pares.filter(function (p) { return p[0] === xSel; }).map(function (p) { return p[1]; });
      if (lei === 'nao') {
        outEq.innerHTML = '<strong style="color:var(--red);">NÃO É FUNÇÃO!</strong> (x = 1 dispara 2 flechas)';
        outDet.innerHTML = '• Para x = ' + xSel + ' → y ∈ {' + saidasSel.join(', ') + '}.<br>• Uma função exige exatamente <strong>1 saída</strong> para cada elemento de A.';
      } else {
        outEq.innerHTML = '<strong>f(' + xSel + ') = ' + saidasSel[0] + '</strong> &nbsp;•&nbsp; Par (' + xSel + ', ' + saidasSel[0] + ')';
        outDet.innerHTML = '• <strong>D(f)</strong> = {' + dom.join(', ') + '}<br>• <strong>CD(f)</strong> = {' + codom.join(', ') + '}<br>• <strong>Im(f)</strong> = {' + imgsUnicas.join(', ') + '}';
      }
    }

    document.querySelectorAll('.btn-l6fi-lei').forEach(function (b) {
      b.addEventListener('click', function () {
        lei = b.getAttribute('data-lei');
        document.querySelectorAll('.btn-l6fi-lei').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        render();
      });
    });
    rngX.addEventListener('input', render);
    render();
  }

  /* 2. mod-106-107: Função Polinomial do 1º Grau */
  function initFuncao1Grau() {
    var svg = byId('svg-l6-funcao-1grau');
    if (!svg) return;
    var g = byId('l6f1-cena');
    var rngA = byId('rng-l6f1-a'), rngB = byId('rng-l6f1-b'), rngX = byId('rng-l6f1-x');
    var valA = byId('val-l6f1-a'), valB = byId('val-l6f1-b'), valX = byId('val-l6f1-x');
    var outEq = byId('l6f1-eq'), outDet = byId('l6f1-det');

    function render() {
      var a = Number(rngA.value), b = Number(rngB.value), x0 = Number(rngX.value);
      valA.textContent = fmt(a, 1); valB.textContent = fmt(b, 1); valX.textContent = fmt(x0, 1);
      limpar(g);
      var ax = desenharEixos(g, -5, 5, -6, 6);

      var p = [];
      for (var x = -5; x <= 5; x += 0.25) {
        var y = a * x + b;
        if (y >= -6.2 && y <= 6.2) p.push([ax.px(x), ax.py(y)]);
      }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.6 }));

      // Corte em Oy (0, b)
      if (b >= -6 && b <= 6) {
        g.appendChild(el('circle', { cx: ax.px(0), cy: ax.py(b), r: 4.5, fill: '#d97706', stroke: '#fff', 'stroke-width': 1.5 }));
      }
      // Raiz (-b/a, 0)
      var raizTxt = 'Não possui (função constante)';
      if (Math.abs(a) > 1e-6) {
        var rX = -b / a;
        raizTxt = 'x = ' + fmt(rX, 2);
        if (rX >= -5 && rX <= 5) {
          g.appendChild(el('circle', { cx: ax.px(rX), cy: ax.py(0), r: 5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }));
        }
      }
      var y0 = a * x0 + b;
      if (y0 >= -6 && y0 <= 6) {
        g.appendChild(el('line', { x1: ax.px(x0), y1: ax.py(0), x2: ax.px(x0), y2: ax.py(y0), stroke: '#7c3aed', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
        g.appendChild(el('circle', { cx: ax.px(x0), cy: ax.py(y0), r: 5.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.8 }));
      }

      var bStr = b === 0 ? '' : (b > 0 ? ' + ' + fmt(b, 1) : ' − ' + fmt(Math.abs(b), 1));
      var cls = a === 0 ? 'Constante' : (a > 0 ? 'Crescente' : 'Decrescente');
      if (b === 0 && a !== 0) cls += ' (Linear)';
      outEq.innerHTML = 'f(x) = ' + fmt(a, 1) + 'x' + bStr + ' &nbsp;|&nbsp; <strong>f(' + fmt(x0, 1) + ') = ' + fmt(y0, 2) + '</strong>';
      outDet.innerHTML = '• <strong>Tipo:</strong> ' + cls + '<br>• <strong>Raiz:</strong> ' + raizTxt + ' • <strong>Corte Oy:</strong> (0, ' + fmt(b, 1) + ')<br>• <strong>Tabela:</strong> f(−1)=' + fmt(-a + b, 1) + ' | f(0)=' + fmt(b, 1) + ' | f(1)=' + fmt(a + b, 1) + ' | f(2)=' + fmt(2 * a + b, 1);
    }
    [rngA, rngB, rngX].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 3. mod-110-111: Função Quadrática Aplicada */
  function initFuncaoQuad() {
    var svg = byId('svg-l6-funcao-quad');
    if (!svg) return;
    var g = byId('l6fq-cena');
    var modo = 'cercado';
    var rngV = byId('rng-l6fq-v'), lblV = byId('lbl-l6fq-v'), valV = byId('val-l6fq-v');
    var outEq = byId('l6fq-eq'), outDet = byId('l6fq-det');

    function render() {
      var v = Number(rngV.value);
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      if (modo === 'cercado') {
        lblV.innerHTML = 'Largura <strong>x</strong> (m)';
        valV.textContent = fmt(v, 1) + ' m';
        var y = 10 - v, area = v * y;
        var rx0 = 56, ry0 = 136, escR = 14;
        var rw = v * escR, rh = y * escR;
        g.appendChild(el('rect', { x: rx0, y: ry0 - rh / 2, width: rw, height: rh, fill: 'rgba(22,163,74,0.22)', stroke: '#16a34a', 'stroke-width': 2.2 }));
        txt(g, rx0 + rw / 2, ry0 + rh / 2 + 16, fmt(v, 1) + ' m', '#15803d', 10, 800);
        txt(g, rx0 - 6, ry0 + 4, fmt(y, 1) + ' m', '#15803d', 10, 800, 'end');
        txt(g, rx0 + rw / 2, ry0 + 4, fmt(area, 1) + ' m²', '#14532d', 10.5, 800);

        // Mini gráfico da área à direita
        var gx0 = 230, gy0 = 240, gw = 180, gh = 175;
        g.appendChild(el('line', { x1: gx0, y1: gy0, x2: gx0 + gw, y2: gy0, stroke: '#334155', 'stroke-width': 1.5 }));
        g.appendChild(el('line', { x1: gx0, y1: gy0, x2: gx0, y2: gy0 - gh, stroke: '#334155', 'stroke-width': 1.5 }));
        var pC = [];
        for (var xv = 0; xv <= 10; xv += 0.25) {
          pC.push([gx0 + (xv / 10) * gw, gy0 - ((xv * (10 - xv)) / 28) * gh]);
        }
        g.appendChild(el('polyline', { points: pts(pC), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.4 }));
        g.appendChild(el('circle', { cx: gx0 + (v / 10) * gw, cy: gy0 - (area / 28) * gh, r: 5.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.8 }));
        txt(g, gx0 + gw / 2, 48, 'A(x) = −x² + 10x', '#1d4ed8', 11, 800);
        outEq.innerHTML = 'A(' + fmt(v, 1) + ') = <strong>' + fmt(area, 2) + ' m²</strong>';
        outDet.innerHTML = '• Perímetro fixo = 20 m ⇒ lados x e (10 − x).<br>• A área máxima ocorre no quadrado: <strong>x = 5 m ⇒ A = 25 m²</strong>.';
      } else {
        lblV.innerHTML = 'Instante <strong>t</strong> (s)';
        var tCur = (v / 9) * 4;
        valV.textContent = fmt(tCur, 2) + ' s';
        var hCur = -5 * tCur * tCur + 20 * tCur;
        var tx0 = 58, ty0 = 246, tw = 344, th = 190;
        g.appendChild(el('line', { x1: tx0, y1: ty0, x2: tx0 + tw, y2: ty0, stroke: '#334155', 'stroke-width': 1.6 }));
        g.appendChild(el('line', { x1: tx0, y1: ty0, x2: tx0, y2: ty0 - th, stroke: '#334155', 'stroke-width': 1.6 }));
        var pT = [];
        for (var tt = 0; tt <= 4; tt += 0.08) {
          pT.push([tx0 + (tt / 4) * tw, ty0 - ((-5 * tt * tt + 20 * tt) / 22) * th]);
        }
        g.appendChild(el('polyline', { points: pts(pT), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.4 }));
        g.appendChild(el('circle', { cx: tx0 + (tCur / 4) * tw, cy: ty0 - (hCur / 22) * th, r: 6.5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 1.8 }));
        txt(g, 230, 42, 'h(t) = −5t² + 20t  (altura máxima = 20 m em t = 2 s)', '#1d4ed8', 11, 800);
        outEq.innerHTML = 'h(' + fmt(tCur, 2) + ') = <strong>' + fmt(hCur, 2) + ' m</strong>';
        outDet.innerHTML = '• Coeficientes: <strong>a = −5, b = 20, c = 0</strong>.<br>• O projétil volta ao chão em <strong>t = 4 s</strong>.';
      }
    }
    document.querySelectorAll('.btn-l6fq-modo').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-modo');
        document.querySelectorAll('.btn-l6fq-modo').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        render();
      });
    });
    rngV.addEventListener('input', render);
    render();
  }

  /* 4. mod-112-113: Plotador da Parábola por Tabela de Pontos */
  function initGrafQuad() {
    var svg = byId('svg-l6-graf-quad');
    if (!svg) return;
    var g = byId('l6gq-cena');
    var rngA = byId('rng-l6gq-a'), rngB = byId('rng-l6gq-b'), rngC = byId('rng-l6gq-c');
    var valA = byId('val-l6gq-a'), valB = byId('val-l6gq-b'), valC = byId('val-l6gq-c');
    var outEq = byId('l6gq-eq'), outDet = byId('l6gq-det');

    function render() {
      var a = Number(rngA.value);
      if (a === 0) a = 1;
      var b = Number(rngB.value), c = Number(rngC.value);
      valA.textContent = fmt(a, 1); valB.textContent = fmt(b, 0); valC.textContent = fmt(c, 0);
      limpar(g);
      var ax = desenharEixos(g, -5, 5, -6, 6);
      var xV = -b / (2 * a);
      var yV = a * xV * xV + b * xV + c;

      // Eixo de simetria
      if (xV >= -5 && xV <= 5) {
        g.appendChild(el('line', { x1: ax.px(xV), y1: ax.y0, x2: ax.px(xV), y2: ax.y0 + ax.h, stroke: '#7c3aed', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }));
      }
      var p = [];
      for (var x = -5; x <= 5; x += 0.1) {
        var y = a * x * x + b * x + c;
        if (y >= -6.3 && y <= 6.3) p.push([ax.px(x), ax.py(y)]);
      }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.5 }));

      var centro = Math.round(xV);
      var rows = [];
      for (var k = -2; k <= 2; k++) {
        var xv = centro + k;
        var yv = a * xv * xv + b * xv + c;
        rows.push('(' + xv + ', ' + fmt(yv, 1) + ')');
        if (xv >= -5 && xv <= 5 && yv >= -6 && yv <= 6) {
          g.appendChild(el('circle', { cx: ax.px(xv), cy: ax.py(yv), r: 4.5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.5 }));
        }
      }
      if (xV >= -5 && xV <= 5 && yV >= -6 && yV <= 6) {
        g.appendChild(el('circle', { cx: ax.px(xV), cy: ax.py(yV), r: 5.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.8 }));
      }
      outEq.innerHTML = 'y = ' + fmt(a, 1) + 'x² ' + (b >= 0 ? '+ ' : '− ') + Math.abs(b) + 'x ' + (c >= 0 ? '+ ' : '− ') + Math.abs(c);
      outDet.innerHTML = '• <strong>Vértice:</strong> V(' + fmt(xV, 2) + ', ' + fmt(yV, 2) + ') • Eixo x = ' + fmt(xV, 2) + '<br>• <strong>5 pontos da tabela:</strong> ' + rows.join(' • ');
    }
    [rngA, rngB, rngC].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  /* 5. mod-114: Concavidade & Abertura */
  function initConcavidade() {
    var svg = byId('svg-l6-concavidade');
    if (!svg) return;
    var g = byId('l6cn-cena');
    var rngA = byId('rng-l6cn-a'), rngC = byId('rng-l6cn-c'), chkRef = byId('chk-l6cn-ref');
    var valA = byId('val-l6cn-a'), valC = byId('val-l6cn-c');
    var outEq = byId('l6cn-eq'), outDet = byId('l6cn-det');

    function render() {
      var a = Number(rngA.value), c = Number(rngC.value);
      valA.textContent = fmt(a, 2); valC.textContent = fmt(c, 1);
      limpar(g);
      var ax = desenharEixos(g, -4, 4, -5, 5);
      if (chkRef.checked) {
        var pref = [];
        for (var xr = -2.4; xr <= 2.4; xr += 0.1) pref.push([ax.px(xr), ax.py(xr * xr)]);
        g.appendChild(el('polyline', { points: pts(pref), fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }));
      }
      var cor = Math.abs(a) < 0.01 ? '#dc2626' : (a > 0 ? '#2563eb' : '#7c3aed');
      var p = [];
      for (var x = -4; x <= 4; x += 0.08) {
        var y = a * x * x + c;
        if (y >= -5.2 && y <= 5.2) p.push([ax.px(x), ax.py(y)]);
      }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: cor, 'stroke-width': 2.8 }));
      g.appendChild(el('circle', { cx: ax.px(0), cy: ax.py(c), r: 5, fill: cor, stroke: '#fff', 'stroke-width': 1.6 }));

      if (Math.abs(a) < 0.01) {
        outEq.innerHTML = '<strong style="color:var(--red);">a = 0 → Reta horizontal y = ' + fmt(c, 1) + '</strong>';
        outDet.innerHTML = '• NÃO é função do 2º grau porque o termo x² foi anulado!';
      } else {
        var ab = Math.abs(a) > 1 ? 'Mais fechada que y = x²' : (Math.abs(a) < 1 ? 'Mais aberta que y = x²' : 'Mesma abertura de y = x²');
        outEq.innerHTML = 'y = ' + fmt(a, 2) + 'x² ' + (c >= 0 ? '+ ' : '− ') + fmt(Math.abs(c), 1);
        outDet.innerHTML = '• <strong>Concavidade:</strong> ' + (a > 0 ? 'PARA CIMA (mínimo)' : 'PARA BAIXO (máximo)') + '<br>• <strong>Abertura:</strong> ' + ab + ' (|a| = ' + fmt(Math.abs(a), 2) + ').';
      }
    }
    [rngA, rngC].forEach(function (r) { r.addEventListener('input', render); });
    chkRef.addEventListener('change', render);
    render();
  }

  /* 6. mod-119-120: Revisão — Os 5 Pilares da Parábola */
  function initRevisaoQuad() {
    var svg = byId('svg-l6-revisao-quad');
    if (!svg) return;
    var g = byId('l6rq-cena');
    var rngA = byId('rng-l6rq-a'), rngB = byId('rng-l6rq-b'), rngC = byId('rng-l6rq-c');
    var valA = byId('val-l6rq-a'), valB = byId('val-l6rq-b'), valC = byId('val-l6rq-c');
    var outEq = byId('l6rq-eq'), outDet = byId('l6rq-det');

    function render() {
      var a = Number(rngA.value); if (a === 0) a = 1;
      var b = Number(rngB.value), c = Number(rngC.value);
      valA.textContent = fmt(a, 0); valB.textContent = fmt(b, 0); valC.textContent = fmt(c, 0);
      limpar(g);
      var ax = desenharEixos(g, -5, 5, -6, 6);
      var delta = b * b - 4 * a * c;
      var xV = -b / (2 * a);
      var yV = -delta / (4 * a);

      if (xV >= -5 && xV <= 5) {
        g.appendChild(el('line', { x1: ax.px(xV), y1: ax.y0, x2: ax.px(xV), y2: ax.y0 + ax.h, stroke: '#94a3b8', 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }));
      }
      var p = [];
      for (var x = -5; x <= 5; x += 0.08) {
        var y = a * x * x + b * x + c;
        if (y >= -6.3 && y <= 6.3) p.push([ax.px(x), ax.py(y)]);
      }
      if (p.length > 1) g.appendChild(el('polyline', { points: pts(p), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.6 }));

      if (c >= -6 && c <= 6) g.appendChild(el('circle', { cx: ax.px(0), cy: ax.py(c), r: 4.5, fill: '#d97706', stroke: '#fff', 'stroke-width': 1.5 }));
      if (xV >= -5 && xV <= 5 && yV >= -6 && yV <= 6) g.appendChild(el('circle', { cx: ax.px(xV), cy: ax.py(yV), r: 5.5, fill: '#7c3aed', stroke: '#fff', 'stroke-width': 1.8 }));

      var zTxt = 'Nenhuma raiz real (Δ < 0)';
      if (delta >= 0) {
        var r1 = (-b - Math.sqrt(delta)) / (2 * a);
        var r2 = (-b + Math.sqrt(delta)) / (2 * a);
        if (r1 >= -5 && r1 <= 5) g.appendChild(el('circle', { cx: ax.px(r1), cy: ax.py(0), r: 5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.6 }));
        if (r2 >= -5 && r2 <= 5) g.appendChild(el('circle', { cx: ax.px(r2), cy: ax.py(0), r: 5, fill: '#16a34a', stroke: '#fff', 'stroke-width': 1.6 }));
        zTxt = delta === 0 ? ('Raiz dupla x = ' + fmt(r1, 2)) : (fmt(Math.min(r1, r2), 2) + ' e ' + fmt(Math.max(r1, r2), 2));
      }
      outEq.innerHTML = 'Δ = ' + fmt(delta, 0) + ' &nbsp;|&nbsp; V(' + fmt(xV, 2) + ', ' + fmt(yV, 2) + ')';
      outDet.innerHTML =
        '1. <strong>Concavidade:</strong> ' + (a > 0 ? 'para cima' : 'para baixo') + '<br>' +
        '2. <strong>Zeros:</strong> ' + zTxt + '<br>' +
        '3. <strong>Vértice:</strong> V(' + fmt(xV, 2) + ', ' + fmt(yV, 2) + ') • <strong>Corte Oy:</strong> (0, ' + c + ')<br>' +
        '4. <strong>Imagem:</strong> ' + (a > 0 ? ('y ≥ ' + fmt(yV, 2)) : ('y ≤ ' + fmt(yV, 2)));
    }
    document.querySelectorAll('.btn-l6rq-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngA.value = btn.getAttribute('data-a');
        rngB.value = btn.getAttribute('data-b');
        rngC.value = btn.getAttribute('data-c');
        render();
      });
    });
    [rngA, rngB, rngC].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFuncaoIntro();
    initFuncao1Grau();
    initFuncaoQuad();
    initGrafQuad();
    initConcavidade();
    initRevisaoQuad();
  });
})();
