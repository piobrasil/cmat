/* =========================================================================
   CMAT — Laboratório Interativo: Trinômio do 2º Grau (Mód. 69–70)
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

  function sinalNum(n) {
    return n < 0 ? '−' + Math.abs(n) : String(n);
  }

  function fatorStr(n) {
    if (n === 0) return 'x';
    return n > 0 ? '(x + ' + n + ')' : '(x − ' + Math.abs(n) + ')';
  }

  function trinomioHtml(S, P) {
    var s = 'x<sup>2</sup>';
    if (S !== 0) {
      if (S === 1) s += ' + x';
      else if (S === -1) s += ' − x';
      else if (S > 0) s += ' + ' + S + 'x';
      else s += ' − ' + Math.abs(S) + 'x';
    }
    if (P !== 0) {
      if (P > 0) s += ' + ' + P;
      else s += ' − ' + Math.abs(P);
    }
    return s;
  }

  function iniciar() {
    var svg = byId('svg-trinomio-2grau');
    if (!svg) return;

    var gCena = byId('t2-cena');
    var rngM = byId('rng-t2-m');
    var rngN = byId('rng-t2-n');
    var valM = byId('val-t2-m');
    var valN = byId('val-t2-n');
    var outTrinomio = byId('t2-trinomio');
    var outFatorado = byId('t2-fatorado');
    var outSinais = byId('t2-sinais');
    var outPares = byId('t2-pares');
    var btnsAtalho = document.querySelectorAll('.btn-t2-atalho');

    var estado = {
      m: 3,
      n: 4
    };

    function limpar(node) {
      while (node.firstChild) node.removeChild(node.firstChild);
    }

    function texto(parent, x, y, txt, cor, tam, peso, anc) {
      parent.appendChild(elSvg('text', {
        x: x,
        y: y,
        'text-anchor': anc || 'middle',
        'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        'font-size': tam || 13,
        'font-weight': peso || 800,
        fill: cor
      }, txt));
    }

    function listarDivisoresP(P, S) {
      if (P === 0) {
        return 'Como P = 0, um dos números é <strong>0</strong> e o outro é <strong>' + sinalNum(S) + '</strong> (fator comum em evidência!).';
      }
      var absP = Math.abs(P);
      var certos = [];
      var outros = [];
      for (var d = 1; d * d <= absP; d++) {
        if (absP % d === 0) {
          var q = absP / d;
          if (P > 0) {
            var sgn = S >= 0 ? 1 : -1;
            var a = sgn * d;
            var b = sgn * q;
            var ok = (a + b === S);
            if (ok) certos.push('<strong style="color:var(--green);">✓ (' + sinalNum(a) + ', ' + sinalNum(b) + ') → soma = ' + sinalNum(a + b) + '</strong>');
            else outros.push('(' + sinalNum(a) + ', ' + sinalNum(b) + ') → soma = ' + sinalNum(a + b));
          } else {
            var cands = [[d, -q], [-d, q]];
            cands.forEach(function (par) {
              var ok2 = (par[0] + par[1] === S);
              if (ok2) certos.push('<strong style="color:var(--green);">✓ (' + sinalNum(par[0]) + ', ' + sinalNum(par[1]) + ') → soma = ' + sinalNum(par[0] + par[1]) + '</strong>');
              else outros.push('(' + sinalNum(par[0]) + ', ' + sinalNum(par[1]) + ') → soma = ' + sinalNum(par[0] + par[1]));
            });
          }
        }
      }
      var exibidos = certos.concat(outros.slice(0, Math.max(0, 6 - certos.length)));
      return '<strong>Pares candidatos com produto P = ' + sinalNum(P) + ':</strong> ' + exibidos.join(' &nbsp;|&nbsp; ');
    }

    function render() {
      var m = estado.m;
      var n = estado.n;
      var S = m + n;
      var P = m * n;

      if (valM) valM.textContent = sinalNum(m);
      if (valN) valN.textContent = sinalNum(n);

      limpar(gCena);

      // Modelo de área / tabela distributiva (x + m)(x + n) em 4 quadrantes proporcionais
      var ox = 86;
      var oy = 68;
      var wx = 148;
      var hx = 132;
      var wm = Math.max(66, Math.min(138, 56 + Math.abs(m) * 11));
      var hn = Math.max(58, Math.min(118, 48 + Math.abs(n) * 9));

      var corM = m >= 0 ? '#16a34a' : '#dc2626';
      var fillM = m >= 0 ? 'rgba(22, 163, 74, 0.16)' : 'rgba(220, 38, 38, 0.14)';
      var corN = n >= 0 ? '#7c3aed' : '#dc2626';
      var fillN = n >= 0 ? 'rgba(124, 58, 237, 0.16)' : 'rgba(220, 38, 38, 0.14)';
      var corP = P >= 0 ? '#0284c7' : '#d97706';
      var fillP = P >= 0 ? 'rgba(2, 132, 199, 0.18)' : 'rgba(217, 119, 6, 0.16)';

      // 4 blocos da malha distributiva
      gCena.appendChild(elSvg('rect', { x: ox, y: oy, width: wx, height: hx, fill: 'rgba(37, 99, 235, 0.17)', stroke: '#2563eb', 'stroke-width': 2 }));
      gCena.appendChild(elSvg('rect', { x: ox + wx, y: oy, width: wm, height: hx, fill: fillM, stroke: corM, 'stroke-width': 2 }));
      gCena.appendChild(elSvg('rect', { x: ox, y: oy + hx, width: wx, height: hn, fill: fillN, stroke: corN, 'stroke-width': 2 }));
      gCena.appendChild(elSvg('rect', { x: ox + wx, y: oy + hx, width: wm, height: hn, fill: fillP, stroke: corP, 'stroke-width': 2 }));

      // Rótulos externos dos fatores
      texto(gCena, ox + wx / 2, oy - 16, 'x', '#1d4ed8', 14, 800);
      texto(gCena, ox + wx + wm / 2, oy - 16, (m >= 0 ? '+ ' + m : '− ' + Math.abs(m)), corM, 14, 800);
      texto(gCena, ox - 18, oy + hx / 2 + 5, 'x', '#1d4ed8', 14, 800, 'end');
      texto(gCena, ox - 18, oy + hx + hn / 2 + 5, (n >= 0 ? '+ ' + n : '− ' + Math.abs(n)), corN, 14, 800, 'end');

      // Cabeçalho das dimensões
      texto(gCena, ox + (wx + wm) / 2, oy - 38, 'Fator horizontal: ' + fatorStr(m), '#0f172a', 12, 800);

      // Rótulos internos
      texto(gCena, ox + wx / 2, oy + hx / 2 + 5, 'x²', '#1d4ed8', 18, 800);
      var lblMx = m === 0 ? '0' : (m === 1 ? '+x' : (m === -1 ? '−x' : (m > 0 ? '+' + m + 'x' : '−' + Math.abs(m) + 'x')));
      var lblNx = n === 0 ? '0' : (n === 1 ? '+x' : (n === -1 ? '−x' : (n > 0 ? '+' + n + 'x' : '−' + Math.abs(n) + 'x')));
      texto(gCena, ox + wx + wm / 2, oy + hx / 2 + 5, lblMx, corM, 14.5, 800);
      texto(gCena, ox + wx / 2, oy + hx + hn / 2 + 5, lblNx, corN, 14.5, 800);
      texto(gCena, ox + wx + wm / 2, oy + hx + hn / 2 + 5, (P > 0 ? '+' + P : sinalNum(P)), corP, 15, 800);

      // Resumo na base do SVG
      texto(gCena, ox + (wx + wm) / 2, oy + hx + hn + 28,
        'Soma dos termos em x: (' + lblMx + ') + (' + lblNx + ') = ' + (S === 0 ? '0' : (S > 0 ? '+' + S + 'x' : '−' + Math.abs(S) + 'x')),
        '#334155', 11.8, 700);

      // Telemetria
      if (outTrinomio) {
        var fatFinal = (m === 0 && n === 0) ? 'x · x = x<sup>2</sup>' : (m === 0 ? 'x' + fatorStr(n) : (n === 0 ? 'x' + fatorStr(m) : fatorStr(m) + fatorStr(n)));
        outTrinomio.innerHTML = trinomioHtml(S, P) + ' &nbsp;=&nbsp; <strong style="color:var(--green);">' + fatFinal + '</strong>';
      }
      if (outFatorado) {
        outFatorado.innerHTML =
          '<strong>Soma (S = m + n):</strong> ' + sinalNum(m) + ' + (' + sinalNum(n) + ') = <strong style="color:var(--blue);">' + sinalNum(S) + '</strong>' +
          ' &nbsp;|&nbsp; <strong>Produto (P = m · n):</strong> (' + sinalNum(m) + ') · (' + sinalNum(n) + ') = <strong style="color:var(--purple);">' + sinalNum(P) + '</strong>';
      }
      if (outSinais) {
        var diag = '';
        if (P > 0 && S > 0) {
          diag = '<strong>Regra dos sinais:</strong> P &gt; 0 e S &gt; 0 ⇒ <strong>m</strong> e <strong>n</strong> são <strong>ambos positivos</strong>.';
        } else if (P > 0 && S < 0) {
          diag = '<strong>Regra dos sinais:</strong> P &gt; 0 e S &lt; 0 ⇒ <strong>m</strong> e <strong>n</strong> são <strong>ambos negativos</strong>.';
        } else if (P < 0) {
          diag = '<strong>Regra dos sinais:</strong> P &lt; 0 ⇒ <strong>m</strong> e <strong>n</strong> têm <strong>sinais opostos</strong> (o de maior módulo fica com o sinal de S).';
        } else {
          diag = '<strong>Caso especial (P = 0):</strong> um dos fatores é simplesmente <strong>x</strong> em evidência.';
        }
        outSinais.innerHTML = diag;
      }
      if (outPares) {
        outPares.innerHTML = listarDivisoresP(P, S);
      }
    }

    if (rngM) {
      rngM.addEventListener('input', function () {
        estado.m = parseInt(rngM.value, 10);
        btnsAtalho.forEach(function (b) { b.classList.remove('ativo'); });
        render();
      });
    }
    if (rngN) {
      rngN.addEventListener('input', function () {
        estado.n = parseInt(rngN.value, 10);
        btnsAtalho.forEach(function (b) { b.classList.remove('ativo'); });
        render();
      });
    }

    var desafioMontado = false;

    var BANCO_T2 = {
      nivel1: [
        {
          enunciado: 'Fatore o trinômio <strong><span class="m-var">x</span><sup>2</sup> + 5<span class="m-var">x</span> + 6</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 3)', '(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> + 6)', '(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> + 5)(<span class="m-var">x</span> + 1)'],
          correta: 0,
          explicacao: 'Soma S = 2 + 3 = 5 e Produto P = 2 · 3 = 6.'
        },
        {
          enunciado: 'Fatore o trinômio <strong><span class="m-var">x</span><sup>2</sup> + 7<span class="m-var">x</span> + 12</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> + 4)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 6)', '(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> + 12)', '(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> − 4)'],
          correta: 0,
          explicacao: '3 + 4 = 7 e 3 · 4 = 12.'
        },
        {
          enunciado: 'Fatore o trinômio <strong><span class="m-var">x</span><sup>2</sup> − 5<span class="m-var">x</span> + 6</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> − 6)(<span class="m-var">x</span> + 1)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 3)'],
          correta: 0,
          explicacao: '(−2) + (−3) = −5 e (−2)·(−3) = +6.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + 6<span class="m-var">x</span> + 9</strong> (Trinômio Quadrado Perfeito):',
          opcoes: ['(<span class="m-var">x</span> + 3)<sup>2</sup>', '(<span class="m-var">x</span> + 9)(<span class="m-var">x</span> + 1)', '(<span class="m-var">x</span> − 3)<sup>2</sup>', '(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> − 3)'],
          correta: 0,
          explicacao: '3 + 3 = 6 e 3 · 3 = 9 ⇒ (x + 3)<sup>2</sup>.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + 8<span class="m-var">x</span> + 15</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> + 5)', '(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> + 15)', '(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> − 5)', '(<span class="m-var">x</span> + 4)<sup>2</sup>'],
          correta: 0,
          explicacao: '3 + 5 = 8 e 3 · 5 = 15.'
        },
        {
          enunciado: 'No trinômio <strong><span class="m-var">x</span><sup>2</sup> + <span class="m-var">Sx</span> + <span class="m-var">P</span></strong>, se <strong><span class="m-var">P</span> &gt; 0</strong> e <strong><span class="m-var">S</span> &lt; 0</strong>, os dois números <span class="m-var">m</span> e <span class="m-var">n</span> são:',
          opcoes: ['Ambos negativos', 'Ambos positivos', 'Um positivo e um negativo', 'Ambos iguais a zero'],
          correta: 0,
          explicacao: 'Produto positivo indica sinais iguais; soma negativa indica que ambos são negativos.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> − 8<span class="m-var">x</span> + 12</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> − 6)', '(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> − 4)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> − 6)', '(<span class="m-var">x</span> − 12)(<span class="m-var">x</span> + 1)'],
          correta: 0,
          explicacao: '(−2) + (−6) = −8 e (−2)·(−6) = +12.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> − 10<span class="m-var">x</span> + 25</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 5)<sup>2</sup>', '(<span class="m-var">x</span> + 5)<sup>2</sup>', '(<span class="m-var">x</span> − 5)(<span class="m-var">x</span> + 5)', '(<span class="m-var">x</span> − 25)(<span class="m-var">x</span> + 1)'],
          correta: 0,
          explicacao: '(−5) + (−5) = −10 e (−5)·(−5) = 25 ⇒ (x − 5)<sup>2</sup>.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + 9<span class="m-var">x</span> + 20</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 4)(<span class="m-var">x</span> + 5)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 10)', '(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> + 20)', '(<span class="m-var">x</span> − 4)(<span class="m-var">x</span> − 5)'],
          correta: 0,
          explicacao: '4 + 5 = 9 e 4 · 5 = 20.'
        }
      ],
      nivel2: [
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> − 2<span class="m-var">x</span> − 15</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> − 5)', '(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> + 5)', '(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> − 5)', '(<span class="m-var">x</span> + 15)(<span class="m-var">x</span> − 1)'],
          correta: 0,
          explicacao: '3 + (−5) = −2 e 3 · (−5) = −15.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + 5<span class="m-var">x</span> − 14</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 7)(<span class="m-var">x</span> − 2)', '(<span class="m-var">x</span> − 7)(<span class="m-var">x</span> + 2)', '(<span class="m-var">x</span> + 7)(<span class="m-var">x</span> + 2)', '(<span class="m-var">x</span> + 14)(<span class="m-var">x</span> − 1)'],
          correta: 0,
          explicacao: '7 + (−2) = +5 e 7 · (−2) = −14.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> − <span class="m-var">x</span> − 12</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 4)(<span class="m-var">x</span> + 3)', '(<span class="m-var">x</span> + 4)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> − 6)(<span class="m-var">x</span> + 2)', '(<span class="m-var">x</span> − 4)(<span class="m-var">x</span> − 3)'],
          correta: 0,
          explicacao: '(−4) + 3 = −1 e (−4)·3 = −12.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + 3<span class="m-var">x</span> − 18</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 6)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> − 6)(<span class="m-var">x</span> + 3)', '(<span class="m-var">x</span> + 9)(<span class="m-var">x</span> − 2)', '(<span class="m-var">x</span> + 6)(<span class="m-var">x</span> + 3)'],
          correta: 0,
          explicacao: '6 + (−3) = +3 e 6 · (−3) = −18.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> − 4<span class="m-var">x</span> − 21</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 7)(<span class="m-var">x</span> + 3)', '(<span class="m-var">x</span> + 7)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> − 7)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> − 21)(<span class="m-var">x</span> + 1)'],
          correta: 0,
          explicacao: '(−7) + 3 = −4 e (−7)·3 = −21.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + <span class="m-var">x</span> − 20</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 5)(<span class="m-var">x</span> − 4)', '(<span class="m-var">x</span> − 5)(<span class="m-var">x</span> + 4)', '(<span class="m-var">x</span> + 10)(<span class="m-var">x</span> − 2)', '(<span class="m-var">x</span> + 5)(<span class="m-var">x</span> + 4)'],
          correta: 0,
          explicacao: '5 + (−4) = +1 e 5 · (−4) = −20.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> − 9<span class="m-var">x</span> + 18</strong>:',
          opcoes: ['(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> − 6)', '(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> − 9)', '(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> − 6)', '(<span class="m-var">x</span> − 3)(<span class="m-var">x</span> + 6)'],
          correta: 0,
          explicacao: '(−3) + (−6) = −9 e (−3)·(−6) = +18.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">x</span><sup>2</sup> + 2<span class="m-var">x</span> − 24</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 6)(<span class="m-var">x</span> − 4)', '(<span class="m-var">x</span> − 6)(<span class="m-var">x</span> + 4)', '(<span class="m-var">x</span> + 8)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> + 12)(<span class="m-var">x</span> − 2)'],
          correta: 0,
          explicacao: '6 + (−4) = +2 e 6 · (−4) = −24.'
        },
        {
          enunciado: 'Um retângulo tem área expressa por <strong><span class="m-var">x</span><sup>2</sup> + 7<span class="m-var">x</span> + 10</strong>. Quais podem ser suas dimensões?',
          opcoes: ['(<span class="m-var">x</span> + 2) e (<span class="m-var">x</span> + 5)', '(<span class="m-var">x</span> + 1) e (<span class="m-var">x</span> + 10)', '(<span class="m-var">x</span> + 3) e (<span class="m-var">x</span> + 4)', '(<span class="m-var">x</span> + 7) e (<span class="m-var">x</span> + 10)'],
          correta: 0,
          explicacao: '2 + 5 = 7 e 2 · 5 = 10 ⇒ (x + 2)(x + 5).'
        }
      ],
      nivel3: [
        {
          enunciado: 'Fatore completamente em 2 etapas: <strong>2<span class="m-var">x</span><sup>2</sup> + 10<span class="m-var">x</span> + 12</strong>:',
          opcoes: ['2(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 3)', '2(<span class="m-var">x</span><sup>2</sup> + 5<span class="m-var">x</span> + 6)', '(2<span class="m-var">x</span> + 4)(<span class="m-var">x</span> + 3)', '2(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> + 6)'],
          correta: 0,
          explicacao: 'Primeiro o fator comum 2: 2(x<sup>2</sup> + 5x + 6) = 2(x + 2)(x + 3).'
        },
        {
          enunciado: 'Simplifique a fração algébrica <strong><span class="frac"><span class="num"><span class="m-var">x</span><sup>2</sup> − 2<span class="m-var">x</span> − 15</span><span class="den"><span class="m-var">x</span> − 5</span></span></strong> (para <span class="m-var">x</span> ≠ 5):',
          opcoes: ['<span class="m-var">x</span> + 3', '<span class="m-var">x</span> − 3', '<span class="m-var">x</span> + 5', '<span class="m-var">x</span> − 10'],
          correta: 0,
          explicacao: '(x + 3)(x − 5) / (x − 5) = x + 3.'
        },
        {
          enunciado: 'Fatore completamente: <strong>3<span class="m-var">x</span><sup>2</sup> − 3<span class="m-var">x</span> − 36</strong>:',
          opcoes: ['3(<span class="m-var">x</span> − 4)(<span class="m-var">x</span> + 3)', '3(<span class="m-var">x</span> + 4)(<span class="m-var">x</span> − 3)', '3(<span class="m-var">x</span> − 6)(<span class="m-var">x</span> + 2)', '3(<span class="m-var">x</span><sup>2</sup> − <span class="m-var">x</span> − 12)'],
          correta: 0,
          explicacao: '3(x<sup>2</sup> − x − 12) = 3(x − 4)(x + 3).'
        },
        {
          enunciado: 'Fatore completamente: <strong><span class="m-var">x</span><sup>3</sup> + 4<span class="m-var">x</span><sup>2</sup> − 12<span class="m-var">x</span></strong>:',
          opcoes: ['<span class="m-var">x</span>(<span class="m-var">x</span> + 6)(<span class="m-var">x</span> − 2)', '<span class="m-var">x</span>(<span class="m-var">x</span> − 6)(<span class="m-var">x</span> + 2)', '<span class="m-var">x</span>(<span class="m-var">x</span> + 4)(<span class="m-var">x</span> − 3)', '<span class="m-var">x</span>(<span class="m-var">x</span><sup>2</sup> + 4<span class="m-var">x</span> − 12)'],
          correta: 0,
          explicacao: 'x(x<sup>2</sup> + 4x − 12) = x(x + 6)(x − 2).'
        },
        {
          enunciado: 'Simplifique <strong><span class="frac"><span class="num"><span class="m-var">x</span><sup>2</sup> + 5<span class="m-var">x</span> + 6</span><span class="den"><span class="m-var">x</span><sup>2</sup> − 9</span></span></strong> (para <span class="m-var">x</span> ≠ ±3):',
          opcoes: ['<span class="frac"><span class="num"><span class="m-var">x</span> + 2</span><span class="den"><span class="m-var">x</span> − 3</span></span>', '<span class="frac"><span class="num"><span class="m-var">x</span> + 3</span><span class="den"><span class="m-var">x</span> − 3</span></span>', '<span class="frac"><span class="num"><span class="m-var">x</span> + 2</span><span class="den"><span class="m-var">x</span> + 3</span></span>', '<span class="frac"><span class="num">2</span><span class="den">−3</span></span>'],
          correta: 0,
          explicacao: '(x + 2)(x + 3) / [(x + 3)(x − 3)] = (x + 2) / (x − 3).'
        },
        {
          enunciado: 'Quais são as raízes da equação <strong><span class="m-var">x</span><sup>2</sup> − 7<span class="m-var">x</span> + 10 = 0</strong> (usando fatoração)?',
          opcoes: ['2 e 5', '−2 e −5', '−2 e 5', '1 e 10'],
          correta: 0,
          explicacao: '(x − 2)(x − 5) = 0 ⇒ x = 2 ou x = 5.'
        },
        {
          enunciado: 'Fatore o trinômio com duas variáveis: <strong><span class="m-var">x</span><sup>2</sup> + 5<span class="m-var">xy</span> + 6<span class="m-var">y</span><sup>2</sup></strong>:',
          opcoes: ['(<span class="m-var">x</span> + 2<span class="m-var">y</span>)(<span class="m-var">x</span> + 3<span class="m-var">y</span>)', '(<span class="m-var">x</span> + <span class="m-var">y</span>)(<span class="m-var">x</span> + 6<span class="m-var">y</span>)', '(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> + 3)', '(<span class="m-var">x</span> − 2<span class="m-var">y</span>)(<span class="m-var">x</span> − 3<span class="m-var">y</span>)'],
          correta: 0,
          explicacao: '2y + 3y = 5y e (2y)(3y) = 6y<sup>2</sup>.'
        },
        {
          enunciado: 'Se <strong>(<span class="m-var">x</span> + <span class="m-var">m</span>)(<span class="m-var">x</span> − 6) = <span class="m-var">x</span><sup>2</sup> − 2<span class="m-var">x</span> − 24</strong>, qual é o valor de <span class="m-var">m</span>?',
          opcoes: ['4', '−4', '8', '−8'],
          correta: 0,
          explicacao: 'm + (−6) = −2 ⇒ m = 4 (e 4 · (−6) = −24).'
        },
        {
          enunciado: 'Fatore completamente: <strong><span class="m-var">x</span><sup>4</sup> − 5<span class="m-var">x</span><sup>2</sup> + 4</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 2)(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> + 1)(<span class="m-var">x</span> − 1)', '(<span class="m-var">x</span><sup>2</sup> − 4)(<span class="m-var">x</span><sup>2</sup> − 1)', '(<span class="m-var">x</span><sup>2</sup> + 4)(<span class="m-var">x</span><sup>2</sup> + 1)', '(<span class="m-var">x</span> − 2)<sup>2</sup>(<span class="m-var">x</span> − 1)<sup>2</sup>'],
          correta: 0,
          explicacao: '(x<sup>2</sup> − 4)(x<sup>2</sup> − 1) = (x + 2)(x − 2)(x + 1)(x − 1).'
        }
      ]
    };

    document.querySelectorAll('.btn-t2-labmodo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-labmodo');
        document.querySelectorAll('.btn-t2-labmodo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-t2-explorar');
        var pDes = byId('painel-t2-desafio');
        if (pExp) pExp.style.display = (m === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? 'block' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 't2-desafio-box',
            top5ContainerId: 't2-top5-box',
            idAtividade: 'lab-mod-69-70-trinomio-2grau',
            titulo: 'Desafio: Trinômio do 2º Grau (Soma e Produto)',
            tituloTop5: 'Desafio do Trinômio (Mód. 69–70)',
            banco: BANCO_T2,
            tema: 'claro'
          });
        }
      });
    });

    btnsAtalho.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btnsAtalho.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        estado.m = parseInt(btn.getAttribute('data-m') || '3', 10);
        estado.n = parseInt(btn.getAttribute('data-n') || '4', 10);
        if (rngM) rngM.value = String(estado.m);
        if (rngN) rngN.value = String(estado.n);
        render();
      });
    });

    render();
    window.CMAT_LAB_T2 = { BANCO_T2: BANCO_T2 };
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
