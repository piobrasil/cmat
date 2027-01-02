/* =========================================================================
   CMAT — Lab Gráfico CMAT (Construtor & Editor Lateral de Polígonos e Triângulos)
   100% offline • Padrão IIFE (compatível com file://, HTTP e PWA)
   ========================================================================= */
(function (global) {
  'use strict';

  var POLY_NAMES = {
    3: 'Triângulo', 4: 'Quadrilátero', 5: 'Pentágono', 6: 'Hexágono',
    7: 'Heptágono', 8: 'Octógono', 9: 'Eneágono', 10: 'Decágono',
    11: 'Undecágono', 12: 'Dodecágono'
  };

  function round4(v) { return Math.round(v * 10000) / 10000; }

  function solveCyclicRadii(sides) {
    var n = sides.length;
    var maxL = 0, sumAll = 0;
    for (var i = 0; i < n; i++) {
      if (sides[i] > maxL) maxL = sides[i];
      sumAll += sides[i];
    }
    if (maxL <= 0 || sumAll - maxL <= maxL + 1e-6) {
      return { error: 'Polígono impossível: o maior lado deve ser menor que a soma dos demais.' };
    }
    var angleSum = function (R) {
      var s = 0;
      for (var j = 0; j < n; j++) s += 2 * Math.asin(Math.min(1, sides[j] / (2 * R)));
      return s;
    };
    var lo = maxL * 0.5 + 1e-6;
    if (angleSum(lo) < 2 * Math.PI - 1e-6) {
      var maxIdx = sides.indexOf(maxL);
      var fObt = function (R) {
        var s = 0;
        for (var j = 0; j < n; j++) {
          var a = 2 * Math.asin(Math.min(1, sides[j] / (2 * R)));
          s += (j === maxIdx) ? (2 * Math.PI - a) : a;
        }
        return s;
      };
      var rLoO = lo, rHiO = sumAll * 2;
      for (var itO = 0; itO < 60; itO++) {
        var midO = 0.5 * (rLoO + rHiO);
        if (fObt(midO) > 2 * Math.PI) rLoO = midO; else rHiO = midO;
      }
      var RO = 0.5 * (rLoO + rHiO), angO = 0, ptsO = [];
      for (var kO = 0; kO < n; kO++) {
        ptsO.push({ x: RO * Math.cos(angO), y: RO * Math.sin(angO) });
        var daO = 2 * Math.asin(Math.min(1, sides[kO] / (2 * RO)));
        angO += (kO === maxIdx) ? (2 * Math.PI - daO) : daO;
      }
      return { R: RO, pts: ptsO };
    }
    var hi = lo * 2;
    while (angleSum(hi) > 2 * Math.PI && hi < sumAll * 100) hi *= 2;
    for (var it = 0; it < 64; it++) {
      var mid = 0.5 * (lo + hi);
      if (angleSum(mid) > 2 * Math.PI) lo = mid; else hi = mid;
    }
    var R = 0.5 * (lo + hi), pts = [], ang = 0;
    for (var k = 0; k < n; k++) {
      pts.push({ x: R * Math.cos(ang), y: R * Math.sin(ang) });
      ang += 2 * Math.asin(Math.min(1, sides[k] / (2 * R)));
    }
    return { R: R, pts: pts };
  }

  function mount(api) {
    var P = api.P;
    var G = api.G;

    var box = document.getElementById('lg-poly-builder');
    var titleEl = document.getElementById('lg-poly-title');
    var nInp = document.getElementById('lg-poly-n');
    var nameEl = document.getElementById('lg-poly-name');
    var kindRow = document.getElementById('lg-poly-kind-row');
    var fieldsEl = document.getElementById('lg-poly-fields');
    var infoEl = document.getElementById('lg-poly-info');
    var errEl = document.getElementById('lg-poly-err');
    var buildBtn = document.getElementById('lg-poly-build');
    var chkAng = document.getElementById('lg-poly-show-angles');
    var chkSides = document.getElementById('lg-poly-show-sides');
    if (!box || !nInp) return { openPolygonBuilder: function () {}, editPolygon: function () {} };

    var editingPolyId = null;
    var pState = {
      n: 3, kind: 'regular', triType: 'equilateral', quadType: 'rect',
      sideLen: 3, rotDeg: 0,
      triA: 4, triB: 4, triC: 3, triBase: 4, triLeg: 5, triCat1: 4, triCat2: 3, triSa: 5, triSb: 4, triSc: 6,
      qW: 5, qH: 3, qAng: 65, qB1: 6, qB2: 3, qD1: 6, qD2: 4,
      customSides: [3, 3.5, 2.8, 3.2, 3.4, 3, 3, 3, 3, 3, 3, 3]
    };

    var syncBuilderModeUi = function () {
      if (editingPolyId) {
        if (titleEl) titleEl.textContent = 'Editar Polígono';
        buildBtn.textContent = '✓ Aplicar alterações';
      } else {
        if (titleEl) titleEl.textContent = 'Construtor de Polígono';
        buildBtn.textContent = '+ Construir polígono';
      }
    };

    function computePolygonModel() {
      var n = pState.n, pts = null, infoLines = [], error = null;
      if (n === 3) {
        var t = pState.triType, triClsAng = '';
        if (t === 'equilateral') {
          var a = Number(pState.triA);
          if (!(a > 0)) error = 'Informe um lado positivo.';
          else {
            var hEq = a * Math.sqrt(3) / 2;
            pts = [{ x: -a / 2, y: -hEq / 3 }, { x: a / 2, y: -hEq / 3 }, { x: 0, y: (2 * hEq) / 3 }];
            infoLines.push('Equilátero • Acutângulo (60°–60°–60°)');
            infoLines.push('Altura h = ' + P.fmtNum(hEq, 2) + ' • P = ' + P.fmtNum(3 * a, 2) + ' • A = ' + P.fmtNum((a * hEq) / 2, 2));
          }
        } else if (t === 'isosceles') {
          var bIso = Number(pState.triBase), lIso = Number(pState.triLeg);
          if (!(bIso > 0 && lIso > 0)) error = 'Base e lados iguais devem ser positivos.';
          else if (2 * lIso <= bIso) error = 'Desigualdade triangular violada: é necessário 2 × lado > base.';
          else {
            var hIso = Math.sqrt(lIso * lIso - (bIso * bIso) / 4);
            pts = [{ x: -bIso / 2, y: -hIso / 3 }, { x: bIso / 2, y: -hIso / 3 }, { x: 0, y: (2 * hIso) / 3 }];
            var angBase = (Math.acos(bIso / (2 * lIso)) * 180) / Math.PI;
            var angTop = 180 - 2 * angBase;
            triClsAng = Math.abs(angTop - 90) < 0.08 ? 'Retângulo' : (angTop > 90 ? 'Obtusângulo' : 'Acutângulo');
            infoLines.push('Isósceles • ' + triClsAng + ' (' + P.fmtNum(angBase, 1) + '°–' + P.fmtNum(angBase, 1) + '°–' + P.fmtNum(angTop, 1) + '°)');
            infoLines.push('Altura h = ' + P.fmtNum(hIso, 2) + ' • P = ' + P.fmtNum(bIso + 2 * lIso, 2) + ' • A = ' + P.fmtNum((bIso * hIso) / 2, 2));
          }
        } else if (t === 'right') {
          var c1 = Number(pState.triCat1), c2 = Number(pState.triCat2);
          if (!(c1 > 0 && c2 > 0)) error = 'Os dois catetos devem ser positivos.';
          else {
            var hip = Math.hypot(c1, c2);
            pts = [{ x: -c1 / 3, y: -c2 / 3 }, { x: (2 * c1) / 3, y: -c2 / 3 }, { x: -c1 / 3, y: (2 * c2) / 3 }];
            var a1 = (Math.atan2(c2, c1) * 180) / Math.PI;
            infoLines.push('Retângulo • Hipotenusa = ' + P.fmtNum(hip, 2));
            infoLines.push('Ângulos: 90° • ' + P.fmtNum(a1, 1) + '° • ' + P.fmtNum(90 - a1, 1) + '°');
            infoLines.push('P = ' + P.fmtNum(c1 + c2 + hip, 2) + ' • A = ' + P.fmtNum((c1 * c2) / 2, 2));
          }
        } else {
          var sa = Number(pState.triSa), sb = Number(pState.triSb), sc = Number(pState.triSc);
          if (!(sa > 0 && sb > 0 && sc > 0)) error = 'Todos os três lados devem ser positivos.';
          else if (sa + sb <= sc || sa + sc <= sb || sb + sc <= sa) {
            error = 'Desigualdade triangular violada: cada lado deve ser menor que a soma dos outros dois.';
          } else {
            var xC = (sb * sb + sc * sc - sa * sa) / (2 * sc);
            var yC = Math.sqrt(Math.max(0, sb * sb - xC * xC));
            var cx = (sc + xC) / 3, cy = yC / 3;
            pts = [{ x: -cx, y: -cy }, { x: sc - cx, y: -cy }, { x: xC - cx, y: yC - cy }];
            var angA = (Math.acos(Math.max(-1, Math.min(1, (sb * sb + sc * sc - sa * sa) / (2 * sb * sc)))) * 180) / Math.PI;
            var angB = (Math.acos(Math.max(-1, Math.min(1, (sa * sa + sc * sc - sb * sb) / (2 * sa * sc)))) * 180) / Math.PI;
            var angC = 180 - angA - angB;
            var maxAng = Math.max(angA, angB, angC);
            var sideCls = (Math.abs(sa - sb) < 1e-4 && Math.abs(sb - sc) < 1e-4) ? 'Equilátero'
              : (Math.abs(sa - sb) < 1e-4 || Math.abs(sa - sc) < 1e-4 || Math.abs(sb - sc) < 1e-4) ? 'Isósceles' : 'Escaleno';
            triClsAng = Math.abs(maxAng - 90) < 0.08 ? 'Retângulo' : (maxAng > 90 ? 'Obtusângulo' : 'Acutângulo');
            var sp = (sa + sb + sc) / 2;
            var areaH = Math.sqrt(Math.max(0, sp * (sp - sa) * (sp - sb) * (sp - sc)));
            infoLines.push(sideCls + ' • ' + triClsAng);
            infoLines.push('Ângulos: ' + P.fmtNum(angA, 1) + '° • ' + P.fmtNum(angB, 1) + '° • ' + P.fmtNum(angC, 1) + '°');
            infoLines.push('P = ' + P.fmtNum(sa + sb + sc, 2) + ' • A = ' + P.fmtNum(areaH, 2));
          }
        }
      } else if (pState.kind === 'regular') {
        var L = Number(pState.sideLen);
        if (!(L > 0)) error = 'Informe um lado positivo.';
        else {
          var R = L / (2 * Math.sin(Math.PI / n));
          var ap = R * Math.cos(Math.PI / n);
          var angInt = ((n - 2) * 180) / n;
          var baseRot = (-Math.PI / 2) - (Math.PI / n) + ((Number(pState.rotDeg) || 0) * Math.PI) / 180;
          pts = [];
          for (var i = 0; i < n; i++) {
            var th = baseRot + (2 * Math.PI * i) / n;
            pts.push({ x: R * Math.cos(th), y: R * Math.sin(th) });
          }
          var per = n * L, ar = 0.5 * per * ap;
          infoLines.push(POLY_NAMES[n] + ' regular • Ângulo interno: ' + P.fmtNum(angInt, 1) + '°');
          infoLines.push('R = ' + P.fmtNum(R, 2) + ' • Apótema = ' + P.fmtNum(ap, 2));
          infoLines.push('P = ' + P.fmtNum(per, 2) + ' • A = ' + P.fmtNum(ar, 2));
        }
      } else if (n === 4) {
        var qt = pState.quadType;
        if (qt === 'rect') {
          var qw = Number(pState.qW), qh = Number(pState.qH);
          if (!(qw > 0 && qh > 0)) error = 'Base e altura devem ser positivas.';
          else {
            pts = [{ x: -qw / 2, y: -qh / 2 }, { x: qw / 2, y: -qh / 2 }, { x: qw / 2, y: qh / 2 }, { x: -qw / 2, y: qh / 2 }];
            infoLines.push('Retângulo • Diagonal = ' + P.fmtNum(Math.hypot(qw, qh), 2));
            infoLines.push('P = ' + P.fmtNum(2 * (qw + qh), 2) + ' • A = ' + P.fmtNum(qw * qh, 2));
          }
        } else if (qt === 'para') {
          var pb = Number(pState.qW), pl = Number(pState.qH), pa = Number(pState.qAng);
          if (!(pb > 0 && pl > 0 && pa > 5 && pa < 175)) error = 'Informe base/lado positivos e ângulo entre 5° e 175°.';
          else {
            var radP = (pa * Math.PI) / 180, dxP = pl * Math.cos(radP), dyP = pl * Math.sin(radP);
            var cpx = (pb + dxP) / 2, cpy = dyP / 2;
            pts = [{ x: -cpx, y: -cpy }, { x: pb - cpx, y: -cpy }, { x: pb + dxP - cpx, y: dyP - cpy }, { x: dxP - cpx, y: dyP - cpy }];
            infoLines.push('Paralelogramo • Altura h = ' + P.fmtNum(dyP, 2));
            infoLines.push('P = ' + P.fmtNum(2 * (pb + pl), 2) + ' • A = ' + P.fmtNum(pb * dyP, 2));
          }
        } else if (qt === 'trap') {
          var B = Number(pState.qB1), bT = Number(pState.qB2), hT = Number(pState.qH);
          if (!(B > 0 && bT > 0 && hT > 0)) error = 'Bases e altura devem ser positivas.';
          else {
            pts = [{ x: -B / 2, y: -hT / 2 }, { x: B / 2, y: -hT / 2 }, { x: bT / 2, y: hT / 2 }, { x: -bT / 2, y: hT / 2 }];
            var lat = Math.hypot((B - bT) / 2, hT);
            infoLines.push('Trapézio isósceles • Lado incl. = ' + P.fmtNum(lat, 2));
            infoLines.push('P = ' + P.fmtNum(B + bT + 2 * lat, 2) + ' • A = ' + P.fmtNum(((B + bT) * hT) / 2, 2));
          }
        } else {
          var d1 = Number(pState.qD1), d2 = Number(pState.qD2);
          if (!(d1 > 0 && d2 > 0)) error = 'As diagonais devem ser positivas.';
          else {
            pts = [{ x: 0, y: -d2 / 2 }, { x: d1 / 2, y: 0 }, { x: 0, y: d2 / 2 }, { x: -d1 / 2, y: 0 }];
            var lLos = Math.hypot(d1 / 2, d2 / 2);
            infoLines.push('Losango • Lado = ' + P.fmtNum(lLos, 2));
            infoLines.push('P = ' + P.fmtNum(4 * lLos, 2) + ' • A = ' + P.fmtNum((d1 * d2) / 2, 2));
          }
        }
      } else {
        var sArr = pState.customSides.slice(0, n).map(Number);
        if (sArr.some(function (v) { return !(v > 0); })) error = 'Todos os lados devem ser positivos.';
        else {
          var solved = solveCyclicRadii(sArr);
          if (solved.error) error = solved.error;
          else {
            var mx = 0, my = 0;
            solved.pts.forEach(function (q) { mx += q.x; my += q.y; });
            mx /= n; my /= n;
            pts = solved.pts.map(function (q) { return { x: q.x - mx, y: q.y - my }; });
            var perI = 0, ar2 = 0;
            for (var k = 0; k < n; k++) {
              perI += sArr[k];
              var aP = pts[k], bP = pts[(k + 1) % n];
              ar2 += aP.x * bP.y - bP.x * aP.y;
            }
            infoLines.push(POLY_NAMES[n] + ' irregular (inscrito, lados exatos)');
            infoLines.push('P = ' + P.fmtNum(perI, 2) + ' • A = ' + P.fmtNum(Math.abs(ar2) * 0.5, 2));
          }
        }
      }
      return { pts: pts, infoLines: infoLines, error: error };
    }

    function updatePolyPreview() {
      var model = computePolygonModel();
      if (model.error) {
        errEl.hidden = false; errEl.textContent = model.error;
        infoEl.hidden = true; buildBtn.disabled = true;
      } else {
        errEl.hidden = true; infoEl.hidden = false;
        infoEl.innerHTML = model.infoLines.map(function (ln) { return '<div>' + ln + '</div>'; }).join('');
        buildBtn.disabled = false;
      }
    }

    function addNumInput(lbl, val, step, min, max, onChange) {
      var wrap = document.createElement('label');
      wrap.className = 'lg-3d-ctrl-item';
      wrap.appendChild(document.createTextNode(lbl));
      var inp = document.createElement('input');
      inp.type = 'number'; inp.step = String(step || 0.5);
      if (min !== undefined) inp.min = String(min);
      if (max !== undefined) inp.max = String(max);
      inp.value = String(val);
      inp.addEventListener('input', function () {
        var v = parseFloat(inp.value);
        onChange(isFinite(v) ? v : NaN);
        updatePolyPreview();
      });
      wrap.appendChild(inp);
      fieldsEl.appendChild(wrap);
    }

    function renderPolyFields() {
      nInp.value = String(pState.n);
      nameEl.textContent = POLY_NAMES[pState.n] || (pState.n + '-ágono');
      document.querySelectorAll('#lg-poly-n-chips [data-pn]').forEach(function (b) {
        b.classList.toggle('ativo', parseInt(b.dataset.pn, 10) === pState.n);
      });
      kindRow.hidden = (pState.n === 3);
      document.querySelectorAll('#lg-poly-kind-row [data-pkind]').forEach(function (b) {
        b.classList.toggle('ativo', b.dataset.pkind === pState.kind);
      });
      fieldsEl.innerHTML = '';

      if (pState.n === 3) {
        var sub = document.createElement('div');
        sub.className = 'lg-poly-subchips';
        sub.style.gridColumn = '1 / -1';
        [
          { id: 'equilateral', lbl: 'Equilátero' }, { id: 'isosceles', lbl: 'Isósceles' },
          { id: 'right', lbl: 'Retângulo' }, { id: 'scalene', lbl: 'Escaleno (3 lados)' }
        ].forEach(function (item) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'lg-extra-chip' + (pState.triType === item.id ? ' ativo' : '');
          b.textContent = item.lbl;
          b.addEventListener('click', function () { pState.triType = item.id; renderPolyFields(); });
          sub.appendChild(b);
        });
        fieldsEl.appendChild(sub);

        if (pState.triType === 'equilateral') {
          addNumInput('Lado (a)', pState.triA, 0.5, 0.1, 100, function (v) { pState.triA = v; });
        } else if (pState.triType === 'isosceles') {
          addNumInput('Base (b)', pState.triBase, 0.5, 0.1, 100, function (v) { pState.triBase = v; });
          addNumInput('Lados iguais', pState.triLeg, 0.5, 0.1, 100, function (v) { pState.triLeg = v; });
        } else if (pState.triType === 'right') {
          addNumInput('Cateto b', pState.triCat1, 0.5, 0.1, 100, function (v) { pState.triCat1 = v; });
          addNumInput('Cateto c', pState.triCat2, 0.5, 0.1, 100, function (v) { pState.triCat2 = v; });
          var pitRow = document.createElement('div');
          pitRow.className = 'lg-poly-subchips';
          pitRow.style.gridColumn = '1 / -1';
          var pitLbl = document.createElement('span');
          pitLbl.style.cssText = 'font-size:0.68rem;font-weight:700;color:#475569;align-self:center;';
          pitLbl.textContent = 'Ternos:';
          pitRow.appendChild(pitLbl);
          [[3, 4], [6, 8], [5, 12]].forEach(function (pair) {
            var tb = document.createElement('button');
            tb.type = 'button'; tb.className = 'lg-extra-chip';
            tb.textContent = pair[0] + '-' + pair[1] + '-' + Math.hypot(pair[0], pair[1]);
            tb.addEventListener('click', function () { pState.triCat1 = pair[0]; pState.triCat2 = pair[1]; renderPolyFields(); });
            pitRow.appendChild(tb);
          });
          fieldsEl.appendChild(pitRow);
        } else {
          addNumInput('Lado a', pState.triSa, 0.5, 0.1, 100, function (v) { pState.triSa = v; });
          addNumInput('Lado b', pState.triSb, 0.5, 0.1, 100, function (v) { pState.triSb = v; });
          addNumInput('Lado c', pState.triSc, 0.5, 0.1, 100, function (v) { pState.triSc = v; });
        }
      } else if (pState.kind === 'regular') {
        addNumInput('Lado (L)', pState.sideLen, 0.5, 0.2, 100, function (v) { pState.sideLen = v; });
        addNumInput('Rotação (°)', pState.rotDeg, 5, -180, 180, function (v) { pState.rotDeg = isFinite(v) ? v : 0; });
      } else if (pState.n === 4) {
        var qSub = document.createElement('div');
        qSub.className = 'lg-poly-subchips';
        qSub.style.gridColumn = '1 / -1';
        [
          { id: 'rect', lbl: 'Retângulo' }, { id: 'para', lbl: 'Paralelogramo' },
          { id: 'trap', lbl: 'Trapézio' }, { id: 'rhombus', lbl: 'Losango' }
        ].forEach(function (it) {
          var qb = document.createElement('button');
          qb.type = 'button';
          qb.className = 'lg-extra-chip' + (pState.quadType === it.id ? ' ativo' : '');
          qb.textContent = it.lbl;
          qb.addEventListener('click', function () { pState.quadType = it.id; renderPolyFields(); });
          qSub.appendChild(qb);
        });
        fieldsEl.appendChild(qSub);

        if (pState.quadType === 'rect') {
          addNumInput('Base', pState.qW, 0.5, 0.2, 100, function (v) { pState.qW = v; });
          addNumInput('Altura', pState.qH, 0.5, 0.2, 100, function (v) { pState.qH = v; });
        } else if (pState.quadType === 'para') {
          addNumInput('Base', pState.qW, 0.5, 0.2, 100, function (v) { pState.qW = v; });
          addNumInput('Lado', pState.qH, 0.5, 0.2, 100, function (v) { pState.qH = v; });
          addNumInput('Ângulo (°)', pState.qAng, 5, 10, 170, function (v) { pState.qAng = v; });
        } else if (pState.quadType === 'trap') {
          addNumInput('Base maior', pState.qB1, 0.5, 0.2, 100, function (v) { pState.qB1 = v; });
          addNumInput('Base menor', pState.qB2, 0.5, 0.2, 100, function (v) { pState.qB2 = v; });
          addNumInput('Altura', pState.qH, 0.5, 0.2, 100, function (v) { pState.qH = v; });
        } else {
          addNumInput('Diagonal D', pState.qD1, 0.5, 0.2, 100, function (v) { pState.qD1 = v; });
          addNumInput('Diagonal d', pState.qD2, 0.5, 0.2, 100, function (v) { pState.qD2 = v; });
        }
      } else {
        var sGrid = document.createElement('div');
        sGrid.className = 'lg-poly-sides-grid';
        sGrid.style.gridColumn = '1 / -1';
        for (var si = 0; si < pState.n; si++) {
          (function (idx) {
            var cell = document.createElement('label');
            cell.className = 'lg-poly-side-cell';
            cell.appendChild(document.createTextNode('L' + (idx + 1)));
            var inp = document.createElement('input');
            inp.type = 'number'; inp.step = '0.25'; inp.min = '0.1';
            inp.value = String(pState.customSides[idx] || 3);
            inp.addEventListener('input', function () {
              var v = parseFloat(inp.value);
              pState.customSides[idx] = isFinite(v) ? v : NaN;
              updatePolyPreview();
            });
            cell.appendChild(inp);
            sGrid.appendChild(cell);
          })(si);
        }
        fieldsEl.appendChild(sGrid);
      }
      updatePolyPreview();
    }

    function attachHelpers(st, ptIds, color) {
      var segIds = [], msIds = [], angIds = [];
      if (chkSides.checked) {
        for (var i = 0; i < ptIds.length; i++) {
          var segId = G.makeId('seg'), msId = G.makeId('ms');
          st.geometry.push({ id: segId, type: 'segment', p1: ptIds[i], p2: ptIds[(i + 1) % ptIds.length], color: color, lineWidth: 1.5, visible: true });
          st.geometry.push({ id: msId, type: 'measure', target: segId, color: '#0f172a', visible: true });
          segIds.push(segId); msIds.push(msId);
        }
      }
      if (chkAng.checked) {
        for (var j = 0; j < ptIds.length; j++) {
          var angId = G.makeId('ang');
          st.geometry.push({
            id: angId, type: 'angle',
            p1: ptIds[(j - 1 + ptIds.length) % ptIds.length], vertex: ptIds[j], p3: ptIds[(j + 1) % ptIds.length],
            color: '#dc2626', visible: true
          });
          angIds.push(angId);
        }
      }
      return { segIds: segIds, msIds: msIds, angIds: angIds };
    }

    function snapshotMeta() {
      return {
        n: pState.n, kind: pState.kind, triType: pState.triType, quadType: pState.quadType,
        sideLen: pState.sideLen, rotDeg: pState.rotDeg,
        triA: pState.triA, triBase: pState.triBase, triLeg: pState.triLeg,
        triCat1: pState.triCat1, triCat2: pState.triCat2,
        triSa: pState.triSa, triSb: pState.triSb, triSc: pState.triSc,
        qW: pState.qW, qH: pState.qH, qAng: pState.qAng, qB1: pState.qB1, qB2: pState.qB2, qD1: pState.qD1, qD2: pState.qD2,
        customSides: pState.customSides.slice(),
        showAngles: !!chkAng.checked, showSides: !!chkSides.checked
      };
    }

    nInp.addEventListener('input', function () {
      var v = Math.max(3, Math.min(12, parseInt(nInp.value, 10) || 3));
      if (v !== pState.n) { pState.n = v; renderPolyFields(); }
    });
    document.querySelectorAll('#lg-poly-n-chips [data-pn]').forEach(function (b) {
      b.addEventListener('click', function () { pState.n = parseInt(b.dataset.pn, 10); renderPolyFields(); });
    });
    document.querySelectorAll('#lg-poly-kind-row [data-pkind]').forEach(function (b) {
      b.addEventListener('click', function () { pState.kind = b.dataset.pkind; renderPolyFields(); });
    });
    document.getElementById('lg-poly-close').addEventListener('click', function () {
      editingPolyId = null; syncBuilderModeUi(); box.hidden = true;
    });
    document.getElementById('lg-poly-freehand').addEventListener('click', function () {
      editingPolyId = null; syncBuilderModeUi(); box.hidden = true;
      api.setTool('polygon');
      api.toast('Clique nos vértices no plano e feche no 1º ponto');
    });

    buildBtn.addEventListener('click', function () {
      var model = computePolygonModel();
      if (model.error || !model.pts || model.pts.length < 3) return;
      var st = api.getState();
      var vp = api.getVp();

      if (editingPolyId) {
        var poly = st.geometry.find(function (g) { return g.id === editingPolyId; });
        if (poly && poly.points && poly.points.length >= 3) {
          var cxE = 0, cyE = 0, cntE = 0;
          poly.points.forEach(function (pid) {
            var po = st.geometry.find(function (g) { return g.id === pid; });
            if (po && po.computed) { cxE += po.computed.x; cyE += po.computed.y; cntE++; }
          });
          cxE = cntE ? cxE / cntE : 0; cyE = cntE ? cyE / cntE : 0;

          var oldAux = (poly.helperSegIds || []).concat(poly.helperMeasureIds || []).concat(poly.helperAngleIds || []);
          if (oldAux.length) st.geometry = st.geometry.filter(function (g) { return oldAux.indexOf(g.id) === -1; });

          var newPtIds = [];
          for (var ei = 0; ei < model.pts.length; ei++) {
            var qE = model.pts[ei], nx = round4(cxE + qE.x), ny = round4(cyE + qE.y);
            if (ei < poly.points.length) {
              var existing = st.geometry.find(function (g) { return g.id === poly.points[ei]; });
              if (existing && existing.type === 'point') {
                existing.x = nx; existing.y = ny; newPtIds.push(existing.id); continue;
              }
            }
            var addedPt = { id: G.makeId('pt'), type: 'point', x: nx, y: ny, label: G.nextPointLabel(st.geometry), color: '#1d4ed8', visible: true };
            st.geometry.push(addedPt); newPtIds.push(addedPt.id);
          }
          if (poly.points.length > model.pts.length) {
            poly.points.slice(model.pts.length).forEach(function (rid) {
              var stillUsed = st.geometry.some(function (g) {
                return g.id !== poly.id && (
                  (g.points && g.points.indexOf(rid) !== -1) ||
                  g.p1 === rid || g.p2 === rid || g.p3 === rid || g.vertex === rid || g.center === rid || g.rim === rid
                );
              });
              if (!stillUsed) st.geometry = st.geometry.filter(function (g) { return g.id !== rid; });
            });
          }
          poly.points = newPtIds;
          var hUpd = attachHelpers(st, newPtIds, poly.color || '#1d4ed8');
          poly.helperSegIds = hUpd.segIds; poly.helperMeasureIds = hUpd.msIds; poly.helperAngleIds = hUpd.angIds;
          poly.builderMeta = snapshotMeta();

          editingPolyId = null; syncBuilderModeUi(); box.hidden = true;
          vp.data.geometry = G.recompute(st.geometry);
          api.renderGeometryList(); vp.requestRender(); api.pushHistory(); api.setTool('move');
          api.toast('Polígono atualizado!');
          return;
        }
        editingPolyId = null; syncBuilderModeUi();
      }

      var bnd = vp.getBounds();
      var cx = Math.round(((bnd.xMin + bnd.xMax) * 0.5) * 2) / 2;
      var cy = Math.round(((bnd.yMin + bnd.yMax) * 0.5) * 2) / 2;
      var color = G.pickColor(st.geometry.length);
      var ptIds = [];
      model.pts.forEach(function (q) {
        var ptObj = { id: G.makeId('pt'), type: 'point', x: round4(cx + q.x), y: round4(cy + q.y), label: G.nextPointLabel(st.geometry), color: '#1d4ed8', visible: true };
        st.geometry.push(ptObj); ptIds.push(ptObj.id);
      });
      var polyObj = { id: G.makeId('poly'), type: 'polygon', points: ptIds, color: color, visible: true, builderMeta: snapshotMeta() };
      st.geometry.push(polyObj);
      var helpers = attachHelpers(st, ptIds, color);
      polyObj.helperSegIds = helpers.segIds; polyObj.helperMeasureIds = helpers.msIds; polyObj.helperAngleIds = helpers.angIds;

      vp.data.geometry = G.recompute(st.geometry);
      api.renderGeometryList(); vp.requestRender(); api.pushHistory(); api.setTool('move');
      api.toast((POLY_NAMES[pState.n] || 'Polígono') + ' construído! Arraste os vértices ou clique em Editar.');
    });

    function openPanel() {
      var st = api.getState();
      if (st.mode !== '2d') api.setMode('2d');
      var ws = document.getElementById('lg-workspace');
      if (ws && ws.classList.contains('sidebar-closed')) {
        ws.classList.remove('sidebar-closed');
        setTimeout(function () { api.getVp().resize(); }, 220);
      }
      box.hidden = false;
      renderPolyFields();
      document.getElementById('lg-sidebar-scroll').scrollTop = 0;
      api.setTool('move');
    }

    function editPolygon(polyId) {
      var st = api.getState();
      var poly = st.geometry.find(function (g) { return g.id === polyId && g.type === 'polygon'; });
      if (!poly) return;
      if (poly.builderMeta) {
        var m = poly.builderMeta;
        Object.keys(m).forEach(function (k) {
          if (k === 'customSides') pState.customSides = m.customSides.slice();
          else if (k === 'showAngles') chkAng.checked = !!m.showAngles;
          else if (k === 'showSides') chkSides.checked = !!m.showSides;
          else pState[k] = m[k];
        });
      } else if (poly.points && poly.points.length >= 3) {
        var nInf = Math.min(12, poly.points.length), lens = [];
        for (var i = 0; i < nInf; i++) {
          var a = st.geometry.find(function (g) { return g.id === poly.points[i]; });
          var b = st.geometry.find(function (g) { return g.id === poly.points[(i + 1) % nInf]; });
          if (a && b && a.computed && b.computed) lens.push(Math.round(Math.hypot(b.computed.x - a.computed.x, b.computed.y - a.computed.y) * 100) / 100);
          else lens.push(3);
        }
        pState.n = nInf;
        if (nInf === 3) { pState.triType = 'scalene'; pState.triSa = lens[1] || 4; pState.triSb = lens[2] || 4; pState.triSc = lens[0] || 4; }
        else { pState.kind = nInf >= 5 ? 'irregular' : 'regular'; pState.sideLen = lens[0] || 3; for (var li = 0; li < lens.length; li++) pState.customSides[li] = lens[li]; }
        chkAng.checked = !!(poly.helperAngleIds && poly.helperAngleIds.length);
        chkSides.checked = !!(poly.helperMeasureIds && poly.helperMeasureIds.length);
      }
      editingPolyId = poly.id;
      syncBuilderModeUi();
      openPanel();
    }

    function openPolygonBuilder(forceRegular) {
      editingPolyId = null;
      syncBuilderModeUi();
      if (forceRegular) { pState.n = pState.n < 4 ? 6 : pState.n; pState.kind = 'regular'; }
      openPanel();
    }

    renderPolyFields();
    return { openPolygonBuilder: openPolygonBuilder, editPolygon: editPolygon };
  }

  global.CMAT_LAB_POLYBUILDER = { mount: mount };
})(window);
