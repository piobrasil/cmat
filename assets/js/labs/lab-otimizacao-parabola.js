/* =========================================================================
   CMAT — Laboratório Interativo: Ponto de Máximo e Mínimo em Ação
   Livro 6 • Grupo 7 • Módulos 117 e 118 (Ponto de máximo e ponto de mínimo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var cenario = 'canteiro'; // 'canteiro' | 'lancamento'
  var perimetro = 12;
  var ladoX = 2;

  var presetLanc = 'livro';
  var tAtual = 2.5;
  var animando = false;
  var rafId = null;
  var ultimoTs = 0;

  var LANCAMENTOS = {
    livro: { nome: 'f(t) = −0,9t² + 9t', a: 0.9, v0: 9, tMaxAlcance: 10, yEscala: 25, xEscala: 10 },
    foguete: { nome: 'h(t) = −t² + 6t', a: 1.0, v0: 6, tMaxAlcance: 6, yEscala: 10, xEscala: 6 },
    salto: { nome: 'h(t) = −0,5t² + 4t', a: 0.5, v0: 4, tMaxAlcance: 8, yEscala: 10, xEscala: 8 }
  };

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

  function pararAnimacao() {
    animando = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    var btn = byId('btn-ot-animar');
    if (btn) btn.textContent = '▶ Animar Lançamento';
  }

  function renderizarCanteiro() {
    var semi = perimetro / 2;
    var ladoY = semi - ladoX;
    var area = ladoX * ladoY;
    var xPico = semi / 2;
    var areaMax = xPico * xPico;
    var ehMax = Math.abs(ladoX - xPico) < 0.02;

    var elLX = byId('val-ot-x');
    if (elLX) elLX.textContent = fmtNum(ladoX, 2) + ' m';

    var gCena = byId('ot-cena');
    if (!gCena) return;

    // 1) Área esquerda: diagrama do canteiro (x = 12..188, y = 42..290)
    var html = '';
    var cxRect = 114;
    html += '<text x="102" y="34" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#475569">CANTEIRO (P = ' + perimetro + ' m)</text>';
    var boxMax = 112;
    var scaleRect = boxMax / semi;
    var rw = Math.max(12, ladoX * scaleRect);
    var rh = Math.max(12, ladoY * scaleRect);
    var rx = cxRect - rw / 2;
    var ry = 168 - rh / 2;

    html += '<rect x="' + rx.toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + rh.toFixed(1) + '" rx="4" fill="' + (ehMax ? 'rgba(22, 163, 74, 0.22)' : 'rgba(37, 99, 235, 0.16)') + '" stroke="' + (ehMax ? '#16a34a' : '#2563eb') + '" stroke-width="2.4"></rect>';
    html += '<text x="' + cxRect + '" y="' + (ry + rh + 16).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#1d4ed8">x = ' + fmtNum(ladoX, 2) + ' m</text>';
    html += '<text x="' + (rx - 6).toFixed(1) + '" y="' + (ry + rh / 2 + 3).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#6d28d9">' + fmtNum(ladoY, 2) + ' m</text>';
    var areaCabeDentro = (rw >= 62 && rh >= 24);
    var areaY = areaCabeDentro ? (ry + rh / 2 + 4) : (ry - 8);
    html += '<text x="' + cxRect + '" y="' + areaY.toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.4" font-weight="800" fill="' + (ehMax ? '#15803d' : '#0f172a') + '">' + fmtNum(area, 2) + ' m²</text>';
    if (ehMax) {
      html += '<text x="102" y="294" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#16a34a">Quadrado: Área Máxima!</text>';
    }

    // Separador vertical
    html += '<line x1="196" y1="26" x2="196" y2="334" stroke="#e2e8f0" stroke-width="1.2"></line>';

    // 2) Área direita: gráfico cartesiano A(x) (OX = 232..452, OY = 294..58)
    var ox = 236, oy = 294, gw = 212, gh = 224;
    var xMax = semi;
    var yMax = Math.ceil((areaMax * 1.18) / 4) * 4;
    if (yMax < 12) yMax = 12;

    function gx(x) { return ox + (x / xMax) * gw; }
    function gy(y) { return oy - (y / yMax) * gh; }

    // Malha fina e principal
    var passoX = xMax <= 6 ? 1 : 2;
    for (var ix = 0; ix <= xMax; ix += (passoX / 2)) {
      var sx = gx(ix);
      var prinX = Math.abs(ix % passoX) < 0.01;
      html += '<line x1="' + sx.toFixed(1) + '" y1="' + gy(yMax).toFixed(1) + '" x2="' + sx.toFixed(1) + '" y2="' + oy + '" stroke="' + (prinX ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prinX ? '1' : '0.7') + '"></line>';
    }
    var passoY = yMax <= 16 ? 4 : (yMax <= 32 ? 8 : 10);
    for (var iy = 0; iy <= yMax; iy += (passoY / 2)) {
      var sy = gy(iy);
      var prinY = Math.abs(iy % passoY) < 0.01;
      html += '<line x1="' + ox + '" y1="' + sy.toFixed(1) + '" x2="' + (ox + gw) + '" y2="' + sy.toFixed(1) + '" stroke="' + (prinY ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prinY ? '1' : '0.7') + '"></line>';
    }

    // Eixos com setas e rótulos
    html += '<line x1="' + (ox - 4) + '" y1="' + oy + '" x2="' + (ox + gw + 10) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.8"></line>';
    html += '<polygon points="' + (ox + gw + 13) + ',' + oy + ' ' + (ox + gw + 5) + ',' + (oy - 4) + ' ' + (ox + gw + 5) + ',' + (oy + 4) + '" fill="#0f172a"></polygon>';
    html += '<text x="' + (ox + gw + 2) + '" y="' + (oy + 25) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">x (m)</text>';

    html += '<line x1="' + ox + '" y1="' + (oy + 4) + '" x2="' + ox + '" y2="' + (gy(yMax) - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    html += '<polygon points="' + ox + ',' + (gy(yMax) - 13) + ' ' + (ox - 4) + ',' + (gy(yMax) - 5) + ' ' + (ox + 4) + ',' + (gy(yMax) - 5) + '" fill="#0f172a"></polygon>';
    html += '<text x="' + (ox + 7) + '" y="' + (gy(yMax) - 4) + '" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">Área (m²)</text>';

    // Ticks
    for (var tx = passoX; tx <= xMax; tx += passoX) {
      var stx = gx(tx);
      html += '<line x1="' + stx.toFixed(1) + '" y1="' + (oy - 3) + '" x2="' + stx.toFixed(1) + '" y2="' + (oy + 3) + '" stroke="#334155" stroke-width="1.1"></line>';
      html += '<text x="' + stx.toFixed(1) + '" y="' + (oy + 13) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + tx + '</text>';
    }
    for (var ty = passoY; ty <= yMax; ty += passoY) {
      var sty = gy(ty);
      html += '<line x1="' + (ox - 3) + '" y1="' + sty.toFixed(1) + '" x2="' + (ox + 3) + '" y2="' + sty.toFixed(1) + '" stroke="#334155" stroke-width="1.1"></line>';
      html += '<text x="' + (ox - 6) + '" y="' + (sty + 3) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + ty + '</text>';
    }
    html += '<text x="' + (ox - 6) + '" y="' + (oy + 12) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9" font-weight="800" fill="#0f172a">0</text>';

    // Parábola A(x) = -x² + (P/2)x
    var pts = [];
    for (var i = 0; i <= 100; i++) {
      var xi = (i / 100) * xMax;
      var yi = xi * (xMax - xi);
      pts.push(gx(xi).toFixed(1) + ',' + gy(yi).toFixed(1));
    }
    html += '<polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="' + pts.join(' ') + '"></polyline>';

    // Vértice (máximo)
    var sxP = gx(xPico), syP = gy(areaMax);
    html += '<line x1="' + sxP.toFixed(1) + '" y1="' + syP.toFixed(1) + '" x2="' + sxP.toFixed(1) + '" y2="' + oy + '" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"></line>';
    html += '<circle cx="' + sxP.toFixed(1) + '" cy="' + syP.toFixed(1) + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"></circle>';
    html += '<text x="' + sxP.toFixed(1) + '" y="' + (syP - 9).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">Máx (' + fmtNum(xPico, 1) + '; ' + fmtNum(areaMax, 1) + ')</text>';

    // Ponto atual
    var sxA = gx(ladoX), syA = gy(area);
    html += '<circle cx="' + sxA.toFixed(1) + '" cy="' + syA.toFixed(1) + '" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';

    gCena.innerHTML = html;

    byId('ot-lei').textContent = 'A(x) = −x² + ' + fmtNum(semi, 0) + 'x';
    byId('ot-resumo').innerHTML =
      '<strong>Dimensões atuais:</strong> ' + fmtNum(ladoX, 2) + ' m × ' + fmtNum(ladoY, 2) + ' m → Área = <strong style="color:var(--blue);">' + fmtNum(area, 2) + ' m²</strong><br/>' +
      '<strong>Ponto de Máximo (a = −1 &lt; 0):</strong> V(<strong>' + fmtNum(xPico, 2) + '</strong>; <strong>' + fmtNum(areaMax, 2) + '</strong>).';
    byId('ot-distincao').innerHTML =
      '<strong>Não confunda x<sub>v</sub> com y<sub>v</sub>!</strong><br/>• <strong>x<sub>v</sub> = ' + fmtNum(xPico, 2) + ' m</strong> indica <em>qual medida do lado</em> gera o máximo.<br/>• <strong>y<sub>v</sub> = ' + fmtNum(areaMax, 2) + ' m²</strong> é <em>qual é a área máxima</em> obtida.';
  }

  function renderizarLancamento() {
    var cfg = LANCAMENTOS[presetLanc] || LANCAMENTOS.livro;
    var tMax = cfg.tMaxAlcance;
    if (tAtual > tMax) tAtual = tMax;
    if (tAtual < 0) tAtual = 0;

    var tPico = cfg.v0 / (2 * cfg.a);
    var hPico = -cfg.a * tPico * tPico + cfg.v0 * tPico;
    var hAtual = Math.max(0, -cfg.a * tAtual * tAtual + cfg.v0 * tAtual);

    var elLT = byId('val-ot-t');
    if (elLT) elLT.textContent = fmtNum(tAtual, 2) + ' s';

    var gCena = byId('ot-cena');
    if (!gCena) return;

    var ox = 56, oy = 294, gw = 382, gh = 228;
    var xMax = cfg.xEscala;
    var yMax = cfg.yEscala;

    function gx(t) { return ox + (t / xMax) * gw; }
    function gy(h) { return oy - (h / yMax) * gh; }

    var html = '';
    // Malha
    var passoX = xMax <= 8 ? 1 : 2;
    for (var ix = 0; ix <= xMax; ix += (passoX / 2)) {
      var sx = gx(ix);
      var px = Math.abs(ix % passoX) < 0.01;
      html += '<line x1="' + sx.toFixed(1) + '" y1="' + gy(yMax).toFixed(1) + '" x2="' + sx.toFixed(1) + '" y2="' + oy + '" stroke="' + (px ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (px ? '1' : '0.7') + '"></line>';
    }
    var passoY = yMax <= 12 ? 2 : 5;
    for (var iy = 0; iy <= yMax; iy += (passoY / 2)) {
      var sy = gy(iy);
      var py = Math.abs(iy % passoY) < 0.01;
      html += '<line x1="' + ox + '" y1="' + sy.toFixed(1) + '" x2="' + (ox + gw) + '" y2="' + sy.toFixed(1) + '" stroke="' + (py ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (py ? '1' : '0.7') + '"></line>';
    }

    // Eixos
    html += '<line x1="' + (ox - 6) + '" y1="' + oy + '" x2="' + (ox + gw + 12) + '" y2="' + oy + '" stroke="#0f172a" stroke-width="1.85"></line>';
    html += '<polygon points="' + (ox + gw + 15) + ',' + oy + ' ' + (ox + gw + 7) + ',' + (oy - 4.2) + ' ' + (ox + gw + 7) + ',' + (oy + 4.2) + '" fill="#0f172a"></polygon>';
    html += '<text x="' + (ox + gw + 6) + '" y="' + (oy + 26) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Tempo t (s)</text>';

    html += '<line x1="' + ox + '" y1="' + (oy + 6) + '" x2="' + ox + '" y2="' + (gy(yMax) - 12) + '" stroke="#0f172a" stroke-width="1.85"></line>';
    html += '<polygon points="' + ox + ',' + (gy(yMax) - 15) + ' ' + (ox - 4.2) + ',' + (gy(yMax) - 7) + ' ' + (ox + 4.2) + ',' + (gy(yMax) - 7) + '" fill="#0f172a"></polygon>';
    html += '<text x="' + (ox + 8) + '" y="' + (gy(yMax) - 6) + '" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Altura h (m)</text>';

    for (var tx = passoX; tx <= xMax; tx += passoX) {
      var stx = gx(tx);
      html += '<line x1="' + stx.toFixed(1) + '" y1="' + (oy - 3.5) + '" x2="' + stx.toFixed(1) + '" y2="' + (oy + 3.5) + '" stroke="#334155" stroke-width="1.15"></line>';
      html += '<text x="' + stx.toFixed(1) + '" y="' + (oy + 14) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + tx + '</text>';
    }
    for (var ty = passoY; ty <= yMax; ty += passoY) {
      var sty = gy(ty);
      html += '<line x1="' + (ox - 3.5) + '" y1="' + sty.toFixed(1) + '" x2="' + (ox + 3.5) + '" y2="' + sty.toFixed(1) + '" stroke="#334155" stroke-width="1.15"></line>';
      html += '<text x="' + (ox - 7) + '" y="' + (sty + 3.2) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="700" fill="#475569">' + ty + '</text>';
    }
    html += '<text x="' + (ox - 6) + '" y="' + (oy + 13) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="800" fill="#0f172a">0</text>';

    // Trajetória completa tracejada + percorrida sólida
    var ptsFull = [];
    for (var i = 0; i <= 120; i++) {
      var ti = (i / 120) * tMax;
      var hi = Math.max(0, -cfg.a * ti * ti + cfg.v0 * ti);
      ptsFull.push(gx(ti).toFixed(1) + ',' + gy(hi).toFixed(1));
    }
    html += '<polyline fill="none" stroke="#93c5fd" stroke-width="2" stroke-dasharray="5 4" points="' + ptsFull.join(' ') + '"></polyline>';

    var ptsDone = [];
    for (var j = 0; j <= 80; j++) {
      var tj = (j / 80) * tAtual;
      var hj = Math.max(0, -cfg.a * tj * tj + cfg.v0 * tj);
      ptsDone.push(gx(tj).toFixed(1) + ',' + gy(hj).toFixed(1));
    }
    if (ptsDone.length > 1) {
      html += '<polyline fill="none" stroke="#2563eb" stroke-width="2.8" points="' + ptsDone.join(' ') + '"></polyline>';
    }

    // Ponto de máximo
    var sxP = gx(tPico), syP = gy(hPico);
    html += '<line x1="' + sxP.toFixed(1) + '" y1="' + syP.toFixed(1) + '" x2="' + sxP.toFixed(1) + '" y2="' + oy + '" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"></line>';
    html += '<circle cx="' + sxP.toFixed(1) + '" cy="' + syP.toFixed(1) + '" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"></circle>';
    html += '<text x="' + sxP.toFixed(1) + '" y="' + (syP - 10).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#dc2626">V(' + fmtNum(tPico, 1) + ' s; ' + fmtNum(hPico, 2) + ' m)</text>';

    // Projétil atual
    var sxB = gx(tAtual), syB = gy(hAtual);
    html += '<circle cx="' + sxB.toFixed(1) + '" cy="' + syB.toFixed(1) + '" r="10" fill="rgba(22, 163, 74, 0.2)"></circle>';
    html += '<circle cx="' + sxB.toFixed(1) + '" cy="' + syB.toFixed(1) + '" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';

    gCena.innerHTML = html;

    byId('ot-lei').textContent = cfg.nome;
    byId('ot-resumo').innerHTML =
      '<strong>Instante t = ' + fmtNum(tAtual, 2) + ' s:</strong> altura = <strong style="color:var(--blue);">' + fmtNum(hAtual, 2) + ' m</strong><br/>' +
      '<strong>Ponto de Máximo:</strong> t<sub>v</sub> = <strong>' + fmtNum(tPico, 2) + ' s</strong> • h<sub>máx</sub> = <strong>' + fmtNum(hPico, 2) + ' m</strong> • Retorna ao solo em <strong>' + fmtNum(tMax, 1) + ' s</strong>.';
    byId('ot-distincao').innerHTML =
      '<strong>Leitura estratégica de prova:</strong><br/>• <strong>t<sub>v</sub> = ' + fmtNum(tPico, 2) + ' s</strong> responde <em>"em quanto tempo"</em> atinge o topo.<br/>• <strong>y<sub>v</sub> = ' + fmtNum(hPico, 2) + ' m</strong> responde <em>"qual é a altura máxima"</em>.';
  }

  function atualizar() {
    if (cenario === 'canteiro') renderizarCanteiro();
    else renderizarLancamento();
  }

  function alternarCenario(novo) {
    pararAnimacao();
    cenario = novo;
    var btnCan = byId('btn-ot-canteiro');
    var btnLan = byId('btn-ot-lancamento');
    var ctrlCan = byId('ot-ctrl-canteiro');
    var ctrlLan = byId('ot-ctrl-lancamento');

    if (btnCan) btnCan.classList.toggle('ativo', novo === 'canteiro');
    if (btnLan) btnLan.classList.toggle('ativo', novo === 'lancamento');
    if (ctrlCan) ctrlCan.style.display = novo === 'canteiro' ? 'block' : 'none';
    if (ctrlLan) ctrlLan.style.display = novo === 'lancamento' ? 'block' : 'none';
    atualizar();
  }

  function stepAnimacao(ts) {
    if (!animando) return;
    if (!ultimoTs) ultimoTs = ts;
    var dt = (ts - ultimoTs) / 1000;
    ultimoTs = ts;

    var cfg = LANCAMENTOS[presetLanc] || LANCAMENTOS.livro;
    tAtual += dt * (cfg.tMaxAlcance / 3.2);
    if (tAtual >= cfg.tMaxAlcance) {
      tAtual = cfg.tMaxAlcance;
      var rngT = byId('rng-ot-t');
      if (rngT) rngT.value = String(tAtual);
      renderizarLancamento();
      pararAnimacao();
      return;
    }
    var rngT2 = byId('rng-ot-t');
    if (rngT2) rngT2.value = String(tAtual);
    renderizarLancamento();
    rafId = requestAnimationFrame(stepAnimacao);
  }

  function iniciar() {
    var gCena = byId('ot-cena');
    if (!gCena) return;

    var btnCan = byId('btn-ot-canteiro');
    var btnLan = byId('btn-ot-lancamento');
    if (btnCan) btnCan.addEventListener('click', function () { alternarCenario('canteiro'); });
    if (btnLan) btnLan.addEventListener('click', function () { alternarCenario('lancamento'); });

    var rngX = byId('rng-ot-x');
    if (rngX) {
      rngX.addEventListener('input', function () {
        ladoX = parseFloat(rngX.value);
        atualizar();
      });
    }

    document.querySelectorAll('.btn-ot-perimetro').forEach(function (btn) {
      btn.addEventListener('click', function () {
        perimetro = parseInt(btn.getAttribute('data-p'), 10);
        var maxX = (perimetro / 2) - 0.5;
        if (rngX) {
          rngX.max = String(maxX);
          ladoX = Math.min(maxX, perimetro / 4);
          rngX.value = String(ladoX);
        }
        document.querySelectorAll('.btn-ot-perimetro').forEach(function (b) {
          b.className = (b === btn) ? 'btn btn-blue btn-sm btn-ot-perimetro' : 'btn btn-outline btn-sm btn-ot-perimetro';
        });
        atualizar();
      });
    });

    var rngT = byId('rng-ot-t');
    if (rngT) {
      rngT.addEventListener('input', function () {
        pararAnimacao();
        tAtual = parseFloat(rngT.value);
        atualizar();
      });
    }

    document.querySelectorAll('.btn-ot-lanc').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pararAnimacao();
        presetLanc = btn.getAttribute('data-lanc');
        var cfg = LANCAMENTOS[presetLanc] || LANCAMENTOS.livro;
        if (rngT) {
          rngT.max = String(cfg.tMaxAlcance);
          tAtual = cfg.tMaxAlcance / 4;
          rngT.value = String(tAtual);
        }
        document.querySelectorAll('.btn-ot-lanc').forEach(function (b) {
          b.className = (b === btn) ? 'btn btn-blue btn-sm btn-ot-lanc' : 'btn btn-outline btn-sm btn-ot-lanc';
        });
        atualizar();
      });
    });

    var btnAnimar = byId('btn-ot-animar');
    if (btnAnimar) {
      btnAnimar.addEventListener('click', function () {
        if (animando) {
          pararAnimacao();
        } else {
          var cfg = LANCAMENTOS[presetLanc] || LANCAMENTOS.livro;
          if (tAtual >= cfg.tMaxAlcance - 0.05) tAtual = 0;
          animando = true;
          ultimoTs = 0;
          btnAnimar.textContent = '⏸ Pausar';
          rafId = requestAnimationFrame(stepAnimacao);
        }
      });
    }

    alternarCenario('canteiro');
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
