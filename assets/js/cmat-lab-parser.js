/* =========================================================================
   CMAT — Lab Gráfico CMAT (Motor Matemático & Parser Seguro)
   100% offline • Zero eval / Zero new Function • Padrão IIFE (funciona em file://)
   - Suporte a PT-BR e EN: sen/sin, cos, tg/tan, cotg/cot, sec, cossec/csc,
     arcsen/asin, arccos/acos, arctg/atan, sqrt/raiz, cbrt, abs, log (base 10),
     ln (base e), log(x, b) / log_b(x), exp, floor/piso, ceil/teto, round,
     min, max, sign, fatorial (!), constantes pi/π e e.
   - Multiplicação implícita: 2x, 3(x+1), ax^2, 2sen(x), (x+1)(x-1), 2pi.
   - Classificação: explicit (y=f(x)), explicit_x (x=f(y)), implicit (F(x,y)=0),
     inequality (<, <=, >, >=), point (P=(a,b) ou (a;b)), assignment (a=2).
   - Conversão AST -> LaTeX para pré-visualização imediata em KaTeX.
   - Busca de raízes, intercepto Y, extremos locais e interseções curva x curva.
   ========================================================================= */
(function (global) {
  'use strict';

  var CONSTANTS = {
    pi: Math.PI,
    e: Math.E,
    tau: Math.PI * 2
  };

  var FUNC_ALIASES = {
    sin: 'sin', sen: 'sin',
    cos: 'cos',
    tan: 'tan', tg: 'tan',
    cot: 'cot', cotg: 'cot',
    sec: 'sec',
    csc: 'csc', cossec: 'csc',
    asin: 'asin', arcsen: 'asin', arcsin: 'asin',
    acos: 'acos', arccos: 'acos',
    atan: 'atan', arctg: 'atan', arctan: 'atan',
    sinh: 'sinh', senh: 'sinh',
    cosh: 'cosh',
    tanh: 'tanh', tgh: 'tanh',
    sqrt: 'sqrt', raiz: 'sqrt',
    cbrt: 'cbrt',
    abs: 'abs', mod: 'abs',
    log: 'log',
    ln: 'ln',
    exp: 'exp',
    floor: 'floor', piso: 'floor',
    ceil: 'ceil', teto: 'ceil',
    round: 'round',
    sign: 'sign', sinal: 'sign',
    min: 'min',
    max: 'max'
  };

  var LATEX_FUNCS = {
    sin: '\\operatorname{sen}',
    cos: '\\cos',
    tan: '\\operatorname{tg}',
    cot: '\\operatorname{cotg}',
    sec: '\\sec',
    csc: '\\operatorname{cossec}',
    asin: '\\operatorname{arcsen}',
    acos: '\\arccos',
    atan: '\\operatorname{arctg}',
    sinh: '\\operatorname{senh}',
    cosh: '\\cosh',
    tanh: '\\operatorname{tgh}',
    ln: '\\ln',
    log: '\\log',
    exp: '\\exp',
    floor: '\\operatorname{piso}',
    ceil: '\\operatorname{teto}',
    round: '\\operatorname{round}',
    sign: '\\operatorname{sinal}',
    min: '\\min',
    max: '\\max',
    sqrt: '\\sqrt',
    cbrt: '\\sqrt[3]',
    abs: 'abs'
  };

  var FACT_CACHE = [1, 1];
  function factorial(n) {
    if (!isFinite(n) || n < 0) return NaN;
    if (Math.abs(n - Math.round(n)) < 1e-9) {
      var k = Math.round(n);
      if (k > 170) return Infinity;
      if (FACT_CACHE[k] !== undefined) return FACT_CACHE[k];
      var acc = FACT_CACHE[FACT_CACHE.length - 1];
      for (var i = FACT_CACHE.length; i <= k; i++) {
        acc *= i;
        FACT_CACHE[i] = acc;
      }
      return FACT_CACHE[k];
    }
    return gamma(n + 1);
  }

  // Aproximação de Lanczos para fatorial não inteiro (Γ(z))
  function gamma(z) {
    var p = [
      676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012,
      9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    var x = 0.99999999999980993;
    for (var i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    var t = z + p.length - 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }

  /* ---------------- Normalização de texto matemático ---------------- */
  function normalizeInput(raw) {
    var s = String(raw || '').trim();
    if (!s) return '';
    // Substituições Unicode comuns de teclado/cópia
    s = s
      .replace(/[−–—]/g, '-')
      .replace(/[×·∙⋅]/g, '*')
      .replace(/[÷]/g, '/')
      .replace(/π/g, 'pi')
      .replace(/θ/g, 'theta')
      .replace(/≤/g, '<=')
      .replace(/≥/g, '>=')
      .replace(/≠/g, '!=')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/√\s*\(/g, 'sqrt(')
      .replace(/√\s*([a-zA-Z0-9.]+)/g, 'sqrt($1)')
      .replace(/°/g, '')
      .replace(/\bPI\b/g, 'pi')
      .replace(/\bPi\b/g, 'pi');
    return s;
  }

  // Converte vírgula decimal PT-BR apenas quando não é separador de par/argumento
  function normalizeDecimalCommas(s, preserveListCommas) {
    if (!s.includes(',')) return s;
    if (preserveListCommas) {
      // Se há vírgula entre dois dígitos sem espaço, trata como decimal apenas fora de contextos ambíguos
      // Ex.: "(1,5; 2,5)" usa ';' como separador, então toda vírgula é decimal.
      if (s.includes(';')) return s.replace(/(\d),(\d)/g, '$1.$2');
      return s;
    }
    // Em expressões normais sem lista de args (exceto log(x,b), min, max), vírgula entre dígitos = decimal
    return s.replace(/(\d),(\d)/g, '$1.$2');
  }

  /* ---------------- Tokenizador ---------------- */
  function tokenize(expr, opts) {
    opts = opts || {};
    var knownFuncs = opts.userFuncs || {};
    var allowListComma = !!opts.allowListComma;
    var s = normalizeInput(expr);
    // Se não há funções multi-arg explícitas (min/max/log), vírgula entre dígitos vira ponto
    var hasMultiArg = /\b(log|min|max)\s*\(/i.test(s);
    if (!allowListComma && !hasMultiArg) {
      s = s.replace(/(\d),(\d)/g, '$1.$2');
    } else if (s.includes(';')) {
      s = s.replace(/(\d),(\d)/g, '$1.$2');
    }

    var tokens = [];
    var i = 0;
    var n = s.length;

    while (i < n) {
      var ch = s[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }

      // Número
      if (/\d/.test(ch) || (ch === '.' && i + 1 < n && /\d/.test(s[i + 1]))) {
        var start = i;
        var hasDot = false;
        while (i < n && (/\d/.test(s[i]) || (!hasDot && s[i] === '.'))) {
          if (s[i] === '.') hasDot = true;
          i++;
        }
        // Notação científica: 1e-5, 2.3E+4
        if (i < n && (s[i] === 'e' || s[i] === 'E')) {
          var save = i;
          i++;
          if (i < n && (s[i] === '+' || s[i] === '-')) i++;
          if (i < n && /\d/.test(s[i])) {
            while (i < n && /\d/.test(s[i])) i++;
          } else {
            i = save;
          }
        }
        var numStr = s.slice(start, i);
        var val = parseFloat(numStr);
        if (isNaN(val)) throw new Error('Número inválido: "' + numStr + '"');
        tokens.push({ type: 'num', value: val, raw: numStr });
        continue;
      }

      // Log com base explícita: log_2(x), log_10(x), log_a(x)
      if (s.slice(i, i + 4).toLowerCase() === 'log_') {
        var j = i + 4;
        var baseStr = '';
        while (j < n && /[a-zA-Z0-9.]/.test(s[j])) {
          baseStr += s[j];
          j++;
        }
        if (baseStr) {
          tokens.push({ type: 'logbase', base: baseStr, raw: s.slice(i, j) });
          i = j;
          continue;
        }
      }

      // Identificadores (funções, constantes, variáveis)
      if (/[a-zA-Z]/.test(ch)) {
        var idStart = i;
        while (i < n && /[a-zA-Z0-9_]/.test(s[i])) i++;
        var word = s.slice(idStart, i);
        var low = word.toLowerCase();

        if (FUNC_ALIASES[low] && !(word.length === 1 && knownFuncs[word])) {
          tokens.push({ type: 'func', value: FUNC_ALIASES[low], raw: word });
        } else if (knownFuncs[word]) {
          tokens.push({ type: 'ufunc', value: word, raw: word });
        } else if (low === 'pi' || low === 'tau') {
          tokens.push({ type: 'const', value: low, raw: low });
        } else if (low === 'theta') {
          tokens.push({ type: 'id', value: 'theta', raw: 'theta' });
        } else if (word === 'e') {
          tokens.push({ type: 'const', value: 'e', raw: 'e' });
        } else if (word.length === 1) {
          tokens.push({ type: 'id', value: word, raw: word });
        } else {
          // Multiplicação implícita de palavras curtas como "ax", "abx", "senx", "cosx", "2x"
          var decomposed = decomposeWord(word, knownFuncs);
          if (!decomposed) {
            throw new Error('Identificador desconhecido: "' + word + '"');
          }
          for (var d = 0; d < decomposed.length; d++) tokens.push(decomposed[d]);
        }
        continue;
      }

      // Operadores e delimitadores
      if ('+-*/^!'.indexOf(ch) !== -1) {
        tokens.push({ type: 'op', value: ch });
        i++;
        continue;
      }
      if (ch === '(' || ch === '[') {
        tokens.push({ type: 'lparen', value: '(' });
        i++;
        continue;
      }
      if (ch === ')' || ch === ']') {
        tokens.push({ type: 'rparen', value: ')' });
        i++;
        continue;
      }
      if (ch === '|') {
        tokens.push({ type: 'pipe', value: '|' });
        i++;
        continue;
      }
      if (ch === ',' || ch === ';') {
        tokens.push({ type: 'comma', value: ch });
        i++;
        continue;
      }

      throw new Error('Símbolo não reconhecido: "' + ch + '"');
    }

    return insertImplicitMul(convertPipes(tokens));
  }

  // Decompõe sequências como "ax", "bc", "pix", "senx", "cosx", "tgx"
  function decomposeWord(word, knownFuncs) {
    var out = [];
    var i = 0;
    var n = word.length;
    var funcKeys = Object.keys(FUNC_ALIASES).sort(function (a, b) { return b.length - a.length; });

    while (i < n) {
      var rest = word.slice(i);
      var restLow = rest.toLowerCase();
      var matched = false;

      if (restLow.indexOf('pi') === 0) {
        out.push({ type: 'const', value: 'pi', raw: 'pi' });
        i += 2;
        continue;
      }
      if (restLow.indexOf('tau') === 0) {
        out.push({ type: 'const', value: 'tau', raw: 'tau' });
        i += 3;
        continue;
      }
      for (var k = 0; k < funcKeys.length; k++) {
        var fk = funcKeys[k];
        if (fk.length >= 2 && restLow.indexOf(fk) === 0 && i + fk.length <= n) {
          out.push({ type: 'func', value: FUNC_ALIASES[fk], raw: fk });
          i += fk.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;

      var ch = word[i];
      if (/[a-zA-Z]/.test(ch)) {
        if (ch === 'e') out.push({ type: 'const', value: 'e', raw: 'e' });
        else if (knownFuncs && knownFuncs[ch]) out.push({ type: 'ufunc', value: ch, raw: ch });
        else out.push({ type: 'id', value: ch, raw: ch });
        i++;
      } else {
        return null;
      }
    }
    return out;
  }

  // Converte pares de |...| em abs(...)
  function convertPipes(tokens) {
    var out = [];
    var depth = 0;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t.type !== 'pipe') {
        out.push(t);
        continue;
      }
      var prev = out.length ? out[out.length - 1] : null;
      var opensAbs = !prev ||
        prev.type === 'op' && prev.value !== '!' ||
        prev.type === 'lparen' ||
        prev.type === 'comma' ||
        prev.type === 'func' ||
        prev.type === 'ufunc' ||
        prev.type === 'logbase';

      if (opensAbs || depth === 0) {
        out.push({ type: 'func', value: 'abs', raw: 'abs' });
        out.push({ type: 'lparen', value: '(' });
        depth++;
      } else {
        out.push({ type: 'rparen', value: ')' });
        depth--;
      }
    }
    if (depth !== 0) {
      throw new Error('Barra de módulo "|" não foi fechada.');
    }
    return out;
  }

  function insertImplicitMul(tokens) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var cur = tokens[i];
      if (out.length > 0) {
        var prev = out[out.length - 1];
        var prevEndsVal =
          prev.type === 'num' ||
          prev.type === 'id' ||
          prev.type === 'const' ||
          prev.type === 'rparen' ||
          (prev.type === 'op' && prev.value === '!');

        var curStartsVal =
          cur.type === 'num' ||
          cur.type === 'id' ||
          cur.type === 'const' ||
          cur.type === 'func' ||
          cur.type === 'ufunc' ||
          cur.type === 'logbase' ||
          cur.type === 'lparen';

        if (prevEndsVal && curStartsVal) {
          out.push({ type: 'op', value: '*', implicit: true });
        }
      }
      out.push(cur);
    }
    return out;
  }

  /* ---------------- Parser recursivo descendente ---------------- */
  function parseTokens(tokens) {
    var pos = 0;
    function peek() { return tokens[pos] || null; }
    function consume() { return tokens[pos++]; }

    function parseAddSub() {
      var left = parseMulDiv();
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        var op = consume().value;
        var right = parseMulDiv();
        left = { type: 'bin', op: op, left: left, right: right };
      }
      return left;
    }

    function parseMulDiv() {
      var left = parseUnary();
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
        var t = consume();
        var right = parseUnary();
        left = { type: 'bin', op: t.value, left: left, right: right, implicit: !!t.implicit };
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        var op = consume().value;
        var arg = parseUnary();
        if (op === '+') return arg;
        return { type: 'neg', arg: arg };
      }
      return parsePower();
    }

    // Potência é associativa à direita: 2^3^2 = 2^(3^2); -x^2 = -(x^2)
    function parsePower() {
      var base = parsePostfix();
      if (peek() && peek().type === 'op' && peek().value === '^') {
        consume();
        var exp = parseUnary();
        return { type: 'bin', op: '^', left: base, right: exp };
      }
      return base;
    }

    function parsePostfix() {
      var node = parsePrimary();
      while (peek() && peek().type === 'op' && peek().value === '!') {
        consume();
        node = { type: 'fact', arg: node };
      }
      return node;
    }

    function parsePrimary() {
      var t = peek();
      if (!t) throw new Error('Expressão incompleta.');

      if (t.type === 'num') {
        consume();
        return { type: 'num', value: t.value, raw: t.raw };
      }
      if (t.type === 'const') {
        consume();
        return { type: 'const', name: t.value };
      }
      if (t.type === 'id') {
        consume();
        return { type: 'var', name: t.value };
      }

      if (t.type === 'lparen') {
        consume();
        var inner = parseAddSub();
        if (!peek() || peek().type !== 'rparen') {
          throw new Error('Parêntese "(" sem fechamento.');
        }
        consume();
        return inner;
      }

      if (t.type === 'logbase') {
        consume();
        var baseNode = parseTokens(tokenize(t.base));
        var argNode;
        if (peek() && peek().type === 'lparen') {
          consume();
          argNode = parseAddSub();
          if (!peek() || peek().type !== 'rparen') throw new Error('Parêntese "(" sem fechamento em ' + t.raw);
          consume();
        } else {
          argNode = parsePower();
        }
        return { type: 'call', name: 'log', args: [argNode, baseNode], explicitBase: true };
      }

      if (t.type === 'func') {
        consume();
        var args = [];
        if (peek() && peek().type === 'lparen') {
          consume();
          if (peek() && peek().type !== 'rparen') {
            args.push(parseAddSub());
            while (peek() && peek().type === 'comma') {
              consume();
              args.push(parseAddSub());
            }
          }
          if (!peek() || peek().type !== 'rparen') {
            throw new Error('Parêntese "(" sem fechamento em ' + t.raw + '(...).');
          }
          consume();
        } else if (peek() && peek().type === 'op' && peek().value === '^') {
          // Suporta sen^2(x), cos^2(x)
          consume();
          var fExp = parseUnary();
          var fArg;
          if (peek() && peek().type === 'lparen') {
            consume();
            fArg = parseAddSub();
            if (!peek() || peek().type !== 'rparen') throw new Error('Parêntese "(" sem fechamento.');
            consume();
          } else {
            fArg = parseUnary();
          }
          return { type: 'bin', op: '^', left: { type: 'call', name: t.value, args: [fArg] }, right: fExp };
        } else {
          // Permite "sen x", "sqrt x" sem parênteses
          args.push(parseUnary());
        }
        if (args.length === 0) throw new Error('Faltou argumento em ' + t.raw + '().');
        return { type: 'call', name: t.value, args: args };
      }

      if (t.type === 'ufunc') {
        consume();
        var uargs = [];
        if (peek() && peek().type === 'lparen') {
          consume();
          if (peek() && peek().type !== 'rparen') {
            uargs.push(parseAddSub());
            while (peek() && peek().type === 'comma') {
              consume();
              uargs.push(parseAddSub());
            }
          }
          if (!peek() || peek().type !== 'rparen') throw new Error('Parêntese "(" sem fechamento em ' + t.raw);
          consume();
        } else {
          // Se não seguido de parêntese, trata como variável (ex.: `f` em vez de `f(x)`)
          return { type: 'var', name: t.value };
        }
        return { type: 'ucall', name: t.value, args: uargs };
      }

      throw new Error('Token inesperado: "' + (t.raw || t.value) + '"');
    }

    var ast = parseAddSub();
    if (pos < tokens.length) {
      var extra = tokens[pos];
      throw new Error('Trecho inesperado após expressão: "' + (extra.raw || extra.value) + '"');
    }
    return ast;
  }

  function parseExpression(expr, opts) {
    var tokens = tokenize(expr, opts);
    if (!tokens.length) throw new Error('Expressão vazia.');
    return parseTokens(tokens);
  }

  /* ---------------- Extração de variáveis livres ---------------- */
  function collectVars(ast, out) {
    out = out || {};
    if (!ast) return out;
    if (ast.type === 'var') {
      out[ast.name] = true;
    } else if (ast.type === 'neg' || ast.type === 'fact') {
      collectVars(ast.arg, out);
    } else if (ast.type === 'bin') {
      collectVars(ast.left, out);
      collectVars(ast.right, out);
    } else if (ast.type === 'call' || ast.type === 'ucall') {
      for (var i = 0; i < ast.args.length; i++) collectVars(ast.args[i], out);
    }
    return out;
  }

  /* ---------------- Avaliador seguro de AST ---------------- */
  function evalAst(ast, scope, ctx) {
    ctx = ctx || {};
    var angleScale = ctx.angleMode === 'deg' ? Math.PI / 180 : 1;
    var invAngleScale = ctx.angleMode === 'deg' ? 180 / Math.PI : 1;
    var depth = ctx._depth || 0;
    if (depth > 16) return NaN;

    switch (ast.type) {
      case 'num': return ast.value;
      case 'const': return CONSTANTS[ast.name];
      case 'var':
        return Object.prototype.hasOwnProperty.call(scope, ast.name) ? scope[ast.name] : NaN;
      case 'neg': return -evalAst(ast.arg, scope, ctx);
      case 'fact': return factorial(evalAst(ast.arg, scope, ctx));
      case 'bin': {
        var l = evalAst(ast.left, scope, ctx);
        var r = evalAst(ast.right, scope, ctx);
        if (ast.op === '+') return l + r;
        if (ast.op === '-') return l - r;
        if (ast.op === '*') return l * r;
        if (ast.op === '/') return r === 0 ? NaN : l / r;
        if (ast.op === '^') return Math.pow(l, r);
        return NaN;
      }
      case 'call': {
        var a0 = evalAst(ast.args[0], scope, ctx);
        var a1 = ast.args.length > 1 ? evalAst(ast.args[1], scope, ctx) : undefined;
        switch (ast.name) {
          case 'sin': return Math.sin(a0 * angleScale);
          case 'cos': return Math.cos(a0 * angleScale);
          case 'tan': {
            var c = Math.cos(a0 * angleScale);
            if (Math.abs(c) < 1e-12) return NaN;
            return Math.sin(a0 * angleScale) / c;
          }
          case 'cot': {
            var s = Math.sin(a0 * angleScale);
            if (Math.abs(s) < 1e-12) return NaN;
            return Math.cos(a0 * angleScale) / s;
          }
          case 'sec': {
            var cs = Math.cos(a0 * angleScale);
            return Math.abs(cs) < 1e-12 ? NaN : 1 / cs;
          }
          case 'csc': {
            var ss = Math.sin(a0 * angleScale);
            return Math.abs(ss) < 1e-12 ? NaN : 1 / ss;
          }
          case 'asin': return Math.asin(a0) * invAngleScale;
          case 'acos': return Math.acos(a0) * invAngleScale;
          case 'atan': return Math.atan(a0) * invAngleScale;
          case 'sinh': return Math.sinh(a0);
          case 'cosh': return Math.cosh(a0);
          case 'tanh': return Math.tanh(a0);
          case 'sqrt': return a0 < 0 ? NaN : Math.sqrt(a0);
          case 'cbrt': return Math.cbrt(a0);
          case 'abs': return Math.abs(a0);
          case 'ln': return a0 <= 0 ? NaN : Math.log(a0);
          case 'log':
            if (a1 !== undefined) {
              if (a0 <= 0 || a1 <= 0 || Math.abs(a1 - 1) < 1e-12) return NaN;
              return Math.log(a0) / Math.log(a1);
            }
            return a0 <= 0 ? NaN : Math.log10(a0);
          case 'exp': return Math.exp(a0);
          case 'floor': return Math.floor(a0);
          case 'ceil': return Math.ceil(a0);
          case 'round': return Math.round(a0);
          case 'sign': return Math.sign(a0);
          case 'min': {
            var mv = a0;
            for (var i = 1; i < ast.args.length; i++) mv = Math.min(mv, evalAst(ast.args[i], scope, ctx));
            return mv;
          }
          case 'max': {
            var xv = a0;
            for (var j = 1; j < ast.args.length; j++) xv = Math.max(xv, evalAst(ast.args[j], scope, ctx));
            return xv;
          }
        }
        return NaN;
      }
      case 'ucall': {
        var ufuncs = ctx.userFuncs || {};
        var fn = ufuncs[ast.name];
        if (!fn || !fn.ast) return NaN;
        var argVal = ast.args.length ? evalAst(ast.args[0], scope, ctx) : NaN;
        var nextScope = Object.assign({}, scope);
        nextScope[fn.argName || 'x'] = argVal;
        return evalAst(fn.ast, nextScope, {
          angleMode: ctx.angleMode,
          userFuncs: ctx.userFuncs,
          _depth: depth + 1
        });
      }
    }
    return NaN;
  }

  /* ---------------- Conversão AST -> LaTeX ---------------- */
  function precedence(ast) {
    if (!ast) return 99;
    if (ast.type === 'bin') {
      if (ast.op === '+' || ast.op === '-') return 1;
      if (ast.op === '*' || ast.op === '/') return 2;
      if (ast.op === '^') return 4;
    }
    if (ast.type === 'neg') return 3;
    if (ast.type === 'fact') return 5;
    return 10;
  }

  function formatNumLatex(val, raw) {
    if (raw && !raw.includes('e') && !raw.includes('E')) {
      return raw.replace('.', '{,}');
    }
    if (!isFinite(val)) return String(val);
    var txt = Number(val.toPrecision(6)).toString();
    return txt.replace('.', '{,}');
  }

  function astToLatex(ast, parentPrec, isRight) {
    if (!ast) return '';
    parentPrec = parentPrec || 0;
    var myPrec = precedence(ast);
    var res = '';

    switch (ast.type) {
      case 'num':
        res = formatNumLatex(ast.value, ast.raw);
        break;
      case 'const':
        res = ast.name === 'pi' ? '\\pi' : (ast.name === 'tau' ? '2\\pi' : 'e');
        break;
      case 'var':
        res = ast.name === 'theta' ? '\\theta' : ast.name;
        break;
      case 'neg': {
        var innerNeg = astToLatex(ast.arg, myPrec, true);
        if (ast.arg.type === 'bin' && (ast.arg.op === '+' || ast.arg.op === '-')) {
          innerNeg = '\\left(' + innerNeg + '\\right)';
        }
        res = '-' + innerNeg;
        break;
      }
      case 'fact': {
        var fIn = astToLatex(ast.arg, myPrec, false);
        if (precedence(ast.arg) < myPrec) fIn = '\\left(' + fIn + '\\right)';
        res = fIn + '!';
        break;
      }
      case 'bin': {
        if (ast.op === '/') {
          res = '\\frac{' + astToLatex(ast.left, 0) + '}{' + astToLatex(ast.right, 0) + '}';
        } else if (ast.op === '^') {
          var bl = astToLatex(ast.left, myPrec, false);
          if (ast.left.type === 'bin' || ast.left.type === 'neg' || ast.left.type === 'fact') {
            bl = '\\left(' + bl + '\\right)';
          }
          res = bl + '^{' + astToLatex(ast.right, 0) + '}';
        } else if (ast.op === '*') {
          var ml = astToLatex(ast.left, myPrec, false);
          var mr = astToLatex(ast.right, myPrec, true);
          var hideDot =
            (ast.left.type === 'num' && (ast.right.type === 'var' || ast.right.type === 'const' || ast.right.type === 'call' || ast.right.type === 'ucall')) ||
            (ast.implicit && ast.right.type !== 'num');
          res = hideDot ? (ml + mr) : (ml + ' \\cdot ' + mr);
        } else {
          var al = astToLatex(ast.left, myPrec, false);
          var ar = astToLatex(ast.right, myPrec, true);
          res = al + ' ' + ast.op + ' ' + ar;
        }
        break;
      }
      case 'call': {
        if (ast.name === 'sqrt') {
          res = '\\sqrt{' + astToLatex(ast.args[0], 0) + '}';
        } else if (ast.name === 'cbrt') {
          res = '\\sqrt[3]{' + astToLatex(ast.args[0], 0) + '}';
        } else if (ast.name === 'abs') {
          res = '\\left|' + astToLatex(ast.args[0], 0) + '\\right|';
        } else if (ast.name === 'log' && ast.args.length === 2) {
          res = '\\log_{' + astToLatex(ast.args[1], 0) + '}\\left(' + astToLatex(ast.args[0], 0) + '\\right)';
        } else {
          var fnTex = LATEX_FUNCS[ast.name] || '\\operatorname{' + ast.name + '}';
          var argsTex = ast.args.map(function (a) { return astToLatex(a, 0); }).join(', ');
          res = fnTex + '\\left(' + argsTex + '\\right)';
        }
        break;
      }
      case 'ucall': {
        var uArgs = ast.args.map(function (a) { return astToLatex(a, 0); }).join(', ');
        res = ast.name + '\\left(' + uArgs + '\\right)';
        break;
      }
    }

    var needParens =
      (myPrec < parentPrec) ||
      (isRight && myPrec === parentPrec && ast.type === 'bin' && (ast.op === '-' || ast.op === '/'));

    if (needParens && !(ast.type === 'bin' && ast.op === '/')) {
      return '\\left(' + res + '\\right)';
    }
    return res;
  }

  /* ---------------- Classificador de linhas de entrada ---------------- */
  function splitTopRelation(raw) {
    var s = normalizeInput(raw);
    var rels = ['<=', '>=', '=', '<', '>'];
    var depth = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        for (var r = 0; r < rels.length; r++) {
          var op = rels[r];
          if (s.slice(i, i + op.length) === op) {
            return { lhs: s.slice(0, i).trim(), op: op, rhs: s.slice(i + op.length).trim() };
          }
        }
      }
    }
    return null;
  }

  function splitPointPair(inner) {
    var sep = inner.includes(';') ? ';' : ',';
    var depth = 0;
    var parts = [];
    var start = 0;
    for (var i = 0; i < inner.length; i++) {
      var ch = inner[i];
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
      else if (ch === sep && depth === 0) {
        parts.push(inner.slice(start, i).trim());
        start = i + 1;
      }
    }
    parts.push(inner.slice(start).trim());
    if (parts.length !== 2) return null;
    if (!parts[0] || !parts[1]) return null;
    return parts;
  }

  function isWrappedPoint(str) {
    var s = str.trim();
    if (s.length < 5 || s[0] !== '(' || s[s.length - 1] !== ')') return false;
    var depth = 0;
    for (var i = 0; i < s.length; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') depth--;
      if (depth === 0 && i < s.length - 1) return false;
    }
    return depth === 0 && (s.includes(',') || s.includes(';'));
  }

  function relToLatex(op) {
    if (op === '<=') return '\\le';
    if (op === '>=') return '\\ge';
    return op;
  }

  /* ---------------- Restrição de Domínio e Funções por Partes ---------------- */
  function splitTopList(str, sep) {
    var out = [], depth = 0, start = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
      else if (ch === sep && depth === 0) {
        out.push(str.slice(start, i).trim());
        start = i + 1;
      }
    }
    out.push(str.slice(start).trim());
    return out.filter(Boolean);
  }

  function parseSingleCondition(condStr, userFuncs) {
    var s = normalizeInput(condStr);
    // Suporta desigualdade encadeada: -pi <= x <= pi
    var ops = [];
    var depth = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        if (s.slice(i, i + 2) === '<=' || s.slice(i, i + 2) === '>=' || s.slice(i, i + 2) === '!=') {
          ops.push({ idx: i, op: s.slice(i, i + 2), len: 2 });
          i++;
        } else if (ch === '<' || ch === '>' || ch === '=') {
          ops.push({ idx: i, op: ch, len: 1 });
        }
      }
    }
    if (!ops.length) throw new Error('Condição inválida: "' + condStr + '"');

    var exprs = [];
    var prev = 0;
    for (var k = 0; k < ops.length; k++) {
      exprs.push(s.slice(prev, ops[k].idx).trim());
      prev = ops[k].idx + ops[k].len;
    }
    exprs.push(s.slice(prev).trim());

    var asts = exprs.map(function (e) { return parseExpression(e, { userFuncs: userFuncs }); });
    var checks = [];
    var latexParts = [astToLatex(asts[0])];
    var vars = Object.assign({}, collectVars(asts[0]));
    for (var m = 0; m < ops.length; m++) {
      checks.push({ left: asts[m], op: ops[m].op, right: asts[m + 1] });
      Object.assign(vars, collectVars(asts[m + 1]));
      latexParts.push((ops[m].op === '!=' ? '\\ne' : relToLatex(ops[m].op)) + ' ' + astToLatex(asts[m + 1]));
    }
    return { checks: checks, latex: latexParts.join(' '), vars: vars };
  }

  function evalCondList(conds, scope, ctx) {
    if (!conds || !conds.length) return true;
    for (var i = 0; i < conds.length; i++) {
      var checks = conds[i].checks;
      for (var j = 0; j < checks.length; j++) {
        var c = checks[j];
        var l = evalAst(c.left, scope, ctx);
        var r = evalAst(c.right, scope, ctx);
        if (!isFinite(l) || !isFinite(r)) return false;
        if (c.op === '<' && !(l < r)) return false;
        if (c.op === '<=' && !(l <= r + 1e-12)) return false;
        if (c.op === '>' && !(l > r)) return false;
        if (c.op === '>=' && !(l >= r - 1e-12)) return false;
        if (c.op === '=' && !(Math.abs(l - r) < 1e-9)) return false;
        if (c.op === '!=' && !(Math.abs(l - r) > 1e-9)) return false;
      }
    }
    return true;
  }

  function extractTrailingDomain(str) {
    var s = str.trim();
    if (!s.endsWith('}')) return { body: s, domainStr: null };
    var depth = 0, openIdx = -1;
    for (var i = s.length - 1; i >= 0; i--) {
      if (s[i] === '}') depth++;
      else if (s[i] === '{') {
        depth--;
        if (depth === 0) { openIdx = i; break; }
      }
    }
    if (openIdx <= 0) return { body: s, domainStr: null };
    var body = s.slice(0, openIdx).trim();
    var inside = s.slice(openIdx + 1, -1).trim();
    if (!inside || inside.includes(':')) return { body: s, domainStr: null };
    // Garante que não é um = { ... } (isso é função por partes!)
    if (body.endsWith('=')) return { body: s, domainStr: null };
    return { body: body, domainStr: inside };
  }

  function parsePiecewise(rhs, userFuncs) {
    var s = rhs.trim();
    if (!(s.startsWith('{') && s.endsWith('}'))) return null;
    var items = splitTopList(s.slice(1, -1), ',');
    if (!items.length) throw new Error('Chaves de função por partes vazias.');
    var branches = [];
    var vars = {};
    for (var i = 0; i < items.length; i++) {
      var colonIdx = -1, depth = 0;
      for (var j = 0; j < items[i].length; j++) {
        var ch = items[i][j];
        if (ch === '(' || ch === '[') depth++;
        else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
        else if (ch === ':' && depth === 0) { colonIdx = j; break; }
      }
      if (colonIdx !== -1) {
        var cond = parseSingleCondition(items[i].slice(0, colonIdx), userFuncs);
        var exprAst = parseExpression(items[i].slice(colonIdx + 1), { userFuncs: userFuncs });
        Object.assign(vars, cond.vars, collectVars(exprAst));
        branches.push({ cond: cond, ast: exprAst, latex: astToLatex(exprAst) + ', & ' + cond.latex });
      } else {
        var fbAst = parseExpression(items[i], { userFuncs: userFuncs });
        Object.assign(vars, collectVars(fbAst));
        branches.push({ cond: null, ast: fbAst, latex: astToLatex(fbAst) + ', & \\text{caso contr.}' });
      }
    }
    return {
      branches: branches,
      vars: vars,
      latex: '\\begin{cases}' + branches.map(function (b) { return b.latex; }).join(' \\\\ ') + '\\end{cases}'
    };
  }

  function evalPiecewise(branches, scope, ctx) {
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      if (!b.cond || evalCondList([b.cond], scope, ctx)) {
        return evalAst(b.ast, scope, ctx);
      }
    }
    return NaN;
  }

  function parseLine(raw, opts) {
    opts = opts || {};
    var userFuncs = opts.userFuncs || {};
    var trimmed = String(raw || '').trim();
    if (!trimmed) return { kind: 'empty', raw: raw, latex: '', params: [] };

    try {
      // Extrai eventual restrição de domínio no final: ex. y = x^2 {x >= 0}
      var domSplit = extractTrailingDomain(trimmed);
      var domainConds = null;
      var domainVars = {};
      var domainLatex = '';
      if (domSplit.domainStr) {
        domainConds = splitTopList(domSplit.domainStr, ',').map(function (c) {
          var parsedC = parseSingleCondition(c, userFuncs);
          Object.assign(domainVars, parsedC.vars);
          return parsedC;
        });
        domainLatex = ' \\;\\left\\{' + domainConds.map(function (c) { return c.latex; }).join(',\\; ') + '\\right\\}';
        trimmed = domSplit.body;
      }

      var rel = splitTopRelation(trimmed);

      // 1) Ponto nomeado ou paramétrica nomeada: P = (2, 4) ou (cos(t), sen(t))
      if (rel && rel.op === '=' && /^[a-zA-Z][a-zA-Z0-9_]{0,3}$/.test(rel.lhs) && isWrappedPoint(rel.rhs)) {
        var pair = splitPointPair(rel.rhs.slice(1, -1));
        if (pair) {
          var pxAst = parseExpression(pair[0], { userFuncs: userFuncs });
          var pyAst = parseExpression(pair[1], { userFuncs: userFuncs });
          var pv = Object.assign({}, collectVars(pxAst), collectVars(pyAst), domainVars);
          if (pv.t) {
            delete pv.t; delete pv.x; delete pv.y;
            return {
              kind: 'parametric',
              label: rel.lhs,
              xAst: pxAst,
              yAst: pyAst,
              params: Object.keys(pv).sort(),
              domain: domainConds,
              latex: rel.lhs + '(t) = \\left(' + astToLatex(pxAst) + ',\\; ' + astToLatex(pyAst) + '\\right)' + domainLatex,
              raw: raw
            };
          }
          delete pv.x; delete pv.y;
          return {
            kind: 'point',
            label: rel.lhs,
            xAst: pxAst,
            yAst: pyAst,
            params: Object.keys(pv).sort(),
            latex: rel.lhs + ' = \\left(' + astToLatex(pxAst) + ',\\; ' + astToLatex(pyAst) + '\\right)',
            raw: raw
          };
        }
      }

      // 2) Ponto anônimo ou curva paramétrica: (2, 4) ou (cos(t), sen(t))
      if (!rel && isWrappedPoint(trimmed)) {
        var apair = splitPointPair(trimmed.slice(1, -1));
        if (apair) {
          var axAst = parseExpression(apair[0], { userFuncs: userFuncs });
          var ayAst = parseExpression(apair[1], { userFuncs: userFuncs });
          var apv = Object.assign({}, collectVars(axAst), collectVars(ayAst), domainVars);
          if (apv.t) {
            delete apv.t; delete apv.x; delete apv.y;
            return {
              kind: 'parametric',
              label: '',
              xAst: axAst,
              yAst: ayAst,
              params: Object.keys(apv).sort(),
              domain: domainConds,
              latex: '\\left(' + astToLatex(axAst) + ',\\; ' + astToLatex(ayAst) + '\\right)' + domainLatex,
              raw: raw
            };
          }
          delete apv.x; delete apv.y;
          return {
            kind: 'point',
            label: '',
            xAst: axAst,
            yAst: ayAst,
            params: Object.keys(apv).sort(),
            latex: '\\left(' + astToLatex(axAst) + ',\\; ' + astToLatex(ayAst) + '\\right)',
            raw: raw
          };
        }
      }

      // 3) Com relação (=, <, <=, >, >=)
      if (rel) {
        if (!rel.lhs || !rel.rhs) throw new Error('Complete os dois lados da relação.');

        // 3p) Função polar: r = f(theta) ou r = f(t)
        if (rel.op === '=' && rel.lhs === 'r') {
          var polAst = parseExpression(rel.rhs, { userFuncs: userFuncs });
          var polVars = Object.assign({}, collectVars(polAst), domainVars);
          var polArg = polVars.theta ? 'theta' : (polVars.t ? 't' : 'theta');
          delete polVars.theta; delete polVars.t; delete polVars.x; delete polVars.y;
          return {
            kind: 'polar',
            argName: polArg,
            ast: polAst,
            params: Object.keys(polVars).sort(),
            domain: domainConds,
            latex: 'r = ' + astToLatex(polAst) + domainLatex,
            raw: raw
          };
        }

        // 3pw) Função por partes: y = {x < 0: -x, x >= 0: x^2} ou f(x) = { ... }
        var pwFnMatch = rel.lhs.match(/^([a-zA-Z])\s*\(\s*([a-zA-Z])\s*\)$/);
        if (rel.op === '=' && (rel.lhs === 'y' || (pwFnMatch && !FUNC_ALIASES[pwFnMatch[1].toLowerCase()])) && rel.rhs.trim().startsWith('{')) {
          var pw = parsePiecewise(rel.rhs, userFuncs);
          if (pw) {
            var pwName = pwFnMatch ? pwFnMatch[1] : 'y';
            var pwArg = pwFnMatch ? pwFnMatch[2] : 'x';
            var pwParams = Object.assign({}, pw.vars, domainVars);
            delete pwParams[pwArg]; delete pwParams.x; delete pwParams.y;
            return {
              kind: 'explicit',
              isPiecewise: true,
              branches: pw.branches,
              funcName: pwName,
              argName: pwArg,
              ast: null,
              domain: domainConds,
              params: Object.keys(pwParams).sort(),
              latex: (pwFnMatch ? pwName + '(' + pwArg + ')' : 'y') + ' = ' + pw.latex + domainLatex,
              raw: raw
            };
          }
        }

        // 3a) Função nomeada: f(x) = ...
        var fnMatch = rel.lhs.match(/^([a-zA-Z])\s*\(\s*([a-zA-Z])\s*\)$/);
        if (rel.op === '=' && fnMatch && !FUNC_ALIASES[fnMatch[1].toLowerCase()]) {
          var fname = fnMatch[1];
          var farg = fnMatch[2];
          var rhsAst = parseExpression(rel.rhs, { userFuncs: userFuncs });
          var fvars = Object.assign({}, collectVars(rhsAst), domainVars);
          delete fvars[farg];
          delete fvars.x;
          return {
            kind: 'explicit',
            funcName: fname,
            argName: farg,
            ast: rhsAst,
            domain: domainConds,
            params: Object.keys(fvars).sort(),
            latex: fname + '(' + farg + ') = ' + astToLatex(rhsAst) + domainLatex,
            raw: raw
          };
        }

        var lhsAst = parseExpression(rel.lhs, { userFuncs: userFuncs });
        var rhsAst2 = parseExpression(rel.rhs, { userFuncs: userFuncs });
        var lVars = collectVars(lhsAst);
        var rVars = collectVars(rhsAst2);
        var allVars = Object.assign({}, lVars, rVars, domainVars);

        // 3b) Atribuição de parâmetro: a = 2
        if (
          rel.op === '=' &&
          lhsAst.type === 'var' &&
          lhsAst.name !== 'x' &&
          lhsAst.name !== 'y' &&
          !rVars.x &&
          !rVars.y &&
          !rVars[lhsAst.name] &&
          !domainConds
        ) {
          var val = evalAst(rhsAst2, opts.params || {}, { angleMode: opts.angleMode, userFuncs: userFuncs });
          var pvars = Object.assign({}, rVars);
          return {
            kind: 'assignment',
            name: lhsAst.name,
            ast: rhsAst2,
            value: val,
            params: Object.keys(pvars).sort(),
            latex: lhsAst.name + ' = ' + astToLatex(rhsAst2),
            raw: raw
          };
        }

        var isIneq = rel.op !== '=';

        // 3c) y = f(x) ou y > f(x)
        if (lhsAst.type === 'var' && lhsAst.name === 'y' && !rVars.y) {
          var py = Object.assign({}, rVars, domainVars);
          delete py.x;
          return {
            kind: isIneq ? 'inequality_y' : 'explicit',
            op: rel.op,
            funcName: 'y',
            argName: 'x',
            ast: rhsAst2,
            domain: domainConds,
            params: Object.keys(py).sort(),
            latex: 'y ' + relToLatex(rel.op) + ' ' + astToLatex(rhsAst2) + domainLatex,
            raw: raw
          };
        }

        // 3d) f(x) = y
        if (rhsAst2.type === 'var' && rhsAst2.name === 'y' && !lVars.y) {
          var invOp = { '=': '=', '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[rel.op];
          var pyl = Object.assign({}, lVars, domainVars);
          delete pyl.x;
          return {
            kind: isIneq ? 'inequality_y' : 'explicit',
            op: invOp,
            funcName: 'y',
            argName: 'x',
            ast: lhsAst,
            domain: domainConds,
            params: Object.keys(pyl).sort(),
            latex: astToLatex(lhsAst) + ' ' + relToLatex(rel.op) + ' y' + domainLatex,
            raw: raw
          };
        }

        // 3e) x = g(y) ou x = c (reta vertical!)
        if (lhsAst.type === 'var' && lhsAst.name === 'x' && !rVars.x) {
          var px = Object.assign({}, rVars, domainVars);
          delete px.y;
          return {
            kind: isIneq ? 'inequality_x' : 'explicit_x',
            op: rel.op,
            ast: rhsAst2,
            domain: domainConds,
            params: Object.keys(px).sort(),
            latex: 'x ' + relToLatex(rel.op) + ' ' + astToLatex(rhsAst2) + domainLatex,
            raw: raw
          };
        }

        // 3f) Implícita geral: LHS - RHS = 0
        var diffAst = { type: 'bin', op: '-', left: lhsAst, right: rhsAst2 };
        var pImp = Object.assign({}, allVars);
        delete pImp.x;
        delete pImp.y;
        return {
          kind: isIneq ? 'inequality_implicit' : 'implicit',
          op: rel.op,
          lhsAst: lhsAst,
          rhsAst: rhsAst2,
          ast: diffAst,
          domain: domainConds,
          params: Object.keys(pImp).sort(),
          latex: astToLatex(lhsAst) + ' ' + relToLatex(rel.op) + ' ' + astToLatex(rhsAst2) + domainLatex,
          raw: raw
        };
      }

      // 4) Expressão livre (sem =)
      var bareAst = parseExpression(trimmed, { userFuncs: userFuncs });
      var bVars = Object.assign({}, collectVars(bareAst), domainVars);
      if (bVars.y && !bVars.x) {
        delete bVars.x; delete bVars.y;
        return {
          kind: 'implicit',
          op: '=',
          ast: bareAst,
          domain: domainConds,
          params: Object.keys(bVars).sort(),
          latex: astToLatex(bareAst) + ' = 0' + domainLatex,
          raw: raw
        };
      }
      delete bVars.x; delete bVars.y;
      return {
        kind: 'explicit',
        funcName: '',
        argName: 'x',
        ast: bareAst,
        domain: domainConds,
        params: Object.keys(bVars).sort(),
        latex: astToLatex(bareAst) + domainLatex,
        raw: raw
      };
    } catch (err) {
      return {
        kind: 'error',
        error: err && err.message ? err.message : 'Expressão inválida.',
        latex: '',
        params: [],
        raw: raw
      };
    }
  }

  function evalParsedAt(parsed, xOrParam, params, ctx) {
    if (!parsed) return NaN;
    var scope = Object.assign({}, params);
    var arg = parsed.argName || 'x';
    scope[arg] = xOrParam;
    if (parsed.domain && !evalCondList(parsed.domain, scope, ctx)) return NaN;
    if (parsed.isPiecewise && parsed.branches) {
      return evalPiecewise(parsed.branches, scope, ctx);
    }
    if (!parsed.ast) return NaN;
    return evalAst(parsed.ast, scope, ctx);
  }

  /* ---------------- Cálculo Numérico & Regressão (Etapa 2) ---------------- */
  function numericalDerivative(fn, x0) {
    var h = Math.max(1e-5, Math.abs(x0) * 1e-5);
    var f1 = fn(x0 + h);
    var f2 = fn(x0 - h);
    if (!isFinite(f1) || !isFinite(f2)) {
      var f0 = fn(x0);
      if (isFinite(f1) && isFinite(f0)) return (f1 - f0) / h;
      if (isFinite(f0) && isFinite(f2)) return (f0 - f2) / h;
      return NaN;
    }
    return (f1 - f2) / (2 * h);
  }

  // Integral definida via regra de Simpson composta
  function definiteIntegral(fn, a, b, subIntervals) {
    if (!isFinite(a) || !isFinite(b) || Math.abs(b - a) < 1e-12) return 0;
    var sign = 1;
    var lo = a, hi = b;
    if (lo > hi) { lo = b; hi = a; sign = -1; }
    var n = Math.max(40, (subIntervals || 200) | 0);
    if (n % 2 === 1) n++;
    var h = (hi - lo) / n;
    var sum = 0;
    for (var i = 0; i <= n; i++) {
      var x = lo + i * h;
      var y = fn(x);
      if (!isFinite(y)) continue;
      var w = (i === 0 || i === n) ? 1 : (i % 2 === 1 ? 4 : 2);
      sum += w * y;
    }
    return sign * (h / 3) * sum;
  }

  function linearRegression(points) {
    var valid = (points || []).filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    var n = valid.length;
    if (n < 2) return null;
    var sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (var i = 0; i < n; i++) {
      sx += valid[i].x;
      sy += valid[i].y;
      sxx += valid[i].x * valid[i].x;
      sxy += valid[i].x * valid[i].y;
    }
    var denom = n * sxx - sx * sx;
    if (Math.abs(denom) < 1e-12) return null;
    var a = (n * sxy - sx * sy) / denom;
    var b = (sy - a * sx) / n;
    var meanY = sy / n;
    var ssTot = 0, ssRes = 0;
    for (var j = 0; j < n; j++) {
      var pred = a * valid[j].x + b;
      ssTot += (valid[j].y - meanY) * (valid[j].y - meanY);
      ssRes += (valid[j].y - pred) * (valid[j].y - pred);
    }
    var r2 = ssTot < 1e-12 ? 1 : Math.max(0, 1 - ssRes / ssTot);
    return {
      kind: 'linear', a: a, b: b, r2: r2,
      fn: function (x) { return a * x + b; },
      latex: 'y = ' + fmtNumLatex(a, 2) + 'x ' + (b >= 0 ? '+ ' : '- ') + fmtNumLatex(Math.abs(b), 2)
    };
  }

  function solveLinearSystem(M) {
    var n = M.length;
    var A = M.map(function (row) { return row.slice(); });
    for (var col = 0; col < n; col++) {
      var pivot = col;
      for (var row = col + 1; row < n; row++) {
        if (Math.abs(A[row][col]) > Math.abs(A[pivot][col])) pivot = row;
      }
      if (Math.abs(A[pivot][col]) < 1e-12) return null;
      var tmp = A[col]; A[col] = A[pivot]; A[pivot] = tmp;
      for (var r2 = col + 1; r2 < n; r2++) {
        var f = A[r2][col] / A[col][col];
        for (var c2 = col; c2 <= n; c2++) A[r2][c2] -= f * A[col][c2];
      }
    }
    var x = new Array(n).fill(0);
    for (var r = n - 1; r >= 0; r--) {
      var sum = A[r][n];
      for (var c = r + 1; c < n; c++) sum -= A[r][c] * x[c];
      x[r] = sum / A[r][r];
    }
    return x;
  }

  function computeR2(valid, fn) {
    var n = valid.length;
    if (!n) return 0;
    var sy = 0;
    for (var i = 0; i < n; i++) sy += valid[i].y;
    var meanY = sy / n;
    var ssTot = 0, ssRes = 0;
    for (var j = 0; j < n; j++) {
      var pred = fn(valid[j].x);
      ssTot += (valid[j].y - meanY) * (valid[j].y - meanY);
      ssRes += (valid[j].y - pred) * (valid[j].y - pred);
    }
    return ssTot < 1e-12 ? 1 : Math.max(0, 1 - ssRes / ssTot);
  }

  function exponentialRegression(points) {
    // y = a * e^(b*x) => ln(y) = ln(a) + b*x (para y > 0)
    var valid = (points || []).filter(function (p) { return isFinite(p.x) && isFinite(p.y) && p.y > 0; });
    var n = valid.length;
    if (n < 2) return null;
    var sx = 0, slny = 0, sxx = 0, sxlny = 0;
    for (var i = 0; i < n; i++) {
      var ly = Math.log(valid[i].y);
      sx += valid[i].x;
      slny += ly;
      sxx += valid[i].x * valid[i].x;
      sxlny += valid[i].x * ly;
    }
    var denom = n * sxx - sx * sx;
    if (Math.abs(denom) < 1e-12) return null;
    var b = (n * sxlny - sx * slny) / denom;
    var a = Math.exp((slny - b * sx) / n);
    var fn = function (x) { return a * Math.exp(b * x); };
    var r2 = computeR2(valid, fn);
    return {
      kind: 'exponential', a: a, b: b, r2: r2,
      fn: fn,
      latex: 'y = ' + fmtNumLatex(a, 2) + ' \\cdot e^{' + fmtNumLatex(b, 3) + 'x}'
    };
  }

  function cubicRegression(points) {
    var valid = (points || []).filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    var n = valid.length;
    if (n < 4) return null;
    var s = [0, 0, 0, 0, 0, 0, 0];
    var sy = [0, 0, 0, 0];
    for (var i = 0; i < n; i++) {
      var x = valid[i].x, y = valid[i].y;
      var xp = 1;
      for (var k = 0; k <= 6; k++) {
        s[k] += xp;
        if (k <= 3) sy[k] += xp * y;
        xp *= x;
      }
    }
    var M = [
      [s[6], s[5], s[4], s[3], sy[3]],
      [s[5], s[4], s[3], s[2], sy[2]],
      [s[4], s[3], s[2], s[1], sy[1]],
      [s[3], s[2], s[1], s[0], sy[0]]
    ];
    var coef = solveLinearSystem(M);
    if (!coef) return null;
    var a = coef[0], b = coef[1], c = coef[2], d = coef[3];
    var fn = function (x) { return ((a * x + b) * x + c) * x + d; };
    var r2 = computeR2(valid, fn);
    var parts = [fmtNumLatex(a, 2) + 'x^{3}'];
    parts.push((b >= 0 ? ' + ' : ' - ') + fmtNumLatex(Math.abs(b), 2) + 'x^{2}');
    parts.push((c >= 0 ? ' + ' : ' - ') + fmtNumLatex(Math.abs(c), 2) + 'x');
    parts.push((d >= 0 ? ' + ' : ' - ') + fmtNumLatex(Math.abs(d), 2));
    return {
      kind: 'cubic', a: a, b: b, c: c, d: d, r2: r2,
      fn: fn,
      latex: 'y = ' + parts.join('')
    };
  }

  function tableStats(points) {
    var valid = (points || []).filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    var n = valid.length;
    if (!n) return null;
    var xs = valid.map(function (p) { return p.x; }).sort(function (a, b) { return a - b; });
    var ys = valid.map(function (p) { return p.y; }).sort(function (a, b) { return a - b; });
    var mean = function (arr) { return arr.reduce(function (s, v) { return s + v; }, 0) / arr.length; };
    var median = function (arr) {
      var m = Math.floor(arr.length / 2);
      return arr.length % 2 === 1 ? arr[m] : 0.5 * (arr[m - 1] + arr[m]);
    };
    var quartiles = function (arr) {
      var q2 = median(arr);
      if (arr.length < 2) return { q1: q2, q2: q2, q3: q2, iqr: 0 };
      var mid = Math.floor(arr.length / 2);
      var low = arr.slice(0, mid);
      var high = arr.length % 2 === 0 ? arr.slice(mid) : arr.slice(mid + 1);
      var q1 = low.length ? median(low) : q2;
      var q3 = high.length ? median(high) : q2;
      return { q1: q1, q2: q2, q3: q3, iqr: q3 - q1 };
    };
    var varPop = function (arr, mu) {
      if (!arr.length) return 0;
      return arr.reduce(function (s, v) { return s + (v - mu) * (v - mu); }, 0) / arr.length;
    };
    var varSam = function (arr, mu) {
      if (arr.length < 2) return 0;
      return arr.reduce(function (s, v) { return s + (v - mu) * (v - mu); }, 0) / (arr.length - 1);
    };
    var modes = function (arr) {
      var freq = {};
      var maxF = 0;
      var order = [];
      for (var i = 0; i < arr.length; i++) {
        var key = String(Number(arr[i].toFixed(6)));
        if (!freq[key]) { freq[key] = { val: arr[i], cnt: 0 }; order.push(key); }
        freq[key].cnt++;
        if (freq[key].cnt > maxF) maxF = freq[key].cnt;
      }
      if (maxF <= 1) return [];
      return order.filter(function (k) { return freq[k].cnt === maxF; }).map(function (k) { return freq[k].val; });
    };
    var buildBins = function (arr) {
      if (!arr.length) return [];
      var lo = arr[0], hi = arr[arr.length - 1];
      if (Math.abs(hi - lo) < 1e-9) {
        return [{ x0: lo - 0.5, x1: lo + 0.5, count: arr.length }];
      }
      var k = Math.max(2, Math.min(10, Math.ceil(1 + 3.322 * Math.log10(arr.length))));
      var bw = (hi - lo) / k;
      var bins = [];
      for (var bi = 0; bi < k; bi++) {
        bins.push({ x0: lo + bi * bw, x1: lo + (bi + 1) * bw, mid: lo + (bi + 0.5) * bw, count: 0 });
      }
      for (var j = 0; j < arr.length; j++) {
        var idx = Math.min(k - 1, Math.floor((arr[j] - lo) / bw));
        bins[idx].count++;
      }
      return bins;
    };

    var mx = mean(xs), my = mean(ys);
    var vpx = varPop(xs, mx), vsx = varSam(xs, mx);
    var vpy = varPop(ys, my), vsy = varSam(ys, my);
    var qx = quartiles(xs), qy = quartiles(ys);
    var lowFenceY = qy.q1 - 1.5 * qy.iqr;
    var highFenceY = qy.q3 + 1.5 * qy.iqr;
    var outliersY = ys.filter(function (v) { return v < lowFenceY - 1e-9 || v > highFenceY + 1e-9; });
    var inliersY = ys.filter(function (v) { return v >= lowFenceY - 1e-9 && v <= highFenceY + 1e-9; });
    var binsArr = buildBins(ys);
    var accF = 0;
    var freqTable = binsArr.map(function (b) {
      if (b.mid === undefined) b.mid = 0.5 * (b.x0 + b.x1);
      accF += b.count;
      var fr = (b.count / n) * 100;
      var Fr = (accF / n) * 100;
      return { x0: b.x0, x1: b.x1, mid: b.mid, fi: b.count, Fi: accF, frPct: fr, FrPct: Fr };
    });
    return {
      n: n,
      meanX: mx, meanY: my,
      medX: qx.q2, medY: qy.q2,
      modeY: modes(ys),
      varPopX: vpx, varSamX: vsx,
      varPopY: vpy, varSamY: vsy,
      sdPopY: Math.sqrt(vpy), sdSamY: Math.sqrt(vsy),
      sdX: Math.sqrt(vsx), sdY: Math.sqrt(vsy),
      minX: xs[0], maxX: xs[n - 1], rangeX: xs[n - 1] - xs[0],
      minY: ys[0], maxY: ys[n - 1], rangeY: ys[n - 1] - ys[0],
      q1X: qx.q1, q2X: qx.q2, q3X: qx.q3,
      q1Y: qy.q1, q2Y: qy.q2, q3Y: qy.q3, iqrY: qy.iqr,
      lowFenceY: lowFenceY, highFenceY: highFenceY,
      whiskerLowY: inliersY.length ? inliersY[0] : ys[0],
      whiskerHighY: inliersY.length ? inliersY[inliersY.length - 1] : ys[n - 1],
      outliersY: outliersY,
      bins: binsArr,
      freqTable: freqTable
    };
  }

  function quadraticRegression(points) {
    var valid = (points || []).filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    var n = valid.length;
    if (n < 3) return null;
    var s0 = n, s1 = 0, s2 = 0, s3 = 0, s4 = 0, sy = 0, sxy = 0, sx2y = 0;
    for (var i = 0; i < n; i++) {
      var x = valid[i].x, y = valid[i].y, x2 = x * x;
      s1 += x; s2 += x2; s3 += x2 * x; s4 += x2 * x2;
      sy += y; sxy += x * y; sx2y += x2 * y;
    }
    // Eliminação gaussiana 3x3
    var M = [
      [s4, s3, s2, sx2y],
      [s3, s2, s1, sxy],
      [s2, s1, s0, sy]
    ];
    for (var col = 0; col < 3; col++) {
      var pivot = col;
      for (var row = col + 1; row < 3; row++) {
        if (Math.abs(M[row][col]) > Math.abs(M[pivot][col])) pivot = row;
      }
      if (Math.abs(M[pivot][col]) < 1e-12) return null;
      var tmp = M[col]; M[col] = M[pivot]; M[pivot] = tmp;
      for (var r2 = col + 1; r2 < 3; r2++) {
        var f = M[r2][col] / M[col][col];
        for (var c2 = col; c2 < 4; c2++) M[r2][c2] -= f * M[col][c2];
      }
    }
    var coef = [0, 0, 0];
    for (var r = 2; r >= 0; r--) {
      var sum = M[r][3];
      for (var c = r + 1; c < 3; c++) sum -= M[r][c] * coef[c];
      coef[r] = sum / M[r][r];
    }
    var a = coef[0], b = coef[1], cc = coef[2];
    var meanY = sy / n;
    var ssTot = 0, ssRes = 0;
    for (var j = 0; j < n; j++) {
      var pred = a * valid[j].x * valid[j].x + b * valid[j].x + cc;
      ssTot += (valid[j].y - meanY) * (valid[j].y - meanY);
      ssRes += (valid[j].y - pred) * (valid[j].y - pred);
    }
    var r2v = ssTot < 1e-12 ? 1 : Math.max(0, 1 - ssRes / ssTot);
    return {
      kind: 'quadratic', a: a, b: b, c: cc, r2: r2v,
      fn: function (x) { return a * x * x + b * x + cc; },
      latex: 'y = ' + fmtNumLatex(a, 2) + 'x^{2} ' + (b >= 0 ? '+ ' : '- ') + fmtNumLatex(Math.abs(b), 2) + 'x ' + (cc >= 0 ? '+ ' : '- ') + fmtNumLatex(Math.abs(cc), 2)
    };
  }

  /* ---------------- Formatação Automática de Notas (Texto Simples -> KaTeX) ---------------- */
  function hasUnknownProseWord(chunk) {
    // Palavras com 2+ letras (incluindo acentos) que não sejam funções/constantes matemáticas
    var words = chunk.match(/[a-zA-ZÀ-ÿ]{2,}/g) || [];
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var low = w.toLowerCase();
      if (/[à-ÿÀ-ß]/.test(w)) return true;
      if (FUNC_ALIASES[low] || low === 'pi' || low === 'tau' || low === 'theta' || low === 'delta') continue;
      // Permite monômios curtos tipo "ac", "ab", "xy", "dx"
      if (w.length <= 2 && !/^(de|do|da|em|no|na|um|os|as|se|ou|ao|ei|já|eu|tu|ir|vi|vá)$/i.test(w)) continue;
      // Qualquer palavra de 3+ letras que não é função matemática é texto em português!
      if (w.length >= 3) return true;
    }
    return false;
  }

  function tryMathToLatex(rawChunk) {
    var chunk = rawChunk.trim();
    if (!chunk) return null;
    if (/^[a-zA-ZÀ-ÿ]{2,}-[a-zA-ZÀ-ÿ]{1,}/.test(chunk) && !/[0-9=<>+*^/]/.test(chunk)) return null;
    if (hasUnknownProseWord(chunk)) return null;

    if (/^[a-zA-ZÀ-ÿ]+$/.test(chunk)) {
      var low = chunk.toLowerCase();
      if (low === 'pi') return '\\pi';
      if (low === 'theta') return '\\theta';
      if (low === 'delta') return '\\Delta';
      return null;
    }
    var parsed = parseLine(chunk);
    if (parsed && parsed.kind !== 'error' && parsed.latex) {
      return parsed.latex;
    }
    if (/[=<>≤≥≠]/.test(chunk) && /^[0-9a-zA-ZπθΔ+\-*/^().,;:\s=<>≤≥≠!√]+$/.test(chunk)) {
      return chunk
        .replace(/<=/g, ' \\le ').replace(/≥/g, ' \\ge ').replace(/>=/g, ' \\ge ')
        .replace(/≤/g, ' \\le ').replace(/!=/g, ' \\ne ').replace(/≠/g, ' \\ne ')
        .replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
        .replace(/pi\b/gi, '\\pi').replace(/theta\b/gi, '\\theta').replace(/delta\b/gi, '\\Delta')
        .replace(/\*/g, ' \\cdot ');
    }
    return null;
  }

  function autoFormatNoteHtml(text) {
    var src = String(text || '');
    var katexRender = function (tex) {
      if (global.katex) {
        try { return global.katex.renderToString(tex, { throwOnError: false }); }
        catch (_) {}
      }
      return '<code>' + tex.replace(/</g, '&lt;') + '</code>';
    };

    var placeholders = [];
    var protectedTxt = src.replace(/\$([^$]+)\$/g, function (_, tex) {
      placeholders.push(katexRender(tex));
      return '@@K' + (placeholders.length - 1) + '@@';
    }).replace(/`([^`]+)`/g, function (_, code) {
      var esc = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      placeholders.push('<code>' + esc + '</code>');
      return '@@K' + (placeholders.length - 1) + '@@';
    });

    var trimmedAll = protectedTxt.trim();
    if (trimmedAll && !trimmedAll.includes('@@K') && !/\n/.test(trimmedAll)) {
      var wholeMath = tryMathToLatex(trimmedAll);
      if (wholeMath) return katexRender(wholeMath);
    }

    var atom = '(?:(?:sqrt|raiz|cbrt|sen|sin|cos|tg|tan|cotg|sec|cossec|arcsen|arccos|arctg|log_[0-9a-zA-Z]+|log|ln|abs|floor|ceil)\\s*\\([^)]*\\)|[0-9]+(?:\\.[0-9]+|,[0-9]+)?[a-zA-Z]{0,2}|\\b(?:pi|theta|delta)\\b|\\([^()]*\\)|[a-zA-Z]{1,2}(?![a-zA-ZÀ-ÿ]))';
    var opPat = '(?:<=|>=|!=|[+\\-*/^=<>!×·÷≤≥≠])';
    var mathRe = new RegExp(atom + '(?:\\s*' + opPat + '\\s*' + atom + ')*', 'gi');

    var lines = protectedTxt.split('\n').map(function (line) {
      var tLine = line.trim();
      if (tLine && !tLine.includes('@@K')) {
        var lineTex = tryMathToLatex(tLine);
        if (lineTex) return katexRender(lineTex);
      }

      var work = line.replace(/\*\*(.+?)\*\*/g, function (_, b) {
        placeholders.push('<strong>' + b.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</strong>');
        return '@@K' + (placeholders.length - 1) + '@@';
      });

      var result = '';
      var lastIdx = 0;
      var m;
      mathRe.lastIndex = 0;
      while ((m = mathRe.exec(work)) !== null) {
        var idx = m.index;
        var rawM = m[0];
        var hasOp = /[+\-*/^=<>×·÷≤≥≠!]|\b(?:sqrt|raiz|cbrt|sen|sin|cos|tg|tan|log|ln|pi|theta|delta)\b/i.test(rawM);
        var beforeCh = idx > 0 ? work[idx - 1] : '';
        var afterCh = idx + rawM.length < work.length ? work[idx + rawM.length] : '';
        var attachedToWord = /[a-zA-ZÀ-ÿ@]/.test(beforeCh) || /[a-zA-ZÀ-ÿ@]/.test(afterCh);
        if (!hasOp || attachedToWord) continue;
        // Ignora palavra hifenizada (ex.: passo-a-passo)
        if (/^[a-zA-ZÀ-ÿ]+-[a-zA-ZÀ-ÿ]+/.test(rawM)) continue;
        var tex = tryMathToLatex(rawM);
        if (tex) {
          result += work.slice(lastIdx, idx).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          result += katexRender(tex);
          lastIdx = idx + rawM.length;
        }
      }
      result += work.slice(lastIdx).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return result.replace(/->/g, '→');
    });

    var out = lines.join('<br>');
    out = out.replace(/@@K(\d+)@@/g, function (_, idx) {
      return placeholders[parseInt(idx, 10)] || '';
    });
    return out;
  }

  /* ---------------- Utilitários de Análise (Pontos Notáveis) ---------------- */
  function refineRoot(fn, a, b, fa, fb) {
    var lo = a, hi = b, flo = fa, fhi = fb;
    for (var i = 0; i < 36; i++) {
      var mid = (lo + hi) * 0.5;
      var fm = fn(mid);
      if (!isFinite(fm)) return null;
      if (Math.abs(fm) < 1e-10 || Math.abs(hi - lo) < 1e-9) return mid;
      if ((flo <= 0 && fm >= 0) || (flo >= 0 && fm <= 0)) {
        hi = mid; fhi = fm;
      } else {
        lo = mid; flo = fm;
      }
    }
    return (lo + hi) * 0.5;
  }

  function refineExtremum(fn, a, b, isMax) {
    var phi = (Math.sqrt(5) - 1) / 2;
    var c = b - phi * (b - a);
    var d = a + phi * (b - a);
    var fc = fn(c), fd = fn(d);
    for (var i = 0; i < 32; i++) {
      if (!isFinite(fc) || !isFinite(fd)) return null;
      var goLeft = isMax ? (fc > fd) : (fc < fd);
      if (goLeft) {
        b = d; d = c; fd = fc;
        c = b - phi * (b - a);
        fc = fn(c);
      } else {
        a = c; c = d; fc = fd;
        d = a + phi * (b - a);
        fd = fn(d);
      }
    }
    var x = (a + b) * 0.5;
    var y = fn(x);
    return isFinite(y) ? { x: x, y: y } : null;
  }

  function dedupePoints(list, tol) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var dup = false;
      for (var j = 0; j < out.length; j++) {
        if (Math.hypot(p.x - out[j].x, p.y - out[j].y) < tol && p.type === out[j].type) {
          dup = true;
          break;
        }
      }
      if (!dup) out.push(p);
    }
    return out;
  }

  function findNotablePoints(fn, xMin, xMax, yMin, yMax) {
    var steps = 420;
    var dx = (xMax - xMin) / steps;
    var tol = Math.max(1e-3, (xMax - xMin) * 0.008);
    var pts = [];

    // Intercepto Y
    if (xMin <= 0 && xMax >= 0) {
      var y0 = fn(0);
      if (isFinite(y0) && y0 >= yMin - (yMax - yMin) * 0.5 && y0 <= yMax + (yMax - yMin) * 0.5) {
        pts.push({ type: 'y-intercept', label: 'Intercepto Y', x: 0, y: y0 });
      }
    }

    var ySpan = Math.max(1e-6, yMax - yMin);
    var prevX = xMin;
    var prevY = fn(prevX);
    var prev2X = prevX, prev2Y = prevY;

    for (var i = 1; i <= steps; i++) {
      var x = xMin + i * dx;
      var y = fn(x);

      if (isFinite(prevY) && isFinite(y) && Math.abs(y - prevY) < ySpan * 4) {
        // Mudança de sinal -> raiz
        if ((prevY < 0 && y > 0) || (prevY > 0 && y < 0)) {
          var rx = refineRoot(fn, prevX, x, prevY, y);
          if (rx !== null && Math.abs(fn(rx)) < ySpan * 0.05) {
            pts.push({ type: 'root', label: 'Raiz', x: rx, y: 0 });
          }
        } else if (Math.abs(y) < 1e-6) {
          pts.push({ type: 'root', label: 'Raiz', x: x, y: 0 });
        }
      }

      // Extremos locais (inclusive raízes duplas como x^2!)
      if (i >= 2 && isFinite(prev2Y) && isFinite(prevY) && isFinite(y)) {
        if (Math.abs(prevY - prev2Y) < ySpan * 2 && Math.abs(y - prevY) < ySpan * 2) {
          var isMin = prevY < prev2Y && prevY < y;
          var isMax = prevY > prev2Y && prevY > y;
          if (isMin || isMax) {
            var ext = refineExtremum(fn, prev2X, x, isMax);
            if (ext && ext.y >= yMin - ySpan * 0.2 && ext.y <= yMax + ySpan * 0.2) {
              pts.push({
                type: isMax ? 'max' : 'min',
                label: isMax ? 'Máximo local' : 'Mínimo local',
                x: ext.x,
                y: ext.y
              });
              if (Math.abs(ext.y) < ySpan * 0.002) {
                pts.push({ type: 'root', label: 'Raiz dupla', x: ext.x, y: 0 });
              }
            }
          }
        }
      }

      prev2X = prevX; prev2Y = prevY;
      prevX = x; prevY = y;
    }

    return dedupePoints(pts, tol);
  }

  function findCurveIntersections(fnA, fnB, xMin, xMax, yMin, yMax) {
    var diff = function (x) {
      var a = fnA(x), b = fnB(x);
      if (!isFinite(a) || !isFinite(b)) return NaN;
      return a - b;
    };
    var steps = 420;
    var dx = (xMax - xMin) / steps;
    var ySpan = Math.max(1e-6, yMax - yMin);
    var tol = Math.max(1e-3, (xMax - xMin) * 0.01);
    var pts = [];

    var prevX = xMin;
    var prevD = diff(prevX);
    for (var i = 1; i <= steps; i++) {
      var x = xMin + i * dx;
      var d = diff(x);
      if (isFinite(prevD) && isFinite(d) && Math.abs(d - prevD) < ySpan * 4) {
        if ((prevD < 0 && d > 0) || (prevD > 0 && d < 0)) {
          var rx = refineRoot(diff, prevX, x, prevD, d);
          if (rx !== null) {
            var ry = fnA(rx);
            if (isFinite(ry) && Math.abs(diff(rx)) < ySpan * 0.05 && ry >= yMin - ySpan * 0.3 && ry <= yMax + ySpan * 0.3) {
              pts.push({ type: 'intersection', label: 'Interseção', x: rx, y: ry });
            }
          }
        } else if (Math.abs(d) < 1e-6) {
          var ry0 = fnA(x);
          if (isFinite(ry0) && ry0 >= yMin && ry0 <= yMax) {
            pts.push({ type: 'intersection', label: 'Interseção', x: x, y: ry0 });
          }
        }
      }
      prevX = x; prevD = d;
    }
    return dedupePoints(pts, tol);
  }

  function findVerticalIntersection(fn, x0, yMin, yMax) {
    var y = fn(x0);
    if (!isFinite(y)) return [];
    var ySpan = Math.max(1e-6, yMax - yMin);
    if (y >= yMin - ySpan * 0.2 && y <= yMax + ySpan * 0.2) {
      return [{ type: 'intersection', label: 'Interseção', x: x0, y: y }];
    }
    return [];
  }

  // Interseções entre curva explícita y=f(x) e curva implícita F(x,y)=0
  function findExplicitImplicitIntersections(fnY, evalXY, xMin, xMax, yMin, yMax) {
    var g = function (x) {
      var y = fnY(x);
      if (!isFinite(y)) return NaN;
      return evalXY(x, y);
    };
    var steps = 420;
    var dx = (xMax - xMin) / steps;
    var tol = Math.max(1e-3, (xMax - xMin) * 0.01);
    var pts = [];
    var prevX = xMin, prevG = g(prevX);
    for (var i = 1; i <= steps; i++) {
      var x = xMin + i * dx;
      var val = g(x);
      if (isFinite(prevG) && isFinite(val) && ((prevG < 0 && val > 0) || (prevG > 0 && val < 0))) {
        var rx = refineRoot(g, prevX, x, prevG, val);
        if (rx !== null) {
          var ry = fnY(rx);
          if (isFinite(ry) && ry >= yMin && ry <= yMax) {
            pts.push({ type: 'intersection', label: 'Interseção', x: rx, y: ry });
          }
        }
      }
      prevX = x; prevG = val;
    }
    return dedupePoints(pts, tol);
  }

  // Pontos notáveis de x = g(y): interceptos em X (y=0) e em Y (g(y)=0)
  function findExplicitXNotable(fnX, xMin, xMax, yMin, yMax) {
    var pts = [];
    if (yMin <= 0 && yMax >= 0) {
      var x0 = fnX(0);
      if (isFinite(x0) && x0 >= xMin && x0 <= xMax) {
        pts.push({ type: 'root', label: 'Intercepto X', x: x0, y: 0 });
      }
    }
    var steps = 360, dy = (yMax - yMin) / steps;
    var prevY = yMin, prevX = fnX(prevY);
    for (var i = 1; i <= steps; i++) {
      var y = yMin + i * dy, x = fnX(y);
      if (isFinite(prevX) && isFinite(x) && ((prevX < 0 && x > 0) || (prevX > 0 && x < 0))) {
        var ry = refineRoot(fnX, prevY, y, prevX, x);
        if (ry !== null) pts.push({ type: 'y-intercept', label: 'Intercepto Y', x: 0, y: ry });
      }
      prevY = y; prevX = x;
    }
    return dedupePoints(pts, Math.max(1e-3, (yMax - yMin) * 0.01));
  }

  /* ---------------- Formatação numérica PT-BR ---------------- */
  function fmtNum(v, dec) {
    if (!isFinite(v)) return '—';
    var d = typeof dec === 'number' ? dec : 2;
    if (Math.abs(v) < Math.pow(10, -(d + 2))) v = 0;
    var s = v.toFixed(d);
    if (d > 0) s = s.replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('.', ',');
  }

  function fmtNumLatex(v, dec) {
    return fmtNum(v, dec).replace(',', '{,}');
  }

  /* ---------------- API Pública ---------------- */
  global.CMAT_LAB_PARSER = {
    parseExpression: parseExpression,
    parseLine: parseLine,
    evalAst: evalAst,
    evalParsedAt: evalParsedAt,
    evalCondList: evalCondList,
    astToLatex: astToLatex,
    collectVars: collectVars,
    findNotablePoints: findNotablePoints,
    findCurveIntersections: findCurveIntersections,
    findVerticalIntersection: findVerticalIntersection,
    findExplicitImplicitIntersections: findExplicitImplicitIntersections,
    findExplicitXNotable: findExplicitXNotable,
    numericalDerivative: numericalDerivative,
    definiteIntegral: definiteIntegral,
    linearRegression: linearRegression,
    quadraticRegression: quadraticRegression,
    exponentialRegression: exponentialRegression,
    cubicRegression: cubicRegression,
    tableStats: tableStats,
    autoFormatNoteHtml: autoFormatNoteHtml,
    fmtNum: fmtNum,
    fmtNumLatex: fmtNumLatex,
    normalizeInput: normalizeInput
  };
})(window);
