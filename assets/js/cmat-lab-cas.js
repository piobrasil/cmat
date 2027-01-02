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

  /* =========================================================================
     CAS v2: Inequações (1º/2º + Varal de Sinais), Exp/Log (com CE),
             Matrizes/Determinantes (2×2 e 3×3 Sarrus) e Frações Algébricas
     ========================================================================= */
  function opLatex(op) {
    if (op === '<=') return '\\le';
    if (op === '>=') return '\\ge';
    return op;
  }

  function intervalTex(lo, hi, incLo, incHi) {
    var lBr = incLo ? '[' : ']';
    var rBr = incHi ? ']' : '[';
    var lStr = lo === -Infinity ? '-\\infty' : lo;
    var rStr = hi === Infinity ? '+\\infty' : hi;
    if (lo === -Infinity) lBr = ']';
    if (hi === Infinity) rBr = '[';
    return lBr + '\\,' + lStr + ';\\,' + rStr + '\\,' + rBr;
  }

  function testSign(val, op) {
    if (op === '>') return val > 0;
    if (op === '>=') return val >= 0;
    if (op === '<') return val < 0;
    if (op === '<=') return val <= 0;
    return false;
  }

  function solveInequality(rawInput) {
    var s = String(rawInput || '').trim()
      .replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/−/g, '-');
    var m = s.match(/^([\s\S]+?)(<=|>=|<|>)([\s\S]+)$/);
    if (!m) {
      return { ok: false, error: 'Use um sinal de desigualdade (<, >, <= ou >=). Ex.: x^2 - 5x + 6 <= 0' };
    }
    var lhsRaw = m[1].trim(), op = m[2], rhsRaw = m[3].trim();
    try {
      var pL = astToPoly(P.parseExpression(lhsRaw), 'x');
      var pR = astToPoly(P.parseExpression(rhsRaw), 'x');
      if (!pL || !pR) {
        return { ok: false, error: 'Informe uma inequação polinomial em x (1º ou 2º grau).' };
      }
      var p = polyAdd(pL, pR, -1);
      var deg = p.length - 1;
      var strict = (op === '<' || op === '>');
      var wantPos = (op === '>' || op === '>=');
      var steps = [];
      var opT = opLatex(op);

      steps.push({ label: 'Inequação original', tex: polyToLatex(pL, 'x') + ' ' + opT + ' ' + polyToLatex(pR, 'x') });
      steps.push({ label: 'Forma padrão (tudo à esquerda)', tex: polyToLatex(p, 'x') + ' ' + opT + ' 0' });

      if (deg === 0) {
        var truth = testSign(p[0], op);
        steps.push({
          label: 'Análise numérica',
          tex: toExactLatex(p[0]) + ' ' + opT + ' 0 \\implies ' + (truth ? '\\text{Verdadeiro}' : '\\text{Falso}')
        });
        steps.push({
          label: 'Conjunto solução',
          tex: truth ? 'S = \\mathbb{R}' : 'S = \\varnothing',
          final: true
        });
        return {
          ok: true,
          steps: steps.map(function (st) { return st.tex; }),
          stepDetails: steps,
          note: truth ? 'Identidade sempre verdadeira (S = ℝ)' : 'Sem solução real (S = ∅)',
          plotExpr: 'y = ' + polyToLatex(p, 'x').replace(/\{,\}/g, '.').replace(/\\cdot/g, '*')
        };
      }

      if (deg === 1) {
        var b = p[0], a = p[1];
        var rVal = -b / a;
        var rTex = fmtExactRoot(rVal);
        var inv = a < 0;
        var finalOp = inv ? (op === '<' ? '>' : op === '<=' ? '>=' : op === '>' ? '<' : '<=') : op;
        steps.push({
          label: 'Isolando o termo com x',
          tex: toExactLatex(a) + 'x ' + opT + ' ' + toExactLatex(-b)
        });
        steps.push({
          label: inv ? 'Dividindo por a < 0 (inverte o sinal!)' : 'Dividindo por a > 0 (mantém o sinal)',
          tex: 'x ' + opLatex(finalOp) + ' ' + rTex
        });
        var signL = a > 0 ? '-' : '+';
        var signR = a > 0 ? '+' : '-';
        steps.push({
          label: 'Estudo do sinal (varal)',
          tex: '\\begin{array}{c|ccc} x & (-\\infty) & ' + rTex + ' & (+\\infty) \\\\ \\hline P(x) & ' + signL + ' & 0 & ' + signR + ' \\end{array}'
        });
        var intStr = (finalOp === '<' || finalOp === '<=')
          ? intervalTex(-Infinity, rTex, false, !strict)
          : intervalTex(rTex, Infinity, !strict, false);
        steps.push({
          label: 'Conjunto solução',
          tex: 'S = \\{x \\in \\mathbb{R} \\mid x ' + opLatex(finalOp) + ' ' + rTex + '\\} = ' + intStr,
          final: true
        });
        return {
          ok: true,
          steps: steps.map(function (st) { return st.tex; }),
          stepDetails: steps,
          note: inv ? 'Inequação do 1º grau (sinal invertido ao dividir por negativo)' : 'Inequação do 1º grau resolvida com estudo do sinal',
          plotExpr: rawInput.replace(/≤/g, '<=').replace(/≥/g, '>=')
        };
      }

      if (deg === 2) {
        var c2 = p[0], b2 = p[1], a2 = p[2];
        var delta = b2 * b2 - 4 * a2 * c2;
        if (Math.abs(delta) < 1e-9) delta = 0;
        steps.push({
          label: 'Coeficientes e discriminante',
          tex: 'a = ' + toExactLatex(a2) + ',\\; b = ' + toExactLatex(b2) + ',\\; c = ' + toExactLatex(c2) + ' \\implies \\Delta = ' + toExactLatex(delta)
        });
        steps.push({
          label: 'Concavidade da parábola',
          tex: a2 > 0 ? 'a > 0 \\implies \\text{concavidade para cima } (\\cup)' : 'a < 0 \\implies \\text{concavidade para baixo } (\\cap)'
        });

        var solTex = '';
        var note = '';
        if (delta < 0) {
          var sgn = a2 > 0 ? '+' : '-';
          var okAll = wantPos ? (a2 > 0) : (a2 < 0);
          steps.push({
            label: 'Estudo do sinal (sem raízes reais)',
            tex: '\\Delta < 0 \\implies P(x) \\text{ tem sempre o sinal de } a\\;(' + sgn + ')\\text{ para todo } x \\in \\mathbb{R}'
          });
          solTex = okAll ? 'S = \\mathbb{R}' : 'S = \\varnothing';
          note = okAll ? 'Verdadeiro para todo real (S = ℝ)' : 'Sem solução real (S = ∅)';
        } else if (delta === 0) {
          var x0 = -b2 / (2 * a2);
          var x0Tex = fmtExactRoot(x0);
          var sgn0 = a2 > 0 ? '+' : '-';
          steps.push({
            label: 'Raiz real dupla',
            tex: 'x_1 = x_2 = ' + x0Tex
          });
          steps.push({
            label: 'Varal de sinais',
            tex: '\\begin{array}{c|ccc} x & (-\\infty) & ' + x0Tex + ' & (+\\infty) \\\\ \\hline P(x) & ' + sgn0 + ' & 0 & ' + sgn0 + ' \\end{array}'
          });
          var sameSign = wantPos ? (a2 > 0) : (a2 < 0);
          if (sameSign && !strict) { solTex = 'S = \\mathbb{R}'; note = 'Verdadeiro para todo real'; }
          else if (sameSign && strict) { solTex = 'S = \\mathbb{R} - \\{' + x0Tex + '\\}'; note = 'Todos os reais, exceto a raiz dupla'; }
          else if (!sameSign && !strict) { solTex = 'S = \\{' + x0Tex + '\\}'; note = 'Apenas a raiz dupla satisfaz'; }
          else { solTex = 'S = \\varnothing'; note = 'Sem solução real'; }
        } else {
          var sd = Math.sqrt(delta);
          var r1 = (-b2 - sd) / (2 * a2);
          var r2 = (-b2 + sd) / (2 * a2);
          var x1 = Math.min(r1, r2), x2 = Math.max(r1, r2);
          var x1T = fmtExactRoot(x1), x2T = fmtExactRoot(x2);
          steps.push({
            label: 'Raízes reais ordenadas',
            tex: 'x_1 = ' + x1T + ',\\qquad x_2 = ' + x2T
          });
          var sOut = a2 > 0 ? '+' : '-';
          var sIn = a2 > 0 ? '-' : '+';
          steps.push({
            label: 'Varal de sinais (fator: sinal de a fora, oposto entre as raízes)',
            tex: '\\begin{array}{c|ccccc} x & (-\\infty) & ' + x1T + ' & & ' + x2T + ' & (+\\infty) \\\\ \\hline P(x) & ' + sOut + ' & 0 & ' + sIn + ' & 0 & ' + sOut + ' \\end{array}'
          });
          var wantOut = wantPos ? (a2 > 0) : (a2 < 0);
          if (wantOut) {
            solTex = 'S = ' + intervalTex(-Infinity, x1T, false, !strict) + ' \\cup ' + intervalTex(x2T, Infinity, !strict, false);
            note = 'União de dois intervalos externos às raízes';
          } else {
            solTex = 'S = ' + intervalTex(x1T, x2T, !strict, !strict);
            note = 'Intervalo entre as raízes reais';
          }
        }
        steps.push({ label: 'Conjunto solução', tex: solTex, final: true });
        return {
          ok: true,
          steps: steps.map(function (st) { return st.tex; }),
          stepDetails: steps,
          note: note,
          plotExpr: rawInput.replace(/≤/g, '<=').replace(/≥/g, '>=')
        };
      }

      return { ok: false, error: 'Grau ' + deg + ' ainda não suportado em inequações passo a passo (use 1º ou 2º grau).' };
    } catch (err) {
      return { ok: false, error: err.message || 'Inequação inválida.' };
    }
  }

  function matchSmallPower(base, target) {
    if (!isFinite(base) || !isFinite(target) || base <= 0 || base === 1 || target <= 0) return null;
    var exp = Math.log(target) / Math.log(base);
    var fr = toRational(exp, 12, 1e-6);
    if (fr && Math.abs(Math.pow(base, fr.n / fr.d) - target) < 1e-6) return fr;
    return null;
  }

  function findCommonBase(a, b) {
    var bases = [2, 3, 5, 6, 7, 10];
    for (var i = 0; i < bases.length; i++) {
      var B = bases[i];
      var ea = matchSmallPower(B, a);
      var eb = matchSmallPower(B, b);
      if (ea && eb) return { base: B, expA: ea, expB: eb };
    }
    return null;
  }

  function solveLinEqForStep(lhsPoly, rhsPoly, steps) {
    var diff = polyAdd(lhsPoly, rhsPoly, -1);
    if (diff.length === 2) {
      var xVal = -diff[0] / diff[1];
      steps.push({ label: 'Resolvendo a equação linear', tex: polyToLatex(diff, 'x') + ' = 0 \\implies x = ' + fmtExactRoot(xVal) });
      return [xVal];
    }
    if (diff.length === 3) {
      var c = diff[0], b = diff[1], a = diff[2];
      var delta = b * b - 4 * a * c;
      steps.push({ label: 'Equação do 2º grau', tex: polyToLatex(diff, 'x') + ' = 0 \\implies \\Delta = ' + toExactLatex(delta) });
      if (delta < 0) return [];
      if (Math.abs(delta) < 1e-9) return [-b / (2 * a)];
      var sd = Math.sqrt(delta);
      return [(-b - sd) / (2 * a), (-b + sd) / (2 * a)].sort(function (u, v) { return u - v; });
    }
    return null;
  }

  function solveExpLog(rawInput) {
    var s = String(rawInput || '').trim().replace(/−/g, '-');
    var eqParts = s.split('=');
    if (eqParts.length !== 2) {
      return { ok: false, error: 'Use "=" na equação. Ex.: 2^(x-1) = 8  ou  log_2(x - 1) = 3' };
    }
    var L = eqParts[0].trim(), R = eqParts[1].trim();
    var steps = [];

    // Caso 1: log_b(arg) = log_b(arg2)
    var logRe = /^(log(?:_([0-9.]+))?|ln)\s*\(([^()]+)\)$/i;
    var mL = L.match(logRe), mR = R.match(logRe);
    if (mL) {
      var getBase = function (m) {
        if (/^ln$/i.test(m[1])) return { val: Math.E, tex: 'e' };
        if (m[2]) return { val: Number(m[2]), tex: m[2] };
        return { val: 10, tex: '10' };
      };
      var bL = getBase(mL);
      if (!isFinite(bL.val) || bL.val <= 0 || Math.abs(bL.val - 1) < 1e-9) {
        return { ok: false, error: 'Base do logaritmo deve ser positiva e diferente de 1.' };
      }
      var argL = astToPoly(P.parseExpression(mL[3]), 'x');
      if (!argL) return { ok: false, error: 'Argumento do logaritmo deve ser polinômio em x.' };
      steps.push({ label: 'Equação logarítmica', tex: (bL.tex === 'e' ? '\\ln' : '\\log_{' + bL.tex + '}') + '\\left(' + polyToLatex(argL, 'x') + '\\right) = ' + R.replace(/log_([0-9.]+)/g, '\\log_{$1}').replace(/ln/g, '\\ln') });
      steps.push({ label: 'Condição de existência (CE)', tex: polyToLatex(argL, 'x') + ' > 0' });

      var targetPoly = null;
      var argR = null;
      if (mR) {
        var bR = getBase(mR);
        if (Math.abs(bL.val - bR.val) > 1e-6) {
          return { ok: false, error: 'Para igualar dois logaritmos, use a mesma base.' };
        }
        argR = astToPoly(P.parseExpression(mR[3]), 'x');
        if (!argR) return { ok: false, error: 'Argumento direito inválido.' };
        steps.push({ label: 'Condição de existência (lado direito)', tex: polyToLatex(argR, 'x') + ' > 0' });
        steps.push({ label: 'Igualando os logaritmandos (mesma base)', tex: polyToLatex(argL, 'x') + ' = ' + polyToLatex(argR, 'x') });
        targetPoly = argR;
      } else {
        var kVal;
        try {
          kVal = P.evalAst(P.parseExpression(R), {}, {});
        } catch (_) {
          return { ok: false, error: 'O lado direito precisa ser numérico ou outro logaritmo de mesma base.' };
        }
        if (!isFinite(kVal)) return { ok: false, error: 'Valor numérico inválido à direita.' };
        var rhsVal = Math.pow(bL.val, kVal);
        steps.push({ label: 'Definição de logaritmo', tex: polyToLatex(argL, 'x') + ' = ' + bL.tex + '^{' + toExactLatex(kVal) + '} = ' + toExactLatex(rhsVal) });
        targetPoly = [rhsVal];
      }

      var cand = solveLinEqForStep(argL, targetPoly, steps);
      if (cand === null) return { ok: false, error: 'Equação resultante deve ser de 1º ou 2º grau.' };
      var valid = cand.filter(function (rv) {
        var okL = evalPolyAt(argL, rv) > 1e-9;
        var okR = argR ? (evalPolyAt(argR, rv) > 1e-9) : true;
        return okL && okR;
      });
      var rejected = cand.filter(function (rv) { return valid.indexOf(rv) === -1; });
      if (rejected.length) {
        steps.push({ label: 'Verificação da CE (descartadas)', tex: rejected.map(fmtExactRoot).join(',\\;') + ' \\text{ violam a CE}' });
      }
      var solTex = valid.length
        ? 'S = \\{' + valid.map(fmtExactRoot).join(';\\;') + '\\}'
        : 'S = \\varnothing';
      steps.push({ label: 'Conjunto solução', tex: solTex, final: true });
      return {
        ok: true,
        steps: steps.map(function (st) { return st.tex; }),
        stepDetails: steps,
        note: valid.length ? 'Verificação de CE concluída!' : 'Nenhuma raiz satisfaz a Condição de Existência.'
      };
    }

    // Caso 2: Exponencial a^(f(x)) = k  ou  a^(f(x)) = b^(g(x))
    var expRe = /^([0-9.]+|\([^()]+\))\s*\^\s*(?:\(([^()]+)\)|([a-zA-Z0-9+\-*.]+))$/;
    var eL = L.match(expRe), eR = R.match(expRe);
    if (eL) {
      var aVal;
      try { aVal = P.evalAst(P.parseExpression(eL[1]), {}, {}); } catch (_) { aVal = NaN; }
      var fPoly = astToPoly(P.parseExpression(eL[2] || eL[3]), 'x');
      if (!isFinite(aVal) || aVal <= 0 || Math.abs(aVal - 1) < 1e-9 || !fPoly) {
        return { ok: false, error: 'Use uma base numérica positiva ≠ 1 e expoente polinomial em x.' };
      }

      if (eR) {
        var bVal;
        try { bVal = P.evalAst(P.parseExpression(eR[1]), {}, {}); } catch (_) { bVal = NaN; }
        var gPoly = astToPoly(P.parseExpression(eR[2] || eR[3]), 'x');
        if (!isFinite(bVal) || bVal <= 0 || Math.abs(bVal - 1) < 1e-9 || !gPoly) {
          return { ok: false, error: 'Lado direito exponencial inválido.' };
        }
        steps.push({ label: 'Equação exponencial', tex: toExactLatex(aVal) + '^{' + polyToLatex(fPoly, 'x') + '} = ' + toExactLatex(bVal) + '^{' + polyToLatex(gPoly, 'x') + '}' });
        var cb = findCommonBase(aVal, bVal);
        var expL, expR;
        if (cb) {
          var ea = cb.expA.n / cb.expA.d, eb = cb.expB.n / cb.expB.d;
          expL = fPoly.map(function (c) { return c * ea; });
          expR = gPoly.map(function (c) { return c * eb; });
          steps.push({ label: 'Reduzindo à mesma base ' + cb.base, tex: cb.base + '^{' + polyToLatex(expL, 'x') + '} = ' + cb.base + '^{' + polyToLatex(expR, 'x') + '}' });
          steps.push({ label: 'Igualando os expoentes', tex: polyToLatex(expL, 'x') + ' = ' + polyToLatex(expR, 'x') });
        } else {
          var la = Math.log(aVal), lb = Math.log(bVal);
          expL = fPoly.map(function (c) { return c * la; });
          expR = gPoly.map(function (c) { return c * lb; });
          steps.push({ label: 'Aplicando ln nos dois lados', tex: '(' + polyToLatex(fPoly, 'x') + ')\\ln(' + toExactLatex(aVal) + ') = (' + polyToLatex(gPoly, 'x') + ')\\ln(' + toExactLatex(bVal) + ')' });
        }
        var roots2 = solveLinEqForStep(expL, expR, steps);
        if (!roots2 || !roots2.length) {
          steps.push({ label: 'Conjunto solução', tex: 'S = \\varnothing', final: true });
          return { ok: true, steps: steps.map(function (st) { return st.tex; }), stepDetails: steps, note: 'Sem solução real.' };
        }
        steps.push({ label: 'Conjunto solução', tex: 'S = \\{' + roots2.map(fmtExactRoot).join(';\\;') + '\\}', final: true });
        return { ok: true, steps: steps.map(function (st) { return st.tex; }), stepDetails: steps, note: cb ? 'Resolvida por base comum!' : 'Resolvida via logaritmo natural!' };
      }

      var rhsN;
      try { rhsN = P.evalAst(P.parseExpression(R), {}, {}); } catch (_) { rhsN = NaN; }
      if (!isFinite(rhsN)) return { ok: false, error: 'Lado direito deve ser um número.' };
      steps.push({ label: 'Equação exponencial', tex: toExactLatex(aVal) + '^{' + polyToLatex(fPoly, 'x') + '} = ' + toExactLatex(rhsN) });
      if (rhsN <= 0) {
        steps.push({ label: 'Análise da imagem', tex: toExactLatex(aVal) + '^{u} > 0 \\text{ para todo } u \\in \\mathbb{R} \\implies \\text{impossível}' });
        steps.push({ label: 'Conjunto solução', tex: 'S = \\varnothing', final: true });
        return { ok: true, steps: steps.map(function (st) { return st.tex; }), stepDetails: steps, note: 'Potência de base positiva nunca é ≤ 0.' };
      }
      var exactExp = matchSmallPower(aVal, rhsN);
      var rhsExpVal = exactExp ? (exactExp.n / exactExp.d) : (Math.log(rhsN) / Math.log(aVal));
      if (exactExp) {
        steps.push({ label: 'Reduzindo à mesma base ' + toExactLatex(aVal), tex: toExactLatex(aVal) + '^{' + polyToLatex(fPoly, 'x') + '} = ' + toExactLatex(aVal) + '^{' + formatFracLatex(exactExp.n, exactExp.d) + '}' });
        steps.push({ label: 'Igualando os expoentes', tex: polyToLatex(fPoly, 'x') + ' = ' + formatFracLatex(exactExp.n, exactExp.d) });
      } else {
        steps.push({ label: 'Aplicando log na base ' + toExactLatex(aVal), tex: polyToLatex(fPoly, 'x') + ' = \\log_{' + toExactLatex(aVal) + '}(' + toExactLatex(rhsN) + ') \\approx ' + P.fmtNumLatex(rhsExpVal, 4) });
      }
      var rootsE = solveLinEqForStep(fPoly, [rhsExpVal], steps);
      if (!rootsE || !rootsE.length) {
        steps.push({ label: 'Conjunto solução', tex: 'S = \\varnothing', final: true });
        return { ok: true, steps: steps.map(function (st) { return st.tex; }), stepDetails: steps, note: 'Sem solução real.' };
      }
      steps.push({ label: 'Conjunto solução', tex: 'S = \\{' + rootsE.map(fmtExactRoot).join(';\\;') + '\\}', final: true });
      return { ok: true, steps: steps.map(function (st) { return st.tex; }), stepDetails: steps, note: exactExp ? 'Base comum exata!' : 'Logaritmo aplicado nos dois lados!' };
    }

    return { ok: false, error: 'Use formato exponencial (ex.: 2^(x-1) = 8) ou logarítmico (ex.: log_2(x-1) = 3).' };
  }

  function parseMatrixInput(rawInput) {
    var s = String(rawInput || '').trim().replace(/−/g, '-');
    // Remove colchetes externos estilo [[1,2],[3,4]]
    if (s.indexOf('[[') === 0) {
      s = s.replace(/^\[\[/, '').replace(/\]\]$/, '').replace(/\]\s*,\s*\[/g, ';');
    }
    var rowStrs = s.split(/[;\n]+/).map(function (r) { return r.replace(/[\[\]]/g, '').trim(); }).filter(Boolean);
    var mat = [];
    for (var i = 0; i < rowStrs.length; i++) {
      var parts = rowStrs[i].split(/[,\s]+/).filter(Boolean);
      var row = [];
      for (var j = 0; j < parts.length; j++) {
        var val = NaN;
        if (parts[j].indexOf('/') !== -1) {
          var fp = parts[j].split('/');
          if (fp.length === 2) val = Number(fp[0]) / Number(fp[1]);
        } else {
          val = Number(parts[j]);
        }
        if (!isFinite(val)) return null;
        row.push(val);
      }
      mat.push(row);
    }
    var n = mat.length;
    if (n !== 2 && n !== 3) return null;
    for (var r = 0; r < n; r++) {
      if (mat[r].length !== n) return null;
    }
    return mat;
  }

  function matToLatex(M) {
    return '\\begin{pmatrix} ' + M.map(function (row) {
      return row.map(toExactLatex).join(' & ');
    }).join(' \\\\ ') + ' \\end{pmatrix}';
  }

  function invertMatrix(M) {
    var n = M.length;
    var A = M.map(function (row, i) {
      var id = new Array(n).fill(0);
      id[i] = 1;
      return row.concat(id);
    });
    for (var col = 0; col < n; col++) {
      var pivot = col;
      for (var r = col + 1; r < n; r++) {
        if (Math.abs(A[r][col]) > Math.abs(A[pivot][col])) pivot = r;
      }
      if (Math.abs(A[pivot][col]) < 1e-10) return null;
      var tmp = A[col]; A[col] = A[pivot]; A[pivot] = tmp;
      var div = A[col][col];
      for (var j = 0; j < 2 * n; j++) A[col][j] /= div;
      for (var r2 = 0; r2 < n; r2++) {
        if (r2 === col) continue;
        var f = A[r2][col];
        for (var j2 = 0; j2 < 2 * n; j2++) A[r2][j2] -= f * A[col][j2];
      }
    }
    return A.map(function (row) { return row.slice(n); });
  }

  function solveMatrix(rawInput) {
    var M = parseMatrixInput(rawInput);
    if (!M) {
      return { ok: false, error: 'Informe uma matriz quadrada 2×2 ou 3×3 (1 linha por linha ou ";"). Ex.: 1 2; 3 4' };
    }
    var n = M.length;
    var steps = [{ label: 'Matriz A (' + n + '×' + n + ')', tex: 'A = ' + matToLatex(M) }];
    var det = 0;
    if (n === 2) {
      var dp = M[0][0] * M[1][1];
      var ds = M[0][1] * M[1][0];
      det = dp - ds;
      steps.push({
        label: 'Determinante 2×2 (diagonal principal − secundária)',
        tex: '\\det(A) = (' + toExactLatex(M[0][0]) + ')\\cdot(' + toExactLatex(M[1][1]) + ') - (' + toExactLatex(M[0][1]) + ')\\cdot(' + toExactLatex(M[1][0]) + ') = ' + toExactLatex(dp) + ' - ' + fmtParen(ds) + ' = ' + toExactLatex(det),
        final: true
      });
    } else {
      var p1 = M[0][0] * M[1][1] * M[2][2];
      var p2 = M[0][1] * M[1][2] * M[2][0];
      var p3 = M[0][2] * M[1][0] * M[2][1];
      var s1 = M[0][2] * M[1][1] * M[2][0];
      var s2 = M[0][0] * M[1][2] * M[2][1];
      var s3 = M[0][1] * M[1][0] * M[2][2];
      var sumP = p1 + p2 + p3;
      var sumS = s1 + s2 + s3;
      det = sumP - sumS;
      steps.push({
        label: 'Regra de Sarrus — diagonais positivas',
        tex: 'P = ' + fmtParen(p1) + ' + ' + fmtParen(p2) + ' + ' + fmtParen(p3) + ' = ' + toExactLatex(sumP)
      });
      steps.push({
        label: 'Regra de Sarrus — diagonais negativas',
        tex: 'S = ' + fmtParen(s1) + ' + ' + fmtParen(s2) + ' + ' + fmtParen(s3) + ' = ' + toExactLatex(sumS)
      });
      steps.push({
        label: 'Determinante 3×3 (P − S)',
        tex: '\\det(A) = ' + toExactLatex(sumP) + ' - ' + fmtParen(sumS) + ' = ' + toExactLatex(det),
        final: true
      });
    }

    var trace = 0;
    var T = [];
    for (var i = 0; i < n; i++) {
      trace += M[i][i];
      var trow = [];
      for (var j = 0; j < n; j++) trow.push(M[j][i]);
      T.push(trow);
    }
    steps.push({
      label: 'Traço e transposta',
      tex: '\\operatorname{tr}(A) = ' + toExactLatex(trace) + ', \\qquad A^{T} = ' + matToLatex(T)
    });

    if (Math.abs(det) > 1e-10) {
      var inv = invertMatrix(M);
      if (inv) {
        steps.push({ label: 'Matriz inversa A⁻¹ (det ≠ 0)', tex: 'A^{-1} = ' + matToLatex(inv) });
      }
    } else {
      steps.push({ label: 'Classificação', tex: '\\det(A) = 0 \\implies \\text{matriz singular (não invertível)}' });
    }

    return {
      ok: true,
      steps: steps.map(function (st) { return st.tex; }),
      stepDetails: steps,
      note: Math.abs(det) > 1e-10 ? 'Matriz invertível • det(A) = ' + toExactLatex(det).replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2') : 'Matriz singular (det = 0)'
    };
  }

  function factorPolyComplete(p) {
    var cur = polyClean(p);
    var roots = [];
    var lead = cur[cur.length - 1];
    var guard = 0;
    while (cur.length > 2 && guard++ < 6) {
      var r = findRationalRoot(cur);
      if (r === null) break;
      roots.push(r);
      var br = briotRuffini(cur, r);
      cur = polyClean(br.q);
    }
    if (cur.length === 2 && Math.abs(cur[1]) > 1e-9) {
      roots.push(-cur[0] / cur[1]);
      cur = [1];
    }
    if (cur.length === 3 && Math.abs(cur[2]) > 1e-9) {
      var a = cur[2], b = cur[1], c = cur[0];
      var d = b * b - 4 * a * c;
      if (d >= -1e-9) {
        var sd = Math.sqrt(Math.max(0, d));
        var r1 = (-b - sd) / (2 * a);
        var r2 = (-b + sd) / (2 * a);
        if (toRational(r1, 24, 1e-6) && toRational(r2, 24, 1e-6)) {
          roots.push(r1, r2);
          cur = [1];
        }
      }
    }
    return { lead: lead, roots: roots, leftover: polyClean(cur) };
  }

  function splitTopLevelFrac(str) {
    var depth = 0;
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === '/' && depth === 0) {
        return { num: str.slice(0, i).trim(), den: str.slice(i + 1).trim() };
      }
    }
    return null;
  }

  function simplifyAlgFraction(rawInput) {
    var s = String(rawInput || '').trim().replace(/−/g, '-');
    var sp = splitTopLevelFrac(s);
    if (!sp || !sp.num || !sp.den) {
      return { ok: false, error: 'Use o formato (numerador)/(denominador). Ex.: (x^2 - 9)/(x - 3)' };
    }
    try {
      var pN = astToPoly(P.parseExpression(sp.num), 'x');
      var pD = astToPoly(P.parseExpression(sp.den), 'x');
      if (!pN || !pD) {
        return { ok: false, error: 'Numerador e denominador devem ser polinômios em x.' };
      }
      if (pD.length === 1 && Math.abs(pD[0]) < 1e-9) {
        return { ok: false, error: 'Divisão por zero não permitida no denominador.' };
      }

      var steps = [];
      steps.push({ label: 'Fração algébrica', tex: '\\frac{' + polyToLatex(pN, 'x') + '}{' + polyToLatex(pD, 'x') + '}' });

      var fN = factorPolyComplete(pN);
      var fD = factorPolyComplete(pD);

      var restr = fD.roots.filter(function (v, idx, arr) {
        return arr.findIndex(function (u) { return Math.abs(u - v) < 1e-6; }) === idx;
      });
      if (restr.length) {
        steps.push({
          label: 'Condição de existência (denominador ≠ 0)',
          tex: 'x \\ne ' + restr.map(fmtExactRoot).join(',\\; x \\ne ')
        });
      }

      var numTexF = formatFactoredProduct(fN.lead, fN.roots, fN.leftover);
      var denTexF = formatFactoredProduct(fD.lead, fD.roots, fD.leftover);
      steps.push({ label: 'Fatoração de numerador e denominador', tex: '\\frac{' + numTexF + '}{' + denTexF + '}' });

      var remN = fN.roots.slice();
      var remD = fD.roots.slice();
      var common = [];
      for (var i = remN.length - 1; i >= 0; i--) {
        var idxD = remD.findIndex(function (r) { return Math.abs(r - remN[i]) < 1e-6; });
        if (idxD !== -1) {
          common.push(remN[i]);
          remN.splice(i, 1);
          remD.splice(idxD, 1);
        }
      }

      var gLead = 1;
      var rLeadN = toRational(fN.lead, 24, 1e-6);
      var rLeadD = toRational(fD.lead, 24, 1e-6);
      var leadN = fN.lead, leadD = fD.lead;
      if (rLeadN && rLeadD && rLeadN.d === 1 && rLeadD.d === 1) {
        gLead = gcd(rLeadN.n, rLeadD.n);
        leadN = rLeadN.n / gLead;
        leadD = rLeadD.n / gLead;
        if (leadD < 0) { leadN = -leadN; leadD = -leadD; }
      }

      if (common.length) {
        steps.push({
          label: 'Fatores comuns cancelados',
          tex: common.map(factorLinearFactorLatex).join(' \\cdot ')
        });
      } else {
        steps.push({
          label: 'Simplificação',
          tex: gLead > 1 ? '\\text{MDC numérico simplificado por } ' + gLead : '\\text{Não há fatores polinomiais comuns}'
        });
      }

      // Reconstrói polinômios simplificados
      var outN = fN.leftover.map(function (c) { return c * (leadN / (fN.leftover[fN.leftover.length - 1] || 1)); });
      for (var a = 0; a < remN.length; a++) outN = polyMul(outN, [-remN[a], 1]);
      var outD = fD.leftover.map(function (c) { return c * (leadD / (fD.leftover[fD.leftover.length - 1] || 1)); });
      for (var b = 0; b < remD.length; b++) outD = polyMul(outD, [-remD[b], 1]);

      var finalTex;
      if (outD.length === 1 && Math.abs(outD[0] - 1) < 1e-9) {
        finalTex = polyToLatex(outN, 'x');
      } else {
        finalTex = '\\frac{' + polyToLatex(outN, 'x') + '}{' + polyToLatex(outD, 'x') + '}';
      }
      if (restr.length) finalTex += '\\quad (x \\ne ' + restr.map(fmtExactRoot).join(',\\;') + ')';
      steps.push({ label: 'Forma simplificada', tex: finalTex, final: true });

      return {
        ok: true,
        steps: steps.map(function (st) { return st.tex; }),
        stepDetails: steps,
        note: common.length ? (common.length + ' fator(es) comum(ns) cancelado(s)!') : 'Fração já está na forma irredutível.',
        plotExpr: 'y = (' + sp.num + ')/(' + sp.den + ')'
      };
    } catch (err) {
      return { ok: false, error: err.message || 'Fração algébrica inválida.' };
    }
  }

  /* =========================================================================
     CAS v3: Cramer 2×2, Inequação Produto/Quociente, Soma de Frações Algébricas
             e Operações entre Matrizes (A + B, A - B, A * B)
     ========================================================================= */
  function solveSystem2x2Cramer(rawInput) {
    var lines = String(rawInput || '').split(/[;\n|]+/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (lines.length < 2) return { ok: false, error: 'Informe 2 equações lineares (uma por linha).' };
    try {
      var eq = [];
      for (var i = 0; i < 2; i++) {
        var pts = lines[i].replace(/−/g, '-').split('=');
        if (pts.length !== 2) return { ok: false, error: 'Equação ' + (i + 1) + ' inválida.' };
        var l = astToLinXY(P.parseExpression(pts[0]));
        var r = astToLinXY(P.parseExpression(pts[1]));
        if (!l || !r) return { ok: false, error: 'Use apenas termos lineares em x e y.' };
        eq.push({ a: l.a - r.a, b: l.b - r.b, c: r.c - l.c });
      }
      var a1 = eq[0].a, b1 = eq[0].b, c1 = eq[0].c;
      var a2 = eq[1].a, b2 = eq[1].b, c2 = eq[1].c;
      var D = a1 * b2 - a2 * b1;
      var Dx = c1 * b2 - c2 * b1;
      var Dy = a1 * c2 - a2 * c1;
      var steps = [
        { label: 'Sistema na forma padrão', tex: '\\begin{cases} ' + fmtLinEqXY(a1, b1, c1) + ' \\\\ ' + fmtLinEqXY(a2, b2, c2) + ' \\end{cases}' },
        { label: 'Determinante principal D', tex: 'D = \\begin{vmatrix} ' + toExactLatex(a1) + ' & ' + toExactLatex(b1) + ' \\\\ ' + toExactLatex(a2) + ' & ' + toExactLatex(b2) + ' \\end{vmatrix} = ' + toExactLatex(D) }
      ];
      if (Math.abs(D) < 1e-10) {
        var isSPI = Math.abs(Dx) < 1e-10 && Math.abs(Dy) < 1e-10;
        steps.push({ label: 'Determinantes secundários', tex: 'D_x = ' + toExactLatex(Dx) + ',\\; D_y = ' + toExactLatex(Dy) });
        steps.push({ label: 'Classificação por Cramer', tex: isSPI ? '\\text{SPI — Infinitas soluções}' : '\\text{SI — Sistema impossível}', final: true });
        return { ok: true, sysMethod: 'cramer', steps: steps.map(function (s) { return s.tex; }), stepDetails: steps, note: isSPI ? 'SPI (Infinitas soluções • Cramer)' : 'SI (Sistema impossível • Cramer)' };
      }
      var xv = Dx / D, yv = Dy / D;
      steps.push({ label: 'Determinante Dₓ (substitui coluna de x pelos termos independentes)', tex: 'D_x = \\begin{vmatrix} ' + toExactLatex(c1) + ' & ' + toExactLatex(b1) + ' \\\\ ' + toExactLatex(c2) + ' & ' + toExactLatex(b2) + ' \\end{vmatrix} = ' + toExactLatex(Dx) });
      steps.push({ label: 'Determinante Dᵧ (substitui coluna de y pelos termos independentes)', tex: 'D_y = \\begin{vmatrix} ' + toExactLatex(a1) + ' & ' + toExactLatex(c1) + ' \\\\ ' + toExactLatex(a2) + ' & ' + toExactLatex(c2) + ' \\end{vmatrix} = ' + toExactLatex(Dy) });
      steps.push({ label: 'Cálculo de x e y', tex: 'x = \\frac{D_x}{D} = ' + fmtExactRoot(xv) + ', \\qquad y = \\frac{D_y}{D} = ' + fmtExactRoot(yv) });
      steps.push({ label: 'Conjunto solução', tex: 'S = \\left\\{\\left(' + fmtExactRoot(xv) + ';\\; ' + fmtExactRoot(yv) + '\\right)\\right\\}', final: true });
      var plotExprs = [];
      if (Math.abs(b1) > 1e-9) plotExprs.push('y = (' + (c1 / b1) + ') + (' + (-a1 / b1) + ')*x');
      if (Math.abs(b2) > 1e-9) plotExprs.push('y = (' + (c2 / b2) + ') + (' + (-a2 / b2) + ')*x');
      return {
        ok: true, sysMethod: 'cramer',
        steps: steps.map(function (s) { return s.tex; }), stepDetails: steps,
        note: 'SPD — Regra de Cramer aplicada!',
        plotExprs: plotExprs
      };
    } catch (err) {
      return { ok: false, error: err.message || 'Sistema inválido.' };
    }
  }

  function solveProductQuotientInequality(rawInput) {
    var s = String(rawInput || '').trim().replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/−/g, '-');
    var m = s.match(/^([\s\S]+?)(<=|>=|<|>)\s*0$/);
    if (!m) return null;
    var expr = m[1].trim(), op = m[2];
    var sp = splitTopLevelFrac(expr);
    if (!sp) return null;
    try {
      var pN = astToPoly(P.parseExpression(sp.num), 'x');
      var pD = astToPoly(P.parseExpression(sp.den), 'x');
      if (!pN || !pD) return null;
      var fN = factorPolyComplete(pN);
      var fD = factorPolyComplete(pD);
      if (fN.leftover.length > 1 || fD.leftover.length > 1) return null;
      var strict = (op === '<' || op === '>');
      var wantPos = (op === '>' || op === '>=');
      var leadSign = (fN.lead / fD.lead) >= 0 ? 1 : -1;

      var critMap = [];
      var pushCrit = function (r, isDen) {
        var found = critMap.find(function (c) { return Math.abs(c.val - r) < 1e-6; });
        if (found) { found.mult++; if (isDen) found.isDen = true; }
        else critMap.push({ val: r, mult: 1, isDen: !!isDen });
      };
      fN.roots.forEach(function (r) { pushCrit(r, false); });
      fD.roots.forEach(function (r) { pushCrit(r, true); });
      critMap.sort(function (a, b) { return a.val - b.val; });

      var steps = [
        { label: 'Inequação quociente / produto', tex: '\\frac{' + polyToLatex(pN, 'x') + '}{' + polyToLatex(pD, 'x') + '} ' + opLatex(op) + ' 0' },
        { label: 'Fatoração e raízes críticas', tex: '\\frac{' + formatFactoredProduct(fN.lead, fN.roots, fN.leftover) + '}{' + formatFactoredProduct(fD.lead, fD.roots, fD.leftover) + '} ' + opLatex(op) + ' 0' }
      ];
      if (fD.roots.length) {
        var denUniq = critMap.filter(function (c) { return c.isDen; }).map(function (c) { return fmtExactRoot(c.val); });
        steps.push({ label: 'Restrição (denominador ≠ 0)', tex: 'x \\ne ' + denUniq.join(',\\; x \\ne ') });
      }

      // Constrói tabela de sinais por intervalo
      var cols = ['c'];
      var hdr = ['x'];
      var rowOut = ['f(x)'];
      var pts = [-Infinity].concat(critMap.map(function (c) { return c.val; })).concat([Infinity]);
      var okIntervals = [];
      var evalAtSample = function (x) {
        var vN = evalPolyAt(pN, x), vD = evalPolyAt(pD, x);
        return vN / vD;
      };
      for (var i = 0; i < pts.length - 1; i++) {
        var lo = pts[i], hi = pts[i + 1];
        var sample = lo === -Infinity ? (hi === Infinity ? 0 : hi - 1) : (hi === Infinity ? lo + 1 : 0.5 * (lo + hi));
        var val = evalAtSample(sample);
        var sgn = val > 0 ? '+' : '-';
        cols.push('c');
        hdr.push('');
        rowOut.push(sgn);
        var match = wantPos ? (val > 0) : (val < 0);
        if (match) {
          var loInc = lo !== -Infinity && !strict && !critMap[i - 1].isDen;
          var hiInc = hi !== Infinity && !strict && !critMap[i].isDen;
          okIntervals.push(intervalTex(lo === -Infinity ? -Infinity : fmtExactRoot(lo), hi === Infinity ? Infinity : fmtExactRoot(hi), loInc, hiInc));
        }
        if (hi !== Infinity) {
          var cm = critMap[i];
          cols.push('c');
          hdr.push(fmtExactRoot(hi));
          rowOut.push(cm.isDen ? '\\nexists' : '0');
          if (!strict && !cm.isDen && okIntervals.length === 0 && i === pts.length - 2) {
            // handled below if isolated zero
          }
        }
      }
      void leadSign;
      steps.push({
        label: 'Varal de sinais combinado',
        tex: '\\begin{array}{' + cols[0] + '|' + cols.slice(1).join('') + '} ' + hdr.join(' & ') + ' \\\\ \\hline ' + rowOut.join(' & ') + ' \\end{array}'
      });
      var solTex = okIntervals.length ? ('S = ' + okIntervals.join(' \\cup ')) : 'S = \\varnothing';
      steps.push({ label: 'Conjunto solução', tex: solTex, final: true });
      return {
        ok: true,
        steps: steps.map(function (st) { return st.tex; }),
        stepDetails: steps,
        note: 'Inequação quociente resolvida com varal de sinais múltiplo!',
        plotExpr: 'y = (' + sp.num + ')/(' + sp.den + ')'
      };
    } catch (_) {
      return null;
    }
  }

  function addSubAlgFractions(rawInput) {
    var s = String(rawInput || '').trim().replace(/−/g, '-');
    // Detecta topo: (A)/(B) + (C)/(D)  ou  (A)/(B) - (C)/(D)
    var depth = 0, opIdx = -1, opCh = '+';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0 && (ch === '+' || ch === '-') && i > 0) {
        var left = s.slice(0, i).trim(), right = s.slice(i + 1).trim();
        if (left.indexOf('/') !== -1 && right.indexOf('/') !== -1) {
          opIdx = i; opCh = ch; break;
        }
      }
    }
    if (opIdx === -1) return null;
    var sp1 = splitTopLevelFrac(s.slice(0, opIdx).trim());
    var sp2 = splitTopLevelFrac(s.slice(opIdx + 1).trim());
    if (!sp1 || !sp2) return null;
    try {
      var n1 = astToPoly(P.parseExpression(sp1.num), 'x');
      var d1 = astToPoly(P.parseExpression(sp1.den), 'x');
      var n2 = astToPoly(P.parseExpression(sp2.num), 'x');
      var d2 = astToPoly(P.parseExpression(sp2.den), 'x');
      if (!n1 || !d1 || !n2 || !d2) return null;
      var sgn = opCh === '-' ? -1 : 1;
      var numSum = polyAdd(polyMul(n1, d2), polyMul(n2, d1), sgn);
      var denProd = polyMul(d1, d2);
      var steps = [
        { label: 'Operação original', tex: '\\frac{' + polyToLatex(n1, 'x') + '}{' + polyToLatex(d1, 'x') + '} ' + opCh + ' \\frac{' + polyToLatex(n2, 'x') + '}{' + polyToLatex(d2, 'x') + '}' },
        { label: 'Denominador comum (MMC) e produto cruzado', tex: '\\frac{(' + polyToLatex(n1, 'x') + ')(' + polyToLatex(d2, 'x') + ') ' + opCh + ' (' + polyToLatex(n2, 'x') + ')(' + polyToLatex(d1, 'x') + ')}{(' + polyToLatex(d1, 'x') + ')(' + polyToLatex(d2, 'x') + ')}' },
        { label: 'Expandindo e somando termos semelhantes', tex: '\\frac{' + polyToLatex(numSum, 'x') + '}{' + polyToLatex(denProd, 'x') + '}' }
      ];
      var fD = factorPolyComplete(denProd);
      var fN = factorPolyComplete(numSum);
      var restr = fD.roots.filter(function (v, idx, arr) { return arr.findIndex(function (u) { return Math.abs(u - v) < 1e-6; }) === idx; });
      var remN = fN.roots.slice(), remD = fD.roots.slice();
      var common = [];
      for (var k = remN.length - 1; k >= 0; k--) {
        var idxD = remD.findIndex(function (r) { return Math.abs(r - remN[k]) < 1e-6; });
        if (idxD !== -1) { common.push(remN[k]); remN.splice(k, 1); remD.splice(idxD, 1); }
      }
      var finalN = fN.leftover.slice(), finalD = fD.leftover.slice();
      remN.forEach(function (r) { finalN = polyMul(finalN, [-r, 1]); });
      remD.forEach(function (r) { finalD = polyMul(finalD, [-r, 1]); });
      if (Math.abs(fN.lead) > 1e-9 && fN.leftover.length === 1) finalN = finalN.map(function (c) { return c * (fN.lead / fN.leftover[0]); });
      if (Math.abs(fD.lead) > 1e-9 && fD.leftover.length === 1) finalD = finalD.map(function (c) { return c * (fD.lead / fD.leftover[0]); });
      var outTex = (finalD.length === 1 && Math.abs(finalD[0] - 1) < 1e-9)
        ? polyToLatex(finalN, 'x')
        : '\\frac{' + polyToLatex(finalN, 'x') + '}{' + polyToLatex(finalD, 'x') + '}';
      if (restr.length) outTex += '\\quad (x \\ne ' + restr.map(fmtExactRoot).join(',\\;') + ')';
      steps.push({ label: 'Resultado simplificado', tex: outTex, final: true });
      return {
        ok: true,
        steps: steps.map(function (st) { return st.tex; }),
        stepDetails: steps,
        note: 'Soma/subtração algébrica concluída' + (common.length ? ' e simplificada!' : '!')
      };
    } catch (_) {
      return null;
    }
  }

  function solveMatrixOps(rawInput) {
    var s = String(rawInput || '').trim().replace(/−/g, '-').replace(/×|·/g, '*');
    // Separa duas matrizes por " + ", " - ", " * " (com pelo menos 1 espaço ou colchete)
    var m = s.match(/^([\s\S]+?)(?:\s+([+\-*])\s+|\s*\]\]\s*([+\-*])\s*\[\[)([\s\S]+)$/);
    if (!m) return null;
    var op = m[2] || m[3];
    var sA = m[1].trim(), sB = m[4].trim();
    if (m[3]) { sA += ']]'; sB = '[[' + sB; }
    var A = parseMatrixInput(sA);
    var B = parseMatrixInput(sB);
    if (!A || !B) return null;
    var n = A.length;
    if (B.length !== n) return { ok: false, error: 'As duas matrizes precisam ter a mesma ordem (2×2 ou 3×3).' };
    var C = [];
    var detailRows = [];
    for (var i = 0; i < n; i++) {
      var crow = [], drow = [];
      for (var j = 0; j < n; j++) {
        if (op === '+' || op === '-') {
          var v = op === '+' ? A[i][j] + B[i][j] : A[i][j] - B[i][j];
          crow.push(v);
          drow.push(toExactLatex(A[i][j]) + ' ' + op + ' ' + fmtParen(B[i][j]));
        } else {
          var sum = 0, parts = [];
          for (var k = 0; k < n; k++) {
            sum += A[i][k] * B[k][j];
            parts.push(fmtParen(A[i][k]) + '\\cdot' + fmtParen(B[k][j]));
          }
          crow.push(sum);
          drow.push(parts.join('+'));
        }
      }
      C.push(crow);
      detailRows.push(drow);
    }
    var opSym = op === '*' ? '\\cdot' : op;
    var steps = [
      { label: 'Operação matricial (' + n + '×' + n + ')', tex: matToLatex(A) + ' ' + opSym + ' ' + matToLatex(B) },
      { label: op === '*' ? 'Produto linha × coluna' : 'Operação elemento a elemento', tex: '\\begin{pmatrix} ' + detailRows.map(function (r) { return r.join(' & '); }).join(' \\\\ ') + ' \\end{pmatrix}' },
      { label: 'Matriz resultante', tex: 'C = ' + matToLatex(C), final: true }
    ];
    return {
      ok: true,
      steps: steps.map(function (st) { return st.tex; }),
      stepDetails: steps,
      note: (op === '*' ? 'Multiplicação' : (op === '+' ? 'Soma' : 'Subtração')) + ' matricial ' + n + '×' + n + ' concluída!'
    };
  }

  var _origSolveInequality = solveInequality;
  solveInequality = function (rawInput) {
    var pq = solveProductQuotientInequality(rawInput);
    if (pq) return pq;
    return _origSolveInequality(rawInput);
  };

  var _origSimplifyAlgFraction = simplifyAlgFraction;
  simplifyAlgFraction = function (rawInput) {
    var sumRes = addSubAlgFractions(rawInput);
    if (sumRes) return sumRes;
    return _origSimplifyAlgFraction(rawInput);
  };

  var _origSolveMatrix = solveMatrix;
  solveMatrix = function (rawInput) {
    var opRes = solveMatrixOps(rawInput);
    if (opRes) return opRes;
    return _origSolveMatrix(rawInput);
  };

  global.CMAT_LAB_CAS = {
    toExactLatex: toExactLatex,
    toRational: toRational,
    expandExpression: expandExpression,
    factorPolynomial: factorPolynomial,
    solveEquation: solveEquation,
    solveSystem2x2: solveSystem2x2,
    solveSystem2x2Cramer: solveSystem2x2Cramer,
    solveSystemN: solveSystemN,
    solveInequality: solveInequality,
    solveExpLog: solveExpLog,
    solveMatrix: solveMatrix,
    simplifyAlgFraction: simplifyAlgFraction,
    symbolicDerivative: symbolicDerivative
  };
})(window);
