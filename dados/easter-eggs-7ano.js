window.CMAT_EASTER_EGGS = {
  "versao": "1.0-7ano-L1-L3",
  "serie": "7º Ano",
  "totais": {
    "total": 12,
    "laboratorio": 4,
    "visual_mescla": 6,
    "gatilho": 2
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
    }
  ]
};
