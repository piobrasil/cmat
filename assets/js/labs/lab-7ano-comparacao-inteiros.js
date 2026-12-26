/* =========================================================================
   CMAT 7º Ano — Laboratório Interativo: Ordenador de Saldos & Comparação em ℤ
   Livro 1 • O ser humano e o mundo • Matemática • Cap. 1 • Módulo 5
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Qual das comparações entre números inteiros é <strong>verdadeira</strong>?', opcoes: ['−3 > −11', '−15 > −2', '−4 > 0', '−7 < −12'], correta: 0, explicacao: 'Na reta numérica, −3 está à direita de −11, logo −3 > −11.' },
      { enunciado: 'Qual é o <strong>antecessor</strong> de <strong>−19</strong>?', opcoes: ['−20', '−18', '+18', '+20'], correta: 0, explicacao: 'O antecessor fica 1 unidade à esquerda na reta: −19 − 1 = −20.' },
      { enunciado: 'Qual é o <strong>sucessor</strong> de <strong>−10</strong>?', opcoes: ['−9', '−11', '+9', '+11'], correta: 0, explicacao: 'O sucessor fica 1 unidade à direita na reta: −10 + 1 = −9.' },
      { enunciado: 'Entre os saldos de gols <strong>−8, −2, 0, +3 e −12</strong>, qual é o <strong>menor</strong>?', opcoes: ['−12', '−2', '0', '−8'], correta: 0, explicacao: 'Entre negativos, o menor é o de maior módulo (mais à esquerda na reta): −12.' },
      { enunciado: 'Qual é o valor de <strong>|−14|</strong>?', opcoes: ['14', '−14', '0', '41'], correta: 0, explicacao: 'O módulo (valor absoluto) indica a distância até o zero na reta: |−14| = 14.' }
    ],
    nivel2: [
      { enunciado: 'Ordene em <strong>ordem crescente</strong>: +4, −7, 0, −2, −15.', opcoes: ['−15 < −7 < −2 < 0 < +4', '−2 < −7 < −15 < 0 < +4', '0 < −2 < +4 < −7 < −15', '−15 < −2 < −7 < 0 < +4'], correta: 0, explicacao: 'Da esquerda para a direita na reta: −15, −7, −2, 0, +4.' },
      { enunciado: 'Qual sentença sobre módulos é <strong>verdadeira</strong>?', opcoes: ['|−9| > |−7|', '|−6| < |+3|', '|−5| < |−4|', '|−2| > |+8|'], correta: 0, explicacao: '|−9| = 9 e |−7| = 7; como 9 > 7, a sentença é verdadeira.' },
      { enunciado: 'Se <strong>x</strong> é o antecessor de −5 e <strong>y</strong> é o sucessor de −8, então:', opcoes: ['x > y (pois −6 > −7)', 'x < y', 'x = y', 'x = −4 e y = −9'], correta: 0, explicacao: 'x = −6 e y = −7; na reta numérica, −6 > −7.' },
      { enunciado: 'Qual é o <strong>maior número inteiro negativo</strong>?', opcoes: ['−1', '0', '−100', 'Não existe'], correta: 0, explicacao: '−1 é o inteiro negativo mais próximo de zero (mais à direita).' },
      { enunciado: 'Ordene em <strong>ordem decrescente</strong>: −3, +6, −11, +1, 0.', opcoes: ['+6 > +1 > 0 > −3 > −11', '+6 > +1 > 0 > −11 > −3', '−11 > −3 > 0 > +1 > +6', '+1 > +6 > 0 > −3 > −11'], correta: 0, explicacao: 'Da direita para a esquerda na reta numérica: +6, +1, 0, −3, −11.' }
    ],
    nivel3: [
      { enunciado: 'Entre −10 e −1, qual inteiro tem o <strong>menor valor absoluto</strong> e qual é o <strong>menor número</strong>?', opcoes: ['Menor módulo: −1 • Menor número: −10', 'Menor módulo: −10 • Menor número: −1', 'Ambos são −1', 'Ambos são −10'], correta: 0, explicacao: '|−1| = 1 < |−10| = 10, mas na reta numérica −10 < −1.' },
      { enunciado: 'Escolhendo 3 números distintos de {−5, −3, −1, 2, 4, 6}, qual é o menor produto possível?', opcoes: ['−120', '−90', '−72', '−15'], correta: 0, explicacao: '(−5) · 4 · 6 = −120.' },
      { enunciado: 'Se <strong>a < b < 0</strong> na reta numérica, qual afirmação é sempre <strong>verdadeira</strong>?', opcoes: ['|a| > |b|', '|a| < |b|', 'a + b > 0', '−a < −b'], correta: 0, explicacao: 'Como ambos são negativos e a está mais à esquerda que b, a distância de a ao zero é maior: |a| > |b|.' },
      { enunciado: 'Quantos números inteiros negativos têm módulo <strong>menor que 5</strong>?', opcoes: ['4', '5', '9', '3'], correta: 0, explicacao: 'Os inteiros negativos com |x| < 5 são −4, −3, −2 e −1 (4 números; 0 não é negativo).' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-7ano');
    if (!svg) return;
    iniciado = true;

    var inputs = [
      document.getElementById('rng-cmp-1'),
      document.getElementById('rng-cmp-2'),
      document.getElementById('rng-cmp-3'),
      document.getElementById('rng-cmp-4')
    ];
    var labels = [
      document.getElementById('val-cmp-1'),
      document.getElementById('val-cmp-2'),
      document.getElementById('val-cmp-3'),
      document.getElementById('val-cmp-4')
    ];
    var nomes = ['Time A', 'Time B', 'Time C', 'Time D'];
    var cores = ['#2563eb', '#7c3aed', '#059669', '#ea580c'];
    var elTel1 = document.getElementById('tel-1');
    var elTel2 = document.getElementById('tel-2');
    var elTel3 = document.getElementById('tel-3');
    var camada = document.getElementById('camada-dinamica');

    function fmt(n) { return n > 0 ? ('+' + n) : (n < 0 ? ('−' + Math.abs(n)) : '0'); }

    function desenhar() {
      var dados = inputs.map(function (inp, i) {
        var v = parseInt(inp.value, 10);
        labels[i].textContent = fmt(v);
        return { nome: nomes[i], val: v, cor: cores[i] };
      });

      var ord = dados.slice().sort(function (a, b) { return a.val - b.val; });
      var menor = ord[0], maior = ord[ord.length - 1];

      elTel1.innerHTML = '<strong>Ordem crescente:</strong> ' + ord.map(function (d) { return '<span style="color:' + d.cor + ';font-weight:800;">' + fmt(d.val) + '</span>'; }).join(' &lt; ');
      elTel2.innerHTML = '<strong>Menor saldo:</strong> ' + menor.nome + ' (' + fmt(menor.val) + ') • Antecessor: ' + fmt(menor.val - 1) + ' • Sucessor: ' + fmt(menor.val + 1);
      elTel3.innerHTML = '<strong>Amplitude total:</strong> ' + fmt(maior.val) + ' − (' + fmt(menor.val) + ') = ' + (maior.val - menor.val) + ' gols';

      var h = '';
      // Malha horizontal
      var yZero = 148, sc = 7.2;
      for (var v = -12; v <= 12; v += 4) {
        var gy = yZero - v * sc;
        h += '<line x1="48" y1="' + gy + '" x2="416" y2="' + gy + '" stroke="' + (v === 0 ? '#0f172a' : '#e2e8f0') + '" stroke-width="' + (v === 0 ? 2.2 : 1) + '"/>';
        h += '<text x="42" y="' + (gy + 3.5) + '" text-anchor="end" font-size="9.5" font-weight="' + (v === 0 ? '800' : '600') + '" fill="' + (v === 0 ? '#dc2626' : '#64748b') + '">' + fmt(v) + '</text>';
      }

      // Barras verticais dos 4 times (ordenadas da esquerda para a direita!)
      h += '<text x="232" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a8a">CLASSIFICAÇÃO CRESCENTE (DO MENOR PARA O MAIOR SALDO)</text>';
      ord.forEach(function (d, idx) {
        var bx = 74 + idx * 88;
        var bh = Math.abs(d.val) * sc;
        var by = d.val >= 0 ? (yZero - bh) : yZero;
        h += '<rect x="' + bx + '" y="' + by + '" width="52" height="' + Math.max(3, bh) + '" rx="6" fill="' + d.cor + '" opacity="0.88"/>';
        var ty = d.val >= 0 ? (by - 7) : (by + bh + 14);
        h += '<text x="' + (bx + 26) + '" y="' + ty + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + d.cor + '">' + fmt(d.val) + '</text>';
        h += '<text x="' + (bx + 26) + '" y="266" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">' + d.nome + '</text>';
        if (idx < 3) {
          h += '<text x="' + (bx + 70) + '" y="266" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">' + (d.val < ord[idx + 1].val ? '<' : '=') + '</text>';
        }
      });

      camada.innerHTML = h;
    }

    inputs.forEach(function (el) { el.addEventListener('input', desenhar); });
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
            jogoId: 'lab-7ano-comparacao-inteiros',
            titulo: 'Desafio: Comparação e Ordenação em ℤ',
            banco: BANCO
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', iniciar);
  window.addEventListener('cmat:aba-alterada', function (e) { if (e && e.detail && e.detail.aba === 'lab') iniciar(); });
})();
