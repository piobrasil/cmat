/* =========================================================================
   CMAT 7º Ano — Sinal Fantasma (Dados da Campanha)
   Coleção Infinito 2027 • 6 Grandes Fases (Campanha Completa — Fases 1 a 6 jogáveis)
   Direção de Arte Unificada (Ghibli + Aranhaverso) • Prof. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function f(n, d) {
    var s = String(n);
    var sinal = '';
    if (s.charAt(0) === '−' || s.charAt(0) === '-' || s.charAt(0) === '+') {
      sinal = s.charAt(0) === '-' ? '−' : s.charAt(0);
      s = s.slice(1);
    }
    return sinal + '<span class="frac"><span class="num">' + s + '</span><span class="den">' + d + '</span></span>';
  }
  function rad(inner) {
    return '<span class="rad"><span class="rad-val">' + inner + '</span></span>';
  }

  var NOMES_SORTEIO_M = [
    'Lucas', 'Cauã', 'Heitor', 'Bento', 'Gael', 'Vitor', 'Ravi', 'Pedro',
    'Miguel', 'Arthur', 'Bernardo', 'Davi', 'Theo', 'Gabriel', 'Mateus',
    'Henrique', 'Felipe', 'Samuel', 'Eduardo', 'Murilo', 'Ivo'
  ];
  var NOMES_SORTEIO_F = [
    'Sofia', 'Duda', 'Lívia', 'Yasmin', 'Clara', 'Manu', 'Nina', 'Helena',
    'Alice', 'Laura', 'Valentina', 'Isabela', 'Cecília', 'Beatriz', 'Lorena',
    'Giovanna', 'Melissa', 'Mariana', 'Ester', 'Júlia', 'Hellen'
  ];
  var NOMES_SORTEIO = NOMES_SORTEIO_M.concat(NOMES_SORTEIO_F);

  var PAPEIS = [
    { id: 'estrategista', nome: 'Estrategista', desc: 'Identifica simetrias, eixos e ângulos ocultos nas fendas.', bonus: { olho: 4, mente: 3, cintura: 2, sintonia: 3 } },
    { id: 'decifrador', nome: 'Decifrador(a)', desc: 'Mestre em inteiros, frações, decimais e códigos algébricos.', bonus: { olho: 3, mente: 4, cintura: 3, sintonia: 2 } },
    { id: 'destemido', nome: 'Destemido(a)', desc: 'Mantém a calma diante das distorções e protege a energia da turma.', bonus: { olho: 2, mente: 3, cintura: 4, sintonia: 3 } },
    { id: 'agregador', nome: 'Agregador(a)', desc: 'Carrega o Golpe em Grupo mais rápido unindo a turma contra a Liga.', bonus: { olho: 3, mente: 2, cintura: 3, sintonia: 4 } }
  ];

  var INSIGNIAS = [
    { id: 'prisma', nome: 'Prisma Fantasma', cor: '#06b6d4', icone: '🔷' },
    { id: 'raio', nome: 'Sinal Relâmpago', cor: '#8b5cf6', icone: '⚡' },
    { id: 'bussola', nome: 'Bússola Cartesiana', cor: '#f59e0b', icone: '🧭' },
    { id: 'escudo', nome: 'Escudo de Sintonia', cor: '#10b981', icone: '🛡️' }
  ];

  var PROTAGONISTAS = [
    { id: 'heroi-01', genero: 'm', rotulo: 'Explorador Urbano', img: '../assets/img/jogo-8ano/heroi-01.png', corFundo: '#0ea5e9', corDestaque: '#38bdf8' },
    { id: 'heroi-02', genero: 'f', rotulo: 'Mente Brilhante', img: '../assets/img/jogo-8ano/heroi-02.png', corFundo: '#8b5cf6', corDestaque: '#c084fc' },
    { id: 'heroi-03', genero: 'm', rotulo: 'Skatista da Cidade', img: '../assets/img/jogo-8ano/heroi-03.png', corFundo: '#f97316', corDestaque: '#fb923c' },
    { id: 'heroi-04', genero: 'f', rotulo: 'Capitã da Turma', img: '../assets/img/jogo-8ano/heroi-04.png', corFundo: '#10b981', corDestaque: '#34d399' },
    { id: 'heroi-05', genero: 'm', rotulo: 'Gênio dos Códigos', img: '../assets/img/jogo-8ano/heroi-05.png', corFundo: '#e11d48', corDestaque: '#fb7185' },
    { id: 'heroi-06', genero: 'f', rotulo: 'Artista de Sinais', img: '../assets/img/jogo-8ano/heroi-06.png', corFundo: '#eab308', corDestaque: '#fde047' }
  ];

  var AMIGOS_BASE = [
    { id: 'taina', nome: 'Tainá', alt: 'Duda', papel: 'Radar Geométrico', img: '../assets/img/jogo-8ano/amigo-taina.png', cor: '#06b6d4', golpe: 'Varredura Óptica (elimina 1 alternativa errada)' },
    { id: 'breno', nome: 'Breno', alt: 'Rafa', papel: 'Improvisador Tech', img: '../assets/img/jogo-8ano/amigo-breno.png', cor: '#f97316', golpe: 'Curto-Circuito Genial (causa dano extra no vilão)' },
    { id: 'malu', nome: 'Malu', alt: 'Lívia', papel: 'Coração da Turma', img: '../assets/img/jogo-8ano/amigo-malu.png', cor: '#f59e0b', golpe: 'Pulso de Sintonia (recupera +25 de Energia)' }
  ];

  /* 6 Grandes Fases (1 por Livro / Eixo Temático de 2027) */
  var REGIOES = [
    { fase: 1, nome: 'Parque do Zero Absoluto', livro: 1, eixo: 'O ser humano e o mundo', ref: 'Livro 1 • Matemática (Caps. 1–5) & Geometria (Cap. 1)', x: 18, y: 66, raio: 20, jogavel: true, habilidade: 'Espelho Cartesiano' },
    { fase: 2, nome: 'Galeria dos Espelhos Giratórios', livro: 2, eixo: 'Diversidade em foco', ref: 'Livro 2 • Matemática (Caps. 6–9) & Geometria (Cap. 2)', x: 40, y: 48, raio: 19, jogavel: true, habilidade: 'Prisma Rotacional' },
    { fase: 3, nome: 'Torre dos Feixes Tortos', livro: 3, eixo: 'Mundos conectados', ref: 'Livro 3 • Matemática (Caps. 10–11) & Geometria (Cap. 3)', x: 52, y: 22, raio: 19, jogavel: true, habilidade: 'Alinhador Bissetor' },
    { fase: 4, nome: 'Oficina da Balança', livro: 4, eixo: 'Construções e expansões', ref: 'Livro 4 • Matemática (Caps. 12–13) & Geometria (Cap. 4)', x: 64, y: 50, raio: 18, jogavel: true, habilidade: 'Balança Quântica' },
    { fase: 5, nome: 'Feira das Proporções', livro: 5, eixo: 'Entre redes e relações', ref: 'Livro 5 • Matemática (Caps. 14–18) & Geometria (Caps. 5–6)', x: 76, y: 74, raio: 19, jogavel: true, habilidade: 'Escala Exata' },
    { fase: 6, nome: 'Observatório Central', livro: 6, eixo: 'Cenários de transformação', ref: 'Livro 6 • Matemática (Caps. 18–20) & Geometria (Cap. 7)', x: 84, y: 24, raio: 21, jogavel: true, habilidade: 'Guardião do Sinal' }
  ];

  var FASE_1 = {
    numero: 1,
    titulo: 'Fase 1 — Parque do Zero Absoluto',
    referencia: 'Livro 1 • O ser humano e o mundo • Matemática (Mód. 1–25) & Geometria (Mód. 1–5)',
    cenarioInterditado: '../assets/img/jogo-7ano/cenario-fase-01-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-7ano/cenario-fase-01-restaurado.jpg',
    vilao: {
      nome: 'Barão do Zero Absoluto',
      titulo: 'Liga dos Trapaceiros • Fenda 1',
      img: '../assets/img/jogo-7ano/vilao-barao-zero.png',
      energiaMax: 100
    },
    cenasIntro: [
      { falante: 'breno', lado: 'esq', texto: 'Gente, tá 32 graus no verão e o carrossel do parque simplesmente CONGELOU! Meu termômetro do celular travou em −18 °C!' },
      { falante: 'taina', lado: 'esq', texto: 'Olha pro céu, {BRENO}! Aquela fenda azul-violeta está sugando o calor do bairro inteiro... e tem um sujeito de casaco gigante rindo ali no meio!' },
      { falante: 'vilao', lado: 'dir', texto: 'MUAHAHA! Saudações, meros adolescentes! Eu sou o Barão do Zero Absoluto, da Liga dos Trapaceiros! Enquanto a Fenda 1 estiver aberta, tudo vai cair abaixo de zero!' },
      { falante: 'malu', lado: 'esq', texto: '{HERO}, a gente precisa fechar essa fenda antes que meus pais perguntem por que está nevando na praça! O sensor da {TAINA} captou 3 cristais desalinhados no plano cartesiano.' },
      { falante: 'taina', lado: 'esq', texto: 'É isso! Se aplicarmos a simetria certa no plano cartesiano, o núcleo da Fenda 1 expõe o escudo do Barão. {HERO}, assume o Espelho Cartesiano!' }
    ],
    duelo: [
      {
        tema: 'Números Inteiros & Reta (Cap. 1)',
        falaVilao: '“Meu termômetro marcou −14 °C e caiu mais 9 °C! Qual temperatura atingi agora?”',
        enunciado: 'Uma temperatura estava em <strong>−14 °C</strong> e sofreu uma queda de <strong>9 °C</strong>. Qual é a nova temperatura?',
        opcoes: ['−23 °C', '−5 °C', '+5 °C', '+23 °C'],
        correta: 0,
        dica: 'Queda significa subtrair: −14 − 9 = −23 °C.'
      },
      {
        tema: 'Operações com Inteiros I (Cap. 2)',
        falaVilao: '“Tente quebrar meu escudo de gelo calculando (−7) − (−12) + (−8)!”',
        enunciado: 'Qual é o valor de <strong>(−7) − (−12) + (−8)</strong>?',
        opcoes: ['−3', '+13', '−27', '+3'],
        correta: 0,
        dica: '−(−12) = +12. Logo −7 + 12 − 8 = +5 − 8 = −3.'
      },
      {
        tema: 'Potenciação e Raiz em ℤ (Cap. 3)',
        falaVilao: '“Vou congelar vocês com a armadilha dos parênteses: (−4)² + (−2)³!”',
        enunciado: 'Calcule <strong>(−4)<sup>2</sup> + (−2)<sup>3</sup></strong>:',
        opcoes: ['+8', '−24', '+24', '−8'],
        correta: 0,
        dica: '(−4)² = +16 (expoente par) e (−2)³ = −8 (expoente ímpar): 16 − 8 = +8.'
      },
      {
        tema: 'Fatoração Prima (Cap. 4)',
        falaVilao: '“A trava térmica só abre com a decomposição prima exata de 72!”',
        enunciado: 'Qual é a decomposição em fatores primos do número <strong>72</strong>?',
        opcoes: ['2³ · 3²', '2² · 3³', '2⁴ · 3', '8 · 9'],
        correta: 0,
        dica: '72 = 8 · 9 = 2³ · 3².'
      },
      {
        tema: 'MMC e MDC (Cap. 5)',
        falaVilao: '“Último golpe! Meus dois congeladores disparam a cada 12 s e 18 s. Em quantos segundos disparam juntos?”',
        enunciado: 'Dois dispositivos disparam juntos agora, com ciclos de <strong>12 s</strong> e <strong>18 s</strong>. Em quantos segundos dispararão juntos novamente?',
        opcoes: ['36 segundos', '6 segundos', '30 segundos', '72 segundos'],
        correta: 0,
        dica: 'Encontros periódicos usam MMC: MMC(12, 18) = 36 s.'
      }
    ],
    cenasVitoria: [
      { falante: 'vilao', lado: 'dir', texto: 'NÃÃÃO! Meu termômetro subiu para +28 °C! Como vocês dominam inteiros, simetria e MMC desse jeito?! A Liga dos Trapaceiros ainda vai dar o troco!' },
      { falante: 'malu', lado: 'esq', texto: 'Olha o parque! O gelo derreteu e o carrossel voltou a girar com as luzes quentes! Você mandou MUITO bem, {HERO}!' },
      { falante: 'taina', lado: 'esq', texto: 'E olha o que caiu do casaco dele: um bilhete refletido ao contrário apontando para a Galeria dos Espelhos Giratórios. A Fenda 2 já abriu!' }
    ],
    recompensa: { habilidade: 'Espelho Cartesiano', bonus: { olho: 2, mente: 2, cintura: 1, sintonia: 1 } }
  };

  var FASE_2 = {
    numero: 2,
    titulo: 'Fase 2 — Galeria dos Espelhos Giratórios',
    referencia: 'Livro 2 • Diversidade em foco • Matemática (Mód. 26–45) & Geometria (Mód. 6–9)',
    cenarioInterditado: '../assets/img/jogo-7ano/cenario-fase-02-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-7ano/cenario-fase-02-restaurado.jpg',
    vilao: {
      nome: 'Ilusionista dos Espelhos',
      titulo: 'Liga dos Trapaceiros • Fenda 2',
      img: '../assets/img/jogo-7ano/vilao-ilusionista.png',
      energiaMax: 100
    },
    cenasIntro: [
      { falante: 'malu', lado: 'esq', texto: 'Ai, fiquei tonta só de entrar na galeria! Os quadros estão de ponta-cabeça e o piso xadrez está flutuando no teto!' },
      { falante: 'vilao', lado: 'dir', texto: 'Bem-vindos ao meu labirinto de reflexões, crianças! Eu sou a Ilusionista dos Espelhos! Aqui, ninguém sabe onde é esquerda, direita, cima ou baixo!' },
      { falante: 'breno', lado: 'esq', texto: 'Eu tentei andar em linha reta e saí no banheiro feminino duas vezes! {HERO}, me ajuda!' },
      { falante: 'taina', lado: 'esq', texto: 'Calma! A fenda está rodando a sala inteira por isometrias — translação e rotação de 90°! {HERO}, encaixa a peça-chave no Prisma Rotacional para travar os espelhos!' }
    ],
    duelo: [
      {
        tema: 'Soma de Racionais (Cap. 6)',
        falaVilao: '“Junte meus dois fragmentos de vidro: (' + f('−3', 4) + ') + (' + f('+5', 6) + ')!”',
        enunciado: 'Calcule <strong>(' + f('−3', 4) + ') + (' + f('+5', 6) + ')</strong> na forma irredutível:',
        opcoes: [f('+1', 12), f('−1', 12), f('+2', 10), f('+19', 12)],
        correta: 0,
        dica: 'MMC(4, 6) = 12 ⇒ ' + f('−9', 12) + ' + ' + f(10, 12) + ' = ' + f('+1', 12) + '.'
      },
      {
        tema: 'Divisão de Racionais (Cap. 7)',
        falaVilao: '“Vou inverter seus sentidos com (' + f('−4', 5) + ') ÷ (' + f('+8', 15) + ')!”',
        enunciado: 'Calcule <strong>(' + f('−4', 5) + ') ÷ (' + f('+8', 15) + ')</strong> na forma irredutível:',
        opcoes: [f('−3', 2), f('+3', 2), f('−32', 75), f('−2', 3)],
        correta: 0,
        dica: '(' + f('−4', 5) + ') · ' + f(15, 8) + ' = ' + f('−60', 40) + ' = ' + f('−3', 2) + '.'
      },
      {
        tema: 'Expoente Negativo (Cap. 8)',
        falaVilao: '“Gire o espelho ao contrário: quanto vale (' + f(2, 3) + ')<sup>−2</sup>?”',
        enunciado: 'Qual é o valor de <strong>(' + f(2, 3) + ')<sup>−2</sup></strong>?',
        opcoes: [f(9, 4), f('−9', 4), f(4, 9), f('−4', 9)],
        correta: 0,
        dica: 'Expoente negativo inverte a base sem trocar o sinal: (' + f(3, 2) + ')<sup>2</sup> = ' + f(9, 4) + '.'
      },
      {
        tema: 'Notação Científica (Cap. 9)',
        falaVilao: '“A espessura do meu espelho mágico é 0,00048 m. Escreva em notação científica!”',
        enunciado: 'Como escrevemos <strong>0,00048</strong> em notação científica?',
        opcoes: ['4,8 · 10<sup>−4</sup>', '48 · 10<sup>−5</sup>', '4,8 · 10<sup>4</sup>', '0,48 · 10<sup>−3</sup>'],
        correta: 0,
        dica: 'Deslocando 4 casas para a direita: 4,8 · 10<sup>−4</sup>.'
      },
      {
        tema: 'Radiciação em ℚ (Cap. 9)',
        falaVilao: '“Último reflexo! Calcule ' + rad(f(25, 36)) + ' + ' + f(1, 6) + ' se for capaz!”',
        enunciado: 'Calcule <strong>' + rad(f(25, 36)) + ' + ' + f(1, 6) + '</strong>:',
        opcoes: ['1', f(6, 36), f(26, 36), f(2, 3)],
        correta: 0,
        dica: rad(f(25, 36)) + ' = ' + f(5, 6) + '; somando ' + f(1, 6) + ' obtemos ' + f(6, 6) + ' = 1.'
      }
    ],
    cenasVitoria: [
      { falante: 'vilao', lado: 'dir', texto: 'Impossível! Vocês desfizeram todas as minhas rotações e ainda simplificaram minhas frações! Mas o Mestre dos Feixes Tortos já tomou a Torre!' },
      { falante: 'breno', lado: 'esq', texto: 'Ufa! O chão voltou pro lugar e os quadros pararam de girar! {HERO}, você é oficialmente nosso GPS oficial!' },
      { falante: 'taina', lado: 'esq', texto: 'Olha pela janela: os holofotes da Torre estão disparando raios tortos pro céu inteiro. Bora para a Fenda 3!' }
    ],
    recompensa: { habilidade: 'Prisma Rotacional', bonus: { olho: 2, mente: 2, cintura: 1, sintonia: 1 } }
  };

  var FASE_3 = {
    numero: 3,
    titulo: 'Fase 3 — Torre dos Feixes Tortos',
    referencia: 'Livro 3 • Mundos conectados • Matemática (Mód. 46–64) & Geometria (Mód. 10–13)',
    cenarioInterditado: '../assets/img/jogo-7ano/cenario-fase-03-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-7ano/cenario-fase-03-restaurado.jpg',
    vilao: {
      nome: 'Mestre dos Feixes Tortos',
      titulo: 'Liga dos Trapaceiros • Fenda 3',
      img: '../assets/img/jogo-7ano/vilao-mestre-feixes.png',
      energiaMax: 100
    },
    cenasIntro: [
      { falante: 'breno', lado: 'esq', texto: 'Nossa, o sinal do Wi-Fi da cidade inteira virou discada dos anos 90! Os holofotes da torre estão apontando pra todo lado!' },
      { falante: 'vilao', lado: 'dir', texto: 'BZZZT! Chegaram tarde, heróis de mochila! Eu sou o Mestre dos Feixes Tortos! Desregulei todos os ângulos da torre e baguncei a vírgula de cada orçamento!' },
      { falante: 'malu', lado: 'esq', texto: 'Que loucura! Até o placar da praça tá somando centavos errado! {HERO}, como a gente realinha os refletores?' },
      { falante: 'taina', lado: 'esq', texto: 'Pelos ângulos opostos pelo vértice e pela bissetriz! Se acertarmos a abertura exata no Alinhador Bissetor, o feixe principal neutraliza a Fenda 3!' }
    ],
    duelo: [
      {
        tema: 'Adição e Subtração Decimal (Cap. 10)',
        falaVilao: '“Embaralhei a bateria da torre: calcule 12,4 − 4,85!”',
        enunciado: 'Calcule <strong>12,4 − 4,85</strong>:',
        opcoes: ['7,55', '8,45', '7,65', '8,55'],
        correta: 0,
        dica: 'Complete com zero: 12,40 − 4,85 = 7,55.'
      },
      {
        tema: 'Multiplicação Decimal (Cap. 10)',
        falaVilao: '“Ajuste a potência do feixe multiplicando 1,5 · 0,4!”',
        enunciado: 'Quanto vale <strong>1,5 · 0,4</strong>?',
        opcoes: ['0,6', '6,0', '0,06', '1,9'],
        correta: 0,
        dica: '15 · 4 = 60 com 2 casas decimais ⇒ 0,60 = 0,6.'
      },
      {
        tema: 'Divisão Decimal (Cap. 10)',
        falaVilao: '“Corte o sinal dividindo 4,8 ÷ 0,12!”',
        enunciado: 'Qual é o quociente exato de <strong>4,8 ÷ 0,12</strong>?',
        opcoes: ['40', '4', '0,4', '400'],
        correta: 0,
        dica: 'Igualando casas: 4,80 ÷ 0,12 = 480 ÷ 12 = 40.'
      },
      {
        tema: 'Linguagem Algébrica (Cap. 11)',
        falaVilao: '“Decifre minha senha: o dobro de um número somado a 7, quando x = 6!”',
        enunciado: 'Qual é o valor numérico da expressão <strong>2x + 7</strong> para <strong>x = 6</strong>?',
        opcoes: ['19', '26', '15', '13'],
        correta: 0,
        dica: '2 · 6 + 7 = 12 + 7 = 19.'
      },
      {
        tema: 'Princípio da Igualdade (Cap. 11)',
        falaVilao: '“Última trava! Equilibre a balança da antena: 3x + 5 = 23!”',
        enunciado: 'Na igualdade <strong>3x + 5 = 23</strong>, qual é o valor de <strong>x</strong>?',
        opcoes: ['6', '9', '18', '5'],
        correta: 0,
        dica: 'Subtraia 5 dos dois lados (3x = 18) e divida por 3 (x = 6).'
      }
    ],
    cenasVitoria: [
      { falante: 'vilao', lado: 'dir', texto: 'NÃO! Meus feixes ficaram perfeitamente alinhados e a Fenda 3 fechou! A Liga dos Trapaceiros ainda guarda 3 fendas secretas nos próximos livros!' },
      { falante: 'taina', lado: 'esq', texto: 'Sinal restaurado em 100%! E olha o mapa: metade da cidade já voltou ao normal com as cores do pôr do sol!' },
      { falante: 'malu', lado: 'esq', texto: 'Três fendas fechadas, {HERO}! Quando chegarmos ao Livro 4, a Oficina da Balança vai ser nossa!' }
    ],
    recompensa: { habilidade: 'Alinhador Bissetor', bonus: { olho: 2, mente: 2, cintura: 2, sintonia: 1 } }
  };

  var FASE_4 = {
    numero: 4,
    titulo: 'Fase 4 — Oficina da Balança',
    referencia: 'Livro 4 • Construções e expansões • Matemática (Mód. 65–80) & Geometria (Mód. 14–16)',
    cenarioInterditado: '../assets/img/jogo-7ano/cenario-fase-04-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-7ano/cenario-fase-04-restaurado.jpg',
    vilao: {
      nome: 'Mestre das Balanças',
      titulo: 'Liga dos Trapaceiros • Fenda 4',
      img: '../assets/img/jogo-7ano/vilao-mestre-balancas.png',
      energiaMax: 110
    },
    cenasIntro: [
      { falante: 'breno', lado: 'esq', texto: 'Pessoal, as pontes levadiças da oficina estão todas tortas! Os contrapesos estão desequilibrados e os cabos cruzados em ângulos malucos!' },
      { falante: 'vilao', lado: 'dir', texto: 'HÁ-HÁ! Bem-vindos à minha Oficina da Balança! Eu sou o Mestre das Balanças! Sem equações, sistemas e paralelas perfeitas, ninguém equilibra os pratos desta cidade!' },
      { falante: 'taina', lado: 'esq', texto: 'Olha os dois trilhos paralelos cortados pelo cabo transversal, {HERO}! Se calibrarmos o ângulo colateral interno exato, a trava da Balança Quântica destrava!' },
      { falante: 'malu', lado: 'esq', texto: 'Bora lá, {HERO}! Ajusta o ângulo da transversal pra gente encarar o Mestre das Balanças de frente!' }
    ],
    duelo: [
      {
        tema: 'Equação do 1º Grau (Cap. 12)',
        falaVilao: '“Equilibre minha primeira balança: 4x + 7 = 2x + 25! Quanto pesa cada caixa x?”',
        enunciado: 'Qual é a raiz da equação <strong>4x + 7 = 2x + 25</strong>?',
        opcoes: ['x = 9', 'x = 16', 'x = 8', 'x = 6'],
        correta: 0,
        dica: '4x − 2x = 25 − 7 ⇒ 2x = 18 ⇒ x = 9.'
      },
      {
        tema: 'Equação com Parênteses (Cap. 12)',
        falaVilao: '“Dobre o peso com parênteses: 3(x − 2) = 21!”',
        enunciado: 'Resolva a equação <strong>3(x − 2) = 21</strong>:',
        opcoes: ['x = 9', 'x = 7', 'x = 5', 'x = 11'],
        correta: 0,
        dica: '3x − 6 = 21 ⇒ 3x = 27 ⇒ x = 9.'
      },
      {
        tema: 'Sistema de Equações (Cap. 13)',
        falaVilao: '“Duas engrenagens somam 20 dentes (x + y = 20) e diferem em 4 (x − y = 4). Quanto vale x?”',
        enunciado: 'No sistema <strong>x + y = 20</strong> e <strong>x − y = 4</strong>, qual é o valor de <strong>x</strong>?',
        opcoes: ['x = 12', 'x = 8', 'x = 16', 'x = 10'],
        correta: 0,
        dica: 'Somando as equações: 2x = 24 ⇒ x = 12 (e y = 8).'
      },
      {
        tema: 'Inequação do 1º Grau (Cap. 13)',
        falaVilao: '“Cuidado com o sinal negativo! Resolva −2x < −14!”',
        enunciado: 'Qual é o conjunto solução da inequação <strong>−2x &lt; −14</strong>?',
        opcoes: ['x > 7', 'x < 7', 'x > −7', 'x < −7'],
        correta: 0,
        dica: 'Multiplicando por −1, o sinal inverte: 2x > 14 ⇒ x > 7.'
      },
      {
        tema: 'Ângulos em Base 60 (Geo Cap. 4)',
        falaVilao: '“Trava final de precisão! Some meus dois giros: 28° 45′ + 15° 30′!”',
        enunciado: 'Calcule a soma em base 60: <strong>28° 45′ + 15° 30′</strong>:',
        opcoes: ['44° 15′', '43° 75′', '44° 25′', '43° 15′'],
        correta: 0,
        dica: '45′ + 30′ = 75′ = 1° 15′. Somando aos 43°: 44° 15′.'
      }
    ],
    cenasVitoria: [
      { falante: 'vilao', lado: 'dir', texto: 'IMPOSSÍVEL! Os pratos ficaram nivelados até o último minuto de grau! A Fenda 4 se fechou!' },
      { falante: 'breno', lado: 'esq', texto: 'Uhuuu! As pontes da oficina desceram suavemente e as oficinas voltaram a funcionar!' },
      { falante: 'taina', lado: 'esq', texto: 'Rastreei o próximo sinal fantasma: está vindo da Feira das Proporções! Alguém está bagunçando todos os preços e escalas do bairro!' }
    ],
    recompensa: { habilidade: 'Balança Quântica', bonus: { olho: 2, mente: 3, cintura: 2, sintonia: 1 } }
  };

  var FASE_5 = {
    numero: 5,
    titulo: 'Fase 5 — Feira das Proporções',
    referencia: 'Livro 5 • Entre redes e relações • Matemática (Mód. 81–125) & Geometria (Mód. 17–24)',
    cenarioInterditado: '../assets/img/jogo-7ano/cenario-fase-05-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-7ano/cenario-fase-05-restaurado.jpg',
    vilao: {
      nome: 'Vendedora de Milagres',
      titulo: 'Liga dos Trapaceiros • Fenda 5',
      img: '../assets/img/jogo-7ano/vilao-vendedor-milagres.png',
      energiaMax: 120
    },
    cenasIntro: [
      { falante: 'malu', lado: 'esq', texto: 'Gente, olha essas placas da feira: “Desconto de 20% que encarece o dobro”?! E a passarela triangular do coreto desabou porque uma viga encolheu!' },
      { falante: 'vilao', lado: 'dir', texto: 'Aproximem-se, jovens fregueses! Sou a Vendedora de Milagres! Com a Fenda 5 aberta, proporções, juros e áreas viram pura confusão — e eu fico com tudo!' },
      { falante: 'taina', lado: 'esq', texto: '{HERO}, primeiro precisamos reconstruir a treliça triangular da passarela usando a Condição de Existência de Triângulos! Escolhe a viga exata!' },
      { falante: 'breno', lado: 'esq', texto: 'Se a gente fechar esse triângulo, o estande dela perde o campo de força e a gente desmascara todos os golpes de porcentagem!' }
    ],
    duelo: [
      {
        tema: 'Proporções (Cap. 15)',
        falaVilao: '“Se 3 caixas custam R$ 24, na proporção ' + f(3, 24) + ' = ' + f(7, 'x') + ' quanto vou cobrar por 7 caixas?”',
        enunciado: 'Determine <strong>x</strong> na proporção <strong>' + f(3, 24) + ' = ' + f(7, 'x') + '</strong>:',
        opcoes: ['56', '48', '63', '28'],
        correta: 0,
        dica: '3x = 24 · 7 = 168 ⇒ x = 56.'
      },
      {
        tema: 'Regra de Três Inversa (Cap. 16)',
        falaVilao: '“A 60 km/h meu furgão entrega em 4 horas. Se eu acelerar para 80 km/h, quanto tempo levo?”',
        enunciado: 'A <strong>60 km/h</strong> um percurso leva <strong>4 horas</strong>. A <strong>80 km/h</strong>, levará:',
        opcoes: ['3 horas', '5,3 horas', '2 horas', '6 horas'],
        correta: 0,
        dica: 'Grandezas inversas: 80 · t = 60 · 4 = 240 ⇒ t = 3 horas.'
      },
      {
        tema: 'Desconto Percentual (Cap. 17)',
        falaVilao: '“Promoção relâmpago: item de R$ 200 com 25% de desconto! Qual é o preço real?”',
        enunciado: 'Um produto de <strong>R$ 200,00</strong> recebe <strong>25% de desconto</strong>. Qual é o preço final?',
        opcoes: ['R$ 150,00', 'R$ 175,00', 'R$ 50,00', 'R$ 160,00'],
        correta: 0,
        dica: '25% de 200 = 50 ⇒ 200 − 50 = R$ 150,00 (ou 200 · 0,75).'
      },
      {
        tema: 'Juros Simples (Cap. 17)',
        falaVilao: '“Empresto R$ 1.000 a 3% ao mês por 4 meses em juros simples! Quanto vou receber de juros?”',
        enunciado: 'Calcule os juros simples de <strong>C = R$ 1.000</strong>, taxa <strong>3% a.m.</strong> durante <strong>4 meses</strong>:',
        opcoes: ['R$ 120,00', 'R$ 1.120,00', 'R$ 30,00', 'R$ 400,00'],
        correta: 0,
        dica: 'J = C · i · t = 1000 · 0,03 · 4 = R$ 120,00.'
      },
      {
        tema: 'Área do Trapézio (Cap. 18)',
        falaVilao: '“Último truque! Qual a área do meu toldo em forma de trapézio com bases 10 m e 6 m e altura 5 m?”',
        enunciado: 'Calcule a área de um trapézio de bases <strong>10 m</strong> e <strong>6 m</strong> e altura <strong>5 m</strong>:',
        opcoes: ['40 m²', '80 m²', '30 m²', '50 m²'],
        correta: 0,
        dica: 'A = ' + f('(B + b) · h', 2) + ' = ' + f('(10 + 6) · 5', 2) + ' = ' + f(80, 2) + ' = 40 m².'
      }
    ],
    cenasVitoria: [
      { falante: 'vilao', lado: 'dir', texto: 'NÃO! Meus truques de porcentagem e regra de três foram todos desmascarados! Só o Arquiteto do Sinal no Observatório Central pode nos salvar agora!' },
      { falante: 'malu', lado: 'esq', texto: 'Olha a feira cheia de cor, música e preços justos de novo! A Fenda 5 fechou!' },
      { falante: 'taina', lado: 'esq', texto: 'Só falta UMA fenda, {HERO}: o Observatório Central! O líder da Liga dos Trapaceiros está esperando a gente lá no topo!' }
    ],
    recompensa: { habilidade: 'Escala Exata', bonus: { olho: 2, mente: 3, cintura: 2, sintonia: 2 } }
  };

  var FASE_6 = {
    numero: 6,
    titulo: 'Fase 6 — Observatório Central (Grande Final)',
    referencia: 'Livro 6 • Cenários de transformação • Matemática (Mód. 126–150) & Geometria (Mód. 25–30)',
    cenarioInterditado: '../assets/img/jogo-7ano/cenario-fase-06-interditado.jpg',
    cenarioRestaurado: '../assets/img/jogo-7ano/cenario-fase-06-restaurado.jpg',
    vilao: {
      nome: 'Arquiteto do Sinal',
      titulo: 'Líder da Liga dos Trapaceiros • Fenda Final',
      img: '../assets/img/jogo-7ano/vilao-arquiteto-sinal.png',
      energiaMax: 130
    },
    cenasIntro: [
      { falante: 'breno', lado: 'esq', texto: 'Chegamos ao topo do Observatório Central! A cúpula gigante está girando no vazio e a Fenda 6 cobre o céu inteiro!' },
      { falante: 'vilao', lado: 'dir', texto: 'Enfim nos encontramos, {HERO}! Eu sou o Arquiteto do Sinal, o cérebro por trás das 6 Fendas! Volume, estatística, probabilidade e polígonos... ninguém jamais fechou o núcleo do Observatório!' },
      { falante: 'taina', lado: 'esq', texto: 'A cúpula só trava se formarmos o polígono regular exato cujo ângulo interno mede 120°! {HERO}, ajusta o número de lados no anel do Observatório!' },
      { falante: 'malu', lado: 'esq', texto: 'A turma inteira está com você, {HERO}! Vamos fechar a última fenda e salvar a cidade de vez!' }
    ],
    duelo: [
      {
        tema: 'Volume e Capacidade (Cap. 18)',
        falaVilao: '“Meu reservatório do Observatório mede 3 dm × 4 dm × 5 dm. Quantos litros cabem nele?”',
        enunciado: 'Um reservatório de <strong>3 dm × 4 dm × 5 dm</strong> tem capacidade máxima de:',
        opcoes: ['60 litros', '12 litros', '600 litros', '6 litros'],
        correta: 0,
        dica: 'V = 3 · 4 · 5 = 60 dm³. Como 1 dm³ = 1 L, cabem 60 litros.'
      },
      {
        tema: 'Probabilidade (Cap. 19)',
        falaVilao: '“Em um painel com 12 botões (3 verdes e 9 roxos), qual a probabilidade de apertar um verde ao acaso?”',
        enunciado: 'Num conjunto de <strong>12 botões</strong> com <strong>3 verdes</strong>, a probabilidade de sortear um verde é:',
        opcoes: [f(1, 4) + ' (25%)', f(1, 3) + ' (33%)', f(3, 9) + ' (33%)', f(1, 12) + ' (8%)'],
        correta: 0,
        dica: 'P = ' + f(3, 12) + ' = ' + f(1, 4) + ' = 0,25 = 25%.'
      },
      {
        tema: 'Média e Mediana (Cap. 20)',
        falaVilao: '“Meus 5 sensores marcaram 6, 10, 4, 12 e 8. Qual é a mediana dessas leituras?”',
        enunciado: 'Qual é a <strong>mediana</strong> do conjunto de dados <strong>{6, 10, 4, 12, 8}</strong>?',
        opcoes: ['8', '4', '10', '6'],
        correta: 0,
        dica: 'Ordenando: 4, 6, 8, 10, 12. O termo central (mediana) é 8.'
      },
      {
        tema: 'Gráfico de Setores (Cap. 20)',
        falaVilao: '“Se 20% da energia do Observatório vai para o radar, qual ângulo central isso ocupa no gráfico de setores?”',
        enunciado: 'Em um gráfico de setores, <strong>20%</strong> do total corresponde a um ângulo central de:',
        opcoes: ['72°', '20°', '90°', '36°'],
        correta: 0,
        dica: '20% de 360° = 0,20 · 360° = 72°.'
      },
      {
        tema: 'Circunferência e π (Geo Cap. 7)',
        falaVilao: '“Golpe derradeiro! A cúpula circular tem raio 10 m. Usando π = 3,14, qual é seu comprimento C?”',
        enunciado: 'Usando <strong>π = 3,14</strong>, qual é o comprimento de uma circunferência de raio <strong>10 m</strong>?',
        opcoes: ['62,8 m', '31,4 m', '314 m', '20 m'],
        correta: 0,
        dica: 'C = 2 · π · r = 2 · 3,14 · 10 = 62,8 m.'
      }
    ],
    cenasVitoria: [
      { falante: 'vilao', lado: 'dir', texto: 'NÃO PODE SER! Todas as seis fendas foram seladas com perfeição matemática! A Liga dos Trapaceiros... se rende!' },
      { falante: 'taina', lado: 'esq', texto: 'CONSEGUIMOS! A cúpula do Observatório voltou a brilhar e o céu inteiro da cidade está limpo de novo!' },
      { falante: 'breno', lado: 'esq', texto: '{HERO}, você dominou todos os 6 Livros do 7º Ano e fechou todas as Fendas do Sinal Fantasma!' },
      { falante: 'malu', lado: 'esq', texto: 'Guardião do Sinal oficial da CMAT! Parabéns pela campanha épica — a cidade está salva graças à sua equipe!' }
    ],
    recompensa: { habilidade: 'Guardião do Sinal', bonus: { olho: 3, mente: 3, cintura: 3, sintonia: 3 } }
  };

  window.CMAT_SF_DADOS = {
    NOMES_SORTEIO: NOMES_SORTEIO,
    NOMES_SORTEIO_M: NOMES_SORTEIO_M,
    NOMES_SORTEIO_F: NOMES_SORTEIO_F,
    PAPEIS: PAPEIS,
    INSIGNIAS: INSIGNIAS,
    PROTAGONISTAS: PROTAGONISTAS,
    AMIGOS_BASE: AMIGOS_BASE,
    REGIOES: REGIOES,
    FASES: { 1: FASE_1, 2: FASE_2, 3: FASE_3, 4: FASE_4, 5: FASE_5, 6: FASE_6 }
  };
})();
