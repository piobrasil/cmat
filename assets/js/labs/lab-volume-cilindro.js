/* =========================================================================
   CMAT — Laboratório Interativo: Volume do Cilindro (Mód. 178)
   2 Modos: 1) Cilindro/Semicilindro + Planificação  2) Dobrar r (x4) vs Dobrar h (x2)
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
    var svg = byId('svg-volume-cilindro');
    if (!svg) return;

    var gCena = byId('cil-cena');
    var btnsModo = document.querySelectorAll('.btn-cil-modo');
    var btnsUni = document.querySelectorAll('.btn-cil-uni');
    var opcoesM1 = byId('cil-opcoes-m1');
    var rngR = byId('rng-cil-r');
    var rngH = byId('rng-cil-h');
    var valR = byId('val-cil-r');
    var valH = byId('val-cil-h');
    var chkSemi = byId('chk-cil-semi');
    var chkPlan = byId('chk-cil-plan');
    var outEq = byId('cil-eq');
    var outDet = byId('cil-detalhes');
    var legBox = byId('cil-legenda');

    var modo = 'explorador';
    var uni = 'cm';

    function desenharGrade() {
      gCena.appendChild(elSvg('rect', { x: 26, y: 22, width: 408, height: 312, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = 56; gx < 434; gx += 30) {
        gCena.appendChild(elSvg('line', { x1: gx, y1: 22, x2: gx, y2: 334, stroke: '#e2e8f0', 'stroke-width': 0.85 }));
      }
      for (var gy = 52; gy < 334; gy += 30) {
        gCena.appendChild(elSvg('line', { x1: 26, y1: gy, x2: 434, y2: gy, stroke: '#e2e8f0', 'stroke-width': 0.85 }));
      }
    }

    function desenharCilindro3D(cx, cyBot, rx, hPx, corFill, corStroke, labelR, labelH, ehSemi) {
      var ry = rx * 0.34;
      var cyTop = cyBot - hPx;

      if (ehSemi) {
        // Semicilindro (frente plana reta ou calha vertical cortada ao meio)
        // Base inferior semi-elipse frontal
        gCena.appendChild(elSvg('path', {
          d: 'M ' + (cx - rx) + ' ' + cyBot + ' A ' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + cyBot + ' L ' + (cx + rx) + ' ' + cyTop + ' A ' + rx + ' ' + ry + ' 0 0 1 ' + (cx - rx) + ' ' + cyTop + ' Z',
          fill: corFill, stroke: corStroke, 'stroke-width': 2
        }));
        // Face traseira plana de corte
        gCena.appendChild(elSvg('rect', {
          x: cx - rx, y: cyTop, width: 2 * rx, height: hPx,
          fill: 'rgba(148,163,184,0.12)', stroke: corStroke, 'stroke-width': 1.4, 'stroke-dasharray': '4 3'
        }));
        // Tampa superior semi-elipse
        gCena.appendChild(elSvg('path', {
          d: 'M ' + (cx - rx) + ' ' + cyTop + ' A ' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + cyTop + ' Z',
          fill: 'rgba(219,234,254,0.9)', stroke: corStroke, 'stroke-width': 2
        }));
      } else {
        // Parte traseira tracejada da elipse inferior
        gCena.appendChild(elSvg('path', {
          d: 'M ' + (cx - rx) + ' ' + cyBot + ' A ' + rx + ' ' + ry + ' 0 0 1 ' + (cx + rx) + ' ' + cyBot,
          fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.3, 'stroke-dasharray': '4 3'
        }));
        // Corpo lateral + arco frontal inferior
        gCena.appendChild(elSvg('path', {
          d: 'M ' + (cx - rx) + ' ' + cyTop + ' L ' + (cx - rx) + ' ' + cyBot + ' A ' + rx + ' ' + ry + ' 0 0 0 ' + (cx + rx) + ' ' + cyBot + ' L ' + (cx + rx) + ' ' + cyTop + ' Z',
          fill: corFill, stroke: corStroke, 'stroke-width': 2
        }));
        // Tampa superior
        gCena.appendChild(elSvg('ellipse', {
          cx: cx, cy: cyTop, rx: rx, ry: ry,
          fill: 'rgba(219,234,254,0.9)', stroke: corStroke, 'stroke-width': 2
        }));
      }

      // Cota raio e altura
      gCena.appendChild(elSvg('line', { x1: cx, y1: cyTop, x2: cx + rx, y2: cyTop, stroke: '#dc2626', 'stroke-width': 1.8 }));
      gCena.appendChild(elSvg('circle', { cx: cx, cy: cyTop, r: 2.8, fill: '#dc2626' }));
      if (labelR) txtSvg(gCena, cx + rx / 2, cyTop - 6, labelR, '#dc2626', 9.8, 800);
      if (labelH) txtSvg(gCena, cx + rx + 8, (cyTop + cyBot) / 2 + 4, labelH, '#6d28d9', 9.8, 800, 'start');
    }

    function renderExplorador() {
      var r = parseFloat(rngR.value);
      var h = parseInt(rngH.value, 10);
      var ehSemi = chkSemi.checked;
      var verPlan = chkPlan.checked;

      valR.textContent = fmt(r, 1) + ' ' + uni;
      valH.textContent = h + ' ' + uni;

      limpar(gCena);
      desenharGrade();

      var cx = verPlan ? 114 : 230;
      var rx = verPlan ? Math.min(54, Math.max(18, r * 9)) : Math.min(68, Math.max(20, r * 11));
      var hPx = Math.min(165, Math.max(40, h * 16.5));
      var cyBot = 264;

      desenharCilindro3D(cx, cyBot, rx, hPx, 'rgba(37,99,235,0.22)', '#2563eb', 'r=' + fmt(r, 1), 'h=' + h, ehSemi);
      txtSvg(gCena, cx, 308, ehSemi ? 'Semicilindro (d = ' + fmt(2 * r, 1) + ' ' + uni + ')' : 'Cilindro (d = ' + fmt(2 * r, 1) + ' ' + uni + ')', '#1e293b', 10, 700);

      if (verPlan) {
        // Planificação ao lado direito (ajustada para nunca colidir com o rótulo inferior)
        var pxRet = 236;
        var wPlan = Math.min(168, Math.max(72, (ehSemi ? Math.PI : 2 * Math.PI) * r * 4.5));
        var hPlan = Math.min(108, hPx * 0.68);
        var pyRet = 166 - hPlan / 2;
        var rCirc = Math.min(28, Math.max(12, r * 4.6));

        gCena.appendChild(elSvg('rect', {
          x: pxRet, y: pyRet, width: wPlan, height: hPlan,
          fill: 'rgba(124,58,237,0.18)', stroke: '#7c3aed', 'stroke-width': 2
        }));
        txtSvg(gCena, pxRet + wPlan / 2, pyRet + hPlan / 2 + 4, (ehSemi ? 'πr' : '2πr') + ' × h', '#6d28d9', 10, 800);

        if (ehSemi) {
          // Dois semicírculos
          var cxC = pxRet + wPlan / 2;
          gCena.appendChild(elSvg('path', {
            d: 'M ' + (cxC - rCirc) + ' ' + pyRet + ' A ' + rCirc + ' ' + rCirc + ' 0 0 1 ' + (cxC + rCirc) + ' ' + pyRet + ' Z',
            fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a', 'stroke-width': 1.8
          }));
          gCena.appendChild(elSvg('path', {
            d: 'M ' + (cxC - rCirc) + ' ' + (pyRet + hPlan) + ' A ' + rCirc + ' ' + rCirc + ' 0 0 0 ' + (cxC + rCirc) + ' ' + (pyRet + hPlan) + ' Z',
            fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a', 'stroke-width': 1.8
          }));
        } else {
          gCena.appendChild(elSvg('circle', { cx: pxRet + wPlan / 2, cy: pyRet - rCirc, r: rCirc, fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a', 'stroke-width': 1.8 }));
          gCena.appendChild(elSvg('circle', { cx: pxRet + wPlan / 2, cy: pyRet + hPlan + rCirc, r: rCirc, fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a', 'stroke-width': 1.8 }));
        }
        txtSvg(gCena, pxRet + wPlan / 2, 308, 'Planificação', '#6d28d9', 10, 700);
      }

      var fator = ehSemi ? 0.5 : 1;
      var coefPiVol = fator * r * r * h;
      var volApprox = coefPiVol * 3.14;
      var abApprox = fator * r * r * 3.14;
      var alatApprox = fator * 2 * 3.14 * r * h + (ehSemi ? 2 * r * h : 0);
      var atotApprox = 2 * abApprox + alatApprox;
      var litros = uni === 'm' ? volApprox * 1000 : volApprox / 1000;

      outEq.innerHTML = '<span class="m-var">V</span> = ' + (ehSemi ? '<span class="frac"><span class="num">1</span><span class="den">2</span></span>' : '') + 'π · ' + fmt(r, 1) + '<sup>2</sup> · ' + h + ' = <strong>' + fmt(coefPiVol, 2) + 'π ' + uni + '<sup>3</sup></strong> ≈ <strong>' + fmt(volApprox, 2) + ' ' + uni + '<sup>3</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Área da base:</strong> ≈ ' + fmt(abApprox, 2) + ' ' + uni + '<sup>2</sup> &nbsp;|&nbsp; <strong>Área total externa:</strong> ≈ ' + fmt(atotApprox, 2) + ' ' + uni + '<sup>2</sup>.</div>' +
        '<div>• <strong>Capacidade (π = 3,14):</strong> <strong style="color:var(--green);">' + fmt(litros, 2) + ' L</strong>.</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Cilindro (raio ' + fmt(r, 1) + ')</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Superfície lateral planificada</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Bases circulares</span>';
    }

    function renderComparador() {
      var r = parseFloat(rngR.value);
      var h = parseInt(rngH.value, 10);
      valR.textContent = fmt(r, 1) + ' u';
      valH.textContent = h + ' u';

      limpar(gCena);
      desenharGrade();

      // 3 cilindros lado a lado: Base (r,h), Dobro de Altura (r,2h), Dobro de Raio (2r,h)
      var rx1 = Math.min(26, Math.max(12, r * 4.2));
      var h1 = Math.min(92, Math.max(26, h * 9.2));
      var cyBot = 258;

      // 1) Original
      desenharCilindro3D(86, cyBot, rx1, h1, 'rgba(100,116,139,0.22)', '#475569', 'r', 'h', false);
      txtSvg(gCena, 86, 294, 'Original (1×)', '#334155', 10.5, 800);
      txtSvg(gCena, 86, 310, 'V = πr²h', '#475569', 9.5, 600);

      // 2) Dobro de altura (r, 2h)
      desenharCilindro3D(206, cyBot, rx1, h1 * 2, 'rgba(124,58,237,0.24)', '#7c3aed', 'r', '2h', false);
      txtSvg(gCena, 206, 294, 'Dobrar h (2×)', '#6d28d9', 10.5, 800);
      txtSvg(gCena, 206, 310, 'V = 2·πr²h', '#6d28d9', 9.5, 700);

      // 3) Dobro de raio (2r, h)
      desenharCilindro3D(348, cyBot, rx1 * 2, h1, 'rgba(22,163,74,0.26)', '#16a34a', '2r', 'h', false);
      txtSvg(gCena, 348, 294, 'Dobrar r (4×)', '#15803d', 10.5, 800);
      txtSvg(gCena, 348, 310, 'V = 4·πr²h', '#15803d', 9.5, 700);

      var v1 = r * r * h;
      var v2 = v1 * 2;
      var v3 = v1 * 4;

      outEq.innerHTML = 'V<sub>1</sub> = ' + fmt(v1, 1) + 'π &nbsp;|&nbsp; V<sub>2h</sub> = <strong>' + fmt(v2, 1) + 'π (×2)</strong> &nbsp;|&nbsp; V<sub>2r</sub> = <strong style="color:var(--green);">' + fmt(v3, 1) + 'π (×4)</strong>';
      outDet.innerHTML =
        '<div>• <strong>Dobrar a altura:</strong> π·<span class="m-var">r</span><sup>2</sup>·(2<span class="m-var">h</span>) = <strong>2</strong> · π<span class="m-var">r</span><sup>2</sup><span class="m-var">h</span>.</div>' +
        '<div>• <strong>Dobrar o raio:</strong> π·(2<span class="m-var">r</span>)<sup>2</sup>·<span class="m-var">h</span> = <strong>4</strong> · π<span class="m-var">r</span><sup>2</sup><span class="m-var">h</span> (o expoente 2 amplia o efeito!).</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#475569;"></span> Referência (1×)</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Altura dobrada (2×)</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Raio dobrado (4×)</span>';
    }

    function atualizar() {
      if (modo === 'explorador') renderExplorador();
      else renderComparador();
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        opcoesM1.style.display = modo === 'explorador' ? 'flex' : 'none';
        atualizar();
      });
    });

    btnsUni.forEach(function (btn) {
      btn.addEventListener('click', function () {
        uni = btn.getAttribute('data-uni');
        btnsUni.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizar();
      });
    });

    [rngR, rngH].forEach(function (el) { if (el) el.addEventListener('input', atualizar); });
    [chkSemi, chkPlan].forEach(function (el) { if (el) el.addEventListener('change', atualizar); });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
