/* =========================================================================
   CMAT 8º Ano — Vila Brisa: O Verão que Tentaram Cancelar (Dados da Campanha)
   Roteiro-Mestre Oficial • 12 Fases (Fase 1 completa e jogável)
   Direção de Arte Unificada • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var NOMES_SORTEIO = [
    'Cauã', 'Tainá', 'Breno', 'Duda', 'Heitor', 'Malu', 'Vitor', 'Lívia',
    'Gael', 'Yasmin', 'Pedro', 'Luana', 'Ravi', 'Clarice', 'Bento', 'Sofia'
  ];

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
      rotulo: 'Explorador Urbano',
      img: '../assets/img/jogo-8ano/heroi-01.png',
      corFundo: '#0ea5e9',
      corDestaque: '#38bdf8'
    },
    {
      id: 'heroi-02',
      rotulo: 'Mente Brilhante',
      img: '../assets/img/jogo-8ano/heroi-02.png',
      corFundo: '#8b5cf6',
      corDestaque: '#c084fc'
    },
    {
      id: 'heroi-03',
      rotulo: 'Skatista da Orla',
      img: '../assets/img/jogo-8ano/heroi-03.png',
      corFundo: '#f97316',
      corDestaque: '#fb923c'
    },
    {
      id: 'heroi-04',
      rotulo: 'Capitã da Turma',
      img: '../assets/img/jogo-8ano/heroi-04.png',
      corFundo: '#10b981',
      corDestaque: '#34d399'
    },
    {
      id: 'heroi-05',
      rotulo: 'Gênio dos Códigos',
      img: '../assets/img/jogo-8ano/heroi-05.png',
      corFundo: '#e11d48',
      corDestaque: '#fb7185'
    },
    {
      id: 'heroi-06',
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
    { fase: 8, nome: 'Casa dos Espelhos', grupo: 8, ref: 'Livro 7 • Grupo 8 • Módulos 121 a 132', x: 23, y: 14, raio: 15, jogavel: false, habilidade: 'Ponto de Equilíbrio' },
    { fase: 9, nome: 'Palco dos Boatos', grupo: 9, ref: 'Livro 7 • Grupo 9 • Módulos 133 a 144', x: 45, y: 71, raio: 14, jogavel: false, habilidade: 'Detector de Blefe' },
    { fase: 10, nome: 'Feira do Píer', grupo: 10, ref: 'Livro 8 • Grupo 10 • Módulos 145 a 156', x: 38, y: 85, raio: 15, jogavel: false, habilidade: 'Margem Segura' },
    { fase: 11, nome: 'Roda-Gigante da Orla', grupo: 11, ref: 'Livro 8 • Grupo 11 • Módulos 157 a 168', x: 92, y: 37, raio: 15, jogavel: false, habilidade: 'Visão Panorâmica' },
    { fase: 12, nome: 'Torre Cinza-Chumbo', grupo: 12, ref: 'Livro 9 • Grupo 12 • Módulos 169 a 180', x: 79, y: 15, raio: 16, jogavel: false, habilidade: 'Guardião de Vila Brisa' }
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
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-02.jpg',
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
    cenarioRestaurado: '../assets/img/jogo-8ano/cenario-fase-03.jpg',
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

  window.CMAT_VB_DADOS = {
    NOMES_SORTEIO: NOMES_SORTEIO,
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
    FASES: { 1: FASE_1, 2: FASE_2, 3: FASE_3, 4: FASE_4, 5: FASE_5, 6: FASE_6, 7: FASE_7 }
  };
})();
