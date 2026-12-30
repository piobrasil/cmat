/* =========================================================================
   CMAT — Dados da Aula Inaugural 2027 (Multi-Série: 7º, 8º e 9º Anos)
   Base: aula-inaug-1-Sem-6EF+GINCA.pptx • Adaptado ao Padrão Oficial COC 2027
   Prof. Pedro Ivo Brasil • 100% Offline
   ========================================================================= */
(function () {
  'use strict';

  var CONDUTAS_PROF_BASE = [
    { icone: '⚡', titulo: 'Disposição!', texto: 'Energia boa para começar a aula, explicar com calma e vibrar com cada avanço da turma.' },
    { icone: '🤝', titulo: 'Respeito', texto: 'Ouvir cada estudante com atenção, valorizar perguntas e tratar todo mundo com justiça.' },
    { icone: '🔥', titulo: 'Empenho', texto: 'Preparar aulas claras, recursos visuais e desafios que realmente ajudem vocês a entender.' },
    { icone: '🎯', titulo: 'Atenção', texto: 'Perceber quando alguém trava em um passo e buscar outro jeito de explicar.' },
    { icone: '🧭', titulo: 'Firmeza', texto: 'Combinados claros e constantes para proteger o foco e o ambiente de aprendizagem de todos.' },
    { icone: '⏰', titulo: 'Pontualidade', texto: 'Começar e encerrar no horário certo, respeitando cada minuto de aula e de intervalo.' }
  ];

  var CONDUTAS_ALUNOS_BASE = [
    { icone: '✨', titulo: 'Interesse', texto: 'Estar presente de verdade na aula, acompanhando exemplos, lousa e exercícios.' },
    { icone: '🔍', titulo: 'Curiosidade', texto: 'Perguntar "por quê?" sempre que algo não fizer sentido — é assim que a Matemática clica!' },
    { icone: '🛡️', titulo: 'Responsabilidade', texto: 'Você representa, além de você mesmo, sua família e todos os que acreditam e colaboram para a sua educação!' },
    { icone: '🚀', titulo: 'Proatividade', texto: 'Tentar resolver antes de pedir a resposta e correr atrás quando faltar em alguma aula.' },
    { icone: '🤲', titulo: 'Colaboração', texto: 'Ajudar colegas, trabalhar bem em dupla/grupo e contribuir para uma sala acolhedora.' },
    { icone: '💪', titulo: 'Esforço', texto: 'Persistir mesmo nos exercícios mais difíceis — errar treinando é parte do processo.' },
    { icone: '💡', titulo: 'Iniciativa', texto: 'Trazer dúvidas, levantar a mão e participar das correções e dinâmicas coletivas.' },
    { icone: '🤝', titulo: 'Respeito', texto: 'Respeitar colegas, professor e o espaço da sala para que todos consigam aprender bem.' }
  ];

  var CONTRATO_BASE = [
    'Respeitar todos os colegas e o professor;',
    'Ser respeitado por todos;',
    'Prestar atenção às aulas;',
    'Evitar falar junto com o professor;',
    'Tirar dúvidas sobre o conteúdo;',
    'Não atrapalhar a classe;',
    'Ser pontual;',
    'Trazer o material correto (livros e caderno);',
    'Manter o caderno organizado e em dia;',
    'Respeitar os horários de intervalo e aula;',
    'Evitar sair durante a aula;',
    'Realizar e entregar as tarefas solicitadas em dia.'
  ];

  function criarPistasProfessor(metaTexto) {
    return [
      {
        id: 'nome',
        icone: '👨‍🏫',
        titulo: 'Meu Nome',
        frente: 'Prof. Pedro Ivo Brasil',
        verso: 'Professor de Matemática do Colégio São Benedito em Limeira. O nome completo? Vou guardar para a Gincana!'
      },
      {
        id: 'cidade',
        icone: '🚗',
        titulo: 'De Onde Venho',
        frente: 'Vizinho de Limeira...',
        verso: 'Moro em Rio Claro – SP e pego a estrada todo dia para estar aqui com vocês. Minha terra natal e o tempo de viagem ficam para o quiz!'
      },
      {
        id: 'hobbies',
        icone: '🎵',
        titulo: 'Fora da Sala',
        frente: 'Música & Família',
        verso: 'Além dos números, toco um instrumento musical e tenho duas cachorrinhas em casa. Será que vocês acertam na Gincana?'
      },
      {
        id: 'missao',
        icone: '🚀',
        titulo: 'Minha Meta em 2027',
        frente: 'Aprender com Leveza',
        verso: metaTexto
      }
    ];
  }

  function criarPerguntasRoleta(serieNome) {
    return [
      'Qual é o seu nome e o que você mais gosta de fazer no tempo livre?',
      'Você é aluno(a) novo(a) ou já estava no CSB? Como está a expectativa para o ' + serieNome + '?',
      'Qual jogo, série, anime ou música você recomenda para a turma?',
      'Se pudesse viajar hoje para qualquer lugar do mundo, para onde iria?',
      'Qual foi a coisa mais legal que você fez nestas férias?',
      'Você pratica algum esporte ou toca algum instrumento?',
      'O que você acha mais fácil e o que acha mais desafiador em Matemática?',
      'Qual profissão ou sonho você já imagina para o futuro?'
    ];
  }

  /* Banco base das 50 questões (ajustado para 2027, #16 nativa, #18 GPS, #37 com fotos!) */
  var GINCANA_BASE = [
    { n: 1, cat: 'Matemática', q: 'Se eu tenho 3 notas de R$ 5,00 e 4 moedas de R$ 0,50, quanto dinheiro eu tenho?', ops: ['R$ 15,50', 'R$ 19,00', 'R$ 15,00', 'R$ 17,00'], correta: 3, nota: '3 × 5 = 15 e 4 × 0,50 = 2 → R$ 17,00.' },
    { n: 2, cat: 'Matemática', q: 'Se uma torneira despeja 15 litros de água por minuto, quantos litros ela despejará em 2 horas?', ops: ['30 litros', '1.800 litros', '900 litros', '150 litros'], correta: 1, nota: '2 horas = 120 min → 15 × 120 = 1.800 litros.' },
    { n: 3, cat: 'Lógica', q: 'Qual é o dobro de 15 mais 10?', ops: ['50', '40', '35', '25'], correta: 1, nota: 'Dobro de 15 = 30; 30 + 10 = 40.' },
    { n: 4, cat: 'Prof. Pedro', q: 'O professor Pedro Ivo mora em Rio Claro, mas em qual capital do Nordeste ele nasceu?', ops: ['Salvador – BA', 'Recife – PE', 'Fortaleza – CE', 'São Luís – MA'], correta: 1, nota: 'O Prof. Pedro Ivo nasceu em Recife, Pernambuco!' },
    { n: 5, cat: 'Matemática', q: 'A soma de dois ângulos suplementares é sempre:', ops: ['90°', '180°', '360°', 'Depende dos ângulos'], correta: 1, nota: 'Suplementares somam 180° (ângulo raso). Complementares somam 90°!' },
    { n: 6, cat: 'Gerais', q: 'Qual é a capital do Espírito Santo?', ops: ['Florianópolis', 'Curitiba', 'Vitória', 'Salvador'], correta: 2, nota: 'Vitória é a capital capixaba.' },
    { n: 7, cat: 'Gerais', q: 'Qual é o nome do serviço de streaming de filmes e séries mais popular, conhecido por sua cor vermelha?', ops: ['Amazon Prime Video', 'Netflix', 'Disney+', 'HBO Max'], correta: 1, nota: 'Netflix!' },
    { n: 8, cat: 'Gerais', q: 'Em qual esporte o Brasil é o maior campeão mundial de seleções masculinas?', ops: ['Basquete', 'Vôlei', 'Futebol', 'Fórmula 1'], correta: 2, nota: 'Pentacampeão mundial no futebol masculino.' },
    { n: 9, cat: 'Gerais', q: 'Qual é o nome da principal moeda virtual (criptomoeda) do mundo?', ops: ['Ethereum', 'Dogecoin', 'Real Digital (Drex)', 'Bitcoin'], correta: 3, nota: 'Bitcoin.' },
    { n: 10, cat: 'Gerais', q: 'A Estátua da Liberdade, um famoso monumento, está localizada em qual cidade?', ops: ['Orlando', 'Nova Iorque', 'Londres', 'Roma'], correta: 1, nota: 'Nova Iorque, nos Estados Unidos.' },
    { n: 11, cat: 'Matemática', q: 'Um produto que custava R$ 80,00 teve um aumento de 15%. Qual o novo preço?', ops: ['R$ 95,00', 'R$ 92,00', 'R$ 81,50', 'R$ 68,00'], correta: 1, nota: '10% de 80 = 8; 5% = 4 → 15% = 12 → 80 + 12 = R$ 92,00.' },
    { n: 12, cat: 'Gerais', q: 'Qual empresa de tecnologia fabrica o iPhone?', ops: ['Samsung', 'Google', 'Microsoft', 'Apple'], correta: 3, nota: 'Apple.' },
    { n: 13, cat: 'Gerais', q: 'Qual destes países NÃO faz fronteira com o Brasil?', ops: ['Argentina', 'Colômbia', 'Chile', 'Uruguai'], correta: 2, nota: 'Na América do Sul, apenas Chile e Equador não fazem fronteira com o Brasil.' },
    { n: 14, cat: 'Gerais', q: 'Quem é o jogador de futebol com mais prêmios "Bola de Ouro" na história?', ops: ['Lionel Messi', 'Neymar Jr.', 'Pelé', 'Cristiano Ronaldo'], correta: 0, nota: 'Lionel Messi (8 vezes!).' },
    { n: 15, cat: 'Matemática', q: 'Se um quadrado tem lado de 5 cm, qual é a sua área?', ops: ['20 cm²', '10 cm²', '5 cm²', '25 cm²'], correta: 3, nota: 'Área do quadrado = lado × lado = 5 × 5 = 25 cm². (20 cm seria o perímetro!)' },
    { n: 16, cat: 'Matemática', q: 'Se x + 15 = 35, qual é o valor de x?', qHtml: 'Se <span class="ginca-eq"><i>x</i> + 15 = 35</span>, qual é o valor de <span class="ginca-eq"><i>x</i></span>?', ops: ['50', '15', '35', '20'], correta: 3, nota: 'x = 35 − 15 = 20. (Um gostinho de equações que vamos ver no 7º Ano!)' },
    { n: 17, cat: 'Matemática', q: 'Um relógio marca 3 horas. Qual é o tipo de ângulo formado pelos ponteiros das horas e dos minutos?', ops: ['Agudo', 'Raso', 'Obtuso', 'Reto'], correta: 3, nota: 'Exatamente 90° → ângulo reto!' },
    { n: 18, cat: 'Gerais', q: 'O que significa a sigla "GPS", muito usada em mapas e celulares?', ops: ['Guia Postal Seguro', 'Sistema de Posicionamento Global', 'Gerenciador de Pontos de Satélite', 'Gráfico de Percurso Simples'], correta: 1, nota: 'Global Positioning System — Sistema de Posicionamento Global, guiado por satélites!' },
    { n: 19, cat: 'Limeira & CSB', q: 'Qual é o endereço do Colégio São Benedito em Limeira?', ops: ['Rua Vereador Lázaro da Costa Tank, 37', 'Rua Doutor Trajano de Barros Camargo, 1800', 'Avenida Saudades, 123', 'Largo São Benedito, 59'], correta: 0, nota: 'Rua Vereador Lázaro da Costa Tank, 37!' },
    { n: 20, cat: 'Prof. Pedro', q: 'Qual é o nome completo e correto do professor?', ops: ['Pedro Ivo de Oliveira Brasil', 'Pedro Ivo de Melo Brasil', 'Pedro Ivo de Souza Brasil', 'Pedro Ivo de Almeida Brasil'], correta: 0, nota: 'Pedro Ivo de Oliveira Brasil!' },
    { n: 21, cat: 'Matemática', q: 'Qual é o resultado de 1 − 0,25?', ops: ['1,25', '0,24', '0,50', '0,75'], correta: 3, nota: '1,00 − 0,25 = 0,75 (três quartos!).' },
    { n: 22, cat: 'Limeira & CSB', q: 'A cidade de Limeira situa-se em qual região do Brasil?', ops: ['SE', 'SD', 'S', 'NE'], correta: 0, nota: 'Região Sudeste (sigla SE)!' },
    { n: 23, cat: 'Lógica', q: 'A soma das idades de um pai e um filho é 50 anos. O pai tem 30 anos a mais que o filho. Qual a idade do filho?', ops: ['20 anos', '15 anos', '10 anos', '5 anos'], correta: 2, nota: '10 anos! (E o pai tem 40 anos: 40 + 10 = 50 e 40 − 10 = 30!)' },
    { n: 24, cat: 'Matemática', q: 'Em um mapa, a distância entre duas cidades é de 5 cm. Sabendo que a escala é 1 : 1.000.000, qual é a distância real em quilômetros?', ops: ['5 km', '500 km', '50 km', '5.000 km'], correta: 2, nota: '5 × 1.000.000 cm = 5.000.000 cm = 50.000 m = 50 km.' },
    { n: 25, cat: 'Matemática', q: 'Em uma caixa há 5 bolas vermelhas e 3 bolas azuis. Qual é a probabilidade de tirar uma bola azul?', ops: ['5/8', '3/5', '3/8', '8/3'], correta: 2, nota: '3 favoráveis em 8 no total → 3/8.' },
    { n: 26, cat: 'Matemática', q: 'Se uma pizza foi dividida em 8 fatias iguais e você comeu 5, que fração da pizza você comeu?', ops: ['1/3', '3/8', '8/3', '5/8'], correta: 3, nota: '5 de 8 fatias = 5/8.' },
    { n: 27, cat: 'Prof. Pedro', q: 'Além de ser professor de Matemática, qual instrumento musical o professor Pedro Ivo toca?', ops: ['Piano', 'Bateria', 'Violão', 'Saxofone'], correta: 2, nota: 'Violão!' },
    { n: 28, cat: 'Matemática', q: 'Qual é o sucessor do número 999?', ops: ['998', '1.000', '100', '9.990'], correta: 1, nota: '999 + 1 = 1.000!' },
    { n: 29, cat: 'Gerais', q: 'Quantos estados o Brasil possui, além do Distrito Federal?', ops: ['25 estados', '27 estados', '26 estados', '24 estados'], correta: 2, nota: '26 estados + 1 Distrito Federal = 27 unidades federativas.' },
    { n: 30, cat: 'Gerais', q: 'Em qual jogo os jogadores constroem basicamente qualquer coisa usando blocos?', ops: ['Fortnite', 'Minecraft', 'Roblox', 'Free Fire'], correta: 1, nota: 'Minecraft — pura geometria em blocos!' },
    { n: 31, cat: 'Gerais', q: 'Qual é o nome do principal campeonato de futebol do Brasil?', ops: ['Copa do Brasil', 'Libertadores da América', 'Campeonato Brasileiro (Brasileirão)', 'Campeonato Paulista (Paulistão)'], correta: 2, nota: 'Campeonato Brasileiro (Brasileirão).' },
    { n: 32, cat: 'Matemática', q: 'Qual é a média aritmética simples entre os números 10, 20 e 45?', ops: ['75', '30', '25', '15'], correta: 2, nota: '(10 + 20 + 45) ÷ 3 = 75 ÷ 3 = 25.' },
    { n: 33, cat: 'Matemática', q: 'Qual dos números abaixo é um número primo?', ops: ['9', '15', '7', '4'], correta: 2, nota: '7 só é divisível por 1 e por ele mesmo.' },
    { n: 34, cat: 'Matemática', q: 'Uma loja oferece um desconto de 20% em um item. Se um cliente paga R$ 120,00 com o desconto, qual era o preço original?', ops: ['R$ 144,00', 'R$ 100,00', 'R$ 96,00', 'R$ 150,00'], correta: 3, nota: 'R$ 120 corresponde a 80% do preço. 120 ÷ 0,8 = R$ 150,00!' },
    { n: 35, cat: 'Matemática', q: 'Qual é o resultado da operação 10 + 50 × 2?', ops: ['62', '120', '110', '60'], correta: 2, nota: 'Primeiro multiplicação: 50 × 2 = 100; depois 10 + 100 = 110!' },
    { n: 36, cat: 'Gerais', q: 'Onde fica a famosa Torre de Pisa?', ops: ['Na Espanha', 'Na França', 'Na Grécia', 'Na Itália'], correta: 3, nota: 'Itália — famosa pela sua inclinação!' },
    {
      n: 37, cat: 'Prof. Pedro',
      q: 'O professor Pedro Ivo tem duas cachorrinhas de estimação. Qual é a raça e o nome delas?',
      ops: ['Shih-tzu, chamadas Penélope e Celeste', 'Poodle, chamadas Laika e Belinha', 'Vira-lata, chamadas Estrela e Lua', 'Shih-tzu, chamadas Nina e Mel'],
      correta: 0,
      nota: 'As duas Shih-tzu mais fofas: Penélope e Celeste!',
      imagensResposta: [
        { src: '../assets/img/aula-inaugural/penelope-celeste-1.jpg', alt: 'Shih-tzu Penélope' },
        { src: '../assets/img/aula-inaugural/penelope-celeste-2.jpg', alt: 'Shih-tzu Celeste' }
      ]
    },
    { n: 38, cat: 'Matemática', q: 'Quanto é 25% de 200?', ops: ['25', '75', '100', '50'], correta: 3, nota: '25% é um quarto → 200 ÷ 4 = 50.' },
    { n: 39, cat: 'Prof. Pedro', q: 'O professor mora em Rio Claro – SP, vizinha de Limeira. Quanto tempo ele leva para chegar de casa até a escola normalmente?', ops: ['20 minutos', '1 hora e 30 minutos', '45 minutos', '2 horas'], correta: 2, nota: 'Cerca de 45 minutos!' },
    { n: 40, cat: 'Limeira & CSB', q: 'Quem é o atual prefeito de Limeira (gestão iniciada em 2025)?', ops: ['Mario Botion', 'Murilo Félix', 'Silvio Félix', 'Bettina Neves'], correta: 1, nota: 'Murilo Félix!' },
    { n: 41, cat: 'Gerais', q: 'Os Jogos Olímpicos acontecem a cada quantos anos?', ops: ['2 anos', '4 anos', '5 anos', '6 anos'], correta: 1, nota: 'A cada 4 anos!' },
    { n: 42, cat: 'Matemática', q: 'Um terreno retangular mede 12 metros de largura por 25 metros de comprimento. Qual é o perímetro desse terreno?', ops: ['37 metros', '300 metros', '74 metros', '50 metros'], correta: 2, nota: 'Perímetro = 2 × (12 + 25) = 2 × 37 = 74 metros. (300 m² seria a área!)' },
    { n: 43, cat: 'Gerais', q: 'Qual oceano banha a costa do Brasil?', ops: ['Oceano Pacífico', 'Oceano Atlântico', 'Oceano Índico', 'Oceano Ártico'], correta: 1, nota: 'Oceano Atlântico.' },
    { n: 44, cat: 'Matemática', q: 'Qual figura geométrica tem 3 lados?', ops: ['Quadrado', 'Círculo', 'Pentágono', 'Triângulo'], correta: 3, nota: 'Triângulo — e no 7º Ano vamos estudá-los a fundo no Livro 5!' },
    { n: 45, cat: 'Matemática', q: 'Um sorvete custa R$ 3,50. Se você pagar com uma nota de R$ 10,00, quanto receberá de troco?', ops: ['R$ 7,50', 'R$ 5,50', 'R$ 6,50', 'R$ 7,00'], correta: 2, nota: '10,00 − 3,50 = R$ 6,50.' },
    { n: 46, cat: 'Matemática', q: 'Resolva a expressão: (5 + 3) × 2 − 10 ÷ 5.', ops: ['1', '10', '14', '12'], correta: 2, nota: '(8) × 2 − 2 = 16 − 2 = 14.' },
    { n: 47, cat: 'Gerais', q: 'Qual destas redes sociais é mais focada em vídeos curtos e virais?', ops: ['Facebook', 'LinkedIn', 'TikTok', 'Twitter (X)'], correta: 2, nota: 'TikTok.' },
    { n: 48, cat: 'Limeira & CSB', q: 'Em que data se comemora o dia de São Benedito, o padroeiro do colégio?', ops: ['15 de setembro', '25 de dezembro', '12 de outubro', '05 de outubro'], correta: 3, nota: '05 de outubro! (15 de setembro é o aniversário de Limeira!)' },
    { n: 49, cat: 'Matemática', q: 'Um termômetro marcava 4 °C e caiu 7 °C durante a madrugada. Que temperatura passou a marcar?', ops: ['3 °C', '11 °C', '−3 °C', '−11 °C'], correta: 2, nota: '4 − 7 = −3 °C! Spoiler do Capítulo 1 do nosso Livro 1 de 2027!' },
    { n: 50, cat: 'Limeira & CSB', q: 'Quando é o aniversário da cidade de Limeira?', ops: ['27 de março', '18 de abril', '15 de setembro', '02 de novembro'], correta: 2, nota: '15 de setembro!' }
  ];

  function montarGincana(ajustes) {
    return GINCANA_BASE.map(function (q) {
      if (ajustes && ajustes[q.n]) return ajustes[q.n];
      return q;
    });
  }

  var DADOS_POR_SERIE = {
    '7ano': {
      serieId: '7ano',
      serieLabel: '7º Ano',
      ano: '2027',
      corTema: '#7c3aed',
      favicon: '../favicon-7ano.svg?v=2',
      portalUrl: '../7ano/index.html',
      guiaUrl: 'pitch-primeiros-passos.html?serie=7ano',
      colecao: 'Coleção Infinito 2027 (COC)',
      materialSub: 'Em 2027, o 7º Ano estreia uma organização por <strong>Eixos Temáticos</strong>, separando claramente Matemática e Geometria.',
      notaMaterial: '<strong>Nossa meta:</strong> <strong>5 módulos de Matemática + 1 módulo de Geometria</strong> por semana (6 módulos/semana).',
      cronoSub: 'Clique em cada livro para explorar os capítulos de <strong>Matemática</strong> e <strong>Geometria</strong> — e espiar a fase correspondente de <em>Sinal Fantasma</em>!',
      cronoTitulo: 'Jornada pelos <span class="ai-destaque">6 Livros</span> &amp; Eixos',
      divisaoUnificada: false,
      turmas: ['7º 1', '7º 2'],
      horarioResumoPadrao: 'Meta semanal: 5 módulos de Matemática + 1 de Geometria = 6 módulos/semana',
      resumoMaterial: {
        cards: [
          { n: 6, l: 'Livros / Eixos', s: 'Coleção Infinito 2027', d: true },
          { n: 2, l: 'Componentes', s: 'Matemática + Geometria', d: false },
          { n: 27, l: 'Capítulos no Ano', s: '20 MAT + 7 GEO', d: false },
          { n: 180, l: 'Módulos Totais', s: '150 MAT + 30 GEO', d: false }
        ]
      },
      campanha: {
        nome: 'Sinal Fantasma',
        url: '../7ano/sinal-fantasma.html',
        mapaImg: '../assets/img/jogo-7ano/mapa-sinal-fantasma.jpg',
        capaFundoFim: '../assets/img/jogo-7ano/cenario-fase-06-restaurado.jpg'
      },
      pistasProfessor: criarPistasProfessor('Que ninguém saia da aula com vergonha de perguntar. Erro faz parte do caminho — aqui a gente transforma dúvida em conquista!'),
      perguntasRoleta: criarPerguntasRoleta('7º Ano'),
      livros: [
        {
          numero: 1, eixo: 'O ser humano e o mundo', fase: 'Fase 1 — Parque do Zero Absoluto', vilao: 'Barão do Zero Absoluto',
          vilaoImg: '../assets/img/jogo-7ano/vilao-barao-zero.png',
          cenarioAntes: '../assets/img/jogo-7ano/cenario-fase-01-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-7ano/cenario-fase-01-restaurado.jpg',
          mat: [
            { cap: 'Cap. 1', mod: 'Mód. 1–5', titulo: 'Números inteiros' },
            { cap: 'Cap. 2', mod: 'Mód. 6–10', titulo: 'Operações com números inteiros (I)' },
            { cap: 'Cap. 3', mod: 'Mód. 11–15', titulo: 'Operações com números inteiros (II)' },
            { cap: 'Cap. 4', mod: 'Mód. 16–20', titulo: 'Expressões, múltiplos e divisores' },
            { cap: 'Cap. 5', mod: 'Mód. 21–25', titulo: 'MMC e MDC' }
          ],
          geo: [{ cap: 'Cap. 1', mod: 'Mód. 1–5', titulo: 'Simetria e movimento' }]
        },
        {
          numero: 2, eixo: 'Diversidade em foco', fase: 'Fase 2 — Galeria dos Espelhos Giratórios', vilao: 'Ilusionista dos Espelhos',
          vilaoImg: '../assets/img/jogo-7ano/vilao-ilusionista.png',
          cenarioAntes: '../assets/img/jogo-7ano/cenario-fase-02-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-7ano/cenario-fase-02-restaurado.jpg',
          mat: [
            { cap: 'Cap. 6', mod: 'Mód. 26–30', titulo: 'Números racionais (I)' },
            { cap: 'Cap. 7', mod: 'Mód. 31–35', titulo: 'Números racionais (II)' },
            { cap: 'Cap. 8', mod: 'Mód. 36–40', titulo: 'Números racionais (III)' },
            { cap: 'Cap. 9', mod: 'Mód. 41–45', titulo: 'Números racionais (IV)' }
          ],
          geo: [{ cap: 'Cap. 2', mod: 'Mód. 6–9', titulo: 'Simetria e transformações' }]
        },
        {
          numero: 3, eixo: 'Mundos conectados', fase: 'Fase 3 — Torre dos Feixes Tortos', vilao: 'Mestre dos Feixes Tortos',
          vilaoImg: '../assets/img/jogo-7ano/vilao-mestre-feixes.png',
          cenarioAntes: '../assets/img/jogo-7ano/cenario-fase-03-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-7ano/cenario-fase-03-restaurado.jpg',
          mat: [
            { cap: 'Cap. 10', mod: 'Mód. 46–55', titulo: 'Operações com números decimais' },
            { cap: 'Cap. 11', mod: 'Mód. 56–64', titulo: 'Dos decimais à linguagem algébrica' }
          ],
          geo: [{ cap: 'Cap. 3', mod: 'Mód. 10–13', titulo: 'Ângulos: construções' }]
        },
        {
          numero: 4, eixo: 'Construções e expansões', fase: 'Fase 4 — Oficina da Balança', vilao: 'Mestre das Balanças',
          vilaoImg: '../assets/img/jogo-7ano/vilao-mestre-balancas.png',
          cenarioAntes: '../assets/img/jogo-7ano/cenario-fase-04-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-7ano/cenario-fase-04-restaurado.jpg',
          mat: [
            { cap: 'Cap. 12', mod: 'Mód. 65–75', titulo: 'Fundamentos da Álgebra e equações do 1º grau' },
            { cap: 'Cap. 13', mod: 'Mód. 76–85', titulo: 'Sistemas de inequações do 1º grau' }
          ],
          geo: [{ cap: 'Cap. 4', mod: 'Mód. 14–17', titulo: 'Ângulos: construções e mudança de base' }]
        },
        {
          numero: 5, eixo: 'Entre redes e relações', fase: 'Fase 5 — Feira das Proporções', vilao: 'Vendedora de Milagres',
          vilaoImg: '../assets/img/jogo-7ano/vilao-vendedor-milagres.png',
          cenarioAntes: '../assets/img/jogo-7ano/cenario-fase-05-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-7ano/cenario-fase-05-restaurado.jpg',
          mat: [
            { cap: 'Cap. 14', mod: 'Mód. 86–95', titulo: 'Estudo das razões e a porcentagem' },
            { cap: 'Cap. 15', mod: 'Mód. 96–105', titulo: 'Proporções e números proporcionais' },
            { cap: 'Cap. 16', mod: 'Mód. 106–115', titulo: 'Relações entre grandezas e regras de três' },
            { cap: 'Cap. 17', mod: 'Mód. 116–120', titulo: 'Porcentagem e juros simples' },
            { cap: 'Cap. 18', mod: 'Mód. 121–125', titulo: 'Medidas: perímetro, área, volume e capacidade' }
          ],
          geo: [
            { cap: 'Cap. 5', mod: 'Mód. 18–19', titulo: 'Operações com ângulos e medidas de tempo' },
            { cap: 'Cap. 6', mod: 'Mód. 22–24', titulo: 'Triângulos' }
          ]
        },
        {
          numero: 6, eixo: 'Cenários de transformação', fase: 'Fase 6 — Observatório Central', vilao: 'Arquiteto do Sinal',
          vilaoImg: '../assets/img/jogo-7ano/vilao-arquiteto-sinal.png',
          cenarioAntes: '../assets/img/jogo-7ano/cenario-fase-06-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-7ano/cenario-fase-06-restaurado.jpg',
          mat: [
            { cap: 'Cap. 18', mod: 'Mód. 126–130', titulo: 'Medidas: perímetro, área, volume e capacidade (cont.)' },
            { cap: 'Cap. 19', mod: 'Mód. 131–140', titulo: 'Probabilidade e Estatística' },
            { cap: 'Cap. 20', mod: 'Mód. 141–150', titulo: 'Análise gráfica e medidas estatísticas' }
          ],
          geo: [{ cap: 'Cap. 7', mod: 'Mód. 25–30', titulo: 'Quadriláteros, polígonos e circunferências' }]
        }
      ],
      condutasProfessor: CONDUTAS_PROF_BASE,
      condutasEstudantes: CONDUTAS_ALUNOS_BASE,
      contratoBase: CONTRATO_BASE,
      gincana: GINCANA_BASE
    },

    '8ano': {
      serieId: '8ano',
      serieLabel: '8º Ano',
      ano: '2027',
      corTema: '#059669',
      favicon: '../favicon-8ano.svg?v=2',
      portalUrl: '../8ano/index.html',
      guiaUrl: 'pitch-primeiros-passos.html?serie=8ano',
      colecao: 'Sistema COC 2027 • Matemática Unificada',
      materialSub: 'No 8º Ano trabalhamos com <strong>9 Livros</strong> organizados em <strong>12 Grupos</strong>, <strong>22 capítulos</strong> e <strong>180 módulos</strong> no ano.',
      notaMaterial: '<strong>Nossa meta:</strong> ritmo firme de <strong>5 a 6 módulos por semana</strong> — combinando Álgebra, Geometria e Estatística em cada livro!',
      cronoSub: 'Clique em cada livro para explorar os capítulos e grupos — e espiar a fase correspondente da campanha <em>Vila Brisa</em>!',
      cronoTitulo: 'Jornada pelos <span class="ai-destaque">9 Livros</span> &amp; 12 Grupos',
      divisaoUnificada: true,
      turmas: ['8º 1', '8º 2'],
      horarioResumoPadrao: 'Meta semanal: 5 a 6 módulos por semana (Matemática Unificada)',
      resumoMaterial: {
        cards: [
          { n: 9, l: 'Livros no Ano', s: 'Sistema COC 2027', d: true },
          { n: 12, l: 'Grupos', s: 'Matemática Unificada', d: false },
          { n: 22, l: 'Capítulos', s: 'Álgebra, Geo e Estatística', d: false },
          { n: 180, l: 'Módulos Totais', s: '5 a 6 mód./semana', d: false }
        ]
      },
      campanha: {
        nome: 'Vila Brisa',
        url: '../8ano/vila-brisa.html',
        mapaImg: '../assets/img/jogo-8ano/mapa-vila-brisa.jpg',
        capaFundoFim: '../assets/img/jogo-8ano/cenario-fase-12-restaurado.jpg'
      },
      pistasProfessor: criarPistasProfessor('Subir um degrau na Álgebra e na Geometria sem perder a leveza. Perguntar na hora certa vale mais do que decorar fórmula!'),
      perguntasRoleta: criarPerguntasRoleta('8º Ano'),
      livros: [
        {
          numero: 1, eixo: 'Grupo 1', fase: 'Fase 1 — Beco do Sinal Fraco', vilao: 'Seu Severino • Fiscal do Silêncio',
          vilaoImg: '../assets/img/jogo-8ano/vilao-severino.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-01-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-01-restaurado.jpg',
          mat: [
            { cap: 'Cap. 1', mod: 'Mód. 1–2', titulo: 'Elementos da Geometria' },
            { cap: 'Cap. 2', mod: 'Mód. 3–7', titulo: 'Números racionais' },
            { cap: 'Cap. 3', mod: 'Mód. 8–15', titulo: 'Números irracionais' },
            { cap: 'Cap. 4', mod: 'Mód. 16–18', titulo: 'Números reais' }
          ],
          geo: []
        },
        {
          numero: 2, eixo: 'Grupo 2', fase: 'Fase 2 — QG da Praça Central', vilao: 'Dona Clotilde • Inspetora das Medidas',
          vilaoImg: '../assets/img/jogo-8ano/vilao-clotilde.jpg',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-02.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-02-restaurado.jpg',
          mat: [
            { cap: 'Cap. 5', mod: 'Mód. 19–22', titulo: 'Uso de variáveis na Geometria' },
            { cap: 'Cap. 6', mod: 'Mód. 23–36', titulo: 'Operações com polinômios' }
          ],
          geo: []
        },
        {
          numero: 3, eixo: 'Grupo 3', fase: 'Fase 3 — Torre do Relógio', vilao: 'Sargento Pontual',
          vilaoImg: '../assets/img/jogo-8ano/vilao-pontual.jpg',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-03.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-03-restaurado.jpg',
          mat: [
            { cap: 'Cap. 7', mod: 'Mód. 37–45', titulo: 'Ângulos – De construções a propriedades' },
            { cap: 'Cap. 8', mod: 'Mód. 46–54', titulo: 'Triângulos' }
          ],
          geo: []
        },
        {
          numero: 4, eixo: 'Grupo 4', fase: 'Fase 4 — Praça dos Azulejos', vilao: 'Arquiteta Valéria',
          vilaoImg: '../assets/img/jogo-8ano/vilao-valeria.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-04-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-04-restaurado.jpg',
          mat: [
            { cap: 'Cap. 9', mod: 'Mód. 55–60', titulo: 'Generalizações' },
            { cap: 'Cap. 10', mod: 'Mód. 61–67', titulo: 'Polígonos' },
            { cap: 'Cap. 11', mod: 'Mód. 68–72', titulo: 'Produtos notáveis' }
          ],
          geo: []
        },
        {
          numero: 5, eixo: 'Grupos 5 e 6', fase: 'Fases 5 e 6 — Fliperama & Pista de Skate', vilao: 'Técnico Trava-Tudo & Eng. Plumo',
          vilaoImg: '../assets/img/jogo-8ano/vilao-travatudo.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-05-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-05-restaurado.jpg',
          mat: [
            { cap: 'Cap. 12', mod: 'Mód. 73–83', titulo: 'Fatoração' },
            { cap: 'Cap. 13', mod: 'Mód. 84–90', titulo: 'Operações com frações algébricas' },
            { cap: 'Cap. 14', mod: 'Mód. 91–102', titulo: 'Quadriláteros' }
          ],
          geo: []
        },
        {
          numero: 6, eixo: 'Grupo 7', fase: 'Fase 7 — Ponte do Cruzamento', vilao: 'Controladora Lúcia',
          vilaoImg: '../assets/img/jogo-8ano/vilao-lucia.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-07-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-07-restaurado.jpg',
          mat: [
            { cap: 'Cap. 15', mod: 'Mód. 103–106', titulo: 'Equações fracionárias' },
            { cap: 'Cap. 16', mod: 'Mód. 107–120', titulo: 'Sistemas de equações' }
          ],
          geo: []
        },
        {
          numero: 7, eixo: 'Grupos 8 e 9', fase: 'Fases 8 e 9 — Casa dos Espelhos & Palco', vilao: 'Ilusionista Espelho & Distorção',
          vilaoImg: '../assets/img/jogo-8ano/vilao-espelho.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-08-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-08-restaurado.jpg',
          mat: [
            { cap: 'Cap. 17', mod: 'Mód. 121–126', titulo: 'Congruência de triângulos' },
            { cap: 'Cap. 18', mod: 'Mód. 127–132', titulo: 'Pontos notáveis de triângulos' },
            { cap: 'Cap. 19', mod: 'Mód. 133–144', titulo: 'Noções de Estatística' }
          ],
          geo: []
        },
        {
          numero: 8, eixo: 'Grupos 10 e 11', fase: 'Fases 10 e 11 — Feira do Píer & Orla', vilao: 'Fiscal Cota-Zero & Órbita',
          vilaoImg: '../assets/img/jogo-8ano/vilao-cotazero.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-10-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-10-restaurado.jpg',
          mat: [
            { cap: 'Cap. 20', mod: 'Mód. 145–156', titulo: 'Inequações do 1º grau' },
            { cap: 'Cap. 21', mod: 'Mód. 157–168', titulo: 'Circunferência, círculo e seus elementos' }
          ],
          geo: []
        },
        {
          numero: 9, eixo: 'Grupo 12', fase: 'Fase 12 — Torre Cinza-Chumbo (Final)', vilao: 'Mr. PIB',
          vilaoImg: '../assets/img/jogo-8ano/mr-pib-confiante.png',
          cenarioAntes: '../assets/img/jogo-8ano/cenario-fase-12-interditado.jpg',
          cenarioDepois: '../assets/img/jogo-8ano/cenario-fase-12-restaurado.jpg',
          mat: [
            { cap: 'Cap. 22', mod: 'Mód. 169–180', titulo: 'Contagem e probabilidade' }
          ],
          geo: []
        }
      ],
      condutasProfessor: CONDUTAS_PROF_BASE,
      condutasEstudantes: CONDUTAS_ALUNOS_BASE,
      contratoBase: CONTRATO_BASE,
      gincana: montarGincana({
        16: { n: 16, cat: 'Matemática', q: 'Se 2x − 6 = 14, qual é o valor de x?', qHtml: 'Se <span class="ginca-eq">2<i>x</i> − 6 = 14</span>, qual é o valor de <span class="ginca-eq"><i>x</i></span>?', ops: ['4', '7', '12', '10'], correta: 3, nota: '2x = 14 + 6 = 20 → x = 10!' },
        44: { n: 44, cat: 'Matemática', q: 'Qual é a soma dos ângulos internos de qualquer triângulo?', ops: ['90°', '180°', '270°', '360°'], correta: 1, nota: 'Sempre 180°! Vamos explorar isso a fundo no Livro 3 (Cap. 8).' },
        46: { n: 46, cat: 'Matemática', q: 'Resolva a expressão: (−3)² + √16 − 5.', qHtml: 'Resolva: <span class="ginca-eq">(−3)<sup>2</sup> + √16 − 5</span>', ops: ['−10', '4', '8', '10'], correta: 2, nota: '9 + 4 − 5 = 8!' },
        49: { n: 49, cat: 'Matemática', q: 'Qual é o resultado de −5 + 12 − 9?', qHtml: 'Qual é o resultado de <span class="ginca-eq">−5 + 12 − 9</span>?', ops: ['2', '−16', '−2', '6'], correta: 2, nota: '−5 + 12 = +7; +7 − 9 = −2!' }
      })
    },

    '9ano': {
      serieId: '9ano',
      serieLabel: '9º Ano',
      ano: '2027',
      corTema: '#2563eb',
      favicon: '../favicon.svg?v=2',
      portalUrl: '../index.html',
      guiaUrl: 'pitch-primeiros-passos.html?serie=9ano',
      colecao: 'Sistema COC 2027 • Matemática Unificada',
      materialSub: 'No 9º Ano fechamos o Ensino Fundamental com <strong>9 Livros</strong>, <strong>12 Grupos</strong>, <strong>23 capítulos</strong> e <strong>180 módulos</strong> preparando a base do Ensino Médio!',
      notaMaterial: '<strong>Nossa meta:</strong> ritmo consistente de <strong>5 a 6 módulos por semana</strong> — consolidando Álgebra, Funções, Trigonometria e Estatística.',
      cronoSub: 'Clique em cada livro para explorar os capítulos e grupos — e conhecer o setor e vilão de <em>Arquivo 9</em>!',
      cronoTitulo: 'Jornada pelos <span class="ai-destaque">9 Livros</span> &amp; 12 Grupos',
      divisaoUnificada: true,
      turmas: ['9º 1'],
      horarioResumoPadrao: 'Turma 9º 1 • Meta semanal: 5 a 6 módulos por semana',
      resumoMaterial: {
        cards: [
          { n: 9, l: 'Livros no Ano', s: 'Sistema COC 2027', d: true },
          { n: 12, l: 'Grupos', s: 'Matemática Unificada', d: false },
          { n: 23, l: 'Capítulos', s: 'Rumo ao Ensino Médio', d: false },
          { n: 180, l: 'Módulos Totais', s: '5 a 6 mód./semana', d: false }
        ]
      },
      campanha: {
        nome: 'Arquivo 9',
        url: '../9ano/arquivo-9.html',
        mapaImg: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
        capaFundoFim: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg'
      },
      pistasProfessor: criarPistasProfessor('Preparar vocês com segurança e confiança para o Ensino Médio — transformando raciocínio matemático em ferramenta de verdade!'),
      perguntasRoleta: criarPerguntasRoleta('9º Ano'),
      livros: [
        {
          numero: 1, eixo: 'Grupo 1 • Razão e proporção', fase: 'Setor 01 — Laboratório Químico', vilao: 'DILUTOR',
          vilaoImg: '../assets/img/jogo-9ano/vilao-dilutor.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [{ cap: 'Cap. 1', mod: 'Mód. 1–18', titulo: 'Razão e proporção' }],
          geo: []
        },
        {
          numero: 2, eixo: 'Grupo 2 • Ação e Reação', fase: 'Setor 02 — Subsolo dos Servidores', vilao: 'CRIPTO-R',
          vilaoImg: '../assets/img/jogo-9ano/vilao-cripto-r.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 2', mod: 'Mód. 19–23', titulo: 'Números reais e potenciação' },
            { cap: 'Cap. 3', mod: 'Mód. 24–36', titulo: 'Radiciação' }
          ],
          geo: []
        },
        {
          numero: 3, eixo: 'Grupo 3 • Oposição', fase: 'Setor 03 — Pátio das Câmeras', vilao: 'PARALAXE',
          vilaoImg: '../assets/img/jogo-9ano/vilao-paralaxe.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 4', mod: 'Mód. 37–46', titulo: 'Segmentos proporcionais' },
            { cap: 'Cap. 5', mod: 'Mód. 47–50', titulo: 'Triângulos semelhantes' },
            { cap: 'Cap. 6', mod: 'Mód. 51–54', titulo: 'Teorema de Tales' }
          ],
          geo: []
        },
        {
          numero: 4, eixo: 'Grupo 4 • Relações', fase: 'Setor 04 — Arquivo Morto Digital', vilao: 'ESPINHO',
          vilaoImg: '../assets/img/jogo-9ano/vilao-espinho.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 7', mod: 'Mód. 55–62', titulo: 'Técnicas algébricas – Produto notável' },
            { cap: 'Cap. 8', mod: 'Mód. 63–72', titulo: 'Técnicas algébricas – Fatoração' }
          ],
          geo: []
        },
        {
          numero: 5, eixo: 'Grupos 5 e 6', fase: 'Setores 05 e 06 — Torre & Terraço', vilao: 'DISCRIMINANTE & AZIMUTE',
          vilaoImg: '../assets/img/jogo-9ano/vilao-discriminante.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 9', mod: 'Mód. 73–81', titulo: 'Equação do 2º grau' },
            { cap: 'Cap. 10', mod: 'Mód. 82–90', titulo: 'Equações redutíveis ao 2º grau' },
            { cap: 'Cap. 11', mod: 'Mód. 91–95', titulo: 'Triângulo retângulo' },
            { cap: 'Cap. 12', mod: 'Mód. 96–102', titulo: 'Relações trigonométricas no triângulo retângulo' }
          ],
          geo: []
        },
        {
          numero: 6, eixo: 'Grupo 7', fase: 'Setor 07 — Simulador de Trajetórias', vilao: 'APEX',
          vilaoImg: '../assets/img/jogo-9ano/vilao-apex.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 13', mod: 'Mód. 103–109', titulo: 'Função polinomial do 1º grau' },
            { cap: 'Cap. 14', mod: 'Mód. 110–120', titulo: 'Função polinomial do 2º grau' }
          ],
          geo: []
        },
        {
          numero: 7, eixo: 'Grupos 8 e 9', fase: 'Setores 08 e 09 — Corredor & Auditório', vilao: 'CORTA-FOGO & ÓRBITA',
          vilaoImg: '../assets/img/jogo-9ano/vilao-corta-fogo.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 15', mod: 'Mód. 121–126', titulo: 'Inequações do 1º e 2º graus' },
            { cap: 'Cap. 16', mod: 'Mód. 127–132', titulo: 'Relações trigonométricas em um triângulo qualquer' },
            { cap: 'Cap. 17', mod: 'Mód. 133–144', titulo: 'Circunferência e círculo' }
          ],
          geo: []
        },
        {
          numero: 8, eixo: 'Grupos 10 e 11', fase: 'Setores 10 e 11 — Redação & Previsões', vilao: 'BALANCETE & PROBABILIS',
          vilaoImg: '../assets/img/jogo-9ano/vilao-balancete.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 18', mod: 'Mód. 145–150', titulo: 'Estatística – Tabelas e gráficos' },
            { cap: 'Cap. 19', mod: 'Mód. 151–156', titulo: 'Matemática financeira' },
            { cap: 'Cap. 20', mod: 'Mód. 157–162', titulo: 'Medidas de tendência central' },
            { cap: 'Cap. 21', mod: 'Mód. 163–168', titulo: 'Contagem e Probabilidade' }
          ],
          geo: []
        },
        {
          numero: 9, eixo: 'Grupo 12 • Amplitude', fase: 'Setor 12 — Núcleo VÉRTICE-9 (Final)', vilao: 'VÉRTICE-9',
          vilaoImg: '../assets/img/jogo-9ano/vilao-vertice-9.png',
          cenarioAntes: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          cenarioDepois: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
          mat: [
            { cap: 'Cap. 22', mod: 'Mód. 169–175', titulo: 'Área de figuras geométricas planas' },
            { cap: 'Cap. 23', mod: 'Mód. 176–180', titulo: 'Volume' }
          ],
          geo: []
        }
      ],
      condutasProfessor: CONDUTAS_PROF_BASE,
      condutasEstudantes: CONDUTAS_ALUNOS_BASE,
      contratoBase: CONTRATO_BASE,
      gincana: montarGincana({
        16: { n: 16, cat: 'Matemática', q: 'Se 3x − 5 = 16, qual é o valor de x?', qHtml: 'Se <span class="ginca-eq">3<i>x</i> − 5 = 16</span>, qual é o valor de <span class="ginca-eq"><i>x</i></span>?', ops: ['4', '6', '8', '7'], correta: 3, nota: '3x = 16 + 5 = 21 → x = 7!' },
        44: { n: 44, cat: 'Matemática', q: 'Em um triângulo retângulo de catetos 3 cm e 4 cm, quanto mede a hipotenusa?', ops: ['7 cm', '5 cm', '6 cm', '12 cm'], correta: 1, nota: 'Pitágoras: 3² + 4² = 9 + 16 = 25 → √25 = 5 cm!' },
        46: { n: 46, cat: 'Matemática', q: 'Resolva a expressão: (2³ + √25) × 2 − 6.', qHtml: 'Resolva: <span class="ginca-eq">(2<sup>3</sup> + √25) × 2 − 6</span>', ops: ['16', '24', '20', '18'], correta: 2, nota: '(8 + 5) × 2 − 6 = 26 − 6 = 20!' },
        49: { n: 49, cat: 'Matemática', q: 'Se x² = 49 e x é um número positivo, qual é o valor de x?', qHtml: 'Se <span class="ginca-eq"><i>x</i><sup>2</sup> = 49</span> e <i>x</i> &gt; 0, qual é o valor de <span class="ginca-eq"><i>x</i></span>?', ops: ['24,5', '14', '7', '9'], correta: 2, nota: '7² = 49! (No 9º Ano veremos que em ℝ há duas raízes: +7 e −7!)' }
      })
    }
  };

  window.CMAT_AULA_INAUGURAL = DADOS_POR_SERIE;
})();
