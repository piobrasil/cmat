/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Testador da Desigualdade Triangular
   Livro 3 • Grupo 3 • Capítulo 8 • Módulos 53 e 54 (Existência de um triângulo)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Pela condição de existência de um triângulo, a medida de cada lado deve ser sempre:',
        opcoes: ['Menor que a soma das medidas dos outros dois', 'Maior que a soma dos outros dois', 'Igual à soma dos outros dois', 'Sempre um número par'],
        correta: 0,
        explicacao: 'Em todo triângulo, a < b + c, b < a + c e c < a + b.'
      },
      {
        enunciado: 'Qual trio de segmentos <strong>NÃO</strong> pode formar um triângulo?',
        opcoes: ['3 cm, 4 cm e 8 cm', '4 cm, 5 cm e 6 cm', '5 cm, 5 cm e 5 cm', '6 cm, 8 cm e 10 cm'],
        correta: 0,
        explicacao: '3 + 4 = 7 < 8: os dois lados menores juntos não alcançam o lado maior!'
      },
      {
        enunciado: 'Com três varetas medindo <strong>4 cm, 6 cm e 10 cm</strong>, é possível fechar um triângulo?',
        opcoes: ['Não, pois 4 + 6 = 10 (elas ficam alinhadas)', 'Sim, forma um triângulo retângulo', 'Sim, forma um triângulo obtusângulo', 'Sim, forma um triângulo isósceles'],
        correta: 0,
        explicacao: 'A soma precisa ser ESTRITAMENTE maior (> 10), não igual.'
      },
      {
        enunciado: 'Qual conjunto de medidas forma um triângulo válido?',
        opcoes: ['5 cm, 7 cm e 9 cm', '2 cm, 3 cm e 6 cm', '1 cm, 4 cm e 5 cm', '3 cm, 3 cm e 7 cm'],
        correta: 0,
        explicacao: '5 + 7 = 12 > 9 (a soma dos dois menores supera o maior lado!).'
      },
      {
        enunciado: 'Um triângulo tem lados medindo <strong>8 cm</strong> e <strong>11 cm</strong>. Qual das medidas abaixo <strong>PODE</strong> ser o terceiro lado?',
        opcoes: ['2 cm', '3 cm', '10 cm', '19 cm'],
        correta: 2,
        explicacao: 'Pela desigualdade triangular, 11 − 8 < x < 11 + 8 ⇒ 3 < x < 19. Apenas 10 cm está nesse intervalo.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Dois lados de um triângulo medem <strong>5 cm</strong> e <strong>9 cm</strong>. Entre quais valores deve estar o terceiro lado <strong>x</strong>?',
        opcoes: ['4 cm < x < 14 cm', '5 cm < x < 9 cm', '0 < x < 14 cm', '4 cm ≤ x ≤ 14 cm'],
        correta: 0,
        explicacao: '|9 − 5| < x < 9 + 5 ⇒ 4 < x < 14.'
      },
      {
        enunciado: 'Qual é o <strong>maior valor inteiro</strong> possível para o terceiro lado de um triângulo cujos outros dois lados medem <strong>6 cm e 8 cm</strong>?',
        opcoes: ['13 cm', '14 cm', '15 cm', '12 cm'],
        correta: 0,
        explicacao: 'x < 6 + 8 = 14 ⇒ o maior inteiro é 13 cm.'
      },
      {
        enunciado: 'Qual é o <strong>menor valor inteiro</strong> possível para o terceiro lado de um triângulo com lados <strong>7 cm e 12 cm</strong>?',
        opcoes: ['6 cm', '5 cm', '4 cm', '7 cm'],
        correta: 0,
        explicacao: 'x > 12 − 7 = 5 ⇒ o menor inteiro é 6 cm.'
      },
      {
        enunciado: 'Um triângulo isósceles tem dois lados medindo <strong>4 cm</strong> e <strong>9 cm</strong>. Quanto mede o terceiro lado?',
        opcoes: ['9 cm', '4 cm', '5 cm', '13 cm'],
        correta: 0,
        explicacao: 'Não pode ser 4 cm (pois 4 + 4 = 8 < 9); portanto o terceiro lado é obrigatoriamente 9 cm.'
      },
      {
        enunciado: 'Três segmentos medem <strong>x</strong>, <strong>x + 2</strong> e <strong>10 cm</strong>. Se o maior lado é <strong>10 cm</strong>, qual deve ser a condição mínima para x?',
        opcoes: ['x > 2 cm', 'x > 4 cm', 'x > 5 cm', 'x > 8 cm'],
        correta: 1,
        explicacao: 'A soma dos dois menores deve superar o maior: x + (x + 2) > 10 ⇒ 2x > 8 ⇒ x > 4 cm.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Quantos valores <strong>inteiros</strong> existem para o terceiro lado x de um triângulo com lados <strong>4 cm</strong> e <strong>7 cm</strong>?',
        opcoes: ['7 valores (4, 5, 6, 7, 8, 9, 10)', '8 valores', '6 valores', '11 valores'],
        correta: 0,
        explicacao: '3 < x < 11 ⇒ inteiros possíveis: 4, 5, 6, 7, 8, 9 e 10 (total de 7 valores).'
      },
      {
        enunciado: 'Qual é o perímetro máximo (inteiro) de um triângulo que possui dois lados medindo <strong>5 cm</strong> e <strong>8 cm</strong>?',
        opcoes: ['25 cm', '26 cm', '24 cm', '21 cm'],
        correta: 0,
        explicacao: 'x < 5 + 8 = 13 ⇒ maior x inteiro é 12 cm. Perímetro = 5 + 8 + 12 = 25 cm.'
      },
      {
        enunciado: 'Um triângulo tem dois lados medindo <strong>10 cm</strong> e <strong>14 cm</strong>. Qual é o <strong>menor perímetro inteiro</strong> possível para esse triângulo?',
        opcoes: ['28 cm', '30 cm', '29 cm', '34 cm'],
        correta: 2,
        explicacao: 'x > 14 − 10 = 4 ⇒ menor inteiro é x = 5 cm. Perímetro mínimo = 10 + 14 + 5 = 29 cm.'
      },
      {
        enunciado: 'Quantos triângulos diferentes de <strong>lados inteiros</strong> têm dois lados medindo <strong>6 cm</strong> e <strong>6 cm</strong>?',
        opcoes: ['10 triângulos', '12 triângulos', '6 triângulos', '11 triângulos'],
        correta: 3,
        explicacao: '|6 − 6| < x < 6 + 6 ⇒ 0 < x < 12. Os valores inteiros são 1, 2, 3, ..., 11 (total de 11 triângulos).'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-exist');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-ex-a');
    var rngB = document.getElementById('rng-ex-b');
    var rngC = document.getElementById('rng-ex-c');
    var valA = document.getElementById('val-ex-a');
    var valB = document.getElementById('val-ex-b');
    var valC = document.getElementById('val-ex-c');
    var elStatus = document.getElementById('ex-status');
    var elDesig = document.getElementById('ex-desig');
    var camada = document.getElementById('camada-ex-dinamica');

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      var c = parseInt(rngC.value, 10);
      valA.textContent = a + ' cm';
      valB.textContent = b + ' cm';
      valC.textContent = c + ' cm';

      var ok = (a < b + c) && (b < a + c) && (c < a + b);
      elStatus.innerHTML = ok
        ? '<strong style="color:#16a34a;">✓ TRIÂNGULO EXISTE!</strong> Todas as desigualdades são satisfeitas.'
        : '<strong style="color:#dc2626;">✕ NÃO FECHA TRIÂNGULO!</strong> A soma de dois lados não supera o terceiro.';
      elDesig.innerHTML = 'Intervalo para a: <strong>' + Math.abs(b - c) + ' &lt; a &lt; ' + (b + c) + '</strong> (atual: a = ' + a + ')';

      var h = '';
      var esc = 24;
      var basePx = a * esc;
      var xA = 220 - basePx / 2, xB = 220 + basePx / 2, yBase = 225;

      h += '<line x1="' + xA + '" y1="' + yBase + '" x2="' + xB + '" y2="' + yBase + '" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
      h += '<text x="220" y="' + (yBase + 22) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">a = ' + a + ' cm</text>';

      if (ok) {
        var r1 = b * esc, r2 = c * esc;
        var xOff = (basePx * basePx + r1 * r1 - r2 * r2) / (2 * basePx);
        var yOff = Math.sqrt(Math.max(0, r1 * r1 - xOff * xOff));
        var cx = xA + xOff, cy = yBase - yOff;
        if (cy < 35) cy = 35;

        h += '<polygon points="' + xA + ',' + yBase + ' ' + xB + ',' + yBase + ' ' + cx.toFixed(1) + ',' + cy.toFixed(1) + '" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
        h += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5" fill="#16a34a"/>';
        h += '<text x="' + ((xA + cx) / 2 - 16).toFixed(1) + '" y="' + ((yBase + cy) / 2).toFixed(1) + '" font-size="12" font-weight="800" fill="#2563eb">b = ' + b + '</text>';
        h += '<text x="' + ((xB + cx) / 2 + 8).toFixed(1) + '" y="' + ((yBase + cy) / 2).toFixed(1) + '" font-size="12" font-weight="800" fill="#7c3aed">c = ' + c + '</text>';
      } else {
        // Mostrar varetas b e c caídas sem se encontrar (ou passando reto)
        var bPx = b * esc, cPx = c * esc;
        h += '<line x1="' + xA + '" y1="' + yBase + '" x2="' + (xA + bPx * 0.92).toFixed(1) + '" y2="' + (yBase - bPx * 0.35).toFixed(1) + '" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>';
        h += '<line x1="' + xB + '" y1="' + yBase + '" x2="' + (xB - cPx * 0.92).toFixed(1) + '" y2="' + (yBase - cPx * 0.35).toFixed(1) + '" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>';
        h += '<rect x="85" y="42" width="270" height="44" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>';
        h += '<text x="220" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">As varetas não conseguem fechar!</text>';
      }

      camada.innerHTML = h;
    }

    [rngA, rngB, rngC].forEach(function (el) { el.addEventListener('input', desenhar); });

    var btnsModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    btnsModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        btnsModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pExp.style.display = (modo === 'explorar') ? 'block' : 'none';
        pDes.style.display = (modo === 'desafio') ? 'block' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l03-mod-53-54',
            titulo: 'Desafio: Existência de um Triângulo',
            banco: BANCO
          });
        }
      });
    });

    desenhar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
