/* =========================================================================
   CMAT 8º Ano — Laboratório Interativo: Chave Interativa (Polinômio ÷ Polinômio)
   Livro 2 • Grupo 2 • Capítulo 6 • Módulos 35 e 36
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var CASOS = [
    {
      D: 'x² + 5x + 6', d: 'x + 2', Q: 'x + 3', R: '0',
      passos: [
        '1º termo do quociente: x² ÷ x = x',
        'Multiplica e troca sinais: −(x² + 2x) → sobra 3x + 6',
        '2º termo do quociente: 3x ÷ x = +3',
        'Multiplica e troca sinais: −(3x + 6) → Resto R(x) = 0 (Exata!)'
      ]
    },
    {
      D: '2x² + 7x + 5', d: 'x + 1', Q: '2x + 5', R: '0',
      passos: [
        '1º termo do quociente: 2x² ÷ x = 2x',
        'Multiplica e troca sinais: −(2x² + 2x) → sobra 5x + 5',
        '2º termo do quociente: 5x ÷ x = +5',
        'Multiplica e troca sinais: −(5x + 5) → Resto R(x) = 0 (Exata!)'
      ]
    },
    {
      D: 'x² + 3x + 7', d: 'x + 1', Q: 'x + 2', R: '5',
      passos: [
        '1º termo do quociente: x² ÷ x = x',
        'Multiplica e troca sinais: −(x² + x) → sobra 2x + 7',
        '2º termo do quociente: 2x ÷ x = +2',
        'Multiplica e troca sinais: −(2x + 2) → Resto R(x) = 5'
      ]
    }
  ];

  var BANCO = {
    nivel1: [
      {
        enunciado: 'Na divisão <strong>(x² + 5x + 6) ÷ (x + 2)</strong>, qual é o quociente exato?',
        opcoes: ['x + 3', 'x + 4', 'x − 3', 'x + 2'],
        correta: 0,
        explicacao: '(x + 2)(x + 3) = x² + 5x + 6, logo o quociente é x + 3 e o resto é 0.'
      },
      {
        enunciado: 'Na divisão de polinômios, a relação fundamental entre dividendo D, divisor d, quociente Q e resto R é:',
        opcoes: ['D = d · Q + R', 'D = d + Q · R', 'D = Q · R − d', 'd = D · Q + R'],
        correta: 0,
        explicacao: 'Como na aritmética, Dividendo = Divisor × Quociente + Resto.'
      },
      {
        enunciado: 'Qual é o quociente de <strong>(x² − 9) ÷ (x − 3)</strong>?',
        opcoes: ['x + 3', 'x − 3', 'x + 9', 'x − 6'],
        correta: 0,
        explicacao: '(x − 3)(x + 3) = x² − 9 ⇒ quociente x + 3.'
      },
      {
        enunciado: 'Quando o resto <strong>R(x)</strong> de uma divisão de polinômios é igual a zero, dizemos que a divisão é:',
        opcoes: ['Exata (D é divisível por d)', 'Impossível', 'Incompleta', 'Negativa'],
        correta: 0,
        explicacao: 'Resto zero significa que D(x) = d(x) · Q(x).'
      },
      {
        enunciado: 'Qual é o quociente da divisão exata <strong>(x² + 7x + 12) ÷ (x + 3)</strong>?',
        opcoes: ['x + 3', 'x + 4', 'x − 4', 'x + 9'],
        correta: 1,
        explicacao: '(x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12 ⇒ quociente x + 4.'
      }
    ],
    nivel2: [
      {
        enunciado: 'Calcule o quociente e o resto de <strong>(x² + 3x + 7) ÷ (x + 1)</strong>:',
        opcoes: ['Q = x + 2 e R = 5', 'Q = x + 2 e R = 0', 'Q = x + 4 e R = 3', 'Q = x + 3 e R = 4'],
        correta: 0,
        explicacao: '(x + 1)(x + 2) + 5 = x² + 3x + 2 + 5 = x² + 3x + 7.'
      },
      {
        enunciado: 'Na divisão <strong>(2x² + 7x + 3) ÷ (2x + 1)</strong>, qual é o quociente?',
        opcoes: ['x + 3', 'x + 2', '2x + 3', 'x − 3'],
        correta: 0,
        explicacao: '(2x + 1)(x + 3) = 2x² + 7x + 3.'
      },
      {
        enunciado: 'Antes de armar a chave para dividir <strong>(x³ − 8) ÷ (x − 2)</strong>, como completamos o dividendo?',
        opcoes: ['x³ + 0x² + 0x − 8', 'x³ + x² + x − 8', 'x³ − 8x²', 'Não precisa ordenar'],
        correta: 0,
        explicacao: 'Completar com coeficientes zero (0x² + 0x) mantém as colunas de graus alinhadas.'
      },
      {
        enunciado: 'Quando paramos o algoritmo da chave na divisão de polinômios?',
        opcoes: ['Quando R = 0 ou grau(R) < grau(d)', 'Quando grau(R) = grau(D)', 'Após sempre 2 passos', 'Quando o coeficiente é negativo'],
        correta: 0,
        explicacao: 'O resto final é zero ou tem grau estritamente menor que o grau do divisor.'
      },
      {
        enunciado: 'Na divisão <strong>(x² + 2x − 15) ÷ (x − 3)</strong>, qual é o quociente?',
        opcoes: ['x − 5', 'x + 3', 'x + 5', 'x − 12'],
        correta: 2,
        explicacao: '1º termo: x² ÷ x = x; sobra 5x − 15. 2º termo: 5x ÷ x = +5; resto 0 ⇒ Q = x + 5.'
      }
    ],
    nivel3: [
      {
        enunciado: 'Se <strong>(x² + 4x + k)</strong> é divisível por <strong>(x + 1)</strong> (resto 0), qual é o valor de <strong>k</strong>?',
        opcoes: ['3', '4', '5', '1'],
        correta: 0,
        explicacao: '(x + 1)(x + 3) = x² + 4x + 3 ⇒ k = 3.'
      },
      {
        enunciado: 'Um retângulo tem área <strong>x² − x − 12</strong> e largura <strong>x − 4</strong>. Seu comprimento é:',
        opcoes: ['x + 3', 'x − 3', 'x + 4', 'x − 8'],
        correta: 0,
        explicacao: '(x − 4)(x + 3) = x² − x − 12.'
      },
      {
        enunciado: 'Determine o resto <strong>R</strong> da divisão <strong>(x³ − 2x² + 4x − 1) ÷ (x − 1)</strong>:',
        opcoes: ['R = 0', 'R = 1', 'R = 3', 'R = 2'],
        correta: 3,
        explicacao: 'Pela chave: Q(x) = x² − x + 3 e sobra R = 2. Conferindo: (x − 1)(x² − x + 3) + 2 = x³ − 2x² + 4x − 1.'
      },
      {
        enunciado: 'O volume de um paralelepípedo é <strong>x³ + 4x² + 3x</strong> e a área de sua base é <strong>x² + x</strong>. Qual é a altura do sólido?',
        opcoes: ['x + 1', 'x + 3', 'x + 4', 'x − 3'],
        correta: 1,
        explicacao: 'Fatorando: (x³ + 4x² + 3x) ÷ (x² + x) = [x(x + 1)(x + 3)] ÷ [x(x + 1)] = x + 3.'
      }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-dpol');
    if (!svg) return;
    iniciado = true;

    var idx = 0;
    var passo = 4;
    var rngPasso = document.getElementById('rng-dp-passo');
    var valPasso = document.getElementById('val-dp-passo');
    var elProva = document.getElementById('dp-prova');
    var camada = document.getElementById('camada-dp-dinamica');

    function desenhar() {
      var c = CASOS[idx];
      valPasso.textContent = 'Etapa ' + passo + ' / 4';
      elProva.innerHTML = '<strong>Conferência (d · Q + R = D):</strong> (' + c.d + ')(' + c.Q + ')' + (c.R !== '0' ? (' + ' + c.R) : '') + ' = <strong style="color:#16a34a;">' + c.D + '</strong>';

      var h = '';
      h += '<rect x="18" y="14" width="404" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>';
      h += '<text x="220" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">ALGORITMO DA CHAVE</text>';

      // Cabeçalho da chave
      h += '<text x="46" y="72" font-size="16" font-weight="800" fill="#0f172a">' + c.D + '</text>';
      h += '<line x1="238" y1="50" x2="238" y2="96" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<line x1="238" y1="80" x2="396" y2="80" stroke="#0f172a" stroke-width="2.4"/>';
      h += '<text x="252" y="72" font-size="16" font-weight="800" fill="#2563eb">' + c.d + '</text>';
      if (passo >= 3) {
        h += '<text x="252" y="102" font-size="16" font-weight="800" fill="#16a34a">Q = ' + c.Q + '</text>';
      } else if (passo >= 1) {
        h += '<text x="252" y="102" font-size="16" font-weight="800" fill="#16a34a">Q = ' + c.Q.split(' ')[0] + ' ...</text>';
      }

      // Passos exibidos
      for (var i = 0; i < passo; i++) {
        var y = 132 + i * 32;
        h += '<rect x="34" y="' + (y - 16) + '" width="372" height="26" rx="6" fill="' + (i === 3 ? '#f0fdf4' : '#ffffff') + '" stroke="' + (i === 3 ? '#16a34a' : '#cbd5e1') + '" stroke-width="1.3"/>';
        h += '<text x="46" y="' + (y + 1) + '" font-size="11.5" font-weight="700" fill="' + (i === 3 ? '#15803d' : '#334155') + '">' + c.passos[i] + '</text>';
      }

      camada.innerHTML = h;
    }

    document.querySelectorAll('.btn-dp-caso').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.btn-dp-caso').forEach(function (b) { b.classList.remove('ativo'); });
        btn.classList.add('ativo');
        idx = parseInt(btn.getAttribute('data-idx'), 10);
        desenhar();
      });
    });

    rngPasso.addEventListener('input', function () {
      passo = parseInt(rngPasso.value, 10);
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
            idAtividade: 'lab-8ef-l02-mod-35-36',
            titulo: 'Desafio: Polinômio ÷ Polinômio',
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
