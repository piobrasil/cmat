/* =========================================================================
   CMAT — Laboratório Interativo: Estação Lei dos Cossenos (Triângulo Vivo)
   Livro 7 • Grupo 8 • Módulos 127 e 128 (Lei dos cossenos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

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

  function cosExato(ang) {
    var mapa = {
      30: '√3 / 2',
      45: '√2 / 2',
      60: '1 / 2',
      90: '0',
      120: '−1 / 2',
      135: '−√2 / 2',
      150: '−√3 / 2'
    };
    return mapa[ang] || null;
  }

  function atualizar() {
    var rngB = byId('rng-lc-b');
    var rngC = byId('rng-lc-c');
    var rngA = byId('rng-lc-ang');
    if (!rngB || !rngC || !rngA) return;

    var b = parseFloat(rngB.value);
    var c = parseFloat(rngC.value);
    var ang = parseInt(rngA.value, 10);

    byId('val-lc-b').textContent = fmtNum(b, 0) + ' u';
    byId('val-lc-c').textContent = fmtNum(c, 0) + ' u';
    byId('val-lc-ang').textContent = ang + '°';

    var rad = ang * Math.PI / 180;
    var cosA = Math.cos(rad);
    if (Math.abs(cosA) < 1e-10) cosA = 0;

    var a2 = b * b + c * c - 2 * b * c * cosA;
    var a = Math.sqrt(Math.max(0, a2));

    // Ângulos B e C pela lei dos cossenos
    var cosB = Math.max(-1, Math.min(1, (a * a + c * c - b * b) / (2 * a * c)));
    var angB = Math.acos(cosB) * 180 / Math.PI;
    var angC = 180 - ang - angB;

    // Coordenadas matemáticas: A=(0,0), B=(c,0), C=(b*cosA, b*sinA) [y para cima]
    var Ax = 0, Ay = 0;
    var Bx = c, By = 0;
    var Cx = b * cosA, Cy = b * Math.sin(rad);

    var minX = Math.min(Ax, Bx, Cx);
    var maxX = Math.max(Ax, Bx, Cx);
    var minY = Math.min(Ay, By, Cy);
    var maxY = Math.max(Ay, By, Cy);

    var spanX = Math.max(2, maxX - minX);
    var spanY = Math.max(2, maxY - minY);

    // Área útil no viewBox 460x390: x in [62..398] (w=336), y in [48..320] (h=272)
    var escala = Math.min(310 / spanX, 240 / spanY);
    var cxMat = (minX + maxX) / 2;
    var cyMat = (minY + maxY) / 2;
    var cxSvg = 230;
    var cySvg = 188;

    function sx(x) { return cxSvg + (x - cxMat) * escala; }
    function sy(y) { return cySvg - (y - cyMat) * escala; }

    var pA = { x: sx(Ax), y: sy(Ay) };
    var pB = { x: sx(Bx), y: sy(By) };
    var pC = { x: sx(Cx), y: sy(Cy) };

    // Centróide para empurrar rótulos dos vértices para fora
    var gx = (pA.x + pB.x + pC.x) / 3;
    var gy = (pA.y + pB.y + pC.y) / 3;

    function posFora(pt, dist) {
      var dx = pt.x - gx, dy = pt.y - gy;
      var len = Math.hypot(dx, dy) || 1;
      return { x: pt.x + (dx / len) * dist, y: pt.y + (dy / len) * dist };
    }

    function posMeioLado(p1, p2, dist) {
      var mx = (p1.x + p2.x) / 2;
      var my = (p1.y + p2.y) / 2;
      var dx = mx - gx, dy = my - gy;
      var len = Math.hypot(dx, dy) || 1;
      return { x: mx + (dx / len) * dist, y: my + (dy / len) * dist };
    }

    var corAng = ang < 90 ? '#2563eb' : (ang === 90 ? '#16a34a' : '#dc2626');
    var g = byId('lc-desenho');
    if (g) {
      var html = '';
      // Triângulo preenchido suavemente
      html += '<polygon points="' + pA.x.toFixed(1) + ',' + pA.y.toFixed(1) + ' ' + pB.x.toFixed(1) + ',' + pB.y.toFixed(1) + ' ' + pC.x.toFixed(1) + ',' + pC.y.toFixed(1) + '" fill="#eff6ff" stroke="none"></polygon>';

      // Arco ou símbolo de 90° em A
      var rArc = Math.min(34, Math.max(18, Math.min(b, c) * escala * 0.28));
      if (ang === 90) {
        var sq = Math.min(18, rArc * 0.72);
        html += '<polyline points="' + (pA.x + sq).toFixed(1) + ',' + pA.y.toFixed(1) + ' ' + (pA.x + sq).toFixed(1) + ',' + (pA.y - sq).toFixed(1) + ' ' + pA.x.toFixed(1) + ',' + (pA.y - sq).toFixed(1) + '" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="2"></polyline>';
      } else {
        var endX = pA.x + rArc * Math.cos(rad);
        var endY = pA.y - rArc * Math.sin(rad);
        var startX = pA.x + rArc;
        var startY = pA.y;
        html += '<path d="M ' + pA.x.toFixed(1) + ' ' + pA.y.toFixed(1) + ' L ' + startX.toFixed(1) + ' ' + startY.toFixed(1) + ' A ' + rArc.toFixed(1) + ' ' + rArc.toFixed(1) + ' 0 0 0 ' + endX.toFixed(1) + ' ' + endY.toFixed(1) + ' Z" fill="' + corAng + '" opacity="0.18"></path>';
        html += '<path d="M ' + startX.toFixed(1) + ' ' + startY.toFixed(1) + ' A ' + rArc.toFixed(1) + ' ' + rArc.toFixed(1) + ' 0 0 0 ' + endX.toFixed(1) + ' ' + endY.toFixed(1) + '" fill="none" stroke="' + corAng + '" stroke-width="2.2"></path>';
      }

      // Lados: c (A-B roxo), b (A-C roxo), a (B-C azul/destaque)
      html += '<line x1="' + pA.x.toFixed(1) + '" y1="' + pA.y.toFixed(1) + '" x2="' + pB.x.toFixed(1) + '" y2="' + pB.y.toFixed(1) + '" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"></line>';
      html += '<line x1="' + pA.x.toFixed(1) + '" y1="' + pA.y.toFixed(1) + '" x2="' + pC.x.toFixed(1) + '" y2="' + pC.y.toFixed(1) + '" stroke="#0f766e" stroke-width="3" stroke-linecap="round"></line>';
      html += '<line x1="' + pB.x.toFixed(1) + '" y1="' + pB.y.toFixed(1) + '" x2="' + pC.x.toFixed(1) + '" y2="' + pC.y.toFixed(1) + '" stroke="#2563eb" stroke-width="3.6" stroke-linecap="round"></line>';

      // Vértices
      [
        { pt: pA, nome: 'A', cor: corAng },
        { pt: pB, nome: 'B', cor: '#0f172a' },
        { pt: pC, nome: 'C', cor: '#0f172a' }
      ].forEach(function (v) {
        var lp = posFora(v.pt, 16);
        html += '<circle cx="' + v.pt.x.toFixed(1) + '" cy="' + v.pt.y.toFixed(1) + '" r="4.8" fill="' + v.cor + '" stroke="#ffffff" stroke-width="1.8"></circle>';
        html += '<text x="' + lp.x.toFixed(1) + '" y="' + (lp.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="12" font-weight="800" fill="' + v.cor + '">' + v.nome + '</text>';
      });

      // Rótulos dos lados
      var lc = posMeioLado(pA, pB, 16);
      var lb = posMeioLado(pA, pC, 18);
      var la = posMeioLado(pB, pC, 18);
      html += '<text x="' + lc.x.toFixed(1) + '" y="' + (lc.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#6d28d9">c = ' + fmtNum(c, 0) + '</text>';
      html += '<text x="' + lb.x.toFixed(1) + '" y="' + (lb.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#0f766e">b = ' + fmtNum(b, 0) + '</text>';
      html += '<text x="' + la.x.toFixed(1) + '" y="' + (la.y + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="11.5" font-weight="900" fill="#1d4ed8">a = ' + fmtNum(a, 2) + '</text>';

      // Rótulo do ângulo A
      var midAng = rad / 2;
      var lAngX = pA.x + (rArc + 16) * Math.cos(midAng);
      var lAngY = pA.y - (rArc + 16) * Math.sin(midAng);
      html += '<text x="' + lAngX.toFixed(1) + '" y="' + (lAngY + 4).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="' + corAng + '">' + ang + '°</text>';

      g.innerHTML = html;
    }

    // Telemetria
    var ex = cosExato(ang);
    var cosTxt = ex ? (ex + ' (≈ ' + fmtNum(cosA, 3) + ')') : fmtNum(cosA, 3);
    var corr = -2 * b * c * cosA;
    var pit = b * b + c * c;

    byId('lc-resultado').innerHTML = 'a = ' + fmtNum(a, 2) + ' u <span style="font-size:0.82rem; font-weight:700; color:var(--text-sec);">(a² = ' + fmtNum(a2, 2) + ')</span>';
    byId('lc-conta').innerHTML =
      '<strong>a² = b² + c² − 2·b·c·cos Â</strong><br/>' +
      'a² = ' + fmtNum(b, 0) + '² + ' + fmtNum(c, 0) + '² − 2·' + fmtNum(b, 0) + '·' + fmtNum(c, 0) + '·(' + cosTxt + ')<br/>' +
      'a² = ' + fmtNum(pit, 0) + (corr >= 0 ? ' + ' : ' − ') + fmtNum(Math.abs(corr), 2) + ' = <strong>' + fmtNum(a2, 2) + '</strong>';

    var tipoAng = '';
    if (ang < 90) {
      tipoAng = '<span style="color:var(--blue); font-weight:800;">Ângulo agudo (&lt; 90°):</span> cos Â &gt; 0 reduz a² em relação a b² + c².';
    } else if (ang === 90) {
      tipoAng = '<span style="color:var(--green); font-weight:800;">Ângulo reto (90°):</span> cos 90° = 0 ⇒ a Lei dos Cossenos vira exatamente o <strong>Teorema de Pitágoras</strong>!';
    } else {
      tipoAng = '<span style="color:var(--red); font-weight:800;">Ângulo obtuso (&gt; 90°):</span> cos Â &lt; 0 transforma o −2bc·cos Â em <strong>soma</strong> (+), fazendo a² &gt; b² + c².';
    }
    byId('lc-classificacao').innerHTML = tipoAng + '<br/><span style="font-size:0.8rem; color:var(--text-sec);">Outros ângulos: B̂ ≈ ' + fmtNum(angB, 1) + '° e Ĉ ≈ ' + fmtNum(angC, 1) + '°.</span>';
  }

  function iniciar() {
    var rngB = byId('rng-lc-b');
    var rngC = byId('rng-lc-c');
    var rngA = byId('rng-lc-ang');
    if (!rngB || !rngC || !rngA) return;

    rngB.addEventListener('input', atualizar);
    rngC.addEventListener('input', atualizar);
    rngA.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-lc-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngB.value = btn.getAttribute('data-b');
        rngC.value = btn.getAttribute('data-c');
        rngA.value = btn.getAttribute('data-ang');
        atualizar();
      });
    });

    document.querySelectorAll('.btn-lc-ang').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngA.value = btn.getAttribute('data-ang');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
