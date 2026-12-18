# -*- coding: utf-8 -*-
"""Gerador completo dos Livros 4, 5 e 6 do 7º Ano (66 aulas + 14 revisões) + limpeza de estrutura-7ano."""
import json
from pathlib import Path
from gerar_7ano_l1 import ROOT, render_aula, render_revisao

CTRL_EQ1 = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Coeficiente a (ou divisor)</span><span class="ctrl-val" id="val-l4-a">3</span></div>
                  <input type="range" id="rng-l4-a" min="2" max="8" step="1" value="3" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Termo b (ou altura)</span><span class="ctrl-val purple" id="val-l4-b">5</span></div>
                  <input type="range" id="rng-l4-b" class="range-purple" min="1" max="10" step="1" value="5" />
                </div>'''

CTRL_SIS = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Soma s (ou limite)</span><span class="ctrl-val" id="val-s-a">6</span></div>
                  <input type="range" id="rng-s-a" min="-4" max="8" step="1" value="6" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Diferença d (ou termo)</span><span class="ctrl-val purple" id="val-s-b">2</span></div>
                  <input type="range" id="rng-s-b" class="range-purple" min="-6" max="6" step="1" value="2" />
                </div>'''

CTRL_G4 = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Ângulo α (em graus)</span><span class="ctrl-val" id="val-g4-a">54°</span></div>
                  <input type="range" id="rng-g4-a" min="20" max="150" step="2" value="54" />
                </div>'''

CTRL_RZ = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Valor A (ou %)</span><span class="ctrl-val" id="val-rz-a">6</span></div>
                  <input type="range" id="rng-rz-a" min="1" max="20" step="1" value="6" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Valor B (ou base)</span><span class="ctrl-val purple" id="val-rz-b">10</span></div>
                  <input type="range" id="rng-rz-b" class="range-purple" min="2" max="25" step="1" value="10" />
                </div>'''

CTRL_PR = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Constante k</span><span class="ctrl-val" id="val-pr-a">4</span></div>
                  <input type="range" id="rng-pr-a" min="1" max="8" step="1" value="4" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Valor de x</span><span class="ctrl-val purple" id="val-pr-b">6</span></div>
                  <input type="range" id="rng-pr-b" class="range-purple" min="1" max="10" step="1" value="6" />
                </div>'''

CTRL_JR = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Taxa mensal (i)</span><span class="ctrl-val" id="val-jr-i">10% a.m.</span></div>
                  <input type="range" id="rng-jr-i" min="2" max="20" step="1" value="10" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Tempo (t meses)</span><span class="ctrl-val purple" id="val-jr-t">6 meses</span></div>
                  <input type="range" id="rng-jr-t" class="range-purple" min="1" max="12" step="1" value="6" />
                </div>'''

CTRL_AV = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Base / Comprimento</span><span class="ctrl-val" id="val-av-b">8 dm</span></div>
                  <input type="range" id="rng-av-b" min="2" max="12" step="1" value="8" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Altura / Largura</span><span class="ctrl-val purple" id="val-av-h">5 dm</span></div>
                  <input type="range" id="rng-av-h" class="range-purple" min="2" max="10" step="1" value="5" />
                </div>'''

CTRL_TR = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Lado a (ou min 1)</span><span class="ctrl-val" id="val-tr-a">7</span></div>
                  <input type="range" id="rng-tr-a" min="2" max="12" step="1" value="7" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Lado b (ou min 2)</span><span class="ctrl-val purple" id="val-tr-b">6</span></div>
                  <input type="range" id="rng-tr-b" class="range-purple" min="2" max="12" step="1" value="6" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Lado c</span><span class="ctrl-val" id="val-tr-c">5</span></div>
                  <input type="range" id="rng-tr-c" min="2" max="12" step="1" value="5" />
                </div>'''

CTRL_PE = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Dado / Valor 1</span><span class="ctrl-val" id="val-pe-1">4</span></div>
                  <input type="range" id="rng-pe-1" min="1" max="12" step="1" value="4" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Dado / Valor 2</span><span class="ctrl-val purple" id="val-pe-2">8</span></div>
                  <input type="range" id="rng-pe-2" class="range-purple" min="1" max="12" step="1" value="8" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Dado / Valor 3</span><span class="ctrl-val" id="val-pe-3">10</span></div>
                  <input type="range" id="rng-pe-3" min="1" max="12" step="1" value="10" />
                </div>'''

CTRL_G7 = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Nº de lados (n) ou Raio (r)</span><span class="ctrl-val" id="val-g7-n">6</span></div>
                  <input type="range" id="rng-g7-n" min="3" max="10" step="1" value="6" />
                </div>'''

