/* =========================================================================
   CMAT — Laboratório Interativo: Área dos Polígonos Regulares (Mód. 173)
   Decomposição em n triângulos, cálculo do apótema via tg e convergência ao círculo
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

  var NOMES_POL = {
    3: 'Triângulo equilátero',
    4: 'Quadrado',
    5: 'Pentágono regular',
    6: 'Hexágono regular',
    7: 'Heptágono regular',
    8: 'Octógono regular',
    9: 'Eneágono regular',
    10: 'Decágono regular',
    11: 'Undecágono regular',
    12: 'Dodecágono regular'
  };

  function iniciar() {
    var svg = byId('svg-poligonos-regulares');
    if (!svg) return;

    var gCena = byId('pol-cena');
    var rngN = byId('rng-pol-n');
    var rngL = byId('rng-pol-l');
    var valN = byId('val-pol-n');
    var valL = byId('val-pol-l');
    var chkTri = byId('chk-pol-tri');
    var chkApo = byId('chk-pol-apo');
    var chkCirc = byId('chk-pol-circ');
    var outEq = byId('pol-eq');
    var outDet = byId('pol-detalhes');
    var btnsPreset = document.querySelectorAll('.btn-pol-preset');

    function render() {
      var n = parseInt(rngN.value, 10);
      var l = parseFloat(rngL.value);
      var showTri = chkTri.checked;
      var showApo = chkApo.checked;
      var showCirc = chkCirc.checked;

      valN.textContent = n + ' lados';
      valL.textContent = fmt(l, 1) + ' cm';

      // Cálculos matemáticos rigorosos
      var angCentro = 360 / n;
      var alpha = 180 / n;
      var alphaRad = (alpha * Math.PI) / 180;
      var apo = (l / 2) / Math.tan(alphaRad);
      var R = (l / 2) / Math.sin(alphaRad);
      var perim = n * l;
      var semiP = perim / 2;
      var areaPol = semiP * apo;
      var areaCirc = Math.PI * R * R;
      var razaoPct = (areaPol / areaCirc) * 100;

      limpar(gCena);

      // Malha cartesiana centrada em (230, 194) com escala proporcional a R (normalizada para caber bem)
      var cx = 230, cy = 194;
      var pxRaio = 132;
      var scale = pxRaio / R; // px por cm

      // Fundo da malha quadriculada com ticks em cm
      var x0 = 42, y0 = 24, w = 376, h = 332;
      gCena.appendChild(elSvg('rect', { x: x0, y: y0, width: w, height: h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var passoCm = R > 12 ? 4 : (R > 6 ? 2 : 1);
      var maxCmX = Math.floor((w / 2) / scale);
      var maxCmY = Math.floor((h / 2) / scale);

      for (var gx = -maxCmX; gx <= maxCmX; gx += passoCm) {
        var sx = cx + gx * scale;
        if (sx < x0 || sx > x0 + w) continue;
        gCena.appendChild(elSvg('line', {
          x1: sx, y1: y0, x2: sx, y2: y0 + h,
          stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.3 : 0.85
        }));
        if (gx !== 0) {
          gCena.appendChild(elSvg('line', { x1: sx, y1: cy - 3, x2: sx, y2: cy + 3, stroke: '#475569', 'stroke-width': 1 }));
          txtSvg(gCena, sx, cy + 12, String(gx).replace('-', '−'), '#64748b', 8.2, 600);
        }
      }
      for (var gy = -maxCmY; gy <= maxCmY; gy += passoCm) {
        var sy = cy - gy * scale;
        if (sy < y0 || sy > y0 + h) continue;
        gCena.appendChild(elSvg('line', {
          x1: x0, y1: sy, x2: x0 + w, y2: sy,
          stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.3 : 0.85
        }));
        if (gy !== 0) {
          gCena.appendChild(elSvg('line', { x1: cx - 3, y1: sy, x2: cx + 3, y2: sy, stroke: '#475569', 'stroke-width': 1 }));
          txtSvg(gCena, cx - 6, sy + 3, String(gy).replace('-', '−'), '#64748b', 8.2, 600, 'end');
        }
      }

      // Circunferência circunscrita
      if (showCirc) {
        gCena.appendChild(elSvg('circle', {
          cx: cx, cy: cy, r: pxRaio,
          fill: 'rgba(22,163,74,0.06)', stroke: '#16a34a', 'stroke-width': 1.6, 'stroke-dasharray': '5 4'
        }));
      }

      // Vértices do polígono (colocar um lado na base horizontal inferior para visualizar o apótema na vertical!)
      var verts = [];
      var angBase = Math.PI / 2 - alphaRad; // primeiro vértice à direita da base inferior
      for (var k = 0; k < n; k++) {
        var th = angBase - k * ((2 * Math.PI) / n);
        verts.push([cx + pxRaio * Math.cos(th), cy + pxRaio * Math.sin(th)]);
      }

      var ptsPol = verts.map(function (v) { return v[0].toFixed(1) + ',' + v[1].toFixed(1); }).join(' ');
      gCena.appendChild(elSvg('polygon', {
        points: ptsPol, fill: 'rgba(37,99,235,0.16)', stroke: '#2563eb', 'stroke-width': 2.4
      }));

      // Decomposição em n triângulos isósceles
      if (showTri) {
        for (var i = 0; i < n; i++) {
          gCena.appendChild(elSvg('line', {
            x1: cx, y1: cy, x2: verts[i][0], y2: verts[i][1],
            stroke: '#94a3b8', 'stroke-width': 1.1
          }));
        }
      }

      // Destacar triângulo retângulo do apótema no lado inferior (entre verts[0] e verts[1])
      var vDir = verts[0];
      var vEsq = verts[1];
      var mx = (vDir[0] + vEsq[0]) / 2;
      var my = (vDir[1] + vEsq[1]) / 2;

      if (showApo) {
        gCena.appendChild(elSvg('polygon', {
          points: cx + ',' + cy + ' ' + mx + ',' + my + ' ' + vDir[0] + ',' + vDir[1],
          fill: 'rgba(124,58,237,0.2)', stroke: '#7c3aed', 'stroke-width': 1.8
        }));
        gCena.appendChild(elSvg('line', { x1: cx, y1: cy, x2: vDir[0], y2: vDir[1], stroke: '#7c3aed', 'stroke-width': 2.1 }));
        gCena.appendChild(elSvg('line', { x1: cx, y1: cy, x2: mx, y2: my, stroke: '#dc2626', 'stroke-width': 2.4 }));
        var sq = Math.min(8, Math.max(4, (vDir[0] - mx) * 0.45));
        gCena.appendChild(elSvg('rect', { x: mx, y: my - sq, width: sq, height: sq, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.2 }));

        txtSvg(gCena, cx - 8, (cy + my) / 2 + 4, 'a', '#dc2626', 11.5, 800, 'end');
        txtSvg(gCena, (cx + vDir[0]) / 2 + 12, (cy + vDir[1]) / 2, 'R', '#6d28d9', 10.5, 800, 'start');
        txtSvg(gCena, Math.max(mx + 12, (mx + vDir[0]) / 2), my + 14, 'ℓ/2', '#1d4ed8', 9.5, 800);
      }

      gCena.appendChild(elSvg('circle', { cx: cx, cy: cy, r: 3.8, fill: '#0f172a' }));
      txtSvg(gCena, 230, 42, (NOMES_POL[n] || ('Polígono regular de ' + n + ' lados')) + ' (escala em cm)', '#0f172a', 11, 800);

      outEq.innerHTML = '<span class="m-var">A</span> = <span class="m-var">p</span> · <span class="m-var">a</span> = ' + fmt(semiP, 1) + ' · ' + fmt(apo, 2) + ' ≈ <strong>' + fmt(areaPol, 2) + ' cm<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Perímetro (<span class="m-var">P</span>):</strong> ' + n + ' · ' + fmt(l, 1) + ' = ' + fmt(perim, 1) + ' cm &nbsp;|&nbsp; <strong>Semiperímetro (<span class="m-var">p</span>):</strong> ' + fmt(semiP, 1) + ' cm.</div>' +
        '<div>• <strong>Ângulo central:</strong> ' + fmt(angCentro, 1) + '° &nbsp;|&nbsp; <strong>Semi-ângulo (<span class="m-var">α</span>):</strong> ' + fmt(alpha, 1) + '°.</div>' +
        '<div>• <strong>Apótema (<span class="m-var">a</span>):</strong> ' + fmt(l / 2, 2) + ' / tg(' + fmt(alpha, 1) + '°) ≈ <strong>' + fmt(apo, 2) + ' cm</strong> &nbsp;|&nbsp; <strong>Raio (<span class="m-var">R</span>):</strong> ' + fmt(R, 2) + ' cm.</div>' +
        '<div>• <strong>Círculo circunscrito (π<span class="m-var">R</span><sup>2</sup>):</strong> ≈ ' + fmt(areaCirc, 2) + ' cm<sup>2</sup> (polígono preenche <strong>' + fmt(razaoPct, 1) + '%</strong> do círculo!).</div>';
    }

    [rngN, rngL].forEach(function (r) { if (r) r.addEventListener('input', render); });
    [chkTri, chkApo, chkCirc].forEach(function (c) { if (c) c.addEventListener('change', render); });
    btnsPreset.forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngN.value = btn.getAttribute('data-n');
        render();
      });
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
