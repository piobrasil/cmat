# -*- coding: utf-8 -*-
"""Gerador das páginas oficiais do 7º Ano — Livro 2 (Matemática Caps. 6–9 + Geometria Cap. 2)."""
from pathlib import Path
from gerar_7ano_l1 import ROOT, render_aula, render_revisao

EIXO2 = "Diversidade em foco"

CTRL_R1 = '''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-r1 ativo" data-op="+">Adição (+)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-r1" data-op="−">Subtração (−)</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>1ª Fração</span><span class="ctrl-val" id="val-r1-f1">1/2</span></div>
                  <input type="range" id="rng-r1-n1" min="-5" max="5" step="1" value="1" />
                  <input type="range" id="rng-r1-d1" min="2" max="8" step="1" value="2" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>2ª Fração</span><span class="ctrl-val purple" id="val-r1-f2">1/3</span></div>
                  <input type="range" id="rng-r1-n2" class="range-purple" min="-5" max="5" step="1" value="1" />
                  <input type="range" id="rng-r1-d2" class="range-purple" min="2" max="8" step="1" value="3" />
                </div>'''

CTRL_R2 = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-r2 {'ativo' if op=='mul' else ''}" data-op="mul">Multiplicação (·)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-r2 {'ativo' if op=='div' else ''}" data-op="div">Divisão (÷)</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>1ª Fração</span><span class="ctrl-val" id="val-r2-f1">2/3</span></div>
                  <input type="range" id="rng-r2-n1" min="1" max="5" step="1" value="2" />
                  <input type="range" id="rng-r2-d1" min="2" max="6" step="1" value="3" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>2ª Fração</span><span class="ctrl-val purple" id="val-r2-f2">3/4</span></div>
                  <input type="range" id="rng-r2-n2" class="range-purple" min="1" max="5" step="1" value="3" />
                  <input type="range" id="rng-r2-d2" class="range-purple" min="2" max="6" step="1" value="4" />
                </div>'''

CTRL_R3 = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-r3 {'ativo' if op=='fracqtd' else ''}" data-op="fracqtd">Fração de Quantidade</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-r3 {'ativo' if op=='potneg' else ''}" data-op="potneg">Potência em ℚ</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Numerador (a)</span><span class="ctrl-val" id="val-r3-a">2</span></div>
                  <input type="range" id="rng-r3-a" min="1" max="5" step="1" value="2" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Denominador (b)</span><span class="ctrl-val purple" id="val-r3-b">3</span></div>
                  <input type="range" id="rng-r3-b" class="range-purple" min="2" max="6" step="1" value="3" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Expoente inteiro (n)</span><span class="ctrl-val" id="val-r3-e">-2</span></div>
                  <input type="range" id="rng-r3-e" min="-3" max="3" step="1" value="-2" />
                </div>'''

CTRL_R4 = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Mantissa (1 ≤ a &lt; 10)</span><span class="ctrl-val" id="val-nc-m">4,5</span></div>
                  <input type="range" id="rng-nc-m" min="1" max="9.5" step="0.5" value="4.5" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Expoente da base 10</span><span class="ctrl-val purple" id="val-nc-e">4</span></div>
                  <input type="range" id="rng-nc-e" class="range-purple" min="-5" max="6" step="1" value="4" />
                </div>'''

CTRL_TR = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-tr {'ativo' if op=='trans' else ''}" data-op="trans">Translação</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-tr {'ativo' if op=='rot' else ''}" data-op="rot">Rotação</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-tr {'ativo' if op=='refl' else ''}" data-op="refl">Reflexão</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-tr {'ativo' if op=='comb' else ''}" data-op="comb">Combinada</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Vetor Δx</span><span class="ctrl-val" id="val-tr-dx">+3</span></div>
                  <input type="range" id="rng-tr-dx" min="-5" max="4" step="1" value="3" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Vetor Δy</span><span class="ctrl-val purple" id="val-tr-dy">−2</span></div>
                  <input type="range" id="rng-tr-dy" class="range-purple" min="-4" max="3" step="1" value="-2" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Ângulo de Rotação</span><span class="ctrl-val" id="val-tr-ang">90°</span></div>
                  <input type="range" id="rng-tr-ang" min="90" max="270" step="90" value="90" />
                </div>'''

