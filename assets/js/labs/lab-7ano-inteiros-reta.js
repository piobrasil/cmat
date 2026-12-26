/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Reta Numérica dos Inteiros (ℤ)
   Livro 1 • O ser humano e o mundo • Matemática • Cap. 1 (Mód. 1–5)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Um termômetro marca <strong>−4 °C</strong> pela manhã e sobe <strong>7 °C</strong> à tarde. Qual é a nova temperatura?', opcoes: ['+3 °C', '−11 °C', '+11 °C', '−3 °C'], correta: 0, explicacao: '−4 + 7 = +3 °C.' },
      { enunciado: 'Qual é o número <strong>oposto (simétrico)</strong> de <strong>−18</strong>?', opcoes: ['+18', '−18', '0', '<span class="frac"><span class="num">1</span><span class="den">18</span></span>'], correta: 0, explicacao: 'O oposto de −18 está à mesma distância do zero, do lado positivo: +18.' },
      { enunciado: 'Quanto vale o <strong>valor absoluto (módulo)</strong> |−27|?', opcoes: ['27', '−27', '0', '72'], correta: 0, explicacao: 'O módulo mede a distância até a origem (0), sempre não negativo: |−27| = 27.' },
      { enunciado: 'Qual das comparações abaixo é <strong>verdadeira</strong>?', opcoes: ['−2 > −9', '−12 > −5', '−3 > 0', '−8 < −15'], correta: 0, explicacao: 'Na reta numérica, −2 está à direita de −9, logo −2 > −9.' },
      { enunciado: 'Qual é o <strong>sucessor</strong> de <strong>−15</strong> na reta numérica?', opcoes: ['−14', '−16', '+14', '+16'], correta: 0, explicacao: 'O sucessor fica 1 unidade à direita na reta: −15 + 1 = −14.' }
    ],
    nivel2: [
      { enunciado: 'Um submarino está a <strong>−85 m</strong> de profundidade e desce mais <strong>35 m</strong>. Qual é sua nova cota?', opcoes: ['−120 m', '−50 m', '+120 m', '−115 m'], correta: 0, explicacao: 'Descer torna a cota ainda mais negativa: −85 − 35 = −120 m.' },
      { enunciado: 'Qual é o <strong>antecessor</strong> do número inteiro <strong>−10</strong>?', opcoes: ['−11', '−9', '+9', '+11'], correta: 0, explicacao: 'O antecessor fica 1 unidade à esquerda na reta: −10 − 1 = −11.' },
      { enunciado: 'Calcule o valor da expressão <strong>|−14| − |+6| + |−2|</strong>:', opcoes: ['10', '6', '22', '−10'], correta: 0, explicacao: '14 − 6 + 2 = 10.' },
      { enunciado: 'Quantos números inteiros existem <strong>estritamente entre −4 e +3</strong>?', opcoes: ['6', '7', '5', '8'], correta: 0, explicacao: 'São eles: −3, −2, −1, 0, +1 e +2 (total de 6 inteiros).' },
      { enunciado: 'Qual é a <strong>distância</strong> entre os pontos <strong>A(−6)</strong> e <strong>B(+5)</strong> na reta numérica?', opcoes: ['11', '1', '−11', '10'], correta: 0, explicacao: 'Distância = |+5 − (−6)| = |5 + 6| = 11 unidades.' }
    ],
    nivel3: [
      { enunciado: 'Se <strong>|x| = 9</strong> e <strong>x < 0</strong>, qual é o valor de <strong>x + 4</strong>?', opcoes: ['−5', '+13', '−13', '+5'], correta: 0, explicacao: 'Como x < 0 e |x| = 9, temos x = −9. Assim, −9 + 4 = −5.' },
      { enunciado: 'Ordene em ordem crescente: <strong>−7, +2, −15, 0, −1</strong>.', opcoes: ['−15 < −7 < −1 < 0 < +2', '−1 < −7 < −15 < 0 < +2', '0 < −1 < +2 < −7 < −15', '−15 < −1 < −7 < 0 < +2'], correta: 0, explicacao: 'Na reta numérica da esquerda para a direita: −15, −7, −1, 0, +2.' },
      { enunciado: 'Na reta numérica, o ponto <strong>M</strong> está exatamente na metade do caminho entre <strong>−8</strong> e <strong>+4</strong>. Qual número corresponde a <strong>M</strong>?', opcoes: ['−2', '−4', '0', '+2'], correta: 0, explicacao: 'Ponto médio: (−8 + 4) ÷ 2 = −4 ÷ 2 = −2 (a distância de −2 até −8 e até +4 é 6).' },
      { enunciado: 'Quantos números inteiros satisfazem simultaneamente <strong>|x| ≤ 4</strong>?', opcoes: ['9', '8', '4', '5'], correta: 0, explicacao: 'São eles: −4, −3, −2, −1, 0, +1, +2, +3 e +4 (total de 9 números).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var rngA = document.getElementById('rng-int-a');
    var rngB = document.getElementById('rng-int-b');
    var valA = document.getElementById('val-int-a');
    var valB = document.getElementById('val-int-b');
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function fmt(n) { return n > 0 ? ('+' + n) : (n < 0 ? ('−' + Math.abs(n)) : '0'); }

    function desenhar() {
      var a = parseInt(rngA.value, 10);
      var b = parseInt(rngB.value, 10);
      valA.textContent = fmt(a);
      valB.textContent = fmt(b);

      var cmp = a < b ? '<' : (a > b ? '>' : '=');
      var dist = Math.abs(a - b);
      elTel1.innerHTML = '<strong>Ponto A:</strong> ' + fmt(a) + ' &nbsp;|&nbsp; Oposto: ' + fmt(-a) + ' &nbsp;|&nbsp; |A| = ' + Math.abs(a);
      elTel2.innerHTML = '<strong>Ponto B:</strong> ' + fmt(b) + ' &nbsp;|&nbsp; Oposto: ' + fmt(-b) + ' &nbsp;|&nbsp; |B| = ' + Math.abs(b);
      elTel3.innerHTML = '<strong>Comparação:</strong> <span style="color:#1d4ed8;font-weight:800;">' + fmt(a) + ' ' + cmp + ' ' + fmt(b) + '</span> &nbsp;•&nbsp; Distância |A − B| = ' + dist;

      var W = 440, H = 300;
      var x0 = 220, yAxis = 155, step = 18;
      var h = '';
      // Malha fina
      for (var gx = 20; gx <= 420; gx += 18) {
        h += '<line x1="' + gx + '" y1="22" x2="' + gx + '" y2="275" stroke="#e2e8f0" stroke-width="0.8"/>';
      }
      for (var gy = 25; gy <= 275; gy += 25) {
        h += '<line x1="20" y1="' + gy + '" x2="420" y2="' + gy + '" stroke="#e2e8f0" stroke-width="0.8"/>';
      }
      // Eixo principal
      h += '<line x1="22" y1="' + yAxis + '" x2="418" y2="' + yAxis + '" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<polygon points="420,' + yAxis + ' 411,' + (yAxis - 5) + ' 411,' + (yAxis + 5) + '" fill="#0f172a"/>';
      h += '<polygon points="20,' + yAxis + ' 29,' + (yAxis - 5) + ' 29,' + (yAxis + 5) + '" fill="#0f172a"/>';

      // Ticks -10 a +10
      for (var i = -10; i <= 10; i++) {
        var px = x0 + i * step;
        var isZero = i === 0;
        h += '<line x1="' + px + '" y1="' + (yAxis - (isZero ? 10 : 6)) + '" x2="' + px + '" y2="' + (yAxis + (isZero ? 10 : 6)) + '" stroke="' + (isZero ? '#dc2626' : '#334155') + '" stroke-width="' + (isZero ? 2.4 : 1.4) + '"/>';
        if (i % 2 === 0 || isZero) {
          h += '<text x="' + px + '" y="' + (yAxis + 24) + '" text-anchor="middle" font-size="10.5" font-weight="' + (isZero ? '800' : '600') + '" fill="' + (isZero ? '#dc2626' : '#475569') + '">' + (i < 0 ? ('−' + Math.abs(i)) : i) + '</text>';
        }
      }

      var ax = x0 + a * step, bx = x0 + b * step, ox = x0 - a * step;
      // Arco do módulo de A (distância ao 0)
      if (a !== 0) {
        var midA = (x0 + ax) / 2;
        h += '<path d="M ' + x0 + ' ' + (yAxis - 10) + ' Q ' + midA + ' ' + (yAxis - 58) + ' ' + ax + ' ' + (yAxis - 10) + '" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>';
        h += '<text x="' + midA + '" y="' + (yAxis - 44) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">|A| = ' + Math.abs(a) + '</text>';
      }
      // Oposto de A
      if (a !== 0) {
        h += '<circle cx="' + ox + '" cy="' + yAxis + '" r="6" fill="#fff" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="2 2"/>';
        h += '<text x="' + ox + '" y="' + (yAxis + 42) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">−A (' + fmt(-a) + ')</text>';
      }
      // Distância A-B
      if (a !== b) {
        var midAB = (ax + bx) / 2;
        h += '<line x1="' + ax + '" y1="226" x2="' + bx + '" y2="226" stroke="#16a34a" stroke-width="2.4"/>';
        h += '<text x="' + midAB + '" y="244" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">Distância = ' + dist + ' u</text>';
      }
      // Pontos A e B
      h += '<circle cx="' + ax + '" cy="' + yAxis + '" r="7.5" fill="#2563eb" stroke="#fff" stroke-width="2"/>';
      h += '<text x="' + ax + '" y="' + (yAxis - 14) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">A(' + fmt(a) + ')</text>';

      h += '<circle cx="' + bx + '" cy="' + yAxis + '" r="7.5" fill="#7c3aed" stroke="#fff" stroke-width="2"/>';
      h += '<text x="' + bx + '" y="' + (yAxis + (ax === bx ? 54 : 52)) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">B(' + fmt(b) + ')</text>';

      // Placar topo
      h += '<rect x="85" y="24" width="270" height="32" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>';
      h += '<text x="220" y="45" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">A = ' + fmt(a) + '   ' + cmp + '   B = ' + fmt(b) + '</text>';

      camada.innerHTML = h;
    }

    rngA.addEventListener('input', desenhar);
    rngB.addEventListener('input', desenhar);
    desenhar();

    var botoesModo = document.querySelectorAll('.btn-lab-modo');
    var pExp = document.getElementById('painel-lab-explorar');
    var pDes = document.getElementById('painel-lab-desafio');
    botoesModo.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-modo');
        botoesModo.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        if (pExp) pExp.style.display = (modo === 'explorar') ? '' : 'none';
        if (pDes) pDes.style.display = (modo === 'desafio') ? '' : 'none';
        if (modo === 'desafio' && !desafioMontado && window.CMAT_DESAFIO) {
          desafioMontado = true;
          window.CMAT_DESAFIO.montar({
            containerId: 'lab-desafio-box',
            top5Id: 'lab-top5-box',
            jogoId: 'lab-7ano-inteiros-reta',
            titulo: 'Desafio: Números Inteiros na Reta',
            banco: BANCO
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) {
    if (e && e.detail && e.detail.aba === 'lab') iniciar();
  });
})();
