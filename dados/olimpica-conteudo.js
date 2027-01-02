/* Espelho JS de dados/olimpica-conteudo.json (compatível com file://) */
window.__CMAT_OLIMPICA_DATA__ = {
  "versao": "1.0.0",
  "atualizadoEm": "2027-01-02",
  "nota": "Conteúdo da Área Olímpica da CMAT — problemas originais no estilo OBMEP, técnicas visuais, curadoria de vídeos e links oficiais.",
  "problemas": [
    {
      "id": "n1-01",
      "codigo": "OBM-N1-01",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "As três caixas trocadas",
      "enunciado": "Três caixas fechadas têm as etiquetas <strong>MAÇÃS</strong>, <strong>PERAS</strong> e <strong>MISTAS</strong> (maçãs e peras), mas <em>todas as etiquetas estão erradas</em>. Você pode retirar apenas <strong>uma única fruta</strong> de uma caixa, sem olhar dentro. Você escolhe a caixa etiquetada <strong>MISTAS</strong> e retira uma <strong>maçã</strong>. O que há dentro da caixa etiquetada <strong>PERAS</strong>?",
      "figura": "caixas-trocadas",
      "alternativas": [
        "Somente maçãs",
        "Somente peras",
        "Maçãs e peras (mista)",
        "Pode ser somente peras ou mista",
        "Não é possível descobrir com apenas uma fruta"
      ],
      "correta": 2,
      "pistas": [
        "Como todas as etiquetas estão erradas, a caixa etiquetada <strong>MISTAS</strong> não pode conter os dois tipos de fruta.",
        "Se saiu uma maçã da caixa <strong>MISTAS</strong>, ela tem somente maçãs. O que sobra para colocar nas outras duas caixas?"
      ],
      "solucao": "<ol><li>A caixa etiquetada <strong>MISTAS</strong> está errada, então ela contém um único tipo de fruta. Como retiramos uma maçã, concluímos que a caixa <strong>MISTAS</strong> tem <strong>somente maçãs</strong>.</li><li>Restam dois conteúdos possíveis — <em>somente peras</em> e <em>mista</em> — para as caixas etiquetadas <strong>MAÇÃS</strong> e <strong>PERAS</strong>.</li><li>Como a etiqueta <strong>PERAS</strong> também está errada, essa caixa <em>não</em> pode conter somente peras. Logo, a caixa <strong>PERAS</strong> contém <strong>maçãs e peras (mista)</strong>, e a caixa <strong>MAÇÃS</strong> contém somente peras.</li></ol>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n1-02",
      "codigo": "OBM-N1-02",
      "nivel": 1,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Senha par de três dígitos",
      "enunciado": "Um cadeado usa senhas de <strong>3 algarismos distintos</strong> formadas apenas pelos algarismos <span class=\"m-expr\">{1, 2, 3, 4, 5}</span>. Quantas senhas <strong>pares</strong> diferentes podem ser criadas?",
      "figura": "cadeado-senha",
      "alternativas": [
        "12",
        "18",
        "24",
        "30",
        "36"
      ],
      "correta": 2,
      "pistas": [
        "Comece sempre pela posição com <strong>restrição</strong>: para o número ser par, qual deve ser o último algarismo?",
        "Depois de escolher o último algarismo (2 opções), quantas opções sobram para a 1ª posição? E para a 2ª?"
      ],
      "solucao": "<ol><li>Para a senha ser <strong>par</strong>, o último algarismo deve ser <span class=\"m-var\">2</span> ou <span class=\"m-var\">4</span>: temos <strong>2 escolhas</strong>.</li><li>Como os algarismos são <strong>distintos</strong>, sobram <strong>4 escolhas</strong> para a 1ª posição.</li><li>Usados dois algarismos, sobram <strong>3 escolhas</strong> para a 2ª posição.</li><li>Pelo Princípio Multiplicativo: <span class=\"m-expr\">4 × 3 × 2 = 24</span> senhas pares distintas.</li></ol>",
      "tecnicaId": "contagem",
      "simulacaoId": "caminhos"
    },
    {
      "id": "n1-03",
      "codigo": "OBM-N1-03",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "O aniversário daqui a 100 dias",
      "enunciado": "Hoje é <strong>terça-feira</strong> e faltam exatamente <strong>100 dias</strong> para a feira de ciências da escola. Em que dia da semana acontecerá a feira?",
      "figura": "calendario-ciclo",
      "alternativas": [
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado",
        "Domingo"
      ],
      "correta": 1,
      "pistas": [
        "Os dias da semana se repetem em ciclos de <strong>7 dias</strong>.",
        "Divida <span class=\"m-expr\">100</span> por <span class=\"m-expr\">7</span> e observe apenas o <strong>resto</strong> da divisão."
      ],
      "solucao": "<ol><li>A cada <span class=\"m-expr\">7</span> dias voltamos à terça-feira.</li><li>Fazendo a divisão euclidiana: <span class=\"m-expr\">100 = 14 × 7 + 2</span>.</li><li>Passam-se <span class=\"m-expr\">14</span> semanas completas (voltando à terça-feira) e mais <strong>2 dias</strong>.</li><li>Terça-feira + 2 dias = <strong>quinta-feira</strong>.</li></ol>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio"
    },
    {
      "id": "n1-04",
      "codigo": "OBM-N1-04",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "Meias no escuro",
      "enunciado": "Dentro de uma gaveta escura há <strong>6 meias azuis</strong>, <strong>5 meias pretas</strong> e <strong>4 meias brancas</strong>, todas soltas. Sem enxergar as cores, qual é o <strong>menor número</strong> de meias que você deve retirar para ter <em>certeza absoluta</em> de conseguir pelo menos um par da mesma cor?",
      "figura": "meias-pombos",
      "alternativas": [
        "2",
        "3",
        "4",
        "6",
        "7"
      ],
      "correta": 2,
      "pistas": [
        "Imagine o <strong>pior cenário possível</strong>: tentar ficar sem nenhum par pelo maior tempo que der.",
        "Quantas cores diferentes existem? Essa é a quantidade de “gaiolas”."
      ],
      "solucao": "<ol><li>Existem <strong>3 cores</strong> disponíveis (azul, preta e branca).</li><li>No pior cenário, as três primeiras meias retiradas têm cores diferentes: 1 azul, 1 preta e 1 branca (nenhum par ainda).</li><li>Ao retirar a <strong>4ª meia</strong>, ela obrigatoriamente repetirá uma das 3 cores já retiradas, formando um par.</li><li>Logo, bastam <strong>4 meias</strong> (Princípio da Casa dos Pombos).</li></ol>",
      "tecnicaId": "pombos",
      "simulacaoId": "pombos"
    },
    {
      "id": "n1-05",
      "codigo": "OBM-N1-05",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Os quatro retângulos",
      "enunciado": "Um retângulo grande foi dividido em <strong>4 retângulos menores</strong> por um segmento horizontal e um vertical. As áreas de três deles estão marcadas na figura: <strong>12 cm<sup>2</sup></strong>, <strong>18 cm<sup>2</sup></strong> e <strong>24 cm<sup>2</sup></strong>. Qual é a área do quarto retângulo?",
      "figura": "quatro-retangulos",
      "alternativas": [
        "30 cm²",
        "32 cm²",
        "34 cm²",
        "36 cm²",
        "40 cm²"
      ],
      "correta": 3,
      "pistas": [
        "Os dois retângulos da faixa de cima têm a mesma altura. O que a razão entre suas áreas revela sobre a razão entre suas larguras?",
        "A faixa de baixo usa exatamente as mesmas larguras!"
      ],
      "solucao": "<ol><li>Na faixa superior, a área passa de <span class=\"m-expr\">12 cm<sup>2</sup></span> para <span class=\"m-expr\">18 cm<sup>2</sup></span>, ou seja, multiplica-se por <span class=\"frac\"><span class=\"num\">18</span><span class=\"den\">12</span></span> <span class=\"m-expr\">=</span> <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span>.</li><li>Como ambos têm a mesma altura, a largura da coluna direita é <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span> da largura da coluna esquerda.</li><li>Na faixa inferior, a área da direita também é <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span> da esquerda: <span class=\"m-expr\">24 ×</span> <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span> <span class=\"m-expr\">= 36 cm<sup>2</sup></span>.</li></ol>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n1-06",
      "codigo": "OBM-N1-06",
      "nivel": 1,
      "tema": "Álgebra",
      "formato": "multipla",
      "titulo": "A máquina misteriosa",
      "enunciado": "Lucas pensou em um número inteiro positivo. Multiplicou-o por <strong>3</strong>, somou <strong>7</strong>, dividiu o resultado por <strong>2</strong> e subtraiu <strong>4</strong>, obtendo exatamente <strong>10</strong>. Em que número Lucas pensou?",
      "figura": "maquina-inversa",
      "alternativas": [
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "correta": 2,
      "pistas": [
        "Não precisa montar equação complicada: basta <strong>caminhar de trás para frente</strong> desfazendo cada operação.",
        "Qual é o inverso de subtrair 4? Depois, o inverso de dividir por 2?"
      ],
      "solucao": "<ol><li>Partindo do resultado final <strong>10</strong> e desfazendo as operações na ordem inversa:</li><li>Antes de subtrair 4, tínhamos <span class=\"m-expr\">10 + 4 = 14</span>.</li><li>Antes de dividir por 2, tínhamos <span class=\"m-expr\">14 × 2 = 28</span>.</li><li>Antes de somar 7, tínhamos <span class=\"m-expr\">28 − 7 = 21</span>.</li><li>Antes de multiplicar por 3, tínhamos <span class=\"m-expr\">21 ÷ 3 = 7</span>.</li><li>Conferindo: <span class=\"m-expr\">(3 × 7 + 7) ÷ 2 − 4 = 28 ÷ 2 − 4 = 10</span> ✓.</li></ol>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n1-07",
      "codigo": "OBM-N1-07",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "discursiva",
      "titulo": "O relógio consecutivo",
      "enunciado": "Um relógio digital no formato <strong>24 horas</strong> (de <code>00:00</code> até <code>23:59</code>) acaba de marcar <strong>12:34</strong>, um horário formado por quatro algarismos consecutivos em ordem crescente. Quantos <strong>minutos</strong> faltam para o próximo horário que também tenha quatro algarismos consecutivos em ordem crescente?",
      "figura": "relogio-digital",
      "respostaCurta": "671 minutos (às 23:45)",
      "pistas": [
        "Se os 4 algarismos são consecutivos e crescentes, a sequência só pode ser <code>01:23</code>, <code>12:34</code>, <code>23:45</code>, ...",
        "Qual é o próximo horário válido no formato 24h? Calcule a diferença em horas e minutos e converta para minutos."
      ],
      "solucao": "<ol><li>As únicas sequências de 4 algarismos consecutivos crescentes são <code>0123</code>, <code>1234</code>, <code>2345</code>, <code>3456</code>, etc.</li><li>Como as horas vão apenas até <code>23</code>, os únicos horários possíveis no dia são <code>01:23</code>, <code>12:34</code> e <code>23:45</code>.</li><li>O próximo após <code>12:34</code> é <code>23:45</code>.</li><li>A diferença é <span class=\"m-expr\">23h45 − 12h34 = 11h11</span>.</li><li>Em minutos: <span class=\"m-expr\">11 × 60 + 11 = 660 + 11 = 671</span> minutos.</li></ol>",
      "tecnicaId": "restos",
      "simulacaoId": null
    },
    {
      "id": "n1-08",
      "codigo": "OBM-N1-08",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Triângulo móvel no quadrado",
      "enunciado": "Um quadrado <span class=\"m-var\">ABCD</span> tem lado <strong>8 cm</strong>. Um ponto <span class=\"m-var\">P</span> pode deslizar livremente sobre o lado <span class=\"m-var\">CD</span>. Qual é a área do triângulo sombreado <span class=\"m-var\">ABP</span>?",
      "figura": "triangulo-quadrado",
      "alternativas": [
        "16 cm²",
        "24 cm²",
        "32 cm²",
        "40 cm²",
        "Depende da posição de P"
      ],
      "correta": 2,
      "pistas": [
        "Trace a altura do triângulo <span class=\"m-var\">ABP</span> partindo de <span class=\"m-var\">P</span> até o lado <span class=\"m-var\">AB</span>.",
        "Quando <span class=\"m-var\">P</span> desliza em uma reta paralela à base <span class=\"m-var\">AB</span>, a altura muda?"
      ],
      "solucao": "<ol><li>A base do triângulo <span class=\"m-var\">ABP</span> é o lado <span class=\"m-var\">AB = 8 cm</span>.</li><li>Como <span class=\"m-var\">CD</span> é paralelo a <span class=\"m-var\">AB</span>, a distância de <span class=\"m-var\">P</span> até <span class=\"m-var\">AB</span> é sempre igual ao lado do quadrado: <strong>h = 8 cm</strong>, para qualquer posição de <span class=\"m-var\">P</span>!</li><li>Logo: <span class=\"m-expr\">A =</span> <span class=\"frac\"><span class=\"num\">8 × 8</span><span class=\"den\">2</span></span> <span class=\"m-expr\">= 32 cm<sup>2</sup></span> (exatamente metade do quadrado).</li></ol>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n1-09",
      "codigo": "OBM-N1-09",
      "nivel": 1,
      "tema": "Contagem",
      "formato": "discursiva",
      "titulo": "Passeio da formiga na grade",
      "enunciado": "Uma formiga está no canto inferior esquerdo <strong>A</strong> de uma malha quadriculada de <strong>3 colunas por 2 linhas</strong> e quer chegar ao canto superior direito <strong>B</strong> andando apenas <strong>para a direita</strong> ou <strong>para cima</strong> sobre as linhas da grade. De quantas maneiras diferentes ela pode fazer esse caminho?",
      "figura": "grade-3x2",
      "respostaCurta": "10 caminhos diferentes",
      "pistas": [
        "Marque o número <code>1</code> nos vértices da borda de baixo e da borda esquerda (só há um jeito de chegar lá).",
        "Em qualquer outro vértice, o total de caminhos é a <strong>soma</strong> dos números do vértice à esquerda e do vértice de baixo!"
      ],
      "solucao": "<ol><li>Todo caminho exige exatamente <strong>3 passos para a direita (D)</strong> e <strong>2 passos para cima (C)</strong>, totalizando 5 passos.</li><li>Preenchendo a grade pelo método da soma (Triângulo de Pascal):<ul><li>Linha de baixo: <code>1 — 1 — 1 — 1</code></li><li>Linha do meio: <code>1 — 2 — 3 — 4</code></li><li>Linha de cima: <code>1 — 3 — 6 — 10</code></li></ul></li><li>Portanto, existem <strong>10 caminhos diferentes</strong>. Experimente testar na simulação <em>Caminhos em Grade</em>!</li></ol>",
      "tecnicaId": "contagem",
      "simulacaoId": "caminhos"
    },
    {
      "id": "n2-01",
      "codigo": "OBM-N2-01",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Quantos divisores tem 360?",
      "enunciado": "Quantos <strong>divisores inteiros positivos</strong> possui o número <strong>360</strong> (incluindo 1 e ele mesmo)?",
      "figura": "fatoracao-360",
      "alternativas": [
        "12",
        "16",
        "18",
        "20",
        "24"
      ],
      "correta": 4,
      "pistas": [
        "Comece decompondo <span class=\"m-expr\">360</span> em <strong>fatores primos</strong>.",
        "Cada divisor é formado escolhendo o expoente de cada primo (de <span class=\"m-var\">0</span> até o expoente máximo)."
      ],
      "solucao": "<ol><li>Fatoração prima: <span class=\"m-expr\">360 = 36 × 10 = (2<sup>2</sup> × 3<sup>2</sup>) × (2 × 5) = 2<sup>3</sup> × 3<sup>2</sup> × 5<sup>1</sup></span>.</li><li>Um divisor positivo tem a forma <span class=\"m-expr\">2<sup>a</sup> × 3<sup>b</sup> × 5<sup>c</sup></span> com:<ul><li><span class=\"m-expr\">a ∈ {0,1,2,3}</span> → <strong>4 opções</strong></li><li><span class=\"m-expr\">b ∈ {0,1,2}</span> → <strong>3 opções</strong></li><li><span class=\"m-expr\">c ∈ {0,1}</span> → <strong>2 opções</strong></li></ul></li><li>Pelo Princípio Multiplicativo: <span class=\"m-expr\">4 × 3 × 2 = 24</span> divisores positivos.</li></ol>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n2-02",
      "codigo": "OBM-N2-02",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "O tabuleiro mutilado",
      "enunciado": "De um tabuleiro de xadrez <strong>8 × 8</strong> foram removidos dois cantos <em>opostos</em> (o superior esquerdo e o inferior direito), restando <strong>62 casas</strong>. Você tem dominós <strong>2 × 1</strong> que cobrem exatamente duas casas adjacentes. Quantos dominós são necessários para cobrir perfeitamente as 62 casas sem sobreposição?",
      "figura": "tabuleiro-mutilado",
      "alternativas": [
        "30 dominós",
        "31 dominós",
        "32 dominós",
        "É impossível cobrir o tabuleiro",
        "Só é possível usando um dominó na diagonal"
      ],
      "correta": 3,
      "pistas": [
        "Pinte o tabuleiro com as cores clássicas de xadrez: claras e escuras.",
        "Quantas casas de cada cor são cobertas por <strong>um único dominó</strong>? E quais são as cores dos dois cantos removidos?"
      ],
      "solucao": "<ol><li>O tabuleiro <span class=\"m-expr\">8 × 8</span> tem <strong>32 casas claras</strong> e <strong>32 casas escuras</strong>.</li><li>Dois cantos <em>opostos</em> têm sempre a <strong>mesma cor</strong> (por exemplo, ambos escuros). Ao removê-los, restam <strong>32 claras</strong> e apenas <strong>30 escuras</strong>.</li><li>Cada dominó <span class=\"m-expr\">2 × 1</span> ocupa duas casas vizinhas — obrigatoriamente <strong>1 clara e 1 escura</strong>.</li><li>Assim, <span class=\"m-expr\">31</span> dominós precisariam de 31 claras e 31 escuras, o que contradiz as 32 claras e 30 escuras disponíveis. Portanto, <strong>é impossível cobrir</strong>! Teste você mesmo na simulação <em>Tabuleiro de Paridade</em>.</li></ol>",
      "tecnicaId": "paridade",
      "simulacaoId": "paridade"
    },
    {
      "id": "n2-03",
      "codigo": "OBM-N2-03",
      "nivel": 2,
      "tema": "Álgebra",
      "formato": "multipla",
      "titulo": "Soma de quadrados recíprocos",
      "enunciado": "Sabendo que <span class=\"m-var\">x</span> é um número real não nulo tal que <span class=\"m-expr\">x +</span> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">x</span></span> <span class=\"m-expr\">= 5</span>, qual é o valor de <span class=\"m-expr\">x<sup>2</sup> +</span> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">x<sup>2</sup></span></span>?",
      "figura": "identidade-quadrado",
      "alternativas": [
        "21",
        "23",
        "25",
        "27",
        "29"
      ],
      "correta": 1,
      "pistas": [
        "Você não precisa descobrir o valor de <span class=\"m-var\">x</span>!",
        "Eleve ambos os lados da equação <span class=\"m-expr\">x + 1/x = 5</span> ao <strong>quadrado</strong> e veja o que aparece no termo do meio."
      ],
      "solucao": "<ol><li>Elevando os dois lados ao quadrado: <span class=\"m-expr\">(x +</span> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">x</span></span><span class=\"m-expr\">)<sup>2</sup> = 5<sup>2</sup></span>.</li><li>Pelo produto notável <span class=\"m-expr\">(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></span>:</li><li><span class=\"m-expr\">x<sup>2</sup> + 2 · x ·</span> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">x</span></span> <span class=\"m-expr\">+</span> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">x<sup>2</sup></span></span> <span class=\"m-expr\">= 25</span>.</li><li>Como <span class=\"m-expr\">x · 1/x = 1</span>, obtemos <span class=\"m-expr\">x<sup>2</sup> +</span> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">x<sup>2</sup></span></span> <span class=\"m-expr\">= 25 − 2 = 23</span>.</li></ol>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n2-04",
      "codigo": "OBM-N2-04",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "O último algarismo de 7²⁰²⁷",
      "enunciado": "Ao calcularmos a potência gigante <span class=\"m-expr\">7<sup>2027</sup></span>, qual é o seu <strong>algarismo das unidades</strong> (o último dígito)?",
      "figura": "ciclo-7",
      "alternativas": [
        "1",
        "3",
        "5",
        "7",
        "9"
      ],
      "correta": 1,
      "pistas": [
        "Calcule apenas o último algarismo de <span class=\"m-expr\">7<sup>1</sup>, 7<sup>2</sup>, 7<sup>3</sup>, 7<sup>4</sup>, 7<sup>5</sup>...</span>",
        "Quando o padrão se repete? Qual o resto de <span class=\"m-expr\">2027</span> dividido pelo tamanho do ciclo?"
      ],
      "solucao": "<ol><li>Observando apenas o algarismo das unidades das potências de 7:<ul><li><span class=\"m-expr\">7<sup>1</sup> → 7</span></li><li><span class=\"m-expr\">7<sup>2</sup> → 9</span></li><li><span class=\"m-expr\">7<sup>3</sup> → 3</span> (pois <span class=\"m-expr\">9 × 7 = 63</span>)</li><li><span class=\"m-expr\">7<sup>4</sup> → 1</span> (pois <span class=\"m-expr\">3 × 7 = 21</span>)</li><li><span class=\"m-expr\">7<sup>5</sup> → 7</span> (o ciclo recomeça!)</li></ul></li><li>O período é <strong>4</strong>. Dividimos o expoente: <span class=\"m-expr\">2027 = 506 × 4 + 3</span>.</li><li>Resto <strong>3</strong> corresponde à 3ª posição do ciclo, portanto o último algarismo é <strong>3</strong>.</li></ol>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio"
    },
    {
      "id": "n2-05",
      "codigo": "OBM-N2-05",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Duas medianas, uma área",
      "enunciado": "No triângulo <span class=\"m-var\">ABC</span> de área <strong>48 cm<sup>2</sup></strong>, <span class=\"m-var\">D</span> é o ponto médio do lado <span class=\"m-var\">BC</span> e <span class=\"m-var\">E</span> é o ponto médio do segmento <span class=\"m-var\">AD</span>. Qual é a área do triângulo <span class=\"m-var\">ABE</span>?",
      "figura": "medianas-area",
      "alternativas": [
        "8 cm²",
        "10 cm²",
        "12 cm²",
        "16 cm²",
        "24 cm²"
      ],
      "correta": 2,
      "pistas": [
        "Lembre-se: uma <strong>mediana</strong> divide qualquer triângulo em dois triângulos de <em>mesma área</em> (mesma base e mesma altura).",
        "Aplique essa propriedade primeiro em <span class=\"m-var\">ABC</span> e depois em <span class=\"m-var\">ABD</span>."
      ],
      "solucao": "<ol><li>Como <span class=\"m-var\">D</span> é ponto médio de <span class=\"m-var\">BC</span>, os triângulos <span class=\"m-var\">ABD</span> e <span class=\"m-var\">ACD</span> têm bases iguais e a mesma altura em relação a <span class=\"m-var\">BC</span>. Logo, <span class=\"m-expr\">Área(ABD) = 48 ÷ 2 = 24 cm<sup>2</sup></span>.</li><li>Agora, no triângulo <span class=\"m-var\">ABD</span>, como <span class=\"m-var\">E</span> é ponto médio de <span class=\"m-var\">AD</span>, os triângulos <span class=\"m-var\">ABE</span> e <span class=\"m-var\">BDE</span> também têm mesma área.</li><li>Assim: <span class=\"m-expr\">Área(ABE) = 24 ÷ 2 = 12 cm<sup>2</sup></span>.</li></ol>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n2-06",
      "codigo": "OBM-N2-06",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Pares que somam 11",
      "enunciado": "Você deve escolher alguns números distintos do conjunto <span class=\"m-expr\">{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}</span>. Qual é a <strong>menor quantidade</strong> de números que garante que, entre os escolhidos, existam dois cuja soma seja exatamente <strong>11</strong>?",
      "figura": "pares-11",
      "alternativas": [
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "correta": 2,
      "pistas": [
        "Agrupe os 10 números em <strong>pares</strong> que somam 11.",
        "Quantos pares existem? Se cada par for uma “gaiola”, o que acontece ao escolher um número a mais que o total de gaiolas?"
      ],
      "solucao": "<ol><li>Podemos dividir os 10 números em <strong>5 pares disjuntos</strong> cuja soma é 11: <span class=\"m-expr\">{1,10}, {2,9}, {3,8}, {4,7}, {5,6}</span>.</li><li>É possível escolher <strong>5 números</strong> sem formar soma 11 (por exemplo, <span class=\"m-expr\">{1, 2, 3, 4, 5}</span>).</li><li>Porém, ao escolher o <strong>6º número</strong>, pelo Princípio da Casa dos Pombos, dois números obrigatoriamente pertencerão ao mesmo par — logo, somarão <strong>11</strong>.</li><li>Resposta: <strong>6 números</strong>.</li></ol>",
      "tecnicaId": "pombos",
      "simulacaoId": "pombos"
    },
    {
      "id": "n2-07",
      "codigo": "OBM-N2-07",
      "nivel": 2,
      "tema": "Álgebra",
      "formato": "discursiva",
      "titulo": "Os 66 apertos de mão",
      "enunciado": "No início de uma olimpíada escolar, cada participante cumprimentou <strong>todas as outras pessoas</strong> da sala exatamente uma vez. Ao todo, aconteceram <strong>66 apertos de mão</strong>. Quantas pessoas estavam na sala?",
      "figura": "grafo-apertos",
      "respostaCurta": "12 pessoas",
      "pistas": [
        "Se há <span class=\"m-var\">n</span> pessoas, cada uma aperta a mão de <span class=\"m-expr\">n − 1</span> pessoas. Cuidado para não contar o mesmo cumprimento duas vezes!",
        "Resolva <span class=\"m-expr\">n(n − 1) = 132</span> procurando dois inteiros consecutivos cujo produto seja 132."
      ],
      "solucao": "<ol><li>Cada uma das <span class=\"m-var\">n</span> pessoas faz <span class=\"m-expr\">n − 1</span> cumprimentos. Como cada aperto envolve duas pessoas, contamos cada um duas vezes:</li><li><span class=\"frac\"><span class=\"num\">n(n − 1)</span><span class=\"den\">2</span></span> <span class=\"m-expr\">= 66 ⇒ n(n − 1) = 132</span>.</li><li>Procuramos dois inteiros positivos consecutivos com produto <span class=\"m-expr\">132</span>: note que <span class=\"m-expr\">12 × 11 = 132</span>.</li><li>Logo, havia <strong>12 pessoas</strong> na sala.</li></ol>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n2-08",
      "codigo": "OBM-N2-08",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Encontro do quadrado com o hexágono",
      "enunciado": "Um <strong>quadrado</strong> e um <strong>hexágono regular</strong> são colados lado a lado, compartilhando exatamente um lado comum (sem se sobrepor). Qual é a medida do ângulo <span class=\"m-var\">θ</span> externo formado entre eles no vértice comum?",
      "figura": "quadrado-hexagono",
      "alternativas": [
        "120°",
        "135°",
        "140°",
        "150°",
        "160°"
      ],
      "correta": 3,
      "pistas": [
        "Calcule a medida do ângulo interno de um quadrado e de um hexágono regular.",
        "Ao redor de um único vértice, a volta completa mede sempre <strong>360°</strong>."
      ],
      "solucao": "<ol><li>O ângulo interno de um quadrado mede <strong>90°</strong>.</li><li>Para o hexágono regular (<span class=\"m-expr\">n = 6</span>), a soma dos ângulos internos é <span class=\"m-expr\">(6 − 2) × 180° = 720°</span>; logo, cada ângulo interno mede <span class=\"m-expr\">720° ÷ 6 = 120°</span>.</li><li>Como a soma em torno do vértice comum é <span class=\"m-expr\">360°</span>: <span class=\"m-expr\">θ = 360° − (90° + 120°) = 150°</span>.</li></ol>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n2-09",
      "codigo": "OBM-N2-09",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "discursiva",
      "titulo": "O enigma do resto 1",
      "enunciado": "Qual é o <strong>menor número inteiro positivo</strong> que é <strong>múltiplo de 7</strong>, mas deixa <strong>resto 1</strong> quando dividido por <strong>2</strong>, por <strong>3</strong>, por <strong>4</strong> e por <strong>5</strong>?",
      "figura": "resto-1-mmc",
      "respostaCurta": "301",
      "pistas": [
        "Se <span class=\"m-var\">n</span> deixa resto 1 por 2, 3, 4 e 5, então <span class=\"m-expr\">n − 1</span> é múltiplo comum de todos eles! Calcule o <strong>MMC(2, 3, 4, 5)</strong>.",
        "Escreva <span class=\"m-expr\">n = 60k + 1</span> e teste <span class=\"m-expr\">k = 1, 2, 3, ...</span> até encontrar o primeiro múltiplo de 7."
      ],
      "solucao": "<ol><li>Como <span class=\"m-expr\">n − 1</span> é divisível por 2, 3, 4 e 5, ele é múltiplo de <span class=\"m-expr\">mmc(2, 3, 4, 5) = 60</span>.</li><li>Portanto, <span class=\"m-expr\">n</span> tem a forma <span class=\"m-expr\">60k + 1</span> para algum inteiro positivo <span class=\"m-var\">k</span>.</li><li>Testando múltiplos de 7 (notando que <span class=\"m-expr\">60 ≡ 4 (mod 7)</span>):<ul><li><span class=\"m-expr\">k = 1 → 61</span> (não é múltiplo de 7)</li><li><span class=\"m-expr\">k = 2 → 121</span> (não)</li><li><span class=\"m-expr\">k = 3 → 181</span> (não)</li><li><span class=\"m-expr\">k = 4 → 241</span> (não)</li><li><span class=\"m-expr\">k = 5 → 301 = 7 × 43</span> ✓!</li></ul></li><li>Logo, o menor número é <strong>301</strong>.</li></ol>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio"
    }
  ],
  "tecnicas": [
    {
      "id": "pombos",
      "titulo": "Princípio da Casa dos Pombos",
      "subtitulo": "Como garantir certezas mesmo sem olhar",
      "tema": "Lógica & Contagem",
      "figura": "tec-pombos",
      "resumo": "Se você distribuir mais objetos do que caixas disponíveis, pelo menos uma caixa terá dois ou mais objetos.",
      "ideiaChave": "Se há <strong>k</strong> caixas e <strong>k + 1</strong> objetos, pelo menos uma caixa recebe <strong>≥ 2</strong> objetos. Na forma geral: com <strong>n</strong> objetos em <strong>k</strong> caixas, alguma caixa recebe pelo menos <strong>⌈n/k⌉</strong> objetos.",
      "passos": [
        "Identifique o que são os <strong>objetos (pombos)</strong> e o que são os <strong>grupos (gaiolas)</strong>.",
        "Imagine sempre o <strong>pior caso</strong>: tente espalhar tudo da forma mais uniforme possível.",
        "Some <strong>1</strong> ao pior caso — é nesse exato instante que a repetição fica inevitável."
      ],
      "exemplo": "Numa turma de 37 alunos, existem pelo menos <strong>4 alunos</strong> nascidos no mesmo mês? São 12 meses (gaiolas). No pior caso, colocamos 3 em cada mês (<span class=\"m-expr\">12 × 3 = 36</span>). O 37º aluno obrigatoriamente entra em um mês que já tinha 3!",
      "simulacaoId": "pombos"
    },
    {
      "id": "paridade",
      "titulo": "Paridade e Coloração",
      "subtitulo": "O poder do par/ímpar e do tabuleiro de xadrez",
      "tema": "Lógica & Combinatória",
      "figura": "tec-paridade",
      "resumo": "Muitas situações impossíveis ficam evidentes na hora quando você separa os elementos em dois tipos: par/ímpar ou claro/escuro.",
      "ideiaChave": "Um <strong>invariante</strong> é uma propriedade que <em>não muda</em> (ou sempre troca do mesmo jeito) a cada movimento. Se o estado inicial e o final têm paridades incompatíveis, a tarefa é impossível!",
      "passos": [
        "Em problemas de números e trocas, acompanhe se a soma ou quantidade é <strong>par</strong> ou <strong>ímpar</strong>.",
        "Em grades e tabuleiros, pinte com cores alternadas (como xadrez) para que cada peça cubra uma cor de cada tipo.",
        "Compare o total de casas claras e escuras antes e depois dos cortes."
      ],
      "exemplo": "Se você soma dois números iguais, o resultado é sempre par (<span class=\"m-expr\">n + n = 2n</span>). Já a soma de dois números de paridades opostas é sempre ímpar.",
      "simulacaoId": "paridade"
    },
    {
      "id": "restos",
      "titulo": "Divisibilidade e Restos",
      "subtitulo": "Aritmética do relógio para números gigantes",
      "tema": "Aritmética",
      "figura": "tec-restos",
      "resumo": "Em vez de fazer contas imensas, olhe apenas para o que sobra na divisão — os restos se repetem em ciclos curtos!",
      "ideiaChave": "Todo inteiro <span class=\"m-var\">n</span> pode ser escrito como <span class=\"m-expr\">n = q · d + r</span>, com resto <span class=\"m-expr\">0 ≤ r &lt; d</span>. Para somas, produtos e potências, o resto do resultado depende apenas dos <strong>restos das partes</strong>.",
      "passos": [
        "Descubra o <strong>tamanho do ciclo</strong> (7 para dias da semana, 12 para meses, 4 para o último dígito de <span class=\"m-expr\">7<sup>n</sup></span>).",
        "Divida o número grande pelo tamanho do ciclo.",
        "Use apenas o <strong>resto</strong> para localizar a resposta dentro do primeiro ciclo."
      ],
      "exemplo": "O último algarismo de qualquer número é simplesmente o <strong>resto da divisão por 10</strong>. Assim, <span class=\"m-expr\">7<sup>2</sup> = 49</span> se comporta exatamente como <span class=\"m-expr\">9</span>!",
      "simulacaoId": "relogio"
    },
    {
      "id": "contagem",
      "titulo": "Contagem Estratégica",
      "subtitulo": "Multiplicar, somar e evitar contagens duplas",
      "tema": "Contagem",
      "figura": "tec-contagem",
      "resumo": "Contar bem em olimpíadas não é listar tudo no braço — é organizar as decisões em etapas limpas.",
      "ideiaChave": "<strong>Princípio Multiplicativo:</strong> se uma escolha pode ser feita de <span class=\"m-var\">m</span> formas e, em seguida, outra de <span class=\"m-var\">n</span> formas, há <span class=\"m-expr\">m × n</span> sequências. <strong>Cuidado:</strong> se a ordem não importa, divida pelas repetições!",
      "passos": [
        "Comece sempre pela posição ou etapa com a <strong>maior restrição</strong>.",
        "Verifique se pode repetir elementos ou se devem ser <strong>distintos</strong>.",
        "Em grades, preencha cada vértice somando os caminhos que chegam nele (Triângulo de Pascal)."
      ],
      "exemplo": "No aperto de mão entre <span class=\"m-var\">n</span> pessoas, <span class=\"m-expr\">n(n − 1)</span> conta o par (Ana, Bia) e (Bia, Ana) separados; dividindo por 2 obtemos o total real.",
      "simulacaoId": "caminhos"
    },
    {
      "id": "areas",
      "titulo": "Decomposição e Áreas Iguais",
      "subtitulo": "Enxergar geometria sem fórmulas complicadas",
      "tema": "Geometria",
      "figura": "tec-areas",
      "resumo": "Mover um vértice paralelo à base, cortar e rearranjar figuras ou usar medianas resolve boa parte da geometria olímpica.",
      "ideiaChave": "Triângulos com a <strong>mesma base</strong> e o terceiro vértice sobre uma reta <strong>paralela</strong> a ela têm exatamente a <strong>mesma área</strong>. Além disso, a área acompanha a proporção das bases quando a altura é igual!",
      "passos": [
        "Procure retas paralelas, pontos médios e diagonais que criem triângulos irmãos.",
        "Em vez de calcular lados feios, calcule <strong>Área Total − Partes Brancas</strong>.",
        "Use razões entre áreas para transferir medidas de uma região para outra."
      ],
      "exemplo": "Num retângulo dividido em 4 retângulos por cortes paralelos aos lados, os produtos das áreas nas diagonais são sempre iguais: <span class=\"m-expr\">A<sub>1</sub> · A<sub>4</sub> = A<sub>2</sub> · A<sub>3</sub></span>!",
      "simulacaoId": null
    },
    {
      "id": "tras-pra-frente",
      "titulo": "Trabalhando de Trás para Frente",
      "subtitulo": "Reverter o filme para revelar o ponto de partida",
      "tema": "Lógica & Álgebra",
      "figura": "tec-inverso",
      "resumo": "Quando você conhece o resultado final após várias etapas, desfazer cada passo de trás para frente costuma ser mais rápido que montar equações.",
      "ideiaChave": "Cada operação tem uma <strong>inversa</strong>: somar ↔ subtrair, multiplicar ↔ dividir, dobrar ↔ cortar pela metade.",
      "passos": [
        "Escreva o fluxo de operações na ordem em que aconteceu (da entrada até o resultado).",
        "Comece pelo resultado final e siga as setas no sentido contrário.",
        "No final, <strong>sempre faça a prova real</strong> andando para frente de novo!"
      ],
      "exemplo": "Um erro clássico é desfazer na mesma ordem em que foi feito. Se primeiro multiplicou e depois somou, na volta você primeiro <strong>subtrai</strong> e depois <strong>divide</strong>.",
      "simulacaoId": null
    }
  ],
  "videos": [
    {
      "id": "vid-pic-pombos",
      "titulo": "Princípio da Casa dos Pombos",
      "canal": "PIC OBMEP",
      "autor": "Prof. Marcelo Hilário • IMPA",
      "categoria": "Aulas PIC",
      "nivel": "Níveis 1 e 2",
      "duracao": "25:22",
      "tipo": "video",
      "youtubeId": "UsrhjzxVaaY",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=UsrhjzxVaaY",
      "temaArte": "pic",
      "resumo": "Aula 12 do curso de Contagem do PIC: como usar o Princípio das Gavetas (Casa dos Pombos) para provar certezas em problemas olímpicos.",
      "topicos": [
        "Casa dos Pombos",
        "Pior caso",
        "Contagem"
      ]
    },
    {
      "id": "vid-pic-paridade",
      "titulo": "Problemas envolvendo paridade",
      "canal": "PIC OBMEP",
      "autor": "Aritmética • Aula 18",
      "categoria": "Aulas PIC",
      "nivel": "Níveis 1 e 2",
      "duracao": "15:56",
      "tipo": "video",
      "youtubeId": "PjzmaHnb-X0",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=PjzmaHnb-X0",
      "temaArte": "combinatoria",
      "resumo": "Estratégias elegantes com números pares e ímpares para decidir se uma tarefa é possível ou impossível em jogos e tabuleiros.",
      "topicos": [
        "Paridade",
        "Invariantes",
        "Aritmética"
      ]
    },
    {
      "id": "vid-pic-aditivo",
      "titulo": "Contagem — Princípio Aditivo",
      "canal": "PIC OBMEP",
      "autor": "Contagem • Aula 1",
      "categoria": "Aulas PIC",
      "nivel": "Nível 1",
      "duracao": "13:03",
      "tipo": "video",
      "youtubeId": "6vDcJoLj9hg",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=6vDcJoLj9hg",
      "temaArte": "portal",
      "resumo": "Ponto de partida ideal para contagem olímpica: separar casos disjuntos sem esquecer possibilidades e sem contar duas vezes.",
      "topicos": [
        "Princípio Aditivo",
        "Casos disjuntos",
        "Nível 1"
      ]
    },
    {
      "id": "vid-isto-roda",
      "titulo": "Reinventar a roda (Largura constante)",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • T01E01",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "Episódio",
      "tipo": "video",
      "youtubeId": "fK_v-hyMrUo",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=fK_v-hyMrUo",
      "temaArte": "roda",
      "resumo": "Por que tampas de esgoto são circulares? Conheça o triângulo de Reuleaux e curvas não circulares que rolam com altura constante.",
      "topicos": [
        "Geometria plana",
        "Reuleaux",
        "Curiosidades"
      ]
    },
    {
      "id": "vid-isto-google",
      "titulo": "Como é que o Google “googla”?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • T01E02",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "Episódio",
      "tipo": "video",
      "youtubeId": "DZ0hq2sQg28",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=DZ0hq2sQg28",
      "temaArte": "mundo",
      "resumo": "Entenda como a matemática dos grafos, pesos e probabilidades ajuda um buscador a ordenar páginas na internet.",
      "topicos": [
        "Grafos",
        "Algoritmos",
        "Aplicações"
      ]
    },
    {
      "id": "vid-isto-acaso",
      "titulo": "Por acaso sabe o que é o acaso?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • T08E02",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "Episódio",
      "tipo": "video",
      "youtubeId": "N6cWt9qq3Y4",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=N6cWt9qq3Y4",
      "temaArte": "provas",
      "resumo": "Uma conversa envolvente sobre aleatoriedade, falácia do jogador e por que nossa intuição costuma errar em probabilidade.",
      "topicos": [
        "Probabilidade",
        "Estatística",
        "Intuição"
      ]
    },
    {
      "id": "vid-isto-zero",
      "titulo": "Mas afinal, quando criámos o zero?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • SPM",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "10:01",
      "tipo": "video",
      "youtubeId": "hZ7fSjk64Ts",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=hZ7fSjk64Ts",
      "temaArte": "numeros",
      "resumo": "Da necessidade de marcar o vazio até virar peça fundamental do sistema decimal e da álgebra moderna.",
      "topicos": [
        "História",
        "Sistema decimal",
        "Números"
      ]
    },
    {
      "id": "vid-isto-infinito",
      "titulo": "Espera lá!… mas há vários infinitos?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • SPM",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "10:01",
      "tipo": "video",
      "youtubeId": "Sywk07NMpkg",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=Sywk07NMpkg",
      "temaArte": "acervo",
      "resumo": "Descubra por que nem todos os conjuntos infinitos têm o mesmo tamanho e como Cantor comparou naturais e reais.",
      "topicos": [
        "Conjuntos",
        "Infinito",
        "Raciocínio"
      ]
    },
    {
      "id": "vid-obmep-doc",
      "titulo": "Documentário OBMEP Completo",
      "canal": "OBMEP Oficial",
      "autor": "IMPA",
      "categoria": "Inspiração",
      "nivel": "Geral",
      "duracao": "20:01",
      "tipo": "video",
      "youtubeId": "sgiT4aylNGQ",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=sgiT4aylNGQ",
      "temaArte": "medalha",
      "resumo": "Os bastidores da maior olimpíada científica do Brasil e como a matemática transforma a rotina de estudantes e escolas.",
      "topicos": [
        "OBMEP",
        "Histórias reais",
        "Inspiração"
      ]
    },
    {
      "id": "vid-obmep-premiacao",
      "titulo": "Encontro de Medalhistas e Premiação",
      "canal": "OBMEP Oficial",
      "autor": "IMPA",
      "categoria": "Inspiração",
      "nivel": "Geral",
      "duracao": "7:48",
      "tipo": "video",
      "youtubeId": "rOc5JuSYddQ",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=rOc5JuSYddQ",
      "temaArte": "medalha",
      "resumo": "Melhores momentos do encontro anual de medalhistas — inspiração direta para encarar a 1ª e a 2ª fases com entusiasmo.",
      "topicos": [
        "Medalhistas",
        "Premiação",
        "Comunidade"
      ]
    },
    {
      "id": "pl-poti-comb",
      "titulo": "Coleção POTI — Combinatória (Nível 2)",
      "canal": "Polos Olímpicos (POTI)",
      "autor": "IMPA / OBMEP",
      "categoria": "Playlists",
      "nivel": "Nível 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLYMD22oJpAr1BeKQOhvLALkkd87s_ta59",
      "url": "https://www.youtube.com/playlist?list=PLYMD22oJpAr1BeKQOhvLALkkd87s_ta59",
      "temaArte": "combinatoria",
      "resumo": "Série completa de aulas de combinatória dos Polos Olímpicos para o 8º e 9º Anos — navegue pelas aulas sem sair da CMAT.",
      "topicos": [
        "Playlist",
        "Combinatória",
        "Nível 2"
      ]
    },
    {
      "id": "pl-poti-tn",
      "titulo": "Coleção POTI — Teoria dos Números (Nível 2)",
      "canal": "Polos Olímpicos (POTI)",
      "autor": "IMPA / OBMEP",
      "categoria": "Playlists",
      "nivel": "Nível 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLYMD22oJpAr31W5rXB4KEhMxe7w3XVZGc",
      "url": "https://www.youtube.com/playlist?list=PLYMD22oJpAr31W5rXB4KEhMxe7w3XVZGc",
      "temaArte": "numeros",
      "resumo": "Playlist oficial com divisibilidade, primos, MDC/MMC e congruências para o Nível 2, reproduzível direto no cinema da CMAT.",
      "topicos": [
        "Playlist",
        "Teoria dos Números",
        "Nível 2"
      ]
    },
    {
      "id": "pl-obmep-2025-f1",
      "titulo": "Provas e Soluções OBMEP 2025 — 1ª Fase",
      "canal": "Portal da Matemática OBMEP",
      "autor": "IMPA / OBMEP",
      "categoria": "Playlists",
      "nivel": "Níveis 1 e 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PL7RjLI0hJPfB1X4jaAeORD8TYFmXHsNms",
      "url": "https://www.youtube.com/playlist?list=PL7RjLI0hJPfB1X4jaAeORD8TYFmXHsNms",
      "temaArte": "provas",
      "resumo": "Resoluções oficiais comentadas da 1ª fase da OBMEP 2025 (Níveis 1, 2 e 3) para assistir em sequência dentro da CMAT.",
      "topicos": [
        "Playlist",
        "1ª Fase",
        "OBMEP 2025"
      ]
    },
    {
      "id": "pl-obmep-2024-f2",
      "titulo": "Provas e Soluções OBMEP 2024 — 2ª Fase",
      "canal": "Portal da Matemática OBMEP",
      "autor": "IMPA / OBMEP",
      "categoria": "Playlists",
      "nivel": "Níveis 1 e 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PL7RjLI0hJPfDes_205i1QrtbPzad-YXpb",
      "url": "https://www.youtube.com/playlist?list=PL7RjLI0hJPfDes_205i1QrtbPzad-YXpb",
      "temaArte": "geometria",
      "resumo": "Resoluções oficiais das questões discursivas da 2ª fase da OBMEP 2024 — excelente para aprender a justificar respostas.",
      "topicos": [
        "Playlist",
        "2ª Fase",
        "Discursivas"
      ]
    },
    {
      "id": "vid-3b1b-putnam",
      "titulo": "O problema mais difícil da prova mais difícil (3Blue1Brown)",
      "canal": "3Blue1Brown",
      "autor": "Grant Sanderson • Inglês (use legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "11:15",
      "tipo": "video",
      "youtubeId": "OkmNXy7er84",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=OkmNXy7er84",
      "temaArte": "geometria",
      "resumo": "Visualização extraordinária de um problema geométrico da competição Putnam que parece assustador — até você mudar o ponto de vista.",
      "topicos": [
        "Inglês (CC)",
        "Geometria",
        "Intuição visual"
      ]
    },
    {
      "id": "vid-veritasium-collatz",
      "titulo": "O problema mais simples que ninguém resolveu — 3x + 1",
      "canal": "Veritasium",
      "autor": "Derek Muller • Inglês (use legendas CC)",
      "categoria": "Internacional",
      "nivel": "Geral",
      "duracao": "22:09",
      "tipo": "video",
      "youtubeId": "094y1Z2wpJg",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=094y1Z2wpJg",
      "temaArte": "numeros",
      "resumo": "A Conjectura de Collatz: se for par, divida por 2; se for ímpar, faça 3x + 1. Qualquer aluno entende a regra — mas ninguém provou até hoje!",
      "topicos": [
        "Inglês (CC)",
        "Conjectura de Collatz",
        "Paridade"
      ]
    },
    {
      "id": "vid-teded-enigma",
      "titulo": "Você consegue resolver o enigma lógico? (TED-Ed)",
      "canal": "TED-Ed",
      "autor": "Dan Finkel • Inglês (use legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "3:25",
      "tipo": "video",
      "youtubeId": "9uZ-jeZS8d0",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=9uZ-jeZS8d0",
      "temaArte": "pic",
      "resumo": "Animação curta e genial no estilo de raciocínio olímpico: pause o vídeo no desafio, teste hipóteses e compare sua estratégia com a solução.",
      "topicos": [
        "Inglês (CC)",
        "Lógica",
        "Desafio curto"
      ]
    },
    {
      "id": "vid-quanta-primos",
      "titulo": "A jovem estudante que resolveu um teorema sobre primos",
      "canal": "Quanta Magazine",
      "autor": "Quanta Science • Inglês (use legendas CC)",
      "categoria": "Internacional",
      "nivel": "Geral",
      "duracao": "5:15",
      "tipo": "video",
      "youtubeId": "Kqi_6v2RGB0",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=Kqi_6v2RGB0",
      "temaArte": "acervo",
      "resumo": "História inspiradora sobre como curiosidade e raciocínio limpo abriram caminho para uma demonstração envolvendo números primos.",
      "topicos": [
        "Inglês (CC)",
        "Números primos",
        "Inspiração"
      ]
    },
    {
      "id": "vid-bprp-algebra",
      "titulo": "Equação de 4º grau resolvida completando quadrados",
      "canal": "blackpenredpen",
      "autor": "bprp • Inglês (use legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "11:07",
      "tipo": "video",
      "youtubeId": "QhQ8cgVOzFc",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=QhQ8cgVOzFc",
      "temaArte": "portal",
      "resumo": "Um truque algébrico clássico para quem quer ir além no 8º e 9º Ano: transformar uma equação aparentemente impossível com fatoração limpa.",
      "topicos": [
        "Inglês (CC)",
        "Álgebra",
        "Fatoração"
      ]
    },
    {
      "id": "vid-myd-area",
      "titulo": "Qual é a área? Desafio geométrico viral (MindYourDecisions)",
      "canal": "MindYourDecisions",
      "autor": "Presh Talwalkar • Inglês (use legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "9:50",
      "tipo": "video",
      "youtubeId": "xnE_sO7PbBs",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=xnE_sO7PbBs",
      "temaArte": "combinatoria",
      "resumo": "Problema clássico de decomposição de áreas — exatamente o tipo de sacada geométrica visual que brilha em provas da OBMEP e do Canguru.",
      "topicos": [
        "Inglês (CC)",
        "Áreas",
        "Geometria"
      ]
    }
  ],
  "mundoAfora": {
    "portais": [
      {
        "nome": "Banco de Questões OBMEP",
        "idioma": "PT-BR",
        "tipo": "Problemas & PDFs",
        "url": "https://www.obmep.org.br/banco.htm",
        "descricao": "Coletâneas anuais de problemas dos Níveis 1, 2 e 3 com busca por tema e resoluções completas em PDF — ideal para imprimir ou estudar offline."
      },
      {
        "nome": "Isto é Matemática",
        "idioma": "PT",
        "tipo": "Vídeos de divulgação",
        "url": "https://www.youtube.com/@istoematematica",
        "descricao": "Série apresentada por Rogério Martins (Sociedade Portuguesa de Matemática) revelando a matemática escondida no cotidiano em episódios curtos."
      },
      {
        "nome": "Atractor — Matemática Interativa",
        "idioma": "PT",
        "tipo": "Simulações & Arte",
        "url": "https://www.atractor.pt/",
        "descricao": "Projeto da Universidade do Porto com aplicativos visuais, simetrias, poliedros e exposições que tornam conceitos geométricos concretos."
      },
      {
        "nome": "NRICH — Cambridge",
        "idioma": "EN",
        "tipo": "Desafios investigativos",
        "url": "https://nrich.maths.org/",
        "descricao": "Portal da Universidade de Cambridge com milhares de problemas ricos, jogos estratégicos e tarefas de investigação para todas as idades."
      },
      {
        "nome": "Matemática Mundo Afora (OBMEP)",
        "idioma": "PT-BR",
        "tipo": "Curadoria oficial",
        "url": "https://www.obmep.org.br/matematica_mundo_afora.htm",
        "descricao": "Índice da própria OBMEP reunindo projetos internacionais, clássicos como os Elementos de Euclides e páginas de divulgação científica."
      }
    ],
    "competicoes": [
      {
        "sigla": "OBMEP",
        "nome": "Olimpíada Brasileira de Matemática das Escolas Públicas",
        "escopo": "Nacional • Níveis 1 (6º–7º), 2 (8º–9º) e 3 (EM)",
        "url": "https://www.obmep.org.br/",
        "descricao": "A maior olimpíada científica do Brasil, aberta também às escolas privadas. Possui 1ª fase (20 questões objetivas) e 2ª fase (6 questões discursivas)."
      },
      {
        "sigla": "OBM",
        "nome": "Olimpíada Brasileira de Matemática",
        "escopo": "Nacional • Seletiva internacional",
        "url": "https://www.obm.org.br/",
        "descricao": "Reúne estudantes com destaque em olimpíadas regionais e seleciona as equipes brasileiras para competições internacionais como IMO e OIM."
      },
      {
        "sigla": "CANGURU",
        "nome": "Canguru de Matemática Brasil",
        "escopo": "Internacional • 3º ano EF ao EM",
        "url": "https://www.cangurudematematicabrasil.com.br/",
        "descricao": "Versão brasileira do maior concurso internacional de matemática do mundo, famosa por questões visuais, criativas e cheias de lógica."
      },
      {
        "sigla": "IMO",
        "nome": "International Mathematical Olympiad",
        "escopo": "Mundial • Ensino Médio",
        "url": "https://www.imo-official.org/",
        "descricao": "O campeonato mundial de matemática escolar, realizado anualmente desde 1959 com mais de 100 países participantes."
      },
      {
        "sigla": "OMA / MAYO",
        "nome": "Olimpíada de Mayo / OMA",
        "escopo": "Iberoamericana • Categorias 1 e 2",
        "url": "https://www.oma.org.ar/",
        "descricao": "Competição internacional voltada para jovens talentos da América Latina, Espanha e Portugal, excelente porta de entrada para provas discursivas."
      }
    ],
    "instituicoes": [
      {
        "sigla": "IMPA",
        "nome": "Instituto de Matemática Pura e Aplicada",
        "url": "https://impa.br/",
        "descricao": "Centro de referência mundial em pesquisa matemática no Rio de Janeiro e realizador geral da OBMEP e do Portal da Matemática."
      },
      {
        "sigla": "SBM",
        "nome": "Sociedade Brasileira de Matemática",
        "url": "https://www.sbm.org.br/",
        "descricao": "Entidade científica que promove o ensino e a pesquisa da matemática no Brasil, apoiando livros, revistas e olimpíadas."
      },
      {
        "sigla": "LINKS",
        "nome": "Diretório de Links da OBMEP",
        "url": "https://www.obmep.org.br/links.htm",
        "descricao": "Página oficial de referência com instituições parceiras e outras competições nacionais e internacionais."
      }
    ]
  }
};
