/* =========================================================================
   CMAT — Lab Gráfico CMAT (Valores Exatos & CAS Didático EF/EM)
   100% offline • Zero eval • Padrão IIFE (funciona em file:// e PWA)
   - Formatação simbólica exata: frações p/q, múltiplos de π, radicais √2/√3/√5
   - Álgebra simbólica didática (curriculo EF/EM):
     • Expansão/simplificação de polinômios (em x)
     • Fatoração de quadráticas, diferença de quadrados e fator comum
     • Resolução passo a passo de equações de 1º e 2º grau (com Δ e exatas)
     • Derivada simbólica de funções elementares (polinômios, trig, exp, ln, sqrt)
   ========================================================================= */
(function (global) {
  'use strict';

  var P = global.CMAT_LAB_PARSER;

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  /* ---------------- Valores Exatos Simbólicos (LaTeX) ---------------- */
  function toRational(x, maxDen, tol) {
    maxDen = maxDen || 64;
    tol = tol || 1e-6;
    if (!isFinite(x)) return null;
    var sign = x < 0 ? -1 : 1;
    var ax = Math.abs(x);
    if (Math.abs(ax - Math.round(ax)) < tol) {
      return { n: sign * Math.round(ax), d: 1 };
    }
    var bestN = 0, bestD = 1, bestErr = Infinity;
    for (var d = 2; d <= maxDen; d++) {
      var n = Math.round(ax * d);
      var err = Math.abs(ax - n / d);
      if (err < tol && err < bestErr) {
        bestErr = err;
        var g = gcd(n, d);
        bestN = sign * (n / g);
        bestD = d / g;
      }
    }
    return bestErr < tol ? { n: bestN, d: bestD } : null;
  }

  function formatFracLatex(n, d) {
    if (d === 1) return String(n);
    var sign = n < 0 ? '-' : '';
    return sign + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  }

  function toExactLatex(x) {
    if (!isFinite(x)) return '\\nexists';
    if (Math.abs(x) < 1e-9) return '0';
    var sign = x < 0 ? '-' : '';
    var ax = Math.abs(x);

    // Inteiro
    if (Math.abs(ax - Math.round(ax)) < 1e-7) return String(Math.round(x));

    // Fração simples p/q (até denominador 24)
    var fr = toRational(x, 24, 1e-6);
    if (fr && fr.d <= 24) return formatFracLatex(fr.n, fr.d);

    // Múltiplos racionais de π
    var piRatio = toRational(x / Math.PI, 12, 1e-5);
    if (piRatio && piRatio.n !== 0 && Math.abs(piRatio.n) <= 24) {
      var pSign = piRatio.n < 0 ? '-' : '';
      var an = Math.abs(piRatio.n);
      var nStr = an === 1 ? '\\pi' : an + '\\pi';
      return piRatio.d === 1 ? (pSign + nStr) : (pSign + '\\frac{' + nStr + '}{' + piRatio.d + '}');
    }

    // Múltiplos racionais de e
    var eRatio = toRational(x / Math.E, 6, 1e-5);
    if (eRatio && eRatio.n !== 0 && Math.abs(eRatio.n) <= 12) {
      var eSign = eRatio.n < 0 ? '-' : '';
      var en = Math.abs(eRatio.n);
      var eStr = en === 1 ? 'e' : en + 'e';
      return eRatio.d === 1 ? (eSign + eStr) : (eSign + '\\frac{' + eStr + '}{' + eRatio.d + '}');
    }

    // Radicais comuns: k * √r / d
    var rads = [2, 3, 5, 6, 7, 10];
    for (var i = 0; i < rads.length; i++) {
      var r = rads[i];
      var q = toRational(ax / Math.sqrt(r), 12, 1e-5);
      if (q && q.n > 0 && q.n <= 12 && q.d <= 12) {
        var rTxt = (q.n === 1 ? '' : q.n) + '\\sqrt{' + r + '}';
        return q.d === 1 ? (sign + rTxt) : (sign + '\\frac{' + rTxt + '}{' + q.d + '}');
      }
    }

    return P ? P.fmtNumLatex(x, 4) : x.toFixed(4).replace('.', '{,}');
  }

  /* ---------------- Polinômios densos em x (coef[grau] = num) ---------------- */
  function polyClean(p) {
    var out = p.slice();
    while (out.length > 1 && Math.abs(out[out.length - 1]) < 1e-9) out.pop();
    return out.length ? out : [0];
  }

  function polyAdd(a, b, sign) {
    var s = sign === -1 ? -1 : 1;
    var n = Math.max(a.length, b.length);
    var out = new Array(n);
    for (var i = 0; i < n; i++) out[i] = (a[i] || 0) + s * (b[i] || 0);
    return polyClean(out);
  }

  function polyMul(a, b) {
    var out = new Array(a.length + b.length - 1).fill(0);
    for (var i = 0; i < a.length; i++) {
      for (var j = 0; j < b.length; j++) out[i + j] += a[i] * b[j];
    }
    return polyClean(out);
  }

  function polyPow(a, k) {
    var res = [1];
    for (var i = 0; i < k; i++) res = polyMul(res, a);
    return res;
  }

  function astToPoly(ast, varName) {
    var v = varName || 'x';
    if (!ast) return null;
    if (ast.type === 'num') return [ast.value];
    if (ast.type === 'const') return null; // mantém simbólico fora de polinômios puros
    if (ast.type === 'var') {
      if (ast.name === v) return [0, 1];
      return null;
    }
    if (ast.type === 'neg') {
      var ip = astToPoly(ast.arg, v);
      return ip ? ip.map(function (c) { return -c; }) : null;
    }
    if (ast.type === 'bin') {
      if (ast.op === '+') {
        var pa = astToPoly(ast.left, v), pb = astToPoly(ast.right, v);
        return (pa && pb) ? polyAdd(pa, pb, 1) : null;
      }
      if (ast.op === '-') {
        var ma = astToPoly(ast.left, v), mb = astToPoly(ast.right, v);
        return (ma && mb) ? polyAdd(ma, mb, -1) : null;
      }
      if (ast.op === '*') {
        var xa = astToPoly(ast.left, v), xb = astToPoly(ast.right, v);
        return (xa && xb) ? polyMul(xa, xb) : null;
      }
      if (ast.op === '/') {
        var da = astToPoly(ast.left, v), db = astToPoly(ast.right, v);
        if (da && db && db.length === 1 && Math.abs(db[0]) > 1e-12) {
          return polyClean(da.map(function (c) { return c / db[0]; }));
        }
        return null;
      }
      if (ast.op === '^') {
        var base = astToPoly(ast.left, v);
        var exp = astToPoly(ast.right, v);
        if (base && exp && exp.length === 1 && Math.abs(exp[0] - Math.round(exp[0])) < 1e-9 && exp[0] >= 0 && exp[0] <= 10) {
          return polyPow(base, Math.round(exp[0]));
        }
        return null;
      }
    }
    return null;
  }

  function polyToLatex(p, varName) {
    var v = varName || 'x';
    p = polyClean(p);
    var terms = [];
    for (var d = p.length - 1; d >= 0; d--) {
      var c = p[d];
      if (Math.abs(c) < 1e-9) continue;
      var neg = c < 0;
      var ac = Math.abs(c);
      var coefTex = '';
      if (d === 0 || Math.abs(ac - 1) > 1e-9) {
        coefTex = toExactLatex(ac);
      }
      var varTex = d === 0 ? '' : (d === 1 ? v : v + '^{' + d + '}');
      var piece = coefTex + varTex;
      if (!terms.length) terms.push((neg ? '-' : '') + piece);
      else terms.push((neg ? ' - ' : ' + ') + piece);
    }
    return terms.length ? terms.join('') : '0';
  }

  /* ---------------- Fatoração didática (inclui Briôt-Ruffini p/ grau ≥ 3) ---------------- */
  function integerDivisors(n) {
    var k = Math.abs(Math.round(n));
    if (!k || k > 1200) return k === 0 ? [0] : [1, 2, 3, 4, 6, 12];
    var out = [];
    for (var i = 1; i * i <= k; i++) {
      if (k % i === 0) {
        out.push(i);
        if (i !== k / i) out.push(k / i);
      }
    }
    return out.sort(function (a, b) { return a - b; });
  }

  function briotRuffini(p, root) {
    // p[0] = const ... p[deg] = líder. Retorna { q, rem }
    var deg = p.length - 1;
    var qDesc = new Array(deg);
    var pDesc = p.slice().reverse();
    qDesc[0] = pDesc[0];
    for (var i = 1; i < deg; i++) {
      qDesc[i] = pDesc[i] + qDesc[i - 1] * root;
    }
    var rem = pDesc[deg] + qDesc[deg - 1] * root;
    return { q: qDesc.reverse(), rem: rem, qDesc: qDesc.slice().reverse() };
  }

  function factorLinearFactorLatex(r) {
    if (Math.abs(r) < 1e-9) return 'x';
    return '\\left(x ' + (r > 0 ? '- ' : '+ ') + toExactLatex(Math.abs(r)) + '\\right)';
  }

  function findRationalRoot(p) {
    // Escala se houver frações simples até denominador 12
    var scale = 1;
    for (var i = 0; i < p.length; i++) {
      var fr = toRational(p[i], 12, 1e-6);
      if (!fr) return null;
      scale = (scale * fr.d) / gcd(scale, fr.d);
    }
    var ints = p.map(function (c) { return Math.round(c * scale); });
    var a0 = Math.abs(ints[0]);
    var an = Math.abs(ints[ints.length - 1]);
    if (a0 === 0) return 0;
    var pDivs = integerDivisors(a0);
    var qDivs = integerDivisors(an);
    var seen = {};
    var cands = [];
    for (var iq = 0; iq < qDivs.length; iq++) {
      for (var ip = 0; ip < pDivs.length; ip++) {
        var r = pDivs[ip] / qDivs[iq];
        var key = r.toFixed(7);
        if (seen[key]) continue;
        seen[key] = true;
        cands.push(r);
        cands.push(-r);
      }
    }
    // Testa inteiros pequenos primeiro (didático!)
    cands.sort(function (a, b) {
      var aInt = Math.abs(a - Math.round(a)) < 1e-7 ? 0 : 1;
      var bInt = Math.abs(b - Math.round(b)) < 1e-7 ? 0 : 1;
      if (aInt !== bInt) return aInt - bInt;
      return Math.abs(a) - Math.abs(b);
    });
    for (var k = 0; k < cands.length; k++) {
      var cand = cands[k];
      if (Math.abs(evalPolyAt(p, cand)) < 1e-6) return cand;
    }
    return null;
  }

  function formatFactoredProduct(lead, roots, leftoverPoly) {
    var parts = [];
    var leadStr = Math.abs(lead - 1) < 1e-9 ? '' : (Math.abs(lead + 1) < 1e-9 ? '-' : toExactLatex(lead));
    if (leadStr) parts.push(leadStr);
    // Agrupa raízes repetidas (ex.: (x - 1)^2)
    var groups = [];
    for (var i = 0; i < roots.length; i++) {
      var found = null;
      for (var j = 0; j < groups.length; j++) {
        if (Math.abs(groups[j].r - roots[i]) < 1e-6) { found = groups[j]; break; }
      }
      if (found) found.mult++;
      else groups.push({ r: roots[i], mult: 1 });
    }
    groups.sort(function (a, b) {
      if (Math.abs(a.r) < 1e-9) return -1;
      if (Math.abs(b.r) < 1e-9) return 1;
      return a.r - b.r;
    });
    groups.forEach(function (g) {
      var base = factorLinearFactorLatex(g.r);
      parts.push(g.mult > 1 ? base + '^{' + g.mult + '}' : base);
    });
    if (leftoverPoly && leftoverPoly.length > 1) {
      parts.push('\\left(' + polyToLatex(leftoverPoly, 'x') + '\\right)');
    }
    return parts.join('') || '1';
  }

  function factorPolynomial(exprStr) {
    try {
      var ast = P.parseExpression(exprStr);
      var p = astToPoly(ast, 'x');
      if (!p) return { ok: false, error: 'Informe um polinômio em x (ex.: x^2 - 9 ou x^3 - 6x^2 + 11x - 6).' };
      var deg = p.length - 1;
      if (deg === 0) {
        var cVal = toExactLatex(p[0]);
        var sd0 = [
          { label: 'Expressão original', tex: P.astToLatex(ast) },
          { label: 'Constante (não possui fator em x)', tex: cVal, final: true }
        ];
        return { ok: true, latex: cVal, steps: sd0.map(function (s) { return s.tex; }), stepDetails: sd0, note: 'Polinômio constante.' };
      }
      if (deg === 1) {
        var b = p[0], a = p[1];
        var sd1 = [{ label: 'Polinômio original (grau 1)', tex: polyToLatex(p, 'x') }];
        if (Math.abs(b) < 1e-9) {
          sd1.push({ label: 'Já está na forma fatorada', tex: polyToLatex(p, 'x'), final: true });
          return { ok: true, latex: polyToLatex(p, 'x'), steps: sd1.map(function (s) { return s.tex; }), stepDetails: sd1, note: 'Já está fatorado.' };
        }
        var r = -b / a;
        var aTxt = Math.abs(a - 1) < 1e-9 ? '' : (Math.abs(a + 1) < 1e-9 ? '-' : toExactLatex(a));
        var inner1 = 'x ' + (r >= 0 ? '- ' : '+ ') + toExactLatex(Math.abs(r));
        var res1 = aTxt + '\\left(' + inner1 + '\\right)';
        sd1.push({ label: 'Identificando o coeficiente líder / fator comum', tex: 'a = ' + toExactLatex(a) + ',\\quad b = ' + toExactLatex(b) });
        if (Math.abs(a - 1) >= 1e-9) {
          sd1.push({ label: 'Colocando ' + toExactLatex(a) + ' em evidência', tex: aTxt + '\\left(x + \\frac{' + toExactLatex(b) + '}{' + toExactLatex(a) + '}\\right)' });
        }
        sd1.push({ label: 'Forma fatorada final', tex: res1, final: true });
        return { ok: true, latex: res1, steps: sd1.map(function (s) { return s.tex; }), stepDetails: sd1, note: 'Fator comum em evidência.' };
      }
      if (deg === 2) {
        var c = p[0], bb = p[1], aa = p[2];
        var delta = bb * bb - 4 * aa * c;
        var sd2 = [
          { label: 'Polinômio original (grau 2)', tex: polyToLatex(p, 'x') },
          { label: 'Identificando os coeficientes', tex: 'a = ' + toExactLatex(aa) + ',\\quad b = ' + toExactLatex(bb) + ',\\quad c = ' + toExactLatex(c) }
        ];

        // Caso especial: diferença de quadrados (b = 0, a*c < 0)
        if (Math.abs(bb) < 1e-9 && aa * c < 0) {
          var qA = Math.sqrt(Math.abs(aa)), qC = Math.sqrt(Math.abs(c));
          var leadSQ = Math.abs(aa - 1) < 1e-9 ? '' : (Math.abs(aa + 1) < 1e-9 ? '-' : toExactLatex(aa));
          var rootSQ = qC / qA;
          var rSQTex = toExactLatex(rootSQ);
          var resSQ = leadSQ + '\\left(x - ' + rSQTex + '\\right)\\left(x + ' + rSQTex + '\\right)';
          sd2.push({ label: 'Identidade: Diferença de quadrados', tex: 'u^{2} - v^{2} = \\left(u - v\\right)\\left(u + v\\right)' });
          if (Math.abs(aa - 1) < 1e-9) {
            sd2.push({ label: 'Reconhecendo os quadrados perfeitos', tex: 'u = x,\\quad v = \\sqrt{' + toExactLatex(Math.abs(c)) + '} = ' + rSQTex });
          } else {
            sd2.push({ label: 'Colocando a = ' + toExactLatex(aa) + ' em evidência', tex: leadSQ + '\\left(x^{2} - ' + toExactLatex(Math.abs(c / aa)) + '\\right) \\implies v = ' + rSQTex });
          }
          sd2.push({ label: 'Forma fatorada final', tex: resSQ, final: true });
          return { ok: true, latex: resSQ, steps: sd2.map(function (s) { return s.tex; }), stepDetails: sd2, note: 'Diferença de quadrados.' };
        }

        // Caso especial: fator comum x (c = 0)
        if (Math.abs(c) < 1e-9) {
          var leadC0 = Math.abs(aa - 1) < 1e-9 ? '' : (Math.abs(aa + 1) < 1e-9 ? '-' : toExactLatex(aa));
          var rC0 = -bb / aa;
          var resC0 = leadC0 + 'x\\left(x ' + (rC0 >= 0 ? '- ' : '+ ') + toExactLatex(Math.abs(rC0)) + '\\right)';
          sd2.push({ label: 'Colocando x em evidência', tex: 'x\\left(' + polyToLatex([bb, aa], 'x') + '\\right)' });
          sd2.push({ label: 'Forma fatorada final', tex: resC0, final: true });
          return { ok: true, latex: resC0, steps: sd2.map(function (s) { return s.tex; }), stepDetails: sd2, note: 'Fator comum x em evidência.' };
        }

        // Caso geral via discriminante e raízes: a(x - x1)(x - x2)
        sd2.push({ label: 'Cálculo do discriminante (Δ)', tex: '\\Delta = b^{2} - 4ac = ' + fmtParen(bb) + '^{2} - 4\\cdot ' + fmtParen(aa) + '\\cdot ' + fmtParen(c) + ' = ' + toExactLatex(delta) });
        if (delta < -1e-9) {
          sd2.push({ label: 'Conclusão em ℝ', tex: '\\Delta < 0 \\implies \\text{não fatora em fatores lineares reais}', final: true });
          return { ok: true, latex: polyToLatex(p, 'x'), steps: sd2.map(function (s) { return s.tex; }), stepDetails: sd2, note: 'Irredutível em ℝ (Δ < 0).' };
        }
        var sd = Math.sqrt(Math.max(0, delta));
        var r1 = (-bb + sd) / (2 * aa);
        var r2 = (-bb - sd) / (2 * aa);
        var lead = Math.abs(aa - 1) < 1e-9 ? '' : (Math.abs(aa + 1) < 1e-9 ? '-' : toExactLatex(aa));
        var f1 = 'x ' + (Math.abs(r1) < 1e-9 ? '' : (r1 > 0 ? '- ' : '+ ') + toExactLatex(Math.abs(r1)));
        var f2 = 'x ' + (Math.abs(r2) < 1e-9 ? '' : (r2 > 0 ? '- ' : '+ ') + toExactLatex(Math.abs(r2)));
        if (Math.abs(r1 - r2) < 1e-7) {
          var sq = Math.abs(r1) < 1e-9 ? 'x^{2}' : '\\left(' + f1.trim() + '\\right)^{2}';
          var resTQP = lead + sq;
          sd2.push({ label: 'Raiz real dupla (Δ = 0)', tex: 'x_1 = x_2 = \\frac{' + toExactLatex(-bb) + '}{' + toExactLatex(2 * aa) + '} = ' + toExactLatex(r1) });
          sd2.push({ label: 'Trinômio quadrado perfeito — forma fatorada', tex: resTQP, final: true });
          return { ok: true, latex: resTQP, steps: sd2.map(function (s) { return s.tex; }), stepDetails: sd2, note: 'Trinômio quadrado perfeito (Δ = 0).' };
        }
        var p1 = Math.abs(r1) < 1e-9 ? 'x' : '\\left(' + f1.trim() + '\\right)';
        var p2 = Math.abs(r2) < 1e-9 ? 'x' : '\\left(' + f2.trim() + '\\right)';
        var resGen = lead + p1 + p2;
        sd2.push({ label: 'Raízes do trinômio', tex: 'x_1 = ' + toExactLatex(r1) + ',\\quad x_2 = ' + toExactLatex(r2) });
        sd2.push({ label: 'Substituindo em a(x − x₁)(x − x₂)', tex: resGen, final: true });
        return { ok: true, latex: resGen, steps: sd2.map(function (s) { return s.tex; }), stepDetails: sd2, note: 'Forma fatorada a(x − x₁)(x − x₂).' };
      }

      // Grau >= 3: fator comum x^k + Briôt-Ruffini (Teorema das Raízes Racionais)
      var stepDetails = [];
      var cur = p.slice();
      var roots = [];
      var leadCoef = p[p.length - 1];
      stepDetails.push({ label: 'Polinômio original (grau ' + deg + ')', tex: polyToLatex(p, 'x') });

      // 1) Coloca x em evidência enquanto termo independente for 0
      var zeroMult = 0;
      while (cur.length > 1 && Math.abs(cur[0]) < 1e-9) {
        cur = cur.slice(1);
        roots.push(0);
        zeroMult++;
      }
      if (zeroMult > 0) {
        var xPow = zeroMult === 1 ? 'x' : 'x^{' + zeroMult + '}';
        stepDetails.push({
          label: 'Fator comum ' + (zeroMult === 1 ? 'x' : 'x^' + zeroMult) + ' em evidência',
          tex: xPow + '\\left(' + polyToLatex(cur, 'x') + '\\right)'
        });
      }

      // 2) Deflação por Briôt-Ruffini enquanto grau >= 3
      var foundAnyBR = false;
      var guard = 0;
      while (cur.length - 1 >= 3 && guard < 8) {
        guard++;
        var rr = findRationalRoot(cur);
        if (rr === null) break;
        var br = briotRuffini(cur, rr);
        if (Math.abs(br.rem) > 1e-5) break;
        foundAnyBR = true;
        roots.push(rr);
        var coefsStr = br.q.slice().reverse().map(toExactLatex).join(',\\; ');
        stepDetails.push({
          label: 'Briôt-Ruffini com raiz r = ' + toExactLatex(rr).replace(/\\frac\{(-?\d+)\}\{(\d+)\}/, '$1/$2'),
          tex: 'P\\left(' + toExactLatex(rr) + '\\right) = 0 \\implies \\text{quoc.: } ' + polyToLatex(br.q, 'x') + ' \\;\\;\\left[' + coefsStr + ';\\;\\text{resto } 0\\right]'
        });
        cur = br.q;
      }

      // 3) Se restou quadrática, tenta fatorar em ℝ
      var leftover = null;
      if (cur.length - 1 === 2) {
        var cq = cur[0], bq = cur[1], aq = cur[2];
        var dq = bq * bq - 4 * aq * cq;
        if (dq >= -1e-9) {
          var sdq = Math.sqrt(Math.max(0, dq));
          var q1 = (-bq + sdq) / (2 * aq);
          var q2 = (-bq - sdq) / (2 * aq);
          roots.push(q1, q2);
          stepDetails.push({
            label: 'Fatorando o quociente do 2º grau',
            tex: polyToLatex(cur, 'x') + ' \\;(\\Delta = ' + toExactLatex(dq) + ') \\implies x_1 = ' + toExactLatex(q1) + ',\\; x_2 = ' + toExactLatex(q2)
          });
        } else {
          leftover = cur.map(function (cc) { return cc / aq; });
          stepDetails.push({
            label: 'Quociente quadrático irredutível em ℝ',
            tex: polyToLatex(cur, 'x') + ' \\;(\\Delta = ' + toExactLatex(dq) + ' < 0)'
          });
        }
      } else if (cur.length - 1 === 1) {
        var rLast = -cur[0] / cur[1];
        roots.push(rLast);
      } else if (cur.length - 1 >= 3) {
        leftover = cur.map(function (cc) { return cc / cur[cur.length - 1]; });
      }

      var finalTex = formatFactoredProduct(leadCoef, roots, leftover);
      stepDetails.push({
        label: 'Forma fatorada final',
        tex: finalTex,
        final: true
      });

      var noteMsg = foundAnyBR
        ? 'Fatorado por Briôt-Ruffini (Teorema das Raízes Racionais).'
        : (zeroMult > 0 ? 'Fator comum em evidência.' : 'Sem raízes racionais simples encontradas para grau ≥ 3.');

      return {
        ok: true,
        latex: finalTex,
        steps: stepDetails.map(function (s) { return s.tex; }),
        stepDetails: stepDetails,
        note: noteMsg
      };
    } catch (err) {
      return { ok: false, error: err.message || 'Expressão inválida.' };
    }
  }

  /* ---------------- Expansão & Simplificação (passo a passo) ---------------- */
  function expandExpression(exprStr) {
    try {
      var ast = P.parseExpression(exprStr);
      var origTex = P.astToLatex(ast);
      var p = astToPoly(ast, 'x');
      if (p) {
        var finalTex = polyToLatex(p, 'x');
        var steps = [{ label: 'Expressão original', tex: origTex }];
        var noteTxt = 'Polinômio expandido e simplificado.';

        // Detecta produtos notáveis clássicos (binômio ao quadrado / cubo / diferença de quadrados)
        if (ast.type === 'bin' && ast.op === '^' && ast.left && ast.left.type === 'bin' && (ast.left.op === '+' || ast.left.op === '-') && ast.right && ast.right.type === 'num') {
          var expN = Math.round(ast.right.value);
          var pU = astToPoly(ast.left.left, 'x');
          var pV = astToPoly(ast.left.right, 'x');
          if (pU && pV && expN === 2) {
            var uT = polyToLatex(pU, 'x'), vT = polyToLatex(pV, 'x');
            var sOp = ast.left.op;
            noteTxt = sOp === '+' ? 'Produto notável: quadrado da soma.' : 'Produto notável: quadrado da diferença.';
            steps.push({ label: noteTxt, tex: '\\left(a ' + sOp + ' b\\right)^{2} = a^{2} ' + sOp + ' 2ab + b^{2}' });
            steps.push({ label: 'Substituindo a = ' + uT + ' e b = ' + vT, tex: '\\left(' + uT + '\\right)^{2} ' + sOp + ' 2\\cdot\\left(' + uT + '\\right)\\cdot\\left(' + vT + '\\right) + \\left(' + vT + '\\right)^{2}' });
          } else if (pU && pV && expN === 3) {
            var u3 = polyToLatex(pU, 'x'), v3 = polyToLatex(pV, 'x');
            var op3 = ast.left.op;
            noteTxt = op3 === '+' ? 'Produto notável: cubo da soma.' : 'Produto notável: cubo da diferença.';
            steps.push({ label: noteTxt, tex: '\\left(a ' + op3 + ' b\\right)^{3} = a^{3} ' + op3 + ' 3a^{2}b + 3ab^{2} ' + (op3 === '+' ? '+' : '-') + ' b^{3}' });
            steps.push({ label: 'Substituindo a = ' + u3 + ' e b = ' + v3, tex: '\\left(' + u3 + '\\right)^{3} ' + op3 + ' 3\\left(' + u3 + '\\right)^{2}\\left(' + v3 + '\\right) + 3\\left(' + u3 + '\\right)\\left(' + v3 + '\\right)^{2} ' + (op3 === '+' ? '+' : '-') + ' \\left(' + v3 + '\\right)^{3}' });
          }
        } else if (ast.type === 'bin' && ast.op === '*') {
          var pL = astToPoly(ast.left, 'x'), pR = astToPoly(ast.right, 'x');
          if (pL && pR) {
            steps.push({ label: 'Aplicando a propriedade distributiva', tex: '\\left(' + polyToLatex(pL, 'x') + '\\right)\\cdot\\left(' + polyToLatex(pR, 'x') + '\\right)' });
          }
        }
        steps.push({ label: 'Forma expandida e simplificada', tex: finalTex, final: true });
        return { ok: true, latex: finalTex, steps: steps.map(function (s) { return s.tex; }), stepDetails: steps, raw: exprStr, note: noteTxt };
      }
      // Se for expressão numérica pura, devolve valor exato passo a passo!
      var vars = P.collectVars(ast);
      if (!Object.keys(vars).length) {
        var v = P.evalAst(ast, {});
        var ex = toExactLatex(v);
        var sdN = [
          { label: 'Expressão numérica', tex: origTex },
          { label: 'Valor exato simplificado', tex: ex + fmtNumApprox(v, ex), final: true }
        ];
        return { ok: true, latex: ex, steps: sdN.map(function (s) { return s.tex; }), stepDetails: sdN, note: 'Simplificação numérica exata.' };
      }
      var sdS = [
        { label: 'Expressão original', tex: origTex },
        { label: 'Forma simbólica simplificada', tex: origTex, final: true }
      ];
      return { ok: true, latex: origTex, steps: sdS.map(function (s) { return s.tex; }), stepDetails: sdS, note: 'Forma simbólica simplificada.' };
    } catch (err) {
      return { ok: false, error: err.message || 'Expressão inválida.' };
    }
  }

  /* ---------------- Sistemas Lineares 2x2 (Substituição & Adição) ---------------- */
  function astToLinXY(ast) {
    // Retorna { a, b, c } representando a*x + b*y + c
    if (!ast) return null;
    if (ast.type === 'num') return { a: 0, b: 0, c: ast.value };
    if (ast.type === 'var') {
      if (ast.name === 'x') return { a: 1, b: 0, c: 0 };
      if (ast.name === 'y') return { a: 0, b: 1, c: 0 };
      return null;
    }
    if (ast.type === 'neg') {
      var ni = astToLinXY(ast.arg);
      return ni ? { a: -ni.a, b: -ni.b, c: -ni.c } : null;
    }
    if (ast.type === 'bin') {
      var L = astToLinXY(ast.left);
      var R = astToLinXY(ast.right);
      if (!L || !R) return null;
      if (ast.op === '+') return { a: L.a + R.a, b: L.b + R.b, c: L.c + R.c };
      if (ast.op === '-') return { a: L.a - R.a, b: L.b - R.b, c: L.c - R.c };
      if (ast.op === '*') {
        if (Math.abs(L.a) < 1e-9 && Math.abs(L.b) < 1e-9) return { a: L.c * R.a, b: L.c * R.b, c: L.c * R.c };
        if (Math.abs(R.a) < 1e-9 && Math.abs(R.b) < 1e-9) return { a: R.c * L.a, b: R.c * L.b, c: R.c * L.c };
        return null;
      }
      if (ast.op === '/') {
        if (Math.abs(R.a) < 1e-9 && Math.abs(R.b) < 1e-9 && Math.abs(R.c) > 1e-12) {
          return { a: L.a / R.c, b: L.b / R.c, c: L.c / R.c };
        }
        return null;
      }
    }
    return null;
  }

  function fmtLinEqXY(a, b, c) {
    var parts = [];
    if (Math.abs(a) >= 1e-9) {
      parts.push(Math.abs(a - 1) < 1e-9 ? 'x' : (Math.abs(a + 1) < 1e-9 ? '-x' : toExactLatex(a) + 'x'));
    }
    if (Math.abs(b) >= 1e-9) {
      var bMag = Math.abs(b);
      var bStr = Math.abs(bMag - 1) < 1e-9 ? 'y' : toExactLatex(bMag) + 'y';
      if (!parts.length) parts.push((b < 0 ? '-' : '') + bStr);
      else parts.push((b < 0 ? ' - ' : ' + ') + bStr);
    }
    return (parts.length ? parts.join('') : '0') + ' = ' + toExactLatex(c);
  }

  function fmtLinExprInVar(m, k, vName) {
    var parts = [];
    if (Math.abs(m) >= 1e-9) {
      parts.push(Math.abs(m - 1) < 1e-9 ? vName : (Math.abs(m + 1) < 1e-9 ? '-' + vName : toExactLatex(m) + vName));
    }
    if (Math.abs(k) >= 1e-9 || !parts.length) {
      if (!parts.length) parts.push(toExactLatex(k));
      else parts.push((k < 0 ? ' - ' : ' + ') + toExactLatex(Math.abs(k)));
    }
    return parts.join('');
  }

  function solveSystem2x2(rawInput, methodOpt) {
    try {
      var chunks = String(rawInput || '').split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (chunks.length !== 2) {
        return { ok: false, error: 'Separe as duas equações por ";" (ex.: 2x + y = 7; x - y = 2).' };
      }
      var parseLinEq = function (str) {
        var norm = P.normalizeInput(str);
        var sides = norm.split('=');
        if (sides.length !== 2 || !sides[0].trim() || !sides[1].trim()) {
          throw new Error('Cada equação do sistema deve conter "=" (ex.: 2x + y = 7).');
        }
        var lAst = P.parseExpression(sides[0]);
        var rAst = P.parseExpression(sides[1]);
        var L = astToLinXY(lAst);
        var R = astToLinXY(rAst);
        if (!L || !R) throw new Error('Informe equações lineares em x e y (ex.: 2x + y = 7; x - y = 2).');
        return {
          raw: str,
          origTex: P.astToLatex(lAst) + ' = ' + P.astToLatex(rAst),
          a: L.a - R.a,
          b: L.b - R.b,
          c: R.c - L.c
        };
      };

      var e1 = parseLinEq(chunks[0]);
      var e2 = parseLinEq(chunks[1]);
      var eq1Plot = chunks[0];
      var eq2Plot = chunks[1];
      var stepDetails = [];
      var push = function (label, tex, isFinal) { stepDetails.push({ label: label, tex: tex, final: !!isFinal }); };

      var sysTex = '\\begin{cases} ' + fmtLinEqXY(e1.a, e1.b, e1.c) + ' \\\\ ' + fmtLinEqXY(e2.a, e2.b, e2.c) + ' \\end{cases}';
      push('Sistema na forma padrão (ax + by = c)', sysTex);

      var D = e1.a * e2.b - e2.a * e1.b;
      var Dx = e1.c * e2.b - e2.c * e1.b;
      var Dy = e1.a * e2.c - e2.a * e1.c;

      if (Math.abs(D) < 1e-9) {
        if (Math.abs(Dx) < 1e-9 && Math.abs(Dy) < 1e-9) {
          push('Determinante / proporcionalidade', 'D = ' + toExactLatex(e1.a) + '\\cdot ' + fmtParen(e2.b) + ' - ' + fmtParen(e2.a) + '\\cdot ' + fmtParen(e1.b) + ' = 0 \\;\\text{ e }\\; D_x = D_y = 0');
          push('Classificação (SPI)', '\\text{Sistema Possível e Indeterminado} \\;(\\text{retas coincidentes, infinitas soluções})', true);
          return {
            ok: true,
            sysMethod: 'auto',
            steps: stepDetails.map(function (s) { return s.tex; }),
            stepDetails: stepDetails,
            note: 'Sistema 2×2 — SPI (infinitas soluções).',
            plotExpr: eq1Plot,
            plotExprs: [eq1Plot, eq2Plot]
          };
        }
        push('Determinante / análise', 'D = 0, \\quad D_x = ' + toExactLatex(Dx) + ', \\quad D_y = ' + toExactLatex(Dy));
        push('Classificação (SI)', '\\text{Sistema Impossível} \\;(\\text{retas paralelas distintas}) \\implies S = \\varnothing', true);
        return {
          ok: true,
          sysMethod: 'auto',
          steps: stepDetails.map(function (s) { return s.tex; }),
          stepDetails: stepDetails,
          note: 'Sistema 2×2 — SI (sem solução).',
          plotExpr: eq1Plot,
          plotExprs: [eq1Plot, eq2Plot]
        };
      }

      var xSol = Dx / D;
      var ySol = Dy / D;

      // Escolha do método didático
      var method = methodOpt || 'auto';
      if (method === 'auto') {
        var cancelsAdd = (Math.abs(e1.a + e2.a) < 1e-9 && Math.abs(e1.a) >= 1e-9) ||
                         (Math.abs(e1.b + e2.b) < 1e-9 && Math.abs(e1.b) >= 1e-9);
        var hasUnit = Math.abs(Math.abs(e1.a) - 1) < 1e-9 || Math.abs(Math.abs(e1.b) - 1) < 1e-9 ||
                      Math.abs(Math.abs(e2.a) - 1) < 1e-9 || Math.abs(Math.abs(e2.b) - 1) < 1e-9;
        method = cancelsAdd ? 'add' : (hasUnit ? 'sub' : 'add');
      }

      if (method === 'sub') {
        // Escolhe a equação e variável mais simples (coeficiente ±1 se existir)
        var pick = null;
        var tries = [
          { eq: e1, oth: e2, eqLbl: '(I)', othLbl: '(II)', v: 'y', cV: e1.b, cO: e1.a, oV: 'x' },
          { eq: e1, oth: e2, eqLbl: '(I)', othLbl: '(II)', v: 'x', cV: e1.a, cO: e1.b, oV: 'y' },
          { eq: e2, oth: e1, eqLbl: '(II)', othLbl: '(I)', v: 'y', cV: e2.b, cO: e2.a, oV: 'x' },
          { eq: e2, oth: e1, eqLbl: '(II)', othLbl: '(I)', v: 'x', cV: e2.a, cO: e2.b, oV: 'y' }
        ];
        for (var ti = 0; ti < tries.length; ti++) {
          if (Math.abs(Math.abs(tries[ti].cV) - 1) < 1e-9) { pick = tries[ti]; break; }
        }
        if (!pick) {
          for (var tj = 0; tj < tries.length; tj++) {
            if (Math.abs(tries[tj].cV) >= 1e-9) { pick = tries[tj]; break; }
          }
        }
        var mSub = -pick.cO / pick.cV;
        var kSub = pick.eq.c / pick.cV;
        var isoExpr = fmtLinExprInVar(mSub, kSub, pick.oV);
        push('Método da Substituição — isolando ' + pick.v + ' em ' + pick.eqLbl, pick.v + ' = ' + isoExpr);

        var oA = pick.oV === 'x' ? pick.oth.a : pick.oth.b;
        var oB = pick.oV === 'x' ? pick.oth.b : pick.oth.a;
        var oC = pick.oth.c;
        var oATex = Math.abs(oA) < 1e-9 ? '' : (Math.abs(oA - 1) < 1e-9 ? pick.oV : (Math.abs(oA + 1) < 1e-9 ? '-' + pick.oV : toExactLatex(oA) + pick.oV));
        var oBTex = (oB < 0 ? ' - ' : (oATex ? ' + ' : '')) + (Math.abs(Math.abs(oB) - 1) < 1e-9 ? '' : toExactLatex(Math.abs(oB)) + ' \\cdot ') + '\\left(' + isoExpr + '\\right)';
        push('Substituindo ' + pick.v + ' em ' + pick.othLbl, oATex + oBTex + ' = ' + toExactLatex(oC));

        var coefOther = oA + oB * mSub;
        var constShift = oB * kSub;
        var rhsOther = oC - constShift;
        push('Reduzindo termos em ' + pick.oV, fmtLinExprInVar(coefOther, 0, pick.oV) + ' = ' + toExactLatex(oC) + (Math.abs(constShift) >= 1e-9 ? (constShift > 0 ? ' - ' : ' + ') + toExactLatex(Math.abs(constShift)) : '') + ' = ' + toExactLatex(rhsOther));

        var otherVal = pick.oV === 'x' ? xSol : ySol;
        var varVal = pick.v === 'x' ? xSol : ySol;
        push('Encontrando ' + pick.oV, pick.oV + ' = \\frac{' + toExactLatex(rhsOther) + '}{' + toExactLatex(coefOther) + '} = ' + toExactLatex(otherVal));
        push('Voltando para encontrar ' + pick.v, pick.v + ' = ' + (Math.abs(mSub) < 1e-9 ? toExactLatex(kSub) : (Math.abs(mSub - 1) < 1e-9 ? '' : (Math.abs(mSub + 1) < 1e-9 ? '-' : toExactLatex(mSub) + ' \\cdot ')) + fmtParen(otherVal) + (Math.abs(kSub) >= 1e-9 ? (kSub > 0 ? ' + ' : ' - ') + toExactLatex(Math.abs(kSub)) : '')) + ' = ' + toExactLatex(varVal));
      } else {
        // Método da Adição: escolhe eliminar y (ou x se já cancelar direto)
        var elimVar = 'y';
        if (Math.abs(e1.b) < 1e-9 || Math.abs(e2.b) < 1e-9) elimVar = 'x';
        else if (Math.abs(e1.a + e2.a) < 1e-9 && Math.abs(e1.b + e2.b) >= 1e-9) elimVar = 'x';
        var c1E = elimVar === 'y' ? e1.b : e1.a;
        var c2E = elimVar === 'y' ? e2.b : e2.a;
        var m1 = 1, m2 = 1;
        if (Math.abs(c1E + c2E) >= 1e-9) {
          // Usa frações ou inteiros limpos para tornar os coeficientes opostos
          var f1 = toRational(c1E, 12, 1e-6);
          var f2 = toRational(c2E, 12, 1e-6);
          if (f1 && f2 && f1.d === 1 && f2.d === 1) {
            var n1 = Math.abs(f1.n), n2 = Math.abs(f2.n);
            var mmc = (n1 * n2) / gcd(n1, n2);
            m1 = mmc / n1;
            m2 = mmc / n2;
            if ((f1.n > 0) === (f2.n > 0)) m2 = -m2;
          } else {
            m1 = -c2E;
            m2 = c1E;
          }
        }
        var ne1 = { a: e1.a * m1, b: e1.b * m1, c: e1.c * m1 };
        var ne2 = { a: e2.a * m2, b: e2.b * m2, c: e2.c * m2 };
        var multNote = (Math.abs(m1 - 1) < 1e-9 && Math.abs(m2 - 1) < 1e-9)
          ? 'Método da Adição — coeficientes de ' + elimVar + ' já são opostos'
          : 'Método da Adição — multiplicando (I) por ' + toExactLatex(m1) + ' e (II) por ' + toExactLatex(m2);
        push(multNote, '\\begin{cases} ' + fmtLinEqXY(ne1.a, ne1.b, ne1.c) + ' \\\\ ' + fmtLinEqXY(ne2.a, ne2.b, ne2.c) + ' \\end{cases}');

        var sumA = ne1.a + ne2.a;
        var sumB = ne1.b + ne2.b;
        var sumC = ne1.c + ne2.c;
        var keepVar = elimVar === 'y' ? 'x' : 'y';
        var keepCoef = elimVar === 'y' ? sumA : sumB;
        var keepVal = elimVar === 'y' ? xSol : ySol;
        push('Somando as duas equações (cancela ' + elimVar + ')', fmtLinEqXY(sumA, sumB, sumC) + ' \\implies ' + keepVar + ' = \\frac{' + toExactLatex(sumC) + '}{' + toExactLatex(keepCoef) + '} = ' + toExactLatex(keepVal));

        // Substitui na equação (I) ou (II) que tiver coeficiente não nulo da variável eliminada
        var subEq = Math.abs(elimVar === 'y' ? e1.b : e1.a) >= 1e-9 ? e1 : e2;
        var subLbl = subEq === e1 ? '(I)' : '(II)';
        var sKeepC = elimVar === 'y' ? subEq.a : subEq.b;
        var sElimC = elimVar === 'y' ? subEq.b : subEq.a;
        var elimVal = elimVar === 'y' ? ySol : xSol;
        var rhsRem = subEq.c - sKeepC * keepVal;
        push(
          'Substituindo ' + keepVar + ' = ' + toExactLatex(keepVal) + ' em ' + subLbl,
          fmtLinEqXY(elimVar === 'y' ? 0 : sElimC, elimVar === 'y' ? sElimC : 0, rhsRem) + ' \\implies ' + elimVar + ' = ' + toExactLatex(elimVal)
        );
      }

      var xEx = toExactLatex(xSol), yEx = toExactLatex(ySol);
      push('Solução (SPD — ponto de interseção)', 'S = \\left\\{\\left(' + xEx + ',\\; ' + yEx + '\\right)\\right\\}', true);

      // Verificação nas 2 equações
      var v1 = e1.a * xSol + e1.b * ySol;
      var v2 = e2.a * xSol + e2.b * ySol;
      push(
        'Verificação nas equações (I) e (II)',
        toExactLatex(v1) + ' = ' + toExactLatex(e1.c) + ' \\;\\checkmark \\qquad\\text{e}\\qquad ' + toExactLatex(v2) + ' = ' + toExactLatex(e2.c) + ' \\;\\checkmark'
      );

      return {
        ok: true,
        sysMethod: method,
        steps: stepDetails.map(function (s) { return s.tex; }),
        stepDetails: stepDetails,
        note: 'Sistema 2×2 (SPD) resolvido por ' + (method === 'sub' ? 'Substituição' : 'Adição') + '.',
        plotExpr: eq1Plot,
        plotExprs: [eq1Plot, eq2Plot]
      };
    } catch (err) {
      return { ok: false, error: err.message || 'Sistema inválido.' };
    }
  }

  /* ---------------- Sistemas Lineares N x N (3x3+) — Escalonamento de Gauss ---------------- */
  function astToLinMulti(ast) {
    // Retorna { coefs: { varName: num }, c: num } para expr linear em quaisquer variáveis
    if (!ast) return null;
    if (ast.type === 'num') return { coefs: {}, c: ast.value };
    if (ast.type === 'var') {
      var vc = {};
      vc[ast.name] = 1;
      return { coefs: vc, c: 0 };
    }
    if (ast.type === 'neg') {
      var ni = astToLinMulti(ast.arg);
      if (!ni) return null;
      var nc = {};
      Object.keys(ni.coefs).forEach(function (k) { nc[k] = -ni.coefs[k]; });
      return { coefs: nc, c: -ni.c };
    }
    if (ast.type === 'bin') {
      var L = astToLinMulti(ast.left);
      var R = astToLinMulti(ast.right);
      if (!L || !R) return null;
      var lKeys = Object.keys(L.coefs), rKeys = Object.keys(R.coefs);
      if (ast.op === '+' || ast.op === '-') {
        var sg = ast.op === '-' ? -1 : 1;
        var out = {};
        lKeys.forEach(function (k) { out[k] = (out[k] || 0) + L.coefs[k]; });
        rKeys.forEach(function (k) { out[k] = (out[k] || 0) + sg * R.coefs[k]; });
        return { coefs: out, c: L.c + sg * R.c };
      }
      if (ast.op === '*') {
        if (!lKeys.length) {
          var oR = {};
          rKeys.forEach(function (k) { oR[k] = L.c * R.coefs[k]; });
          return { coefs: oR, c: L.c * R.c };
        }
        if (!rKeys.length) {
          var oL = {};
          lKeys.forEach(function (k) { oL[k] = R.c * L.coefs[k]; });
          return { coefs: oL, c: R.c * L.c };
        }
        return null;
      }
      if (ast.op === '/' && !rKeys.length && Math.abs(R.c) > 1e-12) {
        var oD = {};
        lKeys.forEach(function (k) { oD[k] = L.coefs[k] / R.c; });
        return { coefs: oD, c: L.c / R.c };
      }
    }
    return null;
  }

  function formatAugMatrixLatex(M, nVars) {
    var colSpec = '';
    for (var c = 0; c < nVars; c++) colSpec += 'c';
    colSpec += '|c';
    var rows = M.map(function (row) {
      return row.map(function (v) { return toExactLatex(Math.abs(v) < 1e-9 ? 0 : v); }).join(' & ');
    });
    return '\\left[\\begin{array}{' + colSpec + '}' + rows.join(' \\\\ ') + '\\end{array}\\right]';
  }

  function formatMultiLinEq(row, vars, rhs) {
    var parts = [];
    for (var i = 0; i < vars.length; i++) {
      var a = row[i];
      if (Math.abs(a) < 1e-9) continue;
      var mag = Math.abs(a);
      var coefStr = Math.abs(mag - 1) < 1e-9 ? vars[i] : toExactLatex(mag) + vars[i];
      if (!parts.length) parts.push((a < 0 ? '-' : '') + coefStr);
      else parts.push((a < 0 ? ' - ' : ' + ') + coefStr);
    }
    return (parts.length ? parts.join('') : '0') + ' = ' + toExactLatex(Math.abs(rhs) < 1e-9 ? 0 : rhs);
  }

  function solveSystemN(rawInput) {
    try {
      var chunks = String(rawInput || '').split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (chunks.length < 2) {
        return { ok: false, error: 'Informe uma equação por linha (ou separadas por ";"). Ex.: 3 equações para sistema 3×3.' };
      }
      if (chunks.length === 2) {
        return solveSystem2x2(rawInput, 'auto');
      }
      var varSet = {};
      var parsedEqs = chunks.map(function (str, idx) {
        var norm = P.normalizeInput(str);
        var sides = norm.split('=');
        if (sides.length !== 2 || !sides[0].trim() || !sides[1].trim()) {
          throw new Error('A equação ' + (idx + 1) + ' deve conter "=" (ex.: x + y + z = 6).');
        }
        var lAst = P.parseExpression(sides[0]);
        var rAst = P.parseExpression(sides[1]);
        var L = astToLinMulti(lAst);
        var R = astToLinMulti(rAst);
        if (!L || !R) throw new Error('A equação ' + (idx + 1) + ' não é linear.');
        var coefs = {};
        Object.keys(L.coefs).forEach(function (k) { coefs[k] = (coefs[k] || 0) + L.coefs[k]; });
        Object.keys(R.coefs).forEach(function (k) { coefs[k] = (coefs[k] || 0) - R.coefs[k]; });
        Object.keys(coefs).forEach(function (k) {
          if (Math.abs(coefs[k]) >= 1e-9) varSet[k] = true;
        });
        return { coefs: coefs, rhs: R.c - L.c };
      });

      var PREFERRED = ['x', 'y', 'z', 'w', 't', 'u', 'v', 'a', 'b', 'c', 'd'];
      var vars = Object.keys(varSet).sort(function (va, vb) {
        var ia = PREFERRED.indexOf(va), ib = PREFERRED.indexOf(vb);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return va.localeCompare(vb);
      });
      var m = parsedEqs.length;
      var n = vars.length;
      if (n === 0) return { ok: false, error: 'Nenhuma incógnita encontrada nas equações.' };

      var M = parsedEqs.map(function (eq) {
        var row = vars.map(function (v) { return eq.coefs[v] || 0; });
        row.push(eq.rhs);
        return row;
      });
      var Morig = M.map(function (r) { return r.slice(); });

      var stepDetails = [];
      var push = function (label, tex, isFinal) { stepDetails.push({ label: label, tex: tex, final: !!isFinal }); };

      var sysLatex = '\\begin{cases} ' + M.map(function (r) { return formatMultiLinEq(r, vars, r[n]); }).join(' \\\\ ') + ' \\end{cases}';
      push('Sistema ' + m + '×' + n + ' na forma padrão (incógnitas: ' + vars.join(', ') + ')', sysLatex);
      push('Matriz aumentada inicial [A | b]', formatAugMatrixLatex(M, n));

      // Escalonamento de Gauss com pivoteamento parcial
      var pivotRow = 0;
      var pivotCols = [];
      var opCount = 0;
      for (var col = 0; col < n && pivotRow < m; col++) {
        var best = pivotRow;
        for (var r = pivotRow + 1; r < m; r++) {
          if (Math.abs(M[r][col]) > Math.abs(M[best][col])) best = r;
        }
        if (Math.abs(M[best][col]) < 1e-9) continue;

        if (best !== pivotRow) {
          var tmp = M[pivotRow]; M[pivotRow] = M[best]; M[best] = tmp;
          opCount++;
          push(
            'Troca de linhas (pivoteamento)',
            'L_{' + (pivotRow + 1) + '} \\leftrightarrow L_{' + (best + 1) + '} \\;\\Longrightarrow\\; ' + formatAugMatrixLatex(M, n)
          );
        }

        var pv = M[pivotRow][col];
        var opsThisCol = [];
        for (var rr = pivotRow + 1; rr < m; rr++) {
          if (Math.abs(M[rr][col]) < 1e-9) continue;
          var factor = M[rr][col] / pv;
          for (var cc = col; cc <= n; cc++) M[rr][cc] -= factor * M[pivotRow][cc];
          M[rr][col] = 0;
          var fTex = factor < 0 ? (' + ' + toExactLatex(Math.abs(factor))) : (' - ' + toExactLatex(factor));
          opsThisCol.push('L_{' + (rr + 1) + '} \\leftarrow L_{' + (rr + 1) + '}' + fTex + '\\cdot L_{' + (pivotRow + 1) + '}');
        }
        if (opsThisCol.length) {
          opCount++;
          push(
            'Eliminando ' + vars[col] + ' abaixo do pivô (L' + (pivotRow + 1) + ')',
            opsThisCol.join(',\\quad ') + ' \\;\\Longrightarrow\\; ' + formatAugMatrixLatex(M, n)
          );
        }
        pivotCols.push({ row: pivotRow, col: col });
        pivotRow++;
      }

      // Verifica inconsistência (linha [0 ... 0 | c ≠ 0])
      for (var ri = 0; ri < m; ri++) {
        var allZero = true;
        for (var ci = 0; ci < n; ci++) { if (Math.abs(M[ri][ci]) >= 1e-7) { allZero = false; break; } }
        if (allZero && Math.abs(M[ri][n]) >= 1e-6) {
          push(
            'Contradição encontrada na linha L' + (ri + 1),
            '0 = ' + toExactLatex(M[ri][n]) + ' \\quad(\\text{falso!})'
          );
          push('Classificação (SI)', '\\text{Sistema Impossível} \\implies S = \\varnothing', true);
          return {
            ok: true,
            steps: stepDetails.map(function (s) { return s.tex; }),
            stepDetails: stepDetails,
            note: 'Sistema ' + m + '×' + n + ' — SI (sem solução).',
            plotExpr: ''
          };
        }
      }

      var rank = pivotCols.length;
      if (rank < n) {
        var pivotColSet = {};
        pivotCols.forEach(function (pc) { pivotColSet[pc.col] = true; });
        var freeVars = vars.filter(function (_, idx) { return !pivotColSet[idx]; });
        push(
          'Posto menor que o número de incógnitas',
          '\\text{posto} = ' + rank + ' < n = ' + n + '\\;\\text{(variável(is) livre(s): } ' + freeVars.join(',\\; ') + '\\text{)}'
        );
        push('Classificação (SPI)', '\\text{Sistema Possível e Indeterminado} \\;(\\text{infinitas soluções})', true);
        return {
          ok: true,
          steps: stepDetails.map(function (s) { return s.tex; }),
          stepDetails: stepDetails,
          note: 'Sistema ' + m + '×' + n + ' — SPI (infinitas soluções).',
          plotExpr: ''
        };
      }

      // Substituição regressiva passo a passo (SPD)
      var sol = new Array(n).fill(0);
      var backSteps = [];
      for (var bi = rank - 1; bi >= 0; bi--) {
        var pInfo = pivotCols[bi];
        var rw = M[pInfo.row];
        var vCol = pInfo.col;
        var rhsRem = rw[n];
        var subTerms = [];
        for (var k = vCol + 1; k < n; k++) {
          if (Math.abs(rw[k]) < 1e-9) continue;
          rhsRem -= rw[k] * sol[k];
          subTerms.push((rw[k] > 0 ? ' + ' : ' - ') + toExactLatex(Math.abs(rw[k])) + ' \\cdot ' + fmtParen(sol[k]));
        }
        var val = rhsRem / rw[vCol];
        sol[vCol] = val;
        var leadTxt = Math.abs(rw[vCol] - 1) < 1e-9 ? vars[vCol] : (toExactLatex(rw[vCol]) + vars[vCol]);
        var eqBack = leadTxt + subTerms.join('') + ' = ' + toExactLatex(rw[n]);
        var divTxt = Math.abs(rw[vCol] - 1) < 1e-9 ? '' : (' = \\frac{' + toExactLatex(rhsRem) + '}{' + toExactLatex(rw[vCol]) + '}');
        backSteps.push(eqBack + ' \\implies ' + vars[vCol] + divTxt + ' = ' + toExactLatex(val));
      }
      push('Substituição regressiva (de baixo para cima)', '\\begin{aligned}' + backSteps.map(function (s) { return '& ' + s; }).join(' \\\\ ') + '\\end{aligned}');

      var solTuple = '\\left(' + sol.map(toExactLatex).join(',\\; ') + '\\right)';
      var solPairs = vars.map(function (v, idx) { return v + ' = ' + toExactLatex(sol[idx]); }).join(',\\quad ');
      push('Solução única (SPD)', solPairs + '\\quad\\Longrightarrow\\quad S = \\left\\{' + solTuple + '\\right\\}', true);

      // Verificação em todas as equações originais
      var checks = Morig.map(function (row, idx) {
        var sum = 0;
        for (var cIdx = 0; cIdx < n; cIdx++) sum += row[cIdx] * sol[cIdx];
        return '(\\text{L' + (idx + 1) + '})\\; ' + toExactLatex(sum) + ' = ' + toExactLatex(row[n]) + '\\;\\checkmark';
      });
      push('Verificação nas ' + m + ' equações originais', checks.join(' \\qquad '));

      return {
        ok: true,
        steps: stepDetails.map(function (s) { return s.tex; }),
        stepDetails: stepDetails,
        note: 'Sistema ' + m + '×' + n + ' (SPD) resolvido por escalonamento (' + opCount + ' operação(ões)).',
        plotExpr: ''
      };
    } catch (err) {
      return { ok: false, error: err.message || 'Sistema inválido.' };
    }
  }

  /* ---------------- Resolução passo a passo (1º e 2º grau) ---------------- */
  function fmtParen(v) {
    var t = toExactLatex(v);
    return v < -1e-9 ? '\\left(' + t + '\\right)' : t;
  }

  function fmtNumApprox(v, exactTex) {
    if (!isFinite(v)) return '';
    if (Math.abs(v - Math.round(v)) < 1e-7) return '';
    var approx = P ? P.fmtNumLatex(v, 3) : v.toFixed(3).replace('.', '{,}');
    // Evita repetir aproximação se o "exato" já for o próprio decimal
    if (exactTex === approx || exactTex.indexOf('\\sqrt') === -1 && exactTex.indexOf('\\frac') === -1 && exactTex.indexOf('\\pi') === -1 && exactTex.indexOf('e') === -1) {
      return '';
    }
    return ' \\approx ' + approx;
  }

  function fmtExactRoot(x) {
    var ex = toExactLatex(x);
    return ex + fmtNumApprox(x, ex);
  }

  function formatRadicalExact(n) {
    // Tenta simplificar √n para k√m quando n é inteiro positivo
    if (n < 0) return null;
    if (Math.abs(n) < 1e-9) return { tex: '0', isInt: true, isSimple: true };
    var sq = Math.sqrt(n);
    if (Math.abs(sq - Math.round(sq)) < 1e-7) {
      return { tex: String(Math.round(sq)), isInt: true, isSimple: true };
    }
    if (Math.abs(n - Math.round(n)) < 1e-7 && n > 0 && n <= 10000) {
      var ni = Math.round(n);
      var out = 1, rem = ni;
      for (var k = 2; k * k <= rem; k++) {
        while (rem % (k * k) === 0) {
          out *= k;
          rem = rem / (k * k);
        }
      }
      if (rem === 1) return { tex: String(out), isInt: true, isSimple: true };
      var tex = (out === 1 ? '' : String(out)) + '\\sqrt{' + rem + '}';
      return { tex: tex, isInt: false, isSimple: false };
    }
    var texFallback = toExactLatex(sq);
    return { tex: texFallback, isInt: false, isSimple: false };
  }

  function evalPolyAt(p, x) {
    var s = 0;
    for (var i = 0; i < p.length; i++) s += (p[i] || 0) * Math.pow(x, i);
    return s;
  }

  function formatLinearTransposition(pL, pR) {
    var aL = pL[1] || 0, bL = pL[0] || 0;
    var aR = pR[1] || 0, bR = pR[0] || 0;
    var xParts = [];
    if (Math.abs(aL) >= 1e-9) xParts.push(polyToLatex([0, aL], 'x'));
    if (Math.abs(aR) >= 1e-9) {
      var negAR = -aR;
      if (!xParts.length) xParts.push(polyToLatex([0, negAR], 'x'));
      else xParts.push((negAR < 0 ? ' - ' : ' + ') + polyToLatex([0, Math.abs(negAR)], 'x'));
    }
    var cParts = [];
    if (Math.abs(bR) >= 1e-9) cParts.push(toExactLatex(bR));
    if (Math.abs(bL) >= 1e-9) {
      var negBL = -bL;
      if (!cParts.length) cParts.push(toExactLatex(negBL));
      else cParts.push((negBL < 0 ? ' - ' : ' + ') + toExactLatex(Math.abs(negBL)));
    }
    var lhsT = xParts.length ? xParts.join('') : '0';
    var rhsT = cParts.length ? cParts.join('') : '0';
    return lhsT + ' = ' + rhsT;
  }

  function solveEquation(rawEq) {
    if (/[;\n|]/.test(String(rawEq || ''))) {
      var eqCount = String(rawEq || '').split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean).length;
      if (eqCount >= 3) return solveSystemN(rawEq);
      return solveSystem2x2(rawEq, 'auto');
    }
    try {
      var norm = P.normalizeInput(rawEq);
      var parts = norm.split('=');
      if (parts.length > 2) return { ok: false, error: 'Use apenas um sinal de igual "=". ' };
      var lhs = P.parseExpression(parts[0]);
      var rhs = parts.length === 2 && parts[1].trim() ? P.parseExpression(parts[1]) : { type: 'num', value: 0 };
      var diffAst = { type: 'bin', op: '-', left: lhs, right: rhs };
      var p = astToPoly(diffAst, 'x');
      if (!p) return { ok: false, error: 'Resolvo equações polinomiais de 1º e 2º grau em x.' };
      var pL = astToPoly(lhs, 'x');
      var pR = astToPoly(rhs, 'x');
      var hasExplicitRhs = parts.length === 2 && !!parts[1].trim();
      var deg = p.length - 1;
      var origRawTex = P.astToLatex(lhs) + ' = ' + (hasExplicitRhs ? P.astToLatex(rhs) : '0');
      var expandedEqTex = (pL && pR) ? (polyToLatex(pL, 'x') + ' = ' + polyToLatex(pR, 'x')) : origRawTex;
      var plotExpr = 'y = ' + parts[0].trim() + (hasExplicitRhs ? ' - (' + parts[1].trim() + ')' : '');

      var stepDetails = [];
      var pushStep = function (label, tex, isFinal) {
        stepDetails.push({ label: label, tex: tex, final: !!isFinal });
      };
      var finish = function (note, usePlot) {
        return {
          ok: true,
          steps: stepDetails.map(function (s) { return s.tex; }),
          stepDetails: stepDetails,
          note: note,
          plotExpr: usePlot === false ? '' : plotExpr
        };
      };

      if (deg === 0) {
        var k = p[0];
        pushStep('Equação original', origRawTex);
        if (origRawTex !== expandedEqTex) pushStep('Expandindo os termos', expandedEqTex);
        pushStep('Redução', toExactLatex(k) + ' = 0');
        if (Math.abs(k) < 1e-9) {
          pushStep('Conclusão', '\\text{Identidade verdadeira} \\implies S = \\mathbb{R}\\;(\\text{infinitas soluções})', true);
          return finish('Equação identidade: verdadeira para qualquer x real.', false);
        }
        pushStep('Conclusão', '\\text{Contradição} \\implies S = \\varnothing\\;(\\text{sem solução real})', true);
        return finish('Equação impossível: nenhum valor de x satisfaz a igualdade.', false);
      }

      if (deg === 1) {
        var b = p[0], a = p[1];
        var x = -b / a;
        var rhsConst = -b;
        var aTex = toExactLatex(a);
        var rhsTex = toExactLatex(rhsConst);

        pushStep('Equação original', origRawTex);
        if (origRawTex.replace(/\s+/g, '') !== expandedEqTex.replace(/\s+/g, '')) {
          pushStep('Expandindo (distributiva / simplificação)', expandedEqTex);
        }

        if (pL && pR) {
          var needsMove = Math.abs(pR[1] || 0) >= 1e-9 || Math.abs(pL[0] || 0) >= 1e-9;
          var transTex = formatLinearTransposition(pL, pR);
          if (needsMove) {
            pushStep('Transposição (x à esquerda, constantes à direita)', transTex);
          }
        }

        var reducedTex = polyToLatex([0, a], 'x') + ' = ' + rhsTex;
        if (!stepDetails.length || stepDetails[stepDetails.length - 1].tex !== reducedTex) {
          pushStep('Redução dos termos semelhantes', reducedTex);
        }

        if (Math.abs(a + 1) < 1e-9) {
          pushStep('Multiplicando os dois lados por (-1)', 'x = -' + fmtParen(rhsConst));
        } else if (Math.abs(a - 1) >= 1e-9) {
          pushStep('Dividindo os dois lados por ' + aTex, 'x = \\frac{' + rhsTex + '}{' + aTex + '}');
        }

        var solExact = toExactLatex(x);
        var solApprox = fmtNumApprox(x, solExact);
        pushStep('Solução', 'x = ' + solExact + solApprox + '\\quad\\Longrightarrow\\quad S = \\left\\{' + solExact + '\\right\\}', true);

        // Verificação automática substituindo na equação original expandida
        if (pL && pR) {
          var valL = evalPolyAt(pL, x);
          var valR = evalPolyAt(pR, x);
          if (Math.abs(valL - valR) < 1e-5) {
            var xSub = fmtParen(x);
            var buildSubSide = function (poly) {
              var pc = poly[1] || 0, cc = poly[0] || 0;
              var partsSub = [];
              if (Math.abs(pc) >= 1e-9) {
                partsSub.push((Math.abs(pc - 1) < 1e-9 ? '' : (Math.abs(pc + 1) < 1e-9 ? '-' : toExactLatex(pc) + ' \\cdot ')) + xSub);
              }
              if (Math.abs(cc) >= 1e-9 || !partsSub.length) {
                if (!partsSub.length) partsSub.push(toExactLatex(cc));
                else partsSub.push((cc > 0 ? ' + ' : ' - ') + toExactLatex(Math.abs(cc)));
              }
              return partsSub.join('');
            };
            pushStep(
              'Verificação (substituindo x = ' + solExact + ')',
              buildSubSide(pL) + ' = ' + buildSubSide(pR) + ' \\;\\Longrightarrow\\; ' + toExactLatex(valL) + ' = ' + toExactLatex(valR) + ' \\;\\checkmark'
            );
          }
        }

        return finish('Equação do 1º grau resolvida passo a passo (' + stepDetails.length + ' etapas).');
      }

      if (deg === 2) {
        var c = p[0], bb = p[1], aa = p[2];
        var stdTex = polyToLatex(p, 'x') + ' = 0';

        pushStep('Equação original', origRawTex);
        if (origRawTex.replace(/\s+/g, '') !== expandedEqTex.replace(/\s+/g, '')) {
          pushStep('Expandindo os termos', expandedEqTex);
        }
        if (expandedEqTex.replace(/\s+/g, '') !== stdTex.replace(/\s+/g, '')) {
          pushStep('Forma geral reduzida (ax² + bx + c = 0)', stdTex);
        }

        var tipo = (Math.abs(bb) < 1e-9 && Math.abs(c) < 1e-9) ? 'incompleta (b = 0 e c = 0)'
          : (Math.abs(bb) < 1e-9 ? 'incompleta (b = 0)'
            : (Math.abs(c) < 1e-9 ? 'incompleta (c = 0)' : 'completa'));

        pushStep(
          'Coeficientes — equação ' + tipo,
          'a = ' + toExactLatex(aa) + ',\\quad b = ' + toExactLatex(bb) + ',\\quad c = ' + toExactLatex(c)
        );

        // Caminho didático 1: b = 0 e c = 0
        if (Math.abs(bb) < 1e-9 && Math.abs(c) < 1e-9) {
          if (Math.abs(aa - 1) >= 1e-9) {
            pushStep('Isolando x²', 'x^{2} = \\frac{0}{' + toExactLatex(aa) + '} = 0');
          }
          pushStep('Extraindo a raiz quadrada', 'x = \\pm\\sqrt{0} = 0');
          pushStep('Solução', 'x_1 = x_2 = 0 \\;(\\text{raiz dupla}) \\quad\\Longrightarrow\\quad S = \\{0\\}', true);
          return finish('Equação do 2º grau incompleta (b = c = 0).');
        }

        // Caminho didático 2: b = 0 e c ≠ 0 (isolamento direto)
        if (Math.abs(bb) < 1e-9) {
          var rhs2 = -c;
          var xSq = rhs2 / aa;
          if (Math.abs(aa - 1) >= 1e-9) {
            pushStep('Isolando o termo em x²', polyToLatex([0, 0, aa], 'x') + ' = ' + toExactLatex(rhs2));
            var rawDiv2 = '\\frac{' + toExactLatex(rhs2) + '}{' + toExactLatex(aa) + '}';
            var simpDiv2 = toExactLatex(xSq);
            pushStep('Dividindo os dois lados por ' + toExactLatex(aa), 'x^{2} = ' + rawDiv2 + (rawDiv2 !== simpDiv2 ? ' = ' + simpDiv2 : ''));
          } else {
            pushStep('Isolando o termo em x²', 'x^{2} = ' + toExactLatex(xSq));
          }
          if (xSq < -1e-9) {
            pushStep('Conclusão em ℝ', 'x^{2} = ' + toExactLatex(xSq) + ' < 0 \\implies \\nexists x \\in \\mathbb{R} \\;\\Longrightarrow\\; S = \\varnothing', true);
            return finish('Equação do 2º grau incompleta sem raízes reais.');
          }
          var rPos = Math.sqrt(Math.max(0, xSq));
          var rNeg = -rPos;
          var rInfo = formatRadicalExact(xSq);
          var rawSqrtTex = '\\sqrt{' + toExactLatex(xSq) + '}';
          var sqrtEqTex = (rInfo.tex !== rawSqrtTex) ? (' = \\pm ' + rInfo.tex) : '';
          pushStep('Extraindo a raiz quadrada (±)', 'x = \\pm' + rawSqrtTex + sqrtEqTex);
          var rPosEx = toExactLatex(rPos), rNegEx = toExactLatex(rNeg);
          pushStep('Duas raízes opostas', 'x_1 = ' + rNegEx + fmtNumApprox(rNeg, rNegEx) + ',\\quad x_2 = ' + rPosEx + fmtNumApprox(rPos, rPosEx));
          pushStep('Conjunto solução', 'S = \\left\\{' + rNegEx + ',\\; ' + rPosEx + '\\right\\}', true);
          return finish('Equação do 2º grau incompleta (b = 0), resolvida por isolamento direto.');
        }

        // Caminho didático 3: c = 0 e b ≠ 0 (fatoração por evidência)
        if (Math.abs(c) < 1e-9) {
          var innerLin = polyToLatex([bb, aa], 'x');
          var rZero = 0;
          var rLin = -bb / aa;
          pushStep('Colocando x em evidência', 'x\\left(' + innerLin + '\\right) = 0');
          pushStep('Propriedade do produto nulo', 'x_1 = 0 \\quad\\text{ou}\\quad ' + innerLin + ' = 0');
          pushStep('Resolvendo a equação do 1º grau', polyToLatex([0, aa], 'x') + ' = ' + toExactLatex(-bb) + (Math.abs(aa - 1) >= 1e-9 ? ' \\implies x_2 = \\frac{' + toExactLatex(-bb) + '}{' + toExactLatex(aa) + '}' : ''));
          var rLinEx = toExactLatex(rLin);
          var sLo = Math.min(rZero, rLin), sHi = Math.max(rZero, rLin);
          pushStep('Solução', 'x_1 = 0,\\quad x_2 = ' + rLinEx + fmtNumApprox(rLin, rLinEx) + '\\quad\\Longrightarrow\\quad S = \\left\\{' + toExactLatex(sLo) + ',\\; ' + toExactLatex(sHi) + '\\right\\}', true);
          return finish('Equação do 2º grau incompleta (c = 0), resolvida por fatoração.');
        }

        // Caminho completo: Fórmula de Bhaskara passo a passo
        var b2 = bb * bb;
        var fourAC = 4 * aa * c;
        var delta = b2 - fourAC;
        var twoA = 2 * aa;
        var negB = -bb;

        pushStep('Fórmula do discriminante (Δ)', '\\Delta = b^{2} - 4ac');
        pushStep('Substituindo a, b e c em Δ', '\\Delta = ' + fmtParen(bb) + '^{2} - 4 \\cdot ' + fmtParen(aa) + ' \\cdot ' + fmtParen(c));
        var signMid = fourAC < -1e-9 ? (' + ' + toExactLatex(Math.abs(fourAC))) : (' - ' + toExactLatex(fourAC));
        pushStep(
          'Calculando o valor de Δ',
          '\\Delta = ' + toExactLatex(b2) + ' - ' + fmtParen(fourAC) + (fourAC < -1e-9 ? ' = ' + toExactLatex(b2) + signMid : '') + ' = ' + toExactLatex(delta)
        );

        if (delta < -1e-9) {
          pushStep('Análise do discriminante', '\\Delta = ' + toExactLatex(delta) + ' < 0 \\implies \\nexists \\sqrt{\\Delta} \\in \\mathbb{R}');
          pushStep('Conjunto solução', 'S = \\varnothing \\;(\\text{não possui raízes reais})', true);
          return finish('Equação do 2º grau completa sem raízes reais (Δ < 0).');
        }

        pushStep('Fórmula de Bhaskara', 'x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}');

        if (Math.abs(delta) < 1e-9) {
          var x0 = negB / twoA;
          var x0Ex = toExactLatex(x0);
          pushStep(
            'Substituindo (como Δ = 0, √Δ = 0)',
            'x = \\frac{-' + fmtParen(bb) + ' \\pm \\sqrt{0}}{2 \\cdot ' + fmtParen(aa) + '} = \\frac{' + toExactLatex(negB) + '}{' + toExactLatex(twoA) + '}'
          );
          pushStep('Solução (raiz real dupla)', 'x_1 = x_2 = ' + x0Ex + fmtNumApprox(x0, x0Ex) + '\\quad\\Longrightarrow\\quad S = \\left\\{' + x0Ex + '\\right\\}', true);
          return finish('Equação do 2º grau completa com raiz real dupla (Δ = 0).');
        }

        var sd = Math.sqrt(delta);
        var radInfo = formatRadicalExact(delta);
        var sdApprox = fmtNumApprox(sd, radInfo.tex);
        pushStep('Raiz do discriminante', '\\sqrt{\\Delta} = \\sqrt{' + toExactLatex(delta) + '} = ' + radInfo.tex + sdApprox);
        pushStep(
          'Substituindo na fórmula de Bhaskara',
          'x = \\frac{-' + fmtParen(bb) + ' \\pm ' + radInfo.tex + '}{2 \\cdot ' + fmtParen(aa) + '} = \\frac{' + toExactLatex(negB) + ' \\pm ' + radInfo.tex + '}{' + toExactLatex(twoA) + '}'
        );

        var x1 = (negB + sd) / twoA;
        var x2 = (negB - sd) / twoA;
        var x1Ex = toExactLatex(x1);
        var x2Ex = toExactLatex(x2);

        if (radInfo.isInt) {
          var num1 = negB + sd;
          var num2 = negB - sd;
          pushStep('Calculando x₁ (+)', 'x_1 = \\frac{' + toExactLatex(negB) + ' + ' + toExactLatex(sd) + '}{' + toExactLatex(twoA) + '} = \\frac{' + toExactLatex(num1) + '}{' + toExactLatex(twoA) + '} = ' + x1Ex + fmtNumApprox(x1, x1Ex));
          pushStep('Calculando x₂ (−)', 'x_2 = \\frac{' + toExactLatex(negB) + ' - ' + toExactLatex(sd) + '}{' + toExactLatex(twoA) + '} = \\frac{' + toExactLatex(num2) + '}{' + toExactLatex(twoA) + '} = ' + x2Ex + fmtNumApprox(x2, x2Ex));
        } else {
          pushStep('Calculando x₁ (+)', 'x_1 = \\frac{' + toExactLatex(negB) + ' + ' + radInfo.tex + '}{' + toExactLatex(twoA) + '} \\approx ' + (P ? P.fmtNumLatex(x1, 4) : x1.toFixed(4).replace('.', '{,}')));
          pushStep('Calculando x₂ (−)', 'x_2 = \\frac{' + toExactLatex(negB) + ' - ' + radInfo.tex + '}{' + toExactLatex(twoA) + '} \\approx ' + (P ? P.fmtNumLatex(x2, 4) : x2.toFixed(4).replace('.', '{,}')));
        }

        var lo = Math.min(x1, x2), hi = Math.max(x1, x2);
        pushStep('Conjunto solução', 'S = \\left\\{' + toExactLatex(lo) + ',\\; ' + toExactLatex(hi) + '\\right\\}', true);

        // Conferência por Soma e Produto (Vieta)
        var soma = -bb / aa;
        var prod = c / aa;
        pushStep(
          'Conferência (Soma e Produto)',
          'x_1 + x_2 = -\\frac{b}{a} = ' + toExactLatex(soma) + ',\\qquad x_1 \\cdot x_2 = \\frac{c}{a} = ' + toExactLatex(prod) + '\\;\\checkmark'
        );

        return finish('Equação do 2º grau completa resolvida por Bhaskara (' + stepDetails.length + ' etapas).');
      }

      return { ok: false, error: 'Equação de grau ' + deg + ': clique no gráfico para encontrar as raízes numericamente.' };
    } catch (err) {
      return { ok: false, error: err.message || 'Equação inválida.' };
    }
  }

  /* ---------------- Derivada Simbólica Elementar ---------------- */
  function nNum(v) { return { type: 'num', value: v, raw: String(v) }; }
  function nAdd(a, b) {
    if (a.type === 'num' && a.value === 0) return b;
    if (b.type === 'num' && b.value === 0) return a;
    if (a.type === 'num' && b.type === 'num') return nNum(a.value + b.value);
    return { type: 'bin', op: '+', left: a, right: b };
  }
  function nSub(a, b) {
    if (b.type === 'num' && b.value === 0) return a;
    if (a.type === 'num' && a.value === 0) return { type: 'neg', arg: b };
    if (a.type === 'num' && b.type === 'num') return nNum(a.value - b.value);
    return { type: 'bin', op: '-', left: a, right: b };
  }
  function nMul(a, b) {
    if ((a.type === 'num' && a.value === 0) || (b.type === 'num' && b.value === 0)) return nNum(0);
    if (a.type === 'num' && a.value === 1) return b;
    if (b.type === 'num' && b.value === 1) return a;
    if (a.type === 'num' && b.type === 'num') return nNum(a.value * b.value);
    return { type: 'bin', op: '*', left: a, right: b };
  }
  function nDiv(a, b) {
    if (a.type === 'num' && a.value === 0) return nNum(0);
    if (b.type === 'num' && b.value === 1) return a;
    return { type: 'bin', op: '/', left: a, right: b };
  }
  function nPow(a, b) {
    if (b.type === 'num' && b.value === 0) return nNum(1);
    if (b.type === 'num' && b.value === 1) return a;
    return { type: 'bin', op: '^', left: a, right: b };
  }

  function diffAst(ast, v) {
    switch (ast.type) {
      case 'num':
      case 'const':
        return nNum(0);
      case 'var':
        return ast.name === v ? nNum(1) : nNum(0);
      case 'neg': {
        var dn = diffAst(ast.arg, v);
        if (dn.type === 'num' && dn.value === 0) return nNum(0);
        return { type: 'neg', arg: dn };
      }
      case 'bin': {
        var u = ast.left, w = ast.right;
        var du = diffAst(u, v), dw = diffAst(w, v);
        if (ast.op === '+') return nAdd(du, dw);
        if (ast.op === '-') return nSub(du, dw);
        if (ast.op === '*') return nAdd(nMul(du, w), nMul(u, dw));
        if (ast.op === '/') return nDiv(nSub(nMul(du, w), nMul(u, dw)), nPow(w, nNum(2)));
        if (ast.op === '^') {
          var wVars = P.collectVars(w);
          if (!wVars[v]) {
            // u^n => n * u^(n-1) * u'
            return nMul(nMul(w, nPow(u, nSub(w, nNum(1)))), du);
          }
          // e^w
          if (u.type === 'const' && u.name === 'e') {
            return nMul(ast, dw);
          }
          // a^w => a^w * ln(a) * w'
          var uVars = P.collectVars(u);
          if (!uVars[v]) {
            return nMul(nMul(ast, { type: 'call', name: 'ln', args: [u] }), dw);
          }
        }
        return nNum(NaN);
      }
      case 'call': {
        var arg = ast.args[0];
        var darg = diffAst(arg, v);
        switch (ast.name) {
          case 'sin': return nMul({ type: 'call', name: 'cos', args: [arg] }, darg);
          case 'cos': return nMul({ type: 'neg', arg: { type: 'call', name: 'sin', args: [arg] } }, darg);
          case 'tan': return nMul(nPow({ type: 'call', name: 'sec', args: [arg] }, nNum(2)), darg);
          case 'ln': return nDiv(darg, arg);
          case 'exp': return nMul(ast, darg);
          case 'sqrt': return nDiv(darg, nMul(nNum(2), ast));
        }
        return nNum(NaN);
      }
    }
    return nNum(NaN);
  }

  function symbolicDerivative(exprStr) {
    try {
      var clean = String(exprStr || '').replace(/^[a-zA-Z](\(x\))?\s*=\s*/, '').trim();
      var ast = P.parseExpression(clean);
      var p = astToPoly(ast, 'x');
      if (p) {
        if (p.length <= 1) return { ok: true, latex: "f'(x) = 0", plotExpr: 'y = 0' };
        var dp = p.slice(1).map(function (c, i) { return c * (i + 1); });
        var tex = polyToLatex(dp, 'x');
        var rawOut = dp.map(function (c, i) {
          if (Math.abs(c) < 1e-9) return '';
          if (i === 0) return String(Number(c.toFixed(6)));
          return Number(c.toFixed(6)) + '*x^' + i;
        }).filter(Boolean).join(' + ').replace(/\+\s*-/g, '- ');
        return { ok: true, latex: "f'(x) = " + tex, plotExpr: 'y = ' + (rawOut || '0') };
      }
      var dAst = diffAst(ast, 'x');
      return { ok: true, latex: "f'(x) = " + P.astToLatex(dAst), plotExpr: '' };
    } catch (err) {
      return { ok: false, error: err.message || 'Função inválida.' };
    }
  }

  global.CMAT_LAB_CAS = {
    toExactLatex: toExactLatex,
    toRational: toRational,
    expandExpression: expandExpression,
    factorPolynomial: factorPolynomial,
    solveEquation: solveEquation,
    solveSystem2x2: solveSystem2x2,
    solveSystemN: solveSystemN,
    symbolicDerivative: symbolicDerivative
  };
})(window);
