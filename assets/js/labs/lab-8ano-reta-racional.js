/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Reta Racional, Módulo e Simétricos
   Livro 1 • Grupo 1 • Capítulo 2 • Módulo 6 (Representação geométrica de ℚ)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Qual é o módulo (valor absoluto) do número racional <strong>−3,5</strong>?',
        opcoes: ['3,5', '−3,5', '0,35', '7'],
        correta: 0,
        explicacao: 'O módulo |−3,5| representa a distância até a origem 0, sendo sempre não negativo: 3,5.'
      },
      {
        enunciado: 'Qual é o número oposto (simétrico) de <strong>−5/4</strong>?',
        opcoes: ['+5/4', '−4/5', '+4/5', '−5/4'],
        correta: 0,
        explicacao: 'Números opostos têm o mesmo módulo e sinais contrários: o oposto de −5/4 é +5/4.'
      },
      {
        enunciado: 'Na reta numérica, qual dos números abaixo está localizado <strong>mais à direita</strong>?',
        opcoes: ['−0,2', '−1,5', '−3,8', '−2'],
        correta: 0,
        explicacao: 'Entre negativos, o maior (mais à direita) é o que está mais próximo de zero: −0,2.'
      },
      {
        enunciado: 'A soma de um número racional qualquer com o seu <strong>oposto</strong> é sempre igual a:',
        opcoes: ['0', '1', '−1', 'Ao dobro do número'],
        correta: 0,
        explicacao: 'Para todo x ∈ ℚ, x + (−x) = 0.'
      },
      {
        enunciado: 'Entre os números <strong>−4,2</strong>, <strong>0,5</strong>, <strong>−1,8</strong> e <strong>−0,7</strong>, qual possui o <strong>maior módulo</strong>?',
        opcoes: ['0,5', '−1,8', '−4,2', '−0,7'],
        correta: 2,
        explicacao: '|−4,2| = 4,2, que é a maior distância até a origem entre os quatro números.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Entre quais dois números inteiros consecutivos localiza-se a fração <strong>−7/3</strong>?',
        opcoes: ['Entre −3 e −2', 'Entre −2 e −1', 'Entre 2 e 3', 'Entre −4 e −3'],
        correta: 0,
        explicacao: '−7/3 = −2,333..., portanto fica entre −3 e −2.'
      },
      {
        enunciado: 'Qual é a distância na reta numérica entre os pontos <strong>A(−2,5)</strong> e <strong>B(+1,5)</strong>?',
        opcoes: ['4 unidades', '1 unidade', '3 unidades', '−4 unidades'],
        correta: 0,
        explicacao: 'Distância = |1,5 − (−2,5)| = |4| = 4 unidades.'
      },
      {
        enunciado: 'Se <strong>|x| = 2,4</strong>, quais são os possíveis valores de x?',
        opcoes: ['−2,4 ou +2,4', 'Apenas +2,4', 'Apenas −2,4', '0 ou 2,4'],
        correta: 0,
        explicacao: 'Dois pontos opostos na reta estão à distância 2,4 da origem: −2,4 e +2,4.'
      },
      {
        enunciado: 'Qual comparação é <strong>verdadeira</strong>?',
        opcoes: ['−3/4 > −5/4', '−1/2 < −3/2', '|−4| < |−2|', '−0,8 > −0,3'],
        correta: 0,
        explicacao: '−3/4 = −0,75 está à direita de −5/4 = −1,25; logo −3/4 > −5/4.'
      },
      {
        enunciado: 'Qual é o valor da expressão <strong>|−6| − |−2,5| + |+1,5|</strong>?',
        opcoes: ['2', '5', '10', '−2'],
        correta: 1,
        explicacao: '|−6| = 6, |−2,5| = 2,5 e |+1,5| = 1,5. Logo 6 − 2,5 + 1,5 = 5.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Qual é o ponto médio na reta numérica entre <strong>−1,5</strong> e <strong>+3,5</strong>?',
        opcoes: ['+1', '+2', '+0,5', '−1'],
        correta: 0,
        explicacao: 'Ponto médio = (−1,5 + 3,5) ÷ 2 = 2 ÷ 2 = +1.'
      },
      {
        enunciado: 'Se <strong>a</strong> é negativo e <strong>b</strong> é positivo com <strong>|a| > |b|</strong>, então a soma <strong>a + b</strong> é:',
        opcoes: ['Negativa', 'Positiva', 'Igual a zero', 'Sempre inteira'],
        correta: 0,
        explicacao: 'Como o número negativo tem módulo maior, prevalece o sinal negativo na soma.'
      },
      {
        enunciado: 'Dois pontos <strong>A</strong> e <strong>B</strong> são simétricos em relação à origem e a distância entre eles é <strong>9 unidades</strong>. Quais são suas coordenadas?',
        opcoes: ['−9 e +9', '−3 e +3', '−4,5 e +4,5', '0 e +9'],
        correta: 2,
        explicacao: 'A distância entre −x e +x é 2|x|. Logo 2|x| = 9 ⇒ |x| = 4,5 ⇒ os pontos são −4,5 e +4,5.'
      },
      {
        enunciado: 'Qual é o ponto que fica exatamente a meio caminho entre <strong>−5/4</strong> e <strong>+3/4</strong> na reta numérica?',
        opcoes: ['−1/2', '−1/4', '+1/4', '−1'],
        correta: 1,
        explicacao: 'Ponto médio = (−5/4 + 3/4) ÷ 2 = (−2/4) ÷ 2 = (−1/2) ÷ 2 = −1/4.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-reta');
    if (!svg) return;
    iniciado = true;

    var rngVal = document.getElementById('rng-reta-val');
    var valTxt = document.getElementById('val-reta-x');
    var elMod = document.getElementById('reta-modulo');
    var elOpo = document.getElementById('reta-oposto');
    var elDist = document.getElementById('reta-dist');
    var camada = document.getElementById('camada-reta-dinamica');

    function xParaPx(v) {
      return 220 + v * 44; // -4 a +4 → 44 a 396
    }

    function atualizar() {
      var x = parseFloat(rngVal.value);
      var mod = Math.abs(x);
      var opo = -x;
      var fmt = function (n) {
        if (Math.abs(n) < 0.001) return '0';
        return (n > 0 ? '+' : '−') + Math.abs(n).toFixed(2).replace('.', ',').replace(',00', '').replace(/,(\d)0$/, ',$1');
      };

      valTxt.textContent = fmt(x);
      elMod.innerHTML = '<strong>Módulo:</strong> |' + fmt(x) + '| = ' + mod.toFixed(2).replace('.', ',').replace(',00', '').replace(/,(\d)0$/, ',$1');
      elOpo.innerHTML = '<strong>Simétrico (oposto):</strong> ' + fmt(opo);
      elDist.innerHTML = '<strong>Distância entre x e −x:</strong> ' + (2 * mod).toFixed(2).replace('.', ',').replace(',00', '').replace(/,(\d)0$/, ',$1') + ' u';

      var yEixo = 175;
      var h = '';

      // Malha quadriculada fina
      for (var gx = 44; gx <= 396; gx += 22) {
        h += '<line x1="' + gx + '" y1="30" x2="' + gx + '" y2="270" stroke="#e2e8f0" stroke-width="0.9"/>';
      }
      for (var gy = 40; gy <= 260; gy += 22) {
        h += '<line x1="30" y1="' + gy + '" x2="410" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.9"/>';
      }

      // Eixo principal
      h += '<line x1="28" y1="' + yEixo + '" x2="412" y2="' + yEixo + '" stroke="#0f172a" stroke-width="2.5"/>';
      h += '<polygon points="415,' + yEixo + ' 405,' + (yEixo - 5) + ' 405,' + (yEixo + 5) + '" fill="#0f172a"/>';
      h += '<polygon points="25,' + yEixo + ' 35,' + (yEixo - 5) + ' 35,' + (yEixo + 5) + '" fill="#0f172a"/>';

      // Ticks e rótulos -4 a +4
      for (var t = -4; t <= 4; t++) {
        var px = xParaPx(t);
        h += '<line x1="' + px + '" y1="' + (yEixo - 7) + '" x2="' + px + '" y2="' + (yEixo + 7) + '" stroke="#0f172a" stroke-width="' + (t === 0 ? '2.5' : '1.6') + '"/>';
        h += '<text x="' + px + '" y="' + (yEixo + 24) + '" text-anchor="middle" font-size="12" font-weight="' + (t === 0 ? '800' : '600') + '" fill="' + (t === 0 ? '#0f172a' : '#475569') + '">' + (t > 0 ? '+' + t : String(t).replace('-', '−')) + '</text>';
      }

      var pxX = xParaPx(x);
      var pxOpo = xParaPx(opo);
      var px0 = xParaPx(0);

      // Arco de distância |x| (origem até x)
      if (mod > 0.01) {
        var midX = (px0 + pxX) / 2;
        var alturaArco = 48 + mod * 10;
        h += '<path d="M ' + px0 + ' ' + yEixo + ' Q ' + midX + ' ' + (yEixo - alturaArco) + ' ' + pxX + ' ' + yEixo + '" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="5 3"/>';
        h += '<text x="' + midX + '" y="' + (yEixo - alturaArco * 0.56 - 6) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">|x| = ' + mod.toFixed(2).replace('.', ',').replace(',00', '').replace(/,(\d)0$/, ',$1') + '</text>';

        // Arco do simétrico
        var midO = (px0 + pxOpo) / 2;
        h += '<path d="M ' + px0 + ' ' + yEixo + ' Q ' + midO + ' ' + (yEixo + alturaArco) + ' ' + pxOpo + ' ' + yEixo + '" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 4" opacity="0.8"/>';
      }

      // Ponto simétrico
      h += '<circle cx="' + pxOpo + '" cy="' + yEixo + '" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2.6"/>';
      h += '<text x="' + pxOpo + '" y="' + (yEixo - 14) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">−x (' + fmt(opo) + ')</text>';

      // Ponto x
      h += '<circle cx="' + pxX + '" cy="' + yEixo + '" r="7" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>';
      h += '<rect x="' + (pxX - 34) + '" y="44" width="68" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>';
      h += '<text x="' + pxX + '" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">x = ' + fmt(x) + '</text>';
      h += '<line x1="' + pxX + '" y1="68" x2="' + pxX + '" y2="' + (yEixo - 8) + '" stroke="#93c5fd" stroke-width="1.2" stroke-dasharray="3 3"/>';

      camada.innerHTML = h;
    }

    rngVal.addEventListener('input', atualizar);

    document.querySelectorAll('.btn-atalho-reta').forEach(function (btn) {
      btn.addEventListener('click', function () {
        rngVal.value = btn.getAttribute('data-v');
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
            idAtividade: 'lab-8ef-l01-mod-06',
            titulo: 'Desafio: Reta Racional e Módulo',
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
