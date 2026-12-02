/* =========================================================================
   CMAT — Laboratório Interativo: Simulador Linear de Juros Simples
   Livro 8 • Grupo 10 • Módulos 152 e 153 (Juros simples)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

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
    var rngC = byId('rng-js-c');
    var rngI = byId('rng-js-i');
    var rngT = byId('rng-js-t');
    var selUnid = byId('sel-js-unid');
    if (!rngC || !rngI || !rngT) return;

    var C = parseFloat(rngC.value);
    var iBruto = parseFloat(rngI.value);
    var tBruto = parseInt(rngT.value, 10);
    var unid = selUnid ? selUnid.value : 'meses';

    byId('val-js-c').textContent = fmtMoeda(C);
    byId('val-js-i').textContent = fmtNum(iBruto, 1) + '% a.m.';

    var tMeses = tBruto;
    var rotTempo = tBruto + (tBruto === 1 ? ' mês' : ' meses');
    var avisoUnid = 'Taxa mensal (a.m.) e tempo em meses: <strong>unidades compatíveis!</strong>';

    if (unid === 'trimestres') {
      tMeses = tBruto * 3;
      rotTempo = tBruto + (tBruto === 1 ? ' trimestre' : ' trimestres') + ' (' + tMeses + ' meses)';
      avisoUnid = '<strong style="color:var(--purple);">Conversão de unidade:</strong> 1 trimestre = 3 meses ⇒ t = ' + tBruto + ' × 3 = <strong>' + tMeses + ' meses</strong>.';
    } else if (unid === 'anos') {
      tMeses = tBruto * 12;
      rotTempo = tBruto + (tBruto === 1 ? ' ano' : ' anos') + ' (' + tMeses + ' meses)';
      avisoUnid = '<strong style="color:var(--purple);">Conversão de unidade:</strong> 1 ano comercial = 12 meses ⇒ t = ' + tBruto + ' × 12 = <strong>' + tMeses + ' meses</strong>.';
    }
    byId('val-js-t').textContent = rotTempo;

    var iDec = iBruto / 100;
    var jMes = C * iDec;
    var jTotal = jMes * tMeses;
    var M = C + jTotal;

    byId('js-formula').innerHTML = 'j = ' + fmtNum(C, 0) + ' · ' + fmtNum(iDec, 4) + ' · ' + tMeses + ' = <strong>' + fmtMoeda(jTotal) + '</strong> &nbsp;|&nbsp; M = <strong>' + fmtMoeda(M) + '</strong>';
    byId('js-compat').innerHTML = avisoUnid + '<br/>Juros constantes por mês: <strong>+' + fmtMoeda(jMes) + '/mês</strong> (crescimento linear!).';

    // Gráfico Cartesiano SVG (malha + ticks + degraus lineares)
    var gMalha = byId('js-malha');
    var gEixos = byId('js-eixos');
    var gCurva = byId('js-curva');
    var x0 = 68, y0 = 330, w = 360, h = 264;
    var yTop = y0 - h;
    var yMax = Math.ceil((M * 1.15) / 500) * 500;
    if (yMax < C + 500) yMax = Math.ceil(((C + 500) * 1.15) / 500) * 500;

    var m = '';
    for (var s = 0; s <= 10; s++) {
      var sy = y0 - (s / 10) * h;
      m += '<line x1="' + x0 + '" y1="' + sy.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + sy.toFixed(1) + '" stroke="' + (s % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (s % 2 === 0 ? '1' : '0.75') + '"></line>';
    }
    var nCols = Math.min(12, Math.max(4, tMeses));
    for (var c = 0; c <= nCols; c++) {
      var sx = x0 + (c / nCols) * w;
      m += '<line x1="' + sx.toFixed(1) + '" y1="' + yTop + '" x2="' + sx.toFixed(1) + '" y2="' + y0 + '" stroke="#f1f5f9" stroke-width="0.85"></line>';
    }
    gMalha.innerHTML = m;

    var e = '';
    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + (x0 + w + 10) + '" y2="' + y0 + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + (x0 + w + 14) + ',' + y0 + ' ' + (x0 + w + 6) + ',' + (y0 - 4) + ' ' + (x0 + w + 6) + ',' + (y0 + 4) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + w - 2) + '" y="' + (y0 + 28) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.5" font-weight="800" fill="#334155">Tempo (meses)</text>';

    e += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + (yTop - 10) + '" stroke="#0f172a" stroke-width="1.8"></line>';
    e += '<polygon points="' + x0 + ',' + (yTop - 14) + ' ' + (x0 - 4) + ',' + (yTop - 6) + ' ' + (x0 + 4) + ',' + (yTop - 6) + '" fill="#0f172a"></polygon>';
    e += '<text x="' + (x0 + 6) + '" y="' + (yTop - 12) + '" font-family="-apple-system, sans-serif" font-size="10" font-weight="800" fill="#0f172a">Montante M(t) em R$</text>';

    for (var tk = 0; tk <= 5; tk++) {
      var valY = (tk / 5) * yMax;
      var ty = y0 - (tk / 5) * h;
      e += '<line x1="' + (x0 - 4) + '" y1="' + ty.toFixed(1) + '" x2="' + x0 + '" y2="' + ty.toFixed(1) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + (x0 - 7) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="8.8" font-weight="700" fill="#475569">' + Math.round(valY) + '</text>';
    }

    var passoMes = tMeses <= 8 ? 1 : Math.ceil(tMeses / 6);
    for (var tm = 0; tm <= tMeses; tm += passoMes) {
      var tx = x0 + (tm / tMeses) * w;
      e += '<line x1="' + tx.toFixed(1) + '" y1="' + y0 + '" x2="' + tx.toFixed(1) + '" y2="' + (y0 + 4) + '" stroke="#334155" stroke-width="1.2"></line>';
      e += '<text x="' + tx.toFixed(1) + '" y="' + (y0 + 15) + '" text-anchor="middle" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">' + tm + '</text>';
    }
    gEixos.innerHTML = e;

    function sxT(t) { return x0 + (t / tMeses) * w; }
    function syV(v) { return y0 - (v / yMax) * h; }

    var cHtml = '';
    var yCap = syV(C);
    // Linha de base do Capital C
    cHtml += '<line x1="' + x0 + '" y1="' + yCap.toFixed(1) + '" x2="' + (x0 + w) + '" y2="' + yCap.toFixed(1) + '" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"></line>';
    var yCapLbl = yCap > y0 - 20 ? (yCap - 6) : (yCap + 12);
    cHtml += '<text x="' + (x0 + 6) + '" y="' + yCapLbl.toFixed(1) + '" font-family="-apple-system, sans-serif" font-size="9" font-weight="700" fill="#475569">Capital C = ' + fmtMoeda(C) + '</text>';

    // Área sombreada dos juros
    cHtml += '<polygon points="' + x0 + ',' + yCap.toFixed(1) + ' ' + sxT(tMeses).toFixed(1) + ',' + syV(M).toFixed(1) + ' ' + sxT(tMeses).toFixed(1) + ',' + yCap.toFixed(1) + '" fill="#16a34a" opacity="0.14"></polygon>';

    // Reta M(t)
    cHtml += '<line x1="' + x0 + '" y1="' + yCap.toFixed(1) + '" x2="' + sxT(tMeses).toFixed(1) + '" y2="' + syV(M).toFixed(1) + '" stroke="#2563eb" stroke-width="3" stroke-linecap="round"></line>';

    // Pontos mês a mês (até 12 pontos visíveis)
    var passoPt = tMeses <= 12 ? 1 : Math.ceil(tMeses / 8);
    for (var tp = 0; tp <= tMeses; tp += passoPt) {
      var mt = C + jMes * tp;
      cHtml += '<circle cx="' + sxT(tp).toFixed(1) + '" cy="' + syV(mt).toFixed(1) + '" r="4.2" fill="#2563eb" stroke="#ffffff" stroke-width="1.6"></circle>';
    }
    cHtml += '<circle cx="' + sxT(tMeses).toFixed(1) + '" cy="' + syV(M).toFixed(1) + '" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="2"></circle>';
    cHtml += '<text x="' + (sxT(tMeses) - 6).toFixed(1) + '" y="' + (syV(M) - 9).toFixed(1) + '" text-anchor="end" font-family="-apple-system, sans-serif" font-size="9.8" font-weight="800" fill="#15803d">M = ' + fmtMoeda(M) + '</text>';
    gCurva.innerHTML = cHtml;

    // Tabela resumida (primeiros 5 passos + último)
    var mesesTab = [];
    for (var i = 1; i <= Math.min(tMeses, 5); i++) mesesTab.push(i);
    if (tMeses > 5) mesesTab.push(tMeses);

    var tHtml = '<table style="width:100%; border-collapse:collapse; font-size:0.78rem; text-align:center;"><thead><tr style="background:var(--bg-subtle);"><th style="padding:0.25rem; border:1px solid var(--border);">Mês (t)</th><th style="padding:0.25rem; border:1px solid var(--border);">Juros Acum.</th><th style="padding:0.25rem; border:1px solid var(--border);">Montante (M)</th></tr></thead><tbody>';
    mesesTab.forEach(function (mm, idx) {
      if (tMeses > 6 && idx === mesesTab.length - 1) {
        tHtml += '<tr><td colspan="3" style="padding:0.15rem; border:1px solid var(--border); color:var(--text-muted);">...</td></tr>';
      }
      tHtml += '<tr><td style="padding:0.24rem; border:1px solid var(--border); font-weight:700;">' + mm + 'º</td><td style="padding:0.24rem; border:1px solid var(--border);">' + fmtMoeda(jMes * mm) + '</td><td style="padding:0.24rem; border:1px solid var(--border); font-weight:700; color:var(--blue);">' + fmtMoeda(C + jMes * mm) + '</td></tr>';
    });
    tHtml += '</tbody></table>';
    byId('js-tabela').innerHTML = tHtml;
  }

  function iniciar() {
    var rngC = byId('rng-js-c');
    if (!rngC) return;

    rngC.addEventListener('input', atualizar);
    byId('rng-js-i').addEventListener('input', atualizar);
    byId('rng-js-t').addEventListener('input', atualizar);
    byId('sel-js-unid').addEventListener('change', function () {
      var u = byId('sel-js-unid').value;
      var rngT = byId('rng-js-t');
      if (u === 'meses') { rngT.max = 24; if (parseInt(rngT.value, 10) > 24) rngT.value = 12; }
      else if (u === 'trimestres') { rngT.max = 8; if (parseInt(rngT.value, 10) > 8) rngT.value = 2; }
      else { rngT.max = 4; if (parseInt(rngT.value, 10) > 4) rngT.value = 1; }
      atualizar();
    });

    document.querySelectorAll('.btn-js-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        byId('rng-js-c').value = btn.getAttribute('data-c');
        byId('rng-js-i').value = btn.getAttribute('data-i');
        var uPreset = btn.getAttribute('data-u');
        byId('sel-js-unid').value = uPreset;
        byId('rng-js-t').max = (uPreset === 'meses') ? 24 : (uPreset === 'trimestres' ? 8 : 4);
        byId('rng-js-t').value = btn.getAttribute('data-t');
        atualizar();
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
