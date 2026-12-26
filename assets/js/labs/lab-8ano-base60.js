/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Calculadora & Conversor em Base 60
   Livro 3 • Grupo 3 • Capítulo 7 • Módulos 39 e 40 (Tempo e grau – Base 60)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Na base sexagesimal (base 60), <strong>1 grau (1°)</strong> equivale a quantos minutos de arco?',
        opcoes: ['60 minutos (60\')', '100 minutos', '360 minutos', '30 minutos'],
        correta: 0,
        explicacao: '1° = 60\' e 1\' = 60", assim como 1 h = 60 min e 1 min = 60 s.'
      },
      {
        enunciado: 'Quantos segundos existem em <strong>1 grau (1°)</strong>?',
        opcoes: ['3 600"', '600"', '120"', '60"'],
        correta: 0,
        explicacao: '1° = 60\' = 60 · 60" = 3 600".'
      },
      {
        enunciado: 'Converta <strong>2,5 horas</strong> para horas e minutos:',
        opcoes: ['2 h 30 min', '2 h 50 min', '2 h 05 min', '2 h 25 min'],
        correta: 0,
        explicacao: '0,5 h = 0,5 · 60 min = 30 min ⇒ 2 h 30 min.'
      },
      {
        enunciado: 'Quanto vale a soma <strong>20° 40\' + 15° 35\'</strong> na forma simplificada?',
        opcoes: ['36° 15\'', '35° 75\'', '35° 15\'', '36° 25\''],
        correta: 0,
        explicacao: '35° 75\' = 35° + 1° 15\' = 36° 15\'.'
      },
      {
        enunciado: 'Converta <strong>90"</strong> (90 segundos de arco) para minutos e segundos:',
        opcoes: ['1\' 50"', '1\' 30"', '0\' 90"', '2\' 30"'],
        correta: 1,
        explicacao: 'Como 1\' = 60", temos 90" = 60" + 30" = 1\' 30".'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é o complemento de <strong>34° 20\'</strong> (lembrando que 90° = 89° 60\')?',
        opcoes: ['55° 40\'', '56° 40\'', '55° 80\'', '65° 40\''],
        correta: 0,
        explicacao: '89° 60\' − 34° 20\' = 55° 40\'.'
      },
      {
        enunciado: 'Quanto vale <strong>1,25°</strong> escrito em graus e minutos?',
        opcoes: ['1° 15\'', '1° 25\'', '1° 30\'', '1° 45\''],
        correta: 0,
        explicacao: '0,25 · 60\' = 15\' ⇒ 1° 15\'.'
      },
      {
        enunciado: 'Calcule a metade do ângulo <strong>45°</strong> em graus e minutos:',
        opcoes: ['22° 30\'', '22° 50\'', '22° 15\'', '23° 30\''],
        correta: 0,
        explicacao: '45° ÷ 2 = 22,5° = 22° 30\'.'
      },
      {
        enunciado: 'Um filme tem duração de <strong>135 minutos</strong>. Em horas e minutos, isso equivale a:',
        opcoes: ['2 h 15 min', '1 h 35 min', '2 h 35 min', '2 h 25 min'],
        correta: 0,
        explicacao: '135 = 2 · 60 + 15 ⇒ 2 h 15 min.'
      },
      {
        enunciado: 'Calcule a diferença <strong>50° 15\' − 28° 40\'</strong>:',
        opcoes: ['22° 25\'', '22° 35\'', '21° 35\'', '21° 25\''],
        correta: 2,
        explicacao: 'Emprestamos 1° (= 60\'): 49° 75\' − 28° 40\' = 21° 35\'.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Qual é o suplemento de <strong>112° 45\' 20"</strong>?',
        opcoes: ['67° 14\' 40"', '68° 14\' 40"', '67° 15\' 40"', '67° 55\' 80"'],
        correta: 0,
        explicacao: '180° = 179° 59\' 60". Subtraindo 112° 45\' 20": 67° 14\' 40".'
      },
      {
        enunciado: 'Calcule <strong>3 · (18° 25\')</strong> na forma simplificada:',
        opcoes: ['55° 15\'', '54° 75\'', '55° 25\'', '56° 15\''],
        correta: 0,
        explicacao: '54° 75\' = 54° + 1° 15\' = 55° 15\'.'
      },
      {
        enunciado: 'Calcule a metade (bissetriz) de <strong>75° 30\'</strong> em graus e minutos:',
        opcoes: ['37° 15\'', '37° 45\'', '38° 15\'', '37° 30\''],
        correta: 1,
        explicacao: '75° 30\' = 74° 90\'. Dividindo por 2: 37° 45\'.'
      },
      {
        enunciado: 'Um atleta completou 3 voltas com tempos de <strong>1 min 48 s</strong>, <strong>1 min 52 s</strong> e <strong>1 min 40 s</strong>. Qual foi o tempo total?',
        opcoes: ['4 min 40 s', '5 min 40 s', '5 min 20 s', '6 min 20 s'],
        correta: 2,
        explicacao: 'Minutos: 1 + 1 + 1 = 3 min. Segundos: 48 + 52 + 40 = 140 s = 2 min 20 s. Total: 5 min 20 s.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-b60');
    if (!svg) return;
    iniciado = true;

    var rngG1 = document.getElementById('rng-b60-g1');
    var rngM1 = document.getElementById('rng-b60-m1');
    var rngG2 = document.getElementById('rng-b60-g2');
    var rngM2 = document.getElementById('rng-b60-m2');
    var elBruto = document.getElementById('b60-bruto');
    var elSimpl = document.getElementById('b60-simpl');
    var elDec = document.getElementById('b60-dec');
    var camada = document.getElementById('camada-b60-dinamica');

    function desenhar() {
      var g1 = parseInt(rngG1.value, 10), m1 = parseInt(rngM1.value, 10);
      var g2 = parseInt(rngG2.value, 10), m2 = parseInt(rngM2.value, 10);

      var gBruto = g1 + g2, mBruto = m1 + m2;
      var vaiUm = Math.floor(mBruto / 60);
      var gFinal = gBruto + vaiUm, mFinal = mBruto % 60;
      var decFinal = (gFinal + mFinal / 60).toFixed(2).replace('.', ',');

      elBruto.innerHTML = '<strong>Soma direta:</strong> ' + gBruto + '° ' + mBruto + '\'';
      elSimpl.innerHTML = '<strong>Forma reduzida (Base 60):</strong> <strong style="color:#16a34a;">' + gFinal + '° ' + mFinal + '\'</strong>' + (vaiUm ? ' <em>(trocou 60\' por +1°!)</em>' : '');
      elDec.innerHTML = '<strong>Equivalente decimal:</strong> ' + decFinal + '°';

      var h = '';
      h += '<rect x="18" y="16" width="404" height="262" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">SOMA EM BASE SEXAGESIMAL (60\' = 1°)</text>';

      h += '<text x="150" y="84" text-anchor="middle" font-size="20" font-weight="800" fill="#1d4ed8">' + g1 + '°</text>';
      h += '<text x="275" y="84" text-anchor="middle" font-size="20" font-weight="800" fill="#6d28d9">' + m1 + '\'</text>';
      h += '<text x="86" y="122" font-size="20" font-weight="800" fill="#16a34a">+</text>';
      h += '<text x="150" y="122" text-anchor="middle" font-size="20" font-weight="800" fill="#1d4ed8">' + g2 + '°</text>';
      h += '<text x="275" y="122" text-anchor="middle" font-size="20" font-weight="800" fill="#6d28d9">' + m2 + '\'</text>';

      h += '<line x1="76" y1="138" x2="354" y2="138" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<text x="150" y="170" text-anchor="middle" font-size="19" font-weight="800" fill="#334155">' + gBruto + '°</text>';
      h += '<text x="275" y="170" text-anchor="middle" font-size="19" font-weight="800" fill="' + (vaiUm ? '#dc2626' : '#334155') + '">' + mBruto + '\'' + (vaiUm ? ' (≥60!)' : '') + '</text>';

      if (vaiUm) {
        h += '<path d="M 260 182 Q 210 206 162 182" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>';
        h += '<text x="210" y="205" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">−60\' → +1°</text>';
      }

      h += '<rect x="74" y="218" width="292" height="44" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="246" text-anchor="middle" font-size="18" font-weight="800" fill="#14532d">Resultado: ' + gFinal + '° ' + mFinal + '\'</text>';

      camada.innerHTML = h;
    }

    [rngG1, rngM1, rngG2, rngM2].forEach(function (el) { el.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l03-mod-39-40',
            titulo: 'Desafio: Base 60 (Graus e Tempo)',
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
