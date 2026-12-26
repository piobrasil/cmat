/* =========================================================================
   CMAT 8º Ano — Laboratório: Problemas de Estatística (Mód. 143–144)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Para ter média <strong>8,0</strong> em 4 provas, a soma total das notas precisa ser:', opcoes: ['32 pontos', '24 pontos', '16 pontos', '40 pontos'], correta: 0, explicacao: 'Soma = 8 · 4 = 32 pontos.' },
      { enunciado: 'Se a soma das 3 primeiras provas é 23, quanto falta na 4ª para atingir média 8?', opcoes: ['9,0', '8,0', '7,0', '10,0'], correta: 0, explicacao: '32 − 23 = 9,0.' },
      { enunciado: 'Qual é a média aritmética simples das notas <strong>6, 7, 8 e 9</strong>?', opcoes: ['7,0', '7,5', '8,0', '6,5'], correta: 1, explicacao: '(6 + 7 + 8 + 9) ÷ 4 = 30 ÷ 4 = 7,5.' },
      { enunciado: 'No conjunto <strong>{3, 5, 5, 7, 9}</strong>, qual é a <strong>moda</strong>?', opcoes: ['3', '7', '5', '9'], correta: 2, explicacao: 'A moda é o valor mais frequente: 5 aparece duas vezes.' },
      { enunciado: 'Qual é a <strong>mediana</strong> do conjunto ordenado <strong>{2, 4, 7, 10, 15}</strong>?', opcoes: ['7', '4', '10', '7,6'], correta: 0, explicacao: 'Em 5 dados ordenados, a mediana é o 3º valor (termo central) = 7.' }
    ],
    nivel2: [
      { enunciado: 'A média de 5 números é 10. Adicionando o número 16, a nova média dos 6 números é:', opcoes: ['11', '12', '13', '10,5'], correta: 0, explicacao: '(50 + 16) ÷ 6 = 66 ÷ 6 = 11.' },
      { enunciado: 'Um aluno tirou <strong>7,0</strong> (peso 2) e <strong>9,0</strong> (peso 3). Qual é a sua <strong>média ponderada</strong>?', opcoes: ['8,0', '7,8', '8,4', '8,2'], correta: 3, explicacao: '(7 · 2 + 9 · 3) ÷ (2 + 3) = (14 + 27) ÷ 5 = 41 ÷ 5 = 8,2.' },
      { enunciado: 'A média de <strong>4 notas</strong> é <strong>7,5</strong>. Se a soma das 3 primeiras é <strong>21</strong>, qual deve ser a 4ª nota?', opcoes: ['8,5', '9,0', '9,5', '8,0'], correta: 1, explicacao: 'Soma total = 4 · 7,5 = 30 ⇒ 4ª nota = 30 − 21 = 9,0.' },
      { enunciado: 'Qual é a <strong>amplitude</strong> (maior − menor) do conjunto <strong>{12, 8, 25, 14, 19}</strong>?', opcoes: ['13', '17', '7', '25'], correta: 1, explicacao: 'Amplitude = 25 − 8 = 17.' },
      { enunciado: 'A mediana do conjunto ordenado <strong>{4, 6, 8, 12, 14, 20}</strong> é:', opcoes: ['8', '12', '10', '10,7'], correta: 2, explicacao: 'Com 6 valores, a mediana é a média dos dois centrais: (8 + 12) ÷ 2 = 10.' }
    ],
    nivel3: [
      { enunciado: 'Se 3 provas somam 20 pontos, é possível atingir média 8,0 em 4 provas (nota máx. 10)?', opcoes: ['Não, pois precisaria tirar 12', 'Sim, tirando 10', 'Sim, tirando 9', 'Sim, tirando 8'], correta: 0, explicacao: '32 − 20 = 12 > 10 (impossível!).' },
      { enunciado: 'Em uma turma de <strong>10 alunos</strong>, a média é <strong>7,0</strong>. Em outra turma de <strong>20 alunos</strong>, a média é <strong>8,5</strong>. Qual é a média geral dos 30 alunos?', opcoes: ['8,0', '7,75', '7,5', '8,25'], correta: 0, explicacao: '(10 · 7 + 20 · 8,5) ÷ 30 = (70 + 170) ÷ 30 = 240 ÷ 30 = 8,0.' },
      { enunciado: 'A média das idades de <strong>5 amigos</strong> é <strong>14 anos</strong>. Um deles, de <strong>18 anos</strong>, sai do grupo. Qual passa a ser a média das idades dos 4 amigos restantes?', opcoes: ['12 anos', '13 anos', '13,5 anos', '14 anos'], correta: 1, explicacao: 'Soma inicial = 5 · 14 = 70 anos. Após sair o de 18 anos: 70 − 18 = 52 anos. Nova média = 52 ÷ 4 = 13 anos.' },
      { enunciado: 'Na avaliação final, a Prova 1 tem <strong>peso 1</strong>, a Prova 2 tem <strong>peso 2</strong> e a Prova 3 tem <strong>peso 3</strong>. Um aluno tirou <strong>6,0</strong> na Prova 1 e <strong>7,5</strong> na Prova 2. Que nota mínima precisa na Prova 3 para obter média ponderada <strong>8,0</strong>?', opcoes: ['8,5', '9,0', '9,5', '10,0'], correta: 1, explicacao: 'Soma dos pesos = 6 ⇒ meta = 6 · 8 = 48. Pontos já obtidos: 6 · 1 + 7,5 · 2 = 21. Faltam 48 − 21 = 27 ⇒ nota na Prova 3 = 27 ÷ 3 = 9,0.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-pe');
    if (!svg) return;
    iniciado = true;
    var rS = document.getElementById('rng-pe-s3'), rM = document.getElementById('rng-pe-m');
    var vS = document.getElementById('val-pe-s3'), vM = document.getElementById('val-pe-m');
    var elRes = document.getElementById('pe-res'), camada = document.getElementById('camada-pe-dinamica');
    function desenhar() {
      var s3 = parseInt(rS.value, 10), m = parseInt(rM.value, 10), alvo = 4 * m, falta = alvo - s3;
      vS.textContent = s3 + ' pts'; vM.textContent = m + ',0';
      var possivel = (falta >= 0 && falta <= 10);
      elRes.innerHTML = possivel
        ? '<span style="color:#16a34a;">✓ Precisa tirar <strong>' + falta + ',0</strong> na 4ª prova!</span>'
        : (falta > 10 ? '<span style="color:#dc2626;">✕ Precisaria de ' + falta + ',0 (acima da nota máxima 10!)</span>' : '<span style="color:#2563eb;">✓ Meta já superada!</span>');
      var h = '';
      [[26,'#dbeafe','#2563eb','Meta para 4 provas (média ' + m + '): Soma = 4 × ' + m + ' = ' + alvo + ' pontos'],
       [98,'#ede9fe','#7c3aed','Já conquistado em 3 provas: ' + s3 + ' pontos'],
       [170, possivel ? '#dcfce7' : '#fee2e2', possivel ? '#16a34a' : '#dc2626', '4ª prova = ' + alvo + ' − ' + s3 + ' = ' + falta + ' pontos']].forEach(function (b) {
        h += '<rect x="20" y="' + b[0] + '" width="400" height="54" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="2"/>';
        h += '<text x="220" y="' + (b[0] + 32) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">' + b[3] + '</text>';
      });
      camada.innerHTML = h;
    }
    [rS, rM].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-143-144', titulo: 'Desafio: Problemas de Estatística', banco: BANCO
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
