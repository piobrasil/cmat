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
        btnsAtalho.forEach(function (b) { b.classList.remove('ativo'); });
        render();
      });
    }
    if (rngB) {
      rngB.addEventListener('input', function () {
        estado.b = parseFloat(rngB.value);
        btnsAtalho.forEach(function (b) { b.classList.remove('ativo'); });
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

    var desafioMontado = false;

    var BANCO_QS = {
      nivel1: [
        {
          enunciado: 'Desenvolva o quadrado da soma: <strong>(<span class="m-var">x</span> + 3)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">x</span><sup>2</sup> + 6<span class="m-var">x</span> + 9', '<span class="m-var">x</span><sup>2</sup> + 9', '<span class="m-var">x</span><sup>2</sup> + 3<span class="m-var">x</span> + 9', '<span class="m-var">x</span><sup>2</sup> + 6<span class="m-var">x</span> + 6'],
          correta: 0,
          explicacao: 'x<sup>2</sup> + 2·x·3 + 3<sup>2</sup> = x<sup>2</sup> + 6x + 9.'
        },
        {
          enunciado: 'Desenvolva o quadrado da diferença: <strong>(<span class="m-var">x</span> − 5)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">x</span><sup>2</sup> − 10<span class="m-var">x</span> + 25', '<span class="m-var">x</span><sup>2</sup> − 25', '<span class="m-var">x</span><sup>2</sup> − 10<span class="m-var">x</span> − 25', '<span class="m-var">x</span><sup>2</sup> − 5<span class="m-var">x</span> + 25'],
          correta: 0,
          explicacao: 'x<sup>2</sup> − 2·x·5 + 5<sup>2</sup> = x<sup>2</sup> − 10x + 25.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">a</span> + 1)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">a</span><sup>2</sup> + 2<span class="m-var">a</span> + 1', '<span class="m-var">a</span><sup>2</sup> + 1', '<span class="m-var">a</span><sup>2</sup> + <span class="m-var">a</span> + 1', '<span class="m-var">a</span><sup>2</sup> + 2<span class="m-var">a</span> + 2'],
          correta: 0,
          explicacao: 'a<sup>2</sup> + 2·a·1 + 1<sup>2</sup> = a<sup>2</sup> + 2a + 1.'
        },
        {
          enunciado: 'Qual termo falta para completar <strong>(<span class="m-var">m</span> + 4)<sup>2</sup> = <span class="m-var">m</span><sup>2</sup> + ___ + 16</strong>?',
          opcoes: ['8<span class="m-var">m</span>', '4<span class="m-var">m</span>', '16<span class="m-var">m</span>', '2<span class="m-var">m</span>'],
          correta: 0,
          explicacao: 'O termo central é 2·m·4 = 8m.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">y</span> − 2)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">y</span><sup>2</sup> − 4<span class="m-var">y</span> + 4', '<span class="m-var">y</span><sup>2</sup> − 4', '<span class="m-var">y</span><sup>2</sup> − 2<span class="m-var">y</span> + 4', '<span class="m-var">y</span><sup>2</sup> + 4<span class="m-var">y</span> + 4'],
          correta: 0,
          explicacao: 'y<sup>2</sup> − 2·y·2 + 2<sup>2</sup> = y<sup>2</sup> − 4y + 4.'
        },
        {
          enunciado: 'Na decomposição geométrica de <strong>(<span class="m-var">a</span> + <span class="m-var">b</span>)<sup>2</sup></strong>, o termo <strong>2<span class="m-var">ab</span></strong> representa:',
          opcoes: ['Dois retângulos de lados a e b', 'Um quadrado de lado 2ab', 'A soma das diagonais', 'Apenas o quadrado b<sup>2</sup>'],
          correta: 0,
          explicacao: 'A área total é a<sup>2</sup> + ab + ab + b<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">x</span> + 7)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">x</span><sup>2</sup> + 14<span class="m-var">x</span> + 49', '<span class="m-var">x</span><sup>2</sup> + 49', '<span class="m-var">x</span><sup>2</sup> + 7<span class="m-var">x</span> + 49', '<span class="m-var">x</span><sup>2</sup> + 14<span class="m-var">x</span> + 14'],
          correta: 0,
          explicacao: 'x<sup>2</sup> + 2·x·7 + 7<sup>2</sup> = x<sup>2</sup> + 14x + 49.'
        },
        {
          enunciado: 'Em <strong>(<span class="m-var">a</span> − <span class="m-var">b</span>)<sup>2</sup> = <span class="m-var">a</span><sup>2</sup> − 2<span class="m-var">ab</span> + <span class="m-var">b</span><sup>2</sup></strong>, o sinal do último termo (<span class="m-var">b</span><sup>2</sup>) é sempre:',
          opcoes: ['Positivo (+)', 'Negativo (−)', 'Igual ao sinal de a', 'Zero'],
          correta: 0,
          explicacao: '(−b)<sup>2</sup> = +b<sup>2</sup>, portanto o último termo é sempre positivo.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">p</span> − 6)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">p</span><sup>2</sup> − 12<span class="m-var">p</span> + 36', '<span class="m-var">p</span><sup>2</sup> − 36', '<span class="m-var">p</span><sup>2</sup> − 6<span class="m-var">p</span> + 36', '<span class="m-var">p</span><sup>2</sup> − 12<span class="m-var">p</span> − 36'],
          correta: 0,
          explicacao: 'p<sup>2</sup> − 2·p·6 + 6<sup>2</sup> = p<sup>2</sup> − 12p + 36.'
        }
      ],
      nivel2: [
        {
          enunciado: 'Desenvolva <strong>(2<span class="m-var">x</span> + 3)<sup>2</sup></strong>:',
          opcoes: ['4<span class="m-var">x</span><sup>2</sup> + 12<span class="m-var">x</span> + 9', '2<span class="m-var">x</span><sup>2</sup> + 12<span class="m-var">x</span> + 9', '4<span class="m-var">x</span><sup>2</sup> + 6<span class="m-var">x</span> + 9', '4<span class="m-var">x</span><sup>2</sup> + 9'],
          correta: 0,
          explicacao: '(2x)<sup>2</sup> + 2·(2x)·3 + 3<sup>2</sup> = 4x<sup>2</sup> + 12x + 9.'
        },
        {
          enunciado: 'Desenvolva <strong>(3<span class="m-var">a</span> − 2<span class="m-var">b</span>)<sup>2</sup></strong>:',
          opcoes: ['9<span class="m-var">a</span><sup>2</sup> − 12<span class="m-var">ab</span> + 4<span class="m-var">b</span><sup>2</sup>', '9<span class="m-var">a</span><sup>2</sup> − 6<span class="m-var">ab</span> + 4<span class="m-var">b</span><sup>2</sup>', '3<span class="m-var">a</span><sup>2</sup> − 12<span class="m-var">ab</span> + 2<span class="m-var">b</span><sup>2</sup>', '9<span class="m-var">a</span><sup>2</sup> − 4<span class="m-var">b</span><sup>2</sup>'],
          correta: 0,
          explicacao: '(3a)<sup>2</sup> − 2·(3a)·(2b) + (2b)<sup>2</sup> = 9a<sup>2</sup> − 12ab + 4b<sup>2</sup>.'
        },
        {
          enunciado: 'Usando o quadrado da soma, calcule <strong>102<sup>2</sup> = (100 + 2)<sup>2</sup></strong>:',
          opcoes: ['10 404', '10 004', '10 204', '10 804'],
          correta: 0,
          explicacao: '100<sup>2</sup> + 2·100·2 + 2<sup>2</sup> = 10 000 + 400 + 4 = 10 404.'
        },
        {
          enunciado: 'Usando o quadrado da diferença, calcule <strong>99<sup>2</sup> = (100 − 1)<sup>2</sup></strong>:',
          opcoes: ['9 801', '9 901', '9 899', '9 701'],
          correta: 0,
          explicacao: '100<sup>2</sup> − 2·100·1 + 1<sup>2</sup> = 10 000 − 200 + 1 = 9 801.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">x</span><sup>2</sup> + 5)<sup>2</sup></strong>:',
          opcoes: ['<span class="m-var">x</span><sup>4</sup> + 10<span class="m-var">x</span><sup>2</sup> + 25', '<span class="m-var">x</span><sup>4</sup> + 25', '<span class="m-var">x</span><sup>2</sup> + 10<span class="m-var">x</span> + 25', '<span class="m-var">x</span><sup>4</sup> + 5<span class="m-var">x</span><sup>2</sup> + 25'],
          correta: 0,
          explicacao: '(x<sup>2</sup>)<sup>2</sup> + 2·x<sup>2</sup>·5 + 5<sup>2</sup> = x<sup>4</sup> + 10x<sup>2</sup> + 25.'
        },
        {
          enunciado: 'Desenvolva <strong>(4<span class="m-var">x</span> − 1)<sup>2</sup></strong>:',
          opcoes: ['16<span class="m-var">x</span><sup>2</sup> − 8<span class="m-var">x</span> + 1', '16<span class="m-var">x</span><sup>2</sup> − 4<span class="m-var">x</span> + 1', '4<span class="m-var">x</span><sup>2</sup> − 8<span class="m-var">x</span> + 1', '16<span class="m-var">x</span><sup>2</sup> − 1'],
          correta: 0,
          explicacao: '(4x)<sup>2</sup> − 2·(4x)·1 + 1<sup>2</sup> = 16x<sup>2</sup> − 8x + 1.'
        },
        {
          enunciado: 'Qual é o valor numérico de <strong><span class="m-var">a</span><sup>2</sup> + 2<span class="m-var">ab</span> + <span class="m-var">b</span><sup>2</sup></strong> quando <strong><span class="m-var">a</span> + <span class="m-var">b</span> = 9</strong>?',
          opcoes: ['81', '18', '27', '72'],
          correta: 0,
          explicacao: 'a<sup>2</sup> + 2ab + b<sup>2</sup> = (a + b)<sup>2</sup> = 9<sup>2</sup> = 81.'
        },
        {
          enunciado: 'Desenvolva <strong>(5<span class="m-var">m</span> + 2<span class="m-var">n</span>)<sup>2</sup></strong>:',
          opcoes: ['25<span class="m-var">m</span><sup>2</sup> + 20<span class="m-var">mn</span> + 4<span class="m-var">n</span><sup>2</sup>', '25<span class="m-var">m</span><sup>2</sup> + 10<span class="m-var">mn</span> + 4<span class="m-var">n</span><sup>2</sup>', '10<span class="m-var">m</span><sup>2</sup> + 20<span class="m-var">mn</span> + 4<span class="m-var">n</span><sup>2</sup>', '25<span class="m-var">m</span><sup>2</sup> + 4<span class="m-var">n</span><sup>2</sup>'],
          correta: 0,
          explicacao: '(5m)<sup>2</sup> + 2·(5m)·(2n) + (2n)<sup>2</sup> = 25m<sup>2</sup> + 20mn + 4n<sup>2</sup>.'
        },
        {
          enunciado: 'Um terreno quadrado de lado <strong><span class="m-var">x</span></strong> teve seu lado aumentado em <strong>3 m</strong>. Em quanto aumentou sua área?',
          opcoes: ['6<span class="m-var">x</span> + 9', '9', '3<span class="m-var">x</span> + 9', '6<span class="m-var">x</span>'],
          correta: 0,
          explicacao: '(x + 3)<sup>2</sup> − x<sup>2</sup> = (x<sup>2</sup> + 6x + 9) − x<sup>2</sup> = 6x + 9.'
        }
      ],
      nivel3: [
        {
          enunciado: 'Simplifique <strong>(3<span class="m-var">x</span> + 2)<sup>2</sup> − (3<span class="m-var">x</span> − 2)<sup>2</sup></strong>:',
          opcoes: ['24<span class="m-var">x</span>', '12<span class="m-var">x</span>', '18<span class="m-var">x</span><sup>2</sup> + 8', '0'],
          correta: 0,
          explicacao: '(9x<sup>2</sup> + 12x + 4) − (9x<sup>2</sup> − 12x + 4) = 24x.'
        },
        {
          enunciado: 'Sabendo que <strong><span class="m-var">a</span> + <span class="m-var">b</span> = 10</strong> e <strong><span class="m-var">ab</span> = 21</strong>, quanto vale <strong><span class="m-var">a</span><sup>2</sup> + <span class="m-var">b</span><sup>2</sup></strong>?',
          opcoes: ['58', '79', '100', '42'],
          correta: 0,
          explicacao: '(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup> ⇒ 100 = (a<sup>2</sup> + b<sup>2</sup>) + 42 ⇒ a<sup>2</sup> + b<sup>2</sup> = 58.'
        },
        {
          enunciado: 'Sabendo que <strong><span class="m-var">x</span> − <span class="m-var">y</span> = 6</strong> e <strong><span class="m-var">xy</span> = 7</strong>, quanto vale <strong><span class="m-var">x</span><sup>2</sup> + <span class="m-var">y</span><sup>2</sup></strong>?',
          opcoes: ['50', '22', '36', '43'],
          correta: 0,
          explicacao: '(x − y)<sup>2</sup> = x<sup>2</sup> − 2xy + y<sup>2</sup> ⇒ 36 = (x<sup>2</sup> + y<sup>2</sup>) − 14 ⇒ x<sup>2</sup> + y<sup>2</sup> = 50.'
        },
        {
          enunciado: 'Simplifique <strong>(<span class="m-var">x</span> + 4)<sup>2</sup> + (<span class="m-var">x</span> − 4)<sup>2</sup></strong>:',
          opcoes: ['2<span class="m-var">x</span><sup>2</sup> + 32', '2<span class="m-var">x</span><sup>2</sup> + 16', '16<span class="m-var">x</span>', '2<span class="m-var">x</span><sup>2</sup>'],
          correta: 0,
          explicacao: '(x<sup>2</sup> + 8x + 16) + (x<sup>2</sup> − 8x + 16) = 2x<sup>2</sup> + 32.'
        },
        {
          enunciado: 'Se <strong><span class="m-var">x</span> + <span class="frac"><span class="num">1</span><span class="den"><span class="m-var">x</span></span></span> = 5</strong>, quanto vale <strong><span class="m-var">x</span><sup>2</sup> + <span class="frac"><span class="num">1</span><span class="den"><span class="m-var">x</span><sup>2</sup></span></span></strong>?',
          opcoes: ['23', '25', '27', '21'],
          correta: 0,
          explicacao: 'Elevando ao quadrado: x<sup>2</sup> + 2·x·(1/x) + 1/x<sup>2</sup> = 25 ⇒ x<sup>2</sup> + 2 + 1/x<sup>2</sup> = 25 ⇒ 23.'
        },
        {
          enunciado: 'Para que <strong>9<span class="m-var">x</span><sup>2</sup> + <span class="m-var">kx</span> + 16</strong> seja um quadrado perfeito (<span class="m-var">k</span> &gt; 0), qual deve ser o valor de <span class="m-var">k</span>?',
          opcoes: ['24', '12', '48', '18'],
          correta: 0,
          explicacao: '(3x + 4)<sup>2</sup> = 9x<sup>2</sup> + 2·(3x)·4 + 16 = 9x<sup>2</sup> + 24x + 16 ⇒ k = 24.'
        },
        {
          enunciado: 'Calcule <strong>(<span class="rad"><span class="rad-val">5</span></span> + <span class="rad"><span class="rad-val">3</span></span>)<sup>2</sup></strong>:',
          opcoes: ['8 + 2<span class="rad"><span class="rad-val">15</span></span>', '8', '8 + <span class="rad"><span class="rad-val">15</span></span>', '15 + 2<span class="rad"><span class="rad-val">8</span></span>'],
          correta: 0,
          explicacao: '5 + 2<span class="rad"><span class="rad-val">15</span></span> + 3 = 8 + 2<span class="rad"><span class="rad-val">15</span></span>.'
        },
        {
          enunciado: 'Desenvolva <strong>(2<span class="m-var">a</span><sup>2</sup> − 3<span class="m-var">b</span>)<sup>2</sup></strong>:',
          opcoes: ['4<span class="m-var">a</span><sup>4</sup> − 12<span class="m-var">a</span><sup>2</sup><span class="m-var">b</span> + 9<span class="m-var">b</span><sup>2</sup>', '4<span class="m-var">a</span><sup>4</sup> − 6<span class="m-var">a</span><sup>2</sup><span class="m-var">b</span> + 9<span class="m-var">b</span><sup>2</sup>', '4<span class="m-var">a</span><sup>2</sup> − 12<span class="m-var">ab</span> + 9<span class="m-var">b</span><sup>2</sup>', '4<span class="m-var">a</span><sup>4</sup> − 9<span class="m-var">b</span><sup>2</sup>'],
          correta: 0,
          explicacao: '(2a<sup>2</sup>)<sup>2</sup> − 2·(2a<sup>2</sup>)·(3b) + (3b)<sup>2</sup> = 4a<sup>4</sup> − 12a<sup>2</sup>b + 9b<sup>2</sup>.'
        },
        {
          enunciado: 'Qual é o valor de <strong>(<span class="m-var">a</span> + <span class="m-var">b</span>)<sup>2</sup> − (<span class="m-var">a</span> − <span class="m-var">b</span>)<sup>2</sup></strong> para quaisquer <span class="m-var">a</span> e <span class="m-var">b</span>?',
          opcoes: ['4<span class="m-var">ab</span>', '2<span class="m-var">ab</span>', '2<span class="m-var">a</span><sup>2</sup> + 2<span class="m-var">b</span><sup>2</sup>', '0'],
          correta: 0,
          explicacao: '(a<sup>2</sup> + 2ab + b<sup>2</sup>) − (a<sup>2</sup> − 2ab + b<sup>2</sup>) = 4ab.'
        }
      ]
    };

    document.querySelectorAll('.btn-qs-labmodo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-labmodo');
        document.querySelectorAll('.btn-qs-labmodo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-qs-explorar');
        var pDes = byId('painel-qs-desafio');
        if (pExp) pExp.style.display = (m === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? 'block' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'qs-desafio-box',
            top5ContainerId: 'qs-top5-box',
            idAtividade: 'lab-mod-55-56-quadrado-soma',
            titulo: 'Desafio: Quadrado da Soma e da Diferença',
            tituloTop5: 'Desafio Quadrado da Soma/Dif. (Mód. 55–56)',
            banco: BANCO_QS,
            tema: 'claro'
          });
        }
      });
    });

    btnsAtalho.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btnsAtalho.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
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
    window.CMAT_LAB_QS = { BANCO_QS: BANCO_QS };
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
