/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Escala Cósmica & Notação Científica
   Livro 1 • Grupo 1 • Capítulo 4 • Módulo 18 (Notação científica)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var ESCALAS = [
    { nome: 'Raio de um átomo de hidrogênio', mant: 5.3, exp: -11, un: 'm', dec: '0,000000000053 m' },
    { nome: 'Diâmetro de um vírus', mant: 1.2, exp: -7, un: 'm', dec: '0,00000012 m' },
    { nome: 'Espessura de um fio de cabelo', mant: 7.5, exp: -5, un: 'm', dec: '0,000075 m' },
    { nome: 'População do Brasil (aprox.)', mant: 2.1, exp: 8, un: 'hab.', dec: '210 000 000 hab.' },
    { nome: 'Distância Terra–Sol (1 UA)', mant: 1.5, exp: 8, un: 'km', dec: '150 000 000 km' },
    { nome: 'Velocidade da luz no vácuo', mant: 3.0, exp: 8, un: 'm/s', dec: '300 000 000 m/s' }
  ];

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Como escrevemos <strong>45 000</strong> em notação científica?',
        opcoes: ['4,5 · 10⁴', '45 · 10³', '0,45 · 10⁵', '4,5 · 10⁻⁴'],
        correta: 0,
        explicacao: 'A mantissa deve estar entre 1 e 10 (1 ≤ a < 10): 4,5 · 10⁴.'
      },
      {
        enunciado: 'Qual número corresponde a <strong>0,00032</strong> em notação científica?',
        opcoes: ['3,2 · 10⁻⁴', '3,2 · 10⁴', '32 · 10⁻⁵', '0,32 · 10⁻³'],
        correta: 0,
        explicacao: 'A vírgula desloca-se 4 casas para a direita → expoente −4: 3,2 · 10⁻⁴.'
      },
      {
        enunciado: 'Na forma <strong>a · 10ⁿ</strong>, qual condição a mantissa <strong>a</strong> deve satisfazer?',
        opcoes: ['1 ≤ |a| < 10', '0 < a < 1', '10 ≤ a < 100', 'a deve ser inteiro'],
        correta: 0,
        explicacao: 'Por definição, o coeficiente a deve ser maior ou igual a 1 e menor que 10.'
      },
      {
        enunciado: 'A distância média da Terra ao Sol é de <strong>150 000 000 km</strong>. Em notação científica:',
        opcoes: ['1,5 · 10⁸ km', '15 · 10⁷ km', '1,5 · 10⁷ km', '1,5 · 10⁹ km'],
        correta: 0,
        explicacao: '150 000 000 = 1,5 · 10⁸ km.'
      },
      {
        enunciado: 'Como se escreve o número <strong>7 200 000</strong> em notação científica?',
        opcoes: ['72 · 10⁵', '7,2 · 10⁶', '7,2 · 10⁷', '0,72 · 10⁷'],
        correta: 1,
        explicacao: 'A vírgula desloca-se 6 casas para a esquerda até ficar entre 7 e 2: 7,2 · 10⁶.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Ajuste <strong>340 · 10⁵</strong> para a forma correta de notação científica:',
        opcoes: ['3,4 · 10⁷', '3,4 · 10³', '34 · 10⁶', '0,34 · 10⁸'],
        correta: 0,
        explicacao: '340 = 3,4 · 10²; logo 3,4 · 10² · 10⁵ = 3,4 · 10⁷.'
      },
      {
        enunciado: 'Qual é o produto <strong>(2 · 10⁴) · (3 · 10⁵)</strong> em notação científica?',
        opcoes: ['6 · 10⁹', '6 · 10²⁰', '5 · 10⁹', '6 · 10¹'],
        correta: 0,
        explicacao: '(2 · 3) · 10^(4 + 5) = 6 · 10⁹.'
      },
      {
        enunciado: 'Qual número é <strong>maior</strong>: 4,2 · 10⁻⁵ ou 8,9 · 10⁻⁶?',
        opcoes: ['4,2 · 10⁻⁵', '8,9 · 10⁻⁶', 'São iguais', 'Não é possível comparar'],
        correta: 0,
        explicacao: 'Expoente −5 é maior que −6 (0,000042 > 0,0000089).'
      },
      {
        enunciado: 'Qual é o quociente <strong>(8 · 10⁷) ÷ (2 · 10³)</strong>?',
        opcoes: ['4 · 10⁴', '4 · 10¹⁰', '6 · 10⁴', '4 · 10⁻⁴'],
        correta: 0,
        explicacao: '(8 ÷ 2) · 10^(7 − 3) = 4 · 10⁴.'
      },
      {
        enunciado: 'Escreva <strong>0,058 · 10⁻³</strong> na forma correta de notação científica:',
        opcoes: ['5,8 · 10⁻¹', '5,8 · 10⁻⁴', '5,8 · 10⁻⁵', '58 · 10⁻⁶'],
        correta: 2,
        explicacao: '0,058 = 5,8 · 10⁻²; logo 5,8 · 10⁻² · 10⁻³ = 5,8 · 10⁻⁵.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Calcule <strong>(5 · 10⁶) · (4 · 10⁻²)</strong> em notação científica:',
        opcoes: ['2 · 10⁵', '20 · 10⁴', '2 · 10⁴', '9 · 10⁴'],
        correta: 0,
        explicacao: '20 · 10⁴ = 2,0 · 10¹ · 10⁴ = 2 · 10⁵.'
      },
      {
        enunciado: 'Um vírus mede <strong>0,00000008 m</strong>. Em notação científica, isso equivale a:',
        opcoes: ['8 · 10⁻⁸ m', '8 · 10⁻⁷ m', '8 · 10⁻⁹ m', '0,8 · 10⁻⁷ m'],
        correta: 0,
        explicacao: 'Deslocando 8 casas para a direita até o 8: 8 · 10⁻⁸ m.'
      },
      {
        enunciado: 'Calcule a soma <strong>3 · 10⁵ + 4 · 10⁴</strong> em notação científica:',
        opcoes: ['7 · 10⁹', '7 · 10⁵', '3,4 · 10⁵', '3,4 · 10⁴'],
        correta: 2,
        explicacao: 'Igualando os expoentes: 3 · 10⁵ + 0,4 · 10⁵ = 3,4 · 10⁵.'
      },
      {
        enunciado: 'Quantas vezes o número <strong>6 · 10⁸</strong> é maior do que <strong>1,5 · 10⁵</strong>?',
        opcoes: ['40 vezes', '400 vezes', '40 000 vezes', '4 000 vezes'],
        correta: 3,
        explicacao: '(6 · 10⁸) ÷ (1,5 · 10⁵) = (6 ÷ 1,5) · 10^(8 − 5) = 4 · 10³ = 4 000 vezes.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-notacao');
    if (!svg) return;
    iniciado = true;

    var idxEsc = 4;
    var shift = 0;

    var rngShift = document.getElementById('rng-not-shift');
    var valShift = document.getElementById('val-not-shift');
    var elNome = document.getElementById('not-nome');
    var elAtual = document.getElementById('not-atual');
    var elStatus = document.getElementById('not-status');
    var camada = document.getElementById('camada-not-dinamica');

    function desenhar() {
      var item = ESCALAS[idxEsc];
      var mantAtual = item.mant * Math.pow(10, shift);
      var expAtual = item.exp - shift;
      var canonica = (mantAtual >= 1 && mantAtual < 10);

      valShift.textContent = (shift === 0 ? 'Posição padrão (0)' : (shift > 0 ? '+' + shift + ' casas' : shift + ' casas'));
      elNome.innerHTML = '<strong>Grandeza real:</strong> ' + item.nome + ' (' + item.dec + ')';
      var mantFmt = mantAtual < 0.01 ? mantAtual.toFixed(4) : (mantAtual >= 10 ? mantAtual.toFixed(1) : mantAtual.toFixed(2));
      mantFmt = mantFmt.replace(/\.?0+$/, '').replace('.', ',');
      elAtual.innerHTML = '<strong>Forma exibida:</strong> ' + mantFmt + ' · 10<sup>' + expAtual + '</sup> ' + item.un;
      elStatus.innerHTML = canonica
        ? '<span style="color:#16a34a; font-weight:800;">✓ Notação científica correta (1 ≤ ' + mantFmt + ' &lt; 10)!</span>'
        : '<span style="color:#d97706; font-weight:800;">⚠ Equivalente, mas fora da forma padrão (ajuste a vírgula para 1 ≤ a &lt; 10).</span>';

      var cor = canonica ? '#16a34a' : '#d97706';
      var bg = canonica ? '#f0fdf4' : '#fffbeb';

      var h = '';
      h += '<rect x="20" y="18" width="400" height="264" rx="14" fill="' + bg + '" stroke="' + cor + '" stroke-width="2"/>';
      h += '<text x="220" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">' + item.nome.toUpperCase() + '</text>';
      h += '<text x="220" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="#64748b">Decimal: ' + item.dec + '</text>';

      // Expressão gigante
      h += '<rect x="44" y="106" width="352" height="84" rx="12" fill="#ffffff" stroke="' + cor + '" stroke-width="2"/>';
      h += '<text x="220" y="158" text-anchor="middle" font-size="30" font-weight="800" fill="#0f172a">' + mantFmt + ' × 10^(' + expAtual + ')</text>';

      // Barra de status
      h += '<text x="220" y="228" text-anchor="middle" font-size="13" font-weight="800" fill="' + cor + '">' + (canonica ? 'FORMA CANÔNICA (1 ≤ a < 10)' : 'AJUSTE A VÍRGULA PARA 1 ≤ a < 10') + '</text>';
      h += '<text x="220" y="252" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Mover a vírgula altera o expoente de 10 sem mudar o valor real.</text>';

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-not-escala').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-not-escala').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        idxEsc = parseInt(btn.getAttribute('data-idx'), 10);
        shift = 0;
        rngShift.value = '0';
        desenhar();
      });
    });

    rngShift.addEventListener('input', function () {
      shift = parseInt(rngShift.value, 10);
      desenhar();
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
            idAtividade: 'lab-8ef-l01-mod-18',
            titulo: 'Desafio: Notação Científica',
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
