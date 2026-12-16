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
    { fase: 2, nome: 'QG da Praça Central', grupo: 2, ref: 'Livro 2 • Grupo 2 • Módulos 19 a 36', x: 31, y: 61, raio: 14, jogavel: false, habilidade: 'Caixa Mágica' },
    { fase: 3, nome: 'Torre do Relógio', grupo: 3, ref: 'Livro 3 • Grupo 3 • Módulos 37 a 54', x: 39, y: 38, raio: 14, jogavel: false, habilidade: 'Ricochete Certeiro' },
    { fase: 4, nome: 'Praça dos Azulejos', grupo: 4, ref: 'Livro 4 • Grupo 4 • Módulos 55 a 72', x: 50, y: 50, raio: 15, jogavel: false, habilidade: 'Mosaico Relâmpago' },
    { fase: 5, nome: 'Fliperama do Seu Bento', grupo: 5, ref: 'Livro 5 • Grupo 5 • Módulos 73 a 90', x: 52, y: 23, raio: 14, jogavel: false, habilidade: 'Desmontagem Rápida' },
    { fase: 6, nome: 'Pista de Skate da Orla', grupo: 6, ref: 'Livro 5 • Grupo 6 • Módulos 91 a 102', x: 74, y: 66, raio: 16, jogavel: false, habilidade: 'Rampa Firme' },
    { fase: 7, nome: 'Ponte do Cruzamento', grupo: 7, ref: 'Livro 6 • Grupo 7 • Módulos 103 a 120', x: 69, y: 44, raio: 14, jogavel: false, habilidade: 'Rastreador de Cruzamento' },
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

  window.CMAT_VB_DADOS = {
    NOMES_SORTEIO: NOMES_SORTEIO,
    PAPEIS: PAPEIS,
    INSIGNIAS: INSIGNIAS,
    PROTAGONISTAS: PROTAGONISTAS,
    AMIGOS_BASE: AMIGOS_BASE,
    REGIOES: REGIOES,
    FASE_1: FASE_1
  };
})();