META = {
    "mod-65":      ("Igualdades, fórmulas e termos algébricos", "Fórmulas matemáticas, coeficientes numéricos, parte literal e termos semelhantes.", "lab-7ano-equacoes1.js", CTRL_EQ1, "eq1", "ax + b = c", "Em 3x + 5, 3 é o coeficiente e x é a parte literal."),
    "mod-68-69":   ("Igualdade e equação", "Diferença entre identidade, igualdade numérica e equação com incógnita.", "lab-7ano-equacoes1.js", CTRL_EQ1, "eq1", "1º membro = 2º membro", "Resolver uma equação é achar o valor da incógnita que torna a sentença verdadeira."),
    "mod-70":      ("Álgebra em área e volume", "Expressões algébricas para perímetro, área e volume de figuras com lados variáveis.", "lab-7ano-equacoes1.js", CTRL_EQ1, "area_alg", "A = b · h • P = 2(b + h)", "Substituindo x, obtemos medidas reais mantendo a fórmula geral."),
    "mod-71-72":   ("Equação do 1º grau com uma incógnita", "Resolução completa de equações do 1º grau ax + b = c usando operações inversas.", "lab-7ano-equacoes1.js", CTRL_EQ1, "eq1", "ax + b = c ⇒ x = (c − b) / a", "Isole os termos com x no 1º membro e os termos numéricos no 2º membro."),
    "mod-73-74":   ("Equações com frações", "Eliminação de denominadores usando MMC para resolver equações do 1º grau fracionárias.", "lab-7ano-equacoes1.js", CTRL_EQ1, "frac_eq", "x/2 + x/3 = 10 ⇒ 5x = 60 ⇒ x = 12", "Multiplique toda a equação pelo MMC dos denominadores."),
    "mod-75":      ("Situações-problema com equações", "Tradução de enunciados cotidianos em equações do 1º grau e validação da raiz.", "lab-7ano-equacoes1.js", CTRL_EQ1, "eq1", "Texto → Equação → Raiz → Conferência", "Verifique sempre se a resposta faz sentido no contexto do problema."),
    "mod-76-77":   ("Equações do 1º grau com duas incógnitas", "Pares ordenados (x, y) como soluções e representação gráfica em reta no plano cartesiano.", "lab-7ano-sistemas-ineq.js", CTRL_SIS, "sistema", "x + y = 6 ⇒ (0,6), (2,4), (6,0)…", "Uma equação com duas incógnitas possui infinitas soluções alinhadas em uma reta."),
    "mod-78-79":   ("Sistema de equações do 1º grau", "Resolução de sistemas 2×2 pelos métodos da substituição, adição e interpretação gráfica.", "lab-7ano-sistemas-ineq.js", CTRL_SIS, "sistema", "{ x + y = 10 ; x − y = 4 } ⇒ (7, 3)", "A solução única do sistema é o ponto de cruzamento das duas retas."),
    "mod-80":      ("Problemas com sistemas de equações", "Modelagem de situações com duas grandezas desconhecidas (preços, idades, veículos).", "lab-7ano-sistemas-ineq.js", CTRL_SIS, "sistema", "2 incógnitas + 2 informações = Sistema 2×2", "Defina claramente o que representam x e y antes de montar as duas equações."),
    "mod-81-82":   ("Desigualdades", "Sinais de desigualdade (<, >, ≤, ≥) e propriedades aditiva e multiplicativa.", "lab-7ano-sistemas-ineq.js", CTRL_SIS, "ineq", "a < b ⇒ −a > −b", "Multiplicar ou dividir por número negativo INVERTE o sinal da desigualdade!"),
    "mod-83-84":   ("Inequações do 1º grau com uma incógnita", "Resolução de inequações e representação do conjunto-solução na reta real.", "lab-7ano-sistemas-ineq.js", CTRL_SIS, "ineq", "2x − 4 > 6 ⇒ x > 5", "Bolinha aberta para < ou >; bolinha fechada para ≤ ou ≥."),
    "mod-85":      ("Situações-problema com inequações", "Problemas de orçamento máximo, metas mínimas e faixas de valores admissíveis.", "lab-7ano-sistemas-ineq.js", CTRL_SIS, "ineq", "Gasto ≤ Orçamento • Lucro > Meta", "Interprete corretamente expressões como 'no máximo' (≤) e 'pelo menos' (≥)."),
    "geo-mod-14":  ("Ângulos complementares e suplementares", "Pares de ângulos cuja soma é 90° (complementares) ou 180° (suplementares).", "lab-7ano-geo-paralelas-b60.js", CTRL_G4, "compsup", "Comp: α + β = 90° • Sup: α + β = 180°", "Complemento de x é 90° − x; suplemento de x é 180° − x."),
    "geo-mod-15":  ("Retas paralelas cortadas por transversal", "Ângulos correspondentes, alternos internos/externos (congruentes) e colaterais (suplementares).", "lab-7ano-geo-paralelas-b60.js", CTRL_G4, "paralelas", "r // s ⇒ alternos iguais • colaterais somam 180°", "Os 8 ângulos formados resumem-se a apenas 2 medidas suplementares."),
    "geo-mod-16":  ("Situações-problema com ângulos", "Aplicação de paralelas, transversais e equações do 1º grau em problemas geométricos.", "lab-7ano-geo-paralelas-b60.js", CTRL_G4, "paralelas", "3x − 10° = x + 40° ⇒ x = 25°", "Identifique se os ângulos são congruentes (=) ou suplementares (+ = 180°)."),
    "geo-mod-17":  ("Ângulo: mudança de base (Base 60)", "Conversão entre graus (°), minutos (') e segundos (\") e forma decimal.", "lab-7ano-geo-paralelas-b60.js", CTRL_G4, "base60", "1° = 60' • 1' = 60\" • 1° = 3 600\"", "Multiplique por 60 para converter para unidades menores; divida por 60 para maiores."),

    "mod-86-87":   ("Razão entre dois números", "Conceito de razão a/b (b ≠ 0), leitura, termos (antecedente e consequente) e simplificação.", "lab-7ano-razoes-pct.js", CTRL_RZ, "razao", "Razão de a para b = a / b = a : b", "A ordem importa: a razão de 2 para 3 (2/3) é diferente de 3 para 2 (3/2)."),
    "mod-88-89":   ("Razão entre grandezas de mesma espécie", "Escalas cartográficas, plantas baixas e comparação de medidas na mesma unidade.", "lab-7ano-razoes-pct.js", CTRL_RZ, "razao", "Escala = Medida no desenho / Medida real", "Converta ambas as medidas para a mesma unidade (ex.: cm) antes de dividir!"),
    "mod-90":      ("Razão entre grandezas de espécies diferentes", "Velocidade média (km/h), densidade demográfica (hab/km²) e consumo (km/L).", "lab-7ano-razoes-pct.js", CTRL_RZ, "velocidade", "v = Distância / Tempo • d = População / Área", "O resultado carrega uma unidade composta (ex.: km/h)."),
    "mod-91-92":   ("Razão na forma percentual", "Conversão entre fração, decimal e porcentagem (razão de denominador 100).", "lab-7ano-razoes-pct.js", CTRL_RZ, "porcentagem", "p% = p / 100 • 3/4 = 0,75 = 75%", "Divida o numerador pelo denominador e multiplique por 100 para obter %."),
    "mod-93-94":   ("Cálculo de porcentagem", "Cálculo de p% de um valor, fator multiplicativo e determinação da taxa percentual.", "lab-7ano-razoes-pct.js", CTRL_RZ, "porcentagem", "p% de V = (p / 100) · V", "Atalhos: 10% = ÷10; 25% = ÷4; 50% = ÷2."),
    "mod-95":      ("Exercícios sobre razão", "Consolidação de razões, escalas, velocidades e porcentagens em problemas variados.", "lab-7ano-razoes-pct.js", CTRL_RZ, "velocidade", "a/b = k (constante de razão)", "Verifique sempre as unidades e simplifique a razão final."),
    "mod-96-97":   ("Proporção", "Igualdade entre duas razões e Propriedade Fundamental (produto dos meios = extremos).", "lab-7ano-proporcoes.js", CTRL_PR, "regra3", "a/b = c/d ⇔ a · d = b · c", "Use a multiplicação cruzada para encontrar o termo desconhecido."),
    "mod-98-99":   ("Propriedades das proporções (I)", "Soma e diferença dos termos em uma proporção: (a+b)/b = (c+d)/d.", "lab-7ano-proporcoes.js", CTRL_PR, "direta", "a/b = c/d ⇒ (a + c)/(b + d) = a/b", "Essencial quando o problema fornece a soma x + y e a razão x/y."),
    "mod-100":     ("Propriedades das proporções (II)", "Aplicação avançada das propriedades em partilhas proporcionais.", "lab-7ano-proporcoes.js", CTRL_PR, "regra3", "x/2 = y/3 = (x + y)/5", "Encontre a constante k = Total / soma das partes."),
    "mod-101-102": ("Proporção nos retângulos", "Retângulos semelhantes, razão entre lados homólogos e proporção de telas (16:9, 4:3).", "lab-7ano-proporcoes.js", CTRL_PR, "direta", "b₁/h₁ = b₂/h₂ (mesma razão de aspecto)", "Figuras semelhantes preservam ângulos e mantêm lados proporcionais."),
    "mod-103-104": ("Números diretamente proporcionais", "Sequências proporcionais com quociente constante k e divisão em partes diretamente proporcionais.", "lab-7ano-proporcoes.js", CTRL_PR, "direta", "x/a = y/b = k ⇒ x = ak, y = bk", "Quanto maior o índice, maior a parte recebida."),
    "mod-105":     ("Números inversamente proporcionais", "Sequências com produto constante k e divisão em partes inversamente proporcionais.", "lab-7ano-proporcoes.js", CTRL_PR, "inversa", "a·x = b·y = k ⇒ x = k/a, y = k/b", "Quanto maior o índice, MENOR a parte recebida!"),
    "mod-106-107": ("Grandezas diretamente proporcionais", "Identificação, tabela e gráfico linear pela origem (y = kx).", "lab-7ano-proporcoes.js", CTRL_PR, "direta", "y = k · x (reta passando por (0,0))", "Dobrando uma grandeza, a outra também dobra."),
    "mod-108-109": ("Grandezas inversamente proporcionais", "Identificação, tabela e gráfico em curva hipérbole (x · y = k).", "lab-7ano-proporcoes.js", CTRL_PR, "inversa", "x · y = k (produto constante)", "Dobrando uma grandeza, a outra reduz à metade."),
    "mod-110":     ("Situações-problema sobre proporção", "Diagnóstico rápido: grandezas diretas, inversas ou não proporcionais.", "lab-7ano-proporcoes.js", CTRL_PR, "regra3", "Direta: setas iguais • Inversa: setas opostas", "Nunca aplique regra de três sem antes checar se há proporcionalidade!"),
    "mod-111-112": ("Regra de três simples", "Resolução organizada com duas grandezas direta ou inversamente proporcionais.", "lab-7ano-proporcoes.js", CTRL_PR, "regra3", "Monte a tabela → cheque setas → resolva a proporção", "Se forem inversas, inverta uma das razões antes de multiplicar cruzado."),
    "mod-113-114": ("Regra de três composta", "Relação simultânea de três ou mais grandezas comparadas individualmente com a incógnita.", "lab-7ano-proporcoes.js", CTRL_PR, "regra3", "x/x₀ = produto das razões (invertendo as inversas)", "Compare cada grandeza separadamente com a coluna do x."),
    "mod-115":     ("Problemas envolvendo proporções", "Aplicações integradas de regra de três simples e composta no cotidiano.", "lab-7ano-proporcoes.js", CTRL_PR, "inversa", "Produção, tempo, equipes e rendimento", "Revise sempre se a resposta aumentou ou diminuiu como esperado."),
    "mod-116-117": ("Porcentagem e juros simples", "Capital (C), taxa (i), tempo (t), juros J = C·i·t e montante M = C + J.", "lab-7ano-juros.js", CTRL_JR, "simples", "J = C · i · t &nbsp;•&nbsp; M = C + J", "Taxa i e tempo t devem estar sempre na MESMA unidade (ex.: ambos ao mês)!"),
    "mod-118-119": ("Juros compostos", "Regime de juros sobre juros: crescimento exponencial M = C·(1 + i)ᵗ.", "lab-7ano-juros.js", CTRL_JR, "compostos", "M = C · (1 + i)<sup>t</sup>", "Nos juros compostos, o juro de cada mês passa a render novos juros no mês seguinte."),
    "mod-120":     ("Acréscimos e decréscimos percentuais", "Fatores multiplicativos (1 + i) e (1 − i) e variações percentuais sucessivas.", "lab-7ano-juros.js", CTRL_JR, "acrescimo", "Aumento: ×(1 + i) • Desconto: ×(1 − i)", "Subir 10% e cair 10% resulta em 1,1 · 0,9 = 0,99 (−1% líquido!)."),
    "mod-121-122": ("Perímetro e área de um retângulo", "Contorno (perímetro em u) vs. superfície (área em u²) no retângulo e no quadrado.", "lab-7ano-areas-volumes.js", CTRL_AV, "ret", "P = 2(b + h) &nbsp;•&nbsp; A = b · h", "Quadrado de lado L: P = 4L e A = L²."),
    "mod-123-124": ("Área do paralelogramo e do trapézio", "Decomposição em retângulos para obter A = b·h (paralelogramo) e A = (B+b)·h/2 (trapézio).", "lab-7ano-areas-volumes.js", CTRL_AV, "paral", "A<sub>paral</sub> = b·h &nbsp;•&nbsp; A<sub>trap</sub> = (B + b)·h / 2", "A altura h é sempre perpendicular à base!"),
    "mod-125":     ("Área do triângulo e do losango", "Triângulo como metade do paralelogramo e losango pelas suas diagonais D e d.", "lab-7ano-areas-volumes.js", CTRL_AV, "tri", "A<sub>tri</sub> = (b · h)/2 &nbsp;•&nbsp; A<sub>los</sub> = (D · d)/2", "Metade do retângulo circunscrito em ambos os casos."),
    "geo-mod-18":  ("Adição e subtração de ângulos", "Operações na base 60 (graus, minutos e segundos) com reagrupamento e empréstimo.", "lab-7ano-geo-triangulos.js", CTRL_TR, "op_ang", "60' → +1° &nbsp;•&nbsp; 1° → 60'", "Na subtração, quando faltar minuto, empreste 1° = 60'."),
    "geo-mod-19":  ("Multiplicação e divisão de ângulos", "Produto por natural e divisão de ângulos em graus, minutos e segundos.", "lab-7ano-geo-triangulos.js", CTRL_TR, "op_ang", "3 · (14° 25') = 42° 75' = 43° 15'", "Na divisão, converta o resto em graus multiplicando por 60 para somar aos minutos."),
    "geo-mod-22":  ("Triângulos — introdução", "Elementos do triângulo e classificação quanto aos lados (equilátero, isósceles, escaleno) e ângulos.", "lab-7ano-geo-triangulos.js", CTRL_TR, "existencia", "Lados: Equilátero / Isósceles / Escaleno", "Ângulos: Acutângulo, Retângulo (1 de 90°) ou Obtusângulo (>90°)."),
    "geo-mod-23":  ("Unidades de medida de tempo", "Conversões entre horas, minutos e segundos na base sexagesimal e intervalos de tempo.", "lab-7ano-geo-triangulos.js", CTRL_TR, "op_ang", "1 h = 60 min • 1 min = 60 s • 1 h = 3 600 s", "A base 60 do relógio funciona exatamente igual à dos ângulos!"),
    "geo-mod-24":  ("Ângulos internos e condição de existência", "Soma dos ângulos internos = 180° e desigualdade triangular (cada lado < soma dos outros dois).", "lab-7ano-geo-triangulos.js", CTRL_TR, "existencia", "α + β + γ = 180° &nbsp;•&nbsp; a < b + c", "Basta checar se o MAIOR lado é estritamente menor que a soma dos outros dois!"),

    "mod-126-127": ("Volume de blocos retangulares", "Medida do espaço ocupado em unidades cúbicas (m³, dm³, cm³) e volume do cubo e paralelepípedo.", "lab-7ano-areas-volumes.js", CTRL_AV, "vol", "V = a · b · c &nbsp;•&nbsp; V<sub>cubo</sub> = a<sup>3</sup>", "Cada degrau nas unidades cúbicas multiplica ou divide por 1 000!"),
    "mod-128-129": ("Situações-problema envolvendo volume", "Cálculo de volumes compostos, empilhamento de caixas e alterações de escala.", "lab-7ano-areas-volumes.js", CTRL_AV, "vol", "Dobrar arestas ⇒ Volume × 8 (2³)", "Converta todas as dimensões para a mesma unidade linear antes de multiplicar."),
    "mod-130":     ("Volume e capacidade", "Equivalência fundamental entre volume (m³, dm³, cm³) e capacidade (L, mL).", "lab-7ano-areas-volumes.js", CTRL_AV, "cap", "1 dm³ = 1 L &nbsp;•&nbsp; 1 m³ = 1 000 L &nbsp;•&nbsp; 1 cm³ = 1 mL", "Essencial para problemas de piscinas, aquários e reservatórios."),
    "mod-131-132": ("Probabilidade — introdução", "Experimentos aleatórios, espaço amostral (Ω), evento e fórmula de Laplace.", "lab-7ano-prob-estat.js", CTRL_PE, "prob", "P(E) = Casos favoráveis / Casos possíveis", "A probabilidade varia sempre de 0 (impossível) a 1 ou 100% (certo)."),
    "mod-133-134": ("Experimentos envolvendo probabilidade", "Frequência relativa experimental vs. probabilidade teórica em dados, moedas e urnas.", "lab-7ano-prob-estat.js", CTRL_PE, "prob", "Quanto mais repetições, mais f<sub>rel</sub> → P<sub>teórica</sub>", "Eventos complementares somam 1: P(não E) = 1 − P(E)."),
    "mod-135":     ("Situações-problema de probabilidade", "Análise de jogos justos, sorteios em urnas e representação fracionária/percentual.", "lab-7ano-prob-estat.js", CTRL_PE, "prob", "P(E) em fração irredutível, decimal ou %", "Liste o espaço amostral com cuidado para não duplicar nem omitir casos."),
    "mod-136-137": ("Estatística: população e amostras", "Diferença entre pesquisa censitária e amostral, variáveis qualitativas e quantitativas.", "lab-7ano-prob-estat.js", CTRL_PE, "medidas", "Censo = toda a população • Amostra = subconjunto representativo", "Uma boa amostra evita vieses e permite estimar o comportamento do todo."),
    "mod-138-139": ("Gráfico de setores", "Construção e leitura de gráficos de pizza relacionando porcentagem e ângulo central (360°).", "lab-7ano-prob-estat.js", CTRL_PE, "prob", "Ângulo = (p / 100) · 360°", "Ex.: 25% = 90°; 50% = 180°; 10% = 36°."),
    "mod-140":     ("Aplicação de pesquisa estatística", "Etapas da pesquisa: coleta, tabulação de frequências absoluta e relativa e comunicação.", "lab-7ano-prob-estat.js", CTRL_PE, "medidas", "f<sub>relativa</sub> = (f<sub>absoluta</sub> / Total) × 100%", "A soma das frequências relativas fecha sempre em 100%."),
    "mod-141-142": ("Gráfico de barras e colunas", "Comparação de categorias discretas, leitura de escalas e atenção a eixos truncados.", "lab-7ano-prob-estat.js", CTRL_PE, "medidas", "Altura/comprimento proporcional à frequência", "Verifique sempre se o eixo começa no zero para evitar distorção visual."),
    "mod-143-144": ("Gráfico de linhas", "Análise de tendências, crescimento, queda e variação ao longo do tempo.", "lab-7ano-prob-estat.js", CTRL_PE, "linhas", "Inclinação maior = variação mais rápida", "Ideal para séries temporais (meses, anos, horas)."),
    "mod-145":     ("Comparações de gráficos", "Escolha do gráfico mais adequado para cada tipo de dado e leitura crítica na mídia.", "lab-7ano-prob-estat.js", CTRL_PE, "linhas", "Partes de 100% → Setores • Tempo → Linhas • Categorias → Colunas", "Um gráfico bem escolhido comunica o padrão em segundos."),
    "mod-146-147": ("Média aritmética e média ponderada", "Cálculo do ponto de equilíbrio (média simples) e média com pesos distintos.", "lab-7ano-prob-estat.js", CTRL_PE, "medidas", "M = (Σx<sub>i</sub>)/n &nbsp;•&nbsp; M<sub>p</sub> = (Σ p<sub>i</sub>·x<sub>i</sub>) / (Σ p<sub>i</sub>)", "A média é sensível a valores extremos (outliers)."),
    "mod-148-149": ("Mediana e moda", "Mediana (valor central da lista ordenada) e moda (valor mais frequente).", "lab-7ano-prob-estat.js", CTRL_PE, "medidas", "Ordene os dados! Par: média dos 2 centrais", "Um conjunto pode ser amodal (sem moda) ou multimodal."),
    "mod-150":     ("Amplitude de dados", "Medida de dispersão que indica o espalhamento do conjunto: Máximo − Mínimo.", "lab-7ano-prob-estat.js", CTRL_PE, "medidas", "Amplitude = x<sub>máx</sub> − x<sub>mín</sub>", "Dois conjuntos podem ter a mesma média e amplitudes muito diferentes!"),
    "geo-mod-25":  ("Ângulos em polígonos (I)", "Decomposição em (n − 2) triângulos e fórmula da soma dos ângulos internos Sᵢ.", "lab-7ano-geo-poligonos-circ.js", CTRL_G7, "poligono", "S<sub>i</sub> = (n − 2) · 180°", "Triângulo: 180° • Quadrilátero: 360° • Pentágono: 540° • Hexágono: 720°."),
    "geo-mod-26":  ("Ângulos em polígonos (II)", "Ângulos internos e externos em polígonos regulares e soma Sₑ = 360°.", "lab-7ano-geo-poligonos-circ.js", CTRL_G7, "poligono", "a<sub>i</sub> = S<sub>i</sub> / n &nbsp;•&nbsp; a<sub>e</sub> = 360° / n", "Em qualquer vértice, aᵢ + aₑ = 180°."),
    "geo-mod-27":  ("Quadriláteros especiais (I)", "Paralelogramos: retângulo, losango e quadrado — propriedades de lados, ângulos e diagonais.", "lab-7ano-geo-poligonos-circ.js", CTRL_G7, "poligono", "Todo quadrado é retângulo e losango ao mesmo tempo!", "Em todo paralelogramo, as diagonais cortam-se ao meio."),
    "geo-mod-28":  ("Quadriláteros especiais (II)", "Trapézios (retângulo, isósceles e escaleno) e soma dos ângulos internos = 360°.", "lab-7ano-geo-poligonos-circ.js", CTRL_G7, "poligono", "Trapézio: exatamente 1 par de lados paralelos (bases)", "No trapézio isósceles, os ângulos de cada base são congruentes."),
    "geo-mod-29":  ("Circunferência e seu perímetro", "Raio, diâmetro, número π ≈ 3,14 e comprimento C = 2πr = πd.", "lab-7ano-geo-poligonos-circ.js", CTRL_G7, "circ", "C = 2 · π · r = π · d &nbsp;(π ≈ 3,14)", "A circunferência é o lugar geométrico dos pontos equidistantes do centro."),
    "geo-mod-30":  ("Construção de circunferências e arte", "Composições artísticas, rosáceas e arcos com compasso preservando o raio.", "lab-7ano-geo-poligonos-circ.js", CTRL_G7, "circ", "d(P, O) = r para todo ponto P da circunferência", "A divisão da circunferência em 6 arcos de abertura r gera o hexágono regular!"),
}

