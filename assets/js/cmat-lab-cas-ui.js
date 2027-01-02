/* =========================================================================
   CMAT — Lab Gráfico CMAT (Studio de Resolução Algébrica — UX Redesenhada)
   100% offline • Padrão IIFE (compatível com file://, HTTP e PWA)
   - Auto-detecção inteligente de operação + prévia KaTeX ao vivo
   - Timeline numerada passo a passo + Banner celebratório de resposta final
   - Modo Desafio (estudo ativo: revela 1 passo por vez ou confere resposta!)
   - Regra de Cramer + Substituição + Adição em sistemas 2×2
   ========================================================================= */
(function (global) {
  'use strict';

  var CAS_META = {
    solve:   { label: 'Equação 1º/2º',      color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' },
    ineq:    { label: 'Inequação',          color: '#b45309', bg: '#fffbeb', border: '#fde68a' },
    explog:  { label: 'Exp / Log',          color: '#047857', bg: '#ecfdf5', border: '#a7f3d0' },
    factor:  { label: 'Fatoração',          color: '#6d28d9', bg: '#f5f3ff', border: '#ddd6fe' },
    expand:  { label: 'Expansão',           color: '#7c3aed', bg: '#faf5ff', border: '#e9d5ff' },
    algfrac: { label: 'Fração Algébrica',   color: '#0e7490', bg: '#ecfeff', border: '#a5f3fc' },
    deriv:   { label: 'Derivada',           color: '#4338ca', bg: '#eef2ff', border: '#c7d2fe' },
    sys2:    { label: 'Sistema 2×2',        color: '#be123c', bg: '#fff1f2', border: '#fecdd3' },
    sysn:    { label: 'Sistema 3×3+',       color: '#9f1239', bg: '#fff1f2', border: '#fecdd3' },
    matrix:  { label: 'Matriz / Det',       color: '#0f766e', bg: '#f0fdfa', border: '#99f6e4' },
    matop:   { label: 'Operação Matricial', color: '#0f766e', bg: '#f0fdfa', border: '#99f6e4' }
  };

  var TEMPLATES = {
    sys2:    { txt: '2x + y = 7\nx - y = 2', rows: 2 },
    sysn:    { txt: 'x + y + z = 6\n2x - y + z = 3\nx + 2y - z = 2', rows: 3 },
    ineq:    { txt: 'x^2 - 5x + 6 <= 0', rows: 1 },
    explog:  { txt: 'log_2(x - 1) = 3', rows: 1 },
    matrix:  { txt: '1 2 3\n0 1 4\n5 6 0', rows: 3 },
    matop:   { txt: '1 2; 3 4  *  2 0; 1 2', rows: 1 },
    algfrac: { txt: '(x^2 - 9)/(x - 3)', rows: 1 }
  };

  var STARTERS = [
    { op: 'solve',   title: 'Bhaskara completa',     expr: '2x^2 - 4x - 6 = 0',               hint: '1º / 2º grau' },
    { op: 'ineq',    title: 'Inequação + Varal',     expr: 'x^2 - 5x + 6 <= 0',               hint: 'Estudo do sinal' },
    { op: 'explog',  title: 'Logaritmo com CE',      expr: 'log_2(x - 1) = 3',                hint: 'Condição de existência' },
    { op: 'algfrac', title: 'Soma de frações alg.',  expr: '1/(x - 1) + 2/(x + 1)',           hint: 'MMC simbólico' },
    { op: 'sys2',    title: 'Sistema 2×2 (Cramer)',  expr: '2x + y = 7\nx - y = 2',           hint: '3 métodos!' },
    { op: 'matrix',  title: 'Regra de Sarrus 3×3',   expr: '1 2 3\n0 1 4\n5 6 0',             hint: 'det + inversa A⁻¹' },
    { op: 'factor',  title: 'Briôt-Ruffini grau 3',  expr: 'x^3 - 6x^2 + 11x - 6',            hint: 'Raízes racionais' },
    { op: 'matop',   title: 'Produto de matrizes',   expr: '1 2; 3 4  *  2 0; 1 2',           hint: 'A · B passo a passo' }
  ];

  function detectCasOp(raw) {
    var s = String(raw || '').trim();
    if (!s) return null;
    var lines = s.split(/[;\n|]+/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (/(<=|>=|≤|≥|<|>)/.test(s)) return 'ineq';
    if (/\s[+\-*]\s/.test(s) && s.indexOf(';') !== -1 && s.indexOf('=') === -1) return 'matop';
    if (lines.length >= 2 && lines.every(function (l) { return /^[0-9.\-\/\s,]+$/.test(l) && l.indexOf('=') === -1; })) return 'matrix';
    if (lines.length >= 3 && s.indexOf('=') !== -1) return 'sysn';
    if (lines.length === 2 && s.indexOf('=') !== -1) return 'sys2';
    if (/(log(?:_[0-9.]+)?|ln)\s*\(|\^/.test(s) && s.indexOf('=') !== -1 && !/x\^2|x\^3/.test(s.replace(/\s+/g, ''))) return 'explog';
    if (s.indexOf('/') !== -1 && /[xX]/.test(s) && s.indexOf('=') === -1) return 'algfrac';
    if (s.indexOf('=') !== -1) return 'solve';
    if (/\([^)]*\)\s*(\^|\*|\()/.test(s)) return 'expand';
    return 'factor';
  }

  function rawToPreviewTex(raw) {
    var s = String(raw || '').trim();
    if (!s || s.indexOf('\n') !== -1 || s.indexOf(';') !== -1) return '';
    return s
      .replace(/<=/g, ' \\le ').replace(/>=/g, ' \\ge ')
      .replace(/≤/g, ' \\le ').replace(/≥/g, ' \\ge ')
      .replace(/log_([0-9.]+)/gi, '\\log_{$1}')
      .replace(/\bln\b/gi, '\\ln')
      .replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
      .replace(/\*/g, ' \\cdot ');
  }

  function copyTextSafe(txt, toast) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(txt).then(function () {
        if (toast) toast('Copiado!');
      }).catch(function () { fallbackCopy(txt, toast); });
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
    try { document.execCommand('copy'); if (toast) toast('Copiado!'); } catch (_) {}
    document.body.removeChild(ta);
  }

  function latexToReadable(tex) {
    return String(tex || '')
      .replace(/\\left|\\right/g, '')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1/$2)')
      .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
      .replace(/\\cdot/g, '·').replace(/\\times/g, '×').replace(/\\pm/g, '±')
      .replace(/\\Delta/g, 'Δ').replace(/\\implies|\\Longrightarrow/g, '⇒')
      .replace(/\\le/g, '≤').replace(/\\ge/g, '≥').replace(/\\ne/g, '≠')
      .replace(/\\varnothing/g, '∅').replace(/\\mathbb\{R\}/g, 'ℝ')
      .replace(/\\nexists/g, '∄').replace(/\\in/g, '∈').replace(/\\approx/g, '≈')
      .replace(/\\text\{([^{}]*)\}/g, '$1')
      .replace(/\\begin\{[a-z]+\}(?:\{[^}]*\})?|\\end\{[a-z]+\}/g, '')
      .replace(/\\\\/g, ' ; ').replace(/\\quad|\\qquad|\\;/g, ' ')
      .replace(/\{,\}/g, ',').replace(/\\\{/g, '{').replace(/\\\}/g, '}')
      .replace(/\^\{([^{}]+)\}/g, '^$1').replace(/\s+/g, ' ').trim();
  }

  function sanitizePastedMath(txt) {
    var s = String(txt || '');
    var supMap = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function (m) {
      var out = '';
      for (var i = 0; i < m.length; i++) out += (supMap[m[i]] || m[i]);
      return '^' + out;
    });
    s = s
      .replace(/\\left|\\right/g, '')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
      .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
      .replace(/\\cdot|·/g, '*').replace(/\\times|×/g, '*').replace(/\\div|÷/g, '/')
      .replace(/[−–—]/g, '-').replace(/\{,\}/g, '.').replace(/\^\{([^{}]+)\}/g, '^($1)')
      .replace(/\\\{/g, '(').replace(/\\\}/g, ')').replace(/√\(([^)]+)\)/g, 'sqrt($1)');
    var rawLines = s.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var looksBroken = rawLines.length >= 3 && rawLines.some(function (l) { return l.length <= 2 && l.indexOf('=') === -1; });
    if (looksBroken) {
      s = rawLines.join(' ');
      if (s.indexOf('=') === -1) {
        s = s.replace(/\s+/g, '').replace(/([a-zA-Z\)])([2-9])(?=[+\-*/\)]|$)/g, '$1^$2');
      }
    }
    return s.replace(/([+\-*/=])/g, ' $1 ').replace(/[ \t]+/g, ' ').replace(/[ \t]*\n[ \t]*/g, '\n').trim();
  }

  function latexToCopyableExpr(tex) {
    return String(tex || '')
      .replace(/\\left|\\right/g, '')
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
      .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
      .replace(/\\cdot|\\times/g, '*').replace(/\\quad|\\qquad|\\;/g, ' ')
      .replace(/\{,\}/g, '.').replace(/\^\{([^{}]+)\}/g, '^$1').replace(/\s+/g, ' ').trim();
  }

  function buildCardCopyText(card, asLatex) {
    var meta = CAS_META[card.op] || { label: 'Resolução' };
    var lines = [meta.label + ': ' + card.raw.replace(/\n+/g, ' | ')];
    var arr = card.stepDetails && card.stepDetails.length ? card.stepDetails : (card.steps || []).map(function (t) { return { label: 'Passo', tex: t }; });
    arr.forEach(function (st, idx) {
      lines.push((idx + 1) + '. ' + (st.final ? '★ ' : '') + (st.label || 'Passo') + ': ' + (asLatex ? st.tex : latexToReadable(st.tex)));
    });
    return lines.join('\n');
  }

  function normAnswerCmp(s) {
    return String(s || '').toLowerCase()
      .replace(/\s+/g, '').replace(/,/g, '.').replace(/;/g, ',')
      .replace(/\\\{|\\\}|\{|\}|\[|\]|s=/gi, '').replace(/−/g, '-');
  }

  function mount(api) {
    var CAS = api.CAS;
    var casInp = document.getElementById('lg-cas-inp');
    var casNotebook = document.getElementById('lg-cas-notebook');
    var detectEl = document.getElementById('lg-cas-detect');
    var prevEl = document.getElementById('lg-cas-live-preview');
    var smartBtn = document.getElementById('lg-cas-smart-run');
    var casCards = [];

    var autoResizeInp = function (minRows) {
      if (!casInp) return;
      var lineCount = (casInp.value.match(/\n/g) || []).length + 1;
      var targetRows = Math.max(minRows || 1, Math.min(7, lineCount));
      casInp.rows = targetRows;
      casInp.style.height = 'auto';
      var minH = targetRows >= 3 ? 104 : (targetRows === 2 ? 74 : 48);
      casInp.style.height = Math.max(minH, casInp.scrollHeight + 2) + 'px';
    };

    var updateSmartBadge = function () {
      var raw = (casInp && casInp.value || '').trim();
      var det = detectCasOp(raw);
      if (detectEl) {
        if (!det) { detectEl.hidden = true; }
        else {
          var meta = CAS_META[det] || CAS_META.solve;
          detectEl.hidden = false;
          detectEl.textContent = '✨ ' + meta.label;
          detectEl.style.color = meta.color;
          detectEl.style.background = meta.bg;
          detectEl.style.borderColor = meta.border;
        }
      }
      if (prevEl) {
        var pt = rawToPreviewTex(raw);
        if (pt && global.katex) {
          try { api.renderTex(prevEl, pt); } catch (_) { prevEl.innerHTML = ''; }
        } else {
          prevEl.innerHTML = '';
        }
      }
    };

    var renderEmptyState = function () {
      var wrap = document.createElement('div');
      wrap.className = 'lg-cas-empty';
      wrap.innerHTML = '<div class="lg-cas-empty-title">Experimente resolver em 1 clique</div><p class="lg-cas-empty-sub">Escolha um ponto de partida ou digite sua própria expressão acima:</p>';
      var grid = document.createElement('div');
      grid.className = 'lg-cas-starters';
      STARTERS.forEach(function (st) {
        var meta = CAS_META[st.op] || CAS_META.solve;
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'lg-cas-starter';
        card.style.setProperty('--st-color', meta.color);
        card.style.setProperty('--st-bg', meta.bg);
        var b = document.createElement('span');
        b.className = 'lg-cas-starter-tag';
        b.textContent = st.hint;
        var t = document.createElement('strong');
        t.textContent = st.title;
        var e = document.createElement('code');
        e.textContent = st.expr.replace(/\n/g, ' ; ');
        card.appendChild(b); card.appendChild(t); card.appendChild(e);
        card.addEventListener('click', function () { runCas(st.op, st.expr); });
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      casNotebook.appendChild(wrap);
    };

    var renderCasNotebook = function () {
      if (!casNotebook) return;
      casNotebook.innerHTML = '';
      if (!casCards.length) { renderEmptyState(); return; }

      casCards.forEach(function (c) {
        var meta = CAS_META[c.op] || { label: 'Álgebra', color: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' };
        var card = document.createElement('article');
        card.className = 'lg-cas-card lg-cas-card-v2';
        card.style.setProperty('--cas-accent', meta.color);
        card.style.setProperty('--cas-soft', meta.bg);
        card.style.setProperty('--cas-border', meta.border);

        // Cabeçalho elegante
        var head = document.createElement('div');
        head.className = 'lg-cas-card-head';
        var leftH = document.createElement('div');
        leftH.className = 'lg-cas-head-left';
        var tag = document.createElement('span');
        tag.className = 'lg-cas-card-tag';
        tag.textContent = meta.label;
        var inpTxt = document.createElement('span');
        inpTxt.className = 'lg-cas-card-input';
        inpTxt.textContent = c.raw.replace(/\n+/g, '  |  ');
        leftH.appendChild(tag); leftH.appendChild(inpTxt);

        var rightH = document.createElement('div');
        rightH.className = 'lg-cas-head-acts';
        if (c.ok) {
          var chBtn = document.createElement('button');
          chBtn.type = 'button';
          chBtn.className = 'lg-cas-act' + (c.challenge ? ' ativo' : '');
          chBtn.title = 'Modo Desafio: esconde os passos para você praticar!';
          chBtn.textContent = c.challenge ? 'Ver tudo' : 'Desafio 🎯';
          chBtn.addEventListener('click', function () {
            c.challenge = !c.challenge;
            c.revealed = c.challenge ? 0 : 999;
            renderCasNotebook();
          });
          var cpBtn = document.createElement('button');
          cpBtn.type = 'button'; cpBtn.className = 'lg-cas-act'; cpBtn.textContent = 'Copiar';
          cpBtn.addEventListener('click', function () { copyTextSafe(buildCardCopyText(c, false), api.toast); });
          var cpTex = document.createElement('button');
          cpTex.type = 'button'; cpTex.className = 'lg-cas-act'; cpTex.textContent = 'LaTeX';
          cpTex.addEventListener('click', function () { copyTextSafe(buildCardCopyText(c, true), api.toast); });
          rightH.appendChild(chBtn); rightH.appendChild(cpBtn); rightH.appendChild(cpTex);
        }
        var del = document.createElement('button');
        del.type = 'button'; del.className = 'lg-mini-btn del'; del.textContent = '✕';
        del.addEventListener('click', function () {
          casCards = casCards.filter(function (x) { return x.id !== c.id; });
          renderCasNotebook();
        });
        rightH.appendChild(del);
        head.appendChild(leftH); head.appendChild(rightH);
        card.appendChild(head);

        if (!c.ok) {
          var er = document.createElement('div');
          er.className = 'lg-cas-error-box';
          er.textContent = c.note || 'Não foi possível interpretar esta expressão.';
          card.appendChild(er);
          casNotebook.appendChild(card);
          return;
        }

        var details = (c.stepDetails && c.stepDetails.length)
          ? c.stepDetails
          : (c.steps || []).map(function (t, i, a) { return { label: 'Passo ' + (i + 1), tex: t, final: i === a.length - 1 }; });
        var finalIdx = details.findIndex(function (s) { return s.final; });
        if (finalIdx === -1) finalIdx = details.length - 1;
        var finalStep = details[finalIdx];

        // Barra interativa do Modo Desafio
        if (c.challenge) {
          var cBar = document.createElement('div');
          cBar.className = 'lg-cas-challenge-bar';
          var prog = document.createElement('span');
          prog.className = 'lg-cas-ch-prog';
          var revCount = Math.min(details.length, c.revealed || 0);
          prog.textContent = 'Passos revelados: ' + revCount + ' / ' + details.length;
          var revBtn = document.createElement('button');
          revBtn.type = 'button'; revBtn.className = 'lg-cas-act primary';
          revBtn.textContent = revCount < details.length ? 'Revelar próximo passo →' : 'Concluído ✓';
          revBtn.disabled = revCount >= details.length;
          revBtn.addEventListener('click', function () {
            c.revealed = (c.revealed || 0) + 1;
            if (c.revealed >= details.length) c.challenge = false;
            renderCasNotebook();
          });
          var guessWrap = document.createElement('div');
          guessWrap.className = 'lg-cas-guess-wrap';
          var guessInp = document.createElement('input');
          guessInp.type = 'text'; guessInp.className = 'lg-cas-guess-inp';
          guessInp.placeholder = 'Seu palpite (ex.: 9, [2;3], -2)...';
          var guessBtn = document.createElement('button');
          guessBtn.type = 'button'; guessBtn.className = 'lg-cas-act';
          guessBtn.textContent = 'Conferir';
          var guessMsg = document.createElement('span');
          guessMsg.className = 'lg-cas-guess-msg';
          guessBtn.addEventListener('click', function () {
            var gv = normAnswerCmp(guessInp.value);
            var tv = normAnswerCmp(latexToReadable(finalStep.tex));
            if (!gv) return;
            if (tv.indexOf(gv) !== -1 || gv.indexOf(tv) !== -1) {
              guessMsg.textContent = '🎉 Acertou! Muito bem!';
              guessMsg.style.color = '#059669';
              c.revealed = details.length;
              c.challenge = false;
              setTimeout(renderCasNotebook, 700);
            } else {
              guessMsg.textContent = 'Quase! Revele um passo para conferir.';
              guessMsg.style.color = '#b45309';
            }
          });
          guessWrap.appendChild(guessInp); guessWrap.appendChild(guessBtn); guessWrap.appendChild(guessMsg);
          cBar.appendChild(prog); cBar.appendChild(revBtn); cBar.appendChild(guessWrap);
          card.appendChild(cBar);
        }

        // Timeline vertical numerada (numeração sempre sequencial!)
        var stepsDiv = document.createElement('div');
        stepsDiv.className = 'lg-cas-timeline';
        var stepNum = 0;
        details.forEach(function (st, idx) {
          var isHidden = c.challenge && idx >= (c.revealed || 0);
          var isFinalBanner = idx === finalIdx && details.length > 1;
          if (isFinalBanner && !isHidden) return; // renderizado no banner celebratório abaixo!
          stepNum++;

          var row = document.createElement('div');
          row.className = 'lg-cas-tstep' + (isHidden ? ' is-veiled' : '');
          var badge = document.createElement('span');
          badge.className = 'lg-cas-tnum';
          badge.textContent = String(stepNum);
          var content = document.createElement('div');
          content.className = 'lg-cas-tcontent';
          var lbl = document.createElement('span');
          lbl.className = 'lg-cas-tlbl';
          lbl.textContent = st.label || ('Passo ' + stepNum);
          var mathBox = document.createElement('div');
          mathBox.className = 'lg-cas-step-math';
          if (isHidden) {
            mathBox.innerHTML = '<span class="lg-cas-veil-txt">Passo oculto — clique em “Revelar próximo passo”</span>';
          } else {
            mathBox.dataset.plainMath = latexToReadable(st.tex);
            api.renderTex(mathBox, st.tex);
          }
          content.appendChild(lbl); content.appendChild(mathBox);
          row.appendChild(badge); row.appendChild(content);
          stepsDiv.appendChild(row);
        });
        card.appendChild(stepsDiv);

        // Banner celebratório da Resposta Final
        var showFinal = !c.challenge || (c.revealed || 0) >= details.length;
        if (showFinal && finalStep) {
          var fin = document.createElement('div');
          fin.className = 'lg-cas-final-banner';
          var fTop = document.createElement('div');
          fTop.className = 'lg-cas-final-badge';
          fTop.textContent = '✓ ' + (finalStep.label || 'Resposta Final');
          var fMath = document.createElement('div');
          fMath.className = 'lg-cas-final-math';
          api.renderTex(fMath, finalStep.tex);
          fin.appendChild(fTop); fin.appendChild(fMath);
          card.appendChild(fin);
        }

        // Rodapé limpo: motivação + métodos de sistema + ações rápidas
        var foot = document.createElement('div');
        foot.className = 'lg-cas-card-foot';
        var leftFoot = document.createElement('div');
        leftFoot.className = 'lg-cas-foot-left';
        var nt = document.createElement('span');
        nt.className = 'lg-cas-note';
        nt.textContent = c.note || 'Concluído!';
        leftFoot.appendChild(nt);

        if (c.op === 'sys2' && c.sysMethod) {
          var mRow = document.createElement('div');
          mRow.className = 'lg-cas-method-row';
          [
            { id: 'sub', lbl: 'Substituição' },
            { id: 'add', lbl: 'Adição' },
            { id: 'cramer', lbl: 'Cramer' }
          ].forEach(function (mm) {
            var mb = document.createElement('button');
            mb.type = 'button';
            mb.className = 'lg-extra-chip' + (c.sysMethod === mm.id ? ' ativo' : '');
            mb.textContent = mm.lbl;
            mb.addEventListener('click', function () {
              var upd = mm.id === 'cramer' ? CAS.solveSystem2x2Cramer(c.raw) : CAS.solveSystem2x2(c.raw, mm.id);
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
        rightFoot.className = 'lg-cas-foot-right';
        if ((c.op === 'expand' || c.op === 'factor') && finalStep) {
          var exprBack = latexToCopyableExpr(finalStep.tex);
          if (exprBack) {
            var useBtn = document.createElement('button');
            useBtn.type = 'button'; useBtn.className = 'lg-extra-chip';
            useBtn.textContent = 'Usar ↑';
            useBtn.addEventListener('click', function () {
              casInp.value = exprBack;
              autoResizeInp(1); updateSmartBadge();
              casInp.focus();
              api.toast('Resultado pronto para testar outra operação!');
            });
            rightFoot.appendChild(useBtn);
          }
        }
        if ((c.plotExprs && c.plotExprs.length) || c.plotExpr) {
          var pb = document.createElement('button');
          pb.type = 'button'; pb.className = 'lg-extra-chip lg-plot-chip';
          pb.textContent = (c.plotExprs && c.plotExprs.length > 1) ? 'Ver retas no 2D →' : 'Ver no gráfico 2D →';
          pb.addEventListener('click', function () {
            api.setMode('2d');
            if (c.plotExprs && c.plotExprs.length) c.plotExprs.forEach(function (pe) { api.addExpression(pe); });
            else api.addExpression(c.plotExpr);
            api.toast('Plotado no plano 2D!');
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
        autoResizeInp(customInput.indexOf('\n') !== -1 ? customInput.split('\n').length : 1);
        updateSmartBadge();
      }
      var raw = casInp.value.trim();
      if (!CAS) return;
      if (api.getState().mode !== 'alg') api.setMode('alg');

      var effOp = op === 'smart' ? (detectCasOp(raw) || 'solve') : op;
      if (!raw && TEMPLATES[effOp]) {
        casInp.value = TEMPLATES[effOp].txt;
        autoResizeInp(TEMPLATES[effOp].rows);
        updateSmartBadge();
        casInp.focus();
        api.toast('Modelo inserido — edite à vontade e clique em Resolver!');
        return;
      }
      if (!raw) return;

      var lineCnt = raw.split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean).length;
      if ((effOp === 'sys2' || effOp === 'sysn' || effOp === 'solve') && raw.indexOf('=') !== -1) {
        if (lineCnt >= 3) effOp = 'sysn';
        else if (lineCnt === 2) effOp = 'sys2';
      }

      var res;
      if (effOp === 'expand') res = CAS.expandExpression(raw);
      else if (effOp === 'factor') res = CAS.factorPolynomial(raw);
      else if (effOp === 'solve') res = CAS.solveEquation(raw);
      else if (effOp === 'sys2') res = CAS.solveSystem2x2(raw, 'auto');
      else if (effOp === 'sysn') res = CAS.solveSystemN(raw);
      else if (effOp === 'ineq') res = CAS.solveInequality(raw);
      else if (effOp === 'explog') res = CAS.solveExpLog(raw);
      else if (effOp === 'matrix' || effOp === 'matop') res = CAS.solveMatrix(raw);
      else if (effOp === 'algfrac') res = CAS.simplifyAlgFraction(raw);
      else if (effOp === 'deriv') res = CAS.symbolicDerivative(raw);
      if (!res) return;

      casCards.unshift({
        id: api.uid('cas'),
        op: effOp,
        raw: raw,
        ok: !!res.ok,
        challenge: false,
        revealed: 999,
        sysMethod: res.ok && res.sysMethod ? res.sysMethod : null,
        steps: res.ok ? (res.steps || [res.latex]) : [],
        stepDetails: res.ok && res.stepDetails ? res.stepDetails : null,
        note: res.ok ? (res.note || 'Resolvido passo a passo!') : res.error,
        plotExpr: res.ok ? (res.plotExpr || ((effOp === 'sys2' || effOp === 'sysn' || effOp === 'matrix' || effOp === 'matop' || effOp === 'explog') ? '' : ('y = ' + raw))) : '',
        plotExprs: res.ok && res.plotExprs ? res.plotExprs : null
      });
      if (casCards.length > 18) casCards.pop();
      renderCasNotebook();
    };

    // Abas de grupos no studio CAS
    document.querySelectorAll('.lg-cas-gtab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var g = tab.dataset.casGroup;
        document.querySelectorAll('.lg-cas-gtab').forEach(function (t) { t.classList.toggle('ativo', t === tab); });
        document.querySelectorAll('.lg-cas-op-row').forEach(function (p) { p.classList.toggle('ativo', p.dataset.casPanel === g); });
      });
    });

    if (smartBtn) smartBtn.addEventListener('click', function () { runCas('smart'); });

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
        else if (op === 'sysn' || op === 'matrix') autoResizeInp(3);
        runCas(op);
      });
    });
    document.getElementById('lg-cas-clear').addEventListener('click', function () {
      casCards = [];
      casInp.value = '';
      autoResizeInp(1);
      updateSmartBadge();
      renderCasNotebook();
    });
    document.getElementById('lg-alg-back-2d').addEventListener('click', function () { api.setMode('2d'); });
    var algExBtn = document.getElementById('lg-alg-presets');
    if (algExBtn && typeof api.openAlgebraPresets === 'function') {
      algExBtn.addEventListener('click', api.openAlgebraPresets);
    }

    casInp.addEventListener('input', function () { autoResizeInp(1); updateSmartBadge(); });
    casInp.addEventListener('paste', function (ev) {
      var clip = (ev.clipboardData || window.clipboardData);
      if (!clip) return;
      var rawPaste = clip.getData('text/plain');
      if (!rawPaste) return;
      if (/[⁰¹²³⁴⁵⁶⁷⁸⁹−–—·×÷\\]|√\(/.test(rawPaste) || (rawPaste.split(/\r?\n/).filter(function (l) { return l.trim().length > 0 && l.trim().length <= 2; }).length >= 2)) {
        ev.preventDefault();
        var clean = sanitizePastedMath(rawPaste);
        var s = casInp.selectionStart || 0, e = casInp.selectionEnd || 0;
        casInp.value = casInp.value.slice(0, s) + clean + casInp.value.slice(e);
        var np = s + clean.length;
        casInp.setSelectionRange(np, np);
        autoResizeInp(1); updateSmartBadge();
        api.toast('Texto colado e formatado automaticamente!');
      }
    });
    casInp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        var hasMulti = casInp.value.indexOf('\n') !== -1 || casInp.rows >= 2;
        if (ev.ctrlKey || ev.metaKey || !hasMulti) {
          ev.preventDefault();
          runCas('smart');
        }
      }
    });

    autoResizeInp(1);
    updateSmartBadge();
    renderCasNotebook();
    return { runCas: runCas, renderCasNotebook: renderCasNotebook };
  }

  global.CMAT_LAB_CAS_UI = { mount: mount, detectCasOp: detectCasOp };
})(window);