AULAS_L2 = [
    # Cap 6 - Números racionais (I)
    dict(livro=2, comp="Matemática", cap_num=6, cap_titulo="Números racionais (I)", id="mod-26-27", trilha="Módulos 26–27", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 26 e 27", titulo="Introdução aos números racionais",
         subtitulo="Definição do conjunto ℚ, conversão entre fração e decimal, oposto, módulo e localização na reta numérica.",
         cards=[
             dict(kicker="O Conjunto ℚ", titulo="Razão entre Inteiros", texto="Todo número que pode ser escrito na forma de fração a/b (com a, b ∈ ℤ e b ≠ 0) é um número racional:", formula="ℚ = { a/b | a ∈ ℤ, b ∈ ℤ* }", nota="Todo inteiro é racional (ℕ ⊂ ℤ ⊂ ℚ), pois n = n/1. Decimais exatos e dízimas periódicas pertencem a ℚ."),
             dict(kicker="Representação na Reta", titulo="Fração ↔ Decimal", texto="Para localizar uma fração na reta numérica, dividimos o numerador pelo denominador:", formula="−3/4 = −0,75 &nbsp;•&nbsp; 5/2 = +2,5", nota="Números racionais negativos ficam à esquerda do zero; entre dois racionais quaisquer existem infinitos outros racionais.")
         ],
         guia_titulo="Localizando e Comparando Racionais",
         guia_enunciado="Ordene em ordem crescente os números racionais <strong>−3/4, +0,5, −1,2 e −1/5</strong>.",
         passos=[
             "<strong>Passo 1 — Converter todos para a forma decimal:</strong><br/><span class='m-expr'>−3/4 = −0,75</span> e <span class='m-expr'>−1/5 = −0,20</span>.",
             "<strong>Passo 2 — Comparar os negativos (quem tem maior módulo fica mais à esquerda):</strong><br/><span class='m-expr'>−1,2 < −0,75 < −0,20</span>.",
             "<strong>Passo 3 — Incluir o número positivo à direita:</strong><br/><span class='m-expr'>−1,2 < −3/4 < −1/5 < +0,5</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Ordem crescente: −1,2 < −3/4 < −1/5 < +0,5.</span>"
         ],
         lab_titulo="Reta Numérica Racional e Frações Equivalentes", lab_desc="Explore frações positivas e negativas, sua equivalência pelo MMC e sua posição exata na reta.",
         lab_controls=CTRL_R1, lab_js="lab-7ano-racionais1.js"),

    dict(livro=2, comp="Matemática", cap_num=6, cap_titulo="Números racionais (I)", id="mod-28-29", trilha="Módulos 28–29", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 28 e 29", titulo="Adição e subtração de números racionais",
         subtitulo="Soma e diferença de frações com denominadores iguais e diferentes (usando MMC) e regra de sinais em ℚ.",
         cards=[
             dict(kicker="Denominadores Diferentes", titulo="Redução ao Mesmo Denominador (MMC)", texto="Para somar ou subtrair frações de denominadores distintos, encontramos frações equivalentes pelo MMC:", formula="<span class='frac'><span class='num'>a</span><span class='den'>b</span></span> + <span class='frac'><span class='num'>c</span><span class='den'>d</span></span> ⇒ MMC(b, d)", nota="Divide o MMC pelo denominador antigo e multiplica pelo numerador; ao final, simplifique sempre!"),
             dict(kicker="Sinais em ℚ", titulo="Mesma Regra de ℤ", texto="A eliminação de parênteses segue exatamente a regra de sinais dos inteiros:", formula="(−3/4) − (−1/2) = −3/4 + 2/4 = −1/4", nota="Também é possível operar convertendo ambas as parcelas para decimais exatos.")
         ],
         guia_titulo="Soma Algébrica de Frações com Sinais",
         guia_enunciado="Calcule <strong>(−2/3) + (+5/6) − (+1/4)</strong> na forma irredutível.",
         passos=[
             "<strong>Passo 1 — Calcular o MMC dos denominadores:</strong><br/><span class='m-expr'>MMC(3, 6, 4) = 12</span>.",
             "<strong>Passo 2 — Converter para frações equivalentes de denominador 12:</strong><br/><span class='m-expr'>−8/12 + 10/12 − 3/12</span>.",
             "<strong>Passo 3 — Somar os numeradores:</strong><br/><span class='m-expr'>(−8 + 10 − 3) / 12 = −1/12</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado irredutível: −1/12.</span>"
         ],
         lab_titulo="Calculadora Visual de Soma e Subtração em ℚ", lab_desc="Ajuste numeradores e denominadores e observe o MMC automático e a simplificação.",
         lab_controls=CTRL_R1, lab_js="lab-7ano-racionais1.js"),

    dict(livro=2, comp="Matemática", cap_num=6, cap_titulo="Números racionais (I)", id="mod-30", trilha="Módulo 30", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulo 30", titulo="Situações-problema com racionais (I)",
         subtitulo="Modelagem de problemas envolvendo partes de um todo, saldos fracionários e complemento para o inteiro (1).",
         cards=[
             dict(kicker="O Inteiro como Unidade", titulo="Complemento para 1", texto="Quando somamos frações que representam partes de um mesmo todo, o que falta para completar o inteiro é 1 − soma:", formula="Restante = 1 − (parte<sub>1</sub> + parte<sub>2</sub>)", nota="Exemplo: se já percorremos 3/8 e 1/4 = 2/8 da viagem (total 5/8), faltam 3/8."),
             dict(kicker="Estratégia de Resolução", titulo="Unidade Comum", texto="Antes de somar ou subtrair medidas racionais, garanta que todas estejam na mesma unidade e no mesmo denominador:", formula="1/2 h + 1/4 h = 3/4 h = 45 min", nota="Sempre verifique se a resposta final faz sentido no contexto do problema.")
         ],
         guia_titulo="Partilha de Orçamento Mensal",
         guia_enunciado="Lucas usou <strong>1/3</strong> da sua mesada em transporte e <strong>2/5</strong> em alimentação. Que fração da mesada sobrou?",
         passos=[
             "<strong>Passo 1 — Somar as frações gastas:</strong><br/><span class='m-expr'>1/3 + 2/5 = 5/15 + 6/15 = 11/15</span>.",
             "<strong>Passo 2 — Subtrair do inteiro (1 = 15/15):</strong><br/><span class='m-expr'>15/15 − 11/15 = 4/15</span>.",
             "<strong>Passo 3 — Verificar se é irredutível:</strong><br/>MDC(4, 15) = 1, logo 4/15 já está simplificada.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Sobrou 4/15 da mesada.</span>"
         ],
         lab_titulo="Laboratório de Soma e Subtração de Frações", lab_desc="Teste combinações de frações e pratique problemas no Modo Desafio.",
         lab_controls=CTRL_R1, lab_js="lab-7ano-racionais1.js"),

    # Cap 7 - Números racionais (II)
    dict(livro=2, comp="Matemática", cap_num=7, cap_titulo="Números racionais (II)", id="mod-31-32", trilha="Módulos 31–32", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 31 e 32", titulo="Multiplicação de números racionais",
         subtitulo="Produto de frações, técnica do cancelamento cruzado antes de multiplicar e regra de sinais.",
         cards=[
             dict(kicker="Produto de Frações", titulo="Numerador × Numerador, Denominador × Denominador", texto="Na multiplicação de frações NÃO é preciso tirar MMC:", formula="<span class='frac'><span class='num'>a</span><span class='den'>b</span></span> · <span class='frac'><span class='num'>c</span><span class='den'>d</span></span> = <span class='frac'><span class='num'>a · c</span><span class='den'>b · d</span></span>", nota="Aplicamos a mesma regra de sinais de ℤ: sinais iguais (+), sinais diferentes (−)."),
             dict(kicker="Técnica do Cancelamento", titulo="Simplifique Antes de Multiplicar", texto="Podemos dividir qualquer numerador e qualquer denominador por um fator comum antes de efetuar o produto:", formula="(4/9) · (3/8) = (1/3) · (1/2) = 1/6", nota="O cancelamento evita contas com números grandes e já entrega a fração irredutível!")
         ],
         guia_titulo="Multiplicação com Cancelamento e Sinais",
         guia_enunciado="Calcule <strong>(−5/12) · (+8/15)</strong> usando a técnica do cancelamento.",
         passos=[
             "<strong>Passo 1 — Definir o sinal final:</strong><br/>(−) · (+) = <strong>−</strong>.",
             "<strong>Passo 2 — Cancelar 5 com 15 (÷5) e 8 com 12 (÷4):</strong><br/><span class='m-expr'>5→1, 15→3</span> e <span class='m-expr'>8→2, 12→3</span>.",
             "<strong>Passo 3 — Multiplicar os fatores simplificados:</strong><br/><span class='m-expr'>−(1 · 2) / (3 · 3) = −2/9</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Produto irredutível: −2/9.</span>"
         ],
         lab_titulo="Modelo de Área da Multiplicação de Frações", lab_desc="Veja geometricamente a fração de uma fração na grade retangular e sua simplificação.",
         lab_controls=CTRL_R2("mul"), lab_op="mul", lab_js="lab-7ano-racionais2.js"),

    dict(livro=2, comp="Matemática", cap_num=7, cap_titulo="Números racionais (II)", id="mod-33-34", trilha="Módulos 33–34", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 33 e 34", titulo="Divisão de números racionais",
         subtitulo="Número inverso (recíproco) e divisão de frações multiplicando a primeira pelo inverso da segunda.",
         cards=[
             dict(kicker="Número Inverso", titulo="Produto Igual a +1", texto="Dois números racionais não nulos são inversos quando seu produto é +1:", formula="inverso(−3/5) = −5/3 &nbsp;pois&nbsp; (−3/5)·(−5/3) = +1", nota="Atenção: o inverso mantém o sinal! Zero não possui inverso."),
             dict(kicker="Regra da Divisão", titulo="Mantém a 1ª e Multiplica pelo Inverso da 2ª", texto="Para dividir a/b por c/d (com c ≠ 0):", formula="<span class='frac'><span class='num'>a</span><span class='den'>b</span></span> ÷ <span class='frac'><span class='num'>c</span><span class='den'>d</span></span> = <span class='frac'><span class='num'>a</span><span class='den'>b</span></span> · <span class='frac'><span class='num'>d</span><span class='den'>c</span></span>", nota="Após inverter a segunda fração, use cancelamento e regra de sinais normalmente.")
         ],
         guia_titulo="Divisão de Frações Negativas",
         guia_enunciado="Calcule <strong>(−7/8) ÷ (−14/12)</strong> na forma irredutível.",
         passos=[
             "<strong>Passo 1 — Trocar a divisão por multiplicação pelo inverso:</strong><br/><span class='m-expr'>(−7/8) · (−12/14)</span>.",
             "<strong>Passo 2 — Definir o sinal:</strong><br/>(−) · (−) = <strong>+</strong>.",
             "<strong>Passo 3 — Cancelar 7 com 14 (÷7) e 12 com 8 (÷4):</strong><br/><span class='m-expr'>+(1/2) · (3/2) = +3/4</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Quociente irredutível: +3/4.</span>"
         ],
         lab_titulo="Laboratório de Divisão de Frações (Inverso)", lab_desc="Acompanhe passo a passo a inversão da segunda fração e a simplificação automática.",
         lab_controls=CTRL_R2("div"), lab_op="div", lab_js="lab-7ano-racionais2.js"),

    dict(livro=2, comp="Matemática", cap_num=7, cap_titulo="Números racionais (II)", id="mod-35", trilha="Módulo 35", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulo 35", titulo="Situações-problema com racionais (II)",
         subtitulo="Resolução de problemas práticos envolvendo multiplicação ('fração de fração') e divisão ('quantas vezes cabe').",
         cards=[
             dict(kicker="Quando Multiplicar?", titulo="Fração de uma Fração", texto="Quando calculamos uma parte de outra parte (ex.: 2/3 de 3/4 de um terreno), multiplicamos as frações:", formula="(2/3) de (3/4) = (2/3) · (3/4) = 1/2", nota="A preposição 'de' entre frações traduz-se em multiplicação."),
             dict(kicker="Quando Dividir?", titulo="Repartição em Porções Fracionárias", texto="Quando perguntamos quantas porções de tamanho c/d cabem em um total a/b, dividimos:", formula="Nº de porções = Total ÷ Tamanho de cada porção", nota="Exemplo: quantos frascos de 1/5 L enchem com 3 L? 3 ÷ (1/5) = 3 · 5 = 15 frascos.")
         ],
         guia_titulo="Enchendo Garrafas com Frações de Litro",
         guia_enunciado="Um galão contém <strong>9/2 litros</strong> de suco. Quantos copos de <strong>3/8 de litro</strong> podem ser enchidos totalmente?",
         passos=[
             "<strong>Passo 1 — Montar a divisão:</strong><br/><span class='m-expr'>(9/2) ÷ (3/8)</span>.",
             "<strong>Passo 2 — Multiplicar pelo inverso:</strong><br/><span class='m-expr'>(9/2) · (8/3)</span>.",
             "<strong>Passo 3 — Cancelar 9 com 3 (= 3) e 8 com 2 (= 4):</strong><br/><span class='m-expr'>3 · 4 = 12</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Podem ser enchidos 12 copos.</span>"
         ],
         lab_titulo="Simulador de Multiplicação e Divisão em ℚ", lab_desc="Alterne entre multiplicação e divisão e encare o Modo Desafio.",
         lab_controls=CTRL_R2("div"), lab_op="div", lab_js="lab-7ano-racionais2.js"),

    # Cap 8 - Números racionais (III)
    dict(livro=2, comp="Matemática", cap_num=8, cap_titulo="Números racionais (III)", id="mod-36-37", trilha="Módulos 36–37", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 36 e 37", titulo="Fração de uma quantidade",
         subtitulo="Cálculo da parte a partir do todo (a/b de N) e problema inverso: descobrir o todo conhecendo uma fração dele.",
         cards=[
             dict(kicker="Problema Direto", titulo="Calcular a/b de um Total N", texto="Dividimos o total N em b partes iguais e tomamos a dessas partes:", formula="(a/b) de N = (N ÷ b) · a", nota="Exemplo: 3/5 de 45 = (45 ÷ 5) · 3 = 9 · 3 = 27."),
             dict(kicker="Problema Inverso", titulo="Descobrir o Total Conhecendo a Parte", texto="Se a/b do total vale P, primeiro encontramos 1 parte (P ÷ a) e depois multiplicamos por b:", formula="Total = (P ÷ a) · b = P ÷ (a/b)", nota="Exemplo: se 2/5 valem 18, então 1/5 vale 9 e o total (5/5) vale 45.")
         ],
         guia_titulo="Descobrindo o Total a Partir de uma Fração",
         guia_enunciado="Em uma corrida, quando um atleta percorreu <strong>3/7</strong> do trajeto, havia completado <strong>15 km</strong>. Qual é a distância total da prova?",
         passos=[
             "<strong>Passo 1 — Descobrir quanto vale 1/7 do trajeto:</strong><br/>Se 3 partes valem 15 km, então 1 parte vale <span class='m-expr'>15 ÷ 3 = 5 km</span>.",
             "<strong>Passo 2 — Calcular o total (7 partes):</strong><br/><span class='m-expr'>7 · 5 km = 35 km</span>.",
             "<strong>Passo 3 — Conferir:</strong><br/><span class='m-expr'>3/7 de 35 = (35 ÷ 7) · 3 = 5 · 3 = 15 km</span> (conferido!).",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Distância total da prova: 35 km.</span>"
         ],
         lab_titulo="Barras de Fração de Quantidade", lab_desc="Visualize o inteiro dividido em b blocos iguais e veja quantas unidades correspondem a a/b.",
         lab_controls=CTRL_R3("fracqtd"), lab_op="fracqtd", lab_js="lab-7ano-racionais3.js"),

    dict(livro=2, comp="Matemática", cap_num=8, cap_titulo="Números racionais (III)", id="mod-38-39", trilha="Módulos 38–39", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 38 e 39", titulo="Potenciação de números racionais",
         subtitulo="Potência de frações e decimais positivos e negativos, paridade do expoente e propriedades operatórias.",
         cards=[
             dict(kicker="Potência de Fração", titulo="Eleva Numerador e Denominador", texto="Para elevar uma fração a um expoente natural n, elevamos o numerador e o denominador a n:", formula="(<span class='frac'><span class='num'>a</span><span class='den'>b</span></span>)<sup>n</sup> = <span class='frac'><span class='num'>a<sup>n</sup></span><span class='den'>b<sup>n</sup></span></span>", nota="Mantém a regra de sinais: base negativa com expoente par (+) e com expoente ímpar (−)."),
             dict(kicker="Potência de Decimal", titulo="Contagem de Casas Decimais", texto="Podemos converter o decimal para fração ou multiplicar o número de casas decimais pelo expoente:", formula="(0,3)<sup>2</sup> = (3/10)<sup>2</sup> = 9/100 = 0,09", nota="Cuidado: (0,2)³ = 0,008 (3 casas decimais, não 0,6!).")
         ],
         guia_titulo="Potências de Frações e Decimais",
         guia_enunciado="Calcule <strong>(−2/3)<sup>3</sup> + (1/3)<sup>2</sup></strong>.",
         passos=[
             "<strong>Passo 1 — Calcular (−2/3)³:</strong><br/>Expoente ímpar: <span class='m-expr'>−8/27</span>.",
             "<strong>Passo 2 — Calcular (1/3)²:</strong><br/><span class='m-expr'>+1/9</span>.",
             "<strong>Passo 3 — Somar reduzindo ao denominador 27:</strong><br/><span class='m-expr'>−8/27 + 3/27 = −5/27</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado final: −5/27.</span>"
         ],
         lab_titulo="Laboratório de Potências em ℚ", lab_desc="Altere numerador, denominador e expoente (positivo, zero ou negativo) para ver o passo a passo.",
         lab_controls=CTRL_R3("potneg"), lab_op="potneg", lab_js="lab-7ano-racionais3.js"),

    dict(livro=2, comp="Matemática", cap_num=8, cap_titulo="Números racionais (III)", id="mod-40", trilha="Módulo 40", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulo 40", titulo="Potência com expoente inteiro negativo",
         subtitulo="Significado da inversão da base no expoente negativo e potências de 10 com expoente negativo.",
         cards=[
             dict(kicker="Expoente Negativo", titulo="Inverte a Base e Troca o Sinal do Expoente", texto="Para qualquer racional não nulo a/b e inteiro positivo n:", formula="(<span class='frac'><span class='num'>a</span><span class='den'>b</span></span>)<sup>−n</sup> = (<span class='frac'><span class='num'>b</span><span class='den'>a</span></span>)<sup>n</sup> &nbsp;•&nbsp; a<sup>−n</sup> = <span class='frac'><span class='num'>1</span><span class='den'>a<sup>n</sup></span></span>", nota="ERRO COMUM: o expoente negativo NÃO deixa o resultado negativo — ele apenas inverte a base!"),
             dict(kicker="Potências de 10", titulo="Ponte para a Notação Científica", texto="Potências negativas de 10 representam décimos, centésimos, milésimos...:", formula="10<sup>−1</sup> = 0,1 &nbsp;•&nbsp; 10<sup>−2</sup> = 0,01 &nbsp;•&nbsp; 10<sup>−3</sup> = 0,001", nota="O expoente −n indica exatamente n casas decimais após a vírgula.")
         ],
         guia_titulo="Calculando com Expoentes Negativos",
         guia_enunciado="Calcule o valor de <strong>(2/5)<sup>−2</sup> + 4<sup>−1</sup></strong>.",
         passos=[
             "<strong>Passo 1 — Inverter a base da primeira potência:</strong><br/><span class='m-expr'>(2/5)<sup>−2</sup> = (5/2)<sup>2</sup> = 25/4</span>.",
             "<strong>Passo 2 — Inverter a base da segunda potência:</strong><br/><span class='m-expr'>4<sup>−1</sup> = 1/4</span>.",
             "<strong>Passo 3 — Somar as frações de mesmo denominador:</strong><br/><span class='m-expr'>25/4 + 1/4 = 26/4 = 13/2</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado: 13/2 (ou 6,5).</span>"
         ],
         lab_titulo="Inversor de Potências com Expoente Negativo", lab_desc="Deslize o expoente para valores negativos (−1, −2, −3) e observe a inversão imediata da fração.",
         lab_controls=CTRL_R3("potneg"), lab_op="potneg", lab_js="lab-7ano-racionais3.js"),

    # Cap 9 - Números racionais (IV)
    dict(livro=2, comp="Matemática", cap_num=9, cap_titulo="Números racionais (IV)", id="mod-41-42", trilha="Módulos 41–42", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 41 e 42", titulo="Notação científica",
         subtitulo="Escrita padronizada a · 10ⁿ (1 ≤ a < 10) para grandezas astronômicas e microscópicas.",
         cards=[
             dict(kicker="Forma Padrão", titulo="Mantissa × Potência de 10", texto="Um número está em notação científica quando escrito como produto de uma mantissa a por uma potência de 10:", formula="N = a · 10<sup>n</sup> &nbsp;&nbsp;(1 ≤ a &lt; 10, &nbsp;n ∈ ℤ)", nota="Apenas UM algarismo não nulo (de 1 a 9) pode ficar antes da vírgula!"),
             dict(kicker="Sinal do Expoente", titulo="Grandes (+) vs. Pequenos (−)", texto="Números maiores ou iguais a 10 têm expoente positivo; números entre 0 e 1 têm expoente negativo:", formula="380 000 = 3,8 · 10<sup>5</sup> &nbsp;•&nbsp; 0,00052 = 5,2 · 10<sup>−4</sup>", nota="Conte quantas casas a vírgula precisou se deslocar para chegar logo após o 1º algarismo significativo.")
         ],
         guia_titulo="Convertendo Escalas Extremas",
         guia_enunciado="Escreva em notação científica: (a) a massa da Terra aproximada em trilhões de toneladas: <strong>5 970 000 000</strong>; (b) o diâmetro de uma célula: <strong>0,000025 m</strong>.",
         passos=[
             "<strong>Passo 1 — Item (a): posicionar a vírgula após o 5:</strong><br/>Obtemos a mantissa <span class='m-expr'>5,97</span> (1 ≤ 5,97 < 10).",
             "<strong>Passo 2 — Contar casas deslocadas para a esquerda:</strong><br/>Foram 9 casas ⇒ <span class='m-expr'>5,97 · 10<sup>9</sup></span>.",
             "<strong>Passo 3 — Item (b): deslocar a vírgula para a direita até 2,5:</strong><br/>Foram 5 casas à direita ⇒ expoente negativo <span class='m-expr'>−5</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>(a) 5,97 · 10⁹ &nbsp;•&nbsp; (b) 2,5 · 10⁻⁵ m.</span>"
         ],
         lab_titulo="Conversor Interativo de Notação Científica", lab_desc="Ajuste a mantissa e o expoente de 10 para ver a transformação imediata entre notação científica e decimal.",
         lab_controls=CTRL_R4, lab_js="lab-7ano-racionais4.js"),

    dict(livro=2, comp="Matemática", cap_num=9, cap_titulo="Números racionais (IV)", id="mod-43-44", trilha="Módulos 43–44", aulas="2 aulas de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 43 e 44", titulo="Radiciação de números racionais",
         subtitulo="Raiz quadrada exata de frações e decimais positivos convertendo decimais para frações decimais.",
         cards=[
             dict(kicker="Raiz de Fração", titulo="Raiz em Cima e em Baixo", texto="Para frações não negativas cujos termos são quadrados perfeitos:", formula="√(<span class='frac'><span class='num'>a</span><span class='den'>b</span></span>) = <span class='frac'><span class='num'>√a</span><span class='den'>√b</span></span>", nota="Exemplo: √(49/81) = 7/9, pois (7/9)² = 49/81. Radicando negativo continua sem raiz em ℚ!"),
             dict(kicker="Raiz de Decimal", titulo="Truque da Fração Decimal", texto="Converta o decimal para fração de denominador 100, 10 000, etc., antes de extrair a raiz:", formula="√0,36 = √(36/100) = 6/10 = 0,6", nota="Repare: o número de casas decimais do resultado é exatamente a METADE das casas do radicando!")
         ],
         guia_titulo="Extraindo Raízes de Frações e Decimais",
         guia_enunciado="Calcule <strong>√(25/64) + √0,09</strong>.",
         passos=[
             "<strong>Passo 1 — Raiz da fração:</strong><br/><span class='m-expr'>√(25/64) = 5/8 = 0,625</span>.",
             "<strong>Passo 2 — Raiz do decimal:</strong><br/><span class='m-expr'>√0,09 = √(9/100) = 3/10 = 0,3</span>.",
             "<strong>Passo 3 — Somar os resultados:</strong><br/><span class='m-expr'>0,625 + 0,300 = 0,925</span> (ou <span class='m-expr'>5/8 + 3/10 = 37/40</span>).",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado: 37/40 (ou 0,925).</span>"
         ],
         lab_titulo="Laboratório de Escalas e Radiciação em ℚ", lab_desc="Explore potências de 10 e pratique raízes de frações e decimais no Modo Desafio.",
         lab_controls=CTRL_R4, lab_js="lab-7ano-racionais4.js"),

    dict(livro=2, comp="Matemática", cap_num=9, cap_titulo="Números racionais (IV)", id="mod-45", trilha="Módulo 45", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulo 45", titulo="Expressões numéricas com racionais",
         subtitulo="Consolidação de todas as operações em ℚ (potências, expoentes negativos, raízes, multiplicação/divisão e soma/subtração).",
         cards=[
             dict(kicker="Roteiro Seguro", titulo="Hierarquia Completa em ℚ", texto="Mantenha disciplina absoluta na ordem de resolução:", formula="1º Potências/Raízes → 2º × e ÷ → 3º + e − (com MMC)", nota="Converta decimais simples para frações quando a expressão misturar frações e decimais."),
             dict(kicker="Simplificação Contínua", titulo="Reduza a Cada Passo", texto="Simplificar frações intermediárias evita denominadores gigantes no final:", formula="(1/2)<sup>−2</sup> − √(9/16) = 4 − 3/4 = 13/4", nota="Confira sempre o sinal de cada parcela ao eliminar parênteses e colchetes.")
         ],
         guia_titulo="Expressão Completa em ℚ",
         guia_enunciado="Calcule <strong>(−1/2)<sup>2</sup> + √(9/16) − 2<sup>−1</sup></strong>.",
         passos=[
             "<strong>Passo 1 — Resolver potências e raiz:</strong><br/><span class='m-expr'>(−1/2)<sup>2</sup> = 1/4</span>, <span class='m-expr'>√(9/16) = 3/4</span> e <span class='m-expr'>2<sup>−1</sup> = 1/2</span>.",
             "<strong>Passo 2 — Substituir na expressão:</strong><br/><span class='m-expr'>1/4 + 3/4 − 1/2</span>.",
             "<strong>Passo 3 — Efetuar as somas com denominador 4:</strong><br/><span class='m-expr'>4/4 − 2/4 = 2/4</span>.",
             "<strong>Passo 4 — Simplificar:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado irredutível: 1/2 (ou 0,5).</span>"
         ],
         lab_titulo="Arena de Consolidação em ℚ", lab_desc="Revise notação científica na tela visual e teste expressões racionais no Modo Desafio.",
         lab_controls=CTRL_R4, lab_js="lab-7ano-racionais4.js"),

    # Geometria Cap 2 - Simetria e transformações (Mód. 6–9)
    dict(livro=2, comp="Geometria", cap_num=2, cap_titulo="Simetria e transformações", id="geo-mod-06", trilha="Geo Módulo 6", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Geometria • Módulo 6", titulo="Simetria de translação",
         subtitulo="Deslocamento rígido de figuras no plano por meio de um vetor (Δx, Δy), preservando medidas, ângulos e orientação.",
         cards=[
             dict(kicker="Isometria de Deslizamento", titulo="Vetor de Translação", texto="Na translação, todos os pontos da figura se movem na mesma direção, mesmo sentido e mesma distância:", formula="P(x, y) &nbsp;→&nbsp; P'(x + Δx, y + Δy)", nota="Δx > 0 move para a direita (Δx < 0 para a esquerda); Δy > 0 move para cima (Δy < 0 para baixo)."),
             dict(kicker="Invariantes", titulo="O que Não Muda?", texto="A translação é uma isometria direta: a figura imagem é 100% congruente à original e mantém a mesma orientação:", formula="AB = A'B' &nbsp;•&nbsp; Ângulos preservados &nbsp;•&nbsp; Lados paralelos", nota="Muito usada em frisos arquitetônicos, animações digitais e programação de jogos 2D.")
         ],
         guia_titulo="Transladando um Triângulo no Plano",
         guia_enunciado="Transladar o triângulo de vértices <strong>A(1, 2), B(3, 2) e C(1, 5)</strong> pelo vetor <strong>(−4, +1)</strong>.",
         passos=[
             "<strong>Passo 1 — Aplicar (x − 4, y + 1) em A:</strong><br/><span class='m-expr'>A'(1−4, 2+1) = A'(−3, 3)</span>.",
             "<strong>Passo 2 — Aplicar em B:</strong><br/><span class='m-expr'>B'(3−4, 2+1) = B'(−1, 3)</span>.",
             "<strong>Passo 3 — Aplicar em C:</strong><br/><span class='m-expr'>C'(1−4, 5+1) = C'(−3, 6)</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Vértices: A'(−3, 3), B'(−1, 3) e C'(−3, 6).</span>"
         ],
         lab_titulo="Laboratório de Translação no Plano Cartesiano", lab_desc="Ajuste Δx e Δy e observe o vetor pontilhado deslocando a peça azul para a posição verde.",
         lab_controls=CTRL_TR("trans"), lab_op="trans", lab_js="lab-7ano-geo-transformacoes.js"),

    dict(livro=2, comp="Geometria", cap_num=2, cap_titulo="Simetria e transformações", id="geo-mod-07", trilha="Geo Módulo 7", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Geometria • Módulo 7", titulo="Simetria de rotação",
         subtitulo="Giro rígido de figuras em torno de um centro O por ângulos notáveis (90°, 180° e 270°) nos sentidos horário e anti-horário.",
         cards=[
             dict(kicker="Elementos da Rotação", titulo="Centro, Ângulo e Sentido", texto="Toda rotação fica definida por um centro O, um ângulo α e o sentido (anti-horário + ou horário −):", formula="90° anti-horário: (x, y) → (−y, x)", nota="180°: (x, y) → (−x, −y) • 270° anti-horário (= 90° horário): (x, y) → (y, −x)."),
             dict(kicker="Distância Constante", titulo="Arcos de Circunferência", texto="Cada ponto P e sua imagem P' estão à mesma distância do centro de rotação O:", formula="OP = OP' &nbsp;e&nbsp; m(PÔP') = α", nota="Cata-ventos, engrenagens e rosáceas de vitrais são exemplos clássicos de simetria rotacional.")
         ],
         guia_titulo="Girando um Ponto em 90° Anti-Horário",
         guia_enunciado="Gire o ponto <strong>P(4, 1)</strong> em <strong>90° no sentido anti-horário</strong> em torno da origem e depois mais <strong>90°</strong> no mesmo sentido.",
         passos=[
             "<strong>Passo 1 — Primeiro giro de 90° anti-horário (x, y) → (−y, x):</strong><br/><span class='m-expr'>P(4, 1) → P<sub>1</sub>(−1, 4)</span> (2º quadrante).",
             "<strong>Passo 2 — Segundo giro de 90° anti-horário:</strong><br/><span class='m-expr'>P<sub>1</sub>(−1, 4) → P<sub>2</sub>(−4, −1)</span> (3º quadrante).",
             "<strong>Passo 3 — Conferir com giro direto de 180°:</strong><br/>90° + 90° = 180° ⇒ <span class='m-expr'>(4, 1) → (−4, −1)</span> (exatamente igual!).",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>P₁(−1, 4) após 90° e P₂(−4, −1) após 180°.</span>"
         ],
         lab_titulo="Simulador de Rotações (90°, 180° e 270°)", lab_desc="Altere o ângulo de rotação para ver a peça girar em torno da origem mantendo seu formato exato.",
         lab_controls=CTRL_TR("rot"), lab_op="rot", lab_js="lab-7ano-geo-transformacoes.js"),

    dict(livro=2, comp="Geometria", cap_num=2, cap_titulo="Simetria e transformações", id="geo-mod-08", trilha="Geo Módulo 8", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Geometria • Módulo 8", titulo="Simetria de reflexão",
         subtitulo="Espelhamento em relação a retas verticais, horizontais e oblíquas (incluindo a bissetriz y = x).",
         cards=[
             dict(kicker="Isometria Inversa", titulo="Espelhamento em uma Reta", texto="A reflexão inverte a orientação da figura (como olhar a mão direita no espelho e ver a mão esquerda):", formula="Eixo y: (−x, y) • Eixo x: (x, −y) • Reta y = x: (y, x)", nota="A reta de reflexão é sempre a mediatriz de qualquer segmento PP'."),
             dict(kicker="Reta Vertical x = k", titulo="Distância ao Espelho", texto="Se o espelho não passa pela origem (por exemplo, x = 2), basta manter a mesma distância perpendicular até a reta:", formula="P(5, 1) está 3 u à direita de x = 2 ⇒ P'(−1, 1)", nota="Conte quantas unidades faltam até o espelho e repita o mesmo salto do outro lado.")
         ],
         guia_titulo="Reflexão na Reta Diagonal y = x",
         guia_enunciado="Obtenha a imagem do segmento de extremidades <strong>A(1, 4)</strong> e <strong>B(3, 5)</strong> ao refleti-lo em relação à reta <strong>y = x</strong>.",
         passos=[
             "<strong>Passo 1 — Lembrar a regra da bissetriz y = x:</strong><br/>Troca a posição de x e y: <span class='m-expr'>(x, y) → (y, x)</span>.",
             "<strong>Passo 2 — Aplicar em A(1, 4):</strong><br/><span class='m-expr'>A'(4, 1)</span>.",
             "<strong>Passo 3 — Aplicar em B(3, 5):</strong><br/><span class='m-expr'>B'(5, 3)</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>O segmento imagem tem extremidades A'(4, 1) e B'(5, 3).</span>"
         ],
         lab_titulo="Espelho Cartesiano de Reflexão", lab_desc="Observe a peça assimétrica em 'L' sendo espelhada no eixo vertical e invertendo sua orientação.",
         lab_controls=CTRL_TR("refl"), lab_op="refl", lab_js="lab-7ano-geo-transformacoes.js"),

    dict(livro=2, comp="Geometria", cap_num=2, cap_titulo="Simetria e transformações", id="geo-mod-09", trilha="Geo Módulo 9", aulas="1 aula de 45 min",
         ref=f"Livro 2 • {EIXO2} • Geometria • Módulo 9", titulo="Combinação de transformações",
         subtitulo="Composição sequencial de translação, rotação e reflexão em pavimentações, mosaicos e design geométrico.",
         cards=[
             dict(kicker="Composição de Isometrias", titulo="A Ordem Importa!", texto="Ao combinar transformações diferentes (como reflexão + translação ou rotação + translação), trocar a ordem pode mudar o resultado final:", formula="T<sub>2</sub>( T<sub>1</sub>(P) ) ≠ T<sub>1</sub>( T<sub>2</sub>(P) ) em geral", nota="Sempre execute passo a passo na ordem exata indicada no enunciado."),
             dict(kicker="Mosaicos e Pavimentações", titulo="Arte com Isometrias", texto="Artistas como M. C. Escher criam padrões que cobrem o plano sem sobras combinando translações, rotações e reflexões:", formula="Reflexão + Translação = Reflexão Deslizante", nota="Todas as peças do mosaico continuam congruentes porque cada passo é uma isometria.")
         ],
         guia_titulo="Sequência de Duas Isometrias",
         guia_enunciado="O ponto <strong>P(2, 3)</strong> sofre primeiro uma <strong>reflexão no eixo y</strong> e, em seguida, uma <strong>translação por (+4, −2)</strong>. Quais são suas coordenadas finais?",
         passos=[
             "<strong>Passo 1 — Reflexão no eixo y:</strong><br/><span class='m-expr'>P(2, 3) → P<sub>1</sub>(−2, 3)</span>.",
             "<strong>Passo 2 — Translação por (+4, −2):</strong><br/><span class='m-expr'>P<sub>2</sub>(−2 + 4, 3 − 2)</span>.",
             "<strong>Passo 3 — Efetuar as somas:</strong><br/><span class='m-expr'>P<sub>2</sub>(2, 1)</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Coordenadas finais: P₂(2, 1).</span>"
         ],
         lab_titulo="Estúdio de Transformações Combinadas", lab_desc="Combine reflexão no eixo y com translação (Δx, Δy) e teste seu raciocínio no Modo Desafio.",
         lab_controls=CTRL_TR("comb"), lab_op="comb", lab_js="lab-7ano-geo-transformacoes.js"),
]

