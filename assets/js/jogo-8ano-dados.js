/* =========================================================================
   CMAT 8º Ano — Vila Brisa: O Verão que Tentaram Cancelar (Dados da Campanha)
   Roteiro-Mestre Oficial • 12 Fases (Fase 1 completa e jogável)
   Direção de Arte Unificada • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NOMES_SORTEIO_M = [
    'Cauã', 'Heitor', 'Vitor', 'Gael', 'Pedro', 'Ravi', 'Bento', 'Lucas',
    'Gabriel', 'Matheus', 'Gustavo', 'Thiago', 'Rafael', 'Bruno', 'Daniel',
    'Leonardo', 'Caio', 'Enzo', 'André', 'Otávio', 'Ivo'
  ];
  var NOMES_SORTEIO_F = [
    'Duda', 'Lívia', 'Yasmin', 'Luana', 'Clarice', 'Sofia', 'Helena', 'Beatriz',
    'Camila', 'Isabela', 'Laura', 'Marina', 'Letícia', 'Amanda', 'Gabriela',
    'Nicole', 'Rebeca', 'Bianca', 'Carolina', 'Lara', 'Hellen'
  ];
  var NOMES_SORTEIO = NOMES_SORTEIO_M.concat(NOMES_SORTEIO_F);

  var PAPEIS = [
    { id: 'estrategista', nome: 'Estrategista', desc: 'Enxerga rotas e padrões geométricos antes de todo mundo.', bonus: { olho: 4, mente: 3, cintura: 2, sintonia: 3 } },
    { id: 'inventor', nome: 'Inventor(a)', desc: 'Mestre nos cálculos rápidos, fórmulas e códigos.', bonus: { olho: 3, mente: 4, cintura: 3, sintonia: 2 } },
    { id: 'destemido', nome: 'Destemido(a)', desc: 'Mantém a calma sob pressão e protege a energia da turma.', bonus: { olho: 2, mente: 3, cintura: 4, sintonia: 3 } },
    { id: 'agregador', nome: 'Agregador(a)', desc: 'Carrega o Golpe em Grupo mais rápido unindo Tainá, Breno e Malu.', bonus: { olho: 3, mente: 2, cintura: 3, sintonia: 4 } }
  ];

  var INSIGNIAS = [
    { id: 'bussola', nome: 'Bússola de Brisa', cor: '#06b6d4', icone: '🧭' },
    { id: 'prisma', nome: 'Prisma Geométrico', cor: '#8b5cf6', icone: '🔷' },
    { id: 'engrenagem', nome: 'Engrenagem Solar', cor: '#f59e0b', icone: '⚙️' },
    { id: 'raio', nome: 'Raio de Sintonia', cor: '#10b981', icone: '⚡' }
  ];

  /* Galeria de 6 protagonistas ilustrados em PNG transparente (mesmo traço da turma) */
  var PROTAGONISTAS = [
    {
      id: 'heroi-01',
      genero: 'm',
      rotulo: 'Explorador Urbano',
      img: '../assets/img/jogo-8ano/heroi-01.png',
      corFundo: '#0ea5e9',
      corDestaque: '#38bdf8'
    },
    {
      id: 'heroi-02',
      genero: 'f',
      rotulo: 'Mente Brilhante',
      img: '../assets/img/jogo-8ano/heroi-02.png',
      corFundo: '#8b5cf6',
      corDestaque: '#c084fc'
    },
    {
      id: 'heroi-03',
      genero: 'm',
      rotulo: 'Skatista da Orla',
      img: '../assets/img/jogo-8ano/heroi-03.png',
      corFundo: '#f97316',
      corDestaque: '#fb923c'
    },
    {
      id: 'heroi-04',
      genero: 'f',
      rotulo: 'Capitã da Turma',
      img: '../assets/img/jogo-8ano/heroi-04.png',
      corFundo: '#10b981',
      corDestaque: '#34d399'
    },
    {
      id: 'heroi-05',
      genero: 'm',
      rotulo: 'Gênio dos Códigos',
      img: '../assets/img/jogo-8ano/heroi-05.png',
      corFundo: '#e11d48',
      corDestaque: '#fb7185'
    },
    {
      id: 'heroi-06',
      genero: 'f',
      rotulo: 'Artista de Brisa',
      img: '../assets/img/jogo-8ano/heroi-06.png',
      corFundo: '#eab308',
      corDestaque: '#fde047'
    }
  ];

  var AMIGOS_BASE = [
    { id: 'taina', nome: 'Tainá', alt: 'Duda', papel: 'Observadora', img: '../assets/img/jogo-8ano/amigo-taina.png', cor: '#06b6d4', golpe: 'Olhar de Lince (elimina 1 alternativa errada)' },
    { id: 'breno', nome: 'Breno', alt: 'Rafa', papel: 'Improvisador', img: '../assets/img/jogo-8ano/amigo-breno.png', cor: '#f97316', golpe: 'Gambiarra Genial (causa dano extra no vilão)' },
    { id: 'malu', nome: 'Malu', alt: 'Lívia', papel: 'Coração da Turma', img: '../assets/img/jogo-8ano/amigo-malu.png', cor: '#f59e0b', golpe: 'Respiro da Turma (recupera +25 de Energia)' }
  ];

  /* Coordenadas (x%, y%) calibradas sobre os 12 marcos do novo mapa-vila-brisa.jpg */
  var REGIOES = [
    { fase: 1, nome: 'Beco do Sinal Fraco', grupo: 1, ref: 'Livro 1 • Grupo 1 • Módulos 1 a 18', x: 12, y: 61, raio: 15, jogavel: true, habilidade: 'Atalho Diagonal' },
    { fase: 2, nome: 'QG da Praça Central', grupo: 2, ref: 'Livro 2 • Grupo 2 • Módulos 19 a 36', x: 31, y: 61, raio: 14, jogavel: true, habilidade: 'Caixa Mágica' },
    { fase: 3, nome: 'Torre do Relógio', grupo: 3, ref: 'Livro 3 • Grupo 3 • Módulos 37 a 54', x: 39, y: 38, raio: 14, jogavel: true, habilidade: 'Ricochete Certeiro' },
    { fase: 4, nome: 'Praça dos Azulejos', grupo: 4, ref: 'Livro 4 • Grupo 4 • Módulos 55 a 72', x: 50, y: 50, raio: 15, jogavel: true, habilidade: 'Mosaico Relâmpago' },
    { fase: 5, nome: 'Fliperama do Seu Bento', grupo: 5, ref: 'Livro 5 • Grupo 5 • Módulos 73 a 90', x: 52, y: 23, raio: 14, jogavel: true, habilidade: 'Desmontagem Rápida' },
    { fase: 6, nome: 'Pista de Skate da Orla', grupo: 6, ref: 'Livro 5 • Grupo 6 • Módulos 91 a 102', x: 74, y: 66, raio: 16, jogavel: true, habilidade: 'Rampa Firme' },
    { fase: 7, nome: 'Ponte do Cruzamento', grupo: 7, ref: 'Livro 6 • Grupo 7 • Módulos 103 a 120', x: 69, y: 44, raio: 14, jogavel: true, habilidade: 'Rastreador de Cruzamento' },
    { fase: 8, nome: 'Casa dos Espelhos', grupo: 8, ref: 'Livro 7 • Grupo 8 • Módulos 121 a 132', x: 23, y: 14, raio: 15, jogavel: true, habilidade: 'Ponto de Equilíbrio' },
    { fase: 9, nome: 'Palco dos Boatos', grupo: 9, ref: 'Livro 7 • Grupo 9 • Módulos 133 a 144', x: 45, y: 71, raio: 14, jogavel: true, habilidade: 'Detector de Blefe' },
    { fase: 10, nome: 'Feira do Píer', grupo: 10, ref: 'Livro 8 • Grupo 10 • Módulos 145 a 156', x: 38, y: 85, raio: 15, jogavel: true, habilidade: 'Margem Segura' },
    { fase: 11, nome: 'Roda-Gigante da Orla', grupo: 11, ref: 'Livro 8 • Grupo 11 • Módulos 157 a 168', x: 92, y: 37, raio: 15, jogavel: true, habilidade: 'Visão Panorâmica' },
    { fase: 12, nome: 'Torre Cinza-Chumbo', grupo: 12, ref: 'Livro 9 • Grupo 12 • Módulos 169 a 180', x: 79, y: 15, raio: 16, jogavel: true, habilidade: 'Guardião de Vila Brisa' }
  ];

  var FASE_1 = {
    numero: 1,
    titulo: 'Fase 1 — Beco do Sinal Fraco',
    referencia: 'Livro 1 • Grupo 1 • Capítulos 1 a 4 • Módulos 1 a 18',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-01-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-01-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-01-interditado.jpg',
    vilao: {
      nome: 'Seu Severino',
      titulo: 'Fiscal do Silêncio',
      img: '../assets/img/jogo-8ano/vilao-severino.png',
      energiaMax: 100
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      {
        falante: 'breno',
        lado: 'esq',
        texto: 'Gente, socorro! Meu celular está com 2% de bateria, o sinal caiu para 1 tracinho e eu deixei meu carregador portátil cair dentro da fonte seca!'
      },
      {
        falante: 'taina',
        lado: 'esq',
        texto: 'Calma, {BRENO}. O pior nem é a bateria — olha quem acabou de cercar a fonte com cones cinza, capa dramática, prancheta e aquele apito insuportável...'
      },
      {
        falante: 'vilao',
        lado: 'dir',
        texto: 'PRIIIIII! São 18 horas em ponto! Por ordem da Corporação Cinza-Chumbo, esta pracinha está INTERDITADA! Silêncio absoluto e zero diversão!'
      },
      {
        falante: 'malu',
        lado: 'esq',
        texto: 'Ele trancou os portões das duas vielas! {HERO}, se a gente contornar os dois lados da praça (30 m + 40 m) ele vai alcançar a gente antes da saída.'
      },
      {
        falante: 'taina',
        lado: 'esq',
        texto: 'Então vamos cortar caminho pela diagonal da praça e checar a rotatória do carrinho dele! {HERO}, ajusta a trena agora!'
      }
    ],
    duelo: [
      {
        tema: 'Fração Geratriz (Cap. 2)',
        falaVilao: '“Acham que passam pelo cadeado do portão? Decodifiquem a dízima 0,777... em fração geratriz!”',
        enunciado: 'Qual é a fração geratriz irredutível da dízima periódica simples <strong>0,777...</strong>?',
        opcoes: ['7/9', '7/10', '7/90', '7/99'],
        correta: 0,
        dica: 'Dízima simples com 1 algarismo no período usa um único 9 no denominador.'
      },
      {
        tema: 'Fração Geratriz Composta (Cap. 2)',
        falaVilao: '“Sorte de principiante! Quero ver decodificar 0,2333... antes do meu apito!”',
        enunciado: 'Qual é a fração geratriz irredutível da dízima composta <strong>0,2333...</strong>?',
        opcoes: ['7/30', '23/90', '23/99', '21/99'],
        correta: 0,
        dica: 'Pela regra prática: (23 − 2) / 90 = 21/90. Simplifique por 3!'
      },
      {
        tema: 'Raiz Quadrada & Aproximação (Cap. 3)',
        falaVilao: '“Travei o sensor óptico com uma raiz irracional! Onde fica √20 na reta?”',
        enunciado: 'Qual é a melhor aproximação de <strong>√20</strong> com uma casa decimal?',
        opcoes: ['4,5', '4,1', '4,9', '5,2'],
        correta: 0,
        dica: '4,4² = 19,36 e 4,5² = 20,25 (mais próximo de 20).'
      },
      {
        tema: 'Potenciação (Cap. 4)',
        falaVilao: '“Vou inverter a polaridade do portão com expoente negativo!”',
        enunciado: 'Qual é o valor exato de <strong>2<sup>−3</sup> + 9<sup>1/2</sup></strong>?',
        opcoes: ['3,125 (ou 25/8)', '−5', '2,5', '1/8 + 4,5'],
        correta: 0,
        dica: '2⁻³ = 1/8 = 0,125 e 9^(1/2) = √9 = 3.'
      },
      {
        tema: 'Notação Científica (Cap. 4)',
        falaVilao: '“Último cadeado! Converta o alcance do meu apito — 0,00045 km — para notação científica!”',
        enunciado: 'Como escrevemos <strong>0,00045</strong> em notação científica?',
        opcoes: ['4,5 · 10⁻⁴', '45 · 10⁻⁵', '4,5 · 10⁴', '0,45 · 10⁻³'],
        correta: 0,
        dica: 'A mantissa precisa ficar entre 1 e 10: deslocamos 4 casas para a direita (expoente −4).'
      }
    ],
    cenasPos: [
      {
        falante: 'vilao',
        lado: 'dir',
        restaurado: true,
        texto: 'NÃO É POSSÍVEL! Os portões abriram, a fonte voltou a jorrar água e as cores da pracinha voltaram?! Meu apito até engasgou! Vou reportar isso agora mesmo!'
      },
      {
        falante: 'breno',
        lado: 'esq',
        restaurado: true,
        texto: 'ISSO! Recuperei meu carregador portátil! E olha só... caiu um cartão timbrado prateado do bolso do Seu Severino!'
      },
      {
        falante: 'mrpib',
        lado: 'dir',
        restaurado: true,
        texto: '“Boa tentativa, garotada. Restauraram o Beco do Sinal Fraco usando Geometria e Números Reais... Mas Vila Brisa tem 12 bairros. Quero ver até onde essa turma chega. — Ass.: Mr. PIB.”'
      },
      {
        falante: 'malu',
        lado: 'esq',
        restaurado: true,
        texto: 'Olha pro mapa, {HERO}! As cores do Beco do Sinal Fraco brilharam de volta! A gente acabou de conquistar a habilidade Atalho Diagonal!'
      }
    ],
    recompensa: {
      atributos: { olho: 1, mente: 1 },
      habilidade: 'Atalho Diagonal',
      habilidadeDesc: 'Permite visualizar rotas diretas e ganhar bônus de precisão em mapas futuros.'
    }
  };

  var FASE_2 = {
    numero: 2,
    titulo: 'Fase 2 — QG da Praça Central',
    referencia: 'Livro 2 • Grupo 2 • Capítulos 5 e 6 • Módulos 19 a 36',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-02.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-02-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-02.jpg',
    vilao: {
      nome: 'Dona Clotilde',
      titulo: 'Inspetora das Medidas',
      img: '../assets/img/jogo-8ano/vilao-clotilde.jpg',
      energiaMax: 110
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo (Tablet)',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      {
        falante: 'breno',
        texto: 'Pessoal, eu juro que medi direito! Só que... talvez eu tenha confundido a largura 2x com a altura y na hora de esticar a lona do nosso QG de verão...'
      },
      {
        falante: 'taina',
        texto: 'Parabéns, {BRENO}, você montou uma barraca que ocupa metade da praça! E olha quem acabou de aparecer com uma fita métrica gigante no pescoço!'
      },
      {
        falante: 'vilao',
        texto: 'PARADOS AÍ! Sou Dona Clotilde, Inspetora das Medidas! Este acampamento viola o Código de Área da Corporação Cinza-Chumbo! Vou interditar tudo agora!'
      },
      {
        falante: 'malu',
        texto: 'Calma, Dona Clotilde! A gente tem direito de usar exatamente a área livre entre as palmeiras! {HERO}, vamos reorganizar a planta do QG com as lonas certas!'
      }
    ],
    duelo: [
      {
        tema: 'Redução de Polinômios (Cap. 6)',
        falaVilao: '“Minha prancheta diz que vocês têm área de sobra! Reduzam 3x² + 5x − 2 + x² − 2x + 7 agora!”',
        enunciado: 'Qual é a forma reduzida do polinômio <strong>3x² + 5x − 2 + x² − 2x + 7</strong>?',
        opcoes: ['4x² + 3x + 5', '4x² + 7x + 5', '3x² + 3x + 5', '4x⁴ + 3x + 5'],
        correta: 0,
        dica: 'Agrupe x² com x², x com x e constantes com constantes.'
      },
      {
        tema: 'Subtração de Polinômios (Cap. 6)',
        falaVilao: '“Vou descontar a taxa de multa! Calculem (4x² − x) − (x² − 3x) sem errar o sinal!”',
        enunciado: 'Qual é o resultado de <strong>(4x² − x) − (x² − 3x)</strong>?',
        opcoes: ['3x² + 2x', '3x² − 4x', '5x² + 2x', '3x² − 2x'],
        correta: 0,
        dica: 'Troque TODOS os sinais do segundo polinômio: −(−3x) vira +3x!'
      },
      {
        tema: 'Multiplicação de Polinômios (Cap. 6)',
        falaVilao: '“A lona retangular mede (2x + 1) por (x + 3)! Qual é a área expandida?”',
        enunciado: 'Desenvolva o produto <strong>(2x + 1)(x + 3)</strong>:',
        opcoes: ['2x² + 7x + 3', '2x² + 4x + 3', '2x² + 6x + 3', '3x² + 7x + 3'],
        correta: 0,
        dica: '2x·x + 2x·3 + 1·x + 1·3 = 2x² + 6x + x + 3.'
      },
      {
        tema: 'Divisão por Monômio (Cap. 6)',
        falaVilao: '“Se a área da lona é 9x³ − 6x² + 3x e a largura é 3x, qual é o comprimento?”',
        enunciado: 'Calcule <strong>(9x³ − 6x² + 3x) ÷ (3x)</strong>:',
        opcoes: ['3x² − 2x + 1', '3x² − 2x', '3x² − 6x + 1', '6x² − 3x + 1'],
        correta: 0,
        dica: 'Divida cada termo por 3x; lembre que 3x ÷ 3x = +1!'
      },
      {
        tema: 'Divisão de Polinômios (Cap. 6)',
        falaVilao: '“Último teste da Inspetoria: qual é o quociente exato de (x² + 5x + 6) ÷ (x + 2)?”',
        enunciado: 'Determine o quociente da divisão <strong>(x² + 5x + 6) ÷ (x + 2)</strong>:',
        opcoes: ['x + 3', 'x + 4', 'x − 3', 'x + 2'],
        correta: 0,
        dica: 'Confira multiplicando: (x + 2)(x + 3) = x² + 5x + 6.'
      }
    ],
    cenasPos: [
      {
        falante: 'vilao',
        restaurado: true,
        texto: 'Mas... mas todas as áreas, volumes e polinômios bateram no centímetro?! Não tenho como multar vocês! Humpf!'
      },
      {
        falante: 'taina',
        restaurado: true,
        texto: 'Espera! O tablet da Dona Clotilde começou a tocar... É uma transmissão ao vivo!'
      },
      {
        falante: 'mrpib',
        restaurado: true,
        texto: '“Organizaram um QG na Praça Central? Adorável. Confesso que não esperava que dominassem polinômios tão rápido... Vamos ver quanto tempo esse verão dura!”'
      },
      {
        falante: 'malu',
        restaurado: true,
        texto: 'A Praça Central recuperou as cores no mapa! {HERO}, desbloqueamos a habilidade Caixa Mágica para organizar expressões algébricas!'
      }
    ],
    recompensa: {
      atributos: { mente: 1, sintonia: 1 },
      habilidade: 'Caixa Mágica',
      habilidadeDesc: 'Organiza peças algébricas e amplia o bônus da Sintonia da Turma.'
    }
  };

  var FASE_3 = {
    numero: 3,
    titulo: 'Fase 3 — Torre do Relógio',
    referencia: 'Livro 3 • Grupo 3 • Capítulos 7 e 8 • Módulos 37 a 54',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-03.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-03-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-03.jpg',
    vilao: {
      nome: 'Sargento Pontual',
      titulo: 'Guardião do Toque de Recolher',
      img: '../assets/img/jogo-8ano/vilao-pontual.jpg',
      energiaMax: 120
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo (Alto-falante)',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      {
        falante: 'taina',
        texto: 'Todos os relógios da rua começaram a tocar ao mesmo tempo! Olha lá em cima: o feixe dos holofotes foi desviado entre duas vigas paralelas da Torre do Relógio!'
      },
      {
        falante: 'vilao',
        texto: 'ATENÇÃO, RECRUTAS! Sou o Sargento Pontual! Adiantamos o relógio histórico de Vila Brisa em 2 horas — toque de recolher imediato e cronometrado!'
      },
      {
        falante: 'breno',
        texto: 'Ei, isso é golpe! Se a gente travar a engrenagem principal com três ripas formando um triângulo rígido e recalibrar o sensor entre as vigas paralelas, o relógio volta ao normal!'
      },
      {
        falante: 'malu',
        texto: '{HERO}, confiamos no seu Olho Vivo! Vamos calibrar o sensor e escolher as ripas certas!'
      }
    ],
    duelo: [
      {
        tema: 'Ângulos OPV & Suplementares (Cap. 7)',
        falaVilao: '“Meus holofotes cruzam formando 52°! Qual é a medida do ângulo adjacente suplementar?”',
        enunciado: 'Duas retas se cruzam formando um ângulo de <strong>52°</strong>. Quanto mede o ângulo adjacente suplementar?',
        opcoes: ['128°', '38°', '52°', '138°'],
        correta: 0,
        dica: 'Ângulos adjacentes suplementares somam 180°: 180° − 52°.'
      },
      {
        tema: 'Base 60 — Graus e Minutos (Cap. 7)',
        falaVilao: '“Calibre o cronômetro! Quanto dá 20° 40\' + 15° 35\' na forma simplificada?”',
        enunciado: 'Calcule a soma em base 60: <strong>20° 40\' + 15° 35\'</strong>:',
        opcoes: ['36° 15\'', '35° 75\'', '35° 15\'', '36° 25\''],
        correta: 0,
        dica: '75\' = 1° 15\', então somamos +1° nos 35°!'
      },
      {
        tema: 'Paralelas e Transversal (Cap. 7)',
        falaVilao: '“Entre duas vigas paralelas, os colaterais internos medem x e 2x + 30°. Quanto vale x?”',
        enunciado: 'Dois ângulos <strong>colaterais internos</strong> entre paralelas medem <strong>x</strong> e <strong>2x + 30°</strong>. Qual é o valor de x?',
        opcoes: ['50°', '60°', '45°', '70°'],
        correta: 0,
        dica: 'Colaterais internos somam 180°: x + 2x + 30° = 180°.'
      },
      {
        tema: 'Propriedades dos Triângulos (Cap. 8)',
        falaVilao: '“Em um suporte triangular isósceles, o ângulo do vértice mede 40°. Quanto mede cada ângulo da base?”',
        enunciado: 'Em um triângulo isósceles com ângulo do vértice igual a <strong>40°</strong>, quanto mede cada ângulo da base?',
        opcoes: ['70°', '40°', '80°', '65°'],
        correta: 0,
        dica: '(180° − 40°) ÷ 2 = 70°.'
      },
      {
        tema: 'Ângulo Externo do Triângulo (Cap. 8)',
        falaVilao: '“Último disparo de holofote! Dois ângulos internos medem 52° e 48°. Quanto mede o ângulo externo ao 3º vértice?”',
        enunciado: 'Pelo Teorema do Ângulo Externo, se dois internos medem <strong>52°</strong> e <strong>48°</strong>, o externo ao 3º vértice mede:',
        opcoes: ['100°', '80°', '110°', '90°'],
        correta: 0,
        dica: 'O ângulo externo equivale à soma dos dois internos não adjacentes: 52° + 48°.'
      }
    ],
    cenasPos: [
      {
        falante: 'vilao',
        restaurado: true,
        texto: 'IMPOSSÍVEL! Todos os meus três relógios de pulso voltaram para a hora certa! A engrenagem destravou no segundo exato!'
      },
      {
        falante: 'mrpib',
        restaurado: true,
        texto: '“Quem atrasa ou adianta o tempo manda na cidade... Pena que vocês ainda sabem somar até 180 graus! Divirtam-se enquanto podem na Praça dos Azulejos...”'
      },
      {
        falante: 'taina',
        restaurado: true,
        texto: 'A Torre do Relógio voltou a brilhar no mapa! {HERO}, ganhamos +2 Olho Vivo e a habilidade Ricochete Certeiro!'
      }
    ],
    recompensa: {
      atributos: { olho: 2 },
      habilidade: 'Ricochete Certeiro',
      habilidadeDesc: 'Revela ângulos ocultos e dá bônus contra armadilhas geométricas.'
    }
  };

  var FASE_4 = {
    numero: 4,
    titulo: 'Fase 4 — Praça dos Azulejos',
    referencia: 'Livro 4 • Grupo 4 • Capítulos 9 a 11 • Módulos 55 a 72',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-04-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-04-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-04-interditado.jpg',
    vilao: {
      nome: 'Arquiteta Valéria',
      titulo: 'Projetista do Cinza-Padrão',
      img: '../assets/img/jogo-8ano/vilao-valeria.png',
      energiaMax: 120
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      { falante: 'malu', lado: 'esq', texto: 'Olha o que fizeram com a Praça dos Azulejos! Cobriram os mosaicos hexagonais coloridos com placas de concreto cinza!' },
      { falante: 'vilao', lado: 'dir', texto: 'Chamam isso de arte? Pura desordem! Sou a Arquiteta Valéria! Só quem domina polígonos regulares e produtos notáveis pode assinar o piso desta praça!' },
      { falante: 'taina', lado: 'esq', texto: '{HERO}, se a gente provar o ângulo exato de encaixe dos hexágonos e fechar o painel de áreas (x + 3)², o projeto cinzento dela cai por terra!' }
    ],
    duelo: [
      { tema: 'Generalizações (Cap. 9)', falaVilao: '“Minha fileira de placas usa 4, 7, 10, 13... travas. Quantas travas para 15 placas?”', enunciado: 'Na sequência <strong>a<sub>n</sub> = 3n + 1</strong>, qual é o valor para <strong>n = 15</strong>?', opcoes: ['46', '45', '48', '43'], correta: 0, dica: '3 · 15 + 1 = 45 + 1 = 46.' },
      { tema: 'Diagonais de Polígonos (Cap. 10)', falaVilao: '“Quantas diagonais internas cruzam meu salão octogonal (n = 8)?”', enunciado: 'Qual é o número total de diagonais de um <strong>octógono convexo</strong>?', opcoes: ['20', '40', '16', '24'], correta: 0, dica: 'd = n(n − 3)/2 = 8 · 5 / 2 = 20.' },
      { tema: 'Polígonos Regulares (Cap. 10)', falaVilao: '“Qual é o ângulo interno de um pentágono regular que tentei usar no piso?”', enunciado: 'Quanto mede cada ângulo interno de um <strong>pentágono regular</strong>?', opcoes: ['108°', '72°', '120°', '135°'], correta: 0, dica: 'aₑ = 360°/5 = 72° ⇒ aᵢ = 180° − 72° = 108°.' },
      { tema: 'Quadrado da Diferença (Cap. 11)', falaVilao: '“Expanda meu bloco (2x − 5)² sem errar nenhum sinal!”', enunciado: 'Qual é o desenvolvimento correto de <strong>(2x − 5)²</strong>?', opcoes: ['4x² − 20x + 25', '4x² − 25', '4x² − 10x + 25', '4x² − 20x − 25'], correta: 0, dica: '(2x)² − 2(2x)(5) + 5² = 4x² − 20x + 25.' },
      { tema: 'Soma pela Diferença (Cap. 11)', falaVilao: '“Último azulejo! Calcule 42 · 38 mentalmente usando produtos notáveis!”', enunciado: 'Usando <strong>(40 + 2)(40 − 2)</strong>, quanto vale <strong>42 · 38</strong>?', opcoes: ['1596', '1604', '1584', '1592'], correta: 0, dica: '40² − 2² = 1600 − 4 = 1596.' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'MEUS PROJETOS! As placas cinzentas se soltaram todas e o mosaico colorido voltou a encaixar com perfeição milimétrica!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Mosaicos perfeitos, confesso... Mas quero ver se vocês desmontam os códigos fatorados do Fliperama do Seu Bento!”' },
      { falante: 'breno', lado: 'esq', restaurado: true, texto: 'A Praça dos Azulejos brilha de novo! {HERO}, desbloqueamos a habilidade Mosaico Relâmpago!' }
    ],
    recompensa: { atributos: { mente: 1, olho: 1 }, habilidade: 'Mosaico Relâmpago', habilidadeDesc: 'Acelera cálculos de áreas e padrões geométricos.' }
  };

  var FASE_5 = {
    numero: 5,
    titulo: 'Fase 5 — Fliperama do Seu Bento',
    referencia: 'Livro 5 • Grupo 5 • Capítulos 12 e 13 • Módulos 73 a 90',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-05-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-05-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-05-interditado.jpg',
    vilao: {
      nome: 'Técnico Trava-Tudo',
      titulo: 'Sabotador de Circuitos',
      img: '../assets/img/jogo-8ano/vilao-travatudo.png',
      energiaMax: 125
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      { falante: 'breno', lado: 'esq', texto: 'NÃO! Desligaram todas as máquinas do Fliperama do Seu Bento! As telas estão todas cinzentas e cheias de cadeados!' },
      { falante: 'vilao', lado: 'dir', texto: 'Heh! Sou o Técnico Trava-Tudo! Tranquei cada placa com polinômios expandidos e frações algébricas gigantes. Sem fatorar, nada liga aqui!' },
      { falante: 'taina', lado: 'esq', texto: 'Calma, {BRENO}! Fatorar é desmontar o circuito peça por peça! {HERO}, vamos abrir o painel e cancelar os fatores travados!' }
    ],
    duelo: [
      { tema: 'Fator Comum (Cap. 12)', falaVilao: '“Retire o maior fator comum de 12x³ + 18x² antes que o fusível queime!”', enunciado: 'Qual é a forma fatorada de <strong>12x³ + 18x²</strong>?', opcoes: ['6x²(2x + 3)', '6x(2x² + 3x)', '3x²(4x + 6)', '12x²(x + 6)'], correta: 0, dica: 'MDC(12,18)=6 e menor expoente x² ⇒ 6x²(2x + 3).' },
      { tema: 'TQP (Cap. 12)', falaVilao: '“Fatore o circuito x² − 14x + 49 em um único quadrado!”', enunciado: 'A fatoração do TQP <strong>x² − 14x + 49</strong> é:', opcoes: ['(x − 7)²', '(x + 7)²', '(x + 7)(x − 7)', '(x − 14)²'], correta: 0, dica: '√(x²)=x, √49=7 e 2·x·7=14x ⇒ (x − 7)².' },
      { tema: 'Equação Fatorada (Cap. 12)', falaVilao: '“Descubra as duas chaves que zeram x² − 5x + 6 = 0!”', enunciado: 'Quais são as raízes da equação <strong>x² − 5x + 6 = 0</strong>?', opcoes: ['2 e 3', '−2 e −3', '1 e 6', '−1 e 6'], correta: 0, dica: '(x − 2)(x − 3) = 0 ⇒ x = 2 ou x = 3.' },
      { tema: 'Simplificação Algébrica (Cap. 13)', falaVilao: '“Simplifique (x² − 16)/(x − 4) sem esquecer a condição de existência!”', enunciado: 'Para x ≠ 4, a simplificação de <strong>(x² − 16)/(x − 4)</strong> é:', opcoes: ['x + 4', 'x − 4', 'x² + 4', '4'], correta: 0, dica: '(x + 4)(x − 4)/(x − 4) = x + 4.' },
      { tema: 'Operações com Frações (Cap. 13)', falaVilao: '“Última placa! Some 1/x + 1/(2x) corretamente!”', enunciado: 'Para x ≠ 0, qual é o resultado de <strong>1/x + 1/(2x)</strong>?', opcoes: ['3/(2x)', '2/(3x)', '1/(3x)', '2/x'], correta: 0, dica: 'MMC = 2x ⇒ (2 + 1)/(2x) = 3/(2x).' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'QUE CURTO-CIRCUITO! Todas as luzes neon acenderam de volta! Como vocês fatoraram tão rápido?!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Desmontagem impressionante... Mas a Pista de Skate da Orla já foi interditada pelo Engenheiro Plumo!”' },
      { falante: 'malu', lado: 'esq', restaurado: true, texto: 'O Fliperama do Seu Bento está vivo de novo! Conquistamos a habilidade Desmontagem Rápida!' }
    ],
    recompensa: { atributos: { mente: 2 }, habilidade: 'Desmontagem Rápida', habilidadeDesc: 'Identifica fatores ocultos e simplifica expressões sob pressão.' }
  };

  var FASE_6 = {
    numero: 6,
    titulo: 'Fase 6 — Pista de Skate da Orla',
    referencia: 'Livro 5 • Grupo 6 • Capítulo 14 • Módulos 91 a 102',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-06-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-06-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-06-interditado.jpg',
    vilao: {
      nome: 'Engenheiro Plumo',
      titulo: 'Inspetor dos Esquadros',
      img: '../assets/img/jogo-8ano/vilao-plumo.png',
      energiaMax: 125
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      { falante: 'malu', lado: 'esq', texto: 'A Pista de Skate da Orla está toda cercada de cavaletes cinza! O pôr do sol nem aparece nessa neblina!' },
      { falante: 'vilao', lado: 'dir', texto: 'Interditada! Sou o Engenheiro Plumo! Estas rampas trapezoidais e os suportes em losango não passaram na minha vistoria de quadriláteros!' },
      { falante: 'breno', lado: 'esq', texto: 'Nossas rampas estão super firmes! {HERO}, vamos provar a base média da rampa e os ângulos dos quadriláteros agora!' }
    ],
    duelo: [
      { tema: 'Soma dos Ângulos (Cap. 14)', falaVilao: '“Três ângulos desta placa medem 90°, 85° e 105°. Quanto mede o 4º ângulo?”', enunciado: 'Em um quadrilátero convexo com ângulos <strong>90°, 85° e 105°</strong>, o 4º ângulo mede:', opcoes: ['80°', '70°', '90°', '100°'], correta: 0, dica: '360° − (90 + 85 + 105) = 360° − 280° = 80°.' },
      { tema: 'Paralelogramos (Cap. 14)', falaVilao: '“Num suporte paralelogramo, um ângulo mede 65°. Quanto mede o consecutivo?”', enunciado: 'Em um paralelogramo com um ângulo de <strong>65°</strong>, o ângulo consecutivo mede:', opcoes: ['115°', '65°', '125°', '25°'], correta: 0, dica: 'Ângulos consecutivos somam 180°: 180° − 65° = 115°.' },
      { tema: 'Losango (Cap. 14)', falaVilao: '“No suporte em losango, o ângulo Â mede 80°. Qual ângulo a diagonal AC forma com o lado AB?”', enunciado: 'Em um losango com <strong>Â = 80°</strong>, a diagonal AC forma com o lado AB um ângulo de:', opcoes: ['40°', '80°', '90°', '50°'], correta: 0, dica: 'A diagonal do losango é bissetriz: 80° ÷ 2 = 40°.' },
      { tema: 'Quadriláteros Notáveis (Cap. 14)', falaVilao: '“Qual figura reúne diagonais iguais, perpendiculares e a 45° dos lados?”', enunciado: 'Qual quadrilátero é, ao mesmo tempo, <strong>retângulo e losango</strong>?', opcoes: ['Quadrado', 'Trapézio isósceles', 'Paralelogramo qualquer', 'Trapézio retângulo'], correta: 0, dica: 'O quadrado possui 4 lados iguais e 4 ângulos de 90°.' },
      { tema: 'Mediana de Euler (Cap. 14)', falaVilao: '“Última medição! Num trapézio de bases 20 m e 12 m, quanto mede a mediana de Euler?”', enunciado: 'Para um trapézio com <strong>B = 20 m</strong> e <strong>b = 12 m</strong>, a mediana de Euler mede:', opcoes: ['4 m', '16 m', '8 m', '6 m'], correta: 0, dica: 'Mₑ = (B − b)/2 = (20 − 12)/2 = 4 m.' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'IMPECÁVEL! Meu prumo nem tremeu! Todos os ângulos e bases médias conferem ao milímetro!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Liberaram a Orla... Quero ver atravessarem a Ponte do Cruzamento quando as rotas se fecharem!”' },
      { falante: 'taina', lado: 'esq', restaurado: true, texto: 'Olha a orla brilhando de novo! {HERO}, ganhamos a habilidade Rampa Firme!' }
    ],
    recompensa: { atributos: { cintura: 1, olho: 1 }, habilidade: 'Rampa Firme', habilidadeDesc: 'Estabiliza estruturas geométricas e amplia a defesa da turma.' }
  };

  var FASE_7 = {
    numero: 7,
    titulo: 'Fase 7 — Ponte do Cruzamento',
    referencia: 'Livro 6 • Grupo 7 • Capítulos 15 e 16 • Módulos 103 a 120',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-07-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-07-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-07-interditado.jpg',
    vilao: {
      nome: 'Controladora Lúcia',
      titulo: 'Chefe das Cancelas',
      img: '../assets/img/jogo-8ano/vilao-lucia.png',
      energiaMax: 130
    },
    mrPib: {
      nome: 'Mr. PIB',
      titulo: 'Corporação Cinza-Chumbo',
      img: '../assets/img/jogo-8ano/mr-pib-confiante.png'
    },
    cenasIntro: [
      { falante: 'taina', lado: 'esq', texto: 'As cancelas da Ponte do Cruzamento baixaram todas juntas e as duas comportas do canal travaram!' },
      { falante: 'vilao', lado: 'dir', texto: 'Ninguém passa para a zona norte! Sou a Controladora Lúcia! Sem encontrar o ponto exato de cruzamento das rotas no plano cartesiano, a ponte não abre!' },
      { falante: 'malu', lado: 'esq', texto: '{HERO}, vamos localizar o ponto de interseção das duas retas e sincronizar as comportas com equações fracionárias!' }
    ],
    duelo: [
      { tema: 'Equação Fracionária (Cap. 15)', falaVilao: '“Destrave o sensor 12/(x − 2) = 4 respeitando x ≠ 2!”', enunciado: 'Qual é a solução da equação <strong>12/(x − 2) = 4</strong> (x ≠ 2)?', opcoes: ['x = 5', 'x = 3', 'x = 6', 'x = 2'], correta: 0, dica: 'x − 2 = 12/4 = 3 ⇒ x = 5.' },
      { tema: 'Condição de Existência (Cap. 15)', falaVilao: '“Na trava x/(x − 3) = 3/(x − 3), qual é o conjunto solução?”', enunciado: 'Qual é o conjunto solução de <strong>x/(x − 3) = 3/(x − 3)</strong>?', opcoes: ['S = ∅ (viola C.E.)', 'S = {3}', 'S = {0}', 'S = {−3}'], correta: 0, dica: 'x = 3 anula o denominador, portanto não serve!' },
      { tema: 'Método da Adição (Cap. 16)', falaVilao: '“Sincronize as cancelas: { x + y = 12 ; x − y = 4 }!”', enunciado: 'Qual é a solução do sistema <strong>{ x + y = 12 ; x − y = 4 }</strong>?', opcoes: ['(8, 4)', '(4, 8)', '(6, 6)', '(10, 2)'], correta: 0, dica: 'Somando: 2x = 16 ⇒ x = 8 e y = 4.' },
      { tema: 'Resolução Gráfica (Cap. 16)', falaVilao: '“Duas rotas paralelas distintas nunca se encontram. Como classificamos o sistema?”', enunciado: 'Um sistema representado por <strong>retas paralelas distintas</strong> é:', opcoes: ['SI (Impossível)', 'SPD (Solução única)', 'SPI (Infinitas soluções)', 'Linear nulo'], correta: 0, dica: 'Sem ponto de interseção ⇒ Sistema Impossível (S = ∅).' },
      { tema: 'Sistema Fracionário (Cap. 16)', falaVilao: '“Última cancela! Resolva { 1/x + 1/y = 5/6 ; 1/x − 1/y = 1/6 }!”', enunciado: 'A solução (x, y) de <strong>{ 1/x + 1/y = 5/6 ; 1/x − 1/y = 1/6 }</strong> é:', opcoes: ['(2, 3)', '(3, 2)', '(1/2, 1/3)', '(6, 1)'], correta: 0, dica: 'u = 1/2 ⇒ x = 2; v = 1/3 ⇒ y = 3.' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'TODAS AS CANCELAS SUBIRAM! O cruzamento sincronizou no segundo exato e a neblina sumiu da ponte!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Sete bairros restaurados... Vocês estão chegando perigosamente perto da Casa dos Espelhos. Preparem-se!”' },
      { falante: 'breno', lado: 'esq', restaurado: true, texto: 'A Ponte do Cruzamento está liberada! {HERO}, conquistamos a habilidade Rastreador de Cruzamento!' }
    ],
    recompensa: { atributos: { olho: 1, sintonia: 1 }, habilidade: 'Rastreador de Cruzamento', habilidadeDesc: 'Localiza pontos de interseção e sincroniza ataques combinados da turma.' }
  };

  var FASE_8 = {
    numero: 8,
    titulo: 'Fase 8 — Casa dos Espelhos',
    referencia: 'Livro 7 • Grupo 8 • Capítulos 17 e 18 • Módulos 121 a 132',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-08-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-08-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-08-interditado.jpg',
    vilao: { nome: 'Ilusionista Espelho', titulo: 'Mestre dos Reflexos', img: '../assets/img/jogo-8ano/vilao-espelho.png', energiaMax: 130 },
    mrPib: { nome: 'Mr. PIB', titulo: 'Corporação Cinza-Chumbo', img: '../assets/img/jogo-8ano/mr-pib-confiante.png' },
    cenasIntro: [
      { falante: 'taina', lado: 'esq', texto: 'Cuidado! A Casa dos Espelhos virou um labirinto de reflexos cinzentos! Tudo parece igual, mas alguns triângulos são falsos!' },
      { falante: 'vilao', lado: 'dir', texto: 'Bem-vindos! Sou o Ilusionista Espelho! Só sai daqui quem distinguir congruência real de miragem e encontrar o centro de gravidade!' },
      { falante: 'malu', lado: 'esq', texto: '{HERO}, vamos checar o ponto de reflexão no eixo y e o baricentro na razão 2:1 para quebrar o truque dele!' }
    ],
    duelo: [
      { tema: 'Simetria (Cap. 17)', falaVilao: '“Reflita o ponto A(3, 5) no eixo y! Onde aparece o reflexo?”', enunciado: 'A reflexão de <strong>A(3, 5)</strong> em relação ao eixo y resulta em:', opcoes: ['(−3, 5)', '(3, −5)', '(−3, −5)', '(5, 3)'], correta: 0, dica: 'Reflexão no eixo y inverte apenas o sinal de x.' },
      { tema: 'Congruência (Cap. 17)', falaVilao: '“Qual critério NÃO garante congruência entre dois triângulos?”', enunciado: 'Qual destes critérios <strong>NÃO</strong> garante congruência?', opcoes: ['AAA', 'LLL', 'LAL', 'ALA'], correta: 0, dica: 'AAA garante apenas semelhança; é obrigatório ter pelo menos 1 lado correspondente igual.' },
      { tema: 'Baricentro (Cap. 18)', falaVilao: '“A mediana AM mede 18 cm. Quanto mede AG (do vértice ao baricentro)?”', enunciado: 'Se a mediana AM mede <strong>18 cm</strong>, a distância AG vale:', opcoes: ['12 cm', '6 cm', '9 cm', '15 cm'], correta: 0, dica: 'Razão 2:1 ⇒ AG = 2/3 de 18 = 12 cm.' },
      { tema: 'Incentro vs. Circuncentro (Cap. 18)', falaVilao: '“Qual ponto notável fica à mesma distância dos 3 VÉRTICES?”', enunciado: 'O ponto notável equidistante dos <strong>3 vértices</strong> de um triângulo é o:', opcoes: ['Circuncentro', 'Incentro', 'Baricentro', 'Ortocentro'], correta: 0, dica: 'Circuncentro (mediatrizes) é o centro da circunferência circunscrita.' },
      { tema: 'Triângulo Retângulo (Cap. 18)', falaVilao: '“Último espelho! Num triângulo retângulo, onde fica o circuncentro?”', enunciado: 'Em um triângulo retângulo, o <strong>circuncentro</strong> fica:', opcoes: ['No ponto médio da hipotenusa', 'No vértice de 90°', 'Fora do triângulo', 'No incentro'], correta: 0, dica: 'A hipotenusa é o diâmetro da circunferência circunscrita!' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'OS ESPELHOS SE ALINHARAM! O labirinto se abriu em linha reta! Vocês acharam o ponto de equilíbrio!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Quebraram as ilusões... Vamos ver se resistem às manchetes manipuladas no Palco dos Boatos!”' },
      { falante: 'breno', lado: 'esq', restaurado: true, texto: 'Casa dos Espelhos liberada! {HERO}, conquistamos a habilidade Ponto de Equilíbrio!' }
    ],
    recompensa: { atributos: { olho: 2 }, habilidade: 'Ponto de Equilíbrio', habilidadeDesc: 'Enxerga simetrias e centros geométricos com precisão cirúrgica.' }
  };

  var FASE_9 = {
    numero: 9,
    titulo: 'Fase 9 — Palco dos Boatos',
    referencia: 'Livro 7 • Grupo 9 • Capítulo 19 • Módulos 133 a 144',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-09-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-09-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-09-interditado.jpg',
    vilao: { nome: 'Radialista Distorção', titulo: 'Locutora dos Gráficos Tortos', img: '../assets/img/jogo-8ano/vilao-distorcao.png', energiaMax: 135 },
    mrPib: { nome: 'Mr. PIB', titulo: 'Corporação Cinza-Chumbo', img: '../assets/img/jogo-8ano/mr-pib-confiante.png' },
    cenasIntro: [
      { falante: 'malu', lado: 'esq', texto: 'Os alto-falantes da praça estão anunciando que “a média de diversão caiu” usando um gráfico completamente distorcido!' },
      { falante: 'vilao', lado: 'dir', texto: 'AO VIVO! Sou a Radialista Distorção! Um único número gigante inflou minha média e convenceu todo mundo a fechar o verão!' },
      { falante: 'taina', lado: 'esq', texto: 'Isso é blefe estatístico! {HERO}, vamos calcular a mediana verdadeira e os ângulos reais do gráfico de setores!' }
    ],
    duelo: [
      { tema: 'Gráfico de Setores (Cap. 19)', falaVilao: '“Minha fatia tem 25% dos votos. Qual é o ângulo central correto no gráfico de setores?”', enunciado: 'Em um gráfico de setores, <strong>25%</strong> equivale a um ângulo central de:', opcoes: ['90°', '25°', '45°', '180°'], correta: 0, dica: '0,25 · 360° = 90°.' },
      { tema: 'Média Ponderada (Cap. 19)', falaVilao: '“Nota 6 (peso 2) e nota 9 (peso 3). Qual é a média ponderada real?”', enunciado: 'A média ponderada de <strong>6 (peso 2)</strong> e <strong>9 (peso 3)</strong> é:', opcoes: ['7,8', '7,5', '8,0', '7,2'], correta: 0, dica: '(12 + 27) ÷ 5 = 39 ÷ 5 = 7,8.' },
      { tema: 'Mediana (Cap. 19)', falaVilao: '“Descubra a mediana de {4, 12, 6, 10, 8, 20} sem esquecer de ordenar!”', enunciado: 'A mediana do conjunto <strong>{4, 12, 6, 10, 8, 20}</strong> é:', opcoes: ['9', '8', '10', '11'], correta: 0, dica: 'Rol: 4, 6, 8, 10, 12, 20 ⇒ (8 + 10) ÷ 2 = 9.' },
      { tema: 'Moda (Cap. 19)', falaVilao: '“Qual medida central serve até para pesquisar o sabor de sorvete favorito?”', enunciado: 'Qual medida pode ser usada para <strong>variáveis qualitativas</strong>?', opcoes: ['Moda', 'Média aritmética', 'Mediana', 'Amplitude'], correta: 0, explicacao: 'Moda é a categoria mais frequente!', dica: 'Não se faz média de palavras, mas existe a resposta mais frequente (Moda)!' },
      { tema: 'Problema Inverso (Cap. 19)', falaVilao: '“Último boletim! Para ter média 8 em 4 provas, qual deve ser a soma das 4 notas?”', enunciado: 'Para atingir média <strong>8,0</strong> em 4 provas, a soma total deve ser:', opcoes: ['32 pontos', '24 pontos', '16 pontos', '40 pontos'], correta: 0, dica: 'Soma = Média · n = 8 · 4 = 32.' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'FORA DO AR?! Os gráficos reais subiram no telão e todo mundo viu a mediana verdadeira!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Desmascararam minha rádio... Mas a Feira do Píer está travada nas cotas de inequação!”' },
      { falante: 'malu', lado: 'esq', restaurado: true, texto: 'A música voltou ao Palco! {HERO}, ganhamos a habilidade Detector de Blefe!' }
    ],
    recompensa: { atributos: { mente: 1, sintonia: 1 }, habilidade: 'Detector de Blefe', habilidadeDesc: 'Identifica distorções em dados e protege a turma de armadilhas.' }
  };

  var FASE_10 = {
    numero: 10,
    titulo: 'Fase 10 — Feira do Píer',
    referencia: 'Livro 8 • Grupo 10 • Capítulo 20 • Módulos 145 a 156',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-10-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-10-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-10-interditado.jpg',
    vilao: { nome: 'Fiscal Cota-Zero', titulo: 'Auditor das Restrições', img: '../assets/img/jogo-8ano/vilao-cotazero.png', energiaMax: 135 },
    mrPib: { nome: 'Mr. PIB', titulo: 'Corporação Cinza-Chumbo', img: '../assets/img/jogo-8ano/mr-pib-confiante.png' },
    cenasIntro: [
      { falante: 'breno', lado: 'esq', texto: 'As barracas de açaí e artesanato da Feira do Píer foram lacradas com etiquetas de “cota excedida”!' },
      { falante: 'vilao', lado: 'dir', texto: 'PARADOS! Sou o Fiscal Cota-Zero! Se vocês não inverterem o sinal da desigualdade corretamente e não acharem a interseção na reta, a feira continua fechada!' },
      { falante: 'taina', lado: 'esq', texto: '{HERO}, vamos resolver o sistema de inequações e provar que a feira opera dentro da margem segura!' }
    ],
    duelo: [
      { tema: 'Inversão de Sinal (Cap. 20)', falaVilao: '“Resolva −3x ≤ 12 sem cair na minha pegadinha do sinal negativo!”', enunciado: 'A solução da inequação <strong>−3x ≤ 12</strong> é:', opcoes: ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], correta: 0, dica: 'Dividir por −3 inverte ≤ para ≥!' },
      { tema: 'Inteiros na Solução (Cap. 20)', falaVilao: '“Qual é o maior número inteiro que satisfaz 3x < 20?”', enunciado: 'O maior número inteiro que satisfaz <strong>3x < 20</strong> é:', opcoes: ['6', '7', '5', '8'], correta: 0, dica: 'x < 20/3 = 6,66... ⇒ maior inteiro é 6.' },
      { tema: 'Sistema de Inequações (Cap. 20)', falaVilao: '“Faça a interseção de x > 2 com x ≤ 6! Quantos inteiros existem?”', enunciado: 'Quantos números inteiros pertencem a <strong>2 < x ≤ 6</strong>?', opcoes: ['4 inteiros (3, 4, 5, 6)', '5 inteiros', '3 inteiros', '6 inteiros'], correta: 0, dica: '2 é aberto (fora) e 6 é fechado (dentro).' },
      { tema: 'Conjunto Vazio (Cap. 20)', falaVilao: '“E se eu exigir x ≥ 8 e x < 3 ao mesmo tempo?”', enunciado: 'Qual é a solução do sistema <strong>{ x ≥ 8 ; x < 3 }</strong>?', opcoes: ['S = ∅ (vazio)', '3 < x ≤ 8', 'x ≥ 8', 'x < 3'], correta: 0, dica: 'Os dois intervalos não se sobrepõem!' },
      { tema: 'Inequação Dupla (Cap. 20)', falaVilao: '“Último lacre! Resolva 4 < 2x ≤ 10!”', enunciado: 'Resolvendo <strong>4 < 2x ≤ 10</strong>, obtemos:', opcoes: ['2 < x ≤ 5', '4 < x ≤ 10', '2 ≤ x < 5', '8 < x ≤ 20'], correta: 0, dica: 'Divida os três membros por 2!' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'TODAS AS BARRACAS DENTRO DA MARGEM?! Meus lacres abriram sozinhos!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Dez bairros restaurados... Só faltam a Roda-Gigante da Orla e a minha Torre!”' },
      { falante: 'breno', lado: 'esq', restaurado: true, texto: 'Feira do Píer reaberta! {HERO}, ganhamos a habilidade Margem Segura!' }
    ],
    recompensa: { atributos: { cintura: 2 }, habilidade: 'Margem Segura', habilidadeDesc: 'Mantém a energia da turma dentro da zona segura contra ataques pesados.' }
  };

  var FASE_11 = {
    numero: 11,
    titulo: 'Fase 11 — Roda-Gigante da Orla',
    referencia: 'Livro 8 • Grupo 11 • Capítulo 21 • Módulos 157 a 168',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-11-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-11-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-11-interditado.jpg',
    vilao: { nome: 'Operadora Órbita', titulo: 'Controladora dos Arcos', img: '../assets/img/jogo-8ano/vilao-orbita.png', energiaMax: 140 },
    mrPib: { nome: 'Mr. PIB', titulo: 'Corporação Cinza-Chumbo', img: '../assets/img/jogo-8ano/mr-pib-confiante.png' },
    cenasIntro: [
      { falante: 'malu', lado: 'esq', texto: 'A Roda-Gigante da Orla parou completamente no escuro e os cabos tangentes estão travados!' },
      { falante: 'vilao', lado: 'dir', texto: 'Ninguém gira esta roda! Sou a Operadora Órbita! Sem dominar arcos, ângulos inscritos e segmentos tangentes, o horizonte fica apagado!' },
      { falante: 'taina', lado: 'esq', texto: '{HERO}, calibre o ângulo inscrito (metade do central) e iguale os cabos tangentes PA = PB para religar a roda-gigante!' }
    ],
    duelo: [
      { tema: 'Corda e Diâmetro (Cap. 21)', falaVilao: '“Numa roda de raio 5 m, uma viga (corda) está a 3 m do centro. Quanto mede a viga?”', enunciado: 'Com <strong>r = 5 m</strong> e distância ao centro <strong>d = 3 m</strong>, a corda mede:', opcoes: ['8 m', '4 m', '6 m', '10 m'], correta: 0, dica: 'Metade = √(25 − 9) = 4 ⇒ corda inteira = 8 m.' },
      { tema: 'Reta Tangente (Cap. 21)', falaVilao: '“Qual ângulo o cabo tangente forma com o raio no ponto de contato?”', enunciado: 'No ponto de tangência, o raio e a reta tangente formam sempre:', opcoes: ['90°', '45°', '60°', '180°'], correta: 0, dica: 'Raio ⊥ tangente (sempre 90°).' },
      { tema: 'Teorema de Pitot (Cap. 21)', falaVilao: '“Numa moldura circunscrita com AB = 9, CD = 15 e BC = 12, quanto mede AD?”', enunciado: 'Pelo Teorema de Pitot, se <strong>AB = 9, CD = 15, BC = 12</strong>, então AD mede:', opcoes: ['12', '15', '9', '18'], correta: 0, dica: 'AB + CD = BC + AD ⇒ 24 = 12 + AD ⇒ AD = 12.' },
      { tema: 'Semicircunferência (Cap. 21)', falaVilao: '“Todo ângulo inscrito que enxerga o diâmetro da roda mede quanto?”', enunciado: 'Qualquer ângulo inscrito em uma <strong>semicircunferência</strong> mede:', opcoes: ['90°', '180°', '45°', '60°'], correta: 0, dica: '180° ÷ 2 = 90°.' },
      { tema: 'Quadrilátero Inscrito (Cap. 21)', falaVilao: '“Última cabine! Num quadrilátero inscrito com Â = 75°, quanto mede o oposto Ĉ?”', enunciado: 'Em um quadrilátero inscrito com <strong>Â = 75°</strong>, o ângulo oposto Ĉ mede:', opcoes: ['105°', '75°', '115°', '90°'], correta: 0, dica: 'Ângulos opostos somam 180°: 180° − 75° = 105°.' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'AS LUZES DA RODA-GIGANTE ACENDERAM TODAS! Olha o brilho sobre a baía!' },
      { falante: 'mrpib', lado: 'dir', restaurado: true, texto: '“Onze de doze... Parabéns, turma. Agora subam até a Torre Cinza-Chumbo. O desafio final de Contagem e Probabilidade espera por vocês — comigo!”' },
      { falante: 'taina', lado: 'esq', restaurado: true, texto: 'Lá do alto dá pra ver a Torre Cinza-Chumbo! {HERO}, desbloqueamos a Visão Panorâmica — vamos para a Grande Final!' }
    ],
    recompensa: { atributos: { olho: 1, mente: 1 }, habilidade: 'Visão Panorâmica', habilidadeDesc: 'Revela o panorama completo da arena para o confronto final.' }
  };

  var FASE_12 = {
    numero: 12,
    titulo: 'Fase 12 — Torre Cinza-Chumbo (Grande Final)',
    referencia: 'Livro 9 • Grupo 12 • Capítulo 22 • Módulos 169 a 180',
    cenarioInterditado: '../assets/img/jogo-8ano/cenario-fase-12-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-12-restaurado.jpg',
    cenario: '../assets/img/jogo-8ano/cenario-fase-12-interditado.jpg',
    vilao: { nome: 'Mr. PIB', titulo: 'Diretor da Corporação Cinza-Chumbo', img: '../assets/img/jogo-8ano/mr-pib-confiante.png', energiaMax: 150 },
    mrPib: { nome: 'Mr. PIB', titulo: 'Corporação Cinza-Chumbo', img: '../assets/img/jogo-8ano/mr-pib-confiante.png' },
    cenasIntro: [
      { falante: 'vilao', lado: 'dir', texto: 'Chegaram ao topo da Torre Cinza-Chumbo! Confesso que estou impressionado — restauraram 11 bairros de Vila Brisa usando Matemática de verdade!' },
      { falante: 'breno', lado: 'esq', texto: 'Acabou o plano de cancelar o verão, Mr. PIB! A gente trouxe {TAINA}, {MALU}, {HERO} e todas as 11 habilidades conquistadas!' },
      { falante: 'vilao', lado: 'dir', texto: 'Se quiserem desligar o Gerador Cinza-Chumbo de vez, vençam meu teste final de Contagem e Probabilidade! Mostrem tudo o que aprenderam no 8º Ano!' }
    ],
    duelo: [
      { tema: 'PFC — Sem Repetição (Cap. 22)', falaVilao: '“Quantas senhas de 3 algarismos DISTINTOS podemos formar com {1, 2, 3, 4, 5}?”', enunciado: 'Com {1, 2, 3, 4, 5}, quantos números de <strong>3 algarismos distintos</strong> existem?', opcoes: ['60', '125', '15', '20'], correta: 0, dica: '5 · 4 · 3 = 60.' },
      { tema: 'Probabilidade Clássica (Cap. 22)', falaVilao: '“Numa urna com 5 chaves azuis, 3 vermelhas e 2 verdes, qual é P(vermelha)?”', enunciado: 'Com 5 azuis, 3 vermelhas e 2 verdes, a probabilidade de sortear uma <strong>vermelha</strong> é:', opcoes: ['30% (3/10)', '3%', '50%', '20%'], correta: 0, dica: '3 favoráveis em 10 possíveis = 30%.' },
      { tema: 'Evento Complementar (Cap. 22)', falaVilao: '“Se a chance de neblina é 35%, qual é a probabilidade de NÃO haver neblina?”', enunciado: 'Se <strong>P(neblina) = 35%</strong>, então <strong>P(não neblina)</strong> vale:', opcoes: ['65%', '35%', '75%', '55%'], correta: 0, dica: '100% − 35% = 65%.' },
      { tema: 'Dois Dados (Cap. 22)', falaVilao: '“Lançando dois dados comuns (36 pares), qual é a probabilidade de soma 8?”', enunciado: 'Ao lançar <strong>dois dados comuns</strong>, qual é a probabilidade de <strong>soma 8</strong>?', opcoes: ['5/36', '6/36', '4/36', '1/12'], correta: 0, dica: '(2,6), (3,5), (4,4), (5,3), (6,2) → 5 casos em 36.' },
      { tema: 'Amostra Estratificada (Cap. 22)', falaVilao: '“Último botão do gerador! De 300 alunos do 8º e 200 do 9º, numa amostra estratificada de 50, quantos são do 8º?”', enunciado: 'De <strong>300 (8º)</strong> e <strong>200 (9º)</strong>, numa amostra estratificada de <strong>50</strong>, quantos são do 8º Ano?', opcoes: ['30 alunos', '25 alunos', '20 alunos', '40 alunos'], correta: 0, dica: '300/500 = 60% ⇒ 60% de 50 = 30 alunos!' }
    ],
    cenasPos: [
      { falante: 'vilao', lado: 'dir', restaurado: true, texto: 'HAHAHA! GERADOR DESLIGADO! Vocês conseguiram! Na verdade... nunca foi sobre cancelar o verão — era para provar que vocês dominam cada capítulo do 8º Ano! Parabéns, turma!' },
      { falante: 'malu', lado: 'esq', restaurado: true, texto: 'OLHA O MAPA DE VILA BRISA! 12 de 12 bairros brilhando em cores vivas! O verão está 100% salvo!' },
      { falante: 'taina', lado: 'esq', restaurado: true, texto: 'Parabéns, {HERO}! Você concluiu toda a campanha do 8º Ano e conquistou o título supremo de Guardião de Vila Brisa!' }
    ],
    recompensa: { atributos: { olho: 2, mente: 2, cintura: 2, sintonia: 2 }, habilidade: 'Guardião de Vila Brisa', habilidadeDesc: 'Título supremo da campanha do 8º Ano — todas as 12 regiões restauradas!' }
  };

  window.CMAT_VB_DADOS = {
    NOMES_SORTEIO: NOMES_SORTEIO,
    NOMES_SORTEIO_M: NOMES_SORTEIO_M,
    NOMES_SORTEIO_F: NOMES_SORTEIO_F,
    PAPEIS: PAPEIS,
    INSIGNIAS: INSIGNIAS,
    PROTAGONISTAS: PROTAGONISTAS,
    AMIGOS_BASE: AMIGOS_BASE,
    REGIOES: REGIOES,
    FASE_1: FASE_1,
    FASE_2: FASE_2,
    FASE_3: FASE_3,
    FASE_4: FASE_4,
    FASE_5: FASE_5,
    FASE_6: FASE_6,
    FASE_7: FASE_7,
    FASE_8: FASE_8,
    FASE_9: FASE_9,
    FASE_10: FASE_10,
    FASE_11: FASE_11,
    FASE_12: FASE_12,
    FASES: { 1: FASE_1, 2: FASE_2, 3: FASE_3, 4: FASE_4, 5: FASE_5, 6: FASE_6, 7: FASE_7, 8: FASE_8, 9: FASE_9, 10: FASE_10, 11: FASE_11, 12: FASE_12 }
  };
})();
