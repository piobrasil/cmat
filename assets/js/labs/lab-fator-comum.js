/* =========================================================================
   CMAT — Laboratório Interativo: Fator Comum e Agrupamento (Mód. 63–64)
   3 Estações: 1) Raio-X do Fator Comum  2) Oficina de Agrupamento  3) Desafio
   Livro 4 • Grupo 4 • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  function byId(id) {
    return document.getElementById(id);
  }

  function elSvg(tag, attrs, texto) {
    var el = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    if (typeof texto === 'string') {
      el.textContent = texto;
    }
    return el;
  }

  function limpar(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function mdc(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function fatoresPrimos(n) {
    n = Math.abs(Math.round(n));
    if (n <= 1) return [1];
    var res = [];
    var d = 2;
    while (d * d <= n) {
      while (n % d === 0) {
        res.push(d);
        n = n / d;
      }
      d++;
    }
    if (n > 1) res.push(n);
    return res;
  }

  function potHtml(letra, exp) {
    if (exp <= 0) return '';
    if (exp === 1) return '<span class="m-var">' + letra + '</span>';
    return '<span class="m-var">' + letra + '</span><sup>' + exp + '</sup>';
  }

  function potTxt(letra, exp) {
    if (exp <= 0) return '';
    var sups = { 1: '', 2: '²', 3: '³', 4: '⁴', 5: '⁵' };
    return letra + (sups[exp] !== undefined ? sups[exp] : '^' + exp);
  }

  function termoHtml(coef, px, py, primeiro) {
    var neg = coef < 0;
    var absC = Math.abs(coef);
    var sinal = primeiro ? (neg ? '−' : '') : (neg ? ' − ' : ' + ');
    var lit = potHtml('x', px) + potHtml('y', py);
    var num = (absC === 1 && lit !== '') ? '' : String(absC);
    return sinal + num + lit;
  }

  function termoTxt(coef, px, py, primeiro) {
    var neg = coef < 0;
    var absC = Math.abs(coef);
    var sinal = primeiro ? (neg ? '−' : '') : (neg ? ' − ' : ' + ');
    var lit = potTxt('x', px) + potTxt('y', py);
    var num = (absC === 1 && lit !== '') ? '' : String(absC);
    return sinal + num + lit;
  }

  function textoSvg(parent, x, y, txt, cor, tam, peso, anc) {
    parent.appendChild(elSvg('text', {
      x: x,
      y: y,
      'text-anchor': anc || 'middle',
      'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      'font-size': tam || 12,
      'font-weight': peso || 700,
      fill: cor || '#0f172a'
    }, txt));
  }

  function iniciar() {
    var svg = byId('svg-fator-comum');
    if (!svg) return;

    var gCena = byId('fc-cena');
    var btnsEstacao = document.querySelectorAll('.btn-fc-estacao');
    var painelM1 = byId('fc-painel-m1');
    var painelM2 = byId('fc-painel-m2');
    var painelM3 = byId('fc-painel-m3');
    var legendaBox = byId('fc-legenda');

    /* =====================================================================
       MODO 1: RAIO-X DO FATOR COMUM (COEFICIENTES, EXPOENTES E TESTE PARCIAL)
       ===================================================================== */
    var m1 = {
      c1: 12, x1: 3, y1: 1,
      c2: 18, x2: 2, y2: 2,
      sinal2: 1, // +1 ou -1
      fatorNumEscolhido: 6,
      fatorXEscolhido: 2,
      fatorYEscolhido: 1
    };

    var rngC1 = byId('rng-fc-c1');
    var rngC2 = byId('rng-fc-c2');
    var rngX1 = byId('rng-fc-x1');
    var rngX2 = byId('rng-fc-x2');
    var rngY1 = byId('rng-fc-y1');
    var rngY2 = byId('rng-fc-y2');
    var valC1 = byId('val-fc-c1');
    var valC2 = byId('val-fc-c2');
    var valX1 = byId('val-fc-x1');
    var valX2 = byId('val-fc-x2');
    var valY1 = byId('val-fc-y1');
    var valY2 = byId('val-fc-y2');
    var btnSinal2 = byId('btn-fc-sinal2');
    var selFatorNum = byId('sel-fc-fnum');
    var selFatorX = byId('sel-fc-fx');
    var selFatorY = byId('sel-fc-fy');
    var btnAutoMdc = byId('btn-fc-automdc');
    var outM1Expr = byId('fc-m1-expr');
    var outM1Diag = byId('fc-m1-diag');
    var outM1Passos = byId('fc-m1-passos');
    var btnsM1Atalho = document.querySelectorAll('.btn-fc-m1-atalho');

    function divisoresComuns(a, b) {
      var g = mdc(a, b);
      var lista = [];
      for (var d = 1; d <= g; d++) {
        if (g % d === 0) lista.push(d);
      }
      return lista;
    }

    function atualizarSeletoresM1(autoSelecionarMaximo) {
      var divs = divisoresComuns(m1.c1, m1.c2);
      var maxN = divs[divs.length - 1];
      var maxX = Math.min(m1.x1, m1.x2);
      var maxY = Math.min(m1.y1, m1.y2);

      if (autoSelecionarMaximo || divs.indexOf(m1.fatorNumEscolhido) === -1) {
        m1.fatorNumEscolhido = maxN;
      }
      if (autoSelecionarMaximo || m1.fatorXEscolhido > maxX) {
        m1.fatorXEscolhido = maxX;
      }
      if (autoSelecionarMaximo || m1.fatorYEscolhido > maxY) {
        m1.fatorYEscolhido = maxY;
      }

      if (selFatorNum) {
        selFatorNum.innerHTML = '';
        divs.forEach(function (d) {
          var opt = document.createElement('option');
          opt.value = String(d);
          opt.textContent = d === maxN ? d + ' (MDC)' : String(d);
          if (d === m1.fatorNumEscolhido) opt.selected = true;
          selFatorNum.appendChild(opt);
        });
      }
      if (selFatorX) {
        selFatorX.innerHTML = '';
        for (var i = 0; i <= maxX; i++) {
          var ox = document.createElement('option');
          ox.value = String(i);
          ox.textContent = i === 0 ? 'sem x' : potTxt('x', i) + (i === maxX ? ' (máx.)' : '');
          if (i === m1.fatorXEscolhido) ox.selected = true;
          selFatorX.appendChild(ox);
        }
      }
      if (selFatorY) {
        selFatorY.innerHTML = '';
        for (var j = 0; j <= maxY; j++) {
          var oy = document.createElement('option');
          oy.value = String(j);
          oy.textContent = j === 0 ? 'sem y' : potTxt('y', j) + (j === maxY ? ' (máx.)' : '');
          if (j === m1.fatorYEscolhido) oy.selected = true;
          selFatorY.appendChild(oy);
        }
      }
    }

    function renderModo1() {
      if (valC1) valC1.textContent = String(m1.c1);
      if (valC2) valC2.textContent = (m1.sinal2 < 0 ? '−' : '+') + m1.c2;
      if (valX1) valX1.textContent = m1.x1 === 0 ? '0' : potTxt('x', m1.x1);
      if (valX2) valX2.textContent = m1.x2 === 0 ? '0' : potTxt('x', m1.x2);
      if (valY1) valY1.textContent = m1.y1 === 0 ? '0' : potTxt('y', m1.y1);
      if (valY2) valY2.textContent = m1.y2 === 0 ? '0' : potTxt('y', m1.y2);
      if (btnSinal2) btnSinal2.textContent = m1.sinal2 > 0 ? '2º termo: Positivo (+)' : '2º termo: Negativo (−)';

      var maxN = mdc(m1.c1, m1.c2);
      var maxX = Math.min(m1.x1, m1.x2);
      var maxY = Math.min(m1.y1, m1.y2);

      var fn = m1.fatorNumEscolhido;
      var fx = m1.fatorXEscolhido;
      var fy = m1.fatorYEscolhido;

      var r1c = m1.c1 / fn;
      var r1x = m1.x1 - fx;
      var r1y = m1.y1 - fy;

      var r2c = (m1.sinal2 * m1.c2) / fn;
      var r2x = m1.x2 - fx;
      var r2y = m1.y2 - fy;

      var exprOrig = termoHtml(m1.c1, m1.x1, m1.y1, true) + termoHtml(m1.sinal2 * m1.c2, m1.x2, m1.y2, false);
      var fatorHtml = (fn === 1 && fx === 0 && fy === 0)
        ? '1'
        : ((fn === 1 && (fx > 0 || fy > 0) ? '' : String(fn)) + potHtml('x', fx) + potHtml('y', fy));
      var mioloHtml = termoHtml(r1c, r1x, r1y, true) + termoHtml(r2c, r2x, r2y, false);

      var completa = (fn === maxN && fx === maxX && fy === maxY);
      var trivial = (maxN === 1 && maxX === 0 && maxY === 0);

      if (outM1Expr) {
        if (fn === 1 && fx === 0 && fy === 0) {
          outM1Expr.innerHTML = exprOrig + ' &nbsp;(nenhum fator colocado em evidência)';
        } else {
          outM1Expr.innerHTML = exprOrig + ' &nbsp;=&nbsp; <strong style="color:' + (completa ? 'var(--green)' : '#d97706') + ';">' + fatorHtml + '(' + mioloHtml + ')</strong>';
        }
      }

      if (outM1Diag) {
        if (trivial) {
          outM1Diag.className = 'alerta-conceitual';
          outM1Diag.innerHTML = '<strong>Expressão irredutível por fator comum:</strong> MDC(' + m1.c1 + ', ' + m1.c2 + ') = 1 e não há letras repetidas nos dois termos.';
        } else if (completa) {
          outM1Diag.className = 'exemplo-box';
          outM1Diag.innerHTML = '<strong>Fatoração completa!</strong> Você extraiu o maior fator comum possível: MDC(' + m1.c1 + ', ' + m1.c2 + ') = <strong>' + maxN + '</strong>' +
            (maxX > 0 ? ', menor potência de x = <strong>' + potHtml('x', maxX) + '</strong>' : '') +
            (maxY > 0 ? ', menor potência de y = <strong>' + potHtml('y', maxY) + '</strong>' : '') + '.';
        } else {
          var faltaN = maxN / fn;
          var faltaX = maxX - fx;
          var faltaY = maxY - fy;
          var faltaStr = (faltaN === 1 && (faltaX > 0 || faltaY > 0) ? '' : String(faltaN)) + potHtml('x', faltaX) + potHtml('y', faltaY);
          outM1Diag.className = 'alerta-conceitual';
          outM1Diag.innerHTML = '<strong>Fatoração parcial!</strong> Ainda sobrou um fator comum <strong>' + faltaStr + '</strong> escondido dentro dos parênteses. Clique em <em>Aplicar MDC Completo</em> para finalizar.';
        }
      }

      if (outM1Passos) {
        var fp1 = fatoresPrimos(m1.c1).join(' · ');
        var fp2 = fatoresPrimos(m1.c2).join(' · ');
        outM1Passos.innerHTML =
          '<strong>Decomposição:</strong> ' + m1.c1 + ' = ' + fp1 + ' &nbsp;|&nbsp; ' + m1.c2 + ' = ' + fp2 +
          '<br/><strong>Conferência por distributiva:</strong> ' + fatorHtml + ' · (' + termoHtml(r1c, r1x, r1y, true) + ') + ' + fatorHtml + ' · (' + termoHtml(r2c, r2x, r2y, true) + ') = ' + exprOrig + '.';
      }

      // Desenho SVG: Parte superior = Raio-X de Cartões de Fatores | Parte inferior = Retângulo Geométrico Unificado
      limpar(gCena);

      textoSvg(gCena, 220, 34, 'RAIO-X DOS FATORES PRIMOS E LITERAIS', '#475569', 11, 800);

      // Monta lista de tokens de cada termo (primos + x repetidos + y repetidos)
      var p1 = fatoresPrimos(m1.c1).filter(function (v) { return v > 1; });
      var p2 = fatoresPrimos(m1.c2).filter(function (v) { return v > 1; });

      // Marca quais primos fazem parte do fator numérico escolhido fn
      var pFator = fatoresPrimos(fn).filter(function (v) { return v > 1; });

      function montarTokens(primos, qx, qy, sinalNeg) {
        var tokens = [];
        var restoF = pFator.slice();
        if (sinalNeg) tokens.push({ txt: '−1', comum: false, tipo: 'sinal' });
        if (primos.length === 0 && qx === 0 && qy === 0) {
          tokens.push({ txt: '1', comum: false, tipo: 'num' });
        }
        primos.forEach(function (pr) {
          var idx = restoF.indexOf(pr);
          if (idx !== -1) {
            restoF.splice(idx, 1);
            tokens.push({ txt: String(pr), comum: true, tipo: 'num' });
          } else {
            tokens.push({ txt: String(pr), comum: false, tipo: 'num' });
          }
        });
        for (var ix = 0; ix < qx; ix++) {
          tokens.push({ txt: 'x', comum: ix < fx, tipo: 'x' });
        }
        for (var iy = 0; iy < qy; iy++) {
          tokens.push({ txt: 'y', comum: iy < fy, tipo: 'y' });
        }
        return tokens;
      }

      var tok1 = montarTokens(p1, m1.x1, m1.y1, false);
      var tok2 = montarTokens(p2, m1.x2, m1.y2, m1.sinal2 < 0);

      function desenharLinhaTokens(yLinha, rotulo, tokens) {
        textoSvg(gCena, 26, yLinha + 18, rotulo, '#1e293b', 11.5, 800, 'start');
        var xStart = 104;
        var chipW = 30;
        var gap = 6;
        var maxFit = Math.floor((316) / (chipW + gap));
        var passo = tokens.length > maxFit ? Math.max(24, Math.floor(310 / tokens.length)) : (chipW + gap);
        var w = Math.min(chipW, passo - 4);

        tokens.forEach(function (tk, i) {
          var cx = xStart + i * passo;
          var fill = tk.comum ? 'rgba(22, 163, 74, 0.22)' : 'rgba(37, 99, 235, 0.11)';
          var stroke = tk.comum ? '#16a34a' : '#94a3b8';
          var corTxt = tk.comum ? '#15803d' : '#334155';
          if (tk.tipo === 'sinal') {
            fill = 'rgba(220, 38, 38, 0.14)';
            stroke = '#dc2626';
            corTxt = '#b91c1c';
          }
          gCena.appendChild(elSvg('rect', {
            x: cx, y: yLinha, width: w, height: 26, rx: 6,
            fill: fill, stroke: stroke, 'stroke-width': tk.comum ? 2 : 1.3
          }));
          textoSvg(gCena, cx + w / 2, yLinha + 17, tk.txt, corTxt, 12, 800);
        });
      }

      desenharLinhaTokens(50, '1º termo:', tok1);
      desenharLinhaTokens(90, '2º termo:', tok2);

      // Separador
      gCena.appendChild(elSvg('line', { x1: 26, y1: 136, x2: 414, y2: 136, stroke: '#e2e8f0', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }));

      // Parte inferior: Representação Geométrica de Empilhamento de Áreas a·b ± a·c = a(b ± c)
      textoSvg(gCena, 220, 158, 'INTERPRETAÇÃO GEOMÉTRICA: ALTURA COMUM EM EVIDÊNCIA', '#475569', 10.8, 800);

      var fatorTxt = (fn === 1 && fx === 0 && fy === 0)
        ? '1'
        : ((fn === 1 && (fx > 0 || fy > 0) ? '' : String(fn)) + potTxt('x', fx) + potTxt('y', fy));
      var t1RestoTxt = termoTxt(r1c, r1x, r1y, true);
      var t2RestoTxt = termoTxt(Math.abs(r2c), r2x, r2y, true);

      var bx = 92;
      var by = 186;
      var alt = 112;
      var prop1 = Math.max(0.28, Math.min(0.72, r1c / (r1c + Math.abs(r2c))));
      var largTotal = 286;
      var w1 = Math.round(largTotal * prop1);
      var w2 = largTotal - w1;

      // Retângulo 1
      gCena.appendChild(elSvg('rect', {
        x: bx, y: by, width: w1, height: alt,
        fill: 'rgba(37, 99, 235, 0.16)', stroke: '#2563eb', 'stroke-width': 2
      }));
      // Retângulo 2
      var fill2 = m1.sinal2 > 0 ? 'rgba(124, 58, 237, 0.16)' : 'rgba(220, 38, 38, 0.14)';
      var stroke2 = m1.sinal2 > 0 ? '#7c3aed' : '#dc2626';
      var cor2 = m1.sinal2 > 0 ? '#6d28d9' : '#b91c1c';
      gCena.appendChild(elSvg('rect', {
        x: bx + w1, y: by, width: w2, height: alt,
        fill: fill2, stroke: stroke2, 'stroke-width': 2,
        'stroke-dasharray': m1.sinal2 > 0 ? 'none' : '5 3'
      }));

      // Destaque na altura comum (esquerda)
      gCena.appendChild(elSvg('line', { x1: bx - 12, y1: by, x2: bx - 12, y2: by + alt, stroke: '#16a34a', 'stroke-width': 3 }));
      gCena.appendChild(elSvg('line', { x1: bx - 17, y1: by, x2: bx - 7, y2: by, stroke: '#16a34a', 'stroke-width': 2 }));
      gCena.appendChild(elSvg('line', { x1: bx - 17, y1: by + alt, x2: bx - 7, y2: by + alt, stroke: '#16a34a', 'stroke-width': 2 }));
      textoSvg(gCena, bx - 20, by + alt / 2 + 4, fatorTxt, '#15803d', 13.5, 800, 'end');

      // Cotas superiores das bases parciais
      textoSvg(gCena, bx + w1 / 2, by - 10, t1RestoTxt, '#1d4ed8', 12.5, 800);
      textoSvg(gCena, bx + w1 + w2 / 2, by - 10, (m1.sinal2 > 0 ? '+ ' : '− ') + t2RestoTxt, cor2, 12.5, 800);

      // Rótulos internos (termos originais)
      textoSvg(gCena, bx + w1 / 2, by + alt / 2 + 5, termoTxt(m1.c1, m1.x1, m1.y1, true), '#1d4ed8', 13.5, 800);
      textoSvg(gCena, bx + w1 + w2 / 2, by + alt / 2 + 5, termoTxt(m1.sinal2 * m1.c2, m1.x2, m1.y2, true), cor2, 13.5, 800);

      // Base total abaixo
      gCena.appendChild(elSvg('line', { x1: bx, y1: by + alt + 14, x2: bx + largTotal, y2: by + alt + 14, stroke: '#0f172a', 'stroke-width': 1.6 }));
      textoSvg(gCena, bx + largTotal / 2, by + alt + 32,
        'Forma fatorada: ' + fatorTxt + ' · (' + t1RestoTxt + (m1.sinal2 > 0 ? ' + ' : ' − ') + t2RestoTxt + ')',
        completa ? '#15803d' : '#b45309', 12.2, 800);

      if (legendaBox) {
        legendaBox.innerHTML =
          '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Fator comum extraído</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1º termo restante</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 2º termo restante</span>';
      }
    }

    /* =====================================================================
       MODO 2: OFICINA DE AGRUPAMENTO (4 TERMOS EM DUAS ETAPAS + SINAL)
       ===================================================================== */
    var casosAgrup = [
      {
        id: 'classico',
        rotulo: 'ax + ay + bx + by',
        termos: ['ax', '+ay', '+bx', '+by'],
        // Agrupamento A: (0,1) + (2,3)  |  Agrupamento B: (0,2) + (1,3)
        agrupA: {
          g1: 'ax + ay', g2: 'bx + by',
          f1: 'a', b1: 'x + y',
          f2: '+b', b2: 'x + y',
          sinalInvertido: false,
          final: '(x + y)(a + b)',
          linhas: ['a', '+b'], cols: ['x', '+y'],
          celulas: ['ax', '+ay', '+bx', '+by']
        },
        agrupB: {
          g1: 'ax + bx', g2: 'ay + by',
          f1: 'x', b1: 'a + b',
          f2: '+y', b2: 'a + b',
          sinalInvertido: false,
          final: '(a + b)(x + y)',
          linhas: ['x', '+y'], cols: ['a', '+b'],
          celulas: ['ax', '+bx', '+ay', '+by']
        }
      },
      {
        id: 'sinal',
        rotulo: '2ax − 6a − bx + 3b',
        termos: ['2ax', '−6a', '−bx', '+3b'],
        agrupA: {
          g1: '2ax − 6a', g2: '−bx + 3b',
          f1: '2a', b1: 'x − 3',
          f2SemAjuste: '+b', b2SemAjuste: '−x + 3',
          f2: '−b', b2: 'x − 3',
          sinalInvertido: true,
          final: '(x − 3)(2a − b)',
          linhas: ['2a', '−b'], cols: ['x', '−3'],
          celulas: ['2ax', '−6a', '−bx', '+3b']
        },
        agrupB: {
          g1: '2ax − bx', g2: '−6a + 3b',
          f1: 'x', b1: '2a − b',
          f2SemAjuste: '+3', b2SemAjuste: '−2a + b',
          f2: '−3', b2: '2a − b',
          sinalInvertido: true,
          final: '(2a − b)(x − 3)',
          linhas: ['x', '−3'], cols: ['2a', '−b'],
          celulas: ['2ax', '−bx', '−6a', '+3b']
        }
      },
      {
        id: 'numerico',
        rotulo: '6xy − 4x + 9y − 6',
        termos: ['6xy', '−4x', '+9y', '−6'],
        agrupA: {
          g1: '6xy − 4x', g2: '9y − 6',
          f1: '2x', b1: '3y − 2',
          f2: '+3', b2: '3y − 2',
          sinalInvertido: false,
          final: '(3y − 2)(2x + 3)',
          linhas: ['2x', '+3'], cols: ['3y', '−2'],
          celulas: ['6xy', '−4x', '+9y', '−6']
        },
        agrupB: {
          g1: '6xy + 9y', g2: '−4x − 6',
          f1: '3y', b1: '2x + 3',
          f2SemAjuste: '+2', b2SemAjuste: '−2x − 3',
          f2: '−2', b2: '2x + 3',
          sinalInvertido: true,
          final: '(2x + 3)(3y − 2)',
          linhas: ['3y', '−2'], cols: ['2x', '+3'],
          celulas: ['6xy', '+9y', '−4x', '−6']
        }
      },
      {
        id: 'cubico',
        rotulo: 'x³ + x² + x + 1',
        termos: ['x³', '+x²', '+x', '+1'],
        agrupA: {
          g1: 'x³ + x²', g2: 'x + 1',
          f1: 'x²', b1: 'x + 1',
          f2: '+1', b2: 'x + 1',
          sinalInvertido: false,
          final: '(x + 1)(x² + 1)',
          linhas: ['x²', '+1'], cols: ['x', '+1'],
          celulas: ['x³', '+x²', '+x', '+1']
        },
        agrupB: {
          g1: 'x³ + x', g2: 'x² + 1',
          f1: 'x', b1: 'x² + 1',
          f2: '+1', b2: 'x² + 1',
          sinalInvertido: false,
          final: '(x² + 1)(x + 1)',
          linhas: ['x', '+1'], cols: ['x²', '+1'],
          celulas: ['x³', '+x', '+x²', '+1']
        }
      },
      {
        id: 'desordenado',
        rotulo: 'ac − 2bd − 2ad + bc',
        termos: ['ac', '−2bd', '−2ad', '+bc'],
        agrupA: {
          g1: 'ac − 2ad', g2: 'bc − 2bd',
          f1: 'a', b1: 'c − 2d',
          f2: '+b', b2: 'c − 2d',
          sinalInvertido: false,
          final: '(c − 2d)(a + b)',
          linhas: ['a', '+b'], cols: ['c', '−2d'],
          celulas: ['ac', '−2ad', '+bc', '−2bd']
        },
        agrupB: {
          g1: 'ac + bc', g2: '−2ad − 2bd',
          f1: 'c', b1: 'a + b',
          f2SemAjuste: '+2d', b2SemAjuste: '−a − b',
          f2: '−2d', b2: 'a + b',
          sinalInvertido: true,
          final: '(a + b)(c − 2d)',
          linhas: ['c', '−2d'], cols: ['a', '+b'],
          celulas: ['ac', '+bc', '−2ad', '−2bd']
        }
      }
    ];

    var m2 = {
      casoIdx: 1,       // começa em 2ax - 6a - bx + 3b (didático!)
      ordem: 'A',       // 'A' ou 'B'
      etapa: 0,         // 0=original, 1=grupos, 2=fator comum por grupo, 3=produto final
      ajustouSinal: true
    };

    var btnsM2Caso = document.querySelectorAll('.btn-fc-m2-caso');
    var btnsM2Ordem = document.querySelectorAll('.btn-fc-m2-ordem');
    var rngM2Etapa = byId('rng-fc-etapa');
    var valM2Etapa = byId('val-fc-etapa');
    var chkM2Sinal = byId('chk-fc-sinal');
    var wrapM2Sinal = byId('wrap-fc-sinal');
    var outM2Linha = byId('fc-m2-linha');
    var outM2Nota = byId('fc-m2-nota');

    function renderModo2() {
      var caso = casosAgrup[m2.casoIdx];
      var cfg = m2.ordem === 'A' ? caso.agrupA : caso.agrupB;
      var etapa = m2.etapa;

      var nomesEtapa = [
        '0. Expressão com 4 termos',
        '1. Separar em 2 pares',
        '2. Fator comum em cada par',
        '3. Binômio comum em evidência'
      ];
      if (valM2Etapa) valM2Etapa.textContent = nomesEtapa[etapa];
      if (wrapM2Sinal) wrapM2Sinal.style.display = cfg.sinalInvertido ? 'flex' : 'none';

      var precisaAjuste = cfg.sinalInvertido && !m2.ajustouSinal;

      if (outM2Linha) {
        if (etapa === 0) {
          outM2Linha.innerHTML = '<strong>' + caso.rotulo + '</strong>';
        } else if (etapa === 1) {
          outM2Linha.innerHTML = '<span style="color:var(--blue);">(' + cfg.g1 + ')</span> + <span style="color:var(--purple);">(' + cfg.g2 + ')</span>';
        } else if (etapa === 2) {
          if (precisaAjuste) {
            outM2Linha.innerHTML = '<span style="color:var(--blue);">' + cfg.f1 + '(' + cfg.b1 + ')</span> <span style="color:#dc2626;">' + cfg.f2SemAjuste + '(' + cfg.b2SemAjuste + ')</span>';
          } else {
            outM2Linha.innerHTML = '<span style="color:var(--blue);">' + cfg.f1 + '</span><strong style="color:var(--green);">(' + cfg.b1 + ')</strong> <span style="color:var(--purple);">' + cfg.f2 + '</span><strong style="color:var(--green);">(' + cfg.b2 + ')</strong>';
          }
        } else {
          if (precisaAjuste) {
            outM2Linha.innerHTML = '<span style="color:#dc2626;">Parênteses diferentes: (' + cfg.b1 + ') ≠ (' + cfg.b2SemAjuste + ')!</span>';
          } else {
            outM2Linha.innerHTML = '<strong style="color:var(--green);">' + cfg.final + '</strong>';
          }
        }
      }

      if (outM2Nota) {
        if (etapa === 0) {
          outM2Nota.className = 'exemplo-box';
          outM2Nota.innerHTML = '<strong>Dica:</strong> não há um único fator comum aos 4 termos ao mesmo tempo. Avance o controle de etapas ou teste outra combinação de pares!';
        } else if (etapa === 1) {
          outM2Nota.className = 'exemplo-box';
          outM2Nota.innerHTML = '<strong>Agrupamento ' + m2.ordem + ':</strong> formamos dois pares que possuem fatores comuns internos: <strong>' + cfg.g1 + '</strong> e <strong>' + cfg.g2 + '</strong>.';
        } else if (etapa === 2 && precisaAjuste) {
          outM2Nota.className = 'alerta-conceitual';
          outM2Nota.innerHTML = '<strong>Sinais invertidos no 2º par!</strong> Os parênteses ficaram <strong>(' + cfg.b1 + ')</strong> e <strong>(' + cfg.b2SemAjuste + ')</strong>. Marque a caixa <em>Colocar fator negativo em evidência</em> para igualá-los!';
        } else if (etapa === 2) {
          outM2Nota.className = 'exemplo-box';
          outM2Nota.innerHTML = '<strong>Sucesso!</strong> O mesmo binômio <strong style="color:var(--green);">(' + cfg.b1 + ')</strong> apareceu nos dois grupos — pronto para ir em evidência!';
        } else if (precisaAjuste) {
          outM2Nota.className = 'alerta-conceitual';
          outM2Nota.innerHTML = '<strong>Não é possível fechar o agrupamento</strong> enquanto os sinais do 2º parêntese estiverem invertidos. Ative o ajuste de sinal negativo acima!';
        } else {
          outM2Nota.className = 'exemplo-box';
          outM2Nota.innerHTML = '<strong>Agrupamento concluído!</strong> Troque para o <strong>Agrupamento ' + (m2.ordem === 'A' ? 'B' : 'A') + '</strong> e verifique que a ordem dos pares muda os fatores intermediários, mas leva ao <strong>mesmo produto final</strong>!';
        }
      }

      // Desenho SVG: Grade 2x2 de área (4 termos)
      limpar(gCena);
      textoSvg(gCena, 220, 34, 'MAPA DE ÁREA 2×2 — OFICINA DE AGRUPAMENTO', '#475569', 11, 800);

      var ox = 98;
      var oy = 84;
      var cw = 132;
      var ch = 88;
      var gapY = etapa === 1 ? 16 : 0;

      // Células (linha 0 = grupo 1, linha 1 = grupo 2)
      var cels = [
        { x: ox, y: oy, txt: cfg.celulas[0], fill: 'rgba(37, 99, 235, 0.16)', stroke: '#2563eb', cor: '#1d4ed8' },
        { x: ox + cw, y: oy, txt: cfg.celulas[1], fill: 'rgba(37, 99, 235, 0.10)', stroke: '#2563eb', cor: '#1d4ed8' },
        { x: ox, y: oy + ch + gapY, txt: cfg.celulas[2], fill: precisaAjuste && etapa >= 2 ? 'rgba(220, 38, 38, 0.15)' : 'rgba(124, 58, 237, 0.16)', stroke: precisaAjuste && etapa >= 2 ? '#dc2626' : '#7c3aed', cor: precisaAjuste && etapa >= 2 ? '#b91c1c' : '#6d28d9' },
        { x: ox + cw, y: oy + ch + gapY, txt: cfg.celulas[3], fill: precisaAjuste && etapa >= 2 ? 'rgba(220, 38, 38, 0.09)' : 'rgba(124, 58, 237, 0.10)', stroke: precisaAjuste && etapa >= 2 ? '#dc2626' : '#7c3aed', cor: precisaAjuste && etapa >= 2 ? '#b91c1c' : '#6d28d9' }
      ];

      cels.forEach(function (c) {
        gCena.appendChild(elSvg('rect', {
          x: c.x, y: c.y, width: cw, height: ch,
          fill: c.fill, stroke: c.stroke, 'stroke-width': 2
        }));
        textoSvg(gCena, c.x + cw / 2, c.y + ch / 2 + 5, c.txt, c.cor, 15, 800);
      });

      // Rótulos externos aparecendo conforme a etapa
      if (etapa >= 2) {
        // Fatores à esquerda (linhas)
        textoSvg(gCena, ox - 16, oy + ch / 2 + 5, cfg.linhas[0], '#1d4ed8', 14.5, 800, 'end');
        var f2Disp = precisaAjuste ? cfg.f2SemAjuste : cfg.linhas[1];
        textoSvg(gCena, ox - 16, oy + ch + gapY + ch / 2 + 5, f2Disp, precisaAjuste ? '#dc2626' : '#6d28d9', 14.5, 800, 'end');

        // Colunas no topo (binômio comum)
        textoSvg(gCena, ox + cw / 2, oy - 14, cfg.cols[0], '#15803d', 14, 800);
        textoSvg(gCena, ox + cw + cw / 2, oy - 14, cfg.cols[1], '#15803d', 14, 800);
      }

      if (etapa === 3 && !precisaAjuste) {
        // Chaves de resumo dos dois fatores finais
        gCena.appendChild(elSvg('rect', {
          x: ox - 3, y: oy - 3, width: cw * 2 + 6, height: ch * 2 + 6, rx: 6,
          fill: 'none', stroke: '#16a34a', 'stroke-width': 2.6
        }));
        textoSvg(gCena, ox + cw, oy + ch * 2 + 34, 'Produto das dimensões: ' + cfg.final, '#15803d', 13.5, 800);
      } else if (etapa === 1) {
        textoSvg(gCena, ox + cw, oy + ch * 2 + gapY + 30, '1º par (azul)  +  2º par (roxo)', '#475569', 12, 700);
      } else if (etapa === 0) {
        textoSvg(gCena, ox + cw, oy + ch * 2 + 30, 'Os 4 termos ocupam os 4 quadrantes do retângulo', '#475569', 12, 700);
      }

      if (legendaBox) {
        legendaBox.innerHTML =
          '<span class="legenda-item"><span class="legenda-cor" style="background:#2563eb;"></span> 1º par agrupado</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#7c3aed;"></span> 2º par agrupado</span>' +
          '<span class="legenda-item"><span class="legenda-cor" style="background:#16a34a;"></span> Binômio comum em evidência</span>';
      }
    }

    /* =====================================================================
       MODO 3: DESAFIO UNIVERSAL (FATOR COMUM & AGRUPAMENTO) + TOP 5
       ===================================================================== */
    var desafioMontado = false;

    var BANCO_FATOR_COMUM = {
      nivel1: [
        {
          enunciado: 'Fatore completamente: <strong>15<span class="m-var">x</span> + 25<span class="m-var">y</span></strong>:',
          opcoes: ['5(3<span class="m-var">x</span> + 5<span class="m-var">y</span>)', '15(<span class="m-var">x</span> + 25<span class="m-var">y</span>)', '5<span class="m-var">x</span>(3 + 5<span class="m-var">y</span>)', '5(3<span class="m-var">x</span> + 25<span class="m-var">y</span>)'],
          correta: 0,
          explicacao: 'MDC(15, 25) = 5. As letras x e y não se repetem nos dois termos.'
        },
        {
          enunciado: 'Fatore completamente: <strong>8<span class="m-var">a</span><sup>2</sup> − 12<span class="m-var">a</span></strong>:',
          opcoes: ['4<span class="m-var">a</span>(2<span class="m-var">a</span> − 3)', '2<span class="m-var">a</span>(4<span class="m-var">a</span> − 6)', '4<span class="m-var">a</span><sup>2</sup>(2 − 3<span class="m-var">a</span>)', '4(2<span class="m-var">a</span><sup>2</sup> − 3<span class="m-var">a</span>)'],
          correta: 0,
          explicacao: 'MDC(8, 12) = 4 e menor potência de a é a. 2a(4a − 6) é apenas fatoração parcial.'
        },
        {
          enunciado: 'Fatore completamente: <strong>6<span class="m-var">x</span> + 18</strong>:',
          opcoes: ['6(<span class="m-var">x</span> + 3)', '3(2<span class="m-var">x</span> + 6)', '6(<span class="m-var">x</span> + 18)', '2(3<span class="m-var">x</span> + 9)'],
          correta: 0,
          explicacao: 'MDC(6, 18) = 6 ⇒ 6(x + 3).'
        },
        {
          enunciado: 'Fatore completamente: <strong><span class="m-var">x</span><sup>3</sup> + <span class="m-var">x</span><sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">x</span><sup>2</sup>(<span class="m-var">x</span> + 1)', '<span class="m-var">x</span>(<span class="m-var">x</span><sup>2</sup> + <span class="m-var">x</span>)', '<span class="m-var">x</span><sup>2</sup>(<span class="m-var">x</span>)', '<span class="m-var">x</span><sup>3</sup>(1 + <span class="m-var">x</span>)'],
          correta: 0,
          explicacao: 'Colocando x<sup>2</sup> em evidência, x<sup>2</sup> ÷ x<sup>2</sup> = +1.'
        },
        {
          enunciado: 'Fatore completamente: <strong>9<span class="m-var">m</span> − 3</strong>:',
          opcoes: ['3(3<span class="m-var">m</span> − 1)', '3(3<span class="m-var">m</span>)', '9(<span class="m-var">m</span> − 3)', '3(3<span class="m-var">m</span> − 3)'],
          correta: 0,
          explicacao: 'MDC(9, 3) = 3; −3 ÷ 3 = −1 ⇒ 3(3m − 1).'
        },
        {
          enunciado: 'Fatore completamente: <strong>10<span class="m-var">ab</span> + 15<span class="m-var">ac</span></strong>:',
          opcoes: ['5<span class="m-var">a</span>(2<span class="m-var">b</span> + 3<span class="m-var">c</span>)', '5(2<span class="m-var">ab</span> + 3<span class="m-var">ac</span>)', '5<span class="m-var">ab</span>(2 + 3<span class="m-var">c</span>)', '10<span class="m-var">a</span>(<span class="m-var">b</span> + 15<span class="m-var">c</span>)'],
          correta: 0,
          explicacao: 'MDC(10, 15) = 5 e o fator literal comum é a ⇒ 5a(2b + 3c).'
        },
        {
          enunciado: 'Qual é o fator comum completo de <strong>24<span class="m-var">x</span><sup>4</sup> − 36<span class="m-var">x</span><sup>2</sup></strong>?',
          opcoes: ['12<span class="m-var">x</span><sup>2</sup>', '6<span class="m-var">x</span><sup>2</sup>', '12<span class="m-var">x</span><sup>4</sup>', '4<span class="m-var">x</span>'],
          correta: 0,
          explicacao: 'MDC(24, 36) = 12 e menor expoente de x é 2 ⇒ 12x<sup>2</sup>.'
        },
        {
          enunciado: 'Fatore completamente: <strong>7<span class="m-var">p</span><sup>2</sup> + 7<span class="m-var">p</span></strong>:',
          opcoes: ['7<span class="m-var">p</span>(<span class="m-var">p</span> + 1)', '7<span class="m-var">p</span>(<span class="m-var">p</span>)', '7(<span class="m-var">p</span><sup>2</sup> + <span class="m-var">p</span>)', '7<span class="m-var">p</span><sup>2</sup>(1 + <span class="m-var">p</span>)'],
          correta: 0,
          explicacao: '7p(p + 1).'
        },
        {
          enunciado: 'Fatore completamente: <strong>14<span class="m-var">y</span> − 21</strong>:',
          opcoes: ['7(2<span class="m-var">y</span> − 3)', '7(2<span class="m-var">y</span> + 3)', '14(<span class="m-var">y</span> − 7)', '7(7<span class="m-var">y</span> − 3)'],
          correta: 0,
          explicacao: 'MDC(14, 21) = 7 ⇒ 7(2y − 3).'
        }
      ],
      nivel2: [
        {
          enunciado: 'Fatore completamente: <strong>12<span class="m-var">x</span><sup>3</sup> − 18<span class="m-var">x</span><sup>2</sup> + 6<span class="m-var">x</span></strong>:',
          opcoes: ['6<span class="m-var">x</span>(2<span class="m-var">x</span><sup>2</sup> − 3<span class="m-var">x</span> + 1)', '6<span class="m-var">x</span>(2<span class="m-var">x</span><sup>2</sup> − 3<span class="m-var">x</span>)', '3<span class="m-var">x</span>(4<span class="m-var">x</span><sup>2</sup> − 6<span class="m-var">x</span> + 2)', '6<span class="m-var">x</span><sup>2</sup>(2<span class="m-var">x</span> − 3 + 1)'],
          correta: 0,
          explicacao: 'MDC = 6x. Ao dividir 6x por 6x, sobra o termo +1 dentro dos parênteses.'
        },
        {
          enunciado: 'Fatore completamente: <strong>14<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span><sup>3</sup> + 21<span class="m-var">x</span><sup>3</sup><span class="m-var">y</span><sup>2</sup></strong>:',
          opcoes: ['7<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span><sup>2</sup>(2<span class="m-var">y</span> + 3<span class="m-var">x</span>)', '7<span class="m-var">xy</span>(2<span class="m-var">xy</span><sup>2</sup> + 3<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span>)', '7<span class="m-var">x</span><sup>3</sup><span class="m-var">y</span><sup>3</sup>(2 + 3)', '7<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span><sup>2</sup>(2<span class="m-var">x</span> + 3<span class="m-var">y</span>)'],
          correta: 0,
          explicacao: 'MDC(14, 21) = 7; menor expoente de x é 2 e de y é 2 ⇒ 7x<sup>2</sup>y<sup>2</sup>(2y + 3x).'
        },
        {
          enunciado: 'Fatore por agrupamento: <strong><span class="m-var">ax</span> + <span class="m-var">ay</span> + <span class="m-var">bx</span> + <span class="m-var">by</span></strong>:',
          opcoes: ['(<span class="m-var">x</span> + <span class="m-var">y</span>)(<span class="m-var">a</span> + <span class="m-var">b</span>)', '(<span class="m-var">x</span> + <span class="m-var">b</span>)(<span class="m-var">a</span> + <span class="m-var">y</span>)', '<span class="m-var">ab</span>(<span class="m-var">x</span> + <span class="m-var">y</span>)', '(<span class="m-var">a</span> + <span class="m-var">x</span>)(<span class="m-var">b</span> + <span class="m-var">y</span>)'],
          correta: 0,
          explicacao: 'a(x + y) + b(x + y) = (x + y)(a + b).'
        },
        {
          enunciado: 'Fatore por agrupamento: <strong>3<span class="m-var">ax</span> + 3<span class="m-var">ay</span> + <span class="m-var">bx</span> + <span class="m-var">by</span></strong>:',
          opcoes: ['(<span class="m-var">x</span> + <span class="m-var">y</span>)(3<span class="m-var">a</span> + <span class="m-var">b</span>)', '(<span class="m-var">x</span> + <span class="m-var">b</span>)(3<span class="m-var">a</span> + <span class="m-var">y</span>)', '3<span class="m-var">a</span>(<span class="m-var">x</span> + <span class="m-var">y</span> + <span class="m-var">b</span>)', '(3<span class="m-var">x</span> + <span class="m-var">y</span>)(<span class="m-var">a</span> + <span class="m-var">b</span>)'],
          correta: 0,
          explicacao: '3a(x + y) + b(x + y) = (x + y)(3a + b).'
        },
        {
          enunciado: 'Fatore: <strong><span class="m-var">x</span>(<span class="m-var">a</span> + 2) + 5(<span class="m-var">a</span> + 2)</strong>:',
          opcoes: ['(<span class="m-var">a</span> + 2)(<span class="m-var">x</span> + 5)', '5<span class="m-var">x</span>(<span class="m-var">a</span> + 2)', '(<span class="m-var">a</span> + 2)<sup>2</sup>(<span class="m-var">x</span> + 5)', '(<span class="m-var">a</span> + 5)(<span class="m-var">x</span> + 2)'],
          correta: 0,
          explicacao: 'O binômio (a + 2) já é fator comum: (a + 2)(x + 5).'
        },
        {
          enunciado: 'Fatore por agrupamento: <strong><span class="m-var">x</span><sup>3</sup> + <span class="m-var">x</span><sup>2</sup> + <span class="m-var">x</span> + 1</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 1)(<span class="m-var">x</span><sup>2</sup> + 1)', '(<span class="m-var">x</span> + 1)<sup>3</sup>', '<span class="m-var">x</span><sup>2</sup>(<span class="m-var">x</span> + 1) + 1', '(<span class="m-var">x</span> − 1)(<span class="m-var">x</span><sup>2</sup> + 1)'],
          correta: 0,
          explicacao: 'x<sup>2</sup>(x + 1) + 1(x + 1) = (x + 1)(x<sup>2</sup> + 1).'
        },
        {
          enunciado: 'Fatore completamente: <strong>12<span class="m-var">x</span><sup>3</sup><span class="m-var">y</span> + 18<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span><sup>2</sup></strong>:',
          opcoes: ['6<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span>(2<span class="m-var">x</span> + 3<span class="m-var">y</span>)', '6<span class="m-var">xy</span>(2<span class="m-var">x</span><sup>2</sup> + 3<span class="m-var">xy</span>)', '3<span class="m-var">x</span><sup>2</sup><span class="m-var">y</span>(4<span class="m-var">x</span> + 6<span class="m-var">y</span>)', '6<span class="m-var">x</span><sup>3</sup><span class="m-var">y</span><sup>2</sup>(2 + 3)'],
          correta: 0,
          explicacao: 'MDC(12, 18) = 6; menor potência de x é x<sup>2</sup> e de y é y ⇒ 6x<sup>2</sup>y(2x + 3y).'
        },
        {
          enunciado: 'Fatore por agrupamento: <strong>6<span class="m-var">xy</span> − 4<span class="m-var">x</span> + 9<span class="m-var">y</span> − 6</strong>:',
          opcoes: ['(3<span class="m-var">y</span> − 2)(2<span class="m-var">x</span> + 3)', '(3<span class="m-var">y</span> + 2)(2<span class="m-var">x</span> − 3)', '(2<span class="m-var">y</span> − 3)(3<span class="m-var">x</span> + 2)', '(3<span class="m-var">y</span> − 2)(2<span class="m-var">x</span> − 3)'],
          correta: 0,
          explicacao: '2x(3y − 2) + 3(3y − 2) = (3y − 2)(2x + 3).'
        },
        {
          enunciado: 'Fatore por agrupamento: <strong><span class="m-var">x</span><sup>3</sup> − 2<span class="m-var">x</span><sup>2</sup> + 5<span class="m-var">x</span> − 10</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 2)(<span class="m-var">x</span><sup>2</sup> + 5)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span><sup>2</sup> − 5)', '(<span class="m-var">x</span> − 5)(<span class="m-var">x</span><sup>2</sup> + 2)', '<span class="m-var">x</span><sup>2</sup>(<span class="m-var">x</span> − 2) + 5'],
          correta: 0,
          explicacao: 'x<sup>2</sup>(x − 2) + 5(x − 2) = (x − 2)(x<sup>2</sup> + 5).'
        }
      ],
      nivel3: [
        {
          enunciado: 'Fatore ajustando o sinal do 2º par: <strong>2<span class="m-var">ax</span> − 6<span class="m-var">a</span> − <span class="m-var">bx</span> + 3<span class="m-var">b</span></strong>:',
          opcoes: ['(<span class="m-var">x</span> − 3)(2<span class="m-var">a</span> − <span class="m-var">b</span>)', '(<span class="m-var">x</span> − 3)(2<span class="m-var">a</span> + <span class="m-var">b</span>)', '(<span class="m-var">x</span> + 3)(2<span class="m-var">a</span> − <span class="m-var">b</span>)', '(2<span class="m-var">a</span> − 3)(<span class="m-var">x</span> − <span class="m-var">b</span>)'],
          correta: 0,
          explicacao: '2a(x − 3) − b(x − 3) = (x − 3)(2a − b).'
        },
        {
          enunciado: 'Fatore: <strong>5<span class="m-var">mx</span> − 10<span class="m-var">m</span> − <span class="m-var">nx</span> + 2<span class="m-var">n</span></strong>:',
          opcoes: ['(<span class="m-var">x</span> − 2)(5<span class="m-var">m</span> − <span class="m-var">n</span>)', '(<span class="m-var">x</span> − 2)(5<span class="m-var">m</span> + <span class="m-var">n</span>)', '(<span class="m-var">x</span> + 2)(5<span class="m-var">m</span> − <span class="m-var">n</span>)', '(5<span class="m-var">m</span> − 2)(<span class="m-var">x</span> − <span class="m-var">n</span>)'],
          correta: 0,
          explicacao: '5m(x − 2) − n(x − 2) = (x − 2)(5m − n).'
        },
        {
          enunciado: 'Fatore: <strong>4<span class="m-var">ab</span> + 6<span class="m-var">a</span> − 2<span class="m-var">b</span> − 3</strong>:',
          opcoes: ['(2<span class="m-var">b</span> + 3)(2<span class="m-var">a</span> − 1)', '(2<span class="m-var">b</span> + 3)(2<span class="m-var">a</span> + 1)', '(2<span class="m-var">b</span> − 3)(2<span class="m-var">a</span> − 1)', '2<span class="m-var">a</span>(2<span class="m-var">b</span> + 3) − 3'],
          correta: 0,
          explicacao: '2a(2b + 3) − 1(2b + 3) = (2b + 3)(2a − 1).'
        },
        {
          enunciado: 'Fatore completamente em 2 etapas: <strong><span class="m-var">x</span><sup>3</sup> + 2<span class="m-var">x</span><sup>2</sup> − <span class="m-var">x</span> − 2</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> − 1)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span><sup>2</sup> − 1)', '(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> − 1)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span><sup>2</sup> + 1)'],
          correta: 0,
          explicacao: 'x<sup>2</sup>(x + 2) − 1(x + 2) = (x + 2)(x<sup>2</sup> − 1) = (x + 2)(x + 1)(x − 1).'
        },
        {
          enunciado: 'Se <strong><span class="m-var">a</span> + <span class="m-var">b</span> = 7</strong> e <strong><span class="m-var">x</span> + <span class="m-var">y</span> = 4</strong>, qual é o valor numérico de <strong><span class="m-var">ax</span> + <span class="m-var">ay</span> + <span class="m-var">bx</span> + <span class="m-var">by</span></strong>?',
          opcoes: ['28', '11', '14', '21'],
          correta: 0,
          explicacao: 'Fatorando: (a + b)(x + y) = 7 × 4 = 28.'
        },
        {
          enunciado: 'Fatore reorganizando os termos: <strong><span class="m-var">ac</span> − 2<span class="m-var">bd</span> − 2<span class="m-var">ad</span> + <span class="m-var">bc</span></strong>:',
          opcoes: ['(<span class="m-var">c</span> − 2<span class="m-var">d</span>)(<span class="m-var">a</span> + <span class="m-var">b</span>)', '(<span class="m-var">c</span> + 2<span class="m-var">d</span>)(<span class="m-var">a</span> − <span class="m-var">b</span>)', '(<span class="m-var">a</span> − 2<span class="m-var">d</span>)(<span class="m-var">c</span> + <span class="m-var">b</span>)', '(<span class="m-var">c</span> − 2<span class="m-var">d</span>)(<span class="m-var">a</span> − <span class="m-var">b</span>)'],
          correta: 0,
          explicacao: 'a(c − 2d) + b(c − 2d) = (c − 2d)(a + b).'
        },
        {
          enunciado: 'Fatore completamente: <strong>2<span class="m-var">x</span><sup>3</sup> − 8<span class="m-var">x</span></strong>:',
          opcoes: ['2<span class="m-var">x</span>(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> − 2)', '2<span class="m-var">x</span>(<span class="m-var">x</span><sup>2</sup> − 4)', '2(<span class="m-var">x</span><sup>3</sup> − 4<span class="m-var">x</span>)', '2<span class="m-var">x</span>(<span class="m-var">x</span> − 2)<sup>2</sup>'],
          correta: 0,
          explicacao: '2x(x<sup>2</sup> − 4) = 2x(x + 2)(x − 2).'
        },
        {
          enunciado: 'Calcule rapidamente fatorando o fator comum: <strong>37 × 64 + 37 × 36</strong>:',
          opcoes: ['3 700', '3 600', '3 764', '3 736'],
          correta: 0,
          explicacao: '37 · (64 + 36) = 37 × 100 = 3 700.'
        },
        {
          enunciado: 'Fatore: <strong><span class="m-var">a</span>(<span class="m-var">x</span> − 1) + <span class="m-var">b</span>(1 − <span class="m-var">x</span>)</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 1)(<span class="m-var">a</span> − <span class="m-var">b</span>)', '(<span class="m-var">x</span> − 1)(<span class="m-var">a</span> + <span class="m-var">b</span>)', '(1 − <span class="m-var">x</span>)(<span class="m-var">a</span> + <span class="m-var">b</span>)', '(<span class="m-var">x</span> + 1)(<span class="m-var">a</span> − <span class="m-var">b</span>)'],
          correta: 0,
          explicacao: 'Como (1 − x) = −(x − 1), temos a(x − 1) − b(x − 1) = (x − 1)(a − b).'
        }
      ]
    };

    function renderModo3() {
      if (!desafioMontado && window.CMAT_DESAFIO) {
        desafioMontado = true;
        window.CMAT_DESAFIO.montar({
          containerId: 'fc-desafio-box',
          top5ContainerId: 'fc-top5-box',
          idAtividade: 'lab-mod-63-64-fator-comum',
          titulo: 'Desafio: Fator Comum e Agrupamento',
          tituloTop5: 'Desafio de Fatoração (Mód. 63–64)',
          banco: BANCO_FATOR_COMUM,
          tema: 'claro'
        });
      }
      renderModo1();
    }

    /* =====================================================================
       CONTROLE DE ESTAÇÕES E EVENTOS
       ===================================================================== */
    var estacaoAtual = 'm1';

    function trocarEstacao(nova) {
      estacaoAtual = nova;
      btnsEstacao.forEach(function (b) {
        b.classList.toggle('ativo', b.getAttribute('data-estacao') === nova);
      });
      if (painelM1) painelM1.style.display = nova === 'm1' ? 'block' : 'none';
      if (painelM2) painelM2.style.display = nova === 'm2' ? 'block' : 'none';
      if (painelM3) painelM3.style.display = nova === 'm3' ? 'block' : 'none';

      if (nova === 'm1') renderModo1();
      else if (nova === 'm2') renderModo2();
      else renderModo3();
    }

    btnsEstacao.forEach(function (btn) {
      btn.addEventListener('click', function () {
        trocarEstacao(btn.getAttribute('data-estacao') || 'm1');
      });
    });

    // Eventos Modo 1
    function onAlterarTermoM1() {
      m1.c1 = parseInt(rngC1.value, 10);
      m1.c2 = parseInt(rngC2.value, 10);
      m1.x1 = parseInt(rngX1.value, 10);
      m1.x2 = parseInt(rngX2.value, 10);
      m1.y1 = parseInt(rngY1.value, 10);
      m1.y2 = parseInt(rngY2.value, 10);
      atualizarSeletoresM1(true);
      renderModo1();
    }

    [rngC1, rngC2, rngX1, rngX2, rngY1, rngY2].forEach(function (el) {
      if (el) el.addEventListener('input', onAlterarTermoM1);
    });

    if (btnSinal2) {
      btnSinal2.addEventListener('click', function () {
        m1.sinal2 = -m1.sinal2;
        renderModo1();
      });
    }
    if (selFatorNum) {
      selFatorNum.addEventListener('change', function () {
        m1.fatorNumEscolhido = parseInt(selFatorNum.value, 10);
        renderModo1();
      });
    }
    if (selFatorX) {
      selFatorX.addEventListener('change', function () {
        m1.fatorXEscolhido = parseInt(selFatorX.value, 10);
        renderModo1();
      });
    }
    if (selFatorY) {
      selFatorY.addEventListener('change', function () {
        m1.fatorYEscolhido = parseInt(selFatorY.value, 10);
        renderModo1();
      });
    }
    if (btnAutoMdc) {
      btnAutoMdc.addEventListener('click', function () {
        atualizarSeletoresM1(true);
        renderModo1();
      });
    }

    btnsM1Atalho.forEach(function (btn) {
      btn.addEventListener('click', function () {
        m1.c1 = parseInt(btn.getAttribute('data-c1'), 10);
        m1.c2 = parseInt(btn.getAttribute('data-c2'), 10);
        m1.x1 = parseInt(btn.getAttribute('data-x1'), 10);
        m1.x2 = parseInt(btn.getAttribute('data-x2'), 10);
        m1.y1 = parseInt(btn.getAttribute('data-y1'), 10);
        m1.y2 = parseInt(btn.getAttribute('data-y2'), 10);
        m1.sinal2 = parseInt(btn.getAttribute('data-s2'), 10);
        if (rngC1) rngC1.value = String(m1.c1);
        if (rngC2) rngC2.value = String(m1.c2);
        if (rngX1) rngX1.value = String(m1.x1);
        if (rngX2) rngX2.value = String(m1.x2);
        if (rngY1) rngY1.value = String(m1.y1);
        if (rngY2) rngY2.value = String(m1.y2);
        atualizarSeletoresM1(true);
        renderModo1();
      });
    });

    // Eventos Modo 2
    btnsM2Caso.forEach(function (btn) {
      btn.addEventListener('click', function () {
        m2.casoIdx = parseInt(btn.getAttribute('data-idx'), 10) || 0;
        m2.etapa = 0;
        m2.ajustouSinal = true;
        if (rngM2Etapa) rngM2Etapa.value = '0';
        if (chkM2Sinal) chkM2Sinal.checked = true;
        btnsM2Caso.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        renderModo2();
      });
    });

    btnsM2Ordem.forEach(function (btn) {
      btn.addEventListener('click', function () {
        m2.ordem = btn.getAttribute('data-ordem') || 'A';
        btnsM2Ordem.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        renderModo2();
      });
    });

    if (rngM2Etapa) {
      rngM2Etapa.addEventListener('input', function () {
        m2.etapa = parseInt(rngM2Etapa.value, 10);
        renderModo2();
      });
    }
    if (chkM2Sinal) {
      chkM2Sinal.addEventListener('change', function () {
        m2.ajustouSinal = chkM2Sinal.checked;
        renderModo2();
      });
    }

    atualizarSeletoresM1(true);
    trocarEstacao('m1');
    window.CMAT_LAB_FATOR_COMUM = { BANCO_FATOR_COMUM: BANCO_FATOR_COMUM };
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
