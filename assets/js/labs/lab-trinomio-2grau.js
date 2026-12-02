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
      var itens = [];
      for (var d = 1; d * d <= absP; d++) {
        if (absP % d === 0) {
          var q = absP / d;
          if (P > 0) {
            // Mesmo sinal: ambos positivos se S >= 0, ambos negativos se S < 0
            var sgn = S >= 0 ? 1 : -1;
            var a = sgn * d;
            var b = sgn * q;
            var ok = (a + b === S);
            itens.push((ok ? '<strong style="color:var(--green);">✓ (' + sinalNum(a) + ', ' + sinalNum(b) + ') → soma = ' + sinalNum(a + b) + '</strong>' : '(' + sinalNum(a) + ', ' + sinalNum(b) + ') → soma = ' + sinalNum(a + b)));
          } else {
            // Sinais opostos
            var cands = [[d, -q], [-d, q]];
            cands.forEach(function (par) {
              var ok2 = (par[0] + par[1] === S);
              itens.push((ok2 ? '<strong style="color:var(--green);">✓ (' + sinalNum(par[0]) + ', ' + sinalNum(par[1]) + ') → soma = ' + sinalNum(par[0] + par[1]) + '</strong>' : '(' + sinalNum(par[0]) + ', ' + sinalNum(par[1]) + ') → soma = ' + sinalNum(par[0] + par[1])));
            });
          }
        }
      }
      return '<strong>Pares candidatos com produto P = ' + sinalNum(P) + ':</strong> ' + itens.slice(0, 6).join(' &nbsp;|&nbsp; ');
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
        outTrinomio.innerHTML = trinomioHtml(S, P) + ' &nbsp;=&nbsp; <strong style="color:var(--green);">' + fatorStr(m) + fatorStr(n) + '</strong>';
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
        render();
      });
    }
    if (rngN) {
      rngN.addEventListener('input', function () {
        estado.n = parseInt(rngN.value, 10);
        render();
      });
    }

    btnsAtalho.forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.m = parseInt(btn.getAttribute('data-m') || '3', 10);
        estado.n = parseInt(btn.getAttribute('data-n') || '4', 10);
        if (rngM) rngM.value = String(estado.m);
        if (rngN) rngN.value = String(estado.n);
        render();
      });
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
