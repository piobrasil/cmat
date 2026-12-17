/* CMAT 8º Ano — Banco de Easter Eggs (50 Segredos) • Prof. Pedro Ivo Brasil */
window.CMAT_EASTER_EGGS = {
  "versao": "1.0-completo-50",
  "serie": "8º Ano",
  "totais": {
    "total": 50,
    "laboratorio": 14,
    "visual_mescla": 30,
    "gatilho": 6
  },
  "classes": {
    "laboratorio": "Descoberta matemática disparada ao encontrar um caso especial no simulador.",
    "visual": "Símbolo discreto escondido no rodapé da página (acende ao passar o mouse).",
    "mescla": "Símbolo discreto combinado com pílula de conhecimento e mini-desafio bonificado.",
    "gatilho": "Sequência secreta de cliques ou código no teclado (invisível até ser acionada)."
  },
  "eggs": [
    {
      "id": "ee8-logo-pi",
      "titulo": "O Segredo de Arquimedes (8º Ano)",
      "classe": "gatilho",
      "pagina": "8ano/index.html",
      "local": "Página Inicial do 8º Ano — 5 cliques no logo CMAT ou digitar '314'",
      "aparencia": "Invisível (5 cliques no logo ou digitar '314')",
      "icone": "pi",
      "gatilho_secreto": {
        "tipo": "logo_ou_codigo",
        "codigo": "314",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Como π nasceu da circunferência",
      "pilula_texto": "Dividindo o comprimento C de qualquer círculo pelo seu diâmetro d, obtemos sempre π ≈ 3,14159265..., um número irracional de infinitas casas decimais sem repetição!",
      "desafio": {
        "pergunta": "Qual razão gera o número π em qualquer circunferência?",
        "opcoes": [
          "C ÷ d",
          "d ÷ C",
          "r · d"
        ],
        "correta": 0,
        "explicacao": "C = π · d ⇒ π = C ÷ d!"
      }
    },
    {
      "id": "ee8-vb-codigo",
      "titulo": "Sinal Secreto de Vila Brisa",
      "classe": "gatilho",
      "pagina": "8ano/vila-brisa.html",
      "local": "Vila Brisa — digitar 'brisa' no teclado",
      "aparencia": "Invisível (código secreto no teclado)",
      "icone": "estrela",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "brisa"
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "As 12 Regiões da Matemática do 8º Ano",
      "pilula_texto": "Cada um dos 12 bairros de Vila Brisa corresponde exatamente a um dos 12 Grupos do material oficial do 8º Ano (dos Módulos 1 a 180)!",
      "desafio": {
        "pergunta": "Quantos módulos de Matemática existem ao longo dos 9 livros do 8º Ano?",
        "opcoes": [
          "180 módulos",
          "120 módulos",
          "90 módulos"
        ],
        "correta": 0,
        "explicacao": "São 9 livros, 12 grupos, 22 capítulos e 180 módulos!"
      }
    },
    {
      "id": "ee8-gat-pitagoras",
      "titulo": "Terna Pitagórica 3-4-5",
      "classe": "gatilho",
      "pagina": "8ano/livro-1/mod-10.html",
      "local": "Módulo 10 — digitar '345' no teclado",
      "aparencia": "Invisível (digitar '345')",
      "icone": "triangulo",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "345"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A corda de 12 nós dos egípcios",
      "pilula_texto": "Agrimensores do Egito Antigo usavam uma corda com 12 espaços iguais formando lados 3, 4 e 5 para garantir cantos perfeitos de 90° nas margens do Rio Nilo!",
      "desafio": {
        "pergunta": "Qual múltiplo da terna (3, 4, 5) também forma um triângulo retângulo?",
        "opcoes": [
          "(6, 8, 10)",
          "(4, 5, 6)",
          "(5, 6, 7)"
        ],
        "correta": 0,
        "explicacao": "6² + 8² = 36 + 64 = 100 = 10²!"
      }
    },
    {
      "id": "ee8-gat-euler",
      "titulo": "Código Secreto de Euler",
      "classe": "gatilho",
      "pagina": "8ano/livro-5/mod-100-102.html",
      "local": "Módulos 100–102 — digitar 'euler' no teclado",
      "aparencia": "Invisível (digitar 'euler')",
      "icone": "compasso",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "euler"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Leonhard Euler e a Mediana de Euler",
      "pilula_texto": "O segmento que liga os pontos médios das duas diagonais de um trapézio mede exatamente (B − b)/2 — metade da diferença entre as bases!",
      "desafio": {
        "pergunta": "Num trapézio de bases 20 cm e 12 cm, quanto mede a mediana de Euler?",
        "opcoes": [
          "4 cm",
          "16 cm",
          "8 cm"
        ],
        "correta": 0,
        "explicacao": "(20 − 12) ÷ 2 = 4 cm!"
      }
    },
    {
      "id": "ee8-gat-pitot",
      "titulo": "Segredo de Henri Pitot",
      "classe": "gatilho",
      "pagina": "8ano/livro-8/mod-163.html",
      "local": "Módulo 163 — digitar 'pitot' no teclado",
      "aparencia": "Invisível (digitar 'pitot')",
      "icone": "phi",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "pitot"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Engenheiro hidráulico e geômetra",
      "pilula_texto": "Henri Pitot (1695–1771) inventou o tubo de Pitot (usado até hoje em aviões para medir velocidade!) e provou que em todo quadrilátero circunscrito AB + CD = BC + AD!",
      "desafio": {
        "pergunta": "Se AB + CD = 30 cm num quadrilátero circunscrito, qual é seu perímetro?",
        "opcoes": [
          "60 cm",
          "30 cm",
          "45 cm"
        ],
        "correta": 0,
        "explicacao": "Perímetro = 2 · 30 = 60 cm!"
      }
    },
    {
      "id": "ee8-gat-gauss",
      "titulo": "Soma Relâmpago de Gauss",
      "classe": "gatilho",
      "pagina": "8ano/livro-4/mod-55-56.html",
      "local": "Módulos 55–56 — digitar 'gauss' no teclado",
      "aparencia": "Invisível (digitar 'gauss')",
      "icone": "infinito",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "gauss"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "1 + 2 + ... + 100 em segundos",
      "pilula_texto": "Aos 9 anos, Carl Friedrich Gauss percebeu que 1+100 = 101, 2+99 = 101... formando 50 pares de 101, chegando a 5050 instantaneamente — pura generalização algébrica!",
      "desafio": {
        "pergunta": "Quanto vale a soma de 1 até 10 usando 5 pares de 11?",
        "opcoes": [
          "55",
          "50",
          "65"
        ],
        "correta": 0,
        "explicacao": "5 · 11 = 55!"
      }
    },
    {
      "id": "ee8-lab-hexagono",
      "titulo": "Colmeia Perfeita (n = 6)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-4/mod-65-67.html",
      "local": "Laboratório — ajustar n = 6 (Hexágono Regular)",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pr-n",
              "v": 6
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que abelhas constroem hexágonos?",
      "pilula_texto": "Entre os polígonos regulares que ladrilham o plano (triângulo, quadrado e hexágono), o hexágono guarda a maior área possível usando a menor quantidade de cera!",
      "desafio": {
        "pergunta": "Quantos hexágonos regulares se encontram em cada vértice para fechar 360°?",
        "opcoes": [
          "3 hexágonos (3 × 120°)",
          "4 hexágonos",
          "6 hexágonos"
        ],
        "correta": 0,
        "explicacao": "3 × 120° = 360° exatos!"
      }
    },
    {
      "id": "ee8-lab-octogono",
      "titulo": "Estrela de 20 Diagonais",
      "classe": "laboratorio",
      "pagina": "8ano/livro-4/mod-61-62.html",
      "local": "Laboratório — ajustar n = 8 (Octógono)",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-dp-n",
              "v": 8
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Diagonais crescem quadraticamente",
      "pilula_texto": "Enquanto um pentágono tem apenas 5 diagonais, dobrar para um decágono (n = 10) multiplica as diagonais por 7 (vai para 35 diagonais)!",
      "desafio": {
        "pergunta": "Qual polígono tem o número de diagonais igual ao número de lados?",
        "opcoes": [
          "Pentágono (5)",
          "Hexágono (6)",
          "Quadrado (4)"
        ],
        "correta": 0,
        "explicacao": "5·(5−3)/2 = 5!"
      }
    },
    {
      "id": "ee8-lab-qs-perfeito",
      "titulo": "Mosaico 100 = (7 + 3)²",
      "classe": "laboratorio",
      "pagina": "8ano/livro-4/mod-69.html",
      "local": "Laboratório — ajustar a = 7 e b = 3",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-qs-a",
              "v": 7
            },
            {
              "id": "rng-qs-b",
              "v": 3
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A força dos 4 blocos de área",
      "pilula_texto": "Com a = 7 e b = 3, temos 49 + 21 + 21 + 9 = 100! É visualmente impossível esquecer o termo 2ab quando você vê os dois retângulos verdes!",
      "desafio": {
        "pergunta": "No mosaico de (7 + 3)², qual é a soma das áreas dos dois retângulos ab?",
        "opcoes": [
          "42",
          "21",
          "58"
        ],
        "correta": 0,
        "explicacao": "2 · 7 · 3 = 42!"
      }
    },
    {
      "id": "ee8-lab-tqp-ok",
      "titulo": "Alinhamento TQP (3x + 4)²",
      "classe": "laboratorio",
      "pagina": "8ano/livro-5/mod-77-78.html",
      "local": "Laboratório — ajustar a = 3, b = 4 e m = 24",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "raiz",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-tqp-a",
              "v": 3
            },
            {
              "id": "rng-tqp-b",
              "v": 4
            },
            {
              "id": "rng-tqp-m",
              "v": 24
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A assinatura 2ab",
      "pilula_texto": "Em 9x² + 24x + 16, basta conferir 2 · 3x · 4 = 24x para confirmar em 2 segundos que se trata de (3x + 4)²!",
      "desafio": {
        "pergunta": "Se m = −24 em 9x² + mx + 16, qual seria a fatoração?",
        "opcoes": [
          "(3x − 4)²",
          "(3x + 4)(3x − 4)",
          "Não seria TQP"
        ],
        "correta": 0,
        "explicacao": "−24x também satisfaz ±2ab ⇒ (3x − 4)²!"
      }
    },
    {
      "id": "ee8-lab-parabola-sim",
      "titulo": "Raízes Simétricas (±3)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-5/mod-80-81.html",
      "local": "Laboratório — ajustar r₁ = −3 e r₂ = 3",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "raiz",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-fe-r1",
              "v": -3
            },
            {
              "id": "rng-fe-r2",
              "v": 3
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Diferença de Quadrados na Equação",
      "pilula_texto": "Quando as raízes são opostas (−3 e +3), o termo em x desaparece e obtemos exatamente x² − 9 = 0!",
      "desafio": {
        "pergunta": "Quais são as raízes de x² − 16 = 0?",
        "opcoes": [
          "−4 e +4",
          "Apenas +4",
          "0 e 4"
        ],
        "correta": 0,
        "explicacao": "(x + 4)(x − 4) = 0 ⇒ −4 e +4!"
      }
    },
    {
      "id": "ee8-lab-retangulo-pg",
      "titulo": "Paralelogramo Reto (90°)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-5/mod-94-96.html",
      "local": "Laboratório — ajustar ângulo α = 90°",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pg-ang",
              "v": 90
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Um ângulo reto puxa todos os outros!",
      "pilula_texto": "Basta um único ângulo de 90° em um paralelogramo para que o oposto e os dois consecutivos (180° − 90°) também virem 90°, transformando-o em retângulo!",
      "desafio": {
        "pergunta": "Todo retângulo é um paralelogramo?",
        "opcoes": [
          "Sim, sempre!",
          "Não, nunca",
          "Apenas se for quadrado"
        ],
        "correta": 0,
        "explicacao": "Retângulos têm 2 pares de lados paralelos!"
      }
    },
    {
      "id": "ee8-lab-torneiras-2h",
      "titulo": "Dupla Imbatível (3h e 6h → 2h)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-6/mod-105-106.html",
      "local": "Laboratório — ajustar a = 3 h e b = 6 h",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pf-a",
              "v": 3
            },
            {
              "id": "rng-pf-b",
              "v": 6
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Média Harmônica escondida nas torneiras",
      "pilula_texto": "O tempo junto (ab)/(a+b) é sempre MENOR que o tempo da torneira mais rápida — nunca a média aritmética!",
      "desafio": {
        "pergunta": "Duas torneiras iguais de 6 h cada, abertas juntas, enchem o tanque em:",
        "opcoes": [
          "3 horas",
          "6 horas",
          "12 horas"
        ],
        "correta": 0,
        "explicacao": "1/6 + 1/6 = 2/6 = 1/3 ⇒ 3 horas!"
      }
    },
    {
      "id": "ee8-lab-spi",
      "titulo": "Retas Coincidentes (SPI)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-6/mod-116-117.html",
      "local": "Laboratório — ajustar m₂ = 1 e q₂ = 1",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-sg-m",
              "v": 1
            },
            {
              "id": "rng-sg-q",
              "v": 1
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Infinitos pontos em comum",
      "pilula_texto": "Quando duas retas têm exatamente a mesma inclinação e o mesmo corte no eixo y, elas se sobrepõem completamente: todo ponto da reta é solução!",
      "desafio": {
        "pergunta": "Como classificamos um sistema de duas retas coincidentes?",
        "opcoes": [
          "SPI (Possível e Indeterminado)",
          "SI (Impossível)",
          "SPD (Determinado)"
        ],
        "correta": 0,
        "explicacao": "SPI possui infinitas soluções!"
      }
    },
    {
      "id": "ee8-lab-outlier50",
      "titulo": "O Salto do Outlier (X = 50)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-7/mod-142.html",
      "local": "Laboratório — arrastar X até 50",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-mm-x",
              "v": 50
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que economistas usam a Mediana",
      "pilula_texto": "Com X = 50, a média salta para 14,0 (maior que 4 dos 5 dados!), enquanto a mediana continua firme em 5!",
      "desafio": {
        "pergunta": "Qual medida não mudou nada quando X subiu de 10 para 50?",
        "opcoes": [
          "Mediana (e Moda)",
          "Média",
          "Soma total"
        ],
        "correta": 0,
        "explicacao": "Mediana e Moda permaneceram iguais a 5!"
      }
    },
    {
      "id": "ee8-lab-ineq-vazia",
      "titulo": "Faixa Impossível (S = ∅)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-8/mod-151-153.html",
      "local": "Laboratório — ajustar a = 4 e b = 1 (a > b)",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-si-a",
              "v": 4
            },
            {
              "id": "rng-si-b",
              "v": 1
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Interseção vazia na reta real",
      "pilula_texto": "Não existe nenhum número real que seja simultaneamente ≥ 4 e ≤ 1 — os dois intervalos não se tocam!",
      "desafio": {
        "pergunta": "Qual símbolo representa o conjunto vazio?",
        "opcoes": [
          "∅",
          "ℝ",
          "∞"
        ],
        "correta": 0,
        "explicacao": "∅ (ou { }) representa o conjunto sem elementos!"
      }
    },
    {
      "id": "ee8-lab-concentricas",
      "titulo": "Alvo Concêntrico (d = 0)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-8/mod-161.html",
      "local": "Laboratório — ajustar distância d = 0 cm",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "phi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-dc-d",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Ondas na água são concêntricas!",
      "pilula_texto": "Quando uma pedra cai num lago calmo, os círculos que se expandem compartilham exatamente o mesmo centro (d = 0): são circunferências concêntricas!",
      "desafio": {
        "pergunta": "A região em anel entre duas circunferências concêntricas chama-se:",
        "opcoes": [
          "Coroa circular",
          "Setor circular",
          "Segmento circular"
        ],
        "correta": 0,
        "explicacao": "Coroa circular!"
      }
    },
    {
      "id": "ee8-lab-semicirculo",
      "titulo": "Teorema de Tales no Círculo (180° → 90°)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-8/mod-165-166.html",
      "local": "Laboratório — ajustar arco AB = 180°",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-ai-a",
              "v": 180
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Um dos teoremas mais antigos da história",
      "pilula_texto": "Tales de Mileto (século VI a.C.) mostrou que qualquer ponto da circunferência ligado às pontas de um diâmetro forma sempre um ângulo reto de 90°!",
      "desafio": {
        "pergunta": "Qual é a metade do arco de uma semicircunferência (180°)?",
        "opcoes": [
          "90°",
          "60°",
          "45°"
        ],
        "correta": 0,
        "explicacao": "180° ÷ 2 = 90°!"
      }
    },
    {
      "id": "ee8-lab-soma7",
      "titulo": "A Rainha dos Dados (Soma 7)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-9/mod-178-180.html",
      "local": "Laboratório — selecionar soma alvo = 7",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-dd-s",
              "v": 7
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que jogos de tabuleiro amam o 7?",
      "pilula_texto": "Em dois dados comuns, a soma 7 ocupa a diagonal inteira da matriz 6×6 (6 chances em 36 = 1/6), seis vezes mais provável que a soma 2 ou a soma 12!",
      "desafio": {
        "pergunta": "Qual é a probabilidade de obter soma 12 em dois dados?",
        "opcoes": [
          "1/36",
          "6/36",
          "2/36"
        ],
        "correta": 0,
        "explicacao": "Apenas o par (6, 6) soma 12 ⇒ 1/36!"
      }
    },
    {
      "id": "ee8-lab-pfc100",
      "titulo": "Combo Máximo (5 × 5 × 4 = 100)",
      "classe": "laboratorio",
      "pagina": "8ano/livro-9/mod-169-171.html",
      "local": "Laboratório — ajustar m = 5, n = 5 e p = 4",
      "aparencia": "Descoberta automática no laboratório",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pfc-m",
              "v": 5
            },
            {
              "id": "rng-pfc-n",
              "v": 5
            },
            {
              "id": "rng-pfc-p",
              "v": 4
            }
          ]
        ]
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Explosão Combinatória",
      "pilula_texto": "Apenas 14 peças de roupa (5 + 5 + 4) geram 100 visuais diferentes — quase 4 meses sem repetir nenhuma combinação!",
      "desafio": {
        "pergunta": "Se adicionarmos 3 bonés às 100 combinações, o novo total será:",
        "opcoes": [
          "300",
          "103",
          "130"
        ],
        "correta": 0,
        "explicacao": "100 × 3 = 300 combinações!"
      }
    },
    {
      "id": "ee8-rel-01",
      "titulo": "Compasso de Euclides",
      "classe": "mescla",
      "pagina": "8ano/livro-1/mod-01-02.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "compasso",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Os Elementos de Euclides",
      "pilula_texto": "Escrito por volta de 300 a.C., Os Elementos organizou toda a geometria plana a partir de apenas 5 postulados!",
      "desafio": {
        "pergunta": "Qual instrumento clássico traça arcos equidistantes de um centro?",
        "opcoes": [
          "Compasso",
          "Transferidor",
          "Esquadro"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: Compasso!"
      }
    },
    {
      "id": "ee8-rel-02",
      "titulo": "A Fração Infinita 0,999...",
      "classe": "mescla",
      "pagina": "8ano/livro-1/mod-04-05.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "infinito",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "0,999... é exatamente igual a 1!",
      "pilula_texto": "Pela fração geratriz, 0,999... = 9/9 = 1! Não é 'quase' 1 — é matematicamente idêntico a 1!",
      "desafio": {
        "pergunta": "Qual é a fração geratriz de 0,333...?",
        "opcoes": [
          "1/3",
          "3/10",
          "3/99"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 1/3!"
      }
    },
    {
      "id": "ee8-rel-03",
      "titulo": "A Crise de √2",
      "classe": "mescla",
      "pagina": "8ano/livro-1/mod-08-09.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "raiz",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "O primeiro irracional da história",
      "pilula_texto": "Quando os pitagóricos descobriram que a diagonal de um quadrado de lado 1 mede √2 (e não pode ser escrita como fração), revolucionaram a Matemática!",
      "desafio": {
        "pergunta": "√2 pertence a qual conjunto?",
        "opcoes": [
          "Irracionais (I)",
          "Racionais (ℚ)",
          "Inteiros (ℤ)"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: Irracionais (I)!"
      }
    },
    {
      "id": "ee8-rel-04",
      "titulo": "A Potência do Zero",
      "classe": "mescla",
      "pagina": "8ano/livro-1/mod-13-15.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "ovo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que a⁰ = 1 (para a ≠ 0)?",
      "pilula_texto": "Porque aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰, e qualquer número não nulo dividido por si mesmo vale 1!",
      "desafio": {
        "pergunta": "Quanto vale 2027⁰?",
        "opcoes": [
          "1",
          "0",
          "2027"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 1!"
      }
    },
    {
      "id": "ee8-rel-05",
      "titulo": "Viagem na Velocidade da Luz",
      "classe": "mescla",
      "pagina": "8ano/livro-1/mod-17.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "estrela",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Notação Científica no Espaço",
      "pilula_texto": "A luz percorre cerca de 3 · 10⁸ m/s! Sem notação científica, astrônomos gastariam linhas inteiras só com zeros!",
      "desafio": {
        "pergunta": "Como escrevemos 450.000 em notação científica?",
        "opcoes": [
          "4,5 · 10⁵",
          "45 · 10⁴",
          "0,45 · 10⁶"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 4,5 · 10⁵!"
      }
    },
    {
      "id": "ee8-rel-06",
      "titulo": "Al-Khwarizmi e a Álgebra",
      "classe": "mescla",
      "pagina": "8ano/livro-2/mod-19-20.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "phi",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "A origem da palavra Álgebra",
      "pilula_texto": "O termo Álgebra vem do livro 'Al-Jabr' do matemático persa Al-Khwarizmi (século IX), cujo nome também deu origem à palavra 'algoritmo'!",
      "desafio": {
        "pergunta": "Qual termo representa uma expressão com 1 único termo algébrico?",
        "opcoes": [
          "Monômio",
          "Trinômio",
          "Polinômio de 4 termos"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: Monômio!"
      }
    },
    {
      "id": "ee8-rel-07",
      "titulo": "Balança dos Polinômios",
      "classe": "mescla",
      "pagina": "8ano/livro-2/mod-23-24.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "cubo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Só semelhantes se somam",
      "pilula_texto": "Assim como não somamos 3 maçãs + 2 bicicletas para dar '5 maçãcletas', só somamos monômios com a mesma parte literal!",
      "desafio": {
        "pergunta": "Quanto vale 5x² − 2x²?",
        "opcoes": [
          "3x²",
          "3x⁴",
          "3"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 3x²!"
      }
    },
    {
      "id": "ee8-rel-08",
      "titulo": "Arquimedes e o Volume",
      "classe": "mescla",
      "pagina": "8ano/livro-2/mod-27-28.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "cubo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "1 dm³ = 1 Litro!",
      "pilula_texto": "Um cubo oco de 10 cm × 10 cm × 10 cm (1.000 cm³) comporta exatamente 1 litro de água!",
      "desafio": {
        "pergunta": "Quantos litros cabem em 1 m³?",
        "opcoes": [
          "1.000 litros",
          "100 litros",
          "10 litros"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 1.000 litros!"
      }
    },
    {
      "id": "ee8-rel-09",
      "titulo": "Troféu da Praça Central",
      "classe": "mescla",
      "pagina": "8ano/livro-2/revisao-cap-06.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "estrela",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Álgebra + Geometria de Mãos Dadas",
      "pilula_texto": "No Livro 2 você uniu operações com polinômios ao cálculo de áreas e volumes variáveis!",
      "desafio": {
        "pergunta": "Qual é o volume de um cubo de aresta 2x?",
        "opcoes": [
          "8x³",
          "6x³",
          "2x³"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 8x³!"
      }
    },
    {
      "id": "ee8-rel-10",
      "titulo": "Relógio Babilônico (Base 60)",
      "classe": "mescla",
      "pagina": "8ano/livro-3/mod-39-40.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "pi",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que 1 hora tem 60 minutos?",
      "pilula_texto": "Os babilônios escolheram a base 60 há mais de 4.000 anos porque 60 tem 12 divisores inteiros (1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60)!",
      "desafio": {
        "pergunta": "Quantos minutos há em 2°?",
        "opcoes": [
          "120'",
          "60'",
          "200'"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 120'!"
      }
    },
    {
      "id": "ee8-rel-11",
      "titulo": "O Z dos Alternos Internos",
      "classe": "mescla",
      "pagina": "8ano/livro-3/mod-43-45.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "triangulo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Atalho visual nas paralelas",
      "pilula_texto": "Sempre que uma transversal cruza duas paralelas, o formato de 'Z' revela ângulos alternos internos exatamente iguais!",
      "desafio": {
        "pergunta": "Ângulos colaterais internos entre paralelas somam:",
        "opcoes": [
          "180°",
          "90°",
          "360°"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 180°!"
      }
    },
    {
      "id": "ee8-rel-12",
      "titulo": "A Rigidez do Triângulo",
      "classe": "mescla",
      "pagina": "8ano/livro-3/mod-53-54.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "triangulo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que pontes usam treliças triangulares?",
      "pilula_texto": "O triângulo é o único polígono rígido: fixados os 3 lados, seus ângulos não mudam sob pressão!",
      "desafio": {
        "pergunta": "Os segmentos 3 cm, 4 cm e 8 cm formam triângulo?",
        "opcoes": [
          "Não (3 + 4 < 8)",
          "Sim, acutângulo",
          "Sim, retângulo"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: Não (3 + 4 < 8)!"
      }
    },
    {
      "id": "ee8-rel-13",
      "titulo": "Lei do Quadrado-Cubo de Galileu",
      "classe": "mescla",
      "pagina": "8ano/livro-4/mod-59-60.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "cubo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que não existem formigas gigantes?",
      "pilula_texto": "Galileu explicou que, ao multiplicar um corpo por k, a resistência dos ossos cresce com k², mas o peso (volume) cresce com k³!",
      "desafio": {
        "pergunta": "Se dobrarmos o lado de um cubo (k = 2), o volume multiplica por:",
        "opcoes": [
          "8",
          "4",
          "2"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 8!"
      }
    },
    {
      "id": "ee8-rel-14",
      "titulo": "Volta Completa de 360°",
      "classe": "mescla",
      "pagina": "8ano/livro-4/mod-63-64.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "compasso",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Sₑ = 360° é universal!",
      "pilula_texto": "Imagine caminhar pelo contorno de qualquer polígono convexo até voltar ao início: a soma de todas as curvas que você fez será sempre uma volta exata de 360°!",
      "desafio": {
        "pergunta": "Quanto vale Sₑ de um polígono de 100 lados?",
        "opcoes": [
          "360°",
          "18000°",
          "180°"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 360°!"
      }
    },
    {
      "id": "ee8-rel-15",
      "titulo": "Truque Mental do 99 × 101",
      "classe": "mescla",
      "pagina": "8ano/livro-4/mod-71.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "estrela",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Diferença de Quadrados no Dia a Dia",
      "pilula_texto": "99 · 101 = (100 − 1)(100 + 1) = 10.000 − 1 = 9.999 em menos de 1 segundo!",
      "desafio": {
        "pergunta": "Usando (50 + 2)(50 − 2), quanto vale 52 · 48?",
        "opcoes": [
          "2496",
          "2504",
          "2480"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 2496!"
      }
    },
    {
      "id": "ee8-rel-16",
      "titulo": "Azulejo Dourado",
      "classe": "mescla",
      "pagina": "8ano/livro-4/revisao-cap-11.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "phi",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Metade do Caminho no 8º Ano!",
      "pilula_texto": "Ao concluir o Livro 4, você dominou Generalizações, Polígonos e Produtos Notáveis!",
      "desafio": {
        "pergunta": "Qual é o desenvolvimento de (x − 4)²?",
        "opcoes": [
          "x² − 8x + 16",
          "x² − 16",
          "x² − 8x − 16"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: x² − 8x + 16!"
      }
    },
    {
      "id": "ee8-rel-17",
      "titulo": "A Chave da Fatoração",
      "classe": "mescla",
      "pagina": "8ano/livro-5/mod-73-74.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "raiz",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Fatorar é destravar cadeados",
      "pilula_texto": "Colocar o fator comum em evidência é sempre o primeiro passo antes de tentar qualquer outro caso de fatoração!",
      "desafio": {
        "pergunta": "Qual é o fator comum de 15x² + 10x?",
        "opcoes": [
          "5x",
          "5x²",
          "10x"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 5x!"
      }
    },
    {
      "id": "ee8-rel-18",
      "titulo": "Soma de Quadrados Irredutível",
      "classe": "mescla",
      "pagina": "8ano/livro-5/mod-76.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "ovo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Cuidado com a² + b²!",
      "pilula_texto": "Enquanto a² − b² = (a + b)(a − b) fatora facilmente, a soma a² + b² não se fatora nos números reais!",
      "desafio": {
        "pergunta": "Qual é a fatoração de x² − 81?",
        "opcoes": [
          "(x + 9)(x − 9)",
          "(x − 9)²",
          "Irredutível"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: (x + 9)(x − 9)!"
      }
    },
    {
      "id": "ee8-rel-19",
      "titulo": "Proibido Dividir por Zero",
      "classe": "mescla",
      "pagina": "8ano/livro-5/mod-84-85.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "infinito",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que a Condição de Existência importa?",
      "pilula_texto": "Dividir por zero gera contradições matemáticas famosas (como 'provar' que 1 = 2!). Por isso exigimos sempre denominador ≠ 0!",
      "desafio": {
        "pergunta": "Qual é a C.E. de 7/(x − 9)?",
        "opcoes": [
          "x ≠ 9",
          "x ≠ 0",
          "x ≠ −9"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: x ≠ 9!"
      }
    },
    {
      "id": "ee8-rel-20",
      "titulo": "O Clube Exclusivo do Quadrado",
      "classe": "mescla",
      "pagina": "8ano/livro-5/mod-97-99.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "cubo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Quadrado = Retângulo ∩ Losango",
      "pilula_texto": "O quadrado herda os 4 ângulos retos do retângulo e os 4 lados congruentes do losango — suas diagonais são iguais, perpendiculares e a 45°!",
      "desafio": {
        "pergunta": "As diagonais de um losango se cruzam formando:",
        "opcoes": [
          "90°",
          "60°",
          "45°"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 90°!"
      }
    },
    {
      "id": "ee8-rel-21",
      "titulo": "Caçador de Raízes Estranhas",
      "classe": "mescla",
      "pagina": "8ano/livro-6/mod-103-104.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "raiz",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Sempre confira na C.E.!",
      "pilula_texto": "Numa equação fracionária, a álgebra pode devolver um valor que zera o denominador original — chamamos esse intruso de raiz estranha!",
      "desafio": {
        "pergunta": "Se x = 3 zera o denominador da equação, S é:",
        "opcoes": [
          "S = ∅",
          "S = {3}",
          "S = {0}"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: S = ∅!"
      }
    },
    {
      "id": "ee8-rel-22",
      "titulo": "O Poder da Adição",
      "classe": "mescla",
      "pagina": "8ano/livro-6/mod-108-109.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "estrela",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Sistemas em 1 linha",
      "pilula_texto": "Quando as equações têm +y e −y prontos, somar as linhas cancela uma incógnita instantaneamente!",
      "desafio": {
        "pergunta": "Em { x + y = 10 ; x − y = 2 }, quanto vale x?",
        "opcoes": [
          "6",
          "4",
          "8"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 6!"
      }
    },
    {
      "id": "ee8-rel-23",
      "titulo": "René Descartes e a Mosca no Teto",
      "classe": "mescla",
      "pagina": "8ano/livro-6/mod-114-115.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "compasso",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "O nascimento do Plano Cartesiano",
      "pilula_texto": "Conta a história que Descartes imaginou localizar uma mosca no teto medindo suas distâncias a duas paredes perpendiculares — nascia o par ordenado (x, y)!",
      "desafio": {
        "pergunta": "Onde a reta y = 2x + 6 corta o eixo y?",
        "opcoes": [
          "(0, 6)",
          "(6, 0)",
          "(0, 2)"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: (0, 6)!"
      }
    },
    {
      "id": "ee8-rel-24",
      "titulo": "Mosaicos de M. C. Escher",
      "classe": "mescla",
      "pagina": "8ano/livro-7/mod-121-122.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "phi",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Arte pura feita de isometrias",
      "pilula_texto": "O artista holandês M. C. Escher usou reflexões, translações e rotações para criar desenhos infinitos de pássaros e peixes que se encaixam sem folgas!",
      "desafio": {
        "pergunta": "Qual isometria apenas desliza a figura sem girar?",
        "opcoes": [
          "Translação",
          "Rotação",
          "Reflexão"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: Translação!"
      }
    },
    {
      "id": "ee8-rel-25",
      "titulo": "Equilibrando um Triângulo no Dedo",
      "classe": "mescla",
      "pagina": "8ano/livro-7/mod-127-128.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "triangulo",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "O Baricentro na Prática",
      "pilula_texto": "Se você recortar qualquer triângulo em papelão e apoiar a ponta de um lápis exatamente no baricentro (G), ele fica equilibrado perfeitamente!",
      "desafio": {
        "pergunta": "O baricentro é o encontro das três:",
        "opcoes": [
          "Medianas",
          "Alturas",
          "Mediatrizes"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: Medianas!"
      }
    },
    {
      "id": "ee8-rel-26",
      "titulo": "Florence Nightingale e os Gráficos",
      "classe": "mescla",
      "pagina": "8ano/livro-7/mod-134-136.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "pi",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Gráficos que salvaram vidas",
      "pilula_texto": "No século XIX, Florence Nightingale revolucionou a Estatística usando gráficos circulares para provar a importância da higiene nos hospitais!",
      "desafio": {
        "pergunta": "No gráfico de setores, 50% equivale a:",
        "opcoes": [
          "180°",
          "90°",
          "50°"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 180°!"
      }
    },
    {
      "id": "ee8-rel-27",
      "titulo": "Por que o Negativo Inverte?",
      "classe": "mescla",
      "pagina": "8ano/livro-8/mod-145-147.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "infinito",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Teste numérico de 1 segundo",
      "pilula_texto": "Sabemos que 2 < 5. Multiplique ambos por −1: −2 é MAIOR que −5 (−2 > −5)! Por isso o sinal sempre inverte!",
      "desafio": {
        "pergunta": "Resolvendo −x > 4, obtemos:",
        "opcoes": [
          "x < −4",
          "x > −4",
          "x < 4"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: x < −4!"
      }
    },
    {
      "id": "ee8-rel-28",
      "titulo": "Corda vs. Diâmetro",
      "classe": "mescla",
      "pagina": "8ano/livro-8/mod-158.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "compasso",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "O recordista do círculo",
      "pilula_texto": "Nenhuma corda consegue superar o diâmetro — ele é o único segmento que atravessa o centro O!",
      "desafio": {
        "pergunta": "Se o raio mede 7,5 cm, o diâmetro mede:",
        "opcoes": [
          "15 cm",
          "3,75 cm",
          "7,5 cm"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 15 cm!"
      }
    },
    {
      "id": "ee8-rel-29",
      "titulo": "Quadrilátero Inscrito Perfeito",
      "classe": "mescla",
      "pagina": "8ano/livro-8/mod-168.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "phi",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "180° em cada par oposto",
      "pilula_texto": "Um trapézio isósceles sempre cabe com os 4 vértices sobre uma circunferência porque seus ângulos opostos somam exatamente 180°!",
      "desafio": {
        "pergunta": "Num quadrilátero inscrito com Â = 100°, Ĉ mede:",
        "opcoes": [
          "80°",
          "100°",
          "90°"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 80°!"
      }
    },
    {
      "id": "ee8-rel-30",
      "titulo": "Selo Supremo do 8º Ano",
      "classe": "mescla",
      "pagina": "8ano/livro-9/revisao-cap-22.html",
      "local": "Relíquia discreta escondida no rodapé da página",
      "aparencia": "Símbolo discreto no rodapé (acende ao passar o mouse)",
      "icone": "estrela",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Parabéns, Guardião de Vila Brisa!",
      "pilula_texto": "Você percorreu todos os 9 Livros, 22 Capítulos e 180 Módulos do 8º Ano! Rumo ao 9º Ano com base de aço!",
      "desafio": {
        "pergunta": "Qual é a probabilidade de um evento certo acontecer?",
        "opcoes": [
          "100% (ou 1)",
          "50%",
          "0%"
        ],
        "correta": 0,
        "explicacao": "Resposta confirmada: 100% (ou 1)!"
      }
    }
  ]
};
