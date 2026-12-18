# -*- coding: utf-8 -*-
"""Gerador das páginas oficiais do 7º Ano — Livro 3 (Matemática Caps. 10–11 + Geometria Cap. 3)."""
from pathlib import Path
from gerar_7ano_l1 import ROOT, render_aula, render_revisao

EIXO3 = "Mundos conectados"

CTRL_DEC = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-dec {'ativo' if op=='add' else ''}" data-op="add">Adição (+)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-dec {'ativo' if op=='sub' else ''}" data-op="sub">Subtração (−)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-dec {'ativo' if op=='mul' else ''}" data-op="mul">Multiplicação (·)</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-dec {'ativo' if op=='div' else ''}" data-op="div">Divisão (÷)</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>1º Decimal (A)</span><span class="ctrl-val" id="val-dec-a">4,25</span></div>
                  <input type="range" id="rng-dec-a" min="1.25" max="12.75" step="0.25" value="4.25" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>2º Decimal (B)</span><span class="ctrl-val purple" id="val-dec-b">1,5</span></div>
                  <input type="range" id="rng-dec-b" class="range-purple" min="0.5" max="6.5" step="0.5" value="1.5" />
                </div>'''

CTRL_ALG = '''                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Valor testado para x</span><span class="ctrl-val" id="val-alg-x">2</span></div>
                  <input type="range" id="rng-alg-x" min="0" max="8" step="1" value="2" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Coeficiente a (em ax + b)</span><span class="ctrl-val purple" id="val-alg-a">2</span></div>
                  <input type="range" id="rng-alg-a" class="range-purple" min="1" max="5" step="1" value="2" />
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Termo constante b</span><span class="ctrl-val" id="val-alg-b">3</span></div>
                  <input type="range" id="rng-alg-b" min="1" max="10" step="1" value="3" />
                </div>'''

CTRL_ANG = lambda op: f'''                <div class="atalhos-row" style="margin-bottom:0.75rem;">
                  <button type="button" class="btn btn-outline btn-sm btn-cena-ang {'ativo' if op=='medida' else ''}" data-op="medida">Transferidor</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-ang {'ativo' if op=='bissetriz' else ''}" data-op="bissetriz">Bissetriz</button>
                  <button type="button" class="btn btn-outline btn-sm btn-cena-ang {'ativo' if op=='opv' else ''}" data-op="opv">Adjacentes &amp; OPV</button>
                </div>
                <div class="ctrl-group">
                  <div class="ctrl-header"><span>Abertura do ângulo α</span><span class="ctrl-val" id="val-ang-a">68°</span></div>
                  <input type="range" id="rng-ang-a" min="16" max="160" step="2" value="68" />
                </div>'''

AULAS_L3 = [
    # Cap 10 - Operações com Números Decimais
    dict(livro=3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", id="mod-46-47", trilha="Módulos 46–47", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 46 e 47", titulo="Adição com números decimais",
         subtitulo="Sistema de numeração decimal, alinhamento vírgula embaixo de vírgula e igualação de ordens com zeros.",
         cards=[
             dict(kicker="Alinhamento Posicional", titulo="Vírgula Embaixo de Vírgula", texto="Para somar números decimais, alinhamos décimos com décimos, centésimos com centésimos e completamos casas vazias com zero:", formula="3,45 + 1,8 = 3,45 + 1,80 = 5,25", nota="Zero à direita da parte decimal não altera o valor: 1,8 = 1,80 = 1,800."),
             dict(kicker="Estimativa Mental", titulo="Conferência Rápida", texto="Antes de fechar a resposta, estime somando apenas as partes inteiras para evitar erros grosseiros de posição da vírgula:", formula="3,45 + 1,80 ≈ 3,5 + 1,8 = 5,3", nota="Se a conta der 3,63 (erro clássico de desalinhar a vírgula), a estimativa acusa o erro na hora!")
         ],
         guia_titulo="Somando Medidas em Metros",
         guia_enunciado="Um cabo é formado por três trechos de <strong>2,4 m</strong>, <strong>0,75 m</strong> e <strong>1,325 m</strong>. Qual é o comprimento total?",
         passos=[
             "<strong>Passo 1 — Igualar todas as parcelas a 3 casas decimais:</strong><br/><span class='m-expr'>2,400 + 0,750 + 1,325</span>.",
             "<strong>Passo 2 — Somar milésimos, centésimos e décimos:</strong><br/>0+0+5 = 5; 0+5+2 = 7; 4+7+3 = 14 (fica 4, vai 1).",
             "<strong>Passo 3 — Somar as unidades inteiras:</strong><br/>1 (que foi) + 2 + 0 + 1 = 4.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Comprimento total: 4,475 metros.</span>"
         ],
         lab_titulo="Quadro de Ordens Decimais (Adição)", lab_desc="Veja as parcelas alinhadas pela linha vermelha da vírgula e confira a estimativa.",
         lab_controls=CTRL_DEC("add"), lab_op="add", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", id="mod-48-49", trilha="Módulos 48–49", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 48 e 49", titulo="Subtração com números decimais",
         subtitulo="Subtração alinhada por ordens, preenchimento obrigatório de zeros no minuendo e variação de saldos.",
         cards=[
             dict(kicker="Regra de Ouro", titulo="Complete o Minuendo com Zeros", texto="Quando o número de cima tem menos casas decimais que o de baixo, completar com zeros é indispensável para os reagrupamentos:", formula="10 − 3,45 = 10,00 − 3,45 = 6,55", nota="Todo número inteiro tem uma vírgula invisível à direita: 10 = 10,00."),
             dict(kicker="Decimais Negativos", titulo="Sinais na Subtração Decimal", texto="A regra de sinais de ℤ e ℚ continua valendo integralmente:", formula="2,5 − 4,1 = −(4,1 − 2,5) = −1,6", nota="Sempre subtraia o menor módulo do maior módulo e conserve o sinal do maior.")
         ],
         guia_titulo="Calculando Troco com Reagrupamento",
         guia_enunciado="Uma compra custou <strong>R$ 34,68</strong> e foi paga com uma cédula de <strong>R$ 50,00</strong>. Qual é o troco exato?",
         passos=[
             "<strong>Passo 1 — Escrever 50 como 50,00:</strong><br/><span class='m-expr'>50,00 − 34,68</span>.",
             "<strong>Passo 2 — Calcular os centavos (100 − 68 = 32 centavos):</strong><br/>Ficam 49 reais inteiros e 0,32.",
             "<strong>Passo 3 — Subtrair os reais inteiros:</strong><br/><span class='m-expr'>49 − 34 = 15</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Troco exato: R$ 15,32.</span>"
         ],
         lab_titulo="Quadro de Ordens Decimais (Subtração)", lab_desc="Teste subtrações alinhadas pela vírgula e observe o sinal quando B > A.",
         lab_controls=CTRL_DEC("sub"), lab_op="sub", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", id="mod-50", trilha="Módulo 50", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulo 50", titulo="Problemas de adição e subtração decimal",
         subtitulo="Aplicação de soma e subtração decimal em notas fiscais, extratos bancários, cronômetros e medições.",
         cards=[
             dict(kicker="Leitura de Contexto", titulo="Crédito (+) vs. Débito (−)", texto="Em problemas financeiros e de variação, organize primeiro todos os ganhos (+) e todos os gastos (−):", formula="Saldo final = Saldo inicial + Entradas − Saídas", nota="Agrupar entradas e saídas reduz a chance de errar o sinal."),
             dict(kicker="Conferência", titulo="Operação Inversa", texto="Para conferir qualquer subtração a − b = c, some o resultado com o subtraendo: c + b deve resultar em a:", formula="15,32 + 34,68 = 50,00 ✓", nota="Um hábito de 5 segundos que elimina erros de cálculo em prova!")
         ],
         guia_titulo="Extrato Bancário com Decimais",
         guia_enunciado="Uma conta tinha saldo de <strong>R$ 120,50</strong>, recebeu um depósito de <strong>R$ 45,80</strong> e teve um débito de <strong>R$ 180,00</strong>. Qual é o novo saldo?",
         passos=[
             "<strong>Passo 1 — Somar saldo inicial e depósito:</strong><br/><span class='m-expr'>120,50 + 45,80 = 166,30</span>.",
             "<strong>Passo 2 — Subtrair o débito de 180,00:</strong><br/><span class='m-expr'>166,30 − 180,00</span> (resultado negativo!).",
             "<strong>Passo 3 — Calcular a diferença dos módulos:</strong><br/><span class='m-expr'>180,00 − 166,30 = 13,70</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Novo saldo: −R$ 13,70 (negativo).</span>"
         ],
         lab_titulo="Simulador de Adição e Subtração Decimal", lab_desc="Pratique adições e subtrações e resolva problemas contextualizados no Modo Desafio.",
         lab_controls=CTRL_DEC("sub"), lab_op="sub", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", id="mod-51-52", trilha="Módulos 51–52", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 51 e 52", titulo="Multiplicação com números decimais",
         subtitulo="Multiplicação como inteiros + soma das casas decimais e atalho da multiplicação por 10, 100 e 1 000.",
         cards=[
             dict(kicker="Algoritmo Geral", titulo="Some as Casas Decimais dos Fatores", texto="Multiplique ignorando as vírgulas; no resultado, conte da direita para a esquerda o total de casas decimais dos dois fatores:", formula="1,25 (2 casas) · 0,4 (1 casa) = 0,500 = 0,5", nota="Diferente da soma, na multiplicação NÃO alinhamos vírgulas!"),
             dict(kicker="Potências de 10", titulo="Deslocamento da Vírgula", texto="Multiplicar por 10, 100 ou 1 000 apenas desloca a vírgula para a direita 1, 2 ou 3 casas:", formula="3,47 · 10 = 34,7 &nbsp;•&nbsp; 3,47 · 100 = 347 &nbsp;•&nbsp; 3,47 · 1000 = 3 470", nota="Multiplicar por 0,5 equivale a dividir por 2; multiplicar por 0,25 equivale a dividir por 4.")
         ],
         guia_titulo="Cálculo de Custo por Quilograma",
         guia_enunciado="Um queijo custa <strong>R$ 42,80 por kg</strong>. Quanto custará uma peça de <strong>0,35 kg</strong>?",
         passos=[
             "<strong>Passo 1 — Multiplicar como inteiros (428 × 35):</strong><br/><span class='m-expr'>428 · 30 = 12 840</span> e <span class='m-expr'>428 · 5 = 2 140</span> ⇒ soma = <span class='m-expr'>14 980</span>.",
             "<strong>Passo 2 — Contar casas decimais (42,8 tem 1 casa; 0,35 tem 2 casas):</strong><br/>Total: <span class='m-expr'>1 + 2 = 3 casas decimais</span>.",
             "<strong>Passo 3 — Posicionar a vírgula:</strong><br/><span class='m-expr'>14,980 = 14,98</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>A peça custará R$ 14,98.</span>"
         ],
         lab_titulo="Laboratório de Multiplicação Decimal", lab_desc="Veja a contagem exata de casas decimais e a comparação com a estimativa inteira.",
         lab_controls=CTRL_DEC("mul"), lab_op="mul", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", id="mod-53-54", trilha="Módulos 53–54", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 53 e 54", titulo="Divisão com números decimais",
         subtitulo="Método da igualação de casas decimais (multiplicando dividendo e divisor pela mesma potência de 10) e divisão por 10, 100, 1 000.",
         cards=[
             dict(kicker="Método da Igualação", titulo="Elimine as Vírgulas Antes de Dividir", texto="Multiplicando dividendo e divisor por 10, 100 ou 1 000, o quociente NÃO muda e a conta vira divisão de inteiros:", formula="4,8 ÷ 0,12 = 4,80 ÷ 0,12 = 480 ÷ 12 = 40", nota="Iguale a quantidade de casas decimais com zeros, corte as vírgulas e divida normalmente!"),
             dict(kicker="Divisão por 10, 100, 1000", titulo="Vírgula para a Esquerda", texto="Dividir por 10, 100 ou 1 000 desloca a vírgula 1, 2 ou 3 casas para a esquerda:", formula="45,2 ÷ 10 = 4,52 &nbsp;•&nbsp; 45,2 ÷ 100 = 0,452", nota="Dividir por 0,5 equivale a dobrar o número (× 2); dividir por 0,25 equivale a quadruplicar (× 4).")
         ],
         guia_titulo="Divisão com Casas Diferentes",
         guia_enunciado="Calcule o quociente exato de <strong>7,5 ÷ 0,25</strong>.",
         passos=[
             "<strong>Passo 1 — Igualar o número de casas decimais (2 casas):</strong><br/><span class='m-expr'>7,50 ÷ 0,25</span>.",
             "<strong>Passo 2 — Multiplicar ambos por 100 (cortar as vírgulas):</strong><br/><span class='m-expr'>750 ÷ 25</span>.",
             "<strong>Passo 3 — Efetuar a divisão inteira:</strong><br/>75 ÷ 25 = 3 ⇒ <span class='m-expr'>750 ÷ 25 = 30</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Quociente exato: 30.</span>"
         ],
         lab_titulo="Simulador de Divisão Decimal (Igualação de Casas)", lab_desc="Observe a multiplicação simultânea por 100 que transforma a divisão decimal em divisão inteira.",
         lab_controls=CTRL_DEC("div"), lab_op="div", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", id="mod-55", trilha="Módulo 55", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulo 55", titulo="Problemas de multiplicação e divisão decimal",
         subtitulo="Consumo de combustível, preço unitário, parcelamentos e comparação de custo-benefício em embalagens.",
         cards=[
             dict(kicker="Preço Unitário", titulo="Comparando Embalagens", texto="Para saber qual embalagem é mais vantajosa, divida o preço pela massa ou volume:", formula="Preço unitário = Preço total ÷ Quantidade", nota="Exemplo: R$ 9,60 por 0,8 kg ⇒ 9,60 ÷ 0,80 = R$ 12,00/kg."),
             dict(kicker="Consumo e Rendimento", titulo="Autonomia de Viagem", texto="Distância percorrida = Rendimento (km/L) × Litros; Litros necessários = Distância ÷ Rendimento:", formula="13,5 km/L · 24 L = 324 km", nota="Verifique sempre as unidades envolvidas antes de multiplicar ou dividir.")
         ],
         guia_titulo="Comparando Custo-Benefício",
         guia_enunciado="Um pacote de <strong>0,4 kg</strong> de café custa <strong>R$ 14,40</strong>. Qual é o preço de <strong>1 kg</strong> desse mesmo café?",
         passos=[
             "<strong>Passo 1 — Montar a razão preço ÷ massa:</strong><br/><span class='m-expr'>14,40 ÷ 0,4</span>.",
             "<strong>Passo 2 — Igualar as casas decimais e cortar vírgulas:</strong><br/><span class='m-expr'>14,40 ÷ 0,40 = 1 440 ÷ 40 = 144 ÷ 4</span>.",
             "<strong>Passo 3 — Dividir:</strong><br/><span class='m-expr'>144 ÷ 4 = 36</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>O quilo custa R$ 36,00.</span>"
         ],
         lab_titulo="Laboratório de Problemas Decimais", lab_desc="Explore multiplicações e divisões e resolva problemas práticos no Modo Desafio.",
         lab_controls=CTRL_DEC("div"), lab_op="div", lab_js="lab-7ano-decimais.js"),

    # Cap 11 - Dos Números Decimais à Linguagem Algébrica
    dict(livro=3, comp="Matemática", cap_num=11, cap_titulo="Dos Números Decimais à Linguagem Algébrica", id="mod-56-57", trilha="Módulos 56–57", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 56 e 57", titulo="Situações-problema com decimais",
         subtitulo="Problemas de múltiplas etapas integrando adição, subtração, multiplicação e divisão de números decimais.",
         cards=[
             dict(kicker="Múltiplas Etapas", titulo="Planejamento Antes da Conta", texto="Em problemas com várias operações, liste cada etapa separadamente antes de efetuar os cálculos:", formula="Total = (Qtd<sub>1</sub> · P<sub>1</sub>) + (Qtd<sub>2</sub> · P<sub>2</sub>) − Desconto", nota="Arredondamentos só devem ser feitos no resultado final (ex.: 2 casas para reais)."),
             dict(kicker="Checagem de Coerência", titulo="O Resultado Faz Sentido?", texto="Sempre releia a pergunta final para garantir que respondeu exatamente o que foi pedido (ex.: o troco, e não o total gasto).", formula="Valor pago − Total gasto = Troco", nota="Estime a ordem de grandeza para validar sua resposta.")
         ],
         guia_titulo="Orçamento de Lanche Coletivo",
         guia_enunciado="Quatro amigos compraram <strong>3 pizzas de R$ 42,50</strong> e <strong>2 sucos de R$ 11,25</strong>, dividindo a conta igualmente. Quanto cada um pagou?",
         passos=[
             "<strong>Passo 1 — Custo das pizzas:</strong><br/><span class='m-expr'>3 · 42,50 = R$ 127,50</span>.",
             "<strong>Passo 2 — Custo dos sucos:</strong><br/><span class='m-expr'>2 · 11,25 = R$ 22,50</span>.",
             "<strong>Passo 3 — Somar tudo:</strong><br/><span class='m-expr'>127,50 + 22,50 = R$ 150,00</span>.",
             "<strong>Passo 4 — Dividir pelos 4 amigos:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>150,00 ÷ 4 = R$ 37,50 cada um.</span>"
         ],
         lab_titulo="Calculadora de Operações Decimais", lab_desc="Use as 4 operações decimais no simulador e teste sua precisão no Modo Desafio.",
         lab_controls=CTRL_DEC("mul"), lab_op="mul", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=11, cap_titulo="Dos Números Decimais à Linguagem Algébrica", id="mod-58-59", trilha="Módulos 58–59", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 58 e 59", titulo="Expressões com números decimais",
         subtitulo="Prioridade das operações em expressões envolvendo decimais positivos, negativos, parênteses e potências.",
         cards=[
             dict(kicker="Hierarquia com Decimais", titulo="Mesmas Regras de ℤ e ℚ", texto="Respeite rigorosamente a prioridade: parênteses, potências, multiplicações/divisões e por fim somas/subtrações:", formula="8,4 − 1,5 · (2,2 + 0,8) = 8,4 − 1,5 · 3 = 3,9", nota="Resolva uma operação por linha para manter clareza total."),
             dict(kicker="Potências Decimais", titulo="Atenção às Casas", texto="Lembre-se de multiplicar as casas decimais pelo expoente:", formula="(0,4)<sup>2</sup> = 0,16 &nbsp;•&nbsp; (1,2)<sup>2</sup> = 1,44", nota="Para decimais negativos, mantenha a regra de paridade do expoente.")
         ],
         guia_titulo="Expressão Decimal Passo a Passo",
         guia_enunciado="Calcule <strong>6,5 − [ 1,2 · 2,5 − (0,5)<sup>2</sup> ]</strong>.",
         passos=[
             "<strong>Passo 1 — Potência interna:</strong><br/><span class='m-expr'>(0,5)<sup>2</sup> = 0,25</span>.",
             "<strong>Passo 2 — Multiplicação interna:</strong><br/><span class='m-expr'>1,2 · 2,5 = 3,00 = 3</span>.",
             "<strong>Passo 3 — Finalizar os colchetes:</strong><br/><span class='m-expr'>[3,00 − 0,25] = 2,75</span>.",
             "<strong>Passo 4 — Subtração final:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>6,50 − 2,75 = 3,75.</span>"
         ],
         lab_titulo="Laboratório de Expressões Decimais", lab_desc="Explore operações combinadas e encare as questões de nível 3 no Modo Desafio.",
         lab_controls=CTRL_DEC("add"), lab_op="add", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=11, cap_titulo="Dos Números Decimais à Linguagem Algébrica", id="mod-60", trilha="Módulo 60", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulo 60", titulo="Revisão de números decimais",
         subtitulo="Síntese integrada das quatro operações com decimais, cálculo mental, estimativas e conversão fração ↔ decimal.",
         cards=[
             dict(kicker="Mapa Rápido", titulo="Resumo das 4 Operações", texto="Compare os quatro procedimentos de uma só vez:", formula="+ e −: alinha vírgula • ×: soma casas • ÷: iguala casas", nota="Esse resumo de uma linha evita quase 100% dos erros de prova!"),
             dict(kicker="Decimais Notáveis", titulo="Equivalências Úteis", texto="Memorize os pares fração ↔ decimal mais frequentes no cotidiano:", formula="1/2 = 0,5 • 1/4 = 0,25 • 3/4 = 0,75 • 1/5 = 0,2 • 1/8 = 0,125", nota="Converter entre decimal e fração permite escolher sempre a conta mais rápida.")
         ],
         guia_titulo="Revisão Integrada",
         guia_enunciado="Calcule <strong>(3,6 ÷ 0,4) − (1,5 · 4) + 0,75</strong>.",
         passos=[
             "<strong>Passo 1 — Divisão:</strong><br/><span class='m-expr'>3,6 ÷ 0,4 = 36 ÷ 4 = 9</span>.",
             "<strong>Passo 2 — Multiplicação:</strong><br/><span class='m-expr'>1,5 · 4 = 6</span>.",
             "<strong>Passo 3 — Subtração e adição:</strong><br/><span class='m-expr'>9 − 6 + 0,75 = 3 + 0,75</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Resultado final: 3,75.</span>"
         ],
         lab_titulo="Revisão Interativa de Decimais", lab_desc="Alterne entre as quatro operações e busque pontuação máxima no Modo Desafio.",
         lab_controls=CTRL_DEC("add"), lab_op="add", lab_js="lab-7ano-decimais.js"),

    dict(livro=3, comp="Matemática", cap_num=11, cap_titulo="Dos Números Decimais à Linguagem Algébrica", id="mod-61-62", trilha="Módulos 61–62", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 61 e 62", titulo="A linguagem algébrica",
         subtitulo="Uso de letras para representar números desconhecidos ou variáveis, tradução de frases para expressões algébricas e valor numérico.",
         cards=[
             dict(kicker="Introdução à Álgebra", titulo="Letras que Representam Números", texto="Na Álgebra, usamos letras (x, y, n, a...) para generalizar padrões e representar quantidades desconhecidas:", formula="Dobro: 2x • Triplo: 3x • Metade: x/2 • Sucessor: x + 1", nota="Entre número e letra, o sinal de multiplicação fica subentendido: 3 · x escreve-se 3x."),
             dict(kicker="Valor Numérico", titulo="Substituindo a Variável", texto="Para calcular o valor numérico de uma expressão algébrica, substituímos a letra pelo número dado e calculamos:", formula="Para x = 5: &nbsp;3x − 4 = 3·5 − 4 = 11", nota="Se o número substituído for negativo, use SEMPRE parênteses: para x = −2, 3(−2) − 4 = −10.")
         ],
         guia_titulo="Traduzindo e Calculando Valor Numérico",
         guia_enunciado="Um aplicativo de corrida cobra <strong>R$ 5,00 de bandeirada</strong> mais <strong>R$ 2,50 por quilômetro (x)</strong> rodado. Escreva a expressão algébrica do preço e calcule o valor para <strong>x = 8 km</strong>.",
         passos=[
             "<strong>Passo 1 — Identificar parte fixa e parte variável:</strong><br/>Fixa: <span class='m-expr'>5</span>; Variável: <span class='m-expr'>2,5 · x</span>.",
             "<strong>Passo 2 — Escrever a expressão algébrica:</strong><br/><span class='m-expr'>P = 2,5x + 5</span>.",
             "<strong>Passo 3 — Substituir x = 8:</strong><br/><span class='m-expr'>P = 2,5 · 8 + 5 = 20 + 5</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Expressão: 2,5x + 5 • Para 8 km: R$ 25,00.</span>"
         ],
         lab_titulo="Laboratório de Expressões Algébricas e Balança", lab_desc="Altere x, a e b para ver como a expressão ax + b muda dinamicamente até equilibrar a balança.",
         lab_controls=CTRL_ALG, lab_js="lab-7ano-algebra-igualdade.js"),

    dict(livro=3, comp="Matemática", cap_num=11, cap_titulo="Dos Números Decimais à Linguagem Algébrica", id="mod-63-64", trilha="Módulos 63–64", aulas="2 aulas de 45 min",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 63 e 64", titulo="A igualdade",
         subtitulo="Propriedades reflexiva, simétrica e transitiva da igualdade e os princípios aditivo e multiplicativo (balança em equilíbrio).",
         cards=[
             dict(kicker="Princípio da Balança", titulo="Princípio Aditivo e Multiplicativo", texto="Uma igualdade funciona como uma balança de dois pratos em equilíbrio: o que fazemos de um lado, fazemos exatamente igual do outro:", formula="a = b ⇒ a + c = b + c &nbsp;•&nbsp; a = b ⇒ a · c = b · c", nota="O mesmo vale para subtração e divisão (por número não nulo)."),
             dict(kicker="Isolando o Valor", titulo="Preparação para Equações do 1º Grau", texto="Aplicando operações inversas nos dois membros, descobrimos o valor desconhecido sem perder o equilíbrio:", formula="2x + 3 = 11 ⇒ 2x = 8 ⇒ x = 4", nota="Subtraímos 3 dos dois lados e depois dividimos ambos os lados por 2.")
         ],
         guia_titulo="Resolvendo pela Balança em Equilíbrio",
         guia_enunciado="Uma balança em equilíbrio possui <strong>3 caixas iguais de massa x mais 4 kg</strong> no prato esquerdo, e <strong>19 kg</strong> no prato direito. Qual é a massa de cada caixa?",
         passos=[
             "<strong>Passo 1 — Traduzir o equilíbrio em igualdade:</strong><br/><span class='m-expr'>3x + 4 = 19</span>.",
             "<strong>Passo 2 — Princípio aditivo (retirar 4 kg de ambos os pratos):</strong><br/><span class='m-expr'>3x + 4 − 4 = 19 − 4 ⇒ 3x = 15</span>.",
             "<strong>Passo 3 — Princípio multiplicativo (dividir ambos os pratos por 3):</strong><br/><span class='m-expr'>3x ÷ 3 = 15 ÷ 3 ⇒ x = 5</span>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Cada caixa pesa 5 kg (prova: 3·5 + 4 = 19 ✓).</span>"
         ],
         lab_titulo="Balança Interativa da Igualdade", lab_desc="Mova o controle de x até deixar os dois pratos perfeitamente nivelados em verde!",
         lab_controls=CTRL_ALG, lab_js="lab-7ano-algebra-igualdade.js"),

    # Geometria Cap 3 - Ângulos: construções (Mód. 10–13)
    dict(livro=3, comp="Geometria", cap_num=3, cap_titulo="Ângulos: construções", id="geo-mod-10", trilha="Geo Módulo 10", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Geometria • Módulo 10", titulo="Ângulo: conceito e medida",
         subtitulo="Vértice, lados, unidade grau (°), uso do transferidor e classificação (nulo, agudo, reto, obtuso, raso e volta completa).",
         cards=[
             dict(kicker="Definição", titulo="Região Entre Duas Semirretas", texto="Um ângulo é formado por duas semirretas de mesma origem (vértice O). Medimos sua abertura em graus (°):", formula="1 volta = 360° &nbsp;•&nbsp; Meia volta = 180° &nbsp;•&nbsp; 1/4 volta = 90°", nota="A medida de um ângulo NÃO depende do comprimento desenhado para os seus lados, apenas da abertura!"),
             dict(kicker="Classificação", titulo="Tipos de Ângulos", texto="Classificamos o ângulo pela sua medida α:", formula="Agudo: 0°&lt;α&lt;90° • Reto: 90° • Obtuso: 90°&lt;α&lt;180° • Raso: 180°", nota="O ângulo reto é indicado por um pequeno quadrado com ponto interno no vértice.")
         ],
         guia_titulo="Ângulo Entre Ponteiros do Relógio",
         guia_enunciado="Qual é o menor ângulo formado pelos ponteiros de um relógio às <strong>4 horas em ponto</strong> e como ele se classifica?",
         passos=[
             "<strong>Passo 1 — Dividir a volta completa pelas 12 horas:</strong><br/><span class='m-expr'>360° ÷ 12 = 30°</span> por hora.",
             "<strong>Passo 2 — Contar os espaços entre o 12 e o 4:</strong><br/>São <strong>4</strong> espaços.",
             "<strong>Passo 3 — Multiplicar:</strong><br/><span class='m-expr'>4 · 30° = 120°</span>.",
             "<strong>Passo 4 — Classificar:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>120° — ângulo obtuso (entre 90° e 180°).</span>"
         ],
         lab_titulo="Transferidor Interativo de Ângulos", lab_desc="Gire o controle para explorar ângulos agudos, reto (90°) e obtusos e ver a classificação automática.",
         lab_controls=CTRL_ANG("medida"), lab_op="medida", lab_js="lab-7ano-geo-angulos.js"),

    dict(livro=3, comp="Geometria", cap_num=3, cap_titulo="Ângulos: construções", id="geo-mod-11", trilha="Geo Módulo 11", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Geometria • Módulo 11", titulo="Bissetriz de um ângulo",
         subtitulo="Definição da semirreta bissetriz, construção exata com régua e compasso e cálculo de medidas com equações.",
         cards=[
             dict(kicker="Divisão Exata ao Meio", titulo="Propriedade da Bissetriz", texto="A bissetriz de AÔB é a semirreta interna de origem O que divide o ângulo em duas partes congruentes:", formula="m(AÔP) = m(PÔB) = <span class='frac'><span class='num'>m(AÔB)</span><span class='den'>2</span></span>", nota="Qualquer ponto pertencente à bissetriz está à mesma distância dos dois lados do ângulo."),
             dict(kicker="Régua e Compasso", titulo="Construção em 3 Passos", texto="1) Trace um arco centrado em O cortando OA em M e OB em N; 2) Com mesma abertura, trace arcos centrados em M e N achando P; 3) Trace OP:", formula="OP = bissetriz(AÔB)", nota="Não depende de transferidor — funciona para qualquer abertura!")
         ],
         guia_titulo="Bissetriz com Equação do 1º Grau",
         guia_enunciado="A semirreta <strong>OP</strong> é bissetriz de <strong>AÔB</strong>. Sabendo que <strong>m(AÔP) = 3x − 8°</strong> e <strong>m(PÔB) = x + 24°</strong>, calcule <strong>x</strong> e <strong>m(AÔB)</strong>.",
         passos=[
             "<strong>Passo 1 — Igualar as duas metades:</strong><br/><span class='m-expr'>3x − 8° = x + 24°</span>.",
             "<strong>Passo 2 — Isolar x:</strong><br/><span class='m-expr'>2x = 32° ⇒ x = 16°</span>.",
             "<strong>Passo 3 — Calcular cada metade:</strong><br/><span class='m-expr'>16° + 24° = 40°</span> (e 3·16° − 8° = 40° ✓).",
             "<strong>Passo 4 — Calcular o ângulo total:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>m(AÔB) = 40° + 40° = 80°.</span>"
         ],
         lab_titulo="Simulador de Bissetriz de um Ângulo", lab_desc="Veja a linha verde tracejada dividir o ângulo exatamente em duas metades congruentes.",
         lab_controls=CTRL_ANG("bissetriz"), lab_op="bissetriz", lab_js="lab-7ano-geo-angulos.js"),

    dict(livro=3, comp="Geometria", cap_num=3, cap_titulo="Ângulos: construções", id="geo-mod-12", trilha="Geo Módulo 12", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Geometria • Módulo 12", titulo="Ângulos congruentes com compasso",
         subtitulo="Congruência de ângulos (≅) e algoritmo clássico de transporte de ângulo utilizando apenas régua sem escala e compasso.",
         cards=[
             dict(kicker="Congruência", titulo="Mesma Abertura Angular", texto="Dois ângulos são congruentes (AÔB ≅ CÔ'D) quando possuem exatamente a mesma medida em graus:", formula="AÔB ≅ CÔ'D &nbsp;⇔&nbsp; m(AÔB) = m(CÔ'D)", nota="Congruência é a versão geométrica da igualdade de medidas."),
             dict(kicker="Transporte com Compasso", titulo="Copiando a Abertura Sem Transferidor", texto="Trace um arco de raio r no ângulo original e o mesmo arco de raio r na semirreta destino; depois transporte a corda MN com o compasso:", formula="Raio igual (r) + Corda igual (MN) ⇒ Ângulo congruente!", nota="Esse procedimento garante triângulos congruentes (caso LLL), preservando o ângulo exatamente.")
         ],
         guia_titulo="Transportando e Somando Dois Ângulos",
         guia_enunciado="Ao construir um ângulo congruente a <strong>35°</strong> e, adjacente a ele, outro congruente a <strong>55°</strong>, qual ângulo total obtemos?",
         passos=[
             "<strong>Passo 1 — Somar as duas aberturas adjacentes:</strong><br/><span class='m-expr'>35° + 55° = 90°</span>.",
             "<strong>Passo 2 — Identificar o tipo de ângulo formado:</strong><br/>90° é um <strong>ângulo reto</strong>.",
             "<strong>Passo 3 — Conferir relação:</strong><br/>Dois ângulos que somam 90° são chamados de <strong>complementares</strong>.",
             "<strong>Passo 4 — Conclusão:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>Ângulo resultante: 90° (reto).</span>"
         ],
         lab_titulo="Mesa de Construção e Medida de Ângulos", lab_desc="Explore aberturas angulares, sua bissetriz e relações no Modo Desafio.",
         lab_controls=CTRL_ANG("medida"), lab_op="medida", lab_js="lab-7ano-geo-angulos.js"),

    dict(livro=3, comp="Geometria", cap_num=3, cap_titulo="Ângulos: construções", id="geo-mod-13", trilha="Geo Módulo 13", aulas="1 aula de 45 min",
         ref=f"Livro 3 • {EIXO3} • Geometria • Módulo 13", titulo="Ângulos adjacentes, consecutivos e OPV",
         subtitulo="Diferença entre ângulos consecutivos e adjacentes, pares suplementares em retas concorrentes e congruência de ângulos opostos pelo vértice.",
         cards=[
             dict(kicker="Consecutivos vs. Adjacentes", titulo="Sem Sobreposição Interna", texto="Ângulos consecutivos têm mesmo vértice e um lado comum. São adjacentes quando, além disso, NÃO têm pontos internos em comum:", formula="Adjacentes sobre uma reta ⇒ α + β = 180°", nota="Todo par adjacente é consecutivo, mas nem todo par consecutivo é adjacente!"),
             dict(kicker="Opostos pelo Vértice (OPV)", titulo="Sempre Congruentes", texto="Duas retas concorrentes formam dois pares de ângulos opostos pelo vértice, sempre de mesma medida:", formula="α = γ &nbsp;e&nbsp; β = δ &nbsp;•&nbsp; α + β = 180°", nota="Prova rápida: α + β = 180° e γ + β = 180° ⇒ α = γ.")
         ],
         guia_titulo="Descobrindo os 4 Ângulos de Duas Retas Concorrentes",
         guia_enunciado="Duas retas se cruzam formando dois ângulos opostos pelo vértice de medidas <strong>5x − 20°</strong> e <strong>3x + 16°</strong>. Determine as medidas dos <strong>quatro ângulos</strong> formados.",
         passos=[
             "<strong>Passo 1 — Igualar os ângulos OPV:</strong><br/><span class='m-expr'>5x − 20° = 3x + 16°</span>.",
             "<strong>Passo 2 — Resolver para x:</strong><br/><span class='m-expr'>2x = 36° ⇒ x = 18°</span>.",
             "<strong>Passo 3 — Calcular o primeiro par OPV:</strong><br/><span class='m-expr'>3(18°) + 16° = 54° + 16° = 70°</span>.",
             "<strong>Passo 4 — Calcular o par adjacente suplementar:</strong><br/><span class='m-expr m-expr-md' style='color:var(--green);font-weight:700;'>180° − 70° = 110° • Os 4 ângulos medem 70°, 110°, 70° e 110°.</span>"
         ],
         lab_titulo="Cruzamento de Retas: Adjacentes e OPV", lab_desc="Gire as retas concorrentes para verificar que os ângulos verdes (OPV) são sempre iguais e somam 180° com os roxos.",
         lab_controls=CTRL_ANG("opv"), lab_op="opv", lab_js="lab-7ano-geo-angulos.js"),
]

REVISOES_L3 = [
    dict(livro=3, eixo=EIXO3, comp="Matemática", cap_num=10, cap_titulo="Operações com Números Decimais", rev_id="revisao-cap-10",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 46 a 55",
         roteiros=[
             "Explique a diferença entre alinhar vírgulas (soma/subtração) e contar casas decimais (multiplicação).",
             "Mostre como resolver 4,8 ÷ 0,12 usando a técnica de igualar as casas decimais.",
             "Crie uma situação de compra com 3 itens e troco envolvendo soma, multiplicação e subtração decimal."
         ]),
    dict(livro=3, eixo=EIXO3, comp="Matemática", cap_num=11, cap_titulo="Dos Números Decimais à Linguagem Algébrica", rev_id="revisao-cap-11",
         ref=f"Livro 3 • {EIXO3} • Matemática • Módulos 56 a 64",
         roteiros=[
             "Traduza para linguagem algébrica: 'o dobro de um número somado à sua metade' e calcule seu valor numérico para x = 6.",
             "Explique como os princípios aditivo e multiplicativo da igualdade funcionam na balança de dois pratos.",
             "Resolva passo a passo a igualdade 4x + 7 = 27 usando a ideia da balança em equilíbrio."
         ]),
    dict(livro=3, eixo=EIXO3, comp="Geometria", cap_num=3, cap_titulo="Ângulos: construções", rev_id="revisao-geo-cap-03",
         ref=f"Livro 3 • {EIXO3} • Geometria • Módulos 10 a 13",
         roteiros=[
             "Classifique os ângulos de 42°, 90°, 135° e 180° e indique a medida de cada metade traçada pela bissetriz.",
             "Explique a diferença entre ângulos consecutivos e ângulos adjacentes.",
             "Justifique por que dois ângulos opostos pelo vértice (OPV) são sempre congruentes."
         ],
         jogo=dict(
             fase=3, local="Torre dos Feixes Tortos",
             desc="A terceira Fenda de Distorção desalinhou todos os holofotes e antenas da Torre de Transmissão! Enfrente o <strong>Mestre dos Feixes Tortos</strong> usando bissetriz e ângulos OPV (Enigma Visual) e decimais, linguagem algébrica e igualdade (Duelo Tático).",
             legenda="Feche a Fenda 3, desbloqueie o <em>Alinhador Bissetor</em> e revele a metade do plano da Liga dos Trapaceiros."
         )),
]

if __name__ == "__main__":
    out_dir = ROOT / "7ano" / "livro-3"
    out_dir.mkdir(parents=True, exist_ok=True)
    for a in AULAS_L3:
        (out_dir / f"{a['id']}.html").write_text(render_aula(a), encoding="utf-8")
    for r in REVISOES_L3:
        (out_dir / f"{r['rev_id']}.html").write_text(render_revisao(r), encoding="utf-8")
    print(f"Livro 3 gerado com sucesso: {len(AULAS_L3)} aulas + {len(REVISOES_L3)} revisões em {out_dir}")
