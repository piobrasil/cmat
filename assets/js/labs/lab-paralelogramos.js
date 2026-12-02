/* =========================================================================
   CMAT — Laboratório Interativo: Área dos Paralelogramos (Mód. 169–170)
   2 Modos: 1) Paralelogramo -> Retângulo (Cisalhamento)  2) Losango <-> Retângulo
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
    var svg = byId('svg-paralelogramos');
    if (!svg) return;

    var gCena = byId('par-cena');
    var btnsModo = document.querySelectorAll('.btn-par-modo');
    var pM1 = byId('par-painel-m1');
    var pM2 = byId('par-painel-m2');
    var outEq = byId('par-eq');
    var outDet = byId('par-detalhes');
    var legBox = byId('par-legenda');

    var modo = 'paralelogramo';
    var animId = null;

    // Controles Modo 1
    var rngB = byId('rng-par-b');
    var rngH = byId('rng-par-h');
    var rngS = byId('rng-par-s');
    var rngProg = byId('rng-par-prog');
    var valB = byId('val-par-b');
    var valH = byId('val-par-h');
    var valS = byId('val-par-s');
    var valProg = byId('val-par-prog');
    var btnAnimar = byId('btn-par-animar');
    var btnReset = byId('btn-par-reset');

    // Controles Modo 2
    var rngD = byId('rng-los-D');
    var rngd = byId('rng-los-d');
    var chkComp = byId('chk-los-comp');
    var valD = byId('val-los-D');
    var vald = byId('val-los-d');

    var cfg = { x0: 44, y0: 26, w: 390, h: 280, xMin: 0, xMax: 14, yMin: 0, yMax: 9 };
    function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
    function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }
    function pts(arr) {
      return arr.map(function (p) { return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1); }).join(' ');
    }

    function desenharMalha(xMax, yMax) {
      cfg.xMax = xMax;
      cfg.yMax = yMax;
      gCena.appendChild(elSvg('rect', { x: cfg.x0, y: cfg.y0, width: cfg.w, height: cfg.h, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      for (var gx = 0; gx <= xMax; gx++) {
        gCena.appendChild(elSvg('line', {
          x1: px(gx), y1: cfg.y0, x2: px(gx), y2: cfg.y0 + cfg.h,
          stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.5 : 0.9
        }));
        if (gx > 0 && gx % 2 === 0) {
          gCena.appendChild(elSvg('line', { x1: px(gx), y1: py(0) - 3, x2: px(gx), y2: py(0) + 3, stroke: '#475569', 'stroke-width': 1.1 }));
          txtSvg(gCena, px(gx), py(0) + 14, String(gx), '#475569', 9.2, 600);
        }
      }
      for (var gy = 0; gy <= yMax; gy++) {
        gCena.appendChild(elSvg('line', {
          x1: cfg.x0, y1: py(gy), x2: cfg.x0 + cfg.w, y2: py(gy),
          stroke: gy === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.5 : 0.9
        }));
        if (gy > 0 && gy % 2 === 0) {
          gCena.appendChild(elSvg('line', { x1: px(0) - 3, y1: py(gy), x2: px(0) + 3, y2: py(gy), stroke: '#475569', 'stroke-width': 1.1 }));
          txtSvg(gCena, px(0) - 7, py(gy) + 3.5, String(gy), '#475569', 9.2, 600, 'end');
        }
      }
      txtSvg(gCena, px(0) - 7, py(0) + 13, '0', '#475569', 9.2, 600, 'end');
    }

    function renderParalelogramo() {
      var b = parseInt(rngB.value, 10);
      var h = parseInt(rngH.value, 10);
      var s = parseInt(rngS.value, 10);
      var prog = parseInt(rngProg.value, 10) / 100;

      valB.textContent = b + ' u';
      valH.textContent = h + ' u';
      valS.textContent = s + ' u';
      valProg.textContent = Math.round(prog * 100) + '%';

      limpar(gCena);
      desenharMalha(14, 8);

      var xBase = 1;
      var yBase = 1;
      var area = b * h;
      var ladoIncl = Math.sqrt(s * s + h * h);

      // Caso s == 0: já é retângulo
      if (s === 0) {
        gCena.appendChild(elSvg('polygon', {
          points: pts([[xBase, yBase], [xBase + b, yBase], [xBase + b, yBase + h], [xBase, yBase + h]]),
          fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb', 'stroke-width': 2.4
        }));
      } else {
        // Corpo principal (trapézio ou retângulo restante à direita do corte x = xBase + s)
        // Corte em x = xBase + s: só se s <= b fica trapézio; se s > b, divide normalmente,
        // mas como b >= 2 e s <= 4, tratamos xCorte = xBase + s de forma geral:
        var xCorte = xBase + s;
        if (s <= b) {
          gCena.appendChild(elSvg('polygon', {
            points: pts([[xCorte, yBase], [xBase + b, yBase], [xBase + b + s, yBase + h], [xCorte, yBase + h]]),
            fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb', 'stroke-width': 2.2
          }));
          // Triângulo recortado à esquerda que translada +b na horizontal
          var dx = prog * b;
          gCena.appendChild(elSvg('polygon', {
            points: pts([[xBase + dx, yBase], [xCorte + dx, yBase], [xCorte + dx, yBase + h]]),
            fill: 'rgba(124,58,237,0.26)', stroke: '#7c3aed', 'stroke-width': 2.2
          }));
        } else {
          // Quando s > b, fazemos cisalhamento contínuo para o retângulo [xBase+s, xBase+s+b]
          var sAtual = s * (1 - prog);
          gCena.appendChild(elSvg('polygon', {
            points: pts([
              [xBase + (s - sAtual), yBase],
              [xBase + b + (s - sAtual), yBase],
              [xBase + b + s, yBase + h],
              [xBase + s, yBase + h]
            ]),
            fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2.2
          }));
        }

        // Contorno tracejado do retângulo alvo final [xBase+s, xBase+s+b] x [yBase, yBase+h]
        gCena.appendChild(elSvg('rect', {
          x: px(xCorte), y: py(yBase + h), width: px(xCorte + b) - px(xCorte), height: py(yBase) - py(yBase + h),
          fill: 'none', stroke: '#16a34a', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
        }));
      }

      // Cota da altura h
      var xH = xBase + s;
      gCena.appendChild(elSvg('line', {
        x1: px(xH), y1: py(yBase), x2: px(xH), y2: py(yBase + h),
        stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3'
      }));
      gCena.appendChild(elSvg('rect', { x: px(xH), y: py(yBase) - 9, width: 9, height: 9, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.2 }));
      if (s === 0) {
        txtSvg(gCena, px(xH) + 8, py(yBase + h / 2) + 4, 'h = ' + h, '#dc2626', 10.5, 800, 'start');
      } else {
        txtSvg(gCena, px(xH) - 10, py(yBase + h / 2) + 4, 'h = ' + h, '#dc2626', 10.5, 800, 'end');
      }

      // Cota da base b
      txtSvg(gCena, px(xBase + (s <= b ? b / 2 : s + b / 2)), py(yBase) + 17, 'b = ' + b + ' u', '#1d4ed8', 11, 800);

      outEq.innerHTML = '<span class="m-var">A</span> = <span class="m-var">b</span> · <span class="m-var">h</span> = ' + b + ' · ' + h + ' = <strong>' + area + ' u<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Lado inclinado:</strong> ' + fmt(ladoIncl, 2) + ' u (não entra no cálculo da área!).</div>' +
        '<div>• <strong>Equivalência:</strong> ' + (prog >= 0.99 ? 'Triângulo encaixado! Formou exatamente um retângulo ' + b + ' × ' + h + '.' : 'Deslize o triângulo roxo para transformar no retângulo verde tracejado.') + '</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Corpo fixo</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Triângulo recortado</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Retângulo equivalente (b × h)</span>';
    }

    function renderLosango() {
      var D = parseInt(rngD.value, 10);
      var d = parseInt(rngd.value, 10);
      if (d > D) {
        d = D;
        rngd.value = String(d);
      }
      var mostrarComp = chkComp.checked;

      valD.textContent = D + ' u';
      vald.textContent = d + ' u';

      limpar(gCena);
      desenharMalha(14, 10);

      var cx = 7, cy = 5;
      var xL = cx - D / 2, xR = cx + D / 2;
      var yB = cy - d / 2, yT = cy + d / 2;

      // Retângulo envolvente D x d
      if (mostrarComp) {
        gCena.appendChild(elSvg('rect', {
          x: px(xL), y: py(yT), width: px(xR) - px(xL), height: py(yB) - py(yT),
          fill: 'rgba(22,163,74,0.12)', stroke: '#16a34a', 'stroke-width': 1.8, 'stroke-dasharray': '5 4'
        }));
      }

      // Losango central
      gCena.appendChild(elSvg('polygon', {
        points: pts([[cx, yT], [xR, cy], [cx, yB], [xL, cy]]),
        fill: 'rgba(124,58,237,0.24)', stroke: '#7c3aed', 'stroke-width': 2.5
      }));

      // Diagonais
      gCena.appendChild(elSvg('line', { x1: px(xL), y1: py(cy), x2: px(xR), y2: py(cy), stroke: '#2563eb', 'stroke-width': 1.9, 'stroke-dasharray': '5 3' }));
      gCena.appendChild(elSvg('line', { x1: px(cx), y1: py(yB), x2: px(cx), y2: py(yT), stroke: '#dc2626', 'stroke-width': 1.9, 'stroke-dasharray': '5 3' }));
      gCena.appendChild(elSvg('rect', { x: px(cx), y: py(cy) - 8, width: 8, height: 8, fill: 'none', stroke: '#334155', 'stroke-width': 1.2 }));

      txtSvg(gCena, px(cx + D * 0.25), py(cy) - 6, 'D = ' + D, '#1d4ed8', 10.5, 800);
      txtSvg(gCena, px(cx) + 6, py(cy + d * 0.25), 'd = ' + d, '#dc2626', 10.5, 800, 'start');

      var areaRet = D * d;
      var areaLos = areaRet / 2;
      var lado = Math.sqrt((D / 2) * (D / 2) + (d / 2) * (d / 2));

      outEq.innerHTML = '<span class="m-var">A</span><sub>losango</sub> = <span class="frac"><span class="num">' + D + ' · ' + d + '</span><span class="den">2</span></span> = <strong>' + fmt(areaLos, 1) + ' u<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Retângulo envolvente (D × d):</strong> ' + D + ' · ' + d + ' = ' + areaRet + ' u<sup>2</sup>.</div>' +
        '<div>• <strong>4 triângulos internos + 4 externos:</strong> congruentes dois a dois ⇒ o losango ocupa exatamente <strong>50%</strong> do retângulo.</div>' +
        '<div>• <strong>Lado do losango (Pitágoras):</strong> ' + fmt(lado, 2) + ' u.</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Losango (4 triângulos internos)</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> 4 triângulos externos complementares</span>';
    }

    function atualizar() {
      if (modo === 'paralelogramo') renderParalelogramo();
      else renderLosango();
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (animId) { cancelAnimationFrame(animId); animId = null; }
        modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pM1.style.display = modo === 'paralelogramo' ? 'block' : 'none';
        pM2.style.display = modo === 'losango' ? 'block' : 'none';
        atualizar();
      });
    });

    [rngB, rngH, rngS, rngProg, rngD, rngd].forEach(function (r) {
      if (r) r.addEventListener('input', function () {
        if (animId) { cancelAnimationFrame(animId); animId = null; }
        atualizar();
      });
    });
    if (chkComp) chkComp.addEventListener('change', atualizar);

    if (btnAnimar) {
      btnAnimar.addEventListener('click', function () {
        if (animId) cancelAnimationFrame(animId);
        var ini = parseInt(rngProg.value, 10);
        if (ini >= 100) ini = 0;
        var t0 = null;
        var dur = 950;
        function step(ts) {
          if (!t0) t0 = ts;
          var f = Math.min(1, (ts - t0) / dur);
          var ease = 1 - Math.pow(1 - f, 3);
          rngProg.value = String(Math.round(ini + (100 - ini) * ease));
          renderParalelogramo();
          if (f < 1) animId = requestAnimationFrame(step);
          else animId = null;
        }
        animId = requestAnimationFrame(step);
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', function () {
        if (animId) { cancelAnimationFrame(animId); animId = null; }
        rngProg.value = '0';
        renderParalelogramo();
      });
    }

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
