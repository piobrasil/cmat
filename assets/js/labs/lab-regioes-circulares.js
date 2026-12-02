/* =========================================================================
   CMAT — Laboratório Interativo: Regiões Circulares (Mód. 174–175)
   2 Modos: 1) Coroa Circular  2) Setor Circular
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
  function mdc(a, b) {
    if (window.CMAT && typeof window.CMAT.mdc === 'function') return window.CMAT.mdc(a, b);
    a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
    while (b !== 0) { var t = b; b = a % b; a = t; }
    return a || 1;
  }
  function txtSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x, y: y, 'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 11, 'font-weight': peso || 700, fill: cor || '#0f172a'
    }, txt));
  }

  function iniciar() {
    var svg = byId('svg-regioes-circulares');
    if (!svg) return;

    var gCena = byId('circ-cena');
    var btnsModo = document.querySelectorAll('.btn-circ-modo');
    var pM1 = byId('circ-painel-m1');
    var pM2 = byId('circ-painel-m2');
    var outEq = byId('circ-eq');
    var outDet = byId('circ-detalhes');
    var legBox = byId('circ-legenda');

    var modo = 'coroa';

    // Modo 1: Coroa
    var rngR = byId('rng-cor-R');
    var rngr = byId('rng-cor-r');
    var valR = byId('val-cor-R');
    var valr = byId('val-cor-r');

    // Modo 2: Setor
    var rngSetR = byId('rng-set-r');
    var rngSetAng = byId('rng-set-ang');
    var valSetR = byId('val-set-r');
    var valSetAng = byId('val-set-ang');
    var btnsAng = document.querySelectorAll('.btn-setor-ang');

    var cx = 230, cy = 194, unit = 14.5;
    function desenharMalha() {
      var x0 = 42, y0 = 24, w = 376, h = 332;
      gCena.appendChild(elSvg('rect', { x: x0, y: y0, width: w, height: h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = -12; gx <= 12; gx += 2) {
        var sx = cx + gx * unit;
        if (sx < x0 || sx > x0 + w) continue;
        gCena.appendChild(elSvg('line', {
          x1: sx, y1: y0, x2: sx, y2: y0 + h,
          stroke: gx === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.3 : 0.85
        }));
        if (gx !== 0) {
          gCena.appendChild(elSvg('line', { x1: sx, y1: cy - 3, x2: sx, y2: cy + 3, stroke: '#475569', 'stroke-width': 1 }));
          txtSvg(gCena, sx, cy + 12, String(gx).replace('-', '−'), '#64748b', 8.3, 600);
        }
      }
      for (var gy = -10; gy <= 10; gy += 2) {
        var sy = cy - gy * unit;
        if (sy < y0 || sy > y0 + h) continue;
        gCena.appendChild(elSvg('line', {
          x1: x0, y1: sy, x2: x0 + w, y2: sy,
          stroke: gy === 0 ? '#64748b' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.3 : 0.85
        }));
        if (gy !== 0) {
          gCena.appendChild(elSvg('line', { x1: cx - 3, y1: sy, x2: cx + 3, y2: sy, stroke: '#475569', 'stroke-width': 1 }));
          txtSvg(gCena, cx - 6, sy + 3, String(gy).replace('-', '−'), '#64748b', 8.3, 600, 'end');
        }
      }
    }

    function renderCoroa() {
      var R = parseInt(rngR.value, 10);
      var r = parseInt(rngr.value, 10);
      rngr.max = String(Math.max(1, R - 1));
      if (r >= R) {
        r = R - 1;
        rngr.value = String(r);
      }
      valR.textContent = R + ' u';
      valr.textContent = r + ' u';

      limpar(gCena);
      desenharMalha();

      var pxR = R * unit;
      var pxr = r * unit;

      // Coroa via even-odd path
      var dPath =
        'M ' + (cx + pxR) + ' ' + cy +
        ' A ' + pxR + ' ' + pxR + ' 0 1 0 ' + (cx - pxR) + ' ' + cy +
        ' A ' + pxR + ' ' + pxR + ' 0 1 0 ' + (cx + pxR) + ' ' + cy + ' Z ' +
        'M ' + (cx + pxr) + ' ' + cy +
        ' A ' + pxr + ' ' + pxr + ' 0 1 1 ' + (cx - pxr) + ' ' + cy +
        ' A ' + pxr + ' ' + pxr + ' 0 1 1 ' + (cx + pxr) + ' ' + cy + ' Z';

      gCena.appendChild(elSvg('path', {
        d: dPath, fill: 'rgba(37,99,235,0.24)', 'fill-rule': 'evenodd', stroke: '#2563eb', 'stroke-width': 2.2
      }));
      gCena.appendChild(elSvg('circle', {
        cx: cx, cy: cy, r: pxr, fill: 'rgba(255,255,255,0.85)', stroke: '#dc2626', 'stroke-width': 2
      }));

      // Raios R e r
      gCena.appendChild(elSvg('line', { x1: cx, y1: cy, x2: cx + pxR, y2: cy, stroke: '#1d4ed8', 'stroke-width': 2.2 }));
      var angR = -Math.PI / 4;
      gCena.appendChild(elSvg('line', { x1: cx, y1: cy, x2: cx + pxr * Math.cos(angR), y2: cy + pxr * Math.sin(angR), stroke: '#dc2626', 'stroke-width': 2.2 }));
      gCena.appendChild(elSvg('circle', { cx: cx, cy: cy, r: 3.8, fill: '#0f172a' }));

      txtSvg(gCena, cx + pxR * 0.68, cy + 14, 'R = ' + R, '#1d4ed8', 10.5, 800);
      txtSvg(gCena, cx + pxr * 0.55 - 6, cy + pxr * Math.sin(angR) * 0.65 - 7, 'r = ' + r, '#dc2626', 10.5, 800);

      var diffQ = R * R - r * r;
      var areaApprox = diffQ * 3.14;
      var erroComum = (R - r) * (R - r);

      outEq.innerHTML = '<span class="m-var">A</span><sub>coroa</sub> = π(' + R + '<sup>2</sup> − ' + r + '<sup>2</sup>) = <strong>' + diffQ + 'π u<sup>2</sup></strong> ≈ <strong>' + fmt(areaApprox, 2) + ' u<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Círculo externo:</strong> ' + (R * R) + 'π u<sup>2</sup> &nbsp;|&nbsp; <strong>Círculo interno:</strong> ' + (r * r) + 'π u<sup>2</sup>.</div>' +
        '<div>• <strong>Fatoração:</strong> (' + R + ' + ' + r + ')(' + R + ' − ' + r + ')π = ' + (R + r) + ' · ' + (R - r) + 'π = <strong>' + diffQ + 'π</strong>.</div>' +
        '<div>• <span style="color:var(--red);"><strong>Alerta:</strong></span> fazer π(' + R + ' − ' + r + ')<sup>2</sup> daria apenas ' + erroComum + 'π (incorreto!).</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Coroa circular (R = ' + R + ')</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Raio interno (r = ' + r + ')</span>';
    }

    function renderSetor() {
      var r = parseInt(rngSetR.value, 10);
      var ang = parseInt(rngSetAng.value, 10);
      valSetR.textContent = r + ' u';
      valSetAng.textContent = ang + '°';

      limpar(gCena);
      desenharMalha();

      var pxr = r * unit;
      // Círculo base completo (tracejado)
      gCena.appendChild(elSvg('circle', {
        cx: cx, cy: cy, r: pxr, fill: 'rgba(148,163,184,0.08)', stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
      }));

      if (ang >= 360) {
        gCena.appendChild(elSvg('circle', {
          cx: cx, cy: cy, r: pxr, fill: 'rgba(124,58,237,0.24)', stroke: '#7c3aed', 'stroke-width': 2.4
        }));
      } else {
        var rad = (ang * Math.PI) / 180;
        var x1 = cx + pxr;
        var y1 = cy;
        var x2 = cx + pxr * Math.cos(-rad);
        var y2 = cy + pxr * Math.sin(-rad);
        var largeArc = ang > 180 ? 1 : 0;
        var dSetor = 'M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + pxr + ' ' + pxr + ' 0 ' + largeArc + ' 0 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + ' Z';
        gCena.appendChild(elSvg('path', {
          d: dSetor, fill: 'rgba(124,58,237,0.26)', stroke: '#7c3aed', 'stroke-width': 2.4
        }));
        // Arco do ângulo central
        var rArc = Math.min(34, pxr * 0.42);
        var ax2 = cx + rArc * Math.cos(-rad);
        var ay2 = cy + rArc * Math.sin(-rad);
        gCena.appendChild(elSvg('path', {
          d: 'M ' + (cx + rArc) + ' ' + cy + ' A ' + rArc + ' ' + rArc + ' 0 ' + largeArc + ' 0 ' + ax2.toFixed(2) + ' ' + ay2.toFixed(2),
          fill: 'none', stroke: '#dc2626', 'stroke-width': 2
        }));
        var midAng = -rad / 2;
        txtSvg(gCena, cx + (rArc + 14) * Math.cos(midAng), cy + (rArc + 14) * Math.sin(midAng) + 4, ang + '°', '#dc2626', 10.5, 800);
      }

      gCena.appendChild(elSvg('circle', { cx: cx, cy: cy, r: 3.8, fill: '#0f172a' }));
      txtSvg(gCena, cx + pxr * 0.52, cy + 15, 'r = ' + r, '#6d28d9', 10.5, 800);

      var div = mdc(ang, 360);
      var numF = ang / div;
      var denF = 360 / div;
      var coefPi = (ang / 360) * r * r;
      var areaApprox = coefPi * 3.14;
      var compArcoApprox = (ang / 360) * 2 * 3.14 * r;

      var fracHtml = denF === 1 ? '1' : '<span class="frac"><span class="num">' + numF + '</span><span class="den">' + denF + '</span></span>';
      var fracTxt = denF === 1 ? 'círculo inteiro' : (numF + '/' + denF);
      outEq.innerHTML = '<span class="m-var">A</span><sub>setor</sub> = ' + fracHtml + ' · ' + (r * r) + 'π = <strong>' + fmt(coefPi, 2) + 'π u<sup>2</sup></strong> ≈ <strong>' + fmt(areaApprox, 2) + ' u<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Fração do círculo:</strong> ' + ang + '° / 360° = <strong>' + fracTxt + '</strong> (' + fmt((ang / 360) * 100, 1) + '% da volta).</div>' +
        '<div>• <strong>Área do círculo inteiro:</strong> ' + (r * r) + 'π u<sup>2</sup> ≈ ' + fmt(r * r * 3.14, 2) + ' u<sup>2</sup>.</div>' +
        '<div>• <strong>Comprimento do arco:</strong> ≈ ' + fmt(compArcoApprox, 2) + ' u (usando π ≈ 3,14).</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Setor circular (' + (denF === 1 ? 'círculo inteiro' : (numF + '/' + denF + ' do círculo')) + ')</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Ângulo central α = ' + ang + '°</span>';
    }

    function atualizar() {
      if (modo === 'coroa') renderCoroa();
      else renderSetor();
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pM1.style.display = modo === 'coroa' ? 'block' : 'none';
        pM2.style.display = modo === 'setor' ? 'block' : 'none';
        atualizar();
      });
    });

    [rngR, rngr, rngSetR, rngSetAng].forEach(function (el) {
      if (el) el.addEventListener('input', atualizar);
    });

    btnsAng.forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngSetAng.value = btn.getAttribute('data-ang');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
