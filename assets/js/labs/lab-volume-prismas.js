/* =========================================================================
   CMAT — Laboratório Interativo: Volume dos Prismas (Mód. 176–177)
   3 Bases: Bloco Retangular, Prisma Triangular Equilátero, Prisma Hexagonal Regular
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
    var svg = byId('svg-volume-prismas');
    if (!svg) return;

    var gCena = byId('pri-cena');
    var btnsTipo = document.querySelectorAll('.btn-pri-tipo');
    var btnsUni = document.querySelectorAll('.btn-pri-uni');
    var ctrlRet = byId('pri-ctrl-ret');
    var ctrlReg = byId('pri-ctrl-reg');
    var rngA = byId('rng-pri-a');
    var rngB = byId('rng-pri-b');
    var rngL = byId('rng-pri-l');
    var rngH = byId('rng-pri-h');
    var valA = byId('val-pri-a');
    var valB = byId('val-pri-b');
    var valL = byId('val-pri-l');
    var valH = byId('val-pri-h');
    var outEq = byId('pri-eq');
    var outDet = byId('pri-detalhes');

    var tipo = 'retangular';
    var uni = 'm';

    function desenharFundoGrade() {
      gCena.appendChild(elSvg('rect', { x: 26, y: 22, width: 408, height: 312, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = 56; gx < 434; gx += 30) {
        gCena.appendChild(elSvg('line', { x1: gx, y1: 22, x2: gx, y2: 334, stroke: '#e2e8f0', 'stroke-width': 0.85 }));
      }
      for (var gy = 52; gy < 334; gy += 30) {
        gCena.appendChild(elSvg('line', { x1: 26, y1: gy, x2: 434, y2: gy, stroke: '#e2e8f0', 'stroke-width': 0.85 }));
      }
    }

    // Projeção axonométrica (x para direita/baixo, y para trás/direita-cima, z vertical para cima)
    function proj(x, y, z, ox, oy, sx) {
      var u = sx || 24;
      var angX = 0.42; // ~24 graus
      var angY = 0.58; // ~33 graus
      return [
        ox + (x * Math.cos(angX) + y * Math.cos(angY)) * u,
        oy + (x * Math.sin(angX) - y * Math.sin(angY)) * u - z * u
      ];
    }

    function ptsStr(arr) {
      return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    }

    function render() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var l = parseInt(rngL.value, 10);
      var h = parseInt(rngH.value, 10);

      valA.textContent = a + ' ' + uni;
      valB.textContent = b + ' ' + uni;
      valL.textContent = l + ' ' + uni;
      valH.textContent = h + ' ' + uni;

      limpar(gCena);
      desenharFundoGrade();

      var ab = 0;
      var vol = 0;
      var areaTotal = 0;
      var formulaAbHtml = '';
      var exactVolHtml = '';

      if (tipo === 'retangular') {
        ab = a * b;
        vol = ab * h;
        areaTotal = 2 * (a * b + a * h + b * h);
        formulaAbHtml = a + ' · ' + b + ' = <strong>' + ab + ' ' + uni + '<sup>2</sup></strong>';
        exactVolHtml = '<strong>' + vol + ' ' + uni + '<sup>3</sup></strong>';

        // Escala automática para caber confortavelmente
        var sc = Math.min(28, 175 / Math.max(a + b * 0.8, h * 1.15, 5));
        var ox = 115, oy = 250;
        var p000 = proj(0, 0, 0, ox, oy, sc);
        var pA00 = proj(a, 0, 0, ox, oy, sc);
        var pAB0 = proj(a, b, 0, ox, oy, sc);
        var p0B0 = proj(0, b, 0, ox, oy, sc);
        var p00H = proj(0, 0, h, ox, oy, sc);
        var pA0H = proj(a, 0, h, ox, oy, sc);
        var pABH = proj(a, b, h, ox, oy, sc);
        var p0BH = proj(0, b, h, ox, oy, sc);

        // Arestas ocultas traseiras
        [p0B0, p000, p0B0, pAB0, p0B0, p0BH].forEach(function (_, idx, arr) {
          if (idx % 2 === 0) {
            gCena.appendChild(elSvg('line', {
              x1: arr[idx][0], y1: arr[idx][1], x2: arr[idx + 1][0], y2: arr[idx + 1][1],
              stroke: '#94a3b8', 'stroke-width': 1.2, 'stroke-dasharray': '4 3'
            }));
          }
        });

        // Faces visíveis: frente esquerda (x=0..a, y=0), direita (x=a, y=0..b), topo (z=h)
        gCena.appendChild(elSvg('polygon', { points: ptsStr([p000, pA00, pA0H, p00H]), fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 1.8 }));
        gCena.appendChild(elSvg('polygon', { points: ptsStr([pA00, pAB0, pABH, pA0H]), fill: 'rgba(124,58,237,0.2)', stroke: '#6d28d9', 'stroke-width': 1.8 }));
        gCena.appendChild(elSvg('polygon', { points: ptsStr([p00H, pA0H, pABH, p0BH]), fill: 'rgba(219,234,254,0.85)', stroke: '#1d4ed8', 'stroke-width': 1.9 }));

        // Divisões de camadas horizontais (1..h-1) e grades unitárias na face frontal/topo
        for (var k = 1; k < h; k++) {
          var q1 = proj(0, 0, k, ox, oy, sc), q2 = proj(a, 0, k, ox, oy, sc), q3 = proj(a, b, k, ox, oy, sc);
          gCena.appendChild(elSvg('line', { x1: q1[0], y1: q1[1], x2: q2[0], y2: q2[1], stroke: '#7c3aed', 'stroke-width': 1.1, 'stroke-dasharray': '3 2' }));
          gCena.appendChild(elSvg('line', { x1: q2[0], y1: q2[1], x2: q3[0], y2: q3[1], stroke: '#7c3aed', 'stroke-width': 1.1, 'stroke-dasharray': '3 2' }));
        }
        for (var ix = 1; ix < a; ix++) {
          var t1 = proj(ix, 0, h, ox, oy, sc), t2 = proj(ix, b, h, ox, oy, sc);
          gCena.appendChild(elSvg('line', { x1: t1[0], y1: t1[1], x2: t2[0], y2: t2[1], stroke: '#93c5fd', 'stroke-width': 1 }));
        }
        for (var iy = 1; iy < b; iy++) {
          var s1 = proj(0, iy, h, ox, oy, sc), s2 = proj(a, iy, h, ox, oy, sc);
          gCena.appendChild(elSvg('line', { x1: s1[0], y1: s1[1], x2: s2[0], y2: s2[1], stroke: '#93c5fd', 'stroke-width': 1 }));
        }

        // Cotas
        txtSvg(gCena, (p000[0] + pA00[0]) / 2 - 8, (p000[1] + pA00[1]) / 2 + 16, 'a = ' + a + ' ' + uni, '#1d4ed8', 10.5, 800);
        txtSvg(gCena, (pA00[0] + pAB0[0]) / 2 + 12, (pA00[1] + pAB0[1]) / 2 + 14, 'b = ' + b + ' ' + uni, '#15803d', 10.5, 800, 'start');
        txtSvg(gCena, pAB0[0] + 10, (pAB0[1] + pABH[1]) / 2 + 4, 'h = ' + h + ' ' + uni, '#6d28d9', 10.5, 800, 'start');
      } else {
        // Prisma regular (n=3 triangular equilátero, n=6 hexagonal)
        var n = tipo === 'triangular' ? 3 : 6;
        var R_pol = l / (2 * Math.sin(Math.PI / n));
        var abExato = tipo === 'triangular' ? (l * l * Math.sqrt(3)) / 4 : (3 * l * l * Math.sqrt(3)) / 2;
        ab = abExato;
        vol = ab * h;
        areaTotal = 2 * ab + n * l * h;

        if (tipo === 'triangular') {
          formulaAbHtml = '(' + l + '<sup>2</sup>√3)/4 ≈ <strong>' + fmt(ab, 2) + ' ' + uni + '<sup>2</sup></strong>';
          exactVolHtml = '<strong>' + fmt((l * l * h) / 4, 2) + '√3</strong> ≈ <strong>' + fmt(vol, 2) + ' ' + uni + '<sup>3</sup></strong>';
        } else {
          formulaAbHtml = '(3·' + l + '<sup>2</sup>√3)/2 ≈ <strong>' + fmt(ab, 2) + ' ' + uni + '<sup>2</sup></strong>';
          exactVolHtml = '<strong>' + fmt((3 * l * l * h) / 2, 2) + '√3</strong> ≈ <strong>' + fmt(vol, 2) + ' ' + uni + '<sup>3</sup></strong>';
        }

        var cx = 230, cyBase = 262;
        var rx = Math.min(98, Math.max(58, l * 13));
        var ry = rx * 0.42;
        var hPx = Math.min(148, h * 24);
        var cyTopo = cyBase - hPx;

        var basePts = [], topoPts = [];
        for (var k = 0; k < n; k++) {
          var th = (n === 3 ? Math.PI / 6 : 0) + k * ((2 * Math.PI) / n);
          basePts.push([cx + rx * Math.cos(th), cyBase + ry * Math.sin(th)]);
          topoPts.push([cx + rx * Math.cos(th), cyTopo + ry * Math.sin(th)]);
        }

        // Desenhar arestas da base tracejadas nas partes de trás e faces laterais frontais
        gCena.appendChild(elSvg('polygon', { points: ptsStr(basePts), fill: 'rgba(37,99,235,0.12)', stroke: '#64748b', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }));

        // Faces laterais ordenadas pelo centro y (pintor simples: menores y atrás, maiores y na frente)
        var faces = [];
        for (var f = 0; f < n; f++) {
          var nx = (f + 1) % n;
          var yMed = (basePts[f][1] + basePts[nx][1]) / 2;
          faces.push({ f: f, nx: nx, yMed: yMed });
        }
        faces.sort(function (u, v) { return u.yMed - v.yMed; });
        faces.forEach(function (item) {
          var p1 = basePts[item.f], p2 = basePts[item.nx], p3 = topoPts[item.nx], p4 = topoPts[item.f];
          var frente = item.yMed >= cyBase - 2;
          gCena.appendChild(elSvg('polygon', {
            points: ptsStr([p1, p2, p3, p4]),
            fill: frente ? 'rgba(37,99,235,0.22)' : 'rgba(148,163,184,0.14)',
            stroke: frente ? '#2563eb' : '#94a3b8',
            'stroke-width': frente ? 1.8 : 1.1,
            'stroke-dasharray': frente ? 'none' : '4 3'
          }));
          if (frente) {
            for (var c = 1; c < h; c++) {
              var frac = c / h;
              var cy1 = p1[1] - frac * hPx, cy2 = p2[1] - frac * hPx;
              gCena.appendChild(elSvg('line', { x1: p1[0], y1: cy1, x2: p2[0], y2: cy2, stroke: '#7c3aed', 'stroke-width': 1.1, 'stroke-dasharray': '3 2' }));
            }
          }
        });

        gCena.appendChild(elSvg('polygon', { points: ptsStr(topoPts), fill: 'rgba(219,234,254,0.88)', stroke: '#1d4ed8', 'stroke-width': 2 }));
        txtSvg(gCena, cx, cyBase + ry + 22, 'Lado da base: ℓ = ' + l + ' ' + uni, '#1d4ed8', 10.5, 800);
        txtSvg(gCena, cx + rx + 14, (cyBase + cyTopo) / 2 + 4, 'h = ' + h + ' ' + uni, '#6d28d9', 10.5, 800, 'start');
      }

      // Conversão automática para Litros
      var litros = uni === 'm' ? vol * 1000 : vol / 1000;
      var ml = litros * 1000;

      outEq.innerHTML = '<span class="m-var">V</span> = <span class="m-var">A</span><sub>base</sub> · <span class="m-var">h</span> = ' + exactVolHtml;
      outDet.innerHTML =
        '<div>• <strong>Área da base (<span class="m-var">A</span><sub>base</sub>):</strong> ' + formulaAbHtml + '.</div>' +
        '<div>• <strong>Área total da superfície:</strong> ≈ ' + fmt(areaTotal, 2) + ' ' + uni + '<sup>2</sup>.</div>' +
        '<div>• <strong>Capacidade:</strong> <strong style="color:var(--green);">' + fmt(litros, 2) + ' L</strong> (' + fmt(ml, 0) + ' mL).</div>';
    }

    btnsTipo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tipo = btn.getAttribute('data-tipo');
        btnsTipo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        ctrlRet.style.display = tipo === 'retangular' ? 'block' : 'none';
        ctrlReg.style.display = tipo !== 'retangular' ? 'block' : 'none';
        render();
      });
    });

    btnsUni.forEach(function (btn) {
      btn.addEventListener('click', function () {
        uni = btn.getAttribute('data-uni');
        btnsUni.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        render();
      });
    });

    [rngA, rngB, rngL, rngH].forEach(function (r) { if (r) r.addEventListener('input', render); });
    render();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
