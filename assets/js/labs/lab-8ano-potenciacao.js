/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Conversor de Expoentes e Radicais
   Livro 1 • Grupo 1 • Capítulo 4 • Módulo 17 (Potenciação: negativo e fracionário)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Quanto vale a potência <strong>2<sup>−3</sup></strong>?',
        opcoes: ['1/8', '−8', '−6', '1/6'],
        correta: 0,
        explicacao: 'Expoente negativo inverte a base: 2⁻³ = 1 / 2³ = 1/8.'
      },
      {
        enunciado: 'Qual é o valor de <strong>10<sup>−2</sup></strong> na forma decimal?',
        opcoes: ['0,01', '−20', '0,1', '0,001'],
        correta: 0,
        explicacao: '10⁻² = 1 / 100 = 0,01.'
      },
      {
        enunciado: 'Como escrevemos <strong>9<sup>1/2</sup></strong> na forma de radical e qual é seu valor?',
        opcoes: ['√9 = 3', '9 ÷ 2 = 4,5', '∛9', '1/9'],
        correta: 0,
        explicacao: 'O denominador 2 vira o índice da raiz quadrada: 9^(1/2) = √9 = 3.'
      },
      {
        enunciado: 'Quanto vale <strong>(3/5)<sup>−1</sup></strong>?',
        opcoes: ['5/3', '−3/5', '−5/3', '3/5'],
        correta: 0,
        explicacao: 'Elevar a −1 inverte a fração mantendo o sinal: (3/5)⁻¹ = 5/3.'
      },
      {
        enunciado: 'Quanto vale a potência <strong>5<sup>−2</sup></strong>?',
        opcoes: ['1/25', '−25', '1/10', '−10'],
        correta: 0,
        explicacao: '5⁻² = 1 / 5² = 1/25.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Qual é o valor de <strong>8<sup>2/3</sup></strong>?',
        opcoes: ['4', '16', '2', '6'],
        correta: 0,
        explicacao: '8^(2/3) = ∛(8²) = (∛8)² = 2² = 4.'
      },
      {
        enunciado: 'Quanto vale <strong>(2/3)<sup>−2</sup></strong>?',
        opcoes: ['9/4', '4/9', '−4/9', '−9/4'],
        correta: 0,
        explicacao: '(2/3)⁻² = (3/2)² = 9/4.'
      },
      {
        enunciado: 'Escreva o radical <strong>⁵√(a³)</strong> como potência de expoente fracionário:',
        opcoes: ['a^(3/5)', 'a^(5/3)', 'a^(−3/5)', 'a^(15)'],
        correta: 0,
        explicacao: 'Regra prática: o expoente dentro da raiz (3) vai para o numerador e o índice da raiz (5) vai para o denominador: ⁵√(a³) = a^(3/5).'
      },
      {
        enunciado: 'Simplificando <strong>5³ · 5<sup>−5</sup></strong>, obtemos:',
        opcoes: ['1/25', '25', '−25', '1/10'],
        correta: 0,
        explicacao: 'Soma dos expoentes: 5^(3 − 5) = 5⁻² = 1/25.'
      },
      {
        enunciado: 'Qual é o valor de <strong>27<sup>2/3</sup></strong>?',
        opcoes: ['6', '9', '18', '3'],
        correta: 1,
        explicacao: '27^(2/3) = (∛27)² = 3² = 9.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Qual é o valor de <strong>16<sup>−3/4</sup></strong>?',
        opcoes: ['1/8', '8', '−8', '1/4'],
        correta: 0,
        explicacao: '16^(−3/4) = 1 / (⁴√16)³ = 1 / 2³ = 1/8.'
      },
      {
        enunciado: 'Quanto vale <strong>(1/4)<sup>−1/2</sup></strong>?',
        opcoes: ['2', '1/2', '4', '−2'],
        correta: 0,
        explicacao: '(1/4)^(−1/2) = 4^(1/2) = √4 = 2.'
      },
      {
        enunciado: 'Qual é o valor de <strong>32<sup>−2/5</sup></strong>?',
        opcoes: ['1/2', '−4', '1/4', '4'],
        correta: 2,
        explicacao: '32^(−2/5) = 1 / (⁵√32)² = 1 / 2² = 1/4.'
      },
      {
        enunciado: 'Simplificando a expressão <strong>(2<sup>−1</sup> + 2<sup>−2</sup>)<sup>−1</sup></strong>, obtemos:',
        opcoes: ['3/4', '4/3', '6', '1/6'],
        correta: 1,
        explicacao: '2⁻¹ + 2⁻² = 1/2 + 1/4 = 3/4. Invertendo: (3/4)⁻¹ = 4/3.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pot');
    if (!svg) return;
    iniciado = true;

    var modoPot = 'negativo';
    var rngBase = document.getElementById('rng-pot-base');
    var rngExp = document.getElementById('rng-pot-exp');
    var valBase = document.getElementById('val-pot-base');
    var valExp = document.getElementById('val-pot-exp');
    var elExpr = document.getElementById('pot-expr');
    var elNota = document.getElementById('pot-nota');
    var camada = document.getElementById('camada-pot-dinamica');

    function desenhar() {
      var h = '';
      h += '<rect x="20" y="18" width="400" height="264" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';

      if (modoPot === 'negativo') {
        var b = parseInt(rngBase.value, 10);
        var e = parseInt(rngExp.value, 10);
        valBase.textContent = String(b);
        valExp.textContent = String(e);

        var resStr = e >= 0 ? String(Math.pow(b, e)) : ('1 / ' + Math.pow(b, -e));
        var decStr = Math.pow(b, e).toFixed(4).replace(/\.?0+$/, '').replace('.', ',');
        elExpr.innerHTML = b + '<sup>' + e + '</sup> = <strong>' + resStr + '</strong>' + (e < 0 ? (' ≈ ' + decStr) : '');
        elNota.textContent = e < 0
          ? ('Expoente negativo inverte a base: ' + b + '^(' + e + ') = (1/' + b + ')^' + (-e) + ' = 1/' + Math.pow(b, -e) + '.')
          : (e === 0 ? 'Todo número real não nulo elevado a zero vale 1.' : 'Expoente positivo indica multiplicação repetida da base.');

        h += '<text x="220" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">ESCADA DAS POTÊNCIAS DE BASE ' + b + '</text>';
        var exps = [2, 1, 0, -1, -2, -3];
        exps.forEach(function (k, i) {
          var y = 78 + i * 32;
          var ativo = (k === e);
          var vStr = k >= 0 ? String(Math.pow(b, k)) : ('1 / ' + Math.pow(b, -k));
          h += '<rect x="52" y="' + (y - 18) + '" width="336" height="26" rx="6" fill="' + (ativo ? '#eff6ff' : '#ffffff') + '" stroke="' + (ativo ? '#2563eb' : '#e2e8f0') + '" stroke-width="' + (ativo ? '2' : '1') + '"/>';
          h += '<text x="125" y="' + y + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="' + (ativo ? '#1d4ed8' : '#334155') + '">' + b + '^(' + k + ')</text>';
          h += '<text x="220" y="' + y + '" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">÷ ' + b + ' ↓</text>';
          h += '<text x="318" y="' + y + '" text-anchor="middle" font-size="13.5" font-weight="800" fill="' + (ativo ? '#16a34a' : '#0f172a') + '">= ' + vStr + '</text>';
        });
      } else {
        // Modo Expoente Fracionário
        var casos = [
          { a: 4, m: 1, n: 2, res: '2' },
          { a: 9, m: 1, n: 2, res: '3' },
          { a: 8, m: 1, n: 3, res: '2' },
          { a: 8, m: 2, n: 3, res: '4' },
          { a: 16, m: 3, n: 4, res: '8' },
          { a: 27, m: 2, n: 3, res: '9' },
          { a: 25, m: 3, n: 2, res: '125' }
        ];
        var idxC = Math.max(0, Math.min(casos.length - 1, parseInt(rngBase.value, 10) - 2));
        var c = casos[idxC];
        valBase.textContent = c.a + '^(' + c.m + '/' + c.n + ')';
        valExp.textContent = 'Índice ' + c.n;

        elExpr.innerHTML = c.a + '<sup>' + c.m + '/' + c.n + '</sup> = <sup>' + c.n + '</sup>√(' + c.a + '<sup>' + c.m + '</sup>) = <strong style="color:#16a34a;">' + c.res + '</strong>';
        elNota.textContent = 'O denominador (' + c.n + ') vira o índice do radical e o numerador (' + c.m + ') vira o expoente do radicando.';

        h += '<text x="220" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">PONTE POTÊNCIA FRACIONÁRIA ↔ RADICAL</text>';
        h += '<rect x="44" y="84" width="144" height="96" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
        h += '<text x="116" y="142" text-anchor="middle" font-size="26" font-weight="800" fill="#1d4ed8">' + c.a + '^(' + c.m + '/' + c.n + ')</text>';

        h += '<text x="220" y="142" text-anchor="middle" font-size="24" font-weight="800" fill="#64748b">⇔</text>';

        h += '<rect x="252" y="84" width="144" height="96" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>';
        h += '<text x="324" y="142" text-anchor="middle" font-size="24" font-weight="800" fill="#6d28d9">' + (c.n === 2 ? '√' : (c.n + '√')) + '(' + c.a + '^' + c.m + ')</text>';

        h += '<rect x="110" y="206" width="220" height="52" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>';
        h += '<text x="220" y="238" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">Resultado exato = ' + c.res + '</text>';
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-pot-modo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-pot-modo').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        modoPot = btn.getAttribute('data-pot');
        var wrapE = document.getElementById('wrap-pot-exp');
        var lblB = document.getElementById('lbl-pot-base');
        if (modoPot === 'negativo') {
          wrapE.style.display = 'block';
          lblB.textContent = 'Base (a)';
          rngBase.min = '2'; rngBase.max = '10'; rngBase.value = '2';
        } else {
          wrapE.style.display = 'none';
          lblB.textContent = 'Escolher exemplo fracionário';
          rngBase.min = '2'; rngBase.max = '8'; rngBase.value = '5';
        }
        desenhar();
      });
    });

    rngBase.addEventListener('input', desenhar);
    rngExp.addEventListener('input', desenhar);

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
            idAtividade: 'lab-8ef-l01-mod-17',
            titulo: 'Desafio: Potenciação',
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
