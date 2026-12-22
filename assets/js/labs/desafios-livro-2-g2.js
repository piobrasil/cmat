/* CMAT — Desafios Livro 2 • Grupo 2 (9 Labs × 27q = 243q) */
(function(){
'use strict';
var CONFIGS = {
  "l2-painel-reais": {
    "idAtividade": "lab-mod-19-numeros-reais",
    "titulo": "Desafio: Números Reais",
    "tituloTop5": "Desafio Números Reais (Mód. 19)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Qual dos números abaixo é <strong>irracional</strong>?",
          "opcoes": [
            "√2",
            "√9",
            "0,5",
            "−7"
          ],
          "correta": 0,
          "explicacao": "√2 ≈ 1,4142… é infinita e não periódica."
        },
        {
          "enunciado": "A dízima periódica <strong>0,333…</strong> pertence a qual conjunto?",
          "opcoes": [
            "ℚ (Racionais)",
            "𝕀 (Irracionais)",
            "ℕ (Naturais)",
            "Apenas ℤ"
          ],
          "correta": 0,
          "explicacao": "0,333… = 1/3 ∈ ℚ."
        },
        {
          "enunciado": "Todo número natural pertence também a:",
          "opcoes": [
            "ℤ, ℚ e ℝ",
            "Apenas ℕ e 𝕀",
            "𝕀 e ℝ",
            "Apenas ℝ − ℚ"
          ],
          "correta": 0,
          "explicacao": "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ."
        },
        {
          "enunciado": "Qual é o número irracional ligado ao perímetro do círculo?",
          "opcoes": [
            "π",
            "3,14",
            "22/7",
            "√4"
          ],
          "correta": 0,
          "explicacao": "π ≈ 3,14159… é irracional."
        },
        {
          "enunciado": "Qual é a interseção entre <strong>ℚ</strong> e <strong>𝕀</strong>?",
          "opcoes": [
            "∅ (vazio)",
            "{0}",
            "ℝ",
            "{1}"
          ],
          "correta": 0,
          "explicacao": "Nenhum número é racional e irracional ao mesmo tempo."
        },
        {
          "enunciado": "O número <strong>−12</strong> é classificado como:",
          "opcoes": [
            "Inteiro, racional e real",
            "Natural",
            "Irracional",
            "Apenas natural"
          ],
          "correta": 0,
          "explicacao": "−12 ∈ ℤ ⊂ ℚ ⊂ ℝ."
        },
        {
          "enunciado": "A união <strong>ℚ ∪ 𝕀</strong> forma o conjunto:",
          "opcoes": [
            "ℝ (Reais)",
            "ℤ",
            "ℕ",
            "ℚ*"
          ],
          "correta": 0,
          "explicacao": "Reais = Racionais ∪ Irracionais."
        },
        {
          "enunciado": "Entre quais inteiros consecutivos está <strong>√5</strong>?",
          "opcoes": [
            "2 e 3",
            "1 e 2",
            "3 e 4",
            "4 e 5"
          ],
          "correta": 0,
          "explicacao": "4 < 5 < 9 ⇒ 2 < √5 < 3."
        },
        {
          "enunciado": "Qual número representa exatamente <strong>√16</strong>?",
          "opcoes": [
            "4 (racional)",
            "4 (irracional)",
            "8",
            "±2"
          ],
          "correta": 0,
          "explicacao": "√16 = 4 ∈ ℕ."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Entre quais inteiros consecutivos fica <strong>√50</strong>?",
          "opcoes": [
            "7 e 8",
            "6 e 7",
            "8 e 9",
            "5 e 6"
          ],
          "correta": 0,
          "explicacao": "49 < 50 < 64."
        },
        {
          "enunciado": "Qual é a fração geratriz de <strong>0,777…</strong>?",
          "opcoes": [
            "7/9",
            "7/10",
            "7/99",
            "7/90"
          ],
          "correta": 0,
          "explicacao": "Período de 1 algarismo ⇒ /9."
        },
        {
          "enunciado": "Qual é a fração geratriz de <strong>0,121212…</strong>?",
          "opcoes": [
            "4/33",
            "12/100",
            "12/9",
            "1/8"
          ],
          "correta": 0,
          "explicacao": "12/99 = 4/33."
        },
        {
          "enunciado": "Na Espiral de Teodoro, após √2 e √3, a próxima hipotenusa é:",
          "opcoes": [
            "√4 = 2",
            "√5",
            "√6",
            "3"
          ],
          "correta": 0,
          "explicacao": "√((√3)²+1²) = √4 = 2."
        },
        {
          "enunciado": "Qual afirmação é <strong>falsa</strong>?",
          "opcoes": [
            "√2 + √3 = √5",
            "π > 3,14",
            "ℕ ⊂ ℝ",
            "0 ∈ ℚ"
          ],
          "correta": 0,
          "explicacao": "√2+√3 ≈ 3,15 ≠ √5 ≈ 2,24."
        },
        {
          "enunciado": "O produto de dois irracionais distintos é:",
          "opcoes": [
            "Às vezes racional, às vezes irracional",
            "Sempre irracional",
            "Sempre racional",
            "Sempre inteiro"
          ],
          "correta": 0,
          "explicacao": "Ex.: √2·√8 = 4."
        },
        {
          "enunciado": "Qual é o valor aproximado de <strong>√10</strong> (1 casa decimal)?",
          "opcoes": [
            "3,2",
            "3,5",
            "2,9",
            "4,1"
          ],
          "correta": 0,
          "explicacao": "√10 ≈ 3,16 ≈ 3,2."
        },
        {
          "enunciado": "Ordene: <strong>√2, 1,4 e 1,5</strong>:",
          "opcoes": [
            "1,4 < √2 < 1,5",
            "√2 < 1,4 < 1,5",
            "1,4 < 1,5 < √2",
            "1,5 < √2 < 1,4"
          ],
          "correta": 0,
          "explicacao": "√2 ≈ 1,4142."
        },
        {
          "enunciado": "O decimal <strong>0,1010010001…</strong> é:",
          "opcoes": [
            "Irracional",
            "Racional exato",
            "Dízima periódica",
            "Inteiro"
          ],
          "correta": 0,
          "explicacao": "Não tem período fixo."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Quanto vale <strong>√2 · √18</strong>?",
          "opcoes": [
            "6 (racional)",
            "√20",
            "36",
            "3√2"
          ],
          "correta": 0,
          "explicacao": "√36 = 6."
        },
        {
          "enunciado": "Entre <strong>2√3</strong> e <strong>3√2</strong>, qual é maior?",
          "opcoes": [
            "3√2 (√18 > √12)",
            "2√3",
            "São iguais",
            "Indeterminado"
          ],
          "correta": 0,
          "explicacao": "18 > 12."
        },
        {
          "enunciado": "Qual número está exatamente entre 1/3 e 1/2?",
          "opcoes": [
            "5/12",
            "1/4",
            "2/5",
            "3/4"
          ],
          "correta": 0,
          "explicacao": "(1/3+1/2)/2 = 5/12."
        },
        {
          "enunciado": "A soma de um racional com um irracional é sempre:",
          "opcoes": [
            "Irracional",
            "Racional",
            "Inteira",
            "Zero"
          ],
          "correta": 0,
          "explicacao": "Propriedade de fechamento."
        },
        {
          "enunciado": "Em ℝ, <strong>0,999…</strong> equivale a:",
          "opcoes": [
            "1 exatamente",
            "< 1",
            "Irracional",
            "0,9"
          ],
          "correta": 0,
          "explicacao": "9/9 = 1."
        },
        {
          "enunciado": "A diagonal de um retângulo de lados <strong>1 e 2</strong> mede:",
          "opcoes": [
            "√5 (irracional)",
            "3",
            "√3",
            "2,5"
          ],
          "correta": 0,
          "explicacao": "√(1+4) = √5."
        },
        {
          "enunciado": "Qual conjunto tem apenas racionais não inteiros?",
          "opcoes": [
            "{1/2, 0,333…, −3/4}",
            "{√2, 1/2}",
            "{−2, 0, 5}",
            "{π, √3}"
          ],
          "correta": 0,
          "explicacao": "Todos são frações não inteiras."
        },
        {
          "enunciado": "Se x² = 20 em ℝ, então x pertence a:",
          "opcoes": [
            "𝕀",
            "ℕ",
            "ℤ",
            "ℚ"
          ],
          "correta": 0,
          "explicacao": "x = ±2√5 ∈ 𝕀."
        },
        {
          "enunciado": "Na reta real, √13 está entre:",
          "opcoes": [
            "3 e 4",
            "2 e 3",
            "4 e 5",
            "1 e 2"
          ],
          "correta": 0,
          "explicacao": "9 < 13 < 16."
        }
      ]
    }
  },
  "l2-painel-pot": {
    "idAtividade": "lab-mod-20-21-potenciacao",
    "titulo": "Desafio: Potenciação e Propriedades",
    "tituloTop5": "Desafio Potenciação (Mód. 20–21)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Simplifique <strong>2³ · 2⁵</strong>:",
          "opcoes": [
            "2⁸",
            "2¹⁵",
            "4⁸",
            "2²"
          ],
          "correta": 0,
          "explicacao": "Soma os expoentes."
        },
        {
          "enunciado": "Simplifique <strong>5⁷ ÷ 5⁴</strong>:",
          "opcoes": [
            "5³",
            "5¹¹",
            "1³",
            "5²⁸"
          ],
          "correta": 0,
          "explicacao": "Subtrai os expoentes."
        },
        {
          "enunciado": "Simplifique <strong>(3²)⁴</strong>:",
          "opcoes": [
            "3⁸",
            "3⁶",
            "9⁶",
            "3¹⁶"
          ],
          "correta": 0,
          "explicacao": "Multiplica os expoentes."
        },
        {
          "enunciado": "Qual é o valor de <strong>7⁰</strong>?",
          "opcoes": [
            "1",
            "0",
            "7",
            "−1"
          ],
          "correta": 0,
          "explicacao": "a⁰ = 1 para a ≠ 0."
        },
        {
          "enunciado": "Qual é o valor de <strong>2⁻³</strong>?",
          "opcoes": [
            "1/8",
            "−8",
            "−6",
            "1/6"
          ],
          "correta": 0,
          "explicacao": "1/2³ = 1/8."
        },
        {
          "enunciado": "Qual é o valor de <strong>(−3)²</strong>?",
          "opcoes": [
            "+9",
            "−9",
            "+6",
            "−6"
          ],
          "correta": 0,
          "explicacao": "(−3)(−3) = +9."
        },
        {
          "enunciado": "Qual é o valor de <strong>−3²</strong>?",
          "opcoes": [
            "−9",
            "+9",
            "−6",
            "+6"
          ],
          "correta": 0,
          "explicacao": "−(3²) = −9."
        },
        {
          "enunciado": "Qual é o valor de <strong>(−2)³</strong>?",
          "opcoes": [
            "−8",
            "+8",
            "−6",
            "+6"
          ],
          "correta": 0,
          "explicacao": "Base negativa, expoente ímpar."
        },
        {
          "enunciado": "Qual é o valor de <strong>(2/5)⁻¹</strong>?",
          "opcoes": [
            "5/2",
            "−2/5",
            "2/5",
            "−5/2"
          ],
          "correta": 0,
          "explicacao": "Inverte a fração."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Simplifique <strong>(2⁵ · 2⁻²) / 2⁴</strong>:",
          "opcoes": [
            "1/2",
            "2",
            "2³",
            "1"
          ],
          "correta": 0,
          "explicacao": "2⁻¹ = 1/2."
        },
        {
          "enunciado": "Escreva <strong>8⁴</strong> na base 2:",
          "opcoes": [
            "2¹²",
            "2⁷",
            "2⁸",
            "2¹⁶"
          ],
          "correta": 0,
          "explicacao": "(2³)⁴ = 2¹²."
        },
        {
          "enunciado": "Quanto vale <strong>(1/3)⁻²</strong>?",
          "opcoes": [
            "9",
            "−9",
            "1/9",
            "6"
          ],
          "correta": 0,
          "explicacao": "3² = 9."
        },
        {
          "enunciado": "Compare <strong>(2³)²</strong> e <strong>2^(3²)</strong>:",
          "opcoes": [
            "64 e 512",
            "64 e 64",
            "512 e 64",
            "32 e 64"
          ],
          "correta": 0,
          "explicacao": "2⁶ = 64 e 2⁹ = 512."
        },
        {
          "enunciado": "Quanto vale <strong>10³ · 10⁻⁵</strong>?",
          "opcoes": [
            "0,01",
            "10²",
            "10⁻⁸",
            "0,1"
          ],
          "correta": 0,
          "explicacao": "10⁻² = 0,01."
        },
        {
          "enunciado": "Calcule <strong>2⁴ + 2⁴</strong>:",
          "opcoes": [
            "2⁵ (32)",
            "2⁸",
            "4⁴",
            "16"
          ],
          "correta": 0,
          "explicacao": "2·2⁴ = 2⁵."
        },
        {
          "enunciado": "Se <strong>3ˣ = 81</strong>, x vale:",
          "opcoes": [
            "4",
            "3",
            "5",
            "27"
          ],
          "correta": 0,
          "explicacao": "3⁴ = 81."
        },
        {
          "enunciado": "Qual é a metade de <strong>2¹⁰</strong>?",
          "opcoes": [
            "2⁹",
            "1¹⁰",
            "2⁵",
            "1⁵"
          ],
          "correta": 0,
          "explicacao": "2¹⁰/2 = 2⁹."
        },
        {
          "enunciado": "Escreva <strong>0,001</strong> como potência de 10:",
          "opcoes": [
            "10⁻³",
            "10⁻²",
            "10⁻⁴",
            "10³"
          ],
          "correta": 0,
          "explicacao": "3 casas decimais."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Simplifique <strong>(4³ · 8²) / 16²</strong>:",
          "opcoes": [
            "16",
            "4",
            "64",
            "256"
          ],
          "correta": 0,
          "explicacao": "2¹² / 2⁸ = 2⁴ = 16."
        },
        {
          "enunciado": "Quanto vale <strong>(−1)²⁰²⁶ + (−1)²⁰²⁷</strong>?",
          "opcoes": [
            "0",
            "2",
            "−2",
            "1"
          ],
          "correta": 0,
          "explicacao": "1 + (−1) = 0."
        },
        {
          "enunciado": "Se <strong>2ˣ = 5</strong>, quanto vale <strong>2ˣ⁺³</strong>?",
          "opcoes": [
            "40",
            "15",
            "8",
            "125"
          ],
          "correta": 0,
          "explicacao": "5 · 8 = 40."
        },
        {
          "enunciado": "Resolva <strong>9ˣ = 27</strong>:",
          "opcoes": [
            "3/2",
            "3",
            "2/3",
            "2"
          ],
          "correta": 0,
          "explicacao": "2x = 3."
        },
        {
          "enunciado": "Calcule <strong>(2⁻¹ + 3⁻¹)⁻¹</strong>:",
          "opcoes": [
            "6/5",
            "5/6",
            "5",
            "6"
          ],
          "correta": 0,
          "explicacao": "(5/6)⁻¹ = 6/5."
        },
        {
          "enunciado": "Qual é maior: <strong>2³⁰⁰</strong> ou <strong>3²⁰⁰</strong>?",
          "opcoes": [
            "3²⁰⁰",
            "2³⁰⁰",
            "São iguais",
            "Indeterminado"
          ],
          "correta": 0,
          "explicacao": "9¹⁰⁰ > 8¹⁰⁰."
        },
        {
          "enunciado": "Simplifique <strong>(10⁻³)² · 10⁸</strong>:",
          "opcoes": [
            "100",
            "10¹⁴",
            "10",
            "0,01"
          ],
          "correta": 0,
          "explicacao": "10² = 100."
        },
        {
          "enunciado": "Quantos algarismos tem <strong>2¹⁰ · 5⁸</strong>?",
          "opcoes": [
            "9",
            "8",
            "10",
            "18"
          ],
          "correta": 0,
          "explicacao": "4 · 10⁸."
        },
        {
          "enunciado": "Se a = 2⁻¹ e b = 2⁻², quanto vale a/b?",
          "opcoes": [
            "2",
            "1/2",
            "4",
            "1/8"
          ],
          "correta": 0,
          "explicacao": "2⁻¹⁺² = 2."
        }
      ]
    }
  },
  "l2-painel-prad": {
    "idAtividade": "lab-mod-25-26-propriedades-radiciacao",
    "titulo": "Desafio: Propriedades da Radiciação",
    "tituloTop5": "Desafio Prop. Radiciação (Mód. 25–26)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Quanto vale <strong>√(4 · 9)</strong>?",
          "opcoes": [
            "6",
            "13",
            "36",
            "5"
          ],
          "correta": 0,
          "explicacao": "2·3 = 6."
        },
        {
          "enunciado": "Quanto vale <strong>√(16 / 25)</strong>?",
          "opcoes": [
            "4/5",
            "16/5",
            "4/25",
            "9/5"
          ],
          "correta": 0,
          "explicacao": "√16/√25."
        },
        {
          "enunciado": "Escreva <strong>√a</strong> como potência:",
          "opcoes": [
            "a^(1/2)",
            "a²",
            "a⁻²",
            "a^(2/1)"
          ],
          "correta": 0,
          "explicacao": "Expoente fracionário."
        },
        {
          "enunciado": "Qual equivale a <strong>∛(a²)</strong>?",
          "opcoes": [
            "a^(2/3)",
            "a^(3/2)",
            "a⁶",
            "a⁻¹"
          ],
          "correta": 0,
          "explicacao": "Índice no denominador."
        },
        {
          "enunciado": "Qual igualdade é verdadeira (a,b ≥ 0)?",
          "opcoes": [
            "√(a·b) = √a · √b",
            "√(a+b) = √a + √b",
            "√(a−b) = √a − √b",
            "√(a²) = a para todo a"
          ],
          "correta": 0,
          "explicacao": "Raiz distribui sobre × e ÷."
        },
        {
          "enunciado": "Simplifique <strong>√(√16)</strong>:",
          "opcoes": [
            "2",
            "4",
            "8",
            "1"
          ],
          "correta": 0,
          "explicacao": "⁴√16 = 2."
        },
        {
          "enunciado": "Quanto vale <strong>(√7)²</strong>?",
          "opcoes": [
            "7",
            "49",
            "14",
            "√7"
          ],
          "correta": 0,
          "explicacao": "Expoente e índice se anulam."
        },
        {
          "enunciado": "Quanto vale <strong>∛(27 · 8)</strong>?",
          "opcoes": [
            "6",
            "12",
            "18",
            "35"
          ],
          "correta": 0,
          "explicacao": "3·2 = 6."
        },
        {
          "enunciado": "Quanto vale <strong>√(9 + 16)</strong>?",
          "opcoes": [
            "5",
            "7",
            "25",
            "12"
          ],
          "correta": 0,
          "explicacao": "√25 = 5."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Calcule <strong>8^(2/3)</strong>:",
          "opcoes": [
            "4",
            "2",
            "16",
            "6"
          ],
          "correta": 0,
          "explicacao": "(∛8)² = 4."
        },
        {
          "enunciado": "Calcule <strong>16^(3/4)</strong>:",
          "opcoes": [
            "8",
            "4",
            "12",
            "64"
          ],
          "correta": 0,
          "explicacao": "2³ = 8."
        },
        {
          "enunciado": "Simplifique <strong>√(a⁶b⁴)</strong> (a,b ≥ 0):",
          "opcoes": [
            "a³b²",
            "a⁴b²",
            "a³b³",
            "a⁶b⁴"
          ],
          "correta": 0,
          "explicacao": "Divide expoentes por 2."
        },
        {
          "enunciado": "Simplifique <strong>⁶√(x⁴)</strong> (x ≥ 0):",
          "opcoes": [
            "∛(x²)",
            "x²",
            "√x",
            "x^(3/2)"
          ],
          "correta": 0,
          "explicacao": "4/6 = 2/3."
        },
        {
          "enunciado": "Quanto vale <strong>∛(√64)</strong>?",
          "opcoes": [
            "2",
            "4",
            "8",
            "16"
          ],
          "correta": 0,
          "explicacao": "⁶√64 = 2."
        },
        {
          "enunciado": "Para qualquer real x, <strong>√(x²)</strong> vale:",
          "opcoes": [
            "|x|",
            "x",
            "−x",
            "x²"
          ],
          "correta": 0,
          "explicacao": "Sempre não negativo."
        },
        {
          "enunciado": "Quanto vale <strong>25^(−1/2)</strong>?",
          "opcoes": [
            "1/5",
            "−5",
            "5",
            "−1/5"
          ],
          "correta": 0,
          "explicacao": "1/√25 = 1/5."
        },
        {
          "enunciado": "Simplifique <strong>(√2)⁶</strong>:",
          "opcoes": [
            "8",
            "4",
            "16",
            "64"
          ],
          "correta": 0,
          "explicacao": "2³ = 8."
        },
        {
          "enunciado": "Quanto vale <strong>(3^(1/2))⁴</strong>?",
          "opcoes": [
            "9",
            "3",
            "27",
            "81"
          ],
          "correta": 0,
          "explicacao": "3² = 9."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Calcule <strong>(27/8)^(−2/3)</strong>:",
          "opcoes": [
            "4/9",
            "9/4",
            "−4/9",
            "2/3"
          ],
          "correta": 0,
          "explicacao": "(2/3)² = 4/9."
        },
        {
          "enunciado": "Simplifique <strong>√(2·√4)</strong>:",
          "opcoes": [
            "2",
            "√2",
            "2√2",
            "4"
          ],
          "correta": 0,
          "explicacao": "√4 = 2."
        },
        {
          "enunciado": "Calcule <strong>16^(0,25) + 81^(0,25)</strong>:",
          "opcoes": [
            "5",
            "7",
            "6",
            "4"
          ],
          "correta": 0,
          "explicacao": "2 + 3 = 5."
        },
        {
          "enunciado": "Escreva <strong>√(a·√a)</strong> (a > 0) como potência:",
          "opcoes": [
            "a^(3/4)",
            "a^(1/4)",
            "a^(3/2)",
            "a^(2/3)"
          ],
          "correta": 0,
          "explicacao": "(3/2)/2 = 3/4."
        },
        {
          "enunciado": "Simplifique <strong>(⁴√5)⁸</strong>:",
          "opcoes": [
            "25",
            "5",
            "125",
            "625"
          ],
          "correta": 0,
          "explicacao": "5² = 25."
        },
        {
          "enunciado": "No índice 4, <strong>⁴√2 e √3</strong> viram:",
          "opcoes": [
            "⁴√2 e ⁴√9",
            "⁴√2 e ⁴√3",
            "⁴√4 e ⁴√9",
            "⁴√2 e ⁴√6"
          ],
          "correta": 0,
          "explicacao": "√3 = ⁴√9."
        },
        {
          "enunciado": "Calcule <strong>√((−5)²) + ∛(−8)</strong>:",
          "opcoes": [
            "3",
            "−7",
            "7",
            "−3"
          ],
          "correta": 0,
          "explicacao": "5 − 2 = 3."
        },
        {
          "enunciado": "Resolva <strong>x^(1/3) = 4</strong>:",
          "opcoes": [
            "64",
            "12",
            "16",
            "4"
          ],
          "correta": 0,
          "explicacao": "4³ = 64."
        },
        {
          "enunciado": "Calcule <strong>100^(0,5) − 32^(0,2)</strong>:",
          "opcoes": [
            "8",
            "10",
            "6",
            "12"
          ],
          "correta": 0,
          "explicacao": "10 − 2 = 8."
        }
      ]
    }
  },
  "l2-painel-srad": {
    "idAtividade": "lab-mod-27-simplificacao-radicais",
    "titulo": "Desafio: Simplificação de Radicais",
    "tituloTop5": "Desafio Simplificação (Mód. 27)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Simplifique <strong>√12</strong>:",
          "opcoes": [
            "2√3",
            "3√2",
            "4√3",
            "6"
          ],
          "correta": 0,
          "explicacao": "√(4·3)."
        },
        {
          "enunciado": "Simplifique <strong>√18</strong>:",
          "opcoes": [
            "3√2",
            "2√3",
            "9√2",
            "6"
          ],
          "correta": 0,
          "explicacao": "√(9·2)."
        },
        {
          "enunciado": "Simplifique <strong>√20</strong>:",
          "opcoes": [
            "2√5",
            "5√2",
            "4√5",
            "10"
          ],
          "correta": 0,
          "explicacao": "√(4·5)."
        },
        {
          "enunciado": "Simplifique <strong>√50</strong>:",
          "opcoes": [
            "5√2",
            "2√5",
            "10√2",
            "25"
          ],
          "correta": 0,
          "explicacao": "√(25·2)."
        },
        {
          "enunciado": "Simplifique <strong>√72</strong>:",
          "opcoes": [
            "6√2",
            "2√6",
            "8√2",
            "4√3"
          ],
          "correta": 0,
          "explicacao": "√(36·2)."
        },
        {
          "enunciado": "Simplifique <strong>√32</strong>:",
          "opcoes": [
            "4√2",
            "2√8",
            "8√2",
            "2√4"
          ],
          "correta": 0,
          "explicacao": "√(16·2)."
        },
        {
          "enunciado": "Simplifique <strong>√45</strong>:",
          "opcoes": [
            "3√5",
            "5√3",
            "9√5",
            "15"
          ],
          "correta": 0,
          "explicacao": "√(9·5)."
        },
        {
          "enunciado": "Simplifique <strong>√75</strong>:",
          "opcoes": [
            "5√3",
            "3√5",
            "25√3",
            "15"
          ],
          "correta": 0,
          "explicacao": "√(25·3)."
        },
        {
          "enunciado": "Simplifique <strong>√98</strong>:",
          "opcoes": [
            "7√2",
            "2√7",
            "14",
            "49√2"
          ],
          "correta": 0,
          "explicacao": "√(49·2)."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Simplifique <strong>√200</strong>:",
          "opcoes": [
            "10√2",
            "20√2",
            "5√8",
            "100√2"
          ],
          "correta": 0,
          "explicacao": "√(100·2)."
        },
        {
          "enunciado": "Simplifique <strong>√128</strong>:",
          "opcoes": [
            "8√2",
            "4√8",
            "16√2",
            "6√2"
          ],
          "correta": 0,
          "explicacao": "√(64·2)."
        },
        {
          "enunciado": "Simplifique <strong>√108</strong>:",
          "opcoes": [
            "6√3",
            "3√12",
            "9√3",
            "4√7"
          ],
          "correta": 0,
          "explicacao": "√(36·3)."
        },
        {
          "enunciado": "Simplifique <strong>∛16</strong>:",
          "opcoes": [
            "2∛2",
            "4∛2",
            "2√2",
            "8"
          ],
          "correta": 0,
          "explicacao": "∛(8·2)."
        },
        {
          "enunciado": "Simplifique <strong>∛54</strong>:",
          "opcoes": [
            "3∛2",
            "2∛3",
            "9∛2",
            "6"
          ],
          "correta": 0,
          "explicacao": "∛(27·2)."
        },
        {
          "enunciado": "Introduza na raiz: <strong>3√5</strong>:",
          "opcoes": [
            "√45",
            "√15",
            "√75",
            "√30"
          ],
          "correta": 0,
          "explicacao": "√(9·5)."
        },
        {
          "enunciado": "Introduza na raiz: <strong>5√2</strong>:",
          "opcoes": [
            "√50",
            "√10",
            "√20",
            "√25"
          ],
          "correta": 0,
          "explicacao": "√(25·2)."
        },
        {
          "enunciado": "Simplifique <strong>√300</strong>:",
          "opcoes": [
            "10√3",
            "30√3",
            "100√3",
            "5√12"
          ],
          "correta": 0,
          "explicacao": "√(100·3)."
        },
        {
          "enunciado": "Simplifique <strong>3√12</strong>:",
          "opcoes": [
            "6√3",
            "5√3",
            "12√3",
            "3√6"
          ],
          "correta": 0,
          "explicacao": "3·2√3 = 6√3."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Simplifique <strong>√(72 · 50)</strong>:",
          "opcoes": [
            "60",
            "360",
            "30√2",
            "120"
          ],
          "correta": 0,
          "explicacao": "6√2·5√2 = 60."
        },
        {
          "enunciado": "Simplifique <strong>√(2⁷)</strong>:",
          "opcoes": [
            "8√2",
            "4√2",
            "16√2",
            "2⁶"
          ],
          "correta": 0,
          "explicacao": "√(2⁶·2)."
        },
        {
          "enunciado": "Simplifique <strong>⁴√48</strong>:",
          "opcoes": [
            "2⁴√3",
            "4⁴√3",
            "2√3",
            "3⁴√2"
          ],
          "correta": 0,
          "explicacao": "⁴√(16·3)."
        },
        {
          "enunciado": "Simplifique <strong>√(18x³)</strong> (x ≥ 0):",
          "opcoes": [
            "3x√(2x)",
            "9x√2",
            "3x²√2",
            "6x√x"
          ],
          "correta": 0,
          "explicacao": "√(9x²·2x)."
        },
        {
          "enunciado": "Simplifique <strong>∛250</strong>:",
          "opcoes": [
            "5∛2",
            "2∛5",
            "10∛2",
            "5√10"
          ],
          "correta": 0,
          "explicacao": "∛(125·2)."
        },
        {
          "enunciado": "Compare <strong>4√3</strong> e <strong>3√5</strong>:",
          "opcoes": [
            "4√3 > 3√5",
            "3√5 > 4√3",
            "Iguais",
            "Indeterminado"
          ],
          "correta": 0,
          "explicacao": "√48 > √45."
        },
        {
          "enunciado": "Simplifique <strong>√(a⁵b⁷)</strong> (a,b ≥ 0):",
          "opcoes": [
            "a²b³√(ab)",
            "a³b⁴√(ab)",
            "a²b²√(ab)",
            "ab√(ab)"
          ],
          "correta": 0,
          "explicacao": "Divide expoentes pares."
        },
        {
          "enunciado": "Qual é a metade de <strong>√72</strong>?",
          "opcoes": [
            "3√2",
            "√36",
            "6",
            "3√3"
          ],
          "correta": 0,
          "explicacao": "6√2/2 = 3√2."
        },
        {
          "enunciado": "Simplifique <strong>√(125/36)</strong>:",
          "opcoes": [
            "5√5 / 6",
            "25/6",
            "5/6",
            "5√5 / 36"
          ],
          "correta": 0,
          "explicacao": "√125/√36."
        }
      ]
    }
  },
  "l2-painel-apl": {
    "idAtividade": "lab-mod-28-29-aplicando-conhecimentos",
    "titulo": "Desafio: Aplicações com Potências e Radicais",
    "tituloTop5": "Desafio Aplicações L2 (Mód. 28–29)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Diagonal de um quadrado de lado <strong>5 cm</strong>:",
          "opcoes": [
            "5√2 cm",
            "10 cm",
            "5√3 cm",
            "25 cm"
          ],
          "correta": 0,
          "explicacao": "d = ℓ√2."
        },
        {
          "enunciado": "Perímetro de um quadrado de área <strong>64 cm²</strong>:",
          "opcoes": [
            "32 cm",
            "16 cm",
            "8 cm",
            "64 cm"
          ],
          "correta": 0,
          "explicacao": "ℓ = 8 ⇒ P = 32."
        },
        {
          "enunciado": "Escreva <strong>45.000</strong> em notação científica:",
          "opcoes": [
            "4,5 × 10⁴",
            "45 × 10³",
            "0,45 × 10⁵",
            "4,5 × 10³"
          ],
          "correta": 0,
          "explicacao": "4 casas."
        },
        {
          "enunciado": "Escreva <strong>0,0006</strong> em notação científica:",
          "opcoes": [
            "6 × 10⁻⁴",
            "6 × 10⁻³",
            "0,6 × 10⁻³",
            "6 × 10⁴"
          ],
          "correta": 0,
          "explicacao": "4 casas."
        },
        {
          "enunciado": "Lado de um quadrado de área <strong>144 m²</strong>:",
          "opcoes": [
            "12 m",
            "14 m",
            "72 m",
            "16 m"
          ],
          "correta": 0,
          "explicacao": "√144 = 12."
        },
        {
          "enunciado": "Aresta de um cubo de volume <strong>125 cm³</strong>:",
          "opcoes": [
            "5 cm",
            "25 cm",
            "15 cm",
            "10 cm"
          ],
          "correta": 0,
          "explicacao": "∛125 = 5."
        },
        {
          "enunciado": "Calcule <strong>2×10³ + 5×10³</strong>:",
          "opcoes": [
            "7×10³",
            "7×10⁶",
            "10×10³",
            "70×10³"
          ],
          "correta": 0,
          "explicacao": "Soma mantissas."
        },
        {
          "enunciado": "Área de um quadrado de lado <strong>10√2 m</strong>:",
          "opcoes": [
            "200 m²",
            "100 m²",
            "400 m²",
            "20√2 m²"
          ],
          "correta": 0,
          "explicacao": "(10√2)² = 200."
        },
        {
          "enunciado": "Ordem de grandeza de <strong>2 × 10⁵</strong>:",
          "opcoes": [
            "10⁵",
            "10⁶",
            "10⁴",
            "10²"
          ],
          "correta": 0,
          "explicacao": "2 < √10."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Área de um quadrado de diagonal <strong>8√2 cm</strong>:",
          "opcoes": [
            "64 cm²",
            "128 cm²",
            "32 cm²",
            "16 cm²"
          ],
          "correta": 0,
          "explicacao": "ℓ = 8 ⇒ A = 64."
        },
        {
          "enunciado": "Calcule <strong>(3×10⁴)·(4×10⁵)</strong>:",
          "opcoes": [
            "1,2×10¹⁰",
            "12×10⁹",
            "1,2×10⁹",
            "7×10⁹"
          ],
          "correta": 0,
          "explicacao": "12×10⁹ = 1,2×10¹⁰."
        },
        {
          "enunciado": "Calcule <strong>(8×10⁶) ÷ (2×10⁻²)</strong>:",
          "opcoes": [
            "4×10⁸",
            "4×10⁴",
            "16×10⁴",
            "4×10⁻⁸"
          ],
          "correta": 0,
          "explicacao": "6 − (−2) = 8."
        },
        {
          "enunciado": "Altura do triângulo equilátero de lado <strong>6 cm</strong>:",
          "opcoes": [
            "3√3 cm",
            "6√3 cm",
            "3√2 cm",
            "3 cm"
          ],
          "correta": 0,
          "explicacao": "6√3/2 = 3√3."
        },
        {
          "enunciado": "Área de uma face de um cubo de volume <strong>512 cm³</strong>:",
          "opcoes": [
            "64 cm²",
            "8 cm²",
            "384 cm²",
            "16 cm²"
          ],
          "correta": 0,
          "explicacao": "a = 8 ⇒ 8² = 64."
        },
        {
          "enunciado": "Lado de um quadrado de diagonal <strong>10 cm</strong>:",
          "opcoes": [
            "5√2 cm",
            "10√2 cm",
            "5 cm",
            "2,5√2 cm"
          ],
          "correta": 0,
          "explicacao": "10/√2 = 5√2."
        },
        {
          "enunciado": "A luz (3×10⁵ km/s) percorre em 100 s:",
          "opcoes": [
            "3×10⁷ km",
            "3×10⁶ km",
            "3×10⁸ km",
            "3×10⁵ km"
          ],
          "correta": 0,
          "explicacao": "3×10⁵·10²."
        },
        {
          "enunciado": "Perímetro de um quadrado de área <strong>50 cm²</strong>:",
          "opcoes": [
            "20√2 cm",
            "10√2 cm",
            "5√2 cm",
            "25 cm"
          ],
          "correta": 0,
          "explicacao": "4·5√2 = 20√2."
        },
        {
          "enunciado": "Quantas vezes <strong>10⁶</strong> é maior que <strong>10⁻²</strong>?",
          "opcoes": [
            "10⁸",
            "10⁴",
            "10⁻⁸",
            "10¹²"
          ],
          "correta": 0,
          "explicacao": "6−(−2)=8."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Diagonal espacial de um bloco <strong>2×3×6 cm</strong>:",
          "opcoes": [
            "7 cm",
            "11 cm",
            "6 cm",
            "5 cm"
          ],
          "correta": 0,
          "explicacao": "√(4+9+36) = √49 = 7."
        },
        {
          "enunciado": "Diagonal espacial de um cubo de aresta <strong>4 cm</strong>:",
          "opcoes": [
            "4√3 cm",
            "4√2 cm",
            "8 cm",
            "12 cm"
          ],
          "correta": 0,
          "explicacao": "a√3."
        },
        {
          "enunciado": "Área de um quadrado em função da diagonal d:",
          "opcoes": [
            "d²/2",
            "d²",
            "2d²",
            "d²/4"
          ],
          "correta": 0,
          "explicacao": "(d/√2)² = d²/2."
        },
        {
          "enunciado": "Se um átomo tem 2×10⁻²⁶ kg, em 1 kg há:",
          "opcoes": [
            "5×10²⁵ átomos",
            "2×10²⁶",
            "5×10²⁶",
            "2×10²⁵"
          ],
          "correta": 0,
          "explicacao": "1/(2×10⁻²⁶)."
        },
        {
          "enunciado": "Lado de um quadrado de área 36 cm²:",
          "opcoes": [
            "6 cm",
            "12 cm",
            "9 cm",
            "4 cm"
          ],
          "correta": 0,
          "explicacao": "√36 = 6."
        },
        {
          "enunciado": "Dobrando o raio de uma esfera, seu volume multiplica por:",
          "opcoes": [
            "8",
            "4",
            "2",
            "6"
          ],
          "correta": 0,
          "explicacao": "2³ = 8."
        },
        {
          "enunciado": "Calcule <strong>5×10⁴ − 2×10³</strong>:",
          "opcoes": [
            "4,8×10⁴",
            "3×10⁴",
            "3×10³",
            "4,8×10³"
          ],
          "correta": 0,
          "explicacao": "50.000 − 2.000."
        },
        {
          "enunciado": "Perímetro do triângulo de lados <strong>√12, √27, √48</strong>:",
          "opcoes": [
            "9√3",
            "√87",
            "6√3",
            "12√3"
          ],
          "correta": 0,
          "explicacao": "2+3+4 = 9√3."
        },
        {
          "enunciado": "Área do retângulo de lados <strong>√20 e √45</strong>:",
          "opcoes": [
            "30",
            "15",
            "√65",
            "6√5"
          ],
          "correta": 0,
          "explicacao": "2√5·3√5 = 30."
        }
      ]
    }
  },
  "l2-painel-arad": {
    "idAtividade": "lab-mod-30-31-adicao-subtracao-radicais",
    "titulo": "Desafio: Adição e Subtração de Radicais",
    "tituloTop5": "Desafio Soma/Sub. Radicais (Mód. 30–31)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Calcule <strong>3√2 + 5√2</strong>:",
          "opcoes": [
            "8√2",
            "8√4",
            "15√2",
            "8"
          ],
          "correta": 0,
          "explicacao": "Mantém √2."
        },
        {
          "enunciado": "Calcule <strong>7√5 − 2√5</strong>:",
          "opcoes": [
            "5√5",
            "5",
            "9√5",
            "14√5"
          ],
          "correta": 0,
          "explicacao": "7 − 2 = 5."
        },
        {
          "enunciado": "Calcule <strong>√3 + √3 + √3</strong>:",
          "opcoes": [
            "3√3",
            "3",
            "√9",
            "√27"
          ],
          "correta": 0,
          "explicacao": "3 cópias de √3."
        },
        {
          "enunciado": "Podemos somar <strong>√2 + √3</strong> em um só radical?",
          "opcoes": [
            "Não (não são semelhantes)",
            "Sim: √5",
            "Sim: 2√3",
            "Sim: √6"
          ],
          "correta": 0,
          "explicacao": "Radicandos diferentes."
        },
        {
          "enunciado": "Calcule <strong>10√7 − 12√7</strong>:",
          "opcoes": [
            "−2√7",
            "2√7",
            "−2",
            "22√7"
          ],
          "correta": 0,
          "explicacao": "10−12 = −2."
        },
        {
          "enunciado": "Calcule <strong>4∛2 + 3∛2</strong>:",
          "opcoes": [
            "7∛2",
            "7∛4",
            "12∛2",
            "7√2"
          ],
          "correta": 0,
          "explicacao": "Mesmo radical."
        },
        {
          "enunciado": "Simplifique <strong>2√5 + 3√2 + 4√5</strong>:",
          "opcoes": [
            "6√5 + 3√2",
            "9√12",
            "9√7",
            "6√5"
          ],
          "correta": 0,
          "explicacao": "Agrupa semelhantes."
        },
        {
          "enunciado": "Calcule <strong>√8 + √2</strong>:",
          "opcoes": [
            "3√2",
            "√10",
            "4√2",
            "2√2"
          ],
          "correta": 0,
          "explicacao": "2√2+√2."
        },
        {
          "enunciado": "Calcule <strong>√12 − √3</strong>:",
          "opcoes": [
            "√3",
            "3",
            "2√3",
            "3√3"
          ],
          "correta": 0,
          "explicacao": "2√3−√3."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Simplifique <strong>√18 + √50</strong>:",
          "opcoes": [
            "8√2",
            "√68",
            "15√2",
            "6√2"
          ],
          "correta": 0,
          "explicacao": "3√2+5√2."
        },
        {
          "enunciado": "Simplifique <strong>√75 − √27</strong>:",
          "opcoes": [
            "2√3",
            "√48",
            "8√3",
            "5√3"
          ],
          "correta": 0,
          "explicacao": "5√3−3√3."
        },
        {
          "enunciado": "Simplifique <strong>√20 + √45 − √5</strong>:",
          "opcoes": [
            "4√5",
            "5√5",
            "3√5",
            "6√5"
          ],
          "correta": 0,
          "explicacao": "2+3−1."
        },
        {
          "enunciado": "Simplifique <strong>2√8 + 3√18 − √50</strong>:",
          "opcoes": [
            "8√2",
            "10√2",
            "6√2",
            "12√2"
          ],
          "correta": 0,
          "explicacao": "4+9−5."
        },
        {
          "enunciado": "Simplifique <strong>√72 − √32</strong>:",
          "opcoes": [
            "2√2",
            "√40",
            "10√2",
            "4√2"
          ],
          "correta": 0,
          "explicacao": "6−4."
        },
        {
          "enunciado": "Simplifique <strong>√12 + √27 + √48</strong>:",
          "opcoes": [
            "9√3",
            "√87",
            "7√3",
            "10√3"
          ],
          "correta": 0,
          "explicacao": "2+3+4."
        },
        {
          "enunciado": "Simplifique <strong>∛16 + ∛54</strong>:",
          "opcoes": [
            "5∛2",
            "∛70",
            "6∛2",
            "5√2"
          ],
          "correta": 0,
          "explicacao": "2+3."
        },
        {
          "enunciado": "Simplifique <strong>√98 − √50 + √2</strong>:",
          "opcoes": [
            "3√2",
            "2√2",
            "4√2",
            "5√2"
          ],
          "correta": 0,
          "explicacao": "7−5+1."
        },
        {
          "enunciado": "Calcule <strong>(1/2)√5 + (3/2)√5</strong>:",
          "opcoes": [
            "2√5",
            "4√5",
            "√5",
            "3√5"
          ],
          "correta": 0,
          "explicacao": "Soma frações."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Perímetro de lados <strong>√80, √45, √20</strong>:",
          "opcoes": [
            "9√5",
            "√145",
            "7√5",
            "11√5"
          ],
          "correta": 0,
          "explicacao": "4+3+2."
        },
        {
          "enunciado": "Simplifique <strong>√200 + √72 − √98 − √8</strong>:",
          "opcoes": [
            "7√2",
            "9√2",
            "5√2",
            "11√2"
          ],
          "correta": 0,
          "explicacao": "10+6−7−2."
        },
        {
          "enunciado": "Se x = 2√3 + √5 e y = √3 − 2√5, x + y vale:",
          "opcoes": [
            "3√3 − √5",
            "3√3 + √5",
            "√3 − √5",
            "3√3 − 3√5"
          ],
          "correta": 0,
          "explicacao": "Soma termos."
        },
        {
          "enunciado": "No item anterior, x − y vale:",
          "opcoes": [
            "√3 + 3√5",
            "√3 − √5",
            "3√3 + 3√5",
            "√3 + √5"
          ],
          "correta": 0,
          "explicacao": "Subtrai termos."
        },
        {
          "enunciado": "Simplifique <strong>√108 − √75 + √27</strong>:",
          "opcoes": [
            "4√3",
            "6√3",
            "2√3",
            "8√3"
          ],
          "correta": 0,
          "explicacao": "6−5+3."
        },
        {
          "enunciado": "Simplifique <strong>∛250 − ∛16 + ∛54</strong>:",
          "opcoes": [
            "6∛2",
            "5∛2",
            "4∛2",
            "8∛2"
          ],
          "correta": 0,
          "explicacao": "5−2+3."
        },
        {
          "enunciado": "Perímetro do retângulo de lados <strong>√18 e √32</strong>:",
          "opcoes": [
            "14√2",
            "7√2",
            "24",
            "10√2"
          ],
          "correta": 0,
          "explicacao": "2(3+4)√2."
        },
        {
          "enunciado": "Simplifique <strong>√(4a) + √(9a) − √a</strong> (a ≥ 0):",
          "opcoes": [
            "4√a",
            "6√a",
            "12√a",
            "2√a"
          ],
          "correta": 0,
          "explicacao": "2+3−1."
        },
        {
          "enunciado": "Calcule <strong>√0,04 + √0,09 − √0,01</strong>:",
          "opcoes": [
            "0,4",
            "0,6",
            "0,12",
            "0,2"
          ],
          "correta": 0,
          "explicacao": "0,2+0,3−0,1."
        }
      ]
    }
  },
  "l2-painel-mrad": {
    "idAtividade": "lab-mod-32-33-mult-div-pot-radicais",
    "titulo": "Desafio: Mult., Divisão e Potência de Radicais",
    "tituloTop5": "Desafio Mult./Div. Radicais (Mód. 32–33)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Calcule <strong>√2 · √8</strong>:",
          "opcoes": [
            "4",
            "√10",
            "8",
            "2"
          ],
          "correta": 0,
          "explicacao": "√16 = 4."
        },
        {
          "enunciado": "Calcule <strong>√3 · √12</strong>:",
          "opcoes": [
            "6",
            "√15",
            "3",
            "12"
          ],
          "correta": 0,
          "explicacao": "√36 = 6."
        },
        {
          "enunciado": "Calcule <strong>√50 ÷ √2</strong>:",
          "opcoes": [
            "5",
            "25",
            "√48",
            "10"
          ],
          "correta": 0,
          "explicacao": "√25 = 5."
        },
        {
          "enunciado": "Calcule <strong>(2√3)·(3√5)</strong>:",
          "opcoes": [
            "6√15",
            "5√15",
            "6√8",
            "5√8"
          ],
          "correta": 0,
          "explicacao": "Fora×fora, dentro×dentro."
        },
        {
          "enunciado": "Calcule <strong>(√5)²</strong>:",
          "opcoes": [
            "5",
            "25",
            "√10",
            "10"
          ],
          "correta": 0,
          "explicacao": "Cancela raiz."
        },
        {
          "enunciado": "Calcule <strong>(2√3)²</strong>:",
          "opcoes": [
            "12",
            "6",
            "36",
            "4√3"
          ],
          "correta": 0,
          "explicacao": "4·3 = 12."
        },
        {
          "enunciado": "Calcule <strong>√18 ÷ √2</strong>:",
          "opcoes": [
            "3",
            "9",
            "4",
            "6"
          ],
          "correta": 0,
          "explicacao": "√9 = 3."
        },
        {
          "enunciado": "Calcule <strong>∛2 · ∛4</strong>:",
          "opcoes": [
            "2",
            "∛6",
            "8",
            "2∛2"
          ],
          "correta": 0,
          "explicacao": "∛8 = 2."
        },
        {
          "enunciado": "Calcule <strong>√5 · √5</strong>:",
          "opcoes": [
            "5",
            "√10",
            "25",
            "2√5"
          ],
          "correta": 0,
          "explicacao": "√25 = 5."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Calcule <strong>(3√2)³</strong>:",
          "opcoes": [
            "54√2",
            "27√2",
            "18√2",
            "9√2"
          ],
          "correta": 0,
          "explicacao": "27·2√2."
        },
        {
          "enunciado": "Calcule <strong>(10√15) ÷ (2√5)</strong>:",
          "opcoes": [
            "5√3",
            "8√3",
            "5√10",
            "20√3"
          ],
          "correta": 0,
          "explicacao": "5√3."
        },
        {
          "enunciado": "Calcule <strong>√2 · √3 · √6</strong>:",
          "opcoes": [
            "6",
            "√11",
            "12",
            "3√2"
          ],
          "correta": 0,
          "explicacao": "√36 = 6."
        },
        {
          "enunciado": "Multiplique <strong>√2 · ∛2</strong>:",
          "opcoes": [
            "⁶√32",
            "⁶√4",
            "⁵√4",
            "⁶√8"
          ],
          "correta": 0,
          "explicacao": "MMC(2,3)=6."
        },
        {
          "enunciado": "Calcule <strong>(2√5)·(4√5)</strong>:",
          "opcoes": [
            "40",
            "8√5",
            "6√5",
            "20"
          ],
          "correta": 0,
          "explicacao": "8·5 = 40."
        },
        {
          "enunciado": "Calcule <strong>√27 ÷ √3</strong>:",
          "opcoes": [
            "3",
            "9",
            "√24",
            "3√3"
          ],
          "correta": 0,
          "explicacao": "√9 = 3."
        },
        {
          "enunciado": "Calcule <strong>(√2)⁵</strong>:",
          "opcoes": [
            "4√2",
            "2√2",
            "8√2",
            "√10"
          ],
          "correta": 0,
          "explicacao": "4√2."
        },
        {
          "enunciado": "Calcule <strong>√10 · √40</strong>:",
          "opcoes": [
            "20",
            "40",
            "10",
            "√50"
          ],
          "correta": 0,
          "explicacao": "√400 = 20."
        },
        {
          "enunciado": "Calcule <strong>(6∛16) ÷ (3∛2)</strong>:",
          "opcoes": [
            "4",
            "2∛8",
            "2",
            "8"
          ],
          "correta": 0,
          "explicacao": "2·2 = 4."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Calcule <strong>(√2/√3)⁴</strong>:",
          "opcoes": [
            "4/9",
            "2/3",
            "16/81",
            "4/3"
          ],
          "correta": 0,
          "explicacao": "(2/3)²."
        },
        {
          "enunciado": "Calcule <strong>√(2√3) · √(2√3)</strong>:",
          "opcoes": [
            "2√3",
            "4√3",
            "12",
            "6"
          ],
          "correta": 0,
          "explicacao": "Cancela raiz externa."
        },
        {
          "enunciado": "Divida <strong>√2 ÷ ∛2</strong>:",
          "opcoes": [
            "⁶√2",
            "⁶√4",
            "⁶√8",
            "1"
          ],
          "correta": 0,
          "explicacao": "1/2−1/3 = 1/6."
        },
        {
          "enunciado": "Calcule <strong>(∛3)⁶</strong>:",
          "opcoes": [
            "9",
            "3",
            "27",
            "81"
          ],
          "correta": 0,
          "explicacao": "3² = 9."
        },
        {
          "enunciado": "Área do triângulo retângulo de catetos <strong>2√6 e 3√6</strong>:",
          "opcoes": [
            "18",
            "36",
            "6√6",
            "12"
          ],
          "correta": 0,
          "explicacao": "36/2 = 18."
        },
        {
          "enunciado": "Calcule <strong>√1,6 · √10</strong>:",
          "opcoes": [
            "4",
            "16",
            "√160",
            "2"
          ],
          "correta": 0,
          "explicacao": "√16 = 4."
        },
        {
          "enunciado": "Simplifique <strong>(2^(1/2)·2^(1/3))⁶</strong>:",
          "opcoes": [
            "32",
            "64",
            "16",
            "8"
          ],
          "correta": 0,
          "explicacao": "2⁵ = 32."
        },
        {
          "enunciado": "Se x = √2·√18 e y = √75÷√3, x+y vale:",
          "opcoes": [
            "11",
            "9",
            "13",
            "30"
          ],
          "correta": 0,
          "explicacao": "6+5 = 11."
        },
        {
          "enunciado": "Calcule <strong>√(a/b)·√(b/a)</strong> (a,b>0):",
          "opcoes": [
            "1",
            "a/b",
            "√ab",
            "0"
          ],
          "correta": 0,
          "explicacao": "√1 = 1."
        }
      ]
    }
  },
  "l2-painel-erad": {
    "idAtividade": "lab-mod-34-35-expressoes-radicais",
    "titulo": "Desafio: Expressões com Radicais",
    "tituloTop5": "Desafio Expressões Radicais (Mód. 34–35)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Expanda <strong>√2(√2 + √3)</strong>:",
          "opcoes": [
            "2 + √6",
            "2 + √5",
            "4 + √6",
            "√6"
          ],
          "correta": 0,
          "explicacao": "Distributiva."
        },
        {
          "enunciado": "Calcule <strong>(√3 + 1)²</strong>:",
          "opcoes": [
            "4 + 2√3",
            "4",
            "2 + 2√3",
            "3 + 2√3"
          ],
          "correta": 0,
          "explicacao": "3+2√3+1."
        },
        {
          "enunciado": "Calcule <strong>(√5 − 2)(√5 + 2)</strong>:",
          "opcoes": [
            "1",
            "9",
            "3",
            "5 − 2√5"
          ],
          "correta": 0,
          "explicacao": "5 − 4 = 1."
        },
        {
          "enunciado": "Calcule <strong>(√7 − √3)(√7 + √3)</strong>:",
          "opcoes": [
            "4",
            "10",
            "2",
            "2√21"
          ],
          "correta": 0,
          "explicacao": "7 − 3 = 4."
        },
        {
          "enunciado": "Expanda <strong>√3(2√3 − 1)</strong>:",
          "opcoes": [
            "6 − √3",
            "5",
            "2√6 − √3",
            "3 − √3"
          ],
          "correta": 0,
          "explicacao": "2·3−√3."
        },
        {
          "enunciado": "Calcule <strong>(√2 + √3)²</strong>:",
          "opcoes": [
            "5 + 2√6",
            "5",
            "5 + √6",
            "6 + 2√5"
          ],
          "correta": 0,
          "explicacao": "2+2√6+3."
        },
        {
          "enunciado": "Calcule <strong>(√6 − 1)²</strong>:",
          "opcoes": [
            "7 − 2√6",
            "5",
            "7 + 2√6",
            "5 − 2√6"
          ],
          "correta": 0,
          "explicacao": "6−2√6+1."
        },
        {
          "enunciado": "Calcule <strong>2√3 + 3(√3 − 1)</strong>:",
          "opcoes": [
            "5√3 − 3",
            "5√3 − 1",
            "2√3 − 3",
            "6√3 − 3"
          ],
          "correta": 0,
          "explicacao": "Agrupa."
        },
        {
          "enunciado": "Calcule <strong>(2 + √2)(2 − √2)</strong>:",
          "opcoes": [
            "2",
            "6",
            "4",
            "2√2"
          ],
          "correta": 0,
          "explicacao": "4 − 2 = 2."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Calcule <strong>(√2 + √3)² − 2√6</strong>:",
          "opcoes": [
            "5",
            "1",
            "11",
            "5 + 2√6"
          ],
          "correta": 0,
          "explicacao": "Cancela 2√6."
        },
        {
          "enunciado": "Calcule <strong>(2√3 + 1)²</strong>:",
          "opcoes": [
            "13 + 4√3",
            "13",
            "7 + 4√3",
            "12 + 2√3"
          ],
          "correta": 0,
          "explicacao": "12+4√3+1."
        },
        {
          "enunciado": "Calcule <strong>(√5 + √2)(√5 − 2√2)</strong>:",
          "opcoes": [
            "1 − √10",
            "1 + √10",
            "9 − √10",
            "1"
          ],
          "correta": 0,
          "explicacao": "5−√10−4."
        },
        {
          "enunciado": "Simplifique <strong>(√8 + √2)²</strong>:",
          "opcoes": [
            "18",
            "10",
            "12",
            "16"
          ],
          "correta": 0,
          "explicacao": "(3√2)² = 18."
        },
        {
          "enunciado": "Calcule <strong>(√12 + √3)(√12 − √3)</strong>:",
          "opcoes": [
            "9",
            "15",
            "3",
            "6"
          ],
          "correta": 0,
          "explicacao": "12 − 3 = 9."
        },
        {
          "enunciado": "Calcule <strong>√5(√20 − √5)</strong>:",
          "opcoes": [
            "5",
            "10",
            "15",
            "√15"
          ],
          "correta": 0,
          "explicacao": "10 − 5 = 5."
        },
        {
          "enunciado": "Calcule <strong>(√3 + 2)² + (√3 − 2)²</strong>:",
          "opcoes": [
            "14",
            "7",
            "8√3",
            "10"
          ],
          "correta": 0,
          "explicacao": "7+7 = 14."
        },
        {
          "enunciado": "Simplifique <strong>(√50 − √18)·√2</strong>:",
          "opcoes": [
            "4",
            "8",
            "2",
            "16"
          ],
          "correta": 0,
          "explicacao": "2√2·√2 = 4."
        },
        {
          "enunciado": "Calcule <strong>(3√2 − 1)(3√2 + 1)</strong>:",
          "opcoes": [
            "17",
            "19",
            "5",
            "7"
          ],
          "correta": 0,
          "explicacao": "18 − 1 = 17."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Calcule <strong>√(7 + 4√3)</strong>:",
          "opcoes": [
            "2 + √3",
            "2 − √3",
            "3 + √2",
            "1 + 2√3"
          ],
          "correta": 0,
          "explicacao": "(2+√3)² = 7+4√3."
        },
        {
          "enunciado": "Calcule <strong>(√5 + 1)³ − (√5 − 1)³</strong>:",
          "opcoes": [
            "32",
            "16",
            "10√5",
            "24"
          ],
          "correta": 0,
          "explicacao": "2(15+1) = 32."
        },
        {
          "enunciado": "Se x = √2 + 1, calcule <strong>x² − 2x − 1</strong>:",
          "opcoes": [
            "0",
            "2",
            "−1",
            "1"
          ],
          "correta": 0,
          "explicacao": "(√2)²−2 = 0."
        },
        {
          "enunciado": "Calcule <strong>√(6 − 2√5)</strong>:",
          "opcoes": [
            "√5 − 1",
            "√5 + 1",
            "1 − √5",
            "√6 − 1"
          ],
          "correta": 0,
          "explicacao": "(√5−1)²."
        },
        {
          "enunciado": "Simplifique <strong>(√a+√b)² − (√a−√b)²</strong>:",
          "opcoes": [
            "4√(ab)",
            "2√(ab)",
            "2a+2b",
            "0"
          ],
          "correta": 0,
          "explicacao": "Identidade."
        },
        {
          "enunciado": "Calcule <strong>(1+√2+√3)(1+√2−√3)</strong>:",
          "opcoes": [
            "2√2",
            "2",
            "2+2√2",
            "0"
          ],
          "correta": 0,
          "explicacao": "3+2√2−3."
        },
        {
          "enunciado": "Se x=2+√3 e y=2−√3, calcule <strong>x²+y²</strong>:",
          "opcoes": [
            "14",
            "16",
            "12",
            "8"
          ],
          "correta": 0,
          "explicacao": "7+7 = 14."
        },
        {
          "enunciado": "Simplifique <strong>√(√16 + √81)</strong>:",
          "opcoes": [
            "√13",
            "5",
            "13",
            "√5"
          ],
          "correta": 0,
          "explicacao": "√(4+9)."
        },
        {
          "enunciado": "Calcule <strong>((√3+√2)(√3−√2))²⁰²⁶</strong>:",
          "opcoes": [
            "1",
            "−1",
            "0",
            "5"
          ],
          "correta": 0,
          "explicacao": "1²⁰²⁶ = 1."
        }
      ]
    }
  },
  "l2-painel-rac": {
    "idAtividade": "lab-mod-36-racionalizacao",
    "titulo": "Desafio: Racionalização de Denominador",
    "tituloTop5": "Desafio Racionalização (Mód. 36)",
    "banco": {
      "nivel1": [
        {
          "enunciado": "Racionalize <strong>6 / √3</strong>:",
          "opcoes": [
            "2√3",
            "6√3",
            "3√3",
            "√3"
          ],
          "correta": 0,
          "explicacao": "6√3/3."
        },
        {
          "enunciado": "Racionalize <strong>1 / √2</strong>:",
          "opcoes": [
            "√2 / 2",
            "√2",
            "2√2",
            "1/2"
          ],
          "correta": 0,
          "explicacao": "× √2/√2."
        },
        {
          "enunciado": "Racionalize <strong>10 / √5</strong>:",
          "opcoes": [
            "2√5",
            "5√2",
            "10√5",
            "√5"
          ],
          "correta": 0,
          "explicacao": "10√5/5."
        },
        {
          "enunciado": "Racionalize <strong>4 / √2</strong>:",
          "opcoes": [
            "2√2",
            "4√2",
            "√2",
            "8"
          ],
          "correta": 0,
          "explicacao": "4√2/2."
        },
        {
          "enunciado": "Por que multiplicamos por √a / √a?",
          "opcoes": [
            "Porque vale 1",
            "Porque √a = 1",
            "Para dobrar",
            "Para zerar"
          ],
          "correta": 0,
          "explicacao": "Elemento neutro."
        },
        {
          "enunciado": "Racionalize <strong>14 / √7</strong>:",
          "opcoes": [
            "2√7",
            "7√2",
            "14√7",
            "√7"
          ],
          "correta": 0,
          "explicacao": "14√7/7."
        },
        {
          "enunciado": "Racionalize <strong>3 / √3</strong>:",
          "opcoes": [
            "√3",
            "3√3",
            "1",
            "3"
          ],
          "correta": 0,
          "explicacao": "3√3/3."
        },
        {
          "enunciado": "Racionalize <strong>5 / √5</strong>:",
          "opcoes": [
            "√5",
            "5√5",
            "25",
            "1"
          ],
          "correta": 0,
          "explicacao": "5√5/5."
        },
        {
          "enunciado": "Racionalize <strong>1 / √3</strong>:",
          "opcoes": [
            "√3 / 3",
            "√3",
            "3/√3",
            "1/3"
          ],
          "correta": 0,
          "explicacao": "× √3/√3."
        }
      ],
      "nivel2": [
        {
          "enunciado": "Racionalize <strong>12 / (2√3)</strong>:",
          "opcoes": [
            "2√3",
            "6√3",
            "4√3",
            "3√3"
          ],
          "correta": 0,
          "explicacao": "6/√3 = 2√3."
        },
        {
          "enunciado": "Racionalize <strong>2 / ∛2</strong>:",
          "opcoes": [
            "∛4",
            "∛2",
            "2∛4",
            "∛2/2"
          ],
          "correta": 0,
          "explicacao": "2∛4/2 = ∛4."
        },
        {
          "enunciado": "Racionalize <strong>1 / √8</strong>:",
          "opcoes": [
            "√2 / 4",
            "√2 / 2",
            "√8 / 4",
            "2√2"
          ],
          "correta": 0,
          "explicacao": "1/(2√2)."
        },
        {
          "enunciado": "Racionalize <strong>10 / (5√2)</strong>:",
          "opcoes": [
            "√2",
            "2√2",
            "√2/2",
            "5√2"
          ],
          "correta": 0,
          "explicacao": "2/√2 = √2."
        },
        {
          "enunciado": "Fator racionalizante de <strong>1 / ∛5</strong>:",
          "opcoes": [
            "∛25",
            "∛5",
            "√5",
            "5"
          ],
          "correta": 0,
          "explicacao": "∛5·∛25 = 5."
        },
        {
          "enunciado": "Calcule <strong>6/√3 + 2√3</strong>:",
          "opcoes": [
            "4√3",
            "8√3",
            "2√3",
            "6√3"
          ],
          "correta": 0,
          "explicacao": "2√3+2√3."
        },
        {
          "enunciado": "Racionalize <strong>√2 / √3</strong>:",
          "opcoes": [
            "√6 / 3",
            "√6 / 2",
            "√2 / 3",
            "√3 / 2"
          ],
          "correta": 0,
          "explicacao": "× √3/√3."
        },
        {
          "enunciado": "Fator racionalizante de <strong>1 / ⁴√2</strong>:",
          "opcoes": [
            "⁴√8",
            "⁴√2",
            "⁴√4",
            "√2"
          ],
          "correta": 0,
          "explicacao": "⁴√16 = 2."
        },
        {
          "enunciado": "Racionalize <strong>15 / √15</strong>:",
          "opcoes": [
            "√15",
            "15√15",
            "3√5",
            "5√3"
          ],
          "correta": 0,
          "explicacao": "Cancela 15."
        }
      ],
      "nivel3": [
        {
          "enunciado": "Calcule <strong>10/√2 − 6/√2</strong>:",
          "opcoes": [
            "2√2",
            "4√2",
            "√2",
            "4"
          ],
          "correta": 0,
          "explicacao": "4/√2 = 2√2."
        },
        {
          "enunciado": "Racionalize <strong>6 / √12</strong>:",
          "opcoes": [
            "√3",
            "2√3",
            "√3/2",
            "3√3"
          ],
          "correta": 0,
          "explicacao": "3/√3 = √3."
        },
        {
          "enunciado": "Simplifique <strong>(2/√2 + 3/√3)²</strong>:",
          "opcoes": [
            "5 + 2√6",
            "5",
            "13",
            "5 + √6"
          ],
          "correta": 0,
          "explicacao": "(√2+√3)²."
        },
        {
          "enunciado": "Racionalize <strong>1 / ⁵√(a²)</strong> (a>0):",
          "opcoes": [
            "⁵√(a³)/a",
            "⁵√(a²)/a",
            "⁵√a/a",
            "a^(2/5)"
          ],
          "correta": 0,
          "explicacao": "Completa a⁵."
        },
        {
          "enunciado": "Calcule <strong>12 / √18</strong>:",
          "opcoes": [
            "2√2",
            "4√2",
            "√2",
            "6√2"
          ],
          "correta": 0,
          "explicacao": "4/√2 = 2√2."
        },
        {
          "enunciado": "Calcule <strong>1/√2 + 1/√8 + 1/√32</strong>:",
          "opcoes": [
            "7√2/8",
            "3√2/4",
            "√2",
            "5√2/8"
          ],
          "correta": 0,
          "explicacao": "(4+2+1)√2/8."
        },
        {
          "enunciado": "Racionalize <strong>√5 / (√5·√2)</strong>:",
          "opcoes": [
            "√2 / 2",
            "√10 / 2",
            "√5 / 2",
            "1/2"
          ],
          "correta": 0,
          "explicacao": "Cancela √5."
        },
        {
          "enunciado": "Se x = 6/√3, quanto vale x²?",
          "opcoes": [
            "12",
            "36",
            "6",
            "18"
          ],
          "correta": 0,
          "explicacao": "36/3 = 12."
        },
        {
          "enunciado": "Racionalize <strong>3 / ∛9</strong>:",
          "opcoes": [
            "∛3",
            "∛9",
            "3∛3",
            "1"
          ],
          "correta": 0,
          "explicacao": "3∛3/3 = ∛3."
        }
      ]
    }
  }
};
function montar(){if(!window.CMAT_DESAFIO)return;Object.keys(CONFIGS).forEach(function(id){var p=document.getElementById(id);if(!p)return;var c=CONFIGS[id];p.innerHTML='<div id="l2g2-desafio-box"></div><div id="l2g2-top5-box" style="margin-top:0.85rem;"></div>';window.CMAT_DESAFIO.montar({containerId:'l2g2-desafio-box',top5ContainerId:'l2g2-top5-box',idAtividade:c.idAtividade,titulo:c.titulo,tituloTop5:c.tituloTop5,banco:c.banco,tema:'claro'});});}
document.addEventListener('DOMContentLoaded',montar);
window.CMAT_DESAFIOS_L2_G2 = CONFIGS;
})();
