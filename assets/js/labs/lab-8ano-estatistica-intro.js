/* =========================================================================
   CMAT 8º Ano — Laboratório: Iniciação à Estatística (Mód. 133)
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  var iniciado = false, desafioMontado = false;
  var BANCO = {
    nivel1: [
      { enunciado: 'Quando entrevistamos <strong>todos</strong> os elementos da população, fazemos um:', opcoes: ['Censo', 'Sorteio', 'Rol', 'Histograma'], correta: 0, explicacao: 'Censo abrange 100% da população.' },
      { enunciado: 'A variável <strong>"esporte favorito"</strong> é:', opcoes: ['Qualitativa', 'Quantitativa discreta', 'Quantitativa contínua', 'Numérica'], correta: 0, explicacao: 'Respostas são categorias/palavras.' },
      { enunciado: 'Quando pesquisamos apenas <strong>uma parte representativa</strong> da população, estudamos uma:', opcoes: ['Frequência', 'Amostra', 'Variável', 'Mediana'], correta: 1, explicacao: 'Amostra é um subconjunto da população selecionado para representar o todo.' },
      { enunciado: 'A variável <strong>"cor dos olhos"</strong> é classificada como:', opcoes: ['Quantitativa discreta', 'Qualitativa ordinal', 'Qualitativa nominal', 'Quantitativa contínua'], correta: 2, explicacao: 'Não é numérica e não possui ordem natural entre as categorias (castanho, azul, verde...).' },
      { enunciado: 'Organizar os dados numéricos coletados em ordem crescente ou decrescente forma um:', opcoes: ['Censo', 'Setor', 'Índice', 'Rol'], correta: 3, explicacao: 'O rol é a lista dos dados organizados em ordem crescente ou decrescente.' }
    ],
    nivel2: [
      { enunciado: 'A variável <strong>"número de livros lidos no mês"</strong> é:', opcoes: ['Quantitativa discreta', 'Quantitativa contínua', 'Qualitativa nominal', 'Qualitativa ordinal'], correta: 0, explicacao: 'É uma contagem inteira (0, 1, 2, 3...).' },
      { enunciado: 'A variável <strong>"altura de um estudante (em metros)"</strong> é classificada como:', opcoes: ['Quantitativa discreta', 'Quantitativa contínua', 'Qualitativa nominal', 'Qualitativa ordinal'], correta: 1, explicacao: 'Altura resulta de uma medição e pode assumir valores decimais em um intervalo.' },
      { enunciado: 'A variável <strong>"grau de escolaridade (fundamental, médio, superior)"</strong> é:', opcoes: ['Qualitativa nominal', 'Quantitativa discreta', 'Qualitativa ordinal', 'Quantitativa contínua'], correta: 2, explicacao: 'São categorias não numéricas, mas com uma ordem hierárquica definida.' },
      { enunciado: 'Para avaliar o peso dos pacotes de café de uma fábrica, são analisados 50 pacotes de um lote de 2 000. Qual é a <strong>população</strong>?', opcoes: ['Os 50 pacotes', 'Apenas o pacote mais leve', 'O peso médio obtido', 'Os 2 000 pacotes do lote'], correta: 3, explicacao: 'A população é o conjunto total de elementos alvo da pesquisa (os 2 000 pacotes).' },
      { enunciado: 'Numa turma de 40 alunos, 12 praticam natação. Qual é a frequência relativa (percentual) dos que praticam natação?', opcoes: ['12%', '30%', '25%', '40%'], correta: 1, explicacao: '12 ÷ 40 = 0,30 = 30%.' }
    ],
    nivel3: [
      { enunciado: 'Numa escola de 600 alunos, uma amostra de 60 alunos representa:', opcoes: ['10% da população', '6% da população', '60% da população', '1% da população'], correta: 0, explicacao: '60 / 600 = 0,10 = 10%.' },
      { enunciado: 'Em uma pesquisa com amostra de <strong>200 pessoas</strong>, <strong>45%</strong> disseram preferir o candidato A. Quantas pessoas da amostra escolheram o candidato A?', opcoes: ['45 pessoas', '80 pessoas', '90 pessoas', '110 pessoas'], correta: 2, explicacao: '45% de 200 = 0,45 · 200 = 90 pessoas.' },
      { enunciado: 'Em uma pesquisa sobre transporte escolar com <strong>300 estudantes</strong>, a frequência relativa de alunos que usam ônibus foi <strong>0,35</strong>. Quantos alunos usam ônibus?', opcoes: ['35 alunos', '105 alunos', '95 alunos', '135 alunos'], correta: 1, explicacao: 'Frequência absoluta = frequência relativa × total = 0,35 · 300 = 105 alunos.' },
      { enunciado: 'Num gráfico de setores que representa uma amostra de <strong>120 pessoas</strong>, um setor corresponde a <strong>25%</strong> do total. Qual é o ângulo central desse setor e quantas pessoas ele representa?', opcoes: ['60° e 20 pessoas', '90° e 25 pessoas', '45° e 30 pessoas', '90° e 30 pessoas'], correta: 3, explicacao: '25% de 360° = 90° e 25% de 120 = 30 pessoas.' }
    ]
  };
  function iniciar() {
    if (iniciado) return;
    var svg = document.getElementById('svg-lab-es');
    if (!svg) return;
    iniciado = true;
    var rngN = document.getElementById('rng-es-N'), rngn = document.getElementById('rng-es-n');
    var valN = document.getElementById('val-es-N'), valn = document.getElementById('val-es-n');
    var elRes = document.getElementById('es-res'), camada = document.getElementById('camada-es-dinamica');
    function desenhar() {
      var N = parseInt(rngN.value, 10), n = Math.min(N, parseInt(rngn.value, 10));
      valN.textContent = N; valn.textContent = n;
      var pct = ((n / N) * 100).toFixed(1).replace('.', ',');
      elRes.innerHTML = 'Amostra de <strong>' + n + '</strong> em <strong>' + N + '</strong> = <strong>' + pct + '%</strong> da população';
      var rPop = 96, rAm = Math.max(24, rPop * Math.sqrt(n / N));
      var h = '<circle cx="220" cy="136" r="' + rPop + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>';
      h += '<circle cx="220" cy="136" r="' + rAm.toFixed(1) + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>';
      h += '<text x="220" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">População (N = ' + N + ')</text>';
      h += '<text x="220" y="140" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">Amostra (' + n + ')</text>';
      camada.innerHTML = h;
    }
    [rngN, rngn].forEach(function (e) { e.addEventListener('input', desenhar); });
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
            idAtividade: 'lab-8ef-l07-mod-133', titulo: 'Desafio: Iniciação à Estatística', banco: BANCO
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
