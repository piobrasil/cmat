/* =========================================================================
   CMAT — Catálogo Central de Easter Eggs (9º Ano • 100 Segredos: 53/37/10)
   Ordenado por Livro e Capítulo • Fonte offline espelhada de dados/easter-eggs-9ano.json
   Prof. Pedro Ivo Brasil
   ========================================================================= */
window.CMAT_EASTER_EGGS = {
  "versao": "2.0-completo-100",
  "serie": "9º Ano",
  "totais": {
    "total": 100,
    "laboratorio": 53,
    "visual_mescla": 37,
    "gatilho": 10
  },
  "classes": {
    "laboratorio": "Descoberta matemática disparada ao encontrar um caso especial no simulador.",
    "visual": "Símbolo discreto escondido no rodapé da página (acende ao passar o mouse).",
    "mescla": "Símbolo discreto combinado com pílula de conhecimento e mini-desafio bonificado.",
    "gatilho": "Sequência secreta de cliques ou código no teclado (invisível até ser acionada)."
  },
  "eggs": [
    {
      "id": "ee-logo-pi",
      "titulo": "O Segredo de Arquimedes (π)",
      "classe": "gatilho",
      "pagina": "index.html",
      "local": "Página Inicial — 5 cliques rápidos no logo CMAT ou digitar '314' no teclado",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "pi",
      "gatilho_secreto": {
        "tipo": "logo_ou_codigo",
        "codigo": "314",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Como Arquimedes cercou o número π",
      "pilula_texto": "Mais de 2.200 anos atrás, sem calculadoras, Arquimedes desenhou polígonos de até 96 lados por dentro e por fora de um círculo para provar que π fica entre 3,1408 e 3,1429!",
      "desafio": {
        "pergunta": "Qual fração famosa, usada por Arquimedes, aproxima π com erro menor que 0,05%?",
        "opcoes": [
          "22 / 7",
          "19 / 6",
          "31 / 10"
        ],
        "correta": 0,
        "explicacao": "22 ÷ 7 ≈ 3,142857, muito próximo de π ≈ 3,141593!"
      }
    },
    {
      "id": "ee-lab-razao-aurea",
      "titulo": "A Razão de Fibonacci (8 : 5)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-1/mod-01-02.html",
      "local": "Misturador de Razão — ajustar para 400 mL e 250 mL (razão 8 : 5)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "phi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-suco",
              "v": 400
            },
            {
              "id": "rng-agua",
              "v": 250
            }
          ],
          [
            {
              "id": "rng-suco",
              "v": 250
            },
            {
              "id": "rng-agua",
              "v": 400
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Da jarra de suco à Razão Áurea (φ)",
      "pilula_texto": "A razão 8 : 5 = 1,6 usa dois termos consecutivos de Fibonacci (1, 1, 2, 3, 5, 8, 13...). Quanto mais avançamos nessa sequência, mais a razão se aproxima do número de ouro φ ≈ 1,618.",
      "desafio": {
        "pergunta": "Na sequência de Fibonacci (1, 1, 2, 3, 5, 8, 13, ...), qual é o próximo número?",
        "opcoes": [
          "19",
          "21",
          "24"
        ],
        "correta": 1,
        "explicacao": "Cada termo é a soma dos dois anteriores: 8 + 13 = 21."
      }
    },
    {
      "id": "ee-gat-livro1-1618",
      "titulo": "O Código de Ouro (1618)",
      "classe": "gatilho",
      "pagina": "9ano/livro-1/mod-03-04.html",
      "local": "Livro 1 (Mód. 3–4) — digitar '1618' no teclado ou dar 5 cliques no título do módulo",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "phi",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "1618",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O número φ que aparece na arte e na biologia",
      "pilula_texto": "1,6180339... é a solução positiva de φ² = φ + 1. Ele tem a propriedade única de que 1/φ = φ − 1 (≈ 0,618)!",
      "desafio": {
        "pergunta": "Se 1/φ ≈ 0,618 e φ ≈ 1,618, quanto vale φ − 1/φ?",
        "opcoes": [
          "0",
          "1",
          "2"
        ],
        "correta": 1,
        "explicacao": "1,618 − 0,618 = 1 exatamente!"
      }
    },
    {
      "id": "ee-lab-proporcao-exata",
      "titulo": "Proporção Perfeita (1 : 2)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-1/mod-03-04.html",
      "local": "Lab de Proporção — ajustar a = 10 e b = 20",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "phi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-prop-a",
              "v": 10
            },
            {
              "id": "rng-prop-b",
              "v": 20
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "A propriedade fundamental das proporções",
      "pilula_texto": "Na igualdade a/b = c/d, o produto dos meios é sempre igual ao produto dos extremos (a·d = b·c). Essa regra era usada por mercadores renascentistas para converter moedas entre cidades!",
      "desafio": {
        "pergunta": "Se 10 / 20 = x / 30, qual é o valor de x?",
        "opcoes": [
          "12",
          "15",
          "18"
        ],
        "correta": 1,
        "explicacao": "10 · 30 = 20 · x ⇒ 300 = 20x ⇒ x = 15."
      }
    },
    {
      "id": "ee-lab-regra-tres",
      "titulo": "A Regra de Ouro dos Mercadores",
      "classe": "laboratorio",
      "pagina": "9ano/livro-1/mod-05-07.html",
      "local": "Lab de Regra de Três — ajustar os dois primeiros controles para 10 e 10",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-rt-1",
              "v": 10
            },
            {
              "id": "rng-rt-2",
              "v": 10
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que a Regra de Três era chamada de Regra de Ouro?",
      "pilula_texto": "Na Idade Média, a regra de três era considerada tão útil no comércio que os livros a chamavam de 'Regra de Ouro'. O único cuidado é checar se as grandezas são direta ou inversamente proporcionais!",
      "desafio": {
        "pergunta": "Se 4 operários fazem um muro em 6 dias, em quantos dias 8 operários (no mesmo ritmo) fazem o mesmo muro?",
        "opcoes": [
          "3 dias",
          "12 dias",
          "4 dias"
        ],
        "correta": 0,
        "explicacao": "Dobrou o número de operários, cai pela metade o tempo: 6 ÷ 2 = 3 dias (inversamente proporcionais)."
      }
    },
    {
      "id": "ee-lab-porcentagem-armadilha",
      "titulo": "A Armadilha do +50% e −50%",
      "classe": "laboratorio",
      "pagina": "9ano/livro-1/mod-08-10.html",
      "local": "Lab de Porcentagem — ajustar as duas variações para 50% e 50%",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pct-p1",
              "v": 50
            },
            {
              "id": "rng-pct-p2",
              "v": 50
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Subir 50% e cair 50% NÃO volta ao valor inicial!",
      "pilula_texto": "Se um produto de R$ 100 sobe 50%, vai para R$ 150. Se depois cai 50%, perde metade de 150 (R$ 75) e termina em R$ 75 — um prejuízo real de 25%!",
      "desafio": {
        "pergunta": "Um item de R$ 200 sobe 50% e depois cai 50%. Qual é o preço final?",
        "opcoes": [
          "R$ 200",
          "R$ 150",
          "R$ 175"
        ],
        "correta": 1,
        "explicacao": "200 × 1,5 × 0,5 = 200 × 0,75 = R$ 150."
      }
    },
    {
      "id": "ee-lab-variacoes-constante",
      "titulo": "O Ponto Zero do Coeficiente",
      "classe": "laboratorio",
      "pagina": "9ano/livro-1/mod-11-18.html",
      "local": "Lab de Variações — ajustar b = 0 e k = 2 (proporcionalidade pura)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-b",
              "v": 0
            },
            {
              "id": "rng-k",
              "v": 2
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quando a reta passa exatamente pela origem (0, 0)",
      "pilula_texto": "Só existe proporcionalidade direta quando b = 0 (y = k·x): a reta passa pela origem (0, 0). Se houver taxa fixa (b ≠ 0), dobrar x já não dobra y!",
      "desafio": {
        "pergunta": "Em y = 2x + 3, se x dobra de 1 para 2, o valor de y dobra?",
        "opcoes": [
          "Sim, sempre dobra",
          "Não, passa de 5 para 7",
          "Sim, porque k = 2"
        ],
        "correta": 1,
        "explicacao": "Para x = 1, y = 5; para x = 2, y = 7 (que não é o dobro de 5)."
      }
    },
    {
      "id": "ee-mescla-revisao-cap1",
      "titulo": "O Ovo do Cálculo Relâmpago",
      "classe": "mescla",
      "pagina": "9ano/livro-1/revisao-cap-01.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "ovo",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Truque mental para quadrados terminados em 5",
      "pilula_texto": "Quer calcular 35² de cabeça? Pegue o algarismo antes do 5 (o 3), multiplique pelo próximo inteiro (3 × 4 = 12) e junte 25 no final: 1225! Funciona para qualquer número terminado em 5.",
      "desafio": {
        "pergunta": "Usando esse truque de cabeça, quanto é 65²?",
        "opcoes": [
          "3625",
          "4225",
          "4525"
        ],
        "correta": 1,
        "explicacao": "6 × 7 = 42; juntando 25 temos 4225!"
      }
    },
    {
      "id": "ee-vis-mod19-reais",
      "titulo": "Os Conjuntos Encaixados",
      "classe": "visual",
      "pagina": "9ano/livro-2/mod-19.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "infinito",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Dos Naturais aos Reais: uma matrioska numérica",
      "pilula_texto": "Os conjuntos N ⊂ Z ⊂ Q ⊂ R funcionam como bonecas russas: cada ampliação nasceu para resolver uma conta antes impossível (subtração, divisão e raízes não exatas)!",
      "desafio": {
        "pergunta": "Qual destes números é irracional?",
        "opcoes": [
          "0,333...",
          "√9",
          "√5"
        ],
        "correta": 2,
        "explicacao": "√5 não é exata e tem infinitas casas decimais não periódicas."
      }
    },
    {
      "id": "ee-vis-mod20-potencia",
      "titulo": "Por que a⁰ = 1?",
      "classe": "visual",
      "pagina": "9ano/livro-2/mod-20-21.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "estrela",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O padrão das divisões sucessivas",
      "pilula_texto": "2³ = 8, 2² = 4, 2¹ = 2... a cada passo dividimos por 2! Continuando o padrão, 2⁰ = 2 ÷ 2 = 1 e 2⁻¹ = 1/2. A Matemática nunca chuta: ela preserva os padrões!",
      "desafio": {
        "pergunta": "Quanto vale 7⁰ + 5¹?",
        "opcoes": [
          "5",
          "6",
          "12"
        ],
        "correta": 1,
        "explicacao": "7⁰ = 1 e 5¹ = 5 ⇒ 1 + 5 = 6."
      }
    },
    {
      "id": "ee-lab-notacao-avogadro",
      "titulo": "Escala Astronômica (10¹²)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-2/mod-22-23.html",
      "local": "Lab de Notação Científica — levar o expoente n ao extremo (12 ou −12)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-not-n",
              "v": 12
            }
          ],
          [
            {
              "id": "rng-not-n",
              "v": -12
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Do trilhão ao picômetro com um único expoente",
      "pilula_texto": "10¹² equivale a 1 trilhão (prefixo Tera, como em Terabyte!), enquanto 10⁻¹² é um trilionésimo (prefixo pico). A notação científica evita contar dezenas de zeros!",
      "desafio": {
        "pergunta": "Quantos zeros tem o número 1 × 10⁹ (1 bilhão)?",
        "opcoes": [
          "6 zeros",
          "9 zeros",
          "12 zeros"
        ],
        "correta": 1,
        "explicacao": "10⁹ = 1 000 000 000, exatamente 9 zeros."
      }
    },
    {
      "id": "ee-vis-rev-cap2",
      "titulo": "O Grão de Trigo no Xadrez",
      "classe": "visual",
      "pagina": "9ano/livro-2/revisao-cap-02.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "estrela",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A lenda exponencial do tabuleiro de xadrez",
      "pilula_texto": "Colocando 1 grão na 1ª casa, 2 na 2ª, 4 na 3ª e dobrando até a 64ª casa, o total chega a 2⁶⁴ − 1 grãos — mais trigo do que toda a produção mundial de séculos!",
      "desafio": {
        "pergunta": "Quanto vale 2¹⁰?",
        "opcoes": [
          "512",
          "1024",
          "2048"
        ],
        "correta": 1,
        "explicacao": "2¹⁰ = 1024 (a base do Kilobyte na computação!)."
      }
    },
    {
      "id": "ee-lab-raiz-dois",
      "titulo": "O Escândalo de √2",
      "classe": "laboratorio",
      "pagina": "9ano/livro-2/mod-24.html",
      "local": "Lab de Estimativa de Raízes — ajustar a estimativa exatamente em 1,4",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "raiz",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-raiz-est",
              "v": 1.4
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "O número que assustou os pitagóricos",
      "pilula_texto": "Os pitagóricos acreditavam que tudo no universo podia ser escrito como fração. Quando descobriram que √2 ≈ 1,4142... (a diagonal do quadrado de lado 1) é irracional, a história conta que tentaram manter segredo!",
      "desafio": {
        "pergunta": "Entre quais dois inteiros consecutivos está √10?",
        "opcoes": [
          "2 e 3",
          "3 e 4",
          "4 e 5"
        ],
        "correta": 1,
        "explicacao": "Como 3² = 9 e 4² = 16, temos 3 < √10 < 4."
      }
    },
    {
      "id": "ee-gat-livro2-1414",
      "titulo": "Código da Raiz de Dois (1414)",
      "classe": "gatilho",
      "pagina": "9ano/livro-2/mod-25-26.html",
      "local": "Livro 2 (Mód. 25–26) — digitar '1414' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "raiz",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "1414",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A diagonal que inaugurou os irracionais",
      "pilula_texto": "Um quadrado de lado 1 tem diagonal √2 ≈ 1,41421356... — um número com infinitas casas decimais sem padrão repetitivo!",
      "desafio": {
        "pergunta": "Quanto vale (√2)⁴?",
        "opcoes": [
          "2",
          "4",
          "8"
        ],
        "correta": 1,
        "explicacao": "(√2)² = 2, logo (√2)⁴ = 2² = 4."
      }
    },
    {
      "id": "ee-vis-mod27-radicais",
      "titulo": "A Origem do Símbolo √",
      "classe": "visual",
      "pagina": "9ano/livro-2/mod-27.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "raiz",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Um 'r' esticado há 500 anos!",
      "pilula_texto": "O símbolo √ surgiu em 1525, na Alemanha, como uma estilização da letra 'r' minúscula da palavra latina 'radix' (raiz)!",
      "desafio": {
        "pergunta": "Qual é a forma simplificada de √50?",
        "opcoes": [
          "5√2",
          "2√5",
          "25√2"
        ],
        "correta": 0,
        "explicacao": "√50 = √(25 × 2) = 5√2."
      }
    },
    {
      "id": "ee-vis-mod36-racionaliz",
      "titulo": "Por que Racionalizar?",
      "classe": "visual",
      "pagina": "9ano/livro-2/mod-36.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "raiz",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Dividir por inteiro era muito mais fácil antes das calculadoras!",
      "pilula_texto": "Calcular 1 ÷ 1,41421 na mão é trabalhoso, mas calcular 1,41421 ÷ 2 (que é √2 / 2) é imediato! Por isso racionalizar denominadores virou padrão.",
      "desafio": {
        "pergunta": "Racionalizando 6 / √3, obtemos:",
        "opcoes": [
          "2√3",
          "3√3",
          "6√3"
        ],
        "correta": 0,
        "explicacao": "(6√3) / 3 = 2√3."
      }
    },
    {
      "id": "ee-vis-rev-cap3",
      "titulo": "A Raiz Dentro da Raiz",
      "classe": "visual",
      "pagina": "9ano/livro-2/revisao-cap-03.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "raiz",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Radicais aninhados e expoentes fracionários",
      "pilula_texto": "Extrair a raiz quadrada da raiz quadrada de um número equivale à raiz quarta! Em potências, (a^(1/2))^(1/2) = a^(1/4).",
      "desafio": {
        "pergunta": "Quanto vale √(√81)?",
        "opcoes": [
          "3",
          "9",
          "27"
        ],
        "correta": 0,
        "explicacao": "√81 = 9 e √9 = 3."
      }
    },
    {
      "id": "ee-vis-mod37-segmentos",
      "titulo": "A Divisão Áurea de um Segmento",
      "classe": "visual",
      "pagina": "9ano/livro-3/mod-37-39.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "phi",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O ponto que encantou artistas e arquitetos",
      "pilula_texto": "Dividir um segmento de modo que o todo esteja para a parte maior assim como a maior está para a menor gera a famosa razão áurea φ ≈ 1,618.",
      "desafio": {
        "pergunta": "Se AB = 4 cm e CD = 12 cm, qual é a razão AB / CD?",
        "opcoes": [
          "1/2",
          "1/3",
          "1/4"
        ],
        "correta": 1,
        "explicacao": "4 / 12 = 1 / 3."
      }
    },
    {
      "id": "ee-lab-isometrias-origem",
      "titulo": "Translação Nula (Identidade)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-3/mod-40-41.html",
      "local": "Lab de Isometrias — zerar o vetor de translação (dx = 0 e dy = 0)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "compasso",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-iso-dx",
              "v": 0
            },
            {
              "id": "rng-iso-dy",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "A transformação identidade na Geometria",
      "pilula_texto": "Quando deslocamos uma figura por (0, 0), ela permanece imóvel — é o elemento neutro das isometrias, análogo ao zero na adição!",
      "desafio": {
        "pergunta": "Qual destas transformações NÃO preserva o tamanho da figura?",
        "opcoes": [
          "Translação",
          "Rotação",
          "Homotetia de razão 2"
        ],
        "correta": 2,
        "explicacao": "Homotetia de razão 2 dobra as medidas; translação, rotação e reflexão preservam o tamanho."
      }
    },
    {
      "id": "ee-gat-livro3-345",
      "titulo": "O Código da Semelhança (345)",
      "classe": "gatilho",
      "pagina": "9ano/livro-3/mod-42-43.html",
      "local": "Livro 3 (Mód. 42–43) — digitar '345' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "triangulo",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "345",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A família infinita de triângulos semelhantes ao 3–4–5",
      "pilula_texto": "Multiplicando (3, 4, 5) por qualquer número positivo k, obtemos infinitos triângulos retângulos semelhantes: (6, 8, 10), (9, 12, 15), (15, 20, 25)...",
      "desafio": {
        "pergunta": "Um triângulo semelhante ao 3–4–5 tem lado menor igual a 15. Qual é o maior lado?",
        "opcoes": [
          "20",
          "25",
          "30"
        ],
        "correta": 1,
        "explicacao": "Razão k = 15 ÷ 3 = 5; maior lado = 5 × 5 = 25."
      }
    },
    {
      "id": "ee-lab-homotetia-inversa",
      "titulo": "Espelho Invertido (k = −1)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-3/mod-44-46.html",
      "local": "Lab de Homotetia — ajustar a razão k exatamente para −1",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "compasso",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-hom-k",
              "v": -1
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quando a homotetia vira simetria central",
      "pilula_texto": "Com k = −1, a figura mantém o mesmo tamanho, mas aparece de cabeça para baixo do outro lado do centro — exatamente como a imagem na retina do olho humano ou numa câmera escura!",
      "desafio": {
        "pergunta": "Se aplicarmos homotetia de razão k = 3 a um quadrado de área 4 cm², qual será a nova área?",
        "opcoes": [
          "12 cm²",
          "36 cm²",
          "16 cm²"
        ],
        "correta": 1,
        "explicacao": "As áreas multiplicam por k²: 4 × 3² = 4 × 9 = 36 cm²."
      }
    },
    {
      "id": "ee-vis-rev-cap4",
      "titulo": "A Proporção do Papel A4",
      "classe": "visual",
      "pagina": "9ano/livro-3/revisao-cap-04.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "compasso",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O segredo geométrico da folha A4",
      "pilula_texto": "A folha A4 tem proporção √2 : 1 entre altura e largura. Graças a isso, se você dobrar uma folha A4 ao meio, obtém uma folha A5 com exatamente a mesma proporção!",
      "desafio": {
        "pergunta": "Se dois retângulos são semelhantes na razão 1 : 2, qual é a razão entre seus perímetros?",
        "opcoes": [
          "1 : 2",
          "1 : 4",
          "1 : 8"
        ],
        "correta": 0,
        "explicacao": "Perímetros acompanham a razão linear: 1 : 2."
      }
    },
    {
      "id": "ee-vis-mod47-semelhantes",
      "titulo": "Escala de Mapas e Maquetes",
      "classe": "visual",
      "pagina": "9ano/livro-3/mod-47-48.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "compasso",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Miniaturas exatas do mundo real",
      "pilula_texto": "Uma escala 1 : 100 significa que cada 1 cm na planta equivale a 100 cm (1 m) na vida real — todos os triângulos da planta são semelhantes aos do prédio real!",
      "desafio": {
        "pergunta": "Na escala 1 : 500, um segmento de 4 cm no mapa representa quantos metros reais?",
        "opcoes": [
          "20 m",
          "200 m",
          "2 m"
        ],
        "correta": 0,
        "explicacao": "4 × 500 cm = 2000 cm = 20 m."
      }
    },
    {
      "id": "ee-vis-rev-cap5",
      "titulo": "Semelhança nas Estrelas",
      "classe": "visual",
      "pagina": "9ano/livro-3/revisao-cap-05.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "triangulo",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Medindo distâncias inacessíveis por semelhança",
      "pilula_texto": "Astrônomos antigos usavam triângulos semelhantes para estimar a distância da Lua e o tamanho da Terra muito antes de existirem telescópios!",
      "desafio": {
        "pergunta": "Dois triângulos com dois pares de ângulos congruentes são semelhantes pelo caso:",
        "opcoes": [
          "LLL",
          "AA",
          "LAL"
        ],
        "correta": 1,
        "explicacao": "Basta dois ângulos iguais (caso AA), pois o 3º também será igual."
      }
    },
    {
      "id": "ee-lab-tales-paralelas",
      "titulo": "Feixe Perfeito de Tales",
      "classe": "laboratorio",
      "pagina": "9ano/livro-3/mod-51-53.html",
      "local": "Lab de Tales — alinhar uma transversal na vertical exata (ângulo 0°)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "piramide",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-tales-t",
              "v": 0
            }
          ],
          [
            {
              "id": "rng-tales-u",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Raios paralelos e proporção em qualquer inclinação",
      "pilula_texto": "Mesmo inclinando as transversais em ângulos bem diferentes, a razão entre os segmentos cortados por retas paralelas permanece rigorosamente constante!",
      "desafio": {
        "pergunta": "Se duas paralelas determinam segmentos de 3 cm e 6 cm numa transversal, e 5 cm e x na outra, quanto vale x?",
        "opcoes": [
          "8 cm",
          "10 cm",
          "12 cm"
        ],
        "correta": 1,
        "explicacao": "3 / 6 = 5 / x ⇒ x = 10 cm."
      }
    },
    {
      "id": "ee-visual-tales-piramide",
      "titulo": "A Sombra da Grande Pirâmide",
      "classe": "visual",
      "pagina": "9ano/livro-3/mod-51-53.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "piramide",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Como Tales mediu a Pirâmide de Quéops sem subir nela",
      "pilula_texto": "Conta a história que Tales fincou um bastão na areia e esperou o exato instante do dia em que a sombra do bastão ficou igual à altura dele. Nesse momento, a sombra da Grande Pirâmide media exatamente a sua altura!",
      "desafio": {
        "pergunta": "Se um poste de 2 m projeta sombra de 3 m, qual é a altura de uma árvore que, no mesmo instante, projeta sombra de 12 m?",
        "opcoes": [
          "6 m",
          "8 m",
          "18 m"
        ],
        "correta": 1,
        "explicacao": "2 / 3 = h / 12 ⇒ h = 8 m."
      }
    },
    {
      "id": "ee-vis-rev-cap6",
      "titulo": "O Bastão de Eratóstenes",
      "classe": "mescla",
      "pagina": "9ano/livro-3/revisao-cap-06.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "piramide",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Como Eratóstenes mediu a circunferência da Terra",
      "pilula_texto": "Usando apenas raios paralelos do Sol em duas cidades do Egito (Siena e Alexandria) e geometria de ângulos alternos, Eratóstenes calculou o tamanho da Terra há mais de 2.200 anos com erro menor que 2%!",
      "desafio": {
        "pergunta": "Quando duas paralelas são cortadas por uma transversal, ângulos alternos internos são:",
        "opcoes": [
          "Suplementares",
          "Congruentes",
          "Complementares"
        ],
        "correta": 1,
        "explicacao": "Ângulos alternos internos têm sempre a mesma medida."
      }
    },
    {
      "id": "ee-lab-quadrado-soma",
      "titulo": "O Termo Esquecido (2ab)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-4/mod-55-56.html",
      "local": "Lab de Quadrado da Soma — igualar a = 5 e b = 5",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-qs-a",
              "v": 5
            },
            {
              "id": "rng-qs-b",
              "v": 5
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que (a + b)² ≠ a² + b²?",
      "pilula_texto": "Quando a = b = 5, (5 + 5)² = 100, enquanto 5² + 5² = 50 — faltou exatamente metade da área (os dois retângulos 2ab = 50)! Ver o quadrado dividido em 4 peças torna impossível esquecer o 2ab.",
      "desafio": {
        "pergunta": "Quanto vale (x + 4)² desenvolvido?",
        "opcoes": [
          "x² + 16",
          "x² + 4x + 16",
          "x² + 8x + 16"
        ],
        "correta": 2,
        "explicacao": "(x + 4)² = x² + 2·x·4 + 4² = x² + 8x + 16."
      }
    },
    {
      "id": "ee-lab-soma-diferenca",
      "titulo": "A Mágica da Diferença de Quadrados",
      "classe": "laboratorio",
      "pagina": "9ano/livro-4/mod-57-58.html",
      "local": "Lab de Soma pela Diferença — levar a animação t até 100%",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-sd-t",
              "v": 100
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Multiplicando números grandes de cabeça!",
      "pilula_texto": "Quer calcular 21 × 19 de cabeça? Reescreva como (20 + 1)(20 − 1) = 20² − 1² = 400 − 1 = 399! O produto da soma pela diferença é um dos melhores atalhos do cálculo mental.",
      "desafio": {
        "pergunta": "Usando (a + b)(a − b) = a² − b², quanto é 31 × 29?",
        "opcoes": [
          "899",
          "901",
          "889"
        ],
        "correta": 0,
        "explicacao": "31 × 29 = (30 + 1)(30 − 1) = 900 − 1 = 899."
      }
    },
    {
      "id": "ee-vis-mod60-cubo",
      "titulo": "As 8 Peças do Cubo da Soma",
      "classe": "visual",
      "pagina": "9ano/livro-4/mod-60-61.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "cubo",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Geometria em 3D para (a + b)³",
      "pilula_texto": "Assim como (a + b)² forma 4 peças planas, (a + b)³ monta um cubo 3D feito de 8 blocos: 1 cubo a³, 3 blocos a²b, 3 blocos ab² e 1 cubo b³!",
      "desafio": {
        "pergunta": "Quanto vale (1 + 2)³?",
        "opcoes": [
          "9",
          "27",
          "18"
        ],
        "correta": 1,
        "explicacao": "3³ = 27 (e 1 + 6 + 12 + 8 = 27)."
      }
    },
    {
      "id": "ee-vis-rev-cap7",
      "titulo": "O Triângulo de Pascal",
      "classe": "visual",
      "pagina": "9ano/livro-4/revisao-cap-07.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "cubo",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Os coeficientes dos produtos notáveis",
      "pilula_texto": "As linhas do Triângulo de Pascal (1; 1,1; 1,2,1; 1,3,3,1...) dão exatamente os coeficientes de (a + b)ⁿ para qualquer potência natural n!",
      "desafio": {
        "pergunta": "Quais são os coeficientes de (a + b)³?",
        "opcoes": [
          "1, 2, 1",
          "1, 3, 3, 1",
          "1, 4, 6, 4, 1"
        ],
        "correta": 1,
        "explicacao": "(a + b)³ = 1a³ + 3a²b + 3ab² + 1b³."
      }
    },
    {
      "id": "ee-lab-fator-comum",
      "titulo": "O Máximo Divisor em Evidência",
      "classe": "laboratorio",
      "pagina": "9ano/livro-4/mod-63-64.html",
      "local": "Lab de Fator Comum — ajustar os coeficientes para 24 e 36",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "raiz",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-fc-c1",
              "v": 24
            },
            {
              "id": "rng-fc-c2",
              "v": 36
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Fatorar é desfazer a distributiva",
      "pilula_texto": "Com 24 e 36, o maior fator comum numérico é 12 (MDC). Colocar o MDC em evidência simplifica frações algébricas e resolve equações em segundos!",
      "desafio": {
        "pergunta": "Qual é a forma fatorada de 12x + 18?",
        "opcoes": [
          "6(2x + 3)",
          "3(4x + 6)",
          "12(x + 6)"
        ],
        "correta": 0,
        "explicacao": "O MDC de 12 e 18 é 6, resultando em 6(2x + 3)."
      }
    },
    {
      "id": "ee-vis-mod67-tqp",
      "titulo": "O Radar do Quadrado Perfeito",
      "classe": "visual",
      "pagina": "9ano/livro-4/mod-67-68.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "ovo",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Como reconhecer um TQP em 2 segundos",
      "pilula_texto": "Extraia a raiz dos extremos (a e b) e confira se o termo central vale 2·a·b. Se bater, é trinômio quadrado perfeito!",
      "desafio": {
        "pergunta": "Qual destes é um trinômio quadrado perfeito?",
        "opcoes": [
          "x² + 6x + 9",
          "x² + 5x + 9",
          "x² + 6x + 6"
        ],
        "correta": 0,
        "explicacao": "√x² = x, √9 = 3 e 2·x·3 = 6x ⇒ (x + 3)²."
      }
    },
    {
      "id": "ee-lab-trinomio-2grau",
      "titulo": "Raízes Opostas no Trinômio",
      "classe": "laboratorio",
      "pagina": "9ano/livro-4/mod-69-70.html",
      "local": "Lab do Trinômio — escolher m e n opostos (5 e −5)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "phi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-t2-m",
              "v": 5
            },
            {
              "id": "rng-t2-n",
              "v": -5
            }
          ],
          [
            {
              "id": "rng-t2-m",
              "v": -5
            },
            {
              "id": "rng-t2-n",
              "v": 5
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quando a soma zera e nasce uma diferença de quadrados",
      "pilula_texto": "Ao escolher m = 5 e n = −5, o termo do meio some: (x + 5)(x − 5) = x² − 25. A soma m + n = 0 elimina o termo em x!",
      "desafio": {
        "pergunta": "Fatore x² + 5x + 6 na forma (x + m)(x + n):",
        "opcoes": [
          "(x + 1)(x + 6)",
          "(x + 2)(x + 3)",
          "(x − 2)(x − 3)"
        ],
        "correta": 1,
        "explicacao": "2 + 3 = 5 e 2 × 3 = 6 ⇒ (x + 2)(x + 3)."
      }
    },
    {
      "id": "ee-gat-livro4-1729",
      "titulo": "O Táxi de Ramanujan (1729)",
      "classe": "gatilho",
      "pagina": "9ano/livro-4/mod-71-72.html",
      "local": "Livro 4 (Mód. 71–72) — digitar '1729' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "cubo",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "1729",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O menor número que é soma de dois cubos de duas formas!",
      "pilula_texto": "Quando G. H. Hardy visitou o gênio indiano Ramanujan e disse que o número do táxi (1729) parecia sem graça, Ramanujan respondeu na hora: 'É o menor número expresso como soma de dois cubos de duas maneiras diferentes: 1³ + 12³ e 9³ + 10³!'",
      "desafio": {
        "pergunta": "Quanto vale 1³ + 12³?",
        "opcoes": [
          "1728",
          "1729",
          "1730"
        ],
        "correta": 1,
        "explicacao": "1 + 1728 = 1729!"
      }
    },
    {
      "id": "ee-vis-rev-cap8",
      "titulo": "O Enigma da Fatoração",
      "classe": "mescla",
      "pagina": "9ano/livro-4/revisao-cap-08.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "ovo",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Fatoração na segurança da internet",
      "pilula_texto": "Multiplicar dois números primos enormes é rápido para um computador, mas fatorar o resultado de volta leva milhões de anos — é exatamente isso que protege senhas e compras online (criptografia RSA)!",
      "desafio": {
        "pergunta": "Qual é a forma fatorada de x² − 49?",
        "opcoes": [
          "(x − 7)²",
          "(x + 7)(x − 7)",
          "(x + 49)(x − 1)"
        ],
        "correta": 1,
        "explicacao": "Diferença de dois quadrados: x² − 7² = (x + 7)(x − 7)."
      }
    },
    {
      "id": "ee-vis-mod73-eq2",
      "titulo": "Equações Incompletas Rápidas",
      "classe": "visual",
      "pagina": "9ano/livro-5/mod-73-74.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "estrela",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Nem toda equação do 2º grau precisa de Bhaskara!",
      "pilula_texto": "Quando b = 0 (ex.: x² − 25 = 0) ou c = 0 (ex.: x² − 6x = 0), isolar x ou fatorar resolve o problema em 2 linhas, sem precisar calcular Δ!",
      "desafio": {
        "pergunta": "Quais são as raízes de x² − 5x = 0?",
        "opcoes": [
          "0 e 5",
          "−5 e 5",
          "1 e 5"
        ],
        "correta": 0,
        "explicacao": "x(x − 5) = 0 ⇒ x = 0 ou x = 5."
      }
    },
    {
      "id": "ee-lab-bhaskara-delta",
      "titulo": "A Parábola Tangente (Δ = 0)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-75-76.html",
      "local": "Lab de Bhaskara — montar um quadrado perfeito com Δ = 0 (ex.: b = −4, c = 4)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-bh-b",
              "v": -4
            },
            {
              "id": "rng-bh-c",
              "v": 4
            }
          ],
          [
            {
              "id": "rng-bh-b",
              "v": 4
            },
            {
              "id": "rng-bh-c",
              "v": 4
            }
          ],
          [
            {
              "id": "rng-bh-b",
              "v": -6
            },
            {
              "id": "rng-bh-c",
              "v": 9
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quando Δ = 0, o vértice beija o eixo x!",
      "pilula_texto": "Com Δ = 0, a equação tem raiz dupla: a parábola encosta no eixo x em um único ponto e volta a subir (ou descer). Isso sempre acontece quando a expressão é um trinômio quadrado perfeito!",
      "desafio": {
        "pergunta": "Quantas raízes reais distintas tem uma equação do 2º grau com Δ = 0?",
        "opcoes": [
          "Nenhuma",
          "Apenas 1 (raiz dupla)",
          "Duas diferentes"
        ],
        "correta": 1,
        "explicacao": "Quando Δ = 0, x = (−b ± 0) / 2a gera um único valor real."
      }
    },
    {
      "id": "ee-lab-soma-produto",
      "titulo": "As Fórmulas de Viète",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-81.html",
      "local": "Lab de Soma e Produto — colocar uma das raízes exatamente em 0",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "phi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-sp-x1",
              "v": 0
            }
          ],
          [
            {
              "id": "rng-sp-x2",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que c = 0 sempre garante raiz x = 0?",
      "pilula_texto": "François Viète mostrou em 1591 que o produto das raízes é c/a. Se uma raiz é 0, o produto obrigatoriamente zera — por isso toda equação ax² + bx = 0 tem 0 como raiz!",
      "desafio": {
        "pergunta": "Na equação x² − 7x + 12 = 0, quais são a soma e o produto das raízes?",
        "opcoes": [
          "Soma 7 e Produto 12",
          "Soma −7 e Produto 12",
          "Soma 12 e Produto 7"
        ],
        "correta": 0,
        "explicacao": "S = −b/a = 7 e P = c/a = 12 (raízes 3 e 4)."
      }
    },
    {
      "id": "ee-vis-rev-cap9",
      "titulo": "Os Babilônios e o 2º Grau",
      "classe": "visual",
      "pagina": "9ano/livro-5/revisao-cap-09.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "estrela",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Equações do 2º grau em placas de argila",
      "pilula_texto": "Há quase 4.000 anos, escribas babilônios já resolviam problemas equivalentes a equações do 2º grau usando o método de completar quadrados para calcular dimensões de terrenos!",
      "desafio": {
        "pergunta": "Se o discriminante Δ < 0, quantas raízes reais a equação do 2º grau possui?",
        "opcoes": [
          "Nenhuma",
          "Uma",
          "Duas"
        ],
        "correta": 0,
        "explicacao": "Não existe raiz quadrada real de número negativo."
      }
    },
    {
      "id": "ee-lab-biquadrada",
      "titulo": "As Quatro Raízes Simétricas",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-83-84.html",
      "local": "Lab de Biquadradas — ajustar y₁ = 9 e y₂ = 4 (raízes inteiras ±3 e ±2)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-bq-y1",
              "v": 9
            },
            {
              "id": "rng-bq-y2",
              "v": 4
            }
          ],
          [
            {
              "id": "rng-bq-y1",
              "v": 4
            },
            {
              "id": "rng-bq-y2",
              "v": 9
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Simetria espelhada em torno do zero",
      "pilula_texto": "Como a equação biquadrada só tem potências pares (x⁴ e x²), se r é raiz, −r também é! Com y₁ = 9 e y₂ = 4, surgem 4 raízes reais inteiras: −3, −2, +2 e +3.",
      "desafio": {
        "pergunta": "Quantas raízes reais tem a equação x⁴ − 16 = 0?",
        "opcoes": [
          "Apenas 1 (x = 2)",
          "Duas (x = −2 e x = 2)",
          "Quatro raízes reais"
        ],
        "correta": 1,
        "explicacao": "y = x² = 16 ⇒ x = ±4? Atenção: x⁴ = 16 ⇒ x² = 4 (real) ou x² = −4 (não real), logo apenas x = −2 e x = 2."
      }
    },
    {
      "id": "ee-lab-irracional",
      "titulo": "Caçador de Raízes Fantasmas",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-85-86.html",
      "local": "Lab de Equações Irracionais — ativar a verificação da raiz fantasma",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "raiz",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "chk-ir-fantasma",
              "checked": true
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que elevar ao quadrado pode criar 'raízes falsas'?",
      "pilula_texto": "Ao elevar os dois lados ao quadrado, perdemos a informação do sinal (pois (−3)² = 3² = 9). Por isso, em equações irracionais, testar a resposta na equação original é obrigatório!",
      "desafio": {
        "pergunta": "O valor x = 1 satisfaz √(x + 3) = −2?",
        "opcoes": [
          "Sim",
          "Não, pois a raiz quadrada principal é ≥ 0",
          "Depende do sinal"
        ],
        "correta": 1,
        "explicacao": "√4 = +2 ≠ −2; x = 1 seria uma raiz fantasma."
      }
    },
    {
      "id": "ee-lab-sistema-2grau",
      "titulo": "Encontro da Reta com a Parábola",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-87-88.html",
      "local": "Lab de Sistemas do 2º Grau — deixar a reta horizontal (m = 0)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-s2-m",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quantas vezes uma reta pode cruzar uma parábola?",
      "pilula_texto": "No plano cartesiano, uma reta pode cruzar uma parábola em 2 pontos (secante), 1 ponto (tangente) ou nenhum ponto (externa) — exatamente os 3 sinais do Δ!",
      "desafio": {
        "pergunta": "Se x + y = 5 e x · y = 6, quais são os valores de x e y?",
        "opcoes": [
          "1 e 6",
          "2 e 3",
          "4 e 1"
        ],
        "correta": 1,
        "explicacao": "2 + 3 = 5 e 2 × 3 = 6."
      }
    },
    {
      "id": "ee-vis-rev-cap10",
      "titulo": "Troca de Variável Inteligente",
      "classe": "visual",
      "pagina": "9ano/livro-5/revisao-cap-10.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "infinito",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A arte de simplificar problemas difíceis",
      "pilula_texto": "Substituir x² por y em equações biquadradas é um exemplo de uma estratégia poderosa em Matemática: transformar um problema novo em outro que você já sabe resolver!",
      "desafio": {
        "pergunta": "Na equação x⁴ − 5x² + 4 = 0, substituindo y = x², obtemos:",
        "opcoes": [
          "y² − 5y + 4 = 0",
          "y² + 5y + 4 = 0",
          "2y − 5y + 4 = 0"
        ],
        "correta": 0,
        "explicacao": "Como x⁴ = (x²)² = y², temos y² − 5y + 4 = 0."
      }
    },
    {
      "id": "ee-lab-pitagoras-terna",
      "titulo": "Os Esticadores de Corda (6–8–10)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-91-92.html",
      "local": "Lab de Pitágoras — ajustar catetos b = 8, c = 6 e ângulo 90° (terna 6–8–10)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pit-b",
              "v": 8
            },
            {
              "id": "rng-pit-c",
              "v": 6
            },
            {
              "id": "rng-pit-ang",
              "v": 90
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Ângulos de 90° sem esquadro no Antigo Egito",
      "pilula_texto": "Antes mesmo de Pitágoras nascer, agrimensores egípcios chamados 'esticadores de corda' usavam uma corda com 12 nós igualmente espaçados para formar o triângulo 3–4–5 e garantir cantos perfeitos de 90° nas plantações às margens do Nilo. O trio 6–8–10 é o dobro exato dessa terna!",
      "desafio": {
        "pergunta": "Qual destes trios de medidas também forma um triângulo retângulo exato?",
        "opcoes": [
          "4, 5 e 6",
          "5, 12 e 13",
          "6, 7 e 9"
        ],
        "correta": 1,
        "explicacao": "5² + 12² = 25 + 144 = 169 = 13²!"
      }
    },
    {
      "id": "ee-lab-relacoes-metricas",
      "titulo": "Altura Média Geométrica",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-93-94.html",
      "local": "Lab de Relações Métricas — separar totalmente os triângulos semelhantes (100%)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-rm-sep",
              "v": 100
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Três triângulos semelhantes dentro de um só!",
      "pilula_texto": "A altura relativa à hipotenusa divide o triângulo retângulo em dois triângulos menores que são semelhantes entre si e ao original — daí nasce h² = m · n!",
      "desafio": {
        "pergunta": "Se as projeções dos catetos na hipotenusa medem m = 4 e n = 9, quanto mede a altura h?",
        "opcoes": [
          "6",
          "6,5",
          "13"
        ],
        "correta": 0,
        "explicacao": "h² = 4 × 9 = 36 ⇒ h = 6."
      }
    },
    {
      "id": "ee-gat-livro5-90",
      "titulo": "O Código do Ângulo Reto (9090)",
      "classe": "gatilho",
      "pagina": "9ano/livro-5/mod-95.html",
      "local": "Livro 5 (Mód. 95) — digitar '9090' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "triangulo",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "9090",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que o círculo tem 360 graus?",
      "pilula_texto": "Os antigos babilônios usavam base 60 (sexagesimal) e dividiram o círculo em 6 × 60 = 360 partes — um número divisível por 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30, 45, 60 e 90!",
      "desafio": {
        "pergunta": "Um quarto de volta completa corresponde a quantos graus?",
        "opcoes": [
          "45°",
          "90°",
          "180°"
        ],
        "correta": 1,
        "explicacao": "360° ÷ 4 = 90°."
      }
    },
    {
      "id": "ee-vis-rev-cap11",
      "titulo": "Mais de 300 Provas de Pitágoras",
      "classe": "mescla",
      "pagina": "9ano/livro-5/revisao-cap-11.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "triangulo",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Até um presidente dos EUA provou Pitágoras!",
      "pilula_texto": "Existem mais de 370 demonstrações diferentes do Teorema de Pitágoras — uma delas foi criada por James Garfield (20º presidente dos EUA) usando a área de um trapézio!",
      "desafio": {
        "pergunta": "Num triângulo retângulo de catetos 9 e 12, quanto mede a hipotenusa?",
        "opcoes": [
          "14",
          "15",
          "18"
        ],
        "correta": 1,
        "explicacao": "9² + 12² = 81 + 144 = 225 ⇒ √225 = 15 (triplo da 3-4-5)."
      }
    },
    {
      "id": "ee-vis-mod96-tangente",
      "titulo": "A Rampa de Acessibilidade",
      "classe": "visual",
      "pagina": "9ano/livro-5/mod-96.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "triangulo",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Inclinação em % é na verdade a Tangente!",
      "pilula_texto": "Quando uma placa de trânsito avisa 'Aclive de 10%', significa que a tangente do ângulo da rampa é 10/100 = 0,10 (sobe 10 m a cada 100 m na horizontal)!",
      "desafio": {
        "pergunta": "Em uma rampa que sobe 3 m em 4 m horizontais, qual é a tangente do ângulo de inclinação?",
        "opcoes": [
          "0,60",
          "0,75",
          "1,33"
        ],
        "correta": 1,
        "explicacao": "tg θ = 3 / 4 = 0,75."
      }
    },
    {
      "id": "ee-lab-trigonometria",
      "titulo": "O Ângulo do Equilíbrio (45°)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-97.html",
      "local": "Lab de Trigonometria — ajustar o ângulo θ exatamente para 45°",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-tr-theta",
              "v": 45
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Em 45°, seno e cosseno empatam!",
      "pilula_texto": "No triângulo retângulo com ângulo de 45°, os dois catetos têm medidas iguais! Por isso sen 45° = cos 45° = √2 / 2 e tg 45° = 1.",
      "desafio": {
        "pergunta": "Quanto vale a tangente de 45°?",
        "opcoes": [
          "0",
          "1",
          "√3"
        ],
        "correta": 1,
        "explicacao": "Como os catetos oposto e adjacente são iguais, tg 45° = cateto / cateto = 1."
      }
    },
    {
      "id": "ee-lab-tabela-trig",
      "titulo": "Pares Complementares (30° e 60°)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-98-99.html",
      "local": "Lab da Tabela Trigonométrica — selecionar o ângulo 30° ou 60°",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-tt-ang",
              "v": 30
            }
          ],
          [
            {
              "id": "rng-tt-ang",
              "v": 60
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que o 'co' em cosseno vem de 'complementar'?",
      "pilula_texto": "Cosseno significa literalmente 'seno do ângulo complementar'! Por isso sen 30° = cos 60° = 0,5 e sen 20° = cos 70°.",
      "desafio": {
        "pergunta": "Se sen 37° ≈ 0,60, qual é o valor aproximado de cos 53°?",
        "opcoes": [
          "0,37",
          "0,60",
          "0,80"
        ],
        "correta": 1,
        "explicacao": "37° + 53° = 90° (complementares), logo cos 53° = sen 37° ≈ 0,60."
      }
    },
    {
      "id": "ee-lab-angulos-notaveis",
      "titulo": "A Cantiga dos Ângulos Notáveis",
      "classe": "laboratorio",
      "pagina": "9ano/livro-5/mod-100-101.html",
      "local": "Lab de Ângulos Notáveis — levar o controle de recorte até 100%",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-nt-rec",
              "v": 100
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "1, 2, 3 — 3, 2, 1 — tudo sobre 2!",
      "pilula_texto": "A famosa tabela de 30°, 45° e 60° nasce diretamente de duas figuras simples: metade de um quadrado (45°) e metade de um triângulo equilátero (30° e 60°).",
      "desafio": {
        "pergunta": "Quanto vale sen 30°?",
        "opcoes": [
          "1/2",
          "√2/2",
          "√3/2"
        ],
        "correta": 0,
        "explicacao": "No triângulo equilátero cortado ao meio, o cateto oposto a 30° é metade da hipotenusa: 1/2."
      }
    },
    {
      "id": "ee-vis-rev-cap12",
      "titulo": "Trigonometria nas Pirâmides",
      "classe": "visual",
      "pagina": "9ano/livro-5/revisao-cap-12.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "piramide",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A palavra 'trigonometria' vem do grego",
      "pilula_texto": "Do grego 'trígonon' (triângulo) + 'métron' (medida), a trigonometria nasceu para a astronomia e a navegação marítima — hoje está até em gráficos 3D de videogames!",
      "desafio": {
        "pergunta": "Em um triângulo retângulo, a razão (cateto oposto) / (hipotenusa) é o:",
        "opcoes": [
          "Seno",
          "Cosseno",
          "Tangente"
        ],
        "correta": 0,
        "explicacao": "Seno = cateto oposto ÷ hipotenusa (SOH-CAH-TOA)."
      }
    },
    {
      "id": "ee-vis-mod103-funcao",
      "titulo": "Leibniz e a Palavra 'Função'",
      "classe": "visual",
      "pagina": "9ano/livro-6/mod-103-104.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "infinito",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Um termo criado em 1673",
      "pilula_texto": "Foi o matemático alemão Gottfried Leibniz quem usou pela primeira vez a palavra 'função' para descrever grandezas que dependem uma da outra, e Euler criou a notação f(x)!",
      "desafio": {
        "pergunta": "Se f(x) = x² + 1, quanto vale f(−3)?",
        "opcoes": [
          "−8",
          "10",
          "7"
        ],
        "correta": 1,
        "explicacao": "(−3)² + 1 = 9 + 1 = 10."
      }
    },
    {
      "id": "ee-lab-plano-cartesiano",
      "titulo": "A Mosca de Descartes (0, 0)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-6/mod-105.html",
      "local": "Lab do Plano Cartesiano — levar o ponto exatamente à origem (0, 0)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "compasso",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pc-x",
              "v": 0
            },
            {
              "id": "rng-pc-y",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "René Descartes e a ponte entre Álgebra e Geometria",
      "pilula_texto": "Conta a lenda que Descartes, observando uma mosca andando no teto quadriculado, percebeu que qualquer posição pode ser descrita por dois números (x, y) — nascia a Geometria Analítica!",
      "desafio": {
        "pergunta": "Em qual quadrante está o ponto P(−3, 4)?",
        "opcoes": [
          "1º quadrante",
          "2º quadrante",
          "4º quadrante"
        ],
        "correta": 1,
        "explicacao": "x negativo e y positivo correspondem ao 2º quadrante."
      }
    },
    {
      "id": "ee-lab-funcao-1grau",
      "titulo": "Função Constante (a = 0)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-6/mod-108-109.html",
      "local": "Lab de Função do 1º Grau — zerar a inclinação (a = 0)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-f1-a",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Inclinação zero: uma reta perfeitamente horizontal",
      "pilula_texto": "Quando a = 0 em f(x) = ax + b, o valor de y nunca muda, independentemente de x. Já com a > 0 a função é crescente, e com a < 0 é decrescente!",
      "desafio": {
        "pergunta": "A função f(x) = −3x + 5 é:",
        "opcoes": [
          "Crescente",
          "Decrescente",
          "Constante"
        ],
        "correta": 1,
        "explicacao": "Como o coeficiente angular a = −3 < 0, a função é decrescente."
      }
    },
    {
      "id": "ee-vis-rev-cap13",
      "titulo": "A Máquina de Funções",
      "classe": "visual",
      "pagina": "9ano/livro-6/revisao-cap-13.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "infinito",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Cada entrada tem uma única saída",
      "pilula_texto": "Uma função funciona como uma máquina de bebidas: ao apertar um botão (valor de x), sai exatamente um resultado f(x). Dois botões podem dar a mesma bebida, mas um botão nunca dá duas ao mesmo tempo!",
      "desafio": {
        "pergunta": "Se f(x) = 3x − 2, quanto vale f(4)?",
        "opcoes": [
          "10",
          "12",
          "14"
        ],
        "correta": 0,
        "explicacao": "f(4) = 3·4 − 2 = 12 − 2 = 10."
      }
    },
    {
      "id": "ee-gat-livro6-000",
      "titulo": "O Código do Vértice (000)",
      "classe": "gatilho",
      "pagina": "9ano/livro-6/mod-114.html",
      "local": "Livro 6 (Mód. 114) — digitar '000' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "estrela",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "000",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Galileu e a queda parabólica",
      "pilula_texto": "Galileu Galilei descobriu que qualquer objeto lançado no ar (desprezando a resistência do ar) descreve exatamente uma parábola — a curva das funções do 2º grau!",
      "desafio": {
        "pergunta": "Na função f(x) = x², qual é o vértice da parábola?",
        "opcoes": [
          "(0, 0)",
          "(1, 1)",
          "(0, 1)"
        ],
        "correta": 0,
        "explicacao": "O menor valor de x² é 0, atingido em x = 0."
      }
    },
    {
      "id": "ee-lab-zeros-quadratica",
      "titulo": "Parábola Invertida (a < 0)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-6/mod-115.html",
      "local": "Lab de Zeros da Quadrática — ajustar a = −1 (concavidade para baixo)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-zq-a",
              "v": -1
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Sorriso ou arco de lançamento?",
      "pilula_texto": "O sinal de 'a' decide a concavidade: com a > 0 a parábola abre para cima (tem mínimo); com a < 0 abre para baixo (tem máximo), como a trajetória de uma bola de basquete!",
      "desafio": {
        "pergunta": "Se f(x) = x² − 9, quais são os zeros da função?",
        "opcoes": [
          "−3 e 3",
          "0 e 9",
          "−9 e 9"
        ],
        "correta": 0,
        "explicacao": "x² − 9 = 0 ⇒ x² = 9 ⇒ x = −3 ou x = 3."
      }
    },
    {
      "id": "ee-lab-vertice-parabola",
      "titulo": "O Eixo de Simetria",
      "classe": "laboratorio",
      "pagina": "9ano/livro-6/mod-116.html",
      "local": "Lab do Vértice — ativar o eixo de simetria da parábola",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "chk-vp-simetria",
              "checked": true
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "O vértice fica sempre bem no meio das raízes!",
      "pilula_texto": "A coordenada x do vértice (x_v = −b / 2a) é exatamente a média aritmética das duas raízes: se a parábola cruza o eixo x em 1 e 5, o vértice obrigatoriamente tem x_v = 3!",
      "desafio": {
        "pergunta": "Uma parábola corta o eixo x em x = 2 e x = 8. Qual é o x do vértice?",
        "opcoes": [
          "4",
          "5",
          "6"
        ],
        "correta": 1,
        "explicacao": "A média entre 2 e 8 é (2 + 8) / 2 = 5."
      }
    },
    {
      "id": "ee-lab-otimizacao-parabola",
      "titulo": "Área Máxima no Quadrado",
      "classe": "laboratorio",
      "pagina": "9ano/livro-6/mod-117-118.html",
      "local": "Lab de Otimização — ajustar o lado x = 3 para encontrar o ponto ótimo",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-ot-x",
              "v": 3
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Entre todos os retângulos de mesmo perímetro, o quadrado vence!",
      "pilula_texto": "Se você tem 12 m de cerca para fazer um retângulo, a maior área possível acontece quando os dois lados ficam iguais (3 m × 3 m = 9 m²) — o pico exato da parábola!",
      "desafio": {
        "pergunta": "Com 20 m de cerca, qual é a área máxima de um cercado retangular?",
        "opcoes": [
          "20 m²",
          "25 m²",
          "24 m²"
        ],
        "correta": 1,
        "explicacao": "O quadrado de lado 5 m tem perímetro 20 m e área máxima 5 × 5 = 25 m²."
      }
    },
    {
      "id": "ee-vis-rev-cap14",
      "titulo": "A Antena Parabólica",
      "classe": "mescla",
      "pagina": "9ano/livro-6/revisao-cap-14.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "estrela",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Por que antenas e faróis têm formato de parábola?",
      "pilula_texto": "A parábola tem uma propriedade óptica mágica: todo raio que chega paralelo ao eixo é refletido exatamente para o mesmo ponto (o foco), concentrando o sinal!",
      "desafio": {
        "pergunta": "Se uma parábola tem a > 0, seu vértice representa um ponto de:",
        "opcoes": [
          "Máximo",
          "Mínimo",
          "Inflexão"
        ],
        "correta": 1,
        "explicacao": "Concavidade voltada para cima significa que o vértice é o ponto mais baixo (mínimo)."
      }
    },
    {
      "id": "ee-lab-inequacao-1grau",
      "titulo": "O Sinal que Vira",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-121-123.html",
      "local": "Lab de Inequação do 1º Grau — ajustar a = −2 (coeficiente negativo)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-i1-a",
              "v": -2
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que multiplicar por −1 inverte a desigualdade?",
      "pilula_texto": "Pense na reta numérica: 2 < 5, mas ao multiplicar por −1, −2 fica à direita de −5, logo −2 > −5! Inverter o sinal espelha toda a reta.",
      "desafio": {
        "pergunta": "Qual é a solução de −2x > 6?",
        "opcoes": [
          "x > −3",
          "x < −3",
          "x > 3"
        ],
        "correta": 1,
        "explicacao": "Dividindo por −2 invertemos a desigualdade: x < −3."
      }
    },
    {
      "id": "ee-lab-inequacao-2grau",
      "titulo": "O Estudo de Sinais (MaCaMa)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-124-126.html",
      "local": "Lab de Inequação do 2º Grau — inverter a concavidade para a = −1",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-i2-a",
              "v": -1
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Mesmo sinal fora, contrário entre as raízes!",
      "pilula_texto": "Entre as duas raízes, a parábola fica do lado oposto ao sinal de 'a'; fora das raízes, acompanha o mesmo sinal de 'a'. Basta olhar o desenho da parábola!",
      "desafio": {
        "pergunta": "Para f(x) = x² − 4, onde f(x) < 0?",
        "opcoes": [
          "Entre −2 e 2",
          "x > 2",
          "x < −2"
        ],
        "correta": 0,
        "explicacao": "Com a > 0, a parábola fica abaixo do eixo x entre as raízes −2 e 2."
      }
    },
    {
      "id": "ee-vis-rev-cap15",
      "titulo": "Intervalos na Reta Real",
      "classe": "visual",
      "pagina": "9ano/livro-7/revisao-cap-15.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "infinito",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Bolinha aberta ou bolinha fechada?",
      "pilula_texto": "Na reta real, bolinha fechada (●) inclui o extremo (≤ ou ≥), enquanto bolinha aberta (○) exclui o extremo (< ou >). Um detalhe minúsculo que muda completamente o conjunto solução!",
      "desafio": {
        "pergunta": "O número 5 pertence ao intervalo ]2, 5[?",
        "opcoes": [
          "Sim",
          "Não",
          "Apenas se for inteiro"
        ],
        "correta": 1,
        "explicacao": "Colchete aberto indica que o extremo 5 não está incluído."
      }
    },
    {
      "id": "ee-lab-lei-cossenos",
      "titulo": "Pitágoras Disfarçado (90°)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-127-128.html",
      "local": "Lab da Lei dos Cossenos — ajustar o ângulo exatamente para 90°",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-lc-ang",
              "v": 90
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "O Teorema de Pitágoras é um caso particular da Lei dos Cossenos!",
      "pilula_texto": "Na fórmula a² = b² + c² − 2bc·cos(α), quando α = 90°, temos cos 90° = 0 e o último termo desaparece — sobrando exatamente a² = b² + c²!",
      "desafio": {
        "pergunta": "Quanto vale cos 90°?",
        "opcoes": [
          "1",
          "0",
          "−1"
        ],
        "correta": 1,
        "explicacao": "cos 90° = 0, reduzindo a Lei dos Cossenos ao Teorema de Pitágoras."
      }
    },
    {
      "id": "ee-lab-lei-senos",
      "titulo": "O Diâmetro da Circunferência (2R)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-129-130.html",
      "local": "Lab da Lei dos Senos — ajustar um dos ângulos para 90°",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-ls-a",
              "v": 90
            }
          ],
          [
            {
              "id": "rng-ls-b",
              "v": 90
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Todo lado dividido pelo seno oposto vale 2R!",
      "pilula_texto": "A constante da Lei dos Senos (a/sen A = b/sen B = c/sen C) não é um número qualquer: ela é sempre igual ao diâmetro 2R da circunferência circunscrita ao triângulo!",
      "desafio": {
        "pergunta": "Se um triângulo tem lado a = 10 oposto a um ângulo de 30°, qual é o raio R da circunferência circunscrita?",
        "opcoes": [
          "5",
          "10",
          "20"
        ],
        "correta": 1,
        "explicacao": "a / sen 30° = 2R ⇒ 10 / 0,5 = 2R ⇒ 20 = 2R ⇒ R = 10."
      }
    },
    {
      "id": "ee-vis-mod131-circ",
      "titulo": "Corda, Raio e Diâmetro",
      "classe": "visual",
      "pagina": "9ano/livro-7/mod-131-132.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "pi",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A maior corda de toda circunferência",
      "pilula_texto": "Qualquer segmento que liga dois pontos da circunferência é uma corda — e a maior corda possível é exatamente o diâmetro, que passa pelo centro!",
      "desafio": {
        "pergunta": "Se o diâmetro de uma roda mede 60 cm, quanto mede o raio?",
        "opcoes": [
          "30 cm",
          "120 cm",
          "15 cm"
        ],
        "correta": 0,
        "explicacao": "Raio é metade do diâmetro: 60 ÷ 2 = 30 cm."
      }
    },
    {
      "id": "ee-vis-rev-cap16",
      "titulo": "Triangulação por GPS",
      "classe": "visual",
      "pagina": "9ano/livro-7/revisao-cap-16.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "compasso",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Como o GPS encontra você no planeta?",
      "pilula_texto": "O sistema GPS usa distâncias a satélites e relações trigonométricas (como as leis dos senos e cossenos) para localizar sua posição na Terra com precisão de poucos metros!",
      "desafio": {
        "pergunta": "A soma dos ângulos internos de qualquer triângulo no plano é:",
        "opcoes": [
          "90°",
          "180°",
          "360°"
        ],
        "correta": 1,
        "explicacao": "Em qualquer triângulo plano, A + B + C = 180°."
      }
    },
    {
      "id": "ee-gat-livro7-180",
      "titulo": "O Código da Meia-Volta (180)",
      "classe": "gatilho",
      "pagina": "9ano/livro-7/mod-134-135.html",
      "local": "Livro 7 (Mód. 134–135) — digitar '180' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "pi",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "180",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Meia-volta em graus equivale a π radianos!",
      "pilula_texto": "No Ensino Médio você verá que 180° = π radianos — ligando diretamente a medida dos ângulos ao comprimento do arco na circunferência!",
      "desafio": {
        "pergunta": "Se meia-volta mede 180°, quanto mede 1/3 de volta completa (360°)?",
        "opcoes": [
          "90°",
          "120°",
          "150°"
        ],
        "correta": 1,
        "explicacao": "360° ÷ 3 = 120°."
      }
    },
    {
      "id": "ee-lab-poligonos-inscritos",
      "titulo": "Os Triângulos do Hexágono",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-136-137.html",
      "local": "Lab de Polígonos Inscritos — ativar a exibição dos triângulos internos",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "compasso",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "chk-pi-tri",
              "checked": true
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que o lado do hexágono regular é igual ao raio?",
      "pilula_texto": "Dividindo 360° por 6 obtemos 60° no centro. Como os outros dois lados são raios iguais, os 6 triângulos internos são perfeitamente equiláteros — logo L₆ = R!",
      "desafio": {
        "pergunta": "Se um hexágono regular está inscrito em uma circunferência de raio 7 cm, qual é o seu perímetro?",
        "opcoes": [
          "28 cm",
          "42 cm",
          "49 cm"
        ],
        "correta": 1,
        "explicacao": "Lado = raio = 7 cm; perímetro = 6 × 7 = 42 cm."
      }
    },
    {
      "id": "ee-lab-circulo-setor",
      "titulo": "A Pizza Inteira (360°)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-138-140.html",
      "local": "Lab de Círculo e Setor — completar o setor até 360°",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-cs-ang",
              "v": 360
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Uma fatia de pizza é uma regra de três com 360°!",
      "pilula_texto": "Para achar a área de qualquer setor circular, basta comparar o ângulo da fatia com a volta completa de 360°: um setor de 90° tem exatamente 1/4 da área do círculo!",
      "desafio": {
        "pergunta": "Um setor de 60° representa qual fração da área total do círculo?",
        "opcoes": [
          "1/4",
          "1/6",
          "1/8"
        ],
        "correta": 1,
        "explicacao": "60° / 360° = 1/6 da área total."
      }
    },
    {
      "id": "ee-lab-angulos-circunferencia",
      "titulo": "O Teorema de Tales no Semicírculo",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-141.html",
      "local": "Lab de Ângulos na Circunferência — ajustar o arco AB exatamente para 180°",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-ac-ab",
              "v": 180
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Qualquer ângulo inscrito em um semicírculo mede 90°!",
      "pilula_texto": "Como o ângulo inscrito vale metade do arco que enxerga, quando o arco é meia-volta (180°), o ângulo inscrito mede sempre 90° — não importa onde o ponto P esteja na circunferência!",
      "desafio": {
        "pergunta": "Se o ângulo central mede 100°, quanto mede o ângulo inscrito correspondente ao mesmo arco?",
        "opcoes": [
          "50°",
          "100°",
          "200°"
        ],
        "correta": 0,
        "explicacao": "O ângulo inscrito é sempre metade do ângulo central: 100° ÷ 2 = 50°."
      }
    },
    {
      "id": "ee-lab-relacoes-circ",
      "titulo": "Cordas no Centro (d = 0)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-7/mod-142-143.html",
      "local": "Lab de Relações Métricas na Circunferência — levar o ponto P ao centro (d = 0)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-rmc-d",
              "v": 0
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "A potência de um ponto na circunferência",
      "pilula_texto": "Quando duas cordas se cruzam em P, o produto PA·PB é sempre igual a PC·PD. No centro (d = 0), todas as cordas viram diâmetros e o produto vira simplesmente R · R = R²!",
      "desafio": {
        "pergunta": "Duas cordas se cruzam dividindo-se em 3 e 8 (uma) e 4 e x (a outra). Quanto vale x?",
        "opcoes": [
          "5",
          "6",
          "7"
        ],
        "correta": 1,
        "explicacao": "3 × 8 = 4 × x ⇒ 24 = 4x ⇒ x = 6."
      }
    },
    {
      "id": "ee-vis-rev-cap17",
      "titulo": "O Mistério do Número π",
      "classe": "mescla",
      "pagina": "9ano/livro-7/revisao-cap-17.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "pi",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Os dígitos de π nunca terminam nem repetem",
      "pilula_texto": "Já foram calculados mais de 100 trilhões de dígitos de π, mas para calcular a circunferência do universo observável com precisão de um átomo, bastam apenas 39 casas decimais!",
      "desafio": {
        "pergunta": "Qual é o comprimento de uma circunferência de raio R = 5 (em função de π)?",
        "opcoes": [
          "5π",
          "10π",
          "25π"
        ],
        "correta": 1,
        "explicacao": "C = 2πR = 2·π·5 = 10π."
      }
    },
    {
      "id": "ee-lab-tabelas-freq",
      "titulo": "Organizando o Caos em Rol",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-145-146.html",
      "local": "Lab de Tabelas de Frequência — ativar a ordenação em rol",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "chk-tf-rol",
              "checked": true
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "A soma das frequências relativas é sempre 100%!",
      "pilula_texto": "Ordenar os dados em rol (crescente ou decrescente) é o primeiro passo da estatística para enxergar extremos, amplitude e agrupamentos em classes.",
      "desafio": {
        "pergunta": "Em uma pesquisa com 40 alunos, 10 preferem Geometria. Qual é a frequência relativa?",
        "opcoes": [
          "20%",
          "25%",
          "40%"
        ],
        "correta": 1,
        "explicacao": "10 / 40 = 0,25 = 25%."
      }
    },
    {
      "id": "ee-lab-estudo-graficos",
      "titulo": "Detetive de Gráficos Enganosos",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-147-150.html",
      "local": "Lab de Estudo de Gráficos — truncar o eixo vertical em 10 ou 12",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-eg-corte",
              "v": 10
            }
          ],
          [
            {
              "id": "rng-eg-corte",
              "v": 12
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Cuidado com o eixo vertical que não começa no zero!",
      "pilula_texto": "Cortar a base de um gráfico de barras faz uma diferença pequena parecer gigantesca visualmente — um truque clássico em propagandas e notícias tendenciosas. Sempre confira a escala!",
      "desafio": {
        "pergunta": "Qual tipo de gráfico é mais adequado para mostrar a evolução de uma temperatura ao longo do tempo?",
        "opcoes": [
          "Gráfico de linhas",
          "Gráfico de setores",
          "Pictograma"
        ],
        "correta": 0,
        "explicacao": "Gráficos de linhas evidenciam tendências e variações contínuas no tempo."
      }
    },
    {
      "id": "ee-vis-rev-cap18",
      "titulo": "Florence Nightingale e os Gráficos",
      "classe": "visual",
      "pagina": "9ano/livro-8/revisao-cap-18.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "estrela",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A enfermeira que salvou vidas com estatística",
      "pilula_texto": "No século XIX, Florence Nightingale criou gráficos estatísticos inovadores para convencer autoridades a melhorar a higiene nos hospitais — reduzindo drasticamente a mortalidade!",
      "desafio": {
        "pergunta": "A diferença entre o maior e o menor valor de um conjunto de dados é chamada de:",
        "opcoes": [
          "Moda",
          "Amplitude",
          "Mediana"
        ],
        "correta": 1,
        "explicacao": "Amplitude = valor máximo − valor mínimo."
      }
    },
    {
      "id": "ee-lab-lucro-prejuizo",
      "titulo": "Ponto de Equilíbrio (Zero a Zero)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-151.html",
      "local": "Lab de Lucro e Prejuízo — igualar custo e venda (ex.: R$ 100 e R$ 100)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "phi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-lp-c",
              "v": 100
            },
            {
              "id": "rng-lp-v",
              "v": 100
            }
          ],
          [
            {
              "id": "rng-lp-c",
              "v": 50
            },
            {
              "id": "rng-lp-v",
              "v": 50
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Nem lucro, nem prejuízo: o Break-Even",
      "pilula_texto": "Em economia, quando o preço de venda iguala o custo total, a empresa está no 'ponto de equilíbrio' (lucro = 0%). Acima disso há lucro; abaixo, prejuízo.",
      "desafio": {
        "pergunta": "Um produto custou R$ 80 e foi vendido por R$ 100. Qual foi o lucro percentual sobre o custo?",
        "opcoes": [
          "20%",
          "25%",
          "80%"
        ],
        "correta": 1,
        "explicacao": "Lucro de R$ 20 sobre R$ 80: 20 / 80 = 0,25 = 25%."
      }
    },
    {
      "id": "ee-lab-juros-simples",
      "titulo": "A Regra do Dobro nos Juros Simples",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-152-153.html",
      "local": "Lab de Juros Simples — ajustar taxa i = 10% e tempo t = 10 meses",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-js-i",
              "v": 10
            },
            {
              "id": "rng-js-t",
              "v": 10
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quando i × t = 100%, o dinheiro dobra!",
      "pilula_texto": "Nos juros simples (J = C·i·t), os juros crescem em linha reta: a 10% ao mês, em exatos 10 meses os juros igualam o capital inicial e o montante dobra!",
      "desafio": {
        "pergunta": "Qual é o juro simples de R$ 1.000 a 5% ao mês durante 4 meses?",
        "opcoes": [
          "R$ 150",
          "R$ 200",
          "R$ 250"
        ],
        "correta": 1,
        "explicacao": "J = 1000 × 0,05 × 4 = R$ 200."
      }
    },
    {
      "id": "ee-lab-juros-compostos",
      "titulo": "A Regra dos 72",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-154-156.html",
      "local": "Lab de Juros Compostos — testar 6% por 12 períodos (ou 12% por 6)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-jc-i",
              "v": 6
            },
            {
              "id": "rng-jc-t",
              "v": 12
            }
          ],
          [
            {
              "id": "rng-jc-i",
              "v": 12
            },
            {
              "id": "rng-jc-t",
              "v": 6
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "O atalho financeiro da Regra dos 72",
      "pilula_texto": "Nos juros compostos, divida 72 pela taxa percentual para estimar em quantos períodos o valor dobra! A 6% ao período, dobra em aproximadamente 72 ÷ 6 = 12 períodos.",
      "desafio": {
        "pergunta": "Nos juros compostos, os juros de cada mês incidem sobre:",
        "opcoes": [
          "Apenas o capital inicial",
          "O montante acumulado do mês anterior",
          "Metade do capital"
        ],
        "correta": 1,
        "explicacao": "É o famoso 'juros sobre juros', gerando crescimento exponencial."
      }
    },
    {
      "id": "ee-vis-rev-cap19",
      "titulo": "O Poder do Tempo nos Juros",
      "classe": "visual",
      "pagina": "9ano/livro-8/revisao-cap-19.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "phi",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Começar cedo vence investir mais tarde",
      "pilula_texto": "Nos juros compostos, o expoente é o tempo (t). Por isso, investir pouco por muitos anos costuma render mais do que investir valores altos por pouco tempo!",
      "desafio": {
        "pergunta": "Um desconto de 10% sobre R$ 150 reduz o preço para:",
        "opcoes": [
          "R$ 135",
          "R$ 140",
          "R$ 130"
        ],
        "correta": 0,
        "explicacao": "10% de 150 é 15; 150 − 15 = R$ 135."
      }
    },
    {
      "id": "ee-lab-medias",
      "titulo": "Nota Dez Perfeita",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-157-159.html",
      "local": "Lab de Médias — levar as duas primeiras notas para 10,0",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-med-n1",
              "v": 10
            },
            {
              "id": "rng-med-n2",
              "v": 10
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Quando média aritmética e ponderada empatam",
      "pilula_texto": "Se todas as notas são iguais (por exemplo, todas 10), os pesos não fazem diferença nenhuma — a média ponderada fica igual à aritmética!",
      "desafio": {
        "pergunta": "Qual é a média aritmética de 6, 8 e 10?",
        "opcoes": [
          "7",
          "8",
          "9"
        ],
        "correta": 1,
        "explicacao": "(6 + 8 + 10) / 3 = 24 / 3 = 8."
      }
    },
    {
      "id": "ee-lab-mediana-moda",
      "titulo": "O Poder do Valor Extremo (Outlier)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-160-162.html",
      "local": "Lab de Mediana e Moda — puxar o valor extremo até o máximo (80)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "infinito",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-mm-extremo",
              "v": 80
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que a mediana resiste aos extremos?",
      "pilula_texto": "Se um bilionário entra numa sala de aula, a média salarial da sala dispara, mas a mediana quase nem se mexe! Por isso salários e preços de imóveis costumam ser analisados pela mediana.",
      "desafio": {
        "pergunta": "Qual é a mediana do conjunto ordenado {2, 4, 7, 9, 50}?",
        "opcoes": [
          "7",
          "14,4",
          "9"
        ],
        "correta": 0,
        "explicacao": "O termo central de 5 valores ordenados é o 3º: 7."
      }
    },
    {
      "id": "ee-vis-rev-cap20",
      "titulo": "Moda, Média e Mediana",
      "classe": "visual",
      "pagina": "9ano/livro-8/revisao-cap-20.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "infinito",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Um conjunto pode não ter moda!",
      "pilula_texto": "Quando nenhum valor se repete mais que os outros, dizemos que o conjunto é amodal. Já quando dois valores empatam na liderança, ele é bimodal!",
      "desafio": {
        "pergunta": "Qual é a moda do conjunto {3, 5, 5, 7, 8, 5, 9}?",
        "opcoes": [
          "5",
          "7",
          "6"
        ],
        "correta": 0,
        "explicacao": "O número 5 é o que aparece com maior frequência (3 vezes)."
      }
    },
    {
      "id": "ee-lab-contagem-pfc",
      "titulo": "Explosão Combinatória (4 Etapas)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-163-165.html",
      "local": "Lab de Contagem (PFC) — expandir para 4 etapas simultâneas",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pfc-etapas",
              "v": 4
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que senhas mais longas são muito mais seguras?",
      "pilula_texto": "Pelo Princípio Fundamental da Contagem, cada novo caractere multiplica todas as possibilidades anteriores! Apenas 4 dígitos (0–9) já geram 10⁴ = 10.000 combinações.",
      "desafio": {
        "pergunta": "Com 3 camisetas e 4 calças, quantos visuais diferentes podem ser montados?",
        "opcoes": [
          "7",
          "12",
          "16"
        ],
        "correta": 1,
        "explicacao": "3 × 4 = 12 combinações."
      }
    },
    {
      "id": "ee-gat-livro8-42",
      "titulo": "A Resposta do Universo (42)",
      "classe": "gatilho",
      "pagina": "9ano/livro-8/mod-166-168.html",
      "local": "Livro 8 (Mód. 166–168) — digitar '42' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "estrela",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "42",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O número 42 na cultura geek e na Matemática",
      "pilula_texto": "Famoso pelo livro 'O Guia do Mochileiro das Galáxias', o 42 também deu trabalho aos matemáticos: só em 2019 supercomputadores conseguiram escrevê-lo como soma de três cubos inteiros!",
      "desafio": {
        "pergunta": "Qual é a probabilidade de tirar o número 42 ao sortear um número inteiro de 1 a 100?",
        "opcoes": [
          "1%",
          "4,2%",
          "42%"
        ],
        "correta": 0,
        "explicacao": "Há apenas 1 caso favorável em 100 possíveis: 1/100 = 1%."
      }
    },
    {
      "id": "ee-lab-probabilidade",
      "titulo": "Cara ou Coroa na Urna (50/50)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-8/mod-166-168.html",
      "local": "Lab de Probabilidade — equilibrar a urna com 5 e 5 (ou 8 e 8) bolas",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "estrela",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pr-verm",
              "v": 5
            },
            {
              "id": "rng-pr-azul",
              "v": 5
            }
          ],
          [
            {
              "id": "rng-pr-verm",
              "v": 8
            },
            {
              "id": "rng-pr-azul",
              "v": 8
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Equiprobabilidade: chances perfeitamente iguais",
      "pilula_texto": "Quando há a mesma quantidade de bolas vermelhas e azuis, a probabilidade de cada cor é exatamente 1/2 (50%). Já sem reposição, o primeiro sorteio altera a chance do segundo!",
      "desafio": {
        "pergunta": "Ao lançar um dado comum de 6 faces, qual é a probabilidade de sair um número par?",
        "opcoes": [
          "1/6",
          "1/3",
          "1/2"
        ],
        "correta": 2,
        "explicacao": "Há 3 faces pares (2, 4, 6) em 6 possíveis: 3/6 = 1/2."
      }
    },
    {
      "id": "ee-vis-rev-cap21",
      "titulo": "O Paradoxo do Aniversário",
      "classe": "mescla",
      "pagina": "9ano/livro-8/revisao-cap-21.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "ovo",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "Em uma sala de 23 alunos, a chance já passa de 50%!",
      "pilula_texto": "Parece impossível, mas em um grupo de apenas 23 pessoas a probabilidade de pelo menos duas fazerem aniversário no mesmo dia do ano já supera 50%! Em 50 pessoas, passa de 97%!",
      "desafio": {
        "pergunta": "A probabilidade de um evento impossível é:",
        "opcoes": [
          "0",
          "0,5",
          "1"
        ],
        "correta": 0,
        "explicacao": "Evento impossível tem probabilidade 0 (0%); evento certo tem probabilidade 1 (100%)."
      }
    },
    {
      "id": "ee-lab-paralelogramos",
      "titulo": "O Recorte de Cavalieri (100%)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-169-170.html",
      "local": "Lab de Paralelogramos — completar a transformação em retângulo (100%)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-par-prog",
              "v": 100
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Todo paralelogramo esconde um retângulo de mesma área!",
      "pilula_texto": "Ao recortar o triângulo da ponta esquerda e encaixá-lo na direita, o paralelogramo vira um retângulo perfeito de base b e altura h — provando visualmente que A = b · h!",
      "desafio": {
        "pergunta": "Qual é a área de um paralelogramo de base 9 cm e altura 4 cm?",
        "opcoes": [
          "13 cm²",
          "18 cm²",
          "36 cm²"
        ],
        "correta": 2,
        "explicacao": "A = b · h = 9 × 4 = 36 cm²."
      }
    },
    {
      "id": "ee-vis-mod171-trapezio",
      "titulo": "Dois Trapézios Viram um Paralelogramo",
      "classe": "visual",
      "pagina": "9ano/livro-9/mod-171.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "cubo",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "A origem da fórmula (B + b)·h / 2",
      "pilula_texto": "Se você juntar dois trapézios idênticos (um de cabeça para baixo ao lado do outro), forma um paralelogramo de base (B + b) e altura h — logo cada trapézio tem metade dessa área!",
      "desafio": {
        "pergunta": "Qual é a área de um trapézio de bases 10 cm e 6 cm e altura 4 cm?",
        "opcoes": [
          "32 cm²",
          "64 cm²",
          "24 cm²"
        ],
        "correta": 0,
        "explicacao": "A = (10 + 6) × 4 / 2 = 16 × 2 = 32 cm²."
      }
    },
    {
      "id": "ee-lab-area-triangulo",
      "titulo": "Deslizando o Vértice sem Mudar a Área",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-172.html",
      "local": "Lab de Área de Triângulos — deslizar o vértice C até o extremo (0 ou 14)",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "triangulo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-tri-xc",
              "v": 0
            }
          ],
          [
            {
              "id": "rng-tri-xc",
              "v": 14
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Base fixa + altura fixa = área invariável!",
      "pilula_texto": "Você pode inclinar o triângulo o quanto quiser movendo o vértice C paralelamente à base: o perímetro muda bastante, mas a área (b·h/2) não muda nem um milímetro!",
      "desafio": {
        "pergunta": "Qual é a área de um triângulo de base 10 cm e altura 6 cm?",
        "opcoes": [
          "30 cm²",
          "60 cm²",
          "16 cm²"
        ],
        "correta": 0,
        "explicacao": "A = (10 × 6) / 2 = 30 cm²."
      }
    },
    {
      "id": "ee-lab-poligonos-regulares",
      "titulo": "Rumo ao Círculo (24 Lados)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-173.html",
      "local": "Lab de Polígonos Regulares — aumentar o número de lados até n = 24",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pol-n",
              "v": 24
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "O polígono que quase vira circunferência!",
      "pilula_texto": "Quanto maior o número de lados n, mais o apótema se aproxima do raio e o perímetro se aproxima de 2πR — exatamente a ideia que deu origem à fórmula da área do círculo!",
      "desafio": {
        "pergunta": "A área de qualquer polígono regular pode ser calculada por:",
        "opcoes": [
          "Semiperímetro × apótema",
          "Lado × apótema",
          "Perímetro × raio"
        ],
        "correta": 0,
        "explicacao": "A = (Perímetro × apótema) / 2 = semiperímetro × apótema."
      }
    },
    {
      "id": "ee-lab-regioes-circulares",
      "titulo": "Anel de Saturno (Coroa Circular)",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-174-175.html",
      "local": "Lab de Regiões Circulares — ajustar R = 10 e r = 6 na coroa circular",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "pi",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-cor-R",
              "v": 10
            },
            {
              "id": "rng-cor-r",
              "v": 6
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Uma coroa circular é a diferença entre dois círculos!",
      "pilula_texto": "A área da coroa é π(R² − r²). Com R = 10 e r = 6, note que 10² − 6² = 64 = 8² — a mesma área de um círculo inteiro de raio 8!",
      "desafio": {
        "pergunta": "Qual é a área de uma coroa circular com R = 5 e r = 3 (em função de π)?",
        "opcoes": [
          "8π",
          "16π",
          "25π"
        ],
        "correta": 1,
        "explicacao": "π(5² − 3²) = π(25 − 9) = 16π."
      }
    },
    {
      "id": "ee-vis-rev-cap22",
      "titulo": "Abelhas e Hexágonos",
      "classe": "visual",
      "pagina": "9ano/livro-9/revisao-cap-22.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "compasso",
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que os favos de mel são hexagonais?",
      "pilula_texto": "Entre todos os polígonos regulares que preenchem o plano sem deixar espaços (triângulo, quadrado e hexágono), o hexágono é o que usa MENOS cera para cercar a MAIOR área!",
      "desafio": {
        "pergunta": "Quantos graus mede cada ângulo interno de um hexágono regular?",
        "opcoes": [
          "90°",
          "108°",
          "120°"
        ],
        "correta": 2,
        "explicacao": "(6 − 2) × 180° / 6 = 720° / 6 = 120°."
      }
    },
    {
      "id": "ee-lab-volume-prismas",
      "titulo": "O Cubo Perfeito",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-176-177.html",
      "local": "Lab de Volume de Prismas — igualar a = b = h (4 ou 5) formando um cubo",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "rng-pri-a",
              "v": 5
            },
            {
              "id": "rng-pri-b",
              "v": 5
            },
            {
              "id": "rng-pri-h",
              "v": 5
            }
          ],
          [
            {
              "id": "rng-pri-a",
              "v": 4
            },
            {
              "id": "rng-pri-b",
              "v": 4
            },
            {
              "id": "rng-pri-h",
              "v": 4
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Dobrar a aresta multiplica o volume por 8!",
      "pilula_texto": "Ao dobrar cada dimensão de um cubo, o volume multiplica por 2 × 2 × 2 = 8! É por isso que uma caixa com o dobro da altura, largura e profundidade comporta 8 vezes mais água.",
      "desafio": {
        "pergunta": "Qual é o volume de um cubo de aresta 3 cm?",
        "opcoes": [
          "9 cm³",
          "18 cm³",
          "27 cm³"
        ],
        "correta": 2,
        "explicacao": "V = 3³ = 3 × 3 × 3 = 27 cm³."
      }
    },
    {
      "id": "ee-gat-livro9-360",
      "titulo": "Volta Completa (360)",
      "classe": "gatilho",
      "pagina": "9ano/livro-9/mod-178.html",
      "local": "Livro 9 (Mód. 178) — digitar '360' no teclado ou dar 5 cliques no título",
      "aparencia": "Invisível (código secreto no teclado ou 5 cliques no título/logo)",
      "icone": "cubo",
      "gatilho_secreto": {
        "tipo": "codigo_ou_titulo",
        "codigo": "360",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Sólidos de revolução: girando 360° no espaço!",
      "pilula_texto": "Um cilindro nasce girando um retângulo 360° em torno de um eixo; um cone nasce girando um triângulo retângulo; e uma esfera nasce girando um semicírculo!",
      "desafio": {
        "pergunta": "Girando um triângulo retângulo 360° em torno de um de seus catetos, qual sólido é formado?",
        "opcoes": [
          "Cilindro",
          "Cone",
          "Prisma"
        ],
        "correta": 1,
        "explicacao": "A rotação de um triângulo retângulo em torno de um cateto gera um cone."
      }
    },
    {
      "id": "ee-lab-volume-cilindro",
      "titulo": "Planificando a Lata",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-178.html",
      "local": "Lab de Volume do Cilindro — ativar a planificação do cilindro",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "cubo",
      "gatilho_lab": {
        "tipo": "inputs",
        "pares": [
          [
            {
              "id": "chk-cil-plan",
              "checked": true
            }
          ]
        ]
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "O rótulo de uma lata é um retângulo perfeito!",
      "pilula_texto": "Quando abrimos a lateral de um cilindro, surge um retângulo cuja largura é o comprimento da circunferência da base (2πr) e cuja altura é h.",
      "desafio": {
        "pergunta": "Qual é o volume de um cilindro de raio r = 2 e altura h = 5 (em função de π)?",
        "opcoes": [
          "10π",
          "20π",
          "40π"
        ],
        "correta": 1,
        "explicacao": "V = π · r² · h = π · 4 · 5 = 20π."
      }
    },
    {
      "id": "ee-lab-projecoes",
      "titulo": "Mestre das Três Vistas",
      "classe": "laboratorio",
      "pagina": "9ano/livro-9/mod-179-180.html",
      "local": "Lab de Projeções e Perspectiva — alternar pelo menos 4 vistas/sólidos no simulador",
      "aparencia": "Descoberta automática no laboratório interativo",
      "icone": "compasso",
      "gatilho_lab": {
        "tipo": "cliques_lab",
        "minimo": 4
      },
      "pontos_descoberta": 20,
      "pontos_bonus": 10,
      "pilula_titulo": "Como engenheiros desenham objetos 3D no papel 2D",
      "pilula_texto": "As projeções ortogonais (vista frontal, lateral e superior) permitem reconstruir qualquer peça tridimensional com precisão milimétrica — a base da arquitetura e do desenho técnico!",
      "desafio": {
        "pergunta": "Qual é a vista superior de um cilindro em pé apoiado na base circular?",
        "opcoes": [
          "Um retângulo",
          "Um círculo",
          "Um triângulo"
        ],
        "correta": 1,
        "explicacao": "Olhando de cima, vê-se exatamente a base circular do cilindro."
      }
    },
    {
      "id": "ee-vis-rev-cap23",
      "titulo": "Arquimedes: Esfera e Cilindro",
      "classe": "mescla",
      "pagina": "9ano/livro-9/revisao-cap-23.html",
      "local": "Rodapé da página (ícone discreto)",
      "aparencia": "Mini ícone SVG translúcido no rodapé (acende no hover)",
      "icone": "cubo",
      "pontos_descoberta": 15,
      "pontos_bonus": 15,
      "pilula_titulo": "O desenho gravado no túmulo de Arquimedes",
      "pilula_texto": "Arquimedes pediu que gravassem em seu túmulo uma esfera inscrita em um cilindro, pois considerava sua maior descoberta provar que o volume da esfera vale exatamente 2/3 do volume do cilindro!",
      "desafio": {
        "pergunta": "1 decímetro cúbico (1 dm³) equivale a quantos litros?",
        "opcoes": [
          "0,1 litro",
          "1 litro",
          "10 litros"
        ],
        "correta": 1,
        "explicacao": "1 dm³ = 1 litro (e 1 m³ = 1.000 litros)."
      }
    }
  ]
};
