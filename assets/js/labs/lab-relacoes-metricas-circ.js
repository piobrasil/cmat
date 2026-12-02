/* =========================================================================
   CMAT — Laboratório Interativo: Três Relações Métricas na Circunferência
   Livro 7 • Grupo 9 • Módulos 142 e 143 (Cordas, Secantes e Secante-Tangente)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var R = 5; // Raio matemático fixo = 5 u
  var modoAtual = 'cordas'; // 'cordas', 'secantes', 'tangente'

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v, casas) {
    var r = Math.round(v * 100) / 100;
    if (Math.abs(r) < 0.005) return '0';
    var c = typeof casas === 'number' ? casas : 2;
    var s = Number(r).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
    return s.replace('-', '−');
  }

  // Interseções de uma reta passando por (px, py) com direção (cos th, sin th) e círculo x^2 + y^2 = R^2
  function intersecaoRetaCirc(px, py, rad) {
    var dx = Math.cos(rad), dy = Math.sin(rad);
    var b = 2 * (px * dx + py * dy);
    var c = px * px + py * py - R * R;
    var disc = Math.max(0, b * b - 4 * c);
    var t1 = (-b - Math.sqrt(disc)) / 2;
    var t2 = (-b + Math.sqrt(disc)) / 2;
    return {
      t1: t1,
      t2: t2,
      p1: { x: px + t1 * dx, y: py + t1 * dy },
      p2: { x: px + t2 * dx, y: py + t2 * dy }
    };
  }

  function atualizar() {
    var rngD = byId('rng-rmc-d');
    var rngT1 = byId('rng-rmc-t1');
    var rngT2 = byId('rng-rmc-t2');
    if (!rngD || !rngT1 || !rngT2) return;

    // Ajustar faixa do slider d conforme modo
    if (modoAtual === 'cordas') {
      if (parseFloat(rngD.value) > 3.8) rngD.value = '2.5';
      rngD.min = '0';
      rngD.max = '3.5';
      rngD.step = '0.5';
    } else {
      if (parseFloat(rngD.value) < 6.5) rngD.value = '8';
      rngD.min = '6.5';
      rngD.max = '10';
      rngD.step = '0.5';
    }

    var d = parseFloat(rngD.value);
    var t1Deg = parseInt(rngT1.value, 10);
    var t2Deg = parseInt(rngT2.value, 10);

    var grpT2 = byId('grp-rmc-t2');
    if (grpT2) grpT2.style.display = modoAtual === 'tangente' ? 'none' : '';

    byId('val-rmc-d').textContent = fmtNum(d, 1) + ' u';

    var g = byId('rmc-desenho');
    if (!g) return;

    var px, py = 0;
    var rad1, rad2;

    if (modoAtual === 'cordas') {
      rngT1.step = '5';
      rngT2.step = '5';
      rngT1.min = '-55';
      rngT1.max = '55';
      rngT2.min = '-55';
      rngT2.max = '55';
      px = -d;
      t1Deg = Math.max(-55, Math.min(55, Math.round(t1Deg / 5) * 5));
      t2Deg = Math.max(-55, Math.min(55, Math.round(t2Deg / 5) * 5));
      if (Math.abs(t1Deg - t2Deg) < 15) {
        t2Deg = t1Deg <= 25 ? (t1Deg + 25) : (t1Deg - 25);
      }
      rngT1.value = String(t1Deg);
      rngT2.value = String(t2Deg);
      t1Deg = parseInt(rngT1.value, 10);
      t2Deg = parseInt(rngT2.value, 10);
      rad1 = (t1Deg * Math.PI) / 180;
      rad2 = (t2Deg * Math.PI) / 180;
    } else {
      px = -d;
      // Ângulo máximo real para a secante cruzar a circunferência: arcsin((R - 0.5) / d)
      var maxAng = Math.max(10, Math.floor((Math.asin((R - 0.5) / d) * 180) / Math.PI));
      rngT1.step = '1';
      rngT2.step = '1';
      rngT1.min = String(-maxAng);
      rngT1.max = String(maxAng);
      rngT2.min = String(-maxAng);
      rngT2.max = String(maxAng);
      t1Deg = Math.max(-maxAng, Math.min(maxAng, t1Deg));
      t2Deg = Math.max(-maxAng, Math.min(maxAng, t2Deg));
      if (modoAtual === 'secantes' && Math.abs(t1Deg - t2Deg) < 8) {
        t2Deg = t1Deg >= 0 ? Math.max(-maxAng, t1Deg - 12) : Math.min(maxAng, t1Deg + 12);
      }
      rngT1.value = String(t1Deg);
      rngT2.value = String(t2Deg);
      t1Deg = parseInt(rngT1.value, 10);
      t2Deg = parseInt(rngT2.value, 10);
      rad1 = (t1Deg * Math.PI) / 180;
      rad2 = (t2Deg * Math.PI) / 180;
    }

    byId('val-rmc-t1').textContent = t1Deg + '°';
    byId('val-rmc-t2').textContent = t2Deg + '°';

    // Escala dinâmica para caber P e círculo com conforto no viewBox 460x390
    var xMin = Math.min(px, -R);
    var xMax = R;
    var spanX = xMax - xMin;
    var spanY = 2 * R;
    var escala = Math.min(340 / spanX, 260 / spanY);
    var xCentroMat = (xMin + xMax) / 2;
    var cxSvg = 230;
    var cySvg = 188;

    function sx(x) { return cxSvg + (x - xCentroMat) * escala; }
    function sy(y) { return cySvg - y * escala; }

    var pP = { x: sx(px), y: sy(py) };
    var pO = { x: sx(0), y: sy(0) };
    var rPx = R * escala;

    var html = '';
    html += '<circle cx="' + pO.x.toFixed(1) + '" cy="' + pO.y.toFixed(1) + '" r="' + rPx.toFixed(1) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"></circle>';
    html += '<circle cx="' + pO.x.toFixed(1) + '" cy="' + pO.y.toFixed(1) + '" r="3.5" fill="#64748b"></circle>';
    html += '<text x="' + (pO.x + 8).toFixed(1) + '" y="' + (pO.y - 6).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">O (R=5)</text>';

    if (modoAtual === 'cordas') {
      var r1 = intersecaoRetaCirc(px, py, rad1);
      var r2 = intersecaoRetaCirc(px, py, rad2);
      var PA = Math.abs(r1.t1), PB = Math.abs(r1.t2);
      var PC = Math.abs(r2.t1), PD = Math.abs(r2.t2);

      var sA = { x: sx(r1.p1.x), y: sy(r1.p1.y) };
      var sB = { x: sx(r1.p2.x), y: sy(r1.p2.y) };
      var sC = { x: sx(r2.p1.x), y: sy(r2.p1.y) };
      var sD = { x: sx(r2.p2.x), y: sy(r2.p2.y) };

      html += '<line x1="' + sA.x.toFixed(1) + '" y1="' + sA.y.toFixed(1) + '" x2="' + pP.x.toFixed(1) + '" y2="' + pP.y.toFixed(1) + '" stroke="#2563eb" stroke-width="2.8"></line>';
      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + sB.x.toFixed(1) + '" y2="' + sB.y.toFixed(1) + '" stroke="#60a5fa" stroke-width="2.8"></line>';
      html += '<line x1="' + sC.x.toFixed(1) + '" y1="' + sC.y.toFixed(1) + '" x2="' + pP.x.toFixed(1) + '" y2="' + pP.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.8"></line>';
      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + sD.x.toFixed(1) + '" y2="' + sD.y.toFixed(1) + '" stroke="#c084fc" stroke-width="2.8"></line>';

      [{ p: sA, t: 'A', c: '#2563eb' }, { p: sB, t: 'B', c: '#2563eb' }, { p: sC, t: 'C', c: '#7c3aed' }, { p: sD, t: 'D', c: '#7c3aed' }].forEach(function (v) {
        var dx = v.p.x - pO.x, dy = v.p.y - pO.y;
        var len = Math.hypot(dx, dy) || 1;
        html += '<circle cx="' + v.p.x.toFixed(1) + '" cy="' + v.p.y.toFixed(1) + '" r="4.5" fill="' + v.c + '" stroke="#ffffff" stroke-width="1.5"></circle>';
        html += '<text x="' + (v.p.x + (dx / len) * 14).toFixed(1) + '" y="' + (v.p.y + (dy / len) * 14 + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="' + v.c + '">' + v.t + '</text>';
      });

      byId('rmc-relacao').innerHTML = 'PA · PB = PC · PD = ' + fmtNum(PA * PB, 2);
      byId('rmc-conta').innerHTML =
        '<strong style="color:#2563eb;">1ª corda:</strong> PA = ' + fmtNum(PA, 2) + ' × PB = ' + fmtNum(PB, 2) + ' = <strong>' + fmtNum(PA * PB, 2) + '</strong><br/>' +
        '<strong style="color:#7c3aed;">2ª corda:</strong> PC = ' + fmtNum(PC, 2) + ' × PD = ' + fmtNum(PD, 2) + ' = <strong>' + fmtNum(PC * PD, 2) + '</strong><br/>' +
        '<span style="font-size:0.79rem; color:var(--text-sec);">Produto invariante igual a R² − d² = 25 − ' + fmtNum(d * d, 2) + ' = <strong>' + fmtNum(R * R - d * d, 2) + '</strong>.</span>';
    } else if (modoAtual === 'secantes') {
      var s1 = intersecaoRetaCirc(px, py, rad1);
      var s2 = intersecaoRetaCirc(px, py, rad2);
      var PA = s1.t1, PB = s1.t2;
      var PC = s2.t1, PD = s2.t2;

      var ptA = { x: sx(s1.p1.x), y: sy(s1.p1.y) };
      var ptB = { x: sx(s1.p2.x), y: sy(s1.p2.y) };
      var ptC = { x: sx(s2.p1.x), y: sy(s2.p1.y) };
      var ptD = { x: sx(s2.p2.x), y: sy(s2.p2.y) };

      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + ptB.x.toFixed(1) + '" y2="' + ptB.y.toFixed(1) + '" stroke="#2563eb" stroke-width="2.6"></line>';
      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + ptD.x.toFixed(1) + '" y2="' + ptD.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="2.6"></line>';

      var dy1 = rad1 >= rad2 ? -11 : 17;
      var dy2 = rad1 >= rad2 ? 17 : -11;
      [{ p: ptA, t: 'A', c: '#2563eb', dy: dy1 }, { p: ptB, t: 'B', c: '#2563eb', dy: dy1 }, { p: ptC, t: 'C', c: '#7c3aed', dy: dy2 }, { p: ptD, t: 'D', c: '#7c3aed', dy: dy2 }].forEach(function (v) {
        html += '<circle cx="' + v.p.x.toFixed(1) + '" cy="' + v.p.y.toFixed(1) + '" r="4.5" fill="' + v.c + '" stroke="#ffffff" stroke-width="1.5"></circle>';
        html += '<text x="' + v.p.x.toFixed(1) + '" y="' + (v.p.y + v.dy).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="' + v.c + '">' + v.t + '</text>';
      });

      byId('rmc-relacao').innerHTML = 'PA · PB = PC · PD = ' + fmtNum(PA * PB, 2);
      byId('rmc-conta').innerHTML =
        '<strong style="color:#2563eb;">1ª secante (externa × inteira):</strong> PA = ' + fmtNum(PA, 2) + ' × PB = ' + fmtNum(PB, 2) + ' = <strong>' + fmtNum(PA * PB, 2) + '</strong><br/>' +
        '<strong style="color:#7c3aed;">2ª secante (externa × inteira):</strong> PC = ' + fmtNum(PC, 2) + ' × PD = ' + fmtNum(PD, 2) + ' = <strong>' + fmtNum(PC * PD, 2) + '</strong><br/>' +
        '<span style="font-size:0.79rem; color:var(--text-sec);">Produto invariante igual a d² − R² = ' + fmtNum(d * d, 2) + ' − 25 = <strong>' + fmtNum(d * d - R * R, 2) + '</strong>.</span>';
    } else {
      // Secante e tangente
      var sec = intersecaoRetaCirc(px, py, rad1);
      var PA = sec.t1, PB = sec.t2;
      var ptA = { x: sx(sec.p1.x), y: sy(sec.p1.y) };
      var ptB = { x: sx(sec.p2.x), y: sy(sec.p2.y) };

      // Ponto de tangência superior: T = (-R^2/d, R*sqrt(d^2 - R^2)/d)
      var ptTMat = {
        x: -(R * R) / d,
        y: (R * Math.sqrt(d * d - R * R)) / d
      };
      // Se secante também for para cima, colocar T para baixo para não cruzar rótulos
      if (rad1 > 0) ptTMat.y = -ptTMat.y;

      var ptT = { x: sx(ptTMat.x), y: sy(ptTMat.y) };
      var PT = Math.sqrt(d * d - R * R);

      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + ptB.x.toFixed(1) + '" y2="' + ptB.y.toFixed(1) + '" stroke="#2563eb" stroke-width="2.6"></line>';
      html += '<line x1="' + pP.x.toFixed(1) + '" y1="' + pP.y.toFixed(1) + '" x2="' + ptT.x.toFixed(1) + '" y2="' + ptT.y.toFixed(1) + '" stroke="#16a34a" stroke-width="3"></line>';
      html += '<line x1="' + pO.x.toFixed(1) + '" y1="' + pO.y.toFixed(1) + '" x2="' + ptT.x.toFixed(1) + '" y2="' + ptT.y.toFixed(1) + '" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"></line>';

      html += '<circle cx="' + ptA.x.toFixed(1) + '" cy="' + ptA.y.toFixed(1) + '" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"></circle>';
      html += '<circle cx="' + ptB.x.toFixed(1) + '" cy="' + ptB.y.toFixed(1) + '" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"></circle>';
      html += '<circle cx="' + ptT.x.toFixed(1) + '" cy="' + ptT.y.toFixed(1) + '" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.6"></circle>';

      var dyT = ptTMat.y > 0 ? -11 : 17;
      html += '<text x="' + ptA.x.toFixed(1) + '" y="' + (ptA.y + 16).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">A</text>';
      html += '<text x="' + ptB.x.toFixed(1) + '" y="' + (ptB.y + 16).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">B</text>';
      html += '<text x="' + ptT.x.toFixed(1) + '" y="' + (ptT.y + dyT).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">T</text>';

      byId('rmc-relacao').innerHTML = 'PT² = PA · PB = ' + fmtNum(PT * PT, 2);
      byId('rmc-conta').innerHTML =
        '<strong style="color:#15803d;">Tangente:</strong> PT = ' + fmtNum(PT, 2) + ' ⇒ PT² = <strong>' + fmtNum(PT * PT, 2) + '</strong><br/>' +
        '<strong style="color:#2563eb;">Secante (externa × inteira):</strong> PA = ' + fmtNum(PA, 2) + ' × PB = ' + fmtNum(PB, 2) + ' = <strong>' + fmtNum(PA * PB, 2) + '</strong><br/>' +
        '<span style="font-size:0.79rem; color:var(--text-sec);">Mesmo girando a secante, PA · PB permanece igual a PT² = d² − R²!</span>';
    }

    html += '<circle cx="' + pP.x.toFixed(1) + '" cy="' + pP.y.toFixed(1) + '" r="5.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"></circle>';
    html += '<text x="' + (pP.x - 10).toFixed(1) + '" y="' + (pP.y - 10).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="11" font-weight="900" fill="#dc2626">P</text>';

    g.innerHTML = html;
  }

  function iniciar() {
    var rngD = byId('rng-rmc-d');
    var rngT1 = byId('rng-rmc-t1');
    var rngT2 = byId('rng-rmc-t2');
    if (!rngD || !rngT1 || !rngT2) return;

    rngD.addEventListener('input', atualizar);
    rngT1.addEventListener('input', atualizar);
    rngT2.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-rmc-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-rmc-modo').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
