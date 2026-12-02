/* =========================================================================
   CMAT — Laboratório Interativo: Área do Triângulo & Heron (Mód. 172)
   2 Modos: 1) Vértice Móvel (Invariância)  2) Três Lados (Heron & Equilátero)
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
    var svg = byId('svg-area-triangulo');
    if (!svg) return;

    var gCena = byId('tri-cena');
    var btnsModo = document.querySelectorAll('.btn-tri-modo');
    var pM1 = byId('tri-painel-m1');
    var pM2 = byId('tri-painel-m2');
    var outEq = byId('tri-eq');
    var outDet = byId('tri-detalhes');
    var legBox = byId('tri-legenda');

    var modo = 'cavalieri';
    var arrastando = false;

    // Modo 1
    var rngB = byId('rng-tri-b');
    var rngH = byId('rng-tri-h');
    var rngXc = byId('rng-tri-xc');
    var valB = byId('val-tri-b');
    var valH = byId('val-tri-h');
    var valXc = byId('val-tri-xc');
    var btnsPos = document.querySelectorAll('.btn-tri-pos');

    // Modo 2
    var rngHa = byId('rng-her-a');
    var rngHb = byId('rng-her-b');
    var rngHc = byId('rng-her-c');
    var valHa = byId('val-her-a');
    var valHb = byId('val-her-b');
    var valHc = byId('val-her-c');
    var btnsPreset = document.querySelectorAll('.btn-heron-preset');

    var cfg = { x0: 44, y0: 26, w: 390, h: 280, xMin: 0, xMax: 14, yMin: 0, yMax: 9 };
    function px(x) { return cfg.x0 + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * cfg.w; }
    function py(y) { return cfg.y0 + cfg.h - ((y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * cfg.h; }
    function invPx(sx) { return cfg.xMin + ((sx - cfg.x0) / cfg.w) * (cfg.xMax - cfg.xMin); }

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

    function renderCavalieri() {
      var b = parseInt(rngB.value, 10);
      var h = parseInt(rngH.value, 10);
      var xc = parseFloat(rngXc.value);
      var xA = 2;
      var xB = xA + b;
      var yBase = 1;
      var yTop = yBase + h;

      valB.textContent = b + ' u';
      valH.textContent = h + ' u';
      valXc.textContent = fmt(xc, 1);

      limpar(gCena);
      desenharMalha(14, 9);

      // Reta paralela superior (trilho do vértice C)
      gCena.appendChild(elSvg('line', {
        x1: cfg.x0, y1: py(yTop), x2: cfg.x0 + cfg.w, y2: py(yTop),
        stroke: '#94a3b8', 'stroke-width': 1.2, 'stroke-dasharray': '5 4'
      }));
      if (xc >= 9.5) {
        txtSvg(gCena, cfg.x0 + 6, py(yTop) - 6, 'Trilho paralelo (h = ' + h + ')', '#64748b', 9.2, 600, 'start');
      } else {
        txtSvg(gCena, cfg.x0 + cfg.w - 6, py(yTop) - 6, 'Trilho paralelo (h = ' + h + ')', '#64748b', 9.2, 600, 'end');
      }

      // Prolongamento da base caso vértice C saia fora de [xA, xB]
      if (xc < xA) {
        gCena.appendChild(elSvg('line', { x1: px(xc), y1: py(yBase), x2: px(xA), y2: py(yBase), stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }));
      } else if (xc > xB) {
        gCena.appendChild(elSvg('line', { x1: px(xB), y1: py(yBase), x2: px(xc), y2: py(yBase), stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }));
      }

      // Triângulo ABC
      var ptsStr = px(xA) + ',' + py(yBase) + ' ' + px(xB) + ',' + py(yBase) + ' ' + px(xc) + ',' + py(yTop);
      gCena.appendChild(elSvg('polygon', {
        points: ptsStr, fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb', 'stroke-width': 2.5
      }));

      // Altura perpendicular h
      gCena.appendChild(elSvg('line', {
        x1: px(xc), y1: py(yTop), x2: px(xc), y2: py(yBase),
        stroke: '#dc2626', 'stroke-width': 2, 'stroke-dasharray': '4 3'
      }));
      gCena.appendChild(elSvg('rect', { x: px(xc) - (xc >= 12.5 ? 8 : 0), y: py(yBase) - 8, width: 8, height: 8, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.2 }));
      txtSvg(gCena, px(xc) + (xc >= 12.5 ? -8 : 7), py(yBase + h / 2), 'h = ' + h, '#dc2626', 10.5, 800, xc >= 12.5 ? 'end' : 'start');

      // Base
      gCena.appendChild(elSvg('line', { x1: px(xA), y1: py(yBase), x2: px(xB), y2: py(yBase), stroke: '#1d4ed8', 'stroke-width': 3.2 }));
      txtSvg(gCena, px(xA + b / 2), py(yBase) + 17, 'b = ' + b + ' u', '#1d4ed8', 11, 800);

      // Vértice arrastável C
      var handle = elSvg('circle', {
        cx: px(xc), cy: py(yTop), r: 7, fill: '#7c3aed', stroke: '#ffffff', 'stroke-width': 2,
        style: 'cursor: ew-resize;'
      });
      gCena.appendChild(handle);
      var lblCx = Math.max(cfg.x0 + 34, Math.min(cfg.x0 + cfg.w - 34, px(xc)));
      txtSvg(gCena, lblCx, py(yTop) - 11, 'C (arraste)', '#6d28d9', 10, 800);

      // Classificação angular pelo quadrado dos lados
      var l1_2 = (xc - xA) * (xc - xA) + h * h;
      var l2_2 = (xc - xB) * (xc - xB) + h * h;
      var l3_2 = b * b;
      var arr2 = [l1_2, l2_2, l3_2].sort(function (u, v) { return u - v; });
      var diff = arr2[0] + arr2[1] - arr2[2];
      var tipoAng = Math.abs(diff) < 1e-6 ? 'Triângulo retângulo (90°)' : (diff > 0 ? 'Triângulo acutângulo' : 'Triângulo obtusângulo (altura externa ou inclinada)');

      var area = (b * h) / 2;
      outEq.innerHTML = '<span class="m-var">A</span> = <span class="frac"><span class="num">' + b + ' · ' + h + '</span><span class="den">2</span></span> = <strong>' + fmt(area, 1) + ' u<sup>2</sup></strong>';
      outDet.innerHTML =
        '<div>• <strong>Classificação:</strong> ' + tipoAng + '.</div>' +
        '<div>• <strong>Invariância:</strong> ao mover <span class="m-var">C</span> ao longo da paralela, os outros lados mudam, mas <span class="m-var">b</span> e <span class="m-var">h</span> não — logo a área continua exatamente <strong>' + fmt(area, 1) + ' u<sup>2</sup></strong>!</div>';

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> Base b</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Altura perpendicular h</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> Vértice C móvel</span>';
    }

    function renderHeron() {
      var a = parseFloat(rngHa.value);
      var b = parseFloat(rngHb.value);
      var c = parseFloat(rngHc.value);

      valHa.textContent = fmt(a, 1) + ' u';
      valHb.textContent = fmt(b, 1) + ' u';
      valHc.textContent = fmt(c, 1) + ' u';

      limpar(gCena);
      desenharMalha(14, 12);

      var valido = (a + b > c + 1e-6) && (a + c > b + 1e-6) && (b + c > a + 1e-6);
      if (!valido) {
        txtSvg(gCena, px(7), py(6.5), 'Desigualdade triangular violada!', '#dc2626', 14, 800);
        txtSvg(gCena, px(7), py(5.3), 'A soma de dois lados deve ser maior que o terceiro.', '#475569', 11, 600);
        outEq.innerHTML = '<span style="color:var(--red);">Triângulo impossível com esses lados!</span>';
        outDet.innerHTML = '<div>• Para formar um triângulo, é obrigatório que cada lado seja menor que a soma dos outros dois.</div>';
        legBox.innerHTML = '';
        return;
      }

      var p = (a + b + c) / 2;
      var rad = p * (p - a) * (p - b) * (p - c);
      var area = Math.sqrt(rad);
      var h = (2 * area) / c;
      // Posição de C pela lei dos cossenos (base c de xA até xA + c)
      var dx = (b * b + c * c - a * a) / (2 * c);

      var xA = Math.max(1, 7 - c / 2);
      var xB = xA + c;
      var xC = xA + dx;
      var yBase = 1.2;
      var yTop = yBase + h;

      // Garante que xC não saia pela borda esquerda
      if (xC < 1) {
        var shiftX = 1 - xC;
        xA += shiftX;
        xB += shiftX;
        xC += shiftX;
      }

      // Escala isotrópica (1:1) para que triângulos equiláteros e ângulos sejam visualmente fiéis
      var ratioWH = cfg.w / cfg.h;
      var minSpanX = Math.max(14, Math.ceil(Math.max(xB, xC) + 1.5));
      var minSpanY = Math.max(10, Math.ceil(yTop + 1.5));
      var isoX = Math.max(minSpanX, Math.ceil(minSpanY * ratioWH));
      var isoY = Math.max(minSpanY, Math.ceil(isoX / ratioWH));
      limpar(gCena);
      desenharMalha(isoX, isoY);

      if (xC < xA) {
        gCena.appendChild(elSvg('line', { x1: px(xC), y1: py(yBase), x2: px(xA), y2: py(yBase), stroke: '#94a3b8', 'stroke-width': 1.3, 'stroke-dasharray': '3 3' }));
      } else if (xC > xB) {
        gCena.appendChild(elSvg('line', { x1: px(xB), y1: py(yBase), x2: px(xC), y2: py(yBase), stroke: '#94a3b8', 'stroke-width': 1.3, 'stroke-dasharray': '3 3' }));
      }

      gCena.appendChild(elSvg('polygon', {
        points: px(xA) + ',' + py(yBase) + ' ' + px(xB) + ',' + py(yBase) + ' ' + px(xC) + ',' + py(yTop),
        fill: 'rgba(22,163,74,0.18)', stroke: '#16a34a', 'stroke-width': 2.5
      }));

      gCena.appendChild(elSvg('line', {
        x1: px(xC), y1: py(yTop), x2: px(xC), y2: py(yBase),
        stroke: '#dc2626', 'stroke-width': 1.6, 'stroke-dasharray': '4 3'
      }));
      txtSvg(gCena, px(xC) + 6, py(yBase + h / 2), 'h ≈ ' + fmt(h, 2), '#dc2626', 9.5, 700, 'start');

      // Rótulos dos 3 lados
      txtSvg(gCena, px((xA + xB) / 2), py(yBase) + 16, 'c = ' + fmt(c, 1), '#6d28d9', 10.5, 800);
      txtSvg(gCena, px((xA + xC) / 2) - 8, py((yBase + yTop) / 2) - 4, 'b = ' + fmt(b, 1), '#15803d', 10.5, 800, 'end');
      txtSvg(gCena, px((xB + xC) / 2) + 8, py((yBase + yTop) / 2) - 4, 'a = ' + fmt(a, 1), '#1d4ed8', 10.5, 800, 'start');

      var ehEqui = Math.abs(a - b) < 1e-6 && Math.abs(b - c) < 1e-6;
      outEq.innerHTML = '<span class="m-var">A</span> = √(' + fmt(rad, 2) + ') ≈ <strong>' + fmt(area, 2) + ' u<sup>2</sup></strong>';
      var extraEqui = ehEqui
        ? '<div>• <strong>Equilátero:</strong> <span class="m-var">ℓ</span><sup>2</sup>√3 / 4 = ' + fmt(a * a / 4, 2) + '√3 ≈ <strong>' + fmt(area, 2) + ' u<sup>2</sup></strong> (confere!).</div>'
        : '';
      outDet.innerHTML =
        '<div>• <strong>Semiperímetro (<span class="m-var">p</span>):</strong> (' + fmt(a, 1) + ' + ' + fmt(b, 1) + ' + ' + fmt(c, 1) + ') / 2 = <strong>' + fmt(p, 2) + '</strong>.</div>' +
        '<div>• <strong>Fatores de Heron:</strong> ' + fmt(p, 2) + ' · ' + fmt(p - a, 2) + ' · ' + fmt(p - b, 2) + ' · ' + fmt(p - c, 2) + ' = ' + fmt(rad, 2) + '.</div>' +
        extraEqui;

      legBox.innerHTML =
        '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Triângulo válido pelos 3 lados</span>' +
        '<span class="legenda-item"><span class="legenda-cor" style="background:#dc2626;"></span> Altura correspondente h</span>';
    }

    function atualizar() {
      if (modo === 'cavalieri') renderCavalieri();
      else renderHeron();
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pM1.style.display = modo === 'cavalieri' ? 'block' : 'none';
        pM2.style.display = modo === 'heron' ? 'block' : 'none';
        atualizar();
      });
    });

    [rngB, rngH, rngXc, rngHa, rngHb, rngHc].forEach(function (r) {
      if (r) r.addEventListener('input', atualizar);
    });

    btnsPos.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var b = parseInt(rngB.value, 10);
        var tipo = btn.getAttribute('data-tipo');
        if (tipo === 'retangulo') rngXc.value = '2';
        else if (tipo === 'isosceles') rngXc.value = String(2 + b / 2);
        else rngXc.value = String(Math.min(14, 2 + b + 3));
        atualizar();
      });
    });

    btnsPreset.forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngHa.value = btn.getAttribute('data-a');
        rngHb.value = btn.getAttribute('data-b');
        rngHc.value = btn.getAttribute('data-c');
        atualizar();
      });
    });

    // Arraste horizontal do vértice C no SVG (Modo 1)
    function pontoSvg(e) {
      var pt = svg.createSVGPoint();
      var src = e.touches ? e.touches[0] : e;
      pt.x = src.clientX; pt.y = src.clientY;
      var ctm = svg.getScreenCTM();
      return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 0, y: 0 };
    }
    svg.addEventListener('pointerdown', function (e) {
      if (modo !== 'cavalieri') return;
      var p = pontoSvg(e);
      var xc = parseFloat(rngXc.value);
      var yTop = 1 + parseInt(rngH.value, 10);
      if (Math.hypot(p.x - px(xc), p.y - py(yTop)) < 22) {
        arrastando = true;
        if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId);
      }
    });
    svg.addEventListener('pointermove', function (e) {
      if (!arrastando || modo !== 'cavalieri') return;
      var p = pontoSvg(e);
      var xClamped = Math.max(0, Math.min(14, Math.round(invPx(p.x) * 2) / 2));
      rngXc.value = String(xClamped);
      renderCavalieri();
    });
    svg.addEventListener('pointerup', function () { arrastando = false; });
    svg.addEventListener('pointercancel', function () { arrastando = false; });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
