/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Fatorador de Raízes Quadradas
   Livro 1 • Grupo 1 • Capítulo 3 • Módulo 10 (Raiz quadrada por fatores primos)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  function fatorar(n) {
    var fatores = [];
    var t = n;
    for (var f = 2; f * f <= t; f++) {
      while (t % f === 0) {
        fatores.push(f);
        t /= f;
      }
    }
    if (t > 1) fatores.push(t);
    return fatores;
  }

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Fatorando <strong>144 = 2⁴ · 3²</strong>, qual é o valor de <strong>√144</strong>?',
        opcoes: ['12', '14', '16', '24'],
        correta: 0,
        explicacao: 'Dividindo os expoentes por 2: 2² · 3¹ = 4 · 3 = 12.'
      },
      {
        enunciado: 'Qual dos números abaixo é um <strong>quadrado perfeito</strong>?',
        opcoes: ['196', '180', '150', '210'],
        correta: 0,
        explicacao: '196 = 2² · 7² = 14² (todos os expoentes dos fatores primos são pares).'
      },
      {
        enunciado: 'Qual é o valor de <strong>√225</strong>?',
        opcoes: ['15', '25', '12', '18'],
        correta: 0,
        explicacao: '225 = 3² · 5² ⇒ √225 = 3 · 5 = 15.'
      },
      {
        enunciado: 'Um terreno quadrado tem área de <strong>324 m²</strong>. Quanto mede cada lado?',
        opcoes: ['18 m', '16 m', '19 m', '24 m'],
        correta: 0,
        explicacao: '324 = 2² · 3⁴ ⇒ √324 = 2 · 3² = 18 m.'
      },
      {
        enunciado: 'Fatorando <strong>400 = 2⁴ · 5²</strong>, qual é o valor de <strong>√400</strong>?',
        opcoes: ['25', '20', '16', '40'],
        correta: 1,
        explicacao: 'Dividindo os expoentes por 2: 2² · 5¹ = 4 · 5 = 20.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Usando decomposição em fatores primos, quanto vale <strong>√441</strong>?',
        opcoes: ['21', '19', '23', '27'],
        correta: 0,
        explicacao: '441 = 3² · 7² ⇒ √441 = 3 · 7 = 21.'
      },
      {
        enunciado: 'Se <strong>N = 2⁶ · 5²</strong>, então <strong>√N</strong> é igual a:',
        opcoes: ['40', '20', '80', '160'],
        correta: 0,
        explicacao: '√(2⁶ · 5²) = 2³ · 5¹ = 8 · 5 = 40.'
      },
      {
        enunciado: 'Qual é o menor número natural pelo qual devemos multiplicar <strong>72 = 2³ · 3²</strong> para obter um quadrado perfeito?',
        opcoes: ['2', '3', '6', '4'],
        correta: 0,
        explicacao: '72 · 2 = 144 = 2⁴ · 3² (todos os expoentes ficam pares).'
      },
      {
        enunciado: 'Quanto vale <strong>√(9/25)</strong>?',
        opcoes: ['3/5', '9/5', '3/25', '5/3'],
        correta: 0,
        explicacao: '√9 / √25 = 3/5.'
      },
      {
        enunciado: 'Qual é o menor número natural pelo qual devemos multiplicar <strong>108 = 2² · 3³</strong> para obter um quadrado perfeito?',
        opcoes: ['2', '6', '3', '9'],
        correta: 2,
        explicacao: 'Em 2² · 3³, o expoente do fator 3 é ímpar. Multiplicando por 3: 108 · 3 = 324 = 2² · 3⁴ = 18².'
      }
    ],
    nivel3: [
      {
        enunciado: 'Fatorando <strong>1 296 = 2⁴ · 3⁴</strong>, encontramos que <strong>√1 296</strong> é:',
        opcoes: ['36', '32', '42', '48'],
        correta: 0,
        explicacao: '2² · 3² = 4 · 9 = 36.'
      },
      {
        enunciado: 'Qual é o valor de <strong>√0,0144</strong>?',
        opcoes: ['0,12', '1,2', '0,012', '0,144'],
        correta: 0,
        explicacao: '0,0144 = 144 / 10 000 ⇒ √(144 / 10 000) = 12 / 100 = 0,12.'
      },
      {
        enunciado: 'Fatorando <strong>72</strong>, qual é a forma simplificada de <strong>√72</strong>?',
        opcoes: ['3√8', '2√6', '6√2', '8√3'],
        correta: 2,
        explicacao: '72 = 2³ · 3² = (2² · 3²) · 2 ⇒ √72 = (2 · 3)√2 = 6√2.'
      },
      {
        enunciado: 'Se <strong>√(2<sup>a</sup> · 3⁴) = 72</strong>, qual é o valor de <strong>a</strong>?',
        opcoes: ['3', '4', '5', '6'],
        correta: 3,
        explicacao: '72 = 2³ · 3². Elevando ao quadrado: 2⁶ · 3⁴ = 2ᵃ · 3⁴ ⇒ a = 6.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-fatores');
    if (!svg) return;
    iniciado = true;

    var selN = document.getElementById('sel-fat-n');
    var elFatores = document.getElementById('fat-decomp');
    var elPares = document.getElementById('fat-pares');
    var elRes = document.getElementById('fat-resultado');
    var camada = document.getElementById('camada-fat-dinamica');

    function atualizar() {
      var n = parseInt(selN.value, 10);
      var lista = fatorar(n);
      var mapa = {};
      lista.forEach(function (p) { mapa[p] = (mapa[p] || 0) + 1; });

      var potencias = [];
      var fora = 1;
      var dentro = 1;
      Object.keys(mapa).forEach(function (k) {
        var p = parseInt(k, 10);
        var e = mapa[k];
        potencias.push(e > 1 ? (p + '<sup>' + e + '</sup>') : String(p));
        fora *= Math.pow(p, Math.floor(e / 2));
        if (e % 2 === 1) dentro *= p;
      });

      var exata = (dentro === 1);
      elFatores.innerHTML = '<strong>Decomposição:</strong> ' + n + ' = ' + potencias.join(' · ');
      elPares.innerHTML = exata
        ? '<strong>Status:</strong> Todos os expoentes são pares → <strong>Quadrado Perfeito!</strong>'
        : '<strong>Status:</strong> Há expoente ímpar (sobra ' + dentro + ' no radical) → <strong>Irracional!</strong>';
      elRes.innerHTML = exata
        ? ('<strong>Raiz exata:</strong> √' + n + ' = <span style="color:#16a34a;">' + fora + '</span>')
        : ('<strong>Forma simplificada:</strong> √' + n + ' = ' + (fora > 1 ? fora : '') + '√' + dentro + ' ≈ ' + Math.sqrt(n).toFixed(3).replace('.', ','));

      // Tabela de fatoração vertical no SVG
      var h = '';
      h += '<rect x="20" y="18" width="400" height="264" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>';
      h += '<text x="118" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">FATORAÇÃO PRIMA</text>';
      h += '<line x1="138" y1="54" x2="138" y2="262" stroke="#0f172a" stroke-width="2.2"/>';

      var cur = n;
      var maxRows = Math.min(lista.length, 8);
      var dy = Math.min(24, Math.floor(195 / (maxRows + 1)));
      for (var i = 0; i < maxRows; i++) {
        var y = 72 + i * dy;
        h += '<text x="128" y="' + y + '" text-anchor="end" font-size="13" font-weight="700" fill="#0f172a">' + cur + '</text>';
        h += '<text x="150" y="' + y + '" text-anchor="start" font-size="13" font-weight="800" fill="#7c3aed">' + lista[i] + '</text>';
        cur = cur / lista[i];
      }
      h += '<text x="128" y="' + (72 + maxRows * dy) + '" text-anchor="end" font-size="13" font-weight="800" fill="#16a34a">' + cur + '</text>';

      // Card de conclusão à direita
      var cor = exata ? '#16a34a' : '#d97706';
      var bg = exata ? '#f0fdf4' : '#fffbeb';
      h += '<rect x="210" y="54" width="192" height="198" rx="12" fill="' + bg + '" stroke="' + cor + '" stroke-width="2"/>';
      h += '<text x="306" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="' + cor + '">' + (exata ? 'QUADRADO PERFEITO' : 'RAIZ NÃO EXATA') + '</text>';
      h += '<text x="306" y="138" text-anchor="middle" font-size="28" font-weight="800" fill="#0f172a">√' + n + '</text>';
      h += '<text x="306" y="182" text-anchor="middle" font-size="24" font-weight="800" fill="' + cor + '">' + (exata ? ('= ' + fora) : ('≈ ' + Math.sqrt(n).toFixed(2).replace('.', ','))) + '</text>';
      h += '<text x="306" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">' + (exata ? (fora + ' × ' + fora + ' = ' + n) : ('Simplificada: ' + (fora > 1 ? fora : '') + '√' + dentro)) + '</text>';

      camada.innerHTML = h;
    }

    selN.addEventListener('change', atualizar);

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
            idAtividade: 'lab-8ef-l01-mod-10',
            titulo: 'Desafio: Raiz Quadrada por Fatores Primos',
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
