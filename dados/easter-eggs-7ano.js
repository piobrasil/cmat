window.CMAT_EASTER_EGGS = {
  "versao": "2.0-completo-50",
  "serie": "7º Ano",
  "totais": {
    "total": 50,
    "laboratorio": 0,
    "visual_mescla": 43,
    "gatilho": 7
  },
  "classes": {
    "laboratorio": "Descoberta matemática disparada ao encontrar um caso especial no simulador.",
    "visual": "Símbolo discreto escondido no rodapé da página (acende ao passar o mouse).",
    "mescla": "Símbolo discreto combinado com pílula de conhecimento e mini-desafio bonificado.",
    "gatilho": "Sequência secreta de cliques ou código no teclado (invisível até ser acionada)."
  },
  "eggs": [
    {
      "id": "ee7-logo-zero",
      "titulo": "O Zero Absoluto do 7º Ano",
      "classe": "gatilho",
      "pagina": "7ano/index.html",
      "local": "Página Inicial do 7º Ano — 5 cliques no logo CMAT ou digitar '273'",
      "aparencia": "Invisível (5 cliques no logo ou digitar '273')",
      "icone": "spark",
      "gatilho_secreto": {
        "tipo": "logo_ou_codigo",
        "codigo": "273",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que −273,15 °C é o limite do frio?",
      "pilula_texto": "Os números inteiros negativos permitem medir temperaturas abaixo de zero. Na Física, o zero absoluto (−273,15 °C) é a menor temperatura teórica do universo!",
      "desafio": {
        "pergunta": "Qual número inteiro é maior: −15 ou −4?",
        "opcoes": [
          "−4",
          "−15",
          "São iguais"
        ],
        "correta": 0,
        "explicacao": "Na reta numérica, −4 está à direita de −15, portanto −4 > −15."
      }
    },
    {
      "id": "ee7-fenda-codigo",
      "titulo": "Frequência do Sinal Fantasma",
      "classe": "gatilho",
      "pagina": "7ano/sinal-fantasma.html",
      "local": "Mapa das Fendas — digitar 'fenda'",
      "aparencia": "Invisível (digitar 'fenda')",
      "icone": "bolt",
      "gatilho_secreto": {
        "tipo": "logo_ou_codigo",
        "codigo": "fenda",
        "cliques": 5
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Simetria na natureza e na arte",
      "pilula_texto": "Borboletas, flocos de neve e mosaicos clássicos combinam translações, rotações e reflexões — exatamente as transformações geométricas do 7º Ano!",
      "desafio": {
        "pergunta": "Ao refletir o ponto (3, −2) em relação ao eixo x, qual ponto obtemos?",
        "opcoes": [
          "(3, 2)",
          "(−3, −2)",
          "(−3, 2)"
        ],
        "correta": 0,
        "explicacao": "A reflexão no eixo x mantém x e inverte o sinal de y: (3, 2)."
      }
    },
    {
      "id": "ee7-l1-reta",
      "titulo": "Simétricos na Reta",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-03-04.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Valor absoluto é sempre distância",
      "pilula_texto": "Dois números opostos como −9 e +9 estão à mesma distância do zero na reta numérica: |−9| = |+9| = 9.",
      "desafio": {
        "pergunta": "Qual é o valor de |−12| + |+5|?",
        "opcoes": [
          "17",
          "−7",
          "7"
        ],
        "correta": 0,
        "explicacao": "|−12| = 12 e |+5| = 5, logo 12 + 5 = 17."
      }
    },
    {
      "id": "ee7-l1-primos",
      "titulo": "O Único Primo Par",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-20.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que 2 é especial?",
      "pilula_texto": "O número 2 é o único número primo par; qualquer outro número par maior que 2 é divisível por 2 e, portanto, composto.",
      "desafio": {
        "pergunta": "Qual é a decomposição em fatores primos de 36?",
        "opcoes": [
          "2² · 3²",
          "2³ · 3",
          "4 · 9"
        ],
        "correta": 0,
        "explicacao": "36 = 4 · 9 = 2² · 3²."
      }
    },
    {
      "id": "ee7-l2-racionais",
      "titulo": "Densidade de ℚ",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-26-27.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Sempre existe um racional no meio",
      "pilula_texto": "Entre quaisquer dois números racionais distintos existem infinitos outros números racionais — basta tirar a média aritmética!",
      "desafio": {
        "pergunta": "Qual número está exatamente na metade entre <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span> e 1?",
        "opcoes": [
          "<span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">4</span></span>",
          "<span class=\"frac\"><span class=\"num\">2</span><span class=\"den\">3</span></span>",
          "<span class=\"frac\"><span class=\"num\">5</span><span class=\"den\">6</span></span>"
        ],
        "correta": 0,
        "explicacao": "(<span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span> + 1) ÷ 2 = <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">2</span></span> ÷ 2 = <span class=\"frac\"><span class=\"num\">3</span><span class=\"den\">4</span></span>."
      }
    },
    {
      "id": "ee7-l2-notacao",
      "titulo": "Viagem à Velocidade da Luz",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-41-42.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "300 000 000 m/s sem zeros infinitos",
      "pilula_texto": "Na notação científica, a velocidade da luz no vácuo escreve-se 3,0 · 10⁸ m/s, economizando espaço e evitando erros de contagem de zeros.",
      "desafio": {
        "pergunta": "Como escrevemos 0,00045 em notação científica?",
        "opcoes": [
          "4,5 · 10⁻⁴",
          "45 · 10⁻⁵",
          "4,5 · 10⁴"
        ],
        "correta": 0,
        "explicacao": "A vírgula desloca 4 casas para a direita: 4,5 · 10⁻⁴."
      }
    },
    {
      "id": "ee7-l3-decimais",
      "titulo": "A Vírgula que Muda Tudo",
      "classe": "mescla",
      "pagina": "7ano/livro-3/mod-51-52.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Multiplicar por 0,5 diminui!",
      "pilula_texto": "Quando multiplicamos um número positivo por um decimal entre 0 e 1 (como 0,5 ou 0,25), o produto fica menor que o fator original.",
      "desafio": {
        "pergunta": "Quanto vale 1,2 · 0,5?",
        "opcoes": [
          "0,6",
          "6,0",
          "0,06"
        ],
        "correta": 0,
        "explicacao": "12 · 5 = 60 com 2 casas decimais ⇒ 0,60 = 0,6."
      }
    },
    {
      "id": "ee7-l3-bissetriz",
      "titulo": "O Corte Perfeito do Compasso",
      "classe": "mescla",
      "pagina": "7ano/livro-3/geo-mod-11.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Bissetriz sem transferidor",
      "pilula_texto": "Com apenas régua sem escala e compasso, a bissetriz divide qualquer ângulo ao meio com precisão geométrica exata.",
      "desafio": {
        "pergunta": "A bissetriz de um ângulo reto (90°) forma dois ângulos de:",
        "opcoes": [
          "45°",
          "30°",
          "60°"
        ],
        "correta": 0,
        "explicacao": "90° ÷ 2 = 45°."
      }
    },
    {
      "id": "ee7-l1-opostos",
      "titulo": "Saldos e Termômetros",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-01-02.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Devedor vs. Credor",
      "pilula_texto": "Na contabilidade medieval, números negativos nasceram para distinguir dívidas de créditos sem confundir os valores.",
      "desafio": {
        "pergunta": "Se um termômetro marca −6 °C e sobe 10 °C, qual temperatura passa a marcar?",
        "opcoes": [
          "+4 °C",
          "−16 °C",
          "−4 °C"
        ],
        "correta": 0,
        "explicacao": "−6 + 10 = +4 °C."
      }
    },
    {
      "id": "ee7-l1-soma",
      "titulo": "Sinais Iguais e Opostos",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-06-07.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Somar é caminhar na reta",
      "pilula_texto": "Somar um número positivo anda para a direita; somar um negativo anda para a esquerda.",
      "desafio": {
        "pergunta": "Qual é o resultado de (−8) + (−5)?",
        "opcoes": [
          "−13",
          "+13",
          "−3"
        ],
        "correta": 0,
        "explicacao": "Sinais iguais: soma os módulos (8+5=13) e conserva o sinal negativo."
      }
    },
    {
      "id": "ee7-l1-sub",
      "titulo": "Subtrair é Somar o Oposto",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-08-09.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Atalho de ouro nos inteiros",
      "pilula_texto": "Toda subtração a − b pode ser reescrita como a + (−b), evitando confusão com sinais duplos.",
      "desafio": {
        "pergunta": "Quanto vale 7 − (−4)?",
        "opcoes": [
          "11",
          "3",
          "−11"
        ],
        "correta": 0,
        "explicacao": "7 − (−4) = 7 + 4 = 11."
      }
    },
    {
      "id": "ee7-l1-produto",
      "titulo": "Menos com Menos dá Mais",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-11-12.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "bolt",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "A regra da simetria",
      "pilula_texto": "Multiplicar por −1 reflete o número em relação ao zero; fazer isso duas vezes devolve o ponto ao lado positivo!",
      "desafio": {
        "pergunta": "Qual é o valor de (−6) · (−7)?",
        "opcoes": [
          "+42",
          "−42",
          "+13"
        ],
        "correta": 0,
        "explicacao": "Produto de dois números negativos é positivo: 6 · 7 = 42."
      }
    },
    {
      "id": "ee7-l1-mmc",
      "titulo": "Encontro dos Relógios",
      "classe": "mescla",
      "pagina": "7ano/livro-1/mod-21-22.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "spark",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "MMC no cotidiano",
      "pilula_texto": "Sempre que dois eventos se repetem em ciclos diferentes, o MMC revela quando acontecem juntos outra vez.",
      "desafio": {
        "pergunta": "Dois ônibus partem juntos. Um sai a cada 12 min e o outro a cada 18 min. Em quantos minutos coincidem novamente?",
        "opcoes": [
          "36 min",
          "24 min",
          "6 min"
        ],
        "correta": 0,
        "explicacao": "MMC(12, 18) = 36."
      }
    },
    {
      "id": "ee7-l1-geo-sim",
      "titulo": "Eixos de Simetria",
      "classe": "mescla",
      "pagina": "7ano/livro-1/geo-mod-01.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Quantos eixos tem um quadrado?",
      "pilula_texto": "Enquanto um retângulo não quadrado tem apenas 2 eixos de simetria, o quadrado possui 4 (2 medianas e 2 diagonais).",
      "desafio": {
        "pergunta": "Quantos eixos de simetria tem um triângulo equilátero?",
        "opcoes": [
          "3",
          "1",
          "6"
        ],
        "correta": 0,
        "explicacao": "Um para cada vértice até o ponto médio do lado oposto."
      }
    },
    {
      "id": "ee7-l1-mdc-gat",
      "titulo": "Código dos Primos",
      "classe": "gatilho",
      "pagina": "7ano/livro-1/mod-23-24.html",
      "local": "Página do módulo — digitar \"mdc\"",
      "aparencia": "Invisível (digitar \"mdc\")",
      "icone": "bolt",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "mdc"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "O algoritmo mais antigo do mundo",
      "pilula_texto": "O método de Euclides para calcular o MDC tem mais de 2.300 anos e ainda é usado na criptografia moderna!",
      "desafio": {
        "pergunta": "Qual é o MDC(24, 36)?",
        "opcoes": [
          "12",
          "6",
          "72"
        ],
        "correta": 0,
        "explicacao": "24 = 2³·3 e 36 = 2²·3², logo MDC = 2²·3 = 12."
      }
    },
    {
      "id": "ee7-l2-frac",
      "titulo": "Frações Equivalentes",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-28-29.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Mesmo valor, outra roupa",
      "pilula_texto": "Multiplicar numerador e denominador pelo mesmo número (não nulo) preserva o ponto na reta numérica.",
      "desafio": {
        "pergunta": "Qual fração é equivalente a 2/5?",
        "opcoes": [
          "6/15",
          "4/15",
          "5/2"
        ],
        "correta": 0,
        "explicacao": "Multiplicando por 3: (2·3)/(5·3) = 6/15."
      }
    },
    {
      "id": "ee7-l2-comp",
      "titulo": "Comparando Frações",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-30.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Truque do produto cruzado",
      "pilula_texto": "Para comparar a/b e c/d (denominadores positivos), basta comparar a·d com b·c.",
      "desafio": {
        "pergunta": "Qual fração é maior: 3/4 ou 5/7?",
        "opcoes": [
          "3/4",
          "5/7",
          "São iguais"
        ],
        "correta": 0,
        "explicacao": "3·7 = 21 > 4·5 = 20, portanto 3/4 > 5/7."
      }
    },
    {
      "id": "ee7-l2-somaq",
      "titulo": "Soma em ℚ",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-31-32.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Denominadores iguais mandam",
      "pilula_texto": "Antes de somar ou subtrair frações, reduzimos ao mesmo denominador usando o MMC.",
      "desafio": {
        "pergunta": "Quanto vale 1/2 + 1/3?",
        "opcoes": [
          "5/6",
          "2/5",
          "1/6"
        ],
        "correta": 0,
        "explicacao": "3/6 + 2/6 = 5/6."
      }
    },
    {
      "id": "ee7-l2-multq",
      "titulo": "Multiplicação de Frações",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-36-37.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Simplifique antes de multiplicar",
      "pilula_texto": "Cancelar fatores comuns entre numerador e denominador deixa a conta muito mais leve.",
      "desafio": {
        "pergunta": "Qual é o resultado de (2/3) · (3/4)?",
        "opcoes": [
          "1/2",
          "6/7",
          "5/12"
        ],
        "correta": 0,
        "explicacao": "(2·3)/(3·4) = 6/12 = 1/2."
      }
    },
    {
      "id": "ee7-l2-divq",
      "titulo": "Dividir é Multiplicar pelo Inverso",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-38-39.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "bolt",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Quantas metades cabem em 3?",
      "pilula_texto": "Dividir 3 por 1/2 é perguntar quantas metades há em 3 inteiros — a resposta é 6!",
      "desafio": {
        "pergunta": "Quanto vale (1/2) ÷ (1/4)?",
        "opcoes": [
          "2",
          "1/8",
          "1/2"
        ],
        "correta": 0,
        "explicacao": "(1/2) · 4 = 2."
      }
    },
    {
      "id": "ee7-l2-potq",
      "titulo": "Potência de Expoente Zero",
      "classe": "mescla",
      "pagina": "7ano/livro-2/mod-43-44.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "spark",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que a⁰ = 1?",
      "pilula_texto": "Pela regra aᵐ ÷ aᵐ = a⁰, e qualquer número não nulo dividido por si mesmo resulta em 1.",
      "desafio": {
        "pergunta": "Qual é o valor de (−3/5)⁰?",
        "opcoes": [
          "1",
          "0",
          "−1"
        ],
        "correta": 0,
        "explicacao": "Todo número não nulo elevado a 0 vale 1."
      }
    },
    {
      "id": "ee7-l2-geo-trans",
      "titulo": "Translação no Plano",
      "classe": "mescla",
      "pagina": "7ano/livro-2/geo-mod-06.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Deslizar sem girar",
      "pilula_texto": "Na translação, cada ponto da figura anda a mesma distância e na mesma direção, mantendo ângulos e tamanhos.",
      "desafio": {
        "pergunta": "Ao transladar (2, 1) por (+3, −4), qual é o novo ponto?",
        "opcoes": [
          "(5, −3)",
          "(−1, 5)",
          "(5, 5)"
        ],
        "correta": 0,
        "explicacao": "(2+3, 1−4) = (5, −3)."
      }
    },
    {
      "id": "ee7-l3-soma-dec",
      "titulo": "Alinhe Sempre a Vírgula",
      "classe": "mescla",
      "pagina": "7ano/livro-3/mod-46-47.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Décimos com décimos",
      "pilula_texto": "Somar decimais é como somar moedas: reais com reais, centavos com centavos.",
      "desafio": {
        "pergunta": "Quanto vale 3,4 + 0,85?",
        "opcoes": [
          "4,25",
          "3,89",
          "11,9"
        ],
        "correta": 0,
        "explicacao": "3,40 + 0,85 = 4,25."
      }
    },
    {
      "id": "ee7-l3-div-dec",
      "titulo": "Vírgula Fora do Divisor",
      "classe": "mescla",
      "pagina": "7ano/livro-3/mod-48-49.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Multiplicar por 10 ou 100",
      "pilula_texto": "Se multiplicamos dividendo e divisor pelo mesmo fator, o quociente nunca muda!",
      "desafio": {
        "pergunta": "Quanto vale 2,4 ÷ 0,6?",
        "opcoes": [
          "4",
          "0,4",
          "40"
        ],
        "correta": 0,
        "explicacao": "24 ÷ 6 = 4."
      }
    },
    {
      "id": "ee7-l3-dizima",
      "titulo": "Fração Geratriz Expressa",
      "classe": "mescla",
      "pagina": "7ano/livro-3/mod-50.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "spark",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "O truque do 9",
      "pilula_texto": "Toda dízima periódica simples com 1 algarismo repetido (0,aaa...) é igual a a/9.",
      "desafio": {
        "pergunta": "Qual fração corresponde a 0,333...?",
        "opcoes": [
          "1/3",
          "3/10",
          "3/100"
        ],
        "correta": 0,
        "explicacao": "3/9 simplificada dá 1/3."
      }
    },
    {
      "id": "ee7-l3-alg1",
      "titulo": "Letras que Representam Números",
      "classe": "mescla",
      "pagina": "7ano/livro-3/mod-56-57.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "O nascimento da Álgebra",
      "pilula_texto": "Substituir frases longas por variáveis permite resolver milhares de casos com uma única fórmula.",
      "desafio": {
        "pergunta": "Se x = 5, quanto vale 3x − 2?",
        "opcoes": [
          "13",
          "17",
          "33"
        ],
        "correta": 0,
        "explicacao": "3·5 − 2 = 15 − 2 = 13."
      }
    },
    {
      "id": "ee7-l3-termos",
      "titulo": "Termos Semelhantes",
      "classe": "mescla",
      "pagina": "7ano/livro-3/mod-58-59.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Maçãs com maçãs",
      "pilula_texto": "Só podemos somar ou subtrair termos com a mesma parte literal.",
      "desafio": {
        "pergunta": "Simplificando 4a + 2b − a + 3b, obtemos:",
        "opcoes": [
          "3a + 5b",
          "8ab",
          "5a + 5b"
        ],
        "correta": 0,
        "explicacao": "(4−1)a + (2+3)b = 3a + 5b."
      }
    },
    {
      "id": "ee7-l3-ang-comp",
      "titulo": "Ângulos Complementares",
      "classe": "mescla",
      "pagina": "7ano/livro-3/geo-mod-10.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Dupla que fecha 90°",
      "pilula_texto": "Dois ângulos são complementares quando a soma de suas medidas forma um ângulo reto.",
      "desafio": {
        "pergunta": "Qual é o complemento de 35°?",
        "opcoes": [
          "55°",
          "145°",
          "65°"
        ],
        "correta": 0,
        "explicacao": "90° − 35° = 55°."
      }
    },
    {
      "id": "ee7-l3-opv",
      "titulo": "Segredo dos Ângulos OPV",
      "classe": "gatilho",
      "pagina": "7ano/livro-3/geo-mod-12.html",
      "local": "Página do módulo — digitar \"opv\"",
      "aparencia": "Invisível (digitar \"opv\")",
      "icone": "bolt",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "opv"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "X mágico da Geometria",
      "pilula_texto": "Quando duas retas se cruzam, os ângulos opostos pelo vértice têm sempre a mesma medida!",
      "desafio": {
        "pergunta": "Se um ângulo mede 112°, quanto mede o seu oposto pelo vértice?",
        "opcoes": [
          "112°",
          "68°",
          "90°"
        ],
        "correta": 0,
        "explicacao": "Ângulos opostos pelo vértice são congruentes."
      }
    },
    {
      "id": "ee7-l4-balanca",
      "titulo": "A Balança da Equação",
      "classe": "mescla",
      "pagina": "7ano/livro-4/mod-65.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Princípio da equivalência",
      "pilula_texto": "O que fazemos de um lado do sinal de igual precisamos repetir do outro para manter o equilíbrio.",
      "desafio": {
        "pergunta": "Na equação x + 9 = 21, qual é o valor de x?",
        "opcoes": [
          "12",
          "30",
          "11"
        ],
        "correta": 0,
        "explicacao": "x = 21 − 9 = 12."
      }
    },
    {
      "id": "ee7-l4-eq2",
      "titulo": "Equação do 1º Grau",
      "classe": "mescla",
      "pagina": "7ano/livro-4/mod-68-69.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Isole a incógnita",
      "pilula_texto": "Agrupe termos com x de um lado e números do outro para descobrir a solução.",
      "desafio": {
        "pergunta": "Qual é a raiz de 2x − 5 = 9?",
        "opcoes": [
          "7",
          "2",
          "14"
        ],
        "correta": 0,
        "explicacao": "2x = 14 ⇒ x = 7."
      }
    },
    {
      "id": "ee7-l4-dist",
      "titulo": "Chuveirinho Algébrico",
      "classe": "mescla",
      "pagina": "7ano/livro-4/mod-71-72.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Propriedade distributiva",
      "pilula_texto": "Multiplique o fator externo por todos os termos dentro dos parênteses.",
      "desafio": {
        "pergunta": "Resolvendo 3(x + 2) = 18, qual é x?",
        "opcoes": [
          "4",
          "6",
          "5"
        ],
        "correta": 0,
        "explicacao": "x + 2 = 6 ⇒ x = 4."
      }
    },
    {
      "id": "ee7-l4-ineq",
      "titulo": "Atenção ao Sinal Negativo",
      "classe": "mescla",
      "pagina": "7ano/livro-4/mod-76-77.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "bolt",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Vire a boca da desigualdade!",
      "pilula_texto": "Multiplicar ou dividir uma inequação por um número negativo inverte o sentido do sinal (> vira <).",
      "desafio": {
        "pergunta": "Qual conjunto resolve −x > 3?",
        "opcoes": [
          "x < −3",
          "x > −3",
          "x > 3"
        ],
        "correta": 0,
        "explicacao": "Multiplicando por −1: x < −3."
      }
    },
    {
      "id": "ee7-l4-sis",
      "titulo": "Sistemas de Inequações",
      "classe": "mescla",
      "pagina": "7ano/livro-4/mod-81-82.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Interseção de intervalos",
      "pilula_texto": "A solução de um sistema precisa obedecer a todas as desigualdades ao mesmo tempo.",
      "desafio": {
        "pergunta": "Quais inteiros satisfazem x > 1 e x < 4?",
        "opcoes": [
          "2 e 3",
          "1, 2, 3 e 4",
          "Apenas 3"
        ],
        "correta": 0,
        "explicacao": "Estritamente entre 1 e 4 existem 2 e 3."
      }
    },
    {
      "id": "ee7-l4-geo-sup",
      "titulo": "Ângulos Suplementares",
      "classe": "mescla",
      "pagina": "7ano/livro-4/geo-mod-14.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Reta inteira = 180°",
      "pilula_texto": "Dois ângulos suplementares juntos formam um ângulo raso (meia-volta).",
      "desafio": {
        "pergunta": "Qual é o suplemento de 125°?",
        "opcoes": [
          "55°",
          "65°",
          "35°"
        ],
        "correta": 0,
        "explicacao": "180° − 125° = 55°."
      }
    },
    {
      "id": "ee7-l4-base60",
      "titulo": "A Herança da Babilônia",
      "classe": "gatilho",
      "pagina": "7ano/livro-4/geo-mod-16.html",
      "local": "Página do módulo — digitar \"b60\"",
      "aparencia": "Invisível (digitar \"b60\")",
      "icone": "spark",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "b60"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Por que 1 grau tem 60 minutos?",
      "pilula_texto": "Os babilônios usavam base 60 por ser divisível por 2, 3, 4, 5, 6, 10, 12, 15, 20 e 30!",
      "desafio": {
        "pergunta": "Quantos segundos há em 1°?",
        "opcoes": [
          "3.600″",
          "600″",
          "60″"
        ],
        "correta": 0,
        "explicacao": "1° = 60′ e cada minuto tem 60″ ⇒ 60 · 60 = 3.600″."
      }
    },
    {
      "id": "ee7-l5-razao",
      "titulo": "Velocidade é uma Razão",
      "classe": "mescla",
      "pagina": "7ano/livro-5/mod-86-87.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Comparar por divisão",
      "pilula_texto": "Distância dividida pelo tempo gera a velocidade média — uma das razões mais usadas no dia a dia.",
      "desafio": {
        "pergunta": "Um carro percorre 180 km em 3 h. Qual sua velocidade média?",
        "opcoes": [
          "60 km/h",
          "540 km/h",
          "90 km/h"
        ],
        "correta": 0,
        "explicacao": "180 ÷ 3 = 60 km/h."
      }
    },
    {
      "id": "ee7-l5-pct1",
      "titulo": "Porcentagem Sem Mistério",
      "classe": "mescla",
      "pagina": "7ano/livro-5/mod-91-92.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Dividir por 10 e dobrar",
      "pilula_texto": "Para achar 20%, basta achar 10% (andar a vírgula uma casa) e multiplicar por 2!",
      "desafio": {
        "pergunta": "Quanto é 25% de 120?",
        "opcoes": [
          "30",
          "25",
          "40"
        ],
        "correta": 0,
        "explicacao": "25% = 1/4, e 120 ÷ 4 = 30."
      }
    },
    {
      "id": "ee7-l5-prop",
      "titulo": "Propriedade Fundamental",
      "classe": "mescla",
      "pagina": "7ano/livro-5/mod-96-97.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Meios e extremos",
      "pilula_texto": "Em toda proporção a/b = c/d, o produto dos meios é igual ao produto dos extremos.",
      "desafio": {
        "pergunta": "Em 3/4 = x/12, qual é o valor de x?",
        "opcoes": [
          "9",
          "8",
          "16"
        ],
        "correta": 0,
        "explicacao": "4x = 36 ⇒ x = 9."
      }
    },
    {
      "id": "ee7-l5-r3inv",
      "titulo": "Direta ou Inversa?",
      "classe": "mescla",
      "pagina": "7ano/livro-5/mod-106-107.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "bolt",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Mais velocidade, menos tempo!",
      "pilula_texto": "Antes de montar a regra de três, teste se dobrar uma grandeza dobra ou reduz pela metade a outra.",
      "desafio": {
        "pergunta": "2 pedreiros pintam um muro em 6 h. Em quantas horas 4 pedreiros pintam o mesmo muro?",
        "opcoes": [
          "3 h",
          "12 h",
          "4 h"
        ],
        "correta": 0,
        "explicacao": "Grandezas inversas: dobrar a equipe reduz o tempo pela metade (3 h)."
      }
    },
    {
      "id": "ee7-l5-juros",
      "titulo": "Juros Simples",
      "classe": "mescla",
      "pagina": "7ano/livro-5/mod-116-117.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "spark",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Fórmula J = C · i · t",
      "pilula_texto": "Sempre confira se a taxa (i) e o tempo (t) estão na mesma unidade antes de multiplicar.",
      "desafio": {
        "pergunta": "R$ 500 aplicados a 2% ao mês por 4 meses rendem quantos reais de juros?",
        "opcoes": [
          "R$ 40",
          "R$ 20",
          "R$ 80"
        ],
        "correta": 0,
        "explicacao": "500 · 0,02 · 4 = 40."
      }
    },
    {
      "id": "ee7-l5-area",
      "titulo": "Área vs. Perímetro",
      "classe": "mescla",
      "pagina": "7ano/livro-5/mod-121-122.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Cerca vs. Grama",
      "pilula_texto": "Perímetro mede o contorno (m); área mede o preenchimento da superfície (m²).",
      "desafio": {
        "pergunta": "Qual é a área de um retângulo de 8 m por 5 m?",
        "opcoes": [
          "40 m²",
          "26 m²",
          "13 m²"
        ],
        "correta": 0,
        "explicacao": "A = b · h = 8 · 5 = 40 m²."
      }
    },
    {
      "id": "ee7-l5-tri",
      "titulo": "Soma dos Ângulos do Triângulo",
      "classe": "mescla",
      "pagina": "7ano/livro-5/geo-mod-22.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Sempre 180°!",
      "pilula_texto": "Em qualquer triângulo plano — grande, pequeno, reto ou obtuso — os três ângulos internos somam 180°.",
      "desafio": {
        "pergunta": "Num triângulo com ângulos 50° e 60°, quanto mede o terceiro?",
        "opcoes": [
          "70°",
          "80°",
          "90°"
        ],
        "correta": 0,
        "explicacao": "180° − (50° + 60°) = 70°."
      }
    },
    {
      "id": "ee7-l5-tempo",
      "titulo": "Horas e Minutos",
      "classe": "gatilho",
      "pagina": "7ano/livro-5/geo-mod-18.html",
      "local": "Página do módulo — digitar \"60min\"",
      "aparencia": "Invisível (digitar \"60min\")",
      "icone": "bolt",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "60min"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Cuidado com a base decimal!",
      "pilula_texto": "1,5 h não é 1 h 50 min — é 1 hora e meia, ou seja, 1 h 30 min!",
      "desafio": {
        "pergunta": "Quanto vale 2 h 20 min + 1 h 50 min?",
        "opcoes": [
          "4 h 10 min",
          "3 h 70 min",
          "4 h 20 min"
        ],
        "correta": 0,
        "explicacao": "70 min = 1 h 10 min ⇒ 3 h + 1 h 10 min = 4 h 10 min."
      }
    },
    {
      "id": "ee7-l6-vol",
      "titulo": "Litro e Decímetro Cúbico",
      "classe": "mescla",
      "pagina": "7ano/livro-6/mod-126-127.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "spark",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Conversão mágica",
      "pilula_texto": "Um cubo de 10 cm × 10 cm × 10 cm comporta exatamente 1 litro de água!",
      "desafio": {
        "pergunta": "Quantos litros cabem em 2 m³?",
        "opcoes": [
          "2.000 L",
          "200 L",
          "20 L"
        ],
        "correta": 0,
        "explicacao": "1 m³ = 1.000 L ⇒ 2 m³ = 2.000 L."
      }
    },
    {
      "id": "ee7-l6-prob",
      "titulo": "Probabilidade Básica",
      "classe": "mescla",
      "pagina": "7ano/livro-6/mod-131-132.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Favoráveis sobre possíveis",
      "pilula_texto": "A probabilidade de um evento varia sempre entre 0 (impossível) e 1 (certo), ou de 0% a 100%.",
      "desafio": {
        "pergunta": "Ao lançar um dado comum, qual a probabilidade de sair número par?",
        "opcoes": [
          "1/2 (50%)",
          "1/3",
          "1/6"
        ],
        "correta": 0,
        "explicacao": "3 faces pares em 6 possíveis = 3/6 = 1/2."
      }
    },
    {
      "id": "ee7-l6-media",
      "titulo": "Média Aritmética",
      "classe": "mescla",
      "pagina": "7ano/livro-6/mod-141-142.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Ponto de equilíbrio",
      "pilula_texto": "A média distribui igualmente a soma total dos dados entre todos os elementos.",
      "desafio": {
        "pergunta": "Qual é a média das notas 6, 8 e 10?",
        "opcoes": [
          "8",
          "7",
          "9"
        ],
        "correta": 0,
        "explicacao": "(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8."
      }
    },
    {
      "id": "ee7-l6-mediana",
      "titulo": "Moda e Mediana",
      "classe": "mescla",
      "pagina": "7ano/livro-6/mod-146-147.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Ordene antes de escolher!",
      "pilula_texto": "Para achar a mediana, organize os dados em ordem crescente e pegue o valor central.",
      "desafio": {
        "pergunta": "Qual é a mediana de {9, 2, 5, 1, 7}?",
        "opcoes": [
          "5",
          "9",
          "4,8"
        ],
        "correta": 0,
        "explicacao": "Ordenando: {1, 2, 5, 7, 9} ⇒ centro é 5."
      }
    },
    {
      "id": "ee7-l6-quad",
      "titulo": "Soma dos Ângulos do Quadrilátero",
      "classe": "mescla",
      "pagina": "7ano/livro-6/geo-mod-25.html",
      "local": "Rodapé da página",
      "aparencia": "Símbolo discreto no rodapé",
      "icone": "star",
      "pontos_descoberta": 10,
      "pontos_bonus": 10,
      "pilula_titulo": "Dois triângulos juntos",
      "pilula_texto": "Uma diagonal divide qualquer quadrilátero em 2 triângulos: 2 × 180° = 360°.",
      "desafio": {
        "pergunta": "Se três ângulos de um quadrilátero medem 90°, 90° e 110°, quanto mede o quarto?",
        "opcoes": [
          "70°",
          "80°",
          "90°"
        ],
        "correta": 0,
        "explicacao": "360° − 290° = 70°."
      }
    },
    {
      "id": "ee7-l6-final",
      "titulo": "Mestre do 7º Ano!",
      "classe": "gatilho",
      "pagina": "7ano/livro-6/geo-mod-30.html",
      "local": "Página do módulo — digitar \"infinito\"",
      "aparencia": "Invisível (digitar \"infinito\")",
      "icone": "spark",
      "gatilho_secreto": {
        "tipo": "codigo",
        "codigo": "infinito"
      },
      "pontos_descoberta": 15,
      "pontos_bonus": 10,
      "pilula_titulo": "Você chegou ao final da jornada!",
      "pilula_texto": "A Coleção Infinito 2027 conecta Números, Álgebra, Grandezas, Geometria e Estatística em uma única trilha.",
      "desafio": {
        "pergunta": "Qual é a soma dos ângulos internos de um pentágono?",
        "opcoes": [
          "540°",
          "360°",
          "720°"
        ],
        "correta": 0,
        "explicacao": "(5 − 2) · 180° = 3 · 180° = 540°."
      }
    }
  ]
};
