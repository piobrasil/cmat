/* =========================================================================
   CMAT — Lab Gráfico CMAT (Interface do Caderno de Resolução Algébrica)
   100% offline • Padrão IIFE (compatível com file://, HTTP e PWA)
   ========================================================================= */
(function (global) {
  'use strict';

  var CAS_LABELS = {
    solve: 'Equação 1º/2º grau',
    sys2: 'Sistema linear 2×2',
    sysn: 'Sistema linear 3×3+',
    expand: 'Expansão / Simplificação',
    factor: 'Fatoração',
    ineq: 'Inequação (varal de sinais)',
    explog: 'Exponencial / Logaritmo',
    matrix: 'Matriz & Determinante',
    algfrac: 'Fração Algébrica',
    deriv: 'Derivada simbólica'
  };

  var TEMPLATE_SYS2 = '2x + y = 7\nx - y = 2';
  var TEMPLATE_SYS3 = 'x + y + z = 6\n2x - y + z = 3\nx + 2y - z = 2';
  var TEMPLATE_INEQ = 'x^2 - 5x + 6 <= 0';
  var TEMPLATE_EXPLOG = 'log_2(x - 1) = 3';
  var TEMPLATE_MATRIX = '1 2 3\n0 1 4\n5 6 0';
  var TEMPLATE_ALGFRAC = '(x^2 - 9)/(x - 3)';

  function copyTextSafe(txt, toast) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(txt).then(function () {
        if (toast) toast('Copiado para a área de transferência!');
      }).catch(function () {
        fallbackCopy(txt, toast);
      });
      return;
    }
    fallbackCopy(txt, toast);
  }

  function fallbackCopy(txt, toast) {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); if (toast) toast('Copiado para a área de transferência!'); } catch (_) {}
    document.body.removeChild(ta);
  }

  function latexToReadable(tex) {
    return String(tex || '')
      .replace(/\\left|\\right/g, '')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1/$2)')
      .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
      .replace(/\\cdot/g, '·')
      .replace(/\\times/g, '×')
      .replace(/\\pm/g, '±')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\implies|\\Longrightarrow/g, '⇒')
      .replace(/\\leftrightarrow/g, '↔')
      .replace(/\\leftarrow/g, '←')
      .replace(/\\checkmark/g, '✓')
      .replace(/\\varnothing/g, '∅')
      .replace(/\\mathbb\{R\}/g, 'ℝ')
      .replace(/\\nexists/g, '∄')
      .replace(/\\in/g, '∈')
      .replace(/\\approx/g, '≈')
      .replace(/\\text\{([^{}]*)\}/g, '$1')
      .replace(/\\begin\{cases\}|\\end\{cases\}|\\begin\{aligned\}|\\end\{aligned\}/g, '')
      .replace(/\\begin\{array\}\{[^}]*\}|\\end\{array\}/g, '')
      .replace(/\\\\/g, ' ; ')
      .replace(/\\quad|\\qquad|\\;/g, ' ')
      .replace(/\{,\}/g, ',')
      .replace(/\\\{/g, '{').replace(/\\\}/g, '}')
      .replace(/\^\{([^{}]+)\}/g, '^$1')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function sanitizePastedMath(txt) {
    var s = String(txt || '');
    // Converte sobrescritos Unicode (x², x³, etc.) para ^n
    var supMap = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (m) {
      var out = '';
      for (var i = 0; i < m.length; i++) out += (supMap[m[i]] || m[i]);
      return '^' + out;
    });
    // Converte LaTeX e símbolos Unicode comuns para notação do parser
    s = s
      .replace(/\\left|\\right/g, '')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
      .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
      .replace(/\\cdot|·/g, '*')
      .replace(/\\times|×/g, '*')
      .replace(/\\div|÷/g, '/')
      .replace(/[−–—]/g, '-')
      .replace(/\{,\}/g, '.')
      .replace(/\^\{([^{}]+)\}/g, '^($1)')
      .replace(/\\\{/g, '(').replace(/\\\}/g, ')')
      .replace(/√\(([^)]+)\)/g, 'sqrt($1)');

    // Se o usuário copiou um pedaço de KaTeX quebrado em linhas de 1–2 chars (ex.: "x\n2\n+\n6\nx\n+\n9"),
    // junta tudo em uma única linha limpa (preserva quebras reais de sistemas com "=")
    var rawLines = s.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var looksBrokenKatex = rawLines.length >= 3 && rawLines.some(function (l) { return l.length <= 2 && l.indexOf('=') === -1; });
    if (looksBrokenKatex) {
      s = rawLines.join(' ');
      // Corrige expoente separado por espaço após variável (ex.: "x 2 + 6 x" -> "x^2 + 6x") somente se não houver "="
      if (s.indexOf('=') === -1) {
        s = s.replace(/\s+/g, '');
        s = s.replace(/([a-zA-Z\)])([2-9])(?=[+\-*/\)]|$)/g, '$1^$2');
      }
    }
    return s.replace(/([+\-*/=])/g, ' $1 ').replace(/[ \t]+/g, ' ').replace(/[ \t]*\n[ \t]*/g, '\n').trim();
  }

  function latexToCopyableExpr(tex) {
    return String(tex || '')
      .replace(/\\left|\\right/g, '')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
      .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
      .replace(/\\cdot|\\times/g, '*')
      .replace(/\\quad|\\qquad|\\;/g, ' ')
      .replace(/\{,\}/g, '.')
      .replace(/\^\{([^{}]+)\}/g, '^$1')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildCardCopyText(card, asLatex) {
    var lines = [(CAS_LABELS[card.op] || 'Resolução') + ': ' + card.raw.replace(/\n+/g, ' | ')];
    if (card.stepDetails && card.stepDetails.length) {
      card.stepDetails.forEach(function (st, idx) {
        var prefix = (idx + 1) + '. ' + (st.final ? '★ ' : '') + (st.label || 'Passo') + ': ';
        lines.push(prefix + (asLatex ? st.tex : latexToReadable(st.tex)));
      });
    } else if (card.steps && card.steps.length) {
      card.steps.forEach(function (t, idx) {
        lines.push((idx + 1) + '. ' + (asLatex ? t : latexToReadable(t)));
      });
    }
    return lines.join('\n');
  }

  function mount(api) {
    var CAS = api.CAS;
    var casInp = document.getElementById('lg-cas-inp');
    var casNotebook = document.getElementById('lg-cas-notebook');
    var casCards = [];

    var autoResizeInp = function (minRows) {
      if (!casInp) return;
      var lineCount = (casInp.value.match(/\n/g) || []).length + 1;
      var targetRows = Math.max(minRows || 1, Math.min(8, lineCount));
      casInp.rows = targetRows;
      casInp.style.height = 'auto';
      var minH = targetRows >= 3 ? 108 : (targetRows === 2 ? 74 : 44);
      casInp.style.height = Math.max(minH, casInp.scrollHeight + 2) + 'px';
    };

    var renderCasNotebook = function () {
      if (!casNotebook) return;
      casNotebook.innerHTML = '';
      if (!casCards.length) {
        casNotebook.innerHTML = '<div class="lg-empty-hint" style="padding:1.5rem;">Digite uma expressão ou sistema (uma equação por linha) e escolha a operação acima.<br />Você também pode abrir <strong>Exemplos</strong> ao lado do título para testar casos prontos!</div>';
        return;
      }
      casCards.forEach(function (c) {
        var card = document.createElement('article');
        card.className = 'lg-cas-card';

        var head = document.createElement('div');
        head.className = 'lg-cas-card-head';
        var tag = document.createElement('span');
        tag.className = 'lg-cas-card-tag';
        tag.textContent = CAS_LABELS[c.op] || 'Álgebra';
        var inpTxt = document.createElement('span');
        inpTxt.className = 'lg-cas-card-input';
        inpTxt.textContent = c.raw.replace(/\n+/g, '  |  ');
        var del = document.createElement('button');
        del.type = 'button'; del.className = 'lg-mini-btn del'; del.textContent = '✕';
        del.addEventListener('click', function () {
          casCards = casCards.filter(function (x) { return x.id !== c.id; });
          renderCasNotebook();
        });
        var leftH = document.createElement('div');
        leftH.style.cssText = 'display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;';
        leftH.appendChild(tag); leftH.appendChild(inpTxt);
        var rightH = document.createElement('div');
        rightH.style.cssText = 'display:flex;align-items:center;gap:0.28rem;';
        if (c.ok) {
          var cpBtn = document.createElement('button');
          cpBtn.type = 'button'; cpBtn.className = 'lg-extra-chip';
          cpBtn.title = 'Copiar resolução passo a passo como texto';
          cpBtn.textContent = 'Copiar';
          cpBtn.addEventListener('click', function () {
            copyTextSafe(buildCardCopyText(c, false), api.toast);
          });
          var cpTexBtn = document.createElement('button');
          cpTexBtn.type = 'button'; cpTexBtn.className = 'lg-extra-chip';
          cpTexBtn.title = 'Copiar resolução em código LaTeX';
          cpTexBtn.textContent = 'LaTeX';
          cpTexBtn.addEventListener('click', function () {
            copyTextSafe(buildCardCopyText(c, true), api.toast);
          });
          rightH.appendChild(cpBtn);
          rightH.appendChild(cpTexBtn);
        }
        rightH.appendChild(del);
        head.appendChild(leftH); head.appendChild(rightH);
        card.appendChild(head);

        var stepsDiv = document.createElement('div');
        stepsDiv.className = 'lg-cas-steps';
        if (c.ok) {
          if (c.stepDetails && c.stepDetails.length) {
            c.stepDetails.forEach(function (st, idx) {
              var row = document.createElement('div');
              row.className = 'lg-cas-step-row' + (st.final ? ' is-final' : '');
              var lbl = document.createElement('span');
              lbl.className = 'lg-cas-step-lbl';
              lbl.textContent = (idx + 1) + '. ' + (st.final ? '★ ' : '') + (st.label || 'Passo');
              var mathBox = document.createElement('div');
              mathBox.className = 'lg-cas-step-math';
              mathBox.dataset.plainMath = latexToReadable(st.tex);
              mathBox.addEventListener('copy', function (ev) {
                var sel = window.getSelection ? window.getSelection().toString().trim() : '';
                if (!sel) return;
                // Evita duplicação MathML+HTML e quebras verticais ao copiar fórmulas KaTeX!
                var cleaned = sanitizePastedMath(sel);
                if (sel.indexOf('\n') !== -1 || cleaned !== sel) {
                  ev.preventDefault();
                  ev.clipboardData.setData('text/plain', mathBox.dataset.plainMath || cleaned);
                  if (api.toast) api.toast('Expressão limpa copiada!');
                }
              });
              api.renderTex(mathBox, st.tex);
              row.appendChild(lbl);
              row.appendChild(mathBox);
              stepsDiv.appendChild(row);
            });
          } else {
            c.steps.forEach(function (ln) {
              var d = document.createElement('div');
              api.renderTex(d, ln);
              stepsDiv.appendChild(d);
            });
          }
        } else {
          var er = document.createElement('div');
          er.style.color = '#dc2626';
          er.style.fontSize = '0.9rem';
          er.textContent = c.note;
          stepsDiv.appendChild(er);
        }
        card.appendChild(stepsDiv);

        var foot = document.createElement('div');
        foot.className = 'lg-cas-card-foot';
        var leftFoot = document.createElement('div');
        leftFoot.style.cssText = 'display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;';
        var nt = document.createElement('span');
        nt.textContent = c.ok ? (c.note || 'Concluído') : '';
        leftFoot.appendChild(nt);

        if (c.ok && c.op === 'sys2' && c.sysMethod) {
          var mRow = document.createElement('div');
          mRow.className = 'lg-cas-method-row';
          [{ id: 'sub', lbl: 'Substituição' }, { id: 'add', lbl: 'Adição' }].forEach(function (mm) {
            var mb = document.createElement('button');
            mb.type = 'button';
            mb.className = 'lg-extra-chip' + (c.sysMethod === mm.id ? ' ativo' : '');
            mb.textContent = mm.lbl;
            mb.addEventListener('click', function () {
              var upd = CAS.solveSystem2x2(c.raw, mm.id);
              if (upd && upd.ok) {
                c.sysMethod = upd.sysMethod;
                c.steps = upd.steps;
                c.stepDetails = upd.stepDetails;
                c.note = upd.note;
                renderCasNotebook();
              }
            });
            mRow.appendChild(mb);
          });
          leftFoot.appendChild(mRow);
        }
        foot.appendChild(leftFoot);

        var rightFoot = document.createElement('div');
        rightFoot.style.cssText = 'display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;';
        if (c.ok && (c.op === 'expand' || c.op === 'factor') && c.stepDetails && c.stepDetails.length) {
          var finalStep = c.stepDetails[c.stepDetails.length - 1];
          var exprBack = latexToCopyableExpr(finalStep.tex);
          if (exprBack) {
            var useBtn = document.createElement('button');
            useBtn.type = 'button';
            useBtn.className = 'lg-extra-chip';
            useBtn.title = 'Colocar este resultado na caixa de entrada para testar outra operação';
            useBtn.textContent = 'Usar resultado ↑';
            useBtn.addEventListener('click', function () {
              casInp.value = exprBack;
              autoResizeInp(1);
              casInp.focus();
              casInp.scrollIntoView({ behavior: 'smooth', block: 'center' });
              api.toast('Resultado inserido na caixa! Escolha a próxima operação.');
            });
            rightFoot.appendChild(useBtn);
          }
        }
        var hasPlots = c.ok && ((c.plotExprs && c.plotExprs.length) || c.plotExpr);
        if (hasPlots) {
          var pb = document.createElement('button');
          pb.type = 'button';
          pb.className = 'lg-extra-chip';
          pb.textContent = (c.plotExprs && c.plotExprs.length > 1) ? 'Ver retas no 2D →' : 'Ver no gráfico 2D →';
          pb.addEventListener('click', function () {
            api.setMode('2d');
            if (c.plotExprs && c.plotExprs.length) {
              c.plotExprs.forEach(function (pe) { api.addExpression(pe); });
              api.toast('Retas do sistema plotadas no plano 2D!');
            } else {
              api.addExpression(c.plotExpr);
              api.toast('Plotado no plano 2D!');
            }
          });
          rightFoot.appendChild(pb);
        }
        foot.appendChild(rightFoot);
        card.appendChild(foot);
        casNotebook.appendChild(card);
      });
    };

    var runCas = function (op, customInput) {
      if (customInput !== undefined) {
        casInp.value = customInput;
        autoResizeInp(1);
      }
      var raw = casInp.value.trim();
      if (!CAS) return;
      if (api.getState().mode !== 'alg') api.setMode('alg');

      // Se clicar em Sistema 2x2 / 3x3+ / novos recursos com campo vazio, expande e preenche modelo editável!
      if (!raw && (op === 'sys2' || op === 'sysn' || op === 'ineq' || op === 'explog' || op === 'matrix' || op === 'algfrac')) {
        var tplMap = {
          sys2: { txt: TEMPLATE_SYS2, rows: 2 },
          sysn: { txt: TEMPLATE_SYS3, rows: 3 },
          ineq: { txt: TEMPLATE_INEQ, rows: 1 },
          explog: { txt: TEMPLATE_EXPLOG, rows: 1 },
          matrix: { txt: TEMPLATE_MATRIX, rows: 3 },
          algfrac: { txt: TEMPLATE_ALGFRAC, rows: 1 }
        };
        var tpl = tplMap[op];
        casInp.value = tpl.txt;
        autoResizeInp(tpl.rows);
        casInp.focus();
        api.toast('Modelo inserido — edite e clique novamente!');
        return;
      }
      if (!raw) return;

      var effOp = op;
      var lineCnt = raw.split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean).length;
      if (effOp === 'sys2' || effOp === 'sysn' || effOp === 'solve') {
        if (lineCnt >= 3) effOp = 'sysn';
        else if (lineCnt === 2) effOp = 'sys2';
        else if (effOp === 'sys2' || effOp === 'sysn') {
          autoResizeInp(effOp === 'sys2' ? 2 : 3);
          api.toast('Digite 1 equação por linha (ou separe com ";")');
          return;
        }
      }

      var res;
      if (effOp === 'expand') res = CAS.expandExpression(raw);
      else if (effOp === 'factor') res = CAS.factorPolynomial(raw);
      else if (effOp === 'solve') res = CAS.solveEquation(raw);
      else if (effOp === 'sys2') res = CAS.solveSystem2x2(raw, 'auto');
      else if (effOp === 'sysn') res = CAS.solveSystemN(raw);
      else if (effOp === 'ineq') res = CAS.solveInequality(raw);
      else if (effOp === 'explog') res = CAS.solveExpLog(raw);
      else if (effOp === 'matrix') res = CAS.solveMatrix(raw);
      else if (effOp === 'algfrac') res = CAS.simplifyAlgFraction(raw);
      else if (effOp === 'deriv') res = CAS.symbolicDerivative(raw);
      if (!res) return;

      casCards.unshift({
        id: api.uid('cas'),
        op: effOp,
        raw: raw,
        ok: !!res.ok,
        sysMethod: res.ok && res.sysMethod ? res.sysMethod : null,
        steps: res.ok ? (res.steps || [res.latex]) : [],
        stepDetails: res.ok && res.stepDetails ? res.stepDetails : null,
        note: res.ok ? (res.note || 'Concluído') : res.error,
        plotExpr: res.ok ? (res.plotExpr || ((effOp === 'sys2' || effOp === 'sysn') ? '' : ('y = ' + raw))) : '',
        plotExprs: res.ok && res.plotExprs ? res.plotExprs : null
      });
      if (casCards.length > 15) casCards.pop();
      renderCasNotebook();
    };

    document.querySelectorAll('[data-open-cas]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (api.getState().mode !== 'alg') api.setMode('alg');
        var op = b.dataset.openCas;
        if (op === 'sys2') autoResizeInp(2);
        else if (op === 'sysn') autoResizeInp(3);
        setTimeout(function () { casInp.focus(); }, 0);
        if (casInp.value.trim()) runCas(op);
      });
    });
    document.querySelectorAll('[data-cas]').forEach(function (b) {
      b.addEventListener('click', function () {
        var op = b.dataset.cas;
        if (op === 'sys2') autoResizeInp(2);
        else if (op === 'sysn') autoResizeInp(3);
        runCas(op);
      });
    });
    document.getElementById('lg-cas-clear').addEventListener('click', function () {
      casCards = [];
      casInp.value = '';
      autoResizeInp(1);
      renderCasNotebook();
    });
    document.getElementById('lg-alg-back-2d').addEventListener('click', function () {
      api.setMode('2d');
    });
    var algExBtn = document.getElementById('lg-alg-presets');
    if (algExBtn && typeof api.openAlgebraPresets === 'function') {
      algExBtn.addEventListener('click', api.openAlgebraPresets);
    }

    casInp.addEventListener('input', function () { autoResizeInp(1); });
    casInp.addEventListener('paste', function (ev) {
      var clip = (ev.clipboardData || window.clipboardData);
      if (!clip) return;
      var rawPaste = clip.getData('text/plain');
      if (!rawPaste) return;
      // Sanitiza se contiver símbolos Unicode, LaTeX ou quebras verticais típicas do KaTeX
      if (/[⁰¹²³⁴⁵⁶⁷⁸⁹−–—·×÷\\]|√\(/.test(rawPaste) || (rawPaste.split(/\r?\n/).filter(function (l) { return l.trim().length > 0 && l.trim().length <= 2; }).length >= 2)) {
        ev.preventDefault();
        var clean = sanitizePastedMath(rawPaste);
        var s = casInp.selectionStart || 0;
        var e = casInp.selectionEnd || 0;
        casInp.value = casInp.value.slice(0, s) + clean + casInp.value.slice(e);
        var np = s + clean.length;
        casInp.setSelectionRange(np, np);
        autoResizeInp(1);
        api.toast('Texto colado e formatado automaticamente!');
      }
    });
    casInp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        var hasMulti = casInp.value.indexOf('\n') !== -1 || casInp.rows >= 2;
        if (ev.ctrlKey || ev.metaKey || !hasMulti) {
          ev.preventDefault();
          var v = casInp.value;
          var cnt = v.split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean).length;
          runCas(cnt >= 3 ? 'sysn' : (cnt === 2 ? 'sys2' : (v.indexOf('=') !== -1 ? 'solve' : 'expand')));
        }
      }
    });

    autoResizeInp(1);
    return { runCas: runCas, renderCasNotebook: renderCasNotebook };
  }

  global.CMAT_LAB_CAS_UI = { mount: mount };
})(window);
