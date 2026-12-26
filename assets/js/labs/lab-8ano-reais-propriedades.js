/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Conjuntos Reais & Propriedades em ℝ
   Livro 1 • Grupo 1 • Capítulo 4 • Módulo 16 (Propriedades das operações em ℝ)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var NUMEROS_TESTE = [
    { txt: '7', conj: 'N', desc: '7 ∈ ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (Natural, Inteiro, Racional e Real).' },
    { txt: '−4', conj: 'Z', desc: '−4 ∈ ℤ ⊂ ℚ ⊂ ℝ (Inteiro negativo, Racional e Real).' },
    { txt: '0,333...', conj: 'Q', desc: '0,333... = 1/3 ∈ ℚ ⊂ ℝ (Dízima periódica → Racional e Real).' },
    { txt: '−5/2', conj: 'Q', desc: '−5/2 = −2,5 ∈ ℚ ⊂ ℝ (Decimal exato → Racional e Real).' },
    { txt: '√2', conj: 'I', desc: '√2 ≈ 1,414213... ∈ 𝕀 ⊂ ℝ (Irracional e Real; não pertence a ℚ).' },
    { txt: 'π', conj: 'I', desc: 'π ≈ 3,141592... ∈ 𝕀 ⊂ ℝ (Irracional e Real; não pertence a ℚ).' }
  ];

  var BANCO = {
    nivel1: [
      {
        enunciado: 'O conjunto dos <strong>números reais (ℝ)</strong> é formado pela união de quais dois conjuntos disjuntos?',
        opcoes: ['Racionais (ℚ) e Irracionais (𝕀)', 'Naturais (ℕ) e Inteiros (ℤ)', 'Inteiros (ℤ) e Racionais (ℚ)', 'Pares e Ímpares'],
        correta: 0,
        explicacao: 'ℝ = ℚ ∪ 𝕀, sendo ℚ ∩ 𝕀 = ∅.'
      },
      {
        enunciado: 'Qual propriedade garante que <strong>a + b = b + a</strong> para quaisquer reais a e b?',
        opcoes: ['Comutativa da adição', 'Associativa da adição', 'Distributiva', 'Elemento neutro'],
        correta: 0,
        explicacao: 'A ordem das parcelas não altera a soma: propriedade comutativa.'
      },
      {
        enunciado: 'Qual é o <strong>elemento neutro da multiplicação</strong> em ℝ?',
        opcoes: ['1', '0', '−1', 'π'],
        correta: 0,
        explicacao: 'Para todo real a, a · 1 = 1 · a = a.'
      },
      {
        enunciado: 'Qual afirmação sobre inclusão de conjuntos é <strong>verdadeira</strong>?',
        opcoes: ['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', 'ℝ ⊂ ℚ ⊂ ℤ ⊂ ℕ', '𝕀 ⊂ ℚ', 'ℤ ⊂ ℕ'],
        correta: 0,
        explicacao: 'Todo natural é inteiro, todo inteiro é racional e todo racional é real.'
      },
      {
        enunciado: 'Qual é o <strong>oposto (simétrico aditivo)</strong> de <strong>√5</strong>?',
        opcoes: ['1/√5', '−√5', '√(−5)', '0'],
        correta: 1,
        explicacao: 'O oposto de um número real a é −a, pois a + (−a) = 0; logo o oposto de √5 é −√5.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual propriedade é aplicada na igualdade <strong>3 · (x + 5) = 3x + 15</strong>?',
        opcoes: ['Distributiva da multiplicação em relação à adição', 'Comutativa da multiplicação', 'Associativa da adição', 'Elemento inverso'],
        correta: 0,
        explicacao: 'O fator 3 distribui-se sobre cada parcela dentro dos parênteses.'
      },
      {
        enunciado: 'Qual é o <strong>inverso multiplicativo</strong> de <strong>−3/4</strong>?',
        opcoes: ['−4/3', '+3/4', '+4/3', '0'],
        correta: 0,
        explicacao: '(−3/4) · (−4/3) = +1 (mantém-se o sinal e inverte-se a fração).'
      },
      {
        enunciado: 'A igualdade <strong>(2 + √3) + 5 = 2 + (√3 + 5)</strong> ilustra a propriedade:',
        opcoes: ['Associativa da adição', 'Distributiva', 'Elemento oposto', 'Fechamento'],
        correta: 0,
        explicacao: 'Mudamos apenas o agrupamento dos parênteses sem alterar a soma.'
      },
      {
        enunciado: 'Qual número real <strong>não possui inverso multiplicativo</strong>?',
        opcoes: ['0', '1', '−1', '√2'],
        correta: 0,
        explicacao: 'Não existe divisão por zero (1/0 é indefinido).'
      },
      {
        enunciado: 'Qual dos números abaixo pertence ao conjunto dos <strong>irracionais (𝕀)</strong>?',
        opcoes: ['0,25', '−3/7', '0,666...', '√10'],
        correta: 3,
        explicacao: '0,25, −3/7 e 0,666... = 2/3 são racionais; já √10 não é exata e tem representação decimal infinita não periódica, logo √10 ∈ 𝕀.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Usando a propriedade distributiva para calcular mentalmente <strong>7 · 98</strong>, escrevemos:',
        opcoes: ['7 · (100 − 2) = 700 − 14 = 686', '7 · 100 − 2 = 698', '7 · 90 + 8 = 638', '7 · (100 + 2) = 714'],
        correta: 0,
        explicacao: '7 · (100 − 2) = 700 − 14 = 686.'
      },
      {
        enunciado: 'O produto de dois números irracionais é <strong>sempre</strong> irracional?',
        opcoes: ['Não (ex.: √2 · √2 = 2, que é racional)', 'Sim, sempre resulta em irracional', 'Sim, pois 𝕀 é fechado para multiplicação', 'Apenas quando são positivos'],
        correta: 0,
        explicacao: '√2 · √2 = 2 ∈ ℚ, mostrando que o produto de dois irracionais pode ser racional.'
      },
      {
        enunciado: 'A soma de um número <strong>racional</strong> com um número <strong>irracional</strong> resulta sempre em um número:',
        opcoes: ['Natural', 'Inteiro', 'Racional', 'Irracional'],
        correta: 3,
        explicacao: 'Se q + i fosse racional (digamos r), então i = r − q seria diferença de dois racionais, portanto racional — contradição. Logo q + i ∈ 𝕀.'
      },
      {
        enunciado: 'Se <strong>a</strong> e <strong>b</strong> são reais com <strong>a · b = 0</strong>, o que podemos concluir pela propriedade do anulamento do produto?',
        opcoes: ['a = 0 e b = 0 obrigatoriamente', 'a = 0 ou b = 0', 'a = −b', 'a · b nunca pode ser zero se a ≠ b'],
        correta: 1,
        explicacao: 'Em ℝ não existem divisores de zero: se o produto de dois números reais é 0, pelo menos um dos fatores é 0 (a = 0 ou b = 0).'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-reais');
    if (!svg) return;
    iniciado = true;

    var idx = 4;
    var elDesc = document.getElementById('reais-desc');
    var camada = document.getElementById('camada-reais-dinamica');

    function desenhar() {
      var item = NUMEROS_TESTE[idx];
      elDesc.innerHTML = '<strong>Classificação:</strong> ' + item.desc;

      var hiN = item.conj === 'N';
      var hiZ = item.conj === 'Z' || hiN;
      var hiQ = item.conj === 'Q' || hiZ;
      var hiI = item.conj === 'I';

      var h = '';
      // Caixa ℝ
      h += '<rect x="18" y="20" width="404" height="256" rx="16" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<text x="34" y="44" font-size="15" font-weight="800" fill="#0f172a">ℝ (Reais)</text>';

      // Bloco ℚ (esquerda)
      h += '<rect x="32" y="56" width="246" height="206" rx="14" fill="' + (hiQ ? '#dbeafe' : '#eff6ff') + '" stroke="#2563eb" stroke-width="' + (hiQ ? '2.8' : '1.6') + '"/>';
      h += '<text x="46" y="78" font-size="14" font-weight="800" fill="#1d4ed8">ℚ (Racionais)</text>';

      // Bloco ℤ
      h += '<rect x="48" y="90" width="194" height="156" rx="12" fill="' + (hiZ ? '#e0e7ff' : '#eef2ff') + '" stroke="#4f46e5" stroke-width="' + (hiZ ? '2.6' : '1.5') + '"/>';
      h += '<text x="62" y="112" font-size="13.5" font-weight="800" fill="#4338ca">ℤ (Inteiros)</text>';

      // Bloco ℕ
      h += '<rect x="64" y="126" width="136" height="104" rx="10" fill="' + (hiN ? '#dcfce7' : '#f0fdf4') + '" stroke="#16a34a" stroke-width="' + (hiN ? '2.8' : '1.5') + '"/>';
      h += '<text x="78" y="148" font-size="13.5" font-weight="800" fill="#15803d">ℕ (Naturais)</text>';

      // Bloco 𝕀 (direita)
      h += '<rect x="292" y="56" width="116" height="206" rx="14" fill="' + (hiI ? '#f3e8ff' : '#faf5ff') + '" stroke="#7c3aed" stroke-width="' + (hiI ? '2.8' : '1.6') + '"/>';
      h += '<text x="350" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#6d28d9">𝕀</text>';
      h += '<text x="350" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">(Irracionais)</text>';

      // Posição do ponto destacado
      var pos = { N: [132, 188], Z: [216, 170], Q: [256, 128], I: [350, 170] }[item.conj];
      h += '<circle cx="' + pos[0] + '" cy="' + pos[1] + '" r="28" fill="#0f172a" opacity="0.1"/>';
      h += '<rect x="' + (pos[0] - 38) + '" y="' + (pos[1] - 16) + '" width="76" height="32" rx="16" fill="#0f172a"/>';
      h += '<text x="' + pos[0] + '" y="' + (pos[1] + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">' + item.txt + '</text>';

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-reais-num').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-reais-num').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        idx = parseInt(btn.getAttribute('data-idx'), 10);
        desenhar();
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
            idAtividade: 'lab-8ef-l01-mod-16',
            titulo: 'Desafio: Números Reais e Propriedades',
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
