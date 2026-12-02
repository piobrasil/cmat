/* =========================================================================
   CMAT — Laboratório Interativo: Lucro, Prejuízo e Remarcações Sucessivas
   Livro 8 • Grupo 10 • Módulo 151 (Lucro e prejuízo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var estado = {
    modo: 'cv' // 'cv' (compra x venda) | 'remarcacao'
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtMoeda(v) {
    return 'R$ ' + Number(v).toFixed(2).replace('.', ',');
  }

  function fmtPct(v, casas) {
    var c = typeof casas === 'number' ? casas : 1;
    var s = Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
    return s.replace('-', '−') + '%';
  }

  function desenharCV(c, v) {
    var gMalha = byId('lp-malha');
    var gEixos = byId('lp-eixos');
    var gBarras = byId('lp-barras');
    var x0 = 72, y0 = 330, w = 356, h = 264;
    var yTop = y0 - h;
    var maxVal = Math.max(c, v, 50);
    var passo = maxVal <= 100 ? 20 : (maxVal <= 300 ? 50 : 100);
    var yMax = Math.ceil((maxVal * 1.15) / passo) * passo;

    var m = '';
    for (var s = 0; s <= 10; s++) {
      var sy = y0 - (s / 10) * h;
      m += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (s % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (s % 2 === 0 ? '1' : '0.75') + '"></line>';
    }
    for (var k = 0; k <= 8; k++) {
      var sx = x0 + (k / 8) * w;
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + y0 + '" stroke="#f1f5f9" stroke-width="0.75"></line>';
    }
    gMalha.innerHTML = m;

    var e = '';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 8) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + 8) + '" y="' + (yTop - 12) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">Valores em R$ (Custo × Venda)</text>';

    for (var tv = 0; tv <= yMax; tv += passo) {
      var ty = y0 - (tv / yMax) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">R$ ' + tv + '</text>';
    }
    gEixos.innerHTML = e;

    var hc = (c / yMax) * h;
    var hv = (v / yMax) * h;
    var yc = y0 - hc;
    var yv = y0 - hv;
    var diff = v - c;

    var b = '';
    // Barra Compra (C)
    b += '<rect x="128" y="' + yc.toFixed(1) + '" width="82" height="' + hc.toFixed(1) + '" rx="4" fill="#2563eb" opacity="0.9"></rect>';
    b += '<text x="169" y="' + (yc - 7).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="#1e40af">' + fmtMoeda(c) + '</text>';
    b += '<text x="169" y="' + (y0 + 17) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Compra (C)</text>';

    // Linha tracejada do nível de Custo
    b += '<line x1="128" y1="' + yc.toFixed(1) + '" x2="368" y2="' + yc.toFixed(1) + '" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"></line>';

    // Barra Venda (V)
    var corV = diff > 0 ? '#16a34a' : (diff < 0 ? '#dc2626' : '#64748b');
    b += '<rect x="268" y="' + yv.toFixed(1) + '" width="82" height="' + hv.toFixed(1) + '" rx="4" fill="' + corV + '" opacity="0.9"></rect>';
    b += '<text x="309" y="' + (yv - 7).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10.2" font-weight="800" fill="' + corV + '">' + fmtMoeda(v) + '</text>';
    b += '<text x="309" y="' + (y0 + 17) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Venda (V)</text>';

    // Faixa destacada da diferença (Lucro ou Prejuízo)
    if (Math.abs(diff) > 0.01) {
      var yTopDiff = Math.min(yc, yv);
      var hDiff = Math.abs(hc - hv);
      b += '<rect x="356" y="' + yTopDiff.toFixed(1) + '" width="12" height="' + Math.max(2, hDiff).toFixed(1) + '" rx="2" fill="' + corV + '"></rect>';
      b += '<text x="374" y="' + (yTopDiff + hDiff / 2 + 3.5).toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="' + corV + '">' + (diff > 0 ? '+L' : '−P') + '</text>';
    }
    gBarras.innerHTML = b;
  }

  function desenharRemarcacao(p0, p1, p2, r1, r2) {
    var gMalha = byId('lp-malha');
    var gEixos = byId('lp-eixos');
    var gBarras = byId('lp-barras');
    var x0 = 72, y0 = 330, w = 356, h = 264;
    var yTop = y0 - h;
    var maxVal = Math.max(p0, p1, p2, 100);
    var passo = maxVal <= 150 ? 25 : (maxVal <= 300 ? 50 : 100);
    var yMax = Math.ceil((maxVal * 1.15) / passo) * passo;

    var m = '';
    for (var s = 0; s <= 10; s++) {
      var sy = y0 - (s / 10) * h;
      m += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (s % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (s % 2 === 0 ? '1' : '0.75') + '"></line>';
    }
    gMalha.innerHTML = m;

    var e = '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 8) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + 8) + '" y="' + (yTop - 12) + '" font-family="-apple-system, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">Remarcações Sucessivas sobre P₀</text>';
    for (var tv = 0; tv <= yMax; tv += passo) {
      var ty = y0 - (tv / yMax) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">R$ ' + tv + '</text>';
    }
    gEixos.innerHTML = e;

    var itens = [
      { lbl: 'Inicial (P₀)', val: p0, cor: '#2563eb' },
      { lbl: 'Após ' + (r1 >= 0 ? '+' : '') + r1 + '%', val: p1, cor: '#7c3aed' },
      { lbl: 'Após ' + (r2 >= 0 ? '+' : '') + r2 + '%', val: p2, cor: p2 >= p0 ? '#16a34a' : '#dc2626' }
    ];
    var b = '';
    var yBase = y0 - (p0 / yMax) * h;
    b += '<line x1="' + x0 + '" y1="' + yBase.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + yBase.toFixed(1) + '" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4 3"></line>';
    itens.forEach(function (it, idx) {
      var bh = (it.val / yMax) * h;
      var bx = x0 + 36 + idx * 108;
      var by = y0 - bh;
      b += '<rect x="' + bx + '" y="' + by.toFixed(1) + '" width="66" height="' + bh.toFixed(1) + '" rx="4" fill="' + it.cor + '" opacity="0.9"></rect>';
      b += '<text x="' + (bx + 33) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#0f172a">' + fmtMoeda(it.val) + '</text>';
      b += '<text x="' + (bx + 33) + '" y="' + (y0 + 17) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#334155">' + it.lbl + '</text>';
    });
    gBarras.innerHTML = b;
  }

  function atualizar() {
    if (estado.modo === 'cv') {
      var c = parseFloat(byId('rng-lp-c').value) || 25;
      var v = parseFloat(byId('rng-lp-v').value) || 30;
      byId('val-lp-c').textContent = fmtMoeda(c);
      byId('val-lp-v').textContent = fmtMoeda(v);

      desenharCV(c, v);

      var diff = v - c;
      var taxa = (diff / c) * 100;
      var resHtml = '';
      if (diff > 0) {
        resHtml = '<strong style="color:var(--green);">Lucro (V &gt; C):</strong> L = ' + fmtMoeda(v) + ' − ' + fmtMoeda(c) + ' = <strong>' + fmtMoeda(diff) + '</strong><br/>Taxa sobre a compra: ' + fmtMoeda(diff) + ' ÷ ' + fmtMoeda(c) + ' = <strong>' + fmtPct(taxa, 2) + ' de lucro</strong>.';
      } else if (diff < 0) {
        var prej = c - v;
        resHtml = '<strong style="color:var(--red);">Prejuízo (V &lt; C):</strong> P = ' + fmtMoeda(c) + ' − ' + fmtMoeda(v) + ' = <strong>' + fmtMoeda(prej) + '</strong><br/>Taxa sobre a compra: ' + fmtMoeda(prej) + ' ÷ ' + fmtMoeda(c) + ' = <strong>' + fmtPct((prej / c) * 100, 2) + ' de prejuízo</strong>.';
      } else {
        resHtml = '<strong>Ponto de equilíbrio (V = C):</strong> não há lucro nem prejuízo (0%).';
      }
      byId('lp-resultado').innerHTML = resHtml;
      byId('lp-dica').innerHTML = '<strong>Regra de ouro:</strong> A porcentagem de lucro ou prejuízo é sempre calculada em relação ao <strong>preço de compra (C)</strong>, e nunca sobre o preço de venda (salvo indicação explícita).';
    } else {
      var p0 = parseFloat(byId('rng-lp-p0').value) || 100;
      var r1 = parseFloat(byId('rng-lp-r1').value) || 0;
      var r2 = parseFloat(byId('rng-lp-r2').value) || 0;
      byId('val-lp-p0').textContent = fmtMoeda(p0);
      byId('val-lp-r1').textContent = (r1 >= 0 ? '+' : '') + r1 + '%';
      byId('val-lp-r2').textContent = (r2 >= 0 ? '+' : '') + r2 + '%';

      var f1 = 1 + r1 / 100;
      var f2 = 1 + r2 / 100;
      var p1 = p0 * f1;
      var p2 = p1 * f2;
      var varTotal = ((p2 - p0) / p0) * 100;

      desenharRemarcacao(p0, p1, p2, r1, r2);

      byId('lp-resultado').innerHTML =
        '<strong>Cálculo em cadeia:</strong> ' + fmtMoeda(p0) + ' × ' + f1.toFixed(2).replace('.', ',') + ' × ' + f2.toFixed(2).replace('.', ',') + ' = <strong>' + fmtMoeda(p2) + '</strong><br/>' +
        'Variação líquida real: <strong style="color:' + (varTotal >= 0 ? 'var(--green)' : 'var(--red)') + ';">' + (varTotal > 0 ? '+' : '') + fmtPct(varTotal, 2) + '</strong> (soma direta seria ' + (r1 + r2) + '%, mas a 2ª taxa incide sobre o novo valor!).';
      byId('lp-dica').innerHTML = '<strong>Atenção:</strong> Um desconto de 10% seguido de aumento de 10% resulta em fator 0,90 × 1,10 = 0,99, ou seja, <strong>−1%</strong> em relação ao preço original.';
    }
  }

  function alternarModo(novoModo) {
    estado.modo = novoModo;
    byId('painel-lp-cv').style.display = (novoModo === 'cv') ? 'block' : 'none';
    byId('painel-lp-rem').style.display = (novoModo === 'remarcacao') ? 'block' : 'none';
    document.querySelectorAll('.btn-lp-modo').forEach(function (b) {
      b.className = 'btn btn-sm ' + (b.getAttribute('data-modo') === novoModo ? 'btn-blue' : 'btn-outline') + ' btn-lp-modo';
    });
    atualizar();
  }

  function iniciar() {
    if (!byId('svg-lucro-prejuizo')) return;

    ['rng-lp-c', 'rng-lp-v', 'rng-lp-p0', 'rng-lp-r1', 'rng-lp-r2'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', atualizar);
    });

    document.querySelectorAll('.btn-lp-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alternarModo(btn.getAttribute('data-modo'));
      });
    });

    document.querySelectorAll('.btn-lp-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alternarModo('cv');
        byId('rng-lp-c').value = btn.getAttribute('data-c');
        byId('rng-lp-v').value = btn.getAttribute('data-v');
        atualizar();
      });
    });

    document.querySelectorAll('.btn-lp-rem-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        alternarModo('remarcacao');
        byId('rng-lp-p0').value = btn.getAttribute('data-p0');
        byId('rng-lp-r1').value = btn.getAttribute('data-r1');
        byId('rng-lp-r2').value = btn.getAttribute('data-r2');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