REVISOES_L2 = [
    dict(livro=2, eixo=EIXO2, comp="Matemática", cap_num=6, cap_titulo="Números racionais (I)", rev_id="revisao-cap-06",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 26 a 30",
         roteiros=[
             "Explique por que todo número inteiro pertence a ℚ e dê dois exemplos de racionais entre −1 e 0.",
             "Mostre como somar −3/4 + 5/6 usando MMC e simplificando o resultado.",
             "Se uma pessoa gastou 1/4 e depois 2/5 de seu dinheiro, como descobrimos a fração que restou?"
         ]),
    dict(livro=2, eixo=EIXO2, comp="Matemática", cap_num=7, cap_titulo="Números racionais (II)", rev_id="revisao-cap-07",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 31 a 35",
         roteiros=[
             "Mostre com um exemplo como a técnica do cancelamento facilita a multiplicação de frações.",
             "Qual é a diferença entre o oposto de −3/5 e o inverso de −3/5?",
             "Explique a regra da divisão de frações e crie um problema prático resolvido por divisão."
         ]),
    dict(livro=2, eixo=EIXO2, comp="Matemática", cap_num=8, cap_titulo="Números racionais (III)", rev_id="revisao-cap-08",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 36 a 40",
         roteiros=[
             "Diferencie o cálculo direto (3/5 de 40) do problema inverso (3/5 de um total valem 24).",
             "Por que (2/3)⁻² resulta em 9/4 (positivo) e não em um número negativo?",
             "Escreva 10⁻¹, 10⁻² e 10⁻³ na forma fracionária e na forma decimal."
         ]),
    dict(livro=2, eixo=EIXO2, comp="Matemática", cap_num=9, cap_titulo="Números racionais (IV)", rev_id="revisao-cap-09",
         ref=f"Livro 2 • {EIXO2} • Matemática • Módulos 41 a 45",
         roteiros=[
             "Quais são as duas condições obrigatórias para um número estar em notação científica?",
             "Explique o atalho da fração decimal para calcular √0,0064 mentalmente.",
             "Monte uma expressão envolvendo uma potência com expoente negativo e uma raiz quadrada de fração e resolva passo a passo."
         ]),
    dict(livro=2, eixo=EIXO2, comp="Geometria", cap_num=2, cap_titulo="Simetria e transformações", rev_id="revisao-geo-cap-02",
         ref=f"Livro 2 • {EIXO2} • Geometria • Módulos 6 a 9",
         roteiros=[
             "Compare translação, rotação e reflexão: o que todas têm em comum (isometrias) e o que muda na orientação?",
             "Escreva as regras de rotação em torno da origem para 90° anti-horário, 180° e 90° horário.",
             "Dê um exemplo mostrando que alterar a ordem de uma reflexão e uma translação pode mudar o ponto final."
         ],
         jogo=dict(
             fase=2, local="Galeria dos Espelhos Giratórios",
             desc="A segunda Fenda de Distorção embaralhou a Galeria Cultural da cidade! Encare a <strong>Ilusionista dos Espelhos</strong> usando translação, rotação e reflexão (Enigma Visual) e números racionais, potências negativas e notação científica (Duelo Tático).",
             legenda="Feche a Fenda 2, desbloqueie o <em>Prisma Rotacional</em> e avance na trilha da Liga dos Trapaceiros."
         )),
]

if __name__ == "__main__":
    out_dir = ROOT / "7ano" / "livro-2"
    out_dir.mkdir(parents=True, exist_ok=True)
    for a in AULAS_L2:
        (out_dir / f"{a['id']}.html").write_text(render_aula(a), encoding="utf-8")
    for r in REVISOES_L2:
        (out_dir / f"{r['rev_id']}.html").write_text(render_revisao(r), encoding="utf-8")
    print(f"Livro 2 gerado com sucesso: {len(AULAS_L2)} aulas + {len(REVISOES_L2)} revisões em {out_dir}")
