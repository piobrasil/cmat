/* =========================================================================
   CMAT — Laboratório Interativo: Estação Ângulos na Circunferência
   Livro 7 • Grupo 9 • Módulo 141 (Ângulos na circunferência)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 192;
  var R = 116;
  var modoAtual = 'central'; // 'central', 'exc_int', 'exc_ext'

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    var r = Math.round(v * 100) / 100;
    if (Math.abs(r) < 0.005) return '0';
    var c = typeof casas === 'number' ? casas : 1;
    var s = Number(r).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
    return s.replace('-', '−');
  }

  function ptCirc(deg, r) {
    var rad = (deg * Math.PI) / 180;
    return { x: CX + (r || R) * Math.cos(rad), y: CY + (r || R) * Math.sin(rad) };
  }

  function intersecaoRetas(p1, p2, p3, p4) {
    var den = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
    if (Math.abs(den) < 1e-6) return null;
    var px = ((p1.x * p2.y - p1.y * p2.x) * (p3.x - p4.x) - (p1.x - p2.x) * (p3.x * p4.y - p3.y * p4.x)) / den;
    var py = ((p1.x * p2.y - p1.y * p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x * p4.y - p3.y * p4.x)) / den;
    return { x: px, y: py };
  }

  function atualizar() {
    var rngAB = byId('rng-ac-ab');
    var rngP = byId('rng-ac-p');
    var rngCD = byId('rng-ac-cd');
    if (!rngAB || !rngP || !rngCD) return;

    var arcoAB = parseInt(rngAB.value, 10);
    var posP = parseInt(rngP.value, 10);
    var arcoCD = parseInt(rngCD.value, 10);

    var grpP = byId('grp-ac-p');
    var grpCD = byId('grp-ac-cd');
    if (grpP) grpP.style.display = modoAtual === 'central' ? '' : 'none';
    if (grpCD) grpCD.style.display = modoAtual === 'central' ? 'none' : '';

    if (modoAtual !== 'central' && arcoAB > 150) {
      arcoAB = 150;
      rngAB.value = '150';
    }
    if (modoAtual === 'exc_ext' && arcoCD > arcoAB - 20) {
      arcoCD = Math.max(20, arcoAB - 20);
      rngCD.value = String(arcoCD);
    }

    byId('val-ac-ab').textContent = arcoAB + '°';
    byId('val-ac-p').textContent = posP + '%';
    byId('val-ac-cd').textContent = arcoCD + '°';

    var g = byId('ac-desenho');
    if (!g) return;
    var html = '';

    html += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"></circle>';

    if (modoAtual === 'central') {
      // Arco AB centrado em 90° (parte inferior)
      var degA = 90 - arcoAB / 2;
      var degB = 90 + arcoAB / 2;
      var pA = ptCirc(degA);
      var pB = ptCirc(degB);

      // P percorre o arco complementar pelo topo (de degB até degA+360)
      var spanComp = 360 - arcoAB;
      var degP = degB + (posP / 100) * spanComp;
      var pP = ptCirc(degP);

      // Arco AB destacado em azul
      var largeAB = arcoAB > 180 ? 1 : 0;
      html += '<path d="M ' + pA.x.toFixed(1) + ' ' + pA.y.toFixed(1) + ' A ' + R + ' ' + R + ' 0 ' + largeAB + ' 1 ' + pB.x.toFixed(1) + ' ' + pB.y.toFixed(1) + '" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"></path>';

      // Setor central suave
      html += '<path d="M ' + CX + ' ' + CY + ' L ' + pA.x.toFixed(1) + ' ' + pA.y.toFixed(1) + ' A ' + R + ' ' + R + ' 0 ' + largeAB + ' 1 ' + pB.x.toFixed(1) + ' ' + pB.y.toFixed(1) + ' Z" fill="rgba(124,58,237,0.12)" stroke="none"></path>';

      // Raios OA e OB (ângulo central)
      html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + pA.x.toFixed(1) + '" y2="' + pA.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="4 3"></line>';
      html += '<line x1="' + CX + '" y1="' + CY + '" x2="' + pB.x.toFixed(1) + '" y2="' + pB.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="4 3"></line>';

      // Cordas PA e PB (ângulo inscrito)
      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + pA.x.toFixed(1) + '" y2="' + pA.y.toFixed(1) + '" stroke="#16a34a" stroke-width="2.6"></line>';
      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + pB.x.toFixed(1) + '" y2="' + pB.y.toFixed(1) + '" stroke="#16a34a" stroke-width="2.6"></line>';

      // Se arcoAB == 180, desenhar símbolo de 90° em P
      if (arcoAB === 180) {
        var u1x = pA.x - pP.x, u1y = pA.y - pP.y;
        var l1 = Math.hypot(u1x, u1y) || 1;
        u1x /= l1; u1y /= l1;
        var u2x = pB.x - pP.x, u2y = pB.y - pP.y;
        var l2 = Math.hypot(u2x, u2y) || 1;
        u2x /= l2; u2y /= l2;
        var sq = 13;
        html += '<polyline points="' +
          (pP.x + u1x * sq).toFixed(1) + ',' + (pP.y + u1y * sq).toFixed(1) + ' ' +
          (pP.x + (u1x + u2x) * sq).toFixed(1) + ',' + (pP.y + (u1y + u2y) * sq).toFixed(1) + ' ' +
          (pP.x + u2x * sq).toFixed(1) + ',' + (pP.y + u2y * sq).toFixed(1) +
          '" fill="rgba(22,163,74,0.18)" stroke="#16a34a" stroke-width="2"></polyline>';
      }

      // Centro e vértices
      html += '<circle cx="' + CX + '" cy="' + CY + '" r="4.2" fill="#7c3aed"></circle>';
      html += '<text x="' + (CX + 8) + '" y="' + (CY - 6) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">O (' + arcoAB + '°)</text>';

      var lA = ptCirc(degA, R + 15);
      var lB = ptCirc(degB, R + 15);
      var lP = ptCirc(degP, R + 16);
      html += '<circle cx="' + pA.x.toFixed(1) + '" cy="' + pA.y.toFixed(1) + '" r="4.8" fill="#2563eb" stroke="#ffffff" stroke-width="1.6"></circle>';
      html += '<circle cx="' + pB.x.toFixed(1) + '" cy="' + pB.y.toFixed(1) + '" r="4.8" fill="#2563eb" stroke="#ffffff" stroke-width="1.6"></circle>';
      html += '<circle cx="' + pP.x.toFixed(1) + '" cy="' + pP.y.toFixed(1) + '" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.8"></circle>';
      html += '<text x="' + lA.x.toFixed(1) + '" y="' + (lA.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">A</text>';
      html += '<text x="' + lB.x.toFixed(1) + '" y="' + (lB.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">B</text>';
      html += '<text x="' + lP.x.toFixed(1) + '" y="' + (lP.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#15803d">P (' + fmtNum(arcoAB / 2, 1) + '°)</text>';

      var angInsc = arcoAB / 2;
      byId('ac-formula').innerHTML = 'α (central) = ' + arcoAB + '° &nbsp;|&nbsp; β (inscrito) = ' + fmtNum(angInsc, 1) + '°';
      byId('ac-detalhe').innerHTML =
        '<strong>Regra:</strong> β = <span class="frac"><span class="num">AB̂</span><span class="den">2</span></span> = ' + arcoAB + '° ÷ 2 = <strong>' + fmtNum(angInsc, 1) + '°</strong>.' +
        (arcoAB === 180 ? '<br/><span style="color:var(--green); font-weight:800;">Caso especial: todo ângulo inscrito no semicírculo mede 90°!</span>' : '<br/>Deslize o vértice <strong>P</strong>: o ângulo inscrito permanece <strong>constante em ' + fmtNum(angInsc, 1) + '°</strong>!');
    } else if (modoAtual === 'exc_int') {
      // Excêntrico interior: AB em baixo (90° ± α/2), CD em cima (270° ± β/2)
      var a1 = 90 - arcoAB / 2, a2 = 90 + arcoAB / 2;
      var c1 = 270 - arcoCD / 2, c2 = 270 + arcoCD / 2;
      var pA = ptCirc(a1), pB = ptCirc(a2);
      var pC = ptCirc(c1), pD = ptCirc(c2);
      var pInt = intersecaoRetas(pA, pD, pB, pC) || { x: CX, y: CY };

      html += '<path d="M ' + pA.x.toFixed(1) + ' ' + pA.y.toFixed(1) + ' A ' + R + ' ' + R + ' 0 0 1 ' + pB.x.toFixed(1) + ' ' + pB.y.toFixed(1) + '" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"></path>';
      html += '<path d="M ' + pC.x.toFixed(1) + ' ' + pC.y.toFixed(1) + ' A ' + R + ' ' + R + ' 0 0 1 ' + pD.x.toFixed(1) + ' ' + pD.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"></path>';
      html += '<line x1="' + pA.x.toFixed(1) + '" y1="' + pA.y.toFixed(1) + '" x2="' + pD.x.toFixed(1) + '" y2="' + pD.y.toFixed(1) + '" stroke="#0f172a" stroke-width="2.2"></line>';
      html += '<line x1="' + pB.x.toFixed(1) + '" y1="' + pB.y.toFixed(1) + '" x2="' + pC.x.toFixed(1) + '" y2="' + pC.y.toFixed(1) + '" stroke="#0f172a" stroke-width="2.2"></line>';
      html += '<circle cx="' + pInt.x.toFixed(1) + '" cy="' + pInt.y.toFixed(1) + '" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.8"></circle>';

      [{ p: pA, d: a1, t: 'A', c: '#2563eb' }, { p: pB, d: a2, t: 'B', c: '#2563eb' }, { p: pC, d: c1, t: 'C', c: '#dc2626' }, { p: pD, d: c2, t: 'D', c: '#dc2626' }].forEach(function (v) {
        var lp = ptCirc(v.d, R + 15);
        html += '<circle cx="' + v.p.x.toFixed(1) + '" cy="' + v.p.y.toFixed(1) + '" r="4.5" fill="' + v.c + '" stroke="#ffffff" stroke-width="1.5"></circle>';
        html += '<text x="' + lp.x.toFixed(1) + '" y="' + (lp.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="' + v.c + '">' + v.t + '</text>';
      });
      html += '<text x="' + (pInt.x + 12).toFixed(1) + '" y="' + (pInt.y + 4).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">x = ' + fmtNum((arcoAB + arcoCD) / 2, 1) + '°</text>';

      var xInt = (arcoAB + arcoCD) / 2;
      byId('ac-formula').innerHTML = 'x = (AB̂ + CD̂) / 2 = ' + fmtNum(xInt, 1) + '°';
      byId('ac-detalhe').innerHTML = '<strong>Ângulo excêntrico interior:</strong> média aritmética dos dois arcos enxergados: (' + arcoAB + '° + ' + arcoCD + '°) ÷ 2 = <strong>' + fmtNum(xInt, 1) + '°</strong>.';
    } else {
      // Excêntrico exterior: AB à esquerda (180° ± α/2), CD à direita (0° ± β/2)
      var dA = 180 + arcoAB / 2, dB = 180 - arcoAB / 2;
      var dC = -arcoCD / 2, dD = arcoCD / 2;
      // Escala isotrópica dinâmica para que P e o círculo caibam com geometria 100% exata
      var halfA = (arcoAB * Math.PI) / 360;
      var halfC = (arcoCD * Math.PI) / 360;
      var distRatio = Math.sin(halfA + halfC) / Math.max(0.05, Math.sin(halfA) - Math.sin(halfC));
      var rExt = Math.min(88, Math.max(36, 360 / (1 + distRatio)));
      var cxExt = Math.round(34 + rExt);
      function ptE(deg, r) {
        var rad = (deg * Math.PI) / 180;
        return { x: cxExt + (r || rExt) * Math.cos(rad), y: CY + (r || rExt) * Math.sin(rad) };
      }
      html = '<circle cx="' + cxExt + '" cy="' + CY + '" r="' + rExt.toFixed(1) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"></circle>';
      var pAe = ptE(dA), pBe = ptE(dB), pCe = ptE(dC), pDe = ptE(dD);
      var pPext = intersecaoRetas(pAe, pCe, pBe, pDe);

      html += '<path d="M ' + pBe.x.toFixed(1) + ' ' + pBe.y.toFixed(1) + ' A ' + rExt.toFixed(1) + ' ' + rExt.toFixed(1) + ' 0 0 1 ' + pAe.x.toFixed(1) + ' ' + pAe.y.toFixed(1) + '" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round"></path>';
      html += '<path d="M ' + pCe.x.toFixed(1) + ' ' + pCe.y.toFixed(1) + ' A ' + rExt.toFixed(1) + ' ' + rExt.toFixed(1) + ' 0 0 1 ' + pDe.x.toFixed(1) + ' ' + pDe.y.toFixed(1) + '" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"></path>';

      if (pPext) {
        html += '<line x1="' + pAe.x.toFixed(1) + '" y1="' + pAe.y.toFixed(1) + '" x2="' + pPext.x.toFixed(1) + '" y2="' + pPext.y.toFixed(1) + '" stroke="#0f172a" stroke-width="2.1"></line>';
        html += '<line x1="' + pBe.x.toFixed(1) + '" y1="' + pBe.y.toFixed(1) + '" x2="' + pPext.x.toFixed(1) + '" y2="' + pPext.y.toFixed(1) + '" stroke="#0f172a" stroke-width="2.1"></line>';
        html += '<circle cx="' + pPext.x.toFixed(1) + '" cy="' + pPext.y.toFixed(1) + '" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.8"></circle>';
        html += '<text x="' + (pPext.x - 10).toFixed(1) + '" y="' + (pPext.y - 12).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">P (' + fmtNum((arcoAB - arcoCD) / 2, 1) + '°)</text>';
      }

      [{ p: pAe, d: dA, t: 'A', c: '#2563eb' }, { p: pBe, d: dB, t: 'B', c: '#2563eb' }, { p: pCe, d: dC, t: 'C', c: '#dc2626' }, { p: pDe, d: dD, t: 'D', c: '#dc2626' }].forEach(function (v) {
        var lp = ptE(v.d, rExt + 14);
        html += '<circle cx="' + v.p.x.toFixed(1) + '" cy="' + v.p.y.toFixed(1) + '" r="4.3" fill="' + v.c + '" stroke="#ffffff" stroke-width="1.5"></circle>';
        html += '<text x="' + lp.x.toFixed(1) + '" y="' + (lp.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="' + v.c + '">' + v.t + '</text>';
      });

      var xExt = (arcoAB - arcoCD) / 2;
      byId('ac-formula').innerHTML = 'x = (AB̂ − CD̂) / 2 = ' + fmtNum(xExt, 1) + '°';
      byId('ac-detalhe').innerHTML = '<strong>Ângulo excêntrico exterior:</strong> semidiferença positiva entre o arco maior e o arco menor: (' + arcoAB + '° − ' + arcoCD + '°) ÷ 2 = <strong>' + fmtNum(xExt, 1) + '°</strong>.';
    }

    g.innerHTML = html;
  }

  function iniciar() {
    var rngAB = byId('rng-ac-ab');
    var rngP = byId('rng-ac-p');
    var rngCD = byId('rng-ac-cd');
    if (!rngAB || !rngP || !rngCD) return;

    rngAB.addEventListener('input', atualizar);
    rngP.addEventListener('input', atualizar);
    rngCD.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-ac-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-ac-modo').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizar();
      });
    });

    document.querySelectorAll('.btn-ac-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = 'central';
        document.querySelectorAll('.btn-ac-modo').forEach(function (b) {
          b.classList.toggle('ativo', b.getAttribute('data-modo') === 'central');
        });
        rngAB.value = btn.getAttribute('data-ab');
        rngP.value = btn.getAttribute('data-p');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
