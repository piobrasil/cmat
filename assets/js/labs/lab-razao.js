/* =========================================================================
   CMAT — Laboratório Interativo: Misturador de Razão e Diluição
   Livro 1 • Grupo 1 • Módulos 1 e 2
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function byId(id) {
    return document.getElementById(id);
  }

  function mdc(a, b) {
    if (window.CMAT && window.CMAT.mdc) return window.CMAT.mdc(a, b);
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/\.?0+$/, '');
    return fix.replace('.', ',');
  }

  function atualizarLabJarra() {
    var rngSuco = byId('rng-suco');
    var rngAgua = byId('rng-agua');
    if (!rngSuco || !rngAgua) return;

    var suco = parseInt(rngSuco.value, 10);
    var agua = parseInt(rngAgua.value, 10);
    var total = suco + agua;
    var d = mdc(suco, agua);
    var sIrr = suco / d;
    var aIrr = agua / d;
    var decimal = suco / agua;
    var pct = (total > 0) ? (suco / total) * 100 : 0;

    var elValSuco = byId('val-suco');
    var elValAgua = byId('val-agua');
    if (elValSuco) elValSuco.textContent = suco + ' mL';
    if (elValAgua) elValAgua.textContent = agua + ' mL';

    var elFrac = byId('jarra-fracao');
    if (elFrac) {
      elFrac.innerHTML =
        '<span class="frac"><span class="num">' + suco + ' mL</span><span class="den">' + agua + ' mL</span></span>' +
        '<span>=</span>' +
        '<span class="frac" style="color:var(--blue); font-weight:800;"><span class="num">' + sIrr + '</span><span class="den">' + aIrr + '</span></span>';
    }

    var elMdc = byId('jarra-mdc');
    if (elMdc) elMdc.innerHTML = 'Razão irredutível (MDC = <strong>' + d + '</strong>): <strong>' + sIrr + ' : ' + aIrr + '</strong>';
    var elDec = byId('jarra-decimal');
    if (elDec) elDec.innerHTML = 'Valor decimal aproximado (concentrado ÷ água): <strong>' + fmtBr(decimal, 2) + '</strong>';
    var elPct = byId('jarra-pct');
    if (elPct) elPct.textContent = 'Porcentagem de concentrado no volume total: ' + pct.toFixed(1).replace('.', ',') + '%';
    var elLeit = byId('jarra-leitura');
    if (elLeit) elLeit.textContent = 'Para cada ' + sIrr + ' parte(s) de concentrado, há ' + aIrr + ' parte(s) de água.';

    var hSuco = suco * 0.26;
    var hAgua = agua * 0.26;
    var ySuco = 290 - hSuco;
    var yTotal = 290 - (hSuco + hAgua);

    var cSuco = byId('camada-suco');
    var cAgua = byId('camada-agua');
    var lDiv = byId('linha-div-camadas');
    var tSuco = byId('txt-interno-suco');
    var tAgua = byId('txt-interno-agua');

    if (cSuco) {
      cSuco.setAttribute('y', ySuco.toFixed(1));
      cSuco.setAttribute('height', hSuco.toFixed(1));
    }
    if (cAgua) {
      cAgua.setAttribute('y', yTotal.toFixed(1));
      cAgua.setAttribute('height', hAgua.toFixed(1));
    }
    if (lDiv) {
      lDiv.setAttribute('y1', ySuco.toFixed(1));
      lDiv.setAttribute('y2', ySuco.toFixed(1));
    }
    if (tSuco) {
      tSuco.setAttribute('y', (ySuco + hSuco / 2).toFixed(1));
      tSuco.style.display = hSuco >= 18 ? 'block' : 'none';
    }
    if (tAgua) {
      tAgua.setAttribute('y', (yTotal + hAgua / 2).toFixed(1));
      tAgua.style.display = hAgua >= 18 ? 'block' : 'none';
    }

    // Proteção matemática contra sobreposição vertical dos marcadores à direita
    var yBoxTotal = yTotal;
    var yBoxSuco = ySuco;
    if (yBoxSuco - yBoxTotal < 34) {
      var meio = (yBoxTotal + yBoxSuco) / 2;
      yBoxTotal = Math.max(26, meio - 17);
      yBoxSuco = Math.min(290, yBoxTotal + 34);
    }

    var lTot = byId('linha-total');
    var bTot = byId('box-total');
    var txtTot = byId('txt-marc-total');
    if (lTot) {
      lTot.setAttribute('y1', yTotal.toFixed(1));
      lTot.setAttribute('y2', yBoxTotal.toFixed(1));
    }
    if (bTot) bTot.setAttribute('y', (yBoxTotal - 14).toFixed(1));
    if (txtTot) {
      txtTot.setAttribute('y', yBoxTotal.toFixed(1));
      txtTot.textContent = 'Volume Total: ' + total + ' mL';
    }

    var lSuc = byId('linha-suco');
    var bSuc = byId('box-suco');
    var txtSuc = byId('txt-marc-suco');
    if (lSuc) {
      lSuc.setAttribute('y1', ySuco.toFixed(1));
      lSuc.setAttribute('y2', yBoxSuco.toFixed(1));
    }
    if (bSuc) bSuc.setAttribute('y', (yBoxSuco - 14).toFixed(1));
    if (txtSuc) {
      txtSuc.setAttribute('y', yBoxSuco.toFixed(1));
      txtSuc.textContent = 'Concentrado: ' + suco + ' mL';
    }
  }

  function iniciarLabJarra() {
    var g = byId('escala-jarra');
    if (!g) return;

    var svgEscala = '';
    for (var ml = 0; ml <= 1000; ml += 50) {
      var y = 290 - ml * 0.26;
      var is100 = (ml % 100 === 0);
      var x1 = is100 ? 90 : 97;
      var stroke = is100 ? '#0f172a' : '#94a3b8';
      var sw = is100 ? 1.6 : 1;
      svgEscala += '<line x1="' + x1 + '" y1="' + y.toFixed(1) + '" x2="105" y2="' + y.toFixed(1) + '" stroke="' + stroke + '" stroke-width="' + sw + '"></line>';
      if (is100) {
        var lblMl = (ml === 1000) ? '1 000 mL' : (ml + ' mL');
        svgEscala += '<text x="84" y="' + y.toFixed(1) + '" text-anchor="end" dominant-baseline="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="10.2" font-weight="700" fill="#0f172a">' + lblMl + '</text>';
      }
    }
    g.innerHTML = svgEscala;

    var rngSuco = byId('rng-suco');
    var rngAgua = byId('rng-agua');
    if (rngSuco) rngSuco.addEventListener('input', atualizarLabJarra);
    if (rngAgua) rngAgua.addEventListener('input', atualizarLabJarra);

    document.querySelectorAll('.btn-atalho-jarra').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var s = btn.getAttribute('data-s');
        var a = btn.getAttribute('data-a');
        if (rngSuco && s !== null) rngSuco.value = s;
        if (rngAgua && a !== null) rngAgua.value = a;
        atualizarLabJarra();
      });
    });

    // Modo Desafio: Alvo de Mistura
    var METAS_JARRA = [
      { rS: 1, rA: 3, total: 600 },
      { rS: 2, rA: 5, total: 700 },
      { rS: 2, rA: 3, total: 500 },
      { rS: 1, rA: 2, total: 450 },
      { rS: 3, rA: 2, total: 500 },
      { rS: 1, rA: 1, total: 800 },
      { rS: 3, rA: 4, total: 700 }
    ];
    var metaAtual = null;

    function sortearMetaJarra() {
      var prox = metaAtual;
      while (prox === metaAtual) {
        prox = METAS_JARRA[Math.floor(Math.random() * METAS_JARRA.length)];
      }
      metaAtual = prox;
      var elMeta = byId('jarra-desafio-meta');
      if (elMeta) {
        elMeta.innerHTML = 'Monte uma mistura na razão <strong>' + metaAtual.rS + ' : ' + metaAtual.rA + '</strong> (suco : água) com <strong>Volume Total = ' + metaAtual.total + ' mL</strong>.';
      }
      var elFb = byId('jarra-desafio-fb');
      if (elFb) elFb.textContent = '';
    }

    document.querySelectorAll('.btn-jarra-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-jarra-modo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pDes = byId('painel-jarra-desafio');
        var wAt = byId('wrap-atalhos-jarra');
        if (pDes) pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (wAt) wAt.style.display = (modo === 'explorar') ? 'block' : 'none';
        if (modo === 'desafio' && !metaAtual) sortearMetaJarra();
      });
    });

    var btnSort = byId('btn-jarra-sortear');
    if (btnSort) btnSort.addEventListener('click', sortearMetaJarra);

    var btnConf = byId('btn-jarra-conferir');
    if (btnConf) {
      btnConf.addEventListener('click', function () {
        if (!metaAtual) return;
        var s = parseInt(rngSuco.value, 10);
        var a = parseInt(rngAgua.value, 10);
        var tot = s + a;
        var d = mdc(s, a);
        var sIrr = s / d;
        var aIrr = a / d;
        var elFb = byId('jarra-desafio-fb');
        if (sIrr === metaAtual.rS && aIrr === metaAtual.rA && tot === metaAtual.total) {
          elFb.style.color = 'var(--green)';
          elFb.textContent = 'Perfeito! ' + s + ' mL de suco + ' + a + ' mL de água = ' + tot + ' mL na razão exata ' + metaAtual.rS + ' : ' + metaAtual.rA + '.';
        } else if (sIrr === metaAtual.rS && aIrr === metaAtual.rA) {
          elFb.style.color = 'var(--blue)';
          elFb.textContent = 'A razão ' + metaAtual.rS + ' : ' + metaAtual.rA + ' está certa, mas o volume total atual é ' + tot + ' mL (meta: ' + metaAtual.total + ' mL).';
        } else if (tot === metaAtual.total) {
          elFb.style.color = 'var(--purple)';
          elFb.textContent = 'O volume total (' + tot + ' mL) está certo, mas a razão atual é ' + sIrr + ' : ' + aIrr + ' (meta: ' + metaAtual.rS + ' : ' + metaAtual.rA + ').';
        } else {
          elFb.style.color = 'var(--red)';
          elFb.textContent = 'Ainda não: atual = ' + sIrr + ' : ' + aIrr + ' (' + tot + ' mL). Ajuste suco e água para atingir ' + metaAtual.rS + ' : ' + metaAtual.rA + ' com ' + metaAtual.total + ' mL.';
        }
      });
    }

    atualizarLabJarra();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabJarra);
})();
