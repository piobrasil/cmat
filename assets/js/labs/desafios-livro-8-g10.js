/* =========================================================================
   CMAT — Desafios Universais do Livro 8 • Grupo 10 (5 Laboratórios × 27q = 135q)
   Módulos 145–146, 147–150, 151, 152–153, 154–156
   Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function fr(n, d) { return '<span class="frac"><span class="num">' + n + '</span><span class="den">' + d + '</span></span>'; }

  var CONFIGS = {
    'l8-painel-tab': {
      idAtividade: 'lab-mod-145-146-tabelas-frequencia',
      titulo: 'Desafio: Organização de Dados em Tabelas',
      tituloTop5: 'Desafio de Tabelas de Frequência (Mód. 145–146)',
      banco: {
        nivel1: [
          { enunciado: 'Em uma pesquisa estatística, o conjunto formado por <strong>todos</strong> os elementos investigados chama-se:', opcoes: ['População', 'Amostra', 'Frequência relativa', 'Amplitude'], correta: 0, explicacao: 'A população é o conjunto completo; a amostra é um subconjunto representativo dela.' },
          { enunciado: 'O subconjunto representativo retirado da população para realizar uma pesquisa chama-se:', opcoes: ['Amostra', 'População', 'Rol', 'Moda'], correta: 0, explicacao: 'Quando não é possível consultar toda a população, analisa-se uma amostra.' },
          { enunciado: 'A organização dos dados numéricos em ordem crescente ou decrescente chama-se:', opcoes: ['Rol', 'Frequência absoluta', 'Classe', 'Amplitude'], correta: 0, explicacao: 'Rol é a lista dos dados ordenados do menor para o maior (ou vice-versa).' },
          { enunciado: 'O número de vezes que um determinado valor aparece em uma pesquisa é a sua:', opcoes: ['Frequência absoluta (FA)', 'Frequência relativa (FR)', 'Amplitude total', 'Média'], correta: 0, explicacao: 'Frequência absoluta (FA) é a contagem direta de ocorrências.' },
          { enunciado: 'Em uma turma de <strong>40 alunos</strong>, <strong>10</strong> preferem futebol. Qual é a <strong>frequência relativa</strong> dessa preferência?', opcoes: ['25%', '10%', '40%', '4%'], correta: 0, explicacao: '10 / 40 = 0,25 = 25%.' },
          { enunciado: 'A soma de todas as <strong>frequências relativas percentuais</strong> de uma tabela completa é sempre igual a:', opcoes: ['100%', '50%', '360%', '10%'], correta: 0, explicacao: 'A soma das frações das partes equivale ao todo: 1 = 100%.' },
          { enunciado: 'A variável <strong>“cor dos olhos”</strong> é classificada como:', opcoes: ['Qualitativa nominal', 'Qualitativa ordinal', 'Quantitativa discreta', 'Quantitativa contínua'], correta: 0, explicacao: 'Cores são categorias sem hierarquia natural (qualitativa nominal).' },
          { enunciado: 'A variável <strong>“número de irmãos”</strong> é classificada como:', opcoes: ['Quantitativa discreta', 'Quantitativa contínua', 'Qualitativa nominal', 'Qualitativa ordinal'], correta: 0, explicacao: 'É resultante de contagem em números inteiros (discreta).' },
          { enunciado: 'Qual é a <strong>amplitude total</strong> do conjunto de notas <strong>{4; 6; 7; 9; 10}</strong>?', opcoes: ['6', '10', '4', '7'], correta: 0, explicacao: 'Amplitude = maior valor − menor valor = 10 − 4 = 6.' }
        ],
        nivel2: [
          { enunciado: 'A variável <strong>“grau de satisfação: ruim, regular, bom, ótimo”</strong> é classificada como:', opcoes: ['Qualitativa ordinal', 'Qualitativa nominal', 'Quantitativa discreta', 'Quantitativa contínua'], correta: 0, explicacao: 'É uma qualidade que possui ordem natural de intensidade (ordinal).' },
          { enunciado: 'A variável <strong>“altura de um atleta (em metros)”</strong> é classificada como:', opcoes: ['Quantitativa contínua', 'Quantitativa discreta', 'Qualitativa ordinal', 'Qualitativa nominal'], correta: 0, explicacao: 'Resulta de medição podendo assumir qualquer valor real em um intervalo (contínua).' },
          { enunciado: 'Em uma pesquisa com <strong>50 entrevistados</strong>, uma resposta teve frequência relativa de <strong>36%</strong>. Qual foi sua <strong>frequência absoluta</strong>?', opcoes: ['18', '36', '14', '25'], correta: 0, explicacao: '36% de 50 = 0,36 × 50 = 18.' },
          { enunciado: 'Numa tabela com classes de amplitude 5, o intervalo <strong>10 ⊢ 15</strong> inclui:', opcoes: ['O 10, mas não inclui o 15', 'Tanto o 10 quanto o 15', 'O 15, mas não inclui o 10', 'Nem o 10 nem o 15'], correta: 0, explicacao: 'O símbolo ⊢ indica fechado à esquerda (≥ 10) e aberto à direita (< 15).' },
          { enunciado: 'Qual é o <strong>ponto médio</strong> da classe <strong>20 ⊢ 30</strong>?', opcoes: ['25', '20', '30', '10'], correta: 0, explicacao: '(20 + 30) / 2 = 25.' },
          { enunciado: 'Se a frequência absoluta de uma categoria é <strong>12</strong> e corresponde a <strong>15%</strong> do total, quantas pessoas participaram da pesquisa?', opcoes: ['80', '60', '100', '180'], correta: 0, explicacao: '0,15 · N = 12 ⇒ N = 12 / 0,15 = 80.' },
          { enunciado: 'Em uma tabela com 3 classes de frequências absolutas <strong>6, 14 e 10</strong>, qual é a <strong>frequência acumulada</strong> até a 2ª classe?', opcoes: ['20', '14', '30', '6'], correta: 0, explicacao: '6 + 14 = 20.' },
          { enunciado: 'Numa tabela de 200 itens, as frequências relativas de três categorias são <strong>20%, 35% e 25%</strong>. Quantos itens estão na 4ª e última categoria?', opcoes: ['40', '20', '50', '60'], correta: 0, explicacao: 'Faltam 100% − 80% = 20%; 20% de 200 = 40.' },
          { enunciado: 'Uma pesquisa que entrevista <strong>100% da população</strong> (como o Censo do IBGE) é chamada de pesquisa:', opcoes: ['Censitária', 'Amostral', 'Aleatória simples', 'Estratificada'], correta: 0, explicacao: 'Pesquisa censitária abrange todos os indivíduos da população.' }
        ],
        nivel3: [
          { enunciado: 'Uma distribuição tem amplitude total <strong>42</strong> e será dividida em <strong>6 classes</strong> de mesma amplitude. Qual será a amplitude de cada classe?', opcoes: ['7', '6', '8', '5'], correta: 0, explicacao: '42 / 6 = 7.' },
          { enunciado: 'Numa tabela de <strong>250 alunos</strong>, a frequência acumulada até a nota 7 é <strong>175</strong>. Qual porcentagem dos alunos tirou <strong>acima de 7</strong>?', opcoes: ['30%', '70%', '25%', '35%'], correta: 0, explicacao: 'Acima de 7: 250 − 175 = 75 alunos; 75 / 250 = 0,30 = 30%.' },
          { enunciado: 'Numa tabela de dupla entrada, 60% dos <strong>150</strong> estudantes são do 9º ano, e <strong>40% dos alunos do 9º ano</strong> praticam natação. Quantos alunos do 9º ano praticam natação?', opcoes: ['36', '60', '90', '24'], correta: 0, explicacao: '9º ano = 90 alunos; 40% de 90 = 36.' },
          { enunciado: 'Em uma amostra, o menor dado é <strong>12</strong>, a amplitude de cada classe é <strong>8</strong> e há <strong>5 classes</strong>. Qual é o limite superior da 5ª classe?', opcoes: ['52', '40', '44', '60'], correta: 0, explicacao: '12 + 5 · 8 = 12 + 40 = 52.' },
          { enunciado: 'A frequência relativa acumulada até a 3ª classe é <strong>0,84</strong> e até a 2ª classe é <strong>0,59</strong>. Qual é a frequência relativa da <strong>3ª classe</strong>?', opcoes: ['25%', '84%', '59%', '16%'], correta: 0, explicacao: '0,84 − 0,59 = 0,25 = 25%.' },
          { enunciado: 'Numa escola de <strong>800 alunos</strong>, desejamos uma amostra estratificada de <strong>10%</strong>. Se o 9º ano tem <strong>160 alunos</strong>, quantos alunos do 9º ano devem compor a amostra?', opcoes: ['16', '80', '20', '32'], correta: 0, explicacao: '10% de 160 = 16 alunos.' },
          { enunciado: 'Qual tipo de pesquisa evita viés quando a população tem subgrupos distintos (ex.: turmas diferentes) garantindo proporcionalidade?', opcoes: ['Amostragem estratificada', 'Amostragem por conveniência', 'Rol simples', 'Tabela nominal'], correta: 0, explicacao: 'A amostragem estratificada preserva a proporção de cada estrato na amostra.' },
          { enunciado: 'Se aumentarmos <strong>todos</strong> os valores de um conjunto de dados em <strong>+10</strong>, o que acontece com a <strong>amplitude total</strong>?', opcoes: ['Permanece exatamente a mesma', 'Aumenta em 10', 'Aumenta em 20', 'Multiplica por 10'], correta: 0, explicacao: '(máx + 10) − (mín + 10) = máx − mín (inalterada).' },
          { enunciado: 'Se a 1ª classe é <strong>150 ⊢ 156</strong>, qual é o ponto médio da <strong>3ª classe</strong> (mantendo amplitude constante)?', opcoes: ['165', '162', '168', '159'], correta: 0, explicacao: 'Classes: 150⊢156, 156⊢162, 162⊢168 ⇒ ponto médio = (162 + 168)/2 = 165.' }
        ]
      }
    },

    'l8-painel-graf': {
      idAtividade: 'lab-mod-147-150-estudo-graficos',
      titulo: 'Desafio: Leitura e Construção de Gráficos',
      tituloTop5: 'Desafio de Estudo de Gráficos (Mód. 147–150)',
      banco: {
        nivel1: [
          { enunciado: 'Qual gráfico é mais indicado para mostrar a <strong>evolução de uma grandeza ao longo do tempo</strong> (ex.: temperatura mês a mês)?', opcoes: ['Gráfico de linhas (segmentos)', 'Gráfico de setores (pizza)', 'Pictograma sem eixo', 'Tabela de rol'], correta: 0, explicacao: 'O gráfico de linhas destaca tendências de crescimento e queda ao longo do tempo.' },
          { enunciado: 'Em um <strong>gráfico de setores (pizza)</strong>, a soma de todos os ângulos centrais é sempre igual a:', opcoes: ['360°', '180°', '100°', '90°'], correta: 0, explicacao: 'O círculo completo corresponde a 360° (100% dos dados).' },
          { enunciado: 'Em um gráfico de setores, uma categoria que representa <strong>25%</strong> do total tem ângulo central igual a:', opcoes: ['90°', '25°', '45°', '180°'], correta: 0, explicacao: '25% de 360° = 360° / 4 = 90°.' },
          { enunciado: 'Em um gráfico de setores, um ângulo central de <strong>180°</strong> corresponde a qual porcentagem?', opcoes: ['50%', '25%', '100%', '75%'], correta: 0, explicacao: '180° / 360° = 1/2 = 50%.' },
          { enunciado: 'Qual gráfico utiliza <strong>retângulos justapostos (colados sem espaço)</strong> para representar variáveis contínuas agrupadas em intervalos de classe?', opcoes: ['Histograma', 'Gráfico de setores', 'Gráfico de colunas separadas', 'Pictograma'], correta: 0, explicacao: 'No histograma, as barras são coladas porque os intervalos de classe são contínuos.' },
          { enunciado: 'Em um gráfico de setores, <strong>10%</strong> corresponde a qual ângulo central?', opcoes: ['36°', '10°', '72°', '18°'], correta: 0, explicacao: '0,10 × 360° = 36°.' },
          { enunciado: 'Qual gráfico usa <strong>ícones ou desenhos</strong> proporcionais às quantidades representadas?', opcoes: ['Pictograma', 'Histograma', 'Polígono de frequências', 'Gráfico de dispersão'], correta: 0, explicacao: 'Pictogramas empregam símbolos/imagens para facilitar a leitura visual.' },
          { enunciado: 'Se um gráfico de colunas tem o <strong>eixo vertical começando em 80</strong> em vez de 0, o que pode acontecer na leitura visual?', opcoes: ['As diferenças entre as barras parecem exageradas', 'As colunas somem', 'A soma passa de 100%', 'O gráfico vira histograma'], correta: 0, explicacao: 'Truncar o eixo vertical distorce visualmente a proporção entre as alturas.' },
          { enunciado: 'Qual gráfico é ideal para comparar a <strong>proporção de cada parte em relação ao todo</strong> quando há poucas categorias?', opcoes: ['Gráfico de setores', 'Gráfico de linhas', 'Histograma', 'Diagrama de ramos'], correta: 0, explicacao: 'O gráfico de setores evidencia imediatamente a fatia de cada categoria no total.' }
        ],
        nivel2: [
          { enunciado: 'Em um gráfico de setores, uma fatia tem <strong>72°</strong>. Qual porcentagem do total ela representa?', opcoes: ['20%', '25%', '15%', '30%'], correta: 0, explicacao: '72° / 360° = 1/5 = 20%.' },
          { enunciado: 'Num gráfico de setores com <strong>120 entrevistados</strong>, uma categoria recebeu <strong>30 votos</strong>. Qual é o seu ângulo central?', opcoes: ['90°', '30°', '60°', '120°'], correta: 0, explicacao: '(30 / 120) × 360° = (1/4) × 360° = 90°.' },
          { enunciado: 'Qual é o ângulo central correspondente a <strong>15%</strong> em um gráfico de setores?', opcoes: ['54°', '45°', '36°', '60°'], correta: 0, explicacao: '0,15 × 360° = 54°.' },
          { enunciado: 'Em um pictograma, cada ícone de livro representa <strong>25 livros</strong>. Se uma escola exibe <strong>6 ícones e meio</strong>, quantos livros ela possui?', opcoes: ['162,5 (ou 162 a 163)', '150', '175', '125'], correta: 0, explicacao: '6,5 × 25 = 162,5.' },
          { enunciado: 'Em um gráfico de linhas de vendas, janeiro vendeu <strong>200</strong> e fevereiro vendeu <strong>250</strong>. Qual foi o <strong>crescimento percentual</strong>?', opcoes: ['25%', '50%', '20%', '12,5%'], correta: 0, explicacao: '(250 − 200)/200 = 50/200 = 25%.' },
          { enunciado: 'Um setor circular de <strong>144°</strong> em uma pesquisa com <strong>500 pessoas</strong> representa quantas pessoas?', opcoes: ['200', '144', '250', '150'], correta: 0, explicacao: '144°/360° = 40%; 40% de 500 = 200.' },
          { enunciado: 'O gráfico obtido ligando os <strong>pontos médios do topo</strong> de cada barra de um histograma chama-se:', opcoes: ['Polígono de frequências', 'Gráfico de setores', 'Pictograma', 'Gráfico de barras empilhadas'], correta: 0, explicacao: 'O polígono de frequências conecta os pontos médios superiores das barras do histograma.' },
          { enunciado: 'Em um gráfico de setores, três fatias medem <strong>108°</strong>, <strong>90°</strong> e <strong>54°</strong>. Quanto mede a 4ª e última fatia?', opcoes: ['108°', '118°', '98°', '72°'], correta: 0, explicacao: '360° − (108° + 90° + 54°) = 360° − 252° = 108°.' },
          { enunciado: 'No gráfico de linhas, um segmento <strong>horizontal</strong> entre dois meses consecutivos indica:', opcoes: ['Estabilidade (variação nula)', 'Queda brusca', 'Crescimento constante', 'Valor igual a zero'], correta: 0, explicacao: 'Linha horizontal significa que o valor não mudou de um período para o outro.' }
        ],
        nivel3: [
          { enunciado: 'Num gráfico de setores, o setor A tem <strong>126°</strong> e representa <strong>70 alunos</strong>. Quantos alunos participaram da pesquisa ao todo?', opcoes: ['200', '180', '250', '140'], correta: 0, explicacao: '126°/360° = 0,35; 0,35·N = 70 ⇒ N = 200.' },
          { enunciado: 'Em um histograma, as alturas das 4 classes são <strong>4, 12, 16 e 8</strong>. Qual porcentagem dos dados está na <strong>classe modal</strong>?', opcoes: ['40%', '30%', '16%', '50%'], correta: 0, explicacao: 'Total = 40; classe modal = 16 ⇒ 16/40 = 40%.' },
          { enunciado: 'Num gráfico de linhas, a produção subiu de <strong>400</strong> para <strong>520</strong> em março e caiu <strong>25%</strong> em abril. Qual foi a produção em abril?', opcoes: ['390', '400', '420', '360'], correta: 0, explicacao: '75% de 520 = 390.' },
          { enunciado: 'Num gráfico de barras duplas, a Turma A teve <strong>18</strong> acertos e a Turma B teve <strong>24</strong>. Qual porcentagem a Turma B superou a Turma A (aprox.)?', opcoes: ['33,3%', '25%', '6%', '40%'], correta: 0, explicacao: '(24 − 18)/18 = 6/18 = 1/3 ≈ 33,3%.' },
          { enunciado: 'Se um setor de um gráfico circular representa <strong>3/8</strong> do total, qual é o seu ângulo central?', opcoes: ['135°', '120°', '150°', '108°'], correta: 0, explicacao: '(3/8) × 360° = 3 × 45° = 135°.' },
          { enunciado: 'Em um gráfico de setores, a diferença entre duas fatias é <strong>54°</strong>. Que diferença percentual isso representa?', opcoes: ['15%', '12%', '18%', '20%'], correta: 0, explicacao: '54° / 360° = 0,15 = 15%.' },
          { enunciado: 'Um gráfico de colunas mostra faturamento de <strong>R$ 80 mil</strong> em 2025 e <strong>R$ 100 mil</strong> em 2026, mas usa uma moeda 2D cujo raio dobrou. Qual o erro visual?', opcoes: ['A área da moeda quadruplicou (+300%) quando o aumento real foi de apenas 25%', 'Nenhum erro, o raio sempre deve dobrar', 'A área dobrou corretamente', 'O eixo horizontal está invertido'], correta: 0, explicacao: 'Dobrar dimensões lineares de ícones 2D quadruplica a área, distorcendo a percepção.' },
          { enunciado: 'Num gráfico de setores de <strong>900 votos</strong>, o candidato X teve <strong>225 votos</strong> e Y teve <strong>300 votos</strong>. Qual é o ângulo central somado de X + Y?', opcoes: ['210°', '180°', '200°', '240°'], correta: 0, explicacao: '(525 / 900) × 360° = 525 × 0,4 = 210°.' },
          { enunciado: 'Em um histograma de idades, a barra <strong>10 ⊢ 14</strong> tem altura <strong>6</strong> e <strong>14 ⊢ 18</strong> tem altura <strong>14</strong>. Quantos indivíduos têm <strong>menos de 18 anos</strong> (se não há barras anteriores)?', opcoes: ['20', '14', '6', '18'], correta: 0, explicacao: 'Soma das frequências até 18 (exclusive): 6 + 14 = 20.' }
        ]
      }
    },

    'l8-painel-luc': {
      idAtividade: 'lab-mod-151-lucro-prejuizo',
      titulo: 'Desafio: Lucro, Prejuízo, Acréscimos e Descontos',
      tituloTop5: 'Desafio de Lucro e Prejuízo (Mód. 151)',
      banco: {
        nivel1: [
          { enunciado: 'Um produto custou <strong>R$ 80</strong> e foi vendido por <strong>R$ 100</strong>. Qual foi o <strong>lucro percentual sobre o custo</strong>?', opcoes: ['25%', '20%', '80%', '15%'], correta: 0, explicacao: 'Lucro = 20; 20 / 80 = 0,25 = 25%.' },
          { enunciado: 'Um tênis de <strong>R$ 200</strong> recebeu <strong>15% de desconto</strong>. Qual é o novo preço?', opcoes: ['R$ 170', 'R$ 185', 'R$ 160', 'R$ 175'], correta: 0, explicacao: '200 × 0,85 = R$ 170.' },
          { enunciado: 'Uma bicicleta de <strong>R$ 500</strong> teve um <strong>acréscimo de 12%</strong>. Qual é o novo preço?', opcoes: ['R$ 560', 'R$ 512', 'R$ 550', 'R$ 620'], correta: 0, explicacao: '500 × 1,12 = R$ 560.' },
          { enunciado: 'Qual é o <strong>fator multiplicativo</strong> correspondente a um <strong>aumento de 18%</strong>?', opcoes: ['1,18', '0,18', '0,82', '1,80'], correta: 0, explicacao: '1 + 0,18 = 1,18.' },
          { enunciado: 'Qual é o <strong>fator multiplicativo</strong> correspondente a um <strong>desconto de 30%</strong>?', opcoes: ['0,70', '0,30', '1,30', '0,07'], correta: 0, explicacao: '1 − 0,30 = 0,70.' },
          { enunciado: 'Um objeto comprado por <strong>R$ 120</strong> foi vendido por <strong>R$ 90</strong>. Qual foi o <strong>prejuízo percentual sobre o custo</strong>?', opcoes: ['25%', '30%', '33,3%', '20%'], correta: 0, explicacao: 'Prejuízo = 30; 30 / 120 = 25%.' },
          { enunciado: 'Um produto de <strong>R$ 150</strong> está com <strong>20% de desconto</strong>. Quanto o cliente economiza em reais?', opcoes: ['R$ 30', 'R$ 20', 'R$ 120', 'R$ 15'], correta: 0, explicacao: '20% de 150 = R$ 30.' },
          { enunciado: 'Se <strong>Preço de Venda = Preço de Custo + Lucro</strong>, e o custo é <strong>R$ 60</strong> com lucro de <strong>40% sobre o custo</strong>, qual é o preço de venda?', opcoes: ['R$ 84', 'R$ 100', 'R$ 74', 'R$ 96'], correta: 0, explicacao: '60 × 1,40 = R$ 84.' },
          { enunciado: 'Um produto que custava <strong>R$ 50</strong> passou a custar <strong>R$ 65</strong>. Qual foi o percentual de aumento?', opcoes: ['30%', '15%', '25%', '35%'], correta: 0, explicacao: '15 / 50 = 0,30 = 30%.' }
        ],
        nivel2: [
          { enunciado: 'Um produto sofreu <strong>dois aumentos sucessivos de 10%</strong>. Qual foi o aumento total acumulado?', opcoes: ['21%', '20%', '22%', '11%'], correta: 0, explicacao: '1,10 × 1,10 = 1,21 ⇒ +21%.' },
          { enunciado: 'Um produto sofreu <strong>dois descontos sucessivos de 20%</strong>. Qual foi o desconto total equivalente?', opcoes: ['36%', '40%', '32%', '44%'], correta: 0, explicacao: '0,80 × 0,80 = 0,64 ⇒ desconto de 1 − 0,64 = 36%.' },
          { enunciado: 'Um item subiu <strong>20%</strong> e depois caiu <strong>20%</strong>. Em relação ao preço inicial, o preço final ficou:', opcoes: ['4% menor', 'Igual ao inicial', '4% maior', '2% menor'], correta: 0, explicacao: '1,20 × 0,80 = 0,96 ⇒ 4% menor.' },
          { enunciado: 'Após um <strong>desconto de 20%</strong>, uma jaqueta custou <strong>R$ 240</strong>. Qual era o preço original antes do desconto?', opcoes: ['R$ 300', 'R$ 288', 'R$ 260', 'R$ 320'], correta: 0, explicacao: '0,80 · P = 240 ⇒ P = 240 / 0,80 = R$ 300.' },
          { enunciado: 'Após um <strong>aumento de 25%</strong>, um aluguel passou a custar <strong>R$ 1.500</strong>. Qual era o valor anterior?', opcoes: ['R$ 1.200', 'R$ 1.125', 'R$ 1.250', 'R$ 1.300'], correta: 0, explicacao: '1,25 · P = 1500 ⇒ P = 1500 / 1,25 = R$ 1.200.' },
          { enunciado: 'Um comerciante vende um produto por <strong>R$ 150</strong> obtendo lucro de <strong>25% sobre o preço de custo</strong>. Qual foi o custo?', opcoes: ['R$ 120', 'R$ 112,50', 'R$ 125', 'R$ 100'], correta: 0, explicacao: '1,25 · C = 150 ⇒ C = R$ 120.' },
          { enunciado: 'Um produto teve aumento de <strong>50%</strong> seguido de desconto de <strong>20%</strong>. Qual foi a variação líquida final?', opcoes: ['Aumento de 20%', 'Aumento de 30%', 'Aumento de 25%', 'Aumento de 10%'], correta: 0, explicacao: '1,50 × 0,80 = 1,20 ⇒ aumento líquido de 20%.' },
          { enunciado: 'Um livro comprado por <strong>R$ 40</strong> é vendido com lucro de <strong>20% sobre o preço de venda</strong>. Qual é o preço de venda?', opcoes: ['R$ 50', 'R$ 48', 'R$ 52', 'R$ 60'], correta: 0, explicacao: 'V − 0,20V = 40 ⇒ 0,80V = 40 ⇒ V = R$ 50.' },
          { enunciado: 'Um produto teve seu preço <strong>dobrado</strong> (+100%). Qual desconto percentual o faz voltar exatamente ao preço inicial?', opcoes: ['50%', '100%', '25%', '75%'], correta: 0, explicacao: '2P × 0,50 = P ⇒ desconto de 50%.' }
        ],
        nivel3: [
          { enunciado: 'Um produto sofreu desconto de <strong>20%</strong>. Qual aumento percentual sobre o preço novo o traz de volta ao valor original?', opcoes: ['25%', '20%', '30%', '16%'], correta: 0, explicacao: '1 / 0,80 = 1,25 ⇒ aumento de 25%.' },
          { enunciado: 'Uma loja aumenta os preços em <strong>25%</strong> e anuncia <strong>20% de desconto</strong> no pagamento à vista. Em relação ao preço original, o cliente paga:', opcoes: ['Exatamente o mesmo preço original (0%)', '5% a mais', '5% a menos', '2% a menos'], correta: 0, explicacao: '1,25 × 0,80 = 1,00 (variação nula).' },
          { enunciado: 'Um lojista comprou <strong>50 camisetas</strong> a <strong>R$ 20</strong> cada. Vendeu 30 com lucro de <strong>50%</strong> e as 20 restantes com prejuízo de <strong>10%</strong>. Qual foi o lucro total em reais?', opcoes: ['R$ 260', 'R$ 300', 'R$ 200', 'R$ 340'], correta: 0, explicacao: 'Lucro nas 30 = 30×10 = 300; prejuízo nas 20 = 20×2 = 40 ⇒ saldo = R$ 260.' },
          { enunciado: 'Um produto custou <strong>R$ 160</strong> e foi vendido com <strong>20% de prejuízo sobre o preço de venda</strong>. Qual foi o preço de venda?', opcoes: ['R$ 133,33 (ou 400/3)', 'R$ 128', 'R$ 140', 'R$ 120'], correta: 0, explicacao: 'V = C − 0,20V ⇒ 1,20V = 160 ⇒ V = 160 / 1,2 = 400/3 ≈ R$ 133,33.' },
          { enunciado: 'Três aumentos sucessivos de <strong>10%</strong> acumulam um aumento total de:', opcoes: ['33,1%', '30%', '31%', '33%'], correta: 0, explicacao: '1,1<sup>3</sup> = 1,331 ⇒ +33,1%.' },
          { enunciado: 'Uma mercadoria de <strong>R$ 400</strong> recebe desconto de <strong>10%</strong> e, sobre o valor restante, mais <strong>15%</strong>. Quanto se paga ao final?', opcoes: ['R$ 306', 'R$ 300', 'R$ 310', 'R$ 296'], correta: 0, explicacao: '400 × 0,90 × 0,85 = 360 × 0,85 = R$ 306.' },
          { enunciado: 'Se o custo de produção subiu <strong>20%</strong> e o preço de venda permaneceu fixo em <strong>R$ 120</strong> (custo inicial R$ 80), de quanto caiu o lucro em reais?', opcoes: ['Caiu R$ 16 (de R$ 40 para R$ 24)', 'Caiu R$ 20', 'Caiu R$ 24', 'Caiu R$ 12'], correta: 0, explicacao: 'Novo custo = 96; novo lucro = 120 − 96 = 24 (caiu 40 − 24 = R$ 16).' },
          { enunciado: 'Qual aumento único equivale a um aumento de <strong>30%</strong> seguido de outro de <strong>20%</strong>?', opcoes: ['56%', '50%', '54%', '60%'], correta: 0, explicacao: '1,30 × 1,20 = 1,56 ⇒ +56%.' },
          { enunciado: 'Um produto foi vendido por <strong>R$ 276</strong> com lucro de <strong>15% sobre o custo</strong>. Qual foi o valor do lucro em reais?', opcoes: ['R$ 36', 'R$ 41,40', 'R$ 30', 'R$ 40'], correta: 0, explicacao: 'C = 276 / 1,15 = 240 ⇒ lucro = 276 − 240 = R$ 36.' }
        ]
      }
    },

    'l8-painel-js': {
      idAtividade: 'lab-mod-152-153-juros-simples',
      titulo: 'Desafio: Juros Simples',
      tituloTop5: 'Desafio de Juros Simples (Mód. 152–153)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a fórmula dos <strong>juros simples</strong> para capital C, taxa i e tempo t?', opcoes: ['J = C · i · t', 'J = C(1 + i)<sup>t</sup>', 'J = C + i + t', 'J = C · i / t'], correta: 0, explicacao: 'No regime simples, os juros são diretamente proporcionais ao capital, taxa e tempo: J = C·i·t.' },
          { enunciado: 'Como se calcula o <strong>montante (M)</strong> a partir do capital (C) e dos juros (J)?', opcoes: ['M = C + J', 'M = C − J', 'M = C · J', 'M = J / C'], correta: 0, explicacao: 'O montante é a soma do capital inicial com os juros gerados: M = C + J.' },
          { enunciado: 'Um capital de <strong>R$ 1.000</strong> aplicado a juros simples de <strong>2% ao mês</strong> durante <strong>5 meses</strong> rende quanto de juros?', opcoes: ['R$ 100', 'R$ 10', 'R$ 200', 'R$ 1.100'], correta: 0, explicacao: 'J = 1000 × 0,02 × 5 = R$ 100.' },
          { enunciado: 'Na aplicação anterior (<strong>C = R$ 1.000</strong> e <strong>J = R$ 100</strong>), qual é o <strong>montante final</strong>?', opcoes: ['R$ 1.100', 'R$ 900', 'R$ 1.010', 'R$ 1.200'], correta: 0, explicacao: 'M = 1000 + 100 = R$ 1.100.' },
          { enunciado: 'Qual é o rendimento de <strong>R$ 500</strong> a juros simples de <strong>3% ao mês</strong> por <strong>4 meses</strong>?', opcoes: ['R$ 60', 'R$ 15', 'R$ 45', 'R$ 80'], correta: 0, explicacao: 'J = 500 × 0,03 × 4 = R$ 60.' },
          { enunciado: 'No regime de juros simples, a taxa de <strong>2% ao mês</strong> equivale a qual taxa <strong>anual</strong>?', opcoes: ['24% ao ano', '12% ao ano', '20% ao ano', '26,8% ao ano'], correta: 0, explicacao: 'Em juros simples, taxas proporcionais são equivalentes: 2% × 12 = 24% a.a.' },
          { enunciado: 'O gráfico do montante <strong>M(t) = C(1 + i·t)</strong> em juros simples em função do tempo é:', opcoes: ['Uma reta crescente (função do 1º grau)', 'Uma parábola', 'Uma curva exponencial', 'Uma reta horizontal'], correta: 0, explicacao: 'Os juros somados a cada período são constantes, gerando crescimento linear.' },
          { enunciado: 'Um capital de <strong>R$ 800</strong> rendeu <strong>R$ 120</strong> de juros. Qual foi o montante resgatado?', opcoes: ['R$ 920', 'R$ 680', 'R$ 812', 'R$ 960'], correta: 0, explicacao: 'M = 800 + 120 = R$ 920.' },
          { enunciado: 'Calcule os juros simples de <strong>R$ 2.000</strong> à taxa de <strong>1,5% ao mês</strong> em <strong>2 meses</strong>:', opcoes: ['R$ 60', 'R$ 30', 'R$ 90', 'R$ 120'], correta: 0, explicacao: 'J = 2000 × 0,015 × 2 = R$ 60.' }
        ],
        nivel2: [
          { enunciado: 'Durante quantos <strong>meses</strong> um capital de <strong>R$ 1.200</strong> a juros simples de <strong>2,5% a.m.</strong> precisa ficar aplicado para render <strong>R$ 180</strong>?', opcoes: ['6 meses', '5 meses', '8 meses', '4 meses'], correta: 0, explicacao: '180 = 1200 × 0,025 × t ⇒ 180 = 30t ⇒ t = 6 meses.' },
          { enunciado: 'Qual <strong>taxa mensal</strong> de juros simples faz <strong>R$ 2.000</strong> renderem <strong>R$ 320</strong> em <strong>8 meses</strong>?', opcoes: ['2% ao mês', '4% ao mês', '1,5% ao mês', '2,5% ao mês'], correta: 0, explicacao: '320 = 2000 · i · 8 ⇒ 16000i = 320 ⇒ i = 0,02 = 2% a.m.' },
          { enunciado: 'Qual <strong>capital</strong> aplicado a juros simples de <strong>4% a.m.</strong> durante <strong>5 meses</strong> gera <strong>R$ 300</strong> de juros?', opcoes: ['R$ 1.500', 'R$ 1.200', 'R$ 1.800', 'R$ 2.000'], correta: 0, explicacao: '300 = C × 0,04 × 5 = 0,20C ⇒ C = R$ 1.500.' },
          { enunciado: 'Um capital de <strong>R$ 600</strong> aplicado a <strong>18% ao ano</strong> (juros simples) durante <strong>4 meses</strong> rende:', opcoes: ['R$ 36', 'R$ 108', 'R$ 432', 'R$ 24'], correta: 0, explicacao: '18% a.a. = 1,5% a.m.; J = 600 × 0,015 × 4 = R$ 36.' },
          { enunciado: 'Em quanto tempo um capital <strong>dobra</strong> de valor a juros simples de <strong>5% ao mês</strong>?', opcoes: ['20 meses', '10 meses', '25 meses', '15 meses'], correta: 0, explicacao: 'Para dobrar, J = C ⇒ i·t = 1 ⇒ 0,05t = 1 ⇒ t = 20 meses.' },
          { enunciado: 'Qual é o montante de <strong>R$ 1.500</strong> aplicados a juros simples de <strong>2% a.m.</strong> por <strong>1 ano</strong>?', opcoes: ['R$ 1.860', 'R$ 1.530', 'R$ 1.800', 'R$ 1.920'], correta: 0, explicacao: 'J = 1500 × 0,02 × 12 = 360 ⇒ M = 1.860.' },
          { enunciado: 'Um empréstimo de <strong>R$ 3.000</strong> foi quitado após <strong>10 meses</strong> pelo montante de <strong>R$ 3.900</strong>. Qual foi a taxa mensal simples?', opcoes: ['3% ao mês', '30% ao mês', '2,5% ao mês', '4% ao mês'], correta: 0, explicacao: 'J = 900; 900 = 3000·i·10 ⇒ i = 0,03 = 3% a.m.' },
          { enunciado: 'Um boleto de <strong>R$ 400</strong> vence hoje, com multa por atraso em juros simples de <strong>0,2% ao dia</strong>. Quanto se paga de juros após <strong>15 dias</strong> de atraso?', opcoes: ['R$ 12', 'R$ 8', 'R$ 15', 'R$ 6'], correta: 0, explicacao: 'J = 400 × 0,002 × 15 = R$ 12.' },
          { enunciado: 'Um capital gerou montante de <strong>R$ 1.380</strong> após <strong>5 meses</strong> a <strong>3% a.m.</strong> (juros simples). Qual era o capital inicial?', opcoes: ['R$ 1.200', 'R$ 1.150', 'R$ 1.250', 'R$ 1.100'], correta: 0, explicacao: 'C(1 + 0,15) = 1380 ⇒ C = 1380 / 1,15 = R$ 1.200.' }
        ],
        nivel3: [
          { enunciado: 'Em quanto tempo um capital <strong>triplica</strong> de valor a juros simples de <strong>4% ao mês</strong>?', opcoes: ['50 meses', '25 meses', '75 meses', '40 meses'], correta: 0, explicacao: 'Para triplicar, J = 2C ⇒ 0,04t = 2 ⇒ t = 50 meses.' },
          { enunciado: 'Um capital de <strong>R$ 2.400</strong> é aplicado por <strong>1 ano e 3 meses</strong> a juros simples de <strong>12% ao ano</strong>. Qual é o montante?', opcoes: ['R$ 2.760', 'R$ 2.688', 'R$ 2.800', 'R$ 2.720'], correta: 0, explicacao: '12% a.a. = 1% a.m.; 15 meses ⇒ 15% de 2400 = 360 ⇒ M = R$ 2.760.' },
          { enunciado: 'Uma loja vende um celular por <strong>R$ 1.000 à vista</strong> ou <strong>R$ 400 de entrada + R$ 660 após 1 mês</strong>. Qual é a taxa mensal de juros cobrada sobre o saldo financiado?', opcoes: ['10% ao mês', '6% ao mês', '15% ao mês', '8% ao mês'], correta: 0, explicacao: 'Saldo financiado = 600; juros = 60; 60 / 600 = 10% a.m.' },
          { enunciado: 'Dois capitais somam <strong>R$ 5.000</strong>. Um rende <strong>2% a.m.</strong> e o outro <strong>3% a.m.</strong> (juros simples). Em 1 mês rendem juntos <strong>R$ 130</strong>. Qual é o maior capital?', opcoes: ['R$ 3.000', 'R$ 2.000', 'R$ 3.500', 'R$ 4.000'], correta: 0, explicacao: '0,02(5000 − x) + 0,03x = 130 ⇒ 100 + 0,01x = 130 ⇒ x = 3.000.' },
          { enunciado: 'Se um capital aplicado a juros simples durante <strong>8 meses</strong> produz juros iguais a <strong>2/5 do próprio capital</strong>, qual é a taxa mensal?', opcoes: ['5% ao mês', '4% ao mês', '8% ao mês', '2,5% ao mês'], correta: 0, explicacao: '0,40C = C·i·8 ⇒ i = 0,40 / 8 = 0,05 = 5% a.m.' },
          { enunciado: 'Qual taxa simples <strong>trimestral</strong> equivale a <strong>18% ao ano</strong>?', opcoes: ['4,5% ao trimestre', '6% ao trimestre', '3% ao trimestre', '9% ao trimestre'], correta: 0, explicacao: '1 ano = 4 trimestres ⇒ 18% / 4 = 4,5% ao trimestre.' },
          { enunciado: 'Um capital aplicado a <strong>2% a.m.</strong> durante <strong>10 meses</strong> gerou o mesmo juro que <strong>R$ 1.600</strong> a <strong>2,5% a.m.</strong> durante <strong>6 meses</strong>. Qual é esse capital?', opcoes: ['R$ 1.200', 'R$ 1.500', 'R$ 1.000', 'R$ 1.400'], correta: 0, explicacao: 'J₂ = 1600 × 0,025 × 6 = 240; C × 0,20 = 240 ⇒ C = R$ 1.200.' },
          { enunciado: 'A que taxa mensal simples um capital rende <strong>60% de si mesmo</strong> em <strong>1 ano e 8 meses</strong>?', opcoes: ['3% ao mês', '5% ao mês', '4% ao mês', '2,5% ao mês'], correta: 0, explicacao: 't = 20 meses; 0,60 = 20i ⇒ i = 0,03 = 3% a.m.' },
          { enunciado: 'Um investidor resgatou <strong>R$ 4.480</strong> após <strong>6 meses</strong> a juros simples de <strong>2% a.m.</strong> Quanto ele recebeu <strong>apenas de juros</strong>?', opcoes: ['R$ 480', 'R$ 537,60', 'R$ 400', 'R$ 500'], correta: 0, explicacao: 'C = 4480 / 1,12 = 4000 ⇒ J = 4480 − 4000 = R$ 480.' }
        ]
      }
    },

    'l8-painel-jc': {
      idAtividade: 'lab-mod-154-156-juros-compostos',
      titulo: 'Desafio: Juros Compostos',
      tituloTop5: 'Desafio de Juros Compostos (Mód. 154–156)',
      banco: {
        nivel1: [
          { enunciado: 'Qual é a fórmula do <strong>montante M</strong> no regime de <strong>juros compostos</strong>?', opcoes: ['M = C · (1 + i)<sup>t</sup>', 'M = C · (1 + i · t)', 'M = C + i · t', 'M = C · i<sup>t</sup>'], correta: 0, explicacao: 'Nos juros compostos, o fator (1 + i) multiplica o montante acumulado a cada período: M = C(1 + i)<sup>t</sup>.' },
          { enunciado: 'Em juros compostos, os juros de cada período são calculados sobre:', opcoes: ['O montante acumulado no período anterior ("juros sobre juros")', 'Sempre o capital inicial apenas', 'Apenas os juros anteriores', 'Metade do capital'], correta: 0, explicacao: 'É o mecanismo de capitalização composta (juros sobre juros).' },
          { enunciado: 'Calcule o montante de <strong>R$ 1.000</strong> aplicados a juros compostos de <strong>10% ao mês</strong> durante <strong>2 meses</strong>:', opcoes: ['R$ 1.210', 'R$ 1.200', 'R$ 1.100', 'R$ 1.220'], correta: 0, explicacao: 'M = 1000 × 1,1<sup>2</sup> = 1000 × 1,21 = R$ 1.210.' },
          { enunciado: 'Na aplicação anterior (<strong>C = R$ 1.000</strong>, <strong>10% a.m.</strong>, <strong>2 meses</strong>), quanto foi o total de <strong>juros compostos</strong>?', opcoes: ['R$ 210', 'R$ 200', 'R$ 110', 'R$ 1.210'], correta: 0, explicacao: 'J = M − C = 1210 − 1000 = R$ 210.' },
          { enunciado: 'Para <strong>t = 1 período</strong> (com mesmo capital e mesma taxa), os juros compostos em relação aos juros simples são:', opcoes: ['Exatamente iguais', 'Sempre maiores', 'Sempre menores', 'O dobro'], correta: 0, explicacao: 'No 1º período ainda não houve capitalização anterior, logo C(1+i)¹ = C(1+i·1).' },
          { enunciado: 'Calcule o montante de <strong>R$ 500</strong> a juros compostos de <strong>20% ao ano</strong> durante <strong>2 anos</strong>:', opcoes: ['R$ 720', 'R$ 700', 'R$ 600', 'R$ 750'], correta: 0, explicacao: '500 × 1,2<sup>2</sup> = 500 × 1,44 = R$ 720.' },
          { enunciado: 'O gráfico do montante em juros compostos ao longo do tempo tem formato:', opcoes: ['Exponencial (curva crescente cada vez mais inclinada)', 'Linear (reta)', 'Horizontal', 'Decrescente'], correta: 0, explicacao: 'Como t está no expoente, o crescimento é exponencial.' },
          { enunciado: 'Qual é o fator acumulado de <strong>3 meses</strong> a juros compostos de <strong>10% ao mês</strong>?', opcoes: ['1,331', '1,30', '1,21', '1,33'], correta: 0, explicacao: '1,1<sup>3</sup> = 1,331 (+33,1%).' },
          { enunciado: 'Para <strong>t &gt; 1</strong> (com mesma taxa positiva), o montante dos juros compostos comparado ao dos juros simples é:', opcoes: ['Sempre maior', 'Sempre menor', 'Sempre igual', 'Depende apenas do capital'], correta: 0, explicacao: 'A partir do 2º período os juros passam a render novos juros, superando o regime simples.' }
        ],
        nivel2: [
          { enunciado: 'Um capital de <strong>R$ 2.000</strong> é aplicado a juros compostos de <strong>10% a.m.</strong> por <strong>3 meses</strong>. Qual é o montante?', opcoes: ['R$ 2.662', 'R$ 2.600', 'R$ 2.420', 'R$ 2.700'], correta: 0, explicacao: '2000 × 1,331 = R$ 2.662.' },
          { enunciado: 'Qual é a <strong>diferença</strong> entre o montante composto e o simples para <strong>R$ 1.000</strong> a <strong>10% a.m.</strong> durante <strong>3 meses</strong>?', opcoes: ['R$ 31', 'R$ 10', 'R$ 331', 'R$ 30'], correta: 0, explicacao: 'Composto = 1.331; Simples = 1.300; diferença = R$ 31.' },
          { enunciado: 'Um capital aplicado a juros compostos durante <strong>2 meses</strong> à taxa de <strong>10% a.m.</strong> gerou montante de <strong>R$ 2.420</strong>. Qual foi o capital inicial?', opcoes: ['R$ 2.000', 'R$ 2.100', 'R$ 1.900', 'R$ 2.200'], correta: 0, explicacao: 'C = 2420 / 1,21 = R$ 2.000.' },
          { enunciado: 'Um capital de <strong>R$ 4.000</strong> aplicado a <strong>5% ao mês</strong> (juros compostos) durante <strong>2 meses</strong> gera qual montante?', opcoes: ['R$ 4.410', 'R$ 4.400', 'R$ 4.200', 'R$ 4.450'], correta: 0, explicacao: '4000 × 1,05<sup>2</sup> = 4000 × 1,1025 = R$ 4.410.' },
          { enunciado: 'Qual é a taxa efetiva acumulada em <strong>2 meses</strong> para juros compostos de <strong>5% ao mês</strong>?', opcoes: ['10,25%', '10%', '10,5%', '11%'], correta: 0, explicacao: '1,05<sup>2</sup> − 1 = 0,1025 = 10,25%.' },
          { enunciado: 'Um capital de <strong>R$ 1.000</strong> transformou-se em <strong>R$ 1.440</strong> em <strong>2 anos</strong> no regime composto. Qual foi a taxa anual?', opcoes: ['20% ao ano', '22% ao ano', '12% ao ano', '44% ao ano'], correta: 0, explicacao: '(1 + i)<sup>2</sup> = 1,44 ⇒ 1 + i = 1,2 ⇒ i = 20% a.a.' },
          { enunciado: 'Uma dívida de cartão de crédito de <strong>R$ 500</strong> cobra <strong>10% ao mês</strong> (juros compostos). Quanto ela valerá após <strong>2 meses</strong> sem pagamento?', opcoes: ['R$ 605', 'R$ 600', 'R$ 550', 'R$ 610'], correta: 0, explicacao: '500 × 1,21 = R$ 605.' },
          { enunciado: 'Se <strong>(1,02)<sup>2</sup> = 1,0404</strong>, qual é o montante de <strong>R$ 10.000</strong> a <strong>2% a.m.</strong> (compostos) em <strong>2 meses</strong>?', opcoes: ['R$ 10.404', 'R$ 10.400', 'R$ 10.200', 'R$ 10.440'], correta: 0, explicacao: '10.000 × 1,0404 = R$ 10.404.' },
          { enunciado: 'Um investimento de <strong>R$ 800</strong> rendeu <strong>25% no 1º ano</strong> e <strong>20% no 2º ano</strong> (compostos). Qual o saldo final?', opcoes: ['R$ 1.200', 'R$ 1.160', 'R$ 1.250', 'R$ 1.180'], correta: 0, explicacao: '800 × 1,25 × 1,20 = 1000 × 1,20 = R$ 1.200.' }
        ],
        nivel3: [
          { enunciado: 'Um capital de <strong>R$ 1.000</strong> gerou montante de <strong>R$ 1.728</strong> em <strong>3 anos</strong> a juros compostos. Qual foi a taxa anual?', opcoes: ['20% ao ano', '24% ao ano', '18% ao ano', '15% ao ano'], correta: 0, explicacao: '(1 + i)<sup>3</sup> = 1,728 = (1,2)<sup>3</sup> ⇒ i = 20% a.a.' },
          { enunciado: 'Sabendo que <strong>1,1<sup>4</sup> = 1,4641</strong>, qual é o juro composto gerado por <strong>R$ 10.000</strong> a <strong>10% a.a.</strong> em <strong>4 anos</strong>?', opcoes: ['R$ 4.641', 'R$ 4.000', 'R$ 14.641', 'R$ 4.410'], correta: 0, explicacao: 'M = 14.641 ⇒ J = 14.641 − 10.000 = R$ 4.641.' },
          { enunciado: 'Qual taxa semestral composta equivale a uma taxa anual composta de <strong>44% ao ano</strong>?', opcoes: ['20% ao semestre', '22% ao semestre', '12% ao semestre', '24% ao semestre'], correta: 0, explicacao: '(1 + i)<sup>2</sup> = 1,44 ⇒ 1 + i = 1,20 ⇒ 20% ao semestre.' },
          { enunciado: 'Um capital de <strong>R$ 5.000</strong> aplicado a <strong>10% a.m.</strong> (juros compostos) gera no <strong>2º mês isoladamente</strong> (apenas durante o 2º mês) quanto de juros?', opcoes: ['R$ 550', 'R$ 500', 'R$ 1.050', 'R$ 605'], correta: 0, explicacao: 'Ao fim do 1º mês o saldo é 5.500; 10% de 5.500 = R$ 550.' },
          { enunciado: 'Se um investimento rende <strong>100% ao ano</strong> (dobra a cada ano), em quantos anos <strong>R$ 1.000</strong> se tornam <strong>R$ 8.000</strong>?', opcoes: ['3 anos', '4 anos', '8 anos', '2 anos'], correta: 0, explicacao: '1000 × 2<sup>t</sup> = 8000 ⇒ 2<sup>t</sup> = 8 ⇒ t = 3 anos.' },
          { enunciado: 'Um capital C aplicado a juros compostos de <strong>20% a.m.</strong> durante <strong>2 meses</strong> rendeu <strong>R$ 220</strong> de juros. Qual foi o capital C?', opcoes: ['R$ 500', 'R$ 550', 'R$ 440', 'R$ 600'], correta: 0, explicacao: '0,44C = 220 ⇒ C = 220 / 0,44 = R$ 500.' },
          { enunciado: 'Qual é o valor aproximado da taxa bimestral equivalente a <strong>10% ao mês</strong> no regime composto?', opcoes: ['21% ao bimestre', '20% ao bimestre', '22% ao bimestre', '19% ao bimestre'], correta: 0, explicacao: '1,1<sup>2</sup> − 1 = 0,21 = 21% ao bimestre.' },
          { enunciado: 'Um celular de <strong>R$ 2.000</strong> é parcelado com juros compostos de <strong>10% a.m.</strong> para pagamento único em <strong>2 meses</strong>. Quanto custará mais caro do que a juros simples na mesma taxa?', opcoes: ['R$ 20', 'R$ 200', 'R$ 420', 'R$ 10'], correta: 0, explicacao: 'Composto = 2.420; Simples = 2.400; diferença = R$ 20.' },
          { enunciado: 'A taxa de inflação foi de <strong>10%</strong> no 1º semestre e <strong>10%</strong> no 2º semestre. Qual foi a inflação acumulada no ano?', opcoes: ['21%', '20%', '19%', '22%'], correta: 0, explicacao: '1,10 × 1,10 = 1,21 ⇒ 21%.' }
        ]
      }
    }
  };

  function montarDesafiosL8G10() {
    if (!window.CMAT_DESAFIO) return;
    Object.keys(CONFIGS).forEach(function (painelId) {
      var painel = document.getElementById(painelId);
      if (!painel) return;
      var cfg = CONFIGS[painelId];
      painel.innerHTML = '<div id="l8g10-desafio-box"></div><div id="l8g10-top5-box" style="margin-top:0.85rem;"></div>';
      window.CMAT_DESAFIO.montar({
        containerId: 'l8g10-desafio-box',
        top5ContainerId: 'l8g10-top5-box',
        idAtividade: cfg.idAtividade,
        titulo: cfg.titulo,
        tituloTop5: cfg.tituloTop5,
        banco: cfg.banco,
        tema: 'claro'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', montarDesafiosL8G10);
  window.CMAT_DESAFIOS_L8_G10 = CONFIGS;
})();