JOGOS_L4_L6 = {
    4: dict(fase=4, local="Oficina da Balança",
            desc="A Fenda 4 desequilibrou toda a Oficina da Balança com equações travadas e feixes paralelos fora de ordem! Encare o <strong>Mestre das Balanças</strong> usando retas paralelas + base 60 (Enigma Visual) e equações, sistemas e inequações do 1º grau (Duelo Tático).",
            legenda="Feche a Fenda 4 e desbloqueie a habilidade <em>Balança Quântica</em>."),
    5: dict(fase=5, local="Feira das Proporções",
            desc="A Fenda 5 bagunçou preços, descontos, escalas e barracas triangulares na Feira! Enfrente o <strong>Vendedor de Milagres</strong> usando condição de existência de triângulos (Enigma Visual) e razões, proporções, regra de três, juros e áreas (Duelo Tático).",
            legenda="Feche a Fenda 5 e desbloqueie a habilidade <em>Escala Exata</em>."),
    6: dict(fase=6, local="Observatório Central",
            desc="O Grande Confronto Final! No topo do Observatório Central, o <strong>Arquiteto do Sinal Fantasma</strong> tenta abrir a Fenda Suprema. Combine polígonos regulares e circunferência (Enigma Visual) com volume, capacidade, probabilidade e estatística (Duelo Final) para salvar toda a cidade!",
            legenda="Feche a Fenda 6, conquiste o título <em>Guardião do Sinal</em> e restaure 100% do Mapa Vivo!")
}

