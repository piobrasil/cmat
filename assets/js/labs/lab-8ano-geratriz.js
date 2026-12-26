/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Fábrica de Frações Geratrizes
   Livro 1 • Grupo 1 • Capítulo 2 • Módulos 4 e 5 (Geratriz da dízima)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function mdc(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Qual é a fração geratriz irredutível da dízima <strong>0,777...</strong>?',
        opcoes: ['7/9', '7/10', '7/90', '7/99'],
        correta: 0,
        explicacao: 'Dízima simples com 1 algarismo no período: numerador 7, denominador 9 → 7/9.'
      },
      {
        enunciado: 'Qual é a fração geratriz irredutível de <strong>0,333...</strong>?',
        opcoes: ['1/3', '3/10', '1/9', '3/99'],
        correta: 0,
        explicacao: '0,333... = 3/9 = 1/3.'
      },
      {
        enunciado: 'Qual é a fração geratriz de <strong>0,171717...</strong>?',
        opcoes: ['17/99', '17/90', '17/100', '17/9'],
        correta: 0,
        explicacao: 'Período de 2 algarismos (17) → dois noves no denominador: 17/99.'
      },
      {
        enunciado: 'A fração geratriz de <strong>0,666...</strong> na forma irredutível é:',
        opcoes: ['2/3', '6/10', '3/5', '6/99'],
        correta: 0,
        explicacao: '6/9 simplificado por 3 resulta em 2/3.'
      },
      {
        enunciado: 'Qual é a fração geratriz de <strong>0,444...</strong>?',
        opcoes: ['4/10', '4/9', '4/90', '2/5'],
        correta: 1,
        explicacao: 'Dízima simples com 1 algarismo no período (4): numerador 4 e denominador 9 → 4/9.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é a fração geratriz irredutível de <strong>1,222...</strong>?',
        opcoes: ['11/9', '12/9', '12/10', '13/9'],
        correta: 0,
        explicacao: '(12 − 1) / 9 = 11/9.'
      },
      {
        enunciado: 'Qual é a fração geratriz irredutível da dízima composta <strong>0,2333...</strong>?',
        opcoes: ['7/30', '23/90', '21/99', '23/99'],
        correta: 0,
        explicacao: '(23 − 2) / 90 = 21/90 = 7/30.'
      },
      {
        enunciado: 'Qual é o valor de <strong>0,999...</strong>?',
        opcoes: ['1', '9/10', '99/100', 'Não existe fração'],
        correta: 0,
        explicacao: 'Pela regra da geratriz: 9/9 = 1. De fato, 0,999... é exatamente igual a 1.'
      },
      {
        enunciado: 'Qual é a fração geratriz de <strong>0,1444...</strong>?',
        opcoes: ['13/90', '14/90', '13/99', '14/99'],
        correta: 0,
        explicacao: '(14 − 1) / 90 = 13/90.'
      },
      {
        enunciado: 'Qual é a fração geratriz irredutível de <strong>1,363636...</strong>?',
        opcoes: ['136/99', '13/9', '15/11', '34/25'],
        correta: 2,
        explicacao: '(136 − 1) / 99 = 135/99. Simplificando por 9, obtemos 15/11.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Quanto vale a soma <strong>0,333... + 0,1666...</strong>?',
        opcoes: ['1/2', '1/3', '5/9', '7/18'],
        correta: 0,
        explicacao: '0,333... = 1/3 e 0,1666... = 15/90 = 1/6. Logo, 1/3 + 1/6 = 3/6 = 1/2.'
      },
      {
        enunciado: 'A fração geratriz irredutível de <strong>2,1555...</strong> é:',
        opcoes: ['97/45', '215/90', '194/99', '43/20'],
        correta: 0,
        explicacao: '(215 − 21) / 90 = 194/90 = 97/45.'
      },
      {
        enunciado: 'Quanto vale o produto <strong>0,666... · 0,454545...</strong> na forma de fração irredutível?',
        opcoes: ['3/11', '10/33', '5/33', '7/33'],
        correta: 1,
        explicacao: '0,666... = 6/9 = 2/3 e 0,454545... = 45/99 = 5/11. Multiplicando: (2/3) · (5/11) = 10/33.'
      },
      {
        enunciado: 'Qual é a fração geratriz irredutível de <strong>0,08333...</strong>?',
        opcoes: ['8/90', '1/11', '7/90', '1/12'],
        correta: 3,
        explicacao: '(83 − 8) / 900 = 75/900. Simplificando por 75, obtemos 1/12.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-geratriz');
    if (!svg) return;
    iniciado = true;

    var selInt = document.getElementById('sel-ger-int');
    var selAnt = document.getElementById('sel-ger-ant');
    var selPer = document.getElementById('sel-ger-per');
    var elDiz = document.getElementById('ger-dizima');
    var elAlg = document.getElementById('ger-algebrico');
    var elPra = document.getElementById('ger-pratico');
    var camada = document.getElementById('camada-ger-dinamica');

    function atualizar() {
      var inteiro = selInt.value;
      var ant = selAnt.value;
      var per = selPer.value;

      var kAnt = ant.length;
      var kPer = per.length;
      var potAnt = Math.pow(10, kAnt);
      var potTot = Math.pow(10, kAnt + kPer);

      var numCompleto = parseInt(inteiro + ant + per, 10);
      var numSemPer = parseInt(inteiro + ant, 10);
      var numerador = numCompleto - numSemPer;
      var denominador = potTot - potAnt;
      var g = mdc(numerador, denominador);
      var numIrr = numerador / g;
      var denIrr = denominador / g;

      var strDiz = inteiro + ',' + ant + per + per + '...';
      elDiz.innerHTML = 'x = ' + inteiro + ',' + ant + '<span style="text-decoration:overline; color:#7c3aed; font-weight:800;">' + per + '</span>';

      elAlg.innerHTML =
        potTot + 'x − ' + potAnt + 'x = ' + numCompleto + ' − ' + numSemPer +
        ' ⇒ ' + denominador + 'x = ' + numerador +
        ' ⇒ x = <span class="frac"><span class="num">' + numIrr + '</span><span class="den">' + denIrr + '</span></span>';

      elPra.innerHTML =
        '<span class="frac"><span class="num">' + numCompleto + ' − ' + numSemPer + '</span><span class="den">' + denominador + '</span></span>' +
        ' = <span class="frac"><span class="num">' + numerador + '</span><span class="den">' + denominador + '</span></span>' +
        (g > 1 ? (' = <span class="frac"><span class="num">' + numIrr + '</span><span class="den">' + denIrr + '</span></span>') : '');

      var h = '';
      h += '<rect x="24" y="20" width="392" height="260" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>';
      h += '<text x="220" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#475569">' + (kAnt > 0 ? 'DÍZIMA PERIÓDICA COMPOSTA' : 'DÍZIMA PERIÓDICA SIMPLES') + '</text>';
      h += '<text x="220" y="92" text-anchor="middle" font-size="26" font-weight="800" fill="#7c3aed">' + strDiz + '</text>';

      // Passo intermediário
      h += '<rect x="46" y="114" width="348" height="46" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>';
      h += '<text x="220" y="142" text-anchor="middle" font-size="15" font-weight="700" fill="#1e40af">(' + numCompleto + ' − ' + numSemPer + ') ÷ ' + denominador + ' = ' + numerador + ' / ' + denominador + '</text>';

      // Resultado irredutível
      h += '<rect x="115" y="180" width="210" height="80" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">FRAÇÃO GERATRIZ IRREDUTÍVEL</text>';
      h += '<text x="220" y="242" text-anchor="middle" font-size="28" font-weight="800" fill="#14532d">' + numIrr + ' / ' + denIrr + '</text>';

      camada.innerHTML = h;
    }

    selInt.addEventListener('change', atualizar);
    selAnt.addEventListener('change', atualizar);
    selPer.addEventListener('change', atualizar);

    document.querySelectorAll('.btn-atalho-ger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selInt.value = btn.getAttribute('data-i');
        selAnt.value = btn.getAttribute('data-a');
        selPer.value = btn.getAttribute('data-p');
        atualizar();
      });
    });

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
            idAtividade: 'lab-8ef-l01-mod-04-05',
            titulo: 'Desafio: Fração Geratriz',
            banco: BANCO
          });
        }
      });
    });

    atualizar();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  document.addEventListener('cmat:tabchange', function (ev) {
    if (ev.detail && ev.detail.aba === 'lab') iniciar();
  });
})();
