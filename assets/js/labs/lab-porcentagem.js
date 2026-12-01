/* =========================================================================
   CMAT — Laboratório Interativo: Aumentos e Descontos Sucessivos
   Livro 1 • Grupo 1 • Módulos 8, 9 e 10 (Porcentagem e Fator Multiplicativo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var op1 = 'aumento';
  var op2 = 'desconto';

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtMoeda(n) {
    return 'R$ ' + Number(n).toFixed(2).replace('.', ',');
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/\.?0+$/, '');
    return fix.replace('.', ',');
  }

  function atualizarBotoesOp() {
    document.querySelectorAll('.btn-op-1').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-op') === op1);
    });
    document.querySelectorAll('.btn-op-2').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-op') === op2);
    });
  }

  function atualizarLabPorcentagem() {
    var rV0 = byId('rng-pct-v0');
    var rP1 = byId('rng-pct-p1');
    var rP2 = byId('rng-pct-p2');
    if (!rV0 || !rP1 || !rP2) return;

    var v0 = parseFloat(rV0.value);
    var p1 = parseFloat(rP1.value);
    var p2 = parseFloat(rP2.value);

    var s1 = (op1 === 'aumento') ? 1 : -1;
    var s2 = (op2 === 'aumento') ? 1 : -1;

    var f1 = 1 + s1 * (p1 / 100);
    var f2 = 1 + s2 * (p2 / 100);
    var fTotal = f1 * f2;

    var v1 = v0 * f1;
    var v2 = v1 * f2;

    var varTotalPct = (fTotal - 1) * 100;
    var somaIngenua = (s1 * p1) + (s2 * p2);

    byId('val-pct-v0').textContent = fmtMoeda(v0);
    byId('val-pct-p1').textContent = (s1 > 0 ? '+' : '−') + p1 + '%';
    byId('val-pct-p2').textContent = (s2 > 0 ? '+' : '−') + p2 + '%';

    // Telemetria dos fatores multiplicativos
    byId('pct-f1').innerHTML = '1ª variação (' + (s1 > 0 ? '+' : '−') + p1 + '%): <strong><span class="m-var">f</span><sub>1</sub> = ' + fmtBr(f1, 2) + '</strong>';
    byId('pct-f2').innerHTML = '2ª variação (' + (s2 > 0 ? '+' : '−') + p2 + '%): <strong><span class="m-var">f</span><sub>2</sub> = ' + fmtBr(f2, 2) + '</strong>';
    byId('pct-ftotal').innerHTML =
      'Fator combinado: <strong>' + fmtBr(f1, 2) + ' · ' + fmtBr(f2, 2) + ' = ' + fmtBr(fTotal, 4) + '</strong>';

    var sinalVar = varTotalPct > 0.001 ? '+' : (varTotalPct < -0.001 ? '−' : '');
    var corVar = varTotalPct > 0.001 ? 'var(--blue)' : (varTotalPct < -0.001 ? 'var(--red)' : 'var(--green)');
    byId('pct-resumo-final').innerHTML =
      'Valor final: <strong style="color:' + corVar + ';">' + fmtMoeda(v2) + '</strong> ' +
      '(variação acumulada real: <strong style="color:' + corVar + ';">' + sinalVar + fmtBr(Math.abs(varTotalPct), 2) + '%</strong>)';

    var elAlerta = byId('pct-alerta-sucessivo');
    if (elAlerta) {
      var sinalIng = somaIngenua > 0 ? '+' : (somaIngenua < 0 ? '−' : '');
      var diff = Math.abs(varTotalPct - somaIngenua);
      if (diff > 0.001) {
        elAlerta.innerHTML =
          '<strong>Por que não basta somar ou subtrair as taxas?</strong> Somar diretamente daria <strong>' +
          sinalIng + fmtBr(Math.abs(somaIngenua), 1) + '%</strong>, mas a variação real é <strong>' +
          sinalVar + fmtBr(Math.abs(varTotalPct), 2) + '%</strong> porque a 2ª porcentagem incide sobre <strong>' +
          fmtMoeda(v1) + '</strong> (e não sobre o valor inicial ' + fmtMoeda(v0) + ').';
      } else {
        elAlerta.innerHTML =
          '<strong>Observação:</strong> Com uma das variações igual a 0%, o fator combinado coincide com a única variação aplicada.';
      }
    }

    // Gráfico comparativo SVG (com malha horizontal e eixo numérico permanente)
    var maxEscala = Math.max(v0, v1, v2, 100);
    // Arredonda o topo da escala para múltiplo limpo
    var passo = maxEscala <= 100 ? 25 : (maxEscala <= 250 ? 50 : (maxEscala <= 500 ? 100 : (maxEscala <= 1000 ? 200 : 250)));
    var topo = Math.ceil((maxEscala * 1.12) / passo) * passo;

    var baseY = 270;
    var topoY = 44;
    var altPlot = baseY - topoY;

    function toY(val) {
      return baseY - (val / topo) * altPlot;
    }

    var gMalha = byId('svg-pct-malha');
    if (gMalha) {
      var htmlM = '';
      for (var yv = 0; yv <= topo + 0.01; yv += passo) {
        var py = toY(yv);
        htmlM += '<line x1="68" y1="' + py.toFixed(1) + '" x2="424" y2="' + py.toFixed(1) + '" stroke="' + (yv === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (yv === 0 ? '1.8' : '1') + '"></line>';
        htmlM += '<text x="60" y="' + py.toFixed(1) + '" text-anchor="end" dominant-baseline="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.5" font-weight="700" fill="#475569">R$ ' + Math.round(yv) + '</text>';
      }
      gMalha.innerHTML = htmlM;
    }

    function ajustarBarra(idBar, idLbl, valor) {
      var y = toY(valor);
      var h = Math.max(2, baseY - y);
      var bar = byId(idBar);
      var lbl = byId(idLbl);
      if (bar) {
        bar.setAttribute('y', y.toFixed(1));
        bar.setAttribute('height', h.toFixed(1));
      }
      if (lbl) {
        lbl.setAttribute('y', Math.max(24, y - 9).toFixed(1));
        lbl.textContent = fmtMoeda(valor);
      }
    }

    ajustarBarra('svg-bar-v0', 'svg-lbl-v0', v0);
    ajustarBarra('svg-bar-v1', 'svg-lbl-v1', v1);
    ajustarBarra('svg-bar-v2', 'svg-lbl-v2', v2);

    var yRefV0 = toY(v0);
    var refLine = byId('svg-ref-v0');
    var refTxt = byId('svg-ref-v0-txt');
    if (refLine) {
      refLine.setAttribute('y1', yRefV0.toFixed(1));
      refLine.setAttribute('y2', yRefV0.toFixed(1));
    }
    if (refTxt) {
      refTxt.setAttribute('y', Math.max(22, yRefV0 - 5).toFixed(1));
    }

    var b1 = byId('svg-bar-v1');
    var b2 = byId('svg-bar-v2');
    if (b1) b1.setAttribute('fill', s1 > 0 ? '#7c3aed' : '#f59e0b');
    if (b2) b2.setAttribute('fill', varTotalPct >= 0 ? '#16a34a' : '#dc2626');

    byId('svg-sub-v1').textContent = 'Após 1ª (' + (s1 > 0 ? '+' : '−') + p1 + '%)';
    byId('svg-sub-v2').textContent = 'Final (' + (s2 > 0 ? '+' : '−') + p2 + '%)';
  }

  function iniciarLabPorcentagem() {
    if (!byId('rng-pct-v0')) return;

    document.querySelectorAll('.btn-op-1').forEach(function (b) {
      b.addEventListener('click', function () {
        op1 = b.getAttribute('data-op');
        atualizarBotoesOp();
        atualizarLabPorcentagem();
      });
    });

    document.querySelectorAll('.btn-op-2').forEach(function (b) {
      b.addEventListener('click', function () {
        op2 = b.getAttribute('data-op');
        atualizarBotoesOp();
        atualizarLabPorcentagem();
      });
    });

    ['rng-pct-v0', 'rng-pct-p1', 'rng-pct-p2'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', atualizarLabPorcentagem);
    });

    document.querySelectorAll('.btn-atalho-pct').forEach(function (btn) {
      btn.addEventListener('click', function () {
        byId('rng-pct-v0').value = btn.getAttribute('data-v0');
        byId('rng-pct-p1').value = btn.getAttribute('data-p1');
        byId('rng-pct-p2').value = btn.getAttribute('data-p2');
        op1 = btn.getAttribute('data-op1');
        op2 = btn.getAttribute('data-op2');
        atualizarBotoesOp();
        atualizarLabPorcentagem();
      });
    });

    var btnTrocar = byId('btn-trocar-ordem-pct');
    if (btnTrocar) {
      btnTrocar.addEventListener('click', function () {
        var rP1 = byId('rng-pct-p1');
        var rP2 = byId('rng-pct-p2');
        var tmpP = rP1.value;
        rP1.value = rP2.value;
        rP2.value = tmpP;
        var tmpOp = op1;
        op1 = op2;
        op2 = tmpOp;
        atualizarBotoesOp();
        atualizarLabPorcentagem();
        if (window.CMAT) window.CMAT.mostrarAviso('Ordem invertida! Observe que V₁ muda, mas o valor final V₂ permanece idêntico (f₁ · f₂ = f₂ · f₁).');
      });
    }

    atualizarBotoesOp();
    atualizarLabPorcentagem();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabPorcentagem);
})();
