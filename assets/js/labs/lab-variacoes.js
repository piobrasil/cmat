/* =========================================================================
   CMAT — Laboratório Interativo: Variações e Gráficos
   Livro 1 • Grupo 1 • Módulos 11 a 18 (inclui Módulo 16 = Variação do cubo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modeloAtivo = 'cubo';
  var canvasResizeObs = null;

  var padroesModelo = {
    direta:   { k: 2,  b: 3, x0: 2 },
    linear:   { k: 2,  b: 3, x0: 2 },
    quadrado: { k: 2,  b: 3, x0: 2 },
    cubo:     { k: 1,  b: 3, x0: 2 },
    inversa:  { k: 8,  b: 3, x0: 2 },
    invquad:  { k: 12, b: 3, x0: 2 }
  };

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

  function fmtCoord(n) {
    if (window.CMAT && window.CMAT.fmtCoord) return window.CMAT.fmtCoord(n);
    if (!isFinite(n)) return '—';
    if (Math.abs(n) >= 100) return fmtBr(n, 1);
    var rounded = Math.round(n * 100) / 100;
    var fracPart = Math.abs(rounded - Math.trunc(rounded));
    if (fracPart < 0.001) return rounded.toFixed(1).replace('.', ',');
    return Number(rounded).toFixed(2).replace(/0$/, '').replace('.', ',');
  }

  function calcularF(modelo, k, b, x) {
    if (modelo === 'direta') return k * x;
    if (modelo === 'linear') return k * x + b;
    if (modelo === 'quadrado') return k * x * x;
    if (modelo === 'cubo') return k * x * x * x;
    if (modelo === 'inversa') return k / x;
    return k / (x * x);
  }

  /* Escala automática limpa ("passos bonitos") para o eixo Y */
  function calcularEscalaY(alvoBruto) {
    var alvo = Math.max(4, alvoBruto);
    var passos = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500];
    var passoEscolhido = 500;
    for (var i = 0; i < passos.length; i++) {
      var p = passos[i];
      var qtd = Math.ceil(alvo / p);
      if (qtd >= 4 && qtd <= 7) {
        passoEscolhido = p;
        break;
      }
      if (qtd < 4) {
        passoEscolhido = p;
        break;
      }
    }
    var maxY = Math.ceil(alvo / passoEscolhido) * passoEscolhido;
    if (maxY < passoEscolhido * 4) maxY = passoEscolhido * 4;
    return { maxY: maxY, stepY: passoEscolhido };
  }

  function desenharFormulaCanvas(ctx, xCenter, yTop, modelo, kStr, bStr) {
    ctx.save();
    var boxW = 204;
    var boxH = 36;
    var bx = xCenter - boxW / 2;
    var by = yTop;

    ctx.fillStyle = '#eff6ff';
    ctx.strokeStyle = '#bfdbfe';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.rect(bx, by, boxW, boxH);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    var baseY = by + boxH / 2 + 1;
    var fontBase = 'italic 700 15.5px Georgia, "Times New Roman", serif';
    var fontNorm = '700 15px Georgia, "Times New Roman", serif';
    var fontSup = '700 10.5px Georgia, "Times New Roman", serif';

    if (modelo === 'direta') {
      ctx.font = fontBase;
      ctx.textAlign = 'center';
      ctx.fillText('y = ' + kStr + ' · x', xCenter, baseY);
    } else if (modelo === 'linear') {
      ctx.font = fontBase;
      ctx.textAlign = 'center';
      ctx.fillText('y = ' + kStr + ' · x + ' + bStr, xCenter, baseY);
    } else if (modelo === 'quadrado' || modelo === 'cubo') {
      var exp = (modelo === 'quadrado') ? '2' : '3';
      var pre = 'y = ' + kStr + ' · x';
      ctx.font = fontBase;
      var wPre = ctx.measureText(pre).width;
      ctx.font = fontSup;
      var wExp = ctx.measureText(exp).width;
      var startX = xCenter - (wPre + wExp) / 2;
      ctx.font = fontBase;
      ctx.fillText(pre, startX, baseY);
      ctx.font = fontSup;
      ctx.fillText(exp, startX + wPre + 1.5, baseY - 7);
    } else {
      var preInv = 'y = ';
      ctx.font = fontBase;
      var wPreInv = ctx.measureText(preInv).width;
      var fracW = 38;
      var startXInv = xCenter - (wPreInv + fracW) / 2;
      ctx.fillText(preInv, startXInv, baseY);

      var fx = startXInv + wPreInv + fracW / 2;
      ctx.font = fontNorm;
      ctx.textAlign = 'center';
      ctx.fillText(kStr, fx, baseY - 8);

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fx - 15, baseY);
      ctx.lineTo(fx + 15, baseY);
      ctx.stroke();

      if (modelo === 'inversa') {
        ctx.font = fontBase;
        ctx.fillText('x', fx, baseY + 8.5);
      } else {
        ctx.font = fontBase;
        ctx.textAlign = 'left';
        var wx = ctx.measureText('x').width;
        ctx.fillText('x', fx - 6.5, baseY + 9);
        ctx.font = fontSup;
        ctx.fillText('2', fx - 6.5 + wx + 1, baseY + 3.5);
      }
    }
    ctx.restore();
  }

  function textoConclusaoDobro(modelo, k, b) {
    if (modelo === 'direta') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, o valor de <span class="m-var">y</span> também <strong>dobra</strong> (multiplicado por <strong>2</strong>), característica da proporção direta.';
    }
    if (modelo === 'linear') {
      if (b === 0) {
        return '<strong>Conclusão:</strong> Com termo inicial <span class="m-inline"><span class="m-var">b</span> = 0</span>, a variação linear coincide com a proporção direta e dobrar <span class="m-var">x</span> dobra <span class="m-var">y</span>.';
      }
      return '<strong>Conclusão:</strong> Como há um valor inicial fixo (<span class="m-inline"><span class="m-var">b</span> = ' + fmtCoord(b) + ' &gt; 0</span>), dobrar <span class="m-var">x</span> <strong>NÃO dobra</strong> <span class="m-var">y</span> — apenas a parcela <span class="m-inline"><span class="m-var">k</span>·<span class="m-var">x</span></span> dobra, enquanto <span class="m-var">b</span> permanece constante.';
    }
    if (modelo === 'quadrado') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é multiplicado por <strong>4</strong> (<strong>2<sup>2</sup> = 4</strong>).';
    }
    if (modelo === 'cubo') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é multiplicado por <strong>8</strong> (<strong>2<sup>3</sup> = 8</strong>).';
    }
    if (modelo === 'inversa') {
      return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> cai pela <strong>metade</strong> (razão <strong>0,5</strong>, ou seja, dividido por <strong>2</strong>).';
    }
    return '<strong>Conclusão:</strong> Ao dobrar <span class="m-var">x</span>, <span class="m-var">y</span> é dividido por <strong>4</strong> (razão <strong>0,25</strong>, pois <strong>2<sup>2</sup> = 4</strong>).';
  }

  function resumoCurtoModelo(modelo) {
    var mapas = {
      direta: 'Mód. 11–12 • Reta passando pela origem (0, 0).',
      linear: 'Mód. 13–14 • Reta que cruza o eixo vertical em (0, b).',
      quadrado: 'Mód. 15 • Parábola crescente com vértice na origem.',
      cubo: 'Mód. 16 • Curva cúbica de crescimento acelerado.',
      inversa: 'Mód. 17 • Hipérbole no 1º quadrante (produto x·y = k).',
      invquad: 'Mód. 18 • Decaimento rápido proporcional a 1/x².'
    };
    return mapas[modelo] || '';
  }

  function desenharCanvasVariacoes() {
    var canvas = byId('canvas-variacoes');
    var rngK = byId('rng-k');
    var rngB = byId('rng-b');
    var rngX0 = byId('rng-x0');
    if (!canvas || !rngK || !rngB || !rngX0) return;

    var rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    var W = rect.width;
    var H = rect.height;

    var k = parseFloat(rngK.value);
    var b = parseFloat(rngB.value);
    var x0 = parseFloat(rngX0.value);

    var kStr = fmtCoord(k);
    var bStr = fmtCoord(b);
    var x0Str = fmtCoord(x0);

    var elK = byId('val-param-k');
    var elB = byId('val-param-b');
    var elX0 = byId('val-x0');
    if (elK) elK.textContent = kStr;
    if (elB) elB.textContent = bStr;
    if (elX0) elX0.textContent = x0Str;

    var y0 = calcularF(modeloAtivo, k, b, x0);
    var y2x0 = calcularF(modeloAtivo, k, b, 2 * x0);
    var razaoDobro = (y0 !== 0) ? (y2x0 / y0) : NaN;

    var telCoord = byId('tel-coord');
    var telRes = byId('tel-resumo-modelo');
    if (telCoord) telCoord.textContent = '(' + x0Str + ' ; ' + fmtCoord(y0) + ')';
    if (telRes) telRes.textContent = resumoCurtoModelo(modeloAtivo);

    var elMet = byId('tel-dobro-metricas');
    var elConc = byId('tel-dobro-conclusao');
    if (elMet) {
      elMet.innerHTML =
        '<span class="m-inline"><span class="m-var">x</span><sub>0</sub> = <strong>' + x0Str + '</strong> ⇒ <span class="m-var">y</span>(' + x0Str + ') = <strong style="color:var(--red);">' + fmtCoord(y0) + '</strong></span>' +
        '<span style="color:var(--border-strong);">|</span>' +
        '<span class="m-inline">2·<span class="m-var">x</span><sub>0</sub> = <strong>' + fmtCoord(2 * x0) + '</strong> ⇒ <span class="m-var">y</span>(' + fmtCoord(2 * x0) + ') = <strong style="color:var(--blue);">' + fmtCoord(y2x0) + '</strong></span>' +
        '<span style="color:var(--border-strong);">|</span>' +
        '<span class="m-expr"><span>Razão</span>' +
        '<span class="frac"><span class="num"><span class="m-var">y</span>(2·<span class="m-var">x</span><sub>0</sub>)</span><span class="den"><span class="m-var">y</span>(<span class="m-var">x</span><sub>0</sub>)</span></span>' +
        '<span>= <strong style="color:var(--blue);">' + fmtBr(razaoDobro, 2) + '</strong></span></span>';
    }
    if (elConc) {
      elConc.innerHTML = textoConclusaoDobro(modeloAtivo, k, b);
    }

    /* Escala dinâmica limpa para o eixo Y */
    var alvoY;
    if (modeloAtivo === 'inversa') {
      alvoY = Math.max(k * 2.1, y0 * 1.15);
    } else if (modeloAtivo === 'invquad') {
      alvoY = Math.max(k * 1.6, y0 * 1.15);
    } else {
      alvoY = Math.max(calcularF(modeloAtivo, k, b, 5), y0) * 1.1;
    }
    var escY = calcularEscalaY(alvoY);
    var maxX = 5.5;
    var maxY = escY.maxY;
    var stepY = escY.stepY;

    var padL = (maxY >= 1000) ? 58 : (maxY >= 100 ? 50 : 44);
    var padR = 28;
    var padT = 56;
    var padB = 42;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    function toX(x) { return padL + (x / maxX) * plotW; }
    function toY(y) { return H - padB - (y / maxY) * plotH; }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    /* 1. Malha quadriculada fina (#f1f5f9) — SEMPRE ATIVA */
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (var gx = 0.5; gx <= maxX; gx += 0.5) {
      var gpx = Math.round(toX(gx)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(gpx, padT);
      ctx.lineTo(gpx, H - padB);
      ctx.stroke();
    }
    var subStepY = stepY / 2;
    for (var gy = subStepY; gy <= maxY + 0.0001; gy += subStepY) {
      var gpy = Math.round(toY(gy)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, gpy);
      ctx.lineTo(W - padR, gpy);
      ctx.stroke();
    }

    /* 2. Malha principal (#e2e8f0) — SEMPRE ATIVA */
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (var mx = 1; mx <= 5; mx++) {
      var mpx = Math.round(toX(mx)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(mpx, padT);
      ctx.lineTo(mpx, H - padB);
      ctx.stroke();
    }
    for (var my = stepY; my <= maxY + 0.0001; my += stepY) {
      var mpy = Math.round(toY(my)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(padL, mpy);
      ctx.lineTo(W - padR, mpy);
      ctx.stroke();
    }

    /* 3. Eixos X e Y com setas direcionais */
    ctx.strokeStyle = '#0f172a';
    ctx.fillStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, H - padB);
    ctx.lineTo(W - padR + 10, H - padB);
    ctx.moveTo(padL, H - padB);
    ctx.lineTo(padL, padT - 10);
    ctx.stroke();

    // Seta X
    ctx.beginPath();
    ctx.moveTo(W - padR + 15, H - padB);
    ctx.lineTo(W - padR + 6, H - padB - 4.5);
    ctx.lineTo(W - padR + 6, H - padB + 4.5);
    ctx.closePath();
    ctx.fill();

    // Seta Y
    ctx.beginPath();
    ctx.moveTo(padL, padT - 15);
    ctx.lineTo(padL - 4.5, padT - 6);
    ctx.lineTo(padL + 4.5, padT - 6);
    ctx.closePath();
    ctx.fill();

    /* 4. Ticks e rótulos numéricos nos dois eixos — SEMPRE ATIVOS */
    ctx.font = '700 11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;

    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('0', padL - 7, H - padB + 6);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var tx = 1; tx <= 5; tx++) {
      var tpx = toX(tx);
      ctx.beginPath();
      ctx.moveTo(tpx, H - padB - 3.5);
      ctx.lineTo(tpx, H - padB + 4);
      ctx.stroke();
      ctx.fillText(String(tx), tpx, H - padB + 8);
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (var ty = stepY; ty <= maxY + 0.0001; ty += stepY) {
      var tpy = toY(ty);
      ctx.beginPath();
      ctx.moveTo(padL - 4, tpy);
      ctx.lineTo(padL + 3.5, tpy);
      ctx.stroke();
      ctx.fillText(fmtBr(ty, 0), padL - 8, tpy);
    }

    // Nomes dos eixos x e y
    ctx.font = 'italic 700 13px Georgia, serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('x', W - padR + 17, H - padB);
    ctx.textAlign = 'center';
    ctx.fillText('y', padL - 15, padT - 12);

    /* 5. Curva matemática precisa em azul (#2563eb, 2.8px) */
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, plotW, plotH);
    ctx.clip();

    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    var iniciou = false;
    var xIni = (modeloAtivo === 'inversa' || modeloAtivo === 'invquad') ? 0.04 : 0;
    for (var cx = xIni; cx <= maxX; cx += 0.02) {
      var cy = calcularF(modeloAtivo, k, b, cx);
      if (isFinite(cy)) {
        var cpy = toY(cy);
        if (cpy < padT - 300) {
          iniciou = false;
          continue;
        }
        if (!iniciou) {
          ctx.moveTo(toX(cx), cpy);
          iniciou = true;
        } else {
          ctx.lineTo(toX(cx), cpy);
        }
      }
    }
    ctx.stroke();

    // Curva comparativa opcional (tracejada roxa)
    var selComp = byId('sel-var-comp');
    var modComp = selComp ? selComp.value : 'nenhuma';
    if (modComp && modComp !== 'nenhuma' && modComp !== modeloAtivo) {
      ctx.save();
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      var iniC = false;
      var xIniC = (modComp === 'inversa' || modComp === 'invquad') ? 0.04 : 0;
      for (var cx2 = xIniC; cx2 <= maxX; cx2 += 0.02) {
        var cy2 = calcularF(modComp, k, b, cx2);
        if (isFinite(cy2)) {
          var cpy2 = toY(cy2);
          if (cpy2 < padT - 300) { iniC = false; continue; }
          if (!iniC) { ctx.moveTo(toX(cx2), cpy2); iniC = true; }
          else { ctx.lineTo(toX(cx2), cpy2); }
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    /* 6. Tabela de Valores Sincronizada (x = 1, 2, 3, 4, 5) + pontos na curva */
    var xsInt = [1, 2, 3, 4, 5];
    var htmlX = '<th><span class="m-var">x</span></th>';
    var htmlY = '<th><span class="m-var">y</span></th>';

    xsInt.forEach(function (xi) {
      var yi = calcularF(modeloAtivo, k, b, xi);
      var coincide = (Math.abs(xi - x0) < 0.001);
      var cls = coincide ? ' class="col-destaque"' : '';
      htmlX += '<th' + cls + '>' + xi + '</th>';
      htmlY += '<td' + cls + ' style="font-family:var(--font-mono); font-weight:700; color:var(--blue);">' + fmtCoord(yi) + '</td>';

      if (yi >= 0 && yi <= maxY) {
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.arc(toX(xi), toY(yi), 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    });

    var tabX = byId('tab-var-x');
    var tabY = byId('tab-var-y');
    if (tabX) tabX.innerHTML = htmlX;
    if (tabY) tabY.innerHTML = htmlY;

    /* 7. Ponto de inspeção (x0, y0) em vermelho + projeções tracejadas SEMPRE ATIVAS */
    if (y0 >= 0 && y0 <= maxY) {
      var px0 = toX(x0);
      var py0 = toY(y0);

      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px0, H - padB);
      ctx.lineTo(px0, py0);
      ctx.lineTo(padL, py0);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(px0, py0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      var lbl = '(' + x0Str + ' ; ' + fmtCoord(y0) + ')';
      ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      var tw = ctx.measureText(lbl).width + 12;
      var lx = px0 + 10;
      if (lx + tw > W - padR) lx = px0 - tw - 10;
      var ly = py0 - 28;
      if (ly < padT + 2) ly = py0 + 10;

      ctx.fillStyle = '#fef2f2';
      ctx.strokeStyle = '#fecaca';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.rect(lx, ly, tw, 22);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dc2626';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, lx + 6, ly + 11);
    }

    /* 8. Etiqueta matemática no topo interno do gráfico */
    desenharFormulaCanvas(ctx, padL + plotW / 2, 10, modeloAtivo, kStr, bStr);

    /* 9. Marca d'água discreta obrigatória */
    ctx.save();
    ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(71, 85, 105, 0.65)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Prof. Pedro Ivo Brasil', W - 12, H - 8);
    ctx.restore();
  }

  function selecionarModelo(modelo) {
    modeloAtivo = modelo;
    document.querySelectorAll('.model-btn').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-mod') === modelo);
    });

    var wrapB = byId('wrap-param-b');
    var rngK = byId('rng-k');
    var rngB = byId('rng-b');
    var rngX0 = byId('rng-x0');
    var cfg = padroesModelo[modelo] || padroesModelo.cubo;

    if (wrapB) wrapB.style.display = (modelo === 'linear') ? 'block' : 'none';
    if (rngK) rngK.value = String(cfg.k);
    if (rngB) rngB.value = String(cfg.b);
    if (rngX0) rngX0.value = String(cfg.x0);

    desenharCanvasVariacoes();
  }

  function iniciarLabVariacoes() {
    if (!byId('canvas-variacoes')) return;

    document.querySelectorAll('.model-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-mod');
        if (m) selecionarModelo(m);
      });
    });

    ['rng-k', 'rng-b', 'rng-x0'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', desenharCanvasVariacoes);
    });

    var selComp = byId('sel-var-comp');
    if (selComp) selComp.addEventListener('change', desenharCanvasVariacoes);

    var btnRedef = byId('btn-redefinir-var');
    if (btnRedef) {
      btnRedef.addEventListener('click', function () {
        selecionarModelo(modeloAtivo);
      });
    }

    var wrap = byId('canvas-wrap');
    if (wrap && typeof ResizeObserver !== 'undefined') {
      canvasResizeObs = new ResizeObserver(function () {
        desenharCanvasVariacoes();
      });
      canvasResizeObs.observe(wrap);
    }

    window.addEventListener('resize', desenharCanvasVariacoes);
    document.addEventListener('cmat:tabchange', function (ev) {
      if (ev.detail && ev.detail.aba === 'lab') {
        setTimeout(desenharCanvasVariacoes, 40);
      }
    });
    document.addEventListener('cmat:projetor', function () {
      setTimeout(desenharCanvasVariacoes, 120);
    });

    selecionarModelo(modeloAtivo);
  }

  document.addEventListener('DOMContentLoaded', iniciarLabVariacoes);
})();
