/* =========================================================================
   CMAT — Laboratório Interativo: Explorador de Proporções + Desafio Encontre x
   Livro 1 • Grupo 1 • Módulos 3 e 4
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modoAtual = 'explorar';
  var dIdealRevelado = false;
  var desafioAtual = null;
  var desafioResolvido = false;

  var BANCO_DESAFIOS = [
    { a: 3, b: 4, c: 9, d: 12, oculto: 'd' },
    { a: 5, b: 2, c: 15, d: 6, oculto: 'c' },
    { a: 4, b: 7, c: 12, d: 21, oculto: 'b' },
    { a: 6, b: 9, c: 10, d: 15, oculto: 'a' },
    { a: 8, b: 5, c: 24, d: 15, oculto: 'd' },
    { a: 5, b: 2, c: 18, d: 7.2, oculto: 'd' },
    { a: 12, b: 16, c: 9, d: 12, oculto: 'c' },
    { a: 7, b: 3, c: 14, d: 6, oculto: 'b' },
    { a: 9, b: 12, c: 15, d: 20, oculto: 'a' }
  ];

  function byId(id) {
    return document.getElementById(id);
  }

  function fmtBr(n, casas) {
    if (window.CMAT && window.CMAT.fmtBr) return window.CMAT.fmtBr(n, casas);
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/\.?0+$/, '');
    return fix.replace('.', ',');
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

  function renderizarExplorar() {
    var rA = byId('rng-prop-a');
    var rB = byId('rng-prop-b');
    var rC = byId('rng-prop-c');
    var rD = byId('rng-prop-d');
    if (!rA || !rB || !rC || !rD) return;

    var a = parseInt(rA.value, 10);
    var b = parseInt(rB.value, 10);
    var c = parseInt(rC.value, 10);
    var d = parseInt(rD.value, 10);

    byId('val-prop-a').textContent = String(a);
    byId('val-prop-b').textContent = String(b);
    byId('val-prop-c').textContent = String(c);
    byId('val-prop-d').textContent = String(d);

    var prodExt = a * d;
    var prodMei = b * c;
    var ehProp = (prodExt === prodMei);

    var r1 = a / b;
    var r2 = c / d;
    var g1 = mdc(a, b);
    var g2 = mdc(c, d);
    var dIdeal = (b * c) / a;

    var elEq = byId('prop-equacao');
    var simb = ehProp ? '=' : '≠';
    var corSimb = ehProp ? 'var(--green)' : 'var(--red)';
    elEq.innerHTML =
      '<span class="frac"><span class="num">' + a + '</span><span class="den">' + b + '</span></span>' +
      '<span style="color:' + corSimb + '; font-weight:800; font-size:1.3rem;">' + simb + '</span>' +
      '<span class="frac"><span class="num">' + c + '</span><span class="den">' + d + '</span></span>';

    byId('prop-produtos').innerHTML =
      '<span>Extremos (<span class="m-var">a</span>·<span class="m-var">d</span>): <strong>' + a + ' · ' + d + ' = ' + prodExt + '</strong></span>' +
      '<span style="color:var(--border-strong); margin:0 0.45rem;">|</span>' +
      '<span>Meios (<span class="m-var">b</span>·<span class="m-var">c</span>): <strong>' + b + ' · ' + c + ' = ' + prodMei + '</strong></span>';

    var elStatus = byId('prop-status');
    if (ehProp) {
      elStatus.style.background = 'var(--green-soft)';
      elStatus.style.borderColor = 'var(--green-border)';
      elStatus.style.color = '#14532d';
      elStatus.innerHTML =
        '<strong>É uma proporção!</strong> Ambas as razões simplificam para <strong>' +
        (a / g1) + ' / ' + (b / g1) + '</strong> (' + fmtBr(r1, 3) + ') e o produto dos extremos coincide com o produto dos meios (' + prodExt + ').';
    } else {
      elStatus.style.background = 'var(--red-soft)';
      elStatus.style.borderColor = 'var(--red-border)';
      elStatus.style.color = '#7f1d1d';
      if (dIdealRevelado) {
        elStatus.innerHTML =
          '<strong>Não forma proporção:</strong> ' + a + '·' + d + ' = ' + prodExt + ' ≠ ' + b + '·' + c + ' = ' + prodMei +
          '. Mantendo <span class="m-var">a</span>, <span class="m-var">b</span> e <span class="m-var">c</span>, o valor exato seria <span class="m-inline"><span class="m-var">d</span> = ' + fmtBr(dIdeal, 2) + '</span>.';
      } else {
        elStatus.innerHTML =
          '<strong>Não forma proporção:</strong> ' + a + '·' + d + ' = ' + prodExt + ' ≠ ' + b + '·' + c + ' = ' + prodMei +
          '. Tente ajustar o controle de <span class="m-var">d</span> para equilibrar os dois produtos (ou clique em <em>Revelar d ideal</em>).';
      }
    }

    var maxBar = 280;
    var maxVal = Math.max(r1, r2, 1.2);
    var w1 = Math.max(6, Math.min(maxBar, (r1 / maxVal) * maxBar));
    var w2 = Math.max(6, Math.min(maxBar, (r2 / maxVal) * maxBar));

    byId('svg-prop-bar1').setAttribute('width', w1.toFixed(1));
    byId('svg-prop-bar2').setAttribute('width', w2.toFixed(1));
    byId('svg-prop-bar2').setAttribute('fill', ehProp ? '#16a34a' : '#7c3aed');
    byId('svg-prop-txt1').textContent = a + ' / ' + b + ' = ' + fmtBr(r1, 2) + ' (' + (a / g1) + ':' + (b / g1) + ')';
    byId('svg-prop-txt2').textContent = c + ' / ' + d + ' = ' + fmtBr(r2, 2) + ' (' + (c / g2) + ':' + (d / g2) + ')';
    byId('svg-prop-ext').textContent = 'Extremos: ' + a + ' · ' + d + ' = ' + prodExt;
    byId('svg-prop-mei').textContent = 'Meios: ' + b + ' · ' + c + ' = ' + prodMei;

    byId('svg-prop-badge').setAttribute('fill', ehProp ? '#f0fdf4' : '#fef2f2');
    byId('svg-prop-badge').setAttribute('stroke', ehProp ? '#86efac' : '#fecaca');
    byId('svg-prop-badge-txt').setAttribute('fill', ehProp ? '#15803d' : '#dc2626');
    byId('svg-prop-badge-txt').textContent = ehProp ? 'PROPORÇÃO VÁLIDA (a · d = b · c)' : 'RAZÕES DIFERENTES (a · d ≠ b · c)';
  }

  function sortearDesafio() {
    var prox = desafioAtual;
    while (prox === desafioAtual) {
      prox = BANCO_DESAFIOS[Math.floor(Math.random() * BANCO_DESAFIOS.length)];
    }
    desafioAtual = prox;
    desafioResolvido = false;
    var inp = byId('inp-prop-x');
    if (inp) inp.value = '';
    byId('prop-desafio-fb').textContent = '';
    renderizarDesafio();
  }

  function renderizarDesafio() {
    if (!desafioAtual) sortearDesafio();
    var d = desafioAtual;
    var va = (d.oculto === 'a' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.a, 2);
    var vb = (d.oculto === 'b' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.b, 2);
    var vc = (d.oculto === 'c' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.c, 2);
    var vd = (d.oculto === 'd' && !desafioResolvido) ? '<span class="m-var" style="color:var(--purple); font-weight:800;">x</span>' : fmtBr(d.d, 2);

    byId('prop-equacao').innerHTML =
      '<span class="frac"><span class="num">' + va + '</span><span class="den">' + vb + '</span></span>' +
      '<span style="color:var(--blue); font-weight:800; font-size:1.3rem;">=</span>' +
      '<span class="frac"><span class="num">' + vc + '</span><span class="den">' + vd + '</span></span>';

    var prod = d.a * d.d;
    var tA = (d.oculto === 'a' && !desafioResolvido) ? 'x' : fmtBr(d.a, 2);
    var tB = (d.oculto === 'b' && !desafioResolvido) ? 'x' : fmtBr(d.b, 2);
    var tC = (d.oculto === 'c' && !desafioResolvido) ? 'x' : fmtBr(d.c, 2);
    var tD = (d.oculto === 'd' && !desafioResolvido) ? 'x' : fmtBr(d.d, 2);

    byId('prop-produtos').innerHTML = desafioResolvido
      ? ('Extremos: <strong>' + fmtBr(d.a, 2) + ' · ' + fmtBr(d.d, 2) + ' = ' + fmtBr(prod, 2) + '</strong> | Meios: <strong>' + fmtBr(d.b, 2) + ' · ' + fmtBr(d.c, 2) + ' = ' + fmtBr(prod, 2) + '</strong>')
      : ('Equação cruzada: <strong>' + tA + ' · ' + tD + ' = ' + tB + ' · ' + tC + '</strong>');

    var elStatus = byId('prop-status');
    if (desafioResolvido) {
      elStatus.style.background = 'var(--green-soft)';
      elStatus.style.borderColor = 'var(--green-border)';
      elStatus.style.color = '#14532d';
      elStatus.innerHTML = '<strong>Proporção resolvida!</strong> O termo desconhecido vale <strong>x = ' + fmtBr(d[d.oculto], 2) + '</strong>.';
    } else {
      elStatus.style.background = '#eff6ff';
      elStatus.style.borderColor = '#bfdbfe';
      elStatus.style.color = '#1e3a8a';
      elStatus.innerHTML = '<strong>Modo Desafio:</strong> determine <strong>x</strong> aplicando a propriedade fundamental e digite sua resposta acima.';
    }

    var r1 = d.a / d.b;
    var w = Math.max(24, Math.min(280, (r1 / Math.max(r1, 1.5)) * 240));
    byId('svg-prop-badge').setAttribute('fill', desafioResolvido ? '#f0fdf4' : '#eff6ff');
    byId('svg-prop-badge').setAttribute('stroke', desafioResolvido ? '#86efac' : '#bfdbfe');
    byId('svg-prop-badge-txt').setAttribute('fill', desafioResolvido ? '#15803d' : '#1d4ed8');
    byId('svg-prop-badge-txt').textContent = desafioResolvido ? 'DESAFIO CONCLUÍDO (x = ' + fmtBr(d[d.oculto], 2) + ')' : 'DESAFIO ATIVO — ENCONTRE O TERMO x';

    if (desafioResolvido) {
      byId('svg-prop-bar1').setAttribute('width', w.toFixed(1));
      byId('svg-prop-bar2').setAttribute('width', w.toFixed(1));
      byId('svg-prop-bar2').setAttribute('fill', '#16a34a');
      byId('svg-prop-txt1').textContent = fmtBr(d.a, 2) + ' / ' + fmtBr(d.b, 2) + ' = ' + fmtBr(r1, 2);
      byId('svg-prop-txt2').textContent = fmtBr(d.c, 2) + ' / ' + fmtBr(d.d, 2) + ' = ' + fmtBr(r1, 2);
      byId('svg-prop-ext').textContent = fmtBr(d.a, 2) + ' · ' + fmtBr(d.d, 2) + ' = ' + fmtBr(prod, 2);
      byId('svg-prop-mei').textContent = fmtBr(d.b, 2) + ' · ' + fmtBr(d.c, 2) + ' = ' + fmtBr(prod, 2);
    } else {
      var conhece1 = (d.oculto === 'c' || d.oculto === 'd');
      byId('svg-prop-bar1').setAttribute('width', conhece1 ? w.toFixed(1) : '60');
      byId('svg-prop-bar2').setAttribute('width', conhece1 ? '60' : w.toFixed(1));
      byId('svg-prop-bar2').setAttribute('fill', '#7c3aed');
      byId('svg-prop-txt1').textContent = conhece1 ? (fmtBr(d.a, 2) + ' / ' + fmtBr(d.b, 2) + ' = ' + fmtBr(r1, 2)) : (tA + ' / ' + tB + ' = ?');
      byId('svg-prop-txt2').textContent = conhece1 ? (tC + ' / ' + tD + ' = ?') : (fmtBr(d.c, 2) + ' / ' + fmtBr(d.d, 2) + ' = ' + fmtBr(r1, 2));
      byId('svg-prop-ext').textContent = 'Extremos: ' + tA + ' · ' + tD;
      byId('svg-prop-mei').textContent = 'Meios: ' + tB + ' · ' + tC;
    }
  }

  function conferirDesafio() {
    if (!desafioAtual) return;
    var bruto = byId('inp-prop-x').value.trim().replace(',', '.');
    var val = Number(bruto);
    var fb = byId('prop-desafio-fb');
    if (!bruto || !isFinite(val)) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Digite um valor numérico para x.';
      return;
    }
    var gabarito = desafioAtual[desafioAtual.oculto];
    if (Math.abs(val - gabarito) < 0.015) {
      desafioResolvido = true;
      fb.style.color = 'var(--green)';
      fb.textContent = 'Correto! x = ' + fmtBr(gabarito, 2) + ' equilibra o produto dos extremos e dos meios.';
      renderizarDesafio();
    } else {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Ainda não! Confira a multiplicação cruzada (extremos = meios) e tente novamente.';
    }
  }

  function atualizarModo() {
    byId('painel-prop-explorar').style.display = (modoAtual === 'explorar') ? 'block' : 'none';
    byId('painel-prop-desafio').style.display = (modoAtual === 'desafio') ? 'block' : 'none';
    if (modoAtual === 'explorar') {
      renderizarExplorar();
    } else {
      if (!desafioAtual) sortearDesafio();
      else renderizarDesafio();
    }
  }

  function iniciarLabProporcao() {
    if (!byId('rng-prop-a')) return;

    document.querySelectorAll('.btn-prop-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modoAtual = btn.getAttribute('data-modo');
        document.querySelectorAll('.btn-prop-modo').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        atualizarModo();
      });
    });

    ['rng-prop-a', 'rng-prop-b', 'rng-prop-c', 'rng-prop-d'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', function () {
        dIdealRevelado = false;
        renderizarExplorar();
      });
    });

    document.querySelectorAll('.btn-atalho-prop').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dIdealRevelado = false;
        byId('rng-prop-a').value = btn.getAttribute('data-a');
        byId('rng-prop-b').value = btn.getAttribute('data-b');
        byId('rng-prop-c').value = btn.getAttribute('data-c');
        byId('rng-prop-d').value = btn.getAttribute('data-d');
        renderizarExplorar();
      });
    });

    var btnRevD = byId('btn-revelar-d');
    if (btnRevD) {
      btnRevD.addEventListener('click', function () {
        dIdealRevelado = true;
        renderizarExplorar();
      });
    }

    var btnAjustar = byId('btn-ajustar-d');
    if (btnAjustar) {
      btnAjustar.addEventListener('click', function () {
        var a = parseInt(byId('rng-prop-a').value, 10);
        var b = parseInt(byId('rng-prop-b').value, 10);
        var c = parseInt(byId('rng-prop-c').value, 10);
        var dCalc = Math.round((b * c) / a);
        if (dCalc >= 1 && dCalc <= 40 && (b * c) % a === 0) {
          byId('rng-prop-d').value = String(dCalc);
          dIdealRevelado = false;
          renderizarExplorar();
          if (window.CMAT) window.CMAT.mostrarAviso('Valor de d ajustado para ' + dCalc + ', formando proporção exata.');
        } else {
          dIdealRevelado = true;
          renderizarExplorar();
          if (window.CMAT) window.CMAT.mostrarAviso('Para esses valores, d = ' + fmtBr((b * c) / a, 2) + ' (não inteiro ou fora da faixa 1–40).');
        }
      });
    }

    byId('btn-prop-sortear').addEventListener('click', sortearDesafio);
    byId('btn-prop-conferir').addEventListener('click', conferirDesafio);
    byId('inp-prop-x').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); conferirDesafio(); }
    });
    byId('btn-prop-revelar-x').addEventListener('click', function () {
      if (!desafioAtual) return;
      desafioResolvido = true;
      byId('prop-desafio-fb').style.color = 'var(--blue)';
      byId('prop-desafio-fb').textContent = 'Resolução revelada: x = ' + fmtBr(desafioAtual[desafioAtual.oculto], 2) + '.';
      renderizarDesafio();
    });

    atualizarModo();
  }

  document.addEventListener('DOMContentLoaded', iniciarLabProporcao);
})();
