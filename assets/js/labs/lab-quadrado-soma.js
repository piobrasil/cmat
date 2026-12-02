/* =========================================================================
   CMAT — Laboratório Interativo: Quadrado da Soma e da Diferença (Mód. 55–56)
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

  function fmt(n) {
    if (window.CMAT && typeof window.CMAT.fmtBr === 'function') {
      return window.CMAT.fmtBr(n, 2);
    }
    return String(Math.round(n * 100) / 100).replace('.', ',');
  }

  function iniciar() {
    var svg = byId('svg-quadrado-soma');
    if (!svg) return;

    var gCena = byId('qs-cena');
    var rngA = byId('rng-qs-a');
    var rngB = byId('rng-qs-b');
    var valA = byId('val-qs-a');
    var valB = byId('val-qs-b');
    var outIdent = byId('qs-identidade');
    var outContas = byId('qs-contas');
    var outAlerta = byId('qs-alerta');
    var btnsModo = document.querySelectorAll('.btn-qs-modo');
    var btnsAtalho = document.querySelectorAll('.btn-qs-atalho');

    var estado = {
      modo: 'soma', // 'soma' ou 'diferenca'
      a: 6,
      b: 3
    };

    function limpar(node) {
      while (node.firstChild) node.removeChild(node.firstChild);
    }

    function desenharCota(parent, x1, y1, x2, y2, rotulo, cor, lado) {
      parent.appendChild(elSvg('line', {
        x1: x1, y1: y1, x2: x2, y2: y2,
        stroke: cor, 'stroke-width': 1.5
      }));
      var tick = 4;
      var horiz = Math.abs(y1 - y2) < 0.5;
      if (horiz) {
        parent.appendChild(elSvg('line', { x1: x1, y1: y1 - tick, x2: x1, y2: y1 + tick, stroke: cor, 'stroke-width': 1.5 }));
        parent.appendChild(elSvg('line', { x1: x2, y1: y2 - tick, x2: x2, y2: y2 + tick, stroke: cor, 'stroke-width': 1.5 }));
        parent.appendChild(elSvg('text', {
          x: (x1 + x2) / 2,
          y: lado === 'baixo' ? y1 + 15 : y1 - 7,
          'text-anchor': 'middle',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 12,
          'font-weight': 800,
          fill: cor
        }, rotulo));
      } else {
        parent.appendChild(elSvg('line', { x1: x1 - tick, y1: y1, x2: x1 + tick, y2: y1, stroke: cor, 'stroke-width': 1.5 }));
        parent.appendChild(elSvg('line', { x1: x2 - tick, y1: y2, x2: x2 + tick, y2: y2, stroke: cor, 'stroke-width': 1.5 }));
        parent.appendChild(elSvg('text', {
          x: lado === 'dir' ? x1 + 8 : x1 - 8,
          y: (y1 + y2) / 2 + 4,
          'text-anchor': lado === 'dir' ? 'start' : 'end',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 12,
          'font-weight': 800,
          fill: cor
        }, rotulo));
      }
    }

    function textoCentro(parent, cx, cy, linha1, linha2, cor, tam1) {
      var t1 = elSvg('text', {
        x: cx,
        y: linha2 ? cy - 4 : cy + 4,
        'text-anchor': 'middle',
        'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        'font-size': tam1 || 13,
        'font-weight': 800,
        fill: cor
      }, linha1);
      parent.appendChild(t1);
      if (linha2) {
        var t2 = elSvg('text', {
          x: cx,
          y: cy + 12,
          'text-anchor': 'middle',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 11,
          'font-weight': 700,
          fill: cor,
          opacity: 0.9
        }, linha2);
        parent.appendChild(t2);
      }
    }

    function render() {
      var a = estado.a;
      var b = estado.b;

      // Garante a > b no modo diferença para interpretação geométrica válida
      if (estado.modo === 'diferenca' && b >= a) {
        b = Math.max(1, a - 1);
        estado.b = b;
        if (rngB) rngB.value = String(b);
      }

      if (valA) valA.textContent = fmt(a);
      if (valB) valB.textContent = fmt(b);

      limpar(gCena);

      var tamMax = 260;
      var ox = 88;
      var oy = 62;

      if (estado.modo === 'soma') {
        var total = a + b;
        var esc = tamMax / total;
        var wa = a * esc;
        var wb = b * esc;

        // 4 regiões de (a + b)^2
        // a^2 (superior esquerdo)
        gCena.appendChild(elSvg('rect', {
          x: ox, y: oy, width: wa, height: wa,
          fill: 'rgba(37, 99, 235, 0.18)', stroke: '#2563eb', 'stroke-width': 2
        }));
        // ab (superior direito)
        gCena.appendChild(elSvg('rect', {
          x: ox + wa, y: oy, width: wb, height: wa,
          fill: 'rgba(124, 58, 237, 0.16)', stroke: '#7c3aed', 'stroke-width': 2
        }));
        // ab (inferior esquerdo)
        gCena.appendChild(elSvg('rect', {
          x: ox, y: oy + wa, width: wa, height: wb,
          fill: 'rgba(124, 58, 237, 0.16)', stroke: '#7c3aed', 'stroke-width': 2
        }));
        // b^2 (inferior direito)
        gCena.appendChild(elSvg('rect', {
          x: ox + wa, y: oy + wa, width: wb, height: wb,
          fill: 'rgba(22, 163, 74, 0.20)', stroke: '#16a34a', 'stroke-width': 2
        }));

        // Rótulos internos
        textoCentro(gCena, ox + wa / 2, oy + wa / 2, 'a²', '= ' + fmt(a * a), '#1d4ed8', wa > 56 ? 15 : 12);
        if (wb >= 34 && wa >= 34) {
          textoCentro(gCena, ox + wa + wb / 2, oy + wa / 2, 'ab', '= ' + fmt(a * b), '#6d28d9', 12.5);
          textoCentro(gCena, ox + wa / 2, oy + wa + wb / 2, 'ab', '= ' + fmt(a * b), '#6d28d9', 12.5);
        }
        if (wb >= 34) {
          textoCentro(gCena, ox + wa + wb / 2, oy + wa + wb / 2, 'b²', '= ' + fmt(b * b), '#15803d', 12.5);
        }

        // Cotas externas
        desenharCota(gCena, ox, oy - 14, ox + wa, oy - 14, 'a = ' + fmt(a), '#1d4ed8', 'cima');
        desenharCota(gCena, ox + wa, oy - 14, ox + wa + wb, oy - 14, 'b = ' + fmt(b), '#15803d', 'cima');
        desenharCota(gCena, ox - 14, oy, ox - 14, oy + wa, 'a = ' + fmt(a), '#1d4ed8', 'esq');
        desenharCota(gCena, ox - 14, oy + wa, ox - 14, oy + wa + wb, 'b = ' + fmt(b), '#15803d', 'esq');
        desenharCota(gCena, ox, oy + tamMax + 16, ox + tamMax, oy + tamMax + 16, 'Lado total: a + b = ' + fmt(total), '#0f172a', 'baixo');

        var a2 = a * a;
        var ab2 = 2 * a * b;
        var b2 = b * b;
        var res = total * total;

        if (outIdent) {
          outIdent.innerHTML = '(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>';
        }
        if (outContas) {
          outContas.innerHTML =
            '(' + fmt(a) + ' + ' + fmt(b) + ')<sup>2</sup> = <strong>' + fmt(a2) + '</strong> + <strong>' + fmt(ab2) + '</strong> + <strong>' + fmt(b2) + '</strong> = <strong style="color:var(--blue);">' + fmt(res) + '</strong>' +
            '<br/><span style="color:var(--text-sec);">Conferência direta: (' + fmt(total) + ')<sup>2</sup> = <strong>' + fmt(res) + '</strong></span>';
        }
        if (outAlerta) {
          outAlerta.innerHTML =
            '<strong>Atenção ao erro clássico:</strong> a<sup>2</sup> + b<sup>2</sup> = ' + fmt(a2 + b2) +
            ' (faltariam os dois retângulos roxos <strong>2ab = ' + fmt(ab2) + '</strong>!).';
        }
      } else {
        // Modo diferença: quadrado maior de lado a, contendo (a - b)^2 no canto superior esquerdo
        var escD = tamMax / a;
        var wRest = (a - b) * escD;
        var wbD = b * escD;

        // Quadrado (a - b)^2
        gCena.appendChild(elSvg('rect', {
          x: ox, y: oy, width: wRest, height: wRest,
          fill: 'rgba(22, 163, 74, 0.22)', stroke: '#16a34a', 'stroke-width': 2.3
        }));
        // Faixa direita: (a - b) * b
        gCena.appendChild(elSvg('rect', {
          x: ox + wRest, y: oy, width: wbD, height: wRest,
          fill: 'rgba(220, 38, 38, 0.13)', stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '5 3'
        }));
        // Faixa inferior: (a - b) * b
        gCena.appendChild(elSvg('rect', {
          x: ox, y: oy + wRest, width: wRest, height: wbD,
          fill: 'rgba(220, 38, 38, 0.13)', stroke: '#dc2626', 'stroke-width': 1.8, 'stroke-dasharray': '5 3'
        }));
        // Canto inferior direito b^2 (sobreposto nas duas faixas ab)
        gCena.appendChild(elSvg('rect', {
          x: ox + wRest, y: oy + wRest, width: wbD, height: wbD,
          fill: 'rgba(124, 58, 237, 0.20)', stroke: '#7c3aed', 'stroke-width': 2
        }));

        if (wRest >= 42) {
          textoCentro(gCena, ox + wRest / 2, oy + wRest / 2, '(a − b)²', '= ' + fmt((a - b) * (a - b)), '#15803d', wRest > 70 ? 14 : 11.5);
        }
        if (wbD >= 34 && wRest >= 34) {
          textoCentro(gCena, ox + wRest + wbD / 2, oy + wRest / 2, 'b(a−b)', '−' + fmt(b * (a - b)), '#b91c1c', 11);
          textoCentro(gCena, ox + wRest / 2, oy + wRest + wbD / 2, 'b(a−b)', '−' + fmt(b * (a - b)), '#b91c1c', 11);
        }
        if (wbD >= 34) {
          textoCentro(gCena, ox + wRest + wbD / 2, oy + wRest + wbD / 2, '+b²', fmt(b * b), '#6d28d9', 11.5);
        }

        // Cotas externas
        desenharCota(gCena, ox, oy - 14, ox + wRest, oy - 14, 'a − b = ' + fmt(a - b), '#15803d', 'cima');
        desenharCota(gCena, ox + wRest, oy - 14, ox + tamMax, oy - 14, 'b = ' + fmt(b), '#b91c1c', 'cima');
        desenharCota(gCena, ox - 14, oy, ox - 14, oy + tamMax, 'a = ' + fmt(a), '#1d4ed8', 'esq');
        desenharCota(gCena, ox, oy + tamMax + 16, ox + tamMax, oy + tamMax + 16, 'Quadrado total: a² = ' + fmt(a * a), '#0f172a', 'baixo');

        var a2d = a * a;
        var ab2d = 2 * a * b;
        var b2d = b * b;
        var resD = (a - b) * (a - b);

        if (outIdent) {
          outIdent.innerHTML = '(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>';
        }
        if (outContas) {
          outContas.innerHTML =
            '(' + fmt(a) + ' − ' + fmt(b) + ')<sup>2</sup> = <strong>' + fmt(a2d) + '</strong> − <strong>' + fmt(ab2d) + '</strong> + <strong>' + fmt(b2d) + '</strong> = <strong style="color:var(--green);">' + fmt(resD) + '</strong>' +
            '<br/><span style="color:var(--text-sec);">Conferência direta: (' + fmt(a - b) + ')<sup>2</sup> = <strong>' + fmt(resD) + '</strong></span>';
        }
        if (outAlerta) {
          outAlerta.innerHTML =
            '<strong>Por que somamos +b<sup>2</sup>?</strong> Ao subtrair duas faixas completas de área <strong>ab</strong>, o cantinho roxo <strong>b<sup>2</sup> = ' + fmt(b2d) + '</strong> foi descontado duas vezes — por isso ele é devolvido!';
        }
      }
    }

    if (rngA) {
      rngA.addEventListener('input', function () {
        estado.a = parseFloat(rngA.value);
        render();
      });
    }
    if (rngB) {
      rngB.addEventListener('input', function () {
        estado.b = parseFloat(rngB.value);
        render();
      });
    }

    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.modo = btn.getAttribute('data-modo') || 'soma';
        btnsModo.forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        render();
      });
    });

    btnsAtalho.forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.modo = btn.getAttribute('data-modo') || estado.modo;
        estado.a = parseFloat(btn.getAttribute('data-a') || '6');
        estado.b = parseFloat(btn.getAttribute('data-b') || '3');
        if (rngA) rngA.value = String(estado.a);
        if (rngB) rngB.value = String(estado.b);
        btnsModo.forEach(function (b) {
          b.classList.toggle('ativo', b.getAttribute('data-modo') === estado.modo);
        });
        render();
      });
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
