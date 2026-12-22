/* =========================================================================
   CMAT — Laboratório Interativo: Área do Trapézio & Tronco de Pirâmide (Mód. 171)
   2 Modos: 1) Explorador de Trapézios (B, b, h, s)  2) Planificação de Tronco / Cachepô
   Livro 9 • Grupo 12 • Prof. Pedro Ivo Brasil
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
    var casas = typeof c === 'number' ? c : 2;
    return Number(n).toFixed(casas).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }
  function txtSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function iniciar() {
    var svg = byId('svg-area-trapezio');
    if (!svg) return;

    var gCena = byId('trap-cena');
    var btnsModo = document.querySelectorAll('.btn-trap-modo');
    var pM1 = byId('trap-painel-m1');
    var pM2 = byId('trap-painel-m2');
    var outEq = byId('trap-eq');
    var outDet = byId('trap-detalhes');
    var legBox = byId('trap-legenda');

    var modo = 'trapezio';

    // Controles Modo 1
    var rngB = byId('rng-trap-B');
    var rngb = byId('rng-trap-b');
    var rngH = byId('rng-trap-h');
    var rngS = byId('rng-trap-s');
    var valB = byId('val-trap-B');
    var valb = byId('val-trap-b');
    var valH = byId('val-trap-h');
    var valS = byId('val-trap-s');

    // Controles Modo 2
    var rngA = byId('rng-trc-A');
    var rnga = byId('rng-trc-a');
    var rngTh = byId('rng-trc-h');
    var chkAberto = byId('chk-trc-aberto');
    var valA = byId('val-trc-A');
    var vala = byId('val-trc-a');
    var valTh = byId('val-trc-h');

    function desenharMalha() {
      var x0 = 40, y0 = 26, w = 380, h = 252;
      gCena.appendChild(elSvg('rect', { x: x0, y: y0, width: w, height: h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = 0; gx <= 14; gx++) {
        var xx = x0 + (gx / 14) * w;
        gCena.appendChild(elSvg('line', {
          x1: xx, y1: y0, x2: xx, y2: y0 + h,
          stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.4 : 0.9
        }));
      }
      for (var gy = 0; gy <= 9; gy++) {
        var yy = y0 + (gy / 9) * h;
        gCena.appendChild(elSvg('line', {
          x1: x0, y1: yy, x2: x0 + w, y2: yy,
          stroke: gy === 9 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 9 ? 1.4 : 0.9
        }));
      }
      return { x0: x0, y0: y0, w: w, h: h };
    }

    function renderTrapezio() {
      var B = parseInt(rngB.value, 10);
      var b = parseInt(rngb.value, 10);
      if (b >= B) {
        b = Math.max(2, B - 1);
        rngb.value = String(b);
      }
      var h = parseInt(rngH.value, 10);
      var sMax = B - b;
      rngS.max = String(Math.max(1, sMax + 2));
      var s = parseFloat(rngS.value);
      if (s > sMax + 2) {
        s = sMax;
        rngS.value = String(s);
      }

      valB.textContent = B + ' u';
      valb.textContent = b + ' u';
      valH.textContent = h + ' u';
      valS.textContent = fmt(s, 1) + ' u';

      limpar(gCena);
      var cfg = desenharMalha();
      var xMax = Math.max(14, B + 2);
      var xStart = (xMax - B) / 2;
      var yBase = 1.2;
      function px(x) { return cfg.x0 + (x / xMax) * cfg.w; }
      function py(y) { return cfg.y0 + cfg.h - (y / 9) * cfg.h; }

      var p0 = [xStart, yBase];
      var p1 = [xStart + B, yBase];
      var p2 = [xStart + s + b, yBase + h];
      var p3 = [xStart + s, yBase + h];

      // Trapézio
      gCena.appendChild(elSvg('polygon', {
        points: [p0, p1, p2, p3].map(function (p) { return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1); }).join(' '),
        fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2.4
      }));

      // Base média (M = (B + b)/2)
      var bmX1 = (p0[0] + p3[0]) / 2;
      var bmX2 = (p1[0] + p2[0]) / 2;
      var bmY = yBase + h / 2;
      var M = (B + b) / 2;
      gCena.appendChild(elSvg('line', {
        x1: px(bmX1), y1: py(bmY), x2: px(bmX2), y2: py(bmY),
        stroke: '#7c3aed', 'stroke-width': 2, 'stroke-dasharray': '5 3'
      }));
      txtSvg(gCena, px((bmX1 + bmX2) / 2), py(bmY) - 6, 'M = ' + fmt(M, 1), '#6d28d9', 10.5, 800);

      // Altura perpendicular h
      var hx = xStart + s;
      if (s > B) {
        gCena.appendChild(elSvg('line', {
          x1: px(p1[0]), y1: py(yBase), x2: px(hx), y2: py(yBase),
          stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '3 3'
        }));
      }
      gCena.appendChild(elSvg('line', {
        x1: px(hx), y1: py(yBase), x2: px(hx), y2: py(yBase + h),
        stroke: '#dc2626', 'stroke-width': 2.1, 'stroke-dasharray': '4 3'
      }));
      gCena.appendChild(elSvg('rect', {
        x: px(hx), y: py(yBase) - 9, width: 9, height: 9,
        fill: 'none', stroke: '#dc2626', 'stroke-width': 1.3
      }));
      txtSvg(gCena, px(hx) - 8, py(yBase + h / 2) + 4, 'h = ' + h, '#dc2626', 10.5, 800, 'end');

      // Cotas B e b
      txtSvg(gCena, px(xStart + B / 2), py(yBase) + 18, 'B = ' + B + ' u', '#1d4ed8', 11, 800);
      txtSvg(gCena, px(xStart + s + b / 2), py(yBase + h) - 8, 'b = ' + b + ' u', '#1d4ed8', 11, 800);

      var lEsq = Math.hypot(s, h);
      var lDir = Math.hypot(B - (s + b), h);
      var area = ((B + b) * h) / 2;
      var tipo = 'Escaleno';
      if (Math.abs(s) < 0.05 || Math.abs(B - (s + b)) < 0.05) tipo = 'Retângulo';
      else if (Math.abs(lEsq - lDir) < 0.08) tipo = 'Isósceles';

      outEq.innerHTML = '<span class="m-var">A</span> = <span class="frac"><span class="num">(' + B + ' + ' + b + ') · ' + h + '</span><span class="den">2</span></span> = <strong>' + fmt(area, 1) + ' u<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Classificação:</strong> Trapézio <strong>' + tipo + '</strong>.</div>' +
        '<div>• <strong>Base média (M):</strong> (' + B + ' + ' + b + ') / 2 = <strong>' + fmt(M, 1) + ' u</strong> (A = M · h = ' + fmt(area, 1) + ' u<sup>2</sup>).</div>' +
        '<div>• <strong>Lados não paralelos:</strong> ' + fmt(lEsq, 2) + ' u e ' + fmt(lDir, 2) + ' u (não substituem h!).</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Trapézio (bases B e b)</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Base média M</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Altura perpendicular h</span>';
    }

    function renderTronco() {
      var A = parseInt(rngA.value, 10);
      var a = parseInt(rnga.value, 10);
      if (a >= A) {
        a = Math.max(4, A - 2);
        rnga.value = String(a);
      }
      var h = parseInt(rngTh.value, 10);
      var aberto = chkAberto.checked;

      valA.textContent = A + ' cm';
      vala.textContent = a + ' cm';
      valTh.textContent = h + ' cm';

      limpar(gCena);
      gCena.appendChild(elSvg('rect', { x: 24, y: 20, width: 412, height: 274, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var totalLarg = a + 2 * h + A + 6;
      var totalAlt = a + 2 * h + 4;
      var esc = Math.min(360 / totalLarg, 224 / totalAlt);
      var xC = 24 + (aberto ? 185 : 138);
      var yC = 152;
      var sa = a * esc;
      var sA = A * esc;
      var sh = h * esc;
      var halfA = sa / 2;
      var halfBig = sA / 2;

      // Base menor (quadrado central I)
      gCena.appendChild(elSvg('rect', {
        x: xC - halfA, y: yC - halfA, width: sa, height: sa,
        fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2
      }));
      txtSvg(gCena, xC, yC + 4, 'I', '#15803d', 11, 800);

      // 4 faces trapezoidais (II)
      var faces = [
        [[xC - halfBig, yC - halfA - sh], [xC + halfBig, yC - halfA - sh], [xC + halfA, yC - halfA], [xC - halfA, yC - halfA]],
        [[xC - halfA, yC + halfA], [xC + halfA, yC + halfA], [xC + halfBig, yC + halfA + sh], [xC - halfBig, yC + halfA + sh]],
        [[xC - halfA - sh, yC - halfBig], [xC - halfA, yC - halfA], [xC - halfA, yC + halfA], [xC - halfA - sh, yC + halfBig]],
        [[xC + halfA, yC - halfA], [xC + halfA + sh, yC - halfBig], [xC + halfA + sh, yC + halfBig], [xC + halfA, yC + halfA]]
      ];
      faces.forEach(function (pts, idx) {
        gCena.appendChild(elSvg('polygon', {
          points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '),
          fill: '#ede9fe', stroke: '#7c3aed', 'stroke-width': 1.8
        }));
        var mx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4;
        var my = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4;
        txtSvg(gCena, mx, my + 4, 'II', '#6d28d9', 10, 800);
        if (idx === 0) {
          txtSvg(gCena, xC, yC - halfA - sh - 7, 'B = ' + A + ' cm', '#6d28d9', 10, 800);
        }
      });

      // Cota do apótema h na face inferior
      gCena.appendChild(elSvg('line', {
        x1: xC, y1: yC + halfA, x2: xC, y2: yC + halfA + sh,
        stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '3 2'
      }));
      txtSvg(gCena, xC + 10, yC + halfA + sh / 2 + 4, 'h=' + h, '#dc2626', 9.5, 800, 'start');

      // Base maior (III) à direita se fechado
      var xIII = xC + halfA + sh + 16;
      if (xIII + sA <= 426) {
        gCena.appendChild(elSvg('rect', {
          x: xIII, y: yC - halfBig, width: sA, height: sA,
          fill: aberto ? 'none' : '#fef3c7',
          stroke: '#d97706', 'stroke-width': aberto ? 1.6 : 2,
          'stroke-dasharray': aberto ? '5 4' : 'none'
        }));
        txtSvg(gCena, xIII + halfBig, yC + 4, aberto ? 'aberto' : 'III', '#b45309', 10, 800);
      }

      var areaBaseMin = a * a;
      var areaFace = ((A + a) * h) / 2;
      var areaLat = 4 * areaFace;
      var areaTampa = aberto ? 0 : A * A;
      var areaTotal = areaBaseMin + areaLat + areaTampa;

      outEq.innerHTML = '<span class="m-var">A</span><sub>total</sub> = ' + fmt(areaTotal, 0) + ' cm<sup>2</sup>';
      outDet.innerHTML =
        '<div>• <strong>Base menor (I):</strong> ' + a + ' × ' + a + ' = <strong>' + fmt(areaBaseMin, 0) + ' cm<sup>2</sup></strong></div>' +
        '<div>• <strong>1 face lateral (trapézio II):</strong> ((' + A + ' + ' + a + ') · ' + h + ') / 2 = <strong>' + fmt(areaFace, 1) + ' cm<sup>2</sup></strong></div>' +
        '<div>• <strong>4 faces laterais:</strong> 4 · ' + fmt(areaFace, 1) + ' = <strong>' + fmt(areaLat, 1) + ' cm<sup>2</sup></strong></div>' +
        '<div>• <strong>Base maior (III):</strong> ' + (aberto ? '<em>Sem tampa (aberto)</em>' : (A + ' × ' + A + ' = <strong>' + fmt(areaTampa, 0) + ' cm<sup>2</sup></strong>')) + '</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Base menor (I)</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 4 trapézios laterais (II)</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#d97706;"></span> Base maior (III)</span>';
    }

    function atualizar() {
      if (modo === 'trapezio') renderTrapezio();
      else renderTronco();
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-modo') || 'trapezio';
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pM1.style.display = modo === 'trapezio' ? '' : 'none';
        pM2.style.display = modo === 'tronco' ? '' : 'none';
        atualizar();
      });
    });

    document.querySelectorAll('.btn-trap-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var B = parseInt(rngB.value, 10);
        var b = parseInt(rngb.value, 10);
        if (b >= B) { b = B - 2; rngb.value = String(b); }
        var tipo = btn.getAttribute('data-tipo');
        if (tipo === 'isosceles') rngS.value = String((B - b) / 2);
        else if (tipo === 'retangulo') rngS.value = '0';
        else rngS.value = '1';
        renderTrapezio();
      });
    });

    [rngB, rngb, rngH, rngS, rngA, rnga, rngTh].forEach(function (r) {
      r.addEventListener('input', atualizar);
    });
    chkAberto.addEventListener('change', atualizar);

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