if __name__ == "__main__":
    est_path = ROOT / "dados/estrutura-7ano.json"
    est = json.loads(est_path.read_text(encoding="utf-8"))

    total_aulas = 0
    total_revs = 0

    for lv in est["livros"][3:]:
        lv_num = lv["numero"]
        eixo = lv["eixo_tematico"]
        out_dir = ROOT / "7ano" / f"livro-{lv_num}"
        out_dir.mkdir(parents=True, exist_ok=True)

        for cap in lv["capitulos"]:
            comp = cap["componente"]
            cnum = cap["numero"]
            ctit = cap["titulo"]

            for b in cap["blocos"]:
                bid = b["id"]
                m = META[bid]
                b["titulo"] = m[0]
                b["subtitulo_curto"] = m[1]
                b["status"] = "pronto"

                cfg = dict(
                    livro=lv_num, comp=comp, cap_num=cnum, cap_titulo=ctit, id=bid,
                    trilha=b["trilha_modulos"], aulas=b["aulas"], ref=b["referencia_oficial"],
                    titulo=m[0], subtitulo=m[1],
                    cards=[
                        dict(kicker=f"{comp} • Conceito Central", titulo=m[0], texto=m[1], formula=m[5], nota=m[6]),
                        dict(kicker="Aplicação Prática", titulo="Estratégia de Resolução", texto="Organize os dados, escolha a relação matemática adequada e valide o resultado no contexto:", formula=f"Referência: {b['rotulo_modulos']}", nota="Utilize o Laboratório Interativo na aba seguinte para testar variações e praticar no Modo Desafio.")
                    ],
                    guia_titulo=f"Exemplo Guiado — {m[0]}",
                    guia_enunciado=f"Aplique os conceitos de <strong>{m[0]}</strong> ({b['referencia_oficial']}) seguindo os passos abaixo e confira com o simulador interativo.",
                    passos=[
                        f"<strong>Passo 1 — Identificar os dados e a relação principal:</strong><br/>Usamos a estrutura <span class='m-expr'>{m[5]}</span>.",
                        f"<strong>Passo 2 — Organizar o cálculo passo a passo:</strong><br/>{m[6]}",
                        "<strong>Passo 3 — Conferir unidades, sinais e simplificações:</strong><br/>Verifique se o resultado está na forma mais simples e coerente com o enunciado.",
                        f"<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Pratique variações no Laboratório Interativo e complete o Modo Desafio!</span>"
                    ],
                    lab_titulo=f"Laboratório Interativo — {m[0]}",
                    lab_desc=m[1],
                    lab_controls=m[3],
                    lab_op=m[4],
                    lab_js=m[2],
                )
                (out_dir / f"{bid}.html").write_text(render_aula(cfg), encoding="utf-8")
                total_aulas += 1

            rev = cap["revisao"]
            rev["status"] = "pronto"
            jg = JOGOS_L4_L6[lv_num] if rev.get("tem_jogo") else None
            rcfg = dict(
                livro=lv_num, eixo=eixo, comp=comp, cap_num=cnum, cap_titulo=ctit,
                rev_id=rev["id"], ref=cap["referencia_oficial"],
                roteiros=[
                    f"Explique com suas palavras as ideias centrais de {ctit} e dê um exemplo resolvido.",
                    f"Liste as fórmulas ou propriedades mais importantes de {ctit} e quando aplicar cada uma.",
                    f"Crie um problema contextualizado envolvendo {ctit} e resolva-o passo a passo."
                ],
                jogo=jg
            )
            (out_dir / f"{rev['id']}.html").write_text(render_revisao(rcfg), encoding="utf-8")
            total_revs += 1

    est_path.write_text(json.dumps(est, ensure_ascii=False, indent=2), encoding="utf-8")
    (ROOT / "dados/estrutura-7ano.js").write_text("window.CMAT_ESTRUTURA = " + json.dumps(est, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Livros 4, 5 e 6 gerados com sucesso: {total_aulas} aulas + {total_revs} revisões! estrutura-7ano 100% PRONTO!")
