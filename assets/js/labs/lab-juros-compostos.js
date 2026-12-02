/* =========================================================================
   CMAT — Laboratório Interativo: Duelo Juros Simples × Compostos
   Livro 8 • Grupo 10 • Módulos 154 a 156 (Juros compostos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var estado = {
    taxasVariaveis: false
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtMoeda(v) {
    return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtNum(v, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(v).toFixed(c).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1').replace('.', ',');
  }

  function atualizar() {
    var rngC = byId('rng-jc-c');
    if (!rngC) return;

    var C = parseFloat(rngC.value);
    var iPct = parseFloat(byId('rng-jc-i').value);
    var t = parseInt(byId('rng-jc-t').value, 10);

    byId('val-jc-c').textContent = fmtMoeda(C);
    byId('val-jc-i').textContent = fmtNum(iPct, 2) + '% a.m.';
    byId('val-jc-t').textContent = t + (t === 1 ? ' mês' : ' meses');

    var taxas = [];
    if (estado.taxasVariaveis) {
      t = 3;
      byId('rng-jc-t').value = 3;
      byId('val-jc-t').textContent = '3 meses (taxas variáveis)';
      taxas = [
        parseFloat(byId('rng-jc-t1').value) / 100,
        parseFloat(byId('rng-jc-t2').value) / 100,
        parseFloat(byId('rng-jc-t3').value) / 100
      ];
      byId('val-jc-t1').textContent = fmtNum(taxas[0] * 100, 2) + '%';
      byId('val-jc-t2').textContent = fmtNum(taxas[1] * 100, 2) + '%';
      byId('val-jc-t3').textContent = fmtNum(taxas[2] * 100, 2) + '%';
    } else {
      for (var k = 0; k < t; k++) taxas.push(iPct / 100);
    }

    var serieSimples = [C];
    var serieComposto = [C];
    var fatoresStr = [];
    var mC = C;
    var jSimpAcum = 0;

    for (var m = 0; m < t; m++) {
      var r = taxas[m];
      mC = mC * (1 + r);
      jSimpAcum += C * r;
      serieComposto.push(mC);
      serieSimples.push(C + jSimpAcum);
      fatoresStr.push(fmtNum(1 + r, 4));
    }

    var mFinalC = serieComposto[t];
    var mFinalS = serieSimples[t];
    var dif = mFinalC - mFinalS;
    var taxaEfetiva = ((mFinalC - C) / C) * 100;

    var resumoFatores = t <= 4
      ? fatoresStr.join(' · ')
      : fatoresStr[0] + ' · ' + fatoresStr[1] + ' · ... (' + t + ' fatores) = (' + fatoresStr[0] + ')<sup>' + t + '</sup>';

    byId('jc-cadeia').innerHTML = 'M = ' + fmtNum(C, 0) + ' · ' + resumoFatores + ' = <strong>' + fmtMoeda(mFinalC) + '</strong>';
    byId('jc-resumo').innerHTML =
      '<div><strong>Juros Compostos:</strong> ' + fmtMoeda(mFinalC) + ' <span style="color:var(--text-sec);">(taxa efetiva: +' + fmtNum(taxaEfetiva, 2) + '%)</span></div>' +
      '<div><strong>Juros Simples (mesmas taxas):</strong> ' + fmtMoeda(mFinalS) + '</div>' +
      '<div style="color:var(--red); font-weight:800;">Efeito juros sobre juros: +' + fmtMoeda(dif) + '</div>';

    // Gráfico Cartesiano SVG
    var gMalha = byId('jc-malha');
    var gEixos = byId('jc-eixos');
    var gCurva = byId('jc-curva');
    var x0 = 68, y0 = 330, w = 360, h = 264;
    var yTop = y0 - h;
    var yMax = Math.ceil((mFinalC * 1.12) / 500) * 500;
    if (yMax < C + 500) yMax = Math.ceil(((C + 500) * 1.15) / 500) * 500;

    var mal = '';
    for (var s = 0; s <= 10; s++) {
      var sy = y0 - (s / 10) * h;
      mal += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (s % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (s % 2 === 0 ? '1' : '0.75') + '"></line>';
    }
    for (var c = 0; c <= t; c++) {
      var sx = x0 + (c / t) * w;
      mal += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + y0 + '" stroke="#f1f5f9" stroke-width="0.85"></line>';
    }
    gMalha.innerHTML = mal;

    var e = '';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 10) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + (x0 + w + 14) + ',' + y0 + ' ' + (x0 + w + 6) + ',' + (y0 - 4) + ' ' + (x0 + w + 6) + ',' + (y0 + 4) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + w - 2) + '" y="' + (y0 + 28) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#334155">Meses (t)</text>';

    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + 6) + '" y="' + (yTop - 12) + '" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Montante (R$): Compostos × Simples</text>';

    for (var tk = 0; tk <= 5; tk++) {
      var valY = (tk / 5) * yMax;
      var ty = y0 - (tk / 5) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="8.8" font-weight="700" fill="#475569">' + Math.round(valY) + '</text>';
    }

    var passoM = t <= 8 ? 1 : Math.ceil(t / 6);
    for (var tm = 0; tm <= t; tm += passoM) {
      var tx = x0 + (tm / t) * w;
      e += '<line x1="' + tx.toFixed(1) + '" y1="' + y0 + '" x2="' + tx.toFixed(1) + '" y2="' + (y0 + 4) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + tx.toFixed(1) + '" y="' + (y0 + 15) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + tm + '</text>';
    }
    gEixos.innerHTML = e;

    function sxT(idx) { return x0 + (idx / t) * w; }
    function syV(v) { return y0 - (v / yMax) * h; }

    var ptsS = [], ptsC = [];
    for (var idx = 0; idx <= t; idx++) {
      ptsS.push(sxT(idx).toFixed(1) + ',' + syV(serieSimples[idx]).toFixed(1));
      ptsC.push(sxT(idx).toFixed(1) + ',' + syV(serieComposto[idx]).toFixed(1));
    }

    var poly = ptsC.concat(ptsS.slice().reverse()).join(' ');
    var cur = '';
    cur += '<polygon points="' + poly + '" fill="#dc2626" opacity="0.14"></polygon>';
    cur += '<polyline points="' + ptsS.join(' ') + '" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 4"></polyline>';
    cur += '<polyline points="' + ptsC.join(' ') + '" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></polyline>';

    for (var j = 0; j <= t; j++) {
      if (t > 10 && j % 2 !== 0 && j !== t) continue;
      cur += '<circle cx="' + sxT(j).toFixed(1) + '" cy="' + syV(serieComposto[j]).toFixed(1) + '" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"></circle>';
      cur += '<circle cx="' + sxT(j).toFixed(1) + '" cy="' + syV(serieSimples[j]).toFixed(1) + '" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.4"></circle>';
    }
    cur += '<text x="' + (sxT(t) - 6).toFixed(1) + '" y="' + (syV(mFinalC) - 9).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">' + fmtMoeda(mFinalC) + '</text>';
    cur += '<text x="' + (sxT(t) - 6).toFixed(1) + '" y="' + (syV(mFinalS) + 14).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.2" font-weight="800" fill="#1d4ed8">' + fmtMoeda(mFinalS) + '</text>';
    gCurva.innerHTML = cur;

    // Tabela passo a passo
    var tHtml = '<table style="width:100%; border-collapse:collapse; font-size:0.76rem; text-align:center;"><thead><tr style="background:var(--bg-subtle);"><th style="padding:0.24rem; border:1px solid var(--border);">Mês</th><th style="padding:0.24rem; border:1px solid var(--border);">Simples</th><th style="padding:0.24rem; border:1px solid var(--border);">Compostos</th><th style="padding:0.24rem; border:1px solid var(--border);">Diferença</th></tr></thead><tbody>';
    var indices = [];
    for (var p = 1; p <= Math.min(t, 4); p++) indices.push(p);
    if (t > 4) indices.push(t);
    indices.forEach(function (mm, ix) {
      if (t > 5 && ix === indices.length - 1) {
        tHtml += '<tr><td colspan="4" style="padding:0.15rem; border:1px solid var(--border); color:var(--text-muted);">...</td></tr>';
      }
      tHtml += '<tr><td style="padding:0.22rem; border:1px solid var(--border); font-weight:700;">' + mm + 'º</td><td style="padding:0.22rem; border:1px solid var(--border);">' + fmtMoeda(serieSimples[mm]) + '</td><td style="padding:0.22rem; border:1px solid var(--border); font-weight:700; color:var(--red);">' + fmtMoeda(serieComposto[mm]) + '</td><td style="padding:0.22rem; border:1px solid var(--border);">+' + fmtMoeda(serieComposto[mm] - serieSimples[mm]) + '</td></tr>';
    });
    tHtml += '</tbody></table>';
    byId('jc-tabela').innerHTML = tHtml;
  }

  function iniciar() {
    if (!byId('rng-jc-c')) return;

    ['rng-jc-c', 'rng-jc-i', 'rng-jc-t', 'rng-jc-t1', 'rng-jc-t2', 'rng-jc-t3'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', atualizar);
    });

    var chkVar = byId('chk-jc-var');
    if (chkVar) {
      chkVar.addEventListener('change', function () {
        estado.taxasVariaveis = chkVar.checked;
        byId('wrap-jc-fixa').style.display = estado.taxasVariaveis ? 'none' : 'block';
        byId('wrap-jc-var').style.display = estado.taxasVariaveis ? 'block' : 'none';
        atualizar();
      });
    }

    document.querySelectorAll('.btn-jc-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ehVar = btn.getAttribute('data-var') === '1';
        estado.taxasVariaveis = ehVar;
        if (chkVar) chkVar.checked = ehVar;
        byId('wrap-jc-fixa').style.display = ehVar ? 'none' : 'block';
        byId('wrap-jc-var').style.display = ehVar ? 'block' : 'none';

        byId('rng-jc-c').value = btn.getAttribute('data-c');
        if (ehVar) {
          byId('rng-jc-t1').value = btn.getAttribute('data-t1');
          byId('rng-jc-t2').value = btn.getAttribute('data-t2');
          byId('rng-jc-t3').value = btn.getAttribute('data-t3');
        } else {
          byId('rng-jc-i').value = btn.getAttribute('data-i');
          byId('rng-jc-t').value = btn.getAttribute('data-t');
        }
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
