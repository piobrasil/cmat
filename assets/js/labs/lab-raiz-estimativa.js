/* =========================================================================
   CMAT — Laboratório Interativo: Desafio da Estimativa de Raízes na Reta Real
   Suporte a Raiz Quadrada (√N) e Raiz Cúbica (∛N) em 2 etapas investigativas
   Livro 2 • Grupo 2 • Módulo 24 (Radiciação)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var indiceAtual = 2; // 2 = quadrada, 3 = cúbica
  var alvoN = 20;
  var palpiteInt = 1;
  var etapa1Ok = false;
  var revelado = false;
  var tentativas = [];

  var NAO_QUADRADOS = [2, 3, 5, 6, 7, 8, 10, 12, 15, 18, 20, 22, 27, 30, 32, 40, 45, 50, 55, 60, 72, 80, 82, 90, 95];
  var NAO_CUBOS = [10, 15, 20, 30, 40, 50, 75, 100, 150, 200, 250, 300, 400, 500, 600, 800];

  function byId(id) {
    return document.getElementById(id);
  }

  function radHtml(val) {
    if (indiceAtual === 3) {
      return '<span class="rad"><sup class="rad-idx">3</sup><span class="rad-val">' + val + '</span></span>';
    }
    return '<span class="rad"><span class="rad-val">' + val + '</span></span>';
  }

  function potencia(base) {
    return (indiceAtual === 3) ? (base * base * base) : (base * base);
  }

  function raizExataReal(n) {
    return (indiceAtual === 3) ? Math.cbrt(n) : Math.sqrt(n);
  }

  function expSimbolo() {
    return (indiceAtual === 3) ? '³' : '²';
  }

  function fmtDec(v, casas) {
    var c = typeof casas === 'number' ? casas : 2;
    return Number(v).toFixed(c).replace('.', ',');
  }

  function desenharMalhaInteira() {
    var gMalha = byId('svg-raiz-malha');
    var gTicks = byId('svg-raiz-ticks');
    if (!gMalha || !gTicks) return;

    var xMin = 40, xMax = 420, span = xMax - xMin, yTop = 66, yBot = 236;
    var htmlM = '';
    for (var y = yTop; y <= yBot; y += 22) {
      htmlM += '<line x1="' + xMin + '" y1="' + y + '" x2="' + xMax + '" y2="' + y + '" stroke="#f1f5f9" stroke-width="1"></line>';
    }
    for (var i = 0; i <= 10; i++) {
      var x = xMin + (i / 10) * span;
      htmlM += '<line x1="' + x.toFixed(1) + '" y1="' + yTop + '" x2="' + x.toFixed(1) + '" y2="' + yBot + '" stroke="' + (i % 2 === 0 ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="1"></line>';
    }
    gMalha.innerHTML = htmlM;

    var htmlT = '';
    for (var j = 0; j <= 10; j++) {
      var xt = xMin + (j / 10) * span;
      htmlT += '<line x1="' + xt.toFixed(1) + '" y1="146" x2="' + xt.toFixed(1) + '" y2="162" stroke="#0f172a" stroke-width="2"></line>';
      htmlT += '<text x="' + xt.toFixed(1) + '" y="178" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#0f172a">' + j + '</text>';
      htmlT += '<text x="' + xt.toFixed(1) + '" y="194" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="8.6" font-weight="600" fill="#64748b">(' + potencia(j) + ')</text>';
    }
    gTicks.innerHTML = htmlT;
  }

  function desenharMalhaDecimos(intInf, intSup) {
    var gMalha = byId('svg-raiz-malha');
    var gTicks = byId('svg-raiz-ticks');
    if (!gMalha || !gTicks) return;

    var xMin = 40, xMax = 420, span = xMax - xMin, yTop = 66, yBot = 236;
    var htmlM = '';
    for (var y = yTop; y <= yBot; y += 22) {
      htmlM += '<line x1="' + xMin + '" y1="' + y + '" x2="' + xMax + '" y2="' + y + '" stroke="#f1f5f9" stroke-width="1"></line>';
    }
    for (var i = 0; i <= 10; i++) {
      var x = xMin + (i / 10) * span, prin = (i === 0 || i === 5 || i === 10);
      htmlM += '<line x1="' + x.toFixed(1) + '" y1="' + yTop + '" x2="' + x.toFixed(1) + '" y2="' + yBot + '" stroke="' + (prin ? '#e2e8f0' : '#f1f5f9') + '" stroke-width="' + (prin ? '1.15' : '0.85') + '"></line>';
    }
    gMalha.innerHTML = htmlM;

    var htmlT = '';
    for (var j = 0; j <= 10; j++) {
      var xt = xMin + (j / 10) * span, val = intInf + j * 0.1, isInt = (j === 0 || j === 10), isMeio = (j === 5);
      var h = isInt ? 8 : (isMeio ? 6 : 4);
      htmlT += '<line x1="' + xt.toFixed(1) + '" y1="' + (154 - h) + '" x2="' + xt.toFixed(1) + '" y2="' + (154 + h) + '" stroke="' + (isInt ? '#0f172a' : '#64748b') + '" stroke-width="' + (isInt ? '2.2' : '1.2') + '"></line>';
      if (isInt || j % 2 === 0 || isMeio) {
        var lbl = isInt ? String(Math.round(val)) : fmtDec(val, 1);
        htmlT += '<text x="' + xt.toFixed(1) + '" y="176" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="' + (isInt ? '11.5' : '9.5') + '" font-weight="' + (isInt ? '800' : '600') + '" fill="' + (isInt ? '#0f172a' : '#64748b') + '">' + lbl + '</text>';
      }
    }
    gTicks.innerHTML = htmlT;
  }

  function calcularMelhorDecimo(n) {
    var intInf = Math.floor(raizExataReal(n));
    var melhor = intInf, menorErro = Infinity;
    for (var k = 0; k <= 10; k++) {
      var cand = Math.round((intInf + k * 0.1) * 10) / 10;
      var erro = Math.abs(potencia(cand) - n);
      if (erro < menorErro) { menorErro = erro; melhor = cand; }
    }
    return melhor;
  }

  function renderizarSVG() {
    var xMin = 40, xMax = 420, span = xMax - xMin;
    var gInter = byId('svg-raiz-camada-interativa');
    var gReal = byId('svg-raiz-real');
    var gEst = byId('svg-raiz-est');
    var expS = expSimbolo();

    if (!etapa1Ok) {
      desenharMalhaInteira();
      byId('svg-raiz-titulo').textContent = 'Etapa 1: Enquadre a raiz na reta inteira (0 a 10)';
      byId('svg-raiz-subtitulo').textContent = 'Os valores entre parênteses indicam ' + (indiceAtual === 3 ? 'o cubo' : 'o quadrado') + ' de cada inteiro (n' + expS + ').';

      var px1 = xMin + (palpiteInt / 10) * span;
      var px2 = xMin + ((palpiteInt + 1) / 10) * span;
      gInter.innerHTML =
        '<rect x="' + px1.toFixed(1) + '" y="138" width="' + (px2 - px1).toFixed(1) + '" height="32" rx="6" fill="rgba(37, 99, 235, 0.18)" stroke="#2563eb" stroke-width="2"></rect>' +
        '<text x="' + ((px1 + px2) / 2).toFixed(1) + '" y="128" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">Seu intervalo: [' + palpiteInt + ', ' + (palpiteInt + 1) + ']</text>';

      gReal.style.display = 'none';
      gEst.style.display = 'none';

      byId('svg-raiz-comp-1').textContent = (indiceAtual === 3 ? 'Cubos' : 'Quadrados') + ' do seu intervalo: ' + palpiteInt + expS + ' = ' + potencia(palpiteInt) + '   e   ' + (palpiteInt + 1) + expS + ' = ' + potencia(palpiteInt + 1);
      byId('svg-raiz-comp-2').textContent = 'O radicando N = ' + alvoN + ' está entre esses dois valores? Clique em "Verificar Enquadramento".';
      return;
    }

    var intInf = Math.floor(raizExataReal(alvoN));
    var intSup = intInf + 1;
    desenharMalhaDecimos(intInf, intSup);

    byId('svg-raiz-titulo').textContent = 'Etapa 2: Zoom em décimos no intervalo [' + intInf + ', ' + intSup + ']';
    byId('svg-raiz-subtitulo').textContent = 'Movimente a estimativa e teste x' + expS + ' para cercar N = ' + alvoN + ' (resposta oculta).';

    var tHtml = '';
    tentativas.forEach(function (t) {
      var px = xMin + (t.x - intInf) * span;
      var cor = t.valPot < alvoN ? '#2563eb' : '#d97706';
      tHtml += '<circle cx="' + px.toFixed(1) + '" cy="154" r="4.5" fill="' + cor + '" stroke="#ffffff" stroke-width="1.3"></circle>';
      tHtml += '<text x="' + px.toFixed(1) + '" y="140" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif" font-size="8.8" font-weight="800" fill="' + cor + '">' + (t.valPot < alvoN ? '<' : '>') + '</text>';
    });
    gInter.innerHTML = tHtml;

    var est = parseFloat(byId('rng-raiz-est').value);
    var estPot = potencia(est);
    var pxEst = xMin + (est - intInf) * span;
    gEst.style.display = 'block';
    byId('svg-est-haste').setAttribute('x1', pxEst.toFixed(1));
    byId('svg-est-haste').setAttribute('x2', pxEst.toFixed(1));
    byId('svg-est-ponto').setAttribute('cx', pxEst.toFixed(1));
    var ePillW = 148, ePillX = Math.max(24, Math.min(436 - ePillW, pxEst - ePillW / 2));
    byId('svg-est-pill').setAttribute('x', ePillX.toFixed(1));
    byId('svg-est-pill').setAttribute('width', ePillW);
    byId('svg-est-txt').setAttribute('x', (ePillX + ePillW / 2).toFixed(1));
    byId('svg-est-txt').textContent = 'Estimativa: ' + fmtDec(est, 1);

    if (revelado) {
      var raizReal = raizExataReal(alvoN);
      var pxReal = xMin + (raizReal - intInf) * span;
      gReal.style.display = 'block';
      byId('svg-real-haste').setAttribute('x1', pxReal.toFixed(1));
      byId('svg-real-haste').setAttribute('x2', pxReal.toFixed(1));
      byId('svg-real-ponto').setAttribute('cx', pxReal.toFixed(1));
      var rPillW = 152, rPillX = Math.max(24, Math.min(436 - rPillW, pxReal - rPillW / 2));
      byId('svg-real-pill').setAttribute('x', rPillX.toFixed(1));
      byId('svg-real-pill').setAttribute('width', rPillW);
      byId('svg-real-txt').setAttribute('x', (rPillX + rPillW / 2).toFixed(1));
      byId('svg-real-txt').textContent = 'Calculadora: ' + fmtDec(raizReal, 4);
    } else {
      gReal.style.display = 'none';
    }

    var rel = estPot < alvoN ? 'abaixo de ' + alvoN + ' (tente à direita →)' : (estPot > alvoN ? 'acima de ' + alvoN + ' (tente à esquerda ←)' : 'exatamente igual!');
    byId('svg-raiz-comp-1').textContent = 'Teste atual: (' + fmtDec(est, 1) + ')' + expS + ' = ' + fmtDec(estPot, 2) + '   |   Alvo: N = ' + alvoN;
    byId('svg-raiz-comp-2').textContent = revelado
      ? ('Valor na calculadora: ' + fmtDec(raizExataReal(alvoN), 4) + '   •   Melhor aproximação (1 casa): ' + fmtDec(calcularMelhorDecimo(alvoN), 1))
      : ('Comparação: (' + fmtDec(est, 1) + ')' + expS + ' está ' + rel);
  }

  function atualizarEtapa1Label() {
    byId('lbl-int-palpite').innerHTML = palpiteInt + ' &lt; ' + radHtml(alvoN) + ' &lt; ' + (palpiteInt + 1);
    renderizarSVG();
  }

  function atualizarBotoesAtalho() {
    var wrap = byId('wrap-atalhos-raiz');
    if (!wrap) return;
    var lista = (indiceAtual === 3) ? [15, 30, 50, 100, 200, 500] : [2, 10, 20, 30, 55, 82];
    var html = '';
    lista.forEach(function (n) {
      html += '<button type="button" class="btn btn-outline btn-sm btn-atalho-raiz" data-n="' + n + '">' + radHtml(n) + '</button>';
    });
    html += '<button type="button" id="btn-sortear-raiz" class="btn btn-blue btn-sm">Sortear Novo</button>';
    wrap.innerHTML = html;

    wrap.querySelectorAll('.btn-atalho-raiz').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var n = parseInt(btn.getAttribute('data-n'), 10);
        if (isFinite(n)) carregarDesafio(n);
      });
    });
    byId('btn-sortear-raiz').addEventListener('click', function () {
      var pool = (indiceAtual === 3) ? NAO_CUBOS : NAO_QUADRADOS;
      var novo = alvoN;
      while (novo === alvoN) novo = pool[Math.floor(Math.random() * pool.length)];
      carregarDesafio(novo);
    });
  }

  function carregarDesafio(n) {
    alvoN = n;
    etapa1Ok = false;
    revelado = false;
    tentativas = [];
    palpiteInt = (Math.floor(raizExataReal(n)) === 1) ? 2 : 1;

    byId('raiz-alvo-titulo').innerHTML = 'Estimar o valor de ' + radHtml(alvoN);
    byId('raiz-et1-rad').innerHTML = radHtml(alvoN);
    byId('feedback-etapa-1').textContent = '';
    byId('feedback-etapa-2').textContent = '';
    byId('raiz-historico').textContent = '';

    var btnTestar = byId('btn-testar-est');
    if (btnTestar) btnTestar.textContent = 'Testar x' + expSimbolo() + ' na Reta';

    byId('painel-etapa-2').style.opacity = '0.55';
    byId('rng-raiz-est').disabled = true;
    byId('btn-testar-est').disabled = true;
    byId('btn-conferir-est').disabled = true;
    byId('btn-revelar-calc').disabled = true;
    byId('val-raiz-est').textContent = '—';

    atualizarEtapa1Label();
  }

  function verificarEnquadramento() {
    var qInf = potencia(palpiteInt);
    var qSup = potencia(palpiteInt + 1);
    var fb = byId('feedback-etapa-1');
    var expS = expSimbolo();

    if (qInf < alvoN && alvoN < qSup) {
      etapa1Ok = true;
      fb.style.color = 'var(--green)';
      fb.innerHTML = 'Correto! Como ' + palpiteInt + expS + ' = ' + qInf + ' &lt; ' + alvoN + ' &lt; ' + qSup + ' = ' + (palpiteInt + 1) + expS + ', a Etapa 2 foi liberada!';

      byId('painel-etapa-2').style.opacity = '1';
      var rng = byId('rng-raiz-est');
      rng.min = String(palpiteInt);
      rng.max = String(palpiteInt + 1);
      rng.value = palpiteInt.toFixed(1);
      rng.disabled = false;
      byId('btn-testar-est').disabled = false;
      byId('btn-conferir-est').disabled = false;
      byId('btn-revelar-calc').disabled = false;
      byId('val-raiz-est').textContent = fmtDec(palpiteInt, 1);

      renderizarSVG();
    } else if (alvoN <= qInf) {
      fb.style.color = 'var(--red)';
      fb.textContent = 'Ainda não: ' + palpiteInt + expS + ' = ' + qInf + ' já é maior ou igual a ' + alvoN + '. Tente um inteiro menor.';
    } else {
      fb.style.color = 'var(--purple)';
      fb.textContent = 'Ainda não: ' + (palpiteInt + 1) + expS + ' = ' + qSup + ' ainda é menor ou igual a ' + alvoN + '. Tente um inteiro maior.';
    }
  }

  function testarEstimativa() {
    if (!etapa1Ok) return;
    var est = Math.round(parseFloat(byId('rng-raiz-est').value) * 10) / 10;
    var valPot = potencia(est);
    var expS = expSimbolo();

    if (!tentativas.some(function (t) { return Math.abs(t.x - est) < 0.01; })) {
      tentativas.push({ x: est, valPot: valPot });
      tentativas.sort(function (a, b) { return a.x - b.x; });
    }

    var fb = byId('feedback-etapa-2');
    if (valPot < alvoN) {
      fb.style.color = 'var(--blue)';
      fb.textContent = 'Registrado: (' + fmtDec(est, 1) + ')' + expS + ' = ' + fmtDec(valPot, 2) + ' < ' + alvoN + ' (a raiz está à direita).';
    } else {
      fb.style.color = 'var(--purple)';
      fb.textContent = 'Registrado: (' + fmtDec(est, 1) + ')' + expS + ' = ' + fmtDec(valPot, 2) + ' > ' + alvoN + ' (a raiz está à esquerda).';
    }

    byId('raiz-historico').innerHTML = '<strong>Tentativas testadas:</strong> ' + tentativas.map(function (t) {
      return '(' + fmtDec(t.x, 1) + ')' + expS + ' = ' + fmtDec(t.valPot, 2);
    }).join('  •  ');
    renderizarSVG();
  }

  function conferirMelhorDecimo() {
    if (!etapa1Ok) return;
    var est = Math.round(parseFloat(byId('rng-raiz-est').value) * 10) / 10;
    var melhor = calcularMelhorDecimo(alvoN);
    var expS = expSimbolo();
    var fb = byId('feedback-etapa-2');

    if (Math.abs(est - melhor) < 0.01) {
      fb.style.color = 'var(--green)';
      fb.innerHTML = 'Parabéns! ' + fmtDec(est, 1) + ' é a melhor aproximação de ' + radHtml(alvoN) + ' com 1 casa decimal (' + fmtDec(est, 1) + expS + ' = ' + fmtDec(potencia(est), 2) + '). Se quiser, clique em "Revelar Calculadora".';
    } else if (potencia(est) < alvoN) {
      fb.style.color = 'var(--blue)';
      fb.textContent = 'Ainda dá para melhorar! (' + fmtDec(est, 1) + ')' + expS + ' = ' + fmtDec(potencia(est), 2) + ' está abaixo de ' + alvoN + '. Teste um décimo maior.';
    } else {
      fb.style.color = 'var(--purple)';
      fb.textContent = 'Ainda dá para melhorar! (' + fmtDec(est, 1) + ')' + expS + ' = ' + fmtDec(potencia(est), 2) + ' passou de ' + alvoN + '. Teste um décimo menor.';
    }
  }

  function iniciarLabRaiz() {
    if (!byId('svg-raiz-reta')) return;

    document.querySelectorAll('.btn-raiz-indice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        indiceAtual = parseInt(btn.getAttribute('data-idx'), 10);
        document.querySelectorAll('.btn-raiz-indice').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarBotoesAtalho();
        carregarDesafio(indiceAtual === 3 ? 100 : 20);
      });
    });

    byId('btn-int-menos').addEventListener('click', function () {
      if (etapa1Ok) return;
      if (palpiteInt > 0) { palpiteInt -= 1; atualizarEtapa1Label(); }
    });

    byId('btn-int-mais').addEventListener('click', function () {
      if (etapa1Ok) return;
      if (palpiteInt < 9) { palpiteInt += 1; atualizarEtapa1Label(); }
    });

    byId('btn-verificar-enq').addEventListener('click', verificarEnquadramento);

    byId('rng-raiz-est').addEventListener('input', function () {
      if (!etapa1Ok) return;
      byId('val-raiz-est').textContent = fmtDec(parseFloat(byId('rng-raiz-est').value), 1);
      renderizarSVG();
    });

    byId('btn-testar-est').addEventListener('click', testarEstimativa);
    byId('btn-conferir-est').addEventListener('click', conferirMelhorDecimo);
    byId('btn-revelar-calc').addEventListener('click', function () {
      if (!etapa1Ok) return;
      revelado = true;
      renderizarSVG();
    });

    atualizarBotoesAtalho();
    carregarDesafio(20);
  }

  document.addEventListener('DOMContentLoaded', iniciarLabRaiz);
})();
