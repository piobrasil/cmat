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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Comece sempre pela única caixa que fornece informação nova — a etiqueta MISTAS.</div><ol><li>Como <em>todas</em> as etiquetas estão erradas, a caixa <strong>MISTAS</strong> não pode conter maçãs e peras juntas.</li><li>Ao retirar uma maçã dessa caixa, concluímos com certeza que ela contém <strong>somente maçãs</strong>.</li><li>Sobram dois conteúdos reais: <em>somente peras</em> e <em>mista</em>. A caixa etiquetada <strong>PERAS</strong> não pode ter somente peras (sua etiqueta está errada!).</li><li>Portanto, a caixa <strong>PERAS</strong> é a <strong>mista</strong> — e, por eliminação, a caixa <strong>MAÇÃS</strong> contém somente peras.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Releia os 3 pares (etiqueta ≠ conteúdo): MAÇÃS→peras ✓, PERAS→mista ✓, MISTAS→maçãs ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Testar primeiro a caixa MAÇÃS ou PERAS: se sair uma maçã da caixa PERAS, ela ainda poderia ser somente maçãs ou mista.</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null,
      "figuraSolucao": "sol-caixas"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Em contagem com restrição, preencha primeiro a casa mais restrita (a unidade par).</div><ol><li>Para o número ser par, o último algarismo pertence a <span class=\"m-expr\">{2, 4}</span>: são <strong>2 escolhas</strong>.</li><li>Os algarismos precisam ser <strong>distintos</strong>, então o algarismo já usado na unidade não pode voltar. Restam <strong>4 opções</strong> para a centena.</li><li>Já usados 2 algarismos, sobram <strong>3 opções</strong> para a dezena.</li><li>Pelo Princípio Multiplicativo: <span class=\"m-expr\">4 × 3 × 2 = 24</span> senhas pares distintas.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Com final 2 há <span class=\"m-expr\">4 × 3 = 12</span> senhas; com final 4 há mais 12. Soma: <span class=\"m-expr\">12 + 12 = 24</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Começar pela 1ª posição com 5 opções: depois você não saberia se já gastou um número par ou não!</div>",
      "tecnicaId": "contagem",
      "simulacaoId": "caminhos",
      "figuraSolucao": "sol-cadeado"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Dias da semana formam um relógio de tamanho 7: só importa o resto da divisão por 7.</div><ol><li>Cada bloco de 7 dias devolve exatamente para a mesma terça-feira.</li><li>Dividimos 100 por 7: <span class=\"m-expr\">100 = 14 × 7 + 2</span> (quociente 14 semanas, resto <strong>2</strong>).</li><li>Avançamos 2 posições no ciclo a partir de terça: terça → quarta (+1) → <strong>quinta-feira (+2)</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Em 98 dias (<span class=\"m-expr\">14 × 7</span>) é terça novamente; dia 99 é quarta; dia 100 é <strong>quinta-feira</strong> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Confundir o quociente (14) com o resto (2) ou contar terça como dia 1 em vez de dia 0.</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio",
      "figuraSolucao": "sol-ciclo-7"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Para ter certeza absoluta, suponha sempre o pior azar possível — e some 1.</div><ol><li>Existem apenas <strong>3 cores</strong> (azul, preta e branca), que funcionam como 3 gaiolas.</li><li>No pior cenário, as 3 primeiras meias retiradas são uma de cada cor (nenhum par ainda).</li><li>A <strong>4ª meia</strong> obrigatoriamente repete uma das 3 cores já na sua mão, formando um par!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Com 3 meias é possível falhar (1 azul, 1 preta, 1 branca). Com 4, é matematicamente impossível falhar ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar as quantidades (6, 5 e 4) no cálculo. Elas não mudam o resultado porque há pelo menos 2 meias de cada cor.</div>",
      "tecnicaId": "pombos",
      "simulacaoId": "pombos",
      "figuraSolucao": "sol-pombos"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Quando dois retângulos compartilham a mesma altura, a razão das áreas é igual à razão das bases.</div><ol><li>Na linha de cima, as áreas são <span class=\"m-expr\">12</span> e <span class=\"m-expr\">18</span>. A razão é <span class=\"frac\"><span class=\"num\">18</span><span class=\"den\">12</span></span> = <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span>.</li><li>Portanto, a coluna da direita tem largura igual a <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span> da coluna da esquerda.</li><li>Na linha de baixo, a altura é outra, mas a razão das larguras é <strong>a mesma</strong>: <span class=\"m-expr\">x = 24 ×</span> <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span> = <strong>36 cm<sup>2</sup></strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Produtos cruzados: <span class=\"m-expr\">12 × 36 = 432</span> e <span class=\"m-expr\">18 × 24 = 432</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que é uma soma em vez de proporção (fazer <span class=\"m-expr\">24 + 6 = 30</span>!). Áreas em grade sempre multiplicam em cruz.</div>",
      "tecnicaId": "areas",
      "simulacaoId": null,
      "figuraSolucao": "sol-retangulos"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Desfaça a história de trás para frente, trocando cada operação pela sua inversa.</div><ol><li>Última operação foi <em>− 4</em> dando 10 → antes tínhamos <span class=\"m-expr\">10 + 4 = 14</span>.</li><li>Antes houve <em>÷ 2</em> dando 14 → tínhamos <span class=\"m-expr\">14 × 2 = 28</span>.</li><li>Antes houve <em>+ 7</em> dando 28 → tínhamos <span class=\"m-expr\">28 − 7 = 21</span>.</li><li>Primeira operação foi <em>× 3</em> dando 21 → começamos em <span class=\"m-expr\">21 ÷ 3 = <strong>7</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Indo para frente: <span class=\"m-expr\">7 × 3 = 21 → +7 = 28 → ÷2 = 14 → −4 = 10</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Desfazer as operações na ordem de ida em vez de inverter a ordem!</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null,
      "figuraSolucao": "sol-inverso"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Liste todos os candidatos válidos no formato 24h — são pouquíssimos!</div><ol><li>Sequências de 4 algarismos consecutivos crescentes: <code>0123</code>, <code>1234</code>, <code>2345</code>, <code>3456</code>...</li><li>Como o relógio vai apenas até <code>23:59</code>, só existem <code>01:23</code>, <code>12:34</code> e <code>23:45</code>.</li><li>O próximo após <code>12:34</code> é <code>23:45</code>. Diferença: <span class=\"m-expr\">23h45 − 12h34 = 11h11</span>.</li><li>Em minutos: <span class=\"m-expr\">11 × 60 + 11 = 660 + 11 = <strong>671 minutos</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Somando 671 min (= 11h11) a 12:34 chegamos exatamente a 23:45 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que existe <code>13:45</code> — mas 1, 3, 4, 5 não são consecutivos (pula o 2!).</div>",
      "tecnicaId": "restos",
      "simulacaoId": null,
      "figuraSolucao": "sol-relogio"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> A área do triângulo depende só da base e da altura perpendicular — não importa onde P esteja na paralela!</div><ol><li>Fixe a base <span class=\"m-var\">AB</span> = <strong>8 cm</strong>.</li><li>Como <span class=\"m-var\">CD</span> é paralelo a <span class=\"m-var\">AB</span>, a altura de <span class=\"m-var\">P</span> até <span class=\"m-var\">AB</span> é sempre o próprio lado do quadrado: <strong>h = 8 cm</strong>.</li><li>Logo, <span class=\"m-expr\">Área =</span> <span class=\"frac\"><span class=\"num\">8 × 8</span><span class=\"den\">2</span></span> = <strong>32 cm<sup>2</sup></strong>, exatamente metade do quadrado.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Se P = D, temos um triângulo retângulo de catetos 8 e 8 → área <span class=\"m-expr\">32 cm<sup>2</sup></span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Pensar que a área varia quando o ponto P desliza para os cantos C ou D.</div>",
      "tecnicaId": "areas",
      "simulacaoId": null,
      "figuraSolucao": "sol-triangulo"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Use o Método da Soma (Triângulo de Pascal): cada vértice recebe a soma da esquerda + de baixo.</div><ol><li>Nas bordas inferior e esquerda, só há <strong>1 caminho</strong> até cada vértice.</li><li>Linha do meio: <span class=\"m-expr\">1+1=2</span>, <span class=\"m-expr\">2+1=3</span>, <span class=\"m-expr\">3+1=4</span>.</li><li>Linha de cima: <span class=\"m-expr\">1+2=3</span>, <span class=\"m-expr\">3+3=6</span>, <span class=\"m-expr\">6+4=<strong>10</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Fórmula combinatória: 5 passos no total com 2 para cima → <span class=\"m-expr\">C(5,2) = 5×4÷2 = 10</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Contar quadradinhos (<span class=\"m-expr\">3 × 2 = 6</span>) em vez de caminhos entre vértices.</div>",
      "tecnicaId": "contagem",
      "simulacaoId": "caminhos",
      "figuraSolucao": "sol-grade"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Fatore em primos e multiplique os expoentes somados de 1 (um para incluir o expoente zero!).</div><ol><li>Decomposição: <span class=\"m-expr\">360 = 2<sup>3</sup> × 3<sup>2</sup> × 5<sup>1</sup></span>.</li><li>Para montar qualquer divisor, escolhemos os expoentes independentemente: <span class=\"m-expr\">a ∈ {0,1,2,3}</span> (4 opções), <span class=\"m-expr\">b ∈ {0,1,2}</span> (3 opções) e <span class=\"m-expr\">c ∈ {0,1}</span> (2 opções).</li><li>Total: <span class=\"m-expr\">4 × 3 × 2 = <strong>24 divisores</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Como 360 não é quadrado perfeito, seus divisores vêm em 12 pares que multiplicam 360 (<span class=\"m-expr\">1×360, 2×180, ..., 18×20</span>) = 24 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer o expoente 0 e multiplicar <span class=\"m-expr\">3 × 2 × 1 = 6</span>.</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null,
      "figuraSolucao": "sol-360"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Use um invariante de coloração: compare o que cada peça consome com o que está disponível.</div><ol><li>O tabuleiro 8×8 original possui <strong>32 casas claras</strong> e <strong>32 casas escuras</strong>.</li><li>Cantos opostos têm sempre a <strong>mesma cor</strong> (ex.: ambos escuros). Removê-los deixa <strong>32 claras e 30 escuras</strong>.</li><li>Cada dominó 2×1 cobre exatamente <strong>1 clara e 1 escura</strong>. Para 31 dominós precisaríamos de 31 de cada cor — o que contradiz 32 vs. 30!</li><li>Logo, a cobertura é <strong>matematicamente impossível</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Teste na simulação <em>Tabuleiro Mutilado</em> clicando em <strong>Play</strong> para ver o travamento ao vivo!</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Olhar apenas o total de casas (62 é par!) e concluir que cabem 31 dominós.</div>",
      "tecnicaId": "paridade",
      "simulacaoId": "paridade",
      "figuraSolucao": "sol-tabuleiro"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Não ache x! Eleve a expressão dada ao quadrado para fazer surgir x² + 1/x² diretamente.</div><ol><li>Partimos de <span class=\"m-expr\">x + 1/x = 5</span> e elevamos os dois lados ao quadrado.</li><li><span class=\"m-expr\">(x + 1/x)<sup>2</sup> = x<sup>2</sup> + 2 · x · (1/x) + 1/x<sup>2</sup> = 25</span>.</li><li>Os termos <span class=\"m-expr\">x</span> e <span class=\"m-expr\">1/x</span> se cancelam, dando <span class=\"m-expr\">2 · 1 = 2</span>.</li><li>Subtraindo 2 dos dois lados: <span class=\"m-expr\">x<sup>2</sup> + 1/x<sup>2</sup> = 25 − 2 = <strong>23</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Confira o diagrama geométrico ao lado: os dois retângulos laranja têm área <span class=\"m-expr\">x · (1/x) = 1</span> cada.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer o termo do meio <span class=\"m-expr\">2ab</span> e responder <span class=\"m-expr\">5<sup>2</sup> = 25</span>!</div>",
      "tecnicaId": "areas",
      "simulacaoId": null,
      "figuraSolucao": "sol-x2"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> O algarismo das unidades é o resto mod 10 — multiplique apenas o último dígito a cada passo.</div><ol><li>Calculamos: <span class=\"m-expr\">7<sup>1</sup>→7, 7<sup>2</sup>→9, 7<sup>3</sup>→3, 7<sup>4</sup>→1, 7<sup>5</sup>→7</span>.</li><li>O ciclo <strong>(7, 9, 3, 1)</strong> tem comprimento <strong>4</strong>.</li><li>Dividimos o expoente: <span class=\"m-expr\">2027 = 506 × 4 + 3</span> (resto <strong>3</strong>).</li><li>A 3ª posição do ciclo é <strong>3</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Veja <span class=\"m-expr\">7<sup>7</sup> = 7<sup>4+3</sup></span> → termina em 3, igual a <span class=\"m-expr\">7<sup>3</sup> = 343</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar resto 0 como 0ª posição: quando o resto é 0, corresponde à 4ª posição (dígito 1).</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio",
      "figuraSolucao": "sol-ciclo-7"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Uma mediana sempre divide a área ao meio — aplique esse corte duas vezes seguidas!</div><ol><li>Como <span class=\"m-var\">D</span> é ponto médio de <span class=\"m-var\">BC</span>, os triângulos <span class=\"m-var\">ABD</span> e <span class=\"m-var\">ACD</span> têm bases iguais e mesma altura → cada um tem metade da área: <span class=\"m-expr\">Área(ABD) = 24 cm<sup>2</sup></span>.</li><li>Agora em <span class=\"m-var\">ABD</span>, <span class=\"m-var\">E</span> é ponto médio de <span class=\"m-var\">AD</span> → <span class=\"m-var\">BE</span> é mediana de <span class=\"m-var\">ABD</span>!</li><li>Logo, <span class=\"m-expr\">Área(ABE) = 24 ÷ 2 = <strong>12 cm<sup>2</sup></strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma das partes: ABE (12) + BDE (12) + ACD (24) = <span class=\"m-expr\">48 cm<sup>2</sup></span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que dividir duas vezes em partes diferentes dá 1/3 em vez de 1/4.</div>",
      "tecnicaId": "areas",
      "simulacaoId": null,
      "figuraSolucao": "sol-medianas"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Agrupe os números em pares que somam 11 — cada par vira uma gaiola da Casa dos Pombos!</div><ol><li>Formamos <strong>5 pares disjuntos</strong>: <span class=\"m-expr\">{1,10}, {2,9}, {3,8}, {4,7}, {5,6}</span>.</li><li>É possível pegar <strong>5 números</strong> sem formar soma 11 (ex.: 1, 2, 3, 4 e 5 — um de cada gaiola).</li><li>Ao pegar o <strong>6º número</strong>, ele obrigatoriamente cai numa gaiola já ocupada, completando soma 11!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Exemplo que falha com 5: <span class=\"m-expr\">{1,2,3,4,5}</span> (maior soma é <span class=\"m-expr\">4+5=9</span>). Com 6 é certeza ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 5 achando que metade de 10 já garante o par.</div>",
      "tecnicaId": "pombos",
      "simulacaoId": "pombos",
      "figuraSolucao": "sol-pares-11"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada aperto une duas pessoas (combinação): multiplique e divida por 2 para não contar dobrado.</div><ol><li>Com <span class=\"m-var\">n</span> pessoas, cada uma aperta <span class=\"m-expr\">n − 1</span> mãos → dividindo por 2 temos <span class=\"frac\"><span class=\"num\">n(n − 1)</span><span class=\"den\">2</span></span> = 66.</li><li>Multiplicando por 2: <span class=\"m-expr\">n(n − 1) = 132</span>.</li><li>Como <span class=\"m-expr\">11² = 121</span> e <span class=\"m-expr\">12² = 144</span>, testamos <span class=\"m-expr\">12 × 11 = 132</span>! Logo, <strong>n = 12 pessoas</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Com 12 pessoas: <span class=\"m-expr\">12 × 11 ÷ 2 = 66</span> apertos ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de dividir por 2 e montar <span class=\"m-expr\">n(n − 1) = 66</span> (não tem solução inteira!).</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null,
      "figuraSolucao": "sol-apertos"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Em volta de um único ponto no plano, todos os ângulos somam sempre exatamente 360°.</div><ol><li>Ângulo interno do quadrado: <strong>90°</strong>.</li><li>Hexágono regular (<span class=\"m-expr\">n = 6</span>): soma interna <span class=\"m-expr\">(6−2) × 180° = 720°</span> → cada ângulo interno mede <span class=\"m-expr\">720° ÷ 6 = <strong>120°</strong></span>.</li><li>Completando a volta: <span class=\"m-expr\">θ = 360° − (90° + 120°) = <strong>150°</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma em volta do vértice: <span class=\"m-expr\">90° + 120° + 150° = 360°</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar o ângulo externo (60°) do hexágono no lugar do interno (120°).</div>",
      "tecnicaId": "areas",
      "simulacaoId": null,
      "figuraSolucao": "sol-quad-hex"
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
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Tirar o resto transforma 4 condições em apenas 1: n − 1 é múltiplo do MMC(2, 3, 4, 5).</div><ol><li>Se <span class=\"m-var\">n</span> deixa resto 1 por 2, 3, 4 e 5, então <span class=\"m-expr\">n − 1</span> é divisível por <span class=\"m-expr\">MMC(2,3,4,5) = 60</span>.</li><li>Escrevemos <span class=\"m-expr\">n = 60k + 1</span> e testamos <span class=\"m-expr\">k = 1, 2, 3, 4, 5...</span> buscando um múltiplo de 7.</li><li><span class=\"m-expr\">61</span> (r=5), <span class=\"m-expr\">121</span> (r=2), <span class=\"m-expr\">181</span> (r=6), <span class=\"m-expr\">241</span> (r=3), <strong><span class=\"m-expr\">301 = 7 × 43</span></strong> (r=0 ✓!).</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Confira: <span class=\"m-expr\">301 = 150·2+1 = 100·3+1 = 75·4+1 = 60·5+1</span> e <span class=\"m-expr\">301 ÷ 7 = 43</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar <span class=\"m-expr\">2×3×4×5 = 120</span> em vez do MMC (60) — o 2 já está dentro do 4!</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio",
      "figuraSolucao": "sol-mmc-7"
    },
    {
      "id": "n1-10",
      "codigo": "OBM-N1-10",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "As camisas coloridas",
      "enunciado": "Ana, Beto e Caio vestem camisas <strong>azul</strong>, <strong>verde</strong> e <strong>amarela</strong> (uma cor diferente para cada um). Sabemos que <strong>Beto veste verde</strong> e <strong>Ana não veste azul</strong>. Qual é a cor da camisa de <strong>Ana</strong>?",
      "figura": "camisas-logica",
      "figuraSolucao": "sol-camisas",
      "alternativas": [
        "Azul",
        "Verde",
        "Amarela",
        "Azul ou amarela",
        "Não há dados suficientes"
      ],
      "correta": 2,
      "pistas": [
        "Beto já ocupou a cor verde. Quais duas cores sobram para Ana e Caio?",
        "Se Ana não veste azul e verde já saiu, qual é a única cor que resta para ela?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Monte uma tabela rápida de eliminação: cada pista apaga possibilidades.</div><ol><li>Beto veste <strong>verde</strong> → nem Ana nem Caio podem usar verde.</li><li>Sobram <em>azul</em> e <em>amarela</em> para Ana e Caio.</li><li>Como Ana <strong>não veste azul</strong>, a única opção possível para Ana é <strong>amarela</strong> (e Caio veste azul).</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Beto=verde, Ana=amarela (não azul ✓), Caio=azul ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Ignorar que cada pessoa veste uma cor <em>diferente</em>.</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n1-11",
      "codigo": "OBM-N1-11",
      "nivel": 1,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Torneio de pingue-pongue",
      "enunciado": "Em um campeonato com <strong>6 jogadores</strong>, cada participante enfrenta todos os outros exatamente <strong>uma vez</strong>. Quantas partidas serão disputadas no total?",
      "figura": "torneio-6",
      "figuraSolucao": "sol-apertos",
      "alternativas": [
        "12",
        "15",
        "18",
        "30",
        "36"
      ],
      "correta": 1,
      "pistas": [
        "O 1º jogador faz 5 jogos; o 2º faz 4 novos jogos; o 3º faz 3 novos jogos...",
        "Some <span class=\"m-expr\">5 + 4 + 3 + 2 + 1</span> ou use <span class=\"m-expr\">6 × 5 ÷ 2</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Conte cada partida uma única vez — como os apertos de mão!</div><ol><li>Cada um dos 6 jogadores enfrenta os outros 5 → <span class=\"m-expr\">6 × 5 = 30</span>.</li><li>Mas assim contamos <em>Ana × Bia</em> e <em>Bia × Ana</em> como jogos diferentes!</li><li>Dividindo por 2: <span class=\"m-expr\">30 ÷ 2 = <strong>15 partidas</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Somando jogos novos: <span class=\"m-expr\">5 + 4 + 3 + 2 + 1 = 15</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de dividir por 2 e responder 30.</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n1-12",
      "codigo": "OBM-N1-12",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "O truque de Gauss até 40",
      "enunciado": "Qual é a soma de todos os números inteiros de <strong>1 até 40</strong>: <span class=\"m-expr\">1 + 2 + 3 + … + 39 + 40</span>?",
      "figura": "gauss-40",
      "figuraSolucao": "sol-gauss",
      "alternativas": [
        "780",
        "800",
        "810",
        "820",
        "840"
      ],
      "correta": 3,
      "pistas": [
        "Agrupe o primeiro com o último (<span class=\"m-expr\">1 + 40</span>), o segundo com o penúltimo (<span class=\"m-expr\">2 + 39</span>)...",
        "Quantos pares de soma <strong>41</strong> existem entre 1 e 40?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Parear extremos transforma uma soma longa em uma única multiplicação (truque de Gauss).</div><ol><li><span class=\"m-expr\">1 + 40 = 41</span>, <span class=\"m-expr\">2 + 39 = 41</span>, ..., <span class=\"m-expr\">20 + 21 = 41</span>.</li><li>São exatamente <strong>20 pares</strong>, todos com soma <strong>41</strong>.</li><li>Total: <span class=\"m-expr\">20 × 41 = <strong>820</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Fórmula geral <span class=\"frac\"><span class=\"num\">n(n+1)</span><span class=\"den\">2</span></span>: <span class=\"m-expr\">40 × 41 ÷ 2 = 820</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Multiplicar <span class=\"m-expr\">40 × 40 ÷ 2 = 800</span> e esquecer o +1 de cada par.</div>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n1-13",
      "codigo": "OBM-N1-13",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "O quadrado que cresceu",
      "enunciado": "Um quadrado tem perímetro igual a <strong>28 cm</strong>. Se aumentarmos cada lado em <strong>3 cm</strong>, qual será a <strong>nova área</strong> do quadrado?",
      "figura": "quadrado-cresce",
      "figuraSolucao": "sol-quad-cresce",
      "alternativas": [
        "49 cm²",
        "64 cm²",
        "81 cm²",
        "100 cm²",
        "121 cm²"
      ],
      "correta": 3,
      "pistas": [
        "Divida o perímetro por 4 para achar o lado original.",
        "Some 3 cm ao lado e depois calcule a nova área (<span class=\"m-expr\">lado²</span>)."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Sempre descubra primeiro a medida do lado antes de mexer na área.</div><ol><li>Lado original: <span class=\"m-expr\">28 ÷ 4 = 7 cm</span>.</li><li>Novo lado: <span class=\"m-expr\">7 + 3 = 10 cm</span>.</li><li>Nova área: <span class=\"m-expr\">10 × 10 = <strong>100 cm<sup>2</sup></strong></span> (aumentou 51 cm²!).</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Veja na figura: <span class=\"m-expr\">49 + 21 + 21 + 9 = 100 cm<sup>2</sup></span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Somar 9 cm² diretamente à área antiga (<span class=\"m-expr\">49 + 9 = 58</span>) — faltam as duas faixas laterais!</div>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n1-14",
      "codigo": "OBM-N1-14",
      "nivel": 1,
      "tema": "Álgebra",
      "formato": "multipla",
      "titulo": "Três consecutivos somando 72",
      "enunciado": "A soma de <strong>três números inteiros consecutivos</strong> é <strong>72</strong>. Qual é o <strong>maior</strong> desses três números?",
      "figura": "consecutivos-72",
      "figuraSolucao": "sol-consecutivos",
      "alternativas": [
        "23",
        "24",
        "25",
        "26",
        "27"
      ],
      "correta": 2,
      "pistas": [
        "A média de três números consecutivos é sempre o número do <strong>meio</strong>!",
        "Divida 72 por 3 para descobrir o do meio — e atenção: a pergunta pede o <em>maior</em>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Em sequências consecutivas, a soma é exatamente 3 vezes o termo central.</div><ol><li>O termo do meio é <span class=\"m-expr\">72 ÷ 3 = <strong>24</strong></span>.</li><li>Logo, os três números são <span class=\"m-expr\">23, 24, 25</span>.</li><li>O <strong>maior</strong> deles é <strong>25</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma real: <span class=\"m-expr\">23 + 24 + 25 = 72</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Parar no 24 sem reler que o enunciado pede o <em>maior</em> número.</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n1-15",
      "codigo": "OBM-N1-15",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "A subida da lesma",
      "enunciado": "Uma lesma está no pé de um muro de <strong>10 metros</strong>. Durante o dia ela sobe <strong>3 metros</strong>, mas à noite dorme e escorrega <strong>2 metros</strong>. Em qual dia ela alcança o topo do muro?",
      "figura": "lesma-muro",
      "figuraSolucao": "sol-lesma",
      "alternativas": [
        "7º dia",
        "8º dia",
        "9º dia",
        "10º dia",
        "11º dia"
      ],
      "correta": 1,
      "pistas": [
        "Cuidado com o último dia! Quando ela encosta em 10 m durante o dia, ela <em>não</em> escorrega de novo.",
        "Onde ela está ao acordar no 8º dia?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Isole sempre o último salto: ela vence assim que alcança o topo durante o dia.</div><ol><li>A cada ciclo completo (dia + noite) ela avança <span class=\"m-expr\">3 − 2 = 1 m</span>.</li><li>Ao final de 7 noites completas, ela está na altura de <strong>7 metros</strong>.</li><li>No <strong>8º dia</strong>, sobe 3 m: <span class=\"m-expr\">7 + 3 = <strong>10 m</strong></span> — chegou ao topo e não escorrega mais!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Dia 1→3(noite 1), ..., Dia 7→9(noite 7), <strong>Dia 8→10 ✓</strong>.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Fazer <span class=\"m-expr\">10 ÷ 1 = 10 dias</span> sem perceber que no 8º dia ela já chega durante a subida.</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n1-16",
      "codigo": "OBM-N1-16",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "discursiva",
      "titulo": "Balas com sobra 1",
      "enunciado": "Helena tem um pacote de balas (mais de 1 bala). Quando ela divide igualmente entre <strong>2</strong>, entre <strong>3</strong> ou entre <strong>5</strong> amigos, sempre <strong>sobra 1 bala</strong>. Qual é o menor número de balas possível?",
      "figura": "balas-mmc",
      "figuraSolucao": "sol-mmc-7",
      "respostaCurta": "31 balas",
      "pistas": [
        "Se ela escondesse a bala que sobra, o restante seria divisível por 2, 3 e 5 ao mesmo tempo!",
        "Calcule <span class=\"m-expr\">MMC(2, 3, 5)</span> e depois devolva a bala escondida (+1)."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Subtraia o resto comum para cair direto no MMC.</div><ol><li>Escondendo 1 bala, a quantidade restante <span class=\"m-expr\">B − 1</span> é múltipla de 2, 3 e 5.</li><li>Como são todos primos, <span class=\"m-expr\">MMC(2, 3, 5) = 2 × 3 × 5 = 30</span>.</li><li>Devolvendo a bala: <span class=\"m-expr\">B = 30 + 1 = <strong>31 balas</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> <span class=\"m-expr\">31 = 15·2+1 = 10·3+1 = 6·5+1</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 1 (que também deixa resto 1, mas o enunciado exclui 1!).</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio"
    },
    {
      "id": "n1-17",
      "codigo": "OBM-N1-17",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "A moldura do retrato",
      "enunciado": "Um retângulo externo mede <strong>10 cm × 6 cm</strong> e contém um recorte branco interno de <strong>4 cm × 3 cm</strong>. Qual é a área da <strong>região sombreada</strong> (moldura)?",
      "figura": "moldura-area",
      "figuraSolucao": "sol-moldura",
      "alternativas": [
        "36 cm²",
        "42 cm²",
        "48 cm²",
        "52 cm²",
        "60 cm²"
      ],
      "correta": 2,
      "pistas": [
        "Em vez de quebrar a moldura em 4 tiras, pense em <strong>Área Total − Parte Branca</strong>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Subtrair o furo branco é muito mais rápido e seguro do que fatiar a moldura.</div><ol><li>Área do retângulo grande: <span class=\"m-expr\">10 × 6 = 60 cm<sup>2</sup></span>.</li><li>Área do recorte branco: <span class=\"m-expr\">4 × 3 = 12 cm<sup>2</sup></span>.</li><li>Moldura sombreada: <span class=\"m-expr\">60 − 12 = <strong>48 cm<sup>2</sup></strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma das partes = área total: <span class=\"m-expr\">48 + 12 = 60 cm<sup>2</sup></span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Somar as duas áreas em vez de subtrair (<span class=\"m-expr\">60 + 12 = 72</span>).</div>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n1-18",
      "codigo": "OBM-N1-18",
      "nivel": 1,
      "tema": "Contagem",
      "formato": "discursiva",
      "titulo": "Números com o zero",
      "enunciado": "Quantos números de <strong>2 algarismos distintos</strong> podemos formar usando apenas os algarismos <span class=\"m-expr\">{0, 1, 2, 3}</span>?",
      "figura": "digitos-zero",
      "figuraSolucao": "sol-cadeado",
      "respostaCurta": "9 números",
      "pistas": [
        "Um número de 2 algarismos pode começar com <strong>0</strong>?",
        "Depois de escolher a dezena (entre 1, 2 e 3), lembre-se que o <strong>0 volta a ficar disponível</strong> para a unidade!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Comece pela dezena porque o zero é proibido na primeira casa.</div><ol><li>Na casa das <strong>dezenas</strong>, só podemos usar <span class=\"m-expr\">{1, 2, 3}</span>: <strong>3 escolhas</strong>.</li><li>Na casa das <strong>unidades</strong>, não podemos repetir o dígito usado, mas o <strong>0 está liberado</strong>! Sobram <strong>3 escolhas</strong>.</li><li>Total: <span class=\"m-expr\">3 × 3 = <strong>9 números</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Lista completa: 10, 12, 13, 20, 21, 23, 30, 31, 32 → 9 números ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Fazer <span class=\"m-expr\">4 × 3 = 12</span> (contando 01, 02 e 03 como números de 2 algarismos!).</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n2-10",
      "codigo": "OBM-N2-10",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Zeros no final de 25!",
      "enunciado": "Ao multiplicarmos todos os inteiros de 1 até 25 (<span class=\"m-expr\">25!</span>), com quantos <strong>zeros seguidos</strong> esse número gigante termina?",
      "figura": "fatorial-zeros",
      "figuraSolucao": "sol-zeros",
      "alternativas": [
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "correta": 2,
      "pistas": [
        "Cada zero no final vem de um par <span class=\"m-expr\">2 × 5 = 10</span>. Há muito mais fatores 2 do que fatores 5!",
        "Cuidado com o número <strong>25</strong>: quantos fatores 5 ele guarda dentro de si?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Conte quantas vezes o fator primo 5 aparece na fatoração de 25! (fórmula de Legendre).</div><ol><li>Múltiplos de 5 até 25: 5, 10, 15, 20, 25 → são <strong>5</strong> contribuições iniciais.</li><li>Mas <span class=\"m-expr\">25 = 5 × 5</span> tem um <strong>segundo fator 5</strong> escondido! (+1 contribuição).</li><li>Total de fatores 5: <span class=\"m-expr\">5 + 1 = <strong>6 zeros</strong></span> no final!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Fórmula: <span class=\"m-expr\">⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder apenas 5 esquecendo que 25 = 5² entrega dois fatores 5.</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n2-11",
      "codigo": "OBM-N2-11",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Descobrindo o polígono",
      "enunciado": "A soma dos ângulos internos de um polígono convexo é <strong>1260°</strong>. Quantos <strong>lados</strong> possui esse polígono?",
      "figura": "poligono-1260",
      "figuraSolucao": "sol-quad-hex",
      "alternativas": [
        "7 (heptágono)",
        "8 (octógono)",
        "9 (eneágono)",
        "10 (decágono)",
        "12 (dodecágono)"
      ],
      "correta": 2,
      "pistas": [
        "Todo polígono de <span class=\"m-var\">n</span> lados se divide em <span class=\"m-expr\">n − 2</span> triângulos a partir de um vértice.",
        "Divida 1260° por 180° e depois some 2!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada triângulo guarda 180° — conte quantos triângulos cabem dentro do polígono.</div><ol><li>Fórmula: <span class=\"m-expr\">S<sub>i</sub> = (n − 2) × 180° = 1260°</span>.</li><li>Dividindo por 180°: <span class=\"m-expr\">n − 2 = 1260 ÷ 180 = 7</span> triângulos.</li><li>Logo: <span class=\"m-expr\">n = 7 + 2 = <strong>9 lados</strong></span> (eneágono).</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Confira: <span class=\"m-expr\">(9 − 2) × 180° = 7 × 180° = 1260°</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de somar 2 e responder 7 (heptágono).</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n2-12",
      "codigo": "OBM-N2-12",
      "nivel": 2,
      "tema": "Álgebra",
      "formato": "multipla",
      "titulo": "Soma de quadrados sem achar a e b",
      "enunciado": "Se dois números reais satisfazem <span class=\"m-expr\">a − b = 4</span> e <span class=\"m-expr\">a · b = 12</span>, qual é o valor de <span class=\"m-expr\">a<sup>2</sup> + b<sup>2</sup></span>?",
      "figura": "ab-quadrados",
      "figuraSolucao": "sol-x2",
      "alternativas": [
        "16",
        "28",
        "36",
        "40",
        "44"
      ],
      "correta": 3,
      "pistas": [
        "Expanda <span class=\"m-expr\">(a − b)<sup>2</sup></span> e veja exatamente o que falta para isolar <span class=\"m-expr\">a<sup>2</sup> + b<sup>2</sup></span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Use o produto notável da diferença para ligar os três valores diretamente.</div><ol><li>Sabemos que <span class=\"m-expr\">(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></span>.</li><li>Substituindo os dados: <span class=\"m-expr\">4<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup> − 2(12)</span> → <span class=\"m-expr\">16 = a<sup>2</sup> + b<sup>2</sup> − 24</span>.</li><li>Logo: <span class=\"m-expr\">a<sup>2</sup> + b<sup>2</sup> = 16 + 24 = <strong>40</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Teste um par real: <span class=\"m-expr\">a = 6, b = 2</span> → <span class=\"m-expr\">6−2=4</span>, <span class=\"m-expr\">6·2=12</span>, <span class=\"m-expr\">36+4=40</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Subtrair 24 em vez de somar 24!</div>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n2-13",
      "codigo": "OBM-N2-13",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Anagramas da palavra LOBO",
      "enunciado": "Quantos <strong>anagramas distintos</strong> (com ou sem sentido) podem ser formados usando todas as letras da palavra <strong>LOBO</strong>?",
      "figura": "anagrama-lobo",
      "figuraSolucao": "sol-cadeado",
      "alternativas": [
        "6",
        "8",
        "12",
        "16",
        "24"
      ],
      "correta": 2,
      "pistas": [
        "Se todas as 4 letras fossem diferentes, seriam <span class=\"m-expr\">4! = 24</span>.",
        "A letra <strong>O</strong> aparece duas vezes — trocar um O pelo outro não cria palavra nova!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Permute tudo e divida pelas trocas invisíveis das letras repetidas.</div><ol><li>Total bruto de ordens das 4 letras: <span class=\"m-expr\">4! = 4 × 3 × 2 × 1 = 24</span>.</li><li>Como a letra <strong>O</strong> se repete <strong>2 vezes</strong>, cada anagrama foi contado <span class=\"m-expr\">2! = 2</span> vezes.</li><li>Anagramas distintos: <span class=\"frac\"><span class=\"num\">24</span><span class=\"den\">2</span></span> = <strong>12</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Começando com L: LOBO, LOOB, LBOO (3). Com B: 3. Com O: 6. Total: 12 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Ignorar a repetição da letra O e responder 24.</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n2-14",
      "codigo": "OBM-N2-14",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Altura secreta no triângulo retângulo",
      "enunciado": "Um triângulo retângulo tem catetos de <strong>6 cm</strong> e <strong>8 cm</strong>. Qual é a medida da <strong>altura relativa à hipotenusa</strong>?",
      "figura": "altura-hipotenusa",
      "figuraSolucao": "sol-altura-hip",
      "alternativas": [
        "4,0 cm",
        "4,5 cm",
        "4,8 cm",
        "5,0 cm",
        "5,2 cm"
      ],
      "correta": 2,
      "pistas": [
        "Calcule a área do triângulo de <strong>duas maneiras diferentes</strong>!",
        "Primeiro ache a hipotenusa por Pitágoras (<span class=\"m-expr\">6² + 8² = c²</span>)."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> A mesma área calculada com duas bases diferentes revela a altura sem esforço.</div><ol><li>Por Pitágoras: <span class=\"m-expr\">c<sup>2</sup> = 6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100 ⇒ c = <strong>10 cm</strong></span>.</li><li>Área pelos catetos: <span class=\"frac\"><span class=\"num\">6 × 8</span><span class=\"den\">2</span></span> = <strong>24 cm<sup>2</sup></strong>.</li><li>Área pela hipotenusa: <span class=\"frac\"><span class=\"num\">10 · h</span><span class=\"den\">2</span></span> = 24 ⇒ <span class=\"m-expr\">h = 48 ÷ 10 = <strong>4,8 cm</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Relação métrica <span class=\"m-expr\">a · h = b · c</span>: <span class=\"m-expr\">10 × 4,8 = 48 = 6 × 8</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar <span class=\"m-expr\">6×8 = 48</span> esquecendo de dividir por 10, ou achar que a altura é 5 cm (metade da hipotenusa!).</div>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n2-15",
      "codigo": "OBM-N2-15",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "discursiva",
      "titulo": "O último dígito de 3²⁰²⁷",
      "enunciado": "Determine o <strong>algarismo das unidades</strong> da potência <span class=\"m-expr\">3<sup>2027</sup></span>.",
      "figura": "ciclo-3",
      "figuraSolucao": "sol-ciclo-7",
      "respostaCurta": "7",
      "pistas": [
        "Observe as primeiras potências de 3: 3, 9, 27, 81, 243...",
        "Qual o tamanho do ciclo e qual o resto de 2027 por 4?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Mesma ideia do 7²⁰²⁷: restos mod 10 repetem em ciclo curto!</div><ol><li>Últimos dígitos: <span class=\"m-expr\">3<sup>1</sup>→3, 3<sup>2</sup>→9, 3<sup>3</sup>→7, 3<sup>4</sup>→1, 3<sup>5</sup>→3</span>.</li><li>Período do ciclo: <strong>4</strong> → sequência <code>(3, 9, 7, 1)</code>.</li><li><span class=\"m-expr\">2027 = 506 × 4 + 3</span> → resto <strong>3</strong> → 3ª posição do ciclo = <strong>7</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Teste <span class=\"m-expr\">3<sup>7</sup> = 2187</span> → termina em 7 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Confundir o ciclo de 3 com o de 7 (no de 3, a 3ª posição é 7!).</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio"
    },
    {
      "id": "n2-16",
      "codigo": "OBM-N2-16",
      "nivel": 2,
      "tema": "Álgebra",
      "formato": "multipla",
      "titulo": "Aumento e desconto iguais",
      "enunciado": "Uma mochila sofreu um <strong>aumento de 20%</strong> e, na semana seguinte, um <strong>desconto de 20%</strong> sobre o novo preço. Em relação ao preço original, a mochila ficou:",
      "figura": "porcentagem-100",
      "figuraSolucao": "sol-porcentagem",
      "alternativas": [
        "Exatamente igual",
        "2% mais barata",
        "4% mais barata",
        "2% mais cara",
        "4% mais cara"
      ],
      "correta": 2,
      "pistas": [
        "Teste com um preço inicial de <strong>R$ 100,00</strong>!",
        "O desconto de 20% incide sobre R$ 120,00 — não sobre R$ 100,00."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Porcentagens sucessivas se multiplicam — nunca se somam ou anulam!</div><ol><li>Supondo preço inicial de <strong>R$ 100,00</strong>:</li><li>Após aumento de 20%: <span class=\"m-expr\">100 × 1,20 = <strong>R$ 120,00</strong></span>.</li><li>Após desconto de 20%: <span class=\"m-expr\">120 × 0,80 = <strong>R$ 96,00</strong></span>.</li><li>Comparando com R$ 100,00: ficou <strong>4% mais barata</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Fator total: <span class=\"m-expr\">1,20 × 0,80 = 0,96 = 1 − 0,04</span> (−4%) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que +20% e −20% se cancelam voltando a R$ 100,00.</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null
    },
    {
      "id": "n2-17",
      "codigo": "OBM-N2-17",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "discursiva",
      "titulo": "Diagonais do octógono",
      "enunciado": "Quantas <strong>diagonais</strong> possui um <strong>octógono convexo</strong> (polígono de 8 lados)?",
      "figura": "octogono-diag",
      "figuraSolucao": "sol-apertos",
      "respostaCurta": "20 diagonais",
      "pistas": [
        "De cada vértice saem diagonais para todos os outros vértices, exceto ele mesmo e seus 2 vizinhos.",
        "Divida por 2 para não contar a diagonal AC e CA duas vezes!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Conte todos os segmentos entre vértices e retire os lados — dividindo por 2.</div><ol><li>Cada um dos 8 vértices se liga por diagonal a <span class=\"m-expr\">8 − 3 = <strong>5 vértices</strong></span>.</li><li>Multiplicando: <span class=\"m-expr\">8 × 5 = 40</span> pontas de diagonais.</li><li>Como cada diagonal tem 2 pontas: <span class=\"frac\"><span class=\"num\">40</span><span class=\"den\">2</span></span> = <strong>20 diagonais</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Total de pares (28) − 8 lados = <strong>20 diagonais</strong> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar <span class=\"m-expr\">8 × 7 ÷ 2 = 28</span> (isso inclui os 8 lados do octógono!).</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null
    },
    {
      "id": "n2-18",
      "codigo": "OBM-N2-18",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Os quatro cantos do círculo",
      "enunciado": "Um círculo de raio <strong>6 cm</strong> está perfeitamente inscrito em um quadrado (tocando os quatro lados). Qual é a área da região <strong>entre o quadrado e o círculo</strong>?",
      "figura": "circulo-quadrado",
      "figuraSolucao": "sol-moldura",
      "alternativas": [
        "36 − 9π cm²",
        "72 − 18π cm²",
        "144 − 12π cm²",
        "144 − 36π cm²",
        "144 − 72π cm²"
      ],
      "correta": 3,
      "pistas": [
        "O lado do quadrado é exatamente o <strong>diâmetro</strong> do círculo!",
        "Use <strong>Área do Quadrado − Área do Círculo</strong>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Conecte o raio ao lado do quadrado e subtraia a região interna.</div><ol><li>Como o raio é 6 cm, o diâmetro — e lado do quadrado — mede <span class=\"m-expr\">2 × 6 = <strong>12 cm</strong></span>.</li><li>Área do quadrado: <span class=\"m-expr\">12<sup>2</sup> = <strong>144 cm<sup>2</sup></strong></span>.</li><li>Área do círculo: <span class=\"m-expr\">π · 6<sup>2</sup> = <strong>36π cm<sup>2</sup></strong></span>.</li><li>Região entre eles: <strong><span class=\"m-expr\">144 − 36π cm<sup>2</sup></span></strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Aproximando π ≈ 3,14: <span class=\"m-expr\">144 − 113,04 ≈ 31 cm<sup>2</sup></span> (faz sentido visualmente!) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar lado = 6 cm em vez de diâmetro = 12 cm.</div>",
      "tecnicaId": "areas",
      "simulacaoId": null
    },
    {
      "id": "n1-19",
      "codigo": "OBM-N1-19",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Soma dos 7 primeiros ímpares",
      "enunciado": "Quanto vale a soma <span class=\"m-expr\">1 + 3 + 5 + 7 + 9 + 11 + 13</span>?",
      "figura": "tec-impares",
      "figuraSolucao": "sol-impares",
      "pistas": [
        "Conte quantos termos ímpares estão na soma.",
        "A soma dos <em>n</em> primeiros ímpares forma sempre um quadrado <em>n × n</em>!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada ímpar novo forma uma camada em 'L' completando o quadrado.</div><ol><li>Há <strong>7 números ímpares</strong> na soma.</li><li>Logo, formam um quadrado <span class=\"m-expr\">7 × 7</span>.</li><li>Resultado: <span class=\"m-expr\">7² = <strong>49</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Somando direto: 1+3=4, +5=9, +7=16, +9=25, +11=36, +13=49 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar 13² em vez de 7²!</div>",
      "tecnicaId": "prova-visual",
      "simulacaoId": "impares",
      "alternativas": [
        "36",
        "42",
        "49",
        "56",
        "64"
      ],
      "correta": 2
    },
    {
      "id": "n1-20",
      "codigo": "OBM-N1-20",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Encontro dos dois ônibus",
      "enunciado": "Um ônibus passa no ponto a cada <strong>4 minutos</strong> e outro a cada <strong>6 minutos</strong>. Se ambos passaram juntos às <strong>8h00</strong>, a que horas passarão juntos novamente pela primeira vez?",
      "figura": "balas-mmc",
      "figuraSolucao": "sol-mmc-7",
      "pistas": [
        "Os dois se reencontram no primeiro múltiplo comum de 4 e 6.",
        "Calcule <span class=\"m-expr\">MMC(4, 6)</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Reencontros periódicos acontecem sempre no MMC dos períodos.</div><ol><li>Múltiplos de 4: 4, 8, <strong>12</strong>, 16...</li><li>Múltiplos de 6: 6, <strong>12</strong>, 18...</li><li>Primeiro comum: <strong>12 min</strong> → <strong>8h12</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 12 ÷ 4 = 3 voltas e 12 ÷ 6 = 2 voltas ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Multiplicar 4 × 6 = 24 e esquecer que 12 vem antes!</div>",
      "tecnicaId": "crivo",
      "simulacaoId": null,
      "alternativas": [
        "8h08",
        "8h10",
        "8h12",
        "8h16",
        "8h24"
      ],
      "correta": 2
    },
    {
      "id": "n1-21",
      "codigo": "OBM-N1-21",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "A famosa soma até 100",
      "enunciado": "Qual é o valor de <span class=\"m-expr\">1 + 2 + 3 + … + 99 + 100</span>?",
      "figura": "gauss-40",
      "figuraSolucao": "sol-gauss",
      "pistas": [
        "Use o truque de Gauss: pareie 1+100, 2+99, 3+98...",
        "Quantos pares de soma 101 existem?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Forme 50 pares idênticos de soma 101.</div><ol><li><span class=\"m-expr\">1 + 100 = 101</span>, <span class=\"m-expr\">2 + 99 = 101</span>...</li><li>Há <span class=\"m-expr\">100 ÷ 2 = 50</span> pares.</li><li>Total: <span class=\"m-expr\">50 × 101 = <strong>5050</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Fórmula <span class=\"m-expr\">100×101÷2 = 5050</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 5000 (esquecendo os +50 de cada par).</div>",
      "tecnicaId": "gauss",
      "simulacaoId": "gauss",
      "alternativas": [
        "4950",
        "5000",
        "5050",
        "5100",
        "5150"
      ],
      "correta": 2
    },
    {
      "id": "n1-22",
      "codigo": "OBM-N1-22",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "Torre de Hanói com 3 discos",
      "enunciado": "Na <strong>Torre de Hanói</strong> com <strong>3 discos</strong>, só é permitido mover um disco por vez sem colocar um disco maior sobre um menor. Qual é o <strong>menor número</strong> de movimentos para transferir a torre toda para outro pino?",
      "figura": "tec-extremo",
      "figuraSolucao": "sol-hanoi",
      "pistas": [
        "Pense no disco maior: antes de movê-lo, os 2 menores precisam ir para o pino auxiliar.",
        "Use a fórmula <span class=\"m-expr\">2ⁿ − 1</span>!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Foque no maior disco (Princípio do Extremo).</div><ol><li>Mova os 2 discos menores para o auxiliar: <strong>3 movimentos</strong>.</li><li>Mova o disco maior para o destino: <strong>1 movimento</strong>.</li><li>Mova os 2 menores para o destino: <strong>3 movimentos</strong>. Total: <strong>7</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> <span class=\"m-expr\">2³ − 1 = 8 − 1 = 7</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que é 6 ou tentar mover direto o maior.</div>",
      "tecnicaId": "extremo",
      "simulacaoId": "hanoi",
      "alternativas": [
        "5",
        "6",
        "7",
        "8",
        "9"
      ],
      "correta": 2
    },
    {
      "id": "n1-23",
      "codigo": "OBM-N1-23",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "Mesmo mês de aniversário",
      "enunciado": "Qual é o <strong>menor número de alunos</strong> necessário em uma sala para ter <em>certeza absoluta</em> de que pelo menos <strong>dois</strong> fazem aniversário no mesmo mês?",
      "figura": "tec-pombos",
      "figuraSolucao": "sol-pombos",
      "pistas": [
        "Há 12 meses no ano (12 gaiolas).",
        "Imagine o pior caso: 1 aluno em cada mês."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Aplique a Casa dos Pombos com 12 gaiolas.</div><ol><li>Com 12 alunos, é possível ter 1 em cada mês (sem repetir).</li><li>O <strong>13º aluno</strong> obrigatoriamente repete um mês já ocupado!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 12 falha; 13 garante ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 12 (esquecendo o pior caso!).</div>",
      "tecnicaId": "pombos",
      "simulacaoId": "pombos",
      "alternativas": [
        "11",
        "12",
        "13",
        "14",
        "24"
      ],
      "correta": 2
    },
    {
      "id": "n1-24",
      "codigo": "OBM-N1-24",
      "nivel": 1,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Múltiplos de 3 ou 5 até 30",
      "enunciado": "Quantos números inteiros de <strong>1 até 30</strong> são múltiplos de <strong>3 ou de 5</strong>?",
      "figura": "tec-comp",
      "figuraSolucao": "sol-comp",
      "pistas": [
        "Conte os múltiplos de 3 e os de 5 separadamente.",
        "Cuidado: <strong>15 e 30</strong> foram contados duas vezes!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Inclusão–Exclusão: some os dois grupos e retire a interseção.</div><ol><li>Múltiplos de 3 até 30: <span class=\"m-expr\">30 ÷ 3 = 10</span>.</li><li>Múltiplos de 5 até 30: <span class=\"m-expr\">30 ÷ 5 = 6</span>.</li><li>Múltiplos de 15 (ambos): <strong>2</strong> (15 e 30). Total: <span class=\"m-expr\">10 + 6 − 2 = <strong>14</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Lista: 3,5,6,9,10,12,15,18,20,21,24,25,27,30 = 14 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Somar 10 + 6 = 16 contando 15 e 30 dobrados!</div>",
      "tecnicaId": "complementar",
      "simulacaoId": null,
      "alternativas": [
        "12",
        "14",
        "15",
        "16",
        "18"
      ],
      "correta": 1
    },
    {
      "id": "n1-25",
      "codigo": "OBM-N1-25",
      "nivel": 1,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Subindo a escada de 5 degraus",
      "enunciado": "Você pode subir uma escada dando <strong>1 degrau</strong> ou <strong>2 degraus</strong> por vez. De quantas maneiras diferentes é possível chegar ao <strong>5º degrau</strong>?",
      "figura": "tec-casos",
      "figuraSolucao": "sol-fib",
      "pistas": [
        "Analise primeiro degrau 1 (1 jeito), degrau 2 (2 jeitos) e degrau 3 (3 jeitos).",
        "Para chegar ao degrau 5, você veio do 4 ou do 3!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Separe em dois casos pelo último passo (Fibonacci!).</div><ol><li>n=1: 1 jeito | n=2: 2 jeitos.</li><li>n=3: <span class=\"m-expr\">2+1 = 3</span> | n=4: <span class=\"m-expr\">3+2 = 5</span>.</li><li>n=5: <span class=\"m-expr\">5+3 = <strong>8 maneiras</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Passo final 1 (5 jeitos) + passo final 2 (3 jeitos) = 8 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer que ordens diferentes (1+2 e 2+1) contam separadas.</div>",
      "tecnicaId": "casos",
      "simulacaoId": null,
      "alternativas": [
        "5",
        "6",
        "7",
        "8",
        "10"
      ],
      "correta": 3
    },
    {
      "id": "n1-26",
      "codigo": "OBM-N1-26",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "O jardim retangular",
      "enunciado": "Um jardim quadrado de lado <strong>10 m</strong> vai ser transformado em um retângulo de <strong>12 m × 10 m</strong>. Em quantos <strong>metros quadrados</strong> a área aumenta?",
      "figura": "moldura-area",
      "figuraSolucao": "sol-moldura",
      "pistas": [
        "Calcule as duas áreas e subtraia — ou veja só a faixa nova <span class=\"m-expr\">2 × 10</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Subtração direta de áreas (ou faixa lateral adicionada).</div><ol><li>Área antiga: <span class=\"m-expr\">10 × 10 = 100 m²</span>.</li><li>Área nova: <span class=\"m-expr\">12 × 10 = 120 m²</span>.</li><li>Aumento: <span class=\"m-expr\">120 − 100 = <strong>20 m²</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Faixa nova tem 2 m × 10 m = 20 m² ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 2 m (confundindo lado com área).</div>",
      "tecnicaId": "areas",
      "simulacaoId": null,
      "alternativas": [
        "2 m²",
        "4 m²",
        "10 m²",
        "20 m²",
        "24 m²"
      ],
      "correta": 3
    },
    {
      "id": "n1-27",
      "codigo": "OBM-N1-27",
      "nivel": 1,
      "tema": "Probabilidade",
      "formato": "multipla",
      "titulo": "Pelo menos um 6 nos dois dados",
      "enunciado": "Ao lançar <strong>dois dados</strong> comuns, em quantos dos <strong>36 resultados possíveis</strong> aparece <em>pelo menos um</em> número <strong>6</strong>?",
      "figura": "tec-prob",
      "figuraSolucao": "sol-comp",
      "pistas": [
        "Use Contagem Complementar: conte os casos sem <em>nenhum</em> 6!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Total − resultados sem nenhum 6.</div><ol><li>Total de pares: <span class=\"m-expr\">6 × 6 = 36</span>.</li><li>Sem nenhum 6 (cada dado de 1 a 5): <span class=\"m-expr\">5 × 5 = 25</span>.</li><li>Com pelo menos um 6: <span class=\"m-expr\">36 − 25 = <strong>11</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 6 pares com 1º=6 + 5 novos com 2º=6 = 11 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Fazer 6 + 6 = 12 contando (6, 6) duas vezes!</div>",
      "tecnicaId": "complementar",
      "simulacaoId": "monty",
      "alternativas": [
        "6",
        "10",
        "11",
        "12",
        "18"
      ],
      "correta": 2
    },
    {
      "id": "n1-28",
      "codigo": "OBM-N1-28",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "Estratégia vencedora no Nim",
      "enunciado": "Sobre a mesa há <strong>10 moedas</strong>. Em cada jogada, você ou seu amigo devem retirar <strong>1, 2 ou 3 moedas</strong>. Vence quem pegar a <em>última</em> moeda. Quantas moedas você deve retirar na 1ª jogada para garantir a vitória?",
      "figura": "tec-invariante",
      "figuraSolucao": "sol-nim",
      "pistas": [
        "Quem recebe <strong>4 moedas</strong> sempre perde. Qual é o próximo múltiplo de 4 abaixo de 10?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Deixe sempre um múltiplo de 4 para o adversário!</div><ol><li>Múltiplos de 4 abaixo de 10: 4 e <strong>8</strong>.</li><li>Retire <strong>2 moedas</strong> agora, deixando <strong>8</strong>.</li><li>Sempre que seu amigo tirar <em>x</em>, tire <em>4 − x</em> até pegar a última!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 10 → −2 → 8 → ... → 4 → 0 (vitória garantida) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Tirar 3 e deixar 7 (o amigo tira 3 e te devolve 4!).</div>",
      "tecnicaId": "invariante",
      "simulacaoId": "nim",
      "alternativas": [
        "1 moeda",
        "2 moedas",
        "3 moedas",
        "Tanto faz",
        "É impossível garantir"
      ],
      "correta": 1
    },
    {
      "id": "n1-29",
      "codigo": "OBM-N1-29",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Área pelo Teorema de Pick",
      "enunciado": "Um polígono desenhado em uma malha quadriculada tem <strong>I = 2 pontos internos</strong> e <strong>B = 8 pontos sobre a borda</strong>. Qual é sua área (em quadradinhos)?",
      "figura": "tec-pick",
      "figuraSolucao": "sol-pick",
      "pistas": [
        "Aplique diretamente <span class=\"m-expr\">A = I + B/2 − 1</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Substitua I = 2 e B = 8 na fórmula de Pick.</div><ol><li><span class=\"m-expr\">B ÷ 2 = 8 ÷ 2 = 4</span>.</li><li><span class=\"m-expr\">A = 2 + 4 − 1 = <strong>5</strong></span> quadradinhos.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Teste na simulação Teorema de Pick ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer o −1 no final e responder 6.</div>",
      "tecnicaId": "pick",
      "simulacaoId": "pick",
      "alternativas": [
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "correta": 1
    },
    {
      "id": "n1-30",
      "codigo": "OBM-N1-30",
      "nivel": 1,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Ângulo do pentágono regular",
      "enunciado": "Quanto mede cada <strong>ângulo interno</strong> de um <strong>pentágono regular</strong> (5 lados iguais)?",
      "figura": "tec-poligonos",
      "figuraSolucao": "sol-quad-hex",
      "pistas": [
        "Use o ângulo externo: <span class=\"m-expr\">360° ÷ 5</span> — e subtraia de 180°!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Ângulo externo facilita a conta em polígonos regulares.</div><ol><li>Ângulo externo: <span class=\"m-expr\">360° ÷ 5 = 72°</span>.</li><li>Ângulo interno: <span class=\"m-expr\">180° − 72° = <strong>108°</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma: <span class=\"m-expr\">5 × 108° = 540° = (5−2)×180°</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 72° (o ângulo externo!).</div>",
      "tecnicaId": "poligonos",
      "simulacaoId": "poligonos",
      "alternativas": [
        "90°",
        "100°",
        "108°",
        "120°",
        "135°"
      ],
      "correta": 2
    },
    {
      "id": "n1-31",
      "codigo": "OBM-N1-31",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "discursiva",
      "titulo": "A posição central na fila",
      "enunciado": "Em uma fila com <strong>15 alunos</strong>, exatamente <strong>quantos</strong> alunos ficam à frente e atrás do aluno que ocupa a <strong>posição central</strong>?",
      "figura": "consecutivos-72",
      "figuraSolucao": "sol-consecutivos",
      "pistas": [
        "Tire o aluno do meio (15 − 1 = 14) e divida o restante igualmente!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> O aluno central deixa quantidades iguais nos dois lados.</div><ol><li>Retirando o central: <span class=\"m-expr\">15 − 1 = 14</span> alunos.</li><li>Metade de cada lado: <span class=\"m-expr\">14 ÷ 2 = <strong>7</strong></span> à frente e <strong>7</strong> atrás (ele é o <strong>8º</strong>!).</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> <span class=\"m-expr\">7 + 1 + 7 = 15</span> alunos ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 7 como sendo a posição dele (a posição é 8ª!).</div>",
      "tecnicaId": "tras-pra-frente",
      "simulacaoId": null,
      "respostaCurta": "7 à frente e 7 atrás (posição 8ª)"
    },
    {
      "id": "n1-32",
      "codigo": "OBM-N1-32",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "MDC rápido de 48 e 18",
      "enunciado": "Qual é o <strong>maior divisor comum</strong> (MDC) entre <strong>48</strong> e <strong>18</strong>?",
      "figura": "tec-euclides",
      "figuraSolucao": "sol-euclides",
      "pistas": [
        "Use o Algoritmo de Euclides: <span class=\"m-expr\">48 = 2 × 18 + 12</span> → siga dividindo!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> O resto substitui o número maior em cada etapa.</div><ol><li><span class=\"m-expr\">48 = 2 × 18 + 12</span> → MDC(18, 12).</li><li><span class=\"m-expr\">18 = 1 × 12 + 6</span> → MDC(12, 6).</li><li><span class=\"m-expr\">12 = 2 × 6 + 0</span> → MDC = <strong>6</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 48/6 = 8 e 18/6 = 3 (primos entre si) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Confundir MDC (6) com MMC (144).</div>",
      "tecnicaId": "euclides",
      "simulacaoId": "euclides",
      "alternativas": [
        "2",
        "3",
        "6",
        "9",
        "12"
      ],
      "correta": 2
    },
    {
      "id": "n1-33",
      "codigo": "OBM-N1-33",
      "nivel": 1,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Primos menores que 20",
      "enunciado": "Quantos <strong>números primos</strong> existem entre <strong>1 e 20</strong>?",
      "figura": "tec-crivo",
      "figuraSolucao": "sol-360",
      "pistas": [
        "Lembre-se: <strong>1 não é primo</strong> e <strong>2 é o único primo par</strong>!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Aplique o Crivo de Eratóstenes até 20.</div><ol><li>Primos: <strong>2, 3, 5, 7, 11, 13, 17, 19</strong>.</li><li>Contando com cuidado: <strong>8 números primos</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Todos os outros (4,6,8,9,10,12,14,15,16,18,20) têm fator 2 ou 3 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Contar o número 1 ou o número 9 como primo!</div>",
      "tecnicaId": "crivo",
      "simulacaoId": "crivo",
      "alternativas": [
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "correta": 2
    },
    {
      "id": "n1-34",
      "codigo": "OBM-N1-34",
      "nivel": 1,
      "tema": "Lógica",
      "formato": "discursiva",
      "titulo": "As estacas da cerca",
      "enunciado": "Ao longo de uma calçada reta foram colocadas <strong>20 estacas</strong> igualmente espaçadas, com <strong>5 metros</strong> entre cada par vizinho. Qual é o comprimento total entre a primeira e a última estaca?",
      "figura": "lesma-muro",
      "figuraSolucao": "sol-lesma",
      "pistas": [
        "Cuidado com o problema dos postes: 2 estacas têm <em>1</em> intervalo; 3 estacas têm <em>2</em> intervalos!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> O número de intervalos é sempre 1 a menos que o número de estacas.</div><ol><li>Para 20 estacas existem <span class=\"m-expr\">20 − 1 = <strong>19 intervalos</strong></span>.</li><li>Comprimento total: <span class=\"m-expr\">19 × 5 = <strong>95 metros</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Com 3 estacas: 2 × 5 = 10 m ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Multiplicar <span class=\"m-expr\">20 × 5 = 100 m</span>!</div>",
      "tecnicaId": "extremo",
      "simulacaoId": null,
      "respostaCurta": "95 metros"
    },
    {
      "id": "n2-19",
      "codigo": "OBM-N2-19",
      "nivel": 2,
      "tema": "Álgebra",
      "formato": "multipla",
      "titulo": "Diferença de quadrados mental",
      "enunciado": "Sem fazer multiplicações gigantes, calcule <span class=\"m-expr\">101<sup>2</sup> − 99<sup>2</sup></span>:",
      "figura": "tec-prod",
      "figuraSolucao": "sol-x2",
      "pistas": [
        "Use <span class=\"m-expr\">a² − b² = (a + b)(a − b)</span>!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Fatore antes de elevar ao quadrado.</div><ol><li><span class=\"m-expr\">101² − 99² = (101 + 99) × (101 − 99)</span>.</li><li><span class=\"m-expr\">200 × 2 = <strong>400</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 10.201 − 9.801 = 400 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Fazer <span class=\"m-expr\">(101 − 99)² = 4</span>!</div>",
      "tecnicaId": "produtos-notaveis",
      "simulacaoId": "prodnot",
      "alternativas": [
        "200",
        "300",
        "400",
        "404",
        "500"
      ],
      "correta": 2
    },
    {
      "id": "n2-20",
      "codigo": "OBM-N2-20",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Zeros no final de 100!",
      "enunciado": "Com quantos <strong>zeros consecutivos</strong> termina o número <span class=\"m-expr\">100!</span>?",
      "figura": "tec-legendre",
      "figuraSolucao": "sol-zeros",
      "pistas": [
        "Use Legendre: conte fatores de 5 em ⌊100/5⌋ + ⌊100/25⌋!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Os múltiplos de 25 entregam um fator 5 extra cada um.</div><ol><li><span class=\"m-expr\">⌊100/5⌋ = 20</span>.</li><li><span class=\"m-expr\">⌊100/25⌋ = 4</span> (25, 50, 75 e 100!).</li><li>Total: <span class=\"m-expr\">20 + 4 = <strong>24 zeros</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 100 < 125, então paramos em 25 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder apenas 20 esquecendo 25, 50, 75 e 100.</div>",
      "tecnicaId": "legendre",
      "simulacaoId": "legendre",
      "alternativas": [
        "20",
        "22",
        "24",
        "25",
        "28"
      ],
      "correta": 2
    },
    {
      "id": "n2-21",
      "codigo": "OBM-N2-21",
      "nivel": 2,
      "tema": "Lógica",
      "formato": "multipla",
      "titulo": "Torre de Hanói com 5 discos",
      "enunciado": "Qual é o número mínimo de movimentos para resolver a <strong>Torre de Hanói com 5 discos</strong>?",
      "figura": "tec-extremo",
      "figuraSolucao": "sol-hanoi",
      "pistas": [
        "Use a recorrência <span class=\"m-expr\">2ⁿ − 1</span> com <span class=\"m-expr\">n = 5</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada disco extra dobra o esforço anterior e soma 1.</div><ol><li>n=3 → 7; n=4 → 15; n=5 → <span class=\"m-expr\">2 × 15 + 1 = <strong>31</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> <span class=\"m-expr\">2⁵ − 1 = 32 − 1 = 31</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de subtrair 1 e responder 32.</div>",
      "tecnicaId": "extremo",
      "simulacaoId": "hanoi",
      "alternativas": [
        "15",
        "25",
        "30",
        "31",
        "32"
      ],
      "correta": 3
    },
    {
      "id": "n2-22",
      "codigo": "OBM-N2-22",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "MDC pelo fatiamento de Euclides",
      "enunciado": "Um retângulo de <strong>84 cm × 30 cm</strong> será dividido em quadrados idênticos os <em>maiores possíveis</em>, sem sobras. Qual é o lado de cada quadrado?",
      "figura": "tec-euclides",
      "figuraSolucao": "sol-euclides",
      "pistas": [
        "O maior quadrado possível tem lado igual a <span class=\"m-expr\">MDC(84, 30)</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Fatie usando o Algoritmo de Euclides.</div><ol><li><span class=\"m-expr\">84 = 2 × 30 + 24</span> → MDC(30, 24).</li><li><span class=\"m-expr\">30 = 1 × 24 + 6</span> → MDC(24, 6).</li><li><span class=\"m-expr\">24 = 4 × 6 + 0</span> → lado = <strong>6 cm</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Cabem 14 × 5 = 70 quadrados de 6×6 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Dividir 84 e 30 só por 2 ou por 3 sem pegar o <em>maior</em>.</div>",
      "tecnicaId": "euclides",
      "simulacaoId": "euclides",
      "alternativas": [
        "3 cm",
        "5 cm",
        "6 cm",
        "10 cm",
        "12 cm"
      ],
      "correta": 2
    },
    {
      "id": "n2-23",
      "codigo": "OBM-N2-23",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "A escada de blocos até 12",
      "enunciado": "Uma escada decorativa tem 1 bloco na 1ª fileira, 2 na 2ª, 3 na 3ª, ..., até <strong>12 blocos</strong> na 12ª fileira. Quantos blocos foram usados ao todo?",
      "figura": "tec-gauss",
      "figuraSolucao": "sol-gauss",
      "pistas": [
        "É a soma de Gauss <span class=\"m-expr\">1 + 2 + … + 12</span>!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Aplique <span class=\"m-expr\">n(n+1) ÷ 2</span> para n = 12.</div><ol><li><span class=\"m-expr\">12 × 13 = 156</span>.</li><li><span class=\"m-expr\">156 ÷ 2 = <strong>78 blocos</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 6 pares de soma 13: <span class=\"m-expr\">6 × 13 = 78</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer o +1 e fazer <span class=\"m-expr\">12 × 12 ÷ 2 = 72</span>.</div>",
      "tecnicaId": "gauss",
      "simulacaoId": "gauss",
      "alternativas": [
        "66",
        "72",
        "78",
        "84",
        "91"
      ],
      "correta": 2
    },
    {
      "id": "n2-24",
      "codigo": "OBM-N2-24",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Apertos entre 10 pessoas",
      "enunciado": "Em uma reunião com <strong>10 pessoas</strong>, todos cumprimentam todos uma única vez. Quantos apertos acontecem?",
      "figura": "torneio-6",
      "figuraSolucao": "sol-apertos",
      "pistas": [
        "Use <span class=\"m-expr\">n(n − 1) ÷ 2</span> com n = 10."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Divida por 2 para eliminar a contagem dupla.</div><ol><li><span class=\"m-expr\">10 × 9 ÷ 2 = <strong>45 apertos</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma: 9+8+7+6+5+4+3+2+1 = 45 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 90 (sem dividir por 2).</div>",
      "tecnicaId": "contagem",
      "simulacaoId": null,
      "alternativas": [
        "40",
        "45",
        "50",
        "90",
        "100"
      ],
      "correta": 1
    },
    {
      "id": "n2-25",
      "codigo": "OBM-N2-25",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Teorema de Pick na malha",
      "enunciado": "Um polígono desenhado na malha quadriculada possui <strong>I = 6 pontos internos</strong> e <strong>B = 10 pontos na borda</strong>. Qual é sua área?",
      "figura": "tec-pick",
      "figuraSolucao": "sol-pick",
      "pistas": [
        "<span class=\"m-expr\">A = I + B/2 − 1</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Substitua I = 6 e B = 10 diretamente.</div><ol><li><span class=\"m-expr\">B ÷ 2 = 5</span>.</li><li><span class=\"m-expr\">A = 6 + 5 − 1 = <strong>10</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Conferindo na simulação Teorema de Pick ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Somar 6 + 5 = 11 esquecendo o −1.</div>",
      "tecnicaId": "pick",
      "simulacaoId": "pick",
      "alternativas": [
        "8",
        "9",
        "10",
        "11",
        "12"
      ],
      "correta": 2
    },
    {
      "id": "n2-26",
      "codigo": "OBM-N2-26",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Ângulo interno do dodecágono",
      "enunciado": "Quanto mede cada <strong>ângulo interno</strong> de um <strong>dodecágono regular</strong> (12 lados)?",
      "figura": "tec-poligonos",
      "figuraSolucao": "sol-quad-hex",
      "pistas": [
        "Calcule primeiro o ângulo externo: <span class=\"m-expr\">360° ÷ 12</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Ângulo externo simplifica tudo!</div><ol><li>Externo: <span class=\"m-expr\">360° ÷ 12 = 30°</span>.</li><li>Interno: <span class=\"m-expr\">180° − 30° = <strong>150°</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> <span class=\"m-expr\">12 × 150° = 1800° = (12−2)×180°</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 30° (o externo).</div>",
      "tecnicaId": "poligonos",
      "simulacaoId": "poligonos",
      "alternativas": [
        "135°",
        "140°",
        "144°",
        "150°",
        "160°"
      ],
      "correta": 3
    },
    {
      "id": "n2-27",
      "codigo": "OBM-N2-27",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Zeros no final de 50!",
      "enunciado": "Quantos <strong>zeros seguidos</strong> há no final de <span class=\"m-expr\">50!</span>?",
      "figura": "tec-legendre",
      "figuraSolucao": "sol-zeros",
      "pistas": [
        "Some <span class=\"m-expr\">⌊50/5⌋ + ⌊50/25⌋</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Conte fatores 5 considerando os dois múltiplos de 25 (25 e 50).</div><ol><li><span class=\"m-expr\">⌊50/5⌋ = 10</span>.</li><li><span class=\"m-expr\">⌊50/25⌋ = 2</span>.</li><li>Total: <span class=\"m-expr\">10 + 2 = <strong>12 zeros</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 50 < 125, então encerra aqui ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Responder 10 esquecendo o segundo fator 5 de 25 e 50.</div>",
      "tecnicaId": "legendre",
      "simulacaoId": "legendre",
      "alternativas": [
        "10",
        "11",
        "12",
        "13",
        "14"
      ],
      "correta": 2
    },
    {
      "id": "n2-28",
      "codigo": "OBM-N2-28",
      "nivel": 2,
      "tema": "Álgebra",
      "formato": "discursiva",
      "titulo": "Diferença de quadrados consecutivos",
      "enunciado": "Calcule rapidamente o valor de <span class=\"m-expr\">2025<sup>2</sup> − 2024<sup>2</sup></span> sem multiplicar números de 4 dígitos!",
      "figura": "tec-prod",
      "figuraSolucao": "sol-x2",
      "pistas": [
        "Use <span class=\"m-expr\">a² − b² = (a + b)(a − b)</span>: note que <span class=\"m-expr\">a − b = 1</span>!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Para dois números consecutivos, a diferença dos quadrados é simplesmente a soma deles!</div><ol><li><span class=\"m-expr\">(2025 + 2024)(2025 − 2024)</span>.</li><li><span class=\"m-expr\">4049 × 1 = <strong>4049</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Teste com 5² − 4² = 25 − 16 = 9 = 5 + 4 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Tentar fazer a conta gigante no braço e errar um dígito.</div>",
      "tecnicaId": "produtos-notaveis",
      "simulacaoId": "prodnot",
      "respostaCurta": "4049"
    },
    {
      "id": "n2-29",
      "codigo": "OBM-N2-29",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Caminhos na grade 3 × 3",
      "enunciado": "De quantas maneiras uma formiga vai de <strong>A(0,0)</strong> até <strong>B(3,3)</strong> andando apenas para a direita (→) ou para cima (↑)?",
      "figura": "grade-3x2",
      "figuraSolucao": "sol-grade",
      "pistas": [
        "São 6 passos no total (3 → e 3 ↑). Calcule <span class=\"m-expr\">C(6, 3)</span> ou use a simulação!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Use o Triângulo de Pascal (ou combinação).</div><ol><li>Linha 3 de Pascal: 1, 3, 6, 10, ... → <span class=\"m-expr\">C(6, 3)</span>.</li><li><span class=\"frac\"><span class=\"num\">6 × 5 × 4</span><span class=\"den\">3 × 2 × 1</span></span> = <strong>20 caminhos</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Confira na simulação Caminhos em Grade (3×3) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Fazer 3 × 3 = 9.</div>",
      "tecnicaId": "contagem",
      "simulacaoId": "caminhos",
      "alternativas": [
        "9",
        "12",
        "18",
        "20",
        "24"
      ],
      "correta": 3
    },
    {
      "id": "n2-30",
      "codigo": "OBM-N2-30",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "multipla",
      "titulo": "Múltiplos de 7 até 1000",
      "enunciado": "Quantos números inteiros entre <strong>1 e 1000</strong> são múltiplos de <strong>7</strong>?",
      "figura": "tec-restos",
      "figuraSolucao": "sol-ciclo-7",
      "pistas": [
        "Faça a divisão inteira de 1000 por 7 — o quociente é a resposta!"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> A parte inteira de 1000 ÷ 7 conta todos os múltiplos até 1000.</div><ol><li><span class=\"m-expr\">1000 = 142 × 7 + 6</span>.</li><li>Maior múltiplo ≤ 1000 é <span class=\"m-expr\">994 = 142 × 7</span>.</li><li>Logo, há exatamente <strong>142 múltiplos</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> O próximo é 1001 (> 1000) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Arredondar para cima (143).</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio",
      "alternativas": [
        "140",
        "141",
        "142",
        "143",
        "144"
      ],
      "correta": 2
    },
    {
      "id": "n2-31",
      "codigo": "OBM-N2-31",
      "nivel": 2,
      "tema": "Aritmética",
      "formato": "discursiva",
      "titulo": "Último algarismo de 2¹⁰⁰",
      "enunciado": "Determine o <strong>algarismo das unidades</strong> da potência <span class=\"m-expr\">2<sup>100</sup></span>.",
      "figura": "ciclo-3",
      "figuraSolucao": "sol-ciclo-7",
      "pistas": [
        "Ciclo de 2ⁿ mod 10: 2, 4, 8, 6 (período 4).",
        "Quando o expoente é divisível por 4 (resto 0), qual é o dígito?"
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Resto 0 aponta sempre para o 4º termo do ciclo.</div><ol><li><span class=\"m-expr\">2¹→2, 2²→4, 2³→8, 2⁴→6, 2⁵→2</span> (período 4).</li><li><span class=\"m-expr\">100 = 25 × 4 + 0</span> (resto 0!).</li><li>4ª posição do ciclo = <strong>6</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Veja <span class=\"m-expr\">2⁸ = 256</span> → termina em 6 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar 2⁰ = 1 quando o resto é 0!</div>",
      "tecnicaId": "restos",
      "simulacaoId": "relogio",
      "respostaCurta": "6"
    },
    {
      "id": "n2-32",
      "codigo": "OBM-N2-32",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Diagonais do decágono",
      "enunciado": "Quantas <strong>diagonais</strong> tem um <strong>decágono convexo</strong> (polígono de 10 lados)?",
      "figura": "octogono-diag",
      "figuraSolucao": "sol-apertos",
      "pistas": [
        "Use <span class=\"m-expr\">n(n − 3) ÷ 2</span> com n = 10."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada vértice se liga a 7 outros por diagonal; divida por 2.</div><ol><li><span class=\"m-expr\">10 × (10 − 3) ÷ 2 = 10 × 7 ÷ 2 = <strong>35</strong></span> diagonais.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Total de pares C(10,2)=45 menos 10 lados = 35 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de subtrair os 10 lados (responder 45).</div>",
      "tecnicaId": "poligonos",
      "simulacaoId": "poligonos",
      "alternativas": [
        "25",
        "30",
        "35",
        "40",
        "45"
      ],
      "correta": 2
    },
    {
      "id": "n2-33",
      "codigo": "OBM-N2-33",
      "nivel": 2,
      "tema": "Contagem",
      "formato": "multipla",
      "titulo": "Escada de 7 degraus (Fibonacci)",
      "enunciado": "Subindo uma escada dando passos de <strong>1 ou 2 degraus</strong>, de quantas maneiras você chega ao <strong>7º degrau</strong>?",
      "figura": "tec-casos",
      "figuraSolucao": "sol-fib",
      "pistas": [
        "Continue a sequência de Fibonacci: 1, 2, 3, 5, 8, ..."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada degrau é a soma dos dois anteriores.</div><ol><li>n=1→1, n=2→2, n=3→3, n=4→5, n=5→8, n=6→13.</li><li>n=7: <span class=\"m-expr\">13 + 8 = <strong>21 maneiras</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Chegar do 6º (13) + do 5º (8) = 21 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Confundir com a posição errada da sequência de Fibonacci.</div>",
      "tecnicaId": "casos",
      "simulacaoId": null,
      "alternativas": [
        "13",
        "18",
        "20",
        "21",
        "24"
      ],
      "correta": 3
    },
    {
      "id": "n2-34",
      "codigo": "OBM-N2-34",
      "nivel": 2,
      "tema": "Geometria",
      "formato": "multipla",
      "titulo": "Altura no triângulo 9-12-15",
      "enunciado": "Um triângulo retângulo tem catetos de <strong>9 cm</strong> e <strong>12 cm</strong> (e hipotenusa <strong>15 cm</strong>). Qual é a medida da <strong>altura relativa à hipotenusa</strong>?",
      "figura": "altura-hipotenusa",
      "figuraSolucao": "sol-altura-hip",
      "pistas": [
        "Use a relação métrica da dupla área: <span class=\"m-expr\">15 · h = 9 · 12</span>."
      ],
      "solucao": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Iguale a área calculada de duas formas.</div><ol><li><span class=\"m-expr\">Área = 9 × 12 ÷ 2 = 54 cm²</span>.</li><li><span class=\"m-expr\">15 × h ÷ 2 = 54 ⇒ h = 108 ÷ 15 = <strong>7,2 cm</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Conferindo: <span class=\"m-expr\">15 × 7,2 = 108 = 9 × 12</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de dividir por 2 ou achar que h = 7,5 cm (metade de 15).</div>",
      "tecnicaId": "pitagoras-geom",
      "simulacaoId": "pitagoras",
      "alternativas": [
        "6,8 cm",
        "7,0 cm",
        "7,2 cm",
        "7,5 cm",
        "8,0 cm"
      ],
      "correta": 2
    }
  ],
  "tecnicas": [
    {
      "id": "pombos",
      "titulo": "Princípio da Casa dos Pombos",
      "subtitulo": "Como garantir certezas mesmo sem olhar",
      "tema": "Lógica & Contagem",
      "figura": "tec-pombos",
      "simulacaoId": "pombos",
      "resumo": "Se você distribuir mais objetos do que caixas disponíveis, pelo menos uma caixa terá dois ou mais objetos.",
      "ideiaChave": "Com <strong>k</strong> gaiolas e <strong>k + 1</strong> pombos, alguma gaiola recebe <strong>≥ 2</strong>. Na forma geral: com <strong>n</strong> em <strong>k</strong>, ao menos <strong>⌈n/k⌉</strong>.",
      "passos": [
        "Defina claramente quem são os <strong>pombos</strong> e quem são as <strong>gaiolas</strong>.",
        "Monte o <strong>pior caso</strong> espalhando igualmente.",
        "Some <strong>1</strong> para forçar a repetição inevitável."
      ],
      "exemplo": "Se você distribuir mais objetos do que caixas disponíveis, pelo menos uma caixa terá dois ou mais objetos.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> 37 alunos = pombos; 12 meses = gaiolas.</div><ol><li>Distribua igualmente: <span class=\"m-expr\">37 = 12 × 3 + 1</span>.</li><li>Cabem 3 em cada mês usando 36 alunos.</li><li>O <strong>37º aluno</strong> cai em um mês com 3, formando <strong>4 alunos</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 36 alunos falham (3 em cada mês); 37 garante 4 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Confundir probabilidade alta com certeza absoluta.</div>",
      "figuraSolucao": "sol-pombos"
    },
    {
      "id": "paridade",
      "titulo": "Paridade e Coloração",
      "subtitulo": "O poder do par/ímpar e do tabuleiro de xadrez",
      "tema": "Lógica & Combinatória",
      "figura": "tec-paridade",
      "simulacaoId": "paridade",
      "resumo": "Separar elementos em dois tipos (par/ímpar ou claro/escuro) revela impossibilidades em segundos.",
      "ideiaChave": "Um <strong>invariante</strong> mantém a regra intacta após cada movimento. Se início e fim têm paridades incompatíveis, é impossível!",
      "passos": [
        "Observe se cada ação mantém ou troca a paridade.",
        "Em tabuleiros, pinte com cores alternadas (xadrez).",
        "Compare claras vs. escuras disponíveis e consumidas."
      ],
      "exemplo": "Separar elementos em dois tipos (par/ímpar ou claro/escuro) revela impossibilidades em segundos.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Cada dominó 2×1 consome 1 clara + 1 escura.</div><ol><li>Tabuleiro 8×8 tem 32 claras e 32 escuras.</li><li>Remover 2 cantos opostos deixa 32 claras e 30 escuras.</li><li>31 dominós exigiriam 31 de cada cor → <strong>impossível</strong>!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Qualquer cobertura por <em>d</em> dominós tem <em>d</em> claras e <em>d</em> escuras ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Olhar só se 62 é par e ignorar a coloração.</div>",
      "figuraSolucao": "sol-tabuleiro"
    },
    {
      "id": "restos",
      "titulo": "Divisibilidade e Restos",
      "subtitulo": "Aritmética do relógio para números gigantes",
      "tema": "Aritmética",
      "figura": "tec-restos",
      "simulacaoId": "relogio",
      "resumo": "Em vez de calcular potências enormes, acompanhe apenas o que sobra na divisão — os restos se repetem em ciclos curtos!",
      "ideiaChave": "Em <span class=\"m-expr\">n = q · d + r</span> (<span class=\"m-expr\">0 ≤ r &lt; d</span>), o resto de somas, produtos e potências depende só dos restos das partes.",
      "passos": [
        "Descubra o <strong>período</strong> do ciclo.",
        "Divida o expoente ou total pelo período.",
        "Use apenas o <strong>resto</strong> para ler a resposta no ciclo."
      ],
      "exemplo": "Em vez de calcular potências enormes, acompanhe apenas o que sobra na divisão — os restos se repetem em ciclos curtos!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Último dígito de 7²⁰²⁷ = resto mod 10.</div><ol><li>Ciclo de 7ⁿ mod 10: (7, 9, 3, 1), período 4.</li><li><span class=\"m-expr\">2027 = 506 × 4 + 3</span> (resto 3).</li><li>3ª posição do ciclo = <strong>3</strong>!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Resto 0 sempre aponta para o 4º termo do ciclo (1) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Dividir a base em vez do expoente.</div>",
      "figuraSolucao": "sol-ciclo-7"
    },
    {
      "id": "contagem",
      "titulo": "Contagem Estratégica",
      "subtitulo": "Multiplicar etapas e evitar contagens duplas",
      "tema": "Contagem",
      "figura": "tec-contagem",
      "simulacaoId": "caminhos",
      "resumo": "Contar bem não é listar no braço — é estruturar decisões em etapas limpas.",
      "ideiaChave": "<strong>Princípio Multiplicativo:</strong> <em>m</em> escolhas seguidas de <em>n</em> geram <span class=\"m-expr\">m × n</span> possibilidades. Quando a ordem não importa, divida pelas repetições!",
      "passos": [
        "Comece pela etapa com a <strong>maior restrição</strong>.",
        "Verifique se pode repetir ou não.",
        "Divida por <strong>r!</strong> quando houver grupos indistinguíveis."
      ],
      "exemplo": "Contar bem não é listar no braço — é estruturar decisões em etapas limpas.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Apertos entre 12 pessoas não dependem da ordem.</div><ol><li>12 × 11 = 132 pares ordenados.</li><li>Como (A, B) = (B, A), dividimos por 2.</li><li>Total: <span class=\"m-expr\">132 ÷ 2 = 66</span> apertos.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Com 3 pessoas: <span class=\"m-expr\">3 × 2 ÷ 2 = 3</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer de dividir por 2 em pares sem ordem.</div>",
      "figuraSolucao": "sol-apertos"
    },
    {
      "id": "areas",
      "titulo": "Decomposição e Áreas Iguais",
      "subtitulo": "Enxergar geometria sem fórmulas complicadas",
      "tema": "Geometria",
      "figura": "tec-areas",
      "simulacaoId": "cavalieri",
      "resumo": "Mover um vértice sobre reta paralela à base, usar medianas ou subtrair furos resolve metade da geometria olímpica.",
      "ideiaChave": "Triângulos de <strong>mesma base</strong> e mesma altura têm <strong>mesma área</strong>; numa grade 2×2 de retângulos, <span class=\"m-expr\">A₁ · A₄ = A₂ · A₃</span>.",
      "passos": [
        "Busque paralelas e pontos médios.",
        "Prefira <strong>Área Total − Parte Branca</strong>.",
        "Use razões entre áreas com altura comum."
      ],
      "exemplo": "Mover um vértice sobre reta paralela à base, usar medianas ou subtrair furos resolve metade da geometria olímpica.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Mesma altura ⇒ razão das áreas = razão das bases.</div><ol><li>Na grade 12, 18, 24 e x: <span class=\"m-expr\">12x = 18 × 24</span>.</li><li><span class=\"m-expr\">x = 432 ÷ 12 = 36 cm²</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Diagonais multiplicam igual: <span class=\"m-expr\">12×36 = 18×24 = 432</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Somar em vez de usar proporção (24 + 6 = 30).</div>",
      "figuraSolucao": "sol-retangulos"
    },
    {
      "id": "tras-pra-frente",
      "titulo": "Trabalhando de Trás para Frente",
      "subtitulo": "Reverter o filme para achar o ponto de partida",
      "tema": "Lógica & Álgebra",
      "figura": "tec-inverso",
      "simulacaoId": null,
      "resumo": "Quando você conhece o resultado final, desfazer cada etapa na ordem inversa costuma ser mais simples que equações.",
      "ideiaChave": "Inverta a <strong>ordem</strong> e cada <strong>operação</strong> (+ ↔ −, × ↔ ÷).",
      "passos": [
        "Anote a fila de operações da ida.",
        "Comece do final e volte desfazendo cada passo.",
        "Faça sempre a prova real andando para frente."
      ],
      "exemplo": "Quando você conhece o resultado final, desfazer cada etapa na ordem inversa costuma ser mais simples que equações.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Rebobine as 4 operações partindo de 10.</div><ol><li>−4 vira +4 → 14; ÷2 vira ×2 → 28.</li><li>+7 vira −7 → 21; ×3 vira ÷3 → <strong>7</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> <span class=\"m-expr\">(3·7+7)÷2−4 = 10</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Trocar as operações mantendo a ordem da ida.</div>",
      "figuraSolucao": "sol-inverso"
    },
    {
      "id": "extremo",
      "titulo": "Princípio do Extremo",
      "subtitulo": "Analisar o maior ou o menor elemento",
      "tema": "Lógica & Combinatória",
      "figura": "tec-extremo",
      "simulacaoId": "hanoi",
      "resumo": "Quando um conjunto é finito, olhar para o maior, o menor ou o mais distante costuma destravar toda a prova.",
      "ideiaChave": "Foque no <strong>caso extremo</strong> (menor disco, maior número, ponto mais alto): ele tem quase nenhuma liberdade de movimento!",
      "passos": [
        "Liste o conjunto finito envolvido.",
        "Escolha o maior ou menor elemento.",
        "Veja quais restrições obrigatórias recaem sobre ele."
      ],
      "exemplo": "Quando um conjunto é finito, olhar para o maior, o menor ou o mais distante costuma destravar toda a prova.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Na Torre de Hanói, o maior disco só anda 1 vez quando tudo sai de cima dele.</div><ol><li>Mova <em>n−1</em> discos para o pino auxiliar.</li><li>Mova o maior disco para o destino (+1).</li><li>Mova <em>n−1</em> de volta: <span class=\"m-expr\">T(n) = 2T(n−1)+1 = 2ⁿ−1</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Para n=3: <span class=\"m-expr\">2³−1 = 7</span> movimentos ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Tentar otimizar discos pequenos antes do maior.</div>",
      "figuraSolucao": "sol-hanoi"
    },
    {
      "id": "invariante",
      "titulo": "Invariantes & Monovariantes",
      "subtitulo": "O que nunca muda (ou só anda para um lado)",
      "tema": "Lógica & Jogos",
      "figura": "tec-invariante",
      "simulacaoId": "nim",
      "resumo": "Um invariante permanece constante; um monovariante sempre cresce ou sempre diminui (provando que o processo termina!).",
      "ideiaChave": "Se a quantidade X só diminui e é inteiro ≥ 0, o processo <strong>obrigatoriamente termina</strong>. No jogo de Nim, o invariante define posições vencedoras!",
      "passos": [
        "Encontre uma grandeza numérica ligada ao estado.",
        "Calcule como ela muda em uma jogada qualquer.",
        "Compare o estado inicial com o objetivo."
      ],
      "exemplo": "Um invariante permanece constante; um monovariante sempre cresce ou sempre diminui (provando que o processo termina!).",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> No Nim de 1 pilha (retire 1, 2 ou 3), múltiplos de 4 são perdedores.</div><ol><li>Se restam 4 moedas, qualquer jogada deixa 1, 2 ou 3.</li><li>O adversário sempre pode completar 4 moedas com a sua jogada.</li><li>Logo, quem recebe múltiplo de 4 perde sob jogo ótimo!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> De 10 moedas, tire 2 e deixe 8 (múltiplo de 4) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Jogar aleatoriamente nos primeiros turnos.</div>",
      "figuraSolucao": "sol-nim"
    },
    {
      "id": "gauss",
      "titulo": "Pareamento de Gauss",
      "subtitulo": "Transformar somas longas em multiplicações",
      "tema": "Aritmética",
      "figura": "tec-gauss",
      "simulacaoId": "gauss",
      "resumo": "Em progressões aritméticas, somar o 1º com o último produz o mesmo resultado em todos os pares!",
      "ideiaChave": "<span class=\"m-expr\">1 + 2 + … + n =</span> <span class=\"frac\"><span class=\"num\">n(n + 1)</span><span class=\"den\">2</span></span>.",
      "passos": [
        "Escreva a soma normal e invertida uma sobre a outra.",
        "Some cada coluna — todas dão o mesmo valor!",
        "Multiplique pelo total de termos e divida por 2."
      ],
      "exemplo": "Em progressões aritméticas, somar o 1º com o último produz o mesmo resultado em todos os pares!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Soma de 1 até 100 em 5 segundos.</div><ol><li>50 pares de soma 101 (<span class=\"m-expr\">1+100, 2+99...</span>).</li><li>Total: <span class=\"m-expr\">50 × 101 = <strong>5050</strong></span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Com 1..40: <span class=\"m-expr\">20 × 41 = 820</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Errar a contagem quando n é ímpar.</div>",
      "figuraSolucao": "sol-gauss"
    },
    {
      "id": "prova-visual",
      "titulo": "Provas Visuais & Soma de Ímpares",
      "subtitulo": "Desenhar números para enxergar identidades",
      "tema": "Geometria & Álgebra",
      "figura": "tec-impares",
      "simulacaoId": "impares",
      "resumo": "Somas numéricas ganham vida quando viram quadrados, camadas em 'L' ou triângulos coloridos.",
      "ideiaChave": "A soma dos <strong>n primeiros ímpares</strong> é sempre um quadrado perfeito: <span class=\"m-expr\">1 + 3 + 5 + … + (2n−1) = n²</span>.",
      "passos": [
        "Represente o 1º termo com 1 quadradinho.",
        "Adicione o próximo termo em formato de 'L' (gnômon).",
        "Observe a figura se manter sempre um quadrado!"
      ],
      "exemplo": "Somas numéricas ganham vida quando viram quadrados, camadas em 'L' ou triângulos coloridos.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Quantos quadradinhos há em 1+3+5+7+9?</div><ol><li>São <strong>5 termos</strong> ímpares.</li><li>Cada camada fecha um lado maior → quadrado 5×5.</li><li>Soma: <span class=\"m-expr\">5² = 25</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Direto: <span class=\"m-expr\">1+3+5+7+9 = 25</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Usar o último termo (9) em vez da quantidade de termos (5).</div>",
      "figuraSolucao": "sol-impares"
    },
    {
      "id": "pitagoras-geom",
      "titulo": "Pitágoras & Dupla Área",
      "subtitulo": "Relacionar catetos, hipotenusa e altura",
      "tema": "Geometria",
      "figura": "tec-pitagoras",
      "simulacaoId": "pitagoras",
      "resumo": "Calcular a área do mesmo triângulo de duas maneiras liga diretamente lados e alturas.",
      "ideiaChave": "No triângulo retângulo: <span class=\"m-expr\">a² = b² + c²</span> e <span class=\"m-expr\">a · h = b · c</span>.",
      "passos": [
        "Identifique ternos clássicos (3-4-5, 6-8-10, 5-12-13).",
        "Calcule a área usando os dois catetos.",
        "Iguale à área usando hipotenusa × altura."
      ],
      "exemplo": "Calcular a área do mesmo triângulo de duas maneiras liga diretamente lados e alturas.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Catetos 6 e 8 ⇒ hipotenusa 10.</div><ol><li>Área = <span class=\"m-expr\">6×8÷2 = 24</span>.</li><li><span class=\"m-expr\">10×h÷2 = 24 ⇒ h = 4,8 cm</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Produto <span class=\"m-expr\">10×4,8 = 48 = 6×8</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que h vale metade da hipotenusa (só vale se for isósceles!).</div>",
      "figuraSolucao": "sol-altura-hip"
    },
    {
      "id": "pick",
      "titulo": "Teorema de Pick (Malhas)",
      "subtitulo": "Área exata só contando pontos da grade",
      "tema": "Geometria",
      "figura": "tec-pick",
      "simulacaoId": "pick",
      "resumo": "Qualquer polígono simples com vértices em uma malha quadriculada tem área obtida por contagem!",
      "ideiaChave": "<span class=\"m-expr\">A = I +</span> <span class=\"frac\"><span class=\"num\">B</span><span class=\"den\">2</span></span> <span class=\"m-expr\">− 1</span> (<strong>I</strong> = pontos internos, <strong>B</strong> = pontos na borda).",
      "passos": [
        "Marque e conte os vértices/pontos exatamente na <strong>borda (B)</strong>.",
        "Conte os pontos estritamente no <strong>interior (I)</strong>.",
        "Aplique <span class=\"m-expr\">I + B/2 − 1</span>."
      ],
      "exemplo": "Qualquer polígono simples com vértices em uma malha quadriculada tem área obtida por contagem!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Quadrado 2×2 desenhado na malha.</div><ol><li>B = 8 pontos na borda; I = 1 ponto central.</li><li><span class=\"m-expr\">A = 1 + 8/2 − 1 = 4</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Área real <span class=\"m-expr\">2 × 2 = 4</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Contar vértices fora da linha ou esquecer o −1 final.</div>",
      "figuraSolucao": "sol-pick"
    },
    {
      "id": "euclides",
      "titulo": "Algoritmo de Euclides (MDC)",
      "subtitulo": "Divisões sucessivas e fatiamento em quadrados",
      "tema": "Aritmética",
      "figura": "tec-euclides",
      "simulacaoId": "euclides",
      "resumo": "O MDC entre dois números não muda quando você subtrai o menor do maior — ou usa o resto da divisão!",
      "ideiaChave": "<span class=\"m-expr\">MDC(a, b) = MDC(b, a mod b)</span> até o resto virar zero.",
      "passos": [
        "Divida o maior número pelo menor.",
        "Troque o par por (menor, resto).",
        "O último divisor não nulo é o MDC."
      ],
      "exemplo": "O MDC entre dois números não muda quando você subtrai o menor do maior — ou usa o resto da divisão!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Calcule MDC(48, 18).</div><ol><li><span class=\"m-expr\">48 = 2 × 18 + 12</span> → MDC(18, 12).</li><li><span class=\"m-expr\">18 = 1 × 12 + 6</span> → MDC(12, 6).</li><li><span class=\"m-expr\">12 = 2 × 6 + 0</span> → MDC = <strong>6</strong>!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 48/6=8 e 18/6=3 (primos entre si) ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Pegar o último quociente em vez do último divisor não nulo.</div>",
      "figuraSolucao": "sol-euclides"
    },
    {
      "id": "crivo",
      "titulo": "Fatoração Prima & Crivo",
      "subtitulo": "Os tijolos fundamentais de todo número inteiro",
      "tema": "Aritmética",
      "figura": "tec-crivo",
      "simulacaoId": "crivo",
      "resumo": "Todo número inteiro > 1 tem uma única decomposição em primos — a base de divisores, MDC, MMC e zeros.",
      "ideiaChave": "Para checar se <em>n</em> é primo, basta testar primos até <span class=\"m-expr\">√n</span>.",
      "passos": [
        "Elimine múltiplos de 2, 3, 5, 7 (Crivo de Eratóstenes).",
        "Para divisores de <span class=\"m-expr\">p₁ᵃ p₂ᵇ</span>, use <span class=\"m-expr\">(a+1)(b+1)</span>.",
        "Para MMC use maiores expoentes; para MDC, menores."
      ],
      "exemplo": "Todo número inteiro > 1 tem uma única decomposição em primos — a base de divisores, MDC, MMC e zeros.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Quantos divisores tem 360?</div><ol><li><span class=\"m-expr\">360 = 2³ × 3² × 5¹</span>.</li><li>Expoentes + 1: <span class=\"m-expr\">4 × 3 × 2 = 24</span> divisores.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 12 pares de divisores = 24 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que 1 é primo (1 não é primo nem composto!).</div>",
      "figuraSolucao": "sol-360"
    },
    {
      "id": "legendre",
      "titulo": "Fórmula de Legendre (Zeros em n!)",
      "subtitulo": "Contar fatores primos em produtos gigantes",
      "tema": "Aritmética",
      "figura": "tec-legendre",
      "simulacaoId": "legendre",
      "resumo": "Cada zero final de n! nasce de um par 2 × 5; como sobram fatores 2, basta contar quantos fatores 5 existem!",
      "ideiaChave": "Expoente de 5 em n!: <span class=\"m-expr\">⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + …</span>",
      "passos": [
        "Divida n por 5 (parte inteira).",
        "Divida n por 25 (bônus dos múltiplos de 25).",
        "Continue por 125, 625... até dar 0 e some tudo."
      ],
      "exemplo": "Cada zero final de n! nasce de um par 2 × 5; como sobram fatores 2, basta contar quantos fatores 5 existem!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Quantos zeros tem 25!?</div><ol><li>⌊25/5⌋ = 5; ⌊25/25⌋ = 1.</li><li>Total: <span class=\"m-expr\">5 + 1 = 6 zeros</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Múltiplos de 5: 5, 10, 15, 20 e 25 (2 cincos) = 6 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer o fator extra de 25, 50, 75, 100...</div>",
      "figuraSolucao": "sol-zeros"
    },
    {
      "id": "poligonos",
      "titulo": "Ângulos em Polígonos Regulares",
      "subtitulo": "Triangular para dominar qualquer polígono",
      "tema": "Geometria",
      "figura": "tec-poligonos",
      "simulacaoId": "poligonos",
      "resumo": "Qualquer polígono convexo de n lados se quebra em n − 2 triângulos — e os ângulos externos somam sempre 360°!",
      "ideiaChave": "<span class=\"m-expr\">S<sub>i</sub> = (n − 2) · 180°</span> e <span class=\"m-expr\">a<sub>e</sub> = 360° ÷ n</span> (regular).",
      "passos": [
        "Para achar o ângulo interno regular, calcule o externo (360°/n) e subtraia de 180°!",
        "Em um vértice comum, a volta completa soma 360°.",
        "Diagonais: <span class=\"m-expr\">n(n−3) ÷ 2</span>."
      ],
      "exemplo": "Qualquer polígono convexo de n lados se quebra em n − 2 triângulos — e os ângulos externos somam sempre 360°!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Ângulo interno do hexágono regular.</div><ol><li>Externo: <span class=\"m-expr\">360° ÷ 6 = 60°</span>.</li><li>Interno: <span class=\"m-expr\">180° − 60° = 120°</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Soma: <span class=\"m-expr\">6 × 120° = 720° = 4 × 180°</span> ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Confundir ângulo externo com ângulo interno.</div>",
      "figuraSolucao": "sol-quad-hex"
    },
    {
      "id": "produtos-notaveis",
      "titulo": "Produtos Notáveis & Fatoração",
      "subtitulo": "Reescrever expressões sem descobrir incógnitas",
      "tema": "Álgebra",
      "figura": "tec-prod",
      "simulacaoId": "prodnot",
      "resumo": "Identidades como (a±b)² e a²−b² transformam contas complicadas em atalhos de uma linha.",
      "ideiaChave": "<span class=\"m-expr\">(a+b)² = a² + 2ab + b²</span>  •  <span class=\"m-expr\">a² − b² = (a+b)(a−b)</span>.",
      "passos": [
        "Reconheça qual identidade liga os dados do enunciado.",
        "Substitua os blocos prontos (como a+b e ab).",
        "Use diferença de quadrados para contas mentais (ex.: 101² − 99²)."
      ],
      "exemplo": "Identidades como (a±b)² e a²−b² transformam contas complicadas em atalhos de uma linha.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Calcule 101² − 99² de cabeça.</div><ol><li>Diferença de quadrados: <span class=\"m-expr\">(101+99)(101−99)</span>.</li><li><span class=\"m-expr\">200 × 2 = 400</span>!</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 10201 − 9801 = 400 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Esquecer o termo 2ab ao elevar (a+b) ao quadrado.</div>",
      "figuraSolucao": "sol-x2"
    },
    {
      "id": "complementar",
      "titulo": "Contagem Complementar (Total − Ruins)",
      "subtitulo": "Contar o contrário quando é muito mais fácil",
      "tema": "Contagem",
      "figura": "tec-comp",
      "simulacaoId": "caminhos",
      "resumo": "Quando o enunciado pede 'pelo menos um', quase sempre contar 'nenhum' e subtrair do total é o caminho mais limpo!",
      "ideiaChave": "<span class=\"m-expr\">Casos desejados = Total − Casos proibidos</span>.",
      "passos": [
        "Calcule o total sem restrições.",
        "Conte exatamente o oposto do pedido (ex.: nenhum 6).",
        "Subtraia o oposto do total."
      ],
      "exemplo": "Quando o enunciado pede 'pelo menos um', quase sempre contar 'nenhum' e subtrair do total é o caminho mais limpo!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Ao lançar 2 dados, quantos resultados têm pelo menos um 6?</div><ol><li>Total: <span class=\"m-expr\">6 × 6 = 36</span>.</li><li>Sem nenhum 6: <span class=\"m-expr\">5 × 5 = 25</span>.</li><li>Com pelo menos um 6: <span class=\"m-expr\">36 − 25 = 11</span>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> 6 com 1º dado=6 + 5 novos com 2º dado=6 = 11 ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Somar 6 + 6 = 12 e contar (6, 6) duas vezes!</div>",
      "figuraSolucao": "sol-comp"
    },
    {
      "id": "probabilidade",
      "titulo": "Probabilidade & Intuição (Monty Hall)",
      "subtitulo": "Casos favoráveis sobre igualmente prováveis",
      "tema": "Probabilidade",
      "figura": "tec-prob",
      "simulacaoId": "monty",
      "resumo": "Cuidado: nossa intuição falha em probabilidades condicionais! Sempre enumere o espaço amostral ou simule.",
      "ideiaChave": "<span class=\"m-expr\">P(E) =</span> <span class=\"frac\"><span class=\"num\">Favoráveis</span><span class=\"den\">Possíveis</span></span> (em casos equiprováveis).",
      "passos": [
        "Liste ou conte todas as possibilidades equiprováveis.",
        "Quando surgir informação nova (porta aberta!), recalcule o espaço.",
        "Compare estratégias com a simulação de 200 rodadas."
      ],
      "exemplo": "Cuidado: nossa intuição falha em probabilidades condicionais! Sempre enumere o espaço amostral ou simule.",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Por que trocar de porta dobra a chance no Monty Hall?</div><ol><li>Na escolha inicial, você acerta com <strong>1/3</strong> e erra com <strong>2/3</strong>.</li><li>Sempre que você começou errando (2/3!), o apresentador aponta o carro na outra porta!</li><li>Logo: manter ganha <strong>1/3</strong>; trocar ganha <strong>2/3</strong>.</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Simule 200 rodadas e veja ~67% vs ~33% ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Achar que sobram 2 portas então virou 50% / 50%.</div>",
      "figuraSolucao": "sol-monty"
    },
    {
      "id": "casos",
      "titulo": "Análise de Casos & Subproblemas",
      "subtitulo": "Quebrar problemas grandes em partes pequenas",
      "tema": "Lógica & Contagem",
      "figura": "tec-casos",
      "simulacaoId": "reuleaux",
      "resumo": "Divida um problema complicado em casos disjuntos e fáceis — ou resolva primeiro para n = 1, 2, 3 e ache o padrão!",
      "ideiaChave": "Separe em casos que <strong>não se sobrepõem</strong> e cubram <strong>100%</strong> do problema; depois some os resultados.",
      "passos": [
        "Escolha um critério limpo para separar casos (ex.: par vs. ímpar).",
        "Resolva cada caso isoladamente.",
        "Teste casos pequenos (n=1, 2, 3) para enxergar leis ocultas."
      ],
      "exemplo": "Divida um problema complicado em casos disjuntos e fáceis — ou resolva primeiro para n = 1, 2, 3 e ache o padrão!",
      "exemploGuiado": "<div class=\"olim-sol-ideia\"><strong>Ideia central:</strong> Subir degraus dando passos de 1 ou 2.</div><ol><li>1 degrau → 1 jeito; 2 → 2; 3 → 3; 4 → 5.</li><li>Para chegar em n, vim de n−1 ou n−2 (Fibonacci!).</li></ol><div class=\"olim-sol-meta\"><strong>Verificação:</strong> Degrau 5: <span class=\"m-expr\">3 + 5 = 8</span> jeitos ✓.</div><div class=\"olim-sol-armadilha\"><strong>Armadilha comum:</strong> Deixar casos se sobreporem (contando o mesmo resultado em dois casos).</div>",
      "figuraSolucao": "sol-fib"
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
    },
    {
      "id": "vid-3b1b-blocos-pi",
      "titulo": "A resposta mais inesperada para um problema de contagem",
      "canal": "3Blue1Brown",
      "autor": "Grant Sanderson • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Geral",
      "duracao": "5:13",
      "tipo": "video",
      "youtubeId": "HEfHFsfGXjs",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=HEfHFsfGXjs",
      "temaArte": "roda",
      "resumo": "Dois blocos colidem com uma parede — e o número total de colisões vai revelando exatamente os dígitos de π (3, 31, 314, 3141...).",
      "topicos": [
        "Inglês (CC)",
        "Número π",
        "Física & Contagem"
      ]
    },
    {
      "id": "vid-3b1b-windmill",
      "titulo": "O problema do moinho (IMO 2011, Questão 2)",
      "canal": "3Blue1Brown",
      "autor": "Grant Sanderson • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "16:03",
      "tipo": "video",
      "youtubeId": "M64HUIJFTZM",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=M64HUIJFTZM",
      "temaArte": "geometria",
      "resumo": "Uma reta gira como um moinho saltando entre pontos no plano — e um invariante simples resolve uma das questões mais belas da IMO.",
      "topicos": [
        "Inglês (CC)",
        "IMO",
        "Invariantes"
      ]
    },
    {
      "id": "vid-3b1b-espirais",
      "titulo": "Por que os números primos formam essas espirais?",
      "canal": "3Blue1Brown",
      "autor": "Grant Sanderson • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "22:21",
      "tipo": "video",
      "youtubeId": "EK32jo7i5LQ",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=EK32jo7i5LQ",
      "temaArte": "numeros",
      "resumo": "Ao plotar os números primos em coordenadas polares surgem espirais hipnotizantes ligadas a restos, frações e aproximações de π.",
      "topicos": [
        "Inglês (CC)",
        "Primos",
        "Padrões visuais"
      ]
    },
    {
      "id": "pl-3b1b-lockdown",
      "titulo": "Coleção 3Blue1Brown — Lockdown Math",
      "canal": "3Blue1Brown",
      "autor": "Grant Sanderson • Playlist (CC)",
      "categoria": "Playlists",
      "nivel": "Nível 2+",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLZHQObOWTQDP5CVelJJ1bNDouqrAhVPev",
      "url": "https://www.youtube.com/playlist?list=PLZHQObOWTQDP5CVelJJ1bNDouqrAhVPev",
      "temaArte": "acervo",
      "resumo": "Série visual extraordinária revisando equações quadráticas, trigonometria, logaritmos e exponenciais de um jeito completamente novo.",
      "topicos": [
        "Playlist",
        "Inglês (CC)",
        "Intuição visual"
      ]
    },
    {
      "id": "vid-veritasium-hotel",
      "titulo": "Como um hotel infinito ficou sem vagas (Hotel de Hilbert)",
      "canal": "Veritasium",
      "autor": "Derek Muller • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Geral",
      "duracao": "6:07",
      "tipo": "video",
      "youtubeId": "OxGsU8oIWjY",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=OxGsU8oIWjY",
      "temaArte": "mundo",
      "resumo": "Um hotel com infinitos quartos lotados ainda consegue acomodar mais um hóspede... e infinitos ônibus! O paradoxo clássico dos conjuntos.",
      "topicos": [
        "Inglês (CC)",
        "Infinito",
        "Paradoxos"
      ]
    },
    {
      "id": "vid-veritasium-godel",
      "titulo": "O erro primordial da matemática (Teorema de Gödel)",
      "canal": "Veritasium",
      "autor": "Derek Muller • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "34:00",
      "tipo": "video",
      "youtubeId": "HeQX2HjkcNo",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=HeQX2HjkcNo",
      "temaArte": "provas",
      "resumo": "A história fascinante de como a matemática descobriu seus próprios limites lógicos com Kurt Gödel e a máquina de Turing.",
      "topicos": [
        "Inglês (CC)",
        "Lógica",
        "História"
      ]
    },
    {
      "id": "vid-veritasium-jogos",
      "titulo": "Teoria dos Jogos e o Dilema do Prisioneiro",
      "canal": "Veritasium",
      "autor": "Derek Muller • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "27:19",
      "tipo": "video",
      "youtubeId": "mScpHTIi-kM",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=mScpHTIi-kM",
      "temaArte": "combinatoria",
      "resumo": "Como estratégias matemáticas simples explicam cooperação, confiança e decisões vencedoras em torneios e na vida real.",
      "topicos": [
        "Inglês (CC)",
        "Teoria dos Jogos",
        "Estratégia"
      ]
    },
    {
      "id": "vid-teded-chapeus",
      "titulo": "Enigma dos prisioneiros e dos chapéus (TED-Ed)",
      "canal": "TED-Ed",
      "autor": "Alex Gendler • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "4:35",
      "tipo": "video",
      "youtubeId": "N5vJSNXPEwA",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=N5vJSNXPEwA",
      "temaArte": "pic",
      "resumo": "Um dos problemas de paridade mais famosos do mundo! Como combinar um código com pares e ímpares para salvar quase todo mundo.",
      "topicos": [
        "Inglês (CC)",
        "Paridade",
        "Enigma"
      ]
    },
    {
      "id": "vid-teded-ponte",
      "titulo": "Você consegue resolver o enigma da ponte? (TED-Ed)",
      "canal": "TED-Ed",
      "autor": "Alex Gendler • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "3:50",
      "tipo": "video",
      "youtubeId": "7yDmGnA8Hw0",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=7yDmGnA8Hw0",
      "temaArte": "combinatoria",
      "resumo": "Quatro pessoas, uma lanterna e 17 minutos para atravessar a ponte. A solução clássica mostra que a estratégia óbvia nem sempre é a melhor.",
      "topicos": [
        "Inglês (CC)",
        "Otimização",
        "Lógica"
      ]
    },
    {
      "id": "vid-teded-davinci",
      "titulo": "O enigma matemático de Leonardo da Vinci (TED-Ed)",
      "canal": "TED-Ed",
      "autor": "Tanya Khovanova • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "5:08",
      "tipo": "video",
      "youtubeId": "lRfdMiURV4s",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=lRfdMiURV4s",
      "temaArte": "medalha",
      "resumo": "Desafio de lógica deductiva criado por uma matemática olímpica — pause antes do final e tente eliminar as contradições.",
      "topicos": [
        "Inglês (CC)",
        "Dedução",
        "Lógica"
      ]
    },
    {
      "id": "pl-teded-riddles",
      "titulo": "Coleção TED-Ed — Can You Solve This Riddle?",
      "canal": "TED-Ed",
      "autor": "Playlist oficial • Legendável",
      "categoria": "Playlists",
      "nivel": "Níveis 1 e 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLJicmE8fK0EiFRt1Hm5a_7SJFaikIFW30",
      "url": "https://www.youtube.com/playlist?list=PLJicmE8fK0EiFRt1Hm5a_7SJFaikIFW30",
      "temaArte": "pic",
      "resumo": "Dezenas de enigmas animados de lógica, matemática, grafos e probabilidade — perfeitos para abrir aulas ou treinar em dupla.",
      "topicos": [
        "Playlist",
        "Inglês (CC)",
        "Enigmas"
      ]
    },
    {
      "id": "vid-quanta-4d",
      "titulo": "Como “enxergar” a 4ª dimensão com topologia",
      "canal": "Quanta Magazine",
      "autor": "Quanta Science • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Geral",
      "duracao": "12:36",
      "tipo": "video",
      "youtubeId": "MURzTFRRuJQ",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=MURzTFRRuJQ",
      "temaArte": "mundo",
      "resumo": "Uma viagem visual clara mostrando como matemáticos usam projeções e topologia para estudar objetos além de três dimensões.",
      "topicos": [
        "Inglês (CC)",
        "Topologia",
        "Dimensões"
      ]
    },
    {
      "id": "vid-quanta-mandelbrot",
      "titulo": "Decodificando o fractal de Mandelbrot",
      "canal": "Quanta Magazine",
      "autor": "Quanta Science • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Geral",
      "duracao": "8:08",
      "tipo": "video",
      "youtubeId": "u9GAnW8xFJY",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=u9GAnW8xFJY",
      "temaArte": "acervo",
      "resumo": "Como a fórmula simples z² + c gera uma das figuras mais ricas e infinitamente detalhadas de toda a matemática.",
      "topicos": [
        "Inglês (CC)",
        "Fractais",
        "Geometria"
      ]
    },
    {
      "id": "vid-quanta-riemann",
      "titulo": "A Hipótese de Riemann explicada",
      "canal": "Quanta Magazine",
      "autor": "Quanta Science • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "16:00",
      "tipo": "video",
      "youtubeId": "zlm1aajH6gY",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=zlm1aajH6gY",
      "temaArte": "numeros",
      "resumo": "Uma introdução acessível ao maior mistério em aberto dos números primos e por que ele fascina matemáticos há mais de 160 anos.",
      "topicos": [
        "Inglês (CC)",
        "Primos",
        "Problemas em aberto"
      ]
    },
    {
      "id": "pl-quanta-math",
      "titulo": "Coleção Quanta Magazine — Mathematics",
      "canal": "Quanta Magazine",
      "autor": "Quanta Science • Playlist (CC)",
      "categoria": "Playlists",
      "nivel": "Geral",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLexa_cotS5sGJ9IcomQQ03T9GGKCNWHPY",
      "url": "https://www.youtube.com/playlist?list=PLexa_cotS5sGJ9IcomQQ03T9GGKCNWHPY",
      "temaArte": "acervo",
      "resumo": "Playlist oficial com descobertas recentes, simetrias, ladrilhamentos, números primos e histórias inspiradoras da matemática moderna.",
      "topicos": [
        "Playlist",
        "Inglês (CC)",
        "Divulgação"
      ]
    },
    {
      "id": "vid-bprp-cambridge",
      "titulo": "Desafio de Cambridge: simplificar √(3 − 2√2)",
      "canal": "blackpenredpen",
      "autor": "bprp • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2",
      "duracao": "4:48",
      "tipo": "video",
      "youtubeId": "naGkELTaSuQ",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=naGkELTaSuQ",
      "temaArte": "portal",
      "resumo": "Um clássico de radicais duplos que todo estudante de 8º e 9º Ano consegue dominar usando produtos notáveis!",
      "topicos": [
        "Inglês (CC)",
        "Radicais",
        "Produtos notáveis"
      ]
    },
    {
      "id": "vid-bprp-x2-2x",
      "titulo": "TODAS as soluções de x² = 2ˣ",
      "canal": "blackpenredpen",
      "autor": "bprp • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2+",
      "duracao": "13:21",
      "tipo": "video",
      "youtubeId": "ndA0sF_0Rwk",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=ndA0sF_0Rwk",
      "temaArte": "provas",
      "resumo": "Todo mundo acerta x = 2 e x = 4... mas existe uma terceira solução escondida! Veja graficamente e algebricamente.",
      "topicos": [
        "Inglês (CC)",
        "Equações",
        "Gráficos"
      ]
    },
    {
      "id": "vid-bprp-bmt",
      "titulo": "Questão final do torneio de Berkeley para o 8º Ano",
      "canal": "blackpenredpen",
      "autor": "bprp • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2",
      "duracao": "14:39",
      "tipo": "video",
      "youtubeId": "V0jhP7giYVY",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=V0jhP7giYVY",
      "temaArte": "medalha",
      "resumo": "Resolução passo a passo da última questão do Berkeley mini Math Tournament — feita exatamente para alunos da sua idade.",
      "topicos": [
        "Inglês (CC)",
        "Torneio 8º Ano",
        "Álgebra"
      ]
    },
    {
      "id": "pl-bprp-bmt",
      "titulo": "Coleção bprp — Berkeley Math Tournament",
      "canal": "blackpenredpen",
      "autor": "Playlist • Problemas olímpicos",
      "categoria": "Playlists",
      "nivel": "Nível 2+",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLj7p5OoL6vGyEvlLQAXUqt3xcI67U2b8s",
      "url": "https://www.youtube.com/playlist?list=PLj7p5OoL6vGyEvlLQAXUqt3xcI67U2b8s",
      "temaArte": "portal",
      "resumo": "Coleção inteira de questões resolvidas de torneio matemático para quem quer treinar truques algébricos e agilidade mental.",
      "topicos": [
        "Playlist",
        "Inglês (CC)",
        "Torneios"
      ]
    },
    {
      "id": "vid-myd-japan",
      "titulo": "Problema de geometria escolar do Japão",
      "canal": "MindYourDecisions",
      "autor": "Presh Talwalkar • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "5:38",
      "tipo": "video",
      "youtubeId": "dVKG5h8sxBw",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=dVKG5h8sxBw",
      "temaArte": "geometria",
      "resumo": "Um desafio japonês curto e engenhoso que prova que enxergar a simetria vale mais que dez fórmulas.",
      "topicos": [
        "Inglês (CC)",
        "Geometria",
        "Simetria"
      ]
    },
    {
      "id": "vid-myd-triangulo",
      "titulo": "Quebra-cabeça da área do triângulo retângulo",
      "canal": "MindYourDecisions",
      "autor": "Presh Talwalkar • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Níveis 1 e 2",
      "duracao": "8:46",
      "tipo": "video",
      "youtubeId": "BMQntrJXJfw",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=BMQntrJXJfw",
      "temaArte": "geometria",
      "resumo": "Parece faltar dados no enunciado — até você aplicar uma rotação inteligente e descobrir a área em segundos.",
      "topicos": [
        "Inglês (CC)",
        "Áreas",
        "Rotação"
      ]
    },
    {
      "id": "vid-myd-circulo",
      "titulo": "Qual é a área do círculo? Solução engenhosa!",
      "canal": "MindYourDecisions",
      "autor": "Presh Talwalkar • Inglês (legendas CC)",
      "categoria": "Internacional",
      "nivel": "Nível 2",
      "duracao": "10:03",
      "tipo": "video",
      "youtubeId": "FMmrTgSgnc4",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=FMmrTgSgnc4",
      "temaArte": "roda",
      "resumo": "Desafio visual com circunferência e triângulos inscritos que conecta perfeitamente com a geometria do 9º Ano.",
      "topicos": [
        "Inglês (CC)",
        "Circunferência",
        "Áreas"
      ]
    },
    {
      "id": "pl-myd-geo",
      "titulo": "Coleção MindYourDecisions — Geometry Puzzles",
      "canal": "MindYourDecisions",
      "autor": "Presh Talwalkar • Playlist (CC)",
      "categoria": "Playlists",
      "nivel": "Níveis 1 e 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLDZcGqoKA84E2a0L6IS68hswD4iiUN2Cv",
      "url": "https://www.youtube.com/playlist?list=PLDZcGqoKA84E2a0L6IS68hswD4iiUN2Cv",
      "temaArte": "geometria",
      "resumo": "Playlist gigante de desafios visuais de geometria — áreas, ângulos, polígonos e círculos no estilo OBMEP e Canguru.",
      "topicos": [
        "Playlist",
        "Inglês (CC)",
        "Geometria"
      ]
    },
    {
      "id": "vid-pic-resto-2-56",
      "titulo": "Qual o resto na divisão de 2⁵⁶ por 7? E por 11?",
      "canal": "PIC OBMEP",
      "autor": "Aritmética • Aula 39",
      "categoria": "Aulas PIC",
      "nivel": "Níveis 1 e 2",
      "duracao": "21:00",
      "tipo": "video",
      "youtubeId": "nEIoSK0VhEM",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=nEIoSK0VhEM",
      "temaArte": "numeros",
      "resumo": "Conexão direta com a simulação Relógio Modular: descubra ciclos de restos para resolver potências gigantes em poucos passos.",
      "topicos": [
        "Restos",
        "Aritmética modular",
        "Potências"
      ]
    },
    {
      "id": "vid-pic-primos",
      "titulo": "Números primos e Teorema Fundamental da Aritmética",
      "canal": "PIC OBMEP",
      "autor": "Aritmética • Aula 10",
      "categoria": "Aulas PIC",
      "nivel": "Níveis 1 e 2",
      "duracao": "59:00",
      "tipo": "video",
      "youtubeId": "krJI7EC9KqA",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=krJI7EC9KqA",
      "temaArte": "numeros",
      "resumo": "A base de toda a teoria dos números olímpica: fatoração prima única, contagem de divisores e aplicações clássicas.",
      "topicos": [
        "Primos",
        "Fatoração",
        "Divisores"
      ]
    },
    {
      "id": "vid-pic-euclides",
      "titulo": "Divisores, MDC e Algoritmo de Euclides",
      "canal": "PIC OBMEP",
      "autor": "Aritmética • Aula 9",
      "categoria": "Aulas PIC",
      "nivel": "Níveis 1 e 2",
      "duracao": "40:00",
      "tipo": "video",
      "youtubeId": "o7axIIFY3Ko",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=o7axIIFY3Ko",
      "temaArte": "portal",
      "resumo": "Como calcular o máximo divisor comum de números enormes com o algoritmo milenar de Euclides — essencial para a 2ª fase.",
      "topicos": [
        "MDC",
        "Euclides",
        "Divisibilidade"
      ]
    },
    {
      "id": "vid-pic-soma-triangulo",
      "titulo": "Soma dos ângulos internos de um triângulo",
      "canal": "PIC OBMEP",
      "autor": "Geometria • Aula 18",
      "categoria": "Aulas PIC",
      "nivel": "Nível 1",
      "duracao": "12:24",
      "tipo": "video",
      "youtubeId": "Gr54jtaDZWQ",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=Gr54jtaDZWQ",
      "temaArte": "geometria",
      "resumo": "Demonstração limpa e visual de por que a soma dos ângulos internos de qualquer triângulo é sempre 180°, com exemplos olímpicos.",
      "topicos": [
        "Ângulos",
        "Triângulos",
        "Demonstração"
      ]
    },
    {
      "id": "pl-pic-aritmetica",
      "titulo": "Coleção PIC OBMEP — Aritmética Completa",
      "canal": "PIC OBMEP",
      "autor": "IMPA / OBMEP • Playlist",
      "categoria": "Playlists",
      "nivel": "Níveis 1 e 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLrVGp617x0hC8WkPHtM3IjoOiiyJs-hHh",
      "url": "https://www.youtube.com/playlist?list=PLrVGp617x0hC8WkPHtM3IjoOiiyJs-hHh",
      "temaArte": "numeros",
      "resumo": "Trilha completa de aritmética do PIC — divisibilidade, primos, MDC/MMC, restos e problemas resolvidos passo a passo.",
      "topicos": [
        "Playlist",
        "Aritmética",
        "PIC OBMEP"
      ]
    },
    {
      "id": "pl-poti-geo-n2",
      "titulo": "Coleção POTI — Geometria (Nível 2)",
      "canal": "Polos Olímpicos (POTI)",
      "autor": "IMPA / OBMEP • Playlist",
      "categoria": "Playlists",
      "nivel": "Nível 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLYMD22oJpAr1WrYh-80zL6ynQvsiz_4k7",
      "url": "https://www.youtube.com/playlist?list=PLYMD22oJpAr1WrYh-80zL6ynQvsiz_4k7",
      "temaArte": "geometria",
      "resumo": "Aulas de geometria plana dos Polos Olímpicos para o 8º e 9º Anos: ângulos, áreas, semelhança e propriedades de circunferências.",
      "topicos": [
        "Playlist",
        "Geometria",
        "Nível 2"
      ]
    },
    {
      "id": "pl-poti-alg-n2",
      "titulo": "Coleção POTI — Álgebra (Nível 2)",
      "canal": "Polos Olímpicos (POTI)",
      "autor": "IMPA / OBMEP • Playlist",
      "categoria": "Playlists",
      "nivel": "Nível 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLYMD22oJpAr3agDR2Uy_tgbWH3OHHN2Fo",
      "url": "https://www.youtube.com/playlist?list=PLYMD22oJpAr3agDR2Uy_tgbWH3OHHN2Fo",
      "temaArte": "provas",
      "resumo": "Produtos notáveis, fatoração, equações, desigualdades e truques algébricos olímpicos para estudantes de 8º e 9º Anos.",
      "topicos": [
        "Playlist",
        "Álgebra",
        "Nível 2"
      ]
    },
    {
      "id": "pl-obmep-2024-f1",
      "titulo": "Provas e Soluções OBMEP 2024 — 1ª Fase",
      "canal": "Portal da Matemática OBMEP",
      "autor": "IMPA / OBMEP • Playlist",
      "categoria": "Playlists",
      "nivel": "Níveis 1 e 2",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PL7RjLI0hJPfBhXtGea1STeed6yDWLtfI8",
      "url": "https://www.youtube.com/playlist?list=PL7RjLI0hJPfBhXtGea1STeed6yDWLtfI8",
      "temaArte": "provas",
      "resumo": "Resoluções oficiais comentadas da 1ª fase da OBMEP 2024 (Níveis 1, 2 e 3), reproduzíveis diretamente aqui na CMAT.",
      "topicos": [
        "Playlist",
        "1ª Fase",
        "OBMEP 2024"
      ]
    },
    {
      "id": "vid-impa-pi",
      "titulo": "Precisamos falar sobre o π (Jorge Vitório Pereira)",
      "canal": "IMPA",
      "autor": "Instituto de Matemática Pura e Aplicada",
      "categoria": "Inspiração",
      "nivel": "Geral",
      "duracao": "20:00",
      "tipo": "video",
      "youtubeId": "l29oqG3iL1A",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=l29oqG3iL1A",
      "temaArte": "roda",
      "resumo": "Uma palestra cativante de um pesquisador do IMPA revelando histórias, aproximações e surpresas do número mais famoso da matemática.",
      "topicos": [
        "Número π",
        "Palestra",
        "IMPA"
      ]
    },
    {
      "id": "vid-impa-multimedalhista",
      "titulo": "“OBMEP é minha olimpíada preferida”, diz multimedalhista",
      "canal": "IMPA",
      "autor": "Instituto de Matemática Pura e Aplicada",
      "categoria": "Inspiração",
      "nivel": "Geral",
      "duracao": "4:20",
      "tipo": "video",
      "youtubeId": "g1wy5I-0uWA",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=g1wy5I-0uWA",
      "temaArte": "medalha",
      "resumo": "Depoimento inspirador de um estudante multimedalhista contando como a rotina de desafios transformou seu jeito de aprender.",
      "topicos": [
        "OBMEP",
        "Depoimento",
        "Inspiração"
      ]
    },
    {
      "id": "vid-isto-dodecaedro",
      "titulo": "Para que serve o misterioso dodecaedro romano?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • SPM",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "10:01",
      "tipo": "video",
      "youtubeId": "3gI8hx1Z3BU",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=3gI8hx1Z3BU",
      "temaArte": "geometria",
      "resumo": "Um enigma arqueológico e geométrico: poliedros regulares, simetrias e hipóteses matemáticas para um objeto de 12 faces pentagonais.",
      "topicos": [
        "Poliedros",
        "Simetria",
        "História"
      ]
    },
    {
      "id": "vid-isto-criptografia",
      "titulo": "Criptografia na Guerra Fria (ADONIS KL-7)",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • SPM",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "10:01",
      "tipo": "video",
      "youtubeId": "l8mu7s0oaBg",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=l8mu7s0oaBg",
      "temaArte": "acervo",
      "resumo": "Como permutações, rotores mecânicos e combinatória gigante protegiam mensagens secretas antes dos computadores modernos.",
      "topicos": [
        "Criptografia",
        "Contagem",
        "Permutações"
      ]
    },
    {
      "id": "vid-isto-pi-rios",
      "titulo": "O que o número π tem a ver com os rios?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • SPM",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "10:01",
      "tipo": "video",
      "youtubeId": "wIs9UjjLqPE",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=wIs9UjjLqPE",
      "temaArte": "mundo",
      "resumo": "Por que a razão entre o comprimento real de um rio cheio de curvas e a distância em linha reta se aproxima de π?",
      "topicos": [
        "Número π",
        "Natureza",
        "Geometria"
      ]
    },
    {
      "id": "vid-isto-baralho",
      "titulo": "Será que você sabe mesmo embaralhar cartas?",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • SPM",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "9:31",
      "tipo": "video",
      "youtubeId": "pT_BtPJ_twE",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=pT_BtPJ_twE",
      "temaArte": "combinatoria",
      "resumo": "O incrível número 52! (fatorial): por que cada embaralhamento bem feito cria uma ordem que provavelmente nunca existiu antes.",
      "topicos": [
        "Fatorial",
        "Probabilidade",
        "Contagem"
      ]
    },
    {
      "id": "pl-isto-t12",
      "titulo": "Coleção Isto é Matemática — Temporada 12",
      "canal": "Isto é Matemática",
      "autor": "Rogério Martins • Playlist",
      "categoria": "Playlists",
      "nivel": "Geral",
      "duracao": "Playlist completa",
      "tipo": "playlist",
      "youtubeId": "",
      "playlistId": "PLKTNxZkADYLsUi_Kyd8KMu6LOREfJeU1k",
      "url": "https://www.youtube.com/playlist?list=PLKTNxZkADYLsUi_Kyd8KMu6LOREfJeU1k",
      "temaArte": "mundo",
      "resumo": "Temporada inteira em português com episódios curtos e leves sobre curiosidades matemáticas — ótimo para assistir direto na CMAT.",
      "topicos": [
        "Playlist",
        "Divulgação",
        "Português"
      ]
    },
    {
      "id": "vid-matrio-viral",
      "titulo": "Problema viral de matemática resolvido passo a passo",
      "canal": "Matemática Rio",
      "autor": "Prof. Rafael Procópio",
      "categoria": "Divulgação",
      "nivel": "Níveis 1 e 2",
      "duracao": "10:27",
      "tipo": "video",
      "youtubeId": "cjrBO6oF5Hk",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=cjrBO6oF5Hk",
      "temaArte": "portal",
      "resumo": "Análise clara de um problema que viralizou na internet — ótimo exercício para revisar ordem de operações e armadilhas clássicas.",
      "topicos": [
        "Aritmética",
        "Atenção",
        "PT-BR"
      ]
    },
    {
      "id": "vid-matrio-logica",
      "titulo": "Desafio de raciocínio lógico com múltiplas soluções",
      "canal": "Matemática Rio",
      "autor": "Prof. Rafael Procópio",
      "categoria": "Divulgação",
      "nivel": "Níveis 1 e 2",
      "duracao": "5:40",
      "tipo": "video",
      "youtubeId": "avSm6xvaY7E",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=avSm6xvaY7E",
      "temaArte": "pic",
      "resumo": "Um desafio rápido para enxergar padrões ocultos e entender por que justificar bem a lógica é tão importante em olimpíadas.",
      "topicos": [
        "Lógica",
        "Padrões",
        "PT-BR"
      ]
    },
    {
      "id": "vid-matrio-coroa",
      "titulo": "Qual área é maior: círculo central ou coroa circular?",
      "canal": "Matemática Rio",
      "autor": "Prof. Rafael Procópio",
      "categoria": "Geometria",
      "nivel": "Nível 2",
      "duracao": "6:18",
      "tipo": "video",
      "youtubeId": "wJ3IqD0se30",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=wJ3IqD0se30",
      "temaArte": "roda",
      "resumo": "Comparação geométrica surpreendente envolvendo áreas de círculos e coroa circular — pura intuição visual estilo OBMEP.",
      "topicos": [
        "Áreas",
        "Círculo",
        "Geometria"
      ]
    },
    {
      "id": "vid-todamat-fermat",
      "titulo": "O Último Teorema de Fermat",
      "canal": "Toda a Matemática",
      "autor": "Prof. Gustavo Viegas",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "8:45",
      "tipo": "video",
      "youtubeId": "dgeUEsC1E9w",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=dgeUEsC1E9w",
      "temaArte": "numeros",
      "resumo": "Da simples equação de Pitágoras até o maior enigma da matemática por 350 anos — contado de forma clara e envolvente.",
      "topicos": [
        "Teorema de Fermat",
        "História",
        "PT-BR"
      ]
    },
    {
      "id": "vid-todamat-barbeiro",
      "titulo": "O Paradoxo do Barbeiro (Lógica em 2 minutos)",
      "canal": "Toda a Matemática",
      "autor": "Prof. Gustavo Viegas",
      "categoria": "Divulgação",
      "nivel": "Geral",
      "duracao": "2:15",
      "tipo": "video",
      "youtubeId": "-b_fWDc0EQA",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=-b_fWDc0EQA",
      "temaArte": "pic",
      "resumo": "Um barbeiro só corta a barba de quem não se barbeia sozinho. Quem corta a barba dele? Um clássico de lógica pura!",
      "topicos": [
        "Paradoxos",
        "Conjuntos",
        "Lógica"
      ]
    },
    {
      "id": "vid-todamat-soma-figuras",
      "titulo": "Uma soma elegante usando figuras (prova visual)",
      "canal": "Toda a Matemática",
      "autor": "Prof. Gustavo Viegas",
      "categoria": "Geometria",
      "nivel": "Níveis 1 e 2",
      "duracao": "2:21",
      "tipo": "video",
      "youtubeId": "SF5isp74SiM",
      "playlistId": "",
      "url": "https://www.youtube.com/watch?v=SF5isp74SiM",
      "temaArte": "combinatoria",
      "resumo": "Demonstração sem palavras mostrando como enxergar somas numéricas como áreas geométricas — uma das armas favoritas da OBMEP.",
      "topicos": [
        "Prova visual",
        "Somas",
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
