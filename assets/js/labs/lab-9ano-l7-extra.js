/* =========================================================================
   CMAT — Laboratórios Interativos do 9º Ano • Livro 7 (Lote 2A)
   Detecta automaticamente qual módulo está aberto pelo ID do <svg>:
     - svg-l7-revisao-leis   (mod-131-132: Senos × Cossenos & Área)
     - svg-l7-circ-elementos (mod-133: Circunferência, Círculo e Posições)
     - svg-l7-pol-insc-circ  (mod-134-135: Polígonos Inscritos & Circunscritos)
     - svg-l7-potencia-ponto (mod-144: Potência de um Ponto)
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

  /* 1. mod-131-132: Radar de Decisão Senos × Cossenos & Área */
  function initRevisaoLeis() {
    var svg = byId('svg-l7-revisao-leis');
    if (!svg) return;
    var g = byId('l7rl-cena');
    var modo = 'lal';
    var rng1 = byId('rng-l7rl-1'), rng2 = byId('rng-l7rl-2'), rng3 = byId('rng-l7rl-3');
    var lbl1 = byId('lbl-l7rl-1'), lbl2 = byId('lbl-l7rl-2'), lbl3 = byId('lbl-l7rl-3');
    var val1 = byId('val-l7rl-1'), val2 = byId('val-l7rl-2'), val3 = byId('val-l7rl-3');
    var outEq = byId('l7rl-eq'), outDet = byId('l7rl-det');

    function configControles() {
      if (modo === 'lal') {
        lbl1.innerHTML = 'Lado <strong>b</strong>'; rng1.min = 3; rng1.max = 12; rng1.value = 8;
        lbl2.innerHTML = 'Lado <strong>c</strong>'; rng2.min = 3; rng2.max = 12; rng2.value = 5;
        lbl3.innerHTML = 'Ângulo <strong>Â</strong>'; rng3.min = 30; rng3.max = 140; rng3.value = 60;
      } else if (modo === 'lll') {
        lbl1.innerHTML = 'Lado <strong>a</strong> (oposto a Â)'; rng1.min = 4; rng1.max = 12; rng1.value = 7;
        lbl2.innerHTML = 'Lado <strong>b</strong>'; rng2.min = 4; rng2.max = 12; rng2.value = 8;
        lbl3.innerHTML = 'Lado <strong>c</strong>'; rng3.min = 4; rng3.max = 12; rng3.value = 5;
      } else if (modo === 'ala') {
        lbl1.innerHTML = 'Lado <strong>a</strong>'; rng1.min = 4; rng1.max = 14; rng1.value = 10;
        lbl2.innerHTML = 'Ângulo <strong>Â</strong>'; rng2.min = 25; rng2.max = 110; rng2.value = 30;
        lbl3.innerHTML = 'Ângulo <strong>B̂</strong>'; rng3.min = 25; rng3.max = 110; rng3.value = 45;
      } else {
        lbl1.innerHTML = 'Lado <strong>b</strong>'; rng1.min = 3; rng1.max = 12; rng1.value = 8;
        lbl2.innerHTML = 'Lado <strong>c</strong>'; rng2.min = 3; rng2.max = 12; rng2.value = 6;
        lbl3.innerHTML = 'Ângulo <strong>Â</strong>'; rng3.min = 20; rng3.max = 150; rng3.value = 30;
      }
      render();
    }

    function render() {
      var v1 = Number(rng1.value), v2 = Number(rng2.value), v3 = Number(rng3.value);
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 24, width: 412, height: 256, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var ax = 0, ay = 0, bx = 0, by = 0, cx = 0, cy = 0;
      if (modo === 'lal' || modo === 'area') {
        var b = v1, c = v2, angA = v3;
        val1.textContent = b; val2.textContent = c; val3.textContent = angA + '°';
        var rad = angA * Math.PI / 180;
        ax = 0; ay = 0; cx = b; cy = 0; bx = c * Math.cos(rad); by = c * Math.sin(rad);
        var a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad));
        var area = 0.5 * b * c * Math.sin(rad);
        if (modo === 'lal') {
          outEq.innerHTML = 'Use a <strong>Lei dos Cossenos</strong> → a ≈ <strong>' + fmt(a, 2) + '</strong>';
          outDet.innerHTML = '• Dados: 2 lados (b, c) e o ângulo entre eles (Â) — formato <strong>LAL</strong>.<br>• a² = ' + b + '² + ' + c + '² − 2·' + b + '·' + c + '·cos ' + angA + '° = ' + fmt(a * a, 2);
        } else {
          outEq.innerHTML = 'Área = ½ · ' + b + ' · ' + c + ' · sen ' + angA + '° ≈ <strong>' + fmt(area, 2) + ' u²</strong>';
          outDet.innerHTML = '• A área trigonométrica dispensa descobrir a altura perpendicular.<br>• sen ' + angA + '° ≈ ' + fmt(Math.sin(rad), 3);
        }
      } else if (modo === 'lll') {
        var aL = v1, bL = v2, cL = v3;
        val1.textContent = aL; val2.textContent = bL; val3.textContent = cL;
        if (aL + bL <= cL || aL + cL <= bL || bL + cL <= aL) {
          outEq.innerHTML = '<span style="color:var(--red);">Não forma triângulo!</span>';
          outDet.innerHTML = 'Cada lado deve ser menor que a soma dos outros dois.';
          txt(g, 230, 152, 'Desigualdade triangular violada!', '#dc2626', 13, 800);
          return;
        }
        var cosA = (bL * bL + cL * cL - aL * aL) / (2 * bL * cL);
        var angRes = Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;
        ax = 0; ay = 0; cx = bL; cy = 0;
        bx = cL * cosA; by = cL * Math.sin(angRes * Math.PI / 180);
        outEq.innerHTML = 'Use a <strong>Lei dos Cossenos</strong> → Â ≈ <strong>' + fmt(angRes, 1) + '°</strong>';
        outDet.innerHTML = '• Dados: os 3 lados — formato <strong>LLL</strong> (não há nenhum ângulo).<br>• cos Â = (' + bL + '² + ' + cL + '² − ' + aL + '²) / (2·' + bL + '·' + cL + ') ≈ ' + fmt(cosA, 3);
      } else {
        var aS = v1, Adeg = v2, Bdeg = v3;
        if (Adeg + Bdeg >= 165) { Bdeg = 165 - Adeg; rng3.value = String(Bdeg); }
        var Cdeg = 180 - Adeg - Bdeg;
        val1.textContent = aS; val2.textContent = Adeg + '°'; val3.textContent = Bdeg + '°';
        var bS = aS * Math.sin(Bdeg * Math.PI / 180) / Math.sin(Adeg * Math.PI / 180);
        var cS = aS * Math.sin(Cdeg * Math.PI / 180) / Math.sin(Adeg * Math.PI / 180);
        ax = 0; ay = 0; cx = bS; cy = 0;
        bx = cS * Math.cos(Adeg * Math.PI / 180); by = cS * Math.sin(Adeg * Math.PI / 180);
        outEq.innerHTML = 'Use a <strong>Lei dos Senos</strong> → b ≈ <strong>' + fmt(bS, 2) + '</strong>';
        outDet.innerHTML = '• Dados: par oposto (a e Â) + outro ângulo (B̂) — formato <strong>ALA</strong>.<br>• Ĉ = 180° − ' + Adeg + '° − ' + Bdeg + '° = ' + Cdeg + '° • a/sen Â = b/sen B̂.';
      }

      // Escala e centralização
      var minX = Math.min(ax, bx, cx), maxX = Math.max(ax, bx, cx);
      var minY = Math.min(ay, by, cy), maxY = Math.max(ay, by, cy);
      var esc = Math.min(300 / Math.max(1, maxX - minX), 185 / Math.max(1, maxY - minY));
      var offX = 230 - ((minX + maxX) / 2) * esc;
      var offY = 160 + ((minY + maxY) / 2) * esc;
      var pA = [offX + ax * esc, offY - ay * esc];
      var pB = [offX + bx * esc, offY - by * esc];
      var pC = [offX + cx * esc, offY - cy * esc];

      g.appendChild(el('polygon', {
        points: pts([pA, pB, pC]),
        fill: modo === 'area' ? 'rgba(22,163,74,0.20)' : 'rgba(37,99,235,0.16)',
        stroke: '#2563eb', 'stroke-width': 2.4
      }));
      // Destaque incógnita em roxo
      if (modo === 'lal') {
        g.appendChild(el('line', { x1: pB[0], y1: pB[1], x2: pC[0], y2: pC[1], stroke: '#7c3aed', 'stroke-width': 3.4 }));
      } else if (modo === 'ala') {
        g.appendChild(el('line', { x1: pA[0], y1: pA[1], x2: pC[0], y2: pC[1], stroke: '#7c3aed', 'stroke-width': 3.4 }));
      }
      txt(g, pA[0] - 12, pA[1] + 12, 'A', '#1d4ed8', 11.5, 800);
      txt(g, pB[0], pB[1] - 10, 'B', '#1d4ed8', 11.5, 800);
      txt(g, pC[0] + 12, pC[1] + 12, 'C', '#1d4ed8', 11.5, 800);
      txt(g, (pA[0] + pC[0]) / 2, pA[1] + 18, modo === 'ala' ? 'b = ?' : ('b = ' + fmt(Math.hypot(cx - ax, cy - ay), 1)), '#334155', 10.5, 700);
      txt(g, (pB[0] + pC[0]) / 2 + 12, (pB[1] + pC[1]) / 2 - 4, modo === 'lal' ? 'a = ?' : ('a = ' + fmt(Math.hypot(cx - bx, cy - by), 1)), modo === 'lal' ? '#6d28d9' : '#334155', 10.5, 800);
    }

    document.querySelectorAll('.btn-l7rl-modo').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-modo');
        document.querySelectorAll('.btn-l7rl-modo').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        configControles();
      });
    });
    [rng1, rng2, rng3].forEach(function (r) { r.addEventListener('input', render); });
    configControles();
  }

  /* 2. mod-133: Circunferência, Círculo e Posições Relativas */
  function initCircElementos() {
    var svg = byId('svg-l7-circ-elementos');
    if (!svg) return;
    var g = byId('l7ce-cena');
    var modo = 'elem';
    var rngR = byId('rng-l7ce-R'), rngAng = byId('rng-l7ce-ang'), rngD = byId('rng-l7ce-d');
    var chkCirc = byId('chk-l7ce-fill');
    var valR = byId('val-l7ce-R'), valAng = byId('val-l7ce-ang'), valD = byId('val-l7ce-d');
    var outEq = byId('l7ce-eq'), outDet = byId('l7ce-det');

    function render() {
      var R = Number(rngR.value), ang = Number(rngAng.value), d = Number(rngD.value);
      valR.textContent = R + ' u'; valAng.textContent = ang + '°'; valD.textContent = fmt(d, 1) + ' u';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      var cx = 200, cy = 155, esc = 20;
      var rPx = R * esc;

      g.appendChild(el('circle', {
        cx: cx, cy: cy, r: rPx,
        fill: chkCirc.checked ? 'rgba(37,99,235,0.16)' : 'none',
        stroke: '#2563eb', 'stroke-width': 2.5
      }));
      g.appendChild(el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#0f172a' }));
      txt(g, cx - 8, cy + 12, 'O', '#0f172a', 10.5, 800, 'end');

      if (modo === 'elem') {
        var rad = (ang / 2) * Math.PI / 180;
        var pA = [cx + rPx * Math.cos(-rad), cy - rPx * Math.sin(-rad)];
        var pB = [cx + rPx * Math.cos(rad), cy - rPx * Math.sin(rad)];
        // Diâmetro horizontal
        g.appendChild(el('line', { x1: cx - rPx, y1: cy, x2: cx + rPx, y2: cy, stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }));
        // Raio OA
        g.appendChild(el('line', { x1: cx, y1: cy, x2: pA[0], y2: pA[1], stroke: '#16a34a', 'stroke-width': 2.2 }));
        // Corda AB
        g.appendChild(el('line', { x1: pA[0], y1: pA[1], x2: pB[0], y2: pB[1], stroke: '#dc2626', 'stroke-width': 2.6 }));
        g.appendChild(el('circle', { cx: pA[0], cy: pA[1], r: 4, fill: '#dc2626' }));
        g.appendChild(el('circle', { cx: pB[0], cy: pB[1], r: 4, fill: '#dc2626' }));
        var corda = 2 * R * Math.sin(rad);
        var flecha = R * (1 - Math.cos(rad));
        outEq.innerHTML = 'Diâmetro = <strong>' + (2 * R) + ' u</strong> • Corda AB ≈ <strong>' + fmt(corda, 2) + ' u</strong>';
        outDet.innerHTML = '• ' + (chkCirc.checked ? '<strong>Círculo</strong> (borda + interior).' : '<strong>Circunferência</strong> (apenas a borda).') + '<br>• Quando θ = 180°, a corda atinge seu maior tamanho: o diâmetro!<br>• Flecha ≈ ' + fmt(flecha, 2) + ' u.';
      } else {
        var rx = cx + d * esc;
        var posR = Math.abs(d - R) < 0.08 ? 'TANGENTE' : (d < R ? 'SECANTE' : 'EXTERNA');
        var corR = posR === 'TANGENTE' ? '#16a34a' : (posR === 'SECANTE' ? '#7c3aed' : '#dc2626');
        g.appendChild(el('line', { x1: rx, y1: 30, x2: rx, y2: 280, stroke: corR, 'stroke-width': 2.6 }));
        g.appendChild(el('line', { x1: cx, y1: cy, x2: rx, y2: cy, stroke: '#334155', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }));
        g.appendChild(el('circle', { cx: rx, cy: cy, r: 4.5, fill: corR, stroke: '#fff', 'stroke-width': 1.5 }));
        txt(g, rx + 7, cy - 8, 'P', corR, 11, 800, 'start');
        var posP = Math.abs(d - R) < 0.08 ? 'PERTENCE à circunferência' : (d < R ? 'INTERNO' : 'EXTERNO');
        outEq.innerHTML = 'Reta: <strong style="color:' + corR + ';">' + posR + '</strong> (d ' + (d < R ? '<' : (d > R ? '>' : '=')) + ' R)';
        outDet.innerHTML = '• Ponto P (distância d = ' + fmt(d, 1) + ' u): <strong>' + posP + '</strong>.<br>• ' + (posR === 'TANGENTE' ? 'A reta tangente é sempre perpendicular ao raio no ponto de tangência!' : (posR === 'SECANTE' ? 'Corta a circunferência em 2 pontos distintos.' : 'Não toca a circunferência (0 pontos comuns).'));
      }
    }

    document.querySelectorAll('.btn-l7ce-modo').forEach(function (b) {
      b.addEventListener('click', function () {
        modo = b.getAttribute('data-modo');
        document.querySelectorAll('.btn-l7ce-modo').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        byId('l7ce-p-elem').style.display = modo === 'elem' ? '' : 'none';
        byId('l7ce-p-pos').style.display = modo === 'pos' ? '' : 'none';
        render();
      });
    });
    [rngR, rngAng, rngD].forEach(function (r) { r.addEventListener('input', render); });
    chkCirc.addEventListener('change', render);
    render();
  }

  /* 3. mod-134-135: Polígonos Inscritos & Circunscritos */
  function initPolInscCirc() {
    var svg = byId('svg-l7-pol-insc-circ');
    if (!svg) return;
    var g = byId('l7ic-cena');
    var rngN = byId('rng-l7ic-n'), rngR = byId('rng-l7ic-R');
    var chkIn = byId('chk-l7ic-in'), chkOut = byId('chk-l7ic-out'), chkAp = byId('chk-l7ic-ap');
    var valN = byId('val-l7ic-n'), valR = byId('val-l7ic-R');
    var outEq = byId('l7ic-eq'), outDet = byId('l7ic-det');

    function render() {
      var n = Number(rngN.value), R = Number(rngR.value);
      valN.textContent = n + ' lados'; valR.textContent = R + ' cm';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));
      var cx = 230, cy = 154;
      var rPx = 78;
      var rcPx = rPx / Math.cos(Math.PI / n);
      var esc = Math.min(1, 114 / rcPx);
      var rr = rPx * esc, rc = rcPx * esc;

      function poli(rad, off) {
        var a = [];
        for (var i = 0; i < n; i++) {
          var th = off + (i * 2 * Math.PI) / n;
          a.push([cx + rad * Math.cos(th), cy - rad * Math.sin(th)]);
        }
        return a;
      }

      if (chkOut.checked) {
        g.appendChild(el('polygon', { points: pts(poli(rc, Math.PI / 2 + Math.PI / n)), fill: 'rgba(124,58,237,0.12)', stroke: '#7c3aed', 'stroke-width': 2 }));
      }
      g.appendChild(el('circle', { cx: cx, cy: cy, r: rr, fill: 'rgba(22,163,74,0.08)', stroke: '#16a34a', 'stroke-width': 2.2 }));
      var pIn = poli(rr, Math.PI / 2);
      if (chkIn.checked) {
        g.appendChild(el('polygon', { points: pts(pIn), fill: 'rgba(37,99,235,0.18)', stroke: '#2563eb', 'stroke-width': 2 }));
      }
      if (chkAp.checked && n >= 3) {
        var mx = (pIn[0][0] + pIn[1][0]) / 2, my = (pIn[0][1] + pIn[1][1]) / 2;
        g.appendChild(el('line', { x1: cx, y1: cy, x2: pIn[0][0], y2: pIn[0][1], stroke: '#0f172a', 'stroke-width': 1.8 }));
        g.appendChild(el('line', { x1: cx, y1: cy, x2: mx, y2: my, stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }));
        txt(g, (cx + mx) / 2 - 8, (cy + my) / 2, 'a', '#dc2626', 10.5, 800, 'end');
      }
      g.appendChild(el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#0f172a' }));

      var lIn = 2 * R * Math.sin(Math.PI / n);
      var aIn = R * Math.cos(Math.PI / n);
      var lOut = 2 * R * Math.tan(Math.PI / n);
      var areaIn = (n * lIn * aIn) / 2;
      var areaCirc = Math.PI * R * R;
      var areaOut = (n * lOut * R) / 2;
      outEq.innerHTML = 'α<sub>c</sub> = ' + fmt(360 / n, 1) + '° • ℓ<sub>in</sub> ≈ <strong>' + fmt(lIn, 2) + ' cm</strong>';
      outDet.innerHTML =
        '• <strong>Apótema (inscrito):</strong> ' + fmt(aIn, 2) + ' cm | <strong>ℓ<sub>circ</sub>:</strong> ' + fmt(lOut, 2) + ' cm<br>' +
        '• <strong>Áreas:</strong> ' + fmt(areaIn, 1) + ' &lt; <strong>' + fmt(areaCirc, 1) + ' (círculo)</strong> &lt; ' + fmt(areaOut, 1) + ' cm²';
    }

    [rngN, rngR].forEach(function (r) { r.addEventListener('input', render); });
    [chkIn, chkOut, chkAp].forEach(function (c) { c.addEventListener('change', render); });
    render();
  }

  /* 4. mod-144: Potência de um Ponto */
  function initPotenciaPonto() {
    var svg = byId('svg-l7-potencia-ponto');
    if (!svg) return;
    var g = byId('l7pp-cena');
    var rngR = byId('rng-l7pp-R'), rngD = byId('rng-l7pp-d'), rngAng = byId('rng-l7pp-ang');
    var valR = byId('val-l7pp-R'), valD = byId('val-l7pp-d'), valAng = byId('val-l7pp-ang');
    var outEq = byId('l7pp-eq'), outDet = byId('l7pp-det');

    function render() {
      var R = Number(rngR.value), d = Number(rngD.value), angDeg = Number(rngAng.value);
      valR.textContent = R + ' u'; valD.textContent = fmt(d, 1) + ' u'; valAng.textContent = angDeg + '°';
      limpar(g);
      g.appendChild(el('rect', { x: 24, y: 20, width: 412, height: 270, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1 }));

      var esc = 20, cx = 180, cy = 155;
      var Px = cx + d * esc, Py = cy;
      g.appendChild(el('circle', { cx: cx, cy: cy, r: R * esc, fill: 'rgba(37,99,235,0.08)', stroke: '#2563eb', 'stroke-width': 2.2 }));
      g.appendChild(el('line', { x1: cx, y1: cy, x2: Px, y2: Py, stroke: '#94a3b8', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }));

      var pot = d * d - R * R;
      var tipo = Math.abs(pot) < 0.05 ? 'Sobre a circunferência' : (pot > 0 ? 'Externo' : 'Interno');
      var corP = pot > 0 ? '#16a34a' : (pot < 0 ? '#7c3aed' : '#d97706');

      var rad = angDeg * Math.PI / 180;
      var ux = -Math.cos(rad), uy = Math.sin(rad);
      var bC = 2 * d * ux;
      var cC = pot;
      var disc = bC * bC - 4 * cC;

      if (disc >= 0) {
        var s1 = (-bC - Math.sqrt(disc)) / 2;
        var s2 = (-bC + Math.sqrt(disc)) / 2;
        var Ax = Px + s1 * esc * ux, Ay = Py + s1 * esc * uy;
        var Bx = Px + s2 * esc * ux, By = Py + s2 * esc * uy;
        g.appendChild(el('line', { x1: pot > 0 ? Px : Ax, y1: pot > 0 ? Py : Ay, x2: Bx, y2: By, stroke: '#2563eb', 'stroke-width': 2.4 }));
        g.appendChild(el('circle', { cx: Ax, cy: Ay, r: 4, fill: '#2563eb' }));
        g.appendChild(el('circle', { cx: Bx, cy: By, r: 4, fill: '#2563eb' }));
        txt(g, Ax, Ay - 9, 'A', '#1d4ed8', 10, 800);
        txt(g, Bx - 9, By - 8, 'B', '#1d4ed8', 10, 800);
        var prod = Math.abs(s1 * s2);
        outDet.innerHTML =
          '• Posição: <strong style="color:' + corP + ';">' + tipo + '</strong><br>' +
          '• |PA| ≈ ' + fmt(Math.abs(s1), 2) + ' • |PB| ≈ ' + fmt(Math.abs(s2), 2) + ' ⇒ <strong>PA·PB = ' + fmt(prod, 2) + '</strong><br>' +
          (pot > 0 ? ('• Segmento tangente: <strong>PT = √' + fmt(pot, 2) + ' ≈ ' + fmt(Math.sqrt(pot), 2) + ' u</strong>') : '• Como d &lt; R, a potência é negativa (representa cordas internas).');
      } else {
        outDet.innerHTML =
          '• Posição: <strong style="color:' + corP + ';">' + tipo + '</strong><br>' +
          '• Essa reta não cruza a circunferência (reduza o ângulo θ!).<br>' +
          '• Segmento tangente possível: <strong>PT ≈ ' + fmt(Math.sqrt(pot), 2) + ' u</strong>';
      }

      g.appendChild(el('circle', { cx: cx, cy: cy, r: 3.5, fill: '#0f172a' }));
      g.appendChild(el('circle', { cx: Px, cy: Py, r: 5.5, fill: '#dc2626', stroke: '#fff', 'stroke-width': 1.8 }));
      txt(g, cx - 8, cy + 12, 'O', '#0f172a', 10.5, 800, 'end');
      txt(g, Px + 8, Py - 8, 'P', '#dc2626', 11, 800, 'start');
      outEq.innerHTML = 'Pot(P) = d² − R² = <strong style="color:' + corP + ';">' + (pot > 0 ? '+' : '') + fmt(pot, 2) + '</strong>';
    }

    [rngR, rngD, rngAng].forEach(function (r) { r.addEventListener('input', render); });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initRevisaoLeis();
    initCircElementos();
    initPolInscCirc();
    initPotenciaPonto();
  });
})();
