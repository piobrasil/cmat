/* =========================================================================
   CMAT — Laboratório Interativo: Feixe de Paralelas (Teorema de Tales)
   Inclui Transversais Cruzadas (X), Razão Parte/Todo e Desafio Calcule x
   Livro 3 • Grupo 3 • Módulos 51 a 53
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var Y_A = 50;
  var Y_C = 290;
  var PX_UNIT = 24;

  var modoAtual = 'explorar'; // 'explorar' | 'desafio'
  var dispAtual = 'separadas'; // 'separadas' | 'cruzadas'
  var desafioAtual = null;
  var desafioResolvido = false;

  var BANCO_DESAFIOS = [
    { disp: 'separadas', posB: 4, angT: 14, angU: -22, ab: 4, bc: 6, de: 6, ef: 9, oculto: 'ef' },
    { disp: 'cruzadas',  posB: 4, angT: 26, angU: -26, ab: 3, bc: 4.5, de: 4, ef: 6, oculto: 'de' },
    { disp: 'separadas', posB: 3, angT: -16, angU: 20, ab: 3, bc: 7, de: 4.5, ef: 10.5, oculto: 'bc' },
    { disp: 'cruzadas',  posB: 6, angT: 24, angU: -24, ab: 9, bc: 6, de: 12, ef: 8, oculto: 'ef' },
    { disp: 'separadas', posB: 5, angT: 10, angU: -28, ab: 5, bc: 5, de: 8, ef: 8, oculto: 'ab' },
    { disp: 'cruzadas',  posB: 7, angT: 25, angU: -22, ab: 14, bc: 6, de: 21, ef: 9, oculto: 'ab' }
  ];

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtBr(n, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(n).toFixed(c).replace(/\.?0+$/, '').replace('.', ',');
  }

  function desenharMalha() {
    var g = byId('tales-malha');
    if (!g) return;
    var html = '';
    for (var u = 0; u <= 10; u++) {
      var y = Y_A + u * PX_UNIT;
      var prin = (u % 2 === 0);
      html += '<line x1="48" y1="' + y + '" x2="432" y2="' + y + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1' : '0.8') + '"></line>';
      if (prin) {
        html += '<text x="40" y="' + (y + 3.5) + '" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="9.5" font-weight="700" fill="#64748b">' + u + '</text>';
      }
    }
    for (var x = 60; x <= 420; x += 24) {
      html += '<line x1="' + x + '" y1="30" x2="' + x + '" y2="310" stroke="#f1f5f9" stroke-width="0.9"></line>';
    }
    html += '<line x1="48" y1="36" x2="48" y2="306" stroke="#94a3b8" stroke-width="1.2"></line>';
    g.innerHTML = html;
  }

  function desenharFeixe(posB, angT, angU, disp, rotulosSeg) {
    var yA = Y_A;
    var yB = Y_A + posB * PX_UNIT;
    var yC = Y_C;

    var pHtml = '';
    pHtml += '<line x1="54" y1="' + yA + '" x2="424" y2="' + yA + '" stroke="#2563eb" stroke-width="2.2"></line>';
    pHtml += '<line x1="54" y1="' + yB.toFixed(1) + '" x2="424" y2="' + yB.toFixed(1) + '" stroke="#2563eb" stroke-width="2.5"></line>';
    pHtml += '<line x1="54" y1="' + yC + '" x2="424" y2="' + yC + '" stroke="#2563eb" stroke-width="2.2"></line>';
    pHtml += '<text x="430" y="' + (yA + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">a</text>';
    pHtml += '<text x="430" y="' + (yB + 4).toFixed(1) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">b</text>';
    pHtml += '<text x="430" y="' + (yC + 4) + '" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">c</text>';
    byId('tales-paralelas').innerHTML = pHtml;

    // Se cruzadas, ambas passam pelo ponto central (240, yB) formando um X sobre a paralela b
    var xCentroT = (disp === 'cruzadas') ? 240 : 160;
    var xCentroU = (disp === 'cruzadas') ? 240 : 310;
    var yRef = (disp === 'cruzadas') ? yB : 170;

    // Em cruzadas garantimos ângulos opostos bem visíveis se estiverem muito próximos
    var efAngT = angT;
    var efAngU = angU;
    if (disp === 'cruzadas' && Math.abs(efAngT - efAngU) < 20) {
      efAngT = 26;
      efAngU = -26;
    }

    var radT = (efAngT * Math.PI) / 180;
    var radU = (efAngU * Math.PI) / 180;
    var tanT = Math.tan(radT);
    var tanU = Math.tan(radU);

    function xNaLinha(xc, tanAng, y) {
      return xc + (y - yRef) * tanAng;
    }

    var tTopX = xNaLinha(xCentroT, tanT, 28);
    var tBotX = xNaLinha(xCentroT, tanT, 312);
    var uTopX = xNaLinha(xCentroU, tanU, 28);
    var uBotX = xNaLinha(xCentroU, tanU, 312);

    var trHtml = '';
    trHtml += '<line x1="' + tTopX.toFixed(1) + '" y1="28" x2="' + tBotX.toFixed(1) + '" y2="312" stroke="#7c3aed" stroke-width="2.3"></line>';
    trHtml += '<line x1="' + uTopX.toFixed(1) + '" y1="28" x2="' + uBotX.toFixed(1) + '" y2="312" stroke="#16a34a" stroke-width="2.3"></line>';
    trHtml += '<text x="' + (tTopX - 10).toFixed(1) + '" y="36" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="12" font-weight="800" fill="#6d28d9">t</text>';
    trHtml += '<text x="' + (uTopX + 8).toFixed(1) + '" y="36" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="12" font-weight="800" fill="#15803d">u</text>';
    byId('tales-transversais').innerHTML = trHtml;

    var pts = [
      { nome: 'A', x: xNaLinha(xCentroT, tanT, yA), y: yA, cor: '#7c3aed', dx: -14 },
      { nome: 'B', x: xNaLinha(xCentroT, tanT, yB), y: yB, cor: '#7c3aed', dx: -16 },
      { nome: 'C', x: xNaLinha(xCentroT, tanT, yC), y: yC, cor: '#7c3aed', dx: -14 },
      { nome: 'D', x: xNaLinha(xCentroU, tanU, yA), y: yA, cor: '#16a34a', dx: 14 },
      { nome: 'E', x: xNaLinha(xCentroU, tanU, yB), y: yB, cor: '#16a34a', dx: 16 },
      { nome: 'F', x: xNaLinha(xCentroU, tanU, yC), y: yC, cor: '#16a34a', dx: 14 }
    ];

    var ptHtml = '';
    pts.forEach(function (p) {
      ptHtml += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="' + p.cor + '" stroke="#ffffff" stroke-width="1.5"></circle>';
      ptHtml += '<text x="' + (p.x + p.dx).toFixed(1) + '" y="' + (p.y - 6).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="' + p.cor + '">' + p.nome + '</text>';
    });

    var mABx = (pts[0].x + pts[1].x) / 2 - 22;
    var mABy = (pts[0].y + pts[1].y) / 2 + 4;
    var mBCx = (pts[1].x + pts[2].x) / 2 - 22;
    var mBCy = (pts[1].y + pts[2].y) / 2 + 4;
    var mDEx = (pts[3].x + pts[4].x) / 2 + 24;
    var mDEy = (pts[3].y + pts[4].y) / 2 + 4;
    var mEFx = (pts[4].x + pts[5].x) / 2 + 24;
    var mEFy = (pts[4].y + pts[5].y) / 2 + 4;

    function desenharRotulo(x, y, txt, cor) {
      var ehX = (txt === 'x');
      if (ehX) {
        return '<rect x="' + (x - 13).toFixed(1) + '" y="' + (y - 12).toFixed(1) + '" width="26" height="18" rx="5" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"></rect>' +
          '<text x="' + x.toFixed(1) + '" y="' + (y + 1).toFixed(1) + '" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="13" font-weight="800" fill="#dc2626">x</text>';
      }
      return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="800" fill="' + cor + '">' + txt + '</text>';
    }

    ptHtml += desenharRotulo(mABx, mABy, rotulosSeg.ab, '#6d28d9');
    ptHtml += desenharRotulo(mBCx, mBCy, rotulosSeg.bc, '#6d28d9');
    ptHtml += desenharRotulo(mDEx, mDEy, rotulosSeg.de, '#15803d');
    ptHtml += desenharRotulo(mEFx, mEFy, rotulosSeg.ef, '#15803d');

    byId('tales-pontos').innerHTML = ptHtml;
    return { radT: radT, radU: radU };
  }

  function renderizarExplorar() {
    var posB = parseFloat(byId('rng-tales-b').value);
    var angT = parseFloat(byId('rng-tales-t').value);
    var angU = parseFloat(byId('rng-tales-u').value);

    byId('val-tales-b').textContent = fmtBr(posB, 1);
    byId('val-tales-t').textContent = (angT < 0 ? '−' + Math.abs(angT) : String(angT)) + '°';
    byId('val-tales-u').textContent = (angU < 0 ? '−' + Math.abs(angU) : String(angU)) + '°';

    var efAngT = angT, efAngU = angU;
    if (dispAtual === 'cruzadas' && Math.abs(efAngT - efAngU) < 20) {
      efAngT = 26;
      efAngU = -26;
    }

    var h1 = posB;
    var h2 = 10 - posB;
    var lenAB = h1 / Math.cos((efAngT * Math.PI) / 180);
    var lenBC = h2 / Math.cos((efAngT * Math.PI) / 180);
    var lenDE = h1 / Math.cos((efAngU * Math.PI) / 180);
    var lenEF = h2 / Math.cos((efAngU * Math.PI) / 180);
    var lenAC = lenAB + lenBC;
    var lenDF = lenDE + lenEF;

    desenharFeixe(posB, angT, angU, dispAtual, {
      ab: fmtBr(lenAB, 2),
      bc: fmtBr(lenBC, 2),
      de: fmtBr(lenDE, 2),
      ef: fmtBr(lenEF, 2)
    });

    var razaoPP = lenAB / lenBC;
    var razaoPT = lenAB / lenAC;

    byId('tales-proporcao').innerHTML =
      '<span class="frac"><span class="num">AB</span><span class="den">BC</span></span>' +
      '<span>=</span>' +
      '<span class="frac" style="color:var(--purple);"><span class="num">' + fmtBr(lenAB, 2) + '</span><span class="den">' + fmtBr(lenBC, 2) + '</span></span>' +
      '<span>=</span>' +
      '<strong style="color:var(--blue);">' + fmtBr(razaoPP, 2) + '</strong>' +
      '<span>=</span>' +
      '<span class="frac" style="color:var(--green);"><span class="num">' + fmtBr(lenDE, 2) + '</span><span class="den">' + fmtBr(lenEF, 2) + '</span></span>' +
      '<span>=</span>' +
      '<span class="frac"><span class="num">DE</span><span class="den">EF</span></span>';

    byId('tales-parte-todo').textContent = 'Razão parte / todo: AB / AC = DE / DF = ' + fmtBr(h1, 1) + ' / 10 = ' + fmtBr(razaoPT, 2) + ' (AC = ' + fmtBr(lenAC, 2) + ' u • DF = ' + fmtBr(lenDF, 2) + ' u)';
    byId('tales-medidas-t').textContent = 'Transversal t (roxa): AB = ' + fmtBr(lenAB, 2) + ' u • BC = ' + fmtBr(lenBC, 2) + ' u';
    byId('tales-medidas-u').textContent = 'Transversal u (verde): DE = ' + fmtBr(lenDE, 2) + ' u • EF = ' + fmtBr(lenEF, 2) + ' u';
    byId('tales-conclusao').textContent = dispAtual === 'cruzadas'
      ? 'Transversais cruzadas (X): siga sempre a mesma reta transversal (A–B–C na roxa; D–E–F na verde) para não trocar a correspondência!'
      : 'Invariância confirmada: mudar a inclinação altera os comprimentos, mas preserva as razões AB/BC = DE/EF e AB/AC = DE/DF.';
  }

  function sortearDesafio() {
    var prox = desafioAtual;
    while (prox === desafioAtual) {
      prox = BANCO_DESAFIOS[Math.floor(Math.random() * BANCO_DESAFIOS.length)];
    }
    desafioAtual = prox;
    desafioResolvido = false;
    byId('inp-tales-x').value = '';
    byId('tales-desafio-fb').textContent = '';
    renderizarDesafio();
  }

  function renderizarDesafio() {
    if (!desafioAtual) sortearDesafio();
    var d = desafioAtual;
    var rAB = (d.oculto === 'ab' && !desafioResolvido) ? 'x' : fmtBr(d.ab, 2);
    var rBC = (d.oculto === 'bc' && !desafioResolvido) ? 'x' : fmtBr(d.bc, 2);
    var rDE = (d.oculto === 'de' && !desafioResolvido) ? 'x' : fmtBr(d.de, 2);
    var rEF = (d.oculto === 'ef' && !desafioResolvido) ? 'x' : fmtBr(d.ef, 2);

    desenharFeixe(d.posB, d.angT, d.angU, d.disp, { ab: rAB, bc: rBC, de: rDE, ef: rEF });

    byId('tales-desafio-texto').innerHTML =
      'Sendo <strong>a // b // c</strong> (' + (d.disp === 'cruzadas' ? '<strong>transversais cruzadas em X</strong>' : 'transversais separadas') +
      '), observe os segmentos na transversal <strong>t</strong> (roxa) e na transversal <strong>u</strong> (verde) e calcule <strong>x</strong>:';

    byId('tales-proporcao').innerHTML =
      '<span class="frac" style="color:var(--purple);"><span class="num">' + rAB + '</span><span class="den">' + rBC + '</span></span>' +
      '<span>=</span>' +
      '<span class="frac" style="color:var(--green);"><span class="num">' + rDE + '</span><span class="den">' + rEF + '</span></span>' +
      (desafioResolvido ? ('<span style="margin-left:0.45rem; color:var(--green); font-weight:800;">⇒ x = ' + fmtBr(d[d.oculto], 2) + '</span>') : '');

    byId('tales-parte-todo').textContent = desafioResolvido
      ? ('Conferência parte / todo: AB / AC = ' + fmtBr(d.ab / (d.ab + d.bc), 2) + ' = DE / DF')
      : 'Monte a proporção seguindo cada transversal (AB / BC = DE / EF) e calcule x.';
    byId('tales-medidas-t').textContent = 'Transversal t (roxa): AB = ' + rAB + ' • BC = ' + rBC;
    byId('tales-medidas-u').textContent = 'Transversal u (verde): DE = ' + rDE + ' • EF = ' + rEF;
    byId('tales-conclusao').textContent = desafioResolvido ? 'Desafio concluído! Clique em "Sortear Novo" para praticar outro caso.' : '';
  }

  function conferirDesafio() {
    if (!desafioAtual) return;
    var bruto = byId('inp-tales-x').value.trim().replace(',', '.');
    var val = Number(bruto);
    var fb = byId('tales-desafio-fb');
    if (!bruto || !isFinite(val)) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Digite um valor numérico para x.';
      return;
    }
    var gab = desafioAtual[desafioAtual.oculto];
    if (Math.abs(val - gab) < 0.02) {
      desafioResolvido = true;
      fb.style.color = 'var(--green)';
      fb.textContent = 'Correto! Aplicando o Teorema de Tales, encontramos x = ' + fmtBr(gab, 2) + '.';
      renderizarDesafio();
    } else {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Ainda não! Confira a correspondência entre a transversal roxa (AB/BC) e a verde (DE/EF) e tente novamente.';
    }
  }

  function atualizarModo() {
    byId('painel-tales-explorar').style.display = (modoAtual === 'explorar') ? 'block' : 'none';
    byId('painel-tales-desafio').style.display = (modoAtual === 'desafio') ? 'block' : 'none';
    if (modoAtual === 'explorar') renderizarExplorar();
    else {
      if (!desafioAtual) sortearDesafio();
      else renderizarDesafio();
    }
  }

  function iniciarLabTales() {
    if (!byId('svg-tales')) return;
    desenharMalha();

    document.querySelectorAll('.btn-tales-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-tales-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarModo();
      });
    });

    document.querySelectorAll('.btn-tales-disp').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dispAtual = btn.getAttribute('data-disp');
        document.querySelectorAll('.btn-tales-disp').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        renderizarExplorar();
      });
    });

    ['rng-tales-b', 'rng-tales-t', 'rng-tales-u'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', renderizarExplorar);
    });

    document.querySelectorAll('.btn-tales-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        byId('rng-tales-b').value = btn.getAttribute('data-b');
        byId('rng-tales-t').value = btn.getAttribute('data-t');
        byId('rng-tales-u').value = btn.getAttribute('data-u');
        renderizarExplorar();
      });
    });

    byId('btn-tales-sortear').addEventListener('click', sortearDesafio);
    byId('btn-tales-conferir').addEventListener('click', conferirDesafio);
    byId('inp-tales-x').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); conferirDesafio(); }
    });
    byId('btn-tales-revelar').addEventListener('click', function () {
      if (!desafioAtual) return;
      desafioResolvido = true;
      byId('tales-desafio-fb').style.color = 'var(--blue)';
      byId('tales-desafio-fb').textContent = 'Resolução revelada: x = ' + fmtBr(desafioAtual[desafioAtual.oculto], 2) + '.';
      renderizarDesafio();
    });

    atualizarModo();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabTales);
})();
