/* =========================================================================
   CMAT — Laboratório Interativo: Produto da Soma pela Diferença (Mód. 57–58)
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
    var svg = byId('svg-soma-diferenca');
    if (!svg) return;

    var gCena = byId('sd-cena');
    var rngA = byId('rng-sd-a');
    var rngB = byId('rng-sd-b');
    var rngT = byId('rng-sd-t');
    var valA = byId('val-sd-a');
    var valB = byId('val-sd-b');
    var valT = byId('val-sd-t');
    var btnAnimar = byId('btn-sd-animar');
    var outIdent = byId('sd-identidade');
    var outContas = byId('sd-contas');
    var outMental = byId('sd-mental');
    var btnsAtalho = document.querySelectorAll('.btn-sd-atalho');

    var estado = {
      a: 7,
      b: 3,
      t: 0, // 0 = quadrado a^2 com recorte b^2; 1 = retângulo (a+b)(a-b)
      animId: null
    };

    function limpar(node) {
      while (node.firstChild) node.removeChild(node.firstChild);
    }

    function lerp(x0, x1, t) {
      return x0 + (x1 - x0) * t;
    }

    function render() {
      var a = estado.a;
      var b = estado.b;
      if (b >= a) {
        b = Math.max(1, a - 1);
        estado.b = b;
        if (rngB) rngB.value = String(b);
      }

      var t = Math.max(0, Math.min(1, estado.t));
      if (valA) valA.textContent = fmt(a);
      if (valB) valB.textContent = fmt(b);
      if (valT) {
        valT.textContent = t < 0.05 ? '1. Quadrado a² − b²' : (t > 0.95 ? '3. Retângulo (a + b)(a − b)' : '2. Reencaixando faixa...');
      }

      limpar(gCena);

      // Escala pensada para caber (a + b) na largura útil (360px)
      var esc = Math.min(26, 330 / (a + b), 230 / a);
      var wa = a * esc;
      var wb = b * esc;
      var wDiff = (a - b) * esc;

      var ox = 52;
      var oy = 74;

      // 1. Fantasma do quadrado b^2 removido (desaparece gradualmente quando t cresce)
      if (t < 0.92) {
        gCena.appendChild(elSvg('rect', {
          x: ox + wDiff,
          y: oy + wDiff,
          width: wb,
          height: wb,
          fill: 'rgba(220, 38, 38, ' + (0.14 * (1 - t)).toFixed(3) + ')',
          stroke: '#dc2626',
          'stroke-width': 1.6,
          'stroke-dasharray': '5 3',
          opacity: (1 - t).toFixed(3)
        }));
        if (wb >= 32) {
          gCena.appendChild(elSvg('text', {
            x: ox + wDiff + wb / 2,
            y: oy + wDiff + wb / 2 + 4,
            'text-anchor': 'middle',
            'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            'font-size': 11.5,
            'font-weight': 800,
            fill: '#b91c1c',
            opacity: (1 - t).toFixed(3)
          }, '−b²'));
        }
      }

      // 2. Retângulo fixo superior: largura a, altura (a - b)
      gCena.appendChild(elSvg('rect', {
        x: ox,
        y: oy,
        width: wa,
        height: wDiff,
        fill: 'rgba(37, 99, 235, 0.20)',
        stroke: '#2563eb',
        'stroke-width': 2.2
      }));
      gCena.appendChild(elSvg('text', {
        x: ox + wa / 2,
        y: oy + wDiff / 2 + 4,
        'text-anchor': 'middle',
        'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        'font-size': 12.5,
        'font-weight': 800,
        fill: '#1d4ed8'
      }, 'a · (a − b) = ' + fmt(a * (a - b))));

      // 3. Faixa móvel: originalmente (ox, oy + wDiff) de tamanho (wDiff x wb).
      // Ao girar 90° no sentido anti-horário e encaixar à direita do retângulo superior,
      // fica em (ox + wa, oy) com largura wb e altura wDiff!
      var cx0 = ox + wDiff / 2;
      var cy0 = oy + wDiff + wb / 2;
      var cx1 = ox + wa + wb / 2;
      var cy1 = oy + wDiff / 2;

      var cx = lerp(cx0, cx1, t);
      var cy = lerp(cy0, cy1, t);
      var ang = lerp(0, -90, t);

      var gMov = elSvg('g', {
        transform: 'translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ') rotate(' + ang.toFixed(2) + ')'
      });
      gMov.appendChild(elSvg('rect', {
        x: -wDiff / 2,
        y: -wb / 2,
        width: wDiff,
        height: wb,
        fill: 'rgba(22, 163, 74, 0.24)',
        stroke: '#16a34a',
        'stroke-width': 2.2
      }));
      if (wb >= 26 && wDiff >= 44) {
        gMov.appendChild(elSvg('text', {
          x: 0,
          y: 4,
          'text-anchor': 'middle',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 11,
          'font-weight': 800,
          fill: '#15803d'
        }, 'b(a−b)'));
      }
      gCena.appendChild(gMov);

      // 4. Cotas dinâmicas
      // Altura esquerda (a - b)
      gCena.appendChild(elSvg('line', { x1: ox - 12, y1: oy, x2: ox - 12, y2: oy + wDiff, stroke: '#1d4ed8', 'stroke-width': 1.5 }));
      gCena.appendChild(elSvg('text', {
        x: ox - 18, y: oy + wDiff / 2 + 4, 'text-anchor': 'end',
        'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        'font-size': 11.5, 'font-weight': 800, fill: '#1d4ed8'
      }, 'a−b'));

      // Largura superior a
      gCena.appendChild(elSvg('line', { x1: ox, y1: oy - 12, x2: ox + wa, y2: oy - 12, stroke: '#1d4ed8', 'stroke-width': 1.5 }));
      gCena.appendChild(elSvg('text', {
        x: ox + wa / 2, y: oy - 18, 'text-anchor': 'middle',
        'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        'font-size': 11.5, 'font-weight': 800, fill: '#1d4ed8'
      }, 'a = ' + fmt(a)));

      if (t > 0.85) {
        // Cota extra b no topo e cota total (a + b) abaixo
        gCena.appendChild(elSvg('line', { x1: ox + wa, y1: oy - 12, x2: ox + wa + wb, y2: oy - 12, stroke: '#15803d', 'stroke-width': 1.5 }));
        gCena.appendChild(elSvg('text', {
          x: ox + wa + wb / 2, y: oy - 18, 'text-anchor': 'middle',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 11.5, 'font-weight': 800, fill: '#15803d'
        }, 'b = ' + fmt(b)));

        gCena.appendChild(elSvg('line', { x1: ox, y1: oy + wDiff + 18, x2: ox + wa + wb, y2: oy + wDiff + 18, stroke: '#0f172a', 'stroke-width': 1.6 }));
        gCena.appendChild(elSvg('text', {
          x: 220, y: oy + wDiff + 34, 'text-anchor': 'middle',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 12, 'font-weight': 800, fill: '#0f172a'
        }, 'Base final: a + b = ' + fmt(a + b) + '   |   Altura: a − b = ' + fmt(a - b)));
      } else {
        gCena.appendChild(elSvg('text', {
          x: 220, y: oy + wa + 26, 'text-anchor': 'middle',
          'font-family': "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          'font-size': 11.8, 'font-weight': 700, fill: '#475569'
        }, 'Área restante após retirar b²: ' + fmt(a * a) + ' − ' + fmt(b * b) + ' = ' + fmt(a * a - b * b)));
      }

      // Telemetria
      var soma = a + b;
      var dif = a - b;
      var a2 = a * a;
      var b2 = b * b;
      var prod = a2 - b2;

      if (outIdent) {
        outIdent.innerHTML = '(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>';
      }
      if (outContas) {
        outContas.innerHTML =
          '(' + fmt(a) + ' + ' + fmt(b) + ') · (' + fmt(a) + ' − ' + fmt(b) + ') = ' +
          '<strong>' + fmt(soma) + ' × ' + fmt(dif) + '</strong> = ' +
          fmt(a2) + ' − ' + fmt(b2) + ' = <strong style="color:var(--blue);">' + fmt(prod) + '</strong>';
      }
      if (outMental) {
        outMental.innerHTML =
          '<strong>Cálculo mental:</strong> multiplicar <strong>' + fmt(soma) + ' × ' + fmt(dif) + '</strong> equivale a calcular ' +
          fmt(a) + '<sup>2</sup> − ' + fmt(b) + '<sup>2</sup> = <strong>' + fmt(prod) + '</strong> (a área nunca muda durante o reencaixe!).';
      }
    }

    function animar() {
      if (estado.animId) {
        cancelAnimationFrame(estado.animId);
        estado.animId = null;
      }
      var destino = estado.t < 0.5 ? 1 : 0;
      var inicio = estado.t;
      var duracao = 700;
      var t0 = performance.now();

      function passo(agora) {
        var p = Math.min(1, (agora - t0) / duracao);
        // easeInOutCubic
        var ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        estado.t = lerp(inicio, destino, ease);
        if (rngT) rngT.value = String(Math.round(estado.t * 100));
        render();
        if (p < 1) {
          estado.animId = requestAnimationFrame(passo);
        } else {
          estado.animId = null;
        }
      }
      estado.animId = requestAnimationFrame(passo);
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
    if (rngT) {
      rngT.addEventListener('input', function () {
        if (estado.animId) {
          cancelAnimationFrame(estado.animId);
          estado.animId = null;
        }
        estado.t = parseFloat(rngT.value) / 100;
        render();
      });
    }
    if (btnAnimar) {
      btnAnimar.addEventListener('click', animar);
    }

    var desafioMontado = false;

    var BANCO_SD = {
      nivel1: [
        {
          enunciado: 'Desenvolva o produto da soma pela diferença: <strong>(<span class="m-var">x</span> + 4)(<span class="m-var">x</span> − 4)</strong>:',
          opcoes: ['<span class="m-var">x</span><sup>2</sup> − 16', '<span class="m-var">x</span><sup>2</sup> + 16', '<span class="m-var">x</span><sup>2</sup> − 8<span class="m-var">x</span> + 16', '<span class="m-var">x</span><sup>2</sup> − 8'],
          correta: 0,
          explicacao: '(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup> ⇒ x<sup>2</sup> − 4<sup>2</sup> = x<sup>2</sup> − 16.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">a</span> + 7)(<span class="m-var">a</span> − 7)</strong>:',
          opcoes: ['<span class="m-var">a</span><sup>2</sup> − 49', '<span class="m-var">a</span><sup>2</sup> − 14', '<span class="m-var">a</span><sup>2</sup> + 49', '<span class="m-var">a</span><sup>2</sup> − 14<span class="m-var">a</span> + 49'],
          correta: 0,
          explicacao: 'a<sup>2</sup> − 7<sup>2</sup> = a<sup>2</sup> − 49.'
        },
        {
          enunciado: 'Fatore a diferença de quadrados: <strong><span class="m-var">x</span><sup>2</sup> − 25</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 5)(<span class="m-var">x</span> − 5)', '(<span class="m-var">x</span> − 5)<sup>2</sup>', '(<span class="m-var">x</span> + 5)<sup>2</sup>', '(<span class="m-var">x</span> + 25)(<span class="m-var">x</span> − 1)'],
          correta: 0,
          explicacao: 'x<sup>2</sup> − 5<sup>2</sup> = (x + 5)(x − 5).'
        },
        {
          enunciado: 'Desenvolva <strong>(10 + <span class="m-var">y</span>)(10 − <span class="m-var">y</span>)</strong>:',
          opcoes: ['100 − <span class="m-var">y</span><sup>2</sup>', '<span class="m-var">y</span><sup>2</sup> − 100', '100 + <span class="m-var">y</span><sup>2</sup>', '20 − <span class="m-var">y</span><sup>2</sup>'],
          correta: 0,
          explicacao: '10<sup>2</sup> − y<sup>2</sup> = 100 − y<sup>2</sup>.'
        },
        {
          enunciado: 'Calcule mentalmente usando soma pela diferença: <strong>12 × 8 = (10 + 2)(10 − 2)</strong>:',
          opcoes: ['96', '104', '92', '98'],
          correta: 0,
          explicacao: '10<sup>2</sup> − 2<sup>2</sup> = 100 − 4 = 96.'
        },
        {
          enunciado: 'Fatore <strong><span class="m-var">m</span><sup>2</sup> − 1</strong>:',
          opcoes: ['(<span class="m-var">m</span> + 1)(<span class="m-var">m</span> − 1)', '(<span class="m-var">m</span> − 1)<sup>2</sup>', '<span class="m-var">m</span>(<span class="m-var">m</span> − 1)', 'Não é fatorável'],
          correta: 0,
          explicacao: 'm<sup>2</sup> − 1<sup>2</sup> = (m + 1)(m − 1).'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">p</span> − 9)(<span class="m-var">p</span> + 9)</strong>:',
          opcoes: ['<span class="m-var">p</span><sup>2</sup> − 81', '<span class="m-var">p</span><sup>2</sup> + 81', '<span class="m-var">p</span><sup>2</sup> − 18', '<span class="m-var">p</span><sup>2</sup> − 18<span class="m-var">p</span> + 81'],
          correta: 0,
          explicacao: 'A ordem dos fatores não altera o produto: p<sup>2</sup> − 81.'
        },
        {
          enunciado: 'Por que o termo <strong><span class="m-var">ab</span></strong> desaparece em (<span class="m-var">a</span> + <span class="m-var">b</span>)(<span class="m-var">a</span> − <span class="m-var">b</span>)?',
          opcoes: ['Porque −ab e +ab se cancelam na soma', 'Porque a · b = 0 sempre', 'Porque b é negativo', 'Porque os dois quadrados se anulam'],
          correta: 0,
          explicacao: 'a<sup>2</sup> − ab + ba − b<sup>2</sup> = a<sup>2</sup> − b<sup>2</sup>.'
        },
        {
          enunciado: 'Calcule <strong>21 × 19 = (20 + 1)(20 − 1)</strong>:',
          opcoes: ['399', '401', '389', '391'],
          correta: 0,
          explicacao: '20<sup>2</sup> − 1<sup>2</sup> = 400 − 1 = 399.'
        }
      ],
      nivel2: [
        {
          enunciado: 'Desenvolva <strong>(3<span class="m-var">x</span> + 5)(3<span class="m-var">x</span> − 5)</strong>:',
          opcoes: ['9<span class="m-var">x</span><sup>2</sup> − 25', '3<span class="m-var">x</span><sup>2</sup> − 25', '9<span class="m-var">x</span><sup>2</sup> + 25', '6<span class="m-var">x</span><sup>2</sup> − 10'],
          correta: 0,
          explicacao: '(3x)<sup>2</sup> − 5<sup>2</sup> = 9x<sup>2</sup> − 25.'
        },
        {
          enunciado: 'Fatore <strong>4<span class="m-var">a</span><sup>2</sup> − 9<span class="m-var">b</span><sup>2</sup></strong>:',
          opcoes: ['(2<span class="m-var">a</span> + 3<span class="m-var">b</span>)(2<span class="m-var">a</span> − 3<span class="m-var">b</span>)', '(4<span class="m-var">a</span> + 9<span class="m-var">b</span>)(4<span class="m-var">a</span> − 9<span class="m-var">b</span>)', '(2<span class="m-var">a</span> − 3<span class="m-var">b</span>)<sup>2</sup>', '(2<span class="m-var">a</span> + 9<span class="m-var">b</span>)(2<span class="m-var">a</span> − <span class="m-var">b</span>)'],
          correta: 0,
          explicacao: '(2a)<sup>2</sup> − (3b)<sup>2</sup> = (2a + 3b)(2a − 3b).'
        },
        {
          enunciado: 'Calcule <strong>53<sup>2</sup> − 47<sup>2</sup></strong> usando diferença de quadrados:',
          opcoes: ['600', '36', '100', '500'],
          correta: 0,
          explicacao: '(53 + 47)(53 − 47) = 100 × 6 = 600.'
        },
        {
          enunciado: 'Desenvolva <strong>(<span class="m-var">x</span><sup>2</sup> + 6)(<span class="m-var">x</span><sup>2</sup> − 6)</strong>:',
          opcoes: ['<span class="m-var">x</span><sup>4</sup> − 36', '<span class="m-var">x</span><sup>2</sup> − 36', '<span class="m-var">x</span><sup>4</sup> − 12', '<span class="m-var">x</span><sup>4</sup> + 36'],
          correta: 0,
          explicacao: '(x<sup>2</sup>)<sup>2</sup> − 6<sup>2</sup> = x<sup>4</sup> − 36.'
        },
        {
          enunciado: 'Calcule <strong>(<span class="rad"><span class="rad-val">7</span></span> + 2)(<span class="rad"><span class="rad-val">7</span></span> − 2)</strong>:',
          opcoes: ['3', '5', '11', '45'],
          correta: 0,
          explicacao: '(<span class="rad"><span class="rad-val">7</span></span>)<sup>2</sup> − 2<sup>2</sup> = 7 − 4 = 3.'
        },
        {
          enunciado: 'Fatore <strong>25<span class="m-var">x</span><sup>2</sup> − 16</strong>:',
          opcoes: ['(5<span class="m-var">x</span> + 4)(5<span class="m-var">x</span> − 4)', '(5<span class="m-var">x</span> − 4)<sup>2</sup>', '(25<span class="m-var">x</span> + 4)(<span class="m-var">x</span> − 4)', '(5<span class="m-var">x</span> + 16)(5<span class="m-var">x</span> − 1)'],
          correta: 0,
          explicacao: '(5x)<sup>2</sup> − 4<sup>2</sup> = (5x + 4)(5x − 4).'
        },
        {
          enunciado: 'Calcule mentalmente <strong>103 × 97</strong>:',
          opcoes: ['9 991', '9 997', '10 009', '9 909'],
          correta: 0,
          explicacao: '(100 + 3)(100 − 3) = 10 000 − 9 = 9 991.'
        },
        {
          enunciado: 'Desenvolva <strong>(5<span class="m-var">a</span> + 2<span class="m-var">b</span>)(5<span class="m-var">a</span> − 2<span class="m-var">b</span>)</strong>:',
          opcoes: ['25<span class="m-var">a</span><sup>2</sup> − 4<span class="m-var">b</span><sup>2</sup>', '10<span class="m-var">a</span><sup>2</sup> − 4<span class="m-var">b</span><sup>2</sup>', '25<span class="m-var">a</span><sup>2</sup> + 4<span class="m-var">b</span><sup>2</sup>', '25<span class="m-var">a</span><sup>2</sup> − 20<span class="m-var">ab</span> + 4<span class="m-var">b</span><sup>2</sup>'],
          correta: 0,
          explicacao: '(5a)<sup>2</sup> − (2b)<sup>2</sup> = 25a<sup>2</sup> − 4b<sup>2</sup>.'
        },
        {
          enunciado: 'Calcule <strong>101<sup>2</sup> − 99<sup>2</sup></strong>:',
          opcoes: ['400', '200', '4', '202'],
          correta: 0,
          explicacao: '(101 + 99)(101 − 99) = 200 × 2 = 400.'
        }
      ],
      nivel3: [
        {
          enunciado: 'Simplifique <strong>(<span class="m-var">x</span> − 2)(<span class="m-var">x</span> + 2)(<span class="m-var">x</span><sup>2</sup> + 4)</strong>:',
          opcoes: ['<span class="m-var">x</span><sup>4</sup> − 16', '<span class="m-var">x</span><sup>4</sup> + 16', '<span class="m-var">x</span><sup>4</sup> − 8', '<span class="m-var">x</span><sup>2</sup> − 16'],
          correta: 0,
          explicacao: '(x<sup>2</sup> − 4)(x<sup>2</sup> + 4) = x<sup>4</sup> − 16.'
        },
        {
          enunciado: 'Fatore completamente <strong><span class="m-var">x</span><sup>4</sup> − 81</strong>:',
          opcoes: ['(<span class="m-var">x</span><sup>2</sup> + 9)(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span><sup>2</sup> + 9)(<span class="m-var">x</span><sup>2</sup> − 9)', '(<span class="m-var">x</span> + 3)<sup>2</sup>(<span class="m-var">x</span> − 3)<sup>2</sup>', '(<span class="m-var">x</span> − 3)<sup>4</sup>'],
          correta: 0,
          explicacao: '(x<sup>2</sup> + 9)(x<sup>2</sup> − 9) = (x<sup>2</sup> + 9)(x + 3)(x − 3).'
        },
        {
          enunciado: 'Fatore completamente <strong>3<span class="m-var">x</span><sup>2</sup> − 27</strong>:',
          opcoes: ['3(<span class="m-var">x</span> + 3)(<span class="m-var">x</span> − 3)', '3(<span class="m-var">x</span><sup>2</sup> − 9)', '(3<span class="m-var">x</span> + 9)(<span class="m-var">x</span> − 3)', '3(<span class="m-var">x</span> − 3)<sup>2</sup>'],
          correta: 0,
          explicacao: 'Primeiro o fator comum 3: 3(x<sup>2</sup> − 9); depois diferença de quadrados: 3(x + 3)(x − 3).'
        },
        {
          enunciado: 'Se <strong><span class="m-var">a</span><sup>2</sup> − <span class="m-var">b</span><sup>2</sup> = 45</strong> e <strong><span class="m-var">a</span> − <span class="m-var">b</span> = 5</strong>, quanto vale <strong><span class="m-var">a</span> + <span class="m-var">b</span></strong>?',
          opcoes: ['9', '40', '225', '15'],
          correta: 0,
          explicacao: '(a + b)(a − b) = 45 ⇒ (a + b)·5 = 45 ⇒ a + b = 9.'
        },
        {
          enunciado: 'Simplifique a fração algébrica <strong><span class="frac"><span class="num"><span class="m-var">x</span><sup>2</sup> − 9</span><span class="den"><span class="m-var">x</span> + 3</span></span></strong> (para <span class="m-var">x</span> ≠ −3):',
          opcoes: ['<span class="m-var">x</span> − 3', '<span class="m-var">x</span> + 3', '<span class="m-var">x</span> − 9', '3'],
          correta: 0,
          explicacao: '(x + 3)(x − 3) / (x + 3) = x − 3.'
        },
        {
          enunciado: 'Calcule <strong><span class="frac"><span class="num">2027<sup>2</sup> − 2026<sup>2</sup></span><span class="den">1</span></span></strong>:',
          opcoes: ['4 053', '1', '2 027', '4 052'],
          correta: 0,
          explicacao: '(2027 + 2026)(2027 − 2026) = 4 053 × 1 = 4 053.'
        },
        {
          enunciado: 'Calcule <strong>(<span class="rad"><span class="rad-val">11</span></span> + <span class="rad"><span class="rad-val">6</span></span>)(<span class="rad"><span class="rad-val">11</span></span> − <span class="rad"><span class="rad-val">6</span></span>)</strong>:',
          opcoes: ['5', '17', '<span class="rad"><span class="rad-val">5</span></span>', '55'],
          correta: 0,
          explicacao: '11 − 6 = 5.'
        },
        {
          enunciado: 'Fatore <strong>(<span class="m-var">x</span> + 1)<sup>2</sup> − 16</strong>:',
          opcoes: ['(<span class="m-var">x</span> + 5)(<span class="m-var">x</span> − 3)', '(<span class="m-var">x</span> + 4)(<span class="m-var">x</span> − 4)', '(<span class="m-var">x</span> − 15)(<span class="m-var">x</span> + 1)', '(<span class="m-var">x</span> + 5)(<span class="m-var">x</span> − 5)'],
          correta: 0,
          explicacao: '((x + 1) + 4)((x + 1) − 4) = (x + 5)(x − 3).'
        },
        {
          enunciado: 'Um quadrado de lado <span class="m-var">a</span> tem um quadrado de lado <span class="m-var">b</span> retirado de um canto. A área restante equivale a um retângulo de dimensões:',
          opcoes: ['(<span class="m-var">a</span> + <span class="m-var">b</span>) por (<span class="m-var">a</span> − <span class="m-var">b</span>)', '2<span class="m-var">a</span> por <span class="m-var">b</span>', '(<span class="m-var">a</span> − <span class="m-var">b</span>) por (<span class="m-var">a</span> − <span class="m-var">b</span>)', '<span class="m-var">a</span> por <span class="m-var">b</span>'],
          correta: 0,
          explicacao: 'a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b).'
        }
      ]
    };

    document.querySelectorAll('.btn-sd-labmodo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var m = btn.getAttribute('data-labmodo');
        document.querySelectorAll('.btn-sd-labmodo').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        var pExp = byId('painel-sd-explorar');
        var pDes = byId('painel-sd-desafio');
        if (pExp) pExp.style.display = (m === 'explorar') ? 'block' : 'none';
        if (pDes) pDes.style.display = (m === 'desafio') ? 'block' : 'none';
        if (m === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'sd-desafio-box',
            top5ContainerId: 'sd-top5-box',
            idAtividade: 'lab-mod-57-58-soma-diferenca',
            titulo: 'Desafio: Produto da Soma pela Diferença',
            tituloTop5: 'Desafio Soma pela Diferença (Mód. 57–58)',
            banco: BANCO_SD,
            tema: 'claro'
          });
        }
      });
    });

    btnsAtalho.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btnsAtalho.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        estado.a = parseFloat(btn.getAttribute('data-a') || '7');
        estado.b = parseFloat(btn.getAttribute('data-b') || '3');
        if (rngA) rngA.value = String(estado.a);
        if (rngB) rngB.value = String(estado.b);
        render();
      });
    });

    render();
    window.CMAT_LAB_SD = { BANCO_SD: BANCO_SD };
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
