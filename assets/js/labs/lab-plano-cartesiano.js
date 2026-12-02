/* =========================================================================
   CMAT — Laboratório Interativo: Explorador & Alvo no Plano Cartesiano
   Livro 6 • Grupo 7 • Módulo 105 (Sistema de coordenadas cartesianas)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CX = 230;
  var CY = 205;
  var STEP = 28; // 6 unidades para cada lado: 6 * 28 = 168px
  var LIM = 6;

  var px = 3;
  var py = 2;
  var modo = 'explorar'; // 'explorar' | 'desafio'
  var alvoX = 2;
  var alvoY = -3;
  var ultimoAlvo = null;
  var acertos = 0;
  var tentativas = 0;
  var sequencia = 0;
  var arrastando = false;

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtNum(v) {
    var r = Math.round(v * 2) / 2;
    if (Math.abs(r) < 0.01) return '0';
    var s = (Math.abs(r - Math.round(r)) < 0.01)
      ? String(Math.round(r))
      : r.toFixed(1).replace('.', ',');
    return s.replace('-', '−');
  }

  function toSvgX(x) { return CX + x * STEP; }
  function toSvgY(y) { return CY - y * STEP; }
  function fromSvgX(sx) { return (sx - CX) / STEP; }
  function fromSvgY(sy) { return (CY - sy) / STEP; }

  function classificarPosicao(x, y) {
    if (x === 0 && y === 0) {
      return {
        local: 'Origem O(0; 0)',
        regra: 'As duas coordenadas são nulas (x = 0 e y = 0).',
        cor: '#0f172a'
      };
    }
    if (x === 0) {
      return {
        local: 'Sobre o eixo das ordenadas (eixo y)',
        regra: 'Todo ponto no eixo y tem abscissa x = 0.',
        cor: '#7c3aed'
      };
    }
    if (y === 0) {
      return {
        local: 'Sobre o eixo das abscissas (eixo x)',
        regra: 'Todo ponto no eixo x tem ordenada y = 0.',
        cor: '#2563eb'
      };
    }
    if (x > 0 && y > 0) {
      return {
        local: '1º Quadrante (+ ; +)',
        regra: 'Abscissa positiva (x > 0) e ordenada positiva (y > 0).',
        cor: '#16a34a'
      };
    }
    if (x < 0 && y > 0) {
      return {
        local: '2º Quadrante (− ; +)',
        regra: 'Abscissa negativa (x < 0) e ordenada positiva (y > 0).',
        cor: '#2563eb'
      };
    }
    if (x < 0 && y < 0) {
      return {
        local: '3º Quadrante (− ; −)',
        regra: 'Abscissa negativa (x < 0) e ordenada negativa (y < 0).',
        cor: '#7c3aed'
      };
    }
    return {
      local: '4º Quadrante (+ ; −)',
      regra: 'Abscissa positiva (x > 0) e ordenada negativa (y < 0).',
      cor: '#dc2626'
    };
  }

  function desenharPlanoBase() {
    var gMalha = byId('pc-malha');
    var gEixos = byId('pc-eixos');
    var gQuads = byId('pc-quadrantes');
    if (!gMalha || !gEixos) return;

    var xMin = toSvgX(-LIM), xMax = toSvgX(LIM);
    var yTop = toSvgY(LIM), yBot = toSvgY(-LIM);

    var m = '';
    for (var i = -LIM * 2; i <= LIM * 2; i++) {
      var u = i * 0.5;
      var sx = toSvgX(u);
      var sy = toSvgY(u);
      var inteiro = (i % 2 === 0);
      var par = inteiro && ((i / 2) % 2 === 0);
      var cor = par ? '#cbd5e1' : (inteiro ? '#e2e8f0' : '#f1f5f9');
      var esp = par ? '1.05' : (inteiro ? '0.85' : '0.6');
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + yBot + '" stroke="' + cor + '" stroke-width="' + esp + '"></line>';
      m += '<line x1="' + xMin + '" y1="' + sy.toFixed(1) + '" x2="' + xMax + '" y2="' + sy.toFixed(1) + '" stroke="' + cor + '" stroke-width="' + esp + '"></line>';
    }
    gMalha.innerHTML = m;

    if (gQuads) {
      var qHtml = '';
      var qPos = [
        { txt: '1º Q (+, +)', x: CX + 3.2 * STEP, y: CY - 4.7 * STEP },
        { txt: '2º Q (−, +)', x: CX - 3.2 * STEP, y: CY - 4.7 * STEP },
        { txt: '3º Q (−, −)', x: CX - 3.2 * STEP, y: CY + 4.9 * STEP },
        { txt: '4º Q (+, −)', x: CX + 3.2 * STEP, y: CY + 4.9 * STEP }
      ];
      qPos.forEach(function (q) {
        qHtml += '<text x="' + q.x.toFixed(1) + '" y="' + q.y.toFixed(1) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="#94a3b8" opacity="0.82">' + q.txt + '</text>';
      });
      gQuads.innerHTML = qHtml;
    }

    var e = '';
    // Eixo x
    e += '<line x1="' + (xMin - 8) + '" y1="' + CY + '" x2="' + (xMax + 12) + '" y2="' + CY + '" stroke="#0f172a" stroke-width="1.9"></line>';
    e += '<polygon points="' + (xMax + 16) + ',' + CY + ' ' + (xMax + 7) + ',' + (CY - 4.5) + ' ' + (xMax + 7) + ',' + (CY + 4.5) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (xMax + 19) + '" y="' + (CY + 4) + '" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">x</text>';

    // Eixo y
    e += '<line x1="' + CX + '" y1="' + (yBot + 8) + '" x2="' + CX + '" y2="' + (yTop - 12) + '" stroke="#0f172a" stroke-width="1.9"></line>';
    e += '<polygon points="' + CX + ',' + (yTop - 16) + ' ' + (CX - 4.5) + ',' + (yTop - 7) + ' ' + (CX + 4.5) + ',' + (yTop - 7) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (CX + 9) + '" y="' + (yTop - 9) + '" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="700" fill="#0f172a">y</text>';

    for (var t = -LIM; t <= LIM; t++) {
      if (t === 0) continue;
      var tx = toSvgX(t);
      var ty = toSvgY(t);
      var lbl = t < 0 ? ('−' + Math.abs(t)) : String(t);
      e += '<line x1="' + tx + '" y1="' + (CY - 3.5) + '" x2="' + tx + '" y2="' + (CY + 3.5) + '" stroke="#334155" stroke-width="1.25"></line>';
      e += '<line x1="' + (CX - 3.5) + '" y1="' + ty + '" x2="' + (CX + 3.5) + '" y2="' + ty + '" stroke="#334155" stroke-width="1.25"></line>';
      e += '<text x="' + tx + '" y="' + (CY + 14.5) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + lbl + '</text>';
      e += '<text x="' + (CX - 7) + '" y="' + (ty + 3.3) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#475569">' + lbl + '</text>';
    }
    e += '<text x="' + (CX - 6) + '" y="' + (CY + 13.5) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.8" font-weight="800" fill="#0f172a">0</text>';
    gEixos.innerHTML = e;
  }

  function atualizarExplorar() {
    var rngX = byId('rng-pc-x');
    var rngY = byId('rng-pc-y');
    if (rngX) rngX.value = String(px);
    if (rngY) rngY.value = String(py);

    var valX = byId('val-pc-x');
    var valY = byId('val-pc-y');
    if (valX) valX.textContent = fmtNum(px);
    if (valY) valY.textContent = fmtNum(py);

    var gCena = byId('pc-cena');
    if (!gCena) return;

    var sx = toSvgX(px);
    var sy = toSvgY(py);
    var html = '';

    // Projeções tracejadas nos eixos
    if (Math.abs(py) > 0.01) {
      html += '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + sx.toFixed(1) + '" y2="' + CY + '" stroke="#2563eb" stroke-width="1.7" stroke-dasharray="4 3"></line>';
      html += '<circle cx="' + sx.toFixed(1) + '" cy="' + CY + '" r="3.6" fill="#2563eb"></circle>';
    }
    if (Math.abs(px) > 0.01) {
      html += '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + CX + '" y2="' + sy.toFixed(1) + '" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4 3"></line>';
      html += '<circle cx="' + CX + '" cy="' + sy.toFixed(1) + '" r="3.6" fill="#7c3aed"></circle>';
    }

    // Ponto principal P
    html += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="12" fill="rgba(22, 163, 74, 0.16)"></circle>';
    html += '<circle id="pc-ponto-principal" cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="6.8" fill="#16a34a" stroke="#ffffff" stroke-width="2.2" style="cursor:grab;"></circle>';

    var dxLbl = px >= 4 ? -12 : 12;
    var anchor = px >= 4 ? 'end' : 'start';
    var dyLbl = py >= 4.5 ? 19 : -12;
    var tag = 'P(' + fmtNum(px) + '; ' + fmtNum(py) + ')';
    var tagW = Math.max(66, tag.length * 6.8 + 14);
    var boxX = anchor === 'start' ? (sx + dxLbl - 4) : (sx + dxLbl - tagW + 4);
    var boxY = sy + dyLbl - 12;
    html += '<rect x="' + boxX.toFixed(1) + '" y="' + boxY.toFixed(1) + '" width="' + tagW.toFixed(1) + '" height="18" rx="5" fill="#ffffff" stroke="#bbf7d0" stroke-width="1.2"></rect>';
    html += '<text x="' + (sx + dxLbl).toFixed(1) + '" y="' + (sy + dyLbl).toFixed(1) + '" text-anchor="' + anchor + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#15803d">' + tag + '</text>';

    gCena.innerHTML = html;

    var info = classificarPosicao(px, py);
    var elPar = byId('pc-par-ordenado');
    var elLocal = byId('pc-localizacao');
    var elLeitura = byId('pc-leitura');
    if (elPar) elPar.innerHTML = 'P(<span style="color:var(--blue);">' + fmtNum(px) + '</span> ; <span style="color:var(--purple);">' + fmtNum(py) + '</span>)';
    if (elLocal) {
      elLocal.textContent = info.local;
      elLocal.style.color = info.cor;
    }
    if (elLeitura) {
      elLeitura.innerHTML = '<strong>Abscissa (x):</strong> ' + fmtNum(px) + ' &nbsp;•&nbsp; <strong>Ordenada (y):</strong> ' + fmtNum(py) + '<br/>' + info.regra;
    }
  }

  function sortearAlvo() {
    var nx, ny, chave;
    for (var k = 0; k < 12; k++) {
      nx = Math.floor(Math.random() * 11) - 5; // -5 a 5
      ny = Math.floor(Math.random() * 11) - 5;
      chave = nx + ',' + ny;
      if (chave !== ultimoAlvo) break;
    }
    alvoX = nx;
    alvoY = ny;
    ultimoAlvo = chave;

    var gCena = byId('pc-cena');
    if (gCena) gCena.innerHTML = '';

    var elAlvo = byId('pc-alvo-texto');
    var elFb = byId('pc-desafio-feedback');
    if (elAlvo) elAlvo.innerHTML = 'Clique exatamente no ponto <strong>Q(' + fmtNum(alvoX) + '; ' + fmtNum(alvoY) + ')</strong> no plano cartesiano.';
    if (elFb) {
      elFb.textContent = 'Dica: caminhe primeiro na horizontal (eixo x) e depois na vertical (eixo y).';
      elFb.style.color = 'var(--text-sec)';
    }
  }

  function atualizarPlacar() {
    var elPlacar = byId('pc-placar');
    if (elPlacar) {
      elPlacar.textContent = 'Acertos: ' + acertos + ' / ' + tentativas + ' • Sequência: ' + sequencia;
    }
  }

  function avaliarCliqueDesafio(cx, cy) {
    var gx = Math.max(-LIM, Math.min(LIM, Math.round(cx)));
    var gy = Math.max(-LIM, Math.min(LIM, Math.round(cy)));
    tentativas++;

    var gCena = byId('pc-cena');
    var elFb = byId('pc-desafio-feedback');
    var acertou = (gx === alvoX && gy === alvoY);

    var sxClick = toSvgX(gx);
    var syClick = toSvgY(gy);
    var sxAlvo = toSvgX(alvoX);
    var syAlvo = toSvgY(alvoY);

    var html = '';
    if (acertou) {
      acertos++;
      sequencia++;
      var ancA = sxAlvo > 335 ? 'end' : 'start';
      var dxA = sxAlvo > 335 ? -10 : 10;
      var dyA = syAlvo < 52 ? 16 : -10;
      html += '<circle cx="' + sxAlvo + '" cy="' + syAlvo + '" r="14" fill="rgba(22, 163, 74, 0.18)"></circle>';
      html += '<circle cx="' + sxAlvo + '" cy="' + syAlvo + '" r="7" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';
      html += '<text x="' + (sxAlvo + dxA) + '" y="' + (syAlvo + dyA) + '" text-anchor="' + ancA + '" font-family="-apple-system, sans-serif" font-size="11" font-weight="800" fill="#15803d">Q(' + fmtNum(alvoX) + '; ' + fmtNum(alvoY) + ') ✓</text>';
      if (elFb) {
        var inf = classificarPosicao(alvoX, alvoY);
        elFb.innerHTML = '<strong>Perfeito!</strong> Você acertou <strong>Q(' + fmtNum(alvoX) + '; ' + fmtNum(alvoY) + ')</strong> — ' + inf.local + '.';
        elFb.style.color = 'var(--green)';
      }
    } else {
      sequencia = 0;
      var ancClick = sxClick > 315 ? 'end' : 'start';
      var dxClick = sxClick > 315 ? -8 : 8;
      var dyClick = syClick > 382 ? -10 : 14;
      var ancAlvo = sxAlvo > 335 ? 'end' : 'start';
      var dxAlvo = sxAlvo > 335 ? -8 : 8;
      var dyAlvo = syAlvo < 52 ? 15 : -9;
      // Marca onde clicou e onde era o alvo
      html += '<line x1="' + sxClick + '" y1="' + syClick + '" x2="' + sxAlvo + '" y2="' + syAlvo + '" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3 3"></line>';
      html += '<circle cx="' + sxClick + '" cy="' + syClick + '" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2"></circle>';
      html += '<text x="' + (sxClick + dxClick) + '" y="' + (syClick + dyClick) + '" text-anchor="' + ancClick + '" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="700" fill="#dc2626">Seu clique (' + fmtNum(gx) + '; ' + fmtNum(gy) + ')</text>';
      html += '<circle cx="' + sxAlvo + '" cy="' + syAlvo + '" r="12" fill="rgba(37, 99, 235, 0.16)"></circle>';
      html += '<circle cx="' + sxAlvo + '" cy="' + syAlvo + '" r="6.5" fill="#2563eb" stroke="#ffffff" stroke-width="2"></circle>';
      html += '<text x="' + (sxAlvo + dxAlvo) + '" y="' + (syAlvo + dyAlvo) + '" text-anchor="' + ancAlvo + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">Alvo (' + fmtNum(alvoX) + '; ' + fmtNum(alvoY) + ')</text>';
      if (elFb) {
        elFb.innerHTML = 'Você clicou em <strong>(' + fmtNum(gx) + '; ' + fmtNum(gy) + ')</strong>. O alvo era <strong>(' + fmtNum(alvoX) + '; ' + fmtNum(alvoY) + ')</strong>: x = ' + fmtNum(alvoX) + ' (horizontal) e y = ' + fmtNum(alvoY) + ' (vertical).';
        elFb.style.color = 'var(--red)';
      }
    }

    if (gCena) gCena.innerHTML = html;
    atualizarPlacar();
  }

  function alternarModo(novoModo) {
    modo = novoModo;
    var btnExp = byId('btn-pc-modo-explorar');
    var btnDes = byId('btn-pc-modo-desafio');
    var boxExp = byId('pc-painel-explorar');
    var boxDes = byId('pc-painel-desafio');

    if (btnExp) btnExp.className = (modo === 'explorar') ? 'btn btn-blue btn-sm' : 'btn btn-outline btn-sm';
    if (btnDes) btnDes.className = (modo === 'desafio') ? 'btn btn-blue btn-sm' : 'btn btn-outline btn-sm';
    if (boxExp) boxExp.style.display = (modo === 'explorar') ? 'block' : 'none';
    if (boxDes) boxDes.style.display = (modo === 'desafio') ? 'block' : 'none';

    if (modo === 'explorar') {
      atualizarExplorar();
    } else {
      atualizarPlacar();
      sortearAlvo();
    }
  }

  function clientParaCoord(svg, ev) {
    var rect = svg.getBoundingClientRect();
    var cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
    var cy = ev.touches ? ev.touches[0].clientY : ev.clientY;
    var sx = ((cx - rect.left) / rect.width) * 460;
    var sy = ((cy - rect.top) / rect.height) * 420;
    return { x: fromSvgX(sx), y: fromSvgY(sy) };
  }

  function iniciar() {
    var svg = byId('svg-plano-cartesiano');
    if (!svg) return;

    desenharPlanoBase();

    var rngX = byId('rng-pc-x');
    var rngY = byId('rng-pc-y');
    if (rngX) {
      rngX.addEventListener('input', function () {
        px = parseFloat(rngX.value);
        atualizarExplorar();
      });
    }
    if (rngY) {
      rngY.addEventListener('input', function () {
        py = parseFloat(rngY.value);
        atualizarExplorar();
      });
    }

    document.querySelectorAll('.btn-pc-atalho').forEach(function (btn) {
      btn.addEventListener('click', function () {
        px = parseFloat(btn.getAttribute('data-x'));
        py = parseFloat(btn.getAttribute('data-y'));
        atualizarExplorar();
      });
    });

    var btnExp = byId('btn-pc-modo-explorar');
    var btnDes = byId('btn-pc-modo-desafio');
    var btnNovo = byId('btn-pc-novo-alvo');
    if (btnExp) btnExp.addEventListener('click', function () { alternarModo('explorar'); });
    if (btnDes) btnDes.addEventListener('click', function () { alternarModo('desafio'); });
    if (btnNovo) btnNovo.addEventListener('click', sortearAlvo);

    function aoPressionar(ev) {
      var pt = clientParaCoord(svg, ev);
      if (pt.x < -LIM - 0.6 || pt.x > LIM + 0.6 || pt.y < -LIM - 0.6 || pt.y > LIM + 0.6) return;
      ev.preventDefault();
      if (modo === 'desafio') {
        avaliarCliqueDesafio(pt.x, pt.y);
      } else {
        arrastando = true;
        px = Math.max(-LIM, Math.min(LIM, Math.round(pt.x * 2) / 2));
        py = Math.max(-LIM, Math.min(LIM, Math.round(pt.y * 2) / 2));
        atualizarExplorar();
      }
    }

    function aoMover(ev) {
      if (!arrastando || modo !== 'explorar') return;
      ev.preventDefault();
      var pt = clientParaCoord(svg, ev);
      px = Math.max(-LIM, Math.min(LIM, Math.round(pt.x * 2) / 2));
      py = Math.max(-LIM, Math.min(LIM, Math.round(pt.y * 2) / 2));
      atualizarExplorar();
    }

    function aoSoltar() { arrastando = false; }

    svg.addEventListener('mousedown', aoPressionar);
    window.addEventListener('mousemove', aoMover);
    window.addEventListener('mouseup', aoSoltar);
    svg.addEventListener('touchstart', aoPressionar, { passive: false });
    window.addEventListener('touchmove', aoMover, { passive: false });
    window.addEventListener('touchend', aoSoltar);

    alternarModo('explorar');
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
