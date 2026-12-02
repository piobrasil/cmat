/* =========================================================================
   CMAT — Desafios Universais do Livro 8 • Grupo 11 (4 Laboratórios × 27q = 108q)
   Módulos 157–159, 160–162, 163–165, 166–168
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var CONFIGS = {
    'l8-painel-med': {
      idAtividade: 'lab-mod-157-159-medias',
      titulo: 'Desafio: Média Aritmética e Média Ponderada',
      tituloTop5: 'Desafio de Médias (Mód. 157–159)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a <strong>média aritmética simples</strong> dos números <strong>6, 8 e 10</strong>?', opcoes: ['8', '7', '9', '24'], correta: 0, explicacao: '(6 + 8 + 10) / 3 = 24 / 3 = 8.' },
          { enunciado: 'Qual é a média das notas <strong>7, 8, 9 e 8</strong>?', opcoes: ['8', '7,5', '8,5', '9'], correta: 0, explicacao: '(7 + 8 + 9 + 8) / 4 = 32 / 4 = 8.' },
          { enunciado: 'Para calcular a <strong>média ponderada</strong>, devemos dividir a soma dos produtos (valor × peso) pela:', opcoes: ['Soma dos pesos', 'Quantidade de valores', 'Maior nota', 'Diferença dos pesos'], correta: 0, explicacao: 'Na média ponderada, o denominador é sempre a soma de todos os pesos.' },
          { enunciado: 'Um aluno tirou <strong>6</strong> (peso 1) e <strong>9</strong> (peso 2). Qual foi sua <strong>média ponderada</strong>?', opcoes: ['8', '7,5', '7', '8,5'], correta: 0, explicacao: '(6·1 + 9·2) / (1 + 2) = 24 / 3 = 8.' },
          { enunciado: 'Qual é a média aritmética de <strong>10, 15, 20 e 35</strong>?', opcoes: ['20', '18', '25', '22'], correta: 0, explicacao: '80 / 4 = 20.' },
          { enunciado: 'A soma de <strong>5 números</strong> é <strong>65</strong>. Qual é a média aritmética deles?', opcoes: ['13', '12', '15', '11'], correta: 0, explicacao: '65 / 5 = 13.' },
          { enunciado: 'A média de <strong>4 números</strong> é <strong>12</strong>. Qual é a <strong>soma</strong> desses 4 números?', opcoes: ['48', '3', '16', '36'], correta: 0, explicacao: 'Soma = média × quantidade = 12 × 4 = 48.' },
          { enunciado: 'Um atleta correu <strong>4 km, 6 km e 5 km</strong> em três dias. Qual foi sua média diária?', opcoes: ['5 km', '4,5 km', '5,5 km', '6 km'], correta: 0, explicacao: '15 / 3 = 5 km.' },
          { enunciado: 'Se todos os pesos de uma média ponderada forem iguais (ex.: todos peso 2), ela se torna igual à:', opcoes: ['Média aritmética simples', 'Moda', 'Amplitude', 'Metade da média'], correta: 0, explicacao: 'Pesos iguais cancelam-se na fração, reduzindo-se à média simples.' }
        ],
        nivel2: [
          { enunciado: 'Um aluno teve notas <strong>6, 7 e 8</strong> nas três primeiras provas. Quanto precisa tirar na <strong>4ª prova</strong> para ficar com média <strong>7,5</strong>?', opcoes: ['9', '8,5', '8', '9,5'], correta: 0, explicacao: 'Soma necessária = 4 × 7,5 = 30; já tem 21 ⇒ falta 30 − 21 = 9.' },
          { enunciado: 'Numa escola, a Prova 1 tem <strong>peso 2</strong>, a Prova 2 tem <strong>peso 3</strong> e o Trabalho tem <strong>peso 5</strong>. Com notas <strong>7, 8 e 9</strong> respectivamente, qual é a média?', opcoes: ['8,3', '8,0', '8,5', '7,8'], correta: 0, explicacao: '(14 + 24 + 45) / 10 = 83 / 10 = 8,3.' },
          { enunciado: 'A média das idades de <strong>5 amigos</strong> é <strong>14 anos</strong>. Um 6º amigo de <strong>20 anos</strong> entra no grupo. Qual passa a ser a nova média?', opcoes: ['15 anos', '17 anos', '16 anos', '14,5 anos'], correta: 0, explicacao: 'Soma anterior = 70; nova soma = 90; 90 / 6 = 15 anos.' },
          { enunciado: 'Numa turma, <strong>10 alunos</strong> tiraram nota <strong>7</strong> e <strong>15 alunos</strong> tiraram nota <strong>9</strong>. Qual é a média geral da turma?', opcoes: ['8,2', '8,0', '8,5', '7,8'], correta: 0, explicacao: '(70 + 135) / 25 = 205 / 25 = 8,2.' },
          { enunciado: 'Se somarmos <strong>+3</strong> a todos os números de uma lista cuja média era <strong>12</strong>, qual será a nova média?', opcoes: ['15', '12', '36', '13,5'], correta: 0, explicacao: 'Somar uma constante k a todos os dados soma k à média: 12 + 3 = 15.' },
          { enunciado: 'Se multiplicarmos todos os valores de uma lista por <strong>2</strong>, o que ocorre com a média aritmética?', opcoes: ['Dobra (fica multiplicada por 2)', 'Permanece igual', 'Quadruplica', 'Aumenta em 2'], correta: 0, explicacao: 'A média é linear: multiplicar todos os termos por 2 multiplica a média por 2.' },
          { enunciado: 'A média de <strong>x, 8 e 14</strong> é <strong>10</strong>. Quanto vale <strong>x</strong>?', opcoes: ['8', '10', '6', '12'], correta: 0, explicacao: 'x + 22 = 30 ⇒ x = 8.' },
          { enunciado: 'Uma loja vendeu <strong>3 camisas a R$ 40</strong> e <strong>2 camisas a R$ 65</strong>. Qual foi o preço médio por camisa?', opcoes: ['R$ 50', 'R$ 52,50', 'R$ 48', 'R$ 55'], correta: 0, explicacao: '(120 + 130) / 5 = 250 / 5 = R$ 50.' },
          { enunciado: 'Um carro percorre <strong>120 km em 2 h</strong> e depois <strong>180 km em 3 h</strong>. Qual foi sua velocidade média total?', opcoes: ['60 km/h', '50 km/h', '65 km/h', '75 km/h'], correta: 0, explicacao: 'Distância total = 300 km; tempo total = 5 h ⇒ 300 / 5 = 60 km/h.' }
        ],
        nivel3: [
          { enunciado: 'Em uma turma de <strong>30 alunos</strong>, a média das <strong>18 meninas</strong> foi <strong>8,5</strong> e a dos <strong>12 meninos</strong> foi <strong>7,5</strong>. Qual foi a média da turma?', opcoes: ['8,1', '8,0', '8,2', '7,9'], correta: 0, explicacao: '(18×8,5 + 12×7,5)/30 = (153 + 90)/30 = 243/30 = 8,1.' },
          { enunciado: 'A média de <strong>6 números</strong> é <strong>15</strong>. Retirando-se o número <strong>25</strong>, qual passa a ser a média dos <strong>5 números restantes</strong>?', opcoes: ['13', '14', '12', '12,5'], correta: 0, explicacao: 'Soma = 90; sem o 25 sobra 65; 65 / 5 = 13.' },
          { enunciado: 'Em um concurso, Português tem peso <strong>3</strong> e Matemática tem peso <strong>x</strong>. Um candidato tirou <strong>6</strong> em Português e <strong>10</strong> em Matemática, ficando com média <strong>8,5</strong>. Quanto vale <strong>x</strong>?', opcoes: ['5', '4', '3', '6'], correta: 0, explicacao: '(18 + 10x)/(3 + x) = 8,5 ⇒ 18 + 10x = 25,5 + 8,5x ⇒ 1,5x = 7,5 ⇒ x = 5.' },
          { enunciado: 'A média de <strong>5 salários</strong> é <strong>R$ 2.000</strong>. Um funcionário recebe aumento de <strong>R$ 500</strong> e os demais permanecem iguais. Qual é a nova média?', opcoes: ['R$ 2.100', 'R$ 2.500', 'R$ 2.250', 'R$ 2.050'], correta: 0, explicacao: 'O acréscimo de 500 divide-se pelos 5 salários: 2000 + 500/5 = R$ 2.100.' },
          { enunciado: 'A média de <strong>4 números consecutivos</strong> é <strong>15,5</strong>. Qual é o <strong>maior</strong> desses 4 números?', opcoes: ['17', '16', '18', '15'], correta: 0, explicacao: 'Os números são 14, 15, 16 e 17 ⇒ maior = 17.' },
          { enunciado: 'Numa tabela com classes <strong>0⊢4 (FA=2)</strong>, <strong>4⊢8 (FA=5)</strong> e <strong>8⊢12 (FA=3)</strong>, calcule a média estimada pelos <strong>pontos médios</strong>:', opcoes: ['6,4', '6,0', '7,0', '5,8'], correta: 0, explicacao: 'Pontos médios 2, 6, 10 ⇒ (4 + 30 + 30)/10 = 64/10 = 6,4.' },
          { enunciado: 'A média aritmética de dois números é <strong>13</strong> e a diferença entre eles é <strong>6</strong>. Qual é o <strong>maior</strong> número?', opcoes: ['16', '10', '19', '14'], correta: 0, explicacao: 'x + y = 26 e x − y = 6 ⇒ 2x = 32 ⇒ x = 16.' },
          { enunciado: 'Numa escola, a média das 3 provas (pesos 2, 3 e 5) precisa ser <strong>7,0</strong>. Um aluno tirou <strong>5</strong> (peso 2) e <strong>6</strong> (peso 3). Qual nota mínima precisa na 3ª prova (peso 5)?', opcoes: ['8,4', '8,0', '9,0', '7,8'], correta: 0, explicacao: '10 + 18 + 5x = 70 ⇒ 5x = 42 ⇒ x = 8,4.' },
          { enunciado: 'Se a média de um grupo de <strong>10 pessoas</strong> é <strong>32 anos</strong> e a de outro grupo de <strong>15 pessoas</strong> é <strong>22 anos</strong>, qual é a média dos dois grupos reunidos?', opcoes: ['26 anos', '27 anos', '25 anos', '28 anos'], correta: 0, explicacao: '(320 + 330) / 25 = 650 / 25 = 26 anos.' }
        ]
      }
    },

    'l8-painel-mmo': {
      idAtividade: 'lab-mod-160-162-mediana-moda',
      titulo: 'Desafio: Mediana e Moda',
      tituloTop5: 'Desafio de Mediana e Moda (Mód. 160–162)',
      banco: {
        nivel1: [
          { enunciado: 'A medida de tendência central que representa o valor que <strong>aparece com maior frequência</strong> em um conjunto de dados é a:', opcoes: ['Moda', 'Mediana', 'Média', 'Amplitude'], correta: 0, explicacao: 'Moda é o termo de maior frequência absoluta.' },
          { enunciado: 'Antes de encontrar a <strong>mediana</strong> de um conjunto de dados, o primeiro passo obrigatório é:', opcoes: ['Ordenar os dados em rol (crescente ou decrescente)', 'Somar todos os dados', 'Descartar os valores repetidos', 'Calcular a moda'], correta: 0, explicacao: 'A mediana é o termo central do rol ordenado.' },
          { enunciado: 'Qual é a <strong>moda</strong> do conjunto <strong>{3; 5; 7; 5; 9; 5; 8}</strong>?', opcoes: ['5', '7', '6', '9'], correta: 0, explicacao: 'O número 5 aparece 3 vezes, mais do que qualquer outro.' },
          { enunciado: 'Qual é a <strong>mediana</strong> do conjunto ordenado <strong>{2; 4; 7; 10; 15}</strong>?', opcoes: ['7', '8', '4', '10'], correta: 0, explicacao: 'Com 5 elementos (ímpar), o termo central (3º) é 7.' },
          { enunciado: 'Qual é a <strong>mediana</strong> do conjunto ordenado <strong>{4; 6; 10; 14}</strong>?', opcoes: ['8', '6', '10', '9'], correta: 0, explicacao: 'Com 4 elementos (par), a mediana é a média dos dois centrais: (6 + 10)/2 = 8.' },
          { enunciado: 'Um conjunto em que <strong>nenhum valor se repete</strong> (todos têm frequência 1) é chamado de:', opcoes: ['Amodal (sem moda)', 'Bimodal', 'Unimodal', 'Simétrico'], correta: 0, explicacao: 'Quando não há valor predominante, o conjunto é amodal.' },
          { enunciado: 'Qual é a <strong>mediana</strong> do conjunto <strong>{9; 2; 5; 8; 4}</strong>?', opcoes: ['5', '8', '4', '5,6'], correta: 0, explicacao: 'Rol: {2; 4; 5; 8; 9} ⇒ termo central = 5.' },
          { enunciado: 'O conjunto <strong>{2; 2; 5; 7; 7; 9}</strong> possui duas modas (2 e 7). Ele é classificado como:', opcoes: ['Bimodal', 'Amodal', 'Unimodal', 'Trimodal'], correta: 0, explicacao: 'Dois valores empatados com maior frequência caracterizam distribuição bimodal.' },
          { enunciado: 'Qual medida de tendência central é a única que pode ser aplicada a dados <strong>qualitativos nominais</strong> (ex.: cor favorita)?', opcoes: ['Moda', 'Média aritmética', 'Mediana', 'Média ponderada'], correta: 0, explicacao: 'Só a moda faz sentido para categorias não numéricas.' }
        ],
        nivel2: [
          { enunciado: 'Qual é a <strong>mediana</strong> de <strong>{12; 5; 8; 20; 15; 8}</strong>?', opcoes: ['10', '8', '12', '11,3'], correta: 0, explicacao: 'Rol: {5; 8; 8; 12; 15; 20} ⇒ centrais 8 e 12 ⇒ (8 + 12)/2 = 10.' },
          { enunciado: 'Em uma empresa com 4 estagiários ganhando <strong>R$ 1.500</strong> e 1 diretor ganhando <strong>R$ 24.000</strong>, qual medida melhor representa o salário típico sem distorção pelo valor extremo?', opcoes: ['Mediana (R$ 1.500)', 'Média (R$ 6.000)', 'Amplitude (R$ 22.500)', 'Soma total'], correta: 0, explicacao: 'A mediana é resistente a valores extremos (outliers), enquanto a média é puxada para cima.' },
          { enunciado: 'Em um rol com <strong>25 elementos</strong>, em qual posição está a <strong>mediana</strong>?', opcoes: ['13ª posição', '12ª posição', '14ª posição', 'Média da 12ª e 13ª'], correta: 0, explicacao: '(25 + 1) / 2 = 13ª posição.' },
          { enunciado: 'Em um rol com <strong>20 elementos</strong>, a mediana é a média aritmética dos elementos nas posições:', opcoes: ['10ª e 11ª', '9ª e 10ª', '10ª apenas', '11ª e 12ª'], correta: 0, explicacao: 'Para n = 20 (par): posições n/2 = 10 e n/2 + 1 = 11.' },
          { enunciado: 'As notas de uma turma foram: <strong>5 (2 alunos), 7 (4 alunos), 8 (3 alunos) e 10 (2 alunos)</strong>. Qual é a <strong>mediana</strong>?', opcoes: ['7', '8', '7,5', '6'], correta: 0, explicacao: 'Total = 11 alunos; 6ª posição está no grupo da nota 7 (posições 3 a 6).' },
          { enunciado: 'Na mesma turma acima (<strong>5: 2; 7: 4; 8: 3; 10: 2</strong>), qual é a <strong>moda</strong>?', opcoes: ['7', '8', '5', '10'], correta: 0, explicacao: 'A nota 7 tem a maior frequência (4 alunos).' },
          { enunciado: 'No conjunto <strong>{3; 6; x; 10; 14}</strong> (já em ordem crescente), a <strong>mediana é 8</strong>. Quanto vale <strong>x</strong>?', opcoes: ['8', '7', '9', '6'], correta: 0, explicacao: 'x é o termo central (3º de 5), logo x = 8.' },
          { enunciado: 'Para o conjunto <strong>{4; 4; 6; 8; 10; 10}</strong>, qual é a diferença entre a <strong>média</strong> e a <strong>mediana</strong>?', opcoes: ['0 (ambas valem 7)', '1', '2', '0,5'], correta: 0, explicacao: 'Média = 42/6 = 7; Mediana = (6 + 8)/2 = 7 ⇒ diferença = 0.' },
          { enunciado: 'Em uma tabela de vendas de calçados (tamanhos 36 a 42), qual medida indica o tamanho que mais precisa de reposição no estoque?', opcoes: ['Moda', 'Média', 'Mediana', 'Amplitude'], correta: 0, explicacao: 'A moda aponta o número mais procurado pelos clientes.' }
        ],
        nivel3: [
          { enunciado: 'No rol <strong>{2; 5; 7; x; 13; 16}</strong>, a <strong>mediana é 9</strong>. Quanto vale <strong>x</strong>?', opcoes: ['11', '9', '10', '12'], correta: 0, explicacao: '(7 + x) / 2 = 9 ⇒ 7 + x = 18 ⇒ x = 11.' },
          { enunciado: 'Um conjunto de <strong>5 números inteiros positivos</strong> tem <strong>moda única 6</strong>, <strong>mediana 6</strong> e <strong>média 7</strong>. Se o menor número é <strong>4</strong>, qual é o maior valor possível para o 5º número?', opcoes: ['13', '12', '10', '11'], correta: 0, explicacao: 'Soma = 35; se for {4, 6, 6, 6, 13}, média = 7, mediana = 6, moda = 6 ⇒ maior = 13.' },
          { enunciado: 'Em uma distribuição de <strong>40 dados</strong>: valor 10 (FA=12), valor 20 (FA=8), valor 30 (FA=14), valor 40 (FA=6). Qual é a <strong>mediana</strong>?', opcoes: ['25', '20', '30', '22,5'], correta: 0, explicacao: '20ª posição = 20 (12+8=20); 21ª posição = 30 ⇒ mediana = (20 + 30)/2 = 25.' },
          { enunciado: 'Se substituirmos o maior valor de um conjunto de 7 números distintos por um número <strong>100 vezes maior</strong>, o que acontece com a <strong>mediana</strong>?', opcoes: ['Permanece exatamente a mesma', 'Aumenta muito', 'Dobra', 'Passa a ser o maior valor'], correta: 0, explicacao: 'A mediana depende apenas da ordem central, não da magnitude dos extremos.' },
          { enunciado: 'As idades de 5 irmãos têm <strong>mediana 12</strong> e <strong>moda única 15</strong>. Qual é a menor soma possível para as idades dos 3 irmãos mais velhos?', opcoes: ['42', '45', '39', '36'], correta: 0, explicacao: 'Os 3 mais velhos são 12, 15 e 15 ⇒ soma = 42.' },
          { enunciado: 'Em <strong>{3; 5; 7; 9; x}</strong>, qual valor de <strong>x</strong> faz a <strong>média</strong> ser igual à <strong>mediana</strong> (com x &gt; 9)?', opcoes: ['11', '13', '15', '10'], correta: 0, explicacao: 'Com x > 9, mediana = 7; (24 + x)/5 = 7 ⇒ 24 + x = 35 ⇒ x = 11.' },
          { enunciado: 'Se dobrarmos todos os elementos de um conjunto, o que acontece com a <strong>mediana</strong> e a <strong>moda</strong>?', opcoes: ['Ambas dobram', 'Permanecem iguais', 'Só a mediana dobra', 'Só a moda dobra'], correta: 0, explicacao: 'A ordenação se mantém e cada valor fica multiplicado por 2.' },
          { enunciado: 'Um conjunto de 6 notas tem média <strong>7</strong> e mediana <strong>7,5</strong>. Se adicionarmos uma 7ª nota igual a <strong>7</strong>, o que ocorre com a <strong>média</strong>?', opcoes: ['Continua igual a 7', 'Aumenta para 7,5', 'Diminui para 6,8', 'Passa a ser 7,25'], correta: 0, explicacao: 'Adicionar um dado exatamente igual à média mantém a média inalterada.' },
          { enunciado: 'Qual é a <strong>soma</strong> da moda com a mediana do conjunto <strong>{1; 4; 4; 6; 8; 10; 12}</strong>?', opcoes: ['10', '12', '14', '8'], correta: 0, explicacao: 'Moda = 4; Mediana = 6 ⇒ 4 + 6 = 10.' }
        ]
      }
    },

    'l8-painel-pfc': {
      idAtividade: 'lab-mod-163-165-contagem-pfc',
      titulo: 'Desafio: Princípio Fundamental da Contagem (PFC)',
      tituloTop5: 'Desafio de Contagem e PFC (Mód. 163–165)',
      banco: {
        nivel1: [
          { enunciado: 'Uma lanchonete oferece <strong>3 tipos de sanduíche</strong> e <strong>4 tipos de suco</strong>. De quantas maneiras diferentes um cliente pode montar 1 sanduíche + 1 suco?', opcoes: ['12', '7', '16', '9'], correta: 0, explicacao: 'Pelo PFC: 3 × 4 = 12 combinações.' },
          { enunciado: 'Para ir de A até B há <strong>2 estradas</strong> e de B até C há <strong>5 estradas</strong>. Quantos caminhos distintos existem de A até C passando por B?', opcoes: ['10', '7', '25', '8'], correta: 0, explicacao: '2 × 5 = 10 caminhos.' },
          { enunciado: 'Ao lançar <strong>2 moedas</strong> distintas, quantos resultados possíveis existem (cara/coroa)?', opcoes: ['4', '2', '6', '8'], correta: 0, explicacao: '2 × 2 = 4 resultados.' },
          { enunciado: 'Ao lançar <strong>2 dados</strong> comuns de 6 faces, quantos pares de resultados possíveis existem?', opcoes: ['36', '12', '18', '24'], correta: 0, explicacao: '6 × 6 = 36 resultados.' },
          { enunciado: 'Quantas <strong>senhas de 2 algarismos</strong> (de 0 a 9, podendo repetir) podem ser formadas?', opcoes: ['100', '90', '20', '81'], correta: 0, explicacao: '10 × 10 = 100 senhas.' },
          { enunciado: 'De quantas maneiras <strong>3 amigos</strong> podem formar uma fila indiana?', opcoes: ['6', '3', '9', '27'], correta: 0, explicacao: '3 × 2 × 1 = 6 maneiras.' },
          { enunciado: 'Um guarda-roupa tem <strong>4 camisetas</strong>, <strong>3 calças</strong> e <strong>2 tênis</strong>. Quantos visuais completos diferentes existem?', opcoes: ['24', '9', '12', '18'], correta: 0, explicacao: '4 × 3 × 2 = 24 visuais.' },
          { enunciado: 'Ao lançar <strong>3 moedas</strong>, quantos resultados possíveis existem?', opcoes: ['8', '6', '9', '12'], correta: 0, explicacao: '2 × 2 × 2 = 8 resultados.' },
          { enunciado: 'De quantas maneiras podemos responder uma prova de <strong>4 questões de Verdadeiro ou Falso</strong>?', opcoes: ['16', '8', '12', '32'], correta: 0, explicacao: '2<sup>4</sup> = 16 gabaritos possíveis.' }
        ],
        nivel2: [
          { enunciado: 'Quantos números de <strong>3 algarismos distintos</strong> podem ser formados usando apenas <strong>{1; 2; 3; 4; 5}</strong>?', opcoes: ['60', '125', '15', '120'], correta: 0, explicacao: '5 × 4 × 3 = 60 números.' },
          { enunciado: 'De quantas maneiras <strong>4 livros diferentes</strong> podem ser enfileirados em uma prateleira?', opcoes: ['24', '16', '12', '64'], correta: 0, explicacao: '4! = 4 × 3 × 2 × 1 = 24.' },
          { enunciado: 'Uma senha tem <strong>2 letras</strong> (dentre A, B, C, D, podendo repetir) seguidas de <strong>1 algarismo</strong> (0 a 9). Quantas senhas existem?', opcoes: ['160', '120', '40', '80'], correta: 0, explicacao: '4 × 4 × 10 = 160.' },
          { enunciado: 'Quantos <strong>anagramas</strong> possui a palavra <strong>SOL</strong> (3 letras distintas)?', opcoes: ['6', '3', '9', '12'], correta: 0, explicacao: '3! = 6 anagramas.' },
          { enunciado: 'Quantos <strong>anagramas</strong> possui a palavra <strong>AMOR</strong> (4 letras distintas)?', opcoes: ['24', '16', '12', '48'], correta: 0, explicacao: '4! = 24 anagramas.' },
          { enunciado: 'Com os algarismos <strong>{0; 1; 2; 3; 4}</strong>, quantos números de <strong>2 algarismos</strong> (podendo repetir) existem? (Atenção: não pode começar com 0!)', opcoes: ['20', '25', '16', '12'], correta: 0, explicacao: '4 opções para a dezena (1..4) × 5 para a unidade = 20.' },
          { enunciado: 'Em uma corrida com <strong>6 atletas</strong>, de quantas maneiras diferentes pode ser formado o <strong>pódio (1º, 2º e 3º lugar)</strong>?', opcoes: ['120', '216', '18', '60'], correta: 0, explicacao: '6 × 5 × 4 = 120 pódios.' },
          { enunciado: 'Quantos números <strong>pares</strong> de <strong>2 algarismos</strong> (podendo repetir) podem ser formados com <strong>{1; 2; 3; 4; 5}</strong>?', opcoes: ['10', '25', '15', '8'], correta: 0, explicacao: '5 opções na dezena × 2 opções pares na unidade (2 ou 4) = 10.' },
          { enunciado: 'Um cadeado tem <strong>3 discos</strong> numerados de 0 a 9. Quantas combinações existem ao todo?', opcoes: ['1.000', '720', '30', '900'], correta: 0, explicacao: '10 × 10 × 10 = 1.000.' }
        ],
        nivel3: [
          { enunciado: 'Quantos <strong>anagramas</strong> da palavra <strong>LIVRO</strong> (5 letras distintas) começam pela letra <strong>L</strong>?', opcoes: ['24', '120', '60', '12'], correta: 0, explicacao: 'Fixando L na 1ª posição, permutam-se as 4 restantes: 4! = 24.' },
          { enunciado: 'Quantos números de <strong>3 algarismos distintos</strong> existem usando <strong>{0; 1; 2; 3; 4}</strong>?', opcoes: ['48', '60', '100', '36'], correta: 0, explicacao: '4 opções na centena (sem 0) × 4 na dezena × 3 na unidade = 48.' },
          { enunciado: 'Uma placa tem <strong>2 letras distintas</strong> (de 5 disponíveis) seguidas de <strong>2 algarismos distintos</strong> (de 10 disponíveis). Quantas placas existem?', opcoes: ['1.800', '2.500', '2.000', '900'], correta: 0, explicacao: '(5 × 4) × (10 × 9) = 20 × 90 = 1.800.' },
          { enunciado: 'De quantas formas <strong>5 pessoas</strong> podem sentar em um banco de 5 lugares, se <strong>Ana</strong> precisa ficar obrigatoriamente na <strong>ponta esquerda</strong>?', opcoes: ['24', '120', '48', '60'], correta: 0, explicacao: 'Ana fixa na 1ª posição ⇒ 4! = 24 formas para as demais.' },
          { enunciado: 'Quantos números <strong>ímpares</strong> de <strong>3 algarismos distintos</strong> podem ser formados com <strong>{1; 2; 3; 4; 5}</strong>?', opcoes: ['36', '60', '24', '48'], correta: 0, explicacao: 'Começamos pela restrição (unidade): 3 ímpares (1, 3, 5) × 4 × 3 = 36.' },
          { enunciado: 'Em uma sala com <strong>5 portas</strong>, de quantas maneiras uma pessoa pode <strong>entrar por uma porta e sair por outra diferente</strong>?', opcoes: ['20', '25', '10', '15'], correta: 0, explicacao: '5 opções de entrada × 4 opções de saída = 20.' },
          { enunciado: 'Quantos <strong>anagramas</strong> da palavra <strong>PRAIA</strong> existem (atenção às duas letras A repetidas)?', opcoes: ['60', '120', '24', '30'], correta: 0, explicacao: '5! / 2! = 120 / 2 = 60.' },
          { enunciado: 'Quantos números de <strong>4 algarismos</strong> existem no sistema decimal (de 1000 a 9999)?', opcoes: ['9.000', '10.000', '8.999', '4.536'], correta: 0, explicacao: '9 × 10 × 10 × 10 = 9.000.' },
          { enunciado: 'De quantas maneiras podemos escolher um <strong>presidente e um vice-presidente</strong> em uma comissão de <strong>8 pessoas</strong>?', opcoes: ['56', '64', '28', '16'], correta: 0, explicacao: '8 × 7 = 56 (a ordem importa pois os cargos são distintos).' }
        ]
      }
    },

    'l8-painel-prob': {
      idAtividade: 'lab-mod-166-168-probabilidade',
      titulo: 'Desafio: Probabilidade',
      tituloTop5: 'Desafio de Probabilidade (Mód. 166–168)',
      banco: {
        nivel1: [
          { enunciado: 'A probabilidade de um evento A ocorrer em um espaço amostral equiprovável Ω é dada por:', opcoes: ['P(A) = n(A) / n(Ω)', 'P(A) = n(Ω) / n(A)', 'P(A) = n(A) + n(Ω)', 'P(A) = n(A) · n(Ω)'], correta: 0, explicacao: 'Razão entre o número de casos favoráveis e o número total de casos possíveis.' },
          { enunciado: 'Ao lançar um <strong>dado comum</strong> de 6 faces, qual é a probabilidade de sair o número <strong>5</strong>?', opcoes: [fr('1', '6'), fr('5', '6'), fr('1', '5'), fr('1', '2')], correta: 0, explicacao: '1 caso favorável em 6 possíveis: 1/6.' },
          { enunciado: 'Ao lançar um dado comum, qual é a probabilidade de sair um número <strong>par</strong>?', opcoes: ['50% (' + fr('1', '2') + ')', fr('1', '6'), fr('1', '3'), fr('2', '3')], correta: 0, explicacao: 'Pares {2, 4, 6} = 3/6 = 1/2 = 50%.' },
          { enunciado: 'A probabilidade de um <strong>evento impossível</strong> é sempre:', opcoes: ['0 (0%)', '1 (100%)', '0,5 (50%)', '−1'], correta: 0, explicacao: 'Se não há casos favoráveis, P(∅) = 0.' },
          { enunciado: 'A probabilidade de um <strong>evento certo</strong> é sempre:', opcoes: ['1 (100%)', '0 (0%)', '0,5 (50%)', '∞'], correta: 0, explicacao: 'Quando todos os casos são favoráveis, P(Ω) = 1 = 100%.' },
          { enunciado: 'Uma urna tem <strong>3 bolas azuis</strong> e <strong>7 bolas vermelhas</strong>. Qual é a probabilidade de sortear uma bola <strong>azul</strong>?', opcoes: ['30%', '70%', '3%', '42%'], correta: 0, explicacao: '3 / 10 = 0,30 = 30%.' },
          { enunciado: 'Se a probabilidade de chover amanhã é <strong>35%</strong>, qual é a probabilidade de <strong>não chover</strong> (evento complementar)?', opcoes: ['65%', '35%', '75%', '55%'], correta: 0, explicacao: 'P(Ā) = 100% − 35% = 65%.' },
          { enunciado: 'Ao lançar um dado comum, qual é a probabilidade de sair um número <strong>maior que 4</strong>?', opcoes: [fr('1', '3'), fr('1', '2'), fr('2', '3'), fr('1', '6')], correta: 0, explicacao: 'Maiores que 4: {5, 6} ⇒ 2/6 = 1/3.' },
          { enunciado: 'O valor numérico de qualquer probabilidade <strong>P(A)</strong> está sempre compreendido entre:', opcoes: ['0 e 1 (inclusive)', '−1 e 1', '1 e 100', '0 e ∞'], correta: 0, explicacao: 'Sempre vale 0 ≤ P(A) ≤ 1 (ou 0% a 100%).' }
        ],
        nivel2: [
          { enunciado: 'Ao lançar <strong>2 moedas</strong> honestas, qual é a probabilidade de saírem <strong>duas caras</strong>?', opcoes: ['25% (' + fr('1', '4') + ')', '50% (' + fr('1', '2') + ')', '75%', '12,5%'], correta: 0, explicacao: 'Ω = {CC, CK, KC, KK}; apenas 1/4 = 25%.' },
          { enunciado: 'Ao lançar <strong>2 dados</strong> comuns, qual é a probabilidade de a soma das faces ser igual a <strong>7</strong>?', opcoes: [fr('1', '6'), fr('1', '12'), fr('7', '36'), fr('1', '9')], correta: 0, explicacao: '6 pares somam 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) ⇒ 6/36 = 1/6.' },
          { enunciado: 'De um baralho comum de <strong>52 cartas</strong> (4 naipes de 13 cartas), qual é a probabilidade de retirar um <strong>Ás</strong>?', opcoes: [fr('1', '13'), fr('1', '52'), fr('1', '4'), fr('4', '13')], correta: 0, explicacao: 'Há 4 ases em 52 cartas: 4/52 = 1/13.' },
          { enunciado: 'Sorteia-se uma letra ao acaso da palavra <strong>MATEMATICA</strong> (10 letras). Qual é a probabilidade de ser a letra <strong>A</strong>?', opcoes: ['30%', '20%', '40%', '10%'], correta: 0, explicacao: 'A letra A aparece 3 vezes em 10: 3/10 = 30%.' },
          { enunciado: 'Uma caixa contém cartões numerados de <strong>1 a 20</strong>. Qual é a probabilidade de sortear um <strong>múltiplo de 4</strong>?', opcoes: ['25%', '20%', '30%', '15%'], correta: 0, explicacao: '{4, 8, 12, 16, 20} = 5/20 = 25%.' },
          { enunciado: 'Ao lançar <strong>2 dados</strong>, qual é a probabilidade de saírem <strong>números iguais</strong> nas duas faces?', opcoes: [fr('1', '6'), fr('1', '36'), fr('1', '12'), fr('1', '3')], correta: 0, explicacao: '6 duplas {(1,1)...(6,6)} em 36 ⇒ 6/36 = 1/6.' },
          { enunciado: 'Uma urna tem <strong>4 bolas brancas</strong>, <strong>5 pretas</strong> e <strong>6 verdes</strong>. Qual é a probabilidade de sortear uma bola que <strong>NÃO seja preta</strong>?', opcoes: [fr('2', '3'), fr('1', '3'), fr('2', '5'), fr('3', '5')], correta: 0, explicacao: 'Total 15; não pretas = 10 ⇒ 10/15 = 2/3.' },
          { enunciado: 'Ao lançar <strong>3 moedas</strong>, qual é a probabilidade de saírem <strong>3 coroas</strong>?', opcoes: [fr('1', '8'), fr('1', '4'), fr('1', '6'), fr('3', '8')], correta: 0, explicacao: '(1/2) · (1/2) · (1/2) = 1/8.' },
          { enunciado: 'De 1 a 10, qual é a probabilidade de sortear um número <strong>primo</strong>?', opcoes: ['40%', '50%', '30%', '60%'], correta: 0, explicacao: 'Primos de 1 a 10: {2, 3, 5, 7} ⇒ 4/10 = 40%.' }
        ],
        nivel3: [
          { enunciado: 'Ao lançar <strong>2 dados</strong>, qual é a probabilidade de a soma ser <strong>maior ou igual a 10</strong>?', opcoes: [fr('1', '6'), fr('1', '9'), fr('1', '12'), fr('5', '36')], correta: 0, explicacao: 'Soma 10 (3 casos), 11 (2 casos), 12 (1 caso) ⇒ 6/36 = 1/6.' },
          { enunciado: 'Uma urna tem <strong>4 bolas azuis</strong> e <strong>6 vermelhas</strong>. Retiram-se <strong>2 bolas sem reposição</strong>. Qual é a probabilidade de ambas serem <strong>azuis</strong>?', opcoes: [fr('2', '15'), fr('4', '25'), fr('1', '5'), fr('1', '10')], correta: 0, explicacao: '(4/10) × (3/9) = 12/90 = 2/15.' },
          { enunciado: 'Ao lançar <strong>3 moedas</strong>, qual é a probabilidade de sair <strong>pelo menos 1 cara</strong>?', opcoes: [fr('7', '8'), fr('1', '8'), fr('3', '4'), fr('1', '2')], correta: 0, explicacao: 'Pelo complementar: 1 − P(nenhuma cara) = 1 − 1/8 = 7/8.' },
          { enunciado: 'Em uma turma de <strong>40 alunos</strong>, 24 gostam de Matemática, 20 de Física e <strong>10 gostam de ambas</strong>. Escolhendo 1 aluno ao acaso, qual a probabilidade de gostar de <strong>pelo menos uma das duas</strong>?', opcoes: ['85%', '100%', '75%', '60%'], correta: 0, explicacao: '24 + 20 − 10 = 34 alunos; 34/40 = 85%.' },
          { enunciado: 'Um dado e uma moeda são lançados juntos. Qual é a probabilidade de sair <strong>cara E um múltiplo de 3</strong>?', opcoes: [fr('1', '6'), fr('1', '3'), fr('1', '4'), fr('1', '12')], correta: 0, explicacao: '(1/2) × (2/6) = 2/12 = 1/6.' },
          { enunciado: 'Dois eventos independentes têm probabilidades <strong>P(A) = 0,4</strong> e <strong>P(B) = 0,5</strong>. Qual é a probabilidade de <strong>ambos ocorrerem</strong>?', opcoes: ['20%', '90%', '10%', '45%'], correta: 0, explicacao: '0,4 × 0,5 = 0,20 = 20%.' },
          { enunciado: 'Uma urna tem <strong>5 bolas numeradas de 1 a 5</strong>. Retiram-se duas bolas com reposição. Qual a probabilidade de a soma ser <strong>par</strong>?', opcoes: [fr('13', '25'), fr('12', '25'), fr('1', '2'), fr('3', '5')], correta: 0, explicacao: 'Par+Par (2×2=4) + Ímpar+Ímpar (3×3=9) = 13/25.' },
          { enunciado: 'De 1 a 30, sorteia-se um número ao acaso. Qual é a probabilidade de ser <strong>múltiplo de 3 ou de 5</strong>?', opcoes: [fr('7', '15'), fr('8', '15'), fr('1', '2'), fr('2', '5')], correta: 0, explicacao: 'Múlt. 3 (10) + Múlt. 5 (6) − Múlt. 15 (2) = 14 ⇒ 14/30 = 7/15.' },
          { enunciado: 'Um arqueiro acerta o alvo com probabilidade <strong>0,8</strong> em cada disparo independente. Qual é a probabilidade de ele <strong>errar dois disparos seguidos</strong>?', opcoes: ['4%', '20%', '16%', '40%'], correta: 0, explicacao: '0,2 × 0,2 = 0,04 = 4%.' }
        ]
      }
    }
  };

  function montarDesafiosL8G11() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l8g11-desafio-box"></div><div id="l8g11-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l8g11-desafio-box',
        top5ContainerId: 'l8g11-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL8G11);
  window.CMAT_DESAFIOS_L8_G11 = CONFIGS;
})();
