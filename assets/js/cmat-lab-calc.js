/* =========================================================================
   CMAT — Lab Gráfico CMAT (Teclado Matemático, Calculadora Científica & Símbolos)
   100% offline • Padrão IIFE (compatível com file://, HTTP e PWA)
   ========================================================================= */
(function (global) {
  'use strict';

  var DK_LEFT = [
    { lbl: 'x', ins: 'x', cls: 'sym' }, { lbl: 'y', ins: 'y', cls: 'sym' }, { lbl: 'a²', ins: '^2' }, { lbl: 'aᵇ', ins: '^' },
    { lbl: '(', ins: '(' }, { lbl: ')', ins: ')' }, { lbl: '<', ins: ' < ' }, { lbl: '>', ins: ' > ' },
    { lbl: '|a|', ins: '||', move: -1 }, { lbl: ',', ins: ', ' }, { lbl: '≤', ins: ' <= ' }, { lbl: '≥', ins: ' >= ' },
    { lbl: '√', ins: 'sqrt()', move: -1 }, { lbl: 'π', ins: 'pi', cls: 'sym' }, { lbl: 'e', ins: 'e', cls: 'sym' }, { lbl: 'a/b', ins: '/' }
  ];
  var DK_NUM = [
    { lbl: '7', ins: '7', cls: 'num' }, { lbl: '8', ins: '8', cls: 'num' }, { lbl: '9', ins: '9', cls: 'num' },
    { lbl: '4', ins: '4', cls: 'num' }, { lbl: '5', ins: '5', cls: 'num' }, { lbl: '6', ins: '6', cls: 'num' },
    { lbl: '1', ins: '1', cls: 'num' }, { lbl: '2', ins: '2', cls: 'num' }, { lbl: '3', ins: '3', cls: 'num' },
    { lbl: '0', ins: '0', cls: 'num' }, { lbl: '.', ins: '.', cls: 'num' }, { lbl: '=', ins: ' = ', cls: 'op' }
  ];
  var DK_OPS = [
    { lbl: '÷', ins: '/', cls: 'op' }, { lbl: '×', ins: '*', cls: 'op' },
    { lbl: '−', ins: '-', cls: 'op' }, { lbl: '+', ins: '+', cls: 'op' },
    { lbl: '←', action: 'left', cls: 'op' }, { lbl: '→', action: 'right', cls: 'op' },
    { lbl: '⌫', action: 'bksp', cls: 'op' }, { lbl: '↵', action: 'enter', cls: 'enter' }
  ];
  var DK_FUNCS = [
    { lbl: 'sen', ins: 'sen()', move: -1 }, { lbl: 'cos', ins: 'cos()', move: -1 }, { lbl: 'tg', ins: 'tg()', move: -1 },
    { lbl: 'cotg', ins: 'cotg()', move: -1 }, { lbl: 'sec', ins: 'sec()', move: -1 }, { lbl: 'cossec', ins: 'cossec()', move: -1 },
    { lbl: 'arcsen', ins: 'arcsen()', move: -1 }, { lbl: 'arccos', ins: 'arccos()', move: -1 }, { lbl: 'arctg', ins: 'arctg()', move: -1 },
    { lbl: 'log', ins: 'log()', move: -1 }, { lbl: 'ln', ins: 'ln()', move: -1 }, { lbl: 'logₐ', ins: 'log(, )', move: -3 },
    { lbl: '∛', ins: 'cbrt()', move: -1 }, { lbl: 'abs', ins: 'abs()', move: -1 }, { lbl: '!', ins: '!' },
    { lbl: 'piso', ins: 'floor()', move: -1 }, { lbl: 'teto', ins: 'ceil()', move: -1 }, { lbl: 'θ', ins: 'theta', cls: 'sym' },
    { lbl: '{', ins: '{' }, { lbl: '}', ins: '}' }, { lbl: ':', ins: ': ' },
    { lbl: 't', ins: 't', cls: 'sym' }, { lbl: 'r', ins: 'r', cls: 'sym' }, { lbl: ';', ins: '; ' }
  ];
  var SPECIAL_CHARS = [
    { lbl: '√', ins: 'sqrt()', move: -1 }, { lbl: '∛', ins: 'cbrt()', move: -1 }, { lbl: 'ⁿ√', ins: '^(1/n)', move: -1 },
    { lbl: 'x²', ins: '^2' }, { lbl: 'x³', ins: '^3' }, { lbl: 'xⁿ', ins: '^' },
    { lbl: 'a/b', ins: '/' }, { lbl: 'π', ins: 'pi' }, { lbl: 'θ', ins: 'theta' },
    { lbl: 'Δ', ins: 'Δ' }, { lbl: '≤', ins: ' <= ' }, { lbl: '≥', ins: ' >= ' },
    { lbl: '≠', ins: ' != ' }, { lbl: '≈', ins: '≈' }, { lbl: '±', ins: '±' },
    { lbl: '·', ins: '*' }, { lbl: '÷', ins: '/' }, { lbl: '∞', ins: '∞' },
    { lbl: '∈', ins: '∈' }, { lbl: '∉', ins: '∉' }, { lbl: '⊂', ins: '⊂' },
    { lbl: '∪', ins: '∪' }, { lbl: '∩', ins: '∩' }, { lbl: '∅', ins: '∅' },
    { lbl: 'ℕ', ins: 'ℕ' }, { lbl: 'ℤ', ins: 'ℤ' }, { lbl: 'ℚ', ins: 'ℚ' }, { lbl: 'ℝ', ins: 'ℝ' }
  ];
  var SC_KEYS = [
    { lbl: 'sen', ins: 'sen(', cls: 'fn' }, { lbl: 'cos', ins: 'cos(', cls: 'fn' }, { lbl: 'tg', ins: 'tg(', cls: 'fn' },
    { lbl: 'ln', ins: 'ln(', cls: 'fn' }, { lbl: 'log', ins: 'log(', cls: 'fn' }, { lbl: '(', ins: '(', cls: 'op' }, { lbl: ')', ins: ')', cls: 'op' },
    { lbl: '√', ins: 'sqrt(', cls: 'fn' }, { lbl: 'x²', ins: '^2', cls: 'fn' }, { lbl: 'xʸ', ins: '^', cls: 'fn' },
    { lbl: '7', ins: '7' }, { lbl: '8', ins: '8' }, { lbl: '9', ins: '9' }, { lbl: '÷', ins: '/', cls: 'op' },
    { lbl: 'π', ins: 'pi', cls: 'fn' }, { lbl: 'e', ins: 'e', cls: 'fn' }, { lbl: 'n!', ins: '!', cls: 'fn' },
    { lbl: '4', ins: '4' }, { lbl: '5', ins: '5' }, { lbl: '6', ins: '6' }, { lbl: '×', ins: '*', cls: 'op' },
    { lbl: '1/x', ins: '1/(', cls: 'fn' }, { lbl: '|x|', ins: 'abs(', cls: 'fn' }, { lbl: '%', ins: '/100', cls: 'fn' },
    { lbl: '1', ins: '1' }, { lbl: '2', ins: '2' }, { lbl: '3', ins: '3' }, { lbl: '−', ins: '-', cls: 'op' },
    { lbl: 'AC', action: 'ac', cls: 'ac' }, { lbl: '⌫', action: 'bksp', cls: 'op' }, { lbl: 'Ans', ins: 'Ans', cls: 'fn' },
    { lbl: '0', ins: '0' }, { lbl: '.', ins: '.' }, { lbl: '=', action: 'eq', cls: 'eq' }, { lbl: '+', ins: '+', cls: 'op' }
  ];

  function setKeypadVisible(show) {
    var kbd = document.getElementById('lg-desmos-kbd');
    var fab = document.getElementById('lg-kbd-fab');
    if (!kbd || !fab) return;
    kbd.hidden = !show;
    fab.classList.toggle('ativo', show);
    fab.style.display = show ? 'none' : 'inline-flex';
  }

  function mount(api) {
    var P = api.P;
    var CAS = api.CAS;
    var exprListEl = api.exprListEl;

    var fill = function (containerId, list) {
      var el = document.getElementById(containerId);
      if (!el) return;
      el.innerHTML = '';
      list.forEach(function (k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lg-dk-key' + (k.cls ? ' ' + k.cls : '');
        b.textContent = k.lbl;
        b.addEventListener('mousedown', function (ev) {
          ev.preventDefault();
          var st = api.getState();
          var ui = api.getUi();
          var activeItem = st.expressions.find(function (e) { return e.id === ui.activeInputId && e.type === 'expr'; });
          var inp = ui.activeInputId ? exprListEl.querySelector('input[data-expr-id="' + ui.activeInputId + '"]') : null;

          if (k.action === 'enter') {
            if (activeItem && !(activeItem.parsed && activeItem.parsed.kind === 'error')) {
              activeItem.editing = false;
              api.renderExpressions();
              api.pushHistory();
            }
            return;
          }
          if (!inp) {
            if (k.ins) {
              api.addExpression(k.ins);
              setTimeout(function () {
                var ni = exprListEl.querySelector('input[data-expr-id="' + api.getUi().activeInputId + '"]');
                if (ni && k.move) {
                  var np = Math.max(0, ni.value.length + k.move);
                  ni.setSelectionRange(np, np);
                }
              }, 10);
            }
            return;
          }

          var s = inp.selectionStart || 0;
          var e = inp.selectionEnd || 0;
          if (k.action === 'left') {
            var lp = Math.max(0, s - 1);
            inp.setSelectionRange(lp, lp);
            return;
          }
          if (k.action === 'right') {
            var rp = Math.min(inp.value.length, e + 1);
            inp.setSelectionRange(rp, rp);
            return;
          }
          if (k.action === 'bksp') {
            if (s === e && s > 0) inp.value = inp.value.slice(0, s - 1) + inp.value.slice(e);
            else inp.value = inp.value.slice(0, s) + inp.value.slice(e);
            var np2 = s === e ? Math.max(0, s - 1) : s;
            inp.setSelectionRange(np2, np2);
          } else {
            inp.value = inp.value.slice(0, s) + k.ins + inp.value.slice(e);
            var pos = s + k.ins.length + (k.move || 0);
            inp.setSelectionRange(pos, pos);
          }
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        });
        el.appendChild(b);
      });
    };

    fill('lg-dk-left', DK_LEFT);
    fill('lg-dk-num', DK_NUM);
    fill('lg-dk-ops', DK_OPS);
    fill('lg-dk-funcs-grid', DK_FUNCS);

    document.querySelectorAll('.lg-dk-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.dataset.dkTab;
        document.querySelectorAll('.lg-dk-tab').forEach(function (t) { t.classList.toggle('ativo', t === tab); });
        document.getElementById('lg-dk-main').classList.toggle('ativo', target === 'main');
        document.getElementById('lg-dk-funcs').classList.toggle('ativo', target === 'funcs');
        document.getElementById('lg-dk-calc').classList.toggle('ativo', target === 'calc');
        if (target === 'calc') {
          setTimeout(function () { document.getElementById('lg-sc-inp').focus(); }, 0);
        }
      });
    });

    // Calculadora Científica
    var scInp = document.getElementById('lg-sc-inp');
    var scRes = document.getElementById('lg-sc-res');
    var scHistEl = document.getElementById('lg-sc-hist');
    var scAnsLbl = document.getElementById('lg-sc-ans-lbl');
    var scModeBtn = document.getElementById('lg-sc-mode');
    var scExactBtn = document.getElementById('lg-sc-exact');
    var scAns = 0;
    var scAngle = api.getState().settings.angleMode || 'rad';
    var scExact = true;
    var scHist = [];

    var scEval = function (saveHist) {
      var raw = scInp.value.trim();
      if (!raw) { scRes.innerHTML = ''; return; }
      try {
        var prepared = raw.replace(/\bAns\b/gi, '(' + scAns + ')');
        var ast = P.parseExpression(prepared);
        var val = P.evalAst(ast, api.getParamsMap(), { angleMode: scAngle });
        if (!isFinite(val)) { scRes.textContent = 'Indefinido'; return; }
        var tex = scExact && CAS ? CAS.toExactLatex(val) : P.fmtNumLatex(val, 6);
        var dec = P.fmtNumLatex(val, 6);
        var showTex = (scExact && tex !== dec && tex.indexOf('\\') !== -1) ? (tex + ' \\;\\approx\\; ' + dec) : tex;
        api.renderTex(scRes, showTex);
        if (saveHist) {
          scAns = Number(val.toPrecision(10));
          scAnsLbl.textContent = 'Ans = ' + P.fmtNum(scAns, 4);
          scHist.unshift({ raw: raw, tex: tex, val: scAns });
          if (scHist.length > 8) scHist.pop();
          scHistEl.innerHTML = '';
          scHist.slice(0, 4).forEach(function (h) {
            var r = document.createElement('div');
            r.className = 'lg-calc-hist-item';
            var s1 = document.createElement('span'); s1.textContent = h.raw;
            var s2 = document.createElement('span'); api.renderTex(s2, h.tex);
            r.appendChild(s1); r.appendChild(s2);
            r.addEventListener('click', function () { scInp.value = h.raw; scEval(false); });
            scHistEl.appendChild(r);
          });
        }
      } catch (_) {
        if (saveHist) scRes.textContent = 'Expressão inválida';
      }
    };

    var scGrid = document.getElementById('lg-sc-grid');
    if (scGrid) {
      scGrid.innerHTML = '';
      SC_KEYS.forEach(function (k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lg-sc-key' + (k.cls ? ' ' + k.cls : '');
        b.textContent = k.lbl;
        b.addEventListener('mousedown', function (ev) {
          ev.preventDefault();
          if (k.action === 'ac') { scInp.value = ''; scRes.innerHTML = ''; return; }
          if (k.action === 'bksp') { scInp.value = scInp.value.slice(0, -1); scEval(false); return; }
          if (k.action === 'eq') { scEval(true); return; }
          scInp.value += k.ins;
          scEval(false);
        });
        scGrid.appendChild(b);
      });
    }
    scInp.addEventListener('input', function () { scEval(false); });
    scInp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); scEval(true); } });
    scModeBtn.addEventListener('click', function () {
      scAngle = scAngle === 'rad' ? 'deg' : 'rad';
      scModeBtn.textContent = scAngle === 'deg' ? 'GRAUS' : 'RAD';
      scModeBtn.classList.toggle('ativo', scAngle === 'deg');
      scEval(false);
    });
    scExactBtn.addEventListener('click', function () {
      scExact = !scExact;
      scExactBtn.textContent = scExact ? 'Exato' : 'Decimal';
      scExactBtn.classList.toggle('ativo', scExact);
      scEval(false);
    });
    document.getElementById('lg-sc-send').addEventListener('click', function () {
      var v = scInp.value.trim();
      if (!v) return;
      if (api.getState().mode !== '2d') api.setMode('2d');
      api.addExpression(v.indexOf('x') !== -1 ? v : ('y = ' + v));
      api.toast('Enviado ao plano!');
    });

    // Barra de símbolos especiais da Álgebra
    var scBar = document.getElementById('lg-special-chars');
    if (scBar) {
      scBar.innerHTML = '';
      SPECIAL_CHARS.forEach(function (ch) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lg-schar-btn';
        b.title = 'Inserir ' + ch.lbl;
        b.textContent = ch.lbl;
        b.addEventListener('mousedown', function (ev) {
          ev.preventDefault();
          var st = api.getState();
          var ui = api.getUi();
          var casInp = document.getElementById('lg-cas-inp');
          var targetInp = (st.mode === 'alg')
            ? casInp
            : (ui.activeInputId ? exprListEl.querySelector('input[data-expr-id="' + ui.activeInputId + '"]') : null);
          if (!targetInp) { api.addExpression(ch.ins); return; }
          var s = targetInp.selectionStart || 0, e = targetInp.selectionEnd || 0;
          targetInp.value = targetInp.value.slice(0, s) + ch.ins + targetInp.value.slice(e);
          var np = s + ch.ins.length + (ch.move || 0);
          targetInp.setSelectionRange(np, np);
          targetInp.dispatchEvent(new Event('input', { bubbles: true }));
        });
        scBar.appendChild(b);
      });
    }

    document.getElementById('lg-dk-close').addEventListener('click', function () { setKeypadVisible(false); });
    document.getElementById('lg-kbd-fab').addEventListener('click', function () { setKeypadVisible(true); });

    return { setKeypadVisible: setKeypadVisible };
  }

  global.CMAT_LAB_CALC = {
    mount: mount,
    setKeypadVisible: setKeypadVisible
  };
})(window);
