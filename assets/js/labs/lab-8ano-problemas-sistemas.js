/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas com Sistemas (Mód. 112–113)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var iniciado = false;
  var desafioMontado = false;

  var BANCO = {
    nivel1: [
      { enunciado: 'Um estacionamento tem <strong>10 veículos</strong> (carros e motos) e <strong>32 rodas</strong>. Quantos carros há?', opcoes: ['6 carros', '4 carros', '8 carros', '5 carros'], correta: 0, explicacao: 'x + y = 10 e 4x + 2y = 32 ⇒ 2x = 12 ⇒ x = 6 carros.' },
      { enunciado: 'A soma de dois números é <strong>20</strong> e a diferença é <strong>6</strong>. Quais são eles?', opcoes: ['13 e 7', '14 e 6', '12 e 8', '15 e 5'], correta: 0, explicacao: '2x = 26 ⇒ x = 13 e y = 7.' },
      { enunciado: 'A soma de dois números é <strong>16</strong> e um deles é <strong>o triplo</strong> do outro. Quais são esses números?', opcoes: ['10 e 6', '12 e 4', '13 e 3', '9 e 7'], correta: 1, explicacao: 'x + y = 16 e y = 3x ⇒ 4x = 16 ⇒ x = 4 e y = 12.' },
      { enunciado: 'Dois lápis e uma borracha custam <strong>R$ 8,00</strong>. Sabendo que a borracha custa <strong>R$ 2,00</strong>, quanto custa cada lápis?', opcoes: ['R$ 2,00', 'R$ 4,00', 'R$ 3,00', 'R$ 6,00'], correta: 2, explicacao: '2x + 2 = 8 ⇒ 2x = 6 ⇒ x = R$ 3,00.' },
      { enunciado: 'Qual par ordenado <strong>(x, y)</strong> é solução do sistema { x + y = 7 ; x − y = 1 }?', opcoes: ['(3, 4)', '(5, 2)', '(2, 5)', '(4, 3)'], correta: 3, explicacao: 'Somando as equações: 2x = 8 ⇒ x = 4 e y = 3.' }
    ],
    nivel2: [
      { enunciado: '2 canetas + 1 caderno = R$ 14; 1 caneta + 1 caderno = R$ 11. Quanto custa cada caneta?', opcoes: ['R$ 3,00', 'R$ 8,00', 'R$ 5,00', 'R$ 4,00'], correta: 0, explicacao: 'Subtraindo as duas compras: 1 caneta = 14 − 11 = R$ 3,00.' },
      { enunciado: 'Ana e Bia somam <strong>26 anos</strong> e Ana é <strong>4 anos</strong> mais velha. Qual a idade de Ana?', opcoes: ['15 anos', '11 anos', '14 anos', '16 anos'], correta: 0, explicacao: 'A + B = 26 e A − B = 4 ⇒ 2A = 30 ⇒ A = 15 anos.' },
      { enunciado: 'Em um sítio há galinhas e porcos, totalizando <strong>15 cabeças</strong> e <strong>42 pés</strong>. Quantos porcos há?', opcoes: ['6 porcos', '9 porcos', '7 porcos', '8 porcos'], correta: 0, explicacao: 'g + p = 15 e 2g + 4p = 42 ⇒ 2p = 12 ⇒ p = 6 porcos.' },
      { enunciado: 'Em uma cafeteria, <strong>3 cafés e 2 bolos</strong> custam R$ 29, e <strong>2 cafés e 2 bolos</strong> custam R$ 24. Qual é o preço de cada café?', opcoes: ['R$ 4,00', 'R$ 5,00', 'R$ 6,00', 'R$ 7,00'], correta: 1, explicacao: 'Subtraindo as duas equações: 1 café = 29 − 24 = R$ 5,00.' },
      { enunciado: 'Um retângulo tem perímetro <strong>30 cm</strong> e o comprimento mede <strong>3 cm a mais</strong> que a largura. Qual é o comprimento?', opcoes: ['6 cm', '7,5 cm', '9 cm', '12 cm'], correta: 2, explicacao: 'c + l = 15 e c − l = 3 ⇒ 2c = 18 ⇒ c = 9 cm.' }
    ],
    nivel3: [
      { enunciado: 'Numa prova de 20 questões (+5 acerto, −2 erro), um aluno fez 65 pontos. Quantas acertou?', opcoes: ['15 questões', '13 questões', '14 questões', '16 questões'], correta: 0, explicacao: 'a + e = 20 e 5a − 2e = 65 ⇒ 7a = 105 ⇒ a = 15.' },
      { enunciado: 'Em um cinema, a inteira custa <strong>R$ 20</strong> e a meia <strong>R$ 10</strong>. Foram vendidos <strong>80 ingressos</strong> arrecadando <strong>R$ 1.100</strong>. Quantas inteiras foram vendidas?', opcoes: ['50 inteiros', '30 inteiros', '40 inteiros', '25 inteiros'], correta: 1, explicacao: 'x + y = 80 e 20x + 10y = 1100 ⇒ 10x + 800 = 1100 ⇒ 10x = 300 ⇒ x = 30 inteiros.' },
      { enunciado: 'Em um cofre há <strong>25 cédulas</strong>, sendo algumas de <strong>R$ 10</strong> e outras de <strong>R$ 50</strong>, totalizando <strong>R$ 650</strong>. Quantas cédulas de R$ 50 há no cofre?', opcoes: ['8 cédulas', '10 cédulas', '12 cédulas', '15 cédulas'], correta: 1, explicacao: 'x + y = 25 e 10x + 50y = 650 ⇒ x + 5y = 65. Subtraindo as equações: 4y = 40 ⇒ y = 10 cédulas de R$ 50.' },
      { enunciado: 'Hoje a soma das idades de um pai e seu filho é <strong>56 anos</strong>. Daqui a <strong>4 anos</strong>, a idade do pai será o <strong>triplo</strong> da idade do filho. Qual é a idade atual do filho?', opcoes: ['10 anos', '14 anos', '12 anos', '16 anos'], correta: 2, explicacao: 'p + f = 56 e p + 4 = 3 · (f + 4) ⇒ p = 3f + 8. Logo 4f + 8 = 56 ⇒ 4f = 48 ⇒ f = 12 anos.' }
    ]
  };

  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-ps');
    if (!svg) return;
    iniciado = true;

    var rngC = document.getElementById('rng-ps-c'), rngM = document.getElementById('rng-ps-m');
    var valC = document.getElementById('val-ps-c'), valM = document.getElementById('val-ps-m');
    var elRes = document.getElementById('ps-res'), camada = document.getElementById('camada-ps-dinamica');
    function desenhar() {
      var c = parseInt(rngC.value, 10), m = parseInt(rngM.value, 10);
      valC.textContent = c; valM.textContent = m;
      var totV = c + m, totR = 4 * c + 2 * m;
      elRes.innerHTML = '{ x + y = <strong>' + totV + '</strong> ; 4x + 2y = <strong>' + totR + '</strong> } ⇒ x=' + c + ' carros, y=' + m + ' motos';
      var h = '<rect x="18" y="20" width="404" height="226" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<rect x="34" y="38" width="176" height="92" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      h += '<text x="122" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">Carros (x = ' + c + ')</text>';
      h += '<text x="122" y="102" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">' + (4 * c) + ' rodas</text>';
      h += '<rect x="230" y="38" width="176" height="92" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>';
      h += '<text x="318" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">Motos (y = ' + m + ')</text>';
      h += '<text x="318" y="102" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">' + (2 * m) + ' rodas</text>';
      h += '<rect x="34" y="148" width="372" height="78" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
      h += '<text x="220" y="178" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">Total de veículos: x + y = ' + totV + '</text>';
      h += '<text x="220" y="206" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Total de rodas: 4x + 2y = ' + totR + '</text>';
      camada.innerHTML = h;
    }
    [rngC, rngM].forEach(function (e) { e.addEventListener('input', desenhar); });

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
            idAtividade: 'lab-8ef-l06-mod-112-113',
            titulo: 'Desafio: Problemas com Sistemas',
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
