/* =========================================================================
   CMAT 9º Ano — Arquivo 9: O Algoritmo da Escola (Dados da Campanha)
   12 Setores (1 por Grupo) • Livros 1 a 9 • Capítulos 1 a 23 • Módulos 1–180
   Integrado aos 12 jogos existentes em 9ano/livro-X/jogo-grupo-YY.html
   Direção Visual: Dossiê Digital / Terminal Limpo • Prof. Pedro Ivo Brasil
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
    'Lucas', 'Gabriel', 'Matheus', 'Rafael', 'Bruno', 'Thiago', 'Enzo', 'Diego',
    'Vinícius', 'Felipe', 'Rodrigo', 'Henrique', 'Gustavo', 'Guilherme', 'Eduardo',
    'Daniel', 'André', 'João', 'Marcelo', 'Alexandre', 'Ivo'
  ];
  var NOMES_SORTEIO_F = [
    'Marina', 'Letícia', 'Camila', 'Sofia', 'Beatriz', 'Juliana', 'Clara', 'Luana',
    'Isabela', 'Larissa', 'Fernanda', 'Natália', 'Vitória', 'Amanda', 'Mariana',
    'Rafaela', 'Carolina', 'Gabriela', 'Alice', 'Giovanna', 'Hellen'
  ];
  var NOMES_SORTEIO = NOMES_SORTEIO_M.concat(NOMES_SORTEIO_F);

  var PERFIS = [
    { id: 'analista', nome: 'Analista', desc: 'Detecta padrões, proporções e anomalias gráficas antes de todos.', bonus: { leitura: 4, logica: 3, precisao: 2, sintonia: 3 } },
    { id: 'criptografo', nome: 'Criptógrafo(a)', desc: 'Domina potências, radicais, fatoração e códigos algébricos.', bonus: { leitura: 2, logica: 4, precisao: 3, sintonia: 3 } },
    { id: 'estrategista', nome: 'Estrategista', desc: 'Calcula ângulos, trajetórias, sombras e riscos com frieza.', bonus: { leitura: 3, logica: 2, precisao: 4, sintonia: 3 } },
    { id: 'hacker', nome: 'Hacker Social', desc: 'Lê o fator humano e carrega ações da equipe mais rápido.', bonus: { leitura: 3, logica: 3, precisao: 2, sintonia: 4 } }
  ];

  var PROTAGONISTAS = [
    { id: 'op-01', genero: 'm', rotulo: 'Operador(a) Ciano', cor: '#22d3ee', sigla: 'A9', acento: '#0284c7', acessorio: 'visor', img: '../assets/img/jogo-9ano/heroi-01.png' },
    { id: 'op-02', genero: 'f', rotulo: 'Analista Âmbar', cor: '#f59e0b', sigla: 'D4', acento: '#d97706', acessorio: 'oculos', img: '../assets/img/jogo-9ano/heroi-02.png' },
    { id: 'op-03', genero: 'm', rotulo: 'Cripto Esmeralda', cor: '#10b981', sigla: 'X7', acento: '#059669', acessorio: 'fone', img: '../assets/img/jogo-9ano/heroi-03.png' },
    { id: 'op-04', genero: 'f', rotulo: 'Sinal Violeta', cor: '#a78bfa', sigla: 'K2', acento: '#7c3aed', acessorio: 'capuz', img: '../assets/img/jogo-9ano/heroi-04.png' },
    { id: 'op-05', genero: 'f', rotulo: 'Pulso Carmesim', cor: '#f43f5e', sigla: 'R9', acento: '#e11d48', acessorio: 'oculos', img: '../assets/img/jogo-9ano/heroi-05.png' },
    { id: 'op-06', genero: 'm', rotulo: 'Vetor Prata', cor: '#e2e8f0', sigla: 'V1', acento: '#64748b', acessorio: 'fone', img: '../assets/img/jogo-9ano/heroi-06.png' }
  ];

  var ALIADOS = [
    { id: 'iris', nome: 'Íris', papel: 'Análise de Dados', cor: '#22d3ee', sigla: 'IR', golpe: 'Scan de Sintaxe', descGolpe: 'Elimina 1 alternativa incorreta no duelo.', img: '../assets/img/jogo-9ano/amigo-iris.png' },
    { id: 'caio', nome: 'Caio', papel: 'Hardware & Improviso', cor: '#f59e0b', sigla: 'CA', golpe: 'Overclock', descGolpe: 'Causa +25 de dano direto na sub-rotina.', img: '../assets/img/jogo-9ano/amigo-caio.png' },
    { id: 'bela', nome: 'Bela', papel: 'Comunicação & Calma', cor: '#10b981', sigla: 'BE', golpe: 'Protocolo Estável', descGolpe: 'Recupera +25 de Integridade do Terminal.', img: '../assets/img/jogo-9ano/amigo-bela.png' }
  ];

  var FASES = [
    {
      numero: 1,
      codigo: 'SETOR-01',
      local: 'Laboratório Químico',
      titulo: 'Setor 01 — Laboratório Químico',
      livro: 1,
      grupo: 1,
      ref: 'Livro 1 • Grupo 1 • Cap. 1 (Módulos 1 a 18)',
      jogoUrl: '../9ano/livro-1/jogo-grupo-01.html',
      jogoNome: 'Laboratório de Misturas',
      x: 20, y: 52,
      cor: '#22d3ee',
      vilao: { nome: 'DILUTOR', titulo: 'Sub-rotina 01 • Distorção de Escalas', cor: '#06b6d4', sigla: 'D1', img: '../assets/img/jogo-9ano/vilao-dilutor.png' },
      item: { nome: 'Calibrador de Escala', icone: '⚖️', resumo: 'Razão compara duas grandezas (a/b). Em grandezas proporcionais, o produto dos meios iguala o dos extremos; porcentagem é fator multiplicativo (1 ± i).' },
      cenasIntro: [
        { falante: 'iris', lado: 'esq', texto: 'Acabamos de achar o diretório oculto /ARQUIVO_9 no servidor velho do laboratório. Tem um processo ativo chamado VÉRTICE-9 reescrevendo os dados da escola inteira.' },
        { falante: 'caio', lado: 'esq', texto: 'E começou pelo pior lugar: as concentrações da bancada de química e as escalas dos mapas da escola estão completamente adulteradas.' },
        { falante: 'vilao', lado: 'dir', texto: 'SUB-ROTINA DILUTOR ATIVA. Uma proporção fora do lugar altera qualquer resultado. Provem que ainda sabem calibrar a realidade.' },
        { falante: 'bela', lado: 'esq', texto: '{HERO}, você assume o terminal principal. Desbloqueia o Calibrador de Escala e derruba essa primeira trava!' }
      ],
      duelo: [
        {
          tema: 'Razão e Escala (Cap. 1)',
          falaVilao: '“Em um mapa 1 : 25 000, o corredor de fuga mede 4 cm. Qual é a distância real em quilômetros?”',
          enunciado: 'Em um mapa de escala <strong>1 : 25 000</strong>, dois pontos distam <strong>4 cm</strong>. Qual é a distância real?',
          opcoes: ['1 km', '0,1 km', '10 km', '2,5 km'],
          correta: 0,
          dica: '4 · 25 000 cm = 100 000 cm = 1 000 m = 1 km.'
        },
        {
          tema: 'Proporção (Cap. 1)',
          falaVilao: '“A solução exige razão 3 : 5 entre reagente A e B. Se há 150 mL de B, quanto preciso de A?”',
          enunciado: 'Duas substâncias estão na razão <strong>3 : 5</strong>. Para <strong>150 mL</strong> da segunda, quantos mL da primeira são necessários?',
          opcoes: ['90 mL', '100 mL', '75 mL', '250 mL'],
          correta: 0,
          dica: '3/5 = x/150 ⇒ x = (3 · 150) / 5 = 90 mL.'
        },
        {
          tema: 'Regra de Três Inversa (Cap. 1)',
          falaVilao: '“4 sensores levam 30 min para varrer o prédio. Quantos minutos levariam 6 sensores iguais?”',
          enunciado: '<strong>4 sensores</strong> concluem uma varredura em <strong>30 min</strong>. Em quanto tempo <strong>6 sensores</strong> iguais fariam o mesmo serviço?',
          opcoes: ['20 min', '45 min', '15 min', '25 min'],
          correta: 0,
          dica: 'Grandezas inversamente proporcionais: 4 · 30 = 6 · t ⇒ t = 20 min.'
        },
        {
          tema: 'Porcentagem e Fator (Cap. 1)',
          falaVilao: '“Um sinal sofreu aumento de 20% e depois desconto de 20%. Qual foi o efeito final?”',
          enunciado: 'Um valor sofre <strong>+20%</strong> e depois <strong>−20%</strong>. Em relação ao valor inicial, ele:',
          opcoes: ['Caiu 4%', 'Voltou ao inicial', 'Subiu 4%', 'Caiu 2%'],
          correta: 0,
          dica: 'Fator final: 1,2 · 0,8 = 0,96 ⇒ queda de 4%.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'ERRO DE ESCALA... DILUTOR DESATIVADO. Registro transferido ao núcleo principal.' },
        { falante: 'iris', lado: 'esq', texto: 'Boa, {HERO}! Calibrador de Escala recuperado. Agora o sinal está apontando direto para o Subsolo dos Servidores.' }
      ]
    },
    {
      numero: 2,
      codigo: 'SETOR-02',
      local: 'Subsolo dos Servidores',
      titulo: 'Setor 02 — Subsolo dos Servidores',
      livro: 2,
      grupo: 2,
      ref: 'Livro 2 • Grupo 2 • Caps. 2 e 3 (Módulos 19 a 36)',
      jogoUrl: '../9ano/livro-2/jogo-grupo-02.html',
      jogoNome: 'Corrida de Portais',
      x: 27, y: 76,
      cor: '#38bdf8',
      vilao: { nome: 'CRIPTO-R', titulo: 'Sub-rotina 02 • Criptografia de Radicais', cor: '#0ea5e9', sigla: 'CR', img: '../assets/img/jogo-9ano/vilao-cripto-r.png' },
      item: { nome: 'Chave de Radical', icone: '🔑', resumo: 'Expoente negativo inverte a base; expoente fracionário a^(m/n) = ⁿ√(aᵐ). Racionalizar elimina raízes do denominador multiplicando pelo fator adequado.' },
      cenasIntro: [
        { falante: 'caio', lado: 'esq', texto: 'A porta do subsolo só abre com notação científica e radicais exatos. O VÉRTICE-9 trocou todas as senhas binárias.' },
        { falante: 'vilao', lado: 'dir', texto: 'CRIPTO-R ONLINE. Números irracionais não negociam. Simplifiquem ou fiquem presos fora da rede.' },
        { falante: 'iris', lado: 'esq', texto: '{HERO}, aplica as propriedades de potência e racionalização — essa trava é mais limpa do que parece.' }
      ],
      duelo: [
        {
          tema: 'Potenciação (Cap. 2)',
          falaVilao: '“Qual o valor de (2³ · 2⁻⁵)⁻¹?”',
          enunciado: 'Simplifique a expressão <strong>(2<sup>3</sup> · 2<sup>−5</sup>)<sup>−1</sup></strong>:',
          opcoes: ['4', '1/4', '−4', '2'],
          correta: 0,
          dica: '2³ · 2⁻⁵ = 2⁻². Elevando a −1: 2² = 4.'
        },
        {
          tema: 'Notação Científica (Cap. 2)',
          falaVilao: '“A latência do meu bloqueio é 0,000036 s. Escreva em notação científica!”',
          enunciado: 'Como escrevemos <strong>0,000036</strong> em notação científica?',
          opcoes: ['3,6 · 10⁻⁵', '36 · 10⁻⁶', '3,6 · 10⁵', '0,36 · 10⁻⁴'],
          correta: 0,
          dica: 'A vírgula anda 5 casas para a direita: 3,6 · 10⁻⁵.'
        },
        {
          tema: 'Operações com Radicais (Cap. 3)',
          falaVilao: '“Reduza ' + rad('50') + ' − ' + rad('18') + ' sem calculadora!”',
          enunciado: 'Qual é a forma simplificada de <strong>' + rad('50') + ' − ' + rad('18') + '</strong>?',
          opcoes: ['2' + rad('2'), '8' + rad('2'), rad('32'), '4' + rad('2')],
          correta: 0,
          dica: '√50 = 5√2 e √18 = 3√2. Logo 5√2 − 3√2 = 2√2.'
        },
        {
          tema: 'Racionalização (Cap. 3)',
          falaVilao: '“Último token: racionalize ' + f(6, rad('3')) + '!”',
          enunciado: 'Racionalizando o denominador de <strong>' + f(6, rad('3')) + '</strong>, obtemos:',
          opcoes: ['2' + rad('3'), '6' + rad('3'), f(2, rad('3')), '3' + rad('2')],
          correta: 0,
          dica: 'Multiplique cima e baixo por √3: 6√3 / 3 = 2√3.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'ACESSO LIBERADO... CRIPTO-R ENCERRADO.' },
        { falante: 'caio', lado: 'esq', texto: 'A Chave de Radical é nossa! As câmeras do pátio acabaram de piscar — próximo alvo: Setor 03.' }
      ]
    },
    {
      numero: 3,
      codigo: 'SETOR-03',
      local: 'Pátio das Câmeras',
      titulo: 'Setor 03 — Pátio das Câmeras',
      livro: 3,
      grupo: 3,
      ref: 'Livro 3 • Grupo 3 • Caps. 4 a 6 (Módulos 37 a 54)',
      jogoUrl: '../9ano/livro-3/jogo-grupo-03.html',
      jogoNome: 'Sombras e Escalas',
      x: 39, y: 61,
      cor: '#a78bfa',
      vilao: { nome: 'PARALAXE', titulo: 'Sub-rotina 03 • Ilusão de Perspectiva', cor: '#8b5cf6', sigla: 'PX', img: '../assets/img/jogo-9ano/vilao-paralaxe.png' },
      item: { nome: 'Triangulador de Tales', icone: '📐', resumo: 'Retas paralelas cortadas por transversais determinam segmentos proporcionais (Teorema de Tales). Triângulos semelhantes têm ângulos iguais e lados proporcionais.' },
      cenasIntro: [
        { falante: 'bela', lado: 'esq', texto: 'As câmeras do pátio estão distorcendo o tamanho de todo mundo. Na tela, a sombra do mastro parece menor que a da lixeira.' },
        { falante: 'vilao', lado: 'dir', texto: 'PARALAXE ATIVA. Se não confiam na própria visão, usem a geometria para provar a altura real.' },
        { falante: 'iris', lado: 'esq', texto: '{HERO}, ativa o Triangulador de Tales. Semelhança de triângulos resolve isso em segundos.' }
      ],
      duelo: [
        {
          tema: 'Teorema de Tales (Cap. 6)',
          falaVilao: '“Três paralelas cortadas por transversais criam segmentos 4 e 6 de um lado, e 6 e x do outro. Ache x!”',
          enunciado: 'Pelo Teorema de Tales, se ' + f(4, 6) + ' = ' + f(6, 'x') + ', qual é o valor de <strong>x</strong>?',
          opcoes: ['9', '8', '10', '12'],
          correta: 0,
          dica: '4x = 36 ⇒ x = 9.'
        },
        {
          tema: 'Semelhança e Sombras (Cap. 5)',
          falaVilao: '“Um poste projeta sombra de 12 m enquanto uma estaca de 1,5 m projeta sombra de 3 m. Altura do poste?”',
          enunciado: 'No mesmo instante, uma estaca de <strong>1,5 m</strong> projeta sombra de <strong>3 m</strong> e um poste projeta sombra de <strong>12 m</strong>. Qual a altura do poste?',
          opcoes: ['6 m', '8 m', '4,5 m', '9 m'],
          correta: 0,
          dica: 'h / 12 = 1,5 / 3 = 0,5 ⇒ h = 6 m.'
        },
        {
          tema: 'Razão entre Áreas (Cap. 5)',
          falaVilao: '“Dois triângulos semelhantes têm razão de semelhança k = 3. Qual a razão entre suas áreas?”',
          enunciado: 'Se a razão entre os lados correspondentes de dois triângulos semelhantes é <strong>3</strong>, a razão entre suas áreas é:',
          opcoes: ['9', '3', '6', '27'],
          correta: 0,
          dica: 'Áreas variam com o quadrado da razão de semelhança: k² = 3² = 9.'
        },
        {
          tema: 'Segmentos Proporcionais (Cap. 4)',
          falaVilao: '“Dividi um cabo de 40 cm na razão 3 : 5. Qual é o comprimento do menor pedaço?”',
          enunciado: 'Um segmento de <strong>40 cm</strong> é dividido em duas partes na razão <strong>3 : 5</strong>. A menor parte mede:',
          opcoes: ['15 cm', '25 cm', '12 cm', '20 cm'],
          correta: 0,
          dica: '3 + 5 = 8 partes. Cada parte = 5 cm. Menor = 3 · 5 = 15 cm.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'PARALAXE DESLIGADA. Sombras e escalas restauradas.' },
        { falante: 'bela', lado: 'esq', texto: 'As câmeras voltaram ao normal! E o mapa mostra uma pasta trancada no Arquivo Morto Digital.' }
      ]
    },
    {
      numero: 4,
      codigo: 'SETOR-04',
      local: 'Arquivo Morto Digital',
      titulo: 'Setor 04 — Arquivo Morto Digital',
      livro: 4,
      grupo: 4,
      ref: 'Livro 4 • Grupo 4 • Caps. 7 e 8 (Módulos 55 a 72)',
      jogoUrl: '../9ano/livro-4/jogo-grupo-04.html',
      jogoNome: 'Memória Algébrica',
      x: 44, y: 43,
      cor: '#f43f5e',
      vilao: { nome: 'ESPINHO', titulo: 'Sub-rotina 04 • Labirinto Algébrico', cor: '#e11d48', sigla: 'ES', img: '../assets/img/jogo-9ano/vilao-espinho.png' },
      item: { nome: 'Desmontador Algébrico', icone: '🧩', resumo: '(a ± b)² = a² ± 2ab + b² e a² − b² = (a + b)(a − b). Fatorar transforma somas em produtos para simplificar frações e resolver equações.' },
      cenasIntro: [
        { falante: 'iris', lado: 'esq', texto: 'O VÉRTICE-9 embaralhou os arquivos antigos em pares algébricos equivalentes. Se expandir errado, corrompe tudo.' },
        { falante: 'vilao', lado: 'dir', texto: 'ESPINHO CONECTADO. Querem abrir o arquivo? Faturem a diferença de quadrados antes que o tempo zere.' },
        { falante: 'caio', lado: 'esq', texto: '{HERO}, hora de desmontar esses polinômios peça por peça!' }
      ],
      duelo: [
        {
          tema: 'Quadrado da Soma (Cap. 7)',
          falaVilao: '“Expanda (x + 5)² sem esquecer o termo do meio!”',
          enunciado: 'Qual é o desenvolvimento de <strong>(x + 5)<sup>2</sup></strong>?',
          opcoes: ['x² + 10x + 25', 'x² + 25', 'x² + 5x + 25', 'x² + 10x + 10'],
          correta: 0,
          dica: 'a² + 2ab + b² = x² + 2·x·5 + 25 = x² + 10x + 25.'
        },
        {
          tema: 'Diferença de Quadrados (Cap. 8)',
          falaVilao: '“Fatore x² − 49!”',
          enunciado: 'A forma fatorada de <strong>x<sup>2</sup> − 49</strong> é:',
          opcoes: ['(x + 7)(x − 7)', '(x − 7)²', '(x + 7)²', 'x(x − 49)'],
          correta: 0,
          dica: 'a² − b² = (a + b)(a − b), com b = 7.'
        },
        {
          tema: 'Fator Comum (Cap. 8)',
          falaVilao: '“Coloque o máximo fator comum em evidência em 6x² + 9x!”',
          enunciado: 'Qual é a fatoração completa de <strong>6x<sup>2</sup> + 9x</strong>?',
          opcoes: ['3x(2x + 3)', '3(2x² + 3)', '6x(x + 9)', 'x(6x + 3)'],
          correta: 0,
          dica: 'MDC(6, 9) = 3 e menor potência de x é x: 3x(2x + 3).'
        },
        {
          tema: 'Simplificação Algébrica (Cap. 8)',
          falaVilao: '“Cálculo rápido: quanto vale 101² − 99²?”',
          enunciado: 'Usando diferença de quadrados, calcule <strong>101<sup>2</sup> − 99<sup>2</sup></strong>:',
          opcoes: ['400', '200', '4', '202'],
          correta: 0,
          dica: '(101 + 99)(101 − 99) = 200 · 2 = 400.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'PARES RECONCILIADOS... ESPINHO DESMANTELADO.' },
        { falante: 'iris', lado: 'esq', texto: 'Um terço do sistema caiu! E achamos a planta da Torre do Roteador com duas raízes piscando.' }
      ]
    },
    {
      numero: 5,
      codigo: 'SETOR-05',
      local: 'Torre do Roteador',
      titulo: 'Setor 05 — Torre do Roteador',
      livro: 5,
      grupo: 5,
      ref: 'Livro 5 • Grupo 5 • Caps. 9 e 10 (Módulos 73 a 90)',
      jogoUrl: '../9ano/livro-5/jogo-grupo-05.html',
      jogoNome: 'Defesa da Torre',
      x: 33, y: 28,
      cor: '#f59e0b',
      vilao: { nome: 'DISCRIMINANTE', titulo: 'Sub-rotina 05 • Trava Quadrática', cor: '#d97706', sigla: 'Δ5', img: '../assets/img/jogo-9ano/vilao-discriminante.png' },
      item: { nome: 'Chave de Bhaskara', icone: '⚡', resumo: 'Em ax² + bx + c = 0, Δ = b² − 4ac define quantas raízes reais existem (Δ > 0 duas, Δ = 0 uma dupla, Δ < 0 nenhuma). Soma = −b/a e Produto = c/a.' },
      cenasIntro: [
        { falante: 'caio', lado: 'esq', texto: 'A Torre do Roteador está sendo bombardeada por pacotes de 2º grau. Se não isolarmos as raízes reais, a rede cai de vez!' },
        { falante: 'vilao', lado: 'dir', texto: 'DISCRIMINANTE ATIVO. Meu escudo muda com o sinal de delta. Calculem antes da queda.' },
        { falante: 'bela', lado: 'esq', texto: 'Respira e foca nas raízes, {HERO}. Usa a Chave de Bhaskara!' }
      ],
      duelo: [
        {
          tema: 'Equação do 2º Grau (Cap. 9)',
          falaVilao: '“Quais são as raízes de x² − 5x + 6 = 0?”',
          enunciado: 'As raízes reais da equação <strong>x<sup>2</sup> − 5x + 6 = 0</strong> são:',
          opcoes: ['2 e 3', '−2 e −3', '1 e 6', '−1 e 6'],
          correta: 0,
          dica: 'Soma = 5 e Produto = 6 ⇒ raízes 2 e 3.'
        },
        {
          tema: 'Estudo do Δ (Cap. 9)',
          falaVilao: '“Quantas raízes reais tem x² − 4x + 5 = 0?”',
          enunciado: 'Sobre as raízes reais de <strong>x<sup>2</sup> − 4x + 5 = 0</strong>, podemos afirmar que há:',
          opcoes: ['Nenhuma raiz real', 'Duas raízes distintas', 'Uma raiz dupla', 'Infinitas raízes'],
          correta: 0,
          dica: 'Δ = (−4)² − 4·1·5 = 16 − 20 = −4 < 0 ⇒ nenhuma raiz real.'
        },
        {
          tema: 'Equação Biquadrada (Cap. 10)',
          falaVilao: '“Quais são as soluções reais de x⁴ − 10x² + 9 = 0?”',
          enunciado: 'As soluções reais de <strong>x<sup>4</sup> − 10x<sup>2</sup> + 9 = 0</strong> são:',
          opcoes: ['±1 e ±3', '1 e 9', '±1 e ±9', '0 e ±3'],
          correta: 0,
          dica: 'Fazendo y = x²: y² − 10y + 9 = 0 ⇒ y = 1 ou y = 9 ⇒ x = ±1 ou ±3.'
        },
        {
          tema: 'Soma e Produto (Cap. 9)',
          falaVilao: '“Sem resolver: qual é a soma das raízes de 2x² − 10x + 8 = 0?”',
          enunciado: 'Qual é a <strong>soma das raízes</strong> de <strong>2x<sup>2</sup> − 10x + 8 = 0</strong>?',
          opcoes: ['5', '−5', '10', '4'],
          correta: 0,
          dica: 'Soma = −b/a = −(−10)/2 = 5.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'DELTA ANULADO... DISCRIMINANTE OFF.' },
        { falante: 'caio', lado: 'esq', texto: 'Torre defendida! Subimos para o Terraço da Antena — lá o sinal vai direto pro céu.' }
      ]
    },
    {
      numero: 6,
      codigo: 'SETOR-06',
      local: 'Terraço da Antena',
      titulo: 'Setor 06 — Terraço da Antena',
      livro: 5,
      grupo: 6,
      ref: 'Livro 5 • Grupo 6 • Caps. 11 e 12 (Módulos 91 a 102)',
      jogoUrl: '../9ano/livro-5/jogo-grupo-06.html',
      jogoNome: 'Canhão com Ângulo',
      x: 53, y: 47,
      cor: '#fb923c',
      vilao: { nome: 'AZIMUTE', titulo: 'Sub-rotina 06 • Bloqueio de Ângulo', cor: '#ea580c', sigla: 'AZ', img: '../assets/img/jogo-9ano/vilao-azimute.png' },
      item: { nome: 'Mira Trigonométrica', icone: '🎯', resumo: 'No triângulo retângulo: Pitágoras (a² = b² + c²), sen = CO/HIP, cos = CA/HIP e tg = CO/CA. Ângulos notáveis: 30°, 45° e 60°.' },
      cenasIntro: [
        { falante: 'iris', lado: 'esq', texto: 'A antena transmissora do VÉRTICE-9 só pode ser atingida com o ângulo exato de elevação. Erro de 1 grau e o pulso passa direto.' },
        { falante: 'vilao', lado: 'dir', texto: 'AZIMUTE TRAVADO. Seno, cosseno e Pitágoras decidem quem manda neste terraço.' },
        { falante: 'caio', lado: 'esq', texto: '{HERO}, ajusta a Mira Trigonométrica e dispara!' }
      ],
      duelo: [
        {
          tema: 'Teorema de Pitágoras (Cap. 11)',
          falaVilao: '“Catetos de 6 m e 8 m. Qual é a hipotenusa?”',
          enunciado: 'Um triângulo retângulo tem catetos <strong>6 m</strong> e <strong>8 m</strong>. Sua hipotenusa mede:',
          opcoes: ['10 m', '12 m', '14 m', '9 m'],
          correta: 0,
          dica: 'a² = 6² + 8² = 36 + 64 = 100 ⇒ a = 10 m.'
        },
        {
          tema: 'Ângulos Notáveis (Cap. 12)',
          falaVilao: '“Qual é o valor exato de tg 45° + sen 30°?”',
          enunciado: 'Calcule <strong>tg 45° + sen 30°</strong>:',
          opcoes: ['1,5', '1', '2', '0,5'],
          correta: 0,
          dica: 'tg 45° = 1 e sen 30° = 0,5 ⇒ 1,5.'
        },
        {
          tema: 'Relações Trigonométricas (Cap. 12)',
          falaVilao: '“Uma rampa de 20 m sobe a 30°. Qual é a altura atingida?”',
          enunciado: 'Uma rampa reta de <strong>20 m</strong> forma <strong>30°</strong> com o solo. Qual altura ela atinge?',
          opcoes: ['10 m', '10' + rad('3') + ' m', '20 m', '5 m'],
          correta: 0,
          dica: 'sen 30° = h / 20 ⇒ 0,5 = h / 20 ⇒ h = 10 m.'
        },
        {
          tema: 'Relações Métricas (Cap. 11)',
          falaVilao: '“As projeções dos catetos na hipotenusa valem 4 e 9. Qual é a altura relativa à hipotenusa?”',
          enunciado: 'Em um triângulo retângulo, as projeções dos catetos sobre a hipotenusa medem <strong>4</strong> e <strong>9</strong>. A altura relativa à hipotenusa é:',
          opcoes: ['6', '6,5', '5', '13'],
          correta: 0,
          dica: 'h² = m · n = 4 · 9 = 36 ⇒ h = 6.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'ANTENA RECALIBRADA... AZIMUTE DESATIVADO.' },
        { falante: 'iris', lado: 'esq', texto: 'Metade do Arquivo 9 liberada! Agora as trajetórias da cidade inteira estão piscando no Simulador.' }
      ]
    },
    {
      numero: 7,
      codigo: 'SETOR-07',
      local: 'Simulador de Trajetórias',
      titulo: 'Setor 07 — Simulador de Trajetórias',
      livro: 6,
      grupo: 7,
      ref: 'Livro 6 • Grupo 7 • Caps. 13 e 14 (Módulos 103 a 120)',
      jogoUrl: '../9ano/livro-6/jogo-grupo-07.html',
      jogoNome: 'Lançamento Parabólico',
      x: 66, y: 63,
      cor: '#10b981',
      vilao: { nome: 'APEX', titulo: 'Sub-rotina 07 • Curva Desviada', cor: '#059669', sigla: 'AX', img: '../assets/img/jogo-9ano/vilao-apex.png' },
      item: { nome: 'Scanner Parabólico', icone: '📈', resumo: 'f(x) = ax + b é reta (a = inclinação, b = corte no eixo y). f(x) = ax² + bx + c é parábola; o vértice ocorre em xᵥ = −b/(2a) e yᵥ = −Δ/(4a).' },
      cenasIntro: [
        { falante: 'bela', lado: 'esq', texto: 'O simulador está prevendo rotas falsas para os ônibus e entregas do bairro. Tudo baseado em funções adulteradas.' },
        { falante: 'vilao', lado: 'dir', texto: 'APEX ATIVO. Encontrem o vértice da minha curva ou percam a janela de acesso.' },
        { falante: 'iris', lado: 'esq', texto: '{HERO}, coloca o Scanner Parabólico no ar!' }
      ],
      duelo: [
        {
          tema: 'Função do 1º Grau (Cap. 13)',
          falaVilao: '“Em f(x) = 3x − 12, qual é a raiz da função?”',
          enunciado: 'Qual é o zero (raiz) da função <strong>f(x) = 3x − 12</strong>?',
          opcoes: ['4', '−4', '12', '3'],
          correta: 0,
          dica: '3x − 12 = 0 ⇒ 3x = 12 ⇒ x = 4.'
        },
        {
          tema: 'Função do 2º Grau — Vértice (Cap. 14)',
          falaVilao: '“Um projétil segue h(t) = −t² + 6t. Em que instante t ele atinge a altura máxima?”',
          enunciado: 'A altura de um sinal é <strong>h(t) = −t<sup>2</sup> + 6t</strong>. O instante <strong>t</strong> de altura máxima é:',
          opcoes: ['3 s', '6 s', '9 s', '2 s'],
          correta: 0,
          dica: 'tᵥ = −b / (2a) = −6 / (−2) = 3 s.'
        },
        {
          tema: 'Valor Máximo (Cap. 14)',
          falaVilao: '“E qual é essa altura máxima para h(t) = −t² + 6t?”',
          enunciado: 'Para <strong>h(t) = −t<sup>2</sup> + 6t</strong>, a altura máxima atingida é:',
          opcoes: ['9 m', '6 m', '12 m', '18 m'],
          correta: 0,
          dica: 'h(3) = −9 + 18 = 9 m.'
        },
        {
          tema: 'Concavidade (Cap. 14)',
          falaVilao: '“Quando a função f(x) = ax² + bx + c tem valor MÍNIMO?”',
          enunciado: 'Uma função quadrática <strong>f(x) = ax<sup>2</sup> + bx + c</strong> apresenta ponto de <strong>mínimo</strong> quando:',
          opcoes: ['a > 0', 'a < 0', 'b > 0', 'c < 0'],
          correta: 0,
          dica: 'Quando a > 0, a parábola tem concavidade para cima, gerando um ponto de mínimo.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'VÉRTICE LOCALIZADO... APEX DESLIGADO.' },
        { falante: 'bela', lado: 'esq', texto: 'Rotas normalizadas! Mas um corta-fogo acabou de fechar o Corredor de Acesso.' }
      ]
    },
    {
      numero: 8,
      codigo: 'SETOR-08',
      local: 'Corredor de Acesso',
      titulo: 'Setor 08 — Corredor de Acesso',
      livro: 7,
      grupo: 8,
      ref: 'Livro 7 • Grupo 8 • Caps. 15 e 16 (Módulos 121 a 132)',
      jogoUrl: '../9ano/livro-7/jogo-grupo-08.html',
      jogoNome: 'Caça-Intervalos',
      x: 80, y: 72,
      cor: '#f43f5e',
      vilao: { nome: 'CORTA-FOGO', titulo: 'Sub-rotina 08 • Faixa Proibida', cor: '#e11d48', sigla: 'CF', img: '../assets/img/jogo-9ano/vilao-corta-fogo.png' },
      item: { nome: 'Filtro de Intervalos', icone: '🛡️', resumo: 'Inequações definem intervalos de solução (ao multiplicar/dividir por negativo, inverta o sinal). Em triângulos quaisquer valem a Lei dos Senos e a Lei dos Cossenos.' },
      cenasIntro: [
        { falante: 'caio', lado: 'esq', texto: 'O corredor só aceita sinais dentro de intervalos permitidos — e os ângulos do teto nem formam triângulo retângulo!' },
        { falante: 'vilao', lado: 'dir', texto: 'CORTA-FOGO ARMADO. Um sinal invertido e vocês ficam bloqueados.' },
        { falante: 'iris', lado: 'esq', texto: '{HERO}, ativa o Filtro de Intervalos e destranca a passagem.' }
      ],
      duelo: [
        {
          tema: 'Inequação do 1º Grau (Cap. 15)',
          falaVilao: '“Resolva −2x + 6 > 0 na reta real!”',
          enunciado: 'A solução da inequação <strong>−2x + 6 &gt; 0</strong> é:',
          opcoes: ['x < 3', 'x > 3', 'x < −3', 'x > −3'],
          correta: 0,
          dica: '−2x > −6 ⇒ dividindo por −2 (inverte!): x < 3.'
        },
        {
          tema: 'Inequação do 2º Grau (Cap. 15)',
          falaVilao: '“Para quais valores de x temos x² − 9 ≤ 0?”',
          enunciado: 'O conjunto solução de <strong>x<sup>2</sup> − 9 ≤ 0</strong> em ℝ é:',
          opcoes: ['−3 ≤ x ≤ 3', 'x ≤ −3 ou x ≥ 3', '0 ≤ x ≤ 3', 'x ≤ 3'],
          correta: 0,
          dica: 'Raízes ±3 e parábola para cima: fica ≤ 0 entre as raízes.'
        },
        {
          tema: 'Lei dos Cossenos (Cap. 16)',
          falaVilao: '“Dois lados medem 5 e 8, e o ângulo entre eles é 60°. Qual é o terceiro lado?”',
          enunciado: 'Em um triângulo com lados <strong>5</strong> e <strong>8</strong> formando <strong>60°</strong> (cos 60° = 0,5), o terceiro lado mede:',
          opcoes: ['7', '9', '6', rad('49') + ' + 1'],
          correta: 0,
          dica: 'c² = 5² + 8² − 2·5·8·0,5 = 25 + 64 − 40 = 49 ⇒ c = 7.'
        },
        {
          tema: 'Lei dos Senos (Cap. 16)',
          falaVilao: '“Em um triângulo, lados de 10 e b são opostos a 30° e 45°. Como fica a razão da Lei dos Senos?”',
          enunciado: 'Pela Lei dos Senos, se <strong>a = 10</strong> opõe-se a <strong>30°</strong> e <strong>b</strong> opõe-se a <strong>45°</strong>, então:',
          opcoes: ['b = 10' + rad('2'), 'b = 5' + rad('2'), 'b = 20', 'b = 10' + rad('3')],
          correta: 0,
          dica: '10 / (1/2) = b / (√2/2) ⇒ 20 = 2b/√2 ⇒ b = 10√2.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'FILTRO VALIDADO... CORTA-FOGO DESATIVADO.' },
        { falante: 'caio', lado: 'esq', texto: 'A passagem pro Auditório do Relógio abriu! Ali gira a sub-rotina ÓRBITA.' }
      ]
    },
    {
      numero: 9,
      codigo: 'SETOR-09',
      local: 'Auditório do Relógio',
      titulo: 'Setor 09 — Auditório do Relógio',
      livro: 7,
      grupo: 9,
      ref: 'Livro 7 • Grupo 9 • Cap. 17 (Módulos 133 a 144)',
      jogoUrl: '../9ano/livro-7/jogo-grupo-09.html',
      jogoNome: 'Roleta da Circunferência',
      x: 52, y: 74,
      cor: '#38bdf8',
      vilao: { nome: 'ÓRBITA', titulo: 'Sub-rotina 09 • Anel de Sincronia', cor: '#0284c7', sigla: 'OR', img: '../assets/img/jogo-9ano/vilao-orbita.png' },
      item: { nome: 'Compasso Angular', icone: '🧭', resumo: 'O ângulo inscrito vale metade do ângulo central que enxerga o mesmo arco. Comprimento da circunferência: C = 2πr; área do círculo: A = πr².' },
      cenasIntro: [
        { falante: 'iris', lado: 'esq', texto: 'O relógio central do auditório está travado em um ciclo de 360 graus. Cada código é um arco ou corda.' },
        { falante: 'vilao', lado: 'dir', texto: 'ÓRBITA ATIVA. Quem confunde ângulo inscrito com central não sai deste anel.' },
        { falante: 'bela', lado: 'esq', texto: '{HERO}, puxa o Compasso Angular e destrava essa roleta!' }
      ],
      duelo: [
        {
          tema: 'Ângulo Inscrito e Central (Cap. 17)',
          falaVilao: '“Um ângulo central mede 100°. Quanto mede o ângulo inscrito do mesmo arco?”',
          enunciado: 'Se um ângulo central determina um arco de <strong>100°</strong>, o ângulo inscrito correspondente mede:',
          opcoes: ['50°', '100°', '200°', '25°'],
          correta: 0,
          dica: 'Ângulo inscrito = metade do ângulo central ⇒ 100° / 2 = 50°.'
        },
        {
          tema: 'Comprimento da Circunferência (Cap. 17)',
          falaVilao: '“Uma polia tem raio 5 cm. Qual é seu comprimento (use π ≈ 3,14)?”',
          enunciado: 'O comprimento de uma circunferência de raio <strong>5 cm</strong> (com π = 3,14) é:',
          opcoes: ['31,4 cm', '15,7 cm', '78,5 cm', '62,8 cm'],
          correta: 0,
          dica: 'C = 2 · 3,14 · 5 = 31,4 cm.'
        },
        {
          tema: 'Triângulo na Semicircunferência (Cap. 17)',
          falaVilao: '“Um triângulo inscrito tem um lado igual ao diâmetro. Que ângulo ele forma oposto ao diâmetro?”',
          enunciado: 'Todo triângulo inscrito em uma circunferência que tem um <strong>diâmetro</strong> como lado é:',
          opcoes: ['Retângulo (90°)', 'Equilátero (60°)', 'Obtusângulo', 'Isósceles sempre'],
          correta: 0,
          dica: 'O arco do diâmetro é 180°, então o ângulo inscrito vale 180° / 2 = 90°.'
        },
        {
          tema: 'Polígonos Inscritos (Cap. 17)',
          falaVilao: '“Em um hexágono regular inscrito em uma circunferência de raio 8 cm, quanto mede seu lado?”',
          enunciado: 'O lado de um <strong>hexágono regular</strong> inscrito em uma circunferência de raio <strong>8 cm</strong> mede:',
          opcoes: ['8 cm', '4 cm', '16 cm', '8' + rad('2') + ' cm'],
          correta: 0,
          dica: 'No hexágono regular inscrito, o lado é igual ao raio: L = R = 8 cm.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'CICLO DESTRAVADO... ÓRBITA ENCERRADA.' },
        { falante: 'iris', lado: 'esq', texto: 'Faltam só 3 setores. O próximo fica na Redação & Tesouraria — onde os números tentam enganar gente grande.' }
      ]
    },
    {
      numero: 10,
      codigo: 'SETOR-10',
      local: 'Redação & Tesouraria',
      titulo: 'Setor 10 — Redação & Tesouraria',
      livro: 8,
      grupo: 10,
      ref: 'Livro 8 • Grupo 10 • Caps. 18 e 19 (Módulos 145 a 156)',
      jogoUrl: '../9ano/livro-8/jogo-grupo-10.html',
      jogoNome: 'Super Trunfo Financeiro',
      x: 66, y: 36,
      cor: '#f59e0b',
      vilao: { nome: 'BALANCETE', titulo: 'Sub-rotina 10 • Manipulação de Dados', cor: '#d97706', sigla: 'BL', img: '../assets/img/jogo-9ano/vilao-balancete.png' },
      item: { nome: 'Auditor de Taxas', icone: '📊', resumo: 'Juros simples: J = C·i·t. Juros compostos: M = C·(1 + i)ᵗ. Sempre confira escala e eixo vertical de gráficos para não cair em manipulação visual.' },
      cenasIntro: [
        { falante: 'bela', lado: 'esq', texto: 'A sub-rotina BALANCETE está publicando gráficos com eixo truncado e taxas de "juros zero" escondendo juros compostos.' },
        { falante: 'vilao', lado: 'dir', texto: 'BALANCETE ONLINE. A maioria não lê a letra miúda. Mostrem que vocês leem.' },
        { falante: 'caio', lado: 'esq', texto: '{HERO}, audita essas taxas agora!' }
      ],
      duelo: [
        {
          tema: 'Juros Simples (Cap. 19)',
          falaVilao: '“R$ 500 a juros simples de 4% ao mês por 3 meses. Quanto rende de juros?”',
          enunciado: 'Qual o juro produzido por <strong>R$ 500,00</strong> aplicados a <strong>4% a.m.</strong> em <strong>3 meses</strong> (juros simples)?',
          opcoes: ['R$ 60,00', 'R$ 20,00', 'R$ 560,00', 'R$ 120,00'],
          correta: 0,
          dica: 'J = C · i · t = 500 · 0,04 · 3 = R$ 60,00.'
        },
        {
          tema: 'Juros Compostos (Cap. 19)',
          falaVilao: '“R$ 1 000 a 10% a.m. em juros compostos por 2 meses. Qual é o montante?”',
          enunciado: 'Um capital de <strong>R$ 1 000,00</strong> aplicado a <strong>10% a.m.</strong> (juros compostos) gera em <strong>2 meses</strong>:',
          opcoes: ['R$ 1 210,00', 'R$ 1 200,00', 'R$ 1 100,00', 'R$ 1 220,00'],
          correta: 0,
          dica: 'M = 1 000 · (1,1)² = 1 000 · 1,21 = R$ 1 210,00.'
        },
        {
          tema: 'Leitura de Gráficos (Cap. 18)',
          falaVilao: '“Em um gráfico de barras que começa no 90 em vez do 0, o que acontece visualmente?”',
          enunciado: 'Um gráfico de barras cujo eixo vertical começa em <strong>90</strong> em vez de <strong>0</strong>:',
          opcoes: ['Exagera diferenças pequenas', 'Reduz as diferenças', 'Não altera a percepção', 'Torna os dados mais exatos'],
          correta: 0,
          dica: 'Truncar o eixo vertical faz pequenas variações parecerem saltos enormes.'
        },
        {
          tema: 'Frequência Relativa (Cap. 18)',
          falaVilao: '“Em uma pesquisa com 40 alunos, 10 preferem o turno da tarde. Qual é a frequência relativa?”',
          enunciado: 'De <strong>40 alunos</strong>, <strong>10</strong> escolheram a opção B. A frequência relativa percentual dessa opção é:',
          opcoes: ['25%', '10%', '40%', '20%'],
          correta: 0,
          dica: '10 / 40 = 0,25 = 25%.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'FRAUDE EXPOSTA... BALANCETE DESATIVADO.' },
        { falante: 'bela', lado: 'esq', texto: 'Auditor de Taxas salvo! Agora vamos à Sala de Previsões enfrentar a probabilidade.' }
      ]
    },
    {
      numero: 11,
      codigo: 'SETOR-11',
      local: 'Sala de Previsões',
      titulo: 'Setor 11 — Sala de Previsões',
      livro: 8,
      grupo: 11,
      ref: 'Livro 8 • Grupo 11 • Caps. 20 e 21 (Módulos 157 a 168)',
      jogoUrl: '../9ano/livro-8/jogo-grupo-11.html',
      jogoNome: 'Tabuleiro com Dados',
      x: 82, y: 49,
      cor: '#a78bfa',
      vilao: { nome: 'PROBABILIS', titulo: 'Sub-rotina 11 • Ilusão de Sorte', cor: '#7c3aed', sigla: 'PR', img: '../assets/img/jogo-9ano/vilao-probabilis.png' },
      item: { nome: 'Dados de Verificação', icone: '🎲', resumo: 'Média = soma/n; Mediana = valor central (dados ordenados!); Moda = mais frequente. Probabilidade = casos favoráveis / casos possíveis.' },
      cenasIntro: [
        { falante: 'iris', lado: 'esq', texto: 'PROBABILIS está usando valores extremos para mascarar a média e travar o acesso ao Núcleo com sorteios enviesados.' },
        { falante: 'vilao', lado: 'dir', texto: 'A sorte favorece quem controla os dados. Tentem prever meu próximo movimento.' },
        { falante: 'caio', lado: 'esq', texto: '{HERO}, calcula a chance real e abre caminho pro Núcleo VÉRTICE-9!' }
      ],
      duelo: [
        {
          tema: 'Mediana (Cap. 20)',
          falaVilao: '“Qual é a mediana dos valores 12, 4, 9, 4 e 15?”',
          enunciado: 'A <strong>mediana</strong> do conjunto {12, 4, 9, 4, 15} é:',
          opcoes: ['9', '4', '8,8', '12'],
          correta: 0,
          dica: 'Ordenando: 4, 4, 9, 12, 15. O termo central é 9.'
        },
        {
          tema: 'Média Aritmética (Cap. 20)',
          falaVilao: '“A média de 3 provas é 7. Se somarmos uma 4ª prova de nota 11, qual a nova média?”',
          enunciado: 'Três notas têm média <strong>7</strong>. Com uma quarta nota igual a <strong>11</strong>, a nova média passa a ser:',
          opcoes: ['8', '9', '7,5', '8,5'],
          correta: 0,
          dica: 'Soma anterior = 3·7 = 21. Nova soma = 21 + 11 = 32. Média = 32/4 = 8.'
        },
        {
          tema: 'Contagem (Cap. 21)',
          falaVilao: '“Quantas senhas de 2 dígitos distintos posso formar com {1, 2, 3, 4}?”',
          enunciado: 'Com os algarismos <strong>{1, 2, 3, 4}</strong>, quantos números de <strong>2 algarismos distintos</strong> existem?',
          opcoes: ['12', '16', '8', '6'],
          correta: 0,
          dica: 'Princípio Multiplicativo: 4 · 3 = 12.'
        },
        {
          tema: 'Probabilidade (Cap. 21)',
          falaVilao: '“No lançamento de 1 dado comum, qual a probabilidade de sair número primo?”',
          enunciado: 'Ao lançar um dado honesto de 6 faces, a probabilidade de sair um <strong>número primo</strong> é:',
          opcoes: [f(1, 2), f(1, 3), f(2, 3), f(1, 6)],
          correta: 0,
          dica: 'Primos em {1..6}: {2, 3, 5} (3 casos). Logo 3/6 = 1/2.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'PREVISÃO SUPERADA... PROBABILIS OFF.' },
        { falante: 'iris', lado: 'esq', texto: 'Todos os 11 bloqueios caíram. A porta do Núcleo VÉRTICE-9 está aberta. Vamos encerrar isso.' }
      ]
    },
    {
      numero: 12,
      codigo: 'SETOR-12',
      local: 'Núcleo VÉRTICE-9',
      titulo: 'Setor 12 — Núcleo VÉRTICE-9',
      livro: 9,
      grupo: 12,
      ref: 'Livro 9 • Grupo 12 • Caps. 22 e 23 (Módulos 169 a 180)',
      jogoUrl: '../9ano/livro-9/jogo-grupo-12.html',
      jogoNome: 'Construtor 3D Isométrico',
      x: 50, y: 25,
      cor: '#22d3ee',
      vilao: { nome: 'VÉRTICE-9', titulo: 'Núcleo Central • Chefe Final', cor: '#f43f5e', sigla: 'V9', img: '../assets/img/jogo-9ano/vilao-vertice-9.png' },
      item: { nome: 'Matriz Isométrica', icone: '🧊', resumo: 'Área plana: triângulo (b·h/2), trapézio ((B+b)·h/2), círculo (πr²). Volume: prisma (Ab·h), cubo (a³), cilindro (πr²·h). Projeções ortogonais reconstroem o 3D.' },
      cenasIntro: [
        { falante: 'vilao', lado: 'dir', texto: 'VOCÊS CHEGARAM AO NÚCLEO. Antes de desligarem, uma curiosidade: os registros de "Vila Brisa" e "Sinal Fantasma" eram apenas testes de escala.' },
        { falante: 'iris', lado: 'esq', texto: '{HERO}, ouviu isso?! Todo o histórico do projeto estava escondido aqui dentro!' },
        { falante: 'caio', lado: 'esq', texto: 'Último protocolo: reconstruir as áreas e volumes da Matriz Isométrica. Sem erro.' },
        { falante: 'bela', lado: 'esq', texto: 'A turma inteira está com você, {HERO}. Desliga o VÉRTICE-9!' }
      ],
      duelo: [
        {
          tema: 'Área do Trapézio (Cap. 22)',
          falaVilao: '“A base maior mede 10 m, a menor 6 m e a altura 4 m. Qual é a área dessa face?”',
          enunciado: 'A área de um trapézio de bases <strong>10 m</strong> e <strong>6 m</strong> e altura <strong>4 m</strong> é:',
          opcoes: ['32 m²', '64 m²', '24 m²', '40 m²'],
          correta: 0,
          dica: 'A = ((10 + 6) · 4) / 2 = 32 m².'
        },
        {
          tema: 'Volume do Paralelepípedo (Cap. 23)',
          falaVilao: '“Meu servidor ocupa 2 m × 3 m × 1,5 m. Qual é o volume em litros?”',
          enunciado: 'Um reservatório de <strong>2 m × 3 m × 1,5 m</strong> tem capacidade (1 m³ = 1 000 L) igual a:',
          opcoes: ['9 000 L', '900 L', '90 L', '6 500 L'],
          correta: 0,
          dica: 'V = 2 · 3 · 1,5 = 9 m³ = 9 000 L.'
        },
        {
          tema: 'Volume do Cilindro (Cap. 23)',
          falaVilao: '“Tanque cilíndrico de raio 2 m e altura 5 m (π ≈ 3). Qual é o volume?”',
          enunciado: 'Um cilindro de raio <strong>2 m</strong> e altura <strong>5 m</strong> (use π = 3) tem volume igual a:',
          opcoes: ['60 m³', '30 m³', '40 m³', '120 m³'],
          correta: 0,
          dica: 'V = π · r² · h = 3 · 4 · 5 = 60 m³.'
        },
        {
          tema: 'Área do Círculo (Cap. 22)',
          falaVilao: '“Último comando: se o raio de um disco duplica, o que acontece com a área?”',
          enunciado: 'Se o raio de um círculo for <strong>multiplicado por 2</strong>, sua área fica:',
          opcoes: ['Multiplicada por 4', 'Multiplicada por 2', 'Multiplicada por 8', 'Inalterada'],
          correta: 0,
          dica: 'Como A = πr², dobrar r multiplica a área por 2² = 4.'
        }
      ],
      cenasVitoria: [
        { falante: 'vilao', lado: 'dir', texto: 'VÉRTICE-9... ENCERRADO. Controle devolvido aos alunos. // FIM DE LOG.' },
        { falante: 'iris', lado: 'esq', texto: 'Conseguimos, {HERO}! Os 12 setores voltaram ao normal, e o dossiê completo do 9º ano agora está em nossas mãos.' },
        { falante: 'bela', lado: 'esq', texto: 'Se quiserem ir além, todos os 12 simuladores de grupo e os Easter Eggs do arquivo continuam abertos no sistema!' }
      ]
    }
  ];

  window.ARQUIVO9_DADOS = {
    mapaImg: '../assets/img/jogo-9ano/mapa-arquivo-9.jpg',
    nomesSorteio: NOMES_SORTEIO,
    nomesSorteioM: NOMES_SORTEIO_M,
    nomesSorteioF: NOMES_SORTEIO_F,
    perfis: PERFIS,
    protagonistas: PROTAGONISTAS,
    aliados: ALIADOS,
    fases: FASES
  };
})();
