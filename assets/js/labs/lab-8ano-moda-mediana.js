/* =========================================================================
   CMAT 8º Ano — Laboratório: Moda e Mediana (Mód. 142)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Qual é a <strong>moda</strong> de {4, 5, 5, 6, 20}?', opcoes: ['5', '6', '4', '20'], correta: 0, explicacao: '5 é o valor mais frequente.' },
      { enunciado: 'Qual é a <strong>mediana</strong> de {4, 5, 5, 6, 20}?', opcoes: ['5', '8', '6', '20'], correta: 0, explicacao: 'É o 3º valor do rol ordenado: 5!' },
      { enunciado: 'Qual é a <strong>moda</strong> do conjunto {7, 8, 8, 9, 10, 8, 7}?', opcoes: ['7', '8', '9', '10'], correta: 1, explicacao: 'O número 8 aparece 3 vezes, mais do que qualquer outro valor.' },
      { enunciado: 'Um conjunto de dados que <strong>não possui</strong> valor mais frequente (ex.: {1, 3, 5, 7}) é chamado de:', opcoes: ['Bimodal', 'Multimodal', 'Amodal', 'Simétrico'], correta: 2, explicacao: 'Quando todos os valores têm a mesma frequência, o conjunto é amodal.' },
      { enunciado: 'Qual é o primeiro passo obrigatório para encontrar a <strong>mediana</strong> de uma lista de números?', opcoes: ['Somar todos os valores', 'Descartar o maior valor', 'Contar quantos números são pares', 'Ordenar os valores em rol crescente ou decrescente'], correta: 3, explicacao: 'A mediana é o termo central dos dados ordenados; sem ordenar, o valor do meio não representa a posição central.' }
    ],
    nivel2: [
      { enunciado: 'Qual é a mediana de {2, 4, 8, 10} (lista par)?', opcoes: ['6', '4', '8', '5'], correta: 0, explicacao: 'Média dos 2 centrais: (4 + 8) ÷ 2 = 6.' },
      { enunciado: 'Qual é a <strong>mediana</strong> de {12, 5, 9, 3, 7}?', opcoes: ['9', '7', '5', '7,2'], correta: 1, explicacao: 'Ordenando o rol: {3, 5, 7, 9, 12}. O valor central (3º termo) é 7.' },
      { enunciado: 'Qual é a <strong>mediana</strong> de {10, 2, 6, 8, 4, 12}?', opcoes: ['6', '8', '7', '6,5'], correta: 2, explicacao: 'Ordenando o rol: {2, 4, 6, 8, 10, 12}. Os dois centrais são 6 e 8 ⇒ (6 + 8) ÷ 2 = 7.' },
      { enunciado: 'Qual é a <strong>moda</strong> de {3, 4, 4, 5, 6, 6, 7}?', opcoes: ['5', '4 apenas', '6 apenas', '4 e 6 (bimodal)'], correta: 3, explicacao: 'Tanto o 4 quanto o 6 aparecem 2 vezes (maior frequência), logo o conjunto é bimodal.' },
      { enunciado: 'As notas de um aluno foram {6, 8, 8, 10}. Qual é a diferença entre a média e a mediana?', opcoes: ['1', '0', '2', '0,5'], correta: 1, explicacao: 'Rol: {6, 8, 8, 10}. Mediana = (8 + 8) ÷ 2 = 8; Média = 32 ÷ 4 = 8; diferença = 8 − 8 = 0.' }
    ],
    nivel3: [
      { enunciado: 'Na lista {4, 5, 5, 6, 50}, por que a mediana (5) representa melhor o grupo que a média (14)?', opcoes: ['Porque 50 é um valor extremo que puxa a média para cima', 'Porque 5 é maior que 14', 'Porque a média está errada', 'Não representa melhor'], correta: 0, explicacao: 'Outliers distorcem a média, mas não deslocam a mediana.' },
      { enunciado: 'Os salários de 5 funcionários (em R$) são 2 000, 2 000, 2 200, 2 400 e 11 400. A diferença entre a <strong>média</strong> e a <strong>mediana</strong> é:', opcoes: ['R$ 2 000', 'R$ 1 800', 'R$ 1 600', 'R$ 2 200'], correta: 1, explicacao: 'Soma = 20 000 ⇒ Média = 20 000 ÷ 5 = 4 000. Mediana (3º termo) = 2 200. Diferença = 4 000 − 2 200 = R$ 1 800.' },
      { enunciado: 'Os 6 valores ordenados <strong>{3, 5, 7, x, 13, 15}</strong> têm média igual a <strong>9</strong>. Qual é a <strong>mediana</strong> desse conjunto?', opcoes: ['8', '9', '10', '11'], correta: 1, explicacao: 'Soma = 6 · 9 = 54 ⇒ 43 + x = 54 ⇒ x = 11. Como há 6 termos, a mediana é a média dos dois centrais (7 e 11): (7 + 11) ÷ 2 = 9.' },
      { enunciado: 'Em um conjunto de <strong>7 notas</strong>, a média foi <strong>7,0</strong>. Retirando-se a menor nota (<strong>4,0</strong>), qual é a nova média das 6 notas restantes?', opcoes: ['7,2', '7,8', '7,5', '8,0'], correta: 2, explicacao: 'Soma inicial = 7 · 7,0 = 49. Retirando 4,0, sobram 45 pontos para 6 notas: 45 ÷ 6 = 7,5.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-mm');
    if (!svg) return;
    iniciado = true;
    var rng = document.getElementById('rng-mm-x'), val = document.getElementById('val-mm-x');
    var elRes = document.getElementById('mm-res'), camada = document.getElementById('camada-mm-dinamica');
    function desenhar() {
      var x = parseInt(rng.value, 10), arr = [4, 5, 5, 6, x];
      val.textContent = x;
      var med = (20 + x) / 5;
      elRes.innerHTML = 'Rol: [' + arr.join(', ') + '] • Média: <strong style="color:#dc2626;">' + med.toFixed(1).replace('.', ',') + '</strong> • Mediana: <strong style="color:#16a34a;">5</strong> • Moda: <strong style="color:#2563eb;">5</strong>';
      var h = '<rect x="20" y="20" width="400" height="230" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>';
      h += '<text x="220" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Efeito do valor extremo X = ' + x + '</text>';
      var items = [['Moda', 5, '#2563eb'], ['Mediana', 5, '#16a34a'], ['Média', med, '#dc2626']];
      items.forEach(function (it, idx) {
        var y = 76 + idx * 54, bw = Math.min(260, Math.round((it[1] / 16) * 240));
        h += '<text x="36" y="' + (y + 22) + '" font-size="13" font-weight="800" fill="' + it[2] + '">' + it[0] + '</text>';
        h += '<rect x="112" y="' + y + '" width="' + bw + '" height="32" rx="8" fill="' + it[2] + '"/>';
        h += '<text x="' + (120 + bw) + '" y="' + (y + 22) + '" font-size="13.5" font-weight="800" fill="#0f172a">' + it[1].toFixed(1).replace('.', ',') + '</text>';
      });
      camada.innerHTML = h;
    }
    rng.addEventListener('input', desenhar);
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
            containerId: 'lab-desafio-box', top5ContainerId: 'lab-top5-box',
            idAtividade: 'lab-8ef-l07-mod-142', titulo: 'Desafio: Moda e Mediana', banco: BANCO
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
